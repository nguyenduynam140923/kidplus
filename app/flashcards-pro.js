/* =====================================================================
   KIDPlus — Siêu Kho Tráo Thẻ Glenn Doman 3 Chế Độ (Tab Tráo Thẻ)
   1. 🃏 Học Lật Thẻ: Hình to rõ, đọc giọng tiếng Việt chuẩn, dải chọn thẻ nhanh
   2. ⚡ Tráo Nhanh Glenn Doman: Tự động lật thẻ theo tốc độ Chậm/Vừa/Nhanh kèm giọng đọc
   3. 🎯 Đố Bé Chọn Đúng Thẻ: Nghe tiếng Việt chuẩn -> chọn 1 trong 4 thẻ hình to, tự gợi ý!
   100% dùng kho ảnh SVG & giọng thu âm tiếng Việt offline sẵn có của KIDPlus.
   ===================================================================== */
(function () {
  "use strict";

  let autoTimer = 0;
  let activeCleanup = null;

  function cleanup() {
    clearTimeout(autoTimer);
    autoTimer = 0;
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (e) {}
      activeCleanup = null;
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function flashAudioPath(topic, card, isEn) {
    if (!topic || !card) return "";
    const langDir = isEn ? "en" : "vi";
    let folder = topic.folder;
    if (folder === "Capital Alphabet") folder = "Alphabet";
    else if (folder === "Dot Cards") folder = "Numbers";
    let stem = String(card.path || "").replace(/\.svg$/i, "");
    const lower = stem.toLowerCase();
    if (folder === "Activities" && !isEn && lower === "speaking out loud") stem = "speaking aloud";
    if (folder === "Alphabet" && !isEn) {
      if (lower === "ă") stem = "Äƒ";
      else if (lower === "đ") stem = "Ä‘";
      else if (/^[fjwz]$/.test(lower)) return "";
    }
    if (folder === "Alphabet" && isEn && /^[ăâđêôơư]$/.test(lower)) return "";
    if (folder === "Music Notes" && isEn && lower === "c2") return "";
    return `/content/flashcards/tu-lieu/sounds/${langDir}/topics/${folder}/${stem}.mp3`;
  }

  function mount(container, decks, helpers) {
    cleanup();
    if (!container || !Array.isArray(decks) || !decks.length) return;

    // Lọc các bộ có hình SVG sạch đẹp để hiển thị rõ nét
    const validDecks = decks.filter((d) => d && Array.isArray(d.items) && d.items.length > 0);
    if (!validDecks.length) return;

    let deckIdx = 0;
    let cardIdx = 0;
    let mode = "learn"; // "learn" | "auto" | "quiz"
    let bilingual = false;
    let autoRunning = false;
    let autoSpeedMs = 2200; // 3000 | 2200 | 1300
    let quizTarget = 0;
    let quizOpts = [];
    let quizWrong = 0;
    let quizHint = false;
    let quizScore = 0;
    let quizLocked = false;
    let showTopics = false;
    let alive = true;

    function curDeck() { return validDecks[deckIdx] || validDecks[0]; }
    function curCard() { const d = curDeck(); return d.items[cardIdx % d.items.length]; }
    function cardImg(d, c) {
      return helpers.assetUrl(`/content/flashcards/tu-lieu/images/topics/${d.folder}/${c.path}`);
    }

    function speakCard(d, c, isEn) {
      if (!helpers.soundOn || !helpers.soundOn()) return;
      const rel = flashAudioPath(d, c, !!isEn);
      const lbl = isEn ? (c.name.en || c.name.vi || "") : (c.name.vi || c.name.en || "");
      if (rel) {
        const audio = helpers.playUrl(rel, false);
        if (audio) audio.onerror = () => helpers.speak(lbl, isEn ? "en-US" : "vi-VN");
      } else {
        helpers.speak(lbl, isEn ? "en-US" : "vi-VN");
      }
    }

    function stopAuto() {
      autoRunning = false;
      clearTimeout(autoTimer);
      autoTimer = 0;
    }

    function scheduleAutoNext() {
      clearTimeout(autoTimer);
      if (!alive || !autoRunning || mode !== "auto") return;
      autoTimer = setTimeout(() => {
        if (!alive || !autoRunning || mode !== "auto") return;
        const d = curDeck();
        cardIdx = (cardIdx + 1) % d.items.length;
        draw();
        speakCard(d, curCard(), false);
        scheduleAutoNext();
      }, autoSpeedMs);
    }

    function nextQuiz() {
      const d = curDeck();
      quizWrong = 0; quizHint = false; quizLocked = false;
      const indices = shuffle(d.items.map((_, i) => i));
      quizTarget = indices[0];
      quizOpts = shuffle(indices.slice(0, Math.min(4, indices.length)));
      draw();
      setTimeout(() => {
        if (alive && mode === "quiz") speakCard(d, d.items[quizTarget], false);
      }, 240);
    }

    function draw() {
      const d = curDeck();
      const c = curCard();
      const deckName = (d.name && (d.name.vi || d.name.en)) || d.folder;

      const topicGridHtml = showTopics ? `<div class="fc-topic-grid">
        ${validDecks.map((dk, i) => {
          const nm = (dk.name && (dk.name.vi || dk.name.en)) || dk.folder;
          const first = dk.items[0];
          return `<button class="fc-topic-card${i === deckIdx ? " is-active" : ""}" data-fc="pick-deck" data-i="${i}">
            <img src="${cardImg(dk, first)}" alt="" onerror="this.style.display='none'">
            <span>${helpers.esc(nm)}</span>
            <small>${dk.items.length} thẻ</small>
          </button>`;
        }).join("")}
      </div>` : "";

      let bodyHtml = "";
      if (mode === "quiz") {
        const targetCard = d.items[quizTarget];
        const optsHtml = quizOpts.map((oi) => {
          const item = d.items[oi];
          return `<button class="fc-quiz-card${quizHint && oi === quizTarget ? " is-hint" : ""}" data-fc="quiz-pick" data-i="${oi}">
            <img src="${cardImg(d, item)}" alt="">
            <span>${helpers.esc(item.name.vi || item.name.en || "")}</span>
          </button>`;
        }).join("");
        bodyHtml = `<div class="kw-stage-card">
          <div class="kw-math-prompt">
            <button class="kw-btn-lg is-blue" data-fc="quiz-say">🔊 Nghe lại từ cần tìm</button>
            <span>Bé hãy chạm đúng thẻ hình <b>"${helpers.esc(targetCard.name.vi || targetCard.name.en)}"</b> nhé!</span>
          </div>
          <div class="fc-quiz-grid">${optsHtml}</div>
        </div>`;
      } else {
        const viLbl = c.name.vi || c.name.en || "";
        const enLbl = c.name.en || "";
        const speedBar = mode === "auto" ? `<div class="fc-auto-bar">
          <button class="kw-btn-lg ${autoRunning ? "is-blue" : "is-green"}" data-fc="toggle-auto">${autoRunning ? "⏸️ Tạm dừng tráo" : "▶️ Bắt đầu tráo tự động"}</button>
          <div class="kw-bar-group">
            <button class="kw-chip${autoSpeedMs === 3000 ? " is-active" : ""}" data-fc="speed" data-ms="3000">🐢 Chậm (3s)</button>
            <button class="kw-chip${autoSpeedMs === 2200 ? " is-active" : ""}" data-fc="speed" data-ms="2200">🌟 Vừa (2s)</button>
            <button class="kw-chip${autoSpeedMs === 1300 ? " is-active" : ""}" data-fc="speed" data-ms="1300">⚡ Nhanh (1.3s)</button>
          </div>
        </div>` : "";

        const thumbsHtml = d.items.map((it, i) => `
          <button class="fc-thumb${i === cardIdx ? " is-cur" : ""}" data-fc="pick-card" data-i="${i}" title="${helpers.esc(it.name.vi || "")}">
            <img src="${cardImg(d, it)}" alt="">
          </button>`).join("");

        bodyHtml = `<div class="fc-stage-card">
          ${speedBar}
          <div class="fc-main-row">
            <button class="fc-nav-btn" data-fc="prev" aria-label="Thẻ trước">‹</button>
            <button class="fc-big-card" data-fc="say-vi">
              <div class="fc-card-num">${cardIdx + 1} / ${d.items.length}</div>
              <img class="fc-big-art" src="${cardImg(d, c)}" alt="">
              <div class="fc-big-vi">🔊 ${helpers.esc(viLbl)}</div>
              ${bilingual && enLbl ? `<div class="fc-big-en">${helpers.esc(enLbl)}</div>` : ""}
            </button>
            <button class="fc-nav-btn" data-fc="next" aria-label="Thẻ sau">›</button>
          </div>
          <div class="fc-actions-row">
            <button class="kw-btn-lg is-blue" data-fc="say-vi">🔊 Đọc Tiếng Việt</button>
            ${bilingual && enLbl ? `<button class="kw-btn-lg is-green" data-fc="say-en">🇬🇧 Đọc Tiếng Anh</button>` : ""}
            <button class="kw-chip${bilingual ? " is-active" : ""}" data-fc="toggle-bi">🌐 ${bilingual ? "Song ngữ: BẬT" : "Bật Song ngữ"}</button>
          </div>
          <div class="fc-thumb-strip">${thumbsHtml}</div>
        </div>`;
      }

      container.innerHTML = `<div class="kw-shell fc-pro">
        <div class="kw-topbar">
          <div class="kw-bar-group">
            <button class="kw-chip is-pink" data-fc="toggle-topics">📚 Chủ đề: <b>${helpers.esc(deckName)}</b> (${validDecks.length} bộ) ${showTopics ? "▲" : "▼"}</button>
            <button class="kw-chip${mode === "learn" ? " is-active" : ""}" data-fc="mode" data-m="learn">🃏 Lật Thẻ Học</button>
            <button class="kw-chip${mode === "auto" ? " is-active" : ""}" data-fc="mode" data-m="auto">⚡ Tráo Nhanh Glenn Doman</button>
            <button class="kw-chip${mode === "quiz" ? " is-active" : ""}" data-fc="mode" data-m="quiz">🎯 Đố Bé Chọn Thẻ</button>
          </div>
          ${mode === "quiz"
            ? `<div class="kw-bar-group"><button class="kw-chip is-accent" data-fc="quiz-hint">💡 Gợi ý</button><span class="kw-progress-pill">⭐ Đúng: <b>${quizScore}</b></span></div>`
            : `<span class="kw-progress-pill">🃏 <b>${d.items.length}</b> thẻ hình sắc nét</span>`}
        </div>
        ${topicGridHtml}
        ${bodyHtml}
      </div>`;

      const curTh = container.querySelector(".fc-thumb.is-cur");
      if (curTh && curTh.scrollIntoView) {
        try { curTh.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
      }
    }

    container.onclick = (ev) => {
      const btn = ev.target.closest("[data-fc]");
      if (!btn) return;
      const act = btn.dataset.fc;
      const d = curDeck();

      if (act === "toggle-topics") { showTopics = !showTopics; draw(); }
      else if (act === "pick-deck") {
        stopAuto();
        deckIdx = Number(btn.dataset.i) || 0;
        cardIdx = 0;
        showTopics = false;
        if (mode === "quiz") nextQuiz();
        else { draw(); speakCard(curDeck(), curCard(), false); }
      } else if (act === "mode") {
        stopAuto();
        mode = btn.dataset.m;
        if (mode === "quiz") nextQuiz();
        else draw();
      } else if (act === "toggle-bi") { bilingual = !bilingual; draw(); }
      else if (act === "prev") {
        stopAuto();
        cardIdx = (cardIdx - 1 + d.items.length) % d.items.length;
        draw(); speakCard(d, curCard(), false);
      } else if (act === "next") {
        stopAuto();
        cardIdx = (cardIdx + 1) % d.items.length;
        draw(); speakCard(d, curCard(), false);
      } else if (act === "pick-card") {
        stopAuto();
        cardIdx = Number(btn.dataset.i) || 0;
        draw(); speakCard(d, curCard(), false);
      } else if (act === "say-vi") { speakCard(d, curCard(), false); }
      else if (act === "say-en") { speakCard(d, curCard(), true); }
      else if (act === "speed") {
        autoSpeedMs = Number(btn.dataset.ms) || 2200;
        draw();
        if (autoRunning) scheduleAutoNext();
      } else if (act === "toggle-auto") {
        if (autoRunning) { stopAuto(); draw(); }
        else {
          autoRunning = true;
          draw();
          speakCard(d, curCard(), false);
          scheduleAutoNext();
        }
      } else if (act === "quiz-say") {
        speakCard(d, d.items[quizTarget], false);
      } else if (act === "quiz-hint") {
        quizHint = true;
        speakCard(d, d.items[quizTarget], false);
        draw();
      } else if (act === "quiz-pick" && !quizLocked) {
        const pick = Number(btn.dataset.i);
        if (pick === quizTarget) {
          quizLocked = true;
          quizScore++;
          helpers.playUrl("/content/chung/tu-lieu/sounds/effect/star1.mp3", true);
          if (helpers.soundOn && helpers.soundOn()) helpers.playUrl("/app/voices/vi/praise_great.mp3", false);
          setTimeout(() => { if (alive && mode === "quiz") nextQuiz(); }, 1200);
        } else {
          quizWrong++;
          btn.classList.add("is-shake");
          setTimeout(() => btn.classList.remove("is-shake"), 360);
          if (quizWrong >= 2) { quizHint = true; speakCard(d, d.items[quizTarget], false); draw(); }
        }
      }
    };

    activeCleanup = () => { alive = false; stopAuto(); container.onclick = null; };
    draw();
  }

  window.KIDPLUS_FLASHCARDS_PRO = { mount, cleanup };
})();
