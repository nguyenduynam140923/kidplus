/* =====================================================================
   KIDPlus — BỘ NHẠC NỀN ĐA HÒA ÂM 4 KÊNH & ÂM THANH STUDIO (v8.0)
   - Master DynamicsCompressor giúp âm thanh ấm, trong trẻo, không bao giờ rè!
   - 4 kênh hòa âm thật: Giai điệu (Marimba/Koto/Steel-drum) + Hợp âm 3 nốt + Bass ấm + Bộ gõ nhẹ (Kick/Shaker/Woodblock)
   - Tiết tấu 32 bước (A + B) không lặp nhàm chán cho 5 không gian:
     1. gold_mine (Phiêu lưu mỏ vàng vui tươi)
     2. ocean_tropical (Đảo nhiệt đới đại dương trong trẻo)
     3. dojo_fruit (Võ đường ngũ cung sôi động)
     4. garden_pvz (Khu vườn tinh nghịch tươi sáng)
     5. space_epic (Ngân hà hùng tráng sôi nổi)
   ===================================================================== */
(function () {
  "use strict";

  let ac = null;
  let master = null;
  let bgmTimer = 0;
  let bgmRunning = false;
  let currentTheme = "";

  function getAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ac) {
      ac = new AC();
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.005;
      comp.release.value = 0.15;
      const gain = ac.createGain();
      gain.gain.value = 0.85;
      comp.connect(gain);
      gain.connect(ac.destination);
      master = comp;
    }
    if (ac.state === "suspended") ac.resume().catch(() => {});
    return ac;
  }

  function playPluck(freq, dur, vol, type, detuneCents) {
    const ctx = getAudio(); if (!ctx || !freq) return;
    const now = ctx.currentTime;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    o1.type = type || "triangle";
    o2.type = "sine";
    o1.frequency.setValueAtTime(freq, now);
    o2.frequency.setValueAtTime(freq * 2, now);
    if (detuneCents) o1.detune.setValueAtTime(detuneCents, now);

    flt.type = "lowpass";
    flt.frequency.setValueAtTime(Math.min(4200, freq * 5), now);
    flt.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.4), now + dur);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    const g2 = ctx.createGain();
    g2.gain.value = 0.22;

    o1.connect(flt);
    o2.connect(g2); g2.connect(flt);
    flt.connect(g); g.connect(master);

    o1.start(now); o2.start(now);
    o1.stop(now + dur + 0.03); o2.stop(now + dur + 0.03);
  }

  function playChordPad(freqs, dur, vol) {
    const ctx = getAudio(); if (!ctx || !freqs || !freqs.length) return;
    const now = ctx.currentTime;
    const flt = ctx.createBiquadFilter();
    flt.type = "lowpass"; flt.frequency.value = 1350;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    flt.connect(g); g.connect(master);
    freqs.forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now);
      o.connect(flt);
      o.start(now); o.stop(now + dur + 0.04);
    });
  }

  function playKick(vol) {
    const ctx = getAudio(); if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(132, now);
    o.frequency.exponentialRampToValueAtTime(46, now + 0.12);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    o.connect(g); g.connect(master);
    o.start(now); o.stop(now + 0.15);
  }

  function playShaker(vol) {
    const ctx = getAudio(); if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.045);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    const src = ctx.createBufferSource(); src.buffer = buf;
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 5200;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(hp); hp.connect(g); g.connect(master);
    src.start();
  }

  const N = {
    C3:130.8, D3:146.8, E3:164.8, F3:174.6, G3:196.0, A3:220.0, B3:246.9,
    C4:261.6, D4:293.7, E4:329.6, F4:349.2, G4:392.0, A4:440.0, B4:493.9,
    C5:523.3, D5:587.3, E5:659.3, F5:698.5, G5:784.0, A5:880.0, B5:987.8, C6:1046.5
  };

  const TRACKS = {
    ocean_tropical: {
      bpmMs: 205, wave: "sine",
      lead: [
        N.E5, 0, N.G5, N.A5, N.G5, 0, N.E5, N.D5, N.C5, 0, N.E5, N.G5, N.A5, 0, N.G5, 0,
        N.A5, 0, N.C6, N.A5, N.G5, 0, N.E5, N.G5, N.D5, N.E5, N.G5, N.E5, N.C5, 0, 0, 0
      ],
      bass: [
        N.C3, 0, 0, N.G3, N.C3, 0, N.G3, 0, N.F3, 0, 0, N.C4, N.F3, 0, N.C4, 0,
        N.A3, 0, 0, N.E3, N.G3, 0, N.D3, 0, N.G3, 0, N.D3, 0, N.C3, 0, N.G3, 0
      ],
      chords: [
        [N.C4, N.E4, N.G4], [N.F4, N.A4, N.C5], [N.A3, N.C4, N.E4], [N.G3, N.B3, N.D4]
      ]
    },
    gold_mine: {
      bpmMs: 185, wave: "triangle",
      lead: [
        N.C5, N.E5, N.G5, N.E5, N.A5, N.G5, N.E5, N.D5, N.C5, N.D5, N.E5, N.G5, N.E5, 0, N.D5, 0,
        N.G5, N.A5, N.G5, N.E5, N.F5, N.G5, N.F5, N.D5, N.E5, N.G5, N.A5, N.G5, N.C6, 0, 0, 0
      ],
      bass: [
        N.C3, 0, N.G3, 0, N.F3, 0, N.C4, 0, N.C3, 0, N.G3, 0, N.G3, 0, N.D3, 0,
        N.C3, 0, N.G3, 0, N.F3, 0, N.C4, 0, N.G3, 0, N.D3, 0, N.C3, 0, N.G3, 0
      ],
      chords: [
        [N.C4, N.E4, N.G4], [N.F4, N.A4, N.C5], [N.C4, N.E4, N.G4], [N.G3, N.B3, N.D4]
      ]
    },
    dojo_fruit: {
      bpmMs: 175, wave: "triangle",
      lead: [
        N.D5, 0, N.E5, N.G5, N.A5, 0, N.G5, N.E5, N.D5, N.E5, N.G5, N.A5, N.B5, 0, N.A5, 0,
        N.D5, N.G5, N.A5, N.B5, N.A5, N.G5, N.E5, N.D5, N.E5, 0, N.G5, N.E5, N.D5, 0, 0, 0
      ],
      bass: [
        N.D3, 0, N.A3, 0, N.D3, 0, N.A3, 0, N.G3, 0, N.D3, 0, N.A3, 0, N.E3, 0,
        N.D3, 0, N.A3, 0, N.G3, 0, N.D3, 0, N.A3, 0, N.E3, 0, N.D3, 0, N.A3, 0
      ],
      chords: [
        [N.D4, N.A4, N.D5], [N.G4, N.B4, N.D5], [N.A3, N.E4, N.A4], [N.D4, N.G4, N.A4]
      ]
    },
    garden_pvz: {
      bpmMs: 195, wave: "sine",
      lead: [
        N.C5, 0, N.E5, N.G5, 0, N.A5, N.G5, N.E5, N.F5, 0, N.A5, N.G5, 0, N.E5, N.D5, 0,
        N.E5, N.G5, N.C6, 0, N.B5, N.A5, N.G5, N.E5, N.D5, N.F5, N.A5, N.G5, N.C5, 0, 0, 0
      ],
      bass: [
        N.C3, 0, N.G3, 0, N.A3, 0, N.E3, 0, N.F3, 0, N.C4, 0, N.G3, 0, N.D3, 0,
        N.C3, 0, N.G3, 0, N.F3, 0, N.C4, 0, N.G3, 0, N.D3, 0, N.C3, 0, N.G3, 0
      ],
      chords: [
        [N.C4, N.E4, N.G4], [N.A3, N.C4, N.E4], [N.F4, N.A4, N.C5], [N.G3, N.B3, N.D4]
      ]
    },
    space_epic: {
      bpmMs: 165, wave: "triangle",
      lead: [
        N.A4, N.C5, N.E5, 0, N.G5, N.E5, N.C5, N.E5, N.F5, N.A5, N.G5, 0, N.E5, N.D5, N.C5, 0,
        N.A4, N.E5, N.A5, 0, N.G5, N.F5, N.E5, N.C5, N.D5, N.F5, N.E5, N.G5, N.A5, 0, 0, 0
      ],
      bass: [
        N.A3, 0, N.A3, 0, N.G3, 0, N.G3, 0, N.F3, 0, N.F3, 0, N.E3, 0, N.E3, 0,
        N.A3, 0, N.A3, 0, N.F3, 0, N.F3, 0, N.G3, 0, N.E3, 0, N.A3, 0, N.E3, 0
      ],
      chords: [
        [N.A3, N.C4, N.E4], [N.F3, N.A3, N.C4], [N.G3, N.B3, N.D4], [N.E3, N.G3, N.B3]
      ]
    },
    mario_kingdom: {
      bpmMs: 158, wave: "triangle",
      lead: [
        N.E5, N.E5, 0, N.E5, 0, N.C5, N.E5, 0, N.G5, 0, 0, 0, N.G4, 0, 0, 0,
        N.C5, 0, N.G4, 0, N.E4, 0, N.A4, N.B4, N.A4, N.G4, N.E5, N.G5, N.A5, N.F5, N.G5, 0
      ],
      bass: [
        N.C3, 0, N.G3, 0, N.C3, 0, N.G3, 0, N.G3, 0, N.D3, 0, N.G3, 0, N.B3, 0,
        N.C3, 0, N.G3, 0, N.A3, 0, N.F3, 0, N.F3, 0, N.C4, 0, N.G3, 0, N.C3, 0
      ],
      chords: [
        [N.C4, N.E4, N.G4], [N.G3, N.B3, N.D4], [N.A3, N.C4, N.E4], [N.F4, N.A4, N.C5]
      ]
    }
  };

  function stop() {
    bgmRunning = false;
    clearTimeout(bgmTimer);
  }

  function start(themeKey, helpers, isBgmOnFn) {
    stop();
    if (isBgmOnFn && !isBgmOnFn()) return;
    if (helpers && helpers.soundOn && !helpers.soundOn()) return;
    const tr = TRACKS[themeKey] || TRACKS.ocean_tropical;
    currentTheme = themeKey;
    bgmRunning = true;
    let step = 0;

    function tick() {
      if (!bgmRunning) return;
      if ((isBgmOnFn && !isBgmOnFn()) || (helpers && helpers.soundOn && !helpers.soundOn())) { stop(); return; }
      const ctx = getAudio();
      if (ctx && ctx.state === "running") {
        const i = step % 32;
        if (tr.lead[i]) playPluck(tr.lead[i], 0.26, 0.085, tr.wave, 4);
        if (tr.bass[i]) playPluck(tr.bass[i], 0.3, 0.11, "sine", 0);
        if (i % 8 === 0) playChordPad(tr.chords[(i / 8) % tr.chords.length], 1.15, 0.042);
        if (i % 4 === 0) playKick(0.11);
        if (i % 2 === 1) playShaker(0.032);
      }
      step += 1;
      bgmTimer = setTimeout(tick, tr.bpmMs);
    }
    tick();
  }

  function sfxFanfare(on) {
    if (!on) return;
    [N.C5, N.E5, N.G5, N.C6].forEach((f, idx) => setTimeout(() => playPluck(f, 0.34, 0.14, "triangle", 5), idx * 75));
  }

  function sfxSunCollect(on) {
    if (!on) return;
    [N.C5, N.E5, N.G5, N.C6].forEach((f, idx) => setTimeout(() => playPluck(f, 0.18, 0.09, "sine", 3), idx * 42));
  }

  function sfxArmorPop(on) {
    if (!on) return;
    playPluck(420, 0.11, 0.13, "triangle", 14);
    setTimeout(() => playPluck(680, 0.09, 0.1, "sine", -8), 55);
  }

  function sfxCritSlice(on) {
    if (!on) return;
    playPluck(1174, 0.14, 0.14, "triangle", 9);
    setTimeout(() => playPluck(1568, 0.18, 0.12, "sine", -6), 45);
  }

  function sfxSplash(on) {
    if (!on) return;
    playShaker(0.11);
    playPluck(320, 0.12, 0.09, "sine", 0);
    setTimeout(() => playPluck(540, 0.1, 0.08, "sine", 4), 55);
  }

  function sfxDash(on) {
    if (!on) return;
    playShaker(0.08);
    playPluck(460, 0.14, 0.1, "triangle", 6);
  }

  window.KIDPLUS_ARCADE_AUDIO = {
    start, stop, playPluck, playChordPad, playKick, playShaker,
    sfxFanfare, sfxSunCollect, sfxArmorPop, sfxCritSlice, sfxSplash, sfxDash,
    getTheme: () => currentTheme
  };
})();
