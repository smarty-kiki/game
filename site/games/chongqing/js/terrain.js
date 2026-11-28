// 路、地形高度、单轨线路：纯数据和函数，开车的物理和搭场景都用它。
import * as THREE from '../lib/three.module.js';
import { lerp, sstep, vnoise } from './util.js?v=540a81c8f0';

export const ROADS = [
  { name: 'river', hw: 7.5, pts: [[-560, 6, 128], [-300, 6, 125], [0, 6.5, 127], [300, 6, 125], [560, 6, 128]] },
  { name: 'slope', hw: 5.5, pts: [[330, 6, 125], [290, 6.5, 116], [240, 8, 103], [180, 10, 96], [60, 13.5, 95], [0, 14.5, 96], [-100, 17.5, 95], [-180, 20, 94], [-222, 21, 84], [-240, 22, 62], [-226, 23.5, 38], [-190, 25, 27], [-120, 29, 25], [0, 36, 24], [120, 43, 25], [210, 49, 24], [250, 52, 12], [262, 55, -18], [245, 58, -48], [200, 60.5, -64], [100, 63, -70], [-100, 66, -72], [-300, 68, -70], [-560, 69, -72]] },
];
export const samples = [];
const CELL = 24, grid = new Map(), rgrid = new Map();
function sampleRoad(rd, list, g) {
  const curve = new THREE.CatmullRomCurve3(rd.pts.map(p => new THREE.Vector3(...p)), false, 'centripetal');
  const n = Math.ceil(curve.getLength() / 2);
  rd.s = [];
  for (let i = 0; i <= n; i++) {
    const p = curve.getPointAt(i / n), t = curve.getTangentAt(i / n); t.y = 0; t.normalize();
    const s = { x: p.x, y: p.y, z: p.z, tx: t.x, tz: t.z, hw: rd.hw, d: i * 2, rd, i };
    rd.s.push(s); list.push(s);
    const k = Math.floor(p.x / CELL) + ',' + Math.floor(p.z / CELL);
    (g.get(k) || g.set(k, []).get(k)).push(s);
  }
  rd.s.forEach((s, i) => { const a = rd.s[Math.max(0, i - 1)], b = rd.s[Math.min(n, i + 1)]; s.sl = (b.y - a.y) / Math.max(0.01, Math.hypot(b.x - a.x, b.z - a.z)); });
}
for (const rd of ROADS) sampleRoad(rd, samples, grid);
export function nearRoad(x, z, range = 1, skip = null) {
  let best = null, bd = 1e9; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  for (let i = -range; i <= range; i++) for (let j = -range; j <= range; j++) {
    const a = grid.get((cx + i) + ',' + (cz + j)); if (!a) continue;
    for (const s of a) { if (s.rd === skip) continue; const d = (s.x - x) ** 2 + (s.z - z) ** 2; if (d < bd) { bd = d; best = s; } }
  }
  return best ? { s: best, d: Math.sqrt(bd) } : null;
}

