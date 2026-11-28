import * as THREE from '../lib/three.module.js';
import {canvasTexture, textureCanvas} from '../js/tex.js';
import {loftEnabled} from '../js/actors.js';

let WHEELM = null, DOORT = null;
let _lampGlow = null;
const lampGlowTex = () => { if (_lampGlow) return _lampGlow; const c = textureCanvas(); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 1, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return (_lampGlow = canvasTexture(c)); };
// 新车上的车牌、前后灯、顶灯在哪：车牌和灯的左右、高低是从上色图里认出来的（tools/visual/i3d_marks.py，存在 m_*.json 里），前后的位置拿射线打到车身上量
const MARKS = {};
function carMarks(key, geo, info) {
  if (MARKS[key]) return MARKS[key];
  const lift = info.lift || 0, mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); mesh.position.y = lift; mesh.updateMatrixWorld(true);
  const rc = new THREE.Raycaster(), hitZ = (x, y, front) => { rc.set(new THREE.Vector3(x, y + lift, front ? 9 : -9), new THREE.Vector3(0, 0, front ? -1 : 1)); const h = rc.intersectObject(mesh)[0]; return h ? h.point.z : (front ? 1 : -1) * info.size[1] / 2; };
  const sym = (a, pick) => { if (!a || !a.length) return null; const b = pick ? a.slice().sort((p, q) => q.w - p.w)[0] : null; return b ? { x: Math.abs(b.x), y: b.y } : { x: a.reduce((t, p) => t + Math.abs(p.x), 0) / a.length, y: a.reduce((t, p) => t + p.y, 0) / a.length }; };
  const M = { lift }, pf = info.plateF, pr = info.plateR, hd = sym(info.head, true) || { x: 0.6, y: 0.66 }, tl = sym(info.tail, false) || { x: 0.62, y: 0.88 };
  if (pf) M.plateF = { y: pf.y + lift, z: hitZ(0, pf.y, true) + 0.006, w: pf.w, h: pf.h }; if (pr) M.plateR = { y: pr.y + lift, z: hitZ(0, pr.y, false) - 0.006, w: pr.w, h: pr.h };
  M.head = [hd.x, hd.y + lift, hitZ(hd.x, hd.y, true) + 0.02]; M.tail = [tl.x, tl.y + lift, hitZ(tl.x, tl.y, false) - 0.02];
  { const P = geo.attributes.position; let top = -1e9; for (let i = 0; i < P.count; i++) top = Math.max(top, P.getY(i)); let x0 = 9, x1 = -9, z0 = 9, z1 = -9; for (let i = 0; i < P.count; i++) if (P.getY(i) > top - 0.1) { x0 = Math.min(x0, P.getX(i)); x1 = Math.max(x1, P.getX(i)); z0 = Math.min(z0, P.getZ(i)); z1 = Math.max(z1, P.getZ(i)); }
    M.sign = { y: top - 0.075 + lift, w: (x1 - x0) * 0.86, z0, z1, ok: x1 - x0 > 0.25 && x1 - x0 < 0.9 && z1 - z0 < 0.5 }; }      // 顶灯：模型最高的那十厘米
  return (MARKS[key] = M);
}
// 私家车三款轮着来：两厢车（贴图是银灰的，乘上这辆车原来的颜色）、SUV（深蓝灰，只调深浅）、面包车（白的，只调深浅）
const KINDS3 = ['hatch', 'suv', 'hatch', 'van', 'suv', 'hatch', 'hatch', 'van', 'suv'];
/* round-v12：第二代车。Gary 11/16 说「还是都跟玩具一样，用中国常见的新能源车型和重庆的士」。新车照真车照片出参考图（去掉车标），形状用更高的精度生成，
   贴图 2K，另有一张材质图分出车漆、玻璃、灯、橡胶黑件、金属：车漆和玻璃有清漆反光，轮胎和黑塑料是哑的，灯夜里自己亮；轮子换成带花纹轮胎和轮毂的模型；新能源车挂绿牌。
   GEN2：老的每一款由哪几款新车顶替（新车还没下完、或者 gen2=0 时用老的） */
