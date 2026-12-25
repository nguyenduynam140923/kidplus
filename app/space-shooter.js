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
    { key: "blue",    label: "🚀 Phi Thuyền", body: "#38BDF8", wing: "#1D4ED8", accent: "#FEF08A", bullet: "#38BDF8", art: "/content/flashcards/tu-lieu/images/topics/Universe/spaceship.svg" },
    { key: "red",     label: "✈️ Chiến Cơ",   body: "#FB7185", wing: "#DC2626", accent: "#FDE047", bullet: "#F97316", art: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/jet.svg" },
    { key: "rainbow", label: "🛩️ Hai Cánh",   body: "#EC4899", wing: "#8B5CF6", accent: "#67E8F9", bullet: "#F472B6", art: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/biplane.svg" }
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
    let sceneIdx = 0;
    let best = loadBest();
    let rafId = 0;
    let alive = true;
    let paused = false;
    let state = "play"; // "play" | "gameover"

    // Trạng thái trận đấu
    let player, bullets, eBullets, enemies, powerups, particles, stars, score, wave, waveKills, boss, bossWarnT, novaFlash, keys, dragActive, dragX, dragY, lastTs, fireCd, spawnCd, holdDir;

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
      player = { x: W / 2, y: H - 68, vx: 0, hp: df.hp, maxHp: df.hp, shield: 1, weapon: 1, bombs: 2, invuln: 1.2 };
      bullets = []; eBullets = []; enemies = []; powerups = []; particles = [];
      stars = makeStars();
      score = 0; wave = 1; waveKills = 0;
      boss = null; bossWarnT = 0; novaFlash = 0;
      keys = {}; dragActive = false; holdDir = 0;
      fireCd = 0; spawnCd = 0.5;
      paused = false; state = "play";
      player.trauma = 0; player.combo = 0; player.comboT = 0; player.rings = [];
      syncHud();
    }

    function addExplosion(x, y, col, cnt) {
      for (let i = 0; i < (cnt || 18); i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = 50 + Math.random() * 220;
        particles.push({
          x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
          r: 2.5 + Math.random() * 5, life: 0.4 + Math.random() * 0.4, maxLife: 0.8,
          col: i % 3 === 0 ? "#FEF08A" : (i % 3 === 1 ? "#FFFFFF" : col)
        });
      }
    }

    function spawnPowerup(x, y) {
      const roll = Math.random();
      let type = "weapon", ico = "⚡", col = "#FACC15";
      if (roll < 0.34) { type = "weapon"; ico = "⚡"; col = "#FACC15"; }
      else if (roll < 0.56) { type = "shield"; ico = "🛡️"; col = "#38BDF8"; }
      else if (roll < 0.74) { type = "hp"; ico = "❤️"; col = "#F43F5E"; }
      else if (roll < 0.88) { type = "bomb"; ico = "💥"; col = "#F97316"; }
      else { type = "star"; ico = "⭐"; col = "#A855F7"; }
      powerups.push({ x, y, vy: 115, type, ico, col, r: 19 });
    }

    function spawnEnemy() {
      const df = DIFFS[diffIdx];
      const kinds = ["scout", "ufo", "meteor", "cruiser"];
      const kind = kinds[Math.floor(Math.random() * (wave >= 2 ? 4 : 3))];
      const x = 44 + Math.random() * (W - 88);
      if (kind === "scout") {
        enemies.push({ kind, x, y: -30, r: 22, hp: 1, maxHp: 1, vy: (108 + wave * 8) * df.eSpeed, phase: Math.random() * 6, pts: 20, col: "#22C55E", shootCd: 2.2 / df.eFire });
      } else if (kind === "ufo") {
        enemies.push({ kind, x, y: -32, r: 26, hp: 2 + Math.floor(wave / 3), maxHp: 2 + Math.floor(wave / 3), vy: (78 + wave * 6) * df.eSpeed, phase: Math.random() * 6, pts: 40, col: "#A855F7", shootCd: 1.5 / df.eFire });
      } else if (kind === "meteor") {
        enemies.push({ kind, x, y: -34, r: 24, hp: 2, maxHp: 2, vy: (125 + wave * 9) * df.eSpeed, vx: (Math.random() - 0.5) * 65, rot: 0, pts: 30, col: "#F97316", shootCd: 99 });
      } else {
        const hp = 4 + Math.floor(wave / 2);
        enemies.push({ kind, x, y: -38, r: 30, hp, maxHp: hp, vy: (62 + wave * 4) * df.eSpeed, phase: 0, pts: 70, col: "#EF4444", shootCd: 1.35 / df.eFire });
      }
    }

    function spawnBoss() {
      const df = DIFFS[diffIdx];
      const hp = Math.round((34 + wave * 12) * (diffIdx === 0 ? 0.72 : (diffIdx === 2 ? 1.25 : 1)));
      boss = { x: W / 2, y: -85, targetY: 96, r: 58, hp, maxHp: hp, vx: 115 * df.eSpeed, shootCd: 1.1, phase: 0 };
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
      const w = player.weapon;
      const x = player.x, y = player.y - 26;
      const pushB = (bx, by, vx, vy, col) => bullets.push({ x: bx, y: by, vx, vy, r: 5.5, col: col || jet.bullet });
      if (w === 1) {
        pushB(x, y, 0, -580);
      } else if (w === 2) {
        pushB(x - 14, y + 6, 0, -600);
        pushB(x + 14, y + 6, 0, -600);
      } else if (w === 3) {
        pushB(x, y - 4, 0, -620, "#FEF08A");
        pushB(x - 16, y + 6, -95, -590);
        pushB(x + 16, y + 6, 95, -590);
      } else {
        pushB(x, y - 6, 0, -650, "#FEF08A");
        pushB(x - 14, y + 4, -60, -620);
        pushB(x + 14, y + 4, 60, -620);
        pushB(x - 24, y + 10, -155, -570, "#EC4899");
        pushB(x + 24, y + 10, 155, -570, "#EC4899");
      }
      sfxLaser(helpers.soundOn());
    }

    function update(dt) {
      if (paused || state !== "play") return;
      const df = DIFFS[diffIdx];

      // Cuộn nền sao
      stars.forEach((s) => {
        s.y += s.sp * dt;
        if (s.y > H) { s.y = -4; s.x = Math.random() * W; }
      });

      if (player.invuln > 0) player.invuln -= dt;
      if (player.trauma > 0) player.trauma = Math.max(0, player.trauma - dt * 1.9);
      if (player.comboT > 0) { player.comboT -= dt; if (player.comboT <= 0) { player.combo = 0; syncHud(); } }
      if (player.rings) {
        for (let i = player.rings.length - 1; i >= 0; i--) {
          const rg = player.rings[i]; rg.r += (rg.maxR - rg.r) * Math.min(1, dt * 8); rg.life -= dt;
          if (rg.life <= 0) player.rings.splice(i, 1);
        }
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

      // Cập nhật đạn người chơi
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y < -15 || b.x < -15 || b.x > W + 15) { bullets.splice(i, 1); continue; }
        let hit = false;
        if (boss && Math.hypot(b.x - boss.x, b.y - boss.y) < boss.r + b.r) {
          boss.hp--;
          addExplosion(b.x, b.y, "#FDE047", 4);
          bullets.splice(i, 1);
          if (boss.hp <= 0) defeatBoss();
          continue;
        }
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r) {
            e.hp--;
            hit = true;
            addExplosion(b.x, b.y, e.col, 5);
            if (e.hp <= 0) {
              player.combo = (player.combo || 0) + 1;
              player.comboT = 2.6;
              const mult = player.combo >= 8 ? 3 : (player.combo >= 4 ? 2 : 1);
              score += e.pts * mult;
              waveKills++;
              if (score > best) { best = score; saveBest(best); }
              addExplosion(e.x, e.y, e.col, 16);
              sfxBoom(helpers.soundOn(), false);
              if (Math.random() < df.dropRate) spawnPowerup(e.x, e.y);
              enemies.splice(j, 1);
              syncHud();
            }
            break;
          }
        }
        if (hit) bullets.splice(i, 1);
      }

      // Cập nhật quái
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.y += e.vy * dt;
        if (e.kind === "scout") { e.phase += dt * 4; e.x += Math.sin(e.phase) * 115 * dt; }
        else if (e.kind === "ufo") { e.phase += dt * 2.5; e.x += Math.cos(e.phase) * 85 * dt; }
        else if (e.kind === "meteor") { e.x += (e.vx || 0) * dt; e.rot += dt * 3; }
        e.x = Math.max(26, Math.min(W - 26, e.x));
        if (e.y > H + 40) { enemies.splice(i, 1); continue; }
        e.shootCd -= dt;
        if (e.shootCd <= 0 && e.y > 20 && e.y < H - 140) {
          eBullets.push({ x: e.x, y: e.y + 18, vx: 0, vy: (205 + wave * 12) * df.eSpeed, r: 6, col: "#FB7185" });
          e.shootCd = (2.1 + Math.random() * 1.2) / df.eFire;
        }
        if (Math.hypot(e.x - player.x, e.y - player.y) < e.r + 22) {
          addExplosion(e.x, e.y, e.col, 14);
          enemies.splice(i, 1);
          hitPlayer();
        }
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
          if (p.type === "weapon") player.weapon = Math.min(4, player.weapon + 1);
          else if (p.type === "shield") player.shield = Math.min(2, player.shield + 1);
          else if (p.type === "hp") player.hp = Math.min(player.maxHp, player.hp + 1);
          else if (p.type === "bomb") player.bombs = Math.min(5, player.bombs + 1);
          else score += 80;
          sfxPower(helpers.soundOn());
          addExplosion(p.x, p.y, p.col, 12);
          powerups.splice(i, 1);
          syncHud();
        }
      }

      // Cập nhật hạt nổ
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
    }

    function drawFighter(ctx, x, y, jet) {
      const bank = player.bank || 0;
      const rollScale = 1 - Math.abs(bank) * 0.45;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(bank * 0.65);
      ctx.scale(rollScale, 1);
      if (player.invuln > 0 && Math.floor(player.invuln * 16) % 2 === 0) ctx.globalAlpha = 0.45;

      // 1. Hai ống xả lửa phản lực plasma cực mạnh (thẳng trục, nhấp nháy thật!)
      const flH = 20 + Math.random() * 14;
      [-9, 9].forEach((nx) => {
        const fg = ctx.createLinearGradient(nx, 20, nx, 22 + flH);
        fg.addColorStop(0, "#FFFFFF"); fg.addColorStop(0.32, "#FEF08A"); fg.addColorStop(0.7, "#38BDF8"); fg.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.moveTo(nx - 5.5, 21); ctx.lineTo(nx, 24 + flH); ctx.lineTo(nx + 5.5, 21); ctx.closePath(); ctx.fill();
      });

      // 2. Chiến cơ 3D sắc nét hướng mũi thẳng đứng 100% trùng tia laser!
      ctx.shadowColor = "rgba(15, 23, 42, 0.55)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 8;
      // Cánh phụ đuôi
      ctx.fillStyle = jet.wing; ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(22, 24); ctx.lineTo(16, 27); ctx.lineTo(-16, 27); ctx.lineTo(-22, 24); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Đôi cánh chính xuôi khí động học có khối sáng 3D
      const wg = ctx.createLinearGradient(-38, 0, 38, 18);
      wg.addColorStop(0, jet.wing); wg.addColorStop(0.5, jet.body); wg.addColorStop(1, jet.wing);
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.moveTo(0, -18); ctx.lineTo(38, 14); ctx.lineTo(34, 21); ctx.lineTo(11, 13);
      ctx.lineTo(-11, 13); ctx.lineTo(-34, 21); ctx.lineTo(-38, 14); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Súng laser gắn 2 bên cánh
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(-20, -2, 4, 14); ctx.fillRect(16, -2, 4, 14);
      ctx.fillStyle = jet.bullet;
      ctx.beginPath(); ctx.arc(-18, -3, 2.8, 0, Math.PI * 2); ctx.arc(18, -3, 2.8, 0, Math.PI * 2); ctx.fill();

      // Thân máy bay vuốt nhọn nổi khối kim loại
      const bg = ctx.createLinearGradient(-12, -34, 12, 24);
      bg.addColorStop(0, "#FFFFFF"); bg.addColorStop(0.35, jet.body); bg.addColorStop(1, jet.wing);
      ctx.fillStyle = bg; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -38); ctx.quadraticCurveTo(13, -12, 11, 22); ctx.lineTo(-11, 22); ctx.quadraticCurveTo(-13, -12, 0, -38);
      ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

      // Buồng lái kính 3D phản chiếu ánh sáng
      const cg = ctx.createLinearGradient(-5, -18, 5, 2);
      cg.addColorStop(0, "#FFFFFF"); cg.addColorStop(0.45, "#38BDF8"); cg.addColorStop(1, "#0369A1");
      ctx.fillStyle = cg; ctx.strokeStyle = "#E0F2FE"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, -10, 5.8, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath(); ctx.ellipse(-2, -14, 1.8, 4.5, -0.15, 0, Math.PI * 2); ctx.fill();

      // Khiên năng lượng cầu vồng 3D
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
      if (e.kind === "meteor") {
        ctx.rotate(e.rot || 0);
        if (ssOk(artAst)) ctx.drawImage(artAst, -e.r * 1.2, -e.r * 1.2, e.r * 2.4, e.r * 2.4);
        else { ctx.fillStyle = "#9A3412"; ctx.beginPath(); ctx.arc(0, 0, e.r, 0, Math.PI * 2); ctx.fill(); }
      } else {
        const im = (e.maxHp >= 3 && ssOk(artDrone)) ? artDrone : artUfo;
        if (ssOk(im)) {
          ctx.shadowColor = e.col || "#38BDF8"; ctx.shadowBlur = 10;
          ctx.drawImage(im, -e.r * 1.35, -e.r * 1.35, e.r * 2.7, e.r * 2.7);
          ctx.shadowBlur = 0;
        } else {
          ctx.fillStyle = e.col; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(0, 4, e.r, e.r * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
      if (e.maxHp > 1 && e.hp < e.maxHp) {
        ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(-20, -e.r - 12, 40, 5);
        ctx.fillStyle = "#4ADE80"; ctx.fillRect(-20, -e.r - 12, 40 * (e.hp / e.maxHp), 5);
      }
      ctx.restore();
    }

    function drawBoss(ctx, b) {
      ctx.save();
      ctx.translate(b.x, b.y);
      const bossImg = (wave % 2 === 0 && ssOk(artStation)) ? artStation : artDragon;
      if (ssOk(bossImg)) {
        ctx.shadowColor = "#EF4444"; ctx.shadowBlur = 22;
        ctx.drawImage(bossImg, -74, -64, 148, 128);
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#FECACA"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(0, 8, 62, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "rgba(15,23,42,0.8)"; ctx.fillRect(-66, -68, 132, 11);
      ctx.fillStyle = "#EF4444"; ctx.fillRect(-64, -66, 128 * Math.max(0, b.hp / b.maxHp), 7);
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

      // Vật phẩm rơi
      powerups.forEach((p) => {
        ctx.save();
        ctx.fillStyle = p.col; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = "18px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(p.ico, p.x, p.y + 1);
        ctx.restore();
      });

      // Đạn người chơi
      bullets.forEach((b) => {
        ctx.save();
        ctx.fillStyle = b.col;
        ctx.beginPath(); ctx.ellipse(b.x, b.y, 4, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.ellipse(b.x, b.y, 2, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Đạn địch
      eBullets.forEach((b) => {
        ctx.fillStyle = b.col; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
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

      // Hạt nổ
      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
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
      const jetBtns = JETS.map((j, i) => `<button class="kw-chip${i === jetIdx ? " is-pink" : ""}" data-ss="jet" data-i="${i}">${j.label}</button>`).join("");
      const sceneBtns = SCENES.map((s, i) => `<button class="kw-chip${i === sceneIdx ? " is-active" : ""}" data-ss="scene" data-i="${i}">${s.label}</button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-arcade">
        <div class="kw-topbar">
          <div class="kw-bar-group">${diffBtns}</div>
          <div class="kw-bar-group">${sceneBtns}</div>
          <div class="kw-bar-group">${jetBtns}
            <button class="kw-chip" data-ss="pause">${paused ? "▶️ Tiếp tục" : "⏸️ Tạm dừng"}</button>
            <button class="kw-chip" data-ss="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
            <button class="kw-chip is-accent" data-ss="reset">🔄 Chơi lại</button>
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
