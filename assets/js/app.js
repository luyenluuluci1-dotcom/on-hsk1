(function () {
  const DATA = window.HSK1_CONTENT;
  const STROKES = window.HANZI_STROKES || {};
  const audioEl = document.getElementById("hsk-audio");
  const mainEl = document.getElementById("app-main");

  const state = {
    activeTab: "vocab",
    viewMode: "slide",
    vocabFilter: "all",
    slideIndex: { vocab: 0, grammar: 0, listening: 0, reading: 0, pinyin: 0 },
    showPinyin: true,
    hanziPt: 20,
    strokeSpeed: 1,
    expandedVocab: new Set([1]),
    revealedGrammar: new Set(),
    revealedLScript: new Set(),
    revealedLAns: new Set(),
    revealedRAns: new Set(),
    revealedPinyin: new Set(),
    selectedListening: {},
    selectedReading: {},
    pinyinInputs: {},
    audioSeg: { qId: null, start: 0, end: 0, playing: false }
  };

  let activeWriters = [];
  let animAbortToken = 0;

  // ===== Helpers =====
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderRuby(tokens, opts = {}) {
    const cls = ["hz"];
    if (opts.large) cls.push("hz-lg");
    if (opts.hideRuby) cls.push("no-ruby-yet");

    const hlIndices = new Set();
    if (Array.isArray(opts.hl) && opts.hl.length) {
      const fullStr = tokens.map((t) => t.c).join("");
      opts.hl.forEach((kw) => {
        if (!kw) return;
        let pos = 0;
        while ((pos = fullStr.indexOf(kw, pos)) !== -1) {
          for (let k = 0; k < kw.length; k++) hlIndices.add(pos + k);
          pos += kw.length;
        }
      });
    }

    const inner = tokens
      .map((t, idx) => {
        const ch = escHtml(t.c);
        const hlCls = hlIndices.has(idx) ? ' class="is-hl"' : "";
        if (!t.p) return hlCls ? `<span${hlCls}>${ch}</span>` : ch;
        return `<ruby${hlCls}>${ch}<rt>${escHtml(t.p)}</rt></ruby>`;
      })
      .join("");
    return `<span class="${cls.join(" ")}">${inner}</span>`;
  }

  function renderGWord(hanzi, pinyin, meaning, isLarge) {
    return `<span class="g-word${isLarge ? " is-lg" : ""}"><span class="g-py">${escHtml(pinyin)}</span><span class="g-hz">${escHtml(hanzi)}</span><span class="g-vi">${escHtml(meaning)}</span></span>`;
  }

  function renderRichText(str) {
    const escaped = escHtml(str);
    return escaped.replace(/\[\[([^|\]]+)\|([^|\]]+)\|([^\]]+)\]\]/g, function (_, c, p, m) {
      return renderGWord(c, p, m, false);
    });
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getFilteredVocab() {
    if (state.vocabFilter === "1-5") return DATA.vocab.filter((v) => v.lesson <= 5);
    if (state.vocabFilter === "6-10") return DATA.vocab.filter((v) => v.lesson >= 6 && v.lesson <= 10);
    if (state.vocabFilter === "11-15") return DATA.vocab.filter((v) => v.lesson >= 11);
    return DATA.vocab;
  }

  function flattenQuestions(parts) {
    const out = [];
    parts.forEach((p) => {
      p.questions.forEach((q) => {
        out.push({ partObj: p, q });
      });
    });
    return out;
  }

  function getOptionStateClass(selectedVal, correctVal, optVal, isRevealed) {
    if (isRevealed) {
      if (optVal === correctVal) return "is-correct";
      if (selectedVal === optVal && optVal !== correctVal) return "is-wrong";
      return "";
    }
    return selectedVal === optVal ? "is-selected" : "";
  }

  // ===== HanziWriter (Local Offline Data) =====
  function destroyWriters() {
    animAbortToken++;
    activeWriters = [];
  }

  function initWritersInDom() {
    destroyWriters();
    if (typeof window.HanziWriter === "undefined") return;
    const boxes = document.querySelectorAll(".mizige-box[data-char]");
    boxes.forEach((box) => {
      const ch = box.getAttribute("data-char");
      const group = box.getAttribute("data-group");
      const size = box.clientWidth || 112;
      box.innerHTML = "";
      if (!STROKES[ch]) {
        box.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-family:var(--font-hanzi);font-size:44pt;">${escHtml(ch)}</div>`;
        return;
      }
      const writer = window.HanziWriter.create(box, ch, {
        width: size,
        height: size,
        padding: 8,
        showOutline: true,
        strokeColor: "#0F172A",
        radicalColor: "#B91C1C",
        outlineColor: "#CBD5E1",
        strokeAnimationSpeed: state.strokeSpeed === 0.5 ? 0.55 : 1.1,
        delayBetweenStrokes: state.strokeSpeed === 0.5 ? 420 : 180,
        charDataLoader: function (char, onComplete) {
          onComplete(STROKES[char]);
        }
      });
      activeWriters.push({ group, char: ch, writer });
      box.addEventListener("click", () => {
        writer.animateCharacter();
      });
    });
  }

  function playGroupStrokes(group) {
    const list = activeWriters.filter((w) => w.group === group);
    if (!list.length) return;
    const token = ++animAbortToken;
    let idx = 0;
    function next() {
      if (token !== animAbortToken || idx >= list.length) return;
      const item = list[idx++];
      item.writer.animateCharacter({
        onComplete: function () {
          setTimeout(next, 240);
        }
      });
    }
    next();
  }

  function renderStrokePanel(vocab) {
    const chars = Array.from(vocab.hanzi);
    const group = `v-${vocab.id}`;
    return `
      <div class="stroke-panel">
        <div class="stroke-controls">
          <strong style="font-size:10pt;color:var(--ink);">Nét bút thuận (bấm từng ô hoặc phát cả từ):</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-accent" data-play-strokes="${group}">▶ Viết cả từ</button>
            <button type="button" class="btn btn-sm ${state.strokeSpeed === 0.5 ? "btn-primary" : ""}" data-speed="0.5">0.5x</button>
            <button type="button" class="btn btn-sm ${state.strokeSpeed === 1 ? "btn-primary" : ""}" data-speed="1">1x</button>
          </div>
        </div>
        <div class="stroke-boxes">
          ${chars
            .map(
              (ch, i) => `
            <div class="mizige-wrap">
              <div class="mizige-box" data-char="${escHtml(ch)}" data-group="${group}" title="Bấm để xem lại nét chữ ${escHtml(ch)}"></div>
              <span class="mizige-label">Chữ ${i + 1}: ${escHtml(ch)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  // ===== Audio Segment Player (1x only) =====
  function stopAudio() {
    audioEl.pause();
    state.audioSeg.playing = false;
    updateAudioBars();
  }

  function playAudioSegment(qId, start, end) {
    const isSame = state.audioSeg.qId === qId && state.audioSeg.playing;
    if (isSame) {
      stopAudio();
      return;
    }
    state.audioSeg = { qId, start, end, playing: true };
    audioEl.playbackRate = 1;
    audioEl.currentTime = start;
    audioEl.play().catch(() => {
      state.audioSeg.playing = false;
      updateAudioBars();
    });
    updateAudioBars();
  }

  function updateAudioBars() {
    const seg = state.audioSeg;
    document.querySelectorAll(".audio-bar[data-qid]").forEach((bar) => {
      const qId = bar.getAttribute("data-qid");
      const start = Number(bar.getAttribute("data-start"));
      const end = Number(bar.getAttribute("data-end"));
      const dur = Math.max(1, end - start);
      const fill = bar.querySelector(".audio-progress-fill");
      const timeEl = bar.querySelector(".audio-time");
      const btnPlay = bar.querySelector("[data-play-q]");

      if (seg.qId === qId) {
        const elapsed = Math.min(dur, Math.max(0, audioEl.currentTime - start));
        const pct = Math.min(100, (elapsed / dur) * 100);
        if (fill) fill.style.width = `${pct}%`;
        if (timeEl) timeEl.textContent = `${formatSec(elapsed)} / ${formatSec(dur)}`;
        if (btnPlay) btnPlay.textContent = seg.playing ? "⏸ Tạm dừng" : "▶ Nghe câu";
      } else {
        if (fill) fill.style.width = "0%";
        if (timeEl) timeEl.textContent = `00:00 / ${formatSec(dur)}`;
        if (btnPlay) btnPlay.textContent = "▶ Nghe câu";
      }
    });
  }

  audioEl.addEventListener("timeupdate", () => {
    if (!state.audioSeg.playing) return;
    if (audioEl.currentTime >= state.audioSeg.end) {
      stopAudio();
      return;
    }
    updateAudioBars();
  });

  audioEl.addEventListener("ended", () => {
    stopAudio();
  });

  // ===== Slide Navigator =====
  function renderSlideNav(tabKey, idx, total, leftHtml, jumpLabels) {
    const optionsHtml = jumpLabels
      .map((lbl, i) => `<option value="${i}" ${i === idx ? "selected" : ""}>${i + 1}/${total} • ${escHtml(lbl)}</option>`)
      .join("");
    return `
      <div class="slide-nav">
        <div class="slide-context">${leftHtml}</div>
        <div class="slide-controls">
          <button type="button" class="btn btn-sm" data-slide-step="-1" ${idx <= 0 ? "disabled" : ""}>← Trước</button>
          <select class="slide-select" id="slide-jump" aria-label="Chọn mục">${optionsHtml}</select>
          <button type="button" class="btn btn-sm btn-primary" data-slide-step="1" ${idx >= total - 1 ? "disabled" : ""}>Sau →</button>
        </div>
      </div>
    `;
  }

  function renderVocabFilters() {
    return `
      <div class="filter-bar">
        <button type="button" class="filter-pill ${state.vocabFilter === "all" ? "active" : ""}" data-vfilter="all">Tất cả (50)</button>
        <button type="button" class="filter-pill ${state.vocabFilter === "1-5" ? "active" : ""}" data-vfilter="1-5">Bài 1–5</button>
        <button type="button" class="filter-pill ${state.vocabFilter === "6-10" ? "active" : ""}" data-vfilter="6-10">Bài 6–10</button>
        <button type="button" class="filter-pill ${state.vocabFilter === "11-15" ? "active" : ""}" data-vfilter="11-15">Bài 11–15</button>
      </div>
    `;
  }

  // ===== 1. VOCAB =====
  function renderVocabSlide() {
    const items = getFilteredVocab();
    const idx = Math.min(state.slideIndex.vocab, items.length - 1);
    state.slideIndex.vocab = Math.max(0, idx);
    const v = items[state.slideIndex.vocab];
    const nav = renderSlideNav(
      "vocab",
      state.slideIndex.vocab,
      items.length,
      renderVocabFilters(),
      items.map((it) => `${it.hanzi} (Bài ${it.lesson})`)
    );

    return `
      ${nav}
      <div class="slide-stage ratio-42-58">
        <div class="stage-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="badge">Bài ${v.lesson} • Từ #${v.id}</span>
            <span class="vocab-pos">${escHtml(v.pos)}</span>
          </div>
          <div style="padding:2px 0;">
            ${renderRuby(v.tokens, { large: true })}
            <div class="vocab-meaning">${escHtml(v.meaning)}</div>
          </div>
          ${renderStrokePanel(v)}
        </div>

        <div class="stage-panel">
          <div>
            <div class="panel-block-title">Phân tích bộ thủ & cấu tạo chữ</div>
            <div class="radical-list">
              ${v.radicals
                .map(
                  (r) => `
                <div class="radical-item">
                  <span class="radical-char">${escHtml(r.char)}</span>
                  <strong>Bộ ${escHtml(r.radical)}</strong> • <em>${escHtml(r.structure)}</em> — ${escHtml(r.detail)}
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="etymology-box">
            <strong>Ý nghĩa hình thành:</strong> ${escHtml(v.etymology)}
          </div>

          <div style="margin-top:auto;">
            <div class="panel-block-title">Câu ví dụ</div>
            <div class="example-box">
              <div>${renderRuby(v.example.tokens)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderVocabList() {
    const items = getFilteredVocab();
    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">1. Từ vựng trọng tâm HSK 1 (${items.length}/50 từ)</h2>
          <p class="section-desc">Từ vựng cốt lõi Bài 1–15 kèm phân tích bộ thủ, ý nghĩa hình thành và nét bút thuận.</p>
        </div>
        ${renderVocabFilters()}
      </div>
      <div class="vocab-grid">
        ${items
          .map((v) => {
            const isExpanded = state.expandedVocab.has(v.id);
            return `
              <div class="card vocab-card">
                <div class="vocab-head">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      ${renderRuby(v.tokens)}
                      <span class="badge">Bài ${v.lesson}</span>
                      <span class="vocab-pos">${escHtml(v.pos)}</span>
                    </div>
                    <div class="vocab-meaning" style="font-size:12.5pt;">${escHtml(v.meaning)}</div>
                  </div>
                  <button type="button" class="btn btn-sm ${isExpanded ? "btn-primary" : ""}" data-toggle-vocab="${v.id}">
                    ${isExpanded ? "▾ Thu gọn" : "▸ Chi tiết & Nét viết"}
                  </button>
                </div>
                ${
                  isExpanded
                    ? `
                  <div class="vocab-detail">
                    <div class="radical-list">
                      ${v.radicals
                        .map(
                          (r) => `
                        <div class="radical-item">
                          <span class="radical-char">${escHtml(r.char)}</span>
                          <strong>Bộ ${escHtml(r.radical)}</strong> • <em>${escHtml(r.structure)}</em> — ${escHtml(r.detail)}
                        </div>`
                        )
                        .join("")}
                    </div>
                    <div class="etymology-box"><strong>Ý nghĩa hình thành:</strong> ${escHtml(v.etymology)}</div>
                    <div class="example-box">
                      <div>${renderRuby(v.example.tokens)}</div>
                    </div>
                    ${renderStrokePanel(v)}
                  </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  // ===== 2. GRAMMAR =====
  function renderGrammarSlide() {
    const items = DATA.grammar;
    const idx = Math.min(state.slideIndex.grammar, items.length - 1);
    state.slideIndex.grammar = Math.max(0, idx);
    const g = items[idx];
    const isRev = state.revealedGrammar.has(g.id);

    const nav = renderSlideNav(
      "grammar",
      idx,
      items.length,
      `<span class="badge">Ngữ pháp trọng tâm</span><span class="badge badge-dark">${escHtml(g.lessons)}</span>`,
      items.map((it) => it.navLabel || it.title.replace(/^\d+\.\s*/, ""))
    );

    const kwHtml = (g.keywords || []).map((k) => renderGWord(k.c, k.p, k.m, true)).join("");

    return `
      ${nav}
      <div class="slide-stage ratio-48-52">
        <div class="stage-panel">
          <h2 class="grammar-title">${escHtml(g.title)}</h2>
          ${kwHtml ? `<div class="grammar-keywords">${kwHtml}</div>` : ""}
          <div class="grammar-formula">${renderRichText(g.formula)}</div>
          <p class="grammar-explain">${renderRichText(g.explanation)}</p>
          <div class="grammar-tip" style="margin-top:auto;">
            <strong>Ghi nhớ:</strong> ${renderRichText(g.tip)}
          </div>
        </div>

        <div class="stage-panel">
          <div>
            <div class="panel-block-title">Ví dụ minh họa</div>
            <div class="grammar-examples">
              ${g.examples
                .map(
                  (ex) => `
                <div class="example-box">
                  <div>${renderRuby(ex.tokens, { hl: ex.hl })}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="practice-box">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;">
              <span class="badge">Thực hành</span>
              <button type="button" class="btn btn-primary btn-sm" data-toggle-g="${g.id}">
                ${isRev ? "Ẩn đáp án" : "Hiện đáp án"}
              </button>
            </div>
            <div>${renderRuby(g.practice.promptTokens)}</div>
            <div class="example-vi">${escHtml(g.practice.promptVi)}</div>
            <div class="reveal-slot ${isRev ? "is-answer" : ""}" style="min-height:48px;margin-top:8px;padding:8px 12px;">
              ${
                isRev
                  ? `<strong>Đáp án:</strong> ${escHtml(g.practice.answer)}`
                  : `<span class="reveal-placeholder">Bấm "Hiện đáp án" để kiểm tra.</span>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderGrammarList() {
    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">2. Trọng điểm Ngữ pháp Giáo trình chuẩn HSK 1 (10 chủ điểm)</h2>
          <p class="section-desc">Bao gồm câu chữ 是, 的, hệ thống đại từ nghi vấn, phương vị từ, 在/有, năng nguyện, 了 và 是…的.</p>
        </div>
      </div>
      <div class="grammar-list">
        ${DATA.grammar
          .map((g) => {
            const isRev = state.revealedGrammar.has(g.id);
            const kwHtml = (g.keywords || []).map((k) => renderGWord(k.c, k.p, k.m, true)).join("");
            return `
              <div class="card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="q-head">
                  <h3 class="grammar-title">${escHtml(g.title)}</h3>
                  <span class="badge">${escHtml(g.lessons)}</span>
                </div>
                ${kwHtml ? `<div class="grammar-keywords">${kwHtml}</div>` : ""}
                <div class="grammar-formula">${renderRichText(g.formula)}</div>
                <p class="grammar-explain">${renderRichText(g.explanation)}</p>
                <div class="grammar-examples">
                  ${g.examples
                    .map(
                      (ex) => `
                    <div class="example-box">
                      <div>${renderRuby(ex.tokens, { hl: ex.hl })}</div>
                    </div>`
                    )
                    .join("")}
                </div>
                <div class="grammar-tip"><strong>Ghi nhớ:</strong> ${renderRichText(g.tip)}</div>
                <div class="practice-box">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div>
                      <span class="badge">Thực hành</span>
                      <div style="margin-top:4px;">${renderRuby(g.practice.promptTokens)}</div>
                      <div class="example-vi">${escHtml(g.practice.promptVi)}</div>
                    </div>
                    <button type="button" class="btn btn-primary btn-sm" data-toggle-g="${g.id}">
                      ${isRev ? "Ẩn đáp án" : "Hiện đáp án"}
                    </button>
                  </div>
                  ${isRev ? `<div class="reveal-slot is-answer" style="min-height:auto;margin-top:8px;"><strong>Đáp án:</strong> ${escHtml(g.practice.answer)}</div>` : ""}
                </div>
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  // ===== 3. LISTENING =====
  function renderListeningMedia(partObj, q, revAns, selVal) {
    if (q.type === "tf") {
      return `
        <div class="img-single-center">
          <img class="exam-img" src="${q.image}" alt="Hình câu nghe" />
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${["√", "×"]
              .map((val) => {
                const cls = getOptionStateClass(selVal, q.answer, val, revAns);
                return `<button type="button" class="text-opt-pill ${cls}" data-pick-l="${q.id}" data-val="${val}">
                  <strong style="font-size:15pt;">${val}</strong> ${val === "√" ? "Đúng" : "Sai"}
                </button>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }
    if (q.type === "abc_img") {
      return `
        <div class="opt-grid-3">
          ${q.options
            .map((op) => {
              const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
              return `
                <button type="button" class="opt-tile ${cls}" data-pick-l="${q.id}" data-val="${op.label}">
                  <img src="${op.image}" alt="Tranh ${op.label}" />
                  <span class="opt-letter">${op.label}</span>
                </button>`;
            })
            .join("")}
        </div>
      `;
    }
    if (q.type === "match_img") {
      return `
        <div class="opt-grid-5">
          ${partObj.sharedImages
            .map((op) => {
              const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
              return `
                <button type="button" class="opt-tile ${cls}" data-pick-l="${q.id}" data-val="${op.label}">
                  <img src="${op.image}" alt="Tranh ${op.label}" />
                  <span class="opt-letter">${op.label}</span>
                </button>`;
            })
            .join("")}
        </div>
      `;
    }
    return `
      <div class="text-opts-col" style="margin:auto 0;">
        ${q.options
          .map((op) => {
            const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
            return `
              <button type="button" class="text-opt-pill ${cls}" data-pick-l="${q.id}" data-val="${op.label}">
                <strong style="font-size:13pt;">${op.label}.</strong> ${renderRuby(op.tokens)}
              </button>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderListeningSlide() {
    const flat = flattenQuestions(DATA.listening);
    const idx = Math.min(state.slideIndex.listening, flat.length - 1);
    state.slideIndex.listening = Math.max(0, idx);
    const { partObj, q } = flat[idx];
    const dur = Math.max(1, q.end - q.start);
    const revScript = state.revealedLScript.has(q.id);
    const revAns = state.revealedLAns.has(q.id);
    const selVal = state.selectedListening[q.id] || "";

    const nav = renderSlideNav(
      "listening",
      idx,
      flat.length,
      `<span class="slide-part-label">${escHtml(partObj.partTitle)}</span>`,
      flat.map((f, i) => `Câu ${i + 1} (Phần ${f.partObj.part})`)
    );

    return `
      ${nav}
      <div class="slide-stage ratio-58-42">
        <div class="stage-panel">
          <div class="audio-bar" data-qid="${q.id}" data-start="${q.start}" data-end="${q.end}">
            <button type="button" class="btn btn-sm btn-primary" data-play-q="${q.id}" data-start="${q.start}" data-end="${q.end}">▶ Nghe câu</button>
            <div class="audio-progress-wrap"><div class="audio-progress-fill"></div></div>
            <span class="audio-time">00:00 / ${formatSec(dur)}</span>
          </div>
          ${renderListeningMedia(partObj, q, revAns, selVal)}
        </div>

        <div class="stage-panel">
          <div class="q-head">
            <span class="q-num">Câu ${idx + 1} / ${flat.length}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${revScript ? "btn-primary" : ""}" data-l-script="${q.id}">
                ${revScript ? "Ẩn Script" : "Hiện Script"}
              </button>
              <button type="button" class="btn btn-sm btn-accent" data-l-ans="${q.id}">
                ${revAns ? "Ẩn Đáp án" : "Hiện Đáp án"}
              </button>
            </div>
          </div>

          <div>
            <div class="panel-block-title">Nội dung nghe (Script)</div>
            <div class="reveal-slot ${revScript ? "is-script" : ""}">
              ${
                revScript
                  ? q.script
                      .map(
                        (line) => `
                      <div style="margin-bottom:4px;">
                        ${line.speaker ? `<strong>${escHtml(line.speaker)}</strong> ` : ""}${renderRuby(line.tokens)}
                      </div>`
                      )
                      .join("")
                  : `<span class="reveal-placeholder">Bấm "Hiện Script" để hiển thị lời thoại (chữ Hán + Pinyin).</span>`
              }
            </div>
          </div>

          <div>
            <div class="panel-block-title">Đáp án & Giải thích</div>
            <div class="reveal-slot ${revAns ? "is-answer" : ""}">
              ${
                revAns
                  ? `<div><strong>Đáp án đúng: ${escHtml(q.answer)}</strong></div><div style="margin-top:4px;font-size:11pt;">${escHtml(q.explain)}</div>`
                  : `<span class="reveal-placeholder">Chọn phương án bên trái rồi bấm "Hiện Đáp án".</span>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderListeningList() {
    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">3. Luyện Nghe (12 câu / 4 phần)</h2>
          <p class="section-desc">Nghe từng câu với trình phát tích hợp, chọn đáp án và kiểm tra Script.</p>
        </div>
      </div>
      ${DATA.listening
        .map(
          (p) => `
        <div class="part-block">
          <div class="part-banner">
            <h3>${escHtml(p.partTitle)}</h3>
            <span>${escHtml(p.partDesc)}</span>
          </div>
          ${
            p.sharedImages
              ? `<div class="bank-grid-5">${p.sharedImages
                  .map(
                    (op) => `
                <div class="opt-tile" style="cursor:default;">
                  <img src="${op.image}" alt="Tranh ${op.label}" />
                  <span class="opt-letter">${op.label}</span>
                </div>`
                  )
                  .join("")}</div>`
              : ""
          }
          <div class="q-list">
            ${p.questions
              .map((q) => {
                const dur = Math.max(1, q.end - q.start);
                const revScript = state.revealedLScript.has(q.id);
                const revAns = state.revealedLAns.has(q.id);
                const selVal = state.selectedListening[q.id] || "";
                const media =
                  q.type === "match_img"
                    ? `<div class="choice-strip">
                        <span style="font-weight:700;font-size:10.5pt;">Chọn tranh:</span>
                        ${p.sharedImages
                          .map((op) => {
                            const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
                            return `<button type="button" class="choice-btn ${cls}" data-pick-l="${q.id}" data-val="${op.label}">${op.label}</button>`;
                          })
                          .join("")}
                      </div>`
                    : renderListeningMedia(p, q, revAns, selVal);

                return `
                  <div class="card" style="display:flex;flex-direction:column;gap:10px;">
                    <div class="q-head">
                      <span class="q-num">Câu ${q.id.replace("L", "")}</span>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-sm ${revScript ? "btn-primary" : ""}" data-l-script="${q.id}">
                          ${revScript ? "Ẩn Script" : "Hiện Script"}
                        </button>
                        <button type="button" class="btn btn-sm btn-accent" data-l-ans="${q.id}">
                          ${revAns ? "Ẩn Đáp án" : "Hiện Đáp án"}
                        </button>
                      </div>
                    </div>
                    <div class="audio-bar" data-qid="${q.id}" data-start="${q.start}" data-end="${q.end}">
                      <button type="button" class="btn btn-sm btn-primary" data-play-q="${q.id}" data-start="${q.start}" data-end="${q.end}">▶ Nghe câu</button>
                      <div class="audio-progress-wrap"><div class="audio-progress-fill"></div></div>
                      <span class="audio-time">00:00 / ${formatSec(dur)}</span>
                    </div>
                    ${media}
                    ${
                      revScript
                        ? `<div class="reveal-slot is-script" style="min-height:auto;">
                            ${q.script
                              .map(
                                (line) => `<div>${line.speaker ? `<strong>${escHtml(line.speaker)}</strong> ` : ""}${renderRuby(line.tokens)}</div>`
                              )
                              .join("")}
                          </div>`
                        : ""
                    }
                    ${
                      revAns
                        ? `<div class="reveal-slot is-answer" style="min-height:auto;"><strong>Đáp án đúng: ${escHtml(q.answer)}</strong> — ${escHtml(q.explain)}</div>`
                        : ""
                    }
                  </div>`;
              })
              .join("")}
          </div>
        </div>`
        )
        .join("")}
    `;
  }

  // ===== 4. READING =====
  function renderReadingSlide() {
    const flat = flattenQuestions(DATA.reading);
    const idx = Math.min(state.slideIndex.reading, flat.length - 1);
    state.slideIndex.reading = Math.max(0, idx);
    const { partObj, q } = flat[idx];
    const revAns = state.revealedRAns.has(q.id);
    const selVal = state.selectedReading[q.id] || "";

    const nav = renderSlideNav(
      "reading",
      idx,
      flat.length,
      `<span class="slide-part-label">${escHtml(partObj.partTitle)}</span>`,
      flat.map((f, i) => `Câu ${i + 1} (Phần ${f.partObj.part})`)
    );

    let leftHtml = "";
    let choicesHtml = "";

    if (q.type === "tf") {
      leftHtml = `
        <div class="img-single-center">
          <img class="exam-img" src="${q.image}" alt="Hình câu đọc" />
        </div>`;
      choicesHtml = `
        <div class="choice-strip">
          ${["√", "×"]
            .map((val) => {
              const cls = getOptionStateClass(selVal, q.answer, val, revAns);
              return `<button type="button" class="text-opt-pill ${cls}" data-pick-r="${q.id}" data-val="${val}">
                <strong style="font-size:15pt;">${val}</strong> ${val === "√" ? "Đúng" : "Sai"}
              </button>`;
            })
            .join("")}
        </div>`;
    } else if (q.type === "match_img") {
      leftHtml = `
        <div class="opt-grid-5">
          ${partObj.sharedImages
            .map((op) => {
              const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
              return `
                <button type="button" class="opt-tile ${cls}" data-pick-r="${q.id}" data-val="${op.label}">
                  <img src="${op.image}" alt="Tranh ${op.label}" />
                  <span class="opt-letter">${op.label}</span>
                </button>`;
            })
            .join("")}
        </div>`;
      choicesHtml = `
        <div class="choice-strip">
          <span style="font-weight:700;font-size:10.5pt;">Chọn tranh:</span>
          ${partObj.sharedImages
            .map((op) => {
              const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
              return `<button type="button" class="choice-btn ${cls}" data-pick-r="${q.id}" data-val="${op.label}">${op.label}</button>`;
            })
            .join("")}
        </div>`;
    } else {
      leftHtml = `
        <div class="panel-block-title">Bảng lựa chọn A–E</div>
        <div class="text-opts-col">
          ${partObj.sharedOptions
            .map((op) => {
              const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
              return `
                <button type="button" class="text-opt-pill ${cls}" data-pick-r="${q.id}" data-val="${op.label}">
                  <strong style="font-size:12.5pt;">${op.label}.</strong> ${renderRuby(op.tokens)}
                </button>`;
            })
            .join("")}
        </div>`;
      choicesHtml = `
        <div class="choice-strip">
          <span style="font-weight:700;font-size:10.5pt;">Chọn đáp án:</span>
          ${partObj.sharedOptions
            .map((op) => {
              const cls = getOptionStateClass(selVal, q.answer, op.label, revAns);
              return `<button type="button" class="choice-btn ${cls}" data-pick-r="${q.id}" data-val="${op.label}">${op.label}</button>`;
            })
            .join("")}
        </div>`;
    }

    return `
      ${nav}
      <div class="slide-stage ratio-56-44">
        <div class="stage-panel">
          ${leftHtml}
        </div>

        <div class="stage-panel">
          <div class="q-head">
            <span class="q-num">Câu ${idx + 1} / ${flat.length}</span>
            <button type="button" class="btn btn-sm btn-accent" data-r-ans="${q.id}">
              ${revAns ? "Ẩn Đáp án" : "Hiện Đáp án & Dịch"}
            </button>
          </div>

          <div class="example-box" style="padding:12px 16px;">
            ${renderRuby(q.tokens, { large: q.type === "tf" })}
          </div>

          ${choicesHtml}

          <div style="margin-top:auto;">
            <div class="panel-block-title">Đáp án & Giải thích</div>
            <div class="reveal-slot ${revAns ? "is-answer" : ""}">
              ${
                revAns
                  ? `<div><strong>Đáp án đúng: ${escHtml(q.answer)}</strong>${q.vi ? ` — <em>"${escHtml(q.vi)}"</em>` : ""}</div>
                     <div style="margin-top:4px;font-size:11pt;">${escHtml(q.explain)}</div>`
                  : `<span class="reveal-placeholder">Chọn phương án rồi bấm "Hiện Đáp án & Dịch".</span>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderReadingList() {
    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">4. Luyện Đọc (12 câu / 4 phần)</h2>
          <p class="section-desc">Đầy đủ 4 dạng bài đọc hiểu HSK 1 với phần chọn đáp án trực tiếp.</p>
        </div>
      </div>
      ${DATA.reading
        .map(
          (p) => `
        <div class="part-block">
          <div class="part-banner">
            <h3>${escHtml(p.partTitle)}</h3>
            <span>${escHtml(p.partDesc)}</span>
          </div>
          ${
            p.sharedImages
              ? `<div class="bank-grid-5">${p.sharedImages
                  .map(
                    (op) => `
                <div class="opt-tile" style="cursor:default;">
                  <img src="${op.image}" alt="Tranh ${op.label}" />
                  <span class="opt-letter">${op.label}</span>
                </div>`
                  )
                  .join("")}</div>`
              : ""
          }
          ${
            p.sharedOptions
              ? `<div class="bank-box">${p.sharedOptions
                  .map(
                    (op) => `
                <div class="text-opt-pill" style="cursor:default;">
                  <strong>${op.label}.</strong> ${renderRuby(op.tokens)}
                </div>`
                  )
                  .join("")}</div>`
              : ""
          }
          <div class="q-list">
            ${p.questions
              .map((q) => {
                const revAns = state.revealedRAns.has(q.id);
                const selVal = state.selectedReading[q.id] || "";
                let body = "";
                if (q.type === "tf") {
                  body = `
                    <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
                      <img class="exam-img" style="max-height:140px;" src="${q.image}" alt="Hình câu đọc" />
                      <div>${renderRuby(q.tokens, { large: true })}</div>
                      <div class="choice-strip">
                        ${["√", "×"]
                          .map((val) => {
                            const cls = getOptionStateClass(selVal, q.answer, val, revAns);
                            return `<button type="button" class="text-opt-pill ${cls}" data-pick-r="${q.id}" data-val="${val}"><strong>${val}</strong> ${val === "√" ? "Đúng" : "Sai"}</button>`;
                          })
                          .join("")}
                      </div>
                    </div>`;
                } else {
                  const labels = (p.sharedImages || p.sharedOptions).map((o) => o.label);
                  body = `
                    <div>${renderRuby(q.tokens)}</div>
                    <div class="choice-strip">
                      <span style="font-weight:700;font-size:10.5pt;">Chọn:</span>
                      ${labels
                        .map((lbl) => {
                          const cls = getOptionStateClass(selVal, q.answer, lbl, revAns);
                          return `<button type="button" class="choice-btn ${cls}" data-pick-r="${q.id}" data-val="${lbl}">${lbl}</button>`;
                        })
                        .join("")}
                    </div>`;
                }
                return `
                  <div class="card" style="display:flex;flex-direction:column;gap:10px;">
                    <div class="q-head">
                      <span class="q-num">Câu ${q.id.replace("R", "")}</span>
                      <button type="button" class="btn btn-sm btn-accent" data-r-ans="${q.id}">
                        ${revAns ? "Ẩn Đáp án" : "Hiện Đáp án & Dịch"}
                      </button>
                    </div>
                    ${body}
                    ${
                      revAns
                        ? `<div class="reveal-slot is-answer" style="min-height:auto;">
                            <strong>Đáp án đúng: ${escHtml(q.answer)}</strong>${q.vi ? ` — <em>"${escHtml(q.vi)}"</em>` : ""}
                            <div style="margin-top:4px;">${escHtml(q.explain)}</div>
                          </div>`
                        : ""
                    }
                  </div>`;
              })
              .join("")}
          </div>
        </div>`
        )
        .join("")}
    `;
  }

  // ===== 5. PINYIN DRILL =====
  function renderPinyinSlide() {
    const items = DATA.pinyinDrill;
    const idx = Math.min(state.slideIndex.pinyin, items.length - 1);
    state.slideIndex.pinyin = Math.max(0, idx);
    const item = items[idx];
    const isRev = state.revealedPinyin.has(item.id);
    const typed = state.pinyinInputs[item.id] || "";

    const nav = renderSlideNav(
      "pinyin",
      idx,
      items.length,
      `<span class="badge">Nhìn Hán tự viết lại Pinyin</span>`,
      items.map((it) => it.hanzi)
    );

    return `
      ${nav}
      <div class="slide-stage">
        <div class="stage-panel" style="justify-content:center;">
          <div class="q-head">
            <span class="q-num">Mục #${item.id} / ${items.length}</span>
            <button type="button" class="btn btn-sm ${isRev ? "btn-primary" : "btn-accent"}" data-p-ans="${item.id}">
              ${isRev ? "Ẩn Pinyin" : "Hiện Pinyin"}
            </button>
          </div>
          <div style="text-align:center;padding:18px 0;">
            ${renderRuby(item.tokens, { large: true, hideRuby: !isRev })}
          </div>
          <input
            type="text"
            class="pinyin-input"
            data-p-input="${item.id}"
            value="${escHtml(typed)}"
            placeholder="Nhập Pinyin để kiểm tra..."
          />
        </div>

        <div class="stage-panel" style="justify-content:center;">
          <div class="panel-block-title">Đáp án & Quy tắc phát âm</div>
          <div class="reveal-slot ${isRev ? "is-answer" : ""}" style="min-height:160px;">
            ${
              isRev
                ? `<div style="font-size:13.5pt;"><strong>Pinyin chuẩn:</strong> <span style="color:var(--accent);font-weight:800;">${escHtml(item.pinyinFull)}</span> — ${escHtml(item.meaning)}</div>
                   <div style="margin-top:10px;font-size:11.5pt;"><strong>Quy tắc cần nhớ:</strong> ${escHtml(item.tip)}</div>`
                : `<span class="reveal-placeholder">Viết hoặc gõ Pinyin của từ bên trái, sau đó bấm "Hiện Pinyin" để đối chiếu.</span>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderPinyinList() {
    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">5. Nhìn Hán tự viết lại Pinyin (15 mục)</h2>
          <p class="section-desc">Luyện thanh điệu, biến điệu 不/一, thanh nhẹ, quy tắc ü và âm uốn lưỡi 儿化.</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-sm" id="btn-pinyin-show-all">Hiện tất cả</button>
          <button type="button" class="btn btn-sm" id="btn-pinyin-hide-all">Ẩn tất cả</button>
        </div>
      </div>
      <div class="pinyin-grid">
        ${DATA.pinyinDrill
          .map((item) => {
            const isRev = state.revealedPinyin.has(item.id);
            const typed = state.pinyinInputs[item.id] || "";
            return `
              <div class="card" style="display:flex;flex-direction:column;gap:10px;">
                <div class="q-head">
                  <span class="q-num">Mục #${item.id}</span>
                  <button type="button" class="btn btn-sm ${isRev ? "btn-primary" : "btn-accent"}" data-p-ans="${item.id}">
                    ${isRev ? "Ẩn Pinyin" : "Hiện Pinyin"}
                  </button>
                </div>
                <div style="text-align:center;padding:4px 0;">
                  ${renderRuby(item.tokens, { large: true, hideRuby: !isRev })}
                </div>
                <input type="text" class="pinyin-input" data-p-input="${item.id}" value="${escHtml(typed)}" placeholder="Nhập Pinyin..." />
                ${
                  isRev
                    ? `<div class="reveal-slot is-answer" style="min-height:auto;">
                        <div><strong>${escHtml(item.pinyinFull)}</strong> — ${escHtml(item.meaning)}</div>
                        <div style="margin-top:4px;font-size:10.5pt;">${escHtml(item.tip)}</div>
                      </div>`
                    : ""
                }
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  // ===== Main Render =====
  function render() {
    const isSlide = state.viewMode === "slide";
    document.body.classList.toggle("mode-slide", isSlide);
    document.body.classList.toggle("mode-list", !isSlide);
    document.body.classList.toggle("pinyin-hidden", !state.showPinyin);
    document.documentElement.style.setProperty("--hanzi-size", `${state.hanziPt}pt`);

    document.getElementById("font-readout").textContent = `${state.hanziPt}pt`;
    document.getElementById("pinyin-status").textContent = state.showPinyin ? "BẬT" : "TẮT";
    document.getElementById("btn-toggle-pinyin").classList.toggle("active", state.showPinyin);
    document.getElementById("btn-mode-list").classList.toggle("active", !isSlide);
    document.getElementById("btn-mode-slide").classList.toggle("active", isSlide);

    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === state.activeTab);
    });

    if (state.activeTab === "vocab") {
      mainEl.innerHTML = isSlide ? renderVocabSlide() : renderVocabList();
      initWritersInDom();
    } else {
      destroyWriters();
      if (state.activeTab === "grammar") mainEl.innerHTML = isSlide ? renderGrammarSlide() : renderGrammarList();
      else if (state.activeTab === "listening") mainEl.innerHTML = isSlide ? renderListeningSlide() : renderListeningList();
      else if (state.activeTab === "reading") mainEl.innerHTML = isSlide ? renderReadingSlide() : renderReadingList();
      else if (state.activeTab === "pinyin") mainEl.innerHTML = isSlide ? renderPinyinSlide() : renderPinyinList();
    }
    updateAudioBars();
  }

  // ===== Events =====
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopAudio();
      state.activeTab = btn.getAttribute("data-tab");
      render();
      if (state.viewMode === "list") window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.getElementById("btn-mode-list").addEventListener("click", () => {
    state.viewMode = "list";
    render();
  });

  document.getElementById("btn-mode-slide").addEventListener("click", () => {
    state.viewMode = "slide";
    render();
  });

  document.getElementById("btn-toggle-pinyin").addEventListener("click", () => {
    state.showPinyin = !state.showPinyin;
    render();
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    state.hanziPt = Math.max(18, state.hanziPt - 2);
    render();
  });

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    state.hanziPt = Math.min(32, state.hanziPt + 2);
    render();
  });

  mainEl.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;

    if (t.hasAttribute("data-vfilter")) {
      state.vocabFilter = t.getAttribute("data-vfilter");
      state.slideIndex.vocab = 0;
      render();
    } else if (t.hasAttribute("data-toggle-vocab")) {
      const id = Number(t.getAttribute("data-toggle-vocab"));
      if (state.expandedVocab.has(id)) state.expandedVocab.delete(id);
      else state.expandedVocab.add(id);
      render();
    } else if (t.hasAttribute("data-play-strokes")) {
      playGroupStrokes(t.getAttribute("data-play-strokes"));
    } else if (t.hasAttribute("data-speed")) {
      state.strokeSpeed = Number(t.getAttribute("data-speed"));
      render();
    } else if (t.hasAttribute("data-toggle-g")) {
      const id = Number(t.getAttribute("data-toggle-g"));
      if (state.revealedGrammar.has(id)) state.revealedGrammar.delete(id);
      else state.revealedGrammar.add(id);
      render();
    } else if (t.hasAttribute("data-play-q")) {
      const qId = t.getAttribute("data-play-q");
      const start = Number(t.getAttribute("data-start"));
      const end = Number(t.getAttribute("data-end"));
      playAudioSegment(qId, start, end);
    } else if (t.hasAttribute("data-pick-l")) {
      const id = t.getAttribute("data-pick-l");
      state.selectedListening[id] = t.getAttribute("data-val");
      render();
    } else if (t.hasAttribute("data-pick-r")) {
      const id = t.getAttribute("data-pick-r");
      state.selectedReading[id] = t.getAttribute("data-val");
      render();
    } else if (t.hasAttribute("data-l-script")) {
      const id = t.getAttribute("data-l-script");
      if (state.revealedLScript.has(id)) state.revealedLScript.delete(id);
      else state.revealedLScript.add(id);
      render();
    } else if (t.hasAttribute("data-l-ans")) {
      const id = t.getAttribute("data-l-ans");
      if (state.revealedLAns.has(id)) state.revealedLAns.delete(id);
      else state.revealedLAns.add(id);
      render();
    } else if (t.hasAttribute("data-r-ans")) {
      const id = t.getAttribute("data-r-ans");
      if (state.revealedRAns.has(id)) state.revealedRAns.delete(id);
      else state.revealedRAns.add(id);
      render();
    } else if (t.hasAttribute("data-p-ans")) {
      const id = Number(t.getAttribute("data-p-ans"));
      if (state.revealedPinyin.has(id)) state.revealedPinyin.delete(id);
      else state.revealedPinyin.add(id);
      render();
    } else if (t.id === "btn-pinyin-show-all") {
      DATA.pinyinDrill.forEach((p) => state.revealedPinyin.add(p.id));
      render();
    } else if (t.id === "btn-pinyin-hide-all") {
      state.revealedPinyin.clear();
      render();
    } else if (t.hasAttribute("data-slide-step")) {
      stepSlide(Number(t.getAttribute("data-slide-step")));
    }
  });

  mainEl.addEventListener("change", (e) => {
    if (e.target && e.target.id === "slide-jump") {
      stopAudio();
      state.slideIndex[state.activeTab] = Number(e.target.value) || 0;
      render();
    }
  });

  mainEl.addEventListener("input", (e) => {
    const inp = e.target;
    if (inp.hasAttribute("data-p-input")) {
      const id = Number(inp.getAttribute("data-p-input"));
      state.pinyinInputs[id] = inp.value;
    }
  });

  function getSlideMax(tab) {
    if (tab === "vocab") return getFilteredVocab().length;
    if (tab === "grammar") return DATA.grammar.length;
    if (tab === "listening") return flattenQuestions(DATA.listening).length;
    if (tab === "reading") return flattenQuestions(DATA.reading).length;
    if (tab === "pinyin") return DATA.pinyinDrill.length;
    return 1;
  }

  function stepSlide(delta) {
    stopAudio();
    const tab = state.activeTab;
    const max = getSlideMax(tab);
    state.slideIndex[tab] = Math.min(max - 1, Math.max(0, state.slideIndex[tab] + delta));
    render();
  }

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (state.viewMode !== "slide") return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    } else if (e.code === "Space") {
      e.preventDefault();
      const tab = state.activeTab;
      if (tab === "vocab") {
        const v = getFilteredVocab()[state.slideIndex.vocab];
        if (v) playGroupStrokes(`v-${v.id}`);
      } else if (tab === "grammar") {
        const g = DATA.grammar[state.slideIndex.grammar];
        if (g) {
          if (state.revealedGrammar.has(g.id)) state.revealedGrammar.delete(g.id);
          else state.revealedGrammar.add(g.id);
          render();
        }
      } else if (tab === "listening") {
        const flat = flattenQuestions(DATA.listening)[state.slideIndex.listening];
        if (flat) {
          const id = flat.q.id;
          if (state.revealedLAns.has(id)) state.revealedLAns.delete(id);
          else state.revealedLAns.add(id);
          render();
        }
      } else if (tab === "reading") {
        const flat = flattenQuestions(DATA.reading)[state.slideIndex.reading];
        if (flat) {
          const id = flat.q.id;
          if (state.revealedRAns.has(id)) state.revealedRAns.delete(id);
          else state.revealedRAns.add(id);
          render();
        }
      } else if (tab === "pinyin") {
        const p = DATA.pinyinDrill[state.slideIndex.pinyin];
        if (p) {
          if (state.revealedPinyin.has(p.id)) state.revealedPinyin.delete(p.id);
          else state.revealedPinyin.add(p.id);
          render();
        }
      }
    }
  });

  render();
})();