const GEN2 = new URLSearchParams(location.search).get('gen2') === '0' ? {} : { taxi: ['cqtaxi'], hatch: ['evsedan', 'minicar', 'cqsedan', 'evsedan'], suv: ['midsuv', 'bigsuv'], van: ['bigsuv', 'minicar'] };
const fitBlob = (c, wid, len) => { const o = c.grp.children.find(o => o.renderOrder === 2 && o.geometry && o.geometry.type === 'PlaneGeometry' && !o.userData.old); if (o && c.S) o.scale.set((wid + 1.0) / (c.S.wid + 1.2), 1, (len + 1.2) / (c.S.len + 1.4)); };      // 车底那团影子按换上的车的大小缩（原来是照老车的尺寸画的，小电车和骑车的人底下拖一大块）
const has = (A2, k) => A2['m_' + k] && A2['m_' + k].isObject3D && A2['t_' + k] && A2['m_' + k + '_info'];
const gen2 = (A2, k, i) => { const L = (GEN2[k] || []).filter(x => has(A2, x)); return L.length ? L[((i % L.length) + L.length) % L.length] : k; };
const pickKind = (A2, i) => { const k = KINDS3[((i % KINDS3.length) + KINDS3.length) % KINDS3.length]; return gen2(A2, has(A2, k) ? k : 'hatch', i); };
const PAINTS = [0xf2f2ee, 0xe9e9e4, 0x9aa0a6, 0x2a2d32, 0x6f7a86, 0xc8ccd0, 0x31456b, 0x7d2b2b, 0xa8c4b8, 0xf2f2ee, 0x191a1d, 0xb9b3a4];      // 街上常见的车漆：白最多，银灰、黑、深蓝、酒红、浅绿
const nevPlate = text => { const c = textureCanvas(); c.width = 256; c.height = 72; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 72); gr.addColorStop(0, '#f4f8f4'); gr.addColorStop(1, '#3fae5e'); g.fillStyle = gr; g.fillRect(0, 0, 256, 72); g.strokeStyle = '#151515'; g.lineWidth = 3; g.strokeRect(4, 4, 248, 64);
  g.fillStyle = '#111'; g.font = 'bold 42px "PingFang SC","Heiti SC",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 39); const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const carTint = (key, color, i) => key === 'taxi' ? new THREE.Color(1, 1, 1) : key === 'hatch' ? new THREE.Color(color).multiplyScalar(1.55).addScalar(0.06) : key === 'suv' ? new THREE.Color().setScalar([1, 1.7, 0.55, 1.25][i % 4]) : new THREE.Color().setScalar([1, 0.82, 1, 0.7][i % 4]);
// Fourth-round lofts. The unmodified legacy car stays visible until a complete
// exterior, its four axles and the shared atlas have all arrived.

const carShapes = {
  taxi: [4.60, 1.80], ev: [4.74, 1.86], suv: [4.38, 1.88],
  mini: [3.04, 1.51], fuel: [4.62, 1.82],
};
const borrowShapes = {cqtaxi:'taxi', evsedan:'ev', midsuv:'suv', bigsuv:'suv', minicar:'mini', cqsedan:'fuel'};
const finishes = [0xe8e9e4, 0x25272a, 0xb0b4b7, 0x314964, 0x902e38, 0xbba991, 0x98c3ad];
let loftAssets, loftLow, loftSky = null, loftNight = false;
const compactModels = new WeakMap();
const activeLofts = [];
const jamSurfaces = [];
const loftEye = new THREE.Vector3(Infinity,Infinity,Infinity);
const carPosition = new THREE.Vector3();

