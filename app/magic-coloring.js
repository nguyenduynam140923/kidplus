/* =====================================================================
   KIDPlus — Bộ Trò Chơi Tô Màu Di Chuyển (Bé 3–4 tuổi)
   - CHỌN MÀU: Hộp 12 bút màu rực rỡ (11 màu cơ bản + bút Cầu Vồng 🌈),
     đọc tên màu bằng giọng tiếng Việt có sẵn trong KIDPlus.
   - DI CHUYỂN ĐỂ TÔ: Tô bằng nét cọ mượt khi di chuyển ngón tay / chuột
     (không phải kiểu bấm đổ màu tức thì), tự động giữ nét đẹp bên trong
     viền vùng tô. Hỗ trợ "Lướt chuột là tô" hoặc "Giữ chuột để tô".
   - GỢI Ý VÙNG TÔ (BẬT/TẮT): Làm sáng vùng tiếp theo bằng viền nét đứt
     nhấp nháy + sắc màu gợi ý mờ + nảy ngôi sao ở bút màu tương ứng.
     Bé vẫn có thể tự chọn bất kỳ màu nào hoặc chạm vào vùng bất kỳ!
   - 6 chủ đề × 4 tranh nhiều vùng nét đậm = 24 bức tranh cho bé 3–4 tuổi.
   - 100% offline (file://), vector sắc nét, không lỗi CORS/taint canvas.
   ===================================================================== */
