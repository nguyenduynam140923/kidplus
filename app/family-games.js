/* =====================================================================
   KIDPlus — Bộ 4 Trò Chơi Kinh Điển Cả Nhà Cùng Chơi (Bố Mẹ & Bé!)
   1. 💎 Đổi Chỗ Ghép 3 Kim Cương (Candy / Jewel Match-3 · 8 cấp · 6 chủ đề)
   2. 🔗 Nối Hình Pikachu Cổ Điển (Onet Connect · 8 cấp · đường laser ≤2 góc)
   3. 🧱 Xếp Khối Block Blast (8×8 · xếp hình nổ hàng & cột siêu gây nghiện)
   4. 🔢 Ghép Số 2048 Thú Cưng (Tiến hóa thú từ 2 → 2048 · phím/vuốt/nút)
   Chạy 100% offline (file://), dùng chung kho 800+ hình SVG & nhạc vui KIDPlus.
   ===================================================================== */
(function () {
  "use strict";

  const G = window.KIDPLUS_KIDS34_GAMES;
  const S = window.KIDPLUS_KIDS34_SHARED;
  if (!G || !S) return;

  const TILE_COLORS = ["#EF4444", "#F59E0B", "#22C55E", "#0EA5E9", "#A855F7", "#EC4899"];

  function fgBgmHtml(attr, helpers) {
    const on = S.isGameBgmOn ? S.isGameBgmOn() : true;
    const nm = S.currentBgmName ? S.currentBgmName() : "Nhạc nền";
    return `<button class="k34-btn aa-bgm-btn${on ? " is-on" : ""}" ${attr}="bgm-toggle" title="${helpers.esc(helpers.t("Bật / tắt nhạc nền", "Toggle BGM"))}">${on ? "🔊" : "🔇"}</button>
      <button class="k34-btn aa-bgm-track" ${attr}="bgm-next" title="${helpers.esc(helpers.t("Đổi bản nhạc nền", "Next BGM track"))}">🎵 ${helpers.esc(nm)}</button>`;
  }

  function getThemedPool(themeId) {
    const rb = S.getRichBank();
    if (themeId === "flowers") return rb.flowers && rb.flowers.length >= 6 ? rb.flowers : S.FLOWERS_BANK;
    if (themeId === "fruits") return [...(rb.fruits || []), ...(rb.vegetables || [])];
    if (themeId === "foods") return rb.foods && rb.foods.length >= 6 ? rb.foods : rb.fruits;
    if (themeId === "vehicles") return rb.vehicles && rb.vehicles.length >= 6 ? rb.vehicles : S.BANK.vehicles;
    if (themeId === "ocean") return [...(rb.ocean || []), ...(rb.dinos || [])];
    if (themeId === "mixed") return rb.mixed && rb.mixed.length >= 12 ? rb.mixed : rb.animals;
    return rb.animals && rb.animals.length >= 6 ? rb.animals : S.BANK.animals;
  }

  // =====================================================================
  // GAME A: 💎 ĐỔI CHỖ GHÉP 3 KIM CƯƠNG (CANDY CRUSH / MATCH-3 · 8 CẤP)
  // =====================================================================
  const M3_LEVELS = [
    { level: 1, vi: "Cấp 1 · Khởi động (5×5)",   en: "Lv.1 · Warm Up",    size: 5, types: 4, target: 25 },
    { level: 2, vi: "Cấp 2 · Vườn hoa (5×5)",    en: "Lv.2 · Garden",     size: 5, types: 5, target: 35 },
    { level: 3, vi: "Cấp 3 · Nổ chuỗi (6×6)",    en: "Lv.3 · Cascade",    size: 6, types: 5, target: 48 },
    { level: 4, vi: "Cấp 4 · Tia sét (6×6)",     en: "Lv.4 · Lightning",  size: 6, types: 5, target: 64 },
    { level: 5, vi: "Cấp 5 · Siêu sắc màu (6×6)",en: "Lv.5 · Rainbow",    size: 6, types: 6, target: 80 },
    { level: 6, vi: "Cấp 6 · Đấu trường (7×7)",  en: "Lv.6 · Arena",      size: 7, types: 5, target: 98 },
    { level: 7, vi: "Cấp 7 · Bão combo (7×7)",   en: "Lv.7 · Combo Storm",size: 7, types: 6, target: 120 },
    { level: 8, vi: "Cấp 8 · Cao thủ Match-3!",  en: "Lv.8 · Master!",    size: 7, types: 6, target: 150 }
  ];

  // 6 Viên Kim Cương 3D Cắt Giác Hoàng Gia V16.4 (Đa giác cắt tinh xảo, ánh khúc xạ & tia lấp lánh!)
  const ROYAL_GEMS = [
    {
      name: "Ruby Đỏ",
      color: "#F43F5E",
      glow: "#FDA4AF",
      svg: `<svg viewBox="0 0 90 90" class="m3-gem-svg"><defs>
        <radialGradient id="m3g_r1" cx="34%" cy="24%" r="74%"><stop offset="0%" stop-color="#FFE4E6"/><stop offset="28%" stop-color="#FB7185"/><stop offset="65%" stop-color="#E11D48"/><stop offset="100%" stop-color="#881337"/></radialGradient>
        <linearGradient id="m3g_r2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/><stop offset="100%" stop-color="#FDA4AF" stop-opacity="0.08"/></linearGradient>
      </defs>
      <path d="M45 82 C15 62 7 40 12 24 C17 10 33 10 45 23 C57 10 73 10 78 24 C83 40 75 62 45 82 Z" fill="url(#m3g_r1)" stroke="#FFE4E6" stroke-width="2.4"/>
      <polygon points="45,28 64,22 72,38 45,70 18,38 26,22" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.34)" stroke-width="1.2"/>
      <polygon points="45,32 58,28 62,40 45,60 28,40 32,28" fill="url(#m3g_r2)"/>
      <polygon points="18,38 45,70 45,82 12,42" fill="rgba(136,19,55,0.42)"/>
      <polygon points="72,38 45,70 45,82 78,42" fill="rgba(76,5,25,0.38)"/>
      <path d="M27 19 L29 25 L35 27 L29 29 L27 35 L25 29 L19 27 L25 25 Z" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="60" cy="24" r="2.6" fill="#FFFFFF" opacity="0.75"/></svg>`
    },
    {
      name: "Kim Cương Xanh",
      color: "#38BDF8",
      glow: "#BAE6FD",
      svg: `<svg viewBox="0 0 90 90" class="m3-gem-svg"><defs>
        <linearGradient id="m3g_b1" x1="15%" y1="5%" x2="88%" y2="95%"><stop offset="0%" stop-color="#F0F9FF"/><stop offset="28%" stop-color="#38BDF8"/><stop offset="68%" stop-color="#0284C7"/><stop offset="100%" stop-color="#1E3A8A"/></linearGradient>
        <linearGradient id="m3g_b2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.78"/><stop offset="100%" stop-color="#7DD3FC" stop-opacity="0.1"/></linearGradient>
      </defs>
      <polygon points="24,12 66,12 82,34 45,82 8,34" fill="url(#m3g_b1)" stroke="#E0F2FE" stroke-width="2.4"/>
      <polygon points="24,12 66,12 58,34 32,34" fill="url(#m3g_b2)"/>
      <polygon points="24,12 32,34 8,34" fill="rgba(255,255,255,0.34)"/>
      <polygon points="66,12 82,34 58,34" fill="rgba(186,230,253,0.28)"/>
      <polygon points="32,34 58,34 45,82" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.4)" stroke-width="1"/>
      <polygon points="8,34 32,34 45,82" fill="rgba(30,58,138,0.34)"/>
      <polygon points="58,34 82,34 45,82" fill="rgba(15,23,42,0.3)"/>
      <path d="M32 16 L34 21 L39 23 L34 25 L32 30 L30 25 L25 23 L30 21 Z" fill="#FFFFFF" opacity="0.96"/>
      <circle cx="56" cy="22" r="2.5" fill="#FFFFFF" opacity="0.8"/></svg>`
    },
    {
      name: "Ngọc Lục Bảo",
      color: "#10B981",
      glow: "#A7F3D0",
      svg: `<svg viewBox="0 0 90 90" class="m3-gem-svg"><defs>
        <linearGradient id="m3g_e1" x1="12%" y1="8%" x2="88%" y2="92%"><stop offset="0%" stop-color="#ECFDF5"/><stop offset="28%" stop-color="#34D399"/><stop offset="68%" stop-color="#059669"/><stop offset="100%" stop-color="#064E3B"/></linearGradient>
        <linearGradient id="m3g_e2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.68"/><stop offset="100%" stop-color="#6EE7B7" stop-opacity="0.1"/></linearGradient>
      </defs>
      <polygon points="27,10 63,10 80,27 80,63 63,80 27,80 10,63 10,27" fill="url(#m3g_e1)" stroke="#D1FAE5" stroke-width="2.4"/>
      <polygon points="27,10 63,10 56,22 34,22" fill="rgba(255,255,255,0.45)"/>
      <polygon points="10,27 27,10 34,22 22,34" fill="rgba(255,255,255,0.32)"/>
      <polygon points="80,63 63,80 56,68 68,56" fill="rgba(6,78,59,0.48)"/>
      <polygon points="27,80 63,80 56,68 34,68" fill="rgba(6,78,59,0.42)"/>
      <polygon points="34,22 56,22 68,34 68,56 56,68 34,68 22,56 22,34" fill="url(#m3g_e2)" stroke="rgba(255,255,255,0.45)" stroke-width="1.3"/>
      <polygon points="38,29 52,29 61,38 61,52 52,61 38,61 29,52 29,38" fill="rgba(167,243,208,0.22)"/>
      <path d="M29 19 L31 24 L36 26 L31 28 L29 33 L27 28 L22 26 L27 24 Z" fill="#FFFFFF" opacity="0.96"/></svg>`
    },
    {
      name: "Topaz Vàng",
      color: "#FACC15",
      glow: "#FEF08A",
      svg: `<svg viewBox="0 0 90 90" class="m3-gem-svg"><defs>
        <radialGradient id="m3g_t1" cx="35%" cy="26%" r="72%"><stop offset="0%" stop-color="#FEFCE8"/><stop offset="30%" stop-color="#FDE047"/><stop offset="68%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#92400E"/></radialGradient>
        <linearGradient id="m3g_t2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.78"/><stop offset="100%" stop-color="#FDE047" stop-opacity="0.1"/></linearGradient>
      </defs>
      <polygon points="45,6 79,45 45,84 11,45" fill="url(#m3g_t1)" stroke="#FEF9C3" stroke-width="2.4"/>
      <polygon points="45,6 79,45 62,45 45,22" fill="rgba(255,255,255,0.34)"/>
      <polygon points="45,6 11,45 28,45 45,22" fill="rgba(255,255,255,0.48)"/>
      <polygon points="45,84 79,45 62,45 45,68" fill="rgba(146,64,14,0.42)"/>
      <polygon points="45,84 11,45 28,45 45,68" fill="rgba(180,83,9,0.28)"/>
      <polygon points="45,22 62,45 45,68 28,45" fill="url(#m3g_t2)" stroke="rgba(255,255,255,0.52)" stroke-width="1.3"/>
      <path d="M38 24 L40 30 L46 32 L40 34 L38 40 L36 34 L30 32 L36 30 Z" fill="#FFFFFF" opacity="0.96"/>
      <circle cx="53" cy="36" r="2.4" fill="#FFFFFF" opacity="0.82"/></svg>`
    },
    {
      name: "Thạch Anh Tím",
      color: "#A855F7",
      glow: "#E9D5FF",
      svg: `<svg viewBox="0 0 90 90" class="m3-gem-svg"><defs>
        <linearGradient id="m3g_a1" x1="15%" y1="8%" x2="88%" y2="92%"><stop offset="0%" stop-color="#FAF5FF"/><stop offset="28%" stop-color="#C084FC"/><stop offset="68%" stop-color="#9333EA"/><stop offset="100%" stop-color="#4C1D95"/></linearGradient>
        <linearGradient id="m3g_a2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/><stop offset="100%" stop-color="#D8B4FE" stop-opacity="0.1"/></linearGradient>
      </defs>
      <polygon points="45,8 78,26 78,64 45,82 12,64 12,26" fill="url(#m3g_a1)" stroke="#F3E8FF" stroke-width="2.4"/>
      <polygon points="45,8 78,26 62,34 45,22" fill="rgba(255,255,255,0.34)"/>
      <polygon points="45,8 12,26 28,34 45,22" fill="rgba(255,255,255,0.48)"/>
      <polygon points="78,64 45,82 45,68 62,56" fill="rgba(76,29,149,0.48)"/>
      <polygon points="12,64 45,82 45,68 28,56" fill="rgba(88,28,135,0.32)"/>
      <polygon points="45,22 62,34 62,56 45,68 28,56 28,34" fill="url(#m3g_a2)" stroke="rgba(255,255,255,0.48)" stroke-width="1.3"/>
      <line x1="45" y1="22" x2="45" y2="68" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
      <line x1="28" y1="34" x2="62" y2="56" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
      <path d="M34 22 L36 27 L41 29 L36 31 L34 36 L32 31 L27 29 L32 27 Z" fill="#FFFFFF" opacity="0.96"/></svg>`
    },
    {
      name: "Pha Lê Hồng",
      color: "#EC4899",
      glow: "#FBCFE8",
      svg: `<svg viewBox="0 0 90 90" class="m3-gem-svg"><defs>
        <radialGradient id="m3g_p1" cx="38%" cy="28%" r="70%"><stop offset="0%" stop-color="#FDF2F8"/><stop offset="30%" stop-color="#F472B6"/><stop offset="68%" stop-color="#DB2777"/><stop offset="100%" stop-color="#831843"/></radialGradient>
        <linearGradient id="m3g_p2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.74"/><stop offset="100%" stop-color="#F9A8D4" stop-opacity="0.12"/></linearGradient>
      </defs>
      <polygon points="45,7 57,30 83,33 64,51 69,78 45,65 21,78 26,51 7,33 33,30" fill="url(#m3g_p1)" stroke="#FCE7F3" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="45,24 54,39 45,56 36,39" fill="url(#m3g_p2)"/>
      <polygon points="45,7 57,30 45,44 33,30" fill="rgba(255,255,255,0.34)"/>
      <polygon points="7,33 33,30 45,44 26,51" fill="rgba(255,255,255,0.22)"/>
      <polygon points="64,51 69,78 45,65 45,44" fill="rgba(131,24,67,0.36)"/>
      <path d="M40 24 L42 29 L47 31 L42 33 L40 38 L38 33 L33 31 L38 29 Z" fill="#FFFFFF" opacity="0.96"/>
      <circle cx="54" cy="36" r="2.2" fill="#FFFFFF" opacity="0.78"/></svg>`
    }
  ];

  // Kim Cương Cầu Vồng Huyền Thoại (Match-5!) — Quét sạch toàn bộ 1 màu trên bàn!
  const RAINBOW_PRISM_SVG = `<svg viewBox="0 0 90 90" class="m3-gem-svg m3-prism-svg"><defs>
    <linearGradient id="m3g_rb1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F43F5E"/><stop offset="22%" stop-color="#FACC15"/>
      <stop offset="46%" stop-color="#22C55E"/><stop offset="72%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#A855F7"/>
    </linearGradient>
    <radialGradient id="m3g_rb2" cx="40%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#FEF08A" stop-opacity="0.75"/><stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="45" cy="45" r="36" fill="url(#m3g_rb1)" stroke="#FFFFFF" stroke-width="3"/>
  <polygon points="45,10 55,34 80,45 55,56 45,80 35,56 10,45 35,34" fill="rgba(255,255,255,0.42)" stroke="#FFFFFF" stroke-width="1.5"/>
  <polygon points="45,18 65,45 45,72 25,45" fill="url(#m3g_rb2)"/>
  <circle cx="45" cy="45" r="12" fill="#FFFFFF" opacity="0.94"/>
  <path d="M26 20 L28 25 L33 27 L28 29 L26 34 L24 29 L19 27 L24 25 Z" fill="#FFFFFF"/>
  <path d="M64 56 L66 60 L70 62 L66 64 L64 68 L62 64 L58 62 L62 60 Z" fill="#FEF08A"/></svg>`;

  const M3_SCENES = [
    { id: "palace", label: "👑 Cung Điện Hoàng Gia" },
    { id: "crystal", label: "🌌 Hang Pha Lê Đêm" },
    { id: "candy", label: "🍭 Vương Quốc Kẹo" }
  ];

  function mountMatch3Swap(container, helpers) {
    S.cleanup();
    const A = window.KIDPLUS_ARCADE_AUDIO || null;
    const BGM_LIST = [
      { key: "royal_jewel", name: "👑 Cung Điện" },
      { key: "ocean_tropical", name: "🌊 Đảo Nhiệt Đới" },
      { key: "space_epic", name: "🚀 Ngân Hà" },
      { key: "mario_kingdom", name: "🍄 Vương Quốc" }
    ];
    let bgmOn = true;
    let bgmIdx = 0;

    let lvlIdx = 0;
    let themeId = "gems";
    let sceneId = "palace";
    let grid = [];        // grid[r][c] = { type, power: "" | "bolt" | "bomb" | "prism", popping, fresh, shaking }
    let paletteItems = [];
    let selected = null;  // { r, c }
    let hintPair = [];
    let score = 0;
    let combo = 0;
    let maxCombo = 0;
    let fever = 0;        // 0..100
    let feverUntil = 0;   // performance.now() timestamp
    let hammers = 3;      // 🔨 Búa Pha Lê đập vỡ viên bất kỳ
    let bolts = 2;        // ⚡ Thiên Lôi đánh sét nổ hàng + cột
    let prisms = 1;       // 🌈 Cầu Vồng quét sạch màu nhiều nhất trên bàn
    let hammerArmed = false;
    let locked = false;
    let won = false;
    let cheerMsg = "";
    let timers = [];
    let destroyed = false;
    let lastActionAt = performance.now();

    // 60fps Mega FX Engine: Shards, Soul-Orbs, Flashes, Rings, Lightning/Rainbow Beams, Combo Banners, Glints, Trail & Fireworks
    const fx = {
      particles: [],
      orbs: [],
      flashes: [],
      rings: [],
      beams: [],
      popups: [],
      banners: [],
      ambient: [],
      glints: [],
      trail: [],
      screenFlash: { a: 0, col: "#FFFFFF" },
      raf: 0,
      canvas: null,
      ctx: null,
      w: 0,
      h: 0,
      shakeUntil: 0,
      shakeMag: 0,
      lastFirework: 0
    };

    const cfg = () => M3_LEVELS[Math.max(0, Math.min(lvlIdx, M3_LEVELS.length - 1))];
    const isFever = () => performance.now() < feverUntil;
    const sndOn = () => (helpers.soundOn ? helpers.soundOn() : true);
    const pushTimer = (fn, ms) => { const id = setTimeout(() => { if (!destroyed) fn(); }, ms); timers.push(id); return id; };
    const clearAllTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function startStudioBgm() {
      S.stopGameBgm();
      if (A) A.start(BGM_LIST[bgmIdx].key, helpers, () => bgmOn && !destroyed);
    }

    function unlockAudioNow() {
      if (A && A.unlock) A.unlock();
      if (bgmOn && A && !destroyed && (!A.getTheme || !A.getTheme())) startStudioBgm();
    }

    function playJewelSfx(kind, arg) {
      const on = sndOn();
      if (!on) return;
      if (A) {
        if (A.unlock) A.unlock();
        if (kind === "select" && A.sfxJewelSelect) { A.sfxJewelSelect(true); return; }
        if (kind === "swap" && A.sfxJewelSwap) { A.sfxJewelSwap(true); return; }
        if (kind === "bad" && A.sfxJewelBad) { A.sfxJewelBad(true); return; }
        if (kind === "match" && A.sfxJewelMatch) { A.sfxJewelMatch(true, arg || 1); return; }
        if (kind === "bolt" && A.sfxJewelBolt) { A.sfxJewelBolt(true); return; }
        if (kind === "bomb" && A.sfxJewelBomb) { A.sfxJewelBomb(true); return; }
        if (kind === "prism" && A.sfxJewelPrism) { A.sfxJewelPrism(true); return; }
        if (kind === "hammer" && A.sfxJewelHammer) { A.sfxJewelHammer(true); return; }
        if (kind === "fever" && A.sfxJewelFever) { A.sfxJewelFever(true); return; }
        if (kind === "drop" && A.sfxJewelDrop) { A.sfxJewelDrop(true); return; }
        if (kind === "win" && A.sfxFanfare) { A.sfxFanfare(true); return; }
      }
      if (kind === "bad") helpers.playUrl(S.SFX("answer_wrong"), true);
      else if (kind === "win" || kind === "fever") helpers.playUrl(S.SFX("hooray"), true);
      else if (kind === "bomb" || kind === "bolt" || kind === "prism") helpers.playUrl(S.SFX("boom"), true);
      else helpers.playUrl(S.SFX("star1"), true);
    }

    function gemColor(type) {
      if (type < 0) return "#FDE047";
      const g = ROYAL_GEMS[type % ROYAL_GEMS.length];
      return g ? g.color : TILE_COLORS[type % TILE_COLORS.length];
    }

    function cellCenter(r, c) {
      const sz = cfg().size;
      const pad = 12;
      const bw = Math.max(120, fx.w - pad * 2);
      const bh = Math.max(120, fx.h - pad * 2);
      return {
        x: pad + ((c + 0.5) / sz) * bw,
        y: pad + ((r + 0.5) / sz) * bh
      };
    }

    function triggerShake(mag, durMs) {
      fx.shakeMag = Math.max(fx.shakeMag, mag || 6);
      fx.shakeUntil = Math.max(fx.shakeUntil, performance.now() + (durMs || 260));
    }

    function triggerScreenFlash(color, alpha) {
      fx.screenFlash.col = color || "#FFFFFF";
      fx.screenFlash.a = Math.max(fx.screenFlash.a, alpha || 0.36);
    }

    function spawnFlash(r, c, color, maxR) {
      const pt = cellCenter(r, c);
      fx.flashes.push({ x: pt.x, y: pt.y, r: maxR || 44, col: color || "#FFFFFF", life: 1 });
    }

    function spawnSoulOrb(r, c, color) {
      const pt = cellCenter(r, c);
      const tx = fx.w * (0.28 + Math.random() * 0.44);
      const ty = -8;
      fx.orbs.push({
        sx: pt.x, sy: pt.y,
        cx: pt.x + (Math.random() - 0.5) * 140,
        cy: Math.max(20, pt.y - 70),
        tx, ty,
        t: 0,
        spd: 0.032 + Math.random() * 0.018,
        col: color || "#FDE047",
        hist: []
      });
    }

    function spawnBanner(text, sub, col1, col2) {
      fx.banners.length = 0;
      fx.banners.push({
        text,
        sub: sub || "",
        col1: col1 || "#FEF08A",
        col2: col2 || "#F97316",
        life: 1
      });
    }

    function spawnCrystalBurst(r, c, color, count) {
      const pt = cellCenter(r, c);
      spawnFlash(r, c, color, 46);
      const n = count || 18;
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.5;
        const spd = 2.4 + Math.random() * 6.2;
        const kindRoll = i % 4;
        fx.particles.push({
          x: pt.x + (Math.random() - 0.5) * 14,
          y: pt.y + (Math.random() - 0.5) * 14,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2.1,
          sz: 4.5 + Math.random() * 7.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.38,
          col: kindRoll === 0 ? "#FFFFFF" : (kindRoll === 1 ? "#FEF08A" : color),
          shape: kindRoll === 0 ? "star" : (kindRoll === 2 ? "diamond" : "shard"),
          life: 1,
          decay: 0.019 + Math.random() * 0.018
        });
      }
    }

    function spawnFirework(x, y) {
      const cols = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      const c1 = cols[Math.floor(Math.random() * cols.length)];
      const c2 = cols[Math.floor(Math.random() * cols.length)];
      fx.rings.push({ x, y, r: 6, maxR: 75, col: c1, width: 4, life: 1 });
      for (let i = 0; i < 24; i++) {
        const ang = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.2;
        const spd = 2 + Math.random() * 4.5;
        fx.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          sz: 3.5 + Math.random() * 4.5,
          rot: 0, vrot: 0.25,
          col: i % 3 === 0 ? "#FFFFFF" : (i % 2 === 0 ? c1 : c2),
          shape: i % 2 === 0 ? "star" : "diamond",
          life: 1,
          decay: 0.018 + Math.random() * 0.012
        });
      }
    }

    function spawnRing(r, c, color, maxR, width) {
      const pt = cellCenter(r, c);
      fx.rings.push({
        x: pt.x, y: pt.y,
        r: 8, maxR: maxR || 95,
        col: color || "#FEF08A",
        width: width || 5,
        life: 1
      });
    }

    function spawnBeam(x1, y1, x2, y2, color, rainbow) {
      fx.beams.push({ x1, y1, x2, y2, col: color || "#38BDF8", rainbow: !!rainbow, life: 1 });
    }

    function spawnPopup(r, c, text, color, scale) {
      const pt = cellCenter(r, c);
      fx.popups.push({
        x: Math.max(70, Math.min(fx.w - 70, pt.x)),
        y: Math.max(36, pt.y),
        text,
        col: color || "#FEF08A",
        scale: scale || 1,
        life: 1
      });
    }

    function drawFourPointStar(ctx, x, y, sz) {
      ctx.beginPath();
      ctx.moveTo(x, y - sz);
      ctx.quadraticCurveTo(x + sz * 0.16, y - sz * 0.16, x + sz, y);
      ctx.quadraticCurveTo(x + sz * 0.16, y + sz * 0.16, x, y + sz);
      ctx.quadraticCurveTo(x - sz * 0.16, y + sz * 0.16, x - sz, y);
      ctx.quadraticCurveTo(x - sz * 0.16, y - sz * 0.16, x, y - sz);
      ctx.closePath();
      ctx.fill();
    }

    function syncFxCanvas() {
      const wrap = container.querySelector(".m3-board-wrap");
      const cv = container.querySelector("#m3-fx-canvas");
      if (!wrap || !cv) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.round(rect.width);
      const nh = Math.round(rect.height);
      if (fx.canvas !== cv || fx.w !== nw || fx.h !== nh) {
        fx.canvas = cv;
        fx.ctx = cv.getContext("2d");
        fx.w = nw;
        fx.h = nh;
        cv.width = Math.round(nw * dpr);
        cv.height = Math.round(nh * dpr);
        fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    function fxLoop() {
      if (destroyed) return;
      fx.raf = requestAnimationFrame(fxLoop);
      syncFxCanvas();
      const ctx = fx.ctx;
      if (!ctx || fx.w < 10) return;
      const now = performance.now();

      // Auto-hint sau 6 giây chưa đi nước nào để bé luôn dễ thấy nước ghép!
      if (!locked && !won && !hintPair.length && now - lastActionAt > 6200) {
        const mv = findValidMove();
        if (mv) {
          hintPair = mv;
          lastActionAt = now;
          updateBoardAndHud();
        }
      }

      // Pháo hoa ăn mừng liên tục khi thắng màn!
      if (won && now - fx.lastFirework > 520) {
        fx.lastFirework = now;
        spawnFirework(fx.w * (0.18 + Math.random() * 0.64), fx.h * (0.16 + Math.random() * 0.56));
      }

      // Fever timer live HUD sync
      const stage = container.querySelector(".fg-stage-card.is-match3");
      const feverActive = now < feverUntil;
      if (stage) {
        stage.classList.toggle("is-fever-mode", feverActive);
        if (now < fx.shakeUntil) {
          const sx = (Math.random() - 0.5) * fx.shakeMag;
          const sy = (Math.random() - 0.5) * fx.shakeMag;
          const bw = container.querySelector(".m3-board-wrap");
          if (bw) bw.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
        } else {
          fx.shakeMag = 0;
          const bw = container.querySelector(".m3-board-wrap");
          if (bw && bw.style.transform) bw.style.transform = "";
        }
      }
      if (feverActive) {
        const rem = Math.max(0, (feverUntil - now) / 10000);
        const fFill = container.querySelector("#m3-fever-fill");
        const fLbl = container.querySelector("#m3-fever-lbl");
        if (fFill) fFill.style.width = Math.round(rem * 100) + "%";
        if (fLbl) fLbl.textContent = `🔥 SIÊU BÃO x2! (${Math.ceil((feverUntil - now) / 1000)}s)`;
      } else if (feverUntil > 0) {
        feverUntil = 0;
        fever = 0;
        updateHud();
      }

      ctx.clearRect(0, 0, fx.w, fx.h);

      // 1. Subtle screen flash on mega blasts
      if (fx.screenFlash.a > 0.01) {
        ctx.save();
        ctx.globalAlpha = fx.screenFlash.a;
        ctx.fillStyle = fx.screenFlash.col;
        ctx.fillRect(0, 0, fx.w, fx.h);
        ctx.restore();
        fx.screenFlash.a *= 0.86;
      }

      // 2. Fever Mode fiery golden border aura & sparks
      if (feverActive) {
        const pulse = 0.55 + 0.35 * Math.sin(now * 0.012);
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
        ctx.shadowColor = "#F97316";
        ctx.shadowBlur = 22;
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, fx.w - 8, fx.h - 8);
        ctx.restore();
        if (Math.random() < 0.45) {
          const side = Math.floor(Math.random() * 4);
          const bx = side === 0 ? Math.random() * fx.w : (side === 1 ? fx.w - 6 : (side === 2 ? Math.random() * fx.w : 6));
          const by = side === 0 ? 6 : (side === 1 ? Math.random() * fx.h : (side === 2 ? fx.h - 6 : Math.random() * fx.h));
          fx.ambient.push({ x: bx, y: by, vy: -(0.9 + Math.random() * 1.4), sz: 2.5 + Math.random() * 3.2, col: Math.random() < 0.5 ? "#FEF08A" : "#FB923C", a: 0.95 });
        }
      }

      // 3. Ambient royal stardust
      if (fx.ambient.length < (feverActive ? 34 : 16) && Math.random() < (feverActive ? 0.45 : 0.18)) {
        fx.ambient.push({
          x: Math.random() * fx.w,
          y: fx.h + 6,
          vy: -(0.4 + Math.random() * 0.95),
          sz: 1.8 + Math.random() * 3.2,
          col: feverActive ? "#FDE047" : (Math.random() < 0.4 ? "#BAE6FD" : "#FFFFFF"),
          a: 0.85
        });
      }
      for (let i = fx.ambient.length - 1; i >= 0; i--) {
        const sp = fx.ambient[i];
        sp.y += sp.vy;
        sp.a -= 0.005;
        if (sp.a <= 0 || sp.y < -10) { fx.ambient.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = sp.a * 0.72;
        ctx.fillStyle = sp.col;
        ctx.shadowColor = sp.col;
        ctx.shadowBlur = 6;
        drawFourPointStar(ctx, sp.x, sp.y, sp.sz * 1.5);
        ctx.restore();
      }

      // 4. Twinkling diamond specular glints directly on random live jewels!
      if (!won && fx.glints.length < 4 && Math.random() < 0.08) {
        const sz = cfg().size;
        const rr = Math.floor(Math.random() * sz);
        const cc = Math.floor(Math.random() * sz);
        const pt = cellCenter(rr, cc);
        fx.glints.push({
          x: pt.x + (Math.random() - 0.5) * 18,
          y: pt.y - 6 + (Math.random() - 0.5) * 12,
          t: 0,
          maxSz: 8 + Math.random() * 7,
          col: Math.random() < 0.35 ? "#FEF08A" : "#FFFFFF"
        });
      }
      for (let i = fx.glints.length - 1; i >= 0; i--) {
        const gl = fx.glints[i];
        gl.t += 0.045;
        if (gl.t >= 1) { fx.glints.splice(i, 1); continue; }
        const s = Math.sin(gl.t * Math.PI);
        ctx.save();
        ctx.globalAlpha = s * 0.95;
        ctx.fillStyle = gl.col;
        ctx.shadowColor = gl.col;
        ctx.shadowBlur = 10;
        ctx.translate(gl.x, gl.y);
        ctx.rotate(gl.t * 0.9);
        drawFourPointStar(ctx, 0, 0, gl.maxSz * s);
        ctx.restore();
      }

      // 5. Interactive pointer/swipe stardust comet trail
      for (let i = fx.trail.length - 1; i >= 0; i--) {
        const tr = fx.trail[i];
        tr.life -= 0.055;
        tr.y -= 0.4;
        if (tr.life <= 0) { fx.trail.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = tr.life * 0.9;
        ctx.fillStyle = tr.col;
        ctx.shadowColor = tr.col;
        ctx.shadowBlur = 8;
        drawFourPointStar(ctx, tr.x, tr.y, tr.sz * tr.life);
        ctx.restore();
      }

      // 6. Core energy burst flashes
      for (let i = fx.flashes.length - 1; i >= 0; i--) {
        const fl = fx.flashes[i];
        fl.life -= 0.08;
        if (fl.life <= 0) { fx.flashes.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = fl.life * 0.85;
        const rad = fl.r * (1.35 - fl.life * 0.45);
        const g = ctx.createRadialGradient(fl.x, fl.y, 2, fl.x, fl.y, rad);
        g.addColorStop(0, "#FFFFFF");
        g.addColorStop(0.42, fl.col);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 7. Beams (⚡ Forked Lightning & 🌈 Rainbow Hyperbeams)
      for (let i = fx.beams.length - 1; i >= 0; i--) {
        const b = fx.beams[i];
        b.life -= 0.048;
        if (b.life <= 0) { fx.beams.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, b.life * 1.45);
        let strokeStyle = b.col;
        if (b.rainbow) {
          const grad = ctx.createLinearGradient(b.x1, b.y1, b.x2, b.y2);
          grad.addColorStop(0, "#F43F5E");
          grad.addColorStop(0.22, "#FACC15");
          grad.addColorStop(0.46, "#22C55E");
          grad.addColorStop(0.72, "#38BDF8");
          grad.addColorStop(1, "#A855F7");
          strokeStyle = grad;
        }
        ctx.lineCap = "round";
        ctx.shadowColor = b.rainbow ? "#FEF08A" : b.col;
        ctx.shadowBlur = 22;
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 13 * b.life;
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        const segs = 7;
        for (let s = 1; s < segs; s++) {
          const t = s / segs;
          const jx = (Math.random() - 0.5) * 18 * b.life;
          const jy = (Math.random() - 0.5) * 18 * b.life;
          ctx.lineTo(b.x1 + (b.x2 - b.x1) * t + jx, b.y1 + (b.y2 - b.y1) * t + jy);
        }
        ctx.lineTo(b.x2, b.y2);
        ctx.stroke();

        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 4.2 * b.life;
        ctx.stroke();

        // Endpoint nova flare
        ctx.fillStyle = "#FFFFFF";
        drawFourPointStar(ctx, b.x2, b.y2, 16 * b.life);
        ctx.restore();
      }

      // 8. Shockwave rings
      for (let i = fx.rings.length - 1; i >= 0; i--) {
        const rg = fx.rings[i];
        rg.life -= 0.04;
        rg.r += (rg.maxR - rg.r) * 0.22;
        if (rg.life <= 0) { fx.rings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = rg.life;
        ctx.strokeStyle = rg.col;
        ctx.shadowColor = rg.col;
        ctx.shadowBlur = 16;
        ctx.lineWidth = Math.max(1.5, rg.width * rg.life);
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 9. Soul-Flight Energy Orbs flying up to Score/Fever bar
      for (let i = fx.orbs.length - 1; i >= 0; i--) {
        const ob = fx.orbs[i];
        ob.t += ob.spd;
        if (ob.t >= 1) { fx.orbs.splice(i, 1); continue; }
        const u = 1 - ob.t;
        const x = u * u * ob.sx + 2 * u * ob.t * ob.cx + ob.t * ob.t * ob.tx;
        const y = u * u * ob.sy + 2 * u * ob.t * ob.cy + ob.t * ob.t * ob.ty;
        ob.hist.push({ x, y });
        if (ob.hist.length > 7) ob.hist.shift();
        ctx.save();
        for (let k = 0; k < ob.hist.length; k++) {
          const hp = ob.hist[k];
          ctx.globalAlpha = (k / ob.hist.length) * 0.65;
          ctx.fillStyle = ob.col;
          ctx.beginPath();
          ctx.arc(hp.x, hp.y, 2 + k * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#FFFFFF";
        ctx.shadowColor = ob.col;
        ctx.shadowBlur = 14;
        drawFourPointStar(ctx, x, y, 8.5);
        ctx.restore();
      }

      // 10. Crystal shatter shards & stars
      for (let i = fx.particles.length - 1; i >= 0; i--) {
        const p = fx.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.17;
        p.vx *= 0.98;
        p.rot += p.vrot;
        p.life -= p.decay;
        if (p.life <= 0) { fx.particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.shadowColor = p.col;
        ctx.shadowBlur = 8;
        if (p.shape === "star") {
          drawFourPointStar(ctx, 0, 0, p.sz * 1.15);
        } else {
          ctx.beginPath();
          if (p.shape === "diamond") {
            ctx.moveTo(0, -p.sz);
            ctx.lineTo(p.sz * 0.65, 0);
            ctx.lineTo(0, p.sz);
            ctx.lineTo(-p.sz * 0.65, 0);
          } else {
            ctx.moveTo(0, -p.sz);
            ctx.lineTo(p.sz * 0.85, p.sz * 0.7);
            ctx.lineTo(-p.sz * 0.75, p.sz * 0.4);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 11. Floating score & combo popups
      for (let i = fx.popups.length - 1; i >= 0; i--) {
        const pp = fx.popups[i];
        pp.y -= 1.1;
        pp.life -= 0.017;
        if (pp.life <= 0) { fx.popups.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, pp.life * 1.65);
        const fs = Math.round(21 * pp.scale * (1 + (1 - pp.life) * 0.16));
        ctx.font = `900 ${fs}px system-ui, -apple-system, "Segoe UI", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 5;
        ctx.strokeStyle = "rgba(15, 23, 42, 0.9)";
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.col;
        ctx.fillText(pp.text, pp.x, pp.y);
        ctx.restore();
      }

      // 12. Epic Center Arcade Callout Banners (TUYỆT ĐỈNH! / SIÊU PHÀM! / HUYỀN THOẠI!)
      for (let i = fx.banners.length - 1; i >= 0; i--) {
        const bn = fx.banners[i];
        bn.life -= 0.016;
        if (bn.life <= 0) { fx.banners.splice(i, 1); continue; }
        const ease = bn.life > 0.82 ? (1 - (bn.life - 0.82) / 0.18) * 1.15 : Math.min(1, bn.life * 2.2);
        const sc = 0.7 + Math.min(0.45, ease * 0.42);
        const cx = fx.w / 2;
        const cy = fx.h * 0.44 - (1 - bn.life) * 28;
        ctx.save();
        ctx.globalAlpha = Math.min(1, bn.life * 2.2);
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);
        const fs = Math.min(26, Math.max(17, Math.round(fx.w * 0.068)));
        const maxW = Math.max(160, (fx.w - 30) / sc);
        ctx.font = `900 ${fs}px system-ui, -apple-system, "Segoe UI", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const grad = ctx.createLinearGradient(0, -fs / 2, 0, fs / 2);
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.45, bn.col1);
        grad.addColorStop(1, bn.col2);
        ctx.shadowColor = bn.col2;
        ctx.shadowBlur = 20;
        ctx.lineWidth = 6;
        ctx.strokeStyle = "rgba(15, 23, 42, 0.92)";
        ctx.strokeText(bn.text, 0, 0, maxW);
        ctx.fillStyle = grad;
        ctx.fillText(bn.text, 0, 0, maxW);
        if (bn.sub) {
          ctx.font = `900 ${Math.round(fs * 0.52)}px system-ui, -apple-system, "Segoe UI", sans-serif`;
          ctx.lineWidth = 4;
          ctx.strokeText(bn.sub, 0, fs * 0.85, maxW);
          ctx.fillStyle = "#FEF9C3";
          ctx.fillText(bn.sub, 0, fs * 0.85, maxW);
        }
        ctx.restore();
      }
    }

    function pickPalette() {
      if (themeId === "gems") {
        paletteItems = ROYAL_GEMS.map((g, i) => ({ id: "gem_" + i, vi: g.name, en: g.name, gemSvg: g.svg, col: g.color }));
        return;
      }
      const pool = S.shuffle(getThemedPool(themeId));
      paletteItems = pool.slice(0, 6);
    }

    function createCell(type, power) {
      return { type, power: power || "", popping: false, fresh: false, shaking: false };
    }

    function findMatchGroups(b, sz) {
      const matched = new Set();
      const specials = []; // { r, c, type, power }
      const hMatched = new Set();
      const vMatched = new Set();
      // Ngang
      for (let r = 0; r < sz; r++) {
        let c = 0;
        while (c < sz) {
          const cell = b[r][c];
          if (!cell || cell.power === "prism") { c++; continue; }
          let end = c + 1;
          while (end < sz && b[r][end] && b[r][end].power !== "prism" && b[r][end].type === cell.type) end++;
          const len = end - c;
          if (len >= 3) {
            for (let k = c; k < end; k++) { matched.add(`${r},${k}`); hMatched.add(`${r},${k}`); }
            if (len === 4) specials.push({ r, c: c + 1, type: cell.type, power: "bolt" });
            else if (len >= 5) specials.push({ r, c: c + 2, type: cell.type, power: "prism" });
          }
          c = end;
        }
      }
      // Dọc
      for (let c = 0; c < sz; c++) {
        let r = 0;
        while (r < sz) {
          const cell = b[r][c];
          if (!cell || cell.power === "prism") { r++; continue; }
          let end = r + 1;
          while (end < sz && b[end][c] && b[end][c].power !== "prism" && b[end][c].type === cell.type) end++;
          const len = end - r;
          if (len >= 3) {
            for (let k = r; k < end; k++) { matched.add(`${k},${c}`); vMatched.add(`${k},${c}`); }
            if (len === 4) specials.push({ r: r + 1, c, type: cell.type, power: "bolt" });
            else if (len >= 5) specials.push({ r: r + 2, c, type: cell.type, power: "prism" });
          }
          r = end;
        }
      }
      // Giao điểm hình chữ L / T -> Bom Pha Lê 3x3!
      hMatched.forEach((k) => {
        if (vMatched.has(k)) {
          const [r, c] = k.split(",").map(Number);
          if (b[r][c] && !specials.some((sp) => sp.r === r && sp.c === c)) {
            specials.push({ r, c, type: b[r][c].type, power: "bomb" });
          }
        }
      });
      return { matched, specials };
    }

    function findValidMove() {
      const sz = cfg().size;
      const dirs = [[0, 1], [1, 0]];
      // Nếu có Kim Cương Cầu Vồng -> luôn đổi được với ô cạnh nó!
      for (let r = 0; r < sz; r++) {
        for (let c = 0; c < sz; c++) {
          if (grid[r][c] && grid[r][c].power === "prism") {
            if (c + 1 < sz) return [[r, c], [r, c + 1]];
            if (r + 1 < sz) return [[r, c], [r + 1, c]];
            if (c > 0) return [[r, c], [r, c - 1]];
          }
        }
      }
      for (let r = 0; r < sz; r++) {
        for (let c = 0; c < sz; c++) {
          for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= sz || nc >= sz) continue;
            const tmp = grid[r][c]; grid[r][c] = grid[nr][nc]; grid[nr][nc] = tmp;
            const res = findMatchGroups(grid, sz).matched.size > 0;
            grid[nr][nc] = grid[r][c]; grid[r][c] = tmp;
            if (res) return [[r, c], [nr, nc]];
          }
        }
      }
      return null;
    }

    function chargeFever(amount) {
      if (isFever()) return;
      fever = Math.min(100, fever + amount);
      if (fever >= 100) {
        feverUntil = performance.now() + 10000;
        triggerShake(8, 380);
        triggerScreenFlash("#FEF08A", 0.45);
        const mid = Math.floor(cfg().size / 2);
        spawnRing(mid, mid, "#FACC15", fx.w * 0.72, 9);
        spawnRing(mid, mid, "#F97316", fx.w * 0.48, 6);
        spawnBanner("🔥 SIÊU BÃO x2!", "NHÂN ĐÔI MỌI ĐIỂM SỐ!", "#FEF08A", "#F97316");
        playJewelSfx("fever");
      }
    }

    function applyGravityAndContinue(expanded, specials) {
      const sz = cfg().size;
      expanded.forEach((k) => {
        const [r, c] = k.split(",").map(Number);
        grid[r][c] = null;
      });
      (specials || []).forEach((sp) => {
        grid[sp.r][sp.c] = createCell(sp.type, sp.power);
        spawnRing(sp.r, sp.c, sp.power === "prism" ? "#FDE047" : (sp.power === "bomb" ? "#F97316" : "#38BDF8"), 74, 6);
        spawnFlash(sp.r, sp.c, "#FFFFFF", 56);
      });
      const typeCnt = cfg().types;
      for (let c = 0; c < sz; c++) {
        let writeR = sz - 1;
        for (let r = sz - 1; r >= 0; r--) {
          if (grid[r][c]) {
            grid[writeR][c] = grid[r][c];
            if (writeR !== r) {
              grid[writeR][c].fresh = true;
              grid[r][c] = null;
            }
            writeR -= 1;
          }
        }
        for (let r = writeR; r >= 0; r--) {
          const nc = createCell(Math.floor(Math.random() * typeCnt));
          nc.fresh = true;
          grid[r][c] = nc;
        }
      }
      playJewelSfx("drop");

      if (!won && score >= cfg().target) {
        won = true;
        locked = false;
        hammerArmed = false;
        S.markLevelDone(helpers.activeId, "kids34_match3_swap", cfg().level);
        helpers.onPackProgress("kids34_match3_swap", S.doneLevelCount(helpers.activeId, "kids34_match3_swap"), M3_LEVELS.length);
        playJewelSfx("win");
        helpers.playUrl(S.SFX("hooray"), true);
        S.speakGuideNow(helpers, helpers.t(`Hoan hô! Hoàn thành xuất sắc cấp ${cfg().level} rồi!`, `Awesome! Level ${cfg().level} cleared!`), "");
        const mid = Math.floor(sz / 2);
        triggerScreenFlash("#FEF08A", 0.42);
        spawnRing(mid, mid, "#FDE047", fx.w * 0.78, 10);
        spawnBanner("👑 CHIẾN THẮNG!", `CẤP ${cfg().level} HOÀN HẢO!`, "#FEF08A", "#EC4899");
        for (let k = 0; k < 5; k++) spawnFirework(fx.w * (0.18 + k * 0.16), fx.h * (0.22 + (k % 2) * 0.35));
        updateBoardAndHud();
        return;
      }
      updateBoardAndHud();
      pushTimer(resolveCascades, 250);
    }

    function expandPowers(initialSet) {
      const sz = cfg().size;
      const expanded = new Set(initialSet);
      const processed = new Set();
      const queue = Array.from(initialSet);
      let hitPower = "";

      while (queue.length) {
        const k = queue.shift();
        if (processed.has(k)) continue;
        processed.add(k);
        const [r, c] = k.split(",").map(Number);
        const cell = grid[r][c];
        if (!cell) continue;
        if (cell.power === "bolt") {
          hitPower = hitPower || "bolt";
          const pL = cellCenter(r, 0), pR = cellCenter(r, sz - 1);
          const pT = cellCenter(0, c), pB = cellCenter(sz - 1, c);
          spawnBeam(pL.x - 16, pL.y, pR.x + 16, pR.y, "#38BDF8", false);
          spawnBeam(pT.x, pT.y - 16, pB.x, pB.y + 16, "#38BDF8", false);
          spawnRing(r, c, "#38BDF8", 110, 6);
          for (let i = 0; i < sz; i++) {
            const k1 = `${r},${i}`, k2 = `${i},${c}`;
            if (!expanded.has(k1)) { expanded.add(k1); queue.push(k1); }
            if (!expanded.has(k2)) { expanded.add(k2); queue.push(k2); }
          }
        } else if (cell.power === "bomb") {
          hitPower = "bomb";
          spawnRing(r, c, "#F97316", 130, 8);
          spawnRing(r, c, "#FEF08A", 86, 5);
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < sz && nc >= 0 && nc < sz) {
              const nk = `${nr},${nc}`;
              if (!expanded.has(nk)) { expanded.add(nk); queue.push(nk); }
            }
          }
        } else if (cell.power === "prism") {
          hitPower = "prism";
          const targetType = cell.type;
          const src = cellCenter(r, c);
          spawnRing(r, c, "#FEF08A", 145, 8);
          for (let rr = 0; rr < sz; rr++) for (let cc = 0; cc < sz; cc++) {
            if (grid[rr][cc] && grid[rr][cc].type === targetType) {
              const dst = cellCenter(rr, cc);
              spawnBeam(src.x, src.y, dst.x, dst.y, "#FDE047", true);
              const nk = `${rr},${cc}`;
              if (!expanded.has(nk)) { expanded.add(nk); queue.push(nk); }
            }
          }
        }
      }
      return { expanded, hitPower };
    }

    function detonateSet(initialSet, specials, customBanner, forcedPower) {
      const { expanded, hitPower: autoPower } = expandPowers(initialSet);
      const hitPower = forcedPower || autoPower;
      combo += 1;
      if (combo > maxCombo) maxCombo = combo;
      const feverMult = isFever() ? 2 : 1;
      const comboMult = combo >= 4 ? 4 : (combo === 3 ? 3 : (combo === 2 ? 2 : 1));
      const pts = expanded.size * comboMult * feverMult;
      score += pts;
      chargeFever(expanded.size * 3.8 + (combo >= 2 ? 14 : 0));

      let sumR = 0, sumC = 0;
      let orbIdx = 0;
      expanded.forEach((k) => {
        const [r, c] = k.split(",").map(Number);
        sumR += r; sumC += c;
        const cell = grid[r][c];
        if (cell) {
          cell.popping = true;
          const col = gemColor(cell.type);
          spawnCrystalBurst(r, c, col, hitPower ? 20 : (feverMult > 1 ? 18 : 14));
          if (orbIdx < 8) spawnSoulOrb(r, c, col);
          orbIdx += 1;
        }
      });
      const avgR = sumR / Math.max(1, expanded.size);
      const avgC = sumC / Math.max(1, expanded.size);
      if (hitPower === "prism") {
        triggerShake(11, 420);
        triggerScreenFlash("#FEF08A", 0.44);
        spawnPopup(avgR, avgC, `🌈 QUÉT SẠCH! +${pts}`, "#FEF08A", 1.32);
        spawnBanner("🌈 CẦU VỒNG QUÉT SẠCH!", `+${pts} ĐIỂM SIÊU CẤP`, "#FEF08A", "#EC4899");
        playJewelSfx("prism");
      } else if (hitPower === "bomb") {
        triggerShake(10, 350);
        triggerScreenFlash("#FB923C", 0.36);
        spawnPopup(avgR, avgC, `💣 BOM PHA LÊ! +${pts}`, "#FDBA74", 1.24);
        spawnBanner("💣 SIÊU BOM PHA LÊ!", `+${pts} ĐIỂM`, "#FEF08A", "#EF4444");
        playJewelSfx("bomb");
      } else if (hitPower === "bolt") {
        triggerShake(8, 280);
        triggerScreenFlash("#7DD3FC", 0.34);
        spawnPopup(avgR, avgC, `⚡ SIÊU TIA SÉT! +${pts}`, "#7DD3FC", 1.22);
        spawnBanner("⚡ THIÊN LÔI GIÁNG THẾ!", `+${pts} ĐIỂM`, "#E0F2FE", "#0284C7");
        playJewelSfx("bolt");
      } else if (hitPower === "hammer") {
        triggerShake(8, 260);
        triggerScreenFlash("#FEF08A", 0.28);
        spawnPopup(avgR, avgC, `🔨 ĐẬP TAN! +${pts}`, "#FDE047", 1.18);
        playJewelSfx("hammer");
      } else if (combo >= 2) {
        triggerShake(5 + combo * 1.4, 230);
        triggerScreenFlash("#FEF08A", 0.18);
        spawnPopup(avgR, avgC, `🔥 COMBO x${combo}! +${pts}`, "#FDE047", 1.2);
        const callouts = [
          ["🔥 TUYỆT ĐỈNH!", "#FEF08A", "#F97316"],
          ["⚡ SIÊU PHÀM!", "#BAE6FD", "#3B82F6"],
          ["💥 HUYỀN THOẠI!", "#FBCFE8", "#EC4899"],
          ["👑 THẦN KIM CƯƠNG!", "#FEF08A", "#A855F7"]
        ];
        const pick = callouts[Math.min(callouts.length - 1, combo - 2)];
        spawnBanner(pick[0], `COMBO x${combo} · +${pts}`, pick[1], pick[2]);
        playJewelSfx("match", combo);
      } else {
        spawnPopup(avgR, avgC, `+${pts}${feverMult > 1 ? " x2!" : ""}`, feverMult > 1 ? "#FDE047" : "#FFFFFF", 1.05);
        playJewelSfx("match", 1);
      }

      cheerMsg = customBanner || (hitPower === "prism"
        ? helpers.t(`🌈 KIM CƯƠNG CẦU VỒNG QUÉT SẠCH! +${pts}`, `🌈 RAINBOW PRISM BLAST! +${pts}`)
        : hitPower
          ? helpers.t(`💥 SIÊU NỔ PHA LÊ! +${pts}`, `💥 SUPER CRYSTAL BLAST! +${pts}`)
          : (combo >= 2
              ? helpers.t(`🔥 COMBO x${combo}! +${pts}${feverMult > 1 ? " (SIÊU BÃO x2!)" : ""}`, `🔥 COMBO x${combo}! +${pts}`)
              : helpers.t(`✨ Đẹp mắt! +${pts}${feverMult > 1 ? " (x2!)" : ""}`, `✨ Nice! +${pts}`)));

      updateBoardAndHud();
      pushTimer(() => applyGravityAndContinue(expanded, specials), 270);
    }

    function resolveCascades() {
      const sz = cfg().size;
      const { matched, specials } = findMatchGroups(grid, sz);
      if (!matched.size) {
        locked = false;
        combo = 0;
        if (!won && !findValidMove()) {
          cheerMsg = helpers.t("🔀 Tự đảo bàn kim cương cho bé!", "🔀 Auto Shuffling!");
          updateBoardAndHud();
          pushTimer(shuffleBoard, 550);
          return;
        }
        updateBoardAndHud();
        return;
      }
      detonateSet(matched, specials, "");
    }

    function trySwap(r1, c1, r2, c2) {
      if (locked || won) return;
      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
      selected = null;
      hintPair = [];
      hammerArmed = false;

      const a = grid[r1][c1];
      const b = grid[r2][c2];
      if (!a || !b) return;

      // 🌈 ĐẶC BIỆT: Đổi Kim Cương Cầu Vồng với BẤT KỲ viên nào -> Quét sạch toàn bộ màu đó!
      if (a.power === "prism" || b.power === "prism") {
        locked = true;
        combo = 0;
        const sz = cfg().size;
        const blast = new Set([`${r1},${c1}`, `${r2},${c2}`]);
        if (a.power === "prism" && b.power === "prism") {
          // 2 Kim Cương Cầu Vồng gặp nhau -> QUÉT SẠCH CẢ BÀN!
          for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) blast.add(`${r},${c}`);
          const src = cellCenter(r1, c1);
          for (let r = 0; r < sz; r += 2) for (let c = 0; c < sz; c += 2) {
            const dst = cellCenter(r, c);
            spawnBeam(src.x, src.y, dst.x, dst.y, "#FEF08A", true);
          }
          detonateSet(blast, [], helpers.t("🌈💥 SONG CẦU VỒNG QUÉT SẠCH BÀN!", "🌈💥 DOUBLE PRISM BOARD CLEAR!"));
        } else {
          const prismPos = a.power === "prism" ? [r1, c1] : [r2, c2];
          const other = a.power === "prism" ? b : a;
          const src = cellCenter(prismPos[0], prismPos[1]);
          for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) {
            if (grid[r][c] && grid[r][c].type === other.type) {
              blast.add(`${r},${c}`);
              const dst = cellCenter(r, c);
              spawnBeam(src.x, src.y, dst.x, dst.y, gemColor(other.type), true);
            }
          }
          detonateSet(blast, [], helpers.t("🌈 KIM CƯƠNG CẦU VỒNG QUÉT SẠCH MÀU!", "🌈 RAINBOW COLOR BLAST!"));
        }
        return;
      }

      grid[r1][c1] = b;
      grid[r2][c2] = a;

      const sz = cfg().size;
      const hasMatch = findMatchGroups(grid, sz).matched.size > 0;
      if (!hasMatch) {
        playJewelSfx("bad");
        if (grid[r1][c1]) grid[r1][c1].shaking = true;
        if (grid[r2][c2]) grid[r2][c2].shaking = true;
        locked = true;
        updateBoardAndHud();
        pushTimer(() => {
          const back = grid[r1][c1];
          grid[r1][c1] = grid[r2][c2];
          grid[r2][c2] = back;
          if (grid[r1][c1]) grid[r1][c1].shaking = false;
          if (grid[r2][c2]) grid[r2][c2].shaking = false;
          locked = false;
          updateBoardAndHud();
        }, 230);
        return;
      }
      locked = true;
      combo = 0;
      lastActionAt = performance.now();
      playJewelSfx("swap");
      resolveCascades();
    }

    function useHammerAt(r, c) {
      if (locked || won || hammers <= 0 || !grid[r][c]) return;
      hammers -= 1;
      hammerArmed = false;
      locked = true;
      combo = 0;
      lastActionAt = performance.now();
      spawnRing(r, c, "#FDE047", 110, 8);
      spawnRing(r, c, "#F97316", 74, 5);
      detonateSet(new Set([`${r},${c}`]), [], helpers.t("🔨 BÚA PHA LÊ ĐẬP TAN!", "🔨 CRYSTAL HAMMER SMASH!"), "hammer");
    }

    function castSkyLightning() {
      if (locked || won || bolts <= 0) return;
      bolts -= 1;
      hammerArmed = false;
      selected = null;
      hintPair = [];
      locked = true;
      combo = 0;
      lastActionAt = performance.now();
      const sz = cfg().size;
      const tr = Math.floor(Math.random() * sz);
      const tc = Math.floor(Math.random() * sz);
      const pL = cellCenter(tr, 0), pR = cellCenter(tr, sz - 1);
      const pT = cellCenter(0, tc), pB = cellCenter(sz - 1, tc);
      spawnBeam(pL.x - 16, pL.y, pR.x + 16, pR.y, "#38BDF8", false);
      spawnBeam(pT.x, pT.y - 16, pB.x, pB.y + 16, "#38BDF8", false);
      spawnRing(tr, tc, "#38BDF8", 130, 8);
      spawnRing(tr, tc, "#FFFFFF", 85, 5);
      const blast = new Set();
      for (let i = 0; i < sz; i++) { blast.add(`${tr},${i}`); blast.add(`${i},${tc}`); }
      detonateSet(blast, [], helpers.t("⚡ THIÊN LÔI QUÉT SẠCH HÀNG & CỘT!", "⚡ SKY LIGHTNING CROSS BLAST!"), "bolt");
    }

    function castRainbowStorm() {
      if (locked || won || prisms <= 0) return;
      prisms -= 1;
      hammerArmed = false;
      selected = null;
      hintPair = [];
      locked = true;
      combo = 0;
      lastActionAt = performance.now();
      const sz = cfg().size;
      const counts = {};
      let bestType = 0, bestCount = -1;
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) {
        if (grid[r][c]) {
          const t = grid[r][c].type;
          counts[t] = (counts[t] || 0) + 1;
          if (counts[t] > bestCount) { bestCount = counts[t]; bestType = t; }
        }
      }
      const mid = Math.floor(sz / 2);
      const src = cellCenter(mid, mid);
      spawnRing(mid, mid, "#FEF08A", 160, 9);
      const blast = new Set();
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) {
        if (grid[r][c] && grid[r][c].type === bestType) {
          blast.add(`${r},${c}`);
          const dst = cellCenter(r, c);
          spawnBeam(src.x, src.y, dst.x, dst.y, gemColor(bestType), true);
        }
      }
      detonateSet(blast, [], helpers.t("🌈 SIÊU CẦU VỒNG QUÉT SẠCH MÀU!", "🌈 RAINBOW PRISM STORM!"), "prism");
    }

    function buildBoard(keepPalette) {
      clearAllTimers();
      if (!keepPalette || !paletteItems.length) pickPalette();
      const c = cfg();
      const sz = c.size;
      grid = Array.from({ length: sz }, () => new Array(sz).fill(null));
      for (let r = 0; r < sz; r++) {
        for (let cc = 0; cc < sz; cc++) {
          let t = Math.floor(Math.random() * c.types);
          for (let tries = 0; tries < 10; tries++) {
            const badH = cc >= 2 && grid[r][cc - 1].type === t && grid[r][cc - 2].type === t;
            const badV = r >= 2 && grid[r - 1][cc].type === t && grid[r - 2][cc].type === t;
            if (!badH && !badV) break;
            t = (t + 1) % c.types;
          }
          grid[r][cc] = createCell(t);
        }
      }
      if (!findValidMove()) {
        grid[0][0].type = 0; grid[0][1].type = 0; grid[1][2].type = 0;
      }
      selected = null;
      hintPair = [];
      score = 0;
      combo = 0;
      maxCombo = 0;
      fever = 0;
      feverUntil = 0;
      hammers = 3;
      bolts = 2;
      prisms = 1;
      hammerArmed = false;
      locked = false;
      won = false;
      cheerMsg = "";
      fx.banners.length = 0;
      fx.popups.length = 0;
      fx.beams.length = 0;
      fx.rings.length = 0;
      fx.particles.length = 0;
      fx.orbs.length = 0;
      fx.flashes.length = 0;
      lastActionAt = performance.now();
      renderShell();
    }

    function shuffleBoard() {
      if (locked || won) return;
      const sz = cfg().size;
      const flat = [];
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) if (grid[r][c]) flat.push(grid[r][c]);
      const sh = S.shuffle(flat);
      let idx = 0;
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) {
        grid[r][c] = sh[idx++];
        if (grid[r][c]) grid[r][c].fresh = true;
      }
      if (!findValidMove()) { grid[0][0].type = 0; grid[0][1].type = 0; grid[1][2].type = 0; }
      helpers.playUrl(S.SFX("cards"), true);
      hintPair = [];
      const mid = Math.floor(sz / 2);
      spawnRing(mid, mid, "#C084FC", 130, 6);
      spawnPopup(mid, mid, "🔀 ĐẢO BÀN!", "#E9D5FF", 1.15);
      updateBoardAndHud();
    }

    function buildCellsHtml() {
      const { assetUrl } = helpers;
      const sz = cfg().size;
      const hintSet = new Set(hintPair.map(([r, cc]) => `${r},${cc}`));
      let cellsHtml = "";
      for (let r = 0; r < sz; r++) {
        for (let cc = 0; cc < sz; cc++) {
          const cell = grid[r][cc];
          const it = cell ? (paletteItems[cell.type] || paletteItems[0]) : null;
          const col = cell ? gemColor(cell.type) : "#CBD5E1";
          const isSel = selected && selected.r === r && selected.c === cc;
          const isHint = hintSet.has(`${r},${cc}`);
          const cls = [
            "m3-tile",
            themeId === "gems" ? "is-gem-tile" : "",
            isSel ? "is-selected" : "",
            isHint ? "is-hint" : "",
            cell && cell.popping ? "is-pop" : "",
            cell && cell.fresh ? "is-fresh" : "",
            cell && cell.shaking ? "is-shake" : "",
            cell && cell.power ? ("is-power-" + cell.power) : ""
          ].filter(Boolean).join(" ");
          const media = !cell
            ? ""
            : (cell.power === "prism"
                ? RAINBOW_PRISM_SVG
                : (it ? (it.gemSvg ? it.gemSvg : `<img src="${assetUrl(it.img)}" alt="">`) : ""));
          cellsHtml += `<button class="${cls}" style="--tc:${col}" data-m3-r="${r}" data-m3-c="${cc}">
            ${media}
            ${cell && cell.power === "bolt" ? `<span class="m3-pwr-badge is-bolt">⚡</span>` : ""}
            ${cell && cell.power === "bomb" ? `<span class="m3-pwr-badge is-bomb">💣</span>` : ""}
            ${cell && cell.power === "prism" ? `<span class="m3-pwr-badge is-prism">🌈</span>` : ""}
          </button>`;
        }
      }
      return cellsHtml;
    }

    function updateHud() {
      const { t, esc } = helpers;
      const c = cfg();
      const pct = Math.min(100, Math.round((score / Math.max(1, c.target)) * 100));
      const scoreEl = container.querySelector("#m3-score-badge");
      if (scoreEl) scoreEl.textContent = `⭐ ${score}/${c.target}`;
      const goalTxt = container.querySelector("#m3-goal-txt");
      if (goalTxt) goalTxt.textContent = `${t("Mục tiêu:", "Goal:")} ${pct}%`;
      const goalFill = container.querySelector("#m3-goal-fill");
      if (goalFill) goalFill.style.width = pct + "%";

      const fFill = container.querySelector("#m3-fever-fill");
      const fLbl = container.querySelector("#m3-fever-lbl");
      if (!isFever()) {
        if (fFill) fFill.style.width = Math.round(fever) + "%";
        if (fLbl) fLbl.textContent = `🔥 ${t("Siêu bão x2:", "Fever x2:")} ${Math.round(fever)}%`;
      }

      const hamBtn = container.querySelector('[data-m3-act="hammer"]');
      if (hamBtn) {
        hamBtn.classList.toggle("is-armed", hammerArmed);
        hamBtn.disabled = hammers <= 0;
        hamBtn.textContent = `🔨 ${t("Búa", "Hammer")} (${hammers})`;
      }
      const boltBtn = container.querySelector('[data-m3-act="sky-bolt"]');
      if (boltBtn) {
        boltBtn.disabled = bolts <= 0;
        boltBtn.textContent = `⚡ ${t("Sét", "Zap")} (${bolts})`;
      }
      const prismBtn = container.querySelector('[data-m3-act="sky-prism"]');
      if (prismBtn) {
        prismBtn.disabled = prisms <= 0;
        prismBtn.textContent = `🌈 ${t("Cầu Vồng", "Prism")} (${prisms})`;
      }

      const cheerEl = container.querySelector("#m3-cheer-slot");
      if (cheerEl) {
        cheerEl.innerHTML = cheerMsg ? `<div class="fg-cheer-pill">${esc(cheerMsg)}</div>` : "";
      }

      const boardWrap = container.querySelector(".m3-board-wrap");
      if (boardWrap) boardWrap.classList.toggle("is-hammer-mode", hammerArmed);

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = pct + "%";
    }

    function updateBoardAndHud() {
      const board = container.querySelector("#m3-board");
      if (!board) { renderShell(); return; }
      board.innerHTML = buildCellsHtml();
      // Reset fresh flags after rendering so next interaction doesn't replay drop animation
      const sz = cfg().size;
      for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) if (grid[r][c]) grid[r][c].fresh = false;

      const ovSlot = container.querySelector("#m3-win-slot");
      if (ovSlot) {
        const { t, esc } = helpers;
        const c = cfg();
        const hasNext = lvlIdx < M3_LEVELS.length - 1;
        ovSlot.innerHTML = won ? `<div class="k34-overlay">
          <div class="k34-overlay-stars">★★★</div>
          <h2>💎 ${esc(t("Tuyệt đỉnh! Vượt qua " + c.vi + "!", "Awesome! Level Cleared!"))}</h2>
          <p>${esc(t("Điểm đạt được: ", "Score: "))}${score} ⭐ · ${esc(t("Combo đỉnh nhất: ", "Best Combo: "))}x${Math.max(1, maxCombo)} 🔥</p>
          <div class="k34-top-group">
            <button class="k34-btn" data-m3-act="restart">🔄 ${esc(t("Chơi lại", "Replay"))}</button>
            ${hasNext ? `<button class="k34-btn is-primary" data-m3-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
          </div>
        </div>` : "";
      }
      updateHud();
    }

    function renderShell() {
      const { t, esc, activeId } = helpers;
      const c = cfg();
      const sz = c.size;
      const pct = Math.min(100, Math.round((score / Math.max(1, c.target)) * 100));

      const lvlBtns = M3_LEVELS.map((lv, i) => {
        const done = S.isLevelDone(activeId, "kids34_match3_swap", lv.level);
        return `<button class="tm-lvl-btn${i === lvlIdx ? " is-active" : ""}${done ? " is-done" : ""}" data-m3-lvl="${i}">${lv.level}</button>`;
      }).join("");

      const themes = [
        ["gems", "💎 Kim Cương"], ["fruits", "🍉 Quả"], ["foods", "🧁 Bánh"],
        ["animals", "🐾 Thú"], ["flowers", "🌸 Hoa"], ["ocean", "🐬 Biển"]
      ].map(([k, lbl]) => `<button class="fg-theme-pill${themeId === k ? " is-active" : ""}" data-m3-theme="${k}">${lbl}</button>`).join("");
      const scenes = M3_SCENES.map((sc) => `<button class="fg-theme-pill${sceneId === sc.id ? " is-active" : ""}" data-m3-scene="${sc.id}">${sc.label}</button>`).join("");

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">💎 ${esc(t(c.vi, c.en))}</span>
            <span class="k34-badge is-gold" id="m3-score-badge">⭐ ${score}/${c.target}</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn m3-hammer-btn${hammerArmed ? " is-armed" : ""}" data-m3-act="hammer" ${hammers <= 0 ? "disabled" : ""} title="${esc(t("Đập vỡ ngay 1 viên kim cương bất kỳ!", "Smash any jewel!"))}">🔨 ${esc(t("Búa", "Hammer"))} (${hammers})</button>
            <button class="k34-btn m3-bolt-btn" data-m3-act="sky-bolt" ${bolts <= 0 ? "disabled" : ""} title="${esc(t("Gọi Thiên Lôi quét sạch 1 hàng & 1 cột!", "Call Sky Lightning!"))}">⚡ ${esc(t("Sét", "Zap"))} (${bolts})</button>
            <button class="k34-btn m3-prism-btn" data-m3-act="sky-prism" ${prisms <= 0 ? "disabled" : ""} title="${esc(t("Bắn Cầu Vồng quét sạch màu nhiều nhất!", "Cast Rainbow Prism!"))}">🌈 ${esc(t("Cầu Vồng", "Prism"))} (${prisms})</button>
            <button class="k34-btn" data-m3-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            <button class="k34-btn" data-m3-act="shuffle">🔀 ${esc(t("Đảo bàn", "Shuffle"))}</button>
            <button class="k34-btn aa-bgm-btn${bgmOn ? " is-on" : ""}" data-m3-act="bgm-toggle" title="${esc(t("Bật / tắt nhạc nền", "Toggle BGM"))}">${bgmOn ? "🔊" : "🔇"}</button>
            <button class="k34-btn aa-bgm-track" data-m3-act="bgm-next" title="${esc(t("Đổi bản nhạc nền", "Next BGM track"))}">🎵 ${esc(BGM_LIST[bgmIdx].name)}</button>
            <button class="k34-btn" data-m3-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-match3 is-v15-3d is-v16-royal m3-scene-${sceneId}" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_match3_palace_v15.jpg")}')">
          <div class="fg-subbar">
            <div class="fg-theme-row">${themes}</div>
            <div class="fg-theme-row">${scenes}</div>
            <div class="m3-meters-row">
              <div class="fg-goal-bar"><span id="m3-goal-txt">${esc(t("Mục tiêu:", "Goal:"))} ${pct}%</span><div><i id="m3-goal-fill" style="width:${pct}%"></i></div></div>
              <div class="fg-goal-bar is-fever-bar"><span id="m3-fever-lbl">🔥 ${esc(t("Siêu bão x2:", "Fever x2:"))} ${Math.round(fever)}%</span><div><i id="m3-fever-fill" style="width:${Math.round(fever)}%"></i></div></div>
            </div>
          </div>
          <div id="m3-cheer-slot" class="m3-cheer-slot">${cheerMsg ? `<div class="fg-cheer-pill">${esc(cheerMsg)}</div>` : ""}</div>
          <div class="m3-board-wrap${hammerArmed ? " is-hammer-mode" : ""}">
            <div class="m3-board" id="m3-board" style="--m3-sz:${sz}">${buildCellsHtml()}</div>
            <canvas class="m3-fx-canvas" id="m3-fx-canvas"></canvas>
          </div>
          <p class="fg-foot-tip">✨ ${esc(t("Ghép 4 ⚡ Tia Sét · Chữ L/T 💣 Bom 3×3 · Ghép 5 🌈 Cầu Vồng · Hoặc bấm 🔨 Búa / ⚡ Sét / 🌈 Cầu Vồng nổ ngay!", "Match 4 ⚡ Bolt · L/T 💣 Bomb · Match 5 🌈 Rainbow · Or tap 🔨/⚡/🌈 boosters!"))}</p>
          <div id="m3-win-slot"></div>
        </div>
      </div>`;

      // Vuốt (swipe) + dải bụi sao vàng theo ngón tay/chuột siêu mượt trên mọi thiết bị!
      const board = container.querySelector("#m3-board");
      if (board) {
        let dragStart = null;
        board.onpointerdown = (ev) => {
          unlockAudioNow();
          lastActionAt = performance.now();
          const btn = ev.target.closest("[data-m3-r]");
          if (!btn || locked || won || hammerArmed) return;
          dragStart = { r: Number(btn.dataset.m3R), c: Number(btn.dataset.m3C), x: ev.clientX, y: ev.clientY };
        };
        board.onpointermove = (ev) => {
          if (fx.canvas && Math.random() < 0.55) {
            const rect = fx.canvas.getBoundingClientRect();
            const px = ev.clientX - rect.left;
            const py = ev.clientY - rect.top;
            if (px >= 0 && py >= 0 && px <= fx.w && py <= fx.h) {
              fx.trail.push({ x: px, y: py, sz: 4.5 + Math.random() * 4.5, col: Math.random() < 0.5 ? "#FEF08A" : "#7DD3FC", life: 1 });
            }
          }
          if (!dragStart || locked || won) return;
          const dx = ev.clientX - dragStart.x;
          const dy = ev.clientY - dragStart.y;
          if (Math.hypot(dx, dy) < 24) return;
          const dr = Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? 1 : -1) : 0;
          const dc = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : -1) : 0;
          const nr = dragStart.r + dr, nc = dragStart.c + dc;
          const from = dragStart;
          dragStart = null;
          if (nr >= 0 && nr < sz && nc >= 0 && nc < sz) trySwap(from.r, from.c, nr, nc);
        };
        board.onpointerup = () => { dragStart = null; };
        board.onpointercancel = () => { dragStart = null; };
      }

      fx.canvas = null;
      syncFxCanvas();
      updateBoardAndHud();
    }

    container.onclick = (ev) => {
      unlockAudioNow();
      lastActionAt = performance.now();
      const tile = ev.target.closest("[data-m3-r]");
      if (tile && !locked && !won) {
        const r = Number(tile.dataset.m3R), c = Number(tile.dataset.m3C);
        if (hammerArmed) {
          useHammerAt(r, c);
          return;
        }
        if (!selected) {
          selected = { r, c };
          playJewelSfx("select");
          spawnRing(r, c, gemColor(grid[r][c] ? grid[r][c].type : 0), 42, 3);
          updateBoardAndHud();
        } else if (selected.r === r && selected.c === c) {
          selected = null;
          playJewelSfx("select");
          updateBoardAndHud();
        } else if (Math.abs(selected.r - r) + Math.abs(selected.c - c) === 1) {
          trySwap(selected.r, selected.c, r, c);
        } else {
          selected = { r, c };
          playJewelSfx("select");
          spawnRing(r, c, gemColor(grid[r][c] ? grid[r][c].type : 0), 42, 3);
          updateBoardAndHud();
        }
        return;
      }
      const lv = ev.target.closest("[data-m3-lvl]");
      if (lv) { lvlIdx = Number(lv.dataset.m3Lvl) || 0; playJewelSfx("select"); buildBoard(true); return; }
      const scBtn = ev.target.closest("[data-m3-scene]");
      if (scBtn) { sceneId = scBtn.dataset.m3Scene; playJewelSfx("select"); renderShell(); return; }
      const th = ev.target.closest("[data-m3-theme]");
      if (th) { themeId = th.dataset.m3Theme; playJewelSfx("select"); buildBoard(false); return; }
      const act = ev.target.closest("[data-m3-act]");
      if (!act) return;
      const a = act.dataset.m3Act;
      if (a === "bgm-next") {
        bgmOn = true;
        bgmIdx = (bgmIdx + 1) % BGM_LIST.length;
        startStudioBgm();
        renderShell();
        return;
      }
      if (a === "bgm-toggle") {
        bgmOn = !bgmOn;
        if (bgmOn) startStudioBgm();
        else if (A) A.stop();
        renderShell();
        return;
      }
      if (a === "hammer") {
        if (hammers > 0 && !locked && !won) {
          hammerArmed = !hammerArmed;
          selected = null;
          cheerMsg = hammerArmed
            ? helpers.t("🔨 Chạm vào 1 viên kim cương bất kỳ để đập vỡ!", "🔨 Tap any jewel to smash it!")
            : "";
          playJewelSfx("select");
          updateHud();
        }
        return;
      }
      if (a === "sky-bolt") { castSkyLightning(); return; }
      if (a === "sky-prism") { castRainbowStorm(); return; }
      if (a === "hint") {
        const mv = findValidMove();
        if (mv) { hintPair = mv; playJewelSfx("select"); updateBoardAndHud(); }
      } else if (a === "shuffle") shuffleBoard();
      else if (a === "restart") buildBoard(false);
      else if (a === "next-lvl") { lvlIdx = Math.min(M3_LEVELS.length - 1, lvlIdx + 1); buildBoard(false); }
    };

    S.setCleanup(() => {
      destroyed = true;
      clearAllTimers();
      if (fx.raf) cancelAnimationFrame(fx.raf);
      if (A) A.stop();
      S.stopGameBgm();
      container.onclick = null;
    });
    startStudioBgm();
    buildBoard(false);
    fxLoop();
    S.speakGuideNow(helpers, helpers.t("Chào mừng đến với Kim Cương Hoàng Gia! Ghép 4 tạo tia sét, ghép 5 tạo cầu vồng, hoặc bấm Búa, Sét và Cầu Vồng để nổ siêu hoành tráng nhé!", "Swap neighboring jewels to match 3, 4 for lightning, or 5 for a Rainbow Prism!"), "m3_start");
  }

  // =====================================================================
  // GAME B: 🔗 NỐI HÌNH PIKACHU CỔ ĐIỂN (ONET CONNECT · 8 CẤP · ≤2 GÓC)
  // =====================================================================
  const ONET_LEVELS = [
    { level: 1, vi: "Cấp 1 · Khởi động (4×4)",    en: "Lv.1 · Easy 4×4",   rows: 4, cols: 4,  gravity: "none" },
    { level: 2, vi: "Cấp 2 · Vui nhộn (4×5)",     en: "Lv.2 · Fun 4×5",    rows: 4, cols: 5,  gravity: "none" },
    { level: 3, vi: "Cấp 3 · Tinh mắt (4×6)",     en: "Lv.3 · Sharp 4×6",  rows: 4, cols: 6,  gravity: "none" },
    { level: 4, vi: "Cấp 4 · Phản xạ (5×6)",      en: "Lv.4 · Quick 5×6",  rows: 5, cols: 6,  gravity: "none" },
    { level: 5, vi: "Cấp 5 · Rơi xuống (6×6)",    en: "Lv.5 · Drop 6×6",   rows: 6, cols: 6,  gravity: "down" },
    { level: 6, vi: "Cấp 6 · Dồn trái (6×8)",     en: "Lv.6 · Left 6×8",   rows: 6, cols: 8,  gravity: "left" },
    { level: 7, vi: "Cấp 7 · Hỗn hợp (6×9)",      en: "Lv.7 · Mix 6×9",    rows: 6, cols: 9,  gravity: "down" },
    { level: 8, vi: "Cấp 8 · Cao thủ Pikachu!",   en: "Lv.8 · Master 6×10",rows: 6, cols: 10, gravity: "left" }
  ];

  function mountOnetConnect(container, helpers) {
    S.cleanup();
    let lvlIdx = 0;
    let themeId = "mixed";
    let board = [];      // kích thước (rows+2) x (cols+2) có viền trống quanh bàn!
    let rows = 4, cols = 4;
    let selected = null; // { r, c }
    let hintPair = [];
    let activePath = null; // [{ r, c }, ...]
    let totalPairs = 8;
    let matchedPairs = 0;
    let elapsedSec = 0;
    let combo = 0;
    let lastMatchAt = 0;
    let won = false;
    let locked = false;
    let secIv = 0;
    let pathTimer = 0;

    const cfg = () => ONET_LEVELS[Math.max(0, Math.min(lvlIdx, ONET_LEVELS.length - 1))];

    // Thuật toán BFS nối hình cổ điển chuẩn xác (tối đa 2 lần rẽ / 3 đoạn thẳng)
    function findConnectPath(r1, c1, r2, c2) {
      if (r1 === r2 && c1 === c2) return null;
      const a = board[r1] && board[r1][c1];
      const b = board[r2] && board[r2][c2];
      if (!a || !b || a.id !== b.id) return null;

      const H = rows + 2, W = cols + 2;
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      const best = Array.from({ length: H }, () => Array.from({ length: W }, () => [9, 9, 9, 9]));
      const q = [];

      for (let d = 0; d < 4; d++) {
        const nr = r1 + dirs[d][0], nc = c1 + dirs[d][1];
        if (nr < 0 || nr >= H || nc < 0 || nc >= W) continue;
        if (nr === r2 && nc === c2) return [{ r: r1, c: c1 }, { r: r2, c: c2 }];
        if (board[nr][nc] === null) {
          best[nr][nc][d] = 0;
          q.push({ r: nr, c: nc, d, turns: 0, path: [{ r: r1, c: c1 }, { r: nr, c: nc }] });
        }
      }

      while (q.length) {
        const cur = q.shift();
        for (let d = 0; d < 4; d++) {
          const nt = cur.turns + (d === cur.d ? 0 : 1);
          if (nt > 2) continue;
          const nr = cur.r + dirs[d][0], nc = cur.c + dirs[d][1];
          if (nr < 0 || nr >= H || nc < 0 || nc >= W) continue;
          if (nr === r2 && nc === c2) return cur.path.concat({ r: r2, c: c2 });
          if (board[nr][nc] !== null) continue;
          if (nt < best[nr][nc][d]) {
            best[nr][nc][d] = nt;
            q.push({ r: nr, c: nc, d, turns: nt, path: cur.path.concat({ r: nr, c: nc }) });
          }
        }
      }
      return null;
    }

    function findAnyValidPair() {
      const cells = [];
      for (let r = 1; r <= rows; r++) for (let c = 1; c <= cols; c++) if (board[r][c]) cells.push({ r, c, id: board[r][c].id });
      for (let i = 0; i < cells.length; i++) {
        for (let j = i + 1; j < cells.length; j++) {
          if (cells[i].id !== cells[j].id) continue;
          const p = findConnectPath(cells[i].r, cells[i].c, cells[j].r, cells[j].c);
          if (p) return [cells[i], cells[j]];
        }
      }
      return null;
    }

    function applyGravity(mode) {
      if (mode === "down") {
        for (let c = 1; c <= cols; c++) {
          const colItems = [];
          for (let r = rows; r >= 1; r--) if (board[r][c]) colItems.push(board[r][c]);
          for (let r = rows; r >= 1; r--) board[r][c] = colItems[rows - r] || null;
        }
      } else if (mode === "left") {
        for (let r = 1; r <= rows; r++) {
          const rowItems = [];
          for (let c = 1; c <= cols; c++) if (board[r][c]) rowItems.push(board[r][c]);
          for (let c = 1; c <= cols; c++) board[r][c] = rowItems[c - 1] || null;
        }
      }
    }

    function shuffleRemaining() {
      const spots = [];
      const items = [];
      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          if (board[r][c]) { spots.push([r, c]); items.push(board[r][c]); }
        }
      }
      const sh = S.shuffle(items);
      spots.forEach(([r, c], i) => { board[r][c] = sh[i]; });
      hintPair = [];
      selected = null;
      helpers.playUrl(S.SFX("cards"), true);
      draw();
    }

    function buildLevel() {
      clearInterval(secIv);
      clearTimeout(pathTimer);
      const c = cfg();
      rows = c.rows;
      cols = c.cols;
      totalPairs = Math.floor((rows * cols) / 2);
      matchedPairs = 0;
      elapsedSec = 0;
      combo = 0;
      won = false;
      locked = false;
      selected = null;
      hintPair = [];
      activePath = null;

      const pool = S.shuffle(getThemedPool(themeId));
      const distinct = Math.min(pool.length, Math.max(6, Math.min(18, Math.ceil(totalPairs * 0.72))));
      const bag = [];
      for (let i = 0; i < totalPairs; i++) {
        const it = pool[i % distinct];
        bag.push(it, it);
      }
      const sh = S.shuffle(bag);
      board = Array.from({ length: rows + 2 }, () => new Array(cols + 2).fill(null));
      let idx = 0;
      for (let r = 1; r <= rows; r++) {
        for (let cc = 1; cc <= cols; cc++) board[r][cc] = sh[idx++] || null;
      }
      if (!findAnyValidPair()) shuffleRemaining();

      secIv = setInterval(() => {
        if (won) return;
        elapsedSec += 1;
        const tmEl = container.querySelector("#on-timer");
        if (tmEl) tmEl.textContent = `⏱️ ${elapsedSec}s`;
      }, 1000);
      draw();
    }

    function onPickCell(r, c) {
      if (locked || won || !board[r] || !board[r][c]) return;
      hintPair = [];
      if (!selected) {
        selected = { r, c };
        helpers.playUrl(S.SFX("tap"), true);
        S.speakItem(helpers, board[r][c]);
        draw();
        return;
      }
      if (selected.r === r && selected.c === c) {
        selected = null;
        draw();
        return;
      }
      const path = findConnectPath(selected.r, selected.c, r, c);
      if (path) {
        const sr = selected.r, sc = selected.c;
        const matchedObj = board[r][c];
        selected = null;
        activePath = path;
        locked = true;
        const now = Date.now();
        combo = (now - lastMatchAt < 3500) ? (combo + 1) : 1;
        lastMatchAt = now;
        helpers.playUrl(S.SFX(combo >= 3 ? "star2" : "star1"), true);
        S.speakItem(helpers, matchedObj);
        draw();

        pathTimer = setTimeout(() => {
          board[sr][sc] = null;
          board[r][c] = null;
          activePath = null;
          matchedPairs += 1;
          applyGravity(cfg().gravity);
          locked = false;

          if (matchedPairs >= totalPairs) {
            won = true;
            clearInterval(secIv);
            S.markLevelDone(helpers.activeId, "kids34_onet_connect", cfg().level);
            helpers.onPackProgress("kids34_onet_connect", S.doneLevelCount(helpers.activeId, "kids34_onet_connect"), ONET_LEVELS.length);
            helpers.playUrl(S.SFX("hooray"), true);
            S.speakGuideNow(helpers, helpers.t(`Tuyệt vời! Bé và cả nhà nối sạch hết bàn cấp ${cfg().level} trong ${elapsedSec} giây!`, `Awesome! Cleared in ${elapsedSec} seconds!`), "");
          } else if (!findAnyValidPair()) {
            shuffleRemaining();
            return;
          }
          draw();
        }, 260);
      } else {
        // Không nối được -> đổi sang chọn ô mới nhẹ nhàng
        helpers.playUrl(S.SFX("tap"), true);
        selected = { r, c };
        S.speakItem(helpers, board[r][c]);
        draw();
      }
    }

    function draw() {
      const { t, esc, assetUrl, activeId } = helpers;
      const c = cfg();
      const lvlBtns = ONET_LEVELS.map((lv, i) => {
        const done = S.isLevelDone(activeId, "kids34_onet_connect", lv.level);
        return `<button class="tm-lvl-btn${i === lvlIdx ? " is-active" : ""}${done ? " is-done" : ""}" data-on-lvl="${i}">${lv.level}</button>`;
      }).join("");

      const themes = [
        ["mixed", "🌟 Hỗn hợp"], ["animals", "🐾 Thú"], ["flowers", "🌸 Hoa"],
        ["fruits", "🍎 Quả"], ["foods", "🧁 Bánh"], ["vehicles", "🚗 Xe"]
      ].map(([k, lbl]) => `<button class="fg-theme-pill${themeId === k ? " is-active" : ""}" data-on-theme="${k}">${lbl}</button>`).join("");

      const hintSet = new Set(hintPair.map((p) => `${p.r},${p.c}`));
      let gridHtml = "";
      for (let r = 1; r <= rows; r++) {
        for (let cc = 1; cc <= cols; cc++) {
          const item = board[r][cc];
          if (!item) {
            gridHtml += `<div class="on-empty"></div>`;
          } else {
            const isSel = selected && selected.r === r && selected.c === cc;
            const isHint = hintSet.has(`${r},${cc}`);
            gridHtml += `<button class="on-tile${isSel ? " is-selected" : ""}${isHint ? " is-hint" : ""}" data-on-r="${r}" data-on-c="${cc}" title="${esc(t(item.vi, item.en))}">
              <img src="${assetUrl(item.img)}" alt="">
            </button>`;
          }
        }
      }

      // Vẽ tia laser nối 2 ô (hỗ trợ đi vòng cả viền ngoài!)
      let pathSvg = "";
      if (activePath && activePath.length >= 2) {
        const vbW = (cols + 2) * 100;
        const vbH = (rows + 2) * 100;
        const ptsStr = activePath.map((pt) => `${pt.c * 100 + 50},${pt.r * 100 + 50}`).join(" ");
        pathSvg = `<svg class="on-path-svg" viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="none">
          <polyline points="${ptsStr}" fill="none" stroke="#F59E0B" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
          <polyline points="${ptsStr}" fill="none" stroke="#FEF08A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      }

      const hasNext = lvlIdx < ONET_LEVELS.length - 1;
      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🔗 ${esc(t("Siêu đỉnh! Hoàn thành " + c.vi + "!", "Bravo! Board Cleared!"))}</h2>
        <p>⏱️ ${elapsedSec}s · ${totalPairs} ${esc(t("cặp nối chuẩn xác!", "pairs connected!"))}</p>
        <div class="k34-top-group">
          <button class="k34-btn" data-on-act="restart">🔄 ${esc(t("Chơi lại", "Replay"))}</button>
          ${hasNext ? `<button class="k34-btn is-primary" data-on-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🔗 ${esc(t(c.vi, c.en))}</span>
            <span class="k34-badge is-gold">⭐ ${matchedPairs}/${totalPairs}</span>
            <span class="k34-badge" id="on-timer">⏱️ ${elapsedSec}s</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-on-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            <button class="k34-btn" data-on-act="shuffle">🔀 ${esc(t("Đổi chỗ", "Shuffle"))}</button>
            ${fgBgmHtml("data-on-act", helpers)}
            <button class="k34-btn" data-on-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-onet is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_snake_forest_v15.jpg")}')">
          <div class="fg-subbar">
            <div class="fg-theme-row">${themes}</div>
            ${combo >= 2 ? `<span class="pr-combo-pill">🔥 Combo x${combo}</span>` : ""}
          </div>
          <div class="on-board-outer" style="--on-cols:${cols};--on-rows:${rows}">
            <div class="on-grid">${gridHtml}</div>
            ${pathSvg}
          </div>
          <p class="fg-foot-tip">⚡ ${esc(t("Nối 2 hình giống nhau bằng đường đi không quá 2 lần rẽ (giống game Pikachu huyền thoại)!", "Connect 2 identical tiles with a path of at most 2 turns!"))}</p>
          ${overlay}
        </div>
      </div>`;

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((matchedPairs / Math.max(1, totalPairs)) * 100)) + "%";
    }

    container.onclick = (ev) => {
      const tile = ev.target.closest("[data-on-r]");
      if (tile) { onPickCell(Number(tile.dataset.onR), Number(tile.dataset.onC)); return; }
      const lv = ev.target.closest("[data-on-lvl]");
      if (lv) { lvlIdx = Number(lv.dataset.onLvl) || 0; buildLevel(); return; }
      const th = ev.target.closest("[data-on-theme]");
      if (th) { themeId = th.dataset.onTheme; buildLevel(); return; }
      const act = ev.target.closest("[data-on-act]");
      if (!act) return;
      const a = act.dataset.onAct;
      if (a === "bgm-next") { S.nextGameBgm(helpers); draw(); return; }
      if (a === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); return; }
      if (a === "hint") {
        const pair = findAnyValidPair();
        if (pair) { hintPair = pair; helpers.playUrl(S.SFX("hint"), true); draw(); }
      } else if (a === "shuffle") shuffleRemaining();
      else if (a === "restart") buildLevel();
      else if (a === "next-lvl") { lvlIdx = Math.min(ONET_LEVELS.length - 1, lvlIdx + 1); buildLevel(); }
    };

    S.setCleanup(() => { clearInterval(secIv); clearTimeout(pathTimer); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    buildLevel();
    S.speakGuideNow(helpers, helpers.t("Nối hình Pikachu cổ điển! Chạm chọn 2 hình giống nhau để tia sáng nối chúng lại với nhau nhé!", "Classic Onet Connect! Tap 2 matching tiles to connect them!"), "on_start");
  }

  // =====================================================================
  // GAME C: 🧱 XẾP KHỐI BLOCK BLAST (8×8 · CỰC GÂY NGHIỆN CHO CẢ NHÀ!)
  // =====================================================================
  const BB_SHAPES = [
    { cells: [[0, 0]], color: "#FACC15" },
    { cells: [[0, 0], [0, 1]], color: "#38BDF8" },
    { cells: [[0, 0], [1, 0]], color: "#38BDF8" },
    { cells: [[0, 0], [0, 1], [0, 2]], color: "#22C55E" },
    { cells: [[0, 0], [1, 0], [2, 0]], color: "#22C55E" },
    { cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: "#F97316" },
    { cells: [[0, 0], [1, 0], [1, 1]], color: "#EC4899" },
    { cells: [[0, 1], [1, 0], [1, 1]], color: "#A855F7" },
    { cells: [[0, 0], [0, 1], [1, 0]], color: "#EF4444" },
    { cells: [[0, 0], [0, 1], [0, 2], [0, 3]], color: "#06B6D4" },
    { cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: "#06B6D4" },
    { cells: [[0, 0], [0, 1], [0, 2], [1, 1]], color: "#8B5CF6" },
    { cells: [[0, 0], [1, 0], [2, 0], [2, 1]], color: "#F43F5E" },
    { cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], color: "#10B981" },
    { cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], color: "#EAB308" }
  ];

  function mountBlockBlast(container, helpers) {
    S.cleanup();
    const SZ = 8;
    const BEST_KEY = "kidplus-bb-best-v1";
    let bestScore = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
    let board = [];
    let tray = [];        // 3 khối đang có (null khi đã đặt)
    let selTrayIdx = 0;
    let hoverPos = null;  // { r, c }
    let score = 0;
    let combo = 0;
    let blasting = new Set();
    let cheer = "";
    let gameOver = false;

    function canPlace(shape, r0, c0) {
      if (!shape) return false;
      for (const [dr, dc] of shape.cells) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || r >= SZ || c < 0 || c >= SZ || board[r][c]) return false;
      }
      return true;
    }

    function anyMoveLeft() {
      for (const piece of tray) {
        if (!piece) continue;
        for (let r = 0; r < SZ; r++) {
          for (let c = 0; c < SZ; c++) {
            if (canPlace(piece, r, c)) return true;
          }
        }
      }
      return false;
    }

    function refillTray() {
      // Ưu tiên sinh các khối có ít nhất 1 khối dễ đặt để luôn vui và không bị kẹt oan!
      const easyPool = BB_SHAPES.slice(0, 9);
      const fullPool = BB_SHAPES;
      tray = [
        easyPool[Math.floor(Math.random() * easyPool.length)],
        fullPool[Math.floor(Math.random() * fullPool.length)],
        fullPool[Math.floor(Math.random() * fullPool.length)]
      ];
      selTrayIdx = 0;
    }

    function initGame() {
      board = Array.from({ length: SZ }, () => new Array(SZ).fill(""));
      score = 0;
      combo = 0;
      blasting.clear();
      cheer = "";
      gameOver = false;
      hoverPos = null;
      refillTray();
      draw();
    }

    function placeSelectedAt(r0, c0) {
      if (gameOver) return;
      const piece = tray[selTrayIdx];
      if (!piece || !canPlace(piece, r0, c0)) {
        helpers.playUrl(S.SFX("answer_wrong"), true);
        return;
      }
      piece.cells.forEach(([dr, dc]) => { board[r0 + dr][c0 + dc] = piece.color; });
      score += piece.cells.length;
      tray[selTrayIdx] = null;
      hoverPos = null;
      helpers.playUrl(S.SFX("tap"), true);

      // Kiểm tra hàng & cột đã lấp đầy để nổ tung!
      const fullRows = [];
      const fullCols = [];
      for (let r = 0; r < SZ; r++) if (board[r].every(Boolean)) fullRows.push(r);
      for (let c = 0; c < SZ; c++) {
        let ok = true;
        for (let r = 0; r < SZ; r++) if (!board[r][c]) { ok = false; break; }
        if (ok) fullCols.push(c);
      }

      const lines = fullRows.length + fullCols.length;
      if (lines > 0) {
        combo += 1;
        const bonus = lines * 12 * combo;
        score += bonus;
        blasting.clear();
        fullRows.forEach((r) => { for (let c = 0; c < SZ; c++) blasting.add(`${r},${c}`); });
        fullCols.forEach((c) => { for (let r = 0; r < SZ; r++) blasting.add(`${r},${c}`); });
        cheer = lines >= 2
          ? helpers.t(`💥 NỔ ${lines} HÀNG CÙNG LÚC! +${bonus}`, `💥 ${lines} LINES BLAST! +${bonus}`)
          : helpers.t(`✨ TUYỆT VỜI! +${bonus}`, `✨ LINE CLEAR! +${bonus}`);
        helpers.playUrl(S.SFX(lines >= 2 ? "boom" : "star2"), true);
        draw();
        setTimeout(() => {
          blasting.forEach((k) => { const [r, c] = k.split(",").map(Number); board[r][c] = ""; });
          blasting.clear();
          afterPlaceCheck();
        }, 280);
      } else {
        combo = 0;
        cheer = "";
        afterPlaceCheck();
      }
    }

    function afterPlaceCheck() {
      if (score > bestScore) {
        bestScore = score;
        try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (err) {}
      }
      if (score >= 100) {
        S.markLevelDone(helpers.activeId, "kids34_block_blast", "100");
        helpers.onPackProgress("kids34_block_blast", 3, 3);
      }
      if (tray.every((p) => !p)) refillTray();
      else {
        const nextAvail = tray.findIndex(Boolean);
        if (nextAvail >= 0) selTrayIdx = nextAvail;
      }
      if (!anyMoveLeft()) {
        gameOver = true;
        helpers.playUrl(S.SFX("hooray"), true);
      }
      draw();
    }

    function renderMiniPiece(piece) {
      if (!piece) return `<span class="bb-used">✓</span>`;
      const maxR = Math.max(...piece.cells.map((x) => x[0])) + 1;
      const maxC = Math.max(...piece.cells.map((x) => x[1])) + 1;
      const set = new Set(piece.cells.map(([r, c]) => `${r},${c}`));
      let html = `<div class="bb-mini-grid" style="--mr:${maxR};--mc:${maxC}">`;
      for (let r = 0; r < maxR; r++) {
        for (let c = 0; c < maxC; c++) {
          html += set.has(`${r},${c}`)
            ? `<i style="background:${piece.color}"></i>`
            : `<i class="is-blank"></i>`;
        }
      }
      return html + `</div>`;
    }

    function draw() {
      const { t, esc } = helpers;
      const piece = tray[selTrayIdx];
      const previewSet = new Set();
      let previewOk = false;
      if (hoverPos && piece) {
        previewOk = canPlace(piece, hoverPos.r, hoverPos.c);
        piece.cells.forEach(([dr, dc]) => {
          const r = hoverPos.r + dr, c = hoverPos.c + dc;
          if (r >= 0 && r < SZ && c >= 0 && c < SZ) previewSet.add(`${r},${c}`);
        });
      }

      let cellsHtml = "";
      for (let r = 0; r < SZ; r++) {
        for (let c = 0; c < SZ; c++) {
          const col = board[r][c];
          const k = `${r},${c}`;
          const isPrev = previewSet.has(k);
          const isBlast = blasting.has(k);
          const cls = [
            "bb-cell",
            col ? "is-filled" : "",
            isBlast ? "is-blast" : "",
            isPrev ? (previewOk ? "is-prev-ok" : "is-prev-bad") : ""
          ].filter(Boolean).join(" ");
          const bgStyle = col ? `--bc:${col}` : (isPrev && previewOk && piece ? `--bc:${piece.color}` : "");
          cellsHtml += `<button class="${cls}" style="${bgStyle}" data-bb-r="${r}" data-bb-c="${c}"></button>`;
        }
      }

      const trayHtml = tray.map((p, i) => `
        <button class="bb-tray-card${i === selTrayIdx && p ? " is-active" : ""}${!p ? " is-empty" : ""}" data-bb-tray="${i}">
          ${renderMiniPiece(p)}
        </button>`).join("");

      const overlay = gameOver ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🧱 ${esc(t("Tuyệt lắm! Hết chỗ xếp rồi!", "Great Run! No Moves Left!"))}</h2>
        <p>⭐ ${esc(t("Điểm ván này: ", "Score: "))}<b>${score}</b> · 🏆 ${esc(t("Kỷ lục: ", "Best: "))}<b>${bestScore}</b></p>
        <button class="k34-btn is-primary" data-bb-act="restart">🔄 ${esc(t("Chơi ván mới!", "Play Again!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🧱 ${esc(t("Xếp Khối Block Blast 8×8", "Block Blast 8×8"))}</span>
            <span class="k34-badge is-gold">⭐ ${score}</span>
            <span class="k34-badge">🏆 ${esc(t("Kỷ lục:", "Best:"))} ${bestScore}</span>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-bb-act="new-tray">🎲 ${esc(t("Đổi 3 khối", "New Pieces"))}</button>
            ${fgBgmHtml("data-bb-act", helpers)}
            <button class="k34-btn" data-bb-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-blockblast is-v15-3d" style="--v15-bg:url('${helpers.assetUrl("/app/ui/scenes/bg_breakout_arcade_v15.jpg")}')">
          ${cheer ? `<div class="fg-cheer-pill">${esc(cheer)}</div>` : ""}
          <div class="bb-layout">
            <div class="bb-board" id="bb-board">${cellsHtml}</div>
            <div class="bb-side">
              <div class="bb-side-title">👇 ${esc(t("Chọn 1 khối rồi chạm vào ô trên bàn!", "Pick a block, then tap the board!"))}</div>
              <div class="bb-tray">${trayHtml}</div>
              <div class="bb-tip-box">🔥 ${esc(t("Xếp kín 1 HÀNG NGANG hoặc 1 CỘT DỌC để nổ tung nhận điểm thưởng x2, x3!", "Fill any full ROW or COLUMN to blast it for big combo points!"))}</div>
            </div>
          </div>
          ${overlay}
        </div>
      </div>`;

      // Xem trước bóng mờ khi di chuột trên bàn 8×8
      const bEl = container.querySelector("#bb-board");
      if (bEl) {
        bEl.onpointermove = (ev) => {
          if (ev.pointerType === "touch") return;
          const btn = ev.target.closest("[data-bb-r]");
          if (!btn) return;
          const r = Number(btn.dataset.bbR), c = Number(btn.dataset.bbC);
          if (!hoverPos || hoverPos.r !== r || hoverPos.c !== c) {
            hoverPos = { r, c };
            // Cập nhật nhanh class preview không vẽ lại toàn trang
            const pc = tray[selTrayIdx];
            const ok = canPlace(pc, r, c);
            const ps = new Set();
            if (pc) pc.cells.forEach(([dr, dc]) => { const nr = r + dr, nc = c + dc; if (nr < SZ && nc < SZ) ps.add(`${nr},${nc}`); });
            bEl.querySelectorAll(".bb-cell").forEach((el) => {
              const k = `${el.dataset.bbR},${el.dataset.bbC}`;
              const hit = ps.has(k);
              el.classList.toggle("is-prev-ok", hit && ok);
              el.classList.toggle("is-prev-bad", hit && !ok);
              if (hit && ok && pc && !el.classList.contains("is-filled")) el.style.setProperty("--bc", pc.color);
              else if (!el.classList.contains("is-filled")) el.style.removeProperty("--bc");
            });
          }
        };
        bEl.onpointerleave = () => {
          hoverPos = null;
          bEl.querySelectorAll(".bb-cell").forEach((el) => {
            el.classList.remove("is-prev-ok", "is-prev-bad");
            if (!el.classList.contains("is-filled")) el.style.removeProperty("--bc");
          });
        };
      }

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((score / 120) * 100)) + "%";
    }

    container.onclick = (ev) => {
      const tBtn = ev.target.closest("[data-bb-tray]");
      if (tBtn) {
        const idx = Number(tBtn.dataset.bbTray);
        if (tray[idx]) { selTrayIdx = idx; helpers.playUrl(S.SFX("tap"), true); draw(); }
        return;
      }
      const cBtn = ev.target.closest("[data-bb-r]");
      if (cBtn) { placeSelectedAt(Number(cBtn.dataset.bbR), Number(cBtn.dataset.bbC)); return; }
      const aBtn = ev.target.closest("[data-bb-act]");
      if (!aBtn) return;
      if (aBtn.dataset.bbAct === "restart") initGame();
      else if (aBtn.dataset.bbAct === "new-tray") { refillTray(); helpers.playUrl(S.SFX("cards"), true); draw(); }
      else if (aBtn.dataset.bbAct === "bgm-next") { S.nextGameBgm(helpers); draw(); }
      else if (aBtn.dataset.bbAct === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
    };

    S.setCleanup(() => { S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "arcade");
    initGame();
    S.speakGuideNow(helpers, helpers.t("Xếp khối Block Blast! Chọn một khối màu rồi chạm vào bảng để xếp kín hàng ngang hoặc cột dọc cho nổ tung nhé!", "Pick a block and place it on the board to clear full rows or columns!"), "bb_start");
  }

  // =====================================================================
  // GAME D: 🔢 GHÉP SỐ 2048 THÚ CƯNG TIẾN HÓA (BỐ MẸ & BÉ CÙNG CHƠI!)
  // =====================================================================
  const G2048_STYLE = {
    2:    { bg: "#FEF9C3", fg: "#854D0E", petIdx: 2 },
    4:    { bg: "#FDE047", fg: "#713F12", petIdx: 0 },
    8:    { bg: "#FDBA74", fg: "#7C2D12", petIdx: 1 },
    16:   { bg: "#FB923C", fg: "#FFFFFF", petIdx: 7 },
    32:   { bg: "#F87171", fg: "#FFFFFF", petIdx: 3 },
    64:   { bg: "#EF4444", fg: "#FFFFFF", petIdx: 4 },
    128:  { bg: "#A855F7", fg: "#FFFFFF", petIdx: 8 },
    256:  { bg: "#8B5CF6", fg: "#FFFFFF", petIdx: 9 },
    512:  { bg: "#0EA5E9", fg: "#FFFFFF", petIdx: 5 },
    1024: { bg: "#10B981", fg: "#FFFFFF", petIdx: 6 },
    2048: { bg: "#F59E0B", fg: "#FFFFFF", petIdx: 6 }
  };

  function mount2048(container, helpers) {
    S.cleanup();
    const BEST_KEY = "kidplus-2048-best-v1";
    let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
    let grid = [];
    let score = 0;
    let reached2048 = false;
    let gameOver = false;
    let mergedSet = new Set();

    function spawnTile() {
      const empty = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!grid[r][c]) empty.push([r, c]);
      if (!empty.length) return;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      grid[r][c] = Math.random() < 0.85 ? 2 : 4;
    }

    function canMove() {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (!grid[r][c]) return true;
          if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
          if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
        }
      }
      return false;
    }

    function initGame() {
      grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
      score = 0;
      reached2048 = false;
      gameOver = false;
      mergedSet.clear();
      spawnTile();
      spawnTile();
      draw();
    }

    function slideLine(arr) {
      const nums = arr.filter(Boolean);
      const out = [];
      const mergedIdx = [];
      let gain = 0;
      for (let i = 0; i < nums.length; i++) {
        if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
          const val = nums[i] * 2;
          out.push(val);
          mergedIdx.push(out.length - 1);
          gain += val;
          i += 1;
        } else {
          out.push(nums[i]);
        }
      }
      while (out.length < 4) out.push(0);
      return { out, mergedIdx, gain };
    }

    function move(dir) {
      if (gameOver) return;
      let moved = false;
      let totalGain = 0;
      mergedSet.clear();

      if (dir === "left" || dir === "right") {
        for (let r = 0; r < 4; r++) {
          const row = dir === "right" ? grid[r].slice().reverse() : grid[r].slice();
          const { out, mergedIdx, gain } = slideLine(row);
          const finalRow = dir === "right" ? out.slice().reverse() : out;
          if (finalRow.some((v, i) => v !== grid[r][i])) moved = true;
          grid[r] = finalRow;
          totalGain += gain;
          mergedIdx.forEach((mi) => mergedSet.add(`${r},${dir === "right" ? 3 - mi : mi}`));
        }
      } else {
        for (let c = 0; c < 4; c++) {
          const col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
          const inp = dir === "down" ? col.slice().reverse() : col;
          const { out, mergedIdx, gain } = slideLine(inp);
          const finalCol = dir === "down" ? out.slice().reverse() : out;
          for (let r = 0; r < 4; r++) {
            if (finalCol[r] !== grid[r][c]) moved = true;
            grid[r][c] = finalCol[r];
          }
          totalGain += gain;
          mergedIdx.forEach((mi) => mergedSet.add(`${dir === "down" ? 3 - mi : mi},${c}`));
        }
      }

      if (!moved) return;
      score += totalGain;
      if (score > best) {
        best = score;
        try { localStorage.setItem(BEST_KEY, String(best)); } catch (err) {}
      }
      spawnTile();
      helpers.playUrl(S.SFX(totalGain >= 32 ? "star2" : (totalGain > 0 ? "star1" : "tap")), true);

      if (!reached2048 && grid.some((row) => row.some((v) => v >= 2048))) {
        reached2048 = true;
        S.markLevelDone(helpers.activeId, "kids34_2048", "2048");
        helpers.onPackProgress("kids34_2048", 3, 3);
        helpers.playUrl(S.SFX("hooray"), true);
      }
      if (!canMove()) {
        gameOver = true;
        helpers.playUrl(S.SFX("answer_wrong"), true);
      }
      draw();
    }

    function draw() {
      const { t, esc, assetUrl } = helpers;
      let cellsHtml = "";
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const v = grid[r][c];
          if (!v) {
            cellsHtml += `<div class="g2-cell is-empty"></div>`;
          } else {
            const st = G2048_STYLE[v] || G2048_STYLE[2048];
            const pet = S.BANK.animals[st.petIdx % S.BANK.animals.length];
            const isM = mergedSet.has(`${r},${c}`);
            cellsHtml += `<div class="g2-cell is-val${isM ? " is-merge" : ""}" style="background:${st.bg};color:${st.fg}">
              <img src="${assetUrl(pet.img)}" alt="">
              <b>${v}</b>
            </div>`;
          }
        }
      }

      const overlay = gameOver ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">${score >= 1000 ? "★★★" : "★★☆"}</div>
        <h2>🔢 ${esc(t("Hết nước đi rồi!", "No More Moves!"))}</h2>
        <p>⭐ ${esc(t("Điểm của bạn: ", "Score: "))}<b>${score}</b> · 🏆 ${esc(t("Kỷ lục: ", "Best: "))}<b>${best}</b></p>
        <button class="k34-btn is-primary" data-g2-act="restart">🔄 ${esc(t("Chơi lại ngay!", "Play Again!"))}</button>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🔢 ${esc(t("Ghép Số 2048 Thú Cưng", "2048 Pet Merge"))}</span>
            <span class="k34-badge is-gold">⭐ ${score}</span>
            <span class="k34-badge">🏆 ${esc(t("Kỷ lục:", "Best:"))} ${best}</span>
          </div>
          <div class="k34-top-group">
            ${fgBgmHtml("data-g2-act", helpers)}
            <button class="k34-btn" data-g2-act="restart">🔄 ${esc(t("Ván mới", "New Game"))}</button>
          </div>
        </div>

        <div class="fg-stage-card is-2048">
          <div class="g2-layout">
            <div class="g2-board" id="g2-board">${cellsHtml}</div>
            <div class="g2-pad-col">
              <div class="bb-side-title">🕹️ ${esc(t("Vuốt, dùng phím mũi tên hoặc bấm nút:", "Swipe, use Arrow keys, or tap:"))}</div>
              <div class="g2-dpad">
                <div></div><button class="g2-dir-btn" data-g2-dir="up">⬆️</button><div></div>
                <button class="g2-dir-btn" data-g2-dir="left">⬅️</button><button class="g2-dir-btn" data-g2-dir="down">⬇️</button><button class="g2-dir-btn" data-g2-dir="right">➡️</button>
              </div>
              <div class="bb-tip-box">🐾 ${esc(t("Ghép 2 ô giống nhau (2+2=4, 4+4=8...) để tiến hóa các bạn thú cho tới 2048!", "Merge matching tiles (2+2=4, 4+4=8...) to evolve cute animals up to 2048!"))}</div>
            </div>
          </div>
          ${overlay}
        </div>
      </div>`;

      // Hỗ trợ vuốt cảm ứng trên bàn 2048
      const bEl = container.querySelector("#g2-board");
      if (bEl) {
        let sx = 0, sy = 0;
        bEl.onpointerdown = (ev) => { sx = ev.clientX; sy = ev.clientY; };
        bEl.onpointerup = (ev) => {
          const dx = ev.clientX - sx, dy = ev.clientY - sy;
          if (Math.hypot(dx, dy) < 28) return;
          if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "right" : "left");
          else move(dy > 0 ? "down" : "up");
        };
      }
      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((score / 2048) * 100)) + "%";
    }

    const onKey = (ev) => {
      const k = ev.key;
      if (k === "ArrowLeft" || k === "a" || k === "A") { ev.preventDefault(); move("left"); }
      else if (k === "ArrowRight" || k === "d" || k === "D") { ev.preventDefault(); move("right"); }
      else if (k === "ArrowUp" || k === "w" || k === "W") { ev.preventDefault(); move("up"); }
      else if (k === "ArrowDown" || k === "s" || k === "S") { ev.preventDefault(); move("down"); }
    };
    window.addEventListener("keydown", onKey);

    container.onclick = (ev) => {
      const dBtn = ev.target.closest("[data-g2-dir]");
      if (dBtn) { move(dBtn.dataset.g2Dir); return; }
      const aBtn = ev.target.closest("[data-g2-act]");
      if (aBtn) {
        if (aBtn.dataset.g2Act === "restart") initGame();
        else if (aBtn.dataset.g2Act === "bgm-next") { S.nextGameBgm(helpers); draw(); }
        else if (aBtn.dataset.g2Act === "bgm-toggle") { S.toggleGameBgm(helpers); draw(); }
      }
    };

    S.setCleanup(() => { window.removeEventListener("keydown", onKey); S.stopGameBgm(); container.onclick = null; });
    S.startGameBgm(helpers, "chill");
    initGame();
    S.speakGuideNow(helpers, helpers.t("Ghép số 2048 thú cưng! Hãy vuốt hoặc bấm mũi tên để ghép 2 bạn thú giống nhau lại nhé!", "Slide tiles to merge matching numbers and evolve cute pets to 2048!"), "g2_start");
  }

  // =====================================================================
  // ĐĂNG KÝ 4 TRÒ CHƠI PHỔ BIẾN CẢ NHÀ CÙNG CHƠI VÀO KIDPLUS
  // =====================================================================
  G.registerGame({
    id: "kids34_match3_swap",
    subject: "cungchoi",
    kind: "match3-swap",
    mechanic: "match",
    family: true,
    title: { vi: "Đổi Chỗ Ghép 3 Kim Cương", en: "Candy Jewel Match-3" },
    tag: { vi: "Bố mẹ & Bé · 8 cấp · Nổ chuỗi ⚡💣", en: "Family Hit · 8 Levels" },
    desc: { vi: "Game ghép 3 đổi chỗ kinh điển cực cuốn: ghép 3, 4 tạo Tia Sét ⚡, ghép 5 tạo Bom 💣 với 6 chủ đề Hoa, Thú, Trái cây!", en: "Classic addictive Match-3 swap with Lightning & Bomb power tiles across 6 colorful themes!" },
    bg: "#FCE7F3", cardBg: "#FDF2F8", accent: "#EC4899",
    thumb: "/app/ui/kids34_match3_swap.svg", cursor: "💎"
  }, mountMatch3Swap);

  G.registerGame({
    id: "kids34_onet_connect",
    subject: "cungchoi",
    kind: "onet-connect",
    mechanic: "match",
    family: true,
    title: { vi: "Nối Hình Pikachu Cổ Điển", en: "Classic Onet Connect" },
    tag: { vi: "Huyền thoại · 8 cấp (4×4 → 6×10)", en: "Classic Hit · 8 Levels" },
    desc: { vi: "Game Pikachu nối hình huyền thoại ai cũng mê! Đường tia sáng ≤2 góc rẽ, có cấp dồn trái/rơi xuống và kho 800+ hình!", en: "Legendary Onet Connect puzzle with glowing laser paths, gravity levels, and 800+ crisp pictures!" },
    bg: "#FEF9C3", cardBg: "#FFFBEB", accent: "#F59E0B",
    thumb: "/app/ui/kids34_onet_connect.svg", cursor: "🔗"
  }, mountOnetConnect);

  G.registerGame({
    id: "kids34_block_blast",
    subject: "cungchoi",
    kind: "block-blast",
    mechanic: "puzzle",
    family: true,
    title: { vi: "Xếp Khối Block Blast 8×8", en: "Block Blast 8×8" },
    tag: { vi: "Hot toàn cầu · Xếp hàng nổ combo", en: "Viral Classic · 8×8 Grid" },
    desc: { vi: "Trò xếp gạch Block Blast / Woodoku siêu hot cho cả người lớn lẫn trẻ em — xếp kín hàng ngang hoặc cột dọc để nổ chuỗi ghi kỷ lục!", en: "Addictive 8×8 Block Blast puzzle — clear full rows & columns for explosive combos!" },
    bg: "#DBEAFE", cardBg: "#EFF6FF", accent: "#3B82F6",
    thumb: "/app/ui/kids34_block_blast.svg", cursor: "🧱"
  }, mountBlockBlast);

  G.registerGame({
    id: "kids34_2048",
    subject: "cungchoi",
    kind: "game-2048",
    mechanic: "puzzle",
    family: true,
    title: { vi: "Ghép Số 2048 Thú Cưng", en: "2048 Pet Evolution" },
    tag: { vi: "Trí tuệ kinh điển · 2 → 2048", en: "Brain Classic · 2 → 2048" },
    desc: { vi: "Game 2048 huyền thoại kết hợp tiến hóa các bạn thú siêu đáng yêu — vừa rèn tư duy cho người lớn vừa giúp bé làm quen số!", en: "Legendary 2048 sliding puzzle with adorable evolving animals!" },
    bg: "#FFEDD5", cardBg: "#FFF7ED", accent: "#F97316",
    thumb: "/app/ui/kids34_2048.svg", cursor: "🔢"
  }, mount2048);
})();
