import * as T from 'three';

// One instanced pool for every small bright thing. A particle is written once at birth; the vertex shader flies it.
export const KIND = { SPARK: 0, EMBER: 1, DROP: 2, FLASH: 3, RING: 4, PETAL: 5, BUBBLE: 6 };
const STRIDE = 16;

const VERT = /* glsl */`
attribute vec4 aA;   // birth place, birth time
attribute vec4 aB;   // velocity, life
attribute vec4 aC;   // colour, kind
attribute vec4 aD;   // size, gravity, drag, seed
uniform float uTime;
varying vec2 vUv;
varying vec3 vCol;
varying vec3 vInfo;
void main() {
  float kind = aC.w, t = uTime - aA.w, life = aB.w, age = t / life, seed = aD.w;
  float alive = step(0.0, t) * step(t, life);
  float k = max(aD.z, 0.02), e = exp(-k * t);
  vec3 term = vec3(0.0, aD.y / k, 0.0);
  vec3 v = term + (aB.xyz - term) * e;
  vec3 p = aA.xyz + term * t + (aB.xyz - term) * (1.0 - e) / k;
  if ((kind > 0.5 && kind < 1.5) || kind > 4.5) {
    float s = seed * 40.0;
    p += 0.16 * (1.0 - e) * vec3(sin(t * (1.1 + fract(s)) + s * 3.1), 0.5 * sin(t * 1.3 + s), cos(t * (0.9 + fract(s * 2.3)) + s * 2.2));
  }
  if (kind < 2.5) p.y = abs(p.y - 0.03) + 0.03;
  float size = aD.x, fade;
  if (kind < 0.5) fade = (1.0 - age) * (1.0 - age);
  else if (kind < 1.5) fade = smoothstep(0.0, 0.1, age) * pow(1.0 - age, 1.3) * (0.65 + 0.35 * sin(seed * 97.0 + t * (9.0 + seed * 8.0)));
  else if (kind < 2.5) fade = (1.0 - smoothstep(0.7, 1.0, age)) * (0.5 + 1.5 * pow(0.5 + 0.5 * sin(seed * 131.0 + t * (22.0 + seed * 30.0)), 4.0));
  else if (kind < 3.5) { fade = (1.0 - age) * (1.0 - age); size *= 0.6 + 0.8 * age; }
  else if (kind < 4.5) { fade = (1.0 - age) * (1.0 - age); size *= 1.0 - (1.0 - age) * (1.0 - age) * 0.88; }
  else if (kind < 5.5) fade = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(0.6, 1.0, age)) * (0.55 + 0.45 * sin(seed * 71.0 + t * (5.0 + seed * 6.0)));
  else fade = smoothstep(0.0, 0.1, age) * (1.0 - smoothstep(0.75, 1.0, age));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vec2 c = position.xy;
  vec3 pos;
  float aspect = 1.0;
  if (kind > 3.5 && kind < 4.5) pos = (viewMatrix * vec4(p + vec3(c.x, 0.0, c.y) * size * 2.0, 1.0)).xyz;
  else if (kind < 0.5 || (kind > 1.5 && kind < 2.5)) {
    vec3 tail = (viewMatrix * vec4(p - v * (kind < 0.5 ? 0.05 : 0.03), 1.0)).xyz, ax = mv.xyz - tail;
    float len = length(ax);
    vec3 dir = len > 1e-5 ? ax / len : vec3(0.0, 1.0, 0.0);
    vec3 side = normalize(cross(dir, vec3(0.0, 0.0, 1.0)) + vec3(1e-5, 0.0, 0.0));
    pos = mix(tail, mv.xyz, c.y + 0.5) + dir * (c.y * size) + side * (c.x * size);
    aspect = (len + size) / size;
  } else {
    if (kind > 4.5 && kind < 5.5) {
      float a = seed * 6.28 + t * (2.0 + 3.0 * fract(seed * 13.0));
      c = vec2(c.x * cos(a) - c.y * sin(a), c.x * sin(a) + c.y * cos(a));
      c.x *= 0.35 + 0.65 * abs(sin(t * 3.0 + seed * 20.0));
    }
    pos = mv.xyz + vec3(c * size, 0.0);
  }
  vUv = position.xy + 0.5;
  vCol = aC.rgb * fade * alive;
  vInfo = vec3(kind, age, aspect);
  gl_Position = alive > 0.5 ? projectionMatrix * vec4(pos, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;

const FRAG = /* glsl */`
varying vec2 vUv;
varying vec3 vCol;
varying vec3 vInfo;
void main() {
  float kind = vInfo.x, aspect = vInfo.z;
  vec2 q = vec2((vUv.x - 0.5) * 2.0, (vUv.y - 0.5) * 2.0 * aspect);
  float d = length(vec2(q.x, max(abs(q.y) - (aspect - 1.0), 0.0)));
  if (d >= 1.0) discard;
  float i;
  if (kind < 0.5) i = (exp(-d * d * 12.0) + 0.12 * exp(-d * d * 3.0)) * mix(0.25, 1.0, vUv.y * vUv.y);
  else if (kind < 1.5) i = 0.7 * exp(-d * d * 3.2) + 0.3 * exp(-d * d * 12.0);
  else if (kind < 2.5) i = (exp(-d * d * 30.0) + 0.1 * exp(-d * d * 3.2)) * mix(0.4, 1.0, vUv.y);
  else if (kind < 3.5) i = 0.5 * exp(-d * d * 4.0) + exp(-d * d * 26.0);
  else if (kind < 4.5) { float x = (d - 0.86) / 0.045; i = exp(-x * x) + 0.05 * (1.0 - d); }
  else if (kind < 5.5) i = smoothstep(1.0, 0.5, d);
  else { float x = (d - 0.78) / 0.1; vec2 g = q - vec2(-0.3, 0.35); i = exp(-x * x) * 0.9 + 0.6 * exp(-dot(g, g) * 30.0); }
  gl_FragColor = vec4(vCol * i * (1.0 - smoothstep(0.85, 1.0, d)), 1.0);
}`;

export class ParticlePool {
  constructor(scene, capacity = 6000) {
    this.capacity = capacity; this.head = 0; this.time = 0; this.dirty = false;
    this.data = new Float32Array(capacity * STRIDE);
    for (let i = 7; i < this.data.length; i += STRIDE) this.data[i] = 0;
    const geo = new T.InstancedBufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    this.buffer = new T.InstancedInterleavedBuffer(this.data, STRIDE, 1); this.buffer.setUsage(T.DynamicDrawUsage);
    ['aA', 'aB', 'aC', 'aD'].forEach((n, i) => geo.setAttribute(n, new T.InterleavedBufferAttribute(this.buffer, 4, i * 4)));
    geo.instanceCount = capacity;
    this.material = new T.ShaderMaterial({ uniforms: { uTime: { value: 0 } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, toneMapped: false });
    this.mesh = new T.Mesh(geo, this.material); this.mesh.frustumCulled = false; this.mesh.renderOrder = 12; this.mesh.name = 'fx.particles';
    scene.add(this.mesh);
  }
  /** p: {x,y,z, vx,vy,vz, r,g,b, kind, size, life, gravity, drag} */
  emit(p) {
    const d = this.data, o = this.head * STRIDE;
    d[o] = p.x; d[o + 1] = p.y; d[o + 2] = p.z; d[o + 3] = this.time;
    d[o + 4] = p.vx || 0; d[o + 5] = p.vy || 0; d[o + 6] = p.vz || 0; d[o + 7] = p.life || 0.5;
    d[o + 8] = p.r; d[o + 9] = p.g; d[o + 10] = p.b; d[o + 11] = p.kind || 0;
    d[o + 12] = p.size || 0.03; d[o + 13] = p.gravity || 0; d[o + 14] = p.drag === undefined ? 1 : p.drag; d[o + 15] = Math.random();
    this.head = (this.head + 1) % this.capacity; this.dirty = true;
  }
  update(dt) {
    this.time += dt; this.material.uniforms.uTime.value = this.time;
    if (this.dirty) { this.buffer.needsUpdate = true; this.dirty = false; }
  }
  clear() { for (let i = 7; i < this.data.length; i += STRIDE) this.data[i] = 0; this.dirty = true; }
}
