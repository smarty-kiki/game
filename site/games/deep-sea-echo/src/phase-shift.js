import * as T from 'three';
import { KIND } from './fx-particles.js?v=13';

// Phase two is a scene of its own, not something that happens under the fight. The duel stops: the player is thrown
// clear, nobody can be hit, and for three seconds the picture belongs to her.
//   0.0  the blow that broke her; the player slides back; cut to a low close shot from where the player stood
//   0.5  she draws everything in (the air gathers on her)
//   1.5  it breaks: flash, rings, the hall changes colour, her name card; cut to a wide profile of both
//   3.3  back to the fight
const SHOCK = 1.5, END = 3.3;
const R = () => Math.random() * 2 - 1;

export class PhaseShift {
  constructor({ camera, film, impact }) {
    this.camera = camera; this.film = film; this.impact = impact; this.active = false; this.T = 0; this.scale = 1; this.shocked = false;
    this.f = new T.Vector3(); this.s = new T.Vector3(); this.from = new T.Vector3(); this.to = new T.Vector3(); this.pos = new T.Vector3(); this.aim = new T.Vector3();
  }
  begin(boss, player, onShock) {
    this.active = true; this.T = 0; this.shocked = false; this.stage = 0; this.shot = -1; this.emit = 0; this.trauma = 0.5;
    this.boss = boss; this.player = player; this.onShock = onShock; this.style = boss.p.id === 'deepseek' ? 'water' : 'light';
    const B = boss.root.position, P = player.root.position, f = this.f, s = this.s;
    f.copy(P).sub(B).setY(0); if (f.lengthSq() < 1e-4) f.set(0, 0, 1); f.normalize();
    s.set(f.z, 0, -f.x); if (s.z < 0) s.negate();                          // the side from which the rose window is behind them
    this.from.copy(P); this.to.copy(B).addScaledVector(f, Math.max(5.4, P.distanceTo(B))); if (this.to.length() > 8.8) this.to.setLength(8.8);
    this.close = this.to.distanceTo(B) < 4;                                // no room to throw her clear of the close shot
    for (const c of [boss, player]) { c.move = null; c.velocity.set(0, 0, 0); c.rate = 1; c.healPending = false; c.fsm.enter('hit', 0.05); }
    boss.root.rotation.y = Math.atan2(f.x, f.z);
    this.impact.burst(B, boss.p.color, true, { style: this.style, dir: f });
  }
  /** Returns true on the frame the scene ends. */
  update(realDt) {
    if (!this.active) return false;
    const t = (this.T += realDt), boss = this.boss, player = this.player, B = boss.root.position, P = player.root.position;
    const look = this.film.look, cam = this.camera, f = this.f, s = this.s, color = boss.p.color;
    this.scale = t < 0.3 ? 0.35 : 1;
    P.lerpVectors(this.from, this.to, 1 - (1 - Math.min(1, t / 0.5)) ** 3);
    player.root.visible = !(this.close && t < SHOCK);
    if (t >= 0.5 && this.stage === 0) { this.stage = 1; boss.fsm.enter('burst', 0.2); boss.rate = 0.72; }
    if (t > 0.3 && t < SHOCK - 0.08) {
      this.emit += realDt * (60 + 120 * t / SHOCK);
      while (this.emit >= 1) {
        this.emit--; const a = Math.random() * 6.283, r = 1.5 + Math.random() * 2, y = 0.15 + Math.random() * 2.3, life = 0.4 + Math.random() * 0.25, x = B.x + Math.cos(a) * r, z = B.z + Math.sin(a) * r;
        this.impact.put(x, y, z, (B.x - x) / life, (1.1 - y) / life, (B.z - z) / life, Math.random() < 0.25 ? 0xffffff : color, 3, this.style === 'water' ? KIND.DROP : KIND.EMBER, 0.018 + Math.random() * 0.024, life, 0, 0);
      }
    }
    if (t >= SHOCK && !this.shocked) {
      this.shocked = true; look.flash = 0.8; this.trauma = 1;
      this.impact.burst(B, color, true, { style: this.style, fatal: true }); this.impact.ring(B, color, 6.5, 1.3); this.impact.ring(B, 0xffffff, 10, 1.7, 1.4);
      for (let i = 0; i < 70; i++) this.impact.put(B.x + R() * 0.6, 0.1 + Math.random() * 0.6, B.z + R() * 0.6, R() * 0.8, 1.5 + Math.random() * 4.5, R() * 0.8, i % 4 ? color : 0xffffff, 3, this.style === 'water' ? KIND.BUBBLE : i % 2 ? KIND.EMBER : KIND.PETAL, 0.025 + Math.random() * 0.03, 1 + Math.random() * 1.4, 0.3, 0.9);
      this.onShock?.();
    }
    // the two shots
    let shot, fov;
    if (t < SHOCK) {
      const u = t / SHOCK; shot = 0; fov = 35 - u * 5;
      this.pos.copy(B).addScaledVector(f, 2.6 - u * 0.55).addScaledVector(s, -0.95 + u * 0.3); this.pos.y = 0.5 + u * 0.14; this.aim.set(B.x, 1.18 + u * 0.14, B.z);
    } else {
      const u = (t - SHOCK) / (END - SHOCK), half = B.distanceTo(P) / 2; shot = 1; fov = 40 - u * 2;
      this.aim.copy(B).lerp(P, 0.5); this.pos.copy(this.aim).addScaledVector(s, 5 + half * 1.5 - u * 0.8); this.pos.y = 0.8 + u * 0.2; this.aim.lerp(B, 0.3); this.aim.y = 1.3;
    }
    this.pos.x = T.MathUtils.clamp(this.pos.x, -10.2, 10.2); this.pos.z = T.MathUtils.clamp(this.pos.z, -15.5, 15.5);
    if (shot !== this.shot) { this.shot = shot; cam.position.copy(this.pos); cam.fov = fov; } else { cam.position.lerp(this.pos, 1 - Math.exp(-realDt * 5)); cam.fov += (fov - cam.fov) * Math.min(1, realDt * 4); }
    cam.lookAt(this.aim);
    this.trauma = Math.max(0, this.trauma - realDt * 1.1);
    const k = this.trauma * this.trauma * 0.035 + (t < SHOCK ? 0.004 * t / SHOCK : 0);
    cam.rotateZ(Math.sin(t * 67) * k * 0.7); cam.rotateX(Math.sin(t * 89 + 1.7) * k * 0.5); cam.rotateY(Math.sin(t * 53 + 0.4) * k * 0.5); cam.updateProjectionMatrix();
    const e = Math.min(1, realDt * 8);
    look.letterbox += (1 - look.letterbox) * e; look.dof += ((shot ? 0.2 : 0.6) - look.dof) * e; look.focus += (cam.position.distanceTo(this.aim) - look.focus) * e;
    look.flash = Math.max(0, look.flash - realDt * 1.6); look.impact = t < SHOCK ? 0 : Math.max(0, 1 - (t - SHOCK) * 2.5); look.grey = 0;
    if (t >= END) { this.active = false; boss.rate = 1; player.root.visible = true; return true; }
    return false;
  }
}
