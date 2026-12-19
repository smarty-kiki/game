(function (FF) {
  'use strict';

  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let noiseBuffer = null;

  let muted = false;
  let musicMode = 'none'; // 'none' | 'meadow' | 'boss'
  let musicTimer = null;
  let stepIndex = 0;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.7;
      masterGain.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.gain.value = 0.22;
      musicGain.connect(masterGain);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.42;
      sfxGain.connect(masterGain);

      // Reusable 0.5s white noise buffer for cartoon drums & whooshes
      const length = Math.floor(ctx.sampleRate * 0.5);
      noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function unlock() {
    ensureContext();
  }

  function setMuted(flag) {
    muted = !!flag;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : 0.7, ctx.currentTime, 0.02);
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    return setMuted(!muted);
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function playTone(freq, start, dur, type, vol, dest, slideToFreq) {
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, slideToFreq), start + dur);
    }
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + Math.min(0.015, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(dest || sfxGain);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  function playNoise(start, dur, filterFreq, filterType, vol, dest) {
    if (!ctx || !noiseBuffer || muted) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType || 'bandpass';
    filter.frequency.setValueAtTime(filterFreq || 1800, start);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(dest || sfxGain);
    src.start(start);
    src.stop(start + dur + 0.02);
  }

  // Cheerful 1930s ragtime-swing stage & boss loops (MIDI notes, 0 = rest)
  const MEADOW_BASS = [
    48, 0, 52, 0, 55, 0, 57, 0,
    53, 0, 57, 0, 60, 0, 55, 0,
    48, 0, 52, 0, 55, 0, 58, 0,
    57, 0, 55, 0, 50, 0, 55, 0
  ];
  const MEADOW_LEAD = [
    72, 0, 76, 79, 0, 76, 74, 0,
    72, 74, 76, 0, 79, 0, 76, 0,
    81, 0, 79, 76, 0, 74, 72, 0,
    74, 76, 79, 0, 74, 0, 72, 0
  ];

  const BOSS_BASS = [
    45, 0, 48, 0, 52, 0, 51, 0,
    45, 0, 52, 0, 55, 0, 53, 0,
    50, 0, 53, 0, 57, 0, 56, 0,
    52, 0, 56, 0, 59, 0, 52, 0
  ];
  const BOSS_LEAD = [
    69, 72, 76, 0, 75, 76, 79, 0,
    76, 0, 72, 75, 76, 0, 69, 0,
    74, 77, 81, 0, 80, 77, 76, 0,
    75, 76, 79, 76, 75, 0, 72, 0
  ];

  const DRAGON_BASS = [
    43, 0, 46, 0, 50, 0, 53, 0,
    43, 0, 50, 0, 55, 0, 50, 0,
    48, 0, 51, 0, 55, 0, 58, 0,
    50, 0, 54, 0, 57, 0, 50, 0
  ];
  const DRAGON_LEAD = [
    67, 70, 74, 0, 77, 74, 70, 0,
    79, 0, 77, 74, 73, 74, 70, 0,
    72, 75, 79, 0, 82, 79, 75, 0,
    78, 79, 81, 79, 78, 0, 74, 0
  ];

  function startMusic(mode) {
    if (musicMode === mode && musicTimer) return;
    stopMusic();
    musicMode = mode;
    if (mode === 'none') return;

    const stepMs = mode === 'dragon' ? 138 : (mode === 'boss' ? 148 : 172);
    stepIndex = 0;

    musicTimer = window.setInterval(() => {
      if (!ctx || ctx.state !== 'running' || muted || musicMode === 'none') return;
      const now = ctx.currentTime + 0.01;
      const bassArr = musicMode === 'dragon' ? DRAGON_BASS : (musicMode === 'boss' ? BOSS_BASS : MEADOW_BASS);
      const leadArr = musicMode === 'dragon' ? DRAGON_LEAD : (musicMode === 'boss' ? BOSS_LEAD : MEADOW_LEAD);
      const i = stepIndex % bassArr.length;

      // Subtle ragtime swing delay on odd steps
      const swing = i % 2 === 1 ? 0.022 : 0;
      const t = now + swing;

      const bassNote = bassArr[i];
      if (bassNote > 0) {
        playTone(midiToFreq(bassNote), t, 0.16, 'triangle', 0.42, musicGain);
      }

      const leadNote = leadArr[i];
      if (leadNote > 0) {
        playTone(
          midiToFreq(leadNote),
          t,
          0.13,
          musicMode === 'meadow' ? 'square' : 'sawtooth',
          musicMode === 'meadow' ? 0.11 : 0.12,
          musicGain
        );
      }

      // Light brushed cartoon rhythm
      if (i % 4 === 2) {
        playNoise(t, 0.055, 3200, 'highpass', 0.14, musicGain);
      } else if (i % 2 === 0) {
        playNoise(t, 0.03, 6200, 'highpass', 0.06, musicGain);
      }

      stepIndex++;
    }, stepMs);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    musicMode = 'none';
  }

  // --- Cartoon Sound Effects ---
  function shoot() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(540 + Math.random() * 80, t, 0.065, 'square', 0.14, sfxGain, 210);
  }

  function superBlast() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(220, t, 0.36, 'sawtooth', 0.28, sfxGain, 880);
    playTone(440, t + 0.05, 0.34, 'triangle', 0.28, sfxGain, 110);
    playNoise(t, 0.35, 900, 'bandpass', 0.26, sfxGain);
  }

  function jump() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(240, t, 0.14, 'triangle', 0.28, sfxGain, 560);
  }

  function dash() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playNoise(t, 0.15, 1600, 'bandpass', 0.28, sfxGain);
    playTone(420, t, 0.1, 'sine', 0.14, sfxGain, 170);
  }

  function parry() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(660, t, 0.12, 'triangle', 0.34, sfxGain, 990);
    playTone(1046, t + 0.04, 0.2, 'sine', 0.3, sfxGain, 1318);
  }

  function hitEnemy() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(190 + Math.random() * 40, t, 0.055, 'triangle', 0.2, sfxGain, 95);
  }

  function popEnemy() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(280, t, 0.12, 'sine', 0.28, sfxGain, 640);
    playNoise(t + 0.02, 0.08, 2200, 'bandpass', 0.2, sfxGain);
  }

  function coin() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(987, t, 0.08, 'triangle', 0.26, sfxGain);
    playTone(1318, t + 0.07, 0.16, 'triangle', 0.26, sfxGain);
  }

  function heal() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    [523, 659, 784, 1046].forEach((f, idx) => {
      playTone(f, t + idx * 0.065, 0.16, 'triangle', 0.26, sfxGain);
    });
  }

  function checkpoint() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    [523, 659, 784, 659, 1046].forEach((f, idx) => {
      playTone(f, t + idx * 0.075, 0.15, 'square', 0.16, sfxGain);
    });
  }

  function playerHurt() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(230, t, 0.22, 'sawtooth', 0.26, sfxGain, 90);
    playNoise(t, 0.14, 600, 'lowpass', 0.22, sfxGain);
  }

  function bossWarning() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(160, t, 0.18, 'triangle', 0.22, sfxGain, 260);
  }

  function readyWallop() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    [392, 523, 659, 784].forEach((f, idx) => {
      playTone(f, t + idx * 0.09, 0.22, 'sawtooth', 0.18, sfxGain);
    });
  }

  function knockout() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    // Boxing bell ding-ding-ding + victory brass
    [0, 0.16, 0.32].forEach((dt) => {
      playTone(1396, t + dt, 0.24, 'sine', 0.3, sfxGain);
      playTone(2093, t + dt, 0.16, 'triangle', 0.18, sfxGain);
    });
    [523, 659, 784, 1046].forEach((f, idx) => {
      playTone(f, t + 0.55 + idx * 0.11, 0.32, 'triangle', 0.26, sfxGain);
    });
  }

  function gameOver() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    [392, 370, 349, 311].forEach((f, idx) => {
      playTone(f, t + idx * 0.22, idx === 3 ? 0.45 : 0.2, 'sawtooth', 0.18, sfxGain, idx === 3 ? 280 : undefined);
    });
  }

  // --- Stage 2: Cloud Dragon Sound Effects ---
  function dragonRoar() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(165, t, 0.48, 'sawtooth', 0.26, sfxGain, 68);
    playTone(245, t + 0.03, 0.42, 'triangle', 0.22, sfxGain, 92);
    playNoise(t, 0.46, 520, 'bandpass', 0.3, sfxGain);
  }

  function tailSwing() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playNoise(t, 0.24, 1100, 'bandpass', 0.3, sfxGain);
    playTone(340, t, 0.18, 'triangle', 0.24, sfxGain, 95);
    playNoise(t + 0.12, 0.07, 2800, 'highpass', 0.2, sfxGain);
  }

  function fireSpit() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playNoise(t, 0.17, 1700, 'bandpass', 0.26, sfxGain);
    playTone(460, t, 0.13, 'sawtooth', 0.18, sfxGain, 140);
    playTone(720, t + 0.02, 0.08, 'triangle', 0.14, sfxGain, 320);
  }

  function cloudBounce() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(270, t, 0.11, 'sine', 0.22, sfxGain, 430);
    playNoise(t, 0.06, 3600, 'highpass', 0.1, sfxGain);
  }

  function screenLagHurt() {
    if (!ensureContext()) return;
    const t = ctx.currentTime;
    playTone(340, t, 0.12, 'square', 0.2, sfxGain, 175);
    playTone(230, t + 0.11, 0.2, 'sawtooth', 0.24, sfxGain, 95);
    playNoise(t, 0.14, 520, 'lowpass', 0.22, sfxGain);
  }

  FF.Audio = {
    unlock,
    setMuted,
    isMuted,
    toggleMute,
    startMusic,
    stopMusic,
    shoot,
    superBlast,
    jump,
    dash,
    parry,
    hitEnemy,
    popEnemy,
    coin,
    heal,
    checkpoint,
    playerHurt,
    bossWarning,
    readyWallop,
    knockout,
    gameOver,
    dragonRoar,
    tailSwing,
    fireSpit,
    cloudBounce,
    screenLagHurt
  };
})(window.FlowerFury = window.FlowerFury || {});
