/* =========================================================================
   KIDPlus V16 — 🐦 CHIM NỔI GIẬN 3D (ANGRY BIRDS SLINGSHOT PHYSICS 60FPS)
   6 Pháo Đài · 4 Loài Chim Chiêu Đặc Biệt · 3 Bối Cảnh 3D · 4 Vật Liệu (Băng/Gỗ/Đá/TNT) · 3 Loại Heo Xanh
   ========================================================================= */
(function () {
  const G = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!G || !SH || !G.registerGame) return;

  function loadArt(assetUrl, path) {
    const img = new Image();
    img.src = assetUrl(path);
    return img;
  }
  const imgOk = (img) => !!(img && img.complete && img.naturalWidth > 0);

  let ac = null;
  function getAc() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!ac) ac = new Ctx();
      if (ac.state === "suspended") ac.resume().catch(() => {});
      return ac;
    } catch { return null; }
  }
  function tone(on, f0, f1, dur, type, vol) {
    if (!on) return;
    const c = getAc(); if (!c) return;
    const t = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || "triangle";
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol || 0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(on, dur, freq, vol) {
    if (!on) return;
    const c = getAc(); if (!c) return;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource(); src.buffer = buf;
    const flt = c.createBiquadFilter(); flt.type = "bandpass"; flt.frequency.value = freq || 700;
    const g = c.createGain(); g.gain.value = vol || 0.22;
    src.connect(flt); flt.connect(g); g.connect(c.destination);
    src.start();
  }
  function chord(on, notes) {
    if (!on) return;
    notes.forEach((n, i) => setTimeout(() => tone(true, n, n * 1.02, 0.2, "triangle", 0.12), i * 65));
  }

  function mountAngryBirds(container, helpers) {
    const W = 760, H = 450, GROUND_Y = 392;
    const SLING_X = 148, SLING_Y = 312, MAX_PULL = 86;
    const { assetUrl } = helpers;
    const BEST_KEY = "kidplus-angry-birds-best-v1";
    const loadBest = () => { try { return Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch { return 0; } };
    const saveBest = (v) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch {} };
    const soundOn = () => !helpers.soundOn || helpers.soundOn();

    const bgMeadow = loadArt(assetUrl, "/app/ui/scenes/bg_mario_kingdom_v12.jpg");
    const bgPark = loadArt(assetUrl, "/app/ui/scenes/bg_whack_meadow_v13.jpg");

    const BIRD_META = {
      red:    { name: "Chim Đỏ",   emoji: "🔴", r: 16, col: "#EF4444", dark: "#991B1B", belly: "#FEF3C7", tip: "Va chạm mạnh, cân bằng cực chuẩn!" },
      yellow: { name: "Chim Vàng", emoji: "🟡", r: 16, col: "#FACC15", dark: "#A16207", belly: "#FEF9C3", tip: "Chạm khi đang bay để ⚡ TĂNG TỐC XUYÊN GỖ!" },
      black:  { name: "Chim Bom",  emoji: "⚫", r: 18, col: "#1E293B", dark: "#020617", belly: "#64748B", tip: "Chạm khi đang bay để 💥 NỔ TUNG 360°!" },
      blue:   { name: "Chim Xanh", emoji: "🔵", r: 13, col: "#38BDF8", dark: "#0369A1", belly: "#E0F2FE", tip: "Chạm khi đang bay để ✨ TÁCH LÀM 3 CHIM CON!" }
    };

    const DIFFS = [
      { label: "🐢 Dễ · Ngắm dài", guideDots: 18, extraBirds: 2, dmgMul: 1.35 },
      { label: "🌟 Vừa · Kinh điển", guideDots: 12, extraBirds: 1, dmgMul: 1.05 },
      { label: "🔥 Khó · Cao thủ", guideDots: 7,  extraBirds: 0, dmgMul: 0.9 }
    ];

    const SCENES = [
      { label: "🌿 Đảo Xanh",   tint: null, sky0: "#38BDF8", sky1: "#E0F2FE" },
      { label: "🌅 Hoàng Hôn",  tint: "rgba(234, 88, 12, 0.28)", sky0: "#EA580C", sky1: "#FDE68A" },
      { label: "🌙 Đêm Trăng",  tint: "rgba(15, 23, 42, 0.56)",  sky0: "#0F172A", sky1: "#312E81" }
    ];

    // 6 Pháo đài được thiết kế vững chắc trên GROUND_Y (tọa độ x, y là tâm khối!)
    const LEVELS = [
      {
        name: "Màn 1 · Lều Gỗ Nhỏ",
        birds: ["red", "yellow", "red", "black"],
        blocks: [
          { m: "wood", x: 500, y: 356, w: 20, h: 72 },
          { m: "wood", x: 616, y: 356, w: 20, h: 72 },
          { m: "wood", x: 558, y: 310, w: 144, h: 20 },
          { m: "ice",  x: 522, y: 266, w: 18, h: 68 },
          { m: "ice",  x: 594, y: 266, w: 18, h: 68 },
          { m: "wood", x: 558, y: 222, w: 102, h: 18 }
        ],
        pigs: [
          { kind: "minion", x: 558, y: 374, r: 18 },
          { kind: "minion", x: 558, y: 282, r: 17 }
        ]
      },
      {
        name: "Màn 2 · Tháp Pha Lê",
        birds: ["blue", "yellow", "red", "black"],
        blocks: [
          { m: "ice",  x: 470, y: 356, w: 20, h: 72 },
          { m: "ice",  x: 548, y: 356, w: 20, h: 72 },
          { m: "ice",  x: 626, y: 356, w: 20, h: 72 },
          { m: "wood", x: 509, y: 310, w: 102, h: 20 },
          { m: "wood", x: 587, y: 310, w: 102, h: 20 },
          { m: "tnt",  x: 548, y: 278, w: 34, h: 34 },
          { m: "ice",  x: 506, y: 268, w: 18, h: 64 },
          { m: "ice",  x: 590, y: 268, w: 18, h: 64 },
          { m: "ice",  x: 548, y: 226, w: 112, h: 18 }
        ],
        pigs: [
          { kind: "minion", x: 509, y: 374, r: 17 },
          { kind: "minion", x: 587, y: 374, r: 17 },
          { kind: "helmet", x: 548, y: 200, r: 18 }
        ]
      },
      {
        name: "Màn 3 · Đồn Thuốc Nổ",
        birds: ["yellow", "black", "blue", "red"],
        blocks: [
          { m: "stone", x: 466, y: 356, w: 22, h: 72 },
          { m: "wood",  x: 560, y: 356, w: 20, h: 72 },
          { m: "stone", x: 654, y: 356, w: 22, h: 72 },
          { m: "wood",  x: 513, y: 310, w: 120, h: 20 },
          { m: "wood",  x: 607, y: 310, w: 120, h: 20 },
          { m: "tnt",   x: 513, y: 375, w: 34, h: 34 },
          { m: "wood",  x: 513, y: 266, w: 20, h: 68 },
          { m: "wood",  x: 607, y: 266, w: 20, h: 68 },
          { m: "stone", x: 560, y: 222, w: 124, h: 20 }
        ],
        pigs: [
          { kind: "helmet", x: 607, y: 374, r: 18 },
          { kind: "minion", x: 560, y: 282, r: 17 },
          { kind: "helmet", x: 560, y: 194, r: 19 }
        ]
      },
      {
        name: "Màn 4 · Thành Đôi Vua Heo",
        birds: ["blue", "yellow", "black", "red", "black"],
        blocks: [
          { m: "stone", x: 438, y: 356, w: 20, h: 72 },
          { m: "wood",  x: 516, y: 356, w: 20, h: 72 },
          { m: "wood",  x: 477, y: 310, w: 102, h: 20 },
          { m: "ice",   x: 452, y: 268, w: 16, h: 64 },
          { m: "ice",   x: 502, y: 268, w: 16, h: 64 },
          { m: "ice",   x: 477, y: 226, w: 80, h: 18 },
          { m: "stone", x: 576, y: 356, w: 22, h: 72 },
          { m: "stone", x: 676, y: 356, w: 22, h: 72 },
          { m: "stone", x: 626, y: 310, w: 126, h: 20 },
          { m: "tnt",   x: 546, y: 375, w: 34, h: 34 },
          { m: "wood",  x: 590, y: 266, w: 18, h: 68 },
          { m: "wood",  x: 662, y: 266, w: 18, h: 68 },
          { m: "wood",  x: 626, y: 222, w: 104, h: 18 }
        ],
        pigs: [
          { kind: "minion", x: 477, y: 374, r: 17 },
          { kind: "minion", x: 477, y: 282, r: 16 },
          { kind: "king",   x: 626, y: 370, r: 22 },
          { kind: "helmet", x: 626, y: 282, r: 18 }
        ]
      },
      {
        name: "Màn 5 · Pháo Đài Đá Kép",
        birds: ["black", "yellow", "blue", "black", "red"],
        blocks: [
          { m: "stone", x: 446, y: 356, w: 22, h: 72 },
          { m: "stone", x: 534, y: 356, w: 22, h: 72 },
          { m: "stone", x: 622, y: 356, w: 22, h: 72 },
          { m: "stone", x: 702, y: 356, w: 22, h: 72 },
          { m: "wood",  x: 490, y: 310, w: 112, h: 20 },
          { m: "stone", x: 578, y: 310, w: 112, h: 20 },
          { m: "wood",  x: 662, y: 310, w: 102, h: 20 },
          { m: "tnt",   x: 490, y: 375, w: 34, h: 34 },
          { m: "tnt",   x: 662, y: 375, w: 34, h: 34 },
          { m: "ice",   x: 540, y: 266, w: 18, h: 68 },
          { m: "ice",   x: 616, y: 266, w: 18, h: 68 },
          { m: "wood",  x: 578, y: 222, w: 104, h: 18 },
          { m: "wood",  x: 554, y: 182, w: 16, h: 60 },
          { m: "wood",  x: 602, y: 182, w: 16, h: 60 },
          { m: "ice",   x: 578, y: 144, w: 80, h: 16 }
        ],
        pigs: [
          { kind: "king",   x: 578, y: 370, r: 22 },
          { kind: "helmet", x: 578, y: 282, r: 18 },
          { kind: "minion", x: 490, y: 282, r: 16 },
          { kind: "minion", x: 662, y: 282, r: 16 }
        ]
      },
      {
        name: "Màn 6 · Đại Bản Doanh Trùm",
        birds: ["blue", "black", "yellow", "black", "red", "yellow"],
        blocks: [
          { m: "stone", x: 430, y: 356, w: 22, h: 72 },
          { m: "stone", x: 514, y: 356, w: 22, h: 72 },
          { m: "stone", x: 602, y: 356, w: 22, h: 72 },
          { m: "stone", x: 690, y: 356, w: 22, h: 72 },
          { m: "stone", x: 472, y: 310, w: 108, h: 20 },
          { m: "stone", x: 558, y: 310, w: 112, h: 20 },
          { m: "stone", x: 646, y: 310, w: 112, h: 20 },
          { m: "tnt",   x: 558, y: 375, w: 34, h: 34 },
          { m: "wood",  x: 472, y: 266, w: 20, h: 68 },
          { m: "wood",  x: 558, y: 266, w: 20, h: 68 },
          { m: "wood",  x: 646, y: 266, w: 20, h: 68 },
          { m: "wood",  x: 515, y: 222, w: 114, h: 20 },
          { m: "wood",  x: 602, y: 222, w: 114, h: 20 },
          { m: "ice",   x: 526, y: 180, w: 18, h: 62 },
          { m: "ice",   x: 590, y: 180, w: 18, h: 62 },
          { m: "stone", x: 558, y: 140, w: 98, h: 18 },
          { m: "tnt",   x: 646, y: 194, w: 34, h: 34 }
        ],
        pigs: [
          { kind: "helmet", x: 472, y: 374, r: 18 },
          { kind: "helmet", x: 646, y: 374, r: 18 },
          { kind: "minion", x: 515, y: 282, r: 16 },
          { kind: "minion", x: 602, y: 282, r: 16 },
          { kind: "king",   x: 558, y: 188, r: 23 }
        ]
      }
    ];

    let diffIdx = 0, sceneIdx = 0, lvlIdx = 0, best = loadBest(), score = 0;
    let state = "aim"; // aim | flying | win | lose
    let queue = [], activeBirds = [], blocks = [], pigs = [], particles = [], rings = [], popups = [], trailDots = [];
    let currentBird = null, dragging = false, pullX = SLING_X, pullY = SLING_Y;
    let settleTimer = 0, animT = 0, shakeT = 0, alive = true, rafId = 0, lastTs = 0;
    let canvas = null, ctx = null;

    function matHp(m) {
      if (m === "ice") return 42;
      if (m === "wood") return 82;
      if (m === "stone") return 155;
      if (m === "tnt") return 26;
      return 60;
    }

    function loadLevel(idx, keepScore) {
      lvlIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
      const lv = LEVELS[lvlIdx];
      const df = DIFFS[diffIdx];
      if (!keepScore) score = 0;
      queue = lv.birds.slice();
      for (let e = 0; e < df.extraBirds; e++) queue.push(e % 2 === 0 ? "red" : "yellow");
      blocks = lv.blocks.map((b) => ({
        ...b, hp: matHp(b.m), maxHp: matHp(b.m), vx: 0, vy: 0, rot: 0, vr: 0, dead: false
      }));
      pigs = lv.pigs.map((p) => ({
        ...p,
        hp: p.kind === "king" ? 115 : (p.kind === "helmet" ? 78 : 42),
        maxHp: p.kind === "king" ? 115 : (p.kind === "helmet" ? 78 : 42),
        vx: 0, vy: 0, blink: Math.random() * 4, dead: false
      }));
      activeBirds = []; particles = []; rings = []; popups = []; trailDots = [];
      dragging = false; settleTimer = 0; shakeT = 0;
      loadNextBird();
      syncHud();
    }

    function loadNextBird() {
      if (pigs.every((p) => p.dead)) { triggerWin(); return; }
      if (!queue.length) {
        state = "lose";
        tone(soundOn(), 260, 120, 0.45, "sawtooth", 0.14);
        syncHud();
        return;
      }
      const kind = queue.shift();
      const bm = BIRD_META[kind];
      currentBird = { kind, x: SLING_X, y: SLING_Y, r: bm.r, vx: 0, vy: 0, rot: 0, usedSkill: false, hitOnce: false, life: 0, bombFuse: 0 };
      pullX = SLING_X; pullY = SLING_Y;
      state = "aim";
      syncHud();
    }

    function addScore(pts, x, y, label, col) {
      score += pts;
      if (score > best) { best = score; saveBest(best); }
      popups.push({ x, y, txt: label || `+${pts}`, col: col || "#FDE047", life: 1.15 });
    }

    function spawnDebris(x, y, col, count, spd) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = (spd || 140) * (0.4 + Math.random() * 0.9);
        particles.push({
          x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 55,
          r: 3 + Math.random() * 5, col, life: 0.55 + Math.random() * 0.4, maxLife: 0.95,
          rect: Math.random() < 0.65, rot: Math.random() * 6.28
        });
      }
    }

    function explodeAt(cx, cy, radius, power, label) {
      shakeT = Math.min(0.6, shakeT + 0.42);
      rings.push({ x: cx, y: cy, r: 14, maxR: radius * 1.15, col: "#F97316", life: 0.42, maxLife: 0.42 });
      rings.push({ x: cx, y: cy, r: 8,  maxR: radius * 0.85, col: "#FEF08A", life: 0.34, maxLife: 0.34 });
      spawnDebris(cx, cy, "#F97316", 20, 260);
      spawnDebris(cx, cy, "#FEF08A", 16, 220);
      spawnDebris(cx, cy, "#475569", 10, 140);
      noise(soundOn(), 0.42, 240, 0.34);
      tone(soundOn(), 140, 42, 0.38, "sawtooth", 0.22);
      if (label) popups.push({ x: cx, y: cy - 20, txt: label, col: "#FEF08A", life: 1.2 });

      blocks.forEach((b) => {
        if (b.dead) return;
        const d = Math.hypot(b.x - cx, b.y - cy);
        if (d < radius) {
          const factor = 1 - d / radius;
          const ang = Math.atan2(b.y - cy, b.x - cx);
          b.vx += Math.cos(ang) * power * factor * 0.9;
          b.vy += Math.sin(ang) * power * factor * 0.9 - 90;
          b.vr += (Math.random() - 0.5) * 6;
          damageBlock(b, power * factor * 0.95, "bomb");
        }
      });
      pigs.forEach((p) => {
        if (p.dead) return;
        const d = Math.hypot(p.x - cx, p.y - cy);
        if (d < radius) {
          const factor = 1 - d / radius;
          const ang = Math.atan2(p.y - cy, p.x - cx);
          p.vx += Math.cos(ang) * power * factor;
          p.vy += Math.sin(ang) * power * factor - 80;
          damagePig(p, power * factor * 1.15);
        }
      });
    }

    function damageBlock(b, dmg, srcKind) {
      if (b.dead) return;
      const df = DIFFS[diffIdx];
      let mult = df.dmgMul;
      if (srcKind === "blue" && b.m === "ice") mult *= 2.4;
      if (srcKind === "yellow" && b.m === "wood") mult *= 2.3;
      if (srcKind === "black" && b.m === "stone") mult *= 2.1;
      b.hp -= dmg * mult;
      if (b.hp <= 0) {
        b.dead = true;
        if (b.m === "tnt") {
          addScore(300, b.x, b.y, "🧨 TNT +300!", "#FB923C");
          explodeAt(b.x, b.y, 138, 225, "💥 BÙM TNT!");
        } else {
          const col = b.m === "ice" ? "#7DD3FC" : (b.m === "wood" ? "#D97706" : "#94A3B8");
          spawnDebris(b.x, b.y, col, 12, 160);
          noise(soundOn(), 0.14, b.m === "ice" ? 2600 : (b.m === "wood" ? 880 : 380), 0.16);
          addScore(b.m === "stone" ? 150 : 100, b.x, b.y, `+${b.m === "stone" ? 150 : 100}`, col);
        }
      } else if (dmg > 14) {
        noise(soundOn(), 0.08, b.m === "ice" ? 2200 : 620, 0.1);
      }
    }

    function damagePig(p, dmg) {
      if (p.dead) return;
      p.hp -= dmg * DIFFS[diffIdx].dmgMul;
      if (p.hp <= 0) {
        p.dead = true;
        spawnDebris(p.x, p.y, "#86EFAC", 18, 175);
        spawnDebris(p.x, p.y, "#FFFFFF", 10, 120);
        rings.push({ x: p.x, y: p.y, r: 8, maxR: 52, col: "#4ADE80", life: 0.35, maxLife: 0.35 });
        tone(soundOn(), 520, 190, 0.16, "sine", 0.16);
        const pts = p.kind === "king" ? 1000 : (p.kind === "helmet" ? 700 : 500);
        addScore(pts, p.x, p.y - 10, `🐷 +${pts}!`, "#4ADE80");
        syncHud();
      } else if (dmg > 12) {
        tone(soundOn(), 380, 260, 0.1, "triangle", 0.1);
      }
    }

    function triggerWin() {
      if (state === "win") return;
      state = "win";
      const bonus = queue.length * 400;
      if (bonus > 0) addScore(bonus, W / 2, H / 2 - 70, `🐦 THƯỞNG CHIM DƯ +${bonus}!`, "#FEF08A");
      for (let k = 0; k < 44; k++) {
        spawnDebris(W / 2 + (Math.random() - 0.5) * 260, H / 2 - 40, ["#FDE047", "#4ADE80", "#38BDF8", "#F472B6", "#EF4444"][k % 5], 1, 240);
      }
      if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(soundOn());
      else chord(soundOn(), [523, 659, 784, 1046, 1318]);
      SH.markLevelDone(helpers.activeId, "kids34_angry_birds", "lvl_" + lvlIdx);
      helpers.onPackProgress("kids34_angry_birds", SH.doneLevelCount(helpers.activeId, "kids34_angry_birds"), LEVELS.length);
      syncHud();
    }

    function launchBird(vx, vy) {
      if (!currentBird || state !== "aim") return;
      currentBird.vx = vx;
      currentBird.vy = vy;
      currentBird.x = pullX;
      currentBird.y = pullY;
      activeBirds = [currentBird];
      currentBird = null;
      trailDots = [];
      state = "flying";
      settleTimer = 0;
      tone(soundOn(), 220, 680, 0.18, "triangle", 0.18);
      setTimeout(() => tone(soundOn(), 760, 1120, 0.14, "sine", 0.12), 70);
      syncHud();
    }

    function quickAimFire() {
      if (state === "win") { loadLevel((lvlIdx + 1) % LEVELS.length, true); renderShell(); return; }
      if (state === "lose") { loadLevel(lvlIdx, false); renderShell(); return; }
      if (state === "flying") { triggerSkill(); return; }
      if (state !== "aim" || !currentBird) return;
      // Tự ngắm hướng tới chú heo đầu tiên còn sống (cực thân thiện cho bé 3–5 tuổi!)
      const target = pigs.find((p) => !p.dead) || { x: 560, y: 310 };
      const dx = target.x - SLING_X;
      const dy = target.y - SLING_Y;
      const tFlight = 1.08 + Math.random() * 0.12;
      const vx = Math.max(360, Math.min(690, dx / tFlight));
      const vy = Math.max(-520, Math.min(-210, (dy - 0.5 * 520 * tFlight * tFlight) / tFlight));
      pullX = SLING_X - 58; pullY = SLING_Y + 26;
      launchBird(vx, vy);
    }

    function triggerSkill() {
      if (state !== "flying" || !activeBirds.length) return;
      const lead = activeBirds[0];
      if (!lead || lead.usedSkill) return;
      lead.usedSkill = true;
      if (lead.kind === "yellow") {
        // Chim Vàng tăng tốc siêu thanh xuyên gỗ!
        const ang = Math.atan2(lead.vy, lead.vx);
        const spd = Math.max(760, Math.hypot(lead.vx, lead.vy) * 1.95);
        lead.vx = Math.cos(ang) * spd;
        lead.vy = Math.sin(ang) * spd * 0.55;
        rings.push({ x: lead.x, y: lead.y, r: 8, maxR: 56, col: "#FACC15", life: 0.3, maxLife: 0.3 });
        spawnDebris(lead.x, lead.y, "#FEF08A", 14, 180);
        popups.push({ x: lead.x, y: lead.y - 22, txt: "⚡ SIÊU TỐC!", col: "#FDE047", life: 0.95 });
        tone(soundOn(), 440, 1480, 0.22, "sawtooth", 0.15);
      } else if (lead.kind === "black") {
        // Chim Bom phát nổ 360 độ!
        explodeAt(lead.x, lead.y, 152, 250, "💥 NỔ CHẤN ĐỘNG!");
        lead.life = 99;
      } else if (lead.kind === "blue") {
        // Chim Xanh tách làm 3 chim con!
        const baseA = Math.atan2(lead.vy, lead.vx);
        const spd = Math.hypot(lead.vx, lead.vy) * 1.06;
        [-0.22, 0.22].forEach((off) => {
          activeBirds.push({
            kind: "blue", x: lead.x, y: lead.y, r: 12,
            vx: Math.cos(baseA + off) * spd, vy: Math.sin(baseA + off) * spd,
            rot: 0, usedSkill: true, hitOnce: false, life: lead.life, bombFuse: 0
          });
        });
        rings.push({ x: lead.x, y: lead.y, r: 6, maxR: 48, col: "#38BDF8", life: 0.3, maxLife: 0.3 });
        spawnDebris(lead.x, lead.y, "#7DD3FC", 12, 140);
        popups.push({ x: lead.x, y: lead.y - 20, txt: "✨ TÁCH 3!", col: "#7DD3FC", life: 0.9 });
        chord(soundOn(), [659, 880, 1175]);
      } else {
        // Chim Đỏ gầm vang tạo xung kích nhẹ
        rings.push({ x: lead.x, y: lead.y, r: 8, maxR: 46, col: "#EF4444", life: 0.28, maxLife: 0.28 });
        tone(soundOn(), 520, 880, 0.15, "triangle", 0.14);
      }
    }

    function update(dt) {
      animT += dt;
      if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);

      // Cập nhật chim đang bay
      if (state === "flying") {
        let anyMoving = false;
        activeBirds.forEach((b) => {
          if (b.life > 12) return;
          b.life += dt;
          b.vy += 520 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.rot = Math.atan2(b.vy, b.vx);

          if (!b.hitOnce && Math.floor(b.life * 22) !== Math.floor((b.life - dt) * 22)) {
            trailDots.push({ x: b.x, y: b.y, r: b.kind === "blue" ? 2.5 : 3.5, col: b.usedSkill && b.kind === "yellow" ? "#FDE047" : "rgba(255,255,255,0.88)" });
            if (trailDots.length > 48) trailDots.shift();
          }

          // Chạm đất
          if (b.y + b.r > GROUND_Y) {
            b.y = GROUND_Y - b.r;
            b.vy = -b.vy * 0.42;
            b.vx *= 0.76;
            if (!b.hitOnce) { b.hitOnce = true; noise(soundOn(), 0.09, 320, 0.12); }
            if (Math.abs(b.vy) < 35) b.vy = 0;
          }

          // Va chạm với khối công trình
          blocks.forEach((bl) => {
            if (bl.dead) return;
            const halfW = bl.w / 2, halfH = bl.h / 2;
            const cx = Math.max(bl.x - halfW, Math.min(b.x, bl.x + halfW));
            const cy = Math.max(bl.y - halfH, Math.min(b.y, bl.y + halfH));
            const dx = b.x - cx, dy = b.y - cy;
            const dist = Math.hypot(dx, dy);
            if (dist < b.r) {
              const spd = Math.hypot(b.vx, b.vy);
              if (spd > 35) {
                const dmg = spd * (b.kind === "black" ? 0.25 : 0.19);
                const nx = dist > 0.01 ? dx / dist : -1;
                const ny = dist > 0.01 ? dy / dist : 0;
                bl.vx += b.vx * 0.36;
                bl.vy += b.vy * 0.26 - 35;
                bl.vr += (Math.random() - 0.5) * 4;
                damageBlock(bl, dmg, b.kind);
                if (!bl.dead) {
                  b.x = cx + nx * (b.r + 1);
                  b.y = cy + ny * (b.r + 1);
                  b.vx *= 0.56; b.vy *= 0.56;
                } else {
                  b.vx *= 0.82; b.vy *= 0.85;
                }
                b.hitOnce = true;
                shakeT = Math.max(shakeT, 0.12);
                if (b.kind === "black" && !b.usedSkill && b.bombFuse <= 0) b.bombFuse = 0.85;
              }
            }
          });

          // Va chạm trực tiếp với Heo Xanh
          pigs.forEach((p) => {
            if (p.dead) return;
            const d = Math.hypot(b.x - p.x, b.y - p.y);
            if (d < b.r + p.r) {
              const spd = Math.hypot(b.vx, b.vy);
              damagePig(p, Math.max(38, spd * 0.26));
              p.vx += b.vx * 0.45; p.vy += b.vy * 0.3 - 40;
              b.vx *= 0.7; b.vy *= 0.7;
              b.hitOnce = true;
              if (b.kind === "black" && !b.usedSkill && b.bombFuse <= 0) b.bombFuse = 0.65;
            }
          });

          // Tự kích nổ Chim Bom sau khi va chạm
          if (b.bombFuse > 0) {
            b.bombFuse -= dt;
            if (b.bombFuse <= 0 && !b.usedSkill) {
              b.usedSkill = true;
              explodeAt(b.x, b.y, 152, 250, "💥 BÙM CHIM BOM!");
              b.life = 99;
            }
          }

          if (b.x > -40 && b.x < W + 40 && (Math.hypot(b.vx, b.vy) > 36 || b.bombFuse > 0) && b.life < 6.2) {
            anyMoving = true;
          }
        });

        if (!anyMoving) {
          settleTimer += dt;
          if (settleTimer > 0.75) loadNextBird();
        } else {
          settleTimer = 0;
        }
      }

      // Vật lý sụp đổ & trọng lực cho khối công trình (hiệu ứng domino chân thực!)
      blocks.forEach((bl) => {
        if (bl.dead) return;
        // Kiểm tra có bệ đỡ phía dưới hay đang lơ lửng không
        const bot = bl.y + bl.h / 2;
        let supported = bot >= GROUND_Y - 1.5;
        if (!supported) {
          for (let j = 0; j < blocks.length; j++) {
            const o = blocks[j];
            if (o === bl || o.dead) continue;
            const overlapX = Math.abs(bl.x - o.x) < (bl.w + o.w) * 0.48;
            const oTop = o.y - o.h / 2;
            if (overlapX && Math.abs(bot - oTop) < 8 && bl.vy >= -10) {
              supported = true;
              if (bl.vy > 110) damageBlock(bl, bl.vy * 0.18, "fall");
              bl.y = oTop - bl.h / 2;
              bl.vy = 0;
              bl.vx *= 0.72;
              bl.vr *= 0.7;
              break;
            }
          }
        }
        if (!supported) {
          bl.vy += 520 * dt;
        } else if (bot >= GROUND_Y - 1.5) {
          if (bl.vy > 115) damageBlock(bl, bl.vy * 0.18, "fall");
          bl.y = GROUND_Y - bl.h / 2;
          bl.vy = 0;
          bl.vx *= 0.76;
          bl.vr *= 0.72;
        }
        bl.x += bl.vx * dt;
        bl.y += bl.vy * dt;
        bl.rot = Math.max(-0.55, Math.min(0.55, bl.rot + bl.vr * dt));
        if (Math.abs(bl.vx) < 4) bl.vx = 0;
        if (bl.x > W + 60 || bl.x < -60) bl.dead = true;

        // Khối rơi đè trúng Heo Xanh!
        const bSpd = Math.hypot(bl.vx, bl.vy);
        if (bSpd > 65) {
          pigs.forEach((p) => {
            if (p.dead) return;
            if (Math.abs(bl.x - p.x) < bl.w / 2 + p.r && Math.abs(bl.y - p.y) < bl.h / 2 + p.r) {
              damagePig(p, bSpd * 0.28);
            }
          });
        }
      });

      // Vật lý rơi & lăn cho Heo Xanh
      pigs.forEach((p) => {
        if (p.dead) return;
        p.blink += dt;
        const bot = p.y + p.r;
        let supported = bot >= GROUND_Y - 1;
        if (!supported) {
          for (let j = 0; j < blocks.length; j++) {
            const o = blocks[j];
            if (o.dead) continue;
            if (Math.abs(p.x - o.x) < o.w / 2 + p.r * 0.6 && Math.abs(bot - (o.y - o.h / 2)) < 9 && p.vy >= -10) {
              supported = true;
              if (p.vy > 115) damagePig(p, p.vy * 0.25);
              p.y = o.y - o.h / 2 - p.r;
              p.vy = 0;
              p.vx *= 0.8;
              break;
            }
          }
        }
        if (!supported) {
          p.vy += 520 * dt;
        } else if (bot >= GROUND_Y - 1) {
          if (p.vy > 115) damagePig(p, p.vy * 0.25);
          p.y = GROUND_Y - p.r;
          p.vy = 0;
          p.vx *= 0.8;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x > W + 30 || p.x < -30) { p.dead = true; addScore(500, Math.min(W - 40, Math.max(40, p.x)), p.y, "🐷 BAY MẤT +500!", "#4ADE80"); }
      });

      if (state === "flying" && pigs.every((p) => p.dead)) {
        triggerWin();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 420 * dt; pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const rg = rings[i]; rg.life -= dt; rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 11);
        if (rg.life <= 0) rings.splice(i, 1);
      }
      for (let i = popups.length - 1; i >= 0; i--) {
        popups[i].y -= 42 * dt; popups[i].life -= dt;
        if (popups[i].life <= 0) popups.splice(i, 1);
      }
    }

    function drawBird(ctx, b) {
      const bm = BIRD_META[b.kind] || BIRD_META.red;
      const r = b.r;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot || 0);
      // Bóng mềm & hào quang khi kích hoạt chiêu
      if (b.usedSkill && b.kind === "yellow") {
        ctx.shadowColor = "#FACC15"; ctx.shadowBlur = 20;
      }
      if (b.bombFuse > 0 && Math.floor(animT * 18) % 2 === 0) {
        ctx.shadowColor = "#EF4444"; ctx.shadowBlur = 22;
      }
      // Chỏm lông trên đầu + đuôi đen
      ctx.fillStyle = "#0F172A";
      ctx.beginPath(); ctx.moveTo(-r + 2, -3); ctx.lineTo(-r - 9, -8); ctx.lineTo(-r - 7, 1); ctx.lineTo(-r - 10, 6); ctx.lineTo(-r + 2, 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = bm.col; ctx.strokeStyle = bm.dark; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-2, -r - 3, 5, 8, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Thân tròn / tam giác (Chim Vàng) 3D có độ bóng
      const bg = ctx.createRadialGradient(-r * 0.35, -r * 0.35, 2, 0, 0, r * 1.15);
      bg.addColorStop(0, "#FFFFFF");
      bg.addColorStop(0.22, bm.col);
      bg.addColorStop(1, bm.dark);
      ctx.fillStyle = bg; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2.2;
      if (b.kind === "yellow") {
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.2); ctx.quadraticCurveTo(r * 1.25, r * 0.85, r * 0.9, r * 0.95);
        ctx.quadraticCurveTo(0, r * 1.1, -r * 0.9, r * 0.95); ctx.quadraticCurveTo(-r * 1.25, r * 0.85, 0, -r * 1.2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Ngòi lửa trên đầu Chim Bom
      if (b.kind === "black") {
        ctx.strokeStyle = "#FDBA74"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(5, -r - 10, 10, -r - 7); ctx.stroke();
        ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(10, -r - 7, 4 + Math.sin(animT * 20) * 1.5, 0, Math.PI * 2); ctx.fill();
      }
      // Bụng sáng
      ctx.fillStyle = bm.belly;
      ctx.beginPath(); ctx.ellipse(2, r * 0.58, r * 0.58, r * 0.34, 0, 0, Math.PI * 2); ctx.fill();
      // Đôi mắt trắng + Lông mày giận dữ đặc trưng!
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(3, -2, 5.2, 0, Math.PI * 2); ctx.arc(11, -2, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0F172A";
      ctx.beginPath(); ctx.arc(4.8, -2, 2.2, 0, Math.PI * 2); ctx.arc(12.2, -2, 2.1, 0, Math.PI * 2); ctx.fill();
      // Lông mày đậm chữ V giận dữ
      ctx.fillStyle = b.kind === "yellow" ? "#991B1B" : "#0F172A";
      ctx.beginPath(); ctx.moveTo(-4, -9); ctx.lineTo(8, -5); ctx.lineTo(17, -9); ctx.lineTo(16, -5); ctx.lineTo(8, -2); ctx.lineTo(-3, -5); ctx.closePath(); ctx.fill();
      // Mỏ vàng nhọn 3D
      ctx.fillStyle = "#F59E0B"; ctx.strokeStyle = "#92400E"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(8, 1); ctx.lineTo(19, 5); ctx.lineTo(8, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    function drawPig(ctx, p) {
      if (p.dead) return;
      const r = p.r;
      const hurt = p.hp < p.maxHp * 0.65;
      ctx.save();
      ctx.translate(p.x, p.y);
      // Bóng mềm
      ctx.fillStyle = "rgba(15,23,42,0.22)";
      ctx.beginPath(); ctx.ellipse(0, r * 0.9, r * 0.85, 4, 0, 0, Math.PI * 2); ctx.fill();
      // Hai tai tròn
      ctx.fillStyle = "#65A30D"; ctx.strokeStyle = "#365314"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-r * 0.72, -r * 0.65, r * 0.28, 0, Math.PI * 2); ctx.arc(r * 0.72, -r * 0.65, r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Thân heo xanh 3D bóng mượt
      const pg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r * 1.1);
      pg.addColorStop(0, "#BEF264"); pg.addColorStop(0.5, "#84CC16"); pg.addColorStop(1, "#3F6212");
      ctx.fillStyle = pg; ctx.strokeStyle = "#365314"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Đôi mắt (chớp mắt tự nhiên!)
      const blinking = (p.blink % 3.6) > 3.45;
      if (blinking) {
        ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-r * 0.56, -2); ctx.lineTo(-r * 0.22, -2); ctx.moveTo(r * 0.22, -2); ctx.lineTo(r * 0.56, -2); ctx.stroke();
      } else {
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(-r * 0.42, -2, r * 0.26, 0, Math.PI * 2); ctx.arc(r * 0.42, -2, r * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0F172A";
        ctx.beginPath(); ctx.arc(-r * 0.46, -2, r * 0.11, 0, Math.PI * 2); ctx.arc(r * 0.38, -2, r * 0.11, 0, Math.PI * 2); ctx.fill();
      }
      // Mũi heo xanh lá sáng + 2 lỗ mũi đặc trưng
      ctx.fillStyle = "#A3E635"; ctx.strokeStyle = "#365314"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, 3, r * 0.44, r * 0.32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1A2E05";
      ctx.beginPath(); ctx.ellipse(-r * 0.16, 3, r * 0.09, r * 0.14, 0, 0, Math.PI * 2); ctx.ellipse(r * 0.16, 3, r * 0.09, r * 0.14, 0, 0, Math.PI * 2); ctx.fill();
      // Miếng băng cá nhân khi bị thương
      if (hurt) {
        ctx.fillStyle = "#FDE68A"; ctx.strokeStyle = "#B45309"; ctx.lineWidth = 1.2;
        ctx.save(); ctx.translate(-r * 0.42, -r * 0.48); ctx.rotate(-0.4);
        ctx.fillRect(-6, -2.5, 12, 5); ctx.strokeRect(-6, -2.5, 12, 5);
        ctx.restore();
      }
      // Mũ cối (Helmet Pig) hoặc Vương Miện Vàng (King Pig)!
      if (p.kind === "helmet") {
        const hg = ctx.createLinearGradient(-r, -r * 1.15, r, -r * 0.2);
        hg.addColorStop(0, "#94A3B8"); hg.addColorStop(0.5, "#64748B"); hg.addColorStop(1, "#334155");
        ctx.fillStyle = hg; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, -r * 0.3, r * 1.05, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (p.kind === "king") {
        ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#B45309"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-13, -r + 2); ctx.lineTo(-15, -r - 13); ctx.lineTo(-6, -r - 5);
        ctx.lineTo(0, -r - 16); ctx.lineTo(6, -r - 5); ctx.lineTo(15, -r - 13); ctx.lineTo(13, -r + 2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, -r - 5, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawBlock(ctx, b) {
      if (b.dead) return;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot || 0);
      const hw = b.w / 2, hh = b.h / 2;
      if (b.m === "wood") {
        const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
        g.addColorStop(0, "#F59E0B"); g.addColorStop(0.5, "#D97706"); g.addColorStop(1, "#92400E");
        ctx.fillStyle = g; ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-hw, -hh, b.w, b.h, 4); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(69,26,3,0.32)"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-hw + 4, 0); ctx.lineTo(hw - 4, 0); ctx.stroke();
      } else if (b.m === "ice") {
        const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
        g.addColorStop(0, "rgba(224,242,254,0.92)"); g.addColorStop(0.5, "rgba(56,189,248,0.8)"); g.addColorStop(1, "rgba(2,132,199,0.85)");
        ctx.fillStyle = g; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-hw, -hh, b.w, b.h, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.fillRect(-hw + 3, -hh + 3, Math.max(4, b.w * 0.28), Math.max(4, b.h - 6));
      } else if (b.m === "stone") {
        const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
        g.addColorStop(0, "#CBD5E1"); g.addColorStop(0.55, "#64748B"); g.addColorStop(1, "#334155");
        ctx.fillStyle = g; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(-hw, -hh, b.w, b.h, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(-hw + 3, -hh + 3, b.w - 6, 4);
      } else if (b.m === "tnt") {
        const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
        g.addColorStop(0, "#EF4444"); g.addColorStop(1, "#991B1B");
        ctx.fillStyle = g; ctx.strokeStyle = "#450A0A"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(-hw, -hh, b.w, b.h, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FEF08A"; ctx.fillRect(-hw + 2, -8, b.w - 4, 16);
        ctx.fillStyle = "#991B1B"; ctx.font = "900 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("TNT", 0, 1);
      }
      // Vết nứt khi khối bị hư hại
      if (b.hp < b.maxHp * 0.68) {
        ctx.strokeStyle = "rgba(15,23,42,0.75)"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-hw * 0.4, -hh * 0.4); ctx.lineTo(0, 0); ctx.lineTo(hw * 0.45, hh * 0.35);
        ctx.moveTo(0, 0); ctx.lineTo(-hw * 0.25, hh * 0.45);
        ctx.stroke();
      }
      ctx.restore();
    }

    function render(ctx) {
      ctx.save();
      if (shakeT > 0) {
        const mag = shakeT * 18;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }
      const sc = SCENES[sceneIdx] || SCENES[0];
      const bgPick = sceneIdx === 0 ? bgMeadow : bgPark;
      if (imgOk(bgPick)) {
        ctx.drawImage(bgPick, 0, 0, W, H);
        if (sc.tint) { ctx.fillStyle = sc.tint; ctx.fillRect(0, 0, W, H); }
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, sc.sky0); g.addColorStop(1, sc.sky1);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      // Tia nắng vàng volumetric nhẹ nhàng (ban ngày) hoặc sao đêm lấp lánh
      if (sceneIdx !== 2) {
        ctx.save(); ctx.globalCompositeOperation = "screen";
        const ray = ctx.createLinearGradient(40, 0, 260, H);
        ray.addColorStop(0, "rgba(255,251,210,0.2)"); ray.addColorStop(1, "rgba(255,251,210,0)");
        ctx.fillStyle = ray;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath(); ctx.moveTo(40 + i * 160, 0); ctx.lineTo(110 + i * 160, 0); ctx.lineTo(260 + i * 160, H); ctx.lineTo(180 + i * 160, H); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      } else {
        for (let i = 0; i < 24; i++) {
          ctx.fillStyle = `rgba(254,240,138,${0.4 + Math.sin(animT * 3 + i) * 0.45})`;
          ctx.beginPath(); ctx.arc((i * 79) % W, 24 + (i * 29) % 150, 1.8 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }
      }

      // Thảm cỏ 3D & đất nâu chắc chắn ở đáy
      const soilG = ctx.createLinearGradient(0, GROUND_Y, 0, H);
      soilG.addColorStop(0, "#78350F"); soilG.addColorStop(1, "#451A03");
      ctx.fillStyle = soilG; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      const grassG = ctx.createLinearGradient(0, GROUND_Y - 6, 0, GROUND_Y + 14);
      grassG.addColorStop(0, "#86EFAC"); grassG.addColorStop(0.5, "#22C55E"); grassG.addColorStop(1, "#15803D");
      ctx.fillStyle = grassG; ctx.fillRect(0, GROUND_Y - 4, W, 16);
      ctx.strokeStyle = "#14532D"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, GROUND_Y + 12); ctx.lineTo(W, GROUND_Y + 12); ctx.stroke();

      // Hàng chờ các chú chim xếp hàng phía sau ná gỗ (nhảy nhót vui nhộn!)
      queue.slice(0, 5).forEach((k, idx) => {
        const hop = Math.abs(Math.sin(animT * 3.8 + idx * 1.1)) * 6;
        drawBird(ctx, { kind: k, x: 96 - idx * 24, y: GROUND_Y - 14 - hop, r: 12, rot: 0 });
      });

      // Càng sau của Ná Gỗ 3D
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = "#451A03"; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(SLING_X, GROUND_Y); ctx.lineTo(SLING_X, SLING_Y + 28); ctx.lineTo(SLING_X + 12, SLING_Y - 4); ctx.stroke();
      ctx.strokeStyle = "#B45309"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(SLING_X, GROUND_Y); ctx.lineTo(SLING_X, SLING_Y + 28); ctx.lineTo(SLING_X + 12, SLING_Y - 4); ctx.stroke();

      // Dây chun sau
      if (state === "aim" && currentBird) {
        ctx.strokeStyle = "#3B1706"; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.moveTo(SLING_X + 12, SLING_Y - 2); ctx.lineTo(pullX, pullY); ctx.stroke();
      }

      // Quỹ đạo dự đoán đứt đoạn khi đang kéo ná!
      if (state === "aim" && dragging && currentBird) {
        const vx = (SLING_X - pullX) * 7.8;
        const vy = (SLING_Y - pullY) * 7.8;
        const dots = DIFFS[diffIdx].guideDots;
        for (let i = 1; i <= dots; i++) {
          const tt = i * 0.068;
          const px = pullX + vx * tt;
          const py = pullY + vy * tt + 0.5 * 520 * tt * tt;
          if (py > GROUND_Y) break;
          ctx.fillStyle = `rgba(255,255,255,${Math.max(0.25, 1 - i / (dots + 3))})`;
          ctx.strokeStyle = "rgba(15,23,42,0.5)"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(px, py, Math.max(2.5, 5.2 - i * 0.16), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }

      // Vệt bay chấm trắng
      trailDots.forEach((d) => {
        ctx.fillStyle = d.col;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      });

      // Chú chim trên ná hoặc đang bay
      if (state === "aim" && currentBird) {
        drawBird(ctx, { ...currentBird, x: pullX, y: pullY, rot: dragging ? Math.atan2(SLING_Y - pullY, SLING_X - pullX) * 0.35 : 0 });
      }
      activeBirds.forEach((b) => { if (b.life < 12) drawBird(ctx, b); });

      // Dây chun trước & Càng trước Ná Gỗ (đè lên chim cho cảm giác 3D thật!)
      if (state === "aim" && currentBird) {
        ctx.strokeStyle = "#451A03"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(SLING_X - 13, SLING_Y - 2); ctx.lineTo(pullX, pullY); ctx.stroke();
      }
      ctx.strokeStyle = "#451A03"; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(SLING_X, SLING_Y + 28); ctx.lineTo(SLING_X - 13, SLING_Y - 4); ctx.stroke();
      ctx.strokeStyle = "#D97706"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(SLING_X, SLING_Y + 28); ctx.lineTo(SLING_X - 13, SLING_Y - 4); ctx.stroke();

      // Pháo đài & Heo Xanh
      blocks.forEach((bl) => drawBlock(ctx, bl));
      pigs.forEach((p) => drawPig(ctx, p));

      // Sóng xung kích nổ + Mảnh vỡ + Điểm bay lên
      rings.forEach((rg) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, rg.life / rg.maxLife);
        ctx.strokeStyle = rg.col; ctx.lineWidth = 6 * (rg.life / rg.maxLife);
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });
      particles.forEach((pt) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0);
        ctx.fillStyle = pt.col;
        if (pt.rect) ctx.fillRect(-pt.r, -pt.r * 0.6, pt.r * 2, pt.r * 1.2);
        else { ctx.beginPath(); ctx.arc(0, 0, pt.r, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      popups.forEach((p) => {
        ctx.save(); ctx.globalAlpha = Math.min(1, p.life * 1.3);
        ctx.font = "900 20px sans-serif"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(p.txt, p.x, p.y);
        ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y);
        ctx.restore();
      });

      // Nhãn gợi ý chú chim hiện tại góc trên trái
      if (state === "aim" && currentBird) {
        const bm = BIRD_META[currentBird.kind];
        ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
        ctx.beginPath(); ctx.roundRect(14, 12, 340, 32, 999); ctx.fill();
        ctx.strokeStyle = "rgba(254, 240, 138, 0.65)"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#FEF9C3"; ctx.font = "800 12.5px sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.fillText(`${bm.emoji} ${bm.name}: ${bm.tip}`, 26, 28);
      }

      if (state === "win" || state === "lose") {
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)"; ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        if (state === "win") {
          const stars = queue.length >= 2 ? "⭐⭐⭐" : (queue.length >= 1 ? "⭐⭐" : "⭐");
          ctx.fillStyle = "#FDE047"; ctx.font = "900 42px sans-serif"; ctx.fillText(stars, W / 2, H / 2 - 78);
          ctx.fillStyle = "#FFFFFF"; ctx.font = "900 34px sans-serif"; ctx.fillText(`🎉 PHÁ SẬP ${LEVELS[lvlIdx].name.toUpperCase()}!`, W / 2, H / 2 - 26);
          ctx.fillStyle = "#4ADE80"; ctx.font = "900 22px sans-serif"; ctx.fillText(`Điểm của bé: ${score} ⭐  ·  Kỷ lục: ${best}`, W / 2, H / 2 + 16);
          ctx.fillStyle = "#BAE6FD"; ctx.font = "800 16px sans-serif"; ctx.fillText("Chạm màn hình hoặc bấm nút xanh để sang Pháo Đài tiếp theo!", W / 2, H / 2 + 54);
        } else {
          ctx.fillStyle = "#FCA5A5"; ctx.font = "900 34px sans-serif"; ctx.fillText("🐷 HEO XANH VẪN CÒN TRỐN KÌA!", W / 2, H / 2 - 26);
          ctx.fillStyle = "#FEF08A"; ctx.font = "900 20px sans-serif"; ctx.fillText(`Điểm hiện tại: ${score} ⭐`, W / 2, H / 2 + 14);
          ctx.fillStyle = "#BAE6FD"; ctx.font = "800 16px sans-serif"; ctx.fillText("Chạm màn hình để bắn lại phá sập pháo đài nào!", W / 2, H / 2 + 52);
        }
      }
      ctx.restore();
    }

    function syncHud() {
      const el = (s) => container.querySelector(s);
      const pigsLeft = pigs.filter((p) => !p.dead).length;
      if (el("#ab-score")) el("#ab-score").textContent = score;
      if (el("#ab-best")) el("#ab-best").textContent = best;
      if (el("#ab-pigs")) el("#ab-pigs").textContent = pigsLeft;
      if (el("#ab-birds")) el("#ab-birds").textContent = queue.length + (currentBird ? 1 : 0);
      const cta = el("#ab-cta");
      if (cta) {
        if (state === "win") cta.textContent = "🚩 SANG PHÁO ĐÀI TIẾP ➡️";
        else if (state === "lose") cta.textContent = "🔄 BẮN LẠI MÀN NÀY!";
        else if (state === "flying") cta.textContent = "⚡ KÍCH HOẠT CHIÊU ĐẶC BIỆT! (Space)";
        else cta.textContent = "🎯 BẮN NHANH (HOẶC KÉO NÁ BẰNG TAY)!";
      }
    }

    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.04, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;
      update(dt);
      if (ctx) render(ctx);
      rafId = requestAnimationFrame(loop);
    }

    function getPt(e) {
      const r = canvas.getBoundingClientRect();
      return [((e.clientX - r.left) / Math.max(1, r.width)) * W, ((e.clientY - r.top) / Math.max(1, r.height)) * H];
    }

    function renderShell() {
      const lvlOpts = LEVELS.map((lv, i) => `<option value="${i}"${i === lvlIdx ? " selected" : ""}>${lv.name}</option>`).join("");
      container.innerHTML = `<div class="k34-shell ap-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <select class="pr-select" id="ab-lvl-sel">${lvlOpts}</select>
            ${DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-ab="diff" data-i="${i}">${d.label}</button>`).join("")}
            ${SCENES.map((s, i) => `<button class="k34-btn${sceneIdx === i ? " is-primary" : ""}" data-ab="scene" data-i="${i}">${s.label}</button>`).join("")}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn aa-bgm-btn${SH.isGameBgmOn() ? " is-on" : ""}" data-ab="bgm">${SH.isGameBgmOn() ? "🔊 Nhạc" : "🔇 Tắt"}</button>
            <button class="k34-btn" data-ab="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-stage v9-frame-angry">
          <div class="v9-hud-ribbon is-angry">
            <span class="v9-pill">⭐ Điểm: <b id="ab-score">${score}</b></span>
            <span class="v9-pill is-hot">🐷 Heo còn: <b id="ab-pigs">${pigs.filter((p) => !p.dead).length}</b></span>
            <span class="v9-pill">🐦 Chim còn: <b id="ab-birds">${queue.length + (currentBird ? 1 : 0)}</b></span>
            <span class="v9-pill">🏆 Kỷ lục: <b id="ab-best">${best}</b></span>
          </div>
          <canvas id="ab-cv" width="${W}" height="${H}" class="v9-canvas"></canvas>
          <div class="v9-ctrl-bar">
            <button class="k34-btn is-primary v9-big-cta" id="ab-cta" data-ab="cta">🎯 BẮN NHANH (HOẶC KÉO NÁ BẰNG TAY)!</button>
            <button class="k34-btn v9-nav-btn" data-ab="next">🚩 Đổi Màn ➡️</button>
          </div>
        </div>
      </div>`;

      canvas = container.querySelector("#ab-cv");
      ctx = canvas.getContext("2d");

      const sel = container.querySelector("#ab-lvl-sel");
      if (sel) sel.onchange = () => { loadLevel(Number(sel.value) || 0, false); renderShell(); };

      canvas.onpointerdown = (e) => {
        e.preventDefault();
        if (state === "win") { loadLevel((lvlIdx + 1) % LEVELS.length, true); renderShell(); return; }
        if (state === "lose") { loadLevel(lvlIdx, false); renderShell(); return; }
        if (state === "flying") { triggerSkill(); return; }
        const [x, y] = getPt(e);
        if (x < W * 0.48) {
          dragging = true;
          updatePull(x, y);
          tone(soundOn(), 190, 260, 0.07, "sine", 0.08);
        }
      };
      const updatePull = (x, y) => {
        const dx = x - SLING_X, dy = y - SLING_Y;
        const d = Math.hypot(dx, dy);
        const cl = Math.min(MAX_PULL, d);
        const ang = Math.atan2(dy, dx);
        pullX = SLING_X + Math.cos(ang) * cl;
        pullY = Math.min(GROUND_Y - 18, SLING_Y + Math.sin(ang) * cl);
      };
      canvas.onpointermove = (e) => {
        if (!dragging) return;
        const [x, y] = getPt(e);
        updatePull(x, y);
      };
      const releasePull = () => {
        if (!dragging) return;
        dragging = false;
        const dx = SLING_X - pullX, dy = SLING_Y - pullY;
        if (Math.hypot(dx, dy) > 16) {
          launchBird(dx * 7.8, dy * 7.8);
        } else {
          pullX = SLING_X; pullY = SLING_Y;
        }
      };
      canvas.onpointerup = releasePull;
      canvas.onpointercancel = () => { dragging = false; pullX = SLING_X; pullY = SLING_Y; };
      syncHud();
    }

    container.onclick = (ev) => {
      const b = ev.target.closest("[data-ab]");
      if (!b) return;
      const a = b.dataset.ab;
      if (a === "diff") { diffIdx = Number(b.dataset.i) || 0; loadLevel(lvlIdx, false); renderShell(); }
      else if (a === "scene") { sceneIdx = Number(b.dataset.i) || 0; renderShell(); }
      else if (a === "cta") quickAimFire();
      else if (a === "next") { loadLevel((lvlIdx + 1) % LEVELS.length, false); renderShell(); }
      else if (a === "reset") { loadLevel(lvlIdx, false); renderShell(); }
      else if (a === "bgm") {
        SH.toggleGameBgm(helpers);
        if (window.KIDPLUS_ARCADE_AUDIO) {
          if (SH.isGameBgmOn()) window.KIDPLUS_ARCADE_AUDIO.start("mario_kingdom", helpers, SH.isGameBgmOn);
          else window.KIDPLUS_ARCADE_AUDIO.stop();
        }
        renderShell();
      }
    };

    const onKey = (e) => {
      if (e.code === "Space") { e.preventDefault(); quickAimFire(); }
      else if (e.code === "KeyR") { loadLevel(lvlIdx, false); renderShell(); }
    };
    window.addEventListener("keydown", onKey);

    SH.setCleanup(() => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
      SH.stopGameBgm();
      if (window.KIDPLUS_ARCADE_AUDIO) window.KIDPLUS_ARCADE_AUDIO.stop();
      container.onclick = null;
    });
    if (window.KIDPLUS_ARCADE_AUDIO) {
      SH.stopGameBgm();
      window.KIDPLUS_ARCADE_AUDIO.start("mario_kingdom", helpers, SH.isGameBgmOn);
    } else {
      SH.startGameBgm(helpers, "arcade");
    }
    loadLevel(0, false);
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  G.registerGame({
    id: "kids34_angry_birds",
    family: true,
    subject: "cungchoi",
    kind: "angry-birds",
    mechanic: "match",
    title: { vi: "Chim Nổi Giận · Bắn Ná 3D", en: "Angry Birds Slingshot 3D" },
    tag: { vi: "6 Pháo Đài · 4 Chim Chiêu · Nổ TNT 💥", en: "6 Castles · 4 Super Birds · TNT Physics" },
    desc: {
      vi: "Kéo ná cao su 3D bắn Chim Đỏ, Chim Vàng siêu tốc, Chim Bom nổ 360° & Chim Xanh tách 3 phá sập pháo đài Heo Xanh & thùng TNT!",
      en: "Pull the 3D slingshot & launch Red, Chuck, Bomb & Blues to smash wood, ice, stone & TNT pig fortresses!"
    },
    bg: "#DCFCE7",
    cardBg: "#F0FDF4",
    accent: "#EF4444",
    thumb: "/app/ui/scenes/bg_mario_kingdom_v12.jpg",
    cursor: "🐦"
  }, mountAngryBirds);
})();
