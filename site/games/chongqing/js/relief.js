// 立面的进深（第五段）。照片贴图只有颜色，墙是一张平的画；每张立面另有一张 *_nh 图（tools/relief_pack.py）：红绿通道是法线，蓝通道是高度
// （0.66 上下是墙面，更暗是凹进去的窗和阳台，更亮是凸出来的外机、防盗笼、招牌）。这里拿它做三件事：
//   1. 视差：顺着视线在高度图里一步步往里走，走到哪儿碰到表面就取哪儿的颜色，窗看起来真的凹在墙里，镜头一动窗框会挡住玻璃的一条边；
//   2. 法线：窗框、外机的边沿朝不同的方向，斜着照过来的太阳在上面有亮有暗；
//   3. 自己的影子：从碰到的那一点朝太阳再走几步，路上有更高的东西挡着就在影子里（窗楣在玻璃上的影子、外机在墙上的影子）。
// 第一版给得太深（半米）、影子太黑：从上往下看时窗里的东西被拉成拖影，每个窗框描一道黑边，同机位盲比输了。现在窗只凹十几厘米，影子最多压四成。
// 墙面本身不动（墙角还是原来的墙角），只往里凹，凸出来的东西靠法线和影子显出来。远了（两百米外）自动收掉，低画质只留法线。
import * as THREE from '../lib/three.module.js';

export const RELIEF = { uSunW: { value: new THREE.Vector3(0.45, 0.62, 0.64).normalize() }, uSunOn: { value: 1 }, uReliefK: { value: 1 } };
const WALL = 0.62;
export function relief(m, nh, { depth = 0.34, low = false } = {}) {
  if (!nh) return m;
  nh.colorSpace = THREE.NoColorSpace; nh.wrapS = nh.wrapT = THREE.RepeatWrapping; nh.anisotropy = 4; nh.needsUpdate = true;
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey ? m.customProgramCacheKey() : '';
  m.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    sh.uniforms.tNH = m.userData.nhU = m.userData.nhU || { value: nh };      /* 第八段·画面：uniform 挂在材质上，后台下到更清楚的高度图以后可以换（props.js buildHyd2） */ sh.uniforms.uSunW = RELIEF.uSunW; sh.uniforms.uSunOn = RELIEF.uSunOn; sh.uniforms.uReliefK = RELIEF.uReliefK;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRW;').replace('#include <project_vertex>', '#include <project_vertex>\n vRW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vRW; uniform sampler2D tNH; uniform vec3 uSunW; uniform float uSunOn, uReliefK;
      vec2 gRUv; vec3 gRT, gRB, gRN; float gRShadow = 1.0, gRAO = 1.0; vec2 gRNrm = vec2(0.0); vec2 gRdx, gRdy;
      float rElev(vec2 uv) { return textureGrad(tNH, uv, gRdx, gRdy).b - ${WALL.toFixed(2)}; }      /* 相对墙面的高度：负的是凹进去，正的是凸出来（单位：整张高度图的灰度） */`)
      .replace('void main() {', `void main() {
      { gRUv = vMapUv; gRdx = dFdx(vMapUv); gRdy = dFdy(vMapUv);
        vec3 dp1 = dFdx(vRW), dp2 = dFdy(vRW); vec3 N = normalize(cross(dp1, dp2)); vec3 V = cameraPosition - vRW; float dist = length(V); V /= dist; if (dot(N, V) < 0.0) N = -N;
        vec3 dp2p = cross(dp2, N), dp1p = cross(N, dp1); float det = dot(dp1, dp2p);
        vec3 gU = (dp2p * gRdx.x + dp1p * gRdy.x) / det, gV = (dp2p * gRdx.y + dp1p * gRdy.y) / det;      /* 贴图的横、竖两个方向在世界里朝哪、一米是多少贴图坐标 */
        float lu = length(gU), lv = length(gV); gRT = gU / max(lu, 1e-6); gRB = gV / max(lv, 1e-6); gRN = N;
        float D = ${depth.toFixed(3)} * uReliefK * smoothstep(230.0, 110.0, dist), S = D / ${WALL.toFixed(2)};      /* S：高度图的一格灰度是多少米 */
        vec3 vt = vec3(dot(V, gRT), dot(V, gRB), dot(V, N));
        ${low ? '' : `if (D > 0.002) {
          vec2 full = -vt.xy / max(vt.z, 0.14) * D * vec2(lu, lv);      /* 视线走到最深处时贴图坐标挪了多少 */
          float n = mix(22.0, 8.0, clamp(vt.z, 0.0, 1.0)), layer = 0.0, dl = 1.0 / n, dcur = clamp(-rElev(gRUv) / ${WALL.toFixed(2)}, 0.0, 1.0), dprev = dcur; vec2 uv = gRUv;
          for (int i = 0; i < 24; i++) { if (layer >= dcur) break; uv += full * dl; layer += dl; dprev = dcur; dcur = clamp(-rElev(uv) / ${WALL.toFixed(2)}, 0.0, 1.0); }
          float a = dcur - layer, b = dprev - (layer - dl); gRUv = uv - full * dl * clamp(a / (a - b - 1e-5), 0.0, 1.0);
        }`}
        vec3 t = textureGrad(tNH, gRUv, gRdx, gRdy).rgb; gRNrm = (t.rg * 2.0 - 1.0) * smoothstep(260.0, 120.0, dist); float e0 = (t.b - ${WALL.toFixed(2)}) * S;
        gRAO = mix(1.0, 0.85, clamp(-e0 / max(${depth.toFixed(3)}, 1e-4), 0.0, 1.0) * uReliefK);
        vec3 st = vec3(dot(uSunW, gRT), dot(uSunW, gRB), dot(uSunW, N));
        ${low ? '' : `if (uSunOn > 0.01 && st.z > 0.03 && D > 0.002) {      /* 自己的影子：朝太阳走，最多走到比最凸的东西还高的地方 */
          float top = ${(0.38).toFixed(2)} * S, tmax = (top - e0) / st.z, sh = 0.0; vec2 duv = st.xy * vec2(lu, lv);
          for (int i = 1; i <= 10; i++) { float tt = tmax * (float(i) - 0.5) / 10.0; float e = rElev(gRUv + duv * tt) * S; sh = max(sh, (e - (e0 + st.z * tt)) / max(0.03 + 0.25 * tt, 1e-4)); }
          gRShadow = 1.0 - clamp(sh * 2.0, 0.0, 1.0) * 0.6 * uSunOn * smoothstep(230.0, 110.0, dist);
        }`}
      }`)
      .replace('#include <map_fragment>', '#ifdef USE_MAP\n { vec4 sampledDiffuseColor = texture2D(map, gRUv); diffuseColor *= sampledDiffuseColor; }\n#endif')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n roughnessFactor *= texture2D(roughnessMap, gRUv).g;\n#endif')
      .replace('#include <emissivemap_fragment>', '#ifdef USE_EMISSIVEMAP\n { vec4 emissiveColor = texture2D(emissiveMap, gRUv); totalEmissiveRadiance *= emissiveColor.rgb; }\n#endif')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n { vec3 Tv = normalize((viewMatrix * vec4(gRT, 0.0)).xyz), Bv = normalize((viewMatrix * vec4(gRB, 0.0)).xyz); normal = normalize(normal + (Tv * gRNrm.x + Bv * gRNrm.y) * 0.5); }')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.directDiffuse *= gRShadow; reflectedLight.directSpecular *= gRShadow; reflectedLight.indirectDiffuse *= gRAO;');
  };
  m.customProgramCacheKey = () => key + 'relief' + depth + low; return m;
}