function carFinish(i, kind) {
  return kind === 'taxi' ? 0xffad12 : finishes[i % finishes.length];
}
function finishMaterial(color) {
  const metal = [finishes[1], finishes[2], finishes[3], finishes[5]].includes(color);
  const properties = {color, side:THREE.DoubleSide, metalness:metal ? .9 : 0, roughness:.50};
  const material = loftLow ? new THREE.MeshStandardMaterial(properties) :
    new THREE.MeshPhysicalMaterial({...properties, clearcoat:1, clearcoatRoughness:.04});
  material.name = 'paint';
  return material;
}

// At traffic distances combine the small details into one vertex-coloured
// surface. Keep the paint separate for recolouring and each axle independent.
function compactModel(source) {
  if (compactModels.has(source)) return compactModels.get(source);
  source.updateMatrixWorld(true);
  const root = new THREE.Group();
  const pieces = new Map();
  for (const part of source.children) {
    const wheel = /^Wheel\d$/.test(part.name);
    const group = new THREE.Group();
    group.name = part.name;
    if (wheel) {group.position.copy(part.position);root.add(group);}
    const origin = wheel ? part.position : new THREE.Vector3();
    part.traverse(mesh => {
      if (!mesh.isMesh) return;
      const paint = mesh.material.name === 'paint';
      const key = wheel ? part.name : paint ? 'paint' : 'trim';
      if (!pieces.has(key)) pieces.set(key,{positions:[],normals:[],colors:[],indices:[],parent:wheel?group:root,paint});
      const dst = pieces.get(key), geo = mesh.geometry;
      const pos = geo.attributes.position, norm = geo.attributes.normal;
      const p = new THREE.Vector3(), normal = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
      const color = mesh.material.name === 'glass' ? new THREE.Color(0x4b606c) : mesh.material.color;
      const offset = dst.positions.length/3;
      for (let j=0;j<pos.count;j++) {
        p.fromBufferAttribute(pos,j).applyMatrix4(mesh.matrixWorld).sub(origin);
        dst.positions.push(p.x,p.y,p.z);
        p.fromBufferAttribute(norm,j).applyNormalMatrix(normal);
        dst.normals.push(p.x,p.y,p.z);
        if (!paint) dst.colors.push(color.r,color.g,color.b);
      }
      for (let j=0;j<(geo.index?.count ?? pos.count);j++) dst.indices.push(offset+(geo.index?geo.index.getX(j):j));
    });
  }
  for (const b of pieces.values()) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(b.positions,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(b.normals,3));
    if (!b.paint) g.setAttribute('color',new THREE.Float32BufferAttribute(b.colors,3));
    g.setIndex(b.indices);
    const mat = b.paint ? finishMaterial(0xffffff) : new THREE.MeshStandardMaterial({vertexColors:true,roughness:.64,metalness:.22,side:THREE.DoubleSide});
    mat.name = b.paint ? 'paint' : 'distantTrim';
    b.parent.add(new THREE.Mesh(g,mat));
  }
  compactModels.set(source,root);
  return root;
}

