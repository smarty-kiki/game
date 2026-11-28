// Everything you hear is made here, in the browser: no samples, no downloads.
// One graph: music and effects each have a bus, both feed a generated hall reverb, a compressor holds the sum.
// Music is a step sequencer in D minor with one "song" per mood; changing mood cross-fades to a fresh layer.
// Effects speak the same two languages as the particles: water for DeepSeek, light for Claude.
const N = (midi) => 440 * 2 ** ((midi - 69) / 12);
const rnd = (a, b) => a + Math.random() * (b - a);

// ---------------------------------------------------------------- songs: (audio, step, time, out) every sixteenth
const CALM = [[50, 57, 64, 65], [45, 52, 55, 60], [46, 53, 57, 62], [48, 55, 62, 64]];   // Dm9, Am7, Bbmaj7, Cadd9
const MOTIF = [62, 69, 74, 77, 76, 69, 64, 67];                                           // the prologue's eight notes
function calm(a, step, t, out, tale = false) {
  const bar = (step >> 4) % 4, s = step & 15, sixteenth = 60 / 66 / 4, chord = CALM[bar];
  if (s === 0) { a.pad(out, t, sixteenth * 16, chord, 0.06, 900); a.ping(out, N(chord[0] - 12), t, sixteenth * 15, 0.16); }
  if (tale) { if (s % 4 === 0) a.bell(out, N(MOTIF[(bar * 4 + s / 4) % 8]), t, 2.6, 0.1); }
  else { const i = [0, -1, -1, -1, -1, -1, 2, -1, -1, -1, 3, -1, -1, -1, 1, -1][s]; if (i >= 0) a.bell(out, N(chord[i] + 12), t, 2.8, 0.075); }
}
calm.bpm = 66;
const tale = (a, step, t, out) => calm(a, step, t, out, true); tale.bpm = 66;

function lost(a, step, t, out) {
  const s = step & 31, sixteenth = 60 / 50 / 4;
  if (s === 0) { a.pad(out, t, sixteenth * 32, [38, 45, 50, 53], 0.065, 420); a.ping(out, N(26), t, sixteenth * 30, 0.18); }
  const n = { 4: 77, 12: 76, 20: 74 }[s]; if (n) a.bell(out, N(n), t, 3.2, 0.065);
}
lost.bpm = 50;

// chords for the fight: [bass root, three upper tones]
const Dm = [38, 62, 65, 69], Bb = [34, 62, 65, 70], C = [36, 60, 64, 67], A = [33, 61, 64, 69], Gm = [31, 62, 67, 70];
const DUEL = [Dm, Dm, Bb, C, Dm, Dm, Bb, A];
const DUEL_LEAD = [[74, 0, 69, 0], [77, 0, 76, 74], [74, 0, 77, 0], [76, 0, 79, 76], [81, 0, 77, 0], [74, 0, 76, 77], [79, 77, 74, 0], [76, 0, 73, 0]];
const STORM = [Dm, Bb, Gm, A, Dm, Bb, C, A];
const STORM_LEAD = [[74, 77, 81, 0], [82, 0, 81, 77], [79, 0, 82, 81], [81, 0, 85, 0], [86, 0, 81, 77], [74, 77, 82, 0], [84, 0, 79, 76], [76, 0, 81, 85]];
function lead(a, line, s, t, out, sixteenth, vol, octave = 0) {
  if (s % 4) return; const beat = s / 4, n = line[beat]; if (!n) return;
  let len = 1; while (beat + len < 4 && !line[beat + len]) len++;
  a.lead(out, t, n + octave, sixteenth * 4 * len, vol);
}
function duel(a, step, t, out) {
  const barN = step >> 4, bar = barN % 8, s = step & 15, x = 60 / 116 / 4, ch = DUEL[bar];
  if (s === 0) a.pad(out, t, x * 16, [ch[1] - 12, ch[2] - 12, ch[3] - 12], 0.022, 1000);
  if (s % 4 !== 1) a.bass(out, t, ch[0] + (s === 6 || s === 14 ? 12 : s === 11 ? 7 : 0), x * 1.6, 0.16);
  if ([0, 3, 6, 8, 11].includes(s)) a.kick(out, t, s === 0 || s === 8 ? 0.5 : 0.32);
  if (s === 4 || s === 12) a.snare(out, t, 0.13);
  if (s % 4 === 2) a.hat(out, t, 0.045);
  if (bar % 4 === 3 && s >= 13) a.tom(out, t, 150 - (s - 13) * 28, 0.34);
  if ([0, 3, 6, 8, 11, 14].includes(s)) a.pluck(out, t, ch[1 + (s % 3)] + 12, 0.045, 0.32);
  if (barN >= 4 && (barN >> 3) % 3 !== 2) lead(a, DUEL_LEAD[bar], s, t, out, x, 0.042);
}
duel.bpm = 116;
function storm(a, step, t, out) {
  const barN = step >> 4, bar = barN % 8, s = step & 15, x = 60 / 132 / 4, ch = STORM[bar];
  if (s === 0) { a.pad(out, t, x * 16, [ch[1] - 12, ch[2] - 12, ch[3] - 12, ch[1]], 0.024, 1700); if (bar === 0) a.wash(out, t, 0.004, 1.8, 0.07, { type: 'highpass', f: 5200 }); }
  a.bass(out, t, ch[0] + (s % 4 === 2 ? 12 : 0), x * 1.2, s % 4 === 0 ? 0.17 : 0.12);
  if (s % 4 === 0 || s === 14) a.kick(out, t, s === 14 ? 0.3 : 0.52);
  if (s === 4 || s === 12) a.snare(out, t, 0.2);
  if (s % 2 === 0) a.hat(out, t, s % 4 === 2 ? 0.06 : 0.035, s % 4 === 2 ? 0.09 : 0.035);
  if (bar % 2 === 1 && s >= 12) a.tom(out, t, 170 - (s - 12) * 26, 0.34);
  a.pluck(out, t, ch[1 + [0, 1, 2, 1][s % 4]] + (s % 8 < 4 ? 12 : 24), 0.035, 0.22);
  lead(a, STORM_LEAD[bar], s, t, out, x, 0.04); lead(a, STORM_LEAD[bar], s, t, out, x, 0.02, -12);
}
storm.bpm = 132;
const SONGS = { calm, tale, lost, duel, storm };

