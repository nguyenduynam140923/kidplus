/* =====================================================================
   KIDPlus — 🚀 BẮN MÁY BAY CHIẾN CƠ KHÔNG GIAN (60FPS ARCADE SHOOTER)
   - 3 mức độ: Dễ (bé chơi vui 5 tim), Vừa (kinh điển), Khó (cao thủ!)
   - 3 Chiến cơ siêu ngầu: Chiến Cơ Xanh, Phượng Hoàng Đỏ, Kỳ Lân Cầu Vồng
   - Tự động bắn mượt, lái bằng ngón tay / chuột trực tiếp hoặc phím mũi tên
   - Nâng cấp đạn 1→2→3→5 tia, Khiên năng lượng, Hồi máu, Bom Siêu Thanh!
   - Đánh TRÙM UFO KHỔNG LỒ sau mỗi 3 đợt quái, hiệu ứng nổ pháo hoa 60fps!
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!REG || !SH) return;

  const BEST_KEY = "kidplus-space-shooter-best-v1";
  function loadBest() { try { return Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch { return 0; } }
  function saveBest(v) { try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) {} }

  let aCtx = null;
  function getCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!aCtx) aCtx = new AC();
    if (aCtx.state === "suspended") aCtx.resume().catch(() => {});
    return aCtx;
  }
  function sfxLaser(on) {
    if (!on) return;
    const ctx = getCtx(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(920, t); o.frequency.exponentialRampToValueAtTime(340, t + 0.065);
    g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.075);
  }
  function sfxBoom(on, big) {
    if (!on) return;
    const ctx = getCtx(); if (!ctx) return;
    const dur = big ? 0.36 : 0.14;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = big ? 620 : 1200;
    const g = ctx.createGain(); g.gain.value = big ? 0.32 : 0.18;
    src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start();
  }
  function sfxPower(on) {
    if (!on) return;
    const ctx = getCtx(); if (!ctx) return;
    let t = ctx.currentTime;
    [523, 659, 784, 1046].forEach((f) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.12);
      t += 0.065;
    });
  }

  const DIFFS = [
    { key: "easy",   label: "🐢 Dễ · Bé chơi",  hp: 5, eSpeed: 0.72, eFire: 0.55, spawnMs: 1150, dropRate: 0.34 },
    { key: "medium", label: "🌟 Vừa · Kinh điển", hp: 4, eSpeed: 1.0,  eFire: 1.0,  spawnMs: 840,  dropRate: 0.25 },
    { key: "hard",   label: "🔥 Khó · Cao thủ",  hp: 3, eSpeed: 1.28, eFire: 1.45, spawnMs: 640,  dropRate: 0.20 }
  ];
  const JETS = [
    { key: "blue",    shape: "viper",   label: "🚀 F-22 Tia Chớp",   body: "#38BDF8", wing: "#1D4ED8", accent: "#FEF08A", bullet: "#38BDF8" },
    { key: "red",     shape: "twin",    label: "🔥 Phượng Hoàng",    body: "#FB7185", wing: "#B91C1C", accent: "#FDE047", bullet: "#F97316" },
    { key: "gold",    shape: "forward", label: "⚡ Sấm Sét Vàng",    body: "#FACC15", wing: "#A16207", accent: "#FFFFFF", bullet: "#FDE047" },
    { key: "stealth", shape: "stealth", label: "💜 Bóng Ma Tím",     body: "#A855F7", wing: "#4C1D95", accent: "#F472B6", bullet: "#E879F9" },
    { key: "emerald", shape: "canard",  label: "🐉 Rồng Siêu Thanh", body: "#34D399", wing: "#047857", accent: "#A7F3D0", bullet: "#4ADE80" },
    { key: "rainbow", shape: "star",    label: "🌈 Cầu Vồng 7 Màu",  body: "#F472B6", wing: "#6366F1", accent: "#67E8F9", bullet: "#F472B6" }
  ];
  const WEAPONS = [
    { key: "spread",  label: "⚡ Đạn Quạt" },
    { key: "missile", label: "🚀 Tên Lửa Đuổi" },
    { key: "laser",   label: "🔦 Laser Xuyên" },
    { key: "wave",    label: "🌀 Sóng Năng Lượng" }
  ];
  const SCENES = [
    { key: "galaxy", label: "🌌 Ngân Hà",       c0: "#0B1120", c1: "#1E1B4B", c2: "#3B0764", p1: "/content/flashcards/tu-lieu/images/topics/Universe/Saturn.svg",  p2: "/content/flashcards/tu-lieu/images/topics/Universe/Earth.svg" },
    { key: "sky",    label: "☁️ Bầu Trời Xanh", c0: "#0284C7", c1: "#38BDF8", c2: "#BAE6FD", p1: "/content/flashcards/tu-lieu/images/topics/Universe/The Sun.svg", p2: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/hot air balloon.svg" },
    { key: "mars",   label: "🌋 Sao Hỏa Đỏ",    c0: "#270909", c1: "#7F1D1D", c2: "#C2410C", p1: "/content/flashcards/tu-lieu/images/topics/Universe/Mars.svg",    p2: "/content/flashcards/tu-lieu/images/topics/Universe/Comet.svg" }
  ];
  const SS_IMGS = new Map();
  function ssLoad(assetUrl, rel) {
    const s = assetUrl(rel);
    if (SS_IMGS.has(s)) return SS_IMGS.get(s);
    const im = new Image(); im.src = s; SS_IMGS.set(s, im); return im;
  }
  function ssOk(im) { return im && im.complete && im.naturalWidth > 0; }

  function mountSpaceShooter(container, helpers) {
    const W = 720, H = 500;
    const { assetUrl } = helpers;
    const artUfo = ssLoad(assetUrl, "/content/flashcards/tu-lieu/images/topics/Universe/flying saucer.svg");
    const artAst = ssLoad(assetUrl, "/content/flashcards/tu-lieu/images/topics/Universe/Asteroids.svg");
    const artDrone = ssLoad(assetUrl, "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/drone.svg");
    const artDragon = ssLoad(assetUrl, "/content/flashcards/tu-lieu/images/topics/Halloween/dragon.svg");
    const artStation = ssLoad(assetUrl, "/content/flashcards/tu-lieu/images/topics/Universe/space station.svg");
    const bgNebula = ssLoad(assetUrl, "/app/ui/scenes/bg_space_galaxy_v12.jpg");
    const bgSkyClouds = ssLoad(assetUrl, "/app/ui/scenes/bg_space_sky_v13.jpg");
    let diffIdx = 0;
    let jetIdx = 0;
    let weapIdx = 0;
    let sceneIdx = 0;
    let best = loadBest();
    let rafId = 0;
    let alive = true;
    let paused = false;
    let state = "play"; // "play" | "gameover"

    // Trạng thái trận đấu
    let player, bullets, eBullets, enemies, powerups, particles, popups, stars, score, wave, waveKills, boss, bossWarnT, novaFlash, keys, dragActive, dragX, dragY, lastTs, fireCd, spawnCd, holdDir, animT;

    function makeStars() {
      const arr = [];
      for (let i = 0; i < 95; i++) {
        arr.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.8 + Math.random() * 2.1,
          sp: 24 + Math.random() * 95,
          a: 0.35 + Math.random() * 0.65
        });
      }
      return arr;
    }

    function resetGame() {
      const df = DIFFS[diffIdx];
      player = { x: W / 2, y: H - 68, vx: 0, hp: df.hp, maxHp: df.hp, shield: 1, weapon: 2, bombs: 2, invuln: 1.2, muzzleT: 0 };
      bullets = []; eBullets = []; enemies = []; powerups = []; particles = []; popups = [];
      stars = makeStars();
      score = 0; wave = 1; waveKills = 0; animT = 0;
      boss = null; bossWarnT = 0; novaFlash = 0;
      keys = {}; dragActive = false; holdDir = 0;
      fireCd = 0; spawnCd = 0.45;
      paused = false; state = "play";
      player.trauma = 0; player.combo = 0; player.comboT = 0; player.rings = [];
      syncHud();
    }

    function addPopup(x, y, txt, col) {
      popups.push({ x, y, txt, col: col || "#FEF08A", life: 0.95, maxLife: 0.95 });
    }

    function addExplosion(x, y, col, cnt, bigRing) {
      const n = cnt || 20;
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = 55 + Math.random() * 250;
        particles.push({
          x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
          r: 2.4 + Math.random() * 5.2, life: 0.35 + Math.random() * 0.42, maxLife: 0.77,
          col: i % 4 === 0 ? "#FFFFFF" : (i % 4 === 1 ? "#FEF08A" : (i % 4 === 2 ? "#F97316" : col)),
          shard: i % 3 === 0, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 14
        });
      }
      if (bigRing && player && player.rings) {
        player.rings.push({ x, y, r: 8, maxR: bigRing, col: col || "#F97316", life: 0.34, maxLife: 0.34 });
      }
    }

    function spawnPowerup(x, y) {
      const roll = Math.random();
      let type = "weapon", ico = "⚡", lbl = "ĐẠN+", col = "#FACC15";
      if (roll < 0.36) { type = "weapon"; ico = "⚡"; lbl = "ĐẠN+"; col = "#FACC15"; }
      else if (roll < 0.58) { type = "shield"; ico = "🛡️"; lbl = "KHIÊN"; col = "#38BDF8"; }
      else if (roll < 0.75) { type = "hp"; ico = "❤️"; lbl = "+MÁU"; col = "#F43F5E"; }
      else if (roll < 0.90) { type = "bomb"; ico = "💥"; lbl = "+BOM"; col = "#F97316"; }
      else { type = "star"; ico = "⭐"; lbl = "+120"; col = "#A855F7"; }
      powerups.push({ x, y, vy: 112, type, ico, lbl, col, r: 20, phase: Math.random() * 6.28 });
    }

    function spawnEnemy() {
      const df = DIFFS[diffIdx];
      const pool = wave >= 2 ? ["scout", "ufo", "ace", "cruiser", "meteor"] : ["scout", "ufo", "ace", "meteor"];
      const kind = pool[Math.floor(Math.random() * pool.length)];
      const x = 52 + Math.random() * (W - 104);
      if (kind === "scout") {
        enemies.push({ kind, x, y: -34, r: 22, hp: 1, maxHp: 1, vy: (116 + wave * 8) * df.eSpeed, phase: Math.random() * 6, pts: 25, col: "#EF4444", shootCd: 2.1 / df.eFire, bank: 0, hitFlash: 0 });
      } else if (kind === "ufo") {
        enemies.push({ kind, x, y: -36, r: 25, hp: 2 + Math.floor(wave / 3), maxHp: 2 + Math.floor(wave / 3), vy: (82 + wave * 6) * df.eSpeed, phase: Math.random() * 6, pts: 45, col: "#A855F7", shootCd: 1.55 / df.eFire, bank: 0, hitFlash: 0 });
      } else if (kind === "ace") {
        const hp = 3 + Math.floor(wave / 3);
        enemies.push({ kind, x, y: -38, r: 24, hp, maxHp: hp, vy: (96 + wave * 7) * df.eSpeed, phase: Math.random() * 6, pts: 60, col: "#FACC15", shootCd: 1.4 / df.eFire, bank: 0, hitFlash: 0 });
      } else if (kind === "meteor") {
        enemies.push({ kind, x, y: -36, r: 24, hp: 2, maxHp: 2, vy: (128 + wave * 9) * df.eSpeed, vx: (Math.random() - 0.5) * 65, rot: 0, pts: 35, col: "#F97316", shootCd: 99, hitFlash: 0 });
      } else {
        const hp = 5 + Math.floor(wave / 2);
        enemies.push({ kind, x, y: -44, r: 33, hp, maxHp: hp, vy: (62 + wave * 4) * df.eSpeed, phase: 0, pts: 90, col: "#F43F5E", shootCd: 1.35 / df.eFire, bank: 0, hitFlash: 0 });
      }
    }

    function spawnBoss() {
      const df = DIFFS[diffIdx];
      const hp = Math.round((36 + wave * 14) * (diffIdx === 0 ? 0.72 : (diffIdx === 2 ? 1.25 : 1)));
      boss = { x: W / 2, y: -95, targetY: 98, r: 64, hp, maxHp: hp, vx: 118 * df.eSpeed, shootCd: 1.1, phase: 0, hitFlash: 0 };
      bossWarnT = 2.0;
      sfxBoom(helpers.soundOn(), true);
    }

    function triggerNovaBomb() {
      if (state !== "play" || paused || player.bombs <= 0) return;
      player.bombs--;
      novaFlash = 0.65;
      player.trauma = 0.9;
      if (player.rings) player.rings.push({ x: player.x, y: player.y, r: 22, maxR: 480, col: "#38BDF8", life: 0.65 });
      sfxBoom(helpers.soundOn(), true);
      eBullets = [];
      enemies.forEach((e) => {
        score += e.pts;
        waveKills++;
        addExplosion(e.x, e.y, e.col, 16);
      });
      enemies = [];
      if (boss) {
        boss.hp -= Math.max(10, Math.round(boss.maxHp * 0.28));
        addExplosion(boss.x, boss.y, "#FACC15", 28);
        if (boss.hp <= 0) defeatBoss();
      }
      syncHud();
    }

    function defeatBoss() {
      if (!boss) return;
      score += 300 + wave * 60;
      player.trauma = 0.85;
      if (player.rings) player.rings.push({ x: boss.x, y: boss.y, r: 30, maxR: 320, col: "#FDE047", life: 0.6 });
      addExplosion(boss.x, boss.y, "#F43F5E", 42);
      addExplosion(boss.x - 36, boss.y + 10, "#FACC15", 26);
      addExplosion(boss.x + 36, boss.y + 10, "#38BDF8", 26);
      spawnPowerup(boss.x - 24, boss.y);
      spawnPowerup(boss.x + 24, boss.y);
      sfxBoom(helpers.soundOn(), true);
      sfxPower(helpers.soundOn());
      boss = null;
      wave++;
      waveKills = 0;
      SH.markLevelDone(helpers.activeId, "kids34_space_shooter", "wave_" + wave);
      if (score > best) { best = score; saveBest(best); }
      syncHud();
    }

    function hitPlayer() {
      if (player.invuln > 0) return;
      if (player.shield > 0) {
        player.shield--;
        player.invuln = 1.2;
        addExplosion(player.x, player.y, "#38BDF8", 20);
        sfxBoom(helpers.soundOn(), false);
        syncHud();
        return;
      }
      player.hp--;
      player.invuln = 1.5;
      player.trauma = 0.6;
      player.combo = 0;
      player.weapon = Math.max(1, player.weapon - 1);
      addExplosion(player.x, player.y, "#EF4444", 24);
      sfxBoom(helpers.soundOn(), true);
      if (player.hp <= 0) {
        state = "gameover";
        if (score > best) { best = score; saveBest(best); }
        SH.markLevelDone(helpers.activeId, "kids34_space_shooter", "played");
      }
      syncHud();
    }

    function firePlayerBullets() {
      const jet = JETS[jetIdx];
      const wMode = WEAPONS[weapIdx].key;
      const w = player.weapon;
      const x = player.x, y = player.y - 28;
      player.muzzleT = 0.08;
      const rbCol = (k) => jet.key === "rainbow" ? ["#EF4444", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"][(Math.floor(animT * 10) + k) % 6] : jet.bullet;
      const pushB = (bx, by, vx, vy, opts) => bullets.push({
        x: bx, y: by, vx, vy,
        r: (opts && opts.r) || 6,
        col: (opts && opts.col) || rbCol(0),
        style: (opts && opts.style) || wMode,
        dmg: (opts && opts.dmg) || 1,
        pierce: (opts && opts.pierce) || 0,
        hitSet: new Set()
      });

      if (wMode === "missile") {
        pushB(x - 16, y + 6, -45, -420, { style: "missile", r: 7, col: "#F97316", dmg: 1.6 });
        pushB(x + 16, y + 6, 45, -420, { style: "missile", r: 7, col: "#F97316", dmg: 1.6 });
        if (w >= 2) pushB(x, y - 4, 0, -640, { style: "spread", r: 5.5, col: rbCol(1), dmg: 1 });
        if (w >= 4) {
          pushB(x - 28, y + 12, -110, -390, { style: "missile", r: 7, col: "#FACC15", dmg: 1.6 });
          pushB(x + 28, y + 12, 110, -390, { style: "missile", r: 7, col: "#FACC15", dmg: 1.6 });
        }
      } else if (wMode === "laser") {
        const pCnt = w >= 4 ? 3 : 2;
        pushB(x, y - 10, 0, -820, { style: "laser", r: 7 + w, col: rbCol(0), dmg: 1.35 + w * 0.15, pierce: pCnt });
        if (w >= 3) {
          pushB(x - 18, y + 4, 0, -780, { style: "laser", r: 6, col: rbCol(2), dmg: 1.1, pierce: 1 });
          pushB(x + 18, y + 4, 0, -780, { style: "laser", r: 6, col: rbCol(3), dmg: 1.1, pierce: 1 });
        }
      } else if (wMode === "wave") {
        pushB(x, y - 6, 0, -560, { style: "wave", r: 16 + w * 4, col: rbCol(0), dmg: 1.5 + w * 0.2, pierce: 1 });
        if (w >= 3) {
          pushB(x - 20, y + 6, -120, -520, { style: "spread", r: 5.5, col: rbCol(2) });
          pushB(x + 20, y + 6, 120, -520, { style: "spread", r: 5.5, col: rbCol(3) });
        }
      } else {
        if (w === 1) {
          pushB(x, y, 0, -610, { col: rbCol(0) });
        } else if (w === 2) {
          pushB(x - 14, y + 4, 0, -620, { col: rbCol(0) });
          pushB(x + 14, y + 4, 0, -620, { col: rbCol(1) });
        } else if (w === 3) {
          pushB(x, y - 6, 0, -640, { col: "#FEF08A" });
          pushB(x - 16, y + 6, -95, -600, { col: rbCol(1) });
          pushB(x + 16, y + 6, 95, -600, { col: rbCol(2) });
        } else if (w === 4) {
          pushB(x, y - 8, 0, -660, { col: "#FEF08A" });
          pushB(x - 14, y + 4, -65, -630, { col: rbCol(1) });
          pushB(x + 14, y + 4, 65, -630, { col: rbCol(2) });
          pushB(x - 24, y + 10, -165, -580, { col: rbCol(3) });
          pushB(x + 24, y + 10, 165, -580, { col: rbCol(4) });
        } else {
          [-210, -135, -65, 0, 65, 135, 210].forEach((vx, idx) => {
            pushB(x + (idx - 3) * 7, y + Math.abs(idx - 3) * 3, vx, -650 + Math.abs(idx - 3) * 20, { col: rbCol(idx) });
          });
        }
      }
      sfxLaser(helpers.soundOn());
    }

    function update(dt) {
      if (paused || state !== "play") return;
      animT += dt;
      const df = DIFFS[diffIdx];

      stars.forEach((s) => {
        s.y += s.sp * dt;
        if (s.y > H) { s.y = -4; s.x = Math.random() * W; }
      });

      if (player.invuln > 0) player.invuln -= dt;
      if (player.muzzleT > 0) player.muzzleT -= dt;
      if (player.trauma > 0) player.trauma = Math.max(0, player.trauma - dt * 1.9);
      if (player.comboT > 0) { player.comboT -= dt; if (player.comboT <= 0) { player.combo = 0; syncHud(); } }
      if (player.rings) {
        for (let i = player.rings.length - 1; i >= 0; i--) {
          const rg = player.rings[i]; rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 10); rg.life -= dt;
          if (rg.life <= 0) player.rings.splice(i, 1);
        }
      }
      for (let i = popups.length - 1; i >= 0; i--) {
        popups[i].y -= 38 * dt; popups[i].life -= dt;
        if (popups[i].life <= 0) popups.splice(i, 1);
      }
      if (bossWarnT > 0) bossWarnT -= dt;
      if (novaFlash > 0) novaFlash -= dt;

      // Điều khiển chiến cơ mượt kèm nghiêng cánh 3D thật khi rẽ trái/phải!
      const prevX = player.x;
      const sp = 410;
      if (dragActive) {
        player.x += (dragX - player.x) * Math.min(1, dt * 16);
        player.y += (dragY - player.y) * Math.min(1, dt * 16);
      } else {
        let dx = holdDir, dy = 0;
        if (keys.ArrowLeft || keys.KeyA) dx -= 1;
        if (keys.ArrowRight || keys.KeyD) dx += 1;
        if (keys.ArrowUp || keys.KeyW) dy -= 1;
        if (keys.ArrowDown || keys.KeyS) dy += 1;
        player.x += dx * sp * dt;
        player.y += dy * sp * dt;
      }
      player.x = Math.max(32, Math.min(W - 32, player.x));
      const velX = (player.x - prevX) / Math.max(0.008, dt);
      const targetBank = Math.max(-0.34, Math.min(0.34, velX / 900));
      player.bank = (player.bank || 0) + (targetBank - (player.bank || 0)) * Math.min(1, dt * 14);
      // Hạt vệt khói phản lực ở 2 đầu cánh & ống xả động cơ
      if (Math.random() < 0.65) {
        particles.push({
          x: player.x + (Math.random() < 0.5 ? -8 : 8), y: player.y + 26,
          vx: (Math.random() - 0.5) * 18, vy: 110 + Math.random() * 55,
          r: 2.6 + Math.random() * 2.2, life: 0.22, maxLife: 0.22, col: "#38BDF8"
        });
      }
      player.y = Math.max(60, Math.min(H - 36, player.y));

      // Tự động bắn
      fireCd -= dt;
      if (fireCd <= 0) {
        firePlayerBullets();
        fireCd = Math.max(0.13, 0.21 - player.weapon * 0.015);
      }

      // Sinh quái / Trùm UFO mỗi 3 wave
      if (!boss) {
        spawnCd -= dt;
        if (spawnCd <= 0 && enemies.length < 10) {
          spawnEnemy();
          spawnCd = Math.max(0.32, (df.spawnMs / 1000) - wave * 0.04);
        }
        const needKills = 10 + wave * 3;
        if (waveKills >= needKills) {
          if (wave % 2 === 0) spawnBoss();
          else { wave++; waveKills = 0; syncHud(); }
        }
      } else {
        boss.phase += dt * 2.2;
        if (boss.y < boss.targetY) boss.y += 95 * dt;
        else {
          boss.x += boss.vx * dt;
          if (boss.x < 78 || boss.x > W - 78) boss.vx = -boss.vx;
          boss.shootCd -= dt;
          if (boss.shootCd <= 0) {
            const count = diffIdx === 0 ? 3 : (diffIdx === 1 ? 5 : 7);
            for (let i = 0; i < count; i++) {
              const ang = Math.PI * 0.25 + (Math.PI * 0.5 * i) / Math.max(1, count - 1);
              eBullets.push({ x: boss.x, y: boss.y + 26, vx: Math.cos(ang) * 195 * df.eSpeed, vy: Math.sin(ang) * 195 * df.eSpeed, r: 7, col: "#F43F5E" });
            }
            boss.shootCd = Math.max(0.8, 1.55 / df.eFire);
          }
        }
      }

      // Cập nhật đạn người chơi (hỗ trợ Tên Lửa Đuổi tự tìm mục tiêu & Laser xuyên giáp!)
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        if (b.style === "missile") {
          let tgt = boss;
          if (!tgt && enemies.length) {
            let bestD = 9999;
            enemies.forEach((en) => {
              if (en.y > 0 && en.y < b.y + 40) {
                const dd = Math.hypot(en.x - b.x, en.y - b.y);
                if (dd < bestD) { bestD = dd; tgt = en; }
              }
            });
          }
          if (tgt) {
            const ang = Math.atan2(tgt.y - b.y, tgt.x - b.x);
            const spd = 560;
            b.vx += (Math.cos(ang) * spd - b.vx) * Math.min(1, dt * 7.5);
            b.vy += (Math.sin(ang) * spd - b.vy) * Math.min(1, dt * 7.5);
          } else {
            b.vy = Math.max(-620, b.vy - 360 * dt);
          }
          if (Math.random() < 0.75) {
            particles.push({ x: b.x, y: b.y + 8, vx: (Math.random() - 0.5) * 28, vy: 50, r: 2.6, life: 0.2, maxLife: 0.2, col: Math.random() < 0.5 ? "#FEF08A" : "#F97316" });
          }
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y < -25 || b.x < -25 || b.x > W + 25) { bullets.splice(i, 1); continue; }
        let removeB = false;
        if (boss && !b.hitSet.has(boss) && Math.hypot(b.x - boss.x, b.y - boss.y) < boss.r + b.r) {
          boss.hp -= b.dmg || 1;
          boss.hitFlash = 0.08;
          addExplosion(b.x, b.y, "#FDE047", 6);
          if (boss.hp <= 0) defeatBoss();
          bullets.splice(i, 1);
          continue;
        }
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          if (b.hitSet.has(e)) continue;
          if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r) {
            e.hp -= b.dmg || 1;
            e.hitFlash = 0.09;
            b.hitSet.add(e);
            addExplosion(b.x, b.y, e.col, 6);
            if (e.hp <= 0) {
              player.combo = (player.combo || 0) + 1;
              player.comboT = 2.6;
              const mult = player.combo >= 8 ? 3 : (player.combo >= 4 ? 2 : 1);
              const gained = e.pts * mult;
              score += gained;
              waveKills++;
              if (score > best) { best = score; saveBest(best); }
              addExplosion(e.x, e.y, e.col, e.kind === "cruiser" ? 28 : 18, e.kind === "cruiser" ? 72 : 44);
              addPopup(e.x, e.y - 10, mult > 1 ? `+${gained} 🔥x${mult}` : `+${gained}`, mult > 1 ? "#FDE047" : "#FFFFFF");
              player.trauma = Math.min(0.45, (player.trauma || 0) + (e.kind === "cruiser" ? 0.25 : 0.08));
              sfxBoom(helpers.soundOn(), e.kind === "cruiser");
              if (Math.random() < df.dropRate) spawnPowerup(e.x, e.y);
              enemies.splice(j, 1);
              syncHud();
            }
            if (b.pierce > 0) { b.pierce--; }
            else { removeB = true; break; }
          }
        }
        if (removeB) bullets.splice(i, 1);
      }

      // Cập nhật máy bay địch + độ nghiêng cánh + khói cháy khi bị hư hại!
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        const prevEx = e.x;
        if (e.hitFlash > 0) e.hitFlash -= dt;
        e.y += e.vy * dt;
        if (e.kind === "scout") { e.phase += dt * 4; e.x += Math.sin(e.phase) * 125 * dt; }
        else if (e.kind === "ufo") { e.phase += dt * 2.6; e.x += Math.cos(e.phase) * 92 * dt; }
        else if (e.kind === "ace") { e.phase += dt * 3.2; e.x += Math.sin(e.phase) * 145 * dt; }
        else if (e.kind === "meteor") {
          e.x += (e.vx || 0) * dt; e.rot += dt * 3;
          if (Math.random() < 0.7) particles.push({ x: e.x + (Math.random() - 0.5) * 14, y: e.y - 14, vx: (Math.random() - 0.5) * 24, vy: -70, r: 3.5 + Math.random() * 3, life: 0.28, maxLife: 0.28, col: Math.random() < 0.5 ? "#F97316" : "#FEF08A" });
        }
        e.bank = Math.max(-0.35, Math.min(0.35, (e.x - prevEx) / Math.max(0.01, dt) / 480));
        e.x = Math.max(28, Math.min(W - 28, e.x));
        if (e.maxHp >= 3 && e.hp <= e.maxHp * 0.5 && Math.random() < 0.35) {
          particles.push({ x: e.x + (Math.random() - 0.5) * 16, y: e.y - 10, vx: (Math.random() - 0.5) * 30, vy: -45, r: 4, life: 0.35, maxLife: 0.35, col: Math.random() < 0.5 ? "#F97316" : "#475569" });
        }
        if (e.y > H + 46) { enemies.splice(i, 1); continue; }
        e.shootCd -= dt;
        if (e.shootCd <= 0 && e.y > 20 && e.y < H - 140) {
          if (e.kind === "ace") {
            const ang = Math.atan2(player.y - e.y, player.x - e.x);
            [-0.14, 0.14].forEach((off) => {
              eBullets.push({ x: e.x, y: e.y + 18, vx: Math.cos(ang + off) * 235 * df.eSpeed, vy: Math.sin(ang + off) * 235 * df.eSpeed, r: 5.5, col: "#FACC15" });
            });
          } else if (e.kind === "cruiser") {
            [-14, 14].forEach((ox) => {
              eBullets.push({ x: e.x + ox, y: e.y + 22, vx: ox * 1.4, vy: (210 + wave * 12) * df.eSpeed, r: 6.5, col: "#FB7185" });
            });
          } else {
            eBullets.push({ x: e.x, y: e.y + 18, vx: 0, vy: (210 + wave * 12) * df.eSpeed, r: 6, col: "#FB7185" });
          }
          e.shootCd = (2.0 + Math.random() * 1.1) / df.eFire;
        }
        if (Math.hypot(e.x - player.x, e.y - player.y) < e.r + 22) {
          addExplosion(e.x, e.y, e.col, 18, 48);
          enemies.splice(i, 1);
          hitPlayer();
        }
      }
      if (boss && boss.hitFlash > 0) boss.hitFlash -= dt;
      if (boss && boss.hp < boss.maxHp * 0.5 && Math.random() < 0.45) {
        particles.push({ x: boss.x + (Math.random() - 0.5) * 90, y: boss.y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 40, vy: -55, r: 5, life: 0.42, maxLife: 0.42, col: Math.random() < 0.5 ? "#EF4444" : "#FDE047" });
      }

      // Cập nhật đạn địch
      for (let i = eBullets.length - 1; i >= 0; i--) {
        const b = eBullets[i];
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y > H + 15 || b.x < -15 || b.x > W + 15) { eBullets.splice(i, 1); continue; }
        if (Math.hypot(b.x - player.x, b.y - player.y) < b.r + 18) {
          eBullets.splice(i, 1);
          hitPlayer();
        }
      }

      // Cập nhật vật phẩm nâng cấp
      for (let i = powerups.length - 1; i >= 0; i--) {
        const p = powerups[i];
        p.y += p.vy * dt;
        if (p.y > H + 25) { powerups.splice(i, 1); continue; }
        if (Math.hypot(p.x - player.x, p.y - player.y) < p.r + 26) {
          if (p.type === "weapon") { player.weapon = Math.min(5, player.weapon + 1); addPopup(player.x, player.y - 36, `⚡ ĐẠN CẤP ${player.weapon}!`, "#FDE047"); }
          else if (p.type === "shield") { player.shield = Math.min(2, player.shield + 1); addPopup(player.x, player.y - 36, "🛡️ KHIÊN PLASMA!", "#38BDF8"); }
          else if (p.type === "hp") { player.hp = Math.min(player.maxHp, player.hp + 1); addPopup(player.x, player.y - 36, "❤️ +1 TIM!", "#FB7185"); }
          else if (p.type === "bomb") { player.bombs = Math.min(5, player.bombs + 1); addPopup(player.x, player.y - 36, "💥 +1 BOM NOVA!", "#FB923C"); }
          else { score += 120; addPopup(player.x, player.y - 36, "⭐ +120!", "#C084FC"); }
          sfxPower(helpers.soundOn());
          addExplosion(p.x, p.y, p.col, 14, 52);
          powerups.splice(i, 1);
          syncHud();
        }
      }

      // Cập nhật hạt nổ & mảnh kim loại văng xoay
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.vr) p.rot = (p.rot || 0) + p.vr * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
    }

    function drawFighter(ctx, x, y, jet) {
      const bank = player.bank || 0;
      const rollScale = 1 - Math.abs(bank) * 0.42;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(bank * 0.65);
      ctx.scale(rollScale, 1);
      if (player.invuln > 0 && Math.floor(player.invuln * 16) % 2 === 0) ctx.globalAlpha = 0.45;

      const flH = 22 + Math.random() * 15;
      const thrOffsets = jet.shape === "twin" ? [-15, 15] : [-9, 9];
      thrOffsets.forEach((nx) => {
        const fg = ctx.createLinearGradient(nx, 20, nx, 24 + flH);
        fg.addColorStop(0, "#FFFFFF"); fg.addColorStop(0.32, "#FEF08A"); fg.addColorStop(0.7, jet.bullet); fg.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.moveTo(nx - 5.5, 21); ctx.lineTo(nx, 26 + flH); ctx.lineTo(nx + 5.5, 21); ctx.closePath(); ctx.fill();
      });

      if (player.muzzleT > 0) {
        ctx.save(); ctx.globalCompositeOperation = "screen";
        const mf = ctx.createRadialGradient(0, -32, 2, 0, -32, 24);
        mf.addColorStop(0, "#FFFFFF"); mf.addColorStop(0.45, jet.bullet); mf.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = mf; ctx.beginPath(); ctx.arc(0, -32, 24, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      ctx.shadowColor = "rgba(15, 23, 42, 0.55)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 8;
      const wg = ctx.createLinearGradient(-40, 0, 40, 20);
      wg.addColorStop(0, jet.wing); wg.addColorStop(0.5, jet.body); wg.addColorStop(1, jet.wing);
      ctx.fillStyle = wg; ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2;

      if (jet.shape === "stealth") {
        ctx.beginPath();
        ctx.moveTo(0, -34); ctx.lineTo(42, 16); ctx.lineTo(28, 24); ctx.lineTo(14, 14);
        ctx.lineTo(0, 24); ctx.lineTo(-14, 14); ctx.lineTo(-28, 24); ctx.lineTo(-42, 16);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (jet.shape === "forward") {
        ctx.beginPath();
        ctx.moveTo(0, -20); ctx.lineTo(40, -6); ctx.lineTo(34, 10); ctx.lineTo(12, 16);
        ctx.lineTo(-12, 16); ctx.lineTo(-34, 10); ctx.lineTo(-40, -6);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = jet.wing;
        ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(20, 26); ctx.lineTo(-20, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (jet.shape === "twin") {
        ctx.beginPath();
        ctx.moveTo(0, -16); ctx.lineTo(40, 12); ctx.lineTo(36, 20); ctx.lineTo(-36, 20); ctx.lineTo(-40, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
        [-15, 15].forEach((tx) => {
          ctx.fillStyle = jet.body;
          ctx.beginPath(); ctx.moveTo(tx, -34); ctx.lineTo(tx + 7, 22); ctx.lineTo(tx - 7, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
        });
      } else {
        ctx.fillStyle = jet.wing;
        ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(22, 24); ctx.lineTo(16, 27); ctx.lineTo(-16, 27); ctx.lineTo(-22, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
        if (jet.shape === "canard") {
          ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(20, -12); ctx.lineTo(-20, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(0, -18); ctx.lineTo(38, 14); ctx.lineTo(34, 21); ctx.lineTo(11, 13);
        ctx.lineTo(-11, 13); ctx.lineTo(-34, 21); ctx.lineTo(-38, 14); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }

      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(-20, -2, 4, 14); ctx.fillRect(16, -2, 4, 14);
      ctx.fillStyle = jet.accent;
      ctx.beginPath(); ctx.arc(-18, -3, 3, 0, Math.PI * 2); ctx.arc(18, -3, 3, 0, Math.PI * 2); ctx.fill();

      const bg = ctx.createLinearGradient(-12, -36, 12, 24);
      bg.addColorStop(0, "#FFFFFF"); bg.addColorStop(0.35, jet.body); bg.addColorStop(1, jet.wing);
      ctx.fillStyle = bg; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -38); ctx.quadraticCurveTo(13, -12, 11, 22); ctx.lineTo(-11, 22); ctx.quadraticCurveTo(-13, -12, 0, -38);
      ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

      const cg = ctx.createLinearGradient(-5, -18, 5, 2);
      cg.addColorStop(0, "#FFFFFF"); cg.addColorStop(0.45, "#38BDF8"); cg.addColorStop(1, "#0369A1");
      ctx.fillStyle = cg; ctx.strokeStyle = "#E0F2FE"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, -10, 5.8, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath(); ctx.ellipse(-2, -14, 1.8, 4.5, -0.15, 0, Math.PI * 2); ctx.fill();

      if (player.shield > 0) {
        ctx.scale(1 / rollScale, 1);
        ctx.strokeStyle = "rgba(56,189,248,0.92)";
        ctx.fillStyle = "rgba(56,189,248,0.18)";
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    function drawEnemy(ctx, e) {
      ctx.save();
      ctx.translate(e.x, e.y);
      const flash = e.hitFlash > 0;

      if (e.kind === "meteor") {
        ctx.rotate(e.rot || 0);
        const mg = ctx.createRadialGradient(-6, -6, 3, 0, 0, e.r * 1.1);
        mg.addColorStop(0, flash ? "#FFFFFF" : "#78350F");
        mg.addColorStop(0.55, flash ? "#FEF08A" : "#451A03");
        mg.addColorStop(1, "#1C0A00");
        ctx.fillStyle = mg; ctx.strokeStyle = "#F97316"; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-e.r * 0.9, -e.r * 0.2); ctx.lineTo(-e.r * 0.45, -e.r * 0.92);
        ctx.lineTo(e.r * 0.35, -e.r * 0.84); ctx.lineTo(e.r * 0.95, -e.r * 0.15);
        ctx.lineTo(e.r * 0.62, e.r * 0.82); ctx.lineTo(-e.r * 0.38, e.r * 0.9);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(2, 0); ctx.lineTo(-4, 12); ctx.moveTo(2, 0); ctx.lineTo(12, -4); ctx.stroke();
      } else {
        const bnk = e.bank || 0;
        ctx.rotate(bnk * 0.65);
        ctx.scale(1 - Math.abs(bnk) * 0.35, 1);

        const fl = 12 + Math.random() * 10;
        const eThr = e.kind === "cruiser" ? [-16, 16] : [-7, 7];
        eThr.forEach((nx) => {
          const fg = ctx.createLinearGradient(nx, -18, nx, -18 - fl);
          fg.addColorStop(0, "#FFFFFF"); fg.addColorStop(0.4, "#FDE047"); fg.addColorStop(1, "rgba(239,68,68,0)");
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.moveTo(nx - 4, -17); ctx.lineTo(nx, -20 - fl); ctx.lineTo(nx + 4, -17); ctx.closePath(); ctx.fill();
        });

        ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 6;
        if (e.kind === "scout") {
          const wg = ctx.createLinearGradient(-26, -12, 26, 16);
          wg.addColorStop(0, flash ? "#FFFFFF" : "#7F1D1D"); wg.addColorStop(0.5, flash ? "#FEF08A" : "#EF4444"); wg.addColorStop(1, flash ? "#FFFFFF" : "#7F1D1D");
          ctx.fillStyle = wg; ctx.strokeStyle = "#FCA5A5"; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, 24); ctx.lineTo(26, -10); ctx.lineTo(20, -18); ctx.lineTo(7, -8);
          ctx.lineTo(-7, -8); ctx.lineTo(-20, -18); ctx.lineTo(-26, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
          const bg = ctx.createLinearGradient(-7, -18, 7, 24);
          bg.addColorStop(0, "#334155"); bg.addColorStop(0.5, flash ? "#FFFFFF" : "#DC2626"); bg.addColorStop(1, "#450A0A");
          ctx.fillStyle = bg;
          ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(8, -16); ctx.lineTo(-8, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#4ADE80"; ctx.beginPath(); ctx.ellipse(0, 5, 3.6, 7.5, 0, 0, Math.PI * 2); ctx.fill();
        } else if (e.kind === "ufo") {
          const sg = ctx.createLinearGradient(-32, -16, 32, 16);
          sg.addColorStop(0, flash ? "#FFFFFF" : "#3B0764"); sg.addColorStop(0.5, flash ? "#FEF08A" : "#9333EA"); sg.addColorStop(1, flash ? "#FFFFFF" : "#1E1B4B");
          ctx.fillStyle = sg; ctx.strokeStyle = "#E9D5FF"; ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(0, 24); ctx.lineTo(32, -6); ctx.lineTo(24, -18); ctx.lineTo(10, -10);
          ctx.lineTo(0, -18); ctx.lineTo(-10, -10); ctx.lineTo(-24, -18); ctx.lineTo(-32, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = "#F472B6"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-8, 6); ctx.moveTo(22, -6); ctx.lineTo(8, 6); ctx.stroke();
          ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(0, 6, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-1.5, 4.5, 2, 0, Math.PI * 2); ctx.fill();
        } else if (e.kind === "ace") {
          const ag = ctx.createLinearGradient(-30, -18, 30, 18);
          ag.addColorStop(0, "#0F172A"); ag.addColorStop(0.5, flash ? "#FFFFFF" : "#334155"); ag.addColorStop(1, "#0F172A");
          ctx.fillStyle = ag; ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, 28); ctx.lineTo(12, 4); ctx.lineTo(30, 14); ctx.lineTo(26, -8);
          ctx.lineTo(9, -18); ctx.lineTo(-9, -18); ctx.lineTo(-26, -8); ctx.lineTo(-30, 14); ctx.lineTo(-12, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.ellipse(0, 4, 4.2, 9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FEF9C3"; ctx.beginPath(); ctx.ellipse(-1.5, 1, 1.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          const cg = ctx.createLinearGradient(-42, -20, 42, 24);
          cg.addColorStop(0, flash ? "#FFFFFF" : "#1E293B"); cg.addColorStop(0.5, flash ? "#FEF08A" : "#64748B"); cg.addColorStop(1, flash ? "#FFFFFF" : "#1E293B");
          ctx.fillStyle = cg; ctx.strokeStyle = "#F43F5E"; ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(0, 28); ctx.lineTo(42, -4); ctx.lineTo(38, -18); ctx.lineTo(18, -14);
          ctx.lineTo(12, -24); ctx.lineTo(-12, -24); ctx.lineTo(-18, -14); ctx.lineTo(-38, -18); ctx.lineTo(-42, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#991B1B";
          ctx.fillRect(-20, -14, 8, 32); ctx.fillRect(12, -14, 8, 32);
          ctx.fillStyle = "#EF4444"; ctx.shadowColor = "#EF4444"; ctx.shadowBlur = 12;
          ctx.beginPath(); ctx.arc(0, 4, 7 + Math.sin(animT * 10) * 1.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(0, 4, 3.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      }

      if (e.maxHp > 1 && e.hp < e.maxHp) {
        ctx.rotate(-(e.bank || 0) * 0.65);
        ctx.fillStyle = "rgba(15,23,42,0.75)"; ctx.fillRect(-22, -e.r - 14, 44, 6);
        ctx.fillStyle = "#4ADE80"; ctx.fillRect(-21, -e.r - 13, 42 * Math.max(0, e.hp / e.maxHp), 4);
      }
      ctx.restore();
    }

    function drawBoss(ctx, b) {
      ctx.save();
      ctx.translate(b.x, b.y);
      const flash = b.hitFlash > 0;
      [-58, -24, 24, 58].forEach((tx) => {
        const fl = 20 + Math.random() * 14;
        const fg = ctx.createLinearGradient(tx, -34, tx, -34 - fl);
        fg.addColorStop(0, "#FFFFFF"); fg.addColorStop(0.4, "#F59E0B"); fg.addColorStop(1, "rgba(239,68,68,0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.moveTo(tx - 6, -34); ctx.lineTo(tx, -36 - fl); ctx.lineTo(tx + 6, -34); ctx.closePath(); ctx.fill();
      });
      ctx.shadowColor = "rgba(239, 68, 68, 0.55)"; ctx.shadowBlur = 22;
      const hull = ctx.createLinearGradient(-88, -36, 88, 48);
      hull.addColorStop(0, flash ? "#FFFFFF" : "#1E293B");
      hull.addColorStop(0.35, flash ? "#FEF08A" : "#475569");
      hull.addColorStop(0.65, flash ? "#FEF08A" : "#334155");
      hull.addColorStop(1, flash ? "#FFFFFF" : "#0F172A");
      ctx.fillStyle = hull; ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 52); ctx.lineTo(28, 28); ctx.lineTo(88, 12); ctx.lineTo(78, -26);
      ctx.lineTo(38, -36); ctx.lineTo(-38, -36); ctx.lineTo(-78, -26); ctx.lineTo(-88, 12); ctx.lineTo(-28, 28);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#DC2626";
      ctx.beginPath(); ctx.moveTo(-66, -18); ctx.lineTo(-36, -12); ctx.lineTo(-42, 10); ctx.lineTo(-74, 4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(66, -18); ctx.lineTo(36, -12); ctx.lineTo(42, 10); ctx.lineTo(74, 4); ctx.closePath(); ctx.fill();
      [-52, 52].forEach((gx) => {
        ctx.fillStyle = "#0F172A"; ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(gx, 14, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = b.shootCd < 0.35 ? "#FEF08A" : "#EF4444";
        ctx.beginPath(); ctx.arc(gx, 14, 5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.save(); ctx.rotate(b.phase);
      ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.arc(0, 4, 22, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      const core = ctx.createRadialGradient(0, 4, 3, 0, 4, 18);
      core.addColorStop(0, "#FFFFFF"); core.addColorStop(0.45, "#FACC15"); core.addColorStop(1, "#EF4444");
      ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0, 4, 16 + Math.sin(animT * 9) * 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function renderCanvas() {
      const cv = container.querySelector("#ap-ss-cv");
      if (!cv) return;
      const ctx = cv.getContext("2d");
      ctx.save();
      if (player && player.trauma > 0) {
        const sh = player.trauma * player.trauma * 12;
        ctx.translate((Math.random() * 2 - 1) * sh, (Math.random() * 2 - 1) * sh);
      }
      const sc = SCENES[sceneIdx] || SCENES[0];
      if (sc.key === "galaxy" && ssOk(bgNebula)) {
        ctx.drawImage(bgNebula, 0, 0, W, H);
      } else if (sc.key === "sky" && ssOk(bgSkyClouds)) {
        ctx.drawImage(bgSkyClouds, 0, 0, W, H);
      } else {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, sc.c0); bg.addColorStop(0.55, sc.c1); bg.addColorStop(1, sc.c2);
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        if (sc.key === "mars" && ssOk(bgNebula)) { ctx.globalAlpha = 0.28; ctx.drawImage(bgNebula, 0, 0, W, H); ctx.globalAlpha = 1; }
      }

      // Hành tinh / Mặt trời / Khinh khí cầu thật cuộn nền theo cảnh bé chọn! (Ngân Hà & Bầu Trời Xanh đã có phông 3D Pixar Cinema!)
      if (!((sc.key === "galaxy" && ssOk(bgNebula)) || (sc.key === "sky" && ssOk(bgSkyClouds)))) {
        const p1 = ssLoad(assetUrl, sc.p1);
        const p2 = ssLoad(assetUrl, sc.p2);
        if (ssOk(p1)) { ctx.globalAlpha = 0.72; ctx.drawImage(p1, W - 150, 34, 115, 115); ctx.globalAlpha = 1; }
        if (ssOk(p2)) { ctx.globalAlpha = 0.6; ctx.drawImage(p2, 46, 120 + Math.sin(performance.now() * 0.001) * 14, 92, 92); ctx.globalAlpha = 1; }
      }

      // Sao tốc độ ánh sáng (Ngân Hà / Sao Hỏa) hoặc vệt gió lướt nhẹ trên mây 3D (Bầu Trời Xanh!)
      stars.forEach((s) => {
        if (sc.key === "sky") {
          ctx.fillStyle = `rgba(255,255,255,${s.a * 0.28})`;
          ctx.fillRect(s.x, s.y, 1.5, 8 + s.sp * 0.14);
        } else {
          ctx.fillStyle = sc.key === "mars" ? `rgba(253,186,116,${s.a})` : `rgba(255,255,255,${s.a})`;
          if (s.sp > 75) {
            ctx.fillRect(s.x - s.r * 0.5, s.y - s.sp * 0.08, s.r, s.sp * 0.12);
          } else {
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
          }
        }
      });

      // Vật phẩm rơi dạng Viên Nang Pha Lê 3D phát sáng nhấp nháy + Nhãn tên!
      powerups.forEach((p) => {
        ctx.save();
        const pulse = 1 + Math.sin(animT * 8 + (p.phase || 0)) * 0.1;
        ctx.translate(p.x, p.y); ctx.scale(pulse, pulse);
        ctx.shadowColor = p.col; ctx.shadowBlur = 16;
        ctx.strokeStyle = p.col; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, p.r + 5, 0, Math.PI * 2); ctx.stroke();
        const pg = ctx.createRadialGradient(-5, -5, 2, 0, 0, p.r);
        pg.addColorStop(0, "#FFFFFF"); pg.addColorStop(0.45, p.col); pg.addColorStop(1, "#0F172A");
        ctx.fillStyle = pg; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.font = "17px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(p.ico, 0, -2);
        if (p.lbl) {
          ctx.fillStyle = "#FFFFFF"; ctx.font = "900 8.5px system-ui";
          ctx.fillText(p.lbl, 0, 12);
        }
        ctx.restore();
      });

      // Đạn người chơi (4 kiểu hiệu ứng riêng biệt: Đạn Quạt / Tên Lửa Đuổi / Laser Xuyên / Sóng Năng Lượng!)
      bullets.forEach((b) => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.shadowColor = b.col; ctx.shadowBlur = 14;
        if (b.style === "missile") {
          ctx.rotate(Math.atan2(b.vy, b.vx) + Math.PI / 2);
          ctx.fillStyle = "#E2E8F0"; ctx.strokeStyle = "#991B1B"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4.5, -4); ctx.lineTo(4.5, 9); ctx.lineTo(-4.5, 9); ctx.lineTo(-4.5, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4.5, -4); ctx.lineTo(-4.5, -4); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(0, 11, 3.5, 0, Math.PI * 2); ctx.fill();
        } else if (b.style === "laser") {
          ctx.fillStyle = b.col;
          ctx.beginPath(); ctx.roundRect(-b.r * 0.55, -24, b.r * 1.1, 48, 6); ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.roundRect(-b.r * 0.24, -22, b.r * 0.48, 44, 4); ctx.fill();
        } else if (b.style === "wave") {
          ctx.strokeStyle = b.col; ctx.lineWidth = 7; ctx.lineCap = "round";
          ctx.beginPath(); ctx.arc(0, 10, b.r, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
          ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 10, b.r, Math.PI * 1.22, Math.PI * 1.78); ctx.stroke();
        } else {
          ctx.rotate(Math.atan2(b.vy, b.vx) + Math.PI / 2);
          ctx.fillStyle = b.col;
          ctx.beginPath(); ctx.ellipse(0, 0, 4.5, 14, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.ellipse(0, -1, 2.2, 8.5, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // Đạn địch phát sáng đỏ cam rực rỡ
      eBullets.forEach((b) => {
        ctx.save();
        ctx.shadowColor = b.col; ctx.shadowBlur = 12;
        ctx.fillStyle = b.col; ctx.strokeStyle = "#FEF08A"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(b.x - 1.5, b.y - 1.5, b.r * 0.38, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Quái & Trùm + Thanh máu Trùm Ngân Hà nổi bật trên đỉnh!
      enemies.forEach((e) => drawEnemy(ctx, e));
      if (boss) {
        drawBoss(ctx, boss);
        ctx.save();
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        ctx.beginPath(); ctx.roundRect(W / 2 - 165, 12, 330, 26, 13); ctx.fill();
        ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#EF4444";
        ctx.beginPath(); ctx.roundRect(W / 2 - 159, 17, 318 * Math.max(0, boss.hp / boss.maxHp), 16, 8); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.font = "900 12px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(`👑 TRÙM NGÂN HÀ · ${Math.max(0, boss.hp)} / ${boss.maxHp}`, W / 2, 25);
        ctx.restore();
      }

      // Chiến cơ người chơi
      drawFighter(ctx, player.x, player.y, JETS[jetIdx]);

      // Hạt nổ lửa & mảnh kim loại xoay văng
      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.translate(p.x, p.y);
        if (p.shard) {
          ctx.rotate(p.rot || 0);
          ctx.fillStyle = p.col;
          ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
        } else {
          ctx.fillStyle = p.col;
          ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // Điểm số & Thông báo nâng cấp bay lên!
      popups.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (p.life / p.maxLife) * 1.4);
        ctx.font = "900 17px system-ui"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 3.5; ctx.strokeText(p.txt, p.x, p.y);
        ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y);
        ctx.restore();
      });

      // Vòng sóng xung kích Plasma khi nổ Bom Siêu Thanh hoặc hạ Boss!
      if (player && player.rings) {
        player.rings.forEach((rg) => {
          ctx.save(); ctx.globalAlpha = Math.max(0, rg.life * 1.5);
          ctx.strokeStyle = rg.col; ctx.lineWidth = 7; ctx.shadowColor = rg.col; ctx.shadowBlur = 18;
          ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        });
      }

      // Chớp sóng Bom Siêu Thanh
      if (novaFlash > 0) {
        ctx.fillStyle = `rgba(254,240,138,${novaFlash * 0.65})`;
        ctx.fillRect(0, 0, W, H);
      }

      if (bossWarnT > 0) {
        ctx.save();
        ctx.fillStyle = "rgba(220,38,38,0.88)";
        ctx.fillRect(0, H / 2 - 34, W, 68);
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 28px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("⚠️ CẢNH BÁO TRÙM UFO KHỔNG LỒ! ⚠️", W / 2, H / 2);
        ctx.restore();
      }

      if (state === "gameover") {
        ctx.fillStyle = "rgba(15,23,42,0.72)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 36px system-ui"; ctx.textAlign = "center";
        ctx.fillText("🚀 HẾT LƯỢT PHIÊU LƯU!", W / 2, H / 2 - 42);
        ctx.fillStyle = "#FFFFFF"; ctx.font = "800 22px system-ui";
        ctx.fillText(`⭐ Điểm: ${score}  ·  🏆 Kỷ lục: ${best}  ·  🌊 Đợt ${wave}`, W / 2, H / 2 + 4);
        ctx.fillStyle = "#38BDF8"; ctx.font = "800 18px system-ui";
        ctx.fillText("Bấm nút 🔄 Chơi lại bên dưới để tiếp tục chiến đấu!", W / 2, H / 2 + 46);
      }
      ctx.restore();
    }

    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, ((ts - (lastTs || ts)) / 1000));
      lastTs = ts;
      update(dt);
      renderCanvas();
      rafId = requestAnimationFrame(loop);
    }

    function syncHud() {
      const elScore = container.querySelector("#ss-score");
      const elWave = container.querySelector("#ss-wave");
      const elHp = container.querySelector("#ss-hp");
      const elCombo = container.querySelector("#ss-combo");
      const elBomb = container.querySelector("#ss-bomb-btn");
      if (elScore) elScore.textContent = `⭐ ${score} (🏆 ${best})`;
      if (elWave) elWave.textContent = `🌊 Đợt ${wave} · ⚡ Lv.${player.weapon}`;
      if (elHp) elHp.textContent = "❤️".repeat(Math.max(0, player.hp)) + (player.shield > 0 ? "🛡️" : "");
      if (elCombo) elCombo.textContent = player.combo >= 4 ? `🔥 Combo x${player.combo >= 8 ? 3 : 2} (${player.combo})` : "🚀 Sẵn sàng";
      if (elBomb) {
        elBomb.textContent = `💥 BOM SIÊU THANH (${player.bombs})`;
        elBomb.disabled = player.bombs <= 0 || state !== "play";
      }
    }

    function renderShell() {
      const diffBtns = DIFFS.map((d, i) => `<button class="kw-chip${i === diffIdx ? " is-active" : ""}" data-ss="diff" data-i="${i}">${d.label}</button>`).join("");
      const jetOpts = JETS.map((j, i) => `<option value="${i}"${i === jetIdx ? " selected" : ""}>${j.label}</option>`).join("");
      const weapBtns = WEAPONS.map((w, i) => `<button class="kw-chip${i === weapIdx ? " is-pink" : ""}" data-ss="weap" data-i="${i}">${w.label}</button>`).join("");
      const sceneBtns = SCENES.map((s, i) => `<button class="kw-chip${i === sceneIdx ? " is-active" : ""}" data-ss="scene" data-i="${i}">${s.label}</button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-arcade">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <select class="pr-select" id="ss-jet-sel" title="Chọn 6 kiểu chiến cơ 3D">${jetOpts}</select>
            ${weapBtns}
          </div>
          <div class="kw-bar-group">${diffBtns}${sceneBtns}
            <button class="kw-chip" data-ss="pause">${paused ? "▶️ Tiếp" : "⏸️ Dừng"}</button>
            <button class="kw-chip" data-ss="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc" : "Tắt"}</button>
            <button class="kw-chip is-accent" data-ss="reset">🔄 Lại</button>
          </div>
        </div>
        <div class="ap-arc-wrap v9-frame-space">
          <div class="v9-hud-ribbon is-space">
            <span class="v9-pill" id="ss-hp">❤️❤️❤️❤️❤️</span>
            <span class="v9-pill is-hot" id="ss-combo">🚀 Sẵn sàng</span>
            <span class="v9-pill" id="ss-score">⭐ 0 (🏆 ${best})</span>
            <span class="v9-pill" id="ss-wave">🌊 Đợt 1 · ⚡ Lv.1</span>
          </div>
          <canvas id="ap-ss-cv" class="ap-arc-cv v9-canvas" width="${W}" height="${H}"></canvas>
        </div>
        <div class="ap-arc-pads">
          <div class="ap-pad-left">
            <button class="ap-ctrl-btn" data-hold="-1">⬅️ Trái</button>
            <button class="ap-ctrl-btn" data-hold="1">Phải ➡️</button>
          </div>
          <button class="ap-ctrl-btn is-bomb" id="ss-bomb-btn" data-ss="bomb">💥 BOM SIÊU THANH (2)</button>
        </div>
        <div class="ap-arc-tip">👆 Di chuột hoặc ngón tay trực tiếp trên màn hình để lái máy bay (tự động bắn!) · Phím Space thả Bom Siêu Thanh!</div>
      </div>`;

      const cv = container.querySelector("#ap-ss-cv");
      if (cv) {
        const toPt = (ev) => {
          const r = cv.getBoundingClientRect();
          return [((ev.clientX - r.left) / r.width) * W, ((ev.clientY - r.top) / r.height) * H];
        };
        cv.onpointerdown = (ev) => {
          if (state === "gameover") { resetGame(); return; }
          try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
          dragActive = true;
          const [x, y] = toPt(ev);
          dragX = x; dragY = ev.pointerType === "touch" ? y - 44 : y;
        };
        cv.onpointermove = (ev) => {
          if (!dragActive && ev.pointerType !== "mouse") return;
          if (ev.pointerType === "mouse" && ev.buttons === 0 && !dragActive) return;
          const [x, y] = toPt(ev);
          dragX = x; dragY = ev.pointerType === "touch" ? y - 44 : y;
        };
        cv.onpointerup = cv.onpointercancel = () => { dragActive = false; };
      }

      const jetSel = container.querySelector("#ss-jet-sel");
      if (jetSel) jetSel.onchange = () => { jetIdx = Number(jetSel.value) || 0; syncHud(); };

      container.querySelectorAll("[data-hold]").forEach((b) => {
        const d = Number(b.dataset.hold);
        b.onpointerdown = (ev) => { ev.preventDefault(); holdDir = d; };
        b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (holdDir === d) holdDir = 0; };
      });
      syncHud();
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-ss]");
      if (!btn) return;
      const act = btn.dataset.ss;
      if (act === "diff") { diffIdx = Number(btn.dataset.i) || 0; resetGame(); renderShell(); }
      else if (act === "scene") { sceneIdx = Number(btn.dataset.i) || 0; renderShell(); }
      else if (act === "jet") { jetIdx = Number(btn.dataset.i) || 0; renderShell(); }
      else if (act === "weap") { weapIdx = Number(btn.dataset.i) || 0; addPopup(player.x, player.y - 38, WEAPONS[weapIdx].label, "#FDE047"); renderShell(); }
      else if (act === "reset") { resetGame(); renderShell(); }
      else if (act === "pause") { paused = !paused; renderShell(); }
      else if (act === "bgm") {
        SH.toggleGameBgm(helpers);
        if (window.KIDPLUS_ARCADE_AUDIO) {
          if (SH.isGameBgmOn()) window.KIDPLUS_ARCADE_AUDIO.start("space_epic", helpers, SH.isGameBgmOn);
          else window.KIDPLUS_ARCADE_AUDIO.stop();
        }
        renderShell();
      }
      else if (act === "bomb") { triggerNovaBomb(); }
    };

    const onKeyDown = (ev) => {
      if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(ev.code)) ev.preventDefault();
      keys[ev.code] = true;
      if (ev.code === "Space") triggerNovaBomb();
      if (ev.code === "KeyQ") { weapIdx = (weapIdx + 1) % WEAPONS.length; addPopup(player.x, player.y - 38, WEAPONS[weapIdx].label, "#FDE047"); renderShell(); }
    };
    const onKeyUp = (ev) => { keys[ev.code] = false; };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    SH.setCleanup(() => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      SH.stopGameBgm();
      if (window.KIDPLUS_ARCADE_AUDIO) window.KIDPLUS_ARCADE_AUDIO.stop();
      container.onclick = null;
    });
    if (window.KIDPLUS_ARCADE_AUDIO) window.KIDPLUS_ARCADE_AUDIO.start("space_epic", helpers, SH.isGameBgmOn);
    else SH.startGameBgm(helpers, "arcade");
    resetGame();
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  REG.registerGame({
    id: "kids34_space_shooter",
    family: true,
    subject: "cungchoi",
    kind: "space-shooter",
    mechanic: "match",
    title: { vi: "Bắn Máy Bay Chiến Cơ", en: "Space Fighter Shooter" },
    tag: { vi: "60fps · 3 chiến cơ · Trùm UFO", en: "60fps · 3 Jets · UFO Bosses" },
    desc: {
      vi: "Lái chiến cơ bắn đĩa bay & thiên thạch, ăn nâng cấp đạn 5 tia, khiên bảo vệ, thả Bom Siêu Thanh và hạ Trùm UFO khổng lồ!",
      en: "Pilot 3 jets, auto-fire spread lasers, collect shields & Nova Bombs, and battle giant UFO bosses!"
    },
    bg: "#1E1B4B",
    cardBg: "#EEF2FF",
    accent: "#4F46E5",
    thumb: "/app/ui/ap_space_shooter.svg",
    cursor: "🚀"
  }, mountSpaceShooter);
})();
