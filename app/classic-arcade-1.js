/* =====================================================================
   KIDPlus — BỘ 3 SIÊU PHẨM KINH ĐIỂN ĐỒ HỌA THẬT & NHẠC NỀN RIÊNG (v7.4)
   1. ⛏️ Đào Vàng Cổ Điển (Gold Miner — Đèn mỏ lung linh, vàng kim cương 3D, nhạc miền Tây!)
   2. 🎣 Bé Câu Cá Đại Dương (Ocean Fishing — Thuyền & Cá minh họa thật, san hô & nhạc đảo nhiệt đới!)
   3. 🍉 Chém Hoa Quả Siêu Tốc (Fruit Dojo — Trái cây thật & Nửa cắt ruột thật, kiếm cầu vồng & nhạc võ đường!)
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!REG || !SH) return;

  // Bộ tải ảnh minh họa thật có sẵn trong kho KIDPlus (hoạt động mượt cả file:// và GitHub Pages!)
  const IMG_CACHE = new Map();
  function loadArt(assetUrl, relPath) {
    const src = assetUrl(relPath);
    if (IMG_CACHE.has(src)) return IMG_CACHE.get(src);
    const img = new Image();
    img.src = src;
    IMG_CACHE.set(src, img);
    return img;
  }
  function imgOk(img) { return img && img.complete && img.naturalWidth > 0; }

  // Hệ thống Nhạc Nền Đa Nhạc Cụ & Hiệu Ứng Âm Thanh Chân Thực (dùng chung cho cả 5 game kinh điển)
  let _ac = null;
  let _bgmTimer = 0;
  let _bgmActive = false;
  function getAc() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_ac) _ac = new AC();
    if (_ac.state === "suspended") _ac.resume().catch(() => {});
    return _ac;
  }
  function tone(on, f1, f2, dur, type, vol) {
    if (!on) return;
    const ctx = getAc(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(f1, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + dur);
    g.gain.setValueAtTime(vol || 0.14, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noiseBurst(on, dur, freq, vol) {
    if (!on) return;
    const ctx = getAc(); if (!ctx) return;
    const len = Math.max(100, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.34));
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = "bandpass"; flt.frequency.value = freq || 1400;
    const g = ctx.createGain(); g.gain.value = vol || 0.2;
    src.connect(flt); flt.connect(g); g.connect(ctx.destination);
    src.start();
  }
  function chord(on, notes) {
    if (!on) return;
    notes.forEach((f, i) => setTimeout(() => tone(true, f, f * 1.008, 0.16, "triangle", 0.12), i * 62));
  }

  // 4 bản nhạc nền vui tươi, êm tai (Marimba + Bass ấm + Gõ nhịp nhẹ)
  const THEMES = {
    gold_mine: {
      bpmMs: 215,
      lead: [523, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 659, 0, 587, 0],
      bass: [131, 0, 196, 0, 175, 0, 196, 0, 131, 0, 196, 0, 147, 0, 196, 0],
      wave: "triangle"
    },
    ocean_tropical: {
      bpmMs: 235,
      lead: [659, 784, 880, 1046, 880, 784, 659, 523, 587, 659, 784, 880, 784, 0, 659, 0],
      bass: [131, 0, 196, 0, 175, 0, 196, 0, 147, 0, 196, 0, 131, 0, 165, 0],
      wave: "sine"
    },
    dojo_fruit: {
      bpmMs: 195,
      lead: [587, 659, 880, 988, 1175, 988, 880, 659, 587, 740, 880, 1175, 988, 880, 740, 0],
      bass: [147, 0, 220, 0, 196, 0, 220, 0, 147, 0, 220, 0, 165, 0, 220, 0],
      wave: "triangle"
    },
    garden_pvz: {
      bpmMs: 225,
      lead: [523, 0, 659, 587, 523, 659, 784, 0, 880, 784, 659, 587, 659, 523, 587, 0],
      bass: [131, 196, 131, 196, 175, 220, 196, 247, 131, 196, 147, 220, 131, 196, 131, 0],
      wave: "sine"
    }
  };

  function stopThemeBgm() {
    _bgmActive = false;
    clearTimeout(_bgmTimer);
    if (window.KIDPLUS_ARCADE_AUDIO) window.KIDPLUS_ARCADE_AUDIO.stop();
  }
  function startThemeBgm(themeKey, helpers) {
    stopThemeBgm();
    SH.stopGameBgm();
    if (window.KIDPLUS_ARCADE_AUDIO) {
      window.KIDPLUS_ARCADE_AUDIO.start(themeKey, helpers, SH.isGameBgmOn);
      return;
    }
    if (!SH.isGameBgmOn() || (helpers.soundOn && !helpers.soundOn())) return;
    const th = THEMES[themeKey] || THEMES.ocean_tropical;
    _bgmActive = true;
    let step = 0;
    function tick() {
      if (!_bgmActive || !SH.isGameBgmOn() || (helpers.soundOn && !helpers.soundOn())) { stopThemeBgm(); return; }
      const ctx = getAc();
      if (ctx && ctx.state === "running") {
        const i = step % th.lead.length;
        const lf = th.lead[i], bf = th.bass[i];
        const t = ctx.currentTime;
        if (lf > 0) {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = th.wave; o.frequency.setValueAtTime(lf, t);
          g.gain.setValueAtTime(0.048, t); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.18);
          o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.19);
        }
        if (bf > 0) {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "sine"; o.frequency.setValueAtTime(bf, t);
          g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.22);
          o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.23);
        }
      }
      step += 1;
      _bgmTimer = setTimeout(tick, th.bpmMs);
    }
    tick();
  }

  window.__kpArcadeKit = { loadArt, imgOk, tone, noiseBurst, chord, startThemeBgm, stopThemeBgm };

  /* =====================================================================
     1. ⛏️ ĐÀO VÀNG CỔ ĐIỂN — HẦM MỎ KHO BÁU 3D ĐÈN LỒNG RỰC RỠ
     ===================================================================== */
  function mountGoldMiner(container, helpers) {
    const W = 760, H = 500;
    const { assetUrl } = helpers;
    const BEST_KEY = "kidplus-gold-miner-best-v1";
    const loadBest = () => { try { return Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch { return 0; } };
    const saveBest = (v) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch {} };

    const imgBuilder = loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Occupation/builder.svg");
    const imgMole = loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Wild Animals/squirrel.svg");
    const imgShovel = loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Tools/shovel.svg");
    const bgMine = loadArt(assetUrl, "/app/ui/scenes/bg_gold_mine_v12.jpg");
    const bgIce = loadArt(assetUrl, "/app/ui/scenes/bg_gold_ice_v13.jpg");

    const DIFFS = [
      { label: "🐢 Dễ · Bé chơi", time: 75, swingSpd: 1.25, goalMul: 0.78, startTnt: 3 },
      { label: "🌟 Vừa · Kinh điển", time: 60, swingSpd: 1.62, goalMul: 1.0, startTnt: 2 },
      { label: "🔥 Khó · Cao thủ", time: 50, swingSpd: 2.05, goalMul: 1.25, startTnt: 1 }
    ];

    const GM_SCENES = [
      { label: "⛏️ Mỏ Miền Tây", sky0: "#0284C7", sky1: "#FEF3C7", e0: "#92400E", e1: "#78350F", e2: "#271003", grass: "#22C55E" },
      { label: "❄️ Động Băng",   sky0: "#0EA5E9", sky1: "#E0F2FE", e0: "#0369A1", e1: "#0C4A6E", e2: "#082F49", grass: "#E0F2FE" },
      { label: "🌋 Hang Núi Lửa",sky0: "#7F1D1D", sky1: "#FDBA74", e0: "#7C2D12", e1: "#450A0A", e2: "#1C0505", grass: "#EA580C" }
    ];
    let diffIdx = 0, sceneIdx = 0, best = loadBest(), score = 0, level = 1, goal = 650, timeLeft = 75;
    let tntCount = 3, strengthTime = 0, state = "play", alive = true, rafId = 0, lastTs = 0, animT = 0, shakeT = 0, comboStreak = 0;
    let items = [], particles = [], popups = [], shockwaves = [], flyingCoins = [];
    const hook = { ox: W / 2, oy: 112, angle: 0, dir: 1, len: 46, maxLen: 465, mode: "swing", caught: null };
    const soundOn = () => !helpers.soundOn || helpers.soundOn();

    // Tạo vân đá tầng hầm mỏ cố định cho chân thực
    const strataRocks = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 137) % (W - 40)) + 20,
      y: 138 + ((i * 73) % (H - 160)),
      rx: 12 + (i % 4) * 7,
      ry: 5 + (i % 3) * 3,
      a: (i % 5) * 0.25
    }));

    function buildLevel(lv) {
      const df = DIFFS[diffIdx];
      timeLeft = df.time;
      goal = Math.round((520 + lv * 340 + (lv - 1) * (lv - 1) * 80) * df.goalMul);
      hook.mode = "swing"; hook.len = 46; hook.caught = null; comboStreak = 0;
      items = []; particles = []; popups = []; shockwaves = []; flyingCoins = [];
      const specs = [
        { type: "gold_big", count: 2 + Math.min(3, Math.floor(lv / 2)), r: 32, val: 500, wt: 4.1 },
        { type: "gold_med", count: 3 + (lv % 2), r: 22, val: 250, wt: 2.4 },
        { type: "gold_sm",  count: 4, r: 14, val: 100, wt: 1.3 },
        { type: "diamond",  count: 2 + Math.min(3, lv), r: 15, val: 650, wt: 1.05 },
        { type: "ruby",     count: lv >= 3 ? 2 : 1, r: 17, val: 800, wt: 1.0 },
        { type: "chest",    count: 1, r: 22, val: 900, wt: 2.8 },
        { type: "tnt_keg",  count: lv >= 2 ? 2 : 1, r: 18, val: 0, wt: 1.0 },
        { type: "bag",      count: 1, r: 20, val: 0, wt: 1.6 },
        { type: "rock",     count: 3 + Math.min(2, Math.floor(lv / 2)), r: 25, val: 25, wt: 4.8 },
        { type: "mole",     count: lv >= 2 ? 2 : 1, r: 20, val: 520, wt: 1.25 }
      ];
      specs.forEach((sp) => {
        for (let k = 0; k < sp.count; k++) {
          for (let tries = 0; tries < 45; tries++) {
            const x = 66 + Math.random() * (W - 132);
            const yMin = sp.type === "gold_big" || sp.type === "diamond" || sp.type === "ruby" || sp.type === "chest" ? 260 : 185;
            const y = yMin + Math.random() * (H - yMin - 44);
            if (!items.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + sp.r + 18)) {
              items.push({
                ...sp, x, y,
                vx: sp.type === "mole" ? (Math.random() < 0.5 ? 68 : -68) : 0,
                spark: Math.random() * 6.28
              });
              break;
            }
          }
        }
      });
    }

    function resetGame() {
      score = 0; level = 1; tntCount = DIFFS[diffIdx].startTnt; strengthTime = 0; state = "play";
      buildLevel(1);
    }
    function nextLevel() {
      level += 1; tntCount = Math.min(6, tntCount + 1); state = "play";
      buildLevel(level);
      chord(soundOn(), [523, 659, 784, 1046]);
    }
    function shootClaw() {
      if (state !== "play" || hook.mode !== "swing") return;
      hook.mode = "shoot";
      tone(soundOn(), 480, 210, 0.14, "sawtooth", 0.09);
    }
    function useTnt() {
      if (state !== "play" || hook.mode !== "pull" || !hook.caught || tntCount <= 0) return;
      tntCount -= 1;
      const hx = hook.ox + Math.sin(hook.angle) * hook.len;
      const hy = hook.oy + Math.cos(hook.angle) * hook.len;
      for (let i = 0; i < 36; i++) {
        const a = Math.random() * Math.PI * 2, s = 85 + Math.random() * 230;
        particles.push({ x: hx, y: hy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4 + Math.random() * 7, col: i % 2 ? "#F97316" : "#FEF08A", life: 0.65 });
      }
      shockwaves.push({ x: hx, y: hy, r: 10, maxR: 115, col: "#FB923C", life: 0.42, maxLife: 0.42 });
      shockwaves.push({ x: hx, y: hy, r: 6, maxR: 78, col: "#FEF08A", life: 0.32, maxLife: 0.32 });
      popups.push({ x: hx, y: hy - 14, txt: "💥 BÙM! BAY ĐÁ!", col: "#FDE047", life: 1.0 });
      shakeT = 0.32;
      hook.caught = null;
      noiseBurst(soundOn(), 0.3, 420, 0.32);
      syncHud();
    }
    function buyStrength() {
      if (state !== "play" || strengthTime > 0) return;
      if (score >= 150) {
        score -= 150; strengthTime = 18;
        popups.push({ x: W / 2, y: 130, txt: "💪 SIÊU KÉO 18 GIÂY!", col: "#34D399", life: 1.2 });
        chord(soundOn(), [440, 554, 659, 880]);
        syncHud();
      } else tone(soundOn(), 220, 170, 0.12, "triangle", 0.1);
    }
    function syncHud() {
      const el = (s) => container.querySelector(s);
      if (el("#gm-score")) el("#gm-score").textContent = score;
      if (el("#gm-goal")) el("#gm-goal").textContent = goal;
      if (el("#gm-goal-fill")) el("#gm-goal-fill").style.width = Math.min(100, Math.round((score / Math.max(1, goal)) * 100)) + "%";
      if (el("#gm-lv")) el("#gm-lv").textContent = level;
      if (el("#gm-time")) el("#gm-time").textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      if (el("#gm-tnt")) el("#gm-tnt").textContent = tntCount;
      if (el("#gm-best")) el("#gm-best").textContent = best;
    }

    function update(dt) {
      animT += dt;
      if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
      if (state !== "play") return;
      const df = DIFFS[diffIdx];
      timeLeft -= dt;
      if (strengthTime > 0) strengthTime = Math.max(0, strengthTime - dt);

      items.forEach((it) => {
        it.spark += dt * 4.2;
        if (it.type === "mole") {
          it.x += it.vx * dt;
          if (it.x < 68 || it.x > W - 68) it.vx *= -1;
        }
      });

      if (hook.mode === "swing") {
        hook.angle += hook.dir * df.swingSpd * dt;
        if (hook.angle > 1.24) { hook.angle = 1.24; hook.dir = -1; }
        if (hook.angle < -1.24) { hook.angle = -1.24; hook.dir = 1; }
      } else if (hook.mode === "shoot") {
        hook.len += 450 * dt;
        const hx = hook.ox + Math.sin(hook.angle) * hook.len;
        const hy = hook.oy + Math.cos(hook.angle) * hook.len;
        if (hx < 22 || hx > W - 22 || hy > H - 18 || hook.len >= hook.maxLen) {
          hook.mode = "pull";
        } else {
          for (let i = 0; i < items.length; i++) {
            const it = items[i];
            if (Math.hypot(hx - it.x, hy - it.y) <= it.r + 12) {
              if (it.type === "tnt_keg") {
                // V16: Thùng thuốc nổ dưới mỏ phát nổ dây chuyền thổi bay đá quanh vùng!
                items.splice(i, 1);
                hook.mode = "pull";
                shakeT = 0.45;
                shockwaves.push({ x: it.x, y: it.y, r: 12, maxR: 155, col: "#F97316", life: 0.48, maxLife: 0.48 });
                shockwaves.push({ x: it.x, y: it.y, r: 8, maxR: 105, col: "#FEF08A", life: 0.36, maxLife: 0.36 });
                for (let k = 0; k < 42; k++) {
                  const a = Math.random() * Math.PI * 2, s = 90 + Math.random() * 250;
                  particles.push({ x: it.x, y: it.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 4 + Math.random() * 7, col: k % 2 ? "#EF4444" : "#FDE047", life: 0.72 });
                }
                let blasted = 0;
                for (let j = items.length - 1; j >= 0; j--) {
                  const o = items[j];
                  if (o.type === "rock" && Math.hypot(o.x - it.x, o.y - it.y) < 165) {
                    items.splice(j, 1); blasted++;
                  }
                }
                score += 120 + blasted * 60;
                if (score > best) { best = score; saveBest(best); }
                popups.push({ x: it.x, y: it.y - 16, txt: blasted ? `💥 NỔ TNT! BAY ${blasted} ĐÁ!` : "💥 BÙM TNT +120!", col: "#FEF08A", life: 1.25 });
                noiseBurst(soundOn(), 0.38, 340, 0.36);
                syncHud();
                break;
              }
              hook.caught = it; items.splice(i, 1); hook.mode = "pull";
              // Tia lửa kim loại & vòng sáng chấn động ngay điểm móc kẹp trúng kho báu!
              const hitCol = it.type === "ruby" ? "#FB7185" : (it.type === "diamond" ? "#67E8F9" : (it.type === "rock" ? "#CBD5E1" : "#FDE047"));
              shockwaves.push({ x: hx, y: hy, r: 8, maxR: it.r * 2.2 + 20, col: hitCol, life: 0.32, maxLife: 0.32 });
              for (let s = 0; s < 14; s++) {
                const a = Math.random() * Math.PI * 2, sp = 70 + Math.random() * 140;
                particles.push({ x: hx, y: hy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 2.5 + Math.random() * 3, col: hitCol, life: 0.38 });
              }
              tone(soundOn(), it.type === "rock" ? 150 : 660, it.type === "rock" ? 95 : 990, 0.14, "triangle", 0.16);
              break;
            }
          }
        }
      } else if (hook.mode === "pull") {
        const wt = hook.caught ? hook.caught.wt : 0.85;
        const pullSpd = Math.min(540, (465 / wt) * (strengthTime > 0 ? 2.15 : 1.0));
        hook.len -= pullSpd * dt;
        if (hook.len <= 46) {
          hook.len = 46; hook.mode = "swing";
          if (hook.caught) {
            const it = hook.caught;
            let gained = it.val, msg = `+${gained} 💰`, col = "#FEF08A";
            if (it.type === "bag") {
              const r = Math.random();
              if (r < 0.34) { strengthTime = 16; msg = "💪 NƯỚC TĂNG LỰC!"; col = "#34D399"; gained = 120; }
              else if (r < 0.6) { tntCount += 1; msg = "💣 +1 MÌN TNT!"; col = "#FB923C"; gained = 100; }
              else { gained = 380 + Math.floor(Math.random() * 440); msg = `🎁 KHO BÁU +${gained}!`; }
            } else if (it.type === "diamond") { msg = `💎 KIM CƯƠNG +${gained}!`; col = "#67E8F9"; }
            else if (it.type === "ruby") { msg = `❤️ HỒNG NGỌC RUBY +${gained}!`; col = "#FB7185"; chord(soundOn(), [659, 880, 1175, 1568]); }
            else if (it.type === "chest") { msg = `👑 RƯƠNG KHO BÁU +${gained}!`; col = "#FDE047"; chord(soundOn(), [523, 659, 784, 1046, 1318]); }
            if (it.type !== "rock") {
              comboStreak += 1;
              if (comboStreak >= 2) {
                const cBonus = Math.min(250, comboStreak * 40);
                gained += cBonus;
                msg += ` 🔥x${comboStreak}`;
              }
            } else {
              comboStreak = 0;
            }
            score += gained;
            if (score > best) { best = score; saveBest(best); }
            popups.push({ x: hook.ox, y: hook.oy + 12, txt: msg, col, life: 1.35 });
            shockwaves.push({ x: hook.ox, y: hook.oy, r: 10, maxR: gained >= 400 ? 115 : 68, col, life: 0.42, maxLife: 0.42 });
            // Đài phun đồng xu vàng 3D bay vút về thanh mục tiêu!
            const coinCnt = gained >= 600 ? 14 : (gained >= 250 ? 9 : (gained >= 80 ? 5 : 0));
            for (let c = 0; c < coinCnt; c++) {
              flyingCoins.push({
                x: hook.ox + (Math.random() - 0.5) * 32, y: hook.oy - 8,
                vx: (Math.random() - 0.5) * 190, vy: -140 - Math.random() * 140,
                tx: 135, ty: 24, t: 0, dur: 0.62 + c * 0.035, phase: Math.random() * 6.28
              });
            }
            for (let p = 0; p < 24; p++) {
              const a = Math.random() * Math.PI * 2;
              particles.push({ x: hook.ox, y: hook.oy, vx: Math.cos(a) * 165, vy: Math.sin(a) * 165 - 50, r: 3.5 + Math.random() * 4, col, life: 0.68 });
            }
            if (gained >= 250) { chord(soundOn(), [587, 784, 1046]); shakeT = 0.16; }
            else tone(soundOn(), 520, 760, 0.13, "sine", 0.14);
            hook.caught = null;
            syncHud();
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 240 * dt; p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]; sw.life -= dt; sw.r += (sw.maxR - sw.r) * Math.min(1, dt * 11);
        if (sw.life <= 0) shockwaves.splice(i, 1);
      }
      for (let i = flyingCoins.length - 1; i >= 0; i--) {
        const fc = flyingCoins[i]; fc.t += dt; fc.phase += dt * 14;
        if (fc.t < 0.22) { fc.x += fc.vx * dt; fc.y += fc.vy * dt; fc.vy += 420 * dt; }
        else {
          fc.x += (fc.tx - fc.x) * Math.min(1, dt * 9);
          fc.y += (fc.ty - fc.y) * Math.min(1, dt * 9);
        }
        if (fc.t >= fc.dur) flyingCoins.splice(i, 1);
      }
      for (let i = popups.length - 1; i >= 0; i--) {
        popups[i].y -= 44 * dt; popups[i].life -= dt;
        if (popups[i].life <= 0) popups.splice(i, 1);
      }
      if (timeLeft <= 0 || (items.every((it) => it.type === "rock" || it.type === "tnt_keg") && hook.mode === "swing")) {
        if (score >= goal) {
          state = "levelclear";
          for (let k = 0; k < 42; k++) {
            const a = Math.random() * Math.PI * 2, s = 90 + Math.random() * 220;
            particles.push({ x: W / 2, y: H / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, r: 4 + Math.random() * 4, col: ["#FDE047", "#4ADE80", "#38BDF8", "#F472B6"][k % 4], life: 1.8 });
          }
          if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(soundOn());
          else chord(soundOn(), [523, 659, 784, 1046, 1318]);
        }
        else if (timeLeft <= 0) { state = "gameover"; tone(soundOn(), 280, 130, 0.4, "sawtooth", 0.15); }
        syncHud();
      }
    }

    function drawSparkleStar(ctx, x, y, r, col) {
      ctx.save(); ctx.translate(x, y); ctx.fillStyle = col;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * 0.2, -r * 0.2, r, 0);
      }
      ctx.fill(); ctx.restore();
    }

    function drawItem(ctx, it, x, y) {
      ctx.save();
      ctx.translate(x, y);
      // Bóng đổ sâu trong lòng đất
      ctx.fillStyle = "rgba(28, 10, 0, 0.45)";
      ctx.beginPath(); ctx.ellipse(2, it.r * 0.55, it.r * 0.92, it.r * 0.42, 0, 0, Math.PI * 2); ctx.fill();

      if (it.type.startsWith("gold")) {
        // V16: Quặng Vàng Ròng 3D phát hào quang ấm + nhiều mặt cắt kim loại ánh gương!
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, it.r * 1.65);
        aura.addColorStop(0, "rgba(253, 224, 71, 0.42)"); aura.addColorStop(1, "rgba(250, 204, 21, 0)");
        ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, it.r * 1.65, 0, Math.PI * 2); ctx.fill();
        const g = ctx.createRadialGradient(-it.r * 0.35, -it.r * 0.35, 2, 0, 0, it.r * 1.15);
        g.addColorStop(0, "#FFFBEB"); g.addColorStop(0.28, "#FEF08A"); g.addColorStop(0.62, "#F59E0B"); g.addColorStop(1, "#78350F");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-it.r * 0.94, it.r * 0.24);
        ctx.lineTo(-it.r * 0.72, -it.r * 0.54);
        ctx.lineTo(-it.r * 0.14, -it.r * 0.92);
        ctx.lineTo(it.r * 0.58, -it.r * 0.72);
        ctx.lineTo(it.r * 0.96, -it.r * 0.08);
        ctx.lineTo(it.r * 0.72, it.r * 0.72);
        ctx.lineTo(-it.r * 0.28, it.r * 0.88);
        ctx.closePath(); ctx.fill();
        ctx.lineWidth = 2.6; ctx.strokeStyle = "#451A03"; ctx.stroke();
        // Mặt cắt sáng phản chiếu & khe ánh đồng 3D
        ctx.fillStyle = "rgba(255,255,255,0.52)";
        ctx.beginPath();
        ctx.moveTo(-it.r * 0.56, -it.r * 0.42); ctx.lineTo(-it.r * 0.08, -it.r * 0.76);
        ctx.lineTo(it.r * 0.42, -it.r * 0.26); ctx.lineTo(-it.r * 0.14, -it.r * 0.06);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(120,53,15,0.28)";
        ctx.beginPath(); ctx.moveTo(it.r * 0.1, it.r * 0.1); ctx.lineTo(it.r * 0.74, it.r * 0.52); ctx.lineTo(-it.r * 0.15, it.r * 0.72); ctx.closePath(); ctx.fill();
        if (Math.sin(it.spark) > 0.2) drawSparkleStar(ctx, -it.r * 0.34, -it.r * 0.44, it.r * 0.42, "#FFFFFF");
      } else if (it.type === "chest") {
        // V16: Rương Kho Báu Hoàng Kim (+900!) tỏa ánh sáng vàng rực
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, it.r * 2.0);
        aura.addColorStop(0, "rgba(253, 224, 71, 0.65)"); aura.addColorStop(1, "rgba(250, 204, 21, 0)");
        ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, it.r * 2.0, 0, Math.PI * 2); ctx.fill();
        const cg = ctx.createLinearGradient(-20, -16, 20, 18);
        cg.addColorStop(0, "#B45309"); cg.addColorStop(1, "#451A03");
        ctx.fillStyle = cg; ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(-20, -13, 40, 28, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FDE047"; ctx.fillRect(-20, -3, 40, 5);
        ctx.fillStyle = "#F59E0B"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(-5, -5, 10, 12, 3); ctx.fill(); ctx.stroke();
        drawSparkleStar(ctx, 14, -14, 9 + Math.sin(it.spark * 1.4) * 3, "#FFFBEB");
      } else if (it.type === "tnt_keg") {
        // V16: Thùng thuốc nổ TNT dưới lòng đất (chạm vào là nổ thổi bay đá!)
        const tg = ctx.createLinearGradient(-16, -16, 16, 16);
        tg.addColorStop(0, "#EF4444"); tg.addColorStop(1, "#7F1D1D");
        ctx.fillStyle = tg; ctx.strokeStyle = "#450A0A"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(-16, -18, 32, 36, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#334155"; ctx.fillRect(-16, -13, 32, 4); ctx.fillRect(-16, 9, 32, 4);
        ctx.fillStyle = "#FEF08A"; ctx.fillRect(-14, -7, 28, 14);
        ctx.fillStyle = "#991B1B"; ctx.font = "900 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("TNT", 0, 1);
      } else if (it.type === "diamond") {
        // Kim cương xanh cắt giác phát sáng rực rỡ
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, it.r * 1.9);
        aura.addColorStop(0, "rgba(103, 232, 249, 0.55)"); aura.addColorStop(1, "rgba(103, 232, 249, 0)");
        ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, it.r * 1.9, 0, Math.PI * 2); ctx.fill();
        const g = ctx.createLinearGradient(-it.r, -it.r, it.r, it.r);
        g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.35, "#67E8F9"); g.addColorStop(0.75, "#0284C7"); g.addColorStop(1, "#1D4ED8");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-it.r * 0.55, -it.r * 0.85); ctx.lineTo(it.r * 0.55, -it.r * 0.85);
        ctx.lineTo(it.r, -it.r * 0.2); ctx.lineTo(0, it.r * 1.05); ctx.lineTo(-it.r, -it.r * 0.2);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#E0F2FE"; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-it.r, -it.r * 0.2); ctx.lineTo(it.r, -it.r * 0.2); ctx.moveTo(0, it.r * 1.05); ctx.lineTo(-it.r * 0.35, -it.r * 0.2); ctx.lineTo(0, -it.r * 0.85); ctx.lineTo(it.r * 0.35, -it.r * 0.2); ctx.lineTo(0, it.r * 1.05); ctx.stroke();
        drawSparkleStar(ctx, it.r * 0.45, -it.r * 0.65, 8 + Math.sin(it.spark) * 3, "#FFFFFF");
      } else if (it.type === "ruby") {
        // V15: Hồng Ngọc Ruby Đỏ Hoàng Gia (+800!) tỏa hào quang đỏ rực
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, it.r * 2.15);
        aura.addColorStop(0, "rgba(251, 113, 133, 0.72)"); aura.addColorStop(0.55, "rgba(225, 29, 72, 0.28)"); aura.addColorStop(1, "rgba(225, 29, 72, 0)");
        ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, it.r * 2.15, 0, Math.PI * 2); ctx.fill();
        const rg = ctx.createLinearGradient(-it.r, -it.r, it.r, it.r);
        rg.addColorStop(0, "#FFE4E6"); rg.addColorStop(0.28, "#FB7185"); rg.addColorStop(0.68, "#E11D48"); rg.addColorStop(1, "#881337");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(0, -it.r * 1.05); ctx.lineTo(it.r * 0.88, -it.r * 0.32);
        ctx.lineTo(it.r * 0.64, it.r * 0.78); ctx.lineTo(0, it.r * 1.08);
        ctx.lineTo(-it.r * 0.64, it.r * 0.78); ctx.lineTo(-it.r * 0.88, -it.r * 0.32);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#FECDD3"; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.42)";
        ctx.beginPath(); ctx.moveTo(0, -it.r * 0.72); ctx.lineTo(it.r * 0.45, -it.r * 0.2); ctx.lineTo(0, it.r * 0.32); ctx.lineTo(-it.r * 0.45, -it.r * 0.2); ctx.closePath(); ctx.fill();
        drawSparkleStar(ctx, -it.r * 0.42, -it.r * 0.58, 9 + Math.sin(it.spark * 1.3) * 3.5, "#FFF1F2");
      } else if (it.type === "rock") {
        const g = ctx.createRadialGradient(-it.r * 0.35, -it.r * 0.35, 3, 0, 0, it.r * 1.1);
        g.addColorStop(0, "#CBD5E1"); g.addColorStop(0.55, "#64748B"); g.addColorStop(1, "#1E293B");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-it.r * 0.92, it.r * 0.2); ctx.lineTo(-it.r * 0.55, -it.r * 0.78); ctx.lineTo(it.r * 0.42, -it.r * 0.74);
        ctx.lineTo(it.r * 0.94, it.r * 0.12); ctx.lineTo(it.r * 0.45, it.r * 0.82); ctx.lineTo(-it.r * 0.62, it.r * 0.78);
        ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.4; ctx.stroke();
        // Vết nứt đá chân thực
        ctx.strokeStyle = "rgba(15,23,42,0.45)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-it.r * 0.2, -it.r * 0.4); ctx.lineTo(it.r * 0.1, 0); ctx.lineTo(-it.r * 0.15, it.r * 0.35); ctx.stroke();
      } else if (it.type === "bag") {
        // Túi da kho báu buộc dây đỏ
        const g = ctx.createRadialGradient(-6, -4, 3, 0, 4, it.r);
        g.addColorStop(0, "#FDE68A"); g.addColorStop(0.55, "#D97706"); g.addColorStop(1, "#78350F");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(0, 5, it.r * 0.88, it.r * 0.82, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = "#DC2626"; ctx.fillRect(-9, -it.r * 0.66, 18, 6);
        ctx.fillStyle = "#FEF9C3"; ctx.font = "900 20px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("?", 0, 6);
      } else if (it.type === "mole") {
        // Sóc nhỏ chạy dưới mỏ cõng viên kim cương xanh!
        ctx.save();
        if (it.vx < 0) ctx.scale(-1, 1);
        if (imgOk(imgMole)) ctx.drawImage(imgMole, -24, -20, 48, 44);
        else {
          ctx.fillStyle = "#A16207"; ctx.beginPath(); ctx.ellipse(0, 4, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = "#38BDF8"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(9, -15); ctx.lineTo(0, -6); ctx.lineTo(-9, -15); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    function render(ctx) {
      ctx.save();
      if (shakeT > 0) ctx.translate((Math.random() - 0.5) * 10 * shakeT * 3, (Math.random() - 0.5) * 10 * shakeT * 3);
      // 1. Phông cảnh Hầm Mỏ 3D Pixar (Mỏ Miền Tây 3D / Động Băng Frozen 3D / Hang Núi Lửa) + Thời tiết sống động!
      const gmSc = GM_SCENES[sceneIdx] || GM_SCENES[0];
      const mineArt = (sceneIdx === 1 && imgOk(bgIce)) ? bgIce : bgMine;
      if (imgOk(mineArt)) {
        ctx.drawImage(mineArt, 0, 0, W, H);
        if (sceneIdx === 1 && mineArt !== bgIce) { ctx.fillStyle = "rgba(14, 165, 233, 0.34)"; ctx.fillRect(0, 122, W, H - 122); }
        else if (sceneIdx === 2) { ctx.fillStyle = "rgba(185, 28, 28, 0.34)"; ctx.fillRect(0, 0, W, H); }
      } else {
        const sky = ctx.createLinearGradient(0, 0, 0, 122);
        sky.addColorStop(0, gmSc.sky0); sky.addColorStop(1, gmSc.sky1);
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 122);
        const earth = ctx.createLinearGradient(0, 122, 0, H);
        earth.addColorStop(0, gmSc.e0); earth.addColorStop(0.45, gmSc.e1); earth.addColorStop(1, gmSc.e2);
        ctx.fillStyle = earth; ctx.fillRect(0, 122, W, H - 122);
      }
      // Thời tiết V13: Tuyết rơi ở Động Băng & Than lửa bốc lên ở Hang Núi Lửa!
      if (sceneIdx === 1) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        for (let s = 0; s < 24; s++) {
          const sx = (s * 43 + Math.sin(animT * 1.4 + s) * 28 + W) % W;
          const sy = (s * 31 + animT * (26 + (s % 4) * 9)) % H;
          ctx.beginPath(); ctx.arc(sx, sy, 1.6 + (s % 3) * 0.9, 0, Math.PI * 2); ctx.fill();
        }
      } else if (sceneIdx === 2) {
        for (let e = 0; e < 22; e++) {
          const ex = (e * 53 + Math.sin(animT * 2.2 + e) * 26 + W) % W;
          const ey = H - ((e * 37 + animT * (38 + (e % 4) * 14)) % (H - 110));
          ctx.fillStyle = e % 2 ? "rgba(253, 224, 71, 0.82)" : "rgba(249, 115, 22, 0.78)";
          ctx.beginPath(); ctx.arc(ex, ey, 2 + (e % 3) * 0.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Ánh đèn lồng mỏ 3D lung linh & hạt bụi vàng lấp lánh trôi trong lòng mỏ!
      [104, W - 104].forEach((lx) => {
        const glow = ctx.createRadialGradient(lx, 204, 6, lx, 204, 82 + Math.sin(animT * 5) * 9);
        glow.addColorStop(0, "rgba(254, 240, 138, 0.44)"); glow.addColorStop(1, "rgba(251, 146, 60, 0)");
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx, 204, 92, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "rgba(254, 240, 138, 0.45)";
      for (let m = 0; m < 12; m++) {
        const mx = (m * 73 + Math.sin(animT + m) * 24) % W;
        const my = 148 + ((m * 47 + animT * 12) % (H - 170));
        ctx.beginPath(); ctx.arc(mx, my, 1.8 + (m % 2), 0, Math.PI * 2); ctx.fill();
      }

      // 3. V16 ULTRA REMASTER: Trạm tời gỗ đồng thau 3D + Bác Thợ Mỏ Đèn Pha Chiếu Sáng + Đống Vàng Đầy Dần!
      ctx.save();
      ctx.translate(hook.ox, 82);
      // Đường ray thép dưới xe goòng
      ctx.fillStyle = "#334155"; ctx.fillRect(-76, 30, 152, 6);
      ctx.fillStyle = "#94A3B8"; ctx.fillRect(-76, 30, 152, 2);
      // Ánh đèn pha mũ bảo hộ quét xuống mỏ vàng
      ctx.save(); ctx.globalCompositeOperation = "screen";
      const beam = ctx.createRadialGradient(8, -42, 4, 48, 20, 110);
      beam.addColorStop(0, "rgba(254, 249, 195, 0.55)"); beam.addColorStop(1, "rgba(254, 240, 138, 0)");
      ctx.fillStyle = beam;
      ctx.beginPath(); ctx.moveTo(6, -42); ctx.lineTo(95, 34); ctx.lineTo(20, 56); ctx.closePath(); ctx.fill();
      ctx.restore();
      // Đống vàng chất trong xe goòng lớn dần theo điểm số!
      const goldPile = Math.min(6, Math.floor(score / 220));
      for (let gIdx = 0; gIdx < goldPile; gIdx++) {
        ctx.fillStyle = gIdx % 2 ? "#FDE047" : "#F59E0B"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(-28 + (gIdx % 3) * 11, 2 - Math.floor(gIdx / 3) * 8, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Bác Thợ Mỏ 3D hoạt hình quay tời (cười tươi, râu bạc, mũ vàng đèn pha, khăn đỏ!)
      const crankAng = hook.mode === "pull" ? animT * 12 : Math.sin(animT * 2.5) * 0.3;
      const bodyBob = hook.mode === "pull" ? Math.sin(animT * 16) * 2.2 : Math.sin(animT * 2) * 1;
      ctx.save(); ctx.translate(-4, -18 + bodyBob);
      // Thân áo sơ mi xanh & dây đeo nâu
      const shirtG = ctx.createLinearGradient(-16, -8, 16, 26);
      shirtG.addColorStop(0, "#38BDF8"); shirtG.addColorStop(1, "#0369A1");
      ctx.fillStyle = shirtG; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-16, -2, 32, 26, 8); ctx.fill(); ctx.stroke();
      // Khăn quàng đỏ cao bồi
      ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.moveTo(-12, -2); ctx.lineTo(12, -2); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Mặt tròn 3D + râu trắng bồng bềnh
      const faceG = ctx.createRadialGradient(-3, -18, 2, 0, -14, 16);
      faceG.addColorStop(0, "#FFEDD5"); faceG.addColorStop(1, "#FB923C");
      ctx.fillStyle = faceG; ctx.beginPath(); ctx.arc(0, -14, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(-6, -5, 6, 0, Math.PI * 2); ctx.arc(0, -3, 7, 0, Math.PI * 2); ctx.arc(6, -5, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0F172A";
      ctx.beginPath(); ctx.arc(-4.5, -16, 2.2, 0, Math.PI * 2); ctx.arc(5.5, -16, 2.2, 0, Math.PI * 2); ctx.fill();
      // Mũ bảo hộ vàng sáng + đèn pha phát sáng!
      const hatG = ctx.createLinearGradient(-16, -34, 16, -18);
      hatG.addColorStop(0, "#FEF08A"); hatG.addColorStop(0.55, "#FACC15"); hatG.addColorStop(1, "#B45309");
      ctx.fillStyle = hatG; ctx.strokeStyle = "#713F12"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -21, 15, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-19, -23, 38, 5, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFBEB"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(7, -28, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cánh tay quay cần tời
      ctx.strokeStyle = "#0369A1"; ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(12, 4); ctx.lineTo(24 + Math.cos(crankAng) * 7, 14 + Math.sin(crankAng) * 7); ctx.stroke();
      ctx.fillStyle = "#FDBA74"; ctx.beginPath(); ctx.arc(24 + Math.cos(crankAng) * 7, 14 + Math.sin(crankAng) * 7, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Thân xe goòng gỗ sồi + viền đồng thau đinh tán 3D
      const cartG = ctx.createLinearGradient(-52, 2, 52, 32);
      cartG.addColorStop(0, "#D97706"); cartG.addColorStop(0.5, "#92400E"); cartG.addColorStop(1, "#451A03");
      ctx.fillStyle = cartG; ctx.beginPath(); ctx.roundRect(-52, 4, 104, 28, 8); ctx.fill();
      ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3; ctx.stroke();
      [-38, 0, 38].forEach((rx) => { ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(rx, 10, 2.5, 0, Math.PI * 2); ctx.fill(); });
      // Bánh xe goòng 2 bên + bánh răng tời đồng vàng chính giữa
      [-34, 34].forEach((wx) => {
        ctx.fillStyle = "#475569"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(wx, 31, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.save(); ctx.translate(0, 28); ctx.rotate(hook.len * 0.075);
      const wg = ctx.createRadialGradient(-4, -4, 2, 0, 0, 16);
      wg.addColorStop(0, "#FEF08A"); wg.addColorStop(0.6, "#D97706"); wg.addColorStop(1, "#78350F");
      ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#451A03"; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(11, 0); ctx.moveTo(0, -11); ctx.lineTo(0, 11); ctx.stroke();
      ctx.restore();
      ctx.restore();

      // 4. Kho báu dưới đất + Khóa mục tiêu phát sáng khi tia ngắm quét qua vàng/kim cương/ruby!
      let lockedItem = null;
      if (hook.mode === "swing" && state === "play") {
        const dx = Math.sin(hook.angle), dy = Math.cos(hook.angle);
        let bestDist = 9999;
        items.forEach((it) => {
          const vx = it.x - hook.ox, vy = it.y - hook.oy;
          const proj = vx * dx + vy * dy;
          if (proj > 30 && proj < hook.maxLen) {
            const perp = Math.abs(vx * dy - vy * dx);
            if (perp <= it.r + 11 && proj < bestDist) { bestDist = proj; lockedItem = it; }
          }
        });
      }
      items.forEach((it) => {
        drawItem(ctx, it, it.x, it.y);
        if (it === lockedItem && it.type !== "rock") {
          ctx.save();
          ctx.strokeStyle = it.type === "tnt_keg" ? "#EF4444" : "#FEF08A";
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.arc(it.x, it.y, it.r + 9 + Math.sin(animT * 12) * 3, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }
      });

      // 5. Đường ngắm laser vàng đứt đoạn phát sáng (sáng rực xanh vàng khi khóa trúng báu vật!)
      if (hook.mode === "swing" && state === "play") {
        ctx.save();
        ctx.strokeStyle = lockedItem && lockedItem.type !== "rock" ? "rgba(253, 224, 71, 0.85)" : "rgba(254, 240, 138, 0.42)";
        ctx.lineWidth = lockedItem && lockedItem.type !== "rock" ? 3 : 2.2;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(hook.ox, hook.oy);
        ctx.lineTo(hook.ox + Math.sin(hook.angle) * 310, hook.oy + Math.cos(hook.angle) * 310);
        ctx.stroke();
        ctx.restore();
      }
      // Dây cáp thép & Móc gắp 3D đồng vàng sáng bóng (rung + bắn tia điện xanh khi bật Siêu Kéo!)
      const heavyStrain = hook.mode === "pull" && hook.caught && hook.caught.wt >= 3.5;
      const strainOff = heavyStrain ? Math.sin(animT * 42) * 2.4 : 0;
      const hx = hook.ox + Math.sin(hook.angle) * hook.len + strainOff;
      const hy = hook.oy + Math.cos(hook.angle) * hook.len;
      if (heavyStrain && Math.random() < 0.25) {
        particles.push({ x: hook.ox + (Math.random() < 0.5 ? -18 : 18), y: 42, vx: (Math.random() - 0.5) * 60, vy: -65, r: 3.2, col: "#7DD3FC", life: 0.45 });
      }
      ctx.save();
      if (strengthTime > 0) { ctx.shadowColor = "#34D399"; ctx.shadowBlur = 12; }
      ctx.strokeStyle = strengthTime > 0 ? "#34D399" : "#E2E8F0";
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(hook.ox, hook.oy); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.restore();
      if (hook.caught) {
        drawItem(ctx, hook.caught, hx + Math.sin(hook.angle) * (hook.caught.r * 0.72), hy + Math.cos(hook.angle) * (hook.caught.r * 0.72));
      }
      ctx.save();
      ctx.translate(hx, hy); ctx.rotate(-hook.angle);
      const clawSpread = hook.caught ? 0.85 : 1.15;
      ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 5.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-15 * clawSpread, 13); ctx.lineTo(0, 0); ctx.lineTo(15 * clawSpread, 13); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-15 * clawSpread, 13); ctx.lineTo(-8 * clawSpread, 23); ctx.moveTo(15 * clawSpread, 13); ctx.lineTo(8 * clawSpread, 23); ctx.stroke();
      ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Vòng sóng xung kích (Shockwaves) & Đài phun đồng xu 3D bay lên!
      shockwaves.forEach((sw) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife);
        ctx.strokeStyle = sw.col; ctx.lineWidth = 5 * (sw.life / sw.maxLife);
        ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });
      flyingCoins.forEach((fc) => {
        const wSc = Math.max(0.28, Math.abs(Math.cos(fc.phase)));
        ctx.save(); ctx.translate(fc.x, fc.y);
        ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#92400E"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 9 * wSc, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FEF9C3"; ctx.beginPath(); ctx.ellipse(-1.5 * wSc, -2, 3 * wSc, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Hạt lấp lánh & Điểm số bay lên
      particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life * 1.6);
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      popups.forEach((p) => {
        ctx.globalAlpha = Math.min(1, p.life * 1.4);
        ctx.font = "900 22px sans-serif"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(p.txt, p.x, p.y);
        ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      if (strengthTime > 0) {
        ctx.fillStyle = "rgba(16,185,129,0.92)";
        ctx.beginPath(); ctx.roundRect(18, 16, 184, 32, 12); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.font = "900 14px sans-serif"; ctx.textAlign = "left";
        ctx.fillText(`💪 SIÊU KÉO: ${Math.ceil(strengthTime)}s`, 30, 37);
      }
      if (state !== "play") {
        ctx.fillStyle = "rgba(15,23,42,0.8)"; ctx.fillRect(0, 0, W, H);
        const stars = state === "levelclear" ? (score >= goal * 1.45 ? "⭐⭐⭐" : (score >= goal * 1.18 ? "⭐⭐" : "⭐")) : "";
        if (stars) {
          ctx.fillStyle = "#FDE047"; ctx.textAlign = "center"; ctx.font = "900 40px sans-serif";
          ctx.fillText(stars, W / 2, H / 2 - 86);
        }
        ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.font = "900 36px sans-serif";
        ctx.fillText(state === "levelclear" ? `🎉 QUA MÀN ${level}!` : "⏰ HẾT GIỜ ĐÀO VÀNG!", W / 2, H / 2 - 36);
        ctx.fillStyle = "#FDE047"; ctx.font = "900 22px sans-serif";
        ctx.fillText(`Vàng đạt được: ${score} / Mục tiêu: ${goal} 💰`, W / 2, H / 2 + 8);
        ctx.fillStyle = "#BAE6FD"; ctx.font = "800 17px sans-serif";
        ctx.fillText(state === "levelclear" ? "Chạm màn hình để sang Màn tiếp theo!" : "Chạm màn hình để thử sức đào thật nhiều vàng nha!", W / 2, H / 2 + 48);
      }
      ctx.restore();
    }

    let canvas = null, ctx = null;
    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;
      update(dt);
      if (ctx) render(ctx);
      if (state === "play" && Math.floor(ts / 250) !== Math.floor((ts - dt * 1000) / 250)) syncHud();
      rafId = requestAnimationFrame(loop);
    }

    function renderShell() {
      container.innerHTML = `<div class="k34-shell ap-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            ${DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-gm="diff" data-i="${i}">${d.label}</button>`).join("")}
            ${GM_SCENES.map((s, i) => `<button class="k34-btn${sceneIdx === i ? " is-primary" : ""}" data-gm="scene" data-i="${i}">${s.label}</button>`).join("")}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn aa-bgm-btn${SH.isGameBgmOn() ? " is-on" : ""}" data-gm="bgm">${SH.isGameBgmOn() ? "🔊 Nhạc" : "🔇 Tắt"}</button>
            <button class="k34-btn" data-gm="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-stage v9-frame-mine">
          <div class="v9-hud-ribbon is-mine">
            <div class="v9-prog-wrap">
              <span>💰 Mục tiêu vàng: <b id="gm-score">${score}</b> / <b id="gm-goal">${goal}</b></span>
              <div class="v9-prog-track"><i id="gm-goal-fill" style="width:${Math.min(100, Math.round((score / Math.max(1, goal)) * 100))}%"></i></div>
            </div>
            <span class="v9-pill">⛰️ Màn <b id="gm-lv">${level}</b></span>
            <span class="v9-pill">⏱️ <b id="gm-time">${Math.ceil(timeLeft)}s</b></span>
            <span class="v9-pill">🏆 <b id="gm-best">${best}</b></span>
          </div>
          <canvas id="gm-cv" width="${W}" height="${H}" class="v9-canvas"></canvas>
          <div class="v9-ctrl-bar">
            <button class="k34-btn is-primary v9-big-cta" data-gm="shoot">⛏️ THẢ MÓC ĐÀO VÀNG! (Space)</button>
            <button class="k34-btn v9-tnt-btn" data-gm="tnt">💣 Ném Mìn TNT (<b id="gm-tnt">${tntCount}</b>)</button>
            <button class="k34-btn v9-str-btn" data-gm="str">💪 Tăng Lực Kéo (150💰)</button>
          </div>
        </div>
      </div>`;
      canvas = container.querySelector("#gm-cv");
      ctx = canvas.getContext("2d");
      canvas.onpointerdown = (e) => {
        e.preventDefault();
        if (state === "levelclear") { nextLevel(); renderShell(); }
        else if (state === "gameover") { resetGame(); renderShell(); }
        else shootClaw();
      };
      syncHud();
    }

    container.onclick = (ev) => {
      const b = ev.target.closest("[data-gm]");
      if (!b) return;
      const a = b.dataset.gm;
      if (a === "diff") { diffIdx = Number(b.dataset.i) || 0; resetGame(); renderShell(); }
      else if (a === "scene") { sceneIdx = Number(b.dataset.i) || 0; renderShell(); }
      else if (a === "shoot") {
        if (state === "levelclear") { nextLevel(); renderShell(); }
        else if (state === "gameover") { resetGame(); renderShell(); }
        else shootClaw();
      }
      else if (a === "tnt") useTnt();
      else if (a === "str") buyStrength();
      else if (a === "reset") { resetGame(); renderShell(); }
      else if (a === "bgm") {
        SH.toggleGameBgm(helpers);
        if (SH.isGameBgmOn()) startThemeBgm("gold_mine", helpers); else stopThemeBgm();
        renderShell();
      }
    };
    const onKey = (ev) => {
      if (ev.code === "Space" || ev.code === "ArrowDown") {
        ev.preventDefault();
        if (state === "levelclear") { nextLevel(); renderShell(); }
        else if (state === "gameover") { resetGame(); renderShell(); }
        else shootClaw();
      } else if (ev.code === "ArrowUp" || ev.code === "KeyB") useTnt();
    };
    window.addEventListener("keydown", onKey);
    SH.setCleanup(() => { alive = false; cancelAnimationFrame(rafId); window.removeEventListener("keydown", onKey); stopThemeBgm(); container.onclick = null; });
    startThemeBgm("gold_mine", helpers);
    resetGame();
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  /* =====================================================================
     2. 🎣 BÉ CÂU CÁ ĐẠI DƯƠNG V16.3 — THUYỀN 3D · 12 LOÀI CÁ HOẠT HÌNH · LƯỚI THẦN · ĐỒNG HỒ CÁT!
     ===================================================================== */
  function mountFishing(container, helpers) {
    const W = 760, H = 500;
    const { assetUrl } = helpers;
    const BEST_KEY = "kidplus-fishing-best-v1";
    const loadBest = () => { try { return Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch { return 0; } };
    const saveBest = (v) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch {} };

    const bgOcean = loadArt(assetUrl, "/app/ui/scenes/bg_ocean_fishing_v12.jpg");
    const bgCoral = loadArt(assetUrl, "/app/ui/scenes/bg_coral_deep_v12.jpg");

    const DIFFS = [
      { label: "🐢 Dễ · 90s", time: 90, fishSpd: 0.78, bootRatio: 0.06 },
      { label: "🌟 Vừa · 70s", time: 70, fishSpd: 1.05, bootRatio: 0.11 },
      { label: "🔥 Khó · 55s", time: 55, fishSpd: 1.35, bootRatio: 0.16 }
    ];

    const BOATS = [
      { key: "wood",   label: "⛵ Thuyền Gỗ Đỏ",  hull0: "#EF4444", hull1: "#991B1B", trim: "#FEF08A", hat: "#FACC15" },
      { key: "yacht",  label: "🛥️ Du Thuyền Xanh", hull0: "#38BDF8", hull1: "#0369A1", trim: "#FFFFFF", hat: "#38BDF8" },
      { key: "pirate", label: "🏴‍☠️ Tàu Kho Báu",   hull0: "#D97706", hull1: "#451A03", trim: "#FACC15", hat: "#1E293B" }
    ];

    const SPECIES = [
      { name: "Cá Hề Nemo",      shape: "clown",   body: "#FB923C", dark: "#C2410C", fin: "#F97316", stripe: "#FFFFFF", r: 19, pts: 45,  minY: 170, maxY: 280, spd: 72 },
      { name: "Cá Dory Xanh",    shape: "tang",    body: "#2563EB", dark: "#1E3A8A", fin: "#FACC15", stripe: "#0F172A", r: 20, pts: 60,  minY: 185, maxY: 310, spd: 86 },
      { name: "Cá Bướm Vàng",    shape: "angel",   body: "#FDE047", dark: "#CA8A04", fin: "#FEF08A", stripe: "#1E293B", r: 21, pts: 70,  minY: 200, maxY: 340, spd: 82 },
      { name: "Cá Thiên Thần",   shape: "angel",   body: "#A855F7", dark: "#581C87", fin: "#38BDF8", stripe: "#FDE047", r: 22, pts: 85,  minY: 220, maxY: 365, spd: 92 },
      { name: "Cá Nóc Gai",      shape: "puffer",  body: "#FBBF24", dark: "#B45309", fin: "#FEF3C7", stripe: "#78350F", r: 23, pts: 95,  minY: 245, maxY: 390, spd: 62 },
      { name: "Rùa Biển Xanh",   shape: "turtle",  body: "#22C55E", dark: "#15803D", fin: "#4ADE80", stripe: "#14532D", r: 25, pts: 120, minY: 268, maxY: 410, spd: 74 },
      { name: "Bạch Tuộc Tím",   shape: "squid",   body: "#EC4899", dark: "#9D174D", fin: "#F472B6", stripe: "#FDE047", r: 24, pts: 145, minY: 295, maxY: 430, spd: 88 },
      { name: "Cá Kiếm Bạc",     shape: "sword",   body: "#60A5FA", dark: "#1E40AF", fin: "#93C5FD", stripe: "#E0F2FE", r: 24, pts: 180, minY: 265, maxY: 400, spd: 132 },
      { name: "Cá Mập Trắng",    shape: "shark",   body: "#64748B", dark: "#1E293B", fin: "#475569", stripe: "#F8FAFC", r: 30, pts: 240, minY: 325, maxY: 440, spd: 108, heavy: true },
      { name: "Cá Rồng Vàng",    shape: "dragon",  body: "#FACC15", dark: "#B45309", fin: "#EF4444", stripe: "#FFFBEB", r: 27, pts: 320, minY: 345, maxY: 445, spd: 122, rare: true },
      { name: "Rương Kho Báu",   shape: "chest",   body: "#D97706", dark: "#451A03", fin: "#FACC15", stripe: "#FEF08A", r: 25, pts: 280, minY: 430, maxY: 454, spd: 0, chest: true },
      { name: "Đồng Hồ +12s",    shape: "clock",   body: "#38BDF8", dark: "#0369A1", fin: "#FEF08A", stripe: "#FFFFFF", r: 19, pts: 60,  minY: 195, maxY: 380, spd: 68, timeBonus: 12 },
      { name: "Ủng Cũ",          shape: "boot",    body: "#78350F", dark: "#451A03", fin: "#A16207", stripe: "#D6D3D1", r: 18, pts: -20, minY: 245, maxY: 425, spd: 38, boot: true }
    ];

    const FI_SCENES = [
      { label: "🏝️ Biển Nắng", sky0: "#0284C7", sky1: "#FEF9C3", sea0: "#06B6D4", sea1: "#0284C7", sea2: "#0C4A6E" },
      { label: "🌅 Hoàng Hôn", sky0: "#7C2D12", sky1: "#FDBA74", sea0: "#EA580C", sea1: "#0369A1", sea2: "#0F172A" },
      { label: "🌙 Biển Đêm",  sky0: "#0F172A", sky1: "#312E81", sea0: "#1D4ED8", sea1: "#1E1B4B", sea2: "#020617" }
    ];

    let diffIdx = 0, sceneIdx = 0, boatIdx = 0, best = loadBest(), score = 0, caughtCount = 0, combo = 0, netCharges = 2, timeLeft = 90, state = "play";
    let boatX = W / 2, boatTargetX = W / 2, lineLen = 0, lineMode = "idle", hooked = [], netActive = false, shakeT = 0;
    let fishes = [], bubbles = [], splashes = [], waterDrops = [], sparkles = [], popups = [], keys = {};
    let alive = true, rafId = 0, lastTs = 0, waveT = 0;
    const soundOn = () => !helpers.soundOn || helpers.soundOn();

    const seaweeds = Array.from({ length: 11 }, (_, i) => ({
      x: 32 + i * 70 + (i % 3) * 7, h: 42 + (i % 4) * 18, phase: i * 0.9, col: i % 2 ? "#10B981" : "#14B8A6"
    }));

    function spawnFish(initial) {
      const df = DIFFS[diffIdx];
      const roll = Math.random();
      let sp;
      if (roll < df.bootRatio) sp = SPECIES[12];
      else if (roll < df.bootRatio + 0.08 && !fishes.some((f) => f.chest)) sp = SPECIES[10];
      else if (roll < df.bootRatio + 0.14 && !fishes.some((f) => f.timeBonus)) sp = SPECIES[11];
      else if (roll < df.bootRatio + 0.21) sp = SPECIES[Math.random() < 0.5 ? 8 : 9];
      else sp = SPECIES[Math.floor(Math.random() * 8)];

      const dir = Math.random() < 0.5 ? 1 : -1;
      const x = sp.chest ? (90 + Math.random() * (W - 180)) : (initial ? 50 + Math.random() * (W - 100) : (dir > 0 ? -52 : W + 52));
      const y = sp.minY + Math.random() * (sp.maxY - sp.minY);
      fishes.push({ ...sp, x, y, dir, vx: sp.spd * df.fishSpd * (0.85 + Math.random() * 0.35) * dir, wag: Math.random() * 6.28 });
    }

    function resetGame() {
      score = 0; caughtCount = 0; combo = 0; netCharges = 2; timeLeft = DIFFS[diffIdx].time; state = "play";
      boatX = W / 2; boatTargetX = W / 2; lineLen = 0; lineMode = "idle"; hooked = []; netActive = false; shakeT = 0;
      fishes = []; popups = []; bubbles = []; splashes = []; waterDrops = []; sparkles = [];
      for (let i = 0; i < 15; i++) spawnFish(true);
      for (let i = 0; i < 24; i++) bubbles.push({ x: Math.random() * W, y: 148 + Math.random() * 340, r: 2 + Math.random() * 4.5, vy: 22 + Math.random() * 26 });
    }

    function castHook(useNet) {
      if (state === "over") { resetGame(); renderShell(); return; }
      if (lineMode !== "idle") return;
      if (useNet) {
        if (netCharges <= 0) { tone(soundOn(), 220, 160, 0.12, "triangle", 0.1); return; }
        netCharges--;
        netActive = true;
      } else {
        netActive = false;
      }
      lineMode = "down"; lineLen = 18;
      const sx = boatX + 48;
      splashes.push({ x: sx, y: 132, r: 10, col: netActive ? "#FDE047" : "#FFFFFF", life: 0.48 });
      for (let d = 0; d < (netActive ? 14 : 9); d++) {
        waterDrops.push({ x: sx, y: 130, vx: (Math.random() - 0.5) * 130, vy: -90 - Math.random() * 90, r: 2.5 + Math.random() * 2.5, col: netActive ? "#FEF08A" : "#E0F2FE", life: 0.55 });
      }
      if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxSplash) window.KIDPLUS_ARCADE_AUDIO.sfxSplash(soundOn());
      else tone(soundOn(), netActive ? 680 : 520, 260, 0.14, "sine", 0.14);
      syncHud();
    }

    function syncHud() {
      const el = (s) => container.querySelector(s);
      if (el("#fi-score")) el("#fi-score").textContent = score;
      if (el("#fi-cnt")) el("#fi-cnt").textContent = caughtCount;
      if (el("#fi-combo")) el("#fi-combo").textContent = combo >= 2 ? `🔥 Combo x${combo >= 4 ? 3 : 2}` : "🎣 Sẵn sàng";
      if (el("#fi-time")) el("#fi-time").textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      if (el("#fi-best")) el("#fi-best").textContent = best;
      if (el("#fi-net")) el("#fi-net").textContent = netCharges;
    }

    function update(dt) {
      waveT += dt;
      if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
      bubbles.forEach((b) => { b.y -= b.vy * dt; if (b.y < 132) { b.y = H - 14; b.x = Math.random() * W; } });
      for (let i = splashes.length - 1; i >= 0; i--) { splashes[i].r += 72 * dt; splashes[i].life -= dt; if (splashes[i].life <= 0) splashes.splice(i, 1); }
      for (let i = waterDrops.length - 1; i >= 0; i--) {
        const wd = waterDrops[i]; wd.x += wd.vx * dt; wd.y += wd.vy * dt; wd.vy += 340 * dt; wd.life -= dt;
        if (wd.life <= 0) waterDrops.splice(i, 1);
      }
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i]; sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 200 * dt; sp.life -= dt;
        if (sp.life <= 0) sparkles.splice(i, 1);
      }
      if (state !== "play") return;

      timeLeft -= dt;
      if (timeLeft <= 0) {
        timeLeft = 0; state = "over";
        if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(soundOn());
        else chord(soundOn(), [523, 659, 784, 1046]);
        syncHud(); return;
      }

      if (lineMode === "idle") {
        if (keys.ArrowLeft || keys.KeyA) boatTargetX -= 340 * dt;
        if (keys.ArrowRight || keys.KeyD) boatTargetX += 340 * dt;
        boatTargetX = Math.max(76, Math.min(W - 86, boatTargetX));
        boatX += (boatTargetX - boatX) * Math.min(1, dt * 10);
      }

      fishes.forEach((f) => { f.wag += dt * (6.5 + Math.abs(f.vx) * 0.02); f.x += f.vx * dt; });
      fishes = fishes.filter((f) => f.chest || (f.x > -84 && f.x < W + 84));
      while (fishes.length < 16) spawnFish(false);

      const rodX = boatX + 48, by = 104 + Math.sin(waveT * 2.5) * 4;
      const rodY = by - 22;
      const hookY = rodY + Math.max(26, lineLen + 20);
      if (lineMode === "down") {
        lineLen += (netActive ? 390 : 365) * dt;
        if (hookY >= H - 22) lineMode = "up";
        else {
          const catchRad = netActive ? 58 : 14;
          for (let i = fishes.length - 1; i >= 0; i--) {
            const f = fishes[i];
            if (netActive && f.boot) continue; // Lưới thần không vớt ủng cũ!
            if (Math.hypot(rodX - f.x, hookY - f.y) <= f.r + catchRad) {
              hooked.push(f);
              fishes.splice(i, 1);
              splashes.push({ x: f.x, y: f.y, r: 8, col: f.rare || f.chest ? "#FDE047" : "#67E8F9", life: 0.36 });
              for (let k = 0; k < 10; k++) {
                const a = Math.random() * Math.PI * 2;
                sparkles.push({ x: f.x, y: f.y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, r: 3.2, col: f.rare || f.chest ? "#FEF08A" : "#BAE6FD", life: 0.45 });
              }
              tone(soundOn(), f.boot ? 180 : 660, f.boot ? 120 : 1020, 0.13, "triangle", 0.16);
              if (!netActive || hooked.length >= 4) { lineMode = "up"; break; }
            }
          }
        }
      } else if (lineMode === "up") {
        const hasHeavy = hooked.some((h) => h.heavy || h.chest);
        lineLen -= (hooked.length ? (hasHeavy ? 255 : 355) : 470) * dt;
        if (lineLen <= 0) {
          lineLen = 0; lineMode = "idle";
          splashes.push({ x: rodX, y: 132, r: 12, col: "#FFFFFF", life: 0.48 });
          for (let d = 0; d < (hooked.length ? 18 : 6); d++) {
            waterDrops.push({ x: rodX, y: 130, vx: (Math.random() - 0.5) * 165, vy: -115 - Math.random() * 125, r: 2.8 + Math.random() * 2.6, col: "#E0F2FE", life: 0.6 });
          }
          if (hooked.length && window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxSplash) window.KIDPLUS_ARCADE_AUDIO.sfxSplash(soundOn());
          if (hooked.length) {
            let totalPts = 0;
            let gotRare = false;
            hooked.forEach((h, idx) => {
              if (h.boot) {
                combo = 0; score = Math.max(0, score + h.pts);
                popups.push({ x: rodX, y: 90 - idx * 24, txt: "🥾 Ủng cũ! -20", col: "#FDA4AF", life: 1.0 });
              } else {
                combo += 1; caughtCount += 1;
                if (caughtCount % 5 === 0) { netCharges = Math.min(5, netCharges + 1); popups.push({ x: boatX, y: 54, txt: "⚡ +1 LƯỚI THẦN!", col: "#67E8F9", life: 1.4 }); }
                if (h.timeBonus) { timeLeft += h.timeBonus; popups.push({ x: rodX + 26, y: 66, txt: `⏱️ +${h.timeBonus} GIÂY!`, col: "#34D399", life: 1.4 }); }
                const mult = combo >= 4 ? 3 : (combo >= 2 ? 2 : 1);
                const pts = h.pts * mult;
                totalPts += pts;
                if (h.rare || h.chest || h.heavy) gotRare = true;
                popups.push({ x: rodX, y: 88 - idx * 24, txt: `${h.chest || h.rare ? "👑" : "🐟"} ${h.name} +${pts}${mult > 1 ? ` x${mult}!` : ""}`, col: h.rare || h.chest ? "#FDE047" : "#FEF9C3", life: 1.35 });
              }
            });
            if (totalPts > 0) {
              score += totalPts; if (score > best) { best = score; saveBest(best); }
              if (gotRare || hooked.length >= 2) shakeT = 0.24;
              for (let s = 0; s < (gotRare ? 26 : 14); s++) {
                const a = Math.random() * Math.PI * 2, sp = 75 + Math.random() * 170;
                sparkles.push({ x: rodX, y: 92, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 45, r: 3.2 + Math.random() * 3, col: s % 2 ? "#FDE047" : "#67E8F9", life: 0.68 });
              }
              chord(soundOn(), gotRare ? [523, 659, 784, 1046, 1318] : [587, 880]);
            }
            hooked = []; netActive = false; syncHud();
          } else {
            netActive = false;
          }
        }
      }
      for (let i = popups.length - 1; i >= 0; i--) { popups[i].y -= 40 * dt; popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    }

    // Vẽ 13 loài sinh vật & báu vật dưới biển 3D hoạt hình (đuôi vẫy, vây rung, mắt long lanh!)
    function drawCritter3D(ctx, f, x, y) {
      ctx.save();
      ctx.translate(x, y + Math.sin(f.wag * 0.6) * (f.chest ? 1 : 3.2));
      const r = f.r;
      if (f.rare || f.chest || f.timeBonus) {
        const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.9);
        aura.addColorStop(0, f.timeBonus ? "rgba(56,189,248,0.62)" : "rgba(253,224,71,0.62)");
        aura.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2); ctx.fill();
      }
      if (f.shape === "chest") {
        const cg = ctx.createLinearGradient(-22, -16, 22, 18);
        cg.addColorStop(0, "#D97706"); cg.addColorStop(1, "#451A03");
        ctx.fillStyle = cg; ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(-22, -14, 44, 30, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FDE047"; ctx.fillRect(-22, -3, 44, 5);
        ctx.fillStyle = "#F59E0B"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(-5, -5, 10, 12, 3); ctx.fill(); ctx.stroke();
        ctx.restore(); return;
      }
      if (f.shape === "clock") {
        ctx.fillStyle = "#E0F2FE"; ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -10); ctx.moveTo(0, 0); ctx.lineTo(8, 4); ctx.stroke();
        ctx.fillStyle = "#16A34A"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("+12s", 0, 26);
        ctx.restore(); return;
      }
      if (f.shape === "boot") {
        ctx.fillStyle = "#78350F"; ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-10, -16, 16, 22, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-10, 0, 26, 12, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#A8A29E"; ctx.fillRect(-10, -15, 16, 4);
        ctx.restore(); return;
      }

      if (f.dir < 0) ctx.scale(-1, 1);
      const tailSwing = Math.sin(f.wag) * (r * 0.34);
      const bg = ctx.createRadialGradient(r * 0.2, -r * 0.3, 2, 0, 0, r * 1.4);
      bg.addColorStop(0, "#FFFFFF"); bg.addColorStop(0.24, f.body); bg.addColorStop(1, f.dark);
      ctx.shadowColor = "rgba(2, 6, 23, 0.38)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;

      if (f.shape === "turtle") {
        ctx.fillStyle = f.fin; ctx.strokeStyle = f.dark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(r * 0.25, r * 0.5, r * 0.48, r * 0.2, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = f.body; ctx.beginPath(); ctx.ellipse(r * 0.9, 0, r * 0.36, r * 0.26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(-r * 0.05, 0, r * 0.9, r * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (f.shape === "squid") {
        ctx.strokeStyle = f.fin; ctx.lineWidth = 3.5; ctx.lineCap = "round";
        for (let t = -2; t <= 2; t++) {
          ctx.beginPath(); ctx.moveTo(-r * 0.4, t * 4); ctx.quadraticCurveTo(-r * 1.0, t * 5 + tailSwing * 0.7, -r * 1.45, t * 4 - tailSwing * 0.5); ctx.stroke();
        }
        ctx.fillStyle = bg; ctx.strokeStyle = f.dark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(r * 1.2, 0); ctx.quadraticCurveTo(r * 0.3, -r * 0.7, -r * 0.6, -r * 0.45);
        ctx.lineTo(-r * 0.6, r * 0.45); ctx.quadraticCurveTo(r * 0.3, r * 0.7, r * 1.2, 0); ctx.fill(); ctx.stroke();
      } else {
        const tailW = f.shape === "dragon" ? r * 0.95 : r * 0.68;
        ctx.fillStyle = f.fin; ctx.strokeStyle = f.dark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-r * 0.8, 0);
        ctx.quadraticCurveTo(-r * 1.25, -tailW + tailSwing, -r * 1.5, -tailW + tailSwing);
        ctx.quadraticCurveTo(-r * 1.15, tailSwing * 0.35, -r * 1.5, tailW + tailSwing);
        ctx.quadraticCurveTo(-r * 1.25, tailW + tailSwing, -r * 0.8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Vây lưng
        ctx.fillStyle = f.fin;
        ctx.beginPath();
        if (f.shape === "shark") { ctx.moveTo(-r * 0.2, -r * 0.5); ctx.quadraticCurveTo(r * 0.08, -r * 1.32, -r * 0.45, -r * 1.18); ctx.lineTo(-r * 0.55, -r * 0.48); }
        else { ctx.moveTo(r * 0.32, -r * 0.52); ctx.quadraticCurveTo(-r * 0.05, -r * 1.08, -r * 0.55, -r * 0.52); }
        ctx.closePath(); ctx.fill(); ctx.stroke();

        if (f.shape === "sword") {
          ctx.fillStyle = "#E0F2FE"; ctx.strokeStyle = "#1E3A8A"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(r * 0.92, -3); ctx.lineTo(r * 1.9, 0); ctx.lineTo(r * 0.92, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        const rx = f.shape === "shark" || f.shape === "sword" ? r * 1.25 : r * 1.06;
        const ry = f.shape === "puffer" || f.shape === "angel" ? r * 0.84 : r * 0.66;
        ctx.fillStyle = bg; ctx.strokeStyle = f.dark; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx - 1, ry - 1, 0, 0, Math.PI * 2); ctx.clip();
        if (f.shape === "shark") {
          ctx.fillStyle = f.stripe; ctx.beginPath(); ctx.ellipse(r * 0.1, ry * 0.68, rx * 0.9, ry * 0.55, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = f.stripe; ctx.globalAlpha = 0.85;
          ctx.fillRect(r * 0.2, -ry, r * 0.22, ry * 2); ctx.fillRect(-r * 0.32, -ry, r * 0.22, ry * 2);
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = "rgba(255,255,255,0.34)";
        ctx.beginPath(); ctx.ellipse(r * 0.1, -ry * 0.45, rx * 0.6, ry * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      const ex = f.shape === "turtle" ? r * 0.94 : r * 0.54;
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(ex, -r * 0.16, Math.max(3.6, r * 0.2), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(ex + 1.5, -r * 0.16, Math.max(1.8, r * 0.1), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function render(ctx) {
      ctx.save();
      if (shakeT > 0) ctx.translate((Math.random() - 0.5) * 12 * shakeT * 3, (Math.random() - 0.5) * 12 * shakeT * 3);

      const bgPick = sceneIdx === 2 && imgOk(bgCoral) ? bgOcean : bgOcean;
      if (imgOk(bgPick)) {
        ctx.drawImage(bgPick, 0, 0, W, H);
        if (sceneIdx === 1) { ctx.fillStyle = "rgba(234, 88, 12, 0.26)"; ctx.fillRect(0, 0, W, 138); ctx.fillStyle = "rgba(15, 23, 42, 0.16)"; ctx.fillRect(0, 138, W, H - 138); }
        else if (sceneIdx === 2) { ctx.fillStyle = "rgba(15, 23, 42, 0.54)"; ctx.fillRect(0, 0, W, H); }
      } else {
        const fSc = FI_SCENES[sceneIdx] || FI_SCENES[0];
        const sky = ctx.createLinearGradient(0, 0, 0, 134); sky.addColorStop(0, fSc.sky0); sky.addColorStop(1, fSc.sky1);
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 134);
        const sea = ctx.createLinearGradient(0, 130, 0, H); sea.addColorStop(0, fSc.sea0); sea.addColorStop(1, fSc.sea2);
        ctx.fillStyle = sea; ctx.fillRect(0, 130, W, H - 130);
      }

      // Sao đêm lấp lánh (Biển Đêm) hoặc Hải âu chao lượn (Ban ngày)
      if (sceneIdx === 2) {
        for (let s = 0; s < 22; s++) {
          ctx.fillStyle = `rgba(254,240,138,${0.4 + Math.sin(waveT * 3 + s) * 0.45})`;
          ctx.beginPath(); ctx.arc((s * 73) % W, 16 + (s * 29) % 86, 1.7 + (s % 2), 0, Math.PI * 2); ctx.fill();
        }
      } else {
        ctx.strokeStyle = "rgba(255,255,255,0.92)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
        for (let g = 0; g < 3; g++) {
          const gx = ((waveT * (32 + g * 9) + g * 230) % (W + 80)) - 40;
          const gy = 28 + g * 18 + Math.sin(waveT * 4 + g) * 5;
          const wing = Math.sin(waveT * 7 + g * 2) * 5;
          ctx.beginPath(); ctx.moveTo(gx - 10, gy + wing); ctx.quadraticCurveTo(gx - 4, gy - 5, gx, gy); ctx.quadraticCurveTo(gx + 4, gy - 5, gx + 10, gy + wing); ctx.stroke();
        }
      }

      // Tia sáng mặt trời volumetric xuyên đáy biển
      if (sceneIdx !== 2) {
        ctx.save(); ctx.globalCompositeOperation = "screen";
        for (let ray = 0; ray < 5; ray++) {
          const rx = 85 + ray * 165 + Math.sin(waveT * 0.9 + ray) * 26;
          const rg = ctx.createLinearGradient(rx, 132, rx + 50, H);
          rg.addColorStop(0, "rgba(224, 242, 254, 0.24)"); rg.addColorStop(1, "rgba(224, 242, 254, 0)");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.moveTo(rx - 20, 132); ctx.lineTo(rx + 26, 132); ctx.lineTo(rx + 86, H); ctx.lineTo(rx - 30, H); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      // Rong biển uốn lượn đáy biển + bong bóng nổi
      seaweeds.forEach((sw) => {
        ctx.save(); ctx.strokeStyle = sw.col; ctx.lineWidth = 6.5; ctx.lineCap = "round"; ctx.globalAlpha = 0.68;
        const sway = Math.sin(waveT * 2.2 + sw.phase) * 12;
        ctx.beginPath(); ctx.moveTo(sw.x, H); ctx.quadraticCurveTo(sw.x + sway, H - sw.h * 0.55, sw.x - sway * 0.6, H - sw.h); ctx.stroke();
        ctx.restore();
      });
      ctx.strokeStyle = "rgba(255,255,255,0.48)"; ctx.lineWidth = 1.6;
      bubbles.forEach((b) => { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke(); });

      // Tia sonar ngắm thẳng từ mũi cần câu + Khóa mục tiêu vàng khi cá bơi ngang dưới lưỡi câu!
      const by = 104 + Math.sin(waveT * 2.5) * 4;
      const rodX = boatX + 48;
      let lockedFish = null;
      if (lineMode === "idle" && state === "play") {
        let bestY = 9999;
        fishes.forEach((f) => {
          if (!f.boot && Math.abs(f.x - rodX) <= f.r + 14 && f.y < bestY) { bestY = f.y; lockedFish = f; }
        });
        ctx.save();
        ctx.strokeStyle = lockedFish ? "rgba(253, 224, 71, 0.78)" : "rgba(224, 242, 254, 0.34)";
        ctx.lineWidth = lockedFish ? 2.6 : 1.8;
        ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(rodX, 134); ctx.lineTo(rodX, lockedFish ? lockedFish.y : H - 22); ctx.stroke();
        ctx.restore();
      }

      // Vẽ đàn cá 3D & kho báu dưới biển
      fishes.forEach((f) => {
        drawCritter3D(ctx, f, f.x, f.y);
        if (f === lockedFish) {
          ctx.save(); ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r + 10 + Math.sin(waveT * 10) * 2.5, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }
      });

      // V16.3: Thuyền Câu 3D + Bé Thủy Thủ Mũ Rơm Hoạt Hình + Cần Câu Cong Mềm Khi Kéo Cá Lớn!
      const bt = BOATS[boatIdx] || BOATS[0];
      const boatTilt = Math.sin(waveT * 2.5) * 0.045 + (hooked.length ? 0.08 : 0);
      ctx.save();
      ctx.translate(boatX, by);
      ctx.rotate(boatTilt);
      // Cờ nhỏ đuôi tàu (nhất là Tàu Kho Báu!)
      ctx.strokeStyle = "#78350F"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-48, 2); ctx.lineTo(-48, -38); ctx.stroke();
      ctx.fillStyle = bt.key === "pirate" ? "#1E293B" : "#EF4444";
      ctx.beginPath(); ctx.moveTo(-48, -38); ctx.lineTo(-24, -30 + Math.sin(waveT * 7) * 3); ctx.lineTo(-48, -22); ctx.closePath(); ctx.fill();
      // Bé Thủy Thủ 3D ngồi trên thuyền (áo sọc thủy thủ, mũ rơm/thuyền trưởng, mắt cười tươi!)
      ctx.save(); ctx.translate(-6, -10);
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-14, -4, 28, 24, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0284C7"; ctx.fillRect(-13, 2, 26, 4); ctx.fillRect(-13, 10, 26, 4);
      const fg = ctx.createRadialGradient(-2, -18, 2, 0, -14, 14);
      fg.addColorStop(0, "#FFEDD5"); fg.addColorStop(1, "#FB923C");
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, -14, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(3, -15, 2, 0, Math.PI * 2); ctx.arc(9, -15, 2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#9A3412"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(6, -11, 3.5, 0.1, Math.PI - 0.1); ctx.stroke();
      // Mũ rộng vành 3D
      ctx.fillStyle = bt.hat; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -21, 13.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -21, 20, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EF4444"; ctx.fillRect(-12, -24, 24, 3.5);
      ctx.restore();
      // Thân thuyền 3D bóng đẹp có đường viền & đèn lồng mũi tàu khi chơi Biển Đêm
      const hg = ctx.createLinearGradient(0, -2, 0, 34);
      hg.addColorStop(0, bt.hull0); hg.addColorStop(1, bt.hull1);
      ctx.fillStyle = hg; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-58, 2); ctx.lineTo(56, 2); ctx.quadraticCurveTo(50, 32, 24, 34);
      ctx.lineTo(-34, 34); ctx.quadraticCurveTo(-54, 32, -58, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = bt.trim; ctx.fillRect(-52, 8, 102, 5);
      if (sceneIdx === 2) {
        const lg = ctx.createRadialGradient(44, -6, 2, 44, -6, 36);
        lg.addColorStop(0, "rgba(254,240,138,0.85)"); lg.addColorStop(1, "rgba(254,240,138,0)");
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(44, -6, 36, 0, Math.PI * 2); ctx.fill();
      }
      // Cần câu cong thật theo trọng lượng cá đang kéo!
      const bend = hooked.length ? 16 : 0;
      ctx.strokeStyle = "#D97706"; ctx.lineWidth = 4.4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(8, -12); ctx.quadraticCurveTo(34, -44 + bend * 0.5, 48, -22 + bend); ctx.stroke();
      ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(16, -18, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();

      const rodY = by - 22 + (hooked.length ? 16 : 0);
      const hookY = rodY + Math.max(26, lineLen + 20);
      ctx.strokeStyle = netActive ? "#FEF08A" : "rgba(255,255,255,0.95)"; ctx.lineWidth = netActive ? 3 : 2.2;
      ctx.beginPath(); ctx.moveTo(rodX, rodY); ctx.lineTo(rodX, hookY); ctx.stroke();

      // Phao đỏ trắng nổi trên mặt biển
      if (lineMode !== "idle") {
        ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(rodX, 130, 6.5, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(rodX, 130, 6.5, 0, Math.PI); ctx.fill();
      }

      // Lưới Thần phát sáng hoặc Móc câu vàng + Cá đang kéo lên!
      if (netActive && lineMode !== "idle") {
        ctx.save(); ctx.translate(rodX, hookY);
        ctx.fillStyle = "rgba(103, 232, 249, 0.25)"; ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(254, 240, 138, 0.65)"; ctx.lineWidth = 1.5;
        for (let m = -24; m <= 24; m += 16) {
          ctx.beginPath(); ctx.moveTo(m, -34); ctx.lineTo(m, 34); ctx.moveTo(-34, m); ctx.lineTo(34, m); ctx.stroke();
        }
        ctx.restore();
      }
      hooked.forEach((hf, idx) => drawCritter3D(ctx, hf, rodX + (idx - (hooked.length - 1) / 2) * 18, hookY + 10));
      if (!netActive) {
        ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(rodX + 4, hookY + 4, 6.5, 0, Math.PI); ctx.stroke();
      }

      // Vòng sóng nước, tia nước bắn & hạt sao vàng lấp lánh!
      splashes.forEach((sp) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, sp.life * 2);
        ctx.strokeStyle = sp.col || "#FFFFFF"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.ellipse(sp.x, sp.y, sp.r, sp.r * 0.38, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });
      waterDrops.forEach((wd) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, wd.life * 1.8);
        ctx.fillStyle = wd.col || "#E0F2FE"; ctx.beginPath(); ctx.arc(wd.x, wd.y, wd.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });
      sparkles.forEach((sp) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, sp.life * 1.6);
        ctx.fillStyle = sp.col; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });

      // Bọt sóng mặt biển lấp lánh
      ctx.fillStyle = "rgba(224,242,254,0.48)";
      for (let x = -48; x < W + 48; x += 54) {
        ctx.beginPath(); ctx.ellipse(x + ((waveT * 28) % 54), 132, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
      }

      popups.forEach((p) => {
        ctx.globalAlpha = Math.min(1, p.life * 1.4);
        ctx.font = "900 20px sans-serif"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(p.txt, p.x, p.y);
        ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      if (state === "over") {
        ctx.fillStyle = "rgba(12,74,110,0.82)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.font = "900 34px sans-serif";
        ctx.fillText("🎉 KẾT THÚC CHUYẾN CÂU CÁ!", W / 2, H / 2 - 36);
        ctx.fillStyle = "#FDE047"; ctx.font = "900 22px sans-serif";
        ctx.fillText(`Bé câu được ${caughtCount} con · Tổng ${score} điểm ⭐`, W / 2, H / 2 + 8);
        ctx.fillStyle = "#BAE6FD"; ctx.font = "800 16px sans-serif";
        ctx.fillText("Chạm màn hình để ra khơi chuyến mới nha!", W / 2, H / 2 + 46);
      }
      ctx.restore();
    }

    let canvas = null, ctx = null;
    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;
      update(dt);
      if (ctx) render(ctx);
      if (state === "play" && Math.floor(ts / 300) !== Math.floor((ts - dt * 1000) / 300)) syncHud();
      rafId = requestAnimationFrame(loop);
    }

    function renderShell() {
      const boatOpts = BOATS.map((b, i) => `<option value="${i}"${i === boatIdx ? " selected" : ""}>${b.label}</option>`).join("");
      container.innerHTML = `<div class="k34-shell ap-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <select class="pr-select" id="fi-boat-sel" title="Chọn 3 mẫu thuyền 3D">${boatOpts}</select>
            ${DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-fi="diff" data-i="${i}">${d.label}</button>`).join("")}
            ${FI_SCENES.map((s, i) => `<button class="k34-btn${sceneIdx === i ? " is-primary" : ""}" data-fi="scene" data-i="${i}">${s.label}</button>`).join("")}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn aa-bgm-btn${SH.isGameBgmOn() ? " is-on" : ""}" data-fi="bgm">${SH.isGameBgmOn() ? "🔊 Nhạc" : "🔇 Tắt"}</button>
            <button class="k34-btn" data-fi="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-stage v9-frame-ocean">
          <div class="v9-hud-ribbon is-ocean">
            <span class="v9-pill">⭐ Điểm: <b id="fi-score">${score}</b></span>
            <span class="v9-pill">🐟 Đã câu: <b id="fi-cnt">${caughtCount}</b> con</span>
            <span class="v9-pill is-hot" id="fi-combo">🎣 Sẵn sàng</span>
            <span class="v9-pill">⏱️ <b id="fi-time">${Math.ceil(timeLeft)}s</b></span>
            <span class="v9-pill">🏆 <b id="fi-best">${best}</b></span>
          </div>
          <canvas id="fi-cv" width="${W}" height="${H}" class="v9-canvas"></canvas>
          <div class="v9-ctrl-bar">
            <button class="k34-btn v9-nav-btn" data-fi="left">◀ Lái Trái</button>
            <button class="k34-btn is-primary v9-big-cta" data-fi="cast">🎣 THẢ CÂU NGAY!</button>
            <button class="k34-btn v9-str-btn" data-fi="net">⚡ LƯỚI THẦN (<b id="fi-net">${netCharges}</b>)</button>
            <button class="k34-btn v9-nav-btn" data-fi="right">Lái Phải ▶</button>
          </div>
        </div>
      </div>`;
      canvas = container.querySelector("#fi-cv");
      ctx = canvas.getContext("2d");
      const bSel = container.querySelector("#fi-boat-sel");
      if (bSel) bSel.onchange = () => { boatIdx = Number(bSel.value) || 0; };
      canvas.onpointermove = (e) => { const r = canvas.getBoundingClientRect(); boatTargetX = ((e.clientX - r.left) / r.width) * W - 48; };
      canvas.onpointerdown = (e) => { e.preventDefault(); const r = canvas.getBoundingClientRect(); boatTargetX = ((e.clientX - r.left) / r.width) * W - 48; castHook(false); };
      syncHud();
    }

    container.onclick = (ev) => {
      const b = ev.target.closest("[data-fi]");
      if (!b) return;
      const a = b.dataset.fi;
      if (a === "diff") { diffIdx = Number(b.dataset.i) || 0; resetGame(); renderShell(); }
      else if (a === "scene") { sceneIdx = Number(b.dataset.i) || 0; renderShell(); }
      else if (a === "cast") castHook(false);
      else if (a === "net") castHook(true);
      else if (a === "left") boatTargetX = Math.max(76, boatTargetX - 78);
      else if (a === "right") boatTargetX = Math.min(W - 86, boatTargetX + 78);
      else if (a === "reset") { resetGame(); renderShell(); }
      else if (a === "bgm") {
        SH.toggleGameBgm(helpers);
        if (SH.isGameBgmOn()) startThemeBgm("ocean_tropical", helpers); else stopThemeBgm();
        renderShell();
      }
    };
    const onKD = (e) => {
      keys[e.code] = true;
      if (e.code === "Space" || e.code === "ArrowDown") { e.preventDefault(); castHook(false); }
      else if (e.code === "KeyE" || e.code === "ArrowUp") { e.preventDefault(); castHook(true); }
    };
    const onKU = (e) => { keys[e.code] = false; };
    window.addEventListener("keydown", onKD); window.addEventListener("keyup", onKU);
    SH.setCleanup(() => { alive = false; cancelAnimationFrame(rafId); window.removeEventListener("keydown", onKD); window.removeEventListener("keyup", onKU); stopThemeBgm(); container.onclick = null; });
    startThemeBgm("ocean_tropical", helpers);
    resetGame();
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  /* =====================================================================
     3. 🍉 CHÉM HOA QUẢ SIÊU TỐC — TRÁI CÂY THẬT & RUỘT CẮT THẬT (Fruits + Fruits/inside)
     ===================================================================== */
  function mountFruitNinja(container, helpers) {
    const W = 760, H = 500;
    const { assetUrl } = helpers;
    const BEST_KEY = "kidplus-fruit-ninja-best-v1";
    const loadBest = () => { try { return Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch { return 0; } };
    const saveBest = (v) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch {} };

    const FW = (n) => loadArt(assetUrl, `/content/flashcards/tu-lieu/images/topics/Fruits/${n}.svg`);
    const FI = (n) => loadArt(assetUrl, `/content/flashcards/tu-lieu/images/topics/Fruits/inside/${n}.svg`);
    const bgDojo = loadArt(assetUrl, "/app/ui/scenes/bg_fruit_dojo_v12.jpg");
    const bgBeach = loadArt(assetUrl, "/app/ui/scenes/bg_ocean_fishing_v12.jpg");

    const DIFFS = [
      { label: "🐢 Dễ · 5 tim", hp: 5, spawnInt: 1.35, bombRate: 0.08, grav: 440 },
      { label: "🌟 Vừa · 3 tim", hp: 3, spawnInt: 1.05, bombRate: 0.14, grav: 520 },
      { label: "🔥 Khó · Cao thủ", hp: 3, spawnInt: 0.82, bombRate: 0.2, grav: 580 }
    ];

    const FRUITS = [
      { name: "Dưa hấu",    img: FW("watermelon"),   cut: FI("watermelon"),   juice: "#EF4444", size: 84, r: 36, pts: 15 },
      { name: "Cam tươi",   img: FW("orange"),       cut: FI("orange"),       juice: "#FB923C", size: 70, r: 30, pts: 12 },
      { name: "Dứa vàng",   img: FW("pineapple"),    cut: FI("pineapple"),    juice: "#FACC15", size: 80, r: 34, pts: 16 },
      { name: "Dâu tây",    img: FW("strawberry"),   cut: FI("strawberry"),   juice: "#F43F5E", size: 64, r: 28, pts: 15 },
      { name: "Thanh long", img: FW("dragon fruit"), cut: FI("dragon fruit"), juice: "#EC4899", size: 74, r: 32, pts: 18 },
      { name: "Kiwi xanh",  img: FW("kiwi"),         cut: FI("kiwi"),         juice: "#84CC16", size: 66, r: 28, pts: 14 },
      { name: "Xoài chín",  img: FW("mango"),        cut: FI("mango"),        juice: "#F59E0B", size: 72, r: 30, pts: 15 },
      { name: "Táo đỏ",     img: FW("apple"),        cut: FI("apple"),        juice: "#DC2626", size: 68, r: 29, pts: 14 },
      { name: "Chuối Băng", img: FW("banana"),       cut: FI("banana"),       juice: "#38BDF8", size: 74, r: 31, pts: 25, freeze: true }
    ];

    const FN_SCENES = [
      { label: "🏮 Võ Đường Gỗ", c0: "#92400E", c1: "#78350F", c2: "#451A03" },
      { label: "🌸 Vườn Anh Đào", c0: "#BE185D", c1: "#9D174D", c2: "#500724" },
      { label: "🌴 Bãi Biển Xanh", c0: "#0284C7", c1: "#0369A1", c2: "#0C4A6E" }
    ];
    let diffIdx = 0, sceneIdx = 0, best = loadBest(), score = 0, hp = 5, state = "play", freezeT = 0, frenzyT = 0, nextFrenzy = 150, spawnT = 0.5, shakeT = 0, hitStop = 0;
    let objs = [], halves = [], splashes = [], drops = [], popups = [], trail = [], cutFlashes = [];
    let slicing = false, comboSlice = 0, comboTimer = 0, bestCombo = 0, alive = true, rafId = 0, lastTs = 0;
    const soundOn = () => !helpers.soundOn || helpers.soundOn();

    function resetGame() {
      score = 0; hp = DIFFS[diffIdx].hp; state = "play"; freezeT = 0; frenzyT = 0; nextFrenzy = 150; spawnT = 0.4;
      objs = []; halves = []; splashes = []; drops = []; popups = []; trail = [];
      comboSlice = 0; comboTimer = 0;
    }
    function spawnWave() {
      const df = DIFFS[diffIdx];
      const count = frenzyT > 0 ? 4 : (2 + Math.floor(Math.random() * 3));
      for (let i = 0; i < count; i++) {
        const isBomb = frenzyT > 0 ? false : (Math.random() < df.bombRate);
        const x = 95 + Math.random() * (W - 190);
        const vx = (W / 2 - x) * (0.35 + Math.random() * 0.45) + (Math.random() - 0.5) * 88;
        const vy = -(545 + Math.random() * 145);
        if (isBomb) objs.push({ bomb: true, x, y: H + 34, vx, vy, r: 30, rot: 0, vr: (Math.random() - 0.5) * 4.5 });
        else if (Math.random() < 0.065) {
          // V15: Khế Vàng Huyền Thoại (+60 & kích hoạt Siêu Bão Hoa Quả!)
          objs.push({ name: "Khế Vàng", starfruit: true, juice: "#FACC15", size: 78, r: 33, pts: 60, x, y: H + 34, vx, vy: vy * 1.04, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 5.2 });
        } else {
          const f = FRUITS[Math.random() < 0.09 ? 8 : Math.floor(Math.random() * 8)];
          objs.push({ ...f, x, y: H + 34, vx, vy, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 4.5 });
        }
      }
    }
    function syncHud() {
      const el = (s) => container.querySelector(s);
      if (el("#fn-score")) el("#fn-score").textContent = score;
      if (el("#fn-hp")) el("#fn-hp").textContent = "❤️".repeat(Math.max(0, hp));
      if (el("#fn-combo")) el("#fn-combo").textContent = comboSlice >= 2 ? `🔥 Combo x${comboSlice}` : (bestCombo >= 3 ? `⚔️ Max x${bestCombo}` : "⚔️ Sẵn sàng");
      if (el("#fn-best")) el("#fn-best").textContent = best;
    }

    function sliceAt(x, y) {
      if (state !== "play") return;
      trail.push({ x, y, life: 0.22 });
      if (trail.length > 22) trail.shift();
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i];
        if (Math.hypot(x - o.x, y - o.y) <= o.r + 18) {
          objs.splice(i, 1);
          if (o.bomb) {
            hp -= 1; shakeT = 0.35; noiseBurst(soundOn(), 0.34, 310, 0.34);
            for (let k = 0; k < 28; k++) {
              const a = Math.random() * Math.PI * 2;
              drops.push({ x: o.x, y: o.y, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, r: 6, col: k % 2 ? "#EF4444" : "#FDE047", life: 0.65 });
            }
            popups.push({ x: o.x, y: o.y, txt: "💣 ÔI BOM! -1 ❤️", col: "#FCA5A5", life: 1.1 });
            if (hp <= 0) state = "over";
            syncHud();
          } else {
            comboSlice += 1; comboTimer = 0.3;
            if (comboSlice > bestCombo) bestCombo = comboSlice;
            const isCrit = !o.freeze && !o.starfruit && Math.random() < 0.16;
            if (o.starfruit) {
              hitStop = 0.055; shakeT = 0.28;
              frenzyT = Math.max(frenzyT, 5.5);
              popups.push({ x: o.x, y: o.y - 22, txt: "🌟 KHẾ VÀNG +60 · SIÊU BÃO!", col: "#FEF08A", life: 1.55 });
              if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(soundOn());
              else chord(soundOn(), [587, 784, 1046, 1318, 1568]);
            } else if (o.freeze) {
              freezeT = 4.8;
              popups.push({ x: o.x, y: o.y - 16, txt: "❄️ CHẬM THỜI GIAN!", col: "#7DD3FC", life: 1.25 });
              chord(soundOn(), [784, 1046, 1318]);
            } else if (isCrit) {
              hitStop = 0.048; shakeT = 0.22;
              popups.push({ x: o.x, y: o.y - 22, txt: "⚡ CHÍ MẠNG +30!", col: "#FDE047", life: 1.1 });
              if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxCritSlice) window.KIDPLUS_ARCADE_AUDIO.sfxCritSlice(soundOn());
              else chord(soundOn(), [880, 1175, 1568]);
            } else {
              noiseBurst(soundOn(), 0.08, 2200, 0.12);
              tone(soundOn(), 640 + comboSlice * 75, 1020 + comboSlice * 60, 0.09, "triangle", 0.13);
            }
            score += o.pts + (isCrit ? 30 : 0); if (score > best) { best = score; saveBest(best); }
            if (score >= nextFrenzy && frenzyT <= 0) {
              frenzyT = 5.5; nextFrenzy = score + 180;
              popups.push({ x: W / 2, y: 110, txt: "🔥 SIÊU BÃO HOA QUẢ! KHÔNG CÓ BOM!", col: "#FDE047", life: 1.8 });
              chord(soundOn(), [523, 659, 784, 1046, 1318]);
            }
            // Vệt chém sáng loáng ngang qua tâm quả vừa bổ đôi!
            cutFlashes.push({ x: o.x, y: o.y, ang: (Math.random() - 0.5) * 1.1, life: isCrit ? 0.34 : 0.24, crit: isCrit });
            // Bổ đôi thành 2 nửa RUỘT QUẢ THẬT xoay tung!
            halves.push({ ...o, side: -1, vx: o.vx - 110, vy: o.vy - 45, vr: -5.8, life: 1.45 });
            halves.push({ ...o, side: 1,  vx: o.vx + 110, vy: o.vy - 45, vr: 5.8,  life: 1.45 });
            splashes.push({ x: o.x, y: o.y, r: o.r * 1.45, col: o.juice, life: 2.0 });
            for (let k = 0; k < 16; k++) {
              const a = Math.random() * Math.PI * 2, sp = 90 + Math.random() * 200;
              drops.push({ x: o.x, y: o.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 3.5 + Math.random() * 4.5, col: o.juice, life: 0.6 });
            }
            syncHud();
          }
        }
      }
    }

    function update(dt) {
      if (hitStop > 0) { hitStop = Math.max(0, hitStop - dt); return; }
      if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
      for (let i = cutFlashes.length - 1; i >= 0; i--) { cutFlashes[i].life -= dt; if (cutFlashes[i].life <= 0) cutFlashes.splice(i, 1); }
      const slow = freezeT > 0 ? 0.46 : 1.0;
      if (freezeT > 0) freezeT = Math.max(0, freezeT - dt);
      if (frenzyT > 0) frenzyT = Math.max(0, frenzyT - dt);
      const edt = dt * slow, g = DIFFS[diffIdx].grav;

      if (comboTimer > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) {
          if (comboSlice >= 3) {
            const bonus = comboSlice * 15;
            score += bonus; if (score > best) { best = score; saveBest(best); }
            popups.push({ x: W / 2, y: 120, txt: `⚡ COMBO x${comboSlice}! +${bonus}`, col: "#FEF08A", life: 1.3 });
            chord(soundOn(), [587, 784, 1046]); syncHud();
          }
          comboSlice = 0;
        }
      }
      if (state === "play") {
        spawnT -= edt;
        if (spawnT <= 0) { spawnWave(); spawnT = (frenzyT > 0 ? 0.52 : DIFFS[diffIdx].spawnInt) * (0.85 + Math.random() * 0.35); }
      }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.x += o.vx * edt; o.y += o.vy * edt; o.vy += g * edt; o.rot += o.vr * edt;
        if (o.y > H + 75 && o.vy > 0) {
          if (!o.bomb && state === "play") {
            hp -= 1; popups.push({ x: Math.max(70, Math.min(W - 70, o.x)), y: H - 30, txt: "❌ Rớt quả!", col: "#FDA4AF", life: 0.85 });
            if (hp <= 0) state = "over"; syncHud();
          }
          objs.splice(i, 1);
        }
      }
      for (let i = halves.length - 1; i >= 0; i--) { const h = halves[i]; h.x += h.vx * edt; h.y += h.vy * edt; h.vy += g * 1.1 * edt; h.rot += h.vr * edt; h.life -= dt; if (h.life <= 0 || h.y > H + 85) halves.splice(i, 1); }
      for (let i = splashes.length - 1; i >= 0; i--) { splashes[i].life -= dt; if (splashes[i].life <= 0) splashes.splice(i, 1); }
      for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 380 * dt; d.life -= dt; if (d.life <= 0) drops.splice(i, 1); }
      for (let i = trail.length - 1; i >= 0; i--) { trail[i].life -= dt; if (trail[i].life <= 0) trail.splice(i, 1); }
      // Tia lửa xì xèo bay ra từ ngòi nổ của bom khi đang bay
      if (state === "play") {
        objs.forEach((o) => {
          if (o.bomb && Math.random() < 0.45) {
            drops.push({ x: o.x + 14, y: o.y - o.r - 4, vx: (Math.random() - 0.5) * 70, vy: -50 - Math.random() * 50, r: 2.5, col: "#FEF08A", life: 0.22 });
          }
        });
      }
      for (let i = popups.length - 1; i >= 0; i--) { popups[i].y -= 44 * dt; popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    }

    function drawRealFruit(ctx, o, halfSide) {
      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.rotate(o.rot);
      if (o.bomb) {
        // Quả bom kim loại 3D với ngòi nổ tia lửa
        const bg = ctx.createRadialGradient(-8, -8, 3, 0, 0, o.r);
        bg.addColorStop(0, "#64748B"); bg.addColorStop(0.55, "#1E293B"); bg.addColorStop(1, "#020617");
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, o.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = "#FDBA74"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(0, -o.r); ctx.quadraticCurveTo(10, -o.r - 12, 18, -o.r - 6); ctx.stroke();
        ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(18, -o.r - 6, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#EF4444"; ctx.font = "900 22px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✕", 0, 2);
      } else if (o.starfruit) {
        // V15: Khế Vàng Huyền Thoại 5 cánh 3D phát sáng rực rỡ
        const s = o.size;
        if (halfSide !== 0) {
          ctx.beginPath();
          if (halfSide < 0) ctx.rect(-s, -s, s, s * 2);
          else ctx.rect(0, -s, s, s * 2);
          ctx.clip();
        }
        ctx.shadowColor = "#FACC15"; ctx.shadowBlur = 24;
        const sg = ctx.createRadialGradient(-6, -8, 4, 0, 0, o.r * 1.18);
        sg.addColorStop(0, "#FFFBEB"); sg.addColorStop(0.35, "#FEF08A"); sg.addColorStop(0.72, "#F59E0B"); sg.addColorStop(1, "#B45309");
        ctx.fillStyle = sg;
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const ang = (k * Math.PI) / 5 - Math.PI / 2;
          const rad = k % 2 === 0 ? o.r * 1.15 : o.r * 0.56;
          const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#FEF9C3"; ctx.lineWidth = 2.6; ctx.stroke();
        // Lõi khế vàng óng lấp lánh
        ctx.fillStyle = "rgba(255,255,255,0.62)";
        ctx.beginPath(); ctx.arc(0, 0, o.r * 0.28, 0, Math.PI * 2); ctx.fill();
      } else {
        const s = o.size;
        if (o.freeze) {
          ctx.shadowColor = "#38BDF8"; ctx.shadowBlur = 18;
        } else {
          ctx.shadowColor = "rgba(0,0,0,0.38)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 6;
        }
        if (halfSide !== 0) {
          ctx.beginPath();
          if (halfSide < 0) ctx.rect(-s, -s, s, s * 2);
          else ctx.rect(0, -s, s, s * 2);
          ctx.clip();
          const cutImg = imgOk(o.cut) ? o.cut : o.img;
          if (imgOk(cutImg)) ctx.drawImage(cutImg, -s / 2, -s / 2, s, s);
        } else {
          if (imgOk(o.img)) ctx.drawImage(o.img, -s / 2, -s / 2, s, s);
        }
      }
      ctx.restore();
    }

    function render(ctx) {
      ctx.save();
      if (shakeT > 0) ctx.translate((Math.random() - 0.5) * 12 * shakeT * 3, (Math.random() - 0.5) * 12 * shakeT * 3);
      // Phông cảnh Võ Đường Gỗ Nhật / Vườn Anh Đào / Bãi Biển Nhiệt Đới cực sống động!
      const bgPick = sceneIdx === 2 ? bgBeach : bgDojo;
      if (imgOk(bgPick)) {
        ctx.drawImage(bgPick, 0, 0, W, H);
        if (sceneIdx === 1) { ctx.fillStyle = "rgba(219, 39, 119, 0.26)"; ctx.fillRect(0, 0, W, H); }
        if (freezeT > 0) { ctx.fillStyle = "rgba(14, 165, 233, 0.34)"; ctx.fillRect(0, 0, W, H); }
      } else {
        const fnSc = FN_SCENES[sceneIdx] || FN_SCENES[0];
        const wood = ctx.createLinearGradient(0, 0, 0, H);
        wood.addColorStop(0, freezeT > 0 ? "#0369A1" : fnSc.c0); wood.addColorStop(1, freezeT > 0 ? "#1E3A8A" : fnSc.c2);
        ctx.fillStyle = wood; ctx.fillRect(0, 0, W, H);
      }
      // Cánh hoa anh đào bay bay nhẹ nhàng trên màn hình
      const nowS = performance.now() * 0.001;
      if (sceneIdx === 1) {
        ctx.fillStyle = "rgba(251, 207, 232, 0.78)";
        for (let k = 0; k < 14; k++) {
          const px = (k * 67 + nowS * (24 + k % 5 * 6)) % (W + 20) - 10;
          const py = (k * 43 + nowS * (28 + k % 4 * 5)) % (H + 20) - 10;
          ctx.beginPath(); ctx.ellipse(px, py, 6, 3.5, nowS + k, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Vết nước ép hoa quả chân thực trên mặt gỗ
      splashes.forEach((s) => {
        ctx.globalAlpha = Math.min(0.45, s.life * 0.25);
        ctx.fillStyle = s.col;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(s.x + s.r * 0.7, s.y - s.r * 0.4, s.r * 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(s.x - s.r * 0.65, s.y + s.r * 0.5, s.r * 0.28, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      halves.forEach((h) => drawRealFruit(ctx, h, h.side));
      objs.forEach((o) => drawRealFruit(ctx, o, 0));

      drops.forEach((d) => {
        ctx.globalAlpha = Math.max(0, d.life * 1.6);
        ctx.fillStyle = d.col; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Vệt kiếm cầu vồng phát sáng sắc bén
      if (trail.length >= 2) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1], p1 = trail[i];
          ctx.strokeStyle = `hsl(${(i * 18) % 360}, 95%, 66%)`;
          ctx.lineWidth = (i / trail.length) * 14; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = (i / trail.length) * 5;
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
        }
      }

      // Vệt chớp ánh kiếm trắng vàng chói lòa ngay vết bổ quả
      cutFlashes.forEach((cf) => {
        ctx.save(); ctx.translate(cf.x, cf.y); ctx.rotate(cf.ang);
        ctx.globalAlpha = Math.min(1, cf.life * 4.5);
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = cf.crit ? 8 : 5; ctx.shadowColor = cf.crit ? "#FACC15" : "#FEF08A"; ctx.shadowBlur = cf.crit ? 22 : 14;
        const len = cf.crit ? 96 : 64;
        ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(len, 0); ctx.stroke();
        if (cf.crit) {
          ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, (0.36 - cf.life) * 210, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      });

      popups.forEach((p) => {
        ctx.globalAlpha = Math.min(1, p.life * 1.4);
        ctx.font = "900 24px sans-serif"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(p.txt, p.x, p.y);
        ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      if (frenzyT > 0 && state === "play") {
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.55 + Math.sin(nowS * 12) * 0.3})`;
        ctx.lineWidth = 12; ctx.strokeRect(6, 6, W - 12, H - 12);
        ctx.fillStyle = "rgba(234, 88, 12, 0.9)";
        ctx.beginPath(); ctx.roundRect(W / 2 - 118, 14, 236, 30, 12); ctx.fill();
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 14px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`🔥 BÃO HOA QUẢ: ${Math.ceil(frenzyT)}s`, W / 2, 34);
        ctx.restore();
      }
      if (state === "over") {
        ctx.fillStyle = "rgba(15,23,42,0.8)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.font = "900 36px sans-serif";
        ctx.fillText("🍉 TUYỆT VỜI VÕ SĨ HOA QUẢ!", W / 2, H / 2 - 36);
        ctx.fillStyle = "#FDE047"; ctx.font = "900 24px sans-serif";
        ctx.fillText(`Điểm số: ${score} · Kỷ lục: ${best} 🏆`, W / 2, H / 2 + 8);
        ctx.fillStyle = "#BAE6FD"; ctx.font = "800 16px sans-serif";
        ctx.fillText("Chạm màn hình để chém hoa quả ván mới nha!", W / 2, H / 2 + 46);
      }
      ctx.restore();
    }

    let canvas = null, ctx = null;
    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;
      update(dt);
      if (ctx) render(ctx);
      rafId = requestAnimationFrame(loop);
    }

    function renderShell() {
      container.innerHTML = `<div class="k34-shell ap-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            ${DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-fn="diff" data-i="${i}">${d.label}</button>`).join("")}
            ${FN_SCENES.map((s, i) => `<button class="k34-btn${sceneIdx === i ? " is-primary" : ""}" data-fn="scene" data-i="${i}">${s.label}</button>`).join("")}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn aa-bgm-btn${SH.isGameBgmOn() ? " is-on" : ""}" data-fn="bgm">${SH.isGameBgmOn() ? "🔊 Nhạc" : "🔇 Tắt"}</button>
            <button class="k34-btn" data-fn="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-stage v9-frame-dojo">
          <div class="v9-hud-ribbon is-dojo">
            <span class="v9-pill">🍉 Điểm: <b id="fn-score">${score}</b></span>
            <span class="v9-pill is-hot" id="fn-combo">⚔️ Sẵn sàng</span>
            <span class="v9-pill"><b id="fn-hp">${"❤️".repeat(Math.max(0, hp))}</b></span>
            <span class="v9-pill">🏆 Kỷ lục: <b id="fn-best">${best}</b></span>
          </div>
          <canvas id="fn-cv" width="${W}" height="${H}" class="v9-canvas" style="cursor:crosshair;"></canvas>
          <p class="v9-tip">⚔️ Vuốt kiếm cầu vồng chém đôi hoa quả thật tạo Combo x3 x4 — Ăn 🍌 Chuối Băng làm chậm thời gian, né Bom 💣 nha!</p>
        </div>
      </div>`;
      canvas = container.querySelector("#fn-cv");
      ctx = canvas.getContext("2d");
      const getPos = (e) => { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
      canvas.onpointerdown = (e) => { e.preventDefault(); if (state === "over") { resetGame(); renderShell(); return; } slicing = true; const [x, y] = getPos(e); sliceAt(x, y); };
      canvas.onpointermove = (e) => { if (!slicing && e.buttons === 0 && e.pointerType === "mouse") return; const [x, y] = getPos(e); sliceAt(x, y); };
      canvas.onpointerup = () => { slicing = false; };
      canvas.onpointercancel = () => { slicing = false; };
      canvas.onpointerleave = () => { slicing = false; };
      syncHud();
    }

    container.onclick = (ev) => {
      const b = ev.target.closest("[data-fn]");
      if (!b) return;
      const a = b.dataset.fn;
      if (a === "diff") { diffIdx = Number(b.dataset.i) || 0; resetGame(); renderShell(); }
      else if (a === "scene") { sceneIdx = Number(b.dataset.i) || 0; renderShell(); }
      else if (a === "reset") { resetGame(); renderShell(); }
      else if (a === "bgm") {
        SH.toggleGameBgm(helpers);
        if (SH.isGameBgmOn()) startThemeBgm("dojo_fruit", helpers); else stopThemeBgm();
        renderShell();
      }
    };
    SH.setCleanup(() => { alive = false; cancelAnimationFrame(rafId); stopThemeBgm(); container.onclick = null; });
    startThemeBgm("dojo_fruit", helpers);
    resetGame();
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  REG.registerGame({
    id: "kids34_gold_miner",
    family: true,
    subject: "cungchoi",
    kind: "gold-miner",
    mechanic: "match",
    title: { vi: "Đào Vàng Cổ Điển", en: "Gold Miner Classic" },
    tag: { vi: "Kinh điển · Kim cương · Mìn TNT", en: "Classic · Diamonds · TNT" },
    desc: { vi: "Hầm mỏ đèn lồng ấm áp: thả móc gắp vàng khối 3D, kim cương xanh lấp lánh, sóc cõng đá quý & Mìn TNT!", en: "Lantern-lit mine: haul 3D gold nuggets, sparkling diamonds & TNT!" },
    bg: "#78350F", cardBg: "#FEF3C7", accent: "#D97706", thumb: "/app/ui/ap_gold_miner.svg", cursor: "⛏️"
  }, mountGoldMiner);

  REG.registerGame({
    id: "kids34_fishing",
    family: true,
    subject: "cungchoi",
    kind: "fishing",
    mechanic: "match",
    title: { vi: "Bé Câu Cá Đại Dương", en: "Ocean Fishing Fun" },
    tag: { vi: "Thuyền & Cá thật · Sò Ngọc Trai", en: "Real Fish Art · Reef" },
    desc: { vi: "Lái thuyền đánh cá giữa biển đảo nhiệt đới thả câu cá hề, cá vàng, rùa biển, bạch tuộc & sò ngọc trai!", en: "Sail the tropical sea & fish clownfish, turtles, octopuses & pearl oysters!" },
    bg: "#0369A1", cardBg: "#E0F2FE", accent: "#0284C7", thumb: "/app/ui/ap_fishing.svg", cursor: "🎣"
  }, mountFishing);

  REG.registerGame({
    id: "kids34_fruit_ninja",
    family: true,
    subject: "cungchoi",
    kind: "fruit-ninja",
    mechanic: "match",
    title: { vi: "Chém Hoa Quả Siêu Tốc", en: "Fruit Slicer Dojo" },
    tag: { vi: "Quả thật bổ đôi · Kiếm cầu vồng", en: "Real Sliced Fruit · Dojo" },
    desc: { vi: "Vuốt kiếm cầu vồng chém đôi dưa hấu, dứa, dâu, thanh long, kiwi thành 2 nửa ruột thật bắn nước ép rực rỡ!", en: "Swipe with a rainbow blade to split real illustrated fruits into juicy halves!" },
    bg: "#9A3412", cardBg: "#FFEDD5", accent: "#EA580C", thumb: "/app/ui/ap_fruit_ninja.svg", cursor: "🍉"
  }, mountFruitNinja);
})();
