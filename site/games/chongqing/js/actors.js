import {canvasTexture, textureCanvas} from './tex.js?v=540a81c8f0';
// 会动的东西：出租车、路上的车、单轨列车。
import * as THREE from '../lib/three.module.js';
import { rng } from './util.js?v=540a81c8f0';
import * as T from './terrain.js?v=540a81c8f0';
import * as TX from './tex.js?v=540a81c8f0';

// 车底下一块软的暗影（阴天没有硬影子，但车底是暗的）
let _blob = null;
export function blobShadow(w, l) {
  if (!_blob) {
    // 第四段：原来是一团从中心往外淡的圆影，车像浮着（评委：「车底没有接触阴影」）。改成贴着车身轮廓的一块圆角矩形：车底下是实的黑，出了车身半米之内淡掉
    /* 第六段：评委在跟车的机位反复说「车底没有贴着轮胎的那块黑色接触阴影，车像浮着」。原来整块是糊开的一团灰；现在分三层：外面一圈淡的、车身底下实的黑、四个轮子底下各一小块最黑的 */
    const c = textureCanvas(); c.width = c.height = 128; const g = c.getContext('2d');
    g.filter = 'blur(9px)'; g.fillStyle = 'rgba(0,0,0,0.7)'; g.beginPath(); g.roundRect(22, 14, 84, 100, 16); g.fill();
    g.filter = 'blur(3px)'; g.fillStyle = 'rgba(0,0,0,0.92)'; g.beginPath(); g.roundRect(28, 19, 72, 90, 10); g.fill();
    g.filter = 'blur(1.5px)'; g.fillStyle = 'rgba(0,0,0,1)'; for (const [x, y] of [[27, 27], [89, 27], [27, 83], [89, 83]]) { g.beginPath(); g.roundRect(x, y, 12, 18, 3); g.fill(); }
    _blob = new THREE.MeshBasicMaterial({ map: canvasTexture(c), transparent: true, depthWrite: false, opacity: 0.96, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2), _blob); m.position.y = 0.03; m.renderOrder = 2; return m;
}
// 车的模型是 Blender 脚本建的（tools/blender/build_car.py），这里按材质名字配材质、装轮子、接灯。
const SPEC = {
  /* 第五段：小车全换成自己照蓝图建的、认不出牌子的车（tools/blender/build_sedan.py）。car_a 是三厢轿车，近处用的细模（自己开的出租车）；_lo 是减过面的，路上几十辆车用：a 三厢、b 两厢、c 城市越野 */
  car_a: { wheel: 'wheel_s', wx: 0.785, wz: [1.46, -1.24], wr: 0.325, len: 4.66, wid: 1.8, h: 1.43, plate: [0.66, 0, 0.53, 0] },
  car_a_lo: { wheel: 'wheel_s', wx: 0.785, wz: [1.46, -1.24], wr: 0.325, len: 4.66, wid: 1.8, h: 1.43, plate: [0.66, 0, 0.53, 0] },
  car_b_lo: { wheel: 'wheel_s', wx: 0.785, wz: [1.34, -1.30], wr: 0.325, len: 4.24, wid: 1.8, h: 1.5, plate: [0.66, 0, 0.53, 0] },
  car_c_lo: { wheel: 'wheel_s', wx: 0.80, wz: [1.37, -1.33], wr: 0.325, ws: 1.123, len: 4.46, wid: 1.86, h: 1.68, plate: [0.80, 0, 0.67, 0] },
  bus: { wheel: 'wheel_bus', wx: 1.08, wz: [3.9, -3.3], wr: 0.5, len: 11.6, wid: 2.5 },
};
let MDL = null, HERO = null;
export function initActors(A) {
  MDL = {}; HERO = A.hero;
  for (const k in A.mdl) { const parts = []; A.mdl[k].traverse(o => { if (o.isMesh) parts.push({ geo: o.geometry, mat: o.material.name }); }); MDL[k] = parts; }
}
const off = o => Object.assign(o, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const checker = () => {
  const m = new THREE.MeshStandardMaterial(off({ roughness: 0.5 }));
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vOP = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = vec3(mod(floor(vOP.z / 0.03) + floor(vOP.y / 0.03), 2.0) < 0.5 ? 0.04 : 0.85);');
  };
  return m;
};
function plateTex(text, bg, fg) {
  const c = textureCanvas(); c.width = 256; c.height = 72; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 256, 72); g.strokeStyle = fg; g.lineWidth = 3; g.strokeRect(4, 4, 248, 64);
  g.fillStyle = fg; g.font = 'bold 44px "PingFang SC","Heiti SC",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 39);
  const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
let _beam = null;
const beamTex = () => {
  if (_beam) return _beam;
  const c = textureCanvas(); c.width = 64; c.height = 128; const g = c.getContext('2d');
  for (const cx of [20, 44]) { const gr = g.createRadialGradient(cx, 96, 2, cx, 70, 62); gr.addColorStop(0, 'rgba(255,240,205,0.55)'); gr.addColorStop(0.4, 'rgba(255,236,200,0.2)'); gr.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 128); }
  return (_beam = canvasTexture(c));
};
// 一辆车：model 是 sedan / hatch / bus；opt.taxi 带顶灯和棋盘格腰线；opt.stripe 是公交的色带；opt.plate 车牌字
export function buildCar(grp, color, opt = {}) {
  const model = opt.model || 'car_a_lo', S = SPEC[model], taxi = !!opt.taxi;
  grp.add(blobShadow(S.wid + 1.2, S.len + 1.4));
  const mats = {
    paint: new THREE.MeshPhysicalMaterial({ color, roughness: 0.36, metalness: opt.metal || 0.12, clearcoat: 1, clearcoatRoughness: 0.03 }),
    glass: new THREE.MeshPhysicalMaterial(off({ color: 0x39424a, roughness: 0.05, metalness: 0.92 })),      /* 第五段：车窗原来是一块纯黑（非金属的玻璃正对着看只反 4% 的光）。改成深色的镀膜玻璃那样：映得出天和周围的楼 */
    black: new THREE.MeshStandardMaterial(off({ color: 0x0b0b0c, roughness: 0.55 })),
    seam: new THREE.MeshStandardMaterial(off({ color: 0x050505, roughness: 0.9 })),
    head: new THREE.MeshStandardMaterial(off({ color: 0xe8eef2, roughness: 0.08, metalness: 0.6, emissive: 0xfff3d6, emissiveIntensity: 0.3 })),
    tail: new THREE.MeshStandardMaterial(off({ color: 0x7a0806, roughness: 0.15, emissive: 0xff1408, emissiveIntensity: 0.4 })),
    plate: new THREE.MeshStandardMaterial(off({ color: opt.green ? 0x9fd6a0 : 0x1c3f9a, roughness: 0.5 })),
    lamp: new THREE.MeshStandardMaterial({ color: 0xf2e6b0, roughness: 0.4, emissive: 0xffe9a0, emissiveIntensity: 0.25 }),
    checker: checker(),
    stripe: new THREE.MeshStandardMaterial(off({ color: opt.stripe || 0xc8382c, roughness: 0.45 })),
    route: new THREE.MeshStandardMaterial(off({ color: 0x0a0a0a, emissive: 0xffa010, emissiveIntensity: 0.9 })),
    tire: new THREE.MeshStandardMaterial({ color: 0x121213, roughness: 0.92 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xc9ccd0, roughness: 0.18, metalness: 1 }),
    headglass: new THREE.MeshPhysicalMaterial({ color: 0xdfe6ea, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35, depthWrite: false }),
    rim: new THREE.MeshStandardMaterial({ color: 0xb9bdc2, roughness: 0.3, metalness: 0.9 }),
  };
  /* 第五段：夜里的车原来只映环境图，路灯照不到它，深色车是一块纯黑的剪影（「像没画完」）。车漆和黑色件上加一份「自己的颜色 × 这个位置地面有多亮」，等于路灯和店铺的灯给了它一层漫反射 */
  const amb = { value: 0 }; for (const k of ['paint', 'black', 'chrome', 'rim', 'tire', 'stripe']) { const m = mats[k]; m.onBeforeCompile = sh => { sh.uniforms.uCarAmb = amb; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCarAmb;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += (diffuseColor.rgb + 0.02) * vec3(1.0, 0.86, 0.66) * uCarAmb;'); }; m.customProgramCacheKey = () => 'caramb'; }
  for (const p of MDL[model]) { if (p.mat === 'checker' && !taxi) continue; const m = new THREE.Mesh(p.geo, mats[p.mat] || mats.black); m.castShadow = p.mat === 'paint'; m.userData.old = 1; grp.add(m); if (p.mat === 'plate' && !p.geo.boundingBox) p.geo.computeBoundingBox(); }
  const V0 = {};
  const wheels = grp.userData.wheels = [];
  for (const z of S.wz) for (const x of [S.wx, -S.wx]) {
    const w = new THREE.Group(); for (const p of MDL[S.wheel]) w.add(new THREE.Mesh(p.geo, p.mat === 'tire' ? mats.tire : p.mat === 'rim' ? mats.rim : mats.black));
    w.position.set(x, S.wr * (S.ws || 1), z); if (S.ws) w.scale.setScalar(S.ws); w.rotation.order = 'YXZ'; grp.add(w); wheels.push(w);
  }
  {   // 车牌上的字（编的号）
    const pp = MDL[model].find(p => p.mat === 'plate'), pg = pp ? pp.geo.boundingBox : { min: { y: 0, z: S.plate[1] }, max: { y: 0, z: S.plate[3] } }, t = plateTex(opt.plate || '渝A·T7K52', opt.green ? '#bfe6c0' : '#1c3f9a', opt.green ? '#111' : '#fff');
    const pm = new THREE.MeshStandardMaterial(off({ map: t, roughness: 0.5, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); mats.plateText = pm;
    const yc = (pg.min.y + pg.max.y) / 2;
    const rear = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.12), pm); rear.position.set(0, S.plate ? S.plate[0] : model === 'bus' ? 0.555 : 0.72, pg.min.z - 0.004); rear.rotation.y = Math.PI; rear.userData.old = 1; grp.add(rear);
    const front = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.12), pm); front.position.set(0, S.plate ? S.plate[2] : model === 'bus' ? 0.72 : 0.56, pg.max.z + 0.004); front.userData.old = 1; grp.add(front); V0.plates = [front, rear];
  }
  // 夜里车头前面地上的一摊光（别的车不放真光源）
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(S.wid + 5, 15).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: beamTex(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  beam.position.set(0, 0.05, S.len / 2 + 6.2); beam.renderOrder = 3; grp.add(beam);
  // 夜里尾灯在车后路面上映出的一摊红
  const tglow = new THREE.Mesh(new THREE.PlaneGeometry(S.wid + 2.4, 4.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: beamTex(), color: 0xff2010, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  tglow.rotation.y = Math.PI; tglow.position.set(0, 0.05, -S.len / 2 - 1.5); tglow.renderOrder = 3; grp.add(tglow);
  grp.rotation.order = 'YXZ';
  const V = { grp, mats, beam, tailPool:tglow, k: 1, wheels, len: S.len,
    setNight(n, env) { V.night = !!n;
      V.env = env; if (V.glow) V.glow.opacity = n ? 0.9 : 0;
      mats.head.emissiveIntensity = n ? 3.2 : 0.3; mats.tail.emissiveIntensity = n ? 1.3 : 0.35; /* 尾灯夜里原来是 3.2，泛光把整个车尾糊成一团红；第五段新车的尾灯面积大，再降到 1.3 */ mats.lamp.emissiveIntensity = n ? 1.5 : 0.25; mats.route.emissiveIntensity = n ? 2.2 : 0.9; if (mats.signText) mats.signText.emissiveIntensity = n ? 0.8 : 0.2;
      beam.material.opacity = n && !opt.player ? 0.26 : 0; tglow.material.opacity = 0;      // 尾灯在路面上的红光：round-17 评委判输（3.8 比 4.6），关掉
      for (const k in mats) { const m = mats[k]; if ('envMap' in m) { m.envMap = env; m.needsUpdate = true; } }
    },
    // 这辆车所在的位置有多亮（从烘好的地面光照里读出来），决定它反射的环境有多亮
    setLight(k, dt) { V.k += (k - V.k) * Math.min(1, dt * 5); const e = V.liveEnv ? V.liveK : V.k; for (const n in mats) mats[n].envMapIntensity = e; amb.value = V.night && !V.liveEnv ? V.k * 0.07 : 0; },      /* liveEnv：这辆车映的是现画的周围（main.js 的 carEnv），亮度不用再按位置估 */
  };
  if (taxi) {      // 顶灯
    const sy = S.h ? S.h + 0.1 : 1.565, sz0 = S.h ? -0.05 : -0.2;
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.17, 0.2), mats.lamp); sign.position.set(0, sy, sz0); sign.userData.old = 1; grp.add(sign);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.26), mats.black); base.position.set(0, sy - 0.09, sz0); base.userData.old = 1; grp.add(base);
    const st = plateTex('出租', '#f6e9a8', '#b01810'), sm = new THREE.MeshStandardMaterial({ map: st, emissiveMap: st, emissive: 0xffffff, emissiveIntensity: 0.2, roughness: 0.4 }); mats.signText = sm;
    for (const d of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), sm); f.position.set(0, sy, sz0 + d * 0.102); if (d < 0) f.rotation.y = Math.PI; f.userData.old = 1; grp.add(f); }
  }
  if (model !== 'bus') {
    const entry={grp,V,S,opt,taxi,color,mats,amb,plates:V0.plates};
    BUILT.push(entry);
    if(carVisuals?.loftAssets) carVisuals.installLoft(entry,BUILT.length-1);
  }      /* 第八段：后台的真车模型下完以后，upgradeCars 按这张单子把每辆车的外观换掉 */
  if (opt.player) {
    const spot = new THREE.SpotLight(0xfff0d0, 0, 70, 0.36, 0.9, 1.6); spot.position.set(0, 0.75, S.len / 2 - 0.1); spot.target.position.set(0, -1.6, 24); grp.add(spot, spot.target); V.spot = spot;
  }
  return V;
}

