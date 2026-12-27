/* =====================================================================
   KIDPlus — Bộ 5 Trò Chơi Giải Trí Kinh Điển Cho Cả Người Lớn & Gia Đình
   1. ❌⭕ Cờ Ca-rô 5 Quân (Bàn gỗ Goban · AI thông minh & 2 Người Chơi)
   2. 💣 Dò Mìn Cổ Điển (Console LED · 3 cấp độ · Mở nhanh · Cắm cờ)
   3. 🐍 Rắn Săn Mồi Hoa Quả (Vườn Đom Đóm HiDPI · 3 tốc độ · Xuyên tường)
   4. 🧱 Phá Gạch Cầu Vồng (Ngân Hà Neon · 6 màn · Đa bóng x3 · Bóng lửa)
   5. 🐦 Chim Bay Vượt Ống (Bầu Trời 3 Lớp Parallax · 4 nhân vật · Huy chương)
   Tất cả tích hợp 5 bản nhạc nền Người Lớn/Arcade riêng + nút Đổi/Tắt nhạc!
   Chạy 100% offline (file://), mượt trên máy tính, iPad và điện thoại.
   ===================================================================== */
(function () {
  "use strict";

  const G = window.KIDPLUS_KIDS34_GAMES;
  const S = window.KIDPLUS_KIDS34_SHARED;
  if (!G || !S) return;

  function loadBest(key, fallback) {
    try {
      const v = Number(localStorage.getItem(key));
      return Number.isFinite(v) && v > 0 ? v : (fallback || 0);
    } catch (e) {
      return fallback || 0;
    }
  }
  function saveBest(key, val) {
    try { localStorage.setItem(key, String(val)); } catch (e) {}
  }

  function setupHiDpiCanvas(canvas, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function bgmButtonsHtml(actAttr, helpers) {
    const on = S.isGameBgmOn ? S.isGameBgmOn() : true;
    const trName = S.currentBgmName ? S.currentBgmName() : "Nhạc nền";
    return `<button class="k34-btn aa-bgm-btn${on ? " is-on" : ""}" ${actAttr}="bgm-toggle" title="${helpers.esc(helpers.t("Bật / tắt nhạc nền", "Toggle BGM"))}">${on ? "🔊" : "🔇"}</button>
      <button class="k34-btn aa-bgm-track" ${actAttr}="bgm-next" title="${helpers.esc(helpers.t("Đổi bản nhạc nền", "Switch BGM track"))}">🎵 ${helpers.esc(trName)}</button>`;
  }

  // =====================================================================
  // GAME 1: ❌⭕ CỜ CA-RÔ 5 QUÂN (BÀN GỖ GOBAN · AI THÔNG MINH & 2 NGƯỜI)
  // =====================================================================
  function mountCaro(container, helpers) {
    S.cleanup();
    const SIZE = 11;
    const HOSHI = new Set(["2,2", "2,8", "5,5", "8,2", "8,8"]);
    let mode = "ai-hard"; // "ai-easy" | "ai-hard" | "2p"
    let board = [];
    let turn = "X";
    let winner = "";
    let winCells = [];
    let history = [];
    let lastMove = null;
    let aiThinking = false;
    let aiTimer = 0;
    let scores = { X: 0, O: 0, draw: 0 };

    function resetBoard() {
      clearTimeout(aiTimer);
      aiThinking = false;
      board = Array.from({ length: SIZE }, () => Array(SIZE).fill(""));
      turn = "X";
      winner = "";
      winCells = [];
      history = [];
      lastMove = null;
    }

    const DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];

    function findWinLine(r, c, mark) {
      for (const [dr, dc] of DIRS) {
        const line = [[r, c]];
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] === mark) {
          line.push([nr, nc]);
          nr += dr; nc += dc;
        }
        nr = r - dr; nc = c - dc;
        while (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] === mark) {
          line.unshift([nr, nc]);
          nr -= dr; nc -= dc;
        }
        if (line.length >= 5) return line;
      }
      return null;
    }

    function scoreLineAt(r, c, mark) {
      let total = 0;
      for (const [dr, dc] of DIRS) {
        let count = 1, openEnds = 0;
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] === mark) { count++; nr += dr; nc += dc; }
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] === "") openEnds++;
        nr = r - dr; nc = c - dc;
        while (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] === mark) { count++; nr -= dr; nc -= dc; }
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] === "") openEnds++;

        if (count >= 5) total += 120000;
        else if (count === 4 && openEnds === 2) total += 24000;
        else if (count === 4 && openEnds === 1) total += 5200;
        else if (count === 3 && openEnds === 2) total += 3800;
        else if (count === 3 && openEnds === 1) total += 540;
        else if (count === 2 && openEnds === 2) total += 340;
        else if (count === 2 && openEnds === 1) total += 75;
        else if (openEnds === 2) total += 16;
      }
      return total;
    }

    function pickAiMove() {
      const candidates = [];
      const center = (SIZE - 1) / 2;
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          if (board[r][c] !== "") continue;
          let near = false;
          for (let dr = -2; dr <= 2 && !near; dr++) {
            for (let dc = -2; dc <= 2 && !near; dc++) {
              const nr = r + dr, nc = c + dc;
              if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc] !== "") near = true;
            }
          }
          if (!near && history.length > 0) continue;
          const atk = scoreLineAt(r, c, "O");
          const def = scoreLineAt(r, c, "X");
          const centerBias = 14 - (Math.abs(r - center) + Math.abs(c - center));
          const noise = mode === "ai-easy" ? Math.random() * 1400 : Math.random() * 18;
          candidates.push({ r, c, score: Math.max(atk * 1.08, def * 1.03) + atk * 0.25 + def * 0.22 + centerBias + noise });
        }
      }
      if (!candidates.length) return { r: Math.floor(SIZE / 2), c: Math.floor(SIZE / 2) };
      candidates.sort((a, b) => b.score - a.score);
      if (mode === "ai-easy" && candidates.length > 2 && candidates[0].score < 4000) {
        return candidates[Math.floor(Math.random() * Math.min(3, candidates.length))];
      }
      return candidates[0];
    }

    function placeMark(r, c) {
      if (winner || board[r][c] !== "") return false;
      board[r][c] = turn;
      lastMove = { r, c };
      history.push({ r, c, mark: turn });
      helpers.playUrl(S.SFX("tap"), true);

      const line = findWinLine(r, c, turn);
      if (line) {
        winner = turn;
        winCells = line;
        scores[turn] += 1;
        if (turn === "X") {
          S.markLevelDone(helpers.activeId, "kids34_caro", mode);
          helpers.onPackProgress("kids34_caro", S.doneLevelCount(helpers.activeId, "kids34_caro"), 3);
        }
        helpers.playUrl(S.SFX(turn === "X" || mode === "2p" ? "hooray" : "fail"), true);
        draw();
        return true;
      }
      if (history.length >= SIZE * SIZE) {
        winner = "DRAW";
        scores.draw += 1;
        draw();
        return true;
      }
      turn = turn === "X" ? "O" : "X";
      draw();

      if (mode !== "2p" && turn === "O" && !winner) {
        aiThinking = true;
        draw();
        aiTimer = setTimeout(() => {
          aiThinking = false;
          const mv = pickAiMove();
          if (mv) placeMark(mv.r, mv.c);
        }, 280);
      }
      return true;
    }

    function undoMove() {
      if (aiThinking || !history.length) return;
      clearTimeout(aiTimer);
      const steps = mode !== "2p" && !winner && turn === "X" && history.length >= 2 ? 2 : 1;
      for (let i = 0; i < steps && history.length; i++) {
        const last = history.pop();
        board[last.r][last.c] = "";
      }
      winner = "";
      winCells = [];
      lastMove = history.length ? history[history.length - 1] : null;
      turn = history.length % 2 === 0 ? "X" : "O";
      helpers.playUrl(S.SFX("tap"), true);
      draw();
    }

    function draw() {
      const { t, esc } = helpers;
      const winSet = new Set(winCells.map(([r, c]) => `${r},${c}`));
      let cellsHtml = "";
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          const val = board[r][c];
          const isLast = lastMove && lastMove.r === r && lastMove.c === c;
          const isWin = winSet.has(`${r},${c}`);
          const isHoshi = !val && HOSHI.has(`${r},${c}`);
          const cls = [
            "cr-cell",
            val === "X" ? "is-x" : val === "O" ? "is-o" : "",
            isLast ? "is-last" : "",
            isWin ? "is-win" : "",
            isHoshi ? "is-hoshi" : ""
          ].filter(Boolean).join(" ");
          const token = val === "X" ? `<span class="cr-stone is-x">✕</span>` : val === "O" ? `<span class="cr-stone is-o">◯</span>` : "";
          cellsHtml += `<button class="${cls}" data-cr-r="${r}" data-cr-c="${c}" ${val || winner || aiThinking ? "disabled" : ""}>${token}</button>`;
        }
      }

      const oName = mode === "2p" ? t("Người 2 (O)", "Player 2 (O)") : (mode === "ai-hard" ? t("Cao Thủ AI (O)", "Smart AI (O)") : t("Máy Dễ (O)", "AI Easy (O)"));
      const statusTxt = winner === "DRAW"
        ? t("🤝 Hòa nhau! Ván đấu ngang tài ngang sức!", "🤝 It's a Draw!")
        : winner
          ? (winner === "X"
              ? t("🏆 Chúc mừng! Quân X chiến thắng 5 liên tiếp!", "🏆 Player X Wins 5-in-a-Row!")
              : (mode === "2p" ? t("🏆 Chúc mừng! Quân O chiến thắng 5 liên tiếp!", "🏆 Player O Wins 5-in-a-Row!") : t("🤖 Cao thủ AI thắng ván này! Làm ván phục thù nào!", "🤖 AI Wins! Rematch?")))
          : aiThinking
            ? t("🤖 Cao thủ AI đang tính nước cờ…", "🤖 AI is thinking…")
            : turn === "X"
              ? t("🔴 Lượt của Bạn (X) — Xếp 5 quân thẳng hàng ngang, dọc hoặc chéo!", "🔴 X's Turn — Connect 5 in a row!")
              : t("🔵 Lượt của " + oName, "🔵 O's Turn!");

      const overlay = winner ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">${winner === "DRAW" ? "🤝" : "🏆 ★ 🏆"}</div>
        <h2>${esc(statusTxt)}</h2>
        <p>${esc(t(`Tỉ số chung cuộc: X ${scores.X} — ${scores.O} O · Tổng ${history.length} nước đi`, `Score: X ${scores.X} — ${scores.O} O`))}</p>
        <div class="k34-top-group">
          <button class="k34-btn is-primary" data-cr-act="new">🔄 ${esc(t("Chơi ván mới", "Play Again"))}</button>
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <div class="k34-seg-group">
              <button class="k34-btn${mode === "ai-easy" ? " is-primary" : ""}" data-cr-mode="ai-easy">🤖 ${esc(t("Máy Dễ", "AI Easy"))}</button>
              <button class="k34-btn${mode === "ai-hard" ? " is-primary" : ""}" data-cr-mode="ai-hard">🧠 ${esc(t("Máy Khó", "AI Smart"))}</button>
              <button class="k34-btn${mode === "2p" ? " is-primary" : ""}" data-cr-mode="2p">👥 ${esc(t("2 Người", "2 Players"))}</button>
            </div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-cr-act="undo" ${history.length ? "" : "disabled"}>↩️ ${esc(t("Đi lại", "Undo"))}</button>
            ${bgmButtonsHtml("data-cr-act", helpers)}
            <button class="k34-btn" data-cr-act="new">🔄 ${esc(t("Ván mới", "New"))}</button>
          </div>
        </div>
        <div class="fm-stage is-caro">
          <div class="cr-arena">
            <div class="cr-board-frame">
              <div class="cr-board" style="--cr-n:${SIZE}">${cellsHtml}</div>
            </div>
            <div class="cr-side-panel">
              <div class="cr-versus-card">
                <div class="cr-player-box is-x${turn === "X" && !winner ? " is-turn" : ""}">
                  <span class="cr-p-av">🧑</span>
                  <div class="cr-p-info">
                    <b>${esc(t("Bạn (X)", "Player X"))}</b>
                    <small>${esc(turn === "X" && !winner ? t("Đang tới lượt!", "Your turn!") : t("Quân Đỏ", "Red Stone"))}</small>
                  </div>
                  <span class="cr-p-score">${scores.X}</span>
                </div>
                <div class="cr-vs-divider">VS</div>
                <div class="cr-player-box is-o${turn === "O" && !winner ? " is-turn" : ""}">
                  <span class="cr-p-av">${mode === "2p" ? "👤" : "🤖"}</span>
                  <div class="cr-p-info">
                    <b>${esc(oName)}</b>
                    <small>${esc(turn === "O" && !winner ? (aiThinking ? t("Đang tính…", "Thinking…") : t("Đang tới lượt!", "Your turn!")) : t("Quân Xanh", "Blue Stone"))}</small>
                  </div>
                  <span class="cr-p-score">${scores.O}</span>
                </div>
              </div>
              <div class="cr-status-card">${esc(statusTxt)}</div>
              <div class="cr-meta-strip">
                <span>🎯 ${esc(t("Nước đi:", "Moves:"))} <b>${history.length}</b></span>
                <span>🤝 ${esc(t("Hòa:", "Draws:"))} <b>${scores.draw}</b></span>
              </div>
              <div class="cr-tip-note">💡 ${esc(t("Mẹo cao thủ: Tạo thế 2 đầu hở (3 quân hở 2 đầu) để ép đối thủ không kịp chặn!", "Pro tip: Build open-3 forks so your opponent can't block both sides!"))}</div>
            </div>
          </div>
          ${overlay}
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const mBtn = ev.target.closest("[data-cr-mode]");
      if (mBtn) { mode = mBtn.dataset.crMode; resetBoard(); draw(); return; }
      const aBtn = ev.target.closest("[data-cr-act]");
      if (aBtn) {
        const act = aBtn.dataset.crAct;
        if (act === "new") { resetBoard(); draw(); }
        else if (act === "undo") undoMove();
        else if (act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
        else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
        return;
      }
      const cell = ev.target.closest("[data-cr-r]");
      if (cell && !aiThinking) placeMark(Number(cell.dataset.crR), Number(cell.dataset.crC));
    };

    S.setCleanup(() => { clearTimeout(aiTimer); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    resetBoard();
    draw();
  }

  // =====================================================================
  // GAME 2: 💣 DÒ MÌN CỔ ĐIỂN (CONSOLE LED CAO CẤP · 3 CẤP · CẮM CỜ)
  // =====================================================================
  const MS_MODES = [
    { id: "easy",   vi: "🌱 Dễ (8×8 · 10 mìn)",    en: "🌱 Easy (8×8)",    rows: 8,  cols: 8,  mines: 10 },
    { id: "medium", vi: "🔥 Vừa (10×10 · 18 mìn)", en: "🔥 Medium (10×10)",rows: 10, cols: 10, mines: 18 },
    { id: "hard",   vi: "⚡ Khó (12×12 · 28 mìn)", en: "⚡ Hard (12×12)",  rows: 12, cols: 12, mines: 28 }
  ];

  function mountMinesweeper(container, helpers) {
    S.cleanup();
    let modeIdx = 0;
    let grid = [];
    let firstClick = true;
    let flagMode = false;
    let status = "play"; // "play" | "win" | "lose"
    let elapsed = 0;
    let tickId = 0;
    let explodedKey = "";

    const cfg = () => MS_MODES[modeIdx];
    const bestKey = () => `kidplus_ms_best_${cfg().id}`;

    function initGame() {
      clearInterval(tickId);
      tickId = 0;
      elapsed = 0;
      firstClick = true;
      status = "play";
      explodedKey = "";
      const { rows, cols } = cfg();
      grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({ mine: false, rev: false, flag: false, num: 0 }))
      );
    }

    function neighbors(r, c) {
      const { rows, cols } = cfg();
      const out = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) out.push([nr, nc]);
        }
      }
      return out;
    }

    function plantMines(safeR, safeC) {
      const { rows, cols, mines } = cfg();
      const safeSet = new Set([`${safeR},${safeC}`]);
      for (const [nr, nc] of neighbors(safeR, safeC)) safeSet.add(`${nr},${nc}`);
      const pool = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (!safeSet.has(`${r},${c}`)) pool.push([r, c]);
      S.shuffle(pool).slice(0, mines).forEach(([r, c]) => { grid[r][c].mine = true; });
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c].mine) continue;
          let cnt = 0;
          for (const [nr, nc] of neighbors(r, c)) if (grid[nr][nc].mine) cnt++;
          grid[r][c].num = cnt;
        }
      }
    }

    function formatSec(s) {
      return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    }

    function startTimer() {
      if (tickId) return;
      tickId = setInterval(() => {
        if (status !== "play") { clearInterval(tickId); tickId = 0; return; }
        elapsed += 1;
        const el = container.querySelector("#ms-timer");
        if (el) el.textContent = formatSec(elapsed);
      }, 1000);
    }

    function checkWin() {
      const { rows, cols, mines } = cfg();
      let revealed = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c].rev) revealed++;
      if (revealed >= rows * cols - mines) {
        status = "win";
        clearInterval(tickId);
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c].mine) grid[r][c].flag = true;
        const prev = loadBest(bestKey(), 0);
        if (!prev || elapsed < prev) saveBest(bestKey(), Math.max(1, elapsed));
        S.markLevelDone(helpers.activeId, "kids34_minesweeper", cfg().id);
        helpers.onPackProgress("kids34_minesweeper", S.doneLevelCount(helpers.activeId, "kids34_minesweeper"), MS_MODES.length);
        helpers.playUrl(S.SFX("hooray"), true);
      }
    }

    function revealCell(r, c) {
      if (status !== "play") return;
      const cell = grid[r][c];
      if (cell.flag) return;
      if (firstClick) {
        firstClick = false;
        plantMines(r, c);
        startTimer();
      }
      // Mở nhanh (Quick Chord)
      if (cell.rev && cell.num > 0) {
        const nbs = neighbors(r, c);
        const fCount = nbs.filter(([nr, nc]) => grid[nr][nc].flag).length;
        if (fCount === cell.num) {
          for (const [nr, nc] of nbs) if (!grid[nr][nc].rev && !grid[nr][nc].flag) revealCell(nr, nc);
        }
        return;
      }
      if (cell.rev) return;

      if (cell.mine) {
        cell.rev = true;
        explodedKey = `${r},${c}`;
        status = "lose";
        clearInterval(tickId);
        for (let rr = 0; rr < cfg().rows; rr++) for (let cc = 0; cc < cfg().cols; cc++) if (grid[rr][cc].mine) grid[rr][cc].rev = true;
        helpers.playUrl(S.SFX("boom"), true);
        draw();
        return;
      }

      const q = [[r, c]];
      cell.rev = true;
      while (q.length) {
        const [cr, cc] = q.shift();
        if (grid[cr][cc].num === 0) {
          for (const [nr, nc] of neighbors(cr, cc)) {
            const nb = grid[nr][nc];
            if (!nb.rev && !nb.flag && !nb.mine) { nb.rev = true; q.push([nr, nc]); }
          }
        }
      }
      helpers.playUrl(S.SFX("tap"), true);
      checkWin();
      draw();
    }

    function toggleFlag(r, c) {
      if (status !== "play") return;
      const cell = grid[r][c];
      if (cell.rev) return;
      cell.flag = !cell.flag;
      helpers.playUrl(S.SFX("tap"), true);
      draw();
    }

    function draw() {
      const { t, esc } = helpers;
      const { rows, cols, mines } = cfg();
      let flags = 0, revCnt = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (grid[r][c].flag) flags++;
        if (grid[r][c].rev && !grid[r][c].mine) revCnt++;
      }
      const remain = mines - flags;
      const safeTotal = rows * cols - mines;
      const pct = Math.round((revCnt / Math.max(1, safeTotal)) * 100);
      const best = loadBest(bestKey(), 0);
      const face = status === "win" ? "🥳" : status === "lose" ? "😵" : "😎";

      let cellsHtml = "";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = grid[r][c];
          const isBoom = explodedKey === `${r},${c}`;
          const cls = [
            "ms-cell",
            cell.rev ? "is-rev" : "is-hid",
            cell.flag && !cell.rev ? "is-flag" : "",
            cell.rev && cell.mine ? "is-mine" : "",
            isBoom ? "is-boom" : "",
            cell.rev && cell.num > 0 ? `is-n${cell.num}` : ""
          ].filter(Boolean).join(" ");
          let label = "";
          if (cell.rev) label = cell.mine ? (isBoom ? "💥" : "💣") : (cell.num > 0 ? String(cell.num) : "");
          else if (cell.flag) label = "🚩";
          cellsHtml += `<button class="${cls}" data-ms-r="${r}" data-ms-c="${c}">${label}</button>`;
        }
      }

      const modeOpts = MS_MODES.map((m, i) => `<option value="${i}"${i === modeIdx ? " selected" : ""}>${esc(t(m.vi, m.en))}</option>`).join("");

      const overlay = status !== "play" ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">${status === "win" ? "🏆 💣 🏆" : "💥 😵 💥"}</div>
        <h2>${esc(status === "win" ? t(`Xuất sắc! Gỡ sạch ${mines} quả mìn trong ${formatSec(elapsed)}!`, `Cleared all ${mines} mines in ${formatSec(elapsed)}!`) : t("Bùm! Chạm trúng mìn rồi!", "Boom! Hit a mine!"))}</h2>
        <p>${esc(best ? t(`Kỷ lục nhanh nhất chế độ này: ${formatSec(best)}`, `Best time: ${formatSec(best)}`) : t("Mẹo: Chuột phải (hoặc bật 🚩 Cắm cờ) để đánh dấu ô mìn · Bấm vào ô số đã đủ cờ để mở nhanh!", "Tip: Right-click or use Flag mode to mark mines!"))}</p>
        <div class="k34-top-group">
          <button class="k34-btn is-primary" data-ms-act="reset">🔄 ${esc(t("Chơi ván mới", "Play Again"))}</button>
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <select class="pr-select" id="ms-mode-sel">${modeOpts}</select>
            ${best ? `<span class="k34-badge is-gold">🏆 ${esc(t("Kỷ lục:", "Best:"))} ${formatSec(best)}</span>` : ""}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn${!flagMode ? " is-primary" : ""}" data-ms-act="dig">⛏️ ${esc(t("Mở ô", "Dig"))}</button>
            <button class="k34-btn${flagMode ? " is-primary" : ""}" data-ms-act="flag">🚩 ${esc(t("Cắm cờ", "Flag"))}</button>
            ${bgmButtonsHtml("data-ms-act", helpers)}
          </div>
        </div>
        <div class="fm-stage is-mines">
          <div class="ms-console">
            <div class="ms-led-bar">
              <div class="ms-led-box"><span>💣</span><b>${String(remain).padStart(2, "0")}</b></div>
              <button class="ms-face-btn" data-ms-act="reset" title="${esc(t("Chơi ván mới", "Restart"))}">${face}</button>
              <div class="ms-led-box"><span>⏱️</span><b id="ms-timer">${formatSec(elapsed)}</b></div>
            </div>
            <div class="ms-prog-wrap"><div class="ms-prog-bar" style="width:${pct}%"></div></div>
            <div class="ms-board" style="--ms-cols:${cols}">${cellsHtml}</div>
          </div>
          <div class="fm-tip-banner" style="margin-top:8px">💡 ${esc(t("Lần bấm đầu luôn an toàn! Bấm chuột phải (hoặc nút 🚩 Cắm cờ) để đánh dấu mìn · Bấm ô số đã đủ cờ để mở nhanh xung quanh!", "First click is always safe! Right-click or tap 🚩 to flag · Click satisfied numbers to quick-chord!"))}</div>
          ${overlay}
        </div>
      </div>`;

      const sel = container.querySelector("#ms-mode-sel");
      if (sel) sel.onchange = () => { modeIdx = Number(sel.value) || 0; initGame(); draw(); };
    }

    container.onclick = (ev) => {
      const aBtn = ev.target.closest("[data-ms-act]");
      if (aBtn) {
        const act = aBtn.dataset.msAct;
        if (act === "reset") { initGame(); draw(); }
        else if (act === "dig") { flagMode = false; draw(); }
        else if (act === "flag") { flagMode = true; draw(); }
        else if (act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
        else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
        return;
      }
      const cell = ev.target.closest("[data-ms-r]");
      if (cell) {
        const r = Number(cell.dataset.msR), c = Number(cell.dataset.msC);
        if (flagMode) toggleFlag(r, c);
        else revealCell(r, c);
      }
    };

    container.oncontextmenu = (ev) => {
      const cell = ev.target.closest("[data-ms-r]");
      if (!cell) return;
      ev.preventDefault();
      toggleFlag(Number(cell.dataset.msR), Number(cell.dataset.msC));
    };

    S.setCleanup(() => { clearInterval(tickId); S.stopGameBgm(); container.onclick = null; container.oncontextmenu = null; });
    S.startGameBgm(helpers, "chill");
    initGame();
    draw();
  }

  // =====================================================================
  // GAME 3: 🐍 RẮN SĂN MỒI HOA QUẢ (GOOGLE-SNAKE 60FPS THÂN LIỀN MẠCH · 2 KIỂU LÁI · 3 MÀU RẮN)
  // =====================================================================
  function mountSnake(container, helpers) {
    S.cleanup();
    const COLS = 16, ROWS = 12, CELL = 40;
    const W = COLS * CELL, H = ROWS * CELL;

    const SPEEDS = [
      { id: "slow",   vi: "🐢 Chậm mượt", en: "🐢 Gentle", ms: 215 },
      { id: "normal", vi: "⭐ Vừa phải",  en: "⭐ Normal", ms: 155 },
      { id: "fast",   vi: "⚡ Nhanh",     en: "⚡ Fast",   ms: 112 }
    ];
    const SKINS = [
      { id: "sky",     vi: "💙 Xanh Biển",  outline: "#1D4ED8", body: "#3B82F6", light: "#93C5FD", head: "#2563EB", stripe: "#60A5FA" },
      { id: "coral",   vi: "🍓 Dâu Hồng",   outline: "#BE123C", body: "#FB7185", light: "#FECDD3", head: "#F43F5E", stripe: "#FDA4AF" },
      { id: "rainbow", vi: "🌈 Cầu Vồng",   outline: "#6D28D9", body: "#A855F7", light: "#E9D5FF", head: "#8B5CF6", stripe: "#FACC15" }
    ];

    let speedIdx = 0; // Mặc định Chậm mượt (215ms/ô, nội suy 60fps liên tục)
    let skinIdx = 0;
    let wrapWalls = true;
    let pointerSteer = false; // false = Nút 4 hướng + Phím mũi tên | true = Lái theo chuột / ngón tay!
    let pointerPos = null;

    let snake = [];
    let prevSnake = [];
    let dir = { x: 1, y: 0 };
    let dirQueue = [];
    let headAngle = 0;
    let chompT = 0;
    let food = null;
    let bonus = null;
    let score = 0;
    let best = loadBest("kidplus_snake_best", 0);
    let state = "ready";
    let particles = [];
    let floaters = [];

    // Bông hoa dại cố định dễ thương rải nhẹ trên thảm cỏ
    const flowers = [
      { x: 26, y: 26, c: "#FFFFFF" }, { x: W - 28, y: 28, c: "#FEF08A" },
      { x: 30, y: H - 26, c: "#FBCFE8" }, { x: W - 28, y: H - 28, c: "#FFFFFF" },
      { x: 175, y: 22, c: "#FEF08A" }, { x: W - 185, y: H - 20, c: "#FBCFE8" }
    ];

    let rafId = 0;
    let lastStepT = 0;
    let lastFrameT = 0;
    let frameT = 0;
    let touchStart = null;
    let ctx = null;

    const fruitImgs = [];
    const rbFruits = (S.getRichBank().fruits || S.BANK.fruits || []).slice(0, 12);
    rbFruits.forEach((f) => {
      const img = new Image();
      img.src = helpers.assetUrl(f.img);
      fruitImgs.push({ img, item: f });
    });

    function cloneSnake(arr) { return arr.map((p) => ({ x: p.x, y: p.y })); }

    function spawnFood() {
      const occ = new Set(snake.map((p) => `${p.x},${p.y}`));
      if (bonus) occ.add(`${bonus.x},${bonus.y}`);
      const free = [];
      for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) if (!occ.has(`${x},${y}`)) free.push({ x, y });
      if (!free.length) return null;
      const pt = free[Math.floor(Math.random() * free.length)];
      return { x: pt.x, y: pt.y, fIdx: Math.floor(Math.random() * Math.max(1, fruitImgs.length)), born: performance.now() };
    }

    function syncDirButtons() {
      const ref = dirQueue.length ? dirQueue[dirQueue.length - 1] : dir;
      const curKey = `${ref.x},${ref.y}`;
      container.querySelectorAll("[data-sn-dir]").forEach((btn) => {
        btn.classList.toggle("is-active-dir", btn.dataset.snDir === curKey);
      });
    }

    function resetSnake(autoStart) {
      snake = [{ x: 6, y: 6 }, { x: 5, y: 6 }, { x: 4, y: 6 }, { x: 3, y: 6 }];
      prevSnake = cloneSnake(snake);
      dir = { x: 1, y: 0 };
      dirQueue = [];
      headAngle = 0;
      chompT = 0;
      score = 0;
      bonus = null;
      particles = [];
      floaters = [];
      food = spawnFood();
      state = autoStart ? "play" : "ready";
      lastStepT = performance.now();
      updateHud();
      syncDirButtons();
    }

    // Hàng đợi 3 lệnh + rẽ tức thì không độ trễ khi vừa chạm nút!
    function queueDir(dx, dy, silent) {
      if (state === "over") return;
      if (state === "ready") {
        state = "play";
        // Cho phép quay ngay lập tức bước đầu nếu khác hướng ngược lại!
        if (!(dir.x + dx === 0 && dir.y + dy === 0)) dir = { x: dx, y: dy };
        dirQueue = [];
        lastStepT = performance.now();
        stepSnake();
        if (!silent) helpers.playUrl(S.SFX("tap"), true);
        syncDirButtons();
        return;
      }
      if (state !== "play") return;
      const ref = dirQueue.length ? dirQueue[dirQueue.length - 1] : dir;
      if (ref.x + dx === 0 && ref.y + dy === 0) return;
      if (ref.x === dx && ref.y === dy) { syncDirButtons(); return; }
      if (dirQueue.length < 3) dirQueue.push({ x: dx, y: dy });
      else dirQueue[dirQueue.length - 1] = { x: dx, y: dy };

      // Nếu rắn đã đi qua >68% ô hiện tại và chưa có lệnh chờ trước đó, chốt nhẹ cho cảm giác cực nhạy!
      const stepMs = SPEEDS[speedIdx].ms;
      if (dirQueue.length === 1 && (performance.now() - lastStepT) >= stepMs * 0.68) {
        lastStepT = performance.now();
        stepSnake();
      }
      if (!silent) helpers.playUrl(S.SFX("tap"), true);
      syncDirButtons();
    }

    function steerTowardPointer() {
      if (!pointerSteer || !pointerPos || state !== "play" || !snake.length) return;
      const hx = snake[0].x * CELL + CELL / 2;
      const hy = snake[0].y * CELL + CELL / 2;
      const dx = pointerPos.x - hx;
      const dy = pointerPos.y - hy;
      if (Math.hypot(dx, dy) < CELL * 0.45) return;
      let tx = 0, ty = 0;
      if (Math.abs(dx) > Math.abs(dy)) tx = dx > 0 ? 1 : -1;
      else ty = dy > 0 ? 1 : -1;
      if (dir.x + tx === 0 && dir.y + ty === 0) {
        // Nếu chuột ở phía sau lưng rắn -> rẽ vuông góc mượt sang hướng gần chuột nhất
        if (dir.x !== 0) { tx = 0; ty = dy >= 0 ? 1 : -1; }
        else { ty = 0; tx = dx >= 0 ? 1 : -1; }
      }
      if (tx !== dir.x || ty !== dir.y) {
        dirQueue = [{ x: tx, y: ty }];
        syncDirButtons();
      }
    }

    function spawnSparks(gx, gy, col, count, label) {
      const cx = gx * CELL + CELL / 2, cy = gy * CELL + CELL / 2;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1.8 + Math.random() * 4.2;
        particles.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 3.5 + Math.random() * 4.5, col, life: 1 });
      }
      if (label) floaters.push({ x: cx, y: cy - 12, text: label, col, life: 1 });
    }

    function stepSnake() {
      if (state !== "play") return;
      if (pointerSteer) steerTowardPointer();
      prevSnake = cloneSnake(snake);
      if (dirQueue.length) dir = dirQueue.shift();
      let nx = snake[0].x + dir.x;
      let ny = snake[0].y + dir.y;

      if (wrapWalls) {
        nx = (nx + COLS) % COLS;
        ny = (ny + ROWS) % ROWS;
      } else if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
        return endSnake();
      }

      const eatingFood = food && nx === food.x && ny === food.y;
      const eatingBonus = bonus && nx === bonus.x && ny === bonus.y;
      const checkBody = eatingFood ? snake : snake.slice(0, snake.length - 1);
      if (checkBody.some((p) => p.x === nx && p.y === ny)) return endSnake();

      snake.unshift({ x: nx, y: ny });

      if (eatingFood) {
        score += 10;
        chompT = 1;
        const eatenObj = fruitImgs[food.fIdx];
        spawnSparks(nx, ny, "#FACC15", 20, "+10 🍎");
        helpers.playUrl(S.SFX("star1"), true);
        if (eatenObj && eatenObj.item) S.speakItem(helpers, eatenObj.item);
        food = spawnFood();
        if (!bonus && score > 0 && score % 50 === 0) {
          const bp = spawnFood();
          if (bp) bonus = { x: bp.x, y: bp.y, ttl: 55 };
        }
      } else {
        snake.pop();
      }

      if (eatingBonus) {
        score += 30;
        chompT = 1;
        spawnSparks(nx, ny, "#EC4899", 26, "+30 ⭐");
        helpers.playUrl(S.SFX("star2"), true);
        bonus = null;
      }
      if (bonus) { bonus.ttl -= 1; if (bonus.ttl <= 0) bonus = null; }

      if (score > best) { best = score; saveBest("kidplus_snake_best", best); }
      if (score >= 50) {
        S.markLevelDone(helpers.activeId, "kids34_snake", score >= 150 ? 3 : score >= 100 ? 2 : 1);
        helpers.onPackProgress("kids34_snake", S.doneLevelCount(helpers.activeId, "kids34_snake"), 3);
      }
      updateHud();
      syncDirButtons();
    }

    function endSnake() {
      state = "over";
      helpers.playUrl(S.SFX("boom"), true);
      updateHud();
    }

    function updateHud() {
      const sc = container.querySelector("#sn-score");
      const bs = container.querySelector("#sn-best");
      const ln = container.querySelector("#sn-len");
      const ov = container.querySelector("#sn-overlay");
      if (sc) sc.textContent = String(score);
      if (bs) bs.textContent = String(best);
      if (ln) ln.textContent = String(snake.length);
      if (ov) {
        if (state === "over") {
          ov.style.display = "flex";
          ov.innerHTML = `<div class="k34-overlay-stars">🐍 ⭐ 🍎</div>
            <h2>${helpers.esc(helpers.t(`Kết thúc! Đạt ${score} điểm!`, `Game Over! Score: ${score}`))}</h2>
            <p>${helpers.esc(helpers.t(`Kỷ lục cao nhất: ${best} điểm · Chiều dài rắn: ${snake.length} đốt`, `Best: ${best} · Length: ${snake.length}`))}</p>
            <button class="k34-btn is-primary" data-sn-act="restart">🔄 ${helpers.esc(helpers.t("Chơi lại ngay!", "Play Again!"))}</button>`;
        } else {
          ov.style.display = "none";
        }
      }
    }

    function lerpAngle(a, b, t) {
      let diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      return a + diff * t;
    }

    // Dựng đường xương sống liền mạch chuẩn Google Snake:
    // - Đầu trượt mượt từ prevSnake[0] -> snake[0]
    // - Tất cả các khớp ở giữa KHÓA ĐÚNG TÂM Ô GÓC (không bao giờ cắt góc giật cục!)
    // - Đuôi rút mượt từ prevSnake[last] -> snake[last]
    function buildSmoothPolylines(alpha) {
      if (!snake.length) return [];
      const toPx = (gx, gy) => ({ x: gx * CELL + CELL / 2, y: gy * CELL + CELL / 2 });
      const raw = [];

      // 1. Đầu rắn trượt mượt
      const hCur = snake[0];
      const hPrv = prevSnake[0] || hCur;
      if (Math.abs(hCur.x - hPrv.x) <= 1 && Math.abs(hCur.y - hPrv.y) <= 1) {
        raw.push(toPx(hPrv.x + (hCur.x - hPrv.x) * alpha, hPrv.y + (hCur.y - hPrv.y) * alpha));
      } else {
        raw.push(toPx(hCur.x, hCur.y));
      }

      // 2. Các khớp góc bên trong giữ nguyên tọa độ ô chuẩn để rẽ 90 độ mượt như nhung!
      for (let i = 1; i < snake.length; i++) {
        raw.push(toPx(snake[i].x, snake[i].y));
      }

      // 3. Đuôi rút mượt từ ô cũ của đuôi
      const tCur = snake[snake.length - 1];
      const tPrv = prevSnake[prevSnake.length - 1] || tCur;
      if (Math.abs(tCur.x - tPrv.x) <= 1 && Math.abs(tCur.y - tPrv.y) <= 1 && (tCur.x !== tPrv.x || tCur.y !== tPrv.y)) {
        raw.push(toPx(tPrv.x + (tCur.x - tPrv.x) * alpha, tPrv.y + (tCur.y - tPrv.y) * alpha));
      }

      // Tách thành từng nhánh liên tục nếu rắn đang xuyên qua mép tường
      const chunks = [];
      let curChunk = [raw[0]];
      for (let i = 1; i < raw.length; i++) {
        const prev = raw[i - 1], pt = raw[i];
        if (Math.hypot(pt.x - prev.x, pt.y - prev.y) > CELL * 1.65) {
          if (curChunk.length) chunks.push(curChunk);
          curChunk = [pt];
        } else {
          curChunk.push(pt);
        }
      }
      if (curChunk.length) chunks.push(curChunk);
      return chunks;
    }

    function strokePolyline(pts, dx, dy) {
      if (!pts.length) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x + dx, pts[0].y + dy);
      if (pts.length === 1) {
        ctx.lineTo(pts[0].x + dx + 0.1, pts[0].y + dy);
      } else {
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x + dx, pts[i].y + dy);
      }
      ctx.stroke();
    }

    function renderCanvas(now) {
      rafId = requestAnimationFrame(renderCanvas);
      if (!ctx) return;
      const dt = lastFrameT ? Math.min(0.05, (now - lastFrameT) * 0.001) : 0.016;
      lastFrameT = now;
      frameT = now * 0.001;
      const stepMs = SPEEDS[speedIdx].ms;

      // Vòng lặp fixed-timestep chuẩn (không bao giờ rơi nhịp hay giật!)
      if (state === "play") {
        if (now - lastStepT > stepMs * 3) lastStepT = now - stepMs;
        while (now - lastStepT >= stepMs && state === "play") {
          lastStepT += stepMs;
          stepSnake();
        }
      }
      const alpha = state === "play" ? Math.min(1, Math.max(0, (now - lastStepT) / stepMs)) : 1;

      const targetAng = Math.atan2(dir.y, dir.x);
      headAngle = lerpAngle(headAngle, targetAng, Math.min(1, dt * 18));
      if (chompT > 0) chompT = Math.max(0, chompT - dt * 3.8);

      // 1. Thảm cỏ xanh nắng ấm kiểu Google Snake (rực rỡ, chiều sâu tự nhiên, không nhợt nhạt!)
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? "#A3E635" : "#95DA2E";
          ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
        }
      }
      // Ánh nắng nhẹ ấm áp từ góc trên trái
      const sunVig = ctx.createRadialGradient(W * 0.25, H * 0.18, 30, W * 0.5, H * 0.5, W * 0.85);
      sunVig.addColorStop(0, "rgba(254, 249, 195, 0.22)");
      sunVig.addColorStop(1, "rgba(21, 128, 61, 0.16)");
      ctx.fillStyle = sunVig;
      ctx.fillRect(0, 0, W, H);

      // Hoa dại nhỏ xinh điểm xuyết nhẹ nhàng
      flowers.forEach((fl) => {
        ctx.fillStyle = fl.c;
        ctx.globalAlpha = 0.72;
        for (let k = 0; k < 5; k++) {
          const a = (k * Math.PI * 2) / 5 + frameT * 0.25;
          ctx.beginPath(); ctx.arc(fl.x + Math.cos(a) * 5.2, fl.y + Math.sin(a) * 5.2, 3.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.arc(fl.x, fl.y, 3.2, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (!wrapWalls) {
        ctx.strokeStyle = "#B45309";
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, W - 10, H - 10);
        ctx.strokeStyle = "#FDE68A";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(10, 10, W - 20, H - 20);
      }

      // Nếu đang bật chế độ Lái theo chuột/tay -> vẽ chấm mục tiêu nhỏ xinh theo tay
      if (pointerSteer && pointerPos && state === "play") {
        ctx.save();
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(pointerPos.x, pointerPos.y, 13 + Math.sin(frameT * 8) * 2, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // 2. Trái cây ngon mọng TO RÕ với hiệu ứng nảy êm khi mới xuất hiện
      if (food) {
        const fx = food.x * CELL + CELL / 2, fy = food.y * CELL + CELL / 2;
        const popScale = Math.max(0.05, Math.min(1, (now - (food.born || 0)) / 180));
        const bob = Math.sin(frameT * 5.2) * 3.2;
        ctx.save();
        ctx.fillStyle = "rgba(20, 83, 45, 0.22)";
        ctx.beginPath(); ctx.ellipse(fx, fy + CELL * 0.36, Math.max(1, CELL * 0.36 * popScale), Math.max(1, CELL * 0.13 * popScale), 0, 0, Math.PI * 2); ctx.fill();

        ctx.translate(fx, fy + bob);
        ctx.scale(popScale, popScale);
        const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, CELL * 0.58);
        glow.addColorStop(0, "rgba(255, 255, 255, 0.92)");
        glow.addColorStop(0.65, "rgba(254, 240, 138, 0.38)");
        glow.addColorStop(1, "rgba(254, 240, 138, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(0, 0, CELL * 0.58, 0, Math.PI * 2); ctx.fill();

        const fObj = fruitImgs[food.fIdx];
        if (fObj && fObj.img.complete && fObj.img.naturalWidth > 0) {
          ctx.drawImage(fObj.img, -CELL * 0.45, -CELL * 0.45, CELL * 0.9, CELL * 0.9);
        } else {
          ctx.beginPath(); ctx.arc(0, 0, CELL * 0.36, 0, Math.PI * 2);
          ctx.fillStyle = "#EF4444"; ctx.fill();
        }
        ctx.restore();
      }

      // 3. Ngôi sao vàng thưởng +30
      if (bonus) {
        const bx = bonus.x * CELL + CELL / 2, by = bonus.y * CELL + CELL / 2;
        const pulse = 1 + Math.sin(frameT * 9) * 0.14;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(frameT * 1.6);
        ctx.scale(pulse, pulse);
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? CELL * 0.48 : CELL * 0.22;
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // 4. THÂN RẮN ỐNG 3D LIỀN MẠCH 60FPS (CHUẨN GOOGLE SNAKE — KHÔNG TÁCH HẠT, KHÔNG GIẬT GÓC!)
      const skin = SKINS[skinIdx] || SKINS[0];
      const chunks = buildSmoothPolylines(alpha);
      const bodyW = CELL * 0.68;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Lớp 4a: Bóng đổ mềm toàn thân trên cỏ
      ctx.strokeStyle = "rgba(20, 83, 45, 0.24)";
      ctx.lineWidth = bodyW + 6;
      chunks.forEach((ch) => strokePolyline(ch, 0, 5));

      // Lớp 4b: Viền ngoài mượt mà liền một khối
      ctx.strokeStyle = skin.outline;
      ctx.lineWidth = bodyW + 7;
      chunks.forEach((ch) => strokePolyline(ch, 0, 0));

      // Lớp 4c: Ruột thân rắn chính căng bóng (hỗ trợ cả dải cầu vồng!)
      if (skin.id === "rainbow") {
        const rg = ctx.createLinearGradient(0, 0, W, H);
        rg.addColorStop(0, "#FB7185"); rg.addColorStop(0.25, "#FBBF24");
        rg.addColorStop(0.5, "#34D399"); rg.addColorStop(0.75, "#38BDF8"); rg.addColorStop(1, "#C084FC");
        ctx.strokeStyle = rg;
      } else {
        ctx.strokeStyle = skin.body;
      }
      ctx.lineWidth = bodyW;
      chunks.forEach((ch) => strokePolyline(ch, 0, 0));

      // Lớp 4d: Dải sáng 3D óng mượt chạy dọc sống lưng
      ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
      ctx.lineWidth = bodyW * 0.34;
      chunks.forEach((ch) => strokePolyline(ch, -2, -4));

      // Lớp 4e: Hoa văn đốm mềm dịu dọc thân
      ctx.fillStyle = skin.light;
      ctx.globalAlpha = 0.42;
      for (let i = 1; i < snake.length; i += 2) {
        const sx = snake[i].x * CELL + CELL / 2, sy = snake[i].y * CELL + CELL / 2;
        ctx.beginPath(); ctx.arc(sx, sy, CELL * 0.13, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // 5. ĐẦU RẮN HOẠT HÌNH 3D MẮT LIẾC NHÌN MỒI & HÁ MIỆNG KHI SẮP ĂN!
      if (chunks.length && chunks[0].length) {
        const head = chunks[0][0];
        const hr = CELL * 0.47 * (1 + chompT * 0.14);
        const nearFood = food ? (Math.hypot((food.x * CELL + CELL / 2) - head.x, (food.y * CELL + CELL / 2) - head.y) < CELL * 2.6) : false;

        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(headAngle);

        // Lưỡi hồng nhỏ tinh nghịch khi không há miệng
        if (!nearFood && Math.sin(frameT * 5.5) > 0.45) {
          ctx.strokeStyle = "#FB7185"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(hr - 1, 0); ctx.lineTo(hr + 11, 0);
          ctx.moveTo(hr + 8, -4); ctx.lineTo(hr + 11, 0); ctx.lineTo(hr + 8, 4); ctx.stroke();
        }

        // Đầu hình bầu dục mũm mĩm mượt mà
        ctx.fillStyle = skin.head;
        ctx.strokeStyle = skin.outline;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(3, 0, hr * 1.08, hr * 0.94, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // Ánh bóng đỉnh đầu
        ctx.fillStyle = "rgba(255,255,255,0.34)";
        ctx.beginPath(); ctx.ellipse(0, -hr * 0.34, hr * 0.55, hr * 0.24, 0, 0, Math.PI * 2); ctx.fill();

        // Miệng cười há nhỏ khi tiến gần mồi ngon!
        if (nearFood || chompT > 0.1) {
          ctx.fillStyle = "#9F1239";
          ctx.beginPath(); ctx.ellipse(hr * 0.72, 0, 5.5, 6.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FDA4AF";
          ctx.beginPath(); ctx.arc(hr * 0.65, 0, 3, 0, Math.PI * 2); ctx.fill();
        } else {
          // 2 lỗ mũi siêu nhỏ dễ thương
          ctx.fillStyle = skin.outline;
          ctx.beginPath(); ctx.arc(hr * 0.72, -4, 1.8, 0, Math.PI * 2); ctx.arc(hr * 0.72, 4, 1.8, 0, Math.PI * 2); ctx.fill();
        }

        // Má hồng kawaii
        ctx.fillStyle = "rgba(251, 113, 133, 0.55)";
        ctx.beginPath(); ctx.ellipse(2, -12.5, 4.2, 2.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(2, 12.5, 4.2, 2.8, 0, 0, Math.PI * 2); ctx.fill();

        // Tính hướng con ngươi mắt nhìn thẳng về quả trái cây!
        let lookX = 2.2, lookY = 0;
        if (food) {
          const toFoodAng = Math.atan2((food.y * CELL + CELL / 2) - head.y, (food.x * CELL + CELL / 2) - head.x) - headAngle;
          lookX = Math.cos(toFoodAng) * 2.5;
          lookY = Math.sin(toFoodAng) * 2.5;
        }
        const blink = Math.sin(frameT * 1.7) > 0.97;
        [-8.5, 8.5].forEach((ey) => {
          ctx.beginPath(); ctx.ellipse(5, ey, 6.4, blink ? 1.5 : 6.4, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF"; ctx.fill();
          ctx.strokeStyle = skin.outline; ctx.lineWidth = 1.8; ctx.stroke();
          if (!blink) {
            ctx.beginPath(); ctx.arc(5 + lookX, ey + lookY, 3.3, 0, Math.PI * 2);
            ctx.fillStyle = "#0F172A"; ctx.fill();
            ctx.beginPath(); ctx.arc(4 + lookX * 0.6, ey - 1.6 + lookY * 0.6, 1.4, 0, Math.PI * 2);
            ctx.fillStyle = "#FFFFFF"; ctx.fill();
          }
        });
        ctx.restore();
      }

      // 6. Hạt pháo sao & điểm bay
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.04;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.25; fl.life -= 0.03;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = fl.life;
        ctx.font = "900 20px system-ui, sans-serif"; ctx.textAlign = "center";
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = fl.col; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;

      if (state === "ready") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
        ctx.beginPath(); ctx.roundRect(W / 2 - 215, H / 2 - 36, 430, 72, 24); ctx.fill();
        ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = "#14532D"; ctx.font = "900 17.5px system-ui, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(
          pointerSteer
            ? helpers.t("👆 Chạm & di chuột trên sân cỏ để dẫn rắn ăn trái cây!", "👆 Move mouse or finger on grass to guide the snake!")
            : helpers.t("🐍 Bấm nút mũi tên trên màn hình (hoặc phím) để bắt đầu!", "🐍 Tap the on-screen arrow buttons (or keys) to start!"),
          W / 2, H / 2 + 6
        );
      }
    }

    const arrowSvg = (rot) => `<svg viewBox="0 0 32 32" width="30" height="30" style="transform:rotate(${rot}deg)"><path d="M16 5 L27 18 H20 V27 H12 V18 H5 Z" fill="#FFFFFF" stroke="rgba(15,23,42,0.18)" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

    function buildUI() {
      const { t, esc } = helpers;
      const spdBtns = SPEEDS.map((sp, i) => `<button class="k34-btn${speedIdx === i ? " is-primary" : ""}" data-sn-spd="${i}">${esc(t(sp.vi, sp.en))}</button>`).join("");
      const skinBtn = `<button class="k34-btn" data-sn-act="skin">${esc(SKINS[skinIdx].vi)}</button>`;
      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge is-gold">🍎 <b id="sn-score">${score}</b></span>
            <span class="k34-badge">🏆 <b id="sn-best">${best}</b></span>
            <span class="k34-badge">🐍 <b id="sn-len">${snake.length}</b></span>
            <div class="k34-seg-group">${spdBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn${pointerSteer ? " is-primary" : ""}" data-sn-act="steer">${pointerSteer ? "👆 " + esc(t("Lái theo tay", "Follow Cursor")) : "🕹️ " + esc(t("Nút 4 hướng", "4-Way Pad"))}</button>
            ${skinBtn}
            <button class="k34-btn${wrapWalls ? " is-primary" : ""}" data-sn-act="wall">${wrapWalls ? "🌀 " + esc(t("Xuyên tường", "Wrap")) : "🧱 " + esc(t("Tường cứng", "Walls"))}</button>
            ${bgmButtonsHtml("data-sn-act", helpers)}
            <button class="k34-btn" data-sn-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>
        <div class="fm-stage is-snake is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_snake_forest_v15.jpg")}')">
          <div class="sn-layout">
            <div class="sn-canvas-box">
              <canvas id="sn-canvas" class="sn-canvas" style="aspect-ratio:${W}/${H}"></canvas>
              <div class="k34-overlay" id="sn-overlay" style="display:none"></div>
            </div>
            <div class="sn-pad-panel">
              <div class="sn-pad-title">🎮 ${esc(t("Chạm chọn hướng đi", "Tap Direction"))}</div>
              <div class="sn-dpad-big">
                <span></span>
                <button class="sn-dir-tab is-up" data-sn-dir="0,-1" aria-label="Lên">${arrowSvg(0)}<span>${esc(t("Lên", "Up"))}</span></button>
                <span></span>
                <button class="sn-dir-tab is-left" data-sn-dir="-1,0" aria-label="Trái">${arrowSvg(-90)}<span>${esc(t("Trái", "Left"))}</span></button>
                <button class="sn-dir-tab is-down" data-sn-dir="0,1" aria-label="Xuống">${arrowSvg(180)}<span>${esc(t("Xuống", "Down"))}</span></button>
                <button class="sn-dir-tab is-right" data-sn-dir="1,0" aria-label="Phải">${arrowSvg(90)}<span>${esc(t("Phải", "Right"))}</span></button>
              </div>
              <button class="k34-btn${pointerSteer ? " is-primary" : ""}" style="width:100%;justify-content:center" data-sn-act="steer">
                ${pointerSteer ? "✨ " + esc(t("Đang lái theo chuột/ngón tay!", "Following Mouse/Finger!")) : "👆 " + esc(t("Bật lái theo chuột / ngón tay", "Switch to Follow Cursor"))}
              </button>
              <div class="sn-pad-tip">🍎 ${esc(t("Chạm nút màu trên màn hình, vuốt trên sân cỏ, hoặc bật \"Lái theo tay\" để dẫn rắn chạy mượt cực đã!", "Tap the colored arrows, swipe on grass, or enable Follow Cursor for effortless gliding!"))}</div>
            </div>
          </div>
        </div>
      </div>`;

      const cv = container.querySelector("#sn-canvas");
      ctx = setupHiDpiCanvas(cv, W, H);

      container.querySelectorAll("[data-sn-dir]").forEach((btn) => {
        btn.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          const [dx, dy] = btn.dataset.snDir.split(",").map(Number);
          queueDir(dx, dy, false);
        });
      });

      const updatePointer = (e) => {
        const rect = cv.getBoundingClientRect();
        pointerPos = {
          x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * W,
          y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * H
        };
      };
      cv.addEventListener("pointermove", (e) => {
        updatePointer(e);
        if (pointerSteer && state === "play") steerTowardPointer();
      });
      cv.addEventListener("pointerdown", (e) => {
        updatePointer(e);
        touchStart = { x: e.clientX, y: e.clientY };
        if (state === "ready") {
          state = "play";
          lastStepT = performance.now();
          if (pointerSteer) steerTowardPointer();
        }
      });
      cv.addEventListener("pointerup", (e) => {
        if (!touchStart) return;
        const dx = e.clientX - touchStart.x, dy = e.clientY - touchStart.y;
        touchStart = null;
        if (pointerSteer) return;
        if (Math.hypot(dx, dy) >= 18) {
          if (Math.abs(dx) > Math.abs(dy)) queueDir(dx > 0 ? 1 : -1, 0, false);
          else queueDir(0, dy > 0 ? 1 : -1, false);
        }
      });
      updateHud();
      syncDirButtons();
    }

    const onKey = (ev) => {
      const k = ev.key;
      if (k === "ArrowUp" || k === "w" || k === "W") { ev.preventDefault(); queueDir(0, -1, true); }
      else if (k === "ArrowDown" || k === "s" || k === "S") { ev.preventDefault(); queueDir(0, 1, true); }
      else if (k === "ArrowLeft" || k === "a" || k === "A") { ev.preventDefault(); queueDir(-1, 0, true); }
      else if (k === "ArrowRight" || k === "d" || k === "D") { ev.preventDefault(); queueDir(1, 0, true); }
    };
    window.addEventListener("keydown", onKey);

    container.onclick = (ev) => {
      const spBtn = ev.target.closest("[data-sn-spd]");
      if (spBtn) { speedIdx = Number(spBtn.dataset.snSpd); lastStepT = performance.now(); buildUI(); return; }
      const aBtn = ev.target.closest("[data-sn-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.snAct;
      if (act === "restart") resetSnake(true);
      else if (act === "wall") { wrapWalls = !wrapWalls; buildUI(); }
      else if (act === "skin") { skinIdx = (skinIdx + 1) % SKINS.length; buildUI(); }
      else if (act === "steer") { pointerSteer = !pointerSteer; buildUI(); }
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); S.stopGameBgm(); window.removeEventListener("keydown", onKey); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    resetSnake(false);
    buildUI();
    rafId = requestAnimationFrame(renderCanvas);
  }

  // =====================================================================
  // GAME 4: 🧱 PHÁ GẠCH CẦU VỒNG (NGÂN HÀ NEON · 6 MÀN · ĐA BÓNG & BÓNG LỬA)
  // =====================================================================
  const BK_LEVELS = [
    { name: "1. Cầu Vồng",    rows: ["RRRRRRRRRR", "OOOOOOOOOO", "YYYYYYYYYY", "GGGGGGGGGG", "BBBBBBBBBB"] },
    { name: "2. Trái Tim",    rows: ["..RR..RR..", ".RRRRRRRR.", ".PPPPPPPP.", "..OOOOOO..", "...YYYY...", "....GG...."] },
    { name: "3. Kim Tự Tháp", rows: ["....YY....", "...OOOO...", "..RRRRRR..", ".PPPPPPPP.", "BBBBBBBBBB", "GGGGGGGGGG"] },
    { name: "4. Pháo Đài",    rows: ["SSSSSSSSSS", "R.O.Y.G.B.", "B.G.Y.O.R.", "PPPPPPPPPP", ".S..SS..S."] },
    { name: "5. Nụ Cười",     rows: [".YYYYYYYY.", "YY.B..B.YY", "YYYYYYYYYY", "Y.R....R.Y", "Y..RRRR..Y", ".YYYYYYYY."] },
    { name: "6. Trùm Thép",   rows: ["SSRRRRRRSS", "SOOOOOOOOS", "SYYSSSSYYS", "SGGGGGGGGS", "SBBBBBBBBS", "SSPPPPPPSS"] }
  ];
  const BK_COLORS = { R: "#F43F5E", O: "#FB923C", Y: "#FACC15", G: "#22C55E", B: "#38BDF8", P: "#A855F7", S: "#CBD5E1" };

  function mountBrickBreaker(container, helpers) {
    S.cleanup();
    const W = 640, H = 440;
    let lvlIdx = 0;
    let score = 0;
    let best = loadBest("kidplus_brick_best", 0);
    let lives = 3;
    let state = "ready";
    let paddle = { x: W / 2 - 58, y: H - 30, w: 116, h: 15, wideUntil: 0 };
    let balls = [];
    let bricks = [];
    let powerups = [];
    let sparks = [];
    let rings = [];
    let floaters = [];
    let stars = Array.from({ length: 42 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.9 + Math.random() * 1.8, ph: Math.random() * 6.28 }));
    let fireballUntil = 0;
    let keys = { left: false, right: false };
    let rafId = 0;
    let ctx = null;

    function buildBricks(idx) {
      const lv = BK_LEVELS[idx % BK_LEVELS.length];
      bricks = [];
      const cols = 10, padX = 24, gap = 6;
      const bw = (W - padX * 2 - gap * (cols - 1)) / cols, bh = 22;
      lv.rows.forEach((rowStr, r) => {
        for (let c = 0; c < Math.min(cols, rowStr.length); c++) {
          const ch = rowStr[c];
          if (ch === ".") continue;
          bricks.push({ x: padX + c * (bw + gap), y: 46 + r * (bh + gap), w: bw, h: bh, hp: ch === "S" ? 2 : 1, maxHp: ch === "S" ? 2 : 1, col: BK_COLORS[ch] || "#38BDF8" });
        }
      });
    }

    function resetBallOnPaddle() {
      balls = [{ x: paddle.x + paddle.w / 2, y: paddle.y - 10, vx: 3.4, vy: -4.2, r: 8.5, stuck: true, trail: [] }];
      state = "ready";
    }

    function loadLevel(idx, keepScore) {
      lvlIdx = idx % BK_LEVELS.length;
      if (!keepScore) { score = 0; lives = 3; }
      paddle.w = 116; paddle.x = W / 2 - 58; paddle.wideUntil = 0;
      fireballUntil = 0;
      powerups = []; sparks = []; rings = []; floaters = [];
      buildBricks(lvlIdx);
      resetBallOnPaddle();
      updateHud();
    }

    function launchBalls() {
      if (state === "ready") {
        state = "play";
        balls.forEach((b) => {
          b.stuck = false;
          const ang = -Math.PI / 2 + (Math.random() - 0.5) * 0.55;
          const sp = 5.4 + lvlIdx * 0.25;
          b.vx = Math.cos(ang) * sp;
          b.vy = Math.sin(ang) * sp;
        });
        helpers.playUrl(S.SFX("ball_tap"), true);
      }
    }

    function spawnBurst(x, y, col, n) {
      rings.push({ x, y, r: 6, col, life: 1 });
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 4.2;
        sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 2.5 + Math.random() * 3.5, col, life: 1 });
      }
    }

    function maybeDropPowerup(b) {
      if (Math.random() > 0.26) return;
      const types = [
        { kind: "wide",  label: "↔️", text: "↔️ THANH DÀI!",  col: "#38BDF8" },
        { kind: "multi", label: "⚡", text: "⚡ ĐA BÓNG x3!", col: "#FACC15" },
        { kind: "fire",  label: "🔥", text: "🔥 BÓNG LỬA!",   col: "#F97316" },
        { kind: "life",  label: "❤️", text: "❤️ +1 MẠNG!",   col: "#F43F5E" }
      ];
      const pick = types[Math.floor(Math.random() * types.length)];
      powerups.push({ x: b.x + b.w / 2, y: b.y + b.h / 2, vy: 2.35, ...pick });
    }

    function applyPowerup(pu) {
      const now = performance.now();
      helpers.playUrl(S.SFX("star2"), true);
      floaters.push({ x: paddle.x + paddle.w / 2, y: paddle.y - 16, text: pu.text, col: pu.col, life: 1.2 });
      if (pu.kind === "wide") { paddle.w = 172; paddle.wideUntil = now + 11000; }
      else if (pu.kind === "fire") { fireballUntil = now + 7500; }
      else if (pu.kind === "life") { lives = Math.min(5, lives + 1); updateHud(); }
      else if (pu.kind === "multi" && balls.length) {
        const src = balls[0];
        [-0.4, 0.4].forEach((da) => {
          const ang = Math.atan2(src.vy, src.vx) + da;
          const sp = Math.hypot(src.vx, src.vy) || 5.5;
          balls.push({ x: src.x, y: src.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: src.r, stuck: false, trail: [] });
        });
      }
    }

    function updateHud() {
      const sEl = container.querySelector("#bk-score");
      const bEl = container.querySelector("#bk-best");
      const lEl = container.querySelector("#bk-lives");
      const ov = container.querySelector("#bk-overlay");
      if (sEl) sEl.textContent = String(score);
      if (bEl) bEl.textContent = String(best);
      if (lEl) lEl.textContent = "❤️".repeat(Math.max(0, lives));
      if (ov) {
        if (state === "win" || state === "over") {
          ov.style.display = "flex";
          const isWin = state === "win";
          ov.innerHTML = `<div class="k34-overlay-stars">${isWin ? "🏆 ★ 🏆" : "🧱 💥 🧱"}</div>
            <h2>${helpers.esc(isWin ? helpers.t(`Phá sạch màn ${BK_LEVELS[lvlIdx].name}!`, `Cleared ${BK_LEVELS[lvlIdx].name}!`) : helpers.t(`Hết bóng rồi! Điểm: ${score}`, `Game Over! Score: ${score}`))}</h2>
            <p>${helpers.esc(helpers.t(`Kỷ lục cao nhất: ${best} điểm`, `Best Score: ${best}`))}</p>
            <div class="k34-top-group">
              ${isWin ? `<button class="k34-btn is-primary" data-bk-act="next">➡️ ${helpers.esc(helpers.t("Màn tiếp theo", "Next Stage"))}</button>` : ""}
              <button class="k34-btn${isWin ? "" : " is-primary"}" data-bk-act="restart">🔄 ${helpers.esc(helpers.t("Chơi lại", "Play Again"))}</button>
            </div>`;
        } else {
          ov.style.display = "none";
        }
      }
    }

    function stepAndDraw(now) {
      rafId = requestAnimationFrame(stepAndDraw);
      if (!ctx) return;
      const tSec = now * 0.001;

      if (paddle.wideUntil && now > paddle.wideUntil) { paddle.w = 116; paddle.wideUntil = 0; }
      const isFire = fireballUntil > now;

      if (keys.left) paddle.x -= 7.8;
      if (keys.right) paddle.x += 7.8;
      paddle.x = Math.max(8, Math.min(W - paddle.w - 8, paddle.x));

      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        if (b.stuck) { b.x = paddle.x + paddle.w / 2; b.y = paddle.y - b.r - 1; continue; }
        b.trail.push({ x: b.x, y: b.y });
        if (b.trail.length > 10) b.trail.shift();

        b.x += b.vx; b.y += b.vy;
        if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx); }
        if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx); }
        if (b.y - b.r < 0) { b.y = b.r; b.vy = Math.abs(b.vy); }

        if (b.vy > 0 && b.y + b.r >= paddle.y && b.y - b.r <= paddle.y + paddle.h && b.x >= paddle.x - 4 && b.x <= paddle.x + paddle.w + 4) {
          const hit = (b.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
          const ang = -Math.PI / 2 + hit * 1.15;
          const sp = Math.min(7.9, Math.hypot(b.vx, b.vy) + 0.05);
          b.vx = Math.cos(ang) * sp; b.vy = Math.sin(ang) * sp;
          b.y = paddle.y - b.r - 1;
          spawnBurst(b.x, paddle.y, "#38BDF8", 5);
          helpers.playUrl(S.SFX("tap"), true);
        }

        for (let j = bricks.length - 1; j >= 0; j--) {
          const br = bricks[j];
          if (b.x + b.r > br.x && b.x - b.r < br.x + br.w && b.y + b.r > br.y && b.y - b.r < br.y + br.h) {
            if (!isFire) {
              const ox = Math.min(b.x + b.r - br.x, br.x + br.w - (b.x - b.r));
              const oy = Math.min(b.y + b.r - br.y, br.y + br.h - (b.y - b.r));
              if (ox < oy) b.vx = -b.vx; else b.vy = -b.vy;
            }
            br.hp -= isFire ? 2 : 1;
            spawnBurst(br.x + br.w / 2, br.y + br.h / 2, br.col, 11);
            if (br.hp <= 0) {
              bricks.splice(j, 1);
              score += 15;
              if (score > best) { best = score; saveBest("kidplus_brick_best", best); }
              floaters.push({ x: br.x + br.w / 2, y: br.y + br.h / 2, text: "+15", col: "#FEF08A", life: 0.85 });
              maybeDropPowerup(br);
              helpers.playUrl(S.SFX("bubble_pop"), true);
              updateHud();
            } else {
              helpers.playUrl(S.SFX("tap"), true);
            }
            if (!isFire) break;
          }
        }
        if (b.y - b.r > H) balls.splice(i, 1);
      }

      if (state === "play" && balls.length === 0) {
        lives -= 1;
        helpers.playUrl(S.SFX("boom"), true);
        if (lives <= 0) { state = "over"; updateHud(); }
        else { resetBallOnPaddle(); updateHud(); }
      }
      if (state === "play" && bricks.length === 0) {
        state = "win";
        S.markLevelDone(helpers.activeId, "kids34_brick_breaker", lvlIdx + 1);
        helpers.onPackProgress("kids34_brick_breaker", S.doneLevelCount(helpers.activeId, "kids34_brick_breaker"), BK_LEVELS.length);
        helpers.playUrl(S.SFX("hooray"), true);
        updateHud();
      }

      for (let i = powerups.length - 1; i >= 0; i--) {
        const pu = powerups[i];
        pu.y += pu.vy;
        if (pu.y + 14 >= paddle.y && pu.y - 14 <= paddle.y + paddle.h && pu.x >= paddle.x - 10 && pu.x <= paddle.x + paddle.w + 10) {
          applyPowerup(pu); powerups.splice(i, 1);
        } else if (pu.y > H + 20) powerups.splice(i, 1);
      }

      // Nền Ngân Hà cực quang lấp lánh
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#090D24"); bg.addColorStop(0.55, "#1E1B4B"); bg.addColorStop(1, "#3B0764");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Dải cực quang mờ trôi chậm
      const neb = ctx.createRadialGradient(W * (0.3 + 0.15 * Math.sin(tSec * 0.4)), H * 0.35, 20, W * 0.5, H * 0.4, 340);
      neb.addColorStop(0, "rgba(236, 72, 153, 0.22)");
      neb.addColorStop(0.5, "rgba(56, 189, 248, 0.14)");
      neb.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = neb; ctx.fillRect(0, 0, W, H);

      // Sao trời nhấp nháy
      stars.forEach((st) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.28 + 0.6 * Math.abs(Math.sin(tSec * 1.8 + st.ph))).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      });

      // Thanh đếm ngược Power-up trên đỉnh
      let barX = 18;
      if (isFire) {
        const pct = Math.max(0, (fireballUntil - now) / 7500);
        ctx.fillStyle = "rgba(251, 146, 60, 0.25)"; ctx.beginPath(); ctx.roundRect(barX, 12, 130, 14, 7); ctx.fill();
        ctx.fillStyle = "#F97316"; ctx.beginPath(); ctx.roundRect(barX, 12, 130 * pct, 14, 7); ctx.fill();
        ctx.fillStyle = "#FFF"; ctx.font = "900 10px system-ui"; ctx.textAlign = "center"; ctx.fillText("🔥 BÓNG LỬA", barX + 65, 22);
        barX += 140;
      }
      if (paddle.wideUntil > now) {
        const pct = Math.max(0, (paddle.wideUntil - now) / 11000);
        ctx.fillStyle = "rgba(56, 189, 248, 0.25)"; ctx.beginPath(); ctx.roundRect(barX, 12, 130, 14, 7); ctx.fill();
        ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.roundRect(barX, 12, 130 * pct, 14, 7); ctx.fill();
        ctx.fillStyle = "#FFF"; ctx.font = "900 10px system-ui"; ctx.textAlign = "center"; ctx.fillText("↔️ THANH DÀI", barX + 65, 22);
      }

      // Gạch pha lê bóng bẩy
      bricks.forEach((br) => {
        ctx.save();
        ctx.fillStyle = br.col;
        ctx.beginPath(); ctx.roundRect(br.x, br.y, br.w, br.h, 7); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.38)";
        ctx.beginPath(); ctx.roundRect(br.x + 3, br.y + 2, br.w - 6, 6, 3); ctx.fill();
        ctx.strokeStyle = br.hp > 1 ? "#FFFFFF" : "rgba(255,255,255,0.45)";
        ctx.lineWidth = br.hp > 1 ? 2.4 : 1.2;
        ctx.stroke();
        if (br.hp > 1) {
          ctx.fillStyle = "#0F172A"; ctx.font = "900 11px system-ui"; ctx.textAlign = "center";
          ctx.fillText("★", br.x + br.w / 2, br.y + 15);
        }
        ctx.restore();
      });

      // Vòng sóng nổ shockwave
      for (let i = rings.length - 1; i >= 0; i--) {
        const rg = rings[i];
        rg.r += 2.6; rg.life -= 0.06;
        if (rg.life <= 0) { rings.splice(i, 1); continue; }
        ctx.globalAlpha = rg.life * 0.7; ctx.strokeStyle = rg.col; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      powerups.forEach((pu) => {
        ctx.save();
        ctx.shadowColor = pu.col; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(pu.x, pu.y, 15, 0, Math.PI * 2);
        ctx.fillStyle = pu.col; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.font = "15px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(pu.label, pu.x, pu.y + 1);
        ctx.restore();
      });

      // Thanh đỡ neon phát sáng
      ctx.save();
      ctx.shadowColor = isFire ? "#F97316" : "#38BDF8"; ctx.shadowBlur = 16;
      const pGrad = ctx.createLinearGradient(paddle.x, 0, paddle.x + paddle.w, 0);
      pGrad.addColorStop(0, "#38BDF8"); pGrad.addColorStop(0.5, isFire ? "#FB923C" : "#A855F7"); pGrad.addColorStop(1, "#F472B6");
      ctx.fillStyle = pGrad;
      ctx.beginPath(); ctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 8); ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
      ctx.restore();

      balls.forEach((b) => {
        b.trail.forEach((pt, idx) => {
          const a = (idx + 1) / b.trail.length;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, b.r * a * 0.85, 0, Math.PI * 2);
          ctx.fillStyle = isFire ? `rgba(251, 146, 60, ${a * 0.6})` : `rgba(56, 189, 248, ${a * 0.45})`;
          ctx.fill();
        });
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = isFire ? "#FDE047" : "#FFFFFF"; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = isFire ? "#F97316" : "#38BDF8"; ctx.stroke();
      });

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.1; sp.life -= 0.04;
        if (sp.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = sp.life; ctx.fillStyle = sp.col;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2); ctx.fill();
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.0; fl.life -= 0.028;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, fl.life);
        ctx.font = "900 15px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 3.5; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = fl.col; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;

      if (state === "ready") {
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        ctx.beginPath(); ctx.roundRect(W / 2 - 190, H / 2 + 30, 380, 52, 16); ctx.fill();
        ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 16px system-ui"; ctx.textAlign = "center";
        ctx.fillText(helpers.t("👆 Bấm chuột / chạm màn hình để phóng bóng!", "👆 Click or Tap to Launch Ball!"), W / 2, H / 2 + 62);
      }
    }

    function buildUI() {
      const { t, esc } = helpers;
      const lvlOpts = BK_LEVELS.map((lv, i) => `<option value="${i}"${i === lvlIdx ? " selected" : ""}>${esc(lv.name)}</option>`).join("");
      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <select class="pr-select" id="bk-lvl-sel">${lvlOpts}</select>
            <span class="k34-badge is-gold">⭐ <b id="bk-score">${score}</b></span>
            <span class="k34-badge">🏆 <b id="bk-best">${best}</b></span>
            <span class="k34-badge" style="background:#ffe4e6;color:#be123c" id="bk-lives">${"❤️".repeat(lives)}</span>
          </div>
          <div class="k34-top-group">
            ${bgmButtonsHtml("data-bk-act", helpers)}
            <button class="k34-btn" data-bk-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="fm-stage is-brick is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_breakout_arcade_v15.jpg")}')">
          <div class="fm-tip-banner" style="background:rgba(255,255,255,0.14);color:#fef08a;border-color:rgba(255,255,255,0.28)">🧱 ${esc(t("Di chuột hoặc kéo tay để đỡ bóng · Hứng vật phẩm rơi xuống: ↔️ Thanh dài · ⚡ Đa bóng x3 · 🔥 Bóng lửa xuyên gạch!", "Move mouse or drag to steer paddle · Catch: ↔️ Wide · ⚡ Multi-ball · 🔥 Fireball!"))}</div>
          <div class="bk-canvas-box">
            <canvas id="bk-canvas" class="bk-canvas" style="aspect-ratio:${W}/${H}"></canvas>
            <div class="k34-overlay" id="bk-overlay" style="display:none"></div>
          </div>
        </div>
      </div>`;

      const cv = container.querySelector("#bk-canvas");
      ctx = setupHiDpiCanvas(cv, W, H);
      const moveToClient = (clientX) => {
        const rect = cv.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * W;
        paddle.x = Math.max(8, Math.min(W - paddle.w - 8, x - paddle.w / 2));
      };
      cv.addEventListener("pointermove", (e) => moveToClient(e.clientX));
      cv.addEventListener("pointerdown", (e) => { moveToClient(e.clientX); launchBalls(); });
      const sel = container.querySelector("#bk-lvl-sel");
      if (sel) sel.onchange = () => loadLevel(Number(sel.value) || 0, false);
      updateHud();
    }

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a") keys.left = true;
      if (e.key === "ArrowRight" || e.key === "d") keys.right = true;
      if (e.key === " ") { e.preventDefault(); launchBalls(); }
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a") keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    container.onclick = (ev) => {
      const aBtn = ev.target.closest("[data-bk-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.bkAct;
      if (act === "restart") loadLevel(lvlIdx, false);
      else if (act === "next") { loadLevel((lvlIdx + 1) % BK_LEVELS.length, true); buildUI(); }
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); S.stopGameBgm(); window.removeEventListener("keydown", onKeyDown); window.removeEventListener("keyup", onKeyUp); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    buildUI();
    loadLevel(0, false);
    rafId = requestAnimationFrame(stepAndDraw);
  }

  // =====================================================================
  // GAME 5: 🐦 CHIM BAY VƯỢT ỐNG (BẦU TRỜI 3 LỚP PARALLAX · 4 NHÂN VẬT)
  // =====================================================================
  const FB_CHARS = [
    { id: "bird",   vi: "🐦 Chim Vàng", en: "🐦 Gold Bird", body: "#FACC15", wing: "#FEF08A", beak: "#F97316", stroke: "#B45309" },
    { id: "parrot", vi: "🦜 Vẹt Xanh",  en: "🦜 Sky Parrot",body: "#38BDF8", wing: "#BAE6FD", beak: "#F43F5E", stroke: "#0369A1" },
    { id: "bee",    vi: "🐝 Ong Mật",   en: "🐝 Honey Bee", body: "#FDE047", wing: "#FFFFFF", beak: "#1E293B", stroke: "#854D0E" },
    { id: "rocket", vi: "🚀 Tên Lửa",   en: "🚀 Rocket",    body: "#F43F5E", wing: "#38BDF8", beak: "#FACC15", stroke: "#9F1239" }
  ];

  function mountFlappyBird(container, helpers) {
    S.cleanup();
    const W = 640, H = 430, GROUND_H = 54;
    let charIdx = 0;
    let bird = { x: 155, y: H / 2 - 20, vy: 0, r: 17 };
    let pipes = [];
    let puffs = [];
    let floaters = [];
    let score = 0;
    let best = loadBest("kidplus_flappy_best", 0);
    let state = "ready";
    let scrollX = 0;
    let pipeTimer = 0;
    let rafId = 0;
    let ctx = null;

    function resetFlappy() {
      bird = { x: 155, y: H / 2 - 22, vy: 0, r: 17 };
      pipes = []; puffs = []; floaters = [];
      score = 0; pipeTimer = 65; state = "ready";
      updateHud();
    }

    function flap() {
      if (state === "over") return;
      if (state === "ready") state = "play";
      bird.vy = -6.7;
      for (let i = 0; i < 6; i++) {
        puffs.push({ x: bird.x - 14, y: bird.y + (Math.random() - 0.5) * 12, vx: -1.6 - Math.random() * 1.5, vy: (Math.random() - 0.5) * 1.6, r: 4 + Math.random() * 4, life: 1 });
      }
      helpers.playUrl(S.SFX("whoosh1"), true);
    }

    function medalFor(sc) {
      if (sc >= 40) return "💎 Kim Cương";
      if (sc >= 25) return "🥇 Huy Chương Vàng";
      if (sc >= 12) return "🥈 Huy Chương Bạc";
      if (sc >= 5) return "🥉 Huy Chương Đồng";
      return "🌟 Cố lên nhé!";
    }

    function updateHud() {
      const sEl = container.querySelector("#fb-score");
      const bEl = container.querySelector("#fb-best");
      const ov = container.querySelector("#fb-overlay");
      if (sEl) sEl.textContent = String(score);
      if (bEl) bEl.textContent = String(best);
      if (ov) {
        if (state === "over") {
          ov.style.display = "flex";
          ov.innerHTML = `<div class="k34-overlay-stars">${score >= 12 ? "🏆 🐦 🏆" : "🐦 ✨ 🌿"}</div>
            <h2>${helpers.esc(helpers.t(`Bay qua ${score} cột ống! · ${medalFor(score)}`, `Passed ${score} Pipes!`))}</h2>
            <p>${helpers.esc(helpers.t(`Kỷ lục cao nhất: ${best} điểm`, `Best Score: ${best}`))}</p>
            <button class="k34-btn is-primary" data-fb-act="restart">🔄 ${helpers.esc(helpers.t("Bay lại ngay!", "Fly Again!"))}</button>`;
        } else {
          ov.style.display = "none";
        }
      }
    }

    function drawCharacter(ch, tSec) {
      ctx.save();
      ctx.translate(bird.x, bird.y);
      const tilt = state === "ready" ? Math.sin(tSec * 5) * 0.08 : Math.max(-0.55, Math.min(1.15, bird.vy * 0.085));
      ctx.rotate(tilt);

      if (ch.id === "rocket") {
        ctx.fillStyle = "#FACC15";
        ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(-34 - Math.sin(tSec * 30) * 6, 0); ctx.lineTo(-18, 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = ch.body; ctx.strokeStyle = ch.stroke; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(6, -1, 6, 0, Math.PI * 2); ctx.fillStyle = "#E0F2FE"; ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = ch.body; ctx.strokeStyle = ch.stroke; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.ellipse(0, 0, 20, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (ch.id === "bee") { ctx.fillStyle = "#1E293B"; ctx.fillRect(-9, -13, 5, 26); ctx.fillRect(0, -14, 5, 28); }
        const wingY = Math.sin(tSec * 18) * 5;
        ctx.fillStyle = ch.wing;
        ctx.beginPath(); ctx.ellipse(-5, 3 + wingY * 0.5, 10, 6.5, -0.25 + wingY * 0.06, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(8, -5, 6, 0, Math.PI * 2); ctx.fillStyle = "#FFFFFF"; ctx.fill();
        ctx.lineWidth = 1.8; ctx.strokeStyle = "#1E293B"; ctx.stroke();
        ctx.beginPath(); ctx.arc(10, -5, 2.7, 0, Math.PI * 2); ctx.fillStyle = "#0F172A"; ctx.fill();
        ctx.fillStyle = ch.beak;
        ctx.beginPath(); ctx.moveTo(16, -2); ctx.lineTo(27, 2.5); ctx.lineTo(16, 7); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    function stepAndDraw(now) {
      rafId = requestAnimationFrame(stepAndDraw);
      if (!ctx) return;
      const tSec = now * 0.001;
      const ch = FB_CHARS[charIdx];

      const skyPhase = Math.floor(score / 10) % 3;
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H - GROUND_H);
      if (skyPhase === 0) {
        skyGrad.addColorStop(0, "#0EA5E9"); skyGrad.addColorStop(0.65, "#BAE6FD"); skyGrad.addColorStop(1, "#FEF9C3");
      } else if (skyPhase === 1) {
        skyGrad.addColorStop(0, "#6D28D9"); skyGrad.addColorStop(0.5, "#FB7185"); skyGrad.addColorStop(1, "#FDE68A");
      } else {
        skyGrad.addColorStop(0, "#020617"); skyGrad.addColorStop(0.6, "#1E1B4B"); skyGrad.addColorStop(1, "#312E81");
      }
      ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, W, H);

      if (skyPhase === 2) {
        ctx.fillStyle = "#FEF08A";
        for (let i = 0; i < 28; i++) {
          const sx = (i * 89 + 20) % W, sy = (i * 53 + 15) % (H - 150);
          ctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(tSec * 2.5 + i));
          ctx.beginPath(); ctx.arc(sx, sy, 1.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        // Trăng lưỡi liềm
        ctx.fillStyle = "#FEF9C3"; ctx.beginPath(); ctx.arc(W - 86, 68, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(W - 76, 62, 21, 0, Math.PI * 2); ctx.fill();
      } else {
        const sunG = ctx.createRadialGradient(W - 88, 68, 8, W - 88, 68, 72);
        sunG.addColorStop(0, "#FEF9C3"); sunG.addColorStop(0.45, "rgba(254,240,138,0.45)"); sunG.addColorStop(1, "rgba(254,240,138,0)");
        ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(W - 88, 68, 72, 0, Math.PI * 2); ctx.fill();
      }

      if (state !== "over") scrollX += state === "play" ? 2.75 : 1.1;

      // Lớp 1: Đỉnh núi xa mờ (Parallax chậm)
      ctx.fillStyle = skyPhase === 2 ? "rgba(49, 46, 129, 0.72)" : skyPhase === 1 ? "rgba(159, 18, 57, 0.36)" : "rgba(56, 189, 248, 0.34)";
      const mOff = -(scrollX * 0.22 % 220);
      ctx.beginPath(); ctx.moveTo(0, H - GROUND_H);
      for (let x = mOff - 220; x <= W + 220; x += 220) {
        ctx.lineTo(x + 110, H - GROUND_H - 115);
        ctx.lineTo(x + 220, H - GROUND_H);
      }
      ctx.closePath(); ctx.fill();

      // Lớp 2: Đồi xanh nhấp nhô (Parallax trung bình)
      ctx.fillStyle = skyPhase === 2 ? "rgba(30, 58, 138, 0.75)" : skyPhase === 1 ? "rgba(190, 24, 93, 0.42)" : "rgba(34, 197, 94, 0.42)";
      const hOff = -(scrollX * 0.48 % 180);
      for (let x = hOff - 180; x <= W + 180; x += 180) {
        ctx.beginPath(); ctx.arc(x + 90, H - GROUND_H + 14, 96, Math.PI, 0); ctx.fill();
      }

      // Lớp 3: Mây bồng bềnh
      ctx.fillStyle = skyPhase === 2 ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.82)";
      for (let i = 0; i < 5; i++) {
        const cx = ((i * 170 - scrollX * 0.35) % (W + 140) + (W + 140)) % (W + 140) - 70;
        const cy = 62 + (i % 3) * 44;
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.arc(cx + 18, cy - 6, 24, 0, Math.PI * 2); ctx.arc(cx + 38, cy, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      if (state === "ready") {
        bird.y = H / 2 - 24 + Math.sin(tSec * 4.5) * 10;
      } else if (state === "play") {
        bird.vy += 0.36;
        bird.y += bird.vy;
        pipeTimer -= 1;
        if (pipeTimer <= 0) {
          const gap = Math.max(118, 148 - Math.min(28, score));
          const topH = 54 + Math.random() * (H - GROUND_H - gap - 108);
          pipes.push({ x: W + 30, w: 62, topH, gap, passed: false });
          pipeTimer = 96;
        }
        for (let i = pipes.length - 1; i >= 0; i--) {
          const p = pipes[i];
          p.x -= 2.85 + Math.min(1.2, score * 0.03);
          if (!p.passed && p.x + p.w < bird.x) {
            p.passed = true; score += 1;
            if (score > best) { best = score; saveBest("kidplus_flappy_best", best); }
            if (score >= 5) {
              S.markLevelDone(helpers.activeId, "kids34_flappy_bird", score >= 25 ? 3 : score >= 12 ? 2 : 1);
              helpers.onPackProgress("kids34_flappy_bird", S.doneLevelCount(helpers.activeId, "kids34_flappy_bird"), 3);
            }
            const phaseNote = score === 10 ? "🌅 HOÀNG HÔN!" : score === 20 ? "🌌 ĐÊM SAO!" : "+1 ⭐";
            floaters.push({ x: bird.x, y: bird.y - 24, text: phaseNote, life: 1.15 });
            helpers.playUrl(S.SFX(score % 10 === 0 ? "star2" : "star1"), true);
            updateHud();
          }
          const hr = bird.r - 3;
          if (bird.x + hr > p.x && bird.x - hr < p.x + p.w && (bird.y - hr < p.topH || bird.y + hr > p.topH + p.gap)) {
            state = "over"; helpers.playUrl(S.SFX("boom"), true); updateHud();
          }
          if (p.x + p.w < -20) pipes.splice(i, 1);
        }
        if (bird.y + bird.r >= H - GROUND_H || bird.y - bird.r < 0) {
          bird.y = Math.min(H - GROUND_H - bird.r, Math.max(bird.r, bird.y));
          state = "over"; helpers.playUrl(S.SFX("boom"), true); updateHud();
        }
      }

      // Ống 3D ngọc lục bảo có ánh sáng kim loại
      pipes.forEach((p) => {
        const pg = ctx.createLinearGradient(p.x, 0, p.x + p.w, 0);
        pg.addColorStop(0, "#14532D"); pg.addColorStop(0.28, "#86EFAC"); pg.addColorStop(0.55, "#22C55E"); pg.addColorStop(1, "#14532D");
        ctx.fillStyle = pg; ctx.strokeStyle = "#052E16"; ctx.lineWidth = 2.4;

        ctx.fillRect(p.x, 0, p.w, p.topH); ctx.strokeRect(p.x, 0, p.w, p.topH);
        ctx.beginPath(); ctx.roundRect(p.x - 5, p.topH - 22, p.w + 10, 22, 6); ctx.fill(); ctx.stroke();

        const botY = p.topH + p.gap, botH = H - GROUND_H - botY;
        ctx.fillRect(p.x, botY, p.w, botH); ctx.strokeRect(p.x, botY, p.w, botH);
        ctx.beginPath(); ctx.roundRect(p.x - 5, botY, p.w + 10, 22, 6); ctx.fill(); ctx.stroke();
      });

      // Mặt đất cỏ xanh trượt
      ctx.fillStyle = "#16A34A"; ctx.fillRect(0, H - GROUND_H, W, 16);
      ctx.fillStyle = "#B45309"; ctx.fillRect(0, H - GROUND_H + 16, W, GROUND_H - 16);
      ctx.fillStyle = "#4ADE80";
      const stripeOff = -(scrollX % 36);
      for (let sx = stripeOff; sx < W + 36; sx += 36) {
        ctx.beginPath(); ctx.moveTo(sx, H - GROUND_H); ctx.lineTo(sx + 18, H - GROUND_H); ctx.lineTo(sx + 8, H - GROUND_H + 16); ctx.lineTo(sx - 10, H - GROUND_H + 16); ctx.closePath(); ctx.fill();
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const pf = puffs[i];
        pf.x += pf.vx; pf.y += pf.vy; pf.life -= 0.05;
        if (pf.life <= 0) { puffs.splice(i, 1); continue; }
        ctx.globalAlpha = pf.life * 0.85; ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.arc(pf.x, pf.y, pf.r * pf.life, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      drawCharacter(ch, tSec);

      for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        fl.y -= 1.25; fl.life -= 0.028;
        if (fl.life <= 0) { floaters.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, fl.life);
        ctx.font = "900 20px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#78350F"; ctx.lineWidth = 4; ctx.strokeText(fl.text, fl.x, fl.y);
        ctx.fillStyle = "#FEF08A"; ctx.fillText(fl.text, fl.x, fl.y);
      }
      ctx.globalAlpha = 1;

      ctx.font = "900 40px system-ui"; ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(15,23,42,0.75)"; ctx.lineWidth = 6; ctx.strokeText(String(score), W / 2, 54);
      ctx.fillStyle = "#FFFFFF"; ctx.fillText(String(score), W / 2, 54);

      if (state === "ready") {
        ctx.fillStyle = "rgba(15,23,42,0.72)";
        ctx.beginPath(); ctx.roundRect(W / 2 - 180, H / 2 + 44, 360, 52, 16); ctx.fill();
        ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 17px system-ui";
        ctx.fillText(helpers.t("👆 Chạm màn hình hoặc phím Space để bay!", "👆 Tap or Press Space to Flap!"), W / 2, H / 2 + 76);
      }
    }

    function buildUI() {
      const { t, esc } = helpers;
      const charBtns = FB_CHARS.map((c, i) => `<button class="k34-btn${charIdx === i ? " is-primary" : ""}" data-fb-char="${i}">${esc(t(c.vi, c.en))}</button>`).join("");
      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge is-gold">⭐ <b id="fb-score">${score}</b></span>
            <span class="k34-badge">🏆 <b id="fb-best">${best}</b></span>
            <div class="k34-seg-group">${charBtns}</div>
          </div>
          <div class="k34-top-group">
            ${bgmButtonsHtml("data-fb-act", helpers)}
            <button class="k34-btn" data-fb-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="fm-stage is-flappy">
          <div class="fm-tip-banner">🏅 ${esc(t("Mốc huy chương: 🥉 5 điểm · 🥈 12 điểm · 🥇 25 điểm · 💎 40 điểm · Bầu trời tự chuyển Ngày → Hoàng Hôn → Đêm Sao!", "Medals: 🥉 5 · 🥈 12 · 🥇 25 · 💎 40 · Sky shifts from Day → Sunset → Starry Night!"))}</div>
          <div class="bk-canvas-box">
            <canvas id="fb-canvas" class="bk-canvas" style="aspect-ratio:${W}/${H}"></canvas>
            <div class="k34-overlay" id="fb-overlay" style="display:none"></div>
          </div>
        </div>
      </div>`;

      const cv = container.querySelector("#fb-canvas");
      ctx = setupHiDpiCanvas(cv, W, H);
      cv.addEventListener("pointerdown", (e) => { e.preventDefault(); flap(); });
      updateHud();
    }

    const onKey = (e) => {
      if (e.key === " " || e.key === "ArrowUp" || e.key === "w") {
        e.preventDefault();
        if (state === "over") resetFlappy();
        else flap();
      }
    };
    window.addEventListener("keydown", onKey);

    container.onclick = (ev) => {
      const cBtn = ev.target.closest("[data-fb-char]");
      if (cBtn) { charIdx = Number(cBtn.dataset.fbChar); buildUI(); return; }
      const aBtn = ev.target.closest("[data-fb-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.fbAct;
      if (act === "restart") resetFlappy();
      else if (act === "bgm-next") { S.nextGameBgm(helpers); buildUI(); }
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); buildUI(); }
    };

    S.setCleanup(() => { cancelAnimationFrame(rafId); S.stopGameBgm(); window.removeEventListener("keydown", onKey); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    buildUI();
    resetFlappy();
    rafId = requestAnimationFrame(stepAndDraw);
  }

  // =====================================================================
  // ĐĂNG KÝ 5 TRÒ CHƠI GIẢI TRÍ KINH ĐIỂN VÀO KHO CẢ NHÀ & NGƯỜI LỚN
  // =====================================================================
  G.registerGame({
    id: "kids34_caro",
    subject: "cungchoi",
    kind: "caro-gomoku",
    mechanic: "board",
    family: true,
    title: { vi: "Cờ Ca-rô 5 Quân · AI & 2 Người", en: "Caro 5-in-a-Row (AI & 2P)" },
    tag: { vi: "Bàn gỗ Goban · Nhạc Lo-Fi", en: "Goban Board · AI & 2P" },
    desc: {
      vi: "Cờ Ca-rô 11×11 bàn gỗ sang trọng! Đấu trí Máy thông minh (Dễ / Khó) hoặc 2 Người Chơi, có nhạc nền thư giãn & đi lại.",
      en: "Crafted 11×11 Goban Gomoku! Challenge Smart AI or 2-Player pass-and-play with relaxing Lo-Fi music."
    },
    bg: "#FEF3C7",
    cardBg: "#FFFBEB",
    accent: "#E11D48",
    thumb: "/app/ui/kids34_caro.svg",
    cursor: "❌"
  }, mountCaro);

  G.registerGame({
    id: "kids34_minesweeper",
    subject: "cungchoi",
    kind: "minesweeper",
    mechanic: "logic",
    family: true,
    title: { vi: "Dò Mìn Cổ Điển · 3 Cấp Độ", en: "Classic Minesweeper" },
    tag: { vi: "Console LED · 3 cấp độ", en: "LED Console · 3 Modes" },
    desc: {
      vi: "Huyền thoại Dò Mìn với bảng LED đồng hồ & mặt cười kinh điển! An toàn nước đầu, mở nhanh & cắm cờ 🚩 mượt trên điện thoại.",
      en: "Classic Minesweeper console with LED counters, safe first click, quick chord & mobile Flag toggle."
    },
    bg: "#E0F2FE",
    cardBg: "#F0F9FF",
    accent: "#0284C7",
    thumb: "/app/ui/kids34_minesweeper.svg",
    cursor: "💣"
  }, mountMinesweeper);

  G.registerGame({
    id: "kids34_snake",
    subject: "cungchoi",
    kind: "neon-snake",
    mechanic: "arcade",
    family: true,
    title: { vi: "Rắn Săn Mồi Hoa Quả · 3 Tốc Độ", en: "Fruit Snake Arcade" },
    tag: { vi: "Vườn Đom Đóm · Xuyên tường", en: "Arcade · 3 Speeds" },
    desc: {
      vi: "Rắn Săn Mồi 3D vườn đom đóm siêu mượt ăn hoa quả & ngôi sao vàng! 3 tốc độ, nhạc Arcade sôi động, vuốt hoặc phím mũi tên.",
      en: "Smooth 60fps Firefly Garden Snake with 3 speeds, wrap-wall toggle, golden stars & Arcade BGM."
    },
    bg: "#DCFCE7",
    cardBg: "#F0FDF4",
    accent: "#16A34A",
    thumb: "/app/ui/kids34_snake.svg",
    cursor: "🐍"
  }, mountSnake);

  G.registerGame({
    id: "kids34_brick_breaker",
    subject: "cungchoi",
    kind: "brick-breaker",
    mechanic: "arcade",
    family: true,
    title: { vi: "Phá Gạch Cầu Vồng · 6 Màn Đỉnh", en: "Rainbow Brick Breaker" },
    tag: { vi: "Ngân Hà Neon · Đa bóng x3", en: "6 Stages · Power-Ups" },
    desc: {
      vi: "Hứng bóng phá gạch cực quang 6 màn xếp hình đẹp mắt & vật phẩm rơi: Thanh dài ↔️, Đa bóng ⚡x3, Bóng lửa 🔥 xuyên gạch!",
      en: "Neon Aurora brick breaker with 6 handcrafted stages and Wide, Multi-ball & Fireball power-ups!"
    },
    bg: "#EDE9FE",
    cardBg: "#F5F3FF",
    accent: "#7C3AED",
    thumb: "/app/ui/kids34_brick_breaker.svg",
    cursor: "🧱"
  }, mountBrickBreaker);

  G.registerGame({
    id: "kids34_flappy_bird",
    subject: "cungchoi",
    kind: "flappy-sky",
    mechanic: "arcade",
    family: true,
    title: { vi: "Chim Bay Vượt Ống · 4 Nhân Vật", en: "Flappy Sky Arcade" },
    tag: { vi: "Parallax 3 lớp · Huy chương", en: "1-Tap · Parallax Sky" },
    desc: {
      vi: "Game 1 chạm gây nghiện với bầu trời 3 lớp núi mây chuyển Ngày → Hoàng Hôn → Đêm Sao & 4 nhân vật cực ngầu!",
      en: "Addictive 1-tap Flappy Arcade with 3-layer parallax scenery, 4 characters & medals!"
    },
    bg: "#E0F2FE",
    cardBg: "#F0F9FF",
    accent: "#0EA5E9",
    thumb: "/app/ui/kids34_flappy_bird.svg",
    cursor: "🐦"
  }, mountFlappyBird);
})();
