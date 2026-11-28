// The picture's post chain. Every pass is a full-screen triangle pair; all of them work in linear HDR until the
// grade, which is the only place that knows about the display.
export const VERT = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const DEPTH = /* glsl */`
uniform sampler2D tDepth;
uniform vec2 uNearFar;
float viewZ(float d) { return uNearFar.x * uNearFar.y / (uNearFar.y - d * (uNearFar.y - uNearFar.x)); }
`;

// Air: light scattered toward the eye by what hangs in the hall. Marched at half size through the sun's shadow
// map, so every mullion of the rose window cuts its own dark blade into the beam.
//   r  in-scattered light along the ray        g  caustic light on the surface itself (deep mood only)
export const AIR_FRAG = DEPTH + /* glsl */`
uniform sampler2DShadow tShadow;
uniform sampler2D tNoise;
uniform mat4 uInvViewProj;
uniform mat4 uShadowMatrix;
uniform vec3 uCamPos;
uniform vec3 uSunDir;          // the way the light travels
uniform vec4 uAir;             // steps, time, caustic, reach (m)
varying vec2 vUv;
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float lit(vec3 p) {
  vec4 s = uShadowMatrix * vec4(p, 1.0);
  vec3 c = s.xyz / s.w;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 0.0;
  return texture(tShadow, vec3(c.xy, c.z - 0.0012));
}
// light through moving water, seen on a plane square to the beam
float caustic(vec2 uv, float t) {
  vec2 p = mod(uv * 6.28318, 6.28318) - 250.0, i = p;
  float c = 1.0;
  for (int n = 0; n < 3; n++) {
    float tt = t * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / 0.005), p.y / (cos(i.y + tt) / 0.005)));
  }
  c = 1.17 - pow(c / 3.0, 1.4);
  return pow(abs(c), 8.0);
}
void main() {
  float d = texture(tDepth, vUv).x;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec3 P = w.xyz / w.w, ray = P - uCamPos;
  float len = length(ray);
  vec3 dir = ray / max(len, 1e-4);
  float reach = min(len, uAir.w);
  int steps = int(uAir.x);
  float stepLen = reach / float(steps), jitter = ign(gl_FragCoord.xy);
  // forward scattering: the beam is brightest looked into, and never quite gone from the side
  float cosT = dot(dir, -uSunDir), g = 0.62;
  float phase = 0.22 + 0.78 * (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * cosT, 1.5) * 0.36;
  vec3 ax = normalize(cross(uSunDir, vec3(1.0, 0.0, 0.0))), bx = cross(uSunDir, ax);
  float sum = 0.0;
  for (int i = 0; i < 20; i++) {
    if (i >= steps) break;
    vec3 p = uCamPos + dir * stepLen * (float(i) + jitter);
    float l = lit(p);
    if (l < 0.001) continue;
    float n = texture(tNoise, p.xz * 0.045 + vec2(uAir.y * 0.006, p.y * 0.05 - uAir.y * 0.004)).r;
    float dens = (0.38 + 1.1 * n * n) * (0.45 + 0.55 * exp(-max(p.y, 0.0) * 0.16));
    if (uAir.z > 0.001) dens *= mix(1.0, 0.35 + 2.4 * caustic(vec2(dot(p, ax), dot(p, bx)) * 0.16, uAir.y * 0.55), uAir.z);
    sum += l * dens;
  }
  float surf = 0.0;
  if (uAir.z > 0.001 && len < uAir.w) surf = lit(P - dir * 0.05) * caustic(vec2(dot(P, ax), dot(P, bx)) * 0.16, uAir.y * 0.55);
  gl_FragColor = vec4(sum * stepLen * phase, surf, 0.0, 1.0);
}`;

// Depth-aware blur of the air: the grain of the march goes, the edge of a pillar stays.
export const AIR_BLUR_FRAG = DEPTH + /* glsl */`
uniform sampler2D tIn;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  float z0 = viewZ(texture(tDepth, vUv).x);
  vec2 sum = texture(tIn, vUv).rg * 0.227;
  float wsum = 0.227;
  for (int i = 1; i <= 3; i++) {
    float wi = i == 1 ? 0.194 : i == 2 ? 0.121 : 0.054;
    for (int s = -1; s <= 1; s += 2) {
      vec2 uv = vUv + uStep * float(i * s);
      float z = viewZ(texture(tDepth, uv).x);
      float k = wi / (1.0 + abs(z - z0) * 1.6 / max(z0 * 0.06, 0.05));
      sum += texture(tIn, uv).rg * k; wsum += k;
    }
  }
  gl_FragColor = vec4(sum / wsum, 0.0, 1.0);
}`;