// ---------- 立交的匝道：架在空中的路，一个地方可以上下叠几层 ----------
// 一条连着的匝道：滨江路 → 引道 → 顺时针盘 1.75 圈的螺旋匝道（两层上下叠）→ 高架跨到大桥桥头 → 沿江下坡匝道回到滨江路。
export const BASIN = { x0: 425, z0: -18, z1: 116, y: 7 };       // 立交坐在山坳里的一块平地上
export const HELIX = { cx: 505, cz: 45, r: 42, y0: 7.6, y1: 26.4, a0: 90, sweep: 630 };
export const BRIDGE = { x: 395, y: 26, z0: 110, z1: 470, hw: 9 };
export const FAR = { hx: 435, hz: 481, r: 40, y: 7.5, z: 441, wx: -250 };      // 对岸：螺旋匝道的圆心和半径、滨江高架的高度和位置、西桥在哪
export const RAMPS = [(() => {
  const H = HELIX, pts = [[446, 6.0, 127.5], [446.5, 6.3, 110], [455, 6.9, 96], [478, 7.3, 88.5]];
  const N = 42; for (let k = 0; k <= N; k++) { const t = k / N, a = (H.a0 - H.sweep * t) * Math.PI / 180; pts.push([H.cx + H.r * Math.cos(a), H.y0 + (H.y1 - H.y0) * t, H.cz + H.r * Math.sin(a)]); }
  pts.push([461, 26.2, 63], [449, 25.7, 80], [427, 25.5, 93], [406, 25.8, 101], [396.5, 26, 110], [395, 26.05, 122]);                    // 高架：从螺旋顶上甩出来，跨到大桥桥头
  pts.push([392, 25.9, 132], [380, 25.2, 142.5], [356, 23.2, 146.5], [310, 19, 146.5], [262, 14.4, 146], [226, 10.6, 144.5], [198, 7.6, 140], [180, 6.35, 134.5], [164, 6.2, 130.2], [146, 6.2, 128.2]);   // 沿江下坡匝道，汇回滨江路
  return { name: 'ramp', hw: 4.6, pts, ramp: true };
})(),
  // 跨江大桥的桥面：从桥头一直到江对岸
  { name: 'bridge', hw: 7.2, ramp: true, flat: true, pts: [[395, 26.05, 111.5], [395, 26.05, 200], [395, 26.05, 330], [395, 26.05, 440], [395, 26.05, 466]] },
  // 对岸（第三段）：桥北头 → 一座螺旋匝道盘 1.75 圈降到江边 → 沿江的滨江高架往西，从吊脚楼群跟前过 → 拐上西边一座拱起来的桥 → 回到这边的滨江路。和立交、大桥连成一个大环。
  (() => {
    const F = FAR, pts = [[395, 26.05, 466], [395, 26.0, 474]], N = 42;
    for (let k = 0; k <= N; k++) { const t = k / N, a = (180 - 630 * t) * Math.PI / 180; pts.push([F.hx + F.r * Math.cos(a), 26.0 + (F.y - 26.0) * t, F.hz + F.r * Math.sin(a)]); }
    pts.push([412, F.y, F.z], [380, F.y, F.z], [300, F.y, F.z], [200, F.y, F.z], [100, F.y, F.z], [0, F.y, F.z], [-100, F.y, F.z], [-190, F.y, F.z], [-226, 7.6, 434], [-244, 7.9, 416], [F.wx, 8.6, 392], [F.wx, 12.5, 330], [F.wx, 14.2, 280], [F.wx, 12.5, 230], [F.wx, 8.6, 172], [F.wx, 6.6, 146], [F.wx, 6.05, 132], [F.wx, 6.0, 125.8]);
    return { name: 'far', hw: 7.2, pts, ramp: true };
  })(),
];
export const rsamples = [];
for (const rd of RAMPS) sampleRoad(rd, rsamples, rgrid);
// 立交那条匝道：螺旋和高架是双向的（黄线）；过了桥头、沿江往下那一段是单向的（白色车道线）。oneFrom 是单向那段从第几个采样点开始
RAMPS[0].oneFrom = RAMPS[0].s.findIndex(q => q.y > 25.9 && Math.abs(q.x - BRIDGE.x) < 1.2 && q.z > 114) + 4;
// 离 (x,z) 最近、高度又和 yRef 差不多的匝道采样点（上下叠着的几层靠高度分开）；yRef 传 null 就不管高度
export function nearRamp(x, z, yRef = null, tol = 4, range = 1, skip = null) {
  let best = null, bd = 1e9; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  for (let i = -range; i <= range; i++) for (let j = -range; j <= range; j++) {
    const a = rgrid.get((cx + i) + ',' + (cz + j)); if (!a) continue;
    for (const s of a) { if (s.rd === skip || (yRef !== null && Math.abs(s.y - yRef) > tol)) continue; const d = (s.x - x) ** 2 + (s.z - z) ** 2; if (d < bd) { bd = d; best = s; } }
  }
  return best ? { s: best, d: Math.sqrt(bd) } : null;
}
// (x,z) 这一点上方最低的那层桥面有多高（margin：离桥面边多远以内算）；没有桥面返回 null
export function rampMinY(x, z, margin = 2.5) {
  let m = null; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const a = rgrid.get((cx + i) + ',' + (cz + j)); if (!a) continue; for (const s of a) if ((s.x - x) ** 2 + (s.z - z) ** 2 < (s.hw + margin) ** 2 && (m === null || s.y < m)) m = s.y; }
  return m;
}
// (x,z) 头顶上最低的那层桥面有多高（只算比 y 高出两米以上的）：跟车镜头用它压着不钻进上层桥面
export function rampCeil(x, z, y, margin = 1.4) {
  let m = null; const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const a = rgrid.get((cx + i) + ',' + (cz + j)); if (!a) continue; for (const s of a) if (s.y > y + 2 && (s.x - x) ** 2 + (s.z - z) ** 2 < (s.hw + margin) ** 2 && (m === null || s.y < m)) m = s.y; }
  return m;
}
// 这一点是不是落在别的路（或者差不多高的匝道）的路面范围里：路口那里不砌路沿、人行道和护栏
export function inOtherRoad(rd, x, z, y, pad = 0.8) {
  const g = nearRoad(x, z, 1, rd); if (g && g.d < g.s.hw + pad && Math.abs(g.s.y - y) < 1.5) return true;
  const r = nearRamp(x, z, y, 1.2, 1, rd); if (r && r.d < r.s.hw + pad) return true;
  return false;
}
export const sampleH = (s, x, z) => s.y + s.sl * ((x - s.x) * s.tx + (z - s.z) * s.tz);
// 车轮底下的高度：脚下有匝道桥面（和车现在的高度差不多）就站桥面，不然站地面。几层路面靠 yRef 分开，上下层不会串。
export function surfH(x, z, yRef, info) {
  const g = groundH(x, z, info), r = nearRamp(x, z, yRef, 2.2);
  if (info) info.r = null;
  if (r && r.d < r.s.hw + 1.6) { const h = sampleH(r.s, x, z); if (h > g - 0.3 && h < yRef + 0.6) { if (info) info.r = r; return Math.max(h, g); } }
  return g;
}
// 路边一点（off 为正在行进方向左手边）
export const P = (s, off, dy = 0) => [s.x + s.tz * off, s.y + dy, s.z - s.tx * off];

