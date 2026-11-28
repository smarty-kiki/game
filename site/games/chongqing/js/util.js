// 小工具：随机数、噪声、拼几何、光照贴图排版。
import * as THREE from '../lib/three.module.js';

export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.get = () => a; f.set = v => { a = v; };      // 存、取随机数走到哪了：固定楼表靠它让每栋楼只用自己的随机数
  return f;
}
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
}
export const fbm = (x, y) => vnoise(x, y) * 0.5 + vnoise(x * 2.1 + 3, y * 2.1 + 7) * 0.3 + vnoise(x * 4.3 + 11, y * 4.3 + 5) * 0.2;

// ---------- 光照贴图排版 ----------
// 静态的墙、屋顶、桥墩这些四边形，每块在一张大图（图集）里占一个小矩形；Blender 把天光和灯光烘进这张图。
// 地面（地形、路面）不进图集，用俯视投影的另一张图：u=(x-X0)/W, v=(z-Z0)/H。
export const GROUND_LM = { x0: -600, z0: -340, w: 1200, h: 600 };
export const LM = {
  size: 4096, pad: 2, rects: [], density: 0,
  add(geo, vi, w, h) { this.rects.push({ geo, vi, w, h }); },
  pack() {
    const S = this.size, P = this.pad, R = this.rects;
    const tryD = (D, assign) => {
      const items = R.map((r, i) => ({ i, w: clamp(Math.ceil(r.w * D), 4, S / 2 - 2 * P) + 2 * P, h: clamp(Math.ceil(r.h * D), 4, S / 2 - 2 * P) + 2 * P }));
      items.sort((a, b) => b.h - a.h || a.i - b.i);
      let x = 0, y = 0, rowH = 0;
      for (const it of items) {
        if (x + it.w > S) { x = 0; y += rowH; rowH = 0; }
        if (y + it.h > S) return false;
        if (assign) {
          const r = R[it.i], u0 = (x + P + 0.5) / S, u1 = (x + it.w - P - 0.5) / S, v0 = (y + P + 0.5) / S, v1 = (y + it.h - P - 0.5) / S, a = r.geo.u2, k = r.vi * 2;
          a[k] = u0; a[k + 1] = v0; a[k + 2] = u1; a[k + 3] = v0; a[k + 4] = u1; a[k + 5] = v1; a[k + 6] = u0; a[k + 7] = v1;
        }
        x += it.w; rowH = Math.max(rowH, it.h);
      }
      return true;
    };
    let lo = 0.2, hi = 8;
    for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; if (tryD(m, false)) lo = m; else hi = m; }
    tryD(lo, true); this.density = lo;
    return lo;
  },
};

// ---------- 拼几何 ----------
export class Geo {
  // lm: 'atlas' 进光照图集，'ground' 用俯视投影，null 不烘
  constructor(lm = null) { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.u2 = []; this.lm = lm; }
  quad(a, b, c, d, u0 = 0, v0 = 0, u1 = 1, v1 = 1, col = null) {
    const k = this.p.length / 3;
    const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], fx = d[0] - a[0], fy = d[1] - a[1], fz = d[2] - a[2];
    let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]);
    for (let j = 0; j < 4; j++) { this.n.push(nx, ny, nz); if (col) this.c.push(col[0], col[1], col[2]); else this.c.push(1, 1, 1); }
    this.u.push(u0, v0, u1, v0, u1, v1, u0, v1); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    if (this.lm === 'atlas') { this.u2.push(0, 0, 0, 0, 0, 0, 0, 0); LM.add(this, k, Math.hypot(ex, ey, ez), Math.hypot(fx, fy, fz)); }
    return k;
  }
  // 盒子：四面墙 + 顶面（顶面可以进另一个 Geo）。贴图坐标按米算（u 沿墙走，v 是高度），材质那边再定一张贴图铺几米
  box(x0, y0, z0, x1, y1, z1, { top = this, col = null, topCol = null, bottom = false, sides = true } = {}) {
    if (sides) {
      this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], x0, y0, x1, y1, col);
      this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], -x1, y0, -x0, y1, col);
      this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], -z1, y0, -z0, y1, col);
      this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], z0, y0, z1, y1, col);
    }
    if (top) top.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], x0, -z1, x1, -z0, topCol || col);
    if (bottom) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], x0, z0, x1, z1, col);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (this.lm === 'atlas') g.setAttribute('uv1', new THREE.Float32BufferAttribute(this.u2, 2));
    if (this.lm === 'ground') g.setAttribute('uv1', new THREE.Float32BufferAttribute(groundUV(this.p), 2));
    g.setIndex(this.i);
    return g;
  }
  mesh(mat, name, { cast = true, receive = true } = {}) {
    const m = new THREE.Mesh(this.geometry(), mat); m.name = name; m.castShadow = cast; m.receiveShadow = receive; m.userData.lm = this.lm; return m;
  }
}
export function groundUV(pos) {
  const n = pos.length / 3, a = new Float32Array(n * 2), G = GROUND_LM;
  for (let i = 0; i < n; i++) { a[i * 2] = (pos[i * 3] - G.x0) / G.w; a[i * 2 + 1] = (pos[i * 3 + 2] - G.z0) / G.h; }
  return a;
}
