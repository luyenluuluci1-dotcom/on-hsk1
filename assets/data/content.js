(function () {
  /**
   * Build per-character token array for <ruby> rendering.
   * Use "_" in space-separated pinyin string for punctuation/digits without pinyin.
   */
  function tk(chars, pinyins) {
    const cArr = Array.from(chars);
    const pArr = pinyins.trim().split(/\s+/);
    if (cArr.length !== pArr.length) {
      console.error("Token length mismatch:", chars, pinyins);
    }
    return cArr.map((c, idx) => ({
      c,
      p: pArr[idx] === "_" || !pArr[idx] ? "" : pArr[idx]
    }));
  }

  window.HSK1_CONTENT = {
    vocab: [
      // ===== BÀI 1 =====
      {
        id: 1, lesson: 1, hanzi: "你",
        tokens: tk("你", "nǐ"),
        pos: "Đại từ", meaning: "Bạn, anh, chị, em (ngôi thứ 2 số ít)",
        radicals: [
          { char: "你", radical: "亻 (Nhân đứng — người)", structure: "Trái – Phải (Hình thanh + Hội ý)", detail: "Bên trái là 亻 (người), bên phải là 尔 (nhĩ — xưa chỉ ngôi thứ hai)." }
        ],
        etymology: "Đứng đối diện với một 'người' (亻) để gọi trực tiếp người đó là 'bạn' (你).",
        example: { tokens: tk("你好！", "nǐ hǎo _"), vi: "Xin chào!" }
      },
      {
        id: 2, lesson: 1, hanzi: "好",
        tokens: tk("好", "hǎo"),
        pos: "Tính từ", meaning: "Tốt, khỏe, đẹp, được",
        radicals: [
          { char: "好", radical: "女 (Nữ — phụ nữ)", structure: "Trái – Phải (Hội ý)", detail: "Ghép từ bộ 女 (người mẹ/phụ nữ) và chữ 子 (con cái)." }
        ],
        etymology: "Trong văn hóa cổ, người phụ nữ (女) ôm ấp, chăm sóc con cái (子) là hình ảnh trọn vẹn, tốt đẹp nhất → nghĩa là 'tốt, khỏe'.",
        example: { tokens: tk("我很好。", "wǒ hěn hǎo _"), vi: "Tôi rất khỏe." }
      },
      {
        id: 3, lesson: 1, hanzi: "对不起",
        tokens: tk("对不起", "duì bu qǐ"),
        pos: "Động từ / Lời xin lỗi", meaning: "Xin lỗi",
        radicals: [
          { char: "对", radical: "寸 (Thốn — tấc, bàn tay)", structure: "Trái – Phải", detail: "又 (bàn tay) + 寸 (tấc/phép tắc)." },
          { char: "不", radical: "一 (Nhất — nét ngang)", structure: "Độc thể", detail: "Phó từ phủ định cơ bản: không." },
          { char: "起", radical: "走 (Tẩu — đi, chạy)", structure: "Bán bao vây", detail: "走 (đi/bước) + 己 (bản thân)." }
        ],
        etymology: "Nghĩa gốc là 'không (不) thể đối (对) mặt ngẩng lên (起) với người khác' vì thấy áy náy → dùng để nói 'Xin lỗi'.",
        example: { tokens: tk("对不起，我来晚了。", "duì bu qǐ _ wǒ lái wǎn le _"), vi: "Xin lỗi, tôi đến muộn rồi." }
      },

      // ===== BÀI 2 =====
      {
        id: 4, lesson: 2, hanzi: "谢谢",
        tokens: tk("谢谢", "xiè xie"),
        pos: "Động từ", meaning: "Cảm ơn",
        radicals: [
          { char: "谢", radical: "訁/讠 (Ngôn — lời nói)", structure: "Trái – Trung – Phải (Hình thanh)", detail: "讠 (lời nói) ở bên trái + 射 (xạ — chỉ âm đọc)." }
        ],
        etymology: "Dùng lời nói (讠) để bày tỏ lòng biết ơn. Chữ thứ 2 đọc thanh nhẹ (xiè xie).",
        example: { tokens: tk("谢谢你！", "xiè xie nǐ _"), vi: "Cảm ơn bạn!" }
      },
      {
        id: 5, lesson: 2, hanzi: "不客气",
        tokens: tk("不客气", "bú kè qi"),
        pos: "Cụm lịch sự", meaning: "Đừng khách sáo, không có gì",
        radicals: [
          { char: "客", radical: "宀 (Miên — mái nhà)", structure: "Trên – Dưới", detail: "宀 (mái nhà) + 各 (đến) — người từ ngoài đến nhà." },
          { char: "气", radical: "气 (Khí — hơi thở, khí)", structure: "Độc thể", detail: "Hình tượng những làn hơi bốc lên." }
        ],
        etymology: "'Khách khí' (客气) là giữ kẽ như khách đến nhà. 'Bú kèqi' là đừng giữ kẽ/đừng ngại. Lưu ý biến điệu: 不 đứng trước thanh 4 客 (kè) đọc thành bú.",
        example: { tokens: tk("谢谢！—不客气。", "xiè xie _ _ bú kè qi _"), vi: "Cảm ơn! — Không có gì." }
      },
      {
        id: 6, lesson: 2, hanzi: "再见",
        tokens: tk("再见", "zài jiàn"),
        pos: "Động từ", meaning: "Tạm biệt (gặp lại sau)",
        radicals: [
          { char: "再", radical: "冂 (Quynh — khung biên)", structure: "Độc thể", detail: "Nghĩa gốc: một lần nữa, lại." },
          { char: "见", radical: "见 (Kiến — nhìn thấy)", structure: "Độc thể", detail: "Con mắt đặt trên đôi chân người, nghĩa là nhìn/gặp." }
        ],
        etymology: "再 (lại) + 见 (gặp) = 'Hẹn gặp lại!' — lời chào tạm biệt tích cực nhất.",
        example: { tokens: tk("老师，再见！", "lǎo shī _ zài jiàn _"), vi: "Thưa thầy/cô, tạm biệt ạ!" }
      },

      // ===== BÀI 3 =====
      {
        id: 7, lesson: 3, hanzi: "名字",
        tokens: tk("名字", "míng zi"),
        pos: "Danh từ", meaning: "Tên",
        radicals: [
          { char: "名", radical: "口 (Khẩu — cái miệng)", structure: "Trên – Dưới (Hội ý)", detail: "夕 (chiều tối) + 口 (miệng)." },
          { char: "字", radical: "子 (Tử — con cái)", structure: "Trên – Dưới (Hội ý)", detail: "宀 (mái nhà) + 子 (con trẻ)." }
        ],
        etymology: "Chiều tối (夕) trời tối không thấy mặt nhau, phải dùng miệng (口) xưng 'tên' (名). Còn 字 là sinh con (子) dưới mái nhà (宀), ngày xưa con trưởng thành được đặt tên tự.",
        example: { tokens: tk("你叫什么名字？", "nǐ jiào shén me míng zi _"), vi: "Bạn tên là gì?" }
      },
      {
        id: 8, lesson: 3, hanzi: "老师",
        tokens: tk("老师", "lǎo shī"),
        pos: "Danh từ", meaning: "Giáo viên, thầy giáo, cô giáo",
        radicals: [
          { char: "老", radical: "耂 (Lão — người già)", structure: "Trên – Dưới", detail: "Hình người già chống gậy, tóc bạc." },
          { char: "师", radical: "巾 (Cân — khăn, cờ)", structure: "Trái – Phải", detail: "Nghĩa gốc chỉ đội quân đông đúc hoặc người dẫn dắt." }
        ],
        etymology: "Người lớn tuổi giàu kinh nghiệm (老) truyền dạy kiến thức cho nhiều người (师) gọi là thầy/cô giáo.",
        example: { tokens: tk("他是我的汉语老师。", "tā shì wǒ de hàn yǔ lǎo shī _"), vi: "Anh ấy là giáo viên tiếng Trung của tôi." }
      },
      {
        id: 9, lesson: 3, hanzi: "学生",
        tokens: tk("学生", "xué sheng"),
        pos: "Danh từ", meaning: "Học sinh, sinh viên",
        radicals: [
          { char: "学", radical: "子 (Tử — đứa trẻ)", structure: "Trên – Dưới", detail: "Hai bàn tay nâng/che mái nhà 冖 cho đứa trẻ 子 học." },
          { char: "生", radical: "生 (Sinh — sinh trưởng)", structure: "Độc thể", detail: "Hình mầm cây non nhú lên khỏi mặt đất." }
        ],
        etymology: "Đứa trẻ (子) được dạy dỗ để nảy mầm tri thức và trưởng thành (生) → người đi học.",
        example: { tokens: tk("我不是学生。", "wǒ bú shì xué sheng _"), vi: "Tôi không phải là học sinh." }
      },

      // ===== BÀI 4 =====
      {
        id: 10, lesson: 4, hanzi: "汉语",
        tokens: tk("汉语", "Hàn yǔ"),
        pos: "Danh từ", meaning: "Tiếng Hán, tiếng Trung Quốc",
        radicals: [
          { char: "汉", radical: "氵 (Thủy — nước)", structure: "Trái – Phải", detail: "氵 (nước) + 又. Tên sông Hán Thủy, sau thành tên triều đại Hán." },
          { char: "语", radical: "讠 (Ngôn — lời nói)", structure: "Trái – Phải (Hình thanh)", detail: "讠 (lời nói) + 吾 (ngô — chỉ âm đọc)." }
        ],
        etymology: "Ngôn ngữ (语) của dân tộc Hán (汉) — bộ 讠 biểu thị tiếng nói.",
        example: { tokens: tk("我学习汉语。", "wǒ xué xí hàn yǔ _"), vi: "Tôi học tiếng Trung." }
      },
      {
        id: 11, lesson: 4, hanzi: "同学",
        tokens: tk("同学", "tóng xué"),
        pos: "Danh từ", meaning: "Bạn học",
        radicals: [
          { char: "同", radical: "口 (Khẩu — miệng)", structure: "Bán bao vây", detail: "Một mái che 冂 cùng một tiếng nói 一口 → cùng nhau." },
          { char: "学", radical: "子 (Tử — đứa trẻ)", structure: "Trên – Dưới", detail: "Học tập." }
        ],
        etymology: "同 (cùng) + 学 (học) = người cùng học chung trường, chung lớp.",
        example: { tokens: tk("她是我的同学。", "tā shì wǒ de tóng xué _"), vi: "Cô ấy là bạn học của tôi." }
      },
      {
        id: 12, lesson: 4, hanzi: "朋友",
        tokens: tk("朋友", "péng you"),
        pos: "Danh từ", meaning: "Bạn bè",
        radicals: [
          { char: "朋", radical: "月 (Nguyệt)", structure: "Trái – Phải (Tượng hình)", detail: "Hai chuỗi vỏ ốc (bối) ghép cạnh nhau, xưa chỉ cặp đôi đồng môn." },
          { char: "友", radical: "又 (Hựu — bàn tay phải)", structure: "Bán bao vây (Hội ý)", detail: "Hai bàn tay nắm lấy nhau." }
        ],
        etymology: "朋 là hai người cùng chí hướng sóng vai, 友 là hai bàn tay nắm chặt hỗ trợ nhau → 'bạn bè'.",
        example: { tokens: tk("我朋友是医生。", "wǒ péng you shì yī shēng _"), vi: "Bạn tôi là bác sĩ." }
      },

      // ===== BÀI 5 =====
      {
        id: 13, lesson: 5, hanzi: "家",
        tokens: tk("家", "jiā"),
        pos: "Danh từ", meaning: "Nhà, gia đình",
        radicals: [
          { char: "家", radical: "宀 (Miên — mái nhà)", structure: "Trên – Dưới (Hội ý)", detail: "Bên trên là mái nhà 宀, bên dưới là bộ 豕 (thỉ — con lợn)." }
        ],
        etymology: "Xã hội nông nghiệp cổ đại xem ngôi nhà (宀) có nuôi gia súc/lợn (豕) dưới mái ấm mới gọi là một 'gia đình' (家) ổn định.",
        example: { tokens: tk("我家有三口人。", "wǒ jiā yǒu sān kǒu rén _"), vi: "Nhà tôi có ba người." }
      },
      {
        id: 14, lesson: 5, hanzi: "女儿",
        tokens: tk("女儿", "nǚ ér"),
        pos: "Danh từ", meaning: "Con gái (của bố mẹ)",
        radicals: [
          { char: "女", radical: "女 (Nữ — phụ nữ)", structure: "Độc thể (Tượng hình)", detail: "Hình người phụ nữ ngồi khoanh tay dịu dàng." },
          { char: "儿", radical: "儿 (Nhi — trẻ nhỏ)", structure: "Độc thể (Tượng hình)", detail: "Hình hai chân người đang bước." }
        ],
        etymology: "女 (nữ) + 儿 (con cái) = người con gái trong gia đình. Chú ý '儿' ở đây đọc rõ âm tiết 'ér' (không phải uốn lưỡi).",
        example: { tokens: tk("他女儿今年九岁。", "tā nǚ ér jīn nián jiǔ suì _"), vi: "Con gái anh ấy năm nay 9 tuổi." }
      },
      {
        id: 15, lesson: 5, hanzi: "岁",
        tokens: tk("岁", "suì"),
        pos: "Lượng từ", meaning: "Tuổi",
        radicals: [
          { char: "岁", radical: "山 (Sơn — núi)", structure: "Trên – Dưới", detail: "Chữ giản thể gồm 山 (núi) ở trên và 夕 (chiều tối) ở dưới." }
        ],
        etymology: "Dùng để nói tuổi (không cần lượng từ 个 trước 岁). Ghi nhớ nhanh: Mặt trời lặn sau núi (夕 dưới 山) lại trôi qua một năm tuổi.",
        example: { tokens: tk("我二十岁了。", "wǒ èr shí suì le _"), vi: "Tôi 20 tuổi rồi." }
      },

      // ===== BÀI 6 =====
      {
        id: 16, lesson: 6, hanzi: "会",
        tokens: tk("会", "huì"),
        pos: "Động từ năng nguyện", meaning: "Biết (qua học tập, rèn luyện); sẽ",
        radicals: [
          { char: "会", radical: "人 (Nhân — người)", structure: "Trên – Dưới", detail: "Chữ giản thể gồm 人 (nhân) ở trên và 云 (vân — mây/nói) ở dưới." }
        ],
        etymology: "Chỉ năng lực nắm được kỹ năng sau khi học (như biết lái xe, biết nói tiếng Trung). Khác với 能 (khả năng khách quan).",
        example: { tokens: tk("我会说汉语。", "wǒ huì shuō hàn yǔ _"), vi: "Tôi biết nói tiếng Trung." }
      },
      {
        id: 17, lesson: 6, hanzi: "说",
        tokens: tk("说", "shuō"),
        pos: "Động từ", meaning: "Nói, nói chuyện",
        radicals: [
          { char: "说", radical: "讠 (Ngôn — lời nói)", structure: "Trái – Phải (Hình thanh)", detail: "Bên trái là 讠 (lời nói), bên phải là 兑 (đoái — chỉ âm)." }
        ],
        etymology: "Cứ thấy bộ 讠 (ngôn) là liên quan đến lời nói, ngôn ngữ (như 语, 谢, 说, 话, 认, 识).",
        example: { tokens: tk("你说什么？", "nǐ shuō shén me _"), vi: "Bạn nói gì cơ?" }
      },
      {
        id: 18, lesson: 6, hanzi: "写",
        tokens: tk("写", "xiě"),
        pos: "Động từ", meaning: "Viết",
        radicals: [
          { char: "写", radical: "冖 (Mịch — khăn trùm)", structure: "Trên – Dưới", detail: "Chữ giản thể gồm 冖 (mái trùm) và 与 (dữ)." }
        ],
        etymology: "Viết chữ lên giấy hoặc thẻ tre dưới mái bàn. Thường kết hợp trong cụm 写字 (viết chữ), 写名字 (viết tên).",
        example: { tokens: tk("请在这儿写名字。", "qǐng zài zhè r xiě míng zi _"), vi: "Xin mời viết tên ở đây." }
      },

      // ===== BÀI 7 =====
      {
        id: 19, lesson: 7, hanzi: "今天",
        tokens: tk("今天", "jīn tiān"),
        pos: "Danh từ thời gian", meaning: "Hôm nay",
        radicals: [
          { char: "今", radical: "人 (Nhân — người)", structure: "Trên – Dưới", detail: "Nghĩa là hiện tại, lúc này." },
          { char: "天", radical: "大 (Đại — to lớn)", structure: "Trên – Dưới (Chỉ sự)", detail: "Một nét ngang 一 trên đầu chữ 大 (người đứng dang tay) → bầu trời, ngày." }
        ],
        etymology: "今 (hiện tại) + 天 (ngày/trời) = ngày hiện tại → 'hôm nay'.",
        example: { tokens: tk("今天天气太热了。", "jīn tiān tiān qì tài rè le _"), vi: "Thời tiết hôm nay nóng quá." }
      },
      {
        id: 20, lesson: 7, hanzi: "看",
        tokens: tk("看", "kàn"),
        pos: "Động từ", meaning: "Nhìn, xem, đọc (sách/báo)",
        radicals: [
          { char: "看", radical: "目 (Mục — con mắt)", structure: "Trên – Dưới (Hội ý)", detail: "Bên trên là 手 (tay biến thể 龵), bên dưới là 目 (con mắt)." }
        ],
        etymology: "Đưa bàn tay (手) che lên trên con mắt (目) để nheo mắt nhìn ra xa → động tác 'nhìn, xem'.",
        example: { tokens: tk("爸爸在看电视呢。", "bà ba zài kàn diàn shì ne _"), vi: "Bố đang xem ti vi đấy." }
      },
      {
        id: 21, lesson: 7, hanzi: "学校",
        tokens: tk("学校", "xué xiào"),
        pos: "Danh từ", meaning: "Trường học",
        radicals: [
          { char: "学", radical: "子 (Tử — con trẻ)", structure: "Trên – Dưới", detail: "Học tập." },
          { char: "校", radical: "木 (Mộc — gỗ, cây)", structure: "Trái – Phải (Hình thanh)", detail: "木 (gỗ — xưa trường học dựng bằng gỗ) + 交 (giao — chỉ âm)." }
        ],
        etymology: "Nơi dựng bằng gỗ (木) để con trẻ đến học (学) → trường học.",
        example: { tokens: tk("你们学校有多少个学生？", "nǐ men xué xiào yǒu duō shao ge xué sheng _"), vi: "Trường các bạn có bao nhiêu học sinh?" }
      },

      // ===== BÀI 8 =====
      {
        id: 22, lesson: 8, hanzi: "想",
        tokens: tk("想", "xiǎng"),
        pos: "Động từ / Năng nguyện", meaning: "Muốn, nhớ, nghĩ",
        radicals: [
          { char: "想", radical: "心 (Tâm — trái tim, suy nghĩ)", structure: "Trên – Dưới (Hình thanh + Hội ý)", detail: "Bên trên là 相 (tương — hình dáng), bên dưới là 心 (tâm trí)." }
        ],
        etymology: "Hình ảnh hiện lên trong tâm trí (心) → 'nhớ, nghĩ, mong muốn'. Các chữ chỉ tâm lý thường có bộ 心 ở dưới.",
        example: { tokens: tk("我想买一些水果。", "wǒ xiǎng mǎi yì xiē shuǐ guǒ _"), vi: "Tôi muốn mua một ít hoa quả." }
      },
      {
        id: 23, lesson: 8, hanzi: "喝",
        tokens: tk("喝", "hē"),
        pos: "Động từ", meaning: "Uống",
        radicals: [
          { char: "喝", radical: "口 (Khẩu — cái miệng)", structure: "Trái – Phải (Hình thanh)", detail: "Bên trái là 口 (miệng), bên phải là 曷 (hạt — chỉ âm)." }
        ],
        etymology: "Dùng miệng (口) để uống nước, uống trà. Phân biệt với 吃 (ăn) cũng dùng bộ 口.",
        example: { tokens: tk("你多喝点儿水。", "nǐ duō hē diǎn r shuǐ _"), vi: "Bạn uống nhiều nước một chút nhé." }
      },
      {
        id: 24, lesson: 8, hanzi: "吃",
        tokens: tk("吃", "chī"),
        pos: "Động từ", meaning: "Ăn",
        radicals: [
          { char: "吃", radical: "口 (Khẩu — cái miệng)", structure: "Trái – Phải (Hình thanh)", detail: "口 (miệng) + 乞 (khất — chỉ âm)." }
        ],
        etymology: "Ăn uống đều phải đưa vào miệng nên đều mang bộ 口 (khẩu) bên trái.",
        example: { tokens: tk("我爱吃米饭。", "wǒ ài chī mǐ fàn _"), vi: "Tôi thích ăn cơm." }
      },
      {
        id: 25, lesson: 8, hanzi: "买",
        tokens: tk("买", "mǎi"),
        pos: "Động từ", meaning: "Mua",
        radicals: [
          { char: "买", radical: "乛 / 乙 (Ất)", structure: "Trên – Dưới", detail: "Giản thể từ 買 (trên là lưới 罒, dưới là vỏ ốc/tiền 贝)." }
        ],
        etymology: "Mẹo phân biệt cặp 买 (mǎi - mua) và 卖 (mài - bán): Thêm dấu thập (+) lên đầu là 'bán' (卖 - có dư mới bán), không có là 'mua' (买).",
        example: { tokens: tk("她们买了很多东西。", "tā men mǎi le hěn duō dōng xi _"), vi: "Họ đã mua rất nhiều đồ." }
      },

      // ===== BÀI 9 =====
      {
        id: 26, lesson: 9, hanzi: "在",
        tokens: tk("在", "zài"),
        pos: "Động từ / Giới từ / Phó từ", meaning: "Ở (vị trí); đang (tiếp diễn)",
        radicals: [
          { char: "在", radical: "土 (Thổ — đất)", structure: "Bán bao vây", detail: "Chứa bộ 土 (đất đai, chỗ đứng)." }
        ],
        etymology: "Có chỗ đứng trên mặt đất (土) → nghĩa gốc là 'tồn tại, ở tại'. Khi đứng trước động từ mang nghĩa 'đang làm gì'.",
        example: { tokens: tk("我在饭馆儿吃饭。", "wǒ zài fàn guǎn r chī fàn _"), vi: "Tôi đang ăn cơm ở quán ăn." }
      },
      {
        id: 27, lesson: 9, hanzi: "工作",
        tokens: tk("工作", "gōng zuò"),
        pos: "Động từ / Danh từ", meaning: "Làm việc; công việc",
        radicals: [
          { char: "工", radical: "工 (Công — thợ, dụng cụ)", structure: "Độc thể (Tượng hình)", detail: "Hình cái thước thợ mộc nối trời và đất." },
          { char: "作", radical: "亻 (Nhân đứng — người)", structure: "Trái – Phải (Hình thanh)", detail: "亻 (con người) + 乍 (sạ — chỉ âm)." }
        ],
        etymology: "Con người (亻) cầm dụng cụ (工) để chế tác và lao động → 'làm việc'.",
        example: { tokens: tk("他在医院工作。", "tā zài yī yuàn gōng zuò _"), vi: "Anh ấy làm việc ở bệnh viện." }
      },
      {
        id: 28, lesson: 9, hanzi: "医生",
        tokens: tk("医生", "yī shēng"),
        pos: "Danh từ", meaning: "Bác sĩ",
        radicals: [
          { char: "医", radical: "匚 (Phương — cái hòm)", structure: "Bán bao vây", detail: "Chữ 矢 (mũi tên — gắp mũi tên trị thương) nằm trong hòm dụng cụ y tế 匚." },
          { char: "生", radical: "生 (Sinh — sự sống)", structure: "Độc thể", detail: "Mầm sống." }
        ],
        etymology: "Người dùng hộp dụng cụ (医) để cứu lấy sự sống (生) → 'bác sĩ'.",
        example: { tokens: tk("我朋友是医生。", "wǒ péng you shì yī shēng _"), vi: "Bạn tôi là bác sĩ." }
      },
      {
        id: 29, lesson: 9, hanzi: "医院",
        tokens: tk("医院", "yī yuàn"),
        pos: "Danh từ", meaning: "Bệnh viện",
        radicals: [
          { char: "医", radical: "匚 (Phương — hòm thuốc)", structure: "Bán bao vây", detail: "Y học, chữa bệnh." },
          { char: "院", radical: "阝 (Phụ — gò đất/tường bao bên trái)", structure: "Trái – Phải", detail: "阝 (tường thành) + 完 (trọn vẹn) → khuôn viên có tường bao." }
        ],
        etymology: "Khuôn viên (院) dùng để khám và chữa bệnh (医) → 'bệnh viện'.",
        example: { tokens: tk("他在医院。", "tā zài yī yuàn _"), vi: "Anh ấy ở bệnh viện." }
      },

      // ===== BÀI 10 =====
      {
        id: 30, lesson: 10, hanzi: "桌子",
        tokens: tk("桌子", "zhuō zi"),
        pos: "Danh từ", meaning: "Cái bàn",
        radicals: [
          { char: "桌", radical: "木 (Mộc — gỗ)", structure: "Trên – Dưới", detail: "Phần dưới là bộ 木 (gỗ — vật liệu làm bàn)." },
          { char: "子", radical: "子 (Tử)", structure: "Độc thể", detail: "Hậu tố danh từ đọc thanh nhẹ (zi)." }
        ],
        etymology: "Đồ vật làm bằng gỗ (木) có mặt phẳng cao (卓 — trác, cao vượt) → cái bàn (phân biệt với 椅子 cái ghế cũng có bộ 木).",
        example: { tokens: tk("这个桌子太小了。", "zhè ge zhuō zi tài xiǎo le _"), vi: "Cái bàn này nhỏ quá." }
      },
      {
        id: 31, lesson: 10, hanzi: "电脑",
        tokens: tk("电脑", "diàn nǎo"),
        pos: "Danh từ", meaning: "Máy vi tính",
        radicals: [
          { char: "电", radical: "乛 / 田 (Điện)", structure: "Độc thể (Tượng hình)", detail: "Tia chớp điện xẹt xuống." },
          { char: "脑", radical: "月 (Nhục — bộ phận cơ thể)", structure: "Trái – Phải", detail: "Bộ 月 (thịt/cơ thể người) ở bên trái chỉ bộ phận cơ thể: bộ não." }
        ],
        etymology: "电 (điện) + 脑 (bộ não) = 'bộ não chạy bằng điện' → máy vi tính (tương tự 电视 nhìn qua điện = tivi, 电话 nói qua điện = điện thoại).",
        example: { tokens: tk("电脑怎么了？", "diàn nǎo zěn me le _"), vi: "Máy tính bị làm sao vậy?" }
      },
      {
        id: 32, lesson: 10, hanzi: "能",
        tokens: tk("能", "néng"),
        pos: "Động từ năng nguyện", meaning: "Có thể (khả năng, điều kiện cho phép)",
        radicals: [
          { char: "能", radical: "月 (Nhục — thịt/cơ thể)", structure: "Trái – Phải", detail: "Chữ tượng hình con gấu (khỏe mạnh, có sức mạnh) → 'có năng lực, có thể'." }
        ],
        etymology: "Chỉ khả năng có làm được không dựa trên điều kiện khách quan hoặc sự cho phép (VD: 能听见吗？ Nghe rõ không? / 不能去 Không thể đi).",
        example: { tokens: tk("能听见我说话吗？", "néng tīng jiàn wǒ shuō huà ma _"), vi: "Có nghe thấy tôi nói không?" }
      },

      // ===== BÀI 11 =====
      {
        id: 33, lesson: 11, hanzi: "现在",
        tokens: tk("现在", "xiàn zài"),
        pos: "Danh từ thời gian", meaning: "Bây giờ, hiện tại",
        radicals: [
          { char: "现", radical: "王 (Ngọc — đá quý)", structure: "Trái – Phải", detail: "王 (ngọc) + 见 (nhìn thấy) → ngọc quý lộ ra, hiện ra trước mắt." },
          { char: "在", radical: "土 (Thổ)", structure: "Bán bao vây", detail: "Ở tại thời điểm này." }
        ],
        etymology: "Điều đang hiện ra (现) ngay tại thời điểm này (在) → 'bây giờ'.",
        example: { tokens: tk("我现在去吃饭。", "wǒ xiàn zài qù chī fàn _"), vi: "Bây giờ tôi đi ăn cơm." }
      },
      {
        id: 34, lesson: 11, hanzi: "时候",
        tokens: tk("时候", "shí hou"),
        pos: "Danh từ", meaning: "Lúc, khi, thời gian",
        radicals: [
          { char: "时", radical: "日 (Nhật — mặt trời)", structure: "Trái – Phải", detail: "日 (mặt trời) + 寸 (tấc) → đo bóng mặt trời để tính giờ." },
          { char: "候", radical: "亻 (Nhân đứng)", structure: "Trái – Phải", detail: "Người đứng quan sát chờ đợi thời khắc." }
        ],
        etymology: "Dùng trong cụm 什么时候 (lúc nào, khi nào) hoặc ...的时候 (lúc...).",
        example: { tokens: tk("妈妈什么时候回来？", "mā ma shén me shí hou huí lái _"), vi: "Mẹ khi nào về?" }
      },
      {
        id: 35, lesson: 11, hanzi: "回",
        tokens: tk("回", "huí"),
        pos: "Động từ", meaning: "Quay về, trở lại",
        radicals: [
          { char: "回", radical: "囗 (Vi — vòng vây)", structure: "Bao vây hoàn toàn (Tượng hình)", detail: "Hai vòng vuông lồng nhau." }
        ],
        etymology: "Hình xoáy nước quay vòng trở lại điểm xuất phát → 'quay về' (回家 về nhà, 回来 quay lại, 回去 quay đi).",
        example: { tokens: tk("我十五分钟后回去。", "wǒ shí wǔ fēn zhōng hòu huí qù _"), vi: "15 phút nữa tôi sẽ quay về." }
      },
      {
        id: 36, lesson: 11, hanzi: "电影",
        tokens: tk("电影", "diàn yǐng"),
        pos: "Danh từ", meaning: "Phim, điện ảnh",
        radicals: [
          { char: "电", radical: "乛 (Điện)", structure: "Độc thể", detail: "Điện." },
          { char: "影", radical: "彡 (Sam — tia sáng/lông)", structure: "Trái – Phải", detail: "景 (cảnh vật dưới mặt trời 日) + 彡 (tia sáng) → hình bóng." }
        ],
        etymology: "Hình ảnh chiếu ra bằng điện (电 + 影) → phim điện ảnh.",
        example: { tokens: tk("我今天不能和你看电影了。", "wǒ jīn tiān bù néng hé nǐ kàn diàn yǐng le _"), vi: "Hôm nay tôi không thể đi xem phim với bạn được rồi." }
      },

      // ===== BÀI 12 =====
      {
        id: 37, lesson: 12, hanzi: "天气",
        tokens: tk("天气", "tiān qì"),
        pos: "Danh từ", meaning: "Thời tiết",
        radicals: [
          { char: "天", radical: "大 (Đại)", structure: "Trên – Dưới", detail: "Bầu trời." },
          { char: "气", radical: "气 (Khí)", structure: "Độc thể", detail: "Không khí, hơi nước, luồng khí trên trời." }
        ],
        etymology: "Các luồng khí (气) vận động trên bầu trời (天) → 'thời tiết'.",
        example: { tokens: tk("今天天气怎么样？", "jīn tiān tiān qì zěn me yàng _"), vi: "Thời tiết hôm nay thế nào?" }
      },
      {
        id: 38, lesson: 12, hanzi: "热",
        tokens: tk("热", "rè"),
        pos: "Tính từ", meaning: "Nóng",
        radicals: [
          { char: "热", radical: "灬 (Hỏa 4 chấm — lửa)", structure: "Trên – Dưới", detail: "Bốn chấm lửa 灬 ở dưới biểu thị nhiệt độ cao, sức nóng." }
        ],
        etymology: "Dưới đáy có bốn chấm lửa (灬) đang đốt → rất nóng.",
        example: { tokens: tk("今天很热。", "jīn tiān hěn rè _"), vi: "Hôm nay rất nóng." }
      },
      {
        id: 39, lesson: 12, hanzi: "冷",
        tokens: tk("冷", "lěng"),
        pos: "Tính từ", meaning: "Lạnh",
        radicals: [
          { char: "冷", radical: "冫 (Băng — nước đá)", structure: "Trái – Phải (Hình thanh)", detail: "Bên trái là 冫 (hai chấm băng giá), bên phải là 令 (lệnh — chỉ âm)." }
        ],
        etymology: "Bộ hai chấm băng (冫) biểu thị băng tuyết, lạnh lẽo (chú ý phân biệt với 氵 ba chấm thủy là nước).",
        example: { tokens: tk("明天不冷。", "míng tiān bù lěng _"), vi: "Ngày mai không lạnh." }
      },
      {
        id: 40, lesson: 12, hanzi: "水果",
        tokens: tk("水果", "shuǐ guǒ"),
        pos: "Danh từ", meaning: "Hoa quả, trái cây",
        radicals: [
          { char: "水", radical: "水 (Thủy — nước)", structure: "Độc thể (Tượng hình)", detail: "Hình dòng nước chảy uốn lượn." },
          { char: "果", radical: "木 (Mộc — cây)", structure: "Lồng nhau (Tượng hình)", detail: "Hình quả tròn 田 mọc trên ngọn cây 木." }
        ],
        etymology: "Trái cây mọc trên cây (果) chứa nhiều nước ngọt (水) → 'hoa quả'.",
        example: { tokens: tk("你喜欢吃什么水果？", "nǐ xǐ huan chī shén me shuǐ guǒ _"), vi: "Bạn thích ăn loại hoa quả nào?" }
      },

      // ===== BÀI 13 =====
      {
        id: 41, lesson: 13, hanzi: "学习",
        tokens: tk("学习", "xué xí"),
        pos: "Động từ", meaning: "Học, học tập",
        radicals: [
          { char: "学", radical: "子 (Tử — trẻ nhỏ)", structure: "Trên – Dưới", detail: "Tiếp thu kiến thức mới." },
          { char: "习", radical: "乙 / 羽 (Vũ — lông chim)", structure: "Độc thể (Tượng hình)", detail: "Một bên cánh chim non tập vỗ cánh nhiều lần." }
        ],
        etymology: "学 là học lý thuyết mới, 习 là chim non vỗ cánh luyện đi luyện lại (ôn tập) → ghép thành 'học tập'.",
        example: { tokens: tk("我在学习做中国菜。", "wǒ zài xué xí zuò Zhōng guó cài _"), vi: "Tôi đang học nấu món Trung Quốc." }
      },
      {
        id: 42, lesson: 13, hanzi: "睡觉",
        tokens: tk("睡觉", "shuì jiào"),
        pos: "Động từ ly hợp", meaning: "Ngủ",
        radicals: [
          { char: "睡", radical: "目 (Mục — mắt)", structure: "Trái – Phải", detail: "目 (mắt) + 垂 (rũ xuống) → mi mắt rũ xuống buồn ngủ." },
          { char: "觉", radical: "见 (Kiến — thấy)", structure: "Trên – Dưới", detail: "Trong từ 睡觉 đọc là jiào (chú ý chữ đa âm: cảm thấy là jué)." }
        ],
        etymology: "Mi mắt (目) sụp xuống (垂) là lúc đi ngủ. Vì là động từ ly hợp nên nếu thêm thời lượng sẽ chèn vào giữa: 睡八个小时觉.",
        example: { tokens: tk("爸爸没睡觉。", "bà ba méi shuì jiào _"), vi: "Bố chưa ngủ / không ngủ." }
      },
      {
        id: 43, lesson: 13, hanzi: "电视",
        tokens: tk("电视", "diàn shì"),
        pos: "Danh từ", meaning: "Ti vi, vô tuyến truyền hình",
        radicals: [
          { char: "电", radical: "乛 (Điện)", structure: "Độc thể", detail: "Điện." },
          { char: "视", radical: "见 (Kiến — nhìn)", structure: "Trái – Phải (Hình thanh)", detail: "礻 (thị — chỉ âm) + 见 (nhìn thấy)." }
        ],
        etymology: "电 (điện) + 视 (nhìn/xem) = nhìn hình ảnh truyền qua điện → 'ti vi'.",
        example: { tokens: tk("他喜欢看电视。", "tā xǐ huan kàn diàn shì _"), vi: "Anh ấy thích xem ti vi." }
      },

      // ===== BÀI 14 =====
      {
        id: 44, lesson: 14, hanzi: "东西",
        tokens: tk("东西", "dōng xi"),
        pos: "Danh từ", meaning: "Đồ vật, đồ đạc",
        radicals: [
          { char: "东", radical: "一 (Nhất)", structure: "Độc thể", detail: "Mặt trời mọc sau thân cây (phương Đông)." },
          { char: "西", radical: "襾 / 西 (Tây)", structure: "Độc thể", detail: "Hình tổ chim lúc mặt trời lặn (phương Tây)." }
        ],
        etymology: "Ngày xưa chợ buôn bán đủ thứ từ Đông sang Tây, dần gọi tắt hàng hóa, đồ đạc là '东西'. Khi chỉ đồ vật, 西 đọc thanh nhẹ (dōngxi).",
        example: { tokens: tk("她们买了很多东西。", "tā men mǎi le hěn duō dōng xi _"), vi: "Họ đã mua rất nhiều đồ." }
      },
      {
        id: 45, lesson: 14, hanzi: "衣服",
        tokens: tk("衣服", "yī fu"),
        pos: "Danh từ", meaning: "Quần áo",
        radicals: [
          { char: "衣", radical: "衣 (Y — áo)", structure: "Độc thể (Tượng hình)", detail: "Hình cổ áo, hai tay áo và tà áo dài." },
          { char: "服", radical: "月 (Nguyệt)", structure: "Trái – Phải", detail: "Trang phục, mặc vào người." }
        ],
        etymology: "Chữ 衣 giữ nguyên nét tượng hình chiếc áo cổ truyền; khi đứng bên trái các chữ khác biến thể thành bộ 衤 (y phục).",
        example: { tokens: tk("这些衣服都很漂亮。", "zhè xiē yī fu dōu hěn piào liang _"), vi: "Những bộ quần áo này đều rất đẹp." }
      },
      {
        id: 46, lesson: 14, hanzi: "漂亮",
        tokens: tk("漂亮", "piào liang"),
        pos: "Tính từ", meaning: "Đẹp, xinh đẹp",
        radicals: [
          { char: "漂", radical: "氵 (Thủy — nước)", structure: "Trái – Phải", detail: "氵 (nước) + 票 (phiếu) → giặt giũ sạch sẽ trắng sáng." },
          { char: "亮", radical: "亠 / 几", structure: "Trên – Trung – Dưới", detail: "Sáng sủa, rạng rỡ." }
        ],
        etymology: "Sạch sẽ tinh tươm (漂) và sáng sủa rạng ngời (亮) → 'xinh đẹp'. Dùng khen đồ vật, quần áo, phong cảnh hoặc người (thường nữ).",
        example: { tokens: tk("太漂亮了，谢谢你！", "tài piào liang le _ xiè xie nǐ _"), vi: "Đẹp quá, cảm ơn bạn!" }
      },
      {
        id: 47, lesson: 14, hanzi: "看见",
        tokens: tk("看见", "kàn jiàn"),
        pos: "Động từ (Bổ ngữ kết quả)", meaning: "Nhìn thấy",
        radicals: [
          { char: "看", radical: "目 (Mục — mắt)", structure: "Trên – Dưới", detail: "Đưa mắt nhìn (hành động)." },
          { char: "见", radical: "见 (Kiến — thấy)", structure: "Độc thể", detail: "Bổ ngữ kết quả: đã thu vào tầm mắt (kết quả)." }
        ],
        etymology: "Phân biệt 看 (nhìn — hành động) vs 看见 (nhìn thấy — kết quả đã thấy vật đó). Phủ định quá khứ dùng 没看见.",
        example: { tokens: tk("你看见我的汉语书了吗？", "nǐ kàn jiàn wǒ de hàn yǔ shū le ma _"), vi: "Bạn có nhìn thấy quyển sách tiếng Trung của tôi không?" }
      },

      // ===== BÀI 15 =====
      {
        id: 48, lesson: 15, hanzi: "认识",
        tokens: tk("认识", "rèn shi"),
        pos: "Động từ", meaning: "Quen biết, nhận biết",
        radicals: [
          { char: "认", radical: "讠 (Ngôn — lời nói)", structure: "Trái – Phải (Hình thanh)", detail: "讠 (lời nói) + 人 (người) → nhận biết mặt người và nói chuyện." },
          { char: "识", radical: "讠 (Ngôn — lời nói)", structure: "Trái – Phải (Hình thanh)", detail: "讠 (lời nói) + 只 (chỉ) → hiểu biết, ghi nhớ." }
        ],
        etymology: "Cả 认 và 识 đều mang bộ Ngôn (讠): qua giao tiếp trò chuyện mà quen biết nhau.",
        example: { tokens: tk("很高兴认识你。", "hěn gāo xìng rèn shi nǐ _"), vi: "Rất vui được quen biết bạn." }
      },
      {
        id: 49, lesson: 15, hanzi: "高兴",
        tokens: tk("高兴", "gāo xìng"),
        pos: "Tính từ", meaning: "Vui vẻ, phấn khởi",
        radicals: [
          { char: "高", radical: "高 (Cao)", structure: "Trên – Trung – Dưới (Tượng hình)", detail: "Hình tòa lầu cao có mái nhọn và cửa sổ." },
          { char: "兴", radical: "八 (Bát)", structure: "Trên – Dưới", detail: "Nhiều tay cùng nâng lên cao → hưng phấn, vui mừng." }
        ],
        etymology: "Tinh thần dâng lên cao (高) và phấn chấn (兴) → 'vui mừng, phấn khởi'.",
        example: { tokens: tk("今天我很高兴。", "jīn tiān wǒ hěn gāo xìng _"), vi: "Hôm nay tôi rất vui." }
      },
      {
        id: 50, lesson: 15, hanzi: "听",
        tokens: tk("听", "tīng"),
        pos: "Động từ", meaning: "Nghe",
        radicals: [
          { char: "听", radical: "口 (Khẩu — miệng)", structure: "Trái – Phải", detail: "Chữ giản thể: miệng 口 ở bên trái + 斤 (cái rìu) ở bên phải." }
        ],
        etymology: "Mẹo nhớ chữ giản thể 听: Lắng nghe (听) bằng cách ghé tai/miệng (口) chú ý nghe từng tiếng bổ rìu (斤). Kết hợp bổ ngữ kết quả thành 听见 (nghe thấy).",
        example: { tokens: tk("能听见我说话吗？", "néng tīng jiàn wǒ shuō huà ma _"), vi: "Bạn có nghe thấy tôi nói không?" }
      }
    ],

    grammar: [
      {
        id: 1,
        title: "1. Câu định danh (Khẳng định • Phủ định • Nghi vấn)",
        navLabel: "1. Câu chữ 是 (Khẳng định • Phủ định • Nghi vấn)",
        lessons: "Bài 3, 4",
        keywords: [
          { c: "是", p: "shì", m: "là" },
          { c: "不是", p: "bú shì", m: "không phải" },
          { c: "吗", p: "ma", m: "không?" },
          { c: "很", p: "hěn", m: "rất" }
        ],
        formula: "A + [[是|shì|là]] + B   |   A + [[不是|bú shì|không phải]] + B   |   A + [[是|shì|là]] + B + [[吗|ma|không?]]？",
        explanation: "Dùng để giới thiệu, định danh A với B. Khi phủ định đặt [[不|bù|không]] trước [[是|shì|là]]. Không dùng [[是|shì|là]] để nối trực tiếp Chủ ngữ với Tính từ (đúng: [[我很好|wǒ hěn hǎo|tôi rất khỏe]]; sai: [[我是很好|wǒ shì hěn hǎo|sai ngữ pháp]]).",
        examples: [
          { tokens: tk("我朋友是医生。", "wǒ péng you shì yī shēng _"), hl: ["是"] },
          { tokens: tk("我不是中国人。", "wǒ bú shì Zhōng guó rén _"), hl: ["不是"] },
          { tokens: tk("打电话的那个人你认识吗？", "dǎ diàn huà de nà ge rén nǐ rèn shi ma _"), hl: ["吗"] }
        ],
        tip: "Chỉ dùng [[是|shì|là]] khi phía sau là Danh từ. Nếu vị ngữ là Tính từ, dùng phó từ mức độ như [[很|hěn|rất]] hoặc [[太…了|tài…le|…quá]] thay cho [[是|shì|là]].",
        practice: {
          promptTokens: tk("她（　）我的同学。", "tā _ _ _ wǒ de tóng xué _"),
          promptVi: "Gợi ý chỗ trống: không phải",
          answer: "不是 (bú shì)"
        }
      },
      {
        id: 2,
        title: "2. Trợ từ kết cấu (Sở hữu & Cụm định ngữ)",
        navLabel: "2. Trợ từ kết cấu 的 (Sở hữu & Định ngữ)",
        lessons: "Bài 3, 4, 14",
        keywords: [
          { c: "的", p: "de", m: "của / mà" }
        ],
        formula: "Định ngữ (Người / Tính chất / Cụm miêu tả) + [[的|de|của]] + Danh từ trung tâm",
        explanation: "Nối phần bổ nghĩa (định ngữ) đứng TRƯỚC với danh từ chính đứng SAU (ngược trật tự tiếng Việt). Với quan hệ gia đình hoặc bạn bè thân thiết, [[的|de|của]] có thể lược bỏ như [[我朋友|wǒ péngyou|bạn tôi]] hoặc [[他女儿|tā nǚ'ér|con gái anh ấy]].",
        examples: [
          { tokens: tk("你看见我的汉语书了吗？", "nǐ kàn jiàn wǒ de hàn yǔ shū le ma _"), hl: ["的"] },
          { tokens: tk("打电话的那个人", "dǎ diàn huà de nà ge rén"), hl: ["的"] }
        ],
        tip: "Danh từ trung tâm luôn đứng sau [[的|de|của]]; toàn bộ phần miêu tả hoặc sở hữu đặt hết lên phía trước.",
        practice: {
          promptTokens: tk("这是（　）电脑。", "zhè shì _ _ _ diàn nǎo _"),
          promptVi: "Gợi ý chỗ trống: của thầy giáo (老师, 的)",
          answer: "老师的 (lǎo shī de)"
        }
      },
      {
        id: 3,
        title: "3. Đại từ nghi vấn (1): Người, Vật, Cái nào & Địa điểm",
        navLabel: "3. Đại từ nghi vấn (1): 谁 • 什么 • 哪 • 哪儿",
        lessons: "Bài 3, 4, 9",
        keywords: [
          { c: "谁", p: "shéi", m: "ai" },
          { c: "什么", p: "shénme", m: "cái gì" },
          { c: "哪", p: "nǎ", m: "nào" },
          { c: "哪儿", p: "nǎr", m: "ở đâu" },
          { c: "哪里", p: "nǎlǐ", m: "ở đâu" }
        ],
        formula: "[[谁|shéi|ai]] • [[什么|shénme|cái gì]] • [[哪|nǎ|nào]] + Lượng từ/Danh từ • [[哪儿|nǎr|ở đâu]] / [[哪里|nǎlǐ|ở đâu]]",
        explanation: "Giữ nguyên trật tự câu trần thuật khi hỏi: đặt đại từ nghi vấn vào đúng vị trí thông tin cần hỏi, cuối câu không thêm [[吗|ma|không?]].",
        examples: [
          { tokens: tk("你们谁会开车？", "nǐ men shéi huì kāi chē _"), hl: ["谁"] },
          { tokens: tk("你喜欢吃什么水果？", "nǐ xǐ huan chī shén me shuǐ guǒ _"), hl: ["什么"] },
          { tokens: tk("你去哪儿？/杯子是哪天买的？", "nǐ qù nǎ r _ _ bēi zi shì nǎ tiān mǎi de _"), hl: ["哪儿", "哪"] }
        ],
        tip: "Phân biệt [[哪|nǎ|nào]] (như [[哪本书|nǎ běn shū|quyển sách nào]], [[哪国人|nǎ guó rén|người nước nào]], [[哪天|nǎ tiān|ngày nào]]) với [[哪儿|nǎr|ở đâu]] / [[哪里|nǎlǐ|ở đâu]].",
        practice: {
          promptTokens: tk("你那个朋友在（　）工作？", "nǐ nà ge péng you zài _ _ _ gōng zuò _"),
          promptVi: "Gợi ý chỗ trống: ở đâu",
          answer: "哪儿 / 哪里 (nǎr / nǎlǐ)"
        }
      },
      {
        id: 4,
        title: "4. Đại từ nghi vấn (2): Thời gian, Số lượng & Cách thức",
        navLabel: "4. Đại từ nghi vấn (2): 几点 • 什么时候 • 几/多少 • 怎么",
        lessons: "Bài 5, 7, 11, 12",
        keywords: [
          { c: "几点", p: "jǐ diǎn", m: "mấy giờ" },
          { c: "什么时候", p: "shénme shíhou", m: "khi nào" },
          { c: "星期几", p: "xīngqī jǐ", m: "thứ mấy" },
          { c: "几 / 多少", p: "jǐ / duōshao", m: "mấy / bao nhiêu" },
          { c: "多大", p: "duō dà", m: "mấy tuổi" },
          { c: "怎么", p: "zěnme", m: "cách nào" },
          { c: "怎么样", p: "zěnmeyàng", m: "thế nào" }
        ],
        formula: "[[几点|jǐ diǎn|mấy giờ]] • [[什么时候|shénme shíhou|khi nào]] • [[星期几|xīngqī jǐ|thứ mấy]] • [[几|jǐ|mấy (<10)]] / [[多少|duōshao|bao nhiêu]] / [[多大|duō dà|mấy tuổi]] • [[怎么|zěnme|cách nào]] • [[怎么样|zěnmeyàng|thế nào]]",
        explanation: "Hỏi giờ dùng [[几点|jǐ diǎn|mấy giờ]]; hỏi lúc nào dùng [[什么时候|shénme shíhou|khi nào]]; hỏi thứ dùng [[星期几|xīngqī jǐ|thứ mấy]]. Hỏi số < 10 dùng [[几|jǐ|mấy]], số lớn dùng [[多少|duōshao|bao nhiêu]], hỏi tuổi dùng [[多大|duō dà|bao tuổi]].",
        examples: [
          { tokens: tk("现在几点？/妈妈什么时候回来？", "xiàn zài jǐ diǎn _ _ mā ma shén me shí hou huí lái _"), hl: ["几点", "什么时候"] },
          { tokens: tk("他女儿今年多大了？", "tā nǚ ér jīn nián duō dà le _"), hl: ["多大"] },
          { tokens: tk("你下午怎么去？/今天天气怎么样？", "nǐ xià wǔ zěn me qù _ _ jīn tiān tiān qì zěn me yàng _"), hl: ["怎么", "怎么样"] }
        ],
        tip: "Phân biệt [[怎么|zěnme|cách nào]] + Động từ (hỏi cách làm) với [[怎么样|zěnmeyàng|thế nào]] đặt cuối câu (hỏi tính chất, tình hình).",
        practice: {
          promptTokens: tk("你们学校有（　）个学生？", "nǐ men xué xiào yǒu _ _ _ ge xué sheng _"),
          promptVi: "Gợi ý: chọn 几 hoặc 多少",
          answer: "多少 (duōshao) — dùng cho số lượng lớn (> 10)."
        }
      },
      {
        id: 5,
        title: "5. Phương vị từ (Vị trí không gian)",
        navLabel: "5. Phương vị từ (上 • 下 • 里 • 前面 • 后面)",
        lessons: "Bài 10, 14",
        keywords: [
          { c: "上 / 上面", p: "shàng / shàngmian", m: "trên / phía trên" },
          { c: "下 / 下面", p: "xià / xiàmian", m: "dưới / phía dưới" },
          { c: "里 / 里面", p: "lǐ / lǐmian", m: "trong / bên trong" },
          { c: "前 / 前面", p: "qián / qiánmian", m: "trước / phía trước" },
          { c: "后 / 后面", p: "hòu / hòumian", m: "sau / phía sau" }
        ],
        formula: "Danh từ + Phương vị từ   |   Người/Vật + [[在|zài|ở]] + Phương vị   |   Phương vị + [[有|yǒu|có]] / [[是|shì|là]] + Vật",
        explanation: "Phương vị từ đứng SAU danh từ (ngược với tiếng Việt, ví dụ [[桌子上|zhuōzi shàng|trên bàn]], [[学校里|xuéxiào lǐ|trong trường]]). Dạng hai âm tiết thêm [[面|mian|phía]] có thể đứng độc lập.",
        examples: [
          { tokens: tk("你的猫在上面。", "nǐ de māo zài shàng mian _"), hl: ["上面"] },
          { tokens: tk("桌子上有一本汉语书。", "zhuō zi shàng yǒu yì běn hàn yǔ shū _"), hl: ["上"] },
          { tokens: tk("医院前面是学校。", "yī yuàn qián mian shì xué xiào _"), hl: ["前面"] }
        ],
        tip: "Khi dùng [[在|zài|ở]] với danh từ chỉ đồ vật hoặc người để chỉ vị trí, cần thêm phương vị từ đi kèm (đúng: [[在桌子上|zài zhuōzi shàng|ở trên bàn]]; tránh nói [[在桌子|zài zhuōzi|thiếu phương vị]]).",
        practice: {
          promptTokens: tk("椅子（　）有一只小狗。", "yǐ zi _ _ _ yǒu yì zhī xiǎo gǒu _"),
          promptVi: "Gợi ý chỗ trống: phía dưới",
          answer: "下面 / 下 (xiàmian / xià)"
        }
      },
      {
        id: 6,
        title: "6. Vị trí & Tồn tại (Phân biệt hai động từ)",
        navLabel: "6. Vị trí & Tồn tại: Phân biệt 在 và 有",
        lessons: "Bài 9, 10",
        keywords: [
          { c: "在", p: "zài", m: "ở / tại" },
          { c: "有", p: "yǒu", m: "có" }
        ],
        formula: "Người/Vật + [[在|zài|ở]] + Địa điểm   |   Địa điểm + [[有|yǒu|có]] + Người/Vật",
        explanation: "[[在|zài|ở]] dùng khi biết rõ người/vật và nói đối tượng đó ở đâu. [[有|yǒu|có]] dùng để giới thiệu sự tồn tại tại một nơi chốn. Khi nói hành động diễn ra ở đâu: Chủ ngữ + [[在|zài|ở]] + Địa điểm + Động từ.",
        examples: [
          { tokens: tk("我在饭馆儿吃饭。", "wǒ zài fàn guǎn r chī fàn _"), hl: ["在"] },
          { tokens: tk("学校里有很多学生。", "xué xiào lǐ yǒu hěn duō xué sheng _"), hl: ["有"] }
        ],
        tip: "Cụm nơi chốn với [[在|zài|ở]] luôn đặt TRƯỚC động từ chính (đúng: [[在医院工作|zài yīyuàn gōngzuò|làm việc ở bệnh viện]]).",
        practice: {
          promptTokens: tk("他（　）北京学习汉语。", "tā _ _ _ Běi jīng xué xí hàn yǔ _"),
          promptVi: "Gợi ý chỗ trống: ở",
          answer: "在 (zài)"
        }
      },
      {
        id: 7,
        title: "7. Động từ năng nguyện (Khả năng & Ý muốn)",
        navLabel: "7. Động từ năng nguyện: 会 • 能 • 想",
        lessons: "Bài 6, 8, 10",
        keywords: [
          { c: "会", p: "huì", m: "biết (học)" },
          { c: "能", p: "néng", m: "có thể" },
          { c: "想", p: "xiǎng", m: "muốn" },
          { c: "不会", p: "bú huì", m: "không biết" },
          { c: "不能", p: "bù néng", m: "không thể" }
        ],
        formula: "Chủ ngữ + [[会|huì|biết]] / [[能|néng|có thể]] / [[想|xiǎng|muốn]] + Động từ (+ Tân ngữ)",
        explanation: "Đặt trước động từ chính: [[会|huì|biết]] chỉ kỹ năng do học tập mà có; [[能|néng|có thể]] chỉ khả năng hoặc điều kiện cho phép; [[想|xiǎng|muốn]] chỉ mong muốn, dự định.",
        examples: [
          { tokens: tk("我想买一些水果。", "wǒ xiǎng mǎi yì xiē shuǐ guǒ _"), hl: ["想"] },
          { tokens: tk("我今天不能和你看电影了。", "wǒ jīn tiān bù néng hé nǐ kàn diàn yǐng le _"), hl: ["不能"] }
        ],
        tip: "Phủ định dùng [[不|bù|không]] đặt trước động từ năng nguyện: [[不会|bú huì|không biết]], [[不能|bù néng|không thể]], [[不想|bù xiǎng|không muốn]].",
        practice: {
          promptTokens: tk("他（　）说一点儿汉语。", "tā _ _ _ shuō yì diǎn r hàn yǔ _"),
          promptVi: "Gợi ý: chọn 会 hoặc 想",
          answer: "会 (huì) — kỹ năng có được qua học tập."
        }
      },
      {
        id: 8,
        title: "8. Mức độ & Hành động đang tiếp diễn",
        navLabel: "8. Mức độ 很 / 太…了 & Tiếp diễn 在…呢",
        lessons: "Bài 12, 13",
        keywords: [
          { c: "很", p: "hěn", m: "rất" },
          { c: "太", p: "tài", m: "quá" },
          { c: "了", p: "le", m: "rồi / quá" },
          { c: "正在", p: "zhèngzài", m: "đang" },
          { c: "在", p: "zài", m: "đang" },
          { c: "呢", p: "ne", m: "đấy (tiếp diễn)" }
        ],
        formula: "[[太|tài|quá]] + Tính từ + [[了|le|quá!]]   |   Chủ ngữ + [[正在|zhèngzài|đang]] / [[在|zài|đang]] + Động từ + [[呢|ne|đấy]]",
        explanation: "[[太|tài|quá]] + Tính từ + [[了|le|quá!]] diễn tả cảm thán mức độ cao (phủ định [[不太|bú tài|không quá]] không dùng [[了|le|rồi]]). [[正在|zhèngzài|đang]] / [[在|zài|đang]] + Động từ + [[呢|ne|đấy]] nhấn mạnh hành động đang diễn ra.",
        examples: [
          { tokens: tk("太漂亮了，谢谢你。", "tài piào liang le _ xiè xie nǐ _"), hl: ["太", "了"] },
          { tokens: tk("爸爸没睡觉，看电视呢。", "bà ba méi shuì jiào _ kàn diàn shì ne _"), hl: ["呢"] }
        ],
        tip: "Có thể lược [[在|zài|đang]] và giữ [[呢|ne|đấy]] ở cuối câu vẫn mang nghĩa đang tiếp diễn.",
        practice: {
          promptTokens: tk("今天（　）热（　），你多喝点儿水。", "jīn tiān _ _ _ rè _ _ _ _ nǐ duō hē diǎn r shuǐ _"),
          promptVi: "Gợi ý: khung cảm thán '...quá'",
          answer: "太 … 了 (tài rè le)"
        }
      },
      {
        id: 9,
        title: "9. Trợ từ hoàn thành & Phủ định quá khứ",
        navLabel: "9. Trợ từ 了 & Phủ định quá khứ 没(有)",
        lessons: "Bài 11, 14",
        keywords: [
          { c: "了", p: "le", m: "rồi / đã" },
          { c: "没", p: "méi", m: "chưa / không" },
          { c: "没有", p: "méiyǒu", m: "chưa / không" }
        ],
        formula: "Động từ + [[了|le|đã]] + Tân ngữ   |   Câu + [[了|le|rồi]] (đổi trạng thái)   |   [[没|méi|không]] / [[没有|méiyǒu|không]] + Động từ",
        explanation: "[[了|le|đã]] sau động từ báo hiệu hành động đã hoàn thành; [[了|le|rồi]] cuối câu báo hiệu trạng thái mới hoặc thay đổi tình huống. Phủ định quá khứ dùng [[没|méi|không]] hoặc [[没有|méiyǒu|không]].",
        examples: [
          { tokens: tk("她们买了很多东西。", "tā men mǎi le hěn duō dōng xi _"), hl: ["了"] },
          { tokens: tk("儿子说中午不在家吃饭了。", "ér zi shuō zhōng wǔ bú zài jiā chī fàn le _"), hl: ["了"] }
        ],
        tip: "Khi câu đã có [[没|méi|không]] hoặc [[没有|méiyǒu|không]] để phủ định quá khứ thì bỏ [[了|le|đã]] sau động từ (đúng: [[我没买|wǒ méi mǎi|tôi chưa mua]]; sai: [[我没买了|wǒ méi mǎi le|sai ngữ pháp]]).",
        practice: {
          promptTokens: tk("昨天我（　）去商店。", "zuó tiān wǒ _ _ _ qù shāng diàn _"),
          promptVi: "Gợi ý chỗ trống: phủ định quá khứ",
          answer: "没 / 没有 (méi / méiyǒu)"
        }
      },
      {
        id: 10,
        title: "10. Cấu trúc nhấn mạnh quá khứ",
        navLabel: "10. Cấu trúc nhấn mạnh 是…的",
        lessons: "Bài 15",
        keywords: [
          { c: "是…的", p: "shì…de", m: "nhấn mạnh" },
          { c: "不是", p: "bú shì", m: "không phải" }
        ],
        formula: "Chủ ngữ + [[是|shì|là]] + [Thời gian / Địa điểm / Cách thức] + Động từ + [[的|de|đấy]]",
        explanation: "Dùng khi hành động ĐÃ xảy ra trong quá khứ, nhằm nhấn mạnh KHI NÀO, Ở ĐÂU, BẰNG CÁCH NÀO hoặc AI đã thực hiện hành động đó.",
        examples: [
          { tokens: tk("这些杯子都是我昨天买的。", "zhè xiē bēi zi dōu shì wǒ zuó tiān mǎi de _"), hl: ["是", "的"] },
          { tokens: tk("我是坐飞机来北京的。", "wǒ shì zuò fēi jī lái Běi jīng de _"), hl: ["是", "的"] }
        ],
        tip: "Khi phủ định cấu trúc [[是…的|shì…de|nhấn mạnh]], đặt [[不是|bú shì|không phải]] trước phần cần nhấn mạnh; trong câu khẳng định có thể lược [[是|shì|là]] nhưng giữ [[的|de|đấy]] ở cuối.",
        practice: {
          promptTokens: tk("我是去年（　）汉语（　）。", "wǒ shì qù nián _ _ _ hàn yǔ _ _ _ _"),
          promptVi: "Gợi ý: kết hợp động từ 学",
          answer: "学 … 的 (wǒ shì qù nián xué Hànyǔ de)"
        }
      }
    ],

    listening: [
      {
        part: 1,
        partTitle: "Phần 1: Nghe từ/cụm từ và phán đoán Đúng (√) / Sai (×)",
        partDesc: "Nghe băng 2 lần và đối chiếu với hình ảnh",
        questions: [
          {
            id: "L1", type: "tf",
            image: "assets/images/l_p1_q2.png",
            start: 130, end: 140,
            answer: "√",
            script: [
              { speaker: "", tokens: tk("三块儿", "sān kuài r") }
            ],
            explain: "三块儿 (sān kuàir) = ba miếng. Trong hình có đúng 3 miếng bánh ngọt → Đúng (√)."
          },
          {
            id: "L2", type: "tf",
            image: "assets/images/l_p1_q3.png",
            start: 147, end: 161,
            answer: "×",
            script: [
              { speaker: "", tokens: tk("十二点四十五", "shí èr diǎn sì shí wǔ") }
            ],
            explain: "十二点四十五 = 12 giờ 45 phút. Đồng hồ trong tranh chỉ đúng 12 giờ (十二点) → Sai (×)."
          },
          {
            id: "L3", type: "tf",
            image: "assets/images/l_p1_q4.png",
            start: 169, end: 179,
            answer: "√",
            script: [
              { speaker: "", tokens: tk("不想看", "bù xiǎng kàn") }
            ],
            explain: "不想看 = không muốn nhìn/xem. Cô gái lấy hai tay che kín mắt lại → Đúng (√)."
          }
        ]
      },
      {
        part: 2,
        partTitle: "Phần 2: Nghe câu và chọn tranh A / B / C tương ứng",
        partDesc: "Nghe câu hoàn chỉnh và chọn hình phù hợp",
        questions: [
          {
            id: "L4", type: "abc_img",
            options: [
              { label: "A", image: "assets/images/l_p2_q6_a.png" },
              { label: "B", image: "assets/images/l_p2_q6_b.png" },
              { label: "C", image: "assets/images/l_p2_q6_c.png" }
            ],
            start: 245, end: 260,
            answer: "B",
            script: [
              { speaker: "", tokens: tk("我朋友是医生。", "wǒ péng you shì yī shēng _") }
            ],
            explain: "Từ khóa 医生 (bác sĩ) → tranh B mặc áo blouse trắng đeo ống nghe."
          },
          {
            id: "L5", type: "abc_img",
            options: [
              { label: "A", image: "assets/images/l_p2_q7_a.png" },
              { label: "B", image: "assets/images/l_p2_q7_b.png" },
              { label: "C", image: "assets/images/l_p2_q7_c.png" }
            ],
            start: 272, end: 284,
            answer: "A",
            script: [
              { speaker: "", tokens: tk("电脑怎么了？", "diàn nǎo zěn me le _") }
            ],
            explain: "Từ khóa 电脑 (máy tính) → tranh A người đàn ông bên máy tính xách tay."
          },
          {
            id: "L6", type: "abc_img",
            options: [
              { label: "A", image: "assets/images/l_p2_q10_a.png" },
              { label: "B", image: "assets/images/l_p2_q10_b.png" },
              { label: "C", image: "assets/images/l_p2_q10_c.png" }
            ],
            start: 352, end: 370,
            answer: "C",
            script: [
              { speaker: "", tokens: tk("打电话的那个人你认识吗？", "dǎ diàn huà de nà ge rén nǐ rèn shi ma _") }
            ],
            explain: "Từ khóa 打电话 (gọi điện thoại) → tranh C cô gái áo hồng đang nghe điện thoại."
          }
        ]
      },
      {
        part: 3,
        partTitle: "Phần 3: Nghe hội thoại ngắn và ghép tranh A–E",
        partDesc: "Nghe hội thoại và chọn 1 tranh phù hợp trong 5 tranh A–E",
        sharedImages: [
          { label: "A", image: "assets/images/l_p3_a.png" },
          { label: "B", image: "assets/images/l_p3_b.png" },
          { label: "C", image: "assets/images/l_p3_c.png" },
          { label: "D", image: "assets/images/l_p3_d.png" },
          { label: "E", image: "assets/images/l_p3_e.png" }
        ],
        questions: [
          {
            id: "L7", type: "match_img",
            start: 467, end: 488,
            answer: "C",
            script: [
              { speaker: "女：", tokens: tk("太漂亮了，谢谢你。", "tài piào liang le _ xiè xie nǐ _") },
              { speaker: "男：", tokens: tk("不客气。", "bú kè qi _") }
            ],
            explain: "Khen món đồ đẹp và nói lời cảm ơn → Tranh C (cô gái vui vẻ cầm hộp quà vừa mở)."
          },
          {
            id: "L8", type: "match_img",
            start: 501, end: 528,
            answer: "A",
            script: [
              { speaker: "男：", tokens: tk("你喜欢吃什么水果？", "nǐ xǐ huan chī shén me shuǐ guǒ _") },
              { speaker: "女：", tokens: tk("我爱吃苹果。", "wǒ ài chī píng guǒ _") }
            ],
            explain: "Từ khóa 苹果 (táo) → Tranh A (cô gái đang ăn táo đỏ)."
          },
          {
            id: "L9", type: "match_img",
            start: 582, end: 606,
            answer: "D",
            script: [
              { speaker: "男：", tokens: tk("你在做什么？", "nǐ zài zuò shén me _") },
              { speaker: "女：", tokens: tk("我在学习做中国菜。", "wǒ zài xué xí zuò Zhōng guó cài _") }
            ],
            explain: "Từ khóa 做中国菜 (nấu món Trung Quốc) → Tranh D (đang thái rau củ trên thớt)."
          }
        ]
      },
      {
        part: 4,
        partTitle: "Phần 4: Nghe đoạn ngắn + câu hỏi và chọn A / B / C",
        partDesc: "Nghe câu trần thuật kèm câu hỏi cuối đoạn",
        questions: [
          {
            id: "L10", type: "abc_text",
            options: [
              { label: "A", tokens: tk("很热", "hěn rè") },
              { label: "B", tokens: tk("很冷", "hěn lěng") },
              { label: "C", tokens: tk("下雨了", "xià yǔ le") }
            ],
            start: 679, end: 708,
            answer: "A",
            script: [
              { speaker: "", tokens: tk("今天太热了，你多喝点儿水。", "jīn tiān tài rè le _ nǐ duō hē diǎn r shuǐ _") },
              { speaker: "问：", tokens: tk("今天天气怎么样？", "jīn tiān tiān qì zěn me yàng _") }
            ],
            explain: "Nghe thấy 今天太热了 → chọn A (很热 — rất nóng)."
          },
          {
            id: "L11", type: "abc_text",
            options: [
              { label: "A", tokens: tk("喝茶", "hē chá") },
              { label: "B", tokens: tk("读书", "dú shū") },
              { label: "C", tokens: tk("看电视", "kàn diàn shì") }
            ],
            start: 806, end: 832,
            answer: "C",
            script: [
              { speaker: "", tokens: tk("爸爸没睡觉，看电视呢。", "bà ba méi shuì jiào _ kàn diàn shì ne _") },
              { speaker: "问：", tokens: tk("爸爸在做什么？", "bà ba zài zuò shén me _") }
            ],
            explain: "Nghe thấy 看电视呢 → chọn C (看电视 — xem ti vi)."
          },
          {
            id: "L12", type: "abc_text",
            options: [
              { label: "A", tokens: tk("前天", "qián tiān") },
              { label: "B", tokens: tk("昨天", "zuó tiān") },
              { label: "C", tokens: tk("今天上午", "jīn tiān shàng wǔ") }
            ],
            start: 844, end: 873,
            answer: "B",
            script: [
              { speaker: "", tokens: tk("这些杯子都是我昨天买的。", "zhè xiē bēi zi dōu shì wǒ zuó tiān mǎi de _") },
              { speaker: "问：", tokens: tk("杯子是哪天买的？", "bēi zi shì nǎ tiān mǎi de _") }
            ],
            explain: "Nghe thấy cấu trúc nhấn mạnh 是我昨天买的 → chọn B (昨天 — hôm qua)."
          }
        ]
      }
    ],

    reading: [
      {
        part: 1,
        partTitle: "Phần 1: Nhìn tranh đọc từ và phán đoán Đúng (√) / Sai (×)",
        partDesc: "Đối chiếu từ vựng với hình ảnh minh họa",
        questions: [
          {
            id: "R1", type: "tf",
            image: "assets/images/r_p1_q21.png",
            tokens: tk("喝", "hē"),
            answer: "√",
            explain: "hē = uống. Tranh vẽ người đang cầm chai nước uống → Đúng (√)."
          },
          {
            id: "R2", type: "tf",
            image: "assets/images/r_p1_q22.png",
            tokens: tk("椅子", "yǐ zi"),
            answer: "×",
            explain: "yǐzi = cái ghế, nhưng tranh vẽ chiếc xe đạp (自行车) → Sai (×)."
          },
          {
            id: "R3", type: "tf",
            image: "assets/images/r_p1_q23.png",
            tokens: tk("衣服", "yī fu"),
            answer: "√",
            explain: "yīfu = quần áo. Tranh vẽ chồng áo sơ mi gấp gọn → Đúng (√)."
          }
        ]
      },
      {
        part: 2,
        partTitle: "Phần 2: Đọc câu và ghép với tranh A–E tương ứng",
        partDesc: "Chọn 1 tranh phù hợp với ý nghĩa câu trong 5 tranh A–E",
        sharedImages: [
          { label: "A", image: "assets/images/r_p2_a.png" },
          { label: "B", image: "assets/images/r_p2_b.png" },
          { label: "C", image: "assets/images/r_p2_c.png" },
          { label: "D", image: "assets/images/r_p2_d.png" },
          { label: "E", image: "assets/images/r_p2_e.png" }
        ],
        questions: [
          {
            id: "R4", type: "match_img",
            tokens: tk("请在这儿写名字。", "qǐng zài zhè r xiě míng zi _"),
            vi: "Xin mời viết tên ở đây.",
            answer: "B",
            explain: "Từ khóa 写名字 (viết tên) → Tranh B (đang cầm bảng ghi chép hướng dẫn viết/ký tên)."
          },
          {
            id: "R5", type: "match_img",
            tokens: tk("她们买了很多东西。", "tā men mǎi le hěn duō dōng xi _"),
            vi: "Họ đã mua rất nhiều đồ.",
            answer: "E",
            explain: "Từ khóa 很多东西 (rất nhiều đồ) → Tranh E (3 cô gái giơ cao nhiều túi mua sắm)."
          },
          {
            id: "R6", type: "match_img",
            tokens: tk("我爱吃米饭。", "wǒ ài chī mǐ fàn _"),
            vi: "Tôi thích ăn cơm.",
            answer: "D",
            explain: "Từ khóa 吃米饭 (ăn cơm) → Tranh D (cô gái cầm bát cơm và đôi đũa)."
          }
        ]
      },
      {
        part: 3,
        partTitle: "Phần 3: Ghép câu hỏi với câu trả lời phù hợp",
        partDesc: "Chọn câu trả lời tương ứng A–E cho từng câu hỏi",
        sharedOptions: [
          { label: "A", tokens: tk("坐出租车。", "zuò chū zū chē _"), vi: "Đi xe taxi." },
          { label: "B", tokens: tk("下星期日。", "xià xīng qī rì _"), vi: "Chủ nhật tuần sau." },
          { label: "C", tokens: tk("太小了。", "tài xiǎo le _"), vi: "Nhỏ quá." },
          { label: "D", tokens: tk("我。", "wǒ _"), vi: "Tôi." },
          { label: "E", tokens: tk("9岁。", "_ suì _"), vi: "9 tuổi." }
        ],
        questions: [
          {
            id: "R7", type: "match_text",
            tokens: tk("他女儿今年多大了？", "tā nǚ ér jīn nián duō dà le _"),
            vi: "Con gái anh ấy năm nay bao nhiêu tuổi rồi?",
            answer: "E",
            explain: "多大了？ hỏi tuổi → đáp án E (9岁 — 9 tuổi)."
          },
          {
            id: "R8", type: "match_text",
            tokens: tk("你下午怎么去火车站？", "nǐ xià wǔ zěn me qù huǒ chē zhàn _"),
            vi: "Chiều nay bạn đi ga tàu hỏa bằng cách nào?",
            answer: "A",
            explain: "怎么去 hỏi phương tiện/cách đi → đáp án A (坐出租车 — đi taxi)."
          },
          {
            id: "R9", type: "match_text",
            tokens: tk("妈妈什么时候回来？", "mā ma shén me shí hou huí lái _"),
            vi: "Mẹ khi nào quay về?",
            answer: "B",
            explain: "什么时候 hỏi thời gian → đáp án B (下星期日 — Chủ nhật tuần sau)."
          }
        ]
      },
      {
        part: 4,
        partTitle: "Phần 4: Chọn từ điền vào chỗ trống",
        partDesc: "Chọn 1 từ trong bảng A–E điền vào chỗ trống",
        sharedOptions: [
          { label: "A", tokens: tk("回", "huí"), vi: "về, quay lại" },
          { label: "B", tokens: tk("同学", "tóng xué"), vi: "bạn học" },
          { label: "C", tokens: tk("能", "néng"), vi: "có thể" },
          { label: "D", tokens: tk("汉语", "Hàn yǔ"), vi: "tiếng Trung" },
          { label: "E", tokens: tk("多少", "duō shao"), vi: "bao nhiêu" }
        ],
        questions: [
          {
            id: "R10", type: "fill_blank",
            tokens: tk("你看见我的（　）书了吗？", "nǐ kàn jiàn wǒ de _ _ _ shū le ma _"),
            vi: "Bạn có thấy quyển sách (tiếng Trung) của tôi không?",
            answer: "D",
            explain: "Trước 书 (sách) cần danh từ bổ nghĩa loại sách → D (汉语书: sách tiếng Trung)."
          },
          {
            id: "R11", type: "fill_blank",
            tokens: tk("你们学校有（　）个学生？", "nǐ men xué xiào yǒu _ _ _ ge xué sheng _"),
            vi: "Trường của các bạn có (bao nhiêu) học sinh?",
            answer: "E",
            explain: "Đứng trước lượng từ 个 để hỏi số lượng → E (多少个学生)."
          },
          {
            id: "R12", type: "fill_blank",
            tokens: tk("对不起，我今天不（　）和你看电影了。", "duì bu qǐ _ wǒ jīn tiān bù _ _ _ hé nǐ kàn diàn yǐng le _"),
            vi: "Xin lỗi, hôm nay tôi không (thể) đi xem phim với bạn được rồi.",
            answer: "C",
            explain: "Sau phó từ 不 và trước cụm động từ 和你看电影 cần động từ năng nguyện → C (不能)."
          }
        ]
      }
    ],

    pinyinDrill: [
      {
        id: 1, hanzi: "对不起", tokens: tk("对不起", "duì bu qǐ"),
        pinyinFull: "duìbuqǐ", meaning: "Xin lỗi",
        tip: "不 ở giữa đọc thanh nhẹ (bu); thanh mẫu d đọc không bật hơi, vận mẫu ui = uei (viết tắt là ui, dấu thanh đặt ở i)."
      },
      {
        id: 2, hanzi: "不客气", tokens: tk("不客气", "bú kè qi"),
        pinyinFull: "bú kèqi", meaning: "Đừng khách sáo",
        tip: "Biến điệu chữ 不: đứng trước thanh 4 (kè) đổi thành thanh 2 (bú). Chữ 气 cuối từ đọc thanh nhẹ (qi)."
      },
      {
        id: 3, hanzi: "高兴", tokens: tk("高兴", "gāo xìng"),
        pinyinFull: "gāoxìng", meaning: "Vui vẻ, phấn khởi",
        tip: "Chú ý 兴 là thanh 4 (xìng), vần ing (ng âm mũi sau)."
      },
      {
        id: 4, hanzi: "认识", tokens: tk("认识", "rèn shi"),
        pinyinFull: "rènshi", meaning: "Quen biết",
        tip: "Âm r đầu lưỡi cong lên; 识 ở đây đọc thanh nhẹ (shi), không đọc nặng shí."
      },
      {
        id: 5, hanzi: "学习", tokens: tk("学习", "xué xí"),
        pinyinFull: "xuéxí", meaning: "Học tập",
        tip: "Quy tắc lược hai chấm: x + üe viết thành xue (vẫn đọc tròn môi âm ü). Cả hai âm đều thanh 2 đi lên."
      },
      {
        id: 6, hanzi: "女儿", tokens: tk("女儿", "nǚ ér"),
        pinyinFull: "nǚ'ér", meaning: "Con gái",
        tip: "Sau n vẫn BẮT BUỘC giữ hai chấm trên ü (nǚ) để phân biệt với nu! Có dấu cách âm (') trước ér để tránh đọc nhầm thành nǚr."
      },
      {
        id: 7, hanzi: "谢谢", tokens: tk("谢谢", "xiè xie"),
        pinyinFull: "xièxie", meaning: "Cảm ơn",
        tip: "Từ láy hai âm tiết: chữ đầu đọc đầy đủ thanh 4 (xiè), chữ lặp lại đọc thanh nhẹ (xie)."
      },
      {
        id: 8, hanzi: "桌子", tokens: tk("桌子", "zhuō zi"),
        pinyinFull: "zhuōzi", meaning: "Cái bàn",
        tip: "Âm đầu zh cong lưỡi không bật hơi + uo; z đầu lưỡi thẳng, vận mẫu i sau z đọc ư (zi thanh nhẹ)."
      },
      {
        id: 9, hanzi: "水果", tokens: tk("水果", "shuǐ guǒ"),
        pinyinFull: "shuǐguǒ", meaning: "Hoa quả",
        tip: "Hai thanh 3 đi liền nhau (shuǐ + guǒ): trong lời nói tự nhiên âm đầu biến điệu đọc gần giống thanh 2 (shuíguǒ), khi viết Pinyin vẫn giữ dấu gốc shuǐguǒ!"
      },
      {
        id: 10, hanzi: "睡觉", tokens: tk("睡觉", "shuì jiào"),
        pinyinFull: "shuìjiào", meaning: "Ngủ",
        tip: "Chú ý chữ đa âm 觉: trong 睡觉 đọc là jiào (thanh 4), khác với 觉得 (juéde)."
      },
      {
        id: 11, hanzi: "漂亮", tokens: tk("漂亮", "piào liang"),
        pinyinFull: "piàoliang", meaning: "Xinh đẹp",
        tip: "p bật hơi mạnh + iao (thanh 4); 亮 đọc thanh nhẹ (liang)."
      },
      {
        id: 12, hanzi: "出租车", tokens: tk("出租车", "chū zū chē"),
        pinyinFull: "chūzūchē", meaning: "Xe taxi",
        tip: "ch cong lưỡi bật hơi mạnh, z đầu lưỡi thẳng không bật hơi; cả ba chữ đều là thanh 1 ngang đều."
      },
      {
        id: 13, hanzi: "饭馆儿", tokens: tk("饭馆儿", "fàn guǎn r"),
        pinyinFull: "fànguǎnr", meaning: "Quán ăn, nhà hàng",
        tip: "Âm uốn lưỡi nhi hóa (儿化): viết thêm r ở cuối vần guǎn (guǎnr), đọc uốn lưỡi liền mạch trong 1 âm tiết."
      },
      {
        id: 14, hanzi: "一点儿", tokens: tk("一点儿", "yì diǎn r"),
        pinyinFull: "yìdiǎnr", meaning: "Một chút, một ít",
        tip: "Biến điệu chữ 一: đứng trước thanh 3 (diǎn) đọc đổi thành thanh 4 (yì). Kèm âm uốn lưỡi nhi hóa diǎnr."
      },
      {
        id: 15, hanzi: "汉语", tokens: tk("汉语", "Hàn yǔ"),
        pinyinFull: "Hànyǔ", meaning: "Tiếng Hán, tiếng Trung",
        tip: "Tên riêng ngôn ngữ viết hoa chữ đầu (H). Âm y làm mở đầu cho ü viết bỏ hai chấm thành yu (yǔ)."
      }
    ]
  };
})();