export class Audio {
  constructor() { this.enabled = true; this.ctx = null; this.state = 'off'; this.step = 0; this.next = 0; this.layer = null; }

  /** Call from a user gesture (and before any sound). Returns false when sound is off. */
  start() {
    if (!this.enabled) return false;
    if (!this.ctx) { this.build(); this.swap(); }
    if (this.ctx.state !== 'running') this.ctx.resume();
    return true;
  }
  setEnabled(on) { this.enabled = on; if (!on) this.ctx?.suspend(); else this.start(); }
  build(ctx = new AudioContext()) {
    const c = this.ctx = ctx;
    const out = c.createDynamicsCompressor(); out.threshold.value = -12; out.knee.value = 8; out.ratio.value = 8; out.attack.value = 0.002; out.release.value = 0.2;
    const post = c.createGain(); post.gain.value = 0.7; out.connect(post); post.connect(c.destination);
    const gain = (v, to) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    this.master = gain(1, out);
    this.musicLP = c.createBiquadFilter(); this.musicLP.type = 'lowpass'; this.musicLP.frequency.value = 18000; this.musicLP.connect(this.master);
    this.musicBus = gain(0.42, this.musicLP);
    this.sfx = gain(2.2, this.master);
    // the hall: three seconds of darkening noise
    const len = Math.floor(c.sampleRate * 3), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let low = 0; for (let i = 0; i < len; i++) { const k = i / len; low += ((Math.random() * 2 - 1) - low) * (0.55 - 0.45 * k); d[i] = low * (1 - k) ** 2.4; } }
    this.verb = c.createConvolver(); this.verb.buffer = ir; this.verb.connect(gain(0.55, this.master));
    this.musicBus.connect(gain(0.3, this.verb)); this.sfx.connect(gain(0.16, this.verb));
    this.far = gain(1, this.sfx); this.far.connect(gain(0.9, this.verb));        // for sounds that should ring in the hall
    const nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; this.noise = nb;
  }

  // ------------------------------------------------------------ music
  music(state) { if (state === this.state) return; this.state = state; if (this.ctx) this.swap(); }
  swap() {
    const c = this.ctx, t = c.currentTime, quick = this.state === 'storm' || this.state === 'hush';
    if (this.layer) { const old = this.layer; old.gain.cancelScheduledValues(t); old.gain.setTargetAtTime(0, t, quick ? 0.09 : 0.45); setTimeout(() => old.disconnect(), 5000); }
    this.layer = c.createGain(); this.layer.gain.setValueAtTime(0, t); this.layer.gain.linearRampToValueAtTime(1, t + (quick ? 0.03 : 1.2)); this.layer.connect(this.musicBus);
    this.step = 0; this.next = t + 0.06;
  }
  /** Every frame: schedule the sixteenths that fall in the next fifth of a second. */
  update() {
    const c = this.ctx; if (!c || !this.enabled || c.state !== 'running') return;
    const song = SONGS[this.state]; if (!song) return;
    if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05;
    this.schedule(c.currentTime + 0.2);
  }
  schedule(until) { const song = SONGS[this.state]; while (song && this.next < until) { song(this, this.step, this.next, this.layer); this.next += 60 / song.bpm / 4; this.step++; } }
  /** Behind glass (pause). */
  muffle(on) { if (!this.ctx || on === this.muffled) return; this.muffled = on; this.musicLP.frequency.setTargetAtTime(on ? 420 : 18000, this.ctx.currentTime, 0.12); }
  duck(to, seconds) { const g = this.musicBus.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(0.42 * to, t, 0.012); g.setTargetAtTime(0.42, t + seconds, 0.3); }

  // ------------------------------------------------------------ building blocks
  env(dest, t, attack, hold, release, peak) {
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.setValueAtTime(peak, t + attack + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release); g.connect(dest); return g;
  }
  osc(dest, type, f, t, stop, f2 = 0, glide = 0, detune = 0) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + glide);
    o.detune.value = detune; o.connect(dest); o.start(t); o.stop(stop); return o;
  }
  hiss(dest, t, dur, { type = 'bandpass', f = 1000, f2 = 0, q = 1 } = {}) {
    const c = this.ctx, s = c.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = q;
    s.connect(fl); fl.connect(dest); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }
  ping(dest, f, t, dur, vol, type = 'sine', f2 = 0) { this.osc(this.env(dest, t, 0.004, 0, dur, vol), type, f, t, t + dur + 0.05, f2, dur); }
  bell(dest, f, t, dur, vol) { this.ping(dest, f, t, dur, vol); this.ping(dest, f * 2, t, dur * 0.6, vol * 0.32); this.ping(dest, f * 3.01, t, dur * 0.35, vol * 0.16); }
  wash(dest, t, attack, release, vol, opts) { this.hiss(this.env(dest, t, attack, 0, release, vol), t, attack + release, opts); }
  thump(dest, t, f, f2, dur, vol) { this.osc(this.env(dest, t, 0.002, 0, dur, vol), 'sine', f, t, t + dur + 0.05, f2, dur * 0.6); }
  // instruments
  pad(out, t, dur, notes, vol, cutoff) {
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff; f.connect(this.env(out, t, dur * 0.3, dur * 0.4, dur * 0.6, vol));
    for (const n of notes) for (const d of [-8, 8]) this.osc(f, 'sawtooth', N(n), t, t + dur * 1.3 + 0.1, 0, 0, d);
  }
  bass(out, t, n, dur, vol) {
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1100, t); f.frequency.exponentialRampToValueAtTime(160, t + dur);
    const g = this.env(out, t, 0.004, dur * 0.4, dur * 0.6, vol); f.connect(g);
    this.osc(f, 'sawtooth', N(n), t, t + dur + 0.05); this.osc(g, 'sine', N(n), t, t + dur + 0.05);
  }
  pluck(out, t, n, vol, dur) { this.ping(out, N(n), t, dur, vol, 'triangle'); }
  lead(out, t, n, dur, vol) {
    const c = this.ctx, f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400; f.connect(this.env(out, t, 0.035, dur * 0.65, dur * 0.5, vol));
    const lfo = c.createOscillator(), depth = c.createGain(); lfo.frequency.value = 5.4; depth.gain.setValueAtTime(0, t); depth.gain.linearRampToValueAtTime(9, t + dur * 0.6); lfo.connect(depth); lfo.start(t); lfo.stop(t + dur * 1.2 + 0.1);
    for (const [type, d] of [['sawtooth', -6], ['square', 6]]) depth.connect(this.osc(f, type, N(n), t, t + dur * 1.2 + 0.1, 0, 0, d).detune);
  }
  kick(out, t, vol) { this.thump(out, t, 125, 42, 0.26, vol); this.wash(out, t, 0.001, 0.03, vol * 0.2, { type: 'lowpass', f: 900 }); }
  snare(out, t, vol) { this.wash(out, t, 0.001, 0.15, vol, { f: 1900, q: 0.7 }); this.thump(out, t, 210, 150, 0.08, vol * 0.5); }
  hat(out, t, vol, len = 0.04) { this.wash(out, t, 0.001, len, vol, { type: 'highpass', f: 7500 }); }
  tom(out, t, f, vol) { this.thump(out, t, f, f * 0.55, 0.3, vol); }

  // ------------------------------------------------------------ effects
  ui(kind) {
    if (kind === 'hover' && this.ctx?.state !== 'running') return;
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.sfx;
    if (kind === 'hover') this.ping(o, 2100, t, 0.05, 0.035);
    else if (kind === 'tab') { this.ping(o, 1320, t, 0.1, 0.11); this.ping(o, 1980, t, 0.06, 0.04); }
    else if (kind === 'back') { this.bell(o, N(76), t, 0.35, 0.08); this.bell(o, N(69), t + 0.08, 0.6, 0.08); }
    else { this.bell(this.far, N(74), t, 0.5, 0.08); this.bell(this.far, N(81), t + 0.09, 1.1, 0.08); this.thump(o, t, 110, 60, 0.18, 0.12); }
  }
  /** A weapon moving through air. weight 0..2 */
  swing(id, weight = 0) {
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.sfx;
    if (id === 'deepseek') { this.wash(o, t, 0.03, 0.17 + 0.05 * weight, 0.42 + 0.1 * weight, { f: rnd(450, 650), f2: 2700, q: 1.2 }); this.wash(o, t + 0.03, 0.02, 0.12, 0.1, { type: 'highpass', f: 5200 }); }
    else { this.wash(o, t, 0.02, 0.2, 0.22, { f: 900, f2: 3300, q: 2 }); this.bell(o, N(86 + [0, 3, 7][weight]), t, 0.4, 0.075); this.ping(o, 1500, t, 0.15, 0.08, 'triangle', 520); }
  }
  /** Gathering before a skill. */
  cast(id) {
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.far;
    if (id === 'deepseek') { const g = this.env(o, t, 0.12, 0.25, 0.55, 0.07); const v = this.osc(g, 'sine', 340, t, t + 1, 165, 0.85); const l = this.osc(this.ctx.createGain(), 'sine', 6, t, t + 1); const d = this.ctx.createGain(); d.gain.value = 14; l.connect(d); d.connect(v.detune); this.wash(this.sfx, t, 0.3, 0.3, 0.08, { f: 300, f2: 1400, q: 1 }); }
    else { [0, 4, 7, 12, 16].forEach((n, i) => this.bell(o, N(74 + n), t + i * 0.07, 0.5, 0.035)); this.wash(this.sfx, t, 0.35, 0.15, 0.05, { type: 'highpass', f: 3000 }); }
  }
  /** A blow landing. weight 0 light, 1 heavy, 2 fatal. */
  hit(style, weight = 0, blocked = false, hurt = false) {
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.sfx, w = weight, v = [0.8, 1, 1.1][w];
    if (blocked) { for (const f of [523, 1245, 1870, 2710]) this.ping(o, f * rnd(0.99, 1.01), t, 0.24, 0.09, 'triangle'); this.wash(o, t, 0.001, 0.07, 0.18, { type: 'highpass', f: 3000 }); this.thump(o, t, 180, 90, 0.1, 0.3); return; }
    this.thump(o, t, [170, 150, 120][w], [60, 48, 32][w], [0.16, 0.28, 0.6][w], 0.6 * v);
    this.wash(o, t, 0.001, [0.07, 0.11, 0.2][w], 0.4 * v, { type: 'lowpass', f: [2600, 2000, 1500][w], f2: 300 });
    if (style === 'water') { this.wash(o, t, 0.004, 0.3 + 0.2 * w, 0.2 * v, { f: 3400, f2: 600, q: 0.8 }); this.ping(o, 320, t + 0.03, 0.09, 0.07 * v, 'sine', 980); if (w) this.ping(o, 240, t + 0.1, 0.12, 0.05, 'sine', 760); }
    else { const p = rnd(0.97, 1.03); this.ping(o, 1320 * p, t, 0.3, 0.06 * v, 'triangle'); this.ping(o, 1975 * p, t, 0.22, 0.04 * v, 'triangle'); this.wash(o, t, 0.001, 0.16 + 0.1 * w, 0.13 * v, { type: 'highpass', f: 4500 }); }
    if (hurt) this.thump(o, t, 90, 40, 0.3, 0.4);
    if (w === 2) { this.thump(this.far, t, 70, 26, 1.4, 0.4); this.wash(this.far, t, 0.01, 1.6, 0.14, { type: 'lowpass', f: 1200, f2: 120 }); }
    if (w) this.duck(0.45, w === 2 ? 1.2 : 0.25);
  }
  dodge(v = 1) { if (!this.start()) return; this.wash(this.sfx, this.ctx.currentTime, 0.05, 0.2, 0.3 * v, { f: 350, f2: 1900, q: 0.9 }); }
  perfect() {
    if (!this.start()) return; const t = this.ctx.currentTime;
    this.bell(this.far, N(93), t, 1.4, 0.07); this.bell(this.far, N(88), t + 0.05, 1.4, 0.05);
    this.wash(this.sfx, t, 0.01, 0.6, 0.11, { type: 'lowpass', f: 5000, f2: 200 }); this.thump(this.sfx, t, 90, 45, 0.4, 0.3); this.duck(0.3, 0.5);
  }
  heal() { if (!this.start()) return; const t = this.ctx.currentTime; [74, 78, 81, 86].forEach((n, i) => this.bell(this.far, N(n), t + i * 0.09, 0.8, 0.045)); }
  /** A circle appears on the floor. */
  warn(id) { if (!this.start()) return; const t = this.ctx.currentTime, f = id === 'claude' ? 880 : 440; this.ping(this.sfx, f, t, 0.12, 0.035, 'triangle'); this.ping(this.sfx, f * 1.335, t + 0.1, 0.2, 0.035, 'triangle'); }
  /** ...and goes off. */
  boom(id) {
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.sfx;
    this.thump(o, t, 110, 34, 0.5, 0.55); this.wash(o, t, 0.002, 0.45, 0.28, { type: 'lowpass', f: 1800, f2: 150 });
    if (id === 'claude') { this.wash(o, t, 0.002, 0.5, 0.1, { type: 'highpass', f: 3500 }); this.bell(this.far, N(81), t, 0.6, 0.035); } else this.wash(o, t, 0.01, 0.7, 0.18, { f: 2500, f2: 400, q: 0.6 });
  }
  /** The duel begins. */
  gong() { if (!this.start()) return; const t = this.ctx.currentTime; for (const [f, v] of [[98, 0.16], [147.5, 0.1], [196.7, 0.08], [263, 0.055], [392, 0.03]]) this.ping(this.far, f, t, 3.5, v); this.wash(this.sfx, t, 0.002, 0.5, 0.07, { f: 400, q: 0.5 }); }
  /** Phase two gathers... */
  riser(seconds) {
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.sfx;
    this.wash(o, t, seconds, 0.08, 0.2, { f: 250, f2: 5200, q: 1.4 });
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3000, t + seconds); f.connect(this.env(o, t, seconds, 0, 0.1, 0.07));
    this.osc(f, 'sawtooth', 55, t, t + seconds + 0.2, 220, seconds); this.osc(f, 'sawtooth', 55.6, t, t + seconds + 0.2, 331, seconds);
    this.thump(o, t, 80, 40, 0.5, 0.4);
  }
  /** ...and breaks. */
  shock(id) {
    if (!this.start()) return; const t = this.ctx.currentTime, o = this.sfx;
    this.thump(o, t, 95, 24, 1.6, 0.5); this.wash(o, t, 0.003, 1.8, 0.2, { type: 'lowpass', f: 3000, f2: 120 }); this.wash(this.far, t, 0.003, 2.2, 0.12, { type: 'highpass', f: 3000 });
    for (const n of id === 'claude' ? [50, 57, 62, 66, 69, 74] : [50, 57, 62, 65, 69, 77]) this.ping(this.far, N(n), t, 1.6, 0.035, 'sawtooth');
    this.duck(0.25, 0.7);
  }
  /** A body turning into light or water. */
  dissolve(style, seconds) {
    if (!this.start()) return; const t = this.ctx.currentTime, scale = [74, 76, 81, 83, 86, 88, 93];
    for (let i = 0; i < 14; i++) this.bell(this.far, N(scale[Math.min(6, Math.floor(i / 2 + Math.random() * 2))]), t + i * seconds / 14 + Math.random() * 0.2, 1.8, 0.022);
    this.wash(this.sfx, t, seconds * 0.4, seconds * 0.6, 0.04, { type: 'highpass', f: style === 'water' ? 2400 : 5000 });
    if (style === 'water') this.wash(this.sfx, t, seconds * 0.3, seconds * 0.7, 0.05, { f: 500, f2: 1800, q: 2 });
  }
}
