// 开车（第八段重写）：车是一个有重量的刚体。前后轴各自按「轮胎抓地有上限」出侧向力，所以会推头、会甩尾、拉手刹能漂；
// 碰撞按车身的长方形算，贴着看得见的东西：路两边的墙和护栏、楼、桥墩、灯杆、树干、别的车、公交，
// 以及场景里任何带 userData.solid 的物体（'box' 包围盒、'cyl' 竖直圆柱、'mesh' 顶点的凸包）。行人永远撞不到：先让开，让不开车就自己刹停。
// 约定都写在 README「开车和碰撞」一节。
import * as THREE from '../lib/three.module.js';
import * as T from './terrain.js?v=540a81c8f0';
import { clamp, lerp } from './util.js?v=540a81c8f0';

const G = 9.8, HL = 2.3, HW = 0.9, AX = 1.35, WB = 2.7, K2 = 1.5, K2C = 3.0;      // 车身半长半宽、重心到轴、轴距、转动惯量（行驶 / 碰撞）
const A0 = 0.085;                                                                    // 侧偏角到多大用满抓地
/* 抓地上限（几个 g）跟着车速走。第八段第一版照真车给了 1.4 个 g，Gary 试玩：「比第一版更难受，拐弯都拐不过去」（40 km/h 油门不松打满方向，转 90 度要往前冲 19 米，老版本 11 米）。
   这是看风景的游戏，不是拟真赛车：城里的车速给到两个半 g 以上，越快越少，高速还是稳的。tools/turn_bench.mjs 量 */
const DRIFT_GRIP = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('dgrip') || 0.5), DRIFT_FRONT = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('dfront') || 0.4), DRIFT_PUSH = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('dpush') || 4), DRIFT_MAX = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('dmax') || 0.55), DRIFT_DAMP = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('ddamp') || 2.2);      /* 漂移时后轮抓地减几成、横得太厉害时的回正阻尼（调手感用） */
const MU = sp => 2.9 - 1.0 * clamp((sp - 8) / 34, 0, 1), MUF = 1.38;      // MUF：只给老的调用处留着（估方向盘能打多大用 MU(车速)）
export const steerLock = sp => clamp(Math.atan(WB * MU(sp) * G * 1.1 / Math.max(sp * sp, 1)), 0.045, 0.6);      // 这个车速下方向打满是多大的转角
const GEAR_TOP = [0, 13.5, 23, 33, 43.5, 56];                                         // 每一挡拉到头的车速（米/秒），只管声音和转速表
export const CAR_DIM = { hl: HL, hw: HW };

// ---------- 凸多边形相交（分离轴）：返回把 A 推出 B 的方向和深度 ----------
const _ax = [];
function sat(A, B) {
  let best = 1e9, bx = 0, bz = 0;
  for (let pass = 0; pass < 2; pass++) {
    const P = pass ? B : A, n = P.length;
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n]; let nx = b[1] - a[1], nz = a[0] - b[0]; const l = Math.hypot(nx, nz); if (l < 1e-6) continue; nx /= l; nz /= l;
      let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for (const p of A) { const d = p[0] * nx + p[1] * nz; if (d < a0) a0 = d; if (d > a1) a1 = d; }
      for (const p of B) { const d = p[0] * nx + p[1] * nz; if (d < b0) b0 = d; if (d > b1) b1 = d; }
      const o1 = a1 - b0, o2 = b1 - a0; if (o1 <= 0 || o2 <= 0) return null;
      if (o1 < o2) { if (o1 < best) { best = o1; bx = -nx; bz = -nz; } } else if (o2 < best) { best = o2; bx = nx; bz = nz; }
    }
  }
  return { nx: bx, nz: bz, depth: best };
}
const inPoly = (P, x, z) => { let s = 0; for (let i = 0, n = P.length; i < n; i++) { const a = P[i], b = P[(i + 1) % n], c = (b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]); if (c === 0) continue; if (s === 0) s = Math.sign(c); else if (Math.sign(c) !== s) return false; } return true; };
// 两个相交的凸多边形碰在哪：各自钻进对方的顶点取平均；一个都没有就取 A 朝着 B 的那个顶点
function contact(A, B, nx, nz) {
  let x = 0, z = 0, n = 0; for (const p of A) if (inPoly(B, p[0], p[1])) { x += p[0]; z += p[1]; n++; } for (const p of B) if (inPoly(A, p[0], p[1])) { x += p[0]; z += p[1]; n++; }
  if (n) return [x / n, z / n];
  let b = A[0], bd = 1e9; for (const p of A) { const d = p[0] * nx + p[1] * nz; if (d < bd) { bd = d; b = p; } } return [b[0], b[1]];
}
function hull(pts) {      // 凸包（Andrew）
  pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (pts.length < 3) return pts;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop(); return lo.concat(up);
}
export const boxPoly = (x, z, yaw, hl, hw, out) => {      // 车头朝 (sin yaw, cos yaw) 的长方形的四个角
  const s = Math.sin(yaw), c = Math.cos(yaw), P = out || [[0, 0], [0, 0], [0, 0], [0, 0]];
  P[0][0] = x + s * hl + c * hw; P[0][1] = z + c * hl - s * hw; P[1][0] = x + s * hl - c * hw; P[1][1] = z + c * hl + s * hw;
  P[2][0] = x - s * hl - c * hw; P[2][1] = z - c * hl + s * hw; P[3][0] = x - s * hl + c * hw; P[3][1] = z - c * hl - s * hw; return P;
};

