/* =====================================================================
   KIDPlus — Bộ 6 Siêu Phẩm Học Mà Chơi Toàn Diện Cho Trẻ Em (2–6 Tuổi)
   1. 🧩 Xếp Hình Tranh Ghép (Jigsaw Puzzle — 4 / 6 / 9 mảnh, kéo thả & chạm)
   2. 🔢 Đếm Số & Toán Vui (Đếm 1–5, Cho Ăn 1–10, Cộng Hình Ảnh)
   3. 🔤 Bảng Chữ Cái 29 Chữ Việt & Tập Tô Nét (Chữ + Số 0–9 + Đố chữ)
   4. 🩺 Bé Làm Bác Sĩ Nhí (6 bạn thú × 5 bước khám chữa bệnh tương tác)
   5. 🚜 Thế Giới Âm Thanh Kỳ Diệu (4 khung cảnh + Tiếng kêu thật + Đố bé)
   6. 📖 Truyện Cổ Tích Kể Cho Bé (6 truyện × 4 trang minh họa + Giọng kể)
   100% tiếng Việt, chạy offline (file://) & GitHub Pages, giọng đọc tự nhiên!
   ===================================================================== */
(function () {
  "use strict";

  const REG = window.KIDPLUS_KIDS34_GAMES;
  const SH = window.KIDPLUS_KIDS34_SHARED;
  if (!REG || !SH) return;

  const VI = (name) => `/app/voices/vi/${name}.mp3`;
  const SFX = SH.SFX;

  // Tổng hợp hiệu ứng âm thanh ngắn sống động (Web Audio, 0 phụ thuộc mạng)
  let sfxCtx = null;
  function getCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!sfxCtx) sfxCtx = new AC();
    if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
    return sfxCtx;
  }
  function playToneSeq(soundOn, notes) {
    if (!soundOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    let t = ctx.currentTime + 0.01;
    notes.forEach(([freq, dur, wave, vol]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave || "triangle";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.14, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t); osc.stop(t + dur + 0.02);
      t += dur * 0.85;
    });
  }
  function playSnapSfx(on) { playToneSeq(on, [[523, 0.09, "sine", 0.16], [784, 0.14, "triangle", 0.16]]); }
  function playWinFanfare(on) { playToneSeq(on, [[523, 0.1, "triangle", 0.15], [659, 0.1, "triangle", 0.15], [784, 0.12, "triangle", 0.16], [1046, 0.28, "sine", 0.18]]); }
  function playOopsSfx(on) { playToneSeq(on, [[280, 0.12, "sine", 0.12], [220, 0.16, "sine", 0.12]]); }
  function playHeartbeatSfx(on) { playToneSeq(on, [[110, 0.11, "sine", 0.24], [85, 0.13, "sine", 0.2], [110, 0.11, "sine", 0.24], [85, 0.13, "sine", 0.2]]); }
  function playZapSfx(on) { playToneSeq(on, [[880, 0.06, "sine", 0.14], [1240, 0.08, "triangle", 0.14]]); }

  // Tiếng kêu đặc trưng cho từng con vật / xe cộ trong Thế Giới Âm Thanh
  function playAnimalSynth(on, key) {
    if (!on) return;
    const map = {
      cow: [[155, 0.28, "sawtooth", 0.1], [135, 0.36, "sawtooth", 0.09]],
      cat: [[620, 0.14, "triangle", 0.14], [840, 0.18, "triangle", 0.13], [580, 0.2, "sine", 0.11]],
      dog: [[290, 0.1, "square", 0.1], [340, 0.12, "square", 0.1]],
      duck: [[420, 0.09, "sawtooth", 0.11], [380, 0.09, "sawtooth", 0.11], [410, 0.11, "sawtooth", 0.1]],
      rooster: [[540, 0.12, "triangle", 0.13], [780, 0.14, "triangle", 0.14], [960, 0.28, "triangle", 0.13]],
      pig: [[220, 0.09, "sawtooth", 0.11], [260, 0.1, "sawtooth", 0.11], [210, 0.1, "sawtooth", 0.1]],
      lion: [[140, 0.26, "sawtooth", 0.12], [110, 0.34, "sawtooth", 0.11]],
      elephant: [[320, 0.14, "sawtooth", 0.11], [680, 0.26, "triangle", 0.14], [520, 0.2, "triangle", 0.12]],
      monkey: [[680, 0.08, "sine", 0.13], [920, 0.09, "sine", 0.13], [720, 0.09, "sine", 0.13]],
      frog: [[190, 0.11, "square", 0.09], [280, 0.12, "square", 0.09]],
      bird: [[1180, 0.08, "sine", 0.12], [1480, 0.09, "sine", 0.12], [1320, 0.1, "sine", 0.11]],
      panda: [[390, 0.12, "sine", 0.12], [440, 0.16, "sine", 0.12]],
      whale: [[210, 0.32, "sine", 0.15], [310, 0.35, "sine", 0.14]],
      dolphin: [[980, 0.09, "sine", 0.12], [1420, 0.11, "sine", 0.12], [1180, 0.1, "sine", 0.11]],
      crab: [[640, 0.06, "square", 0.08], [760, 0.06, "square", 0.08], [640, 0.06, "square", 0.08]],
      octopus: [[340, 0.1, "sine", 0.12], [480, 0.12, "sine", 0.12], [620, 0.1, "sine", 0.12]],
      turtle: [[310, 0.16, "sine", 0.11], [370, 0.2, "sine", 0.11]],
      goldfish: [[520, 0.07, "sine", 0.12], [740, 0.08, "sine", 0.12], [960, 0.08, "sine", 0.12]],
      firetruck: [[660, 0.18, "triangle", 0.14], [880, 0.18, "triangle", 0.14], [660, 0.18, "triangle", 0.14]],
      police: [[780, 0.15, "sawtooth", 0.09], [580, 0.15, "sawtooth", 0.09], [780, 0.15, "sawtooth", 0.09]],
      bus: [[330, 0.14, "square", 0.09], [330, 0.16, "square", 0.09]],
      train: [[280, 0.2, "triangle", 0.14], [350, 0.26, "triangle", 0.14]],
      airplane: [[240, 0.18, "sine", 0.11], [360, 0.24, "sine", 0.12], [480, 0.2, "sine", 0.11]],
      car: [[440, 0.11, "triangle", 0.13], [440, 0.14, "triangle", 0.13]]
    };
    playToneSeq(on, map[key] || [[523, 0.12, "triangle", 0.13], [659, 0.15, "triangle", 0.13]]);
  }

  function playViVoice(helpers, clipName, repeatWithCoach) {
    if (!helpers.soundOn || !helpers.soundOn()) return;
    const url = VI(clipName);
    helpers.playUrl(url, false);
    if (repeatWithCoach && window.KIDPLUS_VOICE_COACH) {
      window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
        if (helpers.soundOn && helpers.soundOn()) helpers.playUrl(url, false);
      });
    }
  }

  // Tạo hiệu ứng pháo hoa sao đẹp mắt trên bất kỳ container nào
  function burstStars(container, x, y, count) {
    const colors = ["#F43F5E", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
    for (let i = 0; i < (count || 16); i++) {
      const sp = document.createElement("span");
      sp.className = "kw-burst-star";
      sp.textContent = i % 2 === 0 ? "★" : "✦";
      const ang = (Math.PI * 2 * i) / (count || 16) + Math.random() * 0.4;
      const dist = 36 + Math.random() * 76;
      sp.style.left = x + "px";
      sp.style.top = y + "px";
      sp.style.color = colors[i % colors.length];
      sp.style.setProperty("--bx", (Math.cos(ang) * dist).toFixed(1) + "px");
      sp.style.setProperty("--by", (Math.sin(ang) * dist - 14).toFixed(1) + "px");
      container.appendChild(sp);
      setTimeout(() => sp.remove(), 760);
    }
  }

  // =====================================================================
  // 1. 🧩 ĐẠI TU GHÉP TRANH KỲ DIỆU V18.1 (4/6/9/12 MẢNH RĂNG CƯA THẬT · KÉO THẢ CẢM ỨNG · XEM KẾT QUẢ SỐNG ĐỘNG · TIẾNG KÊU THẬT!)
  // =====================================================================
  const JIGSAW_DIFFS = [
    { key: "easy",   cols: 2, rows: 2, label: "🐢 4 mảnh" },
    { key: "medium", cols: 3, rows: 2, label: "🌟 6 mảnh" },
    { key: "hard",   cols: 3, rows: 3, label: "🚀 9 mảnh" },
    { key: "pro",    cols: 4, rows: 3, label: "👑 12 mảnh" }
  ];
  const JIGSAW_THEMES = [
    { key: "animals",  label: "🐾 Con vật",  bg1: "#7DD3FC", bg2: "#FEF9C3", hill: "#4ADE80", hill2: "#22C55E", deco: "meadow" },
    { key: "vehicles", label: "🚗 Xe cộ",    bg1: "#38BDF8", bg2: "#E0F2FE", hill: "#94A3B8", hill2: "#475569", deco: "road" },
    { key: "fruits",   label: "🍓 Trái cây", bg1: "#FDE68A", bg2: "#FECDD3", hill: "#86EFAC", hill2: "#34D399", deco: "orchard" },
    { key: "ocean",    label: "🐳 Biển & Khủng long", bg1: "#0284C7", bg2: "#67E8F9", hill: "#0EA5E9", hill2: "#0369A1", deco: "ocean" },
    { key: "flowers",  label: "🌸 Hoa & Quà", bg1: "#FBCFE8", bg2: "#FEF9C3", hill: "#A7F3D0", hill2: "#34D399", deco: "garden" }
  ];

  // Ánh xạ 40+ tiếng kêu THẬT (MP3 thu âm chuẩn) + câu thoại sinh động cho từng con vật, xe cộ, trái cây!
  const REAL_ANIMAL_MP3 = (f) => `/content/amnhac/tu-lieu/sounds/effect/music/animals/${f}.mp3`;
  const REAL_MANMADE_MP3 = (f) => `/content/amnhac/tu-lieu/sounds/effect/music/manmade/${f}.mp3`;
  const REAL_NATURE_MP3 = (f) => `/content/amnhac/tu-lieu/sounds/effect/music/nature/${f}.mp3`;

  const JIGSAW_SOUND_RULES = [
    { re: /mèo|cat|kitten/i,            mp3: REAL_ANIMAL_MP3("cat"),      synth: "cat",      cry: "🐱 Meo meo! Đáng yêu quá!" },
    { re: /chó|cún|dog|puppy/i,         mp3: REAL_ANIMAL_MP3("dog"),      synth: "dog",      cry: "🐶 Gâu gâu! Chào bé yêu!" },
    { re: /bò|cow|bê/i,                 mp3: REAL_ANIMAL_MP3("cow"),      synth: "cow",      cry: "🐮 Ùm bòooo! Sữa thơm quá!" },
    { re: /trâu|buffalo/i,              mp3: REAL_ANIMAL_MP3("buffalo"),  synth: "cow",      cry: "🐃 Òooo! Chú trâu chăm chỉ!" },
    { re: /sư tử|lion/i,                mp3: REAL_ANIMAL_MP3("lion"),     synth: "lion",     cry: "🦁 Gầm gừ! Chúa tể rừng xanh!" },
    { re: /hổ|cọp|tiger/i,              mp3: REAL_ANIMAL_MP3("tiger"),    synth: "lion",     cry: "🐯 Gào gừ! Chú hổ dũng mãnh!" },
    { re: /báo|panther|leopard/i,       mp3: REAL_ANIMAL_MP3("panther"),  synth: "lion",     cry: "🐆 Grừ! Báo đốm siêu nhanh!" },
    { re: /voi|elephant/i,              mp3: REAL_ANIMAL_MP3("elephant"), synth: "elephant", cry: "🐘 Ò eeee! Voi con vòi dài!" },
    { re: /vịt|duck/i,                  mp3: REAL_ANIMAL_MP3("duck"),     synth: "duck",     cry: "🦆 Quạc quạc! Bơi thật vui!" },
    { re: /ngỗng|goose/i,               mp3: REAL_ANIMAL_MP3("goose"),    synth: "duck",     cry: "🦢 Cạc cạc! Chú ngỗng trắng!" },
    { re: /gà trống|rooster/i,          mp3: REAL_ANIMAL_MP3("rooster"),  synth: "rooster",  cry: "🐓 Ò ó ooo! Chào buổi sáng!" },
    { re: /gà|hen|chicken|chick/i,      mp3: REAL_ANIMAL_MP3("hen"),      synth: "rooster",  cry: "🐔 Cục tác cục tác!" },
    { re: /lợn|heo|pig/i,               mp3: REAL_ANIMAL_MP3("pig"),      synth: "pig",      cry: "🐷 Ủn ỉn ủn ỉn! Mũm mĩm quá!" },
    { re: /ếch|nhái|frog/i,             mp3: REAL_ANIMAL_MP3("frog"),     synth: "frog",     cry: "🐸 Ộp ộp! Nhảy cao quá!" },
    { re: /khỉ|vượn|monkey/i,           mp3: REAL_ANIMAL_MP3("monkey"),   synth: "monkey",   cry: "🐵 Khẹc khẹc! Leo cây giỏi quá!" },
    { re: /ngựa|horse|pony/i,           mp3: REAL_ANIMAL_MP3("horse"),    synth: "cow",      cry: "🐴 Hí í í! Phi nước đại!" },
    { re: /lừa|donkey/i,                mp3: REAL_ANIMAL_MP3("donkey"),   synth: "cow",      cry: "🫏 Hi-hô! Chú lừa dễ thương!" },
    { re: /cừu|sheep/i,                 mp3: REAL_ANIMAL_MP3("sheep"),    synth: "panda",    cry: "🐑 Be beee! Bộ lông mềm mịn!" },
    { re: /dê|goat/i,                   mp3: REAL_ANIMAL_MP3("goat"),     synth: "panda",    cry: "🐐 Be heee! Chú dê tinh nghịch!" },
    { re: /gấu|bear|panda/i,            mp3: REAL_ANIMAL_MP3("bear"),     synth: "panda",    cry: "🐻 Gừ ư! Gấu con mập mạp!" },
    { re: /sói|wolf|cáo|fox/i,          mp3: REAL_ANIMAL_MP3("wolf"),     synth: "dog",      cry: "🐺 A húuuu! Đêm trăng sáng!" },
    { re: /cá heo|dolphin/i,            mp3: REAL_ANIMAL_MP3("dolphin"),  synth: "dolphin",  cry: "🐬 Chít chít! Cá heo nhảy sóng!" },
    { re: /cá voi|whale/i,              mp3: REAL_ANIMAL_MP3("whale"),    synth: "whale",    cry: "🐳 Ù uuu! Cá voi khổng lồ!" },
    { re: /hải cẩu|seal/i,              mp3: REAL_ANIMAL_MP3("seal"),     synth: "dolphin",  cry: "🦭 Ọt ọt! Hải cẩu vỗ tay!" },
    { re: /đại bàng|eagle|diều hâu/i,   mp3: REAL_ANIMAL_MP3("eagle"),    synth: "bird",     cry: "🦅 Kéc kéc! Bay cao trên trời!" },
    { re: /vẹt|parrot/i,                mp3: REAL_ANIMAL_MP3("parrot"),   synth: "bird",     cry: "🦜 Xin chào! Bé giỏi quá!" },
    { re: /cú|owl/i,                    mp3: REAL_ANIMAL_MP3("owl"),      synth: "bird",     cry: "🦉 Hú huuu! Cú mèo tinh mắt!" },
    { re: /bồ câu|pigeon/i,             mp3: REAL_ANIMAL_MP3("pigeon"),   synth: "bird",     cry: "🕊️ Gù gù! Bồ câu hòa bình!" },
    { re: /chim|bird|sẻ|vàng anh|hạc/i, mp3: REAL_ANIMAL_MP3("bird"),     synth: "bird",     cry: "🐦 Chíp chíp! Hót líu lo!" },
    { re: /ong|bee/i,                   mp3: REAL_ANIMAL_MP3("bee"),      synth: "bird",     cry: "🐝 Vo ve vo ve! Tìm mật hoa!" },
    { re: /chuột|mouse|hamster|sóc/i,   mp3: REAL_ANIMAL_MP3("mouse"),    synth: "monkey",   cry: "🐭 Chít chít! Nhanh thoăn thoắt!" },
    { re: /dơi|bat/i,                   mp3: REAL_ANIMAL_MP3("bat"),      synth: "bird",     cry: "🦇 Chít chít! Bay lượn trong đêm!" },
    { re: /khủng long|dino|t-rex/i,     mp3: REAL_ANIMAL_MP3("lion"),     synth: "lion",     cry: "🦖 GÀO ỒỒỒ! Khủng long siêu ngầu!" },
    { re: /cứu hỏa|fire/i,              mp3: REAL_MANMADE_MP3("Fire truck siren"), synth: "firetruck", cry: "🚒 Í ò í ò! Xe cứu hỏa đến đây!" },
    { re: /cảnh sát|police/i,           mp3: REAL_MANMADE_MP3("Police car"),       synth: "police",    cry: "🚓 Tuýt tuýt! Xe cảnh sát tuần tra!" },
    { re: /cứu thương|ambulance/i,      mp3: REAL_MANMADE_MP3("Ambulance"),        synth: "firetruck", cry: "🚑 Í e í e! Xe cứu thương tới rồi!" },
    { re: /tàu hỏa|xe lửa|train/i,      mp3: REAL_MANMADE_MP3("Train horn"),       synth: "train",     cry: "🚂 Tu tu xình xịch! Tàu hỏa chạy nào!" },
    { re: /trực thăng|helicopter/i,     mp3: REAL_MANMADE_MP3("Helicopter"),       synth: "airplane",  cry: "🚁 Phành phạch! Trực thăng cất cánh!" },
    { re: /máy bay|plane|jet|tên lửa/i, mp3: REAL_MANMADE_MP3("Race car engine"),  synth: "airplane",  cry: "✈️ Vùuuu! Máy bay bay vút lên mây!" },
    { re: /xe đạp|bike|bicycle/i,       mp3: REAL_MANMADE_MP3("Bicycle bell"),     synth: "car",       cry: "🚲 Kính koong! Đạp xe dạo phố!" },
    { re: /xe máy|mô tô|motor/i,        mp3: REAL_MANMADE_MP3("Motorcycle engine"),synth: "car",       cry: "🏍️ Brừm brừm! Phóng siêu nhanh!" },
    { re: /tàu ngầm|submarine/i,        mp3: REAL_MANMADE_MP3("Submarine"),        synth: "whale",     cry: "🚤 Bíp bíp! Lặn xuống đáy biển!" },
    { re: /tàu|thuyền|boat|ship|ca nô/i,mp3: REAL_MANMADE_MP3("Boat horn"),        synth: "whale",     cry: "⛵ Tuuuu! Nhổ neo ra khơi!" },
    { re: /xe đua|race/i,               mp3: REAL_MANMADE_MP3("Race car engine"),  synth: "car",       cry: "🏎️ Vrooooom! Về đích số 1!" },
    { re: /xe|ô tô|bus|buýt|tải|taxi/i, mp3: REAL_MANMADE_MP3("Car horn"),         synth: "car",       cry: "🚗 Bíp bíp! Lên xe đi chơi nào!" },
    { re: /cá|tôm|cua|mực|rùa|sao biển|bạch tuộc|sứa/i, mp3: REAL_NATURE_MP3("Ocean waves"), synth: "goldfish", cry: "🌊 Rì rào! Bạn nhỏ đại dương!" }
  ];

  function resolvePicSound(pic, themeKey) {
    const label = `${pic && pic.vi ? pic.vi : ""} ${pic && pic.en ? pic.en : ""} ${pic && pic.id ? pic.id : ""}`;
    for (const rule of JIGSAW_SOUND_RULES) {
      if (rule.re.test(label)) return rule;
    }
    if (themeKey === "ocean") return { mp3: REAL_NATURE_MP3("Ocean waves"), synth: "dolphin", cry: "🌊 Rì rào đại dương xanh!" };
    if (themeKey === "vehicles") return { mp3: REAL_MANMADE_MP3("Car horn"), synth: "car", cry: "🚗 Bíp bíp! Lên đường thôi!" };
    if (themeKey === "fruits") return { mp3: SFX("eat1"), synth: "goldfish", cry: "🍓 Ngon tuyệt cú mèo! Giòn ngọt quá!" };
    if (themeKey === "flowers") return { mp3: SFX("star2"), synth: "bird", cry: "🌸 Thơm ngát & rực rỡ quá bé ơi!" };
    return { mp3: REAL_ANIMAL_MP3("bird"), synth: "bird", cry: "✨ Tuyệt vời! Bé ghép giỏi quá!" };
  }

  function mountJigsaw(container, helpers) {
    const rich = SH.getRichBank();
    const A = window.KIDPLUS_ARCADE_AUDIO || null;
    let diffIdx = 0;
    let themeIdx = 0;
    let picIdx = 0;
    let showGhost = true;
    let placed = new Set();
    let selectedPiece = -1;
    let hintSlot = -1;
    let wrongStreak = 0;
    let totalMistakes = 0;
    let snapStreak = 0;
    let bestStreak = 0;
    let startAt = performance.now();
    let finishSec = 0;
    let pieces = [];
    let edges = null; // { h: [rows+1][cols], v: [rows][cols+1] } cho hình răng cưa thật!
    let won = false;
    let activeImg = null;
    let masterCanvas = null;
    let alive = true;
    let bgmOn = true;
    let bubbleText = "";
    let bounceTimer = 0;
    let timers = [];

    // 60fps Canvas FX Engine cho Ghép Tranh (Pháo hoa, Hoa giấy, Sóng xung kích, Chữ nổi, Tia sáng hoàn thành)
    const fx = {
      particles: [],
      rings: [],
      confetti: [],
      popups: [],
      sweep: 0,
      raf: 0,
      canvas: null,
      ctx: null,
      w: 0,
      h: 0,
      lastFw: 0
    };

    const pushTimer = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function getPool() {
      const tk = JIGSAW_THEMES[themeIdx].key;
      let list = rich[tk];
      if (!list || !list.length) {
        if (tk === "flowers") list = [...(rich.flowers || []), ...(rich.foods || [])];
        else list = SH.BANK.animals;
      }
      return (list && list.length ? list : SH.BANK.animals).slice(0, 18);
    }

    function currentPic() {
      const pool = getPool();
      return pool[picIdx % pool.length];
    }

    function buildEdges(rows, cols) {
      const h = Array.from({ length: rows + 1 }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (r === 0 || r === rows ? 0 : (((r + c) % 2 === 0) ? 1 : -1)))
      );
      const v = Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols + 1 }, (_, c) => (c === 0 || c === cols ? 0 : (((r + c) % 2 === 0) ? -1 : 1)))
      );
      return { h, v };
    }

    // Vẽ đường viền mảnh ghép răng cưa Jigsaw thực thụ!
    function traceJigsawPath(ctx, x, y, w, h, top, right, bottom, left) {
      const tw = w * 0.22;
      const th = h * 0.22;
      ctx.beginPath();
      ctx.moveTo(x, y);
      // Cạnh trên
      if (top === 0) ctx.lineTo(x + w, y);
      else {
        const s = top;
        ctx.lineTo(x + w * 0.35, y);
        ctx.bezierCurveTo(x + w * 0.32, y - th * s, x + w * 0.68, y - th * s, x + w * 0.65, y);
        ctx.lineTo(x + w, y);
      }
      // Cạnh phải
      if (right === 0) ctx.lineTo(x + w, y + h);
      else {
        const s = right;
        ctx.lineTo(x + w, y + h * 0.35);
        ctx.bezierCurveTo(x + w + tw * s, y + h * 0.32, x + w + tw * s, y + h * 0.68, x + w, y + h * 0.65);
        ctx.lineTo(x + w, y + h);
      }
      // Cạnh dưới
      if (bottom === 0) ctx.lineTo(x, y + h);
      else {
        const s = bottom;
        ctx.lineTo(x + w * 0.65, y + h);
        ctx.bezierCurveTo(x + w * 0.68, y + h + th * s, x + w * 0.32, y + h + th * s, x + w * 0.35, y + h);
        ctx.lineTo(x, y + h);
      }
      // Cạnh trái
      if (left === 0) ctx.lineTo(x, y);
      else {
        const s = left;
        ctx.lineTo(x, y + h * 0.65);
        ctx.bezierCurveTo(x - tw * s, y + h * 0.68, x - tw * s, y + h * 0.32, x, y + h * 0.35);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
    }

    // Dựng tranh phong cảnh rực rỡ 600×420 theo từng chủ đề (Mặt trời, Mây, Đồi cỏ/Đường phố/Đại dương + Nhân vật sắc nét!)
    function buildMasterCanvas(img, theme) {
      const cw = 600, ch = 420;
      const cv = document.createElement("canvas");
      cv.width = cw; cv.height = ch;
      const ctx = cv.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 0, ch);
      g.addColorStop(0, theme.bg1);
      g.addColorStop(1, theme.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cw, ch);

      // Tia nắng & Mặt trời rạng rỡ
      const sunGrad = ctx.createRadialGradient(515, 72, 10, 515, 72, 95);
      sunGrad.addColorStop(0, "#FEF08A");
      sunGrad.addColorStop(0.42, "rgba(253, 224, 71, 0.72)");
      sunGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = sunGrad;
      ctx.beginPath(); ctx.arc(515, 72, 95, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FACC15";
      ctx.beginPath(); ctx.arc(515, 72, 34, 0, Math.PI * 2); ctx.fill();

      // Mây bồng bềnh
      const drawCloud = (cx, cy, s) => {
        ctx.fillStyle = "rgba(255,255,255,0.78)";
        ctx.beginPath();
        ctx.arc(cx, cy, 24 * s, 0, Math.PI * 2);
        ctx.arc(cx + 22 * s, cy - 8 * s, 28 * s, 0, Math.PI * 2);
        ctx.arc(cx + 48 * s, cy, 22 * s, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCloud(70, 74, 1.05);
      drawCloud(310, 56, 0.78);

      // Địa hình đồi cỏ / đại dương / đường phố giúp phân biệt mảnh trên-dưới-trái-phải cực dễ!
      ctx.fillStyle = theme.hill;
      ctx.beginPath();
      ctx.moveTo(0, 330);
      ctx.quadraticCurveTo(160, 275, 340, 326);
      ctx.quadraticCurveTo(490, 368, 600, 312);
      ctx.lineTo(600, 420); ctx.lineTo(0, 420); ctx.closePath(); ctx.fill();

      ctx.fillStyle = theme.hill2;
      ctx.beginPath();
      ctx.moveTo(0, 370);
      ctx.quadraticCurveTo(280, 332, 600, 372);
      ctx.lineTo(600, 420); ctx.lineTo(0, 420); ctx.closePath(); ctx.fill();

      if (theme.deco === "road") {
        ctx.fillStyle = "#334155";
        ctx.fillRect(0, 358, 600, 62);
        ctx.strokeStyle = "#FDE047";
        ctx.lineWidth = 6;
        ctx.setLineDash([28, 22]);
        ctx.beginPath(); ctx.moveTo(0, 389); ctx.lineTo(600, 389); ctx.stroke();
        ctx.setLineDash([]);
      } else if (theme.deco === "ocean") {
        for (let b = 0; b < 14; b++) {
          ctx.strokeStyle = "rgba(255,255,255,0.55)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(42 + b * 42, 60 + ((b * 53) % 280), 6 + (b % 3) * 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Hoa nhỏ ven cỏ
        const fCols = ["#F43F5E", "#FACC15", "#EC4899", "#A855F7", "#FFFFFF"];
        for (let f = 0; f < 10; f++) {
          const fx0 = 36 + f * 58;
          const fy0 = 368 + (f % 2) * 20;
          ctx.fillStyle = fCols[f % fCols.length];
          ctx.beginPath(); ctx.arc(fx0, fy0, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FEF08A";
          ctx.beginPath(); ctx.arc(fx0, fy0, 3, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Đổ bóng mềm dưới chân nhân vật
      ctx.fillStyle = "rgba(15, 23, 42, 0.16)";
      ctx.beginPath(); ctx.ellipse(300, 374, 150, 22, 0, 0, Math.PI * 2); ctx.fill();

      if (img && img.complete && img.naturalWidth > 0) {
        const pad = 26;
        const sc = Math.min((cw - pad * 2) / img.naturalWidth, (ch - pad * 2) / img.naturalHeight);
        const dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
        ctx.save();
        ctx.shadowColor = "rgba(15, 23, 42, 0.24)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 8;
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2 - 4, dw, dh);
        ctx.restore();
      }
      return cv;
    }

    function playRealPicCry(withName) {
      if (!helpers.soundOn || !helpers.soundOn()) return;
      const pic = currentPic();
      const tk = JIGSAW_THEMES[themeIdx].key;
      const rule = resolvePicSound(pic, tk);
      bubbleText = `${rule.cry}`;
      // Phát tiếng kêu THẬT (MP3) — kết hợp synth nhẹ nếu không có mp3
      if (rule.mp3) {
        helpers.playUrl(rule.mp3, true);
      } else {
        playAnimalSynth(true, rule.synth);
      }
      if (withName && pic && pic.sound) {
        pushTimer(() => {
          if (alive && helpers.soundOn()) helpers.playUrl(pic.sound, false);
        }, 1200);
      }
      // Làm tranh hoàn chỉnh bật nhảy vui nhộn!
      const stageEl = container.querySelector(".kw-jig-board-wrap");
      if (stageEl) {
        stageEl.classList.remove("is-alive-jump");
        void stageEl.offsetWidth;
        stageEl.classList.add("is-alive-jump");
        clearTimeout(bounceTimer);
        bounceTimer = setTimeout(() => stageEl.classList.remove("is-alive-jump"), 650);
      }
      const bub = container.querySelector("#kw-jig-bubble");
      if (bub) { bub.textContent = bubbleText; bub.classList.add("is-show"); }
      if (fx.w > 20) spawnJigBurst(fx.w / 2, fx.h * 0.45, 22);
    }

    function spawnJigBurst(x, y, count) {
      const cols = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      fx.rings.push({ x, y, r: 10, maxR: 92, col: "#FEF08A", life: 1 });
      for (let i = 0; i < (count || 20); i++) {
        const ang = (Math.PI * 2 * i) / (count || 20) + (Math.random() - 0.5) * 0.4;
        const spd = 2.4 + Math.random() * 5.2;
        fx.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2.0,
          sz: 5 + Math.random() * 6,
          rot: Math.random() * 6,
          vrot: (Math.random() - 0.5) * 0.34,
          col: i % 3 === 0 ? "#FFFFFF" : cols[i % cols.length],
          life: 1,
          decay: 0.02 + Math.random() * 0.015
        });
      }
    }

    function spawnJigConfetti(count) {
      const cols = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899", "#FB923C"];
      for (let i = 0; i < (count || 42); i++) {
        fx.confetti.push({
          x: Math.random() * Math.max(300, fx.w),
          y: -12 - Math.random() * 80,
          vx: (Math.random() - 0.5) * 2.8,
          vy: 2.0 + Math.random() * 3.2,
          w: 7 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rot: Math.random() * 6,
          vrot: (Math.random() - 0.5) * 0.25,
          col: cols[i % cols.length],
          life: 1
        });
      }
    }

    function spawnJigPopup(x, y, text, col) {
      const clampedX = Math.max(86, Math.min((fx.w || 500) - 86, x));
      const clampedY = Math.max(36, Math.min((fx.h || 350) - 36, y));
      fx.popups.push({ x: clampedX, y: clampedY, text, col: col || "#FEF08A", life: 1 });
    }

    function syncFxCanvas() {
      const wrap = container.querySelector(".kw-jig-board-wrap");
      const cv = container.querySelector("#kw-jig-fx");
      if (!wrap || !cv) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = Math.round(rect.width), nh = Math.round(rect.height);
      if (fx.canvas !== cv || fx.w !== nw || fx.h !== nh) {
        fx.canvas = cv; fx.ctx = cv.getContext("2d");
        fx.w = nw; fx.h = nh;
        cv.width = Math.round(nw * dpr); cv.height = Math.round(nh * dpr);
        fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    function fxLoop() {
      if (!alive) return;
      fx.raf = requestAnimationFrame(fxLoop);
      syncFxCanvas();
      const ctx = fx.ctx;
      if (!ctx || fx.w < 10) return;
      const now = performance.now();
      ctx.clearRect(0, 0, fx.w, fx.h);

      if (won && now - fx.lastFw > 780) {
        fx.lastFw = now;
        spawnJigBurst(fx.w * (0.16 + Math.random() * 0.68), fx.h * (0.15 + Math.random() * 0.45), 18);
      }

      // Tia ánh sáng vàng quét qua bức tranh khi vừa ghép xong!
      if (fx.sweep > 0) {
        fx.sweep -= 0.025;
        const px = (1 - fx.sweep) * (fx.w + 180) - 90;
        ctx.save();
        const grad = ctx.createLinearGradient(px - 70, 0, px + 70, fx.h);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.5, "rgba(254,240,138,0.68)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, fx.w, fx.h);
        ctx.restore();
      }

      // Rings
      for (let i = fx.rings.length - 1; i >= 0; i--) {
        const rg = fx.rings[i];
        rg.life -= 0.042;
        rg.r += (rg.maxR - rg.r) * 0.22;
        if (rg.life <= 0) { fx.rings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = rg.life;
        ctx.strokeStyle = rg.col;
        ctx.shadowColor = rg.col;
        ctx.shadowBlur = 14;
        ctx.lineWidth = Math.max(1.5, 6 * rg.life);
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // Starburst particles
      for (let i = fx.particles.length - 1; i >= 0; i--) {
        const p = fx.particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.16; p.vx *= 0.98; p.rot += p.vrot; p.life -= p.decay;
        if (p.life <= 0) { fx.particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.shadowColor = p.col; ctx.shadowBlur = 6;
        const s = p.sz;
        ctx.beginPath();
        ctx.moveTo(0, -s); ctx.lineTo(s * 0.28, -s * 0.28); ctx.lineTo(s, 0); ctx.lineTo(s * 0.28, s * 0.28);
        ctx.lineTo(0, s); ctx.lineTo(-s * 0.28, s * 0.28); ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.28, -s * 0.28);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Confetti
      for (let i = fx.confetti.length - 1; i >= 0; i--) {
        const cf = fx.confetti[i];
        cf.x += cf.vx + Math.sin(cf.y * 0.05) * 0.6;
        cf.y += cf.vy; cf.rot += cf.vrot; cf.life -= 0.007;
        if (cf.life <= 0 || cf.y > fx.h + 24) { fx.confetti.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, cf.life * 1.5);
        ctx.translate(cf.x, cf.y); ctx.rotate(cf.rot);
        ctx.fillStyle = cf.col;
        ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
        ctx.restore();
      }

      // Popups
      for (let i = fx.popups.length - 1; i >= 0; i--) {
        const pp = fx.popups[i];
        pp.y -= 1.1; pp.life -= 0.018;
        if (pp.life <= 0) { fx.popups.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, pp.life * 1.6);
        ctx.font = '900 22px system-ui, -apple-system, "Segoe UI", sans-serif';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.lineWidth = 5; ctx.strokeStyle = "rgba(15,23,42,0.88)";
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.col; ctx.fillText(pp.text, pp.x, pp.y);
        ctx.restore();
      }
    }

    function startPuzzle() {
      clearTimers();
      const d = JIGSAW_DIFFS[diffIdx];
      const total = d.cols * d.rows;
      placed = new Set();
      selectedPiece = -1;
      hintSlot = -1;
      wrongStreak = 0;
      totalMistakes = 0;
      snapStreak = 0;
      bestStreak = 0;
      startAt = performance.now();
      finishSec = 0;
      won = false;
      bubbleText = "";
      edges = buildEdges(d.rows, d.cols);
      pieces = SH.shuffle(Array.from({ length: total }, (_, i) => i));
      fx.particles.length = 0; fx.rings.length = 0; fx.confetti.length = 0; fx.popups.length = 0; fx.sweep = 0;

      const pic = currentPic();
      activeImg = new Image();
      activeImg.onload = () => { if (alive) { masterCanvas = buildMasterCanvas(activeImg, JIGSAW_THEMES[themeIdx]); paintPieceCanvases(); } };
      activeImg.onerror = () => { if (alive) { masterCanvas = buildMasterCanvas(null, JIGSAW_THEMES[themeIdx]); paintPieceCanvases(); } };
      activeImg.src = helpers.assetUrl(pic.img);
      masterCanvas = buildMasterCanvas(null, JIGSAW_THEMES[themeIdx]);
      draw();
    }

    function renderSingleJigsawPiece(cv, idx, withTabPadding) {
      const d = JIGSAW_DIFFS[diffIdx];
      const master = masterCanvas || buildMasterCanvas(activeImg, JIGSAW_THEMES[themeIdx]);
      const r = Math.floor(idx / d.cols);
      const c = idx % d.cols;
      const pw = master.width / d.cols;
      const ph = master.height / d.rows;
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, cv.width, cv.height);

      const top = edges.h[r][c];
      const right = edges.v[r][c + 1];
      const bottom = -edges.h[r + 1][c];
      const left = -edges.v[r][c];

      if (!withTabPadding) {
        // Vẽ phẳng khít vào ô trên bàn ghép (hoặc tranh hoàn chỉnh liền mạch!)
        ctx.drawImage(master, c * pw, r * ph, pw, ph, 0, 0, cv.width, cv.height);
        return;
      }

      // Vẽ hình mảnh ghép răng cưa 3D thật có viền nổi trên khay!
      const padX = cv.width * 0.16;
      const padY = cv.height * 0.16;
      const innerW = cv.width - padX * 2;
      const innerH = cv.height - padY * 2;
      const scaleX = innerW / pw;
      const scaleY = innerH / ph;

      ctx.save();
      traceJigsawPath(ctx, padX, padY, innerW, innerH, top, right, bottom, left);
      ctx.save();
      ctx.clip();
      ctx.drawImage(master, 0, 0, master.width, master.height, padX - c * pw * scaleX, padY - r * ph * scaleY, master.width * scaleX, master.height * scaleY);
      ctx.restore();

      // Viền sáng 3D bevel cho mảnh ghép gỗ
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
      ctx.stroke();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(15, 23, 42, 0.35)";
      ctx.stroke();
      ctx.restore();
    }

    function paintPieceCanvases() {
      const master = masterCanvas || buildMasterCanvas(activeImg, JIGSAW_THEMES[themeIdx]);

      // Vẽ hình mờ nền gợi ý (hoặc bức tranh hoàn chỉnh SÁNG RÕ 100% khi thắng!)
      const ghostCv = container.querySelector("#kw-jig-ghost");
      if (ghostCv) {
        const gctx = ghostCv.getContext("2d");
        gctx.clearRect(0, 0, ghostCv.width, ghostCv.height);
        if (won) {
          gctx.drawImage(master, 0, 0, ghostCv.width, ghostCv.height);
        } else if (showGhost) {
          gctx.save();
          gctx.globalAlpha = 0.32;
          gctx.drawImage(master, 0, 0, ghostCv.width, ghostCv.height);
          gctx.restore();
        }
      }

      // Vẽ các mảnh trong khay (răng cưa 3D thật) và các mảnh đã ghép lên bảng
      container.querySelectorAll("canvas[data-jig-piece]").forEach((cv) => {
        const idx = Number(cv.dataset.jigPiece);
        const isTray = cv.dataset.jigTray === "1";
        renderSingleJigsawPiece(cv, idx, isTray);
      });
    }

    function placeInSlot(slotIdx) {
      if (won || placed.has(slotIdx)) return;
      if (selectedPiece < 0) {
        const firstAvail = pieces.find((p) => !placed.has(p));
        if (firstAvail === undefined) return;
        selectedPiece = firstAvail;
        hintSlot = firstAvail;
        playViVoice(helpers, "jigsaw_hint", false);
        draw();
        return;
      }
      const d = JIGSAW_DIFFS[diffIdx];
      const total = d.cols * d.rows;
      if (selectedPiece === slotIdx) {
        placed.add(slotIdx);
        selectedPiece = -1;
        hintSlot = -1;
        wrongStreak = 0;
        snapStreak += 1;
        if (snapStreak > bestStreak) bestStreak = snapStreak;
        if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, Math.min(6, snapStreak));
        else playSnapSfx(helpers.soundOn());

        // Tọa độ tâm ô trên canvas FX
        const r = Math.floor(slotIdx / d.cols), c = slotIdx % d.cols;
        const cx = ((c + 0.5) / d.cols) * (fx.w || 500);
        const cy = ((r + 0.5) / d.rows) * (fx.h || 350);
        spawnJigBurst(cx, cy, snapStreak >= 3 ? 26 : 18);
        spawnJigPopup(cx, cy, snapStreak >= 3 ? `🔥 CHUỖI x${snapStreak}!` : "✨ CHUẨN QUÁ!", snapStreak >= 3 ? "#FDE047" : "#FFFFFF");

        if (placed.size >= total) {
          won = true;
          finishSec = Math.max(1, Math.round((performance.now() - startAt) / 1000));
          SH.markLevelDone(helpers.activeId, "kids34_jigsaw", `${diffIdx}_${themeIdx}_${picIdx}`);
          fx.sweep = 1;
          spawnJigConfetti(60);
          spawnJigBurst((fx.w || 500) * 0.5, (fx.h || 350) * 0.45, 36);
          if (A && A.sfxFanfare && helpers.soundOn()) A.sfxFanfare(true);
          else playWinFanfare(helpers.soundOn());
          if (helpers.soundOn()) helpers.playUrl(REAL_MANMADE_MP3("Fireworks"), true);

          // Phát tiếng kêu con vật/xe cộ THẬT + tên tiếng Việt sau 0.45s!
          pushTimer(() => playRealPicCry(true), 450);
        }
        draw();
      } else {
        wrongStreak += 1;
        totalMistakes += 1;
        snapStreak = 0;
        if (A && A.sfxJewelBad && helpers.soundOn()) A.sfxJewelBad(true);
        else playOopsSfx(helpers.soundOn());
        const slotEl = container.querySelector(`.kw-jig-slot[data-slot="${slotIdx}"]`);
        if (slotEl) { slotEl.classList.add("is-shake"); setTimeout(() => slotEl.classList.remove("is-shake"), 380); }
        if (wrongStreak >= 2) {
          hintSlot = selectedPiece;
          playViVoice(helpers, "jigsaw_hint", false);
          draw();
        }
      }
    }

    // Kéo thả Pointer Events siêu mượt (chạy ngon trên cả Chuột, Cảm ứng Điện thoại & iPad!)
    function bindPointerDrag() {
      let ghostEl = null;
      let draggingPiece = -1;
      let startX = 0, startY = 0;
      let moved = false;

      function cleanGhost() {
        if (ghostEl) { ghostEl.remove(); ghostEl = null; }
        container.querySelectorAll(".kw-jig-slot.is-dragover").forEach((s) => s.classList.remove("is-dragover"));
        draggingPiece = -1;
      }

      container.querySelectorAll(".kw-jig-piece").forEach((el) => {
        el.onpointerdown = (ev) => {
          if (won) return;
          if (A && A.unlock) A.unlock();
          draggingPiece = Number(el.dataset.piece);
          startX = ev.clientX; startY = ev.clientY;
          moved = false;
          el.setPointerCapture && el.setPointerCapture(ev.pointerId);
        };
        el.onpointermove = (ev) => {
          if (draggingPiece < 0) return;
          if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 10) return;
          if (!moved) {
            moved = true;
            selectedPiece = draggingPiece;
            ghostEl = document.createElement("canvas");
            ghostEl.width = 160; ghostEl.height = 112;
            ghostEl.className = "kw-jig-drag-ghost";
            renderSingleJigsawPiece(ghostEl, draggingPiece, true);
            document.body.appendChild(ghostEl);
          }
          if (ghostEl) {
            ghostEl.style.left = ev.clientX + "px";
            ghostEl.style.top = ev.clientY + "px";
          }
          container.querySelectorAll(".kw-jig-slot").forEach((slot) => {
            const r = slot.getBoundingClientRect();
            const over = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
            slot.classList.toggle("is-dragover", over && !slot.classList.contains("is-done"));
          });
        };
        el.onpointerup = (ev) => {
          if (draggingPiece < 0) return;
          const p = draggingPiece;
          const wasMoved = moved;
          cleanGhost();
          if (wasMoved) {
            selectedPiece = p;
            let hitSlot = -1;
            container.querySelectorAll(".kw-jig-slot:not(.is-done)").forEach((slot) => {
              const r = slot.getBoundingClientRect();
              if (ev.clientX >= r.left - 14 && ev.clientX <= r.right + 14 && ev.clientY >= r.top - 14 && ev.clientY <= r.bottom + 14) {
                hitSlot = Number(slot.dataset.slot);
              }
            });
            if (hitSlot >= 0) placeInSlot(hitSlot);
            else draw();
          }
        };
        el.onpointercancel = () => cleanGhost();
      });
    }

    function draw() {
      const d = JIGSAW_DIFFS[diffIdx];
      const pic = currentPic();
      const pool = getPool();
      const total = d.cols * d.rows;
      const rule = resolvePicSound(pic, JIGSAW_THEMES[themeIdx].key);
      const starsCount = totalMistakes <= 1 ? 3 : (totalMistakes <= 3 ? 2 : 1);

      const diffBtns = JIGSAW_DIFFS.map((df, i) =>
        `<button class="kw-chip${i === diffIdx ? " is-active" : ""}" data-act="diff" data-i="${i}">${df.label}</button>`
      ).join("");
      const themeBtns = JIGSAW_THEMES.map((th, i) =>
        `<button class="kw-chip${i === themeIdx ? " is-active" : ""}" data-act="theme" data-i="${i}">${th.label}</button>`
      ).join("");

      const slotsHtml = won ? "" : Array.from({ length: total }, (_, idx) => {
        const isDone = placed.has(idx);
        const isHint = hintSlot === idx && !isDone;
        return `<button class="kw-jig-slot${isDone ? " is-done" : ""}${isHint ? " is-hint" : ""}" data-act="slot" data-slot="${idx}">
          ${isDone ? `<canvas width="200" height="140" data-jig-piece="${idx}" data-jig-tray="0"></canvas>` : `<span class="kw-jig-num">${isHint ? "⭐" : (idx + 1)}</span>`}
        </button>`;
      }).join("");

      const trayHtml = pieces.filter((p) => !placed.has(p)).map((p) => {
        const isSel = selectedPiece === p;
        return `<button class="kw-jig-piece${isSel ? " is-selected" : ""}" data-act="pick-piece" data-piece="${p}">
          <canvas width="180" height="126" data-jig-piece="${p}" data-jig-tray="1"></canvas>
        </button>`;
      }).join("");

      // Khi hoàn thành: Khay bên phải biến thành Bảng Kết Quả rực rỡ — KHÔNG BAO GIỜ CHE BỨC TRANH!
      const rightPanel = won ? `<div class="kw-jig-result-card">
        <div class="kw-jig-stars">${"★".repeat(starsCount)}${"☆".repeat(3 - starsCount)}</div>
        <h3 class="kw-jig-res-title">🎉 ${helpers.esc(pic.vi)}!</h3>
        <div class="kw-jig-res-stats">
          <span>⏱️ <b>${finishSec}s</b></span>
          <span>🔥 Chuỗi <b>x${Math.max(1, bestStreak)}</b></span>
          <span>🧩 <b>${total}/${total}</b></span>
        </div>
        <div class="kw-jig-cry-box">${helpers.esc(bubbleText || rule.cry)}</div>
        <div class="kw-jig-res-btns">
          <button class="kw-btn-lg is-amber" data-act="play-cry">🔊 Nghe tiếng kêu!</button>
          <button class="kw-btn-lg is-pink" data-act="play-name">🗣️ Đọc tên tranh</button>
          <button class="kw-btn-lg is-green" data-act="next-pic">➡️ Tranh tiếp theo</button>
          <button class="kw-btn-lg is-blue" data-act="replay">🔄 Ghép lại</button>
        </div>
        <p class="kw-jig-tap-tip">👆 Chạm trực tiếp vào bức tranh để nghe tiếng kêu & xem nhân vật nhảy múa!</p>
      </div>` : `<div class="kw-jig-tray">
        <div class="kw-tray-title">👆 Kéo mảnh thả vào ô (hoặc chạm chọn mảnh rồi chạm ô!)</div>
        <div class="kw-jig-tray-grid${total >= 9 ? " is-dense" : ""}">${trayHtml}</div>
      </div>`;

      container.innerHTML = `<div class="kw-shell kw-jigsaw">
        <div class="kw-topbar">
          <div class="kw-bar-group">${diffBtns}</div>
          <div class="kw-bar-group">
            <button class="kw-chip${showGhost ? " is-active" : ""}" data-act="toggle-ghost">🖼️ ${showGhost ? "Hình mờ: BẬT" : "Hình mờ: TẮT"}</button>
            <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý</button>
            <button class="kw-chip" data-act="bgm">🎵 ${bgmOn ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
            <button class="kw-chip" data-act="prev-pic">⬅️</button>
            <button class="kw-chip is-pink" data-act="next-pic">🖼️ ${((picIdx % pool.length) + 1)}/${pool.length} ➡️</button>
          </div>
        </div>
        <div class="kw-subbar">
          <div class="kw-bar-group">${themeBtns}</div>
          <div class="kw-progress-pill">🧩 ${helpers.esc(pic.vi)} · <b>${placed.size}/${total}</b></div>
        </div>
        <div class="kw-jig-layout${won ? " is-won" : ""}">
          <div class="kw-jig-board-wrap${won ? " is-complete-frame" : ""}" ${won ? 'data-act="play-cry"' : ""}>
            <canvas id="kw-jig-ghost" class="kw-jig-ghost" width="600" height="420"></canvas>
            ${won ? `<div id="kw-jig-bubble" class="kw-jig-bubble${bubbleText ? " is-show" : ""}">${helpers.esc(bubbleText || rule.cry)}</div>
              <div class="kw-jig-done-ribbon">👑 ${helpers.esc(pic.vi)} · Chạm vào tranh để nghe tiếng kêu! 🔊</div>` : `<div class="kw-jig-grid" style="grid-template-columns:repeat(${d.cols},1fr);grid-template-rows:repeat(${d.rows},1fr)">${slotsHtml}</div>`}
            <canvas id="kw-jig-fx" class="kw-jig-fx"></canvas>
          </div>
          ${rightPanel}
        </div>
      </div>`;

      paintPieceCanvases();
      fx.canvas = null;
      syncFxCanvas();
      if (!won) bindPointerDrag();
    }

    container.onclick = (ev) => {
      if (A && A.unlock) A.unlock();
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "diff") { diffIdx = Number(btn.dataset.i) || 0; startPuzzle(); }
      else if (act === "theme") { themeIdx = Number(btn.dataset.i) || 0; picIdx = 0; startPuzzle(); }
      else if (act === "toggle-ghost") { showGhost = !showGhost; draw(); }
      else if (act === "bgm") {
        bgmOn = !bgmOn;
        if (bgmOn && A) A.start("ocean_tropical", helpers, () => bgmOn && alive);
        else if (A) A.stop();
        draw();
      }
      else if (act === "prev-pic") { const len = getPool().length; picIdx = (picIdx - 1 + len) % len; startPuzzle(); }
      else if (act === "next-pic") { picIdx = (picIdx + 1) % getPool().length; startPuzzle(); }
      else if (act === "replay") { startPuzzle(); }
      else if (act === "play-cry") { playRealPicCry(false); }
      else if (act === "play-name") {
        const pic = currentPic();
        if (pic && pic.sound && helpers.soundOn()) helpers.playUrl(pic.sound, false);
        else playRealPicCry(true);
      }
      else if (act === "hint") {
        const target = selectedPiece >= 0 && !placed.has(selectedPiece) ? selectedPiece : pieces.find((p) => !placed.has(p));
        if (target !== undefined) {
          selectedPiece = target;
          hintSlot = target;
          playViVoice(helpers, "jigsaw_hint", false);
          draw();
        }
      } else if (act === "pick-piece") {
        selectedPiece = Number(btn.dataset.piece);
        if (A && A.sfxJewelSelect && helpers.soundOn()) A.sfxJewelSelect(true);
        else helpers.playUrl(SFX("tap"), true);
        draw();
      } else if (act === "slot") {
        placeInSlot(Number(btn.dataset.slot));
      }
    };

    SH.setCleanup(() => {
      alive = false;
      clearTimers();
      clearTimeout(bounceTimer);
      if (fx.raf) cancelAnimationFrame(fx.raf);
      if (A) A.stop();
      SH.stopGameBgm();
      container.onclick = null;
    });
    SH.stopGameBgm();
    if (A) A.start("ocean_tropical", helpers, () => bgmOn && alive);
    startPuzzle();
    fxLoop();
  }

  // =====================================================================
  // 2. 🔢 ĐẾM SỐ & TOÁN VUI TRỰC QUAN (ĐẾM 1–5 · CHO ĂN 1–10 · CỘNG HÌNH)
  // =====================================================================
  const MATH_MODES = [
    { key: "count5", label: "🐢 Dễ · Đếm 1–5" },
    { key: "feed10", label: "🌟 Vừa · Cho Ăn 1–10" },
    { key: "add10",  label: "🚀 Khó · Cộng Vui" }
  ];

  function mountMathFun(container, helpers) {
    const rich = SH.getRichBank();
    const itemPool = [...(rich.fruits || SH.BANK.fruits).slice(0, 8), ...(rich.animals || SH.BANK.animals).slice(0, 8)];
    const friends = (rich.animals || SH.BANK.animals).slice(0, 8);
    let modeIdx = 0;
    let score = 0;
    let round = 1;
    let q = null;
    let countedSet = new Set();
    let fedCount = 0;
    let wrongTries = 0;
    let showHint = false;
    let locked = false;
    let alive = true;

    function nextQuestion() {
      locked = false;
      countedSet = new Set();
      fedCount = 0;
      wrongTries = 0;
      showHint = false;
      const mode = MATH_MODES[modeIdx].key;
      const pic = itemPool[Math.floor(Math.random() * itemPool.length)];

      if (mode === "count5") {
        const ans = 1 + Math.floor(Math.random() * 5);
        const opts = new Set([ans]);
        while (opts.size < 4) opts.add(1 + Math.floor(Math.random() * 6));
        q = { mode, ans, pic, options: SH.shuffle([...opts]) };
        playViVoice(helpers, "math_ask_count", true);
      } else if (mode === "feed10") {
        const ans = 2 + Math.floor(Math.random() * 8); // 2..9
        const friend = friends[Math.floor(Math.random() * friends.length)];
        const food = (rich.fruits || SH.BANK.fruits)[Math.floor(Math.random() * 8)];
        q = { mode, ans, friend, food };
        playViVoice(helpers, "math_ask_feed", true);
      } else {
        const a = 1 + Math.floor(Math.random() * 5);
        const b = 1 + Math.floor(Math.random() * Math.min(5, 10 - a));
        const ans = a + b;
        const opts = new Set([ans]);
        while (opts.size < 4) opts.add(Math.max(2, Math.min(10, ans + (Math.floor(Math.random() * 5) - 2))));
        q = { mode, a, b, ans, pic, options: SH.shuffle([...opts]) };
        playViVoice(helpers, "math_ask_add", true);
      }
      draw();
    }

    function celebrateRound() {
      locked = true;
      score++;
      SH.markLevelDone(helpers.activeId, "kids34_math_fun", `${modeIdx}_${score}`);
      playWinFanfare(helpers.soundOn());
      burstStars(container, container.clientWidth / 2, 190, 22);
      helpers.playUrl(VI("praise_great"), false);
      setTimeout(() => { if (alive) { round++; nextQuestion(); } }, 1550);
    }

    function draw() {
      if (!q) return;
      const modeBtns = MATH_MODES.map((m, i) =>
        `<button class="kw-chip${i === modeIdx ? " is-active" : ""}" data-act="mode" data-i="${i}">${m.label}</button>`
      ).join("");

      let stageHtml = "";
      if (q.mode === "count5") {
        const cards = Array.from({ length: q.ans }, (_, i) => {
          const isHit = countedSet.has(i);
          return `<button class="kw-math-obj${isHit ? " is-counted" : ""}" data-act="tap-obj" data-i="${i}">
            <img src="${helpers.assetUrl(q.pic.img)}" alt="">
            ${isHit ? `<span class="kw-math-badge">${[...countedSet].indexOf(i) + 1}</span>` : ""}
          </button>`;
        }).join("");
        const opts = q.options.map((n) =>
          `<button class="kw-num-btn${showHint && n === q.ans ? " is-hint" : ""}" data-act="pick-num" data-n="${n}">${n}</button>`
        ).join("");
        stageHtml = `<div class="kw-math-prompt">🔊 Chạm vào từng <b>${helpers.esc(q.pic.vi)}</b> để đếm thành tiếng, rồi chọn số đúng nhé!</div>
          <div class="kw-math-objects">${cards}</div>
          <div class="kw-num-row">${opts}</div>`;
      } else if (q.mode === "feed10") {
        const tray = Array.from({ length: 10 }, (_, i) => {
          const eaten = i < fedCount;
          return `<button class="kw-feed-item${eaten ? " is-eaten" : ""}" data-act="feed-one" data-i="${i}" ${eaten ? "disabled" : ""}>
            <img src="${helpers.assetUrl(q.food.img)}" alt="">
          </button>`;
        }).join("");
        stageHtml = `<div class="kw-math-prompt">🍽️ Bạn <b>${helpers.esc(q.friend.vi)}</b> muốn ăn đúng <span class="kw-big-target">${q.ans}</span> quả <b>${helpers.esc(q.food.vi)}</b>! (Đã ăn: <b>${fedCount}/${q.ans}</b>)</div>
          <div class="kw-feed-stage">
            <div class="kw-feed-friend${fedCount === q.ans ? " is-happy" : ""}">
              <img src="${helpers.assetUrl(q.friend.img)}" alt="">
              <div class="kw-feed-bubble">${fedCount === q.ans ? "😋 Ngon quá!" : `Cho mình ${q.ans} quả nha!`}</div>
            </div>
            <div class="kw-feed-basket">${tray}</div>
          </div>`;
      } else {
        const left = Array.from({ length: q.a }, (_, i) => `<button class="kw-math-obj is-sm${countedSet.has(i) ? " is-counted" : ""}" data-act="tap-obj" data-i="${i}"><img src="${helpers.assetUrl(q.pic.img)}" alt="">${countedSet.has(i) ? `<span class="kw-math-badge">${[...countedSet].indexOf(i) + 1}</span>` : ""}</button>`).join("");
        const right = Array.from({ length: q.b }, (_, i) => {
          const id = 100 + i;
          return `<button class="kw-math-obj is-sm${countedSet.has(id) ? " is-counted" : ""}" data-act="tap-obj" data-i="${id}"><img src="${helpers.assetUrl(q.pic.img)}" alt="">${countedSet.has(id) ? `<span class="kw-math-badge">${[...countedSet].indexOf(id) + 1}</span>` : ""}</button>`;
        }).join("");
        const opts = q.options.map((n) =>
          `<button class="kw-num-btn${showHint && n === q.ans ? " is-hint" : ""}" data-act="pick-num" data-n="${n}">${n}</button>`
        ).join("");
        stageHtml = `<div class="kw-math-prompt">➕ Gộp hai nhóm lại: <b>${q.a} + ${q.b} = ?</b> (Bé chạm từng hình để đếm nhé!)</div>
          <div class="kw-add-row">
            <div class="kw-add-box"><div class="kw-add-items">${left}</div><span class="kw-add-num">${q.a}</span></div>
            <div class="kw-add-sign">+</div>
            <div class="kw-add-box"><div class="kw-add-items">${right}</div><span class="kw-add-num">${q.b}</span></div>
            <div class="kw-add-sign">=</div>
            <div class="kw-add-q">?</div>
          </div>
          <div class="kw-num-row">${opts}</div>`;
      }

      container.innerHTML = `<div class="kw-shell kw-math">
        <div class="kw-topbar">
          <div class="kw-bar-group">${modeBtns}</div>
          <div class="kw-bar-group">
            <span class="kw-progress-pill">⭐ Đúng: <b>${score}</b></span>
            <button class="kw-chip is-accent" data-act="hint">💡 Gợi ý</button>
            <button class="kw-chip" data-act="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
          </div>
        </div>
        <div class="kw-stage-card">${stageHtml}</div>
      </div>`;
    }

    container.onclick = (ev) => {
      if (locked) return;
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "mode") { modeIdx = Number(btn.dataset.i) || 0; nextQuestion(); }
      else if (act === "bgm") { SH.toggleGameBgm(helpers); draw(); }
      else if (act === "hint") { showHint = true; playViVoice(helpers, "num_" + q.ans, false); draw(); }
      else if (act === "tap-obj") {
        const id = Number(btn.dataset.i);
        if (!countedSet.has(id)) {
          countedSet.add(id);
          const n = Math.min(10, countedSet.size);
          helpers.playUrl(VI("num_" + n), false);
          draw();
        }
      } else if (act === "feed-one") {
        if (fedCount >= q.ans) return;
        fedCount++;
        helpers.playUrl(VI("num_" + Math.min(10, fedCount)), false);
        playSnapSfx(helpers.soundOn());
        draw();
        if (fedCount === q.ans) celebrateRound();
      } else if (act === "pick-num") {
        const pick = Number(btn.dataset.n);
        if (pick === q.ans) {
          btn.classList.add("is-correct");
          helpers.playUrl(VI("num_" + pick), true);
          celebrateRound();
        } else {
          wrongTries++;
          playOopsSfx(helpers.soundOn());
          btn.classList.add("is-wrong");
          setTimeout(() => btn.classList.remove("is-wrong"), 420);
          if (wrongTries >= 2) {
            showHint = true;
            playViVoice(helpers, "math_try_again", false);
            draw();
          }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    nextQuestion();
  }

  // =====================================================================
  // 3. 🔤 BẢNG CHỮ CÁI TIẾNG VIỆT (29 CHỮ) & TẬP TÔ NÉT + SỐ 0–9 + ĐỐ CHỮ
  // =====================================================================
  const VN_LETTERS = [
    { ch: "A", word: "Quả táo", img: "/content/flashcards/tu-lieu/images/topics/Fruits/apple.svg" },
    { ch: "Ă", word: "Mặt trăng", img: "/content/flashcards/tu-lieu/images/topics/Universe/moon.svg" },
    { ch: "Â", word: "Con gấu", img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg" },
    { ch: "B", word: "Bò sữa", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cow.svg" },
    { ch: "C", word: "Con cá", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/goldfish.svg" },
    { ch: "D", word: "Dưa hấu", img: "/content/flashcards/tu-lieu/images/topics/Fruits/watermelon.svg" },
    { ch: "Đ", word: "Đèn giao thông", img: "/content/mythuat/tu-lieu/images/coloring/traffic lights.svg" },
    { ch: "E", word: "Em bé", img: "/content/flashcards/tu-lieu/images/topics/Toys/doll.svg" },
    { ch: "Ê", word: "Con ếch", img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/frog.svg" },
    { ch: "G", word: "Gà trống", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/rooster.svg" },
    { ch: "H", word: "Bông hoa", img: "" },
    { ch: "I", word: "Con vịt", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg" },
    { ch: "K", word: "Quả kem", img: "/content/flashcards/tu-lieu/images/topics/Foods/ice cream.svg" },
    { ch: "L", word: "Con lợn", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg" },
    { ch: "M", word: "Con mèo", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cat.svg" },
    { ch: "N", word: "Chùm nho", img: "/content/flashcards/tu-lieu/images/topics/Fruits/grapes.svg" },
    { ch: "O", word: "Con ong", img: "/content/flashcards/tu-lieu/images/topics/Insects/bee.svg" },
    { ch: "Ô", word: "Ô tô", img: "/content/flashcards/tu-lieu/images/topics/Vehicles/car.svg" },
    { ch: "Ơ", word: "Quả bơ", img: "/content/flashcards/tu-lieu/images/topics/Fruits/avocado.svg" },
    { ch: "P", word: "Đàn piano", img: "/content/flashcards/tu-lieu/images/topics/Musical Instruments/piano.svg" },
    { ch: "Q", word: "Quả cam", img: "/content/flashcards/tu-lieu/images/topics/Fruits/orange.svg" },
    { ch: "R", word: "Rùa biển", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg" },
    { ch: "S", word: "Sư tử", img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/lion.svg" },
    { ch: "T", word: "Tàu hỏa", img: "/content/flashcards/tu-lieu/images/topics/Toys/toy train.svg" },
    { ch: "U", word: "Quả bóng", img: "/content/flashcards/tu-lieu/images/topics/Toys/ball.svg" },
    { ch: "Ư", word: "Sư tử con", img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/lion.svg" },
    { ch: "V", word: "Con voi", img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg" },
    { ch: "X", word: "Xe buýt", img: "/content/flashcards/tu-lieu/images/topics/Vehicles/bus.svg" },
    { ch: "Y", word: "Máy bay", img: "/content/flashcards/tu-lieu/images/topics/Vehicles/airplane.svg" }
  ];

  function mountAbcTrace(container, helpers) {
    let tab = "letters"; // "letters" | "numbers" | "quiz"
    let curIdx = 0;
    let traceHue = 0;
    let tracePts = [];
    let hitFlags = null;
    let hitCnt = 0;
    let traceDone = false;
    let quizTarget = 0;
    let quizOpts = [];
    let quizWrong = 0;
    let quizHint = false;
    let alive = true;

    function speakCurrent() {
      if (tab === "letters") playViVoice(helpers, "abc_" + curIdx, false);
      else if (tab === "numbers") playViVoice(helpers, "num_" + curIdx, false);
      else if (tab === "quiz") playViVoice(helpers, "abc_" + quizTarget, false);
    }

    function setupQuiz() {
      quizWrong = 0;
      quizHint = false;
      quizTarget = Math.floor(Math.random() * VN_LETTERS.length);
      const set = new Set([quizTarget]);
      while (set.size < 4) set.add(Math.floor(Math.random() * VN_LETTERS.length));
      quizOpts = SH.shuffle([...set]);
      draw();
      setTimeout(() => { if (alive && tab === "quiz") playViVoice(helpers, "abc_" + quizTarget, true); }, 250);
    }

    function initTraceCanvas() {
      const cv = container.querySelector("#kw-trace-cv");
      if (!cv) return;
      const W = cv.width, H = cv.height;
      const ctx = cv.getContext("2d", { willReadFrequently: true });
      const ch = tab === "letters" ? VN_LETTERS[curIdx].ch : String(curIdx);

      // Tạo mặt nạ chữ/số to sắc nét để kiểm tra độ phủ khi bé tô theo nét!
      const maskCv = document.createElement("canvas");
      maskCv.width = W; maskCv.height = H;
      const mCtx = maskCv.getContext("2d", { willReadFrequently: true });
      mCtx.fillStyle = "#000000";
      mCtx.font = "900 280px system-ui, 'Segoe UI', sans-serif";
      mCtx.textAlign = "center";
      mCtx.textBaseline = "middle";
      mCtx.fillText(ch, W / 2, H / 2 + 16);
      const md = mCtx.getImageData(0, 0, W, H).data;

      tracePts = [];
      for (let y = 20; y < H - 20; y += 16) {
        for (let x = 20; x < W - 20; x += 16) {
          if (md[(y * W + x) * 4 + 3] > 120) tracePts.push([x, y]);
        }
      }
      hitFlags = new Uint8Array(tracePts.length);
      hitCnt = 0;
      traceDone = false;

      // Vẽ khung chữ nét chấm hướng dẫn thật đẹp & dễ nhìn
      function renderBase() {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = "#FFFDF7";
        ctx.fillRect(0, 0, W, H);
        // Dòng kẻ ô ly dịu mắt
        ctx.strokeStyle = "#E0F2FE";
        ctx.lineWidth = 2;
        [90, 180, 270, 360].forEach((yy) => {
          ctx.beginPath(); ctx.moveTo(24, yy); ctx.lineTo(W - 24, yy); ctx.stroke();
        });
        ctx.save();
        ctx.font = "900 280px system-ui, 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#F1F5F9";
        ctx.fillText(ch, W / 2, H / 2 + 16);
        ctx.setLineDash([12, 10]);
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#94A3B8";
        ctx.strokeText(ch, W / 2, H / 2 + 16);
        ctx.restore();
      }
      renderBase();

      let down = false, lx = 0, ly = 0;
      const paintAt = (x, y) => {
        traceHue = (traceHue + 5) % 360;
        ctx.save();
        ctx.strokeStyle = `hsl(${traceHue}, 92%, 54%)`;
        ctx.fillStyle = `hsl(${traceHue}, 92%, 54%)`;
        ctx.lineWidth = 34;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(x, y);
        ctx.stroke();
        // Kim tuyến nhỏ trên nét chữ
        ctx.fillStyle = "#FEF08A";
        ctx.beginPath(); ctx.arc(x + (Math.random() - 0.5) * 18, y + (Math.random() - 0.5) * 18, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        lx = x; ly = y;

        const rr = 34 * 34;
        for (let i = 0; i < tracePts.length; i++) {
          if (hitFlags[i]) continue;
          const dx = tracePts[i][0] - x, dy = tracePts[i][1] - y;
          if (dx * dx + dy * dy <= rr) { hitFlags[i] = 1; hitCnt++; }
        }
        const pct = Math.min(100, Math.round((hitCnt / Math.max(1, tracePts.length * 0.56)) * 100));
        const bar = container.querySelector("#kw-trace-pct");
        if (bar) bar.style.width = pct + "%";
        if (!traceDone && pct >= 100) {
          traceDone = true;
          SH.markLevelDone(helpers.activeId, "kids34_abc_trace", `${tab}_${curIdx}`);
          playWinFanfare(helpers.soundOn());
          burstStars(container, container.clientWidth / 2, 220, 22);
          playViVoice(helpers, "abc_trace_done", false);
        }
      };

      const getPt = (ev) => {
        const rect = cv.getBoundingClientRect();
        return [((ev.clientX - rect.left) / rect.width) * W, ((ev.clientY - rect.top) / rect.height) * H];
      };
      cv.onpointerdown = (ev) => {
        try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
        down = true;
        [lx, ly] = getPt(ev);
        paintAt(lx + 0.2, ly + 0.2);
      };
      cv.onpointermove = (ev) => {
        if (!down) return;
        const [nx, ny] = getPt(ev);
        paintAt(nx, ny);
      };
      cv.onpointerup = cv.onpointercancel = () => { down = false; };
    }

    function draw() {
      const topTabs = `<button class="kw-chip${tab === "letters" ? " is-active" : ""}" data-act="tab" data-t="letters">🔤 29 Chữ Cái Việt</button>
        <button class="kw-chip${tab === "numbers" ? " is-active" : ""}" data-act="tab" data-t="numbers">🔢 Số 0–9</button>
        <button class="kw-chip${tab === "quiz" ? " is-active" : ""}" data-act="tab" data-t="quiz">🎧 Đố Chữ Vui</button>`;

      let bodyHtml = "";
      if (tab === "quiz") {
        const target = VN_LETTERS[quizTarget];
        const cards = quizOpts.map((idx) => {
          const it = VN_LETTERS[idx];
          return `<button class="kw-quiz-letter${quizHint && idx === quizTarget ? " is-hint" : ""}" data-act="quiz-pick" data-i="${idx}">
            <span class="kw-ql-big">${it.ch}</span>
            <span class="kw-ql-sub">${helpers.esc(it.word)}</span>
          </button>`;
        }).join("");
        bodyHtml = `<div class="kw-stage-card">
          <div class="kw-math-prompt">
            <button class="kw-btn-lg is-blue" data-act="speak">🔊 Nghe lại chữ cần tìm</button>
            <span>Bé hãy chạm đúng chữ vừa nghe nhé!</span>
          </div>
          <div class="kw-quiz-grid">${cards}</div>
        </div>`;
      } else {
        const list = tab === "letters" ? VN_LETTERS : Array.from({ length: 10 }, (_, n) => ({ ch: String(n), word: `Số ${n}`, img: "" }));
        const cur = list[curIdx];
        const picUrl = cur.img ? helpers.assetUrl(cur.img) : (SH.FLOWERS_BANK && SH.FLOWERS_BANK[0] ? SH.FLOWERS_BANK[0].img : "");
        const strip = list.map((it, i) =>
          `<button class="kw-abc-pill${i === curIdx ? " is-active" : ""}" data-act="pick-char" data-i="${i}">${it.ch}</button>`
        ).join("");
        const dots = tab === "numbers" ? `<div class="kw-num-dots">${curIdx === 0 ? "⭕ Không có ngôi sao nào" : "⭐".repeat(curIdx)}</div>` : "";

        bodyHtml = `<div class="kw-abc-layout">
          <div class="kw-abc-canvas-box">
            <div class="kw-trace-bar"><div class="kw-trace-fill" id="kw-trace-pct" style="width:0%"></div></div>
            <canvas id="kw-trace-cv" width="520" height="400"></canvas>
            <div class="kw-abc-controls">
              <button class="kw-chip is-accent" data-act="speak">🔊 Đọc chữ</button>
              <button class="kw-chip" data-act="clear-trace">🔄 Tô lại</button>
              <button class="kw-chip is-pink" data-act="next-char">➡️ Tiếp theo</button>
            </div>
          </div>
          <div class="kw-abc-side">
            <button class="kw-abc-card" data-act="speak">
              <div class="kw-abc-huge">${cur.ch}</div>
              ${tab === "letters" && picUrl ? `<img class="kw-abc-img" src="${picUrl}" alt="">` : dots}
              <div class="kw-abc-word">🔊 ${helpers.esc(cur.word)}</div>
            </button>
          </div>
        </div>
        <div class="kw-abc-strip">${strip}</div>`;
      }

      container.innerHTML = `<div class="kw-shell kw-abc">
        <div class="kw-topbar">
          <div class="kw-bar-group">${topTabs}</div>
          <div class="kw-bar-group">
            <button class="kw-chip" data-act="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
          </div>
        </div>
        ${bodyHtml}
      </div>`;

      if (tab !== "quiz") initTraceCanvas();
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "tab") {
        tab = btn.dataset.t;
        curIdx = 0;
        if (tab === "quiz") setupQuiz();
        else { draw(); speakCurrent(); }
      } else if (act === "pick-char") {
        curIdx = Number(btn.dataset.i) || 0;
        draw();
        speakCurrent();
      } else if (act === "next-char") {
        const max = tab === "letters" ? VN_LETTERS.length : 10;
        curIdx = (curIdx + 1) % max;
        draw();
        speakCurrent();
      } else if (act === "clear-trace") {
        initTraceCanvas();
      } else if (act === "speak") {
        speakCurrent();
      } else if (act === "bgm") {
        SH.toggleGameBgm(helpers);
        draw();
      } else if (act === "quiz-pick") {
        const pick = Number(btn.dataset.i);
        if (pick === quizTarget) {
          playWinFanfare(helpers.soundOn());
          burstStars(container, container.clientWidth / 2, 220, 20);
          SH.markLevelDone(helpers.activeId, "kids34_abc_trace", "quiz_" + quizTarget);
          helpers.playUrl(VI("praise_great"), false);
          setTimeout(() => { if (alive && tab === "quiz") setupQuiz(); }, 1350);
        } else {
          quizWrong++;
          playOopsSfx(helpers.soundOn());
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 380);
          if (quizWrong >= 2) { quizHint = true; speakCurrent(); draw(); }
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    draw();
    setTimeout(() => { if (alive) speakCurrent(); }, 350);
  }

  // =====================================================================
  // 4. 🩺 ĐẠI TU PHÒNG KHÁM BÁC SĨ NHÍ 3D V19.0 (10 BẠN THÚ · 3 PHÒNG KHÁM · 6 BƯỚC THAO TÁC THẬT · MÁY ĐIỆN TIM ECG · QUÉT TIA X-QUANG!)
  // =====================================================================
  const DOC_ROOMS = [
    { id: "clinic",    label: "🏥 Phòng Khám Nhi",   cls: "is-room-clinic" },
    { id: "spring",    label: "🌸 Trạm Mùa Xuân",    cls: "is-room-spring" },
    { id: "ambulance", label: "🚑 Xe Cấp Cứu 3D",    cls: "is-room-ambulance" }
  ];

  const PATIENTS = [
    { id: "bear",     vi: "Gấu Bông",  ico: "🐻", fever: 38.8, problem: "bị sốt cao & cảm cúm",      thanks: "Gừ ư! Cảm ơn Bác Sĩ Nhí, Gấu hết sốt rồi!",      mp3: REAL_ANIMAL_MP3("bear"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg" },
    { id: "cat",      vi: "Mèo Mướp",  ico: "🐱", fever: 38.4, problem: "leo cây bị trầy xước nhẹ",   thanks: "Meo meo! Cảm ơn bác sĩ dán băng ngôi sao nhé!",  mp3: REAL_ANIMAL_MP3("cat"),      img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cat.svg" },
    { id: "dog",      vi: "Cún Vàng",  ico: "🐶", fever: 38.5, problem: "đau bụng & cần soi X-Quang", thanks: "Gâu gâu! Bụng Cún hết đau, chạy nhảy được rồi!", mp3: REAL_ANIMAL_MP3("dog"),      img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/dog.svg" },
    { id: "rabbit",   vi: "Thỏ Trắng", ico: "🐰", fever: 38.2, problem: "ăn kẹo bị vi khuẩn tấn công",thanks: "Chíp chíp! Thỏ Trắng khỏe re, cảm ơn bác sĩ!",   mp3: REAL_ANIMAL_MP3("bird"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg" },
    { id: "elephant", vi: "Voi Con",   ico: "🐘", fever: 39.0, problem: "nghẹt vòi & nóng trán",      thanks: "Ò eeee! Voi Con mát trán, vui quá đi thôi!",     mp3: REAL_ANIMAL_MP3("elephant"), img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg" },
    { id: "monkey",   vi: "Khỉ Con",   ico: "🐵", fever: 38.3, problem: "nhảy cành bị đau đầu gối",   thanks: "Khẹc khẹc! Khỉ Con khỏe 100%, cảm ơn bác sĩ!",   mp3: REAL_ANIMAL_MP3("monkey"),   img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/monkey.svg" },
    { id: "lion",     vi: "Sư Tử Nhỏ", ico: "🦁", fever: 38.9, problem: "đau họng mất tiếng gầm",     thanks: "Gầm gừ! Sư Tử lấy lại giọng gầm oai phong rồi!", mp3: REAL_ANIMAL_MP3("lion"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/lion.svg" },
    { id: "panda",    vi: "Gấu Trúc",  ico: "🐼", fever: 38.1, problem: "ăn nhiều tre hơi mệt",       thanks: "Gừ ư! Gấu Trúc khỏe mạnh, muốn ăn bánh quá!",    mp3: REAL_ANIMAL_MP3("bear"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/panda.svg" },
    { id: "duck",     vi: "Vịt Vàng",  ico: "🦆", fever: 38.6, problem: "dầm mưa bị cảm lạnh",        thanks: "Quạc quạc! Vịt Vàng ấm áp & hết cảm rồi!",       mp3: REAL_ANIMAL_MP3("duck"),     img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg" },
    { id: "pig",      vi: "Heo Hồng",  ico: "🐷", fever: 38.7, problem: "sốt nhẹ & có vi khuẩn",      thanks: "Ủn ỉn! Heo Hồng hồng hào khỏe khoắn rồi nè!",    mp3: REAL_ANIMAL_MP3("pig"),      img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg" }
  ];

  const DOC_STEPS = [
    { key: "temp",    icon: "🌡️", vi: "Đo nhiệt độ",   clip: "doc_temp",    hint: "Chạm lên trán bạn thú để đặt Nhiệt Kế đo sốt nhé!" },
    { key: "ice",     icon: "❄️", vi: "Chườm hạ sốt",  clip: "doc_temp",    hint: "Chạm 3 lần lên trán để chườm Túi Đá Mát hạ sốt!" },
    { key: "heart",   icon: "💓", vi: "Nghe nhịp tim", clip: "doc_heart",   hint: "Chạm 3 nhịp lên ngực bạn để đo máy điện tim ECG!" },
    { key: "xray",    icon: "🔬", vi: "Soi X-Quang",   clip: "doc_germs",   hint: "Máy X-Quang đã phát hiện vi khuẩn! Chạm diệt sạch 5 con nhé!" },
    { key: "bandaid", icon: "⭐", vi: "Dán băng sao",  clip: "doc_bandaid", hint: "Chạm vào 3 vết đau để xịt sát khuẩn & dán băng ngôi sao!" },
    { key: "syrup",   icon: "🍓", vi: "Uống Vitamin",  clip: "doc_syrup",   hint: "Cho bạn uống 3 thìa si-rô Vitamin dâu ngọt lành nhé!" }
  ];

  function mountDoctor(container, helpers) {
    const A = window.KIDPLUS_ARCADE_AUDIO || null;
    let patIdx = 0;
    let roomIdx = 0;
    let stepIdx = 0;
    let cured = false;
    let curedSet = new Set();
    let bgmOn = true;

    let tempMeasured = false;
    let curTemp = 38.6;
    let iceCount = 0;       // 0..3
    let heartCount = 0;     // 0..3
    let bpmVal = 112;
    let germs = [];
    let ouchies = [];
    let syrupCount = 0;     // 0..3
    let toolAnim = "";      // "temp" | "ice" | "heart" | "syrup" | ""
    let activeBubble = "";
    let alive = true;
    let timers = [];

    // 60fps Clinic Canvas FX + Live Wall ECG Oscilloscope
    const fx = {
      particles: [],
      rings: [],
      lasers: [],
      popups: [],
      confetti: [],
      ecg: [],
      ecgPhase: 0,
      ecgSpike: 0,
      xrayY: 0,
      raf: 0,
      canvas: null,
      ctx: null,
      ecgCv: null,
      ecgCtx: null,
      w: 0,
      h: 0,
      lastFw: 0
    };

    const pushTimer = (fn, ms) => { const id = setTimeout(() => { if (alive) fn(); }, ms); timers.push(id); return id; };
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function healthPct() {
      if (cured) return 100;
      let pts = 18;
      if (stepIdx > 0 || tempMeasured) pts += 12;
      if (stepIdx > 1) pts += 15; else if (stepIdx === 1) pts += iceCount * 5;
      if (stepIdx > 2) pts += 15; else if (stepIdx === 2) pts += heartCount * 5;
      if (stepIdx > 3) pts += 16; else if (stepIdx === 3) pts += germs.filter((g) => !g.alive).length * 3;
      if (stepIdx > 4) pts += 12; else if (stepIdx === 4) pts += ouchies.filter((o) => o.healed).length * 4;
      if (stepIdx === 5) pts += syrupCount * 4;
      return Math.min(99, pts);
    }

    function spawnDocParticles(x, y, col, kind, count) {
      const n = count || 16;
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
        const spd = 1.6 + Math.random() * 4.4;
        fx.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (kind === "heart" ? 2.6 : 1.5),
          sz: 6 + Math.random() * 6,
          col: i % 3 === 0 ? "#FFFFFF" : col,
          kind: kind || "star",
          life: 1,
          decay: 0.018 + Math.random() * 0.014
        });
      }
    }

    function spawnDocRing(x, y, col, maxR) {
      fx.rings.push({ x, y, r: 8, maxR: maxR || 82, col: col || "#38BDF8", life: 1 });
    }

    function spawnDocPopup(x, y, text, col) {
      const cx = Math.max(84, Math.min((fx.w || 500) - 84, x));
      const cy = Math.max(38, Math.min((fx.h || 350) - 38, y));
      fx.popups.push({ x: cx, y: cy, text, col: col || "#FEF08A", life: 1 });
    }

    function spawnDocConfetti(count) {
      const cols = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      for (let i = 0; i < (count || 48); i++) {
        fx.confetti.push({
          x: Math.random() * Math.max(260, fx.w),
          y: -10 - Math.random() * 70,
          vx: (Math.random() - 0.5) * 2.8,
          vy: 2.0 + Math.random() * 3.0,
          w: 7 + Math.random() * 5,
          h: 4 + Math.random() * 4,
          rot: Math.random() * 6,
          vrot: (Math.random() - 0.5) * 0.24,
          col: cols[i % cols.length],
          life: 1
        });
      }
    }

    function playPatientCry() {
      const p = PATIENTS[patIdx];
      if (!helpers.soundOn || !helpers.soundOn()) return;
      if (p.mp3) helpers.playUrl(p.mp3, true);
      else playAnimalSynth(true, p.id);
      activeBubble = `${p.ico} ${p.thanks}`;
      const patEl = container.querySelector(".kw-doc-patient");
      if (patEl) {
        patEl.classList.remove("is-happy-hop");
        void patEl.offsetWidth;
        patEl.classList.add("is-happy-hop");
      }
      const bub = container.querySelector("#kw-doc-bubble");
      if (bub) bub.textContent = activeBubble;
      if (fx.w > 20) spawnDocParticles(fx.w * 0.5, fx.h * 0.48, "#EC4899", "heart", 14);
    }

    function triggerToolAnim(name, ms) {
      toolAnim = name;
      updateClinicBody();
      pushTimer(() => { if (toolAnim === name) { toolAnim = ""; updateClinicBody(); } }, ms || 620);
    }

    function syncCanvases() {
      const room = container.querySelector(".kw-doc-room");
      const cv = container.querySelector("#kw-doc-fx");
      if (room && cv) {
        const rect = room.getBoundingClientRect();
        if (rect.width > 10 && rect.height > 10) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const nw = Math.round(rect.width), nh = Math.round(rect.height);
          if (fx.canvas !== cv || fx.w !== nw || fx.h !== nh) {
            fx.canvas = cv; fx.ctx = cv.getContext("2d");
            fx.w = nw; fx.h = nh;
            cv.width = Math.round(nw * dpr); cv.height = Math.round(nh * dpr);
            fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          }
        }
      }
      const ecg = container.querySelector("#kw-doc-ecg");
      if (ecg && fx.ecgCv !== ecg) {
        fx.ecgCv = ecg;
        fx.ecgCtx = ecg.getContext("2d");
      }
    }

    function fxLoop() {
      if (!alive) return;
      fx.raf = requestAnimationFrame(fxLoop);
      syncCanvases();
      const now = performance.now();

      // 1. Live Wall ECG Oscilloscope Monitor (60fps green glowing heartbeat wave!)
      if (fx.ecgCtx && fx.ecgCv) {
        const ec = fx.ecgCtx, ew = fx.ecgCv.width, eh = fx.ecgCv.height;
        fx.ecgPhase = (fx.ecgPhase + (stepIdx === 2 ? 0.16 : 0.085)) % (Math.PI * 2);
        let amp = 0;
        const p = fx.ecgPhase;
        if (p > 2.4 && p < 2.65) amp = -0.35;
        else if (p >= 2.65 && p < 2.95) amp = 0.95 + fx.ecgSpike * 0.45;
        else if (p >= 2.95 && p < 3.25) amp = -0.55;
        else if (p >= 3.55 && p < 4.1) amp = 0.25 * Math.sin((p - 3.55) * 5.6);
        fx.ecgSpike *= 0.92;
        fx.ecg.push(eh * 0.56 - amp * (eh * 0.42));
        if (fx.ecg.length > 72) fx.ecg.shift();

        ec.fillStyle = "#06201a";
        ec.fillRect(0, 0, ew, eh);
        // Grid lines
        ec.strokeStyle = "rgba(52, 211, 153, 0.14)";
        ec.lineWidth = 1;
        for (let gx = 0; gx < ew; gx += 16) { ec.beginPath(); ec.moveTo(gx, 0); ec.lineTo(gx, eh); ec.stroke(); }
        for (let gy = 0; gy < eh; gy += 12) { ec.beginPath(); ec.moveTo(0, gy); ec.lineTo(ew, gy); ec.stroke(); }
        // Glowing waveform
        ec.save();
        ec.strokeStyle = cured ? "#4ADE80" : (stepIdx === 2 ? "#F43F5E" : "#34D399");
        ec.shadowColor = ec.strokeStyle;
        ec.shadowBlur = 8;
        ec.lineWidth = 2.2;
        ec.beginPath();
        for (let i = 0; i < fx.ecg.length; i++) {
          const x = (i / 71) * ew;
          if (i === 0) ec.moveTo(x, fx.ecg[i]);
          else ec.lineTo(x, fx.ecg[i]);
        }
        ec.stroke();
        ec.restore();
      }

      // 2. Main Clinic FX Overlay Canvas
      const ctx = fx.ctx;
      if (!ctx || fx.w < 10) return;
      ctx.clearRect(0, 0, fx.w, fx.h);

      if (cured && now - fx.lastFw > 820) {
        fx.lastFw = now;
        spawnDocParticles(fx.w * (0.2 + Math.random() * 0.6), fx.h * (0.18 + Math.random() * 0.4), ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#EC4899"][Math.floor(Math.random() * 5)], "star", 16);
      }

      // X-Ray horizontal laser scan sweep when on Step 4 (xray)
      if (!cured && DOC_STEPS[stepIdx] && DOC_STEPS[stepIdx].key === "xray") {
        fx.xrayY = (fx.xrayY + 2.2) % Math.max(120, fx.h);
        const grad = ctx.createLinearGradient(0, fx.xrayY - 26, 0, fx.xrayY + 26);
        grad.addColorStop(0, "rgba(56, 189, 248, 0)");
        grad.addColorStop(0.5, "rgba(56, 189, 248, 0.34)");
        grad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, fx.xrayY - 26, fx.w, 52);
        ctx.strokeStyle = "rgba(186, 230, 253, 0.8)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(20, fx.xrayY); ctx.lineTo(fx.w - 20, fx.xrayY); ctx.stroke();
      }

      // Laser zap beams
      for (let i = fx.lasers.length - 1; i >= 0; i--) {
        const l = fx.lasers[i];
        l.life -= 0.08;
        if (l.life <= 0) { fx.lasers.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = l.life;
        ctx.strokeStyle = "#38BDF8";
        ctx.shadowColor = "#38BDF8"; ctx.shadowBlur = 16;
        ctx.lineWidth = 9 * l.life;
        ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 3 * l.life;
        ctx.stroke();
        ctx.restore();
      }

      // Rings
      for (let i = fx.rings.length - 1; i >= 0; i--) {
        const rg = fx.rings[i];
        rg.life -= 0.042;
        rg.r += (rg.maxR - rg.r) * 0.22;
        if (rg.life <= 0) { fx.rings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = rg.life;
        ctx.strokeStyle = rg.col;
        ctx.shadowColor = rg.col; ctx.shadowBlur = 12;
        ctx.lineWidth = Math.max(1.5, 5.5 * rg.life);
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // Particles (stars, snowflakes, hearts!)
      for (let i = fx.particles.length - 1; i >= 0; i--) {
        const p = fx.particles[i];
        p.x += p.vx; p.y += p.vy;
        p.vy += (p.kind === "heart" || p.kind === "snow") ? 0.03 : 0.14;
        p.vx *= 0.98; p.life -= p.decay;
        if (p.life <= 0) { fx.particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.col;
        ctx.shadowColor = p.col; ctx.shadowBlur = 6;
        if (p.kind === "heart") {
          ctx.font = `${Math.round(p.sz * 2.1)}px sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("💖", 0, 0);
        } else if (p.kind === "snow") {
          ctx.font = `${Math.round(p.sz * 2)}px sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("❄️", 0, 0);
        } else {
          const s = p.sz;
          ctx.beginPath();
          ctx.moveTo(0, -s); ctx.lineTo(s * 0.28, -s * 0.28); ctx.lineTo(s, 0); ctx.lineTo(s * 0.28, s * 0.28);
          ctx.lineTo(0, s); ctx.lineTo(-s * 0.28, s * 0.28); ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.28, -s * 0.28);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      // Confetti
      for (let i = fx.confetti.length - 1; i >= 0; i--) {
        const cf = fx.confetti[i];
        cf.x += cf.vx + Math.sin(cf.y * 0.05) * 0.6;
        cf.y += cf.vy; cf.rot += cf.vrot; cf.life -= 0.007;
        if (cf.life <= 0 || cf.y > fx.h + 24) { fx.confetti.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.min(1, cf.life * 1.5);
        ctx.translate(cf.x, cf.y); ctx.rotate(cf.rot);
        ctx.fillStyle = cf.col;
        ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
        ctx.restore();
      }

      // Popups
      for (let i = fx.popups.length - 1; i >= 0; i--) {
        const pp = fx.popups[i];
        pp.y -= 1.05; pp.life -= 0.017;
        if (pp.life <= 0) { fx.popups.splice(i, 1); continue; }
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

    function startPatient(idx) {
      clearTimers();
      patIdx = idx % PATIENTS.length;
      const p = PATIENTS[patIdx];
      stepIdx = 0;
      cured = false;
      tempMeasured = false;
      curTemp = p.fever;
      iceCount = 0;
      heartCount = 0;
      bpmVal = 114;
      syrupCount = 0;
      toolAnim = "";
      activeBubble = `${p.ico} Bác sĩ ơi, ${p.vi} ${p.problem}!`;
      germs = [
        { x: 26, y: 28, alive: true, c: "#22C55E" },
        { x: 72, y: 26, alive: true, c: "#A855F7" },
        { x: 24, y: 62, alive: true, c: "#F59E0B" },
        { x: 74, y: 58, alive: true, c: "#EF4444" },
        { x: 50, y: 42, alive: true, c: "#10B981" }
      ];
      ouchies = [
        { x: 35, y: 56, healed: false },
        { x: 64, y: 48, healed: false },
        { x: 50, y: 72, healed: false }
      ];
      fx.particles.length = 0; fx.rings.length = 0; fx.lasers.length = 0; fx.popups.length = 0; fx.confetti.length = 0;
      renderShell();
      playViVoice(helpers, DOC_STEPS[0].clip, true);
    }

    function advanceStep() {
      stepIdx += 1;
      if (stepIdx >= DOC_STEPS.length) {
        cured = true;
        const p = PATIENTS[patIdx];
        curedSet.add(p.id);
        bpmVal = 84;
        curTemp = 36.6;
        activeBubble = `${p.ico} ${p.thanks}`;
        SH.markLevelDone(helpers.activeId, "kids34_doctor", p.id);
        if (A && A.sfxFanfare && helpers.soundOn()) A.sfxFanfare(true);
        else playWinFanfare(helpers.soundOn());
        if (helpers.soundOn()) helpers.playUrl(REAL_MANMADE_MP3("Fireworks"), true);
        spawnDocConfetti(64);
        spawnDocRing(fx.w * 0.5, fx.h * 0.5, "#4ADE80", 150);
        updateClinicBody();
        pushTimer(() => playPatientCry(), 520);
        pushTimer(() => { if (alive) playViVoice(helpers, "doc_cured", false); }, 1650);
      } else {
        if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, stepIdx + 1);
        else playSnapSfx(helpers.soundOn());
        playViVoice(helpers, DOC_STEPS[stepIdx].clip, true);
        updateClinicBody();
      }
    }

    function buildToolsHtml() {
      return DOC_STEPS.map((s, i) => {
        const isDone = i < stepIdx || cured;
        const isCur = i === stepIdx && !cured;
        return `<button class="kw-doc-tool${isCur ? " is-cur" : ""}${isDone ? " is-done" : ""}" data-act="use-tool" data-i="${i}">
          <span class="kw-dt-ico">${isDone ? "✅" : s.icon}</span>
          <span class="kw-dt-txt"><b>${s.vi}</b><small>${isDone ? "Hoàn tất" : (isCur ? "Chạm dùng!" : `Bước ${i + 1}`)}</small></span>
        </button>`;
      }).join("");
    }

    function buildPatientStageHtml() {
      const p = PATIENTS[patIdx];
      const st = DOC_STEPS[Math.min(stepIdx, DOC_STEPS.length - 1)];
      const hp = healthPct();
      const isSick = !cured && stepIdx < 2;
      const isXray = !cured && st.key === "xray";

      const germsHtml = isXray ? germs.map((g, i) => g.alive
        ? `<button class="kw-germ" style="left:${g.x}%;top:${g.y}%;background:${g.c}" data-act="zap-germ" data-i="${i}">🦠</button>`
        : ""
      ).join("") : "";

      const ouchHtml = (!cured && st.key === "bandaid") ? ouchies.map((o, i) =>
        `<button class="kw-ouch${o.healed ? " is-healed" : ""}" style="left:${o.x}%;top:${o.y}%" data-act="heal-ouch" data-i="${i}">
          ${o.healed ? "➕⭐" : "💢"}
        </button>`
      ).join("") : "";

      let ctaHtml = "";
      if (cured) {
        ctaHtml = `<div class="kw-doc-cert">
          <div class="kw-doc-cert-head"><span>★★★</span> <b>✚ PHIẾU KHÁM HOÀN HẢO · 100% KHỎE MẠNH!</b></div>
          <div class="kw-doc-cert-btns">
            <button class="kw-btn-lg is-amber" data-act="pat-cry">🔊 Nghe ${helpers.esc(p.vi)} cảm ơn!</button>
            <button class="kw-btn-lg is-green" data-act="next-pat">✚ Khám bạn tiếp theo ➡️</button>
            <button class="kw-btn-lg is-blue" data-act="replay-pat">🔄 Khám lại</button>
          </div>
        </div>`;
      } else if (st.key === "temp") {
        ctaHtml = `<button class="kw-doc-cta is-red" data-act="action-step">🌡️ Đặt Nhiệt Kế lên trán ${helpers.esc(p.vi)}!</button>`;
      } else if (st.key === "ice") {
        ctaHtml = `<button class="kw-doc-cta is-cyan" data-act="action-step">❄️ Chườm Túi Đá Mát hạ sốt (${iceCount}/3)</button>`;
      } else if (st.key === "heart") {
        ctaHtml = `<button class="kw-doc-cta is-pink" data-act="action-step">💓 Đặt Ống Nghe đo nhịp tim (${heartCount}/3)</button>`;
      } else if (st.key === "xray") {
        const left = germs.filter((g) => g.alive).length;
        ctaHtml = `<div class="kw-doc-cta-info">🔬 Đang bật Máy Quét X-Quang · Còn <b>${left}</b> vi khuẩn phát sáng — chạm để bắn laser!</div>`;
      } else if (st.key === "bandaid") {
        const left = ouchies.filter((o) => !o.healed).length;
        ctaHtml = `<div class="kw-doc-cta-info">⭐ Chạm vào <b>${left}</b> vết đau (💢) để sát khuẩn & dán băng ngôi sao!</div>`;
      } else if (st.key === "syrup") {
        ctaHtml = `<button class="kw-doc-cta is-berry" data-act="action-step">🥄🍓 Cho uống Si-rô Vitamin Dâu (${syrupCount}/3)</button>`;
      }

      const toolPropHtml = toolAnim === "temp" ? `<div class="kw-doc-prop is-prop-temp">🌡️ <b>${curTemp.toFixed(1)}°C</b></div>`
        : toolAnim === "ice" ? `<div class="kw-doc-prop is-prop-ice">❄️ Mát quá!</div>`
        : toolAnim === "heart" ? `<div class="kw-doc-prop is-prop-heart">💓 ${bpmVal} BPM</div>`
        : toolAnim === "syrup" ? `<div class="kw-doc-prop is-prop-syrup">🥄🍓 Ngon quá!</div>` : "";

      return `
        <div class="kw-doc-wall-bar">
          <div class="kw-doc-sign">✚ PHÒNG KHÁM NHÍ · <b>${curedSet.size}/${PATIENTS.length}</b> bạn khỏe</div>
          <div class="kw-doc-health-wrap">
            <span>❤️ Sức khỏe: <b>${hp}%</b></span>
            <div class="kw-doc-health-track"><i style="width:${hp}%"></i></div>
          </div>
          <div class="kw-doc-monitor">
            <canvas id="kw-doc-ecg" width="130" height="36"></canvas>
            <div class="kw-doc-mon-nums">
              <span class="${curTemp > 37.5 ? "is-hot" : "is-ok"}">🌡️ ${curTemp.toFixed(1)}°C</span>
              <span>💓 ${bpmVal}</span>
            </div>
          </div>
        </div>

        <div class="kw-doc-banner">${cured ? `🎉 Bác sĩ xuất sắc! Bạn ${helpers.esc(p.vi)} đã khỏe mạnh 100%!` : `${st.icon} Bước ${stepIdx + 1}/6: ${st.hint}`}</div>

        <div class="kw-doc-bed-area">
          <div id="kw-doc-bubble" class="kw-doc-bubble">${helpers.esc(activeBubble)}</div>
          <div class="kw-doc-patient${isSick ? " is-fever-shiver" : ""}${isXray ? " is-xray-scan" : ""}${cured ? " is-cured" : ""}" data-act="${cured ? "pat-cry" : "action-step"}">
            <img src="${helpers.assetUrl(p.img)}" alt="">
            ${isSick ? `<span class="kw-doc-sym is-sweat">💧</span><span class="kw-doc-sym is-hotface">🌡️🔥</span>` : ""}
            ${cured ? `<span class="kw-doc-crown">👑✨</span>` : ""}
            ${toolPropHtml}
            ${germsHtml}
            ${ouchHtml}
          </div>
          <div class="kw-doc-bed-cushion"></div>
        </div>

        <div class="kw-doc-foot">${ctaHtml}</div>
      `;
    }

    function updateClinicBody() {
      const toolsEl = container.querySelector("#kw-doc-tools");
      if (toolsEl) toolsEl.innerHTML = buildToolsHtml();
      const innerEl = container.querySelector("#kw-doc-room-inner");
      if (innerEl) {
        innerEl.innerHTML = buildPatientStageHtml();
        fx.ecgCv = null;
      }
      const patBtns = container.querySelectorAll("[data-act='pick-pat']");
      patBtns.forEach((b) => {
        const i = Number(b.dataset.i);
        b.classList.toggle("is-active", i === patIdx);
        b.classList.toggle("is-cured-pill", curedSet.has(PATIENTS[i].id));
      });
    }

    function renderShell() {
      const rm = DOC_ROOMS[roomIdx];
      const patStrip = PATIENTS.map((pt, i) =>
        `<button class="kw-chip kw-pat-chip${i === patIdx ? " is-active" : ""}${curedSet.has(pt.id) ? " is-cured-pill" : ""}" data-act="pick-pat" data-i="${i}">${pt.ico} ${helpers.esc(pt.vi)}${curedSet.has(pt.id) ? " ✅" : ""}</button>`
      ).join("");
      const roomStrip = DOC_ROOMS.map((r, i) =>
        `<button class="kw-chip${i === roomIdx ? " is-active" : ""}" data-act="pick-room" data-i="${i}">${r.label}</button>`
      ).join("");

      container.innerHTML = `<div class="kw-shell kw-doctor">
        <div class="kw-topbar">
          <div class="kw-bar-group kw-doc-pat-strip">${patStrip}</div>
        </div>
        <div class="kw-subbar">
          <div class="kw-bar-group">${roomStrip}</div>
          <div class="kw-bar-group">
            <button class="kw-chip is-accent" data-act="say-step">🔊 Cô hướng dẫn</button>
            <button class="kw-chip" data-act="bgm">🎵 ${bgmOn ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
          </div>
        </div>
        <div class="kw-doc-layout">
          <div class="kw-doc-tools" id="kw-doc-tools">${buildToolsHtml()}</div>
          <div class="kw-doc-room ${rm.cls}">
            <div class="kw-doc-room-inner" id="kw-doc-room-inner">${buildPatientStageHtml()}</div>
            <canvas id="kw-doc-fx" class="kw-doc-fx"></canvas>
          </div>
        </div>
      </div>`;
      fx.canvas = null;
      fx.ecgCv = null;
      syncCanvases();
    }

    function performCurrentStepAction() {
      if (cured) return;
      const st = DOC_STEPS[Math.min(stepIdx, DOC_STEPS.length - 1)];
      const cx = (fx.w || 520) * 0.5;
      const cy = (fx.h || 380) * 0.46;

      if (st.key === "temp" && !tempMeasured) {
        tempMeasured = true;
        activeBubble = `🌡️ Trán nóng ${curTemp.toFixed(1)}°C rồi! Chườm mát ngay nhé!`;
        if (A && A.sfxJewelSelect && helpers.soundOn()) A.sfxJewelSelect(true);
        else playSnapSfx(helpers.soundOn());
        spawnDocRing(cx, cy - 35, "#EF4444", 75);
        spawnDocPopup(cx, cy + 16, `🌡️ ${curTemp.toFixed(1)}°C SỐT!`, "#FCA5A5");
        triggerToolAnim("temp", 950);
        pushTimer(() => { if (alive && stepIdx === 0) advanceStep(); }, 950);
      } else if (st.key === "ice" && iceCount < 3) {
        iceCount += 1;
        curTemp = Math.max(36.6, +(curTemp - (PATIENTS[patIdx].fever - 36.6) / 3).toFixed(1));
        activeBubble = iceCount >= 3 ? "❄️ Mát lạnh quá! Trán đã hết sốt (36.6°C)!" : `❄️ Dễ chịu quá! Nhiệt độ giảm còn ${curTemp.toFixed(1)}°C!`;
        if (A && A.sfxJewelIce && helpers.soundOn()) A.sfxJewelIce(true);
        else playSnapSfx(helpers.soundOn());
        spawnDocParticles(cx, cy - 30, "#BAE6FD", "snow", 16);
        spawnDocRing(cx, cy - 30, "#38BDF8", 85);
        spawnDocPopup(cx, cy + 12, iceCount >= 3 ? "❄️ HẾT SỐT 36.6°C!" : `❄️ ${curTemp.toFixed(1)}°C`, "#BAE6FD");
        triggerToolAnim("ice", 520);
        if (iceCount >= 3) pushTimer(() => { if (alive && stepIdx === 1) advanceStep(); }, 650);
      } else if (st.key === "heart" && heartCount < 3) {
        heartCount += 1;
        bpmVal = Math.max(84, bpmVal - 10);
        fx.ecgSpike = 1;
        activeBubble = heartCount >= 3 ? "💓 Tim đập đều 84 nhịp/phút — rất khỏe mạnh!" : `💓 Thình thịch! Đang nghe nhịp tim (${heartCount}/3)...`;
        playHeartbeatSfx(helpers.soundOn());
        spawnDocParticles(cx, cy, "#FB7185", "heart", 10);
        spawnDocRing(cx, cy, "#F43F5E", 90);
        spawnDocPopup(cx, cy - 30, `💓 ${bpmVal} BPM`, "#FDA4AF");
        triggerToolAnim("heart", 520);
        if (heartCount >= 3) pushTimer(() => { if (alive && stepIdx === 2) advanceStep(); }, 700);
      } else if (st.key === "syrup" && syrupCount < 3) {
        syrupCount += 1;
        activeBubble = syrupCount >= 3 ? "🍓 Ngon tuyệt vời! Tràn đầy năng lượng Vitamin!" : `🥄🍓 Chẹp chẹp! Si-rô dâu ngọt quá (${syrupCount}/3)!`;
        if (helpers.soundOn()) helpers.playUrl(SFX("eat1"), true);
        if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, syrupCount + 1);
        spawnDocParticles(cx, cy, "#EC4899", "heart", 12);
        spawnDocRing(cx, cy, "#F472B6", 86);
        spawnDocPopup(cx, cy - 30, syrupCount >= 3 ? "🍓 ĐẦY VITAMIN!" : `🍓 +${syrupCount}/3`, "#FBCFE8");
        triggerToolAnim("syrup", 520);
        if (syrupCount >= 3) pushTimer(() => { if (alive && stepIdx === 5) advanceStep(); }, 650);
      }
    }

    container.onclick = (ev) => {
      if (A && A.unlock) A.unlock();
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      const st = DOC_STEPS[Math.min(stepIdx, DOC_STEPS.length - 1)];

      if (act === "pick-pat") { startPatient(Number(btn.dataset.i) || 0); return; }
      if (act === "pick-room") { roomIdx = Number(btn.dataset.i) || 0; renderShell(); return; }
      if (act === "next-pat") { startPatient((patIdx + 1) % PATIENTS.length); return; }
      if (act === "replay-pat") { startPatient(patIdx); return; }
      if (act === "pat-cry") { playPatientCry(); return; }
      if (act === "bgm") {
        bgmOn = !bgmOn;
        if (bgmOn && A) A.start("garden_pvz", helpers, () => bgmOn && alive);
        else if (A) A.stop();
        renderShell();
        return;
      }
      if (act === "say-step") { playViVoice(helpers, cured ? "doc_cured" : st.clip, false); return; }
      if (act === "use-tool") {
        const ti = Number(btn.dataset.i) || 0;
        if (ti === stepIdx && !cured) {
          performCurrentStepAction();
        } else {
          playViVoice(helpers, DOC_STEPS[ti].clip, false);
        }
        return;
      }
      if (act === "action-step") {
        performCurrentStepAction();
        return;
      }
      if (act === "zap-germ" && !cured && st.key === "xray") {
        const gi = Number(btn.dataset.i);
        if (germs[gi] && germs[gi].alive) {
          germs[gi].alive = false;
          if (A && A.sfxJewelBolt && helpers.soundOn()) A.sfxJewelBolt(true);
          else playZapSfx(helpers.soundOn());
          if (helpers.soundOn()) helpers.playUrl(SFX("bubble_pop"), true);
          const roomEl = container.querySelector(".kw-doc-room");
          if (roomEl) {
            const rr = roomEl.getBoundingClientRect();
            const br = btn.getBoundingClientRect();
            const gx = br.left - rr.left + br.width / 2;
            const gy = br.top - rr.top + br.height / 2;
            fx.lasers.push({ x1: fx.w * 0.5, y1: 18, x2: gx, y2: gy, life: 1 });
            spawnDocParticles(gx, gy, germs[gi].c, "star", 18);
            spawnDocRing(gx, gy, "#38BDF8", 68);
            spawnDocPopup(gx, gy - 14, "⚡ DIỆT SẠCH!", "#7DD3FC");
          }
          const left = germs.filter((g) => g.alive).length;
          activeBubble = left === 0 ? "✨ Tuyệt vời! Không còn 1 con vi khuẩn nào!" : `⚡ Bắn trúng rồi! Còn ${left} bạn vi khuẩn nữa!`;
          updateClinicBody();
          if (left === 0) pushTimer(() => { if (alive && stepIdx === 3) advanceStep(); }, 520);
        }
        return;
      }
      if (act === "heal-ouch" && !cured && st.key === "bandaid") {
        const oi = Number(btn.dataset.i);
        if (ouchies[oi] && !ouchies[oi].healed) {
          ouchies[oi].healed = true;
          if (helpers.soundOn()) helpers.playUrl(SFX("bocbanggac"), true);
          if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, ouchies.filter((o) => o.healed).length);
          const roomEl = container.querySelector(".kw-doc-room");
          if (roomEl) {
            const rr = roomEl.getBoundingClientRect();
            const br = btn.getBoundingClientRect();
            const ox = br.left - rr.left + br.width / 2;
            const oy = br.top - rr.top + br.height / 2;
            spawnDocParticles(ox, oy, "#FACC15", "star", 16);
            spawnDocRing(ox, oy, "#FEF08A", 65);
            spawnDocPopup(ox, oy - 16, "➕⭐ ÊM QUÁ!", "#FEF08A");
          }
          const left = ouchies.filter((o) => !o.healed).length;
          activeBubble = left === 0 ? "➕⭐ Đã dán đủ 3 băng ngôi sao dễ thương!" : `⭐ Êm rồi! Còn ${left} vết đau nữa thôi!`;
          updateClinicBody();
          if (left === 0) pushTimer(() => { if (alive && stepIdx === 4) advanceStep(); }, 560);
        }
      }
    };

    SH.setCleanup(() => {
      alive = false;
      clearTimers();
      if (fx.raf) cancelAnimationFrame(fx.raf);
      if (A) A.stop();
      SH.stopGameBgm();
      container.onclick = null;
    });
    SH.stopGameBgm();
    if (A) A.start("garden_pvz", helpers, () => bgmOn && alive);
    startPatient(0);
    fxLoop();
  }

  // =====================================================================
  // 5. 🚜 THẾ GIỚI ÂM THANH KỲ DIỆU (4 KHUNG CẢNH + TIẾNG KÊU + ĐỐ BÉ!)
  // =====================================================================
  const SOUND_WORLDS = [
    {
      id: "farm", label: "🏡 Nông Trại", sky: "linear-gradient(180deg,#7DD3FC 0%,#BAE6FD 52%,#86EFAC 52%,#4ADE80 100%)",
      items: [
        { k: "cow",     vi: "Bò sữa",   call: "Ùm bò!",  img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cow.svg" },
        { k: "cat",     vi: "Mèo con",  call: "Meo meo!", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cat.svg" },
        { k: "dog",     vi: "Cún con",  call: "Gâu gâu!", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/dog.svg" },
        { k: "duck",    vi: "Vịt vàng", call: "Cạp cạp!", img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg" },
        { k: "rooster", vi: "Gà trống", call: "Ò ó o!",   img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/rooster.svg" },
        { k: "pig",     vi: "Lợn hồng", call: "Ụt ịt!",   img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg" }
      ]
    },
    {
      id: "jungle", label: "🌿 Rừng Xanh", sky: "linear-gradient(180deg,#A5F3FC 0%,#D9F99D 48%,#4ADE80 48%,#16A34A 100%)",
      items: [
        { k: "lion",     vi: "Sư tử",    call: "Gầm gừ!",   img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/lion.svg" },
        { k: "elephant", vi: "Voi con",  call: "Thổi kèn!", img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg" },
        { k: "monkey",   vi: "Khỉ con",  call: "Khẹc khẹc!",img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/monkey.svg" },
        { k: "frog",     vi: "Ếch xanh", call: "Ộp ộp!",    img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/frog.svg" },
        { k: "bird",     vi: "Chim nhỏ", call: "Líu lo!",   img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/bird.svg" },
        { k: "panda",    vi: "Gấu trúc", call: "Măm măm!",  img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/panda.svg" }
      ]
    },
    {
      id: "ocean", label: "🌊 Đại Dương", sky: "linear-gradient(180deg,#38BDF8 0%,#0284C7 45%,#0369A1 100%)",
      items: [
        { k: "whale",    vi: "Cá voi",    call: "Phun nước!", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/whale.svg" },
        { k: "dolphin",  vi: "Cá heo",    call: "Chít chít!", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/dolphin.svg" },
        { k: "crab",     vi: "Cua đỏ",    call: "Lạch cạch!", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/crab.svg" },
        { k: "octopus",  vi: "Bạch tuộc", call: "Bung xòe!",  img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/octopus.svg" },
        { k: "turtle",   vi: "Rùa biển",  call: "Bơi êm!",    img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg" },
        { k: "goldfish", vi: "Cá vàng",   call: "Bong bóng!", img: "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/goldfish.svg" }
      ]
    },
    {
      id: "city", label: "🚦 Phố Xe Cộ", sky: "linear-gradient(180deg,#93C5FD 0%,#E0F2FE 54%,#94A3B8 54%,#64748B 100%)",
      items: [
        { k: "firetruck", vi: "Xe cứu hỏa",  call: "Tin tin!",   img: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/fire truck.svg" },
        { k: "police",    vi: "Xe cảnh sát", call: "Tuýt tuýt!", img: "/content/flashcards/tu-lieu/images/topics/Specialized Vehicles/police car.svg" },
        { k: "bus",       vi: "Xe buýt",     call: "Bíp bíp!",   img: "/content/flashcards/tu-lieu/images/topics/Vehicles/bus.svg" },
        { k: "train",     vi: "Tàu hỏa",     call: "Xình xịch!", img: "/content/flashcards/tu-lieu/images/topics/Toys/toy train.svg" },
        { k: "airplane",  vi: "Máy bay",     call: "Vù vù!",     img: "/content/flashcards/tu-lieu/images/topics/Vehicles/airplane.svg" },
        { k: "car",       vi: "Ô tô con",    call: "Bon bon!",   img: "/content/flashcards/tu-lieu/images/topics/Vehicles/car.svg" }
      ]
    }
  ];

  function mountSoundWorld(container, helpers) {
    let worldIdx = 0;
    let quizMode = false;
    let quizTarget = 0;
    let quizWrong = 0;
    let quizHint = false;
    let nightMode = false;
    let activeKey = "";
    let alive = true;

    function startQuizRound() {
      quizWrong = 0;
      quizHint = false;
      const w = SOUND_WORLDS[worldIdx];
      quizTarget = Math.floor(Math.random() * w.items.length);
      draw();
      playViVoice(helpers, "sw_quiz_ask", false);
      setTimeout(() => {
        if (!alive || !quizMode) return;
        const target = SOUND_WORLDS[worldIdx].items[quizTarget];
        playAnimalSynth(helpers.soundOn(), target.k);
        setTimeout(() => { if (alive && quizMode) playViVoice(helpers, "sw_" + target.k, true); }, 650);
      }, 2400);
    }

    function draw() {
      const w = SOUND_WORLDS[worldIdx];
      const worldBtns = SOUND_WORLDS.map((wd, i) =>
        `<button class="kw-chip${i === worldIdx ? " is-active" : ""}" data-act="world" data-i="${i}">${wd.label}</button>`
      ).join("");

      const cards = w.items.map((it, i) => {
        const isPop = activeKey === it.k;
        const isHint = quizMode && quizHint && i === quizTarget;
        return `<button class="kw-sw-card${isPop ? " is-pop" : ""}${isHint ? " is-hint" : ""}" data-act="tap-sw" data-i="${i}">
          <img src="${helpers.assetUrl(it.img)}" alt="">
          <span class="kw-sw-call">${it.call}</span>
          <span class="kw-sw-name">${helpers.esc(it.vi)}</span>
        </button>`;
      }).join("");

      container.innerHTML = `<div class="kw-shell kw-sw">
        <div class="kw-topbar">
          <div class="kw-bar-group">${worldBtns}</div>
          <div class="kw-bar-group">
            <button class="kw-chip${quizMode ? " is-pink" : " is-accent"}" data-act="toggle-quiz">🎧 ${quizMode ? "Đang Đố Bé · Tắt" : "Đố Bé Ai Kêu?"}</button>
            <button class="kw-chip" data-act="toggle-sky">${nightMode ? "🌙 Ban đêm" : "☀️ Ban ngày"}</button>
            <button class="kw-chip" data-act="bgm">🎵 ${SH.isGameBgmOn() ? "Nhạc: BẬT" : "Nhạc: TẮT"}</button>
          </div>
        </div>
        <div class="kw-sw-scene${nightMode ? " is-night" : ""}" style="background:${nightMode ? "linear-gradient(180deg,#1E1B4B 0%,#312E81 55%,#1E293B 100%)" : w.sky}">
          <div class="kw-sw-banner">
            ${quizMode
              ? `<button class="kw-btn-lg is-blue" data-act="replay-quiz">🔊 Nghe lại tiếng kêu!</button> <span>Bé chạm đúng bạn vừa kêu nhé!</span>`
              : `<span>👆 Chạm vào từng bạn bên dưới để nghe tiếng kêu & xem hiệu ứng vui nhé!</span>`}
          </div>
          <div class="kw-sw-grid">${cards}</div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      const w = SOUND_WORLDS[worldIdx];
      if (act === "world") { worldIdx = Number(btn.dataset.i) || 0; activeKey = ""; if (quizMode) startQuizRound(); else draw(); }
      else if (act === "toggle-sky") { nightMode = !nightMode; playSnapSfx(helpers.soundOn()); draw(); }
      else if (act === "bgm") { SH.toggleGameBgm(helpers); draw(); }
      else if (act === "toggle-quiz") { quizMode = !quizMode; if (quizMode) startQuizRound(); else draw(); }
      else if (act === "replay-quiz" && quizMode) {
        const target = w.items[quizTarget];
        playAnimalSynth(helpers.soundOn(), target.k);
        setTimeout(() => { if (alive) playViVoice(helpers, "sw_" + target.k, false); }, 650);
      } else if (act === "tap-sw") {
        const idx = Number(btn.dataset.i);
        const it = w.items[idx];
        if (!it) return;
        activeKey = it.k;
        const rect = btn.getBoundingClientRect();
        const cRect = container.getBoundingClientRect();
        if (quizMode) {
          if (idx === quizTarget) {
            playWinFanfare(helpers.soundOn());
            burstStars(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 18);
            SH.markLevelDone(helpers.activeId, "kids34_sound_world", `${w.id}_${it.k}`);
            helpers.playUrl(VI("praise_great"), false);
            setTimeout(() => { if (alive && quizMode) startQuizRound(); }, 1400);
          } else {
            quizWrong++;
            playOopsSfx(helpers.soundOn());
            btn.classList.add("is-shake");
            setTimeout(() => btn.classList.remove("is-shake"), 380);
            if (quizWrong >= 2) { quizHint = true; draw(); }
          }
        } else {
          playAnimalSynth(helpers.soundOn(), it.k);
          burstStars(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 10);
          SH.markLevelDone(helpers.activeId, "kids34_sound_world", `${w.id}_${it.k}`);
          setTimeout(() => { if (alive) playViVoice(helpers, "sw_" + it.k, false); }, 580);
          draw();
          setTimeout(() => { if (alive && activeKey === it.k) { activeKey = ""; draw(); } }, 950);
        }
      }
    };

    SH.setCleanup(() => { alive = false; SH.stopGameBgm(); container.onclick = null; });
    SH.startGameBgm(helpers, "kids");
    draw();
  }

  // =====================================================================
  // 6. 📖 KHO TRUYỆN CỔ TÍCH KỂ CHO BÉ (6 TRUYỆN × 4 TRANG MINH HỌA + GIỌNG KỂ)
  // =====================================================================
  const STORIES = [
    {
      id: 1, title: "Thỏ và Rùa", emoji: "🐰🐢", accent: "#22C55E", lesson: "Kiên trì & chăm chỉ sẽ chiến thắng!",
      pages: [
        { bg: "#DCFCE7", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg", "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg"], text: "Trong khu rừng xanh mát, có bạn Thỏ chạy rất nhanh và bạn Rùa bước đi chậm rãi nhưng cực kỳ chăm chỉ." },
        { bg: "#FEF9C3", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg", "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg"], text: "Hai bạn thi chạy đến gốc cây lớn. Thỏ phóng vút đi xa tít, còn Rùa vẫn kiên trì bước từng bước một." },
        { bg: "#FFEDD5", chars: ["/content/flashcards/tu-lieu/images/topics/Vegetables/carrot.svg", "/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg"], text: "Thỏ chủ quan ăn cà rốt rồi ngủ khò khò dưới gốc cây, còn bạn Rùa miệt mài đi vượt qua lúc nào không hay." },
        { bg: "#E0F2FE", chars: ["/content/flashcards/tu-lieu/images/topics/Aquatic Animals/sea turtle.svg", "/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg"], text: "Rùa đã chạm đích trước trong tiếng vỗ tay rộn rã! Chăm chỉ và kiên trì chắc chắn sẽ thành công bé nhé!" }
      ]
    },
    {
      id: 2, title: "Ba Chú Heo Con", emoji: "🐷🏡", accent: "#F43F5E", lesson: "Làm việc cẩn thận, chắc chắn sẽ bền lâu!",
      pages: [
        { bg: "#FCE7F3", chars: ["/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg", "/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg"], text: "Có ba anh em nhà Heo Con lớn khôn và cùng nhau xây ngôi nhà mới trên đồng cỏ đầy hoa tươi." },
        { bg: "#FEF3C7", chars: ["/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg", "/content/flashcards/tu-lieu/images/topics/Places/house.svg"], text: "Heo Anh xây nhà rơm, Heo Hai xây nhà gỗ, còn Heo Út chịu khó xếp từng viên gạch đỏ thật vững chắc." },
        { bg: "#E0E7FF", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/wolf.svg", "/content/flashcards/tu-lieu/images/topics/Places/house.svg"], text: "Chú Sói xám thổi phù làm nhà rơm và nhà gỗ lung lay, hai anh vội chạy sang ngôi nhà gạch ấm áp của Heo Út." },
        { bg: "#DCFCE7", chars: ["/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg", "/content/flashcards/tu-lieu/images/topics/Places/house.svg"], text: "Ngôi nhà gạch vững chãi chẳng hề rung chuyển! Ba anh em ôm nhau vui vẻ và hứa luôn chăm chỉ cẩn thận!" }
      ]
    },
    {
      id: 3, title: "Cô Bé Quàng Khăn Đỏ", emoji: "👧🧺", accent: "#EF4444", lesson: "Luôn nghe lời bố mẹ & cẩn thận với người lạ!",
      pages: [
        { bg: "#FFE4E6", chars: ["/content/flashcards/tu-lieu/images/topics/Toys/doll.svg", "/content/flashcards/tu-lieu/images/topics/Foods/birthday cake.svg"], text: "Cô bé Quàng Khăn Đỏ xinh xắn mang giỏ bánh thơm ngon đi thăm bà ngoại ở bên kia khu rừng hoa." },
        { bg: "#FEF9C3", chars: ["/content/flashcards/tu-lieu/images/topics/Toys/doll.svg", "/content/flashcards/tu-lieu/images/topics/Wild Animals/wolf.svg"], text: "Mẹ dặn đi thẳng đường lớn không nói chuyện với người lạ, nhưng chú Sói lẻn ra hỏi thăm rồi chạy tắt trước." },
        { bg: "#DBEAFE", chars: ["/content/flashcards/tu-lieu/images/topics/Places/house.svg", "/content/flashcards/tu-lieu/images/topics/Wild Animals/wolf.svg"], text: "May mắn có bác Thợ Săn tốt bụng đi ngang qua đã nhanh chóng đuổi Sói chạy biến và giải cứu hai bà cháu." },
        { bg: "#DCFCE7", chars: ["/content/flashcards/tu-lieu/images/topics/Toys/doll.svg", "/content/flashcards/tu-lieu/images/topics/Foods/birthday cake.svg"], text: "Khăn Đỏ ôm chặt bà ngoại, hứa từ nay luôn nghe lời bố mẹ và không đi theo người lạ!" }
      ]
    },
    {
      id: 4, title: "Vịt Con Xấu Xí", emoji: "🦆🦢", accent: "#0EA5E9", lesson: "Mỗi em bé đều có nét đẹp riêng đáng yêu!",
      pages: [
        { bg: "#E0F2FE", chars: ["/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg", "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg"], text: "Bên bờ hồ trong xanh có chú Vịt Con lông xám khác các anh chị nên thường buồn bã một mình." },
        { bg: "#F1F5F9", chars: ["/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg", "/content/flashcards/tu-lieu/images/topics/Weather/snowy.svg"], text: "Mùa đông lạnh giá trôi qua, chú Vịt Con chịu khó tập bơi mỗi ngày và tốt bụng giúp đỡ mọi người." },
        { bg: "#FCE7F3", chars: ["/content/flashcards/tu-lieu/images/topics/Flying Animals/swan.svg"], text: "Mùa xuân đến, soi mình xuống mặt hồ lấp lánh, chú ngạc nhiên thấy mình đã hóa thành nàng Thiên Nga tuyệt đẹp!" },
        { bg: "#FEF9C3", chars: ["/content/flashcards/tu-lieu/images/topics/Flying Animals/swan.svg", "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg"], text: "Các bạn cùng reo hò chúc mừng! Mỗi em bé đều thật đặc biệt khi biết tự tin và yêu thương mọi người!" }
      ]
    },
    {
      id: 5, title: "Chú Voi Con Giúp Bạn", emoji: "🐘⚽", accent: "#8B5CF6", lesson: "Biết giúp đỡ bạn bè, niềm vui nhân đôi!",
      pages: [
        { bg: "#EDE9FE", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg"], text: "Chú Voi Con có chiếc vòi dài thật khỏe mạnh, mỗi sáng chú rất thích đi dạo quanh rừng hát cùng các bạn." },
        { bg: "#FEF3C7", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg", "/content/flashcards/tu-lieu/images/topics/Toys/ball.svg"], text: "Một hôm quả bóng của bạn Thỏ và bạn Mèo bị kẹt tít trên cành cây cao, hai bạn nhảy mãi chẳng tới." },
        { bg: "#DCFCE7", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg", "/content/flashcards/tu-lieu/images/topics/Toys/ball.svg"], text: "Voi Con vui vẻ bước lại, vươn chiếc vòi dài nhẹ nhàng gắp quả bóng xuống trao tận tay cho các bạn." },
        { bg: "#E0F2FE", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg", "/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg", "/content/flashcards/tu-lieu/images/topics/Farm Animals/cat.svg"], text: "Cả nhóm cười rộn rã chơi đá bóng thật vui! Khi biết chia sẻ giúp đỡ bạn bè, niềm vui sẽ nhân lên gấp bội!" }
      ]
    },
    {
      id: 6, title: "Diệt Sâu Răng Của Gấu Bông", emoji: "🐻🦷", accent: "#F59E0B", lesson: "Đánh răng sáng & tối mỗi ngày cho răng trắng khỏe!",
      pages: [
        { bg: "#FEF3C7", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg", "/content/flashcards/tu-lieu/images/topics/Foods/candy.svg"], text: "Bạn Gấu Bông rất thích ăn kẹo ngọt và bánh kem, nhưng buổi tối lại hay quên đánh răng trước khi ngủ." },
        { bg: "#FFE4E6", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg", "/content/flashcards/tu-lieu/images/topics/Foods/birthday cake.svg"], text: "Thế là lũ vi khuẩn sâu răng tí hon kéo nhau nhảy múa làm chiếc răng trắng của Gấu Bông hơi đau nhức." },
        { bg: "#CCFBF1", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg"], text: "Gấu Bông liền lấy bàn chải mềm và kem đánh răng thơm mát, chải đều mặt trên mặt dưới rồi súc miệng sạch sẽ." },
        { bg: "#DCFCE7", chars: ["/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg"], text: "Lũ sâu răng sợ hãi chạy mất tiêu! Hàm răng lại trắng bóng lấp lánh. Bé nhớ đánh răng sáng và tối mỗi ngày nhé!" }
      ]
    }
  ];

  function mountStorybook(container, helpers) {
    let storyIdx = 0;
    let pageIdx = 0;
    let autoPlay = true;
    let autoTimer = 0;
    let alive = true;

    function clearTimer() { clearTimeout(autoTimer); autoTimer = 0; }

    function narrateCurrent() {
      clearTimer();
      const st = STORIES[storyIdx];
      const clip = `story_${st.id}_${pageIdx + 1}`;
      if (helpers.soundOn && helpers.soundOn()) {
        const audio = helpers.playUrl(VI(clip), false);
        if (audio && autoPlay) {
          audio.onended = () => {
            if (!alive || !autoPlay) return;
            if (pageIdx < st.pages.length - 1) {
              autoTimer = setTimeout(() => {
                if (!alive || !autoPlay) return;
                pageIdx++;
                draw();
                narrateCurrent();
              }, 900);
            } else {
              SH.markLevelDone(helpers.activeId, "kids34_storybook", "story_" + st.id);
              playWinFanfare(helpers.soundOn());
              burstStars(container, container.clientWidth / 2, 220, 22);
            }
          };
        }
      }
    }

    function draw() {
      const st = STORIES[storyIdx];
      const pg = st.pages[pageIdx];
      const storyBtns = STORIES.map((s, i) =>
        `<button class="kw-chip${i === storyIdx ? " is-active" : ""}" data-act="pick-story" data-i="${i}">${s.emoji} ${helpers.esc(s.title)}</button>`
      ).join("");

      const charsHtml = pg.chars.map((src, i) =>
        `<button class="kw-story-char" data-act="bounce-char" style="animation-delay:${i * 0.25}s">
          <img src="${helpers.assetUrl(src)}" alt="" onerror="this.style.display='none'">
        </button>`
      ).join("");

      container.innerHTML = `<div class="kw-shell kw-story">
        <div class="kw-topbar">
          <div class="kw-bar-group">${storyBtns}</div>
        </div>
        <div class="kw-story-book" style="background:linear-gradient(160deg,#FFFFFF 0%,${pg.bg} 100%);border-color:${st.accent}">
          <div class="kw-story-head">
            <span class="kw-story-title">${st.emoji} ${helpers.esc(st.title)}</span>
            <div class="kw-bar-group">
              <span class="kw-progress-pill">Trang <b>${pageIdx + 1}/${st.pages.length}</b></span>
              <button class="kw-chip${autoPlay ? " is-active" : ""}" data-act="toggle-auto">${autoPlay ? "▶️ Tự chuyển trang: BẬT" : "⏸️ Tự chuyển: TẮT"}</button>
              <button class="kw-chip is-accent" data-act="read-again">🔊 Kể lại</button>
            </div>
          </div>
          <div class="kw-story-illus">
            <div class="kw-story-chars">${charsHtml}</div>
          </div>
          <div class="kw-story-text">${helpers.esc(pg.text)}</div>
          ${pageIdx === st.pages.length - 1 ? `<div class="kw-story-moral">💡 Bài học hay: ${helpers.esc(st.lesson)}</div>` : ""}
          <div class="kw-story-nav">
            <button class="kw-btn-lg is-blue" data-act="prev" ${pageIdx === 0 ? "disabled" : ""}>◀️ Trang trước</button>
            <button class="kw-btn-lg is-green" data-act="next">${pageIdx < st.pages.length - 1 ? "Trang sau ▶️" : "📖 Nghe truyện tiếp ➡️"}</button>
          </div>
        </div>
      </div>`;
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      const st = STORIES[storyIdx];
      if (act === "pick-story") { storyIdx = Number(btn.dataset.i) || 0; pageIdx = 0; draw(); narrateCurrent(); }
      else if (act === "toggle-auto") { autoPlay = !autoPlay; draw(); }
      else if (act === "read-again") { narrateCurrent(); }
      else if (act === "bounce-char") {
        playSnapSfx(helpers.soundOn());
        const rect = btn.getBoundingClientRect();
        const cRect = container.getBoundingClientRect();
        burstStars(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 10);
      } else if (act === "prev" && pageIdx > 0) {
        pageIdx--; draw(); narrateCurrent();
      } else if (act === "next") {
        if (pageIdx < st.pages.length - 1) { pageIdx++; draw(); narrateCurrent(); }
        else { storyIdx = (storyIdx + 1) % STORIES.length; pageIdx = 0; draw(); narrateCurrent(); }
      }
    };

    SH.setCleanup(() => { alive = false; clearTimer(); SH.stopGameBgm(); container.onclick = null; });
    draw();
    setTimeout(() => { if (alive) narrateCurrent(); }, 280);
  }

  // =====================================================================
  // ĐĂNG KÝ 6 SIÊU PHẨM VÀO HỆ THỐNG KIDPLUS
  // =====================================================================
  REG.registerGame({
    id: "kids34_jigsaw",
    subject: "tuduy",
    kind: "jigsaw",
    mechanic: "puzzle",
    title: { vi: "Xếp Hình Tranh Ghép", en: "Jigsaw Picture Puzzle" },
    tag: { vi: "Ghép tranh · 4 / 6 / 9 mảnh", en: "Jigsaw · 4/6/9 Pieces" },
    desc: {
      vi: "Ghép tranh con vật, xe cộ, trái cây, khủng long — hỗ trợ cả kéo thả lẫn chạm 1 lần, có hình mờ gợi ý siêu dễ chơi!",
      en: "Drag or tap interlocking puzzle pieces to complete vibrant animals, vehicles & fruits!"
    },
    bg: "#E0F2FE",
    cardBg: "#F0F9FF",
    accent: "#0284C7",
    thumb: "/app/ui/kids34_jigsaw.svg",
    cursor: "🧩"
  }, mountJigsaw);

  REG.registerGame({
    id: "kids34_math_fun",
    subject: "toancoban",
    kind: "math-fun",
    mechanic: "count",
    title: { vi: "Đếm Số & Toán Vui", en: "Counting & Picture Math" },
    tag: { vi: "Đếm 1–10 · Cho ăn · Cộng hình", en: "Count 1–10 & Visual Add" },
    desc: {
      vi: "Bé chạm đếm 1–10 thành tiếng Việt, cho bạn thú ăn đúng số trái cây và làm quen phép cộng bằng hình ảnh trực quan!",
      en: "Tap-to-count 1–10 aloud in Vietnamese, feed hungry friends & solve visual picture addition!"
    },
    bg: "#DCFCE7",
    cardBg: "#F0FDF4",
    accent: "#16A34A",
    thumb: "/app/ui/kids34_math_fun.svg",
    cursor: "🔢"
  }, mountMathFun);

  REG.registerGame({
    id: "kids34_abc_trace",
    subject: "ngonngu",
    kind: "abc-trace",
    mechanic: "draw",
    title: { vi: "29 Chữ Cái Việt & Tập Tô", en: "Vietnamese ABC & Tracing" },
    tag: { vi: "A–Ă–Â…Y · Số 0–9 · Đố chữ", en: "29 Letters · 0–9 · Quiz" },
    desc: {
      vi: "Làm quen đủ 29 chữ cái tiếng Việt & số 0–9 có hình minh họa, giọng đọc rõ ràng, tập tô nét cầu vồng và đố chữ vui!",
      en: "Learn all 29 Vietnamese letters & numbers 0–9 with rainbow tracing and audio phonics quiz!"
    },
    bg: "#FCE7F3",
    cardBg: "#FDF2F8",
    accent: "#DB2777",
    thumb: "/app/ui/kids34_abc_trace.svg",
    cursor: "🔤"
  }, mountAbcTrace);

  REG.registerGame({
    id: "kids34_doctor",
    subject: "xahoi",
    kind: "doctor",
    mechanic: "drag",
    title: { vi: "Bé Làm Bác Sĩ Nhí", en: "Little Doctor Clinic" },
    tag: { vi: "6 bạn thú · 5 bước khám vui", en: "6 Patients · 5 Care Steps" },
    desc: {
      vi: "Đo nhiệt độ, nghe nhịp tim, diệt vi khuẩn, dán băng ngôi sao và cho uống si-rô dâu giúp 6 bạn thú khỏe mạnh trở lại!",
      en: "Check temperature, heartbeat, zap germs, apply star band-aids & give sweet syrup to 6 cute pets!"
    },
    bg: "#CCFBF1",
    cardBg: "#F0FDFA",
    accent: "#0D9488",
    thumb: "/app/ui/kids34_doctor.svg",
    cursor: "💊"
  }, mountDoctor);

  REG.registerGame({
    id: "kids34_sound_world",
    subject: "nhanbiet",
    kind: "sound-world",
    mechanic: "listen",
    title: { vi: "Thế Giới Âm Thanh Kỳ Diệu", en: "Interactive Sound World" },
    tag: { vi: "4 khung cảnh · Tiếng kêu · Đố bé", en: "4 Scenes · Real Sounds" },
    desc: {
      vi: "Chạm khám phá Nông Trại, Rừng Xanh, Đại Dương & Phố Xe Cộ để nghe tiếng kêu sống động, chuyển ngày/đêm và chơi Đố Bé!",
      en: "Explore Farm, Jungle, Ocean & City — tap characters to hear sounds, toggle Day/Night & play Quiz!"
    },
    bg: "#E0F2FE",
    cardBg: "#F0F9FF",
    accent: "#0EA5E9",
    thumb: "/app/ui/kids34_sound_world.svg",
    cursor: "🚜"
  }, mountSoundWorld);

  REG.registerGame({
    id: "kids34_storybook",
    subject: "ngonngu",
    kind: "storybook",
    mechanic: "listen",
    title: { vi: "Truyện Cổ Tích Kể Cho Bé", en: "Fairy Tale Audio Storybook" },
    tag: { vi: "6 truyện kinh điển · Giọng kể hay", en: "6 Illustrated Audio Tales" },
    desc: {
      vi: "Thỏ và Rùa, Ba Chú Heo Con, Quàng Khăn Đỏ, Vịt Con Xấu Xí, Voi Con Giúp Bạn & Diệt Sâu Răng — có tranh sống động & tự kể!",
      en: "6 beloved illustrated classic stories with warm Vietnamese voice narration & auto page-turn!"
    },
    bg: "#EDE9FE",
    cardBg: "#F5F3FF",
    accent: "#7C3AED",
    thumb: "/app/ui/kids34_storybook.svg",
    cursor: "📖"
  }, mountStorybook);
})();
