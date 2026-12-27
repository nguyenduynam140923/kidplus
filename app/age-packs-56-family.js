/* =====================================================================
   KIDPlus — Bộ 6 Siêu Phẩm Cho Tab 5–6 Tuổi (Tiền Tiểu Học) & Cả Nhà Cùng Chơi
   [5–6 tuổi — Chuẩn bị vào Lớp 1]:
     8.  ⏰ Bé Học Xem Đồng Hồ (Xoay kim khám phá + Đố giờ đúng/rưỡi + Gợi ý đọc kim)
     9.  📝 Ghép Vần & Đánh Vần Tiếng Việt (16 từ có hình + Gợi ý từng chữ)
     10. 🧮 Siêu Tính Nhẩm Lớp 1 (+ − phạm vi 20 & So sánh < = > có chấm đếm trực quan)
     11. 🌍 Khám Phá Hệ Mặt Trời & Đố Vui Vũ Trụ (Mặt Trời + 8 hành tinh có thuyết minh Việt)
   [Cả nhà cùng chơi — Nâng tổng lên 16 trò kinh điển]:
     12. ⚫ Cờ Lật Othello / Reversi (Đấu Máy thông minh & 2 Người + Gợi ý nước hay)
     13. 🀄 Xếp Gạch Mạt Chược Đôi Hình (3 cấp độ + Gợi ý cặp sáng + Xáo bài)
   Phương châm: Tường minh · Đẹp mắt · Hướng dẫn chi tiết · Gợi ý thông minh!
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!REG || !SH) return;

  const VI = (name) => `/app/voices/vi/${name}.mp3`;
  const SFX = SH.SFX;

  let aCtx = null;
  function getCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!aCtx) aCtx = new AC();
    if (aCtx.state === "suspended") aCtx.resume().catch(() => {});
    return aCtx;
  }
  function beep(on, freq, dur, wave, endF) {
    if (!on) return;
    const ctx = getCtx();
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = wave || "triangle";
    osc.frequency.setValueAtTime(freq, t);
    if (endF) osc.frequency.exponentialRampToValueAtTime(endF, t + dur);
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  function burst(container, x, y, n) {
    const cols = ["#EF4444", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
    const ring = document.createElement("span");
    ring.className = "kw-burst-ring";
    ring.style.left = x + "px"; ring.style.top = y + "px";
    container.appendChild(ring);
    setTimeout(() => ring.remove(), 580);
    for (let i = 0; i < (n || 18); i++) {
      const el = document.createElement("span");
      el.className = "kw-burst-star";
      el.textContent = i % 3 === 0 ? "★" : (i % 3 === 1 ? "✦" : "✨");
      const ang = (Math.PI * 2 * i) / (n || 18) + Math.random() * 0.3;
      const d = 40 + Math.random() * 82;
      el.style.left = x + "px"; el.style.top = y + "px";
      el.style.color = cols[i % cols.length];
      el.style.setProperty("--bx", (Math.cos(ang) * d).toFixed(1) + "px");
      el.style.setProperty("--by", (Math.sin(ang) * d - 18).toFixed(1) + "px");
      container.appendChild(el);
      setTimeout(() => el.remove(), 780);
    }
  }

  // =====================================================================
  // 8. ⏰ BÉ HỌC XEM ĐỒNG HỒ (5–6 TUỔI)
  // =====================================================================
  function renderClockSvg(hour, minute) {
    const h12 = hour % 12;
    const hAng = (h12 + minute / 60) * 30 - 90;
    const mAng = minute * 6 - 90;
    const rad = (a) => (a * Math.PI) / 180;
    const hx = 150 + Math.cos(rad(hAng)) * 68;
    const hy = 150 + Math.sin(rad(hAng)) * 68;
    const mx = 150 + Math.cos(rad(mAng)) * 102;
    const my = 150 + Math.sin(rad(mAng)) * 102;

    let nums = "";
    for (let n = 1; n <= 12; n++) {
      const a = rad(n * 30 - 90);
      const tx = 150 + Math.cos(a) * 116;
      const ty = 150 + Math.sin(a) * 116 + 7;
      nums += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" font-weight="900" fill="${n % 3 === 0 ? "#1D4ED8" : "#334155"}">${n}</text>`;
    }
    let ticks = "";
    for (let i = 0; i < 60; i++) {
      const a = rad(i * 6 - 90);
      const r1 = i % 5 === 0 ? 132 : 137;
      ticks += `<line x1="${(150 + Math.cos(a) * r1).toFixed(1)}" y1="${(150 + Math.sin(a) * r1).toFixed(1)}" x2="${(150 + Math.cos(a) * 142).toFixed(1)}" y2="${(150 + Math.sin(a) * 142).toFixed(1)}" stroke="${i % 5 === 0 ? "#2563EB" : "#CBD5E1"}" stroke-width="${i % 5 === 0 ? 3.5 : 1.5}" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 300 300" class="ap-clock-svg">
      <circle cx="150" cy="150" r="145" fill="#FFFFFF" stroke="#2563EB" stroke-width="10"/>
      <circle cx="150" cy="150" r="136" fill="#F8FAFC"/>
      ${ticks}${nums}
      <!-- Kim Phút dài màu Xanh dương -->
      <line x1="150" y1="150" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#0EA5E9" stroke-width="8" stroke-linecap="round"/>
      <!-- Kim Giờ ngắn màu Đỏ -->
      <line x1="150" y1="150" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#EF4444" stroke-width="11" stroke-linecap="round"/>
      <circle cx="150" cy="150" r="11" fill="#1E293B" stroke="#FFFFFF" stroke-width="3"/>
    </svg>`;
  }

  function mountClock(container, helpers) {
    let mode = "learn"; // "learn" | "quiz"
    let hour = 7;
    let minute = 0;
    let score = 0;
    let opts = [];
    let wrong = 0;
    let showHint = false;
    let locked = false;
    let alive = true;

    function fmtTime(h, m) { return `${h}:${m === 0 ? "00" : "30"}`; }
    function labelTime(h, m) { return m === 0 ? `${h} giờ đúng` : `${h} giờ 30 phút (rưỡi)`; }

    function dayInfo(h) {
      if (h >= 6 && h <= 10) return { bg: "linear-gradient(135deg,#E0F2FE,#FEF9C3)", ico: "🌅", txt: "Buổi sáng · Đánh răng, ăn sáng đi học!", clip: "clk_morning" };
      if (h >= 11 && h <= 16) return { bg: "linear-gradient(135deg,#BAE6FD,#DCFCE7)", ico: "☀️", txt: "Buổi trưa / Chiều · Ăn cơm, ngủ trưa & vui chơi!", clip: "clk_noon" };
      return { bg: "linear-gradient(135deg,#312E81,#1E1B4B)", ico: "🌙", txt: "Buổi tối · Đánh răng, nghe truyện & đi ngủ ngoan!", clip: "clk_evening", dark: true };
    }

    function nextQuiz() {
      locked = false; wrong = 0; showHint = false;
      hour = 1 + Math.floor(Math.random() * 12);
      minute = Math.random() < 0.55 ? 0 : 30;
      const ansKey = fmtTime(hour, minute);
      const set = new Set([ansKey]);
      while (set.size < 4) {
        const rh = 1 + Math.floor(Math.random() * 12);
        const rm = Math.random() < 0.5 ? 0 : 30;
        set.add(fmtTime(rh, rm));
      }
      opts = SH.shuffle([...set]);
      draw();
    }

    function draw() {
      const info = dayInfo(hour);
      const hintGuide = `🔴 Kim ngắn (Đỏ) chỉ số <b>${hour}</b> · 🔵 Kim dài (Xanh) chỉ số <b>${minute === 0 ? "12 (00 phút)" : "6 (30 phút)"}</b> → <b>${labelTime(hour, minute)}</b>!`;
      let sideHtml = "";
      if (mode === "learn") {
        sideHtml = `<div class="ap-clk-read">${fmtTime(hour, minute)}</div>
          <div class="ap-clk-words">${labelTime(hour, minute)}</div>
          <div class="ap-clk-guide">${hintGuide}</div>
          <div class="ap-clk-btns">
            <button class="kw-chip is-active" data-act="add-h">➕ Thêm 1 giờ</button>
            <button class="kw-chip is-accent" data-act="add-m">⏱️ Đổi :00 / :30</button>
          </div>
          <div class="ap-clk-presets">
            <button class="kw-chip" data-act="preset" data-h="7" data-m="0">🌅 7:00 Sáng</button>
            <button class="kw-chip" data-act="preset" data-h="12" data-m="0">☀️ 12:00 Trưa</button>
            <button class="kw-chip" data-act="preset" data-h="15" data-m="30">⚽ 3:30 Chiều</button>
            <button class="kw-chip" data-act="preset" data-h="21" data-m="0">🌙 9:00 Tối</button>
          </div>`;
      } else {
        const ansKey = fmtTime(hour, minute);
        const optHtml = opts.map((k) => {
          const [oh, om] = k.split(":").map(Number);
          return `<button class="ap-clk-opt${showHint && k === ansKey ? " is-hint" : ""}" data-act="pick" data-k="${k}">
            <b>${k}</b><span>${om === 0 ? `${oh} giờ đúng` : `${oh} giờ rưỡi`}</span>
          </button>`;
        }).join("");
        sideHtml = `<div class="kw-math-prompt">🎯 Nhìn kim Đỏ (giờ) & kim Xanh (phút) rồi chọn giờ đúng nhé!</div>
          ${showHint ? `<div class="ap-clk-guide">💡 Gợi ý: ${hintGuide}</div>` : ""}
          <div class="ap-clk-opts">${optHtml}</div>`;
      }

      container.innerHTML = `<div class="kw-shell ap-clock">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${mode === "learn" ? " is-active" : ""}" data-act="mode" data-m="learn">🔄 Xoay Kim Học Giờ</button>
            <button class="kw-chip${mode === "quiz" ? " is-active" : ""}" data-act="mode" data-m="quiz">🎯 Đố Bé Mấy Giờ?</button>
          </div>
          <div class="kw-bar-group">
            ${mode === "quiz" ? `<button class="kw-chip is-accent" data-act="hint">💡 Gợi ý đọc kim</button>` : ""}
            <span class="kw-progress-pill">⭐ Điểm: <b>${score}</b></span>
          </div>
        </div>
        <div class="ap-clk-layout" style="background:${mode === "learn" ? info.bg : "linear-gradient(135deg,#EFF6FF,#FEF3C7)"}">
          <div class="ap-clk-face-col">
            ${renderClockSvg(hour, minute)}
            <div class="ap-clk-legend"><span>🔴 Kim ngắn = Giờ</span> · <span>🔵 Kim dài = Phút</span></div>
            ${mode === "learn" ? `<div class="ap-clk-day${info.dark ? " is-dark" : ""}">${info.ico} ${info.txt}</div>` : ""}
          </div>
          <div class="ap-clk-side">${sideHtml}</div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      if (locked) return;
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "mode") { mode = btn.dataset.m; if (mode === "quiz") nextQuiz(); else draw(); }
      else if (act === "add-h") { hour = (hour % 24) + 1; beep(helpers.soundOn(), 660, 0.08, "sine"); draw(); }
      else if (act === "add-m") { minute = minute === 0 ? 30 : 0; beep(helpers.soundOn(), 784, 0.08, "sine"); draw(); }
      else if (act === "preset") {
        hour = Number(btn.dataset.h); minute = Number(btn.dataset.m);
        beep(helpers.soundOn(), 660, 0.1, "triangle");
        const clip = dayInfo(hour).clip;
        if (helpers.soundOn()) helpers.playUrl(VI(clip), false);
        draw();
      } else if (act === "hint") { showHint = true; draw(); }
      else if (act === "pick") {
        const ansKey = fmtTime(hour, minute);
        if (btn.dataset.k === ansKey) {
          locked = true; score++;
          SH.markLevelDone(helpers.activeId, "kids56_clock", "q_" + score);
          beep(helpers.soundOn(), 587, 0.15, "triangle", 987);
          burst(container, container.clientWidth / 2, 220, 20);
          if (helpers.soundOn()) helpers.playUrl(VI("praise_great"), false);
          setTimeout(() => { if (alive && mode === "quiz") nextQuiz(); }, 1350);
        } else {
          wrong++;
          beep(helpers.soundOn(), 220, 0.16, "sine", 160);
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 360);
          if (wrong >= 2) { showHint = true; draw(); }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    draw();
  }

  // =====================================================================
  // 9. 📝 GHÉP VẦN & ĐÁNH VẦN TIẾNG VIỆT (5–6 TUỔI)
  // =====================================================================
  const SPELL_WORDS = [
    { word: "CÁ",   vi: "Con cá vàng", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/goldfish.svg", snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Aquatic Animals/goldfish.mp3" },
    { word: "BÒ",   vi: "Con bò sữa",  img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cow.svg",         snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Farm Animals/cow.mp3" },
    { word: "GÀ",   vi: "Gà trống",    img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/rooster.svg",     snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Farm Animals/rooster.mp3" },
    { word: "MÈO",  vi: "Con mèo",     img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cat.svg",         snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Farm Animals/cat.mp3" },
    { word: "CHÓ",  vi: "Con chó",     img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/dog.svg",         snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Farm Animals/dog.mp3" },
    { word: "VỊT",  vi: "Con vịt",     img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg",        snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Farm Animals/duck.mp3" },
    { word: "TÁO",  vi: "Quả táo",     img: "/content/flashcards/tu-lieu/images/topics/Fruits/apple.svg",             snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Fruits/apple.mp3" },
    { word: "NHO",  vi: "Chùm nho",    img: "/content/flashcards/tu-lieu/images/topics/Fruits/grapes.svg",            snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Fruits/grapes.mp3" },
    { word: "CAM",  vi: "Quả cam",     img: "/content/flashcards/tu-lieu/images/topics/Fruits/orange.svg",            snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Fruits/orange.mp3" },
    { word: "VOI",  vi: "Con voi",     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg",    snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Wild Animals/elephant.mp3" },
    { word: "CUA",  vi: "Con cua",     img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/crab.svg",     snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Aquatic Animals/crab.mp3" },
    { word: "RÙA",  vi: "Rùa biển",    img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg",snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Aquatic Animals/sea turtle.mp3" },
    { word: "ONG",  vi: "Con ong",     img: "/content/flashcards/tu-lieu/images/topics/Insects/bee.svg",              snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Insects/bee.mp3" },
    { word: "GẤU",  vi: "Con gấu",     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg",        snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Wild Animals/bear.mp3" },
    { word: "THỎ",  vi: "Con thỏ",     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg",      snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Wild Animals/rabbit.mp3" },
    { word: "NHÀ",  vi: "Ngôi nhà",    img: "/content/flashcards/tu-lieu/images/topics/Places/house.svg",             snd: "/content/flashcards/tu-lieu/sounds/vi/topics/Places/house.mp3" }
  ];

  function mountSpelling(container, helpers) {
    let idx = 0;
    let letters = [];
    let tiles = [];
    let pos = 0;
    let wrong = 0;
    let hintTile = -1;
    let solved = false;
    let score = 0;
    let alive = true;

    function loadWord(i) {
      idx = i % SPELL_WORDS.length;
      const w = SPELL_WORDS[idx];
      letters = [...w.word];
      const decoys = SH.shuffle(["A", "E", "O", "N", "T", "H", "M", "L"].filter((c) => !letters.includes(c))).slice(0, 2);
      tiles = SH.shuffle([...letters, ...decoys].map((ch, k) => ({ id: k, ch, used: false })));
      pos = 0; wrong = 0; hintTile = -1; solved = false;
      draw();
      if (helpers.soundOn()) helpers.playUrl(w.snd, false);
    }

    function draw() {
      const w = SPELL_WORDS[idx];
      const slots = letters.map((ch, i) => `
        <div class="ap-sp-slot${i < pos ? " is-filled" : (i === pos && !solved ? " is-cur" : "")}">
          ${i < pos ? ch : (hintTile >= 0 && i === pos ? `<span class="ap-sp-ghost">${ch}</span>` : "")}
        </div>`).join("");
      const tileBtns = tiles.map((tl, i) => `
        <button class="ap-sp-tile${tl.used ? " is-used" : ""}${hintTile === i ? " is-hint" : ""}" data-act="pick" data-i="${i}" ${tl.used ? "disabled" : ""}>${tl.ch}</button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-spell">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip is-active" data-act="say">🔊 Nghe lại từ</button>
            <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý chữ tiếp theo</button>
          </div>
          <div class="kw-bar-group">
            <span class="kw-progress-pill">📝 Đã ghép: <b>${score}</b> · Từ ${idx + 1}/${SPELL_WORDS.length}</span>
            <button class="kw-chip is-pink" data-act="next">➡️ Từ tiếp</button>
          </div>
        </div>
        <div class="kw-stage-card">
          <div class="kw-math-prompt">${solved ? `🎉 Chính xác! <b>${w.word}</b> (${w.vi})!` : `📝 Bé chạm lần lượt các chữ cái để ghép từ <b>"${w.vi}"</b> nhé!`}</div>
          <div class="ap-sp-hero">
            <button class="ap-sp-pic" data-act="say"><img src="${helpers.assetUrl(w.img)}" alt=""></button>
            <div class="ap-sp-slots">${slots}</div>
          </div>
          <div class="ap-sp-tiles">${tileBtns}</div>
          ${solved ? `<div style="text-align:center"><button class="kw-btn-lg is-green" data-act="next">➡️ Ghép từ tiếp theo</button></div>` : ""}
        </div>
      </div>`;
    }

    function showNextHint() {
      if (solved) return;
      const want = letters[pos];
      hintTile = tiles.findIndex((t) => !t.used && t.ch === want);
      draw();
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      const w = SPELL_WORDS[idx];
      if (act === "say") { if (helpers.soundOn()) helpers.playUrl(w.snd, false); }
      else if (act === "next") loadWord(idx + 1);
      else if (act === "hint") showNextHint();
      else if (act === "pick" && !solved) {
        const ti = Number(btn.dataset.i);
        const tl = tiles[ti];
        if (!tl || tl.used) return;
        if (tl.ch === letters[pos]) {
          tl.used = true;
          pos++; wrong = 0; hintTile = -1;
          beep(helpers.soundOn(), 523 + pos * 110, 0.12, "triangle", 784);
          if (pos >= letters.length) {
            solved = true; score++;
            SH.markLevelDone(helpers.activeId, "kids56_spelling", w.word);
            burst(container, container.clientWidth / 2, 220, 22);
            if (helpers.soundOn()) {
              helpers.playUrl(w.snd, false);
              setTimeout(() => { if (alive) helpers.playUrl(VI("praise_great"), false); }, 1100);
            }
          }
          draw();
        } else {
          wrong++;
          beep(helpers.soundOn(), 220, 0.14, "sine", 160);
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 360);
          if (wrong >= 2) showNextHint();
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    loadWord(0);
  }

  // =====================================================================
  // 10. 🧮 SIÊU TÍNH NHẨM LỚP 1 (+ − PHẠM VI 20 & SO SÁNH < = >)
  // =====================================================================
  function mountGrade1Math(container, helpers) {
    let mode = "add"; // "add" | "sub" | "cmp"
    let q = null;
    let showDots = false;
    let wrong = 0;
    let hint = false;
    let streak = 0;
    let score = 0;
    let locked = false;
    let alive = true;

    function nextQ() {
      locked = false; wrong = 0; hint = false; showDots = false;
      if (mode === "add") {
        const a = 2 + Math.floor(Math.random() * 11);
        const b = 1 + Math.floor(Math.random() * Math.min(9, 20 - a));
        const ans = a + b;
        const set = new Set([ans]);
        while (set.size < 4) set.add(Math.max(2, Math.min(20, ans + Math.floor(Math.random() * 7) - 3)));
        q = { mode, a, b, ans: String(ans), opts: SH.shuffle([...set].map(String)) };
      } else if (mode === "sub") {
        const a = 5 + Math.floor(Math.random() * 15);
        const b = 1 + Math.floor(Math.random() * (a - 1));
        const ans = a - b;
        const set = new Set([ans]);
        while (set.size < 4) set.add(Math.max(0, Math.min(19, ans + Math.floor(Math.random() * 7) - 3)));
        q = { mode, a, b, ans: String(ans), opts: SH.shuffle([...set].map(String)) };
      } else {
        const a = 1 + Math.floor(Math.random() * 15);
        const b = Math.random() < 0.25 ? a : (1 + Math.floor(Math.random() * 15));
        const ans = a > b ? ">" : (a < b ? "<" : "=");
        q = { mode, a, b, ans, opts: ["<", "=", ">"] };
      }
      draw();
    }

    function dotsHtml(n, col) {
      return Array.from({ length: n }, () => `<i class="ap-m-dot" style="background:${col}"></i>`).join("");
    }

    function draw() {
      if (!q) return;
      const eq = q.mode === "add" ? `${q.a} + ${q.b} = ?` : (q.mode === "sub" ? `${q.a} − ${q.b} = ?` : `${q.a}  ⬜  ${q.b}`);
      const helperHtml = showDots ? (q.mode === "sub"
        ? `<div class="ap-m-dots-box">
            <div class="ap-m-dot-grp">${dotsHtml(q.a - q.b, "#22C55E")}${dotsHtml(q.b, "#CBD5E1")}</div>
            <div class="ap-m-dot-cap">Có <b>${q.a}</b> chấm, bỏ đi <b>${q.b}</b> chấm xám → Bé hãy đếm xem còn mấy chấm xanh nhé!</div>
          </div>`
        : `<div class="ap-m-dots-box">
            <div class="ap-m-dot-grp">${dotsHtml(q.a, "#3B82F6")}</div>
            <span class="ap-m-dot-sep">${q.mode === "add" ? "+" : "so với"}</span>
            <div class="ap-m-dot-grp">${dotsHtml(q.b, "#F97316")}</div>
          </div>`) : "";

      const opts = q.opts.map((o) => `
        <button class="kw-num-btn${hint && o === q.ans ? " is-hint" : ""}" data-act="pick" data-v="${o}">${o}</button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-g1math">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${mode === "add" ? " is-active" : ""}" data-act="mode" data-m="add">➕ Cộng phạm vi 20</button>
            <button class="kw-chip${mode === "sub" ? " is-active" : ""}" data-act="mode" data-m="sub">➖ Trừ phạm vi 20</button>
            <button class="kw-chip${mode === "cmp" ? " is-active" : ""}" data-act="mode" data-m="cmp">⚖️ So sánh &lt; = &gt;</button>
          </div>
          <div class="kw-bar-group">
            <button class="kw-chip is-accent" data-act="dots">💡 ${showDots ? "Ẩn chấm đếm" : "Hiện chấm đếm"}</button>
            <span class="kw-progress-pill">🔥 Chuỗi: <b>${streak}</b> · ⭐ <b>${score}</b></span>
          </div>
        </div>
        <div class="kw-stage-card">
          <div class="ap-g1-eq">${eq}</div>
          ${helperHtml}
          <div class="kw-num-row">${opts}</div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      if (locked) return;
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "mode") { mode = btn.dataset.m; nextQ(); }
      else if (act === "dots") { showDots = !showDots; draw(); }
      else if (act === "pick") {
        if (btn.dataset.v === q.ans) {
          locked = true; score++; streak++;
          SH.markLevelDone(helpers.activeId, "kids56_grade1_math", `${mode}_${score}`);
          btn.classList.add("is-correct");
          beep(helpers.soundOn(), 587, 0.14, "triangle", 1046);
          burst(container, container.clientWidth / 2, 200, 20);
          if (helpers.soundOn()) helpers.playUrl(VI("praise_great"), false);
          setTimeout(() => { if (alive) nextQ(); }, 1250);
        } else {
          wrong++; streak = 0;
          beep(helpers.soundOn(), 220, 0.15, "sine", 160);
          btn.classList.add("is-wrong");
          setTimeout(() => btn.classList.remove("is-wrong"), 380);
          if (wrong >= 2) { showDots = true; hint = true; draw(); }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    nextQ();
  }

  // =====================================================================
  // 11. 🌍 KHÁM PHÁ HỆ MẶT TRỜI & ĐỐ VUI VŨ TRỤ (5–6 TUỔI)
  // =====================================================================
  const PLANETS = [
    { id: "sun",     vi: "Mặt Trời",       col: "#FACC15", glow: "#F97316", r: 46, dist: 0,   fact: "Ngôi sao khổng lồ tỏa ánh sáng & hơi ấm cho cả Hệ Mặt Trời!", q: "Ngôi sao khổng lồ nào tỏa ánh sáng và hơi ấm cho Trái Đất?" },
    { id: "mercury", vi: "Sao Thủy",       col: "#94A3B8", glow: "#CBD5E1", r: 16, dist: 72,  fact: "Hành tinh nhỏ nhất và nằm gần Mặt Trời nhất!", q: "Hành tinh nào nhỏ nhất và gần Mặt Trời nhất?" },
    { id: "venus",   vi: "Sao Kim",        col: "#FDBA74", glow: "#F59E0B", r: 22, dist: 108, fact: "Hành tinh sáng rực rỡ nhất trên bầu trời đêm và nóng nhất!", q: "Hành tinh nào sáng rực rỡ nhất bầu trời đêm và nóng nhất?" },
    { id: "earth",   vi: "Trái Đất",       col: "#38BDF8", glow: "#22C55E", r: 24, dist: 148, fact: "Ngôi nhà xanh tươi của chúng ta, có nước biển & muôn loài!", q: "Ngôi nhà xanh tươi có nước biển và con người sinh sống là đâu?" },
    { id: "mars",    vi: "Sao Hỏa",        col: "#EF4444", glow: "#F97316", r: 20, dist: 186, fact: "Được gọi là Hành Tinh Đỏ vì bề mặt phủ đầy bụi đỏ rực!", q: "Hành tinh nào được mệnh danh là Hành Tinh Đỏ?" },
    { id: "jupiter", vi: "Sao Mộc",        col: "#D97706", glow: "#FDE68A", r: 34, dist: 234, fact: "Hành tinh to lớn nhất Hệ Mặt Trời, to hơn Trái Đất hàng nghìn lần!", q: "Hành tinh nào to lớn nhất trong Hệ Mặt Trời?" },
    { id: "saturn",  vi: "Sao Thổ",        col: "#EAB308", glow: "#FEF08A", r: 29, dist: 288, ring: true, fact: "Cực kỳ nổi bật với vành đai băng lấp lánh bao quanh!", q: "Hành tinh nào có chiếc vành đai lấp lánh nổi bật xung quanh?" },
    { id: "uranus",  vi: "Sao Thiên Vương",col: "#2DD4BF", glow: "#99F6E4", r: 23, dist: 336, fact: "Có màu xanh ngọc mát lạnh và quay nghiêng rất độc đáo!", q: "Hành tinh nào có màu xanh ngọc mát lạnh?" },
    { id: "neptune", vi: "Sao Hải Vương",  col: "#2563EB", glow: "#60A5FA", r: 23, dist: 378, fact: "Nằm xa Mặt Trời nhất, có màu xanh dương sâu thẳm và gió mạnh!", q: "Hành tinh nào nằm xa Mặt Trời nhất và có màu xanh dương sâu thẳm?" }
  ];

  function mountSpaceScience(container, helpers) {
    let selIdx = 3; // Trái Đất mặc định
    let quizMode = false;
    let quizIdx = 3;
    let quizWrong = 0;
    let quizHint = false;
    let score = 0;
    let alive = true;

    function startQuiz() {
      quizWrong = 0; quizHint = false;
      quizIdx = Math.floor(Math.random() * PLANETS.length);
      draw();
    }

    function draw() {
      const sel = PLANETS[selIdx];
      const cards = PLANETS.map((p, i) => `
        <button class="ap-pl-btn${!quizMode && i === selIdx ? " is-sel" : ""}${quizMode && quizHint && i === quizIdx ? " is-hint" : ""}" data-act="pick-pl" data-i="${i}">
          <span class="ap-pl-orb${p.ring ? " has-ring" : ""}" style="width:${Math.max(30, p.r * 1.15)}px;height:${Math.max(30, p.r * 1.15)}px;background:radial-gradient(circle at 30% 30%,#FFFFFF,${p.col} 55%,${p.glow})"></span>
          <span class="ap-pl-name">${p.vi}</span>
        </button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-space">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${!quizMode ? " is-active" : ""}" data-act="mode" data-m="explore">🔭 Khám Phá 9 Thiên Thể</button>
            <button class="kw-chip${quizMode ? " is-pink" : " is-accent"}" data-act="mode" data-m="quiz">🚀 Đố Vui Vũ Trụ</button>
          </div>
          <div class="kw-bar-group">
            ${quizMode ? `<button class="kw-chip is-accent" data-act="hint">💡 Gợi ý hành tinh</button>` : `<button class="kw-chip is-accent" data-act="speak">🔊 Nghe thuyết minh</button>`}
            <span class="kw-progress-pill">🌟 Điểm vũ trụ: <b>${score}</b></span>
          </div>
        </div>
        <div class="ap-space-sky">
          <div class="ap-space-banner">
            ${quizMode
              ? `🚀 <b>Câu đố:</b> ${PLANETS[quizIdx].q}`
              : `🌍 <b>${sel.vi}:</b> ${sel.fact}`}
          </div>
          <div class="ap-space-row">${cards}</div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "mode") { quizMode = btn.dataset.m === "quiz"; if (quizMode) startQuiz(); else draw(); }
      else if (act === "hint") { quizHint = true; draw(); }
      else if (act === "speak") { if (helpers.soundOn()) helpers.playUrl(VI("pl_" + PLANETS[selIdx].id), false); }
      else if (act === "pick-pl") {
        const i = Number(btn.dataset.i);
        if (!quizMode) {
          selIdx = i;
          SH.markLevelDone(helpers.activeId, "kids56_space_science", PLANETS[i].id);
          beep(helpers.soundOn(), 660, 0.1, "sine", 880);
          if (helpers.soundOn()) helpers.playUrl(VI("pl_" + PLANETS[i].id), false);
          draw();
        } else {
          if (i === quizIdx) {
            score++;
            SH.markLevelDone(helpers.activeId, "kids56_space_science", "q_" + score);
            beep(helpers.soundOn(), 587, 0.16, "triangle", 1046);
            burst(container, container.clientWidth / 2, 220, 22);
            if (helpers.soundOn()) helpers.playUrl(VI("praise_great"), false);
            setTimeout(() => { if (alive && quizMode) startQuiz(); }, 1350);
          } else {
            quizWrong++;
            beep(helpers.soundOn(), 220, 0.15, "sine", 160);
            btn.classList.add("is-shake");
            setTimeout(() => btn.classList.remove("is-shake"), 360);
            if (quizWrong >= 2) { quizHint = true; draw(); }
          }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    draw();
    setTimeout(() => { if (alive && helpers.soundOn()) helpers.playUrl(VI("pl_earth"), false); }, 320);
  }

  // =====================================================================
  // 12. ⚫ CỜ LẬT OTHELLO / REVERSI (CẢ NHÀ CÙNG CHƠI — AI & 2 NGƯỜI + GỢI Ý)
  // =====================================================================
  const OTH_DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const OTH_WEIGHTS = [
    [100,-20,10,5,5,10,-20,100],
    [-20,-40,-2,-2,-2,-2,-40,-20],
    [10,-2,5,1,1,5,-2,10],
    [5,-2,1,1,1,1,-2,5],
    [5,-2,1,1,1,1,-2,5],
    [10,-2,5,1,1,5,-2,10],
    [-20,-40,-2,-2,-2,-2,-40,-20],
    [100,-20,10,5,5,10,-20,100]
  ];

  function mountOthello(container, helpers) {
    let vsAi = true;
    let board = [];
    let turn = 1; // 1 = Đen, 2 = Trắng
    let hintCell = null;
    let gameOver = false;
    let statusMsg = "Lượt quân Đen (Bạn) — Bấm vào chấm vàng sáng để đặt quân!";
    let aiTimer = 0;

    function flipsFor(b, r, c, player) {
      if (b[r][c] !== 0) return [];
      const opp = player === 1 ? 2 : 1;
      const out = [];
      for (const [dr, dc] of OTH_DIRS) {
        const line = [];
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc] === opp) {
          line.push([nr, nc]);
          nr += dr; nc += dc;
        }
        if (line.length && nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc] === player) {
          out.push(...line);
        }
      }
      return out;
    }

    function allMoves(b, player) {
      const m = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const fl = flipsFor(b, r, c, player);
          if (fl.length) m.push({ r, c, fl, score: OTH_WEIGHTS[r][c] + fl.length * 2 });
        }
      }
      return m;
    }

    function countPieces() {
      let b = 0, w = 0;
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        if (board[r][c] === 1) b++;
        else if (board[r][c] === 2) w++;
      }
      return { b, w };
    }

    function reset() {
      clearTimeout(aiTimer);
      board = Array.from({ length: 8 }, () => Array(8).fill(0));
      board[3][3] = 2; board[4][4] = 2;
      board[3][4] = 1; board[4][3] = 1;
      turn = 1; hintCell = null; gameOver = false;
      statusMsg = vsAi ? "⚫ Lượt của Bạn (Đen) — Chạm chấm vàng để kẹp & lật quân Trắng!" : "⚫ Lượt Người 1 (Đen) — Chạm chấm vàng sáng!";
      draw();
    }

    function playMove(r, c) {
      if (gameOver) return;
      const fl = flipsFor(board, r, c, turn);
      if (!fl.length) return;
      board[r][c] = turn;
      fl.forEach(([fr, fc]) => { board[fr][fc] = turn; });
      hintCell = null;
      beep(helpers.soundOn(), turn === 1 ? 520 : 660, 0.1, "triangle");

      const next = turn === 1 ? 2 : 1;
      if (allMoves(board, next).length) {
        turn = next;
      } else if (!allMoves(board, turn).length) {
        gameOver = true;
        const cnt = countPieces();
        statusMsg = cnt.b > cnt.w ? `🎉 Quân Đen thắng (${cnt.b} - ${cnt.w})!` : (cnt.w > cnt.b ? `🎉 Quân Trắng thắng (${cnt.w} - ${cnt.b})!` : `🤝 Hòa nhau cực căng (${cnt.b} - ${cnt.w})!`);
        SH.markLevelDone(helpers.activeId, "kids34_othello", "played");
        burst(container, container.clientWidth / 2, 240, 24);
        draw();
        return;
      } else {
        statusMsg = `${next === 1 ? "⚫ Đen" : "⚪ Trắng"} không còn nước đi → Tiếp tục lượt ${turn === 1 ? "⚫ Đen" : "⚪ Trắng"}!`;
      }

      if (!gameOver) {
        statusMsg = vsAi
          ? (turn === 1 ? "⚫ Lượt của Bạn (Đen) — Chọn chấm vàng sáng!" : "🤖 Máy (Trắng) đang suy nghĩ...")
          : (turn === 1 ? "⚫ Lượt Người 1 (Đen)" : "⚪ Lượt Người 2 (Trắng)");
      }
      draw();

      if (!gameOver && vsAi && turn === 2) {
        aiTimer = setTimeout(() => {
          const moves = allMoves(board, 2);
          if (!moves.length) return;
          moves.sort((a, b) => b.score - a.score);
          playMove(moves[0].r, moves[0].c);
        }, 520);
      }
    }

    function draw() {
      const cnt = countPieces();
      const legal = new Map(allMoves(board, turn).map((m) => [`${m.r},${m.c}`, m]));
      let cells = "";
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const v = board[r][c];
          const isLegal = legal.has(`${r},${c}`) && !(vsAi && turn === 2);
          const isHint = hintCell && hintCell.r === r && hintCell.c === c;
          cells += `<button class="ap-oth-cell${isLegal ? " is-legal" : ""}${isHint ? " is-hint" : ""}" data-act="mv" data-r="${r}" data-c="${c}">
            ${v === 1 ? `<span class="ap-disc is-black"></span>` : (v === 2 ? `<span class="ap-disc is-white"></span>` : (isLegal ? `<span class="ap-oth-dot"></span>` : ""))}
          </button>`;
        }
      }
      container.innerHTML = `<div class="kw-shell ap-othello">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${vsAi ? " is-active" : ""}" data-act="mode" data-ai="1">🤖 Đấu Máy AI</button>
            <button class="kw-chip${!vsAi ? " is-active" : ""}" data-act="mode" data-ai="0">👥 2 Người Chơi</button>
            <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý nước hay</button>
          </div>
          <div class="kw-bar-group">
            <span class="kw-progress-pill">⚫ <b>${cnt.b}</b> — ⚪ <b>${cnt.w}</b></span>
            <button class="kw-chip" data-act="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
            <button class="kw-chip is-pink" data-act="reset">🔄 Ván mới</button>
          </div>
        </div>
        <div class="kw-math-prompt">${statusMsg}</div>
        <div class="ap-oth-board">${cells}</div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "mode") { vsAi = btn.dataset.ai === "1"; reset(); }
      else if (act === "reset") reset();
      else if (act === "bgm") { SH.toggleGameBgm(helpers); draw(); }
      else if (act === "hint" && !gameOver) {
        const moves = allMoves(board, turn);
        if (moves.length) {
          moves.sort((a, b) => b.score - a.score);
          hintCell = { r: moves[0].r, c: moves[0].c };
          draw();
        }
      } else if (act === "mv" && !(vsAi && turn === 2)) {
        playMove(Number(btn.dataset.r), Number(btn.dataset.c));
      }
    };

    SH.setCleanup(() => { clearTimeout(aiTimer); SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "chill");
    reset();
  }

  // =====================================================================
  // 13. 🀄 MẠT CHƯỢC ĐÔI HÌNH — MAHJONG SOLITAIRE (CẢ NHÀ CÙNG CHƠI)
  // =====================================================================
  const MJ_ICONS = [
    { ico: "🌸", c: "#EC4899" }, { ico: "🐉", c: "#EF4444" }, { ico: "🎋", c: "#16A34A" },
    { ico: "🏮", c: "#DC2626" }, { ico: "💎", c: "#0EA5E9" }, { ico: "🌻", c: "#EAB308" },
    { ico: "🦋", c: "#8B5CF6" }, { ico: "🍊", c: "#F97316" }, { ico: "🍉", c: "#22C55E" },
    { ico: "🐳", c: "#0284C7" }, { ico: "🦊", c: "#EA580C" }, { ico: "⭐", c: "#D97706" }
  ];
  const MJ_DIFFS = [
    { cols: 6, rows: 4, label: "🐢 Dễ · 24 gạch" },
    { cols: 6, rows: 6, label: "🌟 Vừa · 36 gạch" },
    { cols: 8, rows: 6, label: "🚀 Khó · 48 gạch" }
  ];

  function mountMahjong(container, helpers) {
    let dIdx = 0;
    let grid = [];
    let sel = null;
    let hintPair = null;
    let cleared = 0;
    let total = 24;

    function isFree(r, c) {
      const rows = grid.length, cols = grid[0].length;
      if (!grid[r][c]) return false;
      const leftBlocked = c > 0 && !!grid[r][c - 1];
      const rightBlocked = c < cols - 1 && !!grid[r][c + 1];
      return !leftBlocked || !rightBlocked;
    }

    function findMatchPair() {
      const freeList = [];
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
          if (isFree(r, c)) freeList.push({ r, c, k: grid[r][c].ico });
        }
      }
      for (let i = 0; i < freeList.length; i++) {
        for (let j = i + 1; j < freeList.length; j++) {
          if (freeList[i].k === freeList[j].k) return [freeList[i], freeList[j]];
        }
      }
      return null;
    }

    function shuffleRemaining() {
      const rem = [];
      for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[0].length; c++) if (grid[r][c]) rem.push(grid[r][c]);
      const sh = SH.shuffle(rem);
      let k = 0;
      for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[0].length; c++) if (grid[r][c]) grid[r][c] = sh[k++];
      sel = null; hintPair = null;
      draw();
    }

    function startBoard() {
      const d = MJ_DIFFS[dIdx];
      total = d.cols * d.rows;
      cleared = 0; sel = null; hintPair = null;
      const pairs = [];
      for (let i = 0; i < total / 2; i++) {
        const sym = MJ_ICONS[i % MJ_ICONS.length];
        pairs.push(sym, sym);
      }
      const sh = SH.shuffle(pairs);
      grid = Array.from({ length: d.rows }, (_, r) => Array.from({ length: d.cols }, (_, c) => sh[r * d.cols + c]));
      if (!findMatchPair()) shuffleRemaining();
      else draw();
    }

    function draw() {
      const d = MJ_DIFFS[dIdx];
      const dBtns = MJ_DIFFS.map((df, i) => `<button class="kw-chip${i === dIdx ? " is-active" : ""}" data-act="diff" data-i="${i}">${df.label}</button>`).join("");
      const won = cleared >= total;
      let tilesHtml = "";
      for (let r = 0; r < d.rows; r++) {
        for (let c = 0; c < d.cols; c++) {
          const cell = grid[r][c];
          if (!cell) {
            tilesHtml += `<div class="ap-mj-empty"></div>`;
            continue;
          }
          const free = isFree(r, c);
          const isSel = sel && sel.r === r && sel.c === c;
          const isHint = hintPair && hintPair.some((p) => p.r === r && p.c === c);
          tilesHtml += `<button class="ap-mj-tile${free ? " is-free" : " is-locked"}${isSel ? " is-sel" : ""}${isHint ? " is-hint" : ""}" style="--ap-c:${cell.c}" data-act="tap" data-r="${r}" data-c="${c}">
            <span>${cell.ico}</span>
          </button>`;
        }
      }

      container.innerHTML = `<div class="kw-shell ap-mahjong">
        <div class="kw-topbar">
          <div class="kw-bar-group">${dBtns}</div>
          <div class="kw-bar-group">
            <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý cặp</button>
            <button class="kw-chip" data-act="shuf">🔀 Xáo gạch</button>
            <button class="kw-chip" data-act="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
            <span class="kw-progress-pill">🀄 <b>${cleared}/${total}</b></span>
          </div>
        </div>
        <div class="kw-stage-card">
          <div class="kw-math-prompt">${won ? "🎉 Xuất sắc! Bạn đã dọn sạch bàn Mạt Chược!" : "🀄 Chọn 2 viên gạch <b>giống nhau</b> nằm ở rìa sáng (trống bên trái hoặc bên phải) để ghép biến mất!"}</div>
          <div class="ap-mj-grid" style="grid-template-columns:repeat(${d.cols},minmax(0,1fr))">${tilesHtml}</div>
          ${won ? `<div style="text-align:center"><button class="kw-btn-lg is-green" data-act="new">🔄 Chơi ván mới!</button></div>` : ""}
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "diff") { dIdx = Number(btn.dataset.i) || 0; startBoard(); }
      else if (act === "new") startBoard();
      else if (act === "shuf") { beep(helpers.soundOn(), 440, 0.1, "sine"); shuffleRemaining(); }
      else if (act === "bgm") { SH.toggleGameBgm(helpers); draw(); }
      else if (act === "hint") {
        const p = findMatchPair();
        if (p) { hintPair = p; draw(); }
        else shuffleRemaining();
      } else if (act === "tap") {
        const r = Number(btn.dataset.r), c = Number(btn.dataset.c);
        if (!isFree(r, c)) {
          beep(helpers.soundOn(), 200, 0.1, "sine");
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 340);
          return;
        }
        if (sel && sel.r === r && sel.c === c) { sel = null; draw(); return; }
        if (!sel) {
          sel = { r, c };
          beep(helpers.soundOn(), 560, 0.07, "triangle");
          draw();
        } else {
          if (grid[sel.r][sel.c].ico === grid[r][c].ico) {
            grid[sel.r][sel.c] = null;
            grid[r][c] = null;
            cleared += 2;
            sel = null; hintPair = null;
            beep(helpers.soundOn(), 660, 0.12, "triangle", 990);
            if (cleared >= total) {
              SH.markLevelDone(helpers.activeId, "kids34_mahjong", "d_" + dIdx);
              burst(container, container.clientWidth / 2, 240, 24);
              if (helpers.soundOn()) helpers.playUrl(VI("praise_wow"), false);
            } else if (!findMatchPair()) {
              shuffleRemaining();
              return;
            }
            draw();
          } else {
            sel = { r, c };
            beep(helpers.soundOn(), 480, 0.07, "sine");
            draw();
          }
        }
      }
    };

    SH.setCleanup(() => { SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "chill");
    startBoard();
  }

  // =====================================================================
  // ĐĂNG KÝ 6 SIÊU PHẨM MỚI (5–6 TUỔI & CẢ NHÀ CÙNG CHƠI)
  // =====================================================================
  REG.registerGame({
    id: "kids56_clock", ageOnly: "5-6", subject: "toannangcao", kind: "clock-learn", mechanic: "match",
    title: { vi: "Bé Học Xem Đồng Hồ", en: "Learn to Tell Time" },
    tag: { vi: "5–6 tuổi · Giờ đúng · Giờ rưỡi", en: "Ages 5–6 · Analog Clock" },
    desc: { vi: "Xoay kim giờ màu đỏ & kim phút màu xanh khám phá Sáng-Trưa-Tối và chinh phục đố xem đồng hồ có gợi ý chi tiết!", en: "Spin color-coded clock hands to master o'clock & half-past with guided hints!" },
    bg: "#DBEAFE", cardBg: "#EFF6FF", accent: "#2563EB", thumb: "/app/ui/ap_clock.svg", cursor: "⏰"
  }, mountClock);

  REG.registerGame({
    id: "kids56_spelling", ageOnly: "5-6", subject: "ngonngu", kind: "vn-spelling", mechanic: "sequence",
    title: { vi: "Ghép Vần Tiếng Việt", en: "Vietnamese Word Spelling" },
    tag: { vi: "5–6 tuổi · 16 từ có hình & giọng đọc", en: "Ages 5–6 · Grade-1 Spelling" },
    desc: { vi: "Nhìn tranh và chạm ghép từng chữ cái tạo thành từ tiếng Việt hoàn chỉnh — có giọng đọc & gợi ý từng chữ!", en: "Tap scrambled Vietnamese letter tiles to spell picture words with audio hints!" },
    bg: "#FCE7F3", cardBg: "#FDF2F8", accent: "#DB2777", thumb: "/app/ui/ap_spelling.svg", cursor: "📝"
  }, mountSpelling);

  REG.registerGame({
    id: "kids56_grade1_math", ageOnly: "5-6", subject: "toannangcao", kind: "grade1-math", mechanic: "count",
    title: { vi: "Siêu Tính Nhẩm Lớp 1", en: "Grade 1 Mental Math" },
    tag: { vi: "5–6 tuổi · Cộng Trừ 20 · So sánh < = >", en: "Ages 5–6 · Add, Sub & Compare" },
    desc: { vi: "Luyện phép cộng trừ phạm vi 20 và so sánh lớn hơn, bé hơn, bằng — có nút Hiện chấm đếm trực quan siêu dễ hiểu!", en: "Master addition, subtraction within 20 & comparisons with visual dot hints!" },
    bg: "#E0E7FF", cardBg: "#EEF2FF", accent: "#4F46E5", thumb: "/app/ui/ap_grade1_math.svg", cursor: "🧮"
  }, mountGrade1Math);

  REG.registerGame({
    id: "kids56_space_science", ageOnly: "5-6", subject: "tunhien", kind: "space-science", mechanic: "listen",
    title: { vi: "Hệ Mặt Trời & Vũ Trụ", en: "Solar System Explorer" },
    tag: { vi: "5–6 tuổi · 8 hành tinh · Đố vui vũ trụ", en: "Ages 5–6 · Space & Planets" },
    desc: { vi: "Khám phá Mặt Trời và 8 hành tinh với thuyết minh tiếng Việt sinh động cùng trò Đố Vui Vũ Trụ hấp dẫn!", en: "Explore the Sun and 8 planets with Vietnamese voice narration & Space Quiz!" },
    bg: "#E0E7FF", cardBg: "#EEF2FF", accent: "#312E81", thumb: "/app/ui/ap_space.svg", cursor: "🌍"
  }, mountSpaceScience);

  REG.registerGame({
    id: "kids34_othello", family: true, subject: "cungchoi", kind: "othello", mechanic: "two-player",
    title: { vi: "Cờ Lật Othello (AI / 2P)", en: "Othello Reversi (AI / 2P)" },
    tag: { vi: "Cả nhà · Chiến thuật · Gợi ý nước hay", en: "Family · Strategy Board" },
    desc: { vi: "Trò cờ chiến thuật kinh điển — kẹp quân đối thủ để lật ngược thế cờ! Có đấu Máy AI, 2 người chơi & chấm gợi ý rõ ràng.", en: "Classic Reversi board game with smart AI, 2-player mode & best-move hints!" },
    bg: "#D1FAE5", cardBg: "#ECFDF5", accent: "#059669", thumb: "/app/ui/ap_othello.svg", cursor: "⚫"
  }, mountOthello);

  REG.registerGame({
    id: "kids34_mahjong", family: true, subject: "cungchoi", kind: "mahjong", mechanic: "memory",
    title: { vi: "Mạt Chược Đôi Hình", en: "Mahjong Pair Solitaire" },
    tag: { vi: "Cả nhà · 3 cấp · Gợi ý cặp sáng", en: "Family · 3 Levels · Hints" },
    desc: { vi: "Tìm & ghép 2 viên gạch giống nhau nằm ở rìa sáng để dọn sạch bàn — thư giãn cực cuốn cho cả nhà & người lớn!", en: "Match pairs of free edge tiles to clear the board — relaxing classic for all ages!" },
    bg: "#FFF1F2", cardBg: "#FFF5F6", accent: "#E11D48", thumb: "/app/ui/ap_mahjong.svg", cursor: "🀄"
  }, mountMahjong);
})();
