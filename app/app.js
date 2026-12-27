// Bảng môn học lấy đúng nhãn, màu và biểu tượng từ KidsUP (MainActivity.createHomeItems).
// icon: tên file trong assets/images của KidsUP, hoặc đường dẫn tuyệt đối bắt đầu bằng "/".
const SUBJECTS = [
  { key: "flashcards", vi: "Tráo thẻ", en: "Flashcards", color: "#E53939", bg: "#FFF2F0", icon: "images/btn_subject_trao_the.svg" },
  { key: "nhanbiet", vi: "Nhận biết", en: "Identify", color: "#74BC46", bg: "#D7FBFF", icon: "images/btn_subject_nhan_biet.svg" },
  { key: "ngonngu", vi: "Ngôn ngữ", en: "Language", color: "#00ADE2", bg: "#E9F7FF", icon: "images/btn_subject_ngon_ngu.svg" },
  { key: "toancoban", vi: "Toán học", en: "Math", color: "#4FDB59", bg: "#CFDDFF", icon: "images/btn_subject_toan_co_ban.svg" },
  { key: "toannangcao", vi: "Toán nâng cao", en: "Advanced math", color: "#6C7CEF", bg: "#CFDDFF", icon: "images/btn_subject_toan_nang_cao.svg" },
  { key: "phonics", vi: "Phonics", en: "Phonics", color: "#D844B5", bg: "#F1E2FF", icon: "/app/ui/btn_subject_english_phonics.svg" },
  { key: "vocab", vi: "Vocabulary", en: "Vocabulary", color: "#D844B5", bg: "#F1E2FF", icon: "/app/ui/btn_subject_english_vocabulary.svg" },
  { key: "taptrung", vi: "Tập trung", en: "Focus", color: "#3DBDD3", bg: "#BEE8E6", icon: "images/btn_subject_tap_trung.svg" },
  { key: "tuduy", vi: "Tư duy", en: "Thinking", color: "#BBA2F9", bg: "#F1E2FF", icon: "images/btn_subject_tu_duy.svg" },
  { key: "amnhac", vi: "Âm nhạc", en: "Music", color: "#848484", bg: "#B5B9C5", icon: "images/btn_subject_am_nhac.svg" },
  { key: "mythuat", vi: "Mỹ thuật", en: "Art", color: "#E53939", bg: "#FFE0E0", icon: "/app/ui/btn_subject_nghe_thuat.svg" },
  { key: "xahoi", vi: "Xã hội", en: "Social skills", color: "#4CAF50", bg: "#B2F5E4", icon: "/app/ui/btn_subject_xa_hoi.svg" },
  { key: "cungchoi", vi: "Cùng chơi", en: "Play together", color: "#FF69B4", bg: "#DBF8FE", icon: "images/btn_subject_cung_choi.svg" },
  { key: "tunhien", vi: "Tự nhiên", en: "Nature", color: "#4CAF50", bg: "#E8F5E9", icon: "images/btn_subject_tu_nhien.svg" }
];

// Màu nền danh sách bài học (lấy từ background của activity_*_main trong KidsUP).
const LIST_BG = {
  flashcards: "#FFF2F0", nhanbiet: "#D7FBFF", ngonngu: "#E9F7FF",
  toancoban: "#CFDDFF", toannangcao: "#CFDDFF", phonics: "#F1E2FF",
  vocab: "#F1E2FF", taptrung: "#BEE8E6", tuduy: "#F1E2FF",
  amnhac: "#B5B9C5", mythuat: "#FFE0E0", xahoi: "#B2F5E4",
  cungchoi: "#DBF8FE", tunhien: "#E8F5E9",
  tapdoc: "#E9F7FF", tapviet: "#E9F7FF", danhvan: "#E9F7FF"
};

// Huy hiệu mức độ của KidsUP (list_bg_*).
const LEVEL_MARK = { A: "de", B: "vua", C: "kho", D: "super" };
const LEVEL_NAME = { A: "Cấp A", B: "Cấp B", C: "Cấp C", D: "Cấp D" };
const LEVEL_NAME_EN = { A: "Level A", B: "Level B", C: "Level C", D: "Level D" };

const MECH = {
  count: ["Đếm", "Count"],
  match: ["Nối", "Match"],
  drag: ["Kéo thả", "Drag & drop"],
  memory: ["Lật thẻ", "Memory"],
  sequence: ["Thứ tự", "Sequence"],
  listen: ["Nghe", "Listen"],
  speak: ["Đọc", "Speak"],
  draw: ["Vẽ", "Draw"],
  puzzle: ["Xếp hình", "Puzzle"],
  rhythm: ["Nhịp", "Rhythm"],
  "two-player": ["Hai người", "Two players"],
  hub: ["Kho bài", "Activity hub"]
};

const SKILLS = [
  ["nhanbiet", "Nhận biết", "Identify"],
  ["ngonngu", "Ngôn ngữ", "Language"],
  ["toancoban", "Toán", "Math"],
  ["phonics", "Phonics", "Phonics"],
  ["vocab", "Từ vựng", "Vocabulary"],
  ["taptrung", "Tập trung", "Focus"],
  ["tuduy", "Tư duy", "Thinking"],
  ["amnhac", "Âm nhạc", "Music"],
  ["mythuat", "Mỹ thuật", "Art"]
];

const NOTES = { Đô: 261.63, Rê: 293.66, Mi: 329.63, Fa: 349.23, Sol: 392, La: 440, Si: 493.88 };
const LANG_HUBS = {
  ngonngu_list_tho: ["tho", "Thơ", "Poems"],
  ngonngu_list_dongdao: ["dongdao", "Đồng dao", "Nursery rhymes"],
  ngonngu_list_caudo: ["caudo", "Câu đố", "Riddles"],
  ngonngu_list_truyen: ["truyen", "Truyện", "Stories"]
};
const VIET_HUBS = new Set([
  "tapvietchuthuong_list_main",
  "tapvietchuhoa_list_main",
  "tapvietchuhoa2_list_main",
  "tapvietso_list_main",
  "tapvietso2_list_main"
]);
const DRAW_HUBS = new Set(["mythuat_list_tranhtomau", "mythuat_list_hopmau"]);
const DRAW_PALETTE = ["#E53939", "#FF8A00", "#FFD600", "#4FDB59", "#00ADE2", "#6C7CEF", "#D844B5", "#5D4037", "#21314D"];
const DAILY_GOAL = 3;

const root = document.querySelector("#app");
let route = { name: "loading" };
let lessons = [];
let byId = new Map();
let extras = {};
let media = { asset: "/_analysis/dex/apk/assets/", sfx: {}, lessons: {}, banks: {} };
let bgAudio = null;
let activeVoice = null;
let sharedAudioCtx = null;
let state = loadState();

function t(vi, en) { return state.lang === "en" ? en : vi; }
function levelName(d) { return state.lang === "en" ? (LEVEL_NAME_EN[d] || ("Level " + d)) : (LEVEL_NAME[d] || ("Cấp " + d)); }
function mechName(m) {
  const pair = MECH[m];
  return pair ? (state.lang === "en" ? pair[1] : pair[0]) : m;
}
function localDateKey(date) {
  const d = date || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return localDateKey(d);
}
function isDailyDone(p) {
  return !!(p && p.daily && p.daily.completedDate === localDateKey());
}
function dailyDoneIds(p) {
  if (!p || !p.daily || p.daily.date !== localDateKey() || !Array.isArray(p.daily.ids)) return [];
  return p.daily.ids;
}

function mediaOf(id) {
  const mcThumb = window.KIDPLUS_MAGIC_COLORING && window.KIDPLUS_MAGIC_COLORING.getThumb(id);
  if (mcThumb) return { thumb: mcThumb, voice: [] };
  const k34Thumb = window.KIDPLUS_KIDS34_GAMES && window.KIDPLUS_KIDS34_GAMES.getThumb(id);
  if (k34Thumb) return { thumb: k34Thumb, voice: [] };
  return (media.lessons && media.lessons[id]) || { thumb: "", voice: [] };
}
function encodePath(parts) {
  return parts.filter(Boolean).map((part) => encodeURIComponent(part)).join("/");
}
// Mọi đường dẫn được quy về tương đối từ app/index.html để mở trực tiếp
// bằng file:// hoạt động mà không cần máy chủ.
function assetUrl(rel) {
  if (!rel) return "";
  const text = String(rel);
  if (text.startsWith("data:")) return text;
  const qIdx = text.indexOf("?");
  const pathPart = qIdx >= 0 ? text.slice(0, qIdx) : text;
  const queryPart = qIdx >= 0 ? text.slice(qIdx) : "";
  if (pathPart.startsWith("/content/")) return "../content/" + encodePath(pathPart.slice(9).split("/")) + queryPart;
  if (pathPart.startsWith("/app/")) return "./" + encodePath(pathPart.slice(5).split("/")) + queryPart;
  if (pathPart.startsWith("/_analysis/")) return "../_analysis/" + encodePath(pathPart.slice(11).split("/")) + queryPart;
  if (pathPart.startsWith("/")) return "../" + encodePath(pathPart.slice(1).split("/")) + queryPart;
  return "../_analysis/dex/apk/assets/" + encodePath(pathPart.split("/")) + queryPart;
}
function uiAsset(name) { return "ui/" + encodePath(String(name).split("/")); }
// Nội dung các SVG cần đổi màu được nhúng sẵn trong kidplus-data.js
// (không dùng fetch để chạy được khi mở trực tiếp bằng file://).
async function loadAssetText(url) {
  const map = (window.KIDPLUS_DATA && window.KIDPLUS_DATA.svgText) || {};
  if (Object.prototype.hasOwnProperty.call(map, url)) return map[url];
  throw new Error("Không có SVG nhúng: " + url);
}
function subjectIcon(subject) {
  const icon = (subject && subject.icon) || "";
  if (!icon) return "";
  return assetUrl(icon);
}
function listBgOf(key) {
  const subject = SUBJECTS.find((item) => item.key === key);
  return LIST_BG[key] || (subject && subject.bg) || "#E9F7FF";
}
function timeLeft() {
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
  const secs = Math.max(0, Math.floor((end - now) / 1000));
  const h = String(Math.floor(secs / 3600)).padStart(2, "0");
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return h + ":" + m + ":" + s;
}
function thumbHtml(id, className) {
  const rel = mediaOf(id).thumb;
  if (!rel) return "";
  return `<img class="${className}" alt="" src="${assetUrl(rel)}" onerror="this.remove()">`;
}
function stopAudio() {
  if (activeVoice) {
    try { activeVoice.pause(); activeVoice.currentTime = 0; } catch (err) {}
    activeVoice = null;
  }
  if (window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (err) {}
  }
}

// =====================================================================
// HỆ THỐNG NHẮC GIỌNG NÓI THÔNG MINH (NHẮC LẠI NẾU BÉ CHƯA LÀM · LẦN 3 THÌ THÔI!)
// Nếu bé đã ngủ quên hoặc không cầm máy -> tự im lặng hoàn toàn sau tổng 3 lần nói!
// =====================================================================
const voiceCoach = (() => {
  let timerId = 0;
  let repeatFn = null;
  let spokenCount = 0; // 1 = nói lần đầu, 2 = nhắc lần 1, 3 = nhắc lần cuối -> DỪNG!
  const MAX_TOTAL_SPEAKS = 3;

  function cancel() {
    clearTimeout(timerId);
    timerId = 0;
  }

  function clear() {
    cancel();
    repeatFn = null;
    spokenCount = 0;
  }

  function scheduleNext() {
    cancel();
    if (!repeatFn || spokenCount >= MAX_TOTAL_SPEAKS || !state.sound) return;
    // Đợi 9.5 giây cho lần nhắc thứ 2, 11.5 giây cho lần nhắc thứ 3 rồi dừng hẳn!
    const waitMs = spokenCount === 1 ? 9500 : 11500;
    timerId = setTimeout(() => {
      if (!repeatFn || spokenCount >= MAX_TOTAL_SPEAKS || !state.sound) return;
      spokenCount += 1;
      try { repeatFn(spokenCount); } catch (err) {}
      if (spokenCount < MAX_TOTAL_SPEAKS) scheduleNext();
      else cancel(); // Đủ 3 lần -> dừng hẳn để không làm phiền nếu bé ngủ quên!
    }, waitMs);
  }

  function registerPrompt(fn) {
    cancel();
    repeatFn = typeof fn === "function" ? fn : null;
    spokenCount = 1; // Lần 1 vừa mới phát xong
    if (repeatFn) scheduleNext();
  }

  function replayNow() {
    if (!repeatFn || !state.sound) return;
    cancel();
    spokenCount = 1;
    try { repeatFn(1); } catch (err) {}
    scheduleNext();
  }

  // Khi bé chạm màn hình hoặc bấm phím -> đặt lại nhịp đợi, dừng nhắc dồn!
  const onUserAct = () => {
    if (!repeatFn) return;
    cancel();
    // Sau khi bé thao tác, nếu vẫn đang ở cùng 1 bước và im ắng tiếp -> chỉ nhắc lại nhẹ nếu chưa quá giới hạn
    if (spokenCount < MAX_TOTAL_SPEAKS) scheduleNext();
  };
  window.addEventListener("pointerdown", onUserAct, { passive: true });
  window.addEventListener("keydown", onUserAct, { passive: true });

  return { registerPrompt, replayNow, cancel, clear };
})();
window.KIDPLUS_VOICE_COACH = voiceCoach;
function playUrl(rel, isSfx) {
  if (!state.sound || !rel) return;
  const audio = new Audio(assetUrl(rel));
  if (!isSfx) {
    stopAudio();
    activeVoice = audio;
    audio.onended = () => { if (activeVoice === audio) activeVoice = null; };
  }
  audio.play().catch(() => {});
  return audio;
}
function playSfx(kind) { playUrl(media.sfx && media.sfx[kind], true); }
function syncMusic() {
  if (!media.sfx || !media.sfx.bg) return;
  if (!bgAudio) {
    bgAudio = new Audio(assetUrl(media.sfx.bg));
    bgAudio.loop = true;
  }
  if (state.music && state.sound) bgAudio.play().catch(() => {});
  else bgAudio.pause();
}

