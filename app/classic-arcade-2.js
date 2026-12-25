/* =====================================================================
   KIDPlus — BỘ 2 SIÊU PHẨM KINH ĐIỂN ĐỒ HỌA THẬT & NHẠC NỀN RIÊNG (v7.4)
   4. 🌻 Hoa Quả Nổi Giận — Plants vs Zombies Nhí (Vườn hoa cỏ chuẩn khung, quái Halloween minh họa thật, nhạc vườn vui!)
   5. 🐟 Cá Lớn Nuốt Cá Bé — Feeding Frenzy (12 loài sinh vật biển minh họa thật, 5 cấp tiến hóa Cá Voi Thần!)
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  const KIT = window.__kpArcadeKit;
  if (!REG || !SH || !KIT) return;

  const { loadArt, imgOk, tone, noiseBurst, chord, startThemeBgm, stopThemeBgm } = KIT;

  /* =====================================================================
     4. 🌻 HOA QUẢ NỔI GIẬN (PLANTS VS ZOMBIES NHÍ — ĐỒ HỌA MINH HỌA THẬT)
     ===================================================================== */
  function mountZombieDefense(container, helpers) {
    const ROWS = 5, COLS = 9;
    const GX = 74, GY = 48, CW = 74, CH = 76;
    const W = GX + COLS * CW; // Khớp chuẩn 740px không hở mép!
    const H = GY + ROWS * CH; // 428px
    const { assetUrl } = helpers;

    // Tài nguyên minh họa thật cho Zombie vui nhộn, Mũ nón giao thông, Bom anh đào, Hạt dẻ dừa, Xẻng!
    const Z_ART = {
      normal: loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Halloween/monster.svg"),
      cone:   loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Halloween/mummy.svg"),
      bucket: loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Halloween/vampire.svg"),
      hatCone: loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Tools/traffic cone.svg")
    };
    const P_ART = {
      nut:    loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Fruits/coconut.svg"),
      cherry: loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Fruits/cherry.svg"),
      shovel: loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Tools/shovel.svg"),
      bush:   loadArt(assetUrl, "/content/flashcards/tu-lieu/images/topics/Park/bush.svg"),
      bg:     loadArt(assetUrl, "/app/ui/scenes/bg_pvz_garden_v12.jpg")
    };

    const DIFFS = [
      { label: "🐢 Dễ · Bé chơi", startSun: 225, zSpd: 0.72, totalZ: 20, autoSun: true },
      { label: "🌟 Vừa · Kinh điển", startSun: 150, zSpd: 1.0, totalZ: 30, autoSun: false },
      { label: "🔥 Khó · Đại chiến", startSun: 125, zSpd: 1.28, totalZ: 42, autoSun: false }
    ];

    const PLANTS = [
      { id: "sun",    name: "Hướng Dương", cost: 50,  hp: 90,  bg: "#FEF9C3",
        art: `<svg viewBox="0 0 56 56"><circle cx="28" cy="24" r="17" fill="#F59E0B"/><circle cx="28" cy="24" r="14" fill="#FEF08A" stroke="#D97706" stroke-width="3" stroke-dasharray="5 3"/><circle cx="28" cy="24" r="9.5" fill="#78350F"/><circle cx="24.5" cy="23" r="2" fill="#FFF"/><circle cx="31.5" cy="23" r="2" fill="#FFF"/><path d="M24 28 Q28 31 32 28" fill="none" stroke="#FEF08A" stroke-width="2" stroke-linecap="round"/><rect x="26" y="38" width="4" height="12" fill="#16A34A"/><ellipse cx="20" cy="48" rx="8" ry="3.5" fill="#22C55E"/><ellipse cx="36" cy="48" rx="8" ry="3.5" fill="#22C55E"/></svg>` },
      { id: "pea",    name: "Đậu Xanh",    cost: 100, hp: 100, bg: "#DCFCE7",
        art: `<svg viewBox="0 0 56 56"><ellipse cx="20" cy="48" rx="9" ry="4" fill="#15803D"/><ellipse cx="36" cy="48" rx="9" ry="4" fill="#15803D"/><path d="M28 48 Q24 36 28 24" fill="none" stroke="#22C55E" stroke-width="5"/><circle cx="26" cy="21" r="13" fill="#4ADE80" stroke="#15803D" stroke-width="2"/><ellipse cx="41" cy="22" rx="7" ry="8" fill="#22C55E" stroke="#15803D" stroke-width="2"/><ellipse cx="43" cy="22" rx="3" ry="5" fill="#052E16"/><circle cx="29" cy="17" r="3" fill="#0F172A"/><circle cx="30" cy="16" r="1.2" fill="#FFF"/></svg>` },
      { id: "nut",    name: "Dừa Khiên",   cost: 50,  hp: 460, bg: "#FFEDD5",
        art: `<svg viewBox="0 0 56 56"><ellipse cx="28" cy="30" rx="16" ry="20" fill="#B45309" stroke="#78350F" stroke-width="2.5"/><ellipse cx="25" cy="24" rx="10" ry="12" fill="#D97706" opacity="0.65"/><circle cx="22" cy="26" r="4" fill="#FFF" stroke="#451A03" stroke-width="1.4"/><circle cx="34" cy="26" r="4" fill="#FFF" stroke="#451A03" stroke-width="1.4"/><circle cx="23" cy="26" r="1.8" fill="#0F172A"/><circle cx="35" cy="26" r="1.8" fill="#0F172A"/><path d="M23 36 Q28 40 33 36" fill="none" stroke="#451A03" stroke-width="2.2" stroke-linecap="round"/></svg>` },
      { id: "ice",    name: "Đậu Băng",    cost: 150, hp: 105, bg: "#E0F2FE",
        art: `<svg viewBox="0 0 56 56"><ellipse cx="20" cy="48" rx="9" ry="4" fill="#0369A1"/><ellipse cx="36" cy="48" rx="9" ry="4" fill="#0369A1"/><path d="M28 48 Q24 36 28 24" fill="none" stroke="#38BDF8" stroke-width="5"/><polygon points="14,16 6,10 15,22" fill="#BAE6FD"/><polygon points="17,11 11,4 22,12" fill="#E0F2FE"/><circle cx="26" cy="21" r="13" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/><ellipse cx="41" cy="22" rx="7" ry="8" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/><ellipse cx="43" cy="22" rx="3" ry="5" fill="#082F49"/><circle cx="29" cy="17" r="3" fill="#0F172A"/><circle cx="30" cy="16" r="1.2" fill="#FFF"/></svg>` },
      { id: "cherry", name: "Bom Anh Đào", cost: 150, hp: 999, bg: "#FFE4E6",
        art: `<svg viewBox="0 0 56 56"><path d="M19 32 Q28 12 30 10 Q34 14 38 32" fill="none" stroke="#16A34A" stroke-width="3.2" stroke-linecap="round"/><circle cx="19" cy="36" r="12" fill="#DC2626" stroke="#7F1D1D" stroke-width="2"/><circle cx="37" cy="37" r="12" fill="#EF4444" stroke="#7F1D1D" stroke-width="2"/><path d="M14 33 L21 36 M32 36 L39 33" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/><circle cx="17" cy="37" r="2" fill="#FEF08A"/><circle cx="35" cy="38" r="2" fill="#FEF08A"/></svg>` }
    ];

    const PVZ_SCENES = [
      { label: "☀️ Vườn Nắng",  sky0: "#0284C7", sky1: "#BAE6FD", gA: "#4ADE80", gB: "#22C55E", gC: "#16A34A" },
      { label: "🌅 Hoàng Hôn", sky0: "#9A3412", sky1: "#FDBA74", gA: "#65A30D", gB: "#4D7C0F", gC: "#3F6212" },
      { label: "🌙 Vườn Đêm",  sky0: "#0F172A", sky1: "#312E81", gA: "#166534", gB: "#14532D", gC: "#052E16" }
    ];
    let diffIdx = 0, sceneIdx = 0, sun = 225, selected = "sun", state = "play", speedMul = 1;
    let grid = [], zombies = [], peas = [], suns = [], flyingSuns = [], debris = [], mowers = [], fx = [], confetti = [];
    let spawned = 0, killed = 0, spawnTimer = 3.0, skySunTimer = 3.2, trauma = 0, waveBannerT = 0, waveBannerTxt = "";
    let hoverCell = null;
    let alive = true, rafId = 0, lastTs = 0, tSec = 0;
    const soundOn = () => !helpers.soundOn || helpers.soundOn();

    function resetGame() {
      const df = DIFFS[diffIdx];
      sun = df.startSun; selected = "sun"; state = "play";
      grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
      zombies = []; peas = []; suns = []; flyingSuns = []; debris = []; fx = []; confetti = [];
      mowers = Array.from({ length: ROWS }, (_, r) => ({ row: r, x: 34, active: false, used: false }));
      spawned = 0; killed = 0; spawnTimer = 2.8; skySunTimer = 3.0; trauma = 0; waveBannerT = 0; waveBannerTxt = ""; hoverCell = null;
    }

    function syncHud() {
      const total = DIFFS[diffIdx].totalZ;
      container.querySelectorAll("#pvz-sun, .js-pvz-sun").forEach((n) => { n.textContent = sun; });
      container.querySelectorAll("#pvz-wave, .js-pvz-wave").forEach((n) => { n.textContent = `${killed}/${total}`; });
      const pf = container.querySelector("#pvz-prog-fill");
      if (pf) pf.style.width = Math.min(100, Math.round((killed / Math.max(1, total)) * 100)) + "%";
      container.querySelectorAll("[data-pvz-card]").forEach((btn) => {
        const id = btn.dataset.pvzCard;
        const p = PLANTS.find((x) => x.id === id);
        btn.classList.toggle("is-picked", selected === id);
        if (p) btn.classList.toggle("is-low-sun", sun < p.cost);
      });
    }

    function spawnZombie() {
      const df = DIFFS[diffIdx];
      if (spawned >= df.totalZ) return;
      spawned += 1;
      const row = Math.floor(Math.random() * ROWS);
      const isHalf = spawned === Math.floor(df.totalZ * 0.5);
      const isFinal = spawned === df.totalZ;
      const isFlag = isHalf || isFinal;
      if (isHalf) { waveBannerT = 2.6; waveBannerTxt = "🚨 ĐỢT ZOMBIE MA QUÁI KHỔNG LỒ ĐANG TỚI!"; }
      else if (isFinal) { waveBannerT = 3.2; waveBannerTxt = "👑 CHÚA TỂ ZOMBIE KHỔNG LỒ XUẤT HIỆN!"; trauma = Math.min(1, trauma + 0.6); }

      // Đa dạng 9 chủng loại Zombie rùng rợn xuất hiện xen kẽ cuốn hút ngay từ đầu trận!
      let kind = "normal";
      if (isFinal) kind = "boss";
      else if (spawned === 1) kind = "normal";
      else if (spawned === 2) kind = "cone";
      else if (spawned === 3) kind = "mummy";
      else if (spawned === 4) kind = "newspaper";
      else if (spawned === 5) kind = "vampire";
      else if (spawned === 6) kind = "bucket";
      else if (spawned === 7) kind = "witch";
      else if (spawned === 8) kind = "football";
      else {
        const pool = ["normal", "cone", "mummy", "newspaper", "vampire", "bucket", "witch", "football"];
        kind = pool[Math.floor(Math.random() * pool.length)];
      }

      const SPECS = {
        normal:    { hp: 100, spd: 18, scale: 1.12 },
        cone:      { hp: 160, spd: 18, scale: 1.13 },
        mummy:     { hp: 175, spd: 19, scale: 1.14 },
        newspaper: { hp: 185, spd: 16, scale: 1.13 },
        vampire:   { hp: 195, spd: 26, scale: 1.15 },
        bucket:    { hp: 255, spd: 17, scale: 1.15 },
        witch:     { hp: 210, spd: 21, scale: 1.15 },
        football:  { hp: 300, spd: 29, scale: 1.2 },
        boss:      { hp: 520, spd: 14, scale: 1.42 }
      };
      const sp = SPECS[kind] || SPECS.normal;
      const baseHp = sp.hp + (isFlag && !isFinal ? 35 : 0);
      zombies.push({
        row, x: W + 28, hp: baseHp, maxHp: baseHp,
        boss: kind === "boss",
        kind,
        hat: kind,
        scale: sp.scale,
        hatDropped: false, enraged: false, hitT: 0,
        flag: isFlag,
        spd: (sp.spd + Math.random() * 4.5) * df.zSpd,
        slowT: 0, walk: Math.random() * 6.28
      });
    }

    function plantAt(r, c) {
      if (state !== "play" || r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
      if (selected === "shovel") {
        if (grid[r][c]) {
          grid[r][c] = null;
          fx.push({ x: GX + c * CW + CW / 2, y: GY + r * CH + CH / 2, r: 20, txt: "🪴 Đã nhổ!", col: "#94A3B8", life: 0.45 });
          tone(soundOn(), 260, 180, 0.1, "triangle", 0.12);
        }
        return;
      }
      const spec = PLANTS.find((p) => p.id === selected);
      if (!spec) return;
      if (spec.id !== "cherry" && grid[r][c]) return;
      if (sun < spec.cost) {
        fx.push({ x: GX + c * CW + CW / 2, y: GY + r * CH + CH / 2, r: 16, txt: "☀️ Cần thêm Mặt Trời!", col: "#F59E0B", life: 0.65 });
        tone(soundOn(), 200, 150, 0.1, "sawtooth", 0.08);
        return;
      }
      sun -= spec.cost;
      if (spec.id === "cherry") {
        const cx = GX + c * CW + CW / 2, cy = GY + r * CH + CH / 2;
        trauma = Math.min(1, trauma + 0.72);
        fx.push({ x: cx, y: cy, r: 112, ring: true, txt: "💥 BÙM ANH ĐÀO!", col: "#EF4444", life: 0.78 });
        for (let sp = 0; sp < 26; sp++) {
          const a = Math.random() * Math.PI * 2, spd = 95 + Math.random() * 195;
          debris.push({ kind: "spark", x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 45, rot: 0, vr: 0, col: sp % 2 ? "#FDE047" : "#F97316", r: 4 + Math.random() * 4, life: 0.58 });
        }
        noiseBurst(soundOn(), 0.28, 420, 0.3);
        for (let i = zombies.length - 1; i >= 0; i--) {
          const z = zombies[i];
          if (Math.abs(z.row - r) <= 1 && Math.abs(z.x - cx) <= CW * 1.85) { zombies.splice(i, 1); killed += 1; }
        }
        chord(soundOn(), [261, 392, 523]);
      } else {
        grid[r][c] = { id: spec.id, hp: spec.hp, maxHp: spec.hp, cd: spec.id === "sun" ? 4.8 : 0.8, bob: 0, recoil: 0, pop: 1.0 };
        tone(soundOn(), 440, 700, 0.1, "sine", 0.14);
      }
      syncHud();
    }

    function collectSunAt(s) {
      flyingSuns.push({ x: s.x, y: s.y, sx: s.x, sy: s.y, t: 0 });
      sun += 25;
      if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxSunCollect) window.KIDPLUS_ARCADE_AUDIO.sfxSunCollect(soundOn());
      else tone(soundOn(), 720, 1100, 0.1, "sine", 0.14);
      syncHud();
    }

    function update(dt) {
      tSec += dt;
      if (trauma > 0) trauma = Math.max(0, trauma - dt * 1.8);
      if (waveBannerT > 0) waveBannerT = Math.max(0, waveBannerT - dt);
      for (let i = confetti.length - 1; i >= 0; i--) {
        const cf = confetti[i]; cf.x += cf.vx * dt; cf.y += cf.vy * dt; cf.vy += 260 * dt; cf.rot += cf.vr * dt; cf.life -= dt;
        if (cf.life <= 0) confetti.splice(i, 1);
      }
      if (state !== "play") return;
      const df = DIFFS[diffIdx];

      skySunTimer -= dt;
      if (skySunTimer <= 0) {
        skySunTimer = 5.8;
        suns.push({ x: GX + 40 + Math.random() * (COLS * CW - 80), y: 22, ty: GY + 40 + Math.random() * (ROWS * CH - 80), life: 9.5, autoT: 1.5 });
      }

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = grid[r][c];
          if (!p) continue;
          p.bob += dt * 4.2;
          if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 5);
          if (p.pop > 0) p.pop = Math.max(0, p.pop - dt * 5.5);
          p.cd -= dt;
          if (p.id === "sun" && p.cd <= 0) {
            p.cd = 8.0;
            suns.push({ x: GX + c * CW + CW / 2 + 10, y: GY + r * CH + 16, ty: GY + r * CH + 44, life: 9.5, autoT: 1.1 });
          } else if ((p.id === "pea" || p.id === "ice") && p.cd <= 0) {
            if (zombies.some((z) => z.row === r && z.x > GX + c * CW + 8)) {
              p.cd = 1.4; p.recoil = 1.0;
              const px = GX + c * CW + CW * 0.56, py = GY + r * CH + CH * 0.4;
              peas.push({ row: r, x: px, y: py, ice: p.id === "ice" });
              if (Math.random() < 0.18) {
                peas.push({ row: r, x: px - 22, y: py, ice: p.id === "ice" });
              }
              tone(soundOn(), p.id === "ice" ? 780 : 540, 320, 0.06, "triangle", 0.08);
            }
          }
        }
      }

      for (let i = suns.length - 1; i >= 0; i--) {
        const s = suns[i];
        if (s.y < s.ty) s.y = Math.min(s.ty, s.y + 72 * dt);
        s.life -= dt;
        if (df.autoSun) { s.autoT -= dt; if (s.autoT <= 0) { collectSunAt(s); suns.splice(i, 1); continue; } }
        if (s.life <= 0) suns.splice(i, 1);
      }
      for (let i = flyingSuns.length - 1; i >= 0; i--) {
        const fs = flyingSuns[i];
        fs.t += dt * 2.4;
        const u = Math.min(1, fs.t);
        const ease = 1 - Math.pow(1 - u, 3);
        fs.x = fs.sx + (42 - fs.sx) * ease;
        fs.y = fs.sy + (18 - fs.sy) * ease - Math.sin(u * Math.PI) * 48;
        if (fs.t >= 1) flyingSuns.splice(i, 1);
      }

      spawnTimer -= dt;
      if (spawnTimer <= 0 && spawned < df.totalZ) {
        spawnZombie();
        spawnTimer = Math.max(1.8, 5.0 - (spawned / df.totalZ) * 2.7);
      }

      for (let i = peas.length - 1; i >= 0; i--) {
        const b = peas[i]; b.x += 350 * dt;
        if (b.x > W + 20) { peas.splice(i, 1); continue; }
        for (let j = zombies.length - 1; j >= 0; j--) {
          const z = zombies[j];
          if (z.row === b.row && Math.abs(z.x - b.x) < 32) {
            z.hp -= 24; z.hitT = 0.11; if (b.ice) z.slowT = z.kind === "witch" ? 2.4 : 4.2;
            const zcy = GY + z.row * CH + CH / 2;
            // Bật văng mũ bảo hộ / Xé toạc tờ báo khiến Zombie Đọc Báo NỔI ĐIÊN lao vút tới!
            const thr = z.kind === "newspaper" ? 0.56 : (z.kind === "football" ? 0.42 : 0.48);
            if (!z.hatDropped && ["cone", "bucket", "football", "newspaper", "witch"].includes(z.kind) && z.hp <= z.maxHp * thr) {
              z.hatDropped = true;
              if (z.kind === "newspaper") {
                z.enraged = true;
                z.spd *= 2.25;
                fx.push({ x: z.x, y: zcy - 34, r: 20, txt: "💢 RÁCH BÁO! CUỒNG NỘ!", col: "#EF4444", life: 0.9 });
                for (let p = 0; p < 8; p++) {
                  debris.push({ kind: "paper", x: z.x - 16, y: zcy - 8, vx: (Math.random() - 0.5) * 140, vy: -120 - Math.random() * 90, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12, life: 0.9 });
                }
                tone(soundOn(), 220, 480, 0.22, "sawtooth", 0.16);
              } else {
                debris.push({ kind: z.kind, x: z.x, y: zcy - 38, vx: 55 + Math.random() * 45, vy: -185, rot: 0, vr: 7.5, life: 0.95 });
                if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxArmorPop) window.KIDPLUS_ARCADE_AUDIO.sfxArmorPop(soundOn());
              }
            }
            fx.push({ x: b.x, y: b.y, r: 14, col: b.ice ? "#38BDF8" : "#86EFAC", life: 0.24 });
            peas.splice(i, 1);
            if (z.hp <= 0) {
              zombies.splice(j, 1); killed += 1;
              for (let k = 0; k < 14; k++) {
                const a = Math.random() * Math.PI * 2;
                const dCol = k % 3 === 0 ? "#A855F7" : (k % 3 === 1 ? "#84CC16" : "#FEF08A");
                debris.push({ kind: "spark", x: z.x, y: zcy, vx: Math.cos(a) * 115, vy: Math.sin(a) * 115 - 35, rot: 0, vr: 0, col: dCol, r: 3.5 + Math.random() * 3, life: 0.52 });
              }
              fx.push({ x: z.x, y: zcy, r: 28, txt: z.boss ? "👑 HẠ BOSS!" : "⭐ +1", col: "#FDE047", life: 0.65 });
              tone(soundOn(), 520, 860, 0.1, "sine", 0.12);
              syncHud();
            }
            break;
          }
        }
      }

      for (let i = zombies.length - 1; i >= 0; i--) {
        const z = zombies[i];
        if (z.slowT > 0) z.slowT -= dt;
        if (z.hitT > 0) z.hitT = Math.max(0, z.hitT - dt);
        z.walk += dt * (z.slowT > 0 ? 3 : (z.enraged ? 11.5 : 6.4));
        // Hào quang ma quái rơi hạt phía sau Ma Cà Rồng, Phù Thủy, Xác Ướp & Chúa Tể Zombie!
        if ((z.kind === "vampire" || z.kind === "witch" || z.boss || z.enraged) && Math.random() < 0.14) {
          const zcy = GY + z.row * CH + CH / 2;
          const mCol = z.enraged ? "#EF4444" : (z.kind === "witch" ? "#A3E635" : "#A855F7");
          debris.push({ kind: "spark", x: z.x + 8, y: zcy + (Math.random() - 0.5) * 26, vx: 18, vy: -35 - Math.random() * 25, rot: 0, vr: 0, col: mCol, r: 2.8, life: 0.4 });
        }
        const biteCol = Math.floor((z.x - 16 - GX) / CW);
        const plantTarget = (biteCol >= 0 && biteCol < COLS && z.x >= GX + biteCol * CW + 14) ? grid[z.row][biteCol] : null;
        if (plantTarget) {
          plantTarget.hp -= 26 * dt;
          if (Math.random() < 0.14) {
            debris.push({ kind: "spark", x: GX + biteCol * CW + CW * 0.55, y: GY + z.row * CH + CH * 0.45, vx: (Math.random() - 0.5) * 65, vy: -55 - Math.random() * 45, rot: 0, vr: 0, col: plantTarget.id === "nut" ? "#D97706" : "#4ADE80", r: 3, life: 0.35 });
          }
          if (plantTarget.hp <= 0) grid[z.row][biteCol] = null;
        } else z.x -= (z.slowT > 0 ? z.spd * 0.48 : z.spd) * dt;

        if (z.x <= GX - 6) {
          const mw = mowers[z.row];
          if (mw && !mw.used) { mw.active = true; mw.used = true; chord(soundOn(), [300, 420, 560]); }
          else if (!mw || !mw.active) { state = "lose"; tone(soundOn(), 260, 110, 0.45, "sawtooth", 0.16); }
        }
      }

      mowers.forEach((mw) => {
        if (!mw.active) return;
        mw.x += 450 * dt;
        for (let i = zombies.length - 1; i >= 0; i--) {
          if (zombies[i].row === mw.row && Math.abs(zombies[i].x - mw.x) < 36) { zombies.splice(i, 1); killed += 1; syncHud(); }
        }
        if (mw.x > W + 40) mw.active = false;
      });
      for (let i = debris.length - 1; i >= 0; i--) {
        const d = debris[i]; d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 480 * dt; d.rot += d.vr * dt; d.life -= dt;
        if (d.life <= 0) debris.splice(i, 1);
      }
      for (let i = fx.length - 1; i >= 0; i--) { fx[i].life -= dt; if (fx[i].life <= 0) fx.splice(i, 1); }
      if (spawned >= df.totalZ && zombies.length === 0) {
        state = "win";
        const cols = ["#FDE047", "#4ADE80", "#38BDF8", "#F472B6", "#FB923C"];
        for (let k = 0; k < 55; k++) confetti.push({ x: Math.random() * W, y: -10 - Math.random() * 140, vx: (Math.random() - 0.5) * 140, vy: 60 + Math.random() * 120, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 9, col: cols[k % cols.length], life: 3.4 });
        if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(soundOn());
        else chord(soundOn(), [523, 659, 784, 1046, 1318]);
        syncHud();
      }
    }

    function render(ctx) {
      ctx.save();
      if (trauma > 0) {
        const sh = trauma * trauma * 12;
        ctx.translate((Math.random() * 2 - 1) * sh, (Math.random() * 2 - 1) * sh);
      }
      // Phông cảnh Khu Vườn 3D Pixar (hiên nhà gỗ mái ngói đỏ + hàng rào trắng + bãi cỏ nắng thật 100%)!
      const pSc = PVZ_SCENES[sceneIdx] || PVZ_SCENES[0];
      const has3dBg = imgOk(P_ART.bg);
      if (has3dBg) {
        ctx.drawImage(P_ART.bg, 0, 0, W, H);
        // Phủ sắc Hoàng Hôn / Vườn Đêm lên toàn bộ thế giới 3D!
        if (sceneIdx === 1) { ctx.fillStyle = "rgba(234, 88, 12, 0.26)"; ctx.fillRect(0, 0, W, H); }
        else if (sceneIdx === 2) { ctx.fillStyle = "rgba(15, 23, 42, 0.56)"; ctx.fillRect(0, 0, W, H); }
      } else {
        const sky = ctx.createLinearGradient(0, 0, 0, GY); sky.addColorStop(0, pSc.sky0); sky.addColorStop(1, pSc.sky1);
        ctx.fillStyle = sky; ctx.fillRect(0, 0, W, GY);
        ctx.fillStyle = "#FEF3C7"; ctx.fillRect(0, GY, GX, ROWS * CH);
      }
      // Lưới ô trồng 5x9 tinh tế: trong suốt nhẹ để bãi cỏ 3D Pixar thật tỏa sáng phía dưới mà bé vẫn nhìn rõ từng ô!
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x0 = GX + c * CW, y0 = GY + r * CH;
          if (has3dBg) {
            ctx.fillStyle = (r + c) % 2 === 0 ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 45, 20, 0.14)";
            ctx.fillRect(x0, y0, CW, CH);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.12)"; ctx.lineWidth = 1;
            ctx.strokeRect(x0 + 0.5, y0 + 0.5, CW - 1, CH - 1);
          } else {
            const g = ctx.createLinearGradient(0, y0, 0, y0 + CH);
            if ((r + c) % 2 === 0) { g.addColorStop(0, pSc.gA); g.addColorStop(1, pSc.gB); }
            else { g.addColorStop(0, pSc.gB); g.addColorStop(1, pSc.gC); }
            ctx.fillStyle = g; ctx.fillRect(x0, y0, CW, CH);
          }
        }
      }
      if (sceneIdx === 0) {
        // Nắng sớm dịu nhẹ chiếu xiên qua thảm cỏ Vườn Nắng!
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const rg = ctx.createLinearGradient(0, 0, W * 0.65, H);
        rg.addColorStop(0, "rgba(254, 249, 195, 0.16)"); rg.addColorStop(1, "rgba(254, 249, 195, 0)");
        ctx.fillStyle = rg;
        const sw = Math.sin(tSec * 0.7) * 24;
        ctx.beginPath(); ctx.moveTo(110 + sw, 0); ctx.lineTo(290 + sw, 0); ctx.lineTo(520, H); ctx.lineTo(260, H); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else if (sceneIdx === 1) { ctx.fillStyle = "rgba(234, 88, 12, 0.16)"; ctx.fillRect(0, 0, W, GY); }
      else if (sceneIdx === 2) {
        // Trăng rằm bạc phát sáng, sao lấp lánh, ánh đèn hiên ấm áp & đàn đom đóm Vườn Đêm!
        const moonG = ctx.createRadialGradient(W - 86, 26, 4, W - 86, 26, 46);
        moonG.addColorStop(0, "rgba(254, 249, 195, 0.96)"); moonG.addColorStop(0.5, "rgba(186, 230, 253, 0.35)"); moonG.addColorStop(1, "rgba(186, 230, 253, 0)");
        ctx.fillStyle = moonG; ctx.beginPath(); ctx.arc(W - 86, 26, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FEF9C3"; ctx.beginPath(); ctx.arc(W - 86, 26, 15, 0, Math.PI * 2); ctx.fill();
        const porchG = ctx.createRadialGradient(42, 160, 8, 42, 160, 150);
        porchG.addColorStop(0, "rgba(251, 191, 36, 0.32)"); porchG.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = porchG; ctx.beginPath(); ctx.arc(42, 160, 150, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(254, 240, 138, 0.88)";
        for (let f = 0; f < 14; f++) {
          const fx2 = GX + ((f * 97 + tSec * 18) % (W - GX));
          const fy2 = GY + 24 + ((f * 61 + Math.sin(tSec * 2 + f) * 18) % (H - GY - 40));
          ctx.beginPath(); ctx.arc(fx2, fy2, 2.4 + Math.sin(tSec * 5 + f) * 0.9, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Khung sáng định vị ô cỏ + hình bóng mờ của cây sắp trồng!
      if (hoverCell && state === "play") {
        const { r: hr, c: hc } = hoverCell;
        if (hr >= 0 && hr < ROWS && hc >= 0 && hc < COLS) {
          const hx = GX + hc * CW, hy = GY + hr * CH;
          const canPlace = selected === "shovel" ? !!grid[hr][hc] : (selected === "cherry" || !grid[hr][hc]);
          ctx.save();
          ctx.fillStyle = selected === "shovel" ? "rgba(239,68,68,0.24)" : (canPlace ? "rgba(254,240,138,0.24)" : "rgba(239,68,68,0.16)");
          ctx.strokeStyle = selected === "shovel" ? "#FCA5A5" : (canPlace ? "#FEF08A" : "#F87171");
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.roundRect(hx + 2, hy + 2, CW - 4, CH - 4, 8); ctx.fill(); ctx.stroke();
          if (selected === "cherry") {
            ctx.fillStyle = "rgba(239,68,68,0.14)";
            ctx.beginPath(); ctx.arc(hx + CW / 2, hy + CH / 2, CW * 1.45, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      }

      // Máy cắt cỏ 3D chi tiết cao (thân đỏ kim loại, động cơ bạc, tay đẩy chrome, bánh xe có vành!)
      mowers.forEach((mw) => {
        if (!mw.used || mw.active) {
          const my = GY + mw.row * CH + CH / 2;
          ctx.save(); ctx.translate(mw.x, my);
          ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.beginPath(); ctx.ellipse(0, 17, 23, 6.5, 0, 0, Math.PI * 2); ctx.fill();
          // Tay đẩy inox
          ctx.strokeStyle = "#CBD5E1"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-26, -24); ctx.lineTo(-20, -24); ctx.stroke();
          // Thân vỏ đỏ bóng 3D
          const mg = ctx.createLinearGradient(-20, -14, 20, 14);
          mg.addColorStop(0, "#F87171"); mg.addColorStop(0.5, "#DC2626"); mg.addColorStop(1, "#7F1D1D");
          ctx.fillStyle = mg; ctx.strokeStyle = "#450A0A"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(-20, -8, 40, 20, 7); ctx.fill(); ctx.stroke();
          // Khối động cơ xám bạc & nắp vàng
          ctx.fillStyle = "#64748B"; ctx.beginPath(); ctx.roundRect(-10, -16, 20, 11, 4); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.roundRect(-7, -14, 14, 5, 2); ctx.fill();
          // Hai bánh xe lốp đen có mâm bạc xoay khi chạy
          [-12, 12].forEach((wx) => {
            ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(wx, 12, 7.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#E2E8F0"; ctx.beginPath(); ctx.arc(wx, 12, 3.2, 0, Math.PI * 2); ctx.fill();
          });
          if (mw.active) {
            ctx.fillStyle = "rgba(255,255,255,0.65)";
            ctx.beginPath(); ctx.arc(-26, -4, 6, 0, Math.PI * 2); ctx.arc(-34, -10, 4.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      });

      // Vẽ cây trồng 3D sắc nét có biểu cảm sinh động, lá có gân & chớp nòng khi bắn!
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const p = grid[r][c];
          if (!p) continue;
          const cx = GX + c * CW + CW / 2 - p.recoil * 5;
          const cy = GY + r * CH + CH / 2 + Math.sin(p.bob) * 2.4;
          const pScaleX = p.pop ? 1 + Math.sin(p.pop * Math.PI) * 0.24 : 1;
          const pScaleY = p.pop ? 1 - Math.sin(p.pop * Math.PI) * 0.16 : 1;
          ctx.save(); ctx.translate(cx, cy); ctx.scale(pScaleX, pScaleY);
          ctx.fillStyle = "rgba(0,0,0,0.26)"; ctx.beginPath(); ctx.ellipse(0, 27, 23, 7, 0, 0, Math.PI * 2); ctx.fill();
          if (p.id === "sun") {
            // Lá đáy 2 bên + Thân xanh nổi khối
            ctx.fillStyle = "#16A34A"; ctx.strokeStyle = "#14532D"; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.ellipse(-11, 22, 12, 5.5, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(11, 22, 12, 5.5, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#22C55E"; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(0, 22); ctx.quadraticCurveTo(-3, 10, 0, -2); ctx.stroke();
            // 2 lớp cánh hoa Hướng Dương 3D (lớp sau vàng cam, lớp trước vàng tươi)
            for (let layer = 0; layer < 2; layer++) {
              for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2 + layer * 0.26 + Math.sin(p.bob * 0.5) * 0.1;
                ctx.fillStyle = layer === 0 ? "#F59E0B" : "#FEF08A";
                ctx.strokeStyle = "#B45309"; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.ellipse(Math.cos(a) * (layer === 0 ? 20 : 18), -6 + Math.sin(a) * (layer === 0 ? 20 : 18), 8.5, 4.5, a, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              }
            }
            const sg = ctx.createRadialGradient(-4, -10, 2, 0, -6, 15);
            sg.addColorStop(0, "#B45309"); sg.addColorStop(1, "#451A03");
            ctx.fillStyle = sg; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, -6, 14.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-5, -8, 3.6, 0, Math.PI * 2); ctx.arc(5, -8, 3.6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(-4.5, -8, 2, 0, Math.PI * 2); ctx.arc(5.5, -8, 2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#FB7185"; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(-9, -4, 2.5, 0, Math.PI * 2); ctx.arc(9, -4, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
            ctx.strokeStyle = "#FEF08A"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(0, -4, 6, 0.2, Math.PI - 0.2); ctx.stroke();
          } else if (p.id === "pea" || p.id === "ice") {
            const isIce = p.id === "ice";
            ctx.fillStyle = isIce ? "#0284C7" : "#15803D"; ctx.strokeStyle = isIce ? "#0C4A6E" : "#052E16"; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.ellipse(-11, 22, 13, 5.5, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(11, 22, 13, 5.5, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = isIce ? "#38BDF8" : "#22C55E"; ctx.lineWidth = 7.5; ctx.beginPath(); ctx.moveTo(0, 22); ctx.quadraticCurveTo(-5, 8, 0, -5); ctx.stroke();
            // Chỏm lá sau đầu (hoặc tinh thể băng nhọn trên Đậu Băng!)
            if (isIce) {
              ctx.fillStyle = "#BAE6FD"; ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.moveTo(-16, -18); ctx.lineTo(-26, -24); ctx.lineTo(-14, -10); ctx.moveTo(-14, -22); ctx.lineTo(-22, -32); ctx.lineTo(-6, -22); ctx.fill(); ctx.stroke();
            } else {
              ctx.fillStyle = "#16A34A"; ctx.strokeStyle = "#14532D"; ctx.lineWidth = 1.8;
              ctx.beginPath(); ctx.moveTo(-14, -16); ctx.quadraticCurveTo(-26, -22, -22, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            const hg = ctx.createRadialGradient(-7, -16, 2, -2, -10, 19);
            hg.addColorStop(0, isIce ? "#F0F9FF" : "#DCFCE7"); hg.addColorStop(0.45, isIce ? "#38BDF8" : "#4ADE80"); hg.addColorStop(1, isIce ? "#0369A1" : "#15803D");
            ctx.fillStyle = hg; ctx.strokeStyle = isIce ? "#0C4A6E" : "#14532D"; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(-2, -10, 17.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Nòng bắn đậu 3D
            ctx.fillStyle = isIce ? "#38BDF8" : "#22C55E";
            ctx.beginPath(); ctx.ellipse(16, -9, 10.5, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#052E16"; ctx.beginPath(); ctx.ellipse(19.5, -9, 4.8, 6.8, 0, 0, Math.PI * 2); ctx.fill();
            // Chớp sáng khi vừa bắn đạn
            if (p.recoil > 0.35) {
              ctx.fillStyle = isIce ? "rgba(186,230,253,0.85)" : "rgba(254,240,138,0.85)";
              ctx.beginPath(); ctx.arc(27, -9, 10 * p.recoil, 0, Math.PI * 2); ctx.fill();
            }
            // Mắt to quyết tâm + ánh sáng trắng
            ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(2.5, -15, 4.6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(4, -16.8, 1.9, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = isIce ? "#0C4A6E" : "#14532D"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-3, -21); ctx.lineTo(8, -19); ctx.stroke();
          } else if (p.id === "nut") {
            // Dừa Khiên (Wall-nut) 3D màu nâu bóng khớp 100% thẻ bài + 3 cấp nứt vỏ theo lượng máu!
            const ng = ctx.createRadialGradient(-7, -10, 4, 0, 2, 26);
            ng.addColorStop(0, "#F59E0B"); ng.addColorStop(0.45, "#B45309"); ng.addColorStop(1, "#5C2408");
            ctx.fillStyle = ng; ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.ellipse(0, 2, 20, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Ánh bóng 3D trên trán
            ctx.fillStyle = "rgba(254,243,199,0.28)";
            ctx.beginPath(); ctx.ellipse(-7, -11, 7, 10, -0.35, 0, Math.PI * 2); ctx.fill();
            // Vết nứt vỏ khi bị Zombie cắn (cấp 2 & cấp 3!)
            if (p.hp < p.maxHp * 0.66) {
              ctx.strokeStyle = "#290F02"; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.moveTo(8, -16); ctx.lineTo(13, -8); ctx.lineTo(9, -3); ctx.stroke();
            }
            if (p.hp < p.maxHp * 0.34) {
              ctx.strokeStyle = "#290F02"; ctx.lineWidth = 2.2;
              ctx.beginPath(); ctx.moveTo(-14, -12); ctx.lineTo(-9, -4); ctx.lineTo(-14, 4); ctx.stroke();
            }
            // Mắt mũi biểu cảm sinh động
            ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#451A03"; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(-7, -4, 5.2, 0, Math.PI * 2); ctx.arc(7, -4, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(-6, -4, 2.3, 0, Math.PI * 2); ctx.arc(8, -4, 2.3, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
            if (p.hp > p.maxHp * 0.5) { ctx.beginPath(); ctx.arc(0, 7, 6.2, 0.15, Math.PI - 0.15); ctx.stroke(); }
            else {
              ctx.beginPath(); ctx.arc(0, 13, 5.5, Math.PI + 0.2, -0.2); ctx.stroke();
              ctx.fillStyle = "#7DD3FC"; ctx.beginPath(); ctx.arc(14, -12, 3, 0, Math.PI * 2); ctx.fill();
            }
          }
          if (p.hp < p.maxHp) {
            ctx.fillStyle = "#1E293B"; ctx.fillRect(-20, 28, 40, 5);
            ctx.fillStyle = "#4ADE80"; ctx.fillRect(-20, 28, 40 * (p.hp / p.maxHp), 5);
          }
          ctx.restore();
        }
      }

      // Đạn đậu 3D có vệt sáng & hiệu ứng băng tinh thể!
      peas.forEach((b) => {
        ctx.save(); ctx.translate(b.x, b.y);
        const pg = ctx.createRadialGradient(-3, -3, 1, 0, 0, 10.5);
        if (b.ice) { pg.addColorStop(0, "#FFFFFF"); pg.addColorStop(0.45, "#7DD3FC"); pg.addColorStop(1, "#0284C7"); }
        else { pg.addColorStop(0, "#FEF9C3"); pg.addColorStop(0.45, "#4ADE80"); pg.addColorStop(1, "#15803D"); }
        ctx.shadowColor = b.ice ? "#38BDF8" : "#4ADE80"; ctx.shadowBlur = 12;
        ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
      });

      // ĐỘI QUÂN 9 CHỦNG LOẠI ZOMBIE 3D KINH DỊ SẮC NÉT (Cổ Điển · Nón · Xô Sắt · Xác Ướp · Đọc Báo Cuồng Nộ · Ma Cà Rồng · Phù Thủy · Bầu Dục · Chúa Tể Khổng Lồ!)
      zombies.forEach((z) => {
        const stride = Math.sin(z.walk);
        const oppStride = Math.sin(z.walk + Math.PI);
        const isVamp = z.kind === "vampire";
        const isMummy = z.kind === "mummy";
        const isWitch = z.kind === "witch";
        const isNews = z.kind === "newspaper";
        const isFoot = z.kind === "football";
        const bobY = isVamp ? (6 + Math.sin(z.walk * 0.85) * 4.5) : Math.abs(stride) * 4.2;
        const cy = GY + z.row * CH + CH / 2 - bobY;
        const frozen = z.slowT > 0;
        const flash = z.hitT > 0;

        // Tông màu da & trang phục riêng biệt cho từng loại quái vật kinh dị!
        const skinLight = flash ? "#FEF9C3" : (frozen ? "#BFDBFE" : (isVamp ? "#EDE9FE" : (isMummy ? "#E7E5E4" : (isWitch ? "#A3E635" : (z.boss ? "#86EFAC" : "#9BB082")))));
        const skinCol   = flash ? "#FDE047" : (frozen ? "#60A5FA" : (isVamp ? "#C4B5FD" : (isMummy ? "#A8A29E" : (isWitch ? "#4D7C0F" : (z.boss ? "#3F6212" : "#5E734B")))));
        const skinDark  = flash ? "#CA8A04" : (frozen ? "#1E40AF" : (isVamp ? "#5B21B6" : (isMummy ? "#44403C" : (isWitch ? "#1A2E05" : "#222E19"))));
        const coatCol   = flash ? "#52525B" : (frozen ? "#312E81" : (isVamp ? "#09090B" : (isMummy ? "#D6D3D1" : (isWitch ? "#3B0764" : (isFoot ? "#B91C1C" : (isNews ? "#475569" : (z.boss ? "#1C1917" : "#262626")))))));

        ctx.save();
        ctx.translate(z.x, cy);
        const sc = z.scale || (z.boss ? 1.42 : 1.13);
        ctx.scale(sc, sc);

        // Sương mù ma quái tím/xanh độc quẩn quanh chân các quái vật tinh nhuệ & Boss!
        if (isVamp || isWitch || z.boss || z.enraged) {
          const mg = ctx.createRadialGradient(0, 26 + bobY * 0.6, 3, 0, 26 + bobY * 0.6, 30);
          mg.addColorStop(0, z.enraged ? "rgba(239,68,68,0.45)" : (isWitch ? "rgba(132,204,22,0.42)" : "rgba(168,85,247,0.48)"));
          mg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = mg; ctx.beginPath(); ctx.ellipse(0, 26 + bobY * 0.6, 30, 11, 0, 0, Math.PI * 2); ctx.fill();
        }
        // Bóng đổ sâu trên thảm cỏ 3D
        ctx.fillStyle = "rgba(0,0,0,0.42)";
        ctx.beginPath(); ctx.ellipse(0, 31 + bobY * 0.7, isVamp ? 17 : 23, 6.5, 0, 0, Math.PI * 2); ctx.fill();

        // Áo choàng bay phần phật sau lưng Ma Cà Rồng / Phù Thủy / Chúa Tể Zombie!
        if (isVamp || isWitch || z.boss) {
          const flutter = Math.sin(z.walk * 1.4) * 5;
          ctx.fillStyle = isVamp ? "#09090B" : (isWitch ? "#2E1065" : "#450A0A");
          ctx.strokeStyle = isVamp ? "#991B1B" : "#09090B"; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-6, -12); ctx.lineTo(14, -10);
          ctx.quadraticCurveTo(26 + flutter, 6, 22 + flutter, 25);
          ctx.lineTo(8, 22); ctx.lineTo(-4, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
          if (isVamp) {
            ctx.fillStyle = "#991B1B";
            ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(12, -24); ctx.lineTo(15, -8); ctx.closePath(); ctx.fill();
          }
        }
        // Dải băng vải Xác Ướp phất phơ phía sau!
        if (isMummy) {
          ctx.strokeStyle = "#E7E5E4"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(10, -18); ctx.quadraticCurveTo(22, -16 + stride * 4, 29, -11 + oppStride * 4);
          ctx.moveTo(9, 2); ctx.quadraticCurveTo(21, 5 + oppStride * 4, 27, 9 + stride * 3);
          ctx.stroke();
        }

        // 1. Chân sau bước khập khiễng (trừ Ma Cà Rồng đang lơ lửng)
        ctx.save(); ctx.translate(5, 14); ctx.rotate(isVamp ? 0.18 : oppStride * 0.48);
        ctx.fillStyle = isMummy ? "#D6D3D1" : (isFoot ? "#F8FAFC" : "#1E293B"); ctx.strokeStyle = "#09090B"; ctx.lineWidth = 1.9;
        ctx.beginPath(); ctx.roundRect(-4, 0, 8.5, 16, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1C1917"; ctx.beginPath(); ctx.ellipse(-3, 17, 8.5, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // 2. Cánh tay sau xương xẩu vươn móng vuốt (hoặc cầm chùy gai của Boss!)
        ctx.save(); ctx.translate(-7, -1); ctx.rotate(0.24 + oppStride * 0.18);
        ctx.fillStyle = coatCol; ctx.strokeStyle = "#09090B"; ctx.lineWidth = 1.9;
        ctx.beginPath(); ctx.roundRect(-21, -4, 20, 7, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = skinCol; ctx.beginPath(); ctx.arc(-23, 0, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#09090B"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-26, -2); ctx.lineTo(-32, -4); ctx.moveTo(-27, 1); ctx.lineTo(-33, 2); ctx.moveTo(-26, 3.5); ctx.lineTo(-31, 6); ctx.stroke();
        ctx.restore();

        // 3. Chân trước bước nặng nề
        ctx.save(); ctx.translate(-3, 14); ctx.rotate(isVamp ? -0.1 : stride * 0.52);
        ctx.fillStyle = isMummy ? "#E7E5E4" : (isFoot ? "#E2E8F0" : "#334155"); ctx.strokeStyle = "#09090B"; ctx.lineWidth = 1.9;
        ctx.beginPath(); ctx.roundRect(-4.5, 0, 9, 16.5, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#292524"; ctx.beginPath(); ctx.ellipse(-3, 17.5, 8.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // 4. Thân khom rùng rợn với chi tiết áo rách, xương sườn lộ, giáp vai hoặc băng quấn xác ướp!
        ctx.save(); ctx.rotate(-0.15 + stride * 0.08);
        const bodyW = isFoot || z.boss ? 16 : 13;
        const bgT = ctx.createLinearGradient(-bodyW, -8, bodyW, 20);
        bgT.addColorStop(0, coatCol); bgT.addColorStop(1, "#09090B");
        ctx.fillStyle = bgT; ctx.strokeStyle = "#09090B"; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-bodyW, -8); ctx.lineTo(bodyW, -8); ctx.lineTo(bodyW + 1, 19);
        ctx.lineTo(6, 15); ctx.lineTo(1, 20); ctx.lineTo(-6, 15); ctx.lineTo(-bodyW - 1, 19);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        if (isMummy) {
          // Băng vải chéo quanh thân Xác Ướp + vòng cổ vàng Ai Cập!
          ctx.strokeStyle = "#78716C"; ctx.lineWidth = 1.5;
          for (let ly = -3; ly <= 13; ly += 4.5) { ctx.beginPath(); ctx.moveTo(-12, ly); ctx.lineTo(12, ly + 2); ctx.stroke(); }
          ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#92400E"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(0, -7, 9, 0.15, Math.PI - 0.15); ctx.fill(); ctx.stroke();
        } else if (isFoot) {
          // Vai giáp Bầu dục đỏ trắng đồ sộ + số áo 99!
          ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(-12, -5, 8, 6, -0.3, 0, Math.PI * 2); ctx.ellipse(12, -5, 8, 6, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFFFFF"; ctx.font = "900 10px sans-serif"; ctx.textAlign = "center"; ctx.fillText("99", 0, 8);
        } else if (z.boss) {
          // Gân tím phát sáng & chùy gỗ đóng đinh sắt sau vai Chúa Tể Zombie!
          ctx.save(); ctx.translate(14, -12); ctx.rotate(0.5 + stride * 0.12);
          ctx.fillStyle = "#78350F"; ctx.strokeStyle = "#290F02"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-4, 18); ctx.lineTo(4, 18); ctx.lineTo(9, -24); ctx.lineTo(-9, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#E2E8F0";
          ctx.beginPath(); ctx.moveTo(-9, -18); ctx.lineTo(-15, -21); ctx.lineTo(-8, -13); ctx.moveTo(9, -14); ctx.lineTo(15, -16); ctx.lineTo(8, -9); ctx.fill();
          ctx.restore();
          ctx.strokeStyle = "#A855F7"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(0, 6); ctx.lineTo(6, 12); ctx.stroke();
        } else {
          // Áo sơ mi rách lộ vệt xương sườn & cà vạt đỏ sẫm đung đưa
          ctx.fillStyle = "#CBD5E1"; ctx.beginPath(); ctx.moveTo(-7, -8); ctx.lineTo(2, -8); ctx.lineTo(-3, 5); ctx.closePath(); ctx.fill();
          ctx.fillStyle = isVamp ? "#DC2626" : "#991B1B";
          ctx.beginPath(); ctx.moveTo(-3, -5); ctx.lineTo(-7 + stride * 2.2, 12); ctx.lineTo(-3 + stride * 2.2, 17); ctx.lineTo(1 + stride * 2.2, 11); ctx.closePath(); ctx.fill();
          // Vết rách lộ 2 xương sườn trắng rợn
          ctx.fillStyle = "#18181B"; ctx.beginPath(); ctx.ellipse(5, 6, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(2, 4); ctx.lineTo(8, 4.5); ctx.moveTo(2, 7.5); ctx.lineTo(8, 8); ctx.stroke();
        }

        // 5. ĐẦU ZOMBIE 3D HỐC HÁC RÙNG RỢN (gò má lõm tím, mắt lồi bất đối xứng phát sáng đỏ/vàng, vết khâu sẹo, tóc lởm chởm & hàm răng nanh nhỏ dãi xanh!)
        const hg = ctx.createRadialGradient(-5, -27, 2.5, 0, -20, 22);
        hg.addColorStop(0, skinLight); hg.addColorStop(0.58, skinCol); hg.addColorStop(1, skinDark);
        ctx.fillStyle = hg; ctx.strokeStyle = "#0F140A"; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-14, -12); ctx.quadraticCurveTo(-20, -23, -13, -34); ctx.quadraticCurveTo(0, -42, 14, -33);
        ctx.quadraticCurveTo(18, -21, 12, -10); ctx.lineTo(4, -5); ctx.lineTo(-11, -5); ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Gò má lõm thâm tím tăng chiều sâu kinh dị
        ctx.fillStyle = "rgba(49, 16, 66, 0.34)";
        ctx.beginPath(); ctx.ellipse(-11, -15, 4, 2.6, 0.3, 0, Math.PI * 2); ctx.ellipse(7, -15, 3.8, 2.5, -0.3, 0, Math.PI * 2); ctx.fill();

        if (isMummy) {
          // Băng vải quấn kín đầu Xác Ướp chỉ hở khe mắt tối sâu phát sáng xanh vàng!
          ctx.strokeStyle = "#78716C"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(-14, -31); ctx.lineTo(13, -29); ctx.moveTo(-15, -14); ctx.lineTo(13, -12); ctx.stroke();
          ctx.fillStyle = "#09090B"; ctx.fillRect(-14, -26, 25, 9);
          ctx.fillStyle = frozen ? "#7DD3FC" : "#FACC15"; ctx.shadowColor = "#84CC16"; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.arc(-8, -21.5, 3.2, 0, Math.PI * 2); ctx.arc(4, -21.5, 2.9, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          // Tóc lởm chởm / Tóc vuốt ngược Ma Cà Rồng / Tóc bạc Ông Già Đọc Báo!
          if (isVamp) {
            ctx.fillStyle = "#09090B";
            ctx.beginPath(); ctx.moveTo(-14, -31); ctx.quadraticCurveTo(0, -43, 14, -31); ctx.lineTo(4, -32); ctx.lineTo(-2, -26); ctx.lineTo(-7, -32); ctx.closePath(); ctx.fill();
          } else if (isNews) {
            ctx.fillStyle = "#E2E8F0";
            ctx.beginPath(); ctx.arc(-13, -30, 5, 0, Math.PI * 2); ctx.arc(13, -29, 5, 0, Math.PI * 2); ctx.fill();
          } else if (z.kind === "normal" || z.boss) {
            ctx.strokeStyle = "#18181B"; ctx.lineWidth = 1.9;
            ctx.beginPath(); ctx.moveTo(-4, -38); ctx.lineTo(-7, -45); ctx.moveTo(1, -39); ctx.lineTo(4, -46); ctx.moveTo(6, -37); ctx.lineTo(11, -42); ctx.stroke();
          }
          // Vết sẹo khâu rợn trên trán
          ctx.strokeStyle = "#450A0A"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(2, -32); ctx.lineTo(11, -27); ctx.moveTo(4, -33); ctx.lineTo(3, -29); ctx.moveTo(8, -31); ctx.lineTo(7, -27); ctx.stroke();
          // Hốc mắt thâm đen sâu & Đôi mắt lồi bất đối xứng phát sáng rùng rợn!
          ctx.fillStyle = "#14081A";
          ctx.beginPath(); ctx.ellipse(-8, -21.5, 7.2, 6.2, -0.1, 0, Math.PI * 2); ctx.ellipse(4.5, -21.5, 5.4, 4.6, 0.1, 0, Math.PI * 2); ctx.fill();
          const eyeGlow = z.enraged || isVamp || z.boss ? "#EF4444" : (isWitch ? "#C084FC" : (frozen ? "#7DD3FC" : "#FEF08A"));
          ctx.fillStyle = eyeGlow; ctx.shadowColor = eyeGlow; ctx.shadowBlur = z.enraged || z.boss ? 12 : 6;
          ctx.beginPath(); ctx.arc(-9, -21.5, 4.0, 0, Math.PI * 2); ctx.arc(4, -21.5, 2.7, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = z.enraged || z.boss ? "#FEF08A" : "#991B1B";
          ctx.beginPath(); ctx.arc(-9.6, -21.5, 1.6, 0, Math.PI * 2); ctx.arc(3.6, -21.5, 1.2, 0, Math.PI * 2); ctx.fill();
          // Kính lão cho Zombie Đọc Báo
          if (isNews) {
            ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(-8.5, -21.5, 5.5, 0, Math.PI * 2); ctx.arc(4, -21.5, 4.5, 0, Math.PI * 2); ctx.moveTo(-3, -21.5); ctx.lineTo(-0.5, -21.5); ctx.stroke();
          }
          // Chân mày cau dữ tợn
          ctx.strokeStyle = "#0F140A"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(-15, -28); ctx.lineTo(-3, -24.5); ctx.moveTo(10, -28); ctx.lineTo(0, -24.5); ctx.stroke();
        }

        // Hàm răng nanh nhọn hoắt há ngoạm + giọt dãi xanh độc nhỏ giọt!
        const chomp = (z.enraged ? 5.2 : 3.2) + Math.abs(stride) * 3.8;
        ctx.fillStyle = "#2A0505"; ctx.strokeStyle = "#09090B"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(-4, -10.5, 9.5, chomp, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isVamp ? "#FFFFFF" : "#FEF9C3";
        ctx.beginPath();
        ctx.moveTo(-10.5, -10.5 - chomp * 0.72); ctx.lineTo(-8.2, -10.5 + chomp * (isVamp ? 0.65 : 0.25)); ctx.lineTo(-6, -10.5 - chomp * 0.72);
        ctx.moveTo(-2.5, -10.5 - chomp * 0.72); ctx.lineTo(-0.2, -10.5 + chomp * (isVamp ? 0.65 : 0.28)); ctx.lineTo(2, -10.5 - chomp * 0.72);
        ctx.moveTo(-6.5, -10.5 + chomp * 0.75); ctx.lineTo(-4.5, -10.5); ctx.lineTo(-2.5, -10.5 + chomp * 0.75);
        ctx.fill();
        if (!isMummy && !isVamp && Math.sin(z.walk * 0.7) > 0.2) {
          ctx.fillStyle = "#84CC16";
          ctx.beginPath(); ctx.ellipse(-7, -5 + Math.sin(z.walk * 1.3) * 2.5, 1.8, 3.6, 0, 0, Math.PI * 2); ctx.fill();
        }

        // Mũ / Đạo cụ đặc trưng của từng chủng loại Zombie!
        if (z.flag) {
          ctx.strokeStyle = "#78350F"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-22, -48); ctx.stroke();
          ctx.fillStyle = "#DC2626";
          ctx.beginPath(); ctx.moveTo(-22, -48); ctx.lineTo(6, -40 + stride * 3); ctx.lineTo(-22, -28); ctx.closePath(); ctx.fill();
        }
        if (z.kind === "cone" && !z.hatDropped) {
          ctx.fillStyle = "#EA580C"; ctx.strokeStyle = "#7C2D12"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-16, -34); ctx.lineTo(16, -34); ctx.lineTo(2, -59); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.moveTo(-9, -41); ctx.lineTo(9, -41); ctx.lineTo(6.5, -47); ctx.lineTo(-6, -47); ctx.closePath(); ctx.fill();
        } else if (z.kind === "bucket" && !z.hatDropped) {
          const bg = ctx.createLinearGradient(-15, -52, 15, -32);
          bg.addColorStop(0, "#F1F5F9"); bg.addColorStop(0.5, "#64748B"); bg.addColorStop(1, "#1E293B");
          ctx.fillStyle = bg; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.roundRect(-15, -52, 30, 21, 4); ctx.fill(); ctx.stroke();
          // Vệt sơn đỏ nhỏ giọt rùng rợn trên xô sắt!
          ctx.fillStyle = "#B91C1C";
          ctx.beginPath(); ctx.roundRect(-11, -44, 11, 8, 3); ctx.arc(-9, -34, 2.5, 0, Math.PI * 2); ctx.arc(-3, -35, 2, 0, Math.PI * 2); ctx.fill();
        } else if (z.kind === "witch" && !z.hatDropped) {
          // Mũ Phù Thủy chóp nhọn cong + khóa vàng phát sáng!
          ctx.fillStyle = "#2E1065"; ctx.strokeStyle = "#09090B"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(0, -34, 21, 5.5, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-13, -35); ctx.quadraticCurveTo(-2, -56, 12, -62); ctx.quadraticCurveTo(8, -46, 13, -35); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#A855F7"; ctx.fillRect(-11, -40, 22, 5);
          ctx.fillStyle = "#FACC15"; ctx.fillRect(-4, -41, 8, 7);
        } else if (z.kind === "boss") {
          // Vương miện Chiến Binh có sừng & ngọc đỏ rực của CHÚA TỂ ZOMBIE!
          ctx.fillStyle = "#E2E8F0"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(-12, -37); ctx.quadraticCurveTo(-24, -46, -18, -58); ctx.quadraticCurveTo(-15, -48, -8, -39); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(12, -37); ctx.quadraticCurveTo(24, -46, 18, -58); ctx.quadraticCurveTo(15, -48, 8, -39); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#78350F"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-14, -34); ctx.lineTo(-16, -50); ctx.lineTo(-6, -41); ctx.lineTo(0, -54); ctx.lineTo(6, -41); ctx.lineTo(16, -50); ctx.lineTo(14, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, -40, 3.2, 0, Math.PI * 2); ctx.fill();
        } else if (z.kind === "football" && !z.hatDropped) {
          ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.arc(1, -30, 17.5, Math.PI * 1.05, Math.PI * 2.08); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-2, -46, 5, 14);
          ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-16, -15); ctx.lineTo(-10, -15); ctx.moveTo(-16, -10); ctx.lineTo(-10, -10); ctx.moveTo(-14, -17); ctx.lineTo(-14, -8); ctx.stroke();
        }

        // 6. Cánh tay trước vươn vuốt (hoặc cầm Tờ Báo / Đèn Lồng Phù Thủy ma quái!)
        ctx.save(); ctx.translate(4, 1); ctx.rotate(-0.08 + stride * 0.18);
        ctx.fillStyle = coatCol; ctx.strokeStyle = "#09090B"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-24, -4, 24, 8, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = skinCol; ctx.strokeStyle = skinDark; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(-25, 0, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#09090B"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-28, -3); ctx.lineTo(-34, -5); ctx.moveTo(-29, 0); ctx.lineTo(-35, 1); ctx.moveTo(-28, 3); ctx.lineTo(-33, 6); ctx.stroke();
        // Tờ Báo khiên chắn của Zombie Đọc Báo!
        if (isNews && !z.hatDropped) {
          ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(-34, -18, 17, 26, 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#0F172A"; ctx.fillRect(-31, -14, 11, 3.5);
          ctx.fillStyle = "#64748B"; ctx.fillRect(-31, -8, 11, 2); ctx.fillRect(-31, -4, 9, 2); ctx.fillRect(-31, 0, 11, 2);
        }
        // Gậy đèn ma thuật xanh lục của Phù Thủy!
        if (isWitch) {
          ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(-25, -18); ctx.lineTo(-25, 22); ctx.stroke();
          ctx.fillStyle = "#A3E635"; ctx.shadowColor = "#84CC16"; ctx.shadowBlur = 12;
          ctx.beginPath(); ctx.arc(-25, -20, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
        }
        ctx.restore();
        ctx.restore();

        // Tinh thể băng đứng thẳng bám dưới chân Zombie khi bị Đậu Băng làm chậm!
        if (frozen) {
          ctx.fillStyle = "rgba(125, 211, 252, 0.8)"; ctx.strokeStyle = "#0284C7"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(-15, 31 + bobY * 0.7); ctx.lineTo(-9, 16 + bobY * 0.7); ctx.lineTo(-3, 31 + bobY * 0.7); ctx.moveTo(2, 31 + bobY * 0.7); ctx.lineTo(9, 18 + bobY * 0.7); ctx.lineTo(15, 31 + bobY * 0.7); ctx.fill(); ctx.stroke();
        }
        ctx.restore();

        const barW = z.boss ? 56 : 44;
        ctx.fillStyle = "rgba(15,23,42,0.75)"; ctx.fillRect(z.x - barW / 2, cy + 36 + bobY * 0.5, barW, 5.5);
        ctx.fillStyle = z.boss ? "#FACC15" : (frozen ? "#38BDF8" : (z.enraged ? "#F97316" : "#EF4444"));
        ctx.fillRect(z.x - barW / 2, cy + 36 + bobY * 0.5, barW * Math.max(0, z.hp / z.maxHp), 5.5);
      });

      // Mặt trời vàng 12 tia xoay rạng rỡ 3D
      suns.forEach((s) => {
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(tSec * 1.4);
        const sg = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
        sg.addColorStop(0, "#FFFFFF"); sg.addColorStop(0.45, "#FDE047"); sg.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FACC15";
        for (let k = 0; k < 12; k++) {
          ctx.rotate(Math.PI / 6);
          ctx.beginPath(); ctx.moveTo(-3.5, -13); ctx.lineTo(0, -23); ctx.lineTo(3.5, -13); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#FEF08A"; ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      });

      // Mảnh mũ bảo hộ Zombie văng xoay trên không + Tia lửa Bom Anh Đào!
      debris.forEach((d) => {
        ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot);
        ctx.globalAlpha = Math.min(1, d.life * 2);
        if (d.kind === "spark") {
          ctx.fillStyle = d.col; ctx.beginPath(); ctx.arc(0, 0, d.r, 0, Math.PI * 2); ctx.fill();
        } else if (d.kind === "cone") {
          ctx.fillStyle = "#EA580C"; ctx.strokeStyle = "#7C2D12"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(14, 8); ctx.lineTo(0, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (d.kind === "bucket") {
          ctx.fillStyle = "#94A3B8"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(-13, -10, 26, 18, 4); ctx.fill(); ctx.stroke();
        } else if (d.kind === "football") {
          ctx.fillStyle = "#DC2626"; ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, 15, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (d.kind === "witch") {
          ctx.fillStyle = "#2E1065"; ctx.strokeStyle = "#09090B"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(14, 8); ctx.lineTo(2, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (d.kind === "paper") {
          ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#64748B"; ctx.lineWidth = 1.2;
          ctx.fillRect(-6, -5, 12, 10); ctx.strokeRect(-6, -5, 12, 10);
        }
        ctx.restore();
      });

      // Mặt trời đang bay vút về Kho Mặt Trời!
      flyingSuns.forEach((fs) => {
        ctx.save(); ctx.translate(fs.x, fs.y);
        const sc = 1 - fs.t * 0.42;
        ctx.scale(sc, sc);
        const sg = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
        sg.addColorStop(0, "#FFFFFF"); sg.addColorStop(0.5, "#FDE047"); sg.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      fx.forEach((f) => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, f.life * 2);
        if (f.ring) {
          ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (1.2 - f.life * 0.8), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = f.col; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (f.ring ? Math.min(1, f.life * 1.4) : 1), 0, Math.PI * 2); ctx.fill();
        if (f.txt) { ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.font = "900 22px sans-serif"; ctx.textAlign = "center"; ctx.strokeText(f.txt, f.x, f.y); ctx.fillText(f.txt, f.x, f.y); }
        ctx.restore();
      });
      ctx.globalAlpha = 1;

      if (waveBannerT > 0 && state === "play") {
        ctx.save();
        ctx.globalAlpha = Math.min(1, waveBannerT * 1.4);
        ctx.fillStyle = "rgba(185, 28, 28, 0.88)";
        ctx.fillRect(0, H / 2 - 34, W, 68);
        ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 3;
        ctx.strokeRect(0, H / 2 - 34, W, 68);
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 24px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(waveBannerTxt, W / 2, H / 2);
        ctx.restore();
      }

      if (state !== "play") {
        ctx.fillStyle = "rgba(15,23,42,0.8)"; ctx.fillRect(0, 0, W, H);
        confetti.forEach((cf) => {
          ctx.save(); ctx.translate(cf.x, cf.y); ctx.rotate(cf.rot);
          ctx.fillStyle = cf.col; ctx.fillRect(-5, -3, 10, 6);
          ctx.restore();
        });
        ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.font = "900 34px sans-serif";
        ctx.fillText(state === "win" ? "🏆 CHIẾN THẮNG BẢO VỆ KHU VƯỜN!" : "🌻 THỬ LẠI BẢO VỆ VƯỜN NHÉ!", W / 2, H / 2 - 22);
        ctx.fillStyle = "#FEF08A"; ctx.font = "800 18px sans-serif";
        ctx.fillText("Chạm màn hình để bắt đầu trận mới cực vui!", W / 2, H / 2 + 24);
      }
      ctx.restore();
    }

    let canvas = null, ctx = null;
    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
      lastTs = ts; update(dt * speedMul);
      if (ctx) render(ctx);
      rafId = requestAnimationFrame(loop);
    }

    function renderShell() {
      container.innerHTML = `<div class="k34-shell ap-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            ${DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-pvz="diff" data-i="${i}">${d.label}</button>`).join("")}
            ${PVZ_SCENES.map((s, i) => `<button class="k34-btn${sceneIdx === i ? " is-primary" : ""}" data-pvz="scene" data-i="${i}">${s.label}</button>`).join("")}
          </div>
          <div class="k34-top-group">
            <span class="k34-badge is-gold">☀️ <b id="pvz-sun">${sun}</b></span>
            <span class="k34-badge">👾 Đợt: <b id="pvz-wave">${killed}/${DIFFS[diffIdx].totalZ}</b></span>
            <button class="k34-btn${speedMul > 1 ? " is-primary" : ""}" data-pvz="spd">${speedMul > 1 ? "⏩ Tốc độ x2" : "▶️ Tốc độ x1"}</button>
            <button class="k34-btn aa-bgm-btn${SH.isGameBgmOn() ? " is-on" : ""}" data-pvz="bgm">${SH.isGameBgmOn() ? "🔊" : "🔇"}</button>
            <button class="k34-btn" data-pvz="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-stage pvz-garden-frame">
          <div class="pvz-seed-bar">
            <div class="pvz-sun-bank"><span>☀️</span><b class="js-pvz-sun">${sun}</b></div>
            <div class="pvz-seed-deck">
              ${PLANTS.map((p) => `<button class="pvz-seed-card${selected === p.id ? " is-picked" : ""}${sun < p.cost ? " is-low-sun" : ""}" data-pvz-card="${p.id}" style="--pk-bg:${p.bg}">
                <div class="pvz-seed-art">${p.art}</div>
                <span class="pvz-seed-name">${p.name}</span>
                <em class="pvz-seed-cost">☀️ ${p.cost}</em>
              </button>`).join("")}
              <button class="pvz-seed-card is-shovel${selected === "shovel" ? " is-picked" : ""}" data-pvz-card="shovel">
                <div class="pvz-seed-art"><img src="${assetUrl("/content/flashcards/tu-lieu/images/topics/Tools/shovel.svg")}" alt="" style="width:40px;height:40px;object-fit:contain;"></div>
                <span class="pvz-seed-name">Xẻng Đào</span>
                <em class="pvz-seed-cost">Nhổ cây</em>
              </button>
            </div>
            <div class="pvz-wave-meter">
              <span>🚩 Tiến độ: <b class="js-pvz-wave">${killed}/${DIFFS[diffIdx].totalZ}</b></span>
              <div class="pvz-wave-track"><i id="pvz-prog-fill" style="width:${Math.min(100, Math.round((killed / Math.max(1, DIFFS[diffIdx].totalZ)) * 100))}%"></i></div>
            </div>
          </div>
          <canvas id="pvz-cv" width="${W}" height="${H}" style="width:100%;max-width:780px;height:auto;border-radius:20px;display:block;margin:0 auto;cursor:pointer;touch-action:none;box-shadow:0 16px 32px rgba(0,0,0,0.36);"></canvas>
          <p style="text-align:center;color:#fef9c3;font-weight:800;font-size:13px;margin:10px 0 0;">🌻 Chọn Thẻ Hạt Giống ở khay gỗ trên rồi chạm vào thảm cỏ để trồng bảo vệ ngôi nhà trước đội Zombie!</p>
        </div>
      </div>`;
      canvas = container.querySelector("#pvz-cv");
      ctx = canvas.getContext("2d");
      canvas.onpointermove = (e) => {
        const r = canvas.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
        hoverCell = { r: Math.floor((y - GY) / CH), c: Math.floor((x - GX) / CW) };
      };
      canvas.onpointerleave = () => { hoverCell = null; };
      canvas.onpointerdown = (e) => {
        e.preventDefault();
        if (state !== "play") { resetGame(); renderShell(); return; }
        const r = canvas.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * W, y = ((e.clientY - r.top) / r.height) * H;
        // Luôn ưu tiên thu Mặt Trời (vùng bấm rộng 48px) trước khi trồng cây!
        for (let i = suns.length - 1; i >= 0; i--) {
          if (Math.hypot(x - suns[i].x, y - suns[i].y) <= 48) {
            collectSunAt(suns[i]); suns.splice(i, 1); return;
          }
        }
        plantAt(Math.floor((y - GY) / CH), Math.floor((x - GX) / CW));
      };
      syncHud();
    }

    container.onclick = (ev) => {
      const card = ev.target.closest("[data-pvz-card]");
      if (card) {
        const id = card.dataset.pvzCard;
        const sp = PLANTS.find((p) => p.id === id);
        if (sp && sun < sp.cost) {
          tone(soundOn(), 200, 150, 0.09, "sawtooth", 0.08);
          return;
        }
        selected = id;
        syncHud();
        return;
      }
      const b = ev.target.closest("[data-pvz]");
      if (!b) return;
      const a = b.dataset.pvz;
      if (a === "diff") { diffIdx = Number(b.dataset.i) || 0; resetGame(); renderShell(); }
      else if (a === "scene") { sceneIdx = Number(b.dataset.i) || 0; renderShell(); }
      else if (a === "spd") { speedMul = speedMul === 1 ? 2 : 1; renderShell(); }
      else if (a === "reset") { resetGame(); renderShell(); }
      else if (a === "bgm") {
        SH.toggleGameBgm(helpers);
        if (SH.isGameBgmOn()) startThemeBgm("garden_pvz", helpers); else stopThemeBgm();
        renderShell();
      }
    };
    SH.setCleanup(() => { alive = false; cancelAnimationFrame(rafId); stopThemeBgm(); container.onclick = null; });
    startThemeBgm("garden_pvz", helpers);
    resetGame();
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  /* =====================================================================
     5. 🐠 CÁ LỚN NUỐT CÁ BÉ V16.2 — FEEDING FRENZY 3D · 15 LOÀI CÁ HOẠT HÌNH · 4 SKIN · SIÊU BÃO ĂN CÁ!
     ===================================================================== */
  function mountBigFish(container, helpers) {
    const W = 760, H = 500;
    const { assetUrl } = helpers;
    const BEST_KEY = "kidplus-big-fish-best-v1";
    const loadBest = () => { try { return Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch { return 0; } };
    const saveBest = (v) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch {} };

    const bgCoral = loadArt(assetUrl, "/app/ui/scenes/bg_coral_deep_v12.jpg");
    const bgOcean = loadArt(assetUrl, "/app/ui/scenes/bg_ocean_fishing_v12.jpg");

    const DIFFS = [
      { label: "🐢 Dễ · 4 tim", hp: 4, spdMul: 0.78, bigRate: 0.17 },
      { label: "🌟 Vừa · 3 tim", hp: 3, spdMul: 1.0,  bigRate: 0.27 },
      { label: "🔥 Khó · Cá Mập", hp: 2, spdMul: 1.24, bigRate: 0.36 }
    ];

    const HERO_SKINS = [
      { key: "nemo",    label: "🧡 Cá Hề Nemo",    body: "#FB923C", dark: "#C2410C", fin: "#F97316", stripe: "#FFFFFF", shape: "clown" },
      { key: "dory",    label: "💙 Cá Dory Xanh",   body: "#38BDF8", dark: "#1D4ED8", fin: "#FACC15", stripe: "#0F172A", shape: "tang" },
      { key: "shark",   label: "🦈 Cá Mập Con",     body: "#94A3B8", dark: "#334155", fin: "#64748B", stripe: "#F8FAFC", shape: "shark" },
      { key: "rainbow", label: "🐉 Cá Rồng Vàng",   body: "#FACC15", dark: "#D97706", fin: "#EC4899", stripe: "#FEF08A", shape: "dragon" }
    ];

    const TIERS = [
      { lv: 1, name: "Cá Nhí San Hô",    r: 19, need: 0 },
      { lv: 2, name: "Cá Bơi Siêu Tốc",  r: 25, need: 95 },
      { lv: 3, name: "Chiến Binh Biển",  r: 32, need: 230 },
      { lv: 4, name: "Thủ Lĩnh Đại Dương", r: 40, need: 430 },
      { lv: 5, name: "Cá Mập Hoàng Gia", r: 48, need: 700 },
      { lv: 6, name: "👑 Bá Chủ Biển Cả!", r: 56, need: 1050 }
    ];

    // 15 Loài Sinh Vật Biển 3D Hoạt Hình Đa Dạng Chia 5 Cấp!
    const SPECIES_BY_TIER = [
      [
        { id: "neon",    name: "Cá Neon",    body: "#38BDF8", dark: "#0284C7", fin: "#F43F5E", stripe: "#67E8F9", shape: "slim" },
        { id: "shrimp",  name: "Tép Đỏ",     body: "#FB7185", dark: "#E11D48", fin: "#FDA4AF", stripe: "#FFF1F2", shape: "shrimp" },
        { id: "guppy",   name: "Cá Bảy Màu", body: "#C084FC", dark: "#7E22CE", fin: "#FACC15", stripe: "#38BDF8", shape: "fancy" }
      ],
      [
        { id: "clown",   name: "Cá Hề",      body: "#FB923C", dark: "#C2410C", fin: "#F97316", stripe: "#FFFFFF", shape: "clown" },
        { id: "butter",  name: "Cá Bướm",    body: "#FDE047", dark: "#CA8A04", fin: "#FEF08A", stripe: "#1E293B", shape: "angel" },
        { id: "angel",   name: "Cá Thiên Thần", body: "#A855F7", dark: "#581C87", fin: "#38BDF8", stripe: "#FDE047", shape: "angel" }
      ],
      [
        { id: "puffer",  name: "Cá Nóc Gai", body: "#FBBF24", dark: "#B45309", fin: "#FEF3C7", stripe: "#78350F", shape: "puffer" },
        { id: "tang",    name: "Cá Dory",    body: "#2563EB", dark: "#1E3A8A", fin: "#FACC15", stripe: "#0F172A", shape: "tang" },
        { id: "turtle",  name: "Rùa Biển",   body: "#22C55E", dark: "#15803D", fin: "#4ADE80", stripe: "#14532D", shape: "turtle" }
      ],
      [
        { id: "sword",   name: "Cá Kiếm",    body: "#60A5FA", dark: "#1E40AF", fin: "#93C5FD", stripe: "#E0F2FE", shape: "sword" },
        { id: "dolphin", name: "Cá Heo",     body: "#38BDF8", dark: "#0369A1", fin: "#7DD3FC", stripe: "#E0F2FE", shape: "dolphin" },
        { id: "squid",   name: "Mực Phát Sáng", body: "#EC4899", dark: "#9D174D", fin: "#F472B6", stripe: "#FDE047", shape: "squid" }
      ],
      [
        { id: "shark",   name: "Cá Mập Trắng", body: "#64748B", dark: "#1E293B", fin: "#475569", stripe: "#F1F5F9", shape: "shark" },
        { id: "orca",    name: "Cá Voi Sát Thủ", body: "#1E293B", dark: "#020617", fin: "#0F172A", stripe: "#FFFFFF", shape: "orca" },
        { id: "dragon",  name: "Cá Rồng Biển", body: "#EF4444", dark: "#7F1D1D", fin: "#FACC15", stripe: "#FEF08A", shape: "dragon" }
      ]
    ];

    const BF_SCENES = [
      { label: "🐠 San Hô Nắng", c0: "#38BDF8", c1: "#0284C7", c2: "#082F49" },
      { label: "🏛️ Biển Ngọc",   c0: "#2DD4BF", c1: "#0D9488", c2: "#134E4A" },
      { label: "🌌 Biển Phát Sáng", c0: "#1D4ED8", c1: "#1E1B4B", c2: "#020617" }
    ];

    let diffIdx = 0, sceneIdx = 0, skinIdx = 0, best = loadBest(), score = 0, hp = 4, tier = 0;
    let shieldT = 0, magnetT = 0, frenzyT = 0, invulnT = 0, dashT = 0, dashCd = 0, shakeT = 0, combo = 0, comboT = 0, state = "play";
    const pl = { x: W / 2, y: H / 2, tx: W / 2, ty: H / 2, dir: 1, wag: 0, pitch: 0, chomp: 0 };
    let npcs = [], pickups = [], bubbles = [], particles = [], evoRings = [], biteRings = [], popups = [], keys = {};
    let alive = true, rafId = 0, lastTs = 0, tSec = 0, dangerProx = 0;
    const soundOn = () => !helpers.soundOn || helpers.soundOn();

    // Rong biển 3D uốn lượn dưới đáy + đàn cá nhỏ trang trí chiều sâu đại dương
    const seaweeds = Array.from({ length: 11 }, (_, i) => ({
      x: 34 + i * 70 + (i % 3) * 8, h: 48 + (i % 4) * 20, phase: i * 0.9, col: i % 2 ? "#10B981" : "#14B8A6"
    }));
    const bgMinnows = Array.from({ length: 14 }, (_, i) => ({
      x: (i * 63) % W, y: 75 + (i * 37) % 270, sp: 24 + (i % 4) * 9, sz: 4 + (i % 3) * 1.5
    }));

    function spawnNpc() {
      const df = DIFFS[diffIdx];
      const maxNpcTier = Math.min(4, tier);
      let fTier = (Math.random() < df.bigRate && tier < 4) ? Math.min(4, tier + 1 + (Math.random() < 0.22 ? 1 : 0)) : Math.max(0, Math.floor(Math.random() * (maxNpcTier + 1)));
      const dir = Math.random() < 0.5 ? 1 : -1;
      const radii = [14, 21, 28, 37, 47];
      const pool = SPECIES_BY_TIER[fTier];
      const sp = pool[Math.floor(Math.random() * pool.length)];
      npcs.push({
        tier: fTier, r: radii[fTier], sp,
        x: dir > 0 ? -75 : W + 75, y: 58 + Math.random() * (H - 122),
        dir, vx: (56 + Math.random() * 76) * df.spdMul * dir,
        wag: Math.random() * 6.28, bobSpd: 2.2 + Math.random() * 1.8
      });
    }

    function spawnPickup() {
      const roll = Math.random();
      const kind = roll < 0.42 ? "pearl" : (roll < 0.76 ? "magnet" : "turbo");
      const meta = kind === "pearl"
        ? { ico: "🛡️", lbl: "KHIÊN", col: "#67E8F9" }
        : (kind === "magnet" ? { ico: "⭐", lbl: "HÚT CÁ", col: "#FACC15" } : { ico: "⚡", lbl: "TĂNG TỐC", col: "#A855F7" });
      pickups.push({ kind, ...meta, x: 76 + Math.random() * (W - 152), y: H - 22, vy: -40, phase: Math.random() * 6.28 });
    }

    function burstWater(x, y, col, cnt) {
      for (let k = 0; k < (cnt || 14); k++) {
        const a = Math.random() * Math.PI * 2, s = 45 + Math.random() * 155;
        particles.push({
          x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 25,
          r: 2.5 + Math.random() * 4.5, col: k % 3 === 0 ? "#FFFFFF" : (k % 3 === 1 ? "#BAE6FD" : col),
          life: 0.45 + Math.random() * 0.35, maxLife: 0.8, bubble: k % 2 === 0
        });
      }
    }

    function resetGame() {
      score = 0; hp = DIFFS[diffIdx].hp; tier = 0;
      shieldT = 0; magnetT = 0; frenzyT = 0; invulnT = 1.6; dashT = 0; dashCd = 0; shakeT = 0; combo = 0; comboT = 0; state = "play";
      pl.x = W / 2; pl.y = H / 2; pl.tx = W / 2; pl.ty = H / 2; pl.dir = 1; pl.pitch = 0; pl.chomp = 0;
      npcs = []; pickups = []; popups = []; bubbles = []; particles = []; evoRings = []; biteRings = []; dangerProx = 0;
      for (let i = 0; i < 14; i++) spawnNpc();
      for (let i = 0; i < 28; i++) bubbles.push({ x: Math.random() * W, y: Math.random() * H, r: 2 + Math.random() * 4.8, vy: 22 + Math.random() * 28 });
    }

    function triggerDash() {
      if (state !== "play" || dashCd > 0) return;
      dashT = 0.62; dashCd = 2.0;
      if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxDash) window.KIDPLUS_ARCADE_AUDIO.sfxDash(soundOn());
      burstWater(pl.x - pl.dir * TIERS[tier].r, pl.y, "#38BDF8", 14);
      biteRings.push({ x: pl.x - pl.dir * 16, y: pl.y, r: 8, col: "#38BDF8", life: 0.35 });
    }

    function syncHud() {
      const el = (s) => container.querySelector(s);
      if (el("#bf-score")) el("#bf-score").textContent = score;
      if (el("#bf-lv")) el("#bf-lv").textContent = `Cấp ${tier + 1}: ${TIERS[tier].name}`;
      if (el("#bf-hp")) el("#bf-hp").textContent = "❤️".repeat(Math.max(0, hp));
      if (el("#bf-best")) el("#bf-best").textContent = best;
      const curNeed = TIERS[tier].need;
      const nxt = TIERS[tier + 1];
      const pct = nxt ? Math.min(100, Math.max(4, Math.round(((score - curNeed) / Math.max(1, nxt.need - curNeed)) * 100))) : 100;
      if (el("#bf-evo-fill")) el("#bf-evo-fill").style.width = pct + "%";
      if (el("#bf-evo-lbl")) el("#bf-evo-lbl").textContent = nxt ? `Tiến hóa → ${nxt.name} (${score}/${nxt.need})` : "👑 Đạt đỉnh Bá Chủ Biển Cả!";
    }

    function update(dt) {
      tSec += dt;
      bubbles.forEach((b) => { b.y -= b.vy * dt; if (b.y < 10) { b.y = H - 10; b.x = Math.random() * W; } });
      bgMinnows.forEach((m) => { m.x += m.sp * dt; if (m.x > W + 20) m.x = -20; });
      if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);
      if (state !== "play") return;

      if (shieldT > 0) shieldT = Math.max(0, shieldT - dt);
      if (magnetT > 0) magnetT = Math.max(0, magnetT - dt);
      if (frenzyT > 0) frenzyT = Math.max(0, frenzyT - dt);
      if (invulnT > 0) invulnT = Math.max(0, invulnT - dt);
      if (dashT > 0) dashT = Math.max(0, dashT - dt);
      if (dashCd > 0) dashCd = Math.max(0, dashCd - dt);
      if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
      if (pl.chomp > 0) pl.chomp = Math.max(0, pl.chomp - dt * 5.2);

      const kSpd = dashT > 0 || frenzyT > 0 ? 490 : 320;
      if (keys.ArrowLeft || keys.KeyA) pl.tx -= kSpd * dt;
      if (keys.ArrowRight || keys.KeyD) pl.tx += kSpd * dt;
      if (keys.ArrowUp || keys.KeyW) pl.ty -= kSpd * dt;
      if (keys.ArrowDown || keys.KeyS) pl.ty += kSpd * dt;
      pl.tx = Math.max(30, Math.min(W - 30, pl.tx));
      pl.ty = Math.max(36, Math.min(H - 42, pl.ty));

      const dx = pl.tx - pl.x, dy = pl.ty - pl.y;
      if (Math.abs(dx) > 2) pl.dir = dx >= 0 ? 1 : -1;
      const targetPitch = Math.max(-0.42, Math.min(0.42, dy * 0.0045)) * pl.dir;
      pl.pitch += (targetPitch - pl.pitch) * Math.min(1, dt * 10);
      const followSpd = dashT > 0 ? 16 : (frenzyT > 0 || shieldT > 0 ? 11.2 : 8.2);
      pl.x += dx * Math.min(1, dt * followSpd);
      pl.y += dy * Math.min(1, dt * followSpd);
      pl.wag += dt * (dashT > 0 || frenzyT > 0 ? 16 : 8.5);

      if ((Math.hypot(dx, dy) > 10 && Math.random() < 0.5) || dashT > 0 || frenzyT > 0) {
        const tailX = pl.x - pl.dir * (TIERS[tier].r * 1.15);
        particles.push({
          x: tailX, y: pl.y + (Math.random() - 0.5) * 12,
          vx: -pl.dir * 35, vy: -28 - Math.random() * 20,
          r: (dashT > 0 || frenzyT > 0 ? 3.8 : 2.2) + Math.random() * 3,
          col: frenzyT > 0 ? "#FDE047" : "#BAE6FD", life: 0.6, maxLife: 0.6, bubble: true
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
      for (let i = evoRings.length - 1; i >= 0; i--) {
        evoRings[i].r += 270 * dt; evoRings[i].life -= dt;
        if (evoRings[i].life <= 0) evoRings.splice(i, 1);
      }
      for (let i = biteRings.length - 1; i >= 0; i--) {
        biteRings[i].r += 130 * dt; biteRings[i].life -= dt;
        if (biteRings[i].life <= 0) biteRings.splice(i, 1);
      }

      // Vật phẩm đại dương (Khiên Ngọc Trai / Sao Nam Châm Hút Cá / Tia Chớp Tăng Tốc)
      if (pickups.length < 2 && Math.random() < 0.012) spawnPickup();
      for (let i = pickups.length - 1; i >= 0; i--) {
        const pr = pickups[i]; pr.y += pr.vy * dt; pr.phase += dt * 4;
        if (Math.hypot(pl.x - pr.x, pl.y - pr.y) < TIERS[tier].r + 26) {
          if (pr.kind === "pearl") {
            shieldT = 7.5; score += 50;
            popups.push({ x: pr.x, y: pr.y, txt: "🛡️ KHIÊN NGỌC TRAI 7s!", col: "#67E8F9", life: 1.35 });
          } else if (pr.kind === "magnet") {
            magnetT = 7.5; score += 50;
            popups.push({ x: pr.x, y: pr.y, txt: "⭐ NAM CHÂM HÚT CÁ!", col: "#FDE047", life: 1.35 });
          } else {
            dashCd = 0; dashT = 1.4; score += 80;
            popups.push({ x: pr.x, y: pr.y, txt: "⚡ SIÊU TĂNG TỐC +80!", col: "#C084FC", life: 1.35 });
          }
          burstWater(pr.x, pr.y, pr.col, 18);
          evoRings.push({ x: pr.x, y: pr.y, r: 14, col: pr.col, life: 0.45 });
          chord(soundOn(), [659, 880, 1174]);
          pickups.splice(i, 1);
          syncHud();
        } else if (pr.y < -30) pickups.splice(i, 1);
      }

      const pr = TIERS[tier].r;
      dangerProx = 0;
      for (let i = npcs.length - 1; i >= 0; i--) {
        const f = npcs[i];
        f.wag += dt * (7.5 + Math.abs(f.vx) * 0.02);
        // Nam châm hút cá nhỏ lao vào miệng!
        const edible = f.tier <= tier || shieldT > 0 || frenzyT > 0;
        if (magnetT > 0 && edible) {
          const md = Math.hypot(pl.x - f.x, pl.y - f.y);
          if (md < 220 && md > 1) {
            f.x += ((pl.x - f.x) / md) * 230 * dt;
            f.y += ((pl.y - f.y) / md) * 230 * dt;
          }
        }
        f.x += f.vx * dt;
        f.y += Math.sin(tSec * f.bobSpd + f.wag * 0.2) * 14 * dt;
        if (f.x < -120 || f.x > W + 120) { npcs.splice(i, 1); continue; }

        const dist = Math.hypot(pl.x - f.x, pl.y - f.y);
        if (!edible && dist < 155) dangerProx = Math.max(dangerProx, 1 - dist / 155);
        if (dist < pr + f.r * 0.78) {
          if (edible) {
            combo += 1; comboT = 2.6;
            const mult = frenzyT > 0 ? 2 : (combo >= 5 ? 2 : 1);
            const gain = (20 + f.tier * 24) * mult;
            score += gain; if (score > best) { best = score; saveBest(best); }
            pl.chomp = 1.0;
            biteRings.push({ x: f.x, y: f.y, r: 10, col: frenzyT > 0 ? "#F472B6" : "#FEF08A", life: 0.36 });
            burstWater(f.x, f.y, f.sp.body, 14);
            popups.push({ x: f.x, y: f.y - 6, txt: combo >= 3 ? `😋 +${gain} 🔥x${combo}` : `😋 +${gain}`, col: frenzyT > 0 ? "#FDE047" : "#FEF9C3", life: 0.95 });
            tone(soundOn(), 420 + Math.min(400, combo * 45), 860 + Math.min(300, combo * 30), 0.09, "sine", 0.14);
            npcs.splice(i, 1);

            if (combo === 6 && frenzyT <= 0) {
              frenzyT = 6.0; shakeT = 0.22;
              evoRings.push({ x: pl.x, y: pl.y, r: 24, col: "#F472B6", life: 0.65 });
              popups.push({ x: W / 2, y: 112, txt: "🔥 SIÊU BÃO ĂN CÁ x2 ĐIỂM! ĂN TẤT CẢ!", col: "#FDE047", life: 1.8 });
              chord(soundOn(), [523, 659, 784, 1046, 1318]);
            }

            const nextTier = TIERS.reduce((acc, t, idx) => (score >= t.need ? idx : acc), 0);
            if (nextTier > tier) {
              tier = nextTier; shakeT = 0.32;
              evoRings.push({ x: pl.x, y: pl.y, r: 20, col: "#34D399", life: 0.72 });
              evoRings.push({ x: pl.x, y: pl.y, r: 10, col: "#FDE047", life: 0.56 });
              burstWater(pl.x, pl.y, "#FDE047", 28);
              popups.push({ x: pl.x, y: pl.y - 38, txt: `🌟 TIẾN HÓA CẤP ${tier + 1}: ${TIERS[tier].name}!`, col: "#34D399", life: 1.75 });
              if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(soundOn());
              else chord(soundOn(), [523, 659, 784, 1046]);
            }
            syncHud();
          } else if (invulnT <= 0) {
            hp -= 1; invulnT = 2.0; combo = 0; shakeT = 0.35;
            burstWater(pl.x, pl.y, "#EF4444", 18);
            popups.push({ x: pl.x, y: pl.y - 28, txt: "🦈 Á! Cá lớn cắn!", col: "#FDA4AF", life: 1.05 });
            tone(soundOn(), 220, 110, 0.24, "sawtooth", 0.16);
            if (hp <= 0) state = "over";
            syncHud();
          }
        }
      }
      while (npcs.length < 16) spawnNpc();
      for (let i = popups.length - 1; i >= 0; i--) { popups[i].y -= 42 * dt; popups[i].life -= dt; if (popups[i].life <= 0) popups.splice(i, 1); }
    }

    // Vẽ 15 loài sinh vật biển 3D Pixar có đuôi vẫy mềm mại, vây rung, mắt long lanh & miệng đớp!
    function draw3dFish(ctx, sp, x, y, r, dir, wag, isDanger, isPlayer, pitch) {
      ctx.save();
      ctx.translate(x, y + Math.sin(wag * 0.5) * 3.5);
      if (isPlayer) {
        if (pitch) ctx.rotate(pitch);
        if (pl.chomp > 0) {
          const cs = Math.sin(pl.chomp * Math.PI) * 0.24;
          ctx.scale(1 + cs, 1 - cs * 0.55);
        }
        // Hào quang Khiên / Siêu Bão Ăn Cá / Tăng Tốc quanh cá của bé!
        const auraR = r * 1.65;
        const auraCol = frenzyT > 0 ? "rgba(244,114,182,0.42)" : (dashT > 0 ? "rgba(56,189,248,0.44)" : (shieldT > 0 ? "rgba(103,232,249,0.36)" : "rgba(254,240,138,0.18)"));
        const aura = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, auraR);
        aura.addColorStop(0, auraCol); aura.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI * 2); ctx.fill();
        if (shieldT > 0 || frenzyT > 0 || magnetT > 0) {
          ctx.strokeStyle = frenzyT > 0 ? "#FDE047" : (shieldT > 0 ? "#67E8F9" : "#FACC15");
          ctx.lineWidth = 3.5;
          if (magnetT > 0 && shieldT <= 0 && frenzyT <= 0) ctx.setLineDash([7, 6]);
          ctx.beginPath(); ctx.arc(0, 0, r * 1.42, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      if (dir < 0) ctx.scale(-1, 1); // Mặc định vẽ đầu cá quay sang PHẢI (+X)
      const tailSwing = Math.sin(wag) * (r * 0.34);
      const finSwing = Math.sin(wag * 1.2) * 0.25;
      ctx.shadowColor = isDanger ? "rgba(239,68,68,0.62)" : "rgba(2, 6, 23, 0.38)";
      ctx.shadowBlur = isDanger ? 16 : 9;
      ctx.shadowOffsetY = 5;

      const shape = sp.shape || "clown";
      const bg = ctx.createRadialGradient(r * 0.2, -r * 0.3, r * 0.12, 0, 0, r * 1.45);
      bg.addColorStop(0, "#FFFFFF");
      bg.addColorStop(0.22, sp.body);
      bg.addColorStop(1, sp.dark);

      if (shape === "turtle") {
        // Rùa biển 3D mai lục giác & chân chèo vẫy
        ctx.fillStyle = sp.fin; ctx.strokeStyle = sp.dark; ctx.lineWidth = 2;
        ctx.save(); ctx.rotate(finSwing);
        ctx.beginPath(); ctx.ellipse(r * 0.25, r * 0.52, r * 0.5, r * 0.22, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(-r * 0.55, r * 0.42, r * 0.34, r * 0.18, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = sp.body; ctx.beginPath(); ctx.ellipse(r * 0.92, 0, r * 0.38, r * 0.28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.ellipse(-r * 0.05, 0, r * 0.92, r * 0.64, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = sp.stripe; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(-r * 0.05, 0, r * 0.54, r * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (shape === "squid") {
        // Mực ống phát sáng 3D có xúc tu uốn lượn
        ctx.strokeStyle = sp.fin; ctx.lineWidth = Math.max(2.5, r * 0.12); ctx.lineCap = "round";
        for (let t = -2; t <= 2; t++) {
          ctx.beginPath();
          ctx.moveTo(-r * 0.5, t * r * 0.16);
          ctx.quadraticCurveTo(-r * 1.0, t * r * 0.2 + tailSwing * 0.7, -r * 1.48, t * r * 0.18 - tailSwing * 0.5);
          ctx.stroke();
        }
        ctx.fillStyle = bg; ctx.strokeStyle = sp.dark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(r * 1.25, 0); ctx.quadraticCurveTo(r * 0.3, -r * 0.72, -r * 0.65, -r * 0.45);
        ctx.lineTo(-r * 0.65, r * 0.45); ctx.quadraticCurveTo(r * 0.3, r * 0.72, r * 1.25, 0); ctx.fill(); ctx.stroke();
      } else {
        // Đuôi cá uốn lượn 3D (xòe lớn ở Cá Bảy Màu / Cá Rồng, hình lưỡi liềm sắc bén ở Cá Mập / Cá Kiếm / Cá Heo!)
        const tailW = (shape === "fancy" || shape === "dragon") ? r * 0.92 : r * 0.68;
        ctx.fillStyle = sp.fin; ctx.strokeStyle = sp.dark; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-r * 0.82, 0);
        ctx.quadraticCurveTo(-r * 1.28, -tailW * 0.8 + tailSwing, -r * 1.55, -tailW + tailSwing);
        ctx.quadraticCurveTo(-r * 1.15, tailSwing * 0.35, -r * 1.55, tailW + tailSwing);
        ctx.quadraticCurveTo(-r * 1.28, tailW * 0.8 + tailSwing, -r * 0.82, 0);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Vây lưng (vây lưng cao đặc trưng của Cá Mập / Orca / Thiên Thần!)
        ctx.fillStyle = sp.fin;
        ctx.beginPath();
        if (shape === "shark" || shape === "orca" || shape === "dolphin") {
          ctx.moveTo(-r * 0.25, -r * 0.52); ctx.quadraticCurveTo(r * 0.05, -r * 1.32, -r * 0.48, -r * 1.22); ctx.lineTo(-r * 0.58, -r * 0.48);
        } else if (shape === "angel") {
          ctx.moveTo(r * 0.15, -r * 0.65); ctx.quadraticCurveTo(-r * 0.45, -r * 1.48, -r * 0.95, -r * 1.05); ctx.lineTo(-r * 0.55, -r * 0.42);
        } else {
          ctx.moveTo(r * 0.35, -r * 0.55); ctx.quadraticCurveTo(-r * 0.05, -r * 1.08, -r * 0.58, -r * 0.55);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Mũi kiếm dài cho Cá Kiếm
        if (shape === "sword") {
          ctx.fillStyle = "#E0F2FE"; ctx.strokeStyle = "#1E3A8A"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(r * 0.95, -r * 0.12); ctx.lineTo(r * 1.95, 0); ctx.lineTo(r * 0.95, r * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
        }

        // Thân cá 3D căng tròn bóng sáng
        const bodyRx = (shape === "shark" || shape === "orca" || shape === "sword" || shape === "dolphin") ? r * 1.28 : (shape === "puffer" || shape === "angel" ? r * 0.95 : r * 1.08);
        const bodyRy = (shape === "puffer" || shape === "angel") ? r * 0.85 : (shape === "slim" || shape === "shrimp" ? r * 0.52 : r * 0.68);
        ctx.fillStyle = bg; ctx.strokeStyle = sp.dark; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(0, 0, bodyRx, bodyRy, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Bụng sáng / Hoa văn sọc cá cực đẹp!
        ctx.save();
        ctx.beginPath(); ctx.ellipse(0, 0, bodyRx - 1, bodyRy - 1, 0, 0, Math.PI * 2); ctx.clip();
        if (shape === "shark" || shape === "orca" || shape === "dolphin") {
          ctx.fillStyle = sp.stripe;
          ctx.beginPath(); ctx.ellipse(r * 0.12, bodyRy * 0.68, bodyRx * 0.92, bodyRy * 0.55, 0, 0, Math.PI * 2); ctx.fill();
          if (shape === "orca") {
            ctx.beginPath(); ctx.ellipse(r * 0.42, -bodyRy * 0.25, r * 0.26, r * 0.13, -0.2, 0, Math.PI * 2); ctx.fill();
          }
          // Khe mang cá mập
          if (shape === "shark") {
            ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 2;
            [0.12, -0.02, -0.16].forEach((gx) => { ctx.beginPath(); ctx.moveTo(r * gx, -r * 0.15); ctx.lineTo(r * gx, r * 0.22); ctx.stroke(); });
          }
        } else if (shape === "clown" || shape === "angel" || shape === "tang" || shape === "dragon") {
          ctx.fillStyle = sp.stripe; ctx.globalAlpha = 0.88;
          ctx.fillRect(r * 0.22, -bodyRy, r * 0.22, bodyRy * 2);
          ctx.fillRect(-r * 0.34, -bodyRy, r * 0.22, bodyRy * 2);
          ctx.globalAlpha = 1;
        } else if (shape === "slim") {
          ctx.fillStyle = sp.stripe;
          ctx.fillRect(-bodyRx, -r * 0.12, bodyRx * 2, r * 0.24);
        }
        // Dải sáng specular trên lưng cá
        ctx.fillStyle = "rgba(255,255,255,0.34)";
        ctx.beginPath(); ctx.ellipse(r * 0.1, -bodyRy * 0.45, bodyRx * 0.62, bodyRy * 0.24, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Gai nhọn quanh Cá Nóc
        if (shape === "puffer") {
          ctx.fillStyle = "#FEF3C7"; ctx.strokeStyle = "#92400E"; ctx.lineWidth = 1.5;
          for (let s = 0; s < 10; s++) {
            const ang = (s / 10) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang - 0.12) * bodyRx * 0.92, Math.sin(ang - 0.12) * bodyRy * 0.92);
            ctx.lineTo(Math.cos(ang) * (bodyRx + 6), Math.sin(ang) * (bodyRy + 6));
            ctx.lineTo(Math.cos(ang + 0.12) * bodyRx * 0.92, Math.sin(ang + 0.12) * bodyRy * 0.92);
            ctx.closePath(); ctx.fill(); ctx.stroke();
          }
        }

        // Vây ngực bơi phấp phới
        ctx.save(); ctx.translate(r * 0.05, r * 0.24); ctx.rotate(finSwing);
        ctx.fillStyle = sp.fin; ctx.strokeStyle = sp.dark; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, r * 0.36, r * 0.18, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // Mắt Pixar long lanh + Miệng cười / Hàm răng Cá Mập sắc nhọn!
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      const eyeX = shape === "turtle" ? r * 0.98 : r * 0.56;
      const eyeY = -r * 0.16;
      const eyeR = Math.max(3.6, r * 0.21);
      ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(eyeX, eyeY, eyeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0F172A";
      ctx.beginPath(); ctx.arc(eyeX + eyeR * 0.24, eyeY, eyeR * 0.52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(eyeX + eyeR * 0.42, eyeY - eyeR * 0.3, eyeR * 0.22, 0, Math.PI * 2); ctx.fill();

      // Miệng mở khi đớp cá hoặc hàm răng cá mập!
      if (shape === "shark" || isDanger) {
        ctx.fillStyle = "#7F1D1D";
        ctx.beginPath(); ctx.ellipse(r * 0.78, r * 0.22, r * 0.28, r * 0.14, 0.1, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        for (let z = 0; z < 4; z++) {
          ctx.beginPath(); ctx.moveTo(r * (0.58 + z * 0.12), r * 0.14); ctx.lineTo(r * (0.64 + z * 0.12), r * 0.28); ctx.lineTo(r * (0.7 + z * 0.12), r * 0.14); ctx.fill();
        }
      } else if (isPlayer && pl.chomp > 0.15) {
        ctx.fillStyle = "#BE123C";
        ctx.beginPath(); ctx.arc(r * 0.88, r * 0.14, r * 0.22 * pl.chomp, 0, Math.PI * 2); ctx.fill();
      }

      // Vương miện vàng Hoàng Gia khi bé tiến hóa Cấp 5-6!
      if (isPlayer && tier >= 4) {
        ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#B45309"; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(r * 0.25, -r * 0.65); ctx.lineTo(r * 0.2, -r * 1.05); ctx.lineTo(r * 0.42, -r * 0.82);
        ctx.lineTo(r * 0.56, -r * 1.12); ctx.lineTo(r * 0.7, -r * 0.82); ctx.lineTo(r * 0.86, -r * 1.02);
        ctx.lineTo(r * 0.82, -r * 0.65); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      // Cảnh báo đỏ rực trên đầu cá săn mồi lớn hơn
      if (isDanger) {
        ctx.save();
        const bob = Math.sin(tSec * 10) * 3;
        ctx.fillStyle = "#FEF2F2"; ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(x - 24, y - r - 28 + bob, 48, 20, 999); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#DC2626"; ctx.font = "900 11.5px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("❗ NÉ!", x, y - r - 18 + bob);
        ctx.restore();
      }
    }

    function render(ctx) {
      ctx.save();
      if (shakeT > 0) ctx.translate((Math.random() - 0.5) * 14 * shakeT * 2.4, (Math.random() - 0.5) * 14 * shakeT * 2.4);

      const bgPick = sceneIdx === 1 && imgOk(bgOcean) ? bgOcean : bgCoral;
      if (imgOk(bgPick)) {
        ctx.drawImage(bgPick, 0, 0, W, H);
        if (sceneIdx === 1) { ctx.fillStyle = "rgba(13, 148, 136, 0.28)"; ctx.fillRect(0, 0, W, H); }
        else if (sceneIdx === 2) { ctx.fillStyle = "rgba(15, 23, 42, 0.54)"; ctx.fillRect(0, 0, W, H); }
      } else {
        const bfSc = BF_SCENES[sceneIdx] || BF_SCENES[0];
        const sea = ctx.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, bfSc.c0); sea.addColorStop(1, bfSc.c2);
        ctx.fillStyle = sea; ctx.fillRect(0, 0, W, H);
      }

      // Đàn cá nhỏ nền xa bơi tạo chiều sâu Pixar
      ctx.fillStyle = "rgba(186, 230, 253, 0.28)";
      bgMinnows.forEach((m) => {
        ctx.beginPath(); ctx.ellipse(m.x, m.y + Math.sin(tSec * 2 + m.x * 0.03) * 4, m.sz * 1.5, m.sz * 0.7, 0, 0, Math.PI * 2); ctx.fill();
      });

      // Tia sáng mặt trời volumetric xuyên nước + gợn sóng mặt biển trên đỉnh
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let ray = 0; ray < 5; ray++) {
        const rx = 70 + ray * 165 + Math.sin(tSec * 0.85 + ray) * 32;
        const rg = ctx.createLinearGradient(rx, 0, rx + 55, H);
        rg.addColorStop(0, frenzyT > 0 ? "rgba(254, 240, 138, 0.34)" : "rgba(186, 230, 253, 0.24)");
        rg.addColorStop(1, "rgba(186, 230, 253, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.moveTo(rx - 22, 0); ctx.lineTo(rx + 28, 0); ctx.lineTo(rx + 92, H); ctx.lineTo(rx - 36, H); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Rong biển uốn lượn mềm mại dưới đáy đại dương
      seaweeds.forEach((sw) => {
        ctx.save();
        ctx.strokeStyle = sw.col; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.globalAlpha = 0.72;
        const sway = Math.sin(tSec * 2.2 + sw.phase) * 14;
        ctx.beginPath();
        ctx.moveTo(sw.x, H);
        ctx.quadraticCurveTo(sw.x + sway, H - sw.h * 0.55, sw.x - sway * 0.6, H - sw.h);
        ctx.stroke();
        ctx.restore();
      });

      // Bong bóng nổi & vòng sóng
      ctx.strokeStyle = "rgba(255,255,255,0.48)"; ctx.lineWidth = 1.6;
      bubbles.forEach((b) => { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke(); });
      particles.forEach((p) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        if (p.bubble) {
          ctx.strokeStyle = p.col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
        } else {
          ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });
      biteRings.forEach((br) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, br.life * 2.5);
        ctx.strokeStyle = br.col || "#FEF08A"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(br.x, br.y, br.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      });
      evoRings.forEach((rg) => {
        ctx.save(); ctx.globalAlpha = Math.max(0, rg.life * 1.4);
        ctx.strokeStyle = rg.col || "#FDE047"; ctx.lineWidth = 6.5; ctx.shadowColor = rg.col || "#34D399"; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      });

      // Vẽ 3 loại báu vật đại dương dạng bong bóng pha lê phát sáng!
      pickups.forEach((pr) => {
        ctx.save();
        ctx.translate(pr.x + Math.sin(pr.phase) * 7, pr.y);
        ctx.shadowColor = pr.col; ctx.shadowBlur = 16;
        const g = ctx.createRadialGradient(-5, -5, 2, 0, 0, 22);
        g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.45, pr.col); g.addColorStop(1, "rgba(15,23,42,0.85)");
        ctx.fillStyle = g; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.font = "18px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(pr.ico, 0, -2);
        ctx.fillStyle = "#FFFFFF"; ctx.font = "900 8.5px sans-serif";
        ctx.fillText(pr.lbl, 0, 12);
        ctx.restore();
      });

      // Vẽ toàn bộ 15 loài sinh vật biển NPC 3D
      npcs.forEach((f) => {
        const danger = f.tier > tier && shieldT <= 0 && frenzyT <= 0;
        draw3dFish(ctx, f.sp, f.x, f.y, f.r, f.dir, f.wag, danger, false, 0);
      });

      // Vẽ Cá Anh Hùng của người chơi (4 Skin + tiến hóa kích thước + Vương miện!)
      if (invulnT <= 0 || Math.floor(invulnT * 12) % 2 === 0) {
        const cur = TIERS[tier];
        const hero = HERO_SKINS[skinIdx] || HERO_SKINS[0];
        draw3dFish(ctx, hero, pl.x, pl.y, cur.r, pl.dir, pl.wag, false, true, pl.pitch);
      }

      // Thanh trạng thái hiệu ứng đang bật góc trên trái!
      let statusY = 14;
      const drawBuff = (txt, bg) => {
        ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(14, statusY, 178, 28, 999); ctx.fill();
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#FFFFFF"; ctx.font = "900 12.5px sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.fillText(txt, 26, statusY + 14);
        statusY += 34;
      };
      if (frenzyT > 0) drawBuff(`🔥 SIÊU BÃO x2: ${Math.ceil(frenzyT)}s`, "rgba(236,72,153,0.92)");
      if (shieldT > 0) drawBuff(`🛡️ KHIÊN NGỌC: ${Math.ceil(shieldT)}s`, "rgba(14,165,233,0.9)");
      if (magnetT > 0) drawBuff(`⭐ HÚT CÁ: ${Math.ceil(magnetT)}s`, "rgba(234,179,8,0.92)");

      popups.forEach((p) => {
        ctx.globalAlpha = Math.min(1, p.life * 1.4);
        ctx.font = "900 20px sans-serif"; ctx.textAlign = "center";
        ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 4; ctx.strokeText(p.txt, p.x, p.y);
        ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      if (dangerProx > 0.15 && state === "play") {
        ctx.save();
        ctx.strokeStyle = `rgba(239, 68, 68, ${dangerProx * 0.58 * (0.65 + Math.sin(tSec * 14) * 0.35)})`;
        ctx.lineWidth = 14; ctx.strokeRect(7, 7, W - 14, H - 14);
        ctx.restore();
      }
      if (state === "over") {
        ctx.fillStyle = "rgba(12,74,110,0.82)"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.font = "900 34px sans-serif";
        ctx.fillText("🐟 HẾT TIM RỒI CHÚ CÁ NHỎ!", W / 2, H / 2 - 32);
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 22px sans-serif";
        ctx.fillText(`Điểm số: ${score} · Kỷ lục: ${best} 🏆`, W / 2, H / 2 + 10);
        ctx.fillStyle = "#BAE6FD"; ctx.font = "800 16px sans-serif";
        ctx.fillText("Chạm màn hình để bơi ván mới nha!", W / 2, H / 2 + 48);
      }
      ctx.restore();
    }

    let canvas = null, ctx = null;
    function loop(ts) {
      if (!alive) return;
      const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
      lastTs = ts; update(dt);
      if (ctx) render(ctx);
      rafId = requestAnimationFrame(loop);
    }

    function renderShell() {
      const skinOpts = HERO_SKINS.map((s, i) => `<option value="${i}"${i === skinIdx ? " selected" : ""}>${s.label}</option>`).join("");
      container.innerHTML = `<div class="k34-shell ap-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <select class="pr-select" id="bf-skin-sel" title="Chọn cá nhân vật 3D">${skinOpts}</select>
            ${DIFFS.map((d, i) => `<button class="k34-btn${diffIdx === i ? " is-primary" : ""}" data-bf="diff" data-i="${i}">${d.label}</button>`).join("")}
            ${BF_SCENES.map((s, i) => `<button class="k34-btn${sceneIdx === i ? " is-primary" : ""}" data-bf="scene" data-i="${i}">${s.label}</button>`).join("")}
          </div>
          <div class="k34-top-group">
            <button class="k34-btn aa-bgm-btn${SH.isGameBgmOn() ? " is-on" : ""}" data-bf="bgm">${SH.isGameBgmOn() ? "🔊 Nhạc" : "🔇 Tắt"}</button>
            <button class="k34-btn" data-bf="reset">🔄 Chơi lại</button>
          </div>
        </div>
        <div class="ap-stage v9-frame-ocean">
          <div class="v9-hud-ribbon is-ocean">
            <div class="v9-prog-wrap">
              <span id="bf-evo-lbl">Tiến hóa → ${TIERS[1].name} (0/${TIERS[1].need})</span>
              <div class="v9-prog-track"><i id="bf-evo-fill" style="width:4%"></i></div>
            </div>
            <span class="v9-pill">🐟 <b id="bf-score">${score}</b></span>
            <span class="v9-pill is-hot"><b id="bf-lv">Cấp 1: ${TIERS[0].name}</b></span>
            <span class="v9-pill"><b id="bf-hp">${"❤️".repeat(Math.max(0, hp))}</b></span>
            <span class="v9-pill">🏆 <b id="bf-best">${best}</b></span>
          </div>
          <canvas id="bf-cv" width="${W}" height="${H}" class="v9-canvas"></canvas>
          <div class="v9-ctrl-bar">
            <button class="k34-btn is-primary v9-big-cta" data-bf="dash">⚡ BƠI TĂNG TỐC! (Space / Chạm nhanh)</button>
          </div>
          <p class="v9-tip">👆 Di chuột / chạm kéo để bơi ăn 15 loài cá 3D, gom 🛡️ Khiên · ⭐ Nam Châm Hút Cá · ⚡ Tăng Tốc &amp; kích hoạt 🔥 Siêu Bão Ăn Cá x2!</p>
        </div>
      </div>`;
      canvas = container.querySelector("#bf-cv");
      ctx = canvas.getContext("2d");
      const sel = container.querySelector("#bf-skin-sel");
      if (sel) sel.onchange = () => { skinIdx = Number(sel.value) || 0; };
      const setTarget = (e) => { const r = canvas.getBoundingClientRect(); pl.tx = ((e.clientX - r.left) / r.width) * W; pl.ty = ((e.clientY - r.top) / r.height) * H; };
      canvas.onpointermove = setTarget;
      canvas.onpointerdown = (e) => { e.preventDefault(); if (state === "over") { resetGame(); renderShell(); return; } setTarget(e); triggerDash(); };
      syncHud();
    }

    container.onclick = (ev) => {
      const b = ev.target.closest("[data-bf]");
      if (!b) return;
      const a = b.dataset.bf;
      if (a === "diff") { diffIdx = Number(b.dataset.i) || 0; resetGame(); renderShell(); }
      else if (a === "scene") { sceneIdx = Number(b.dataset.i) || 0; renderShell(); }
      else if (a === "reset") { resetGame(); renderShell(); }
      else if (a === "dash") { triggerDash(); }
      else if (a === "bgm") {
        SH.toggleGameBgm(helpers);
        if (SH.isGameBgmOn()) startThemeBgm("ocean_tropical", helpers); else stopThemeBgm();
        renderShell();
      }
    };
    const onKD = (e) => { keys[e.code] = true; if (e.code === "Space" || e.code === "ShiftLeft") { e.preventDefault(); triggerDash(); } };
    const onKU = (e) => { keys[e.code] = false; };
    window.addEventListener("keydown", onKD); window.addEventListener("keyup", onKU);
    SH.setCleanup(() => { alive = false; cancelAnimationFrame(rafId); window.removeEventListener("keydown", onKD); window.removeEventListener("keyup", onKU); stopThemeBgm(); container.onclick = null; });
    startThemeBgm("ocean_tropical", helpers);
    resetGame();
    renderShell();
    rafId = requestAnimationFrame(loop);
  }

  REG.registerGame({
    id: "kids34_zombie_defense",
    family: true,
    subject: "cungchoi",
    kind: "zombie-defense",
    mechanic: "match",
    title: { vi: "Hoa Quả Nổi Giận (PvZ)", en: "Plants vs Goofy Zombies" },
    tag: { vi: "Khu vườn sống động · 5 cây · Máy cắt cỏ", en: "Lush Garden · 5 Plants" },
    desc: { vi: "Gom mặt trời trồng Hướng Dương, Đậu Xanh, Đậu Băng, Dừa Khiên & Bom Anh Đào bảo vệ ngôi nhà trước đội Zombie vui nhộn!", en: "Collect suns & plant heroes to defend your garden with lawnmowers!" },
    bg: "#15803D", cardBg: "#DCFCE7", accent: "#16A34A", thumb: "/app/ui/ap_zombie_defense.svg", cursor: "🌻"
  }, mountZombieDefense);

  REG.registerGame({
    id: "kids34_big_fish",
    family: true,
    subject: "cungchoi",
    kind: "big-fish",
    mechanic: "match",
    title: { vi: "Cá Lớn Nuốt Cá Bé", en: "Big Fish Eat Small Fish" },
    tag: { vi: "12 loài cá thật · 5 cấp Cá Voi Thần", en: "12 Real Sea Species · 5 Tiers" },
    desc: { vi: "Bơi lội giữa rạn san hô ăn sinh vật biển nhỏ hơn để tiến hóa từ Cá Hề -> Cá Vàng -> Rùa Biển -> Cá Heo -> Cá Voi Thần!", en: "Swim in the coral reef and evolve across 5 real illustrated sea creatures!" },
    bg: "#0284C7", cardBg: "#E0F2FE", accent: "#0EA5E9", thumb: "/app/ui/ap_big_fish.svg", cursor: "🐟"
  }, mountBigFish);
})();