const PROFILE = [[-340, 156], [-80, 66], [20, 39], [62, 24], [84, 15], [108, 7], [150, 5], [168, -5], [400, -8]];   // z → 高度：越往北越高
function profile(z) {
  for (let i = 1; i < PROFILE.length; i++) if (z <= PROFILE[i][0]) { const a = PROFILE[i - 1], b = PROFILE[i]; return lerp(a[1], b[1], (z - a[0]) / (b[0] - a[0])); }
  return -8;
}
export function baseH0(x, z) {       // 山坡本来的样子
  const up = sstep(60, -120, z);
  return profile(z) + (vnoise(x / 60, z / 60) - 0.5) * (5 + 22 * up) + (vnoise(x / 17, z / 17) - 0.5) * 2.5;
}
export const basinW = (x, z) => sstep(BASIN.x0 - 22, BASIN.x0 + 8, x) * sstep(BASIN.z0 - 34, BASIN.z0 + 4, z) * (1 - sstep(BASIN.z1, BASIN.z1 + 10, z));
export function baseH(x, z) {
  const b = baseH0(x, z), w = basinW(x, z);
  return w > 0 ? lerp(b, BASIN.y + (vnoise(x / 13, z / 13) - 0.5) * 0.8, w) : b;
}
// 路面在 hw+0.9 米以内是平的，再往外 1.5 米就回到山坡本来的高度（中间这段高差由堡坎挡着）
export const EDGE = 0.9, FALL = 2.4;
const PAVED_EDGE=6.95, MAX_RAMP_HW=Math.max(...RAMPS.map(r=>r.hw)), MAX_ROAD_HW=Math.max(...ROADS.map(r=>r.hw));
// Extra graded verge beside the two curbside parking spaces, including their entry tapers.
export function parkingVerge(s,sign){
  return sign>0 && s.rd?.name==='river' ? 2.7*Math.max(0,Math.min(1,(s.x-199)/8,(228-s.x)/8)) : 0;
}
// Widen the graded verge only outside the old roadbed and all other road
// projections. The short fade past a ramp nose follows its physical end.
function vergeExtension(x,z,nr){
  const s=nr.s;
  if(nr.d<=s.hw+EDGE || nr.d>s.hw+PAVED_EDGE+2) return 0;
  const riverside=s.rd.name==='river' && (x-s.x)*s.tz-(z-s.z)*s.tx<0;
  const deckApron=s.rd.name==='slope' && s.z>86 && s.z<104 && s.x>=deckLimits[0] && s.x<=deckLimits[1] &&
    (x-s.x)*s.tz-(z-s.z)*s.tx>0;
  const extra=(riverside?PAVED_EDGE:deckApron?4.8:3.5+parkingVerge(s,1))-EDGE;
  const ramp=nearRamp(x,z),other=nearRoad(x,z,1,s.rd);
  let rampFade=ramp?sstep(MAX_RAMP_HW+1.1,MAX_RAMP_HW+3.1,ramp.d):1;
  // The west bridge and east approach both end in the river road. Beyond
  // the physical end face the greenway continues over ordinary flat ground.
  if(ramp && (ramp.s.i===0 || ramp.s.i===ramp.s.rd.s.length-1)){
    const q=ramp.s,end=((x-q.x)*q.tx+(z-q.z)*q.tz)*(q.i===0?-1:1);
    if(end>2){
      const otherRamp=nearRamp(x,z,null,4,1,q.rd);
      if(!otherRamp || otherRamp.d>MAX_RAMP_HW+3.1)rampFade=Math.max(rampFade,sstep(2,4,end));
    }
  }
  return extra*rampFade*(other?sstep(MAX_ROAD_HW+1.1,MAX_ROAD_HW+3.1,other.d):1);
}
export function groundH0(x, z) {      // 挖盆地之前的地面高度（种树时用它保证老树的位置不变）
  const b = baseH0(x, z), nr = nearRoad(x, z); if (!nr) return b;
  const s = nr.s, w = 1 - sstep(s.hw + EDGE, s.hw + FALL, nr.d);
  return lerp(b, s.y + s.sl * ((x - s.x) * s.tx + (z - s.z) * s.tz), w);
}
// 李子坝观景平台：坡道靠山一侧、楼东头轨道底下的一块平地，和人行道一样高，游客站在这儿抬头拍列车进楼
export const PLAZA = { x0: 30, x1: 78, d: 11 };
export function plazaW(x, z, nr) {       // 这一点在不在平台上（0 到 1，边上 1.5 米过渡）
  if (!nr || nr.s.rd.name !== 'slope' || x < PLAZA.x0 - 1.5 || x > PLAZA.x1 + 1.5 || z > 100) return 0;
  const s = nr.s, off = (x - s.x) * s.tz - (z - s.z) * s.tx; if (off > 0) return 0;
  return sstep(PLAZA.x0 - 1.5, PLAZA.x0, x) * (1 - sstep(PLAZA.x1, PLAZA.x1 + 1.5, x)) * (1 - sstep(s.hw + 0.55 + PLAZA.d, s.hw + 0.55 + PLAZA.d + 1.5, -off));
}
export function groundH(x, z, info, paved = true) {
  const b = baseH(x, z), nr = nearRoad(x, z);
  if (info) { info.d = nr ? nr.d : 99; info.s = nr ? nr.s : null; info.base = b; info.plaza = 0; }
  if (!nr) return rampPress(x, z, b, null);
  const s = nr.s, pw = plazaW(x, z, nr), verge = paved ? vergeExtension(x,z,nr) : 0;
  const w = Math.max(1 - sstep(s.hw + EDGE + verge, s.hw + FALL + verge, nr.d), pw);
  if (info) info.plaza = pw;
  const h = lerp(b, s.y + s.sl * ((x - s.x) * s.tx + (z - s.z) * s.tz), w);
  return w >= 1 ? h : rampPress(x, z, h, nr);      /* 路面范围里不压（匝道和滨江路接头那几米桥面叠在路面上，路面不能跟着陷下去）。路面外面那一圈过渡带（地面从路面高度回到山坡高度）照压不误：
       47a29e8 在过渡带里又按路的权重往回混了一半，西头高架落回滨江路的口子上，路北边是个高坡，混回来的地面比桥面高，横在桥面上一道草埂，绕大环的车卡在那儿（i=1548，画面线和派活会话查出来的；我当时没跑 ring） */
}
/* 匝道贴着地面走的那几段（从滨江路拐上立交的头二十来米）：地面以前不知道有匝道，比桥面高出半米，草把路面盖住了，车等于从草坪上开上匝道（11/18 看计时赛预演片子发现的，11/14 起就这样）。
   地面比桥面高（或者差不到半米）的地方，把地面压到桥面以下半米，往外两米多渐渐回到原来的高度。桥面架在半空的地方不受影响。 */