function loadState() {
  const empty = { profiles: [], activeId: "", unlocked: true, pin: "1234", progress: {}, lang: "vi", sound: true, music: false, lockZoom: false, byAge: true };
  try {
    const raw = JSON.parse(localStorage.getItem("kidplus-v1") || "{}");
    const parsed = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const out = Object.assign(empty, parsed, { unlocked: true });
    if (!Array.isArray(out.profiles)) out.profiles = [];
    if (!out.progress || typeof out.progress !== "object" || Array.isArray(out.progress)) out.progress = {};
    if (typeof out.pin !== "string" || !/^\d{4}$/.test(out.pin)) out.pin = "1234";
    if (out.lang !== "vi" && out.lang !== "en") out.lang = "vi";
    return out;
  } catch {
    return empty;
  }
}
function save() {
  state.unlocked = true;
  try { localStorage.setItem("kidplus-v1", JSON.stringify(state)); } catch (err) {}
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// Một số tên tệp trong gói KidsUP bị giải nén thành chuỗi kiểu "Ã¢m thanh".
// Hàm này đọc ngược chuỗi đó về UTF-8 để nhãn hiển thị và phép so khớp đúng.
const CP1252_REV = (() => {
  const map = new Map();
  try {
    const decoder = new TextDecoder("windows-1252");
    for (let b = 0; b < 256; b += 1) {
      const ch = decoder.decode(Uint8Array.of(b));
      if (!map.has(ch)) map.set(ch, b);
    }
  } catch (err) {}
  return map;
})();
function fixMojibake(text) {
  const s = String(text ?? "");
  if (!/[ÃÄÆÅÂ]|á[º»]/.test(s) || !CP1252_REV.size) return s;
  const bytes = [];
  for (const ch of s) {
    const b = CP1252_REV.get(ch);
    if (b === undefined) return s;
    bytes.push(b);
  }
  try {
    const out = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));
    return out && out !== s ? out : s;
  } catch (err) { return s; }
}
function norm(s) { return String(s ?? "").toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim(); }
function unsigned(s) { return norm(s).normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d"); }
function same(a, b) { return norm(a) === norm(b) || unsigned(a) === unsigned(b); }
function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function profile() { return state.profiles.find((p) => p.id === state.activeId) || null; }
function titleOf(lesson) {
  if (!lesson || !lesson.title) return "";
  return state.lang === "en" ? (lesson.title.en || lesson.title.vi || "") : (lesson.title.vi || lesson.title.en || "");
}
function subjectKeyFor(lesson) {
  if (!lesson) return "ngonngu";
  return { tapdoc: "ngonngu", tapviet: "ngonngu", danhvan: "ngonngu" }[lesson.subject] || lesson.subject;
}
function subjectOf(key) {
  return SUBJECTS.find((s) => s.key === key) || {
    key,
    vi: { tapdoc: "Tập đọc", tapviet: "Tập viết", danhvan: "Đánh vần" }[key] || key,
    en: { tapdoc: "Reading", tapviet: "Writing", danhvan: "Spelling" }[key] || key,
    color: "#64748b",
    icon: "•"
  };
}
function subjectName(s) { return state.lang === "en" ? (s.en || s.vi) : (s.vi || s.en); }
function maxDiff(age) { return age <= 4 ? "B" : age <= 5 ? "C" : "D"; }
function diffOk() { return true; }
function canPlay() { return true; }
function prog(id) { return (state.progress[state.activeId] || {})[id] || null; }
function stars(n) { return "★★★".slice(0, n || 0) + "☆☆☆".slice(n || 0); }
function lessonsOf(key) {
  if (key === "ngonngu") {
    return lessons.filter((l) => l.subject === "ngonngu" || l.subject === "tapdoc" || l.subject === "tapviet" || l.subject === "danhvan");
  }
  return lessons.filter((l) => l.subject === key);
}
function doneCount(key) { return lessonsOf(key).filter((l) => prog(l.id)?.stars).length; }

function viToneOf(str) {
  const nfd = String(str || "").normalize("NFD");
  if (nfd.includes("\u0300")) return "huyen";
  if (nfd.includes("\u0301")) return "sac";
  if (nfd.includes("\u0309")) return "hoi";
  if (nfd.includes("\u0303")) return "nga";
  if (nfd.includes("\u0323")) return "nang";
  return "ngang";
}

function choicesFor(answer, subject, itemObj) {
  const correct = String(answer).trim();
  const promptText = String((itemObj && itemObj.prompt_vi) || "").toLowerCase();
  const isSameToneQ = /cùng\s+dấu/.test(promptText);
  const correctTone = viToneOf(correct);
  const isSingleWord = correct.length >= 2 && !/\s/.test(correct);
  const isMultiChar = correct.length >= 2;
  const bag = lessons.filter((l) => l.subject === subject).flatMap((l) => l.practice.map((p) => p.answer));
  const out = [correct];
  if (/^\d+$/.test(correct)) {
    const n = Number(correct);
    [n - 1, n + 1, n + 2, n - 2, n + 3].forEach((d) => { if (d >= 0) out.push(String(d)); });
  }
  const canUse = (cand) => {
    const s = String(cand || "").trim();
    if (!s || out.some((x) => same(x, s))) return false;
    if (isMultiChar && s.length < 2) return false;
    if (isSingleWord && /\s/.test(s)) return false;
    if (isSameToneQ && viToneOf(s) === correctTone) return false;
    return true;
  };
  shuffle(bag).forEach((item) => {
    if (out.length >= 4) return;
    if (canUse(item)) out.push(String(item).trim());
  });
  if (isSameToneQ && out.length < 4) {
    shuffle(["cá", "mũ", "bàn", "mẹ", "chó", "hoa", "nón", "cỏ", "xe", "bút", "cây", "vịt"]).forEach((w) => {
      if (out.length >= 4) return;
      if (canUse(w)) out.push(w);
    });
  }
  if (out.length < 4) {
    shuffle(bag).forEach((item) => {
      if (out.length >= 4) return;
      const s = String(item || "").trim();
      if (!s || out.some((x) => same(x, s))) return;
      if (isMultiChar && s.length < 2) return;
      if (isSameToneQ && viToneOf(s) === correctTone) return;
      out.push(s);
    });
  }
  while (out.length < 3) out.push(out.length === 1 ? "Chưa phải" : "Để sau");
  return shuffle(out.slice(0, 4));
}

async function boot() {
  try {
    const data = window.KIDPLUS_DATA;
    if (!data || !data.lessons) throw new Error("Thiếu dữ liệu kidplus-data.js");
    const packs = SUBJECTS.map((s) => {
      let base = data.lessons[s.key] || [];
      if (s.key === "mythuat" && window.KIDPLUS_MAGIC_COLORING && window.KIDPLUS_MAGIC_COLORING.LESSONS) {
        base = window.KIDPLUS_MAGIC_COLORING.LESSONS.concat(base);
      }
      if (window.KIDPLUS_KIDS34_GAMES && window.KIDPLUS_KIDS34_GAMES.LESSONS) {
        const extra = window.KIDPLUS_KIDS34_GAMES.LESSONS.filter((l) => l.subject === s.key);
        if (extra.length) base = extra.concat(base);
      }
      return base;
    });
    const sidePacks = ["tapdoc", "tapviet", "danhvan"].map((key) => data.lessons[key] || []);
    lessons = packs.flat().concat(sidePacks.flat());
    byId = new Map(lessons.map((l) => [l.id, l]));
    extras = Object.assign({}, data.extras || {});
    extras.gds = data.gds || [];
    media = Object.assign(media, data.media || {});
    media.scenes = data.scenes || {};
    route = profile() ? { name: "home" } : { name: "profiles" };
    const unlockMusic = () => {
      document.removeEventListener("pointerdown", unlockMusic);
      document.removeEventListener("keydown", unlockMusic);
      if (state.music && state.sound) syncMusic();
    };
    document.addEventListener("pointerdown", unlockMusic, { passive: true });
    document.addEventListener("keydown", unlockMusic, { passive: true });
  } catch (err) {
    route = { name: "error", message: t("Không đọc được dữ liệu bài học. ", "Could not load lesson data. ") + err.message };
  }
  render();
}

function render() {
  root.innerHTML = view();
  bind();
  if (route.mode === "car" || route.mode === "paint") paintCars();
  if (route.balloonTint || route.bubble) paintBalloons();
}

async function paintCars() {
  const nodes = [...root.querySelectorAll(".sample-car")];
  if (!nodes.length) return;
  if (!route.paintCache) route.paintCache = {};
  await Promise.all(nodes.map(async (node) => {
    const file = node.getAttribute("data-file") || route.carFile;
    const hex = node.getAttribute("data-hex") || "#FF0000";
    if (!file) return;
    if (!route.paintCache[file]) {
      try { route.paintCache[file] = await loadAssetText(file); }
      catch (err) { return; }
    }
    if (route.mode !== "car" && route.mode !== "paint") return;
    const painted = route.paintCache[file].replace(/id="color"(\s+)fill="[^"]*"/, 'id="color"$1fill="' + hex + '"');
    node.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(painted);
  }));
}

function recolorBalloonSvg(svg, hex) {
  return String(svg || "")
    .replace(/id="_x31_"([^>]*)fill="#[0-9A-Fa-f]+"/g, 'id="_x31_"$1fill="' + hex + '"')
    .replace(/fill="#59EA15"/gi, 'fill="' + hex + '"');
}

async function paintBalloons() {
  const nodes = [...root.querySelectorAll(".balloon-skin, .bubble-skin")];
  if (!nodes.length) return;
  if (!route.paintCache) route.paintCache = {};
  await Promise.all(nodes.map(async (node) => {
    const file = node.getAttribute("data-file");
    const hex = node.getAttribute("data-hex") || "#59EA15";
    if (!file) return;
    if (!route.paintCache[file]) {
      try { route.paintCache[file] = await loadAssetText(file); }
      catch (err) { return; }
    }
    if (!route.balloonTint && !route.bubble) return;
    const painted = node.classList.contains("bubble-skin")
      ? route.paintCache[file].replace(/fill="#71CCDA"/gi, 'fill="' + hex + '"')
      : recolorBalloonSvg(route.paintCache[file], hex);
    node.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(painted);
  }));
}

function view() {
  if (route.name === "loading") return kCenter("KidPlus", t("Đang mở tủ bài học…", "Opening lesson library…"));
  if (route.name === "error") return kCenter(t("Chưa mở được", "Unable to open"), route.message);
  if (route.name === "profiles") return viewProfiles();
  if (route.name === "play") return viewPlay();
  if (route.name === "result") return viewResult();
  if (route.name === "hub") return viewHub();
  if (route.name === "subject") return viewSubject();
  if (route.name === "search") return viewSearch();
  if (route.name === "badges") return viewBadges();
  if (route.name === "parent") return viewParent();
  if (route.name === "survey") return viewSurvey();
  if (route.name === "lock") return viewLock();
  if (route.name === "subjects") return viewSubjects();
  if (route.name === "daily") return viewDaily();
  if (route.name === "magic-hub") return viewMagicHub();
  if (route.name === "magic-coloring-hub") return viewMagicColoringHub();
  return viewHome();
}

function kCenter(title, message) {
  return `<div class="k-center" style="background-image:url('${assetUrl("images/bg_home.svg")}')">
    <img class="k-center-logo" src="${uiAsset("logo_kidplus.svg")}" alt="KidPlus">
    <div class="k-panel k-center-panel"><h1>${esc(title)}</h1><p>${esc(message)}</p></div>
  </div>`;
}

function kPage({ title, sub, bg, body, back, right, cls }) {
  const backHtml = back
    ? `<button class="k-round-btn k-back" data-act="${back.act}"${back.key != null ? ` data-key="${esc(back.key)}"` : ""} title="${esc(back.title || t("Quay lại", "Back"))}"><img src="${uiAsset("btn_back_list.svg")}" alt=""></button>`
    : `<span class="k-back-space"></span>`;
  return `<div class="k-stage k-page ${cls || ""}" style="--page-bg:${bg || "#E9F7FF"}">
    <header class="k-head">${backHtml}<div class="k-head-title"><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}</div><div class="k-head-right">${right || ""}</div></header>
    <div class="k-scroll">${body}</div>
  </div>`;
}

function homeItems() {
  const items = [];
  const p = profile();
  if (window.KIDPLUS_AGE_HUB || window.KIDPLUS_MAGIC_COLORING) {
    items.push({
      type: "magic", key: "magic-hub", name: t("Theo độ tuổi", "By Age"), color: "#FF4081",
      icon: uiAsset("btn_subject_to_mau_di_chuyen.svg"),
      tip: t("Kho trò chơi & bài hát gom theo từng độ tuổi (2–3, 3–4, 4–5, 5–6 tuổi)", "Games & songs organized by age group (2–3, 3–4, 4–5, 5–6)")
    });
  }
  if (!p || p.age !== 1) {
    items.push({
      type: "challenge", key: "daily", name: t("Thử thách ngày", "Daily Challenge"), color: "#FF6008",
      icon: assetUrl("images/btn_subject_thu_thach_ngay.svg"),
      doneIcon: assetUrl("images/btn_subject_thu_thach_ngay_done.svg"),
      tip: t("Thử thách ngày · còn ", "Daily Challenge · ") + timeLeft()
    });
  }
  for (const s of SUBJECTS) {
    if ((state.hidden || []).includes(s.key)) continue;
    const all = lessonsOf(s.key);
    const done = all.filter((l) => prog(l.id)?.stars).length;
    const label = subjectName(s);
    items.push({
      type: "subject", key: s.key, name: label, color: s.color,
      icon: subjectIcon(s), tip: `${label} · ${done}/${all.length} ${t("bài", "lessons")}`
    });
  }
  items.push({ type: "selector", key: "subjects", name: t("Môn học", "Subjects"), color: "#848484", icon: uiAsset("btn_subject_mon_hoc.svg"), tip: t("Xem tất cả các môn học", "Browse all subjects") });
  return items;
}

function homeCard(item) {
  const dailyDone = route.dailyDone || isDailyDone(profile());
  const icon = item.type === "challenge" && dailyDone ? item.doneIcon : item.icon;
  return `<button class="k-card" style="--c:${item.color}" data-act="${item.type === "subject" ? "subject" : item.key}"${item.type === "subject" ? ` data-key="${esc(item.key)}"` : ""} title="${esc(item.tip || item.name)}">
    <img class="k-card-art" src="${icon}" alt="">
    <span class="k-card-label">${esc(item.name)}</span>
    ${item.type === "challenge" ? `<span class="k-bonus">x${Math.min(5, (profile()?.dailyStreak || 0) + 1)}</span>` : ""}
  </button>`;
}

function viewHome() {
  const p = profile();
  const top = (act, img, title) => `<button class="k-top-btn" data-act="${act}" title="${esc(title)}"><img src="${img}" alt=""></button>`;
  const cards = homeItems().map(homeCard).join("");
  return `<div class="k-stage k-home">
    <img class="k-bg" src="${assetUrl("images/bg_home.svg")}" alt="">
    <button class="k-hero" data-act="profiles" title="${esc(t("Bạn học: ", "Learner: ") + (p?.name || "") + " (" + (p?.age || "") + " " + t("tuổi", "yrs") + ")")}"><img src="${assetUrl("images/thuthach_bg_boy.svg")}" alt=""></button>
    <img class="k-logo" src="${uiAsset("logo_kidplus.svg")}" alt="KidPlus">
    <div class="k-top k-top-left">
      ${top("badges", assetUrl("images/home_btn_sticker_book.svg"), t("Bộ sưu tập sticker", "Sticker book"))}
      ${top("subjects", uiAsset("btn_shop_home.svg"), t("Tất cả môn học", "All subjects"))}
      ${top("parent", assetUrl("images/btn_premium_home.svg"), t("Đã mở khóa tất cả bài học", "All lessons unlocked"))}
      ${(window.KIDPLUS_AGE_HUB || window.KIDPLUS_MAGIC_COLORING) ? `<button class="ah-home-pill" data-act="magic-hub" title="${esc(t("Kho trò chơi & bài hát theo độ tuổi", "Games & songs by age"))}">🌟 ${esc(t("Theo độ tuổi", "By Age"))}</button>` : ""}
    </div>
    <div class="k-top k-top-right">
      ${top("search", assetUrl("images/btn_search.svg"), t("Tìm bài học", "Search lessons"))}
      <button class="k-profile-btn" data-act="profiles" title="${esc(t("Hồ sơ: ", "Profile: ") + (p?.name || ""))}">
        <img src="${assetUrl("images/thuthach_bg_boy.svg")}" alt="">
      </button>
      ${top("parent", assetUrl("images/btn_settings.svg"), t("Cài đặt phụ huynh", "Parent settings"))}
    </div>
    <button class="k-carousel-nav k-carousel-prev" data-act="carousel-prev" title="${esc(t("Cuộn trái", "Scroll left"))}" aria-label="${esc(t("Trước", "Previous"))}">‹</button>
    <div class="k-carousel">${cards}</div>
    <button class="k-carousel-nav k-carousel-next" data-act="carousel-next" title="${esc(t("Cuộn phải", "Scroll right"))}" aria-label="${esc(t("Sau", "Next"))}">›</button>
  </div>`;
}

function viewSubject() {
  const s = subjectOf(route.key);
  const list = lessonsOf(route.key);
  const done = list.filter((l) => prog(l.id)?.stars).length;

  // Góc nâng cấp nổi bật riêng cho từng môn (Tráo thẻ Glenn Doman 3 chế độ + Trò chơi tương tác nâng cấp theo đúng môn!)
  let featuredHtml = "";
  if (route.key === "flashcards") {
    featuredHtml = `<section class="k-section">
      <div class="mc-hub-banner" style="margin-top:0">
        <div class="mc-hub-banner-text">
          <span class="mc-hub-banner-badge">🃏 ${esc(t("Tráo Thẻ Glenn Doman Nâng Cấp · 3 Chế Độ", "Upgraded 3-Mode Glenn Doman Flashcards"))}</span>
          <h2>${esc(t("Kho Tráo Thẻ Hình Ảnh & Giọng Tiếng Việt Chuẩn", "Interactive Picture Flashcard Studio"))}</h2>
          <p>${esc(t("Chọn từ 20+ chủ đề (Con vật, Trái cây, Xe cộ, Vũ trụ...), lật thẻ học từ, bật Tráo Nhanh Tự Động Glenn Doman hoặc chơi Đố Bé Chọn Đúng Thẻ!", "20+ illustrated decks with Auto-Flash Glenn Doman mode & Listen-and-Pick Quiz!"))}</p>
        </div>
      </div>
      <div id="fc-pro-root"></div>
    </section>`;
  } else if (window.KIDPLUS_KIDS34_GAMES) {
    const proGames = (window.KIDPLUS_KIDS34_GAMES.GAMES || []).filter((g) => g.subject === route.key);
    const mc = route.key === "mythuat" ? window.KIDPLUS_MAGIC_COLORING : null;
    const coloringCard = mc ? `<button class="mc-pack-card" style="--mc-card-bg:#FFF5FA;--mc-accent:#FF4081" data-act="magic-coloring-hub">
      <img class="mc-pack-art" src="${assetUrl("/app/ui/magic_pack_rainbow.svg")}" alt="">
      <div class="mc-pack-meta">
        <div class="mc-pack-top"><span class="mc-pack-tag">🖍️ 7 chủ đề · ${mc.PACKS.reduce((a, p) => a + p.items.length, 0)} tranh</span><span class="mc-pack-count">Chạm tô &amp; Xịt ★</span></div>
        <h3>${esc(t("Tô Màu Di Chuyển & Chạm Tô", "Magic Coloring Studio"))}</h3>
        <p>${esc(t("250+ tranh đa chủ đề, chế độ Chạm tô 1 bấm đổ đầy và Bình xịt kim tuyến đọc đủ 17 màu tiếng Việt!", "250+ coloring pages with 1-tap fill & glitter spray!"))}</p>
      </div>
    </button>` : "";
    if (proGames.length || coloringCard) {
      const cardsHtml = coloringCard + proGames.map((g) => `<button class="mc-pack-card" style="--mc-card-bg:${g.cardBg};--mc-accent:${g.accent}" data-act="lesson" data-id="${esc(g.id)}">
        <img class="mc-pack-art" src="${assetUrl(g.thumb)}" alt="">
        <div class="mc-pack-meta">
          <div class="mc-pack-top"><span class="mc-pack-tag">${g.cursor} ${esc(t(g.tag.vi, g.tag.en))}</span></div>
          <h3>${esc(t(g.title.vi, g.title.en))}</h3>
          <p>${esc(t(g.desc.vi, g.desc.en))}</p>
        </div>
      </button>`).join("");
      featuredHtml = `<section class="k-section">
        <div class="k34-section-title" style="margin-top:0">
          <span>🌟 ${esc(t("Trò Chơi & Học Vui Nâng Cấp · Môn " + subjectName(s), "Upgraded Interactive Games · " + subjectName(s)))}</span>
          <span class="k34-section-pill">${proGames.length + (coloringCard ? 1 : 0)} ${esc(t("hoạt động mới", "upgraded"))}</span>
        </div>
        <div class="mc-pack-grid">${cardsHtml}</div>
      </section>`;
    }
  }

  const proIds = new Set(((window.KIDPLUS_KIDS34_GAMES && window.KIDPLUS_KIDS34_GAMES.GAMES) || []).map((g) => g.id));
  const classicList = list.filter((l) => !proIds.has(l.id) && !(window.KIDPLUS_MAGIC_COLORING && window.KIDPLUS_MAGIC_COLORING.isMagicLesson(l)));
  const groups = ["A", "B", "C", "D"].map((d) => ({ d, items: classicList.filter((l) => l.difficulty === d) })).filter((g) => g.items.length);
  const classicBody = groups.map((g) => `<section class="k-section">
      <h2 class="k-section-head"><img src="${uiAsset("list_header.svg")}" alt=""><span>${esc(levelName(g.d))} · ${g.items.length} ${esc(t("bài", "lessons"))}</span></h2>
      <div class="k-lessons">${g.items.map(lessonCard).join("")}</div>
    </section>`).join("");
  const body = (featuredHtml + classicBody) || `<p class="k-empty">${esc(t("Chưa có bài trong môn này.", "No lessons in this subject yet."))}</p>`;
  const right = `<button class="k-btn" data-act="parent" title="${esc(t("Cài đặt phụ huynh", "Parent settings"))}">${esc(t("Đã mở khóa", "All unlocked"))}</button>
    <button class="k-head-btn k-head-play" data-act="random-play" data-key="${esc(route.key)}" title="${esc(t("Chơi bài ngẫu nhiên", "Play random lesson"))}"><img src="${assetUrl("images/btn_play_top.svg")}" alt=""></button>`;
  return kPage({
    title: subjectName(s),
    sub: `${done}/${list.length} ${t("bài đã xong · Đã mở khóa tất cả", "completed · All unlocked")}`,
    bg: listBgOf(route.key),
    body,
    back: { act: "home", title: t("Trang chủ", "Home") },
    right,
    cls: "k-subject-page"
  });
}

function lessonCard(l) {
  const thumb = mediaOf(l.id).thumb;
  const mark = LEVEL_MARK[l.difficulty] || "de";
  const locked = !canPlay(l);
  const title = `${titleOf(l)} · ${mechName(l.mechanic)}${locked ? t(" · chưa mở", " · locked") : ""}`;
  return `<button class="k-lesson${locked ? " is-locked" : ""}" data-act="lesson" data-id="${esc(l.id)}" title="${esc(title)}">
    ${thumb ? `<img class="k-lesson-art" src="${assetUrl(thumb)}" alt="">` : `<span class="k-lesson-text">${esc(titleOf(l))}</span>`}
    <img class="k-level-mark" src="${assetUrl("images/list_bg_" + mark + ".svg")}" alt="">
    ${l.free ? `<img class="k-free-mark" src="${assetUrl("images/list_bg_free.svg")}" alt="">` : ""}
    ${prog(l.id)?.stars ? `<span class="k-lesson-done" title="${prog(l.id).stars} ${esc(t("sao", "stars"))}">★</span>` : ""}
  </button>`;
}

function searchResultsHtml() {
  const q = norm(route.q || "");
  const qPlain = unsigned(route.q || "");
  const hits = q ? lessons.filter((l) => {
    const hay = (l.title.vi || "") + " " + (l.title.en || "") + " " + l.id + " " + l.subject;
    return norm(hay).includes(q) || unsigned(hay).includes(qPlain);
  }).slice(0, 60) : [];
  return `<p class="k-hint">${q ? `${hits.length} ${esc(t("bài phù hợp", "matching lessons"))}` : esc(t(`Nhập tên bài để tìm trong ${lessons.length} bài.`, `Type a name to search ${lessons.length} lessons.`))}</p>
    <div class="k-lessons">${hits.map(lessonCard).join("")}</div>`;
}

function viewSearch() {
  const body = `<div class="k-searchbar"><input class="k-search-input" id="q" value="${esc(route.q || "")}" placeholder="${esc(t("Tìm tên bài bằng tiếng Việt hoặc tiếng Anh", "Search lessons in Vietnamese or English"))}" autocomplete="off" data-act="noop"></div>
    <div class="k-search-results">${searchResultsHtml()}</div>`;
  return kPage({ title: t("Tìm kiếm", "Search"), bg: "#8585FF", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-search-page" });
}

function viewBadges() {
  const done = lessons.filter((l) => prog(l.id)?.stars).length;
  const freeDone = lessons.filter((l) => l.free && prog(l.id)?.stars).length;
  const freeTotal = lessons.filter((l) => l.free).length;
  const badges = [
    [done >= 1, t("Bài đầu tiên", "First lesson")],
    [done >= 10, t("10 bài", "10 lessons")],
    [done >= 40, t("40 bài", "40 lessons")],
    [freeDone >= freeTotal && freeTotal > 0, t("Hoàn thành bài cơ bản", "Starter lessons")],
    [SUBJECTS.some((s) => doneCount(s.key) === lessonsOf(s.key).length && lessonsOf(s.key).length > 0), t("Xong một môn", "Subject master")]
  ];
  const body = `<p class="k-hint">${done}/${lessons.length} ${esc(t("bài đã có sao", "lessons with stars"))} · ${freeDone}/${freeTotal} ${esc(t("bài cơ bản đã xong", "starter lessons done"))}</p>
    <div class="k-badges">${badges.map(([on, name]) => `<div class="k-badge${on ? "" : " is-off"}"><img src="${assetUrl("images/badge_bg.svg")}" alt=""><span>${on ? "🏅" : "🔒"}</span><b>${esc(name)}</b></div>`).join("")}</div>`;
  return kPage({ title: t("Bộ sưu tập sticker", "Sticker Book"), bg: "#512714", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-badges-page" });
}

function viewProfiles() {
  const canDel = state.profiles.length > 1;
  const cards = state.profiles.map((p) => {
    const color = p.color || "#4FDB59";
    return `<div class="k-profile-item" style="--pcolor:${esc(color)}">
      <button class="k-who" style="border:3px solid ${esc(color)}" data-act="use-profile" data-id="${esc(p.id)}">
        <span class="k-who-face" style="box-shadow:0 0 0 3px ${esc(color)}"><img src="${assetUrl("images/thuthach_bg_boy.svg")}" alt=""></span>
        <b>${esc(p.name)}</b><small>${p.age} ${esc(t("tuổi", "yrs"))}${p.id === state.activeId ? esc(t(" · đang học", " · active")) : ""}</small>
      </button>
      ${canDel ? `<button class="k-btn k-btn-danger k-profile-del" data-act="del-profile" data-id="${esc(p.id)}" title="${esc(t("Xóa hồ sơ", "Delete profile"))}">${esc(route.confirmDelId === p.id ? t("Xác nhận xóa?", "Confirm?") : t("Xóa", "Delete"))}</button>` : ""}
    </div>`;
  }).join("");
  return `<div class="k-stage k-profiles" style="background-image:url('${assetUrl("images/bg_home.svg")}')">
    <img class="k-profiles-logo" src="${uiAsset("logo_kidplus.svg")}" alt="KidPlus">
    <div class="k-panel k-profiles-panel">
      <h1>${esc(t("Ai đang học?", "Who is learning?"))}</h1>
      <p class="k-hint">${esc(t("Mỗi bạn có tiến độ và khảo sát riêng, lưu trực tiếp trên máy.", "Each learner has separate progress and placement saved on this device."))}</p>
      <div class="k-who-list">${cards || `<p class="k-empty">${esc(t("Chưa có bạn học. Thêm một bạn bên dưới.", "No profiles yet. Add one below."))}</p>`}</div>
      <form class="k-form" id="profile-form">
        <input id="pname" required maxlength="16" placeholder="${esc(t("Tên bé", "Child's name"))}">
        <select id="page">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}"${n === 4 ? " selected" : ""}>${n} ${esc(t("tuổi", "yrs"))}</option>`).join("")}</select>
        <input id="pcolor" type="color" value="#4FDB59" title="${esc(t("Màu hồ sơ", "Profile color"))}">
        <button class="k-btn k-btn-primary" type="submit">${esc(t("Thêm bạn học", "Add profile"))}</button>
      </form>
    </div>
  </div>`;
}

function viewParent() {
  if (!route.pinOk) {
    const entry = route.pinEntry || "";
    const masked = "•".repeat(entry.length) + "·".repeat(Math.max(0, 4 - entry.length));
    const pad = [1, 2, 3, 4, 5, 6, 7, 8, 9, "clear", 0, "ok"];
    const keyHtml = (n) => {
      if (typeof n === "number") return `<button class="k-key" data-act="pin" data-key="${n}">${n}</button>`;
      if (n === "clear") return `<button class="k-key k-key-text" data-act="pin" data-key="clear">${esc(t("Xóa", "Clear"))}</button>`;
      return `<button class="k-key k-key-submit" data-act="pin" data-key="ok">${esc(t("Vào", "OK"))}</button>`;
    };
    const body = `<div class="k-pin-panel">
      <p class="k-hint">${esc(t("Mã mặc định trên máy này là 1234. Đổi mã sau khi vào.", "Default PIN on this device is 1234. You can change it inside."))}</p>
      <div class="k-pin-display">${esc(masked)}</div>
      <div class="k-pin-pad">${pad.map(keyHtml).join("")}</div>
      <p class="k-error">${esc(route.pinMsg || "")}</p>
    </div>`;
    return kPage({ title: t("Cài đặt phụ huynh", "Parent Settings"), bg: "#E9F7FF", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-parent-page" });
  }
  const p = profile();
  const rows = SUBJECTS.map((s) => `<div class="k-report-row"><b>${esc(subjectName(s))}</b><span>${doneCount(s.key)}/${lessonsOf(s.key).length} ${esc(t("bài", "lessons"))}</span><i><em style="width:${lessonsOf(s.key).length ? Math.round(doneCount(s.key) / lessonsOf(s.key).length * 100) : 0}%"></em></i></div>`).join("");
  const setting = (act, label, on, note) => `<button class="k-setting${on ? " is-on" : ""}" data-act="${act}"><span>${esc(label)}</span><i>${esc(note || (on ? t("Đang bật", "On") : t("Đang tắt", "Off")))}</i></button>`;
  const resetLabel = route.confirmReset ? t("Nhấn lại để xác nhận xóa sao", "Click again to confirm reset") : t("Xóa sao của bạn này", "Reset profile stars");
  const body = `<div class="k-settings-grid">
    <section class="k-panel k-settings">
      <h2>${esc(t("Học tập", "Learning"))}</h2>
      <div class="k-setting is-on"><span>${esc(t("Tất cả bài học", "All lessons"))}</span><i>${esc(t(`Đã mở khóa ${lessons.length} bài`, `Unlocked ${lessons.length} lessons`))}</i></div>
      ${setting("toggle-sound", t("Âm thanh", "Sound"), state.sound)}
      ${setting("music", t("Nhạc nền", "Background music"), state.music)}
      ${setting("toggle-zoom-lock", t("Khóa phóng to 2 ngón (khi bé nghịch)", "Lock pinch-zoom (kids lock)"), !!state.lockZoom)}
      <button class="k-setting" data-act="lang"><span>${esc(t("Ngôn ngữ giao diện", "Interface language"))}</span><i>${state.lang === "vi" ? "Tiếng Việt" : "English"}</i></button>
      <div class="k-actions"><button class="k-btn" data-act="survey">${esc(t("Khảo sát đầu vào", "Placement survey"))}</button><button class="k-btn" data-act="profiles">${esc(t("Đổi bạn học", "Switch profile"))}</button><button class="k-btn k-btn-danger" data-act="reset-progress">${esc(resetLabel)}</button></div>
      ${route.resetDoneMsg ? `<p class="k-hint">${esc(route.resetDoneMsg)}</p>` : ""}
    </section>
    <section class="k-panel k-settings">
      <h2>${esc(p?.name || "")} · ${p?.age || ""} ${esc(t("tuổi · báo cáo", "yrs · report"))}</h2>
      <p class="k-hint">${esc(t(`Tất cả ${lessons.length} bài đã mở khóa.`, `All ${lessons.length} lessons are unlocked.`))}</p>
      <div class="k-report">${rows}</div>
      <form class="k-form k-pin-form" id="pin-form"><input id="newpin" maxlength="4" inputmode="numeric" placeholder="${esc(t("Mã mới, 4 số", "New 4-digit PIN"))}"><button class="k-btn" type="submit">${esc(t("Đổi mã", "Change PIN"))}</button></form>
      ${route.pinSavedMsg ? `<p class="${route.pinSavedErr ? "k-error" : "k-hint"}">${esc(route.pinSavedMsg)}</p>` : ""}
    </section>
  </div>`;
  return kPage({ title: t("Cài đặt phụ huynh", "Parent Settings"), bg: "#E9F7FF", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-parent-page" });
}

function viewSurvey() {
  const p = profile();
  if (!p) return viewProfiles();
  const survey = p.survey || {};
  const blocks = SKILLS.map(([key, vi, en]) => `<div class="k-skill"><b>${esc(t(vi, en))}</b><div class="k-chips">${["A", "B", "C", "D"].map((d) => `<button class="k-chip${survey[key] === d ? " is-on" : ""}" data-act="skill" data-skill="${esc(key)}" data-level="${d}">${d}</button>`).join("")}</div></div>`).join("");
  const body = `<div class="k-panel k-survey"><p class="k-hint">${esc(t("A dễ nhất, D thành thạo hơn. Mỗi môn có thể chọn một mức riêng.", "A is easiest, D is advanced. Each subject can have its own level."))}</p><div class="k-skills">${blocks}</div><div class="k-actions"><button class="k-btn k-btn-primary" data-act="home">${esc(t("Xong", "Done"))}</button></div></div>`;
  return kPage({ title: t("Khảo sát đầu vào", "Placement Survey"), bg: "#F1E2FF", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-survey-page" });
}

function viewLock() {
  const lesson = byId.get(route.id);
  return `<div class="k-center" style="background-image:url('${assetUrl("images/bg_home.svg")}')">
    <div class="k-panel k-lock-panel">
      <img class="k-modal-art" src="${assetUrl("images/btn_premium_home.svg")}" alt="">
      <h1>${esc(t("Bài này chưa mở", "Lesson locked"))}</h1>
      <p><b>${esc(titleOf(lesson))}</b></p>
      <div class="k-actions"><button class="k-btn k-btn-primary" data-act="subject" data-key="${esc(subjectKeyFor(lesson))}">${esc(t("Quay lại", "Back"))}</button><button class="k-btn" data-act="parent">${esc(t("Cài đặt phụ huynh", "Parent settings"))}</button></div>
    </div></div>`;
}

function viewSubjects() {
  const ageTile = (window.KIDPLUS_AGE_HUB || window.KIDPLUS_MAGIC_COLORING)
    ? `<button class="k-subject-choice" style="--c:#FF4081" data-act="magic-hub" title="${esc(t("Kho trò chơi & bài hát theo độ tuổi", "Games & songs by age"))}">
        <img src="${uiAsset("btn_subject_to_mau_di_chuyen.svg")}" alt=""><span>${esc(t("Theo độ tuổi", "By Age"))}</span><small>${esc(t("2–3 · 3–4 · 4–5 · 5–6 tuổi", "Ages 2–6"))}</small>
      </button>`
    : "";
  const body = `<div class="k-subject-grid">${ageTile}${SUBJECTS.map((s) => `<button class="k-subject-choice" style="--c:${s.color}" data-act="subject" data-key="${esc(s.key)}" title="${esc(subjectName(s))}">
    <img src="${subjectIcon(s)}" alt=""><span>${esc(subjectName(s))}</span><small>${lessonsOf(s.key).length} ${esc(t("bài", "lessons"))}</small>
  </button>`).join("")}</div>`;
  return kPage({ title: t("Môn học", "Subjects"), sub: t(`Tất cả ${SUBJECTS.length} môn trong KIDPlus`, `All ${SUBJECTS.length} subjects in KIDPlus`), bg: "#F1F6FF", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-subjects-page" });
}

function dailyPicks() {
  const seed = localDateKey() + "|" + (state.activeId || "");
  const free = lessons.filter((l) => l.free);
  const pool = state.unlocked ? lessons : (free.length >= 20 ? free : lessons.filter((l) => canPlay(l)));
  return pool.slice().sort((a, b) => hashText(a.id + seed) - hashText(b.id + seed)).slice(0, 20);
}

function viewDaily() {
  const picks = dailyPicks();
  const p = profile();
  const bonus = Math.min(5, (p?.dailyStreak || 0) + 1);
  const doneToday = dailyDoneIds(p).length;
  const goalDone = isDailyDone(p);
  const bannerIcon = assetUrl(goalDone ? "images/btn_subject_thu_thach_ngay_done.svg" : "images/btn_subject_thu_thach_ngay.svg");
  const body = `<div class="k-daily-banner"><img src="${bannerIcon}" alt=""><div><b>${esc(goalDone ? t("Hoàn thành mục tiêu hôm nay!", "Today's goal completed!") : t(`Mục tiêu hôm nay: ${doneToday}/${DAILY_GOAL} bài`, `Today's goal: ${doneToday}/${DAILY_GOAL} lessons`))}</b><span>${esc(t("Còn ", "Time left "))}${timeLeft()} · ${esc(t("chuỗi", "streak"))} x${bonus}</span></div></div>
    <div class="k-lessons">${picks.map(lessonCard).join("")}</div>`;
  return kPage({ title: t("Thử thách ngày", "Daily Challenge"), sub: t(`${picks.length} bài được chọn cho hôm nay`, `${picks.length} lessons picked for today`), bg: "#FFF3E2", body, back: { act: "home", title: t("Trang chủ", "Home") }, cls: "k-daily-page" });
}

function viewMagicHub() {
  const hub = window.KIDPLUS_AGE_HUB;
  const ageId = route.ageGroup || (hub ? hub.defaultAgeGroupFor(profile()?.age) : "3-4");
  const grp = hub ? hub.getGroup(ageId) : { bg: "#FFF0F6", label: { vi: "3–4 tuổi", en: "Ages 3–4" } };
  const helpers = Object.assign(magicHelpers(), { lessons, renderLessonCard: lessonCard });
  const body = hub
    ? hub.renderHub(ageId, helpers)
    : ((window.KIDPLUS_MAGIC_COLORING ? window.KIDPLUS_MAGIC_COLORING.renderHub(helpers) : "") +
       (window.KIDPLUS_KIDS34_GAMES ? window.KIDPLUS_KIDS34_GAMES.renderHubCards(helpers) : ""));
  return kPage({
    title: t("Kho Trò Chơi Theo Độ Tuổi", "Games & Songs by Age"),
    sub: t("Đang xem nhóm " + grp.label.vi + " · Chọn nhóm tuổi bên dưới để chuyển", "Viewing " + grp.label.en + " · Switch age group below"),
    bg: grp.bg || "#FFF0F6",
    body: body || `<p class="k-empty">${esc(t("Đang tải…", "Loading…"))}</p>`,
    back: { act: "home", title: t("Trang chủ", "Home") },
    cls: "k-magic-hub-page"
  });
}

function viewMagicColoringHub() {
  const mc = window.KIDPLUS_MAGIC_COLORING;
  const body = mc ? mc.renderHub(magicHelpers()) : `<p class="k-empty">${esc(t("Đang tải…", "Loading…"))}</p>`;
  return kPage({
    title: t("Tô Màu Di Chuyển · 7 Chủ Đề", "Move-to-Color · 7 Themes"),
    sub: t("Chọn 1 chủ đề bên dưới để chọn màu và di chuyển tô gọn trong đường viền", "Pick a theme below to choose colors and brush inside the lines"),
    bg: "#FFF0F6",
    body,
    back: { act: "magic-hub", title: t("Kho theo độ tuổi", "Back to Age Hub") },
    cls: "k-magic-hub-page"
  });
}

function magicHelpers() {
  return {
    t,
    esc,
    assetUrl,
    lang: state.lang,
    activeId: state.activeId,
    soundOn: () => !!state.sound,
    playUrl,
    speak: (text) => speak(text, state.lang === "en" ? "en-US" : "vi-VN"),
    onPackProgress: (packId, doneCnt, totalCnt) => {
      const starsN = doneCnt >= 3 ? 3 : doneCnt >= 2 ? 2 : 1;
      const rec = prog(packId);
      if (!rec || starsN > rec.stars) {
        state.progress[state.activeId] = state.progress[state.activeId] || {};
        state.progress[state.activeId][packId] = { stars: starsN, at: Date.now() };
        save();
      }
      const bar = root.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((doneCnt / Math.max(1, totalCnt)) * 100)) + "%";
    }
  };
}

function hashText(text) {
  let h = 0;
  for (const ch of String(text)) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  return h;
}

function alphabetCards() {
  const deck = (extras.gds || []).find((item) => /alphabet/i.test(item.folder) && !/capital/i.test(item.folder));
  if (!deck) return [];
  return deck.items.filter((item) => /^[a-z]$/i.test(item.name && (item.name.en || item.name.vi) || "")).map((item) => {
    const label = item.name.en || item.name.vi;
    return {
      src: "/content/flashcards/tu-lieu/images/topics/" + deck.folder + "/" + item.path,
      label,
      sound: "/content/phonics/tu-lieu/sounds/en/english phonics/" + label.toLowerCase() + ".mp3"
    };
  });
}

function topicCards(lesson) {
  const decks = (extras.gds || []).filter((item) => item.items && item.items.length >= 4 && !/alphabet/i.test(item.folder));
  if (!decks.length) return [];
  const deck = decks[hashText(lesson.id) % decks.length];
  return deck.items.map((item) => {
    const label = (item.name && (item.name.vi || item.name.en)) || pathStem(item.path);
    const stem = String(item.path).replace(/\.svg$/i, "");
    return {
      src: "/content/flashcards/tu-lieu/images/topics/" + deck.folder + "/" + item.path,
      label,
      sound: "/content/flashcards/tu-lieu/sounds/vi/topics/" + deck.folder + "/" + stem + ".mp3"
    };
  });
}

function colorCards() {
  const names = [["đỏ", "red"], ["cam", "orange"], ["vàng", "yellow"], ["lục", "green"], ["lam", "blue"], ["tím", "purple"], ["hồng", "pink"], ["đen", "black"], ["trắng", "white"], ["nâu", "brown"]];
  return names.map(([vi, en]) => ({
    label: vi,
    src: "/content/flashcards/tu-lieu/images/topics/Colors/" + en + ".svg",
    sound: "/content/flashcards/tu-lieu/sounds/vi/topics/Colors/" + en + ".mp3"
  }));
}

function isColorLesson(lesson) {
  return /sac|mau|color|rainbow|cauvong/.test(lesson.id + " " + ((lesson.title && lesson.title.en) || ""));
}

function packOf(lesson) {
  return (media.packs && media.packs[lesson.id]) || null;
}

function sceneOf(lesson) {
  return (media.scenes && lesson && media.scenes[lesson.id]) || null;
}

function showLabel(label) {
  const text = String(label || "").trim();
  if (!text) return "";
  if (/[_0-9]/.test(text) && !/\s/.test(text)) return "";
  return text;
}

function cardsFor(lesson) {
  if (lesson.subject === "phonics" && /balloon|bongbay/i.test(lesson.id)) {
    const letters = alphabetCards();
    if (letters.length >= 4) return letters;
  }
  const scene = sceneOf(lesson);
  if (scene && scene.cards && scene.cards.length >= 4) return scene.cards;
  const pack = packOf(lesson);
  if (pack && pack.images && pack.images.length >= 4) {
    const nice = pack.images.filter((card) => showLabel(card.label));
    if (nice.length >= 4) return nice;
  }
  if (lesson.subject === "phonics" && /balloon|letter|sound/.test(lesson.id)) return alphabetCards();
  if (lesson.subject === "phonics") return media.phonicsCards || [];
  if (isColorLesson(lesson)) return colorCards();
  if (lesson.subject === "nhanbiet" || lesson.subject === "vocab" || /bongbay|balloon/.test(lesson.id)) return topicCards(lesson);
  const sprites = media.sprites && media.sprites[lesson.id];
  if (sprites && sprites.images.length >= 2) {
    const sound = ((mediaOf(lesson.id).voice || [])[0]) || "";
    return sprites.images.map((src) => ({ src, label: pathStem(src), sound }));
  }
  if (lesson.subject === "mythuat" || lesson.subject === "amnhac") return colorCards();
  return topicCards(lesson);
}

function isDecorationCard(card) {
  return /(_bg\b|^badge_|\/badge_)/i.test(String(card && card.label || "") + " " + String(card && card.src || ""));
}

function dedupeCards(list) {
  const seen = new Set();
  const out = [];
  for (const card of list) {
    if (!card || !card.src || !card.label) continue;
    const key = norm(card.label);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(card);
  }
  return out;
}

function startPictureRound(lesson) {
  const owned = sceneOf(lesson) && sceneOf(lesson).kind === "board";
  let raw = cardsFor(lesson).filter((card) => card && card.src && card.label && !isDecorationCard(card));
  if (owned) raw = raw.filter((card) => card.sound || showLabel(card.label));
  const pool = dedupeCards(raw);
  if (pool.length < 4) return false;
  const start = (hashText(lesson.id) + (route.qi || 0) * 5) % pool.length;
  const correct = pool[start];
  const caption = showLabel(correct.label);
  if (!correct.sound && !caption) return false;
  const rest = [];
  for (let step = 1; rest.length < 3 && step < pool.length; step += 1) rest.push(pool[(start + step) % pool.length]);
  const isBalloonLetter = lesson.subject === "phonics" && /balloon|bongbay/i.test(lesson.id);
  const isBalloonPic = !isBalloonLetter && /balloon|bongbay/i.test(lesson.id);
  const palette = ["#0593FF", "#EE2957", "#4BDB0D", "#F050D8", "#FFB901"];
  const picked = shuffle([correct].concat(rest));
  route.mode = "pictures";
  route.cards = isBalloonPic
    ? picked.map((card, idx) => Object.assign({}, card, { hex: palette[idx % palette.length] }))
    : picked;
  if (owned && !route.roundTotal) route.roundTotal = 4;
  const promptText = caption
    ? ((!correct.sound || !state.sound)
      ? (t("Chọn: ", "Choose: ") + caption)
      : (t("Nghe rồi chọn: ", "Listen and choose: ") + caption))
    : titleOf(lesson);
  route.item = { prompt_vi: promptText, answer: correct.label };
  route.say = correct.sound || "";
  if (isBalloonLetter) route.cards = route.cards.map((card, idx) => Object.assign({}, card, { hex: palette[idx % palette.length] }));
  route.balloon = isBalloonLetter;
  route.balloonPic = isBalloonPic;
  route.balloonTint = isBalloonPic || isBalloonLetter;
  route.effect = route.balloon || route.balloonPic ? "sounds/effect/balloonpop.mp3" : "";
  return true;
}

function topicPool(lesson, folders) {
  const list = folders || ["Farm Animals", "Wild Animals", "Fruits", "Toys", "Vehicles", "Foods"];
  const folder = list[hashText(lesson.id) % list.length];
  const deck = (extras.gds || []).find((item) => item.folder === folder);
  if (!deck) return [];
  return deck.items.filter((item) => item.path && item.name && (item.name.vi || item.name.en)).map((item) => {
    const label = item.name.vi || item.name.en;
    const stem = String(item.path).replace(/\.svg$/i, "");
    return {
      src: "/content/flashcards/tu-lieu/images/topics/" + folder + "/" + item.path,
      shadow: "/content/flashcards/tu-lieu/images/topics/" + folder + "/shadow/" + item.path,
      label,
      sound: "/content/flashcards/tu-lieu/sounds/vi/topics/" + folder + "/" + stem + ".mp3"
    };
  });
}

function pickFour(lesson, pool) {
  const start = (hashText(lesson.id) + (route.qi || 0) * 5) % pool.length;
  const chosen = [pool[start]];
  for (let step = 1; chosen.length < 4 && step < pool.length; step += 1) chosen.push(pool[(start + step) % pool.length]);
  return chosen;
}

const TOPIC_FRAMES = {
  BubbleGameFragment: "bubble",
  Puzzle2GameFragment: "names",
  MagnifyGameFragment: "magnify",
  ShadowGameFragment: "shadow",
  Shadow2GameFragment: "shadow",
  Scroll3GameFragment: "tap",
  BarHorizontalGameFragment: "order",
  BarVerticalGameFragment: "order",
  Curtain1GameFragment: "tap",
  Curtain2GameFragment: "tap",
  DoorGameFragment: "tap",
  PhanBietGameFragment: "tap",
  StorageGameFragment: "tap",
  InsideGameFragment: "tap",
  ShellGameFragment: "tap",
  BinocularsGameFragment: "tap",
  RotationGameFragment: "tap",
  Puzzle4GameFragment: "tap"
};

function startTopicFrame(lesson) {
  const frame = TOPIC_FRAMES[lesson.screen];
  if (!frame) return false;
  const pool = topicPool(lesson, frame === "shadow" ? ["Farm Animals", "Wild Animals", "Toys"] : null);
  if (pool.length < 4) return false;
  const four = pickFour(lesson, pool);
  const correct = four[0];
  route.topicFrame = frame;
  route.balloon = false;
  route.balloonPic = false;
  route.balloonTint = false;
  route.bubble = false;
  route.hero = "";
  route.zoom = false;
  route.hideCaption = false;
  route.model = null;
  if (frame === "bubble") {
    route.mode = "float";
    route.floatSkin = "bubble";
    route.floatMax = 3;
    route.floatSpan = 4;
    route.floatRise = "80%";
    route.queue = pool.slice(0, 6);
    route.floatItems = 0;
    route.found = 0;
    route.roundTotal = 1;
    route.item = { prompt_vi: t("Bóng nước", "Bubbles"), answer: "" };
    route.say = "/content/nhanbiet/tu-lieu/sounds/vi/nhanbiet/nhanbiet_bubble.mp3";
    route.effect = "";
    return true;
  }
  if (!route.roundTotal) route.roundTotal = 4;
  if (frame === "names" || frame === "magnify") {
    route.mode = "names";
    route.zoom = frame === "magnify";
    route.hero = correct.src;
    route.cards = shuffle(four);
    route.item = { prompt_vi: t("Tên của hình này?", "What is this picture?"), answer: correct.label };
    route.say = (sceneOf(lesson) && sceneOf(lesson).voice) || "";
    route.effect = "";
    return true;
  }
  if (frame === "shadow") {
    route.mode = "pictures";
    route.hero = correct.src;
    route.hideCaption = true;
    route.cards = shuffle(four).map((card) => Object.assign({}, card, { src: card.shadow }));
    route.item = { prompt_vi: t("Chọn bóng giống hình.", "Pick the matching shadow."), answer: correct.label };
    route.say = correct.sound || "";
    route.effect = "";
    return true;
  }
  if (frame === "order") {
    const row = four.map((card, index) => Object.assign({}, card, { token: "m" + index }));
    route.mode = "order";
    route.orderKey = row.map((card) => card.token).join(" ");
    route.item = { prompt_vi: t("Xếp lại hàng giống mẫu.", "Arrange in the same order as the model."), answer: route.orderKey };
    route.model = row;
    route.pool = shuffle(row.map((card) => ({ text: card.token, src: card.src })));
    route.built = [];
    route.say = "";
    route.effect = "";
    return true;
  }
  route.mode = "pictures";
  route.hideCaption = true;
  route.cards = shuffle(four);
  route.item = { prompt_vi: correct.label, answer: correct.label };
  route.say = correct.sound || "";
  route.effect = "";
  return true;
}

function startBalloonPop(lesson) {
  if (!/_list_bongbay$/.test(lesson.id) || lesson.subject === "phonics") return false;
  const folders = ["Farm Animals", "Wild Animals", "Fruits", "Toys", "Vehicles", "Foods"];
  const folder = folders[hashText(lesson.id) % folders.length];
  const deck = (extras.gds || []).find((item) => item.folder === folder);
  if (!deck) return false;
  const pool = deck.items.filter((item) => item.path && item.name && (item.name.vi || item.name.en)).map((item) => {
    const label = item.name.vi || item.name.en;
    const stem = String(item.path).replace(/\.svg$/i, "");
    return {
      src: "/content/flashcards/tu-lieu/images/topics/" + folder + "/" + item.path,
      label,
      sound: "/content/flashcards/tu-lieu/sounds/vi/topics/" + folder + "/" + stem + ".mp3"
    };
  });
  if (pool.length < 4) return false;
  route.mode = "float";
  route.floatSkin = "balloon";
  route.floatMax = 3;
  route.floatSpan = 6;
  route.floatRise = "110%";
  route.queue = pool.slice(0, 6);
  route.floatItems = 0;
  route.found = 0;
  route.roundTotal = 1;
  route.balloonPic = false;
  route.balloonTint = false;
  route.carBg = "/content/nhanbiet/tu-lieu/images/nhanbiet_bg_cloud.svg";
  route.item = { prompt_vi: t("Đập bóng bay", "Pop the balloons"), answer: "" };
  route.say = "/content/nhanbiet/tu-lieu/sounds/vi/nhanbiet/nhanbiet_balloon.mp3";
  route.effect = "";
  return true;
}

function startSample(lesson) {
  if (lesson.mechanic === "memory" || lesson.mechanic === "two-player" || lesson.mechanic === "drag" || lesson.mechanic === "speak") return false;
  if (startBalloonPop(lesson)) return true;
  if (startTopicFrame(lesson)) return true;
  const scene = sceneOf(lesson);
  if (!scene) return false;
  const templates = (scene.templates && scene.templates.length ? scene.templates : (scene.car ? [scene.car] : []));
  if ((scene.kind === "car" || scene.kind === "paint") && templates.length && scene.colors && scene.colors.length >= 4) {
    if (!route.roundTotal) route.roundTotal = 4;
    const colors = scene.colors;
    const start = (hashText(lesson.id) + route.qi * 3) % colors.length;
    const correct = colors[start];
    const rest = [];
    for (let step = 1; rest.length < 3 && step < colors.length; step += 1) rest.push(colors[(start + step) % colors.length]);
    route.mode = "paint";
    route.templates = templates;
    route.carBg = scene.bg || "";
    route.cards = shuffle([correct].concat(rest)).map((color, index) => ({
      label: color.vi,
      hex: color.hex,
      sound: color.sound,
      file: templates[(start + index) % templates.length]
    }));
    route.item = { prompt_vi: scene.prompt || (scene.kind === "car" ? t("Nghe và chạm ô tô đúng màu.", "Listen and tap the matching car.") : t("Nghe và chạm đúng màu.", "Listen and tap the matching color.")), answer: correct.vi };
    route.say = correct.sound || scene.voice || "";
    return true;
  }
  if (scene.kind === "count" && scene.parts && scene.parts.length && scene.counts && scene.counts.length) {
    if (!route.roundTotal) route.roundTotal = scene.counts.length;
    const count = scene.counts[Math.min(route.qi || 0, scene.counts.length - 1)];
    route.mode = "count";
    route.need = count;
    route.parts = scene.parts;
    route.cards = (scene.choices || []).map((choice) => ({ label: choice.label, sound: choice.sound, value: choice.value }));
    const answer = (scene.choices || []).find((choice) => choice.value === count);
    route.item = { prompt_vi: scene.prompt || t("Đếm rồi chọn số.", "Count and pick the number."), answer: answer ? answer.label : String(count) };
    route.say = scene.voice || "";
    return true;
  }
  if (scene.kind === "stage") {
    if (lesson.mechanic === "draw" || lesson.mechanic === "rhythm") return false;
    if (lesson.subject === "ngonngu" && /balloon|bongbay/i.test(lesson.id) && startPictureRound(lesson)) return true;
    const practice = lesson.practice || [];
    const item = practice[route.qi] || { prompt_vi: lesson.objective_vi, answer: lesson.title.vi };
    route.item = item;
    route.mode = "choice";
    route.choices = choicesFor(item.answer, lesson.subject, item);
    route.say = scene.voice || "";
    if (!route.roundTotal) route.roundTotal = Math.max(1, practice.length || 1);
    return true;
  }
  return false;
}

function startAssetRound(lesson) {
  if (["draw", "rhythm", "hub", "two-player", "drag", "speak"].includes(lesson.mechanic)) return false;
  if (lesson.id === "cungchoi_list_cocaro") return false;
  const pool = dedupeCards(cardsFor(lesson).filter((card) => card && card.src && card.label && !isDecorationCard(card)));
  if (pool.length < 3) return false;
  if (lesson.mechanic === "sequence" || (lesson.mechanic === "puzzle" && isColorLesson(lesson))) {
    const isRainbow = pool.length >= 6 && pool[0].label === "đỏ" && pool[5].label === "tím";
    const count = isRainbow ? 6 : Math.min(4, pool.length);
    const start = isRainbow ? 0 : ((hashText(lesson.id) + (route.qi || 0) * 2) % pool.length);
    const slice = [];
    for (let k = 0; k < count; k += 1) slice.push(pool[(start + k) % pool.length]);
    route.mode = "order";
    route.model = slice;
    route.orderKey = slice.map((card) => card.label).join(" ");
    route.item = {
      prompt_vi: isRainbow ? t("Xếp từ đỏ đến tím.", "Order from red to purple.") : t("Xếp các hình theo đúng hàng mẫu.", "Arrange the pictures to match the model."),
      answer: route.orderKey
    };
    route.pool = shuffle(slice.map((card, i) => ({ text: card.label, src: card.src, sound: card.sound, i })));
    route.built = [];
    route.say = (slice[0] && slice[0].sound) || "";
    return true;
  }
  if (lesson.mechanic === "memory") {
    const slice = pool.slice(0, 3);
    route.mode = "memory";
    route.mem = shuffle(slice.flatMap((card, i) => [
      { pair: i, text: card.label, src: card.src, open: false, gone: false },
      { pair: i, text: card.label, src: card.src, open: false, gone: false }
    ]));
    route.open = [];
    route.lock = false;
    route.say = (slice[0] && slice[0].sound) || "";
    return true;
  }
  return startPictureRound(lesson);
}

function setupPlay(lesson) {
  route.feedback = "";
  route.tried = false;
  route.advancing = false;
  route.picked = null;
  route.held = null;
  route.placed = "";
  route.built = [];
  route.taps = [];
  route.badBeat = 0;
  route.strokes = [];
  route.drawing = false;
  route.lock = false;
  route.model = null;
  route.hero = "";
  route.topicFrame = "";
  route.balloon = false;
  route.balloonPic = false;
  route.balloonTint = false;
  route.bubble = false;
  route.cards = null;
  route.choices = null;
  const practice = lesson.practice || [];
  if (window.KIDPLUS_MAGIC_COLORING && window.KIDPLUS_MAGIC_COLORING.isMagicLesson(lesson)) {
    route.mode = "magic-color";
    route.magicIndex = route.magicIndex || 0;
    return;
  }
  if (window.KIDPLUS_KIDS34_GAMES && window.KIDPLUS_KIDS34_GAMES.isKids34Lesson(lesson)) {
    route.mode = "kids34-game";
    return;
  }
  if (lesson.id === "cungchoi_list_cocaro") {
    route.mode = "ttt";
    route.board = Array(9).fill("");
    route.turn = "X";
    return;
  }
  if (lesson.mechanic === "two-player") {
    const item = practice[route.qi] || { prompt_vi: lesson.objective_vi, answer: lesson.title.vi };
    route.item = item;
    route.mode = "race";
    route.choices = choicesFor(item.answer, lesson.subject, item);
    route.side = { a: null, b: null };
    return;
  }
  if (startSample(lesson)) return;
  if (startAssetRound(lesson)) return;
  if (lesson.mechanic === "memory") {
    const labels = [...new Set(practice.map((p) => p.answer).concat(lesson.title.vi))].slice(0, 3);
    while (labels.length < 3) labels.push(t("Đúng rồi", "Great"));
    route.mode = "memory";
    route.mem = shuffle(labels.flatMap((text, i) => [{ pair: i, text }, { pair: i, text }])).map((c) => ({ ...c, open: false, gone: false }));
    route.open = [];
    route.lock = false;
    return;
  }
  const item = practice[route.qi] || { prompt_vi: lesson.objective_vi, answer: lesson.title.vi };
  route.item = item;
  const tokens = String(item.answer).trim().split(/\s+/).filter(Boolean);
  if ((lesson.mechanic === "puzzle" || lesson.mechanic === "sequence") && tokens.length >= 2 && tokens.length <= 8) {
    route.mode = "order";
    route.pool = shuffle(tokens.map((text, i) => ({ text, i })));
    return;
  }
  if (lesson.mechanic === "drag") {
    route.mode = "drag";
    route.choices = choicesFor(item.answer, lesson.subject, item);
    return;
  }
  if (lesson.mechanic === "draw") { route.mode = "draw"; return; }
  if (lesson.mechanic === "rhythm") {
    const m = String(item.answer || "").match(/^\s*(\d+)(?:\s*\/\s*\d+)?\s*$/);
    if (m) {
      route.mode = "rhythm";
      route.need = Math.min(8, Math.max(2, Number(m[1])));
      return;
    }
    route.mode = "choice";
    route.choices = choicesFor(item.answer, lesson.subject, item);
    return;
  }
  if (lesson.mechanic === "speak") {
    route.mode = "speak";
    route.heard = "";
    route.choices = choicesFor(item.answer, lesson.subject, item);
    route.say = lessonCue(lesson.id);
    return;
  }
  route.mode = "choice";
  route.choices = choicesFor(item.answer, lesson.subject, item);
}

function captureReturnTo() {
  if (route.name === "search") return { name: "search", q: route.q || "" };
  if (route.name === "daily") return { name: "daily" };
  if (route.name === "magic-hub") return { name: "magic-hub", ageGroup: route.ageGroup || "3-4" };
  if (route.name === "magic-coloring-hub") return { name: "magic-coloring-hub" };
  if (route.name === "subject") return { name: "subject", key: route.key, diff: route.diff || "all" };
  if (route.name === "home") return { name: "home" };
  return route.returnTo || null;
}

function openLesson(id) {
  const lesson = byId.get(id);
  if (!lesson) return;
  stopAudio();
  const returnTo = captureReturnTo();
  const fromDaily = route.name === "daily" || !!route.fromDaily;
  if (lesson.mechanic === "hub" || lesson.screen === "hub") {
    if (!canPlay(lesson) && !lesson.free) { route = { name: "lock", id, returnTo }; render(); return; }
    route = { name: "hub", id, flip: false, index: 0, revealed: false, audioPage: 0, audioQ: "", docOpts: null, drawColor: DRAW_PALETTE[0], strokes: [], returnTo, fromDaily };
    render();
    playUrl(lessonCue(id));
    return;
  }
  if (!canPlay(lesson)) { route = { name: "lock", id, returnTo }; render(); return; }
  route = { name: "play", id, qi: 0, correct: 0, paused: false, scoreA: 0, scoreB: 0, drawColor: DRAW_PALETTE[0], returnTo, fromDaily };
  setupPlay(lesson);
  render();
  playUrl(route.say || lessonCue(id));
}

function recordDailyProgress(id) {
  const p = profile();
  if (!p) return false;
  const today = localDateKey();
  if (!p.daily || typeof p.daily !== "object") p.daily = { date: "", ids: [], completedDate: "" };
  if (p.daily.date !== today) {
    if (p.daily.completedDate !== yesterdayKey() && p.daily.completedDate !== today) p.dailyStreak = 0;
    p.daily = { date: today, ids: [], completedDate: p.daily.completedDate === today ? today : "" };
  }
  if (!Array.isArray(p.daily.ids)) p.daily.ids = [];
  if (!p.daily.ids.includes(id)) p.daily.ids.push(id);
  if (p.daily.ids.length >= DAILY_GOAL && p.daily.completedDate !== today) {
    p.dailyStreak = (p.dailyStreak || 0) + 1;
    p.daily.completedDate = today;
  }
  save();
  return p.daily.completedDate === today;
}

function finish(starsN) {
  stopAudio();
  const id = route.id;
  const returnTo = route.returnTo || null;
  const fromDaily = !!route.fromDaily;
  const rec = prog(id);
  if (!rec || starsN > rec.stars) {
    state.progress[state.activeId] = state.progress[state.activeId] || {};
    state.progress[state.activeId][id] = { stars: starsN, at: Date.now() };
    save();
  }
  let dailyDone = isDailyDone(profile());
  if (fromDaily || dailyPicks().some((l) => l.id === id)) {
    dailyDone = recordDailyProgress(id);
  }
  route = { name: "result", id, stars: Math.max(starsN, rec?.stars || 0), just: starsN, returnTo, fromDaily, dailyDone };
  playSfx("win");
  render();
}

function stepCount(lesson) {
  if (route.roundTotal) return route.roundTotal;
  if (lesson.mechanic === "memory" || route.mode === "ttt") return 1;
  return Math.max(1, (lesson.practice || []).length || 1);
}

function advance(ok) {
  if (ok && !route.tried) route.correct += 1;
  const lesson = byId.get(route.id);
  const total = stepCount(lesson);
  route.qi += 1;
  if (route.qi >= total) {
    const starsN = route.correct >= total ? 3 : route.correct > 0 ? 2 : 1;
    finish(starsN);
    return;
  }
  setupPlay(lesson);
  render();
  if (route.say) playUrl(route.say);
}

function viewPlay() {
  const lesson = byId.get(route.id);
  const total = stepCount(lesson);
  const mcPack = route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING ? window.KIDPLUS_MAGIC_COLORING.getPack(lesson.id) : null;
  const k34Game = route.mode === "kids34-game" && window.KIDPLUS_KIDS34_GAMES ? window.KIDPLUS_KIDS34_GAMES.getGame(lesson.id) : null;
  const body = route.paused ? `<div class="stage-card"><h2>${esc(t("Tạm dừng", "Paused"))}</h2><p>${esc(lesson.objective_vi)}</p><button class="k-btn k-btn-primary" data-act="resume">${esc(t("Chơi tiếp", "Resume"))}</button></div><div></div>` : playBody(lesson);
  const wide = route.mode === "magic-color" || route.mode === "kids34-game" || route.mode === "car" || route.mode === "paint" || route.mode === "count" || route.mode === "stage" || route.mode === "names" || route.mode === "float" || route.topicFrame || (route.mode === "pictures" && (sceneOf(lesson) || route.balloonTint)) ? " is-sample" : "";
  const progress = route.mode === "float"
    ? Math.min(100, Math.round(((route.floatItems || 0) / Math.max(1, (route.queue && route.queue.length) || 1)) * 100))
    : mcPack
      ? Math.min(100, Math.round((((route.magicIndex || 0) + 1) / Math.max(1, mcPack.items.length)) * 100))
      : k34Game
        ? 0
        : (total ? Math.min(100, Math.round((Math.min(route.qi, total) / total) * 100)) : 0);
  const stageBg = (mcPack && mcPack.bg) || (k34Game && k34Game.bg) || listBgOf(lesson.subject);
  return `<section class="screen ks-play" style="--subj-bg:${stageBg}">
    <div class="ks-hud">
      <button class="ks-close" data-act="leave" title="${esc(t("Thoát", "Exit"))}"><img src="${uiAsset("btn_close.svg")}" alt=""></button>
      <button class="ks-hear" data-act="hear" title="${esc(t("Nghe lại", "Listen"))}"><img src="${uiAsset("btn_sound_bg_blue.svg")}" alt=""><span class="ks-hear-lbl">${esc(t("Nghe lại", "Listen"))}</span></button>
      <div class="ks-progress"><i style="width:${progress}%"></i></div>
      <div class="ks-play-chip">${esc(titleOf(lesson))}</div>
    </div>
    <div class="play-body${wide}">${body}</div>
  </section>`;
}

function playBody(lesson) {
  if (route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) {
    const pack = window.KIDPLUS_MAGIC_COLORING.getPack(lesson.id);
    if (pack) return window.KIDPLUS_MAGIC_COLORING.renderStage(pack, route.magicIndex || 0, magicHelpers());
  }
  if (route.mode === "kids34-game" && window.KIDPLUS_KIDS34_GAMES) {
    const game = window.KIDPLUS_KIDS34_GAMES.getGame(lesson.id);
    if (game) return window.KIDPLUS_KIDS34_GAMES.renderStage(game, magicHelpers());
  }
  const picture = thumbHtml(lesson.id, "stage-art");
  const prompt = `${picture}<p class="muted">${esc(lesson.objective_vi)}</p><h3 class="prompt">${esc(route.item?.prompt_vi || lesson.objective_vi)}</h3><p class="feedback">${esc(route.feedback || "")}</p>`;
  const hearLabel = esc(t("Nghe lại", "Listen"));
  if (route.mode === "float") {
    const bg = route.carBg ? ` style="background-image:url('${assetUrl(route.carBg)}')"` : "";
    const banner = route.floatSkin === "bubble"
      ? t("Chạm bóng nước để tìm các hình ẩn", "Pop bubbles to find hidden items")
      : t("Chạm bóng bay để tìm các hình ẩn", "Pop balloons to find hidden items");
    return `<div class="sample-stage float-stage" id="float-stage"${bg}><p class="sample-prompt float-banner">${esc(banner)} <span class="float-count">${route.floatItems || 0}/${route.queue.length}</span></p></div>`;
  }
  if (route.mode === "memory") {
    const cards = route.mem.map((c, i) => `<button class="${c.gone ? "gone" : ""} ${c.open ? "open" : ""}" data-act="mem" data-i="${i}">${c.open || c.gone ? (c.src ? `<img class="piece" alt="" src="${assetUrl(c.src)}">` : esc(c.text)) : "?"}</button>`).join("");
    return `<div class="stage-card">${picture}<p>${esc(lesson.objective_vi)}</p><div class="mem">${cards}</div><p class="feedback">${esc(route.feedback || "")}</p></div><div class="side"><h3>${esc(t("Lật hai thẻ giống nhau", "Flip two matching cards"))}</h3><p>${esc(t("Ghép hết các cặp để nhận sao.", "Match all pairs to earn stars."))}</p></div>`;
  }
  if (route.mode === "ttt") {
    const cells = route.board.map((v, i) => `<button class="cell" data-act="cell" data-i="${i}">${esc(v)}</button>`).join("");
    return `<div class="stage-card">${picture}<p>${esc(lesson.objective_vi)}</p><div class="board">${cells}</div><p class="feedback">${esc(t("Lượt ", "Turn "))}${route.turn}</p></div><div class="side"><h3>${esc(t("Hai bạn, một máy", "Two players, one device"))}</h3><p>${esc(t("X đi trước. Ba dấu thẳng hàng thì thắng.", "X goes first. Three in a row wins."))}</p></div>`;
  }
  if (route.mode === "race") {
    const col = (side, name) => `<div class="side"><h3>${esc(name)}</h3><div class="choices">${route.choices.map((c, i) => `<button class="choice ${route.side[side] === i ? "right" : ""}" data-act="race" data-side="${side}" data-i="${i}">${esc(c)}${dots(c)}</button>`).join("")}</div></div>`;
    return `<div class="stage-card">${prompt}${pieceRow(lesson)}<p class="scoreline">${route.scoreA} – ${route.scoreB}</p></div><div class="side"><div class="two">${col("a", t("Bạn A", "Player A"))}${col("b", t("Bạn B", "Player B"))}</div></div>`;
  }
  if (route.mode === "paint" || route.mode === "car") {
    const many = (route.templates || []).length > 1;
    const cars = route.cards.map((card, i) => `<button class="car-btn" data-act="pick-pic" data-i="${i}"><img class="sample-car" data-file="${esc(card.file || "")}" data-hex="${esc(card.hex)}" alt=""></button>`).join("");
    const bg = route.carBg ? ` style="background-image:url('${assetUrl(route.carBg)}')"` : "";
    return `<div class="sample-stage${many ? " sample-board" : ""}"${bg}><p class="sample-prompt">${esc(route.item.prompt_vi)}</p><div class="${many ? "paint-grid" : "car-row"}">${cars}</div><p class="feedback">${esc(route.feedback || "")}</p><button class="primary" data-act="hear">${hearLabel}</button></div>`;
  }
  if (route.mode === "count") {
    const head = route.parts[0];
    const body = route.parts[1] || route.parts[0];
    const units = [head];
    for (let i = 1; i < route.need; i += 1) units.push(route.parts.length > 1 ? body : head);
    const row = units.map((src) => `<img alt="" src="${assetUrl(src)}">`).join("");
    const choices = route.cards.map((card, i) => `<button class="choice" data-act="pick-pic" data-i="${i}">${esc(card.label)}</button>`).join("");
    return `<div class="sample-stage sample-board count-stage"><p class="sample-prompt">${esc(route.item.prompt_vi)}</p><div class="train-row">${row}</div><div class="choices count-choices">${choices}</div><p class="feedback">${esc(route.feedback || "")}</p><button class="primary" data-act="hear">${hearLabel}</button></div>`;
  }
  if (route.mode === "stage") {
    const bg = route.carBg ? ` style="background-image:url('${assetUrl(route.carBg)}')"` : "";
    const art = (route.pieces || []).map((piece) => `<div class="pic"><img class="piece" alt="" src="${assetUrl(piece.src)}"></div>`).join("");
    return `<div class="sample-stage sample-board"${bg}><p class="sample-prompt">${esc(route.item.prompt_vi)}</p><div class="pic-grid sample-pics">${art}</div><p class="feedback">${esc(route.feedback || "")}</p><button class="good" data-act="stage-next">${esc(t("Đã xem", "Continue"))}</button></div>`;
  }
  if (route.mode === "pictures") {
    const balloonFile = (media.files && media.files.balloon) || "images/animations/balloon.svg";
    const balloonSkin = assetUrl(balloonFile);
    const bubbleFile = "/content/chung/tu-lieu/images/animations/animation_bubble.svg";
    const bubbleSkin = assetUrl(bubbleFile);
    const cells = route.cards.map((card, i) => route.balloon
      ? `<button class="pic is-balloon" data-act="pick-pic" data-i="${i}"><img class="balloon-bg balloon-skin" data-file="${esc(balloonFile)}" data-hex="${esc(card.hex || "")}" alt="" src="${balloonSkin}"><b class="letter-face">${esc(card.label)}</b></button>`
      : route.bubble
        ? `<button class="pic is-balloon is-bubble" data-act="pick-pic" data-i="${i}"><img class="balloon-bg bubble-skin" data-file="${esc(bubbleFile)}" data-hex="${esc(card.hex || "")}" alt="" src="${bubbleSkin}"><img class="balloon-item" alt="" src="${assetUrl(card.src)}"></button>`
        : route.balloonPic
        ? `<button class="pic is-balloon" data-act="pick-pic" data-i="${i}"><img class="balloon-bg balloon-skin" data-file="${esc(balloonFile)}" data-hex="${esc(card.hex || "")}" alt="" src="${balloonSkin}"><img class="balloon-item" alt="" src="${assetUrl(card.src)}"></button>`
        : `<button class="pic" data-act="pick-pic" data-i="${i}"><img class="piece" alt="" src="${assetUrl(card.src)}">${!route.hideCaption && showLabel(card.label) ? `<span>${esc(showLabel(card.label))}</span>` : ""}</button>`).join("");
    const hero = route.hero ? `<img class="sample-hero${route.zoom ? " is-zoom" : ""}" alt="" src="${assetUrl(route.hero)}">` : "";
    if (sceneOf(lesson) || route.balloonTint || route.topicFrame) {
      const bg = route.carBg ? ` style="background-image:url('${assetUrl(route.carBg)}')"` : "";
      return `<div class="sample-stage sample-board"${bg}><p class="sample-prompt">${esc(route.item.prompt_vi)}</p>${hero}<div class="pic-grid sample-pics">${cells}</div><p class="feedback">${esc(route.feedback || "")}</p><button class="primary" data-act="hear">${hearLabel}</button></div>`;
    }
    return `<div class="stage-card"><p class="muted">${esc(lesson.objective_vi)}</p><h3 class="prompt">${esc(route.item.prompt_vi)}</h3><p class="feedback">${esc(route.feedback || "")}</p><div class="pic-grid">${cells}</div></div><div class="side"><button class="primary" data-act="hear">${hearLabel}</button></div>`;
  }
  if (route.mode === "names") {
    const hero = `<img class="sample-hero${route.zoom ? " is-zoom" : ""}" alt="" src="${assetUrl(route.hero)}">`;
    const choices = route.cards.map((card, i) => `<button class="choice" data-act="pick-pic" data-i="${i}">${esc(card.label)}</button>`).join("");
    return `<div class="sample-stage sample-board"><p class="sample-prompt">${esc(route.item.prompt_vi)}</p>${hero}<div class="choices count-choices">${choices}</div><p class="feedback">${esc(route.feedback || "")}</p><button class="primary" data-act="hear">${hearLabel}</button></div>`;
  }
  if (route.mode === "choice" || route.mode === "listen") {
    const listen = lesson.mechanic === "listen" ? `<button class="primary" data-act="hear">${esc(t("Nghe câu hỏi", "Listen to question"))}</button>` : "";
    return `<div class="stage-card">${listen}${prompt}${pieceRow(lesson)}</div><div class="side choices">${route.choices.map((c, i) => `<button class="choice" data-act="pick" data-i="${i}">${esc(c)}${dots(c)}</button>`).join("")}</div>`;
  }
  if (route.mode === "drag") {
    const dockText = route.placed ? t("Chạm để thả: ", "Tap to drop: ") + route.placed : t("Chọn đáp án rồi thả vào đây", "Pick an answer and drop it here");
    return `<div class="stage-card">${prompt}${pieceRow(lesson)}<button class="dock" type="button" data-act="drop">${esc(dockText)}</button></div>
      <div class="side"><h3>${esc(t("Chọn rồi thả vào ô", "Pick and drop into the box"))}</h3><div class="tray">${route.choices.map((c, i) => `<button class="mini ${route.held === i ? "primary" : ""}" data-act="hold" data-i="${i}">${esc(c)}</button>`).join("")}</div></div>`;
  }
  if (route.mode === "order") {
    const chip = (item, act, i) => {
      const label = showLabel(item.text);
      const caption = label || (item.src ? "" : item.text);
      return `<button class="mini ${item.src ? "has-art" : ""}" data-act="${act}" data-i="${i}">${item.src ? `<img class="mini-art" alt="" src="${assetUrl(item.src)}" onerror="this.remove()">` : ""}${caption ? esc(caption) : ""}</button>`;
    };
    const model = route.model ? `<div class="model-row">${route.model.map((card) => `<img alt="" src="${assetUrl(card.src)}">`).join("")}</div>` : "";
    return `<div class="stage-card">${prompt}${model}<div class="answer-row">${route.built.map((item, i) => chip(item, "unbuild", i)).join("")}</div>
      <button class="good" data-act="check-order">${esc(t("Chốt thứ tự", "Check order"))}</button></div>
      <div class="side tray">${route.pool.map((item, i) => chip(item, "build", i)).join("")}</div>`;
  }
  if (route.mode === "draw") {
    return `<div class="stage-card">${prompt}<canvas class="draw" width="900" height="420"></canvas><div class="row"><button class="ghost" data-act="draw-clear">${esc(t("Xóa", "Clear"))}</button><button class="good" data-act="draw-done">${esc(t("Vẽ xong", "Done"))}</button></div></div><div class="side"><h3>${esc(t("Tô theo mẫu", "Trace the model"))}</h3>${spriteStrip(lesson)}</div>`;
  }
  if (route.mode === "rhythm") {
    const lights = Array.from({ length: route.need }, (_, i) => `<i class="${i < route.taps.length ? "on" : ""}"></i>`).join("");
    return `<div class="stage-card">${prompt}<div class="beats">${lights}</div><button class="drum" data-act="beat">${esc(t("Gõ", "Tap"))}</button></div><div class="side"><h3>${esc(t(`Gõ ${route.need} nhịp đều`, `Tap ${route.need} steady beats`))}</h3>${spriteStrip(lesson)}</div>`;
  }
  if (route.mode === "speak") {
    return `<div class="stage-card">${prompt}${pieceRow(lesson)}<div class="row"><button class="primary" data-act="say">${esc(t("Nghe mẫu", "Listen to sample"))}</button><button class="good" data-act="mic">${esc(t("Bé đọc", "Read aloud"))}</button></div><p>${esc(t("Máy nghe được: ", "Heard: "))}${esc(route.heard || "…")}</p></div>
      <div class="side"><h3>${esc(t("Chọn câu đúng vừa đọc", "Pick the matching phrase"))}</h3><div class="choices">${route.choices.map((c) => `<button class="choice" data-act="speak-pick" data-val="${esc(c)}">${esc(c)}</button>`).join("")}</div></div>`;
  }
  return `<div class="stage-card">${prompt}</div><div></div>`;
}

function lessonCue(id) {
  const pack = media.packs && media.packs[id];
  return (pack && pack.voice) || ((mediaOf(id).voice || [])[0]) || "";
}

function pieceRow(lesson) {
  const scene = sceneOf(lesson);
  if (!scene || scene.source === "thumb" || !scene.pieces || !scene.pieces.length) return "";
  return `<div class="pic-grid sample-pics">${scene.pieces.slice(0, 6).map((piece) => `<div class="pic"><img class="piece" alt="" src="${assetUrl(piece.src)}"></div>`).join("")}</div>`;
}

function spriteStrip(lesson) {
  if (route.mode === "pictures" || route.mode === "car" || route.mode === "stage") return "";
  const scene = sceneOf(lesson);
  const images = scene && scene.pieces && scene.pieces.length ? scene.pieces.slice(0, 6).map((piece) => piece.src) : [];
  if (!images.length) return "";
  return `<div class="tray">${images.map((src) => `<img class="art" alt="" src="${assetUrl(src)}" onerror="this.remove()">`).join("")}</div>`;
}

function dots(value) {
  if (!/^\d+$/.test(String(value)) || Number(value) > 12) return "";
  return `<span class="dots">${Array.from({ length: Number(value) }, () => "<i></i>").join("")}</span>`;
}

function viewResult() {
  const lesson = byId.get(route.id);
  const next = nextLesson(lesson);
  const homeKey = subjectKeyFor(lesson);
  const ribbon = assetUrl(state.lang === "en" ? "images/completed_ribbon_en.svg" : "images/completed_ribbon.svg");
  return `<div class="k-center ks-result" style="background:${listBgOf(homeKey)}">
    <div class="ks-result-inner">
      <img class="ks-result-ribbon" src="${ribbon}" alt="">
      <div class="ks-result-card">
        <p class="ks-result-lesson">${esc(titleOf(lesson))}</p>
        <div class="ks-result-score"><img src="${assetUrl("images/completed_score.svg")}" alt=""><span>${route.just}/3</span></div>
        <p class="ks-result-stars">${stars(route.just)}</p>
      </div>
      <img class="ks-result-bonus" src="${assetUrl("images/icon_bonus.svg")}" alt="">
      <div class="k-actions ks-result-actions">
        <button class="k-btn k-btn-primary" data-act="lesson" data-id="${esc(lesson.id)}">${esc(t("Chơi lại", "Play again"))}</button>
        ${next ? `<button class="k-btn k-btn-primary" data-act="lesson" data-id="${esc(next.id)}">${esc(t("Bài sau", "Next lesson"))}</button>` : ""}
        <button class="k-btn" data-act="subject" data-key="${esc(homeKey)}">${esc(t("Danh sách", "Lesson list"))}</button>
      </div>
    </div>
  </div>`;
}
function nextLesson(lesson) {
  const list = lessonsOf(subjectKeyFor(lesson));
  const i = list.findIndex((l) => l.id === lesson.id);
  return list.slice(i + 1).find((l) => canPlay(l) && diffOk(l.difficulty)) || null;
}

function viewDrawHub(lesson) {
  const activeColor = route.drawColor || DRAW_PALETTE[0];
  const swatches = DRAW_PALETTE.map((hex) => `<button class="k-chip${activeColor === hex ? " is-on" : ""}" style="background:${hex};border:3px solid ${activeColor === hex ? "#21314D" : "#fff"}" data-act="draw-color" data-color="${hex}" title="${hex}" aria-label="${hex}"></button>`).join("");
  const samples = spriteStrip(lesson);
  const magicPromo = window.KIDPLUS_MAGIC_COLORING
    ? `<div class="mc-promo-strip"><div><b>✨ ${esc(t("Mới: Bộ Trò Chơi Tô Màu Di Chuyển (Bé 3–4 tuổi)", "New: Move-to-Color Magic Suite (Ages 3–4)"))}</b><span>${esc(t("Không cần chọn màu! Bé chỉ cần di tay hoặc chuột là màu kỳ diệu tự hiện ra.", "No color picking needed — just move to reveal vibrant colors!"))}</span></div><button class="k-btn k-btn-primary" data-act="magic-hub">${esc(t("Chơi ngay ✨", "Play now ✨"))}</button></div>`
    : "";
  return `<div class="panel">
    ${magicPromo}
    <h1>${esc(titleOf(lesson))}</h1>
    <p class="muted">${esc(lesson.objective_vi)}</p>
    <div class="row" style="margin:10px 0">${swatches}</div>
    <canvas class="draw" width="900" height="420"></canvas>
    <div class="row" style="margin-top:10px">
      <button class="ghost" data-act="draw-clear">${esc(t("Xóa bảng vẽ", "Clear canvas"))}</button>
      <button class="primary" data-act="voice">${esc(t("Nghe hướng dẫn", "Listen"))}</button>
      <button class="good" data-act="hub-done">${esc(t("Bé đã vẽ xong", "Finished!"))}</button>
    </div>
    ${samples ? `<div class="draw-samples" style="margin-top:12px">${samples}</div>` : ""}
  </div>`;
}

function viewGenericHub(lesson) {
  const thumb = thumbHtml(lesson.id, "stage-art");
  const pieces = spriteStrip(lesson);
  const steps = (lesson.practice || []).slice(0, 4).map((p, i) => `<div class="piece"><b>${esc(t("Hoạt động ", "Activity "))}${i + 1}:</b> ${esc(p.prompt_vi || "")}</div>`).join("");
  return `<div class="panel">
    <div class="row" style="align-items:flex-start;gap:16px">
      ${thumb}
      <div style="flex:1;min-width:220px">
        <h1>${esc(titleOf(lesson))}</h1>
        <p class="prompt">${esc(lesson.objective_vi)}</p>
        <div class="row" style="margin-top:10px">
          <button class="primary" data-act="voice">${esc(t("Nghe hướng dẫn", "Listen"))}</button>
          <button class="good" data-act="hub-done">${esc(t("Bé đã làm xong", "I finished!"))}</button>
        </div>
      </div>
    </div>
    ${pieces ? `<div style="margin-top:12px">${pieces}</div>` : ""}
    ${steps ? `<div class="list" style="margin-top:12px">${steps}</div>` : ""}
  </div>`;
}

function viewHub() {
  const lesson = byId.get(route.id);
  const homeKey = subjectKeyFor(lesson);
  let body = "";
  if (lesson.id === "flashcards_list_main") body = viewFlash();
  else if (LANG_HUBS[lesson.id]) body = viewLanguage(LANG_HUBS[lesson.id][0], t(LANG_HUBS[lesson.id][1], LANG_HUBS[lesson.id][2]));
  else if (lesson.id === "ngonngu_tientieuhoc_danhvan") body = viewDanhVan();
  else if (lesson.id === "phonics_list_main") body = viewPhonics();
  else if (lesson.id === "tapdoc_list_main") body = viewTapDoc();
  else if (VIET_HUBS.has(lesson.id)) body = viewTapViet(lesson.id);
  else if (lesson.id === "amnhac_list_giaidieu") body = viewMusic();
  else if (DRAW_HUBS.has(lesson.id)) body = viewDrawHub(lesson);
  else body = viewGenericHub(lesson);
  return kPage({
    title: titleOf(lesson),
    sub: subjectName(subjectOf(homeKey)),
    bg: listBgOf(homeKey),
    body,
    back: { act: "leave", title: t("Quay lại", "Back") },
    right: `<button class="k-btn k-btn-primary" data-act="hub-done">${esc(t("Ghi sao", "Save stars"))}</button>`,
    cls: "k-hub-page"
  });
}

function viewFlash() {
  return `<div id="fc-pro-root"></div>`;
}

function audioBankListByKey(bankKey) {
  if (bankKey === "phonics") return (media.banks && media.banks.phonics) || [];
  if (bankKey === "music") return (media.banks && media.banks.music) || [];
  return (media.banks && media.banks.danhvan) || [];
}

function audioBankBodyHtml(list) {
  const files = list || [];
  const q = norm(route.audioQ || "");
  const qPlain = unsigned(route.audioQ || "");
  const filtered = q ? files.filter((item) => {
    const stem = pathStem(item);
    return norm(stem).includes(q) || unsigned(stem).includes(qPlain);
  }) : files;
  const size = 18;
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const page = Math.min(route.audioPage || 0, pages - 1);
  const slice = filtered.slice(page * size, page * size + size);
  const buttons = slice.map((item) => `<button class="mini" data-act="play-rel" data-rel="${esc(item)}">${esc(pathStem(item))}</button>`).join("");
  return `<p class="muted">${filtered.length} ${esc(t("file âm thanh offline", "offline audio files"))}</p>
    <div class="tray audio-bank-grid" style="margin-top:10px">${buttons}</div>
    <div class="row" style="margin-top:10px"><button class="ghost" data-act="audio-page" data-delta="-1">${esc(t("Trước", "Prev"))}</button><span>${page + 1}/${pages}</span><button class="ghost" data-act="audio-page" data-delta="1">${esc(t("Sau", "Next"))}</button></div>`;
}

function audioBank(title, list, bankKey) {
  return `<section class="panel" style="margin-top:14px"><h2>${esc(title)}</h2>
    <input class="search" id="audio-q" data-bank-key="${esc(bankKey || "danhvan")}" value="${esc(route.audioQ || "")}" placeholder="${esc(t("Lọc tên file", "Filter filenames"))}">
    <div class="audio-bank-body" data-bank-key="${esc(bankKey || "danhvan")}">${audioBankBodyHtml(list)}</div></section>`;
}

function viewLanguage(key, label) {
  const works = extras.language[key] || [];
  const work = works[route.index] || works[0];
  if (!work) return `<p class="warn">${esc(t("Chưa có bài trong mục này.", "No items in this section yet."))}</p>`;
  const picks = works.map((w, i) => `<button class="kw-chip ${i === (route.index || 0) ? "is-active" : ""}" data-act="work" data-i="${i}">${esc(w.title)}</button>`).join("");
  if (key === "caudo") {
    const r = work.riddles[route.card || 0];
    return `<div class="kw-shell"><div class="kw-topbar"><div class="kw-bar-group">${picks}</div><span class="kw-progress-pill">❓ Câu ${(route.card || 0) + 1}/${work.riddles.length}</span></div>
      <div class="kw-stage-card" style="text-align:center">
        <div class="kw-math-prompt">🧩 ${esc(label)} · <b>${esc(work.title)}</b></div>
        <p style="font-size:21px;font-weight:800;line-height:1.55;color:#1e293b;margin:8px 0">${esc(r.ask)}</p>
        ${route.revealed ? `<div class="kw-story-moral" style="font-size:22px">🎉 Đáp án: ${esc(r.answer)}</div>` : `<div><button class="kw-btn-lg is-blue" data-act="reveal">💡 Xem đáp án</button></div>`}
        <div style="margin-top:8px"><button class="kw-btn-lg is-green" data-act="riddle-next">➡️ Câu đố tiếp theo</button></div>
      </div></div>`;
  }
  return `<div class="kw-shell"><div class="kw-topbar"><div class="kw-bar-group">${picks}</div><button class="kw-chip is-accent" data-act="read-work">🔊 ${esc(t("Đọc to", "Read aloud"))}</button></div>
    <article class="kw-stage-card" style="text-align:center">
      <h2 style="margin:0;color:#1d4ed8;font-size:24px">📖 ${esc(work.title)}</h2>
      <div class="kw-story-text" style="font-size:19px;line-height:1.7">${(work.lines || []).map((line) => `<div>${esc(line)}</div>`).join("")}</div>
    </article></div>`;
}

function viewDanhVan() {
  const blocks = [
    ["nguyen_am", t("Nguyên âm", "Vowels")],
    ["phu_am_dau", t("Phụ âm đầu", "Initial consonants")],
    ["am_cuoi", t("Âm cuối", "Final sounds")]
  ];
  return blocks.map(([key, label]) => `<h2>${esc(label)}</h2><div class="cards">${extras.danhvan[key].map((item) => `<button class="card" data-act="spell-item" data-bank="danhvan" data-say="${esc(item.name)}"><h3>${esc(item.name)}</h3><p>${esc(item.objective_vi)}</p></button>`).join("")}</div>`).join("") + audioBank(t("Giọng đánh vần", "Vietnamese spelling audio"), media.banks && media.banks.danhvan, "danhvan");
}

function viewPhonics() {
  const blocks = [
    ["alphabet", t("Bảng chữ", "Alphabet"), (x) => x.letter, (x) => x.sound_hint + " — " + x.objective_vi],
    ["short_vowels", t("Nguyên âm ngắn", "Short vowels"), (x) => x.pattern || x.letter || x.vowel, (x) => x.objective_vi],
    ["long_vowels", t("Nguyên âm dài", "Long vowels"), (x) => x.pattern || x.letter, (x) => x.objective_vi],
    ["blends", t("Âm ghép", "Blends"), (x) => x.blend || x.pattern, (x) => x.objective_vi]
  ];
  return blocks.map(([key, label, name, desc]) => `<h2>${esc(label)}</h2><div class="cards">${(extras.phonics[key] || []).map((item) => `<button class="card" data-act="spell-item" data-bank="phonics" data-say="${esc(name(item))}"><h3>${esc(name(item))}</h3><p>${esc(desc(item))}</p></button>`).join("")}</div>`).join("") + audioBank(t("Giọng phonics", "Phonics audio"), media.banks && media.banks.phonics, "phonics");
}

function viewTapDoc() {
  const piece = extras.tapdoc[route.index] || extras.tapdoc[0];
  if (!route.docOpts) route.docOpts = choicesFor(piece.question.answer, "ngonngu");
  const opts = route.docOpts;
  return `<div class="row">${extras.tapdoc.map((p, i) => `<button class="chip ${i === route.index ? "on" : ""}" data-act="doc" data-i="${i}">${esc(p.title)}</button>`).join("")}</div>
    <article class="panel"><div class="poem">${piece.sentences.map((s) => `<div>${esc(s)}</div>`).join("")}</div><h3>${esc(piece.question.ask)}</h3>
    <div class="choices">${opts.map((c) => `<button class="choice ${route.revealed && norm(c) === norm(piece.question.answer) ? "right" : ""}" data-act="doc-answer" data-val="${esc(c)}">${esc(c)}</button>`).join("")}</div>
    <p class="feedback">${esc(route.feedback || "")}</p></article>`;
}

function viewTapViet(id) {
  const group = extras.tapviet.find((g) => g.id === id) || extras.tapviet[0];
  const glyph = group.glyphs[route.index] || group.glyphs[0];
  const writing = (media.banks && media.banks.writing) || [];
  const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const findGlyphSvgs = (ch) => {
    const re = new RegExp("^" + escRe(ch) + "([0-9]+|_[0-9]+)?$", "i");
    return writing.filter((file) => re.test(pathStem(file)));
  };
  const ch = String(glyph.char || "");
  let models = [];
  if (/^\d{2,}$/.test(ch)) {
    models = ch.split("").map((digit) => findGlyphSvgs(digit)[0]).filter(Boolean);
  } else {
    models = findGlyphSvgs(ch).slice(0, 1);
  }
  const isUpper = id === "tapvietchuhoa_list_main" || id === "tapvietchuhoa2_list_main";
  const upperPreview = isUpper
    ? `<div class="glyph-preview" style="min-width:96px;height:110px;display:grid;place-items:center;font-size:64px;font-weight:800;background:#fff;border-radius:16px;color:#0284c7;box-shadow:0 4px 12px rgba(20,50,90,0.12);padding:0 16px">${esc(ch)}</div>`
    : "";
  const guides = upperPreview + models.map((file) => `<img class="art" alt="" src="${assetUrl(file)}" onerror="this.remove()">`).join("");
  return `<div class="top"><div><h2>${esc(group.name)} · ${esc(ch)}</h2><p>${glyph.strokes.map(esc).join(" → ")}</p></div></div>
    <div class="tray">${guides}</div>
    <canvas class="draw" width="900" height="420"></canvas>
    <div class="row"><button class="ghost" data-act="draw-clear">${esc(t("Xóa", "Clear"))}</button><button class="ghost" data-act="glyph-prev">${esc(t("Chữ trước", "Prev"))}</button><button class="ghost" data-act="glyph-next">${esc(t("Chữ sau", "Next"))}</button><button class="primary" data-act="spell-item" data-bank="danhvan" data-say="${esc(ch)}">${esc(t("Nghe chữ", "Hear letter"))}</button></div>`;
}

function viewMusic() {
  const notes = extras.theory.notes.map((n) => `<button class="mini" data-act="note" data-note="${esc(n.name)}">${esc(n.name)}</button>`).join("");
  const songs = extras.theory.songs.map((song) => `<article class="piece"><b>${esc(song.title)}</b> · ${esc(t("nhịp", "beat"))} ${esc(song.beat)}${song.lines.map((line) => `<div>${esc(line)}</div>`).join("")}<button class="ghost" data-act="read-lines" data-text="${esc(song.lines.join(". "))}">${esc(t("Hát đọc", "Sing & read"))}</button></article>`).join("");
  const rhythm = extras.theory.rhythm.map((r) => `<div class="piece"><b>${esc(r.name)}</b><div>${esc(r.objective_vi)}</div></div>`).join("");
  return `<div class="tray">${notes}</div><div class="two" style="margin-top:12px"><div class="list">${rhythm}</div><div class="list">${songs}</div></div>` + audioBank(t("Bài hát và tiếng nhạc cụ", "Songs and instruments"), media.banks && media.banks.music, "music");
}

function pathStem(file) { return fixMojibake(String(file).split("/").pop().replace(/\.[^.]+$/, "")); }

function bind() {
  root.onclick = (ev) => {
    const node = ev.target.closest("[data-act]");
    if (!node || node.dataset.act === "noop") return;
    // Không để sự kiện click trong các trò chơi tự quản lý (#k34-mount-root, #fc-pro-root) lọt ra router chính gây đụng data-act!
    if (node.closest("#k34-mount-root, #fc-pro-root")) return;
    onAct(node.dataset.act, node.dataset, ev);
  };
  const q = root.querySelector("#q");
  if (q) q.oninput = () => {
    route.q = q.value;
    const box = root.querySelector(".k-search-results");
    if (box) box.innerHTML = searchResultsHtml();
  };
  const audioQ = root.querySelector("#audio-q");
  if (audioQ) audioQ.oninput = () => {
    route.audioQ = audioQ.value;
    route.audioPage = 0;
    const box = root.querySelector(".audio-bank-body");
    if (box) box.innerHTML = audioBankBodyHtml(audioBankListByKey(audioQ.dataset.bankKey));
  };
  const deck = root.querySelector("#deck");
  if (deck) deck.onchange = () => { route.index = Number(deck.value); route.card = 0; route.flip = false; render(); };
  const profileForm = root.querySelector("#profile-form");
  if (profileForm) profileForm.onsubmit = (ev) => { ev.preventDefault(); onAct("add-profile"); };
  const pinForm = root.querySelector("#pin-form");
  if (pinForm) pinForm.onsubmit = (ev) => { ev.preventDefault(); onAct("set-pin"); };
  const canvas = root.querySelector("canvas.draw");
  if (canvas) hookCanvas(canvas);
  if (window.KIDPLUS_MAGIC_COLORING) {
    if (route.name === "play" && route.mode === "magic-color") {
      const pack = window.KIDPLUS_MAGIC_COLORING.getPack(route.id);
      if (pack) window.KIDPLUS_MAGIC_COLORING.mountStage(pack, route.magicIndex || 0, magicHelpers());
    } else {
      window.KIDPLUS_MAGIC_COLORING.cleanup();
    }
  }
  if (window.KIDPLUS_KIDS34_GAMES) {
    if (route.name === "play" && route.mode === "kids34-game") {
      const game = window.KIDPLUS_KIDS34_GAMES.getGame(route.id);
      if (game) window.KIDPLUS_KIDS34_GAMES.mountStage(game, magicHelpers());
    } else {
      window.KIDPLUS_KIDS34_GAMES.cleanup();
    }
  }
  if (window.KIDPLUS_FLASHCARDS_PRO) {
    const fcRoot = root.querySelector("#fc-pro-root");
    if (fcRoot) window.KIDPLUS_FLASHCARDS_PRO.mount(fcRoot, extras.gds || [], magicHelpers());
    else window.KIDPLUS_FLASHCARDS_PRO.cleanup();
  }
  armFloat();
}

function armFloat() {
  if (route.mode !== "float") return;
  const stage = root.querySelector("#float-stage");
  if (!stage) return;
  route.floatGen = (route.floatGen || 0) + 1;
  const gen = route.floatGen;
  route.floatUsed = 0;
  route.floatLast = "";
  route.floatItems = 0;
  const colors = ["#0593FF", "#EE2957", "#4BDB0D", "#F050D8", "#FFB901"];
  const pop = route.floatSkin === "bubble"
    ? (n) => "/content/chung/tu-lieu/sounds/effect/bubble" + n + ".mp3"
    : (n) => "/content/chung/tu-lieu/sounds/effect/balloonpop" + n + ".mp3";
  function color() {
    let hex = colors[Math.floor(Math.random() * colors.length)];
    while (hex === route.floatLast) hex = colors[Math.floor(Math.random() * colors.length)];
    route.floatLast = hex;
    return hex;
  }
  async function spawn() {
    if (route.floatGen !== gen || route.mode !== "float") return;
    if (route.floatUsed >= route.floatRound) {
      route.floatUsed = 0;
      route.floatRound = Math.floor(Math.random() * route.floatSpan) + 3;
      route.floatRight = Math.floor(Math.random() * route.floatRound);
    }
    const hit = route.floatUsed === route.floatRight;
    const hex = color();
    const scale = 1 + Math.random() / 2;
    const button = document.createElement("button");
    button.className = route.floatSkin === "bubble" ? "floater bubble" : "floater";
    button.type = "button";
    button.dataset.hit = hit ? "1" : "0";
    {
      const stageW = stage.clientWidth || 360;
      const baseW = (stage.clientHeight || 500) * 0.25 * (route.floatSkin === "bubble" ? 1 : 0.8);
      const visW = Math.min(baseW * scale, stageW - 8);
      const offset = (baseW * scale - baseW) / 2;
      button.style.left = Math.round(4 + Math.random() * Math.max(0, stageW - visW - 8) + offset) + "px";
    }
    button.style.setProperty("--rise", route.floatRise);
    button.style.animationDuration = ((10000 / scale) + Math.floor(Math.random() * 5000)) + "ms";
    button.style.transform = "scale(" + scale + ")";
    const skinFile = route.floatSkin === "bubble"
      ? "/content/chung/tu-lieu/images/animations/animation_bubble.svg"
      : ((media.files && media.files.balloon) || "images/animations/balloon.svg");
    const skin = document.createElement("img");
    skin.alt = "";
    skin.src = assetUrl(skinFile);
    try {
      if (!route.paintCache) route.paintCache = {};
      if (!route.paintCache[skinFile]) route.paintCache[skinFile] = await loadAssetText(skinFile);
      const painted = route.floatSkin === "bubble"
        ? route.paintCache[skinFile].replace(/fill="#71CCDA"/gi, 'fill="' + hex + '"')
        : recolorBalloonSvg(route.paintCache[skinFile], hex);
      skin.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(painted);
    } catch (err) {}
    if (route.floatGen !== gen || route.mode !== "float") return;
    button.appendChild(skin);
    stage.appendChild(button);
    button.addEventListener("animationend", () => { if (button.isConnected) button.remove(); });
    button.onclick = () => {
      if (route.floatGen !== gen || route.mode !== "float") return;
      button.onclick = null;
      playUrl(pop(1 + Math.floor(Math.random() * (route.floatSkin === "bubble" ? 4 : 3))), true);
      const box = button.getBoundingClientRect();
      const frame = stage.getBoundingClientRect();
      button.remove();
      if (button.dataset.hit !== "1") return;
      const item = route.queue[route.floatItems];
      if (!item) return;
      route.floatItems += 1;
      const reveal = document.createElement("img");
      reveal.className = "float-reveal";
      reveal.alt = "";
      reveal.src = assetUrl(item.src);
      reveal.style.left = (box.left - frame.left) + "px";
      reveal.style.top = (box.top - frame.top) + "px";
      reveal.style.width = box.width + "px";
      stage.appendChild(reveal);
      setTimeout(() => reveal.remove(), 2500);
      playUrl(item.sound);
      const count = stage.querySelector(".float-count");
      if (count) count.textContent = route.floatItems + "/" + route.queue.length;
      const bar = root.querySelector(".ks-progress i");
      if (bar) bar.style.width = Math.min(100, Math.round((route.floatItems / Math.max(1, route.queue.length)) * 100)) + "%";
      if (route.floatItems >= route.queue.length) {
        route.floatGen += 1;
        advance(true);
      }
    };
    route.floatUsed += 1;
    setTimeout(spawn, 300 + Math.floor(Math.random() * 100));
  }
  route.floatRound = Math.floor(Math.random() * route.floatSpan) + 3;
  route.floatRight = Math.floor(Math.random() * route.floatRound);
  spawn();
}

function hookCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  const paint = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    (route.strokes || []).forEach((stroke) => {
      const pts = Array.isArray(stroke) ? stroke : (stroke && stroke.points) || [];
      if (!pts.length) return;
      const color = Array.isArray(stroke) ? "#0284c7" : (stroke.color || "#0284c7");
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, 4, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
      ctx.stroke();
    });
  };
  paint();
  const point = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return { x: (ev.clientX - rect.left) * canvas.width / rect.width, y: (ev.clientY - rect.top) * canvas.height / rect.height };
  };
  canvas.onpointerdown = (ev) => {
    try { canvas.setPointerCapture(ev.pointerId); } catch (err) {}
    route.drawing = true;
    route.strokes = route.strokes || [];
    route.strokes.push({ color: route.drawColor || "#0284c7", points: [point(ev)] });
    paint();
  };
  canvas.onpointermove = (ev) => {
    if (!route.drawing || !route.strokes || !route.strokes.length) return;
    const cur = route.strokes[route.strokes.length - 1];
    const pts = Array.isArray(cur) ? cur : cur.points;
    pts.push(point(ev));
    paint();
  };
  canvas.onpointerup = () => { route.drawing = false; };
  canvas.onpointercancel = canvas.onlostpointercapture = () => { route.drawing = false; };
}

