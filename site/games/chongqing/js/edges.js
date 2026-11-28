import {canvasTexture, textureCanvas} from './tex.js?v=540a81c8f0';
// 世界的边（第八段）：走到哪儿都看不到「世界在这里结束了」。
// 1. 滨江路两头各一个隧道口：路钻进山嘴里，车开进去黑了、对面的车从黑里开出来（原来路铺到头就断了，车凭空出现和消失）。
// 2. 城外的山：原来地形只铺到 ±600 米，再往外是空的，从高处看是一圈悬崖和天。往外接一圈粗一点的山坡，一直接到天边那圈远山照片。
// 3. 江面往两头加长、对岸的平地铺到天边，换成一片屋顶的样子（原来是一块纯色的平板，楼像插在桌面上）。
// 都不进光照图，夜里只吃天光。
import * as THREE from '../lib/three.module.js';
import * as T from './terrain.js?v=540a81c8f0';
import { clamp, lerp, sstep, vnoise, rng } from './util.js?v=540a81c8f0';

export const PORTAL_X = 553;      // 隧道口的墙面在 x = ±553（滨江路铺到 ±560）
const IN_X = 598, IN_Z0 = -338, IN_Z1 = 152;      // 里面那块精细地形的范围（往外的山从这里接出去，重叠两米）

