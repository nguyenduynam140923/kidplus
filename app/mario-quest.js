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
    let items = [];
    let popups = [];
    let bumps = [];
    let flagX = 55 * TILE;
    let camX = 0;
    let score = 0;
    let coinCount = 0;
    let lives = 5;
    let player = null;
    let keys = {};
    let holdLeft = false, holdRight = false;

    function buildLevel(keepStats) {
      const lv = LEVELS[lvlIdx];
      const df = DIFFS[diffIdx];
      if (!keepStats) { score = 0; coinCount = 0; lives = df.lives; }
      mapCols = lv.rows[0].length;
      grid = Array.from({ length: ROWS }, () => Array(mapCols).fill("."));
      coins = []; enemies = []; items = []; popups = []; bumps = [];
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
      player = {
        x: 64, y: 7 * TILE, w: 28, h: 36, vx: 0, vy: 0,
        onGround: false, coyote: 0, facing: 1,
        big: false, starT: 0, invuln: 0, walkAnim: 0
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

    function bumpBlock(r, c) {
      const ch = grid[r][c];
      bumps.push({ r, c, t: 0.16 });
      const bx = c * TILE + 20, by = r * TILE;
      if (ch === "?") {
        grid[r][c] = "U";
        coinCount++; score += 50;
        sfxCoin(helpers.soundOn());
        addPopup(bx, by - 14, "+50 🪙", "#FEF08A");
        syncHud();
      } else if (ch === "M") {
        grid[r][c] = "U";
        sfxPower(helpers.soundOn());
        items.push({ kind: "mushroom", x: c * TILE + 4, y: r * TILE - 34, w: 30, h: 30, vx: 86, vy: -120 });
      } else if (ch === "S") {
        grid[r][c] = "U";
        sfxPower(helpers.soundOn());
        items.push({ kind: "star", x: c * TILE + 4, y: r * TILE - 34, w: 30, h: 30, vx: 110, vy: -240 });
      } else if (ch === "B") {
        if (player.big) {
          grid[r][c] = ".";
          score += 20;
          sfxStomp(helpers.soundOn());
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
      if (paused || gameState !== "play") return;

      if (player.invuln > 0) player.invuln -= dt;
      if (player.starT > 0) player.starT -= dt;

      const moveDir = (holdRight || keys.ArrowRight || keys.KeyD ? 1 : 0) - (holdLeft || keys.ArrowLeft || keys.KeyA ? 1 : 0);
      const maxSpd = player.starT > 0 ? 310 : 255;
      if (moveDir !== 0) {
        player.vx += moveDir * 1450 * dt;
        player.vx = Math.max(-maxSpd, Math.min(maxSpd, player.vx));
        player.facing = moveDir;
        player.walkAnim += dt * 12;
      } else {
        player.vx *= Math.pow(0.001, dt);
        if (Math.abs(player.vx) < 8) player.vx = 0;
      }

      const wasGround = player.onGround;
      player._dt = dt;
      resolveEntityTiles(player, true);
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
            if (stomping) player.vy = -340;
            score += 100;
            sfxStomp(helpers.soundOn());
            addPopup(e.x + 16, e.y - 8, "+100 ⭐", "#4ADE80");
            syncHud();
          } else {
            hurtPlayer();
          }
        }
      }

      // Chạm Cột Cờ Chiến Thắng!
      if (player.x + player.w >= flagX) {
        score += 500;
        sfxWin(helpers.soundOn());
        SH.markLevelDone(helpers.activeId, "kids34_mario_quest", "lvl_" + lvlIdx);
        if (lvlIdx < LEVELS.length - 1) gameState = "levelwin";
        else gameState = "allwin";
        if (helpers.soundOn()) helpers.playUrl("/app/voices/vi/praise_wow.mp3", false);
        syncHud();
      }

      for (let i = bumps.length - 1; i >= 0; i--) { bumps[i].t -= dt; if (bumps[i].t <= 0) bumps.splice(i, 1); }
      for (let i = popups.length - 1; i >= 0; i--) { popups[i].y -= 36 * dt; popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    }

    function drawPlayer(ctx, p) {
      ctx.save();
      ctx.translate(p.x - camX + p.w / 2, p.y + p.h);
      if (p.invuln > 0 && Math.floor(p.invuln * 16) % 2 === 0) ctx.globalAlpha = 0.45;
      const sc = p.big ? 1.24 : 1.0;
      ctx.scale(p.facing * sc, sc);
      if (p.starT > 0) {
        ctx.shadowColor = `hsl(${(performance.now() * 0.5) % 360}, 95%, 58%)`;
        ctx.shadowBlur = 16;
      }
      // Đôi giày nâu bước chạy
      const step = p.onGround ? Math.sin(p.walkAnim) * 4 : 3;
      ctx.fillStyle = "#78350F";
      ctx.beginPath(); ctx.ellipse(-6 + step, -4, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7 - step, -4, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      // Yếm xanh dương & cúc vàng
      ctx.fillStyle = "#2563EB";
      ctx.fillRect(-10, -21, 20, 15);
      ctx.fillStyle = "#FACC15";
      ctx.beginPath(); ctx.arc(-4, -15, 2.2, 0, Math.PI * 2); ctx.arc(5, -15, 2.2, 0, Math.PI * 2); ctx.fill();
      // Áo đỏ
      ctx.fillStyle = "#EF4444";
      ctx.fillRect(-12, -24, 24, 6);
      // Mặt & Mũi
      ctx.fillStyle = "#FDBA74";
      ctx.beginPath(); ctx.arc(0, -30, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1E293B";
      ctx.beginPath(); ctx.arc(5, -31, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#78350F";
      ctx.fillRect(1, -26, 9, 3);
      // Mũ đỏ Mario biểu tượng
      ctx.fillStyle = "#EF4444";
      ctx.beginPath(); ctx.arc(0, -34, 11.5, Math.PI, 0); ctx.fill();
      ctx.fillRect(-3, -36, 17, 4.5);
      ctx.restore();
    }

    function renderCanvas() {
      const cv = container.querySelector("#ap-mq-cv");
      if (!cv) return;
      const ctx = cv.getContext("2d");
      const lv = LEVELS[lvlIdx];

      // Bầu trời gradient
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, lv.skyTop); g.addColorStop(1, lv.skyBot);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Mây / Sao nền parallax
      ctx.fillStyle = lvlIdx === 2 ? "rgba(254,240,138,0.8)" : "rgba(255,255,255,0.85)";
      for (let i = 0; i < 14; i++) {
        const px = ((i * 190 - camX * 0.35) % (W + 180) + W + 180) % (W + 180) - 90;
        const py = 46 + (i % 3) * 34;
        if (lvlIdx === 2) {
          ctx.beginPath(); ctx.arc(px, py, 2.5 + (i % 2), 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(px, py, 18, 0, Math.PI * 2); ctx.arc(px + 18, py - 6, 22, 0, Math.PI * 2); ctx.arc(px + 38, py, 16, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Đồi núi nền parallax
      ctx.fillStyle = lv.hillCol;
      for (let i = 0; i < 8; i++) {
        const hx = ((i * 260 - camX * 0.5) % (W + 260) + W + 260) % (W + 260) - 130;
        ctx.beginPath(); ctx.arc(hx, H - 72, 90, Math.PI, 0); ctx.fill();
      }

      // Vẽ các ô gạch nhìn thấy trong khung hình
      const c0 = Math.max(0, Math.floor(camX / TILE) - 1);
      const c1 = Math.min(mapCols - 1, Math.ceil((camX + W) / TILE) + 1);
      for (let r = 0; r < ROWS; r++) {
        for (let c = c0; c <= c1; c++) {
          const ch = grid[r][c];
          if (ch === ".") continue;
          const b = bumps.find((x) => x.r === r && x.c === c);
          const offY = b ? -Math.sin((b.t / 0.16) * Math.PI) * 10 : 0;
          const x = Math.round(c * TILE - camX), y = Math.round(r * TILE + offY);

          if (ch === "#") {
            ctx.fillStyle = lv.groundBody; ctx.fillRect(x, y, TILE, TILE);
            if (r === 0 || grid[r - 1][c] !== "#") {
              ctx.fillStyle = lv.groundTop; ctx.fillRect(x, y, TILE, 10);
            }
            ctx.strokeStyle = "rgba(0,0,0,0.16)"; ctx.lineWidth = 1.5; ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
          } else if (ch === "B") {
            ctx.fillStyle = "#D97706"; ctx.fillRect(x, y, TILE, TILE);
            ctx.strokeStyle = "#78350F"; ctx.lineWidth = 2.5; ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
            ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.lineTo(x + TILE, y + 20); ctx.moveTo(x + 20, y); ctx.lineTo(x + 20, y + 20); ctx.stroke();
          } else if (ch === "?" || ch === "M" || ch === "S") {
            ctx.fillStyle = "#FACC15"; ctx.fillRect(x + 1, y + 1, TILE - 2, TILE - 2);
            ctx.strokeStyle = "#B45309"; ctx.lineWidth = 3; ctx.strokeRect(x + 1.5, y + 1.5, TILE - 3, TILE - 3);
            ctx.fillStyle = "#FFFFFF"; ctx.font = "900 24px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText("?", x + 20, y + 21);
          } else if (ch === "U") {
            ctx.fillStyle = "#94A3B8"; ctx.fillRect(x + 1, y + 1, TILE - 2, TILE - 2);
            ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.5; ctx.strokeRect(x + 1.5, y + 1.5, TILE - 3, TILE - 3);
          } else if (ch === "P") {
            ctx.fillStyle = "#22C55E"; ctx.fillRect(x + 2, y, TILE - 4, TILE);
            ctx.fillStyle = "#86EFAC"; ctx.fillRect(x + 7, y, 7, TILE);
            ctx.strokeStyle = "#14532D"; ctx.lineWidth = 2.5; ctx.strokeRect(x + 2, y, TILE - 4, TILE);
            if (r > 0 && grid[r - 1][c] !== "P") {
              ctx.fillStyle = "#4ADE80"; ctx.fillRect(x - 3, y, TILE + 6, 14);
              ctx.strokeRect(x - 3, y, TILE + 6, 14);
            }
          } else if (ch === "J") {
            ctx.fillStyle = "#A855F7"; ctx.fillRect(x + 4, y + 22, TILE - 8, 18);
            ctx.fillStyle = "#FACC15"; ctx.fillRect(x + 2, y + 16, TILE - 4, 8);
          }
        }
      }

      // Vẽ Cột Cờ & Lâu Đài đích
      const fx = Math.round(flagX - camX);
      if (fx > -80 && fx < W + 120) {
        ctx.fillStyle = "#E2E8F0"; ctx.fillRect(fx, 130, 8, 230);
        ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(fx + 4, 126, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#EF4444";
        ctx.beginPath(); ctx.moveTo(fx + 8, 136); ctx.lineTo(fx + 62, 156); ctx.lineTo(fx + 8, 176); ctx.fill();
        // Lâu đài nhỏ phía sau cờ
        ctx.fillStyle = "#B45309"; ctx.fillRect(fx + 38, 270, 74, 90);
        ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(fx + 75, 360, 22, Math.PI, 0); ctx.fill();
      }

      // Xu lơ lửng xoay sáng lấp lánh 3D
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

      // Nấm & Sao
      items.forEach((it) => {
        const ix = it.x - camX + 15, iy = it.y + 15;
        ctx.font = "28px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(it.kind === "mushroom" ? "🍄" : "⭐", ix, iy);
      });

      // Quái vật
      enemies.forEach((e) => {
        const ex = e.x - camX;
        if (ex < -40 || ex > W + 40) return;
        ctx.save();
        ctx.translate(ex + 16, e.y + (e.dead ? 24 : 16));
        if (e.dead) ctx.scale(1.25, 0.35);
        if (e.kind === "E") {
          // Nấm nâu Goomba dễ thương
          ctx.fillStyle = "#FEF3C7"; ctx.fillRect(-9, 2, 18, 13);
          ctx.fillStyle = "#92400E"; ctx.beginPath(); ctx.arc(0, 2, 16, Math.PI, 0); ctx.fill();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-5, -2, 3.5, 0, Math.PI * 2); ctx.arc(5, -2, 3.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(-5, -2, 1.8, 0, Math.PI * 2); ctx.arc(5, -2, 1.8, 0, Math.PI * 2); ctx.fill();
        } else {
          // Rùa xanh Koopa
          ctx.fillStyle = "#22C55E"; ctx.strokeStyle = "#14532D"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(0, 3, 15, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(e.vx < 0 ? -13 : 13, -4, 7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // Mario Hero
      drawPlayer(ctx, player);

      // Chữ thưởng nổi
      popups.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.col; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 3;
        ctx.font = "900 18px system-ui"; ctx.textAlign = "center";
        ctx.strokeText(p.txt, p.x - camX, p.y);
        ctx.fillText(p.txt, p.x - camX, p.y);
        ctx.restore();
      });

      if (gameState !== "play") {
        ctx.fillStyle = "rgba(15,23,42,0.7)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 34px system-ui"; ctx.textAlign = "center";
        const msg = gameState === "levelwin" ? "🚩 QUA MÀN XUẤT SẮC!" : (gameState === "allwin" ? "🏆 PHÁ ĐẢO VƯƠNG QUỐC NẤM!" : "🍄 HẾT TIM RỒI · THỬ LẠI NHÉ!");
        ctx.fillText(msg, W / 2, H / 2 - 28);
        ctx.fillStyle = "#FFFFFF"; ctx.font = "800 20px system-ui";
        ctx.fillText(`⭐ Điểm: ${score}   ·   🪙 Xu vàng: ${coinCount}`, W / 2, H / 2 + 16);
      }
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
      if (elSc) elSc.textContent = `🪙 ${coinCount}  ·  ⭐ ${score}`;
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
        <div class="ap-arc-hud">
          <span class="ap-hud-pill" id="mq-hp">❤️❤️❤️❤️❤️</span>
          <span class="ap-hud-pill is-gold" id="mq-score">🪙 0 · ⭐ 0</span>
          <button class="kw-btn-lg is-green" id="mq-next-btn" data-mq="next-lvl" style="display:none;padding:6px 16px;font-size:14px">🚩 Sang Màn Tiếp Theo ➡️</button>
        </div>
        <div class="ap-arc-wrap v9-frame-mario">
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
