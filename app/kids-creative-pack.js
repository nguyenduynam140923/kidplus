/* =====================================================================
   KIDPlus — Sáng Tạo Tự Do & Thói Quen Bé Ngoan + Hẹn Giờ Nghỉ Mắt
   7. ✨ Bảng Vẽ Tự Do & Dán Sticker (5 phông nền · Cọ cầu vồng/kim tuyến · 36 Sticker · Lưu PNG)
   8. 🏆 Hộp Sticker Bé Ngoan & Hẹn Giờ Nghỉ Mắt (6 việc tốt hằng ngày · 24 Sticker · Hẹn giờ bảo vệ mắt toàn app)
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!REG || !SH) return;

  const VI = (name) => `/app/voices/vi/${name}.mp3`;
  const SFX = SH.SFX;

  // =====================================================================
  // HỆ THỐNG HẸN GIỜ NGHỈ MẮT TOÀN ỨNG DỤNG (BẢO VỆ MẮT CHO BÉ!)
  // =====================================================================
  const EyeTimer = (() => {
    let endAt = 0;
    let tickId = 0;
    let pillEl = null;
    let curtainEl = null;

    function fmt(ms) {
      const s = Math.max(0, Math.ceil(ms / 1000));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    }

    function ensurePill() {
      if (pillEl && pillEl.isConnected) return pillEl;
      pillEl = document.createElement("div");
      pillEl.id = "kw-eye-pill";
      pillEl.className = "kw-eye-pill";
      pillEl.title = "Thời gian chơi còn lại trước giờ nghỉ mắt";
      document.body.appendChild(pillEl);
      return pillEl;
    }

    function showCurtain() {
      if (curtainEl && curtainEl.isConnected) return;
      const a = new Audio("./voices/vi/timer_rest.mp3");
      a.play().catch(() => {});
      curtainEl = document.createElement("div");
      curtainEl.className = "kw-eye-curtain";
      curtainEl.innerHTML = `<div class="kw-eye-box">
        <div class="kw-eye-moon">🌙✨</div>
        <h2>Đến giờ cho mắt nghỉ ngơi rồi bé ơi!</h2>
        <p>Bé hãy cất máy, uống một ngụm nước mát và nhìn ra xa một chút cho đôi mắt thật sáng khỏe nhé!</p>
        <div class="kw-eye-actions">
          <button class="kw-btn-lg is-blue" data-eye="add10">⏰ Gia hạn thêm 10 phút (Bố/Mẹ)</button>
          <button class="kw-btn-lg is-green" data-eye="close">✅ Đã nghỉ mắt xong · Chơi tiếp</button>
        </div>
      </div>`;
      curtainEl.onclick = (ev) => {
        const b = ev.target.closest("[data-eye]");
        if (!b) return;
        const act = b.dataset.eye;
        if (curtainEl) { curtainEl.remove(); curtainEl = null; }
        if (act === "add10") start(10);
        else stop();
      };
      document.body.appendChild(curtainEl);
    }

    function updateTick() {
      if (!endAt) {
        if (pillEl) { pillEl.remove(); pillEl = null; }
        return;
      }
      const left = endAt - Date.now();
      if (left <= 0) {
        endAt = 0;
        clearInterval(tickId); tickId = 0;
        if (pillEl) { pillEl.remove(); pillEl = null; }
        showCurtain();
        return;
      }
      const p = ensurePill();
      p.textContent = `⏰ Nghỉ mắt sau ${fmt(left)}`;
    }

    function start(minutes) {
      clearInterval(tickId);
      endAt = Date.now() + Math.max(1, minutes) * 60 * 1000;
      updateTick();
      tickId = setInterval(updateTick, 1000);
    }

    function stop() {
      clearInterval(tickId); tickId = 0;
      endAt = 0;
      if (pillEl) { pillEl.remove(); pillEl = null; }
      if (curtainEl) { curtainEl.remove(); curtainEl = null; }
    }

    function remainingMs() { return endAt ? Math.max(0, endAt - Date.now()) : 0; }

    return { start, stop, remainingMs, fmt };
  })();
  window.KIDPLUS_EYE_TIMER = EyeTimer;

  // =====================================================================
  // 7. ✨ BẢNG VẼ TỰ DO & DÁN STICKER SÁNG TẠO
  // =====================================================================
  const BACKDROPS = [
    { key: "paper",  label: "📄 Giấy trắng",     bg: "#FFFFFF" },
    { key: "meadow", label: "🌤️ Đồng cỏ xanh",   bg: "meadow" },
    { key: "ocean",  label: "🌊 Đại dương",      bg: "ocean" },
    { key: "space",  label: "🌌 Vũ trụ sao",     bg: "space" },
    { key: "sunset", label: "🌅 Hoàng hôn hồng", bg: "sunset" },
    { key: "rainbow",label: "🌈 Cầu vồng mây",   bg: "rainbow" },
    { key: "castle", label: "🏰 Lâu đài phép",   bg: "castle" }
  ];
  const DRAW_COLORS = [
    "#EF4444", "#F97316", "#FACC15", "#22C55E", "#0EA5E9",
    "#6366F1", "#A855F7", "#EC4899", "#92400E", "#1E293B"
  ];
  const STICKERS = [
    "🐱","🐶","🐰","🐻","🐼","🦁","🐘","🦊","🐸","🦋","🐝","🐞",
    "🐳","🐬","🐙","🦖","🦄","🐥","🍎","🍓","🍉","🍦","🎂","🍩",
    "🚗","🚌","🚂","✈️","🚀","⛵","🌸","🌻","🌈","☀️","🌙","⭐"
  ];

  function mountStickerDraw(container, helpers) {
    let backdropIdx = 0;
    let tool = "rainbow"; // "rainbow" | "glitter" | "pen" | "sticker" | "eraser"
    let curColor = DRAW_COLORS[0];
    let curSticker = STICKERS[0];
    let brushSize = 18;
    let hue = 0;
    let strokesCanvas = document.createElement("canvas");
    strokesCanvas.width = 920; strokesCanvas.height = 540;
    const sCtx = strokesCanvas.getContext("2d");
    const undoStack = [];
    let alive = true;

    function saveUndo() {
      const snap = document.createElement("canvas");
      snap.width = strokesCanvas.width; snap.height = strokesCanvas.height;
      snap.getContext("2d").drawImage(strokesCanvas, 0, 0);
      undoStack.push(snap);
      if (undoStack.length > 15) undoStack.shift();
    }

    function drawBackdrop(ctx, W, H, key) {
      if (key === "meadow") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#7DD3FC"); g.addColorStop(0.58, "#E0F2FE");
        g.addColorStop(0.58, "#86EFAC"); g.addColorStop(1, "#22C55E");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(110, 92, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        [[280, 95, 34], [320, 88, 42], [362, 96, 32], [690, 110, 36], [735, 102, 44], [780, 112, 32]].forEach(([x, y, r]) => {
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        });
      } else if (key === "ocean") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#38BDF8"); g.addColorStop(0.5, "#0284C7"); g.addColorStop(1, "#0C4A6E");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FDE68A"; ctx.beginPath(); ctx.ellipse(W / 2, H + 30, W * 0.65, 95, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
          ctx.beginPath(); ctx.arc(90 + i * 110, 120 + (i % 3) * 70, 12 + (i % 3) * 6, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (key === "space") {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#0F172A"); g.addColorStop(0.5, "#312E81"); g.addColorStop(1, "#4C1D95");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FEF08A";
        for (let i = 0; i < 42; i++) {
          const sx = (i * 197) % W, sy = (i * 131) % H;
          ctx.beginPath(); ctx.arc(sx, sy, (i % 3) + 1.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (key === "sunset") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#F472B6"); g.addColorStop(0.45, "#FDBA74"); g.addColorStop(1, "#FEF08A");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      } else if (key === "rainbow") {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#FEF3C7"); g.addColorStop(0.3, "#FCE7F3"); g.addColorStop(0.65, "#E0F2FE"); g.addColorStop(1, "#DCFCE7");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ["#EF4444","#F97316","#FACC15","#22C55E","#38BDF8","#A855F7"].forEach((c, idx) => {
          ctx.strokeStyle = c; ctx.lineWidth = 14; ctx.globalAlpha = 0.35;
          ctx.beginPath(); ctx.arc(W / 2, H + 40, 340 - idx * 16, Math.PI, 0); ctx.stroke();
        });
        ctx.globalAlpha = 1;
      } else if (key === "castle") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#C4B5FD"); g.addColorStop(0.55, "#FBCFE8"); g.addColorStop(1, "#A7F3D0");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillRect(W / 2 - 120, H - 220, 240, 220);
        ctx.fillRect(W / 2 - 170, H - 270, 62, 270);
        ctx.fillRect(W / 2 + 108, H - 270, 62, 270);
        ctx.fillStyle = "#EC4899";
        [[W/2-139,H-325,38],[W/2+139,H-325,38],[W/2,H-295,46]].forEach(([tx,ty,tw])=>{
          ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(tx-tw,ty+58); ctx.lineTo(tx+tw,ty+58); ctx.closePath(); ctx.fill();
        });
      } else {
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, W, H);
      }
    }

    function compositeMain() {
      const cv = container.querySelector("#kw-draw-cv");
      if (!cv) return;
      const ctx = cv.getContext("2d");
      drawBackdrop(ctx, cv.width, cv.height, BACKDROPS[backdropIdx].bg);
      ctx.drawImage(strokesCanvas, 0, 0);
    }

    function bindCanvas() {
      const cv = container.querySelector("#kw-draw-cv");
      if (!cv) return;
      let down = false, lx = 0, ly = 0;
      const getPt = (ev) => {
        const r = cv.getBoundingClientRect();
        return [((ev.clientX - r.left) / r.width) * cv.width, ((ev.clientY - r.top) / r.height) * cv.height];
      };

      const drawSeg = (x0, y0, x1, y1) => {
        if (tool === "eraser") {
          sCtx.save();
          sCtx.globalCompositeOperation = "destination-out";
          sCtx.lineWidth = brushSize * 1.9;
          sCtx.lineCap = "round";
          sCtx.beginPath(); sCtx.moveTo(x0, y0); sCtx.lineTo(x1, y1); sCtx.stroke();
          sCtx.restore();
          compositeMain();
          return;
        }
        hue = (hue + 4.5) % 360;
        const strokeCol = tool === "rainbow" ? `hsl(${hue}, 94%, 55%)` : curColor;
        sCtx.save();
        sCtx.strokeStyle = strokeCol;
        sCtx.lineWidth = brushSize;
        sCtx.lineCap = "round";
        sCtx.lineJoin = "round";
        sCtx.beginPath(); sCtx.moveTo(x0, y0); sCtx.lineTo(x1, y1); sCtx.stroke();
        if (tool === "glitter" || tool === "rainbow") {
          for (let i = 0; i < 3; i++) {
            const gx = x1 + (Math.random() - 0.5) * brushSize * 1.7;
            const gy = y1 + (Math.random() - 0.5) * brushSize * 1.7;
            sCtx.fillStyle = i % 2 === 0 ? "#FFFFFF" : "#FEF08A";
            sCtx.beginPath(); sCtx.arc(gx, gy, 2.2 + Math.random() * 2.4, 0, Math.PI * 2); sCtx.fill();
          }
        }
        sCtx.restore();
        compositeMain();
      };

      cv.onpointerdown = (ev) => {
        try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
        saveUndo();
        const [x, y] = getPt(ev);
        lx = x; ly = y;
        if (tool === "sticker") {
          sCtx.save();
          sCtx.font = `${Math.round(brushSize * 3.1 + 26)}px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif`;
          sCtx.textAlign = "center";
          sCtx.textBaseline = "middle";
          sCtx.fillText(curSticker, x, y);
          sCtx.restore();
          helpers.playUrl(SFX("bubble_pop"), true);
          if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelSelect && helpers.soundOn()) {
            window.KIDPLUS_ARCADE_AUDIO.sfxJewelSelect(true);
          }
          SH.markLevelDone(helpers.activeId, "kids34_sticker_draw", "art");
          compositeMain();
          return;
        }
        down = true;
        drawSeg(x, y, x + 0.2, y + 0.2);
      };
      cv.onpointermove = (ev) => {
        if (!down) return;
        const [nx, ny] = getPt(ev);
        drawSeg(lx, ly, nx, ny);
        lx = nx; ly = ny;
      };
      cv.onpointerup = cv.onpointercancel = () => { down = false; };
      compositeMain();
    }

    function draw() {
      const bgBtns = BACKDROPS.map((b, i) =>
        `<button class="kw-chip${i === backdropIdx ? " is-active" : ""}" data-act="bg" data-i="${i}">${b.label}</button>`
      ).join("");
      const colorBtns = DRAW_COLORS.map((hex) =>
        `<button class="kw-draw-dot${curColor === hex && tool !== "rainbow" && tool !== "sticker" && tool !== "eraser" ? " is-sel" : ""}" style="background:${hex}" data-act="col" data-c="${hex}"></button>`
      ).join("");
      const stickerBtns = STICKERS.map((st) =>
        `<button class="kw-stk-btn${tool === "sticker" && curSticker === st ? " is-sel" : ""}" data-act="stk" data-s="${st}">${st}</button>`
      ).join("");

      container.innerHTML = `<div class="kw-shell kw-draw">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${tool === "rainbow" ? " is-active" : ""}" data-act="tool" data-t="rainbow">🌈 Cầu vồng</button>
            <button class="kw-chip${tool === "glitter" ? " is-active" : ""}" data-act="tool" data-t="glitter">✨ Kim tuyến</button>
            <button class="kw-chip${tool === "pen" ? " is-active" : ""}" data-act="tool" data-t="pen">🖍️ Bút màu</button>
            <button class="kw-chip${tool === "sticker" ? " is-pink" : ""}" data-act="tool" data-t="sticker">🦄 Dán Sticker</button>
            <button class="kw-chip${tool === "eraser" ? " is-active" : ""}" data-act="tool" data-t="eraser">🧼 Tẩy</button>
          </div>
          <div class="kw-bar-group">
            <button class="kw-chip" data-act="size">⚪ Cỡ: ${brushSize <= 12 ? "Nhỏ" : brushSize <= 20 ? "Vừa" : "To"}</button>
            <button class="kw-chip" data-act="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc" : "Tắt"}</button>
            <button class="kw-chip" data-act="undo">↩️ Quay lại</button>
            <button class="kw-chip" data-act="clear">🔄 Xóa sạch</button>
            <button class="kw-chip is-accent" data-act="save">💾 Lưu tranh</button>
          </div>
        </div>
        <div class="kw-subbar">
          <div class="kw-bar-group">${bgBtns}</div>
          <div class="kw-draw-colors">${colorBtns}</div>
        </div>
        <div class="kw-draw-layout">
          <div class="kw-draw-stage">
            <canvas id="kw-draw-cv" width="920" height="540"></canvas>
          </div>
          <div class="kw-stk-panel">
            <div class="kw-tray-title">🦄 Chọn Sticker rồi chạm lên tranh!</div>
            <div class="kw-stk-grid">${stickerBtns}</div>
          </div>
        </div>
      </div>`;
      bindCanvas();
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "bg") { backdropIdx = Number(btn.dataset.i) || 0; draw(); }
      else if (act === "tool") { tool = btn.dataset.t; helpers.playUrl(SFX("tap"), true); draw(); }
      else if (act === "col") { curColor = btn.dataset.c; if (tool === "sticker" || tool === "eraser" || tool === "rainbow") tool = "glitter"; helpers.playUrl(SFX("tap"), true); draw(); }
      else if (act === "stk") { curSticker = btn.dataset.s; tool = "sticker"; helpers.playUrl(SFX("tap"), true); draw(); }
      else if (act === "size") { brushSize = brushSize <= 12 ? 18 : (brushSize <= 20 ? 30 : 10); draw(); }
      else if (act === "bgm") { SH.toggleGameBgm(helpers); draw(); }
      else if (act === "undo") {
        if (undoStack.length) {
          const prev = undoStack.pop();
          sCtx.clearRect(0, 0, strokesCanvas.width, strokesCanvas.height);
          sCtx.drawImage(prev, 0, 0);
          compositeMain();
          helpers.playUrl(SFX("tap"), true);
        }
      } else if (act === "clear") {
        saveUndo();
        sCtx.clearRect(0, 0, strokesCanvas.width, strokesCanvas.height);
        compositeMain();
        helpers.playUrl(SFX("tap"), true);
      } else if (act === "save") {
        const cv = container.querySelector("#kw-draw-cv");
        if (cv) {
          const a = document.createElement("a");
          a.download = "KidPlus-Tranh-Sang-Tao.png";
          a.href = cv.toDataURL("image/png");
          a.click();
          helpers.playUrl(SFX("star1"), true);
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    draw();
  }

  // =====================================================================
  // 8. 🏆 HỘP STICKER BÉ NGOAN & HẸN GIỜ NGHỈ MẮT BẢO VỆ MẮT
  // =====================================================================
  const DAILY_HABITS = [
    { id: "brush_am", icon: "🌅🦷", vi: "Đánh răng buổi sáng" },
    { id: "wash",     icon: "🧼✨", vi: "Rửa tay sạch trước khi ăn" },
    { id: "eat",      icon: "🍚🥦", vi: "Ăn ngoan, không kén ăn" },
    { id: "tidy",     icon: "🧸📦", vi: "Tự dọn gọn đồ chơi" },
    { id: "learn",    icon: "📖🌟", vi: "Nghe truyện & Chơi học vui" },
    { id: "brush_pm", icon: "🌙🦷", vi: "Đánh răng & Ngủ đúng giờ" }
  ];
  const ALBUM_STICKERS = [
    { id: "s1",  ico: "🦄", vi: "Kỳ lân phép thuật" },
    { id: "s2",  ico: "🦖", vi: "Khủng long siêu nhân" },
    { id: "s3",  ico: "🚀", vi: "Tên lửa vũ trụ" },
    { id: "s4",  ico: "👑", vi: "Vương miện bé ngoan" },
    { id: "s5",  ico: "🦋", vi: "Bướm tiên cầu vồng" },
    { id: "s6",  ico: "🌈", vi: "Cầu vồng rực rỡ" },
    { id: "s7",  ico: "🦁", vi: "Sư tử dũng cảm" },
    { id: "s8",  ico: "🐳", vi: "Cá voi vui vẻ" },
    { id: "s9",  ico: "🎂", vi: "Bánh kem sinh nhật" },
    { id: "s10", ico: "🚒", vi: "Xe cứu hỏa anh hùng" },
    { id: "s11", ico: "🐱", vi: "Mèo con dễ thương" },
    { id: "s12", ico: "🐶", vi: "Cún con thông minh" },
    { id: "s13", ico: "🐘", vi: "Voi con tốt bụng" },
    { id: "s14", ico: "🐼", vi: "Gấu trúc mũm mĩm" },
    { id: "s15", ico: "🌻", vi: "Hoa hướng dương" },
    { id: "s16", ico: "🍓", vi: "Dâu tây ngọt ngào" },
    { id: "s17", ico: "✈️", vi: "Máy bay phi công" },
    { id: "s18", ico: "🎸", vi: "Đàn ghi-ta ngôi sao" },
    { id: "s19", ico: "🐬", vi: "Cá heo thân thiện" },
    { id: "s20", ico: "🦊", vi: "Cáo cam nhanh nhẹn" },
    { id: "s21", ico: "🏆", vi: "Cúp vàng chăm chỉ" },
    { id: "s22", ico: "🎨", vi: "Họa sĩ tài ba" },
    { id: "s23", ico: "⭐", vi: "Ngôi sao tỏa sáng" },
    { id: "s24", ico: "🎀", vi: "Nơ hồng xinh xắn" }
  ];

  const ALBUM_STORE_KEY = "kidplus-sticker-album-v1";
  function loadAlbumStore() {
    try { return JSON.parse(localStorage.getItem(ALBUM_STORE_KEY) || "{}") || {}; } catch { return {}; }
  }
  function saveAlbumStore(s) {
    try { localStorage.setItem(ALBUM_STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function mountStickerAlbum(container, helpers) {
    const pk = helpers.activeId || "default";
    const today = new Date().toISOString().slice(0, 10);
    const db = loadAlbumStore();
    if (!db[pk]) db[pk] = { stars: 3, unlocked: ["s1", "s6", "s11"], habitsByDay: {} };
    const rec = db[pk];
    if (!rec.habitsByDay) rec.habitsByDay = {};
    if (!rec.habitsByDay[today]) rec.habitsByDay[today] = {};
    let timerRefresh = 0;

    function persist() { saveAlbumStore(db); }

    function draw() {
      const todayMap = rec.habitsByDay[today] || {};
      const doneHabits = DAILY_HABITS.filter((h) => todayMap[h.id]).length;
      const rem = EyeTimer.remainingMs();

      const habitsHtml = DAILY_HABITS.map((h) => {
        const done = !!todayMap[h.id];
        return `<button class="kw-habit-card${done ? " is-done" : ""}" data-act="toggle-habit" data-id="${h.id}">
          <span class="kw-hb-ico">${h.icon}</span>
          <span class="kw-hb-txt">${helpers.esc(h.vi)}</span>
          <span class="kw-hb-check">${done ? "✅ +2⭐" : "⭕ Làm xong bấm!"}</span>
        </button>`;
      }).join("");

      const stickersHtml = ALBUM_STICKERS.map((st) => {
        const has = rec.unlocked.includes(st.id);
        return `<button class="kw-album-tile${has ? " is-open" : ""}" data-act="open-stk" data-id="${st.id}">
          <span class="kw-at-ico">${has ? st.ico : "🎁"}</span>
          <span class="kw-at-name">${has ? helpers.esc(st.vi) : "Mở (2⭐)"}</span>
        </button>`;
      }).join("");

      container.innerHTML = `<div class="kw-shell kw-album">
        <div class="kw-album-hero">
          <div class="kw-ah-left">
            <h2>🏆 Hộp Kho Báu Sticker Bé Ngoan</h2>
            <p>Mỗi việc tốt bé làm hôm nay được thưởng ngay <b>+2 ⭐</b> để mở khóa 24 sticker lấp lánh!</p>
          </div>
          <div class="kw-ah-stats">
            <div class="kw-star-bank">⭐ <b>${rec.stars}</b> sao</div>
            <div class="kw-star-bank is-pink">🎁 <b>${rec.unlocked.length}/${ALBUM_STICKERS.length}</b> sticker</div>
          </div>
        </div>

        <div class="kw-timer-bar">
          <div class="kw-tb-title">⏰ <b>Hẹn giờ nghỉ mắt cho bé:</b> ${rem > 0 ? `<span class="kw-tb-live">Đang chạy · Còn ${EyeTimer.fmt(rem)}</span>` : "Chưa bật (Bố mẹ chọn thời gian để bảo vệ mắt bé!)"}</div>
          <div class="kw-bar-group">
            <button class="kw-chip" data-act="timer" data-m="10">10 phút</button>
            <button class="kw-chip" data-act="timer" data-m="15">15 phút</button>
            <button class="kw-chip is-active" data-act="timer" data-m="20">20 phút</button>
            <button class="kw-chip" data-act="timer" data-m="30">30 phút</button>
            <button class="kw-chip" data-act="timer" data-m="45">45 phút</button>
            ${rem > 0 ? `<button class="kw-chip is-pink" data-act="timer-stop">⏹️ Tắt hẹn giờ</button>` : ""}
          </div>
        </div>

        <div class="kw-album-cols">
          <div class="kw-album-sec">
            <h3>🌟 Việc Tốt Hôm Nay (${doneHabits}/${DAILY_HABITS.length})</h3>
            <div class="kw-habit-list">${habitsHtml}</div>
          </div>
          <div class="kw-album-sec">
            <h3>🎁 Bộ Sưu Tập 24 Sticker Lấp Lánh (Bấm hộp quà để mở!)</h3>
            <div class="kw-album-grid">${stickersHtml}</div>
          </div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "toggle-habit") {
        const id = btn.dataset.id;
        const map = rec.habitsByDay[today];
        if (!map[id]) {
          map[id] = true;
          rec.stars += 2;
          persist();
          SH.markLevelDone(helpers.activeId, "kids34_sticker_album", id);
          helpers.playUrl(SFX("star1"), true);
          if (helpers.soundOn && helpers.soundOn()) helpers.playUrl(VI("habit_done"), false);
          draw();
        }
      } else if (act === "open-stk") {
        const id = btn.dataset.id;
        if (rec.unlocked.includes(id)) {
          helpers.playUrl(SFX("tap"), true);
          return;
        }
        if (rec.stars >= 2) {
          rec.stars -= 2;
          rec.unlocked.push(id);
          persist();
          helpers.playUrl(SFX("star1"), true);
          if (helpers.soundOn && helpers.soundOn()) helpers.playUrl(VI("praise_wow"), false);
          draw();
        } else {
          helpers.playUrl(SFX("hint"), true);
        }
      } else if (act === "timer") {
        EyeTimer.start(Number(btn.dataset.m) || 20);
        helpers.playUrl(SFX("tap"), true);
        draw();
      } else if (act === "timer-stop") {
        EyeTimer.stop();
        helpers.playUrl(SFX("tap"), true);
        draw();
      }
    };

    timerRefresh = setInterval(() => {
      if (EyeTimer.remainingMs() > 0) draw();
    }, 5000);
    SH.setCleanup(() => { clearInterval(timerRefresh); SH.stopGameBgm(); container.onclick = null; });
    draw();
  }

  REG.registerGame({
    id: "kids34_sticker_draw",
    subject: "mythuat",
    kind: "sticker-draw",
    mechanic: "draw",
    title: { vi: "Bảng Vẽ Tự Do & Dán Sticker", en: "Free Doodle & Sticker Studio" },
    tag: { vi: "Vẽ cầu vồng · 36 Sticker · Lưu PNG", en: "Rainbow Draw & 36 Stickers" },
    desc: {
      vi: "Thỏa sức vẽ tự do bằng bút cầu vồng, kim tuyến trên 5 phông nền kỳ diệu, dán 36 sticker xinh xắn và lưu ảnh về máy!",
      en: "Draw freely with rainbow & glitter brushes across 5 magical scenes, stamp 36 stickers & save PNG!"
    },
    bg: "#FFF7ED",
    cardBg: "#FFFBF5",
    accent: "#EC4899",
    thumb: "/app/ui/kids34_sticker_draw.svg",
    cursor: "✨"
  }, mountStickerDraw);

  REG.registerGame({
    id: "kids34_sticker_album",
    subject: "xahoi",
    kind: "sticker-album",
    mechanic: "match",
    title: { vi: "Sticker Bé Ngoan & Hẹn Giờ Mắt", en: "Good Habits & Eye-Rest Timer" },
    tag: { vi: "6 việc tốt · 24 Sticker · Hẹn giờ mắt", en: "Daily Habits · 24 Stickers · Timer" },
    desc: {
      vi: "Tick việc tốt hằng ngày (đánh răng, rửa tay, ăn ngoan, dọn đồ chơi) nhận sao mở 24 sticker thưởng + hẹn giờ nghỉ mắt bảo vệ mắt bé!",
      en: "Track daily good habits to earn stars & unlock 24 stickers, plus a parent-friendly eye-rest timer!"
    },
    bg: "#FEF3C7",
    cardBg: "#FFFBEB",
    accent: "#D97706",
    thumb: "/app/ui/kids34_sticker_album.svg",
    cursor: "🏆"
  }, mountStickerAlbum);
})();