const cv = (w, h) => { const c = textureCanvas(); c.width = w; c.height = h; return c; };
function canopyTex() {      // 从远处看的一片树冠：深浅不一的绿色团块
  const c = cv(512, 512), g = c.getContext('2d'), R = rng(5151); g.fillStyle = '#2c3d22'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1500; i++) { const x = R() * 512, y = R() * 512, r = 5 + R() * 15, k = R(), col = k < 0.45 ? [26, 40, 20] : k < 0.85 ? [50, 70, 34] : [74, 92, 46]; for (const [dx, dy] of [[0, 0], [512, 0], [-512, 0], [0, 512], [0, -512]]) { const gr = g.createRadialGradient(x + dx - r * 0.25, y + dy - r * 0.25, 0, x + dx, y + dy, r); gr.addColorStop(0, `rgba(${col[0] + 16},${col[1] + 18},${col[2] + 8},0.9)`); gr.addColorStop(0.7, `rgba(${col[0]},${col[1]},${col[2]},0.75)`); gr.addColorStop(1, `rgba(${col[0] * 0.6 | 0},${col[1] * 0.6 | 0},${col[2] * 0.6 | 0},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, r, 0, 6.3); g.fill(); } }
  const t = canvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function roofTex() {      // 从高处看的一片老城：一块块屋顶，中间是街
  const c = cv(1024, 1024), g = c.getContext('2d'), R = rng(8282); g.fillStyle = '#2b2e2f'; g.fillRect(0, 0, 1024, 1024);
  const cols = ['#6f7274', '#7d7a72', '#5c6064', '#8a857b', '#676b6f', '#74685e', '#596a78', '#7b7f82', '#6a5a50', '#8c8e8c'];
  for (let by = 0; by < 8; by++) for (let bx = 0; bx < 8; bx++) {      // 八乘八个街区，每个街区里几栋楼
    const X0 = bx * 128 + 7, Y0 = by * 128 + 7, S = 114; if (R() < 0.06) { g.fillStyle = '#31452a'; g.fillRect(X0, Y0, S, S); continue; }      // 偶尔一块绿地
    let y = Y0; while (y < Y0 + S - 12) { const h = 16 + R() * 30; let x = X0; while (x < X0 + S - 12) { const w = 16 + R() * 40, ww = Math.min(w, X0 + S - x), hh = Math.min(h, Y0 + S - y); g.fillStyle = cols[R() * cols.length | 0]; g.fillRect(x, y, ww - 3, hh - 3); g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x + ww - 5, y + 2, 2, hh - 3); g.fillRect(x + 2, y + hh - 5, ww - 3, 2); if (R() < 0.5) { g.fillStyle = 'rgba(30,32,34,0.8)'; g.fillRect(x + 3 + R() * (ww - 12), y + 3 + R() * (hh - 12), 4, 4); } x += w; } y += h; }
  }
  const t = canvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function concTex() {      // 隧道口的混凝土：模板的横缝、往下淌的水渍
  const c = cv(512, 256), g = c.getContext('2d'), R = rng(3131); g.fillStyle = '#8d8c86'; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${R() < 0.5 ? '40,40,38' : '190,188,180'},${0.03 + R() * 0.05})`; g.fillRect(R() * 512, R() * 256, 1 + R() * 3, 1 + R() * 3); }
  for (let i = 0; i < 46; i++) { const x = R() * 512, w = 3 + R() * 16, h = 40 + R() * 200, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(34,36,30,0.42)'); gr.addColorStop(1, 'rgba(34,36,30,0)'); g.fillStyle = gr; g.fillRect(x, 0, w, h); }
  g.strokeStyle = 'rgba(40,40,38,0.35)'; g.lineWidth = 1.2; for (let y = 42; y < 256; y += 43) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } for (let x = 0; x < 512; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
  const t = canvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// 山嘴：滨江路两头，山从北边压下来盖过路，一直伸到江边。sx = ±1（东头、西头）；d 是往外离隧道口多远
const spurTop = d => 18.4 + 26 * sstep(0, 70, d);
const ZC = 127.8, WZ = 21;      // 隧道口的墙：正中在 z = 127.8，往两边各 21 米
function spur(x, z, base = T.baseH0(x, z)) {
  const d = Math.abs(x) - PORTAL_X; if (d < 0) return -1e9;
  const full = Math.max(base, lerp(1.5, spurTop(d), (1 - sstep(139, 157, z)) * sstep(40, 96, z)) - 30 * sstep(260, 620, d));
  const front = lerp(base - 0.4, 18.4, 1 - sstep(WZ - 2, WZ + 9, Math.abs(z - ZC)));      // 贴着墙的那一圈：墙后面和墙顶一样高，墙两边顺着落回原来的坡
  return lerp(front, full, sstep(0, 30, d));
}
// 城外的地面多高：照里面那块地形同一套山势往外推，北边封顶在两百米上下（再高就挡住天边那圈远山了），滨江路两头加上山嘴
export function outerH(x, z) {
  let h = T.baseH0(x, z); const cap = 150 + (vnoise(x / 190, z / 190) - 0.5) * 90 + (vnoise(x / 61, z / 61) - 0.5) * 24;
  if (h > cap) h = cap + (h - cap) * 0.08;
  return Math.max(h, spur(x, z, h));
}

export function buildEdges(scene, { water, low = false, deckConc = null }) {
  const mats = [], canopy = canopyTex();
  const hillM = new THREE.MeshStandardMaterial({ map: canopy, roughness: 1, metalness: 0, color: 0xb8c4a8 }); mats.push(hillM);
  // ---------- 城外的山 ----------
  {
    const pos = [], uv = [], idx = [], col = [], key = new Map();
    const vert = (x, z, drop = 0) => { const k = x + ',' + z + ',' + drop; let i = key.get(k); if (i !== undefined) return i; const h = (inner(x, z) ? Math.min(outerH(x, z), T.groundH(x, z) - 0.6) : outerH(x, z)) - drop      /* 伸进里面那块地形的那一排点：不能比里面的地面高。城外的山按没修过路的山势算，西头高架落回滨江路的地方（地面为了匝道压低过）山皮比桥面高，横在桥面上一条深绿色的带子（11/18） */, far = clamp((Math.hypot(x, z - 100) - 700) / 900, 0, 1), sh = 0.72 + 0.4 * vnoise(x / 140 + 7, z / 140 + 3) - far * 0.12; i = pos.length / 3; pos.push(x, h, z); uv.push(x / 70, z / 70); col.push(sh, sh, sh * (1 - far * 0.1)); key.set(k, i); return i; };
    const inner = (x, z) => Math.abs(x) < IN_X && z > IN_Z0 && z < IN_Z1;
    const quad = (x0, z0, x1, z1) => { const a = vert(x0, z0), b = vert(x1, z0), c = vert(x1, z1), d = vert(x0, z1); idx.push(a, d, b, b, d, c); };
    // 近处一圈（离里面那块地形三百米以内）格子细，接缝才对得上；再往外粗
    const N = 14, X1 = 938, Z0 = -674, Z1 = 152 + 14 * 0;
    for (let x = -X1; x < X1; x += N) for (let z = Z0; z < IN_Z1; z += N) { if (inner(x + N / 2, z + N / 2) && inner(x, z) && inner(x + N, z + N)) continue; quad(x, z, x + N, z + N); }
    const C = 84; for (let x = -1764; x < 1764; x += C) for (let z = -1690; z < IN_Z1 - 1; z += C) { if (x >= -X1 - 1 && x + C <= X1 + 1 && z >= Z0 - 1) continue; quad(x, z, x + C, Math.min(z + C, IN_Z1)); }
    // 贴着里面那块地形的一圈裙边：往下垂 40 米，接缝处高低差一点也看不到天
    const sk = [], skirt = (x0, z0, x1, z1) => { const ha = outerH(x0, z0) + 0.3, hb = outerH(x1, z1) + 0.3; sk.push(x0, ha, z0, x1, hb, z1, x0, ha - 40, z0, x1, hb, z1, x1, hb - 40, z1, x0, ha - 40, z0); };      /* 裙边单独一块、两面都画、不算光照（和山坡共用顶点的话，正反两面的法线互相抵消成零，着色出来是坏值，泛光会把它抹成一大块黑） */
    for (let x = -602; x < 598; x += N) { const xa = Math.round(x / N) * N; skirt(xa, Math.ceil(IN_Z0 / N) * N - N, xa + N, Math.ceil(IN_Z0 / N) * N - N); }
    for (let z = Math.ceil(IN_Z0 / N) * N - N; z < IN_Z1; z += N) for (const sx of [-1, 1]) { const xb = sx * Math.ceil(IN_X / N) * N; skirt(xb, z, xb, z + N); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    { const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.Float32BufferAttribute(sk, 3)); const ms = new THREE.Mesh(gs, new THREE.MeshBasicMaterial({ color: 0x1c2616, side: THREE.DoubleSide })); ms.name = 'outer-skirt'; ms.frustumCulled = false; scene.add(ms); }
    hillM.vertexColors = true; const m = new THREE.Mesh(g, hillM); m.name = 'outer-hills'; m.receiveShadow = false; m.frustumCulled = false; scene.add(m);
  }
  // ---------- 垫在最底下的一块地：哪儿都没盖到的地方不露天 ----------
  /* 大桥南头（立交匝道并进来的地方）桥面两肩的端头补护墙（11/18 Gary：「桥上有些奇怪的缺口」）。桥面板宽十八米，匝道只有十来米宽、偏东斜着并进来，
     桥面北端西边露出五米多、东边露出不到两米的一段板边，护墙只沿两侧走、到端头没收口，从匝道上看是一个敞着的豁口。补两段端头墙，各带一小段拐角接上侧墙。
     车本来就开不到这里（js/drive.js 按路宽拦着），所以只是看的，不进碰撞。bcap=0 不补。 */
  let capMat = null;
  if (new URLSearchParams(location.search).get('bcap') !== '0') { const B = T.BRIDGE, y = B.y + 0.05, H = 1.0, TH = 0.32, z = B.z0 + 0.16, RW = 7.2 + 0.16;      /* RW：原来两侧护墙的中线离桥中线多远（桥上的路半宽 7.2 米，墙贴在路边外面） */
    const mat = new THREE.MeshStandardMaterial({ color: 0xb4b1a8, roughness: 0.92, map: deckConc && deckConc.map ? deckConc.map : null }); mat.name = 'bridge-cap'; capMat = mat;      /* 只借桥上护墙那张混凝土贴图。整份材质借不得：它靠烘好的光照图发亮，单拿出来是纯黑的（试过） */
    const box = (x0, z0, x1, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0) + TH, H, Math.abs(z1 - z0) + TH), mat); m.position.set((x0 + x1) / 2, y + H / 2, (z0 + z1) / 2); m.castShadow = true; m.receiveShadow = true; m.name = 'bridge-cap'; scene.add(m); };
    box(B.x - RW, z, B.x - 3.3, z); box(B.x - RW, z, B.x - RW, z + 3.0);      // 西肩：端头一段，拐角顺着原来那道侧墙的线接上去
    box(B.x + RW, z, B.x + RW, z + 3.0); }      // 东肩只露一小截：补一段拐角
  { const m = new THREE.Mesh(new THREE.CircleGeometry(1780, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a3326, roughness: 1 })); m.position.set(0, -9.5, 200); m.name = 'base-disc'; scene.add(m); mats.push(m.material); }
  // ---------- 江面往两头加长；对岸的平地铺到天边、换成一片屋顶 ----------
  if (water && water.mesh) water.mesh.scale.x = 1.37;
  scene.traverse(o => { const p = o.geometry && o.geometry.parameters; if (o.isMesh && p && p.width === 2400 && p.height === 500 && Math.abs(o.position.z - 702) < 1) { const t = roofTex(); t.repeat.set(3560 / 420, 1450 / 420); o.material = new THREE.MeshStandardMaterial({ map: t, roughness: 1, color: 0x9aa0a4 }); mats.push(o.material); o.scale.set(3560 / 2400, 1450 / 500, 1); o.position.z = 452 + 725; o.name = 'far-bank'; } });
  // ---------- 隧道口 ----------
  const conc = new THREE.MeshStandardMaterial({ map: concTex(), roughness: 0.92, color: 0xc9c8c2 }), dark = new THREE.MeshBasicMaterial({ color: 0x030303, fog: false }), lampM = new THREE.MeshBasicMaterial({ color: 0xffd9a0, fog: false }); mats.push(conc);
  const sign = (txt, sub) => { const c = cv(512, 96), g = c.getContext('2d'); g.fillStyle = '#1d4f8f'; g.fillRect(0, 0, 512, 96); g.strokeStyle = '#e8ecef'; g.lineWidth = 4; g.strokeRect(5, 5, 502, 86); g.fillStyle = '#f2f4f5'; g.textAlign = 'center'; g.font = '600 44px "PingFang SC","Microsoft YaHei",sans-serif'; g.fillText(txt, 256, 50); g.font = '500 19px Helvetica,Arial,sans-serif'; g.fillText(sub, 256, 78); const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const portals = [], grpMats = [conc];
  for (const sx of [1, -1]) {
    const S = T.ROADS[0].s, s = sx > 0 ? S[S.length - 4] : S[3], zc = ZC, y0 = s.y, px = sx * PORTAL_X, grp = new THREE.Group(); grp.name = 'portal'; scene.add(grp);
    const HW = 14.75, HS = 4.6, HT = 7.4, WH = 12.4;      // 洞口半宽（连人行道一起）、直墙多高、拱顶多高；墙面往两边各多宽、多高
    // 墙面：一块带拱形洞的混凝土墙（形状画在 z–y 平面上，再立到 x = px）
    const sh = new THREE.Shape(); sh.moveTo(-WZ, -3); sh.lineTo(-WZ, WH); sh.lineTo(WZ, WH); sh.lineTo(WZ, -3); sh.lineTo(HW, -3); sh.lineTo(HW, HS); sh.absellipse(0, HS, HW, HT - HS, 0, Math.PI, false); sh.lineTo(-HW, -3); sh.lineTo(-WZ, -3);      /* 一笔画出来的门字形（拱形的缺口直接画在轮廓里，不用「挖洞」） */
    const wg = new THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false, curveSegments: 20 }); { const p = wg.attributes.position, u = wg.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + p.getZ(i)) / 7, p.getY(i) / 5); }
    const wall = new THREE.Mesh(wg, conc); wall.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; wall.position.set(px, y0, zc); wall.castShadow = true; wall.receiveShadow = true; grp.add(wall);      // 挤出的厚度朝山里
    // 洞口上面一道压顶、洞口一圈拱圈
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, WZ * 2 + 0.6), conc); cap.position.set(px + sx * 0.5, y0 + WH + 0.35, zc); cap.castShadow = true; grp.add(cap);
    { const ring = new THREE.Shape(); ring.moveTo(-HW - 0.7, -0.2); ring.lineTo(-HW - 0.7, HS); ring.absellipse(0, HS, HW + 0.7, HT - HS + 0.7, Math.PI, 0, true); ring.lineTo(HW + 0.7, -0.2); ring.lineTo(HW, -0.2); ring.lineTo(HW, HS); ring.absellipse(0, HS, HW, HT - HS, 0, Math.PI, false); ring.lineTo(-HW, -0.2); const rg = new THREE.ExtrudeGeometry(ring, { depth: 0.45, bevelEnabled: false, curveSegments: 20 }), r = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0x9c9b95, roughness: 0.85 })); mats.push(r.material); grpMats.push(r.material); r.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; r.position.set(px - sx * 0.44, y0, zc); r.castShadow = true; grp.add(r); }
    // 洞里：黑的筒子，往里几道越来越黑的帘子（车开进去是慢慢黑掉的，不是到某一格突然没了）；洞口往里一小段有两排灯
    const tube = new THREE.Mesh(new THREE.BoxGeometry(60, HT + 5, HW * 2 + 1), new THREE.MeshBasicMaterial({ color: 0x040404, side: THREE.BackSide, fog: false })); tube.position.set(px + sx * 31.3, y0 + (HT + 5) / 2 - 3.4, zc); grp.add(tube);
    for (const [d, a] of [[5, 0.45], [9, 0.7], [14, 0.9], [20, 1]]) { const cu = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2 + 1, HT + 4), new THREE.MeshBasicMaterial({ color: 0x030303, transparent: a < 1, opacity: a, depthWrite: a === 1, fog: false })); cu.position.set(px + sx * d, y0 + HT / 2, zc); cu.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; cu.renderOrder = 6; grp.add(cu); }
    for (let k = 0; k < 4; k++) for (const sz of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.28), lampM); l.position.set(px + sx * (1.9 + k * 3.1), y0 + HS + 1.55, zc + sz * 4.4); grp.add(l); }
    // 洞口上方的牌子
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.8), new THREE.MeshStandardMaterial({ map: sign(sx > 0 ? '江 北 隧 道' : '嘉 滨 隧 道', sx > 0 ? 'JIANGBEI TUNNEL' : 'JIABIN TUNNEL'), roughness: 0.6 })); mats.push(sg.material); grpMats.push(sg.material); sg.position.set(px - sx * 0.06, y0 + HT + 2.4, zc); sg.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; grp.add(sg);
    // 山嘴盖在里面那块地形上面的这一段（隧道口到 ±600）：从墙顶往里往上长，靠江一侧落到水边
    { const pos = [], uv = [], idx = [], nx = 8, nz = 26, xa = PORTAL_X + 0.7, xb = 589, za = 38, zb = 158;
      for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const ax = xa + (xb - xa) * i / nx, z = za + (zb - za) * j / nz, x = sx * ax, h = Math.max(spur(x, z), T.baseH0(x, z) - 0.4); pos.push(x, h, z); uv.push(x / 70, z / 70); }
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = i * (nz + 1) + j, b = a + nz + 1; if (sx > 0) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const col = new Float32Array(pos.length).fill(0.8); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      const m = new THREE.Mesh(g, hillM); m.name = 'spur'; m.castShadow = true; grp.add(m); }
    portals.push({ x: px, z: zc, y: y0, sx });
  }
  // 隧道口的墙背着太阳的时候不能是一块死黑（这些东西没进光照图，背阴面只吃得到一点天光）：按时间段补一层自己的底色
  const amb = []; if (capMat) { capMat.emissive = new THREE.Color(0xffffff); capMat.emissiveMap = capMat.map || null; if (!capMat.map) capMat.emissive.copy(capMat.color); amb.push(capMat); }      /* 桥头补的端墙也跟着时间段垫底光（旁边的护墙吃的是烘好的光照，背阴面不黑；它不垫就是一块黑的） */
  grpMats.forEach(m => { m.emissive = new THREE.Color(0xffffff); m.emissiveMap = m.map || null; if (!m.map) m.emissive.copy(m.color); amb.push(m); });
  const lowU = { uNight: { value: 0 } };      // 对岸矮楼的窗夜里亮多少（下面 lowrise 用）
  const setTime = tod => { const k = tod === 'night' ? 0.03 : tod === 'dusk' ? 0.09 : tod === 'fog' ? 0.4 : 0.48; for (const m of amb) m.emissiveIntensity = k; lowU.uNight.value = tod === 'night' ? 1 : tod === 'dusk' ? 0.75 : 0; lampM.color.setHex(0xffd9a0).multiplyScalar(tod === 'day' || tod === 'fog' ? 1 : 0.5); };
  setTime('day');
  /* 对岸沿江路两头外面的矮楼。那一带原来只有一张画着屋顶的平板（给隔江远看和航拍用的），可对岸的路能开过去，开到路的两头，贴着看就是一块画着格子的板，黄昏是一片黑。
     在路两头看得清的范围里（离岸两百米以内）放一片有高度的矮楼：一栋一个长方体，墙上的窗是着色器按世界坐标画的（三米一层、三米二一开间），夜里和黄昏一部分窗亮灯。
     别的东西（画面那一路的高楼、匝道）是后来才摆上的，所以等游戏准备好以后再摆：谁占了位置就让开。lowrise=0 关。 */
  const lowrise = (T, avoid, texs) => { const R = rng(4417), M = new THREE.Matrix4(), c = new THREE.Color(), NV = Math.max(1, (texs || []).length), lists = Array.from({ length: NV }, () => []), huts = [];
    for (const [xa, xb] of [[-760, -238], [470, 820]]) for (let x = xa; x < xb; x += 30) for (let z = 462; z < 660; z += 30) {
      for (let k = 0; k < 2; k++) { const w = 11 + R() * 13, d = 10 + R() * 12, far = Math.min(1, (z - 462) / 200), h = (R() < 0.3 ? 30 + R() * 20 : 15 + R() * 13) * (1 + far * 0.4), bx = x + 3 + k * 14 + R() * 3, bz = z + 3 + R() * (26 - d); const cx = bx + w / 2, cz = bz + d / 2, v = R() * NV | 0, tint = 0.78 + R() * 0.3, hut = R();
        if (avoid(cx, cz, Math.max(w, d) / 2 + 3)) continue; lists[v].push([cx, cz, w, h, d, tint]);
        if (hut < 0.7) huts.push([cx + (R() - 0.5) * w * 0.4, cz + (R() - 0.5) * d * 0.4, 3 + R() * 3, -9.4 + h, 2.2 + R() * 1.6, 2.6 + R() * 2.5, tint]);      // 屋顶上的楼梯间、水箱：楼顶不是一刀切平的
        if (hut > 0.45) huts.push([cx + (R() - 0.5) * w * 0.5, cz + (R() - 0.5) * d * 0.5, 1.6 + R(), -9.4 + h, 1.2 + R() * 1.2, 1.6 + R(), tint * 0.8]); } }
    const geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), out = [];
    lists.forEach((list, v) => { if (!list.length) return; const tx = texs && texs[v], U = { uMap: { value: tx ? tx.map : null }, uEm: { value: tx ? tx.em : null }, uTile: { value: new THREE.Vector2(19.2, tx && tx.map.image ? 19.2 * tx.map.image.height / tx.map.image.width : 68) } };
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 }); mat.onBeforeCompile = sh => { sh.uniforms.uNight = lowU.uNight; Object.assign(sh.uniforms, U);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLW; varying vec3 vLN;').replace('#include <project_vertex>', '#include <project_vertex>\n vLW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vLN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLW; varying vec3 vLN; uniform float uNight; uniform sampler2D uMap; uniform sampler2D uEm; uniform vec2 uTile;\nfloat lrH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }')
          .replace('#include <map_fragment>', `vec3 lrLit = vec3(0.0); if (abs(vLN.y) < 0.5) { vec2 uvw = vec2(dot(vLW.xz, vec2(abs(vLN.z), abs(vLN.x))), vLW.y + 9.4) / uTile; ${tx ? 'vec4 tc = texture2D(uMap, uvw); diffuseColor.rgb *= tc.rgb * 1.25; vec2 cell = floor(uvw * vec2(5.0, 22.0)) + floor(vLN.xz * 3.0); lrLit = texture2D(uEm, uvw).rgb * step(0.55, lrH(cell)) * (0.5 + 0.9 * lrH(cell * 1.7));' : 'diffuseColor.rgb *= 0.8;'} }
            else diffuseColor.rgb = vec3(0.34, 0.34, 0.33) * (0.8 + 0.4 * lrH(floor(vLW.xz / 2.5)));`)
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += lrLit * uNight * 1.4;'); }; mat.customProgramCacheKey = () => 'lowrise' + v + (tx ? 't' : 'n');
      const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((b, i) => { M.makeScale(b[2], b[3], b[4]); M.setPosition(b[0], -9.4, b[1]); im.setMatrixAt(i, M); im.setColorAt(i, c.setScalar(b[5])); });
      im.name = 'far-lowrise' + v; im.castShadow = false; im.receiveShadow = false; im.frustumCulled = false; scene.add(im); out.push(im); });
    if (huts.length) { const hm = new THREE.MeshStandardMaterial({ color: 0x8c8a84, roughness: 1 }), im = new THREE.InstancedMesh(geo, hm, huts.length); huts.forEach((b, i) => { M.makeScale(b[2], b[4], b[5]); M.setPosition(b[0], b[3], b[1]); im.setMatrixAt(i, M); im.setColorAt(i, c.setScalar(b[6])); }); im.name = 'far-lowrise-huts'; im.frustumCulled = false; scene.add(im); mats.push(hm); out.push(im); }
    return out; };
  return { portals, mats, outerH, setTime, lowrise };
}
