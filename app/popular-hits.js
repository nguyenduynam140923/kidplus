/* =====================================================================
   KIDPlus — 4 Siêu Phẩm Phổ Biến Toàn Cầu Cho Cả Nhà & Người Lớn
   1. 🧱 Xếp Gạch Tetris Neon Cầu Vồng (10×20 · Bóng rơi gợi ý · Giữ khối · 3 tốc độ)
   2. 🍉 Ghép Quả Dưa Hấu Suika (Vật lý 2D mượt · 10 trái cây SVG thật · 3 chế độ)
   3. 🔨 Đập Chuột Chũi Vườn Xanh (9 hang 3D · Chuột Vàng +30 · Đồng hồ +5s · Bom)
   4. 🃏 Lật Thẻ Siêu Trí Nhớ (Thẻ lật 3D cực to · 5 chủ đề · 3 chế độ · Gợi ý)
   Chạy 100% offline (file://), tích hợp 5 bản nhạc nền + nút Đổi/Tắt nhạc!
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
    const nm = S.currentBgmName ? S.currentBgmName() : "Nhạc nền";
    return `<button class="k34-btn aa-bgm-btn${on ? " is-on" : ""}" ${attr}="bgm-toggle">${on ? "🔊" : "🔇"}</button>
      <button class="k34-btn aa-bgm-track" ${attr}="bgm-next">🎵 ${helpers.esc(nm)}</button>`;
  }

  // =====================================================================
  // GAME 1: 🧱 XẾP GẠCH TETRIS NEON CẦU VỒNG (10×20 · BÓNG GỢI Ý · 3 CHẾ ĐỘ)
  // =====================================================================
  const TET_SHAPES = [
    { id: "I", col: "#38BDF8", light: "#BAE6FD", m: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]] },
    { id: "O", col: "#FACC15", light: "#FEF08A", m: [[1,1],[1,1]] },
    { id: "T", col: "#A855F7", light: "#E9D5FF", m: [[0,1,0],[1,1,1],[0,0,0]] },
    { id: "S", col: "#22C55E", light: "#BBF7D0", m: [[0,1,1],[1,1,0],[0,0,0]] },
    { id: "Z", col: "#F43F5E", light: "#FECDD3", m: [[1,1,0],[0,1,1],[0,0,0]] },
    { id: "J", col: "#3B82F6", light: "#BFDBFE", m: [[1,0,0],[1,1,1],[0,0,0]] },
    { id: "L", col: "#FB923C", light: "#FED7AA", m: [[0,0,1],[1,1,1],[0,0,0]] }
  ];

  function mountTetris(container, helpers) {
    S.cleanup();
    const COLS = 10, ROWS = 20, CELL = 24;
    const W = COLS * CELL, H = ROWS * CELL;
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ",   en: "🌱 Easy",   ms: 780 },
      { id: "med",  vi: "⭐ Vừa",  en: "⭐ Medium", ms: 500 },
      { id: "hard", vi: "🔥 Khó",  en: "🔥 Hard",   ms: 290 }
    ];

    let diffIdx = 0;
    let board = [];
    let cur = null;
    let nextP = null;
    let holdP = null;
    let holdUsed = false;
    let score = 0;
    let lines = 0;
    let best = loadBest("kidplus_tetris_best");
    let state = "play"; // "play" | "over"
    let lastDrop = 0;
    let floaters = [];
    let flashRows = [];
    let rafId = 0;
    let ctx = null;
    let nextCtx = null;
    let holdCtx = null;

    function clonePiece(tpl) {
      return { id: tpl.id, col: tpl.col, light: tpl.light, m: tpl.m.map((r) => r.slice()), x: 0, y: 0 };
    }
    function randPiece() {
      return clonePiece(TET_SHAPES[Math.floor(Math.random() * TET_SHAPES.length)]);
    }
    function rotateMat(m) {
      const N = m.length;
      return Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => m[N - 1 - c][r]));
    }
    function collides(piece, ox, oy, mat) {
      const m = mat || piece.m;
      for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[r].length; c++) {
          if (!m[r][c]) continue;
          const nx = piece.x + c + ox, ny = piece.y + r + oy;
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && board[ny][nx]) return true;
        }
      }
      return false;
    }

    function spawnNext() {
      cur = nextP || randPiece();
      nextP = randPiece();
      cur.x = Math.floor((COLS - cur.m[0].length) / 2);
      cur.y = -1;
      holdUsed = false;
      if (collides(cur, 0, 1)) {
        state = "over";
        helpers.playUrl(S.SFX("boom"), true);
        updateHud();
      }
      drawMiniPreviews();
    }

    function initTetris() {
      board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
      score = 0; lines = 0; holdP = null; holdUsed = false;
      state = "play"; floaters = []; flashRows = [];
      nextP = randPiece();
      spawnNext();
      lastDrop = performance.now();
      updateHud();
    }

    function ghostY() {
      if (!cur) return 0;
      let dy = 0;
      while (!collides(cur, 0, dy + 1)) dy++;
      return cur.y + dy;
    }

    function lockPiece() {
      if (!cur) return;
      for (let r = 0; r < cur.m.length; r++) {
        for (let c = 0; c < cur.m[r].length; c++) {
          if (!cur.m[r][c]) continue;
          const by = cur.y + r, bx = cur.x + c;
          if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
            board[by][bx] = { col: cur.col, light: cur.light };
          }
        }
      }
      helpers.playUrl(S.SFX("tap"), true);

      // Xóa các hàng đầy
      const full = [];
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every((cell) => cell !== null)) full.push(r);
      }
      if (full.length) {
        flashRows = full.map((r) => ({ r, life: 1 }));
        full.sort((a, b) => a - b).forEach((rowIdx) => {
          board.splice(rowIdx, 1);
          board.unshift(Array(COLS).fill(null));
        });
        const pts = [0, 100, 300, 500, 800][full.length] || 800;
        score += pts;
        lines += full.length;
        if (score > best) { best = score; saveBest("kidplus_tetris_best", best); }
        const txt = full.length >= 4 ? `🔥 TETRIS +${pts}!` : `✨ +${pts} (${full.length} hàng)`;
        floaters.push({ x: W / 2, y: full[0] * CELL, text: txt, life: 1.2 });
        helpers.playUrl(S.SFX(full.length >= 2 ? "star2" : "star1"), true);
        if (lines >= 5) {
          S.markLevelDone(helpers.activeId, "kids34_tetris", lines >= 20 ? 3 : lines >= 10 ? 2 : 1);
          helpers.onPackProgress("kids34_tetris", S.doneLevelCount(helpers.activeId, "kids34_tetris"), 3);
        }
        updateHud();
      }
      spawnNext();
    }

    function moveH(dx) {
      if (state !== "play" || !cur) return;
      if (!collides(cur, dx, 0)) { cur.x += dx; helpers.playUrl(S.SFX("tap"), true); }
    }
    function rotateCur() {
      if (state !== "play" || !cur) return;
      const rot = rotateMat(cur.m);
      for (const kick of [0, -1, 1, -2, 2]) {
        if (!collides(cur, kick, 0, rot)) {
          cur.m = rot; cur.x += kick;
          helpers.playUrl(S.SFX("tap"), true);
          return;
        }
      }
    }
    function softDrop() {
      if (state !== "play" || !cur) return;
      if (!collides(cur, 0, 1)) { cur.y += 1; score += 1; updateHud(); }
      else lockPiece();
    }
    function hardDrop() {
      if (state !== "play" || !cur) return;
      let dy = 0;
      while (!collides(cur, 0, dy + 1)) dy++;
      cur.y += dy;
      score += dy * 2;
      if (score > best) { best = score; saveBest("kidplus_tetris_best", best); }
      updateHud();
      lockPiece();
    }
    function holdCur() {
      if (state !== "play" || !cur || holdUsed) return;
      const tpl = TET_SHAPES.find((s) => s.id === cur.id) || TET_SHAPES[0];
      if (!holdP) {
        holdP = clonePiece(tpl);
        spawnNext();
      } else {
        const swap = clonePiece(holdP);
        holdP = clonePiece(tpl);
        cur = swap;
        cur.x = Math.floor((COLS - cur.m[0].length) / 2);
        cur.y = -1;
      }
      holdUsed = true;
      helpers.playUrl(S.SFX("cards"), true);
      drawMiniPreviews();
    }

    function drawBlock(c, x, y, sz, col, light, ghost) {
      c.save();
      if (ghost) {
        c.strokeStyle = col;
        c.lineWidth = 2;
        c.setLineDash([4, 3]);
        c.strokeRect(x + 2, y + 2, sz - 4, sz - 4);
        c.fillStyle = col + "28";
        c.fillRect(x + 2, y + 2, sz - 4, sz - 4);
      } else {
        const g = c.createLinearGradient(x, y, x, y + sz);
        g.addColorStop(0, light || "#FFFFFF");
        g.addColorStop(0.35, col);
        g.addColorStop(1, col);
        c.fillStyle = g;
        c.beginPath(); c.roundRect(x + 1, y + 1, sz - 2, sz - 2, 5); c.fill();
        c.fillStyle = "rgba(255,255,255,0.4)";
        c.fillRect(x + 4, y + 3, sz - 8, 4);
        c.strokeStyle = "rgba(255,255,255,0.5)";
        c.lineWidth = 1.2;
        c.stroke();
      }
      c.restore();
    }

    function drawMini(targetCtx, piece) {
      if (!targetCtx) return;
      targetCtx.clearRect(0, 0, 88, 68);
      if (!piece) return;
      const sz = 16;
      const m = piece.m;
      let minC = 9, maxC = -1, minR = 9, maxR = -1;
      for (let r = 0; r < m.length; r++) for (let c = 0; c < m[r].length; c++) if (m[r][c]) {
        if (c < minC) minC = c; if (c > maxC) maxC = c;
        if (r < minR) minR = r; if (r > maxR) maxR = r;
      }
      const pw = (maxC - minC + 1) * sz, ph = (maxR - minR + 1) * sz;
      const ox = (88 - pw) / 2, oy = (68 - ph) / 2;
      for (let r = minR; r <= maxR; r++) for (let c = minC; c <= maxC; c++) {
        if (m[r][c]) drawBlock(targetCtx, ox + (c - minC) * sz, oy + (r - minR) * sz, sz, piece.col, piece.light, false);
      }
    }
    function drawMiniPreviews() {
      drawMini(nextCtx, nextP);
      drawMini(holdCtx, holdP);
    }

    function updateHud() {
      const sEl = container.querySelector("#tt-score");
      const lEl = container.querySelector("#tt-lines");
      const bEl = container.querySelector("#tt-best");
      const ov = container.querySelector("#tt-overlay");
      if (sEl) sEl.textContent = String(score);
      if (lEl) lEl.textContent = String(lines);
      if (bEl) bEl.textContent = String(best);
      if (ov) {
        if (state === "over") {
          ov.style.display = "flex";
          ov.innerHTML = `<div class="k34-overlay-stars">🧱 ⭐ 🧱</div>
            <h2>${helpers.esc(helpers.t(`Kết thúc! Đạt ${score} điểm (${lines} hàng)!`, `Game Over! ${score} pts`))}</h2>
            <p>${helpers.esc(helpers.t(`Kỷ lục cao nhất: ${best} điểm`, `Best Score: ${best}`))}</p>
            <button class="k34-btn is-primary" data-tt-act="restart">🔄 ${helpers.esc(helpers.t("Chơi ván mới!", "Play Again!"))}</button>`;
        } else ov.style.display = "none";
      }
    }

    function tick(now) {
      rafId = requestAnimationFrame(tick);
      if (!ctx) return;

      const dropMs = Math.max(120, DIFFS[diffIdx].ms - Math.min(220, Math.floor(lines / 4) * 28));
      if (state === "play" && now - lastDrop >= dropMs) {
        lastDrop = now;
        if (cur && !collides(cur, 0, 1)) cur.y += 1;
        else lockPiece();
      }

      // Nền Neon ngân hà
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#090D24"); bg.addColorStop(1, "#1E1B4B");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(148,163,184,0.12)";
      ctx.lineWidth = 1;
      for (let c = 1; c < COLS; c++) { ctx.beginPath(); ctx.moveTo(c * CELL, 0); ctx.lineTo(c * CELL, H); ctx.stroke(); }
      for (let r = 1; r < ROWS; r++) { ctx.beginPath(); ctx.moveTo(0, r * CELL); ctx.lineTo(W, r * CELL); ctx.stroke(); }

      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (board[r][c]) drawBlock(ctx, c * CELL, r * CELL, CELL, board[r][c].col, board[r][c].light, false);
      }

      if (cur && state === "play") {
        // Bóng rơi gợi ý (Ghost Piece)
        const gy = ghostY();
        for (let r = 0; r < cur.m.length; r++) for (let c = 0; c < cur.m[r].length; c++) {
          if (cur.m[r][c] && gy + r >= 0) drawBlock(ctx, (cur.x + c) * CELL, (gy + r) * CELL, CELL, cur.col, cur.light, true);
        }
        // Khối đang rơi
        for (let r = 0; r < cur.m.length; r++) for (let c = 0; c < cur.m[r].length; c++) {
          if (cur.m[r][c] && cur.y + r >= 0) drawBlock(ctx, (cur.x + c) * CELL, (cur.y + r) * CELL, CELL, cur.col, cur.light, false);
        }
      }

      for (let i = flashRows.length - 1; i >= 0; i--) {
        const fr = flashRows[i];
        fr.life -= 0.08;
        if (fr.life <= 0) { flashRows.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(254, 240, 138, ${fr.life * 0.7})`;
        ctx.fillRect(0, fr.r * CELL, W, CELL);
      }

      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.1; fl.life -= 0.025;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, fl.life);
        ctx.font = "900 17px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = "#FEF08A"; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;
    }

    function buildUI() {
      const { t, esc } = helpers;
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-tt-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <span class="k34-badge is-gold">⭐ <b id="tt-score">${score}</b></span>
            <span class="k34-badge">📏 <b id="tt-lines">${lines}</b> ${esc(t("hàng", "lines"))}</span>
            <span class="k34-badge">🏆 <b id="tt-best">${best}</b></span>
          </div>
          <div class="k34-top-group">
            ${bgmHtml("data-tt-act", helpers)}
            <button class="k34-btn" data-tt-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="fm-stage is-brick is-tetris-3d is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_tetris_cyber_v15.jpg")}')">
          <div class="tt-arena">
            <div class="tt-board-box">
              <canvas id="tt-canvas" class="tt-canvas" style="aspect-ratio:${W}/${H}"></canvas>
              <div class="k34-overlay" id="tt-overlay" style="display:none"></div>
            </div>
            <div class="tt-side">
              <div class="tt-mini-row">
                <div class="tt-mini-card"><span>🔮 ${esc(t("Tiếp theo", "Next"))}</span><canvas id="tt-next" width="88" height="68"></canvas></div>
                <div class="tt-mini-card" data-tt-act="hold" style="cursor:pointer"><span>🔄 ${esc(t("Giữ (C)", "Hold (C)"))}</span><canvas id="tt-hold" width="88" height="68"></canvas></div>
              </div>
              <div class="tt-controls">
                <button class="tt-ctl-btn is-rot" data-tt-act="rot">🔄 ${esc(t("Xoay", "Rotate"))}</button>
                <button class="tt-ctl-btn is-drop" data-tt-act="drop">⚡ ${esc(t("Thả nhanh", "Drop"))}</button>
                <button class="tt-ctl-btn" data-tt-act="left">⬅️</button>
                <button class="tt-ctl-btn" data-tt-act="down">⬇️</button>
                <button class="tt-ctl-btn" data-tt-act="right">➡️</button>
              </div>
              <div class="bb-tip-box" style="color:#e0f2fe">👻 ${esc(t("Khung nét đứt gợi ý vị trí khối rơi xuống! Phím Mũi tên để xoay/di chuyển, Space để thả nhanh!", "Dashed outline previews landing spot! Arrows to move/rotate, Space to hard drop!"))}</div>
            </div>
          </div>
        </div>
      </div>`;

      ctx = setupHiDpi(container.querySelector("#tt-canvas"), W, H);
      nextCtx = container.querySelector("#tt-next").getContext("2d");
      holdCtx = container.querySelector("#tt-hold").getContext("2d");
      drawMiniPreviews();
      updateHud();
    }

    const onKey = (e) => {
      if (state !== "play") return;
      if (e.key === "ArrowLeft" || e.key === "a") { e.preventDefault(); moveH(-1); }
      else if (e.key === "ArrowRight" || e.key === "d") { e.preventDefault(); moveH(1); }
      else if (e.key === "ArrowUp" || e.key === "w") { e.preventDefault(); rotateCur(); }
      else if (e.key === "ArrowDown" || e.key === "s") { e.preventDefault(); softDrop(); }
      else if (e.key === " ") { e.preventDefault(); hardDrop(); }
      else if (e.key === "c" || e.key === "C") { e.preventDefault(); holdCur(); }
    };
    window.addEventListener("keydown", onKey);

    container.onclick = (ev) => {
      const dBtn = ev.target.closest("[data-tt-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.ttDiff); buildUI(); return; }
      const aBtn = ev.target.closest("[data-tt-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.ttAct;
      if (act === "left") moveH(-1);
      else if (act === "right") moveH(1);
      else if (act === "rot") rotateCur();
      else if (act === "down") softDrop();
      else if (act === "drop") hardDrop();
      else if (act === "hold") holdCur();
      else if (act === "restart") initTetris();
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); S.stopGameBgm(); window.removeEventListener("keydown", onKey); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    buildUI();
    initTetris();
    rafId = requestAnimationFrame(tick);
  }

  // =====================================================================
  // GAME 2: 🍉 GHÉP QUẢ DƯA HẤU SUIKA (VẬT LÝ 2D · 10 TRÁI CÂY SVG THẬT)
  // =====================================================================
  const SUIKA_FRUITS = [
    { file: "cherry",     vi: "Anh đào",   r: 16, col: "#EF4444", pts: 2 },
    { file: "strawberry", vi: "Dâu tây",   r: 22, col: "#F43F5E", pts: 5 },
    { file: "grapes",     vi: "Chùm nho",  r: 28, col: "#A855F7", pts: 10 },
    { file: "lemon",      vi: "Chanh vàng",r: 34, col: "#FACC15", pts: 18 },
    { file: "orange",     vi: "Quả cam",   r: 41, col: "#FB923C", pts: 28 },
    { file: "apple",      vi: "Quả táo",   r: 48, col: "#DC2626", pts: 42 },
    { file: "pear",       vi: "Quả lê",    r: 55, col: "#84CC16", pts: 60 },
    { file: "peach",      vi: "Quả đào",   r: 63, col: "#F472B6", pts: 85 },
    { file: "pineapple",  vi: "Quả dứa",   r: 72, col: "#EAB308", pts: 120 },
    { file: "watermelon", vi: "DƯA HẤU!",  r: 84, col: "#16A34A", pts: 200 }
  ];

  function mountFruitMerge(container, helpers) {
    S.cleanup();
    const W = 440, H = 500;
    const BOX_L = 32, BOX_R = W - 32, BOX_T = 76, BOX_B = H - 18;
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ",   en: "🌱 Easy",   scale: 0.86 },
      { id: "med",  vi: "⭐ Vừa",  en: "⭐ Medium", scale: 1.0 },
      { id: "hard", vi: "🔥 Khó",  en: "🔥 Hard",   scale: 1.12 }
    ];

    let diffIdx = 0;
    let balls = [];
    let particles = [];
    let floaters = [];
    let curType = 0;
    let nextType = 1;
    let aimX = W / 2;
    let dropCooldown = 0;
    let overLineFrames = 0;
    let score = 0;
    let best = loadBest("kidplus_suika_best");
    let state = "play";
    let rafId = 0;
    let ctx = null;

    const imgs = SUIKA_FRUITS.map((f) => {
      const im = new Image();
      im.src = helpers.assetUrl(`/content/flashcards/tu-lieu/images/topics/Fruits/${f.file}.svg`);
      return im;
    });

    const radOf = (lvl) => Math.round(SUIKA_FRUITS[lvl].r * DIFFS[diffIdx].scale);

    function resetSuika() {
      balls = []; particles = []; floaters = [];
      score = 0; overLineFrames = 0; dropCooldown = 0; state = "play";
      curType = Math.floor(Math.random() * 3);
      nextType = Math.floor(Math.random() * 4);
      aimX = W / 2;
      updateHud();
    }

    function dropFruit() {
      if (state !== "play" || dropCooldown > 0) return;
      const r = radOf(curType);
      const x = Math.max(BOX_L + r + 2, Math.min(BOX_R - r - 2, aimX));
      balls.push({ x, y: BOX_T - 12, vx: (Math.random() - 0.5) * 0.4, vy: 1.2, lvl: curType, r, age: 0 });
      curType = nextType;
      nextType = Math.floor(Math.random() * 4);
      dropCooldown = 22;
      helpers.playUrl(S.SFX("tap"), true);
      updateHud();
    }

    function spawnJuice(x, y, col, text) {
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1.6 + Math.random() * 4.2;
        particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.2, r: 3 + Math.random() * 4.5, col, life: 1 });
      }
      if (text) floaters.push({ x, y: y - 10, text, col: "#FFFBEB", life: 1.15 });
    }

    function updateHud() {
      const sEl = container.querySelector("#sk-score");
      const bEl = container.querySelector("#sk-best");
      const nxImg = container.querySelector("#sk-next-img");
      const ov = container.querySelector("#sk-overlay");
      if (sEl) sEl.textContent = String(score);
      if (bEl) bEl.textContent = String(best);
      if (nxImg) nxImg.src = helpers.assetUrl(`/content/flashcards/tu-lieu/images/topics/Fruits/${SUIKA_FRUITS[nextType].file}.svg`);
      if (ov) {
        if (state === "over") {
          ov.style.display = "flex";
          ov.innerHTML = `<div class="k34-overlay-stars">🍉 ⭐ 🍓</div>
            <h2>${helpers.esc(helpers.t(`Thùng đầy rồi! Đạt ${score} điểm!`, `Crate Full! Score: ${score}`))}</h2>
            <p>${helpers.esc(helpers.t(`Kỷ lục cao nhất: ${best} điểm`, `Best Score: ${best}`))}</p>
            <button class="k34-btn is-primary" data-sk-act="restart">🔄 ${helpers.esc(helpers.t("Chơi lại ngay!", "Play Again!"))}</button>`;
        } else ov.style.display = "none";
      }
    }

    function stepPhysics() {
      if (state !== "play") return;
      if (dropCooldown > 0) dropCooldown--;

      // Trọng lực & tường thùng
      for (const b of balls) {
        b.age++;
        b.vy += 0.36;
        b.vx *= 0.992;
        b.x += b.vx;
        b.y += b.vy;
        if (b.x - b.r < BOX_L) { b.x = BOX_L + b.r; b.vx = Math.abs(b.vx) * 0.35; }
        if (b.x + b.r > BOX_R) { b.x = BOX_R - b.r; b.vx = -Math.abs(b.vx) * 0.35; }
        if (b.y + b.r > BOX_B) { b.y = BOX_B - b.r; b.vy = -Math.abs(b.vy) * 0.25; b.vx *= 0.92; }
      }

      // 4 vòng giải va chạm mượt + ghép 2 quả giống nhau!
      const mergedIdx = new Set();
      const spawned = [];
      for (let iter = 0; iter < 4; iter++) {
        for (let i = 0; i < balls.length; i++) {
          if (mergedIdx.has(i)) continue;
          for (let j = i + 1; j < balls.length; j++) {
            if (mergedIdx.has(j)) continue;
            const a = balls[i], b = balls[j];
            const dx = b.x - a.x, dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const minD = a.r + b.r;
            if (dist < minD) {
              if (iter === 0 && a.lvl === b.lvl && a.lvl < SUIKA_FRUITS.length - 1) {
                mergedIdx.add(i); mergedIdx.add(j);
                const nl = a.lvl + 1;
                const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
                spawned.push({ x: mx, y: my, vx: (a.vx + b.vx) * 0.3, vy: -2.2, lvl: nl, r: radOf(nl), age: 0 });
                const pts = SUIKA_FRUITS[nl].pts;
                score += pts;
                if (score > best) { best = score; saveBest("kidplus_suika_best", best); }
                spawnJuice(mx, my, SUIKA_FRUITS[nl].col, nl === 9 ? "🍉 DƯA HẤU +200!" : `+${pts} ✨`);
                helpers.playUrl(S.SFX(nl >= 7 ? "hooray" : (nl >= 4 ? "star2" : "bubble_pop")), true);
                if (score >= 120) {
                  S.markLevelDone(helpers.activeId, "kids34_fruit_merge", score >= 600 ? 3 : score >= 300 ? 2 : 1);
                  helpers.onPackProgress("kids34_fruit_merge", S.doneLevelCount(helpers.activeId, "kids34_fruit_merge"), 3);
                }
                updateHud();
                continue;
              }
              const overlap = (minD - dist) * 0.52;
              const nx = dx / dist, ny = dy / dist;
              a.x -= nx * overlap; a.y -= ny * overlap;
              b.x += nx * overlap; b.y += ny * overlap;
              const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
              const vn = rvx * nx + rvy * ny;
              if (vn < 0) {
                const imp = -vn * 0.58;
                a.vx -= imp * nx; a.vy -= imp * ny;
                b.vx += imp * nx; b.vy += imp * ny;
              }
              // Giữ lại trong tường
              if (a.x - a.r < BOX_L) a.x = BOX_L + a.r;
              if (a.x + a.r > BOX_R) a.x = BOX_R - a.r;
              if (a.y + a.r > BOX_B) a.y = BOX_B - a.r;
              if (b.x - b.r < BOX_L) b.x = BOX_L + b.r;
              if (b.x + b.r > BOX_R) b.x = BOX_R - b.r;
              if (b.y + b.r > BOX_B) b.y = BOX_B - b.r;
            }
          }
        }
      }
      if (mergedIdx.size) {
        balls = balls.filter((_, idx) => !mergedIdx.has(idx)).concat(spawned);
      }

      // Kiểm tra tràn miệng thùng (quả cũ > 60 khung hình chạm vạch đỏ)
      const overflow = balls.some((b) => b.age > 65 && (b.y - b.r) < BOX_T + 8);
      if (overflow) {
        overLineFrames++;
        if (overLineFrames > 90) {
          state = "over";
          helpers.playUrl(S.SFX("boom"), true);
          updateHud();
        }
      } else {
        overLineFrames = Math.max(0, overLineFrames - 2);
      }
    }

    function drawFruitCircle(x, y, r, lvl) {
      const f = SUIKA_FRUITS[lvl];
      const im = imgs[lvl];
      ctx.save();
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
      g.addColorStop(0, "#FFFFFF");
      g.addColorStop(0.55, f.col + "55");
      g.addColorStop(1, f.col);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2.6; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
      if (im && im.complete && im.naturalWidth > 0) {
        ctx.drawImage(im, x - r * 0.84, y - r * 0.84, r * 1.68, r * 1.68);
      }
      ctx.restore();
    }

    function loop() {
      rafId = requestAnimationFrame(loop);
      if (!ctx) return;
      stepPhysics();

      // Nền vườn trái cây nắng ấm
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#E0F2FE"); bg.addColorStop(0.4, "#FEF9C3"); bg.addColorStop(1, "#FED7AA");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Thùng gỗ ấm cúng
      ctx.fillStyle = "rgba(255, 251, 235, 0.86)";
      ctx.beginPath(); ctx.roundRect(BOX_L, BOX_T, BOX_R - BOX_L, BOX_B - BOX_T, [0, 0, 22, 22]); ctx.fill();

      // Vạch giới hạn trên cùng
      ctx.strokeStyle = overLineFrames > 15 ? "#EF4444" : "rgba(245, 158, 11, 0.55)";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(BOX_L, BOX_T + 8); ctx.lineTo(BOX_R, BOX_T + 8); ctx.stroke();
      ctx.setLineDash([]);

      // Tia ngắm & quả sắp thả
      if (state === "play" && dropCooldown <= 10) {
        const cr = radOf(curType);
        const ax = Math.max(BOX_L + cr + 2, Math.min(BOX_R - cr - 2, aimX));
        ctx.strokeStyle = "rgba(249, 115, 22, 0.45)";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(ax, BOX_T - 10); ctx.lineTo(ax, BOX_B); ctx.stroke();
        ctx.setLineDash([]);
        drawFruitCircle(ax, 38, Math.min(28, cr), curType);
      }

      // Vẽ toàn bộ trái cây
      balls.forEach((b) => drawFruitCircle(b.x, b.y, b.r, b.lvl));

      // Viền thùng gỗ 3D
      ctx.strokeStyle = "#B45309";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(BOX_L, BOX_T); ctx.lineTo(BOX_L, BOX_B - 14);
      ctx.quadraticCurveTo(BOX_L, BOX_B, BOX_L + 14, BOX_B);
      ctx.lineTo(BOX_R - 14, BOX_B);
      ctx.quadraticCurveTo(BOX_R, BOX_B, BOX_R, BOX_B - 14);
      ctx.lineTo(BOX_R, BOX_T);
      ctx.stroke();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.life -= 0.04;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.2; fl.life -= 0.025;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, fl.life);
        ctx.font = "900 18px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#78350F"; ctx.lineWidth = 4; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = "#FEF08A"; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;
    }

    function buildUI() {
      const { t, esc, assetUrl } = helpers;
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-sk-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      const evoHtml = SUIKA_FRUITS.map((f) => `<div class="sk-evo-it" title="${esc(f.vi)}"><img src="${assetUrl(`/content/flashcards/tu-lieu/images/topics/Fruits/${f.file}.svg`)}" alt=""></div>`).join(`<span class="sk-evo-arr">›</span>`);

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <span class="k34-badge is-gold">🍉 <b id="sk-score">${score}</b></span>
            <span class="k34-badge">🏆 <b id="sk-best">${best}</b></span>
          </div>
          <div class="k34-top-group">
            ${bgmHtml("data-sk-act", helpers)}
            <button class="k34-btn" data-sk-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="fm-stage is-suika is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_suika_orchard_v15.jpg")}')">
          <div class="sk-arena">
            <div class="sk-canvas-box">
              <canvas id="sk-canvas" class="sk-canvas" style="aspect-ratio:${W}/${H}"></canvas>
              <div class="k34-overlay" id="sk-overlay" style="display:none"></div>
            </div>
            <div class="sk-side">
              <div class="sk-next-card">
                <span>🔮 ${esc(t("Quả tiếp theo", "Next Fruit"))}</span>
                <img id="sk-next-img" src="${assetUrl(`/content/flashcards/tu-lieu/images/topics/Fruits/${SUIKA_FRUITS[nextType].file}.svg`)}" alt="">
              </div>
              <div class="bb-tip-box" style="background:rgba(255,255,255,0.88);color:#78350f;border-color:#fcd34d">🍉 ${esc(t("Di chuột hoặc chạm vào vị trí muốn thả quả! Hai quả giống nhau chạm nhau sẽ ghép thành quả TO hơn cho tới 🍉 Dưa Hấu khổng lồ!", "Move or tap to drop! Matching fruits merge into bigger ones up to the Giant Watermelon!"))}</div>
              <div class="sk-evo-box">
                <b>🌱 ${esc(t("Bảng tiến hóa trái cây", "Evolution Order"))}</b>
                <div class="sk-evo-row">${evoHtml}</div>
              </div>
            </div>
          </div>
        </div>
      </div>`;

      const cv = container.querySelector("#sk-canvas");
      ctx = setupHiDpi(cv, W, H);
      const setAim = (clientX) => {
        const rect = cv.getBoundingClientRect();
        aimX = ((clientX - rect.left) / Math.max(1, rect.width)) * W;
      };
      cv.addEventListener("pointermove", (e) => setAim(e.clientX));
      cv.addEventListener("pointerdown", (e) => { setAim(e.clientX); dropFruit(); });
      updateHud();
    }

    container.onclick = (ev) => {
      const dBtn = ev.target.closest("[data-sk-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.skDiff); buildUI(); resetSuika(); return; }
      const aBtn = ev.target.closest("[data-sk-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.skAct;
      if (act === "restart") resetSuika();
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    buildUI();
    resetSuika();
    rafId = requestAnimationFrame(loop);
  }

  // =====================================================================
  // GAME 3: 🔨 ĐẬP CHUỘT CHŨI VƯỜN XANH (WHACK-A-MOLE · 3 CHẾ ĐỘ · 45S)
  // =====================================================================
  function mountWhackMole(container, helpers) {
    S.cleanup();
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ",   en: "🌱 Easy",   spawnMs: 920, stayMs: 1650, maxUp: 2 },
      { id: "med",  vi: "⭐ Vừa",  en: "⭐ Medium", spawnMs: 650, stayMs: 1200, maxUp: 3 },
      { id: "hard", vi: "🔥 Khó",  en: "🔥 Hard",   spawnMs: 460, stayMs: 880,  maxUp: 4 }
    ];

    let diffIdx = 0;
    let holes = Array.from({ length: 9 }, () => ({ active: false, kind: "mole", whacked: false, timer: 0 }));
    let score = 0;
    let best = loadBest("kidplus_mole_best");
    let combo = 0;
    let timeLeft = 45;
    let playing = false;
    let finished = false;
    let spawnIv = 0;
    let secIv = 0;

    function clearTimers() {
      clearInterval(spawnIv); spawnIv = 0;
      clearInterval(secIv); secIv = 0;
      holes.forEach((h) => { clearTimeout(h.timer); h.timer = 0; h.active = false; h.whacked = false; });
    }

    function startRound() {
      clearTimers();
      score = 0; combo = 0; timeLeft = 45; playing = true; finished = false;
      draw();
      const cfg = DIFFS[diffIdx];
      spawnOne();
      spawnIv = setInterval(spawnOne, cfg.spawnMs);
      secIv = setInterval(() => {
        if (!playing) return;
        timeLeft -= 1;
        const tEl = container.querySelector("#wm-time");
        if (tEl) tEl.textContent = timeLeft + "s";
        const bar = container.querySelector("#wm-time-fill");
        if (bar) bar.style.width = Math.max(0, Math.min(100, (timeLeft / 45) * 100)) + "%";
        if (timeLeft <= 0) {
          playing = false; finished = true;
          clearTimers();
          if (score > best) { best = score; saveBest("kidplus_mole_best", best); }
          if (score >= 80) {
            S.markLevelDone(helpers.activeId, "kids34_whack_mole", score >= 260 ? 3 : score >= 160 ? 2 : 1);
            helpers.onPackProgress("kids34_whack_mole", S.doneLevelCount(helpers.activeId, "kids34_whack_mole"), 3);
          }
          helpers.playUrl(S.SFX("hooray"), true);
          draw();
        }
      }, 1000);
    }

    function spawnOne() {
      if (!playing) return;
      const cfg = DIFFS[diffIdx];
      const upCount = holes.filter((h) => h.active).length;
      if (upCount >= cfg.maxUp) return;
      const free = holes.map((h, i) => (h.active ? -1 : i)).filter((i) => i >= 0);
      if (!free.length) return;
      const idx = free[Math.floor(Math.random() * free.length)];
      const roll = Math.random();
      const kind = roll < 0.14 ? "gold" : (roll < 0.24 ? "bomb" : (roll < 0.31 ? "clock" : "mole"));
      const h = holes[idx];
      h.active = true; h.kind = kind; h.whacked = false;
      updateHoleEl(idx);
      const stay = kind === "gold" ? Math.round(cfg.stayMs * 0.78) : cfg.stayMs;
      h.timer = setTimeout(() => {
        if (!h.active) return;
        if (!h.whacked && (h.kind === "mole" || h.kind === "gold")) combo = 0;
        h.active = false; h.whacked = false;
        updateHoleEl(idx);
      }, stay);
    }

    function moleVisual(kind) {
      if (kind === "gold") return `<div class="wm-crit is-gold"><span>👑</span><b>🐹</b></div>`;
      if (kind === "bomb") return `<div class="wm-crit is-bomb"><b>💣</b></div>`;
      if (kind === "clock") return `<div class="wm-crit is-clock"><b>⏰</b><span>+5s</span></div>`;
      return `<div class="wm-crit is-mole"><b>🐹</b></div>`;
    }

    function updateHoleEl(idx) {
      const btn = container.querySelector(`[data-wm-hole="${idx}"]`);
      if (!btn) return;
      const h = holes[idx];
      btn.classList.toggle("is-up", h.active);
      btn.classList.toggle("is-whacked", h.whacked);
      const slot = btn.querySelector(".wm-pop-slot");
      if (slot) slot.innerHTML = h.active ? moleVisual(h.kind) : "";
    }

    function hitHole(idx) {
      if (!playing) return;
      const h = holes[idx];
      if (!h || !h.active || h.whacked) return;
      h.whacked = true;
      clearTimeout(h.timer);

      let popTxt = "+10 💥";
      let popCol = "#FEF08A";
      if (h.kind === "bomb") {
        score = Math.max(0, score - 15);
        combo = 0;
        popTxt = "💥 -15!";
        popCol = "#FCA5A5";
        helpers.playUrl(S.SFX("boom"), true);
      } else if (h.kind === "clock") {
        timeLeft = Math.min(60, timeLeft + 5);
        popTxt = "⏰ +5 GIÂY!";
        popCol = "#67E8F9";
        helpers.playUrl(S.SFX("star2"), true);
      } else {
        combo += 1;
        const pts = (h.kind === "gold" ? 30 : 10) + (combo >= 5 ? 5 : 0);
        score += pts;
        popTxt = h.kind === "gold" ? `👑 +${pts}!` : (combo >= 5 ? `🔥 +${pts} x${combo}` : `🔨 +${pts}!`);
        helpers.playUrl(S.SFX(h.kind === "gold" ? "star2" : "bubble_pop"), true);
      }
      if (score > best) { best = score; saveBest("kidplus_mole_best", best); }

      const sEl = container.querySelector("#wm-score");
      const bEl = container.querySelector("#wm-best");
      const cEl = container.querySelector("#wm-combo");
      if (sEl) sEl.textContent = String(score);
      if (bEl) bEl.textContent = String(best);
      if (cEl) cEl.textContent = `🔥 x${combo}`;

      const btn = container.querySelector(`[data-wm-hole="${idx}"]`);
      if (btn) {
        const fx = document.createElement("span");
        fx.className = "wm-hit-fx";
        fx.style.color = popCol;
        fx.textContent = popTxt;
        btn.appendChild(fx);
        setTimeout(() => fx.remove(), 580);
      }
      updateHoleEl(idx);
      setTimeout(() => { h.active = false; h.whacked = false; updateHoleEl(idx); }, 230);
    }

    function draw() {
      const { t, esc } = helpers;
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-wm-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      const holesHtml = holes.map((h, i) => `<button class="wm-hole${h.active ? " is-up" : ""}" data-wm-hole="${i}">
        <div class="wm-pop-slot">${h.active ? moleVisual(h.kind) : ""}</div>
        <div class="wm-mound"></div>
      </button>`).join("");

      const overlay = !playing ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">${finished ? "🏆 🔨 🏆" : "🐹 👑 ⏰"}</div>
        <h2>${esc(finished ? t(`Hết giờ! Đạt ${score} điểm!`, `Time's Up! Score: ${score}`) : t("Đập Chuột Chũi Siêu Vui!", "Whack-a-Mole Meadow!"))}</h2>
        <p>${esc(finished ? t(`Kỷ lục cao nhất: ${best} điểm · Bấm chơi tiếp phá kỷ lục nào!`, `Best Score: ${best}`) : t("Đập 🐹 (+10), 👑 Chuột Vàng (+30), ⏰ Đồng Hồ (+5 giây) — nhớ né 💣 Quả Bom nhé!", "Whack 🐹 (+10), 👑 Gold (+30), ⏰ Clock (+5s) — avoid 💣 Bombs!"))}</p>
        <button class="k34-btn is-primary" data-wm-act="start">🔨 ${esc(finished ? t("Chơi ván mới!", "Play Again!") : t("Bắt đầu đập chuột!", "Start Game!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <span class="k34-badge is-gold">⭐ <b id="wm-score">${score}</b></span>
            <span class="k34-badge">🏆 <b id="wm-best">${best}</b></span>
            <span class="k34-badge" style="background:#ffe4e6;color:#be123c" id="wm-combo">🔥 x${combo}</span>
            <span class="k34-badge" style="background:#e0f2fe;color:#0369a1">⏱️ <b id="wm-time">${timeLeft}s</b></span>
          </div>
          <div class="k34-top-group">
            ${bgmHtml("data-wm-act", helpers)}
            <button class="k34-btn" data-wm-act="start">🔄 ${esc(t("Chơi lại", "Restart"))}</button>
          </div>
        </div>
        <div class="fm-stage is-whack is-whack-3d" style="--wm-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_whack_meadow_v13.jpg")}')">
          <div class="wm-time-track"><div class="wm-time-fill" id="wm-time-fill" style="width:${Math.min(100, (timeLeft / 45) * 100)}%"></div></div>
          <div class="wm-grid">${holesHtml}</div>
          ${overlay}
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const hBtn = ev.target.closest("[data-wm-hole]");
      if (hBtn) { hitHole(Number(hBtn.dataset.wmHole)); return; }
      const dBtn = ev.target.closest("[data-wm-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.wmDiff); startRound(); return; }
      const aBtn = ev.target.closest("[data-wm-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.wmAct;
      if (act === "start") startRound();
      else if (act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
    };

    S.setCleanup(() => { clearTimers(); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    draw();
  }

  // =====================================================================
  // GAME 4: 🃏 LẬT THẺ SIÊU TRÍ NHỚ (3D FLIP · 5 CHỦ ĐỀ · 3 CHẾ ĐỘ · GỢI Ý)
  // =====================================================================
  function mountMemoryFlip(container, helpers) {
    S.cleanup();
    const DIFFS = [
      { id: "easy", vi: "🌱 Dễ (6 cặp)",  en: "🌱 Easy (6)",   pairs: 6,  cols: 4 },
      { id: "med",  vi: "⭐ Vừa (8 cặp)", en: "⭐ Med (8)",    pairs: 8,  cols: 4 },
      { id: "hard", vi: "🔥 Khó (10 cặp)",en: "🔥 Hard (10)",  pairs: 10, cols: 5 }
    ];
    const THEMES = [
      { id: "animals",  vi: "🐾 Con vật",      en: "🐾 Animals" },
      { id: "fruits",   vi: "🍎 Trái cây",     en: "🍎 Fruits" },
      { id: "vehicles", vi: "🚗 Xe cộ",        en: "🚗 Vehicles" },
      { id: "ocean",    vi: "🦕 Biển & Khủng long", en: "🦕 Ocean & Dino" },
      { id: "mixed",    vi: "🌈 Hỗn hợp 800+", en: "🌈 Mixed 800+" }
    ];

    let diffIdx = 0;
    let themeId = "animals";
    let cards = [];
    let flipped = [];
    let locked = false;
    let moves = 0;
    let matched = 0;
    let combo = 0;
    let peekIds = new Set();
    let won = false;
    let timers = [];

    const addTimer = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); };
    const clearAll = () => { timers.forEach(clearTimeout); timers = []; };

    function pickPool() {
      const rb = S.getRichBank();
      if (themeId === "fruits") return rb.fruits && rb.fruits.length >= 10 ? rb.fruits : S.BANK.fruits;
      if (themeId === "vehicles") return rb.vehicles && rb.vehicles.length >= 10 ? rb.vehicles : S.BANK.vehicles;
      if (themeId === "ocean") return [...(rb.ocean || []), ...(rb.dinos || [])];
      if (themeId === "mixed") return rb.mixed && rb.mixed.length >= 12 ? rb.mixed : rb.animals;
      return rb.animals && rb.animals.length >= 10 ? rb.animals : S.BANK.animals;
    }

    function initMemory() {
      clearAll();
      const cfg = DIFFS[diffIdx];
      const chosen = S.shuffle(pickPool()).slice(0, cfg.pairs);
      const deck = [];
      chosen.forEach((it, idx) => {
        deck.push({ uid: idx * 2, pairId: it.id, item: it, open: false, done: false });
        deck.push({ uid: idx * 2 + 1, pairId: it.id, item: it, open: false, done: false });
      });
      cards = S.shuffle(deck);
      flipped = []; locked = false; moves = 0; matched = 0; combo = 0; wrongStreak = 0; won = false;
      peekIds.clear();
      draw();
    }
    let wrongStreak = 0;

    function flipCard(idx) {
      if (locked || won) return;
      const c = cards[idx];
      if (!c || c.open || c.done) return;
      c.open = true;
      flipped.push(idx);
      helpers.playUrl(S.SFX("cards"), true);
      S.speakItem(helpers, c.item);
      draw();

      if (flipped.length === 2) {
        moves += 1;
        const [i1, i2] = flipped;
        const a = cards[i1], b = cards[i2];
        if (a.pairId === b.pairId) {
          a.done = true; b.done = true;
          flipped = [];
          matched += 1;
          combo += 1;
          wrongStreak = 0;
          helpers.playUrl(S.SFX("star2"), true);
          if (matched >= DIFFS[diffIdx].pairs) {
            won = true;
            S.markLevelDone(helpers.activeId, "kids34_memory_flip", DIFFS[diffIdx].id);
            helpers.onPackProgress("kids34_memory_flip", S.doneLevelCount(helpers.activeId, "kids34_memory_flip"), 3);
            addTimer(() => { helpers.playUrl(S.SFX("hooray"), true); draw(); }, 340);
          } else {
            draw();
          }
        } else {
          locked = true;
          combo = 0;
          wrongStreak += 1;
          addTimer(() => {
            a.open = false; b.open = false;
            flipped = []; locked = false;
            draw();
            if (wrongStreak >= 3) {
              wrongStreak = 0;
              addTimer(() => {
                if (won || locked) return;
                doPeekHint();
                if (helpers.lang !== "en") helpers.playUrl("/app/voices/vi/hint_glow.mp3", false);
              }, 260);
            }
          }, 760);
        }
      }
    }

    function doPeekHint() {
      if (locked || won) return;
      const openUnmatched = cards.filter((c) => !c.done && !c.open);
      if (openUnmatched.length < 2) return;
      const pick = openUnmatched[0];
      const pair = cards.filter((c) => c.pairId === pick.pairId && !c.done);
      peekIds = new Set(pair.map((c) => c.uid));
      helpers.playUrl(S.SFX("hint"), true);
      draw();
      addTimer(() => { peekIds.clear(); draw(); }, 1150);
    }

    function draw() {
      const { t, esc, assetUrl } = helpers;
      const cfg = DIFFS[diffIdx];
      const dBtns = DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-mf-diff="${i}">${esc(t(d.vi, d.en))}</button>`).join("");
      const tOpts = THEMES.map((th) => `<option value="${th.id}"${themeId === th.id ? " selected" : ""}>${esc(t(th.vi, th.en))}</option>`).join("");

      const cardsHtml = cards.map((c, idx) => {
        const show = c.open || c.done || peekIds.has(c.uid);
        const cls = ["mf-card", show ? "is-open" : "", c.done ? "is-done" : "", peekIds.has(c.uid) ? "is-peek" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-mf-idx="${idx}" ${c.done ? "disabled" : ""}>
          <div class="mf-inner">
            <div class="mf-face mf-back"><span>★</span></div>
            <div class="mf-face mf-front">
              <img src="${assetUrl(c.item.img)}" alt="">
              <span>${esc(t(c.item.vi, c.item.en))}</span>
            </div>
          </div>
        </button>`;
      }).join("");

      const stars = moves <= cfg.pairs + 4 ? "★★★" : (moves <= cfg.pairs * 2 ? "★★☆" : "★☆☆");
      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">${stars}</div>
        <h2>🃏 ${esc(t(`Xuất sắc! Hoàn thành ${cfg.pairs} cặp trong ${moves} lượt lật!`, `Awesome! Cleared ${cfg.pairs} pairs in ${moves} flips!`))}</h2>
        <p>${esc(t("Trí nhớ siêu đỉnh! Thử tăng lên chế độ cao hơn nhé!", "Super memory! Try a higher difficulty!"))}</p>
        <button class="k34-btn is-primary" data-mf-act="restart">🔄 ${esc(t("Chơi ván mới!", "Play Again!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">${dBtns}</div>
            <select class="pr-select" id="mf-theme-sel">${tOpts}</select>
            <span class="k34-badge is-gold">⭐ ${matched}/${cfg.pairs}</span>
            <span class="k34-badge">🔄 ${moves} ${esc(t("lượt", "flips"))}</span>
            ${combo >= 2 ? `<span class="k34-badge" style="background:#ffe4e6;color:#be123c">🔥 x${combo}</span>` : ""}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-mf-act="hint">💡 ${esc(t("Gợi ý lật nhanh", "Peek Hint"))}</button>
            ${bgmHtml("data-mf-act", helpers)}
            <button class="k34-btn" data-mf-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="fm-stage is-memory">
          <div class="mf-grid" style="--mf-cols:${cfg.cols}">${cardsHtml}</div>
          ${overlay}
        </div>
      </div>`;

      const sel = container.querySelector("#mf-theme-sel");
      if (sel) sel.onchange = () => { themeId = sel.value; initMemory(); };
    }

    container.onclick = (ev) => {
      const cBtn = ev.target.closest("[data-mf-idx]");
      if (cBtn) { flipCard(Number(cBtn.dataset.mfIdx)); return; }
      const dBtn = ev.target.closest("[data-mf-diff]");
      if (dBtn) { diffIdx = Number(dBtn.dataset.mfDiff); initMemory(); return; }
      const aBtn = ev.target.closest("[data-mf-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.mfAct;
      if (act === "restart") initMemory();
      else if (act === "hint") doPeekHint();
      else if (act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
    };

    S.setCleanup(() => { clearAll(); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    initMemory();
  }

  // =====================================================================
  // ĐĂNG KÝ 4 SIÊU PHẨM PHỔ BIẾN VÀO KHO CẢ NHÀ & NGƯỜI LỚN
  // =====================================================================
  G.registerGame({
    id: "kids34_tetris",
    subject: "cungchoi",
    kind: "tetris-neon",
    mechanic: "puzzle",
    family: true,
    title: { vi: "Xếp Gạch Tetris Neon · 3 Tốc Độ", en: "Neon Rainbow Tetris" },
    tag: { vi: "Huyền thoại #1 · Gợi ý bóng rơi", en: "#1 Classic · Ghost Preview" },
    desc: {
      vi: "Trò Xếp Gạch Tetris huyền thoại mọi thời đại! Có khung bóng rơi gợi ý cực dễ căn, Giữ khối, 3 tốc độ & phím bấm to cho iPad!",
      en: "The legendary Tetris puzzle with Ghost landing preview, Hold piece, 3 speeds & big touch controls!"
    },
    bg: "#EDE9FE",
    cardBg: "#F5F3FF",
    accent: "#7C3AED",
    thumb: "/app/ui/kids34_tetris.svg",
    cursor: "🧱"
  }, mountTetris);

  G.registerGame({
    id: "kids34_fruit_merge",
    subject: "cungchoi",
    kind: "fruit-merge",
    mechanic: "physics",
    family: true,
    title: { vi: "Ghép Quả Dưa Hấu · Suika Game", en: "Watermelon Suika Merge" },
    tag: { vi: "Siêu hot toàn cầu · 10 trái cây", en: "Viral Hit · 10 Fruits" },
    desc: {
      vi: "Game Ghép Dưa Hấu Suika cực gây nghiện cho cả người lớn lẫn trẻ em! Thả 2 quả giống nhau ghép thành quả to hơn cho tới 🍉 Dưa Hấu khổng lồ!",
      en: "Viral Suika Watermelon physics game! Drop matching fruits to merge all the way to a Giant Watermelon!"
    },
    bg: "#FFEDD5",
    cardBg: "#FFF7ED",
    accent: "#F97316",
    thumb: "/app/ui/kids34_fruit_merge.svg",
    cursor: "🍉"
  }, mountFruitMerge);

  G.registerGame({
    id: "kids34_whack_mole",
    subject: "cungchoi",
    kind: "whack-mole",
    mechanic: "arcade",
    family: true,
    title: { vi: "Đập Chuột Chũi Vườn Xanh", en: "Whack-a-Mole Meadow" },
    tag: { vi: "Siêu vui · Chuột Vàng +30", en: "Family Fun · 3 Speeds" },
    desc: {
      vi: "Đập chuột chũi tinh nghịch, săn 👑 Chuột Vàng +30, ⏰ Đồng Hồ +5 giây và né 💣 Quả Bom trong khu vườn 3D siêu vui nhộn!",
      en: "Hilarious Whack-a-Mole arcade with Gold Moles, Bonus Clocks, Bombs & 3 difficulty speeds!"
    },
    bg: "#DCFCE7",
    cardBg: "#F0FDF4",
    accent: "#16A34A",
    thumb: "/app/ui/kids34_whack_mole.svg",
    cursor: "🔨"
  }, mountWhackMole);

  G.registerGame({
    id: "kids34_memory_flip",
    subject: "cungchoi",
    kind: "memory-flip",
    mechanic: "memory",
    family: true,
    title: { vi: "Lật Thẻ Siêu Trí Nhớ 3D", en: "3D Super Memory Flip" },
    tag: { vi: "5 chủ đề · Dễ/Vừa/Khó · Gợi ý", en: "5 Themes · 3 Modes" },
    desc: {
      vi: "Lật thẻ 3D siêu mượt rèn trí nhớ cho bé và thi tốc độ cho cả nhà! Hình ảnh to rõ, đọc tên từng hình và có nút Gợi ý lật nhanh!",
      en: "Smooth 3D Memory Flip with big crisp pictures, 5 themes, 3 difficulties & Peek Hint!"
    },
    bg: "#FCE7F3",
    cardBg: "#FDF2F8",
    accent: "#EC4899",
    thumb: "/app/ui/kids34_memory_flip.svg",
    cursor: "🃏"
  }, mountMemoryFlip);
})();
