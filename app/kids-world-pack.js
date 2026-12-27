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
    if (!ctx || ctx.state !== "running") return;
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
  function playSnapSfx(on) {
    if (on && window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelSelect) {
      window.KIDPLUS_ARCADE_AUDIO.sfxJewelSelect(true);
      return;
    }
    playToneSeq(on, [[523, 0.09, "sine", 0.16], [784, 0.14, "triangle", 0.16]]);
  }
  function playWinFanfare(on) {
    if (on && window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxFanfare) {
      window.KIDPLUS_ARCADE_AUDIO.sfxFanfare(true);
      return;
    }
    playToneSeq(on, [[523, 0.1, "triangle", 0.15], [659, 0.1, "triangle", 0.15], [784, 0.12, "triangle", 0.16], [1046, 0.28, "sine", 0.18]]);
  }
  function playOopsSfx(on) {
    if (on && window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelBad) {
      window.KIDPLUS_ARCADE_AUDIO.sfxJewelBad(true);
      return;
    }
    playToneSeq(on, [[280, 0.12, "sine", 0.12], [220, 0.16, "sine", 0.12]]);
  }
  function playHeartbeatSfx(on) { playToneSeq(on, [[110, 0.11, "sine", 0.24], [85, 0.13, "sine", 0.2], [110, 0.11, "sine", 0.24], [85, 0.13, "sine", 0.2]]); }
  function playZapSfx(on) {
    if (on && window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelBolt) {
      window.KIDPLUS_ARCADE_AUDIO.sfxJewelBolt(true);
      return;
    }
    playToneSeq(on, [[880, 0.06, "sine", 0.14], [1240, 0.08, "triangle", 0.14]]);
  }

  // Bản đồ âm thanh THẬT 100% phòng thu cho Thế Giới Âm Thanh & Truyện Cổ Tích!
  const SOUND_WORLD_REAL_MP3 = {
    cow:       "/content/amnhac/tu-lieu/sounds/effect/music/animals/cow.mp3",
    cat:       "/content/amnhac/tu-lieu/sounds/effect/music/animals/cat.mp3",
    dog:       "/content/amnhac/tu-lieu/sounds/effect/music/animals/dog.mp3",
    duck:      "/content/amnhac/tu-lieu/sounds/effect/music/animals/duck.mp3",
    rooster:   "/content/amnhac/tu-lieu/sounds/effect/music/animals/rooster.mp3",
    pig:       "/content/amnhac/tu-lieu/sounds/effect/music/animals/pig.mp3",
    lion:      "/content/amnhac/tu-lieu/sounds/effect/music/animals/lion.mp3",
    elephant:  "/content/amnhac/tu-lieu/sounds/effect/music/animals/elephant.mp3",
    monkey:    "/content/amnhac/tu-lieu/sounds/effect/music/animals/monkey.mp3",
    frog:      "/content/amnhac/tu-lieu/sounds/effect/music/animals/frog.mp3",
    bird:      "/content/amnhac/tu-lieu/sounds/effect/music/animals/bird.mp3",
    panda:     "/content/amnhac/tu-lieu/sounds/effect/music/animals/bear.mp3",
    whale:     "/content/amnhac/tu-lieu/sounds/effect/music/animals/whale.mp3",
    dolphin:   "/content/amnhac/tu-lieu/sounds/effect/music/animals/dolphin.mp3",
    crab:      "/content/chung/tu-lieu/sounds/effect/crab_bg.mp3",
    octopus:   "/content/chung/tu-lieu/sounds/effect/bubble_pop.mp3",
    turtle:    "/content/amnhac/tu-lieu/sounds/effect/music/nature/Ocean waves.mp3",
    goldfish:  "/content/chung/tu-lieu/sounds/effect/bubble.mp3",
    firetruck: "/content/amnhac/tu-lieu/sounds/effect/music/manmade/Fire truck siren.mp3",
    police:    "/content/amnhac/tu-lieu/sounds/effect/music/manmade/Police car.mp3",
    bus:       "/content/amnhac/tu-lieu/sounds/effect/music/manmade/Car horn.mp3",
    train:     "/content/amnhac/tu-lieu/sounds/effect/music/manmade/Train horn.mp3",
    airplane:  "/content/amnhac/tu-lieu/sounds/effect/music/manmade/Helicopter.mp3",
    car:       "/content/amnhac/tu-lieu/sounds/effect/music/manmade/Car horn.mp3"
  };

  function playRealWorldSound(helpers, key) {
    if (!helpers.soundOn || !helpers.soundOn()) return;
    const mp3 = SOUND_WORLD_REAL_MP3[key];
    if (mp3) { helpers.playUrl(mp3, true); return; }
    playAnimalSynth(true, key);
  }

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

  // Tạo hiệu ứng pháo hoa sao + vòng sóng sáng rực rỡ trên bất kỳ container nào (V23.0)
  function burstStars(container, x, y, count) {
    const colors = ["#F43F5E", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
    const ring = document.createElement("span");
    ring.className = "kw-burst-ring";
    ring.style.left = x + "px"; ring.style.top = y + "px";
    container.appendChild(ring);
    setTimeout(() => ring.remove(), 580);
    for (let i = 0; i < (count || 18); i++) {
      const sp = document.createElement("span");
      sp.className = "kw-burst-star";
      sp.textContent = i % 3 === 0 ? "★" : (i % 3 === 1 ? "✦" : "✨");
      const ang = (Math.PI * 2 * i) / (count || 18) + Math.random() * 0.4;
      const dist = 42 + Math.random() * 88;
      sp.style.left = x + "px";
      sp.style.top = y + "px";
      sp.style.color = colors[i % colors.length];
      sp.style.setProperty("--bx", (Math.cos(ang) * dist).toFixed(1) + "px");
      sp.style.setProperty("--by", (Math.sin(ang) * dist - 18).toFixed(1) + "px");
      container.appendChild(sp);
      setTimeout(() => sp.remove(), 780);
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
  // 4. ✚ ĐẠI TU PHÒNG KHÁM BÁC SĨ NHÍ 3D V20.0
  //    - 5 bước chuẩn xác 100% khớp giọng đọc tiếng Việt (không bao giờ lệch hướng dẫn!)
  //    - Dụng cụ y tế 3D SVG sắc nét + bàn tay chỉ dẫn 👆 ngay đúng vị trí trên bệnh nhân
  //    - Kéo thả dụng cụ HOẶC chạm trực tiếp lên điểm sáng / nút hướng dẫn — KHÔNG có nút chết!
  //    - Chống bấm đúp lỗi bước (stepTransitioning lock) & màn hình ECG 60fps không bao giờ nháy!
  // =====================================================================
  const DOC_ROOMS = [
    { id: "clinic",    label: "🏥 Phòng Khám Nhi",   cls: "is-room-clinic" },
    { id: "spring",    label: "🌸 Trạm Mùa Xuân",    cls: "is-room-spring" },
    { id: "ambulance", label: "🚑 Xe Cấp Cứu 3D",    cls: "is-room-ambulance" }
  ];

  const PATIENTS = [
    { id: "bear",     vi: "Gấu Bông",  ico: "🐻", fever: 38.8, problem: "bị sốt cao & cảm cúm",       thanks: "Gừ ư! Cảm ơn Bác Sĩ Nhí, Gấu hết sốt rồi!",      mp3: REAL_ANIMAL_MP3("bear"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/bear.svg" },
    { id: "cat",      vi: "Mèo Mướp",  ico: "🐱", fever: 38.4, problem: "leo cây bị trầy xước nhẹ",    thanks: "Meo meo! Cảm ơn bác sĩ dán băng ngôi sao nhé!",  mp3: REAL_ANIMAL_MP3("cat"),      img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/cat.svg" },
    { id: "dog",      vi: "Cún Vàng",  ico: "🐶", fever: 38.5, problem: "đau bụng & cần soi X-Quang",  thanks: "Gâu gâu! Bụng Cún hết đau, chạy nhảy được rồi!", mp3: REAL_ANIMAL_MP3("dog"),      img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/dog.svg" },
    { id: "rabbit",   vi: "Thỏ Trắng", ico: "🐰", fever: 38.2, problem: "ăn kẹo bị vi khuẩn tấn công", thanks: "Chíp chíp! Thỏ Trắng khỏe re, cảm ơn bác sĩ!",   mp3: REAL_ANIMAL_MP3("bird"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/rabbit.svg" },
    { id: "elephant", vi: "Voi Con",   ico: "🐘", fever: 39.0, problem: "nghẹt vòi & nóng trán",       thanks: "Ò eeee! Voi Con mát trán, vui quá đi thôi!",     mp3: REAL_ANIMAL_MP3("elephant"), img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/elephant.svg" },
    { id: "monkey",   vi: "Khỉ Con",   ico: "🐵", fever: 38.3, problem: "nhảy cành bị đau đầu gối",    thanks: "Khẹc khẹc! Khỉ Con khỏe 100%, cảm ơn bác sĩ!",   mp3: REAL_ANIMAL_MP3("monkey"),   img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/monkey.svg" },
    { id: "lion",     vi: "Sư Tử Nhỏ", ico: "🦁", fever: 38.9, problem: "đau họng mất tiếng gầm",      thanks: "Gầm gừ! Sư Tử lấy lại giọng gầm oai phong rồi!", mp3: REAL_ANIMAL_MP3("lion"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/lion.svg" },
    { id: "panda",    vi: "Gấu Trúc",  ico: "🐼", fever: 38.1, problem: "ăn nhiều tre hơi mệt",        thanks: "Gừ ư! Gấu Trúc khỏe mạnh, muốn ăn bánh quá!",    mp3: REAL_ANIMAL_MP3("bear"),     img: "/content/flashcards/tu-lieu/images/topics/Wild Animals/panda.svg" },
    { id: "duck",     vi: "Vịt Vàng",  ico: "🦆", fever: 38.6, problem: "dầm mưa bị cảm lạnh",         thanks: "Quạc quạc! Vịt Vàng ấm áp & hết cảm rồi!",       mp3: REAL_ANIMAL_MP3("duck"),     img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/duck.svg" },
    { id: "pig",      vi: "Heo Hồng",  ico: "🐷", fever: 38.7, problem: "sốt nhẹ & có vi khuẩn",       thanks: "Ủn ỉn! Heo Hồng hồng hào khỏe khoắn rồi nè!",    mp3: REAL_ANIMAL_MP3("pig"),      img: "/content/flashcards/tu-lieu/images/topics/Farm Animals/pig.svg" }
  ];

  // SVG dụng cụ y tế 3D sắc nét 100% tương thích mọi máy (không bao giờ lỗi ô vuông emoji trên Windows!)
  const DOC_TOOL_SVGS = {
    temp: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <g transform="rotate(34 32 32)">
        <rect x="25" y="7" width="14" height="42" rx="7" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.6"/>
        <rect x="28.5" y="14" width="7" height="17" rx="3" fill="#E0F2FE"/>
        <rect x="29.5" y="21" width="5" height="22" rx="2.5" fill="#EF4444"/>
        <circle cx="32" cy="48" r="8.5" fill="#EF4444" stroke="#1E293B" stroke-width="2.6"/>
        <circle cx="29.5" cy="46" r="2.4" fill="#FCA5A5"/>
        <path d="M40 16h4M40 22h3M40 28h4M40 34h3" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
      </g>
    </svg>`,
    ice: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <path d="M24 12h16l-3 8H27l-3-8z" fill="#0284C7" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="24" y="18" width="16" height="5" rx="2.5" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>
      <path d="M16 32c0-7 6-11 16-11s16 4 16 11c0 13-5 24-16 24S16 45 16 32z" fill="#38BDF8" stroke="#1E293B" stroke-width="2.6"/>
      <path d="M22 31c0-4 4-6 10-6" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 30v16M25 34l14 8M39 34l-14 8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    heart: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <path d="M18 12v14c0 9 6 15 14 15s14-6 14-15V12" fill="none" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="18" cy="11" r="4" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>
      <circle cx="46" cy="11" r="4" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>
      <path d="M32 41v8c0 5 4 8 9 8s9-4 9-9v-3" fill="none" stroke="#EC4899" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="50" cy="40" r="8" fill="#F43F5E" stroke="#0F172A" stroke-width="2.5"/>
      <circle cx="50" cy="40" r="4" fill="#FFE4E6"/>
    </svg>`,
    xray: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <circle cx="28" cy="28" r="18" fill="#0C4A6E" stroke="#38BDF8" stroke-width="4"/>
      <circle cx="28" cy="28" r="13" fill="#0284C7" opacity="0.55"/>
      <path d="M18 28h20M28 18v20" stroke="#7DD3FC" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="28" cy="28" r="5" fill="none" stroke="#FEF08A" stroke-width="2.4"/>
      <path d="M41 41l13 13" stroke="#1E293B" stroke-width="7" stroke-linecap="round"/>
      <path d="M41 41l13 13" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    bandaid: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <g transform="rotate(-32 32 32)">
        <rect x="8" y="21" width="48" height="22" rx="11" fill="#FDE68A" stroke="#B45309" stroke-width="2.6"/>
        <rect x="22" y="22.5" width="20" height="19" rx="3" fill="#FFFBEB"/>
        <path d="M32 25.5l1.9 4 4.4.5-3.3 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.3-3 4.4-.5z" fill="#F43F5E"/>
        <circle cx="15" cy="29" r="1.5" fill="#D97706"/><circle cx="15" cy="35" r="1.5" fill="#D97706"/>
        <circle cx="49" cy="29" r="1.5" fill="#D97706"/><circle cx="49" cy="35" r="1.5" fill="#D97706"/>
      </g>
    </svg>`,
    syrup: `<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
      <rect x="13" y="9" width="16" height="7" rx="2.5" fill="#F43F5E" stroke="#1E293B" stroke-width="2.2"/>
      <rect x="10" y="16" width="22" height="36" rx="7" fill="#FFE4E6" stroke="#1E293B" stroke-width="2.4"/>
      <rect x="12" y="27" width="18" height="23" rx="5" fill="#EC4899"/>
      <rect x="14" y="29" width="14" height="10" rx="2" fill="#FFFFFF" opacity="0.92"/>
      <path d="M21 31v6M18 34h6" stroke="#E11D48" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M36 44c0-5 5-9 11-9 5 0 9 3 9 7s-4 8-10 8c-4 0-7-2-10-4l-10 9" fill="none" stroke="#64748B" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="47" cy="42" rx="8" ry="5.5" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/>
    </svg>`,
    done: `<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
      <circle cx="32" cy="32" r="24" fill="#22C55E" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M20 33l8 8 16-17" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  function makeGermSvg(color) {
    return `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <g stroke="#0F172A" stroke-width="2.6">
        <path d="M32 6l4 9 10-5-2 10 11 2-7 8 8 7-10 3 3 10-10-3-3 10-7-8-9 5 2-10-11-3 7-8-8-7 10-2-2-10 10 4z" fill="${color}"/>
      </g>
      <circle cx="24" cy="30" r="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="40" cy="30" r="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="25.5" cy="30.5" r="2.8" fill="#0F172A"/>
      <circle cx="38.5" cy="30.5" r="2.8" fill="#0F172A"/>
      <path d="M21 23l7 3M43 23l-7 3" stroke="#0F172A" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M25 42c3-3 11-3 14 0" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  }

  function makeWoundSvg(healed) {
    if (healed) {
      return `<svg viewBox="0 0 76 42" width="64" height="36" aria-hidden="true">
        <g transform="rotate(-10 38 21)">
          <rect x="4" y="6" width="68" height="30" rx="15" fill="#FDE68A" stroke="#D97706" stroke-width="2.6"/>
          <rect x="24" y="8" width="28" height="26" rx="4" fill="#FFFBEB"/>
          <path d="M38 11.5l2.6 5.2 5.8.7-4.3 4 1.1 5.7-5.2-2.9-5.2 2.9 1.1-5.7-4.3-4 5.8-.7z" fill="#F43F5E"/>
          <circle cx="14" cy="17" r="1.8" fill="#D97706"/><circle cx="14" cy="25" r="1.8" fill="#D97706"/>
          <circle cx="62" cy="17" r="1.8" fill="#D97706"/><circle cx="62" cy="25" r="1.8" fill="#D97706"/>
        </g>
      </svg>`;
    }
    return `<svg viewBox="0 0 56 56" width="46" height="46" aria-hidden="true">
      <circle cx="28" cy="28" r="22" fill="#FEE2E2" stroke="#EF4444" stroke-width="3" stroke-dasharray="6 4"/>
      <path d="M17 20l22 16M39 20L17 36M28 14v28" stroke="#DC2626" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="28" cy="28" r="5" fill="#FCA5A5"/>
    </svg>`;
  }

  // 5 Bước chuẩn xác 100% khớp 5 file giọng nói studio tiếng Việt!
  const DOC_STEPS = [
    { key: "temp",    vi: "Đo nhiệt & hạ sốt", clip: "doc_temp",    hint: "Chạm lên trán bạn thú để đo nhiệt kế & chườm hạ sốt nhé!",     short: "Đo nhiệt" },
    { key: "heart",   vi: "Nghe nhịp tim",     clip: "doc_heart",   hint: "Chạm 3 lần lên ngực bạn để đặt ống nghe đo nhịp tim ECG!",     short: "Nhịp tim" },
    { key: "xray",    vi: "Soi X-Quang diệt khuẩn", clip: "doc_germs", hint: "Máy X-Quang thấy 5 con vi khuẩn! Chạm từng con để bắn laser!", short: "X-Quang" },
    { key: "bandaid", vi: "Dán băng ngôi sao", clip: "doc_bandaid", hint: "Chạm vào 3 vết trầy đỏ trên người bạn để dán băng ngôi sao!",  short: "Dán băng" },
    { key: "syrup",   vi: "Uống si-rô Vitamin", clip: "doc_syrup",  hint: "Chạm lên miệng cho bạn uống 3 thìa si-rô dâu ngọt lành nhé!",  short: "Vitamin" }
  ];

  function mountDoctor(container, helpers) {
    const A = window.KIDPLUS_ARCADE_AUDIO || null;
    let patIdx = 0;
    let roomIdx = 0;
    let stepIdx = 0;
    let cured = false;
    let curedSet = new Set();
    let bgmOn = true;

    let tempStage = 0;        // 0: chưa đo nhiệt -> 1: đã đo (38.8°C), chườm túi đá 2 lần để hạ sốt
    let iceCount = 0;         // 0..2
    let curTemp = 38.6;
    let heartCount = 0;       // 0..3
    let bpmVal = 114;
    let germs = [];
    let ouchies = [];
    let syrupCount = 0;       // 0..3
    let stepTransitioning = false;
    let activeToolProp = null; // { kind, label, x, y }
    let activeBubble = "";
    let toastText = "";
    let toastTone = "";       // "" | "warn" | "ok"
    let alive = true;
    let timers = [];
    let dragGhost = null;
    let justDraggedUntil = 0;

    // 60fps Clinic Canvas FX + Live Wall ECG Oscilloscope (không bao giờ flicker!)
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
    const cleanDragGhost = () => { if (dragGhost) { dragGhost.remove(); dragGhost = null; } };

    function healthPct() {
      if (cured) return 100;
      let pts = 16;
      if (stepIdx > 0) pts += 18;
      else pts += (tempStage > 0 ? 6 : 0) + iceCount * 6;
      if (stepIdx > 1) pts += 18;
      else if (stepIdx === 1) pts += heartCount * 6;
      if (stepIdx > 2) pts += 20;
      else if (stepIdx === 2) pts += germs.filter((g) => !g.alive).length * 4;
      if (stepIdx > 3) pts += 15;
      else if (stepIdx === 3) pts += ouchies.filter((o) => o.healed).length * 5;
      if (stepIdx === 4) pts += syrupCount * 4;
      return Math.min(99, pts);
    }

    function showClinicToast(msg, tone) {
      toastText = msg;
      toastTone = tone || "";
      const el = container.querySelector("#kw-doc-toast");
      if (el) {
        el.textContent = msg;
        el.className = "kw-doc-toast is-show" + (tone ? " is-" + tone : "");
        clearTimeout(el._t);
        el._t = setTimeout(() => { if (alive && el) el.classList.remove("is-show"); }, 2200);
      }
    }

    function spawnDocParticles(x, y, col, kind, count) {
      const n = count || 16;
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
        const spd = 1.6 + Math.random() * 4.4;
        fx.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (kind === "heart" ? 2.4 : 1.5),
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
      const cx = Math.max(96, Math.min((fx.w || 520) - 96, x));
      const cy = Math.max(42, Math.min((fx.h || 380) - 42, y));
      fx.popups.push({ x: cx, y: cy, text, col: col || "#FEF08A", life: 1 });
    }

    function spawnDocConfetti(count) {
      const cols = ["#F43F5E", "#FACC15", "#22C55E", "#38BDF8", "#A855F7", "#EC4899"];
      for (let i = 0; i < (count || 56); i++) {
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
      if (helpers.soundOn && helpers.soundOn()) {
        if (p.mp3) helpers.playUrl(p.mp3, true);
        else playAnimalSynth(true, p.id);
      }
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

    function showToolPropOnBody(kind, label, xPct, yPct, ms) {
      const stamp = performance.now();
      activeToolProp = { kind, label, x: xPct, y: yPct, stamp };
      updateClinicStage();
      pushTimer(() => {
        if (activeToolProp && activeToolProp.stamp === stamp) {
          activeToolProp = null;
          const propEl = container.querySelector("#kw-doc-active-prop");
          if (propEl) propEl.remove();
        }
      }, ms || 720);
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

      // 1. Live Wall ECG Oscilloscope Monitor (60fps xanh phát sáng, KHÔNG BAO GIỜ NHÁY!)
      if (fx.ecgCtx && fx.ecgCv) {
        const ec = fx.ecgCtx, ew = fx.ecgCv.width, eh = fx.ecgCv.height;
        fx.ecgPhase = (fx.ecgPhase + (stepIdx === 1 ? 0.16 : 0.085)) % (Math.PI * 2);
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
        ec.strokeStyle = "rgba(52, 211, 153, 0.14)";
        ec.lineWidth = 1;
        for (let gx = 0; gx < ew; gx += 16) { ec.beginPath(); ec.moveTo(gx, 0); ec.lineTo(gx, eh); ec.stroke(); }
        for (let gy = 0; gy < eh; gy += 12) { ec.beginPath(); ec.moveTo(0, gy); ec.lineTo(ew, gy); ec.stroke(); }
        ec.save();
        ec.strokeStyle = cured ? "#4ADE80" : (stepIdx === 1 ? "#F43F5E" : "#34D399");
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

      // X-Ray horizontal cyan laser sweep on Step 3 (xray)
      if (!cured && DOC_STEPS[stepIdx] && DOC_STEPS[stepIdx].key === "xray") {
        fx.xrayY = (fx.xrayY + 2.3) % Math.max(120, fx.h);
        const grad = ctx.createLinearGradient(0, fx.xrayY - 26, 0, fx.xrayY + 26);
        grad.addColorStop(0, "rgba(56, 189, 248, 0)");
        grad.addColorStop(0.5, "rgba(56, 189, 248, 0.34)");
        grad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, fx.xrayY - 26, fx.w, 52);
        ctx.strokeStyle = "rgba(186, 230, 253, 0.82)";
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

      // Expanding rings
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

      // Particles (stars, snow crystals, hearts)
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
      cleanDragGhost();
      patIdx = idx % PATIENTS.length;
      const p = PATIENTS[patIdx];
      stepIdx = 0;
      cured = false;
      stepTransitioning = false;
      tempStage = 0;
      iceCount = 0;
      curTemp = p.fever;
      heartCount = 0;
      bpmVal = 114;
      syrupCount = 0;
      activeToolProp = null;
      activeBubble = `${p.ico} Bác sĩ ơi, ${p.vi} ${p.problem}!`;
      germs = [
        { x: 26, y: 28, alive: true, c: "#22C55E" },
        { x: 72, y: 26, alive: true, c: "#A855F7" },
        { x: 24, y: 62, alive: true, c: "#F59E0B" },
        { x: 74, y: 58, alive: true, c: "#EF4444" },
        { x: 50, y: 44, alive: true, c: "#10B981" }
      ];
      ouchies = [
        { x: 34, y: 54, healed: false },
        { x: 66, y: 46, healed: false },
        { x: 50, y: 72, healed: false }
      ];
      fx.particles.length = 0; fx.rings.length = 0; fx.lasers.length = 0; fx.popups.length = 0; fx.confetti.length = 0;
      renderShell();
      playViVoice(helpers, DOC_STEPS[0].clip, true);
    }

    function advanceStep() {
      stepTransitioning = false;
      activeToolProp = null;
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
        updateClinicStage();
        pushTimer(() => playPatientCry(), 520);
        pushTimer(() => { if (alive) playViVoice(helpers, "doc_cured", false); }, 1650);
      } else {
        if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, stepIdx + 1);
        else playSnapSfx(helpers.soundOn());
        playViVoice(helpers, DOC_STEPS[stepIdx].clip, true);
        updateClinicStage();
      }
    }

    function updateWallMonitor() {
      const hp = healthPct();
      const signCount = container.querySelector("#kw-doc-cured-cnt");
      if (signCount) signCount.textContent = `${curedSet.size}/${PATIENTS.length}`;
      const hpText = container.querySelector("#kw-doc-hp-val");
      if (hpText) hpText.textContent = `${hp}%`;
      const hpBar = container.querySelector("#kw-doc-hp-bar");
      if (hpBar) hpBar.style.width = `${hp}%`;
      const tempNum = container.querySelector("#kw-doc-temp-num");
      if (tempNum) {
        tempNum.textContent = `${curTemp.toFixed(1)}°C`;
        tempNum.className = curTemp > 37.5 ? "is-hot" : "is-ok";
      }
      const bpmNum = container.querySelector("#kw-doc-bpm-num");
      if (bpmNum) bpmNum.textContent = `${bpmVal}`;
      const stepper = container.querySelector("#kw-doc-stepper");
      if (stepper) stepper.innerHTML = buildStepperHtml();
    }

    function buildStepperHtml() {
      return DOC_STEPS.map((s, i) => {
        const isDone = i < stepIdx || cured;
        const isCur = i === stepIdx && !cured;
        return `<span class="kw-doc-st-dot${isDone ? " is-done" : ""}${isCur ? " is-cur" : ""}" title="${s.vi}">${isDone ? "✓" : (i + 1)}</span>`;
      }).join('<span class="kw-doc-st-line"></span>');
    }

    function buildToolsHtml() {
      return DOC_STEPS.map((s, i) => {
        const isDone = i < stepIdx || cured;
        const isCur = i === stepIdx && !cured;
        const isLocked = i > stepIdx && !cured;
        const svgKey = (s.key === "temp" && isCur && tempStage === 1) ? "ice" : s.key;
        const title = (s.key === "temp" && isCur && tempStage === 1) ? "Túi đá hạ sốt" : s.vi;
        const sub = isDone ? "Hoàn tất ✓"
          : isCur ? (s.key === "temp" && tempStage === 1 ? `Chườm trán (${iceCount}/2)` : "Kéo hoặc chạm!")
          : `Bước ${i + 1}`;
        return `<button class="kw-doc-tool${isCur ? " is-cur" : ""}${isDone ? " is-done" : ""}${isLocked ? " is-locked" : ""}" data-act="use-tool" data-i="${i}" data-svg="${svgKey}">
          <span class="kw-dt-ico">${isDone ? DOC_TOOL_SVGS.done : DOC_TOOL_SVGS[svgKey]}</span>
          <span class="kw-dt-txt"><b>${title}</b><small>${sub}</small></span>
        </button>`;
      }).join("");
    }

    function buildDynamicBodyHtml() {
      const p = PATIENTS[patIdx];
      const st = DOC_STEPS[Math.min(stepIdx, DOC_STEPS.length - 1)];
      const isFever = !cured && stepIdx === 0 && iceCount < 2;
      const isXray = !cured && st.key === "xray";
      const showBandAids = (!cured && st.key === "bandaid") || (!cured && st.key === "syrup") || cured;

      // Vòng tròn mục tiêu phát sáng + bàn tay chỉ dẫn 👆 ngay ĐÚNG vị trí trên cơ thể bạn thú!
      let hotspotHtml = "";
      if (!cured && !stepTransitioning) {
        if (st.key === "temp" && tempStage === 0) {
          hotspotHtml = `<button class="kw-doc-hotspot is-red" style="left:50%;top:20%" data-act="action-step" aria-label="Đo nhiệt độ ở trán">
            <span class="kw-doc-hs-ring"></span>
            <span class="kw-doc-hs-hand">👆</span>
            <span class="kw-doc-hs-tag">Đo trán</span>
          </button>`;
        } else if (st.key === "temp" && tempStage === 1) {
          hotspotHtml = `<button class="kw-doc-hotspot is-cyan" style="left:50%;top:20%" data-act="action-step" aria-label="Chườm túi đá hạ sốt">
            <span class="kw-doc-hs-ring"></span>
            <span class="kw-doc-hs-hand">👆</span>
            <span class="kw-doc-hs-tag">Chườm mát ${iceCount}/2</span>
          </button>`;
        } else if (st.key === "heart") {
          hotspotHtml = `<button class="kw-doc-hotspot is-pink" style="left:50%;top:55%" data-act="action-step" aria-label="Đặt ống nghe lên ngực">
            <span class="kw-doc-hs-ring"></span>
            <span class="kw-doc-hs-hand">👆</span>
            <span class="kw-doc-hs-tag">Nghe tim ${heartCount}/3</span>
          </button>`;
        } else if (st.key === "syrup") {
          hotspotHtml = `<button class="kw-doc-hotspot is-berry" style="left:50%;top:42%" data-act="action-step" aria-label="Cho uống si-rô dâu">
            <span class="kw-doc-hs-ring"></span>
            <span class="kw-doc-hs-hand">👆</span>
            <span class="kw-doc-hs-tag">Uống si-rô ${syrupCount}/3</span>
          </button>`;
        }
      }

      // Vi khuẩn SVG hoạt hình có mắt cực sinh động ở Bước 3 (X-Quang)
      const firstAliveGermIdx = germs.findIndex((g) => g.alive);
      const germsHtml = isXray ? germs.map((g, i) => g.alive
        ? `<button class="kw-germ" style="left:${g.x}%;top:${g.y}%" data-act="zap-germ" data-i="${i}" aria-label="Diệt vi khuẩn">
            ${makeGermSvg(g.c)}
            ${i === firstAliveGermIdx ? `<span class="kw-doc-mini-hand">👆</span>` : ""}
          </button>`
        : ""
      ).join("") : "";

      // Vết trầy / Băng cá nhân ngôi sao SVG (giữ nguyên băng đã dán để bé thấy thành quả!)
      const firstUnhealedIdx = ouchies.findIndex((o) => !o.healed);
      const ouchHtml = showBandAids ? ouchies.map((o, i) => {
        if (st.key !== "bandaid" && !o.healed) return "";
        const clickable = (!cured && st.key === "bandaid" && !o.healed);
        return `<button class="kw-ouch${o.healed ? " is-healed" : ""}" style="left:${o.x}%;top:${o.y}%" ${clickable ? `data-act="heal-ouch" data-i="${i}"` : `disabled`} aria-label="${o.healed ? "Đã dán băng" : "Dán băng ngôi sao"}">
          ${makeWoundSvg(o.healed)}
          ${clickable && i === firstUnhealedIdx ? `<span class="kw-doc-mini-hand">👆</span>` : ""}
        </button>`;
      }).join("") : "";

      // Dụng cụ 3D SVG đang áp trực tiếp lên người bệnh nhân!
      const toolPropHtml = activeToolProp
        ? `<div id="kw-doc-active-prop" class="kw-doc-prop is-prop-${activeToolProp.kind}" style="left:${activeToolProp.x}%;top:${activeToolProp.y}%">
            <span class="kw-doc-prop-svg">${DOC_TOOL_SVGS[activeToolProp.kind] || ""}</span>
            <span class="kw-doc-prop-lbl">${activeToolProp.label}</span>
          </div>`
        : "";

      // Banner hướng dẫn rõ ràng từng thao tác
      let guideBanner = "";
      if (cured) {
        guideBanner = `🎉 Bác sĩ xuất sắc! Bạn ${helpers.esc(p.vi)} đã khỏe mạnh 100%!`;
      } else if (st.key === "temp" && tempStage === 0) {
        guideBanner = `Bước 1/5 · Đo nhiệt độ: Chạm vào vòng đỏ trên trán ${helpers.esc(p.vi)} (hoặc kéo Nhiệt Kế vào)!`;
      } else if (st.key === "temp" && tempStage === 1) {
        guideBanner = `Bước 1/5 · Hạ sốt (${iceCount}/2): Chạm vòng xanh trên trán để chườm Túi Đá Mát!`;
      } else {
        guideBanner = `Bước ${stepIdx + 1}/5 · ${st.vi}: ${st.hint}`;
      }

      // Nút hành động lớn bên dưới (100% bước nào cũng hoạt động, không bao giờ có nút chết!)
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
      } else if (st.key === "temp" && tempStage === 0) {
        ctaHtml = `<button class="kw-doc-cta is-red" data-act="action-step">⚡ Đặt Nhiệt Kế lên trán ${helpers.esc(p.vi)}!</button>`;
      } else if (st.key === "temp" && tempStage === 1) {
        ctaHtml = `<button class="kw-doc-cta is-cyan" data-act="action-step">❄️ Chườm Túi Đá Mát hạ sốt (${iceCount}/2)</button>`;
      } else if (st.key === "heart") {
        ctaHtml = `<button class="kw-doc-cta is-pink" data-act="action-step">💓 Đặt Ống Nghe lên ngực (${heartCount}/3)</button>`;
      } else if (st.key === "xray") {
        const left = germs.filter((g) => g.alive).length;
        ctaHtml = `<button class="kw-doc-cta is-cyan" data-act="action-step">⚡ Bắn tia Laser diệt vi khuẩn (còn ${left} con)</button>`;
      } else if (st.key === "bandaid") {
        const left = ouchies.filter((o) => !o.healed).length;
        ctaHtml = `<button class="kw-doc-cta is-amber" data-act="action-step">⭐ Sát khuẩn & Dán băng ngôi sao (còn ${left} vết)</button>`;
      } else if (st.key === "syrup") {
        ctaHtml = `<button class="kw-doc-cta is-berry" data-act="action-step">🍓 Cho uống Si-rô Vitamin Dâu (${syrupCount}/3)</button>`;
      }

      return `
        <div class="kw-doc-banner">${guideBanner}</div>

        <div class="kw-doc-bed-area">
          <div id="kw-doc-bubble" class="kw-doc-bubble">${helpers.esc(activeBubble)}</div>
          <div class="kw-doc-patient${isFever ? " is-fever-shiver" : ""}${isXray ? " is-xray-scan" : ""}${cured ? " is-cured" : ""}" id="kw-doc-patient" data-act="${cured ? "pat-cry" : "patient-tap"}">
            <img src="${helpers.assetUrl(p.img)}" alt="${helpers.esc(p.vi)}">
            ${isFever ? `<span class="kw-doc-sym is-sweat">💧</span><span class="kw-doc-sym is-hotface">🔥</span>` : ""}
            ${cured ? `<span class="kw-doc-crown">👑✨</span>` : ""}
            ${hotspotHtml}
            ${toolPropHtml}
            ${germsHtml}
            ${ouchHtml}
          </div>
          <div class="kw-doc-bed-cushion"></div>
        </div>

        <div class="kw-doc-foot">${ctaHtml}</div>
      `;
    }

    function bindToolDrag() {
      container.querySelectorAll(".kw-doc-tool.is-cur").forEach((toolEl) => {
        let dragging = false;
        let sx = 0, sy = 0;
        let moved = false;

        toolEl.onpointerdown = (ev) => {
          if (cured || stepTransitioning) return;
          if (A && A.unlock) A.unlock();
          dragging = true;
          moved = false;
          sx = ev.clientX; sy = ev.clientY;
          toolEl.setPointerCapture && toolEl.setPointerCapture(ev.pointerId);
        };
        toolEl.onpointermove = (ev) => {
          if (!dragging) return;
          if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 10) return;
          if (!moved) {
            moved = true;
            cleanDragGhost();
            dragGhost = document.createElement("div");
            dragGhost.className = "kw-doc-drag-ghost";
            dragGhost.innerHTML = DOC_TOOL_SVGS[toolEl.dataset.svg || "temp"] || "";
            document.body.appendChild(dragGhost);
          }
          if (dragGhost) {
            dragGhost.style.left = ev.clientX + "px";
            dragGhost.style.top = ev.clientY + "px";
          }
          const patEl = container.querySelector("#kw-doc-patient");
          if (patEl) {
            const r = patEl.getBoundingClientRect();
            const over = ev.clientX >= r.left - 24 && ev.clientX <= r.right + 24 && ev.clientY >= r.top - 24 && ev.clientY <= r.bottom + 24;
            patEl.classList.toggle("is-drop-ready", over);
          }
        };
        toolEl.onpointerup = (ev) => {
          if (!dragging) return;
          dragging = false;
          const wasMoved = moved;
          cleanDragGhost();
          const patEl = container.querySelector("#kw-doc-patient");
          if (patEl) patEl.classList.remove("is-drop-ready");
          if (wasMoved && patEl) {
            justDraggedUntil = performance.now() + 260;
            const r = patEl.getBoundingClientRect();
            if (ev.clientX >= r.left - 34 && ev.clientX <= r.right + 34 && ev.clientY >= r.top - 34 && ev.clientY <= r.bottom + 34) {
              performCurrentStepAction();
            }
          }
        };
        toolEl.onpointercancel = () => {
          dragging = false;
          cleanDragGhost();
          const patEl = container.querySelector("#kw-doc-patient");
          if (patEl) patEl.classList.remove("is-drop-ready");
        };
      });
    }

    function updateClinicStage() {
      const toolsEl = container.querySelector("#kw-doc-tools");
      if (toolsEl) {
        toolsEl.innerHTML = buildToolsHtml();
        bindToolDrag();
      }
      const bodyEl = container.querySelector("#kw-doc-dynamic-body");
      if (bodyEl) bodyEl.innerHTML = buildDynamicBodyHtml();
      updateWallMonitor();
      container.querySelectorAll("[data-act='pick-pat']").forEach((b) => {
        const i = Number(b.dataset.i);
        b.classList.toggle("is-active", i === patIdx);
        b.classList.toggle("is-cured-pill", curedSet.has(PATIENTS[i].id));
        const pt = PATIENTS[i];
        b.textContent = `${pt.ico} ${pt.vi}${curedSet.has(pt.id) ? " ✅" : ""}`;
      });
    }

    function renderShell() {
      const rm = DOC_ROOMS[roomIdx];
      const hp = healthPct();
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
            <div class="kw-doc-room-inner">
              <div class="kw-doc-wall-bar">
                <div class="kw-doc-sign">✚ PHÒNG KHÁM NHÍ · <b id="kw-doc-cured-cnt">${curedSet.size}/${PATIENTS.length}</b></div>
                <div class="kw-doc-stepper" id="kw-doc-stepper">${buildStepperHtml()}</div>
                <div class="kw-doc-health-wrap">
                  <span>❤️ <b id="kw-doc-hp-val">${hp}%</b></span>
                  <div class="kw-doc-health-track"><i id="kw-doc-hp-bar" style="width:${hp}%"></i></div>
                </div>
                <div class="kw-doc-monitor">
                  <canvas id="kw-doc-ecg" width="122" height="34"></canvas>
                  <div class="kw-doc-mon-nums">
                    <span id="kw-doc-temp-num" class="${curTemp > 37.5 ? "is-hot" : "is-ok"}">${curTemp.toFixed(1)}°C</span>
                    <span>💓 <b id="kw-doc-bpm-num">${bpmVal}</b></span>
                  </div>
                </div>
              </div>
              <div id="kw-doc-toast" class="kw-doc-toast"></div>
              <div class="kw-doc-dynamic-body" id="kw-doc-dynamic-body">${buildDynamicBodyHtml()}</div>
            </div>
            <canvas id="kw-doc-fx" class="kw-doc-fx"></canvas>
          </div>
        </div>
      </div>`;
      fx.canvas = null;
      fx.ecgCv = null;
      syncCanvases();
      bindToolDrag();
    }

    function zapGermByIndex(gi, btnEl) {
      if (cured || stepTransitioning) return;
      if (!germs[gi] || !germs[gi].alive) return;
      germs[gi].alive = false;
      if (A && A.sfxJewelBolt && helpers.soundOn()) A.sfxJewelBolt(true);
      else playZapSfx(helpers.soundOn());
      if (helpers.soundOn()) helpers.playUrl(SFX("bubble_pop"), true);

      const roomEl = container.querySelector(".kw-doc-room");
      let gx = (fx.w || 520) * 0.5, gy = (fx.h || 380) * 0.48;
      if (roomEl && btnEl) {
        const rr = roomEl.getBoundingClientRect();
        const br = btnEl.getBoundingClientRect();
        gx = br.left - rr.left + br.width / 2;
        gy = br.top - rr.top + br.height / 2;
      }
      fx.lasers.push({ x1: (fx.w || 520) * 0.5, y1: 22, x2: gx, y2: gy, life: 1 });
      spawnDocParticles(gx, gy, germs[gi].c, "star", 18);
      spawnDocRing(gx, gy, "#38BDF8", 72);
      spawnDocPopup(gx, gy - 14, "⚡ DIỆT SẠCH!", "#7DD3FC");

      const left = germs.filter((g) => g.alive).length;
      activeBubble = left === 0 ? "✨ Tuyệt vời! Không còn 1 con vi khuẩn nào!" : `⚡ Bắn trúng rồi! Còn ${left} bạn vi khuẩn nữa!`;
      if (left === 0) {
        stepTransitioning = true;
        updateClinicStage();
        pushTimer(() => { if (alive && stepIdx === 2) advanceStep(); }, 620);
      } else {
        updateClinicStage();
      }
    }

    function healOuchByIndex(oi, btnEl) {
      if (cured || stepTransitioning) return;
      if (!ouchies[oi] || ouchies[oi].healed) return;
      ouchies[oi].healed = true;
      if (helpers.soundOn()) helpers.playUrl(SFX("bocbanggac"), true);
      if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, ouchies.filter((o) => o.healed).length);

      const roomEl = container.querySelector(".kw-doc-room");
      let ox = (fx.w || 520) * 0.5, oy = (fx.h || 380) * 0.54;
      if (roomEl && btnEl) {
        const rr = roomEl.getBoundingClientRect();
        const br = btnEl.getBoundingClientRect();
        ox = br.left - rr.left + br.width / 2;
        oy = br.top - rr.top + br.height / 2;
      }
      spawnDocParticles(ox, oy, "#FACC15", "star", 16);
      spawnDocRing(ox, oy, "#FEF08A", 68);
      spawnDocPopup(ox, oy - 16, "⭐ ÊM QUÁ!", "#FEF08A");

      const left = ouchies.filter((o) => !o.healed).length;
      activeBubble = left === 0 ? "⭐ Đã dán đủ 3 băng ngôi sao dễ thương!" : `⭐ Êm rồi! Còn ${left} vết đau nữa thôi!`;
      if (left === 0) {
        stepTransitioning = true;
        updateClinicStage();
        pushTimer(() => { if (alive && stepIdx === 3) advanceStep(); }, 650);
      } else {
        updateClinicStage();
      }
    }

    function performCurrentStepAction() {
      if (cured || stepTransitioning) return;
      const st = DOC_STEPS[Math.min(stepIdx, DOC_STEPS.length - 1)];
      const cx = (fx.w || 520) * 0.5;
      const cy = (fx.h || 380) * 0.48;

      if (st.key === "temp" && tempStage === 0) {
        tempStage = 1;
        activeBubble = `🔥 Trán nóng ${curTemp.toFixed(1)}°C rồi! Chạm trán chườm Túi Đá Mát ngay nhé!`;
        if (A && A.sfxJewelSelect && helpers.soundOn()) A.sfxJewelSelect(true);
        else playSnapSfx(helpers.soundOn());
        spawnDocRing(cx, cy - 42, "#EF4444", 78);
        spawnDocPopup(cx, cy - 10, `${curTemp.toFixed(1)}°C SỐT!`, "#FCA5A5");
        showToolPropOnBody("temp", `${curTemp.toFixed(1)}°C`, 68, 18, 920);
      } else if (st.key === "temp" && tempStage === 1 && iceCount < 2) {
        iceCount += 1;
        curTemp = iceCount >= 2 ? 36.6 : +((PATIENTS[patIdx].fever + 36.6) / 2).toFixed(1);
        activeBubble = iceCount >= 2
          ? "❄️ Mát lạnh quá! Trán đã hết sốt (36.6°C)!"
          : `❄️ Dễ chịu quá! Nhiệt độ giảm còn ${curTemp.toFixed(1)}°C — chườm thêm 1 lần nữa!`;
        if (A && A.sfxJewelIce && helpers.soundOn()) A.sfxJewelIce(true);
        else playSnapSfx(helpers.soundOn());
        spawnDocParticles(cx, cy - 42, "#BAE6FD", "snow", 18);
        spawnDocRing(cx, cy - 42, "#38BDF8", 88);
        spawnDocPopup(cx, cy - 12, iceCount >= 2 ? "❄️ HẾT SỐT 36.6°C!" : `❄️ ${curTemp.toFixed(1)}°C`, "#BAE6FD");
        if (iceCount >= 2) {
          stepTransitioning = true;
          showToolPropOnBody("ice", "36.6°C ✅", 50, 14, 720);
          pushTimer(() => { if (alive && stepIdx === 0) advanceStep(); }, 740);
        } else {
          showToolPropOnBody("ice", `${curTemp.toFixed(1)}°C`, 50, 14, 650);
        }
      } else if (st.key === "heart" && heartCount < 3) {
        heartCount += 1;
        bpmVal = Math.max(84, bpmVal - 10);
        fx.ecgSpike = 1;
        activeBubble = heartCount >= 3
          ? "💓 Tim đập đều 84 nhịp/phút — rất khỏe mạnh!"
          : `💓 Thình thịch! Đang nghe nhịp tim (${heartCount}/3)...`;
        playHeartbeatSfx(helpers.soundOn());
        spawnDocParticles(cx, cy + 6, "#FB7185", "heart", 12);
        spawnDocRing(cx, cy + 6, "#F43F5E", 92);
        spawnDocPopup(cx, cy - 26, `💓 ${bpmVal} BPM`, "#FDA4AF");
        if (heartCount >= 3) {
          stepTransitioning = true;
          showToolPropOnBody("heart", `${bpmVal} BPM ✅`, 56, 56, 700);
          pushTimer(() => { if (alive && stepIdx === 1) advanceStep(); }, 720);
        } else {
          showToolPropOnBody("heart", `${bpmVal} BPM`, 56, 56, 560);
        }
      } else if (st.key === "xray") {
        // Không bao giờ để nút bị "chết"! Tự động bắn laser vào con vi khuẩn tiếp theo!
        const nextIdx = germs.findIndex((g) => g.alive);
        if (nextIdx >= 0) {
          const gBtn = container.querySelector(`.kw-germ[data-i="${nextIdx}"]`);
          zapGermByIndex(nextIdx, gBtn);
        }
      } else if (st.key === "bandaid") {
        // Tự động dán băng ngôi sao vào vết thương tiếp theo!
        const nextIdx = ouchies.findIndex((o) => !o.healed);
        if (nextIdx >= 0) {
          const oBtn = container.querySelector(`.kw-ouch[data-i="${nextIdx}"]`);
          healOuchByIndex(nextIdx, oBtn);
        }
      } else if (st.key === "syrup" && syrupCount < 3) {
        syrupCount += 1;
        activeBubble = syrupCount >= 3
          ? "🍓 Ngon tuyệt vời! Tràn đầy năng lượng Vitamin!"
          : `🍓 Chẹp chẹp! Si-rô dâu ngọt quá (${syrupCount}/3)!`;
        if (helpers.soundOn()) helpers.playUrl(SFX("eat1"), true);
        if (A && A.sfxJewelMatch && helpers.soundOn()) A.sfxJewelMatch(true, syrupCount + 1);
        spawnDocParticles(cx, cy - 8, "#EC4899", "heart", 14);
        spawnDocRing(cx, cy - 8, "#F472B6", 88);
        spawnDocPopup(cx, cy - 34, syrupCount >= 3 ? "🍓 ĐẦY VITAMIN!" : `🍓 +${syrupCount}/3`, "#FBCFE8");
        if (syrupCount >= 3) {
          stepTransitioning = true;
          showToolPropOnBody("syrup", "100% 🌟", 64, 42, 700);
          pushTimer(() => { if (alive && stepIdx === 4) advanceStep(); }, 720);
        } else {
          showToolPropOnBody("syrup", `Ngon quá! ${syrupCount}/3`, 64, 42, 560);
        }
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
      if (act === "say-step") {
        playViVoice(helpers, cured ? "doc_cured" : st.clip, false);
        showClinicToast(cured ? "🎉 Bạn thú đã khỏe 100% rồi!" : `🔊 Bước ${stepIdx + 1}: ${st.hint}`, "ok");
        return;
      }
      if (act === "use-tool") {
        if (performance.now() < justDraggedUntil) return;
        const ti = Number(btn.dataset.i) || 0;
        if (cured) {
          showClinicToast("🎉 Bạn thú đã khỏe 100%! Hãy khám bạn tiếp theo nhé!", "ok");
          return;
        }
        if (ti === stepIdx) {
          performCurrentStepAction();
        } else if (ti < stepIdx) {
          if (A && A.sfxJewelSelect && helpers.soundOn()) A.sfxJewelSelect(true);
          showClinicToast(`✅ Bước ${ti + 1} (${DOC_STEPS[ti].vi}) đã xong! Làm Bước ${stepIdx + 1} nhé!`, "ok");
        } else {
          if (A && A.sfxJewelBad && helpers.soundOn()) A.sfxJewelBad(true);
          showClinicToast(`👉 Làm Bước ${stepIdx + 1}: ${st.vi} trước nha bác sĩ!`, "warn");
          playViVoice(helpers, st.clip, false);
          const curTool = container.querySelector(".kw-doc-tool.is-cur");
          if (curTool) { curTool.classList.add("is-shake"); setTimeout(() => curTool.classList.remove("is-shake"), 420); }
        }
        return;
      }
      if (act === "action-step") {
        performCurrentStepAction();
        return;
      }
      if (act === "patient-tap") {
        if (!cured) performCurrentStepAction();
        return;
      }
      if (act === "zap-germ" && !cured && st.key === "xray") {
        ev.stopPropagation();
        zapGermByIndex(Number(btn.dataset.i), btn);
        return;
      }
      if (act === "heal-ouch" && !cured && st.key === "bandaid") {
        ev.stopPropagation();
        healOuchByIndex(Number(btn.dataset.i), btn);
        return;
      }
    };

    SH.setCleanup(() => {
      alive = false;
      clearTimers();
      cleanDragGhost();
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
        playRealWorldSound(helpers, target.k);
        setTimeout(() => { if (alive && quizMode) playViVoice(helpers, "sw_" + target.k, true); }, 950);
      }, 2200);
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
        playRealWorldSound(helpers, target.k);
        setTimeout(() => { if (alive) playViVoice(helpers, "sw_" + target.k, false); }, 900);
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
            if (helpers.soundOn()) helpers.playUrl(REAL_MANMADE_MP3("Fireworks"), true);
            burstStars(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 22);
            SH.markLevelDone(helpers.activeId, "kids34_sound_world", `${w.id}_${it.k}`);
            helpers.playUrl(VI("praise_great"), false);
            setTimeout(() => { if (alive && quizMode) startQuizRound(); }, 1450);
          } else {
            quizWrong++;
            playOopsSfx(helpers.soundOn());
            btn.classList.add("is-shake");
            setTimeout(() => btn.classList.remove("is-shake"), 380);
            if (quizWrong >= 2) { quizHint = true; draw(); }
          }
        } else {
          playRealWorldSound(helpers, it.k);
          burstStars(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 16);
          SH.markLevelDone(helpers.activeId, "kids34_sound_world", `${w.id}_${it.k}`);
          setTimeout(() => { if (alive) playViVoice(helpers, "sw_" + it.k, false); }, 850);
          draw();
          setTimeout(() => { if (alive && activeKey === it.k) { activeKey = ""; draw(); } }, 1050);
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
        const imgEl = btn.querySelector("img");
        const src = (imgEl && imgEl.getAttribute("src") || "").toLowerCase();
        const animalMatch = Object.keys(SOUND_WORLD_REAL_MP3).find((k) => src.includes(k));
        if (animalMatch) playRealWorldSound(helpers, animalMatch);
        else playSnapSfx(helpers.soundOn());
        const rect = btn.getBoundingClientRect();
        const cRect = container.getBoundingClientRect();
        burstStars(container, rect.left - cRect.left + rect.width / 2, rect.top - cRect.top + rect.height / 2, 14);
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
