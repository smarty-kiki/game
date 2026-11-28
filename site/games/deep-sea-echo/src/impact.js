import * as T from 'three';
import { ParticlePool, KIND } from './fx-particles.js?v=13';
import { Trail } from './fx-trail.js?v=13';

// What a blow looks like. Two languages: DeepSeek's is water (droplets that fall, rings that open on the floor),
// Claude's is light (embers that hang, petals that turn). Three weights: light, heavy, fatal.
const _c = new T.Color(), R = () => Math.random() * 2 - 1;

export class ImpactFX {
  constructor(scene) {
    this.scene = scene; this.pool = new ParticlePool(scene, 7000); this.trails = new Map();
    this.light = new T.PointLight(0xffffff, 0, 8, 2); scene.add(this.light);
  }
  put(x, y, z, vx, vy, vz, color, gain, kind, size, life, gravity = 0, drag = 1) {
    _c.set(color);
    this.pool.emit({ x, y, z, vx, vy, vz, r: _c.r * gain, g: _c.g * gain, b: _c.b * gain, kind, size, life, gravity, drag });
  }
  ring(pos, color, size = 1, life = 0.5, gain = 2.5) { this.put(pos.x, 0.04, pos.z, 0, 0, 0, color, gain, KIND.RING, size, life); }
  burst(pos, color, heavy = false, { style = 'light', dir = null, fatal = false, height = 0.95 } = {}) {
    const x = pos.x, y = pos.y + height, z = pos.z, w = fatal ? 2 : heavy ? 1 : 0;
    this.light.color.set(color); this.light.position.set(x, y + 0.2, z); this.light.intensity = [16, 34, 70][w];
    this.put(x, y, z, 0, 0, 0, color, [3, 5, 9][w], KIND.FLASH, [0.5, 0.85, 1.5][w], [0.14, 0.2, 0.32][w]);
    this.put(x, y, z, 0, 0, 0, 0xffffff, [2, 3, 5][w], KIND.FLASH, [0.2, 0.3, 0.5][w], 0.1);
    const n = [14, 30, 70][w], speed = [4.5, 6.5, 8.5][w];
    for (let i = 0; i < n; i++) {
      let vx = R(), vy = R() * 0.7 + 0.35, vz = R();
      const l = Math.hypot(vx, vy, vz) || 1, s = speed * (0.35 + Math.random() * 0.65) / l;
      vx *= s; vy *= s; vz *= s;
      if (dir) { vx += dir.x * speed * 0.55; vz += dir.z * speed * 0.55; }
      if (style === 'water') this.put(x, y, z, vx, vy + 1, vz, i % 3 ? color : 0xe8fbff, 3, KIND.DROP, 0.022 + Math.random() * 0.02, 0.5 + Math.random() * 0.5, -9, 0.6);
      else this.put(x, y, z, vx, vy, vz, i % 4 ? color : 0xfff4dc, 4, KIND.SPARK, 0.016 + Math.random() * 0.014, 0.22 + Math.random() * 0.3, -5, 2.2);
    }
    const m = [3, 9, 26][w];
    for (let i = 0; i < m; i++) {
      if (style === 'water') this.put(x + R() * 0.3, y + R() * 0.3, z + R() * 0.3, R() * 0.5, 0.5 + Math.random(), R() * 0.5, color, 1.6, KIND.BUBBLE, 0.025 + Math.random() * 0.03, 0.9 + Math.random() * 0.9, 0.5, 1.2);
      else this.put(x + R() * 0.3, y + R() * 0.3, z + R() * 0.3, R() * 1.2, 0.3 + Math.random() * 1.2, R() * 1.2, color, 2.4, i % 2 ? KIND.EMBER : KIND.PETAL, 0.03 + Math.random() * 0.03, 0.8 + Math.random() * 0.9, 0.3, 1.6);
    }
    if (w) { this.ring(pos, color, w === 2 ? 3.2 : 1.6, w === 2 ? 0.9 : 0.5); if (style === 'water') this.ring(pos, 0xdff8ff, w === 2 ? 2.2 : 1.0, 0.7, 1.4); }
  }
  /** A rising stream from a point: what a body turns into. */
  wisp(p, color, style, toward) {
    const k = 0.35 + Math.random() * 0.5;
    const vx = R() * 0.35 + toward.x * k, vy = 0.5 + Math.random() * 0.7 + toward.y * k, vz = R() * 0.35 + toward.z * k;
    if (style === 'water') this.put(p.x, p.y, p.z, vx, vy, vz, Math.random() < 0.3 ? 0xe6fbff : color, 2.2, Math.random() < 0.55 ? KIND.BUBBLE : KIND.EMBER, 0.02 + Math.random() * 0.03, 2.2 + Math.random() * 2.2, 0.35, 0.5);
    else this.put(p.x, p.y, p.z, vx, vy, vz, Math.random() < 0.3 ? 0xfff2d2 : color, 2.8, Math.random() < 0.55 ? KIND.PETAL : KIND.EMBER, 0.022 + Math.random() * 0.03, 2.2 + Math.random() * 2.2, 0.3, 0.5);
  }
  trace(weapon, color, active) {
    if (!weapon) return;
    let t = this.trails.get(weapon);
    if (!t) { _c.set(color).lerp(new T.Color(0xffffff), 0.35); t = new Trail(this.scene, _c); this.trails.set(weapon, t); }
    t.want = active;
  }
  update(dt) {
    this.light.intensity *= Math.exp(-dt * 16);
    for (const [weapon, t] of this.trails) t.update(dt, weapon);
    this.pool.update(dt);
  }
}
