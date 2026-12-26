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
        vi: "Dàn nhạc cụ cầu vồng, Ú òa hộp quà & sắc màu, Trạm rửa xe vui nhộn, Thế giới âm thanh, Nuôi mèo cưng, Tô màu chạm tô & Truyện cổ tích cho bé 2–3 tuổi!",
        en: "Music Band, Peekaboo Colors, Happy Car Wash, Sound World, Talking Cat, Magic Coloring & Fairy Tales for ages 2–3!"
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
        vi: "Tô màu 250+ tranh & dán Sticker, Xếp hình tranh ghép, Đếm số & Toán vui, 29 Chữ cái Việt, Bác sĩ nhí 3D, Thế giới âm thanh, Truyện cổ tích, Nuôi mèo cưng, Bếp nấu ăn 26 món 5 sao, Piano & 100 Bài hát!",
        en: "Magic Coloring (250+ pics), Jigsaw Puzzle, Counting & Math, 29 Vietnamese ABCs, 3D Little Doctor, Sound World, Fairy Tales, Talking Cat, 26-Dish 5-Star Kitchen, Rainbow Piano & 100 Songs!"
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
        vi: "Mê cung kho báu, Quy luật logic, Khu vườn cây, Xếp khối hình học, 29 Chữ cái Việt, Đếm số & Toán vui, Xếp hình tranh ghép và Bác sĩ nhí cho bé 4–5 tuổi!",
        en: "Treasure Maze, Logic Patterns, Seed Garden, Geometry Builder, 29 ABCs, Counting Math, Jigsaw & Little Doctor for ages 4–5!"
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
        vi: "Bé học xem đồng hồ, Ghép vần tiếng Việt, Siêu tính nhẩm lớp 1 (+ − < = >), Hệ Mặt Trời & Vũ trụ, 29 Chữ cái, Mê cung và Xếp hình chuẩn bị vững vàng vào Lớp 1!",
        en: "Tell Time Clock, Vietnamese Word Spelling, Grade-1 Mental Math, Solar System Science, ABCs & Puzzles for Pre-Primary!"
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
        vi: "23 siêu phẩm giải trí kinh điển cho cả nhà & người lớn kèm 5 bản nhạc nền riêng: Đào Vàng, Câu Cá, Hoa Quả Nổi Giận (PvZ), Cá Lớn Nuốt Cá Bé, Chém Hoa Quả, Nấm Mario, Bắn Máy Bay, Bắn Bóng, Match-3, Pikachu Onet, Block Blast, 2048, Cờ Ca-rô, Cờ Lật Othello, Mạt Chược, Dò Mìn, Rắn Săn Mồi, Phá Gạch, Chim Bay, Tetris, Suika, Đập Chuột & Lật Thẻ 3D!",
        en: "23 world-famous classics: Gold Miner, Ocean Fishing, Plants vs Zombies, Big Fish Eat Small Fish, Fruit Slicer, Mario Adventure, Space Fighter, Bubble Shooter, Match-3, Onet, Block Blast, 2048, Caro, Othello, Mahjong, Minesweeper, Snake, Brick Breaker, Flappy, Tetris, Suika, Whack-a-Mole & 3D Memory!"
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

  // Đăng ký sẵn bộ trò chơi theo từng nhóm tuổi (2–3, 3–4, 4–5, 5–6 & Cả nhà cùng chơi!)
  if (window.KIDPLUS_KIDS34_GAMES) {
    const renderFilteredAgePack = (helpers, group, ids, includeColoring) => {
      const { t, esc, assetUrl, activeId } = helpers;
      const mc = window.KIDPLUS_MAGIC_COLORING;
      const totalPics = mc ? mc.PACKS.reduce((s, p) => s + p.items.length, 0) : 250;
      const coloringHtml = includeColoring ? `<button class="mc-pack-card" style="--mc-card-bg:#FFF5FA;--mc-accent:#FF4081" data-act="magic-coloring-hub">
        <img class="mc-pack-art" src="${assetUrl("/app/ui/magic_pack_rainbow.svg")}" alt="">
        <div class="mc-pack-meta">
          <div class="mc-pack-top"><span class="mc-pack-tag">🖍️ 7 chủ đề · ${totalPics} tranh</span><span class="mc-pack-count">Chạm tô &amp; Xịt ★</span></div>
          <h3>${esc(t("Tô Màu Di Chuyển & Chạm Tô", "Magic Coloring Studio"))}</h3>
          <p>${esc(t("250+ tranh đa chủ đề, chế độ Chạm tô luôn 1 bấm và Bình xịt kim tuyến có giọng đọc 17 màu!", "250+ coloring pages with 1-tap fill and glitter spray!"))}</p>
        </div>
      </button>` : "";
      const CINEMA_3D_COVERS = {
        kids34_cooking: "/app/ui/kitchen/bistro_bg.jpg",
        kids34_zombie_defense: "/app/ui/scenes/bg_pvz_garden_v12.jpg",
        kids34_gold_miner: "/app/ui/scenes/bg_gold_mine_v12.jpg",
        kids34_fishing: "/app/ui/scenes/bg_ocean_fishing_v12.jpg",
        kids34_fruit_ninja: "/app/ui/scenes/bg_fruit_dojo_v12.jpg",
        kids34_big_fish: "/app/ui/scenes/bg_coral_deep_v12.jpg",
        kids34_mario_quest: "/app/ui/scenes/bg_mario_kingdom_v12.jpg",
        kids34_space_shooter: "/app/ui/scenes/bg_space_galaxy_v12.jpg",
        kids34_whack_mole: "/app/ui/scenes/bg_whack_meadow_v13.jpg",
        kids34_match3_swap: "/app/ui/scenes/bg_match3_palace_v15.jpg",
        kids34_fruit_merge: "/app/ui/scenes/bg_suika_orchard_v15.jpg",
        kids34_tetris: "/app/ui/scenes/bg_tetris_cyber_v15.jpg",
        kids34_snake: "/app/ui/scenes/bg_snake_forest_v15.jpg",
        kids34_onet_connect: "/app/ui/scenes/bg_snake_forest_v15.jpg",
        kids34_brick_breaker: "/app/ui/scenes/bg_breakout_arcade_v15.jpg",
        kids34_block_blast: "/app/ui/scenes/bg_breakout_arcade_v15.jpg",
        kids34_angry_birds: "/app/ui/scenes/bg_whack_meadow_v13.jpg"
      };
      const picked = ids.map((id) => window.KIDPLUS_KIDS34_GAMES.getGame(id)).filter(Boolean);
      const cardsHtml = coloringHtml + picked.map((g) => {
        const cover3d = CINEMA_3D_COVERS[g.id];
        const artHtml = cover3d
          ? `<div class="mc-pack-art is-cinema3d-art" style="background-image:url('${assetUrl(cover3d)}')">
              <span class="mc-cinema-badge">✨ 3D</span>
              <span class="mc-cinema-title">${g.cursor} ${esc(t(g.title.vi, g.title.en))}</span>
            </div>`
          : `<img class="mc-pack-art" src="${assetUrl(g.thumb)}" alt="">`;
        return `<button class="mc-pack-card${cover3d ? " is-cinema3d" : ""}" style="--mc-card-bg:${g.cardBg};--mc-accent:${g.accent}" data-act="lesson" data-id="${esc(g.id)}">
          ${artHtml}
          <div class="mc-pack-meta">
            <div class="mc-pack-top"><span class="mc-pack-tag">${g.cursor} ${esc(t(g.tag.vi, g.tag.en))}</span></div>
            <h3>${esc(t(g.title.vi, g.title.en))}</h3>
            <p>${esc(t(g.desc.vi, g.desc.en))}</p>
          </div>
        </button>`;
      }).join("");
      const matching = (helpers.lessons || [])
        .filter((l) => group.diffs.includes(l.difficulty) && group.subjects.includes(l.subject))
        .slice(0, 8);
      const lessonCards = matching.map((l) => helpers.renderLessonCard(l)).join("");
      return `<div class="mc-hub-banner" style="background:linear-gradient(135deg,#ffffff 0%,${group.bg} 100%)">
          <div class="mc-hub-banner-text">
            <span class="mc-hub-banner-badge" style="background:${group.accent}">${group.emoji} ${esc(t("Chọn lọc cho bé " + group.label.vi, "Curated for " + group.label.en))}</span>
            <h2>${esc(t(group.title.vi, group.title.en))}</h2>
            <p>${esc(t(group.desc.vi, group.desc.en))}</p>
          </div>
        </div>
        <div class="mc-pack-grid">${cardsHtml}</div>
        ${lessonCards ? `<div class="k34-section-title"><span>📚 ${esc(t("Bài học thêm theo chương trình " + group.label.vi, "More Lessons"))}</span></div><div class="k-lessons">${lessonCards}</div>` : ""}`;
    };

    registerSection("2-3", {
      id: "kids23-curated",
      render: (helpers) => renderFilteredAgePack(helpers, AGE_GROUPS[0], [
        "kids23_music_band", "kids23_peekaboo_colors", "kids23_car_wash",
        "kids34_sound_world", "kids34_talking_cat", "kids34_balloon_pop", "kids34_storybook", "kids34_songs", "kids34_piano_rhythm", "kids34_sticker_draw", "kids34_sticker_album"
      ], true)
    });
    registerSection("3-4", {
      id: "kids34-compact-suite",
      render: (helpers) => window.KIDPLUS_KIDS34_GAMES.renderHubCards(helpers, true)
    });
    registerSection("4-5", {
      id: "kids45-curated",
      render: (helpers) => renderFilteredAgePack(helpers, AGE_GROUPS[2], [
        "kids45_maze", "kids45_patterns", "kids45_garden", "kids45_shape_builder",
        "kids34_fishing", "kids34_big_fish", "kids34_fruit_ninja", "kids34_angry_birds",
        "kids34_abc_trace", "kids34_math_fun", "kids34_jigsaw", "kids34_doctor", "kids34_storybook", "kids34_cooking", "kids34_sticker_draw", "kids34_sticker_album"
      ], true)
    });
    registerSection("5-6", {
      id: "kids56-curated",
      render: (helpers) => renderFilteredAgePack(helpers, AGE_GROUPS[3], [
        "kids56_clock", "kids56_spelling", "kids56_grade1_math", "kids56_space_science",
        "kids34_gold_miner", "kids34_zombie_defense", "kids34_angry_birds", "kids34_fruit_ninja", "kids34_big_fish",
        "kids45_maze", "kids45_patterns", "kids34_abc_trace", "kids34_math_fun", "kids34_jigsaw", "kids34_storybook", "kids34_sticker_album"
      ], false)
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