function applyCarLight(c) {
  const v=c.V, m=c.surfaces;
  for (const mat of Object.values(m)) {
    if (mat.envMap !== loftSky && 'envMap' in mat) {mat.envMap=loftSky;mat.needsUpdate=true;}
    mat.envMapIntensity=loftNight ? .82 : 1.06;
  }
  if (m.head) m.head.emissiveIntensity=loftNight?3.2:.16;
  if (m.tail) m.tail.emissiveIntensity=v.braking?4.2:loftNight?1.35:.30;
  if(m.paint){m.paint.emissive.copy(m.paint.color);m.paint.emissiveIntensity=loftNight?.105:0;}
  if(m.rim){m.rim.emissive.setHex(0x8b9aac);m.rim.emissiveIntensity=loftNight?.07:0;}
  if(m.sign){m.sign.emissiveMap=m.sign.map;m.sign.emissive.setHex(0xffeab0);m.sign.emissiveIntensity=loftNight?1.3:.12;}
  if (m.screen) m.screen.emissiveIntensity=loftNight?.48:.08;
}
export function loftLighting(env,night) {
  loftSky=env;loftNight=night;
  for(const m of jamSurfaces){m.envMap=env;m.needsUpdate=true;}
  for (const c of activeLofts) c.V.setNight(night,env);
}
function loftSurface(c,original) {
  const key=original.name;
  if (c.surfaces[key]) return c.surfaces[key];
  let m;
  if (key==='paint') m=finishMaterial(c.finish);
  else if (['glass','lens','redlens'].includes(key)) {
    const opt={color:key==='glass'?0x5d7581:key==='lens'?0xcbdae3:0xb12532,roughness:.095,
      metalness:key==='glass'?.58:.18,transparent:true,opacity:key==='glass'?.63:.19,depthWrite:false,side:THREE.DoubleSide};
    m=loftLow?new THREE.MeshStandardMaterial(opt):new THREE.MeshPhysicalMaterial({...opt,clearcoat:1,clearcoatRoughness:.055});
    m.forceSinglePass=true;
    if(key==='glass')m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
        'diffuseColor.a += (1.0-diffuseColor.a)*pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.0); if(!gl_FrontFacing) diffuseColor.a *= .40;\n#include <opaque_fragment>');
    };
  } else {
    m=original.clone();
    if (['plate','sign','letter','display','sidewall'].includes(key)) {
      m.map=loftAssets.car2_atlas;m.color.set(0xffffff);m.roughness=.51;
      if(key==='letter'||key==='sidewall'){m.transparent=false;m.alphaTest=.35;m.depthWrite=true;}
    }
    if(key==='display'){m.emissiveMap=m.map;m.emissive.set(0x486e78);m.emissiveIntensity=.25;}
    if(key==='head')m.emissive.set(0xffefd7);
    if(key==='tail')m.emissive.set(0xff2416);
    if(key==='screen')m.emissive.set(0x709ba5);
  }
  m.name=key;c.surfaces[key]=m;return m;
}
function setCarDetail(c,tier) {
  if (tier===c.tier) return;
  const source=loftAssets['car2_'+c.kind+'_'+tier];
  if (!source) return;
  let parts=c.variants[tier];
  if (!parts) {
    const root=(tier==='far'?compactModel(source):source).clone(true);
    root.name='car2_'+c.kind+'_'+tier;
    root.traverse(o=>{
      if (!o.isMesh) return;
      o.material=loftSurface(c,o.material);
      o.castShadow=o.material.name==='paint';
    });
    const wheels=c.V.wheels.map((_,i)=>root.getObjectByName('Wheel'+i));
    if(wheels.some(w=>!w))return;
    const door=root.getObjectByName('DriverDoor');
    parts=c.variants[tier]={root,wheels,door};
    applyCarLight(c);
  }
  c.model?.removeFromParent();
  c.grp.add(parts.root);
  c.V.wheels.forEach((pivot,i)=>{
    pivot.clear();
    const wheel=parts.wheels[i];
    if (!wheel.userData.axle) wheel.userData.axle=wheel.position.clone();
    pivot.position.copy(wheel.userData.axle);pivot.scale.setScalar(1);
    wheel.position.set(0,0,0);pivot.add(wheel);
  });
  c.model=parts.root;c.V.driverDoor=parts.door;c.tier=tier;
}
function installLoft(c,i) {
  if(c.opt.ghost){c.done=true;return true;}
  const kind=c.taxi?'taxi':borrowShapes[c.opt.borrowKind] || ['ev','mini','fuel','suv'][i%4];
  if (!loftAssets?.['car2_'+kind+'_far'] || !loftAssets['car2_'+kind+'_mid'] || !loftAssets.car2_atlas) return false;
  Object.assign(c,{kind,finish:carFinish(c.opt.finishIndex ?? i,kind),surfaces:{},variants:{},done:true});
  for(const o of [...c.grp.children]) if(o.userData.old)c.grp.remove(o);
  const [length,width]=carShapes[kind], v=c.V;
  const blob=c.grp.children.find(o=>o.renderOrder===2 && o.material);
  if(blob && loftAssets['car2_ao_'+kind]) {
    v.contactShadow=blob;
    blob.material=blob.material.clone();blob.material.map=loftAssets['car2_ao_'+kind];
    blob.scale.set((width+.94)/(c.S.wid+1.2),1,(length+1.02)/(c.S.len+1.4));
  }
  v.len=length;v.wid=width;v.loft=true;
  v.tailPool.visible=false;
  const eyeHeight={taxi:1.23,ev:1.20,suv:1.37,mini:1.28,fuel:1.20}[kind];
  v.seatEye=()=>c.grp.localToWorld(new THREE.Vector3(-width*.23,eyeHeight,-.075));
  v.reflect=texture=>{for(const key of ['paint','glass','rim'])if(c.surfaces[key])c.surfaces[key].envMap=texture || loftSky;};
  v.focusDoor=()=>setCarDetail(c,loftLow?'mid':'near');
  v.setBrake=on=>{if(v.braking!==on){v.braking=on;if(c.surfaces.tail)c.surfaces.tail.emissiveIntensity=on?4.2:loftNight?1.35:.30;}};
  v.setLight=(k,dt)=>{v.k+=(k-v.k)*Math.min(1,dt*5);if(c.surfaces.paint)c.surfaces.paint.envMapIntensity=Math.min(2.5,Math.max(.36,v.k));};
  v.setNight=(n,env)=>{v.night=n;v.env=env;v.beam.visible=!!n && !c.opt.player;v.beam.material.opacity=v.beam.visible ? .26 : 0;applyCarLight(c);};
  activeLofts.push(c);setCarDetail(c,'far');v.setNight(loftNight,loftSky);
  return true;
}
export function updateCarDetails(eye) {
  loftEye.copy(eye);
  let closest=null,best=35**2;
  for (const c of activeLofts) {
    if(!c.grp.visible || !c.grp.parent)continue;
    const d=c.grp.getWorldPosition(carPosition).distanceToSquared(eye);
    setCarDetail(c,!loftLow && d<100?'near':d<625?'mid':'far');
    if(d<best){closest=c.V;best=d;}
  }
  return closest;
}

