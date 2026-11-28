import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Kit, Builder } from './reference/arena-build.js';
import { sunUniforms, SUN_GLSL } from './fx-noise.js?v=13';

// The hall. One light matters: the sun behind the east rose window, low enough that its tracery lies across the
// duelling floor and its beam hangs in the air between the two of them. Everything else only keeps the dark readable.
const ELEV = 0.56;                                              // 32 degrees
export const WINDOW = new T.Vector3(0, 12.75, -21.7);
export const SUN_DIR = new T.Vector3(0, -Math.sin(ELEV), Math.cos(ELEV));
const smooth = (a, b, x) => { x = T.MathUtils.clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
/** How much of the rose's light reaches a standing figure here (0..1). */
export function sunlitAt(p) {
  const y = 1 + (p.z - WINDOW.z) * Math.tan(ELEV);
  return 1 - smooth(3.1, 4.3, Math.hypot(p.x, y - WINDOW.y));
}

const MOODS = {
  base: { sun: [0.72, 0.9, 1.0], power: 3.6, shaft: [0.5, 0.84, 1.0], shadow: [0.84, 0.97, 1.1], light: [1.05, 1.0, 0.93], caustic: 0, mist: 1, hemi: 0.4 },
  gold: { sun: [1.0, 0.76, 0.42], power: 4.2, shaft: [1.0, 0.72, 0.36], shadow: [0.86, 0.88, 1.16], light: [1.09, 0.99, 0.84], caustic: 0, mist: 0.9, hemi: 0.34 },
  deep: { sun: [0.4, 0.85, 1.0], power: 3.4, shaft: [0.28, 0.8, 1.0], shadow: [0.76, 0.98, 1.12], light: [0.94, 1.03, 1.06], caustic: 0.85, mist: 1.5, hemi: 0.46 },
};

export function cyberSanctum(scene, renderer, floor, film) {
  const textures = new T.TextureLoader(), aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const load = (name, color = false, repeat = 1) => {
    const t = textures.load(`./assets/textures/${name}.webp`);
    t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = aniso;
    if (color) t.colorSpace = T.SRGBColorSpace;
    return t;
  };

  // ---- lights -----------------------------------------------------------------------------------------------
  const hemi = new T.HemisphereLight(0x6fa9c6, 0x14222b, 0.4); scene.add(hemi);
  const sun = new T.DirectionalLight(0xffffff, 3.6);
  const aim = new T.Vector3(0, 0, WINDOW.z + WINDOW.y / Math.tan(ELEV));
  sun.target.position.copy(aim); sun.position.copy(aim).addScaledVector(SUN_DIR, -42);
  sun.castShadow = true; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.035; sun.shadow.mapSize.set(4096, 4096);
  {
    // the shadow box fitted to the hall, in the light's own frame
    const view = new T.Matrix4().lookAt(sun.position, aim, new T.Vector3(0, 1, 0)).invert();
    const lo = new T.Vector3(1e9, 1e9, 1e9), hi = new T.Vector3(-1e9, -1e9, -1e9), v = new T.Vector3();
    for (const x of [-13, 13]) for (const y of [0, 24]) for (const z of [-24, 20]) { v.set(x, y, z).sub(sun.position).applyMatrix4(view); lo.min(v); hi.max(v); }
    Object.assign(sun.shadow.camera, { left: lo.x, right: hi.x, bottom: lo.y, top: hi.y, near: Math.max(0.5, -hi.z - 1), far: -lo.z + 1 });
    sun.shadow.camera.updateProjectionMatrix();
  }
  scene.add(sun, sun.target);
  // Only the windows let the sun in: a caster nobody sees closes the breach above the east wall.
  const mask = new T.Mesh(new T.PlaneGeometry(90, 60), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: T.DoubleSide }));
  mask.position.set(0, 16.7 + 30, -22.75); mask.castShadow = true; mask.renderOrder = -5; scene.add(mask);
  const fill = new T.DirectionalLight(0x5f8fb0, 0.22); fill.position.set(-3, 6, 14); scene.add(fill);
  // the window itself, seen from inside: a disc of sky behind the tracery, bright enough to bloom
  const glowMat = new T.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false });
  const glow = new T.Mesh(new T.CircleGeometry(4.6, 64), glowMat); glow.position.set(0, WINDOW.y, -23.3); scene.add(glow);
  for (const s of [-1, 1]) { const l = new T.Mesh(new T.PlaneGeometry(2.2, 8), glowMat); l.position.set(s * 8.5, 11.9, -23.3); scene.add(l); }

  // ---- materials --------------------------------------------------------------------------------------------
  const wetBand = (m) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vBandY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBandY=(modelMatrix*vec4(position,1.0)).y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vBandY;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat wetB=1.0-smoothstep(0.05,1.25,vBandY);diffuseColor.rgb*=mix(1.0,0.5,wetB);')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,0.3,wetB*0.8);');
    };
    return m;
  };
  const stoneMaps = (n) => ({ map: load(n, true), normalMap: load(n + '_n'), roughnessMap: load(n + '_orm') });
  const ashlar = wetBand(new T.MeshStandardMaterial({ color: 0x8d979e, ...stoneMaps('limestone_ashlar'), roughness: 0.92, metalness: 0, vertexColors: true }));
  const plain = wetBand(new T.MeshStandardMaterial({ color: 0xa3adb3, ...stoneMaps('limestone_plain'), roughness: 0.88, metalness: 0, vertexColors: true }));
  const pave = new T.MeshStandardMaterial({ color: 0x858f96, ...stoneMaps('flagstones'), roughness: 0.8, metalness: 0, vertexColors: true });
  const wood = new T.MeshStandardMaterial({ color: 0x6d5a48, ...stoneMaps('dark_oak'), roughness: 0.7, metalness: 0, vertexColors: true });
  const iron = new T.MeshStandardMaterial({ color: 0x39434b, metalness: 0.85, roughness: 0.6, roughnessMap: load('metal_streak'), vertexColors: true });

  // The floor: flagstones, a slate-and-marble medallion marking the duelling ring, and a wet sheen that mirrors.
  const ref = film.reflect, inlay = { value: load('floor_inlay', true) };
  floor.material = new T.MeshStandardMaterial({ color: 0x7d878d, map: load('flagstones', true, 12), normalMap: load('flagstones_n', false, 12), roughnessMap: load('flagstones_orm', false, 12), roughness: 0.62, metalness: 0.05, normalScale: new T.Vector2(0.7, 0.7) });
  floor.material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, ref, { tInlay: inlay });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wetWorld;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwetWorld=(modelMatrix*vec4(position,1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 wetWorld;uniform sampler2D tReflect;uniform sampler2D tInlay;uniform mat4 reflectVP;uniform float wetTime;uniform float reflectOn;')
      .replace('#include <map_fragment>', `#include <map_fragment>
float inlayR=length(wetWorld.xz)/8.8;
vec4 inlayC=texture2D(tInlay,wetWorld.xz/17.6+0.5);
float inlayK=1.0-smoothstep(0.93,1.0,inlayR);
diffuseColor.rgb=mix(diffuseColor.rgb,inlayC.rgb*0.85,inlayK);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,roughnessFactor*0.55,inlayK);')
      .replace('#include <opaque_fragment>', `vec4 rc=reflectVP*vec4(wetWorld,1.0);
vec2 ruv=rc.xy/rc.w*0.5+0.5;
vec3 flatN=normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz);
ruv+=(normal-flatN).xy*0.035;
float fres=pow(1.0-abs(normalize(cameraPosition-wetWorld).y),4.0);
float wetK=(0.07+0.6*fres)*(1.0-roughnessFactor*0.75)*reflectOn;
outgoingLight=mix(outgoingLight,textureLod(tReflect,clamp(ruv,0.001,0.999),roughnessFactor*3.5).rgb,clamp(wetK,0.0,0.85));
#include <opaque_fragment>`);
  };
  film.attach({ sun, floor });

  // ---- small lights of the place ------------------------------------------------------------------------------
  const cool = new T.MeshStandardMaterial({ color: 0x8ed9e2, emissive: 0x4bbdce, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 });
  const warm = new T.MeshStandardMaterial({ color: 0xffc48b, emissive: 0xf59b4f, emissiveIntensity: 3.2, roughness: 0.3 });
  const add = (geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); scene.add(m); return m; };
  for (const s of [-1, 1]) {
    add(new T.BoxGeometry(0.018, 0.008, 29), cool, s * 9.6, 0.014, 0);
    for (const z of [-12, -6, 0, 6, 12]) {
      add(new T.BoxGeometry(0.26, 0.09, 0.38), warm, s * 10.2, 0.18, z);
      if (z % 12 === 0) { const l = new T.PointLight(0xffb070, 9, 6.5, 2); l.position.set(s * 10.1, 0.7, z); scene.add(l); }
    }
  }

  // ---- dust: bright only where the beam is ---------------------------------------------------------------------
  let seed = 37; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const N = 1400, dustPos = new Float32Array(N * 3), dustSeed = new Float32Array(N);
  for (let i = 0; i < N; i++) { dustPos[i * 3] = (rnd() - 0.5) * 20; dustPos[i * 3 + 1] = rnd() * 13; dustPos[i * 3 + 2] = -18 + rnd() * 30; dustSeed[i] = rnd(); }
  const dustGeo = new T.BufferGeometry();
  dustGeo.setAttribute('position', new T.BufferAttribute(dustPos, 3)); dustGeo.setAttribute('aSeed', new T.BufferAttribute(dustSeed, 1));
  const dustU = { uTime: { value: 0 }, uScale: { value: 900 }, ...sunUniforms };
  const dust = new T.Points(dustGeo, new T.ShaderMaterial({
    uniforms: dustU, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false,
    vertexShader: SUN_GLSL + /* glsl */`
attribute float aSeed; uniform float uTime; uniform float uScale; varying vec3 vCol;
void main() {
  vec3 p = position; float s = aSeed * 50.0;
  p.y = mod(p.y - uTime * (0.03 + 0.05 * aSeed), 13.0);
  p += 0.35 * vec3(sin(uTime * 0.21 + s), sin(uTime * 0.17 + s * 1.7), cos(uTime * 0.19 + s * 2.3));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 1.7) + s);
  vCol = (uAmbient * 0.25 + uSunColor * sunAt(p) * 0.5) * tw * smoothstep(0.3, 1.6, -mv.z);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp((0.012 + 0.022 * aSeed) * uScale / -mv.z, 1.0, 7.0);
}`,
    fragmentShader: 'varying vec3 vCol;void main(){float d=length(gl_PointCoord-0.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vCol*exp(-d*d*3.0),1.0);}',
  }));
  dust.frustumCulled = false; dust.renderOrder = 9; scene.add(dust);

  // ---- mood ---------------------------------------------------------------------------------------------------
  let mood = 'base', from = { ...MOODS.base }, k = 1;
  const cur = JSON.parse(JSON.stringify(MOODS.base)), look = film.look;
  const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * t) : a + (b - a) * t;
  const update = (dt) => {
    dustU.uTime.value += dt; dustU.uScale.value = renderer.domElement.height * 0.9;
    if (k < 1) { k = Math.min(1, k + dt * 0.7); const e = k * k * (3 - 2 * k); for (const n in cur) cur[n] = mix(from[n], MOODS[mood][n], e); }
    sun.color.setRGB(cur.sun[0], cur.sun[1], cur.sun[2]); sun.intensity = cur.power; hemi.intensity = cur.hemi;
    glowMat.color.setRGB(cur.sun[0] * 3.2, cur.sun[1] * 3.2, cur.sun[2] * 3.2);
    look.shaftColor.setRGB(cur.shaft[0], cur.shaft[1], cur.shaft[2]); look.shadowTint.setRGB(cur.shadow[0], cur.shadow[1], cur.shadow[2]); look.lightTint.setRGB(cur.light[0], cur.light[1], cur.light[2]);
    look.caustic = cur.caustic; look.mist = cur.mist;
    sunUniforms.uSunShadow.value = sun.shadow.map ? sun.shadow.map.depthTexture : null;
    sunUniforms.uSunMatrix.value.copy(sun.shadow.matrix);
    sunUniforms.uSunColor.value.copy(sun.color).multiplyScalar(sun.intensity);
    sunUniforms.uSunDir.value.copy(SUN_DIR);
    sunUniforms.uAmbient.value.copy(hemi.color).multiplyScalar(hemi.intensity);
  };
  update.setMood = (name) => { name = name || 'base'; if (name === mood) return; from = JSON.parse(JSON.stringify(cur)); mood = name; k = 0; };
  update.sun = sun;

  update.ready = Promise.all(['bay', 'east', 'props', 'west'].map((n) => new GLTFLoader().loadAsync(`./assets/models/arena/${n}.glb`))).then((gltfs) => {
    const kit = new Kit(); gltfs.forEach((g) => kit.add(g));
    const b = new Builder(kit, { shade: (x, y, z) => 0.78 + 0.22 * Math.min(1, y / 12) });
    const bay = 38 / 7;
    for (const s of [-1, 1]) {
      for (let j = 0; j < 8; j++) for (const name of ['pier', 'vshaft_a', 'vshaft_b', 'vshaft_c']) b.place(name, { x: s * 13, z: -19 + j * bay, sx: s }, { zone: `pier${j}`, cast: name === 'pier', mirror: name === 'pier' });
      for (let j = 0; j < 7; j++) {
        const pos = { x: s * 13, z: -19 + (j + 0.5) * bay, sx: s };
        b.place('arcade_full', pos, { zone: `bay${j}` });
        for (const name of ['trif_full', j === 3 && s === -1 ? 'clere_jambs' : 'clere_full']) b.place(name, pos, { zone: `bay${j}`, mirror: false });
        b.place('aisle_full', pos, { zone: `aisle${j}`, tint: 0.7, mirror: false });
      }
    }
    for (const j of [0, 3, 7]) b.place('rib_full', { z: -19 + j * bay }, { zone: 'vault', cast: false, mirror: false });
    b.place('east_wall', {}, { zone: 'east' }); b.place('dais', {}, { zone: 'east' }); b.place('west_wall', {}, { zone: 'west', mirror: false });
    for (let i = 0; i < 10; i++) b.place(i % 2 ? 'rubble_a' : 'rubble_b', { x: (i % 2 ? 1 : -1) * (12.5 + rnd() * 2), z: -17 + rnd() * 33, ry: rnd() * 6 }, { zone: 'edges', s: 0.6, mirror: false });
    const architecture = b.build({ plain, ashlar, pave, iron, wood, foliage: plain });
    architecture.scale.setScalar(0.85); architecture.updateMatrixWorld(true); scene.add(architecture);
    update(0);
    const rt = new T.WebGLCubeRenderTarget(128, { type: T.HalfFloatType }), cube = new T.CubeCamera(0.1, 80, rt);
    cube.position.set(0, 2, 0); cube.layers.enable(2); floor.visible = false; dust.visible = false; cube.update(renderer, scene); floor.visible = true; dust.visible = true;
    scene.environment = rt.texture; scene.environmentIntensity = 0.4;
  });
  return update;
}
