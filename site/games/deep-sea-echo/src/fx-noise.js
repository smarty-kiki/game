import * as T from 'three';

// One tiling noise texture shared by the air, the particles, the ribbons and the dissolve.
//   R  soft cloud (fBm)            G  finer cloud, offset
//   B  streaks (long along v)      A  speckle (sparse soft dots)
let pixels = null;

function lattice(n, seed) {
  const a = new Float32Array(n * n);
  let s = seed >>> 0;
  for (let i = 0; i < a.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; a[i] = s / 4294967296; }
  return a;
}
function sample(a, nx, ny, x, y) {
  const fx = x * nx, fy = y * ny, ix = Math.floor(fx), iy = Math.floor(fy);
  let tx = fx - ix, ty = fy - iy; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
  const x0 = ((ix % nx) + nx) % nx, x1 = (x0 + 1) % nx, y0 = ((iy % ny) + ny) % ny, y1 = (y0 + 1) % ny;
  const p = a[y0 * nx + x0], q = a[y0 * nx + x1], r = a[y1 * nx + x0], s = a[y1 * nx + x1];
  return p + (q - p) * tx + (r - p) * ty + (p - q - r + s) * tx * ty;
}

function build(size) {
  const out = new Uint8Array(size * size * 4), f = new Float32Array(size * size * 4);
  const cloud = [4, 8, 16, 32, 64].map((n, i) => [lattice(n, 11 + i * 7), n]);
  const fine = [8, 16, 32, 64, 128].map((n, i) => [lattice(n, 101 + i * 13), n]);
  const streak = [[16, 2], [32, 3], [64, 5], [128, 9]].map(([nx, ny], i) => [lattice(Math.max(nx, ny), 211 + i * 5), nx, ny]);
  const dots = [[10, 301], [23, 337]].map(([n, seed]) => { const a = lattice(n * 2, seed); return { n, a }; });
  const lo = [1e9, 1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9, -1e9];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, o = (y * size + x) * 4;
    let c = 0, w = 0.5; for (const [a, n] of cloud) { c += w * sample(a, n, n, u, v); w *= 0.5; }
    let g = 0; w = 0.5; for (const [a, n] of fine) { g += w * sample(a, n, n, u + 0.37, v + 0.11); w *= 0.55; }
    let s = 0; w = 0.5; for (const [a, nx, ny] of streak) { const m = Math.max(nx, ny); s += w * sample(a, m, m, u * nx / m, v * ny / m); w *= 0.6; }
    let d = 0;
    for (const { n, a } of dots) {
      const cx = Math.floor(u * n), cy = Math.floor(v * n);
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const ix = (((cx + i) % n) + n) % n, iy = (((cy + j) % n) + n) % n, e = (iy * n + ix) * 4;
        const px = (cx + i + a[e % a.length]) / n, py = (cy + j + a[(e + 1) % a.length]) / n, rad = (0.25 + 0.45 * a[(e + 2) % a.length]) / n;
        const k = 1 - Math.hypot(u - px, v - py) / rad;
        if (k > 0) d = Math.max(d, k * k * (3 - 2 * k) * (0.4 + 0.6 * a[(e + 3) % a.length]));
      }
    }
    f[o] = c; f[o + 1] = g; f[o + 2] = s; f[o + 3] = d;
    for (let k = 0; k < 4; k++) { if (f[o + k] < lo[k]) lo[k] = f[o + k]; if (f[o + k] > hi[k]) hi[k] = f[o + k]; }
  }
  for (let o = 0; o < f.length; o += 4) for (let k = 0; k < 4; k++) out[o + k] = Math.round(255 * (f[o + k] - lo[k]) / Math.max(1e-6, hi[k] - lo[k]));
  return out;
}

export function makeNoiseTexture() {
  if (!pixels) pixels = build(256);
  const t = new T.DataTexture(pixels, 256, 256, T.RGBAFormat, T.UnsignedByteType);
  t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; t.name = 'fx.noise';
  return t;
}

let shared = null;
/** The one instance every effect can share. */
export function noiseTexture() { return shared || (shared = makeNoiseTexture()); }

/** Blending for effects whose colour is already multiplied by alpha: alpha 0 is pure glow, alpha 1 is an opaque veil. */
export const PREMULTIPLIED = {
  transparent: true, depthWrite: false, depthTest: true, side: T.DoubleSide,
  blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
  blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor,
};

/**
 * What every lit effect needs to know about the sun: where its shadow map is, so dust and droplets are bright only
 * inside the shafts. One object, shared by reference; the environment fills it.
 */
export const sunUniforms = {
  uSunShadow: { value: null },
  uSunMatrix: { value: new T.Matrix4() },
  uSunColor: { value: new T.Color(1, 1, 1) },
  uSunDir: { value: new T.Vector3(0, -0.5, 0.85) },
  uAmbient: { value: new T.Color(0.1, 0.14, 0.18) },
};
export const SUN_GLSL = /* glsl */`
uniform sampler2DShadow uSunShadow;
uniform mat4 uSunMatrix;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform vec3 uAmbient;
float sunAt(vec3 p) {
  vec4 s = uSunMatrix * vec4(p, 1.0);
  vec3 c = s.xyz / s.w;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 0.0;
  return texture(uSunShadow, vec3(c.xy, c.z - 0.0012));
}
`;
