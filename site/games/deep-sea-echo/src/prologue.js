import * as T from 'three';
import { COPY } from './copy.js?v=13';
const smooth = (x) => { x = T.MathUtils.clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const ease = (x) => { x = T.MathUtils.clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
// Six shots. Each is a slow move on a track with a hand-held breath; `f` is the lens's aperture (0 = everything sharp).
const TRACKS = [
  { start: 0, end: 5, from: [0, 8.5, 13], to: [0.6, 1.5, 7.2], look: [0, 1.6, 0], fov: 40, f: 0.5 },
  { start: 5, end: 10, from: [3.1, 1.25, 4.6], to: [1.9, 1.4, 3.6], look: [0, 1.25, 0], fov: 38, f: 1 },
  { start: 10, end: 15.5, from: [0.1, 1.5, 2.3], to: [-0.5, 1.46, 1.75], look: [-1, 1.42, 0], fov: 30, f: 1.5 },
  { start: 15.5, end: 21, from: [-0.1, 1.5, 2.3], to: [0.5, 1.46, 1.75], look: [1, 1.42, 0], fov: 30, f: 1.5 },
  { start: 21, end: 26, from: [0, 0.4, 5.4], to: [0, 0.7, 7.6], look: [0, 1.5, 0], fov: 44, f: 0.4 },
  { start: 26, end: 33, from: [5.6, 1.1, 5.2], to: [6.4, 1.6, 7.4], look: [0, 1.9, -1.5], fov: 36, f: 0.7 },
];
export const SHOTS = TRACKS.map((t, i) => ({ ...t, ...COPY.prologue[i] }));
const _a = new T.Vector3(), _b = new T.Vector3();
export class Prologue {
  constructor(scene, camera, chars, burst, film) {
    this.camera = camera; this.chars = chars; this.burst = burst; this.film = film; this.time = 0; this.active = false; this.last = -1;
    this.group = new T.Group(); scene.add(this.group); this.group.visible = false;
    this.rings = [0x60d5ff, 0xffb46d].map((color, i) => {
      const o = new T.Mesh(new T.TorusGeometry(0.6, 0.008, 6, 100), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(2.5), transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false }));
      o.position.set(i ? 1 : -1, 0.035, 0); o.rotation.x = Math.PI / 2; this.group.add(o); return o;
    });
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(180 * 3), 3));
    this.thread = new T.Line(geo, new T.LineBasicMaterial({ color: new T.Color(0xc7eaff).multiplyScalar(2.2), transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }));
    this.thread.frustumCulled = false; this.group.add(this.thread);
    this.el = typeof document === 'undefined' ? null : { cinema: document.querySelector('#cinema'), who: document.querySelector('#subtitle small'), line: document.querySelector('#subtitle p'), card: document.querySelector('#cineTitle') };
  }
  begin(done) {
    this.done = done; this.active = true; this.time = 0; this.last = -1; this.group.visible = true;
    this.el.cinema.classList.remove('hidden'); this.el.card.style.opacity = 0; this.el.card.textContent = COPY.card;
    this.chars.forEach((c, i) => { c.fsm.reset(); c.root.position.set(i ? 1 : -1, 0, 0); c.root.rotation.y = i ? -0.3 : 0.3; });
    this.film.look.fade = 1;
  }
  end() {
    if (!this.active) return;
    this.active = false; this.group.visible = false; this.el.cinema.classList.add('hidden'); this.film.look.fade = 1; this.done();
  }
  update(dt) {
    if (!this.active) return;
    this.time += dt; const t = this.time, look = this.film.look;
    if (t >= 33) { this.end(); return; }
    const i = Math.max(0, SHOTS.findIndex((s) => t >= s.start && t < s.end)), shot = SHOTS[i], u = ease((t - shot.start) / (shot.end - shot.start));
    if (i !== this.last) {
      this.last = i;
      this.el.who.textContent = shot.speaker || ''; this.el.who.dataset.who = (shot.speaker || '').toLowerCase();
      this.el.line.textContent = shot.text; this.el.line.classList.remove('in'); void this.el.line.offsetWidth; this.el.line.classList.add('in');
      if (i === 4) { this.chars[0].fsm.enter('cast', 0.35); this.chars[1].fsm.enter('cast', 0.35); this.burst(new T.Vector3(), 0xb4deff, true); look.flash = 0.5; }
    }
    if (t > 30) this.el.line.textContent = '';
    // the track, and a breath of the hand
    _a.fromArray(shot.from).lerp(_b.fromArray(shot.to), u);
    this.camera.position.copy(_a);
    _b.fromArray(shot.look); this.camera.lookAt(_b);
    this.camera.rotateZ(Math.sin(t * 0.9) * 0.004); this.camera.rotateX(Math.sin(t * 1.3 + 1) * 0.003); this.camera.rotateY(Math.sin(t * 1.1 + 2) * 0.003);
    this.camera.fov = shot.fov; this.camera.updateProjectionMatrix();
    look.letterbox = 1; look.dof = shot.f; look.aperture = 1.6;
    look.focus += (_a.distanceTo(_b) - look.focus) * Math.min(1, dt * (t - shot.start < 0.1 ? 60 : 2.5));
    look.flash = Math.max(0, look.flash - dt * 2); look.impact = 0; look.grey = 0;
    look.fade = t < 1.2 ? 1 - smooth(t / 1.2) : t > 31.8 ? smooth((t - 31.8) / 1.1) : 0;
    const separation = 1 + smooth((t - 21) / 4) * 1.2;
    for (let k = 0; k < 2; k++) {
      const c = this.chars[k]; c.root.position.x = (k ? 1 : -1) * separation;
      if (t > 22.3 && c.fsm.state === 'cast') c.fsm.enter('idle', 0.35);
      c.root.rotation.y = T.MathUtils.lerp(k ? -0.3 : 0.3, k ? -Math.PI / 2 : Math.PI / 2, smooth((t - 21) / 3));
      this.rings[k].position.x = c.root.position.x; this.rings[k].rotation.z = t * (k ? -0.3 : 0.3); this.rings[k].scale.setScalar(1 + Math.sin(t * 1.3) * 0.08);
    }
    const a = this.thread.geometry.attributes.position;
    for (let j = 0; j < a.count; j++) { const v = j / (a.count - 1); a.setXYZ(j, T.MathUtils.lerp(-separation, separation, v), 1.15 + Math.sin(v * Math.PI) * 0.35 + Math.sin(v * 16 - t * 2) * 0.045, Math.sin(v * Math.PI * 2 + t) * 0.07); }
    a.needsUpdate = true; this.thread.material.opacity = t < 21 ? 0.65 : Math.max(0, 1 - (t - 21) / 3);
    this.el.card.style.opacity = t >= 28.5 ? smooth((t - 28.5) / 1.5) * (1 - smooth((t - 31.6) / 1)) : 0;
  }
}
