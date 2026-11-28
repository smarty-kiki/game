import * as T from 'three';
import { WINDOW } from './environment.js?v=13';

// The end of a duel, as four shots.
//   A  the blow lands: a held frame, then quarter speed, low and long-lensed, square to the blow
//   B  over the victor's shoulder as the body goes down and the weapon leaves the hand
//   C  the body is eaten from the limbs toward the heart; what it was rises toward the rose window
//   D  a still wide: the hall, the light, the weapon left on the floor. The words come in under it.
// When it is the player who falls, a shorter, greyer version: low orbit, then the same wide.
const smooth = (x) => { x = T.MathUtils.clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const _p = new T.Vector3(), _a = new T.Vector3(), _q = new T.Quaternion(), _axis = new T.Vector3(), _flat = new T.Vector3(), _to = new T.Vector3();

export class Finale {
  constructor({ scene, camera, film, impact }) {
    this.scene = scene; this.camera = camera; this.film = film; this.impact = impact;
    this.active = false; this.T = 0; this.G = 0; this.showResult = false; this.victim = null; this.killer = null; this.won = true;
    this.V = new T.Vector3(); this.d = new T.Vector3(0, 0, 1); this.s = new T.Vector3(1, 0, 0); this.shot = -1;
    this.pos = new T.Vector3(); this.aim = new T.Vector3(); this.aimNow = new T.Vector3();
    this.light = new T.PointLight(0xffffff, 0, 9, 2); scene.add(this.light);
    this.loose = null; this.wv = new T.Vector3(); this.spin = 0;
  }

  begin(victim, killer, won) {
    this.reset();
    this.active = true; this.T = 0; this.G = 0; this.showResult = false; this.victim = victim; this.killer = killer; this.won = won; this.shot = -1;
    const v = victim.root.position, toK = _a.copy(killer.root.position).sub(v).setY(0);
    if (toK.lengthSq() < 1e-4) toK.set(0, 0, 1); toK.normalize();
    const front = Math.sin(victim.root.rotation.y) * toK.x + Math.cos(victim.root.rotation.y) * toK.z;
    // struck from the front: thrown back. From behind: pitched forward. Claude, met face on, sinks to her knees.
    const clip = victim.p.id === 'claude' ? (front < -0.2 ? 'death' : 'death_knees') : (front > 0 ? 'death_back' : 'death');
    victim.fsm.enter(clip, 0.08);
    this.d.copy(toK).negate();
    this.s.set(this.d.z, 0, -this.d.x);
    if (this.s.dot(_p.copy(this.camera.position).sub(v)) < 0) this.s.negate();
    this.hips = victim.root.getObjectByName('hips') || victim.root; this.V.copy(v).setY(0.95);
    this.times = won ? { b: 1.7, c: 4.4, gone: [4.4, 8.4], wide: 8.6, result: 9.1 } : { b: 1.6, c: 99, gone: [2.6, 5.2], wide: 5.3, result: 5.6 };
    this.film.look.flash = 0.75;
    const look = victim.look, body = look.bodies[0];
    if (body && !look.order) {
      const f = body.geometry.attributes.aDissolve.array, order = new Uint32Array(f.length);
      for (let i = 0; i < order.length; i++) order[i] = i;
      order.sort((x, y) => f[x] - f[y]); look.order = order; look.field = f;
    }
    this.light.color.set(victim.p.color);
  }

  /** How fast the world runs this frame. */
  step(realDt) {
    this.T += realDt;
    const t = this.T, scale = t < 0.16 ? 0 : t < 1.1 ? 0.25 : t < 1.6 ? 0.25 + 0.75 * (t - 1.1) / 0.5 : 1;
    this.G += realDt * scale;
    return scale;
  }

  /** After two seconds the rest can be skipped: straight to the wide. */
  skip() {
    if (!this.active || this.showResult || this.T < 2 || this.T >= this.times.wide) return false;
    this.T = this.times.wide; this.G = Math.max(this.G, 4); return true;
  }

  drop() {
    const w = this.victim.weapon; if (!w) return;
    this.loose = { w, parent: w.parent, pos: w.position.clone(), quat: w.quaternion.clone(), scale: w.scale.clone(), rest: false };
    this.scene.attach(w); w.userData.loose = true;
    this.wv.set(this.d.x * 1.3 + this.s.x * 0.5, 1.5, this.d.z * 1.3 + this.s.z * 0.5); this.spin = 4;
  }
  fall(dt) {
    const L = this.loose, w = L.w;
    if (!L.rest) {
      this.wv.y -= 9.8 * dt; w.position.addScaledVector(this.wv, dt);
      w.rotateX(this.spin * dt);
      if (w.position.y < 0.07) {
        w.position.y = 0.07; this.wv.y = -this.wv.y * 0.32; this.wv.x *= 0.55; this.wv.z *= 0.55; this.spin *= 0.4;
        this.impact.ring(w.position, this.victim.p.color, 0.5, 0.4, 1.2);
        if (Math.abs(this.wv.y) < 0.5) { L.rest = true; this.wv.set(0, 0, 0); }
      }
    }
    // let it come to lie along the floor
    _axis.set(0, 1, 0).applyQuaternion(w.quaternion); _flat.set(_axis.x, 0, _axis.z);
    if (_flat.lengthSq() < 1e-4) _flat.set(1, 0, 0); _flat.normalize();
    w.quaternion.premultiply(_q.setFromUnitVectors(_axis, _flat).slerp(new T.Quaternion(), 1 - Math.min(1, dt * (L.rest ? 9 : 2.5))));
    if (L.rest) w.position.y += (0.06 - w.position.y) * Math.min(1, dt * 8);
  }

  update(realDt, dt) {
    if (!this.active) return;
    const t = this.T, tt = this.times, look = this.film.look, v = this.victim, k = this.killer, cam = this.camera;
    this.hips.getWorldPosition(_p); this.V.lerp(_p, 1 - Math.exp(-realDt * 6));
    const V = this.V, K = k.root.position, d = this.d, s = this.s;

    look.letterbox += (1 - look.letterbox) * Math.min(1, realDt * 3.5);
    look.flash = Math.max(0, look.flash - realDt * 2.4); look.impact = Math.max(0, 1 - t * 2.2);
    look.grey = this.won ? 0 : smooth(t / 1.6) * 0.7;

    if (!this.loose && this.G > 0.4) this.drop();
    if (this.loose) this.fall(dt);

    // the body goes
    const g = T.MathUtils.clamp((t - tt.gone[0]) / (tt.gone[1] - tt.gone[0]), 0, 1), body = v.look.bodies[0];
    v.look.nprGone.value = g;
    if (g > 0 && g < 1 && body && dt > 0) {
      const order = v.look.order, f = v.look.field, at = g * 1.25 - 0.12;
      let lo = 0, hi = order.length;
      while (lo < hi) { const m = (lo + hi) >> 1; if (f[order[m]] < at) lo = m + 1; else hi = m; }
      const span = Math.max(40, Math.floor(order.length * 0.035)), style = v.p.id === 'deepseek' ? 'water' : 'light';
      const n = Math.round(22 * Math.min(2, dt / 0.016));
      for (let i = 0; i < n; i++) {
        const idx = order[Math.min(order.length - 1, lo + Math.floor(Math.random() * span))];
        body.getVertexPosition(idx, _p).applyMatrix4(body.matrixWorld);
        _to.copy(WINDOW).sub(_p).normalize();
        this.impact.wisp(_p, v.p.color, style, _to);
      }
      body.castShadow = g < 0.5;
    }
    if (g >= 1 && v.root.visible) v.root.visible = false;
    this.light.position.set(V.x, V.y + 0.3 + g * 1.6, V.z); this.light.intensity = Math.sin(Math.PI * g) * 16;

    // the shots
    let shot, fov, f = 0.55;
    if (t >= tt.wide) {
      shot = 3; fov = 40; f = 0.25;
      this.pos.set(V.x * 0.3 + Math.sin((t - tt.wide) * 0.1) * 0.35, 1.7, T.MathUtils.clamp(V.z + 11, -5, 14.5)); this.aim.set(V.x * 0.6, 2.7, V.z - 8);
    } else if (!this.won && t >= tt.b) {
      shot = 1; fov = 32;
      const ang = (t - tt.b) * 0.24, c = Math.cos(ang), sn = Math.sin(ang);
      this.pos.set(V.x + (s.x * c - s.z * sn) * 3.1, 1.3 + 0.22 * (t - tt.b), V.z + (s.x * sn + s.z * c) * 3.1);
      this.aim.set(V.x, 0.35 + g * 1.8, V.z);
    } else if (t >= tt.c) {
      shot = 2; fov = 36; f = 0.18;
      const u = (t - tt.c) / (tt.wide - tt.c);
      this.pos.copy(V).addScaledVector(s, 2.7 + u * 0.9).addScaledVector(d, 1.0); this.pos.y = 0.85 + u * 0.9;
      this.aim.copy(V); this.aim.y = 0.3 + smooth(u) * 3.0; this.aim.lerp(WINDOW, smooth(u) * 0.12);
    } else if (t >= tt.b) {
      shot = 1; fov = 38;
      this.pos.copy(K).addScaledVector(d, -1.6).addScaledVector(s, 0.85); this.pos.y = 1.7 + (t - tt.b) * 0.2;
      this.aim.copy(V); this.aim.y = 0.45;
    } else {
      shot = 0; fov = 30;
      this.pos.copy(V).addScaledVector(s, 3.4 - t * 0.25).addScaledVector(d, -0.4); this.pos.y = 0.55;
      this.aim.copy(V); this.aim.y = V.y * 0.85 + 0.12;
    }
    this.pos.x = T.MathUtils.clamp(this.pos.x, -10.2, 10.2); this.pos.z = T.MathUtils.clamp(this.pos.z, -15.5, 15.5);
    if (shot !== this.shot) { this.shot = shot; cam.position.copy(this.pos); this.aimNow.copy(this.aim); cam.fov = fov; }
    cam.position.lerp(this.pos, 1 - Math.exp(-realDt * 3)); this.aimNow.lerp(this.aim, 1 - Math.exp(-realDt * 4));
    cam.lookAt(this.aimNow);
    cam.rotateZ(Math.sin(t * 0.8) * 0.003); cam.rotateX(Math.sin(t * 1.1 + 1) * 0.002);
    cam.fov += (fov - cam.fov) * Math.min(1, realDt * 3); cam.updateProjectionMatrix();
    look.dof += (f - look.dof) * Math.min(1, realDt * 3); look.aperture = 1.6;
    look.focus += (cam.position.distanceTo(V) - look.focus) * Math.min(1, realDt * 5);
    if (t >= tt.result) this.showResult = true;
  }

  /** Put everything back as it was before the blow. */
  reset() {
    if (this.loose) {
      const L = this.loose; L.parent.add(L.w); L.w.position.copy(L.pos); L.w.quaternion.copy(L.quat); L.w.scale.copy(L.scale); L.w.userData.loose = false; this.loose = null;
    }
    if (this.victim) { this.victim.look.nprGone.value = 0; this.victim.root.visible = true; for (const b of this.victim.look.bodies) b.castShadow = true; }
    this.light.intensity = 0; this.active = false; this.showResult = false; this.victim = null; this.killer = null;
  }
}
