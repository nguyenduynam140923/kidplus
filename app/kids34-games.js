/* =====================================================================
   KIDPlus — Bộ 3 Trò Chơi Vui Học Sống Động Cho Bé 3–4 Tuổi
   1. Tìm Bộ 3 Hình Giống Nhau (Triple Match 3 — 8 cấp độ)
   2. Chọn & Xếp Hình Theo Nhóm (Động vật, Hoa quả, Xe cộ, Đồ chơi — 4 cấp độ)
   3. Bắn Bóng Bay · Bắt Máy Bay · Ú Òa Mèo Con (3 chế độ tương tác)
   Chạy 100% offline (file://), tận dụng kho hình SVG & giọng đọc của KIDPlus.
   ===================================================================== */
(function () {
  "use strict";

  const IMG = (folder, file) => `/content/flashcards/tu-lieu/images/topics/${folder}/${file}.svg`;
  const SND = (folder, file) => `/content/flashcards/tu-lieu/sounds/vi/topics/${folder}/${file}.mp3`;
  const SFX = (file) => `/content/chung/tu-lieu/sounds/effect/${file}.mp3`;

  const item = (group, folder, file, vi, en) => ({
    id: `${group}_${file}`.replace(/\s+/g, "_").toLowerCase(),
    group,
    vi,
    en,
    img: IMG(folder, file),
    sound: SND(folder, file)
  });

  // Kho hình ảnh sắc nét cho các trò chơi 3–4 tuổi (100% đã kiểm chứng tồn tại)
  const BANK = {
    animals: [
      item("animals", "Farm Animals", "cat", "Con mèo", "Cat"),
      item("animals", "Farm Animals", "dog", "Con chó", "Dog"),
      item("animals", "Farm Animals", "duck", "Con vịt", "Duck"),
      item("animals", "Farm Animals", "pig", "Con lợn", "Pig"),
      item("animals", "Farm Animals", "cow", "Bò sữa", "Cow"),
      item("animals", "Wild Animals", "elephant", "Con voi", "Elephant"),
      item("animals", "Wild Animals", "lion", "Sư tử", "Lion"),
      item("animals", "Wild Animals", "rabbit", "Con thỏ", "Rabbit"),
      item("animals", "Wild Animals", "bear", "Con gấu", "Bear"),
      item("animals", "Wild Animals", "panda", "Gấu trúc", "Panda")
    ],
    fruits: [
      item("fruits", "Fruits", "apple", "Quả táo", "Apple"),
      item("fruits", "Fruits", "banana", "Quả chuối", "Banana"),
      item("fruits", "Fruits", "strawberry", "Dâu tây", "Strawberry"),
      item("fruits", "Fruits", "watermelon", "Dưa hấu", "Watermelon"),
      item("fruits", "Fruits", "orange", "Quả cam", "Orange"),
      item("fruits", "Fruits", "grapes", "Chùm nho", "Grapes"),
      item("fruits", "Fruits", "pineapple", "Quả dứa", "Pineapple"),
      item("fruits", "Fruits", "mango", "Quả xoài", "Mango")
    ],
    vehicles: [
      item("vehicles", "Vehicles", "car", "Ô tô", "Car"),
      item("vehicles", "Vehicles", "bus", "Xe buýt", "Bus"),
      item("vehicles", "Vehicles", "airplane", "Máy bay", "Airplane"),
      item("vehicles", "Specialized Vehicles", "fire truck", "Xe cứu hỏa", "Fire truck"),
      item("vehicles", "Specialized Vehicles", "police car", "Xe cảnh sát", "Police car"),
      item("vehicles", "Specialized Vehicles", "helicopter", "Trực thăng", "Helicopter"),
      item("vehicles", "Specialized Vehicles", "hot air balloon", "Khinh khí cầu", "Hot air balloon"),
      item("vehicles", "Marine Vehicles", "sailboat", "Thuyền buồm", "Sailboat")
    ],
    ocean: [
      item("ocean", "Aquatic Animals", "dolphin", "Cá heo", "Dolphin"),
      item("ocean", "Aquatic Animals", "crab", "Con cua", "Crab"),
      item("ocean", "Aquatic Animals", "sea turtle", "Rùa biển", "Sea turtle"),
      item("ocean", "Aquatic Animals", "octopus", "Bạch tuộc", "Octopus"),
      item("ocean", "Aquatic Animals", "goldfish", "Cá vàng", "Goldfish"),
      item("ocean", "Aquatic Animals", "clownfish", "Cá hề", "Clownfish")
    ],
    toys: [
      item("toys", "Toys", "teddy bear", "Gấu bông", "Teddy bear"),
      item("toys", "Toys", "ball", "Quả bóng", "Ball"),
      item("toys", "Toys", "balloon", "Bóng bay", "Balloon"),
      item("toys", "Toys", "doll", "Búp bê", "Doll"),
      item("toys", "Toys", "toy train", "Tàu hỏa", "Toy train"),
      item("toys", "Toys", "toy robot", "Rô bốt", "Toy robot")
    ]
  };

  const FLYERS = [
    item("vehicles", "Vehicles", "airplane", "Máy bay", "Airplane"),
    item("vehicles", "Specialized Vehicles", "helicopter", "Trực thăng", "Helicopter"),
    item("vehicles", "Specialized Vehicles", "hot air balloon", "Khinh khí cầu", "Hot air balloon"),
    item("vehicles", "Specialized Vehicles", "jet", "Máy bay phản lực", "Jet")
  ];

  const PEEK_FRIENDS = [
    BANK.animals[0], // cat
    BANK.animals[1], // dog
    BANK.animals[7], // rabbit
    BANK.animals[8], // bear
    BANK.animals[9], // panda
    BANK.animals[2]  // duck
  ];

  // Xây dựng kho 400+ hình ảnh đa chủ đề trực tiếp từ dữ liệu KIDPLUS_DATA.gds
  // (Con vật, Trái cây, Rau củ quả, Xe cộ, Công trình, Đèn giao thông & Đường xá, Công viên, Đại dương, Đồ chơi...)
  function loadGdsFolder(folder, groupKey) {
    const gds = (window.KIDPLUS_DATA && window.KIDPLUS_DATA.gds) || [];
    const deck = gds.find((d) => d && d.folder === folder);
    if (!deck || !Array.isArray(deck.items)) return [];
    return deck.items
      .filter((it) => it && it.path && /\.svg$/i.test(it.path))
      .map((it) => {
        const stem = String(it.path).replace(/\.svg$/i, "");
        const vi = (it.name && (it.name.vi || it.name.en)) || stem;
        const en = (it.name && (it.name.en || it.name.vi)) || stem;
        return item(groupKey, folder, stem, vi, en);
      });
  }

  function mergeUnique(baseList, extraLists) {
    const seen = new Set();
    const out = [];
    const push = (arr) => {
      (arr || []).forEach((it) => {
        if (!it || !it.img) return;
        const k = it.img.toLowerCase();
        if (seen.has(k)) return;
        seen.add(k);
        out.push(it);
      });
    };
    push(baseList);
    (extraLists || []).forEach(push);
    return out;
  }

  // Kho 10 bông hoa vector siêu sắc nét, rực rỡ và dễ nhận biết (100% offline data-URI SVG!)
  function makeFlowerSvg(petalCol, petalStroke, centerCol, petals, shape) {
    let pHtml = "";
    const n = petals || 6;
    for (let i = 0; i < n; i++) {
      const ang = (i * 360) / n;
      if (shape === "tulip") continue;
      const rx = n >= 10 ? 10 : (n >= 8 ? 13 : 17);
      const ry = n >= 10 ? 28 : 26;
      pHtml += `<ellipse cx="50" cy="23" rx="${rx}" ry="${ry}" fill="${petalCol}" stroke="${petalStroke}" stroke-width="2.6" transform="rotate(${ang} 50 50)"/>`;
    }
    if (shape === "tulip") {
      pHtml = `<path d="M50 86 V54" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>
        <path d="M50 74 Q28 66 26 48 Q42 54 50 66" fill="#22C55E"/>
        <path d="M50 74 Q72 66 74 48 Q58 54 50 66" fill="#22C55E"/>
        <path d="M24 38 C22 14 40 12 50 28 C60 12 78 14 76 38 C76 60 62 66 50 66 C38 66 24 60 24 38 Z" fill="${petalCol}" stroke="${petalStroke}" stroke-width="3"/>
        <path d="M36 22 C44 10 56 10 64 22 C60 40 40 40 36 22 Z" fill="${centerCol}" opacity="0.55"/>`;
    } else if (shape === "rose") {
      pHtml = `<circle cx="50" cy="50" r="36" fill="${petalCol}" stroke="${petalStroke}" stroke-width="3"/>
        <circle cx="38" cy="40" r="18" fill="${petalCol}" stroke="${petalStroke}" stroke-width="2.5"/>
        <circle cx="62" cy="40" r="18" fill="${petalCol}" stroke="${petalStroke}" stroke-width="2.5"/>
        <circle cx="50" cy="60" r="18" fill="${petalCol}" stroke="${petalStroke}" stroke-width="2.5"/>
        <path d="M50 50 C42 42 58 34 62 48 C64 60 42 66 36 52 C32 38 52 28 66 40" fill="none" stroke="${centerCol}" stroke-width="3.6" stroke-linecap="round"/>`;
    } else {
      pHtml += `<circle cx="50" cy="50" r="${n >= 10 ? 17 : 15}" fill="${centerCol}" stroke="${petalStroke}" stroke-width="2.5"/>
        <circle cx="45" cy="46" r="2.6" fill="#1E293B"/><circle cx="55" cy="46" r="2.6" fill="#1E293B"/>
        <path d="M46 53 Q50 57 54 53" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${pHtml}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const FLOWERS_BANK = [
    { id: "fl_rose",      group: "flowers", vi: "Hoa hồng đỏ",    en: "Red Rose",      img: makeFlowerSvg("#EF4444", "#991B1B", "#FCA5A5", 6, "rose"),  sound: "" },
    { id: "fl_sunflower", group: "flowers", vi: "Hoa hướng dương",en: "Sunflower",     img: makeFlowerSvg("#FACC15", "#B45309", "#78350F", 12, "round"),sound: "" },
    { id: "fl_sakura",    group: "flowers", vi: "Hoa đào hồng",   en: "Peach Blossom", img: makeFlowerSvg("#F9A8D4", "#DB2777", "#FEF08A", 5, "round"), sound: "" },
    { id: "fl_tulip",     group: "flowers", vi: "Hoa tulip tím",  en: "Purple Tulip",  img: makeFlowerSvg("#A855F7", "#6B21A8", "#E9D5FF", 5, "tulip"), sound: "" },
    { id: "fl_daisy",     group: "flowers", vi: "Hoa cúc trắng",  en: "White Daisy",   img: makeFlowerSvg("#F8FAFC", "#0284C7", "#FACC15", 10, "round"),sound: "" },
    { id: "fl_hibiscus",  group: "flowers", vi: "Hoa dâm bụt",    en: "Hibiscus",      img: makeFlowerSvg("#FB923C", "#C2410C", "#FEF08A", 5, "round"), sound: "" },
    { id: "fl_lotus",     group: "flowers", vi: "Hoa sen hồng",   en: "Pink Lotus",    img: makeFlowerSvg("#EC4899", "#9D174D", "#FDE047", 8, "round"), sound: "" },
    { id: "fl_bluebell",  group: "flowers", vi: "Hoa chuông xanh",en: "Bluebell",      img: makeFlowerSvg("#38BDF8", "#0369A1", "#FEF08A", 6, "round"), sound: "" },
    { id: "fl_apricot",   group: "flowers", vi: "Hoa mai vàng",   en: "Apricot Flower",img: makeFlowerSvg("#FDE047", "#D97706", "#F97316", 5, "round"), sound: "" },
    { id: "fl_tulip_red", group: "flowers", vi: "Hoa tulip đỏ",   en: "Red Tulip",     img: makeFlowerSvg("#F43F5E", "#9F1239", "#FECDD3", 5, "tulip"), sound: "" }
  ];

  let RICH_BANK_CACHE = null;
  function getRichBank() {
    if (RICH_BANK_CACHE) return RICH_BANK_CACHE;
    const trafficExtra = [
      { id: "traffic_lights_col", group: "roads", vi: "Đèn giao thông", en: "Traffic lights", img: "/content/mythuat/tu-lieu/images/coloring/traffic lights.svg", sound: "" }
    ];
    const animals = mergeUnique(BANK.animals, [
      loadGdsFolder("Farm Animals", "animals"),
      loadGdsFolder("Wild Animals", "animals"),
      loadGdsFolder("Flying Animals", "animals"),
      loadGdsFolder("Insects", "animals")
    ]);
    const fruits = mergeUnique(BANK.fruits, [loadGdsFolder("Fruits", "fruits")]);
    const vegetables = mergeUnique([
      item("vegetables", "Vegetables", "carrot", "Củ cà rốt", "Carrot"),
      item("vegetables", "Vegetables", "corn", "Bắp ngô", "Corn"),
      item("vegetables", "Vegetables", "broccoli", "Bông cải xanh", "Broccoli"),
      item("vegetables", "Vegetables", "cabbage", "Bắp cải", "Cabbage"),
      item("vegetables", "Vegetables", "eggplant", "Quả cà tím", "Eggplant"),
      item("vegetables", "Vegetables", "cucumber", "Quả dưa chuột", "Cucumber")
    ], [loadGdsFolder("Vegetables", "vegetables")]);
    const vehicles = mergeUnique(BANK.vehicles, [
      loadGdsFolder("Vehicles", "vehicles"),
      loadGdsFolder("Specialized Vehicles", "vehicles"),
      loadGdsFolder("Construction Vehicles", "vehicles"),
      loadGdsFolder("Marine Vehicles", "vehicles")
    ]);
    const roads = mergeUnique(trafficExtra, [
      loadGdsFolder("Places", "roads"),
      loadGdsFolder("Park", "roads"),
      loadGdsFolder("Weather", "roads"),
      loadGdsFolder("Camping", "roads"),
      loadGdsFolder("Universe", "roads")
    ]);
    const ocean = mergeUnique(BANK.ocean, [
      loadGdsFolder("Aquatic Animals", "ocean"),
      loadGdsFolder("Dinosaurs", "ocean")
    ]);
    const toys = mergeUnique(BANK.toys, [
      loadGdsFolder("Toys", "toys"),
      loadGdsFolder("Foods", "toys"),
      loadGdsFolder("Clothes", "toys"),
      loadGdsFolder("Musical Instruments", "toys"),
      loadGdsFolder("Study Tools", "toys"),
      loadGdsFolder("Sports", "toys"),
      loadGdsFolder("Kitchen", "toys"),
      loadGdsFolder("Christmas", "toys"),
      loadGdsFolder("Tet", "toys")
    ]);
    const flowers = mergeUnique(FLOWERS_BANK, [
      loadGdsFolder("Insects", "flowers").filter((x) => /butterfly|bee|ladybug|dragonfly/i.test(x.id))
    ]);
    const dinos = mergeUnique([], [loadGdsFolder("Dinosaurs", "ocean")]);
    const foods = mergeUnique([], [loadGdsFolder("Foods", "toys")]);
    const musicSports = mergeUnique([], [loadGdsFolder("Musical Instruments", "toys"), loadGdsFolder("Sports", "toys")]);
    const festivals = mergeUnique([], [loadGdsFolder("Tet", "toys"), loadGdsFolder("Christmas", "toys"), loadGdsFolder("Summer Holiday", "toys")]);
    const mixed = mergeUnique([], [animals, flowers, fruits, vegetables, vehicles, roads, ocean, toys]);
    RICH_BANK_CACHE = { animals, flowers, fruits, vegetables, vehicles, roads, ocean, dinos, foods, musicSports, festivals, toys, mixed };
    return RICH_BANK_CACHE;
  }

  const ALL_ITEMS = [...BANK.animals, ...BANK.fruits, ...BANK.vehicles, ...BANK.ocean, ...BANK.toys];

  // Danh sách 6 trò chơi & âm nhạc cho bộ Bé 3–4 tuổi
  const GAMES = [
    {
      id: "kids34_stack_match",
      subject: "taptrung",
      kind: "stack-match",
      title: { vi: "Xếp Đè Hình Giống Nhau", en: "Stack & Match Pairs" },
      tag: { vi: "Kéo xếp đè · 6 cấp · 400+ hình", en: "Drag to Stack · 6 Levels" },
      desc: {
        vi: "Tìm 2 hình giống nhau rồi kéo xếp đè khít lên nhau — nổ sao cầu vồng và đọc tên hình thật vui!",
        en: "Find matching pictures and drag one right on top of the other to stack & pop!"
      },
      bg: "#CFFAFE",
      cardBg: "#ECFEFF",
      accent: "#06B6D4",
      thumb: "/app/ui/kids34_stack_match.svg",
      cursor: "🥞"
    },
    {
      id: "kids34_triple_match",
      subject: "taptrung",
      kind: "triple-match",
      title: { vi: "Tìm Bộ 3 Hình Giống Nhau", en: "Triple Tile Match" },
      tag: { vi: "Quan sát & Ghi nhớ · 8 cấp", en: "Memory & Focus · 8 Levels" },
      desc: {
        vi: "Chạm chọn các hình giống nhau đưa lên khay trên — cứ 3 hình giống nhau gần nhau là nổ sao thành công!",
        en: "Tap matching pictures into the top tray — every 3 matching tiles pop with stars!"
      },
      bg: "#F3E8FF",
      cardBg: "#FAF5FF",
      accent: "#8B5CF6",
      thumb: "/app/ui/kids34_triple_match.svg",
      cursor: "🧩"
    },
    {
      id: "kids34_sort_arrange",
      subject: "nhanbiet",
      kind: "sort-arrange",
      title: { vi: "Chọn & Xếp Theo Nhóm", en: "Sort & Arrange" },
      tag: { vi: "Phân loại · 6 cấp độ đa chủ đề", en: "Sorting · 6 Rich Levels" },
      desc: {
        vi: "Tìm đúng con vật, trái cây, rau củ quả, xe cộ, đường xá và đồ chơi rồi kéo hoặc chạm xếp vào đúng rổ!",
        en: "Sort animals, fruits, veggies, vehicles, roads, and toys into matching baskets!"
      },
      bg: "#DCFCE7",
      cardBg: "#F0FDF4",
      accent: "#10B981",
      thumb: "/app/ui/kids34_sort_arrange.svg",
      cursor: "🧺"
    },
    {
      id: "kids34_pop_catch",
      subject: "nhanbiet",
      kind: "pop-catch",
      title: { vi: "Bắn Bóng · Bom · Máy Bay · Mèo", en: "Bubble Shooter, Plane & Cat" },
      tag: { vi: "Bắn bóng nổ bom · 4 trò vui", en: "4 Arcade Modes" },
      desc: {
        vi: "Bắn bóng ghép 3 cùng hình nổ bom cực đã, chạm bóng bay, bắt máy bay trên mây và ú òa bắt mèo con!",
        en: "Classic bubble shooter with bombs & rainbows, balloon pop, flying planes, and peek-a-boo cats!"
      },
      bg: "#E0F2FE",
      cardBg: "#FFF1F2",
      accent: "#F43F5E",
      thumb: "/app/ui/kids34_pop_catch.svg",
      cursor: "🎯"
    },
    {
      id: "kids34_songs",
      subject: "amnhac",
      kind: "songs",
      title: { vi: "Bài Hát Thiếu Nhi Phổ Biến", en: "Popular Kids Songs" },
      tag: { vi: "100 bài Việt & Anh · Bống Bống Bang Bang, Diệt Vi Khuẩn...", en: "100 Popular Songs · Sing & Piano" },
      desc: {
        vi: "100 bài hát thiếu nhi cực hot (Bống Bống Bang Bang, Rửa Tay Diệt Vi Khuẩn, Chú Voi Con, Một Con Vịt, Baby Shark, ABC...) kèm karaoke và đàn cầu vồng!",
        en: "100 beloved Vietnamese & English kids songs with bouncing karaoke lyrics & rainbow piano!"
      },
      bg: "#FEF3C7",
      cardBg: "#FFFBEB",
      accent: "#F59E0B",
      thumb: "/app/ui/kids34_songs.svg",
      cursor: "🎵"
    },
    {
      id: "kids34_piano_rhythm",
      subject: "amnhac",
      kind: "piano-rhythm",
      title: { vi: "Đàn Piano Theo Nhạc", en: "Rainbow Piano Tiles" },
      tag: { vi: "100 bài nhạc · Nốt rơi cầu vồng", en: "100 Songs · Falling Rainbow Notes" },
      desc: {
        vi: "Các nốt nhạc cầu vồng rơi xuống phím đàn theo giai điệu bài hát thiếu nhi — bé bấm phím sáng đèn là đàn vang lên cực hay!",
        en: "Tap glowing rainbow piano keys as colorful notes fall to favorite kids melodies!"
      },
      bg: "#FCE7F3",
      cardBg: "#FDF2F8",
      accent: "#EC4899",
      thumb: "/app/ui/kids34_piano_rhythm.svg",
      cursor: "🎹"
    },
    {
      id: "kids34_cooking",
      subject: "xahoi",
      kind: "cooking",
      title: { vi: "Bé Tập Nấu Ăn", en: "Little Chef Kitchen" },
      tag: { vi: "Bếp 5 sao 26 món · 3 không gian", en: "26 Dishes · 5-Step 3D Kitchen" },
      desc: {
        vi: "Căn bếp nhà hàng 5 sao thật sinh động với tủ lạnh, lò nướng, bếp ga & 26 món ngon (Bò Bít Tết, Dim Sum, Trà Sữa, Bánh Flan, Sừng Bò, Pizza, Sushi, Burger, Lẩu...) hướng dẫn chuẩn từng bước!",
        en: "5-star kids bistro kitchen with fridge, oven, gas stove & 26 guided gourmet recipes!"
      },
      bg: "#FFEDD5",
      cardBg: "#FFF7ED",
      accent: "#F97316",
      thumb: "/app/ui/kids34_cooking.svg",
      cursor: "🍳"
    }
  ];

  const LESSONS = GAMES.map((g) => ({
    id: g.id,
    subject: g.subject,
    title: g.title,
    difficulty: "A",
    free: false,
    screen: "Kids34MiniGame",
    mechanic: (g.kind === "triple-match" || g.kind === "stack-match") ? "memory" : ((g.kind === "sort-arrange" || g.kind === "cooking") ? "drag" : ((g.kind === "songs" || g.kind === "piano-rhythm") ? "rhythm" : "match")),
    kids34Kind: g.kind,
    objective_vi: g.desc.vi,
    practice: []
  }));

  const GAME_BY_ID = new Map(GAMES.map((g) => [g.id, g]));

  // Lưu tiến độ theo hồ sơ
  const STORE_KEY = "kidplus-kids34-games-v1";
  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch { return {}; }
  }
  function saveStore(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (err) {}
  }
  let store = loadStore();

  function markLevelDone(activeId, gameId, lvlKey) {
    const pk = activeId || "default";
    store[pk] = store[pk] || {};
    store[pk][gameId] = store[pk][gameId] || {};
    store[pk][gameId][String(lvlKey)] = true;
    saveStore(store);
  }
  function isLevelDone(activeId, gameId, lvlKey) {
    const pk = activeId || "default";
    return !!(store[pk] && store[pk][gameId] && store[pk][gameId][String(lvlKey)]);
  }
  function doneLevelCount(activeId, gameId) {
    const pk = activeId || "default";
    const map = (store[pk] && store[pk][gameId]) || {};
    return Object.keys(map).filter((k) => map[k]).length;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // =====================================================================
  // NHẠC NỀN VUI NHỘN TỰ ĐỘNG PHỐI KHÍ (Xylophone + Bass + Nhịp trống trẻ em)
  // Dùng trực tiếp giai điệu các bài thiếu nhi hot nhất (Bống Bống Bang Bang,
  // Rửa Tay Diệt Vi Khuẩn, Một Con Vịt, Kìa Con Bướm Vàng, Baby Shark...)
  // =====================================================================
  const BGM_FAV_NAMES = [
    "Bống Bống Bang Bang",
    "Rửa Tay Diệt Vi Khuẩn",
    "Một con vịt",
    "Kìa Con Bướm Vàng",
    "Baby shark",
    "Con Cò Bé Bé",
    "Cháu lên ba",
    "Cá vàng bơi",
    "Hai Con Thằn Lằn Con",
    "Twinkle twinkle little star"
  ];
  let gameBgmEnabled = true;
  let bgmTrackIdx = 0;
  let bgmAdultTrackIdx = 0;
  let bgmMode = "kids"; // "kids" | "chill" | "arcade"
  let bgmTimerId = 0;
  let bgmStepIdx = 0;
  let bgmCtx = null;
  let bgmRunning = false;

  // 5 Bản nhạc nền chuyên biệt cho Người Lớn & Cả Nhà (Lo-Fi, Synthwave, Arcade, Lounge, Piano)
  const ADULT_BGM_TRACKS = [
    {
      name: "☕ Lo-Fi Thư Giãn",
      bpmMs: 265,
      leadWave: "sine",
      chords: [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 349.23]  // G7
      ],
      melody: [523.25, 0, 659.25, 587.33, 493.88, 0, 440.00, 392.00, 440.00, 523.25, 0, 587.33, 659.25, 587.33, 523.25, 0],
      bass:   [130.81, 0, 130.81, 0, 110.00, 0, 110.00, 0, 87.31, 0, 87.31, 0, 98.00, 0, 123.47, 0]
    },
    {
      name: "🌆 Synthwave Neon",
      bpmMs: 185,
      leadWave: "triangle",
      chords: [
        [220.00, 261.63, 329.63], // Am
        [174.61, 220.00, 261.63], // F
        [261.63, 329.63, 392.00], // C
        [196.00, 246.94, 293.66]  // G
      ],
      melody: [440.00, 523.25, 659.25, 523.25, 698.46, 659.25, 523.25, 440.00, 523.25, 659.25, 783.99, 659.25, 587.33, 493.88, 392.00, 493.88],
      bass:   [110.00, 110.00, 220.00, 110.00, 87.31, 87.31, 174.61, 87.31, 130.81, 130.81, 261.63, 130.81, 98.00, 98.00, 196.00, 98.00]
    },
    {
      name: "🕹️ Arcade Sôi Động",
      bpmMs: 165,
      leadWave: "square",
      chords: [
        [261.63, 329.63, 392.00], // C
        [196.00, 246.94, 293.66], // G
        [220.00, 261.63, 329.63], // Am
        [174.61, 220.00, 261.63]  // F
      ],
      melody: [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 659.25, 440.00, 523.25, 659.25, 523.25, 698.46, 659.25, 587.33, 523.25],
      bass:   [130.81, 0, 196.00, 0, 98.00, 0, 146.83, 0, 110.00, 0, 164.81, 0, 87.31, 0, 130.81, 0]
    },
    {
      name: "🌴 Nhạc Biển Nhiệt Đới",
      bpmMs: 215,
      leadWave: "triangle",
      chords: [
        [293.66, 369.99, 440.00], // D
        [246.94, 293.66, 369.99], // Bm
        [196.00, 246.94, 293.66], // G
        [220.00, 277.18, 329.63]  // A
      ],
      melody: [587.33, 0, 739.99, 880.00, 739.99, 587.33, 493.88, 0, 392.00, 493.88, 587.33, 739.99, 659.25, 554.37, 440.00, 554.37],
      bass:   [146.83, 0, 146.83, 220.00, 123.47, 0, 123.47, 185.00, 98.00, 0, 98.00, 146.83, 110.00, 0, 110.00, 164.81]
    },
    {
      name: "✨ Piano Đêm Sao",
      bpmMs: 250,
      leadWave: "sine",
      chords: [
        [261.63, 329.63, 392.00, 523.25],
        [246.94, 293.66, 392.00, 493.88],
        [220.00, 261.63, 329.63, 440.00],
        [174.61, 220.00, 261.63, 349.23]
      ],
      melody: [783.99, 659.25, 523.25, 659.25, 739.99, 587.33, 493.88, 587.33, 659.25, 523.25, 440.00, 523.25, 698.46, 523.25, 440.00, 349.23],
      bass:   [130.81, 0, 196.00, 0, 123.47, 0, 196.00, 0, 110.00, 0, 164.81, 0, 87.31, 0, 130.81, 0]
    }
  ];

  function getBgmPlaylist() {
    const all = Array.isArray(window.KIDPLUS_SONGS_DATA) ? window.KIDPLUS_SONGS_DATA : [];
    const list = BGM_FAV_NAMES.map((nm) => all.find((s) => s.name === nm)).filter(Boolean);
    return list.length ? list : all.slice(0, 10);
  }

  function currentBgmName() {
    if (bgmMode === "chill" || bgmMode === "arcade" || bgmMode === "adult") {
      const tr = ADULT_BGM_TRACKS[bgmAdultTrackIdx % ADULT_BGM_TRACKS.length];
      return tr ? tr.name : "Lo-Fi Chill";
    }
    const pl = getBgmPlaylist();
    const s = pl[bgmTrackIdx % Math.max(1, pl.length)];
    return s ? s.name : "Nhạc vui";
  }

  let bgmMaster = null;
  function getSafeBgmOut(ctx) {
    if (!bgmMaster || bgmMaster.context !== ctx) {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      const g = ctx.createGain();
      g.gain.value = 0.85;
      comp.connect(g);
      g.connect(ctx.destination);
      bgmMaster = comp;
    }
    return bgmMaster;
  }

  function playAdultGrooveStep(track, stepIdx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!bgmCtx) bgmCtx = new AudioCtx();
      if (bgmCtx.state === "suspended") { bgmCtx.resume().catch(() => {}); return; }
      if (bgmCtx.state !== "running") return;
      const ctx = bgmCtx;
      const out = getSafeBgmOut(ctx);
      const now = ctx.currentTime;
      const step = stepIdx % 16;
      const bar = Math.floor(step / 4) % track.chords.length;
      const dur = track.bpmMs / 1000;

      // 1. Hợp âm Pad ấm áp đầu mỗi ô nhịp (4 phách)
      if (step % 4 === 0) {
        const chord = track.chords[bar];
        chord.forEach((f) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, now);
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.022, now + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0008, now + dur * 3.8);
          osc.connect(g);
          g.connect(out);
          osc.start(now);
          osc.stop(now + dur * 3.9);
        });
      }

      // 2. Giai điệu chính (Lead synth / Electric piano)
      const melFreq = track.melody[step];
      if (melFreq > 0) {
        const lead = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        lead.type = track.leadWave === "square" ? "triangle" : (track.leadWave || "triangle");
        lead.frequency.setValueAtTime(melFreq, now);
        filt.type = "lowpass";
        filt.frequency.setValueAtTime(2400, now);
        const peak = 0.062;
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.45);
        lead.connect(filt);
        filt.connect(g);
        g.connect(out);
        lead.start(now);
        lead.stop(now + dur * 1.5);
      }

      // 3. Tiếng Bass sâu trầm tạo nhịp cuốn
      const bFreq = track.bass[step];
      if (bFreq > 0) {
        const bass = ctx.createOscillator();
        const bg = ctx.createGain();
        bass.type = "triangle";
        bass.frequency.setValueAtTime(bFreq, now);
        bg.gain.setValueAtTime(0.001, now);
        bg.gain.linearRampToValueAtTime(0.075, now + 0.012);
        bg.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.95);
        bass.connect(bg);
        bg.connect(out);
        bass.start(now);
        bass.stop(now + dur);
      }

      // 4. Trống Kick (phách 0, 4, 8, 12) + Hi-hat nhẹ (phách lẻ)
      if (step % 4 === 0) {
        const kick = ctx.createOscillator();
        const kg = ctx.createGain();
        kick.type = "sine";
        kick.frequency.setValueAtTime(135, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
        kg.gain.setValueAtTime(0.09, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        kick.connect(kg);
        kg.connect(out);
        kick.start(now);
        kick.stop(now + 0.13);
      } else if (step % 2 === 1) {
        const bufSize = Math.floor(ctx.sampleRate * 0.025);
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
        const hat = ctx.createBufferSource();
        hat.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 5200;
        const hg = ctx.createGain();
        hg.gain.setValueAtTime(0.018, now);
        hg.gain.exponentialRampToValueAtTime(0.0005, now + 0.025);
        hat.connect(hp);
        hp.connect(hg);
        hg.connect(out);
        hat.start(now);
      }
    } catch (err) {}
  }

  function playCheerfulSynthBeat(pitch, durSec, stepNum) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!bgmCtx) bgmCtx = new AudioCtx();
      if (bgmCtx.state === "suspended") { bgmCtx.resume().catch(() => {}); return; }
      if (bgmCtx.state !== "running") return;
      const ctx = bgmCtx;
      const out = getSafeBgmOut(ctx);
      const now = ctx.currentTime;
      const freq = PITCH_FREQ[pitch] || 392;

      // 1. Tiếng đàn mộc cầm / marimba trong trẻo vui tai (lead)
      const lead = ctx.createOscillator();
      const leadGain = ctx.createGain();
      lead.type = "triangle";
      lead.frequency.setValueAtTime(freq, now);
      leadGain.gain.setValueAtTime(0.001, now);
      leadGain.gain.linearRampToValueAtTime(0.095, now + 0.015);
      leadGain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.18, durSec * 0.92));
      lead.connect(leadGain);
      leadGain.connect(out);
      lead.start(now);
      lead.stop(now + Math.max(0.2, durSec));

      // 2. Tiếng chuông óng ánh quãng tám nhẹ (sparkle bell)
      const bell = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bell.type = "sine";
      bell.frequency.setValueAtTime(freq * 2, now);
      bellGain.gain.setValueAtTime(0.025, now);
      bellGain.gain.exponentialRampToValueAtTime(0.0006, now + 0.14);
      bell.connect(bellGain);
      bellGain.connect(out);
      bell.start(now);
      bell.stop(now + 0.16);

      // 3. Tiếng bass nhảy nhót theo phách chẵn (bouncy bass)
      if (stepNum % 2 === 0) {
        const bass = ctx.createOscillator();
        const bassGain = ctx.createGain();
        bass.type = "sine";
        const bassFreq = (stepNum % 4 === 0 ? freq : freq * 0.75) * 0.5;
        bass.frequency.setValueAtTime(Math.max(110, Math.min(260, bassFreq)), now);
        bassGain.gain.setValueAtTime(0.06, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        bass.connect(bassGain);
        bassGain.connect(out);
        bass.start(now);
        bass.stop(now + 0.24);
      }

      // 4. Nhịp trống gỗ / lắc nhẹ vui nhộn (soft hi-hat pop)
      const bufSize = Math.floor(ctx.sampleRate * 0.035);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = stepNum % 2 === 0 ? "lowpass" : "highpass";
      filter.frequency.value = stepNum % 2 === 0 ? 420 : 2800;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(stepNum % 2 === 0 ? 0.04 : 0.022, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(out);
      noise.start(now);
    } catch (err) {}
  }

  const STUDIO_BGM_THEMES = {
    kids:   ["royal_jewel", "garden_pvz", "ocean_tropical"],
    chill:  ["royal_jewel", "ocean_tropical"],
    arcade: ["mario_kingdom", "ocean_tropical", "royal_jewel"],
    adult:  ["royal_jewel", "mario_kingdom"]
  };

  function stopGameBgm() {
    bgmRunning = false;
    if (bgmTimerId) { clearTimeout(bgmTimerId); bgmTimerId = 0; }
    if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.stop) {
      window.KIDPLUS_ARCADE_AUDIO.stop();
    }
  }

  function startGameBgm(helpers, mode) {
    stopGameBgm();
    if (mode === "chill" || mode === "arcade" || mode === "adult") {
      bgmMode = mode;
      if (mode === "chill") bgmAdultTrackIdx = bgmAdultTrackIdx % ADULT_BGM_TRACKS.length;
      else if (mode === "arcade" && bgmAdultTrackIdx === 0) bgmAdultTrackIdx = 1;
    } else if (mode) {
      bgmMode = "kids";
    }
    if (!gameBgmEnabled || !helpers.soundOn()) return;

    // Ưu tiên phát nhạc nền Studio 4 kênh nén âm mượt (KIDPLUS_ARCADE_AUDIO) cho toàn bộ 40+ trò chơi!
    if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.start) {
      const list = STUDIO_BGM_THEMES[bgmMode] || STUDIO_BGM_THEMES.kids;
      const trackName = list[(bgmMode === "kids" ? bgmTrackIdx : bgmAdultTrackIdx) % list.length];
      bgmRunning = true;
      window.KIDPLUS_ARCADE_AUDIO.start(trackName, helpers, () => !!(bgmRunning && gameBgmEnabled && helpers.soundOn()));
      return;
    }

    if (bgmMode === "chill" || bgmMode === "arcade" || bgmMode === "adult") {
      bgmRunning = true;
      function tickAdult() {
        if (!bgmRunning || !gameBgmEnabled || !helpers.soundOn()) { stopGameBgm(); return; }
        const tr = ADULT_BGM_TRACKS[bgmAdultTrackIdx % ADULT_BGM_TRACKS.length];
        playAdultGrooveStep(tr, bgmStepIdx);
        bgmStepIdx += 1;
        bgmTimerId = setTimeout(tickAdult, tr.bpmMs);
      }
      tickAdult();
      return;
    }

    const pl = getBgmPlaylist();
    if (!pl.length) return;
    bgmRunning = true;

    function tickBgm() {
      if (!bgmRunning || !gameBgmEnabled || !helpers.soundOn()) { stopGameBgm(); return; }
      const song = pl[bgmTrackIdx % pl.length];
      const { notes } = parseSongTokens(song);
      if (!notes.length || bgmStepIdx >= notes.length) {
        // Tự chuyển sang bài tiếp theo trong playlist vui nhộn!
        bgmTrackIdx = (bgmTrackIdx + 1) % pl.length;
        bgmStepIdx = 0;
        const lbl = document.querySelector("#pc-bgm-name");
        if (lbl) lbl.textContent = "🎶 " + currentBgmName();
        bgmTimerId = setTimeout(tickBgm, 420);
        return;
      }
      const cur = notes[bgmStepIdx];
      const durMs = Math.max(150, cur.dur * 155); // tiết tấu vui tươi rộn ràng cho bé!
      playCheerfulSynthBeat(cur.pitch, durMs / 1000, bgmStepIdx);
      bgmStepIdx += 1;
      bgmTimerId = setTimeout(tickBgm, durMs);
    }
    tickBgm();
  }

  function nextGameBgm(helpers) {
    gameBgmEnabled = true;
    if (bgmMode === "chill" || bgmMode === "arcade" || bgmMode === "adult") {
      bgmAdultTrackIdx = (bgmAdultTrackIdx + 1) % ADULT_BGM_TRACKS.length;
      bgmStepIdx = 0;
      startGameBgm(helpers, bgmMode);
      return currentBgmName();
    }
    const pl = getBgmPlaylist();
    bgmTrackIdx = (bgmTrackIdx + 1) % Math.max(1, pl.length);
    bgmStepIdx = 0;
    startGameBgm(helpers, "kids");
    return currentBgmName();
  }

  function toggleGameBgm(helpers) {
    gameBgmEnabled = !gameBgmEnabled;
    if (gameBgmEnabled) startGameBgm(helpers, bgmMode);
    else stopGameBgm();
    return gameBgmEnabled;
  }

  function isGameBgmOn() {
    return gameBgmEnabled;
  }

  function ensureBgmPlaying(helpers) {
    if (!gameBgmEnabled || !helpers.soundOn()) return;
    if (bgmCtx && bgmCtx.state === "suspended") bgmCtx.resume().catch(() => {});
    if (!bgmRunning) startGameBgm(helpers, bgmMode);
  }

  // Quản lý timer / vòng lặp khi chuyển màn
  let activeCleanup = null;
  let activeGuideHelpers = null;
  let activeGuideText = "";
  let lastSpokenKey = "";
  let guideSpeakTimer = 0;

  function speakGuideNow(helpers, text, stepKey) {
    const h = helpers || activeGuideHelpers;
    const msg = text || activeGuideText;
    if (!h || !msg) return;
    activeGuideHelpers = h;
    activeGuideText = msg;
    if (stepKey && stepKey === lastSpokenKey) return;
    const delayMs = stepKey ? 520 : 80;
    if (stepKey) lastSpokenKey = stepKey;
    clearTimeout(guideSpeakTimer);
    guideSpeakTimer = setTimeout(() => {
      if (h.soundOn && !h.soundOn()) return;
      if (h.speak) h.speak(msg);
      if (window.KIDPLUS_VOICE_COACH) {
        window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
          if (h.soundOn && !h.soundOn()) return;
          if (h.speak) h.speak(msg);
        });
      }
    }, delayMs);
  }

  function cleanup() {
    stopGameBgm();
    clearTimeout(guideSpeakTimer);
    if (window.KIDPLUS_VOICE_COACH) window.KIDPLUS_VOICE_COACH.clear();
    lastSpokenKey = "";
    activeGuideText = "";
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (err) {}
    }
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (err) {}
      activeCleanup = null;
    }
  }

  function speakItem(helpers, obj) {
    if (!obj) return;
    if (helpers.soundOn && !helpers.soundOn()) return;
    if (obj.sound && helpers.lang !== "en") {
      const a = helpers.playUrl(obj.sound, false);
      if (a) {
        a.onerror = () => helpers.speak(helpers.t(obj.vi, obj.en));
      } else {
        helpers.speak(helpers.t(obj.vi, obj.en));
      }
    } else {
      helpers.speak(helpers.t(obj.vi, obj.en));
    }
  }

  // =====================================================================
  // Render các thẻ game bổ sung cho trang Hub Bé 3–4 tuổi
  // =====================================================================
  function renderHubCards(helpers, compactWithColoringCard) {
    const { t, esc, assetUrl, activeId } = helpers;
    const totals = { kids34_stack_match: 6, kids34_triple_match: 8, kids34_sort_arrange: 6, kids34_pop_catch: 4, kids34_songs: 10, kids34_piano_rhythm: 10, kids34_cooking: 26 };
    const coloringCardHtml = compactWithColoringCard ? (() => {
      const mc = window.KIDPLUS_MAGIC_COLORING;
      const totalPics = mc ? mc.PACKS.reduce((s, p) => s + p.items.length, 0) : 32;
      return `<button class="mc-pack-card" style="--mc-card-bg:#FFF5FA;--mc-accent:#FF4081" data-act="magic-coloring-hub">
        <img class="mc-pack-art" src="${assetUrl("/app/ui/magic_pack_rainbow.svg")}" alt="">
        <div class="mc-pack-meta">
          <div class="mc-pack-top">
            <span class="mc-pack-tag">🖍️ ${esc(t("7 chủ đề · " + totalPics + " tranh", "7 Themes · " + totalPics + " Pictures"))}</span>
            <span class="mc-pack-count">12 màu ★</span>
          </div>
          <h3>${esc(t("Tô Màu Di Chuyển", "Move-to-Color Art"))}</h3>
          <p>${esc(t("Chọn bút màu và di chuyển để tô gọn trong viền, có gợi ý vùng tô (Động vật, Xe cộ, Trái cây, Đèn giao thông, Rau củ...).", "Pick colors & brush inside the lines with gentle region hints!"))}</p>
        </div>
      </button>`;
    })() : "";

    const CINEMA_3D_COVERS = {
      kids34_cooking: "/app/ui/kitchen/bistro_bg.jpg",
      kids34_zombie_defense: "/app/ui/scenes/bg_pvz_garden_v12.jpg",
      kids34_gold_miner: "/app/ui/scenes/bg_gold_mine_v12.jpg",
      kids34_fishing: "/app/ui/scenes/bg_ocean_fishing_v12.jpg",
      kids34_fruit_ninja: "/app/ui/scenes/bg_fruit_dojo_v12.jpg",
      kids34_big_fish: "/app/ui/scenes/bg_coral_deep_v12.jpg",
      kids34_mario_quest: "/app/ui/scenes/bg_mario_kingdom_v12.jpg",
      kids34_space_shooter: "/app/ui/scenes/bg_space_galaxy_v12.jpg",
      kids34_whack_mole: "/app/ui/scenes/bg_whack_meadow_v13.jpg",
      kids34_match3_swap: "/app/ui/scenes/bg_match3_palace_v15.jpg",
      kids34_fruit_merge: "/app/ui/scenes/bg_suika_orchard_v15.jpg",
      kids34_tetris: "/app/ui/scenes/bg_tetris_cyber_v15.jpg",
      kids34_snake: "/app/ui/scenes/bg_snake_forest_v15.jpg",
      kids34_onet_connect: "/app/ui/scenes/bg_snake_forest_v15.jpg",
      kids34_brick_breaker: "/app/ui/scenes/bg_breakout_arcade_v15.jpg",
      kids34_block_blast: "/app/ui/scenes/bg_breakout_arcade_v15.jpg",
      kids34_angry_birds: "/app/ui/scenes/bg_whack_meadow_v13.jpg"
    };

    const renderOneCard = (g) => {
      const done = doneLevelCount(activeId, g.id);
      const total = totals[g.id] || (g.id === "kids34_match3_swap" || g.id === "kids34_onet_connect" ? 8 : g.id === "kids34_brick_breaker" ? 6 : 3);
      const pct = Math.min(100, Math.round((done / total) * 100));
      const cover3d = CINEMA_3D_COVERS[g.id];
      const artHtml = cover3d
        ? `<div class="mc-pack-art is-cinema3d-art" style="background-image:url('${assetUrl(cover3d)}')">
            <span class="mc-cinema-badge">✨ 3D</span>
            <span class="mc-cinema-title">${g.cursor} ${esc(t(g.title.vi, g.title.en))}</span>
          </div>`
        : `<img class="mc-pack-art" src="${assetUrl(g.thumb)}" alt="">`;
      return `<button class="mc-pack-card${cover3d ? " is-cinema3d" : ""}" style="--mc-card-bg:${g.cardBg};--mc-accent:${g.accent}" data-act="lesson" data-id="${esc(g.id)}">
        ${artHtml}
        <div class="mc-pack-meta">
          <div class="mc-pack-top">
            <span class="mc-pack-tag">${g.cursor} ${esc(t(g.tag.vi, g.tag.en))}</span>
            <span class="mc-pack-count">${done}/${total} ★</span>
          </div>
          <h3>${esc(t(g.title.vi, g.title.en))}</h3>
          <p>${esc(t(g.desc.vi, g.desc.en))}</p>
          <div class="mc-pack-bar"><i style="width:${pct}%"></i></div>
        </div>
      </button>`;
    };

    const kidsOnlyGames = GAMES.filter((g) => !g.family && !g.ageOnly);
    const familyGames = GAMES.filter((g) => g.family || g.id === "kids34_pop_catch");
    const extraFamilyGames = GAMES.filter((g) => g.family);
    const cardsHtml = coloringCardHtml + kidsOnlyGames.map(renderOneCard).join("");
    const familyCardsHtml = extraFamilyGames.map(renderOneCard).join("");

    if (compactWithColoringCard === "family") {
      return `<div class="mc-hub-banner" style="background:linear-gradient(135deg,#ffffff 0%,#fdf2f8 45%,#eef2ff 100%)">
        <div class="mc-hub-banner-text">
          <span class="mc-hub-banner-badge" style="background:linear-gradient(135deg,#ec4899,#6366f1)">👨‍👩‍👧 ${esc(t("Kho Giải Trí Người Lớn & Gia Đình · 5 Bản Nhạc Nền Riêng!", "Family & Adult Arcade · 5 Custom BGM Tracks!"))}</span>
          <h2>${esc(t(`${familyGames.length} Siêu Phẩm Giải Trí Kinh Điển Cho Cả Nhà & Người Lớn`, `${familyGames.length} Timeless Entertainment Classics for Adults & Kids`))}</h2>
          <p>${esc(t("Bắn Bóng 10 cấp · Ghép 3 Kim Cương · Nối Hình Pikachu · Block Blast · 2048 · Cờ Ca-rô AI/2P · Dò Mìn · Rắn Săn Mồi · Phá Gạch · Chim Bay · Tetris · Ghép Dưa Hấu Suika · Đập Chuột Chũi · Lật Thẻ 3D!", "Bubble Shooter, Match-3, Onet Pikachu, Block Blast, 2048, Caro, Minesweeper, Snake, Brick Breaker, Flappy, Tetris, Suika Merge, Whack-a-Mole & 3D Memory Flip!"))}</p>
        </div>
      </div>
      <div class="mc-pack-grid">${familyGames.map(renderOneCard).join("")}</div>`;
    }

    if (compactWithColoringCard) {
      return `<div class="mc-hub-banner">
        <div class="mc-hub-banner-text">
          <span class="mc-hub-banner-badge">🌟 ${esc(t("Siêu Kho Học Mà Chơi Toàn Diện Cho Bé · 100% Tiếng Việt", "All-in-One Kids Learning & Play Wonderland"))}</span>
          <h2>${esc(t("Bộ Trò Chơi, Học Vui & Truyện Kể Hay Nhất Cho Bé", "Best Games, Learning & Stories for Kids"))}</h2>
          <p>${esc(t("Tô màu 250+ tranh (Chạm tô & Sticker), Xếp hình tranh ghép, Đếm số & Toán vui, 29 Chữ cái Việt, Bác sĩ nhí 3D, Thế giới âm thanh, Truyện cổ tích, Bảng vẽ Sticker, Hộp bé ngoan & Hẹn giờ mắt, Nuôi mèo, Bếp 26 món 5 sao, Piano 3D & 100 Bài hát!", "Magic Coloring (250+ pages), Jigsaw Puzzle, Counting & Math, 29 Vietnamese ABCs, 3D Little Doctor, Sound World, Fairy Tales, Sticker Draw, Habits & Eye-Rest Timer, Talking Cat, 26-Dish 5-Star Kitchen, 3D Piano & 100 Songs!"))}</p>
        </div>
      </div>
      <div class="mc-pack-grid">${cardsHtml}</div>
      ${familyCardsHtml ? `<div class="k34-section-title">
        <span>👨‍👩‍👧 ${esc(t("Kho Giải Trí Cả Nhà & Người Lớn", "Popular Classics · Adults & Family!"))}</span>
        <span class="k34-section-pill">${esc(t(extraFamilyGames.length + " game siêu cuốn", extraFamilyGames.length + " Family Hits"))}</span>
      </div>
      <div class="mc-pack-grid">${familyCardsHtml}</div>` : ""}`;
    }

    return `<div class="k34-section-title">
        <span>🎮 ${esc(t("Trò Chơi Quan Sát, Xếp Hình, Phản Xạ, Đàn Piano & Bài Hát", "Games, Rainbow Piano & Popular Songs"))}</span>
        <span class="k34-section-pill">${esc(t("Hoạt động hot", "Popular Activities"))}</span>
      </div>
      <div class="mc-pack-grid">${GAMES.map(renderOneCard).join("")}</div>`;
  }

  // =====================================================================
  // GAME 1: TÌM BỘ 3 HÌNH GIỐNG NHAU (TRIPLE MATCH — 8 CẤP ĐỘ · 400+ HÌNH)
  // =====================================================================
  const TM_THEMES = [
    { key: "mixed",      label: { vi: "🌈 Hỗn hợp (800+ hình)", en: "🌈 Mixed (800+)" } },
    { key: "animals",    label: { vi: "🐾 Con vật (100+ hình)", en: "🐾 Animals (100+)" } },
    { key: "produce",    label: { vi: "🍎 Trái cây & Rau củ (70+)", en: "🍎 Fruits & Veggies" } },
    { key: "traffic",    label: { vi: "🚦 Xe cộ & Đường xá (140+)", en: "🚦 Vehicles & Roads" } },
    { key: "ocean_toys", label: { vi: "🦕 Biển, Đồ chơi & Đồ ăn (250+)", en: "🦕 Ocean & Toys" } }
  ];

  const TM_LEVELS = [
    { level: 1, name: { vi: "Cấp 1 · Làm quen (9 thẻ)", en: "Level 1 · Easy" },            types: 3, layers: 1, theme: "mixed" },
    { level: 2, name: { vi: "Cấp 2 · Hoa quả & Củ quả", en: "Level 2 · Produce" },          types: 4, layers: 1, theme: "produce" },
    { level: 3, name: { vi: "Cấp 3 · Xe cộ & Đường xá", en: "Level 3 · Traffic" },          types: 5, layers: 1, theme: "traffic" },
    { level: 4, name: { vi: "Cấp 4 · Con vật 2 lớp", en: "Level 4 · Animals 2L" },          types: 6, layers: 2, theme: "animals" },
    { level: 5, name: { vi: "Cấp 5 · Biển & Khủng long", en: "Level 5 · Ocean & Dino" },    types: 7, layers: 2, theme: "ocean_toys" },
    { level: 6, name: { vi: "Cấp 6 · Hỗn hợp 2 lớp", en: "Level 6 · Mixed 2L" },            types: 8, layers: 2, theme: "mixed" },
    { level: 7, name: { vi: "Cấp 7 · Siêu tinh mắt", en: "Level 7 · Sharp Eyes" },          types: 9, layers: 3, theme: "mixed" },
    { level: 8, name: { vi: "Cấp 8 · Cao thủ 4 tuổi", en: "Level 8 · Master" },             types: 10, layers: 3, theme: "mixed" }
  ];

  let tmState = null;

  function poolForTheme(themeKey) {
    const rb = getRichBank();
    if (themeKey === "animals") return rb.animals;
    if (themeKey === "produce") return rb.fruits.concat(rb.vegetables);
    if (themeKey === "traffic") return rb.vehicles.concat(rb.roads);
    if (themeKey === "ocean_toys") return rb.ocean.concat(rb.toys);
    // Chế độ Hỗn hợp: lấy cân bằng nhiều nhóm (con vật, trái cây, rau củ, xe cộ, đường xá, đại dương, đồ chơi)
    return shuffle([
      ...shuffle(rb.animals).slice(0, 5),
      ...shuffle(rb.fruits).slice(0, 4),
      ...shuffle(rb.vegetables).slice(0, 4),
      ...shuffle(rb.vehicles).slice(0, 5),
      ...shuffle(rb.roads).slice(0, 4),
      ...shuffle(rb.ocean).slice(0, 4),
      ...shuffle(rb.toys).slice(0, 4)
    ]);
  }

  function buildTripleLevel(lvlIdx, overrideTheme) {
    const cfg = TM_LEVELS[Math.max(0, Math.min(lvlIdx, TM_LEVELS.length - 1))];
    const activeTheme = overrideTheme || cfg.theme || "mixed";
    const pool = poolForTheme(activeTheme);
    const chosen = shuffle(pool).slice(0, cfg.types);
    const rawTiles = [];
    chosen.forEach((it) => {
      for (let k = 0; k < 3; k++) rawTiles.push(it);
    });
    const deck = shuffle(rawTiles);

    // Xếp tọa độ thoáng rộng, hình to rõ trên bàn 840x390 (Responsive bằng % không bao giờ tràn!)
    const tiles = [];
    const total = deck.length;
    if (cfg.layers === 1) {
      const cols = total <= 9 ? 3 : (total <= 12 ? 4 : 5);
      const rows = Math.ceil(total / cols);
      const cellW = Math.min(138, 720 / cols);
      const cellH = Math.min(132, 345 / rows);
      const startX = (840 - (cols - 1) * cellW - 110) / 2;
      const startY = (390 - (rows - 1) * cellH - 118) / 2;
      deck.forEach((it, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        tiles.push({
          uid: "t" + idx + "_" + Math.random().toString(36).slice(2, 6),
          item: it,
          x: Math.round(startX + c * cellW),
          y: Math.round(startY + r * cellH),
          layer: 0,
          removed: false
        });
      });
    } else {
      // Xếp 2 hoặc 3 tầng tháp rộng thoáng, to rõ dễ nhìn cho bé 3–4 tuổi
      const layerSpecs = cfg.layers === 2
        ? [{ cols: 5, rows: 3, offX: 0, offY: 0 }, { cols: 4, rows: 2, offX: 60, offY: 54 }]
        : [{ cols: 5, rows: 3, offX: 0, offY: 0 }, { cols: 4, rows: 2, offX: 60, offY: 50 }, { cols: 3, rows: 2, offX: 120, offY: 26 }];

      const slots = [];
      layerSpecs.forEach((sp, layerIdx) => {
        const stepX = 136;
        const stepY = 122;
        const baseX = (840 - (sp.cols - 1) * stepX - 110) / 2;
        const baseY = (390 - (sp.rows - 1) * stepY - 118) / 2;
        for (let r = 0; r < sp.rows; r++) {
          for (let c = 0; c < sp.cols; c++) {
            slots.push({
              x: Math.round(baseX + c * stepX),
              y: Math.round(baseY + r * stepY),
              layer: layerIdx
            });
          }
        }
      });

      const pickedSlots = slots.slice(0, total);
      deck.forEach((it, idx) => {
        const sl = pickedSlots[idx] || { x: 80 + (idx % 6) * 124, y: 30 + Math.floor(idx / 6) * 118, layer: 0 };
        tiles.push({
          uid: "t" + idx + "_" + Math.random().toString(36).slice(2, 6),
          item: it,
          x: sl.x,
          y: sl.y,
          layer: sl.layer,
          removed: false
        });
      });
    }

    return {
      lvlIdx,
      cfg,
      activeTheme,
      tiles,
      tray: [], // [{ uid, item, tileRef }]
      history: [],
      matchingIds: new Set(),
      hintUid: "",
      status: "play", // play | win | full
      locked: false,
      clearedTriples: 0,
      totalTriples: cfg.types
    };
  }

  function isTileBlocked(tile, allTiles) {
    if (tile.removed) return true;
    for (const other of allTiles) {
      if (other.removed || other.layer <= tile.layer) continue;
      const overlapX = Math.abs(other.x - tile.x) < 82;
      const overlapY = Math.abs(other.y - tile.y) < 88;
      if (overlapX && overlapY) return true;
    }
    return false;
  }

  function mountTripleMatch(container, helpers, initialLvlIdx) {
    cleanup();
    tmState = buildTripleLevel(initialLvlIdx || 0);

    function draw() {
      const s = tmState;
      const { t, esc, assetUrl, activeId } = helpers;

      const lvlBtns = TM_LEVELS.map((lv, i) => {
        const done = isLevelDone(activeId, "kids34_triple_match", lv.level);
        const cls = ["tm-lvl-btn", i === s.lvlIdx ? "is-active" : "", done ? "is-done" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-tm-lvl="${i}" title="${esc(t(lv.name.vi, lv.name.en))}">${lv.level}</button>`;
      }).join("");

      const traySlots = Array.from({ length: 7 }, (_, i) => {
        const entry = s.tray[i];
        if (!entry) return `<div class="tm-slot"></div>`;
        const isMatch = s.matchingIds.has(entry.uid);
        return `<div class="tm-slot is-filled${isMatch ? " is-matching" : ""}">
          <img src="${assetUrl(entry.item.img)}" alt="${esc(t(entry.item.vi, entry.item.en))}">
        </div>`;
      }).join("");

      const boardTiles = s.tiles.filter((tl) => !tl.removed).map((tl) => {
        const blocked = isTileBlocked(tl, s.tiles);
        const isHint = !blocked && s.hintUid === tl.uid;
        const leftPct = (tl.x / 840) * 100;
        const topPct = (tl.y / 390) * 100;
        const cls = ["tm-tile", blocked ? "is-blocked" : "", isHint ? "is-hint" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-tm-uid="${esc(tl.uid)}" style="left:${leftPct.toFixed(2)}%;top:${topPct.toFixed(2)}%;z-index:${10 + tl.layer * 10}" ${blocked ? "disabled" : ""} title="${esc(t(tl.item.vi, tl.item.en))}">
          <img src="${assetUrl(tl.item.img)}" alt="">
          <span class="tm-tile-lbl">${esc(t(tl.item.vi, tl.item.en))}</span>
        </button>`;
      }).join("");

      let overlay = "";
      if (s.status === "win") {
        const hasNext = s.lvlIdx < TM_LEVELS.length - 1;
        overlay = `<div class="k34-overlay">
          <div class="k34-overlay-stars">★★★</div>
          <h2>🎉 ${esc(t("Tuyệt vời! Bé đã xếp xong " + s.cfg.name.vi + "!", "Awesome! Level Complete!"))}</h2>
          <p>${esc(t("Bé quan sát và ghi nhớ giỏi lắm!", "Great observation and memory!"))}</p>
          <div class="k34-top-group">
            <button class="k34-btn" data-tm-act="restart">🔄 ${esc(t("Chơi lại", "Play again"))}</button>
            ${hasNext ? `<button class="k34-btn is-primary" data-tm-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
          </div>
        </div>`;
      } else if (s.status === "full") {
        overlay = `<div class="k34-overlay">
          <div style="font-size:44px">🧺</div>
          <h2>${esc(t("Khay trên đầy rồi!", "Top tray is full!"))}</h2>
          <p>${esc(t("Không sao đâu! Bé bấm Quay lại hoặc Chơi lại nhé!", "No worries! Tap Undo or Play again!"))}</p>
          <div class="k34-top-group">
            <button class="k34-btn is-primary" data-tm-act="undo">↩️ ${esc(t("Lấy lại 1 thẻ", "Undo 1 tile"))}</button>
            <button class="k34-btn" data-tm-act="restart">🔄 ${esc(t("Chơi lại", "Play again"))}</button>
          </div>
        </div>`;
      }

      const themeOpts = TM_THEMES.map((th) => `<option value="${th.key}"${s.activeTheme === th.key ? " selected" : ""}>${esc(t(th.label.vi, th.label.en))}</option>`).join("");

      const diffMode = s.lvlIdx <= 2 ? "easy" : (s.lvlIdx <= 5 ? "med" : "hard");
      const diffBtns = `<div class="k34-seg-group">
        <button class="k34-btn${diffMode === "easy" ? " is-primary" : ""}" data-tm-lvl="0">🌱 ${esc(t("Dễ", "Easy"))}</button>
        <button class="k34-btn${diffMode === "med" ? " is-primary" : ""}" data-tm-lvl="3">⭐ ${esc(t("Vừa", "Medium"))}</button>
        <button class="k34-btn${diffMode === "hard" ? " is-primary" : ""}" data-tm-lvl="6">🔥 ${esc(t("Khó", "Hard"))}</button>
      </div>`;

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            ${diffBtns}
            <select class="pr-select" id="tm-theme-select" aria-label="${esc(t("Chọn chủ đề hình", "Select theme"))}">${themeOpts}</select>
            <span class="k34-badge is-gold">⭐ ${s.clearedTriples}/${s.totalTriples} ${esc(t("bộ 3", "sets"))}</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-tm-act="guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn" data-tm-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            <button class="k34-btn" data-tm-act="undo">↩️ ${esc(t("Quay lại", "Undo"))}</button>
            <button class="k34-btn" data-tm-act="shuffle">🔀 ${esc(t("Xáo trộn", "Shuffle"))}</button>
            <button class="k34-btn aa-bgm-btn${isGameBgmOn() ? " is-on" : ""}" data-tm-act="bgm-toggle">${isGameBgmOn() ? "🔊" : "🔇"}</button>
            <button class="k34-btn aa-bgm-track" data-tm-act="bgm-next">🎵 ${esc(currentBgmName())}</button>
            <button class="k34-btn" data-tm-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>

        <div class="tm-tray-wrap" id="tm-tray-wrap">
          ${s.cheerText ? `<div class="tm-cheer-toast">${esc(s.cheerText)}</div>` : ""}
          <div class="tm-tray-head">
            <span>⬆️ ${esc(t("Khay xếp hình: Chọn 3 hình giống nhau đưa lên đây nhé!", "Top Tray: Match 3 identical pictures here!"))}</span>
            <span>${s.tray.length}/7</span>
          </div>
          <div class="tm-tray">${traySlots}</div>
        </div>

        <div class="tm-board-shell">
          <div class="tm-board">${boardTiles}</div>
          ${overlay}
        </div>
      </div>`;

      // Cập nhật thanh tiến trình trên HUD chính của KIDPlus
      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((s.clearedTriples / Math.max(1, s.totalTriples)) * 100)) + "%";
      const tSel = container.querySelector("#tm-theme-select");
      if (tSel) tSel.onchange = () => { tmState = buildTripleLevel(tmState.lvlIdx, tSel.value); draw(); };
    }

    function onPickTile(uid) {
      const s = tmState;
      if (!s || s.locked || s.status !== "play") return;
      if (s.tray.length >= 7) return;
      const tile = s.tiles.find((tl) => tl.uid === uid && !tl.removed);
      if (!tile || isTileBlocked(tile, s.tiles)) return;

      tile.removed = true;
      s.hintUid = "";
      const entry = { uid: tile.uid, item: tile.item, tileRef: tile };

      // Tự động chèn cạnh các hình giống nhau đang có trên khay trên!
      let insertIdx = s.tray.length;
      for (let i = s.tray.length - 1; i >= 0; i--) {
        if (s.tray[i].item.id === entry.item.id) {
          insertIdx = i + 1;
          break;
        }
      }
      s.tray.splice(insertIdx, 0, entry);
      s.history.push(entry);
      if (helpers.soundOn()) playRichInstrumentNote(["c2", "d2", "e2", "g2"][s.tray.length % 4], "xylo", 0.25);
      helpers.playUrl(SFX("tap"), true);
      speakItem(helpers, entry.item);

      // Kiểm tra xem có 3 hình giống nhau liên tiếp không
      const sameEntries = s.tray.filter((e) => e.item.id === entry.item.id);
      if (sameEntries.length >= 3) {
        const toClear = sameEntries.slice(0, 3);
        const cheers = [
          helpers.t("✨ Tuyệt vời! +1 bộ 3!", "✨ Awesome Triple!"),
          helpers.t("🌟 Bé giỏi quá!", "🌟 Super Match!"),
          helpers.t("🎉 Xuất sắc luôn!", "🎉 Fantastic!")
        ];
        s.cheerText = cheers[s.clearedTriples % cheers.length];
        s.locked = true;
        s.matchingIds = new Set(toClear.map((e) => e.uid));
        draw();
        helpers.playUrl(SFX("star2"), true);
        setTimeout(() => {
          if (tmState !== s) return;
          s.tray = s.tray.filter((e) => !s.matchingIds.has(e.uid));
          s.history = s.history.filter((e) => !s.matchingIds.has(e.uid));
          s.matchingIds.clear();
          s.cheerText = "";
          s.clearedTriples += 1;
          s.locked = false;

          const remaining = s.tiles.some((tl) => !tl.removed);
          if (!remaining && s.tray.length === 0) {
            s.status = "win";
            markLevelDone(helpers.activeId, "kids34_triple_match", s.cfg.level);
            const cnt = doneLevelCount(helpers.activeId, "kids34_triple_match");
            helpers.onPackProgress("kids34_triple_match", cnt, TM_LEVELS.length);
            helpers.playUrl(SFX("hooray"), true);
          }
          draw();
        }, 420);
        return;
      }

      if (s.tray.length >= 7) {
        s.status = "full";
        helpers.playUrl(SFX("answer_wrong"), true);
      } else if (s.tray.length >= 4 && !s.hintUid) {
        // Nếu bé xếp 4+ hình lên khay mà mãi chưa ghép được bộ 3 -> tự động gợi ý sáng hình trùng ngay!
        setTimeout(() => { if (tmState === s && s.status === "play" && !s.locked) onHint(); }, 450);
      }
      draw();
    }

    function onHint() {
      const s = tmState;
      if (!s || s.locked || s.status !== "play") return;
      const openTiles = s.tiles.filter((tl) => !tl.removed && !isTileBlocked(tl, s.tiles));
      if (!openTiles.length) return;
      // Ưu tiên hình trùng với hình đang có trên khay trên!
      let target = null;
      if (s.tray.length) {
        const counts = new Map();
        s.tray.forEach((e) => counts.set(e.item.id, (counts.get(e.item.id) || 0) + 1));
        const sortedIds = [...counts.entries()].sort((a, b) => b[1] - a[1]).map((x) => x[0]);
        for (const id of sortedIds) {
          target = openTiles.find((tl) => tl.item.id === id);
          if (target) break;
        }
      }
      if (!target) target = openTiles[0];
      s.hintUid = target.uid;
      helpers.playUrl(SFX("hint"), true);
      speakGuideNow(helpers, helpers.t(`Bé chạm vào hình ${target.item.vi} đang phát sáng nhé!`, `Tap the glowing ${target.item.en}!`), "");
      draw();
    }

    function onUndo() {
      const s = tmState;
      if (!s || s.locked || !s.history.length) return;
      const last = s.history.pop();
      const idx = s.tray.findIndex((e) => e.uid === last.uid);
      if (idx >= 0) s.tray.splice(idx, 1);
      last.tileRef.removed = false;
      s.status = "play";
      s.hintUid = "";
      helpers.playUrl(SFX("slide"), true);
      draw();
    }

    function onShuffle() {
      const s = tmState;
      if (!s || s.locked || s.status !== "play") return;
      const active = s.tiles.filter((tl) => !tl.removed);
      const items = shuffle(active.map((tl) => tl.item));
      active.forEach((tl, i) => { tl.item = items[i]; });
      s.hintUid = "";
      helpers.playUrl(SFX("cards"), true);
      draw();
    }

    container.onclick = (ev) => {
      const tileBtn = ev.target.closest("[data-tm-uid]");
      if (tileBtn) { onPickTile(tileBtn.dataset.tmUid); return; }
      const lvlBtn = ev.target.closest("[data-tm-lvl]");
      if (lvlBtn) { tmState = buildTripleLevel(Number(lvlBtn.dataset.tmLvl)); draw(); return; }
      const actBtn = ev.target.closest("[data-tm-act]");
      if (!actBtn) return;
      const act = actBtn.dataset.tmAct;
      if (act === "hint") onHint();
      else if (act === "guide") speakGuideNow(helpers, helpers.t("Bé hãy chạm chọn 3 hình giống nhau đưa lên khay trên nhé!", "Tap 3 matching pictures into the top tray!"), "");
      else if (act === "undo") onUndo();
      else if (act === "shuffle") onShuffle();
      else if (act === "bgm-toggle") { toggleGameBgm(helpers); draw(); }
      else if (act === "bgm-next") { nextGameBgm(helpers); draw(); }
      else if (act === "restart") { tmState = buildTripleLevel(tmState.lvlIdx, tmState.activeTheme); draw(); }
      else if (act === "next-lvl") { tmState = buildTripleLevel(Math.min(TM_LEVELS.length - 1, tmState.lvlIdx + 1)); draw(); }
    };

    // Tự động gợi ý sau 6 giây nếu bé phân vân — TỐI ĐA 2 LẦN khi đứng yên (lần 3 thì thôi!)
    let tmLastAct = performance.now();
    let tmIdleHints = 0;
    const tmTouch = () => { tmLastAct = performance.now(); tmIdleHints = 0; };
    container.addEventListener("pointerdown", tmTouch);
    const tmAutoHintIv = setInterval(() => {
      if (!tmState || tmState.locked || tmState.status !== "play" || tmState.hintUid || tmIdleHints >= 2) return;
      if (performance.now() - tmLastAct >= 6000) {
        tmLastAct = performance.now();
        tmIdleHints += 1;
        onHint();
      }
    }, 1500);

    activeCleanup = () => { clearInterval(tmAutoHintIv); container.removeEventListener("pointerdown", tmTouch); stopGameBgm(); container.onclick = null; tmState = null; };
    startGameBgm(helpers, "chill");
    draw();
    speakGuideNow(helpers, helpers.t("Bé hãy chạm chọn 3 hình giống nhau đưa lên khay trên nhé!", "Tap 3 matching pictures into the top tray!"), "tm_start");
  }

  // =====================================================================
  // GAME 2: CHỌN & XẾP HÌNH THEO NHÓM (SORT & ARRANGE — 6 CẤP ĐỘ ĐA CHỦ ĐỀ)
  // =====================================================================
  const SORT_LEVELS = [
    {
      level: 1,
      name: { vi: "Cấp 1 · Con vật & Trái cây", en: "Level 1 · Animals & Fruits" },
      baskets: [
        { key: "animals", icon: "🐾", vi: "Con vật",  en: "Animals", bg: "#DCFCE7", accent: "#22C55E", ink: "#14532D", bankKey: "animals", count: 3 },
        { key: "fruits",  icon: "🍎", vi: "Trái cây", en: "Fruits",  bg: "#FFEDD5", accent: "#F97316", ink: "#9A3412", bankKey: "fruits",  count: 3 }
      ]
    },
    {
      level: 2,
      name: { vi: "Cấp 2 · Rau củ quả & Xe cộ", en: "Level 2 · Veggies & Vehicles" },
      baskets: [
        { key: "vegetables", icon: "🥕", vi: "Rau củ quả", en: "Veggies",  bg: "#FEF9C3", accent: "#EAB308", ink: "#713F12", bankKey: "vegetables", count: 3 },
        { key: "vehicles",   icon: "🚗", vi: "Xe cộ",      en: "Vehicles", bg: "#E0F2FE", accent: "#0EA5E9", ink: "#0C4A6E", bankKey: "vehicles",   count: 3 }
      ]
    },
    {
      level: 3,
      name: { vi: "Cấp 3 · Giao thông & Đường xá", en: "Level 3 · Vehicles & Places" },
      baskets: [
        { key: "vehicles", icon: "🚒", vi: "Xe cộ & Máy",        en: "Vehicles", bg: "#E0F2FE", accent: "#3B82F6", ink: "#1E3A8A", bankKey: "vehicles", count: 3 },
        { key: "roads",    icon: "🚦", vi: "Đường xá & Công viên",en: "Places",   bg: "#CCFBF1", accent: "#14B8A6", ink: "#115E59", bankKey: "roads",    count: 3 }
      ]
    },
    {
      level: 4,
      name: { vi: "Cấp 4 · Con vật · Quả · Rau củ", en: "Level 4 · Animals, Fruits & Veggies" },
      baskets: [
        { key: "animals",    icon: "🐾", vi: "Con vật",  en: "Animals", bg: "#DCFCE7", accent: "#22C55E", ink: "#14532D", bankKey: "animals",    count: 3 },
        { key: "fruits",     icon: "🍓", vi: "Trái cây", en: "Fruits",  bg: "#FFEDD5", accent: "#F97316", ink: "#9A3412", bankKey: "fruits",     count: 3 },
        { key: "vegetables", icon: "🥦", vi: "Rau củ",   en: "Veggies", bg: "#FEF9C3", accent: "#EAB308", ink: "#713F12", bankKey: "vegetables", count: 3 }
      ]
    },
    {
      level: 5,
      name: { vi: "Cấp 5 · Xe cộ · Đại dương · Đồ chơi", en: "Level 5 · Vehicles, Ocean & Toys" },
      baskets: [
        { key: "vehicles", icon: "🚗", vi: "Xe cộ",     en: "Vehicles", bg: "#E0F2FE", accent: "#0EA5E9", ink: "#0C4A6E", bankKey: "vehicles", count: 3 },
        { key: "ocean",    icon: "🐬", vi: "Đại dương", en: "Ocean",    bg: "#CFFAFE", accent: "#06B6D4", ink: "#164E63", bankKey: "ocean",    count: 3 },
        { key: "toys",     icon: "🧸", vi: "Đồ chơi",   en: "Toys",     bg: "#FCE7F3", accent: "#EC4899", ink: "#831843", bankKey: "toys",     count: 3 }
      ]
    },
    {
      level: 6,
      name: { vi: "Cấp 6 · Hỗn hợp 3 nhóm", en: "Level 6 · Mixed Trio" },
      baskets: [
        { key: "animals",    icon: "🦁", vi: "Con vật",  en: "Animals",  bg: "#DCFCE7", accent: "#22C55E", ink: "#14532D", bankKey: "animals",    count: 3 },
        { key: "vegetables", icon: "🥕", vi: "Củ quả",   en: "Veggies",  bg: "#FFEDD5", accent: "#F97316", ink: "#9A3412", bankKey: "vegetables", count: 3 },
        { key: "vehicles",   icon: "🚧", vi: "Xe & Máy", en: "Vehicles", bg: "#E0F2FE", accent: "#3B82F6", ink: "#1E3A8A", bankKey: "vehicles",   count: 3 }
      ]
    }
  ];

  function mountSortArrange(container, helpers, initialLvlIdx) {
    cleanup();
    let sa = buildSortLevel(initialLvlIdx || 0);

    function buildSortLevel(lvlIdx) {
      const cfg = SORT_LEVELS[Math.max(0, Math.min(lvlIdx, SORT_LEVELS.length - 1))];
      const rb = getRichBank();
      const cards = [];
      const placed = {};
      cfg.baskets.forEach((b) => {
        placed[b.key] = [];
        const srcPool = rb[b.bankKey] || BANK.animals;
        shuffle(srcPool).slice(0, b.count).forEach((it, idx) => {
          cards.push({ uid: `${b.key}_${idx}_${it.id}`, group: b.key, item: it });
        });
      });
      return {
        lvlIdx,
        cfg,
        pool: shuffle(cards),
        placed,
        selectedUid: "",
        total: cards.length,
        doneCount: 0,
        shakeKey: "",
        hintBasketKey: "",
        wrongStreak: 0,
        won: false
      };
    }

    function tryPlace(uid, basketKey) {
      const idx = sa.pool.findIndex((c) => c.uid === uid);
      if (idx < 0) return;
      const card = sa.pool[idx];
      if (card.group === basketKey) {
        sa.pool.splice(idx, 1);
        sa.placed[basketKey].push(card.item);
        sa.doneCount += 1;
        sa.selectedUid = "";
        sa.hintBasketKey = "";
        sa.wrongStreak = 0;
        helpers.playUrl(SFX("star1"), true);
        speakItem(helpers, card.item);
        if (sa.pool.length === 0) {
          sa.won = true;
          markLevelDone(helpers.activeId, "kids34_sort_arrange", sa.cfg.level);
          helpers.onPackProgress("kids34_sort_arrange", doneLevelCount(helpers.activeId, "kids34_sort_arrange"), SORT_LEVELS.length);
          setTimeout(() => helpers.playUrl(SFX("hooray"), true), 300);
        }
      } else {
        sa.shakeKey = basketKey;
        sa.wrongStreak = (sa.wrongStreak || 0) + 1;
        helpers.playUrl(SFX("answer_wrong"), true);
        if (sa.wrongStreak >= 2) {
          sa.hintBasketKey = card.group;
          sa.selectedUid = card.uid;
          sa.wrongStreak = 0;
          setTimeout(() => {
            helpers.playUrl(SFX("hint"), true);
            speakGuideNow(helpers, helpers.t("Gợi ý nè bé ơi! Bé bỏ vào chiếc giỏ đang phát sáng vàng nhé!", "Drop into the glowing basket!"), "");
          }, 320);
        }
        setTimeout(() => { sa.shakeKey = ""; draw(); }, 380);
      }
      draw();
    }

    function draw() {
      const { t, esc, assetUrl, activeId } = helpers;
      const lvlBtns = SORT_LEVELS.map((lv, i) => {
        const done = isLevelDone(activeId, "kids34_sort_arrange", lv.level);
        const cls = ["tm-lvl-btn", i === sa.lvlIdx ? "is-active" : "", done ? "is-done" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-sa-lvl="${i}">${lv.level}</button>`;
      }).join("");

      const poolHtml = sa.pool.map((c) => {
        const sel = sa.selectedUid === c.uid;
        return `<button class="sa-card${sel ? " is-selected" : ""}" draggable="true" data-sa-card="${esc(c.uid)}" title="${esc(t(c.item.vi, c.item.en))}">
          <img src="${assetUrl(c.item.img)}" alt="">
          <span>${esc(t(c.item.vi, c.item.en))}</span>
        </button>`;
      }).join("");

      const basketsHtml = sa.cfg.baskets.map((b) => {
        const placedHtml = (sa.placed[b.key] || []).map((it) => `<div class="sa-mini-placed"><img src="${assetUrl(it.img)}" alt=""></div>`).join("");
        const shake = sa.shakeKey === b.key ? " is-shake" : "";
        const hintCls = sa.hintBasketKey === b.key ? " is-hint" : "";
        return `<div class="sa-basket${shake}${hintCls}" style="--b-bg:${b.bg};--b-accent:${b.accent};--b-ink:${b.ink}" data-sa-basket="${esc(b.key)}">
          <div class="sa-basket-title">${b.icon} ${esc(t(b.vi, b.en))} (${(sa.placed[b.key] || []).length}/${b.count})</div>
          <div class="sa-basket-items">${placedHtml}</div>
        </div>`;
      }).join("");

      const hasNext = sa.lvlIdx < SORT_LEVELS.length - 1;
      const overlay = sa.won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🎉 ${esc(t("Bé xếp gọn gàng quá!", "Super neat sorting!"))}</h2>
        <p>${esc(t("Tất cả các bạn đã về đúng nhà rồi!", "Everything is in the right basket!"))}</p>
        <div class="k34-top-group">
          <button class="k34-btn" data-sa-act="restart">🔄 ${esc(t("Chơi lại", "Play again"))}</button>
          ${hasNext ? `<button class="k34-btn is-primary" data-sa-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
        </div>
      </div>` : "";

      const promptText = sa.selectedUid
        ? t("Bấm vào đúng rổ bên dưới để xếp hình vào nhé!", "Tap the matching basket below!")
        : t("Chạm chọn hoặc kéo từng hình xếp vào đúng rổ bên dưới!", "Tap or drag each picture into the matching basket!");

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            <span class="k34-badge">🧺 ${esc(t(sa.cfg.name.vi, sa.cfg.name.en))}</span>
            <span class="k34-badge is-gold">⭐ ${sa.doneCount}/${sa.total}</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-sa-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>

        <div class="sa-stage">
          <p class="sa-prompt">${esc(promptText)}</p>
          <div class="sa-pool">${poolHtml}</div>
          <div class="sa-baskets" style="--sa-cols:${sa.cfg.baskets.length}">${basketsHtml}</div>
          ${overlay}
        </div>
      </div>`;

      // Gắn kéo thả mượt mà cho thẻ và rổ
      container.querySelectorAll("[data-sa-card]").forEach((el) => {
        el.ondragstart = (ev) => {
          sa.selectedUid = el.dataset.saCard;
          try { ev.dataTransfer.setData("text/plain", el.dataset.saCard); } catch (err) {}
        };
      });
      container.querySelectorAll("[data-sa-basket]").forEach((el) => {
        el.ondragover = (ev) => { ev.preventDefault(); el.classList.add("is-over"); };
        el.ondragleave = () => el.classList.remove("is-over");
        el.ondrop = (ev) => {
          ev.preventDefault();
          el.classList.remove("is-over");
          const uid = (ev.dataTransfer && ev.dataTransfer.getData("text/plain")) || sa.selectedUid;
          if (uid) tryPlace(uid, el.dataset.saBasket);
        };
      });

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((sa.doneCount / Math.max(1, sa.total)) * 100)) + "%";
    }

    container.onclick = (ev) => {
      const cardBtn = ev.target.closest("[data-sa-card]");
      if (cardBtn) {
        const uid = cardBtn.dataset.saCard;
        sa.selectedUid = sa.selectedUid === uid ? "" : uid;
        const found = sa.pool.find((c) => c.uid === uid);
        if (found) speakItem(helpers, found.item);
        draw();
        return;
      }
      const basketEl = ev.target.closest("[data-sa-basket]");
      if (basketEl && sa.selectedUid) {
        tryPlace(sa.selectedUid, basketEl.dataset.saBasket);
        return;
      }
      const lvlBtn = ev.target.closest("[data-sa-lvl]");
      if (lvlBtn) { sa = buildSortLevel(Number(lvlBtn.dataset.saLvl)); draw(); return; }
      const actBtn = ev.target.closest("[data-sa-act]");
      if (!actBtn) return;
      if (actBtn.dataset.saAct === "restart") { sa = buildSortLevel(sa.lvlIdx); draw(); }
      else if (actBtn.dataset.saAct === "next-lvl") { sa = buildSortLevel(Math.min(SORT_LEVELS.length - 1, sa.lvlIdx + 1)); draw(); }
    };

    activeCleanup = () => { container.onclick = null; };
    draw();
    const basketNames = sa.cfg.baskets.map((b) => helpers.t(b.vi, b.en)).join(", ");
    speakGuideNow(helpers, helpers.t(`Bé hãy chọn từng hình rồi xếp vào đúng rổ ${basketNames} bên dưới nhé!`, `Sort each picture into the right basket: ${basketNames}!`), "sa_start");
  }

  // =====================================================================
  // GAME 3: BẮN BÓNG NỔ & BOM · BÓNG BAY · MÁY BAY · Ú ÒA MÈO (4 CHẾ ĐỘ)
  // =====================================================================
  function mountPopCatch(container, helpers, initialMode) {
    cleanup();
    let mode = initialMode || "shooter"; // shooter | balloon | plane | cat
    let score = 0;
    let goal = 10;
    let alive = true;
    let timers = [];
    let rafId = 0;
    let entities = [];
    let won = false;

    function clearTimers() {
      timers.forEach((id) => { clearTimeout(id); clearInterval(id); });
      timers = [];
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      entities = [];
    }

    // ---------- CHẾ ĐỘ BẮN BÓNG SIÊU NÉT HD (10 CẤP ĐỘ · 5 CHỦ ĐỀ · BOM 💣 · TIA SÉT ⚡ · CẦU VỒNG 🌈) ----------
    let bsThemeId = "animals";
    let bsLevelIdx = 0;
    const bsImgCache = new Map();
    function getCachedSvgImg(relUrl) {
      const fullUrl = helpers.assetUrl(relUrl);
      if (bsImgCache.has(fullUrl)) return bsImgCache.get(fullUrl);
      const im = new Image();
      im.src = fullUrl;
      bsImgCache.set(fullUrl, im);
      return im;
    }

    const BS_PALETTE = [
      { color: "#EF4444", light: "#FFF1F2", ring: "#FDA4AF", glow: "#F43F5E" },
      { color: "#F59E0B", light: "#FEFCE8", ring: "#FDE047", glow: "#FBBF24" },
      { color: "#16A34A", light: "#F0FDF4", ring: "#86EFAC", glow: "#22C55E" },
      { color: "#0284C7", light: "#F0F9FF", ring: "#7DD3FC", glow: "#38BDF8" },
      { color: "#9333EA", light: "#FAF5FF", ring: "#D8B4FE", glow: "#A855F7" },
      { color: "#EC4899", light: "#FDF2F8", ring: "#F9A8D4", glow: "#F472B6" }
    ];

    const BS_LEVELS = [
      { level: 1,  vi: "Khởi động nhẹ",      en: "Warm Up",        types: 3, rows: 3, pattern: "full",     dropEvery: 7, clusterBias: 0.62, bombs: 3, bolts: 2, rainbows: 2, boardBombs: 1, boardBolts: 0 },
      { level: 2,  vi: "Vườn sắc màu",       en: "Color Garden",   types: 4, rows: 4, pattern: "full",     dropEvery: 6, clusterBias: 0.56, bombs: 3, bolts: 2, rainbows: 2, boardBombs: 1, boardBolts: 1 },
      { level: 3,  vi: "Cổng cầu vồng",      en: "Rainbow Arch",   types: 4, rows: 4, pattern: "arch",     dropEvery: 6, clusterBias: 0.54, bombs: 3, bolts: 2, rainbows: 3, boardBombs: 1, boardBolts: 1 },
      { level: 4,  vi: "Bức tường sao",      en: "Star Wall",      types: 4, rows: 5, pattern: "blocks",   dropEvery: 6, clusterBias: 0.52, bombs: 3, bolts: 2, rainbows: 2, boardBombs: 2, boardBolts: 0 },
      { level: 5,  vi: "Kim cương lấp lánh", en: "Sparkle Diamond",types: 5, rows: 5, pattern: "diamond",  dropEvery: 5, clusterBias: 0.50, bombs: 3, bolts: 2, rainbows: 2, boardBombs: 1, boardBolts: 1 },
      { level: 6,  vi: "Hai tháp song sinh", en: "Twin Towers",    types: 5, rows: 5, pattern: "pillars",  dropEvery: 5, clusterBias: 0.50, bombs: 3, bolts: 2, rainbows: 2, boardBombs: 2, boardBolts: 1 },
      { level: 7,  vi: "Sóng cầu vồng",      en: "Rainbow Waves",  types: 5, rows: 6, pattern: "waves",    dropEvery: 5, clusterBias: 0.46, bombs: 3, bolts: 3, rainbows: 2, boardBombs: 2, boardBolts: 1 },
      { level: 8,  vi: "Vũ trụ kỳ diệu",     en: "Magic Galaxy",   types: 5, rows: 6, pattern: "checker",  dropEvery: 5, clusterBias: 0.44, bombs: 3, bolts: 3, rainbows: 2, boardBombs: 2, boardBolts: 2 },
      { level: 9,  vi: "Siêu xạ thủ nhí",    en: "Super Shooter",  types: 6, rows: 6, pattern: "arch",     dropEvery: 4, clusterBias: 0.44, bombs: 4, bolts: 3, rainbows: 3, boardBombs: 2, boardBolts: 2 },
      { level: 10, vi: "Pháo đài Bom & Sét", en: "Grand Finale",   types: 6, rows: 7, pattern: "fortress", dropEvery: 4, clusterBias: 0.46, bombs: 4, bolts: 3, rainbows: 3, boardBombs: 3, boardBolts: 2 }
    ];

    const BS_THEMES = [
      {
        id: "animals", icon: "🐾", vi: "Vườn Thú", en: "Animals",
        skyTop: "#0EA5E9", skyMid: "#7DD3FC", skyBot: "#E0F2FE",
        hill1: "#4ADE80", hill2: "#16A34A", darkBg: false,
        emojis: ["🐱", "🐶", "🦆", "🦁", "🐼", "🐰"],
        getPool: (rb) => (rb.animals && rb.animals.length >= 6 ? rb.animals : BANK.animals)
      },
      {
        id: "flowers", icon: "🌸", vi: "Vườn Hoa", en: "Flowers",
        skyTop: "#F472B6", skyMid: "#FBCFE8", skyBot: "#FEF9C3",
        hill1: "#86EFAC", hill2: "#22C55E", darkBg: false,
        emojis: ["🌹", "🌻", "🌸", "🌷", "🌼", "🌺"],
        getPool: (rb) => (rb.flowers && rb.flowers.length >= 6 ? rb.flowers : FLOWERS_BANK)
      },
      {
        id: "fruits", icon: "🍎", vi: "Trái Cây & Rau", en: "Fruits & Veggies",
        skyTop: "#F97316", skyMid: "#FDE047", skyBot: "#FEF9C3",
        hill1: "#86EFAC", hill2: "#22C55E", darkBg: false,
        emojis: ["🍎", "🍌", "🍓", "🍉", "🥕", "🍇"],
        getPool: (rb) => {
          const all = [...(rb.fruits || []), ...(rb.vegetables || [])];
          return all.length >= 6 ? all : BANK.fruits;
        }
      },
      {
        id: "foods", icon: "🧁", vi: "Bánh & Món Ngon", en: "Yummy Foods",
        skyTop: "#FB7185", skyMid: "#FDE68A", skyBot: "#FFF7ED",
        hill1: "#FDBA74", hill2: "#FB923C", darkBg: false,
        emojis: ["🍕", "🎂", "🍩", "🍔", "🍦", "🍪"],
        getPool: (rb) => (rb.foods && rb.foods.length >= 6 ? rb.foods : BANK.fruits)
      },
      {
        id: "vehicles", icon: "🚗", vi: "Xe Cộ & Phố", en: "Vehicles",
        skyTop: "#0284C7", skyMid: "#60A5FA", skyBot: "#EFF6FF",
        hill1: "#94A3B8", hill2: "#64748B", darkBg: false,
        emojis: ["🚗", "🚌", "🚒", "✈️", "🚁", "⛵"],
        getPool: (rb) => (rb.vehicles && rb.vehicles.length >= 6 ? rb.vehicles : BANK.vehicles)
      },
      {
        id: "ocean", icon: "🐬", vi: "Đại Dương", en: "Ocean",
        skyTop: "#0C4A6E", skyMid: "#0284C7", skyBot: "#0F766E",
        hill1: "#14B8A6", hill2: "#0D9488", darkBg: true,
        emojis: ["🐬", "🦀", "🐙", "🐠", "🐳", "🐢"],
        getPool: (rb) => (rb.ocean && rb.ocean.length >= 6 ? rb.ocean : BANK.ocean)
      },
      {
        id: "dinos", icon: "🦖", vi: "Khủng Long", en: "Dinosaurs",
        skyTop: "#047857", skyMid: "#34D399", skyBot: "#FEF9C3",
        hill1: "#65A30D", hill2: "#3F6212", darkBg: false,
        emojis: ["🦖", "🦕", "🌋", "🥚", "🌿", "🐊"],
        getPool: (rb) => (rb.dinos && rb.dinos.length >= 6 ? rb.dinos : rb.ocean)
      },
      {
        id: "space", icon: "🚀", vi: "Vũ Trụ & Đồ Chơi", en: "Space & Toys",
        skyTop: "#090D24", skyMid: "#2E1065", skyBot: "#581C87",
        hill1: "#4C1D95", hill2: "#2E1065", darkBg: true,
        emojis: ["🚀", "🪐", "🧸", "🤖", "🎈", "⭐"],
        getPool: (rb) => {
          const uni = loadGdsFolder("Universe", "roads");
          const combined = mergeUnique(uni, [rb.toys, BANK.toys]);
          return combined.length >= 6 ? combined : BANK.toys;
        }
      },
      {
        id: "music", icon: "🎸", vi: "Nhạc Cụ & Thể Thao", en: "Music & Sports",
        skyTop: "#7C3AED", skyMid: "#C084FC", skyBot: "#FCE7F3",
        hill1: "#F472B6", hill2: "#DB2777", darkBg: true,
        emojis: ["🎸", "🎹", "⚽", "🏀", "🥁", "🎺"],
        getPool: (rb) => (rb.musicSports && rb.musicSports.length >= 6 ? rb.musicSports : BANK.toys)
      },
      {
        id: "festivals", icon: "🎄", vi: "Lễ Hội Tết & Noel", en: "Holidays",
        skyTop: "#DC2626", skyMid: "#FB923C", skyBot: "#FEF08A",
        hill1: "#16A34A", hill2: "#15803D", darkBg: false,
        emojis: ["🎄", "🧧", "🎁", "⛄", "🏮", "🎆"],
        getPool: (rb) => (rb.festivals && rb.festivals.length >= 6 ? rb.festivals : BANK.toys)
      }
    ];

    function startBubbleShooter(hostEl) {
      const BOMB_TYPE = 99;
      const RAINBOW_TYPE = 98;
      const BOLT_TYPE = 97;
      const COLS = 9;
      const MAX_ROWS = 9;
      const W = 720;
      const H = 520;
      const R = 33;
      const ROW_H = R * 1.74;
      const TOP_PAD = 42;
      const LEFT_PAD = (W - COLS * R * 2) / 2 + R;
      const SHOOTER_X = W / 2;
      const SHOOTER_Y = H - 48;

      let activeTheme = BS_THEMES.find((th) => th.id === bsThemeId) || BS_THEMES[0];
      let activeLvl = BS_LEVELS[Math.max(0, Math.min(bsLevelIdx, BS_LEVELS.length - 1))];
      let BS_TYPES = [];

      function buildThemeTypes() {
        const rb = getRichBank();
        const pool = shuffle(activeTheme.getPool(rb) || BANK.animals);
        const chosen = pool.slice(0, BS_PALETTE.length);
        BS_TYPES = BS_PALETTE.map((pal, idx) => {
          const it = chosen[idx] || BANK.animals[idx % BANK.animals.length];
          const imgObj = it && it.img ? getCachedSvgImg(it.img) : null;
          return {
            key: idx,
            color: pal.color,
            light: pal.light,
            ring: pal.ring,
            glow: pal.glow,
            icon: activeTheme.emojis[idx] || "⭐",
            item: it,
            imgObj
          };
        });
      }

      let grid = [];
      let rowOffsetParity = 0;
      let shotsSinceDrop = 0;
      let aimAngle = -Math.PI / 2;
      let curBall = 0;
      let nextBall = 1;
      let flying = null; // { x, y, vx, vy, type }
      let pops = [];
      let confetti = [];
      let shockwaves = [];
      let sunbursts = [];
      let lightningArcs = [];
      let fallingBubbles = [];
      let trailDots = [];
      let floatMsgs = [];
      let gridJiggle = new Map(); // "r,c" -> { ox, oy, vx, vy }
      let bsScore = 0;
      let bsCombo = 0;
      let bsState = "play"; // play | win | full
      let bombsLeft = 3;
      let boltsLeft = 2;
      let rainbowsLeft = 2;
      let shakeAmt = 0;
      let flashAlpha = 0;
      let flashColor = "#FEF08A";
      let cannonRecoil = 0;
      let muzzleFlash = 0;
      let mascotHop = 0;
      let mascotImg = null;

      function updateThemeMascot() {
        const rb = getRichBank();
        const pick = activeTheme.id === "flowers" ? BANK.animals[7]
          : activeTheme.id === "ocean" ? BANK.ocean[0]
          : activeTheme.id === "dinos" ? ((rb.dinos && rb.dinos[0]) || BANK.animals[5])
          : (activeTheme.id === "fruits" || activeTheme.id === "foods") ? BANK.animals[0]
          : activeTheme.id === "vehicles" ? BANK.animals[1]
          : (activeTheme.id === "space" || activeTheme.id === "music" || activeTheme.id === "festivals") ? BANK.toys[0]
          : BANK.animals[9];
        mascotImg = pick && pick.img ? getCachedSvgImg(pick.img) : null;
      }

      function impulseNeighbors(cx, cy, strength) {
        const maxDist = R * 3.4;
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === -1) continue;
            const p = cellPos(r, c);
            const dx = p.x - cx, dy = p.y - cy;
            const d = Math.hypot(dx, dy);
            if (d > 1 && d < maxDist) {
              const force = (1 - d / maxDist) * (strength || 7.5);
              const k = `${r},${c}`;
              const prev = gridJiggle.get(k) || { ox: 0, oy: 0, vx: 0, vy: 0 };
              prev.vx += (dx / d) * force;
              prev.vy += (dy / d) * force;
              gridJiggle.set(k, prev);
            }
          }
        }
      }

      const bgStars = Array.from({ length: 36 }, (_, i) => ({
        x: (i * 97 + 31) % W,
        y: (i * 53 + 19) % (H - 110),
        r: 1.5 + (i % 3) * 1.2,
        phase: i * 0.72
      }));

      const rowCols = (r) => ((r + rowOffsetParity) % 2 === 1 ? COLS - 1 : COLS);
      const cellPos = (r, c) => {
        const isOdd = (r + rowOffsetParity) % 2 === 1;
        return { x: LEFT_PAD + c * (R * 2) + (isOdd ? R : 0), y: TOP_PAD + r * ROW_H };
      };

      function activeTypeCount() {
        return Math.min(BS_TYPES.length, activeLvl.types || 4);
      }

      function pickExistingType() {
        const present = new Set();
        grid.forEach((row) => row.forEach((v) => { if (v >= 0 && v < BS_TYPES.length) present.add(v); }));
        const arr = present.size ? [...present] : Array.from({ length: activeTypeCount() }, (_, i) => i);
        return arr[Math.floor(Math.random() * arr.length)];
      }

      function addFloatMsg(x, y, text, color, size) {
        floatMsgs.push({ x: Math.max(95, Math.min(W - 95, x)), y, text, color: color || "#FEF08A", size: size || 24, life: 1 });
      }

      function triggerShake(amount, fColor) {
        shakeAmt = Math.max(shakeAmt, amount);
        if (fColor) { flashColor = fColor; flashAlpha = Math.max(flashAlpha, 0.38); }
      }

      function cellAllowedInPattern(r, c, cols, rows, pattern) {
        const mid = (cols - 1) / 2;
        if (pattern === "arch") {
          if (r >= rows - 2 && Math.abs(c - mid) < 1.3) return false;
          return true;
        }
        if (pattern === "diamond") {
          const span = Math.max(1.5, cols / 2 - Math.abs(r - (rows - 1) / 2) * 1.15);
          return Math.abs(c - mid) <= span;
        }
        if (pattern === "pillars") {
          if (r >= 2 && Math.abs(c - mid) < 1.25) return false;
          return true;
        }
        if (pattern === "waves") {
          if (r === rows - 1 && c % 2 === 1) return false;
          return true;
        }
        if (pattern === "fortress") {
          if (r === rows - 1 && (c === 0 || c === cols - 1)) return false;
          return true;
        }
        return true;
      }

      function initGrid(keepTypes) {
        activeLvl = BS_LEVELS[Math.max(0, Math.min(bsLevelIdx, BS_LEVELS.length - 1))];
        if (!keepTypes || !BS_TYPES.length) buildThemeTypes();
        const typeCnt = activeTypeCount();
        grid = [];
        rowOffsetParity = 0;
        shotsSinceDrop = 0;
        bsScore = 0;
        bsCombo = 0;
        bsState = "play";
        flying = null;
        pops = [];
        confetti = [];
        shockwaves = [];
        sunbursts = [];
        lightningArcs = [];
        fallingBubbles = [];
        trailDots = [];
        floatMsgs = [];
        gridJiggle.clear();
        mascotHop = 0;
        updateThemeMascot();
        shakeAmt = 0;
        flashAlpha = 0;
        bombsLeft = activeLvl.bombs;
        boltsLeft = activeLvl.bolts;
        rainbowsLeft = activeLvl.rainbows;

        const filledCells = [];
        for (let r = 0; r < MAX_ROWS; r++) {
          const cols = rowCols(r);
          const row = new Array(cols).fill(-1);
          if (r < activeLvl.rows) {
            for (let c = 0; c < cols; c++) {
              if (!cellAllowedInPattern(r, c, cols, activeLvl.rows, activeLvl.pattern)) continue;
              let val;
              if (activeLvl.pattern === "blocks") {
                val = (Math.floor(c / 2) + Math.floor(r / 2)) % typeCnt;
              } else if (activeLvl.pattern === "checker") {
                val = (c + r) % typeCnt;
              } else {
                const sameLeft = c > 0 && row[c - 1] >= 0 && Math.random() < activeLvl.clusterBias;
                const sameUp = !sameLeft && r > 0 && grid[r - 1][Math.min(c, grid[r - 1].length - 1)] >= 0 && Math.random() < activeLvl.clusterBias * 0.7;
                val = sameLeft ? row[c - 1] : (sameUp ? grid[r - 1][Math.min(c, grid[r - 1].length - 1)] : Math.floor(Math.random() * typeCnt));
              }
              row[c] = val;
              if (r >= Math.max(1, activeLvl.rows - 3)) filledCells.push([r, c]);
            }
          }
          grid.push(row);
        }

        // Đặt sẵn Bom 💣 & Tia Sét ⚡ ngay trên bàn ở vị trí đẹp để bé bắn kích nổ cực đã!
        const specialSpots = shuffle(filledCells);
        let placedBombs = 0;
        let placedBolts = 0;
        for (const [sr, sc] of specialSpots) {
          if (placedBombs < activeLvl.boardBombs) {
            grid[sr][sc] = BOMB_TYPE;
            placedBombs += 1;
          } else if (placedBolts < activeLvl.boardBolts) {
            grid[sr][sc] = BOLT_TYPE;
            placedBolts += 1;
          } else break;
        }

        curBall = pickExistingType();
        nextBall = pickExistingType();
        const ov = hostEl.querySelector(".k34-overlay");
        if (ov) ov.remove();
        syncBsHud();
      }

      function neighbors(r, c) {
        const isOdd = (r + rowOffsetParity) % 2 === 1;
        const dirs = isOdd
          ? [[-1, 0], [-1, 1], [0, -1], [0, 1], [1, 0], [1, 1]]
          : [[-1, -1], [-1, 0], [0, -1], [0, 1], [1, -1], [1, 0]];
        const out = [];
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < MAX_ROWS && nc >= 0 && nc < grid[nr].length) out.push([nr, nc]);
        }
        return out;
      }

      function spawnBubblePops(x, y, col, count, bigStars) {
        const n = count || 14;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 2.4 + Math.random() * (bigStars ? 8.5 : 6.2);
          pops.push({
            x, y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 1.6,
            r: (bigStars ? 6 : 4) + Math.random() * 6,
            color: i % 4 === 0 ? "#FEF08A" : (i % 4 === 1 ? "#FFFFFF" : col),
            life: 1,
            star: i % 2 === 0,
            rot: Math.random() * Math.PI
          });
        }
        // Thêm ruy-băng pháo giấy bay lấp lánh
        for (let i = 0; i < (bigStars ? 8 : 3); i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 2 + Math.random() * 5;
          const cPal = BS_PALETTE[Math.floor(Math.random() * BS_PALETTE.length)].color;
          confetti.push({
            x, y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 2.4,
            w: 7 + Math.random() * 5,
            h: 4 + Math.random() * 3,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.35,
            color: cPal,
            life: 1
          });
        }
      }

      function spawnLightningBolt(rowY) {
        const pts = [];
        const segs = 16;
        for (let i = 0; i <= segs; i++) {
          pts.push({
            x: (i / segs) * W,
            y: rowY + (i === 0 || i === segs ? 0 : (Math.random() - 0.5) * 34)
          });
        }
        lightningArcs.push({ pts, life: 1 });
      }

      function dropFloatingClusters() {
        const visited = new Set();
        const q = [];
        for (let c = 0; c < grid[0].length; c++) {
          if (grid[0][c] !== -1) { visited.add(`0,${c}`); q.push([0, c]); }
        }
        while (q.length) {
          const [r, c] = q.shift();
          for (const [nr, nc] of neighbors(r, c)) {
            const k = `${nr},${nc}`;
            if (!visited.has(k) && grid[nr][nc] !== -1) {
              visited.add(k);
              q.push([nr, nc]);
            }
          }
        }
        let dropped = 0;
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] !== -1 && !visited.has(`${r},${c}`)) {
              const p = cellPos(r, c);
              const bVal = grid[r][c];
              // Cho bóng rơi rớt thật theo trọng lực rồi nổ pháo hoa ở đáy!
              fallingBubbles.push({
                x: p.x,
                y: p.y,
                vx: (Math.random() - 0.5) * 4.2,
                vy: -2.2 - Math.random() * 2.5,
                type: bVal,
                rot: 0,
                vr: (Math.random() - 0.5) * 0.18
              });
              grid[r][c] = -1;
              dropped += 1;
            }
          }
        }
        return dropped;
      }

      function pushNewTopRow() {
        rowOffsetParity = 1 - rowOffsetParity;
        const newCols = rowCols(0);
        const typeCnt = activeTypeCount();
        const newRow = [];
        for (let c = 0; c < newCols; c++) {
          newRow.push(c > 0 && Math.random() < 0.44 ? newRow[c - 1] : Math.floor(Math.random() * typeCnt));
        }
        grid.pop();
        grid.unshift(newRow);
        for (let r = 0; r < MAX_ROWS; r++) {
          const want = rowCols(r);
          while (grid[r].length > want) grid[r].pop();
          while (grid[r].length < want) grid[r].push(-1);
        }
        triggerShake(4, null);
        helpers.playUrl(SFX("slide"), true);
      }

      function syncBsHud() {
        const scoreEl = container.querySelector("#pc-score-txt");
        if (scoreEl) scoreEl.textContent = `⭐ ${bsScore} ${helpers.t("điểm", "pts")}`;
        const bombBtn = container.querySelector("#bs-bomb-btn");
        if (bombBtn) {
          bombBtn.textContent = `💣 ${helpers.t("Bom", "Bomb")} (${bombsLeft})`;
          bombBtn.classList.toggle("is-armed", curBall === BOMB_TYPE);
        }
        const boltBtn = container.querySelector("#bs-bolt-btn");
        if (boltBtn) {
          boltBtn.textContent = `⚡ ${helpers.t("Tia Sét", "Zap")} (${boltsLeft})`;
          boltBtn.classList.toggle("is-armed", curBall === BOLT_TYPE);
        }
        const rbBtn = container.querySelector("#bs-rainbow-btn");
        if (rbBtn) {
          rbBtn.textContent = `🌈 ${helpers.t("Cầu Vồng", "Rainbow")} (${rainbowsLeft})`;
          rbBtn.classList.toggle("is-armed", curBall === RAINBOW_TYPE);
        }
        const lvlLabel = hostEl.querySelector("#bs-lvl-label");
        if (lvlLabel) {
          lvlLabel.textContent = `🏆 ${helpers.t("Cấp " + activeLvl.level + " · " + activeLvl.vi + " (" + activeLvl.types + " hình)", "Lv." + activeLvl.level + " · " + activeLvl.en)}`;
        }
        const bar = document.querySelector(".ks-progress i");
        if (bar) bar.style.width = Math.min(100, Math.round((bsScore / 24) * 100)) + "%";
        hostEl.querySelectorAll("[data-bs-theme]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.bsTheme === activeTheme.id);
        });
        hostEl.querySelectorAll("[data-bs-lvl]").forEach((btn) => {
          const idx = Number(btn.dataset.bsLvl);
          const lv = BS_LEVELS[idx];
          btn.classList.toggle("is-active", idx === bsLevelIdx);
          btn.classList.toggle("is-done", lv && isLevelDone(helpers.activeId, "kids34_pop_catch", "bs_lvl_" + lv.level));
        });
      }

      function triggerBombAt(bombR, bombC) {
        const bp = cellPos(bombR, bombC);
        let cnt = 0;
        shockwaves.push({ x: bp.x, y: bp.y, r: 14, maxR: R * 4.3, life: 1, color: "#FEF08A", width: 9 });
        shockwaves.push({ x: bp.x, y: bp.y, r: 6, maxR: R * 3.1, life: 1, color: "#FB7185", width: 7 });
        sunbursts.push({ x: bp.x, y: bp.y, r: R * 3.6, rot: Math.random(), life: 1, color: "#FEF08A" });
        mascotHop = 1;
        triggerShake(11, "#FACC15");
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === -1) continue;
            const p = cellPos(r, c);
            if (Math.hypot(p.x - bp.x, p.y - bp.y) <= R * 3.35) {
              const wasBolt = grid[r][c] === BOLT_TYPE;
              grid[r][c] = -1;
              spawnBubblePops(p.x, p.y, "#F97316", 14, true);
              cnt += 1;
              if (wasBolt) cnt += triggerBoltRow(r);
            }
          }
        }
        helpers.playUrl(SFX("boom"), true);
        return cnt;
      }

      function triggerBoltRow(rowIdx) {
        let cnt = 0;
        const rowY = TOP_PAD + rowIdx * ROW_H;
        spawnLightningBolt(rowY);
        spawnLightningBolt(rowY);
        triggerShake(8, "#38BDF8");
        for (let c = 0; c < grid[rowIdx].length; c++) {
          if (grid[rowIdx][c] === -1) continue;
          const p = cellPos(rowIdx, c);
          const wasBomb = grid[rowIdx][c] === BOMB_TYPE;
          grid[rowIdx][c] = -1;
          spawnBubblePops(p.x, p.y, "#38BDF8", 12, true);
          shockwaves.push({ x: p.x, y: p.y, r: 8, maxR: R * 1.9, life: 0.85, color: "#67E8F9", width: 5 });
          cnt += 1;
          if (wasBomb) cnt += triggerBombAt(rowIdx, c);
        }
        helpers.playUrl(SFX("star2"), true);
        helpers.playUrl(SFX("boom"), true);
        return cnt;
      }

      function snapAndResolve(fx, fy, bType) {
        let bestR = 0, bestC = 0, bestD = Infinity;
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] !== -1) continue;
            const p = cellPos(r, c);
            const d = Math.hypot(fx - p.x, fy - p.y);
            if (d < bestD) { bestD = d; bestR = r; bestC = c; }
          }
        }
        grid[bestR][bestC] = bType;
        let cleared = 0;
        const center = cellPos(bestR, bestC);
        impulseNeighbors(center.x, center.y, 7.2);

        const hitBombNeighbor = neighbors(bestR, bestC).find(([nr, nc]) => grid[nr][nc] === BOMB_TYPE);
        const hitBoltNeighbor = neighbors(bestR, bestC).find(([nr, nc]) => grid[nr][nc] === BOLT_TYPE);

        if (bType === BOMB_TYPE || hitBombNeighbor) {
          const br = bType === BOMB_TYPE ? bestR : hitBombNeighbor[0];
          const bc = bType === BOMB_TYPE ? bestC : hitBombNeighbor[1];
          cleared = triggerBombAt(br, bc);
          addFloatMsg(center.x, center.y - 12, `💥 SIÊU NỔ BÙM! +${cleared}`, "#FEF08A", 28);
        } else if (bType === BOLT_TYPE || hitBoltNeighbor) {
          const zr = bType === BOLT_TYPE ? bestR : hitBoltNeighbor[0];
          cleared = triggerBoltRow(zr);
          addFloatMsg(W / 2, TOP_PAD + zr * ROW_H - 12, `⚡ TIA SÉT QUÉT SẠCH! +${cleared}`, "#67E8F9", 27);
        } else {
          let targetType = bType;
          if (bType === RAINBOW_TYPE) {
            // Chọn màu lân cận có cụm lớn nhất để Bóng Cầu Vồng nổ đã nhất!
            const adj = neighbors(bestR, bestC)
              .map(([nr, nc]) => grid[nr][nc])
              .filter((v) => v >= 0 && v < BS_TYPES.length);
            targetType = adj.length ? adj[0] : 0;
          }
          const cluster = [[bestR, bestC]];
          const seen = new Set([`${bestR},${bestC}`]);
          const q = [[bestR, bestC]];
          while (q.length) {
            const [r, c] = q.shift();
            for (const [nr, nc] of neighbors(r, c)) {
              const k = `${nr},${nc}`;
              const v = grid[nr][nc];
              if (!seen.has(k) && (v === targetType || v === RAINBOW_TYPE)) {
                seen.add(k);
                cluster.push([nr, nc]);
                q.push([nr, nc]);
              }
            }
          }
          if (cluster.length >= 3) {
            const tObj = BS_TYPES[targetType] || BS_TYPES[0];
            shockwaves.push({ x: center.x, y: center.y, r: 12, maxR: R * 2.6, life: 0.95, color: tObj.glow, width: 7 });
            if (cluster.length >= 5) triggerShake(6, tObj.ring);
            cluster.forEach(([r, c]) => {
              const p = cellPos(r, c);
              spawnBubblePops(p.x, p.y, tObj.color, 14, cluster.length >= 4);
              grid[r][c] = -1;
              cleared += 1;
            });
            const label = tObj.item ? helpers.t(tObj.item.vi, tObj.item.en) : "";
            const comboTag = bsCombo >= 1 ? ` 🔥x${bsCombo + 1}` : "";
            addFloatMsg(center.x, center.y - 12, `⭐ +${cleared}${label ? " " + label : ""}${comboTag}!`, "#FFFFFF", cluster.length >= 4 ? 26 : 22);
            helpers.playUrl(SFX("balloonpop" + (1 + Math.floor(Math.random() * 3))), true);
            helpers.playUrl(SFX("star1"), true);
            if (tObj.item) speakItem(helpers, tObj.item);
          } else {
            helpers.playUrl(SFX("tap"), true);
          }
        }

        if (cleared > 0) {
          bsCombo += 1;
          mascotHop = 1;
          const dropped = dropFloatingClusters();
          if (dropped > 0) {
            addFloatMsg(W / 2, H * 0.56, `🌟 RƠI TỰ DO +${dropped}!`, "#FEF08A", 24);
            helpers.playUrl(SFX("star2"), true);
          }
          bsScore += cleared + dropped * 2;
        } else {
          bsCombo = 0;
          shotsSinceDrop += 1;
          if (shotsSinceDrop >= activeLvl.dropEvery) {
            shotsSinceDrop = 0;
            pushNewTopRow();
          }
        }

        const anyLeft = grid.some((row) => row.some((v) => v !== -1));
        const reachedBottom = grid[MAX_ROWS - 1].some((v) => v !== -1);
        if (!anyLeft) {
          bsState = "win";
          markLevelDone(helpers.activeId, "kids34_pop_catch", "shooter");
          markLevelDone(helpers.activeId, "kids34_pop_catch", "bs_lvl_" + activeLvl.level);
          helpers.onPackProgress("kids34_pop_catch", doneLevelCount(helpers.activeId, "kids34_pop_catch"), 10);
          helpers.playUrl(SFX("hooray"), true);
          spawnBubblePops(W * 0.3, H * 0.35, "#FACC15", 22, true);
          spawnBubblePops(W * 0.7, H * 0.35, "#EC4899", 22, true);
          speakGuideNow(helpers, helpers.t(`Hoan hô! Bé vượt qua cấp ${activeLvl.level} xuất sắc quá!`, `Hooray! Level ${activeLvl.level} complete!`), "");
          showBsOverlay();
        } else if (reachedBottom) {
          bsState = "full";
          helpers.playUrl(SFX("answer_wrong"), true);
          showBsOverlay();
        } else {
          curBall = nextBall;
          nextBall = pickExistingType();
        }
        syncBsHud();
      }

      function showBsOverlay() {
        const wrap = hostEl.querySelector("#bs-wrap");
        if (!wrap || wrap.querySelector(".k34-overlay")) return;
        const { t, esc } = helpers;
        const hasNext = bsLevelIdx < BS_LEVELS.length - 1;
        const ov = document.createElement("div");
        ov.className = "k34-overlay";
        ov.innerHTML = bsState === "win"
          ? `<div class="k34-overlay-stars">★★★</div>
             <h2>🎉 ${esc(t("Xuất sắc! Hoàn thành Cấp " + activeLvl.level + "!", "Awesome! Level " + activeLvl.level + " Cleared!"))}</h2>
             <p>${esc(t("Điểm của bé: ", "Score: "))}${bsScore} ⭐</p>
             <div class="k34-top-group">
               <button class="k34-btn" id="bs-replay-ov">🔄 ${esc(t("Chơi lại cấp này", "Replay"))}</button>
               ${hasNext ? `<button class="k34-btn is-primary" id="bs-next-ov">${esc(t("Sang Cấp " + (activeLvl.level + 1) + " ➡️", "Next Level ➡️"))}</button>` : ""}
             </div>`
          : `<div style="font-size:44px">🎯</div>
             <h2>${esc(t("Bóng dồn xuống sát quá rồi!", "Bubbles reached the bottom!"))}</h2>
             <p>${esc(t("Bé được ", "You scored "))}${bsScore} ⭐ ${esc(t("— thử lại Cấp " + activeLvl.level + " nhé!", "— try again!"))}</p>
             <button class="k34-btn is-primary" id="bs-replay-ov">🔄 ${esc(t("Chơi lại ngay", "Play Again"))}</button>`;
        wrap.appendChild(ov);
        const btn = ov.querySelector("#bs-replay-ov");
        if (btn) btn.onclick = () => { ov.remove(); initGrid(false); };
        const nBtn = ov.querySelector("#bs-next-ov");
        if (nBtn) nBtn.onclick = () => { ov.remove(); bsLevelIdx = Math.min(BS_LEVELS.length - 1, bsLevelIdx + 1); initGrid(false); };
      }

      // Vẽ ngôi sao 4 cánh lấp lánh sắc nét
      function drawSparkleStar(ctx, x, y, r, rot) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot || 0);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const rad = i % 2 === 0 ? r : r * 0.36;
          const a = (i * Math.PI) / 4;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Vẽ ảnh SVG đúng tỷ lệ gốc (không bị méo hình) siêu rõ nét!
      function drawFitSvg(ctx, im, cx, cy, maxBox) {
        const nw = im.naturalWidth || 100;
        const nh = im.naturalHeight || 100;
        const scale = Math.min(maxBox / nw, maxBox / nh);
        const dw = nw * scale;
        const dh = nh * scale;
        ctx.drawImage(im, cx - dw / 2, cy - dh / 2, dw, dh);
      }

      function drawThemeBackdrop(ctx, ts) {
        const th = activeTheme;
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, th.skyTop);
        sky.addColorStop(0.62, th.skyMid);
        sky.addColorStop(1, th.skyBot);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        ctx.save();
        if (th.id === "space") {
          // Dải tinh vân cực quang lung linh
          const neb1 = ctx.createRadialGradient(W * 0.25, H * 0.28, 12, W * 0.25, H * 0.28, 220);
          neb1.addColorStop(0, "rgba(236, 72, 153, 0.28)");
          neb1.addColorStop(1, "rgba(236, 72, 153, 0)");
          ctx.fillStyle = neb1; ctx.fillRect(0, 0, W, H);
          const neb2 = ctx.createRadialGradient(W * 0.78, H * 0.44, 10, W * 0.78, H * 0.44, 210);
          neb2.addColorStop(0, "rgba(56, 189, 248, 0.25)");
          neb2.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = neb2; ctx.fillRect(0, 0, W, H);

          // Sao băng xẹt ngang bầu trời
          const meteorCycle = (ts * 0.00055) % 1;
          if (meteorCycle < 0.28) {
            const p = meteorCycle / 0.28;
            const mx = W * 0.85 - p * 340, my = 38 + p * 140;
            const mg = ctx.createLinearGradient(mx, my, mx + 72, my - 30);
            mg.addColorStop(0, "rgba(255,255,255,0.95)");
            mg.addColorStop(1, "rgba(255,255,255,0)");
            ctx.strokeStyle = mg; ctx.lineWidth = 3; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + 72, my - 30); ctx.stroke();
          }

          bgStars.forEach((st) => {
            const alpha = 0.35 + 0.6 * Math.abs(Math.sin(ts * 0.0025 + st.phase));
            ctx.fillStyle = `rgba(255, 252, 220, ${alpha.toFixed(2)})`;
            if (st.r > 2.3) drawSparkleStar(ctx, st.x, st.y, st.r * 2.1, ts * 0.001 + st.phase);
            else { ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill(); }
          });
          ctx.fillStyle = "rgba(254, 240, 138, 0.92)";
          ctx.beginPath(); ctx.arc(W - 84, 72, 30, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = th.skyTop;
          ctx.beginPath(); ctx.arc(W - 72, 66, 26, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(244, 114, 182, 0.55)";
          ctx.beginPath(); ctx.arc(92, 118, 22, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "rgba(253, 224, 71, 0.65)"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(92, 118, 40, 9, -0.3, 0, Math.PI * 2); ctx.stroke();
        } else if (th.id === "ocean") {
          ctx.fillStyle = "rgba(255,255,255,0.1)";
          for (let i = 0; i < 5; i++) {
            const bx = 60 + i * 155 + Math.sin(ts * 0.0008 + i) * 20;
            ctx.beginPath();
            ctx.moveTo(bx, 0); ctx.lineTo(bx + 54, 0);
            ctx.lineTo(bx + 125, H); ctx.lineTo(bx + 25, H);
            ctx.closePath(); ctx.fill();
          }
          bgStars.slice(0, 22).forEach((st, idx) => {
            const by = ((H - ((ts * 0.036 + idx * 38) % (H + 40))) + H) % H;
            const bx = st.x + Math.sin(ts * 0.002 + idx) * 14;
            const br = 4 + (idx % 4) * 2.5;
            ctx.strokeStyle = "rgba(224, 242, 254, 0.62)";
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = "rgba(255,255,255,0.55)";
            ctx.beginPath(); ctx.arc(bx - br * 0.3, by - br * 0.3, br * 0.28, 0, Math.PI * 2); ctx.fill();
          });
          // Rong biển đung đưa dưới đáy đại dương
          for (let i = 0; i < 7; i++) {
            const sx = 45 + i * 106;
            const sway = Math.sin(ts * 0.002 + i) * 12;
            ctx.strokeStyle = "rgba(20, 184, 166, 0.55)";
            ctx.lineWidth = 8; ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(sx, H);
            ctx.quadraticCurveTo(sx + sway, H - 56, sx - sway * 0.6, H - 106);
            ctx.stroke();
          }
        } else {
          // Mặt trời tỏa tia nắng xoay dịu nhẹ
          ctx.save();
          ctx.translate(W - 76, 68);
          ctx.rotate(ts * 0.00025);
          ctx.fillStyle = "rgba(254, 240, 138, 0.14)";
          for (let i = 0; i < 10; i++) {
            ctx.rotate((Math.PI * 2) / 10);
            ctx.beginPath();
            ctx.moveTo(0, 0); ctx.lineTo(-14, 170); ctx.lineTo(14, 170);
            ctx.closePath(); ctx.fill();
          }
          ctx.restore();

          const sunG = ctx.createRadialGradient(W - 76, 68, 8, W - 76, 68, 66);
          sunG.addColorStop(0, "rgba(255, 251, 235, 0.98)");
          sunG.addColorStop(0.45, "rgba(253, 224, 71, 0.5)");
          sunG.addColorStop(1, "rgba(253, 224, 71, 0)");
          ctx.fillStyle = sunG;
          ctx.beginPath(); ctx.arc(W - 76, 68, 66, 0, Math.PI * 2); ctx.fill();

          const drawCloud = (cx, cy, s) => {
            ctx.fillStyle = "rgba(255,255,255,0.78)";
            ctx.beginPath();
            ctx.arc(cx, cy, 20 * s, 0, Math.PI * 2);
            ctx.arc(cx + 22 * s, cy - 8 * s, 25 * s, 0, Math.PI * 2);
            ctx.arc(cx + 46 * s, cy, 19 * s, 0, Math.PI * 2);
            ctx.fill();
          };
          drawCloud(((ts * 0.012) % (W + 160)) - 80, 86, 1.08);
          drawCloud(((ts * 0.008 + 360) % (W + 160)) - 80, 142, 0.86);

          // Cánh hoa đào bay (Vườn Hoa), Tuyết rơi (Lễ Hội), hoặc Hạt bokeh lấp lánh
          if (th.id === "flowers") {
            bgStars.slice(0, 18).forEach((st, idx) => {
              const px = (st.x + ts * 0.025 + Math.sin(ts * 0.002 + idx) * 18) % (W + 20);
              const py = (st.y + ts * 0.022) % (H - 40);
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(ts * 0.002 + idx);
              ctx.fillStyle = idx % 2 === 0 ? "rgba(244, 114, 182, 0.65)" : "rgba(255, 255, 255, 0.78)";
              ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            });
          } else if (th.id === "festivals") {
            bgStars.slice(0, 24).forEach((st, idx) => {
              const px = (st.x + Math.sin(ts * 0.0018 + idx) * 20 + W) % W;
              const py = (st.y + ts * 0.03) % H;
              ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
              drawSparkleStar(ctx, px, py, 3.5 + (idx % 3), ts * 0.002 + idx);
            });
          } else if (th.id === "vehicles") {
            // Dãy nhà thành phố pastel dễ thương phía xa
            ctx.fillStyle = "rgba(148, 163, 184, 0.35)";
            [30, 105, 195, 480, 560, 635].forEach((bx, idx) => {
              const bh = 68 + (idx % 3) * 26;
              ctx.fillRect(bx, H - 55 - bh, 52, bh);
            });
          } else {
            // Hạt sáng bokeh mơ màng trôi nhẹ
            bgStars.slice(0, 14).forEach((st, idx) => {
              const al = 0.16 + 0.18 * Math.sin(ts * 0.002 + idx);
              ctx.fillStyle = `rgba(255, 255, 255, ${al.toFixed(2)})`;
              ctx.beginPath(); ctx.arc(st.x, st.y + Math.sin(ts * 0.001 + idx) * 10, 7 + (idx % 3) * 5, 0, Math.PI * 2); ctx.fill();
            });
          }
        }

        // Đồi cỏ / đáy biển phía dưới
        ctx.fillStyle = th.hill1;
        ctx.globalAlpha = 0.76;
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.quadraticCurveTo(W * 0.25, H - 86, W * 0.55, H - 48);
        ctx.quadraticCurveTo(W * 0.82, H - 22, W, H - 72);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = th.hill2;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.quadraticCurveTo(W * 0.35, H - 30, W * 0.7, H - 64);
        ctx.quadraticCurveTo(W * 0.88, H - 78, W, H - 42);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        // Hoa li ti trang trí trên thảm cỏ (cho Vườn Hoa & Vườn Thú)
        if (th.id === "flowers" || th.id === "animals") {
          ctx.globalAlpha = 0.9;
          [[68, H - 34, "#F472B6"], [138, H - 46, "#FEF08A"], [215, H - 24, "#FFFFFF"], [540, H - 34, "#F472B6"], [612, H - 44, "#FEF08A"], [668, H - 26, "#FFFFFF"]].forEach(([fx, fy, fc]) => {
            ctx.fillStyle = fc;
            ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, Math.PI * 2); ctx.fill();
          });
        }
        ctx.restore();
      }

      function drawBubble(ctx, x, y, type, radius, ts) {
        const rad = radius || R - 1.5;
        const tNow = ts || 0;
        ctx.save();
        ctx.shadowColor = "rgba(15, 23, 42, 0.3)";
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 3;

        if (type === BOMB_TYPE) {
          const pulse = 1 + 0.14 * Math.sin(tNow * 0.012);
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "rgba(251, 146, 60, 0.85)";
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(x, y, rad * pulse + 3, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();

          const g = ctx.createRadialGradient(x - rad * 0.3, y - rad * 0.3, 4, x, y, rad);
          g.addColorStop(0, "#64748B");
          g.addColorStop(0.55, "#1E293B");
          g.addColorStop(1, "#020617");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 4; ctx.stroke();

          const spk = 5 + Math.sin(tNow * 0.028) * 2.5;
          ctx.fillStyle = "#FEF08A";
          drawSparkleStar(ctx, x + rad * 0.44, y - rad * 0.64, spk + 4, tNow * 0.01);
          ctx.fillStyle = "#EF4444";
          ctx.beginPath(); ctx.arc(x + rad * 0.44, y - rad * 0.64, spk * 0.65, 0, Math.PI * 2); ctx.fill();

          ctx.font = `${Math.round(rad * 1.15)}px sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("💣", x, y + 3);
        } else if (type === BOLT_TYPE) {
          const pulse = 1 + 0.12 * Math.cos(tNow * 0.013);
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.88)";
          ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(x, y, rad * pulse + 3, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();

          const g = ctx.createRadialGradient(x - rad * 0.25, y - rad * 0.25, 3, x, y, rad);
          g.addColorStop(0, "#E0F2FE");
          g.addColorStop(0.45, "#0EA5E9");
          g.addColorStop(1, "#1D4ED8");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#FEF08A"; ctx.lineWidth = 4; ctx.stroke();

          ctx.font = `${Math.round(rad * 1.15)}px sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("⚡", x, y + 2);
        } else if (type === RAINBOW_TYPE) {
          const g = ctx.createLinearGradient(x - rad, y - rad, x + rad, y + rad);
          g.addColorStop(0, "#EF4444"); g.addColorStop(0.24, "#FACC15"); g.addColorStop(0.5, "#22C55E"); g.addColorStop(0.76, "#38BDF8"); g.addColorStop(1, "#A855F7");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 4; ctx.stroke();
          ctx.fillStyle = "#FFFFFF";
          drawSparkleStar(ctx, x - rad * 0.55, y - rad * 0.55, 6, tNow * 0.008);
          ctx.font = `${Math.round(rad * 1.1)}px sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("🌈", x, y + 2);
        } else {
          const tObj = BS_TYPES[type] || BS_TYPES[0];
          // Vòng màu rực rỡ bên ngoài + nền ngọc trai trắng tinh ở tâm giúp hình SVG CỰC NÉT & CỰC RÕ!
          ctx.fillStyle = tObj.color;
          ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();

          ctx.shadowBlur = 0;
          // Viền sáng mảnh ngoài cùng tạo cảm giác bóng pha lê 3D
          ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
          ctx.lineWidth = 2.2;
          ctx.stroke();

          // Nền trắng trong tinh khiết ở tâm để hình con vật/hoa quả/xe cộ nổi bật 100%!
          const innerR = rad - 4.4;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.arc(x, y, innerR, 0, Math.PI * 2); ctx.fill();

          const im = tObj.imgObj;
          if (im && im.complete && im.naturalWidth > 0) {
            ctx.save();
            ctx.beginPath(); ctx.arc(x, y, innerR - 0.5, 0, Math.PI * 2); ctx.clip();
            drawFitSvg(ctx, im, x, y + 0.5, innerR * 1.78);
            ctx.restore();
          } else {
            ctx.font = `${Math.round(rad * 0.96)}px sans-serif`;
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(tObj.icon, x, y + 2);
          }

          ctx.fillStyle = "rgba(255, 255, 255, 0.58)";
          ctx.beginPath();
          ctx.ellipse(x - rad * 0.24, y - rad * 0.72, rad * 0.28, rad * 0.09, -0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      const { t, esc } = helpers;
      const themePillsHtml = BS_THEMES.map((th) =>
        `<button class="bs-theme-pill${th.id === activeTheme.id ? " is-active" : ""}" data-bs-theme="${th.id}">${th.icon} ${esc(t(th.vi, th.en))}</button>`
      ).join("");

      const lvlBtnsHtml = BS_LEVELS.map((lv, idx) =>
        `<button class="bs-lvl-btn${idx === bsLevelIdx ? " is-active" : ""}" data-bs-lvl="${idx}" title="${esc(t("Cấp " + lv.level + ": " + lv.vi, "Level " + lv.level + ": " + lv.en))}">${lv.level}</button>`
      ).join("");

      hostEl.innerHTML = `<div class="bs-wrap" id="bs-wrap">
        <div class="bs-theme-bar">
          ${themePillsHtml}
          <button class="bs-theme-pill is-shuffle" id="bs-shuffle-art" title="${esc(t("Đổi bộ hình mới trong chủ đề này", "Shuffle new pictures"))}">🎲 ${esc(t("Đổi hình mới", "New Art"))}</button>
        </div>
        <div class="bs-level-bar">
          <span class="bs-lvl-label" id="bs-lvl-label">🏆 Cấp 1 · Khởi động nhẹ</span>
          <div class="bs-lvl-strip">${lvlBtnsHtml}</div>
        </div>
        <canvas class="bs-canvas" id="bs-canvas"></canvas>
        <div class="bs-controls">
          <button class="bs-bomb-btn" id="bs-bomb-btn">💣 ${esc(t("Bom", "Bomb"))} (3)</button>
          <button class="bs-bolt-btn" id="bs-bolt-btn">⚡ ${esc(t("Tia Sét", "Zap"))} (2)</button>
          <button class="bs-rainbow-btn" id="bs-rainbow-btn">🌈 ${esc(t("Cầu Vồng", "Rainbow"))} (2)</button>
          <button class="k34-btn" id="bs-swap-btn">🔄 ${esc(t("Đổi bóng", "Swap"))}</button>
        </div>
      </div>`;

      const canvas = hostEl.querySelector("#bs-canvas");
      // Khởi tạo Canvas chuẩn HiDPI Retina siêu nét (gấp 2x–2.5x độ phân giải!)
      const dpr = Math.min(2.5, Math.max(2, window.devicePixelRatio || 2));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const updateAim = (ev) => {
        const rect = canvas.getBoundingClientRect();
        const px = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * W;
        const py = ((ev.clientY - rect.top) / Math.max(1, rect.height)) * H;
        let ang = Math.atan2(py - SHOOTER_Y, px - SHOOTER_X);
        if (ang > -0.18) ang = -0.18;
        if (ang < -Math.PI + 0.18) ang = -Math.PI + 0.18;
        aimAngle = ang;
      };

      canvas.onpointermove = (ev) => updateAim(ev);
      canvas.onpointerdown = (ev) => {
        ensureBgmPlaying(helpers, "shooter");
        if (bsState !== "play" || flying) return;
        updateAim(ev);
        const speed = 15;
        flying = { x: SHOOTER_X, y: SHOOTER_Y, vx: Math.cos(aimAngle) * speed, vy: Math.sin(aimAngle) * speed, type: curBall };
        cannonRecoil = 11;
        muzzleFlash = 1;
        helpers.playUrl(SFX("whoosh1"), true);
      };

      hostEl.querySelectorAll("[data-bs-theme]").forEach((btn) => {
        btn.onclick = () => {
          const found = BS_THEMES.find((th) => th.id === btn.dataset.bsTheme);
          if (!found) return;
          bsThemeId = found.id;
          activeTheme = found;
          helpers.playUrl(SFX("tap"), true);
          initGrid(false);
        };
      });
      hostEl.querySelectorAll("[data-bs-lvl]").forEach((btn) => {
        btn.onclick = () => {
          bsLevelIdx = Number(btn.dataset.bsLvl) || 0;
          helpers.playUrl(SFX("tap"), true);
          initGrid(false);
          speakGuideNow(helpers, helpers.t(`Cấp độ ${BS_LEVELS[bsLevelIdx].level}: ${BS_LEVELS[bsLevelIdx].vi}! Bắt đầu bắn nào!`, `Level ${BS_LEVELS[bsLevelIdx].level}! Let's pop!`), "");
        };
      });
      hostEl.querySelector("#bs-shuffle-art").onclick = () => {
        buildThemeTypes();
        helpers.playUrl(SFX("cards"), true);
      };
      hostEl.querySelector("#bs-bomb-btn").onclick = () => {
        if (bsState !== "play" || flying || bombsLeft <= 0 || curBall === BOMB_TYPE) return;
        bombsLeft -= 1;
        curBall = BOMB_TYPE;
        helpers.playUrl(SFX("booster"), true);
        syncBsHud();
      };
      hostEl.querySelector("#bs-bolt-btn").onclick = () => {
        if (bsState !== "play" || flying || boltsLeft <= 0 || curBall === BOLT_TYPE) return;
        boltsLeft -= 1;
        curBall = BOLT_TYPE;
        helpers.playUrl(SFX("star2"), true);
        syncBsHud();
      };
      hostEl.querySelector("#bs-rainbow-btn").onclick = () => {
        if (bsState !== "play" || flying || rainbowsLeft <= 0 || curBall === RAINBOW_TYPE) return;
        rainbowsLeft -= 1;
        curBall = RAINBOW_TYPE;
        helpers.playUrl(SFX("star1"), true);
        syncBsHud();
      };
      hostEl.querySelector("#bs-swap-btn").onclick = () => {
        if (bsState !== "play" || flying) return;
        const tmp = curBall; curBall = nextBall; nextBall = tmp;
        helpers.playUrl(SFX("tap"), true);
        syncBsHud();
      };

      initGrid(false);

      function tick(ts) {
        if (!alive || mode !== "shooter") return;
        const tNow = ts || 0;

        if (flying && bsState === "play") {
          flying.x += flying.vx;
          flying.y += flying.vy;
          // Rải đuôi sao băng lấp lánh sau quả bóng đang bay
          const trailCol = flying.type === BOMB_TYPE ? "#F97316" : (flying.type === BOLT_TYPE ? "#38BDF8" : (flying.type === RAINBOW_TYPE ? "#EC4899" : ((BS_TYPES[flying.type] && BS_TYPES[flying.type].glow) || "#FEF08A")));
          trailDots.push({ x: flying.x + (Math.random() - 0.5) * 10, y: flying.y + (Math.random() - 0.5) * 10, r: 5 + Math.random() * 5, color: trailCol, life: 1 });

          if (flying.x <= R) {
            flying.x = R; flying.vx = Math.abs(flying.vx);
            spawnBubblePops(R, flying.y, "#FEF08A", 6, false);
          }
          if (flying.x >= W - R) {
            flying.x = W - R; flying.vx = -Math.abs(flying.vx);
            spawnBubblePops(W - R, flying.y, "#FEF08A", 6, false);
          }

          let hit = flying.y <= TOP_PAD;
          if (!hit) {
            outer: for (let r = 0; r < MAX_ROWS; r++) {
              for (let c = 0; c < grid[r].length; c++) {
                if (grid[r][c] === -1) continue;
                const p = cellPos(r, c);
                if (Math.hypot(flying.x - p.x, flying.y - p.y) <= R * 1.82) {
                  hit = true;
                  break outer;
                }
              }
            }
          }
          if (hit) {
            const f = flying;
            flying = null;
            snapAndResolve(f.x, f.y, f.type);
          }
        }

        // Thiết lập tỷ lệ HiDPI + hiệu ứng rung nhẹ khi nổ Bom/Sét
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        if (shakeAmt > 0.2) {
          ctx.translate((Math.random() - 0.5) * shakeAmt, (Math.random() - 0.5) * shakeAmt);
          shakeAmt *= 0.84;
        } else shakeAmt = 0;

        // 1. Nền phong cảnh theo chủ đề
        drawThemeBackdrop(ctx, tNow);

        // 2. Đường giới hạn an toàn
        ctx.save();
        ctx.strokeStyle = activeTheme.darkBg ? "rgba(255,255,255,0.34)" : "rgba(15,23,42,0.22)";
        ctx.setLineDash([10, 10]);
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(20, SHOOTER_Y - 52); ctx.lineTo(W - 20, SHOOTER_Y - 52); ctx.stroke();
        ctx.restore();

        // 3. Đường ngắm ngọc trai cầu vồng di chuyển + vòng dự báo đích đến
        if (!flying && bsState === "play") {
          ctx.save();
          let ax = SHOOTER_X, ay = SHOOTER_Y;
          let dvx = Math.cos(aimAngle) * 14, dvy = Math.sin(aimAngle) * 14;
          const march = ((tNow * 0.04) % 1);
          ax += dvx * march; ay += dvy * march;
          let endX = ax, endY = ay;
          for (let step = 0; step < 30; step++) {
            ax += dvx; ay += dvy;
            if (ax < R) { ax = R; dvx = Math.abs(dvx); }
            if (ax > W - R) { ax = W - R; dvx = -Math.abs(dvx); }
            let stopHit = ay <= TOP_PAD;
            if (!stopHit) {
              for (let r = 0; r < MAX_ROWS && !stopHit; r++) {
                for (let c = 0; c < grid[r].length; c++) {
                  if (grid[r][c] === -1) continue;
                  const gp = cellPos(r, c);
                  if (Math.hypot(ax - gp.x, ay - gp.y) <= R * 1.82) { stopHit = true; break; }
                }
              }
            }
            endX = ax; endY = ay;
            if (step % 2 === 0) {
              const dotCol = BS_PALETTE[step % BS_PALETTE.length].glow;
              ctx.fillStyle = "#FFFFFF";
              ctx.beginPath(); ctx.arc(ax, ay, 5.2, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = dotCol;
              ctx.beginPath(); ctx.arc(ax, ay, 3.4, 0, Math.PI * 2); ctx.fill();
            }
            if (stopHit) break;
          }
          // Vòng nhắm nhấp nháy tại điểm rơi
          const ringR = R * (0.72 + 0.09 * Math.sin(tNow * 0.012));
          ctx.strokeStyle = activeTheme.darkBg ? "rgba(254, 240, 138, 0.9)" : "rgba(249, 115, 22, 0.85)";
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 6]);
          ctx.beginPath(); ctx.arc(endX, endY, ringR, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        // 4. Lưới bóng HD sắc nét có hiệu ứng nảy đàn hồi lò xo cực đã!
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === -1) continue;
            const p = cellPos(r, c);
            const k = `${r},${c}`;
            const jg = gridJiggle.get(k);
            let ox = 0, oy = 0;
            if (jg) {
              jg.ox += jg.vx;
              jg.oy += jg.vy;
              jg.vx = (jg.vx - jg.ox * 0.24) * 0.72;
              jg.vy = (jg.vy - jg.oy * 0.24) * 0.72;
              ox = jg.ox; oy = jg.oy;
              if (Math.abs(jg.ox) + Math.abs(jg.oy) + Math.abs(jg.vx) + Math.abs(jg.vy) < 0.08) gridJiggle.delete(k);
            }
            drawBubble(ctx, p.x + ox, p.y + oy, grid[r][c], R - 1.5, tNow);
          }
        }

        // 5. Đuôi sao băng + bóng đang bay
        for (let i = trailDots.length - 1; i >= 0; i--) {
          const td = trailDots[i];
          td.life -= 0.08;
          if (td.life <= 0) { trailDots.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = td.life * 0.85;
          ctx.fillStyle = td.color;
          drawSparkleStar(ctx, td.x, td.y, td.r * td.life, td.life * 3);
          ctx.restore();
        }
        if (flying) drawBubble(ctx, flying.x, flying.y, flying.type, R - 1.5, tNow);

        // 6. Bóng tách rơi tự do theo trọng lực
        for (let i = fallingBubbles.length - 1; i >= 0; i--) {
          const fb = fallingBubbles[i];
          fb.x += fb.vx;
          fb.y += fb.vy;
          fb.vy += 0.42;
          fb.rot += fb.vr;
          ctx.save();
          ctx.translate(fb.x, fb.y);
          ctx.rotate(fb.rot);
          drawBubble(ctx, 0, 0, fb.type, R * 0.92, tNow);
          ctx.restore();
          if (fb.y > H - 22) {
            const col = (BS_TYPES[fb.type] && BS_TYPES[fb.type].color) || "#FACC15";
            spawnBubblePops(fb.x, H - 24, col, 10, true);
            fallingBubbles.splice(i, 1);
          }
        }

        // 7. Nòng pháo ngôi sao có giật lùi + chớp sáng khi bắn
        if (cannonRecoil > 0.2) cannonRecoil *= 0.8; else cannonRecoil = 0;
        if (muzzleFlash > 0.04) muzzleFlash *= 0.78; else muzzleFlash = 0;
        ctx.save();
        ctx.translate(SHOOTER_X, SHOOTER_Y);
        ctx.rotate(aimAngle + Math.PI / 2);
        const barrelG = ctx.createLinearGradient(-17, 0, 17, 0);
        barrelG.addColorStop(0, "#EA580C");
        barrelG.addColorStop(0.5, "#FEF08A");
        barrelG.addColorStop(1, "#EA580C");
        ctx.fillStyle = barrelG;
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.roundRect(-16, -54 + cannonRecoil, 32, 46, 13);
        ctx.fill();
        ctx.stroke();
        if (muzzleFlash > 0.05) {
          ctx.globalAlpha = muzzleFlash;
          ctx.fillStyle = "#FEF08A";
          drawSparkleStar(ctx, 0, -56, 20 * muzzleFlash, tNow * 0.02);
        }
        ctx.restore();

        // Đế tròn pháo + bóng hiện tại + ô bóng tiếp theo
        ctx.save();
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(SHOOTER_X, SHOOTER_Y, R + 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(SHOOTER_X + 82, SHOOTER_Y + 6, R * 0.78, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        if (!flying) drawBubble(ctx, SHOOTER_X, SHOOTER_Y, curBall, R, tNow);
        drawBubble(ctx, SHOOTER_X + 82, SHOOTER_Y + 6, nextBall, R * 0.66, tNow);

        // 7b. Bạn linh vật dễ thương cổ vũ ngay bên trái khẩu pháo!
        if (mascotHop > 0.02) mascotHop *= 0.88; else mascotHop = 0;
        const mX = SHOOTER_X - 104;
        const mSway = Math.sin(tNow * 0.004) * 0.07;
        const mBounce = Math.abs(Math.sin(tNow * 0.004)) * 3 + Math.sin(mascotHop * Math.PI) * 26;
        const mY = SHOOTER_Y + 4 - mBounce;
        ctx.save();
        // Đám mây nhỏ dưới chân linh vật
        ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
        ctx.beginPath();
        ctx.ellipse(mX, SHOOTER_Y + 30, 34, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        if (mascotImg && mascotImg.complete && mascotImg.naturalWidth > 0) {
          ctx.translate(mX, mY);
          ctx.rotate(mSway + (mascotHop > 0.2 ? Math.sin(tNow * 0.03) * 0.16 : 0));
          if (mascotHop > 0.15) {
            ctx.fillStyle = "rgba(254, 240, 138, 0.65)";
            drawSparkleStar(ctx, -26, -24, 9 * mascotHop, tNow * 0.01);
            drawSparkleStar(ctx, 26, -22, 8 * mascotHop, -tNow * 0.01);
          }
          drawFitSvg(ctx, mascotImg, 0, 0, 62);
        }
        ctx.restore();

        // 7c. Huy hiệu Combo Fever góc trên trái khi bắn trúng liên tiếp!
        if (bsCombo >= 2) {
          ctx.save();
          const pulseC = 1 + 0.06 * Math.sin(tNow * 0.012);
          ctx.translate(76, 30);
          ctx.scale(pulseC, pulseC);
          const cg = ctx.createLinearGradient(-56, -16, 56, 16);
          cg.addColorStop(0, "#F97316"); cg.addColorStop(1, "#EC4899");
          ctx.fillStyle = cg;
          ctx.strokeStyle = "#FEF08A"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(-58, -16, 116, 32, 16); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "900 15px 'Nunito', sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(`🔥 CHUỖI x${bsCombo}`, 0, 1);
          ctx.restore();
        }

        // 7d. Tia hào quang nổ mặt trời (Sunburst Rays) khi nổ Bom!
        for (let i = sunbursts.length - 1; i >= 0; i--) {
          const sb = sunbursts[i];
          sb.life -= 0.045;
          sb.rot += 0.04;
          if (sb.life <= 0) { sunbursts.splice(i, 1); continue; }
          ctx.save();
          ctx.translate(sb.x, sb.y);
          ctx.rotate(sb.rot);
          ctx.globalAlpha = sb.life * 0.55;
          ctx.fillStyle = sb.color;
          for (let ray = 0; ray < 10; ray++) {
            ctx.rotate((Math.PI * 2) / 10);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(-10, sb.r * (1.2 - sb.life * 0.4));
            ctx.lineTo(10, sb.r * (1.2 - sb.life * 0.4));
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }

        // 8. Tia sét quét ngang màn hình
        for (let i = lightningArcs.length - 1; i >= 0; i--) {
          const arc = lightningArcs[i];
          arc.life -= 0.06;
          if (arc.life <= 0) { lightningArcs.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = arc.life;
          ctx.shadowColor = "#38BDF8";
          ctx.shadowBlur = 18;
          ctx.strokeStyle = "#38BDF8";
          ctx.lineWidth = 10 * arc.life;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          arc.pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
          ctx.stroke();
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 4 * arc.life;
          ctx.stroke();
          ctx.restore();
        }

        // 9. Vòng sóng xung kích
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.r += (sw.maxR - sw.r) * 0.22;
          sw.life -= 0.05;
          if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = sw.life;
          ctx.strokeStyle = sw.color;
          ctx.lineWidth = (sw.width || 6) * sw.life;
          ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        // 10. Hạt nổ pháo hoa & sao 4 cánh
        for (let i = pops.length - 1; i >= 0; i--) {
          const p = pops[i];
          p.x += p.vx; p.y += p.vy; p.vy += 0.17; p.life -= 0.028; p.rot += 0.09;
          if (p.life <= 0) { pops.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          if (p.star) drawSparkleStar(ctx, p.x, p.y, p.r * 1.35, p.rot);
          else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        }

        // 11. Ruy-băng pháo giấy xoay
        for (let i = confetti.length - 1; i >= 0; i--) {
          const cf = confetti[i];
          cf.x += cf.vx; cf.y += cf.vy; cf.vy += 0.15; cf.rot += cf.vr; cf.life -= 0.022;
          if (cf.life <= 0) { confetti.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = cf.life;
          ctx.translate(cf.x, cf.y);
          ctx.rotate(cf.rot);
          ctx.fillStyle = cf.color;
          ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
          ctx.restore();
        }

        // 12. Ánh chớp sáng nhẹ khi nổ Bom/Sét
        if (flashAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = flashAlpha;
          ctx.fillStyle = flashColor;
          ctx.fillRect(0, 0, W, H);
          ctx.restore();
          flashAlpha *= 0.82;
        }

        // 13. Chữ khen thưởng nổi bật
        for (let i = floatMsgs.length - 1; i >= 0; i--) {
          const fm = floatMsgs[i];
          fm.y -= 1.35;
          fm.life -= 0.019;
          if (fm.life <= 0) { floatMsgs.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = Math.min(1, fm.life * 1.45);
          ctx.font = `900 ${fm.size || 24}px 'Nunito', 'Quicksand', sans-serif`;
          ctx.textAlign = "center";
          ctx.lineWidth = 5.5;
          ctx.strokeStyle = "rgba(15, 23, 42, 0.78)";
          ctx.strokeText(fm.text, fm.x, fm.y);
          ctx.fillStyle = fm.color;
          ctx.fillText(fm.text, fm.x, fm.y);
          ctx.restore();
        }

        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    function spawnFloatText(arena, x, y, text) {
      const el = document.createElement("div");
      el.className = "pc-pop-fx";
      el.textContent = text;
      el.style.left = x + "px";
      el.style.top = y + "px";
      arena.appendChild(el);
      setTimeout(() => el.remove(), 760);
    }

    function addScore(arena, x, y, obj) {
      if (won) return;
      score += 1;
      const scoreEl = container.querySelector("#pc-score-txt");
      if (scoreEl) scoreEl.textContent = `⭐ ${score}/${goal}`;
      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((score / goal) * 100)) + "%";
      spawnFloatText(arena, x, y, `⭐ ${helpers.t(obj.vi, obj.en)}!`);
      speakItem(helpers, obj);

      if (score >= goal) {
        won = true;
        clearTimers();
        markLevelDone(helpers.activeId, "kids34_pop_catch", mode);
        helpers.onPackProgress("kids34_pop_catch", doneLevelCount(helpers.activeId, "kids34_pop_catch"), 3);
        helpers.playUrl(SFX("hooray"), true);
        renderArena();
      }
    }

    function startBalloonLoop(arena) {
      const colors = ["#EF4444", "#F97316", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      const rb = getRichBank();
      const pool = rb.mixed.length ? rb.mixed : [...BANK.animals, ...BANK.fruits];
      let lastSpawn = 0;

      function spawnOne() {
        if (!alive || won) return;
        const w = arena.clientWidth || 720;
        const h = arena.clientHeight || 420;
        const obj = pool[Math.floor(Math.random() * pool.length)];
        const col = colors[Math.floor(Math.random() * colors.length)];
        const btn = document.createElement("button");
        btn.className = "pc-balloon-btn";
        btn.type = "button";
        btn.innerHTML = `<div class="pc-balloon-body" style="--bcol:${col}"><img src="${helpers.assetUrl(obj.img)}" alt=""></div><div class="pc-balloon-string"></div>`;
        const ent = {
          el: btn,
          x: 24 + Math.random() * Math.max(40, w - 140),
          y: h + 10,
          vy: 1.05 + Math.random() * 0.85,
          sway: Math.random() * Math.PI * 2,
          dead: false
        };
        btn.style.left = ent.x + "px";
        btn.style.top = ent.y + "px";
        btn.onclick = () => {
          if (ent.dead || won) return;
          ent.dead = true;
          btn.remove();
          const popIdx = 1 + Math.floor(Math.random() * 3);
          helpers.playUrl(SFX("balloonpop" + popIdx), true);
          addScore(arena, ent.x + 52, ent.y + 52, obj);
        };
        arena.appendChild(btn);
        entities.push(ent);
      }

      spawnOne();
      setTimeout(spawnOne, 450);

      function tick(ts) {
        if (!alive || won) return;
        if (ts - lastSpawn > 1050 && entities.length < 7) {
          lastSpawn = ts;
          spawnOne();
        }
        for (let i = entities.length - 1; i >= 0; i--) {
          const e = entities[i];
          if (e.dead) { entities.splice(i, 1); continue; }
          e.y -= e.vy;
          e.sway += 0.035;
          const dx = Math.sin(e.sway) * 14;
          e.el.style.left = (e.x + dx) + "px";
          e.el.style.top = e.y + "px";
          if (e.y < -150) {
            e.el.remove();
            entities.splice(i, 1);
          }
        }
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    function startPlaneLoop(arena) {
      let lastSpawn = 0;
      const flyingBirds = loadGdsFolder("Flying Animals", "animals");
      const planePool = mergeUnique(FLYERS, [flyingBirds.slice(0, 12)]);

      function spawnPlane() {
        if (!alive || won) return;
        const w = arena.clientWidth || 720;
        const h = arena.clientHeight || 420;
        const obj = planePool[Math.floor(Math.random() * planePool.length)];
        const fromLeft = Math.random() < 0.5;
        const btn = document.createElement("button");
        btn.className = "pc-plane-btn" + (fromLeft ? "" : " is-flip");
        btn.type = "button";
        btn.innerHTML = `<img src="${helpers.assetUrl(obj.img)}" alt="">`;
        const ent = {
          el: btn,
          x: fromLeft ? -130 : (w + 10),
          y: 34 + Math.random() * Math.max(60, h - 160),
          vx: (fromLeft ? 1 : -1) * (1.8 + Math.random() * 1.25),
          bob: Math.random() * Math.PI * 2,
          dead: false
        };
        btn.style.left = ent.x + "px";
        btn.style.top = ent.y + "px";
        btn.onclick = () => {
          if (ent.dead || won) return;
          ent.dead = true;
          btn.remove();
          helpers.playUrl(SFX("whoosh" + (1 + Math.floor(Math.random() * 3))), true);
          helpers.playUrl(SFX("star1"), true);
          addScore(arena, ent.x + 64, ent.y + 42, obj);
        };
        arena.appendChild(btn);
        entities.push(ent);
      }

      spawnPlane();
      setTimeout(spawnPlane, 600);

      function tick(ts) {
        if (!alive || won) return;
        const w = arena.clientWidth || 720;
        if (ts - lastSpawn > 1300 && entities.length < 5) {
          lastSpawn = ts;
          spawnPlane();
        }
        for (let i = entities.length - 1; i >= 0; i--) {
          const e = entities[i];
          if (e.dead) { entities.splice(i, 1); continue; }
          e.x += e.vx;
          e.bob += 0.05;
          e.el.style.left = e.x + "px";
          e.el.style.top = (e.y + Math.sin(e.bob) * 10) + "px";
          if (e.x < -160 || e.x > w + 160) {
            e.el.remove();
            entities.splice(i, 1);
          }
        }
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    function startCatLoop(arena) {
      const grid = document.createElement("div");
      grid.className = "pc-cat-grid";
      const slots = Array.from({ length: 6 }, () => {
        const hole = document.createElement("div");
        hole.className = "pc-hole";
        const btn = document.createElement("button");
        btn.className = "pc-peek-btn";
        btn.type = "button";
        const bush = document.createElement("div");
        bush.className = "pc-bush";
        hole.appendChild(btn);
        hole.appendChild(bush);
        grid.appendChild(hole);
        return { hole, btn, up: false, obj: null, hideTimer: 0 };
      });
      arena.appendChild(grid);

      function popRandom() {
        if (!alive || won) return;
        const hidden = slots.filter((s) => !s.up);
        if (!hidden.length) return;
        const slot = hidden[Math.floor(Math.random() * hidden.length)];
        const richAnimals = getRichBank().animals;
        const peekPool = richAnimals.length ? richAnimals : PEEK_FRIENDS;
        // Ưu tiên chú mèo con xuất hiện thường xuyên kết hợp 100+ bạn thú đáng yêu!
        const obj = Math.random() < 0.3 ? PEEK_FRIENDS[0] : peekPool[Math.floor(Math.random() * peekPool.length)];
        slot.up = true;
        slot.obj = obj;
        slot.btn.innerHTML = `<img src="${helpers.assetUrl(obj.img)}" alt="">`;
        slot.btn.classList.add("is-up");
        slot.btn.onclick = () => {
          if (!slot.up || won) return;
          slot.up = false;
          clearTimeout(slot.hideTimer);
          slot.btn.classList.remove("is-up");
          helpers.playUrl(SFX("star1"), true);
          const rect = slot.hole.getBoundingClientRect();
          const aRect = arena.getBoundingClientRect();
          addScore(arena, rect.left - aRect.left + rect.width / 2, rect.top - aRect.top + 50, obj);
        };
        slot.hideTimer = setTimeout(() => {
          slot.up = false;
          slot.btn.classList.remove("is-up");
        }, 2100);
        timers.push(slot.hideTimer);
      }

      popRandom();
      const iv = setInterval(popRandom, 950);
      timers.push(iv);
    }

    function renderArena() {
      clearTimers();
      const { t, esc } = helpers;
      const modes = [
        { id: "shooter", label: t("🎯 Bắn Bóng & Bom", "🎯 Bubble Shooter") },
        { id: "balloon", label: t("🎈 Đập Bóng Bay",   "🎈 Balloon Pop") },
        { id: "plane",   label: t("✈️ Bắt Máy Bay",    "✈️ Catch Planes") },
        { id: "cat",     label: t("🐱 Ú Òa Mèo Con",   "🐱 Peek-a-Boo Cat") }
      ];
      const tabs = modes.map((m) => `<button class="k34-btn is-tab${mode === m.id ? " is-active" : ""}" data-pc-mode="${m.id}">${esc(m.label)}</button>`).join("");

      const bgmBtnHtml = `<button class="k34-btn${gameBgmEnabled ? " is-primary" : ""}" id="pc-bgm-btn" data-pc-act="toggle-bgm">${gameBgmEnabled ? esc(t("🎵 Nhạc vui: BẬT", "🎵 Music: ON")) : esc(t("🔇 Nhạc vui: TẮT", "🔇 Music: OFF"))}</button>
        <button class="k34-btn" id="pc-bgm-next" data-pc-act="next-bgm" title="${esc(t("Đổi sang bài nhạc nền vui khác", "Next cheerful melody"))}">⏭️ <span id="pc-bgm-name">🎶 ${esc(currentBgmName())}</span></button>`;

      if (mode === "shooter") {
        container.innerHTML = `<div class="k34-shell">
          <div class="k34-topbar">
            <div class="k34-top-group">${tabs}</div>
            <div class="k34-top-group">
              <span class="k34-badge is-gold" id="pc-score-txt">⭐ 0 ${esc(t("điểm", "pts"))}</span>
              ${bgmBtnHtml}
              <button class="k34-btn" data-pc-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
            </div>
          </div>
          <div id="bs-host"></div>
        </div>`;
        const host = container.querySelector("#bs-host");
        if (host) startBubbleShooter(host);
        startGameBgm(helpers, "shooter");
        speakGuideNow(helpers, helpers.t("Bé ngắm và chạm để bắn nổ các quả bóng cùng hình nhé! Bấm nạp bom để nổ thật to nào!", "Aim and tap to pop matching bubbles! Try the bomb too!"), "pc_shooter");
        return;
      }

      const clouds = mode !== "cat"
        ? `<div class="pc-cloud" style="left:8%;top:12%;width:110px;height:36px"></div>
           <div class="pc-cloud" style="left:46%;top:8%;width:140px;height:44px"></div>
           <div class="pc-cloud" style="left:76%;top:18%;width:100px;height:34px"></div>`
        : "";

      const nextMode = mode === "balloon" ? "plane" : (mode === "plane" ? "cat" : "shooter");
      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🎉 ${esc(t("Bé nhanh tay quá! Hoàn thành xuất sắc!", "Super fast! Awesome job!"))}</h2>
        <div class="k34-top-group">
          <button class="k34-btn" data-pc-act="restart">🔄 ${esc(t("Chơi lại", "Play again"))}</button>
          <button class="k34-btn is-primary" data-pc-mode="${nextMode}">${esc(t("Đổi trò tiếp theo ➡️", "Next Mini-Game ➡️"))}</button>
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">${tabs}</div>
          <div class="k34-top-group">
            <span class="k34-badge is-gold" id="pc-score-txt">⭐ ${score}/${goal}</span>
            ${bgmBtnHtml}
            <button class="k34-btn" data-pc-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>
        <div class="pc-arena is-${mode}" id="pc-arena">
          ${clouds}
          ${overlay}
        </div>
      </div>`;
      startGameBgm(helpers, "arcade");

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((score / goal) * 100)) + "%";

      if (!won) {
        const arena = container.querySelector("#pc-arena");
        if (arena) {
          if (mode === "balloon") {
            startBalloonLoop(arena);
            speakGuideNow(helpers, helpers.t("Bé hãy chạm vào các quả bóng bay nhiều màu nhé!", "Pop the colorful balloons!"), "pc_balloon");
          } else if (mode === "plane") {
            startPlaneLoop(arena);
            speakGuideNow(helpers, helpers.t("Bé chạm bắt những chiếc máy bay đang bay trên trời nhé!", "Tap to catch the flying planes!"), "pc_plane");
          } else {
            startCatLoop(arena);
            speakGuideNow(helpers, helpers.t("Ú òa! Bé chạm nhanh vào bạn mèo và các bạn thú đang thò đầu lên nhé!", "Peek-a-boo! Tap the cute animals popping up!"), "pc_cat");
          }
        }
      }
    }

    container.onclick = (ev) => {
      const mBtn = ev.target.closest("[data-pc-mode]");
      if (mBtn) {
        mode = mBtn.dataset.pcMode;
        score = 0;
        won = false;
        renderArena();
        return;
      }
      const aBtn = ev.target.closest("[data-pc-act]");
      if (aBtn && aBtn.dataset.pcAct === "toggle-bgm") {
        gameBgmEnabled = !gameBgmEnabled;
        if (gameBgmEnabled) startGameBgm(helpers);
        else stopGameBgm();
        const btn = container.querySelector("#pc-bgm-btn");
        if (btn) {
          btn.classList.toggle("is-primary", gameBgmEnabled);
          btn.textContent = gameBgmEnabled ? helpers.t("🎵 Nhạc vui: BẬT", "🎵 Music: ON") : helpers.t("🔇 Nhạc vui: TẮT", "🔇 Music: OFF");
        }
        return;
      }
      if (aBtn && aBtn.dataset.pcAct === "next-bgm") {
        gameBgmEnabled = true;
        const nm = nextGameBgm(helpers);
        const lbl = container.querySelector("#pc-bgm-name");
        if (lbl) lbl.textContent = "🎶 " + nm;
        const btn = container.querySelector("#pc-bgm-btn");
        if (btn) { btn.classList.add("is-primary"); btn.textContent = helpers.t("🎵 Nhạc vui: BẬT", "🎵 Music: ON"); }
        return;
      }
      if (aBtn && aBtn.dataset.pcAct === "restart") {
        score = 0;
        won = false;
        renderArena();
      }
    };

    activeCleanup = () => { alive = false; clearTimers(); container.onclick = null; };
    renderArena();
  }

  // =====================================================================
  // GAME 4: BÀI HÁT THIẾU NHI PHỔ BIẾN (69 BÀI + KARAOKE + ĐÀN CẦU VỒNG)
  // =====================================================================
  const PIANO_KEYS = [
    { pitch: "c1", label: "Đô",  en: "C",  freq: 261.63, color: "#EF4444" },
    { pitch: "d1", label: "Rê",  en: "D",  freq: 293.66, color: "#F97316" },
    { pitch: "e1", label: "Mi",  en: "E",  freq: 329.63, color: "#FACC15" },
    { pitch: "f1", label: "Fa",  en: "F",  freq: 349.23, color: "#22C55E" },
    { pitch: "g1", label: "Sol", en: "G",  freq: 392.00, color: "#06B6D4" },
    { pitch: "a1", label: "La",  en: "A",  freq: 440.00, color: "#3B82F6" },
    { pitch: "b1", label: "Si",  en: "B",  freq: 493.88, color: "#8B5CF6" },
    { pitch: "c2", label: "Đố",  en: "C2", freq: 523.25, color: "#EC4899" },
    { pitch: "d2", label: "Rế",  en: "D2", freq: 587.33, color: "#F43F5E" },
    { pitch: "e2", label: "Mí",  en: "E2", freq: 659.25, color: "#F59E0B" }
  ];
  const PITCH_FREQ = Object.assign(
    Object.fromEntries(PIANO_KEYS.map((k) => [k.pitch, k.freq])),
    { f2: 698.46, g2: 783.99, a2: 880.0, b2: 987.77, b0: 246.94, a0: 220.0, g0: 196.0 }
  );
  let songAudioCtx = null;

  const VALID_MP3_PITCHES = new Set(["c1", "d1", "e1", "f1", "g1", "a1", "b1", "c2", "d2", "e2", "f2", "g2"]);

  // Bộ tổng hợp âm thanh nhạc cụ KHÔNG ĐỘ TRỄ (0ms, luôn kêu to rõ 100% trên iPad/Web/Offline!)
  function playRichInstrumentNote(pitch, inst, durSec) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!songAudioCtx) songAudioCtx = new AudioCtx();
      if (songAudioCtx.state === "suspended") songAudioCtx.resume().catch(() => {});
      const ctx = songAudioCtx;
      const now = ctx.currentTime;
      const freq = PITCH_FREQ[String(pitch || "c1").toLowerCase()] || 392;
      const dur = Math.max(0.32, durSec || 0.48);

      const master = ctx.createGain();
      master.connect(ctx.destination);

      if (inst === "xylo") {
        // Mộc cầm trong trẻo, ngân vang vui tai
        [1, 3.0].forEach((mul, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq * mul, now);
          g.gain.setValueAtTime(idx === 0 ? 0.24 : 0.07, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + (idx === 0 ? dur : 0.14));
          osc.connect(g); g.connect(master);
          osc.start(now); osc.stop(now + dur + 0.04);
        });
      } else if (inst === "guitar") {
        // Guitar dây gảy ấm áp
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        filt.type = "lowpass";
        filt.frequency.setValueAtTime(2200, now);
        filt.frequency.exponentialRampToValueAtTime(420, now + dur);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.18, now + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(filt); filt.connect(g); g.connect(master);
        osc.start(now); osc.stop(now + dur + 0.04);
      } else if (inst === "flute") {
        // Sáo trúc dịu êm có rung nhẹ
        const osc = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibG = ctx.createGain();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        vib.frequency.value = 5.5;
        vibG.gain.value = 3.2;
        vib.connect(vibG); vibG.connect(osc.frequency);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.22, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.15);
        osc.connect(g); g.connect(master);
        osc.start(now); vib.start(now);
        osc.stop(now + dur * 1.2); vib.stop(now + dur * 1.2);
      } else {
        // Đàn Piano hòa âm 3 tầng tròn đầy, rõ nét
        [[1, "triangle", 0.24], [2, "sine", 0.09], [3, "sine", 0.03]].forEach(([mul, wave, vol]) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq * mul, now);
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(vol, now + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0008, now + dur * (mul === 1 ? 1.2 : 0.65));
          osc.connect(g); g.connect(master);
          osc.start(now); osc.stop(now + dur * 1.25);
        });
      }
    } catch (err) {}
  }

  function synthNote(pitch, durSec) {
    playRichInstrumentNote(pitch, "piano", durSec);
  }

  function parseSongTokens(song) {
    const rawNotes = String(song.notes || "").trim().split(/\s+/).filter(Boolean);
    const notes = rawNotes.map((tok) => {
      const m = tok.match(/^(\d+)([a-g][0-3]?)$/i);
      if (!m) return { dur: 2, pitch: "c1", raw: tok };
      return { dur: Math.max(1, Math.min(8, Number(m[1]))), pitch: m[2].toLowerCase(), raw: tok };
    });
    const rawWords = String(song.lyric || "").trim().split(/\s+/).filter(Boolean).map((w) => w.replace(/_/g, " "));
    return { notes, words: rawWords };
  }

  function mountSongs(container, helpers) {
    cleanup();
    const allSongs = Array.isArray(window.KIDPLUS_SONGS_DATA) ? window.KIDPLUS_SONGS_DATA : [];
    let filter = "all"; // all | vi | en
    let query = "";
    let selectedIdx = 0;
    let instrument = "piano"; // piano | xylo | guitar | flute
    let playMode = "listen";  // listen | play-along
    let slowTempo = true;
    let playing = false;
    let stepIdx = 0;
    let timerId = 0;
    let litPitch = "";

    function filteredSongs() {
      const q = query.trim().toLowerCase();
      return allSongs.map((s, origIdx) => ({ s, origIdx })).filter(({ s }) => {
        if (filter === "hot" && !s.hot && !BGM_FAV_NAMES.includes(s.name)) return false;
        if ((filter === "vi" || filter === "en") && s.lang !== filter) return false;
        if (q && !s.name.toLowerCase().includes(q) && !s.lyric.toLowerCase().includes(q)) return false;
        return true;
      });
    }

    function stopPlayback() {
      playing = false;
      if (timerId) { clearTimeout(timerId); timerId = 0; }
      litPitch = "";
    }

    function playNoteSound(noteObj) {
      if (!helpers.soundOn()) return;
      const dur = noteObj.dur || 2;
      const pitch = noteObj.pitch || "c1";
      // Ưu tiên phát file nhạc cụ thật của KIDPlus, dự phòng synth nếu file thời lượng không có
      const fileDur = instrument === "xylo" ? 2 : Math.min(4, dur);
      const rel = `/content/amnhac/tu-lieu/sounds/effect/music/${instrument}_${fileDur}${pitch}.mp3`;
      const a = helpers.playUrl(rel, true);
      if (a) a.onerror = () => synthNote(pitch, dur * 0.22);
      else synthNote(pitch, dur * 0.22);
    }

    const SONG_ACCENTS = [
      { bg: "#FFE4E6", accent: "#F43F5E" },
      { bg: "#FEF3C7", accent: "#F59E0B" },
      { bg: "#DCFCE7", accent: "#22C55E" },
      { bg: "#E0F2FE", accent: "#0EA5E9" },
      { bg: "#F3E8FF", accent: "#A855F7" },
      { bg: "#FFEDD5", accent: "#F97316" }
    ];

    function getSongVisual(song, idx) {
      const n = String((song && song.name) || "").toLowerCase();
      const pal = SONG_ACCENTS[idx % SONG_ACCENTS.length];
      let icon = ["🎵", "🎶", "🎤", "🌟", "🎹", "🎸"][idx % 6];
      let mascot = BANK.animals[idx % BANK.animals.length];
      let buddy = BANK.animals[(idx + 3) % BANK.animals.length];
      if (/bống|cá vàng|cá|shark/.test(n)) { icon = "🐟"; mascot = BANK.ocean[4]; buddy = BANK.ocean[0]; }
      else if (/vi khuẩn|rửa tay|xà phòng/.test(n)) { icon = "💧"; mascot = BANK.animals[7]; buddy = BANK.animals[9]; }
      else if (/răng|sâu răng/.test(n)) { icon = "😁"; mascot = BANK.animals[8]; buddy = BANK.animals[1]; }
      else if (/vịt|cò|chim|gà/.test(n)) { icon = "🦆"; mascot = BANK.animals[2]; buddy = BANK.animals[0]; }
      else if (/mèo/.test(n)) { icon = "🐱"; mascot = BANK.animals[0]; buddy = BANK.animals[7]; }
      else if (/bướm/.test(n)) { icon = "🦋"; mascot = BANK.animals[7]; buddy = BANK.animals[2]; }
      else if (/heo|lợn/.test(n)) { icon = "🐷"; mascot = BANK.animals[3]; buddy = BANK.animals[4]; }
      else if (/voi|sư tử|gấu|thằn lằn|ếch|cóc/.test(n)) { icon = "🐘"; mascot = BANK.animals[5]; buddy = BANK.animals[6]; }
      else if (/xe|bus|đèn đỏ|tàu|ô tô/.test(n)) { icon = "🚌"; mascot = BANK.vehicles[1]; buddy = BANK.vehicles[0]; }
      else if (/birthday|sinh nhật|bụng đói/.test(n)) { icon = "🎂"; mascot = BANK.toys[0]; buddy = BANK.fruits[2]; }
      else if (/star|sao|trăng|mặt trời|mưa/.test(n)) { icon = "⭐"; mascot = BANK.animals[9]; buddy = BANK.toys[2]; }
      else if (/thể dục|sáng|trường|mẫu giáo|lên ba|mẹ|ba|gia đình/.test(n)) { icon = "🌈"; mascot = BANK.animals[1]; buddy = BANK.animals[0]; }
      else if (/abc|number|finger|head/.test(n)) { icon = "🔤"; mascot = BANK.toys[5]; buddy = BANK.animals[9]; }
      return { icon, bg: pal.bg, accent: pal.accent, mascot, buddy };
    }

    function highlightOnly(curIdx, pitch) {
      litPitch = pitch;
      const wordsWrap = container.querySelector("#sg-karaoke-box");
      if (wordsWrap) {
        wordsWrap.querySelectorAll(".sg-word").forEach((el, i) => {
          el.classList.toggle("is-past", i < curIdx);
          el.classList.toggle("is-now", i === curIdx);
        });
      }
      const piano = container.querySelector("#sg-piano");
      if (piano) {
        const song = allSongs[selectedIdx];
        const parsed = song ? parseSongTokens(song) : { notes: [] };
        const nextNote = playMode === "play-along" && parsed.notes[stepIdx] ? parsed.notes[stepIdx].pitch : "";
        piano.querySelectorAll(".sg-key").forEach((btn) => {
          const p = btn.dataset.sgPitch;
          btn.classList.toggle("is-lit", p === litPitch);
          btn.classList.toggle("is-next-target", playMode === "play-along" && p === nextNote);
        });
        const fill = container.querySelector("#sg-prog-fill");
        if (fill && parsed.notes.length) {
          fill.style.width = Math.min(100, Math.round((stepIdx / parsed.notes.length) * 100)) + "%";
        }
      }
      const eq = container.querySelector("#sg-beat-dots");
      if (eq) {
        eq.querySelectorAll("i").forEach((dot, idx) => {
          dot.classList.toggle("is-pop", (stepIdx + idx) % 4 === 0);
        });
      }
    }

    function runAutoStep() {
      const song = allSongs[selectedIdx];
      if (!playing || !song) return;
      const { notes, words } = parseSongTokens(song);
      if (stepIdx >= notes.length) {
        stopPlayback();
        markLevelDone(helpers.activeId, "kids34_songs", song.name);
        helpers.onPackProgress("kids34_songs", doneLevelCount(helpers.activeId, "kids34_songs"), 10);
        helpers.playUrl(SFX("hooray"), true);
        draw();
        return;
      }
      const curNote = notes[stepIdx];
      const wordIdx = words.length ? Math.min(words.length - 1, Math.floor((stepIdx / Math.max(1, notes.length)) * words.length)) : -1;
      playNoteSound(curNote);
      if (helpers.soundOn()) playCheerfulSynthBeat(curNote.pitch, Math.max(0.2, curNote.dur * 0.2), stepIdx);
      highlightOnly(wordIdx, curNote.pitch);

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round(((stepIdx + 1) / Math.max(1, notes.length)) * 100)) + "%";

      const unitMs = slowTempo ? 245 : 185;
      stepIdx += 1;
      timerId = setTimeout(runAutoStep, Math.max(180, curNote.dur * unitMs));
    }

    function draw() {
      const { t, esc, assetUrl, activeId } = helpers;
      const list = filteredSongs();
      const song = allSongs[selectedIdx] || allSongs[0];
      if (!song) {
        container.innerHTML = `<div class="panel"><p>${esc(t("Chưa có dữ liệu bài hát.", "No songs loaded."))}</p></div>`;
        return;
      }
      const { notes, words } = parseSongTokens(song);
      const nextTargetPitch = playMode === "play-along" && notes[stepIdx] ? notes[stepIdx].pitch : "";
      const curVis = getSongVisual(song, selectedIdx);
      const progPct = notes.length ? Math.min(100, Math.round((stepIdx / notes.length) * 100)) : 0;

      const listHtml = list.map(({ s, origIdx }) => {
        const done = isLevelDone(activeId, "kids34_songs", s.name);
        const isCur = origIdx === selectedIdx;
        const isHot = !!(s.hot || BGM_FAV_NAMES.includes(s.name));
        const vis = getSongVisual(s, origIdx);
        return `<button class="sg-song-item${isCur ? " is-active" : ""}" style="--sg-ib:${vis.bg};--sg-ac:${vis.accent}" data-sg-song="${origIdx}">
          <span class="sg-song-ico">${vis.icon}</span>
          <span class="sg-song-meta">
            <span class="sg-song-title">${esc(s.name)}</span>
            <span class="sg-song-sub">${isHot ? `<em class="sg-hot-pill">🔥 HOT</em>` : ""}${done ? `<em class="sg-done-pill">⭐ Đã hát</em>` : `<em class="sg-lang-pill">${s.lang === "en" ? "🇬🇧 EN" : "🇻🇳 VI"}</em>`}</span>
          </span>
          ${isCur && playing ? `<span class="sg-mini-eq"><i></i><i></i><i></i></span>` : `<span class="sg-song-playdot">${isCur ? "🎵" : "▶"}</span>`}
        </button>`;
      }).join("");

      const activeWordIdx = words.length && stepIdx > 0
        ? Math.min(words.length - 1, Math.floor(((stepIdx - (playing ? 1 : 0)) / Math.max(1, notes.length)) * words.length))
        : (playMode === "play-along" ? 0 : -1);

      const wordsHtml = words.map((w, i) => {
        const cls = ["sg-word", i < activeWordIdx ? "is-past" : "", i === activeWordIdx ? "is-now" : ""].filter(Boolean).join(" ");
        return `<span class="${cls}">${esc(w)}</span>`;
      }).join("");

      const instButtons = [
        ["piano", "🎹 Piano"],
        ["xylo",  "🪵 Mộc cầm"],
        ["guitar","🎸 Guitar"],
        ["flute", "🪈 Sáo"]
      ].map(([k, lbl]) => `<button class="sg-inst-pill${instrument === k ? " is-active" : ""}" data-sg-inst="${k}">${lbl}</button>`).join("");

      const keysHtml = PIANO_KEYS.map((k) => {
        const cls = ["sg-key", litPitch === k.pitch ? "is-lit" : "", nextTargetPitch === k.pitch ? "is-next-target" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" style="--kcol:${k.color}" data-sg-pitch="${k.pitch}">
          ${nextTargetPitch === k.pitch ? `<span class="sg-key-star">⭐</span>` : ""}
          <span class="sg-key-cap">${esc(t(k.label, k.en))}</span>
        </button>`;
      }).join("");

      container.innerHTML = `<div class="k34-shell sg-concert-shell">
        <div class="k34-topbar sg-topbar">
          <div class="k34-top-group">
            <span class="k34-badge is-music-title">🎤 ${esc(t("Sân Khấu Âm Nhạc Thiếu Nhi (" + allSongs.length + " bài)", "Kids Music Concert (" + allSongs.length + " Songs)"))}</span>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn is-tab${playMode === "listen" ? " is-active" : ""}" data-sg-mode="listen">🎤 ${esc(t("Nghe & Hát Karaoke", "Sing Along"))}</button>
            <button class="k34-btn is-tab${playMode === "play-along" ? " is-active" : ""}" data-sg-mode="play-along">🎹 ${esc(t("Bé Đánh Đàn Theo Đèn", "Follow-Light Piano"))}</button>
          </div>
        </div>

        <div class="sg-layout">
          <aside class="sg-sidebar">
            <div class="sg-sidebar-head">
              <span>📚 ${esc(t("Tuyển Tập Bài Hát", "Songbook"))}</span>
              <b>${list.length} ${esc(t("bài", "songs"))}</b>
            </div>
            <div class="sg-filter-row">
              <button class="sg-filter-btn${filter === "all" ? " is-active" : ""}" data-sg-filter="all">🌟 ${esc(t("Tất cả", "All"))}</button>
              <button class="sg-filter-btn is-hot${filter === "hot" ? " is-active" : ""}" data-sg-filter="hot">🔥 Hot</button>
              <button class="sg-filter-btn${filter === "vi" ? " is-active" : ""}" data-sg-filter="vi">🇻🇳 Việt</button>
              <button class="sg-filter-btn${filter === "en" ? " is-active" : ""}" data-sg-filter="en">🇬🇧 Anh</button>
            </div>
            <div class="sg-search-wrap">
              <span class="sg-search-ico">🔍</span>
              <input class="sg-search" id="sg-search" value="${esc(query)}" placeholder="${esc(t("Tìm Bống Bống Bang Bang, Vi Khuẩn...", "Search song..."))}">
            </div>
            <div class="sg-list">${listHtml || `<p style="text-align:center;color:#64748b;font-size:13px;padding:16px 6px">${esc(t("Không thấy bài phù hợp", "No matching songs"))}</p>`}</div>
          </aside>

          <div class="sg-player">
            <div class="sg-stage-hero${playing ? " is-playing" : ""}">
              <div class="sg-bunting" aria-hidden="true">
                <i style="--bc:#F43F5E"></i><i style="--bc:#FACC15"></i><i style="--bc:#22C55E"></i><i style="--bc:#38BDF8"></i><i style="--bc:#A855F7"></i><i style="--bc:#FB923C"></i><i style="--bc:#EC4899"></i><i style="--bc:#2DD4BF"></i>
              </div>
              <div class="sg-float-notes" aria-hidden="true"><span>🎵</span><span>🎶</span><span>✨</span><span>⭐</span></div>

              <div class="sg-mascot-col is-left">
                <div class="sg-mascot-ring"><img src="${assetUrl(curVis.mascot.img)}" alt=""></div>
              </div>

              <div class="sg-stage-center">
                <div class="sg-song-kicker">${curVis.icon} ${song.lang === "en" ? esc(t("Bài hát Tiếng Anh", "English Song")) : esc(t("Bài hát Thiếu Nhi Việt Nam", "Vietnamese Kids Song"))}${(song.hot || BGM_FAV_NAMES.includes(song.name)) ? " · 🔥 HOT" : ""}</div>
                <h2 class="sg-stage-title">${esc(song.name)}</h2>
                <div class="sg-prog-track"><div class="sg-prog-fill" id="sg-prog-fill" style="width:${progPct}%"></div></div>
                <div class="sg-controls">
                  ${playMode === "listen"
                    ? `<button class="sg-hero-play${playing ? " is-pause" : ""}" data-sg-act="toggle-play">${playing ? esc(t("⏸️ Tạm dừng", "⏸️ Pause")) : esc(t("▶️ Hát Ngay!", "▶️ Play & Sing!"))}</button>`
                    : `<span class="sg-follow-pill">✨ ${esc(t("Bấm phím có ngôi sao ⭐!", "Tap the ⭐ key!"))} (${stepIdx}/${notes.length})</span>`}
                  <button class="sg-mini-btn" data-sg-act="read-lyric" title="${esc(t("Đọc lời bài hát", "Read lyrics"))}">🗣️ ${esc(t("Đọc lời", "Read"))}</button>
                  <button class="sg-mini-btn" data-sg-act="tempo">${slowTempo ? esc(t("🐢 Chậm", "🐢 Slow")) : esc(t("🐇 Vừa", "🐇 Normal"))}</button>
                  <button class="sg-mini-btn" data-sg-act="restart">🔄 ${esc(t("Từ đầu", "Reset"))}</button>
                </div>
              </div>

              <div class="sg-mascot-col is-right">
                <div class="sg-mascot-ring"><img src="${assetUrl(curVis.buddy.img)}" alt=""></div>
              </div>
            </div>

            <div class="sg-karaoke-shell">
              <div class="sg-karaoke-head">
                <span>🎤 ${esc(t("Lời bài hát Karaoke", "Sing-Along Lyrics"))}</span>
                <span class="sg-beat-dots" id="sg-beat-dots"><i></i><i></i><i></i><i></i><i></i><i></i></span>
              </div>
              <div class="sg-karaoke-box" id="sg-karaoke-box">${wordsHtml}</div>
            </div>

            <div class="sg-piano-deck">
              <div class="sg-deck-bar">
                <span class="sg-deck-title">🎹 ${esc(t("Đàn Cầu Vồng Của Bé", "Rainbow Toy Piano"))}</span>
                <div class="sg-inst-row">${instButtons}</div>
              </div>
              <div class="sg-piano" id="sg-piano">${keysHtml}</div>
            </div>
          </div>
        </div>
      </div>`;

      const inp = container.querySelector("#sg-search");
      if (inp) {
        inp.oninput = () => {
          query = inp.value;
          const pos = inp.selectionStart;
          draw();
          const inp2 = container.querySelector("#sg-search");
          if (inp2) { inp2.focus(); try { inp2.setSelectionRange(pos, pos); } catch (err) {} }
        };
      }
    }

    container.onclick = (ev) => {
      const fBtn = ev.target.closest("[data-sg-filter]");
      if (fBtn) { filter = fBtn.dataset.sgFilter; draw(); return; }
      const sBtn = ev.target.closest("[data-sg-song]");
      if (sBtn) {
        stopPlayback();
        selectedIdx = Number(sBtn.dataset.sgSong) || 0;
        stepIdx = 0;
        draw();
        return;
      }
      const iBtn = ev.target.closest("[data-sg-inst]");
      if (iBtn) { instrument = iBtn.dataset.sgInst; draw(); return; }
      const mBtn = ev.target.closest("[data-sg-mode]");
      if (mBtn) {
        stopPlayback();
        playMode = mBtn.dataset.sgMode;
        stepIdx = 0;
        draw();
        if (playMode === "play-along") {
          speakGuideNow(helpers, helpers.t("Bé hãy bấm vào phím đàn đang có ngôi sao phát sáng nhé!", "Tap the piano key with the glowing star!"), "sg_playalong");
        }
        return;
      }
      const kBtn = ev.target.closest("[data-sg-pitch]");
      if (kBtn) {
        const pitch = kBtn.dataset.sgPitch;
        const song = allSongs[selectedIdx];
        const parsed = song ? parseSongTokens(song) : { notes: [], words: [] };
        playNoteSound({ dur: 2, pitch });
        if (playMode === "play-along" && parsed.notes[stepIdx]) {
          const target = parsed.notes[stepIdx];
          if (target.pitch === pitch || !PIANO_KEYS.some((pk) => pk.pitch === target.pitch)) {
            stepIdx += 1;
            const wIdx = parsed.words.length ? Math.min(parsed.words.length - 1, Math.floor((stepIdx / Math.max(1, parsed.notes.length)) * parsed.words.length)) : -1;
            if (stepIdx >= parsed.notes.length) {
              markLevelDone(helpers.activeId, "kids34_songs", song.name);
              helpers.onPackProgress("kids34_songs", doneLevelCount(helpers.activeId, "kids34_songs"), 10);
              helpers.playUrl(SFX("hooray"), true);
              stepIdx = 0;
              draw();
              return;
            }
            highlightOnly(wIdx, pitch);
            const progBadge = container.querySelector(".sg-follow-pill");
            if (progBadge) progBadge.textContent = `✨ ${helpers.t("Bấm phím có ngôi sao ⭐!", "Tap the ⭐ key!")} (${stepIdx}/${parsed.notes.length})`;
            setTimeout(() => highlightOnly(wIdx, ""), 220);
            return;
          }
        }
        highlightOnly(-1, pitch);
        setTimeout(() => highlightOnly(-1, ""), 220);
        return;
      }
      const aBtn = ev.target.closest("[data-sg-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.sgAct;
      const song = allSongs[selectedIdx];
      if (act === "toggle-play") {
        if (playing) { stopPlayback(); draw(); }
        else {
          const { notes } = parseSongTokens(song);
          if (stepIdx >= notes.length) stepIdx = 0;
          playing = true;
          draw();
          runAutoStep();
        }
      } else if (act === "read-lyric" && song) {
        stopPlayback();
        helpers.speak(song.lyric.replace(/_/g, " "));
      } else if (act === "tempo") {
        slowTempo = !slowTempo;
        draw();
      } else if (act === "restart") {
        stopPlayback();
        stepIdx = 0;
        draw();
      }
    };

    activeCleanup = () => { stopPlayback(); container.onclick = null; };
    draw();
  }

  // =====================================================================
  // GAME 5: ĐÀN PIANO THEO NHẠC (100 BÀI · SÂN KHẤU ÁNH SAO + ĐÀN 3D CẦU VỒNG)
  // =====================================================================
  const PR_LANES = [
    { lane: 0, pitch: "c1", label: "Đô",  kb: "A", color: "#EF4444", light: "#FCA5A5" },
    { lane: 1, pitch: "d1", label: "Rê",  kb: "S", color: "#F97316", light: "#FDBA74" },
    { lane: 2, pitch: "e1", label: "Mi",  kb: "D", color: "#EAB308", light: "#FEF08A" },
    { lane: 3, pitch: "f1", label: "Fa",  kb: "F", color: "#22C55E", light: "#86EFAC" },
    { lane: 4, pitch: "g1", label: "Sol", kb: "G", color: "#06B6D4", light: "#67E8F9" },
    { lane: 5, pitch: "a1", label: "La",  kb: "H", color: "#3B82F6", light: "#93C5FD" },
    { lane: 6, pitch: "b1", label: "Si",  kb: "J", color: "#8B5CF6", light: "#C4B5FD" },
    { lane: 7, pitch: "c2", label: "Đố",  kb: "K", color: "#EC4899", light: "#F9A8D4" }
  ];

  function pitchToLane(pitch) {
    const p = String(pitch || "c1").toLowerCase();
    const map = { c1: 0, d1: 1, e1: 2, f1: 3, g1: 4, a1: 5, b1: 6, c2: 7, d2: 1, e2: 2, f2: 3, g2: 4, a2: 5, b2: 6 };
    return map[p] !== undefined ? map[p] : 0;
  }

  function mountPianoRhythm(container, helpers) {
    cleanup();
    const allSongs = Array.isArray(window.KIDPLUS_SONGS_DATA) ? window.KIDPLUS_SONGS_DATA : [];
    const hotNames = new Set([
      "Bống Bống Bang Bang", "Rửa Tay Diệt Vi Khuẩn", "Đánh Răng Diệt Sâu Răng",
      "Chú Voi Con Ở Bản Đôn", "Con Cào Cào", "Bà Còng Đi Chợ Trời Mưa",
      "Rồng Rắn Lên Mây", "Ba Ngọn Nến Lung Linh", "Vườn Cổ Tích", "Cả Tuần Đều Ngoan",
      "Con Cò Bé Bé", "Hai Con Thằn Lằn Con", "Kìa Con Bướm Vàng", "Con Heo Đất",
      "Tập Thể Dục Buổi Sáng", "Đèn Đỏ Dừng Lại (Giao Thông)", "Chiếc Bụng Đói",
      "Chúc Mừng Sinh Nhật", "Một con vịt", "Cháu lên ba", "Cá vàng bơi", "Cháu yêu bà",
      "Cả nhà thương nhau", "Rửa mặt như mèo", "Cô và mẹ", "Mẹ đi vắng", "Chú ếch con",
      "Đàn gà con", "Bắc Kim Thang", "Twinkle twinkle little star", "Alphabet song",
      "Baby shark", "Happy Birthday To You", "Head, Shoulders, Knees and Toes",
      "Old MacDonald Had a Farm", "The wheels on the bus", "Five little ducks",
      "Jingle bells", "Mary had a little lamb", "Skip to My Lou", "Five Little Speckled Frogs"
    ]);
    // Toàn bộ 100 bài hát chia thành 3 nhóm rõ ràng (Hot trước, rồi Việt Nam, rồi Tiếng Anh!)
    const hotGroup = [];
    const viGroup = [];
    const enGroup = [];
    allSongs.forEach((s) => {
      if (!s) return;
      if (s.hot || hotNames.has(s.name)) hotGroup.push(s);
      else if (s.lang === "en") enGroup.push(s);
      else viGroup.push(s);
    });
    const playlist = [...hotGroup, ...viGroup, ...enGroup];

    let songIdx = 0;
    let instrument = "piano";
    let pianoDiff = "easy"; // "easy" (chờ bé bấm) | "med" (nhịp êm) | "hard" (nhịp nhanh)
    let alive = true;
    let rafId = 0;
    let won = false;
    let score = 0;
    let combo = 0;
    let nextIdx = 0;
    let songClock = 0;
    let lastTs = 0;
    let particles = [];
    let ripples = [];
    let cheerFx = [];
    let notesPlan = [];
    let songWords = [];

    const bgStars = Array.from({ length: 44 }, (_, i) => ({
      x: (i * 137 + 29) % 960,
      y: (i * 71 + 17) % 270,
      r: 1.4 + (i % 3) * 1.1,
      phase: i * 0.65
    }));

    function buildPlan() {
      const song = playlist[songIdx] || playlist[0];
      if (!song) { notesPlan = []; songWords = []; return; }
      const { notes, words } = parseSongTokens(song);
      songWords = words;
      let acc = 1.6;
      notesPlan = notes.map((n, i) => {
        const lane = pitchToLane(n.pitch);
        const w = words.length ? words[Math.min(words.length - 1, Math.floor((i / Math.max(1, notes.length)) * words.length))] : "";
        const obj = { idx: i, lane, pitch: n.pitch, dur: n.dur, beatAt: acc, word: w, hit: false };
        acc += Math.max(1.25, n.dur * 0.65);
        return obj;
      });
      nextIdx = 0;
      score = 0;
      combo = 0;
      songClock = 0;
      lastTs = 0;
      won = false;
      particles = [];
      ripples = [];
      cheerFx = [];
    }

    function playLaneSound(laneIdx, pitchOverride) {
      if (!helpers.soundOn()) return;
      const rawPitch = String(pitchOverride || PR_LANES[laneIdx].pitch).toLowerCase();
      // Luôn phát âm nhạc cụ tổng hợp ngay lập tức (0ms, không bao giờ mất tiếng trên iPad/Web!)
      playRichInstrumentNote(rawPitch, instrument, 0.55);
      // Kèm thêm tiếng thu âm mẫu nếu pitch có thật trong kho (0 lỗi 404!)
      if (VALID_MP3_PITCHES.has(rawPitch)) {
        const rel = `/content/amnhac/tu-lieu/sounds/effect/music/${instrument}_2${rawPitch}.mp3`;
        helpers.playUrl(rel, true);
      }
    }

    function burstAtLane(laneIdx, canvas, wordLabel) {
      const w = canvas ? canvas.width : 960;
      const h = canvas ? canvas.height : 320;
      const cx = ((laneIdx + 0.5) / 8) * w;
      const cy = h - 38;
      const col = PR_LANES[laneIdx].color;
      ripples.push({ x: cx, y: cy, r: 16, maxR: 72, color: col, life: 1 });
      for (let i = 0; i < 20; i++) {
        const ang = -Math.PI + Math.random() * Math.PI;
        const spd = 2.4 + Math.random() * 5.8;
        particles.push({
          x: cx + (Math.random() - 0.5) * 28,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.8,
          r: 3.5 + Math.random() * 5.5,
          color: i % 3 === 0 ? "#FEF08A" : (i % 3 === 1 ? "#FFFFFF" : col),
          life: 1
        });
      }
      if (wordLabel) {
        cheerFx.push({ x: cx, y: cy - 22, text: wordLabel, color: "#FEF08A", life: 1 });
      }
    }

    function pressLane(laneIdx) {
      if (won) return;
      const keyBtn = container.querySelector(`.pr-key[data-pr-lane="${laneIdx}"]`);
      if (keyBtn) {
        keyBtn.classList.add("is-hit");
        setTimeout(() => keyBtn.classList.remove("is-hit"), 160);
      }

      const canvas = container.querySelector("#pr-canvas");
      const cur = notesPlan[nextIdx];
      if (cur && cur.lane === laneIdx && (cur.beatAt - songClock) <= 2.8) {
        cur.hit = true;
        playLaneSound(laneIdx, cur.pitch);
        score += 1;
        combo += 1;
        const cheerWords = ["✨ Hay quá!", "🌟 Giỏi quá!", "🎵 Tuyệt vời!", "💖 Xịn sò!"];
        const floatTxt = combo > 0 && combo % 5 === 0 ? `🔥 Chuỗi x${combo}!` : (cur.word ? `♪ ${cur.word}` : cheerWords[score % cheerWords.length]);
        burstAtLane(laneIdx, canvas, floatTxt);
        nextIdx += 1;

        const mascot = container.querySelector("#pr-mascot-ring");
        if (mascot) {
          mascot.classList.remove("is-hop");
          void mascot.offsetWidth;
          mascot.classList.add("is-hop");
        }
        const banner = container.querySelector("#pr-lyric-banner");
        if (banner && cur.word) banner.textContent = `🎤 ${cur.word} ♪`;
        const comboEl = container.querySelector("#pr-combo-pill");
        if (comboEl) comboEl.textContent = `🔥 Chuỗi x${combo}`;
        const scoreBadge = container.querySelector("#pr-score-badge");
        if (scoreBadge) scoreBadge.textContent = `⭐ ${score}/${notesPlan.length}`;
        const progFill = container.querySelector("#pr-prog-fill");
        if (progFill) progFill.style.width = Math.min(100, Math.round((nextIdx / Math.max(1, notesPlan.length)) * 100)) + "%";
        const bar = document.querySelector(".ks-progress i");
        if (bar) bar.style.width = Math.min(100, Math.round((nextIdx / Math.max(1, notesPlan.length)) * 100)) + "%";

        if (nextIdx >= notesPlan.length) {
          won = true;
          const song = playlist[songIdx];
          markLevelDone(helpers.activeId, "kids34_piano_rhythm", song ? song.name : songIdx);
          helpers.onPackProgress("kids34_piano_rhythm", doneLevelCount(helpers.activeId, "kids34_piano_rhythm"), 10);
          helpers.playUrl(SFX("hooray"), true);
          renderUI();
        } else {
          updateTargetKeyGlow();
        }
      } else {
        playLaneSound(laneIdx);
        burstAtLane(laneIdx, canvas, "");
      }
    }

    function updateTargetKeyGlow() {
      const cur = notesPlan[nextIdx];
      const targetLane = cur ? cur.lane : -1;
      container.querySelectorAll(".pr-key").forEach((btn) => {
        const active = !won && Number(btn.dataset.prLane) === targetLane;
        btn.classList.toggle("is-target", active);
        const st = btn.querySelector(".pr-key-star");
        if (st) st.style.opacity = active ? "1" : "0";
      });
    }

    function startLoop() {
      const canvas = container.querySelector("#pr-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const W = canvas.width;
      const H = canvas.height;
      const HIT_Y = H - 38;
      const PX_PER_BEAT = 72;

      function tick(ts) {
        if (!alive) return;
        const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
        lastTs = ts;
        const tNow = ts || 0;

        if (!won && notesPlan.length) {
          const speedBeats = pianoDiff === "hard" ? 2.35 : (pianoDiff === "med" ? 1.45 : 2.1);
          const cur = notesPlan[nextIdx];
          if (pianoDiff === "easy" && cur) {
            if (songClock < cur.beatAt) {
              songClock = Math.min(cur.beatAt, songClock + dt * speedBeats);
            }
          } else {
            songClock += dt * speedBeats;
            while (notesPlan[nextIdx] && (songClock - notesPlan[nextIdx].beatAt) > 1.2) {
              nextIdx += 1;
              combo = 0;
              updateTargetKeyGlow();
              if (nextIdx >= notesPlan.length) {
                won = true;
                helpers.playUrl(SFX("hooray"), true);
                renderUI();
                return;
              }
            }
          }
        }

        // 1. Bối cảnh sân khấu Piano cổ tích pastel sang trọng (dải trời hoàng hôn mơ mộng + hạt sáng bokeh)
        const bgG = ctx.createLinearGradient(0, 0, 0, H);
        bgG.addColorStop(0, "#1E1B4B");
        bgG.addColorStop(0.32, "#3B2F7E");
        bgG.addColorStop(0.68, "#7C3AED");
        bgG.addColorStop(1, "#EC4899");
        ctx.fillStyle = bgG;
        ctx.fillRect(0, 0, W, H);

        // Ánh đèn sân khấu tỏa ấm áp phía trên
        const stageGlow = ctx.createRadialGradient(W * 0.5, 0, 20, W * 0.5, 40, W * 0.62);
        stageGlow.addColorStop(0, "rgba(254, 240, 138, 0.34)");
        stageGlow.addColorStop(0.55, "rgba(244, 114, 182, 0.14)");
        stageGlow.addColorStop(1, "rgba(30, 27, 75, 0)");
        ctx.fillStyle = stageGlow;
        ctx.fillRect(0, 0, W, H);

        // Hạt sáng bokeh & nốt nhạc bay lơ lửng dịu dàng
        for (let bi = 0; bi < 14; bi++) {
          const bx = ((bi * 97 + tNow * 0.012 * (bi % 2 ? 1 : -0.7)) % (W + 40) + W + 40) % (W + 40) - 20;
          const by = 24 + ((bi * 53) % (H - 70)) + Math.sin(tNow * 0.002 + bi) * 8;
          const br = 6 + (bi % 4) * 5;
          const alpha = 0.14 + 0.14 * Math.sin(tNow * 0.003 + bi * 1.3);
          ctx.fillStyle = bi % 3 === 0 ? `rgba(254, 240, 138, ${alpha.toFixed(2)})` : `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        }

        // 2. 8 làn đàn thủy tinh lung linh khớp tuyệt đối với 8 phím đàn bên dưới
        const laneW = W / 8;
        const targetLane = (!won && notesPlan[nextIdx]) ? notesPlan[nextIdx].lane : -1;
        for (let i = 0; i < 8; i++) {
          const x = i * laneW;
          if (i === targetLane) {
            const spot = ctx.createLinearGradient(x, 0, x, H);
            spot.addColorStop(0, PR_LANES[i].color + "08");
            spot.addColorStop(0.55, PR_LANES[i].color + "36");
            spot.addColorStop(1, PR_LANES[i].color + "88");
            ctx.fillStyle = spot;
            ctx.fillRect(x, 0, laneW, H);
          } else {
            ctx.fillStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)";
            ctx.fillRect(x, 0, laneW, H);
          }
          ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();

          // Vòng ánh sáng đích phát sáng trực tiếp ngay trên đỉnh phím đàn
          const cx = x + laneW / 2;
          ctx.save();
          if (i === targetLane) {
            ctx.shadowColor = PR_LANES[i].color;
            ctx.shadowBlur = 22;
          }
          ctx.fillStyle = i === targetLane ? PR_LANES[i].color : "rgba(255, 255, 255, 0.16)";
          ctx.strokeStyle = i === targetLane ? "#FEF08A" : "rgba(255, 255, 255, 0.42)";
          ctx.lineWidth = i === targetLane ? 3.5 : 2;
          ctx.beginPath(); ctx.ellipse(cx, HIT_Y, laneW * 0.34, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (i === targetLane) {
            const bob = Math.sin(tNow * 0.011) * 5;
            ctx.shadowBlur = 0;
            ctx.font = "900 20px system-ui";
            ctx.textAlign = "center";
            ctx.fillStyle = "#FEF08A";
            ctx.fillText("⬇", cx, HIT_Y + 6 + bob * 0.35);
          }
          ctx.restore();
        }

        // Vạch ánh sáng cầu vồng mảnh mượt ngang vạch chạm phím
        const barG = ctx.createLinearGradient(0, HIT_Y, W, HIT_Y);
        barG.addColorStop(0, "#FB7185"); barG.addColorStop(0.25, "#FACC15"); barG.addColorStop(0.5, "#4ADE80"); barG.addColorStop(0.75, "#38BDF8"); barG.addColorStop(1, "#F472B6");
        ctx.strokeStyle = barG;
        ctx.lineWidth = 3.5;
        ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.moveTo(0, HIT_Y); ctx.lineTo(W, HIT_Y); ctx.stroke();
        ctx.globalAlpha = 1;

        // 3. Viên ngọc nốt nhạc 3D pha lê phát sáng rơi mượt xuống đúng phím đàn
        const pulse = 1 + 0.08 * Math.sin(tNow * 0.011);
        for (let i = nextIdx; i < notesPlan.length; i++) {
          const n = notesPlan[i];
          if (n.hit) continue;
          const dyBeats = n.beatAt - songClock;
          const cy = HIT_Y - dyBeats * PX_PER_BEAT;
          if (cy < -85) break;
          if (cy > H + 70) continue;

          const laneObj = PR_LANES[n.lane];
          const cx = (n.lane + 0.5) * laneW;
          const isCurrent = i === nextIdx;
          const scale = isCurrent && dyBeats <= 0.28 ? pulse : 1;
          const bw = (laneW - 18) * scale;
          const bh = 62 * scale;
          const rx = cx - bw / 2;
          const ry = cy - bh / 2;

          ctx.save();
          // Vệt đuôi ánh sáng sao băng phía trên viên nốt nhạc
          const trailG = ctx.createLinearGradient(cx, ry - 44, cx, ry);
          trailG.addColorStop(0, laneObj.color + "00");
          trailG.addColorStop(1, laneObj.color + "66");
          ctx.fillStyle = trailG;
          ctx.fillRect(rx + 14, ry - 44, bw - 28, 46);

          if (isCurrent) {
            ctx.shadowColor = laneObj.color;
            ctx.shadowBlur = 26;
          }
          const pillG = ctx.createLinearGradient(rx, ry, rx, ry + bh);
          pillG.addColorStop(0, "#FFFFFF");
          pillG.addColorStop(0.24, laneObj.light);
          pillG.addColorStop(0.65, laneObj.color);
          pillG.addColorStop(1, laneObj.color);
          ctx.fillStyle = pillG;
          ctx.strokeStyle = isCurrent ? "#FEF08A" : "#FFFFFF";
          ctx.lineWidth = isCurrent ? 4.5 : 3;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(rx, ry, bw, bh, 31);
          else ctx.rect(rx, ry, bw, bh);
          ctx.fill();
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.fillStyle = "rgba(255,255,255,0.52)";
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(rx + 14, ry + 6, bw - 28, 11, 6);
          else ctx.rect(rx + 14, ry + 6, bw - 28, 11);
          ctx.fill();

          ctx.fillStyle = "#FFFFFF";
          ctx.font = "900 19px 'Nunito', 'Segoe UI', sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
          ctx.lineWidth = 3.5;
          const labelTxt = n.word ? n.word.slice(0, 7) : ("♪ " + laneObj.label);
          ctx.strokeText(labelTxt, cx, cy + 3);
          ctx.fillText(labelTxt, cx, cy + 3);
          ctx.restore();
        }

        // 4. Vòng sóng lan tỏa khi bấm trúng nốt
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += (rp.maxR - rp.r) * 0.2;
          rp.life -= 0.055;
          if (rp.life <= 0) { ripples.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = rp.life;
          ctx.strokeStyle = rp.color;
          ctx.lineWidth = 5 * rp.life;
          ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        // 5. Hạt pháo sao
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx; p.y += p.vy; p.vy += 0.17; p.life -= 0.03;
          if (p.life <= 0) { particles.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // 6. Chữ khen thưởng bay lên
        for (let i = cheerFx.length - 1; i >= 0; i--) {
          const cf = cheerFx[i];
          cf.y -= 1.35; cf.life -= 0.024;
          if (cf.life <= 0) { cheerFx.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = Math.min(1, cf.life * 1.4);
          ctx.font = "900 20px 'Nunito', 'Segoe UI', sans-serif";
          ctx.textAlign = "center";
          ctx.lineWidth = 4;
          ctx.strokeStyle = "rgba(15, 23, 42, 0.72)";
          ctx.strokeText(cf.text, cf.x, cf.y);
          ctx.fillStyle = cf.color;
          ctx.fillText(cf.text, cf.x, cf.y);
          ctx.restore();
        }

        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    function renderUI() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      const { t, esc, assetUrl } = helpers;
      const song = playlist[songIdx] || playlist[0];
      const mascotAnimal = BANK.animals[songIdx % BANK.animals.length];

      const makeOpts = (arr, startOffset) => arr.map((s, idx) => {
        const realIdx = startOffset + idx;
        return `<option value="${realIdx}"${realIdx === songIdx ? " selected" : ""}>🎵 ${esc(s.name)}</option>`;
      }).join("");

      const optsHtml = `
        <optgroup label="🔥 ${esc(t("Nhạc Hot Thiếu Nhi", "Top Kids Hits"))} (${hotGroup.length})">${makeOpts(hotGroup, 0)}</optgroup>
        <optgroup label="🇻🇳 ${esc(t("Thiếu Nhi Việt Nam", "Vietnamese Songs"))} (${viGroup.length})">${makeOpts(viGroup, hotGroup.length)}</optgroup>
        <optgroup label="🇬🇧 ${esc(t("Tiếng Anh Vui Nhộn", "English Songs"))} (${enGroup.length})">${makeOpts(enGroup, hotGroup.length + viGroup.length)}</optgroup>
      `;

      const insts = [
        ["piano", "🎹 Piano"],
        ["xylo",  "🪵 Mộc cầm"],
        ["guitar","🎸 Guitar"],
        ["flute", "🪈 Sáo"]
      ].map(([k, lbl]) => `<button class="sg-inst-pill${instrument === k ? " is-active" : ""}" data-pr-inst="${k}">${lbl}</button>`).join("");

      const keysHtml = PR_LANES.map((k) => `<button class="pr-key" style="--kcol:${k.color};--klight:${k.light}" data-pr-lane="${k.lane}">
        <span class="pr-key-star" style="opacity:0">${pianoDiff === "easy" ? "👇⭐" : "⭐"}</span>
        <span class="pr-key-cap">${esc(k.label)}</span>
        <small>${k.kb}</small>
      </button>`).join("");

      const progPct = notesPlan.length ? Math.min(100, Math.round((nextIdx / notesPlan.length) * 100)) : 0;
      const overlay = won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🎉 ${esc(t("Tuyệt vời! Bé đã đàn trọn bài " + (song ? song.name : "") + "!", "Bravo! Song Complete!"))}</h2>
        <p>🔥 ${esc(t("Điểm số: ", "Score: "))}${score}/${notesPlan.length} ⭐</p>
        <div class="k34-top-group">
          <button class="k34-btn" data-pr-act="restart">🔄 ${esc(t("Đàn lại", "Play again"))}</button>
          <button class="k34-btn is-primary" data-pr-act="next-song">${esc(t("Bài hát tiếp theo ➡️", "Next Song ➡️"))}</button>
        </div>
      </div>` : "";

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar pr-topbar">
          <div class="k34-top-group">
            <button class="k34-btn pr-nav-btn" data-pr-act="prev-song" title="${esc(t("Bài trước", "Prev song"))}">◀️</button>
            <select class="pr-select" id="pr-song-select" aria-label="${esc(t("Chọn trong " + playlist.length + " bài hát", "Select from " + playlist.length + " songs"))}">${optsHtml}</select>
            <button class="k34-btn pr-nav-btn" data-pr-act="next-song" title="${esc(t("Bài tiếp", "Next song"))}">▶️</button>
            <button class="k34-btn" data-pr-act="rand-song" title="${esc(t("Chọn bài ngẫu nhiên", "Random song"))}">🎲 ${playlist.length} ${esc(t("bài", "songs"))}</button>
          </div>
          <div class="k34-top-group">
            <span class="k34-badge is-gold" id="pr-score-badge">⭐ ${score}/${notesPlan.length}</span>
            <div class="k34-seg-group">
              <button class="k34-btn${pianoDiff === "easy" ? " is-primary" : ""}" data-pr-diff="easy">🌱 ${esc(t("Dễ", "Easy"))}</button>
              <button class="k34-btn${pianoDiff === "med" ? " is-primary" : ""}" data-pr-diff="med">⭐ ${esc(t("Vừa", "Medium"))}</button>
              <button class="k34-btn${pianoDiff === "hard" ? " is-primary" : ""}" data-pr-diff="hard">🔥 ${esc(t("Khó", "Hard"))}</button>
            </div>
            <button class="k34-btn" data-pr-act="guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn" data-pr-act="restart">🔄 ${esc(t("Lại", "Reset"))}</button>
          </div>
        </div>

        <div class="pr-stage pr-grand-stage">
          <div class="pr-stage-head">
            <div class="pr-mascot-ring" id="pr-mascot-ring"><img src="${assetUrl(mascotAnimal.img)}" alt=""></div>
            <div class="pr-head-mid">
              <div class="pr-lyric-banner" id="pr-lyric-banner">🎹 ${esc(song ? song.name : "")}</div>
              <div class="pr-prog-track"><div class="pr-prog-fill" id="pr-prog-fill" style="width:${progPct}%"></div></div>
            </div>
            <div class="sg-inst-row pr-head-insts">${insts}</div>
            <div class="pr-combo-pill" id="pr-combo-pill">🔥 x${combo}</div>
          </div>

          <canvas class="pr-canvas" id="pr-canvas" width="960" height="290"></canvas>

          <div class="pr-velvet-strip" aria-hidden="true"></div>
          <div class="pr-keys-deck pr-grand-deck">
            <div class="pr-keys-wrap">
              <div class="pr-sharps" aria-hidden="true">
                <i style="left:12.5%"></i><i style="left:25%"></i>
                <i style="left:50%"></i><i style="left:62.5%"></i><i style="left:75%"></i>
              </div>
              <div class="pr-keys">${keysHtml}</div>
            </div>
          </div>
          ${overlay}
        </div>
      </div>`;

      const sel = container.querySelector("#pr-song-select");
      if (sel) sel.onchange = () => { songIdx = Number(sel.value) || 0; buildPlan(); renderUI(); };

      const canvas = container.querySelector("#pr-canvas");
      if (canvas) {
        canvas.onpointerdown = (ev) => {
          const rect = canvas.getBoundingClientRect();
          const lane = Math.max(0, Math.min(7, Math.floor(((ev.clientX - rect.left) / Math.max(1, rect.width)) * 8)));
          pressLane(lane);
        };
      }

      updateTargetKeyGlow();
      if (!won) startLoop();
    }

    const onKeyDown = (ev) => {
      if (!alive || won) return;
      const map = { a: 0, s: 1, d: 2, f: 3, g: 4, h: 5, j: 6, k: 7, "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "6": 5, "7": 6, "8": 7 };
      const idx = map[String(ev.key || "").toLowerCase()];
      if (idx !== undefined) pressLane(idx);
    };
    window.addEventListener("keydown", onKeyDown);

    container.onclick = (ev) => {
      const kBtn = ev.target.closest("[data-pr-lane]");
      if (kBtn) { pressLane(Number(kBtn.dataset.prLane)); return; }
      const iBtn = ev.target.closest("[data-pr-inst]");
      if (iBtn) { instrument = iBtn.dataset.prInst; renderUI(); return; }
      const dBtn = ev.target.closest("[data-pr-diff]");
      if (dBtn) { pianoDiff = dBtn.dataset.prDiff; renderUI(); return; }
      const aBtn = ev.target.closest("[data-pr-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.prAct;
      if (act === "restart") { buildPlan(); renderUI(); }
      else if (act === "guide") {
        speakGuideNow(helpers, helpers.t("Bé hãy bấm vào phím đàn có ngôi sao phát sáng để đánh nhạc thật hay nhé!", "Tap the glowing star piano key to play the melody!"), "");
      }
      else if (act === "next-song") { songIdx = (songIdx + 1) % playlist.length; buildPlan(); renderUI(); }
      else if (act === "prev-song") { songIdx = (songIdx - 1 + playlist.length) % playlist.length; buildPlan(); renderUI(); }
      else if (act === "rand-song") { songIdx = Math.floor(Math.random() * playlist.length); buildPlan(); renderUI(); }
    };

    activeCleanup = () => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      container.onclick = null;
    };

    buildPlan();
    renderUI();
    const firstSong = playlist[songIdx];
    speakGuideNow(helpers, helpers.t(`Bé hãy bấm vào phím đàn có ngôi sao phát sáng để đánh bài ${firstSong ? firstSong.name : ""} nhé!`, `Tap the glowing star piano key to play ${firstSong ? firstSong.name : ""}!`), "pr_start");
  }

  // =====================================================================
  // GAME 6: XẾP ĐÈ HÌNH GIỐNG NHAU (KÉO THẢ ĐÈ LÊN NHAU · 6 CẤP · 400+ HÌNH)
  // =====================================================================
  const SM_LEVELS = [
    { level: 1, name: { vi: "Cấp 1 · 4 cặp dễ", en: "Level 1 · 4 Pairs" },             pairs: 4,  theme: "mixed" },
    { level: 2, name: { vi: "Cấp 2 · 5 cặp củ quả & xe", en: "Level 2 · 5 Pairs" },    pairs: 5,  theme: "produce" },
    { level: 3, name: { vi: "Cấp 3 · 6 cặp giao thông", en: "Level 3 · 6 Pairs" },     pairs: 6,  theme: "traffic" },
    { level: 4, name: { vi: "Cấp 4 · 7 cặp con vật", en: "Level 4 · 7 Pairs" },        pairs: 7,  theme: "animals" },
    { level: 5, name: { vi: "Cấp 5 · 8 cặp hỗn hợp", en: "Level 5 · 8 Pairs" },        pairs: 8,  theme: "mixed" },
    { level: 6, name: { vi: "Cấp 6 · 10 cặp tinh mắt", en: "Level 6 · 10 Pairs" },     pairs: 10, theme: "mixed" }
  ];

  function mountStackMatch(container, helpers, initialLvlIdx) {
    cleanup();
    let sm = null;
    let dragState = null;

    function buildSmLevel(lvlIdx, overrideTheme) {
      const cfg = SM_LEVELS[Math.max(0, Math.min(lvlIdx, SM_LEVELS.length - 1))];
      const activeTheme = overrideTheme || cfg.theme || "mixed";
      const chosen = shuffle(poolForTheme(activeTheme)).slice(0, cfg.pairs);
      const raw = [];
      chosen.forEach((it, idx) => {
        raw.push({ uid: `p${idx}_a`, pairId: it.id, item: it });
        raw.push({ uid: `p${idx}_b`, pairId: it.id, item: it });
      });
      const deck = shuffle(raw);
      const total = deck.length;
      const cols = total <= 8 ? 4 : (total <= 10 ? 5 : (total <= 12 ? 4 : 5));
      const rows = Math.ceil(total / cols);
      const cardColors = ["#FDA4AF", "#FDBA74", "#FDE047", "#86EFAC", "#7DD3FC", "#C4B5FD", "#F9A8D4", "#6EE7B7"];
      // Xếp theo tâm cột đều nhau (transform translateX -50%) -> luôn cân giữa đẹp 100% trên cả Desktop, iPad lẫn Điện thoại 390px!
      const cards = deck.map((c, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const xPct = ((col + 0.5) / cols) * 94 + 3;
        const yPct = 17 + ((row + 0.5) / rows) * 76;
        const rot = ((i % 3) - 1) * 1.4;
        return Object.assign(c, { xPct, yPct, rot, tint: cardColors[i % cardColors.length], matched: false });
      });
      return {
        lvlIdx,
        cfg,
        activeTheme,
        cards,
        selectedUid: "",
        hintPairId: "",
        matchedPairs: 0,
        totalPairs: cfg.pairs,
        won: false
      };
    }

    function spawnBurst(arena, x, y, label) {
      const el = document.createElement("div");
      el.className = "pc-pop-fx";
      el.textContent = `⭐ ${label}!`;
      el.style.left = x + "px";
      el.style.top = y + "px";
      arena.appendChild(el);
      setTimeout(() => el.remove(), 780);
    }

    function matchTwoCards(cA, cB, arena) {
      if (!cA || !cB || cA.matched || cB.matched || cA.uid === cB.uid) return;
      cA.matched = true;
      cB.matched = true;
      sm.selectedUid = "";
      sm.hintPairId = "";
      sm.matchedPairs += 1;

      const elA = arena && arena.querySelector(`[data-sm-uid="${cA.uid}"]`);
      const elB = arena && arena.querySelector(`[data-sm-uid="${cB.uid}"]`);
      if (elB && elA) {
        // Xếp đè khít thẻ A đúng vào vị trí thẻ B rồi nổ sao!
        elA.style.left = elB.style.left;
        elA.style.top = elB.style.top;
        elA.classList.remove("is-dragging", "is-selected");
        elB.classList.remove("is-snap-target", "is-selected");
        elA.classList.add("is-matched");
        elB.classList.add("is-matched");
        const rectB = elB.getBoundingClientRect();
        const aRect = arena.getBoundingClientRect();
        spawnBurst(arena, rectB.left - aRect.left + rectB.width / 2, rectB.top - aRect.top + rectB.height / 2, helpers.t(cA.item.vi, cA.item.en));
      }

      helpers.playUrl(SFX("star2"), true);
      if (helpers.soundOn()) playRichInstrumentNote(["c2", "e2", "g2"][sm.matchedPairs % 3], "xylo", 0.38);
      speakItem(helpers, cA.item);

      const scoreEl = container.querySelector("#sm-score-badge");
      if (scoreEl) scoreEl.textContent = `⭐ ${sm.matchedPairs}/${sm.totalPairs} ${helpers.t("cặp", "pairs")}`;
      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((sm.matchedPairs / Math.max(1, sm.totalPairs)) * 100)) + "%";

      setTimeout(() => {
        if (!sm) return;
        if (elA) elA.remove();
        if (elB) elB.remove();
        if (sm.matchedPairs >= sm.totalPairs && !sm.won) {
          sm.won = true;
          markLevelDone(helpers.activeId, "kids34_stack_match", sm.cfg.level);
          helpers.onPackProgress("kids34_stack_match", doneLevelCount(helpers.activeId, "kids34_stack_match"), SM_LEVELS.length);
          helpers.playUrl(SFX("hooray"), true);
          draw();
        }
      }, 410);
    }

    function draw() {
      const { t, esc, assetUrl, activeId } = helpers;
      const lvlBtns = SM_LEVELS.map((lv, i) => {
        const done = isLevelDone(activeId, "kids34_stack_match", lv.level);
        const cls = ["tm-lvl-btn", i === sm.lvlIdx ? "is-active" : "", done ? "is-done" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" data-sm-lvl="${i}">${lv.level}</button>`;
      }).join("");
      const themeOpts = TM_THEMES.map((th) => `<option value="${th.key}"${sm.activeTheme === th.key ? " selected" : ""}>${esc(t(th.label.vi, th.label.en))}</option>`).join("");

      const cardsHtml = sm.cards.filter((c) => !c.matched).map((c) => {
        const cls = [
          "sm-card",
          sm.selectedUid === c.uid ? "is-selected" : "",
          sm.hintPairId === c.pairId ? "is-hint" : ""
        ].filter(Boolean).join(" ");
        return `<div class="${cls}" data-sm-uid="${esc(c.uid)}" style="left:${c.xPct.toFixed(1)}%;top:${c.yPct.toFixed(1)}%;--sm-tint:${c.tint || "#7DD3FC"};--sm-rot:${(c.rot || 0).toFixed(1)}deg" title="${esc(t(c.item.vi, c.item.en))}">
          <img src="${assetUrl(c.item.img)}" alt="">
          <span>${esc(t(c.item.vi, c.item.en))}</span>
        </div>`;
      }).join("");

      const hasNext = sm.lvlIdx < SM_LEVELS.length - 1;
      const overlay = sm.won ? `<div class="k34-overlay">
        <div class="k34-overlay-stars">★★★</div>
        <h2>🎉 ${esc(t("Giỏi lắm! Bé đã xếp đè xong hết các cặp hình!", "Awesome! All Pairs Stacked!"))}</h2>
        <p>${esc(t("Mắt bé thật tinh và tay bé thật khéo!", "Great eyes and steady hands!"))}</p>
        <div class="k34-top-group">
          <button class="k34-btn" data-sm-act="restart">🔄 ${esc(t("Chơi lại", "Play again"))}</button>
          ${hasNext ? `<button class="k34-btn is-primary" data-sm-act="next-lvl">${esc(t("Cấp độ tiếp theo ➡️", "Next Level ➡️"))}</button>` : ""}
        </div>
      </div>` : "";

      const smDiff = sm.lvlIdx <= 1 ? "easy" : (sm.lvlIdx <= 3 ? "med" : "hard");
      const smDiffBtns = `<div class="k34-seg-group">
        <button class="k34-btn${smDiff === "easy" ? " is-primary" : ""}" data-sm-lvl="0">🌱 ${esc(t("Dễ", "Easy"))}</button>
        <button class="k34-btn${smDiff === "med" ? " is-primary" : ""}" data-sm-lvl="2">⭐ ${esc(t("Vừa", "Medium"))}</button>
        <button class="k34-btn${smDiff === "hard" ? " is-primary" : ""}" data-sm-lvl="5">🔥 ${esc(t("Khó", "Hard"))}</button>
      </div>`;

      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="k34-top-group">
            ${smDiffBtns}
            <select class="pr-select" id="sm-theme-select" aria-label="${esc(t("Chọn chủ đề", "Select theme"))}">${themeOpts}</select>
            <span class="k34-badge is-gold" id="sm-score-badge">⭐ ${sm.matchedPairs}/${sm.totalPairs} ${esc(t("cặp", "pairs"))}</span>
            <div class="tm-levels">${lvlBtns}</div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-sm-act="guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn" data-sm-act="hint">💡 ${esc(t("Gợi ý", "Hint"))}</button>
            <button class="k34-btn aa-bgm-btn${isGameBgmOn() ? " is-on" : ""}" data-sm-act="bgm-toggle">${isGameBgmOn() ? "🔊" : "🔇"}</button>
            <button class="k34-btn aa-bgm-track" data-sm-act="bgm-next">🎵 ${esc(currentBgmName())}</button>
            <button class="k34-btn" data-sm-act="restart">🔄 ${esc(t("Chơi lại", "Reset"))}</button>
          </div>
        </div>

        <div class="sm-arena" id="sm-arena">
          <div class="sm-guide">✋ ${esc(t("Kéo 1 hình xếp đè lên hình giống hệt nó (hoặc chạm 2 hình giống nhau)!", "Drag a picture right onto its matching twin (or tap both)!"))}</div>
          ${cardsHtml}
          ${overlay}
        </div>
      </div>`;

      const bar = document.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((sm.matchedPairs / Math.max(1, sm.totalPairs)) * 100)) + "%";

      const tSel = container.querySelector("#sm-theme-select");
      if (tSel) tSel.onchange = () => { sm = buildSmLevel(sm.lvlIdx, tSel.value); draw(); };

      bindArenaDrag();
    }

    function bindArenaDrag() {
      const arena = container.querySelector("#sm-arena");
      if (!arena) return;

      const findOverlapTarget = (dragEl, dragCard) => {
        const rA = dragEl.getBoundingClientRect();
        const cxA = rA.left + rA.width / 2;
        const cyA = rA.top + rA.height / 2;
        let best = null;
        let bestDist = Infinity;
        arena.querySelectorAll(".sm-card:not(.is-matched)").forEach((otherEl) => {
          const uid = otherEl.dataset.smUid;
          if (uid === dragCard.uid) return;
          const rB = otherEl.getBoundingClientRect();
          const cxB = rB.left + rB.width / 2;
          const cyB = rB.top + rB.height / 2;
          const dist = Math.hypot(cxA - cxB, cyA - cyB);
          // Vùng chồng đè hào phóng cho bé 3–4 tuổi
          if (dist < Math.max(rA.width, rB.width) * 0.82 && dist < bestDist) {
            bestDist = dist;
            best = { el: otherEl, card: sm.cards.find((c) => c.uid === uid) };
          }
        });
        return best;
      };

      arena.onpointerdown = (ev) => {
        const cardEl = ev.target.closest(".sm-card");
        if (!cardEl || sm.won) return;
        const card = sm.cards.find((c) => c.uid === cardEl.dataset.smUid && !c.matched);
        if (!card) return;
        try { cardEl.setPointerCapture(ev.pointerId); } catch (err) {}
        const aRect = arena.getBoundingClientRect();
        const cRect = cardEl.getBoundingClientRect();
        // Chuyển tâm vị trí sang hệ tọa độ tâm thẻ (trùng khớp với translate(-50%,-50%))
        dragState = {
          pointerId: ev.pointerId,
          card,
          el: cardEl,
          startX: ev.clientX,
          startY: ev.clientY,
          offX: ev.clientX - (cRect.left + cRect.width / 2),
          offY: ev.clientY - (cRect.top + cRect.height / 2),
          origLeft: cardEl.style.left,
          origTop: cardEl.style.top,
          aRect,
          moved: false
        };
        cardEl.classList.add("is-dragging");
        // Ở chế độ Dễ, làm sáng nhẹ hình song sinh để bé 3 tuổi dễ nhận biết ngay!
        if (sm.lvlIdx <= 1) {
          arena.querySelectorAll(".sm-card:not(.is-matched)").forEach((o) => {
            if (o.dataset.smUid !== card.uid) {
              const oc = sm.cards.find((x) => x.uid === o.dataset.smUid);
              if (oc && oc.pairId === card.pairId) o.classList.add("is-hint");
            }
          });
        }
      };

      arena.onpointermove = (ev) => {
        if (!dragState || ev.pointerId !== dragState.pointerId) return;
        const dx = ev.clientX - dragState.startX;
        const dy = ev.clientY - dragState.startY;
        if (!dragState.moved && Math.hypot(dx, dy) > 8) dragState.moved = true;
        if (!dragState.moved) return;

        const { aRect, offX, offY, el, card } = dragState;
        const halfW = el.offsetWidth / 2;
        const halfH = el.offsetHeight / 2;
        const cxPx = Math.max(halfW + 4, Math.min(aRect.width - halfW - 4, ev.clientX - aRect.left - offX));
        const cyPx = Math.max(halfH + 4, Math.min(aRect.height - halfH - 4, ev.clientY - aRect.top - offY));
        el.style.left = cxPx + "px";
        el.style.top = cyPx + "px";

        // Làm sáng viền xanh hình đích giống hệt khi bé kéo đè lại gần!
        arena.querySelectorAll(".sm-card.is-snap-target").forEach((n) => n.classList.remove("is-snap-target"));
        const target = findOverlapTarget(el, card);
        if (target && target.card && target.card.pairId === card.pairId) {
          target.el.classList.add("is-snap-target");
        }
      };

      const endDrag = (ev) => {
        if (!dragState || ev.pointerId !== dragState.pointerId) return;
        const { el, card, moved, origLeft, origTop, aRect } = dragState;
        dragState = null;
        el.classList.remove("is-dragging");
        arena.querySelectorAll(".sm-card.is-snap-target").forEach((n) => n.classList.remove("is-snap-target"));

        if (!moved) {
          // Chế độ chạm-chọn cho bé nhỏ: chạm 2 hình giống nhau cũng tự bay đè lên nhau!
          if (!sm.selectedUid) {
            sm.selectedUid = card.uid;
            el.classList.add("is-selected");
            speakItem(helpers, card.item);
          } else if (sm.selectedUid === card.uid) {
            sm.selectedUid = "";
            el.classList.remove("is-selected");
          } else {
            const first = sm.cards.find((c) => c.uid === sm.selectedUid && !c.matched);
            if (first && first.pairId === card.pairId) {
              sm.wrongStreak = 0;
              matchTwoCards(first, card, arena);
            } else {
              sm.wrongStreak = (sm.wrongStreak || 0) + 1;
              arena.querySelectorAll(".sm-card.is-selected").forEach((n) => n.classList.remove("is-selected"));
              sm.selectedUid = card.uid;
              el.classList.add("is-selected");
              speakItem(helpers, card.item);
              if (sm.wrongStreak >= 2) {
                sm.wrongStreak = 0;
                sm.hintPairId = card.pairId;
                helpers.playUrl(SFX("hint"), true);
                speakGuideNow(helpers, helpers.t(`Gợi ý nè bé ơi! Hai hình đang phát sáng vàng là giống nhau đó, bé xếp đè lên nhau nhé!`, `Stack the two glowing matching cards!`), "");
                draw();
              }
            }
          }
          return;
        }

        // Thả kéo: kiểm tra xem có đang đè lên 1 hình khác không
        const target = findOverlapTarget(el, card);
        if (target && target.card) {
          if (target.card.pairId === card.pairId) {
            sm.wrongStreak = 0;
            matchTwoCards(card, target.card, arena);
            return;
          } else {
            sm.wrongStreak = (sm.wrongStreak || 0) + 1;
            el.classList.add("is-wrong");
            helpers.playUrl(SFX("answer_wrong"), true);
            setTimeout(() => el.classList.remove("is-wrong"), 320);
            el.style.left = origLeft;
            el.style.top = origTop;
            if (sm.wrongStreak >= 2) {
              sm.wrongStreak = 0;
              sm.hintPairId = card.pairId;
              setTimeout(() => {
                if (!sm || sm.won) return;
                helpers.playUrl(SFX("hint"), true);
                speakGuideNow(helpers, helpers.t(`Gợi ý nè bé ơi! Hai hình đang phát sáng vàng là giống nhau đó, bé xếp đè lên nhau nhé!`, `Stack the two glowing matching cards!`), "");
                draw();
              }, 360);
            }
            return;
          }
        }
        // Thả ở khoảng trống -> giữ vị trí mới gọn gàng (lưu lại theo %)
        const curLeft = parseFloat(el.style.left) || 0;
        const curTop = parseFloat(el.style.top) || 0;
        card.xPct = (curLeft / Math.max(1, aRect.width)) * 100;
        card.yPct = (curTop / Math.max(1, aRect.height)) * 100;
        el.style.left = card.xPct.toFixed(1) + "%";
        el.style.top = card.yPct.toFixed(1) + "%";
      };

      arena.onpointerup = endDrag;
      arena.onpointercancel = endDrag;
    }

    container.onclick = (ev) => {
      const lvlBtn = ev.target.closest("[data-sm-lvl]");
      if (lvlBtn) { sm = buildSmLevel(Number(lvlBtn.dataset.smLvl)); draw(); return; }
      const actBtn = ev.target.closest("[data-sm-act]");
      if (!actBtn) return;
      const act = actBtn.dataset.smAct;
      if (act === "guide") {
        speakGuideNow(helpers, helpers.t("Bé hãy tìm hai hình giống nhau rồi kéo xếp đè lên nhau nhé!", "Find two matching pictures and drag one onto the other!"), "");
      } else if (act === "hint") {
        const open = sm.cards.find((c) => !c.matched);
        if (open) {
          sm.hintPairId = open.pairId;
          helpers.playUrl(SFX("hint"), true);
          speakGuideNow(helpers, helpers.t(`Bé hãy xếp đè hai hình ${open.item.vi} đang sáng đèn lên nhau nhé!`, `Stack the two glowing ${open.item.en} cards!`), "");
          draw();
        }
      } else if (act === "bgm-toggle") {
        toggleGameBgm(helpers);
        draw();
      } else if (act === "bgm-next") {
        nextGameBgm(helpers);
        draw();
      } else if (act === "restart") {
        sm = buildSmLevel(sm.lvlIdx, sm.activeTheme);
        draw();
      } else if (act === "next-lvl") {
        sm = buildSmLevel(Math.min(SM_LEVELS.length - 1, sm.lvlIdx + 1));
        draw();
      }
    };

    // Tự động bật gợi ý sáng cặp giống nhau sau 6 giây — tối đa 2 lần rồi nghỉ (tránh làm phiền khi bé ngủ quên!)
    let smLastAct = performance.now();
    let smIdleHints = 0;
    const smTouch = () => { smLastAct = performance.now(); smIdleHints = 0; };
    container.addEventListener("pointerdown", smTouch);
    const smAutoHintIv = setInterval(() => {
      if (!sm || sm.won || sm.hintPairId || smIdleHints >= 2) return;
      if (performance.now() - smLastAct >= 6000) {
        smLastAct = performance.now();
        smIdleHints += 1;
        const open = sm.cards.find((c) => !c.matched);
        if (open) {
          sm.hintPairId = open.pairId;
          helpers.playUrl(SFX("hint"), true);
          speakGuideNow(helpers, helpers.t(`Gợi ý nè bé ơi! Hai hình đang phát sáng vàng là giống nhau đó, bé xếp đè lên nhau nhé!`, `Stack the two glowing cards!`), "");
          draw();
        }
      }
    }, 1500);

    activeCleanup = () => { clearInterval(smAutoHintIv); container.removeEventListener("pointerdown", smTouch); stopGameBgm(); container.onclick = null; dragState = null; sm = null; };
    startGameBgm(helpers, "chill");
    sm = buildSmLevel(initialLvlIdx || 0);
    draw();
    speakGuideNow(helpers, helpers.t("Bé hãy tìm hai hình giống nhau rồi kéo xếp đè lên nhau nhé!", "Find two matching pictures and drag one on top of the other!"), "sm_start");
  }

  // =====================================================================
  // GAME 7: CĂN BẾP TRƯỞNG NHÍ — 8 MÓN NGON · 5 BƯỚC THỰC HÀNH THẬT SINH ĐỘNG
  // Tận dụng kho hình đồ dùng bếp & thực phẩm SVG sắc nét của KIDPlus!
  // =====================================================================
  const KIMG = (file) => IMG("Kitchen", file);
  const FIMG = (file) => IMG("Foods", file);

  const PIZZA_TOPPINGS = [
    item("cook", "Foods", "cheese", "Phô mai", "Cheese"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Vegetables", "corn", "Bắp ngô", "Corn"),
    item("cook", "Vegetables", "mushroom", "Nấm tươi", "Mushroom"),
    item("cook", "Vegetables", "bell pepper", "Ớt chuông", "Bell pepper"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli"),
    item("cook", "Vegetables", "olive", "Ô-liu", "Olive"),
    item("cook", "Foods", "fried egg", "Trứng ốp", "Egg"),
    item("cook", "Foods", "meat", "Thịt ngon", "Meat")
  ];
  const CAKE_TOPPINGS = [
    item("cook", "Fruits", "strawberry", "Dâu tây", "Strawberry"),
    item("cook", "Fruits", "cherry", "Anh đào", "Cherry"),
    item("cook", "Fruits", "blueberry", "Việt quất", "Blueberry"),
    item("cook", "Fruits", "kiwi", "Kiwi xanh", "Kiwi"),
    item("cook", "Fruits", "peach", "Quả đào", "Peach"),
    item("cook", "Foods", "candy", "Kẹo ngọt", "Candy"),
    item("cook", "Foods", "lollipop", "Kẹo mút", "Lollipop"),
    item("cook", "Foods", "cookie", "Bánh quy", "Cookie"),
    item("cook", "Foods", "chocolate", "Sô-cô-la", "Chocolate"),
    item("cook", "Foods", "donut", "Bánh vòng", "Donut")
  ];
  const SMOOTHIE_FRUITS = [
    Object.assign(item("cook", "Fruits", "strawberry", "Dâu tây", "Strawberry"), { color: "#FB7185" }),
    Object.assign(item("cook", "Fruits", "banana", "Chuối chín", "Banana"), { color: "#FDE047" }),
    Object.assign(item("cook", "Fruits", "watermelon", "Dưa hấu", "Watermelon"), { color: "#F43F5E" }),
    Object.assign(item("cook", "Fruits", "mango", "Xoài chín", "Mango"), { color: "#FBBF24" }),
    Object.assign(item("cook", "Fruits", "orange", "Cam tươi", "Orange"), { color: "#FB923C" }),
    Object.assign(item("cook", "Fruits", "grapes", "Nho tím", "Grapes"), { color: "#A855F7" }),
    Object.assign(item("cook", "Fruits", "avocado", "Bơ xanh", "Avocado"), { color: "#4ADE80" }),
    Object.assign(item("cook", "Fruits", "kiwi", "Kiwi", "Kiwi"), { color: "#84CC16" }),
    Object.assign(item("cook", "Fruits", "blueberry", "Việt quất", "Blueberry"), { color: "#6366F1" }),
    Object.assign(item("cook", "Fruits", "pineapple", "Quả dứa", "Pineapple"), { color: "#FACC15" })
  ];
  const BURGER_FILLINGS = [
    item("cook", "Foods", "steak", "Thịt bò nướng", "Beef Patty"),
    item("cook", "Foods", "cheese", "Phô mai", "Cheese"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Foods", "fried egg", "Trứng ốp", "Fried Egg"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Vegetables", "cucumber", "Dưa chuột", "Cucumber"),
    item("cook", "Vegetables", "cabbage", "Xà lách", "Lettuce"),
    item("cook", "Vegetables", "onion", "Hành tây", "Onion"),
    item("cook", "Vegetables", "mushroom", "Nấm", "Mushroom"),
    item("cook", "Foods", "fried chicken", "Gà rán giòn", "Crispy Chicken")
  ];
  const SOUP_VEGGIES = [
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot"),
    item("cook", "Vegetables", "corn", "Bắp ngô", "Corn"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli"),
    item("cook", "Vegetables", "pumpkin", "Bí đỏ", "Pumpkin"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Vegetables", "mushroom", "Nấm hương", "Mushroom"),
    item("cook", "Vegetables", "radish", "Củ cải", "Radish"),
    item("cook", "Vegetables", "cabbage", "Bắp cải", "Cabbage"),
    item("cook", "Foods", "boiled egg", "Trứng luộc", "Boiled Egg"),
    item("cook", "Foods", "meat", "Thịt hầm", "Stew Meat")
  ];
  const ICECREAM_TOPPINGS = [
    item("cook", "Fruits", "strawberry", "Dâu tây", "Strawberry"),
    item("cook", "Fruits", "cherry", "Anh đào", "Cherry"),
    item("cook", "Fruits", "banana", "Chuối lát", "Banana"),
    item("cook", "Fruits", "blueberry", "Việt quất", "Blueberry"),
    item("cook", "Fruits", "mango", "Xoài ngọt", "Mango"),
    item("cook", "Foods", "chocolate", "Sô-cô-la", "Chocolate"),
    item("cook", "Foods", "cookie", "Bánh quy", "Cookie"),
    item("cook", "Foods", "candy", "Kẹo cầu vồng", "Candy"),
    item("cook", "Foods", "lollipop", "Kẹo mút", "Lollipop"),
    item("cook", "Foods", "yogurt", "Sữa chua", "Yogurt")
  ];
  const FRYPAN_ITEMS = [
    item("cook", "Foods", "fried egg", "Trứng ốp la", "Fried Egg"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Foods", "steak", "Bít tết", "Steak"),
    item("cook", "Foods", "salmon", "Cá hồi", "Salmon"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Vegetables", "mushroom", "Nấm xào", "Mushroom"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli"),
    item("cook", "Vegetables", "corn", "Ngô ngọt", "Corn"),
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot"),
    item("cook", "Foods", "fries", "Khoai tây", "Fries")
  ];
  const PANCAKE_TOPPINGS = [
    item("cook", "Fruits", "strawberry", "Dâu tây", "Strawberry"),
    item("cook", "Fruits", "banana", "Chuối ngọt", "Banana"),
    item("cook", "Fruits", "blueberry", "Việt quất", "Blueberry"),
    item("cook", "Fruits", "peach", "Đào tươi", "Peach"),
    item("cook", "Fruits", "cherry", "Anh đào", "Cherry"),
    item("cook", "Foods", "chocolate", "Sô-cô-la", "Chocolate"),
    item("cook", "Foods", "cheese", "Bơ phô mai", "Butter"),
    item("cook", "Foods", "ice cream", "Kem tươi", "Ice Cream"),
    item("cook", "Foods", "cookie", "Bánh quy", "Cookie"),
    item("cook", "Foods", "candy", "Kẹo màu", "Candy")
  ];

  const NOODLE_ITEMS = [
    item("cook", "Foods", "boiled egg", "Trứng luộc", "Boiled Egg"),
    item("cook", "Foods", "meat", "Thịt ngon", "Sliced Meat"),
    item("cook", "Foods", "salmon", "Cá hồi", "Salmon"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Vegetables", "corn", "Ngô ngọt", "Sweet Corn"),
    item("cook", "Vegetables", "mushroom", "Nấm hương", "Mushroom"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli"),
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Vegetables", "cabbage", "Rau cải", "Greens")
  ];
  const SUSHI_ITEMS = [
    item("cook", "Foods", "salmon", "Cá hồi tươi", "Salmon"),
    item("cook", "Fruits", "avocado", "Bơ béo ngậy", "Avocado"),
    item("cook", "Vegetables", "cucumber", "Dưa chuột", "Cucumber"),
    item("cook", "Foods", "boiled egg", "Trứng cuộn", "Egg"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot"),
    item("cook", "Foods", "cheese", "Phô mai", "Cheese"),
    item("cook", "Vegetables", "corn", "Ngô ngọt", "Corn"),
    item("cook", "Foods", "meat", "Thịt nướng", "Roast Meat"),
    item("cook", "Vegetables", "bell pepper", "Ớt chuông", "Bell Pepper")
  ];
  const SANDWICH_ITEMS = [
    item("cook", "Foods", "fried egg", "Trứng ốp la", "Fried Egg"),
    item("cook", "Foods", "cheese", "Phô mai", "Cheese"),
    item("cook", "Foods", "steak", "Thịt bò", "Steak"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Foods", "fried chicken", "Gà rán", "Chicken"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Vegetables", "cucumber", "Dưa chuột", "Cucumber"),
    item("cook", "Vegetables", "cabbage", "Xà lách", "Lettuce"),
    item("cook", "Vegetables", "onion", "Hành tây", "Onion"),
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot")
  ];
  const SALAD_ITEMS = [
    item("cook", "Vegetables", "tomato", "Cà chua bi", "Tomato"),
    item("cook", "Vegetables", "cucumber", "Dưa chuột", "Cucumber"),
    item("cook", "Fruits", "avocado", "Quả bơ", "Avocado"),
    item("cook", "Vegetables", "corn", "Ngô ngọt", "Corn"),
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli"),
    item("cook", "Fruits", "strawberry", "Dâu tây", "Strawberry"),
    item("cook", "Fruits", "apple", "Quả táo", "Apple"),
    item("cook", "Foods", "boiled egg", "Trứng luộc", "Boiled Egg"),
    item("cook", "Foods", "cheese", "Phô mai", "Cheese")
  ];

  const SKEWER_ITEMS = [
    item("cook", "Foods", "meat", "Thịt nướng", "BBQ Meat"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Foods", "steak", "Bò bít tết", "Beef"),
    item("cook", "Foods", "salmon", "Cá hồi", "Salmon"),
    item("cook", "Vegetables", "corn", "Bắp ngô", "Corn"),
    item("cook", "Vegetables", "bell pepper", "Ớt chuông", "Bell Pepper"),
    item("cook", "Vegetables", "mushroom", "Nấm hương", "Mushroom"),
    item("cook", "Vegetables", "tomato", "Cà chua bi", "Tomato"),
    item("cook", "Vegetables", "onion", "Hành tây", "Onion"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli")
  ];
  const PASTA_ITEMS = [
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Foods", "cheese", "Phô mai", "Cheese"),
    item("cook", "Foods", "meat", "Thịt viên", "Meatballs"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Foods", "salmon", "Cá hồi", "Salmon"),
    item("cook", "Vegetables", "mushroom", "Nấm tươi", "Mushroom"),
    item("cook", "Vegetables", "broccoli", "Bông cải", "Broccoli"),
    item("cook", "Vegetables", "corn", "Ngô ngọt", "Corn"),
    item("cook", "Vegetables", "olive", "Quả ô-liu", "Olive"),
    item("cook", "Foods", "fried egg", "Trứng ốp", "Fried Egg")
  ];
  const HOTDOG_ITEMS = [
    item("cook", "Foods", "sausage", "Xúc xích lớn", "Hotdog"),
    item("cook", "Foods", "cheese", "Phô mai lát", "Cheese"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato"),
    item("cook", "Vegetables", "cucumber", "Dưa chuột", "Pickle"),
    item("cook", "Vegetables", "onion", "Hành tây", "Onion"),
    item("cook", "Vegetables", "cabbage", "Xà lách", "Lettuce"),
    item("cook", "Vegetables", "corn", "Ngô ngọt", "Corn"),
    item("cook", "Foods", "fried egg", "Trứng ốp", "Egg"),
    item("cook", "Foods", "fries", "Khoai chiên", "Fries"),
    item("cook", "Foods", "meat", "Thịt băm", "Meat")
  ];
  const HOTPOT_ITEMS = [
    item("cook", "Foods", "salmon", "Cá hồi tươi", "Salmon"),
    item("cook", "Foods", "meat", "Thịt bò nhúng", "Hotpot Beef"),
    item("cook", "Foods", "sausage", "Xúc xích", "Sausage"),
    item("cook", "Foods", "boiled egg", "Trứng luộc", "Boiled Egg"),
    item("cook", "Vegetables", "corn", "Bắp ngô", "Corn"),
    item("cook", "Vegetables", "mushroom", "Nấm kim châm", "Mushroom"),
    item("cook", "Vegetables", "broccoli", "Bông cải xanh", "Broccoli"),
    item("cook", "Vegetables", "carrot", "Cà rốt", "Carrot"),
    item("cook", "Vegetables", "cabbage", "Rau cải ngọt", "Cabbage"),
    item("cook", "Vegetables", "tomato", "Cà chua", "Tomato")
  ];

  const KITCHEN_SAUCES = {
    savory: [
      { id: "ketchup", vi: "Sốt cà chua", en: "Tomato Sauce", img: KIMG("hot sauce"), color: "#EF4444" },
      { id: "cheese_dust", vi: "Phô mai bào", en: "Cheese Dust", img: FIMG("cheese"), color: "#FACC15" },
      { id: "pepper", vi: "Hạt tiêu thơm", en: "Pepper", img: KIMG("pepper mill"), color: "#78350F" },
      { id: "oil", vi: "Dầu ô-liu", en: "Olive Oil", img: KIMG("cooking oil"), color: "#EAB308" }
    ],
    sweet: [
      { id: "honey", vi: "Mật ong vàng", en: "Honey", img: FIMG("honey"), color: "#F59E0B" },
      { id: "jam", vi: "Mứt dâu đỏ", en: "Berry Jam", img: FIMG("jam"), color: "#EC4899" },
      { id: "choco_syrup", vi: "Sốt sô-cô-la", en: "Choco Syrup", img: FIMG("chocolate"), color: "#78350F" },
      { id: "sprinkles", vi: "Cốm cầu vồng", en: "Sprinkles", img: FIMG("candy"), color: "#A855F7" }
    ]
  };

  const CAKE_CREAMS = [
    { key: "pink",  hex: "#F472B6", vi: "Dâu Hồng",  filt: "none" },
    { key: "cream", hex: "#FDE047", vi: "Vani Vàng", filt: "hue-rotate(38deg) saturate(1.25) brightness(1.06)" },
    { key: "choco", hex: "#92400E", vi: "Sô-cô-la",  filt: "sepia(0.75) hue-rotate(-14deg) saturate(1.55) brightness(0.76)" },
    { key: "mint",  hex: "#34D399", vi: "Bạc Hà",    filt: "hue-rotate(165deg) saturate(1.18) brightness(1.03)" },
    { key: "sky",   hex: "#38BDF8", vi: "Việt Quất", filt: "hue-rotate(218deg) saturate(1.22) brightness(1.02)" }
  ];

  const NEW_DISH_IDS = new Set(["steak", "dimsum", "flan", "boba", "croissant", "cookie", "popcorn", "friedchicken"]);

  const COOK_RECIPES = [
    {
      id: "steak", vi: "Bò Bít Tết", en: "Grilled Steak", thumb: FIMG("steak"), sauceType: "savory",
      toolImg: KIMG("spatula"), toolName: { vi: "Áp chảo & Phết bơ tỏi", en: "Sear & Herb Butter" },
      step1Hint: { vi: "Bước 1: Chạm xẻng bếp 3 lần để áp chảo & phết bơ tỏi thơm lừng lên miếng Bò Bít Tết!", en: "Step 1: Tap the spatula 3 times to sear the steak with herb butter!" },
      step2Hint: { vi: "Bước 2: Chọn 3 món ăn kèm có ⭐ ở Tủ Lạnh bên phải xếp quanh chảo Bít Tết!", en: "Step 2: Pick 3 gourmet sides with ⭐ from the fridge!" },
      step3Hint: { vi: "Bước 3: Chạm 1 chai gia vị / sốt bên dưới rưới lên miếng Bít Tết 5 sao nhé!", en: "Step 3: Season with cracked pepper or sauce!" },
      step4Btn:  { vi: "🔥 Áp Chảo Xèo Xèo 5 Sao!", en: "🔥 Sizzle 5-Star Steak!" },
      step4Hint: { vi: "Bước 4: Bấm \"Áp Chảo Xèo Xèo\" cho miếng bít tết chín mềm mọng nước nào!", en: "Step 4: Tap \"Sizzle 5-Star Steak\"!" },
      cookingTxt:{ vi: "🥩 Xèo xèo… bơ tỏi tan chảy trên miếng bò bít tết thơm phức!", en: "🥩 Sizzling juicy steak with melted herb butter…" },
      applianceImg: KIMG("spatula"), sfx: "flame", list: FRYPAN_ITEMS
    },
    {
      id: "dimsum", vi: "Dim Sum & Bánh Bao", en: "Dim Sum Basket", thumb: FIMG("dim sum"), sauceType: "savory",
      toolImg: KIMG("pitcher"), toolName: { vi: "Đun nước & Xếp xửng tre", en: "Steam Bamboo Basket" },
      step1Hint: { vi: "Bước 1: Chạm bình nước 3 lần để đun sôi nồi hấp xửng tre Dim Sum & Bánh Bao nhé!", en: "Step 1: Tap the pitcher 3 times to heat the bamboo steamer!" },
      step2Hint: { vi: "Bước 2: Chọn 3 loại nhân ngon có ⭐ trong Tủ Lạnh xếp vào xửng hấp!", en: "Step 2: Pick 3 fresh dim sum fillings from the fridge!" },
      step3Hint: { vi: "Bước 3: Chạm 1 chai sốt / gia vị bên dưới rưới lên xửng Dim Sum nào!", en: "Step 3: Drizzle tasty dipping sauce!" },
      step4Btn:  { vi: "♨️ Hấp Xửng Tre Nóng Hổi!", en: "♨️ Steam Fluffy Dim Sum!" },
      step4Hint: { vi: "Bước 4: Bấm \"Hấp Xửng Tre\" cho bánh bao nở phồng trắng mịn thơm lừng!", en: "Step 4: Tap \"Steam Fluffy Dim Sum\"!" },
      cookingTxt:{ vi: "🥟 Khói nghi ngút… bánh bao cười & há cảo tôm chín thơm mềm!", en: "🥟 Steaming fluffy baozi & shrimp dumplings…" },
      applianceImg: KIMG("ladle"), sfx: "rotnuoc", list: HOTPOT_ITEMS
    },
    {
      id: "boba", vi: "Trà Sữa Trân Châu", en: "Bubble Milk Tea", thumb: FIMG("milk"), sauceType: "sweet",
      toolImg: FIMG("milk"), toolName: { vi: "Rót trà sữa & Trân châu", en: "Pour Tea & Boba Pearls" },
      step1Hint: { vi: "Bước 1: Chạm hộp Sữa Tươi 3 lần để rót trà sữa kem dâu & trân châu đen óng vào ly!", en: "Step 1: Tap the milk 3 times to pour creamy boba tea!" },
      step2Hint: { vi: "Bước 2: Chọn 3 loại trái cây & topping có ⭐ trong Tủ Lạnh thả lên kem tươi!", en: "Step 2: Top with 3 juicy fruits & treats from the fridge!" },
      step3Hint: { vi: "Bước 3: Rưới mật ong caramen hoặc rắc cốm cầu vồng lên đỉnh ly trà sữa nhé!", en: "Step 3: Drizzle sweet syrup or rainbow sprinkles!" },
      step4Btn:  { vi: "🧋 Lắc Đều & Cắm Ống Hút!", en: "🧋 Shake & Add Straw!" },
      step4Hint: { vi: "Bước 4: Bấm \"Lắc Đều & Cắm Ống Hút\" cho ly trà sữa trân châu mát rượi nào!", en: "Step 4: Tap \"Shake & Add Straw\"!" },
      cookingTxt:{ vi: "🧋 Lắc lắc mát lạnh… trân châu dai giòn, trà sữa thơm béo tuyệt đỉnh!", en: "🧋 Shaking icy sweet bubble milk tea…" },
      applianceImg: KIMG("cup"), sfx: "rotnuoc", list: SMOOTHIE_FRUITS
    },
    {
      id: "flan", vi: "Bánh Flan Caramen", en: "Caramel Flan", thumb: FIMG("caramel flan"), sauceType: "sweet",
      toolImg: KIMG("whisk"), toolName: { vi: "Đánh trứng sữa mịn tan", en: "Whisk Custard Cream" },
      step1Hint: { vi: "Bước 1: Chạm Phới Đánh Kem 3 lần để đánh mịn trứng sữa & đổ lên lớp caramen vàng óng!", en: "Step 1: Tap the whisk 3 times to whip silky custard!" },
      step2Hint: { vi: "Bước 2: Chọn 3 trái cây & kẹo ngọt có ⭐ trong Tủ Lạnh trang trí quanh bánh Flan!", en: "Step 2: Decorate your flan with 3 berries & treats!" },
      step3Hint: { vi: "Bước 3: Rưới mật ong, mứt dâu hoặc sốt sô-cô-la bóng mượt lên đỉnh bánh Flan!", en: "Step 3: Pour golden caramel or berry jam!" },
      step4Btn:  { vi: "🍮 Ướp Lạnh Mát Tan!", en: "🍮 Chill Silky Flan!" },
      step4Hint: { vi: "Bước 4: Bấm \"Ướp Lạnh Mát Tan\" để hoàn thiện đĩa bánh Flan núng nính siêu ngon!", en: "Step 4: Tap \"Chill Silky Flan\"!" },
      cookingTxt:{ vi: "🍮 Mát lạnh núng nính… bánh Flan caramen ngọt tan trong miệng!", en: "🍮 Chilling glossy golden caramel flan…" },
      applianceImg: KIMG("electric mixer"), sfx: "star2", list: CAKE_TOPPINGS
    },
    {
      id: "croissant", vi: "Bánh Sừng Bò", en: "Butter Croissant", thumb: FIMG("croissant"), sauceType: "sweet",
      toolImg: KIMG("rolling pin"), toolName: { vi: "Cán bột bơ & Cuộn sừng bò", en: "Roll Flaky Butter Dough" },
      step1Hint: { vi: "Bước 1: Chạm cây cán bột 3 lần để cán bột bơ Pháp ngàn lớp & cuộn thành bánh sừng bò!", en: "Step 1: Tap the rolling pin 3 times to roll flaky croissants!" },
      step2Hint: { vi: "Bước 2: Chọn 3 món ngọt có ⭐ trong Tủ Lạnh bày kèm bánh sừng bò nhé!", en: "Step 2: Add 3 sweet bakery treats!" },
      step3Hint: { vi: "Bước 3: Phết mứt dâu đỏ, mật ong hoặc sốt sô-cô-la lên bánh cho thật thơm béo!", en: "Step 3: Brush honey, berry jam or chocolate!" },
      step4Btn:  { vi: "🔥 Nướng Lò 180°C Vàng Giòn!", en: "🔥 Bake Golden Croissants!" },
      step4Hint: { vi: "Bước 4: Bấm \"Nướng Lò 180°C\" cho bánh sừng bò nở phồng giòn rụm thơm bơ!", en: "Step 4: Tap \"Bake Golden Croissants\"!" },
      cookingTxt:{ vi: "🥐 Nở phồng vàng ruộm… mùi bơ Pháp nướng lò thơm khắp gian bếp!", en: "🥐 Baking flaky golden butter croissants…" },
      applianceImg: KIMG("oven"), sfx: "flame", list: CAKE_TOPPINGS
    },
    {
      id: "cookie", vi: "Bánh Quy Sô-cô-la", en: "Choco Cookies", thumb: FIMG("cookie"), sauceType: "sweet",
      toolImg: KIMG("whisk"), toolName: { vi: "Trộn bột bơ & Nặn bánh quy", en: "Mix Cookie Dough" },
      step1Hint: { vi: "Bước 1: Chạm Phới Trộn Bột 3 lần để nhào bột bơ thơm & nặn bánh quy tròn xoe!", en: "Step 1: Tap the whisk 3 times to shape chocolate chip cookies!" },
      step2Hint: { vi: "Bước 2: Chọn 3 loại sô-cô-la, trái cây có ⭐ trong Tủ Lạnh gắn lên bánh quy!", en: "Step 2: Press 3 chocolate chips & sweets onto cookies!" },
      step3Hint: { vi: "Bước 3: Rưới thêm sốt sô-cô-la tan chảy hoặc cốm cầu vồng lấp lánh!", en: "Step 3: Drizzle chocolate syrup or rainbow sprinkles!" },
      step4Btn:  { vi: "🔥 Nướng Lò Thơm Giòn!", en: "🔥 Bake Warm Cookies!" },
      step4Hint: { vi: "Bước 4: Bấm \"Nướng Lò Thơm Giòn\" để bánh quy chín vàng sô-cô-la tan chảy nhé!", en: "Step 4: Tap \"Bake Warm Cookies\"!" },
      cookingTxt:{ vi: "🍪 Giòn rụm ấm nóng… sô-cô-la tan chảy thơm lừng cả nhà!", en: "🍪 Baking warm gooey chocolate chip cookies…" },
      applianceImg: KIMG("oven"), sfx: "flame", list: CAKE_TOPPINGS
    },
    {
      id: "popcorn", vi: "Bắp Rang Bơ", en: "Butter Popcorn", thumb: FIMG("popcorn"), sauceType: "sweet",
      toolImg: KIMG("cooking oil"), toolName: { vi: "Đun bơ vàng & Đổ hạt bắp", en: "Melt Butter & Add Corn" },
      step1Hint: { vi: "Bước 1: Chạm chai dầu bơ 3 lần để đun bơ vàng thơm & đổ hạt bắp vào nồi nổ!", en: "Step 1: Tap 3 times to melt golden butter & add popcorn!" },
      step2Hint: { vi: "Bước 2: Chọn 3 hương vị ngọt ngon có ⭐ trong Tủ Lạnh trộn cùng bắp rang!", en: "Step 2: Pick 3 fun popcorn mix-ins!" },
      step3Hint: { vi: "Bước 3: Rưới mật ong caramen hoặc cốm cầu vồng cho hộp bắp rang siêu rực rỡ!", en: "Step 3: Drizzle caramel honey or sprinkles!" },
      step4Btn:  { vi: "🍿 Nổ Bắp Lách Tách Bùng Nổ!", en: "🍿 Pop Fluffy Popcorn!" },
      step4Hint: { vi: "Bước 4: Bấm \"Nổ Bắp Lách Tách\" xem hạt bắp nổ bung trắng mịn thơm bơ nhé!", en: "Step 4: Tap \"Pop Fluffy Popcorn\"!" },
      cookingTxt:{ vi: "🍿 Bốp bốp lách tách… bắp rang bơ nở đầy ắp hộp rạp chiếu phim!", en: "🍿 Pop-pop-pop! Fluffy golden butter popcorn!" },
      applianceImg: KIMG("pan"), sfx: "flame", list: CAKE_TOPPINGS
    },
    {
      id: "friedchicken", vi: "Gà Rán Giòn Rụm", en: "Crispy Chicken", thumb: FIMG("crispy fried chicken"), sauceType: "savory",
      toolImg: KIMG("cooking oil"), toolName: { vi: "Tẩm bột giòn & Đun chảo dầu", en: "Coat & Heat Fryer" },
      step1Hint: { vi: "Bước 1: Chạm chai dầu ăn 3 lần để tẩm bột chiên giòn cho đùi gà & làm nóng chảo!", en: "Step 1: Tap oil 3 times to coat crispy chicken & heat pan!" },
      step2Hint: { vi: "Bước 2: Chọn 3 món ăn kèm có ⭐ trong Tủ Lạnh xếp cùng đĩa gà rán!", en: "Step 2: Add 3 crispy sides from the fridge!" },
      step3Hint: { vi: "Bước 3: Rưới tương cà đỏ rực hoặc rắc phô mai lắc thơm béo lên đĩa gà rán!", en: "Step 3: Add ketchup or cheesy seasoning!" },
      step4Btn:  { vi: "🍗 Chiên Giòn Vàng Ruộm!", en: "🍗 Fry Crispy Golden!" },
      step4Hint: { vi: "Bước 4: Bấm \"Chiên Giòn Vàng Ruộm\" cho lớp vỏ gà rán giòn tan hấp dẫn nhé!", en: "Step 4: Tap \"Fry Crispy Golden\"!" },
      cookingTxt:{ vi: "🍗 Xèo xèo giòn rụm… đùi gà rán vàng ươm thơm nức mũi!", en: "🍗 Frying crispy golden chicken drumsticks…" },
      applianceImg: KIMG("spatula"), sfx: "flame", list: BURGER_FILLINGS
    },
    {
      id: "pizza", vi: "Pizza", en: "Pizza", thumb: FIMG("pizza"), sauceType: "savory",
      toolImg: KIMG("rolling pin"), toolName: { vi: "Cán bột & Phết sốt", en: "Roll Dough & Sauce" },
      step1Hint: { vi: "Bước 1: Chạm vào cây cán bột 3 lần để cán đế Pizza & phết sốt đỏ nhé!", en: "Step 1: Tap the rolling pin 3 times to roll & sauce the pizza!" },
      step2Hint: { vi: "Bước 2: Mở Tủ Lạnh bên phải, chọn ít nhất 3 topping ngon xếp lên bánh!", en: "Step 2: Pick at least 3 toppings from the fridge!" },
      step3Hint: { vi: "Bước 3: Chọn 1–2 chai gia vị / sốt bên dưới rưới lên bánh cho thật đậm đà!", en: "Step 3: Drizzle a sauce or spice on top!" },
      step4Btn:  { vi: "🔥 Cho Vào Lò Nướng 180°C!", en: "🔥 Bake in Brick Oven!" },
      step4Hint: { vi: "Bước 4: Đủ nguyên liệu rồi! Bấm \"Cho Vào Lò Nướng\" cho bánh vàng giòn!", en: "Step 4: Tap \"Bake in Brick Oven\"!" },
      cookingTxt:{ vi: "🔥 Lò nướng đang tỏa nhiệt… phô mai tan chảy thơm phức!", en: "🔥 Baking crispy golden cheese pizza…" },
      applianceImg: KIMG("oven"), sfx: "flame", list: PIZZA_TOPPINGS
    },
    {
      id: "burger", vi: "Burger", en: "Burger", thumb: FIMG("hamburger"), sauceType: "savory",
      toolImg: KIMG("knife"), toolName: { vi: "Thái rau & Chuẩn bị vỏ bánh", en: "Chop Lettuce & Prep Bun" },
      step1Hint: { vi: "Bước 1: Chạm vào Dao & Thớt 3 lần để thái rau xà lách và đặt đế bánh mì!", en: "Step 1: Tap the Knife 3 times to prep bun & fresh lettuce!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 tầng nhân ngon (thịt nướng, phô mai, trứng, cà chua...) xếp chồng cao!", en: "Step 2: Stack at least 3 delicious burger fillings!" },
      step3Hint: { vi: "Bước 3: Rưới tương cà hoặc phô mai béo ngậy lên tầng nhân nào!", en: "Step 3: Squeeze sauce on your burger!" },
      step4Btn:  { vi: "🍔 Kẹp Nắp Bánh & Cắm Cờ!", en: "🍔 Top Bun & Flag!" },
      step4Hint: { vi: "Bước 4: Xếp tầng siêu hấp dẫn rồi! Bấm \"Kẹp Nắp Bánh\" hoàn thiện Burger!", en: "Step 4: Tap \"Top Bun & Flag\"!" },
      cookingTxt:{ vi: "🍔 Úp nắp bánh mè thơm lừng & cắm cờ đầu bếp nhí!", en: "🍔 Placing sesame bun & chef flag!" },
      applianceImg: KIMG("chopping board"), sfx: "star1", list: BURGER_FILLINGS
    },
    {
      id: "frypan", vi: "Chảo Chiên", en: "Sizzling Pan", thumb: FIMG("fried egg"), sauceType: "savory",
      toolImg: KIMG("cooking oil"), toolName: { vi: "Đổ dầu & Làm nóng chảo", en: "Pour Oil & Heat Pan" },
      step1Hint: { vi: "Bước 1: Chạm chai Dầu Ăn 3 lần để láng dầu và làm nóng chảo trên bếp ga!", en: "Step 1: Tap Cooking Oil 3 times to heat the skillet!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 món (trứng ốp la, xúc xích, bít tết, cá hồi, rau củ) thả vào chảo!", en: "Step 2: Drop at least 3 foods into the sizzling pan!" },
      step3Hint: { vi: "Bước 3: Rắc hạt tiêu hoặc sốt cà chua cho chảo xèo xèo thơm lừng!", en: "Step 3: Season with pepper or sauce!" },
      step4Btn:  { vi: "🍳 Bật Lửa Chiên Xèo Xèo!", en: "🍳 Sizzle & Flip!" },
      step4Hint: { vi: "Bước 4: Bấm \"Bật Lửa Chiên Xèo Xèo\" và đảo đều bằng xẻng bếp nhé!", en: "Step 4: Tap \"Sizzle & Flip\"!" },
      cookingTxt:{ vi: "🍳 Xèo xèo xèo… trứng vàng ươm, xúc xích thơm nức mũi!", en: "🍳 Sizzling golden in the skillet…" },
      applianceImg: KIMG("spatula"), sfx: "flame", list: FRYPAN_ITEMS
    },
    {
      id: "soup", vi: "Súp Nóng", en: "Hot Soup", thumb: FIMG("soup"), sauceType: "savory",
      toolImg: KIMG("pitcher"), toolName: { vi: "Đổ nước dùng vào nồi", en: "Pour Golden Broth" },
      step1Hint: { vi: "Bước 1: Chạm bình nước dùng 3 lần để đổ đầy nồi súp trên bếp ga nhé!", en: "Step 1: Tap the pitcher 3 times to fill the soup pot!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 loại rau củ tươi ngon (cà rốt, ngô, bông cải, bí đỏ...) thả vào nồi!", en: "Step 2: Drop at least 3 veggies into the pot!" },
      step3Hint: { vi: "Bước 3: Nêm thêm chút tiêu thơm hoặc gia vị cho nồi súp thật ngọt nước!", en: "Step 3: Add seasoning to the broth!" },
      step4Btn:  { vi: "🔥 Bật Bếp Khuấy Nồi Súp!", en: "🔥 Simmer & Stir Soup!" },
      step4Hint: { vi: "Bước 4: Bấm \"Bật Bếp Khuấy Nồi Súp\" cho khói thơm bay nghi ngút nào!", en: "Step 4: Tap \"Simmer & Stir Soup\"!" },
      cookingTxt:{ vi: "🍲 Sùng sục sùng sục… Muôi đang khuấy nồi súp rau củ nóng hổi!", en: "🍲 Ladle stirring bubbling hot veggie soup…" },
      applianceImg: KIMG("ladle"), sfx: "rotnuoc", list: SOUP_VEGGIES
    },
    {
      id: "cake", vi: "Bánh Kem", en: "Cake", thumb: FIMG("birthday cake"), sauceType: "sweet",
      toolImg: KIMG("whisk"), toolName: { vi: "Đánh kem & Phủ bánh", en: "Whip & Frost Cake" },
      step1Hint: { vi: "Bước 1: Chọn màu kem yêu thích rồi chạm Phới Đánh Kem 3 lần để phủ mịn bánh 2 tầng!", en: "Step 1: Pick a color & tap the Whisk 3 times to frost the cake!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 trái cây & bánh kẹo trang trí xung quanh bánh sinh nhật!", en: "Step 2: Decorate with at least 3 fruits & sweets!" },
      step3Hint: { vi: "Bước 3: Rưới thêm sốt sô-cô-la, mật ong hoặc rắc cốm cầu vồng lấp lánh!", en: "Step 3: Add chocolate syrup or rainbow sprinkles!" },
      step4Btn:  { vi: "🎂 Thắp & Thổi Nến Chúc Mừng!", en: "🎂 Blow Birthday Candles!" },
      step4Hint: { vi: "Bước 4: Bánh sinh nhật lộng lẫy quá! Bấm \"Thổi Nến\" ước một điều ước nào!", en: "Step 4: Tap \"Blow Birthday Candles\"!" },
      cookingTxt:{ vi: "🎂 Phù… Chúc Mừng Sinh Nhật! Ngọn nến lung linh tắt rồi!", en: "🎂 Making a sweet birthday wish…" },
      applianceImg: KIMG("electric mixer"), sfx: "wind", list: CAKE_TOPPINGS
    },
    {
      id: "pancake", vi: "Bánh Kếp", en: "Pancakes", thumb: FIMG("pancake"), sauceType: "sweet",
      toolImg: KIMG("whisk"), toolName: { vi: "Đổ bột nướng 3 lớp bánh", en: "Pour 3 Fluffy Pancakes" },
      step1Hint: { vi: "Bước 1: Chạm Phới Trộn Bột 3 lần để nướng chồng 3 chiếc bánh kếp vàng xốp!", en: "Step 1: Tap the Whisk 3 times to stack 3 golden pancakes!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 trái cây tươi & bơ kem xếp lên đỉnh bánh kếp!", en: "Step 2: Top with at least 3 fresh fruits & treats!" },
      step3Hint: { vi: "Bước 3: Rưới mật ong vàng óng hoặc mứt dâu ngọt lịm lên bánh nhé!", en: "Step 3: Pour golden honey or berry jam!" },
      step4Btn:  { vi: "✨ Áp Chảo Vàng Ươm!", en: "✨ Golden Griddle Finish!" },
      step4Hint: { vi: "Bước 4: Bấm \"Áp Chảo Vàng Ươm\" cho bánh kếp thơm mùi bơ sữa nào!", en: "Step 4: Tap \"Golden Griddle Finish\"!" },
      cookingTxt:{ vi: "🥞 Thơm nức mùi bơ mật ong nóng hổi!", en: "🥞 Warm buttery honey pancakes ready!" },
      applianceImg: KIMG("pan"), sfx: "star1", list: PANCAKE_TOPPINGS
    },
    {
      id: "smoothie", vi: "Sinh Tố", en: "Smoothie", thumb: FIMG("orange juice"), sauceType: "sweet",
      toolImg: FIMG("milk"), toolName: { vi: "Rót sữa tươi & Đá mát", en: "Pour Fresh Milk & Ice" },
      step1Hint: { vi: "Bước 1: Chạm hộp Sữa Tươi 3 lần để rót sữa mát lạnh vào cối xay sinh tố!", en: "Step 1: Tap the Milk 3 times to pour fresh milk!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 loại trái cây tươi thả vào cối xay cầu vồng!", en: "Step 2: Drop at least 3 juicy fruits into the blender!" },
      step3Hint: { vi: "Bước 3: Thêm mật ong ngọt ngào hoặc mứt trái cây cho ly sinh tố cực đỉnh!", en: "Step 3: Add sweet honey or berry jam!" },
      step4Btn:  { vi: "⚡ Bấm Máy Xay Vù Vù!", en: "⚡ Blend Smoothie!" },
      step4Hint: { vi: "Bước 4: Đóng nắp cối rồi! Bấm \"Máy Xay Vù Vù\" xoay đều trái cây nào!", en: "Step 4: Tap \"Blend Smoothie\"!" },
      cookingTxt:{ vi: "⚡ Vù vù vù… Lưỡi dao đang xay nhuyễn trái cây mát lạnh!", en: "⚡ Spinning blades blending icy fruit smoothie…" },
      applianceImg: KIMG("citrus juicer"), sfx: "rotnuoc", list: SMOOTHIE_FRUITS
    },
    {
      id: "icecream", vi: "Ly Kem", en: "Ice Cream", thumb: FIMG("ice cream"), sauceType: "sweet",
      toolImg: KIMG("spoon"), toolName: { vi: "Múc 3 viên kem nhiều vị", en: "Scoop 3 Ice Cream Balls" },
      step1Hint: { vi: "Bước 1: Chọn vị kem yêu thích ở kệ phải (hoặc chạm Muỗng Múc 3 lần) để múc 3 viên kem!", en: "Step 1: Pick flavors or tap the Scoop 3 times for 3 balls!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 topping (dâu tây, anh đào, bánh quy, sô-cô-la...) rắc lên kem!", en: "Step 2: Add at least 3 yummy toppings!" },
      step3Hint: { vi: "Bước 3: Rưới sốt sô-cô-la, mứt dâu hoặc rắc cốm cầu vồng lấp lánh!", en: "Step 3: Drizzle syrup or rainbow sprinkles!" },
      step4Btn:  { vi: "🍨 Cắm Bánh Quế & Ướp Lạnh!", en: "🍨 Add Wafer & Chill!" },
      step4Hint: { vi: "Bước 4: Bấm \"Cắm Bánh Quế & Ướp Lạnh\" hoàn thiện ly kem siêu khổng lồ!", en: "Step 4: Tap \"Add Wafer & Chill\"!" },
      cookingTxt:{ vi: "❄️ Làn khói mát lạnh tỏa ra… Ly kem cầu vồng tuyệt đẹp!", en: "❄️ Chilling your rainbow sundae…" },
      applianceImg: KIMG("cup"), sfx: "star2", list: ICECREAM_TOPPINGS
    },
    {
      id: "noodle", vi: "Mì & Phở", en: "Hot Noodles", thumb: FIMG("noodle"), sauceType: "savory",
      toolImg: KIMG("pitcher"), toolName: { vi: "Chan nước dùng vào tô mì", en: "Pour Hot Broth" },
      step1Hint: { vi: "Bước 1: Chạm bình nước dùng 3 lần để chan nước súp thơm vào tô mì nóng hổi nhé!", en: "Step 1: Tap the pitcher 3 times to pour hot broth over the noodles!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 đồ ăn kèm trong tủ lạnh (trứng luộc, thịt, nấm, ngô, rau xanh...) cho vào tô!", en: "Step 2: Add at least 3 tasty noodle toppings!" },
      step3Hint: { vi: "Bước 3: Nêm chút tiêu thơm hoặc nước sốt đậm đà cho tô mì thêm tuyệt hảo!", en: "Step 3: Season your hot noodle bowl!" },
      step4Btn:  { vi: "🍜 Đun Nóng & Cắm Đũa!", en: "🍜 Simmer & Serve!" },
      step4Hint: { vi: "Bước 4: Đủ topping rồi! Bấm \"Đun Nóng & Cắm Đũa\" cho tô mì bốc khói nghi ngút nào!", en: "Step 4: Tap \"Simmer & Serve\"!" },
      cookingTxt:{ vi: "🍜 Sùng sục thơm lừng… Tô mì nóng hổi sắp xong rồi!", en: "🍜 Steaming hot noodle bowl almost ready…" },
      applianceImg: KIMG("ladle"), sfx: "rotnuoc", list: NOODLE_ITEMS
    },
    {
      id: "sushi", vi: "Sushi Cuộn", en: "Sushi Roll", thumb: FIMG("sushi"), sauceType: "savory",
      toolImg: KIMG("spoon"), toolName: { vi: "Trải rong biển & Dàn cơm", en: "Spread Seaweed & Rice" },
      step1Hint: { vi: "Bước 1: Chạm chiếc muỗng 3 lần để trải lá rong biển xanh và dàn cơm trắng dẻo thơm nhé!", en: "Step 1: Tap the spoon 3 times to spread seaweed & sushi rice!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 nhân tươi ngon (cá hồi, quả bơ, dưa chuột, trứng...) xếp dọc lên cơm!", en: "Step 2: Line up at least 3 fresh sushi fillings!" },
      step3Hint: { vi: "Bước 3: Rưới chút sốt thơm hoặc gia vị lên nhân cho thật tròn vị Nhật Bản!", en: "Step 3: Drizzle tasty sushi sauce!" },
      step4Btn:  { vi: "🍣 Cuộn Tròn & Cắt Khoanh!", en: "🍣 Roll & Slice Sushi!" },
      step4Hint: { vi: "Bước 4: Nhân đầy ắp rồi! Bấm \"Cuộn Tròn & Cắt Khoanh\" để tạo đĩa Sushi siêu đẹp!", en: "Step 4: Tap \"Roll & Slice Sushi\"!" },
      cookingTxt:{ vi: "🍣 Cuộn thật chặt tay… cắt từng khoanh Sushi tròn xoe!", en: "🍣 Rolling & slicing neat sushi rolls…" },
      applianceImg: KIMG("chopping board"), sfx: "star1", list: SUSHI_ITEMS
    },
    {
      id: "sandwich", vi: "Bánh Mì Kẹp", en: "Sandwich", thumb: FIMG("sandwich"), sauceType: "savory",
      toolImg: KIMG("knife"), toolName: { vi: "Cắt bánh mì & Phết bơ", en: "Slice & Butter Bread" },
      step1Hint: { vi: "Bước 1: Chạm con dao 3 lần để đặt lát bánh mì gối vàng ươm và phết bơ thơm nhé!", en: "Step 1: Tap the knife 3 times to prep buttered toast!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 tầng nhân (trứng ốp la, phô mai, thịt, cà chua, xà lách...) xếp lên bánh!", en: "Step 2: Stack at least 3 sandwich layers!" },
      step3Hint: { vi: "Bước 3: Rưới tương cà hoặc sốt phô mai béo ngậy cho chiếc bánh thêm ngon!", en: "Step 3: Squeeze sauce on your sandwich!" },
      step4Btn:  { vi: "🥪 Úp Bánh & Cắt Đôi!", en: "🥪 Press & Cut Half!" },
      step4Hint: { vi: "Bước 4: Xếp tầng siêu ngon rồi! Bấm \"Úp Bánh & Cắt Đôi\" để hoàn thành bữa sáng nào!", en: "Step 4: Tap \"Press & Cut Half\"!" },
      cookingTxt:{ vi: "🥪 Ép bánh nóng giòn & cắt đôi đẹp mắt quá!", en: "🥪 Toasting crispy golden sandwich…" },
      applianceImg: KIMG("chopping board"), sfx: "star1", list: SANDWICH_ITEMS
    },
    {
      id: "salad", vi: "Salad Tươi", en: "Fresh Salad", thumb: FIMG("salad"), sauceType: "savory",
      toolImg: KIMG("spoon"), toolName: { vi: "Rửa sạch rau xanh vào bát", en: "Wash Fresh Greens" },
      step1Hint: { vi: "Bước 1: Chạm chiếc muỗng gỗ 3 lần để rửa sạch rau xanh tươi giòn cho vào tô lớn nhé!", en: "Step 1: Tap the spoon 3 times to wash crisp salad greens!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 loại rau củ & trái cây (cà chua, bơ, ngô, dâu tây, trứng...) cho vào tô!", en: "Step 2: Toss in at least 3 fresh veggies & fruits!" },
      step3Hint: { vi: "Bước 3: Rưới dầu ô-liu hoặc nước sốt trộn salad cho giòn ngon đậm vị!", en: "Step 3: Drizzle olive oil or dressing!" },
      step4Btn:  { vi: "🥗 Trộn Đều Bát Salad!", en: "🥗 Toss Fresh Salad!" },
      step4Hint: { vi: "Bước 4: Đầy màu sắc vitamin rồi! Bấm \"Trộn Đều Bát Salad\" để hoàn thành nhé!", en: "Step 4: Tap \"Toss Fresh Salad\"!" },
      cookingTxt:{ vi: "🥗 Trộn đều tay… Bát Salad giòn rụm đầy đủ dinh dưỡng!", en: "🥗 Tossing colorful crunchy salad…" },
      applianceImg: KIMG("spoon"), sfx: "star2", list: SALAD_ITEMS
    },
    {
      id: "skewer", vi: "Xiên Nướng", en: "BBQ Skewers", thumb: FIMG("skewer"), sauceType: "savory",
      toolImg: KIMG("spatula"), toolName: { vi: "Nhóm than & Đặt que xiên", en: "Light Grill & Skewers" },
      step1Hint: { vi: "Bước 1: Chạm xẻng bếp 3 lần để nhóm bếp than hồng rực rỡ và đặt que xiên tre lên vỉ nhé!", en: "Step 1: Tap the spatula 3 times to heat the BBQ grill!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 đồ nướng ngon (thịt, xúc xích, bắp ngô, nấm, ớt chuông...) xiên lên que!", en: "Step 2: Skewer at least 3 BBQ favorites!" },
      step3Hint: { vi: "Bước 3: Quét thêm sốt nướng cay nhẹ hoặc hạt tiêu cho thơm nức mũi nào!", en: "Step 3: Brush tasty BBQ sauce!" },
      step4Btn:  { vi: "🔥 Nướng Than Hồng Xèo Xèo!", en: "🔥 Sizzle on the Grill!" },
      step4Hint: { vi: "Bước 4: Đủ xiên ngon rồi! Bấm \"Nướng Than Hồng\" cho vàng ruộm thơm lừng nhé!", en: "Step 4: Tap \"Sizzle on the Grill\"!" },
      cookingTxt:{ vi: "🔥 Xèo xèo… khói thơm bay lên, xiên nướng vàng ruộm quá!", en: "🔥 Sizzling smoky golden BBQ skewers…" },
      applianceImg: KIMG("spatula"), sfx: "flame", list: SKEWER_ITEMS
    },
    {
      id: "pasta", vi: "Mì Ý", en: "Spaghetti", thumb: FIMG("pasta"), sauceType: "savory",
      toolImg: KIMG("ladle"), toolName: { vi: "Luộc sợi mì Ý vàng óng", en: "Boil Golden Pasta" },
      step1Hint: { vi: "Bước 1: Chạm chiếc muôi 3 lần để vớt sợi mì Ý vàng óng cuộn tròn thật đẹp lên đĩa nhé!", en: "Step 1: Tap the ladle 3 times to plate golden spaghetti!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 nguyên liệu ngon (cà chua, thịt viên, phô mai, nấm...) xếp lên mì Ý!", en: "Step 2: Add at least 3 tasty pasta toppings!" },
      step3Hint: { vi: "Bước 3: Rưới sốt cà chua đỏ au hoặc rắc phô mai béo ngậy lên đĩa mì nào!", en: "Step 3: Pour red tomato sauce or cheese!" },
      step4Btn:  { vi: "🍝 Trộn Mì Sốt Nóng Hổi!", en: "🍝 Toss Hot Spaghetti!" },
      step4Hint: { vi: "Bước 4: Bấm \"Trộn Mì Sốt Nóng Hổi\" cho sợi mì quyện đều sốt thơm ngon nhé!", en: "Step 4: Tap \"Toss Hot Spaghetti\"!" },
      cookingTxt:{ vi: "🍝 Trộn đều tay… đĩa mì Ý sốt đỏ thơm lừng như nhà hàng!", en: "🍝 Tossing restaurant-style spaghetti…" },
      applianceImg: KIMG("pan"), sfx: "star1", list: PASTA_ITEMS
    },
    {
      id: "hotdog", vi: "Bánh Xúc Xích", en: "Hot Dog", thumb: FIMG("hotdog"), sauceType: "savory",
      toolImg: KIMG("knife"), toolName: { vi: "Xẻ bánh mì & Kẹp xúc xích", en: "Slice Bun & Add Hotdog" },
      step1Hint: { vi: "Bước 1: Chạm con dao 3 lần để xẻ đôi ổ bánh mì mềm vàng và đặt xúc xích thơm vào giữa nhé!", en: "Step 1: Tap the knife 3 times to prep the warm hotdog bun!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 topping giòn ngon (phô mai, dưa chuột, cà chua, ngô...) rắc lên bánh!", en: "Step 2: Load at least 3 crunchy hotdog toppings!" },
      step3Hint: { vi: "Bước 3: Xịt đường tương cà đỏ rực hoặc sốt phô mai vàng óng lên trên nào!", en: "Step 3: Zigzag ketchup or cheese sauce!" },
      step4Btn:  { vi: "🌭 Nướng Giòn & Hoàn Thành!", en: "🌭 Toast & Serve Hotdog!" },
      step4Hint: { vi: "Bước 4: Bấm \"Nướng Giòn\" cho chiếc bánh mì xúc xích nóng hổi thơm phức nhé!", en: "Step 4: Tap \"Toast & Serve Hotdog\"!" },
      cookingTxt:{ vi: "🌭 Vỏ bánh giòn rụm, xúc xích nóng hổi hấp dẫn quá!", en: "🌭 Toasting warm crispy hotdog…" },
      applianceImg: KIMG("oven"), sfx: "flame", list: HOTDOG_ITEMS
    },
    {
      id: "cupcake", vi: "Cupcake", en: "Cupcake", thumb: FIMG("cupcake"), sauceType: "sweet",
      toolImg: KIMG("whisk"), toolName: { vi: "Bắt bông kem xoắn ốc", en: "Swirl Cupcake Frosting" },
      step1Hint: { vi: "Bước 1: Chọn màu kem yêu thích rồi chạm Phới Đánh Kem 3 lần để bắt bông kem xoắn ốc thật xinh!", en: "Step 1: Pick a color & tap the whisk 3 times to swirl frosting!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 loại trái cây & kẹo ngọt (dâu tây, anh đào, sô-cô-la...) cắm lên đỉnh kem!", en: "Step 2: Decorate with at least 3 berries & sweets!" },
      step3Hint: { vi: "Bước 3: Rắc thêm cốm cầu vồng hoặc sốt sô-cô-la cho chiếc bánh Cupcake lấp lánh nào!", en: "Step 3: Add sprinkles or chocolate drizzle!" },
      step4Btn:  { vi: "🧁 Làm Lạnh & Tỏa Sáng!", en: "🧁 Sparkle & Finish!" },
      step4Hint: { vi: "Bước 4: Chiếc Cupcake xinh xỉu rồi! Bấm nút xanh để hoàn thiện nhé!", en: "Step 4: Tap to finish your cupcake!" },
      cookingTxt:{ vi: "🧁 Lấp lánh sao ngọt… chiếc bánh Cupcake công chúa xong rồi!", en: "🧁 Sparkling sweet princess cupcake ready!" },
      applianceImg: KIMG("electric mixer"), sfx: "star2", list: CAKE_TOPPINGS
    },
    {
      id: "donut", vi: "Bánh Donut", en: "Donut", thumb: FIMG("donut"), sauceType: "sweet",
      toolImg: KIMG("whisk"), toolName: { vi: "Nhúng lớp kem ngọt bóng", en: "Dip Sweet Glaze" },
      step1Hint: { vi: "Bước 1: Chọn màu kem phủ rồi chạm Phới 3 lần để nhúng lớp kem bóng bẩy lên chiếc bánh vòng Donut!", en: "Step 1: Pick a glaze color & tap 3 times to dip the donut!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 topping (dâu, anh đào, bánh quy, kẹo ngọt...) rắc quanh vòng bánh!", en: "Step 2: Decorate around the donut ring!" },
      step3Hint: { vi: "Bước 3: Rưới thêm sốt sô-cô-la, mật ong hoặc cốm màu cầu vồng cực bắt mắt!", en: "Step 3: Drizzle sweet glaze or sprinkles!" },
      step4Btn:  { vi: "🍩 Sấy Khô Lớp Kem Bóng!", en: "🍩 Set Glossy Glaze!" },
      step4Hint: { vi: "Bước 4: Bấm nút xanh để sấy bóng lớp kem ngọt cho chiếc Donut thơm mềm nhé!", en: "Step 4: Tap to set your shiny donut!" },
      cookingTxt:{ vi: "🍩 Lớp kem bóng mượt thơm mùi vani dâu ngọt lịm!", en: "🍩 Setting sweet shiny donut glaze!" },
      applianceImg: KIMG("oven"), sfx: "star2", list: CAKE_TOPPINGS
    },
    {
      id: "hotpot", vi: "Nồi Lẩu", en: "Hot Pot", thumb: FIMG("hot pot"), sauceType: "savory",
      toolImg: KIMG("pitcher"), toolName: { vi: "Đổ nước lẩu thơm ngọt", en: "Pour Hotpot Broth" },
      step1Hint: { vi: "Bước 1: Chạm bình nước dùng 3 lần để đổ đầy nước lẩu thơm lừng vào nồi trên bếp nhé!", en: "Step 1: Tap the pitcher 3 times to fill the hotpot!" },
      step2Hint: { vi: "Bước 2: Chọn ít nhất 3 đồ nhúng lẩu (cá hồi, thịt bò, nấm, ngô, bông cải...) thả vào nồi!", en: "Step 2: Drop at least 3 fresh hotpot ingredients!" },
      step3Hint: { vi: "Bước 3: Nêm thêm chút nước sốt hoặc tiêu thơm cho nồi lẩu thật tròn vị!", en: "Step 3: Season your bubbling hotpot!" },
      step4Btn:  { vi: "🍲 Đun Sôi Nồi Lẩu Nóng Hổi!", en: "🍲 Boil Bubbling Hotpot!" },
      step4Hint: { vi: "Bước 4: Bấm \"Đun Sôi Nồi Lẩu\" cho nồi lẩu sôi sùng sục thơm nức cả nhà nhé!", en: "Step 4: Tap \"Boil Bubbling Hotpot\"!" },
      cookingTxt:{ vi: "🍲 Ùng ục ùng ục… Nồi lẩu thập cẩm nóng hổi ngon tuyệt!", en: "🍲 Bubbling delicious family hotpot…" },
      applianceImg: KIMG("ladle"), sfx: "rotnuoc", list: HOTPOT_ITEMS
    }
  ];

  const GUESTS = [BANK.animals[0], BANK.animals[1], BANK.animals[7], BANK.animals[8], BANK.animals[9]];

  const COOK_THEMES = [
    { key: "bistro", label: "🏡 Bếp Nắng", cls: "is-theme-bistro" },
    { key: "bakery", label: "🌸 Tiệm Bánh", cls: "is-theme-bakery" },
    { key: "beach",  label: "🏖️ Bếp Biển",  cls: "is-theme-beach" }
  ];

  const COOK_GUEST_CRY = [
    { re: /cat|mèo/,            mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/cat.mp3" },
    { re: /dog|puppy|chó|cún/,  mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/dog.mp3" },
    { re: /duck|vịt/,           mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/duck.mp3" },
    { re: /cow|bò/,             mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/cow.mp3" },
    { re: /pig|lợn|heo/,        mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/pig.mp3" },
    { re: /lion|sư tử/,         mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/lion.mp3" },
    { re: /tiger|hổ/,           mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/tiger.mp3" },
    { re: /elephant|voi/,       mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/elephant.mp3" },
    { re: /frog|ếch/,           mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/frog.mp3" },
    { re: /rooster|chicken|gà/, mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/rooster.mp3" },
    { re: /bear|panda|gấu/,     mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/bear.mp3" },
    { re: /monkey|khỉ/,         mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/monkey.mp3" },
    { re: /horse|ngựa/,         mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/horse.mp3" },
    { re: /sheep|cừu/,          mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/sheep.mp3" },
    { re: /bird|chim|rabbit|thỏ/, mp3: "/content/amnhac/tu-lieu/sounds/effect/music/animals/bird.mp3" }
  ];

  const KIT_ART = {
    bg: "/app/ui/kitchen/bistro_bg.jpg",
    oven: "/app/ui/kitchen/oven_real.png",
    stove: "/app/ui/kitchen/stove_real.png",
    platter: "/app/ui/kitchen/platter_real.png?v=15.2",
    pizza: "/app/ui/kitchen/pizza_real.png?v=15.2",
    cake: "/app/ui/kitchen/cake_real.png?v=15.2",
    burger: "/app/ui/kitchen/burger_real.png?v=15.2",
    pot: "/app/ui/kitchen/pot_real.png?v=15.2",
    hotpot: "/app/ui/kitchen/hotpot_real.png?v=15.2",
    skillet: "/app/ui/kitchen/skillet_real.png?v=15.2",
    ramen: "/app/ui/kitchen/ramen_real.png?v=15.2",
    blender: "/app/ui/kitchen/blender_real.png?v=15.2",
    icecream: "/app/ui/kitchen/icecream_real.png?v=15.2",
    steak: "/app/ui/kitchen/steak_real.png?v=22.0",
    dimsum: "/app/ui/kitchen/dimsum_real.png?v=22.0",
    flan: "/app/ui/kitchen/flan_real.png?v=22.0",
    sushi: "/app/ui/kitchen/sushi_real.png?v=22.0",
    boba: "/app/ui/kitchen/boba_real.png?v=22.0",
    croissant: "/app/ui/kitchen/croissant_real.png?v=22.0",
    cookie: "/app/ui/kitchen/cookie_real.png?v=22.0",
    popcorn: "/app/ui/kitchen/popcorn_real.png?v=22.0",
    pasta: "/app/ui/kitchen/pasta_real.png?v=22.0"
  };

  const DISH_META = {
    pizza:        { station: "oven",    badge: "🔥 Lò Nướng",  tag: "Phô mai kéo sợi giòn rụm!",   art: KIT_ART.pizza },
    croissant:    { station: "oven",    badge: "🥐 Lò Nướng",  tag: "Bánh sừng bò bơ Pháp giòn!",  art: KIT_ART.croissant },
    cookie:       { station: "oven",    badge: "🍪 Lò Nướng",  tag: "Bánh quy sô-cô-la tan chảy!", art: KIT_ART.cookie },
    hotdog:       { station: "oven",    badge: "🔥 Lò Nướng",  tag: "Xúc xích nướng nóng giòn!",   art: FIMG("hotdog") },
    steak:        { station: "stove",   badge: "🥩 Chảo Gang", tag: "Bò bít tết bơ tỏi 5 sao!",    art: KIT_ART.steak },
    friedchicken: { station: "stove",   badge: "🍗 Chảo Chiên",tag: "Đùi gà rán giòn rụm khoai!",  art: FIMG("crispy fried chicken") },
    dimsum:       { station: "stove",   badge: "🥟 Xửng Hấp",  tag: "Bánh bao cười & há cảo tôm!", art: KIT_ART.dimsum },
    popcorn:      { station: "stove",   badge: "🍿 Nồi Nổ",    tag: "Bắp rang bơ nổ lách tách!",   art: KIT_ART.popcorn },
    frypan:       { station: "stove",   badge: "🍳 Bếp Ga",    tag: "Chảo gang chiên xèo xèo!",    art: KIT_ART.skillet },
    soup:         { station: "stove",   badge: "🍲 Bếp Ga",    tag: "Nồi súp đỏ thơm bốc khói!",   art: KIT_ART.pot },
    hotpot:       { station: "stove",   badge: "🍲 Bếp Ga",    tag: "Lẩu 2 ngăn sôi sùng sục!",    art: KIT_ART.hotpot },
    noodle:       { station: "stove",   badge: "🍜 Bếp Ga",    tag: "Mì Ramen nước dùng đậm đà!",  art: KIT_ART.ramen },
    pasta:        { station: "stove",   badge: "🍝 Bếp Ga",    tag: "Mì Ý thịt viên chuẩn Ý 3D!",  art: KIT_ART.pasta },
    pancake:      { station: "stove",   badge: "🥞 Bếp Ga",    tag: "Bánh kếp vàng óng mật ong!",  art: FIMG("pancake") },
    skewer:       { station: "stove",   badge: "🔥 Bếp Nướng", tag: "Xiên BBQ than hồng thơm phức!", art: FIMG("skewer") },
    cake:         { station: "platter", badge: "🎂 Bàn Bánh",  tag: "Bánh kem 2 tầng lung linh!",  art: KIT_ART.cake },
    cupcake:      { station: "platter", badge: "🧁 Bàn Bánh",  tag: "Bông kem xoắn ốc ngọt lịm!",  art: FIMG("cupcake") },
    donut:        { station: "platter", badge: "🍩 Bàn Bánh",  tag: "Vòng kem bóng rắc cốm màu!",  art: FIMG("donut") },
    burger:       { station: "platter", badge: "🍔 Đĩa Gốm",   tag: "Burger nhiều tầng siêu to!",  art: KIT_ART.burger },
    sushi:        { station: "platter", badge: "🍣 Đĩa Gỗ",    tag: "Khay Sushi Nhật 3D siêu đẹp!",art: KIT_ART.sushi },
    sandwich:     { station: "platter", badge: "🥪 Đĩa Gốm",   tag: "Bánh mì kẹp giòn rụm!",       art: FIMG("sandwich") },
    salad:        { station: "platter", badge: "🥗 Đĩa Gốm",   tag: "Salad tươi giòn giàu vitamin!", art: FIMG("salad") },
    boba:         { station: "cold",    badge: "🧋 Quầy Trà",  tag: "Trà sữa trân châu kem dâu!",  art: KIT_ART.boba },
    flan:         { station: "cold",    badge: "🍮 Quầy Mát",  tag: "Bánh Flan caramen mềm tan!",  art: KIT_ART.flan },
    smoothie:     { station: "cold",    badge: "🥤 Máy Xay",   tag: "Sinh tố trái cây mát rượi!",  art: KIT_ART.blender },
    icecream:     { station: "cold",    badge: "🍨 Quầy Kem",  tag: "Ly kem cầu vồng mát lạnh!",   art: KIT_ART.icecream }
  };

  function mountCooking(container, helpers) {
    cleanup();
    const A = window.KIDPLUS_ARCADE_AUDIO || null;
    let recipe = "steak";
    let guestIdx = 0;
    let themeIdx = 0;
    let cookBgmOn = true;
    let alive = true;
    let prepHits = 0;         // Bước 1: 0 -> 3 lần thao tác dụng cụ
    let placed = [];          // Bước 2: nguyên liệu đã cho vào (ít nhất 3)
    let sauces = [];          // Bước 3: gia vị/sốt đã rưới
    let order = [];           // 3 món khách thú yêu thích
    let stage = "prep";       // prep | cooking | serve | eaten
    let cookPct = 0;          // thanh tiến trình nấu 0..100%
    let bitesLeft = 3;        // Bước 5: đút 3 miếng cho bạn thú ăn!
    let dishesServed = 0;
    let showMenu = false;     // Bảng Thực Đơn 26 món sinh động
    let cakeCream = CAKE_CREAMS[0].hex;
    let scoopColors = ["#F472B6", "#FDE047", "#38BDF8"];
    let candlesLit = true;
    let liquidColor = "#FB7185";
    let toolAnim = false;
    let heartBurst = false;
    let timerId = 0;
    let cookInterval = 0;
    let lastDroppedAt = 0;
    let ovenPhase = "idle"; // idle | sliding | baking
    let activeDrag = null;  // { item, startX, startY, moved, ghostEl }

    // 60fps Kitchen FX Canvas (hơi khói, tia lửa xèo xèo, tim bay, pháo hoa 5 sao!)
    const kfx = {
      particles: [],
      rings: [],
      popups: [],
      confetti: [],
      canvas: null,
      ctx: null,
      w: 0,
      h: 0,
      raf: 0,
      lastFw: 0,
      lastHeat: 0
    };
    function spawnCookBurst(xPct, yPct, col, kind, count) {
      const w = kfx.w || 640, h = kfx.h || 420;
      const cx = (xPct / 100) * w, cy = (yPct / 100) * h;
      const n = count || 14;
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.45;
        const spd = 1.6 + Math.random() * 4.2;
        kfx.particles.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (kind === "heart" || kind === "spark" ? 2.4 : 1.4),
          sz: 5.5 + Math.random() * 5.5,
          col: i % 3 === 0 ? "#FFFFFF" : (col || "#FACC15"),
          kind: kind || "star",
          life: 1,
          decay: 0.02 + Math.random() * 0.015
        });
      }
      if (kfx.particles.length > 180) kfx.particles.splice(0, kfx.particles.length - 180);
    }
    function spawnCookRing(xPct, yPct, col, maxR) {
      const w = kfx.w || 640, h = kfx.h || 420;
      kfx.rings.push({ x: (xPct / 100) * w, y: (yPct / 100) * h, r: 10, maxR: maxR || 90, col: col || "#FACC15", life: 1 });
    }
    function spawnCookPopup(xPct, yPct, text, col) {
      const w = kfx.w || 640, h = kfx.h || 420;
      const x = Math.max(96, Math.min(w - 96, (xPct / 100) * w));
      const y = Math.max(46, Math.min(h - 46, (yPct / 100) * h));
      kfx.popups.push({ x, y, text, col: col || "#FEF08A", life: 1 });
    }
    function spawnCookConfetti(count) {
      const cols = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      const w = Math.max(300, kfx.w || 640);
      for (let i = 0; i < (count || 52); i++) {
        kfx.confetti.push({
          x: Math.random() * w,
          y: -10 - Math.random() * 60,
          vx: (Math.random() - 0.5) * 2.6,
          vy: 2.0 + Math.random() * 3.0,
          w: 7 + Math.random() * 5,
          h: 4 + Math.random() * 4,
          rot: Math.random() * 6,
          vrot: (Math.random() - 0.5) * 0.22,
          col: cols[i % cols.length],
          life: 1
        });
      }
    }
    function syncCookFxCanvas() {
      const room = container.querySelector(".ck-real-room");
      const cv = container.querySelector("#ck-fx-canvas");
      if (!room || !cv) return;
      const r = room.getBoundingClientRect();
      if (r.width < 20 || r.height < 20) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.round(r.width), nh = Math.round(r.height);
      if (kfx.canvas !== cv || kfx.w !== nw || kfx.h !== nh) {
        kfx.canvas = cv; kfx.ctx = cv.getContext("2d");
        kfx.w = nw; kfx.h = nh;
        cv.width = Math.round(nw * dpr); cv.height = Math.round(nh * dpr);
        kfx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    function cookFxLoop() {
      if (!alive) return;
      kfx.raf = requestAnimationFrame(cookFxLoop);
      syncCookFxCanvas();
      const ctx = kfx.ctx;
      if (!ctx || kfx.w < 20) return;
      const now = performance.now();
      ctx.clearRect(0, 0, kfx.w, kfx.h);

      if (stage === "cooking" && now - kfx.lastHeat > 150) {
        kfx.lastHeat = now;
        const st = getMeta(recipe).station;
        const col = st === "cold" ? "#7DD3FC" : (st === "oven" ? "#FB923C" : "#FDE047");
        spawnCookBurst(44 + Math.random() * 12, 56 + Math.random() * 8, col, st === "cold" ? "star" : "spark", 3);
      }
      if (stage === "eaten" && now - kfx.lastFw > 880) {
        kfx.lastFw = now;
        const fxX = 18 + Math.random() * 64;
        const fxY = 16 + Math.random() * 26;
        spawnCookBurst(fxX, fxY, ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#EC4899"][Math.floor(Math.random() * 5)], "star", 14);
      }

      for (let i = kfx.rings.length - 1; i >= 0; i--) {
        const rg = kfx.rings[i];
        rg.life -= 0.045; rg.r += (rg.maxR - rg.r) * 0.22;
        if (rg.life <= 0) { kfx.rings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = rg.life;
        ctx.strokeStyle = rg.col; ctx.shadowColor = rg.col; ctx.shadowBlur = 12;
        ctx.lineWidth = Math.max(1.5, 5.5 * rg.life);
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      for (let i = kfx.particles.length - 1; i >= 0; i--) {
        const p = kfx.particles[i];
        p.x += p.vx; p.y += p.vy;
        p.vy += (p.kind === "heart" || p.kind === "spark") ? 0.02 : 0.14;
        p.vx *= 0.98; p.life -= p.decay;
        if (p.life <= 0) { kfx.particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        if (p.kind === "heart") {
          ctx.font = `${Math.round(p.sz * 2.2)}px sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("💖", 0, 0);
        } else {
          ctx.fillStyle = p.col; ctx.shadowColor = p.col; ctx.shadowBlur = 6;
          const s = p.sz;
          ctx.beginPath();
          ctx.moveTo(0, -s); ctx.lineTo(s * 0.28, -s * 0.28); ctx.lineTo(s, 0); ctx.lineTo(s * 0.28, s * 0.28);
          ctx.lineTo(0, s); ctx.lineTo(-s * 0.28, s * 0.28); ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.28, -s * 0.28);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
      for (let i = kfx.confetti.length - 1; i >= 0; i--) {
        const cf = kfx.confetti[i];
        cf.x += cf.vx + Math.sin(cf.y * 0.05) * 0.6;
        cf.y += cf.vy; cf.rot += cf.vrot; cf.life -= 0.007;
        if (cf.life <= 0 || cf.y > kfx.h + 24) { kfx.confetti.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, cf.life * 1.5);
        ctx.translate(cf.x, cf.y); ctx.rotate(cf.rot);
        ctx.fillStyle = cf.col;
        ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
        ctx.restore();
      }
      for (let i = kfx.popups.length - 1; i >= 0; i--) {
        const pp = kfx.popups[i];
        pp.y -= 1.1; pp.life -= 0.017;
        if (pp.life <= 0) { kfx.popups.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, pp.life * 1.6);
        ctx.font = '900 20px system-ui, -apple-system, "Segoe UI", sans-serif';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.lineWidth = 5; ctx.strokeStyle = "rgba(15,23,42,0.88)";
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.col; ctx.fillText(pp.text, pp.x, pp.y);
        ctx.restore();
      }
    }
    function playGuestHappyCry(guest) {
      if (!helpers.soundOn || !helpers.soundOn()) return;
      const key = `${guest && guest.id || ""} ${guest && guest.vi || ""} ${guest && guest.en || ""}`.toLowerCase();
      for (const r of COOK_GUEST_CRY) {
        if (r.re.test(key)) { helpers.playUrl(r.mp3, true); return; }
      }
      helpers.playUrl("/content/amnhac/tu-lieu/sounds/effect/music/manmade/Fireworks.mp3", true);
    }

    const getRec = () => COOK_RECIPES.find((r) => r.id === recipe) || COOK_RECIPES[0];
    const getMeta = (id) => DISH_META[id] || { station: "platter", badge: "🍽️ Bếp Bé", tag: "Món ngon tuyệt vời!", art: FIMG("pizza") };
    const getCreamObj = () => CAKE_CREAMS.find((c) => c.hex === cakeCream) || CAKE_CREAMS[0];
    let friendlyGuestCache = null;
    function getFriendlyGuests() {
      if (friendlyGuestCache && friendlyGuestCache.length) return friendlyGuestCache;
      const capFirst = (s) => s ? (s.charAt(0).toUpperCase() + s.slice(1)) : "";
      const raw = mergeUnique(BANK.animals, [
        loadGdsFolder("Farm Animals", "animals"),
        loadGdsFolder("Wild Animals", "animals")
      ]);
      const banned = /insect|bug|flea|termite|scorpion|spider|ant|mosquito|fly|cockroach|louse|worm|snake|centipede|rệp|bọ|mối|muỗi|ruồi|gián|nhện|rắn|sâu|ốc sên/i;
      const clean = raw
        .filter((a) => a && a.img && !/Insects/i.test(a.img) && !banned.test(`${a.id} ${a.vi} ${a.en}`))
        .map((a) => ({ ...a, vi: capFirst(a.vi), en: capFirst(a.en) }));
      friendlyGuestCache = clean.length >= 5 ? clean : GUESTS.map((a) => ({ ...a, vi: capFirst(a.vi), en: capFirst(a.en) }));
      return friendlyGuestCache;
    }
    const getGuest = () => {
      const pool = getFriendlyGuests();
      return pool[guestIdx % pool.length];
    };
    let lastAddedNote = "";

    // Bàn tay đầu bếp minh họa 3D ấm áp (cổ tay áo bếp trắng) thực hiện mọi thao tác từ trên xuống!
    function chefHandSvg(isMitt) {
      if (isMitt) {
        return `<svg viewBox="0 0 88 88" class="ck-hand-svg"><defs><linearGradient id="cmG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#BE123C"/></linearGradient></defs><rect x="20" y="2" width="48" height="18" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2.5"/><path d="M22 18 H66 V54 C66 72 56 82 44 82 C32 82 22 72 22 54 V46 L10 38 C5 34 7 25 14 25 L22 28 Z" fill="url(#cmG)" stroke="#881337" stroke-width="2.8"/><path d="M32 28 V68 M44 26 V72 M56 28 V68" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="4 4"/></svg>`;
      }
      return `<svg viewBox="0 0 92 92" class="ck-hand-svg"><defs><linearGradient id="chSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FDE6C4"/><stop offset="100%" stop-color="#F6BA86"/></linearGradient></defs><rect x="24" y="0" width="44" height="22" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/><circle cx="34" cy="11" r="2.5" fill="#94A3B8"/><path d="M26 20 H66 V48 C66 60 60 68 54 72 L52 78 C50 83 44 83 43 77 L42 64 L39 76 C37 82 31 80 31 74 L32 60 L26 68 C22 73 16 69 19 63 L26 48 L15 44 C10 42 12 34 18 35 L26 37 Z" fill="url(#chSkin)" stroke="#C27848" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
    }

    // Hiệu ứng bàn tay thực hiện thao tác thật nổi ngay trên mặt bàn bếp (không bị cản bấm!)
    function spawnHandFx(mode, opts) {
      const layer = container.querySelector("#ck-hand-fx-layer");
      if (!layer) return;
      const el = document.createElement("div");
      const assetUrl = helpers.assetUrl;
      if (mode === "drop") {
        const px = Math.max(16, Math.min(84, opts.x || 50));
        const py = Math.max(20, Math.min(78, opts.y || 50));
        el.className = "ck-fx-actor is-drop";
        el.style.left = px + "%";
        el.style.top = py + "%";
        el.innerHTML = `${chefHandSvg(false)}<img class="ck-fx-held" src="${assetUrl(opts.img)}" alt=""><span class="ck-fx-burst">✨⭐✨</span>`;
      } else if (mode === "sprinkle") {
        const col = opts.color || "#EF4444";
        const dots = Array.from({ length: 14 }, (_, k) => {
          const dx = (Math.random() - 0.5) * 68;
          const dl = (k * 0.04).toFixed(2);
          const c = opts.rainbow ? ["#EF4444","#FACC15","#22C55E","#38BDF8","#EC4899","#A855F7"][k % 6] : col;
          return `<i class="ck-grain" style="--dx:${dx.toFixed(1)}px;--dl:${dl}s;background:${c}"></i>`;
        }).join("");
        el.className = "ck-fx-actor is-sprinkle";
        el.innerHTML = `${chefHandSvg(false)}<img class="ck-fx-bottle" src="${assetUrl(opts.img)}" alt=""><div class="ck-grains">${dots}</div>`;
      } else if (mode === "prep") {
        el.className = "ck-fx-actor is-prep";
        el.innerHTML = `${chefHandSvg(false)}<img class="ck-fx-tool" src="${assetUrl(opts.img)}" alt=""><span class="ck-fx-burst">💫✨</span>`;
      } else if (mode === "feed") {
        el.className = "ck-fx-actor is-feed";
        el.innerHTML = `<span class="ck-fx-spoon">🥄</span><img class="ck-fx-bite" src="${assetUrl(opts.img)}" alt="">`;
      } else if (mode === "stove_knob") {
        el.className = "ck-fx-actor is-knob";
        el.innerHTML = `${chefHandSvg(false)}<span class="ck-fx-spark">⚡🔥 TÁCH — PHÙ!</span>`;
      }
      layer.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 980);
    }

    // Âm thanh bếp chân thực bằng Web Audio (cắt rau, xèo xèo, lắc rắc gia vị, đánh lửa bếp ga, đóng cửa lò, chuông lò!)
    function playChefFx(kind) {
      if (helpers.soundOn && !helpers.soundOn()) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = window.__kpChefAc || (window.__kpChefAc = new AC());
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        const now = ctx.currentTime;
        if (kind === "plop") {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "sine"; osc.frequency.setValueAtTime(340, now); osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);
          g.gain.setValueAtTime(0.18, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.13);
        } else if (kind === "sprinkle") {
          [0, 0.14, 0.28, 0.42].forEach((off) => {
            const len = Math.floor(ctx.sampleRate * 0.07);
            const buf = ctx.createBuffer(1, len, ctx.sampleRate);
            const d = buf.getChannelData(0);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.4));
            const src = ctx.createBufferSource(); src.buffer = buf;
            const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 3400;
            const g = ctx.createGain(); g.gain.value = 0.18;
            src.connect(hp); hp.connect(g); g.connect(ctx.destination); src.start(now + off);
          });
        } else if (kind === "gas_ignite") {
          // Tiếng đánh lửa tạch tạch -> phù! bùng lửa bếp ga thật
          [0, 0.11].forEach((off) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = "square"; o.frequency.setValueAtTime(1600, now + off); o.frequency.exponentialRampToValueAtTime(320, now + off + 0.03);
            g.gain.setValueAtTime(0.16, now + off); g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.035);
            o.connect(g); g.connect(ctx.destination); o.start(now + off); o.stop(now + off + 0.04);
          });
          const len = Math.floor(ctx.sampleRate * 0.42);
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = buf.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.45;
          const src = ctx.createBufferSource(); src.buffer = buf;
          const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
          const g = ctx.createGain(); g.gain.value = 0.25;
          src.connect(lp); lp.connect(g); g.connect(ctx.destination); src.start(now + 0.18);
        } else if (kind === "oven_door") {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = "triangle"; o.frequency.setValueAtTime(155, now); o.frequency.exponentialRampToValueAtTime(58, now + 0.11);
          g.gain.setValueAtTime(0.28, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.14);
        } else if (kind === "oven_ding") {
          [1318.5, 1975.5, 2637].forEach((f, idx) => {
            const osc = ctx.createOscillator(), g = ctx.createGain();
            osc.type = "sine"; osc.frequency.setValueAtTime(f, now);
            g.gain.setValueAtTime(idx === 0 ? 0.22 : 0.09, now); g.gain.exponentialRampToValueAtTime(0.0008, now + (idx === 0 ? 0.95 : 0.55));
            osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 1.0);
          });
        } else if (kind === "sizzle") {
          const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.45), ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
          const src = ctx.createBufferSource(); src.buffer = buf;
          const flt = ctx.createBiquadFilter(); flt.type = "bandpass"; flt.frequency.setValueAtTime(2800, now);
          const g = ctx.createGain(); g.gain.setValueAtTime(0.14, now); g.gain.exponentialRampToValueAtTime(0.002, now + 0.44);
          src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start(now);
        } else if (kind === "chop") {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "triangle"; osc.frequency.setValueAtTime(220, now); osc.frequency.exponentialRampToValueAtTime(95, now + 0.07);
          g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.09);
        }
      } catch (_e) {}
    }

    function clearCookTimers() {
      clearTimeout(timerId);
      clearInterval(cookInterval);
    }

    function playChefClip(clipName, registerReminderClip) {
      clearTimeout(guideSpeakTimer);
      guideSpeakTimer = setTimeout(() => {
        if (helpers.soundOn && !helpers.soundOn()) return;
        const url = `/app/voices/vi/${clipName}.mp3`;
        helpers.playUrl(url, false);
        if (window.KIDPLUS_VOICE_COACH) {
          if (!registerReminderClip) {
            window.KIDPLUS_VOICE_COACH.clear();
          } else {
            const remUrl = `/app/voices/vi/${registerReminderClip}.mp3`;
            window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
              if (helpers.soundOn && !helpers.soundOn()) return;
              helpers.playUrl(remUrl, false);
            });
          }
        }
      }, 120);
    }

    function speakCookingStep(rec, guest, stepNum, force) {
      const { t } = helpers;
      const key = force ? "" : `ck_${recipe}_${guestIdx}_${stepNum}_${stage}`;
      if (key && key === lastSpokenKey) return;
      if (key) lastSpokenKey = key;

      // Phát đúng file giọng cô giáo tiếng Việt vui vẻ, ấm áp cho TỪNG MÓN & TỪNG BƯỚC NẤU (0 lỗi 404 cho 8 món mới!)
      if (helpers.lang !== "en") {
        const meta = getMeta(recipe);
        const s1Clip = rec.voiceClip || `cook_s1_${recipe}`;
        let clipName = s1Clip;
        let reminderClip = clipName;

        if (stage === "eaten") {
          clipName = "cook_s6_eaten";
          reminderClip = "cook_switch_hint"; // Nhắc bé chọn đổi món mới sinh động (tối đa 3 lần!)
        } else if (stage === "serve") {
          clipName = "cook_s5_serve";
          reminderClip = "cook_s5_serve";
        } else if (stage === "cooking") {
          clipName = meta.station === "oven" ? "cook_doing_oven" : (meta.station === "stove" ? "cook_doing_stove" : (meta.station === "cold" ? "cook_doing_cold" : "cook_doing_heat"));
          reminderClip = "";
        } else if (stepNum === 1) {
          clipName = s1Clip;
          reminderClip = clipName;
        } else if (stepNum === 2) {
          clipName = "cook_s2";
          reminderClip = "cook_s2";
        } else if (stepNum === 3) {
          clipName = rec.sauceType === "sweet" ? "cook_s3_sweet" : "cook_s3_savory";
          reminderClip = clipName;
        } else {
          clipName = meta.station === "oven" ? "cook_s4_oven" : (meta.station === "stove" ? "cook_s4_stove" : (meta.station === "cold" ? "cook_s4_cold" : "cook_s4_heat"));
          reminderClip = clipName;
        }

        clearTimeout(guideSpeakTimer);
        guideSpeakTimer = setTimeout(() => {
          if (helpers.soundOn && !helpers.soundOn()) return;
          const url = `/app/voices/vi/${clipName}.mp3`;
          helpers.playUrl(url, false);
          if (window.KIDPLUS_VOICE_COACH) {
            if (!reminderClip) {
              window.KIDPLUS_VOICE_COACH.clear();
            } else {
              const remUrl = `/app/voices/vi/${reminderClip}.mp3`;
              window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
                if (helpers.soundOn && !helpers.soundOn()) return;
                helpers.playUrl(remUrl, false);
              });
            }
          }
        }, force ? 60 : 340);
        return;
      }

      const ordNames = order.map((o) => t(o.vi, o.en)).join(", ");
      let voiceLine = "";
      if (stage === "eaten") voiceLine = `Hooray! ${guest.en} loved your food! Pick a brand new dish to cook next!`;
      else if (stage === "serve") voiceLine = `All done! Tap the ${rec.en} to feed ${guest.en}!`;
      else if (stage === "cooking") voiceLine = rec.cookingTxt.en;
      else if (stepNum === 1) voiceLine = `${guest.en} ordered ${rec.en}. ${rec.step1Hint.en}`;
      else if (stepNum === 2) voiceLine = `Awesome! Step 2: Pick ${ordNames} with the glowing stars from the fridge!`;
      else if (stepNum === 3) voiceLine = `Yummy! ${rec.step3Hint.en}`;
      else voiceLine = `Almost ready! ${rec.step4Hint.en}`;
      speakGuideNow(helpers, voiceLine, "");
    }

    // Chọn 4 món mới đa dạng (ưu tiên món bé chưa nấu & khác trạm bếp: Lò nướng, Bếp ga, Đĩa gốm, Quầy mát!)
    function getSuggestedNextDishes() {
      const doneKey = `${helpers.activeId || "g"}::kids34_cooking`;
      let doneList = [];
      try {
        const raw = JSON.parse(localStorage.getItem("kidplus_done_levels_v1") || "{}");
        if (Array.isArray(raw[doneKey])) doneList = raw[doneKey];
      } catch (_e) {}
      const doneSet = new Set(doneList);
      const others = COOK_RECIPES.filter((r) => r.id !== recipe);
      const picked = [];
      const usedIds = new Set();
      // Ưu tiên 1 món từ mỗi trạm khác nhau có hình thật siêu đẹp trước
      const stationOrder = ["stove", "oven", "platter", "cold"];
      const currentSt = getMeta(recipe).station;
      const orderedStations = stationOrder.filter((s) => s !== currentSt).concat([currentSt]);

      orderedStations.forEach((st) => {
        if (picked.length >= 4) return;
        const pool = others.filter((r) => getMeta(r.id).station === st && !usedIds.has(r.id));
        const unplayed = pool.filter((r) => !doneSet.has(r.id));
        const src = unplayed.length ? unplayed : pool;
        // Ưu tiên món có ảnh thật độ phân giải cao (png trong KIT_ART)
        const withReal = src.filter((r) => String(getMeta(r.id).art || "").includes("/ui/kitchen/"));
        const chosen = (withReal.length ? withReal : src)[Math.floor(Math.random() * (withReal.length ? withReal.length : Math.max(1, src.length)))];
        if (chosen) {
          picked.push(chosen);
          usedIds.add(chosen.id);
        }
      });
      while (picked.length < 4) {
        const rest = others.filter((r) => !usedIds.has(r.id));
        if (!rest.length) break;
        const c = rest[Math.floor(Math.random() * rest.length)];
        picked.push(c);
        usedIds.add(c.id);
      }
      return picked;
    }

    function pickOrder() {
      clearCookTimers();
      const rec = getRec();
      order = shuffle(rec.list).slice(0, 3);
      prepHits = 0;
      placed = [];
      sauces = [];
      stage = "prep";
      ovenPhase = "idle";
      toolAnim = false;
      heartBurst = false;
      lastAddedNote = "";
      cookPct = 0;
      bitesLeft = 3;
      candlesLit = true;
      liquidColor = order[0] && order[0].color ? order[0].color : "#FB7185";
      lastSpokenKey = "";
    }

    function switchToRecipe(newId) {
      recipe = newId;
      showMenu = false;
      guestIdx = (guestIdx + 1 + Math.floor(Math.random() * 4)) % getFriendlyGuests().length;
      helpers.playUrl(SFX("star1"), true);
      pickOrder();
      draw();
    }

    function currentStepNum() {
      if (stage === "eaten") return 6;
      if (stage === "serve") return 5;
      if (stage === "cooking") return 4;
      if (prepHits < 3) return 1;
      if (placed.length < 3) return 2;
      if (sauces.length < 1) return 3;
      return 4;
    }

    function hasOrderItem(it) {
      return placed.some((p) => p.item.id === it.id);
    }

    function doPrepHit(optColor) {
      if (stage !== "prep" || prepHits >= 3) return;
      if (A && A.unlock) A.unlock();
      if (recipe === "icecream" && optColor) {
        scoopColors[prepHits] = optColor;
      }
      prepHits += 1;
      toolAnim = true;
      setTimeout(() => { toolAnim = false; }, 280);
      playChefFx(recipe === "frypan" || recipe === "steak" || recipe === "friedchicken" ? "sizzle" : "chop");
      const sfxName = (recipe === "smoothie" || recipe === "boba" || recipe === "soup" || recipe === "hotpot" || recipe === "noodle" || recipe === "dimsum")
        ? "rotnuoc"
        : (recipe === "frypan" || recipe === "steak" || recipe === "friedchicken" ? "flame"
        : (recipe === "popcorn" || recipe === "cookie" || recipe === "flan" ? "daptrung1" : "tap"));
      helpers.playUrl(SFX(sfxName), true);
      if (A && A.sfxJewelSelect && helpers.soundOn && helpers.soundOn()) A.sfxJewelSelect(true);
      spawnCookBurst(50, 56, "#FACC15", "star", 12);
      spawnCookRing(50, 56, "#F59E0B", 72);
      if (prepHits === 3) {
        helpers.playUrl(SFX("star1"), true);
        spawnCookPopup(50, 44, "✨ SƠ CHẾ XONG!", "#4ADE80");
      }
      draw();
      spawnHandFx("prep", { img: getRec().toolImg });
    }

    function addIngredient(it, customX, customY) {
      if (stage !== "prep") return;
      if (A && A.unlock) A.unlock();
      if (prepHits < 3) {
        helpers.playUrl(SFX("hint"), true);
        spawnCookPopup(50, 42, "👆 Làm Bước 1 (chạm 3 lần) trước nha!", "#FEF08A");
        const tb = container.querySelector(".ck-active-tool");
        if (tb) { tb.classList.add("is-swing"); setTimeout(() => tb.classList.remove("is-swing"), 320); }
        return;
      }
      if (placed.length >= 10) return;
      const angle = placed.length * 1.42 + Math.random() * 0.25;
      const dist = placed.length === 0 ? 8 : Math.min(70, 26 + placed.length * 6.5);
      const x = typeof customX === "number" ? Math.max(18, Math.min(82, customX)) : ((recipe === "smoothie" || recipe === "boba") ? (34 + (placed.length % 3) * 16) : (50 + Math.cos(angle) * (dist * 0.34)));
      const y = typeof customY === "number" ? Math.max(22, Math.min(78, customY)) : ((recipe === "smoothie" || recipe === "boba") ? (48 - Math.floor(placed.length / 3) * 10) : (50 + Math.sin(angle) * (dist * 0.28)));
      placed.push({ item: it, x, y, rot: Math.round((Math.random() - 0.5) * 22), isNew: true });
      lastDroppedAt = Date.now();
      lastAddedNote = `✓ Đã thêm ${it.vi} (${placed.length}/3+)`;
      if (it.color) liquidColor = it.color;
      playChefFx("plop");
      helpers.playUrl(SFX("bubble_pop"), true);
      if (A && A.sfxJewelMatch && helpers.soundOn && helpers.soundOn()) A.sfxJewelMatch(true, Math.min(5, placed.length));
      spawnCookBurst(50, 58, "#38BDF8", "star", 12);
      spawnCookRing(50, 58, "#FACC15", 76);
      speakItem(helpers, it);
      draw();
      // Bàn tay đầu bếp cầm chính nguyên liệu đưa từ trên xuống thả vào đúng tọa độ trên món ăn!
      spawnHandFx("drop", { img: it.img, x, y });
    }

    function addSauce(sc) {
      if (stage !== "prep") return;
      if (A && A.unlock) A.unlock();
      if (prepHits < 3) prepHits = 3;
      if (!sauces.some((s) => s.id === sc.id)) sauces.push(sc);
      playChefFx("sprinkle");
      helpers.playUrl(SFX("star1"), true);
      if (A && A.sfxJewelMatch && helpers.soundOn && helpers.soundOn()) A.sfxJewelMatch(true, 4);
      spawnCookBurst(50, 54, sc.color || "#EC4899", "star", 16);
      spawnCookPopup(50, 40, `✨ ${sc.vi.toUpperCase()}!`, "#FEF08A");
      draw();
      // Bàn tay đầu bếp cầm lọ gia vị / chai sốt nghiêng từ trên rắc lả tả xuống món ăn!
      spawnHandFx("sprinkle", { img: sc.img, color: sc.color, rainbow: sc.id === "sprinkles" });
    }

    function runCookAction() {
      if (stage !== "prep") return;
      if (A && A.unlock) A.unlock();
      if (prepHits < 3) {
        helpers.playUrl(SFX("hint"), true);
        spawnCookPopup(50, 42, "👆 Làm Bước 1 sơ chế trước nha!", "#FEF08A");
        return;
      }
      if (placed.length < 3) {
        helpers.playUrl(SFX("hint"), true);
        spawnCookPopup(50, 42, `❄️ Chọn thêm ${3 - placed.length} món ở Tủ Lạnh!`, "#BAE6FD");
        return;
      }
      if (sauces.length < 1) {
        helpers.playUrl(SFX("hint"), true);
        spawnCookPopup(50, 42, "🧂 Chọn 1 chai Gia vị / Sốt (Bước 3) trước nhé!", "#FEF08A");
        return;
      }
      const rec = getRec();
      const meta = getMeta(recipe);
      stage = "cooking";
      cookPct = 6;

      if (meta.station === "oven") {
        // Pha 1: Đôi tay đeo găng bếp ĐƯA BÁNH TRƯỢT THẬT TỪ NGOÀI VÀO TRONG CỬA LÒ MỞ HÉ!
        ovenPhase = "sliding";
        helpers.playUrl(SFX("door_open"), true);
        draw();
        timerId = setTimeout(() => {
          ovenPhase = "baking";
          playChefFx("oven_door"); // Tiếng đóng cửa lò cạch!
          helpers.playUrl(SFX("door_close"), true);
          helpers.playUrl(SFX(rec.sfx || "flame"), true);
          draw();
          cookInterval = setInterval(() => {
            cookPct = Math.min(100, cookPct + 10);
            const fill = container.querySelector("#ck-cook-fill");
            if (fill) fill.style.width = cookPct + "%";
            const pctLbl = container.querySelector("#ck-cook-pct");
            if (pctLbl) pctLbl.textContent = cookPct + "%";
            if (cookPct >= 100) {
              clearInterval(cookInterval);
              ovenPhase = "idle";
              stage = "serve";
              if (recipe === "cake") candlesLit = false;
              playChefFx("oven_ding");
              helpers.playUrl(SFX("thangmay_ting"), true);
              helpers.playUrl(SFX("bell1"), true);
              if (A && A.sfxJewelMatch && helpers.soundOn && helpers.soundOn()) A.sfxJewelMatch(true, 6);
              spawnCookBurst(50, 54, "#FACC15", "star", 26);
              spawnCookRing(50, 54, "#FACC15", 130);
              spawnCookPopup(50, 38, "🔥 THƠM NỨC MŨI!", "#FEF08A");
              draw();
            }
          }, 185);
        }, 950);
        return;
      }

      ovenPhase = "baking";
      draw();
      if (meta.station === "stove") {
        playChefFx("gas_ignite"); // Tiếng đánh lửa bếp ga tạch tạch — phù!
        helpers.playUrl(SFX("quetdiem"), true);
        spawnHandFx("stove_knob", {});
      } else if (meta.station === "cold" && A && A.sfxJewelIce && helpers.soundOn && helpers.soundOn()) {
        A.sfxJewelIce(true);
      }
      helpers.playUrl(SFX(rec.sfx || "flame"), true);

      cookInterval = setInterval(() => {
        cookPct = Math.min(100, cookPct + 10);
        const fill = container.querySelector("#ck-cook-fill");
        if (fill) fill.style.width = cookPct + "%";
        const pctLbl = container.querySelector("#ck-cook-pct");
        if (pctLbl) pctLbl.textContent = cookPct + "%";
        if (meta.station === "stove" && cookPct === 46) {
          if (recipe === "soup" || recipe === "hotpot" || recipe === "noodle" || recipe === "dimsum") helpers.playUrl(SFX("bubble"), true);
          else if (recipe === "popcorn") helpers.playUrl(SFX("daptrung1"), true);
          else playChefFx("sizzle");
        }
        if (cookPct >= 100) {
          clearInterval(cookInterval);
          ovenPhase = "idle";
          stage = "serve";
          if (recipe === "cake") candlesLit = false;
          playChefFx("oven_ding");
          helpers.playUrl(SFX("bell1"), true);
          if (A && A.sfxJewelMatch && helpers.soundOn && helpers.soundOn()) A.sfxJewelMatch(true, 6);
          spawnCookBurst(50, 54, "#4ADE80", "star", 26);
          spawnCookRing(50, 54, "#FACC15", 130);
          spawnCookPopup(50, 38, "✨ CHÍN THƠM 5 SAO!", "#FEF08A");
          draw();
        }
      }, 190);
    }

    function feedBite() {
      if (stage !== "serve") return;
      if (A && A.unlock) A.unlock();
      const rec = getRec();
      const guest = getGuest();
      bitesLeft = Math.max(0, bitesLeft - 1);
      heartBurst = true;
      helpers.playUrl(SFX(bitesLeft === 2 ? "Chewing" : (bitesLeft === 1 ? "eating" : "eat1")), true);
      spawnCookBurst(26, 30, "#EC4899", "heart", 12);
      spawnCookPopup(50, 40, bitesLeft === 0 ? "⭐ NGON TUYỆT ĐỈNH!" : "😋 NGON QUÁ ĐI!", "#FBCFE8");
      if (bitesLeft <= 0) {
        stage = "eaten";
        dishesServed += 1;
        if (A && A.sfxFanfare && helpers.soundOn && helpers.soundOn()) A.sfxFanfare(true);
        spawnCookConfetti(58);
        spawnCookRing(50, 44, "#FACC15", 160);
        setTimeout(() => {
          if (!alive) return;
          helpers.playUrl(SFX("hooray"), true);
          playGuestHappyCry(guest);
        }, 420);
        markLevelDone(helpers.activeId, "kids34_cooking", recipe);
        helpers.onPackProgress("kids34_cooking", doneLevelCount(helpers.activeId, "kids34_cooking"), COOK_RECIPES.length);
      }
      draw();
      if (stage === "serve") spawnHandFx("feed", { img: getMeta(recipe).art || rec.thumb });
      setTimeout(() => { heartBurst = false; }, 650);
    }

    function renderSauceVisual() {
      if (!sauces.length) return "";
      const c1 = sauces[0].color;
      const c2 = sauces[1] ? sauces[1].color : "#FEF08A";
      return `<svg class="ck-sauce-drizzle" viewBox="0 0 200 200" aria-hidden="true">
        <path d="M38 82 Q68 48 98 86 T162 80" fill="none" stroke="${c1}" stroke-width="7.5" stroke-linecap="round" opacity="0.9"/>
        <path d="M44 118 Q78 92 112 126 T158 114" fill="none" stroke="${c2}" stroke-width="5.5" stroke-linecap="round" opacity="0.86"/>
        <circle cx="66" cy="68" r="4" fill="#FFF"/><circle cx="136" cy="94" r="4.5" fill="#FACC15"/><circle cx="92" cy="134" r="4" fill="#FB7185"/><circle cx="122" cy="64" r="3.5" fill="#38BDF8"/>
      </svg>`;
    }

    function renderSteamSvg() {
      return `<svg class="ck-real-steam" viewBox="0 0 180 90" aria-hidden="true">
        <path class="ck-st-w1" d="M42 84 Q28 60 44 40 T40 8" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="7" stroke-linecap="round"/>
        <path class="ck-st-w2" d="M90 86 Q106 58 88 36 T92 6" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="8" stroke-linecap="round"/>
        <path class="ck-st-w3" d="M138 84 Q124 62 140 42 T134 10" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="6.5" stroke-linecap="round"/>
      </svg>`;
    }

    function renderDishVisualCore(rec, assetUrl, t, esc, isInsideOven) {
      const sauceSvg = renderSauceVisual();
      const topSize = isInsideOven ? 28 : 48;
      const topsScatter = placed.map((p, idx) =>
        `<img class="ck-placed-top${idx === placed.length - 1 && Date.now() - lastDroppedAt < 500 ? " is-just-dropped" : ""}" src="${assetUrl(p.item.img)}" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%;width:${topSize}px;height:${topSize}px;transform:translate(-50%,-50%) rotate(${p.rot}deg)" alt="">`
      ).join("");

      if (recipe === "pizza") {
        const sc = (0.82 + prepHits * 0.06).toFixed(2);
        return `<div class="ck-real-dish ck-rd-pizza${stage === "serve" ? " is-golden-done" : ""}" style="--prep-s:${sc}">
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.pizza)}" alt="">
          <div class="ck-tops-layer is-round">${topsScatter}${sauceSvg}</div>
        </div>`;
      }

      if (recipe === "cake") {
        const cr = getCreamObj();
        const cakeTops = placed.map((p, i) => `<img class="ck-placed-top" src="${assetUrl(p.item.img)}" style="left:${(26 + (i % 4) * 16)}%;top:${i < 4 ? 32 : 54}%;width:${isInsideOven ? 24 : 38}px;height:${isInsideOven ? 24 : 38}px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-cake">
          <div class="ck-cake-candles ck-real-candles">
            ${[0, 1, 2].map(() => `<div class="ck-candle"><div class="ck-flame${candlesLit ? "" : " is-out"}"></div></div>`).join("")}
          </div>
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.cake)}" alt="" style="filter:${cr.filt !== "none" ? cr.filt + " " : ""}drop-shadow(0 12px 18px rgba(120,53,15,0.3))">
          <div class="ck-cream-tint" style="--tint:${cakeCream};opacity:${cr.key === "pink" ? 0.14 : 0.36}"></div>
          <div class="ck-tops-layer">${cakeTops}${sauceSvg}</div>
        </div>`;
      }

      if (recipe === "burger") {
        const layers = placed.slice(0, 6).map((p, i) => `<img class="ck-placed-top" src="${assetUrl(p.item.img)}" style="left:${28 + (i % 3) * 22}%;top:${32 + Math.floor(i / 3) * 22}%;width:44px;height:44px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-platter">
          <img class="ck-platter-under" src="${assetUrl(KIT_ART.platter)}" alt="">
          <img class="ck-real-photo ck-burger-hero" src="${assetUrl(KIT_ART.burger)}" alt="" style="transform:scale(${(0.84 + prepHits * 0.055).toFixed(2)})">
          ${(stage === "serve" || stage === "cooking") ? `<div class="ck-flag-pick ck-real-flag">🚩 ĐẦU BẾP 5⭐</div>` : ""}
          <div class="ck-tops-layer">${layers}${sauceSvg}</div>
        </div>`;
      }

      if (recipe === "soup") {
        const veggies = placed.map((p) => `<img class="ck-placed-top is-bobbing" src="${assetUrl(p.item.img)}" style="left:${(28 + (p.x - 20) * 0.62).toFixed(1)}%;top:${(32 + (p.y - 20) * 0.44).toFixed(1)}%;width:42px;height:42px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-pot">
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.pot)}" alt="">
          <div class="ck-tops-layer is-pot-mouth">${veggies}${sauceSvg}</div>
        </div>`;
      }

      if (recipe === "hotpot") {
        const itemsInPot = placed.map((p) => `<img class="ck-placed-top is-bobbing" src="${assetUrl(p.item.img)}" style="left:${(26 + (p.x - 20) * 0.68).toFixed(1)}%;top:${(32 + (p.y - 20) * 0.46).toFixed(1)}%;width:40px;height:40px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-pot">
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.hotpot)}" alt="">
          <div class="ck-tops-layer is-pot-mouth">${itemsInPot}${sauceSvg}</div>
        </div>`;
      }

      if (recipe === "noodle") {
        const toppings = placed.map((p) => `<img class="ck-placed-top is-bobbing" src="${assetUrl(p.item.img)}" style="left:${(26 + (p.x - 20) * 0.65).toFixed(1)}%;top:${(30 + (p.y - 20) * 0.48).toFixed(1)}%;width:42px;height:42px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-ramen">
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.ramen)}" alt="">
          <div class="ck-tops-layer is-pot-mouth">${toppings}${sauceSvg}</div>
        </div>`;
      }

      if (recipe === "frypan") {
        const itemsInPan = placed.map((p) => `<img class="ck-placed-top" src="${assetUrl(p.item.img)}" style="left:${(25 + (p.x - 20) * 0.64).toFixed(1)}%;top:${(34 + (p.y - 20) * 0.48).toFixed(1)}%;width:48px;height:48px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-skillet">
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.skillet)}" alt="">
          <div class="ck-tops-layer is-pan-bed">${itemsInPan}${sauceSvg}</div>
          ${stage === "cooking" ? `<div class="ck-sizzle-sparks"><span>✨</span><span>🔥</span><span>✨</span></div>` : ""}
        </div>`;
      }

      if (recipe === "smoothie") {
        const fruitsInJar = stage === "prep"
          ? placed.map((p) => `<img class="ck-placed-top" src="${assetUrl(p.item.img)}" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%;width:38px;height:38px" alt="">`).join("")
          : "";
        return `<div class="ck-real-dish ck-rd-blender${stage === "cooking" ? " is-blending" : ""}">
          <img class="ck-real-photo" src="${assetUrl(KIT_ART.blender)}" alt="">
          <div class="ck-blender-glow" style="--liq-col:${liquidColor};opacity:${prepHits ? 0.45 : 0.1}"></div>
          <div class="ck-tops-layer">${fruitsInJar}</div>
        </div>`;
      }

      if (recipe === "icecream") {
        const cr = getCreamObj();
        const tops = placed.map((p, i) => `<img class="ck-placed-top" src="${assetUrl(p.item.img)}" style="left:${28 + (i % 4) * 15}%;top:${24 + Math.floor(i / 4) * 18}%;width:38px;height:38px" alt="">`).join("");
        return `<div class="ck-real-dish ck-rd-icecream">
          <img class="ck-platter-under" src="${assetUrl(KIT_ART.platter)}" alt="">
          <img class="ck-real-photo ck-ice-hero" src="${assetUrl(KIT_ART.icecream)}" alt="" style="transform:scale(${(0.84 + prepHits * 0.055).toFixed(2)});filter:${cr.filt !== "none" ? cr.filt + " " : ""}drop-shadow(0 12px 18px rgba(120,53,15,0.28))">
          <div class="ck-tops-layer">${tops}${sauceSvg}</div>
        </div>`;
      }

      // 9 Món 3D Gourmet V22.5 có ảnh PNG tách nền + biến đổi hình ảnh thật theo từng bước (sơ chế -> đang nấu -> chín vàng 5 sao!)
      if (KIT_ART[recipe]) {
        const sc = (0.82 + prepHits * 0.06).toFixed(2);
        const rawCls = (stage === "prep" && prepHits < 3) ? " is-raw-stage" : "";
        return `<div class="ck-real-dish ck-rd-gourmet${rawCls}${stage === "serve" ? " is-golden-done" : ""}${recipe === "boba" && stage === "cooking" ? " is-blending" : ""}">
          <img class="ck-real-photo ck-gourmet-hero" src="${assetUrl(KIT_ART[recipe])}" alt="" style="transform:scale(${sc})">
          <div class="ck-tops-layer">${topsScatter}${sauceSvg}</div>
        </div>`;
      }

      // Các món tinh tế khác (Pancake, Sandwich, Salad, Skewer, Hotdog, Cupcake, Donut, Gà Rán) đặt trên ĐĨA GỐM / CHẢO THẬT!
      const isSweetBaked = recipe === "cupcake" || recipe === "donut";
      const crSweet = isSweetBaked ? getCreamObj() : null;
      const onPlatterHero = `<div class="ck-real-dish ck-rd-platter">
        <img class="ck-platter-under" src="${assetUrl(recipe === "skewer" || recipe === "friedchicken" ? KIT_ART.skillet : KIT_ART.platter)}" alt="">
        <img class="ck-real-photo ck-svg-dish-hero" src="${assetUrl(rec.thumb)}" alt="" style="transform:scale(${(0.78 + prepHits * 0.07).toFixed(2)})${crSweet && crSweet.filt !== "none" ? `;filter:${crSweet.filt}` : ""}">
        <div class="ck-tops-layer">${topsScatter}${sauceSvg}</div>
      </div>`;
      return onPlatterHero;
    }

    function renderDishScene(rec, stepNum, assetUrl, t, esc) {
      const meta = getMeta(recipe);
      const biteScale = stage === "serve" ? (bitesLeft === 3 ? 1 : (bitesLeft === 2 ? 0.87 : 0.72)) : 1;

      // Khi hoàn thành (eaten) → Hiển thị BẢNG CHÚC MỪNG 5 SAO + GỢI Ý 4 MÓN MỚI SINH ĐỘNG NGAY TRÊN BÀN BẾP!
      if (stage === "eaten") {
        const guest = getGuest();
        const nextPicks = getSuggestedNextDishes();
        return `<div class="ck-next-showcase">
          <div class="ck-celebrate-head">
            <img class="ck-cel-guest" src="${assetUrl(guest.img)}" alt="">
            <div class="ck-cel-copy">
              <div class="ck-cel-stars">⭐⭐⭐⭐⭐</div>
              <h3>${esc(t("Đầu Bếp Nhí Xuất Sắc! " + guest.vi + " ăn sạch bách rồi!", "5-Star Chef! " + guest.en + " loved it!"))}</h3>
              <p>${esc(t("✨ Bây giờ bé đổi sang trổ tài MÓN MỚI siêu ngon nào! Chạm một món bên dưới nhé:", "✨ Pick a delicious NEW dish below to cook next:"))}</p>
            </div>
          </div>
          <div class="ck-next-grid">
            ${nextPicks.map((r, idx) => {
              const dm = getMeta(r.id);
              return `<button class="ck-next-card${idx === 0 ? " is-featured" : ""}" data-ck-switch="${r.id}">
                <span class="ck-next-badge">${esc(dm.badge)}</span>
                <div class="ck-next-pic"><img src="${assetUrl(dm.art || r.thumb)}" alt=""></div>
                <b>${esc(t(r.vi, r.en))}</b>
                <small>${esc(dm.tag)}</small>
                <em class="ck-next-go">👆 ${esc(t("Nấu món này!", "Cook now!"))}</em>
              </button>`;
            }).join("")}
          </div>
          <div class="ck-next-foot">
            <button class="k34-btn is-primary" data-ck-act="open-menu">📖 ${esc(t("Xem tất cả 26 món ngon", "View All 26 Dishes"))}</button>
            <button class="k34-btn" data-ck-act="replay-same">🔁 ${esc(t("Nấu lại " + rec.vi, "Cook " + rec.en + " Again"))}</button>
          </div>
        </div>`;
      }

      // Dụng cụ tương tác Bước 1 nổi trực tiếp cạnh món ăn
      const prepToolHtml = stage === "prep" && prepHits < 3
        ? `<button class="ck-active-tool${toolAnim ? " is-swing" : ""}" data-ck-act="prep-hit" title="${esc(t(rec.toolName.vi, rec.toolName.en))}">
            <img src="${assetUrl(rec.toolImg)}" alt="">
            <span>👆 ${esc(t(rec.toolName.vi, rec.toolName.en))} (${prepHits}/3)</span>
          </button>`
        : "";

      // TRẠM LÒ NƯỚNG THẬT khi đang đưa vào lò (sliding) & đang nướng (baking)!
      if (stage === "cooking" && meta.station === "oven") {
        const isSliding = ovenPhase === "sliding";
        return `<div class="ck-oven-baking-stage">
          <div class="ck-oven-real-box${isSliding ? " is-door-open" : ""}">
            <img class="ck-oven-real-img" src="${assetUrl(KIT_ART.oven)}" alt="">
            <div class="ck-oven-window-slot">
              <div class="ck-oven-heat-glow"></div>
              <div class="ck-oven-inner-dish${isSliding ? " is-sliding-in" : ""}">
                ${renderDishVisualCore(rec, assetUrl, t, esc, true)}
                ${isSliding ? `<div class="ck-oven-mitt-hands">${chefHandSvg(true)}${chefHandSvg(true)}</div>` : ""}
              </div>
            </div>
            <div class="ck-oven-temp-pill">${isSliding ? "🧤 Đang đưa vào lò..." : `🔥 180°C · <span id="ck-cook-pct">${cookPct}%</span>`}</div>
          </div>
          <div class="ck-live-prog-bar">
            <span>${isSliding ? esc(t("🧤 Đôi tay đeo găng đang đưa khay bánh vào vỉ lò nướng!", "🧤 Sliding tray carefully into the oven!")) : esc(t("🔥 Cửa lò đóng kín! Bánh đang nướng phồng vàng giòn...", "🔥 Oven closed! Baking golden & crispy..."))}</span>
            <div class="ck-cook-bar"><div class="ck-cook-fill" id="ck-cook-fill" style="width:${cookPct}%"></div></div>
          </div>
        </div>`;
      }

      // TRẠM BẾP GA THẬT (Station = stove): Nồi/Chảo/Tô mì đặt TRỰC TIẾP LÊN MẶT BẾP GA LỬA XANH + Tay khuấy đảo thật!
      if (meta.station === "stove") {
        const fireOn = prepHits >= 2 || stage === "cooking";
        return `<div class="ck-dish-container ck-stove-station${stage === "serve" ? " is-feedable" : ""}${stage === "cooking" ? " is-cooking-hot" : ""}" id="ck-drop-zone" style="--bite-s:${biteScale}" ${stage === "serve" ? `data-ck-act="feed"` : (stage === "prep" && prepHits < 3 ? `data-ck-act="prep-hit"` : "")}>
          ${(stage === "cooking" || stage === "serve") ? renderSteamSvg() : ""}
          ${stage === "cooking" ? `<div class="ck-stir-hand">${chefHandSvg(false)}<img src="${assetUrl(rec.applianceImg)}" alt=""></div>` : ""}
          <div class="ck-stove-cookware">
            <div class="ck-hand-fx-layer" id="ck-hand-fx-layer" aria-hidden="true"></div>
            ${renderDishVisualCore(rec, assetUrl, t, esc, false)}
          </div>
          <div class="ck-real-stove-under${fireOn ? " is-lit" : ""}">
            <img src="${assetUrl(KIT_ART.stove)}" alt="">
            ${fireOn ? `<div class="ck-burner-aura"></div>` : ""}
          </div>
          ${prepToolHtml}
          ${stage === "cooking" ? `<div class="ck-live-prog-bar"><span>🔥 ${esc(t("Bếp ga lửa xanh đang nấu sôi & đảo đều...", "Simmering & stirring on gas stove..."))} <b id="ck-cook-pct">${cookPct}%</b></span><div class="ck-cook-bar"><div class="ck-cook-fill" id="ck-cook-fill" style="width:${cookPct}%"></div></div></div>` : ""}
          ${stage === "serve" ? `<div class="ck-ready-halo">✨ ${esc(t("CHÍN RỒI! CHẠM ĐÚT ĂN!", "READY! TAP TO FEED!"))} ✨</div>` : ""}
        </div>`;
      }

      // TRẠM ĐĨA GỐM / BÁNH LÒ / MÁY XAY / QUẦY KEM
      const ovenReady = meta.station === "oven" && stage === "prep" && prepHits >= 3 && placed.length >= 3;
      const ovenCornerProp = meta.station === "oven"
        ? `<button class="ck-mini-oven-prop${ovenReady ? " is-ready-oven" : ""}" data-ck-act="cook" title="${esc(t("Bấm để đưa bánh vào lò nướng!", "Tap to slide dish into the oven!"))}">
            <img src="${assetUrl(KIT_ART.oven)}" alt="">
            <span>${ovenReady ? "🧤 " + esc(t("Đưa Vào Lò!", "Bake Now!")) : "🔥 " + esc(t("Lò Nướng", "Oven"))}</span>
          </button>`
        : "";

      return `<div class="ck-dish-container${stage === "serve" ? " is-feedable" : ""}" id="ck-drop-zone" style="--bite-s:${biteScale}" ${stage === "serve" ? `data-ck-act="feed"` : (stage === "prep" && prepHits < 3 ? `data-ck-act="prep-hit"` : "")}>
        ${ovenCornerProp}
        ${stage === "serve" ? `<div class="ck-ready-halo">✨ ${esc(t("HOÀN HẢO! CHẠM ĐÚT ĂN!", "PERFECT! TAP TO FEED!"))} ✨</div>` : ""}
        <div class="ck-hand-fx-layer" id="ck-hand-fx-layer" aria-hidden="true"></div>
        ${renderDishVisualCore(rec, assetUrl, t, esc, false)}
        ${prepToolHtml}
        ${stage === "cooking" ? `<div class="ck-live-prog-bar"><span>✨ ${esc(t(rec.cookingTxt.vi, rec.cookingTxt.en))} <b id="ck-cook-pct">${cookPct}%</b></span><div class="ck-cook-bar"><div class="ck-cook-fill" id="ck-cook-fill" style="width:${cookPct}%"></div></div></div>` : ""}
      </div>`;
    }

    function renderMenuModal(assetUrl, t, esc) {
      if (!showMenu) return "";
      const doneKey = `${helpers.activeId || "g"}::kids34_cooking`;
      let doneSet = new Set();
      try {
        const raw = JSON.parse(localStorage.getItem("kidplus_done_levels_v1") || "{}");
        if (Array.isArray(raw[doneKey])) doneSet = new Set(raw[doneKey]);
      } catch (_e) {}

      const groups = [
        { st: "oven",    title: t("🔥 Nướng Lò Thơm Giòn", "🔥 Glowing Oven Baking"),     cls: "is-oven" },
        { st: "stove",   title: t("🍲 Nấu Bếp Ga Nóng Hổi", "🍲 Gas Stove Hot Cooking"),  cls: "is-stove" },
        { st: "platter", title: t("🥗 Trình Bày Đĩa Nhà Hàng", "🥗 Bistro Platter"),      cls: "is-platter" },
        { st: "cold",    title: t("🍨 Sinh Tố & Kem Mát Lạnh", "🍨 Smoothies & Sundaes"), cls: "is-cold" }
      ];

      return `<div class="ck-menu-backdrop" data-ck-act="close-menu-bg">
        <div class="ck-menu-modal">
          <div class="ck-menu-head">
            <div>
              <h2>🍽️ ${esc(t("Thực Đơn 26 Món Ngon 5 Sao!", "26 Gourmet 5-Star Dishes Menu!"))}</h2>
              <p>${esc(t("Bé chạm vào món ăn bé thích nhất để trổ tài đầu bếp ngay nào!", "Tap any delicious dish below to start cooking!"))}</p>
            </div>
            <button class="k34-btn is-primary" data-ck-act="close-menu">✕ ${esc(t("Đóng", "Close"))}</button>
          </div>
          <div class="ck-menu-body">
            ${groups.map((g) => {
              const list = COOK_RECIPES.filter((r) => getMeta(r.id).station === g.st);
              return `<section class="ck-menu-group ${g.cls}">
                <h3>${esc(g.title)}</h3>
                <div class="ck-menu-grid">
                  ${list.map((r) => {
                    const dm = getMeta(r.id);
                    const isCur = r.id === recipe;
                    const isDone = doneSet.has(r.id);
                    return `<button class="ck-menu-item${isCur ? " is-now" : ""}${isDone ? " is-done" : ""}" data-ck-switch="${r.id}">
                      ${isDone ? `<span class="ck-done-tag">✓ Đã nấu</span>` : (NEW_DISH_IDS.has(r.id) ? `<span class="ck-new-tag">MỚI ✨</span>` : "")}
                      <img src="${assetUrl(dm.art || r.thumb)}" alt="">
                      <b>${esc(t(r.vi, r.en))}</b>
                      <small>${esc(dm.tag)}</small>
                    </button>`;
                  }).join("")}
                </div>
              </section>`;
            }).join("")}
          </div>
        </div>
      </div>`;
    }

    function draw() {
      const prevStrip = container.querySelector(".ck-real-strip");
      const prevFridge = container.querySelector(".ck-fridge-cabinet");
      const savedStripLeft = prevStrip ? prevStrip.scrollLeft : 0;
      const savedFridgeTop = prevFridge ? prevFridge.scrollTop : 0;

      const { t, esc, assetUrl } = helpers;
      const rec = getRec();
      const meta = getMeta(recipe);
      const stepNum = currentStepNum();
      const guest = getGuest();

      const tabs = COOK_RECIPES.map((r) => {
        const dm = getMeta(r.id);
        return `<button class="ck-recipe-tab${recipe === r.id ? " is-active" : ""}" data-ck-recipe="${r.id}">
          <img src="${assetUrl(dm.art || r.thumb)}" alt="">
          <span>${esc(t(r.vi, r.en))}</span>${NEW_DISH_IDS.has(r.id) ? `<em class="ck-tab-new">MỚI</em>` : ""}
        </button>`;
      }).join("");

      const stepsMeta = [
        { n: 1, label: t("1. Sơ chế", "1. Prep") },
        { n: 2, label: t("2. Tủ lạnh", "2. Fridge") },
        { n: 3, label: t("3. Gia vị", "3. Sauce") },
        { n: 4, label: meta.station === "oven" ? t("4. Lò nướng", "4. Oven") : (meta.station === "stove" ? t("4. Bếp ga", "4. Stove") : t("4. Hoàn thiện", "4. Finish")) },
        { n: 5, label: t("5. Đút ăn!", "5. Feed!") }
      ];
      const stepperHtml = `<div class="ck-stepper">${stepsMeta.map((st) => {
        const cls = ["ck-step-pill", stepNum > st.n ? "is-done" : "", stepNum === st.n ? "is-now" : ""].filter(Boolean).join(" ");
        return `<span class="${cls}">${stepNum > st.n ? "✓ " : ""}${esc(st.label)}</span>`;
      }).join("")}</div>`;

      const guideBanner = stage === "eaten"
        ? t(`🎉 "${guest.vi} ăn sạch bách khen ngon 5 sao!" — Bé chọn đổi sang MÓN MỚI cực ngon bên dưới nha!`, `🎉 "${guest.en} loved every bite!" — Pick a brand new dish below!`)
        : stage === "serve"
          ? t(`Bước 5: Thơm nức mũi rồi! Chạm vào món ăn để đút cho ${guest.vi} ăn (còn ${bitesLeft} miếng)!`, `Step 5: Tap to feed ${guest.en} (${bitesLeft} bites left)!`)
          : stage === "cooking"
            ? t(rec.cookingTxt.vi, rec.cookingTxt.en)
            : prepHits < 3
              ? t(rec.step1Hint.vi, rec.step1Hint.en)
              : placed.length < 3
                ? t(rec.step2Hint.vi, rec.step2Hint.en)
                : sauces.length < 1
                  ? t(rec.step3Hint.vi, rec.step3Hint.en)
                  : t(rec.step4Hint.vi, rec.step4Hint.en);

      const orderChips = order.map((o) => `<span class="ck-order-chip${hasOrderItem(o) ? " is-got" : ""}">
        <img src="${assetUrl(o.img)}" alt="">${esc(t(o.vi, o.en))}${hasOrderItem(o) ? " ✓" : ""}
      </span>`).join("");

      const sauceList = KITCHEN_SAUCES[rec.sauceType || "savory"];
      const sauceShelfHtml = stage === "prep" && prepHits >= 3
        ? `<div class="ck-sauce-shelf${stepNum === 3 ? " is-highlight" : ""}">
            <span class="ck-sauce-lbl">🧂 ${esc(t("Gia vị & Sốt:", "Sauces:"))}</span>
            ${sauceList.map((sc, idx) => {
              const used = sauces.some((s) => s.id === sc.id);
              return `<button class="ck-sauce-btn${used ? " is-used" : ""}${stepNum === 3 && !used ? " ck-guide-pulse" : ""}" data-ck-sauce="${idx}">
                <img src="${assetUrl(sc.img)}" alt=""><span>${esc(t(sc.vi, sc.en))}</span>
              </button>`;
            }).join("")}
          </div>`
        : "";

      const mainAction = stage === "prep"
        ? (stepNum === 1
          ? `<button class="k34-btn is-primary ck-guide-pulse" data-ck-act="prep-hit">👆 Bước 1: ${esc(t(rec.toolName.vi, rec.toolName.en))} (${prepHits}/3)</button>`
          : stepNum === 2
            ? `<div class="ck-step-pill-prompt is-fridge-go">❄️ ${esc(t(`Bước 2: Chọn ${3 - placed.length} nguyên liệu có ⭐ ở Tủ Lạnh bên phải! (${placed.length}/3)`, `Step 2: Pick ${3 - placed.length} ⭐ items from the Fridge! (${placed.length}/3)`))} 👉</div>`
            : stepNum === 3
              ? `<div class="ck-step-pill-prompt is-sauce-go">🧂 ${esc(t("Bước 3: Chạm chọn 1 chai Gia vị / Sốt đang sáng phía trên!", "Step 3: Tap a glowing Sauce bottle above!"))} 👆</div>`
              : `<button class="k34-btn is-primary ck-guide-pulse ck-cook-go-btn" data-ck-act="cook">${esc(t(rec.step4Btn.vi, rec.step4Btn.en))}</button>`)
        : stage === "serve"
          ? `<button class="k34-btn is-primary ck-guide-pulse" data-ck-act="feed">😋 ${esc(t("Đút cho " + guest.vi + " ăn! (Miếng " + (4 - bitesLeft) + "/3)", "Feed " + guest.en + "! (" + (4 - bitesLeft) + "/3)"))}</button>`
          : stage === "eaten"
            ? ""
            : `<span class="k34-badge is-gold">⏳ ${esc(meta.station === "oven" ? t("Lò nướng đang hoạt động…", "Baking in oven…") : meta.station === "stove" ? t("Đang nấu trên bếp…", "Cooking on stove…") : meta.station === "cold" ? t("Đang xay & ướp lạnh mát rượi…", "Blending & chilling…") : t("Đang trang trí & hoàn thiện món…", "Finishing your dish…"))}</span>`;

      // Chia 10 nguyên liệu thành 5 kệ kính tủ lạnh (mỗi kệ 2 món rõ ràng như TỦ LẠNH THẬT!)
      const needOrderIds = new Set(order.filter((o) => !hasOrderItem(o)).map((o) => o.id));
      const shelvesHtml = [];
      for (let row = 0; row < rec.list.length; row += 2) {
        const rowItems = rec.list.slice(row, row + 2).map((it, offset) => {
          const i = row + offset;
          const highlight = stage === "prep" && prepHits >= 3 && placed.length < 3 && needOrderIds.has(it.id);
          return `<button class="ck-ing-btn${highlight ? " is-recommended" : ""}" data-ck-ing="${i}" draggable="false">
            ${highlight ? `<em class="ck-rec-star">⭐</em>` : ""}
            <img src="${assetUrl(it.img)}" alt="" draggable="false">
            <span>${esc(t(it.vi, it.en))}</span>
          </button>`;
        }).join("");
        shelvesHtml.push(`<div class="ck-fridge-shelf">${rowItems}</div>`);
      }

      const creamPicker = (recipe === "cake" || recipe === "cupcake" || recipe === "donut" || recipe === "icecream")
        ? `<div class="ck-cream-box"><h3>🎨 ${esc(recipe === "icecream" ? t("Chọn 3 vị kem yêu thích!", "Tap 3 Ice Cream Flavors!") : t("Chọn màu kem phủ bánh", "Frosting Color"))}</h3><div class="ck-cream-row">${CAKE_CREAMS.map((cr) => `<button class="ck-cream-dot${cakeCream === cr.hex ? " is-active" : ""}${prepHits < 3 && recipe === "icecream" ? " ck-guide-pulse" : ""}" style="background:${cr.hex}" data-ck-cream="${cr.hex}" title="${esc(cr.vi)}"></button>`).join("")}</div></div>`
        : "";

      const thObj = COOK_THEMES[themeIdx % COOK_THEMES.length];
      container.innerHTML = `<div class="k34-shell ck-bistro-shell ck-v22">
        <div class="k34-topbar ck-recipe-topbar">
          <div class="ck-top-brand">
            <button class="k34-btn is-primary ck-menu-trigger${dishesServed > 0 && stage !== "cooking" ? " is-nudge" : ""}" data-ck-act="open-menu">🍽️ ${esc(t("Thực Đơn 26 Món", "Menu (26)"))} ✨</button>
            <span class="ck-station-chip">${esc(meta.badge)}</span>
            <button class="k34-btn ck-theme-btn" data-ck-act="cycle-theme" title="${esc(t("Đổi không gian phòng bếp!", "Switch Kitchen Theme"))}">${esc(thObj.label)}</button>
          </div>
          <div class="k34-top-group">
            <span class="k34-badge is-gold">👨‍🍳 ${dishesServed} ${esc(t("món", "served"))}</span>
            <button class="k34-btn is-primary" data-ck-act="say-guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn aa-bgm-btn${cookBgmOn ? " is-on" : ""}" data-ck-act="bgm-toggle" title="${esc(t("Bật/Tắt nhạc bếp", "Toggle Music"))}">${cookBgmOn ? "🎵" : "🔇"}</button>
            <button class="k34-btn" data-ck-act="reset">🔄 ${esc(t("Làm lại", "Reset"))}</button>
          </div>
        </div>
        <div class="ck-recipe-strip ck-real-strip">${tabs}</div>

        <div class="ck-workspace ck-bistro-workspace">
          <div class="ck-kitchen-room ck-real-room ${thObj.cls}" style="--bistro-bg:url('${assetUrl(KIT_ART.bg)}')">
            <div class="ck-awning-bar" aria-hidden="true"></div>
            <div class="ck-fairy-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
            <canvas id="ck-fx-canvas" class="ck-fx-canvas"></canvas>
            ${stepperHtml}

            ${stage !== "eaten" ? `<div class="ck-order-bar ck-real-order">
              <div class="ck-guest-wrap">
                <img class="ck-guest-avatar${heartBurst ? " is-happy" : ""}" src="${assetUrl(guest.img)}" alt="">
                ${heartBurst ? `<span class="ck-hearts">💖😋⭐</span>` : ""}
              </div>
              <div class="ck-order-text">
                <span>${esc(t(guest.vi + " gọi " + rec.vi + ":", guest.en + " orders " + rec.en + ":"))}</span>
                ${orderChips}
              </div>
            </div>` : ""}

            <button class="ck-guide-strip ck-real-guide" data-ck-act="say-guide" title="${esc(t("Bấm để nghe lại giọng cô hướng dẫn", "Tap to replay voice guide"))}">🔊 ${esc(guideBanner)}</button>

            <!-- Mặt bàn gỗ sồi thật đặt bếp ga, lò nướng & món ăn + lớp Bàn Tay Đầu Bếp tương tác! -->
            <div class="ck-counter-table ck-real-counter">
              ${renderDishScene(rec, stepNum, assetUrl, t, esc)}
              ${sauceShelfHtml}
              ${mainAction ? `<div class="ck-action-row">
                ${mainAction}
                ${stage === "prep" && placed.length ? `<button class="k34-btn" data-ck-act="clear-top">🧹 ${esc(t("Bỏ bớt", "Clear"))}</button>` : ""}
              </div>` : ""}
            </div>
          </div>

          <!-- TỦ LẠNH THẬT (Màu xanh pastel đồng bộ với Lò Nướng, tay nắm inox & 5 kệ kính mát lạnh!) -->
          <aside class="ck-pantry ck-fridge-cabinet${stepNum === 2 ? " is-fridge-focus" : ""}">
            <div class="ck-fridge-handle" aria-hidden="true"></div>
            <div class="ck-fridge-topcap">
              <span class="ck-fridge-led">❄️ 4°C</span>
              <b>${esc(t("TỦ LẠNH TƯƠI NGON", "FRESH FRIDGE"))}</b>
            </div>
            <div class="ck-fridge-interior">
              ${creamPicker}
              <div class="ck-fridge-tip">${esc(lastAddedNote || (stepNum === 2 ? t("⭐ Chạm hoặc KÉO thả món có sao vào đĩa!", "⭐ Tap or DRAG ⭐ items to dish!") : t("🧊 Chạm hoặc KÉO nguyên liệu tươi vào bếp", "🧊 Tap or DRAG fresh ingredients")))}</div>
              <div class="ck-fridge-shelves">${shelvesHtml.join("")}</div>
              <div class="ck-fridge-crisper">🥬 ${esc(t("Ngăn rau củ & đồ tươi giữ lạnh", "Fresh Crisper Drawer"))}</div>
            </div>
          </aside>
        </div>
        ${renderMenuModal(assetUrl, t, esc)}
      </div>`;

      const newStrip = container.querySelector(".ck-real-strip");
      if (newStrip && savedStripLeft) newStrip.scrollLeft = savedStripLeft;
      const newFridge = container.querySelector(".ck-fridge-cabinet");
      if (newFridge && savedFridgeTop) newFridge.scrollTop = savedFridgeTop;

      const bar = document.querySelector(".ks-progress i");
      if (bar) {
        const pct = stage === "eaten" ? 100 : stage === "serve" ? 86 : stage === "cooking" ? 72 : Math.min(62, prepHits * 8 + placed.length * 10 + sauces.length * 10);
        bar.style.width = pct + "%";
      }
      if (!showMenu) speakCookingStep(rec, guest, stepNum, false);
    }

    container.onclick = (ev) => {
      const swBtn = ev.target.closest("[data-ck-switch]");
      if (swBtn) { switchToRecipe(swBtn.dataset.ckSwitch); return; }
      const rBtn = ev.target.closest("[data-ck-recipe]");
      if (rBtn) { switchToRecipe(rBtn.dataset.ckRecipe); return; }
      const iBtn = ev.target.closest("[data-ck-ing]");
      if (iBtn) {
        if (iBtn.dataset.justDragged === "1") { delete iBtn.dataset.justDragged; return; }
        const it = getRec().list[Number(iBtn.dataset.ckIng)];
        if (it) addIngredient(it);
        return;
      }
      const sBtn = ev.target.closest("[data-ck-sauce]");
      if (sBtn) {
        const sc = (KITCHEN_SAUCES[getRec().sauceType || "savory"])[Number(sBtn.dataset.ckSauce)];
        if (sc) addSauce(sc);
        return;
      }
      const cBtn = ev.target.closest("[data-ck-cream]");
      if (cBtn) {
        cakeCream = cBtn.dataset.ckCream;
        if (recipe === "icecream" && prepHits < 3) doPrepHit(cakeCream);
        else { playChefFx("plop"); helpers.playUrl(SFX("tap"), true); draw(); }
        return;
      }
      const aBtn = ev.target.closest("[data-ck-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.ckAct;
      if (act === "prep-hit") doPrepHit();
      else if (act === "open-menu") {
        showMenu = true;
        helpers.playUrl(SFX("tap"), true);
        draw();
        if (helpers.lang !== "en") playChefClip("cook_menu_open_26", "");
      }
      else if (act === "close-menu") { showMenu = false; draw(); }
      else if (act === "close-menu-bg") { if (ev.target.classList.contains("ck-menu-backdrop")) { showMenu = false; draw(); } }
      else if (act === "say-guide") {
        speakCookingStep(getRec(), getGuest(), currentStepNum(), true);
      }
      else if (act === "cook") runCookAction();
      else if (act === "feed") feedBite();
      else if (act === "clear-top") { placed = []; sauces = []; draw(); }
      else if (act === "cycle-theme") {
        themeIdx = (themeIdx + 1) % COOK_THEMES.length;
        if (A && A.sfxJewelSelect && helpers.soundOn && helpers.soundOn()) A.sfxJewelSelect(true);
        else helpers.playUrl(SFX("tap"), true);
        draw();
        spawnCookPopup(50, 26, COOK_THEMES[themeIdx].label, "#FEF08A");
      }
      else if (act === "bgm-toggle") {
        cookBgmOn = !cookBgmOn;
        if (A) {
          if (cookBgmOn) A.start("royal_jewel", helpers, () => !!(cookBgmOn && alive));
          else A.stop();
        } else {
          toggleGameBgm(helpers);
        }
        draw();
      }
      else if (act === "reset" || act === "replay-same") { pickOrder(); draw(); }
      else if (act === "new-dish") {
        const next = getSuggestedNextDishes()[0];
        switchToRecipe(next ? next.id : recipe);
      }
    };

    // Kéo thả nguyên liệu thật từ Tủ Lạnh với Bàn Tay Đầu Bếp cầm theo ngón tay/chuột!
    const clearDragVisuals = () => {
      const dz = container.querySelector("#ck-drop-zone");
      if (dz) dz.classList.remove("is-drop-ready");
      if (activeDrag && activeDrag.ghostEl && activeDrag.ghostEl.parentNode) {
        activeDrag.ghostEl.parentNode.removeChild(activeDrag.ghostEl);
      }
      activeDrag = null;
    };
    const onFridgeDown = (ev) => {
      if (stage !== "prep") return;
      if (ev.button && ev.button !== 0) return;
      const iBtn = ev.target.closest("[data-ck-ing]");
      if (!iBtn) return;
      const it = getRec().list[Number(iBtn.dataset.ckIng)];
      if (!it) return;
      clearDragVisuals();
      activeDrag = { item: it, btn: iBtn, startX: ev.clientX, startY: ev.clientY, moved: false, ghostEl: null };
    };
    const onFridgeMove = (ev) => {
      if (!activeDrag) return;
      const dist = Math.hypot(ev.clientX - activeDrag.startX, ev.clientY - activeDrag.startY);
      if (!activeDrag.moved && dist > 16) {
        activeDrag.moved = true;
        const g = document.createElement("div");
        g.className = "ck-drag-ghost";
        g.innerHTML = `${chefHandSvg(false)}<img src="${helpers.assetUrl(activeDrag.item.img)}" alt="" draggable="false">`;
        document.body.appendChild(g);
        activeDrag.ghostEl = g;
        const dz = container.querySelector("#ck-drop-zone");
        if (dz) dz.classList.add("is-drop-ready");
      }
      if (activeDrag.ghostEl) {
        activeDrag.ghostEl.style.left = ev.clientX + "px";
        activeDrag.ghostEl.style.top = ev.clientY + "px";
      }
    };
    const onFridgeUp = (ev) => {
      if (!activeDrag) return;
      const drag = activeDrag;
      clearDragVisuals();
      const dz = container.querySelector(".ck-real-dish") || container.querySelector("#ck-drop-zone");
      if (drag.moved && dz) {
        const r = dz.getBoundingClientRect();
        if (ev.clientX >= r.left - 55 && ev.clientX <= r.right + 55 && ev.clientY >= r.top - 55 && ev.clientY <= r.bottom + 55) {
          drag.btn.dataset.justDragged = "1";
          const px = ((ev.clientX - r.left) / Math.max(1, r.width)) * 100;
          const py = ((ev.clientY - r.top) / Math.max(1, r.height)) * 100;
          addIngredient(drag.item, px, py);
        }
      }
    };
    const onDragStartBlock = (ev) => { ev.preventDefault(); };
    container.addEventListener("dragstart", onDragStartBlock);
    container.addEventListener("pointerdown", onFridgeDown);
    window.addEventListener("pointermove", onFridgeMove);
    window.addEventListener("pointerup", onFridgeUp);
    window.addEventListener("pointercancel", clearDragVisuals);
    window.addEventListener("blur", clearDragVisuals);

    const onCookKey = (ev) => {
      if (ev.key === "Escape" && showMenu) { showMenu = false; draw(); }
    };
    window.addEventListener("keydown", onCookKey);
    activeCleanup = () => {
      alive = false;
      if (kfx.raf) cancelAnimationFrame(kfx.raf);
      clearCookTimers();
      if (A) A.stop();
      stopGameBgm();
      clearDragVisuals();
      window.removeEventListener("keydown", onCookKey);
      container.removeEventListener("dragstart", onDragStartBlock);
      container.removeEventListener("pointerdown", onFridgeDown);
      window.removeEventListener("pointermove", onFridgeMove);
      window.removeEventListener("pointerup", onFridgeUp);
      window.removeEventListener("pointercancel", clearDragVisuals);
      window.removeEventListener("blur", clearDragVisuals);
      container.onclick = null;
    };
    stopGameBgm();
    if (A) A.start("royal_jewel", helpers, () => !!(cookBgmOn && alive));
    else startGameBgm(helpers, "cooking");
    pickOrder();
    draw();
    cookFxLoop();
  }

  // =====================================================================
  // HIỆU ỨNG CON TRỎ CHUỘT LẤP LÁNH SAO PHÉP THUẬT CHO BÉ (KHÔNG CẢN BẤM)
  // =====================================================================
  (function initCuteCursorSparkles() {
    if (window.__kidplusCursorFxReady) return;
    window.__kidplusCursorFxReady = true;
    const colors = ["#F43F5E", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
    const glyphs = ["✦", "★", "✨", "✿"];
    let lastT = 0;

    function spawnDot(x, y, burst) {
      const el = document.createElement("span");
      el.className = "k34-cursor-spark" + (burst ? " is-burst" : "");
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.color = colors[Math.floor(Math.random() * colors.length)];
      if (burst) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 16 + Math.random() * 20;
        el.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
        el.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
      }
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 520);
    }

    window.addEventListener("pointermove", (ev) => {
      if (ev.pointerType === "touch") return;
      // Không rải sao đè lên nét cọ khi bé đang tô màu tranh
      if (ev.target && ev.target.id === "mc-paint-canvas") return;
      const now = performance.now();
      if (now - lastT < 55) return;
      lastT = now;
      spawnDot(ev.clientX + 6, ev.clientY + 6, false);
    }, { passive: true });

    window.addEventListener("pointerdown", (ev) => {
      if (ev.target && ev.target.id === "mc-paint-canvas") return;
      for (let i = 0; i < 4; i++) spawnDot(ev.clientX, ev.clientY, true);
    }, { passive: true });
  })();

  const EXTRA_MOUNTERS = new Map();

  // =====================================================================
  // API tích hợp với KIDPlus app.js & các gói mở rộng (family-games.js)
  // =====================================================================
  window.KIDPLUS_KIDS34_SHARED = {
    BANK,
    FLOWERS_BANK,
    SFX,
    getRichBank,
    shuffle,
    speakItem,
    speakGuideNow,
    startGameBgm,
    stopGameBgm,
    nextGameBgm,
    toggleGameBgm,
    isGameBgmOn,
    currentBgmName,
    markLevelDone,
    isLevelDone,
    doneLevelCount,
    setCleanup: (fn) => { activeCleanup = fn; },
    cleanup
  };

  window.KIDPLUS_KIDS34_GAMES = {
    GAMES,
    LESSONS,
    registerGame: (gameDef, mounterFn) => {
      if (!gameDef || !gameDef.id || GAME_BY_ID.has(gameDef.id)) return;
      GAMES.push(gameDef);
      GAME_BY_ID.set(gameDef.id, gameDef);
      LESSONS.push({
        id: gameDef.id,
        subject: gameDef.subject || "cungchoi",
        title: gameDef.title,
        difficulty: "A",
        free: false,
        screen: "Kids34MiniGame",
        mechanic: gameDef.mechanic || "match",
        kids34Kind: gameDef.kind,
        objective_vi: (gameDef.desc && gameDef.desc.vi) || "",
        practice: []
      });
      if (typeof mounterFn === "function") EXTRA_MOUNTERS.set(gameDef.kind, mounterFn);
    },
    getGame: (id) => GAME_BY_ID.get(id) || null,
    isKids34Lesson: (lesson) => !!(lesson && GAME_BY_ID.has(lesson.id)),
    getThumb: (id) => {
      const g = GAME_BY_ID.get(id);
      return g ? g.thumb : "";
    },
    renderHubCards,
    renderStage: (game) => `<div id="k34-mount-root" data-game="${game.id}"></div>`,
    mountStage: (game, helpers) => {
      const rootEl = document.getElementById("k34-mount-root");
      if (!rootEl || !game) return;
      if (EXTRA_MOUNTERS.has(game.kind)) { EXTRA_MOUNTERS.get(game.kind)(rootEl, helpers); return; }
      if (game.kind === "stack-match") mountStackMatch(rootEl, helpers, 0);
      else if (game.kind === "triple-match") mountTripleMatch(rootEl, helpers, 0);
      else if (game.kind === "sort-arrange") mountSortArrange(rootEl, helpers, 0);
      else if (game.kind === "pop-catch") mountPopCatch(rootEl, helpers, "shooter");
      else if (game.kind === "songs") mountSongs(rootEl, helpers);
      else if (game.kind === "piano-rhythm") mountPianoRhythm(rootEl, helpers);
      else if (game.kind === "cooking") mountCooking(rootEl, helpers);
    },
    speakGuide: () => {
      if (activeGuideHelpers && activeGuideText) speakGuideNow(activeGuideHelpers, activeGuideText, "");
    },
    cleanup
  };
})();
