/* =====================================================================
   KIDPlus — Bộ 4 Trò Chơi Kinh Điển Cả Nhà Cùng Chơi (Bố Mẹ & Bé!)
   1. 💎 Đổi Chỗ Ghép 3 Kim Cương (Candy / Jewel Match-3 · 8 cấp · 6 chủ đề)
   2. 🔗 Nối Hình Pikachu Cổ Điển (Onet Connect · 8 cấp · đường laser ≤2 góc)
   3. 🧱 Xếp Khối Block Blast (8×8 · xếp hình nổ hàng & cột siêu gây nghiện)
   4. 🔢 Ghép Số 2048 Thú Cưng (Tiến hóa thú từ 2 → 2048 · phím/vuốt/nút)
   Chạy 100% offline (file://), dùng chung kho 800+ hình SVG & nhạc vui KIDPlus.
   ===================================================================== */
(function () {
  "use strict";

  const G = window.KIDPLUS_KIDS34_GAMES;
  const S = window.KIDPLUS_KIDS34_SHARED;
  if (!G || !S) return;

  const TILE_COLORS = ["#EF4444", "#F59E0B", "#22C55E", "#0EA5E9", "#A855F7", "#EC4899"];

  function fgBgmHtml(attr, helpers) {
    const on = S.isGameBgmOn ? S.isGameBgmOn() : true;
    const nm = S.currentBgmName ? S.currentBgmName() : "Nhạc nền";
    return `<button class="k34-btn aa-bgm-btn${on ? " is-on" : ""}" ${attr}="bgm-toggle" title="${helpers.esc(helpers.t("Bật / tắt nhạc nền", "Toggle BGM"))}">${on ? "🔊" : "🔇"}</button>
      <button class="k34-btn aa-bgm-track" ${attr}="bgm-next" title="${helpers.esc(helpers.t("Đổi bản nhạc nền", "Next BGM track"))}">🎵 ${helpers.esc(nm)}</button>`;
  }

  function getThemedPool(themeId) {
    const rb = S.getRichBank();
    if (themeId === "flowers") return rb.flowers && rb.flowers.length >= 6 ? rb.flowers : S.FLOWERS_BANK;
    if (themeId === "fruits") return [...(rb.fruits || []), ...(rb.vegetables || [])];
    if (themeId === "foods") return rb.foods && rb.foods.length >= 6 ? rb.foods : rb.fruits;
    if (themeId === "vehicles") return rb.vehicles && rb.vehicles.length >= 6 ? rb.vehicles : S.BANK.vehicles;
    if (themeId === "ocean") return [...(rb.ocean || []), ...(rb.dinos || [])];
    if (themeId === "mixed") return rb.mixed && rb.mixed.length >= 12 ? rb.mixed : rb.animals;
    return rb.animals && rb.animals.length >= 6 ? rb.animals : S.BANK.animals;
  }

  // =====================================================================
  // GAME A: 💎 ĐỔI CHỖ GHÉP 3 KIM CƯƠNG (CANDY CRUSH / MATCH-3 · 8 CẤP)
  // =====================================================================
  const M3_LEVELS = [
    { level: 1, vi: "Cấp 1 · Khởi động (5×5)",   en: "Lv.1 · Warm Up",    size: 5, types: 4, target: 25 },
    { level: 2, vi: "Cấp 2 · Vườn hoa (5×5)",    en: "Lv.2 · Garden",     size: 5, types: 5, target: 35 },
    { level: 3, vi: "Cấp 3 · Nổ chuỗi (6×6)",    en: "Lv.3 · Cascade",    size: 6, types: 5, target: 48 },
    { level: 4, vi: "Cấp 4 · Tia sét (6×6)",     en: "Lv.4 · Lightning",  size: 6, types: 5, target: 64 },
    { level: 5, vi: "Cấp 5 · Siêu sắc màu (6×6)",en: "Lv.5 · Rainbow",    size: 6, types: 6, target: 80 },
    { level: 6, vi: "Cấp 6 · Đấu trường (7×7)",  en: "Lv.6 · Arena",      size: 7, types: 5, target: 98 },
    { level: 7, vi: "Cấp 7 · Bão combo (7×7)",   en: "Lv.7 · Combo Storm",size: 7, types: 6, target: 120 },
    { level: 8, vi: "Cấp 8 · Cao thủ Match-3!",  en: "Lv.8 · Master!",    size: 7, types: 6, target: 150 }
  ];

  // 6 Viên Kim Cương 3D Cắt Giác Sắc Nét Hoàng Gia (Ruby, Sapphire, Emerald, Topaz, Amethyst, Rose Crystal)
  const ROYAL_GEMS = [
    {
      name: "Ruby Đỏ",
      svg: `<svg viewBox="0 0 80 80" class="m3-gem-svg"><defs><radialGradient id="gR" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="#FECACA"/><stop offset="40%" stop-color="#EF4444"/><stop offset="100%" stop-color="#991B1B"/></radialGradient></defs><path d="M40 72 C14 54 8 36 12 22 C16 10 30 10 40 22 C50 10 64 10 68 22 C72 36 66 54 40 72 Z" fill="url(#gR)" stroke="#FEE2E2" stroke-width="2.5"/><path d="M40 26 L56 26 L60 38 L40 60 L20 38 L24 26 Z" fill="rgba(255,255,255,0.22)"/><circle cx="27" cy="24" r="5" fill="#FFFFFF" opacity="0.88"/></svg>`
    },
    {
      name: "Kim Cương Xanh",
      svg: `<svg viewBox="0 0 80 80" class="m3-gem-svg"><defs><linearGradient id="gB" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E0F2FE"/><stop offset="40%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient></defs><polygon points="22,12 58,12 72,30 40,72 8,30" fill="url(#gB)" stroke="#E0F2FE" stroke-width="2.5"/><polygon points="22,12 58,12 52,30 28,30" fill="rgba(255,255,255,0.42)"/><polygon points="28,30 52,30 40,72" fill="rgba(255,255,255,0.18)"/><circle cx="30" cy="21" r="4.5" fill="#FFFFFF" opacity="0.92"/></svg>`
    },
    {
      name: "Ngọc Lục Bảo",
      svg: `<svg viewBox="0 0 80 80" class="m3-gem-svg"><defs><linearGradient id="gG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#D1FAE5"/><stop offset="42%" stop-color="#10B981"/><stop offset="100%" stop-color="#065F46"/></linearGradient></defs><polygon points="24,10 56,10 70,24 70,56 56,70 24,70 10,56 10,24" fill="url(#gG)" stroke="#D1FAE5" stroke-width="2.5"/><polygon points="28,20 52,20 60,28 60,52 52,60 28,60 20,52 20,28" fill="rgba(255,255,255,0.24)"/><circle cx="26" cy="24" r="4.5" fill="#FFFFFF" opacity="0.9"/></svg>`
    },
    {
      name: "Topaz Vàng",
      svg: `<svg viewBox="0 0 80 80" class="m3-gem-svg"><defs><radialGradient id="gY" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#FEF9C3"/><stop offset="45%" stop-color="#FACC15"/><stop offset="100%" stop-color="#B45309"/></radialGradient></defs><polygon points="40,6 68,40 40,74 12,40" fill="url(#gY)" stroke="#FEF9C3" stroke-width="2.5"/><polygon points="40,18 56,40 40,62 24,40" fill="rgba(255,255,255,0.28)"/><circle cx="33" cy="30" r="4.5" fill="#FFFFFF" opacity="0.92"/></svg>`
    },
    {
      name: "Thạch Anh Tím",
      svg: `<svg viewBox="0 0 80 80" class="m3-gem-svg"><defs><linearGradient id="gP" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#F3E8FF"/><stop offset="45%" stop-color="#A855F7"/><stop offset="100%" stop-color="#581C87"/></linearGradient></defs><polygon points="40,8 68,24 68,56 40,72 12,56 12,24" fill="url(#gP)" stroke="#F3E8FF" stroke-width="2.5"/><polygon points="40,18 58,29 58,51 40,62 22,51 22,29" fill="rgba(255,255,255,0.24)"/><circle cx="29" cy="27" r="4.5" fill="#FFFFFF" opacity="0.9"/></svg>`
    },
    {
      name: "Pha Lê Hồng",
      svg: `<svg viewBox="0 0 80 80" class="m3-gem-svg"><defs><radialGradient id="gK" cx="38%" cy="30%" r="68%"><stop offset="0%" stop-color="#FCE7F3"/><stop offset="48%" stop-color="#EC4899"/><stop offset="100%" stop-color="#9D174D"/></radialGradient></defs><polygon points="40,8 50,28 72,30 56,46 60,68 40,58 20,68 24,46 8,30 30,28" fill="url(#gK)" stroke="#FCE7F3" stroke-width="2.5"/><circle cx="34" cy="30" r="4.5" fill="#FFFFFF" opacity="0.92"/></svg>`
    }
  ];
  const M3_SCENES = [
    { id: "palace", label: "👑 Cung Điện Hoàng Gia" },
    { id: "crystal", label: "🌌 Hang Pha Lê Đêm" },
    { id: "candy", label: "🍭 Vương Quốc Kẹo" }
  ];

  function mountMatch3Swap(container, helpers) {
    S.cleanup();
    let lvlIdx = 0;
    let themeId = "gems";
    let sceneId = "palace";
    let grid = [];        // grid[r][c] = { type, power: "" | "bolt" | "bomb", popping: false }
    let paletteItems = [];
    let selected = null;  // { r, c }
    let hintPair = [];
    let score = 0;
    let combo = 0;
    let locked = false;
    let won = false;
    let cheerMsg = "";
    let timers = [];

    const cfg = () => M3_LEVELS[Math.max(0, Math.min(lvlIdx, M3_LEVELS.length - 1))];
    const pushTimer = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
    const clearAllTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function pickPalette() {
      if (themeId === "gems") {
        paletteItems = ROYAL_GEMS.map((g, i) => ({ id: "gem_" + i, vi: g.name, en: g.name, gemSvg: g.svg }));
        return;
      }
      const pool = S.shuffle(getThemedPool(themeId));
      paletteItems = pool.slice(0, 6);
    }

    function createCell(type, power) {
      return { type, power: power || "", popping: false, fresh: false };
    }

    function findMatchGroups(b, sz) {
      const matched = new Set();
      const specials = []; // { r, c, type, power }
      // Ngang
      for (let r = 0; r < sz; r++) {
        let c = 0;
        while (c < sz) {
          const cell = b[r][c];
          if (!cell) { c++; continue; }
          let end = c + 1;
          while (end < sz && b[r][end] && b[r][end].type === cell.type) end++;
          const len = end - c;
          if (len >= 3) {
            for (let k = c; k < end; k++) matched.add(`${r},${k}`);
            if (len === 4) specials.push({ r, c: c + 1, type: cell.type, power: "bolt" });
            else if (len >= 5) specials.push({ r, c: c + 2, type: cell.type, power: "bomb" });
          }
          c = end;
        }
      }
      // Dọc
      for (let c = 0; c < sz; c++) {
        let r = 0;
        while (r < sz) {
          const cell = b[r][c];
          if (!cell) { r++; continue; }
          let end = r + 1;
          while (end < sz && b[end][c] && b[end][c].type === cell.type) end++;
          const len = end - r;
          if (len >= 3) {
            for (let k = r; k < end; k++) matched.add(`${k},${c}`);
            if (len === 4) specials.push({ r: r + 1, c, type: cell.type, power: "bolt" });
            else if (len >= 5) specials.push({ r: r + 2, c, type: cell.type, power: "bomb" });
          }
          r = end;
        }
      }
      return { matched, specials };
    }

    function findValidMove() {
      const sz = cfg().size;
      const dirs = [[0, 1], [1, 0]];
      for (let r = 0; r < sz; r++) {
        for (let c = 0; c < sz; c++) {
          for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= sz || nc >= sz) continue;
            const tmp = grid[r][c]; grid[r][c] = grid[nr][nc]; grid[nr][nc] = tmp;
            const res = findMatchGroups(grid, sz).matched.size > 0;
            grid[nr][nc] = grid[r][c]; grid[r][c] = tmp;
            if (res) return [[r, c], [nr, nc]];
          }
        }
      }
      return null;
    }

    function buildBoard(keepPalette) {
      clearAllTimers();
      if (!keepPalette || !paletteItems.length) pickPalette();
      const c = cfg();
      const sz = c.size;
      grid = Array.from({ length: sz }, () => new Array(sz).fill(null));
      for (let r = 0; r < sz; r++) {
        for (let cc = 0; cc < sz; cc++) {
          let t = Math.floor(Math.random() * c.types);
          // Tránh tạo sẵn bộ 3 ngay lúc mới mở bàn
          for (let tries = 0; tries < 10; tries++) {
            const badH = cc >= 2 && grid[r][cc - 1].type === t && grid[r][cc - 2].type === t;
            const badV = r >= 2 && grid[r - 1][cc].type === t && grid[r - 2][cc].type === t;
            if (!badH && !badV) break;
            t = (t + 1) % c.types;
          }
          grid[r][cc] = createCell(t);
        }
      }
      if (!findValidMove()) {
        // Đảm bảo luôn có ít nhất 1 nước đi hợp lệ
        grid[0][0].type = 0; grid[0][1].type = 0; grid[1][2].type = 0;
      }
      selected = null;
      hintPair = [];
      score = 0;
      combo = 0;
      locked = false;
      won = false;
      cheerMsg = "";
      draw();
    }

    function shuffleBoard() {
      const sz = cfg().size;
      const flat = [];
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) if (grid[r][c]) flat.push(grid[r][c]);
      const sh = S.shuffle(flat);
      let idx = 0;
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) grid[r][c] = sh[idx++];
      if (!findValidMove()) { grid[0][0].type = 0; grid[0][1].type = 0; grid[1][2].type = 0; }
      helpers.playUrl(S.SFX("cards"), true);
      hintPair = [];
      draw();
    }

    function resolveCascades() {
      const sz = cfg().size;
      const { matched, specials } = findMatchGroups(grid, sz);
      if (!matched.size) {
        locked = false;
        combo = 0;
        if (!won && !findValidMove()) {
          cheerMsg = helpers.t("🔀 Tự đảo bàn cho bé!", "🔀 Auto Shuffling!");
          draw();
          pushTimer(shuffleBoard, 550);
          return;
        }
        draw();
        return;
      }

      // Kích hoạt sức mạnh ⚡ Tia Sét & 💣 Bom 3x3 nếu nằm trong cụm nổ!
      const expanded = new Set(matched);
      let hitPower = false;
      matched.forEach((k) => {
        const [r, c] = k.split(",").map(Number);
        const cell = grid[r][c];
        if (!cell) return;
        if (cell.power === "bolt") {
          hitPower = true;
          for (let i = 0; i < sz; i++) { expanded.add(`${r},${i}`); expanded.add(`${i},${c}`); }
        } else if (cell.power === "bomb") {
          hitPower = true;
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < sz && nc >= 0 && nc < sz) expanded.add(`${nr},${nc}`);
          }
        }
      });

      combo += 1;
      const pts = expanded.size * (combo >= 3 ? 3 : (combo === 2 ? 2 : 1));
      score += pts;
      expanded.forEach((k) => {
        const [r, c] = k.split(",").map(Number);
        if (grid[r][c]) grid[r][c].popping = true;
      });
      cheerMsg = hitPower
        ? helpers.t(`💥 SIÊU NỔ SỨC MẠNH! +${pts}`, `💥 SUPER BLAST! +${pts}`)
        : (combo >= 2 ? helpers.t(`🔥 COMBO x${combo}! +${pts}`, `🔥 COMBO x${combo}! +${pts}`) : helpers.t(`✨ Tuyệt vời! +${pts}`, `✨ Nice! +${pts}`));

      helpers.playUrl(S.SFX(hitPower ? "boom" : (combo >= 2 ? "star2" : "star1")), true);
      draw();

      pushTimer(() => {
        // Xóa ô nổ & đặt ô sức mạnh mới (nếu ghép 4 hoặc 5)
        expanded.forEach((k) => {
          const [r, c] = k.split(",").map(Number);
          grid[r][c] = null;
        });
        specials.forEach((sp) => {
          grid[sp.r][sp.c] = createCell(sp.type, sp.power);
        });
        // Rơi trọng lực từ trên xuống + sinh ô mới
        const typeCnt = cfg().types;
        for (let c = 0; c < sz; c++) {
          let writeR = sz - 1;
          for (let r = sz - 1; r >= 0; r--) {
            if (grid[r][c]) {
              grid[writeR][c] = grid[r][c];
              if (writeR !== r) grid[r][c] = null;
              writeR -= 1;
            }
          }
          for (let r = writeR; r >= 0; r--) {
            const nc = createCell(Math.floor(Math.random() * typeCnt));
            nc.fresh = true;
            grid[r][c] = nc;
          }
        }

        if (!won && score >= cfg().target) {
          won = true;
          locked = false;
          S.markLevelDone(helpers.activeId, "kids34_match3_swap", cfg().level);
          helpers.onPackProgress("kids34_match3_swap", S.doneLevelCount(helpers.activeId, "kids34_match3_swap"), M3_LEVELS.length);
          helpers.playUrl(S.SFX("hooray"), true);
          S.speakGuideNow(helpers, helpers.t(`Hoan hô! Hoàn thành xuất sắc cấp ${cfg().level} rồi!`, `Awesome! Level ${cfg().level} cleared!`), "");
          draw();
          return;
        }
        draw();
        pushTimer(resolveCascades, 260);
      }, 280);
    }

    function trySwap(r1, c1, r2, c2) {
      if (locked || won) return;
      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
      selected = null;
      hintPair = [];
      const tmp = grid[r1][c1];
      grid[r1][c1] = grid[r2][c2];
      grid[r2][c2] = tmp;

      const sz = cfg().size;
      const hasMatch = findMatchGroups(grid, sz).matched.size > 0;
      if (!hasMatch) {
        // Đổi không tạo bộ 3 -> rung nhẹ rồi hoàn lại
        helpers.playUrl(S.SFX("answer_wrong"), true);
        locked = true;
        draw();
        pushTimer(() => {
          const back = grid[r1][c1];
          grid[r1][c1] = grid[r2][c2];
          grid[r2][c2] = back;
          locked = false;
          draw();
        }, 220);
        return;
      }
      locked = true;
      combo = 0;
      helpers.playUrl(S.SFX("tap"), true);
      resolveCascades();
    }

    function draw() {
      const { t, esc, assetUrl, activeId } = helpers;
      const c = cfg();
      const sz = c.size;
      const pct = Math.min(100, Math.round((score / Math.max(1, c.target)) * 100));

      const lvlBtns = M3_LEVELS.map((lv, i) => {
        const done = S.isLevelDone(activeId, "kids34_match3_swap", lv.level);
        return `<button class="tm-lvl-btn${i === lvlIdx ? " is-active" : ""}${done ? " is-done" : ""}" data-m3-lvl="${i}">${lv.level}</button>`;
      }).join("");

      const themes = [
        ["gems", "💎 Kim Cương"], ["fruits", "🍉 Quả"], ["foods", "🧁 Bánh"],
        ["animals", "🐾 Thú"], ["flowers", "🌸 Hoa"], ["ocean", "🐬 Biển"]
      ].map(([k, lbl]) => `<button class="fg-theme-pill${themeId === k ? " is-active" : ""}" data-m3-theme="${k}">${lbl}</button>`).join("");
      const scenes = M3_SCENES.map((sc) => `<button class="fg-theme-pill${sceneId === sc.id ? " is-active" : ""}" data-m3-scene="${sc.id}">${sc.label}</button>`).join("");

      const hintSet = new Set(hintPair.map(([r, cc]) => `${r},${cc}`));
      let cellsHtml = "";
      for (let r = 0; r < sz; r++) {
        for (let cc = 0; cc < sz; cc++) {
          const cell = grid[r][cc];
          const it = cell ? (paletteItems[cell.type] || paletteItems[0]) : null;
          const col = cell ? TILE_COLORS[cell.type % TILE_COLORS.length] : "#CBD5E1";
          const isSel = selected && selected.r === r && selected.c === cc;
          const isHint = hintSet.has(`${r},${cc}`);
          const cls = [
            "m3-tile",
            themeId === "gems" ? "is-gem-tile" : "",
            isSel ? "is-selected" : "",
            isHint ? "is-hint" : "",
            cell && cell.popping ? "is-pop" : "",
            cell && cell.fresh ? "is-fresh" : "",
            cell && cell.power ? ("is-power-" + cell.power) : ""
          ].filter(Boolean).join(" ");
          cellsHtml += `<button class="${cls}" style="--tc:${col}" data-m3-r="${r}" data-m3-c="${cc}">
            ${it ? (it.gemSvg ? it.gemSvg : `<img src="${assetUrl(it.img)}" alt="">`) : ""}
            ${cell && cell.power === "bolt" ? `<span class="m3-pwr-badge">⚡</span>` : ""}
            ${cell && cell.power === "bomb" ? `<span class="m3-pwr-badge">💣</span>` : ""}
          </button>`;
        }
      }

      const hasNext = lvlIdx < M3_LEVELS.length - 1;
      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>💎 ${esc(t("Tuyệt đỉnh! Vượt qua " + c.vi + "!", "Awesome! Level Cleared!"))}</h2>
        <p>${esc(t("Điểm đạt được: ", "Score: "))}${score} ⭐</p>
        <div class="k34-top-group">
          <button class="k34-btn" data-m3-act="restart">🔄 ${esc(t("Chơi lại", "Replay"))}</button>
          ${hasNext ? `<button class="k34-btn is-primary" data-m3-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">💎 ${esc(t(c.vi, c.en))}</span>
            <span class="k34-badge is-gold">⭐ ${score}/${c.target}</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-m3-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            <button class="k34-btn" data-m3-act="shuffle">🔀 ${esc(t("Đảo bàn", "Shuffle"))}</button>
            ${fgBgmHtml("data-m3-act", helpers)}
            <button class="k34-btn" data-m3-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-match3 is-v15-3d m3-scene-${sceneId}" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_match3_palace_v15.jpg")}')">
          <div class="fg-subbar">
            <div class="fg-theme-row">${themes}</div>
            <div class="fg-theme-row">${scenes}</div>
            <div class="fg-goal-bar"><span>${esc(t("Mục tiêu:", "Goal:"))} ${pct}%</span><div><i style="width:${pct}%"></i></div></div>
          </div>
          ${cheerMsg ? `<div class="fg-cheer-pill">${esc(cheerMsg)}</div>` : ""}
          <div class="m3-board" id="m3-board" style="--m3-sz:${sz}">${cellsHtml}</div>
          <p class="fg-foot-tip">✨ ${esc(t("Chạm hoặc vuốt đổi chỗ 2 hình cạnh nhau tạo hàng 3, 4 (⚡ Tia Sét) hoặc 5 (💣 Bom)!", "Tap or swipe 2 adjacent tiles to match 3, 4 (⚡ Zap) or 5 (💣 Bomb)!"))}</p>
          ${overlay}
        </div>
      </div>`;

      // Hỗ trợ vuốt (swipe) siêu mượt trên cả máy tính, iPad & điện thoại!
      const board = container.querySelector("#m3-board");
      if (board) {
        let dragStart = null;
        board.onpointerdown = (ev) => {
          const btn = ev.target.closest("[data-m3-r]");
          if (!btn || locked || won) return;
          dragStart = { r: Number(btn.dataset.m3R), c: Number(btn.dataset.m3C), x: ev.clientX, y: ev.clientY };
        };
        board.onpointermove = (ev) => {
          if (!dragStart || locked || won) return;
          const dx = ev.clientX - dragStart.x;
          const dy = ev.clientY - dragStart.y;
          if (Math.hypot(dx, dy) < 26) return;
          const dr = Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? 1 : -1) : 0;
          const dc = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : -1) : 0;
          const nr = dragStart.r + dr, nc = dragStart.c + dc;
          const from = dragStart;
          dragStart = null;
          if (nr >= 0 && nr < sz && nc >= 0 && nc < sz) trySwap(from.r, from.c, nr, nc);
        };
        board.onpointerup = () => { dragStart = null; };
        board.onpointercancel = () => { dragStart = null; };
      }

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = pct + "%";
    }

    container.onclick = (ev) => {
      const tile = ev.target.closest("[data-m3-r]");
      if (tile && !locked && !won) {
        const r = Number(tile.dataset.m3R), c = Number(tile.dataset.m3C);
        if (!selected) {
          selected = { r, c };
          helpers.playUrl(S.SFX("tap"), true);
          draw();
        } else if (selected.r === r && selected.c === c) {
          selected = null;
          draw();
        } else if (Math.abs(selected.r - r) + Math.abs(selected.c - c) === 1) {
          trySwap(selected.r, selected.c, r, c);
        } else {
          selected = { r, c };
          helpers.playUrl(S.SFX("tap"), true);
          draw();
        }
        return;
      }
      const lv = ev.target.closest("[data-m3-lvl]");
      if (lv) { lvlIdx = Number(lv.dataset.m3Lvl) || 0; buildBoard(true); return; }
      const scBtn = ev.target.closest("[data-m3-scene]");
      if (scBtn) { sceneId = scBtn.dataset.m3Scene; draw(); return; }
      const th = ev.target.closest("[data-m3-theme]");
      if (th) { themeId = th.dataset.m3Theme; buildBoard(false); return; }
      const act = ev.target.closest("[data-m3-act]");
      if (!act) return;
      const a = act.dataset.m3Act;
      if (a === "bgm-next") { S.nextGameBgm(helpers); draw(); return; }
      if (a === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); return; }
      if (a === "hint") {
        const mv = findValidMove();
        if (mv) { hintPair = mv; helpers.playUrl(S.SFX("hint"), true); draw(); }
      } else if (a === "shuffle") shuffleBoard();
      else if (a === "restart") buildBoard(false);
      else if (a === "next-lvl") { lvlIdx = Math.min(M3_LEVELS.length - 1, lvlIdx + 1); buildBoard(false); }
    };

    S.setCleanup(() => { clearAllTimers(); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    buildBoard(false);
    S.speakGuideNow(helpers, helpers.t("Chào mừng đến với Ghép 3 Kim Cương! Chạm hoặc vuốt đổi chỗ 2 hình cạnh nhau để tạo hàng 3 giống nhau nhé!", "Swap two neighboring pictures to match 3 in a row!"), "m3_start");
  }

  // =====================================================================
  // GAME B: 🔗 NỐI HÌNH PIKACHU CỔ ĐIỂN (ONET CONNECT · 8 CẤP · ≤2 GÓC)
  // =====================================================================
  const ONET_LEVELS = [
    { level: 1, vi: "Cấp 1 · Khởi động (4×4)",    en: "Lv.1 · Easy 4×4",   rows: 4, cols: 4,  gravity: "none" },
    { level: 2, vi: "Cấp 2 · Vui nhộn (4×5)",     en: "Lv.2 · Fun 4×5",    rows: 4, cols: 5,  gravity: "none" },
    { level: 3, vi: "Cấp 3 · Tinh mắt (4×6)",     en: "Lv.3 · Sharp 4×6",  rows: 4, cols: 6,  gravity: "none" },
    { level: 4, vi: "Cấp 4 · Phản xạ (5×6)",      en: "Lv.4 · Quick 5×6",  rows: 5, cols: 6,  gravity: "none" },
    { level: 5, vi: "Cấp 5 · Rơi xuống (6×6)",    en: "Lv.5 · Drop 6×6",   rows: 6, cols: 6,  gravity: "down" },
    { level: 6, vi: "Cấp 6 · Dồn trái (6×8)",     en: "Lv.6 · Left 6×8",   rows: 6, cols: 8,  gravity: "left" },
    { level: 7, vi: "Cấp 7 · Hỗn hợp (6×9)",      en: "Lv.7 · Mix 6×9",    rows: 6, cols: 9,  gravity: "down" },
    { level: 8, vi: "Cấp 8 · Cao thủ Pikachu!",   en: "Lv.8 · Master 6×10",rows: 6, cols: 10, gravity: "left" }
  ];

  function mountOnetConnect(container, helpers) {
    S.cleanup();
    let lvlIdx = 0;
    let themeId = "mixed";
    let board = [];      // kích thước (rows+2) x (cols+2) có viền trống quanh bàn!
    let rows = 4, cols = 4;
    let selected = null; // { r, c }
    let hintPair = [];
    let activePath = null; // [{ r, c }, ...]
    let totalPairs = 8;
    let matchedPairs = 0;
    let elapsedSec = 0;
    let combo = 0;
    let lastMatchAt = 0;
    let won = false;
    let locked = false;
    let secIv = 0;
    let pathTimer = 0;

    const cfg = () => ONET_LEVELS[Math.max(0, Math.min(lvlIdx, ONET_LEVELS.length - 1))];

    // Thuật toán BFS nối hình cổ điển chuẩn xác (tối đa 2 lần rẽ / 3 đoạn thẳng)
    function findConnectPath(r1, c1, r2, c2) {
      if (r1 === r2 && c1 === c2) return null;
      const a = board[r1] && board[r1][c1];
      const b = board[r2] && board[r2][c2];
      if (!a || !b || a.id !== b.id) return null;

      const H = rows + 2, W = cols + 2;
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      const best = Array.from({ length: H }, () => Array.from({ length: W }, () => [9, 9, 9, 9]));
      const q = [];

      for (let d = 0; d < 4; d++) {
        const nr = r1 + dirs[d][0], nc = c1 + dirs[d][1];
        if (nr < 0 || nr >= H || nc < 0 || nc >= W) continue;
        if (nr === r2 && nc === c2) return [{ r: r1, c: c1 }, { r: r2, c: c2 }];
        if (board[nr][nc] === null) {
          best[nr][nc][d] = 0;
          q.push({ r: nr, c: nc, d, turns: 0, path: [{ r: r1, c: c1 }, { r: nr, c: nc }] });
        }
      }

      while (q.length) {
        const cur = q.shift();
        for (let d = 0; d < 4; d++) {
          const nt = cur.turns + (d === cur.d ? 0 : 1);
          if (nt > 2) continue;
          const nr = cur.r + dirs[d][0], nc = cur.c + dirs[d][1];
          if (nr < 0 || nr >= H || nc < 0 || nc >= W) continue;
          if (nr === r2 && nc === c2) return cur.path.concat({ r: r2, c: c2 });
          if (board[nr][nc] !== null) continue;
          if (nt < best[nr][nc][d]) {
            best[nr][nc][d] = nt;
            q.push({ r: nr, c: nc, d, turns: nt, path: cur.path.concat({ r: nr, c: nc }) });
          }
        }
      }
      return null;
    }

    function findAnyValidPair() {
      const cells = [];
      for (let r = 1; r <= rows; r++) for (let c = 1; c <= cols; c++) if (board[r][c]) cells.push({ r, c, id: board[r][c].id });
      for (let i = 0; i < cells.length; i++) {
        for (let j = i + 1; j < cells.length; j++) {
          if (cells[i].id !== cells[j].id) continue;
          const p = findConnectPath(cells[i].r, cells[i].c, cells[j].r, cells[j].c);
          if (p) return [cells[i], cells[j]];
        }
      }
      return null;
    }

    function applyGravity(mode) {
      if (mode === "down") {
        for (let c = 1; c <= cols; c++) {
          const colItems = [];
          for (let r = rows; r >= 1; r--) if (board[r][c]) colItems.push(board[r][c]);
          for (let r = rows; r >= 1; r--) board[r][c] = colItems[rows - r] || null;
        }
      } else if (mode === "left") {
        for (let r = 1; r <= rows; r++) {
          const rowItems = [];
          for (let c = 1; c <= cols; c++) if (board[r][c]) rowItems.push(board[r][c]);
          for (let c = 1; c <= cols; c++) board[r][c] = rowItems[c - 1] || null;
        }
      }
    }

    function shuffleRemaining() {
      const spots = [];
      const items = [];
      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          if (board[r][c]) { spots.push([r, c]); items.push(board[r][c]); }
        }
      }
      const sh = S.shuffle(items);
      spots.forEach(([r, c], i) => { board[r][c] = sh[i]; });
      hintPair = [];
      selected = null;
      helpers.playUrl(S.SFX("cards"), true);
      draw();
    }

    function buildLevel() {
      clearInterval(secIv);
      clearTimeout(pathTimer);
      const c = cfg();
      rows = c.rows;
      cols = c.cols;
      totalPairs = Math.floor((rows * cols) / 2);
      matchedPairs = 0;
      elapsedSec = 0;
      combo = 0;
      won = false;
      locked = false;
      selected = null;
      hintPair = [];
      activePath = null;

      const pool = S.shuffle(getThemedPool(themeId));
      const distinct = Math.min(pool.length, Math.max(6, Math.min(18, Math.ceil(totalPairs * 0.72))));
      const bag = [];
      for (let i = 0; i < totalPairs; i++) {
        const it = pool[i % distinct];
        bag.push(it, it);
      }
      const sh = S.shuffle(bag);
      board = Array.from({ length: rows + 2 }, () => new Array(cols + 2).fill(null));
      let idx = 0;
      for (let r = 1; r <= rows; r++) {
        for (let cc = 1; cc <= cols; cc++) board[r][cc] = sh[idx++] || null;
      }
      if (!findAnyValidPair()) shuffleRemaining();

      secIv = setInterval(() => {
        if (won) return;
        elapsedSec += 1;
        const tmEl = container.querySelector("#on-timer");
        if (tmEl) tmEl.textContent = `⏱️ ${elapsedSec}s`;
      }, 1000);
      draw();
    }

    function onPickCell(r, c) {
      if (locked || won || !board[r] || !board[r][c]) return;
      hintPair = [];
      if (!selected) {
        selected = { r, c };
        helpers.playUrl(S.SFX("tap"), true);
        S.speakItem(helpers, board[r][c]);
        draw();
        return;
      }
      if (selected.r === r && selected.c === c) {
        selected = null;
        draw();
        return;
      }
      const path = findConnectPath(selected.r, selected.c, r, c);
      if (path) {
        const sr = selected.r, sc = selected.c;
        const matchedObj = board[r][c];
        selected = null;
        activePath = path;
        locked = true;
        const now = Date.now();
        combo = (now - lastMatchAt < 3500) ? (combo + 1) : 1;
        lastMatchAt = now;
        helpers.playUrl(S.SFX(combo >= 3 ? "star2" : "star1"), true);
        S.speakItem(helpers, matchedObj);
        draw();

        pathTimer = setTimeout(() => {
          board[sr][sc] = null;
          board[r][c] = null;
          activePath = null;
          matchedPairs += 1;
          applyGravity(cfg().gravity);
          locked = false;

          if (matchedPairs >= totalPairs) {
            won = true;
            clearInterval(secIv);
            S.markLevelDone(helpers.activeId, "kids34_onet_connect", cfg().level);
            helpers.onPackProgress("kids34_onet_connect", S.doneLevelCount(helpers.activeId, "kids34_onet_connect"), ONET_LEVELS.length);
            helpers.playUrl(S.SFX("hooray"), true);
            S.speakGuideNow(helpers, helpers.t(`Tuyệt vời! Bé và cả nhà nối sạch hết bàn cấp ${cfg().level} trong ${elapsedSec} giây!`, `Awesome! Cleared in ${elapsedSec} seconds!`), "");
          } else if (!findAnyValidPair()) {
            shuffleRemaining();
            return;
          }
          draw();
        }, 260);
      } else {
        // Không nối được -> đổi sang chọn ô mới nhẹ nhàng
        helpers.playUrl(S.SFX("tap"), true);
        selected = { r, c };
        S.speakItem(helpers, board[r][c]);
        draw();
      }
    }

    function draw() {
      const { t, esc, assetUrl, activeId } = helpers;
      const c = cfg();
      const lvlBtns = ONET_LEVELS.map((lv, i) => {
        const done = S.isLevelDone(activeId, "kids34_onet_connect", lv.level);
        return `<button class="tm-lvl-btn${i === lvlIdx ? " is-active" : ""}${done ? " is-done" : ""}" data-on-lvl="${i}">${lv.level}</button>`;
      }).join("");

      const themes = [
        ["mixed", "🌟 Hỗn hợp"], ["animals", "🐾 Thú"], ["flowers", "🌸 Hoa"],
        ["fruits", "🍎 Quả"], ["foods", "🧁 Bánh"], ["vehicles", "🚗 Xe"]
      ].map(([k, lbl]) => `<button class="fg-theme-pill${themeId === k ? " is-active" : ""}" data-on-theme="${k}">${lbl}</button>`).join("");

      const hintSet = new Set(hintPair.map((p) => `${p.r},${p.c}`));
      let gridHtml = "";
      for (let r = 1; r <= rows; r++) {
        for (let cc = 1; cc <= cols; cc++) {
          const item = board[r][cc];
          if (!item) {
            gridHtml += `<div class="on-empty"></div>`;
          } else {
            const isSel = selected && selected.r === r && selected.c === cc;
            const isHint = hintSet.has(`${r},${cc}`);
            gridHtml += `<button class="on-tile${isSel ? " is-selected" : ""}${isHint ? " is-hint" : ""}" data-on-r="${r}" data-on-c="${cc}" title="${esc(t(item.vi, item.en))}">
              <img src="${assetUrl(item.img)}" alt="">
            </button>`;
          }
        }
      }

      // Vẽ tia laser nối 2 ô (hỗ trợ đi vòng cả viền ngoài!)
      let pathSvg = "";
      if (activePath && activePath.length >= 2) {
        const vbW = (cols + 2) * 100;
        const vbH = (rows + 2) * 100;
        const ptsStr = activePath.map((pt) => `${pt.c * 100 + 50},${pt.r * 100 + 50}`).join(" ");
        pathSvg = `<svg class="on-path-svg" viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="none">
          <polyline points="${ptsStr}" fill="none" stroke="#F59E0B" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
          <polyline points="${ptsStr}" fill="none" stroke="#FEF08A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      }

      const hasNext = lvlIdx < ONET_LEVELS.length - 1;
      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🔗 ${esc(t("Siêu đỉnh! Hoàn thành " + c.vi + "!", "Bravo! Board Cleared!"))}</h2>
        <p>⏱️ ${elapsedSec}s · ${totalPairs} ${esc(t("cặp nối chuẩn xác!", "pairs connected!"))}</p>
        <div class="k34-top-group">
          <button class="k34-btn" data-on-act="restart">🔄 ${esc(t("Chơi lại", "Replay"))}</button>
          ${hasNext ? `<button class="k34-btn is-primary" data-on-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🔗 ${esc(t(c.vi, c.en))}</span>
            <span class="k34-badge is-gold">⭐ ${matchedPairs}/${totalPairs}</span>
            <span class="k34-badge" id="on-timer">⏱️ ${elapsedSec}s</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-on-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            <button class="k34-btn" data-on-act="shuffle">🔀 ${esc(t("Đổi chỗ", "Shuffle"))}</button>
            ${fgBgmHtml("data-on-act", helpers)}
            <button class="k34-btn" data-on-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-onet is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_snake_forest_v15.jpg")}')">
          <div class="fg-subbar">
            <div class="fg-theme-row">${themes}</div>
            ${combo >= 2 ? `<span class="pr-combo-pill">🔥 Combo x${combo}</span>` : ""}
          </div>
          <div class="on-board-outer" style="--on-cols:${cols};--on-rows:${rows}">
            <div class="on-grid">${gridHtml}</div>
            ${pathSvg}
          </div>
          <p class="fg-foot-tip">⚡ ${esc(t("Nối 2 hình giống nhau bằng đường đi không quá 2 lần rẽ (giống game Pikachu huyền thoại)!", "Connect 2 identical tiles with a path of at most 2 turns!"))}</p>
          ${overlay}
        </div>
      </div>`;

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((matchedPairs / Math.max(1, totalPairs)) * 100)) + "%";
    }

    container.onclick = (ev) => {
      const tile = ev.target.closest("[data-on-r]");
      if (tile) { onPickCell(Number(tile.dataset.onR), Number(tile.dataset.onC)); return; }
      const lv = ev.target.closest("[data-on-lvl]");
      if (lv) { lvlIdx = Number(lv.dataset.onLvl) || 0; buildLevel(); return; }
      const th = ev.target.closest("[data-on-theme]");
      if (th) { themeId = th.dataset.onTheme; buildLevel(); return; }
      const act = ev.target.closest("[data-on-act]");
      if (!act) return;
      const a = act.dataset.onAct;
      if (a === "bgm-next") { S.nextGameBgm(helpers); draw(); return; }
      if (a === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); return; }
      if (a === "hint") {
        const pair = findAnyValidPair();
        if (pair) { hintPair = pair; helpers.playUrl(S.SFX("hint"), true); draw(); }
      } else if (a === "shuffle") shuffleRemaining();
      else if (a === "restart") buildLevel();
      else if (a === "next-lvl") { lvlIdx = Math.min(ONET_LEVELS.length - 1, lvlIdx + 1); buildLevel(); }
    };

    S.setCleanup(() => { clearInterval(secIv); clearTimeout(pathTimer); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    buildLevel();
    S.speakGuideNow(helpers, helpers.t("Nối hình Pikachu cổ điển! Chạm chọn 2 hình giống nhau để tia sáng nối chúng lại với nhau nhé!", "Classic Onet Connect! Tap 2 matching tiles to connect them!"), "on_start");
  }

  // =====================================================================
  // GAME C: 🧱 XẾP KHỐI BLOCK BLAST (8×8 · CỰC GÂY NGHIỆN CHO CẢ NHÀ!)
  // =====================================================================
  const BB_SHAPES = [
    { cells: [[0, 0]], color: "#FACC15" },
    { cells: [[0, 0], [0, 1]], color: "#38BDF8" },
    { cells: [[0, 0], [1, 0]], color: "#38BDF8" },
    { cells: [[0, 0], [0, 1], [0, 2]], color: "#22C55E" },
    { cells: [[0, 0], [1, 0], [2, 0]], color: "#22C55E" },
    { cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: "#F97316" },
    { cells: [[0, 0], [1, 0], [1, 1]], color: "#EC4899" },
    { cells: [[0, 1], [1, 0], [1, 1]], color: "#A855F7" },
    { cells: [[0, 0], [0, 1], [1, 0]], color: "#EF4444" },
    { cells: [[0, 0], [0, 1], [0, 2], [0, 3]], color: "#06B6D4" },
    { cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: "#06B6D4" },
    { cells: [[0, 0], [0, 1], [0, 2], [1, 1]], color: "#8B5CF6" },
    { cells: [[0, 0], [1, 0], [2, 0], [2, 1]], color: "#F43F5E" },
    { cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], color: "#10B981" },
    { cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], color: "#EAB308" }
  ];

  function mountBlockBlast(container, helpers) {
    S.cleanup();
    const SZ = 8;
    const BEST_KEY = "kidplus-bb-best-v1";
    let bestScore = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
    let board = [];
    let tray = [];        // 3 khối đang có (null khi đã đặt)
    let selTrayIdx = 0;
    let hoverPos = null;  // { r, c }
    let score = 0;
    let combo = 0;
    let blasting = new Set();
    let cheer = "";
    let gameOver = false;

    function canPlace(shape, r0, c0) {
      if (!shape) return false;
      for (const [dr, dc] of shape.cells) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || r >= SZ || c < 0 || c >= SZ || board[r][c]) return false;
      }
      return true;
    }

    function anyMoveLeft() {
      for (const piece of tray) {
        if (!piece) continue;
        for (let r = 0; r < SZ; r++) {
          for (let c = 0; c < SZ; c++) {
            if (canPlace(piece, r, c)) return true;
          }
        }
      }
      return false;
    }

    function refillTray() {
      // Ưu tiên sinh các khối có ít nhất 1 khối dễ đặt để luôn vui và không bị kẹt oan!
      const easyPool = BB_SHAPES.slice(0, 9);
      const fullPool = BB_SHAPES;
      tray = [
        easyPool[Math.floor(Math.random() * easyPool.length)],
        fullPool[Math.floor(Math.random() * fullPool.length)],
        fullPool[Math.floor(Math.random() * fullPool.length)]
      ];
      selTrayIdx = 0;
    }

    function initGame() {
      board = Array.from({ length: SZ }, () => new Array(SZ).fill(""));
      score = 0;
      combo = 0;
      blasting.clear();
      cheer = "";
      gameOver = false;
      hoverPos = null;
      refillTray();
      draw();
    }

    function placeSelectedAt(r0, c0) {
      if (gameOver) return;
      const piece = tray[selTrayIdx];
      if (!piece || !canPlace(piece, r0, c0)) {
        helpers.playUrl(S.SFX("answer_wrong"), true);
        return;
      }
      piece.cells.forEach(([dr, dc]) => { board[r0 + dr][c0 + dc] = piece.color; });
      score += piece.cells.length;
      tray[selTrayIdx] = null;
      hoverPos = null;
      helpers.playUrl(S.SFX("tap"), true);

      // Kiểm tra hàng & cột đã lấp đầy để nổ tung!
      const fullRows = [];
      const fullCols = [];
      for (let r = 0; r < SZ; r++) if (board[r].every(Boolean)) fullRows.push(r);
      for (let c = 0; c < SZ; c++) {
        let ok = true;
        for (let r = 0; r < SZ; r++) if (!board[r][c]) { ok = false; break; }
        if (ok) fullCols.push(c);
      }

      const lines = fullRows.length + fullCols.length;
      if (lines > 0) {
        combo += 1;
        const bonus = lines * 12 * combo;
        score += bonus;
        blasting.clear();
        fullRows.forEach((r) => { for (let c = 0; c < SZ; c++) blasting.add(`${r},${c}`); });
        fullCols.forEach((c) => { for (let r = 0; r < SZ; r++) blasting.add(`${r},${c}`); });
        cheer = lines >= 2
          ? helpers.t(`💥 NỔ ${lines} HÀNG CÙNG LÚC! +${bonus}`, `💥 ${lines} LINES BLAST! +${bonus}`)
          : helpers.t(`✨ TUYỆT VỜI! +${bonus}`, `✨ LINE CLEAR! +${bonus}`);
        helpers.playUrl(S.SFX(lines >= 2 ? "boom" : "star2"), true);
        draw();
        setTimeout(() => {
          blasting.forEach((k) => { const [r, c] = k.split(",").map(Number); board[r][c] = ""; });
          blasting.clear();
          afterPlaceCheck();
        }, 280);
      } else {
        combo = 0;
        cheer = "";
        afterPlaceCheck();
      }
    }

    function afterPlaceCheck() {
      if (score > bestScore) {
        bestScore = score;
        try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (err) {}
      }
      if (score >= 100) {
        S.markLevelDone(helpers.activeId, "kids34_block_blast", "100");
        helpers.onPackProgress("kids34_block_blast", 3, 3);
      }
      if (tray.every((p) => !p)) refillTray();
      else {
        const nextAvail = tray.findIndex(Boolean);
        if (nextAvail >= 0) selTrayIdx = nextAvail;
      }
      if (!anyMoveLeft()) {
        gameOver = true;
        helpers.playUrl(S.SFX("hooray"), true);
      }
      draw();
    }

    function renderMiniPiece(piece) {
      if (!piece) return `<span class="bb-used">✓</span>`;
      const maxR = Math.max(...piece.cells.map((x) => x[0])) + 1;
      const maxC = Math.max(...piece.cells.map((x) => x[1])) + 1;
      const set = new Set(piece.cells.map(([r, c]) => `${r},${c}`));
      let html = `<div class="bb-mini-grid" style="--mr:${maxR};--mc:${maxC}">`;
      for (let r = 0; r < maxR; r++) {
        for (let c = 0; c < maxC; c++) {
          html += set.has(`${r},${c}`)
            ? `<i style="background:${piece.color}"></i>`
            : `<i class="is-blank"></i>`;
        }
      }
      return html + `</div>`;
    }

    function draw() {
      const { t, esc } = helpers;
      const piece = tray[selTrayIdx];
      const previewSet = new Set();
      let previewOk = false;
      if (hoverPos && piece) {
        previewOk = canPlace(piece, hoverPos.r, hoverPos.c);
        piece.cells.forEach(([dr, dc]) => {
          const r = hoverPos.r + dr, c = hoverPos.c + dc;
          if (r >= 0 && r < SZ && c >= 0 && c < SZ) previewSet.add(`${r},${c}`);
        });
      }

      let cellsHtml = "";
      for (let r = 0; r < SZ; r++) {
        for (let c = 0; c < SZ; c++) {
          const col = board[r][c];
          const k = `${r},${c}`;
          const isPrev = previewSet.has(k);
          const isBlast = blasting.has(k);
          const cls = [
            "bb-cell",
            col ? "is-filled" : "",
            isBlast ? "is-blast" : "",
            isPrev ? (previewOk ? "is-prev-ok" : "is-prev-bad") : ""
          ].filter(Boolean).join(" ");
          const bgStyle = col ? `--bc:${col}` : (isPrev && previewOk && piece ? `--bc:${piece.color}` : "");
          cellsHtml += `<button class="${cls}" style="${bgStyle}" data-bb-r="${r}" data-bb-c="${c}"></button>`;
        }
      }

      const trayHtml = tray.map((p, i) => `
        <button class="bb-tray-card${i === selTrayIdx && p ? " is-active" : ""}${!p ? " is-empty" : ""}" data-bb-tray="${i}">
          ${renderMiniPiece(p)}
        </button>`).join("");

      const overlay = gameOver ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🧱 ${esc(t("Tuyệt lắm! Hết chỗ xếp rồi!", "Great Run! No Moves Left!"))}</h2>
        <p>⭐ ${esc(t("Điểm ván này: ", "Score: "))}<b>${score}</b> · 🏆 ${esc(t("Kỷ lục: ", "Best: "))}<b>${bestScore}</b></p>
        <button class="k34-btn is-primary" data-bb-act="restart">🔄 ${esc(t("Chơi ván mới!", "Play Again!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🧱 ${esc(t("Xếp Khối Block Blast 8×8", "Block Blast 8×8"))}</span>
            <span class="k34-badge is-gold">⭐ ${score}</span>
            <span class="k34-badge">🏆 ${esc(t("Kỷ lục:", "Best:"))} ${bestScore}</span>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-bb-act="new-tray">🎲 ${esc(t("Đổi 3 khối", "New Pieces"))}</button>
            ${fgBgmHtml("data-bb-act", helpers)}
            <button class="k34-btn" data-bb-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-blockblast is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_breakout_arcade_v15.jpg")}')">
          ${cheer ? `<div class="fg-cheer-pill">${esc(cheer)}</div>` : ""}
          <div class="bb-layout">
            <div class="bb-board" id="bb-board">${cellsHtml}</div>
            <div class="bb-side">
              <div class="bb-side-title">👇 ${esc(t("Chọn 1 khối rồi chạm vào ô trên bàn!", "Pick a block, then tap the board!"))}</div>
              <div class="bb-tray">${trayHtml}</div>
              <div class="bb-tip-box">🔥 ${esc(t("Xếp kín 1 HÀNG NGANG hoặc 1 CỘT DỌC để nổ tung nhận điểm thưởng x2, x3!", "Fill any full ROW or COLUMN to blast it for big combo points!"))}</div>
            </div>
          </div>
          ${overlay}
        </div>
      </div>`;

      // Xem trước bóng mờ khi di chuột trên bàn 8×8
      const bEl = container.querySelector("#bb-board");
      if (bEl) {
        bEl.onpointermove = (ev) => {
          if (ev.pointerType === "touch") return;
          const btn = ev.target.closest("[data-bb-r]");
          if (!btn) return;
          const r = Number(btn.dataset.bbR), c = Number(btn.dataset.bbC);
          if (!hoverPos || hoverPos.r !== r || hoverPos.c !== c) {
            hoverPos = { r, c };
            // Cập nhật nhanh class preview không vẽ lại toàn trang
            const pc = tray[selTrayIdx];
            const ok = canPlace(pc, r, c);
            const ps = new Set();
            if (pc) pc.cells.forEach(([dr, dc]) => { const nr = r + dr, nc = c + dc; if (nr < SZ && nc < SZ) ps.add(`${nr},${nc}`); });
            bEl.querySelectorAll(".bb-cell").forEach((el) => {
              const k = `${el.dataset.bbR},${el.dataset.bbC}`;
              const hit = ps.has(k);
              el.classList.toggle("is-prev-ok", hit && ok);
              el.classList.toggle("is-prev-bad", hit && !ok);
              if (hit && ok && pc && !el.classList.contains("is-filled")) el.style.setProperty("--bc", pc.color);
              else if (!el.classList.contains("is-filled")) el.style.removeProperty("--bc");
            });
          }
        };
        bEl.onpointerleave = () => {
          hoverPos = null;
          bEl.querySelectorAll(".bb-cell").forEach((el) => {
            el.classList.remove("is-prev-ok", "is-prev-bad");
            if (!el.classList.contains("is-filled")) el.style.removeProperty("--bc");
          });
        };
      }

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((score / 120) * 100)) + "%";
    }

    container.onclick = (ev) => {
      const tBtn = ev.target.closest("[data-bb-tray]");
      if (tBtn) {
        const idx = Number(tBtn.dataset.bbTray);
        if (tray[idx]) { selTrayIdx = idx; helpers.playUrl(S.SFX("tap"), true); draw(); }
        return;
      }
      const cBtn = ev.target.closest("[data-bb-r]");
      if (cBtn) { placeSelectedAt(Number(cBtn.dataset.bbR), Number(cBtn.dataset.bbC)); return; }
      const aBtn = ev.target.closest("[data-bb-act]");
      if (!aBtn) return;
      if (aBtn.dataset.bbAct === "restart") initGame();
      else if (aBtn.dataset.bbAct === "new-tray") { refillTray(); helpers.playUrl(S.SFX("cards"), true); draw(); }
      else if (aBtn.dataset.bbAct === "bgm-next") { S.nextGameBgm(helpers); draw(); }
      else if (aBtn.dataset.bbAct === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
    };

    S.setCleanup(() => { S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    initGame();
    S.speakGuideNow(helpers, helpers.t("Xếp khối Block Blast! Chọn một khối màu rồi chạm vào bảng để xếp kín hàng ngang hoặc cột dọc cho nổ tung nhé!", "Pick a block and place it on the board to clear full rows or columns!"), "bb_start");
  }

  // =====================================================================
  // GAME D: 🔢 GHÉP SỐ 2048 THÚ CƯNG TIẾN HÓA (BỐ MẸ & BÉ CÙNG CHƠI!)
  // =====================================================================
  const G2048_STYLE = {
    2:    { bg: "#FEF9C3", fg: "#854D0E", petIdx: 2 },
    4:    { bg: "#FDE047", fg: "#713F12", petIdx: 0 },
    8:    { bg: "#FDBA74", fg: "#7C2D12", petIdx: 1 },
    16:   { bg: "#FB923C", fg: "#FFFFFF", petIdx: 7 },
    32:   { bg: "#F87171", fg: "#FFFFFF", petIdx: 3 },
    64:   { bg: "#EF4444", fg: "#FFFFFF", petIdx: 4 },
    128:  { bg: "#A855F7", fg: "#FFFFFF", petIdx: 8 },
    256:  { bg: "#8B5CF6", fg: "#FFFFFF", petIdx: 9 },
    512:  { bg: "#0EA5E9", fg: "#FFFFFF", petIdx: 5 },
    1024: { bg: "#10B981", fg: "#FFFFFF", petIdx: 6 },
    2048: { bg: "#F59E0B", fg: "#FFFFFF", petIdx: 6 }
  };

  function mount2048(container, helpers) {
    S.cleanup();
    const BEST_KEY = "kidplus-2048-best-v1";
    let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
    let grid = [];
    let score = 0;
    let reached2048 = false;
    let gameOver = false;
    let mergedSet = new Set();

    function spawnTile() {
      const empty = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!grid[r][c]) empty.push([r, c]);
      if (!empty.length) return;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      grid[r][c] = Math.random() < 0.85 ? 2 : 4;
    }

    function canMove() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (!grid[r][c]) return true;
          if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
          if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
        }
      }
      return false;
    }

    function initGame() {
      grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
      score = 0;
      reached2048 = false;
      gameOver = false;
      mergedSet.clear();
      spawnTile();
      spawnTile();
      draw();
    }

    function slideLine(arr) {
      const nums = arr.filter(Boolean);
      const out = [];
      const mergedIdx = [];
      let gain = 0;
      for (let i = 0; i < nums.length; i++) {
        if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
          const val = nums[i] * 2;
          out.push(val);
          mergedIdx.push(out.length - 1);
          gain += val;
          i += 1;
        } else {
          out.push(nums[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return { out, mergedIdx, gain };
    }

    function move(dir) {
      if (gameOver) return;
      let moved = false;
      let totalGain = 0;
      mergedSet.clear();

      if (dir === "left" || dir === "right") {
        for (let r = 0; r < 4; r++) {
          const row = dir === "right" ? grid[r].slice().reverse() : grid[r].slice();
          const { out, mergedIdx, gain } = slideLine(row);
          const finalRow = dir === "right" ? out.slice().reverse() : out;
          if (finalRow.some((v, i) => v !== grid[r][i])) moved = true;
          grid[r] = finalRow;
          totalGain += gain;
          mergedIdx.forEach((mi) => mergedSet.add(`${r},${dir === "right" ? 3 - mi : mi}`));
        }
      } else {
        for (let c = 0; c < 4; c++) {
          const col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
          const inp = dir === "down" ? col.slice().reverse() : col;
          const { out, mergedIdx, gain } = slideLine(inp);
          const finalCol = dir === "down" ? out.slice().reverse() : out;
          for (let r = 0; r < 4; r++) {
            if (finalCol[r] !== grid[r][c]) moved = true;
            grid[r][c] = finalCol[r];
          }
          totalGain += gain;
          mergedIdx.forEach((mi) => mergedSet.add(`${dir === "down" ? 3 - mi : mi},${c}`));
        }
      }

      if (!moved) return;
      score += totalGain;
      if (score > best) {
        best = score;
        try { localStorage.setItem(BEST_KEY, String(best)); } catch (err) {}
      }
      spawnTile();
      helpers.playUrl(S.SFX(totalGain >= 32 ? "star2" : (totalGain > 0 ? "star1" : "tap")), true);

      if (!reached2048 && grid.some((row) => row.some((v) => v >= 2048))) {
        reached2048 = true;
        S.markLevelDone(helpers.activeId, "kids34_2048", "2048");
        helpers.onPackProgress("kids34_2048", 3, 3);
        helpers.playUrl(S.SFX("hooray"), true);
      }
      if (!canMove()) {
        gameOver = true;
        helpers.playUrl(S.SFX("answer_wrong"), true);
      }
      draw();
    }

    function draw() {
      const { t, esc, assetUrl } = helpers;
      let cellsHtml = "";
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const v = grid[r][c];
          if (!v) {
            cellsHtml += `<div class="g2-cell is-empty"></div>`;
          } else {
            const st = G2048_STYLE[v] || G2048_STYLE[2048];
            const pet = S.BANK.animals[st.petIdx % S.BANK.animals.length];
            const isM = mergedSet.has(`${r},${c}`);
            cellsHtml += `<div class="g2-cell is-val${isM ? " is-merge" : ""}" style="background:${st.bg};color:${st.fg}">
              <img src="${assetUrl(pet.img)}" alt="">
              <b>${v}</b>
            </div>`;
          }
        }
      }

      const overlay = gameOver ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">${score >= 1000 ? "★★★" : "★★☆"}</div>
        <h2>🔢 ${esc(t("Hết nước đi rồi!", "No More Moves!"))}</h2>
        <p>⭐ ${esc(t("Điểm của bạn: ", "Score: "))}<b>${score}</b> · 🏆 ${esc(t("Kỷ lục: ", "Best: "))}<b>${best}</b></p>
        <button class="k34-btn is-primary" data-g2-act="restart">🔄 ${esc(t("Chơi lại ngay!", "Play Again!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🔢 ${esc(t("Ghép Số 2048 Thú Cưng", "2048 Pet Merge"))}</span>
            <span class="k34-badge is-gold">⭐ ${score}</span>
            <span class="k34-badge">🏆 ${esc(t("Kỷ lục:", "Best:"))} ${best}</span>
          </div>
          <div class="k34-top-group">
            ${fgBgmHtml("data-g2-act", helpers)}
            <button class="k34-btn" data-g2-act="restart">🔄 ${esc(t("Ván mới", "New Game"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-2048">
          <div class="g2-layout">
            <div class="g2-board" id="g2-board">${cellsHtml}</div>
            <div class="g2-pad-col">
              <div class="bb-side-title">🕹️ ${esc(t("Vuốt, dùng phím mũi tên hoặc bấm nút:", "Swipe, use Arrow keys, or tap:"))}</div>
              <div class="g2-dpad">
                <div></div><button class="g2-dir-btn" data-g2-dir="up">⬆️</button><div></div>
                <button class="g2-dir-btn" data-g2-dir="left">⬅️</button><button class="g2-dir-btn" data-g2-dir="down">⬇️</button><button class="g2-dir-btn" data-g2-dir="right">➡️</button>
              </div>
              <div class="bb-tip-box">🐾 ${esc(t("Ghép 2 ô giống nhau (2+2=4, 4+4=8...) để tiến hóa các bạn thú cho tới 2048!", "Merge matching tiles (2+2=4, 4+4=8...) to evolve cute animals up to 2048!"))}</div>
            </div>
          </div>
          ${overlay}
        </div>
      </div>`;

      // Hỗ trợ vuốt cảm ứng trên bàn 2048
      const bEl = container.querySelector("#g2-board");
      if (bEl) {
        let sx = 0, sy = 0;
        bEl.onpointerdown = (ev) => { sx = ev.clientX; sy = ev.clientY; };
        bEl.onpointerup = (ev) => {
          const dx = ev.clientX - sx, dy = ev.clientY - sy;
          if (Math.hypot(dx, dy) < 28) return;
          if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "right" : "left");
          else move(dy > 0 ? "down" : "up");
        };
      }
      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((score / 2048) * 100)) + "%";
    }

    const onKey = (ev) => {
      const k = ev.key;
      if (k === "ArrowLeft" || k === "a" || k === "A") { ev.preventDefault(); move("left"); }
      else if (k === "ArrowRight" || k === "d" || k === "D") { ev.preventDefault(); move("right"); }
      else if (k === "ArrowUp" || k === "w" || k === "W") { ev.preventDefault(); move("up"); }
      else if (k === "ArrowDown" || k === "s" || k === "S") { ev.preventDefault(); move("down"); }
    };
    window.addEventListener("keydown", onKey);

    container.onclick = (ev) => {
      const dBtn = ev.target.closest("[data-g2-dir]");
      if (dBtn) { move(dBtn.dataset.g2Dir); return; }
      const aBtn = ev.target.closest("[data-g2-act]");
      if (aBtn) {
        if (aBtn.dataset.g2Act === "restart") initGame();
        else if (aBtn.dataset.g2Act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
        else if (aBtn.dataset.g2Act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
      }
    };

    S.setCleanup(() => { window.removeEventListener("keydown", onKey); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    initGame();
    S.speakGuideNow(helpers, helpers.t("Ghép số 2048 thú cưng! Hãy vuốt hoặc bấm mũi tên để ghép 2 bạn thú giống nhau lại nhé!", "Slide tiles to merge matching numbers and evolve cute pets to 2048!"), "g2_start");
  }

  // =====================================================================
  // ĐĂNG KÝ 4 TRÒ CHƠI PHỔ BIẾN CẢ NHÀ CÙNG CHƠI VÀO KIDPLUS
  // =====================================================================
  G.registerGame({
    id: "kids34_match3_swap",
    subject: "cungchoi",
    kind: "match3-swap",
    mechanic: "match",
    family: true,
    title: { vi: "Đổi Chỗ Ghép 3 Kim Cương", en: "Candy Jewel Match-3" },
    tag: { vi: "Bố mẹ & Bé · 8 cấp · Nổ chuỗi ⚡💣", en: "Family Hit · 8 Levels" },
    desc: { vi: "Game ghép 3 đổi chỗ kinh điển cực cuốn: ghép 3, 4 tạo Tia Sét ⚡, ghép 5 tạo Bom 💣 với 6 chủ đề Hoa, Thú, Trái cây!", en: "Classic addictive Match-3 swap with Lightning & Bomb power tiles across 6 colorful themes!" },
    bg: "#FCE7F3", cardBg: "#FDF2F8", accent: "#EC4899",
    thumb: "/app/ui/kids34_match3_swap.svg", cursor: "💎"
  }, mountMatch3Swap);

  G.registerGame({
    id: "kids34_onet_connect",
    subject: "cungchoi",
    kind: "onet-connect",
    mechanic: "match",
    family: true,
    title: { vi: "Nối Hình Pikachu Cổ Điển", en: "Classic Onet Connect" },
    tag: { vi: "Huyền thoại · 8 cấp (4×4 → 6×10)", en: "Classic Hit · 8 Levels" },
    desc: { vi: "Game Pikachu nối hình huyền thoại ai cũng mê! Đường tia sáng ≤2 góc rẽ, có cấp dồn trái/rơi xuống và kho 800+ hình!", en: "Legendary Onet Connect puzzle with glowing laser paths, gravity levels, and 800+ crisp pictures!" },
    bg: "#FEF9C3", cardBg: "#FFFBEB", accent: "#F59E0B",
    thumb: "/app/ui/kids34_onet_connect.svg", cursor: "🔗"
  }, mountOnetConnect);

  G.registerGame({
    id: "kids34_block_blast",
    subject: "cungchoi",
    kind: "block-blast",
    mechanic: "puzzle",
    family: true,
    title: { vi: "Xếp Khối Block Blast 8×8", en: "Block Blast 8×8" },
    tag: { vi: "Hot toàn cầu · Xếp hàng nổ combo", en: "Viral Classic · 8×8 Grid" },
    desc: { vi: "Trò xếp gạch Block Blast / Woodoku siêu hot cho cả người lớn lẫn trẻ em — xếp kín hàng ngang hoặc cột dọc để nổ chuỗi ghi kỷ lục!", en: "Addictive 8×8 Block Blast puzzle — clear full rows & columns for explosive combos!" },
    bg: "#DBEAFE", cardBg: "#EFF6FF", accent: "#3B82F6",
    thumb: "/app/ui/kids34_block_blast.svg", cursor: "🧱"
  }, mountBlockBlast);

  G.registerGame({
    id: "kids34_2048",
    subject: "cungchoi",
    kind: "game-2048",
    mechanic: "puzzle",
    family: true,
    title: { vi: "Ghép Số 2048 Thú Cưng", en: "2048 Pet Evolution" },
    tag: { vi: "Trí tuệ kinh điển · 2 → 2048", en: "Brain Classic · 2 → 2048" },
    desc: { vi: "Game 2048 huyền thoại kết hợp tiến hóa các bạn thú siêu đáng yêu — vừa rèn tư duy cho người lớn vừa giúp bé làm quen số!", en: "Legendary 2048 sliding puzzle with adorable evolving animals!" },
    bg: "#FFEDD5", cardBg: "#FFF7ED", accent: "#F97316",
    thumb: "/app/ui/kids34_2048.svg", cursor: "🔢"
  }, mount2048);
})();