export function makeDrive({ car, W, scene, traffic, street, jam, fx = {} }) {
  Object.assign(car, { vx: 0, vz: 0, w: 0, gear: 1, rpm: 0.15, slip: 0, drift: 0, skid: 0, hitN: 0, thr: 0, brk: 0, shiftT: 0, gp: 0, bodyP: 0, bodyR: 0, bob: 0, bobV: 0, solid: true, scrape: 0, aLong: 0, aLat: 0, pedStop: 0, stuckT: 0 });
  const info = {}, me = boxPoly(0, 0, 0, HL, HW), tmpP = boxPoly(0, 0, 0, 1, 1);

  // ---------- 不动的实体：楼、桥墩、树干，加上场景里带 userData.solid 的 ----------
  const CELL = 20; let grid = new Map(), statics = [], tagged = -1, scanT = 0;
  const put = c => {
    statics.push(c); const x0 = Math.floor((c.cx - c.r) / CELL), x1 = Math.floor((c.cx + c.r) / CELL), z0 = Math.floor((c.cz - c.r) / CELL), z1 = Math.floor((c.cz + c.r) / CELL);
    for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const k = i + ',' + j; (grid.get(k) || grid.set(k, []).get(k)).push(c); }
  };
  const addPoly = (poly, y0, y1, ground, ref, hydShell=false) => { let cx = 0, cz = 0; for (const p of poly) { cx += p[0]; cz += p[1]; } cx /= poly.length; cz /= poly.length; let r = 0; for (const p of poly) r = Math.max(r, Math.hypot(p[0] - cx, p[1] - cz)); put({ poly, cx, cz, r, y0, y1, ground, ref, hydShell }); };
  const addCyl = (cx, cz, rad, y0, y1, ground, ref) => put({ cx, cz, r: rad, rad, y0, y1, ground, ref });
  const v3 = new THREE.Vector3(), m4 = new THREE.Matrix4(), inv = new THREE.Matrix4(), bb = new THREE.Box3(), bb2 = new THREE.Box3();
  function localBox(o) {      // 这个物体（连同它下面的子物体）在自己坐标系里的包围盒
    bb.makeEmpty(); inv.copy(o.matrixWorld).invert();
    o.traverse(c => { if (!c.geometry) return; if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); bb2.copy(c.geometry.boundingBox); if (c !== o) bb2.applyMatrix4(m4.multiplyMatrices(inv, c.matrixWorld)); bb.union(bb2); });
    return bb;
  }
  function addTagged(o, kind, mw) {      // mw：世界矩阵（实例化的每一份各有一个）
    const b = o.userData._lb || (o.userData._lb = localBox(o).clone()); if (b.isEmpty()) return;
    const cs = []; for (const x of [b.min.x, b.max.x]) for (const z of [b.min.z, b.max.z]) for (const y of [b.min.y, b.max.y]) { v3.set(x, y, z).applyMatrix4(mw); cs.push([v3.x, v3.z, v3.y]); }
    const y0 = Math.min(...cs.map(c => c[2])), y1 = Math.max(...cs.map(c => c[2]));
    if (kind === 'cyl') { v3.set((b.min.x + b.max.x) / 2, 0, (b.min.z + b.max.z) / 2).applyMatrix4(mw); const e = mw.elements, sx = Math.hypot(e[0], e[2]), sz = Math.hypot(e[8], e[10]); addCyl(v3.x, v3.z, Math.max((b.max.x - b.min.x) * sx, (b.max.z - b.min.z) * sz) / 2, y0, y1, false, o); }
    else if (kind === 'mesh') {
      const pts = []; o.traverse(c => { if (!c.geometry || !c.geometry.attributes.position) return; const p = c.geometry.attributes.position, st = Math.max(1, Math.floor(p.count / 600)), M = c === o ? mw : m4.multiplyMatrices(mw, new THREE.Matrix4().multiplyMatrices(inv.copy(o.matrixWorld).invert(), c.matrixWorld)); for (let i = 0; i < p.count; i += st) { v3.fromBufferAttribute(p, i).applyMatrix4(M); pts.push([v3.x, v3.z]); } });
      const h = hull(pts); if (h.length >= 3) addPoly(h, y0, y1, false, o);
    }
    else addPoly(hull(cs.map(c => [c[0], c[1]])), y0, y1, false, o);
  }
  function rescan() {
    grid = new Map(); statics = [];
    for (const b of W.colliders) { const w = b[2] - b[0], d = b[3] - b[1]; if (w < 1 && d < 1) addCyl((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.max(w, d) / 2 + 0.05, -1e9, 1e9, true, null); else addPoly([[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]], -1e9, 1e9, true, null); }
    // The riverside road is on a deck above terrain. Its car must still hit
    // the masonry when the pedestrian mesh opens a door through the shell.
    for(const [x0,x1,z0,z1,base,top] of W.hydUnits || []) {
      if(base>8) continue;
      addPoly([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],base-.25,top+3,false,null,true);
    }
    let n = 0; scene.updateMatrixWorld();
    scene.traverse(o => {
      const k = o.userData && o.userData.solid; if (!k) return; n++;
      if (o.isInstancedMesh) { const M = new THREE.Matrix4(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); M.premultiply(o.matrixWorld); addTagged(o, k, M); } }
      else addTagged(o, k, o.matrixWorld);
    });
    tagged = n;
  }
  const countTagged = () => { let n = 0; scene.traverse(o => { if (o.userData && o.userData.solid) n++; }); return n; };

  // ---------- 路两边：地面的路到墙根（人行道能压上去，路沿有一下颠），桥面到护栏；路的尽头封着 ----------
  const closed = (s, sg) => {      // 这一侧有没有砌路沿和墙（路口那里没有）。和 world.js 铺路时的判断是同一句
    const c = s._cl || (s._cl = {}); if (c[sg] !== undefined) return c[sg];
    const rd = s.rd, ex = s.x + s.tz * sg * (rd.hw + 0.4), ez = s.z - s.tx * sg * (rd.hw + 0.4);
    return c[sg] = !(T.inOtherRoad(rd, ex, ez, s.y) || T.inOtherRoad(rd, s.x + s.tz * sg * (rd.hw - 2.2), s.z - s.tx * sg * (rd.hw - 2.2), s.y));
  };
  const onPlaza = (s, sg) => sg < 0 && s.rd.name === 'slope' && s.x > T.PLAZA.x0 + 1 && s.x < T.PLAZA.x1 - 1;
  const cand = [];
  function corridor(x, z) {      // 这一点出没出能开的范围：没出返回 null，出了返回往回推的方向和深度
    if (api.free) return null;
    if(street?.borrow?.upper(car.x,car.z,car.y)) {
      for(const [depth,nx,nz] of [[134-x,1,0],[x-314,-1,0],[492-z,0,1],[z-500,0,-1]]) if(depth>0) return {depth,nx,nz};
      return null;
    }
    let n = 0;
    const g1 = T.nearRoad(x, z, 1), g2 = g1 ? T.nearRoad(x, z, 1, g1.s.rd) : null, r1 = T.nearRamp(x, z, car.y, 2.6), r2 = r1 ? T.nearRamp(x, z, car.y, 2.6, 1, r1.s.rd) : null;
    for (const q of [g1, g2, r1, r2]) {
      if (!q) continue; const s = q.s, ramp = !!s.rd.ramp, dx = x - s.x, dz = z - s.z, lat = dx * s.tz - dz * s.tx, al = dx * s.tx + dz * s.tz, sg = lat >= 0 ? 1 : -1;
      if (!ramp && Math.abs(T.sampleH(s, x, z) - car.y) > 1.1) continue;
      const lim = ramp ? s.hw - 0.03 : onPlaza(s, sg) ? s.hw + 0.4 + T.PLAZA.d : s.hw + 0.48, over = Math.abs(lat) - lim, S = s.rd.s;
      let end = 0; if (s.i === 0 && al < 0) end = -al; else if (s.i === S.length - 1 && al > 0) end = al;      // 过了这条路的头
      if (over <= 0 && end <= 0) return null;
      const c = cand[n] || (cand[n] = {}); n++;
      if (end > Math.max(over, 0)) { const d = s.i === 0 ? 1 : -1; c.nx = s.tx * d; c.nz = s.tz * d; c.depth = end; c.end = true; } else { c.nx = -s.tz * sg; c.nz = s.tx * sg; c.depth = over; c.end = false; }
      c.ramp = ramp;
    }
    if (!n) return null;      // 附近根本没有路（不该发生）：不管
    /* 路口（宽的桥面接窄的匝道这种）：车角出了这条路的「头」，但旁边就是接着的那条路，就往接着的那条路里挤（横着推），不当成迎面一堵墙把车顶停 */
    /* 两条路交汇处的墙头（这一点同时出了两条路，各出一点点）：削掉一米多的尖角，车角蹭着墙头滑过去，不会被两面墙轮流顶着卡死 */
    if (n >= 2) { let d1 = 1e9, d2 = 1e9; for (let i = 0; i < n; i++) { const d = cand[i].depth; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } if (d1 + d2 < 1.7) return null; }
    let b = null; for (let i = 0; i < n; i++) if (!cand[i].end && cand[i].depth < 3.5 && (!b || cand[i].depth < b.depth)) b = cand[i];
    if (!b) { b = cand[0]; for (let i = 1; i < n; i++) if (cand[i].depth < b.depth) b = cand[i]; }
    return b;
  }
  // 车轮底下多高：路面、桥面，加上人行道比路面高出的那一截
  function wheelH(x, z) {
    if (api.free) return 0;
    if(street?.borrow?.upper(car.x,car.z,car.y)) return 54;
    let h = T.surfH(x, z, car.y, info);
    /* 桥头（宽桥面接窄匝道）：terrain.surfH 只看离得最近的那一个采样点，最近的要是窄匝道上的点，会把还在宽桥面上的车轮判成悬空，车就掉到桥底下的路上去了。
       这里把和车差不多高的两条匝道都看一遍，哪条的桥面盖得住这一点就站哪条 */
    if (!info.r && car.y > h + 1.5) { const r1 = T.nearRamp(x, z, car.y, 2.4), r2 = r1 ? T.nearRamp(x, z, car.y, 2.4, 1, r1.s.rd) : null; let hh = -1e9; for (const r of [r1, r2]) if (r && r.d < r.s.hw + 2.4) hh = Math.max(hh, T.sampleH(r.s, x, z)); if (hh > h) return hh; }
    if (!info.r && info.s) { const s = info.s, lat = (x - s.x) * s.tz - (z - s.z) * s.tx, a = Math.abs(lat), sg = lat >= 0 ? 1 : -1; if (a > s.hw - 1.7 && (a < s.hw + 0.6 || info.plaza > 0.5) && Math.abs(h - T.sampleH(s, x, z)) < 0.3 && closed(s, sg)) h += 0.17; }
    return h;
  }

  // ---------- 冲量：在 (cx,cz) 这一点、沿法线 (nx,nz) 把车弹开 ----------
  let hitJ = 0, hitKind = '', scrapeNow = 0;
  function bounce(nx, nz, depth, cx, cz, ovx, ovz, e, mu, kind, spin = 1) {
    car.x += nx * depth; car.z += nz * depth;
    const rx = (cx - car.x) * spin, rz = (cz - car.z) * spin, pvx = car.vx + car.w * rz - ovx, pvz = car.vz - car.w * rx - ovz, vn = pvx * nx + pvz * nz;
    if (vn >= 0) return 0;
    const rn = rz * nx - rx * nz, j = -(1 + (vn < -1.5 ? e : 0)) * vn / (1 + rn * rn / K2C);
    car.vx += j * nx; car.vz += j * nz; car.w += rn * j / K2C;
    const tx = -nz, tz = nx, vt = pvx * tx + pvz * tz, rt = rz * tx - rx * tz, jt = clamp(-vt / (1 + rt * rt / K2C), -mu * j, mu * j);
    car.vx += jt * tx; car.vz += jt * tz; car.w += rt * jt / K2C;
    if (j > hitJ) { hitJ = j; hitKind = kind; } scrapeNow = Math.max(scrapeNow, Math.min(1, Math.abs(vt) / 12));
    return j;
  }

  // ---------- 别的车：路上跑的、公交、洪崖洞前慢慢挪的那一排 ----------
  const others = [];      // 每帧重排：{ poly, cx, cz, vx, vz, ref, r }
  let nOthers = 0;
  function gather(withTraffic=true) {
    nOthers = 0; car.aheadGap = 1e9; const sn0 = Math.sin(car.th), cs0 = Math.cos(car.th);
    const add = (x, y, z, yaw, hl, hw, v, ref) => {
      if (Math.abs(y - car.y) > 2.2 || (x - car.x) ** 2 + (z - car.z) ** 2 > 40 * 40) return;
      const o = others[nOthers] || (others[nOthers] = { poly: boxPoly(0, 0, 0, 1, 1) }); nOthers++;
      { const lf = (x - car.x) * sn0 + (z - car.z) * cs0, ll = (x - car.x) * cs0 - (z - car.z) * sn0; if (lf > 0 && Math.abs(ll) < 1.7) car.aheadGap = Math.min(car.aheadGap, lf - HL - hl); }      /* 正前方最近的一辆车离车头还有多远（录屏用的自动驾驶靠它跟车不追尾） */
      boxPoly(x, z, yaw, hl, hw, o.poly); o.cx = x; o.cz = z; o.yaw = yaw; o.hl = hl; o.hw = hw; o.vx = Math.sin(yaw) * v; o.vz = Math.cos(yaw) * v; o.v = v; o.ref = ref; o.r = Math.hypot(hl, hw);
    };
    /* 骑电动车、摩托的人靠路边骑（11/18 Gary：「摩托车就能把汽车卡住」）：原来骑在车道正中、和汽车一个速度，玩家跟在后面过不去，碰它一下它还原地愣一秒半，后面的车跟着全停。
       现在离路沿七十厘米骑，一条车道里汽车从它左边过得去，不用压中线；被碰了只顿三分之一秒。绕大环的（单车道匝道上没地方靠）不动。 */
    for(const c of street?.parked || []) if(c.parked) {const p=c.group.position;add(p.x,p.y,p.z,c.group.rotation.y,2.35,1,0,c);}
    if(!withTraffic) return;
    for(const g of W.cangbaiCars||[]) if(g.visible) add(g.position.x,54,g.position.z,g.rotation.y,2.35,.94,0,g);
    if (traffic) for (const c of traffic.list) if (!c.edge && c.V.wid && c.V.wid < 1.2 && c.t0 === undefined && c.rd && c.rd.hw) { c.edge = 1; c.lane = c.rd.hw - 1.7 - 0.7; }
    if (traffic) for (const c of traffic.list) { if(c.reaction) continue; const p = c.grp.position; add(p.x, p.y, p.z, c.grp.rotation.y, (c.V.len || 4.5) / 2 * c.grp.scale.z, c.V.wid ? Math.max(0.32, c.V.wid / 2 - (c.V.wid > 1.7 ? 0.07 : 0)) : 0.92      /* 骑电动车、摩托的人：按人和车的实际宽度（七八十厘米），贴着它开过去不会隔着半米被挡住 */, (c.vNow || c.v) * (c.kGo === undefined ? 1 : c.kGo), c); }
    if (street) for (const c of street.buses) { const p = c.grp.position; add(p.x, p.y, p.z, c.grp.rotation.y, 5.8, 1.27, c.v * (c.kGo === undefined ? 1 : c.kGo), c); }
    if (jam && jam.cars) for (const k of jam.cars) if (k.x !== undefined) add(k.x, jam.y, k.z, k.yaw, k.hl || 2.3, k.hw || 0.92, k.v * (k.kGo === undefined ? 1 : k.kGo), k);
  }
  // 别的车看见玩家挡在前面就刹住；被撞了也停一会儿。后面的车跟着停，不从前车身上穿过去。
  function yieldAll(dt, walker = null) {
    const fxm = Math.sin(car.th), fzm = Math.cos(car.th);
    const one = (c, x, y, z, yaw, hl, v, isJam) => {
      c.hitT = Math.max(0, (c.hitT || 0) - dt); let k = 1;      // k：这一帧照常走的比例
      const dx = car.x - x, dz = car.z - z;
      /* 弯道上（螺旋匝道）直着往前看会漏掉玩家：沿着这辆车自己要走的路往前数三十来米，玩家压在这条线上就算挡着 */
      if (!isJam && c.rd && c.rd.s && Math.abs(y - car.y) < 2.5 && dx * dx + dz * dz < 45 * 45) {
        const S = c.rd.s, n = S.length; let si = c._si === undefined ? -1 : c._si, bd = 1e9;
        if (si < 0) { for (let i = 0; i < n; i++) { const d = (S[i].x - x) ** 2 + (S[i].z - z) ** 2 + (S[i].y - y) ** 2 * 4; if (d < bd) { bd = d; si = i; } } }
        else { let b = si; for (let j = -4; j <= 8; j++) { const i = ((si + j * c.dir) % n + n) % n, d = (S[i].x - x) ** 2 + (S[i].z - z) ** 2 + (S[i].y - y) ** 2 * 4; if (d < bd) { bd = d; b = i; } } si = bd > 400 ? -1 : b; }
        c._si = si;
        if (si >= 0) for (let j = 3; j <= 18; j++) { let i = si + j * c.dir; if (c.rd.closed === false || !('closed' in c.rd)) { if (i < 0 || i >= n) { if (c.rd.ramp === undefined && !c.rd.s[0].rd) i = ((i % n) + n) % n; else break; } } else i = ((i % n) + n) % n;
          const q = S[i], th = Math.atan2(q.tx, q.tz) + (c.dir < 0 ? Math.PI : 0), px = q.x - Math.cos(th) * c.lane, pz = q.z + Math.sin(th) * c.lane;
          if (Math.abs(q.y - car.y) < 2.5 && (car.x - px) ** 2 + (car.z - pz) ** 2 < 2.3 * 2.3) { const gap = j * 2 - hl - HL, myV = Math.max(0, car.vx * Math.sin(th) + car.vz * Math.cos(th)); k = Math.min(k, clamp((myV + Math.max(0, gap - (fxm * Math.sin(th) + fzm * Math.cos(th) > 0.5 ? 11.5 : 3)) * 0.8) / v, 0, 1)); break; }      /* 同向跟在玩家后面的：停在跟车镜头后面，不夹在镜头和车中间 */ }
      } else if (!isJam) c._si = undefined;
      if (Math.abs(y - car.y) < 2.5 && dx * dx + dz * dz < 60 * 60) {
        const s = Math.sin(yaw), cs = Math.cos(yaw), sf = dx * s + dz * cs, sl = dx * cs - dz * s, same = fxm * s + fzm * cs;
        const ext = Math.abs(fxm * s + fzm * cs) * HL + Math.abs(fxm * cs - fzm * s) * HW, extL = Math.abs(fxm * cs - fzm * s) * HL + Math.abs(fxm * s + fzm * cs) * HW;      // 玩家的车身投到这辆车的前后、左右方向上各占多长
        const gap = sf - hl - ext, myV = car.vx * s + car.vz * cs, keep = same > 0.5 ? 11.5 : 2.2;      // 同向跟在玩家后面的：隔远一点，不挤进跟车镜头里
        if (gap > -hl && Math.abs(sl) < 0.95 + extL + 0.35) k = clamp((Math.max(0, myV) + Math.max(0, gap - keep) * 0.8) / v, 0, 1);      // 前面有玩家：最快只能是「玩家往前走的速度 + 还剩的空当」
      }
      if (walker && Math.abs(walker.y-y)<2.5) {
        const s=Math.sin(yaw), cs=Math.cos(yaw), wx=walker.x-x, wz=walker.z-z;
        const front=wx*s+wz*cs, side=wx*cs-wz*s;
        const width=isJam ? c.hw||0.92 : c.V?.wid/2 || (hl>4 ? 1.27 : 0.92);
        if(front>=0 && Math.abs(side)<width+0.5) {
          k=Math.min(k,clamp((front-hl-0.3-0.9)*0.8/v,0,1));
        }
      }
      if (c.hitT > 0) k = 0;
      k = clamp(k, 0, 1); c.held = k < 0.15; c.kGo = k;
      if (k < 1) c.off = (c.off || 0) - (1 - k) * (c.t0 !== undefined ? c.v : v) * dt;      // 绕大环的车：off 按主路的车速折成时间，所以这里用 c.v
      else if (c.off < 0 && !isJam) c.off += Math.min(-c.off, 2.2 * dt);      // 没人挡了：稍微开快一点，把落下的路追回来
    };
    if (traffic) for (const c of traffic.list) { const p = c.grp.position; one(c, p.x, p.y, p.z, c.grp.rotation.y, 2.3, c.vNow || c.v, false); }      /* vNow：这一刻实际多快（匝道上比主路快）。该让多少按它算，不然它以为自己才 40，从后面顶上来 */
    if (street) for (const c of street.buses) { const p = c.grp.position; one(c, p.x, p.y, p.z, c.grp.rotation.y, 5.8, c.v, false); }
    if (jam && jam.cars) {
      for (const k of jam.cars) if (k.x !== undefined) one(k, k.x, jam.y, k.z, k.yaw, 2.3, k.v, true);
      for (let pass = 0; pass < 3; pass++) for (const a of jam.cars) { if (a.kGo >= 1 || a.x === undefined) continue; for (const b of jam.cars) { if (b === a || b.dir !== a.dir || b.kGo <= a.kGo) continue; const gap = (a.x - b.x) * a.dir - 4.9; if (gap < -3 || gap > 5) continue; const k = Math.max(a.kGo, clamp(gap / 5, 0, 1)); if (k < b.kGo) { b.off -= (b.kGo - k) * b.v * dt; b.kGo = k; } } }      // 这一排挨得近：前车停了，后车跟着停
    }
    // 同一条路同一条车道上，后车离前车太近就跟着慢下来（只看被拦住的车后面那几辆）
    const lists = [traffic ? traffic.list : [], street ? street.buses : []];
    for (const L of lists) for (const c of L) {
      if (c.kGo === undefined || c.kGo >= 1) continue;
      for (const L2 of lists) for (const d of L2) {
        if (d === c || d.rd !== c.rd || d.dir !== c.dir || Math.abs(d.lane - c.lane) > 1.5 || (d.kGo !== undefined && d.kGo <= c.kGo)) continue;
        const pc = c.grp.position, pd = d.grp.position, s = Math.sin(d.grp.rotation.y), cs = Math.cos(d.grp.rotation.y), sf = (pc.x - pd.x) * s + (pc.z - pd.z) * cs, sl = (pc.x - pd.x) * cs - (pc.z - pd.z) * s;
        if (Math.abs(pc.y - pd.y) > 3 || Math.abs(sl) > 2 || sf < 0) continue;
        const room = sf - (L2 === lists[1] ? 5.8 : 2.3) - (L === lists[1] ? 5.8 : 2.3) - 2.5; if (room > 14) continue;
        const k = Math.max(c.kGo, clamp(room / 14, 0, 1)); if (k < (d.kGo === undefined ? 1 : d.kGo)) { d.off = (d.off || 0) - ((d.kGo === undefined ? 1 : d.kGo) - k) * d.v * dt; d.kGo = k; d.held = k < 0.15; }
      }
    }
  }

  // ---------- 行人：车压上人行道、朝人开过去时，人往墙根让；让不开的，车自己停下 ----------
  const peds = []; let nPeds = 0;
  function gatherPeds(dt) {
    nPeds = 0; car.pedAhead = 1e9; car.pedBack = 1e9; if (!street) return;
    const sp = Math.hypot(car.vx, car.vz), hx = Math.sin(car.th), hz = Math.cos(car.th), back = car.vx * hx + car.vz * hz < -0.3;
    let fxm = hx, fzm = hz; if (sp > 3) { const k = back ? -1 : 1; fxm = lerp(hx, k * car.vx / sp, 0.7); fzm = lerp(hz, k * car.vz / sp, 0.7); const l = Math.hypot(fxm, fzm); fxm /= l; fzm /= l; }      /* 车在侧滑、在拐弯时，看的是车实际要去的方向 */
    const add = (x, z, y, ref) => {
      const dx = x - car.x, dz = z - car.z, d2 = dx * dx + dz * dz; if (d2 > 30 * 30 || Math.abs(y - car.y) > 2) return false;
      const p = peds[nPeds] || (peds[nPeds] = {}); nPeds++; p.x = x; p.z = z;p.ref=ref;
      if(ref && street.hit && (sp>2 || ref.reaction?.stumbling)) return d2<256;
      const lf = dx * fxm + dz * fzm, ll = Math.abs(dx * fzm - dz * fxm);
      if (ll < HW + 0.75 + Math.min(0.6, Math.abs(lf) * 0.03)) { if (lf > 0) car.pedAhead = Math.min(car.pedAhead, lf - HL - 0.5); else car.pedBack = Math.min(car.pedBack, -lf - HL - 0.5); }
      return d2 < 16 * 16;
    };
    if (street.walkers) for (const p of street.walkers) {
      if(p.reaction) {const q=p.reaction.pos;add(q.x,q.z,q.y,p);continue;}
      let tgt = 0;
      if (p.x !== undefined && add(p.x + (p.dx || 0), p.z + (p.dz || 0), p.py === undefined ? car.y : p.py,p) && p.rd && !p.rd.ramp && Math.abs(p.off) > p.rd.hw - 1.8) {
        // 车在这一侧的人行道上或者正贴着路沿朝这边来：人往外侧（墙根）靠
        const nr = T.nearRoad(car.x, car.z, 1);
        if (nr?.s.rd === p.rd) {
          const lat=(car.x-nr.s.x)*nr.s.tz-(car.z-nr.s.z)*nr.s.tx, sg=Math.sign(p.off);
          const dx=p.x+(p.dx||0)-car.x, dz=p.z+(p.dz||0)-car.z;
          const ahead=(dx*fxm+dz*fzm)*(back?-1:1), gap=Math.abs(dx*fzm-dz*fxm);
          // At a bend the straight-ahead stopping corridor can reach the kerb
          // while the centre of the car is still in its marked lane.
          if(lat*sg>p.rd.hw-3.4 || (lat*sg>0 && ahead>-3 && gap<HW+2.4))
            tgt=sg*Math.max(0,p.rd.hw+.22-Math.abs(p.off));
        }
      }
      if(tgt) street.hit?.dodge(p,tgt);
      p.dodge = (p.dodge || 0) + clamp(tgt - (p.dodge || 0), -1.2 * dt, 1.2 * dt);
    }
    for(const c of traffic?.list || []) if(c.reaction) {const q=c.reaction.pos;add(q.x,q.z,q.y,c);}
    for(const c of street.borrow?.fleet||[]) if(c.body?.grp.visible) {const q=c.body.grp.position;add(q.x,q.z,q.y);}
    if (street.standers) for (const st of street.standers) if (st[4] > -50) add(st[2], st[3], st[4]);
    if (street.extraPeople) for (const e of street.extraPeople) {
      const p=e.walker,q=p?.reaction?.pos;
      if(q) add(q.x,q.z,q.y,p);
      else add(e[0],e[1],e[2],p?.body?p:undefined);
    }      /* 观景平台上站着的立体人（js/peds3d.js） */
  }

  // ---------- 一小步 ----------
  function sub(h, inp) {
    const sn = Math.sin(car.th), cs = Math.cos(car.th);
    let vf = car.vx * sn + car.vz * cs, vl = car.vx * cs - car.vz * sn; const sp = Math.hypot(car.vx, car.vz);
    // 方向盘：打过去有个过程，车越快打得越慢、能打的角度越小（刚好略超过抓地的极限，高速打死会推头，不会原地掉头）
    const tgt = clamp(inp.steer, -1, 1), rate = (tgt === 0 || tgt * car.steer < 0) ? 9 : lerp(7.5, 4.2, clamp(sp / 40, 0, 1));      /* 低速打得快，高速稳一点但不能打不动 */
    car.steer += clamp(tgt - car.steer, -rate * h, rate * h);
    const dmax = steerLock(sp), delta = car.steer * dmax; car.dmax = dmax;
    // 油门、刹车、挡位
    let thr = inp.thr, brk = inp.brk;
    /* 前面有人：早一点开始刹（留出一米多），刹得越晚越狠，最狠到两个 g；是一脚急刹（点头、轮胎叫），不是撞上一堵空气墙 */
    if (car.pedAhead < 1e8 && vf > 0.2) { const d = Math.max(0.15, car.pedAhead - 1.1), need = vf * vf / (2 * d); if (need > 2.6 || car.pedAhead < 2) { thr = 0; brk = 0; car.pedStop = clamp(need * 1.15, 4, 20); } else car.pedStop = 0; }
    else if (car.pedBack < 1e8 && vf < -0.2) { const d = Math.max(0.15, car.pedBack - 1.1), need = vf * vf / (2 * d); if (need > 2.6 || car.pedBack < 2) { thr = 0; brk = 0; car.pedStop = -clamp(need * 1.15, 4, 20); } else car.pedStop = 0; }
    else car.pedStop = 0;
    if (car.pedAhead < 0.9 && thr > 0 && vf >= -0.2) thr = 0; if (car.pedBack < 0.9 && brk > 0 && vf <= 0.2) brk = 0;      // 人就在车头（车尾）跟前：给油也不走
    car.shiftT = Math.max(0, car.shiftT - h);
    let aL = 0;
    const turnK = clamp((Math.abs(car.steer) - 0.3) / 0.6, 0, 1) * clamp((sp - 8) / 10, 0, 1);      // 方向打得多、车又不慢：0 到 1
    /* 漂移（11/18 Gary：「驾驶不能漂移」。原来拉手刹半秒车速从 74 掉到 44，车尾甩出去半秒就抓回来了）。car.drift 0 到 1：
       拉着手刹打方向进入；之后只要还给着油、车尾还横着（侧滑角够大），而且方向还往弯里打着，就一直算在漂——这时后轮抓地减半、油门不因为打方向被收、车不自己掉速，
       方向盘管车头指哪、油门管滑多远。松油、回正方向、反打、或者车身摆正了，不到一秒退出来，抓地恢复。 */
    { const sl = Math.abs(car.slip || 0), want = sp > 7 && ((inp.hb && Math.abs(car.steer) > 0.25) || ((car.drift || 0) > 0.2 && thr > 0 && sl > 0.12 && car.steer * car.w > 0.03)) ? 1 : 0;      /* 方向还往弯里打着才算（反打、回正就是要收车了）*/ car.drift = clamp((car.drift || 0) + (want ? h * 5 : -h * (thr > 0 ? 1.6 : 3.2)), 0, 1); }
    const dr = car.drift;
    if (thr > 0) aL += vf >= -0.5 ? thr * (Math.min(5.8, 104 / Math.max(vf, 1)) + DRIFT_PUSH * dr) * (car.shiftT > 0 ? 0.2 : 1) * (1 - 0.85 * turnK * (1 - dr)) : 11 * thr;
    if (vf > 8) aL -= turnK * Math.min(11, 2.5 + 0.5 * (vf - 8)) * (1 - dr);      /* 打着方向不松油门也拐得过去：方向打得越多，油越收、车自己越往下掉速（普通玩家是按住 W 再按 A 的，不会先松油门） */
    if (brk > 0) aL -= vf > 0.5 ? 12 * brk : brk * 4.4 * clamp(1 + vf / 11.5, 0, 1);
    if (car.pedStop) aL -= car.pedStop;
    if (Math.abs(vf) > 0.05) aL -= Math.sign(vf) * (0.00088 * vf * vf + 0.16 + (thr > 0 || brk > 0 ? 0 : 0.45));
    aL -= G * Math.sin(-car.gp) * 0.85;
    // 轮胎的侧向力
    const den = Math.abs(vf) + 2.5, sg = vf >= 0 ? 1 : -1, vlf = vl + car.w * AX, vlr = vl - car.w * AX;
    const af = Math.atan(vlf / den) - delta * sg, ar = Math.atan(vlr / den);
    const power = thr * clamp(1.0 - sp / 16, 0, 1) * Math.min(1, Math.abs(car.steer) * 1.6) * (vf > 1 ? 1 : 0);      // 低速大油门打着方向：后轮吃不住，往外甩
    const over = clamp((Math.abs(car.slip || 0) - DRIFT_MAX) / 0.22, 0, 1);      /* 车尾横过了上限（默认三十来度）：后轮的抓地还回来，横不成掉头 */
    const mu0 = MU(sp), mur = mu0 * 1.1 * Math.min(inp.hb ? lerp(0.36, 1, over) : 1, 1 - DRIFT_GRIP * dr * (1 - over)) * (1 - 0.2 * power * clamp(1.6 - Math.abs(car.slip) / 0.3, 0, 1)) * (1 - 0.1 * brk), muf = mu0 * (1 - DRIFT_FRONT * dr * (1 - over));      /* 漂着的时候前轮也松一些：四个轮子横着刮地，原来一秒钟车速掉掉三分之二，滑不远 */
    const st = x => x / Math.sqrt(1 + x * x), kf = clamp(Math.hypot(vf, vlf) / 1.5, 0, 1), kr = clamp(Math.hypot(vf, vlr) / 1.5, 0, 1);
    const Ff = -muf * G * 0.5 * st(af / A0) * kf, Fr = -mur * G * 0.5 * st(ar / A0) * kr;
    const aLat = Ff * Math.cos(delta) + Fr; aL -= Math.abs(Ff * Math.sin(delta)) * sg * 0.6;
    let dw = (AX * Ff * Math.cos(delta) - AX * Fr) / K2;
    let ax = sn * aL + cs * aLat, az = cs * aL - sn * aLat;
    if (inp.hb && sp > 0.3) { const hbA = sp > 7 && Math.abs(car.steer) > 0.25 ? 3.4 : 8.5; ax -= car.vx / sp * hbA; az -= car.vz / sp * hbA; }      // 手刹：后轮抱死，车照着原来滑的方向减速。打着方向拉（要甩尾）减得少，直着拉（要停车）照旧
    if (dr > 0.05) dw -= car.w * DRIFT_DAMP * dr * clamp((Math.abs(car.slip || 0) - 0.5) / 0.3, 0, 1);      // 横得太厉害（快三十度往上）给一点回正的阻尼，不至于一把就转成掉头
    car.vx += ax * h; car.vz += az * h; car.w += dw * h;
    if (sp < 4) { const k = (1 - sp / 4) * Math.min(1, h * 14), wk = vf * Math.tan(delta) / WB; car.w += (wk - car.w) * k; const nvl = car.vx * cs - car.vz * sn; car.vx -= cs * nvl * k; car.vz += sn * nvl * k; }      // 很慢的时候照几何转：倒库、掉头不发飘
    car.w = clamp(car.w, -3.2, 3.2);
    if (thr === 0 && brk === 0 && !car.pedStop && Math.hypot(car.vx, car.vz) < 0.25 && Math.abs(car.gp) < 0.035) { car.vx = car.vz = 0; car.w *= 0.5; }
    if (wallN > 0) { wallN--; const k = Math.max(0, 1 - 0.9 * h); car.vx *= k; car.vz *= k; }      /* 贴着墙蹭的时候一直在掉速（评委：贴墙还保持五六十，像没有质量） */
    car.th += car.w * h; car.x += car.vx * h; car.z += car.vz * h;
    car.slip = Math.atan2(vlr, den); car.aLong += (aL - car.aLong) * Math.min(1, h * 8); car.aLat += (aLat - car.aLat) * Math.min(1, h * 8);
    car.skid += (Math.max(clamp((Math.max(Math.abs(ar), Math.abs(af) * 0.8) - 0.11) / 0.2, 0, 1), Math.abs(car.pedStop) > 9 ? 0.8 : 0) * clamp(sp / 6, 0, 1) - car.skid) * Math.min(1, h * 10);
    collide();
  }

  function collide() {
    const elevated = car.y > T.groundH(car.x, car.z) + 1.0;
    for (let it = 0; it < 3; it++) {      // 路两边
      boxPoly(car.x, car.z, car.th, HL - 0.06, HW - 0.03, me); let b = null, bi = 0, bn = 0, bz = 0, bd = 0;
      for (let i = 0; i < 4; i++) { const c = corridor(me[i][0], me[i][1]); if (c && c.depth > bd) { bd = c.depth; bn = c.nx; bz = c.nz; bi = i; b = c; } }
      if (!b) break; bounce(bn, bz, Math.min(bd, 1.5) + 0.002, me[bi][0], me[bi][1], 0, 0, 0.22, 0.36 * clamp(Math.hypot(car.vx, car.vz) / 9, 0.12, 1), 'wall'); wallN = 2;      /* 慢的时候墙几乎不粘（车角别在墙头上也能蹭出来），快的时候蹭着掉速 */
    }
    boxPoly(car.x, car.z, car.th, HL, HW, me);
    const cx0 = Math.floor((car.x - 3) / CELL), cx1 = Math.floor((car.x + 3) / CELL), cz0 = Math.floor((car.z - 3) / CELL), cz1 = Math.floor((car.z + 3) / CELL); stamp++;
    for (let i = cx0; i <= cx1; i++) for (let j = cz0; j <= cz1; j++) {
      const L = grid.get(i + ',' + j); if (!L) continue;
      for (const c of L) {
        if (c.stamp === stamp) continue; c.stamp = stamp;
        if (c.ground ? elevated : (car.y + 1.4 < c.y0 || car.y + 0.25 > c.y1)) continue;
        const dx = car.x - c.cx, dz = car.z - c.cz; if (dx * dx + dz * dz > (c.r + 2.6) ** 2) continue;
        if (c.rad !== undefined) { if (circle(c.cx, c.cz, c.rad, 0.42, 0.2, 'pole', 1)) boxPoly(car.x, car.z, car.th, HL, HW, me); }
        else { const r = sat(me, c.poly); if (r) { const p = contact(me, c.poly, r.nx, r.nz); bounce(r.nx, r.nz, r.depth + 0.002, p[0], p[1], 0, 0, 0.2, 0.3, 'wall'); boxPoly(car.x, car.z, car.th, HL, HW, me); } }
      }
    }
    for (let i = 0; i < nOthers; i++) {      // 别的车
      const o = others[i];if(o.ref.reaction) continue;const dx = car.x - o.cx, dz = car.z - o.cz; if (dx * dx + dz * dz > (o.r + 2.6) ** 2) continue;
      const r = sat(me, o.poly); if (!r) continue;
      if(o.ref.V?.wid<1.2 && street?.hit?.contact(o.ref,o.cx,o.cz)) {car.x+=r.nx*r.depth;car.z+=r.nz*r.depth;continue;}
      const p = contact(me, o.poly, r.nx, r.nz);
      const j = bounce(r.nx, r.nz, r.depth + 0.002, p[0], p[1], o.vx, o.vz, 0.3, 0.35, 'car'); boxPoly(car.x, car.z, car.th, HL, HW, me);
      const behind = (car.x - o.cx) * Math.sin(o.yaw) + (car.z - o.cz) * Math.cos(o.yaw) < -o.hl * 0.6;      // 玩家在它后面（追尾）
      if (j > 0.6 && behind) o.ref.off = (o.ref.off || 0) + Math.min(1.6, j * 0.3);      /* 被追尾的车不停下来挡路：往前窜一小截，接着开（原来一撞就停一秒半，玩家顶着它，它就一直停着，两边都走不了） */
      if (j > 0.6) { if (!behind) o.ref.hitT = o.ref.edge ? 0.35 : 1.6; o.ref.jolt = Math.min(1, j / 8) * (((p[0] - o.cx) * Math.cos(o.yaw) - (p[1] - o.cz) * Math.sin(o.yaw)) > 0 ? 1 : -1); o.ref.joltT = 0; }
    }
    for (let i = 0; i < nPeds; i++) {
      circle(peds[i].x, peds[i].z, 0.5, 0, 0, 'ped', 0,peds[i].ref);
    }      // 行人：只把车挡住，不弹、不转
  }
  let stamp = 0, wallN = 0;
  function circle(cx, cz, rad, e, mu, kind, spin, ref) {      // 圆柱对车身：找车身上离圆心最近的一点
    const s = Math.sin(car.th), c = Math.cos(car.th), dx = cx - car.x, dz = cz - car.z, lf = dx * s + dz * c, ll = dx * c - dz * s;
    const qf = clamp(lf, -HL, HL), ql = clamp(ll, -HW, HW); let ex = lf - qf, ez = ll - ql, d = Math.hypot(ex, ez);
    if (d >= rad) return false;
    let nf, nl, depth;
    if (d > 1e-5) { nf = -ex / d; nl = -ez / d; depth = rad - d; }
    else { const pf = HL - Math.abs(lf), pl = HW - Math.abs(ll); if (pf < pl) { nf = lf > 0 ? -1 : 1; nl = 0; depth = pf + rad; } else { nf = 0; nl = ll > 0 ? -1 : 1; depth = pl + rad; } }      // 圆心已经在车身里面：从最近的那条边推出去
    const nx = s * nf + c * nl, nz = c * nf - s * nl, px = car.x + s * qf + c * ql, pz = car.z + c * qf - s * ql;
    if (kind === 'pole' && rad < 0.4 && Math.abs(nf) > 0.7) {      /* 细杆子正撞在车头（车尾）上：不把车顶停，往路中间那一侧拨开，掉四成速度（评委三位都说「撞灯杆像被粘住」；杆子立在人行道中间，贴着墙滑的车每四十米撞一根） */
      const vf = car.vx * s + car.vz * c; if (Math.abs(vf) > 5) {
        const nr = T.nearRoad(car.x, car.z, 1) || T.nearRamp(car.x, car.z, car.y, 3); let side = ll > 0 ? -1 : 1;      // 默认往杆子的另一边让
        if (nr) { const toC = (nr.s.x - car.x) * c - (nr.s.z - car.z) * s; if (Math.abs(toC) > 0.5) side = Math.sign(toC); }      // 有路：往路中间让
        const need = HW + rad + 0.03 - side * (0 - ll) ;      // 车要往 side 那边横挪多少，杆子才在车身外面
        const mv = clamp(side > 0 ? HW + rad + 0.03 + ll : HW + rad + 0.03 - ll, 0, 2.1) * side; car.x += c * mv; car.z -= s * mv;
        car.vx *= 0.62; car.vz *= 0.62; car.vx += c * side * 3.2; car.vz -= s * side * 3.2; car.w += side * 0.5 * Math.sign(vf);
        const j = Math.abs(vf) * 0.38; if (j > hitJ) { hitJ = j; hitKind = 'pole'; } return true;
      }
    }
    if (kind === 'ped' && street?.hit?.contact(ref,cx,cz)) { car.x+=nx*depth;car.z+=nz*depth;return true; }
    if (kind === 'ped') { car.x += nx * depth; car.z += nz * depth; if(ref?.reaction && ref.reaction.stumbling) return true; const vn = car.vx * nx + car.vz * nz; if (vn < 0) { car.vx -= vn * nx; car.vz -= vn * nz; } return true; }
    bounce(nx, nz, depth + 0.002, px, pz, 0, 0, e, mu, kind, spin); return true;
  }

  const api = {
    free: false,      /* 调手感用：不管路和墙，在一块无限大的平地上开（tools/drive_sim.mjs） */
    noCars: false,    /* 量加速、刹车用：别的车和行人当不存在。计时赛「清空道路」也用它 */
    noPeds: false,    /* 计时赛里行人不挡车、不让车自己刹（11/25 玩家：行人顶车、挡道、莫名减速，五十多把冲不了榜） */
    get statics() { return statics; }, rescan, corridor, wheelH, yieldAll,
    refreshStatics(dt) {
      if (tagged < 0) rescan();
      scanT += dt;
      if (scanT > 3) { scanT = 0; if (countTagged() !== tagged) rescan(); }
    },
    /* 从 (ax,az) 到 (bx,bz) 这条线段上有没有细杆子挡着（跟车镜头用）：有就返回它在线段上的位置（0 到 1，离 a 最近的那根），没有返回 null */
    poleBetween(ax, az, bx, bz, y) {
      const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz; if (L2 < 1) return null; let best = null;
      const x0 = Math.floor(Math.min(ax, bx) / CELL), x1 = Math.floor(Math.max(ax, bx) / CELL), z0 = Math.floor(Math.min(az, bz) / CELL), z1 = Math.floor(Math.max(az, bz) / CELL);
      for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const Lc = grid.get(i + ',' + j); if (!Lc) continue; for (const c of Lc) { if (c.rad === undefined || c.rad > 0.6 || c.ground || y + 3 < c.y0 || y + 1 > c.y1) continue; const t = ((c.cx - ax) * dx + (c.cz - az) * dz) / L2; if (t < 0.05 || t > 0.98) continue; const px = ax + dx * t - c.cx, pz = az + dz * t - c.cz; if (px * px + pz * pz < (c.rad + 0.28) ** 2 && (best === null || t < best)) best = t; } }
      return best;
    },
    reset() { car.vx = car.vz = car.w = 0; car.v = 0; car.steer = 0; car.gear = 1; car.skid = 0; car.drift = 0; car.aLong = car.aLat = 0; car.stuckT = 0; },
    place(x, z, th, y) { car.x = x; car.z = z; car.th = th; car.y = y !== undefined ? y : T.groundH(x, z) + 0.05; api.reset(); car.y = wheelH(x, z) + 0.05; },
    step(dt, inp) {
      api.refreshStatics(dt);
      hitJ = 0; scrapeNow = 0; if (api.noCars) { gather(false); nPeds = 0; car.pedAhead = car.pedBack = 1e9; } else { gather(); gatherPeds(dt); yieldAll(dt); if (api.noPeds) { nPeds = 0; car.pedAhead = car.pedBack = 1e9; } }
      const n = Math.max(1, Math.ceil(dt / 0.0085)), h = dt / n; for (let i = 0; i < n; i++) sub(h, inp);
      const sn = Math.sin(car.th), cs = Math.cos(car.th); car.v = car.vx * sn + car.vz * cs; car.thr = inp.thr; car.brk = inp.brk;
      // 四个轮子底下的高度 → 车身的高度和俯仰、侧倾；加减速点头、过弯侧倾、压路沿颠一下
      const hf = (wheelH(car.x + sn * AX + cs * 0.78, car.z + cs * AX - sn * 0.78) + wheelH(car.x + sn * AX - cs * 0.78, car.z + cs * AX + sn * 0.78)) / 2, hb = (wheelH(car.x - sn * AX + cs * 0.78, car.z - cs * AX - sn * 0.78) + wheelH(car.x - sn * AX - cs * 0.78, car.z - cs * AX + sn * 0.78)) / 2;
      const hl = (wheelH(car.x + cs * 0.78 + sn * AX, car.z - sn * 0.78 + cs * AX) + wheelH(car.x + cs * 0.78 - sn * AX, car.z - sn * 0.78 - cs * AX)) / 2, hr = (wheelH(car.x - cs * 0.78 + sn * AX, car.z + sn * 0.78 + cs * AX) + wheelH(car.x - cs * 0.78 - sn * AX, car.z + sn * 0.78 - cs * AX)) / 2;
      const k = Math.min(1, dt * 12), ty = (hf + hb) / 2 + 0.05, dy = ty - car.y;
      car.gp = lerp(car.gp, -Math.atan2(hf - hb, WB), k);
      if (Math.abs(dy) > 0.07 && Math.abs(dy) < 0.5 && Math.hypot(car.vx, car.vz) > 2) { car.bobV += dy * 9; if (fx.curb) fx.curb(Math.min(1, Math.hypot(car.vx, car.vz) / 15)); }
      car.y = lerp(car.y, ty, Math.min(1, dt * 20));
      car.bobV += (-car.bob * 120 - car.bobV * 11) * dt; car.bob = clamp(car.bob + car.bobV * dt, -0.08, 0.1);
      car.bodyP = lerp(car.bodyP, clamp(car.aLong * 0.0042, -0.045, 0.04), Math.min(1, dt * 7)); car.bodyR = lerp(car.bodyR, clamp(-car.aLat * 0.0052, -0.075, 0.075), Math.min(1, dt * 7));
      car.pitch = car.gp - car.bodyP; car.roll = lerp(car.roll, Math.atan2(hl - hr, 1.56) * 0.9 + car.bodyR, Math.min(1, dt * 16));
      // 挡位和转速（声音用）
      const v = Math.abs(car.v);
      if (car.v < -0.5) { car.gear = -1; car.rpm = lerp(car.rpm, 0.2 + v / 12 * 0.6, Math.min(1, dt * 10)); }
      else {
        if (car.gear < 1) car.gear = 1;
        if (car.gear < 5 && v > GEAR_TOP[car.gear] * 0.93 && car.shiftT <= 0) { car.gear++; car.shiftT = 0.22; if (fx.shift) fx.shift(1); }
        else if (car.gear > 1 && v < GEAR_TOP[car.gear - 1] * 0.62) { car.gear--; if (fx.shift) fx.shift(-1); }
        const r = 0.14 + 0.84 * v / GEAR_TOP[car.gear]; car.rpm = lerp(car.rpm, Math.max(r, inp.thr * (v < 6 ? 0.42 : 0.2)), Math.min(1, dt * (car.shiftT > 0 ? 7 : 14)));
      }
      for (const wl of car.wheels) wl.rotation.x += (inp.hb && wl.position.z < 0 ? 0 : car.v) * dt / 0.325;
      car.wheels[0].rotation.y = car.wheels[1].rotation.y = car.steer * Math.max(0.12, steerLock(v));
      // 撞击和剐蹭的反馈
      car.scrape += (scrapeNow - car.scrape) * Math.min(1, dt * 12);
      if (hitJ > 0.9) { car.hitN++; car.lastHit = hitJ; car.lastHitKind = hitKind; car.lastHitAt = [car.x, car.y, car.z]; if (fx.hit) fx.hit(hitJ, hitKind); }
      // 卡住了（一直顶着东西、动不了）：两秒以后自己回到路上
      if ((inp.thr || inp.brk) && Math.hypot(car.vx, car.vz) < 0.15 && hitJ > 0 && car.pedAhead > 2 && car.pedBack > 2) car.stuckT += dt; else car.stuckT = Math.max(0, car.stuckT - dt * 2);
    },
    // 别的车被撞以后晃一下（在它们各自摆好位置以后调）
    post(dt) {
      const one = (c, grp) => { if (!c.jolt) return; c.joltT = (c.joltT || 0) + dt; const a = c.jolt * Math.exp(-c.joltT * 4.5) * Math.cos(c.joltT * 15); if (c.joltT > 1.3) { c.jolt = 0; return; } if (grp) { grp.rotation.z += a * 0.05; grp.rotation.y += a * 0.012; } };
      if (traffic) for (const c of traffic.list) one(c, c.grp); if (street) for (const c of street.buses) one(c, c.grp);
    },
  };
  return api;
}
