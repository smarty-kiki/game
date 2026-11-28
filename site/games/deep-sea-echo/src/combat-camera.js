import * as T from 'three';

// The fight's camera: over the player's shoulder with the opponent kept in the far third, a swing that never
// outruns the eye, shake that turns the head rather than slides it, a kick along the blow, a punch of the lens.
const _d = new T.Vector3(), _aim = new T.Vector3(), _low = new T.Vector3();
export class CombatCamera {
  constructor(camera) {
    this.camera = camera; this.orbit = 0; this.trauma = 0; this.hold = 0; this.punch = 0; this.pivot = new T.Vector3(); this.ready = false; this.clock = 0;
    this.kick = new T.Vector3(); this.introT = 0; this.cut = 0; this.cutLen = 1; this.cutTarget = null; this.aim = new T.Vector3();
  }
  impact(heavy = false, hurt = false, dir = null) {
    this.hold = Math.max(this.hold, heavy ? 0.1 : 0.045);
    this.trauma = Math.min(1, this.trauma + (heavy ? 0.6 : 0.3));
    this.punch = hurt ? 2.6 : heavy ? -3.4 : -1.5;
    if (dir) this.kick.copy(dir).multiplyScalar(heavy ? 0.3 : 0.13);
  }
  /** The fight opens wide and pushes in. */
  intro() { this.ready = false; this.introT = 2.4; }
  /** A short low look at someone (phase two). */
  cutIn(target, seconds = 1.2) { this.cutTarget = target; this.cut = this.cutLen = seconds; }
  update(dt, player, boss, menu, locked = true, keys = new Set(), sprint = false) {
    this.clock += dt; this.hold = Math.max(0, this.hold - dt); this.trauma = Math.max(0, this.trauma - dt * 2.2); this.punch *= Math.exp(-dt * 8); this.kick.multiplyScalar(Math.exp(-dt * 10));
    this.introT = Math.max(0, this.introT - dt); this.cut = Math.max(0, this.cut - dt);
    const cam = this.camera;
    if (menu || !player) { this.ready = false; return; }
    const p = player.root.position, b = boss.root.position, dist = p.distanceTo(b);
    const target = Math.atan2(p.x - b.x, p.z - b.z);
    const fresh = !this.ready;
    if (fresh) { this.orbit = target; this.pivot.copy(p); this.ready = true; }
    const diff = Math.atan2(Math.sin(target - this.orbit), Math.cos(target - this.orbit));
    if (locked) this.orbit += T.MathUtils.clamp(diff * (1 - Math.exp(-dt * 5)), -dt * 2.6, dt * 2.6);
    else this.orbit += (Number(keys.has('ArrowLeft')) - Number(keys.has('ArrowRight'))) * dt * 2;
    this.pivot.lerp(p, 1 - Math.exp(-dt * 10));
    const intro = this.introT / 2.4, ease = intro * intro * (3 - 2 * intro);
    const reach = T.MathUtils.clamp(4.0 + dist * 0.22, 4.4, 7.6) + ease * 5.5, side = 0.95;
    const sin = Math.sin(this.orbit), cos = Math.cos(this.orbit);
    _d.set(this.pivot.x + sin * reach + cos * side, this.pivot.y + 1.85 + dist * 0.05 + ease * 1.6, this.pivot.z + cos * reach - sin * side);
    // keep inside the nave: the piers stand at x = +-11
    const over = Math.max(0, Math.abs(_d.x) - 10.2) + Math.max(0, Math.abs(_d.z) - 15.5);
    _d.x = T.MathUtils.clamp(_d.x, -10.2, 10.2); _d.z = T.MathUtils.clamp(_d.z, -15.5, 15.5); _d.y += over * 0.45;
    if (locked) _aim.copy(p).lerp(b, 0.42 + ease * 0.3); else _aim.set(p.x - sin * 2, 0, p.z - cos * 2);
    _aim.y = 1.15 + ease * 0.5;
    let fov = 46 + Math.max(0, 3 - dist) * 1.5 + this.punch + (sprint ? 3 : 0) - ease * 6;
    if (this.cut > 0 && this.cutTarget) {
      // low, close, looking up at her
      const k = Math.sin(Math.PI * Math.min(1, (1 - this.cut / this.cutLen) * 1.15)), t = this.cutTarget.root.position;
      _low.set(t.x + sin * 2.7 + cos * 0.8, 0.55, t.z + cos * 2.7 - sin * 0.8);
      _d.lerp(_low, k * 0.85); _aim.lerp(_low.set(t.x, 1.3, t.z), k * 0.9); fov -= k * 9;
    }
    if (fresh) { cam.position.copy(_d); this.aim.copy(_aim); }
    cam.position.lerp(_d, 1 - Math.exp(-dt * (this.cut > 0 ? 7 : 9)));
    this.aim.lerp(_aim, 1 - Math.exp(-dt * 10));
    cam.position.add(this.kick);
    cam.lookAt(this.aim);
    const a = this.trauma * this.trauma * 0.045, c = this.clock;
    cam.rotateZ(Math.sin(c * 71) * a * 0.7); cam.rotateX(Math.sin(c * 93 + 1.7) * a * 0.5); cam.rotateY(Math.sin(c * 57 + 0.4) * a * 0.5);
    cam.position.sub(this.kick);
    cam.fov = T.MathUtils.lerp(cam.fov, fov, 1 - Math.exp(-dt * 10)); cam.updateProjectionMatrix();
  }
}