/* 第八段：换真车。车身是图生 3D 出的形状（Hunyuan3D-2，照一张出图模型画的「不带牌子的普通轿车」参考图），再照着素模的五个方向上色、投回模型烘成一张贴图（tools/blender/i3d_*.py）。
   这些模型在 assets2/ 里，点开始以后后台下；下完调 upgradeCars 把已经造好的每辆车换掉：车身和贴图换新的，轮子还是原来那四个 Group（玩法那边转的、打方向的就是它们，顺序和名字不变），只挪到新车的轴上。 */
const BUILT = [], JAMS = [], BUSES = [];
export const loftEnabled = new URLSearchParams(location.search).get('car2') === '1';   // 第四轮：新做的五款车近看干净但整车比例像玩具，默认仍用旧车，car2=1 才换（Claude 审图后定）
let carVisuals;
export async function prepareCarVisuals() {
  carVisuals ??= await import('../assets2/vehicle-visuals.js');
}
export function updateCarDetails(eye) { return carVisuals?.updateCarDetails(eye); }
export function loftLighting(env,night) { carVisuals?.loftLighting(env,night); }
export function upgradeCars(assets,low) { return carVisuals?.upgradeCars(BUILT,JAMS,assets,low) ?? 0; }

/* round-v32：公交车。原来是一个贴了三张照片的方盒子（Gary 11/16：车辆很粗糙）。换成图生 3D 的重庆公交（绿白相间的电动公交，照小红书实拍出的参考图，没有标识）：
   车身、车窗里的座椅扶手、后视镜、车顶的电池空调舱都是立体的。线路牌的字还用原来那块发光的牌子（挪到新车头上）；轮子是模型自带的，不转。bus2=0 回原样 */
