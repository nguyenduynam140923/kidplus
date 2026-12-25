/* =====================================================================
   KIDPlus — 🍄 NẤM MARIO PHIÊU LƯU (60FPS SIDE-SCROLLING PLATFORMER)
   - 3 Màn cuộn cảnh tuyệt đẹp: 🌿 Đồng Cỏ Xanh · 🌅 Hoàng Hôn Sa Mạc · 🏰 Lâu Đài Sao
   - 3 mức độ: 🐢 Dễ (5 tim, êm dịu cho bé), 🌟 Vừa (kinh điển), 🔥 Khó (tốc độ cao!)
   - Húc gạch dấu ? ăn Xu Vàng, 🍄 Nấm Siêu Lớn & ⭐ Ngôi Sao Bất Tử cầu vồng!
   - Nhảy giẫm quái vật nấm/rùa, nhảy lò xo siêu cao, chạy qua ống cống xanh chạm 🚩 Cột Cờ!
   - Hỗ trợ đa chạm trên iPad (vừa giữ Chạy vừa bấm Nhảy) + Bàn phím mũi tên/WASD/Space!
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!REG || !SH) return;

  const TILE = 40;
  const W = 720, H = 440;
  const ROWS = 11; // 11 * 40 = 440px

  let aCtx = null;
  function getCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!aCtx) aCtx = new AC();
    if (aCtx.state === "suspended") aCtx.resume().catch(() => {});
    return aCtx;
  }
  function tone(on, f1, f2, dur, wave, vol) {
    if (!on) return;
    const ctx = getCtx(); if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = wave || "square";
    o.frequency.setValueAtTime(f1, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol || 0.11, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function sfxJump(on) { tone(on, 260, 620, 0.16, "square", 0.09); }
  function sfxCoin(on) {
    tone(on, 987, 987, 0.07, "square", 0.09);
    setTimeout(() => tone(on, 1318, 1318, 0.14, "square", 0.09), 65);
  }
  function sfxStomp(on) { tone(on, 460, 140, 0.12, "triangle", 0.18); }
  function sfxPower(on) {
    [392, 493, 587, 784, 987].forEach((f, i) => setTimeout(() => tone(on, f, f, 0.08, "triangle", 0.14), i * 55));
  }
  function sfxWin(on) {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => setTimeout(() => tone(on, f, f, 0.13, "triangle", 0.15), i * 100));
  }

  // Bản đồ 3 màn chơi giàu chi tiết (11 hàng × ~62 cột):
  // '#' Đất gạch, 'B' Gạch nâu, '?' Hộp Xu, 'M' Hộp Nấm Lớn, 'S' Hộp Sao Bất Tử
  // 'P' Ống cống xanh, 'C' Xu lơ lửng, 'J' Lò xo bật cao, 'E' Nấm nâu đi bộ, 'T' Rùa xanh, 'F' Cột cờ đích!
  const LEVELS = [
    {
      name: "🌿 Màn 1 · Đồng Cỏ Xanh",
      skyTop: "#38BDF8", skyBot: "#E0F2FE", hillCol: "#86EFAC", groundTop: "#22C55E", groundBody: "#B45309",
      rows: [
        "............................................................",
        "............................................................",
        ".....................CCC....................................",
        "..................BBB...BB?.................................",
        "............?M?.......................CCC........?S?........",
        "....................................BBBBBB..................",
        "........?...........CCC.......................CCC...........",
        "..................BBBBB.....P......P...................F....",
        "................E...........P..E...P....T....E....BB...F....",
        "###################...###########..###########..############",
        "###################...###########..###########..############"
      ]
    },
    {
      name: "🌅 Màn 2 · Hoàng Hôn Sa Mạc",
      skyTop: "#F97316", skyBot: "#FEF08A", hillCol: "#FDBA74", groundTop: "#EAB308", groundBody: "#92400E",
      rows: [
        "............................................................",
        "............................................................",
        "..........................CCC...............................",
        "........................BBBBBBB..........?S?................",
        "...........CCC.....?M?..................BBBBB...............",
        "..........BBBBB....................CCC......................",
        ".....?..............P............BBBBBB.....CCC.............",
        "....................P.....?................BBBBB.......F....",
        ".........E.....J....P..T.....E........T.........E......F....",
        "################...############...##########...#############",
        "################...############...##########...#############"
      ]
    },
    {
      name: "🏰 Màn 3 · Lâu Đài Phép Thuật",
      skyTop: "#1E1B4B", skyBot: "#4C1D95", hillCol: "#312E81", groundTop: "#818CF8", groundBody: "#334155",
      rows: [
        "............................................................",
        "............................................................",
        ".....................CCCC...................................",
        "...................BBBBBBBB.............CCCC................",
        ".........?M?.....................?S?...BBBBBB...............",
        "........BBBBB........P..........BBBB........................",
        ".....................P.....CCC...................CCC........",
        ".....?.........J.....P....BBBBB.......P.........BBBBB..F....",
        "..........T..........P..E.......T.....P...T..E.........F....",
        "##############...#########...###########...#################",
        "##############...#########...###########...#################"
      ]
    }
  ];

  const DIFFS = [
    { label: "🐢 Dễ · Bé chơi",  lives: 5, eMul: 0.68, jumpMul: 1.07 },
    { label: "🌟 Vừa · Kinh điển", lives: 3, eMul: 1.0,  jumpMul: 1.0 },
    { label: "🔥 Khó · Cao thủ",  lives: 2, eMul: 1.32, jumpMul: 1.0 }
  ];

  function mountMarioQuest(container, helpers) {
    const bgMario = new Image();
    bgMario.src = helpers.assetUrl("/app/ui/scenes/bg_mario_kingdom_v12.jpg");
    let lvlIdx = 0;
    let diffIdx = 0;
    let alive = true;
    let rafId = 0;
    let lastTs = 0;
    let paused = false;
    let gameState = "play"; // "play" | "levelwin" | "allwin" | "gameover"

    let grid = [];
    let mapCols = 60;
    let coins = [];
    let enemies = [];
    let piranhas = [];
    let items = [];
    let popups = [];
    let bumps = [];
    let particles = [];
    let flagX = 55 * TILE;
    let camX = 0;
    let score = 0;
    let coinCount = 0;
    let lives = 5;
    let player = null;
    let keys = {};
    let holdLeft = false, holdRight = false;
    let trauma = 0, animT = 0;

    function buildLevel(keepStats) {
      const lv = LEVELS[lvlIdx];
      const df = DIFFS[diffIdx];
      if (!keepStats) { score = 0; coinCount = 0; lives = df.lives; }
      mapCols = lv.rows[0].length;
      grid = Array.from({ length: ROWS }, () => Array(mapCols).fill("."));
      coins = []; enemies = []; piranhas = []; items = []; popups = []; bumps = []; particles = [];
      trauma = 0;
      flagX = (mapCols - 4) * TILE;

      for (let r = 0; r < ROWS; r++) {
        const line = lv.rows[r] || "";
        for (let c = 0; c < mapCols; c++) {
          const ch = line[c] || ".";
          if (ch === "C") {
            coins.push({ x: c * TILE + 20, y: r * TILE + 20, taken: false, phase: c * 0.4 });
          } else if (ch === "E" || ch === "T") {
            enemies.push({
              kind: ch, x: c * TILE + 4, y: r * TILE + 6, w: 32, h: 32,
              vx: (ch === "T" ? -82 : -58) * df.eMul, vy: 0, dead: false, deadT: 0
            });
          } else if (ch === "F") {
            flagX = c * TILE + 18;
          } else if (ch === "J") {
            grid[r][c] = "J";
          } else if (["#", "B", "?", "M", "S", "P"].includes(ch)) {
            grid[r][c] = ch;
          }
        }
      }
      // V15: Tự động đặt Cây Ăn Thịt Ống Cống (Piranha Plant) trên các ống cống xanh (sau cột 9)
      for (let c = 9; c < mapCols - 5; c++) {
        for (let r = 1; r < ROWS - 1; r++) {
          if (grid[r][c] === "P" && grid[r - 1][c] !== "P" && grid[r + 1][c] === "P") {
            piranhas.push({
              c, r, x: c * TILE + TILE / 2, baseY: r * TILE,
              phase: (c * 1.1) % (Math.PI * 2), rise: 0, dead: false
            });
            break;
          }
        }
      }
      player = {
        x: 64, y: 7 * TILE, w: 28, h: 36, vx: 0, vy: 0,
        onGround: false, coyote: 0, facing: 1,
        big: false, starT: 0, invuln: 0, walkAnim: 0,
        sx: 1, sy: 1
      };
      camX = 0;
      paused = false;
      gameState = "play";
      syncHud();
    }

    function isSolid(ch) { return ch === "#" || ch === "B" || ch === "?" || ch === "M" || ch === "S" || ch === "P" || ch === "U"; }

    function addPopup(x, y, txt, col) {
      popups.push({ x, y, txt, col: col || "#FEF08A", life: 0.9 });
    }
    function spawnBurst(x, y, col, count, spd) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = (spd || 140) * (0.45 + Math.random() * 0.85);
        particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, r: 3 + Math.random() * 4, col, life: 0.45 + Math.random() * 0.25, maxLife: 0.7 });
      }
    }

    function bumpBlock(r, c) {
      const ch = grid[r][c];
      bumps.push({ r, c, t: 0.16 });
      const bx = c * TILE + 20, by = r * TILE;
      if (ch === "?") {
        grid[r][c] = "U";
        coinCount++; score += 50;
        sfxCoin(helpers.soundOn());
        spawnBurst(bx, by, "#FDE047", 12, 160);
        addPopup(bx, by - 14, "+50 💰", "#FEF08A");
        syncHud();
      } else if (ch === "M") {
        grid[r][c] = "U";
        sfxPower(helpers.soundOn());
        spawnBurst(bx, by, "#4ADE80", 14, 150);
        items.push({ kind: "mushroom", x: c * TILE + 4, y: r * TILE - 34, w: 30, h: 30, vx: 86, vy: -120 });
      } else if (ch === "S") {
        grid[r][c] = "U";
        sfxPower(helpers.soundOn());
        spawnBurst(bx, by, "#FACC15", 16, 175);
        items.push({ kind: "star", x: c * TILE + 4, y: r * TILE - 34, w: 30, h: 30, vx: 110, vy: -240 });
      } else if (ch === "B") {
        if (player.big) {
          grid[r][c] = ".";
          score += 20;
          trauma = Math.min(1, trauma + 0.35);
          sfxStomp(helpers.soundOn());
          spawnBurst(bx, by + 20, "#D97706", 14, 210);
          addPopup(bx, by - 10, "💥", "#FDBA74");
          syncHud();
        } else {
          tone(helpers.soundOn(), 190, 130, 0.08, "triangle", 0.12);
        }
      }
    }

    function tryJump() {
      if (gameState !== "play" || paused) return;
      if (player.onGround || player.coyote > 0) {
        const df = DIFFS[diffIdx];
        player.vy = -535 * df.jumpMul;
        player.onGround = false;
        player.coyote = 0;
        player.sx = 0.78; player.sy = 1.28; // Squash & Stretch bật nhảy đàn hồi!
        spawnBurst(player.x + player.w / 2, player.y + player.h, "#FFFFFF", 6, 85);
        sfxJump(helpers.soundOn());
      }
    }

    function hurtPlayer() {
      if (player.invuln > 0 || player.starT > 0) return;
      if (player.big) {
        player.big = false;
        player.h = 36;
        player.y += 10;
        player.invuln = 1.6;
        tone(helpers.soundOn(), 380, 160, 0.25, "sawtooth", 0.12);
        addPopup(player.x + 14, player.y, "Thu nhỏ!", "#FCA5A5");
        syncHud();
        return;
      }
      lives--;
      tone(helpers.soundOn(), 320, 110, 0.32, "sawtooth", 0.14);
      if (lives <= 0) {
        gameState = "gameover";
        SH.markLevelDone(helpers.activeId, "kids34_mario_quest", "played");
      } else {
        // Hồi sinh an toàn ngay đầu vùng gần nhất
        player.x = Math.max(64, player.x - 120);
        player.y = 4 * TILE;
        player.vx = 0; player.vy = 0;
        player.invuln = 1.8;
      }
      syncHud();
    }

    function resolveEntityTiles(ent, isPlayer) {
      // Trục X
      ent.x += ent.vx * ent._dt;
      if (ent.x < 0) { ent.x = 0; if (!isPlayer) ent.vx = -ent.vx; }
      if (ent.x + ent.w > mapCols * TILE) ent.x = mapCols * TILE - ent.w;
      const topR = Math.max(0, Math.floor(ent.y / TILE));
      const botR = Math.min(ROWS - 1, Math.floor((ent.y + ent.h - 1) / TILE));
      if (ent.vx > 0) {
        const rightC = Math.min(mapCols - 1, Math.floor((ent.x + ent.w) / TILE));
        for (let r = topR; r <= botR; r++) {
          if (isSolid(grid[r][rightC])) {
            ent.x = rightC * TILE - ent.w - 0.1;
            if (!isPlayer) ent.vx = -ent.vx; else ent.vx = 0;
            break;
          }
        }
      } else if (ent.vx < 0) {
        const leftC = Math.max(0, Math.floor(ent.x / TILE));
        for (let r = topR; r <= botR; r++) {
          if (isSolid(grid[r][leftC])) {
            ent.x = (leftC + 1) * TILE + 0.1;
            if (!isPlayer) ent.vx = -ent.vx; else ent.vx = 0;
            break;
          }
        }
      }

      // Trục Y
      ent.vy = Math.min(680, ent.vy + 1320 * ent._dt);
      ent.y += ent.vy * ent._dt;
      ent.onGround = false;
      const leftC = Math.max(0, Math.floor((ent.x + 2) / TILE));
      const rightC = Math.min(mapCols - 1, Math.floor((ent.x + ent.w - 2) / TILE));
      if (ent.vy >= 0) {
        const footR = Math.floor((ent.y + ent.h) / TILE);
        if (footR >= 0 && footR < ROWS) {
          for (let c = leftC; c <= rightC; c++) {
            if (isPlayer && grid[footR][c] === "J") {
              ent.y = footR * TILE - ent.h;
              ent.vy = -720;
              sfxJump(helpers.soundOn());
              addPopup(ent.x + 14, ent.y, "Bật siêu cao! 🟣", "#C084FC");
              return;
            }
            if (isSolid(grid[footR][c])) {
              ent.y = footR * TILE - ent.h;
              ent.vy = 0;
              ent.onGround = true;
              break;
            }
          }
        }
      } else if (ent.vy < 0) {
        const headR = Math.floor(ent.y / TILE);
        if (headR >= 0 && headR < ROWS) {
          for (let c = leftC; c <= rightC; c++) {
            if (isSolid(grid[headR][c])) {
              ent.y = (headR + 1) * TILE + 0.1;
              ent.vy = 20;
              if (isPlayer) bumpBlock(headR, c);
              break;
            }
          }
        }
      }
    }

    function update(dt) {
      animT += dt;
      if (trauma > 0) trauma = Math.max(0, trauma - dt * 1.8);
      if (paused || gameState !== "play") return;

      if (player.invuln > 0) player.invuln -= dt;
      if (player.starT > 0) player.starT -= dt;
      player.sx += (1 - player.sx) * Math.min(1, dt * 14);
      player.sy += (1 - player.sy) * Math.min(1, dt * 14);

      const moveDir = (holdRight || keys.ArrowRight || keys.KeyD ? 1 : 0) - (holdLeft || keys.ArrowLeft || keys.KeyA ? 1 : 0);
      const maxSpd = player.starT > 0 ? 310 : 255;
      if (moveDir !== 0) {
        player.vx += moveDir * 1450 * dt;
        player.vx = Math.max(-maxSpd, Math.min(maxSpd, player.vx));
        player.facing = moveDir;
        player.walkAnim += dt * 12;
        if (player.onGround && Math.random() < 0.18) {
          particles.push({ x: player.x + player.w / 2 - moveDir * 10, y: player.y + player.h - 2, vx: -moveDir * 35, vy: -22 - Math.random() * 20, r: 3.5, col: "rgba(255,255,255,0.75)", life: 0.28, maxLife: 0.28 });
        }
      } else {
        player.vx *= Math.pow(0.001, dt);
        if (Math.abs(player.vx) < 8) player.vx = 0;
      }

      const wasGround = player.onGround;
      const prevVy = player.vy;
      player._dt = dt;
      resolveEntityTiles(player, true);
      if (player.onGround && !wasGround && prevVy > 180) {
        player.sx = 1.26; player.sy = 0.76; // Đáp đất nhún đàn hồi + bụi trắng!
        spawnBurst(player.x + player.w / 2, player.y + player.h, "#FFFFFF", 7, 75);
      }
      if (player.onGround) player.coyote = 0.12;
      else if (wasGround) player.coyote = 0.12;
      else if (player.coyote > 0) player.coyote -= dt;

      // Rơi xuống hố -> mất tim & hồi sinh an toàn
      if (player.y > H + 40) hurtPlayer();

      // Camera bám mượt theo nhân vật
      const targetCam = Math.max(0, Math.min(mapCols * TILE - W, player.x - W * 0.36));
      camX += (targetCam - camX) * Math.min(1, dt * 10);

      // Ăn xu lơ lửng
      coins.forEach((cn) => {
        if (cn.taken) return;
        cn.phase += dt * 5;
        if (Math.hypot(player.x + player.w / 2 - cn.x, player.y + player.h / 2 - cn.y) < 28) {
          cn.taken = true;
          coinCount++; score += 20;
          sfxCoin(helpers.soundOn());
          spawnBurst(cn.x, cn.y, "#FDE047", 9, 130);
          addPopup(cn.x, cn.y - 10, "+20", "#FEF08A");
          syncHud();
        }
      });

      // Vật phẩm Nấm & Sao
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it._dt = dt;
        resolveEntityTiles(it, false);
        if (it.kind === "star" && it.onGround) it.vy = -360;
        if (player.x < it.x + it.w && player.x + player.w > it.x && player.y < it.y + it.h && player.y + player.h > it.y) {
          if (it.kind === "mushroom") {
            if (!player.big) { player.big = true; player.y -= 10; player.h = 46; }
            score += 200;
            addPopup(player.x + 14, player.y - 12, "🍄 SIÊU LỚN!", "#4ADE80");
          } else {
            player.starT = 8.0;
            score += 300;
            addPopup(player.x + 14, player.y - 12, "⭐ BẤT TỬ 8s!", "#FACC15");
          }
          sfxPower(helpers.soundOn());
          items.splice(i, 1);
          syncHud();
        }
      }

      // Quái vật đi bộ (Nấm nâu & Rùa xanh)
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (e.dead) { e.deadT -= dt; if (e.deadT <= 0) enemies.splice(i, 1); continue; }
        if (Math.abs(e.x - player.x) > W + 120) continue;
        e._dt = dt;
        resolveEntityTiles(e, false);
        if (e.y > H + 50) { enemies.splice(i, 1); continue; }

        // Kiểm tra va chạm với Mario
        if (player.x < e.x + e.w && player.x + player.w > e.x && player.y < e.y + e.h && player.y + player.h > e.y) {
          const stomping = player.vy > 0 && (player.y + player.h - player.vy * dt) <= e.y + 16;
          if (player.starT > 0 || stomping) {
            e.dead = true; e.deadT = 0.28;
            if (stomping) { player.vy = -360; player.sx = 0.8; player.sy = 1.24; }
            trauma = Math.min(1, trauma + 0.28);
            score += 100;
            sfxStomp(helpers.soundOn());
            spawnBurst(e.x + 16, e.y + 14, "#FDE047", 12, 165);
            addPopup(e.x + 16, e.y - 8, "+100 ⭐", "#4ADE80");
            syncHud();
          } else {
            hurtPlayer();
          }
        }
      }

      // V15: Cây Ăn Thịt Ống Cống (Piranha Plant) trồi lên thụt xuống nhịp nhàng!
      for (let i = piranhas.length - 1; i >= 0; i--) {
        const pp = piranhas[i];
        if (pp.dead) continue;
        const nearPipe = Math.abs((player.x + player.w / 2) - pp.x) < 42;
        if (!(nearPipe && pp.rise < 0.08)) {
          pp.phase += dt * 1.45;
        }
        const wave = Math.sin(pp.phase);
        pp.rise = wave > 0.05 ? Math.min(1, (wave - 0.05) / 0.65) : 0;
        if (pp.rise > 0.25) {
          const ph = pp.rise * 36;
          const px0 = pp.x - 13, py0 = pp.baseY - ph, pw = 26;
          if (player.x < px0 + pw && player.x + player.w > px0 && player.y < pp.baseY && player.y + player.h > py0) {
            if (player.starT > 0) {
              pp.dead = true; score += 200;
              trauma = Math.min(1, trauma + 0.3);
              sfxStomp(helpers.soundOn());
              spawnBurst(pp.x, py0 + 12, "#EF4444", 16, 185);
              addPopup(pp.x, py0 - 8, "🌺 +200 ⭐", "#FDE047");
              syncHud();
            } else {
              hurtPlayer();
            }
          }
        }
      }

      // Chạm Cột Cờ Chiến Thắng!
      if (player.x + player.w >= flagX) {
        score += 500;
        for (let k = 0; k < 36; k++) {
          spawnBurst(flagX + (Math.random() - 0.5) * 80, 180 + Math.random() * 140, ["#FDE047", "#4ADE80", "#38BDF8", "#F472B6"][k % 4], 1, 210);
        }
        if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(helpers.soundOn());
        else sfxWin(helpers.soundOn());
        SH.markLevelDone(helpers.activeId, "kids34_mario_quest", "lvl_" + lvlIdx);
        if (lvlIdx < LEVELS.length - 1) gameState = "levelwin";
        else gameState = "allwin";
        if (helpers.soundOn()) helpers.playUrl("/app/voices/vi/praise_wow.mp3", false);
        syncHud();
      }

      for (let i = bumps.length - 1; i >= 0; i--) { bumps[i].t -= dt; if (bumps[i].t <= 0) bumps.splice(i, 1); }
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 420 * dt; pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }
      for (let i = popups.length - 1; i >= 0; i--) { popups[i].y -= 36 * dt; popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
      const pf = container.querySelector("#mq-prog-fill");
      if (pf) pf.style.width = Math.min(100, Math.max(4, Math.round((player.x / Math.max(1, flagX)) * 100))) + "%";
    }

    function drawPlayer(ctx, p) {
      ctx.save();
      ctx.translate(p.x - camX + p.w / 2, p.y + p.h);
      if (p.invuln > 0 && Math.floor(p.invuln * 16) % 2 === 0) ctx.globalAlpha = 0.45;
      const sc = p.big ? 1.24 : 1.0;
      ctx.scale(p.facing * sc * (p.sx || 1), sc * (p.sy || 1));
      if (p.starT > 0) {
        ctx.shadowColor = `hsl(${(performance.now() * 0.5) % 360}, 95%, 58%)`;
        ctx.shadowBlur = 18;
      }
      // Bóng mềm dưới chân Mario khi đứng trên đất
      if (p.onGround) {
        ctx.fillStyle = "rgba(15,23,42,0.28)";
        ctx.beginPath(); ctx.ellipse(0, 0, 13, 3.8, 0, 0, Math.PI * 2); ctx.fill();
      }
      const step = p.onGround ? Math.sin(p.walkAnim) * 5 : 4;
      // Tay sau găng trắng
      ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-14 - step * 0.5, -24, 8, 10, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-11 - step * 0.5, -13, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Đôi giày da nâu 3D có đế sáng
      ctx.fillStyle = "#78350F"; ctx.strokeStyle = "#451A03"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(-6 + step, -4.5, 7.5, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(7 - step, -4.5, 7.5, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Áo đỏ & Yếm xanh 3D bóng mượt
      ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-12, -25, 24, 10, 4); ctx.fill(); ctx.stroke();
      const ov = ctx.createLinearGradient(-10, -21, 10, -6);
      ov.addColorStop(0, "#3B82F6"); ov.addColorStop(1, "#1D4ED8");
      ctx.fillStyle = ov; ctx.strokeStyle = "#1E3A8A"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-10, -21, 20, 15, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FDE047";
      ctx.beginPath(); ctx.arc(-4.5, -15, 2.5, 0, Math.PI * 2); ctx.arc(5, -15, 2.5, 0, Math.PI * 2); ctx.fill();
      // Tay trước găng trắng vung mạnh khi chạy
      ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(6 + step * 0.5, -24, 8, 10, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(11 + step * 0.5, -13, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Mặt tròn 3D, mũi củ tỏi, mắt sáng & ria mép đặc trưng!
      const fg = ctx.createRadialGradient(-2, -33, 2, 0, -30, 12);
      fg.addColorStop(0, "#FFEDD5"); fg.addColorStop(1, "#FB923C");
      ctx.fillStyle = fg; ctx.strokeStyle = "#9A3412"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, -30, 11.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FDBA74"; ctx.beginPath(); ctx.ellipse(10, -29.5, 4.5, 3.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(5, -32, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(5.8, -32, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#451A03";
      ctx.beginPath(); ctx.ellipse(6, -26.2, 6.2, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      // Mũ đỏ Mario 3D có huy hiệu chữ M trắng!
      const cg = ctx.createLinearGradient(-12, -44, 14, -33);
      cg.addColorStop(0, "#F87171"); cg.addColorStop(0.6, "#EF4444"); cg.addColorStop(1, "#B91C1C");
      ctx.fillStyle = cg; ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -34, 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-2, -37.5, 17, 4.8, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(3.5, -40, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#DC2626"; ctx.font = "900 7px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("M", 3.5, -39.5);
      ctx.restore();
    }

    function renderCanvas() {
      const cv = container.querySelector("#ap-mq-cv");
      if (!cv) return;
      const ctx = cv.getContext("2d");
      const lv = LEVELS[lvlIdx];
      ctx.save();
      if (trauma > 0) {
        const sh = trauma * trauma * 11;
        ctx.translate((Math.random() * 2 - 1) * sh, (Math.random() * 2 - 1) * sh);
      }

      // 1. Phông cảnh 3D Pixar Vương Quốc Nấm cuộn parallax mượt mà + Phủ sắc theo từng Màn (Đồng Cỏ / Hoàng Hôn / Lâu Đài Đêm)!
      const has3dMario = bgMario && bgMario.complete && bgMario.naturalWidth > 0;
      if (has3dMario) {
        const panMax = Math.max(1, mapCols * TILE - W);
        const panOff = Math.round((camX / panMax) * 90);
        ctx.drawImage(bgMario, -panOff, 0, W + 96, H);
        if (lvlIdx === 1) { ctx.fillStyle = "rgba(234, 88, 12, 0.34)"; ctx.fillRect(0, 0, W, H); }
        else if (lvlIdx === 2) { ctx.fillStyle = "rgba(15, 23, 42, 0.64)"; ctx.fillRect(0, 0, W, H); }
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, lv.skyTop); g.addColorStop(0.7, lv.skyBot); g.addColorStop(1, lvlIdx === 2 ? "#312E81" : "#FFFFFF");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }

      if (!has3dMario) {
        const sunX = W - 118, sunY = 74;
        const sunHalo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 92);
        sunHalo.addColorStop(0, lvlIdx === 2 ? "rgba(254,249,195,0.95)" : "rgba(254,240,138,0.95)");
        sunHalo.addColorStop(0.45, lvlIdx === 2 ? "rgba(196,181,253,0.35)" : "rgba(253,224,71,0.32)");
        sunHalo.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = sunHalo; ctx.beginPath(); ctx.arc(sunX, sunY, 92, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = lvlIdx === 2 ? "#FEF9C3" : "#FEF08A";
        ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, Math.PI * 2); ctx.fill();
      }
      if (lvlIdx !== 2) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const rayG = ctx.createLinearGradient(80, 0, 320, H);
        rayG.addColorStop(0, "rgba(255,250,205,0.18)"); rayG.addColorStop(1, "rgba(255,250,205,0)");
        ctx.fillStyle = rayG;
        for (let r = 0; r < 3; r++) {
          const sway = Math.sin(animT * 0.9 + r) * 18;
          ctx.beginPath();
          ctx.moveTo(40 + r * 140 + sway, 0); ctx.lineTo(100 + r * 140 + sway, 0);
          ctx.lineTo(250 + r * 140, H); ctx.lineTo(170 + r * 140, H);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      // 2. Dãy núi, mây & đồi fallback (chỉ vẽ khi chưa có ảnh 3D Pixar; riêng Màn 3 vẫn vẽ sao lấp lánh!)
      if (!has3dMario) {
        ctx.fillStyle = lvlIdx === 0 ? "rgba(56,189,248,0.32)" : (lvlIdx === 1 ? "rgba(234,88,12,0.28)" : "rgba(76,29,149,0.5)");
        for (let i = 0; i < 6; i++) {
          const mx = ((i * 290 - camX * 0.18) % (W + 320) + W + 320) % (W + 320) - 160;
          ctx.beginPath(); ctx.moveTo(mx - 130, H - 72); ctx.quadraticCurveTo(mx, H - 250 - (i % 2) * 45, mx + 130, H - 72); ctx.closePath(); ctx.fill();
        }
        for (let i = 0; i < 12; i++) {
          const px = ((i * 190 - camX * 0.32) % (W + 180) + W + 180) % (W + 180) - 90;
          const py = 44 + (i % 3) * 34;
          ctx.fillStyle = "rgba(186,230,253,0.55)";
          ctx.beginPath(); ctx.ellipse(px + 20, py + 12, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.96)";
          ctx.beginPath(); ctx.arc(px, py + 2, 16, 0, Math.PI * 2); ctx.arc(px + 18, py - 6, 22, 0, Math.PI * 2); ctx.arc(px + 38, py + 2, 16, 0, Math.PI * 2); ctx.fill();
        }
        for (let i = 0; i < 8; i++) {
          const hx = ((i * 250 - camX * 0.5) % (W + 260) + W + 260) % (W + 260) - 130;
          const hr = 82 + (i % 2) * 24;
          const hg = ctx.createLinearGradient(hx, H - 72 - hr, hx, H - 72);
          hg.addColorStop(0, lv.hillCol); hg.addColorStop(1, lv.groundTop);
          ctx.fillStyle = hg; ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(hx, H - 72, hr, Math.PI, 0); ctx.fill(); ctx.stroke();
        }
      } else if (lvlIdx === 2) {
        for (let i = 0; i < 18; i++) {
          const px = ((i * 130 - camX * 0.25) % (W + 120) + W + 120) % (W + 120) - 60;
          const py = 28 + (i % 4) * 34;
          ctx.fillStyle = `rgba(254,240,138,${0.5 + Math.sin(animT * 3 + i) * 0.4})`;
          ctx.beginPath(); ctx.arc(px, py, 2.2 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }
      }

      // V15: Vẽ Cây Ăn Thịt Ống Cống (Piranha Plant) TRƯỚC khi vẽ miệng ống cống để nó trồi ra từ bên trong ống thật 3D!
      piranhas.forEach((pp) => {
        if (pp.dead || pp.rise <= 0.02) return;
        const sx = Math.round(pp.x - camX);
        if (sx < -40 || sx > W + 40) return;
        const emerge = pp.rise * 36;
        const topY = pp.baseY - emerge;
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx - 24, pp.baseY - 46, 48, 46);
        ctx.clip();
        // Cuống xanh & 2 chiếc lá 3D
        ctx.fillStyle = "#16A34A"; ctx.strokeStyle = "#14532D"; ctx.lineWidth = 2;
        ctx.fillRect(sx - 4, topY + 14, 8, emerge); ctx.strokeRect(sx - 4, topY + 14, 8, emerge);
        ctx.beginPath(); ctx.ellipse(sx - 9, topY + 26, 7, 4, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(sx + 9, topY + 26, 7, 4, 0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Đầu hoa ăn thịt đỏ chấm trắng + hàm răng nhọn đớp đớp!
        const chomp = 0.22 + Math.abs(Math.sin(animT * 7.5 + pp.c)) * 0.42;
        const hg = ctx.createRadialGradient(sx - 4, topY + 7, 2, sx, topY + 11, 16);
        hg.addColorStop(0, "#F87171"); hg.addColorStop(0.6, "#DC2626"); hg.addColorStop(1, "#7F1D1D");
        ctx.fillStyle = hg; ctx.strokeStyle = "#450A0A"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, topY + 11, 14, -Math.PI / 2 + chomp, Math.PI * 1.5 - chomp);
        ctx.lineTo(sx, topY + 11);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Môi trắng & răng nhọn
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(sx + Math.cos(-Math.PI / 2 + chomp) * 13, topY + 11 + Math.sin(-Math.PI / 2 + chomp) * 13);
        ctx.lineTo(sx, topY + 11);
        ctx.lineTo(sx + Math.cos(-Math.PI / 2 - chomp) * 13, topY + 11 + Math.sin(-Math.PI / 2 - chomp) * 13);
        ctx.stroke();
        // Chấm bi trắng đặc trưng trên bầu hoa
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.arc(sx - 6, topY + 14, 2.8, 0, Math.PI * 2); ctx.arc(sx + 6, topY + 15, 2.5, 0, Math.PI * 2); ctx.arc(sx, topY + 20, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // 5. Vẽ các ô gạch 3D đổ bóng & chi tiết sắc nét!
      const c0 = Math.max(0, Math.floor(camX / TILE) - 1);
      const c1 = Math.min(mapCols - 1, Math.ceil((camX + W) / TILE) + 1);
      for (let r = 0; r < ROWS; r++) {
        for (let c = c0; c <= c1; c++) {
          const ch = grid[r][c];
          if (ch === ".") continue;
          const b = bumps.find((x) => x.r === r && x.c === c);
          const offY = b ? -Math.sin((b.t / 0.16) * Math.PI) * 11 : 0;
          const x = Math.round(c * TILE - camX), y = Math.round(r * TILE + offY);

          if (ch === "#") {
            const dg = ctx.createLinearGradient(x, y, x, y + TILE);
            dg.addColorStop(0, lv.groundBody); dg.addColorStop(1, "#451A03");
            ctx.fillStyle = dg; ctx.fillRect(x, y, TILE, TILE);
            // Viên sỏi nhẹ trong đất
            ctx.fillStyle = "rgba(255,255,255,0.12)";
            ctx.beginPath(); ctx.roundRect(x + 6, y + 18, 11, 7, 3); ctx.roundRect(x + 22, y + 26, 12, 8, 3); ctx.fill();
            if (r === 0 || grid[r - 1][c] !== "#") {
              const gg = ctx.createLinearGradient(x, y, x, y + 13);
              gg.addColorStop(0, "#86EFAC"); gg.addColorStop(0.5, lv.groundTop); gg.addColorStop(1, "#15803D");
              ctx.fillStyle = gg; ctx.beginPath(); ctx.roundRect(x, y, TILE, 13, [4, 4, 6, 6]); ctx.fill();
              if ((c * 3) % 4 === 0) {
                ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(x + 14, y - 3, 3, 0, Math.PI * 2); ctx.fill();
              }
            }
            ctx.strokeStyle = "rgba(0,0,0,0.18)"; ctx.lineWidth = 1.2; ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
          } else if (ch === "B") {
            const bg = ctx.createLinearGradient(x, y, x, y + TILE);
            bg.addColorStop(0, "#F59E0B"); bg.addColorStop(1, "#B45309");
            ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x + 1, y + 1, TILE - 2, TILE - 2, 4); ctx.fill();
            ctx.strokeStyle = "#78350F"; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + 2, y + 20); ctx.lineTo(x + TILE - 2, y + 20); ctx.moveTo(x + 20, y + 2); ctx.lineTo(x + 20, y + 20); ctx.moveTo(x + 10, y + 20); ctx.lineTo(x + 10, y + TILE - 2); ctx.moveTo(x + 30, y + 20); ctx.lineTo(x + 30, y + TILE - 2); ctx.stroke();
            ctx.fillStyle = "rgba(255,255,255,0.32)"; ctx.fillRect(x + 3, y + 3, TILE - 6, 4);
          } else if (ch === "?" || ch === "M" || ch === "S") {
            const pulse = 0.85 + Math.sin(animT * 5 + c) * 0.15;
            const qg = ctx.createLinearGradient(x, y, x, y + TILE);
            qg.addColorStop(0, "#FEF08A"); qg.addColorStop(0.5, "#FACC15"); qg.addColorStop(1, "#D97706");
            ctx.fillStyle = qg; ctx.beginPath(); ctx.roundRect(x + 1, y + 1, TILE - 2, TILE - 2, 6); ctx.fill();
            ctx.strokeStyle = "#92400E"; ctx.lineWidth = 2.8; ctx.stroke();
            ctx.fillStyle = "#92400E";
            [[6, 6], [34, 6], [6, 34], [34, 34]].forEach(([rx, ry]) => { ctx.beginPath(); ctx.arc(x + rx, y + ry, 2, 0, Math.PI * 2); ctx.fill(); });
            ctx.save(); ctx.globalAlpha = pulse;
            ctx.fillStyle = "#78350F"; ctx.font = "900 24px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText("?", x + 21.5, y + 22.5);
            ctx.fillStyle = "#FFFFFF"; ctx.fillText("?", x + 20, y + 21);
            ctx.restore();
          } else if (ch === "U") {
            ctx.fillStyle = "#94A3B8"; ctx.beginPath(); ctx.roundRect(x + 1, y + 1, TILE - 2, TILE - 2, 5); ctx.fill();
            ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.4; ctx.stroke();
            ctx.fillStyle = "#64748B";
            [[7, 7], [33, 7], [7, 33], [33, 33]].forEach(([rx, ry]) => { ctx.beginPath(); ctx.arc(x + rx, y + ry, 1.8, 0, Math.PI * 2); ctx.fill(); });
          } else if (ch === "P") {
            // Ống cống xanh 3D bóng kim loại cực thật!
            const pg = ctx.createLinearGradient(x + 2, y, x + TILE - 2, y);
            pg.addColorStop(0, "#15803D"); pg.addColorStop(0.28, "#86EFAC"); pg.addColorStop(0.42, "#DCFCE7"); pg.addColorStop(0.7, "#22C55E"); pg.addColorStop(1, "#14532D");
            ctx.fillStyle = pg; ctx.fillRect(x + 2, y, TILE - 4, TILE);
            ctx.strokeStyle = "#052E16"; ctx.lineWidth = 2.4; ctx.strokeRect(x + 2, y, TILE - 4, TILE);
            if (r > 0 && grid[r - 1][c] !== "P") {
              ctx.fillStyle = pg; ctx.beginPath(); ctx.roundRect(x - 4, y, TILE + 8, 15, 4); ctx.fill(); ctx.stroke();
            }
          } else if (ch === "J") {
            ctx.fillStyle = "#9333EA"; ctx.strokeStyle = "#581C87"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.roundRect(x + 4, y + 22, TILE - 8, 18, 4); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.roundRect(x + 2, y + 14, TILE - 4, 9, 4); ctx.fill(); ctx.stroke();
          }
        }
      }

      // 6. Cột Cờ Vàng & Lâu Đài Vương Quốc Nấm 3D!
      const fx = Math.round(flagX - camX);
      if (fx > -80 && fx < W + 160) {
        ctx.fillStyle = "#E2E8F0"; ctx.strokeStyle = "#64748B"; ctx.lineWidth = 2;
        ctx.fillRect(fx, 128, 8, 232); ctx.strokeRect(fx, 128, 8, 232);
        const fg2 = ctx.createRadialGradient(fx + 2, 122, 2, fx + 4, 125, 11);
        fg2.addColorStop(0, "#FEF9C3"); fg2.addColorStop(1, "#D97706");
        ctx.fillStyle = fg2; ctx.beginPath(); ctx.arc(fx + 4, 125, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#991B1B"; ctx.lineWidth = 2;
        const fw = Math.sin(animT * 6) * 5;
        ctx.beginPath(); ctx.moveTo(fx + 8, 136); ctx.lineTo(fx + 66, 154 + fw); ctx.lineTo(fx + 8, 178); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Lâu đài đá có tháp canh & cổng vòm
        ctx.fillStyle = "#B45309"; ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2.4;
        ctx.fillRect(fx + 40, 268, 84, 92); ctx.strokeRect(fx + 40, 268, 84, 92);
        ctx.fillRect(fx + 56, 234, 52, 34); ctx.strokeRect(fx + 56, 234, 52, 34);
        for (let t = 0; t < 4; t++) { ctx.fillRect(fx + 40 + t * 22, 256, 14, 12); ctx.strokeRect(fx + 40 + t * 22, 256, 14, 12); }
        ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(fx + 82, 360, 22, Math.PI, 0); ctx.fill();
      }

      // 7. Xu lơ lửng xoay sáng lấp lánh 3D
      coins.forEach((cn) => {
        if (cn.taken) return;
        const cx = cn.x - camX;
        if (cx < -20 || cx > W + 20) return;
        const wScale = Math.max(0.28, Math.abs(Math.cos(cn.phase)));
        const bob = Math.sin(cn.phase * 1.4) * 3;
        ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#B45309"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(cx, cn.y + bob, 12 * wScale, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FEF9C3";
        ctx.beginPath(); ctx.ellipse(cx - 2 * wScale, cn.y + bob - 4, 4 * wScale, 6, 0, 0, Math.PI * 2); ctx.fill();
      });

      // 8. Nấm & Sao
      items.forEach((it) => {
        const ix = it.x - camX + 15, iy = it.y + 15;
        ctx.font = "28px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(it.kind === "mushroom" ? "🍄" : "⭐", ix, iy);
      });

      // 9. Quái vật 3D bước đi sinh động (Goomba & Koopa)
      enemies.forEach((e) => {
        const ex = e.x - camX;
        if (ex < -40 || ex > W + 40) return;
        const wad = Math.sin(animT * 10 + e.x * 0.05) * 3;
        ctx.save();
        ctx.translate(ex + 16, e.y + (e.dead ? 25 : 16));
        if (e.dead) ctx.scale(1.3, 0.32);
        if (e.kind === "E") {
          ctx.fillStyle = "#451A03";
          ctx.beginPath(); ctx.ellipse(-7 + wad, 14, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.ellipse(7 - wad, 14, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FEF3C7"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.roundRect(-9, 1, 18, 13, 4); ctx.fill(); ctx.stroke();
          const eg = ctx.createRadialGradient(-4, -8, 2, 0, -2, 18);
          eg.addColorStop(0, "#D97706"); eg.addColorStop(1, "#78350F");
          ctx.fillStyle = eg; ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 3, 16.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(-5.5, -3, 3.6, 4.6, 0, 0, Math.PI * 2); ctx.ellipse(5.5, -3, 3.6, 4.6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(-4.8, -2.5, 1.9, 0, Math.PI * 2); ctx.arc(4.8, -2.5, 1.9, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(-2, -5.5); ctx.moveTo(10, -8); ctx.lineTo(2, -5.5); ctx.stroke();
        } else {
          const kg = ctx.createRadialGradient(-4, -2, 2, 0, 3, 17);
          kg.addColorStop(0, "#86EFAC"); kg.addColorStop(1, "#15803D");
          ctx.fillStyle = kg; ctx.strokeStyle = "#14532D"; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.ellipse(0, 4, 15.5, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FEF08A"; ctx.strokeStyle = "#A16207"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(e.vx < 0 ? -13 : 13, -4 + wad * 0.4, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(e.vx < 0 ? -15 : 15, -5 + wad * 0.4, 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // 10. Mario Hero
      drawPlayer(ctx, player);

      // 11. Hạt bụi, vụn gạch & tia sao vàng!
      particles.forEach((pt) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.col; ctx.beginPath(); ctx.arc(pt.x - camX, pt.y, pt.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });

      // 12. Chữ thưởng nổi
      popups.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.col; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 3.5;
        ctx.font = "900 18px system-ui"; ctx.textAlign = "center";
        ctx.strokeText(p.txt, p.x - camX, p.y);
        ctx.fillText(p.txt, p.x - camX, p.y);
        ctx.restore();
      });

      if (gameState !== "play") {
        ctx.fillStyle = "rgba(15,23,42,0.72)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 34px system-ui"; ctx.textAlign = "center";
        const msg = gameState === "levelwin" ? "🚩 QUA MÀN XUẤT SẮC!" : (gameState === "allwin" ? "🏆 PHÁ ĐẢO VƯƠNG QUỐC NẤM!" : "🍄 HẾT TIM RỒI · THỬ LẠI NHÉ!");
        ctx.fillText(msg, W / 2, H / 2 - 28);
        ctx.fillStyle = "#FFFFFF"; ctx.font = "800 20px system-ui";
        ctx.fillText(`⭐ Điểm: ${score}   ·   💰 Xu vàng: ${coinCount}`, W / 2, H / 2 + 16);
      }
      ctx.restore();
    }

    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.04, (ts - (lastTs || ts)) / 1000);
      lastTs = ts;
      update(dt);
      renderCanvas();
      rafId = requestAnimationFrame(loop);
    }

    function syncHud() {
      const elHp = container.querySelector("#mq-hp");
      const elSc = container.querySelector("#mq-score");
      const elNext = container.querySelector("#mq-next-btn");
      if (elHp) elHp.textContent = "❤️".repeat(Math.max(0, lives)) + (player && player.big ? " 🍄Lớn" : "") + (player && player.starT > 0 ? " ⭐Bất tử" : "");
      if (elSc) elSc.textContent = `💰 ${coinCount}  ·  ⭐ ${score}`;
      if (elNext) elNext.style.display = gameState === "levelwin" ? "" : "none";
    }

    function renderShell() {
      const lvlBtns = LEVELS.map((lv, i) => `<button class="kw-chip${i === lvlIdx ? " is-active" : ""}" data-mq="lvl" data-i="${i}">${lv.name}</button>`).join("");
      const diffBtns = DIFFS.map((d, i) => `<button class="kw-chip${i === diffIdx ? " is-pink" : ""}" data-mq="diff" data-i="${i}">${d.label}</button>`).join("");

      container.innerHTML = `<div class="kw-shell ap-arcade">
        <div class="kw-topbar">
          <div class="kw-bar-group">${lvlBtns}</div>
          <div class="kw-bar-group">${diffBtns}
            <button class="kw-chip" data-mq="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
            <button class="kw-chip is-accent" data-mq="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-arc-wrap v9-frame-mario">
          <div class="v9-hud-ribbon is-mario">
            <span class="v9-pill" id="mq-hp">❤️❤️❤️❤️❤️</span>
            <div class="v9-prog-wrap">
              <span>🏃 Mario → 🏰 Lâu Đài</span>
              <div class="v9-prog-track"><i id="mq-prog-fill" style="width:4%"></i></div>
            </div>
            <span class="v9-pill is-hot" id="mq-score">💰 0 · ⭐ 0</span>
            <button class="kw-btn-lg is-green" id="mq-next-btn" data-mq="next-lvl" style="display:none;padding:6px 14px;font-size:13px">🚩 Sang Màn Tiếp ➡️</button>
          </div>
          <canvas id="ap-mq-cv" class="ap-arc-cv v9-canvas" width="${W}" height="${H}"></canvas>
        </div>
        <div class="ap-arc-pads">
          <div class="ap-pad-left">
            <button class="ap-ctrl-btn" data-mqhold="left">⬅️ Chạy Trái</button>
            <button class="ap-ctrl-btn" data-mqhold="right">Chạy Phải ➡️</button>
          </div>
          <button class="ap-ctrl-btn is-jump" data-mqjump="1">⬆️ NHẢY!</button>
        </div>
        <div class="ap-arc-tip">🍄 Chạy bằng nút ⬅️ ➡️ (hoặc phím A/D) · Nhảy bằng ⬆️ NHẢY! (hoặc phím Space/W) · Húc gạch ? lấy Nấm Lớn &amp; Sao Bất Tử!</div>
      </div>`;

      container.querySelectorAll("[data-mqhold]").forEach((b) => {
        const dir = b.dataset.mqhold;
        b.onpointerdown = (ev) => { ev.preventDefault(); if (dir === "left") holdLeft = true; else holdRight = true; };
        b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (dir === "left") holdLeft = false; else holdRight = false; };
      });
      const jb = container.querySelector("[data-mqjump]");
      if (jb) {
        jb.onpointerdown = (ev) => {
          ev.preventDefault();
          if (gameState === "gameover" || gameState === "allwin") { buildLevel(false); renderShell(); return; }
          if (gameState === "levelwin") { lvlIdx = (lvlIdx + 1) % LEVELS.length; buildLevel(true); renderShell(); return; }
          tryJump();
        };
      }
      syncHud();
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-mq]");
      if (!btn) return;
      const act = btn.dataset.mq;
      if (act === "lvl") { lvlIdx = Number(btn.dataset.i) || 0; buildLevel(false); renderShell(); }
      else if (act === "diff") { diffIdx = Number(btn.dataset.i) || 0; buildLevel(false); renderShell(); }
      else if (act === "reset") { buildLevel(false); renderShell(); }
      else if (act === "next-lvl") { lvlIdx = (lvlIdx + 1) % LEVELS.length; buildLevel(true); renderShell(); }
      else if (act === "bgm") {
        SH.toggleGameBgm(helpers);
        if (window.KIDPLUS_ARCADE_AUDIO) {
          if (SH.isGameBgmOn()) window.KIDPLUS_ARCADE_AUDIO.start("mario_kingdom", helpers, SH.isGameBgmOn);
          else window.KIDPLUS_ARCADE_AUDIO.stop();
        }
        renderShell();
      }
    };

    const onKeyDown = (ev) => {
      if (["ArrowLeft","ArrowRight","ArrowUp","Space"].includes(ev.code)) ev.preventDefault();
      keys[ev.code] = true;
      if (ev.code === "Space" || ev.code === "ArrowUp" || ev.code === "KeyW") tryJump();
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
    if (window.KIDPLUS_ARCADE_AUDIO) {
      SH.stopGameBgm();
      window.KIDPLUS_ARCADE_AUDIO.start("mario_kingdom", helpers, SH.isGameBgmOn);
    } else {
      SH.startGameBgm(helpers, "arcade");
    }
    buildLevel(false);
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  REG.registerGame({
    id: "kids34_mario_quest",
    family: true,
    subject: "cungchoi",
    kind: "mario-quest",
    mechanic: "match",
    title: { vi: "Nấm Mario Phiêu Lưu", en: "Mushroom Kingdom Quest" },
    tag: { vi: "60fps · 3 Màn · Húc Gạch ? & Nấm Lớn", en: "60fps · 3 Worlds · Classic Run & Jump" },
    desc: {
      vi: "Chạy nhảy 60fps vượt ống cống xanh, húc gạch dấu ? ăn Xu Vàng, Nấm Siêu Lớn & Sao Bất Tử, giẫm quái vật và chạm Cờ Lâu Đài!",
      en: "Classic 60fps run-and-jump adventure with ? blocks, Big Mushrooms, Rainbow Stars, pipes & castles!"
    },
    bg: "#BAE6FD",
    cardBg: "#F0F9FF",
    accent: "#EF4444",
    thumb: "/app/ui/ap_mario_quest.svg",
    cursor: "🍄"
  }, mountMarioQuest);
})();
