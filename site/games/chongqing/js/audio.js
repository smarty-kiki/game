// 声音全部用 WebAudio 现算，不带任何音频文件：发动机、胎噪、风声、城市底噪、江水、轻轨过车、远处的喇叭。
export function makeAudio() {
  let ctx = null, N = null, muted = false, nextHorn = 3, hornBus = null;
  const noiseBuf = (c, brown) => {
    const b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    return b;
  };
  function start() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    const master = ctx.createGain(); master.gain.value = 0.8;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; master.connect(comp); comp.connect(ctx.destination);
    const white = noiseBuf(ctx, false), brown = noiseBuf(ctx, true);
    const src = (buf, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.start(); return s; };
    const filt = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const gain = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const chain = (...n) => { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 2]; };
    // 发动机：两个锯齿波 + 一个低八度方波，过低通；转速跟车速和挡位走
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), o3 = ctx.createOscillator(); o1.type = 'sawtooth'; o2.type = 'sawtooth'; o3.type = 'square';
    const eLP = filt('lowpass', 500, 1.2), eG = gain(0); const eMix = gain(0.33); o1.connect(eMix); o2.connect(eMix); o3.connect(eMix); chain(eMix, eLP, eG, master); o1.start(); o2.start(); o3.start();
    const eNoise = gain(0); chain(src(white, 0.6), filt('bandpass', 180, 0.8), eNoise, master);
    const roadG = gain(0), roadBP = filt('bandpass', 850, 0.5); chain(src(white), roadBP, roadG, master);
    const windG = gain(0); chain(src(white, 0.8), filt('lowpass', 420, 0.3), windG, master);
    const cityG = gain(0.0); chain(src(brown), filt('lowpass', 240, 0.5), cityG, master);
    const cityHi = gain(0.0); chain(src(white, 0.5), filt('bandpass', 1900, 0.3), cityHi, master);
    const riverG = gain(0); const riverBP = filt('bandpass', 650, 0.5); chain(src(white, 0.9), riverBP, riverG, master);
    // 轻轨：低频轰隆 + 电机啸叫 + 过轨缝的咔哒
    const trainG = gain(0); chain(src(brown, 1.4), filt('lowpass', 340, 0.6), trainG, master);
    const whine = ctx.createOscillator(); whine.type = 'sawtooth'; whine.frequency.value = 520; const whineG = gain(0); chain(whine, filt('bandpass', 900, 3), whineG, master); whine.start();
    const clackG = gain(0), lfo = ctx.createOscillator(), lfoG = gain(1); lfo.type = 'square'; lfo.frequency.value = 2.3; lfo.connect(lfoG); const clackAM = gain(0); lfoG.connect(clackAM.gain); chain(src(white, 1.2), filt('bandpass', 1400, 2), clackAM, clackG, master); lfo.start();
    const rainG = gain(0); chain(src(white, 1.3), filt('highpass', 1700, 0.3), filt('lowpass', 7500, 0.3), rainG, master);      // 雨声：一片沙沙的高频
    hornBus = gain(0.5); hornBus.connect(master);
    // 第八段：轮胎的尖叫（侧滑）、剐蹭（贴着墙和护栏滑）
    const skidG = gain(0), skidBP = filt('bandpass', 1250, 5); chain(src(white, 1.1), skidBP, filt('highpass', 700, 0.5), skidG, master);
    const scrG = gain(0); chain(src(white, 0.7), filt('bandpass', 2300, 0.8), scrG, master);
    const scrLo = gain(0); chain(src(brown, 2.2), filt('lowpass', 500, 0.6), scrLo, master);
    N = { skidG, skidBP, scrG, scrLo, white, master, rainG, o1, o2, o3, eLP, eG, eNoise, roadG, roadBP, windG, cityG, cityHi, riverG, trainG, whine, whineG, clackG };
  }
  function horn(night) {
    const t = ctx.currentTime, f = 380 + Math.random() * 120, g = ctx.createGain(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null, far = 0.02 + Math.random() * 0.05;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(far, t + 0.03); const n = Math.random() < 0.4 ? 2 : 1;
    for (let k = 0; k < n; k++) { g.gain.setValueAtTime(far, t + k * 0.32 + 0.03); g.gain.linearRampToValueAtTime(0.0001, t + k * 0.32 + 0.24); if (k + 1 < n) g.gain.linearRampToValueAtTime(far, t + (k + 1) * 0.32 + 0.03); }
    for (const m of [1, 1.26]) { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f * m; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1300; o.connect(lp); lp.connect(g); o.start(t); o.stop(t + n * 0.32 + 0.1); }
    if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; g.connect(pan); pan.connect(hornBus); } else g.connect(hornBus);
  }
  // 坐轻轨快进站时的提示音：两声「叮——咚」
  function chime(single=false) {
    if (!N || ctx.state !== 'running') return; const t = ctx.currentTime;
    (single ? [[988,0]] : [[784, 0], [587, 0.55]]).forEach(([f, d]) => { for (const [m, a] of [[1, 0.16], [2, 0.05], [3, 0.02]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * m; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(a, t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, t + d + 1.6); o.connect(g); g.connect(N.master); o.start(t + d); o.stop(t + d + 1.7); } });
  }
  return {
    // 撞上东西：一声闷响加一把碎噪声，撞得越重越响；撞灯杆带一点金属的余音。thunk：压上路沿。shift：换挡的一小下
    impact(j, kind) {
      if (!N || ctx.state !== 'running') return; const t = ctx.currentTime, a = Math.min(1, j / 10);
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.22); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.5 * a + 0.12, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.3); o.connect(g); g.connect(N.master); o.start(t); o.stop(t + 0.32);
      const n = ctx.createBufferSource(), ng = ctx.createGain(), lp = ctx.createBiquadFilter(); n.buffer = N.white; lp.type = 'lowpass'; lp.frequency.value = 900 + a * 2600; ng.gain.setValueAtTime(0.35 * a + 0.06, t); ng.gain.exponentialRampToValueAtTime(0.0005, t + 0.16 + a * 0.2); n.connect(lp); lp.connect(ng); ng.connect(N.master); n.start(t, Math.random() * 2, 0.5);
      if (kind === 'pole') for (const f of [512, 1370]) { const p = ctx.createOscillator(), pg = ctx.createGain(); p.type = 'triangle'; p.frequency.value = f * (0.96 + Math.random() * 0.08); pg.gain.setValueAtTime(0.05 * a + 0.015, t); pg.gain.exponentialRampToValueAtTime(0.0004, t + 0.7); p.connect(pg); pg.connect(N.master); p.start(t); p.stop(t + 0.72); }
    },
    footstep(level) {
      if(!N || ctx.state!=='running') return;
      const t=ctx.currentTime, src=ctx.createBufferSource(), lp=ctx.createBiquadFilter(), g=ctx.createGain();
      src.buffer=N.white; lp.type='lowpass'; lp.frequency.value=450+level*110;
      g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.068+level*0.027,t+0.009);
      g.gain.exponentialRampToValueAtTime(0.0001,t+0.11);
      src.connect(lp); lp.connect(g); g.connect(N.master); src.start(t,Math.random()); src.stop(t+0.12);
    },
    thunk(k = 1) { if (!N || ctx.state !== 'running') return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.1 + 0.16 * k, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.16); o.connect(g); g.connect(N.master); o.start(t); o.stop(t + 0.18); },
    shift() {},
    start, chime, get ctx() { return ctx; }, get master() { return N && N.master; },
    get muted() { return muted; },
    toggleMute() { muted = !muted; if (N) N.master.gain.value = muted ? 0 : 0.8; return muted; },
    // s: { v 车速(米/秒), throttle 0–1, riverNear 0–1, train 0–1（离最近的列车有多近）, night }
    update(s, simT) {
      if (!N || ctx.state !== 'running') return;
      const t = ctx.currentTime, set = (p, v, tc = 0.08) => p.setTargetAtTime(v, t, tc), v = Math.abs(s.v);
      const gear = Math.min(4, Math.floor(v / 10)), frac = (v - gear * 10) / 10, rpm = s.rpm !== undefined ? s.rpm : 0.22 + (gear === 0 ? frac * 0.75 : 0.35 + frac * 0.55) + s.throttle * 0.06, f = s.rpm !== undefined ? 30 + rpm * 128 : 34 + rpm * 96;      /* 第八段：转速由 js/drive.js 按挡位算好传进来（换挡时掉下去再爬上来） */
      set(N.skidG.gain, (s.skid || 0) * 0.085, 0.05); set(N.skidBP.frequency, 1050 + (s.skid || 0) * 500 + Math.min(v, 40) * 6, 0.1); set(N.scrG.gain, (s.scrape || 0) * 0.07, 0.04); set(N.scrLo.gain, (s.scrape || 0) * 0.5, 0.04);
      set(N.o1.frequency, f); set(N.o2.frequency, f * 1.503); set(N.o3.frequency, f * 0.5);
      set(N.eLP.frequency, 260 + rpm * 900 + s.throttle * 900); const dr = s.drive === false ? 0 : 1; set(N.eG.gain, (0.10 + s.throttle * 0.16 + rpm * 0.05) * dr * (s.shifting ? 0.55 : 1), s.shifting ? 0.04 : 0.12); set(N.eNoise.gain, (0.03 + s.throttle * 0.05) * dr, 0.3); set(N.rainG.gain, (s.rain || 0) * 0.11, 0.6);      /* dr：不在开车（无人机、坐轻轨、自动游览）时不出发动机声 */
      set(N.roadG.gain, Math.min(0.22, v * 0.008)); set(N.roadBP.frequency, 600 + v * 22); set(N.windG.gain, Math.min(0.3, v * v * 0.00028));
      set(N.cityG.gain, s.night ? 0.22 : 0.3, 0.5); set(N.cityHi.gain, s.night ? 0.006 : 0.012, 0.5); set(N.riverG.gain, s.riverNear * 0.06, 0.4);
      set(N.trainG.gain, s.train * 0.9, 0.15); set(N.whineG.gain, s.train * 0.10, 0.15); set(N.whine.frequency, 430 + s.train * 260, 0.3); set(N.clackG.gain, s.train * s.train * 0.5, 0.15);
      if (simT > nextHorn) { horn(s.night); nextHorn = simT + 4 + Math.random() * (s.night ? 22 : 12); }
    },
  };
}
