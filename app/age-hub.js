/* =====================================================================
   KIDPlus — Kiến trúc Kho Trò Chơi & Bài Học Theo Độ Tuổi
   Gom toàn bộ nội dung theo các nhóm tuổi: 2–3, 3–4, 4–5, 5–6 tuổi.
   Sau này thêm trò chơi cho độ tuổi khác chỉ cần gọi:
     window.KIDPLUS_AGE_HUB.registerSection("4-5", { id, title, badge, render })
   ===================================================================== */
(function () {
  "use strict";

  const AGE_GROUPS = [
    {
      id: "2-3",
      emoji: "👶",
      label: { vi: "2–3 tuổi", en: "Ages 2–3" },
      title: { vi: "Khám Phá Đầu Đời (2–3 tuổi)", en: "Early Discovery (Ages 2–3)" },
      desc: {
        vi: "Các hoạt động nhận biết âm thanh, hình ảnh đơn giản và làm quen màu sắc cho bé 2–3 tuổi.",
        en: "Simple sounds, pictures, and first color recognition for ages 2–3."
      },
      bg: "#ECFEFF",
      accent: "#06B6D4",
      diffs: ["A"],
      subjects: ["nhanbiet", "flashcards", "amnhac", "mythuat"]
    },
    {
      id: "3-4",
      emoji: "🌟",
      label: { vi: "3–4 tuổi", en: "Ages 3–4" },
      title: { vi: "Bộ Trò Chơi & Bài Hát Bé 3–4 Tuổi", en: "Ages 3–4 Games & Songs Pack" },
      desc: {
        vi: "Tô màu di chuyển 222 tranh & 5 kiểu bút, Xếp đè & Tìm bộ 3 hình (800+ ảnh), Bắn bóng 10 cấp · 10 chủ đề, Căn bếp nhí 8 món có giọng đọc, Đàn Piano & 100 Bài hát thiếu nhi!",
        en: "Move-to-Color (222 pictures), Stack & Triple Match (800+ images), 10-Theme Bubble Shooter, 8-Dish Guided Kitchen, Rainbow Piano & 100 Kids Songs!"
      },
      bg: "#FFF0F6",
      accent: "#FF4081",
      diffs: ["A", "B"],
      subjects: ["mythuat", "taptrung", "nhanbiet", "amnhac"]
    },
    {
      id: "4-5",
      emoji: "🚀",
      label: { vi: "4–5 tuổi", en: "Ages 4–5" },
      title: { vi: "Tư Duy & Sáng Tạo (4–5 tuổi)", en: "Thinking & Creativity (Ages 4–5)" },
      desc: {
        vi: "Luyện tư duy logic, đếm số, phân biệt hình nâng cao và ghi nhớ cho bé 4–5 tuổi (sẵn sàng bổ sung thêm trò chơi riêng).",
        en: "Logic, early math, advanced shapes, and memory activities for ages 4–5."
      },
      bg: "#EEF2FF",
      accent: "#6366F1",
      diffs: ["B", "C"],
      subjects: ["toancoban", "tuduy", "taptrung", "mythuat", "ngonngu"]
    },
    {
      id: "5-6",
      emoji: "🎓",
      label: { vi: "5–6 tuổi", en: "Ages 5–6" },
      title: { vi: "Tiền Tiểu Học (5–6 tuổi)", en: "Pre-Primary (Ages 5–6)" },
      desc: {
        vi: "Đánh vần, tập đọc, tập viết, toán nâng cao và tiếng Anh chuẩn bị vào lớp 1 (sẵn sàng bổ sung thêm trò chơi riêng).",
        en: "Reading, writing, advanced math, and English readiness for ages 5–6."
      },
      bg: "#F0FDF4",
      accent: "#16A34A",
      diffs: ["C", "D"],
      subjects: ["toannangcao", "ngonngu", "phonics", "vocab", "tuduy"]
    },
    {
      id: "family",
      emoji: "👨‍👩‍👧",
      label: { vi: "Cả nhà cùng chơi", en: "Family Classics" },
      title: { vi: "Trò Chơi Phổ Biến · Cả Nhà Cùng Chơi", en: "Popular Classic Games for All Ages" },
      desc: {
        vi: "14 siêu phẩm giải trí phổ biến nhất thế giới cho cả nhà & người lớn kèm 5 bản nhạc nền riêng: Bắn Bóng, Match-3, Pikachu Onet, Block Blast, 2048, Cờ Ca-rô, Dò Mìn, Rắn Săn Mồi, Phá Gạch, Chim Bay, Tetris, Ghép Dưa Hấu Suika, Đập Chuột Chũi & Lật Thẻ 3D!",
        en: "14 world-famous classics with 5 custom BGM tracks: Bubble Shooter, Match-3, Onet Pikachu, Block Blast, 2048, Caro, Minesweeper, Snake, Brick Breaker, Flappy, Tetris, Suika Fruit Merge, Whack-a-Mole & 3D Memory Flip!"
      },
      bg: "#FDF2F8",
      accent: "#EC4899",
      diffs: ["A", "B", "C", "D"],
      subjects: ["cungchoi", "taptrung", "tuduy"]
    }
  ];

  // Các khu vực trò chơi tùy chỉnh đăng ký theo từng nhóm tuổi
  const customSections = new Map(AGE_GROUPS.map((g) => [g.id, []]));

  function registerSection(ageId, section) {
    if (!customSections.has(ageId)) customSections.set(ageId, []);
    const list = customSections.get(ageId);
    const idx = list.findIndex((s) => s.id === section.id);
    if (idx >= 0) list[idx] = section;
    else list.push(section);
  }

  function defaultAgeGroupFor(age) {
    const n = Number(age) || 4;
    if (n <= 2) return "2-3";
    if (n <= 4) return "3-4";
    if (n === 5) return "4-5";
    return "5-6";
  }

  function getGroup(ageId) {
    return AGE_GROUPS.find((g) => g.id === ageId) || AGE_GROUPS[1];
  }

  // Đăng ký sẵn bộ trò chơi 3–4 tuổi GỌN 1 LƯỚI DUY NHẤT (1 thẻ Tô màu di chuyển mở 7 chủ đề + 6 thẻ trò chơi & âm nhạc)
  if (window.KIDPLUS_KIDS34_GAMES) {
    registerSection("3-4", {
      id: "kids34-compact-suite",
      render: (helpers) => window.KIDPLUS_KIDS34_GAMES.renderHubCards(helpers, true)
    });
    registerSection("family", {
      id: "family-classics-pack",
      render: (helpers) => window.KIDPLUS_KIDS34_GAMES.renderHubCards(helpers, "family")
    });
  } else if (window.KIDPLUS_MAGIC_COLORING) {
    registerSection("3-4", {
      id: "magic-coloring-34",
      render: (helpers) => window.KIDPLUS_MAGIC_COLORING.renderHub(helpers)
    });
  }

  function renderHub(selectedAgeId, helpers) {
    const { t, esc, lessons, renderLessonCard } = helpers;
    const activeGroup = getGroup(selectedAgeId || "3-4");
    const sections = customSections.get(activeGroup.id) || [];

    // Thanh chuyển đổi độ tuổi rõ ràng, dễ bấm
    const tabsHtml = AGE_GROUPS.map((g) => {
      const isActive = g.id === activeGroup.id;
      const customCount = (customSections.get(g.id) || []).length;
      const pill = customCount ? `<span class="ah-tab-dot"></span>` : "";
      return `<button class="ah-tab${isActive ? " is-active" : ""}" style="--ah-accent:${g.accent}" data-act="age-tab" data-age="${esc(g.id)}">
        <span>${g.emoji} ${esc(t(g.label.vi, g.label.en))}</span>${pill}
      </button>`;
    }).join("");

    let contentHtml = "";
    if (sections.length) {
      contentHtml = sections.map((sec) => sec.render(helpers)).join("");
    } else {
      // Nhóm tuổi chưa có bộ mini-game riêng: hiển thị banner sẵn sàng mở rộng + các bài KIDPlus phù hợp độ tuổi
      const matching = (lessons || [])
        .filter((l) => activeGroup.diffs.includes(l.difficulty) && activeGroup.subjects.includes(l.subject))
        .slice(0, 12);
      const cardsHtml = matching.map((l) => renderLessonCard(l)).join("");
      contentHtml = `<div class="mc-hub-banner" style="background:linear-gradient(135deg,#ffffff 0%,${activeGroup.bg} 100%)">
          <div class="mc-hub-banner-text">
            <span class="mc-hub-banner-badge" style="background:${activeGroup.accent}">${activeGroup.emoji} ${esc(t("Nhóm " + activeGroup.label.vi + " · Sẵn sàng thêm trò chơi riêng", activeGroup.label.en + " · Ready for custom packs"))}</span>
            <h2>${esc(t(activeGroup.title.vi, activeGroup.title.en))}</h2>
            <p>${esc(t(activeGroup.desc.vi, activeGroup.desc.en))}</p>
          </div>
          <button class="k-btn k-btn-primary" data-act="age-tab" data-age="3-4">🌟 ${esc(t("Xem bộ 3–4 tuổi", "Open 3–4 Pack"))}</button>
        </div>
        <div class="k34-section-title">
          <span>📚 ${esc(t("Bài học gợi ý cho bé " + activeGroup.label.vi, "Suggested lessons for " + activeGroup.label.en))}</span>
        </div>
        <div class="k-lessons">${cardsHtml}</div>`;
    }

    return `<div class="ah-tabs-bar" role="tablist" aria-label="${esc(t("Chọn độ tuổi", "Select age group"))}">${tabsHtml}</div>
      <div class="ah-body">${contentHtml}</div>`;
  }

  window.KIDPLUS_AGE_HUB = {
    AGE_GROUPS,
    getGroup,
    defaultAgeGroupFor,
    registerSection,
    renderHub
  };
})();