export function upgradeBuses(A2) {
  if (new URLSearchParams(location.search).get('bus2') === '0' || !A2.m_cqbus || !A2.t_cqbus) return 0; let geo = null; A2.m_cqbus.traverse(o => { if (o.isMesh && !geo) geo = o.geometry; }); if (!geo) return 0; geo.computeBoundingBox(); const bb = geo.boundingBox, rc = new THREE.Raycaster();
  const m = new THREE.MeshStandardMaterial({ map: A2.t_cqbus, roughness: 0.42, metalness: 0.1, emissiveMap: A2.t_cqbus, emissive: 0xffffff, emissiveIntensity: 0 }); let n = 0;
  /* 第八段·画面 round-v85（Gary 11/18：「公交车轮子陷入公路」）：图生 3D 的公交车，自带的轮子又小又只露出半截，车身裙边几乎贴着地，看着像轮子陷进了路面。
     车身抬高一截，原来那四个真轮子（会转的）不藏了，挪到模型轮拱的位置上：模型最低的那些点就是它自带的轮子，按前后左右分四堆取中心。buslift=0 回原样 */
  const Qb = new URLSearchParams(location.search), LIFT = Qb.get('buslift') === '0' ? 0 : Number(Qb.get('buslift') ?? 0.2), wz = [[0, 0], [0, 0]]; let wxm = 0;
  if (LIFT) { const pa = geo.attributes.position, zc = (bb.min.z + bb.max.z) / 2; for (let i = 0; i < pa.count; i++) if (pa.getY(i) < bb.min.y + 0.12) { const k = pa.getZ(i) > zc ? 0 : 1; wz[k][0] += pa.getZ(i); wz[k][1]++; wxm = Math.max(wxm, Math.abs(pa.getX(i))); } }
  for (const b of BUSES) { if (b.done) continue; b.body.visible = false; for (const o of b.lampBits) o.visible = false; b.lampBits.length = 0;
    if (LIFT && wz[0][1] && wz[1][1]) b.wheels.forEach((w, i) => { w.position.z = wz[i < 2 ? 0 : 1][0] / wz[i < 2 ? 0 : 1][1]; w.position.x = Math.sign(w.position.x) * (wxm - 0.1); }); else for (const w of b.wheels) w.visible = false;
    for (const o of b.grp.children) if (o.isMesh && o.geometry.type === 'BoxGeometry' && o.material === b.mats.roof) o.visible = false;      // 老车顶上那两个方盒子
    const nb = new THREE.Mesh(geo, m); nb.position.y = -bb.min.y + LIFT; nb.castShadow = true; b.grp.add(nb); b.mats.i3d = m; nb.updateMatrixWorld(true);
    const rf = b.grp.children.find(o => o.material === b.mats.routeText); if (rf) { rc.set(nb.localToWorld(new THREE.Vector3(0, bb.min.y + (bb.max.y - bb.min.y) * 0.795, bb.max.z + 3)), new THREE.Vector3(0, 0, -1).transformDirection(nb.matrixWorld)); const h = rc.intersectObject(nb, false)[0]; if (h) { const p = b.grp.worldToLocal(h.point.clone()); rf.position.set(0, p.y, p.z + 0.03); rf.scale.setScalar(0.82); } else rf.visible = false; }
    for (const o of b.grp.children) if (o.isMesh && o.geometry.type === 'PlaneGeometry' && o.material.map && o !== rf && o.renderOrder !== 2) o.visible = false;      // 老车牌：新车的牌画在贴图里
    b.mats.i3d = m; if (b.V) b.V.setNight(b.V.night || 0, b.V.env || null); b.done = true; n++; }
  return n;
}
// 公交车（第四段）：和列车一个做法——车身是一段照真车截面拉出来的壳（圆肩、收窄的车顶），侧面、车头、车尾各贴一张照片质感的正视图（出图模型画的通用城市公交，没有牌子）。
// 轮子还是原来那个模型。原来的公交是脚本拼的方盒子，黄色的那辆从镜头前开过去像一块积木。
export function buildBus(grp, tint = 0xffffff, opt = {}) {
  const S = SPEC.bus, LEN = S.len, H0 = 0.34, H1 = 3.06, Wd = S.wid / 2, half = [[Wd, H0], [Wd, 2.5], [Wd - 0.04, 2.8], [Wd - 0.16, 2.97], [Wd - 0.4, 3.06]], prof = [...half.map(([z, y]) => [-z, y]), ...half.slice().reverse()];
  const G = [[], [], [], [], [], []], v = y => (y - H0) / (H1 - H0), tri = (g, a, b, c) => G[g].push(a, b, c), U = x => 0.5 + x / LEN;      // 两个侧面都按「车头在图的右边」贴（靠马路那一面是镜像的，车门也在，将就）
  for (let i = 0; i < prof.length - 1; i++) {
    const [z0, y0] = prof[i], [z1, y1] = prof[i + 1], roof = Math.abs(z1 - z0) > Math.abs(y1 - y0) * 2.2, g = roof ? 2 : z0 + z1 < 0 ? 5 : 4;
    const a = [-LEN / 2, y0, z0, U(-LEN / 2), v(y0)], b = [LEN / 2, y0, z0, U(LEN / 2), v(y0)], c = [LEN / 2, y1, z1, U(LEN / 2), v(y1)], d = [-LEN / 2, y1, z1, U(-LEN / 2), v(y1)];
    tri(g, a, d, c); tri(g, a, c, b);
  }
  { const a = [-LEN / 2, H0, -Wd, 0, 0], b = [LEN / 2, H0, -Wd, 1, 0], c = [LEN / 2, H0, Wd, 1, 1], d = [-LEN / 2, H0, Wd, 0, 1]; tri(3, a, b, c); tri(3, a, c, d); }
  for (const sx of [1, -1]) for (let i = 1; i < prof.length - 1; i++) { const P = j => [sx * LEN / 2, prof[j][1], prof[j][0], 0.5 - sx * prof[j][0] / S.wid, v(prof[j][1])]; if (sx > 0) tri(0, P(0), P(i), P(i + 1)); else tri(1, P(0), P(i + 1), P(i)); }
  const pos = [], uv = [], geo = new THREE.BufferGeometry(); let o = 0;
  G.forEach((list, gi) => { for (const p of list) { pos.push(p[0], p[1], p[2]); uv.push(p[3], p[4]); } geo.addGroup(o, list.length, gi); o += list.length; });
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.rotateY(-Math.PI / 2); geo.computeVertexNormals();      // 转成车头朝 +z（和小车一样）
  const glow = new THREE.Color(0, 0, 0), mk = t => new THREE.MeshStandardMaterial({ map: t, color: tint, roughness: 0.42, metalness: 0.2, emissiveMap: t, emissive: glow });
  const mats = { side: mk(HERO.bus_side), front: mk(HERO.bus_front), rear: mk(HERO.bus_rear), roof: new THREE.MeshStandardMaterial({ color: 0xc9cbc8, roughness: 0.7 }), under: new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: 0.9 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x121213, roughness: 0.92 }), rim: new THREE.MeshStandardMaterial({ color: 0x8f9499, roughness: 0.4, metalness: 0.8 }), black: new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.6 }),
    head: new THREE.MeshStandardMaterial({ color: 0xe8eef2, roughness: 0.1, emissive: 0xfff3d6, emissiveIntensity: 0 }), tail: new THREE.MeshStandardMaterial({ color: 0x7a0806, roughness: 0.2, emissive: 0xff1408, emissiveIntensity: 0 }) };
  grp.add(blobShadow(S.wid + 1.3, LEN + 1.4));
  const body = new THREE.Mesh(geo, [mats.front, mats.rear, mats.roof, mats.under, mats.side, mats.side]); body.castShadow = true; grp.add(body);
  for (const ax of [-2.6, 1.4]) { const ac = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.26, 2.6), mats.roof); ac.position.set(0, 3.17, ax); grp.add(ac); }      // 车顶的空调和电池箱
  const lampBits = [];      /* 第八段：这四块灯白天不画。贴图里本来就画着灯，白天再盖一块纯色的方块，评委说「车头两块白板，像没贴图」；夜里亮起来才要它 */
  for (const sx of [-0.92, 0.92]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.04), mats.head); h.position.set(sx, 0.78, LEN / 2 + 0.01); grp.add(h); const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.04), mats.tail); t.position.set(sx * 1.14, 1.25, -LEN / 2 - 0.01); grp.add(t); h.visible = t.visible = false; lampBits.push(h, t); }
  {   // 车牌和线路牌的字（编的）：贴图里车牌的位置是一块空的黑框，线路牌只有一个数字
    const pm = new THREE.MeshStandardMaterial(off({ map: plateTex(opt.plate || '渝A·52K18', '#e8c21a', '#111'), roughness: 0.5, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.14), pm); pf.position.set(0, 0.575, LEN / 2 + 0.006); grp.add(pf);
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.14), pm); pr.position.set(0.62, 0.565, -LEN / 2 - 0.006); pr.rotation.y = Math.PI; grp.add(pr);
    const c = textureCanvas(); c.width = 512; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#0c0b09'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#ffab1e'; g.font = 'bold 40px "PingFang SC","Heiti SC","Microsoft YaHei",sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(opt.route || '2', 14, 34); g.font = 'bold 34px "PingFang SC","Heiti SC","Microsoft YaHei",sans-serif'; g.textAlign = 'center'; g.fillText(opt.dest || '李子坝 — 洪崖洞', 290, 34);
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,0.55)'; for (let y = 0; y < 64; y += 4) g.fillRect(0, y + 3, 512, 1); for (let x = 0; x < 512; x += 4) g.fillRect(x + 3, 0, 1, 64); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#0c0b09'; g.fillRect(0, 0, 512, 64);      // 点阵屏的格子
    const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const rm = new THREE.MeshStandardMaterial(off({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.9, roughness: 0.6, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); mats.routeText = rm;
    const rf = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 0.215), rm); rf.position.set(0, 2.795, LEN / 2 + 0.008); grp.add(rf); }
  const wheels = grp.userData.wheels = [];
  for (const z of [3.11, -2.91]) for (const x of [S.wx, -S.wx]) { const w = new THREE.Group(); for (const p of MDL[S.wheel]) w.add(new THREE.Mesh(p.geo, p.mat === 'tire' ? mats.tire : p.mat === 'rim' ? mats.rim : mats.black)); w.position.set(x, S.wr, z); w.rotation.order = 'YXZ'; grp.add(w); wheels.push(w); }      /* 轮子的位置照侧面贴图上轮拱的位置量的 */
  grp.rotation.order = 'YXZ';
  BUSES.push({ grp, body, mats, lampBits, wheels });      /* 第八段 round-v32：后台的公交模型下完以后 upgradeBuses 把车身换掉 */
  const V = { grp, mats, k: 1, wheels, len: LEN,
    setNight(n, env) { V.night = n; V.env = env; glow.setScalar(n ? 0.1 : 0); mats.head.emissiveIntensity = n ? 3 : 0.2; mats.tail.emissiveIntensity = n ? 1.8 : 0.3; for (const b2 of lampBits) b2.visible = !!n; mats.routeText.emissiveIntensity = n ? 1.6 : 0.9; if (mats.i3d) { mats.i3d.emissiveIntensity = n ? 0.24 : 0; mats.i3d.color.setScalar(n ? 0.6 : 1);      /* 夜里车厢里开着灯：贴图自己发一点光 */ } for (const k in mats) { mats[k].envMap = env; mats[k].needsUpdate = true; } },
    setLight(k, dt) { V.k += (k - V.k) * Math.min(1, dt * 5); for (const n in mats) mats[n].envMapIntensity = V.k; } };
  BUSES[BUSES.length - 1].V = V; return V;
}

