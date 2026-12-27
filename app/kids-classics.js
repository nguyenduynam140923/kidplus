/* =====================================================================
   KIDPlus — 4 Trò Chơi Kinh Điển Siêu Dễ, Nổi Tiếng Nhất Cho Bé 2–5 Tuổi
   1. 🧩 Ghép Hình Bóng Đen (Shadow Match · Montessori · 3 chế độ · Gợi ý)
   2. 🔍 Tìm Hình Khác Biệt (Odd One Out · 1 chạm cực dễ · 3 chế độ)
   3. 🧺 Hứng Trái Cây & Sao Rơi (Catch Treats HiDPI · Giỏ gỗ dễ thương)
   4. 🎈 Đập Bóng Bay Học Màu & Thú (Balloon Pop Party · Tự do & Săn mục tiêu)
   Tất cả đều hình TO RÕ, màu pastel nịnh mắt, có giọng đọc & nhạc nền vui!
   ===================================================================== */
(function () {
  "use strict";

  const G = window.KIDPLUS_KIDS34_GAMES;
  const S = window.KIDPLUS_KIDS34_SHARED;
  if (!G || !S) return;

  function loadBest(key) {
    try {
      const v = Number(localStorage.getItem(key));
      return Number.isFinite(v) && v > 0 ? v : 0;
    } catch (e) { return 0; }
  }
  function saveBest(key, val) {
    try { localStorage.setItem(key, String(val)); } catch (e) {}
  }

  function setupHiDpi(canvas, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function bgmHtml(attr, helpers) {
    const on = S.isGameBgmOn ? S.isGameBgmOn() : true;
    const nm = S.currentBgmName ? S.currentBgmName() : "Nhạc vui";
    return `<button class="k34-btn aa-bgm-btn${on ? " is-on" : ""}" ${attr}="bgm-toggle">${on ? "🔊" : "🔇"}</button>
      <button class="k34-btn aa-bgm-track" ${attr}="bgm-next">🎵 ${helpers.esc(nm)}</button>`;
  }

  function getPool(themeId) {
    const rb = S.getRichBank();
    if (themeId === "fruits") return rb.fruits && rb.fruits.length >= 8 ? rb.fruits : S.BANK.fruits;
    if (themeId === "vehicles") return rb.vehicles && rb.vehicles.length >= 8 ? rb.vehicles : S.BANK.vehicles;
    if (themeId === "ocean") return [...(rb.ocean || []), ...(rb.dinos || [])];
    if (themeId === "mixed") return rb.mixed && rb.mixed.length >= 12 ? rb.mixed : rb.animals;
    return rb.animals && rb.animals.length >= 8 ? rb.animals : S.BANK.animals;
  }

  const KID_THEMES = [
    { id: "animals",  vi: "🐾 Con vật",           en: "🐾 Animals" },
    { id: "fruits",   vi: "🍎 Trái cây",          en: "🍎 Fruits" },
    { id: "vehicles", vi: "🚗 Xe cộ",             en: "🚗 Vehicles" },
    { id: "ocean",    vi: "🦕 Biển & Khủng long", en: "🦕 Ocean & Dino" },
    { id: "mixed",    vi: "🌈 Hỗn hợp 800+",      en: "🌈 Mixed 800+" }
  ];

  // =====================================================================
  // GAME 1: 🧩 GHÉP HÌNH BÓNG ĐEN KỲ DIỆU (SHADOW MATCH · MONTESSORI)
  // =====================================================================
  function mountShadowMatch(container, helpers) {
    S.cleanup();
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ (3 bóng)",  en: "🌱 Easy (3)", count: 3 },
      { id: "med",  vi: "⭐ Vừa (4 bóng)", en: "⭐ Med (4)",  count: 4 },
      { id: "hard", vi: "🔥 Khó (6 bóng)", en: "🔥 Hard (6)", count: 6 }
    ];

    let diffIdx = 0;
    let themeId = "animals";
    let round = 1;
    let items = [];       // [{ id, item, matched }]
    let choices = [];     // shuffled items
    let selectedId = "";  // đang chọn hình màu nào
    let hintId = "";
    let wrongId = "";
    let wrongStreak = 0;
    let cheer = "";
    let won = false;
    let lastAct = performance.now();
    let autoHintIv = 0;

    function buildRound() {
      const cnt = DIFFS[diffIdx].count;
      const picked = S.shuffle(getPool(themeId)).slice(0, cnt);
      items = picked.map((it) => ({ id: it.id, item: it, matched: false }));
      choices = S.shuffle(items.slice());
      // Tự động chọn sẵn hình đầu tiên ở chế độ Dễ để bé chỉ cần bấm thẳng vào cái bóng!
      selectedId = diffIdx === 0 && choices[0] ? choices[0].id : "";
      hintId = "";
      wrongId = "";
      cheer = "";
      won = false;
      lastAct = performance.now();
      draw();
      if (diffIdx === 0 && choices[0]) {
        S.speakGuideNow(helpers, helpers.t(`Bé hãy tìm chiếc bóng của ${choices[0].item.vi} nhé!`, `Find the shadow of ${choices[0].item.en}!`), `sh_${round}`);
      }
    }

    function tryMatch(shadowId) {
      if (won) return;
      lastAct = performance.now();
      const sh = items.find((x) => x.id === shadowId);
      if (!sh || sh.matched) return;
      if (!selectedId) {
        // Nếu bé bấm vào bóng trước -> gợi ý nhắc bé chọn 1 hình màu bên dưới
        hintId = shadowId;
        helpers.playUrl(S.SFX("hint"), true);
        S.speakGuideNow(helpers, helpers.t("Bé hãy chạm vào 1 hình có màu ở dưới trước, rồi chạm vào chiếc bóng giống nó nhé!", "Tap a colorful picture below first, then tap its matching shadow!"), "");
        draw();
        return;
      }
      if (selectedId === shadowId) {
        sh.matched = true;
        hintId = "";
        wrongId = "";
        wrongStreak = 0;
        cheer = helpers.t(`✨ Đúng rồi! ${sh.item.vi}!`, `✨ Yay! ${sh.item.en}!`);
        if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelMatch && helpers.soundOn()) {
          window.KIDPLUS_ARCADE_AUDIO.sfxJewelMatch(true, items.filter((x) => x.matched).length);
        }
        helpers.playUrl(S.SFX("star2"), true);
        S.speakItem(helpers, sh.item);
        const nextChoice = choices.find((c) => !items.find((x) => x.id === c.id).matched);
        selectedId = diffIdx === 0 && nextChoice ? nextChoice.id : "";

        if (items.every((x) => x.matched)) {
          won = true;
          S.markLevelDone(helpers.activeId, "kids34_shadow_match", DIFFS[diffIdx].id + "_" + round);
          helpers.onPackProgress("kids34_shadow_match", S.doneLevelCount(helpers.activeId, "kids34_shadow_match"), 6);
          if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare && helpers.soundOn()) {
            window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(true);
          }
          setTimeout(() => helpers.playUrl(S.SFX("hooray"), true), 380);
        }
        draw();
      } else {
        wrongId = shadowId;
        wrongStreak += 1;
        helpers.playUrl(S.SFX("answer_wrong"), true);
        if (wrongStreak >= 2) {
          // Chọn sai 2 lần -> tự động sáng bóng đúng + phát giọng gợi ý!
          wrongStreak = 0;
          hintId = selectedId;
          setTimeout(() => {
            if (won) return;
            helpers.playUrl(S.SFX("hint"), true);
            S.speakGuideNow(helpers, helpers.t("Gợi ý nè bé ơi! Chiếc bóng đang phát sáng vàng là khớp đúng đó!", "Tap the glowing shadow!"), "");
            draw();
          }, 360);
        }
        draw();
        setTimeout(() => { wrongId = ""; draw(); }, 360);
      }
    }

    function draw() {
      const { t, esc, assetUrl } = helpers;
      const doneCnt = items.filter((x) => x.matched).length;
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-sh-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      const tOpts = KID_THEMES.map((th) => `<option value="${th.id}"${themeId === th.id ? " selected" : ""}>${esc(t(th.vi, th.en))}</option>`).join("");

      const shadowsHtml = items.map((x) => {
        const isHint = hintId === x.id && !x.matched;
        const isWrong = wrongId === x.id;
        const cls = ["sh-slot", x.matched ? "is-matched" : "", isHint ? "is-hint" : "", isWrong ? "is-wrong" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-sh-slot="${esc(x.id)}" ${x.matched ? "disabled" : ""}>
          <img class="${x.matched ? "is-real" : "is-shadow"}" src="${assetUrl(x.item.img)}" alt="">
          <span>${x.matched ? "✅ " + esc(t(x.item.vi, x.item.en)) : (isHint ? "👇 " + esc(t("Bóng đây nè!", "Right here!")) : "❓")}</span>
        </button>`;
      }).join("");

      const picksHtml = choices.map((c) => {
        const st = items.find((x) => x.id === c.id);
        const done = st && st.matched;
        const isSel = selectedId === c.id && !done;
        const isHint = hintId === c.id && !done;
        const cls = ["sh-pick", done ? "is-done" : "", isSel ? "is-selected" : "", isHint ? "is-hint" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-sh-pick="${esc(c.id)}" ${done ? "disabled" : ""}>
          <img src="${assetUrl(c.item.img)}" alt="">
          <span>${esc(t(c.item.vi, c.item.en))}</span>
        </button>`;
      }).join("");

      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🧩 ${esc(t(`Xuất sắc! Bé đã ghép đúng hết ${items.length} chiếc bóng!`, `Bravo! Matched all ${items.length} shadows!`))}</h2>
        <p>${esc(t("Mắt bé thật tinh anh!", "Super sharp observation!"))}</p>
        <button class="k34-btn is-primary" data-sh-act="next">➡️ ${esc(t("Vòng mới siêu vui!", "Next Round!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <select class="pr-select" id="sh-theme-sel">${tOpts}</select>
            <span class="k34-badge is-gold">⭐ ${doneCnt}/${items.length}</span>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-sh-act="guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn" data-sh-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            ${bgmHtml("data-sh-act", helpers)}
            <button class="k34-btn" data-sh-act="next">🔄 ${esc(t("Đổi hình", "New"))}</button>
          </div>
        </div>
        <div class="kc-stage is-shadow">
          <div class="kc-banner">${esc(cheer || t("🧩 Chọn 1 hình có màu ở dưới rồi chạm vào chiếc bóng đen giống hệt ở trên!", "🧩 Tap a colorful picture below, then tap its matching shadow above!"))}</div>
          <div class="sh-row sh-shadows" style="--sh-n:${Math.min(4, items.length)}">${shadowsHtml}</div>
          <div class="sh-divider">⬆️ ${esc(t("Ghép lên chiếc bóng giống hệt nhé!", "Match to the identical shadow!"))} ⬆️</div>
          <div class="sh-row sh-picks" style="--sh-n:${Math.min(4, items.length)}">${picksHtml}</div>
          ${overlay}
        </div>
      </div>`;

      const sel = container.querySelector("#sh-theme-sel");
      if (sel) sel.onchange = () => { themeId = sel.value; round++; buildRound(); };
    }

    container.onclick = (ev) => {
      lastAct = performance.now();
      const pBtn = ev.target.closest("[data-sh-pick]");
      if (pBtn) {
        selectedId = pBtn.dataset.shPick;
        const found = items.find((x) => x.id === selectedId);
        helpers.playUrl(S.SFX("tap"), true);
        if (found) S.speakItem(helpers, found.item);
        draw();
        return;
      }
      const sBtn = ev.target.closest("[data-sh-slot]");
      if (sBtn) { tryMatch(sBtn.dataset.shSlot); return; }
      const dBtn = ev.target.closest("[data-sh-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.shDiff); round++; buildRound(); return; }
      const aBtn = ev.target.closest("[data-sh-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.shAct;
      if (act === "next") { round++; buildRound(); }
      else if (act === "guide") {
        S.speakGuideNow(helpers, helpers.t("Bé hãy nhìn bóng đen và chọn đúng hình giống hệt để ghép vào nhé!", "Match each colorful picture to its identical shadow!"), "");
      }
      else if (act === "hint") {
        const target = (selectedId && items.find((x) => x.id === selectedId && !x.matched)) || items.find((x) => !x.matched);
        if (target) {
          selectedId = target.id; hintId = target.id;
          helpers.playUrl(S.SFX("hint"), true);
          S.speakGuideNow(helpers, helpers.t(`Chiếc bóng đang sáng vàng là của ${target.item.vi} đó bé!`, `The glowing shadow is ${target.item.en}!`), "");
          draw();
        }
      } else if (act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
    };

    let shIdleHints = 0;
    const origClickSh = container.onclick;
    container.onclick = (ev) => { shIdleHints = 0; origClickSh(ev); };
    autoHintIv = setInterval(() => {
      if (won || hintId || shIdleHints >= 2) return;
      if (performance.now() - lastAct >= 6500) {
        lastAct = performance.now();
        shIdleHints += 1;
        const target = (selectedId && items.find((x) => x.id === selectedId && !x.matched)) || items.find((x) => !x.matched);
        if (target) { selectedId = target.id; hintId = target.id; draw(); }
      }
    }, 1500);

    S.setCleanup(() => { clearInterval(autoHintIv); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    buildRound();
  }

  // =====================================================================
  // GAME 2: 🔍 TÌM HÌNH KHÁC BIỆT (ODD ONE OUT · 1 CHẠM CỰC DỄ · 3 CHẾ ĐỘ)
  // =====================================================================
  function mountOddOneOut(container, helpers) {
    S.cleanup();
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ (4 hình to)", en: "🌱 Easy (4)", total: 4, cols: 2 },
      { id: "med",  vi: "⭐ Vừa (6 hình)",   en: "⭐ Med (6)",  total: 6, cols: 3 },
      { id: "hard", vi: "🔥 Khó (9 hình)",   en: "🔥 Hard (9)", total: 9, cols: 3 }
    ];

    let diffIdx = 0;
    let themeId = "animals";
    let score = 0;
    let streak = 0;
    let cards = [];
    let oddIdx = 0;
    let solved = false;
    let wrongIdx = -1;
    let wrongStreak = 0;
    let hintOn = false;
    let lastAct = performance.now();
    let autoHintIv = 0;
    let nextTimer = 0;

    function buildRound() {
      clearTimeout(nextTimer);
      const cfg = DIFFS[diffIdx];
      const pool = S.shuffle(getPool(themeId));
      const sameItem = pool[0];
      const oddItem = pool.find((x) => x.id !== sameItem.id) || pool[1] || sameItem;
      oddIdx = Math.floor(Math.random() * cfg.total);
      cards = Array.from({ length: cfg.total }, (_, i) => (i === oddIdx ? oddItem : sameItem));
      solved = false;
      wrongIdx = -1;
      hintOn = false;
      lastAct = performance.now();
      draw();
    }

    function pickCard(i) {
      if (solved) return;
      lastAct = performance.now();
      if (i === oddIdx) {
        solved = true;
        wrongStreak = 0;
        score += 1;
        streak += 1;
        if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelMatch && helpers.soundOn()) {
          window.KIDPLUS_ARCADE_AUDIO.sfxJewelMatch(true, Math.min(6, streak));
        }
        helpers.playUrl(S.SFX(streak % 3 === 0 ? "hooray" : "star2"), true);
        S.speakItem(helpers, cards[oddIdx]);
        S.markLevelDone(helpers.activeId, "kids34_odd_one_out", Math.min(6, score));
        helpers.onPackProgress("kids34_odd_one_out", S.doneLevelCount(helpers.activeId, "kids34_odd_one_out"), 6);
        draw();
        nextTimer = setTimeout(() => buildRound(), 1150);
      } else {
        wrongIdx = i;
        streak = 0;
        wrongStreak += 1;
        helpers.playUrl(S.SFX("answer_wrong"), true);
        if (wrongStreak >= 2) {
          wrongStreak = 0;
          hintOn = true;
          setTimeout(() => {
            if (solved) return;
            helpers.playUrl(S.SFX("hint"), true);
            S.speakGuideNow(helpers, helpers.t("Gợi ý nè bé ơi! Hình đang phát sáng vàng chính là hình khác biệt đó!", "Tap the glowing different picture!"), "");
            draw();
          }, 360);
        }
        draw();
        setTimeout(() => { wrongIdx = -1; draw(); }, 350);
      }
    }

    function draw() {
      const { t, esc, assetUrl } = helpers;
      const cfg = DIFFS[diffIdx];
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-oo-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      const tOpts = KID_THEMES.map((th) => `<option value="${th.id}"${themeId === th.id ? " selected" : ""}>${esc(t(th.vi, th.en))}</option>`).join("");
      const oddItem = cards[oddIdx];

      const gridHtml = cards.map((it, i) => {
        const cls = [
          "oo-card",
          solved && i === oddIdx ? "is-correct" : "",
          !solved && hintOn && i === oddIdx ? "is-hint" : "",
          wrongIdx === i ? "is-wrong" : ""
        ].filter(Boolean).join(" ");
        return `<button class="${cls}" data-oo-i="${i}">
          <img src="${assetUrl(it.img)}" alt="">
          <span>${esc(t(it.vi, it.en))}</span>
        </button>`;
      }).join("");

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <select class="pr-select" id="oo-theme-sel">${tOpts}</select>
            <span class="k34-badge is-gold">⭐ ${score} ${esc(t("vòng", "wins"))}</span>
            ${streak >= 2 ? `<span class="k34-badge" style="background:#ffe4e6;color:#be123c">🔥 x${streak}</span>` : ""}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-oo-act="guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn" data-oo-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            ${bgmHtml("data-oo-act", helpers)}
            <button class="k34-btn" data-oo-act="next">🔄 ${esc(t("Câu khác", "Skip"))}</button>
          </div>
        </div>
        <div class="kc-stage is-odd">
          <div class="kc-banner">${esc(solved ? t(`🎉 Chính xác! ${oddItem.vi} khác với các hình còn lại!`, `🎉 Yes! ${oddItem.en} is the odd one out!`) : t("🔍 Bé hãy tinh mắt chạm vào 1 hình KHÁC BIỆT với các hình còn lại nhé!", "🔍 Tap the 1 picture that is DIFFERENT from all the rest!"))}</div>
          <div class="oo-grid" style="--oo-cols:${cfg.cols}">${gridHtml}</div>
        </div>
      </div>`;

      const sel = container.querySelector("#oo-theme-sel");
      if (sel) sel.onchange = () => { themeId = sel.value; buildRound(); };
    }

    container.onclick = (ev) => {
      lastAct = performance.now();
      const cBtn = ev.target.closest("[data-oo-i]");
      if (cBtn) { pickCard(Number(cBtn.dataset.ooI)); return; }
      const dBtn = ev.target.closest("[data-oo-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.ooDiff); buildRound(); return; }
      const aBtn = ev.target.closest("[data-oo-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.ooAct;
      if (act === "next") buildRound();
      else if (act === "guide") {
        S.speakGuideNow(helpers, helpers.t("Trong các hình này có một hình khác biệt, bé hãy tìm và chạm vào hình đó nhé!", "Find and tap the 1 different picture!"), "");
      }
      else if (act === "hint") {
        hintOn = true;
        helpers.playUrl(S.SFX("hint"), true);
        S.speakGuideNow(helpers, helpers.t(`Hình đang sáng vàng là ${cards[oddIdx].vi} khác biệt đó bé!`, `The glowing one is ${cards[oddIdx].en}!`), "");
        draw();
      } else if (act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
    };

    let ooIdleHints = 0;
    const origClickOo = container.onclick;
    container.onclick = (ev) => { ooIdleHints = 0; origClickOo(ev); };
    autoHintIv = setInterval(() => {
      if (solved || hintOn || ooIdleHints >= 2) return;
      if (performance.now() - lastAct >= 6500) { ooIdleHints += 1; hintOn = true; draw(); }
    }, 1500);

    S.setCleanup(() => { clearInterval(autoHintIv); clearTimeout(nextTimer); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    buildRound();
    S.speakGuideNow(helpers, helpers.t("Bé hãy tinh mắt chạm vào 1 hình khác biệt với các hình còn lại nhé!", "Find and tap the 1 picture that is different!"), "oo_start");
  }

  // =====================================================================
  // GAME 3: 🧺 HỨNG TRÁI CÂY & SAO RƠI (CATCH TREATS · HIDPI 60FPS)
  // =====================================================================
  function mountFruitCatch(container, helpers) {
    S.cleanup();
    const W = 680, H = 440;
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ (Chậm)",   en: "🌱 Easy",   spd: 2.1, spawn: 52, storm: 0 },
      { id: "med",  vi: "⭐ Vừa",         en: "⭐ Medium", spd: 3.1, spawn: 38, storm: 0.1 },
      { id: "hard", vi: "🔥 Khó (Nhanh)", en: "🔥 Hard",   spd: 4.2, spawn: 28, storm: 0.2 }
    ];

    let diffIdx = 0;
    let basketX = W / 2;
    let drops = [];
    let sparks = [];
    let floaters = [];
    let score = 0;
    let best = loadBest("kidplus_catch_best");
    let timeLeft = 45;
    let playing = true;
    let spawnCnt = 20;
    let keys = { left: false, right: false };
    let rafId = 0;
    let secIv = 0;
    let ctx = null;

    const fruitPool = (S.getRichBank().fruits || S.BANK.fruits || []).slice(0, 14);
    const fruitImgs = fruitPool.map((f) => { const im = new Image(); im.src = helpers.assetUrl(f.img); return { im, item: f }; });

    function startCatch() {
      clearInterval(secIv);
      drops = []; sparks = []; floaters = [];
      score = 0; timeLeft = 45; playing = true; basketX = W / 2; spawnCnt = 15;
      updateHud();
      secIv = setInterval(() => {
        if (!playing) return;
        timeLeft -= 1;
        updateHud();
        if (timeLeft <= 0) {
          playing = false;
          clearInterval(secIv);
          if (score > best) { best = score; saveBest("kidplus_catch_best", best); }
          if (score >= 60) {
            S.markLevelDone(helpers.activeId, "kids34_fruit_catch", score >= 220 ? 3 : score >= 130 ? 2 : 1);
            helpers.onPackProgress("kids34_fruit_catch", S.doneLevelCount(helpers.activeId, "kids34_fruit_catch"), 3);
          }
          helpers.playUrl(S.SFX("hooray"), true);
          updateHud();
        }
      }, 1000);
    }

    function updateHud() {
      const sEl = container.querySelector("#fc-score");
      const bEl = container.querySelector("#fc-best");
      const tEl = container.querySelector("#fc-time");
      const ov = container.querySelector("#fc-overlay");
      if (sEl) sEl.textContent = String(score);
      if (bEl) bEl.textContent = String(best);
      if (tEl) tEl.textContent = timeLeft + "s";
      if (ov) {
        if (!playing) {
          ov.style.display = "flex";
          ov.innerHTML = `<div class="k34-overlay-stars">🧺 🍎 ⭐</div>
            <h2>${helpers.esc(helpers.t(`Tuyệt vời! Bé hứng được ${score} điểm!`, `Awesome! Caught ${score} pts!`))}</h2>
            <p>${helpers.esc(helpers.t(`Kỷ lục cao nhất: ${best} điểm`, `Best Score: ${best}`))}</p>
            <button class="k34-btn is-primary" data-fc-act="restart">🔄 ${helpers.esc(helpers.t("Hứng lại nào!", "Play Again!"))}</button>`;
        } else ov.style.display = "none";
      }
    }

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      if (!ctx) return;
      const tSec = now * 0.001;
      const cfg = DIFFS[diffIdx];

      if (keys.left) basketX -= 8;
      if (keys.right) basketX += 8;
      basketX = Math.max(66, Math.min(W - 66, basketX));

      if (playing) {
        spawnCnt--;
        if (spawnCnt <= 0) {
          spawnCnt = cfg.spawn;
          const r = Math.random();
          const kind = r < cfg.storm ? "storm" : (r < cfg.storm + 0.16 ? "star" : "fruit");
          drops.push({
            x: 54 + Math.random() * (W - 108),
            y: -36,
            vy: cfg.spd + Math.random() * 1.1,
            swayPh: Math.random() * 6.28,
            kind,
            fIdx: Math.floor(Math.random() * Math.max(1, fruitImgs.length))
          });
        }

        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.y += d.vy;
          d.x += Math.sin(tSec * 2.5 + d.swayPh) * 0.6;
          if (d.y >= H - 92 && d.y <= H - 36 && Math.abs(d.x - basketX) <= 68) {
            if (d.kind === "storm") {
              score = Math.max(0, score - 15);
              floaters.push({ x: basketX, y: H - 102, text: "⚡ -15", col: "#FCA5A5", life: 1 });
              helpers.playUrl(S.SFX("boom"), true);
            } else {
              const pts = d.kind === "star" ? 30 : 10;
              score += pts;
              if (score > best) { best = score; saveBest("kidplus_catch_best", best); }
              floaters.push({ x: basketX, y: H - 102, text: d.kind === "star" ? "⭐ +30!" : `+${pts} 🍎`, col: "#FEF08A", life: 1 });
              for (let k = 0; k < 12; k++) {
                const a = Math.random() * 6.28, sp = 1.5 + Math.random() * 3.5;
                sparks.push({ x: d.x, y: H - 82, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.5, r: 3 + Math.random() * 4, col: d.kind === "star" ? "#FACC15" : "#4ADE80", life: 1 });
              }
              helpers.playUrl(S.SFX(d.kind === "star" ? "star2" : "bubble_pop"), true);
            }
            updateHud();
            drops.splice(i, 1);
            continue;
          }
          if (d.y > H + 40) drops.splice(i, 1);
        }
      }

      // Bầu trời xanh + nắng ấm + đồi cỏ mượt
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#38BDF8"); sky.addColorStop(0.58, "#E0F2FE"); sky.addColorStop(1, "#FEF9C3");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

      // Ông mặt trời cười
      ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(W - 76, 62, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      [[105, 58], [320, 44], [520, 74]].forEach(([cx, cy]) => {
        const x = ((cx + tSec * 14) % (W + 100)) - 50;
        ctx.beginPath(); ctx.arc(x, cy, 22, 0, Math.PI * 2); ctx.arc(x + 22, cy - 6, 26, 0, Math.PI * 2); ctx.arc(x + 44, cy, 20, 0, Math.PI * 2); ctx.fill();
      });

      // Đồng cỏ xanh dưới chân
      ctx.fillStyle = "#4ADE80";
      ctx.beginPath(); ctx.ellipse(W * 0.28, H + 10, 320, 76, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#22C55E";
      ctx.beginPath(); ctx.ellipse(W * 0.74, H + 12, 340, 82, 0, Math.PI, 0); ctx.fill();

      // Vẽ trái cây & sao rơi (to rõ 58px!)
      drops.forEach((d) => {
        ctx.save();
        ctx.translate(d.x, d.y);
        if (d.kind === "star") {
          ctx.rotate(tSec * 2.4);
          ctx.beginPath();
          for (let k = 0; k < 10; k++) {
            const rad = k % 2 === 0 ? 28 : 13, ang = -Math.PI / 2 + k * Math.PI / 5;
            if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.closePath();
          ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3; ctx.fill(); ctx.stroke();
        } else if (d.kind === "storm") {
          ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.arc(-14, 0, 16, 0, Math.PI * 2); ctx.arc(4, -6, 20, 0, Math.PI * 2); ctx.arc(20, 2, 15, 0, Math.PI * 2); ctx.fill();
          ctx.font = "22px system-ui"; ctx.textAlign = "center"; ctx.fillText("⚡", 2, 22);
        } else {
          ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.78)"; ctx.fill();
          ctx.lineWidth = 3; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
          const fo = fruitImgs[d.fIdx];
          if (fo && fo.im.complete && fo.im.naturalWidth > 0) ctx.drawImage(fo.im, -34, -34, 68, 68);
        }
        ctx.restore();
      });

      // Vẽ chiếc giỏ mây gỗ mỉm cười cực to rõ
      ctx.save();
      ctx.translate(basketX, H - 56);
      ctx.fillStyle = "#D97706"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-58, -18); ctx.lineTo(58, -18); ctx.lineTo(44, 32);
      ctx.quadraticCurveTo(0, 42, -44, 32); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath(); ctx.roundRect(-64, -26, 128, 18, 9); ctx.fill(); ctx.stroke();
      // Khuôn mặt cười dễ thương trên giỏ
      ctx.fillStyle = "#451A03";
      ctx.beginPath(); ctx.arc(-16, 6, 4.5, 0, Math.PI * 2); ctx.arc(16, 6, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#451A03"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(0, 8, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.restore();

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.12; sp.life -= 0.04;
        if (sp.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = sp.life; ctx.fillStyle = sp.col;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.2; fl.life -= 0.03;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = fl.life; ctx.font = "900 22px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#78350F"; ctx.lineWidth = 4; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = fl.col; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;
    }

    function buildUI() {
      const { t, esc } = helpers;
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-fc-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <span class="k34-badge is-gold">🧺 <b id="fc-score">${score}</b></span>
            <span class="k34-badge">🏆 <b id="fc-best">${best}</b></span>
            <span class="k34-badge" style="background:#e0f2fe;color:#0369a1">⏱️ <b id="fc-time">${timeLeft}s</b></span>
          </div>
          <div class="k34-top-group">
            ${bgmHtml("data-fc-act", helpers)}
            <button class="k34-btn" data-fc-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="kc-stage is-catch">
          <div class="kc-banner">🧺 ${esc(t("Di chuột hoặc kéo tay trên màn hình để đưa giỏ hứng trái cây (+10) & ⭐ Ngôi sao vàng (+30) nhé!", "Move mouse or drag finger to catch falling fruits (+10) & ⭐ Golden Stars (+30)!"))}</div>
          <div class="bk-canvas-box" style="max-width:690px">
            <canvas id="fc-canvas" class="bk-canvas" style="aspect-ratio:${W}/${H}"></canvas>
            <div class="k34-overlay" id="fc-overlay" style="display:none"></div>
          </div>
        </div>
      </div>`;

      const cv = container.querySelector("#fc-canvas");
      ctx = setupHiDpi(cv, W, H);
      const moveX = (cx) => {
        const rect = cv.getBoundingClientRect();
        basketX = ((cx - rect.left) / Math.max(1, rect.width)) * W;
      };
      cv.addEventListener("pointermove", (e) => moveX(e.clientX));
      cv.addEventListener("pointerdown", (e) => moveX(e.clientX));
      updateHud();
    }

    const onKD = (e) => { if (e.key === "ArrowLeft" || e.key === "a") keys.left = true; if (e.key === "ArrowRight" || e.key === "d") keys.right = true; };
    const onKU = (e) => { if (e.key === "ArrowLeft" || e.key === "a") keys.left = false; if (e.key === "ArrowRight" || e.key === "d") keys.right = false; };
    window.addEventListener("keydown", onKD);
    window.addEventListener("keyup", onKU);

    container.onclick = (ev) => {
      const dBtn = ev.target.closest("[data-fc-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.fcDiff); buildUI(); startCatch(); return; }
      const aBtn = ev.target.closest("[data-fc-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.fcAct;
      if (act === "restart") startCatch();
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); clearInterval(secIv); S.stopGameBgm(); window.removeEventListener("keydown", onKD); window.removeEventListener("keyup", onKU); container.onclick = null; });
    S.startGameBgm(helpers, "kids");
    buildUI();
    startCatch();
    rafId = requestAnimationFrame(loop);
  }

  // =====================================================================
  // GAME 4: 🎈 ĐẬP BÓNG BAY HỌC MÀU & THÚ (BALLOON POP PARTY · 3 CHẾ ĐỘ)
  // =====================================================================
  function mountBalloonPop(container, helpers) {
    S.cleanup();
    const W = 680, H = 440;
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ (Đập tự do)",   en: "🌱 Easy (Free Pop)", spd: 1.1, spawn: 42, targetMode: false },
      { id: "med",  vi: "⭐ Vừa (Tìm bạn thú)", en: "⭐ Med (Find Pet)",  spd: 1.45, spawn: 34, targetMode: true },
      { id: "hard", vi: "🔥 Khó (Nhanh)",       en: "🔥 Hard (Fast)",      spd: 2.0, spawn: 26, targetMode: true }
    ];
    const BAL_COLS = ["#F43F5E", "#FB923C", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];

    let diffIdx = 0;
    let balloons = [];
    let puffs = [];
    let floaters = [];
    let score = 0;
    let targetItem = null;
    let spawnCnt = 10;
    let rafId = 0;
    let ctx = null;

    const pool = [...(S.getRichBank().animals || []).slice(0, 10), ...(S.getRichBank().fruits || []).slice(0, 6)];
    const poolImgs = pool.map((it) => { const im = new Image(); im.src = helpers.assetUrl(it.img); return { im, item: it }; });

    function pickNewTarget() {
      if (!poolImgs.length) return;
      targetItem = poolImgs[Math.floor(Math.random() * Math.min(8, poolImgs.length))];
      const tImg = container.querySelector("#bp-target-img");
      const tName = container.querySelector("#bp-target-name");
      if (tImg && targetItem) tImg.src = helpers.assetUrl(targetItem.item.img);
      if (tName && targetItem) tName.textContent = helpers.t(targetItem.item.vi, targetItem.item.en);
      if (DIFFS[diffIdx].targetMode && targetItem) {
        S.speakGuideNow(helpers, helpers.t(`Bé hãy đập quả bóng có ${targetItem.item.vi} nhé!`, `Pop the balloon with ${targetItem.item.en}!`), "");
      }
    }

    function spawnBalloon() {
      const cfg = DIFFS[diffIdx];
      let pObj = poolImgs[Math.floor(Math.random() * Math.min(8, poolImgs.length))];
      if (cfg.targetMode && targetItem && Math.random() < 0.42) pObj = targetItem;
      const rx = 52 + Math.random() * 8;
      balloons.push({
        x: 78 + Math.random() * (W - 156),
        y: H + 76,
        vy: cfg.spd + Math.random() * 0.65,
        swayPh: Math.random() * 6.28,
        rx, ry: rx * 1.14,
        col: BAL_COLS[Math.floor(Math.random() * BAL_COLS.length)],
        pObj
      });
    }

    function popAt(x, y) {
      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        const dx = (x - b.x) / (b.rx * 1.15);
        const dy = (y - b.y) / (b.ry * 1.15);
        if (dx * dx + dy * dy <= 1) {
          const cfg = DIFFS[diffIdx];
          const isMatch = !cfg.targetMode || !targetItem || b.pObj.item.id === targetItem.item.id;
          const pts = isMatch ? (cfg.targetMode ? 20 : 10) : 5;
          score += pts;
          for (let k = 0; k < 18; k++) {
            const a = Math.random() * 6.28, sp = 1.8 + Math.random() * 4.5;
            puffs.push({ x: b.x, y: b.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 4 + Math.random() * 5, col: k % 2 === 0 ? b.col : "#FEF08A", life: 1 });
          }
          floaters.push({ x: b.x, y: b.y - 10, text: isMatch ? `✨ ${helpers.t(b.pObj.item.vi, b.pObj.item.en)}!` : `+${pts}`, col: "#FFFFFF", life: 1.15 });
          helpers.playUrl(S.SFX(isMatch ? "star2" : "bubble_pop"), true);
          S.speakItem(helpers, b.pObj.item);
          balloons.splice(i, 1);

          const sEl = container.querySelector("#bp-score");
          if (sEl) sEl.textContent = String(score);
          if (score >= 50) {
            S.markLevelDone(helpers.activeId, "kids34_balloon_pop", score >= 200 ? 3 : score >= 100 ? 2 : 1);
            helpers.onPackProgress("kids34_balloon_pop", S.doneLevelCount(helpers.activeId, "kids34_balloon_pop"), 3);
          }
          if (cfg.targetMode && isMatch) pickNewTarget();
          return;
        }
      }
    }

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      if (!ctx) return;
      const tSec = now * 0.001;
      const cfg = DIFFS[diffIdx];

      spawnCnt--;
      if (spawnCnt <= 0 && balloons.length < 9) {
        spawnCnt = cfg.spawn;
        spawnBalloon();
      }

      // Nền bầu trời cầu vồng pastel rực rỡ
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#38BDF8"); bg.addColorStop(0.55, "#BAE6FD"); bg.addColorStop(1, "#FDF2F8");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Cầu vồng pastel mờ dịu ở nền
      ["#FDA4AF", "#FDBA74", "#FDE047", "#86EFAC", "#93C5FD"].forEach((rc, idx) => {
        ctx.strokeStyle = rc + "48"; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(W / 2, H + 40, 290 - idx * 16, Math.PI, 0); ctx.stroke();
      });

      // Mây bồng bềnh
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      [[90, 74], [340, 56], [560, 88]].forEach(([cx, cy]) => {
        const x = ((cx + tSec * 11) % (W + 110)) - 55;
        ctx.beginPath(); ctx.arc(x, cy, 22, 0, Math.PI * 2); ctx.arc(x + 22, cy - 6, 26, 0, Math.PI * 2); ctx.arc(x + 44, cy, 20, 0, Math.PI * 2); ctx.fill();
      });

      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.y -= b.vy;
        b.x += Math.sin(tSec * 2.2 + b.swayPh) * 0.7;
        if (b.y < -90) { balloons.splice(i, 1); continue; }

        const isGoal = cfg.targetMode && targetItem && b.pObj.item.id === targetItem.item.id;
        ctx.save();
        // Dây bóng bay uốn lượn
        ctx.strokeStyle = "rgba(71, 85, 105, 0.55)"; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y + b.ry);
        ctx.quadraticCurveTo(b.x + Math.sin(tSec * 4 + b.swayPh) * 10, b.y + b.ry + 22, b.x, b.y + b.ry + 44);
        ctx.stroke();

        // Hào quang gợi ý sáng dịu quanh quả bóng mục tiêu!
        if (isGoal) {
          ctx.shadowColor = "#FACC15"; ctx.shadowBlur = 22;
        }
        const grad = ctx.createRadialGradient(b.x - b.rx * 0.3, b.y - b.ry * 0.3, 4, b.x, b.y, b.ry);
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.28, b.col);
        grad.addColorStop(1, b.col);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.ellipse(b.x, b.y, b.rx, b.ry, 0, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = isGoal ? 4.5 : 3; ctx.strokeStyle = isGoal ? "#FEF08A" : "#FFFFFF"; ctx.stroke();
        ctx.shadowBlur = 0;

        // Vòng tròn trắng sáng ở giữa chứa hình thú/quả CỰC TO RÕ!
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.beginPath(); ctx.arc(b.x, b.y + 2, b.rx * 0.74, 0, Math.PI * 2); ctx.fill();
        if (b.pObj && b.pObj.im.complete && b.pObj.im.naturalWidth > 0) {
          const isz = b.rx * 1.24;
          ctx.drawImage(b.pObj.im, b.x - isz / 2, b.y + 2 - isz / 2, isz, isz);
        }
        ctx.restore();
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.1; p.life -= 0.038;
        if (p.life <= 0) { puffs.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.25; fl.life -= 0.025;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = fl.life; ctx.font = "900 20px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = "#FEF08A"; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;
    }

    function buildUI() {
      const { t, esc, assetUrl } = helpers;
      const cfg = DIFFS[diffIdx];
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-bp-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      const goalBanner = cfg.targetMode && targetItem
        ? `<div class="kc-banner is-goal">🎯 ${esc(t("Bé hãy đập quả bóng chứa:", "Pop the balloon with:"))} <img id="bp-target-img" src="${assetUrl(targetItem.item.img)}" alt=""> <b id="bp-target-name">${esc(t(targetItem.item.vi, targetItem.item.en))}</b></div>`
        : `<div class="kc-banner">🎈 ${esc(t("Chạm vào bất kỳ quả bóng bay nào để làm nổ tung và nghe tên các bạn thú, trái cây nhé!", "Tap any floating balloon to pop it and hear cute animal & fruit names!"))}</div>`;

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <span class="k34-badge is-gold">🎈 <b id="bp-score">${score}</b></span>
          </div>
          <div class="k34-top-group">
            ${bgmHtml("data-bp-act", helpers)}
            <button class="k34-btn" data-bp-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="kc-stage is-balloon">
          ${goalBanner}
          <div class="bk-canvas-box" style="max-width:690px">
            <canvas id="bp-canvas" class="bk-canvas" style="aspect-ratio:${W}/${H}"></canvas>
          </div>
        </div>
      </div>`;

      const cv = container.querySelector("#bp-canvas");
      ctx = setupHiDpi(cv, W, H);
      cv.addEventListener("pointerdown", (e) => {
        const rect = cv.getBoundingClientRect();
        popAt(((e.clientX - rect.left) / Math.max(1, rect.width)) * W, ((e.clientY - rect.top) / Math.max(1, rect.height)) * H);
      });
    }

    container.onclick = (ev) => {
      const dBtn = ev.target.closest("[data-bp-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.bpDiff); balloons = []; pickNewTarget(); buildUI(); return; }
      const aBtn = ev.target.closest("[data-bp-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.bpAct;
      if (act === "restart") { score = 0; balloons = []; pickNewTarget(); buildUI(); }
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "kids");
    pickNewTarget();
    buildUI();
    for (let i = 0; i < 4; i++) { spawnBalloon(); balloons[i].y = H - 70 - i * 70; }
    rafId = requestAnimationFrame(loop);
  }

  // =====================================================================
  // ĐĂNG KÝ 4 TRÒ CHƠI THIẾU NHI SIÊU DỄ VÀO BỘ BÉ 3–4 TUỔI
  // =====================================================================
  G.registerGame({
    id: "kids34_shadow_match",
    subject: "nhanbiet",
    kind: "shadow-match",
    mechanic: "match",
    family: false,
    title: { vi: "Ghép Hình Bóng Đen Kỳ Diệu", en: "Magic Shadow Match" },
    tag: { vi: "Montessori · 3 chế độ · Gợi ý", en: "Montessori · Easy/Med/Hard" },
    desc: {
      vi: "Trò chơi ghép hình vào chiếc bóng nổi tiếng nhất cho bé 2–4 tuổi! Hình to rõ, đọc tên từng con vật & tự động gợi ý sáng đèn!",
      en: "Beloved Montessori shadow matching! Huge colorful pictures, voice names & gentle auto-hints!"
    },
    bg: "#FEF9C3",
    cardBg: "#FFFBEB",
    accent: "#F59E0B",
    thumb: "/app/ui/kids34_shadow_match.svg",
    cursor: "🧩"
  }, mountShadowMatch);

  G.registerGame({
    id: "kids34_odd_one_out",
    subject: "taptrung",
    kind: "odd-one-out",
    mechanic: "match",
    family: false,
    title: { vi: "Tìm Hình Khác Biệt · Tinh Mắt", en: "Find the Odd One Out" },
    tag: { vi: "1 chạm siêu dễ · 5 chủ đề", en: "1-Tap Easy · 5 Themes" },
    desc: {
      vi: "Bé tinh mắt chạm vào 1 hình khác biệt với các hình còn lại! Hình to cực nét, đọc tên vui tai, có 3 chế độ Dễ/Vừa/Khó & gợi ý!",
      en: "Simple 1-tap preschool observation classic with huge pictures, 5 themes & auto-hints!"
    },
    bg: "#FCE7F3",
    cardBg: "#FDF2F8",
    accent: "#EC4899",
    thumb: "/app/ui/kids34_odd_one_out.svg",
    cursor: "🔍"
  }, mountOddOneOut);

  G.registerGame({
    id: "kids34_fruit_catch",
    subject: "cungchoi",
    kind: "fruit-catch",
    mechanic: "arcade",
    family: false,
    title: { vi: "Hứng Trái Cây & Sao Rơi", en: "Catch Falling Fruits & Stars" },
    tag: { vi: "Bé 3–4 tuổi · Giỏ mây vui", en: "Kids Arcade · 3 Speeds" },
    desc: {
      vi: "Đưa chiếc giỏ mây cười hứng trái cây tươi ngon & ngôi sao vàng lấp lánh rơi từ trên mây! Siêu dễ chơi trên iPad & máy tính.",
      en: "Glide the smiling picnic basket to catch falling fruits and golden stars on a sunny meadow!"
    },
    bg: "#DCFCE7",
    cardBg: "#F0FDF4",
    accent: "#22C55E",
    thumb: "/app/ui/kids34_fruit_catch.svg",
    cursor: "🧺"
  }, mountFruitCatch);

  G.registerGame({
    id: "kids34_balloon_pop",
    subject: "nhanbiet",
    kind: "balloon-pop",
    mechanic: "arcade",
    family: false,
    title: { vi: "Đập Bóng Bay Học Màu & Thú", en: "Balloon Pop Party" },
    tag: { vi: "Hot nhất bé 2–4t · Tự do/Tìm thú", en: "Toddler #1 · Free & Goal" },
    desc: {
      vi: "Chạm nổ những quả bóng bay rực rỡ mang theo bạn thú & trái cây bay lên trời, vừa nổ pháo sao vừa đọc tên tiếng Việt cực vui!",
      en: "Pop glowing pastel balloons carrying cute animals & fruits with star bursts and voice names!"
    },
    bg: "#E0F2FE",
    cardBg: "#F0F9FF",
    accent: "#0EA5E9",
    thumb: "/app/ui/kids34_balloon_pop.svg",
    cursor: "🎈"
  }, mountBalloonPop);
})();