function pickBestVoice(langCode) {
  if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;
  const prefix = String(langCode || "vi-VN").toLowerCase().slice(0, 2);
  const matched = voices.filter((v) => v && v.lang && v.lang.toLowerCase().startsWith(prefix));
  if (!matched.length) return null;
  // Ưu tiên giọng đọc ấm áp, tự nhiên (HoaiMy / Google / Linh / An)
  return matched.find((v) => /hoaimy|google|linh|natural|online/i.test(v.name || "")) || matched[0];
}
function cleanSpeechText(text) {
  return String(text || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
    .replace(/[✓✔●•·]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
let flashcardViMap = null;
function findFlashcardViAudio(cleanText) {
  if (!flashcardViMap) {
    flashcardViMap = new Map();
    const gds = (window.KIDPLUS_DATA && window.KIDPLUS_DATA.gds) || [];
    const addKey = (k, url) => { if (k && !flashcardViMap.has(k)) flashcardViMap.set(k, url); };
    gds.forEach((deck) => {
      if (!deck || !deck.folder || !Array.isArray(deck.items)) return;
      deck.items.forEach((it) => {
        if (!it || !it.path) return;
        const stem = String(it.path).replace(/\.(svg|png|jpg|jpeg|webp)$/i, "");
        const url = `/content/flashcards/tu-lieu/sounds/vi/topics/${deck.folder}/${stem}.mp3`;
        addKey(norm(stem), url);
        addKey(norm(stem).replace(/[_-]+/g, " "), url);
        if (it.name && it.name.vi) {
          const vi = norm(it.name.vi);
          addKey(vi, url);
          const stripped = vi.replace(/^(con|quả|trái|củ|cây|xe|chiếc|cái|bông|hoa|bạn|chú)\s+/i, "");
          if (stripped && stripped !== vi) addKey(stripped, url);
        }
        if (it.name && it.name.en) addKey(norm(it.name.en), url);
      });
    });
  }
  const k = norm(cleanText);
  if (flashcardViMap.has(k)) return flashcardViMap.get(k);
  const stripped = k.replace(/^(con|quả|trái|củ|cây|xe|chiếc|cái|bông|hoa|bạn|chú)\s+/i, "");
  if (stripped && flashcardViMap.has(stripped)) return flashcardViMap.get(stripped);
  return "";
}
function resolveLocalViVoice(cleanText) {
  const s = norm(cleanText);
  if (!s) return "";
  const V = (name) => `/app/voices/vi/${name}.mp3`;
  // 1. Tên màu sắc trong game Tô Màu
  if (/^(màu )?đỏ\b/.test(s)) return V("col_red");
  if (/^(màu )?cam\b/.test(s)) return V("col_orange");
  if (/^(màu )?vàng\b/.test(s)) return V("col_yellow");
  if (/xanh lá|xanh cây|xanh lục/.test(s)) return V("col_green");
  if (/xanh dương|xanh trời|xanh biển|xanh lam/.test(s)) return V("col_blue");
  if (/xanh ngọc/.test(s)) return V("col_cyan");
  if (/^(màu )?tím\b/.test(s)) return V("col_purple");
  if (/^(màu )?hồng\b/.test(s)) return V("col_pink");
  if (/^(màu )?nâu\b/.test(s)) return V("col_brown");
  if (/^(màu )?đen\b/.test(s)) return V("col_black");
  if (/^(màu )?trắng\b/.test(s)) return V("col_white");
  if (/cầu vồng/.test(s)) return V("col_rainbow");
  if (/tẩy màu|cục tẩy/.test(s)) return V("col_eraser");

  // 2. Câu gợi ý khi bé bấm nút Gợi ý hoặc hướng dẫn phát sáng
  if (/gợi ý|sáng vàng|phát sáng|sáng đèn|lấp lánh|vùng đang sáng/.test(s)) {
    if (/bóng đen|chiếc bóng/.test(s)) return V("hint_shadow");
    if (/khác biệt/.test(s)) return V("hint_odd");
    if (/xếp đè/.test(s)) return V("hint_stack");
    if (/khay|3 hình|ba hình/.test(s)) return V("hint_triple");
    if (/phím đàn|ngôi sao/.test(s)) return V("hint_piano");
    if (/vùng|tô màu|tô vào/.test(s)) return V("hint_coloring");
    return V("hint_glow");
  }

  // 3. Lời hướng dẫn mở đầu từng trò chơi
  if (/3 hình giống nhau|ba hình giống nhau|khay trên/.test(s)) return V("guide_triple_match");
  if (/xếp đè|hai hình giống nhau|2 hình giống nhau/.test(s)) return V("guide_stack_match");
  if (/rổ |giỏ |cùng nhóm/.test(s)) return V("guide_sort_arrange");
  if (/chiếc bóng|bóng đen/.test(s)) return V("guide_shadow_match");
  if (/khác biệt/.test(s)) return V("guide_odd_one_out");
  if (/hứng|giỏ mây/.test(s)) return V("guide_fruit_catch");
  if (/đập quả bóng|bóng bay/.test(s)) return V("guide_balloon_pop");
  if (/máy bay|ú òa|thò đầu/.test(s)) return V("guide_pop_catch");
  if (/bắn nổ|bắn bóng|nạp bom|bắt đầu bắn/.test(s)) return V("guide_bubble");
  if (/phím đàn|đánh bài/.test(s)) return V("guide_piano");
  if (/nguyên liệu|nấu|bếp|chảo|nồi|cắt|xào|nướng|khuấy|trộn|rắc|rót/.test(s)) return V("guide_cooking");
  if (/tô màu|chọn màu/.test(s)) return V("guide_coloring");
  if (/lật.*thẻ/.test(s)) return V("guide_memory");

  // 4. Lời khen, hoàn thành & thử lại
  if (/món ăn|ngon miệng/.test(s)) return V("cook_done");
  if (/khay đầy/.test(s)) return V("tray_full");
  if (/chưa đúng|thử lại/.test(s)) return V("try_again");
  if (/hoan hô|xuất sắc|vượt qua/.test(s)) return V("praise_wow");
  if (/chúc mừng|chiến thắng/.test(s)) return V("praise_win");
  if (/tuyệt vời|chính xác|đúng rồi/.test(s)) return V("praise_great");
  if (/giỏi quá|giỏi lắm/.test(s)) return V("praise_good");
  return "";
}
function speak(text, lang) {
  if (!state.sound || !text) return;
  const clean = cleanSpeechText(text);
  if (!clean) return;
  const langCode = lang || (state.lang === "en" ? "en-US" : "vi-VN");
  const isVi = langCode.toLowerCase().startsWith("vi");

  // Ưu tiên tuyệt đối file thu âm giọng tiếng Việt thật (chạy chuẩn trên mọi máy Windows/iPad/điện thoại!)
  if (isVi) {
    const localClip = resolveLocalViVoice(clean);
    if (localClip) {
      playUrl(localClip, false);
      return;
    }
    const fcClip = findFlashcardViAudio(clean);
    if (fcClip) {
      playUrl(fcClip, false);
      return;
    }
  }

  if (!window.speechSynthesis) return;
  const v = pickBestVoice(langCode);
  // TUYỆT ĐỐI KHÔNG để giọng tiếng Anh (Microsoft David/Zira) đọc tiếng Việt!
  if (isVi && !v) {
    if (clean.length > 18) playUrl("/app/voices/vi/hint_glow.mp3", false);
    return;
  }

  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = langCode;
  utter.rate = isVi ? 0.96 : 0.94;
  utter.pitch = 1.08;
  if (v) utter.voice = v;
  try {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  } catch (err) {}
}
function tone(freq) {
  if (!state.sound) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
  if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume().catch(() => {});
  const ctx = sharedAudioCtx;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
  osc.start();
  osc.stop(ctx.currentTime + 0.35);
}

function onAct(act, data) {
  const lesson = route.id ? byId.get(route.id) : null;
  if (act === "home") { stopAudio(); voiceCoach.clear(); route = { name: "home", dailyDone: isDailyDone(profile()) }; render(); return; }
  if (act === "profiles") { stopAudio(); voiceCoach.clear(); route = { name: "profiles" }; render(); return; }
  if (act === "search") { stopAudio(); voiceCoach.clear(); route = { name: "search", q: "" }; render(); return; }
  if (act === "badges") { stopAudio(); voiceCoach.clear(); route = { name: "badges" }; render(); return; }
  if (act === "parent") { stopAudio(); voiceCoach.clear(); route = { name: "parent", pinEntry: "", pinOk: false }; render(); return; }
  if (act === "survey") { stopAudio(); voiceCoach.clear(); route = { name: "survey" }; render(); return; }
  if (act === "subject") { stopAudio(); voiceCoach.clear(); route = { name: "subject", key: data.key, diff: "all" }; render(); return; }
  if (act === "subjects") { stopAudio(); voiceCoach.clear(); route = { name: "subjects" }; render(); return; }
  if (act === "daily") { stopAudio(); voiceCoach.clear(); route = { name: "daily" }; render(); return; }
  if (act === "magic-hub") {
    stopAudio();
    voiceCoach.clear();
    const defAge = window.KIDPLUS_AGE_HUB ? window.KIDPLUS_AGE_HUB.defaultAgeGroupFor(profile()?.age) : "3-4";
    route = { name: "magic-hub", ageGroup: defAge };
    render();
    return;
  }
  if (act === "magic-coloring-hub") {
    stopAudio();
    voiceCoach.clear();
    route = { name: "magic-coloring-hub" };
    render();
    if (state.sound && state.lang !== "en") {
      setTimeout(() => playUrl("/app/voices/vi/intro_coloring_hub.mp3", false), 220);
    }
    return;
  }
  if (act === "age-tab") {
    stopAudio();
    route = { name: "magic-hub", ageGroup: data.age || "3-4" };
    render();
    return;
  }
  if (act === "mc-pick" && route.mode === "magic-color") { stopAudio(); route.magicIndex = Number(data.i) || 0; render(); return; }
  if ((act === "mc-next" || act === "mc-prev") && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) {
    const pack = window.KIDPLUS_MAGIC_COLORING.getPack(route.id);
    if (pack && pack.items.length) {
      stopAudio();
      const delta = act === "mc-next" ? 1 : -1;
      route.magicIndex = ((route.magicIndex || 0) + delta + pack.items.length) % pack.items.length;
      render();
    }
    return;
  }
  if (act === "mc-reset" && route.mode === "magic-color") { stopAudio(); render(); return; }
  if (act === "mc-speak" && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.speakActive(); return; }
  if (act === "mc-color" && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.selectColor(data.color); return; }
  if (act === "mc-brush-style" && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.selectBrushStyle(data.style); return; }
  if (act === "mc-toggle-hint" && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.toggleHintMode(); return; }
  if (act === "mc-toggle-hover" && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.toggleHoverPaint(); return; }
  if (act === "mc-toggle-size" && route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.toggleBrushSize(); return; }
  if (act === "carousel-prev" || act === "carousel-next") {
    const box = root.querySelector(".k-carousel");
    if (box) {
      const step = Math.max(240, Math.round(box.clientWidth * 0.65));
      box.scrollBy({ left: act === "carousel-next" ? step : -step, behavior: "smooth" });
    }
    return;
  }
  if (act === "random-play") {
    const pool = lessonsOf(data.key).filter((l) => canPlay(l));
    if (pool.length) openLesson(pool[Math.floor(Math.random() * pool.length)].id);
    else { stopAudio(); route = { name: "subject", key: data.key, diff: "all" }; render(); }
    return;
  }
  if (act === "lesson") {
    openLesson(data.id);
    // Đọc giọng tiếng Việt giới thiệu TÊN TRÒ CHƠI & CÁCH CHƠI ngay khi bé bấm chọn vào trò!
    const introMap = {
      kids34_stack_match: "intro_stack_match",
      kids34_triple_match: "intro_triple_match",
      kids34_sort_arrange: "intro_sort_arrange",
      kids34_pop_catch: "intro_pop_catch",
      kids34_songs: "intro_songs",
      kids34_piano_rhythm: "intro_piano",
      kids34_shadow_match: "intro_shadow_match",
      kids34_odd_one_out: "intro_odd_one_out",
      kids34_fruit_catch: "intro_fruit_catch",
      kids34_balloon_pop: "intro_balloon_pop",
      kids34_match3_swap: "intro_match3",
      kids34_onet_connect: "intro_onet",
      kids34_block_blast: "intro_blockblast",
      kids34_2048: "intro_2048",
      kids34_caro: "intro_caro",
      kids34_minesweeper: "intro_mines",
      kids34_snake: "intro_snake",
      kids34_brick_breaker: "intro_bricks",
      kids34_flappy: "intro_flappy",
      kids34_flappy_bird: "intro_flappy",
      kids34_tetris: "intro_tetris",
      kids34_suika: "intro_suika",
      kids34_fruit_merge: "intro_suika",
      kids34_whack_mole: "intro_whack",
      kids34_memory_flip: "intro_memory",
      kids34_jigsaw: "intro_jigsaw",
      kids34_math_fun: "intro_math_fun",
      kids34_abc_trace: "intro_abc_trace",
      kids34_doctor: "intro_doctor",
      kids34_sound_world: "intro_sound_world",
      kids34_storybook: "intro_storybook",
      kids34_sticker_draw: "intro_sticker_draw",
      kids34_sticker_album: "intro_sticker_album",
      kids23_music_band: "intro_music_band",
      kids23_peekaboo_colors: "intro_peekaboo",
      kids23_car_wash: "intro_car_wash",
      kids45_maze: "intro_maze",
      kids45_patterns: "intro_patterns",
      kids45_garden: "intro_garden",
      kids45_shape_builder: "intro_shapes",
      kids56_clock: "intro_clock",
      kids56_spelling: "intro_spelling",
      kids56_grade1_math: "intro_grade1_math",
      kids56_space_science: "intro_space",
      kids34_othello: "intro_othello",
      kids34_mahjong: "intro_mahjong",
      kids34_space_shooter: "intro_space_shooter",
      kids34_mario_quest: "intro_mario_quest",
      kids34_gold_miner: "intro_gold_miner",
      kids34_fishing: "intro_fishing",
      kids34_fruit_ninja: "intro_fruit_ninja",
      kids34_zombie_defense: "intro_zombie_defense",
      kids34_big_fish: "intro_big_fish"
    };
    const introClip = introMap[data.id];
    if (introClip && state.sound && state.lang !== "en") {
      const url = `/app/voices/vi/${introClip}.mp3`;
      setTimeout(() => {
        if (route.name === "lesson" && route.id === data.id && state.sound) {
          playUrl(url, false);
          voiceCoach.registerPrompt(() => {
            if (route.name === "lesson" && route.id === data.id && state.sound) playUrl(url, false);
          });
        }
      }, 240);
    }
    return;
  }
  if (act === "diff") { route.diff = data.diff; render(); return; }
  if (act === "lang") { state.lang = state.lang === "vi" ? "en" : "vi"; save(); render(); return; }
  if (act === "music") { state.music = !state.music; save(); syncMusic(); render(); return; }
  if (act === "toggle-sound") { state.sound = !state.sound; if (!state.sound) stopAudio(); save(); syncMusic(); render(); return; }
  if (act === "toggle-zoom-lock") { state.lockZoom = !state.lockZoom; save(); syncZoomLock(); render(); return; }
  if (act === "use-profile") { stopAudio(); state.activeId = data.id; save(); route = { name: "home", dailyDone: isDailyDone(profile()) }; render(); return; }
  if (act === "del-profile") {
    if (state.profiles.length <= 1) return;
    if (route.confirmDelId !== data.id) { route.confirmDelId = data.id; render(); return; }
    state.profiles = state.profiles.filter((p) => p.id !== data.id);
    if (state.progress && state.progress[data.id]) delete state.progress[data.id];
    if (state.activeId === data.id) state.activeId = (state.profiles[0] && state.profiles[0].id) || "";
    route.confirmDelId = "";
    save();
    render();
    return;
  }
  if (act === "add-profile") {
    const name = root.querySelector("#pname").value.trim();
    if (!name) return;
    const item = { id: "p" + Date.now(), name, age: Number(root.querySelector("#page").value), color: root.querySelector("#pcolor").value, survey: {} };
    state.profiles.push(item);
    state.activeId = item.id;
    save();
    route = { name: "survey" };
    render();
    return;
  }
  if (act === "pin") {
    if (data.key === "xóa" || data.key === "clear") { route.pinEntry = ""; route.pinMsg = ""; }
    else if (data.key === "vào" || data.key === "ok") {
      if ((route.pinEntry || "") === state.pin) { route.pinOk = true; route.pinMsg = ""; }
      else route.pinMsg = t("Mã chưa đúng", "Incorrect PIN");
    } else {
      route.pinMsg = "";
      route.pinEntry = ((route.pinEntry || "") + data.key).slice(0, 4);
    }
    render();
    return;
  }
  if (act === "reset-progress") {
    if (!route.confirmReset) { route.confirmReset = true; route.resetDoneMsg = ""; render(); return; }
    state.progress[state.activeId] = {};
    route.confirmReset = false;
    route.resetDoneMsg = t("Đã xóa sao của bạn học này.", "Stars cleared for this profile.");
    save();
    render();
    return;
  }
  if (act === "set-pin") {
    const pin = root.querySelector("#newpin").value.trim();
    if (/^\d{4}$/.test(pin)) {
      state.pin = pin;
      save();
      route.pinSavedMsg = t("Đã đổi mã PIN thành công!", "PIN updated!");
      route.pinSavedErr = false;
    } else {
      route.pinSavedMsg = t("Vui lòng nhập đúng 4 chữ số.", "Please enter exactly 4 digits.");
      route.pinSavedErr = true;
    }
    render();
    return;
  }
  if (act === "skill") {
    const p = profile();
    if (!p) { route = { name: "profiles" }; render(); return; }
    p.survey = p.survey || {};
    p.survey[data.skill] = data.level;
    save();
    render();
    return;
  }
  if (act === "pause") { route.paused = true; render(); return; }
  if (act === "resume") { route.paused = false; render(); return; }
  if (act === "leave") {
    stopAudio();
    if (route.returnTo) route = Object.assign({}, route.returnTo);
    else route = { name: "subject", key: subjectKeyFor(lesson), diff: "all" };
    render();
    return;
  }
  if (act === "hear") {
    if (route.mode === "magic-color" && window.KIDPLUS_MAGIC_COLORING) { window.KIDPLUS_MAGIC_COLORING.speakActive(); return; }
    if (route.mode === "kids34-game" && window.KIDPLUS_KIDS34_GAMES && window.KIDPLUS_KIDS34_GAMES.speakGuide) {
      window.KIDPLUS_KIDS34_GAMES.speakGuide();
      return;
    }
    if (route.say) playUrl(route.say);
    else if (lessonCue(route.id)) playUrl(lessonCue(route.id));
    else speak(route.item && route.item.prompt_vi, lesson && (lesson.subject === "phonics" || lesson.subject === "vocab") ? "en-US" : "vi-VN");
    return;
  }
  if (act === "say") {
    const voice = (mediaOf(route.id).voice || [])[0];
    if (voice) playUrl(voice);
    else speak(route.item && route.item.answer, lesson && (lesson.subject === "phonics" || lesson.subject === "vocab") ? "en-US" : "vi-VN");
    return;
  }
  if (act === "voice") {
    const voice = lessonCue(route.id) || (mediaOf(route.id).voice || [])[0];
    if (voice) playUrl(voice);
    else speak((lesson && lesson.objective_vi) || titleOf(lesson), "vi-VN");
    return;
  }
  if (act === "pick") return route.choices ? gradeChoice(route.choices[Number(data.i)]) : undefined;
  if (act === "pick-pic") return (route.cards && route.cards[Number(data.i)]) ? gradeChoice(route.cards[Number(data.i)].label) : undefined;
  if (act === "stage-next") return advance(true);
  if (act === "speak-pick") return gradeChoice(data.val);
  if (act === "hold") {
    const idx = Number(data.i);
    if (route.held === idx && route.placed) { gradeChoice(route.placed); return; }
    route.held = idx;
    route.placed = route.choices[idx];
    render();
    return;
  }
  if (act === "drop") { if (route.placed) gradeChoice(route.placed); return; }
  if (act === "build") {
    route.built.push(route.pool.splice(Number(data.i), 1)[0]);
    render();
    return;
  }
  if (act === "unbuild") {
    route.pool.push(route.built.splice(Number(data.i), 1)[0]);
    render();
    return;
  }
  if (act === "check-order") {
    const got = route.built.map((item) => item.text).join(" ");
    gradeChoice(got);
    return;
  }
  if (act === "draw-color") { route.drawColor = data.color || DRAW_PALETTE[0]; render(); return; }
  if (act === "draw-clear") { route.strokes = []; render(); return; }
  if (act === "draw-done") {
    const n = (route.strokes || []).reduce((sum, s) => sum + (Array.isArray(s) ? s.length : ((s && s.points) || []).length), 0);
    if (n < 8) { route.feedback = t("Vẽ thêm một nét nữa", "Draw one more stroke"); render(); return; }
    advance(true);
    return;
  }
  if (act === "beat") return onBeat();
  if (act === "mem") return onMem(Number(data.i));
  if (act === "cell") return onCell(Number(data.i));
  if (act === "race") return onRace(data.side, Number(data.i));
  if (act === "mic") return onMic();
  if (act === "hub-done") { finish(3); return; }
  if (act === "topic") { route.index = Number(data.i); route.card = 0; route.flip = false; render(); return; }
  if (act === "flip") { route.flip = !route.flip; render(); playFlash(); return; }
  if (act === "card-say") { playFlash(); return; }
  if (act === "play-rel") { playUrl(data.rel); return; }
  if (act === "audio-page") {
    route.audioPage = Math.max(0, (route.audioPage || 0) + Number(data.delta || 0));
    const box = root.querySelector(".audio-bank-body");
    if (box) box.innerHTML = audioBankBodyHtml(audioBankListByKey(box.dataset.bankKey));
    else render();
    return;
  }
  if (act === "card-next" || act === "card-prev") {
    const topic = (extras.gds || [])[route.index];
    const delta = act === "card-next" ? 1 : -1;
    route.card = (route.card || 0) + delta;
    if (route.card < 0) route.card = topic.items.length - 1;
    if (route.card >= topic.items.length) route.card = 0;
    route.flip = false;
    render();
    return;
  }
  if (act === "work") { route.index = Number(data.i); route.card = 0; route.revealed = false; render(); return; }
  if (act === "reveal") { route.revealed = true; render(); return; }
  if (act === "riddle-next") {
    const work = extras.language.caudo[route.index] || extras.language.caudo[0];
    route.card = ((route.card || 0) + 1) % work.riddles.length;
    route.revealed = false;
    render();
    return;
  }
  if (act === "read-work") {
    const spec = LANG_HUBS[route.id];
    const work = extras.language[spec[0]][route.index];
    speak(work.lines.join(". "), "vi-VN");
    return;
  }
  if (act === "spell-item") {
    const say = data.say || "";
    const wanted = norm(say);
    const isPhonics = data.bank === "phonics" || route.id === "phonics_list_main";
    const bank = isPhonics
      ? ((media.banks && media.banks.phonics) || [])
      : ((media.banks && media.banks.danhvan) || []);
    const hit = bank.find((item) => norm(pathStem(item)) === wanted);
    if (hit) playUrl(hit);
    else speak(say, isPhonics ? "en-US" : "vi-VN");
    return;
  }
  if (act === "doc") { route.index = Number(data.i); route.revealed = false; route.feedback = ""; route.docOpts = null; render(); return; }
  if (act === "doc-answer") {
    const piece = extras.tapdoc[route.index];
    route.revealed = true;
    const ok = norm(data.val) === norm(piece.question.answer);
    route.feedback = ok ? t("Đúng!", "Correct!") : t("Đáp án là ", "The answer is ") + piece.question.answer;
    render();
    return;
  }
  if (act === "glyph-next" || act === "glyph-prev") {
    const group = extras.tapviet.find((g) => g.id === route.id);
    const delta = act === "glyph-next" ? 1 : -1;
    route.index = (route.index || 0) + delta;
    if (route.index < 0) route.index = group.glyphs.length - 1;
    if (route.index >= group.glyphs.length) route.index = 0;
    route.strokes = [];
    render();
    return;
  }
  if (act === "note") { tone(NOTES[data.note] || 440); speak(data.note, "vi-VN"); return; }
  if (act === "read-lines") { speak(data.text, "vi-VN"); return; }
}

function playFlash() {
  const decks = extras.gds || [];
  const topic = decks[route.index] || decks[0];
  const card = topic && topic.items[route.card || 0];
  if (!card || !state.sound) return;
  const isEn = !!route.flip;
  const langDir = isEn ? "en" : "vi";
  const langCode = isEn ? "en-US" : "vi-VN";
  const label = isEn ? (card.name.en || card.name.vi || "") : (card.name.vi || card.name.en || "");
  let folder = topic.folder;
  if (folder === "Capital Alphabet") folder = "Alphabet";
  else if (folder === "Dot Cards") folder = "Numbers";
  let stem = String(card.path).replace(/\.svg$/i, "");
  const lower = stem.toLowerCase();
  if (folder === "Activities" && !isEn && lower === "speaking out loud") stem = "speaking aloud";
  if (folder === "Alphabet" && !isEn) {
    if (lower === "ă") stem = "Äƒ";
    else if (lower === "đ") stem = "Ä‘";
    else if (/^[fjwz]$/.test(lower)) { speak(label, langCode); return; }
  }
  if (folder === "Alphabet" && isEn && /^[ăâđêôơư]$/.test(lower)) { speak(label, langCode); return; }
  if (folder === "Music Notes" && isEn && lower === "c2") { speak(label, langCode); return; }
  const rel = "/content/flashcards/tu-lieu/sounds/" + langDir + "/topics/" + folder + "/" + stem + ".mp3";
  const audio = playUrl(rel);
  if (audio) audio.onerror = () => speak(label, langCode);
}

function isChoiceMatch(value, answer) {
  const poolLabels = route.cards
    ? route.cards.map((c) => c && c.label).filter(Boolean)
    : (Array.isArray(route.choices) ? route.choices : []);
  const hasExact = poolLabels.some((lbl) => norm(lbl) === norm(answer));
  return hasExact ? norm(value) === norm(answer) : same(value, answer);
}

function gradeChoice(value) {
  if (route.advancing) return;
  const ok = isChoiceMatch(value, route.item.answer);
  route.feedback = ok ? t("Đúng!", "Correct!") : t("Chưa đúng", "Try again");
  route.tried = route.tried || !ok;
  if (ok && route.effect) playUrl(route.effect, true);
  else playSfx(ok ? "correct" : "wrong");
  if (!ok) { render(); return; }
  route.advancing = true;
  render();
  const wait = route;
  const qi = route.qi;
  setTimeout(() => { if (route === wait && route.qi === qi) advance(true); }, 350);
}

function onBeat() {
  const now = performance.now();
  if (route.taps.length) {
    const gap = now - route.taps[route.taps.length - 1];
    if (gap < 220 || gap > 800) route.badBeat = (route.badBeat || 0) + 1;
  }
  route.taps.push(now);
  tone(520);
  if (route.taps.length >= route.need) {
    const ok = (route.badBeat || 0) <= 1;
    route.feedback = ok ? t("Nhịp đều!", "Steady rhythm!") : t("Gõ đều hơn một chút", "Try tapping more steadily");
    if (!ok) { route.taps = []; route.badBeat = 0; route.tried = true; render(); return; }
    advance(true);
    return;
  }
  render();
}

function onMem(i) {
  if (!route.mem) return;
  const card = route.mem[i];
  if (!card || card.gone || card.open || route.lock) return;
  card.open = true;
  route.open.push(i);
  if (route.open.length === 2) {
    const [a, b] = route.open;
    route.lock = true;
    const match = route.mem[a].pair === route.mem[b].pair;
    const wait = route;
    setTimeout(() => {
      if (route !== wait || route.mode !== "memory" || !route.mem) return;
      if (match) { route.mem[a].gone = route.mem[b].gone = true; playSfx("correct"); }
      else { route.mem[a].open = route.mem[b].open = false; route.tried = true; playSfx("wrong"); }
      route.open = [];
      route.lock = false;
      if (route.mem.every((c) => c.gone)) finish(route.tried ? 2 : 3);
      else render();
    }, 450);
  }
  render();
}

function onCell(i) {
  if (route.board[i]) return;
  route.board[i] = route.turn;
  const win = winner(route.board);
  if (win) { finish(win === "draw" ? 2 : 3); return; }
  route.turn = route.turn === "X" ? "O" : "X";
  render();
}
function winner(b) {
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  for (const [a, c, d] of lines) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return b.every(Boolean) ? "draw" : "";
}

function onRace(side, i) {
  if (route.advancing || route.side[side] != null) return;
  route.side[side] = i;
  if (route.side.a == null || route.side.b == null) { render(); return; }
  const ans = route.item.answer;
  const aOk = isChoiceMatch(route.choices[route.side.a], ans);
  const bOk = isChoiceMatch(route.choices[route.side.b], ans);
  if (aOk) route.scoreA += 1;
  if (bOk) route.scoreB += 1;
  route.feedback = `A ${aOk ? t("đúng", "right") : t("chưa", "miss")} · B ${bOk ? t("đúng", "right") : t("chưa", "miss")}`;
  route.tried = !(aOk || bOk);
  route.advancing = true;
  const wait = route;
  const qi = route.qi;
  render();
  setTimeout(() => { if (route === wait && route.qi === qi) advance(aOk || bOk); }, 450);
}

function onMic() {
  // Chế độ offline: nhận dạng giọng nói của trình duyệt cần mạng nên không dùng.
  route.feedback = t("Chế độ offline: hãy chọn câu đúng ở bên cạnh.", "Offline mode: pick the right answer on the side.");
  render();
}

function syncZoomLock() {
  const meta = document.querySelector('meta[name="viewport"]');
  if (!meta) return;
  if (state && state.lockZoom) {
    meta.setAttribute("content", "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover");
  } else {
    meta.setAttribute("content", "width=device-width, initial-scale=1.0, maximum-scale=4.0, user-scalable=yes, viewport-fit=cover");
  }
}

// Chống trẻ em chạm liên tiếp gây tự phóng to (luôn chặn chạm đúp qua CSS touch-action: manipulation;
// vẫn cho chụm 2 ngón khi cần xem kỹ, và có công tắc Khóa phóng to 2 ngón trong Cài đặt ⚙️!)
(function installKidAntiZoomGuard() {
  if (window.__KIDPLUS_ANTIZOOM__) return;
  window.__KIDPLUS_ANTIZOOM__ = true;
  syncZoomLock();

  // 1. Chặn chụm/mở 2 ngón phóng to khi bố mẹ bật "Khóa phóng to 2 ngón" trong Cài đặt ⚙️
  ["gesturestart", "gesturechange", "gestureend"].forEach((evt) => {
    document.addEventListener(evt, (e) => { if (state && state.lockZoom) e.preventDefault(); }, { passive: false });
  });
  document.addEventListener("touchstart", (e) => {
    if (state && state.lockZoom && e.touches && e.touches.length > 1) e.preventDefault();
  }, { passive: false });
  document.addEventListener("touchmove", (e) => {
    if (state && state.lockZoom && e.touches && e.touches.length > 1) e.preventDefault();
  }, { passive: false });

  // 2. Chặn phóng to bằng Trackpad / Ctrl + Cuộn chuột / Ctrl + "+"-" khi bật khóa cứng
  document.addEventListener("wheel", (e) => {
    if (state && state.lockZoom && e.ctrlKey) e.preventDefault();
  }, { passive: false });
  document.addEventListener("keydown", (e) => {
    if (state && state.lockZoom && (e.ctrlKey || e.metaKey) && (e.key === "+" || e.key === "-" || e.key === "=" || e.key === "_")) {
      e.preventDefault();
    }
  });

  // 3. Luôn chặn bấm đúp bôi đen chữ & giữ ngón tay bật menu "Lưu ảnh" khi bé chơi game
  document.addEventListener("dblclick", (e) => {
    const tag = e.target && e.target.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA") e.preventDefault();
  }, { passive: false });
  document.addEventListener("contextmenu", (e) => {
    const el = e.target;
    if (el && (el.tagName === "IMG" || el.tagName === "CANVAS" || el.closest && el.closest(".ks-play"))) {
      e.preventDefault();
    }
  });
})();

boot();