// Scene + mist that hugs the floor + the shafts.
export const COMPOSITE_FRAG = DEPTH + /* glsl */`
uniform sampler2D tScene;
uniform sampler2D tAir;
uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec3 uShaftColor;      // colour x strength
uniform vec4 uMist;            // colour, density
uniform vec2 uMistShape;       // falloff height (m), caustic gain
varying vec2 vUv;
void main() {
  vec3 c = texture(tScene, vUv).rgb;
  float d = texture(tDepth, vUv).x;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec3 P = w.xyz / w.w, ray = P - uCamPos;
  float len = min(length(ray), 70.0), h = uMistShape.x;
  float y0 = uCamPos.y, y1 = uCamPos.y + normalize(ray).y * len, dy = y1 - y0;
  float e0 = exp(-max(y0, 0.0) / h), e1 = exp(-max(y1, 0.0) / h);
  float avg = abs(dy) > 0.02 ? clamp((e0 - e1) * h / dy, 0.0, 1.0) : e0;
  float f = 1.0 - exp(-uMist.a * len * avg);
  vec2 air = texture(tAir, vUv).rg;
  c *= 1.0 + air.g * uMistShape.y;
  c = mix(c, uMist.rgb, f);
  c += uShaftColor * air.r;
  gl_FragColor = vec4(max(c, 0.0), 1.0);
}`;

// A light depth of field for the moments that are looked at rather than played: one gather, scaled by each tap's
// own blur so that what is sharp does not bleed over what is not.
export const DOF_FRAG = DEPTH + /* glsl */`
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform vec3 uFocus;           // distance (m), aperture, largest blur (px)
varying vec2 vUv;
float coc(float z) { return clamp(uFocus.y * (z - uFocus.x) / max(z, 0.1), -1.0, 1.0) * uFocus.z; }
void main() {
  float z0 = viewZ(texture(tDepth, vUv).x), c0 = abs(coc(z0));
  vec3 sum = texture(tIn, vUv).rgb;
  float wsum = 1.0, r = 1.5;
  for (float a = 0.0; r < uFocus.z; a += 2.39996323) {
    vec2 uv = vUv + vec2(cos(a), sin(a)) * uTexel * r;
    float z = viewZ(texture(tDepth, uv).x), cs = abs(coc(z));
    if (z > z0) cs = clamp(cs, 0.0, c0 * 2.0);
    float m = smoothstep(r - 0.5, r + 0.5, cs);
    sum += mix(sum / wsum, texture(tIn, uv).rgb, m); wsum += 1.0;
    r += 2.0 / r;
  }
  gl_FragColor = vec4(sum / wsum, 1.0);
}`;

// Bloom: what is brighter than the knee, taken down five halvings and gathered back up.
export const BLOOM_PRE_FRAG = /* glsl */`
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform vec2 uKnee;            // threshold, softness
varying vec2 vUv;
vec3 pre(vec2 uv) {
  vec3 c = min(texture(tIn, uv).rgb, vec3(48.0));
  float br = max(c.r, max(c.g, c.b)), soft = clamp(br - uKnee.x + uKnee.y, 0.0, 2.0 * uKnee.y);
  soft = soft * soft / (4.0 * uKnee.y + 1e-4);
  return c * max(soft, br - uKnee.x) / max(br, 1e-4);
}
float karis(vec3 c) { return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); }
void main() {
  vec3 a = pre(vUv + uTexel * vec2(-1.0, -1.0)), b = pre(vUv + uTexel * vec2(1.0, -1.0));
  vec3 c = pre(vUv + uTexel * vec2(-1.0, 1.0)), d = pre(vUv + uTexel * vec2(1.0, 1.0));
  float wa = karis(a), wb = karis(b), wc = karis(c), wd = karis(d);
  gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.0);
}`;
export const BLOOM_DOWN_FRAG = /* glsl */`
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 c = texture(tIn, vUv).rgb * 0.125;
  c += (texture(tIn, vUv + t * vec2(-1.0, -1.0)).rgb + texture(tIn, vUv + t * vec2(1.0, -1.0)).rgb + texture(tIn, vUv + t * vec2(-1.0, 1.0)).rgb + texture(tIn, vUv + t * vec2(1.0, 1.0)).rgb) * 0.125;
  c += (texture(tIn, vUv + t * vec2(-2.0, 0.0)).rgb + texture(tIn, vUv + t * vec2(2.0, 0.0)).rgb + texture(tIn, vUv + t * vec2(0.0, -2.0)).rgb + texture(tIn, vUv + t * vec2(0.0, 2.0)).rgb) * 0.0625;
  c += (texture(tIn, vUv + t * vec2(-2.0, -2.0)).rgb + texture(tIn, vUv + t * vec2(2.0, -2.0)).rgb + texture(tIn, vUv + t * vec2(-2.0, 2.0)).rgb + texture(tIn, vUv + t * vec2(2.0, 2.0)).rgb) * 0.03125;
  gl_FragColor = vec4(c, 1.0);
}`;
export const BLOOM_UP_FRAG = /* glsl */`
uniform sampler2D tLow;
uniform sampler2D tHigh;
uniform vec2 uTexel;           // of the low one
uniform float uSpread;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 c = texture(tLow, vUv).rgb * 4.0;
  c += (texture(tLow, vUv + t * vec2(-1.0, 0.0)).rgb + texture(tLow, vUv + t * vec2(1.0, 0.0)).rgb + texture(tLow, vUv + t * vec2(0.0, -1.0)).rgb + texture(tLow, vUv + t * vec2(0.0, 1.0)).rgb) * 2.0;
  c += texture(tLow, vUv + t * vec2(-1.0, -1.0)).rgb + texture(tLow, vUv + t * vec2(1.0, -1.0)).rgb + texture(tLow, vUv + t * vec2(-1.0, 1.0)).rgb + texture(tLow, vUv + t * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(texture(tHigh, vUv).rgb + c / 16.0 * uSpread, 1.0);
}`;