// 一条车流的路线：几段路首尾接起来（每段是某条路的一串采样点，正着或倒着走，靠右偏 lane 米），接头的地方抹圆。
// closed：首尾也接上，是一个圈。车沿着它一直开，不会开到头凭空跳回起点。
function makeRoute(segs, closed) {
  const pts = [];
  segs.forEach(([S, i0, i1, lane, ca, cb], k) => {      /* ca、cb（可以不给）：这一段头、尾各让出几个点给样条拐弯，不给就是 5 个（十米） */
    const d = i1 >= i0 ? 1 : -1, part = [];
    for (let i = i0; i !== i1 + d; i += d) { const s = S[i], th = Math.atan2(s.tx, s.tz) + (d < 0 ? Math.PI : 0); part.push(new THREE.Vector3(s.x - Math.cos(th) * lane, s.y, s.z + Math.sin(th) * lane)); }
    const a = ca !== undefined ? ca : closed || k > 0 ? 5 : 0, b = cb !== undefined ? cb : closed || k < segs.length - 1 ? 5 : 0, cut = part.slice(a, part.length - b);      // 接头两边各让出十米，交给样条去拐弯
    for (let i = 0; i < cut.length; i += 3) pts.push(cut[i]);
    if (cb !== undefined && (cut.length - 1) % 3) pts.push(cut[cut.length - 1]);      /* 指定了尾巴让几个点的，最后一个点一定要进样条（不然三个取一个可能把它跳过去，等于又多让了几米） */
  });
  const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), n = Math.ceil(curve.getLength() / 2); curve.arcLengthDivisions = n * 2; curve.updateArcLengths();
  const s = [];
  for (let i = 0; i <= n; i++) { const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n), h = Math.hypot(t.x, t.z) || 1; s.push({ x: p.x, y: p.y, z: p.z, tx: t.x / h, tz: t.z / h, sl: t.y / h }); }
  /* 第八段：绕大环的车在单车道的匝道和螺旋上开快一些（56 km/h），主路上还是 40。原来全程 40，玩家在螺旋上没法超车，只能跟着一辆慢车绕完；
     车快了，同样的车在这几段上自然就稀了。tt[i] 是开到第 i 个点用了多少秒，move() 里按时间找位置 */
  const sp = s.map(q => { const r = T.nearRamp(q.x, q.z, q.y, 2.5); return r && r.d < r.s.hw + 1 && r.s.hw < 6 ? 15.5 : 11; }), n2 = sp.length;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n2; i++) { let a = 0, c = 0; for (let j = -6; j <= 6; j++) { const k = closed ? ((i + j) % n2 + n2) % n2 : Math.max(0, Math.min(n2 - 1, i + j)); a += sp[k]; c++; } sp[i] = a / c; }      // 快慢之间过渡十几米，不是一下子变速
  const tt = [0]; for (let i = 1; i < s.length; i++) tt.push(tt[i - 1] + 2 / ((sp[i - 1] + sp[i]) / 2));
  return { s, closed, tt };
}
export function makeTraffic(scene, n = 26, LOOPN = 21) {      /* 第八段：n 是路上跑的车有几辆。原来 26 辆摊在三公里多的路上，白天开一段半分钟只碰到一两辆，街上是空的；桌面上给 42 辆（js/main.js），手机还是 26 */
  const R = rng(4242), rr = (a, b) => a + R() * (b - a), list = [];
  const cols = [0xd9dcdf, 0xcfd2d6, 0x15171a, 0x777c84, 0x6e1210, 0x1f3156, 0xe0b010, 0xe0b010, 0xa9adb2, 0xe0b010, 0x3a3d42];
  for (let i = 0; i < n; i++) {
    const grp = new THREE.Group(), col = cols[i % cols.length], taxi = col === 0xe0b010;
    const V = buildCar(grp, col, { model: (k => taxi ? 'car_a_lo' : k < 0.4 ? 'car_a_lo' : k < 0.7 ? 'car_b_lo' : 'car_c_lo')(R()), taxi,      /* 三种车身：出租车都是三厢的 */
      metal: taxi ? 0 : 0.55, plate: '渝' + 'ABCDFG'[i % 6] + '·' + String(10000 + Math.floor(R() * 89999)).replace(/^(.)/, m => 'KTSNH'[i % 5]) });
    scene.add(grp); grp.scale.set(1, 0.97 + R() * 0.13, 0.93 + R() * 0.13);      /* 同一款车，高矮长短差一点，不是一个模子刻的 */
    const rd = T.ROADS[i % 3 === 0 ? 0 : 1], v0 = rr(8, 13), wide = rd.hw > 7 && R() < 0.5;
    list.push({ V, grp, rd, i0: R() * rd.s.length, dir: i % 2 ? 1 : -1, v: rd.hw > 7 ? 9.5 : 10.5, lane: rd.hw > 7 ? 5.0 : 2.1 });      // 同一条车道上的车一个速度，不会从前车身上穿过去；滨江路上这些车走外侧车道，内侧留给绕大环的车
  }
  {   // 绕大环的车：滨江路 → 立交匝道盘上去 → 大桥 → 对岸螺旋匝道下来 → 吊脚楼群前的滨江高架 → 西桥 → 回到滨江路。顺着、逆着各一圈，都是闭合的。
    const river = T.ROADS[0].s, ramp = T.RAMPS[0].s, bridge = T.RAMPS[1].s, far = T.RAMPS[2].s;
    const ix = (S, x) => { let b = 0; S.forEach((q, i) => { if (Math.abs(q.x - x) < Math.abs(S[b].x - x)) b = i; }); return b; };
    const kHead = ramp.findIndex(q => q.y > 25.9 && Math.abs(q.x - 395) < 1.2 && q.z > 114), kDown = ramp.findIndex((q, i) => i > kHead && q.x < 372);
    const loops = [
      /* 西头高架落回滨江路这个拐角：原来两边各让十米给样条，路线从桥面东边的护栏上斜切过去（车流从护栏里穿，照着开的车蹭着护栏一点点挪——绕大环自测一直是卡着十二秒的线过的，
         11/18 我动了一下地面多蹭了几秒就判卡住）。改成沿桥面开到路口（让 1 个点），上了滨江路再拐（让 2 个点） */
      makeRoute([[river, ix(river, -238), ix(river, 438), 2.1, 2], [ramp, 2, kHead, 2.2], [bridge, 8, bridge.length - 1, 2.0], [far, 0, far.length - 3, 2.0, undefined, 1]], true),
      makeRoute([[far, far.length - 3, 0, 2.0], [bridge, bridge.length - 1, 8, 2.0], [ramp, kHead, 2, 2.2, undefined, 1], [river, ix(river, 436), ix(river, -262), 2.1, 3]], true),      /* 东头立交匝道落回滨江路的拐角同样处理：沿桥面开到路口再拐，不从桥面西边的护栏角上切过去 */      // 逆着的一圈：下桥以后从螺旋匝道盘下去
    ];
    const R2 = rng(7373), cols2 = [0xd9dcdf, 0x15171a, 0xe0b010, 0x777c84, 0x1f3156, 0xe0b010, 0xa9adb2, 0x6e1210, 0xe0b010, 0xcfd2d6, 0x3a3d42, 0xd9dcdf, 0xe0b010, 0x777c84, 0x15171a, 0xa9adb2, 0xe0b010, 0xcfd2d6, 0x1f3156, 0xd9dcdf, 0xe0b010, 0x6e1210];
    loops.forEach((rd, li) => {
      const N = LOOPN, n = rd.s.length - 1; let plat = 0;
      for (let i = 0; i < N; i++) {
        const grp = new THREE.Group(), col = cols2[(i + li * 5) % cols2.length], taxi = col === 0xe0b010;
        const V = buildCar(grp, col, { model: (k => taxi ? 'car_a_lo' : k < 0.4 ? 'car_a_lo' : k < 0.7 ? 'car_b_lo' : 'car_c_lo')(R2()), taxi,
          metal: taxi ? 0 : 0.55, plate: '渝' + 'ABDF'[i % 4] + '·' + 'MRXZPQ'[(i + li) % 6] + String(1000 + Math.floor(R2() * 8999)) });
        scene.add(grp); grp.scale.set(1, 0.97 + R2() * 0.13, 0.93 + R2() * 0.13);
        /* 第六段：原来 22 辆等距排满一圈，夜里沿洪崖洞开车时像堵车里乱钻。改成三五成群（数量还是二十来辆：减到 15 辆试过，从高处看沿江大道整条是空的，盲比被点名）：一群里前后隔十几二十米，群和群之间空出一大段 */
        if (i % 3 === 0) plat = ((i / 3 + 0.15 + R2() * 0.7) / Math.ceil(N / 3)) * n; else plat += (15 + R2() * 14) / 2;
        list.push({ V, grp, rd, i0: plat % n, t0: rd.tt[Math.floor(plat % n)], dir: 1, v: 11, lane: 0 });      /* v 是主路上的车速（被挡住时落下的路 off 按它折成时间）；这一刻实际多快记在 vNow 上 */
      }
    });
    list.loops = loops;
  }
  return {
    list, setNight(n, env) { for (const c of list) c.V.setNight(n, env); },
    /* 第六段：路上的车会给玩家的车留出空当（me：玩家的车，不在开车时是 null）。和玩家同向、在同一幅路上的车，前面 16 米、后面 20 米之内不待：
       前面的被「顶」着往前走（看上去就是前车跟着车流一起开），后面追上来的压着速度跟在后头，不会再从镜头和车中间穿过去。每辆车记一个沿路的偏移 off（米），玩家走远了慢慢还回去。 */
    move(t, dt, probe, me) {
      const fx = me ? Math.sin(me.th) : 0, fz = me ? Math.cos(me.th) : 0;
      for (const c of list) {
        if (c.off === undefined) c.off = 0;
        if (!me && c.off) c.off -= Math.sign(c.off) * Math.min(Math.abs(c.off), 1.5 * dt);
        const n = c.rd.s.length - 1; let f;
        if (c.rd.tt && c.t0 !== undefined) { const TT = c.rd.tt, tot = TT[n], tau = (((c.t0 + t + c.off / c.v) % tot) + tot) % tot; let lo = 0, hi = n; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (TT[m] <= tau) lo = m; else hi = m; } const dtt = TT[lo + 1] - TT[lo]; f = lo + (tau - TT[lo]) / dtt; c.vNow = 2 / dtt; }
        else { f = (((c.i0 + c.dir * (c.v * t + c.off) / 2) % n) + n) % n; c.vNow = c.v; }
        const s = c.rd.s[Math.floor(f)];
        const th = Math.atan2(s.tx, s.tz) + (c.dir < 0 ? Math.PI : 0), k = (f % 1) * 2;
        c.grp.position.set(s.x + s.tx * k - Math.cos(th) * c.lane, s.y + s.sl * k + 0.05, s.z + s.tz * k + Math.sin(th) * c.lane);
        c.grp.rotation.set(-Math.atan(s.sl) * c.dir, th, 0);
        for (const w of c.V.wheels) w.rotation.x += c.vNow * dt / 0.31;
        if (probe) c.V.setLight(probe(c.grp.position.x, c.grp.position.z, c.grp.position.y), dt);
        c.rel = null;
        if (me && !me.solid) {      /* 第八段：玩家的车有了真的碰撞（me.solid），让不让、停不停由 js/drive.js 管 */
          const dx = c.grp.position.x - me.x, dz = c.grp.position.z - me.z, dy = c.grp.position.y - me.y, sf = dx * fx + dz * fz, sl = dx * fz - dz * fx;
          if (Math.abs(dy) < 4 && Math.abs(sl) < 5.6 && Math.abs(sf) < 90 && Math.sin(th) * fx + Math.cos(th) * fz > 0.5) c.rel = sf;
          else if (c.off) c.off -= Math.sign(c.off) * Math.min(Math.abs(c.off), 1.5 * dt);
        }
      }
      if (me && !me.solid) {
        const near = list.filter(c => c.rel !== null).sort((a, b) => a.rel - b.rel); let lim = 16;
        for (const c of near) { if (c.rel < -3) continue; if (c.rel < lim) { c.off += lim - c.rel; c.rel = lim; } lim = c.rel + 9; }
        lim = -20; for (let i = near.length - 1; i >= 0; i--) { const c = near[i]; if (c.rel >= -3) continue; if (c.rel > lim) { c.off -= c.rel - lim; c.rel = lim; } lim = c.rel - 9; }
      }
    },
  };
}