export function upgradeCars(BUILT, JAMS, A2, low = loftLow) {
  if (loftEnabled && A2.car2_taxi_far && A2.car2_atlas) {loftAssets=A2;loftLow=low;}

  let n = 0;
  for (const c of BUILT) {
    if (c.done) continue;
    const bi = BUILT.indexOf(c), key = has(A2,c.opt?.borrowKind) ? c.opt.borrowKind : c.taxi ? gen2(A2, 'taxi', bi) : pickKind(A2, bi), scn = A2['m_' + key], info = A2['m_' + key + '_info'], G2 = !!A2['t_' + key + '_r']; if (!loftAssets && !has(A2, key)) continue;
    /* round-v18：路上骑电动车和骑摩托的人（Gary 11/16 点名要的）。车流里每五辆私家车有一辆换成骑车的人：一个连人带车的模型（图生 3D），车轮不单独转；玩法那边还按一辆车算它的位置和碰撞。riders=0 关 */
    const RQ = new URLSearchParams(location.search).get('riders'), rid = !c.taxi && !c.opt?.borrowKind && !(c.opt && c.opt.player) && (bi % 5 === 2 || RQ === 'all') && RQ !== '0' ?      /* riders=all：私家车全换成骑车的（看效果用） */ ['rider', 'motoman'][(bi / 5 | 0) % 2] : null;
    if (rid && has(A2, rid)) { let rg = null; A2['m_' + rid].traverse(o => { if (o.isMesh && !rg) rg = o.geometry; }); const ri = A2['m_' + rid + '_info'];
      if (rg) { for (const o of [...c.grp.children]) if (o.userData.old) c.grp.remove(o); for (const w of c.V.wheels) w.visible = false;
        const rm2 = new THREE.MeshStandardMaterial({ map: A2['t_' + rid], roughness: 0.62, metalness: 0.08 }), rb = new THREE.Mesh(rg, rm2); rb.castShadow = true; c.grp.add(rb); c.grp.scale.set(1, 1, 1); c.mats.i3d = rm2; fitBlob(c, 0.75, ri.size[1]);
        const setN0 = c.V.setNight; c.V.setNight = (nn, env) => { setN0(nn, env); rm2.color.setScalar(nn ? 0.5 : 1); }; c.V.len = ri.size[1]; c.V.wid = ri.size[0];      /* 玩法线加的一句：骑车人的实际宽度，碰撞按它算（js/drive.js），不再按一辆小汽车的宽 */ c.V.setNight(c.V.night, c.V.env || null); c.done = true; n++; continue; } }
    if (loftAssets && installLoft(c,bi)) {n++;continue;}
    if(!has(A2,key))continue;
    let geo = null; scn.traverse(o => { if (o.isMesh && !geo) geo = o.geometry; }); if (!geo) continue;
    for (const o of [...c.grp.children]) if (o.userData.old) c.grp.remove(o);
    const tint = G2 ? (c.taxi ? new THREE.Color(0xf0c21c) : new THREE.Color(PAINTS[(bi * 7 + 3) % PAINTS.length])) : carTint(key, c.color, bi), rm = A2['t_' + key + '_r'], uTint = { value: G2 ? tint.clone() : new THREE.Color(1, 1, 1) };
    const m = G2 ? new THREE.MeshPhysicalMaterial({ map: A2['t_' + key], roughnessMap: rm, metalnessMap: rm, clearcoatMap: rm, roughness: 1, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 2.1, emissiveMap: A2['t_' + key + '_e'] || null, emissive: 0xffffff, emissiveIntensity: 0 })
      : new THREE.MeshPhysicalMaterial({ map: A2['t_' + key], color: tint, roughness: 0.45, metalness: 0.05, clearcoat: 0.75, clearcoatRoughness: 0.14 });
    m.onBeforeCompile = sh => { sh.uniforms.uCarAmb = c.amb; sh.uniforms.uTint = uTint; sh.uniforms.uPaintK = { value: c.taxi ? 1.45 : 1.15 }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vCarY;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vCarY = position.y;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCarAmb; uniform vec3 uTint; uniform float uPaintK; varying float vCarY;')
      .replace('#include <color_fragment>', G2 ? '#include <color_fragment>\n { vec4 rq = texture2D(roughnessMap, vRoughnessMapUv); float pm = smoothstep(0.2, 0.27, rq.g) * (1.0 - smoothstep(0.42, 0.55, rq.g)) * step(0.6, rq.r); { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * mix(1.0, clamp(lum * uPaintK, 0.55, 1.15), 0.45), pm); }      /* round-v28：车漆区不再直接用烘出来的贴图（上色图里的明暗、花斑都烘进去了，车漆发乌），改成这辆车的漆色乘上贴图里压扁了的明暗，门缝和把手还在，花斑没了 */ diffuseColor.rgb *= mix(1.0, 0.16, (1.0 - smoothstep(0.08, 0.11, rq.g)) * step(0.6, rq.r)); float dirt = (1.0 - smoothstep(0.06, 0.5, vCarY)) * 0.5; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5 + vec3(0.12, 0.105, 0.085), dirt); }'      /* 车身下半截蒙一层路上溅的灰（评委：车漆一整块太干净，像塑料车模） */ : '#include <color_fragment>')      /* 贴图是白车：只给车漆那一区染色，玻璃、灯、轮拱不染 */
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += (diffuseColor.rgb + 0.02) * vec3(1.0, 0.86, 0.66) * uCarAmb;'); }; m.customProgramCacheKey = () => 'caramb' + G2;
    fitBlob(c, info.size[0] - 0.2, info.size[1]);
    c.mats.i3d = m; const body = new THREE.Mesh(geo, m); body.position.y = info.lift || 0; body.castShadow = true; c.grp.add(body);
    const r = info.r, zf = -info.yf, zr = -info.yr, wx = info.half - 0.11, well = new THREE.MeshBasicMaterial({ color: 0x050505 });
    c.V.wheels.forEach((w, i) => { w.position.set(i % 2 ? -wx : wx, r, i < 2 ? zf : zr); w.scale.setScalar(r / 0.325);
      if (G2 && A2.m_wheel && A2.t_wheel) { let wg = null; A2.m_wheel.traverse(o => { if (o.isMesh && !wg) wg = o.geometry; }); WHEELM ||= new THREE.MeshStandardMaterial({ map: A2.t_wheel, roughness: 0.6, metalness: 0, emissiveMap: A2.t_wheel, emissive: 0xffffff, emissiveIntensity: 0.06 }); c.mats.wheel2 = WHEELM;
        for (const ch of [...w.children]) w.remove(ch); const wm = new THREE.Mesh(wg, WHEELM); wm.position.y = -0.325; wm.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; wm.castShadow = true; w.add(wm); } });      // 轮子的 Group 还是那四个（玩法转的是它），里面换成带胎纹和轮毂的模型
    for (const z of [zf, zr]) for (const sx of [1, -1]) { const d = new THREE.Mesh(new THREE.CircleGeometry(r * 1.2, 14), well); d.position.set(sx * (info.half - 0.36), r + 0.03, z); d.rotation.y = sx * Math.PI / 2; c.grp.add(d); }      // 轮拱里面：一块黑的
    const L = carMarks(key, geo, info), gm = new THREE.MeshBasicMaterial({ map: lampGlowTex(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const [p, col, sz, back] of [[L.head, 0xfff1d0, 0.46, 0], [L.tail, 0xff2a10, 0.3, 1]]) for (const sx of [1, -1]) { if (G2 && back) continue;      /* 第二代车的尾灯自己会亮（灯那张贴图），不再贴一团红光：位置对不准，评委说车尾飘着一团红 */ const q = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz * 0.7), gm.clone()); q.material.color.set(col).multiplyScalar((back ? 3.2 : 4) * (G2 ? 0.45 : 1)); q.position.set(sx * p[0], p[1], p[2]); if (back) q.rotation.y = Math.PI; q.renderOrder = 3; c.grp.add(q); (c.V.glows ||= []).push(q.material); }
    if (c.plates && G2) { const t = nevPlate('渝A·' + 'DF'[bi % 2] + String(10000 + (bi * 7919 + 38271) % 89999)); c.mats.plateText.map = t; c.mats.plateText.needsUpdate = true; }      // 新能源车：绿牌
    if (c.plates) { const [front, rear] = c.plates;      // 车牌字盖在贴图里那块空白牌子上
      if (L.plateF) { front.position.set(0, L.plateF.y, L.plateF.z); front.scale.set(L.plateF.w / 0.44 * 0.97, L.plateF.h / 0.12 * 0.94, 1); c.grp.add(front); }
      if (L.plateR) { rear.position.set(0, L.plateR.y, L.plateR.z); rear.scale.set(L.plateR.w / 0.44 * 0.97, L.plateR.h / 0.12 * 0.94, 1); c.grp.add(rear); } }
    if (c.taxi && c.mats.signText && L.sign.ok) for (const d of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(L.sign.w, 0.115), c.mats.signText); f.position.set(0, L.sign.y, d > 0 ? L.sign.z1 + 0.004 : L.sign.z0 - 0.004); if (d < 0) f.rotation.y = Math.PI; c.grp.add(f); }      // 顶灯前后两面的「出租」，夜里亮
    if (c.taxi && G2) {      // 的士前门上的公司名和编号（都是编的）：从侧面打一条线找到门板的位置和朝向，字贴上去
      DOORT ||= (() => { const cv = textureCanvas(); cv.width = 512; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 58px "PingFang SC","Heiti SC",sans-serif'; g.fillText('雾渡出租', 256, 42); g.font = 'bold 30px "PingFang SC","Heiti SC",sans-serif'; g.fillText('渝运 0' + '37 · 监督 000-0000', 256, 100); const t = canvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
      const rc = new THREE.Raycaster(), dm = new THREE.MeshStandardMaterial({ map: DOORT, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }), zc = (zf + zr) / 2 + (zf - zr) * 0.2, yc = (info.lift || 0) + info.size[2] * 0.47; body.updateMatrixWorld(true);
      for (const sx of [1, -1]) { const o = body.localToWorld(new THREE.Vector3(sx * 3, yc - (info.lift || 0), zc)), d = new THREE.Vector3(-sx, 0, 0).transformDirection(body.matrixWorld); rc.set(o, d); const h = rc.intersectObject(body, false)[0]; if (!h) continue;
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.155), dm), pt = c.grp.worldToLocal(h.point.clone()); pl.position.set(pt.x + sx * 0.006, pt.y, pt.z); pl.rotation.y = sx * Math.PI / 2; c.grp.add(pl); }
      // 顶灯：重庆的士车顶立着一块白灯箱，前后写「出租」，夜里亮。从上往下打一条线找到车顶
      const zt = (zf + zr) / 2 - 0.12; rc.set(body.localToWorld(new THREE.Vector3(0, 4, zt)), new THREE.Vector3(0, -1, 0)); const ht = rc.intersectObject(body, false)[0];
      if (ht && c.mats.signText) { const ty = c.grp.worldToLocal(ht.point.clone()).y, bm = new THREE.MeshStandardMaterial({ color: 0xf2f0e8, roughness: 0.35, emissive: 0xfff2c8, emissiveIntensity: 0 }), bx = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.15, 0.13), bm); bx.position.set(0, ty + 0.06, zt); bx.castShadow = true; c.grp.add(bx); c.mats.sign2 = bm;
        for (const d of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.115), c.mats.signText); f.position.set(0, ty + 0.065, zt + d * 0.067); if (d < 0) f.rotation.y = Math.PI; c.grp.add(f); } } }
    const setN = c.V.setNight; c.V.setNight = (nn, env) => { setN(nn, env); for (const g of c.V.glows) g.opacity = nn ? 0.95 : 0; if (G2) { uTint.value.copy(tint); m.color.setScalar(nn ? 0.62 : 1); m.emissiveIntensity = nn ? 3.4 : 0.15; } else m.color.copy(tint).multiplyScalar(nn ? 0.6 : 1); if (c.mats.signText) c.mats.signText.emissiveIntensity = nn ? (G2 ? 0.95 : 1.6) : 0.2; if (c.mats.sign2) c.mats.sign2.emissiveIntensity = nn ? 0.42 : 0; }; c.V.len = info.size[1];      /* 夜里车身压暗一点：贴图是白天的亮度，路灯底下不该比周围亮 */
    if (info && info.size) { c.V.len = info.size[1]; c.V.wid = info.size[0] * (c.grp.scale.x || 1); }      /* 玩法线加的一句：换上的车实际多长多宽，开车的碰撞按它算（js/drive.js） */
    c.V.setNight(c.V.night, c.V.env || null); c.done = true; n++;
  }
  for (const f of JAMS) n += f(A2) || 0;
  return n;
}

export {has, PAINTS, loftLow, loftEye, carShapes, loftAssets, jamSurfaces, compactModel, carFinish, installLoft, borrowShapes};
