/* =====================================================================
   KIDPlus — Bộ 7 Trò Chơi Tươi Mới Dành Riêng Cho Tab 2–3 Tuổi & 4–5 Tuổi
   [2–3 tuổi]:
     1. 🥁 Dàn Nhạc Cụ Vui Nhộn (Xylophone 8 thanh + 5 nhạc cụ + Nhịp trống)
     2. 🫧 Ú Òa & Vườn Sắc Màu (Mở hộp ú òa + Đố màu sắc sống động)
     3. 🚗 Trạm Rửa Xe Vui Nhộn (5 xe × 4 bước xịt bọt, chà bùn, xịt nước, chạy xe)
   [4–5 tuổi]:
     4. 🧭 Mê Cung Kho Báu (7×7 · 9×9 · 11×11 + BFS chỉ đường)
     5. 🔮 Quy Luật Tư Duy Logic (ABAB · AAB · ABC)
     6. 🌱 Khu Vườn Cây Của Bé (6 loài cây × 5 bước gieo trồng thu hoạch)
     7. 🧱 Xếp Khối Hình Học (4 mô hình tên lửa, nhà, thuyền, rô-bốt)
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

  function playSynth(on, freq, dur, wave, vol, endFreq) {
    if (!on) return;
    const ctx = getCtx();
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = wave || "triangle";
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    g.gain.setValueAtTime(vol || 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }

  function playNoiseDrum(on, dur, highpass) {
    if (!on) return;
    const ctx = getCtx();
    if (!ctx || ctx.state !== "running") return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.3));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = highpass ? "highpass" : "bandpass";
    flt.frequency.value = highpass ? 3200 : 1200;
    const g = ctx.createGain();
    g.gain.value = 0.24;
    src.connect(flt); flt.connect(g); g.connect(ctx.destination);
    src.start();
  }

  function burst(container, x, y, n) {
    const cols = ["#EF4444", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
    const ring = document.createElement("span");
    ring.className = "kw-burst-ring";
    ring.style.left = x + "px"; ring.style.top = y + "px";
    container.appendChild(ring);
    setTimeout(() => ring.remove(), 580);
    for (let i = 0; i < (n || 16); i++) {
      const el = document.createElement("span");
      el.className = "kw-burst-star";
      el.textContent = i % 3 === 0 ? "★" : (i % 3 === 1 ? "♪" : "✨");
      const ang = (Math.PI * 2 * i) / (n || 16) + Math.random() * 0.35;
      const d = 40 + Math.random() * 78;
      el.style.left = x + "px"; el.style.top = y + "px";
      el.style.color = cols[i % cols.length];
      el.style.setProperty("--bx", (Math.cos(ang) * d).toFixed(1) + "px");
      el.style.setProperty("--by", (Math.sin(ang) * d - 18).toFixed(1) + "px");
      container.appendChild(el);
      setTimeout(() => el.remove(), 780);
    }
  }

  function sayVi(helpers, clip, repeat) {
    if (!helpers.soundOn || !helpers.soundOn()) return;
    const url = VI(clip);
    helpers.playUrl(url, false);
    if (repeat && window.KIDPLUS_VOICE_COACH) {
      window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
        if (helpers.soundOn && helpers.soundOn()) helpers.playUrl(url, false);
      });
    }
  }

  // =====================================================================
  // 1. 🥁 DÀN NHẠC CỤ VUI NHỘN (2–3 TUỔI)
  // =====================================================================
  const XYLO_BARS = [
    { note: "Đô",  f: 523.25, col: "#EF4444", h: 100 },
    { note: "Rê",  f: 587.33, col: "#F97316", h: 94 },
    { note: "Mi",  f: 659.25, col: "#FACC15", h: 88 },
    { note: "Fa",  f: 698.46, col: "#22C55E", h: 82 },
    { note: "Sol", f: 783.99, col: "#06B6D4", h: 76 },
    { note: "La",  f: 880.00, col: "#3B82F6", h: 70 },
    { note: "Si",  f: 987.77, col: "#8B5CF6", h: 64 },
    { note: "Đô₂", f: 1046.5, col: "#EC4899", h: 58 }
  ];
  const BAND_INSTS = [
    { id: "kick",   ico: "🥁", vi: "Trống cái",  col: "#EF4444" },
    { id: "snare",  ico: "🎵", vi: "Trống lắc",  col: "#F59E0B" },
    { id: "horn",   ico: "🎺", vi: "Kèn đồng",   col: "#EAB308" },
    { id: "guitar", ico: "🎸", vi: "Đàn ghi-ta", col: "#22C55E" },
    { id: "bell",   ico: "🔔", vi: "Chuông vàng",col: "#38BDF8" }
  ];

  function mountMusicBand(container, helpers) {
    let beatMode = 0; // 0: off, 1: vui nhộn, 2: nhún nhảy
    let beatTimer = 0;
    let beatStep = 0;
    let hits = 0;

    function playInst(id) {
      const on = helpers.soundOn();
      if (id === "kick") playSynth(on, 155, 0.22, "sine", 0.34, 48);
      else if (id === "snare") { playNoiseDrum(on, 0.14, true); playSynth(on, 240, 0.09, "triangle", 0.16, 110); }
      else if (id === "horn") { playSynth(on, 392, 0.24, "sawtooth", 0.14); playSynth(on, 523.25, 0.24, "triangle", 0.14); }
      else if (id === "guitar") { [329.63, 392, 493.88].forEach((f, i) => setTimeout(() => playSynth(on, f, 0.34, "triangle", 0.14), i * 38)); }
      else if (id === "bell") { playSynth(on, 1318, 0.45, "sine", 0.2); playSynth(on, 1975, 0.35, "sine", 0.1); }
    }

    function stopBeat() { clearInterval(beatTimer); beatTimer = 0; }
    function setBeat(m) {
      stopBeat();
      beatMode = m;
      beatStep = 0;
      if (m > 0) {
        const ms = m === 1 ? 360 : 270;
        beatTimer = setInterval(() => {
          if (!helpers.soundOn()) return;
          if (beatStep % 4 === 0) playInst("kick");
          else if (beatStep % 4 === 2) playInst("snare");
          else if (m === 2 && beatStep % 2 === 1) playNoiseDrum(true, 0.06, true);
          beatStep++;
        }, ms);
      }
      draw();
    }

    function draw() {
      const instHtml = BAND_INSTS.map((it) =>
        `<button class="ap-inst-pad" style="--ap-c:${it.col}" data-act="inst" data-id="${it.id}">
          <span class="ap-inst-ico">${it.ico}</span>
          <span class="ap-inst-lbl">${it.vi}</span>
        </button>`
      ).join("");
      const xyloHtml = XYLO_BARS.map((b, i) =>
        `<button class="ap-xylo-bar" style="background:${b.col};height:${b.h}%" data-act="xylo" data-i="${i}">
          <span class="ap-xylo-dot"></span>
          <span class="ap-xylo-note">${b.note}</span>
          <span class="ap-xylo-dot"></span>
        </button>`
      ).join("");

      container.innerHTML = `<div class="kw-shell ap-band">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${beatMode === 0 ? " is-active" : ""}" data-act="beat" data-m="0">🔇 Tắt nhịp trống</button>
            <button class="kw-chip${beatMode === 1 ? " is-active" : ""}" data-act="beat" data-m="1">🥁 Nhịp Vui Nhộn</button>
            <button class="kw-chip${beatMode === 2 ? " is-active" : ""}" data-act="beat" data-m="2">💃 Nhịp Nhún Nhảy</button>
          </div>
          <span class="kw-progress-pill">🎵 Nốt nhạc đã gõ: <b>${hits}</b></span>
        </div>
        <div class="ap-band-stage">
          <div class="ap-inst-row">${instHtml}</div>
          <div class="ap-xylo-frame">${xyloHtml}</div>
        </div>
      </div>`;
    }

    container.onpointerdown = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "beat") { setBeat(Number(btn.dataset.m) || 0); return; }
      const rect = btn.getBoundingClientRect();
      const cRect = container.getBoundingClientRect();
      btn.classList.add("is-hit");
      setTimeout(() => btn.classList.remove("is-hit"), 180);
      hits++;
      if (hits === 10) SH.markLevelDone(helpers.activeId, "kids23_music_band", "played");
      if (act === "inst") {
        playInst(btn.dataset.id);
        burst(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 10);
      } else if (act === "xylo") {
        const b = XYLO_BARS[Number(btn.dataset.i)];
        if (b) {
          playSynth(helpers.soundOn(), b.f, 0.45, "sine", 0.24);
          playSynth(helpers.soundOn(), b.f * 2, 0.2, "triangle", 0.08);
          burst(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + 36, 8);
        }
      }
      const cntEl = container.querySelector(".kw-progress-pill b");
      if (cntEl) cntEl.textContent = String(hits);
    };

    SH.setCleanup(() => { stopBeat(); container.onpointerdown = null; });
    draw();
  }

  // =====================================================================
  // 2. 🫧 Ú ÒA & VƯỜN SẮC MÀU KỲ DIỆU (2–3 TUỔI)
  // =====================================================================
  const COLOR_ITEMS = [
    { key: "red",    vi: "Màu Đỏ",         hex: "#EF4444", obj: "Quả táo đỏ",    img: "/content/flashcards/tu-lieu/images/topics/Fruits/apple.svg" },
    { key: "yellow", vi: "Màu Vàng",       hex: "#FACC15", obj: "Quả chuối vàng",img: "/content/flashcards/tu-lieu/images/topics/Fruits/banana.svg" },
    { key: "green",  vi: "Màu Xanh Lá",    hex: "#22C55E", obj: "Chú ếch xanh",  img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/frog.svg" },
    { key: "sky",    vi: "Màu Xanh Trời",  hex: "#38BDF8", obj: "Cá heo xanh",   img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/dolphin.svg" },
    { key: "purple", vi: "Màu Tím",        hex: "#A855F7", obj: "Chùm nho tím",  img: "/content/flashcards/tu-lieu/images/topics/Fruits/grapes.svg" },
    { key: "pink",   vi: "Màu Hồng",       hex: "#F472B6", obj: "Chú lợn hồng",  img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg" },
    { key: "orange", vi: "Màu Cam",        hex: "#F97316", obj: "Quả cam tươi",  img: "/content/flashcards/tu-lieu/images/topics/Fruits/orange.svg" }
  ];

  function mountPeekabooColors(container, helpers) {
    let mode = "peek"; // "peek" | "colors"
    const animals = (SH.getRichBank().animals || SH.BANK.animals).slice(0, 12);
    let boxes = [];
    let colTarget = null;
    let colOpts = [];
    let colWrong = 0;
    let colHint = false;
    let colLocked = false;
    let score = 0;
    let alive = true;
    const cap = (s) => { const str = String(s || ""); return str ? str.charAt(0).toUpperCase() + str.slice(1) : ""; };

    function initPeek() {
      const picks = SH.shuffle(animals).slice(0, 6);
      const boxCols = ["#EF4444", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      boxes = picks.map((a, i) => ({ animal: a, col: boxCols[i], open: false }));
      draw();
    }

    function nextColorQ() {
      colWrong = 0;
      colHint = false;
      colLocked = false;
      const sh = SH.shuffle(COLOR_ITEMS);
      colTarget = sh[0];
      colOpts = SH.shuffle(sh.slice(0, 4));
      draw();
      setTimeout(() => { if (alive && mode === "colors") helpers.playUrl(VI("mc_col_" + colTarget.key), false); }, 250);
    }

    function draw() {
      let body = "";
      if (mode === "peek") {
        const opened = boxes.filter((b) => b.open).length;
        const grid = boxes.map((b, i) => `
          <button class="ap-peek-box${b.open ? " is-open" : ""}" style="--ap-c:${b.col}" data-act="open-box" data-i="${i}">
            ${b.open
              ? `<img src="${helpers.assetUrl(b.animal.img)}" alt=""><span class="ap-peek-name">🎉 ${helpers.esc(cap(b.animal.vi))}!</span>`
              : `<div class="ap-gift-lid"></div><div class="ap-gift-ribbon"></div><span class="ap-gift-q">🎁</span>`}
          </button>`).join("");
        body = `<div class="kw-math-prompt">🙈 Ú òa! Chạm mở từng hộp quà xem bạn nào đang trốn bên trong nhé! (${opened}/6)</div>
          <div class="ap-peek-grid">${grid}</div>
          ${opened >= 6 ? `<div style="text-align:center"><button class="kw-btn-lg is-green" data-act="new-peek">🎁 Chơi hộp quà mới!</button></div>` : ""}`;
      } else if (colTarget) {
        const grid = colOpts.map((c) => `
          <button class="ap-col-card${colHint && c.key === colTarget.key ? " is-hint" : ""}" style="--ap-c:${c.hex}" data-act="pick-col" data-k="${c.key}">
            <div class="ap-col-splash" style="background:${c.hex}"></div>
            <img src="${helpers.assetUrl(c.img)}" alt="">
            <span class="ap-col-lbl">${c.vi}</span>
          </button>`).join("");
        body = `<div class="kw-math-prompt">
          <button class="kw-btn-lg is-blue" data-act="say-col">🔊 Nghe tên màu</button>
          <span>Bé chạm vào hình <b style="color:${colTarget.hex}">${colTarget.vi}</b> nhé!</span>
        </div>
        <div class="ap-col-grid">${grid}</div>`;
      }

      container.innerHTML = `<div class="kw-shell ap-peek">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip${mode === "peek" ? " is-active" : ""}" data-act="mode" data-m="peek">🙈 Ú Òa Hộp Quà</button>
            <button class="kw-chip${mode === "colors" ? " is-active" : ""}" data-act="mode" data-m="colors">🎨 Đố Màu Sắc</button>
          </div>
          <span class="kw-progress-pill">⭐ Điểm vui: <b>${score}</b></span>
        </div>
        <div class="kw-stage-card">${body}</div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "mode") {
        mode = btn.dataset.m;
        if (mode === "peek") initPeek(); else nextColorQ();
      } else if (act === "new-peek") {
        initPeek();
      } else if (act === "say-col" && colTarget) {
        helpers.playUrl(VI("mc_col_" + colTarget.key), false);
      } else if (act === "open-box") {
        const idx = Number(btn.dataset.i);
        const b = boxes[idx];
        if (!b) return;
        const rect = btn.getBoundingClientRect();
        const cRect = container.getBoundingClientRect();
        if (!b.open) {
          b.open = true;
          score++;
          SH.markLevelDone(helpers.activeId, "kids23_peekaboo_colors", "peek_" + score);
          playSynth(helpers.soundOn(), 660, 0.14, "triangle", 0.2, 1040);
          burst(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 14);
          if (b.animal.sound && helpers.soundOn()) helpers.playUrl(b.animal.sound, false);
          else sayVi(helpers, "peek_boo", false);
          draw();
        } else if (b.animal.sound) {
          helpers.playUrl(b.animal.sound, false);
        }
      } else if (act === "pick-col" && colTarget && !colLocked) {
        if (btn.dataset.k === colTarget.key) {
          colLocked = true;
          score++;
          SH.markLevelDone(helpers.activeId, "kids23_peekaboo_colors", "col_" + score);
          playSynth(helpers.soundOn(), 523, 0.12, "triangle", 0.2, 880);
          burst(container, container.clientWidth / 2, 220, 18);
          helpers.playUrl(VI("praise_great"), false);
          draw();
          setTimeout(() => { if (alive && mode === "colors") nextColorQ(); }, 1150);
        } else {
          colWrong++;
          playSynth(helpers.soundOn(), 240, 0.16, "sine", 0.15, 180);
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 360);
          if (colWrong >= 2) { colHint = true; helpers.playUrl(VI("mc_col_" + colTarget.key), false); draw(); }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    initPeek();
  }

  // =====================================================================
  // 3. 🚗 TRẠM RỬA XE VUI NHỘN (2–3 TUỔI)
  // =====================================================================
  const WASH_CARS = [
    { id: "firetruck", vi: "Xe cứu hỏa",  img: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/fire truck.svg" },
    { id: "bus",       vi: "Xe buýt vàng",img: "/content/flashcards/tu-lieu/images/topics/Vehicles/bus.svg" },
    { id: "police",    vi: "Xe cảnh sát", img: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/police car.svg" },
    { id: "car",       vi: "Ô tô con",    img: "/content/flashcards/tu-lieu/images/topics/Vehicles/car.svg" },
    { id: "bulldozer", vi: "Xe ủi đất",   img: "/content/flashcards/tu-lieu/images/topics/Construction Vehicles/bulldozer.svg" }
  ];
  const WASH_STEPS = [
    { k: "soap",  ico: "🫧", vi: "Xịt bọt xà phòng", clip: "cw_soap",  hint: "Chạm lên xe để phun bọt xà phòng trắng xóa!" },
    { k: "scrub", ico: "🧽", vi: "Chà sạch vết bùn", clip: "cw_scrub", hint: "Chạm vào 5 vết bùn nâu để chà sạch bóng!" },
    { k: "rinse", ico: "🚿", vi: "Xịt nước rửa bọt", clip: "cw_rinse", hint: "Chạm vòi nước để xịt trôi hết bọt xà phòng!" },
    { k: "shine", ico: "✨", vi: "Đánh bóng & Bấm còi", clip: "cw_shine", hint: "Chạm vào xe để đánh bóng lấp lánh chạy bon bon!" }
  ];

  function mountCarWash(container, helpers) {
    let carIdx = 0;
    let step = 0;
    let muds = [];
    let bubbles = 0;
    let done = false;
    let alive = true;

    function startCar(i) {
      carIdx = i % WASH_CARS.length;
      step = 0;
      bubbles = 0;
      done = false;
      muds = [
        { x: 26, y: 58, clean: false }, { x: 42, y: 42, clean: false },
        { x: 56, y: 62, clean: false }, { x: 70, y: 46, clean: false },
        { x: 38, y: 68, clean: false }
      ];
      draw();
      sayVi(helpers, WASH_STEPS[0].clip, true);
    }

    function nextStep() {
      step++;
      if (step >= WASH_STEPS.length) {
        done = true;
        SH.markLevelDone(helpers.activeId, "kids23_car_wash", WASH_CARS[carIdx].id);
        playSynth(helpers.soundOn(), 440, 0.14, "triangle", 0.22);
        setTimeout(() => playSynth(helpers.soundOn(), 554, 0.22, "triangle", 0.22), 160);
        burst(container, container.clientWidth / 2, 230, 24);
        sayVi(helpers, "cw_done", false);
      } else {
        playSynth(helpers.soundOn(), 587, 0.15, "sine", 0.18, 880);
        sayVi(helpers, WASH_STEPS[step].clip, true);
      }
      draw();
    }

    function draw() {
      const car = WASH_CARS[carIdx];
      const st = WASH_STEPS[Math.min(step, WASH_STEPS.length - 1)];
      const carBtns = WASH_CARS.map((c, i) =>
        `<button class="kw-chip${i === carIdx ? " is-active" : ""}" data-act="car" data-i="${i}">${helpers.esc(c.vi)}</button>`
      ).join("");
      const stepPills = WASH_STEPS.map((s, i) =>
        `<div class="ap-step-pill${i < step || done ? " is-done" : (i === step ? " is-cur" : "")}">${i < step || done ? "✅" : s.ico} ${s.vi}</div>`
      ).join("");

      const mudHtml = muds.map((m, i) => !m.clean
        ? `<button class="ap-mud-spot${step === 1 ? " is-tap" : ""}" style="left:${m.x}%;top:${m.y}%" data-act="scrub" data-i="${i}">🟫</button>` : ""
      ).join("");

      const foamHtml = (step >= 1 && step <= 2)
        ? `<div class="ap-foam-layer">🫧 🫧 🫧 🫧 🫧 🫧</div>` : "";

      container.innerHTML = `<div class="kw-shell ap-wash">
        <div class="kw-topbar">
          <div class="kw-bar-group">${carBtns}</div>
          <button class="kw-chip is-accent" data-act="say">🔊 Hướng dẫn</button>
        </div>
        <div class="ap-steps-row">${stepPills}</div>
        <div class="ap-wash-bay${done ? " is-shiny" : ""}">
          <div class="kw-doc-banner">${done ? `🎉 ${helpers.esc(car.vi)} sạch bóng lấp lánh rồi! Bíp bíp!` : `${st.ico} Bước ${step + 1}/4: ${st.hint}`}</div>
          <div class="ap-car-box${done ? " is-drive" : ""}" data-act="tap-car">
            <img src="${helpers.assetUrl(car.img)}" alt="">
            ${mudHtml}
            ${foamHtml}
            ${done ? `<div class="ap-shine-fx">✨ 🌟 ✨</div>` : ""}
          </div>
          ${!done && step !== 1 ? `<button class="kw-btn-lg is-blue" data-act="tap-car">${st.ico} ${st.vi} ngay!</button>` : ""}
          ${done ? `<button class="kw-btn-lg is-green" data-act="next-car">🚗 Rửa chiếc xe tiếp theo ➡️</button>` : ""}
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "car") startCar(Number(btn.dataset.i) || 0);
      else if (act === "next-car") startCar((carIdx + 1) % WASH_CARS.length);
      else if (act === "say") sayVi(helpers, done ? "cw_done" : WASH_STEPS[step].clip, false);
      else if (act === "scrub" && step === 1) {
        const i = Number(btn.dataset.i);
        if (muds[i] && !muds[i].clean) {
          muds[i].clean = true;
          playNoiseDrum(helpers.soundOn(), 0.08, true);
          if (muds.every((m) => m.clean)) setTimeout(() => { if (alive) nextStep(); }, 320);
          else draw();
        }
      } else if (act === "tap-car" && !done) {
        if (step === 0 || step === 2 || step === 3) {
          bubbles++;
          playSynth(helpers.soundOn(), 520 + bubbles * 80, 0.14, "sine", 0.18, 920);
          burst(container, container.clientWidth / 2, 260, 12);
          nextStep();
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    startCar(0);
  }

  // =====================================================================
  // 4. 🧭 MÊ CUNG KHO BÁU (4–5 TUỔI — 7×7 / 9×9 / 11×11 + BFS CHỈ ĐƯỜNG)
  // =====================================================================
  const MAZE_THEMES = [
    { hero: "🐰", goal: "🥕", name: "Thỏ tìm Cà rốt" },
    { hero: "🐱", goal: "🐟", name: "Mèo tìm Cá" },
    { hero: "🐝", goal: "🌻", name: "Ong tìm Hoa" },
    { hero: "🚗", goal: "🏡", name: "Ô tô về Nhà" }
  ];
  const MAZE_SIZES = [
    { sz: 7,  label: "🐢 Dễ · 7×7" },
    { sz: 9,  label: "🌟 Vừa · 9×9" },
    { sz: 11, label: "🚀 Khó · 11×11" }
  ];

  function genMaze(n) {
    const grid = Array.from({ length: n }, () => Array(n).fill(1));
    function carve(r, c) {
      grid[r][c] = 0;
      const dirs = SH.shuffle([[0, 2], [0, -2], [2, 0], [-2, 0]]);
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr > 0 && nr < n - 1 && nc > 0 && nc < n - 1 && grid[nr][nc] === 1) {
          grid[r + dr / 2][c + dc / 2] = 0;
          carve(nr, nc);
        }
      }
    }
    carve(1, 1);
    grid[n - 2][n - 2] = 0;
    return grid;
  }

  function solveMazeBfs(grid, sr, sc, gr, gc) {
    const n = grid.length;
    const prev = Array.from({ length: n }, () => Array(n).fill(null));
    const q = [[sr, sc]];
    prev[sr][sc] = [-1, -1];
    while (q.length) {
      const [r, c] = q.shift();
      if (r === gr && c === gc) break;
      for (const [dr, dc] of [[0,1],[0,-1],[1,0],[-1,0]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0 && !prev[nr][nc]) {
          prev[nr][nc] = [r, c];
          q.push([nr, nc]);
        }
      }
    }
    const path = new Set();
    let cur = [gr, gc];
    while (cur && cur[0] !== -1) {
      path.add(`${cur[0]},${cur[1]}`);
      cur = prev[cur[0]][cur[1]];
    }
    return path;
  }

  function mountMaze(container, helpers) {
    let sizeIdx = 0;
    let themeIdx = 0;
    let grid = [];
    let pr = 1, pc = 1;
    let visited = new Set();
    let hintPath = null;
    let won = false;

    function startMaze() {
      const n = MAZE_SIZES[sizeIdx].sz;
      grid = genMaze(n);
      pr = 1; pc = 1;
      visited = new Set(["1,1"]);
      hintPath = null;
      won = false;
      draw();
    }

    function move(dr, dc) {
      if (won) return;
      const n = grid.length;
      const nr = pr + dr, nc = pc + dc;
      if (nr < 0 || nr >= n || nc < 0 || nc >= n || grid[nr][nc] === 1) {
        playSynth(helpers.soundOn(), 200, 0.08, "sine", 0.12);
        return;
      }
      pr = nr; pc = nc;
      visited.add(`${pr},${pc}`);
      playSynth(helpers.soundOn(), 540, 0.06, "triangle", 0.12, 680);
      if (pr === n - 2 && pc === n - 2) {
        won = true;
        SH.markLevelDone(helpers.activeId, "kids45_maze", `${sizeIdx}_${themeIdx}`);
        burst(container, container.clientWidth / 2, 220, 24);
        sayVi(helpers, "maze_win", false);
      }
      draw();
    }

    function onKey(ev) {
      if (ev.key === "ArrowUp" || ev.key === "w") { ev.preventDefault(); move(-1, 0); }
      else if (ev.key === "ArrowDown" || ev.key === "s") { ev.preventDefault(); move(1, 0); }
      else if (ev.key === "ArrowLeft" || ev.key === "a") { ev.preventDefault(); move(0, -1); }
      else if (ev.key === "ArrowRight" || ev.key === "d") { ev.preventDefault(); move(0, 1); }
    }

    function draw() {
      const n = grid.length;
      const th = MAZE_THEMES[themeIdx];
      const szBtns = MAZE_SIZES.map((s, i) => `<button class="kw-chip${i === sizeIdx ? " is-active" : ""}" data-act="sz" data-i="${i}">${s.label}</button>`).join("");
      const cells = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const isWall = grid[r][c] === 1;
          const isHero = r === pr && c === pc;
          const isGoal = r === n - 2 && c === n - 2;
          const isHint = hintPath && hintPath.has(`${r},${c}`) && !isHero && !isGoal;
          const isVis = visited.has(`${r},${c}`);
          const cls = ["ap-mz-cell", isWall ? "is-wall" : "is-path", isVis ? "is-vis" : "", isHint ? "is-hint" : ""].filter(Boolean).join(" ");
          cells.push(`<button class="${cls}" data-act="cell" data-r="${r}" data-c="${c}">${isHero ? th.hero : (isGoal ? th.goal : (isHint ? "•" : ""))}</button>`);
        }
      }

      container.innerHTML = `<div class="kw-shell ap-maze">
        <div class="kw-topbar">
          <div class="kw-bar-group">${szBtns}</div>
          <div class="kw-bar-group">
            <button class="kw-chip is-accent" data-act="hint">💡 Chỉ đường</button>
            <button class="kw-chip is-pink" data-act="new">🔄 Mê cung mới</button>
          </div>
        </div>
        <div class="ap-maze-layout">
          <div class="ap-maze-board" style="grid-template-columns:repeat(${n},1fr)">${cells.join("")}</div>
          <div class="ap-maze-ctrl">
            <div class="kw-tray-title">${th.hero} → ${th.goal} (${th.name})</div>
            <div class="ap-dpad">
              <div></div><button class="ap-dpad-btn" data-act="mv" data-dr="-1" data-dc="0">⬆️</button><div></div>
              <button class="ap-dpad-btn" data-act="mv" data-dr="0" data-dc="-1">⬅️</button>
              <button class="ap-dpad-btn is-mid" data-act="hint">💡</button>
              <button class="ap-dpad-btn" data-act="mv" data-dr="0" data-dc="1">➡️</button>
              <div></div><button class="ap-dpad-btn" data-act="mv" data-dr="1" data-dc="0">⬇️</button><div></div>
            </div>
            ${won ? `<button class="kw-btn-lg is-green" data-act="next">🎉 Qua màn tiếp theo ➡️</button>` : `<p class="ap-maze-tip">👆 Bấm ô bên cạnh hoặc phím mũi tên để đi nhé!</p>`}
          </div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "sz") { sizeIdx = Number(btn.dataset.i) || 0; startMaze(); }
      else if (act === "new") startMaze();
      else if (act === "next") { themeIdx = (themeIdx + 1) % MAZE_THEMES.length; startMaze(); }
      else if (act === "hint") { hintPath = solveMazeBfs(grid, pr, pc, grid.length - 2, grid.length - 2); draw(); }
      else if (act === "mv") move(Number(btn.dataset.dr), Number(btn.dataset.dc));
      else if (act === "cell") {
        const r = Number(btn.dataset.r), c = Number(btn.dataset.c);
        const dr = r - pr, dc = c - pc;
        if (Math.abs(dr) + Math.abs(dc) === 1) move(dr, dc);
        else if (r === pr && Math.abs(dc) > 1) move(0, Math.sign(dc));
        else if (c === pc && Math.abs(dr) > 1) move(Math.sign(dr), 0);
      }
    };

    window.addEventListener("keydown", onKey);
    SH.setCleanup(() => { window.removeEventListener("keydown", onKey); SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    startMaze();
  }

  // =====================================================================
  // 5. 🔮 QUY LUẬT TƯ DUY LOGIC — TIẾP THEO LÀ GÌ? (4–5 TUỔI)
  // =====================================================================
  function mountPatterns(container, helpers) {
    const rich = SH.getRichBank();
    const pool = [...(rich.animals || SH.BANK.animals).slice(0, 8), ...(rich.fruits || SH.BANK.fruits).slice(0, 8), ...(rich.vehicles || SH.BANK.vehicles).slice(0, 6)];
    let lvl = 0; // 0: ABAB, 1: AAB/ABB, 2: ABC
    let score = 0;
    let seq = [];
    let ans = null;
    let opts = [];
    let wrong = 0;
    let hint = false;
    let locked = false;
    let alive = true;

    function nextQ() {
      locked = false; wrong = 0; hint = false;
      const picks = SH.shuffle(pool).slice(0, 4);
      const [A, B, C, D] = picks;
      if (lvl === 0) { seq = [A, B, A, B, A]; ans = B; }
      else if (lvl === 1) { seq = [A, A, B, A, A]; ans = B; }
      else { seq = [A, B, C, A, B]; ans = C; }
      opts = SH.shuffle([A, B, C, D]);
      draw();
      sayVi(helpers, "pat_ask", true);
    }

    function draw() {
      const lvls = ["🐢 Dễ · A-B-A-B", "🌟 Vừa · A-A-B", "🚀 Khó · A-B-C"].map((l, i) =>
        `<button class="kw-chip${i === lvl ? " is-active" : ""}" data-act="lvl" data-i="${i}">${l}</button>`
      ).join("");
      const seqHtml = seq.map((it) => `<div class="ap-pat-tile"><img src="${helpers.assetUrl(it.img)}" alt=""></div>`).join("")
        + `<div class="ap-pat-tile is-q">?</div>`;
      const optHtml = opts.map((it) => `
        <button class="ap-pat-opt${hint && it.id === ans.id ? " is-hint" : ""}" data-act="pick" data-id="${it.id}">
          <img src="${helpers.assetUrl(it.img)}" alt="">
          <span>${helpers.esc(it.vi)}</span>
        </button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-pat">
        <div class="kw-topbar">
          <div class="kw-bar-group">${lvls}</div>
          <div class="kw-bar-group">
            <span class="kw-progress-pill">⭐ Đúng: <b>${score}</b></span>
            <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý</button>
          </div>
        </div>
        <div class="kw-stage-card">
          <div class="kw-math-prompt">🔮 Nhìn dãy hình lặp lại rồi chọn hình điền vào dấu <b>?</b> nhé!</div>
          <div class="ap-pat-row">${seqHtml}</div>
          <div class="ap-pat-opts">${optHtml}</div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      if (locked) return;
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "lvl") { lvl = Number(btn.dataset.i) || 0; nextQ(); }
      else if (act === "hint") { hint = true; draw(); }
      else if (act === "pick") {
        if (btn.dataset.id === ans.id) {
          locked = true; score++;
          SH.markLevelDone(helpers.activeId, "kids45_patterns", `${lvl}_${score}`);
          playSynth(helpers.soundOn(), 587, 0.14, "triangle", 0.22, 987);
          burst(container, container.clientWidth / 2, 220, 20);
          helpers.playUrl(VI("praise_great"), false);
          setTimeout(() => { if (alive) nextQ(); }, 1350);
        } else {
          wrong++;
          playSynth(helpers.soundOn(), 220, 0.16, "sine", 0.16, 160);
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 360);
          if (wrong >= 2) { hint = true; draw(); }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    nextQ();
  }

  // =====================================================================
  // 6. 🌱 KHU VƯỜN CÂY CỦA BÉ (4–5 TUỔI — GIEO HẠT → TƯỚI → NẮNG → BẮT SÂU → THU HOẠCH)
  // =====================================================================
  const PLANTS = [
    { id: "sunflower", vi: "Hoa hướng dương", icon: "🌻", harvest: "🌻🌻🌻" },
    { id: "strawberry",vi: "Dâu tây đỏ",      icon: "🍓", harvest: "🍓🍓🍓" },
    { id: "carrot",    vi: "Củ cà rốt",       icon: "🥕", harvest: "🥕🥕🥕" },
    { id: "apple",     vi: "Cây táo ngọt",    icon: "🍎", harvest: "🍎🍎🍎" },
    { id: "watermelon",vi: "Dưa hấu mát",     icon: "🍉", harvest: "🍉🍉🍉" },
    { id: "corn",      vi: "Bắp ngô vàng",    icon: "🌽", harvest: "🌽🌽🌽" }
  ];
  const GD_STEPS = [
    { ico: "🌱", vi: "Gieo hạt giống",  clip: "gd_seed",    btn: "🌱 Gieo hạt xuống chậu!" },
    { ico: "🚿", vi: "Tưới nước mát",   clip: "gd_water",   btn: "🚿 Tưới nước cho mầm cây!" },
    { ico: "☀️", vi: "Tắm nắng ấm",     clip: "gd_sun",     btn: "☀️ Gọi ông mặt trời chiếu nắng!" },
    { ico: "🐛", vi: "Bắt sâu lá xanh", clip: "gd_bug",     btn: "🐛 Bắt sạch bạn sâu tinh nghịch!" },
    { ico: "🧺", vi: "Thu hoạch quả!",  clip: "gd_harvest", btn: "🧺 Thu hoạch bỏ vào giỏ!" }
  ];

  function mountGarden(container, helpers) {
    let pIdx = 0;
    let stage = 0; // 0..5 (5 = harvested)
    let basket = [];
    let alive = true;

    function startPlant(i) {
      pIdx = i % PLANTS.length;
      stage = 0;
      draw();
      sayVi(helpers, GD_STEPS[0].clip, true);
    }

    function advance() {
      if (stage >= 5) return;
      stage++;
      playSynth(helpers.soundOn(), 440 + stage * 90, 0.18, "triangle", 0.2, 880 + stage * 60);
      burst(container, container.clientWidth / 2, 240, 16);
      if (stage === 5) {
        basket.push(PLANTS[pIdx].icon);
        SH.markLevelDone(helpers.activeId, "kids45_garden", PLANTS[pIdx].id);
        helpers.playUrl(VI("praise_wow"), false);
      } else {
        sayVi(helpers, GD_STEPS[stage].clip, true);
      }
      draw();
    }

    function draw() {
      const pl = PLANTS[pIdx];
      const st = GD_STEPS[Math.min(stage, 4)];
      const pBtns = PLANTS.map((p, i) => `<button class="kw-chip${i === pIdx ? " is-active" : ""}" data-act="plant" data-i="${i}">${p.icon} ${p.vi}</button>`).join("");
      const plantArt = stage === 0
        ? `<span>🪴</span>`
        : stage === 1
          ? `<span>🌱</span>`
          : stage === 2
            ? `<span>🌿</span>`
            : stage === 3
              ? `<span>🌳</span><span class="ap-pl-sub">🐛</span>`
              : stage === 4
                ? `<span>🌳</span><span class="ap-pl-sub">${pl.icon} ${pl.icon}</span>`
                : `<span>🧺</span><span class="ap-pl-sub">${pl.icon} ${pl.icon} ✨</span>`;

      container.innerHTML = `<div class="kw-shell ap-garden">
        <div class="kw-topbar">
          <div class="kw-bar-group">${pBtns}</div>
          <span class="kw-progress-pill">🧺 Giỏ thu hoạch: <b>${basket.length}</b> ${basket.slice(-6).join("")}</span>
        </div>
        <div class="ap-garden-stage">
          <div class="kw-doc-banner">${stage >= 5 ? `🎉 Đã thu hoạch ${pl.vi} thật tươi ngon!` : `${st.ico} Bước ${stage + 1}/5: ${st.vi}`}</div>
          <div class="ap-plant-visual" data-act="step">
            <div class="ap-plant-sky">${stage >= 3 ? "☀️" : "🌤️"}</div>
            <div class="ap-plant-emoji is-s${stage}">${plantArt}</div>
          </div>
          ${stage < 5
            ? `<button class="kw-btn-lg is-green" data-act="step">${st.btn}</button>`
            : `<button class="kw-btn-lg is-blue" data-act="next">🌱 Trồng cây mới tiếp theo ➡️</button>`}
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "plant") startPlant(Number(btn.dataset.i) || 0);
      else if (act === "next") startPlant((pIdx + 1) % PLANTS.length);
      else if (act === "step") advance();
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    startPlant(0);
  }

  // =====================================================================
  // 7. 🧱 XẾP KHỐI HÌNH HỌC — TANGRAM & LẮP GHÉP (4–5 TUỔI)
  // =====================================================================
  const SHAPE_META = {
    triangle: { vi: "Hình tam giác",  clip: "shp_triangle", svg: (c) => `<polygon points="50,10 92,88 8,88" fill="${c}" stroke="#1E293B" stroke-width="5" stroke-linejoin="round"/>` },
    square:   { vi: "Hình vuông",     clip: "shp_square",   svg: (c) => `<rect x="14" y="14" width="72" height="72" rx="8" fill="${c}" stroke="#1E293B" stroke-width="5"/>` },
    rect:     { vi: "Hình chữ nhật",  clip: "shp_rect",     svg: (c) => `<rect x="8" y="24" width="84" height="52" rx="8" fill="${c}" stroke="#1E293B" stroke-width="5"/>` },
    circle:   { vi: "Hình tròn",      clip: "shp_circle",   svg: (c) => `<circle cx="50" cy="50" r="38" fill="${c}" stroke="#1E293B" stroke-width="5"/>` },
    star:     { vi: "Hình ngôi sao",  clip: "shp_star",     svg: (c) => `<polygon points="50,8 62,36 92,39 69,58 76,88 50,72 24,88 31,58 8,39 38,36" fill="${c}" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>` }
  };
  const SHAPE_MODELS = [
    {
      id: "house", vi: "🏡 Ngôi Nhà Xinh",
      parts: [
        { type: "triangle", col: "#EF4444", x: 160, y: 20,  w: 220, h: 120 },
        { type: "square",   col: "#FACC15", x: 190, y: 135, w: 160, h: 160 },
        { type: "rect",     col: "#92400E", x: 245, y: 215, w: 52,  h: 80  },
        { type: "circle",   col: "#38BDF8", x: 60,  y: 34,  w: 76,  h: 76  }
      ]
    },
    {
      id: "rocket", vi: "🚀 Tên Lửa Vũ Trụ",
      parts: [
        { type: "triangle", col: "#EF4444", x: 215, y: 16,  w: 110, h: 96  },
        { type: "rect",     col: "#38BDF8", x: 220, y: 110, w: 100, h: 145 },
        { type: "circle",   col: "#FACC15", x: 242, y: 144, w: 56,  h: 56  },
        { type: "star",     col: "#F97316", x: 230, y: 252, w: 80,  h: 64  }
      ]
    },
    {
      id: "boat", vi: "⛵ Thuyền Buồm Biển Xanh",
      parts: [
        { type: "triangle", col: "#EC4899", x: 215, y: 28,  w: 125, h: 145 },
        { type: "rect",     col: "#A16207", x: 135, y: 185, w: 270, h: 80  },
        { type: "circle",   col: "#FACC15", x: 425, y: 26,  w: 78,  h: 78  },
        { type: "star",     col: "#38BDF8", x: 75,  y: 72,  w: 68,  h: 68  }
      ]
    },
    {
      id: "robot", vi: "🤖 Bạn Rô-bốt Thông Minh",
      parts: [
        { type: "square",   col: "#38BDF8", x: 215, y: 26,  w: 110, h: 92  },
        { type: "rect",     col: "#6366F1", x: 190, y: 124, w: 160, h: 125 },
        { type: "circle",   col: "#FACC15", x: 245, y: 158, w: 50,  h: 50  },
        { type: "triangle", col: "#22C55E", x: 220, y: 252, w: 100, h: 66  }
      ]
    }
  ];

  function mountShapeBuilder(container, helpers) {
    let mIdx = 0;
    let curPart = 0;
    let won = false;
    let wrong = 0;
    let hint = false;

    function startModel(i) {
      mIdx = i % SHAPE_MODELS.length;
      curPart = 0; won = false; wrong = 0; hint = false;
      draw();
      const firstType = SHAPE_MODELS[mIdx].parts[0].type;
      sayVi(helpers, SHAPE_META[firstType].clip, true);
    }

    function draw() {
      const m = SHAPE_MODELS[mIdx];
      const mBtns = SHAPE_MODELS.map((md, i) => `<button class="kw-chip${i === mIdx ? " is-active" : ""}" data-act="model" data-i="${i}">${md.vi}</button>`).join("");
      const activePart = !won ? m.parts[curPart] : null;
      const svgParts = m.parts.map((p, i) => {
        const placed = i < curPart || won;
        const isCur = i === curPart && !won;
        const fill = placed ? p.col : (isCur ? "rgba(250,204,21,0.35)" : "rgba(148,163,184,0.18)");
        const strokeDash = placed ? "" : 'stroke-dasharray="7 5"';
        return `<g transform="translate(${p.x},${p.y}) scale(${p.w / 100},${p.h / 100})" ${strokeDash} class="${isCur ? "ap-shp-pulse" : ""}">
          ${SHAPE_META[p.type].svg(fill)}
        </g>`;
      }).join("");

      const allTypes = ["circle", "square", "triangle", "rect", "star"];
      const tray = allTypes.map((tk) => {
        const meta = SHAPE_META[tk];
        const col = activePart && activePart.type === tk ? activePart.col : "#38BDF8";
        return `<button class="ap-shp-btn${hint && activePart && activePart.type === tk ? " is-hint" : ""}" data-act="pick-shp" data-t="${tk}">
          <svg viewBox="0 0 100 100" width="66" height="66">${meta.svg(col)}</svg>
          <span>${meta.vi}</span>
        </button>`;
      }).join("");

      container.innerHTML = `<div class="kw-shell ap-shapes">
        <div class="kw-topbar">
          <div class="kw-bar-group">${mBtns}</div>
          <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý hình</button>
        </div>
        <div class="kw-stage-card">
          <div class="kw-math-prompt">${won ? `🎉 Tuyệt vời! Bé đã lắp xong ${m.vi}!` : `🧱 Chọn <b>${SHAPE_META[activePart.type].vi}</b> đặt vào khung đang sáng nhé! (${curPart}/${m.parts.length})`}</div>
          <div class="ap-shp-stage">
            <svg viewBox="0 0 540 330" class="ap-shp-svg">${svgParts}</svg>
          </div>
          ${won
            ? `<div style="text-align:center"><button class="kw-btn-lg is-green" data-act="next">🧱 Lắp mô hình tiếp theo ➡️</button></div>`
            : `<div class="ap-shp-tray">${tray}</div>`}
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      const m = SHAPE_MODELS[mIdx];
      if (act === "model") startModel(Number(btn.dataset.i) || 0);
      else if (act === "next") startModel((mIdx + 1) % SHAPE_MODELS.length);
      else if (act === "hint" && !won) { hint = true; sayVi(helpers, SHAPE_META[m.parts[curPart].type].clip, false); draw(); }
      else if (act === "pick-shp" && !won) {
        const want = m.parts[curPart].type;
        if (btn.dataset.t === want) {
          curPart++; wrong = 0; hint = false;
          playSynth(helpers.soundOn(), 587, 0.14, "triangle", 0.22, 987);
          burst(container, container.clientWidth / 2, 200, 16);
          if (curPart >= m.parts.length) {
            won = true;
            SH.markLevelDone(helpers.activeId, "kids45_shape_builder", m.id);
            sayVi(helpers, "shp_done", false);
          } else {
            sayVi(helpers, SHAPE_META[m.parts[curPart].type].clip, true);
          }
          draw();
        } else {
          wrong++;
          playSynth(helpers.soundOn(), 220, 0.15, "sine", 0.15, 160);
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 360);
          if (wrong >= 2) { hint = true; sayVi(helpers, SHAPE_META[want].clip, false); draw(); }
        }
      }
    };

    SH.setCleanup(() => { SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    startModel(0);
  }

  // =====================================================================
  // ĐĂNG KÝ 7 SIÊU PHẨM MỚI (2–3 TUỔI & 4–5 TUỔI)
  // =====================================================================
  REG.registerGame({
    id: "kids23_music_band", ageOnly: "2-3", subject: "amnhac", kind: "music-band", mechanic: "rhythm",
    title: { vi: "Dàn Nhạc Cụ Vui Nhộn", en: "Kids Music Band" },
    tag: { vi: "2–3 tuổi · 8 thanh gỗ & 5 nhạc cụ", en: "Ages 2–3 · Xylophone & Band" },
    desc: { vi: "Gõ đàn gỗ cầu vồng 8 nốt, trống cái, trống lắc, kèn đồng, ghi-ta, chuông vàng kèm nhịp trống rộn ràng!", en: "Play rainbow xylophone, drums, trumpet, guitar & bell with fun rhythm beats!" },
    bg: "#FEF3C7", cardBg: "#FFFBEB", accent: "#EC4899", thumb: "/app/ui/ap_music_band.svg", cursor: "🥁"
  }, mountMusicBand);

  REG.registerGame({
    id: "kids23_peekaboo_colors", ageOnly: "2-3", subject: "nhanbiet", kind: "peekaboo-colors", mechanic: "match",
    title: { vi: "Ú Òa & Vườn Sắc Màu", en: "Peekaboo & Color Garden" },
    tag: { vi: "2–3 tuổi · Hộp quà ú òa · Đố màu", en: "Ages 2–3 · Peekaboo & Colors" },
    desc: { vi: "Mở hộp quà ú òa tìm các bạn thú đáng yêu và học nhận biết 7 màu sắc cơ bản có giọng đọc tiếng Việt rõ ràng!", en: "Pop open peekaboo gift boxes and match 7 vivid colors with Vietnamese voice!" },
    bg: "#E0F2FE", cardBg: "#F0F9FF", accent: "#0EA5E9", thumb: "/app/ui/ap_peekaboo.svg", cursor: "🫧"
  }, mountPeekabooColors);

  REG.registerGame({
    id: "kids23_car_wash", ageOnly: "2-3", subject: "xahoi", kind: "car-wash", mechanic: "drag",
    title: { vi: "Trạm Rửa Xe Vui Nhộn", en: "Happy Car Wash" },
    tag: { vi: "2–3 tuổi · 5 xe × 4 bước rửa xe", en: "Ages 2–3 · 5 Vehicles · 4 Steps" },
    desc: { vi: "Xịt bọt xà phòng, chà sạch bùn đất, xịt nước mát và đánh bóng xe cứu hỏa, xe buýt, cảnh sát, máy xúc!", en: "Soap, scrub mud, rinse and polish 5 muddy vehicles step by step!" },
    bg: "#CCFBF1", cardBg: "#F0FDFA", accent: "#0D9488", thumb: "/app/ui/ap_car_wash.svg", cursor: "🚗"
  }, mountCarWash);

  REG.registerGame({
    id: "kids45_maze", ageOnly: "4-5", subject: "tuduy", kind: "maze", mechanic: "puzzle",
    title: { vi: "Mê Cung Kho Báu", en: "Treasure Maze Adventure" },
    tag: { vi: "4–5 tuổi · 7×7 · 9×9 · 11×11", en: "Ages 4–5 · 3 Maze Sizes" },
    desc: { vi: "Dẫn đường cho Thỏ tìm cà rốt, Mèo tìm cá, Ong tìm hoa vượt qua mê cung thông minh có chỉ đường sáng!", en: "Guide cute friends through solvable mazes with smart glowing breadcrumb hints!" },
    bg: "#DCFCE7", cardBg: "#F0FDF4", accent: "#16A34A", thumb: "/app/ui/ap_maze.svg", cursor: "🧭"
  }, mountMaze);

  REG.registerGame({
    id: "kids45_patterns", ageOnly: "4-5", subject: "tuduy", kind: "patterns", mechanic: "sequence",
    title: { vi: "Quy Luật Tư Duy Logic", en: "Logic Pattern Quest" },
    tag: { vi: "4–5 tuổi · ABAB · AAB · ABC", en: "Ages 4–5 · IQ Patterns" },
    desc: { vi: "Quan sát dãy hình lặp lại theo quy luật ABAB, AAB, ABC để tìm hình tiếp theo — rèn tư duy logic sớm!", en: "Complete ABAB, AAB & ABC picture sequences to train early logical thinking!" },
    bg: "#EDE9FE", cardBg: "#F5F3FF", accent: "#7C3AED", thumb: "/app/ui/ap_patterns.svg", cursor: "🔮"
  }, mountPatterns);

  REG.registerGame({
    id: "kids45_garden", ageOnly: "4-5", subject: "tunhien", kind: "garden", mechanic: "drag",
    title: { vi: "Khu Vườn Cây Của Bé", en: "Little Seed-to-Fruit Garden" },
    tag: { vi: "4–5 tuổi · 6 loài cây · 5 bước", en: "Ages 4–5 · 6 Plants · 5 Stages" },
    desc: { vi: "Gieo hạt, tưới nước, gọi nắng, bắt sâu và thu hoạch hoa hướng dương, dâu tây, cà rốt, dưa hấu, táo, ngô!", en: "Plant seeds, water, sunshine, catch bugs & harvest 6 delicious crops!" },
    bg: "#D9F99D", cardBg: "#F7FEE7", accent: "#65A30D", thumb: "/app/ui/ap_garden.svg", cursor: "🌱"
  }, mountGarden);

  REG.registerGame({
    id: "kids45_shape_builder", ageOnly: "4-5", subject: "toancoban", kind: "shape-builder", mechanic: "puzzle",
    title: { vi: "Xếp Khối Hình Học", en: "Geometry Shape Builder" },
    tag: { vi: "4–5 tuổi · 4 mô hình · 5 hình khối", en: "Ages 4–5 · Tangram Models" },
    desc: { vi: "Học hình tròn, vuông, tam giác, chữ nhật, ngôi sao qua việc lắp ghép Ngôi nhà, Tên lửa, Thuyền buồm, Rô-bốt!", en: "Learn circles, squares, triangles & stars by assembling houses, rockets & robots!" },
    bg: "#FFEDD5", cardBg: "#FFF7ED", accent: "#EA580C", thumb: "/app/ui/ap_shapes.svg", cursor: "🧱"
  }, mountShapeBuilder);
})();