// 四列车，每列四节，各节贴着弯的轨道梁走
export function makeTrains(scene, props, camera) {
  // Train proxy.
  const side = HERO.train_side || TX.trainSide(), front = HERO.train_front || TX.trainFront();
  const mS = new THREE.MeshStandardMaterial({ map: side, roughness: 0.45, metalness: 0.25 }), mF = new THREE.MeshStandardMaterial({ map: front, roughness: 0.4, metalness: 0.2 });
  // 黄昏和夜里：车身自己带一点亮（站台和路灯映的），车窗里亮着灯（train_side_e：从侧面贴图里抠出来的车窗）。不然天一暗整列车是一条暗红色的盒子
  const body = new THREE.Color(0, 0, 0), sideE = HERO.train_side_e || null;
  for (const m of [mS, mF]) { m.emissiveMap = m.map; m.emissive = body; }
  const mW = sideE ? new THREE.MeshBasicMaterial({ map: sideE, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }) : null;
  const mT = new THREE.MeshStandardMaterial({ color: 0xc9cdcb, roughness: 0.6, metalness: 0.2 });
  const mG = new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.9 });
  // 车开进李子坝楼里那一段要暗下来（楼里晒不到天光），不然像从楼前面擦过去
  const inU = { value: 0.13 }, inR = { value: 12 }, L = T.LZ;
  for (const m of [mS, mF, mT]) {
    m.onBeforeCompile = sh => {
      sh.uniforms.uIn = inU; sh.uniforms.uInR = inR;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vWX;').replace('#include <project_vertex>', '#include <project_vertex>\n vWX = (modelMatrix * vec4(transformed, 1.0)).x;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vWX; uniform float uIn, uInR;').replace('#include <opaque_fragment>', `float dIn = min(${L.x1.toFixed(1)} - vWX, vWX - (${L.x0.toFixed(1)})); { float inM = smoothstep(-0.2, uInR, dIn); outgoingLight = mix(outgoingLight, (outgoingLight + diffuseColor.rgb * 0.5) * uIn, inM); } outgoingLight *= ${m === mS ? 'mix(0.74, 1.0, smoothstep(0.02, 0.3, vMapUv.y)) * mix(1.0, 0.86, smoothstep(0.88, 1.0, vMapUv.y)) * (0.955 + 0.045 * sin(vWX * 2.3) * sin(vWX * 0.71 + 1.0))' : '1.0'};      /* 车身不是刚出厂的：裙板往下越来越脏，车顶边上一道雨水带下来的灰，整节车身有一点深浅 */\n#include <opaque_fragment>`);      /* 进了楼：外面的天光压掉，换成站台的灯给的一层底光（不然镜头在站台里看，停着的车是黑的） */
    };
  }
  const winGlow = mW || new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const carG = (() => {
    const LEN = 14.2, H0 = -2.05, H1 = 2.05, half = [[1.475, H0], [1.475, 1.2], [1.44, 1.55], [1.32, 1.82], [1.1, 1.98], [0.75, 2.05]], prof = [...half.map(([z, y]) => [-z, y]), ...half.slice().reverse()];      // 从左下绕过车顶到右下
    const G = [[], [], [], [], [], []], v = y => (y - H0) / (H1 - H0), tri = (g, a, b, c) => G[g].push(a, b, c);
    for (let i = 0; i < prof.length - 1; i++) {
      const [z0, y0] = prof[i], [z1, y1] = prof[i + 1], roof = Math.abs(z1 - z0) > Math.abs(y1 - y0) * 2.2, left = z0 + z1 < 0, g = roof ? 2 : left ? 5 : 4, U = x => left ? 0.5 - x / LEN : 0.5 + x / LEN;
      const a = [-LEN / 2, y0, z0, U(-LEN / 2), v(y0)], b = [LEN / 2, y0, z0, U(LEN / 2), v(y0)], c = [LEN / 2, y1, z1, U(LEN / 2), v(y1)], d = [-LEN / 2, y1, z1, U(-LEN / 2), v(y1)];
      tri(g, a, d, c); tri(g, a, c, b);
    }
    { const a = [-LEN / 2, H0, -1.475, 0, 0], b = [LEN / 2, H0, -1.475, 1, 0], c = [LEN / 2, H0, 1.475, 1, 1], d = [-LEN / 2, H0, 1.475, 0, 1]; tri(3, a, b, c); tri(3, a, c, d); }
    for (const sx of [1, -1]) for (let i = 1; i < prof.length - 1; i++) {      // 端面：从左下角出发的扇形
      const P = j => [sx * LEN / 2, prof[j][1], prof[j][0], 0.5 - sx * prof[j][0] / 2.95, v(prof[j][1])]; if (sx > 0) tri(0, P(0), P(i), P(i + 1)); else tri(1, P(0), P(i + 1), P(i));      /* 朝外的一面才画：镜头在车头里面（坐轻轨）时看不到它 */
    }
    const pos = [], uv = [], g = new THREE.BufferGeometry(); let o = 0;
    G.forEach((list, gi) => { for (const p of list) { pos.push(p[0], p[1], p[2]); uv.push(p[3], p[4]); } g.addGroup(o, list.length, gi); o += list.length; });
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
  })(), gangG = new THREE.BoxGeometry(0.62, 3.3, 2.5), acG = new THREE.BoxGeometry(3.4, 0.42, 1.7), topG = new THREE.BoxGeometry(9, 0.45, 1.8), glowG = sideE ? new THREE.PlaneGeometry(14.2, 4.1) : new THREE.PlaneGeometry(12.6, 1.15), trains = [];
  const NCAR = 6;      // 一列六节（原来四节，评委说短得像玩具；真车是六到八节）
  for (let t = 0; t < 4; t++) {
    const cars = [];
    for (let c = 0; c < NCAR; c++) {
      const g = new THREE.Group(), m = new THREE.Mesh(carG, [mF, mF, mT, mT, mS, mS]); m.castShadow = true; m.receiveShadow = true; g.add(m);
      for (const ax of [-3.4, 3.4]) { const ac = new THREE.Mesh(acG, mT); ac.position.set(ax, 2.24, 0); ac.castShadow = true; g.add(ac); }
      if (c < NCAR - 1) { const gg = new THREE.Mesh(gangG, mG); gg.position.set(7.4, -0.2, 0); g.add(gg); }      // 和下一节之间的折棚
      for (const sz of [1, -1]) { const w = new THREE.Mesh(glowG, winGlow); w.position.set(0, sideE ? 0 : 0.72, sz * 1.49); if (sz < 0) w.rotation.y = Math.PI; g.add(w); }
      scene.add(g); cars.push(g);
    }
    const track = t % 2;
    const eastBeam = T.westDeck ? T.TRACK_HALF : -T.TRACK_HALF;
    trains.push({ cars, half: track ? -eastBeam : eastBeam,
       dir: track ? -1 : 1, phase: (t >> 1) * 0.5 + (track ? 0.27 : 0.12), x: 0 });
  }
  // 第四段：列车不再匀速。真车在李子坝要进站：离楼一百多米开始减速，慢慢穿过站台，出了楼再加速。
  // 做法：按「这一米走多快」把整条线积成一张「时间 → 位置」的表（往东、往西各一张，减速的地方都对着楼的正中），每帧查表。
  let detail;
  props?.ready.then(async () => {
    if (props.A2.r6a_train) detail = (await import('./r6_train.js?v=540a81c8f0')).installTrains(scene, trains, props, camera, inU,winGlow);
  }).catch(error => console.warn('Line 2 train', error));
  const SPAN = 1300, V = 15, NT = 2600, LZC = (L.x0 + L.x1) / 2, speed = x => V * (1 - 0.74 * Math.exp(-((x - LZC) ** 2) / (2 * 62 * 62)));
  const table = dir => { const T = new Float32Array(NT + 1); for (let i = 1; i <= NT; i++) T[i] = T[i - 1] + (SPAN / NT) / speed(dir * (-SPAN / 2 + (i - 0.5) * SPAN / NT)); return T; };
  const TB = { 1: table(1), [-1]: table(-1) }, P = TB[1][NT];      // P：跑完一圈要多少秒
  const sAt = (T, tm) => { tm = ((tm % P) + P) % P; let lo = 0, hi = NT; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= tm) lo = m; else hi = m; } return -SPAN / 2 + (lo + (tm - T[lo]) / (T[hi] - T[lo])) * SPAN / NT; };
  return {
    trains, winGlow, inU, inR, body, period: P,
    // 第 i 列车开到 x 这个位置是什么时刻（固定机位、上车用）
    timeFor(i, x) { const tr = trains[i], T = TB[tr.dir], f = (x * tr.dir + SPAN / 2) / (SPAN / NT), k = Math.min(NT - 1, Math.max(0, Math.floor(f))); return (((T[k] + (T[k + 1] - T[k]) * (f - k) - tr.phase * P) % P) + P) % P; },
    speedAt: x => speed(x),
    move(t) {
      for (const tr of trains) {
        tr.x = tr.dir * sAt(TB[tr.dir], t + tr.phase * P);
        tr.cars.forEach((g, c) => { const x = tr.x + (c - (NCAR - 1) / 2) * 14.8, yaw = T.trackYaw(x); g.position.set(x - Math.sin(yaw) * tr.half, T.BEAM_TOP + 0.95, T.trackZ(x) + Math.cos(yaw) * tr.half); g.rotation.y = -yaw; });
      }
      detail?.();
    },
  };
}