// The grade: the blow's streak, bloom, exposure, a film curve that keeps the dark readable (AgX with a firmer
// look), split toning, vignette, the hurt pulse, flash, fade and the letterbox. Writes display colour with its
// luma in alpha for the antialiasing pass.
export const GRADE_FRAG = /* glsl */`
uniform sampler2D tIn;
uniform sampler2D tBloom;
uniform vec4 uTone;            // exposure, bloom, contrast, saturation
uniform vec3 uShadowTint;
uniform vec3 uLightTint;
uniform vec4 uFrame;           // vignette, hurt, letterbox (share of the height of each bar), fade
uniform vec4 uPulse;           // aspect, impact, flash, grey (0..1: the colour drains)
uniform vec3 uFlashColor;
varying vec2 vUv;
vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x, x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 color) {
  const mat3 toRec2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 fromRec2020 = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  color = inset * (toRec2020 * color);
  color = clamp((log2(max(color, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0);
  color = agxCurve(color);
  color = pow(max(color, 0.0), vec3(uTone.z));
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = l + uTone.w * (color - l);
  color = outset * color;
  color = pow(max(color, 0.0), vec3(2.2));
  return clamp(fromRec2020 * color, 0.0, 1.0);
}
void main() {
  vec3 c = texture(tIn, vUv).rgb;
  if (uPulse.y > 0.002) {
    // a heavy blow: everything but the middle is smeared along the line from the middle
    vec2 d = vUv - 0.5;
    float amt = uPulse.y * 0.085 * smoothstep(0.08, 0.75, length(d * vec2(1.0, 0.8)));
    float w = 1.0;
    for (int i = 1; i < 8; i++) { float k = float(i) / 8.0, wi = 1.0 - 0.6 * k; c += texture(tIn, vUv - d * amt * k).rgb * wi; w += wi; }
    c /= w;
  }
  c += texture(tBloom, vUv).rgb * uTone.y;
  c = agx(max(c, 0.0) * uTone.x);
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // cool shadows, warm lights; what is warm already (lamplight on stone, gold) is not cooled where it is dark
  float warmth = smoothstep(0.18, 0.55, (c.r - c.b) / max(lum, 0.03));
  c *= mix(uShadowTint, uLightTint, max(smoothstep(0.0, 0.55, lum), warmth));
  c = mix(c, vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))) * vec3(0.94, 1.0, 1.07), uPulse.w);
  vec2 p = (vUv - 0.5) * vec2(min(uPulse.x, 2.0) / 1.78, 1.0);
  float r = length(p) * 1.42;
  c *= 1.0 - uFrame.x * smoothstep(0.35, 1.25, r);
  float hurt = 1.0 - pow(1.0 - uFrame.y, 2.6);
  float hurtEdge = smoothstep(0.42 - 0.12 * uFrame.y, 1.12 - 0.14 * uFrame.y, r);
  c = mix(c, c * vec3(0.62, 0.10, 0.10) + vec3(0.05, 0.0, 0.002), hurtEdge * hurt);
  c = mix(c, uFlashColor, uPulse.z * 0.85);
  c *= 1.0 - uFrame.w;
  float bar = uFrame.z;
  if (bar > 0.0) c *= smoothstep(bar - 0.0012, bar + 0.0012, vUv.y) * smoothstep(bar - 0.0012, bar + 0.0012, 1.0 - vUv.y);
  c = clamp(c, 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  gl_FragColor = vec4(c, dot(c, vec3(0.299, 0.587, 0.114)));
}`;