(function () {
  "use strict";

  const COLOR_SND = (en) => `/content/flashcards/tu-lieu/sounds/vi/topics/Colors/${en}.mp3`;
  const TOPIC_SND = (folder, file) => `/content/flashcards/tu-lieu/sounds/vi/topics/${folder}/${file}.mp3`;
  const BOOK_IMG = (file) => `/content/mythuat/tu-lieu/images/coloring/${file}.svg`;
  const SFX = (file) => `/content/chung/tu-lieu/sounds/effect/${file}.mp3`;
  const REAL_ANIMAL_MP3 = (f) => `/content/amnhac/tu-lieu/sounds/effect/music/animals/${f}.mp3`;
  const REAL_MANMADE_MP3 = (f) => `/content/amnhac/tu-lieu/sounds/effect/music/manmade/${f}.mp3`;

  const REAL_CRY_RULES = [
    { re: /cat|mèo/,            mp3: REAL_ANIMAL_MP3("cat"),             cry: "Meo meo! 🐱" },
    { re: /dog|puppy|chó|cún/,  mp3: REAL_ANIMAL_MP3("dog"),             cry: "Gâu gâu! 🐶" },
    { re: /duck|vịt/,           mp3: REAL_ANIMAL_MP3("duck"),            cry: "Quạc quạc! 🦆" },
    { re: /cow|bò/,             mp3: REAL_ANIMAL_MP3("cow"),             cry: "Ụm bòoo! 🐮" },
    { re: /pig|lợn|heo/,        mp3: REAL_ANIMAL_MP3("pig"),             cry: "Ủn ỉn! 🐷" },
    { re: /lion|sư tử/,         mp3: REAL_ANIMAL_MP3("lion"),            cry: "Gầm gừ! 🦁" },
    { re: /tiger|hổ/,           mp3: REAL_ANIMAL_MP3("tiger"),           cry: "Gầm oai! 🐯" },
    { re: /elephant|voi/,       mp3: REAL_ANIMAL_MP3("elephant"),        cry: "Ò eeee! 🐘" },
    { re: /frog|ếch/,           mp3: REAL_ANIMAL_MP3("frog"),            cry: "Ộp ộp! 🐸" },
    { re: /rooster|chicken|gà/, mp3: REAL_ANIMAL_MP3("rooster"),         cry: "Ò ó o! 🐓" },
    { re: /bear|panda|gấu/,     mp3: REAL_ANIMAL_MP3("bear"),            cry: "Gừ ư! 🐻" },
    { re: /monkey|khỉ/,         mp3: REAL_ANIMAL_MP3("monkey"),          cry: "Khẹc khẹc! 🐵" },
    { re: /horse|ngựa/,         mp3: REAL_ANIMAL_MP3("horse"),           cry: "Hí hí! 🐴" },
    { re: /sheep|cừu/,          mp3: REAL_ANIMAL_MP3("sheep"),           cry: "Be be! 🐑" },
    { re: /dolphin|cá heo/,     mp3: REAL_ANIMAL_MP3("dolphin"),         cry: "Chít chít! 🐬" },
    { re: /whale|cá voi/,       mp3: REAL_ANIMAL_MP3("whale"),           cry: "Ù ù đại dương! 🐳" },
    { re: /owl|cú/,             mp3: REAL_ANIMAL_MP3("owl"),             cry: "Hú hú! 🦉" },
    { re: /parrot|vẹt/,         mp3: REAL_ANIMAL_MP3("parrot"),          cry: "Xin chào! 🦜" },
    { re: /bee|ong/,            mp3: REAL_ANIMAL_MP3("bee"),             cry: "Vo ve! 🐝" },
    { re: /bird|chim|rabbit|thỏ/, mp3: REAL_ANIMAL_MP3("bird"),          cry: "Chíp chíp! 🐦" },
    { re: /fire|cứu hỏa/,       mp3: REAL_MANMADE_MP3("Fire truck siren"), cry: "Ò í e cứu hỏa! 🚒" },
    { re: /police|cảnh sát/,    mp3: REAL_MANMADE_MP3("Police car"),     cry: "U í u cảnh sát! 🚓" },
    { re: /ambulance|cấp cứu/,  mp3: REAL_MANMADE_MP3("Ambulance"),      cry: "Ò í e cấp cứu! 🚑" },
    { re: /train|tàu hỏa/,      mp3: REAL_MANMADE_MP3("Train horn"),     cry: "Tu tu xình xịch! 🚂" },
    { re: /helicopter|trực thăng|plane|máy bay|rocket|tên lửa/, mp3: REAL_MANMADE_MP3("Helicopter"), cry: "Vù vù bay cao! ✈️" },
    { re: /boat|ship|thuyền|tàu thủy/, mp3: REAL_MANMADE_MP3("Boat horn"), cry: "Tu tu ra khơi! ⛵" },
    { re: /bicycle|xe đạp/,     mp3: REAL_MANMADE_MP3("Bicycle bell"),   cry: "Kính coong! 🚲" },
    { re: /car|bus|truck|xe|ô tô/, mp3: REAL_MANMADE_MP3("Car horn"),    cry: "Bíp bíp! 🚗" }
  ];

  function resolveRealCryForItem(item) {
    const key = `${item && item.id || ""} ${item && item.vi || ""} ${item && item.en || ""}`.toLowerCase();
    for (const r of REAL_CRY_RULES) {
      if (r.re.test(key)) return r;
    }
    return { mp3: REAL_MANMADE_MP3("Fireworks"), cry: "✨ Đẹp tuyệt vời! 🎨" };
  }

  const PAPER_THEMES = [
    { key: "paper",   icon: "📄", vi: "Giấy trắng",  en: "White" },
    { key: "rainbow", icon: "🌈", vi: "Cầu vồng",    en: "Rainbow" },
    { key: "night",   icon: "🌌", vi: "Đêm sao",     en: "Starry" },
    { key: "meadow",  icon: "🌿", vi: "Đồng cỏ",     en: "Meadow" },
    { key: "gold",    icon: "👑", vi: "Khung vàng",  en: "Gold Frame" }
  ];

  const STICKER_LIST = ["⭐", "💖", "👑", "🦋", "🌸", "🌈", "☀️", "🐾", "🎀", "🎵"];
  const PRAISE_WORDS = ["✨ ĐẸP QUÁ!", "🌟 XUẤT SẮC!", "🎨 HỌA SĨ NHÍ!", "💖 TUYỆT VỜI!", "🌈 SIÊU XINH!"];
  const TOOL_VOICE_KEYS = new Set(["spray", "fill", "watercolor", "marker", "crayon", "glitter"]);

  // Tạo tranh tô màu từ kho SVG nét đen chuyên nghiệp của KIDPlus (hỗ trợ chọn 12 màu + gợi ý 4 vùng tô)
  const svgBookItem = (file, vi, en, hintColor, soundRel) => ({
    id: `book_${file}`.replace(/\s+/g, "_").toLowerCase(),
    vi,
    en,
    svgBook: BOOK_IMG(file),
    defaultHintColor: hintColor || "red",
    sound: soundRel || "",
    regions: [
      { id: "z1", vi: "Góc trên bên trái",  en: "Top-left area",     hintColor: hintColor || "red",    cx: 355, cy: 195, d: "M 180 48 H 480 V 280 H 180 Z" },
      { id: "z2", vi: "Góc trên bên phải",  en: "Top-right area",    hintColor: "yellow",               cx: 605, cy: 195, d: "M 480 48 H 780 V 280 H 480 Z" },
      { id: "z3", vi: "Góc dưới bên trái",  en: "Bottom-left area",  hintColor: "sky",                  cx: 355, cy: 385, d: "M 180 280 H 480 V 512 H 180 Z" },
      { id: "z4", vi: "Góc dưới bên phải",  en: "Bottom-right area", hintColor: "green",                cx: 605, cy: 385, d: "M 480 280 H 780 V 512 H 480 Z" }
    ]
  });

  // Hộp 16 màu tươi sáng + Cầu vồng + Tẩy màu — 100% có giọng đọc tiếng Việt riêng rõ ràng khi chọn!
  const VI_COL_SND = (k) => `/app/voices/vi/mc_col_${k}.mp3`;
  const COLORS = [
    { key: "red",      hex: "#EF4444", vi: "Đỏ",         en: "Red",        sound: VI_COL_SND("red") },
    { key: "orange",   hex: "#F97316", vi: "Cam",        en: "Orange",     sound: VI_COL_SND("orange") },
    { key: "yellow",   hex: "#FACC15", vi: "Vàng",       en: "Yellow",     sound: VI_COL_SND("yellow") },
    { key: "peach",    hex: "#FDBA74", vi: "Vàng kem",   en: "Peach",      sound: VI_COL_SND("peach") },
    { key: "green",    hex: "#22C55E", vi: "Xanh lá",    en: "Green",      sound: VI_COL_SND("green") },
    { key: "mint",     hex: "#2DD4BF", vi: "Xanh ngọc",  en: "Mint",       sound: VI_COL_SND("mint") },
    { key: "sky",      hex: "#38BDF8", vi: "Xanh trời",  en: "Sky blue",   sound: VI_COL_SND("sky") },
    { key: "blue",     hex: "#2563EB", vi: "Xanh dương", en: "Blue",       sound: VI_COL_SND("blue") },
    { key: "purple",   hex: "#A855F7", vi: "Tím",        en: "Purple",     sound: VI_COL_SND("purple") },
    { key: "lavender", hex: "#C084FC", vi: "Tím nhạt",   en: "Lavender",   sound: VI_COL_SND("lavender") },
    { key: "pink",     hex: "#F472B6", vi: "Hồng",       en: "Pink",       sound: VI_COL_SND("pink") },
    { key: "brown",    hex: "#A16207", vi: "Nâu",        en: "Brown",      sound: VI_COL_SND("brown") },
    { key: "silver",   hex: "#94A3B8", vi: "Xám bạc",    en: "Silver",     sound: VI_COL_SND("silver") },
    { key: "dark",     hex: "#334155", vi: "Đen",        en: "Black",      sound: VI_COL_SND("dark") },
    { key: "white",    hex: "#E2E8F0", vi: "Trắng ngọc", en: "Pearl White", sound: VI_COL_SND("white") },
    { key: "rainbow",  hex: "rainbow", vi: "Cầu vồng",   en: "Rainbow",    sound: VI_COL_SND("rainbow") },
    { key: "eraser",   hex: "eraser",  vi: "Tẩy màu",    en: "Eraser",     sound: VI_COL_SND("eraser") }
  ];
  const COLOR_BY_KEY = new Map(COLORS.map((c) => [c.key, c]));

  // Bảng phối màu hài hòa cho Hình Mẫu tự động của các tranh nét đen (svgBook)
  const SAMPLE_PALETTES = {
    red:     ["red", "yellow", "orange", "pink", "sky", "green", "peach", "mint"],
    orange:  ["orange", "yellow", "peach", "brown", "red", "green", "sky", "mint"],
    yellow:  ["yellow", "orange", "peach", "sky", "green", "pink", "red", "mint"],
    green:   ["green", "mint", "yellow", "peach", "sky", "orange", "pink", "brown"],
    sky:     ["sky", "mint", "blue", "yellow", "peach", "pink", "lavender", "silver"],
    blue:    ["blue", "sky", "yellow", "mint", "red", "silver", "orange", "peach"],
    purple:  ["purple", "lavender", "pink", "yellow", "sky", "mint", "peach", "orange"],
    pink:    ["pink", "peach", "lavender", "yellow", "mint", "sky", "red", "purple"],
    brown:   ["brown", "peach", "orange", "yellow", "red", "green", "sky", "silver"],
    dark:    ["silver", "white", "dark", "sky", "red", "yellow", "mint", "pink"],
    rainbow: ["red", "orange", "yellow", "green", "sky", "purple", "pink", "mint"]
  };

  // Icon SVG thùng đổ màu sắc nét (tương thích 100% Windows 10/11, iPad, iPhone, Android!)
  const FILL_ICON_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-3px;flex:0 0 auto"><path d="M5 12c-1.8 2.4-1.8 4.8 0 5.6 1.8-.8 1.8-3.2 0-5.6z" fill="#38BDF8" stroke="#0F172A" stroke-width="1.4"/><g transform="rotate(-32 14 12)"><path d="M8.5 7h11l-1.4 11.2c-.2 1.2-1.6 2-4.1 2s-3.9-.8-4.1-2L8.5 7z" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.1 11.5h9.8l-.8 6.7c-.2 1.2-1.6 2-4.1 2s-3.9-.8-4.1-2l-.8-6.7z" fill="#EC4899"/><ellipse cx="14" cy="7" rx="5.5" ry="2" fill="#EC4899" stroke="#0F172A" stroke-width="1.5"/></g></svg>`;

  // 8 kiểu tô màu & sáng tạo V21.0 — thêm Bút Họa Tiết 🌸 & Dán Sticker 🎀!
  const BRUSH_STYLES = [
    { key: "spray",      icon: "💨",            vi: "Bình xịt kim tuyến", en: "Glitter Spray" },
    { key: "fill",       icon: FILL_ICON_SVG,   vi: "Chạm tô luôn",       en: "Tap to Fill" },
    { key: "watercolor", icon: "🖌️",            vi: "Cọ màu nước",        en: "Watercolor" },
    { key: "marker",     icon: "🖊️",            vi: "Bút dạ mịn",         en: "Marker" },
    { key: "crayon",     icon: "🖍️",            vi: "Bút sáp hạt",        en: "Crayon" },
    { key: "glitter",    icon: "✨",            vi: "Đũa kim tuyến",      en: "Glitter Wand" },
    { key: "pattern",    icon: "🌸",            vi: "Bút họa tiết sao",   en: "Pattern Magic" },
    { key: "sticker",    icon: "🎀",            vi: "Dán Sticker vui",    en: "Sticker Stamp" }
  ];
  const BRUSH_BY_KEY = new Map(BRUSH_STYLES.map((b) => [b.key, b]));

  function makeToolCursorSvg(styleKey, hex, isRainbow, isEraser) {
    const fill = isRainbow ? "url(#mcRbGrad)" : (hex || "#EF4444");
    const defs = `<defs><linearGradient id="mcRbGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EF4444"/><stop offset="28%" stop-color="#FACC15"/><stop offset="56%" stop-color="#22C55E"/><stop offset="82%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>`;
    if (isEraser) {
      return `<svg viewBox="0 0 64 64" width="54" height="54">${defs}
        <g transform="rotate(-35 32 32)">
          <rect x="14" y="18" width="36" height="28" rx="7" fill="#F472B6" stroke="#1E293B" stroke-width="3"/>
          <rect x="32" y="18" width="18" height="28" rx="5" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
          <rect x="18" y="22" width="10" height="5" rx="2.5" fill="#FFFFFF" opacity="0.65"/>
        </g>
      </svg>`;
    }
    if (styleKey === "fill") {
      return `<svg viewBox="0 0 64 64" width="58" height="58">${defs}
        <!-- Giọt sơn + ngôi sao ngay đầu mũi đổ màu -->
        <path d="M12 22 C7 30 7 38 12 40 C17 38 17 30 12 22 Z" fill="${fill}" stroke="#1E293B" stroke-width="2.2"/>
        <circle cx="9.5" cy="31" r="1.8" fill="#FFFFFF" opacity="0.8"/>
        <path d="M18 11 L19.6 14.2 L23 15.8 L19.6 17.4 L18 20.6 L16.4 17.4 L13 15.8 L16.4 14.2 Z" fill="#FDE047"/>
        <!-- Thùng sơn nghiêng dễ thương -->
        <g transform="translate(8,4) rotate(-36 30 30)">
          <path d="M18 18 L44 18 L40 46 C39.5 49 36.5 51 31 51 C25.5 51 22.5 49 22 46 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M19.5 28 L42.5 28 L40 46 C39.5 49 36.5 51 31 51 C25.5 51 22.5 49 22 46 Z" fill="${fill}"/>
          <ellipse cx="31" cy="18" rx="13" ry="4.5" fill="${fill}" stroke="#1E293B" stroke-width="2.6"/>
          <path d="M19 18 C19 8 43 8 43 18" fill="none" stroke="#64748B" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      </svg>`;
    }
    if (styleKey === "spray") {
      return `<svg viewBox="0 0 64 64" width="58" height="58">${defs}
        <!-- Hạt sương màu + kim tuyến lấp lánh phun ra ngay đầu vòi -->
        <circle cx="9" cy="11" r="3.4" fill="${fill}" opacity="0.92"/>
        <circle cx="16" cy="7" r="2.2" fill="#FACC15" opacity="0.95"/>
        <circle cx="6" cy="18" r="2.2" fill="#FFFFFF" opacity="0.95"/>
        <path d="M14 14 L15.5 17 L18.5 18.5 L15.5 20 L14 23 L12.5 20 L9.5 18.5 L12.5 17 Z" fill="#FDE047"/>
        <!-- Thân bình xịt màu 3D dễ thương nghiêng 32 độ -->
        <g transform="translate(8,8) rotate(-32 28 28)">
          <rect x="17" y="20" width="24" height="32" rx="7" fill="${fill}" stroke="#1E293B" stroke-width="2.8"/>
          <path d="M19 20 C19 13 39 13 39 20 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.6"/>
          <rect x="24" y="7" width="10" height="8" rx="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
          <circle cx="27" cy="11" r="1.8" fill="#1E293B"/>
          <rect x="21" y="25" width="4.5" height="21" rx="2.2" fill="#FFFFFF" opacity="0.45"/>
          <circle cx="30" cy="36" r="5.5" fill="#FFFFFF" opacity="0.88"/>
          <circle cx="30" cy="36" r="3" fill="${fill}"/>
        </g>
      </svg>`;
    }
    if (styleKey === "watercolor") {
      return `<svg viewBox="0 0 64 64" width="56" height="56">${defs}
        <g transform="rotate(-42 32 32)">
          <path d="M10 32 C10 24 20 22 24 27 L24 37 C20 42 10 40 10 32 Z" fill="${fill}" stroke="#1E293B" stroke-width="2.6"/>
          <rect x="24" y="26" width="9" height="12" rx="2" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.5"/>
          <rect x="33" y="27" width="25" height="10" rx="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
          <rect x="36" y="29.5" width="18" height="2.6" rx="1.3" fill="#FEF08A" opacity="0.75"/>
        </g>
      </svg>`;
    }
    if (styleKey === "sticker") {
      const stk = (magicStore && magicStore.selectedSticker) ? magicStore.selectedSticker : "⭐";
      return `<div class="mc-cursor-sticker">${stk}</div>`;
    }
    if (styleKey === "pattern") {
      return `<svg viewBox="0 0 64 64" width="56" height="56">${defs}
        <g transform="rotate(-38 32 32)">
          <rect x="20" y="23" width="34" height="18" rx="6" fill="${fill}" stroke="#1E293B" stroke-width="2.6"/>
          <circle cx="29" cy="32" r="3.4" fill="#FFFFFF"/><circle cx="38" cy="28" r="2.6" fill="#FEF08A"/><circle cx="44" cy="35" r="3" fill="#FBCFE8"/>
          <path d="M12 22 L15 29 L22 32 L15 35 L12 42 L9 35 L2 32 L9 29 Z" fill="#FDE047" stroke="#1E293B" stroke-width="2"/>
        </g>
      </svg>`;
    }
    if (styleKey === "glitter") {
      return `<svg viewBox="0 0 64 64" width="56" height="56">${defs}
        <line x1="22" y1="22" x2="54" y2="54" stroke="#F472B6" stroke-width="7" stroke-linecap="round"/>
        <line x1="22" y1="22" x2="54" y2="54" stroke="#FEF08A" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>
        <path d="M18 4 L22 14 L32 16 L24 23 L26 33 L18 28 L10 33 L12 23 L4 16 L14 14 Z" fill="${fill}" stroke="#FEF08A" stroke-width="2.4"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 64 64" width="56" height="56">${defs}
      <g transform="rotate(-42 32 32)">
        <polygon points="8,32 20,24 20,40" fill="${fill}" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="20" y="23" width="34" height="18" rx="6" fill="${fill}" stroke="#1E293B" stroke-width="2.8"/>
        <rect x="26" y="23" width="16" height="18" fill="#FFFFFF" opacity="0.82"/>
        <rect x="29" y="23" width="3" height="18" fill="#1E293B" opacity="0.35"/>
        <rect x="36" y="23" width="3" height="18" fill="#1E293B" opacity="0.35"/>
        <rect x="22" y="26" width="28" height="3.2" rx="1.6" fill="#FFFFFF" opacity="0.45"/>
      </g>
    </svg>`;
  }

  // Helpers tạo SVG path chuẩn trong hệ tọa độ 960x560
  const circlePath = (cx, cy, r) =>
    `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;

  const ellipsePath = (cx, cy, rx, ry) =>
    `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;

  const rrectPath = (x, y, w, h, r) => {
    const rr = Math.min(r, w / 2, h / 2);
    return `M ${x + rr} ${y} H ${x + w - rr} Q ${x + w} ${y} ${x + w} ${y + rr} V ${y + h - rr} Q ${x + w} ${y + h} ${x + w - rr} ${y + h} H ${x + rr} Q ${x} ${y + h} ${x} ${y + h - rr} V ${y + rr} Q ${x} ${y} ${x + rr} ${y} Z`;
  };

  const arcBandPath = (cx, cy, rOuter, rInner) =>
    `M ${cx - rOuter} ${cy} A ${rOuter} ${rOuter} 0 0 1 ${cx + rOuter} ${cy} L ${cx + rInner} ${cy} A ${rInner} ${rInner} 0 0 0 ${cx - rInner} ${cy} Z`;

  // Vẽ khuôn mặt cười dễ thương cho tranh thiếu nhi 3-4 tuổi
  function drawCuteFace(ctx, x, y, spread, scale) {
    const s = scale || 1;
    ctx.save();
    // Mắt trái & phải
    ctx.fillStyle = "#1E293B";
    ctx.beginPath();
    ctx.arc(x - spread, y, 10 * s, 0, Math.PI * 2);
    ctx.arc(x + spread, y, 10 * s, 0, Math.PI * 2);
    ctx.fill();
    // Ánh mắt trắng
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(x - spread - 3 * s, y - 3 * s, 3.5 * s, 0, Math.PI * 2);
    ctx.arc(x + spread - 3 * s, y - 3 * s, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
    // Má hồng
    ctx.fillStyle = "rgba(244, 114, 182, 0.45)";
    ctx.beginPath();
    ctx.ellipse(x - spread - 16 * s, y + 14 * s, 12 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + spread + 16 * s, y + 14 * s, 12 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    // Miệng cười
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 5 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y + 10 * s, 18 * s, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  // ===================================================================
  // BỘ 6 CHỦ ĐỀ × 4 TRANH NHIỀU VÙNG NÉT ĐẬM CHO BÉ 3–4 TUỔI (24 TRANH)
  // ===================================================================
  const PACKS = [
    // ---------- 1. ĐỘNG VẬT ĐÁNG YÊU ----------
    {
      id: "mythuat_magic_animals_34",
      title: { vi: "Tô màu Động vật", en: "Cute Animals Coloring" },
      tag: { vi: "Động vật", en: "Animals" },
      desc: {
        vi: "Chọn bút màu và di tay tô chú vịt, mèo con, gấu bông và thỏ xinh theo gợi ý từng vùng!",
        en: "Pick crayons and brush-color cute ducks, cats, bears, and bunnies!"
      },
      bg: "#E9FCEF",
      cardBg: "#F3FFF6",
      accent: "#22C55E",
      thumb: "/app/ui/magic_pack_animals.svg",
      cursor: "🐾",
      doneSfx: SFX("hooray"),
      items: [
        {
          id: "duck",
          vi: "Chú vịt con",
          en: "Little Duck",
          sound: TOPIC_SND("Farm Animals", "duck"),
          regions: [
            { id: "feet", vi: "Đôi chân vịt", en: "Duck feet", hintColor: "orange", cx: 480, cy: 486,
              d: rrectPath(385, 455, 78, 46, 22) + " " + rrectPath(495, 455, 78, 46, 22) },
            { id: "body", vi: "Thân vịt", en: "Duck body", hintColor: "yellow", cx: 490, cy: 365,
              d: "M 320 355 C 320 270 430 255 545 270 C 640 282 700 325 695 390 C 690 450 610 472 480 472 C 365 472 320 425 320 355 Z" },
            { id: "head", vi: "Đầu vịt", en: "Duck head", hintColor: "yellow", cx: 360, cy: 205,
              d: circlePath(360, 205, 102) },
            { id: "beak", vi: "Chiếc mỏ", en: "Duck beak", hintColor: "orange", cx: 245, cy: 222,
              d: "M 272 194 C 218 190 198 214 205 234 C 214 256 268 258 292 240 Z" },
            { id: "wing", vi: "Cánh vịt", en: "Duck wing", hintColor: "orange", cx: 515, cy: 365,
              d: "M 425 340 C 460 302 585 315 612 368 C 580 420 450 422 425 340 Z" }
          ],
          details(ctx) {
            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.arc(332, 188, 12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.arc(328, 184, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "rgba(244,114,182,0.5)";
            ctx.beginPath(); ctx.ellipse(355, 224, 16, 10, 0, 0, Math.PI * 2); ctx.fill();
          }
        },
        {
          id: "cat",
          vi: "Chú mèo con",
          en: "Cute Kitten",
          sound: TOPIC_SND("Farm Animals", "cat"),
          regions: [
            { id: "tail", vi: "Đuôi mèo", en: "Cat tail", hintColor: "orange", cx: 682, cy: 390,
              d: "M 590 430 C 668 445 735 395 725 322 C 718 282 678 286 680 326 C 682 372 640 395 588 392 Z" },
            { id: "ears", vi: "Đôi tai mèo", en: "Cat ears", hintColor: "pink", cx: 480, cy: 112,
              d: "M 355 182 L 348 76 L 435 128 Z M 605 182 L 612 76 L 525 128 Z" },
            { id: "body", vi: "Thân mèo", en: "Cat body", hintColor: "orange", cx: 480, cy: 405,
              d: ellipsePath(480, 412, 125, 108) },
            { id: "head", vi: "Mặt mèo", en: "Cat face", hintColor: "orange", cx: 480, cy: 215,
              d: ellipsePath(480, 215, 134, 108) },
            { id: "bow", vi: "Chiếc nơ xinh", en: "Bow", hintColor: "red", cx: 480, cy: 325,
              d: "M 480 325 L 424 296 L 424 354 Z M 480 325 L 536 296 L 536 354 Z " + circlePath(480, 325, 18) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 205, 44, 1);
            ctx.fillStyle = "#F472B6";
            ctx.beginPath(); ctx.moveTo(470, 224); ctx.lineTo(490, 224); ctx.lineTo(480, 236); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4; ctx.lineCap = "round";
            [[360,215,310,206],[360,232,312,238],[600,215,650,206],[600,232,648,238]].forEach(([x1,y1,x2,y2]) => {
              ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
            });
          }
        },
        {
          id: "bear",
          vi: "Chú gấu bông",
          en: "Teddy Bear",
          sound: TOPIC_SND("Wild Animals", "bear"),
          regions: [
            { id: "ears", vi: "Đôi tai gấu", en: "Bear ears", hintColor: "brown", cx: 480, cy: 112,
              d: circlePath(366, 122, 50) + " " + circlePath(594, 122, 50) },
            { id: "limbs", vi: "Tay & chân gấu", en: "Arms & feet", hintColor: "brown", cx: 480, cy: 405,
              d: ellipsePath(325, 365, 58, 38) + " " + ellipsePath(635, 365, 58, 38) + " " + ellipsePath(395, 485, 54, 38) + " " + ellipsePath(565, 485, 54, 38) },
            { id: "body", vi: "Thân gấu", en: "Bear body", hintColor: "brown", cx: 480, cy: 398,
              d: ellipsePath(480, 398, 122, 112) },
            { id: "belly", vi: "Bụng gấu", en: "Bear belly", hintColor: "yellow", cx: 480, cy: 408,
              d: ellipsePath(480, 408, 72, 74) },
            { id: "head", vi: "Mặt gấu", en: "Bear face", hintColor: "brown", cx: 480, cy: 205,
              d: circlePath(480, 205, 115) }
          ],
          details(ctx) {
            ctx.fillStyle = "#FEF3C7";
            ctx.beginPath(); ctx.ellipse(480, 236, 44, 34, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4; ctx.stroke();
            drawCuteFace(ctx, 480, 194, 42, 0.95);
            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.ellipse(480, 224, 14, 10, 0, 0, Math.PI * 2); ctx.fill();
          }
        },
        {
          id: "rabbit",
          vi: "Chú thỏ xinh",
          en: "Cute Bunny",
          sound: TOPIC_SND("Wild Animals", "rabbit"),
          regions: [
            { id: "ears", vi: "Đôi tai dài", en: "Long ears", hintColor: "pink", cx: 455, cy: 112,
              d: ellipsePath(388, 122, 34, 92) + " " + ellipsePath(496, 122, 34, 92) },
            { id: "body", vi: "Thân thỏ", en: "Bunny body", hintColor: "white", cx: 442, cy: 415,
              d: ellipsePath(442, 415, 118, 104) },
            { id: "head", vi: "Mặt thỏ", en: "Bunny face", hintColor: "white", cx: 442, cy: 245,
              d: ellipsePath(442, 245, 114, 96) },
            { id: "carrot", vi: "Củ cà rốt", en: "Carrot", hintColor: "orange", cx: 650, cy: 385,
              d: "M 596 318 C 638 296 686 318 696 356 L 635 488 C 625 504 606 502 600 484 L 585 352 C 583 336 588 323 596 318 Z" },
            { id: "leaf", vi: "Lá cà rốt", en: "Carrot leaves", hintColor: "green", cx: 658, cy: 274,
              d: "M 638 312 C 605 268 625 232 652 252 C 668 218 708 232 688 272 C 722 268 725 306 678 316 Z" }
          ],
          details(ctx) {
            drawCuteFace(ctx, 442, 238, 38, 0.95);
            ctx.fillStyle = "#F472B6";
            ctx.beginPath(); ctx.ellipse(442, 255, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
          }
        },
        {
          id: "elephant_cute",
          vi: "Chú voi con phun nước",
          en: "Baby Elephant",
          sound: TOPIC_SND("Wild Animals", "elephant"),
          regions: [
            { id: "ears", vi: "Đôi tai voi to", en: "Big ears", hintColor: "sky", cx: 318, cy: 235,
              d: ellipsePath(318, 235, 92, 112) + " " + ellipsePath(642, 235, 92, 112) },
            { id: "body", vi: "Thân chú voi", en: "Elephant body", hintColor: "sky", cx: 480, cy: 408,
              d: ellipsePath(480, 408, 134, 108) },
            { id: "belly", vi: "Bụng voi xinh", en: "Belly", hintColor: "peach", cx: 480, cy: 422,
              d: ellipsePath(480, 422, 76, 68) },
            { id: "head", vi: "Đầu chú voi", en: "Elephant head", hintColor: "sky", cx: 480, cy: 230,
              d: circlePath(480, 230, 116) },
            { id: "trunk", vi: "Chiếc vòi dài", en: "Elephant trunk", hintColor: "blue", cx: 480, cy: 332,
              d: "M 454 260 C 452 330 462 378 518 378 C 546 378 552 346 525 342 C 504 340 502 315 506 260 Z" },
            { id: "spray", vi: "Tia nước mát", en: "Water splash", hintColor: "mint", cx: 588, cy: 312,
              d: circlePath(574, 326, 22) + " " + circlePath(608, 294, 24) + " " + circlePath(626, 336, 18) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 212, 46, 0.95);
          }
        },
        {
          id: "lion_cute",
          vi: "Chú sư tử bờm nắng",
          en: "Sunny Lion",
          sound: TOPIC_SND("Wild Animals", "lion"),
          regions: [
            { id: "tail", vi: "Đuôi sư tử", en: "Lion tail", hintColor: "orange", cx: 668, cy: 410,
              d: "M 578 430 C 642 444 694 405 688 355 C 685 335 662 338 662 360 C 660 390 628 408 576 400 Z" },
            { id: "mane", vi: "Bờm sư tử rực rỡ", en: "Fluffy mane", hintColor: "orange", cx: 480, cy: 210,
              d: circlePath(480, 210, 148) },
            { id: "ears", vi: "Đôi tai tròn", en: "Round ears", hintColor: "yellow", cx: 382, cy: 112,
              d: circlePath(384, 118, 36) + " " + circlePath(576, 118, 36) },
            { id: "body", vi: "Thân sư tử", en: "Lion body", hintColor: "yellow", cx: 480, cy: 416,
              d: ellipsePath(480, 418, 116, 102) },
            { id: "belly", vi: "Bụng kem ấm", en: "Warm belly", hintColor: "peach", cx: 480, cy: 428,
              d: ellipsePath(480, 428, 66, 62) },
            { id: "face", vi: "Khuôn mặt sư tử", en: "Lion face", hintColor: "yellow", cx: 480, cy: 215,
              d: circlePath(480, 215, 104) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 206, 42, 0.98);
            ctx.fillStyle = "#B45309";
            ctx.beginPath(); ctx.moveTo(466, 224); ctx.lineTo(494, 224); ctx.lineTo(480, 240); ctx.closePath(); ctx.fill();
          }
        },
        {
          id: "frog_cute",
          vi: "Chú ếch xanh lá sen",
          en: "Happy Frog",
          sound: TOPIC_SND("Wild Animals", "frog"),
          regions: [
            { id: "pad", vi: "Chiếc lá sen lớn", en: "Lily pad", hintColor: "mint", cx: 480, cy: 472,
              d: ellipsePath(480, 472, 265, 58) },
            { id: "eyes", vi: "Hai bầu mắt ếch", en: "Frog eyes", hintColor: "green", cx: 480, cy: 132,
              d: circlePath(395, 134, 52) + " " + circlePath(565, 134, 52) },
            { id: "body", vi: "Thân chú ếch", en: "Frog body", hintColor: "green", cx: 480, cy: 325,
              d: ellipsePath(480, 326, 178, 148) },
            { id: "belly", vi: "Bụng vàng tươi", en: "Yellow belly", hintColor: "yellow", cx: 480, cy: 378,
              d: ellipsePath(480, 378, 110, 76) },
            { id: "crown", vi: "Vương miện hoàng tử", en: "Tiny crown", hintColor: "yellow", cx: 480, cy: 84,
              d: "M 436 124 L 444 68 L 468 96 L 480 58 L 492 96 L 516 68 L 524 124 Z" }
          ],
          details(ctx) {
            [395, 565].forEach((ex) => {
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex, 134, 30, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(ex, 134, 15, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex - 5, 128, 5, 0, Math.PI * 2); ctx.fill();
            });
            ctx.fillStyle = "rgba(244,114,182,0.5)";
            ctx.beginPath(); ctx.ellipse(362, 245, 22, 13, 0, 0, Math.PI * 2); ctx.ellipse(598, 245, 22, 13, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 6; ctx.lineCap = "round";
            ctx.beginPath(); ctx.arc(480, 232, 56, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
          }
        },
        {
          id: "panda_cute",
          vi: "Gấu trúc ôm tre xanh",
          en: "Bamboo Panda",
          sound: TOPIC_SND("Wild Animals", "panda"),
          regions: [
            { id: "ears", vi: "Đôi tai đen", en: "Panda ears", hintColor: "dark", cx: 365, cy: 112,
              d: circlePath(366, 118, 46) + " " + circlePath(594, 118, 46) },
            { id: "limbs", vi: "Tay & chân đen", en: "Arms & legs", hintColor: "dark", cx: 345, cy: 390,
              d: ellipsePath(345, 368, 58, 36) + " " + ellipsePath(615, 368, 58, 36) + " " + ellipsePath(395, 482, 54, 38) + " " + ellipsePath(565, 482, 54, 38) },
            { id: "body", vi: "Bụng gấu trắng", en: "White belly", hintColor: "white", cx: 480, cy: 405,
              d: ellipsePath(480, 405, 120, 108) },
            { id: "head", vi: "Mặt gấu trúc", en: "Panda face", hintColor: "white", cx: 480, cy: 215,
              d: ellipsePath(480, 215, 126, 108) },
            { id: "patches", vi: "Quầng mắt đáng yêu", en: "Eye patches", hintColor: "dark", cx: 425, cy: 205,
              d: ellipsePath(424, 205, 32, 26) + " " + ellipsePath(536, 205, 32, 26) },
            { id: "bamboo", vi: "Cành tre xanh", en: "Green bamboo", hintColor: "green", cx: 695, cy: 300,
              d: rrectPath(676, 118, 28, 368, 10) + " M 704 205 C 748 175 782 195 752 232 Z M 676 285 C 632 252 608 278 642 308 Z" }
          ],
          details(ctx) {
            [424, 536].forEach((ex) => {
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex, 202, 11, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(ex, 202, 5, 0, Math.PI * 2); ctx.fill();
            });
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.ellipse(480, 232, 15, 10, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5; ctx.lineCap = "round";
            ctx.beginPath(); ctx.arc(480, 240, 18, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
          }
        },
        {
          id: "pig_cute",
          vi: "Chú heo hồng mũi tròn",
          en: "Rosy Piggy",
          sound: TOPIC_SND("Farm Animals", "pig"),
          regions: [
            { id: "ears", vi: "Đôi tai heo", en: "Pig ears", hintColor: "pink", cx: 368, cy: 116,
              d: "M 358 178 C 325 112 365 76 426 122 Z M 602 178 C 635 112 595 76 534 122 Z" },
            { id: "body", vi: "Thân chú heo", en: "Pig body", hintColor: "pink", cx: 480, cy: 408,
              d: ellipsePath(480, 408, 134, 110) },
            { id: "head", vi: "Mặt heo hồng", en: "Pig face", hintColor: "pink", cx: 480, cy: 222,
              d: circlePath(480, 222, 116) },
            { id: "snout", vi: "Chiếc mũi tròn", en: "Pig snout", hintColor: "peach", cx: 480, cy: 245,
              d: ellipsePath(480, 245, 52, 34) },
            { id: "overalls", vi: "Yếm xanh xinh", en: "Cute overalls", hintColor: "sky", cx: 480, cy: 438,
              d: rrectPath(388, 376, 184, 128, 36) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 194, 46, 0.9);
            ctx.fillStyle = "#9D174D";
            ctx.beginPath(); ctx.ellipse(462, 245, 9, 13, 0, 0, Math.PI * 2); ctx.ellipse(498, 245, 9, 13, 0, 0, Math.PI * 2); ctx.fill();
          }
        },
        {
          id: "penguin_cute",
          vi: "Chim cánh cụt khăn đỏ",
          en: "Winter Penguin",
          sound: "",
          regions: [
            { id: "wings", vi: "Đôi cánh cụt", en: "Flippers", hintColor: "dark", cx: 332, cy: 342,
              d: ellipsePath(335, 345, 42, 92) + " " + ellipsePath(625, 345, 42, 92) },
            { id: "feet", vi: "Đôi chân cam", en: "Penguin feet", hintColor: "orange", cx: 480, cy: 500,
              d: ellipsePath(425, 498, 48, 26) + " " + ellipsePath(535, 498, 48, 26) },
            { id: "body", vi: "Áo khoác đen", en: "Penguin body", hintColor: "dark", cx: 480, cy: 310,
              d: ellipsePath(480, 310, 146, 186) },
            { id: "belly", vi: "Bụng & mặt trắng", en: "White belly", hintColor: "white", cx: 480, cy: 348,
              d: ellipsePath(480, 365, 102, 122) + " " + ellipsePath(480, 212, 96, 76) },
            { id: "scarf", vi: "Khăn choàng đỏ ấm", en: "Warm scarf", hintColor: "red", cx: 480, cy: 292,
              d: rrectPath(358, 268, 244, 44, 22) + " " + rrectPath(515, 294, 46, 104, 16) },
            { id: "beak", vi: "Chiếc mỏ xinh", en: "Beak", hintColor: "orange", cx: 480, cy: 236,
              d: "M 452 222 H 508 L 480 258 Z" }
          ],
          details(ctx) {
            [436, 524].forEach((ex) => {
              ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(ex, 198, 12, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex - 4, 194, 4, 0, Math.PI * 2); ctx.fill();
            });
            ctx.fillStyle = "rgba(244,114,182,0.5)";
            ctx.beginPath(); ctx.ellipse(410, 224, 15, 9, 0, 0, Math.PI * 2); ctx.ellipse(550, 224, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
          }
        },
        {
          id: "owl_cute",
          vi: "Cú mèo thông thái",
          en: "Wise Owl",
          sound: "",
          regions: [
            { id: "wings", vi: "Đôi cánh cú", en: "Owl wings", hintColor: "purple", cx: 318, cy: 332,
              d: ellipsePath(322, 336, 52, 108) + " " + ellipsePath(638, 336, 52, 108) },
            { id: "ears", vi: "Chỏm tai nhọn", en: "Ear tufts", hintColor: "purple", cx: 382, cy: 108,
              d: "M 358 176 L 348 76 L 434 128 Z M 602 176 L 612 76 L 526 128 Z" },
            { id: "body", vi: "Thân cú mèo", en: "Owl body", hintColor: "lavender", cx: 480, cy: 312,
              d: ellipsePath(480, 315, 156, 186) },
            { id: "belly", vi: "Lông bụng sáng", en: "Belly feathers", hintColor: "peach", cx: 480, cy: 388,
              d: ellipsePath(480, 392, 102, 94) },
            { id: "eyes", vi: "Cặp mắt tròn to", en: "Big eyes", hintColor: "yellow", cx: 480, cy: 225,
              d: circlePath(420, 225, 58) + " " + circlePath(540, 225, 58) },
            { id: "beak", vi: "Chiếc mỏ vàng", en: "Beak", hintColor: "orange", cx: 480, cy: 274,
              d: "M 458 256 H 502 L 480 298 Z" }
          ],
          details(ctx) {
            [420, 540].forEach((ex) => {
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex, 225, 36, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(ex, 225, 18, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex - 6, 218, 6, 0, Math.PI * 2); ctx.fill();
            });
          }
        },
        {
          id: "giraffe_cute",
          vi: "Hươu cao cổ đốm nâu",
          en: "Friendly Giraffe",
          sound: TOPIC_SND("Wild Animals", "giraffe"),
          regions: [
            { id: "horns", vi: "Cặp sừng xinh", en: "Ossicones", hintColor: "brown", cx: 480, cy: 76,
              d: rrectPath(425, 62, 22, 68, 10) + " " + rrectPath(513, 62, 22, 68, 10) + " " + circlePath(436, 62, 18) + " " + circlePath(524, 62, 18) },
            { id: "ears", vi: "Đôi tai hươu", en: "Giraffe ears", hintColor: "yellow", cx: 368, cy: 146,
              d: ellipsePath(372, 146, 46, 22) + " " + ellipsePath(588, 146, 46, 22) },
            { id: "neck_body", vi: "Cổ dài & thân vàng", en: "Neck & body", hintColor: "yellow", cx: 480, cy: 360,
              d: rrectPath(436, 200, 88, 168, 22) + " " + ellipsePath(480, 424, 142, 92) },
            { id: "head", vi: "Khuôn mặt hươu", en: "Giraffe head", hintColor: "yellow", cx: 480, cy: 168,
              d: ellipsePath(480, 168, 86, 74) },
            { id: "muzzle", vi: "Mõm kem dịu", en: "Muzzle", hintColor: "peach", cx: 480, cy: 204,
              d: ellipsePath(480, 204, 62, 36) },
            { id: "spots", vi: "Đốm nâu đáng yêu", en: "Brown spots", hintColor: "brown", cx: 480, cy: 408,
              d: circlePath(478, 292, 22) + " " + circlePath(412, 405, 28) + " " + circlePath(538, 412, 30) + " " + circlePath(476, 456, 24) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 164, 34, 0.86);
          }
        }
      ]
    },

    // ---------- 2. XE CỘ VUI NHỘN ----------
    {
      id: "mythuat_magic_vehicles_34",
      title: { vi: "Tô màu Xe cộ", en: "Fun Vehicles Coloring" },
      tag: { vi: "Xe cộ", en: "Vehicles" },
      desc: {
        vi: "Di chuyển bút màu tô ô tô con, xe buýt vàng, tàu hỏa và thuyền buồm thật đẹp mắt!",
        en: "Brush-color cars, school buses, trains, and sailboats!"
      },
      bg: "#E0F2FE",
      cardBg: "#F0F9FF",
      accent: "#0EA5E9",
      thumb: "/app/ui/magic_pack_vehicles.svg",
      cursor: "🚗",
      doneSfx: SFX("car engine"),
      items: [
        {
          id: "car",
          vi: "Ô tô con",
          en: "Little Car",
          sound: TOPIC_SND("Vehicles", "car"),
          regions: [
            { id: "roof", vi: "Nóc xe ô tô", en: "Car roof", hintColor: "red", cx: 480, cy: 146,
              d: "M 282 290 L 348 148 Q 370 116 416 116 H 556 Q 602 116 622 148 L 686 290 Z" },
            { id: "windows", vi: "Cửa kính xe", en: "Windows", hintColor: "sky", cx: 412, cy: 222,
              d: rrectPath(358, 174, 110, 92, 20) + " " + rrectPath(494, 174, 116, 92, 20) },
            { id: "body", vi: "Thân xe ô tô", en: "Car body", hintColor: "red", cx: 480, cy: 345,
              d: rrectPath(170, 276, 620, 146, 52) },
            { id: "light", vi: "Đèn xe phía trước", en: "Headlight", hintColor: "yellow", cx: 748, cy: 332,
              d: ellipsePath(752, 336, 30, 24) },
            { id: "wheels", vi: "Hai bánh xe", en: "Wheels", hintColor: "dark", cx: 480, cy: 432,
              d: circlePath(305, 430, 68) + " " + circlePath(655, 430, 68) }
          ],
          details(ctx) {
            [305, 655].forEach((wx) => {
              ctx.fillStyle = "#E2E8F0";
              ctx.beginPath(); ctx.arc(wx, 430, 28, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5; ctx.stroke();
            });
          }
        },
        {
          id: "bus",
          vi: "Xe buýt vui vẻ",
          en: "School Bus",
          sound: TOPIC_SND("Vehicles", "bus"),
          regions: [
            { id: "body", vi: "Thân xe buýt", en: "Bus body", hintColor: "yellow", cx: 480, cy: 280,
              d: rrectPath(155, 130, 650, 290, 48) },
            { id: "windows", vi: "Các cửa sổ", en: "Bus windows", hintColor: "sky", cx: 480, cy: 225,
              d: rrectPath(192, 166, 125, 116, 18) + " " + rrectPath(338, 166, 125, 116, 18) + " " + rrectPath(484, 166, 125, 116, 18) + " " + rrectPath(630, 166, 136, 116, 18) },
            { id: "stripe", vi: "Sọc trang trí", en: "Bus stripe", hintColor: "orange", cx: 480, cy: 336,
              d: rrectPath(162, 316, 636, 34, 14) },
            { id: "wheels", vi: "Bánh xe buýt", en: "Wheels", hintColor: "dark", cx: 480, cy: 425,
              d: circlePath(300, 428, 66) + " " + circlePath(660, 428, 66) }
          ],
          details(ctx) {
            [300, 660].forEach((wx) => {
              ctx.fillStyle = "#E2E8F0";
              ctx.beginPath(); ctx.arc(wx, 428, 26, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5; ctx.stroke();
            });
          }
        },
        {
          id: "train",
          vi: "Đầu tàu hỏa",
          en: "Choo-Choo Train",
          sound: TOPIC_SND("Toys", "toy train"),
          regions: [
            { id: "smoke", vi: "Đám khói tàu", en: "Steam puff", hintColor: "sky", cx: 685, cy: 112,
              d: circlePath(650, 122, 36) + " " + circlePath(700, 102, 44) + " " + circlePath(752, 120, 34) },
            { id: "chimney", vi: "Ống khói", en: "Chimney", hintColor: "yellow", cx: 635, cy: 208,
              d: rrectPath(596, 164, 78, 102, 16) },
            { id: "cabin", vi: "Buồng lái tàu", en: "Train cabin", hintColor: "red", cx: 318, cy: 255,
              d: rrectPath(205, 145, 224, 275, 26) },
            { id: "window", vi: "Cửa sổ buồng lái", en: "Cabin window", hintColor: "sky", cx: 318, cy: 222,
              d: rrectPath(248, 178, 138, 92, 18) },
            { id: "engine", vi: "Thân đầu máy", en: "Engine body", hintColor: "blue", cx: 565, cy: 332,
              d: rrectPath(425, 255, 290, 165, 28) },
            { id: "wheels", vi: "Bánh tàu hỏa", en: "Train wheels", hintColor: "dark", cx: 480, cy: 432,
              d: circlePath(292, 432, 66) + " " + circlePath(488, 438, 56) + " " + circlePath(632, 438, 56) }
          ],
          details(ctx) {
            [[292, 432, 26], [488, 438, 22], [632, 438, 22]].forEach(([wx, wy, r]) => {
              ctx.fillStyle = "#FACC15";
              ctx.beginPath(); ctx.arc(wx, wy, r, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4; ctx.stroke();
            });
          }
        },
        {
          id: "sailboat",
          vi: "Thuyền buồm",
          en: "Sailboat",
          sound: TOPIC_SND("Marine Vehicles", "sailboat"),
          regions: [
            { id: "flag", vi: "Cờ đuôi nheo", en: "Top flag", hintColor: "yellow", cx: 518, cy: 96,
              d: "M 476 66 L 575 94 L 476 122 Z" },
            { id: "sail1", vi: "Cánh buồm lớn", en: "Big sail", hintColor: "red", cx: 572, cy: 245,
              d: "M 484 128 L 690 342 L 484 342 Z" },
            { id: "sail2", vi: "Cánh buồm nhỏ", en: "Small sail", hintColor: "orange", cx: 382, cy: 265,
              d: "M 464 166 L 280 342 L 464 342 Z" },
            { id: "hull", vi: "Thân thuyền", en: "Boat hull", hintColor: "brown", cx: 480, cy: 412,
              d: "M 220 364 H 740 L 668 468 H 292 Z" },
            { id: "sea", vi: "Sóng biển xanh", en: "Ocean waves", hintColor: "sky", cx: 480, cy: 505,
              d: "M 100 468 Q 200 434 295 468 T 485 468 T 675 468 T 860 468 V 538 H 100 Z" }
          ],
          details(ctx) {
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 9; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(474, 66); ctx.lineTo(474, 364); ctx.stroke();
          }
        },
        {
          id: "firetruck",
          vi: "Xe cứu hỏa",
          en: "Fire Truck",
          sound: TOPIC_SND("Specialized Vehicles", "fire truck"),
          regions: [
            { id: "siren", vi: "Đèn còi ưu tiên", en: "Siren light", hintColor: "sky", cx: 642, cy: 138,
              d: rrectPath(612, 110, 62, 46, 18) },
            { id: "ladder", vi: "Thang cứu hỏa", en: "Fire ladder", hintColor: "yellow", cx: 360, cy: 158,
              d: rrectPath(175, 134, 370, 44, 14) },
            { id: "body", vi: "Thân xe cứu hỏa", en: "Fire truck body", hintColor: "red", cx: 475, cy: 300,
              d: rrectPath(165, 178, 630, 240, 36) },
            { id: "window", vi: "Cửa kính lái", en: "Cab window", hintColor: "sky", cx: 688, cy: 256,
              d: rrectPath(618, 206, 142, 102, 20) },
            { id: "wheels", vi: "Bánh xe cứu hỏa", en: "Truck wheels", hintColor: "dark", cx: 480, cy: 425,
              d: circlePath(305, 428, 66) + " " + circlePath(665, 428, 66) }
          ],
          details(ctx) {
            [305, 665].forEach((wx) => {
              ctx.fillStyle = "#E2E8F0"; ctx.beginPath(); ctx.arc(wx, 428, 26, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5; ctx.stroke();
            });
            ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(190, 336); ctx.lineTo(590, 336); ctx.stroke();
          }
        },
        {
          id: "airplane",
          vi: "Máy bay xanh",
          en: "Airplane",
          sound: TOPIC_SND("Vehicles", "airplane"),
          regions: [
            { id: "tail", vi: "Đuôi máy bay", en: "Plane tail", hintColor: "red", cx: 215, cy: 205,
              d: "M 235 280 L 155 156 L 245 162 L 308 264 Z" },
            { id: "wing_top", vi: "Cánh trên", en: "Top wing", hintColor: "yellow", cx: 475, cy: 145,
              d: "M 412 248 L 480 96 L 568 106 L 535 248 Z" },
            { id: "wing_bot", vi: "Cánh dưới", en: "Bottom wing", hintColor: "red", cx: 475, cy: 415,
              d: "M 418 332 L 478 468 L 562 456 L 528 332 Z" },
            { id: "fuselage", vi: "Thân máy bay", en: "Plane body", hintColor: "sky", cx: 485, cy: 290,
              d: "M 192 292 C 192 246 320 228 538 228 C 685 228 790 258 790 296 C 790 336 685 358 538 358 C 320 358 192 338 192 292 Z" },
            { id: "windows", vi: "Cửa sổ máy bay", en: "Windows", hintColor: "yellow", cx: 540, cy: 286,
              d: circlePath(412, 286, 26) + " " + circlePath(496, 286, 26) + " " + circlePath(580, 286, 26) + " " + circlePath(664, 286, 26) }
          ],
          details(ctx) {
            ctx.fillStyle = "rgba(255,255,255,0.4)";
            ctx.beginPath(); ctx.ellipse(728, 278, 22, 12, 0.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      ]
    },

    // ---------- 3. TRÁI CÂY NGON NGỌT ----------
    {
      id: "mythuat_magic_fruits_34",
      title: { vi: "Tô màu Trái cây", en: "Yummy Fruits Coloring" },
      tag: { vi: "Trái cây", en: "Fruits" },
      desc: {
        vi: "Chọn màu đỏ, xanh, vàng, tím để di tay tô quả táo, dưa hấu, dâu tây và chùm nho chín mọng!",
        en: "Pick vibrant colors to brush-paint apples, watermelons, strawberries, and grapes!"
      },
      bg: "#FFF1E6",
      cardBg: "#FFF8F3",
      accent: "#F97316",
      thumb: "/app/ui/magic_pack_fruits.svg",
      cursor: "🍎",
      doneSfx: SFX("clean"),
      items: [
        {
          id: "apple",
          vi: "Quả táo đỏ",
          en: "Red Apple",
          sound: TOPIC_SND("Fruits", "apple"),
          regions: [
            { id: "stem", vi: "Cuống táo", en: "Apple stem", hintColor: "brown", cx: 480, cy: 112,
              d: "M 466 156 Q 470 96 496 66 L 520 82 Q 498 108 494 156 Z" },
            { id: "leaf", vi: "Chiếc lá xanh", en: "Green leaf", hintColor: "green", cx: 585, cy: 112,
              d: "M 498 140 C 530 74 625 66 655 114 C 618 164 538 172 498 140 Z" },
            { id: "body", vi: "Thân quả táo", en: "Apple body", hintColor: "red", cx: 480, cy: 336,
              d: "M 480 175 C 392 132 268 192 268 320 C 268 446 364 516 480 492 C 596 516 692 446 692 320 C 692 192 568 132 480 175 Z" }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 326, 56, 1.15);
            ctx.fillStyle = "rgba(255,255,255,0.45)";
            ctx.beginPath(); ctx.ellipse(354, 262, 22, 42, -0.35, 0, Math.PI * 2); ctx.fill();
          }
        },
        {
          id: "watermelon",
          vi: "Miếng dưa hấu",
          en: "Watermelon Slice",
          sound: TOPIC_SND("Fruits", "watermelon"),
          regions: [
            { id: "rind", vi: "Vỏ xanh bên ngoài", en: "Green rind", hintColor: "green", cx: 480, cy: 465,
              d: "M 185 210 H 775 A 295 295 0 0 1 185 210 Z" },
            { id: "rim", vi: "Viền vỏ nhạt", en: "Light rim", hintColor: "white", cx: 480, cy: 418,
              d: "M 225 210 H 735 A 255 255 0 0 1 225 210 Z" },
            { id: "flesh", vi: "Ruột dưa đỏ ngọt", en: "Sweet red flesh", hintColor: "red", cx: 480, cy: 315,
              d: "M 262 210 H 698 A 218 218 0 0 1 262 210 Z" }
          ],
          details(ctx) {
            ctx.fillStyle = "#1E293B";
            [[360,280],[430,330],[530,330],[600,280],[480,265],[480,365]].forEach(([sx, sy]) => {
              ctx.beginPath(); ctx.ellipse(sx, sy, 8, 13, 0.2, 0, Math.PI * 2); ctx.fill();
            });
            drawCuteFace(ctx, 480, 305, 58, 0.9);
          }
        },
        {
          id: "strawberry",
          vi: "Quả dâu tây",
          en: "Strawberry",
          sound: TOPIC_SND("Fruits", "strawberry"),
          regions: [
            { id: "body", vi: "Thân quả dâu", en: "Strawberry body", hintColor: "red", cx: 480, cy: 345,
              d: "M 480 155 C 335 155 275 255 318 370 C 356 468 432 518 480 518 C 528 518 604 468 642 370 C 685 255 625 155 480 155 Z" },
            { id: "leaves", vi: "Đài lá xanh", en: "Green leaves", hintColor: "green", cx: 480, cy: 150,
              d: "M 480 108 L 542 135 L 622 128 L 568 186 L 525 168 L 480 205 L 435 168 L 392 186 L 338 128 L 418 135 Z" },
            { id: "stem", vi: "Cuống dâu nhỏ", en: "Stem", hintColor: "green", cx: 480, cy: 84,
              d: rrectPath(464, 52, 32, 68, 14) }
          ],
          details(ctx) {
            ctx.fillStyle = "#FEF08A";
            [[365,260],[595,260],[385,355],[575,355],[430,435],[530,435],[480,468]].forEach(([sx, sy]) => {
              ctx.beginPath(); ctx.ellipse(sx, sy, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2; ctx.stroke();
            });
            drawCuteFace(ctx, 480, 325, 48, 1.05);
          }
        },
        {
          id: "grapes",
          vi: "Chùm nho tím",
          en: "Purple Grapes",
          sound: TOPIC_SND("Fruits", "grapes"),
          regions: [
            { id: "stem", vi: "Cuống nho", en: "Stem", hintColor: "brown", cx: 480, cy: 96,
              d: rrectPath(462, 54, 36, 95, 16) },
            { id: "leaf", vi: "Chiếc lá xanh", en: "Grape leaf", hintColor: "green", cx: 590, cy: 118,
              d: "M 495 130 C 542 64 645 68 668 122 C 625 174 535 174 495 130 Z" },
            { id: "top_grapes", vi: "Hàng nho phía trên", en: "Top grapes", hintColor: "purple", cx: 480, cy: 245,
              d: circlePath(385, 232, 58) + " " + circlePath(480, 224, 60) + " " + circlePath(575, 232, 58) },
            { id: "mid_grapes", vi: "Hàng nho ở giữa", en: "Middle grapes", hintColor: "purple", cx: 480, cy: 342,
              d: circlePath(426, 336, 58) + " " + circlePath(534, 336, 58) },
            { id: "bot_grape", vi: "Quả nho dưới cùng", en: "Bottom grape", hintColor: "purple", cx: 480, cy: 438,
              d: circlePath(480, 434, 58) }
          ],
          details(ctx) {
            [[385,232],[480,224],[575,232],[426,336],[534,336],[480,434]].forEach(([gx, gy]) => {
              ctx.fillStyle = "rgba(255,255,255,0.45)";
              ctx.beginPath(); ctx.arc(gx - 18, gy - 18, 11, 0, Math.PI * 2); ctx.fill();
            });
          }
        }
      ]
    },

    // ---------- 4. THIÊN NHIÊN & CẦU VỒNG ----------
    {
      id: "mythuat_magic_rainbow_34",
      title: { vi: "Thiên nhiên & Cầu vồng", en: "Rainbow & Nature" },
      tag: { vi: "Cầu vồng", en: "Nature" },
      desc: {
        vi: "Tập chọn đúng màu cầu vồng 6 sắc, bông hoa tươi, bướm xinh và ngôi nhà nhỏ đáng yêu!",
        en: "Color rainbows, happy flowers, butterflies, and a cozy little house!"
      },
      bg: "#FCE7F3",
      cardBg: "#FFF5FA",
      accent: "#EC4899",
      thumb: "/app/ui/magic_pack_rainbow.svg",
      cursor: "🌈",
      doneSfx: SFX("winsticker"),
      items: [
        {
          id: "rainbow",
          vi: "Cầu vồng rực rỡ",
          en: "Bright Rainbow",
          sound: TOPIC_SND("Weather", "rainbow"),
          regions: [
            { id: "r1", vi: "Dải màu Đỏ", en: "Red arc", hintColor: "red", cx: 480, cy: 120,
              d: arcBandPath(480, 435, 340, 294) },
            { id: "r2", vi: "Dải màu Cam", en: "Orange arc", hintColor: "orange", cx: 480, cy: 168,
              d: arcBandPath(480, 435, 294, 248) },
            { id: "r3", vi: "Dải màu Vàng", en: "Yellow arc", hintColor: "yellow", cx: 480, cy: 214,
              d: arcBandPath(480, 435, 248, 202) },
            { id: "r4", vi: "Dải màu Xanh lá", en: "Green arc", hintColor: "green", cx: 480, cy: 260,
              d: arcBandPath(480, 435, 202, 156) },
            { id: "r5", vi: "Dải màu Xanh dương", en: "Blue arc", hintColor: "sky", cx: 480, cy: 306,
              d: arcBandPath(480, 435, 156, 110) },
            { id: "r6", vi: "Dải màu Tím", en: "Purple arc", hintColor: "purple", cx: 480, cy: 352,
              d: arcBandPath(480, 435, 110, 64) },
            { id: "clouds", vi: "Hai đám mây", en: "Fluffy clouds", hintColor: "white", cx: 225, cy: 445,
              d: circlePath(185, 446, 56) + " " + circlePath(248, 436, 62) + " " + circlePath(305, 452, 48) + " " +
                 circlePath(655, 452, 48) + " " + circlePath(712, 436, 62) + " " + circlePath(775, 446, 56) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 246, 444, 22, 0.65);
            drawCuteFace(ctx, 714, 444, 22, 0.65);
          }
        },
        {
          id: "flower",
          vi: "Bông hoa tươi",
          en: "Happy Flower",
          sound: "",
          regions: [
            { id: "stem", vi: "Thân và chiếc lá", en: "Stem & leaves", hintColor: "green", cx: 480, cy: 365,
              d: rrectPath(462, 290, 36, 130, 14) + " M 462 365 C 392 315 340 342 362 388 C 398 415 445 402 462 375 Z M 498 365 C 568 315 620 342 598 388 C 562 415 515 402 498 375 Z" },
            { id: "pot", vi: "Chậu hoa xinh", en: "Flower pot", hintColor: "orange", cx: 480, cy: 468,
              d: "M 366 410 H 594 L 566 520 H 394 Z" },
            { id: "petals_top", vi: "Cánh hoa phía trên", en: "Top petals", hintColor: "pink", cx: 480, cy: 112,
              d: circlePath(480, 108, 62) + " " + circlePath(375, 165, 62) + " " + circlePath(585, 165, 62) },
            { id: "petals_bot", vi: "Cánh hoa phía dưới", en: "Bottom petals", hintColor: "pink", cx: 480, cy: 280,
              d: circlePath(412, 272, 62) + " " + circlePath(548, 272, 62) },
            { id: "center", vi: "Nhị hoa vàng", en: "Flower center", hintColor: "yellow", cx: 480, cy: 196,
              d: circlePath(480, 196, 70) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 190, 26, 0.85);
          }
        },
        {
          id: "butterfly",
          vi: "Chú bướm xinh",
          en: "Butterfly",
          sound: TOPIC_SND("Insects", "butterfly"),
          regions: [
            { id: "top_wings", vi: "Đôi cánh trên", en: "Top wings", hintColor: "pink", cx: 310, cy: 205,
              d: "M 452 250 C 380 86 172 95 190 238 C 204 316 346 314 452 278 Z M 508 250 C 580 86 788 95 770 238 C 756 316 614 314 508 278 Z" },
            { id: "bot_wings", vi: "Đôi cánh dưới", en: "Bottom wings", hintColor: "yellow", cx: 335, cy: 385,
              d: "M 452 292 C 335 304 222 365 256 446 C 292 512 422 478 456 352 Z M 508 292 C 625 304 738 365 704 446 C 668 512 538 478 504 352 Z" },
            { id: "dots", vi: "Chấm tròn trên cánh", en: "Wing spots", hintColor: "sky", cx: 292, cy: 205,
              d: circlePath(292, 205, 42) + " " + circlePath(668, 205, 42) + " " + circlePath(342, 405, 32) + " " + circlePath(618, 405, 32) },
            { id: "body", vi: "Thân chú bướm", en: "Butterfly body", hintColor: "purple", cx: 480, cy: 295,
              d: ellipsePath(480, 315, 36, 128) + " " + circlePath(480, 168, 42) }
          ],
          details(ctx) {
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 6; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(462, 132); ctx.quadraticCurveTo(432, 72, 406, 86); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(498, 132); ctx.quadraticCurveTo(528, 72, 554, 86); ctx.stroke();
            drawCuteFace(ctx, 480, 166, 16, 0.55);
          }
        },
        {
          id: "house",
          vi: "Ngôi nhà nhỏ",
          en: "Cozy House",
          sound: "",
          regions: [
            { id: "chimney", vi: "Ống khói nhỏ", en: "Chimney", hintColor: "orange", cx: 615, cy: 138,
              d: rrectPath(582, 86, 68, 118, 10) },
            { id: "roof", vi: "Mái nhà đỏ", en: "Roof", hintColor: "red", cx: 480, cy: 175,
              d: "M 480 68 L 732 256 H 228 Z" },
            { id: "wall", vi: "Tường nhà", en: "House walls", hintColor: "yellow", cx: 480, cy: 382,
              d: rrectPath(268, 256, 424, 252, 18) },
            { id: "door", vi: "Cửa chính", en: "Front door", hintColor: "brown", cx: 410, cy: 422,
              d: "M 352 508 V 366 A 58 58 0 0 1 468 366 V 508 Z" },
            { id: "window", vi: "Cửa sổ xanh", en: "Window", hintColor: "sky", cx: 586, cy: 374,
              d: rrectPath(522, 316, 126, 114, 18) }
          ],
          details(ctx) {
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(585, 316); ctx.lineTo(585, 430); ctx.moveTo(522, 373); ctx.lineTo(648, 373); ctx.stroke();
            ctx.fillStyle = "#FACC15";
            ctx.beginPath(); ctx.arc(444, 428, 9, 0, Math.PI * 2); ctx.fill();
            ctx.stroke();
          }
        }
      ]
    },

    // ---------- 5. BIỂN XANH & KHỦNG LONG ----------
    {
      id: "mythuat_magic_ocean_dino_34",
      title: { vi: "Biển xanh & Khủng long", en: "Ocean & Dinosaurs" },
      tag: { vi: "Biển & Khủng long", en: "Ocean & Dino" },
      desc: {
        vi: "Di cọ tô màu chú cá vàng, chú cua đỏ, rùa biển và bạn khủng long nhỏ siêu đáng yêu!",
        en: "Paint cute goldfish, red crabs, sea turtles, and friendly dinosaurs!"
      },
      bg: "#FEF3C7",
      cardBg: "#FFFBEB",
      accent: "#F59E0B",
      thumb: "/app/ui/magic_pack_ocean_dino.svg",
      cursor: "🦕",
      doneSfx: SFX("hooray"),
      items: [
        {
          id: "goldfish",
          vi: "Chú cá vàng",
          en: "Goldfish",
          sound: TOPIC_SND("Aquatic Animals", "goldfish"),
          regions: [
            { id: "tail", vi: "Đuôi cá", en: "Fish tail", hintColor: "yellow", cx: 705, cy: 280,
              d: "M 615 280 C 668 185 772 165 765 235 C 756 266 725 276 710 280 C 725 284 756 294 765 325 C 772 395 668 375 615 280 Z" },
            { id: "fin_top", vi: "Vây trên", en: "Top fin", hintColor: "red", cx: 455, cy: 136,
              d: "M 355 186 C 402 92 528 96 552 192 Z" },
            { id: "fin_bot", vi: "Vây dưới", en: "Bottom fin", hintColor: "yellow", cx: 465, cy: 425,
              d: "M 385 372 C 425 458 522 456 542 372 Z" },
            { id: "body", vi: "Thân chú cá", en: "Fish body", hintColor: "orange", cx: 432, cy: 280,
              d: ellipsePath(432, 280, 208, 128) }
          ],
          details(ctx) {
            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.arc(315, 255, 16, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.arc(310, 249, 6, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 6; ctx.lineCap = "round";
            ctx.beginPath(); ctx.arc(285, 305, 24, 0.1 * Math.PI, 0.75 * Math.PI); ctx.stroke();
          }
        },
        {
          id: "crab",
          vi: "Chú cua đỏ",
          en: "Happy Crab",
          sound: TOPIC_SND("Aquatic Animals", "crab"),
          regions: [
            { id: "legs", vi: "Các chân cua", en: "Crab legs", hintColor: "orange", cx: 480, cy: 445,
              d: rrectPath(215, 365, 125, 32, 16) + " " + rrectPath(240, 422, 120, 32, 16) + " " +
                 rrectPath(620, 365, 125, 32, 16) + " " + rrectPath(600, 422, 120, 32, 16) },
            { id: "claws", vi: "Đôi càng to", en: "Big claws", hintColor: "red", cx: 265, cy: 172,
              d: "M 285 268 C 185 225 182 118 265 112 C 296 112 292 152 268 175 C 312 162 342 186 332 238 Z " +
                 "M 675 268 C 775 225 778 118 695 112 C 664 112 668 152 692 175 C 648 162 618 186 628 238 Z" },
            { id: "shell", vi: "Mai cua đỏ", en: "Crab shell", hintColor: "red", cx: 480, cy: 332,
              d: ellipsePath(480, 336, 192, 122) }
          ],
          details(ctx) {
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 10; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(416, 224); ctx.lineTo(404, 165); ctx.moveTo(544, 224); ctx.lineTo(556, 165); ctx.stroke();
            [404, 556].forEach((ex) => {
              ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ex, 155, 24, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
              ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(ex, 155, 11, 0, Math.PI * 2); ctx.fill();
            });
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(480, 335, 36, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
          }
        },
        {
          id: "turtle",
          vi: "Rùa biển xanh",
          en: "Sea Turtle",
          sound: TOPIC_SND("Aquatic Animals", "sea turtle"),
          regions: [
            { id: "limbs", vi: "Đầu và chân rùa", en: "Head & flippers", hintColor: "green", cx: 265, cy: 295,
              d: circlePath(252, 290, 74) + " " + ellipsePath(380, 442, 68, 38) + " " + ellipsePath(605, 442, 68, 38) },
            { id: "shell", vi: "Mai rùa lớn", en: "Turtle shell", hintColor: "brown", cx: 515, cy: 300,
              d: "M 322 365 C 322 182 435 142 532 142 C 642 142 728 212 728 365 Z" },
            { id: "spots", vi: "Hoa văn trên mai", en: "Shell pattern", hintColor: "yellow", cx: 525, cy: 255,
              d: circlePath(455, 255, 42) + " " + circlePath(595, 255, 42) + " " + circlePath(525, 326, 38) }
          ],
          details(ctx) {
            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.arc(230, 272, 12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.arc(226, 268, 4, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5; ctx.lineCap = "round";
            ctx.beginPath(); ctx.arc(235, 305, 18, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
          }
        },
        {
          id: "dino",
          vi: "Khủng long con",
          en: "Baby Dinosaur",
          sound: TOPIC_SND("Dinosaurs", "diplodocus"),
          regions: [
            { id: "spikes", vi: "Gai lưng khủng long", en: "Back spikes", hintColor: "orange", cx: 520, cy: 175,
              d: "M 412 152 L 456 125 L 444 185 Z M 455 215 L 512 182 L 502 246 Z M 530 245 L 585 205 L 588 268 Z M 618 282 L 668 242 L 672 308 Z" },
            { id: "body", vi: "Thân khủng long", en: "Dino body", hintColor: "green", cx: 470, cy: 335,
              d: "M 255 178 C 255 112 342 98 388 145 C 415 174 422 225 452 248 C 525 230 618 262 678 328 C 722 374 756 392 785 385 C 760 445 685 462 622 448 V 496 H 542 V 452 H 435 V 496 H 355 V 426 C 325 388 320 310 318 258 C 278 248 255 218 255 178 Z" },
            { id: "belly", vi: "Bụng khủng long", en: "Dino belly", hintColor: "yellow", cx: 455, cy: 382,
              d: ellipsePath(475, 378, 86, 54) },
            { id: "spots", vi: "Đốm tròn trên lưng", en: "Dino spots", hintColor: "sky", cx: 575, cy: 318,
              d: circlePath(565, 305, 28) + " " + circlePath(626, 355, 22) }
          ],
          details(ctx) {
            ctx.fillStyle = "#1E293B";
            ctx.beginPath(); ctx.arc(312, 158, 12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.beginPath(); ctx.arc(308, 154, 4, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 5; ctx.lineCap = "round";
            ctx.beginPath(); ctx.arc(294, 194, 20, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
          }
        }
      ]
    },

    // ---------- 6. ĐỒ CHƠI & BÁNH KẸO ----------
    {
      id: "mythuat_magic_starry_34",
      title: { vi: "Đồ chơi & Bánh kẹo", en: "Toys & Sweets" },
      tag: { vi: "Đồ chơi & Bánh", en: "Toys & Sweets" },
      desc: {
        vi: "Tự do chọn sắc màu tươi sáng tô bánh sinh nhật, kem ốc quế, khinh khí cầu và tên lửa!",
        en: "Color birthday cakes, ice cream cones, hot air balloons, and space rockets!"
      },
      bg: "#E0E7FF",
      cardBg: "#EEF2FF",
      accent: "#6366F1",
      thumb: "/app/ui/magic_pack_starry.svg",
      cursor: "🎂",
      doneSfx: SFX("light_bulb"),
      items: [
        {
          id: "cake",
          vi: "Bánh sinh nhật",
          en: "Birthday Cake",
          sound: TOPIC_SND("Foods", "birthday cake"),
          regions: [
            { id: "flame", vi: "Ngọn lửa nến", en: "Candle flame", hintColor: "yellow", cx: 480, cy: 86,
              d: "M 480 48 C 510 78 510 118 480 124 C 450 118 450 78 480 48 Z" },
            { id: "candle", vi: "Cây nến sinh nhật", en: "Candle", hintColor: "sky", cx: 480, cy: 170,
              d: rrectPath(458, 124, 44, 96, 12) },
            { id: "top_tier", vi: "Tầng bánh trên", en: "Top cake tier", hintColor: "pink", cx: 480, cy: 278,
              d: rrectPath(336, 214, 288, 126, 26) },
            { id: "bot_tier", vi: "Tầng bánh dưới", en: "Bottom cake tier", hintColor: "orange", cx: 480, cy: 422,
              d: rrectPath(252, 336, 456, 162, 30) },
            { id: "frosting", vi: "Lớp kem phủ", en: "Sweet frosting", hintColor: "white", cx: 480, cy: 360,
              d: "M 252 360 Q 290 412 332 365 Q 375 415 418 365 Q 460 415 504 365 Q 548 415 592 365 Q 642 415 708 360 V 336 H 252 Z" }
          ],
          details(ctx) {
            ctx.fillStyle = "#EF4444";
            [320, 405, 480, 555, 640].forEach((cx) => {
              ctx.beginPath(); ctx.arc(cx, 442, 11, 0, Math.PI * 2); ctx.fill();
            });
          }
        },
        {
          id: "icecream",
          vi: "Kem ốc quế",
          en: "Ice Cream Cone",
          sound: "",
          regions: [
            { id: "cherry", vi: "Quả anh đào đỏ", en: "Cherry on top", hintColor: "red", cx: 480, cy: 84,
              d: circlePath(480, 88, 34) },
            { id: "scoop1", vi: "Viên kem phía trên", en: "Top scoop", hintColor: "pink", cx: 480, cy: 176,
              d: circlePath(480, 178, 86) },
            { id: "scoop2", vi: "Viên kem phía dưới", en: "Bottom scoop", hintColor: "yellow", cx: 480, cy: 272,
              d: ellipsePath(480, 272, 112, 74) },
            { id: "cone", vi: "Vỏ bánh ốc quế", en: "Waffle cone", hintColor: "orange", cx: 480, cy: 420,
              d: "M 378 318 H 582 L 496 520 Q 480 542 464 520 Z" }
          ],
          details(ctx) {
            ctx.strokeStyle = "rgba(30,41,59,0.45)"; ctx.lineWidth = 4;
            [[402,356,558,356],[424,405,536,405],[446,454,514,454]].forEach(([x1,y1,x2,y2]) => {
              ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
            });
            drawCuteFace(ctx, 480, 176, 30, 0.8);
          }
        },
        {
          id: "balloon",
          vi: "Khinh khí cầu",
          en: "Hot Air Balloon",
          sound: TOPIC_SND("Specialized Vehicles", "hot air balloon"),
          regions: [
            { id: "left", vi: "Múi bên trái", en: "Left stripe", hintColor: "yellow", cx: 365, cy: 215,
              d: "M 480 62 C 332 62 288 188 338 296 C 362 344 398 372 426 382 L 444 382 C 415 292 415 152 480 62 Z" },
            { id: "right", vi: "Múi bên phải", en: "Right stripe", hintColor: "sky", cx: 595, cy: 215,
              d: "M 480 62 C 628 62 672 188 622 296 C 598 344 562 372 534 382 L 516 382 C 545 292 545 152 480 62 Z" },
            { id: "mid", vi: "Múi ở giữa", en: "Center stripe", hintColor: "red", cx: 480, cy: 215,
              d: "M 480 62 C 415 152 415 292 444 382 H 516 C 545 292 545 152 480 62 Z" },
            { id: "basket", vi: "Giỏ mây xinh", en: "Basket", hintColor: "brown", cx: 480, cy: 472,
              d: rrectPath(425, 426, 110, 88, 18) }
          ],
          details(ctx) {
            ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(445, 382); ctx.lineTo(442, 426); ctx.moveTo(515, 382); ctx.lineTo(518, 426); ctx.stroke();
          }
        },
        {
          id: "rocket",
          vi: "Tên lửa vũ trụ",
          en: "Space Rocket",
          sound: "",
          regions: [
            { id: "flame", vi: "Ngọn lửa đẩy", en: "Rocket flame", hintColor: "orange", cx: 480, cy: 488,
              d: "M 432 422 C 418 478 456 525 480 538 C 504 525 542 478 528 422 Z" },
            { id: "fins", vi: "Đôi cánh đuôi", en: "Rocket fins", hintColor: "red", cx: 342, cy: 382,
              d: "M 382 325 L 292 435 L 392 415 Z M 578 325 L 668 435 L 568 415 Z" },
            { id: "body", vi: "Thân tên lửa", en: "Rocket body", hintColor: "sky", cx: 480, cy: 295,
              d: "M 384 185 H 576 C 594 275 584 368 552 426 H 408 C 376 368 366 275 384 185 Z" },
            { id: "nose", vi: "Mũi tên lửa đỏ", en: "Rocket nose", hintColor: "red", cx: 480, cy: 122,
              d: "M 480 48 C 538 88 566 135 576 185 H 384 C 394 135 422 88 480 48 Z" },
            { id: "window", vi: "Cửa sổ tròn", en: "Round window", hintColor: "yellow", cx: 480, cy: 282,
              d: circlePath(480, 282, 54) }
          ],
          details(ctx) {
            ctx.fillStyle = "rgba(255,255,255,0.55)";
            ctx.beginPath(); ctx.arc(462, 264, 14, 0, Math.PI * 2); ctx.fill();
          }
        }
      ]
    },

    // ---------- 7. ĐÈN GIAO THÔNG, ĐƯỜNG XÁ & RAU CỦ QUẢ ----------
    {
      id: "mythuat_magic_traffic_veg_34",
      title: { vi: "Giao thông, Đường xá & Rau củ", en: "Traffic, Roads & Veggies" },
      tag: { vi: "Giao thông & Củ quả", en: "Traffic & Veggies" },
      desc: {
        vi: "Bé vừa tô màu vừa học đèn giao thông đỏ-vàng-xanh, đường phố sang đường, củ cà rốt, bắp ngô, bí ngô và cà chua!",
        en: "Color traffic lights, city crosswalk roads, carrots, corn, pumpkins, and tomatoes!"
      },
      bg: "#CCFBF1",
      cardBg: "#F0FDFA",
      accent: "#14B8A6",
      thumb: "/app/ui/magic_pack_traffic_veg.svg",
      cursor: "🚦",
      doneSfx: SFX("hooray"),
      items: [
        {
          id: "traffic_lights",
          vi: "Đèn giao thông",
          en: "Traffic Lights",
          sound: "",
          regions: [
            { id: "pole", vi: "Cột đèn giao thông", en: "Light pole", hintColor: "dark", cx: 480, cy: 486,
              d: rrectPath(448, 422, 64, 118, 12) },
            { id: "box", vi: "Hộp đèn giao thông", en: "Signal box", hintColor: "dark", cx: 480, cy: 238,
              d: rrectPath(372, 46, 216, 386, 46) },
            { id: "red_light", vi: "Đèn Đỏ (Dừng lại)", en: "Red light (Stop)", hintColor: "red", cx: 480, cy: 126,
              d: circlePath(480, 126, 48) },
            { id: "yellow_light", vi: "Đèn Vàng (Đi chậm)", en: "Yellow light (Slow)", hintColor: "yellow", cx: 480, cy: 240,
              d: circlePath(480, 240, 48) },
            { id: "green_light", vi: "Đèn Xanh (Được đi)", en: "Green light (Go)", hintColor: "green", cx: 480, cy: 354,
              d: circlePath(480, 354, 48) }
          ],
          details(ctx) {
            [126, 240, 354].forEach((ly) => {
              ctx.fillStyle = "rgba(255,255,255,0.4)";
              ctx.beginPath(); ctx.arc(462, ly - 16, 12, 0, Math.PI * 2); ctx.fill();
            });
          }
        },
        {
          id: "city_road",
          vi: "Đường phố & Vạch sang đường",
          en: "Road & Crosswalk",
          sound: "",
          regions: [
            { id: "sky", vi: "Bầu trời xanh", en: "Blue sky", hintColor: "sky", cx: 480, cy: 120,
              d: rrectPath(110, 48, 740, 170, 26) },
            { id: "sun", vi: "Ông mặt trời", en: "Warm sun", hintColor: "yellow", cx: 745, cy: 124,
              d: circlePath(745, 124, 52) },
            { id: "grass", vi: "Bãi cỏ bên đường", en: "Green grass", hintColor: "green", cx: 480, cy: 266,
              d: rrectPath(110, 218, 740, 102, 12) },
            { id: "asphalt", vi: "Mặt đường nhựa", en: "Asphalt road", hintColor: "dark", cx: 480, cy: 422,
              d: rrectPath(110, 320, 740, 200, 22) },
            { id: "stripes", vi: "Vạch trắng sang đường", en: "Crosswalk stripes", hintColor: "white", cx: 480, cy: 420,
              d: rrectPath(175, 396, 120, 48, 12) + " " + rrectPath(350, 396, 120, 48, 12) + " " + rrectPath(525, 396, 120, 48, 12) + " " + rrectPath(700, 396, 110, 48, 12) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 745, 122, 16, 0.55);
          }
        },
        {
          id: "carrot",
          vi: "Củ cà rốt",
          en: "Carrot",
          sound: TOPIC_SND("Vegetables", "carrot"),
          regions: [
            { id: "leaves", vi: "Chùm lá xanh", en: "Carrot leaves", hintColor: "green", cx: 480, cy: 118,
              d: "M 455 182 C 370 112 400 50 452 96 C 468 38 512 38 518 98 C 566 56 602 115 508 182 Z" },
            { id: "body", vi: "Thân củ cà rốt", en: "Carrot body", hintColor: "orange", cx: 480, cy: 356,
              d: "M 366 184 C 415 162 545 162 594 184 L 512 512 C 500 538 460 538 448 512 Z" }
          ],
          details(ctx) {
            ctx.strokeStyle = "#9A3412"; ctx.lineWidth = 6; ctx.lineCap = "round";
            [[405,248,472,248],[488,318,552,318],[428,392,486,392]].forEach(([x1,y1,x2,y2]) => {
              ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
            });
            drawCuteFace(ctx, 480, 290, 38, 0.88);
          }
        },
        {
          id: "corn",
          vi: "Bắp ngô vàng",
          en: "Sweet Corn",
          sound: TOPIC_SND("Vegetables", "corn"),
          regions: [
            { id: "cob", vi: "Hạt bắp ngô vàng", en: "Yellow corn", hintColor: "yellow", cx: 480, cy: 245,
              d: ellipsePath(480, 255, 108, 188) },
            { id: "husk_l", vi: "Bẹ lá bên trái", en: "Left husk", hintColor: "green", cx: 342, cy: 390,
              d: "M 390 250 C 292 268 272 396 368 484 C 415 516 472 516 480 482 C 425 412 398 335 390 250 Z" },
            { id: "husk_r", vi: "Bẹ lá bên phải", en: "Right husk", hintColor: "green", cx: 618, cy: 390,
              d: "M 570 250 C 668 268 688 396 592 484 C 545 516 488 516 480 482 C 535 412 562 335 570 250 Z" }
          ],
          details(ctx) {
            ctx.strokeStyle = "rgba(180,83,9,0.4)"; ctx.lineWidth = 4;
            [165, 225, 285, 345].forEach((yy) => {
              ctx.beginPath(); ctx.moveTo(400, yy); ctx.lineTo(560, yy); ctx.stroke();
            });
            drawCuteFace(ctx, 480, 252, 34, 0.82);
          }
        },
        {
          id: "pumpkin",
          vi: "Quả bí ngô",
          en: "Pumpkin",
          sound: TOPIC_SND("Vegetables", "pumpkin"),
          regions: [
            { id: "stem", vi: "Cuống bí ngô", en: "Stem", hintColor: "green", cx: 480, cy: 112,
              d: "M 455 174 Q 460 95 508 66 L 538 88 Q 505 112 504 174 Z" },
            { id: "left", vi: "Múi bí bên trái", en: "Left lobe", hintColor: "orange", cx: 325, cy: 336,
              d: ellipsePath(345, 336, 128, 158) },
            { id: "right", vi: "Múi bí bên phải", en: "Right lobe", hintColor: "orange", cx: 635, cy: 336,
              d: ellipsePath(615, 336, 128, 158) },
            { id: "center", vi: "Múi bí ở giữa", en: "Center lobe", hintColor: "orange", cx: 480, cy: 336,
              d: ellipsePath(480, 336, 118, 168) }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 332, 46, 1.05);
          }
        },
        {
          id: "tomato",
          vi: "Quả cà chua đỏ",
          en: "Red Tomato",
          sound: TOPIC_SND("Vegetables", "tomato"),
          regions: [
            { id: "body", vi: "Thân quả cà chua", en: "Tomato body", hintColor: "red", cx: 480, cy: 338,
              d: ellipsePath(480, 340, 212, 168) },
            { id: "crown", vi: "Đài lá xanh", en: "Green crown", hintColor: "green", cx: 480, cy: 164,
              d: "M 480 96 L 504 152 L 598 136 L 534 196 L 568 232 L 480 198 L 392 232 L 426 196 L 362 136 L 456 152 Z" }
          ],
          details(ctx) {
            drawCuteFace(ctx, 480, 346, 52, 1.1);
            ctx.fillStyle = "rgba(255,255,255,0.45)";
            ctx.beginPath(); ctx.ellipse(342, 274, 24, 38, -0.4, 0, Math.PI * 2); ctx.fill();
          }
        }
      ]
    }
  ];

  // Bổ sung thêm 134 tranh tô màu nét đen chuyên nghiệp vào 7 chủ đề (Tổng cộng: 166 bức tranh!)
  const EXTRA_BOOK_BY_PACK = {
    mythuat_magic_animals_34: [
      svgBookItem("dog", "Chú chó dễ thương", "Puppy", "brown", TOPIC_SND("Farm Animals", "dog")),
      svgBookItem("dog2", "Chú cún con", "Cute dog", "orange", TOPIC_SND("Farm Animals", "dog")),
      svgBookItem("pig", "Chú lợn hồng", "Pig", "pink", TOPIC_SND("Farm Animals", "pig")),
      svgBookItem("little pig", "Lợn con vui vẻ", "Little pig", "pink", TOPIC_SND("Farm Animals", "pig")),
      svgBookItem("monkey", "Chú khỉ tinh nghịch", "Monkey", "brown", TOPIC_SND("Wild Animals", "monkey")),
      svgBookItem("monkey2", "Khỉ con leo cây", "Baby monkey", "brown", TOPIC_SND("Wild Animals", "monkey")),
      svgBookItem("lion", "Chú sư tử", "Lion", "orange", TOPIC_SND("Wild Animals", "lion")),
      svgBookItem("elephant", "Chú voi con", "Elephant", "sky", TOPIC_SND("Wild Animals", "elephant")),
      svgBookItem("giraffe", "Hươu cao cổ", "Giraffe", "yellow", TOPIC_SND("Wild Animals", "giraffe")),
      svgBookItem("tiger", "Chú hổ vằn", "Tiger", "orange", TOPIC_SND("Wild Animals", "tiger")),
      svgBookItem("fox", "Chú cáo cam", "Fox", "orange", TOPIC_SND("Wild Animals", "fox")),
      svgBookItem("frog", "Chú ếch xanh", "Frog", "green", TOPIC_SND("Wild Animals", "frog")),
      svgBookItem("rabbit", "Thỏ con tai dài", "Rabbit", "pink", TOPIC_SND("Wild Animals", "rabbit")),
      svgBookItem("panda2", "Gấu trúc mũm mĩm", "Panda", "dark", TOPIC_SND("Wild Animals", "panda")),
      svgBookItem("wolf", "Chú sói nhỏ", "Wolf", "sky", ""),
      svgBookItem("squirrel", "Chú sóc nâu", "Squirrel", "brown", ""),
      svgBookItem("raccoon", "Gấu mèo", "Raccoon", "dark", ""),
      svgBookItem("rooster", "Gà trống gáy", "Rooster", "red", TOPIC_SND("Farm Animals", "rooster")),
      svgBookItem("parrot", "Chú vẹt sặc sỡ", "Parrot", "green", ""),
      svgBookItem("swan", "Thiên nga trắng", "Swan", "sky", ""),
      svgBookItem("bird", "Chú chim nhỏ", "Little bird", "sky", TOPIC_SND("Wild Animals", "bird")),
      svgBookItem("sparrow", "Chim sẻ xinh", "Sparrow", "brown", ""),
      svgBookItem("ox", "Chú bò vàng", "Ox", "brown", TOPIC_SND("Farm Animals", "ox")),
      svgBookItem("mouse", "Chú chuột nhỏ", "Mouse", "pink", TOPIC_SND("Farm Animals", "mouse")),
      svgBookItem("bee", "Chú ong chăm chỉ", "Honey bee", "yellow", TOPIC_SND("Insects", "bee")),
      svgBookItem("bee2", "Ong mật bay hoa", "Buzzing bee", "yellow", TOPIC_SND("Insects", "bee")),
      svgBookItem("ladybug", "Bọ rùa chấm bi", "Ladybug", "red", TOPIC_SND("Insects", "ladybug")),
      svgBookItem("duck", "Chú vịt bơi lội", "Cute duck", "yellow", TOPIC_SND("Farm Animals", "duck")),
      svgBookItem("rhino", "Tê giác con", "Baby rhino", "sky", ""),
      svgBookItem("violin hippo", "Hà mã kéo đàn", "Violin hippo", "purple", ""),
      svgBookItem("moon dog", "Chú chó mặt trăng", "Moon dog", "yellow", ""),
      svgBookItem("moon mouse", "Chuột nhỏ mặt trăng", "Moon mouse", "pink", ""),
      svgBookItem("ant", "Chú kiến chăm chỉ", "Little ant", "red", TOPIC_SND("Insects", "ant")),
      svgBookItem("ant2", "Kiến thợ vui vẻ", "Worker ant", "brown", TOPIC_SND("Insects", "ant")),
      svgBookItem("cicada", "Chú ve sầu mùa hè", "Cicada", "green", ""),
      svgBookItem("fly", "Chú ruồi nhỏ", "Little fly", "sky", ""),
      svgBookItem("scorpion", "Bọ cạp sa mạc", "Scorpion", "orange", ""),
      svgBookItem("beetle", "Bọ cánh cứng", "Beetle", "blue", ""),
      svgBookItem("bat", "Chú dơi nhỏ", "Cute bat", "purple", ""),
      svgBookItem("crow", "Chú chim quạ", "Crow", "dark", ""),
      svgBookItem("dragon", "Rồng con dễ thương", "Baby dragon", "green", "")
    ],
    mythuat_magic_vehicles_34: [
      svgBookItem("car", "Xe hơi thể thao", "Sports car", "red", TOPIC_SND("Vehicles", "car")),
      svgBookItem("bus", "Xe buýt thành phố", "City bus", "yellow", TOPIC_SND("Vehicles", "bus")),
      svgBookItem("school bus", "Xe buýt đi học", "School bus", "yellow", TOPIC_SND("Vehicles", "bus")),
      svgBookItem("double decker bus", "Xe buýt 2 tầng", "Double decker bus", "red", TOPIC_SND("Vehicles", "bus")),
      svgBookItem("fire truck", "Xe cứu hỏa to", "Fire truck", "red", TOPIC_SND("Specialized Vehicles", "fire truck")),
      svgBookItem("police car", "Xe cảnh sát", "Police car", "blue", TOPIC_SND("Specialized Vehicles", "police car")),
      svgBookItem("ambulance", "Xe cứu thương", "Ambulance", "red", TOPIC_SND("Specialized Vehicles", "ambulance")),
      svgBookItem("taxi", "Xe taxi vàng", "Taxi", "yellow", TOPIC_SND("Vehicles", "taxi")),
      svgBookItem("train", "Đoàn tàu hỏa", "Train", "red", TOPIC_SND("Toys", "toy train")),
      svgBookItem("plane", "Máy bay chở khách", "Airplane", "sky", TOPIC_SND("Vehicles", "airplane")),
      svgBookItem("helicopter", "Máy bay trực thăng", "Helicopter", "green", TOPIC_SND("Specialized Vehicles", "helicopter")),
      svgBookItem("jet", "Máy bay phản lực", "Jet", "blue", ""),
      svgBookItem("tractor", "Xe máy cày", "Tractor", "green", ""),
      svgBookItem("excavator", "Xe máy xúc", "Excavator", "yellow", ""),
      svgBookItem("bulldozer", "Xe máy ủi", "Bulldozer", "orange", ""),
      svgBookItem("mixer truck", "Xe trộn bê tông", "Mixer truck", "orange", ""),
      svgBookItem("tow truck", "Xe cứu hộ", "Tow truck", "red", ""),
      svgBookItem("garbage truck", "Xe chở rác xanh", "Garbage truck", "green", ""),
      svgBookItem("truck", "Xe tải chở hàng", "Truck", "blue", ""),
      svgBookItem("bicycle", "Xe đạp nhỏ", "Bicycle", "pink", TOPIC_SND("Vehicles", "bicycle")),
      svgBookItem("sailboat", "Thuyền buồm ra khơi", "Sailboat", "sky", TOPIC_SND("Marine Vehicles", "sailboat")),
      svgBookItem("ship", "Tàu thủy lớn", "Ship", "blue", ""),
      svgBookItem("submarine", "Tàu ngầm đại dương", "Submarine", "yellow", TOPIC_SND("Marine Vehicles", "submarine")),
      svgBookItem("air balloon", "Khinh khí cầu xinh", "Air balloon", "pink", TOPIC_SND("Specialized Vehicles", "hot air balloon")),
      svgBookItem("firefighter", "Chú lính cứu hỏa", "Firefighter", "red", ""),
      svgBookItem("fire extinguisher", "Bình chữa cháy", "Fire extinguisher", "red", ""),
      svgBookItem("tank", "Xe tăng đồ chơi", "Toy tank", "green", "")
    ],
    mythuat_magic_fruits_34: [
      svgBookItem("apple", "Quả táo cười", "Smiling apple", "red", TOPIC_SND("Fruits", "apple")),
      svgBookItem("watermelon", "Quả dưa hấu mát", "Watermelon", "green", TOPIC_SND("Fruits", "watermelon")),
      svgBookItem("pineapple", "Quả dứa thơm", "Pineapple", "yellow", TOPIC_SND("Fruits", "pineapple")),
      svgBookItem("grape", "Chùm nho chín", "Grapes", "purple", TOPIC_SND("Fruits", "grapes")),
      svgBookItem("cherry", "Đôi quả anh đào", "Cherries", "red", TOPIC_SND("Fruits", "cherry")),
      svgBookItem("orange", "Quả cam ngọt", "Orange", "orange", TOPIC_SND("Fruits", "orange")),
      svgBookItem("lemon", "Quả chanh vàng", "Lemon", "yellow", TOPIC_SND("Fruits", "lemon")),
      svgBookItem("dragon fruit", "Quả thanh long", "Dragon fruit", "pink", TOPIC_SND("Fruits", "dragon fruit")),
      svgBookItem("coconut", "Quả dừa tươi", "Coconut", "green", TOPIC_SND("Fruits", "coconut")),
      svgBookItem("papaya", "Quả đu đủ", "Papaya", "orange", ""),
      svgBookItem("durian", "Quả sầu riêng", "Durian", "green", TOPIC_SND("Fruits", "durian")),
      svgBookItem("kumquat", "Quả quất vàng", "Kumquat", "orange", ""),
      svgBookItem("grape2", "Chùm nho sai quả", "Juicy grapes", "purple", TOPIC_SND("Fruits", "grapes")),
      svgBookItem("orange2", "Quả cam tươi", "Sweet orange", "orange", TOPIC_SND("Fruits", "orange")),
      svgBookItem("orange juice", "Ly nước cam ép", "Orange juice", "orange", ""),
      svgBookItem("chestnut", "Hạt dẻ nâu", "Chestnut", "brown", "")
    ],
    mythuat_magic_rainbow_34: [
      svgBookItem("rainbow", "Cầu vồng & Mây trắng", "Rainbow & Clouds", "rainbow", TOPIC_SND("Weather", "rainbow")),
      svgBookItem("butterfly", "Bướm hoa rực rỡ", "Butterfly", "pink", TOPIC_SND("Insects", "butterfly")),
      svgBookItem("butterfly 2", "Bướm mùa xuân", "Spring butterfly", "purple", TOPIC_SND("Insects", "butterfly")),
      svgBookItem("fairy butterfly", "Bướm tiên cánh hoa", "Fairy butterfly", "pink", TOPIC_SND("Insects", "butterfly")),
      svgBookItem("flower pot", "Chậu hoa nở rộ", "Flower pot", "pink", ""),
      svgBookItem("tree", "Cây xanh tỏa bóng", "Green tree", "green", ""),
      svgBookItem("xmas tree", "Cây thông Noel", "Christmas tree", "green", ""),
      svgBookItem("snowy pine tree", "Cây thông tuyết", "Pine tree", "green", ""),
      svgBookItem("mushroom", "Cây nấm nhỏ xinh", "Mushroom", "red", ""),
      svgBookItem("palms", "Cây dừa bãi biển", "Palm tree", "green", ""),
      svgBookItem("sky", "Bầu trời & Mây nắng", "Sunny sky", "sky", ""),
      svgBookItem("moon", "Chị Hằng Mặt Trăng", "Crescent moon", "yellow", TOPIC_SND("Universe", "Moon")),
      svgBookItem("star", "Ngôi sao lấp lánh", "Twinkling star", "yellow", ""),
      svgBookItem("dragonfly", "Chuồn chuồn cánh mỏng", "Dragonfly", "sky", TOPIC_SND("Insects", "dragonfly")),
      svgBookItem("dragonfly2", "Chuồn chuồn bay cao", "Flying dragonfly", "blue", TOPIC_SND("Insects", "dragonfly")),
      svgBookItem("butterfly queen", "Nữ hoàng bướm", "Butterfly queen", "pink", TOPIC_SND("Insects", "butterfly")),
      svgBookItem("art butterfly3", "Bướm hoa nghệ thuật", "Art butterfly", "rainbow", TOPIC_SND("Insects", "butterfly")),
      svgBookItem("snail", "Chú ốc sên", "Snail", "orange", TOPIC_SND("Insects", "snail")),
      svgBookItem("cactus", "Xương rồng nở hoa", "Cactus", "green", ""),
      svgBookItem("cactus2", "Chậu xương rồng", "Potted cactus", "green", ""),
      svgBookItem("tropical leaf", "Chiếc lá nhiệt đới", "Tropical leaf", "green", ""),
      svgBookItem("hive", "Tổ ong mật vàng", "Beehive", "yellow", "")
    ],
    mythuat_magic_ocean_dino_34: [
      svgBookItem("fish", "Chú cá nhỏ xinh", "Cute fish", "orange", TOPIC_SND("Aquatic Animals", "goldfish")),
      svgBookItem("fish2", "Cá nhiệt đới", "Tropical fish", "sky", TOPIC_SND("Aquatic Animals", "clownfish")),
      svgBookItem("goldfish", "Cá vàng đuôi dài", "Goldfish", "orange", TOPIC_SND("Aquatic Animals", "goldfish")),
      svgBookItem("dolphin 2", "Cá heo nhảy sóng", "Dolphin", "sky", TOPIC_SND("Aquatic Animals", "dolphin")),
      svgBookItem("whale", "Cá voi xanh", "Blue whale", "blue", ""),
      svgBookItem("shark", "Cá mập con", "Baby shark", "sky", TOPIC_SND("Aquatic Animals", "shark")),
      svgBookItem("octopus", "Bạch tuộc vui nhộn", "Octopus", "purple", TOPIC_SND("Aquatic Animals", "octopus")),
      svgBookItem("crab", "Chú cua bãi biển", "Beach crab", "red", TOPIC_SND("Aquatic Animals", "crab")),
      svgBookItem("turtle", "Rùa con đáng yêu", "Little turtle", "green", TOPIC_SND("Aquatic Animals", "sea turtle")),
      svgBookItem("seahorses2", "Cá ngựa biển", "Seahorse", "orange", TOPIC_SND("Aquatic Animals", "seahorse")),
      svgBookItem("cute dino", "Khủng long nhỏ cười", "Cute dino", "green", ""),
      svgBookItem("dinosaur", "Khủng long cổ cao", "Dinosaur", "green", TOPIC_SND("Dinosaurs", "diplodocus")),
      svgBookItem("t rex", "Khủng long T-Rex", "T-Rex", "orange", TOPIC_SND("Dinosaurs", "tyrannosaurus rex")),
      svgBookItem("triceratops", "Khủng long ba sừng", "Triceratops", "green", TOPIC_SND("Dinosaurs", "triceratops")),
      svgBookItem("sauropoda", "Khủng long khổng lồ", "Sauropoda", "sky", ""),
      svgBookItem("pteranodon", "Khủng long bay", "Pteranodon", "purple", TOPIC_SND("Dinosaurs", "pteranodon")),
      svgBookItem("tyrannosaurus", "Khủng long bạo chúa", "Tyrannosaurus", "green", TOPIC_SND("Dinosaurs", "tyrannosaurus rex")),
      svgBookItem("dinosaur egg", "Trứng khủng long nở", "Dino egg", "yellow", ""),
      svgBookItem("shark2", "Cá mập vui vẻ", "Happy shark", "blue", TOPIC_SND("Aquatic Animals", "shark")),
      svgBookItem("cancer hermit", "Cua ẩn sĩ", "Hermit crab", "orange", TOPIC_SND("Aquatic Animals", "crab")),
      svgBookItem("little mermaid", "Nàng tiên cá nhỏ", "Little mermaid", "pink", "")
    ],
    mythuat_magic_starry_34: [
      svgBookItem("cake", "Bánh kem sinh nhật", "Birthday cake", "pink", TOPIC_SND("Foods", "birthday cake")),
      svgBookItem("cupcake", "Bánh cupcake dâu", "Cupcake", "pink", TOPIC_SND("Foods", "cupcake")),
      svgBookItem("ice cream", "Kem ốc quế mát lạnh", "Ice cream", "pink", ""),
      svgBookItem("ice cream 2", "Kem que ngọt ngào", "Popsicle", "orange", ""),
      svgBookItem("lollipop", "Kẹo mút cầu vồng", "Lollipop", "rainbow", ""),
      svgBookItem("candy cane", "Kẹo gậy Giáng sinh", "Candy cane", "red", ""),
      svgBookItem("chocolate", "Thanh sô-cô-la", "Chocolate", "brown", TOPIC_SND("Foods", "chocolate")),
      svgBookItem("cheese", "Miếng phô mai vàng", "Cheese", "yellow", TOPIC_SND("Foods", "cheese")),
      svgBookItem("food burger", "Bánh mì Hamburger", "Burger", "orange", ""),
      svgBookItem("hot air balloon", "Khinh khí cầu bay cao", "Hot air balloon", "red", TOPIC_SND("Specialized Vehicles", "hot air balloon")),
      svgBookItem("balloons", "Chùm bóng bay", "Balloons", "rainbow", TOPIC_SND("Toys", "balloon")),
      svgBookItem("rocket", "Tên lửa bay lên trăng", "Rocket", "red", ""),
      svgBookItem("rocket2", "Tàu tên lửa siêu tốc", "Super rocket", "blue", ""),
      svgBookItem("spaceship", "Tàu vũ trụ", "Spaceship", "sky", ""),
      svgBookItem("ufo", "Đĩa bay UFO", "UFO", "purple", ""),
      svgBookItem("astronaut", "Phi hành gia nhí", "Astronaut", "sky", TOPIC_SND("Universe", "astronaut")),
      svgBookItem("robot 1", "Rô bốt thông minh", "Smart robot", "sky", TOPIC_SND("Toys", "toy robot")),
      svgBookItem("robot 2", "Rô bốt vui vẻ", "Friendly robot", "orange", TOPIC_SND("Toys", "toy robot")),
      svgBookItem("unicorn", "Kỳ lân cầu vồng", "Unicorn", "pink", ""),
      svgBookItem("cute unicorn", "Kỳ lân nhỏ xinh", "Cute unicorn", "purple", ""),
      svgBookItem("cat unicorn", "Mèo kỳ lân", "Caticorn", "pink", ""),
      svgBookItem("kite", "Cánh diều no gió", "Kite", "rainbow", TOPIC_SND("Toys", "kite")),
      svgBookItem("pinwheel", "Chong chóng gió", "Pinwheel", "rainbow", TOPIC_SND("Toys", "pinwheel")),
      svgBookItem("umbrella", "Chiếc ô che mưa", "Umbrella", "sky", ""),
      svgBookItem("gift", "Hộp quà bất ngờ", "Gift box", "red", ""),
      svgBookItem("ball", "Quả bóng tròn", "Ball", "red", TOPIC_SND("Toys", "ball")),
      svgBookItem("yoyo", "Đồ chơi Yo-Yo", "Yo-Yo", "purple", ""),
      svgBookItem("xylophone", "Đàn mộc cầm cầu vồng", "Xylophone", "rainbow", ""),
      svgBookItem("tambourine", "Trống lắc vui nhộn", "Tambourine", "yellow", ""),
      svgBookItem("astronaut on the moon", "Phi hành gia trên mặt trăng", "Moon astronaut", "sky", TOPIC_SND("Universe", "astronaut")),
      svgBookItem("robot 3", "Rô bốt xanh", "Robot 3", "blue", TOPIC_SND("Toys", "toy robot")),
      svgBookItem("robot 4", "Rô bốt đỏ", "Robot 4", "red", TOPIC_SND("Toys", "toy robot")),
      svgBookItem("robot 5", "Rô bốt tím", "Robot 5", "purple", TOPIC_SND("Toys", "toy robot")),
      svgBookItem("princess fairy", "Công chúa tiên nữ", "Fairy princess", "pink", ""),
      svgBookItem("princess2", "Công chúa xinh đẹp", "Princess", "pink", ""),
      svgBookItem("princess3", "Công chúa nhỏ", "Little princess", "purple", ""),
      svgBookItem("prince", "Hoàng tử nhỏ", "Little prince", "blue", ""),
      svgBookItem("super girl", "Nữ siêu nhân nhí", "Super girl", "red", ""),
      svgBookItem("monster 1", "Quái vật dễ thương 1", "Cute monster 1", "green", ""),
      svgBookItem("monster 2", "Quái vật dễ thương 2", "Cute monster 2", "purple", ""),
      svgBookItem("monster 3", "Quái vật dễ thương 3", "Cute monster 3", "orange", ""),
      svgBookItem("monster 4", "Quái vật dễ thương 4", "Cute monster 4", "sky", ""),
      svgBookItem("monster 5", "Quái vật dễ thương 5", "Cute monster 5", "pink", ""),
      svgBookItem("school girl", "Bạn gái đi học", "School girl", "pink", ""),
      svgBookItem("witch", "Phù thủy nhỏ vui nhộn", "Cute witch", "purple", ""),
      svgBookItem("float", "Phao bơi mùa hè", "Swim ring", "sky", ""),
      svgBookItem("floppy hat", "Chiếc mũ rộng vành", "Sun hat", "yellow", ""),
      svgBookItem("easter egg", "Trứng phục sinh 1", "Easter egg", "rainbow", ""),
      svgBookItem("easter egg2", "Trứng phục sinh 2", "Easter egg 2", "pink", ""),
      svgBookItem("party hat", "Mũ sinh nhật", "Party hat", "yellow", ""),
      svgBookItem("pyramid toy", "Tháp vòng đồ chơi", "Ring tower", "rainbow", ""),
      svgBookItem("pencil", "Bút chì màu", "Pencil", "yellow", ""),
      svgBookItem("Teapot", "Ấm trà xinh", "Teapot", "sky", ""),
      svgBookItem("sport soccer", "Bóng đá vui nhộn", "Soccer", "green", ""),
      svgBookItem("sport basketball", "Bóng rổ năng động", "Basketball", "orange", ""),
      svgBookItem("sport swimming", "Bé tập bơi", "Swimming", "sky", ""),
      svgBookItem("sport badminton", "Cầu lông năng động", "Badminton", "sky", ""),
      svgBookItem("sport baseball", "Bóng chày khỏe khoắn", "Baseball", "red", ""),
      svgBookItem("sport tennis", "Quần vợt vui vẻ", "Tennis", "green", ""),
      svgBookItem("sport volleyball", "Bóng chuyền bãi biển", "Volleyball", "yellow", "")
    ],
    mythuat_magic_traffic_veg_34: [
      svgBookItem("traffic lights", "Đèn tín hiệu giao thông", "Traffic signal", "red", ""),
      svgBookItem("steering wheel", "Vô lăng lái xe", "Steering wheel", "dark", ""),
      svgBookItem("carrot", "Củ cà rốt tươi", "Fresh carrot", "orange", TOPIC_SND("Vegetables", "carrot")),
      svgBookItem("carrot2", "Củ cà rốt mập", "Big carrot", "orange", TOPIC_SND("Vegetables", "carrot")),
      svgBookItem("corn", "Bắp ngô ngọt", "Sweet corn", "yellow", TOPIC_SND("Vegetables", "corn")),
      svgBookItem("pumpkin", "Quả bí ngô tròn", "Pumpkin", "orange", ""),
      svgBookItem("tomato", "Quả cà chua chín", "Ripe tomato", "red", ""),
      svgBookItem("eggplant", "Quả cà tím", "Eggplant", "purple", TOPIC_SND("Vegetables", "eggplant")),
      svgBookItem("cauliflower", "Súp lơ trắng", "Cauliflower", "green", TOPIC_SND("Vegetables", "cauliflower")),
      svgBookItem("radish", "Củ cải đỏ", "Radish", "red", ""),
      svgBookItem("chili", "Quả ớt đỏ", "Chili pepper", "red", ""),
      svgBookItem("chili2", "Quả ớt cay", "Chili 2", "red", ""),
      svgBookItem("eggplant2", "Quả cà tím mập", "Eggplant 2", "purple", TOPIC_SND("Vegetables", "eggplant")),
      svgBookItem("sausage", "Xúc xích thơm ngon", "Sausage", "orange", ""),
      svgBookItem("chicken egg", "Quả trứng gà", "Chicken egg", "yellow", ""),
      svgBookItem("watering can", "Bình tưới cây", "Watering can", "sky", ""),
      svgBookItem("lamp", "Chiếc đèn bàn", "Desk lamp", "yellow", ""),
      svgBookItem("magnifying glass", "Kính lúp thám tử", "Magnifying glass", "sky", "")
    ]
  };
  PACKS.forEach((p) => {
    if (EXTRA_BOOK_BY_PACK[p.id]) p.items = p.items.concat(EXTRA_BOOK_BY_PACK[p.id]);
  });

  // Đăng ký 7 bài học vào môn Mỹ thuật (Cấp A - Bé 3-4 tuổi)
  const LESSONS = PACKS.map((pack) => ({
    id: pack.id,
    subject: "mythuat",
    title: pack.title,
    difficulty: "A",
    free: false,
    screen: "MagicColoring34",
    mechanic: "draw",
    magicPackId: pack.id,
    objective_vi: pack.desc.vi,
    practice: []
  }));

  const PACK_BY_ID = new Map(PACKS.map((p) => [p.id, p]));

  // Lưu trạng thái và tùy chọn của bé
  const STORAGE_KEY = "kidplus-magic-color-v2";
  function loadMagicStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch {
      return {};
    }
  }
  function saveMagicStore(store) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (err) {}
  }

  let magicStore = Object.assign(
    { done: {}, hoverPaint: false, hintMode: true, refMode: true, brushScale: 1, selectedColor: "red", brushStyle: "spray", paperTheme: "paper", selectedSticker: "⭐", bgmOn: true },
    loadMagicStore()
  );
  // Nâng cấp mặc định: Bình xịt kim tuyến + Chạm kéo để tô (không bị lem/tô đè lung tung!)
  if (!magicStore.v4SprayDefault) {
    magicStore.hoverPaint = false;
    magicStore.refMode = true;
    magicStore.brushStyle = "spray";
    magicStore.v4SprayDefault = true;
    saveMagicStore(magicStore);
  }
  if (!magicStore.done || typeof magicStore.done !== "object") magicStore.done = {};
  if (!COLOR_BY_KEY.has(magicStore.selectedColor)) magicStore.selectedColor = "red";
  if (!BRUSH_BY_KEY.has(magicStore.brushStyle)) magicStore.brushStyle = "spray";
  if (!PAPER_THEMES.some((p) => p.key === magicStore.paperTheme)) magicStore.paperTheme = "paper";
  if (!STICKER_LIST.includes(magicStore.selectedSticker)) magicStore.selectedSticker = "⭐";
  if (typeof magicStore.bgmOn !== "boolean") magicStore.bgmOn = true;

  function profileKey(activeId) { return activeId || "default"; }
  function isItemDone(activeId, packId, itemId) {
    const pMap = magicStore.done[profileKey(activeId)] || {};
    return !!(pMap[packId] && pMap[packId][itemId]);
  }
  function markItemDone(activeId, packId, itemId) {
    const pk = profileKey(activeId);
    magicStore.done[pk] = magicStore.done[pk] || {};
    magicStore.done[pk][packId] = magicStore.done[pk][packId] || {};
    magicStore.done[pk][packId][itemId] = true;
    saveMagicStore(magicStore);
  }
  function packDoneCount(activeId, packId) {
    const pMap = magicStore.done[profileKey(activeId)] || {};
    const doneObj = pMap[packId] || {};
    const pack = PACK_BY_ID.get(packId);
    if (!pack) return 0;
    return pack.items.filter((it) => doneObj[it.id]).length;
  }

  // Âm thanh marimba dịu nhẹ khi tô
  const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  let audioCtx = null;
  let noteIdx = 0;
  let lastChimeAt = 0;

  function playMarimba(enabled, styleKey) {
    if (!enabled) return;
    const now = performance.now();
    if (now - lastChimeAt < 135) return;
    lastChimeAt = now;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") { audioCtx.resume().catch(() => {}); return; }
      const ctx = audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = (styleKey === "glitter" || styleKey === "pattern") ? "triangle" : "sine";
      const baseFreq = PENTA[noteIdx % PENTA.length];
      osc.frequency.value = (styleKey === "glitter" || styleKey === "pattern") ? baseFreq * 1.5 : baseFreq;
      noteIdx = (noteIdx + 1) % PENTA.length;
      gain.gain.setValueAtTime(0.045, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.23);
    } catch (err) {}
  }

  function playSparkleArpeggio(enabled) {
    if (!enabled) return;
    if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) {
      window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(true);
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") { audioCtx.resume().catch(() => {}); return; }
      const ctx = audioCtx;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const start = ctx.currentTime + i * 0.085;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.35);
      });
    } catch (err) {}
  }

  // Tạo SVG xem trước sắc nét cho thanh chọn tranh dưới đáy
  function miniSvgFor(item, isDone) {
    const paths = item.regions.map((r) => {
      const c = COLOR_BY_KEY.get(r.hintColor);
      const fill = isDone && c ? c.hex : "#FFFFFF";
      return `<path d="${r.d}" fill="${fill}" stroke="#1E293B" stroke-width="14" stroke-linejoin="round"/>`;
    }).join("");
    return `<svg viewBox="80 20 800 520" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
  }

  // Cleanup vòng lặp animation & nhạc nền khi rời trang
  let activeSession = null;
  function cleanupSession() {
    if (activeSession) {
      activeSession.alive = false;
      if (activeSession.rafId) cancelAnimationFrame(activeSession.rafId);
      activeSession = null;
    }
    if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.stop) {
      window.KIDPLUS_ARCADE_AUDIO.stop();
    }
  }

  // =========================================================
  // View Hub: Bộ Trò Chơi Tô Màu Di Chuyển (Bé 3–4 tuổi)
  // =========================================================
  function renderHub(helpers) {
    cleanupSession();
    const { t, esc, assetUrl, activeId } = helpers;
    const totalPics = PACKS.reduce((s, p) => s + p.items.length, 0);
    const totalDone = PACKS.reduce((s, p) => s + packDoneCount(activeId, p.id), 0);

    const cards = PACKS.map((pack) => {
      const done = packDoneCount(activeId, pack.id);
      const total = pack.items.length;
      const pct = Math.round((done / Math.max(1, total)) * 100);
      return `<button class="mc-pack-card" style="--mc-card-bg:${pack.cardBg};--mc-accent:${pack.accent}" data-act="lesson" data-id="${esc(pack.id)}">
        <img class="mc-pack-art" src="${assetUrl(pack.thumb)}" alt="">
        <div class="mc-pack-meta">
          <div class="mc-pack-top">
            <span class="mc-pack-tag">${pack.cursor} ${esc(t(pack.tag.vi, pack.tag.en))}</span>
            <span class="mc-pack-count">${done}/${total} ★</span>
          </div>
          <h3>${esc(t(pack.title.vi, pack.title.en))}</h3>
          <p>${esc(t(pack.desc.vi, pack.desc.en))}</p>
          <div class="mc-pack-bar"><i style="width:${pct}%"></i></div>
        </div>
      </button>`;
    }).join("");

    return `<div class="mc-hub-banner">
        <div class="mc-hub-banner-text">
          <span class="mc-hub-banner-badge">🖍️ ${esc(t("Dành cho bé 3–4 tuổi · Chọn màu & Di chuyển để tô", "For Ages 3–4 · Pick Colors & Brush to Paint"))}</span>
          <h2>${esc(t("Bộ Trò Chơi Tô Màu Di Chuyển", "Move-to-Color Art Suite"))}</h2>
          <p>${esc(t("Bé chọn bút màu mình thích rồi di chuyển ngón tay hoặc chuột để tô từng vùng tranh — có gợi ý vùng tô và tự giữ nét gọn đẹp trong đường viền!", "Pick your favorite crayon and brush to color each region — with gentle region hints and stay-in-the-lines magic!"))}</p>
        </div>
        <div class="mc-hub-stats">
          <b>★ ${totalDone}/${totalPics}</b>
          <span>${esc(t("tranh đã tô", "colored"))}</span>
        </div>
      </div>
      <div class="mc-pack-grid">${cards}</div>`;
  }

  // =========================================================
  // View Play: Màn hình tô màu có Hộp Bút Màu + Gợi ý vùng tô
  // =========================================================
  function renderStage(pack, itemIndex, helpers) {
    const { t, esc, activeId } = helpers;
    const idx = Math.max(0, Math.min(itemIndex || 0, pack.items.length - 1));
    const item = pack.items[idx];
    const itemName = t(item.vi, item.en);
    const doneNow = isItemDone(activeId, pack.id, item.id);
    const hoverOn = !!magicStore.hoverPaint;
    const hintOn = !!magicStore.hintMode;
    const refOn = magicStore.refMode !== false;
    const bigBrush = magicStore.brushScale > 1.1;

    const firstReg = item.regions[0];
    const firstColor = COLOR_BY_KEY.get(firstReg.hintColor) || COLORS[0];
    const selKey = magicStore.selectedColor || firstColor.key;

    const swatchesHtml = COLORS.map((c) => {
      const isSel = c.key === selKey;
      const isSug = hintOn && c.key === firstColor.key;
      const cls = [
        "mc-crayon",
        c.key === "white" ? "is-white" : "",
        c.key === "rainbow" ? "is-rainbow" : "",
        c.key === "eraser" ? "is-eraser" : "",
        isSel ? "is-selected" : "",
        isSug ? "is-suggested" : ""
      ].filter(Boolean).join(" ");
      const inner = c.key === "eraser"
        ? `<span class="mc-crayon-ico">🧼</span>`
        : (isSug ? `<span class="mc-crayon-star">★</span>` : "");
      return `<button class="${cls}" style="--sw:${c.hex === "rainbow" || c.hex === "eraser" ? "#ec4899" : c.hex}" data-act="mc-color" data-color="${esc(c.key)}" title="${esc(t(c.vi, c.en))}" aria-label="${esc(t(c.vi, c.en))}">${inner}</button>`;
    }).join("");

    const thumbs = pack.items.map((it, i) => {
      const isDone = isItemDone(activeId, pack.id, it.id);
      const cls = ["mc-thumb", i === idx ? "is-current" : "", isDone ? "is-done" : ""].filter(Boolean).join(" ");
      const thumbArt = it.svgBook
        ? `<img src="${helpers.assetUrl(it.svgBook)}" alt="">`
        : miniSvgFor(it, isDone);
      return `<button class="${cls}" data-act="mc-pick" data-i="${i}" title="${esc(t(it.vi, it.en))}">
        ${thumbArt}
        ${isDone ? `<span class="mc-thumb-star">★</span>` : ""}
      </button>`;
    }).join("");

    const galleryCards = pack.items.map((it, i) => {
      const isDone = isItemDone(activeId, pack.id, it.id);
      const art = it.svgBook ? `<img src="${helpers.assetUrl(it.svgBook)}" alt="">` : miniSvgFor(it, isDone);
      return `<button class="mc-gal-card${i === idx ? " is-current" : ""}${isDone ? " is-done" : ""}" data-act="mc-pick" data-i="${i}">
        <div class="mc-gal-art">${art}${isDone ? `<span class="mc-gal-star">★</span>` : ""}</div>
        <span class="mc-gal-name">${esc(t(it.vi, it.en))}</span>
      </button>`;
    }).join("");

    const brushStyleBtns = BRUSH_STYLES.map((b) => `<button class="mc-brush-btn${magicStore.brushStyle === b.key ? " is-active" : ""}" data-act="mc-brush-style" data-style="${esc(b.key)}" title="${esc(t(b.vi, b.en))}" aria-label="${esc(t(b.vi, b.en))}">${b.icon}</button>`).join("");
    const paperCur = PAPER_THEMES.find((p) => p.key === magicStore.paperTheme) || PAPER_THEMES[0];
    const stickerBtns = STICKER_LIST.map((s) => `<button type="button" class="mc-stk-chip${magicStore.selectedSticker === s ? " is-active" : ""}" data-mc-local="pick-sticker" data-stk="${s}">${s}</button>`).join("");

    const refColShow = refOn || hintOn;
    return `<div class="mc-stage-shell mc-studio-v21" id="mc-stage-shell" data-pack="${esc(pack.id)}" data-idx="${idx}">
      <div class="mc-toolbar">
        <div class="mc-toolbar-left">
          <button type="button" class="mc-item-badge" data-act="mc-speak" title="${esc(t("Bấm để nghe đọc tên hình!", "Tap to hear picture name!"))}">
            <span>🔊</span>
            <span>${esc(itemName)}</span>
            ${doneNow ? `<span title="Đã tô">⭐</span>` : ""}
          </button>
          <button class="mc-pill-btn is-gallery" id="mc-btn-gallery" data-mc-local="gallery">
            📚 ${esc(t("Kho tranh (" + pack.items.length + ")", "Gallery (" + pack.items.length + ")"))}
          </button>
          <div class="mc-pct-pill">
            <div class="mc-pct-bar"><i id="mc-pct-fill" style="width:0%"></i></div>
            <span id="mc-pct-text">0/${item.regions.length}</span>
          </div>
        </div>
        <div class="mc-toolbar-right">
          <button class="mc-pill-btn is-wand" id="mc-btn-wand" data-mc-local="magic-wand" title="${esc(t("1 chạm tô thần kỳ vùng đang sáng!", "Magic 1-tap auto-paint!"))}">
            ✨ ${esc(t("Tô thần kỳ", "Magic Wand"))}
          </button>
          <button class="mc-pill-btn${magicStore.brushStyle === "fill" ? " is-fill-on" : ""}" id="mc-btn-tapfill" data-mc-local="toggle-tapfill" title="${esc(t("Bấm để bật/tắt chế độ Chạm tô luôn!", "Toggle Tap-to-Fill"))}">
            ${FILL_ICON_SVG}<span>${magicStore.brushStyle === "fill" ? esc(t("Chạm tô: BẬT", "Tap Fill: ON")) : esc(t("Chạm tô", "Tap Fill"))}</span>
          </button>
          <button class="mc-pill-btn" id="mc-btn-paper" data-mc-local="cycle-paper" title="${esc(t("Đổi nền giấy & khung tranh đẹp!", "Switch paper backdrop & frame!"))}">
            ${paperCur.icon} ${esc(t(paperCur.vi, paperCur.en))}
          </button>
          <button class="mc-pill-btn${refOn ? " is-active" : ""}" id="mc-btn-ref" data-mc-local="toggle-ref">
            ${refOn ? esc(t("🖼️ Mẫu: BẬT", "🖼️ Sample: ON")) : esc(t("🖼️ Mẫu: TẮT", "🖼️ Sample: OFF"))}
          </button>
          <button class="mc-pill-btn${hintOn ? " is-hint-on" : ""}" id="mc-btn-hint" data-act="mc-toggle-hint">
            ${hintOn ? esc(t("🎯 Đúng vùng", "🎯 Guided")) : esc(t("🎨 Tự do", "🎨 Free"))}
          </button>
          <button class="mc-pill-btn${magicStore.bgmOn ? " is-active" : ""}" id="mc-btn-bgm" data-mc-local="toggle-bgm" title="${esc(t("Bật/Tắt nhạc nền phòng vẽ", "Toggle Studio Music"))}">
            🎵 ${magicStore.bgmOn ? esc(t("Nhạc", "Music")) : esc(t("Tắt nhạc", "Muted"))}
          </button>
          <button class="mc-pill-btn" id="mc-btn-undo" data-mc-local="undo" disabled title="${esc(t("Quay lại", "Undo"))}">↩️</button>
          <button class="mc-pill-btn" data-act="mc-reset" title="${esc(t("Tô lại", "Reset"))}">🔄</button>
          <button class="mc-pill-btn" data-mc-local="save" title="${esc(t("Lưu tranh", "Save"))}">💾</button>
        </div>
      </div>

      <div class="mc-workspace${refColShow ? " has-ref" : ""}" id="mc-workspace">
        <aside class="mc-ref-col${refColShow ? "" : " is-hidden"}" id="mc-ref-col">
          <button type="button" class="mc-ref-card${refOn ? "" : " is-hidden"}" id="mc-ref-card" data-mc-local="zoom-ref" title="${esc(t("Bấm để phóng to / thu nhỏ hình mẫu (tranh chính tự dịch sang phải!)", "Tap to zoom sample"))}">
            <canvas id="mc-ref-canvas" width="240" height="140"></canvas>
            <span class="mc-ref-lbl">🖼️ ${esc(t("Hình mẫu · Bấm phóng to", "Sample · Tap to zoom"))}</span>
          </button>
          <button type="button" class="mc-hint-chip" id="mc-hint-chip" data-mc-local="say-hint" style="${hintOn ? "" : "display:none"}">
            <span class="mc-hint-dot" id="mc-hint-dot" style="background:${firstColor.hex}"></span>
            <span id="mc-hint-text">🔊 ${esc(t(firstReg.vi + " · Màu " + firstColor.vi, firstReg.en + " · " + firstColor.en))}</span>
          </button>
          <div class="mc-color-toast" id="mc-color-toast" style="display:none"></div>
        </aside>

        <div class="mc-canvas-wrap" id="mc-canvas-wrap">
          <canvas class="mc-canvas-main" id="mc-canvas-main" width="960" height="560"></canvas>
          <canvas class="mc-canvas-fx" id="mc-canvas-fx" width="960" height="560"></canvas>

          <div class="mc-sticker-bar${magicStore.brushStyle === "sticker" ? " is-show" : ""}" id="mc-sticker-bar">
            <span class="mc-stk-lbl">🎀 ${esc(t("Chạm chọn rồi dán lên tranh:", "Pick & stamp:"))}</span>
            <div class="mc-stk-list">${stickerBtns}</div>
          </div>

          <div class="mc-guide-hand" id="mc-guide-hand" style="display:none"></div>

          <div class="mc-cursor" id="mc-cursor"><div class="mc-cursor-nib" id="mc-cursor-nib"></div></div>

          <div class="mc-win-bar" id="mc-win-bar">
            <span class="mc-win-title">🎉 ${esc(itemName)}! ★★★</span>
            <button class="mc-pill-btn is-cry" data-mc-local="play-cry">🔊 ${esc(t("Nghe tiếng kêu!", "Hear Sound!"))}</button>
            <button class="mc-pill-btn is-stk-cta" data-mc-local="open-sticker">🎀 ${esc(t("Dán Sticker", "Stickers"))}</button>
            <button class="mc-pill-btn" data-mc-local="save">💾 ${esc(t("Lưu tranh", "Save"))}</button>
            <button class="mc-win-next" data-act="mc-next">${esc(t("Tranh tiếp theo ➡️", "Next Picture ➡️"))}</button>
          </div>

          <div class="mc-gallery-modal" id="mc-gallery-modal" style="display:none">
            <div class="mc-gal-head">
              <span>${pack.cursor} ${esc(t(pack.title.vi, pack.title.en))} — ${pack.items.length} ${esc(t("bức tranh", "pictures"))}</span>
              <button class="mc-pill-btn" data-mc-local="close-gallery">✕ ${esc(t("Đóng", "Close"))}</button>
            </div>
            <div class="mc-gal-grid">${galleryCards}</div>
          </div>
        </div>

        <aside class="mc-palette-box" id="mc-palette-box" aria-label="${esc(t("Hộp bút màu", "Color palette"))}">
          <span class="mc-palette-title">🖌️ ${esc(t("8 Kiểu Bút & Sticker", "8 Tools"))}</span>
          <div class="mc-brush-styles" id="mc-brush-styles">${brushStyleBtns}</div>
          <span class="mc-palette-title">🎨 ${esc(t("16 Màu & Tẩy", "Colors & Eraser"))}</span>
          <div class="mc-swatches" id="mc-swatches">${swatchesHtml}</div>
        </aside>
      </div>

      <div class="mc-picker-wrap">
        <button class="mc-nav-btn" data-act="mc-prev" aria-label="${esc(t("Tranh trước", "Previous"))}">‹</button>
        <div class="mc-picker-strip" id="mc-picker-strip">${thumbs}</div>
        <button class="mc-nav-btn" data-act="mc-next" aria-label="${esc(t("Tranh sau", "Next"))}">›</button>
      </div>
    </div>`;
  }

  // =========================================================
  // Màu viền sáng & ngôi sao tương phản cao (luôn nổi rõ trên cả màu đen/trắng/vàng!)
  // =========================================================
  function glowAccentFor(hintColor) {
    if (hintColor === "dark" || hintColor === "brown") return "#F59E0B";
    if (hintColor === "white" || hintColor === "silver") return "#0EA5E9";
    if (hintColor === "yellow") return "#EA580C";
    if (hintColor === "rainbow") return "#EC4899";
    const c = COLOR_BY_KEY.get(hintColor);
    return c && c.hex && c.hex !== "rainbow" && c.hex !== "eraser" ? c.hex : "#F59E0B";
  }

  // Tạo viền sáng ĐẬM RÕ, sắc nét 100% theo đúng đường bao nhìn thấy của maskCanvas!
  function buildMaskEdgeCanvas(maskCv, strokeHex) {
    const mw = maskCv.width, mh = maskCv.height;
    const src = maskCv.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, mw, mh).data;
    const eCv = document.createElement("canvas");
    eCv.width = mw; eCv.height = mh;
    const eCtx = eCv.getContext("2d");
    const out = eCtx.createImageData(mw, mh);
    const od = out.data;
    const bw = mw > 600 ? 6 : 3;
    const rgb = (() => {
      const h = (strokeHex || "#F59E0B").replace("#", "");
      if (h.length !== 6) return [245, 158, 11];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    })();
    const isOut = (x, y) => (x < 0 || x >= mw || y < 0 || y >= mh || src[(y * mw + x) * 4 + 3] < 128);
    for (let y = 0; y < mh; y++) {
      const row = y * mw;
      for (let x = 0; x < mw; x++) {
        const p = row + x;
        if (src[p * 4 + 3] < 128) continue;
        // Kiểm tra khoảng cách tới biên trong bán kính bw (8 hướng -> viền tròn mượt, nổi rõ!)
        let nearEdge = false;
        let minR = bw + 1;
        for (let r = 1; r <= bw; r++) {
          if (isOut(x - r, y) || isOut(x + r, y) || isOut(x, y - r) || isOut(x, y + r) ||
              isOut(x - r, y - r) || isOut(x + r, y - r) || isOut(x - r, y + r) || isOut(x + r, y + r)) {
            nearEdge = true;
            minR = r;
            break;
          }
        }
        if (nearEdge) {
          const off = p * 4;
          // Lõi sát mép pha ánh trắng nhẹ -> viền sáng rực như đèn neon quanh đúng bộ phận!
          const core = minR <= Math.max(1, Math.floor(bw * 0.45));
          od[off]     = core ? Math.min(255, Math.round(rgb[0] * 0.88 + 30)) : rgb[0];
          od[off + 1] = core ? Math.min(255, Math.round(rgb[1] * 0.88 + 30)) : rgb[1];
          od[off + 2] = core ? Math.min(255, Math.round(rgb[2] * 0.88 + 30)) : rgb[2];
          od[off + 3] = core ? 255 : 225;
        }
      }
    }
    eCtx.putImageData(out, 0, 0);
    return eCv;
  }

  // Tìm tâm điểm SÂU NHẤT BÊN TRONG từng mảnh nhìn thấy của maskCanvas (100% KHÔNG BAO GIỜ chỉ ra ngoài hay sang bộ phận khác!)
  function findInteriorAnchorsFromMask(maskCv, W, H, fallbackX, fallbackY) {
    const GW = 160, GH = 94;
    const gCv = document.createElement("canvas");
    gCv.width = GW; gCv.height = GH;
    const gCtx = gCv.getContext("2d", { willReadFrequently: true });
    gCtx.clearRect(0, 0, GW, GH);
    gCtx.drawImage(maskCv, 0, 0, GW, GH);
    const d = gCtx.getImageData(0, 0, GW, GH).data;
    const N = GW * GH;
    const inside = new Uint8Array(N);
    let insideCnt = 0;
    for (let i = 0; i < N; i++) {
      if (d[i * 4 + 3] > 180) { inside[i] = 1; insideCnt++; }
    }
    if (!insideCnt) {
      // Thử ngưỡng mềm hơn cho vùng siêu mảnh
      for (let i = 0; i < N; i++) {
        if (d[i * 4 + 3] > 60) { inside[i] = 1; insideCnt++; }
      }
    }
    if (!insideCnt) {
      const fx = fallbackX || W / 2, fy = fallbackY || H / 2;
      return { cx: fx, cy: fy, anchors: [{ x: fx, y: fy }] };
    }

    // 2-pass Chamfer distance transform để tìm điểm cách viền XA NHẤT (Pole of Inaccessibility)
    const dist = new Float32Array(N);
    const INF = 9999;
    for (let i = 0; i < N; i++) dist[i] = inside[i] ? INF : 0;
    for (let y = 0; y < GH; y++) {
      for (let x = 0; x < GW; x++) {
        const i = y * GW + x;
        if (!inside[i]) continue;
        let m = (x === 0 || y === 0 || x === GW - 1 || y === GH - 1) ? 1 : INF;
        if (x > 0) m = Math.min(m, dist[i - 1] + 1);
        if (y > 0) m = Math.min(m, dist[i - GW] + 1);
        if (x > 0 && y > 0) m = Math.min(m, dist[i - GW - 1] + 1.414);
        if (x < GW - 1 && y > 0) m = Math.min(m, dist[i - GW + 1] + 1.414);
        dist[i] = m;
      }
    }
    for (let y = GH - 1; y >= 0; y--) {
      for (let x = GW - 1; x >= 0; x--) {
        const i = y * GW + x;
        if (!inside[i]) continue;
        let m = dist[i];
        if (x < GW - 1) m = Math.min(m, dist[i + 1] + 1);
        if (y < GH - 1) m = Math.min(m, dist[i + GW] + 1);
        if (x < GW - 1 && y < GH - 1) m = Math.min(m, dist[i + GW + 1] + 1.414);
        if (x > 0 && y < GH - 1) m = Math.min(m, dist[i + GW - 1] + 1.414);
        dist[i] = m;
      }
    }

    // Tách các mảnh rời nhau (vd: 2 bánh xe, 2 cánh bướm, 2 đám mây, 4 vạch sang đường...) để đặt sao ĐÚNG TÂM MỖI MẢNH!
    const vis = new Uint8Array(N);
    const q = new Int32Array(N);
    const pieces = [];
    for (let i = 0; i < N; i++) {
      if (!inside[i] || vis[i]) continue;
      let qh = 0, qt = 0;
      vis[i] = 1; q[qt++] = i;
      let area = 0, sumX = 0, sumY = 0;
      let maxD = -1;
      const compPixels = [];
      while (qh < qt) {
        const cur = q[qh++];
        const cx = cur % GW, cy = (cur - cx) / GW;
        area++; sumX += cx; sumY += cy;
        compPixels.push(cur);
        if (dist[cur] > maxD) maxD = dist[cur];
        if (cx > 0 && inside[cur - 1] && !vis[cur - 1]) { vis[cur - 1] = 1; q[qt++] = cur - 1; }
        if (cx < GW - 1 && inside[cur + 1] && !vis[cur + 1]) { vis[cur + 1] = 1; q[qt++] = cur + 1; }
        if (cy > 0 && inside[cur - GW] && !vis[cur - GW]) { vis[cur - GW] = 1; q[qt++] = cur - GW; }
        if (cy < GH - 1 && inside[cur + GW] && !vis[cur + GW]) { vis[cur + GW] = 1; q[qt++] = cur + GW; }
      }
      // Chọn điểm có độ sâu lớn nhất (>= 92% maxD) và gần trọng tâm mảnh nhất -> đẹp mắt & chính giữa 100%!
      const avgX = sumX / area, avgY = sumY / area;
      const dCut = maxD * 0.92;
      let bestP = compPixels[0], bestScore = Infinity;
      for (let k = 0; k < compPixels.length; k++) {
        const p = compPixels[k];
        if (dist[p] < dCut) continue;
        const px = p % GW, py = (p - px) / GW;
        const sc = (px - avgX) * (px - avgX) + (py - avgY) * (py - avgY) - dist[p] * 4;
        if (sc < bestScore) { bestScore = sc; bestP = p; }
      }
      const bx = Math.round(((bestP % GW) + 0.5) * (W / GW));
      const by = Math.round((Math.floor(bestP / GW) + 0.5) * (H / GH));
      pieces.push({ area, x: bx, y: by });
    }

    pieces.sort((a, b) => b.area - a.area);
    const maxA = pieces[0].area;
    const anchors = [];
    for (let k = 0; k < pieces.length && anchors.length < 4; k++) {
      if (k === 0 || (pieces[k].area >= maxA * 0.16 && pieces[k].area >= 10)) {
        anchors.push({ x: pieces[k].x, y: pieces[k].y });
      }
    }
    return { cx: anchors[0].x, cy: anchors[0].y, anchors };
  }

  // =========================================================
  // Tách vùng kín chính xác 100% theo viền đen cho mọi tranh svgBook
  // -> Nhận diện cả đường nét mảnh chống răng cưa -> KHÔNG BAO GIỜ gộp nhầm vùng!
  // -> Không bao giờ tô ra ngoài hình! Ngôi sao đặt 100% ĐÚNG TÂM bên trong vùng!
  // =========================================================
  function segmentSvgBook(img, W, H, mainColorKey) {
    const AW = 480, AH = 280;
    const natW = img.naturalWidth || 300;
    const natH = img.naturalHeight || 300;
    const padX = 110, padY = 24;
    const scale = Math.min((W - padX * 2) / natW, (H - padY * 2) / natH);
    const drawW = Math.round(natW * scale);
    const drawH = Math.round(natH * scale);
    const drawX = Math.round((W - drawW) / 2);
    const drawY = Math.round((H - drawH) / 2);

    const drawBox = { x: drawX, y: drawY, w: drawW, h: drawH };
    const ana = document.createElement("canvas");
    ana.width = AW; ana.height = AH;
    const actx = ana.getContext("2d", { willReadFrequently: true });
    // Vẽ lên nền trắng tinh trước -> mọi nét đen dù mảnh 1px bị anti-alias cũng hiện rõ lum < 690!
    actx.fillStyle = "#FFFFFF";
    actx.fillRect(0, 0, AW, AH);
    actx.drawImage(img, drawX / 2, drawY / 2, drawW / 2, drawH / 2);

    let data;
    try {
      data = actx.getImageData(0, 0, AW, AH).data;
    } catch (e) {
      return { ok: false, drawBox, regMap: null, regions: [], aw: AW, ah: AH };
    }

    const N = AW * AH;
    const wall = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      const lum = data[i * 4] + data[i * 4 + 1] + data[i * 4 + 2];
      if (lum < 690) wall[i] = 1;
    }

    // BFS nhiều lượt thông minh: thử 0px trước (giữ nguyên mọi vách ngăn mảnh!), chỉ bịt 1px/2px nếu hình có khe hở ngoài!
    function runBfsPass(dilateSteps) {
      let curWall = new Uint8Array(wall);
      for (let step = 0; step < dilateSteps; step++) {
        const nxt = new Uint8Array(curWall);
        for (let y = 1; y < AH - 1; y++) {
          const row = y * AW;
          for (let x = 1; x < AW - 1; x++) {
            const idx = row + x;
            if (curWall[idx]) {
              nxt[idx - 1] = 1; nxt[idx + 1] = 1;
              nxt[idx - AW] = 1; nxt[idx + AW] = 1;
            }
          }
        }
        curWall = nxt;
      }

      const regMap = new Int32Array(N);
      const queue = new Int32Array(N);
      let qh = 0, qt = 0;
      const seedBg = (idx) => {
        if (!curWall[idx] && regMap[idx] === 0) { regMap[idx] = 1; queue[qt++] = idx; }
      };
      for (let x = 0; x < AW; x++) { seedBg(x); seedBg((AH - 1) * AW + x); }
      for (let y = 0; y < AH; y++) { seedBg(y * AW); seedBg(y * AW + AW - 1); }

      while (qh < qt) {
        const cur = queue[qh++];
        const cx = cur % AW, cy = (cur - cx) / AW;
        if (cx > 0) { const n = cur - 1; if (!curWall[n] && regMap[n] === 0) { regMap[n] = 1; queue[qt++] = n; } }
        if (cx < AW - 1) { const n = cur + 1; if (!curWall[n] && regMap[n] === 0) { regMap[n] = 1; queue[qt++] = n; } }
        if (cy > 0) { const n = cur - AW; if (!curWall[n] && regMap[n] === 0) { regMap[n] = 1; queue[qt++] = n; } }
        if (cy < AH - 1) { const n = cur + AW; if (!curWall[n] && regMap[n] === 0) { regMap[n] = 1; queue[qt++] = n; } }
      }

      const comps = [];
      let nextId = 2;
      let totalArea = 0;
      for (let i = 0; i < N; i++) {
        if (curWall[i] || regMap[i] !== 0) continue;
        const cid = nextId++;
        qh = 0; qt = 0;
        regMap[i] = cid;
        queue[qt++] = i;
        let area = 0, sumX = 0, sumY = 0;
        let minX = AW, minY = AH, maxX = 0, maxY = 0;
        while (qh < qt) {
          const cur = queue[qh++];
          const cx = cur % AW, cy = (cur - cx) / AW;
          area++; sumX += cx; sumY += cy;
          if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
          if (cx > 0) { const n = cur - 1; if (!curWall[n] && regMap[n] === 0) { regMap[n] = cid; queue[qt++] = n; } }
          if (cx < AW - 1) { const n = cur + 1; if (!curWall[n] && regMap[n] === 0) { regMap[n] = cid; queue[qt++] = n; } }
          if (cy > 0) { const n = cur - AW; if (!curWall[n] && regMap[n] === 0) { regMap[n] = cid; queue[qt++] = n; } }
          if (cy < AH - 1) { const n = cur + AW; if (!curWall[n] && regMap[n] === 0) { regMap[n] = cid; queue[qt++] = n; } }
        }
        if (area >= 24) {
          totalArea += area;
          comps.push({ cid, area, cx: Math.round((sumX / area) * 2), cy: Math.round((sumY / area) * 2), minX, minY, maxX, maxY });
        }
      }
      return { regMap, curWall, comps, nextId, totalArea, dilateSteps };
    }

    const boxArea = (drawW / 2) * (drawH / 2);
    let pass = runBfsPass(0);
    if (pass.totalArea < boxArea * 0.16 || pass.comps.length < 2) {
      const pass1 = runBfsPass(1);
      if (pass1.totalArea > pass.totalArea && pass1.totalArea < boxArea * 0.92) pass = pass1;
      if (pass.totalArea < boxArea * 0.16 || pass.comps.length < 2) {
        const pass2 = runBfsPass(2);
        if (pass2.totalArea > pass.totalArea && pass2.totalArea < boxArea * 0.92) pass = pass2;
      }
    }
    const { regMap, curWall, comps, nextId, dilateSteps } = pass;

    if (!comps.length) {
      return { ok: false, drawBox, regMap: null, regions: [], aw: AW, ah: AH };
    }

    // Sắp xếp từ vùng lớn nhất đến nhỏ nhất; chọn tối đa 7 vùng rõ ràng cho bé 3–4 tuổi
    comps.sort((a, b) => b.area - a.area);
    const palette = SAMPLE_PALETTES[mainColorKey] || SAMPLE_PALETTES.orange;
    const cidToRegIdx = new Int32Array(nextId).fill(-1);
    const regions = [];

    const maxTrack = Math.min(comps.length, 42);
    let requiredCnt = 0;
    const expandR = Math.min(2, dilateSteps + 1);
    for (let k = 0; k < maxTrack; k++) {
      const cp = comps[k];
      const isReq = (cp.area >= 220 && requiredCnt < 7) || (k === 0);
      if (isReq) requiredCnt++;
      const rIdx = regions.length;
      cidToRegIdx[cp.cid] = rIdx;
      const hintColor = palette[rIdx % palette.length];
      const colObj = COLOR_BY_KEY.get(hintColor) || COLORS[0];
      const glowHex = glowAccentFor(hintColor);

      // Tạo maskCanvas riêng cho ĐÚNG vùng này (chỉ tràn nhẹ vào viền đen, TUYỆT ĐỐI KHÔNG lem sang vùng khác!)
      const mCv = document.createElement("canvas");
      mCv.width = AW; mCv.height = AH;
      const mCtx = mCv.getContext("2d", { willReadFrequently: true });
      const mImg = mCtx.createImageData(AW, AH);
      const md = mImg.data;
      const pts = [];
      const pad = expandR;
      const y0 = Math.max(0, cp.minY - pad), y1 = Math.min(AH - 1, cp.maxY + pad);
      const x0 = Math.max(0, cp.minX - pad), x1 = Math.min(AW - 1, cp.maxX + pad);

      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const p = y * AW + x;
          let hit = regMap[p] === cp.cid;
          if (!hit && curWall[p]) {
            let nearSelf = false, nearOther = false;
            for (let dy = -expandR; dy <= expandR && !nearOther; dy++) {
              const ny = y + dy;
              if (ny < 0 || ny >= AH) continue;
              for (let dx = -expandR; dx <= expandR; dx++) {
                const nx = x + dx;
                if (nx < 0 || nx >= AW) continue;
                const nb = regMap[ny * AW + nx];
                if (nb === cp.cid) nearSelf = true;
                else if (nb >= 2 && nb !== cp.cid) { nearOther = true; break; }
              }
            }
            if (nearSelf && !nearOther) hit = true;
          }
          if (hit) {
            const off = p * 4;
            md[off] = 255; md[off + 1] = 255; md[off + 2] = 255; md[off + 3] = 255;
            if (regMap[p] === cp.cid && (x % 6 === 0) && (y % 6 === 0)) pts.push([x * 2, y * 2]);
          }
        }
      }
      mCtx.putImageData(mImg, 0, 0);

      // Tìm vị trí ngôi sao CHÍNH XÁC 100% nằm sâu bên trong vùng (kể cả cầu vồng cong, vòng tròn rỗng, cánh...)
      const anchorInfo = findInteriorAnchorsFromMask(mCv, W, H, cp.cx, cp.cy);
      if (!pts.length) pts.push([anchorInfo.cx, anchorInfo.cy]);

      // Tạo tintCanvas riêng cho hiệu ứng sáng dịu & Hình mẫu
      const tCv = document.createElement("canvas");
      tCv.width = AW; tCv.height = AH;
      const tCtx = tCv.getContext("2d");
      tCtx.drawImage(mCv, 0, 0);
      tCtx.globalCompositeOperation = "source-in";
      tCtx.fillStyle = colObj.hex === "rainbow" ? "#F472B6" : colObj.hex;
      tCtx.fillRect(0, 0, AW, AH);

      // Tạo edgeCanvas nổi bật bám khít đúng đường viền vùng
      const eCv = buildMaskEdgeCanvas(mCv, glowHex);

      // Đặt tên vị trí CHÍNH XÁC 100% theo tâm thực tế (không bao giờ gọi cầu vồng/ô tô là "phần đầu" hay "cái chân"!)
      const relY = (anchorInfo.cy - drawBox.y) / Math.max(1, drawBox.h);
      const relX = (anchorInfo.cx - drawBox.x) / Math.max(1, drawBox.w);
      let partVi = "Phần ở giữa", partEn = "Center area";
      if (relY < 0.34) { partVi = "Phần phía trên"; partEn = "Top area"; }
      else if (relY > 0.68) { partVi = "Phần phía dưới"; partEn = "Bottom area"; }
      else if (relX < 0.36) { partVi = "Phần bên trái"; partEn = "Left side"; }
      else if (relX > 0.64) { partVi = "Phần bên phải"; partEn = "Right side"; }

      regions.push({
        id: "seg_" + rIdx,
        vi: partVi,
        en: partEn,
        hintColor,
        cx: anchorInfo.cx,
        cy: anchorInfo.cy,
        anchors: anchorInfo.anchors,
        required: isReq,
        maskCanvas: mCv,
        tintCanvas: tCv,
        edgeCanvas: eCv,
        pts,
        hit: new Uint8Array(pts.length),
        hitCount: 0,
        done: false,
        lastColor: colObj.hex
      });
    }

    // Gán lại regMap thành index trực tiếp của mảng regions (-1 là ngoài hình / đường viền)
    const fastMap = new Int16Array(N).fill(-1);
    for (let i = 0; i < N; i++) {
      const c = regMap[i];
      if (c >= 2 && c < nextId && cidToRegIdx[c] >= 0) fastMap[i] = cidToRegIdx[c];
    }

    return { ok: true, drawBox, fastMap, regions, aw: AW, ah: AH };
  }

  // =========================================================
  // Khởi chạy phiên tương tác tô màu nhiều vùng (60fps)
  // =========================================================
  function mountStage(pack, itemIndex, helpers) {
    cleanupSession();

    const shell = document.getElementById("mc-stage-shell");
    const wsEl = document.getElementById("mc-workspace");
    const refCol = document.getElementById("mc-ref-col");
    const wrap = document.getElementById("mc-canvas-wrap");
    const mainCanvas = document.getElementById("mc-canvas-main");
    const fxCanvas = document.getElementById("mc-canvas-fx");
    const refCanvas = document.getElementById("mc-ref-canvas");
    const refCard = document.getElementById("mc-ref-card");
    const cursorEl = document.getElementById("mc-cursor");
    const cursorNib = document.getElementById("mc-cursor-nib");
    const guideEl = document.getElementById("mc-guide-hand");
    const pctFill = document.getElementById("mc-pct-fill");
    const pctText = document.getElementById("mc-pct-text");
    const hintChip = document.getElementById("mc-hint-chip");
    const hintDot = document.getElementById("mc-hint-dot");
    const hintText = document.getElementById("mc-hint-text");
    const btnUndo = document.getElementById("mc-btn-undo");
    if (!wrap || !mainCanvas || !fxCanvas) return;

    const idx = Math.max(0, Math.min(itemIndex || 0, pack.items.length - 1));
    const item = pack.items[idx];
    const W = mainCanvas.width;
    const H = mainCanvas.height;
    const mainCtx = mainCanvas.getContext("2d");
    const fxCtx = fxCanvas.getContext("2d");

    // Canvas lưu nét cọ thật của bé + scratchCanvas để khóa tuyệt đối nét trong 1 vùng duy nhất
    const paintCanvas = document.createElement("canvas");
    paintCanvas.width = W; paintCanvas.height = H;
    const paintCtx = paintCanvas.getContext("2d");

    const strokeCanvas = document.createElement("canvas");
    strokeCanvas.width = W; strokeCanvas.height = H;
    const strokeCtx = strokeCanvas.getContext("2d");

    const undoStack = [];
    const stickers = [];
    function pushUndoSnapshot() {
      const snap = document.createElement("canvas");
      snap.width = W; snap.height = H;
      snap.getContext("2d").drawImage(paintCanvas, 0, 0);
      const regStates = regions.map((r) => ({ done: r.done, hitCount: r.hitCount, hit: new Uint8Array(r.hit), lastColor: r.lastColor }));
      const stkSnap = stickers.map((s) => ({ ...s }));
      undoStack.push({ snap, regStates, stkSnap, hintRegionIdx: session.hintRegionIdx, completed: session.completed });
      if (undoStack.length > 14) undoStack.shift();
      if (btnUndo) btnUndo.disabled = false;
    }
    function doUndo() {
      if (!undoStack.length) return;
      const entry = undoStack.pop();
      paintCtx.clearRect(0, 0, W, H);
      paintCtx.drawImage(entry.snap, 0, 0);
      stickers.length = 0;
      if (entry.stkSnap) entry.stkSnap.forEach((s) => stickers.push(s));
      if (entry.regStates && entry.regStates.length === regions.length) {
        regions.forEach((r, i) => {
          r.done = entry.regStates[i].done;
          r.hitCount = entry.regStates[i].hitCount;
          r.hit = new Uint8Array(entry.regStates[i].hit);
          r.lastColor = entry.regStates[i].lastColor;
        });
        session.hintRegionIdx = entry.hintRegionIdx;
        session.completed = entry.completed;
        if (!session.completed) wrap.classList.remove("is-complete");
        updateOverallProgress();
        syncPaletteAndHintUI();
      }
      if (btnUndo) btnUndo.disabled = undoStack.length === 0;
      helpers.playUrl(SFX("tap"), true);
    }

    // Khởi tạo danh sách vùng tô KHÔNG CHỒNG LẤN cho tranh vector (tự đục bỏ phần bị che phía trên -> tô 100% đúng từng vùng!)
    const allVecPaths = !item.svgBook ? item.regions.map((r) => new Path2D(r.d)) : [];
    let regions = item.regions.map((raw, idxSelf) => {
      const path2d = allVecPaths[idxSelf] || new Path2D(raw.d);
      let maskCanvas = null;
      let tintCanvas = null;
      let edgeCanvas = null;
      let anchorInfo = { cx: raw.cx, cy: raw.cy, anchors: [{ x: raw.cx, y: raw.cy }] };
      const pts = [];

      if (!item.svgBook) {
        const mCv = document.createElement("canvas");
        mCv.width = W; mCv.height = H;
        const mCtx = mCv.getContext("2d", { willReadFrequently: true });
        mCtx.fillStyle = "#FFFFFF";
        mCtx.fill(path2d);
        mCtx.globalCompositeOperation = "destination-out";
        for (let j = idxSelf + 1; j < allVecPaths.length; j++) {
          mCtx.fill(allVecPaths[j]);
        }
        mCtx.globalCompositeOperation = "source-over";
        maskCanvas = mCv;

        const colObj = COLOR_BY_KEY.get(raw.hintColor) || COLORS[0];
        const glowHex = glowAccentFor(raw.hintColor);
        const tintHex = (colObj.key === "white" || colObj.key === "silver") ? "#38BDF8" : (colObj.hex === "rainbow" ? "#EC4899" : colObj.hex);
        const tCv = document.createElement("canvas");
        tCv.width = W; tCv.height = H;
        const tCtx = tCv.getContext("2d");
        tCtx.drawImage(mCv, 0, 0);
        tCtx.globalCompositeOperation = "source-in";
        tCtx.fillStyle = tintHex;
        tCtx.fillRect(0, 0, W, H);
        tintCanvas = tCv;
        edgeCanvas = buildMaskEdgeCanvas(mCv, glowHex);

        // Tìm vị trí ngôi sao CHÍNH XÁC 100% nằm sâu bên trong từng mảnh hiển thị (2 bánh xe, cầu vồng, vỏ dưa, chân cua...)
        anchorInfo = findInteriorAnchorsFromMask(mCv, W, H, raw.cx, raw.cy);

        // Lấy lưới điểm chấm mẫu dày & phủ trọn màn hình để cả vùng mảnh cũng nhận diện mượt
        const mData = mCtx.getImageData(0, 0, W, H).data;
        const STEP = 12;
        for (let y = 12; y < H - 12; y += STEP) {
          for (let x = 12; x < W - 12; x += STEP) {
            if (mData[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
          }
        }
      }
      if (!pts.length) pts.push([anchorInfo.cx, anchorInfo.cy]);
      return {
        id: raw.id, vi: raw.vi, en: raw.en, hintColor: raw.hintColor,
        cx: anchorInfo.cx, cy: anchorInfo.cy, anchors: anchorInfo.anchors, required: true,
        path2d, maskCanvas, tintCanvas, edgeCanvas,
        pts, hit: new Uint8Array(pts.length), hitCount: 0, done: false,
        lastColor: (COLOR_BY_KEY.get(raw.hintColor) || COLORS[0]).hex
      };
    });

    // Dựng sẵn lớp đường viền đen KHÔNG CHỒNG CHÉO cho tranh vector (xóa sạch nét khuất bên dưới các lớp đè lên như cột đèn/tai/nóc xe!)
    let outlineCanvas = null;
    if (!item.svgBook) {
      outlineCanvas = document.createElement("canvas");
      outlineCanvas.width = W; outlineCanvas.height = H;
      const olCtx = outlineCanvas.getContext("2d");
      olCtx.strokeStyle = "#1E293B";
      olCtx.lineWidth = 6.5;
      olCtx.lineCap = "round";
      olCtx.lineJoin = "round";
      regions.forEach((rg) => {
        olCtx.save();
        olCtx.globalCompositeOperation = "destination-out";
        olCtx.fillStyle = "#000000";
        olCtx.fill(rg.path2d);
        olCtx.restore();
        olCtx.stroke(rg.path2d);
      });
    }

    // Bảng tra cứu pixel tức thì O(1) cho tranh vector -> 100% khớp tuyệt đối với maskCanvas & edgeCanvas!
    const VAW = 480, VAH = 280;
    let vecFastMap = null;
    if (!item.svgBook) {
      vecFastMap = new Int16Array(VAW * VAH).fill(-1);
      regions.forEach((rg, rIdx) => {
        if (!rg.maskCanvas) return;
        const mData = rg.maskCanvas.getContext("2d").getImageData(0, 0, W, H).data;
        for (let y = 0; y < VAH; y++) {
          for (let x = 0; x < VAW; x++) {
            if (mData[((y * 2) * W + (x * 2)) * 4 + 3] > 128) vecFastMap[y * VAW + x] = rIdx;
          }
        }
      });
    }
    let svgImg = null;
    let svgSeg = null; // { ok, drawBox, fastMap, aw, ah }

    const session = {
      alive: true,
      rafId: 0,
      completed: false,
      hue: 0,
      particles: [],
      rings: [],
      popups: [],
      sweep: 0,
      lastFw: 0,
      combo: 0,
      lastPoints: new Map(),
      hintRegionIdx: 0,
      hasStarted: false,
      helpers
    };
    activeSession = session;

    const A = window.KIDPLUS_ARCADE_AUDIO || null;
    if (A && magicStore.bgmOn) {
      A.start("royal_jewel", helpers, () => !!(magicStore.bgmOn && session.alive));
    }

    function spawnRing(x, y, color, maxR) {
      session.rings.push({ x, y, r: 10, maxR: maxR || 95, col: color || "#FACC15", life: 1 });
    }
    function spawnPopup(x, y, text, color) {
      const cx = Math.max(120, Math.min(W - 120, x));
      const cy = Math.max(54, Math.min(H - 54, y));
      session.popups.push({ x: cx, y: cy, text, col: color || "#FEF08A", life: 1 });
    }
    function playRealItemCry() {
      const rule = resolveRealCryForItem(item);
      if (helpers.soundOn && helpers.soundOn()) {
        helpers.playUrl(rule.mp3, true);
      }
      spawnRing(W * 0.5, H * 0.48, "#FACC15", 160);
      spawnParticles(W * 0.5, H * 0.45, 22, true);
      spawnPopup(W * 0.5, H * 0.25, rule.cry, "#FEF08A");
      wrap.classList.remove("is-bounce");
      void wrap.offsetWidth;
      wrap.classList.add("is-bounce");
    }

    // Vẽ 5 nền giấy & khung tranh nghệ thuật 3D
    function drawPaperBackdrop(ctx, themeKey, tSec, isExport) {
      if (themeKey === "rainbow") {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#FEF3C7");
        g.addColorStop(0.28, "#FCE7F3");
        g.addColorStop(0.58, "#E0F2FE");
        g.addColorStop(1, "#DCFCE7");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        const drift = isExport ? 0 : Math.sin(tSec * 0.5) * 14;
        [[110 + drift, 84, 34], [148 + drift, 78, 42], [186 + drift, 86, 30], [800 - drift, 94, 34], [836 - drift, 88, 40]].forEach(([cx, cy, r]) => {
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
      } else if (themeKey === "night") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#1E1B4B");
        g.addColorStop(0.65, "#312E81");
        g.addColorStop(1, "#4338CA");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        for (let i = 0; i < 28; i++) {
          const sx = ((i * 137) % (W - 40)) + 20;
          const sy = ((i * 73) % (H - 40)) + 20;
          const tw = isExport ? 0.85 : (0.35 + 0.65 * Math.abs(Math.sin(tSec * 2.2 + i)));
          ctx.globalAlpha = tw;
          ctx.fillStyle = i % 3 === 0 ? "#FEF08A" : "#FFFFFF";
          ctx.beginPath(); ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (themeKey === "meadow") {
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.68);
        sky.addColorStop(0, "#BAE6FD");
        sky.addColorStop(1, "#F0F9FF");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#FDE047";
        ctx.beginPath(); ctx.arc(82, 74, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#86EFAC";
        ctx.beginPath();
        ctx.moveTo(0, H * 0.72);
        ctx.quadraticCurveTo(W * 0.3, H * 0.62, W * 0.62, H * 0.72);
        ctx.quadraticCurveTo(W * 0.84, H * 0.78, W, H * 0.68);
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
        ctx.fill();
      } else if (themeKey === "gold") {
        ctx.fillStyle = "#FFFBEB";
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 18;
        ctx.strokeRect(9, 9, W - 18, H - 18);
        ctx.strokeStyle = "#FDE047";
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 22, W - 44, H - 44);
        ctx.restore();
      } else {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, W, H);
      }

      // Khung sáng êm dịu cho tranh nét đen svgBook khi dùng nền màu đậm (để hiệu ứng multiply luôn rực rỡ 100%)
      if (item.svgBook && themeKey !== "paper" && svgSeg && svgSeg.drawBox) {
        const b = svgSeg.drawBox;
        ctx.save();
        ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
        ctx.beginPath();
        const rx = Math.max(16, b.x - 16), ry = Math.max(12, b.y - 12);
        const rw = Math.min(W - rx * 2, b.w + 32), rh = Math.min(H - ry * 2, b.h + 24);
        if (ctx.roundRect) ctx.roundRect(rx, ry, rw, rh, 28);
        else ctx.rect(rx, ry, rw, rh);
        ctx.fill();
        ctx.restore();
      }
    }

    // Vẽ Hình Mẫu Có Màu (tự động cho cả tranh vector lẫn tranh nét đen svgBook!)
    function renderReferencePreview() {
      if (!refCanvas) return;
      const rCtx = refCanvas.getContext("2d");
      const rw = refCanvas.width, rh = refCanvas.height;
      rCtx.clearRect(0, 0, rw, rh);
      rCtx.fillStyle = "#FFFFFF";
      rCtx.fillRect(0, 0, rw, rh);
      rCtx.save();
      rCtx.scale(rw / W, rh / H);

      if (item.svgBook) {
        if (svgSeg && svgSeg.ok) {
          regions.forEach((rg) => {
            if (rg.tintCanvas) rCtx.drawImage(rg.tintCanvas, 0, 0, W, H);
          });
        }
        if (svgImg && svgImg.complete && svgImg.naturalWidth > 0 && svgSeg) {
          const b = svgSeg.drawBox;
          rCtx.save();
          rCtx.globalCompositeOperation = "multiply";
          rCtx.drawImage(svgImg, b.x, b.y, b.w, b.h);
          rCtx.restore();
        }
      } else {
        regions.forEach((rg) => {
          const c = COLOR_BY_KEY.get(rg.hintColor) || COLORS[0];
          rCtx.fillStyle = c.hex === "rainbow" ? "#F472B6" : c.hex;
          rCtx.fill(rg.path2d);
        });
        if (outlineCanvas) {
          rCtx.drawImage(outlineCanvas, 0, 0);
        } else {
          rCtx.strokeStyle = "#1E293B"; rCtx.lineWidth = 7; rCtx.lineCap = "round"; rCtx.lineJoin = "round";
          regions.forEach((rg) => rCtx.stroke(rg.path2d));
        }
        if (typeof item.details === "function") item.details(rCtx);
      }
      rCtx.restore();
    }

    // Nếu là tranh svgBook -> tải ảnh SVG nét đen và tự tách vùng kín chính xác 100%!
    if (item.svgBook) {
      svgImg = new Image();
      svgImg.onload = () => {
        if (!session.alive) return;
        const seg = segmentSvgBook(svgImg, W, H, item.defaultHintColor || "orange");
        svgSeg = seg;
        if (seg.ok && seg.regions.length) {
          regions = seg.regions;
          session.hintRegionIdx = findNextUndoneRegion(0);
          if (magicStore.hintMode && regions[session.hintRegionIdx]) {
            magicStore.selectedColor = regions[session.hintRegionIdx].hintColor;
          }
          updateOverallProgress();
          syncPaletteAndHintUI();
        }
        renderReferencePreview();
      };
      svgImg.src = helpers.assetUrl(item.svgBook);
    } else {
      renderReferencePreview();
    }

    function currentColorObj() {
      return COLOR_BY_KEY.get(magicStore.selectedColor) || COLORS[0];
    }

    function syncCursorColor() {
      const c = currentColorObj();
      if (!cursorNib) return;
      const isRainbow = c.key === "rainbow";
      const isEraser = c.key === "eraser";
      cursorNib.classList.toggle("is-rainbow", isRainbow);
      cursorNib.classList.toggle("is-eraser", isEraser);
      cursorNib.innerHTML = makeToolCursorSvg(magicStore.brushStyle || "spray", c.hex, isRainbow, isEraser);
    }
    syncCursorColor();

    function requiredRegions() {
      const req = regions.filter((r) => r.required !== false);
      return req.length ? req : regions;
    }

    function findNextUndoneRegion(fromIdx) {
      for (let step = 0; step < regions.length; step++) {
        const i = (fromIdx + step) % regions.length;
        if (regions[i].required !== false && !regions[i].done) return i;
      }
      return -1;
    }

    function syncPaletteAndHintUI() {
      const hintOn = !!magicStore.hintMode;
      const refOn = magicStore.refMode !== false;
      const hintReg = hintOn && session.hintRegionIdx >= 0 ? regions[session.hintRegionIdx] : null;
      const sugColor = hintReg ? (COLOR_BY_KEY.get(hintReg.hintColor) || COLORS[0]) : null;
      const selKey = magicStore.selectedColor;

      if (refCard) refCard.classList.toggle("is-hidden", !refOn);
      const showLeftCol = refOn || (hintOn && !session.completed);
      if (refCol) refCol.classList.toggle("is-hidden", !showLeftCol);
      if (wsEl) wsEl.classList.toggle("has-ref", showLeftCol);
      if (!refOn && wsEl) wsEl.classList.remove("is-ref-zoomed");
      const btnRef = document.getElementById("mc-btn-ref");
      if (btnRef) {
        btnRef.classList.toggle("is-active", refOn);
        btnRef.textContent = refOn ? helpers.t("🖼️ Mẫu: BẬT", "🖼️ Sample: ON") : helpers.t("🖼️ Mẫu: TẮT", "🖼️ Sample: OFF");
      }
      const btnTapFill = document.getElementById("mc-btn-tapfill");
      if (btnTapFill) {
        const isFill = magicStore.brushStyle === "fill";
        btnTapFill.classList.toggle("is-fill-on", isFill);
        btnTapFill.innerHTML = `${FILL_ICON_SVG}<span>${isFill ? helpers.t("Chạm tô: BẬT", "Tap Fill: ON") : helpers.t("Chạm tô", "Tap Fill")}</span>`;
      }
      const btnPaper = document.getElementById("mc-btn-paper");
      if (btnPaper) {
        const pt = PAPER_THEMES.find((p) => p.key === magicStore.paperTheme) || PAPER_THEMES[0];
        btnPaper.textContent = `${pt.icon} ${helpers.t(pt.vi, pt.en)}`;
      }
      const btnBgm = document.getElementById("mc-btn-bgm");
      if (btnBgm) {
        btnBgm.classList.toggle("is-active", !!magicStore.bgmOn);
        btnBgm.textContent = `🎵 ${magicStore.bgmOn ? helpers.t("Nhạc", "Music") : helpers.t("Tắt nhạc", "Muted")}`;
      }
      const stkBar = document.getElementById("mc-sticker-bar");
      if (stkBar) {
        stkBar.classList.toggle("is-show", magicStore.brushStyle === "sticker");
        stkBar.querySelectorAll(".mc-stk-chip").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.stk === magicStore.selectedSticker);
        });
      }

      if (hintChip) {
        if (hintOn && hintReg && !session.completed) {
          hintChip.style.display = "";
          if (hintDot) hintDot.style.background = sugColor.hex === "rainbow" ? "#EC4899" : sugColor.hex;
          if (hintText) {
            hintText.textContent = helpers.t(
              `🔊 ${hintReg.vi} · Màu ${sugColor.vi}`,
              `🔊 ${hintReg.en} · ${sugColor.en}`
            );
          }
        } else {
          hintChip.style.display = "none";
        }
      }

      if (guideEl && !session.hasStarted && hintReg) {
        guideEl.style.left = ((hintReg.cx / W) * 100) + "%";
        guideEl.style.top = ((hintReg.cy / H) * 100) + "%";
      }

      const box = document.getElementById("mc-swatches");
      if (box) {
        box.querySelectorAll(".mc-crayon").forEach((btn) => {
          const k = btn.dataset.color;
          const isSel = k === selKey;
          const isSug = !!(hintOn && sugColor && !session.completed && k === sugColor.key);
          btn.classList.toggle("is-selected", isSel);
          btn.classList.toggle("is-suggested", isSug);
          if (k !== "eraser") {
            let star = btn.querySelector(".mc-crayon-star");
            if (isSug && !star) {
              star = document.createElement("span");
              star.className = "mc-crayon-star";
              star.textContent = "★";
              btn.appendChild(star);
            } else if (!isSug && star) star.remove();
          }
        });
      }

      const brushBox = document.getElementById("mc-brush-styles");
      if (brushBox) {
        brushBox.querySelectorAll(".mc-brush-btn").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.style === magicStore.brushStyle);
        });
      }

      const btnHint = document.getElementById("mc-btn-hint");
      if (btnHint) {
        btnHint.classList.toggle("is-hint-on", hintOn);
        btnHint.textContent = hintOn ? helpers.t("🎯 Đúng vùng", "🎯 Guided") : helpers.t("🎨 Tự do", "🎨 Free");
      }
      const btnHover = document.getElementById("mc-btn-hover");
      if (btnHover) {
        btnHover.classList.toggle("is-active", !!magicStore.hoverPaint);
        btnHover.textContent = magicStore.hoverPaint ? helpers.t("🖱️ Di là tô: BẬT", "🖱️ Hover: ON") : helpers.t("✍️ Chạm kéo để tô", "✍️ Drag to Paint");
      }
      const btnSize = document.getElementById("mc-btn-size");
      if (btnSize) {
        const big = magicStore.brushScale > 1.1;
        btnSize.classList.toggle("is-active", big);
        btnSize.textContent = big ? helpers.t("⚪ Cọ to", "⚪ Huge") : helpers.t("🔵 Cọ vừa", "🔵 Normal");
      }
      syncCursorColor();
    }

    if (magicStore.hintMode && regions[0]) {
      magicStore.selectedColor = regions[0].hintColor;
    }
    syncPaletteAndHintUI();

    function brushRadius() {
      return Math.round(36 * (magicStore.brushScale || 1));
    }

    // Tìm ĐÚNG vùng kín bên trong hình tại tọa độ (x, y) — O(1) khớp 100% với maskCanvas!
    function hitTestRegion(x, y, preferHintIdx) {
      const fMap = (item.svgBook && svgSeg && svgSeg.ok && svgSeg.fastMap) ? svgSeg.fastMap : vecFastMap;
      const aw = (item.svgBook && svgSeg && svgSeg.ok) ? svgSeg.aw : VAW;
      const ah = (item.svgBook && svgSeg && svgSeg.ok) ? svgSeg.ah : VAH;
      if (fMap) {
        const ax = Math.floor(x / 2), ay = Math.floor(y / 2);
        if (ax < 0 || ax >= aw || ay < 0 || ay >= ah) return -1;
        const direct = fMap[ay * aw + ax];
        if (preferHintIdx >= 0 && direct === preferHintIdx) return preferHintIdx;
        if (preferHintIdx < 0 && direct >= 0) return direct;
        // Khoan dung sát mép 14px khi bật "Tô đúng vùng" để bé dễ chạm các bộ phận nhỏ (đuôi, tai, chân, mỏ)
        const maxR = preferHintIdx >= 0 ? 7 : 2;
        for (let r = 1; r <= maxR; r++) {
          const dirs = [[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r],[r,-r],[-r,r]];
          for (const [dx, dy] of dirs) {
            const nx = ax + dx, ny = ay + dy;
            if (nx >= 0 && nx < aw && ny >= 0 && ny < ah) {
              const nb = fMap[ny * aw + nx];
              if (preferHintIdx >= 0 && nb === preferHintIdx) return preferHintIdx;
              if (preferHintIdx < 0 && nb >= 0) return nb;
            }
          }
        }
        return direct;
      }
      for (let i = regions.length - 1; i >= 0; i--) {
        if (regions[i].path2d && paintCtx.isPointInPath(regions[i].path2d, x, y)) return i;
      }
      return -1;
    }

    function spawnParticles(x, y, count, burst, forcedColor) {
      const palette = forcedColor
        ? [forcedColor, "#FDE047", "#FFFFFF"]
        : ["#EF4444", "#F97316", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#F472B6"];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? (2.5 + Math.random() * 7.2) : (0.7 + Math.random() * 2.4);
        session.particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 3.4 : 0.6),
          size: burst ? (5 + Math.random() * 7) : (4 + Math.random() * 5),
          color: palette[Math.floor(Math.random() * palette.length)],
          life: 1,
          decay: burst ? (0.012 + Math.random() * 0.01) : (0.03 + Math.random() * 0.025),
          kind: burst ? "confetti" : "star",
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25
        });
      }
      if (session.particles.length > 260) session.particles.splice(0, session.particles.length - 260);
    }

    // Hoàn thành 1 vùng tô + tung pháo hoa sao + đọc bộ phận tiếp theo
    function markRegionComplete(regIdx, burstX, burstY, col) {
      const reg = regions[regIdx];
      if (!reg) return;
      reg.done = true;
      reg.hit.fill(1);
      reg.hitCount = reg.pts.length;

      const anchors = (reg.anchors && reg.anchors.length) ? reg.anchors : [{ x: reg.cx, y: reg.cy }];
      const fxCol = col.key === "rainbow" ? "#FACC15" : col.hex;
      anchors.forEach((a) => {
        spawnParticles(a.x, a.y, 18, true, col.key === "rainbow" ? null : col.hex);
        spawnRing(a.x, a.y, fxCol, 105);
      });
      if (burstX != null && burstY != null) {
        spawnParticles(burstX, burstY, 14, true, col.key === "rainbow" ? null : col.hex);
        spawnRing(burstX, burstY, fxCol, 86);
      }
      session.combo += 1;
      const praise = PRAISE_WORDS[(session.combo - 1) % PRAISE_WORDS.length];
      spawnPopup(anchors[0].x, anchors[0].y - 16, praise, "#FEF08A");
      if (A && A.sfxJewelMatch && helpers.soundOn && helpers.soundOn()) A.sfxJewelMatch(true, Math.min(6, session.combo));
      helpers.playUrl(SFX("star1"), true);

      // Khóa phần đuôi nét kéo hiện tại để màu cũ KHÔNG BAO GIỜ lem sang bộ phận tiếp theo trước khi bé nhấc tay!
      session.lastPoints.forEach((lp) => { lp.strokeFinished = true; });

      session.hintRegionIdx = findNextUndoneRegion(regIdx + 1);
      updateOverallProgress();
      syncPaletteAndHintUI();

      // Khen + gọi tên BỘ PHẬN đang sáng gợi ý tiếp theo + nhắc bé chọn màu có dấu sao nếu khác màu!
      if (!session.completed && helpers.soundOn && helpers.soundOn() && helpers.lang !== "en") {
        const nextReg = session.hintRegionIdx >= 0 ? regions[session.hintRegionIdx] : null;
        setTimeout(() => {
          if (!session.alive || session.completed || !nextReg) return;
          speakHintPart(nextReg);
          if (magicStore.hintMode && nextReg.hintColor && magicStore.selectedColor !== nextReg.hintColor) {
            setTimeout(() => {
              if (session.alive && !session.completed && magicStore.selectedColor !== nextReg.hintColor) {
                helpers.playUrl("/app/voices/vi/mc_pick_star.mp3", false);
              }
            }, 2000);
          }
        }, 360);
      }
    }

    // Chế độ CHẠM TÔ LUÔN (1 bấm đổ đầy màu siêu mượt, không cần di chuyển!)
    function instantFillRegion(regIdx, tapX, tapY) {
      const reg = regions[regIdx];
      if (!reg) return;
      if (!session.hasStarted) {
        session.hasStarted = true;
        if (guideEl) guideEl.classList.add("is-hidden");
      }
      const col = currentColorObj();
      const isEraser = col.key === "eraser";

      strokeCtx.clearRect(0, 0, W, H);
      strokeCtx.save();
      if (isEraser) {
        strokeCtx.fillStyle = "#FFFFFF";
        strokeCtx.fillRect(0, 0, W, H);
      } else if (col.key === "rainbow") {
        const rg = strokeCtx.createLinearGradient(120, 60, W - 120, H - 60);
        rg.addColorStop(0, "#EF4444");
        rg.addColorStop(0.2, "#F97316");
        rg.addColorStop(0.4, "#FACC15");
        rg.addColorStop(0.6, "#22C55E");
        rg.addColorStop(0.8, "#38BDF8");
        rg.addColorStop(1, "#EC4899");
        strokeCtx.fillStyle = rg;
        strokeCtx.fillRect(0, 0, W, H);
      } else {
        strokeCtx.fillStyle = col.hex;
        strokeCtx.fillRect(0, 0, W, H);
      }
      if (!isEraser) {
        // Điểm nhẹ kim tuyến lung linh khi chạm đổ màu cho tranh thêm lung linh!
        for (let i = 0; i < 24; i++) {
          const sx = 90 + Math.random() * (W - 180);
          const sy = 36 + Math.random() * (H - 72);
          const gs = 2.6 + Math.random() * 3.4;
          strokeCtx.globalAlpha = 0.72;
          strokeCtx.fillStyle = i % 2 === 0 ? "#FFFFFF" : "#FEF08A";
          strokeCtx.beginPath();
          strokeCtx.moveTo(sx, sy - gs); strokeCtx.quadraticCurveTo(sx, sy, sx + gs, sy);
          strokeCtx.quadraticCurveTo(sx, sy, sx, sy + gs); strokeCtx.quadraticCurveTo(sx, sy, sx - gs, sy);
          strokeCtx.quadraticCurveTo(sx, sy, sx, sy - gs); strokeCtx.fill();
        }
        strokeCtx.globalAlpha = 1;
      }
      if (reg.maskCanvas) {
        strokeCtx.globalCompositeOperation = "destination-in";
        strokeCtx.drawImage(reg.maskCanvas, 0, 0, W, H);
      } else if (reg.path2d) {
        strokeCtx.globalCompositeOperation = "destination-in";
        strokeCtx.fillStyle = "#FFFFFF";
        strokeCtx.fill(reg.path2d);
      }
      strokeCtx.restore();

      paintCtx.save();
      paintCtx.globalCompositeOperation = isEraser ? "destination-out" : "source-over";
      paintCtx.drawImage(strokeCanvas, 0, 0);
      paintCtx.restore();

      if (isEraser) {
        reg.done = false;
        reg.hit.fill(0);
        reg.hitCount = 0;
        session.completed = false;
        wrap.classList.remove("is-complete");
        if (magicStore.hintMode) session.hintRegionIdx = findNextUndoneRegion(regIdx);
        helpers.playUrl(SFX("tap"), true);
        updateOverallProgress();
        syncPaletteAndHintUI();
        return;
      }

      reg.lastColor = col.key === "rainbow" ? "#EC4899" : col.hex;
      if (!reg.done) {
        markRegionComplete(regIdx, tapX, tapY, col);
      } else {
        // Đổi màu lại vùng đã tô rồi -> vẫn nổ sao xinh & phát tiếng vui!
        spawnParticles(tapX, tapY, 16, false, col.key === "rainbow" ? null : col.hex);
        playMarimba(helpers.soundOn());
        updateOverallProgress();
      }
    }

    // Vẽ nét cọ bị KHÓA CỨNG trong ĐÚNG 1 vùng duy nhất (regIdx) — không bao giờ lem ra ngoài hay đè vùng kế bên!
    function paintInRegion(regIdx, x0, y0, x1, y1) {
      const reg = regions[regIdx];
      if (!reg) return;
      if (!session.hasStarted) {
        session.hasStarted = true;
        if (guideEl) guideEl.classList.add("is-hidden");
      }

      const col = currentColorObj();
      const isEraser = col.key === "eraser";
      const r = brushRadius();
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const steps = Math.max(1, Math.ceil(dist / 9));

      strokeCtx.clearRect(0, 0, W, H);
      strokeCtx.save();
      if (!reg.maskCanvas && reg.path2d) strokeCtx.clip(reg.path2d);

      let strokeHex = isEraser ? "#FFFFFF" : col.hex;
      const bStyle = isEraser ? "marker" : (magicStore.brushStyle || "marker");

      for (let i = 0; i <= steps; i++) {
        const tVal = i / steps;
        const px = x0 + (x1 - x0) * tVal;
        const py = y0 + (y1 - y0) * tVal;

        if (col.key === "rainbow") {
          session.hue = (session.hue + 2.4) % 360;
          strokeHex = `hsl(${session.hue}, 92%, 56%)`;
        }

        if (bStyle === "crayon") {
          strokeCtx.globalAlpha = 0.58;
          strokeCtx.fillStyle = strokeHex;
          strokeCtx.beginPath(); strokeCtx.arc(px, py, r * 0.72, 0, Math.PI * 2); strokeCtx.fill();
          strokeCtx.globalAlpha = 0.9;
          for (let gIdx = 0; gIdx < 16; gIdx++) {
            const ang = Math.random() * Math.PI * 2, d = Math.random() * r;
            strokeCtx.beginPath(); strokeCtx.arc(px + Math.cos(ang) * d, py + Math.sin(ang) * d, 1.8 + Math.random() * 3.2, 0, Math.PI * 2); strokeCtx.fill();
          }
          strokeCtx.globalAlpha = 1;
        } else if (bStyle === "watercolor") {
          const wg = strokeCtx.createRadialGradient(px, py, r * 0.1, px, py, r * 1.15);
          strokeCtx.globalAlpha = 0.25;
          wg.addColorStop(0, strokeHex); wg.addColorStop(0.65, strokeHex); wg.addColorStop(1, "rgba(255,255,255,0)");
          strokeCtx.fillStyle = wg;
          strokeCtx.beginPath(); strokeCtx.arc(px, py, r * 1.15, 0, Math.PI * 2); strokeCtx.fill();
          strokeCtx.globalAlpha = 1;
        } else if (bStyle === "glitter") {
          const gg = strokeCtx.createRadialGradient(px, py, r * 0.3, px, py, r);
          gg.addColorStop(0, strokeHex); gg.addColorStop(0.82, strokeHex); gg.addColorStop(1, "rgba(255,255,255,0)");
          strokeCtx.fillStyle = gg;
          strokeCtx.beginPath(); strokeCtx.arc(px, py, r, 0, Math.PI * 2); strokeCtx.fill();
          for (let sp = 0; sp < 6; sp++) {
            strokeCtx.fillStyle = sp % 2 === 0 ? "#FFFFFF" : "#FEF08A";
            strokeCtx.beginPath(); strokeCtx.arc(px + (Math.random() - 0.5) * r * 1.4, py + (Math.random() - 0.5) * r * 1.4, 2 + Math.random() * 3.2, 0, Math.PI * 2); strokeCtx.fill();
          }
        } else if (bStyle === "pattern") {
          // Bút Họa Tiết Thần Kỳ: nền màu rực + chấm bi, ngôi sao & trái tim lung linh!
          const pg = strokeCtx.createRadialGradient(px, py, r * 0.2, px, py, r);
          pg.addColorStop(0, strokeHex); pg.addColorStop(0.84, strokeHex); pg.addColorStop(1, "rgba(255,255,255,0)");
          strokeCtx.fillStyle = pg;
          strokeCtx.beginPath(); strokeCtx.arc(px, py, r, 0, Math.PI * 2); strokeCtx.fill();
          if (i % 2 === 0) {
            const ox = px + (Math.random() - 0.5) * r * 1.15;
            const oy = py + (Math.random() - 0.5) * r * 1.15;
            const kind = Math.floor((ox + oy) % 3);
            strokeCtx.fillStyle = kind === 0 ? "#FFFFFF" : (kind === 1 ? "#FEF08A" : "#FBCFE8");
            if (kind === 0) {
              strokeCtx.beginPath(); strokeCtx.arc(ox, oy, 4 + Math.random() * 3.5, 0, Math.PI * 2); strokeCtx.fill();
            } else {
              const gs = 5 + Math.random() * 3.5;
              strokeCtx.beginPath();
              strokeCtx.moveTo(ox, oy - gs); strokeCtx.quadraticCurveTo(ox, oy, ox + gs, oy);
              strokeCtx.quadraticCurveTo(ox, oy, ox, oy + gs); strokeCtx.quadraticCurveTo(ox, oy, ox - gs, oy);
              strokeCtx.quadraticCurveTo(ox, oy, ox, oy - gs); strokeCtx.fill();
            }
          }
        } else if (bStyle === "spray") {
          // Bình xịt màu mịn đậm đẹp pha kim tuyến sao lấp lánh!
          const sg = strokeCtx.createRadialGradient(px, py, r * 0.12, px, py, r * 1.18);
          sg.addColorStop(0, strokeHex);
          sg.addColorStop(0.65, strokeHex);
          sg.addColorStop(1, "rgba(255,255,255,0)");
          strokeCtx.globalAlpha = 0.62;
          strokeCtx.fillStyle = sg;
          strokeCtx.beginPath(); strokeCtx.arc(px, py, r * 1.18, 0, Math.PI * 2); strokeCtx.fill();

          strokeCtx.fillStyle = strokeHex;
          for (let sp = 0; sp < 20; sp++) {
            const ang = Math.random() * Math.PI * 2, d = Math.pow(Math.random(), 0.72) * r * 1.24;
            strokeCtx.globalAlpha = 0.65 + Math.random() * 0.35;
            strokeCtx.beginPath(); strokeCtx.arc(px + Math.cos(ang) * d, py + Math.sin(ang) * d, 1.6 + Math.random() * 3.2, 0, Math.PI * 2); strokeCtx.fill();
          }
          // Hạt kim tuyến vàng/trắng/hồng 4 cánh lung linh lẫn trong sương màu!
          for (let gl = 0; gl < 5; gl++) {
            const ang = Math.random() * Math.PI * 2, d = Math.random() * r * 1.05;
            const gx = px + Math.cos(ang) * d, gy = py + Math.sin(ang) * d;
            const gs = 2.6 + Math.random() * 3.4;
            strokeCtx.globalAlpha = 0.92;
            strokeCtx.fillStyle = gl % 3 === 0 ? "#FFFFFF" : (gl % 3 === 1 ? "#FEF08A" : "#FBCFE8");
            strokeCtx.beginPath();
            strokeCtx.moveTo(gx, gy - gs); strokeCtx.quadraticCurveTo(gx, gy, gx + gs, gy);
            strokeCtx.quadraticCurveTo(gx, gy, gx, gy + gs); strokeCtx.quadraticCurveTo(gx, gy, gx - gs, gy);
            strokeCtx.quadraticCurveTo(gx, gy, gx, gy - gs); strokeCtx.fill();
          }
          strokeCtx.globalAlpha = 1;
        } else {
          const g = strokeCtx.createRadialGradient(px, py, r * 0.35, px, py, r);
          g.addColorStop(0, strokeHex); g.addColorStop(0.84, strokeHex); g.addColorStop(1, "rgba(255,255,255,0)");
          strokeCtx.fillStyle = g;
          strokeCtx.beginPath(); strokeCtx.arc(px, py, r, 0, Math.PI * 2); strokeCtx.fill();
        }

        if (!isEraser) {
          const rr = (r * 1.15) * (r * 1.15);
          for (let k = 0; k < reg.pts.length; k++) {
            if (reg.hit[k]) continue;
            const dx = reg.pts[k][0] - px, dy = reg.pts[k][1] - py;
            if (dx * dx + dy * dy <= rr) { reg.hit[k] = 1; reg.hitCount += 1; }
          }
        }
      }
      strokeCtx.restore();

      // Khóa cắt nét vẽ gọn tuyệt đối trong mặt nạ maskCanvas của ĐÚNG vùng regIdx!
      if (reg.maskCanvas) {
        strokeCtx.save();
        strokeCtx.globalCompositeOperation = "destination-in";
        strokeCtx.drawImage(reg.maskCanvas, 0, 0, W, H);
        strokeCtx.restore();
      }

      paintCtx.save();
      paintCtx.globalCompositeOperation = isEraser ? "destination-out" : "source-over";
      paintCtx.drawImage(strokeCanvas, 0, 0);
      paintCtx.restore();

      if (isEraser) return;
      reg.lastColor = strokeHex;

      if (Math.random() < 0.72) spawnParticles(x1, y1, 2, false, col.key === "rainbow" ? null : col.hex);
      playMarimba(helpers.soundOn(), bStyle);

      const regThreshold = 0.52;
      if (!reg.done && reg.hitCount / Math.max(1, reg.pts.length) >= regThreshold) {
        // Lấp êm các khe trắng li ti còn sót bên trong ĐÚNG vùng này bằng chính màu bé vừa tô
        if (reg.maskCanvas) {
          strokeCtx.clearRect(0, 0, W, H);
          strokeCtx.save();
          strokeCtx.fillStyle = reg.lastColor;
          strokeCtx.fillRect(0, 0, W, H);
          strokeCtx.globalCompositeOperation = "destination-in";
          strokeCtx.drawImage(reg.maskCanvas, 0, 0, W, H);
          strokeCtx.restore();
          paintCtx.save();
          paintCtx.globalCompositeOperation = "destination-over";
          paintCtx.drawImage(strokeCanvas, 0, 0);
          paintCtx.restore();
        } else if (reg.path2d) {
          paintCtx.save();
          paintCtx.clip(reg.path2d);
          paintCtx.globalCompositeOperation = "destination-over";
          paintCtx.fillStyle = reg.lastColor;
          paintCtx.fill(reg.path2d);
          paintCtx.restore();
        }
        markRegionComplete(regIdx, null, null, col);
      } else {
        updateOverallProgress();
      }
    }

    function updateOverallProgress() {
      const reqs = requiredRegions();
      const doneRegs = reqs.filter((r) => r.done).length;
      const partial = reqs.reduce((sum, r) => sum + (r.done ? 1 : Math.min(0.95, r.hitCount / Math.max(1, r.pts.length * 0.65))), 0);
      const pct = Math.min(100, Math.round((partial / Math.max(1, reqs.length)) * 100));
      if (pctFill) pctFill.style.width = pct + "%";
      if (pctText) pctText.textContent = `${doneRegs}/${reqs.length}`;

      if (!session.completed && doneRegs >= reqs.length) {
        completePicture();
      }
    }

    function completePicture() {
      if (session.completed) return;
      session.completed = true;
      if (window.KIDPLUS_VOICE_COACH) window.KIDPLUS_VOICE_COACH.clear();
      const reqs = requiredRegions();
      if (pctFill) pctFill.style.width = "100%";
      if (pctText) pctText.textContent = `${reqs.length}/${reqs.length}`;
      if (guideEl) guideEl.classList.add("is-hidden");
      wrap.classList.add("is-complete");
      syncPaletteAndHintUI();

      markItemDone(helpers.activeId, pack.id, item.id);
      const doneCnt = packDoneCount(helpers.activeId, pack.id);
      helpers.onPackProgress(pack.id, doneCnt, pack.items.length);

      const strip = document.getElementById("mc-picker-strip");
      if (strip) {
        const thumbBtn = strip.querySelector(`.mc-thumb[data-i="${idx}"]`);
        if (thumbBtn) {
          thumbBtn.classList.add("is-done");
          const art = item.svgBook ? `<img src="${helpers.assetUrl(item.svgBook)}" alt="">` : miniSvgFor(item, true);
          thumbBtn.innerHTML = `${art}<span class="mc-thumb-star">★</span>`;
        }
      }

      spawnParticles(W * 0.25, H * 0.42, 34, true);
      spawnParticles(W * 0.5, H * 0.3, 44, true);
      spawnParticles(W * 0.75, H * 0.42, 34, true);
      session.sweep = 1;
      spawnRing(W * 0.5, H * 0.48, "#FACC15", 190);
      spawnPopup(W * 0.5, H * 0.28, "🏆 HỌA SĨ NHÍ XUẤT SẮC!", "#FEF08A");

      playSparkleArpeggio(helpers.soundOn());
      if (helpers.soundOn && helpers.soundOn()) {
        helpers.playUrl(REAL_MANMADE_MP3("Fireworks"), true);
      }
      if (pack.doneSfx) helpers.playUrl(pack.doneSfx, true);
      setTimeout(() => {
        if (!session.alive) return;
        const rule = resolveRealCryForItem(item);
        if (helpers.soundOn && helpers.soundOn() && rule.mp3 !== REAL_MANMADE_MP3("Fireworks")) {
          helpers.playUrl(rule.mp3, true);
          spawnPopup(W * 0.5, H * 0.22, rule.cry, "#FFFFFF");
        }
        if (helpers.soundOn && helpers.soundOn() && helpers.lang !== "en") {
          setTimeout(() => { if (session.alive) helpers.playUrl("/app/voices/vi/mc_win.mp3", false); }, 750);
          setTimeout(() => { if (session.alive) speakCurrentItem(); }, 3800);
        } else {
          speakCurrentItem();
        }
      }, 480);
    }

    let lastWrongToastT = 0;
    let toastTimer = 0;
    const colorToastEl = document.getElementById("mc-color-toast");

    function showColorToast(msg, isWarn) {
      if (!colorToastEl) return;
      clearTimeout(toastTimer);
      colorToastEl.textContent = msg;
      colorToastEl.classList.toggle("is-warn", !!isWarn);
      colorToastEl.style.display = "flex";
      toastTimer = setTimeout(() => { if (colorToastEl) colorToastEl.style.display = "none"; }, 3200);
    }

    function partVoiceClipFor(reg) {
      if (!reg) return "/app/voices/vi/mc_intro.mp3";
      const s = String(reg.vi || "").toLowerCase();
      const V = (k) => `/app/voices/vi/${k}.mp3`;
      // So khớp CHÍNH XÁC từng cụm từ — KHÔNG BAO GIỜ nhầm "xanh lá" -> lá, "mặt đường" -> mặt, "cờ đuôi" -> đuôi, "bên trái" -> ở giữa!
      if (/bên trái/.test(s)) return V("part_trai");
      if (/bên phải/.test(s)) return V("part_phai");
      if (/phía trên/.test(s)) return V("part_tren");
      if (/phía dưới/.test(s)) return V("part_duoi_bot");
      if (/ở giữa/.test(s)) return V("part_giua");
      if (/tay.*chân|chân.*tay/.test(s)) return V("part_taychan");
      if (/chân/.test(s)) return V("part_chan");
      if (/\btay\b/.test(s) && !/dâu tây/.test(s)) return V("part_tay");
      if (/cặp mắt|đôi mắt|mắt/.test(s) && !/mặt/.test(s)) return V("part_mat_eye");
      if (/khuôn mặt|gương mặt/.test(s)) return V("part_mat_face");
      if (/đôi tai|chỏm tai|tai /.test(s)) return V("part_tai");
      if (/^đầu\b|phần đầu/.test(s) && !/đầu máy|đầu tàu/.test(s)) return V("part_dau");
      if (/bụng/.test(s)) return V("part_bung");
      if (/đuôi/.test(s) && !/cờ đuôi/.test(s)) return V("part_duoi");
      if (/cánh hoa|nhị hoa|chậu hoa/.test(s)) return V("part_hoa");
      if (/đôi cánh|cánh trên|cánh dưới/.test(s) && !/cánh buồm/.test(s)) return V("part_canh");
      if (/mỏ/.test(s)) return V("part_mo");
      if (/vòi/.test(s)) return V("part_voi");
      if (/bờm/.test(s)) return V("part_bom");
      if (/vây/.test(s)) return V("part_vay");
      if (/\bnơ\b/.test(s)) return V("part_no");
      if (/vương miện/.test(s)) return V("part_vuongmien");
      if (/mai rùa|mai cua/.test(s)) return V("part_mai");
      if (/bánh xe|bánh tàu/.test(s)) return V("part_banhxe");
      if (/mái nhà/.test(s)) return V("part_mainha");
      if (/cửa kính|cửa sổ|cửa chính/.test(s)) return V("part_cuaso");
      if (/chiếc lá|đài lá|chùm lá|bẹ lá/.test(s)) return V("part_la");
      if (/đèn xe|đèn còi|đèn đỏ|đèn vàng|đèn xanh/.test(s)) return V("part_den");
      if (/thân /.test(s) && !/thân và/.test(s)) return V("part_than");
      return V("part_vung");
    }

    function speakHintPart(reg) {
      if (!helpers.soundOn || !helpers.soundOn() || !reg) return;
      if (helpers.lang === "en") {
        helpers.speak(`Color the ${reg.en}!`);
        return;
      }
      const clip = partVoiceClipFor(reg);
      helpers.playUrl(clip, false);
      // Nếu bé chưa tô -> tự động nhắc lại tối đa 2 lần nữa (tổng 3 lần rồi nghỉ để không làm phiền nếu bé ngủ quên!)
      if (window.KIDPLUS_VOICE_COACH) {
        window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
          if (!session.alive || session.completed || !helpers.soundOn || !helpers.soundOn()) return;
          const curReg = session.hintRegionIdx >= 0 ? regions[session.hintRegionIdx] : reg;
          if (curReg && !curReg.done) helpers.playUrl(partVoiceClipFor(curReg), false);
        });
      }
    }

    function speakColorHintNow(forceIntro) {
      if (!helpers.soundOn || !helpers.soundOn()) return;
      const hr = session.hintRegionIdx >= 0 ? regions[session.hintRegionIdx] : null;
      if (helpers.lang === "en") {
        const c = hr ? (COLOR_BY_KEY.get(hr.hintColor) || COLORS[0]) : COLORS[0];
        helpers.speak(forceIntro ? `Let's color ${item.en}! Start with the ${hr ? hr.en : "glowing part"} in ${c.en}!` : `Hint: Color ${hr ? hr.en : "the glowing part"} in ${c.en}!`);
        return;
      }
      if (hr) {
        speakHintPart(hr);
        return;
      }
      if (forceIntro) {
        helpers.playUrl("/app/voices/vi/mc_intro.mp3", false);
        return;
      }
      const cKey = (hr && hr.hintColor && COLOR_BY_KEY.has(hr.hintColor)) ? hr.hintColor : "red";
      const validKey = cKey === "eraser" ? "red" : cKey;
      helpers.playUrl(`/app/voices/vi/mc_pick_${validKey}.mp3`, false);
    }

    function checkWrongColorFeedback(regIdx) {
      if (!magicStore.hintMode || session.completed) return;
      const reg = regions[regIdx];
      if (!reg || reg.done || !reg.hintColor) return;
      const curKey = magicStore.selectedColor;
      if (!curKey || curKey === "eraser" || curKey === "rainbow") return;
      // Nhóm màu gần giống (vd: xanh trời/xanh dương, tím/tím nhạt, xanh lá/xanh ngọc, cam/vàng kem) vẫn coi là đẹp!
      const familyOf = (k) => {
        if (k === "sky" || k === "blue") return "blue";
        if (k === "green" || k === "mint") return "green";
        if (k === "purple" || k === "lavender") return "purple";
        if (k === "orange" || k === "peach") return "orange";
        return k;
      };
      if (familyOf(curKey) === familyOf(reg.hintColor)) return;
      const now = performance.now();
      if (now - lastWrongToastT < 4500) return;
      lastWrongToastT = now;
      const wantCol = COLOR_BY_KEY.get(reg.hintColor) || COLORS[0];
      const curCol = COLOR_BY_KEY.get(curKey) || COLORS[0];
      helpers.playUrl(SFX("hint"), true);
      showColorToast(helpers.t(
        `🎨 Hình mẫu dùng màu ${wantCol.vi} (bé đang chọn ${curCol.vi}) · Chọn bút có ⭐ hoặc tô tự do cũng được nha!`,
        `🎨 Sample uses ${wantCol.en} (picked ${curCol.en}) · Tap the ⭐ crayon or freestyle!`
      ), true);
      if (helpers.soundOn && helpers.soundOn() && helpers.lang !== "en") {
        helpers.playUrl("/app/voices/vi/mc_wrong_color.mp3", false);
      }
    }

    function speakCurrentItem() {
      if (helpers.soundOn && !helpers.soundOn()) return;
      if (item.sound && helpers.lang !== "en") {
        const audio = helpers.playUrl(item.sound, false);
        if (audio) audio.onerror = () => helpers.speak(helpers.t(item.vi, item.en));
      } else {
        const fallbackKey = helpers.lang !== "en" ? (item.vi || item.en) : item.en;
        helpers.speak(fallbackKey);
      }
    }

    function saveArtworkPng() {
      try {
        const out = document.createElement("canvas");
        out.width = W; out.height = H;
        const octx = out.getContext("2d");
        drawPaperBackdrop(octx, magicStore.paperTheme || "paper", 0, true);
        if (!item.svgBook) {
          regions.forEach((rg) => { if (rg.path2d) { octx.fillStyle = "#FFFFFF"; octx.fill(rg.path2d); } });
        }
        octx.drawImage(paintCanvas, 0, 0);
        if (item.svgBook && svgImg && svgImg.complete && svgSeg) {
          const b = svgSeg.drawBox;
          octx.save();
          octx.globalCompositeOperation = "multiply";
          octx.drawImage(svgImg, b.x, b.y, b.w, b.h);
          octx.restore();
        } else {
          if (outlineCanvas) {
            octx.drawImage(outlineCanvas, 0, 0);
          } else {
            octx.strokeStyle = "#1E293B"; octx.lineWidth = 6.5; octx.lineCap = "round"; octx.lineJoin = "round";
            regions.forEach((rg) => { if (rg.path2d) octx.stroke(rg.path2d); });
          }
          if (typeof item.details === "function") item.details(octx);
        }
        // Vẽ toàn bộ Sticker bé đã dán vào ảnh PNG xuất ra!
        stickers.forEach((st) => {
          octx.save();
          octx.translate(st.x, st.y);
          octx.rotate(st.rot || 0);
          octx.font = `${Math.round(st.size || 58)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
          octx.textAlign = "center";
          octx.textBaseline = "middle";
          octx.fillText(st.ico, 0, 0);
          octx.restore();
        });
        const a = document.createElement("a");
        a.download = `KidPlus-${item.id}.png`;
        a.href = out.toDataURL("image/png");
        a.click();
        helpers.playUrl(SFX("star1"), true);
        spawnPopup(W * 0.5, H * 0.35, "📸 ĐÃ LƯU TRANH ĐẸP!", "#4ADE80");
      } catch (e) {}
    }

    function runMagicWandAutoFill() {
      if (A && A.unlock) A.unlock();
      let targetIdx = (session.hintRegionIdx >= 0 && regions[session.hintRegionIdx] && !regions[session.hintRegionIdx].done)
        ? session.hintRegionIdx
        : findNextUndoneRegion(0);
      if (targetIdx < 0) {
        playRealItemCry();
        return;
      }
      const reg = regions[targetIdx];
      const prevColor = magicStore.selectedColor;
      if (magicStore.hintMode && reg.hintColor && COLOR_BY_KEY.has(reg.hintColor)) {
        magicStore.selectedColor = reg.hintColor;
      } else if (magicStore.selectedColor === "eraser") {
        magicStore.selectedColor = reg.hintColor || "rainbow";
      }
      pushUndoSnapshot();
      instantFillRegion(targetIdx, reg.cx, reg.cy);
      if (A && A.sfxJewelPrism && helpers.soundOn && helpers.soundOn()) A.sfxJewelPrism(true);
      spawnRing(reg.cx, reg.cy, "#EC4899", 145);
      spawnParticles(reg.cx, reg.cy, 26, true);
      if (!magicStore.hintMode) magicStore.selectedColor = prevColor;
      syncPaletteAndHintUI();
    }

    // Xử lý các nút riêng (Hình mẫu, Phóng to mẫu, Hoàn tác, Kho tranh, Lưu tranh)
    if (shell) {
      shell.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-mc-local]");
        if (!btn) return;
        const loc = btn.dataset.mcLocal;
        if (loc === "magic-wand") {
          runMagicWandAutoFill();
        } else if (loc === "cycle-paper") {
          const curIdx = PAPER_THEMES.findIndex((p) => p.key === magicStore.paperTheme);
          const next = PAPER_THEMES[(curIdx + 1) % PAPER_THEMES.length];
          magicStore.paperTheme = next.key;
          saveMagicStore(magicStore);
          syncPaletteAndHintUI();
          if (A && A.sfxJewelSelect && helpers.soundOn && helpers.soundOn()) A.sfxJewelSelect(true);
          else helpers.playUrl(SFX("tap"), true);
          spawnPopup(W * 0.5, 92, `${next.icon} Nền: ${next.vi}`, "#FEF08A");
        } else if (loc === "toggle-bgm") {
          magicStore.bgmOn = !magicStore.bgmOn;
          saveMagicStore(magicStore);
          if (A) {
            if (magicStore.bgmOn) A.start("royal_jewel", helpers, () => !!(magicStore.bgmOn && session.alive));
            else A.stop();
          }
          syncPaletteAndHintUI();
        } else if (loc === "pick-sticker") {
          const ico = btn.dataset.stk || "⭐";
          magicStore.selectedSticker = ico;
          magicStore.brushStyle = "sticker";
          saveMagicStore(magicStore);
          syncPaletteAndHintUI();
          if (A && A.sfxJewelSelect && helpers.soundOn && helpers.soundOn()) A.sfxJewelSelect(true);
          else helpers.playUrl(SFX("tap"), true);
        } else if (loc === "open-sticker") {
          magicStore.brushStyle = "sticker";
          saveMagicStore(magicStore);
          syncPaletteAndHintUI();
          if (A && A.sfxJewelSelect && helpers.soundOn && helpers.soundOn()) A.sfxJewelSelect(true);
        } else if (loc === "play-cry") {
          playRealItemCry();
        } else if (loc === "toggle-tapfill") {
          const turningOn = magicStore.brushStyle !== "fill";
          if (turningOn) {
            magicStore.prevBrushStyle = magicStore.brushStyle || "spray";
            magicStore.brushStyle = "fill";
          } else {
            magicStore.brushStyle = magicStore.prevBrushStyle && magicStore.prevBrushStyle !== "fill" ? magicStore.prevBrushStyle : "spray";
          }
          saveMagicStore(magicStore);
          syncPaletteAndHintUI();
          helpers.playUrl(SFX("tap"), true);
          if (helpers.lang !== "en") {
            helpers.playUrl(`/app/voices/vi/mc_tool_${magicStore.brushStyle}.mp3`, false);
          }
        } else if (loc === "toggle-ref") {
          magicStore.refMode = magicStore.refMode === false ? true : false;
          saveMagicStore(magicStore);
          syncPaletteAndHintUI();
          if (helpers.lang !== "en") helpers.playUrl(magicStore.refMode ? "/app/voices/vi/mc_act_ref_on.mp3" : "/app/voices/vi/mc_act_ref_off.mp3", false);
        } else if (loc === "zoom-ref" && refCol) {
          const z = !refCol.classList.contains("is-zoomed");
          refCol.classList.toggle("is-zoomed", z);
          if (wsEl) wsEl.classList.toggle("is-ref-zoomed", z);
          if (helpers.lang !== "en") helpers.playUrl("/app/voices/vi/mc_act_ref_on.mp3", false);
        } else if (loc === "undo") {
          doUndo();
          if (helpers.lang !== "en") helpers.playUrl("/app/voices/vi/mc_act_undo.mp3", false);
        } else if (loc === "save") {
          saveArtworkPng();
          if (helpers.lang !== "en") helpers.playUrl("/app/voices/vi/mc_act_save.mp3", false);
        } else if (loc === "gallery") {
          const gm = document.getElementById("mc-gallery-modal");
          if (gm) {
            const opening = gm.style.display === "none";
            gm.style.display = opening ? "flex" : "none";
            if (opening && helpers.lang !== "en") helpers.playUrl("/app/voices/vi/mc_act_gallery.mp3", false);
          }
        } else if (loc === "close-gallery") {
          const gm = document.getElementById("mc-gallery-modal");
          if (gm) gm.style.display = "none";
        } else if (loc === "say-hint") {
          speakColorHintNow(false);
        }
      });
    }

    function toCanvasPoint(ev) {
      const rect = mainCanvas.getBoundingClientRect();
      const wrapRect = wrap.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / Math.max(1, rect.width)) * W,
        y: ((ev.clientY - rect.top) / Math.max(1, rect.height)) * H,
        cssX: ev.clientX - wrapRect.left,
        cssY: ev.clientY - wrapRect.top
      };
    }

    function moveCursor(cssX, cssY, active) {
      if (!cursorEl) return;
      cursorEl.style.left = cssX + "px";
      cursorEl.style.top = cssY + "px";
      cursorEl.classList.add("is-visible");
      cursorEl.classList.toggle("is-active", !!active);
    }

    // Xử lý chạm/kéo để tô — KHÓA CỨNG vào ĐÚNG VÙNG (không bao giờ tô loạn sang vùng khác hay lem ra ngoài!)
    let lastWrongRegionT = 0;
    function notifyWrongRegion() {
      const now = performance.now();
      if (now - lastWrongRegionT < 3400) return;
      lastWrongRegionT = now;
      const hr = session.hintRegionIdx >= 0 ? regions[session.hintRegionIdx] : null;
      const wantCol = hr ? (COLOR_BY_KEY.get(hr.hintColor) || COLORS[0]) : COLORS[0];
      helpers.playUrl(SFX("hint"), true);
      showColorToast(helpers.t(
        `⭐ Bé hãy tô đúng vào ${hr ? hr.vi : "vùng đang có ngôi sao sáng"} (màu ${wantCol.vi}) trước nhé!`,
        `⭐ Please color the glowing ⭐ part (${wantCol.en}) first!`
      ), true);
      if (helpers.soundOn && helpers.soundOn() && helpers.lang !== "en") {
        helpers.playUrl(hr ? partVoiceClipFor(hr) : "/app/voices/vi/mc_wrong_region.mp3", false);
      }
    }

    mainCanvas.onpointerdown = (ev) => {
      if (A && A.unlock) A.unlock();
      try { mainCanvas.setPointerCapture(ev.pointerId); } catch (err) {}
      const pt = toCanvasPoint(ev);

      // Chế độ Dán Sticker: bấm đâu dán ngay Sticker nảy cực xinh ở đó!
      if (magicStore.brushStyle === "sticker") {
        pushUndoSnapshot();
        const ico = magicStore.selectedSticker || "⭐";
        stickers.push({ x: pt.x, y: pt.y, ico, size: 58 + Math.random() * 12, rot: (Math.random() - 0.5) * 0.34, bornAt: performance.now() });
        if (helpers.soundOn && helpers.soundOn()) helpers.playUrl(SFX("bubble_pop"), true);
        if (A && A.sfxJewelSelect && helpers.soundOn && helpers.soundOn()) A.sfxJewelSelect(true);
        spawnRing(pt.x, pt.y, "#F472B6", 74);
        spawnParticles(pt.x, pt.y, 16, true);
        moveCursor(pt.cssX, pt.cssY, true);
        return;
      }

      // Khi bức tranh đã hoàn thành 100% (không ở chế độ tẩy): chạm vào tranh nghe tiếng kêu & nhảy múa!
      if (session.completed && magicStore.selectedColor !== "eraser" && magicStore.brushStyle !== "fill") {
        playRealItemCry();
        return;
      }

      const isEraser = magicStore.selectedColor === "eraser";
      const guidedLock = !!magicStore.hintMode && !session.completed && session.hintRegionIdx >= 0 && !isEraser;
      const hitIdx = hitTestRegion(pt.x, pt.y, guidedLock ? session.hintRegionIdx : -1);

      if (guidedLock && hitIdx !== session.hintRegionIdx) {
        session.lastPoints.set(ev.pointerId, { x: pt.x, y: pt.y, down: true, regionIdx: -1, undoSaved: false });
        moveCursor(pt.cssX, pt.cssY, false);
        if (hitIdx >= 0) notifyWrongRegion();
        return;
      }

      if (hitIdx >= 0) pushUndoSnapshot();
      const isTapFill = magicStore.brushStyle === "fill";
      session.lastPoints.set(ev.pointerId, { x: pt.x, y: pt.y, down: true, regionIdx: hitIdx, undoSaved: hitIdx >= 0, strokeFinished: isTapFill });
      moveCursor(pt.cssX, pt.cssY, hitIdx >= 0);
      if (hitIdx >= 0) {
        if (!isEraser) checkWrongColorFeedback(hitIdx);
        if (isTapFill) {
          instantFillRegion(hitIdx, pt.x, pt.y);
        } else {
          paintInRegion(hitIdx, pt.x, pt.y, pt.x + 0.1, pt.y + 0.1);
        }
      }
    };

    mainCanvas.onpointermove = (ev) => {
      const pt = toCanvasPoint(ev);
      const isMouse = ev.pointerType === "mouse";
      const prev = session.lastPoints.get(ev.pointerId);
      if (prev && prev.strokeFinished) {
        moveCursor(pt.cssX, pt.cssY, false);
        return;
      }
      const isDown = !!(prev && prev.down) || (ev.buttons > 0);
      const shouldPaint = isDown || (isMouse && magicStore.hoverPaint);
      const isEraser = magicStore.selectedColor === "eraser";
      const guidedLock = !!magicStore.hintMode && !session.completed && session.hintRegionIdx >= 0 && !isEraser;

      const hoverHit = hitTestRegion(pt.x, pt.y, guidedLock ? session.hintRegionIdx : -1);

      if (!shouldPaint) {
        moveCursor(pt.cssX, pt.cssY, false);
        session.lastPoints.set(ev.pointerId, { x: pt.x, y: pt.y, down: false, regionIdx: -1, undoSaved: false });
        return;
      }

      let targetIdx = -1;
      let undoSaved = !!(prev && prev.undoSaved);
      if (guidedLock) {
        // Chế độ "Tô đúng vùng": chỉ tô ĐÚNG vùng có ngôi sao! Nếu tay bắt đầu ngoài mép rồi lướt vào đúng vùng -> tự ăn màu mượt luôn!
        if (hoverHit === session.hintRegionIdx) {
          targetIdx = session.hintRegionIdx;
          if (!undoSaved) { pushUndoSnapshot(); undoSaved = true; checkWrongColorFeedback(targetIdx); }
        }
      } else if (isDown) {
        // Chế độ "Tô tự do": khóa theo vùng đầu tiên chạm/lướt vào để không lem sang vùng bên cạnh!
        if (prev && prev.regionIdx >= 0) {
          targetIdx = prev.regionIdx;
        } else if (hoverHit >= 0) {
          targetIdx = hoverHit;
          if (!undoSaved) { pushUndoSnapshot(); undoSaved = true; }
        }
      } else {
        targetIdx = hoverHit;
      }

      moveCursor(pt.cssX, pt.cssY, targetIdx >= 0);

      if (targetIdx >= 0) {
        if (prev && prev.regionIdx === targetIdx) {
          const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
          if (dist < 140) paintInRegion(targetIdx, prev.x, prev.y, pt.x, pt.y);
          else paintInRegion(targetIdx, pt.x, pt.y, pt.x + 0.1, pt.y + 0.1);
        } else {
          paintInRegion(targetIdx, pt.x, pt.y, pt.x + 0.1, pt.y + 0.1);
        }
        // Nếu nét vừa rồi vừa hoàn thành xong 1 vùng -> giữ nguyên cờ strokeFinished để không tô lem sang vùng tiếp theo trước khi nhấc tay!
        const afterLp = session.lastPoints.get(ev.pointerId);
        if (afterLp && afterLp.strokeFinished) return;
      }
      session.lastPoints.set(ev.pointerId, { x: pt.x, y: pt.y, down: isDown, regionIdx: isDown ? targetIdx : hoverHit, undoSaved, strokeFinished: false });
    };

    mainCanvas.onpointerup = (ev) => { session.lastPoints.delete(ev.pointerId); if (cursorEl) cursorEl.classList.remove("is-active"); };
    mainCanvas.onpointercancel = (ev) => { session.lastPoints.delete(ev.pointerId); if (cursorEl) cursorEl.classList.remove("is-active"); };
    mainCanvas.onpointerleave = (ev) => { session.lastPoints.delete(ev.pointerId); if (cursorEl) cursorEl.classList.remove("is-visible", "is-active"); };

    // Vòng lặp vẽ bức tranh + đường gợi ý ĐÚNG VÙNG nhấp nháy + hạt lấp lánh
    function loop(ts) {
      if (!session.alive) return;
      const tSec = (ts || 0) * 0.001;

      mainCtx.clearRect(0, 0, W, H);
      drawPaperBackdrop(mainCtx, magicStore.paperTheme || "paper", tSec, false);

      const hintOn = !!magicStore.hintMode && !session.completed && session.hintRegionIdx >= 0;
      const hintReg = hintOn ? regions[session.hintRegionIdx] : null;

      // 1. Vẽ nền vùng + ánh gợi ý sáng dịu ĐÚNG PHẦN NHÌN THẤY của vùng cần tô (không đè lên bộ phận khác!)
      if (!item.svgBook) {
        regions.forEach((reg) => {
          mainCtx.fillStyle = "#FFFFFF";
          mainCtx.fill(reg.path2d);
        });
        if (hintReg && !hintReg.done && hintReg.tintCanvas) {
          mainCtx.save();
          mainCtx.globalAlpha = 0.28 + 0.14 * Math.sin(tSec * 4.2);
          mainCtx.drawImage(hintReg.tintCanvas, 0, 0, W, H);
          mainCtx.restore();
        }
      } else if (hintReg && !hintReg.done && hintReg.tintCanvas) {
        mainCtx.save();
        mainCtx.globalAlpha = 0.28 + 0.14 * Math.sin(tSec * 4.4);
        mainCtx.drawImage(hintReg.tintCanvas, 0, 0, W, H);
        mainCtx.restore();
      }

      // 2. Vẽ toàn bộ nét cọ của bé (đã khóa gọn 100% trong từng vùng)
      mainCtx.drawImage(paintCanvas, 0, 0);

      // 3. Vẽ đường viền đen nét đậm sắc nét KHÔNG CHỒNG CHÉO lên trên cùng!
      if (item.svgBook) {
        if (svgImg && svgImg.complete && svgImg.naturalWidth > 0 && svgSeg) {
          const b = svgSeg.drawBox;
          mainCtx.save();
          mainCtx.globalCompositeOperation = "multiply";
          mainCtx.drawImage(svgImg, b.x, b.y, b.w, b.h);
          mainCtx.restore();
        }
      } else if (outlineCanvas) {
        mainCtx.drawImage(outlineCanvas, 0, 0);
      } else {
        mainCtx.save();
        mainCtx.strokeStyle = "#1E293B";
        mainCtx.lineWidth = 6.5;
        mainCtx.lineCap = "round";
        mainCtx.lineJoin = "round";
        regions.forEach((reg) => mainCtx.stroke(reg.path2d));
        mainCtx.restore();
      }

      if (typeof item.details === "function") {
        mainCtx.save();
        item.details(mainCtx);
        mainCtx.restore();
      }

      // 3.5. Vẽ Sticker bé dán (có hiệu ứng nảy đàn hồi khi vừa dán!)
      if (stickers.length) {
        const nowMs = performance.now();
        stickers.forEach((st) => {
          const age = Math.min(1, (nowMs - (st.bornAt || 0)) / 260);
          const sc = age < 1 ? (0.45 + 0.72 * Math.sin(age * Math.PI * 0.78)) : 1;
          mainCtx.save();
          mainCtx.translate(st.x, st.y);
          mainCtx.rotate(st.rot || 0);
          mainCtx.scale(sc, sc);
          mainCtx.shadowColor = "rgba(15, 23, 42, 0.25)";
          mainCtx.shadowBlur = 8;
          mainCtx.shadowOffsetY = 4;
          mainCtx.font = `${Math.round(st.size || 58)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
          mainCtx.textAlign = "center";
          mainCtx.textBaseline = "middle";
          mainCtx.fillText(st.ico, 0, 0);
          mainCtx.restore();
        });
      }

      // 4. Hiệu ứng khoanh vùng SÁNG NỔI RÕ 100% theo đúng đường viền nhìn thấy + ngôi sao ĐÚNG TÂM MỖI MẢNH!
      if (hintReg && !hintReg.done) {
        const glowHex = glowAccentFor(hintReg.hintColor);
        mainCtx.save();
        if (hintReg.edgeCanvas) {
          mainCtx.globalAlpha = 0.65 + 0.35 * Math.sin(tSec * 5.0);
          mainCtx.drawImage(hintReg.edgeCanvas, 0, 0, W, H);
        } else if (hintReg.maskCanvas && !hintReg.edgeCanvas) {
          hintReg.edgeCanvas = buildMaskEdgeCanvas(hintReg.maskCanvas, glowHex);
        }
        mainCtx.globalAlpha = 1;
        const anchors = (hintReg.anchors && hintReg.anchors.length) ? hintReg.anchors : [{ x: hintReg.cx, y: hintReg.cy }];
        const pulseR = (anchors.length > 1 ? 10.5 : 12.5) + Math.sin(tSec * 5) * 3;
        anchors.forEach((a) => {
          mainCtx.beginPath();
          mainCtx.arc(a.x, a.y, pulseR + 5.5, 0, Math.PI * 2);
          mainCtx.fillStyle = "rgba(255, 255, 255, 0.94)";
          mainCtx.fill();
          mainCtx.lineWidth = 2.5;
          mainCtx.strokeStyle = glowHex;
          mainCtx.stroke();
          mainCtx.beginPath();
          mainCtx.arc(a.x, a.y, pulseR, 0, Math.PI * 2);
          mainCtx.fillStyle = glowHex;
          mainCtx.fill();
          mainCtx.fillStyle = "#FFFFFF";
          mainCtx.font = "900 14px system-ui";
          mainCtx.textAlign = "center";
          mainCtx.textBaseline = "middle";
          mainCtx.fillText("★", a.x, a.y + 1);
        });
        mainCtx.restore();
      }

      // 5. Vẽ hiệu ứng 60fps trên fxCanvas: Pháo hoa chiến thắng · Tia quét vàng · Vòng sóng · Hạt sao · Chữ khen!
      fxCtx.clearRect(0, 0, W, H);
      const nowPerf = performance.now();
      if (session.completed && nowPerf - session.lastFw > 860) {
        session.lastFw = nowPerf;
        const fxX = (Math.random() < 0.5 ? (90 + Math.random() * 190) : (W - 90 - Math.random() * 190));
        const fxY = 64 + Math.random() * 170;
        spawnParticles(fxX, fxY, 18, true);
        spawnRing(fxX, fxY, ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#EC4899"][Math.floor(Math.random() * 5)], 84);
      }

      if (session.sweep > 0) {
        session.sweep -= 0.022;
        const sx = (1 - session.sweep) * (W + 240) - 120;
        fxCtx.save();
        const sg = fxCtx.createLinearGradient(sx - 90, 0, sx + 90, H);
        sg.addColorStop(0, "rgba(255,255,255,0)");
        sg.addColorStop(0.5, "rgba(254,240,138,0.62)");
        sg.addColorStop(1, "rgba(255,255,255,0)");
        fxCtx.fillStyle = sg;
        fxCtx.fillRect(0, 0, W, H);
        fxCtx.restore();
      }

      for (let i = session.rings.length - 1; i >= 0; i--) {
        const rg = session.rings[i];
        rg.life -= 0.04;
        rg.r += (rg.maxR - rg.r) * 0.2;
        if (rg.life <= 0) { session.rings.splice(i, 1); continue; }
        fxCtx.save();
        fxCtx.globalAlpha = rg.life;
        fxCtx.strokeStyle = rg.col;
        fxCtx.shadowColor = rg.col;
        fxCtx.shadowBlur = 14;
        fxCtx.lineWidth = Math.max(2, 7 * rg.life);
        fxCtx.beginPath(); fxCtx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); fxCtx.stroke();
        fxCtx.restore();
      }

      for (let i = session.particles.length - 1; i >= 0; i--) {
        const p = session.particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.kind === "confetti") p.vy += 0.18;
        p.rot += p.vrot; p.life -= p.decay;
        if (p.life <= 0) { session.particles.splice(i, 1); continue; }
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
        fxCtx.translate(p.x, p.y); fxCtx.rotate(p.rot);
        if (p.kind === "confetti") {
          fxCtx.fillStyle = p.color; fxCtx.fillRect(-p.size, -p.size * 0.5, p.size * 2, p.size);
        } else {
          const s = p.size; fxCtx.fillStyle = p.color;
          fxCtx.beginPath();
          fxCtx.moveTo(0, -s); fxCtx.quadraticCurveTo(0, 0, s, 0);
          fxCtx.quadraticCurveTo(0, 0, 0, s); fxCtx.quadraticCurveTo(0, 0, -s, 0);
          fxCtx.quadraticCurveTo(0, 0, 0, -s); fxCtx.fill();
        }
        fxCtx.restore();
      }

      for (let i = session.popups.length - 1; i >= 0; i--) {
        const pp = session.popups[i];
        pp.y -= 1.25;
        pp.life -= 0.016;
        if (pp.life <= 0) { session.popups.splice(i, 1); continue; }
        fxCtx.save();
        fxCtx.globalAlpha = Math.min(1, pp.life * 1.5);
        fxCtx.font = '900 30px system-ui, -apple-system, "Segoe UI", sans-serif';
        fxCtx.textAlign = "center";
        fxCtx.textBaseline = "middle";
        fxCtx.lineWidth = 7;
        fxCtx.strokeStyle = "rgba(15, 23, 42, 0.88)";
        fxCtx.strokeText(pp.text, pp.x, pp.y);
        fxCtx.fillStyle = pp.col;
        fxCtx.fillText(pp.text, pp.x, pp.y);
        fxCtx.restore();
      }

      session.rafId = requestAnimationFrame(loop);
    }
    session.rafId = requestAnimationFrame(loop);

    const activeThumb = document.querySelector("#mc-picker-strip .mc-thumb.is-current");
    if (activeThumb && activeThumb.scrollIntoView) {
      try { activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (err) {}
    }

    session.speakCurrentItem = speakCurrentItem;
    session.speakColorHintNow = speakColorHintNow;
    session.checkWrongColorOnPick = (pickedKey) => {
      if (!magicStore.hintMode || session.completed || session.hintRegionIdx < 0) return;
      const hr = regions[session.hintRegionIdx];
      if (!hr || hr.done || !hr.hintColor || pickedKey === "eraser" || pickedKey === "rainbow") return;
      const fam = (k) => (k === "sky" || k === "blue") ? "blue" : (k === "green" || k === "mint") ? "green" : (k === "purple" || k === "lavender") ? "purple" : (k === "orange" || k === "peach") ? "orange" : k;
      if (fam(pickedKey) !== fam(hr.hintColor)) {
        const wantCol = COLOR_BY_KEY.get(hr.hintColor) || COLORS[0];
        const pickedCol = COLOR_BY_KEY.get(pickedKey) || COLORS[0];
        showColorToast(helpers.t(
          `💡 Hình mẫu gợi ý màu ${wantCol.vi} (bé vừa chọn ${pickedCol.vi}) — bé có thể đổi màu có ⭐ hoặc tô tự do nhé!`,
          `💡 Sample suggests ${wantCol.en} (picked ${pickedCol.en}) — switch to ⭐ or color freely!`
        ), true);
        if (helpers.soundOn && helpers.soundOn() && helpers.lang !== "en") {
          setTimeout(() => { if (session.alive) helpers.playUrl("/app/voices/vi/mc_wrong_color.mp3", false); }, 720);
        }
      } else {
        showColorToast(helpers.t(`✅ Đúng màu gợi ý rồi! Bé di tay tô vào vùng đang sáng nhé!`, `✅ Perfect color match! Brush inside the glowing area!`), false);
      }
    };
    session.syncUI = syncPaletteAndHintUI;

    // Đọc tên con vật/đồ vật NGAY KHI BÉ CHỌN, sau đó đọc ngay BỘ PHẬN ĐANG SÁNG GỢI Ý (tai, mắt, bụng, chân, tay...)!
    setTimeout(() => {
      if (!session.alive || session.completed) return;
      speakCurrentItem();
      setTimeout(() => {
        if (session.alive && !session.completed && !session.hasStarted && magicStore.hintMode && session.hintRegionIdx >= 0) {
          speakHintPart(regions[session.hintRegionIdx]);
        }
      }, 1350);
    }, 180);
  }

  window.KIDPLUS_MAGIC_COLORING = {
    PACKS,
    LESSONS,
    COLORS,
    getPack: (id) => PACK_BY_ID.get(id) || null,
    isMagicLesson: (lesson) => !!(lesson && PACK_BY_ID.has(lesson.id)),
    getThumb: (id) => {
      const p = PACK_BY_ID.get(id);
      return p ? p.thumb : "";
    },
    renderHub,
    renderStage,
    mountStage,
    cleanup: cleanupSession,
    speakActive: () => { if (activeSession && activeSession.speakCurrentItem) activeSession.speakCurrentItem(); },
    selectColor: (colorKey) => {
      const c = COLOR_BY_KEY.get(colorKey);
      if (!c) return;
      magicStore.selectedColor = c.key;
      saveMagicStore(magicStore);
      if (activeSession) {
        activeSession.syncUI();
        if (c.sound && activeSession.helpers.lang !== "en") {
          activeSession.helpers.playUrl(c.sound, false);
        } else {
          activeSession.helpers.speak(activeSession.helpers.t(c.vi, c.en));
        }
        if (activeSession.checkWrongColorOnPick) activeSession.checkWrongColorOnPick(c.key);
      }
    },
    selectBrushStyle: (styleKey) => {
      const b = BRUSH_BY_KEY.get(styleKey);
      if (!b) return;
      if (b.key === "fill" && magicStore.brushStyle !== "fill") {
        magicStore.prevBrushStyle = magicStore.brushStyle || "spray";
      }
      magicStore.brushStyle = b.key;
      saveMagicStore(magicStore);
      if (activeSession) {
        activeSession.syncUI();
        activeSession.helpers.playUrl(SFX("tap"), true);
        if (activeSession.helpers.lang !== "en") {
          if (TOOL_VOICE_KEYS.has(b.key)) {
            activeSession.helpers.playUrl(`/app/voices/vi/mc_tool_${b.key}.mp3`, false);
          } else if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelSelect && activeSession.helpers.soundOn()) {
            window.KIDPLUS_ARCADE_AUDIO.sfxJewelSelect(true);
          }
        } else {
          activeSession.helpers.speak(b.en);
        }
      }
    },
    toggleHintMode: () => {
      magicStore.hintMode = !magicStore.hintMode;
      saveMagicStore(magicStore);
      if (activeSession) {
        activeSession.syncUI();
        if (activeSession.helpers.lang !== "en") {
          activeSession.helpers.playUrl(magicStore.hintMode ? "/app/voices/vi/mc_act_guided.mp3" : "/app/voices/vi/mc_act_free.mp3", false);
        } else if (magicStore.hintMode && activeSession.speakColorHintNow) {
          activeSession.speakColorHintNow(false);
        }
      }
      return magicStore.hintMode;
    },
    toggleHoverPaint: () => {
      magicStore.hoverPaint = !magicStore.hoverPaint;
      saveMagicStore(magicStore);
      if (activeSession) activeSession.syncUI();
      return magicStore.hoverPaint;
    },
    toggleBrushSize: () => {
      magicStore.brushScale = magicStore.brushScale > 1.1 ? 1 : 1.4;
      saveMagicStore(magicStore);
      if (activeSession) activeSession.syncUI();
      return magicStore.brushScale;
    }
  };
})();