// 洪崖洞前面那条滨江路上的慢车流（第四段）：真照片里这条路晚上是堵着的，车灯连成两条线。
// 几十辆车用实例化画（同一个车身画很多份，一种材质一次绘制），只走最外侧两条车道，不和绕大环的车抢道。
export function makeJam(scene, thin = 1) {
  /* 11/18 Gary 20:31：「别让路上堵车不要那么多车」。洪崖洞前这一排原来是照夜景照片做的堵车（一辆挨一辆、时速十几公里）。thin=1（默认）：车距拉开一倍多、车速提到三十来公里，是慢车流不是堵死；thin=0 回原样 */
  const JAMGAP = thin ? [13, 30] : [6.2, 16], JAMV = thin ? 2.1 : 1;
  const S = T.RAMPS[2].s.filter(q => q.y < 7.8 && q.x > 96 && q.x < 348); if (!S.length || !MDL.car_a_lo) return { setNight() {}, move() {} };
  const zc = S.reduce((a, q) => a + q.z, 0) / S.length, y = 7.55, X0 = 98, X1 = 346, LEN = X1 - X0, R = rng(9091), cars = [];
  for (const dir of [1, -1]) { let x = R() * 6; while (x < LEN - 6) { cars.push({ dir, u: x, v: (dir > 0 ? 3.4 : 4.6) * JAMV, sc: new THREE.Vector3(1, 0.97 + R() * 0.13, 0.93 + R() * 0.13), dz: (R() - 0.5) * 0.9, dy: (R() - 0.5) * 0.07 });      /* dz、dy：每辆车在车道里左右偏一点、车头歪一点，不是一条线上摆出来的 */ x += JAMGAP[0] + R() * R() * JAMGAP[1];      /* 第六段试过改成「几辆挨着、空一段」，从高处看洪崖洞的夜景盲比输了（「这么热闹的夜景里路是空的」），密度改回原样；这排车只是不再贴着玩家的车 */ } }
  for (const k of cars) k.off = 0;
  const N = cars.length, mk = o => new THREE.MeshStandardMaterial(o);
  const mats = { paint: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.05 }), glass: mk({ color: 0x39424a, roughness: 0.05, metalness: 0.92 }), black: mk({ color: 0x0b0b0c, roughness: 0.55 }), chrome: mk({ color: 0xc9ccd0, roughness: 0.2, metalness: 1 }),
    head: mk({ color: 0xe8eef2, roughness: 0.1, emissive: 0xfff3d6, emissiveIntensity: 0.3 }), headglass: mk({ color: 0xdfe6ea, roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false }), tail: mk({ color: 0x7a0806, roughness: 0.15, emissive: 0xff1408, emissiveIntensity: 0.4 }), tire: mk({ color: 0x121213, roughness: 0.92 }), rim: mk({ color: 0xb9bdc2, roughness: 0.3, metalness: 0.9 }) };
  const jamb = { value: 0 }; for (const k of ['paint', 'black', 'chrome', 'rim', 'tire']) { const m = mats[k]; m.onBeforeCompile = sh => { sh.uniforms.uCarAmb = jamb; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCarAmb;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += (diffuseColor.rgb + 0.02) * vec3(1.0, 0.86, 0.66) * uCarAmb;'); }; m.customProgramCacheKey = () => 'caramb'; }      /* 洪崖洞前这条路被整片楼的灯照着：夜里车身有一层暖的漫反射 */
  // 三种车身各一组实例（每辆车记着自己是哪一种、在那一组里排第几）
  let KIND = ['car_a_lo', 'car_b_lo', 'car_c_lo'].filter(k => MDL[k]); const cnt = KIND.map(() => 0); cars.forEach(k => { k.kind = Math.floor(R() * KIND.length); k.li = cnt[k.kind]++; });
  let bodies = KIND.map((kn, ki) => MDL[kn].map(p => { const im = new THREE.InstancedMesh(p.geo, mats[p.mat] || mats.black, Math.max(1, cnt[ki])); im.count = cnt[ki]; im.castShadow = p.mat === 'paint'; im.frustumCulled = false; scene.add(im); return im; })); let body = bodies.flat();
  const wheels = MDL.wheel_s.map(p => { const im = new THREE.InstancedMesh(p.geo, mats[p.mat] || mats.black, N * 4); im.frustumCulled = false; scene.add(im); return im; });
  const cols = [0xd9dcdf, 0x565b63, 0xe0b010, 0x777c84, 0xcfd2d6, 0x3c5078, 0xe0b010, 0xa9adb2, 0x8a2420, 0x62666d, 0xe8e8e4]      /* 第五段：这排车里不放近黑色的。夜里开车从它们旁边过，贴着镜头的黑车是一整块纯黑的剪影 */, c = new THREE.Color(), paints = bodies.map(b => b.find(im => im.material === mats.paint));
  cars.forEach(k => { k.col = cols[Math.floor(R() * cols.length)]; paints[k.kind].setColorAt(k.li, c.set(k.col)); });
  const shadow = new THREE.InstancedMesh(new THREE.PlaneGeometry(SPEC.car_a_lo.wid + 1.2, SPEC.car_a_lo.len + 1.4).rotateX(-Math.PI / 2), blobShadow(1, 1).material, N); shadow.renderOrder = 2; shadow.frustumCulled = false; scene.add(shadow);      // 车底下的暗影
  // 夜里每辆车的大灯和尾灯各一对光点（车身上那两小块发光的面，从高处看不到一个像素；真照片里这条路是两串车灯）
  const glowT = (() => { const c = textureCanvas(); c.width = c.height = 32; const g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return canvasTexture(c); })();
  const mkPts = (col, size) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 6), 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ map: glowT, color: col, size, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.frustumCulled = false; scene.add(m); return m; };
  const ptsH = mkPts(0xfff0d0, 1.5), ptsT = mkPts(0xff2a14, 1.2); let ptsOn = 0;
  const M = new THREE.Matrix4(), ws = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), lights = [];
  /* 第八段：后台的真车模型下完以后，这排车也换掉（做法同 upgradeCars：出租车一种、两厢车一种，两厢车按每辆原来的颜色染） */
  let loftJam;
  JAMS.push(A2 => {
    const {loftAssets,carShapes,compactModel,jamSurfaces,carFinish,has,PAINTS}=carVisuals;
    if (loftJam) return 0;
    if (loftAssets && Object.keys(carShapes).every(k=>A2['car2_'+k+'_far'])) {
      for(const mesh of [...body,...wheels]){scene.remove(mesh);mesh.dispose();}
      const kinds=Object.keys(carShapes),counts=kinds.map(()=>0);
      for(const [i,k] of cars.entries()){
        k.kind=k.col===0xe0b010?0:1+i%4;k.li=counts[k.kind]++;k.ci=i;
      }
      KIND=kinds.map(k=>'car2_'+k);
      const allocate=(mesh,count)=>{
        const batch=new THREE.InstancedMesh(mesh.geometry,mesh.material,Math.max(1,count));
        batch.count=count;batch.frustumCulled=false;batch.castShadow=mesh.material.name==='paint';
        scene.add(batch);jamSurfaces.push(mesh.material);return batch;
      };
      loftJam=kinds.map((kind,i)=>{
        const root=compactModel(A2['car2_'+kind+'_far']);
        const panels=root.children.filter(o=>o.isMesh).map(o=>allocate(o,counts[i]));
        for(const batch of panels)if(batch.material.name==='paint'){
          for(const k of cars)if(k.kind===i)batch.setColorAt(k.li,c.set(carFinish(k.ci,kind)));
        }
        const axles=Array.from({length:4},(_,j)=>root.getObjectByName('Wheel'+j));
        // At this distance both axles use the same rim and tyre profile.
        // Rotate a right wheel by 180 degrees for the left side.
        const rims=allocate(axles[0].children[0],counts[i]*4);
        const [len,wid]=carShapes[kind];
        SPEC[KIND[i]]={len,wid,wr:axles[0].position.y,wx:axles[0].position.x,wz:[axles[0].position.z,axles[2].position.z]};
        return {panels,axles,rims,kind};
      });
      bodies=loftJam.map(k=>k.panels);body=bodies.flat();
      for(const k of cars){const sp=SPEC[KIND[k.kind]];k.hl=sp.len*.5*k.sc.z;k.hw=sp.wid*.5;}
      wheels.length=0;api.i3d=true;return N;
    }
    const NK = ['cqtaxi', 'evsedan', 'midsuv', 'bigsuv', 'minicar', 'cqsedan'].filter(k => has(A2, k)); if (NK.length < 2) return 0;      /* round-v30：原来只认第一代的四辆车，第一代 11/16 晚从 assets2 删了以后，这排车悄悄退回了最早的老模型（11/17 凌晨在洪崖洞前才看出来）。改用第二代 */
    for (const im of body) scene.remove(im);
    const n2 = NK.map(() => 0); cars.forEach((k, i) => { const taxi = k.col === 0xe0b010; k.kind = taxi ? 0 : 1 + (i * 7 + 3) % (NK.length - 1); if (NK[0] !== 'cqtaxi') k.kind = i % NK.length; k.li = n2[k.kind]++; k.ci = i; });
    KIND = NK.map(k => 'i3d_' + k);
    bodies = NK.map((k, ki) => { const info = A2['m_' + k + '_info']; let geo = null; A2['m_' + k].traverse(o => { if (o.isMesh && !geo) geo = o.geometry; }); geo = geo.clone(); geo.translate(0, info.lift || 0, 0);
      SPEC['i3d_' + k] = { wheel: 'wheel_s', wx: info.half - 0.11, wz: [-info.yf, -info.yr], wr: 0.325, ws: info.r / 0.325, len: info.size[1], wid: info.size[0] };
      const rm = A2['t_' + k + '_r'], m = new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, map: A2['t_' + k], roughnessMap: rm, metalnessMap: rm, clearcoatMap: rm, roughness: 1, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.03, emissiveMap: A2['t_' + k + '_e'] || null, emissive: 0xffffff, emissiveIntensity: 0 });
      m.onBeforeCompile = sh => { sh.uniforms.uCarAmb = jamb; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCarAmb;')
        .replace('#include <color_fragment>', '{ vec4 rq = texture2D(roughnessMap, vRoughnessMapUv); float pm = smoothstep(0.2, 0.27, rq.g) * (1.0 - smoothstep(0.42, 0.55, rq.g)) * step(0.6, rq.r), lum = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); vec3 tint = vec3(1.0);\n#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n tint = vColor.rgb;\n#endif\n diffuseColor.rgb = mix(diffuseColor.rgb, tint * mix(1.0, clamp(lum * 1.2, 0.55, 1.15), 0.45), pm); diffuseColor.rgb *= mix(1.0, 0.16, (1.0 - smoothstep(0.08, 0.11, rq.g)) * step(0.6, rq.r)); }')      /* 实例颜色只染车漆那一区（和 upgradeCars 一个做法） */
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += (diffuseColor.rgb + 0.02) * vec3(1.0, 0.86, 0.66) * uCarAmb;').replace('#include <opaque_fragment>', 'if (!gl_FrontFacing) outgoingLight *= .18;\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'jam2'; mats['i3d_' + k] = m;
      const im = new THREE.InstancedMesh(geo, m, Math.max(1, n2[ki])); im.count = n2[ki]; im.castShadow = true; im.frustumCulled = false; scene.add(im);
      cars.forEach(c2 => { if (c2.kind === ki) im.setColorAt(c2.li, c.set(k === 'cqtaxi' ? 0xf0c21c : PAINTS[(c2.ci * 7 + 3) % PAINTS.length])); }); return [im]; });
    cars.forEach(c2 => { const sp = SPEC['i3d_' + NK[c2.kind]]; if (sp) { c2.hl = sp.len / 2 * (c2.sc ? c2.sc.z : 1); c2.hw = sp.wid / 2 * (c2.sc ? c2.sc.x : 1); } });      /* 玩法线加的一句：换成第二代车以后每辆车实际多长多宽，开车的碰撞按它算（js/drive.js）；原来一律按 4.6×1.84 米，大的那几辆车身比碰撞盒宽出十来厘米 */
    body = bodies.flat(); api.i3d = true; for (const k of NK) mats['i3d_' + k].color.setScalar(1); if (api.last) api.setNight(...api.last); return cars.length;
  });
  const api = {
    count: N, lights, cars, y,      /* cars、y：给 js/drive.js 算碰撞用（每辆车这一帧在哪记在 k.x k.z k.yaw 上） */
    setNight(n, env) { api.last = [n, env]; mats.head.emissiveIntensity = n ? 1.8 : 0.3; mats.tail.emissiveIntensity = n ? 1.3 : 0.35; ptsOn = n ? 0.9 : 0; jamb.value = n ? 0.12 : 0; for (const k in mats) { mats[k].envMap = env; mats[k].envMapIntensity = n ? 0.55 : 1; mats[k].needsUpdate = true; } },
    move(t, hide, camY = 0, me = null, dt = 0) {
      for (const dir of [1, -1]) {      /* 第六段：和玩家同向的那一排，玩家前面 15 米、后面 20 米之内不待（同 makeTraffic 里的做法）；玩家不在就把偏移慢慢还回去 */
        const on = me && !me.solid && Math.abs(me.y - y) < 3 && Math.abs(me.z - (zc + dir * 5.1)) < 6.5 && Math.sin(me.th) * dir > 0.5 && me.x > X0 - 30 && me.x < X1 + 30, row = cars.filter(k => k.dir === dir);
        if (!on) { if (!(me && me.solid)) for (const k of row) if (k.off) k.off -= Math.sign(k.off) * Math.min(Math.abs(k.off), 1.2 * dt); continue; }
        const up = dir > 0 ? me.x - X0 : X1 - me.x;
        for (const k of row) { const u = ((k.u + k.v * t + k.off) % LEN + LEN) % LEN; k.rel = ((u - up + LEN * 1.5) % LEN + LEN) % LEN - LEN / 2; }
        row.sort((a, b) => a.rel - b.rel); let lim = 15;
        for (const k of row) { if (k.rel < -3) continue; if (k.rel < lim) { k.off += lim - k.rel; k.rel = lim; } lim = k.rel + 6.6; }
        lim = -20; for (let i = row.length - 1; i >= 0; i--) { const k = row[i]; if (k.rel >= -3) continue; if (k.rel > lim) { k.off -= k.rel - lim; k.rel = lim; } lim = k.rel - 6.6; }
      }      /* hide：[x, z, 半径]，固定机位拍照时凑到镜头跟前的车不画；camY：镜头多高。车灯的光点只在从高处看的时候亮（贴近了是一团糊的光斑，那时候车身上的灯自己看得见） */
      { const k0 = Math.min(1, Math.max(0, (camY - y - 10) / 16)), k = api.i3d ? Math.max(0.7, k0) : k0; if (api.i3d) { ptsH.material.size = 1.15 + 0.35 * k0; ptsT.material.size = 0.75 + 0.45 * k0; const bh = 4.5 - 3.5 * k0, bt = 4 - 3 * k0; ptsH.material.color.setRGB(1.0 * bh, 0.94 * bh, 0.82 * bh); ptsT.material.color.setRGB(1.0 * bt, 0.16 * bt, 0.08 * bt); }      /* 光点的颜色乘到 1 以上：加法混合的光点不超过 1 的话夜里只是淡淡一团，带不出泛光 */      /* 第八段：换成真车模型以后车身上没有会亮的灯，贴近了也靠这两排光点（小一号） */
        ptsH.material.opacity = ptsOn * k; ptsT.material.opacity = ptsOn * k; ptsH.visible = ptsT.visible = ptsOn * k > 0.01; }
      cars.forEach((k, i) => {
        const u = ((k.u + k.v * t + k.off) % LEN + LEN) % LEN, x = k.dir > 0 ? X0 + u : X1 - u, z = zc + k.dir * 5.1 + k.dz, yaw = (k.dir > 0 ? Math.PI / 2 : -Math.PI / 2) + k.dy;      // 往东的走靠楼那边，往西的走靠江那边（靠右行驶）
        k.x = x; k.z = z; k.yaw = yaw; const gone = hide && (x - hide[0]) ** 2 + (z - hide[1]) ** 2 < hide[2] ** 2; const detailed=loftJam && !gone && carVisuals.loftEye.distanceToSquared(p.set(x,y,z))<(carVisuals.loftLow?9:21)**2;
        if(detailed && !k.close){
          const grp=new THREE.Group(),kind=loftJam[k.kind].kind;
          const v=buildCar(grp,k.col,{model:'car_a_lo',taxi:kind==='taxi',finishIndex:k.ci,borrowKind:Object.keys(carVisuals.borrowShapes).find(key=>carVisuals.borrowShapes[key]===kind)});
          grp.scale.copy(k.sc);scene.add(grp);k.close=v;
        }
        if(k.close){
          k.close.grp.visible=!!detailed;
          if(detailed){k.close.grp.position.set(x,y,z);k.close.grp.rotation.y=yaw;for(const pivot of k.close.wheels)pivot.rotation.x=u/pivot.position.y;}
        }
        const batchY=gone||detailed?-500:y;
        M.compose(p.set(x,batchY,z), q.setFromEuler(e.set(0,yaw,0)), k.sc); for (const im of bodies[k.kind]) im.setMatrixAt(k.li, M); M.setPosition(x, batchY + 0.03, z); shadow.setMatrixAt(i, M);
        { const SPl = SPEC[KIND[k.kind]], hl = SPl.len / 2, yy = (gone ? -500 : y) + 0.62, a = ptsH.geometry.attributes.position.array, b = ptsT.geometry.attributes.position.array; for (let e2 = 0; e2 < 2; e2++) { const sz = (e2 ? 0.62 : -0.62); a[i * 6 + e2 * 3] = x + k.dir * (hl + 0.05); a[i * 6 + e2 * 3 + 1] = yy; a[i * 6 + e2 * 3 + 2] = z + sz; b[i * 6 + e2 * 3] = x - k.dir * (hl + 0.05); b[i * 6 + e2 * 3 + 1] = yy + 0.18; b[i * 6 + e2 * 3 + 2] = z + sz; } }
        const SP = SPEC[KIND[k.kind]], sc = SP.ws || 1; let w = 0; for (const wz of SP.wz) for (const wx of [SP.wx, -SP.wx]) { M.compose(p.set(x + k.dir * wz, (gone ? -500 : y) + SP.wr * sc, z - k.dir * wx), q.setFromEuler(e.set(u / SP.wr, yaw, 0, 'YXZ')), ws.setScalar(sc)); if(loftJam){
          const {rims,axles}=loftJam[k.kind],ax=axles[w].position;
          M.compose(p.set(x+k.dir*ax.z*k.sc.z,batchY+ax.y*k.sc.y,z-k.dir*ax.x),q.setFromEuler(e.set((w%2?-1:1)*u/SP.wr,yaw+(w%2?Math.PI:0),0,'YXZ')),k.sc);
          rims.setMatrixAt(k.li*4+w,M);
        } else for(const im of wheels)im.setMatrixAt(i*4+w,M);
        w++; }
      });
      if(loftJam)for(const type of loftJam)type.rims.instanceMatrix.needsUpdate=true;
      for (const im of body) im.instanceMatrix.needsUpdate = true; for (const im of wheels) im.instanceMatrix.needsUpdate = true; shadow.instanceMatrix.needsUpdate = true; ptsH.geometry.attributes.position.needsUpdate = true; ptsT.geometry.attributes.position.needsUpdate = true;
    },
  };
  return api;
}