function rampPress(x, z, h, nr) {
  const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL); let out = h;
  /* 桥面正下方压到底；桥面外面那一圈（往外两米多渐渐回到原来的高度）离地面上的路越近压得越少：匝道和路接头的拐角上，车会从桥面边上蹭出去一点（js/drive.js 的墙角削了一米多），
     那里要是也压下去半米就是一道沟，车轮掉进去出不来（11/18 绕大环卡在西头高架落回滨江路的拐角，i=1548） */
  const kr = nr ? sstep(nr.s.hw + EDGE, nr.s.hw + FALL + 2.5, nr.d) : 1;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const a = rgrid.get((cx + i) + ',' + (cz + j)); if (!a) continue;
    for (const s of a) { if (s.y - 0.5 >= h) continue; const d2 = (s.x - x) ** 2 + (s.z - z) ** 2, R = s.hw + 3.6; if (d2 >= R * R) continue; const d = Math.sqrt(d2), w = (1 - sstep(s.hw + 1.2, R, d)) * (d > s.hw ? kr : 1); out = Math.min(out, lerp(h, s.y - 0.5, w)); } }
  return out;
}

// ---------- 单轨线路 ----------
// 两根梁并排，过李子坝楼（x∈[-22,22]）那段是直的；东边向江这侧弯出来，西边往山里弯。
export const FH = 3.1;
// 第三段：李子坝楼换成 Blender 里拼的主景资产（tools/blender/build_liziba.py），占地改成一条顺着轨道的长裙楼
export const LZ = { x0: -56, x1: 22, z0: 60, z1: 84, y0: 14, holeLo: 14 + 5 * FH, holeHi: 14 + 8 * FH, tz0: 66.2, tz1: 78.3, top: 14 + 19 * FH, hz0: 64.6, hz1: 80.6, holeTop: 14 + 8 * FH - 0.6 };      // hz0/hz1/holeTop：端墙上那个门洞（第四段收窄压低了）
// 观景平台以裙楼中心 x=-17 镜像，保留旧摆位供录片比较。
export const westDeck = new URLSearchParams(globalThis.location?.search).get('lzflip') !== '0';
export const deckX = x => westDeck ? LZ.x0 + LZ.x1 - x : x;
// Shared station frontage dimensions, measured along Liziba Zhengjie.
export const stationDeck = westDeck && new URLSearchParams(globalThis.location?.search).get('lzin') !== '0';
export const deckLimits = (stationDeck ? [-16,56] : [4,40]).map(deckX).sort((a,b)=>a-b);
export const deckDepth = stationDeck ? 9 : 7.4;
export const BEAM_TOP = LZ.holeLo + 2.1, TRACK_HALF = 2.35, TRACK_X0 = -590, TRACK_X1 = 590;
// 第三段改线：楼两头各留两百多米直线，列车正对着洞口进出；弯道挪到更远的地方（x>400 那一带的位置和原来一样，立交不用动）
export const trackZ = x => 72.25 + 14 * sstep(230, 400, x) - 10 * sstep(-200, -380, x);
export const trackYaw = x => Math.atan2(trackZ(x + 1) - trackZ(x - 1), 2);    // 线路方向和 x 轴的夹角
