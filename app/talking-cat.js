/* =====================================================================
   KIDPlus — 🐱 NUÔI MÈO CƯNG TRONG NHÀ (MY TALKING CAT · 5 PHÒNG · 60FPS)
   - Trêu mèo (vuốt đầu gừ gừ · cù lét bụng cười lăn · bấm đuôi/chân nhảy tưng)
   - Nhại lời thật qua Micro (biến giọng cao dễ thương kiểu Talking Tom + fallback vui)
   - Hát nhạc & nhảy múa với ánh đèn sân khấu
   - Cho ăn 8 món ngon · Đi vệ sinh & xả nước · Tắm bọt xà phòng · Ngủ tắt đèn
   - Tủ đồ: 4 màu mèo + 5 bộ quần áo mặc thật + 5 phụ kiện mũ/kính/nơ!
   ===================================================================== */
(function () {
  "use strict";

  const G = window.KIDPLUS_KIDS34_GAMES;
  const S = window.KIDPLUS_KIDS34_SHARED;
  if (!G || !S) return;

  const PET_STORE_KEY = "kidplus_pet_cat_v1";
  const FIMG = (f) => `/content/flashcards/tu-lieu/images/topics/Foods/${f}.svg`;
  const FRIMG = (f) => `/content/flashcards/tu-lieu/images/topics/Fruits/${f}.svg`;

  const COATS = [
    { id: "orange", vi: "🧡 Mướp Cam",    fur: "#FB923C", light: "#FED7AA", belly: "#FFF7ED", ear: "#FDA4AF", stroke: "#9A3412", stripe: "#EA580C" },
    { id: "white",  vi: "🤍 Tuyết Trắng", fur: "#F8FAFC", light: "#FFFFFF", belly: "#F1F5F9", ear: "#FBCFE8", stroke: "#475569", stripe: "#CBD5E1" },
    { id: "gray",   vi: "🐱 Xám Tom",     fur: "#94A3B8", light: "#CBD5E1", belly: "#F1F5F9", ear: "#FDA4AF", stroke: "#334155", stripe: "#64748B" },
    { id: "pink",   vi: "🎀 Dâu Hồng",    fur: "#F472B6", light: "#FBCFE8", belly: "#FFF1F2", ear: "#FEF08A", stroke: "#9D174D", stripe: "#DB2777" },
    { id: "tuxedo", vi: "🐼 Mèo Tam Thể", fur: "#334155", light: "#64748B", belly: "#FFFFFF", ear: "#FBCFE8", stroke: "#0F172A", stripe: "#1E293B" },
    { id: "gold",   vi: "👑 Vàng Hoàng Gia", fur: "#FACC15", light: "#FEF08A", belly: "#FFFBEB", ear: "#FB7185", stroke: "#A16207", stripe: "#D97706" }
  ];

  const OUTFITS = [
    { id: "none",     vi: "🐾 Lông tự nhiên", icon: "🐾" },
    { id: "hero",     vi: "🦸 Áo Siêu Nhân",  icon: "🦸" },
    { id: "princess", vi: "👗 Váy Công Chúa", icon: "👗" },
    { id: "chef",     vi: "👨‍🍳 Áo Đầu Bếp",    icon: "👨‍🍳" },
    { id: "rainbow",  vi: "🌈 Áo Cầu Vồng",   icon: "🌈" }
  ];

  const HATS = [
    { id: "none",    vi: "✨ Không đội",  icon: "✨" },
    { id: "crown",   vi: "👑 Vương miện", icon: "👑" },
    { id: "glasses", vi: "🕶️ Kính râm",   icon: "🕶️" },
    { id: "bow",     vi: "🎀 Nơ đỏ xinh", icon: "🎀" },
    { id: "chefhat", vi: "🎩 Mũ đầu bếp", icon: "🎩" }
  ];

  const CAT_FOODS = [
    { id: "salmon",     vi: "Cá hồi",   img: FIMG("salmon"),        sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/salmon.mp3", boost: 26 },
    { id: "milk",       vi: "Sữa tươi", img: FIMG("milk"),          sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/milk.mp3",   boost: 22 },
    { id: "steak",      vi: "Bít tết",  img: "/app/ui/kitchen/steak_real.png?v=22.0",   sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/steak.mp3", boost: 30 },
    { id: "dimsum",     vi: "Dim Sum",  img: "/app/ui/kitchen/dimsum_real.png?v=22.0",  sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/dim sum.mp3", boost: 28 },
    { id: "boba",       vi: "Trà sữa",  img: "/app/ui/kitchen/boba_real.png?v=22.0",    sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/milk.mp3", boost: 24 },
    { id: "flan",       vi: "Bánh Flan",img: "/app/ui/kitchen/flan_real.png?v=22.0",    sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/caramel flan.mp3", boost: 24 },
    { id: "pizza",      vi: "Pizza",    img: "/app/ui/kitchen/pizza_real.png?v=15.2",   sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/pizza.mp3",  boost: 24 },
    { id: "sushi",      vi: "Sushi 3D", img: "/app/ui/kitchen/sushi_real.png?v=22.0",   sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/sushi.mp3",  boost: 24 },
    { id: "strawberry", vi: "Dâu tây",  img: FRIMG("strawberry"),   sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Fruits/strawberry.mp3", boost: 18 },
    { id: "cake",       vi: "Bánh kem", img: "/app/ui/kitchen/cake_real.png?v=15.2",    sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/birthday cake.mp3", boost: 22 },
    { id: "icecream",   vi: "Kem tươi", img: "/app/ui/kitchen/icecream_real.png?v=15.2",sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Foods/ice cream.mp3", boost: 20 },
    { id: "watermelon", vi: "Dưa hấu",  img: FRIMG("watermelon"),   sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Fruits/watermelon.mp3", boost: 18 }
  ];

  const ROOMS = [
    { id: "living", icon: "🏡", vi: "Chơi & Nhại",   en: "Play & Talk" },
    { id: "dining", icon: "🍽️", vi: "Cho ăn",        en: "Feed" },
    { id: "bath",   icon: "🚽", vi: "Vệ sinh & Tắm", en: "Potty & Bath" },
    { id: "bed",    icon: "🛏️", vi: "Ngủ ngoan",     en: "Sleep" },
    { id: "closet", icon: "👗", vi: "Quần áo",       en: "Dress Up" }
  ];

  function loadPet() {
    try {
      const raw = JSON.parse(localStorage.getItem(PET_STORE_KEY) || "{}");
      return {
        coat: raw.coat || "orange",
        outfit: raw.outfit || "hero",
        hat: raw.hat || "crown",
        hunger: Number.isFinite(raw.hunger) ? raw.hunger : 72,
        fun: Number.isFinite(raw.fun) ? raw.fun : 76,
        clean: Number.isFinite(raw.clean) ? raw.clean : 74,
        energy: Number.isFinite(raw.energy) ? raw.energy : 82
      };
    } catch (e) {
      return { coat: "orange", outfit: "hero", hat: "crown", hunger: 72, fun: 76, clean: 74, energy: 82 };
    }
  }
  function savePet(p) {
    try { localStorage.setItem(PET_STORE_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function setupHiDpi(cv, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    cv.width = Math.round(cssW * dpr);
    cv.height = Math.round(cssH * dpr);
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function mountTalkingCat(container, helpers) {
    S.cleanup();
    const W = 720, H = 430;
    const pet = loadPet();

    let room = "living";       // living | dining | bath | bed | closet
    let mood = "idle";         // idle | happy | laugh | jump | eat | sing | listen | mimic | potty | bath | sleep
    let moodUntil = 0;
    let lightOff = false;
    let soapBubbles = [];      // [{ x, y, r, ph }]
    let fxParticles = [];      // [{ x, y, vx, vy, txt, col, life }]
    let flyingFood = null;     // { img, x, y, tx, ty, t }
    let speechBubble = "";
    let speechUntil = 0;
    let propType = "";         // "" | "brush" | "ball" | "book" | "doctor" | "tidy"
    let propUntil = 0;
    let singInterval = 0;
    let needInterval = 0;
    let rafId = 0;
    let ctx = null;
    let alive = true;
    let micStream = null;
    let micRecorder = null;
    let micTimer = 0;
    let mimicAudioCtx = null;

    const foodImgs = new Map();
    CAT_FOODS.forEach((f) => { const im = new Image(); im.src = helpers.assetUrl(f.img); foodImgs.set(f.id, im); });

    function clampStat(v) { return Math.max(8, Math.min(100, Math.round(v))); }

    function sayCat(clip, bubbleTxt, registerCoach) {
      if (bubbleTxt) {
        speechBubble = bubbleTxt;
        speechUntil = performance.now() + 3400;
      }
      if (helpers.soundOn && !helpers.soundOn()) return;
      if (clip && helpers.lang !== "en") {
        const url = `/app/voices/vi/${clip}.mp3`;
        helpers.playUrl(url, false);
        if (registerCoach && window.KIDPLUS_VOICE_COACH) {
          window.KIDPLUS_VOICE_COACH.registerPrompt(() => {
            if (alive && helpers.soundOn && helpers.soundOn()) helpers.playUrl(url, false);
          });
        }
      }
    }

    function setMood(m, durationMs) {
      mood = m;
      moodUntil = durationMs > 0 ? performance.now() + durationMs : 0;
    }

    function burst(cx, cy, items, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.4 + Math.random() * 3.4;
        fxParticles.push({
          x: cx + (Math.random() - 0.5) * 40,
          y: cy + (Math.random() - 0.5) * 30,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1.6,
          txt: items[i % items.length],
          life: 1
        });
      }
    }

    function updateBarsUI() {
      const setBar = (id, val) => {
        const el = container.querySelector(`#tc-bar-${id}`);
        if (el) el.style.width = clampStat(val) + "%";
      };
      setBar("hunger", pet.hunger);
      setBar("fun", pet.fun);
      setBar("clean", pet.clean);
      setBar("energy", pet.energy);
      savePet(pet);
    }

    // ---- 🎵 MÈO HÁT NHẠC & NHẢY MÚA ----
    function stopSinging() {
      clearInterval(singInterval);
      singInterval = 0;
      if (mood === "sing") mood = "idle";
    }
    function startSinging() {
      stopSinging();
      lightOff = false;
      room = "living";
      setMood("sing", 5800);
      pet.fun = clampStat(pet.fun + 16);
      sayCat("cat_sing", "🎵 La lá la! Mèo con hát vui quá! 🎶");
      burst(W / 2, H * 0.45, ["🎵", "🎶", "⭐", "✨"], 14);
      const melody = ["c2", "e2", "g2", "g2", "a2", "g2", "e2", "d2", "c2", "d2", "e2", "g2", "e2", "c2"];
      let idx = 0;
      singInterval = setInterval(() => {
        if (!alive || mood !== "sing") { stopSinging(); return; }
        if (helpers.soundOn && helpers.soundOn() && S.playRichInstrumentNote) {
          S.playRichInstrumentNote(melody[idx % melody.length], "xylo", 0.34);
        }
        burst(W / 2 + (Math.random() - 0.5) * 140, H * 0.38, ["🎵", "🎶", "🌟"], 2);
        idx++;
      }, 380);
      drawUI();
    }

    // ---- 🎤 NHẠI LỜI THẬT QUA MICRO (BIẾN GIỌNG CAO DỄ THƯƠNG KIỂU TALKING TOM!) ----
    function stopMic() {
      clearTimeout(micTimer);
      try { if (micRecorder && micRecorder.state !== "inactive") micRecorder.stop(); } catch (e) {}
      try { if (micStream) micStream.getTracks().forEach((tr) => tr.stop()); } catch (e) {}
      micStream = null;
      micRecorder = null;
    }

    async function startMimicVoice() {
      stopSinging();
      stopMic();
      lightOff = false;
      room = "living";

      const fallbackMimic = () => {
        setMood("mimic", 3600);
        pet.fun = clampStat(pet.fun + 12);
        updateBarsUI();
        sayCat("cat_mic_fallback", "🐱 Meo meo! Mèo con yêu bé lắm luôn! 💖");
        burst(W / 2, H * 0.42, ["💬", "💖", "✨"], 10);
      };

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        fallbackMimic();
        return;
      }

      try {
        setMood("listen", 4200);
        sayCat("cat_mic_listen", "👂 Bé nói đi, mèo đang vểnh tai nghe nè…");
        drawUI();

        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!alive) { stopMic(); return; }
        const chunks = [];
        micRecorder = new MediaRecorder(micStream);
        micRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
        micRecorder.onstop = async () => {
          try { if (micStream) micStream.getTracks().forEach((tr) => tr.stop()); } catch (e) {}
          micStream = null;
          if (!alive || !chunks.length) return;
          try {
            const blob = new Blob(chunks, { type: micRecorder.mimeType || "audio/webm" });
            const arrBuf = await blob.arrayBuffer();
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) { fallbackMimic(); return; }
            if (!mimicAudioCtx) mimicAudioCtx = new AudioCtx();
            if (mimicAudioCtx.state === "suspended") await mimicAudioCtx.resume();
            const decoded = await mimicAudioCtx.decodeAudioData(arrBuf.slice(0));
            const src = mimicAudioCtx.createBufferSource();
            src.buffer = decoded;
            src.playbackRate.value = 1.48; // Giọng mèo con cao vút siêu dễ thương!
            src.connect(mimicAudioCtx.destination);
            const durMs = Math.max(1200, Math.round((decoded.duration / 1.48) * 1000) + 250);
            setMood("mimic", durMs);
            speechBubble = "🐱 Meo meo… (Mèo đang nhại lại lời bé!) 🎤";
            speechUntil = performance.now() + durMs;
            pet.fun = clampStat(pet.fun + 15);
            updateBarsUI();
            burst(W / 2, H * 0.4, ["🎤", "🎵", "💖"], 12);
            src.start();
          } catch (err) {
            fallbackMimic();
          }
        };
        // Bắt đầu ghi sau 0.6s để tránh thu tiếng cô giáo
        setTimeout(() => {
          if (!alive || !micRecorder) return;
          try { micRecorder.start(); } catch (e) { fallbackMimic(); return; }
          micTimer = setTimeout(() => {
            try { if (micRecorder && micRecorder.state === "recording") micRecorder.stop(); } catch (e) {}
          }, 3200);
        }, 650);
      } catch (err) {
        fallbackMimic();
      }
    }

    // ---- 🍽️ CHO MÈO ĂN ----
    function feedCat(foodObj) {
      stopSinging();
      lightOff = false;
      const im = foodImgs.get(foodObj.id);
      flyingFood = { img: im, x: W * 0.22, y: H * 0.85, tx: W / 2, ty: H * 0.52, t: 0 };
      setMood("eat", 2400);
      pet.hunger = clampStat(pet.hunger + (foodObj.boost || 20));
      pet.fun = clampStat(pet.fun + 6);
      updateBarsUI();
      helpers.playUrl(S.SFX("Chewing"), true);
      if (window.KIDPLUS_ARCADE_AUDIO && window.KIDPLUS_ARCADE_AUDIO.sfxJewelMatch && helpers.soundOn()) {
        window.KIDPLUS_ARCADE_AUDIO.sfxJewelMatch(true, 3);
      }
      if (foodObj.sound && helpers.lang !== "en") {
        helpers.playUrl(foodObj.sound, false);
        setTimeout(() => { if (alive) sayCat("cat_eat", `😋 Nhăm nhăm! ${foodObj.vi} ngon tuyệt!`); }, 850);
      } else {
        sayCat("cat_eat", `😋 Nhăm nhăm! ${foodObj.vi} ngon tuyệt!`);
      }
      burst(W / 2, H * 0.48, ["😋", "💖", "⭐"], 12);
    }

    // ---- 🚽 ĐI VỆ SINH & TẮM BỌT ----
    function doPotty() {
      stopSinging();
      lightOff = false;
      room = "bath";
      setMood("potty", 3200);
      pet.clean = clampStat(pet.clean + 24);
      pet.fun = clampStat(pet.fun + 10);
      updateBarsUI();
      helpers.playUrl(S.SFX("rotnuoc"), true);
      sayCat("cat_potty", "🚽 Xong rồi! Xả nước sạch sẽ & rửa tay thơm tho! ✨");
      burst(W / 2, H * 0.55, ["💧", "✨", "🌟"], 14);
      drawUI();
    }
    function addSoap() {
      stopSinging();
      lightOff = false;
      room = "bath";
      setMood("bath", 2400);
      for (let i = 0; i < 14; i++) {
        soapBubbles.push({
          x: W / 2 + (Math.random() - 0.5) * 150,
          y: H * 0.54 + (Math.random() - 0.5) * 160,
          r: 10 + Math.random() * 14,
          ph: Math.random() * 6.28
        });
      }
      if (soapBubbles.length > 36) soapBubbles.splice(0, soapBubbles.length - 36);
      helpers.playUrl(S.SFX("bubble_pop"), true);
      speechBubble = "✨ Nhiều bọt xà phòng thơm quá! Bấm 🚿 Xả nước nhé!";
      speechUntil = performance.now() + 3000;
      pet.clean = clampStat(pet.clean + 12);
      updateBarsUI();
    }
    function rinseShower() {
      stopSinging();
      lightOff = false;
      room = "bath";
      soapBubbles = [];
      setMood("happy", 2600);
      pet.clean = 100;
      pet.fun = clampStat(pet.fun + 10);
      updateBarsUI();
      helpers.playUrl(S.SFX("xanuoc"), true);
      sayCat("cat_bath", "✨ Sạch bong sáng bóng thơm phức rồi! 🛁");
      burst(W / 2, H * 0.45, ["✨", "💧", "🌈", "⭐"], 18);
    }

    // ---- 6 TÌNH HUỐNG THÓI QUEN ĐỜI SỐNG HẰNG NGÀY ----
    function doBrushTeeth() {
      stopSinging(); lightOff = false; room = "bath";
      setMood("happy", 3400);
      propType = "brush"; propUntil = performance.now() + 3400;
      pet.clean = clampStat(pet.clean + 22);
      updateBarsUI();
      helpers.playUrl(S.SFX("star1"), true);
      sayCat("cat_brush", "🦷 Chải răng trắng bóng, không bị sâu răng nha! ✨");
      burst(W / 2, H * 0.45, ["🦷", "✨", "⭐"], 14);
    }
    function doWashHands() {
      stopSinging(); lightOff = false; room = "bath";
      setMood("bath", 3000);
      pet.clean = clampStat(pet.clean + 18);
      updateBarsUI();
      helpers.playUrl(S.SFX("rotnuoc"), true);
      sayCat("cat_wash", "🧼 Rửa tay xà phòng sạch khuẩn thật ngoan! 💧");
      burst(W / 2, H * 0.62, ["🧼", "💧", "✨"], 14);
    }
    function doDoctorCare() {
      stopSinging(); lightOff = false; room = "living";
      setMood("happy", 3400);
      propType = "doctor"; propUntil = performance.now() + 3400;
      pet.energy = clampStat(pet.energy + 18);
      pet.fun = clampStat(pet.fun + 12);
      updateBarsUI();
      helpers.playUrl(S.SFX("star2"), true);
      sayCat("cat_doctor", "💊 Hắt xì! Bé khám bệnh chăm mèo khỏe lại rồi! 💖");
      burst(W / 2, H * 0.46, ["💊", "💖", "✨"], 14);
    }
    function doPlayYarnBall() {
      stopSinging(); lightOff = false; room = "living";
      setMood("jump", 3000);
      propType = "ball"; propUntil = performance.now() + 3200;
      pet.fun = clampStat(pet.fun + 20);
      updateBarsUI();
      helpers.playUrl(S.SFX("bubble_pop"), true);
      sayCat("cat_ball", "🧶 Cuộn len lăn tròn! Mèo nhảy vồ bắt gọn! ⚽");
      burst(W / 2, H * 0.65, ["🧶", "⚽", "⭐"], 12);
    }
    function doReadBook() {
      stopSinging(); lightOff = false; room = "living";
      setMood("happy", 3400);
      propType = "book"; propUntil = performance.now() + 3400;
      pet.fun = clampStat(pet.fun + 16);
      updateBarsUI();
      helpers.playUrl(S.SFX("cards"), true);
      sayCat("cat_read", "📚 Bé và mèo cùng đọc truyện tranh thật ngoan nhé!");
      burst(W / 2, H * 0.48, ["📚", "💡", "⭐"], 10);
    }
    function doTidyToys() {
      stopSinging(); lightOff = false; room = "bed";
      setMood("happy", 3200);
      propType = "tidy"; propUntil = performance.now() + 3200;
      pet.clean = clampStat(pet.clean + 15);
      pet.fun = clampStat(pet.fun + 12);
      updateBarsUI();
      helpers.playUrl(S.SFX("star1"), true);
      sayCat("cat_tidy", "🧹 Cất đồ chơi vào hộp gọn gàng sạch đẹp quá! 🌟");
      burst(W / 2, H * 0.68, ["🧸", "📦", "✨", "⭐"], 14);
    }

    // ---- 🛏️ NGỦ & BẬT/TẮT ĐÈN ----
    function toggleSleepLight() {
      stopSinging();
      room = "bed";
      lightOff = !lightOff;
      if (lightOff) {
        setMood("sleep", 0);
        pet.energy = clampStat(pet.energy + 35);
        sayCat("cat_sleep", "🌙 Chúc mèo con ngủ ngon… Zzz 💤");
        if (helpers.soundOn && helpers.soundOn() && S.playRichInstrumentNote) {
          ["g2", "e2", "c2"].forEach((n, i) => setTimeout(() => { if (alive) S.playRichInstrumentNote(n, "piano", 0.55); }, i * 260));
        }
      } else {
        setMood("happy", 2400);
        sayCat("cat_wake", "☀️ Chào buổi sáng! Mèo con tỉnh táo rồi! ✨");
        burst(W / 2, H * 0.42, ["☀️", "⭐", "💖"], 12);
      }
      updateBarsUI();
      drawUI();
    }

    // ---- 👆 TƯƠNG TÁC TRỰC TIẾP LÊN CƠ THỂ MÈO ----
    function pokeCatAt(px, py) {
      if (room === "bath" && soapBubbles.length > 0 && Math.hypot(px - W / 2, py - H * 0.56) < 120) {
        addSoap();
        return;
      }
      if (lightOff) { toggleSleepLight(); return; }
      const dx = px - W / 2;
      const dyHead = py - (H * 0.42);
      const dyBelly = py - (H * 0.67);

      if (Math.hypot(dx, dyHead) < 88) {
        // Vuốt đầu / tai -> gừ gừ siêu êm!
        setMood("happy", 2200);
        pet.fun = clampStat(pet.fun + 10);
        updateBarsUI();
        helpers.playUrl("/content/amnhac/tu-lieu/sounds/effect/music/animals/cat.mp3", true);
        helpers.playUrl(S.SFX("star1"), true);
        sayCat("cat_pet", "🥰 Meo meo… Bé vuốt đầu mèo thích quá đi! 💖");
        burst(px, py, ["💖", "💕", "✨"], 10);
      } else if (Math.hypot(dx, dyBelly) < 76) {
        // Cù lét bụng -> cười khúc khích lăn lộn!
        setMood("laugh", 2500);
        pet.fun = clampStat(pet.fun + 14);
        updateBarsUI();
        helpers.playUrl(S.SFX("star2"), true);
        sayCat("cat_tickle", "😆 Hi hi hi! Nhột quá bé ơi, cù lét hoài à!");
        burst(px, py, ["😆", "⭐", "✨"], 12);
      } else if (Math.hypot(dx, py - H * 0.62) < 165) {
        // Bấm đuôi / chân -> nhảy giật mình siêu buồn cười!
        setMood("jump", 1800);
        pet.fun = clampStat(pet.fun + 10);
        updateBarsUI();
        helpers.playUrl(S.SFX("bubble_pop"), true);
        sayCat("cat_poke", "🙀 Á meo! Giật cả mình rồi bé ơi! Haha!");
        burst(px, py, ["❗", "🐾", "💫"], 10);
      }
    }

    // =====================================================================
    // VẼ 5 CĂN PHÒNG & CHÚ MÈO HOẠT HÌNH 3D MẶC QUẦN ÁO THẬT (60FPS!)
    // =====================================================================
    function drawRoomBg(tSec) {
      if (room === "dining") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#FEF3C7"); g.addColorStop(0.68, "#FFEDD5"); g.addColorStop(0.68, "#FDBA74"); g.addColorStop(1, "#EA580C");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        // Bàn ăn gỗ ấm cúng phía trước
        ctx.fillStyle = "#B45309"; ctx.beginPath(); ctx.roundRect(80, H * 0.78, W - 160, 76, 22); ctx.fill();
        ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.roundRect(88, H * 0.78, W - 176, 18, 10); ctx.fill();
        // Kệ bếp nhỏ phía sau
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(50, 48, 120, 76, 16); ctx.fill();
        ctx.strokeStyle = "#FB923C"; ctx.lineWidth = 4; ctx.stroke();
        ctx.font = "34px system-ui"; ctx.textAlign = "center"; ctx.fillText("🍎 🥛", 110, 98);
      } else if (room === "bath") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#E0F2FE"); g.addColorStop(0.68, "#BAE6FD"); g.addColorStop(0.68, "#7DD3FC"); g.addColorStop(1, "#38BDF8");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        // Gạch men phòng tắm pastel
        ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 2;
        for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H * 0.68); ctx.stroke(); }
        for (let y = 0; y < H * 0.68; y += 52) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
        // Bồn cầu mini siêu xinh bên phải
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(W - 148, H * 0.48, 84, 72, 16); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(W - 106, H * 0.66, 52, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(W - 134, H * 0.66, 56, 48, 14); ctx.fill(); ctx.stroke();
        // Vòi sen bên trái
        ctx.strokeStyle = "#64748B"; ctx.lineWidth = 7; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(76, H * 0.68); ctx.lineTo(76, 86); ctx.quadraticCurveTo(76, 54, 128, 54); ctx.stroke();
        ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.ellipse(134, 62, 22, 10, 0.3, 0, Math.PI * 2); ctx.fill();
      } else if (room === "bed") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        if (lightOff) {
          g.addColorStop(0, "#0F172A"); g.addColorStop(0.68, "#1E1B4B"); g.addColorStop(0.68, "#312E81"); g.addColorStop(1, "#1E1B4B");
        } else {
          g.addColorStop(0, "#EDE9FE"); g.addColorStop(0.68, "#FCE7F3"); g.addColorStop(0.68, "#DDD6FE"); g.addColorStop(1, "#A78BFA");
        }
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        // Cửa sổ đêm trăng sao
        ctx.fillStyle = lightOff ? "#020617" : "#7DD3FC";
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.roundRect(54, 42, 134, 118, 18); ctx.fill(); ctx.stroke();
        ctx.font = "36px system-ui"; ctx.textAlign = "center";
        ctx.fillText(lightOff ? "🌙✨" : "☀️☁️", 121, 112);
        // Giường đệm êm ái cho mèo nằm
        ctx.fillStyle = lightOff ? "#4C1D95" : "#F472B6";
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(W / 2, H * 0.8, 178, 44, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = lightOff ? "#6D28D9" : "#FBCFE8";
        ctx.beginPath(); ctx.ellipse(W / 2, H * 0.78, 146, 30, 0, 0, Math.PI * 2); ctx.fill();
      } else if (room === "closet") {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#FDF2F8"); g.addColorStop(0.68, "#FCE7F3"); g.addColorStop(0.68, "#FBCFE8"); g.addColorStop(1, "#F472B6");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        // Thảm sàn catwalk + gương soi lung linh
        ctx.fillStyle = "#FEF08A"; ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(W / 2, H * 0.82, 165, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.strokeStyle = "#F472B6"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.roundRect(54, 46, 110, 170, 55); ctx.fill(); ctx.stroke();
        ctx.font = "34px system-ui"; ctx.textAlign = "center"; ctx.fillText("👗✨", 109, 142);
      } else {
        // Phòng khách tươi sáng (có đèn disco khi Mèo Hát!)
        const g = ctx.createLinearGradient(0, 0, 0, H);
        if (mood === "sing") {
          g.addColorStop(0, "#312E81"); g.addColorStop(0.68, "#7C3AED"); g.addColorStop(0.68, "#EC4899"); g.addColorStop(1, "#4C1D95");
        } else {
          g.addColorStop(0, "#E0F2FE"); g.addColorStop(0.68, "#FEF9C3"); g.addColorStop(0.68, "#FDE68A"); g.addColorStop(1, "#F59E0B");
        }
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        if (mood === "sing") {
          // Tia đèn sân khấu cầu vồng xoay nhịp nhàng
          ["#F43F5E", "#FACC15", "#38BDF8", "#4ADE80"].forEach((sc, i) => {
            ctx.save();
            ctx.globalAlpha = 0.24;
            ctx.fillStyle = sc;
            ctx.beginPath();
            ctx.moveTo(W * (0.15 + i * 0.23), 0);
            ctx.lineTo(W / 2 + Math.sin(tSec * 3 + i) * 180 - 60, H);
            ctx.lineTo(W / 2 + Math.sin(tSec * 3 + i) * 180 + 60, H);
            ctx.closePath(); ctx.fill();
            ctx.restore();
          });
        } else {
          // Cửa sổ nắng + thảm tròn ấm cúng
          ctx.fillStyle = "#7DD3FC"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.roundRect(52, 40, 130, 110, 18); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(92, 76, 18, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(136, 102, 16, 0, Math.PI * 2); ctx.arc(154, 102, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#A7F3D0"; ctx.strokeStyle = "#34D399"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(W / 2, H * 0.82, 175, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
    }

    function drawCat(tSec) {
      const coat = COATS.find((c) => c.id === pet.coat) || COATS[0];
      const cx = (mood === "potty" && room === "bath") ? W - 106 : W / 2;
      let cy = (mood === "potty" && room === "bath") ? H * 0.56 : H * 0.62;
      let bounceY = Math.sin(tSec * 2.8) * 3.5;
      let tilt = 0;
      let sx = 1, sy = 1;

      if (mood === "jump") { bounceY = -Math.abs(Math.sin(tSec * 12)) * 42; tilt = Math.sin(tSec * 18) * 0.14; }
      else if (mood === "laugh") { bounceY = Math.sin(tSec * 18) * 7; tilt = Math.sin(tSec * 15) * 0.12; sx = 1.05; sy = 0.95; }
      else if (mood === "sing") { bounceY = -Math.abs(Math.sin(tSec * 7.5)) * 18; tilt = Math.sin(tSec * 7.5) * 0.1; }
      else if (mood === "sleep") { cy = H * 0.72; bounceY = Math.sin(tSec * 1.4) * 2; sx = 1.08; sy = 0.9; }
      else if (mood === "listen") { tilt = -0.1; }

      ctx.save();
      ctx.translate(cx, cy + bounceY);
      ctx.rotate(tilt);
      ctx.scale(sx, sy);

      // Bóng đổ mềm dưới chân mèo
      ctx.fillStyle = "rgba(15, 23, 42, 0.16)";
      ctx.beginPath(); ctx.ellipse(0, 92 - bounceY * 0.4, 72, 16, 0, 0, Math.PI * 2); ctx.fill();

      // Đuôi mèo ngoe nguẩy mượt mà phía sau
      const tailWag = Math.sin(tSec * (mood === "happy" || mood === "sing" ? 8 : 3.2)) * 22;
      ctx.strokeStyle = coat.stroke; ctx.lineWidth = 22; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(48, 52); ctx.quadraticCurveTo(106, 26 + tailWag, 94, -18 + tailWag); ctx.stroke();
      ctx.strokeStyle = coat.fur; ctx.lineWidth = 15;
      ctx.beginPath(); ctx.moveTo(48, 52); ctx.quadraticCurveTo(106, 26 + tailWag, 94, -18 + tailWag); ctx.stroke();

      // Áo choàng siêu nhân bay sau lưng nếu mặc outfit === "hero"
      if (pet.outfit === "hero") {
        ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#991B1B"; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-48, -6); ctx.lineTo(-88, 72 + Math.sin(tSec * 6) * 5);
        ctx.lineTo(88, 72 - Math.sin(tSec * 6) * 5); ctx.lineTo(48, -6);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Thân mèo mũm mĩm dễ thương
      ctx.fillStyle = coat.fur; ctx.strokeStyle = coat.stroke; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, 34, 62, 66, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Bụng sáng êm mềm
      ctx.fillStyle = coat.belly;
      ctx.beginPath(); ctx.ellipse(0, 42, 42, 46, 0, 0, Math.PI * 2); ctx.fill();

      // ---- 👗 MẶC QUẦN ÁO LÊN THÂN MÈO THẬT! ----
      if (pet.outfit === "hero") {
        ctx.fillStyle = "#2563EB"; ctx.strokeStyle = "#1E3A8A"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 38, 56, 52, 0, -0.35, Math.PI + 0.35); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FACC15"; ctx.font = "28px system-ui"; ctx.textAlign = "center"; ctx.fillText("⭐", 0, 46);
      } else if (pet.outfit === "princess") {
        ctx.fillStyle = "#EC4899"; ctx.strokeStyle = "#9D174D"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(-74, 82); ctx.quadraticCurveTo(0, 96, 74, 82); ctx.lineTo(44, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FBCFE8";
        [-32, 0, 32].forEach((dx) => { ctx.beginPath(); ctx.arc(dx, 56, 7, 0, Math.PI * 2); ctx.fill(); });
        ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.roundRect(-42, 10, 84, 10, 5); ctx.fill();
      } else if (pet.outfit === "chef") {
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#64748B"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 38, 56, 54, 0, -0.3, Math.PI + 0.3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(26, -6); ctx.lineTo(0, 18); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#334155";
        [24, 42, 60].forEach((by) => { ctx.beginPath(); ctx.arc(-10, by, 3.5, 0, Math.PI * 2); ctx.arc(10, by, 3.5, 0, Math.PI * 2); ctx.fill(); });
      } else if (pet.outfit === "rainbow") {
        ctx.save();
        ctx.beginPath(); ctx.ellipse(0, 38, 57, 54, 0, 0, Math.PI * 2); ctx.clip();
        ["#EF4444", "#F59E0B", "#FACC15", "#22C55E", "#38BDF8", "#A855F7"].forEach((rc, i) => {
          ctx.fillStyle = rc; ctx.fillRect(-70, -16 + i * 19, 140, 20);
        });
        ctx.restore();
        ctx.strokeStyle = coat.stroke; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(0, 38, 57, 54, 0, 0, Math.PI * 2); ctx.stroke();
      }

      // Đôi chân & bàn tay đáng yêu
      const pawLift = (mood === "laugh" || mood === "sing") ? Math.sin(tSec * 14) * 14 : 0;
      ctx.fillStyle = coat.fur; ctx.strokeStyle = coat.stroke; ctx.lineWidth = 3.5;
      // 2 tay
      ctx.beginPath(); ctx.ellipse(-54, 24 - pawLift, 16, 22, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(54, 24 + pawLift, 16, 22, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // 2 chân
      ctx.beginPath(); ctx.ellipse(-28, 86, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(28, 86, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Tai mèo vểnh lên dễ thương
      const earWiggle = mood === "listen" ? Math.sin(tSec * 10) * 6 : 0;
      ctx.fillStyle = coat.fur; ctx.strokeStyle = coat.stroke; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-64, -64); ctx.lineTo(-56, -130 + earWiggle); ctx.lineTo(-14, -96); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(64, -64); ctx.lineTo(56, -130 - earWiggle); ctx.lineTo(14, -96); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = coat.ear;
      ctx.beginPath(); ctx.moveTo(-54, -74); ctx.lineTo(-50, -112 + earWiggle); ctx.lineTo(-24, -92); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(54, -74); ctx.lineTo(50, -112 - earWiggle); ctx.lineTo(24, -92); ctx.closePath(); ctx.fill();

      // Đầu mèo tròn vo 3D
      const hg = ctx.createRadialGradient(-18, -74, 8, 0, -56, 86);
      hg.addColorStop(0, coat.light); hg.addColorStop(1, coat.fur);
      ctx.fillStyle = hg; ctx.strokeStyle = coat.stroke; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, -54, 76, 64, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // 3 sọc trán đặc trưng mèo mướp
      ctx.strokeStyle = coat.stripe; ctx.lineWidth = 4.5; ctx.lineCap = "round";
      [-14, 0, 14].forEach((sx2) => { ctx.beginPath(); ctx.moveTo(sx2, -112); ctx.lineTo(sx2, -96); ctx.stroke(); });

      // Đôi mắt biểu cảm theo tâm trạng!
      const blink = Math.sin(tSec * 1.9) > 0.96;
      if (mood === "sleep" || mood === "happy" || mood === "laugh" || blink) {
        ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4.5; ctx.lineCap = "round";
        const arcUp = mood === "happy" || mood === "laugh";
        [-28, 28].forEach((ex) => {
          ctx.beginPath();
          if (arcUp) ctx.arc(ex, -54, 12, Math.PI * 1.15, Math.PI * 1.85);
          else ctx.arc(ex, -60, 12, Math.PI * 0.15, Math.PI * 0.85);
          ctx.stroke();
        });
      } else {
        [-28, 28].forEach((ex) => {
          ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.ellipse(ex, -58, 16, mood === "jump" ? 19 : 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#0F172A";
          ctx.beginPath(); ctx.arc(ex + (ex < 0 ? 2 : -2), -57, mood === "jump" ? 6.5 : 9.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.arc(ex - 3, -63, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(ex + 4, -52, 2, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Má hồng & ria mèo dễ thương
      ctx.fillStyle = "rgba(251, 113, 133, 0.5)";
      ctx.beginPath(); ctx.ellipse(-48, -38, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(48, -38, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = coat.stroke; ctx.lineWidth = 2.6;
      [-1, 1].forEach((side) => {
        ctx.beginPath();
        ctx.moveTo(side * 52, -44); ctx.lineTo(side * 86, -50);
        ctx.moveTo(side * 54, -36); ctx.lineTo(side * 88, -36);
        ctx.moveTo(side * 52, -28); ctx.lineTo(side * 84, -22);
        ctx.stroke();
      });

      // Mũi tam giác hồng & miệng chuyển động khi hát / nhại lời / ăn / cười!
      ctx.fillStyle = "#F43F5E";
      ctx.beginPath(); ctx.moveTo(-7, -40); ctx.lineTo(7, -40); ctx.lineTo(0, -32); ctx.closePath(); ctx.fill();

      const talking = mood === "mimic" || mood === "sing" || mood === "eat" || mood === "laugh";
      if (talking) {
        const openH = 8 + Math.abs(Math.sin(tSec * (mood === "eat" ? 12 : 16))) * 11;
        ctx.fillStyle = "#9F1239"; ctx.strokeStyle = coat.stroke; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.ellipse(0, -20, 14, openH, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FDA4AF";
        ctx.beginPath(); ctx.ellipse(0, -16 + openH * 0.3, 8, openH * 0.45, 0, 0, Math.PI * 2); ctx.fill();
      } else if (mood === "jump") {
        ctx.fillStyle = "#9F1239"; ctx.beginPath(); ctx.arc(0, -21, 9, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.strokeStyle = coat.stroke; ctx.lineWidth = 3.2; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, -32); ctx.quadraticCurveTo(-8, -20, -16, -26);
        ctx.moveTo(0, -32); ctx.quadraticCurveTo(8, -20, 16, -26);
        ctx.stroke();
      }

      // ---- 👑 PHỤ KIỆN ĐỘI ĐẦU / KÍNH RÂM / NƠ ----
      if (pet.hat === "crown") {
        ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#B45309"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-26, -110); ctx.lineTo(-22, -142); ctx.lineTo(-8, -124); ctx.lineTo(0, -146); ctx.lineTo(8, -124); ctx.lineTo(22, -142); ctx.lineTo(26, -110); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, -120, 4.5, 0, Math.PI * 2); ctx.fill();
      } else if (pet.hat === "glasses") {
        ctx.fillStyle = "#0F172A"; ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.roundRect(-52, -73, 44, 28, 10); ctx.roundRect(8, -73, 44, 28, 10); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-8, -60); ctx.lineTo(8, -60); ctx.stroke();
      } else if (pet.hat === "bow") {
        ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#991B1B"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.ellipse(-34, -106, 18, 12, -0.3, 0, Math.PI * 2); ctx.ellipse(-6, -114, 18, 12, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(-20, -110, 7, 0, Math.PI * 2); ctx.fill();
      } else if (pet.hat === "chefhat") {
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#64748B"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(-22, -136, 20, 0, Math.PI * 2); ctx.arc(0, -146, 24, 0, Math.PI * 2); ctx.arc(22, -136, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(-30, -126, 60, 20, 6); ctx.fill(); ctx.stroke();
      }

      // Chữ Zzz bay lên khi ngủ
      if (mood === "sleep") {
        ctx.fillStyle = "#FEF08A"; ctx.font = "900 24px system-ui"; ctx.textAlign = "center";
        ctx.fillText("Zzz", 64 + Math.sin(tSec * 2) * 8, -96 - (tSec * 18 % 36));
      }

      // Mây che đáng yêu khi đi vệ sinh
      if (mood === "potty") {
        ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(-28, 60, 26, 0, Math.PI * 2); ctx.arc(0, 56, 30, 0, Math.PI * 2); ctx.arc(28, 60, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      // Vòng sóng âm khi đang lắng nghe Micro
      if (mood === "listen") {
        for (let w = 0; w < 3; w++) {
          const rad = 86 + ((tSec * 70 + w * 28) % 72);
          ctx.strokeStyle = `rgba(236, 72, 153, ${(1 - (rad - 86) / 72).toFixed(2)})`;
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(0, -54, rad, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();
    }

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      if (!ctx) return;
      const tSec = now * 0.001;
      if (moodUntil && now > moodUntil && mood !== "sleep") {
        mood = "idle";
        moodUntil = 0;
      }

      drawRoomBg(tSec);
      drawCat(tSec);

      // Đạo cụ tương tác đời sống (bàn chải đánh răng, cuộn len, sách truyện, ống nghe bác sĩ, hộp đồ chơi!)
      if (propType && now < propUntil) {
        ctx.save();
        ctx.textAlign = "center";
        if (propType === "brush") {
          const bx = W / 2 + Math.sin(tSec * 16) * 26;
          ctx.font = "44px system-ui"; ctx.fillText("🪥", bx, H * 0.52);
          ctx.fillStyle = "rgba(255,255,255,0.88)";
          [-18, 0, 18].forEach((dx) => { ctx.beginPath(); ctx.arc(W / 2 + dx, H * 0.54, 7 + Math.sin(tSec * 10 + dx) * 2, 0, Math.PI * 2); ctx.fill(); });
        } else if (propType === "ball") {
          const bx = W / 2 + Math.sin(tSec * 5.5) * 165;
          const by = H * 0.74 - Math.abs(Math.sin(tSec * 8)) * 55;
          ctx.font = "46px system-ui"; ctx.fillText("🧶", bx, by);
        } else if (propType === "book") {
          ctx.font = "54px system-ui"; ctx.fillText("📖", W / 2, H * 0.72 + Math.sin(tSec * 3) * 4);
        } else if (propType === "doctor") {
          ctx.font = "44px system-ui"; ctx.fillText("💊", W / 2 + 78, H * 0.56 + Math.sin(tSec * 5) * 6);
          ctx.font = "34px system-ui"; ctx.fillText("💖", W / 2 - 42, H * 0.43);
        } else if (propType === "tidy") {
          ctx.font = "46px system-ui"; ctx.fillText("📦", W / 2 + 125, H * 0.78);
          ctx.font = "34px system-ui"; ctx.fillText("🧸", W / 2 + 125, H * 0.68 - Math.abs(Math.sin(tSec * 7)) * 24);
        }
        ctx.restore();
      } else if (propType && now >= propUntil) {
        propType = "";
      }

      // Vẽ món ăn bay vào miệng mèo
      if (flyingFood) {
        flyingFood.t += 0.065;
        const p = Math.min(1, flyingFood.t);
        const fx = flyingFood.x + (flyingFood.tx - flyingFood.x) * p;
        const fy = flyingFood.y + (flyingFood.ty - flyingFood.y) * p - Math.sin(p * Math.PI) * 90;
        const sz = 72 * (1 - p * 0.45);
        if (flyingFood.img && flyingFood.img.complete && flyingFood.img.naturalWidth > 0) {
          ctx.drawImage(flyingFood.img, fx - sz / 2, fy - sz / 2, sz, sz);
        }
        if (p >= 1) flyingFood = null;
      }

      // Bọt xà phòng lấp lánh bám trên lông mèo
      soapBubbles.forEach((b) => {
        const bx = b.x + Math.sin(tSec * 2 + b.ph) * 4;
        const by = b.y + Math.cos(tSec * 2.2 + b.ph) * 4;
        const bg = ctx.createRadialGradient(bx - b.r * 0.3, by - b.r * 0.3, 2, bx, by, b.r);
        bg.addColorStop(0, "rgba(255,255,255,0.95)");
        bg.addColorStop(0.65, "rgba(186,230,253,0.65)");
        bg.addColorStop(1, "rgba(244,114,182,0.45)");
        ctx.fillStyle = bg; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

      // Hạt cảm xúc / nốt nhạc / tim bay
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.022;
        if (p.life <= 0) { fxParticles.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, p.life * 1.2);
        ctx.font = "28px system-ui"; ctx.textAlign = "center";
        ctx.fillText(p.txt, p.x, p.y);
      }
      ctx.globalAlpha = 1;

      // Bong bóng lời thoại đáng yêu của mèo
      if (speechBubble && now < speechUntil) {
        ctx.save();
        ctx.font = "900 16px system-ui, sans-serif";
        const tw = Math.min(W - 40, Math.max(220, ctx.measureText(speechBubble).width + 38));
        const bx = W / 2 - tw / 2, by = 14;
        ctx.fillStyle = "rgba(255,255,255,0.96)";
        ctx.strokeStyle = "#F472B6"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.roundRect(bx, by, tw, 44, 22); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#831843"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(speechBubble, W / 2, by + 23, tw - 24);
        ctx.restore();
      }
    }

    function renderRoomActions() {
      const { t, esc, assetUrl } = helpers;
      if (room === "living") {
        return `<div class="tc-act-bar">
          <button class="k34-btn is-primary tc-big-btn" data-tc-act="mic">🎤 ${esc(t("Nhại lời bé!", "Mimic Voice"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#fef3c7;border-color:#f59e0b;color:#92400e" data-tc-act="sing">🎵 ${esc(t("Hát & nhảy", "Sing"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#fce7f3;border-color:#ec4899;color:#9d174d" data-tc-act="pet">🥰 ${esc(t("Vuốt đầu", "Pet"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#dcfce7;border-color:#22c55e;color:#166534" data-tc-act="tickle">😆 ${esc(t("Cù lét", "Tickle"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#e0f2fe;border-color:#38bdf8;color:#0369a1" data-tc-act="poke">🙀 ${esc(t("Trêu mèo", "Tease"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#ffedd5;border-color:#fb923c;color:#9a3412" data-tc-act="ball">🧶 ${esc(t("Chơi cuộn len", "Yarn Ball"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#ede9fe;border-color:#a855f7;color:#5b21b6" data-tc-act="book">📚 ${esc(t("Đọc sách", "Read"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#fee2e2;border-color:#ef4444;color:#991b1b" data-tc-act="doctor">💊 ${esc(t("Khám bệnh", "Doctor"))}</button>
        </div>`;
      }
      if (room === "dining") {
        return `<div class="tc-food-strip">${CAT_FOODS.map((f, i) => `
          <button class="tc-food-btn" data-tc-food="${i}">
            <img src="${assetUrl(f.img)}" alt="">
            <span>${esc(f.vi)}</span>
          </button>`).join("")}</div>`;
      }
      if (room === "bath") {
        return `<div class="tc-act-bar">
          <button class="k34-btn is-primary tc-big-btn" data-tc-act="potty">🚽 ${esc(t("Đi vệ sinh", "Potty"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#fef9c3;border-color:#eab308;color:#854d0e" data-tc-act="brush">🦷 ${esc(t("Đánh răng", "Brush Teeth"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#ede9fe;border-color:#8b5cf6;color:#5b21b6" data-tc-act="wash">🧼 ${esc(t("Rửa tay", "Wash Paws"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#e0f2fe;border-color:#38bdf8;color:#0369a1" data-tc-act="soap">✨ ${esc(t("Tắm bọt", "Bubbles"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#dcfce7;border-color:#22c55e;color:#166534" data-tc-act="rinse">🚿 ${esc(t("Xả nước", "Rinse"))}</button>
        </div>`;
      }
      if (room === "bed") {
        return `<div class="tc-act-bar">
          <button class="k34-btn is-primary tc-big-btn" data-tc-act="sleep">${lightOff ? "☀️ " + esc(t("Bật đèn gọi mèo dậy!", "Wake Up!")) : "🌙 " + esc(t("Tắt đèn ru mèo ngủ!", "Lights Off · Sleep"))}</button>
          <button class="k34-btn tc-big-btn" style="background:#fef3c7;border-color:#f59e0b;color:#92400e" data-tc-act="tidy">🧹 ${esc(t("Dọn dẹp đồ chơi", "Tidy Toys"))}</button>
        </div>`;
      }
      // Closet: 4 màu mèo + 5 quần áo + 5 phụ kiện
      return `<div class="tc-closet-grid">
        <div class="tc-closet-row"><b>🎨 ${esc(t("Màu mèo:", "Coat:"))}</b>${COATS.map((c) => `<button class="k34-btn${pet.coat === c.id ? " is-primary" : ""}" data-tc-coat="${c.id}">${esc(c.vi)}</button>`).join("")}</div>
        <div class="tc-closet-row"><b>👕 ${esc(t("Quần áo:", "Outfit:"))}</b>${OUTFITS.map((o) => `<button class="k34-btn${pet.outfit === o.id ? " is-primary" : ""}" data-tc-outfit="${o.id}">${esc(o.vi)}</button>`).join("")}</div>
        <div class="tc-closet-row"><b>👑 ${esc(t("Phụ kiện:", "Hat:"))}</b>${HATS.map((h) => `<button class="k34-btn${pet.hat === h.id ? " is-primary" : ""}" data-tc-hat="${h.id}">${esc(h.vi)}</button>`).join("")}</div>
      </div>`;
    }

    function drawUI() {
      const { t, esc } = helpers;
      const roomTabs = ROOMS.map((r) => `
        <button class="tc-room-tab${room === r.id ? " is-active" : ""}" data-tc-room="${r.id}">
          <b>${r.icon}</b><span>${esc(t(r.vi, r.en))}</span>
        </button>`).join("");

      const bgmOn = S.isGameBgmOn ? S.isGameBgmOn() : true;
      container.innerHTML = `<div class="k34-shell">
        <div class="k34-topbar">
          <div class="tc-needs-row">
            <div class="tc-need"><span>🍎</span><div class="tc-need-track"><i id="tc-bar-hunger" style="width:${pet.hunger}%;background:#f97316"></i></div></div>
            <div class="tc-need"><span>😊</span><div class="tc-need-track"><i id="tc-bar-fun" style="width:${pet.fun}%;background:#ec4899"></i></div></div>
            <div class="tc-need"><span>🛁</span><div class="tc-need-track"><i id="tc-bar-clean" style="width:${pet.clean}%;background:#0ea5e9"></i></div></div>
            <div class="tc-need"><span>⚡</span><div class="tc-need-track"><i id="tc-bar-energy" style="width:${pet.energy}%;background:#22c55e"></i></div></div>
          </div>
          <div class="k34-top-group">
            <button class="k34-btn" data-tc-act="guide">🔊 ${esc(t("Hướng dẫn", "Guide"))}</button>
            <button class="k34-btn aa-bgm-btn${bgmOn ? " is-on" : ""}" data-tc-act="bgm-toggle">${bgmOn ? "🔊" : "🔇"}</button>
          </div>
        </div>

        <div class="tc-stage-card">
          <div class="tc-canvas-wrap">
            <canvas id="tc-canvas" class="tc-canvas" style="aspect-ratio:${W}/${H}"></canvas>
          </div>
          <div class="tc-actions-slot">${renderRoomActions()}</div>
          <div class="tc-room-tabs">${roomTabs}</div>
        </div>
      </div>`;

      const cv = container.querySelector("#tc-canvas");
      ctx = setupHiDpi(cv, W, H);
      cv.addEventListener("pointerdown", (e) => {
        const rect = cv.getBoundingClientRect();
        pokeCatAt(((e.clientX - rect.left) / Math.max(1, rect.width)) * W, ((e.clientY - rect.top) / Math.max(1, rect.height)) * H);
      });
    }

    container.onclick = (ev) => {
      const rBtn = ev.target.closest("[data-tc-room]");
      if (rBtn) {
        room = rBtn.dataset.tcRoom;
        if (room !== "bed") { lightOff = false; if (mood === "sleep") mood = "idle"; }
        helpers.playUrl(S.SFX("tap"), true);
        drawUI();
        return;
      }
      const fBtn = ev.target.closest("[data-tc-food]");
      if (fBtn) { const fd = CAT_FOODS[Number(fBtn.dataset.tcFood)]; if (fd) feedCat(fd); return; }

      const cBtn = ev.target.closest("[data-tc-coat]");
      if (cBtn) { pet.coat = cBtn.dataset.tcCoat; savePet(pet); helpers.playUrl(S.SFX("star1"), true); burst(W / 2, H * 0.5, ["✨", "💖"], 10); drawUI(); return; }
      const oBtn = ev.target.closest("[data-tc-outfit]");
      if (oBtn) { pet.outfit = oBtn.dataset.tcOutfit; savePet(pet); helpers.playUrl(S.SFX("star1"), true); burst(W / 2, H * 0.58, ["👗", "✨", "⭐"], 10); drawUI(); return; }
      const hBtn = ev.target.closest("[data-tc-hat]");
      if (hBtn) { pet.hat = hBtn.dataset.tcHat; savePet(pet); helpers.playUrl(S.SFX("star1"), true); burst(W / 2, H * 0.3, ["👑", "✨", "⭐"], 10); drawUI(); return; }

      const aBtn = ev.target.closest("[data-tc-act]");
      if (!aBtn) return;
      const act = aBtn.dataset.tcAct;
      if (act === "mic") startMimicVoice();
      else if (act === "sing") startSinging();
      else if (act === "pet") pokeCatAt(W / 2, H * 0.42);
      else if (act === "tickle") pokeCatAt(W / 2, H * 0.67);
      else if (act === "poke") pokeCatAt(W / 2 + 95, H * 0.66);
      else if (act === "potty") doPotty();
      else if (act === "brush") doBrushTeeth();
      else if (act === "wash") doWashHands();
      else if (act === "soap") addSoap();
      else if (act === "rinse") rinseShower();
      else if (act === "sleep") toggleSleepLight();
      else if (act === "ball") doPlayYarnBall();
      else if (act === "book") doReadBook();
      else if (act === "doctor") doDoctorCare();
      else if (act === "tidy") doTidyToys();
      else if (act === "guide") sayCat("cat_welcome", "🐱 Chạm vào mèo, cho ăn, vệ sinh, mặc đồ hoặc bấm Micro nhại lời nhé!", true);
      else if (act === "bgm-toggle") { S.toggleGameBgm(helpers); drawUI(); }
    };

    // Giảm nhẹ nhu cầu theo thời gian để bé chăm sóc như thú cưng thật trong nhà
    needInterval = setInterval(() => {
      if (!alive) return;
      if (lightOff) pet.energy = clampStat(pet.energy + 4);
      else {
        pet.hunger = clampStat(pet.hunger - 1);
        pet.clean = clampStat(pet.clean - 1);
      }
      updateBarsUI();
    }, 12000);

    S.setCleanup(() => {
      alive = false;
      cancelAnimationFrame(rafId);
      stopSinging();
      stopMic();
      clearInterval(needInterval);
      S.stopGameBgm();
      container.onclick = null;
    });

    S.startGameBgm(helpers, "kids");
    drawUI();
    rafId = requestAnimationFrame(loop);
    setTimeout(() => { if (alive) sayCat("cat_welcome", "🐱 Meo meo! Chào bé yêu! Cùng chăm sóc và trêu mèo con nhé!", true); }, 420);
  }

  // Đăng ký vào nhóm Bé 3–4 tuổi!
  G.registerGame({
    id: "kids34_talking_cat",
    subject: "cungchoi",
    kind: "talking-cat",
    mechanic: "pet",
    family: false,
    title: { vi: "Nuôi Mèo Cưng · Nhại Lời & Chăm Sóc", en: "My Talking Pet Cat" },
    tag: { vi: "5 phòng · Mặc đồ · Nhại lời · Hát", en: "5 Rooms · Dress Up · Mimic Voice" },
    desc: {
      vi: "Nuôi chú mèo cưng như thú nuôi thật trong nhà: vuốt đầu, cù lét trêu mèo, bấm Micro nhại lời bé, hát múa, cho ăn, đi vệ sinh, tắm bọt, mặc quần áo & ru ngủ!",
      en: "Care for your adorable talking pet cat across 5 cozy rooms: tickle, mimic voice, sing, feed, potty, bubble bath, dress up & tuck into bed!"
    },
    bg: "#FFF1F2",
    cardBg: "#FFF5F7",
    accent: "#EC4899",
    thumb: "/app/ui/kids34_talking_cat.svg",
    cursor: "🐱"
  }, mountTalkingCat);
})();