// To the screen: FXAA 3.11 (Lottes, quality path) on the graded picture, then grain at the screen's own
// resolution. The grain is also the dither that keeps the deep teal gradients from banding.
export const OUTPUT_FRAG = /* glsl */`
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform vec3 uGrain;           // strength, time, canvas height
varying vec2 vUv;
const float STEP[8] = float[8](1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0);
float L(vec2 uv) { return textureLod(tIn, uv, 0.0).a; }
vec3 fxaa() {
  vec2 uv = vUv, t = uTexel;
  vec4 m = textureLod(tIn, uv, 0.0);
  float lM = m.a, lS = L(uv + vec2(0.0, -t.y)), lE = L(uv + vec2(t.x, 0.0)), lN = L(uv + vec2(0.0, t.y)), lW = L(uv + vec2(-t.x, 0.0));
  float mx = max(max(lN, lW), max(lE, max(lS, lM))), mn = min(min(lN, lW), min(lE, min(lS, lM))), range = mx - mn;
  if (range < max(0.04, mx * 0.14)) return m.rgb;
  float lNW = L(uv + vec2(-t.x, t.y)), lSE = L(uv + vec2(t.x, -t.y)), lNE = L(uv + t), lSW = L(uv - t);
  float lNS = lN + lS, lWE = lW + lE;
  float eH = abs(-2.0 * lW + lNW + lSW) + abs(-2.0 * lM + lNS) * 2.0 + abs(-2.0 * lE + lNE + lSE);
  float eV = abs(-2.0 * lS + lSW + lSE) + abs(-2.0 * lM + lWE) * 2.0 + abs(-2.0 * lN + lNW + lNE);
  bool horz = eH >= eV;
  float subA = (lNS + lWE) * 2.0 + lNW + lSW + lNE + lSE;
  float subC = clamp(abs(subA / 12.0 - lM) / range, 0.0, 1.0);
  float l1 = horz ? lN : lE, l2 = horz ? lS : lW;
  float g1 = l1 - lM, g2 = l2 - lM;
  bool first = abs(g1) >= abs(g2);
  float lengthSign = horz ? t.y : t.x;
  if (!first) lengthSign = -lengthSign;
  float grad = max(abs(g1), abs(g2)) * 0.25;
  float lAvg = 0.5 * ((first ? l1 : l2) + lM);
  vec2 posB = uv;
  if (horz) posB.y += lengthSign * 0.5; else posB.x += lengthSign * 0.5;
  vec2 off = horz ? vec2(t.x, 0.0) : vec2(0.0, t.y);
  vec2 posN = posB - off, posP = posB + off;
  float endN = L(posN) - lAvg, endP = L(posP) - lAvg;
  bool doneN = abs(endN) >= grad, doneP = abs(endP) >= grad;
  for (int i = 1; i < 8; i++) {
    if (doneN && doneP) break;
    if (!doneN) { posN -= off * STEP[i]; endN = L(posN) - lAvg; doneN = abs(endN) >= grad; }
    if (!doneP) { posP += off * STEP[i]; endP = L(posP) - lAvg; doneP = abs(endP) >= grad; }
  }
  float dstN = horz ? uv.x - posN.x : uv.y - posN.y, dstP = horz ? posP.x - uv.x : posP.y - uv.y;
  bool ltz = lM - lAvg < 0.0;
  bool good = dstN < dstP ? ((endN < 0.0) != ltz) : ((endP < 0.0) != ltz);
  float pixOff = good ? 0.5 - min(dstN, dstP) / (dstN + dstP) : 0.0;
  float subF = (-2.0 * subC + 3.0) * subC * subC;
  pixOff = max(pixOff, subF * subF * 0.5);
  if (horz) uv.y += pixOff * lengthSign; else uv.x += pixOff * lengthSign;
  return textureLod(tIn, uv, 0.0).rgb;
}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 c = fxaa();
  vec2 px = floor(gl_FragCoord.xy / max(1.0, floor(uGrain.z / 1080.0 + 0.5)));
  float n = hash(px + fract(uGrain.y * 7.31) * 311.0) + hash(px * 1.37 + fract(uGrain.y * 3.17) * 173.0) - 1.0;
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  c += n * uGrain.x * mix(1.0, 0.35, smoothstep(0.1, 0.8, lum));
  gl_FragColor = vec4(c, 1.0);
}`;
