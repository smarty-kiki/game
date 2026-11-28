import {canvasTexture, textureCanvas} from './tex.js?v=540a81c8f0';
// 第八段（玩法线，11/16 晚）：走路的行人换成立体的、带骨骼的人。
// Gary 看了线上版：「行人也很鬼畜，行人这么鬼畜不如不做行人」。原来走路的人是一张贴片上四帧来回切。
// 人物和走路的动作来自微软开源的 Rocketbox 人物库（MIT，真人动作捕捉的走路），tools/blender/rb_build.py 把人和动作合成一个 glb（assets2/m_wk_*.glb，贴图在旁边）。
// 位置还是 street.js 算的那一批人（走哪条人行道、多快、车来了往墙根让），这里只管把离镜头最近的二三十个画成立体的人；动作走到哪一拍按「走了多少米」算，脚不在地上滑。
// 开车那边（js/drive.js）只认画出来的这些人（p.body），没画出来的远处的人不挡车。
import * as THREE from '../lib/three.module.js';
import { clone as cloneSkinned } from '../lib/addons/utils/SkeletonUtils.js';

// AnimationMixer.setTime resets action.time but retains the ping-pong loop counter.
// Seek inside one traversal, including on the first visible frame after pool reuse.
function sampleIdle(action,clock) {
  const duration=action.getClip().duration;
  const u=clock%(2*duration);
  action.time=u<=duration ? u : 2*duration-u;
}
function standPose(body,spot,clock,clips,weight=1) {
  const epoch=clock*.9+spot.t0;
  const interval=18+(spot.k%7), period=Math.floor(epoch/interval);
  const preferred=clips.find(c=>c.name===spot.want)||clips[spot.k%clips.length];
  const other=clips.find(c=>c.name==='idle' && c!==preferred)||clips.find(c=>c!==preferred)||preferred;
  const clip=period%2?other:preferred;
  if(body.idle?.getClip()!==clip) {
    body.previousIdle?.stop();
    body.previousIdle=body.idle;
    body.idle=body.mixer.clipAction(clip).reset().play();
  }
  const k=body.previousIdle?Math.min(1,(epoch%interval)/(.4*.9)):1;
  body.idle.setEffectiveWeight(k*weight);
  sampleIdle(body.idle,epoch);
  if(body.previousIdle) {
    body.previousIdle.setEffectiveWeight((1-k)*weight);
    sampleIdle(body.previousIdle,epoch);
    if(k===1){body.previousIdle.stop();body.previousIdle=null;}
  }
  body.mixer.update(0);
}

export function lightSkin(nm,skin=1,faceAtlas=false){
  nm.userData.skin=1; nm.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        { vec3 c0 = diffuseColor.rgb; float sk = smoothstep(0.16, 0.30, c0.r) * smoothstep(1.03, 1.12, c0.r / max(c0.g, 0.001)) * smoothstep(1.02, 1.10, c0.g / max(c0.b, 0.001)) * (1.0 - smoothstep(0.50, 0.70, c0.r - c0.b)) * smoothstep(0.14, 0.24, (c0.r - c0.b) / max(c0.r, 0.001));      /* 最后一项：接近白的不算（白外套、浅米色的衣服黄昏里被当成皮肤提亮，亮得发光） */
          ${faceAtlas?'sk=max(sk,step(.667,vMapUv.x)*smoothstep(.05,.25,c0.r));':''}
          float l0 = dot(c0, vec3(0.30, 0.59, 0.11)); vec3 c1 = mix(vec3(l0), c0, ${(1 - 0.22 * skin).toFixed(3)}) * ${(1 + 0.30 * skin).toFixed(3)} + vec3(0.0, 0.012, 0.03) * ${skin.toFixed(2)}; diffuseColor.rgb = mix(c0, c1, sk); skinK = sk; }`)
        .replace('#include <common>', '#include <common>\nfloat skinK = 0.0;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * skinK * ${(0.16 * skin).toFixed(3)} * min(emissive.r / 0.09, 1.0);      /* 跟着人身上那点补光走：夜里暗处补得少，脸不会自己发亮 */`); if(faceAtlas){
      const direct=THREE.ShaderChunk.lights_physical_pars_fragment.replace(
        'reflectedLight.directDiffuse += irradiance * BRDF_Lambert',
        'reflectedLight.directDiffuse += mix(irradiance,directLight.color*(.5+.5*dot(geometryNormal,directLight.direction)),skinK) * BRDF_Lambert');
      sh.fragmentShader=sh.fragmentShader.replace('#include <lights_physical_pars_fragment>',direct);
    } }; nm.customProgramCacheKey = () => 'pedskin' + skin + (faceAtlas?'face':'');
}

function preparePeople(A2,skin) {
  const kinds = [];
  // 站着的动作（看手机、打电话、东张西望、聊天、等人）：assets2/m_wka_<男女>_<名字>.glb，只有骨架和动作，同一性别的人物都能用。
  // 只留每根骨头怎么转（人物各有各的骨头长短），外加骨盆的起伏。
  const idles = { m: [], f: [] }, runs = {};
  for (const k of Object.keys(A2)) { const m = /^m_wka_([mf])_(\w+)$/.exec(k); if (!m || !A2[k].animations || !A2[k].animations[0]) continue; const c = A2[k].animations[0].clone();
    c.tracks = c.tracks.filter(t => /\.quaternion$/.test(t.name) || (/\.position$/.test(t.name) && /Pelvis/.test(t.name))); c.name = m[2];
    if (m[2] === 'run') {      // 跑步的动作：和走路一样，人是往前跑出去的，把位移拉平成原地跑，量出一个循环跑多远
      let stride = 0; A2[k].updateMatrixWorld(true); for (const tr of c.tracks) { if (!/\.position$/.test(tr.name)) continue; const v = tr.values, n = v.length / 3, dx = v[(n - 1) * 3] - v[0], dy = v[(n - 1) * 3 + 1] - v[1], dz = v[(n - 1) * 3 + 2] - v[2], len = Math.hypot(dx, dy, dz); if (len < 0.05) continue;
        const node = A2[k].getObjectByName(tr.name.replace(/\.position$/, '')), par = node && node.parent; stride = Math.max(stride, len * (par ? new THREE.Vector3().setFromMatrixScale(par.matrixWorld).x : 1)); const T0 = tr.times[0], T1 = tr.times[n - 1]; for (let i = 0; i < n; i++) { const q = (tr.times[i] - T0) / (T1 - T0); v[i * 3] -= dx * q; v[i * 3 + 1] -= dy * q; v[i * 3 + 2] -= dz * q; } }
      runs[m[1]] = { clip: c, stride: stride > 0.5 ? stride : 1.85, dur: c.duration }; continue; }
    idles[m[1]].push(c); }
  for (const g of ['m', 'f']) idles[g].sort((a, b) => a.name < b.name ? -1 : 1);
  for (const k of Object.keys(A2)) { if (!k.startsWith('m_wk_') || k.endsWith('_info')) continue; const src = A2[k], id = k.slice(2), clip0 = src.animations && src.animations[0]; if (!clip0) continue;
    // 动作里人是往前走出去的（一个循环走一米多）：把根上的位移拉平成原地踏步，顺便量出一个循环走多远、脸朝哪边
    const clip = clip0.clone(); let stride = 0, fx = 0, fz = 1;
    for (const tr of clip.tracks) { if (!/\.position$/.test(tr.name)) continue; const v = tr.values, n = v.length / 3, dx = v[(n - 1) * 3] - v[0], dy = v[(n - 1) * 3 + 1] - v[1], dz = v[(n - 1) * 3 + 2] - v[2], T0 = tr.times[0], T1 = tr.times[n - 1], len = Math.hypot(dx, dy, dz);
      if (len < 0.05) continue; if (len > stride) { stride = len; src.updateMatrixWorld(true); const node = src.getObjectByName(tr.name.replace(/\.position$/, '')), par = node && node.parent, d = new THREE.Vector3(dx, dy, dz); if (par) d.transformDirection(par.matrixWorld).multiplyScalar(len * (par ? new THREE.Vector3().setFromMatrixScale(par.matrixWorld).x : 1)); stride = d.length(); fx = d.x / stride; fz = d.z / stride; }
      for (let i = 0; i < n; i++) { const k2 = (tr.times[i] - T0) / (T1 - T0); v[i * 3] -= dx * k2; v[i * 3 + 1] -= dy * k2; v[i * 3 + 2] -= dz * k2; } }
    if (stride < 0.3) stride = 1.2;
    const mats = {}; src.traverse(o => { if (!o.isMesh) return; const fix = m => { if (mats[m.name]) return mats[m.name]; const part = /opacity/i.test(m.name) ? 'o' : /head/i.test(m.name) ? 'h' : 'b', map = A2['t_' + id + '_' + part] || null;
      const nm = new THREE.MeshStandardMaterial({ map, roughness: 0.86, metalness: 0, name: m.name });
      /* 皮肤提亮、去一点橘色（11/18 Gary：「行人的建模像外国人，不像中国人」。贴图里的肤色本来是浅的，可是下午偏暖的太阳一照、再过一遍电影色调，脸和胳膊成了橘棕色，背阴的一面发黑，
         三位女的最明显）。只动像皮肤的颜色（红大于绿大于蓝、够亮的），衣服头发不动：往灰里收两成、整体提亮，再自己垫一点光。skin=0 关。 */
      if(skin>0 && part!=='o')lightSkin(nm,skin);
      if (part === 'o') { nm.alphaTest = 0.45; nm.side = THREE.DoubleSide; nm.roughness = 1; if (id[3] !== 'f' || /f12|f14/.test(id)) nm.visible = false; }      /* 两位女的（f12 的齐刘海、f14 的斜刘海）发片底下垫的浅色也露出来，一样不画 */      /* 头发这一层的颜色在贴图里改成黑的了（tools/rb_pack.py）。男的都是短发，发片一片片翘在头上，片和片之间露出底下画的头发，近看额头上横着一道带子：男的不画这一层，只用画在头上的头发；女的刘海、马尾靠这一层，留着 */ return (mats[m.name] = nm); };
      o.material = Array.isArray(o.material) ? o.material.map(fix) : fix(o.material); });
    kinds.push({ id, g: id[3] === 'f' ? 'f' : 'm', src, clip, stride, yaw0: Math.atan2(fx, fz), dur: clip.duration, pool: [] }); }
  kinds.sort((a, b) => a.id < b.id ? -1 : 1);
  return {kinds,idles,runs};
}

export function makePeds3d({ scene, street, A2, camera, low, plight, tod, T, noAO, statics, hyd, eyeOnFoot, crowdFloor, carAt, skin = 1 }) {
  const {kinds,idles,runs}=preparePeople(A2,skin);
  const MAX = low ? 14 : 60, NEAR = 85, FAR = 100, live = new Map(), api = { kinds: kinds.length, shown: 0, max: MAX, idles: idles.m.length + idles.f.length, spots: [] };
  /* 环境光遮蔽那一遍只画近处的人（二十五米内），远处的不画，省绘制次数。全都不画不行：遮蔽是按屏幕算的，人不在那一遍里，人身后的墙角、石凳的遮蔽阴影就直接印在人身上，
     近看脸上是横平竖直的暗块（11/17 派活会话看 faces-after.jpg 看到的「脸正中一条竖线、脸颊上一块深色方块」就是这个）。
     noAO 里的东西在遮蔽那一遍开始前被设成不可见（main.js），画完由 GTAOPass 自己恢复；这里放一个假物体，轮到它的时候把远处的人藏起来。 */
  if (noAO) noAO.push({ set visible(v) { if (v === false) for (const [, b] of live) if (b.far) b.grp.visible = false; }, get visible() { return true; } });
  api._live = live;      // 测试工具用（tools/face_shot.mjs）
  if (!kinds.length) return api;
  /* 站着的人。李子坝观景平台：真的那里从早到晚挤着举手机等轻轨穿楼的游客（小红书实拍 refs/xhs/liziba/）。第三段试过三十个一模一样站着的假人，评委说像刷出来的，全拿掉了；
     现在每个人是不同的人、各自有真人动捕的小动作（低头看手机、张望、和旁边的人说话、换脚站），三五成堆，脸朝着楼。 */
  const spots = api.spots, rnd = (() => { let s = 20261116; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  if (T && (idles.m.length || idles.f.length)) {
    const face = (x, z, tx, tz, j) => Math.atan2(tx - x, tz - z) + (rnd() - 0.5) * j;
    // [堆的中心 x, z, 几个人, 朝哪儿看 x, z, 地面高（不给就按地形 + 铺装 0.2 米）, z 方向最多散开多少]
    const G = [[38.5, 84.2, 6], [44, 81.4, 6], [48, 86.4, 5], [51.5, 83.6, 8], [56.5, 81.6, 6], [60, 86, 7], [64.5, 83, 6], [69, 86.2, 5], [72.5, 82.4, 4]].map(g => [...g, 20, 74, null, 1.3]);
    /* 画面线 round-v93（Gary 11/18「观景台应该是在左边」）：观景平台搬到了靠江一侧（js/props.js buildViewDeck，坡道 x 4–40、路沿外 0.5–7.9 米）。这九堆人跟着挪过去：人数不变，脸还是朝着楼；地面高取那一段路面 + 铺装。vdeck=0 回旧 */
    let deckEnds;
    if (new URLSearchParams(location.search).get('vdeck') !== '0') { const rd = T.ROADS[1], at = x => rd.s.filter(q => q.z > 86 && q.z < 104).reduce((a, q) => Math.abs(q.x - x) < Math.abs(a.x - x) ? q : a);
      const [lo,hi]=[T.deckX(4),T.deckX(40)].sort((a,b)=>a-b);
      const deck=rd.s.filter(s=>s.z>86 && s.z<104 && s.x>=lo-.01 && s.x<=hi+.01).sort((a,b)=>a.x-b.x);
      deckEnds=[deck[0],deck.at(-1)];
      [8, 11.5, 15, 18.5, 22, 25.5, 29, 32.5, 36].forEach((oldX, i) => { const x = T.deckX(oldX), q = at(x), off = rd.hw + 0.5 + [2.4, 5.0, 3.6][i % 3]; G[i] = [x + q.tz * off, q.z - q.tx * off, G[i][2], T.deckX(20), 74, q.y + 0.24, 1.0]; }); }
    /* 洪崖洞前的步道（对岸，x 100–346、z 452.6 前后各 2.8 米）：真的那里是整条街最挤的地方，站着仰头看楼、举手机、等人的游客。一半朝着楼（z 大的那边），一半三两个凑着说话 */
    for (const [cx, n] of [[128, 3], [152, 4], [171, 3], [189, 5], [206, 4], [new URLSearchParams(location.search).get('hydin')==='0'?222:218, 6], [239, 4], [255, 5], [272, 4], [290, 5], [309, 3], [330, 3]]) G.push([cx, 450.5, n, cx + (rnd() - 0.5) * 30, rnd() < 0.62 ? 480 : 400, 7.56, 0.55]);      // 步道只有五米多宽，里面是店面的墙：人站在靠车道这一半；六成朝着楼，其余靠着栏杆看江
    /* 穿楼那一站站台上等车的人（11/18 Gary：「穿楼里面的人建模很诡异像贴图」——原来是 js/street.js 里的平面小人，一直朝着镜头转）。换成立体的：两边站台各几小堆，脸朝着轨道。
       站台面高 LZ.holeLo + 2.3，靠南那边 z 79–81.5，靠北那边 z 63–65.5；轨道在中间（z 72 上下）。platf=0 回平面小人 */
    if (T.LZ && new URLSearchParams(location.search).get('platf') !== '0') { const L = T.LZ, py = L.holeLo + 2.3 + 0.02, zc = (L.tz0 + L.tz1) / 2; for (const [fx, south, n] of [[0.12, 1, 3], [0.3, 0, 2], [0.42, 1, 4], [0.58, 0, 3], [0.7, 1, 2], [0.86, 0, 3], [0.93, 1, 2]]) { const cx = L.x0 + 6 + fx * (L.x1 - L.x0 - 12); G.push([cx, south ? L.tz1 + 1.6 : L.tz0 - 1.6, n, cx + (rnd() - 0.5) * 6, zc, py, 0.6]); } street.platOff = true; }
    for (const [cx, cz, n, tx, tz, gy, zs] of G) for (let i = 0; i < n; i++) {
      const mirrored = T.westDeck && tx === T.deckX(20);
      let x, z, ok = false; for (let t = 0; t < 30 && !ok; t++) { const a = rnd() * 6.283, r = 0.5 + rnd() * (gy !== null ? 2.6 : 1.7); x = cx + (mirrored ? -1 : 1) * Math.cos(a) * r; z = cz + Math.sin(a) * r * 0.75 * zs / 1.3;
        if(mirrored && deckEnds && tz===74) {
          // The two end rails follow the road normal and fall between nominal x limits.
          const [left,right]=deckEnds;
          const edge=s=>s.x-(z-s.z)*s.tz/s.tx;
          x=Math.max(edge(left)+.4,Math.min(edge(right)-.4,x));
        }
        ok = (gy !== null || !T.plazaW || T.plazaW(x, z, T.nearRoad(x, z)) > 0.99) && !spots.some(s => (s.x - x) ** 2 + (s.z - z) ** 2 < 0.85); }
      if (!ok) continue; const u = rnd(); spots.push({ x, z, y: gy !== null ? gy : T.groundH(x, z) + 0.2, yaw: face(x, z, mirrored ? T.deckX(12 + rnd() * 16) : tx === 20 ? 12 + rnd() * 16 : tx, tz, 0.5), film: tz < 300 && u < 0.36 ? (rnd() < 0.3 ? 2 : 1) : tz === 480 && u < 0.22 ? 1 : 0,      /* 举着手机对着楼拍（李子坝那群人三成多在拍，洪崖洞朝着楼的两成）；2 是两只手举 */
        want: u < 0.36 ? 'idle' : u < 0.5 ? 'phone' : u < 0.64 ? 'look' : u < 0.78 ? 'talk' : u < 0.9 ? 'wait' : 'idle', h: 0.94 + rnd() * 0.1, t0: rnd() * 40, k: spots.length });      /* 挨着的人依次换人物，一堆里不出现两个一模一样的 */ }
    for (const s of spots) if (s.want === 'talk') { let b = null, bd = 9; for (const o of spots) if (o !== s) { const d = (o.x - s.x) ** 2 + (o.z - s.z) ** 2; if (d < bd) { bd = d; b = o; } } if (b) s.yaw = Math.atan2(b.x - s.x, b.z - s.z) + (rnd() - 0.5) * 0.5; }      // 说话的人朝着最近的那个人
    const stationInterior=new URLSearchParams(location.search).get('lzin')!=='0';
    const deckViewers=new Set();
    if(T.stationDeck && deckEnds){
      const road=T.ROADS[1].s.filter(q=>q.z>86 && q.z<104).sort((a,b)=>a.x-b.x);
      const sample=x=>{
        const i=road.findIndex(q=>q.x>=x),a=road[Math.max(0,i-1)],b=road[i];
        const t=(x-a.x)/(b.x-a.x||1);
        return {y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t};
      };
      for(const s of spots){
        if(s.x>=0 || s.z<=100 || s.z>=112)continue;
        const old=sample(s.x);
        s.x=-56+1.98*(s.x+56);
        const current=sample(s.x);
        s.z+=current.z-old.z;
        for(const [x,z,width] of [[-78,108,1.45],[-47,108,1.05],[-79.8,106.06,1.65],[-31.8,108.06,1.65]]){
          if(Math.abs(s.x-x)<width && Math.abs(s.z-z)<1)s.z=z-1.08;
        }
        s.y=current.y+.235;
        s.yaw=Math.atan2(-28-s.x,74-s.z);
        s.film=deckViewers.size%3===0?2:1;
        deckViewers.add(s);
      }
    }
    const retained=spots.filter((s,i)=>{
      if(stationInterior && Math.abs(s.y-31.82)<.01 && s.z>60 && s.z<84)return false;
      return !low || i%(deckViewers.has(s)?2:3)===0;
    });
    spots.length=0;spots.push(...retained);
    let platformIndex=0;
    for(const spot of spots){
      if(Math.abs(spot.y-(T.LZ.holeLo+2.32))<.01 && spot.z>60 && spot.z<84)spot.thinOnLowDensity=platformIndex++%2===1;
    }
    api.addStationPeople=()=>{
      const passengers=[
        [-11.9,78,26.4,-1.5,'phone'],[-10.6,78,26.4,-1.5,'wait'],[-9.3,78,26.4,-1.5,'idle'],
        [5.7,70,26.4,1.57,'look'],[-36,75,26.4,1.2,'wait'],
        [-46.9,68,26.4,3.0,'look'],[-34.1,67.2,26.4,3.1,'look'],
        [-24,72.4,26.4,.7,'talk'],[-23.4,73.2,26.4,-2.5,'talk'],[-10.2,75.5,26.4,2.7,'wait'],
        [-20.7,81.9,26.4,.4,'look'],
        [-13.3,70.65,14+12.4/3,2.8,'look'],[-17.5,81.67,14+2*12.4/3,3,'look'],
        [-37.5,41.9,31.8,.4,'wait'],[-37.8,44.8,31.8,1.1,'talk'],[-33.4,43.1,31.8,-1.7,'phone']
      ];
      if(stationInterior && new URLSearchParams(location.search).get('platf')!=='0') {
        for(const [z,yaw,xs] of [[80.35,Math.PI,[-49,-46,-30,-27,-14,-11,3,8,14]],[64.65,0,[-50,-46,-41,-32.85,-19,-15,2,7,14]]]){
          xs.forEach((x,i)=>passengers.push([x,z+.27*(i%2),31.82,yaw,i%3?'wait':'phone']));
        }
      }
      for(const [i,[x,z,y,yaw,want]] of passengers.entries()) {
        if(low && i%2===1)continue;
        spots.push({x,z,y,yaw,want,thinOnLowDensity:i%2===1,film:0,h:1,t0:rnd()*40,k:spots.length});
        street.extraPeople.push([x,z,y,i%2===1]);
      }
      api.addStationPeople=null;
    };
    street.extraPeople = spots.map(s => [s.x, s.z, s.y,s.thinOnLowDensity]);      // 开车那边：这些人也是人，车开上平台会让、会停（js/drive.js）
  }
  const get = kd => { let b = kd.pool.pop(); if (b) { b.grp.rotation.set(0,0,0);b.root.visible = true; return b; } const root = cloneSkinned(kd.src), mixer = new THREE.AnimationMixer(root), walk = mixer.clipAction(kd.clip); walk.play();
    const own = [];      // 每个人自己一份材质：夜里身上的亮度按他走到哪盏路灯底下各算各的
    root.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = !low; o.receiveShadow = false; const cl = m => { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey;      /* 复制材质不带这两样（皮肤那一段着色器），手工带上 */ c.emissive = new THREE.Color(1, 0.86, 0.66); c.emissiveMap = c.map; c.emissiveIntensity = 0; c.userData.alwaysTransparent=c.transparent; own.push(c); return c; }; o.material = Array.isArray(o.material) ? o.material.map(cl) : cl(o.material); } });
    /* 每个人有三套衣服（原来的一套，加 AI 照原位置重画的两套，assets2/m_wk_<人>_b2/_b3.jpg）：同一个人物每出场一个就换下一套，街上不再有好几个穿得一模一样的 */
    const grp = new THREE.Group(); grp.add(root); const bl = new THREE.Mesh(blobG, blobM); bl.rotation.x = -Math.PI / 2; bl.position.y = 0.025; bl.renderOrder = 2; grp.add(bl); root.rotation.y = -kd.yaw0; scene.add(grp);
    const meshes = []; root.traverse(o => { if (o.isMesh) meshes.push(o); }); return { kd, grp, root, mixer, own, e: -1, walk, idle: null, bl, meshes, sh: !low }; };
  /* 夜里场景里没有真的灯（路灯的光是烘在地上的）：人身上按脚下那一点的路灯亮度自己发一点暖光，不然是一个纯黑的剪影；黄昏给一点底 */
  const light = (b, x, z) => { const L = tod ? tod() : null, e = !L || !L.night ? 0.09      /* 白天也垫一点：站在树荫和楼的影子里的人，脸黑成一团 */ : L.dusk ? 0.2 + (plight ? plight(x, z) * 0.3 : 0) : 0.05 + (plight ? Math.min(0.5, plight(x, z) * 1.1) : 0.15); if (Math.abs(e - b.e) > 0.01) { b.e = e; for (const m of b.own) m.emissiveIntensity = e; } };
  // 脚下一小团影子（太阳的影子图一格有十几厘米，照不出一个人的影子；站着的人没有这团影子像是飘着的）
  const blobG = new THREE.CircleGeometry(0.46, 20), blobM = (() => { const c = textureCanvas(); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,0.62)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.MeshBasicMaterial({ map: canvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); })();
  /* 举手机拍：库里没有这个动作，在站着的动作上面把胳膊抬起来。不管骨头自己的坐标轴怎么摆，都按「这根骨头现在指向哪、要它指向哪」在世界里转过去：
     上臂往前上方抬，小臂竖起来把手收到脸前面，头往上仰一点（楼在高处）。手有一点点晃，像真的举着手机找角度。 */
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion();
  const aim = (bone, child, dx, dy, dz) => { bone.updateWorldMatrix(true, false); child.updateWorldMatrix(false, false); v1.setFromMatrixPosition(bone.matrixWorld); v2.setFromMatrixPosition(child.matrixWorld).sub(v1).normalize(); v3.set(dx, dy, dz).normalize();
    q1.setFromUnitVectors(v2, v3); bone.getWorldQuaternion(q2); q1.multiply(q2); bone.parent.getWorldQuaternion(q3).invert(); bone.quaternion.copy(q3.multiply(q1)); };
  const film = (b, sp, now) => { if (b.fb === undefined) { const g = n => b.root.getObjectByName(n); b.fb = ['R', 'L'].map(s => [g('Bip01_' + s + '_UpperArm'), g('Bip01_' + s + '_Forearm'), g('Bip01_' + s + '_Hand')]); b.head = g('Bip01_Head'); b.neck = g('Bip01_Neck'); if (b.fb.some(a => a.some(x => !x))) b.fb = null; }
    if (!b.fb) return;
    b.filmBase??=[...b.fb.flatMap(([upper,fore])=>[upper,fore]),b.head].filter(Boolean).map(bone=>[bone,bone.quaternion.clone()]);
    for(const [bone,pose] of b.filmBase)pose.copy(bone.quaternion);
    b.filmed=true; b.grp.updateMatrixWorld(true); const fx = Math.sin(sp.yaw), fz = Math.cos(sp.yaw), rx = -fz, rz = fx, w = Math.sin(now * 0.7 + sp.t0) * 0.04, w2 = Math.sin(now * 0.43 + sp.t0 * 2) * 0.03;
    /* 不是一直僵着举：举一阵（一个来回十六到二十二秒，六成时间举着），放下来低头看一眼拍得怎么样，再举起来。up 从 0（手机在胸口、低头看）到 1（举到脸前、仰头） */
    const T = 16 + (sp.k % 7), ph = ((now + sp.t0 * 3) % T) / T, sm = (a, c, x) => { const t = Math.max(0, Math.min(1, (x - a) / (c - a))); return t * t * (3 - 2 * t); }, up = sm(0, 0.07, ph) * (1 - sm(0.62, 0.69, ph)), lo = 1 - up;
    for (let k = 0; k < sp.film; k++) { const [ua, fa, hd] = b.fb[k], sd = k ? -1 : 1;      // sd：右手 1、左手 -1；rx rz 是这个人的右手边
      const uf = 0.66 * up + 0.3 * lo, uy = (-0.2 + w) * up - 0.9 * lo, ur = 0.3 * up + 0.22 * lo, ff = 0.6 * up + 0.8 * lo, fy = (0.66 + w2) * up + 0.42 * lo, fr = 0.24 * up + 0.3 * lo;
      aim(ua, fa, fx * uf + rx * ur * sd, uy, fz * uf + rz * ur * sd); aim(fa, hd, fx * ff - rx * fr * sd, fy, fz * ff - rz * fr * sd); }
    // 手里的手机：一块黑色的小板，屏幕朝着人
    if (!b.phone) { b.phone = new THREE.Mesh(phoneG, phoneM); b.grp.add(b.phone); } b.phone.visible = true;
    { const hd = b.fb[0][2], fa = b.fb[0][1]; hd.updateWorldMatrix(true, false); v1.setFromMatrixPosition(hd.matrixWorld); v2.setFromMatrixPosition(fa.matrixWorld); v3.copy(v1).sub(v2).normalize().multiplyScalar(0.13).add(v1); if (sp.film === 2) { v2.setFromMatrixPosition(b.fb[1][2].matrixWorld); v3.lerp(v2, 0.5); v3.y += 0.03; }
      b.grp.worldToLocal(v3); b.phone.position.copy(v3); b.phone.rotation.set(-0.25 * up - 0.9 * lo, 0, sp.film === 2 ? Math.PI / 2 : 0.08); }
    if (b.head && b.neck) { b.neck.updateWorldMatrix(true, false); q1.setFromAxisAngle(v1.set(rx, 0, rz), -0.2 * up + 0.3 * lo); b.head.getWorldQuaternion(q2); q1.multiply(q2); b.head.parent.getWorldQuaternion(q3).invert(); b.head.quaternion.copy(q3.multiply(q1)); } };
  const phoneG = new THREE.BoxGeometry(0.076, 0.158, 0.011), phoneM = [0, 0, 0, 0, 0, 0].map((_, i) => new THREE.MeshStandardMaterial(i === 5 ? { color: 0x0a0c10, emissive: 0x6f8fb8, emissiveIntensity: 0.55, roughness: 0.2 } : { color: 0x15171b, roughness: 0.45, metalness: 0.3 }));      // 朝着人的那一面是亮着的屏幕
  /* 李子坝前后这一段人行道上再添一些走路的人。street.js 那 110 个撒在三公里人行道上，景点跟前也是半天才过来一个；真的重庆街上人行道上总有人。
     这些人只在这一段来回走（走到头转身），位置在这里算；开车那边通过 street.extraPeople 认得他们（会让、会刹）。 */
  const extra = []; if (T && T.ROADS && !low) { const add = (rd, x0, x1, n) => { if (!rd) return; let a = -1, b = -1; rd.s.forEach((p, i) => { if (p.x >= Math.min(x0, x1) && p.x <= Math.max(x0, x1) && !p.ramp) { if (a < 0) a = i; b = i; } }); if (b - a < 8) return;
      for (let i = 0; i < n; i++) { const sg = rnd() < 0.5 ? 1 : -1; extra.push({ rd, a, b, i0: rnd() * (b - a) * 2, v: 0.95 + rnd() * 0.45, off: sg * (rd.hw - 0.25 - rnd() * 0.75), h: (0.96 + rnd() * 0.1), pp: [0, 0, -999] }); } };
    add(T.ROADS[1], -70, 200, 26); add(T.ROADS[0], -110, 210, 22);
    /* 滨江路靠江那一侧的红蓝步道上跑步的人（真的北滨路步道上一直有人跑步、骑车，B 站骑行视频 refs/bili/drive/）。沿着整条滨江路来回跑，一秒两米多，动作是动捕的慢跑 */
    if (runs.m || runs.f) { const rd = T.ROADS[0], n0 = extra.length; add(rd, -420, 420, 16); for (let i = n0; i < extra.length; i++) { const e = extra[i]; e.run = true; e.v = 2.3 + rnd() * 0.9; e.off = -(rd.hw - 0.15 - rnd() * 0.5); e.h = 0.95 + rnd() * 0.08; } } for (const e of extra) (street.extraPeople || (street.extraPeople = [])).push(e.pp); }
  api.extra=extra;
  for(const [j,e] of extra.entries()){e.actorIndex=street.walkers.length+j;e.pp.walker=e;}
  function moveExtra(t) {
    const dt=Math.max(0,Math.min(.1,t-lastNow)), car=carAt?.();
    for (const e of extra) {
      if(e.reaction && e.lastTick!==undefined)e.i0-=e.v*(t-e.lastTick)/2;
      e.lastTick=t;
      const L=e.b-e.a,u=(e.i0+e.v*t/2)%(2*L),f=e.a+(u<L?u:2*L-u),dir=u<L?1:-1;
      const s=e.rd.s[Math.floor(f)],k=(f%1)*2;
      const x=s.x+s.tx*k,z=s.z+s.tz*k;
      e.wy=s.y+s.sl*k;
      let target=0;
      if(car && (Math.abs(car.v)>.12 || e.dodge) && Math.abs(car.y-e.wy)<2){
        const sg=Math.sign(e.off),lat=(car.x-x)*s.tz-(car.z-z)*s.tx;
        const dx=x+s.tz*e.off-car.x,dz=z-s.tx*e.off-car.z;
        const sn=Math.sin(car.th),cs=Math.cos(car.th),ahead=(dx*sn+dz*cs)*(car.v<-.3?-1:1);
        if(lat*sg>0 && Math.hypot(dx,dz)<16 && ahead>-3 && Math.abs(dx*cs-dz*sn)<3.3)
          target=sg*Math.max(0,e.rd.hw+.22-Math.abs(e.off));
      }
      e.dodge=(e.dodge||0)+Math.max(-1.2*dt,Math.min(1.2*dt,target-(e.dodge||0)));
      e.wx=x+s.tz*(e.off+e.dodge);e.wz=z-s.tx*(e.off+e.dodge);
      e.wyaw=Math.atan2(s.tx,s.tz)+(dir<0?Math.PI:0);e.wdir=dir;e.wd=e.v*t;
      // The active body supplies the collision position after local avoidance.
      e.pp[2]=-999;
    }
  }
  let all = null, lastNow = 0;
  /* 人行道上的东西（垃圾桶、石墩、路牌和灯的杆子、长凳、消防栓、公交站……画面那一路摆的，开车撞得上的那些，js/drive.js 的 statics）：行人要绕开走，不能直着从里面穿过去
     （Gary 11/17：「行人会直接从路上的障碍里穿模过去，很诡异」）。按十米一格存起来，东西数变了（后台素材摆上以后）重建。大楼、护墙这种大块的不算，人本来就不往那儿走。 */
  let obStatics = null; const obG = new Map(), obAdd = (x, z, r, y0, y1) => { const o = [x, z, r, y0, y1]; for (let i = Math.floor((x - r - 4.5) / 10); i <= Math.floor((x + r + 4.5) / 10); i++) for (let j = Math.floor((z - r - 4.5) / 10); j <= Math.floor((z + r + 4.5) / 10); j++) { const k = i + ',' + j; (obG.get(k) || obG.set(k, []).get(k)).push(o); } };
  const obBuild = () => { const S = statics ? statics() : null; if (!S || S === obStatics) return; obStatics = S; obG.clear(); for (const c of S) { if (c.r > 3.2 || c.ground && c.r > 1.2) continue;
      if (c.poly && c.r > 0.9) { const P = c.poly, n = P.length; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 0.5)); for (let k = 0; k < m; k++) obAdd(a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m, 0.25, c.y0, c.y1); } obAdd(c.cx, c.cz, Math.min(0.5, c.r * 0.5), c.y0, c.y1); }      // 长条的东西（长凳、公交站）：沿着轮廓排一串小圆
      else obAdd(c.cx, c.cz, c.rad || c.r, c.y0, c.y1); } };
  const obSide = (p, b, want) => {      // 这个人前面四米的路上有东西挡着的话，他该往旁边让到哪儿（正数是往他的右手边）。want 是他为了让别的行人本来想挪到的位置
    /* 每个挡路的东西在「往旁边挪多少」这条线上占一段不能站的区间，重叠的并起来；want 落在空处就照 want，落在某一段里就挪到这一段最近的、够得着的一头。
       以前是把所有东西并成一整段、而且东西整个在一侧时不管——让别的行人那半步会把人推进旁边的长凳、花箱里（11/17 夜里量到的十几回蹭进去都是这样）。near 是贴身那一段（前后 0.7 米以内）的区间，调用的地方拿它兜底。 */
    const sy = Math.sin(p.wyaw), cyw = Math.cos(p.wyaw), L0 = obG.get(Math.floor(p.wx / 10) + ',' + Math.floor(p.wz / 10)); obNear.length = 0; const I = [];
    /* 玩家的车也算挡路的东西（11/18：车停在人行道上、匝道口上，迎面走来的人直接从车里穿过去——「车不撞人」自测挑到匝道口的人时量到 0 米）。车身按三个圆算，人从车旁边绕。
       车一直在动，每帧现算，不进格子。 */
    let L = L0; if (carObs.length) { let nearCar = false; for (const o of carObs) if ((o[0] - p.wx) ** 2 + (o[1] - p.wz) ** 2 < 49) { nearCar = true; break; } if (nearCar) L = L0 ? L0.concat(carObs) : carObs; }
    if (!L) return want;
    const footY = p.wy + 0.17; // 与下面摆放身体时的脚底位置一致
    for (const o of L) { if (o[3] > footY + 1.6 || o[4] < footY + 0.15) continue; const dx = o[0] - p.wx, dz = o[1] - p.wz, f = dx * sy + dz * cyw; if (f < -1.0 - o[2] || f > 4.2) continue; const l = dx * cyw - dz * sy, R = o[2] + 0.52; if (Math.abs(l) > R + 3) continue; I.push([l - R, l + R]); if (Math.abs(f) < 0.7 + o[2]) {
        // Preserve the smooth approach, but never leave the rendered body inside
        // the obstacle while it eases sideways. Measure its chord at this frame.
        const reach = o[2] + 0.23, chord = Math.sqrt(Math.max(0, reach * reach - f * f));
        obNear.push([l - o[2] - 0.34, l + o[2] + 0.34, l - chord, l + chord]);
      } }
    if (!I.length) return want; I.sort((u, v) => u[0] - v[0]); const M = [I[0].slice()]; for (let k = 1; k < I.length; k++) { const t = M[M.length - 1]; if (I[k][0] <= t[1] + 0.5) t[1] = Math.max(t[1], I[k][1]); else M.push(I[k].slice()); }      // 两个东西中间的缝不到半米，人过不去，算一整段
    const inSign = -Math.sign(p.off || 1) * (p.wdir || 1), okR = inSign > 0 ? p.okIn : p.okOut, okL = inSign < 0 ? p.okIn : p.okOut;      // 往路中间那一边是正还是负；两边各能让多少见 band()
    let seg = null; for (const t of M) if (want > t[0] && want < t[1]) { seg = t; break; } if (!seg) return want;
    const cR = seg[1], cL = seg[0], canR = cR <= okR, canL = -cL <= okL, cur = b.side || 0;
    if (canR && canL) return cur >= cR - 0.05 ? cR : cur <= cL + 0.05 ? cL : (cur > 0.05 && cR - cur < 1.2 ? cR : cur < -0.05 && cur - cL < 1.2 ? cL : (cR - want < want - cL ? cR : cL));      // 已经在哪一边就留在哪一边，不来回换
    return canR ? cR : canL ? cL : (inSign > 0 ? Math.min(cR, 2.6) : Math.max(cL, -2.6)); };
  const obNear = [];
  // A wall and a pole ahead can overlap in the broad look-ahead test while
  // there is still room to stand on the pavement at the walker's actual feet.
  function pavementRefuge(p,side) {
    if(!p.dodge || !p.rd?.name) return side;
    const outward=Math.sign(p.off)*p.wdir, offset=Math.abs(p.off+p.dodge);
    const kerb=p.rd.hw-1.38, outer=p.rd.hw+.10;
    if(offset+side*outward>=kerb) return side;
    let best=Infinity;
    const test=lat=>{
      if(lat<kerb || lat>outer || lat>=best)return;
      const s=(lat-offset)*outward;
      if(!obNear.some(([, ,lo,hi])=>s>lo && s<hi))best=lat;
    };
    test(kerb);
    for(const [, ,lo,hi] of obNear) {
      test(offset+lo*outward+.005);
      test(offset+hi*outward+.005);
    }
    return Number.isFinite(best)?(best-offset)*outward:side;
  }
  const carObs = [], carUpd = () => { carObs.length = 0; const c = carAt ? carAt() : null; if (!c) return; const sx = Math.sin(c.th), cz = Math.cos(c.th); for (const k of [-1.45, 0, 1.45]) carObs.push([c.x + sx * k, c.z + cz * k, 1.0, c.y - 0.5, c.y + 1.6]); };
  /* 走路的人往两边最多让多少。人行道从离路中线 hw-1.7 米（路沿）到 hw+0.4 米（墙、栏杆）。以前往车道那边能让 2.4 米——绕个石墩就踩到机动车道上去了（11/18 看李子坝广场的图发现的）。
     现在人留在人行道里：往车道那边最多到离路沿 0.3 米，往外最多到离墙 0.3 米。洪崖洞步道（没有名字的那条路，半宽 3.2 米）两边都按步道的宽度算。实在过不去（整条人行道被堵死）才从车道边上绕，见 obSide 最后一行。 */
  const band = p => { const hw = p.rd && (p.rd.hw || (p.rd.s && p.rd.s[0] && p.rd.s[0].hw)) || 5, a = Math.abs(p.off || 0); if (p.rd && p.rd.name) { p.okIn = Math.max(0, a - (hw - 1.4)); p.okOut = Math.max(0, hw + 0.1 - a); } else { p.okIn = Math.min(2.4, a + hw - 0.3); p.okOut = Math.max(0, hw - 0.3 - a); } };
  /* 洪崖洞步道靠楼那一边的墙在哪儿（11/18：画面线把洪崖洞整个重建了两回，楼位全变，正中「洪崖洞」的石座往步道上凸出来四米，走路的人从石座里穿过去，站着的人有几个站进墙里）。
     不写死：楼的模型到了以后，沿步道每米往楼那边水平打一根射线量出墙面的位置，一帧量 30 根，量完把凸出来的地方前后各放一段斜坡（人斜着绕过去，不横着闪），
     走路的人不许超过这条线，站着的人站进去了的往外挪。以后楼再变，这条线自己跟着变。 */
  const WX0 = 100, WX1 = 346; let wall = null, wraw = null, wj = 0; const wallAt = x => { const f = Math.max(0, Math.min(WX1 - WX0, x - WX0)), i = Math.floor(f), t = f - i; return wall[i] + (wall[Math.min(WX1 - WX0, i + 1)] - wall[i]) * t; };
  const wallBuild = () => { const M = hyd ? hyd() : null; if (!M || !M.length) return; if (!wraw) { wraw = new Float32Array(WX1 - WX0 + 1); wraw.rc = new THREE.Raycaster(); wraw.M = M.filter(o => o.visible && !/pave|rail/.test(o.name));
      wraw.cell = window.__game?.A.opening?.pedestrianWallCells(wraw.M, WX0, WX1, 8, 8.9, 449.2, 471.2); }
    const rc = wraw.rc, o = new THREE.Vector3(), d = new THREE.Vector3(0, 0, 1);
    for (let k = 0; k < 30 && wj <= WX1 - WX0; k++, wj++) { let z = 470; for (const y of [8.0, 8.9]) { o.set(WX0 + wj, y, 449.2); rc.set(o, d); rc.far = 22; const h = rc.intersectObjects(wraw.cell ? wraw.cell(WX0 + wj) : wraw.M, false)[0]; if (h) z = Math.min(z, h.point.z); } wraw[wj] = z; }
    if (wj <= WX1 - WX0) return; const n = wraw.length; wall = new Float32Array(n); for (let i = 0; i < n; i++) { let m = 1e9; for (let j = Math.max(0, i - 12); j <= Math.min(n - 1, i + 12); j++) m = Math.min(m, wraw[j] + 0.6 * Math.max(0, Math.abs(j - i) - 1)); wall[i] = m - 0.6; }
    for (const sp of spots) if (!sp.hydVisitor && sp.z > 300 && sp.x >= WX0 && sp.x <= WX1) { const zm = wallAt(sp.x) - 0.15; if (sp.z > zm) sp.z = Math.max(449.5, zm); }
    for (const [i, b] of live) if (i >= 10000) { const sp = spots[i - 10000]; b.grp.position.x = sp.x; b.grp.position.z = sp.z; }
    api.wall = wall; wraw = null; };
  // Trace a walker's lane past the facade and the bollards together. Bound the
  // gradient in both directions so the detour starts before the contact chord.
  function frontLane(p) {
    if(p.laneStatics!==obStatics || p.laneWall!==wall || !p.lane) {
      const samples=new Float32Array((WX1-WX0)*2+1);
      for(let i=0;i<samples.length;i++) {
        const x=WX0+i*.5;
        let z=Math.min(p.wz,wallAt(x));
        const obs=obG.get(Math.floor(x/10)+','+Math.floor(z/10))||[];
        for(const [ox,oz,r,bottom,top] of obs) {
          const radius=r+.4;
          if(bottom>p.wy+1.77 || top<p.wy+.32 || Math.abs(ox-x)>radius+.5)continue;
          if(z>=oz-radius && z<=oz+radius+.1)z=oz-radius-.12;
        }
        samples[i]=z;
      }
      for(let i=1;i<samples.length;i++)samples[i]=Math.min(samples[i],samples[i-1]+.34);
      for(let i=samples.length-2;i>=0;i--)samples[i]=Math.min(samples[i],samples[i+1]+.34);
      p.lane=samples;p.laneStatics=obStatics;p.laneWall=wall;
    }
    const u=Math.max(0,Math.min(p.lane.length-1,(p.wx-WX0)*2)),i=Math.floor(u);
    return p.lane[i]+(p.lane[Math.min(i+1,p.lane.length-1)]-p.lane[i])*(u-i);
  }
  function visibility(body,alpha) {
    body.alpha=alpha;
    for(const mat of body.own){
      mat.opacity=alpha;
      const blending=alpha<1 || !!mat.userData.alwaysTransparent;
      if(mat.transparent!==blending){mat.transparent=blending;mat.needsUpdate=true;}
    }
  }
  const cand = []; let frame = 0;
  let wasOff = false;
  api.update = () => { obBuild(); carUpd(); if (!wall) wallBuild(); if (!all) all = street.walkers.concat(extra); const W = all, w0 = street.walkers[0]; if (extra.length && w0 && w0.wd !== undefined) moveExtra((w0.wd - w0.i0 * 2) / w0.v);
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z; frame++;
    if (frame % 6 === 1 || api.off !== wasOff) { wasOff = api.off;      // 隔几帧重新挑一次：离镜头最近的那些人上场，走远了的下场
      // Inside the covered streets and behind the upper parapet, lower-level crowds are occluded.
      const level = crowdFloor?.();
      const density = window.__adapt?.density || 1;
      api.max = Math.ceil(MAX*density);
      cand.length = 0;
      if (level == null) for (let i = 0; i < W.length; i++) { const p = W[i]; if (p.wx === undefined) continue; const d2 = (p.wx - cx) ** 2 + (p.wz - cz) ** 2 + ((p.wy - cy) * 2) ** 2; if (d2 < FAR * FAR) cand.push([d2, i]); }
      for (let j = 0; j < spots.length; j++) { const p = spots[j]; if ((density < 1 && p.thinOnLowDensity) || (level != null && Math.abs(p.y - level) > 5)) continue; const d2 = (p.x - cx) ** 2 + (p.z - cz) ** 2 + ((p.y - cy) * 2) ** 2; if (d2 < 150 * 150) cand.push([d2 * 0.36, 10000 + j]); }      // 站着的那堆人是景点的一部分：远一点也画，名额先给他们
      // Keep an incumbent until the newcomer is appreciably nearer.
      const rank=c=>c[0]*(live.has(c[1]) ? .76 : 1);
      cand.sort((a,b)=>rank(a)-rank(b)); const keep = new Set();
      if (!api.off) for (let k = 0; k < cand.length && keep.size < api.max; k++) { const [d2, i] = cand[k]; if (live.has(i) || d2 < NEAR * NEAR) keep.add(i); }
      for(const [i,b] of live)b.retiring=!keep.has(i);
      for (const i of keep) if (live.size<api.max && !live.has(i)) { const sp = i >= 10000 ? spots[i - 10000] : null, b = get(kinds[((sp ? sp.k : i) * 7 + 3) % kinds.length]); b.grp.visible = true; b.fresh = true; b.retiring=false; visibility(b,frame===1?1:0); live.set(i, b);
        const outfits=['b','b2','b3'].map(n=>A2['t_'+b.kd.id+'_'+n]).filter(Boolean);
        for(const m of b.own) if(/body/i.test(m.name) && outfits.length)
          m.emissiveMap=m.map=outfits[Math.floor(i/kinds.length)%outfits.length];
        b.previousIdle?.stop(); b.previousIdle=null; b.vs=b.side=b.sx=b.sz=b.carSide=0;
        if (b.idle) { b.idle.stop(); b.idle = null; } if (b.phone) b.phone.visible = false; b.bl.visible = !!sp || i >= street.walkers.length;      /* 走路的人脚下的影子是 street.js 画的 */
        if (sp) { b.walk.stop(); b.grp.position.set(sp.x, sp.y, sp.z); b.grp.rotation.y = sp.yaw; b.grp.scale.setScalar(sp.h); }
        else { const rn = W[i].run && (runs[b.kd.g] || runs.m || runs.f); if (rn) { b.walk.stop(); b.idle = b.mixer.clipAction(rn.clip); b.idle.setLoop(THREE.LoopRepeat, Infinity); b.idle.reset().setEffectiveWeight(1).play(); b.st = rn.stride; b.du = rn.dur; } else { b.walk.play(); b.st = b.kd.stride; b.du = b.kd.dur; } W[i].body = true; } }
      api.shown = live.size; }
    /* 站着的人的小动作、让路的快慢都按游戏里的时间走（从第一个行人走了多远倒推出来），不按墙上的钟：逐帧渲染的时候（tools/cine.mjs）一帧要算好几秒，按钟走人会抽风；游戏暂停的时候人也跟着停 */
    const now = w0 && w0.wd !== undefined ? (w0.wd - w0.i0 * 2) / w0.v : performance.now() / 1000, dts = Math.min(0.1, Math.max(0, now - lastNow)); lastNow = now;
    const shade = (b, d2) => { b.far = d2 > 25 * 25; const on = !low && d2 < 32 * 32; if (on !== b.sh) { b.sh = on; for (const m of b.meshes) m.castShadow = on; } };      // 三十米外的人不进影子图（影子图一格十几厘米，远处的人影本来也看不见）
    for (const [i, b] of live) {
      api.restoreOverlay(b);
      const q=b.grp.position;
      const atEye=eyeOnFoot?.() && Math.hypot(q.x-cx,q.z-cz,Math.max(q.y-cy,cy-q.y-1.75,0))<.45;
      const goal=b.retiring || atEye || street.borrow?.obscures(b.grp.position)?0:1;
      if(b.alpha!==goal && dts>0)visibility(b,b.alpha+Math.sign(goal-b.alpha)*Math.min(Math.abs(goal-b.alpha),dts/(b.retiring ? .3 : .2)));
      if(b.retiring && b.alpha===0){
        b.grp.visible=false;b.kd.pool.push(b);live.delete(i);
        if(i<10000){W[i].body=false;W[i].x=undefined;W[i].dx=W[i].dz=0;}
        continue;
      }
      // The phone and the ground shadow are separate meshes with shared
      // materials. Hide their parent when a spectator has fully faded out.
      b.grp.visible=b.alpha>.001;
      if(b.filmed){
        for(const [bone,pose] of b.filmBase)bone.quaternion.copy(pose);
        b.filmed=false;
      }
      if (i >= 10000) { const sp = spots[i - 10000], d2 = (sp.x - cx) ** 2 + (sp.z - cz) ** 2; shade(b, d2); standPose(b,sp,now,idles[b.kd.g].length?idles[b.kd.g]:idles.m.concat(idles.f)); if (sp.film) film(b, sp, now); light(b, sp.x, sp.z); continue; }
      const p = W[i], initial=b.fresh;
      /* 迎面碰上、或者走到站着的人跟前：往旁边让半步（只挪画出来的位置，慢慢挪过去、慢慢回来），不从别人身上穿过去 */
      { let tgt = (p.pp && p.bump) || 0; const sy = Math.sin(p.wyaw), cyw = Math.cos(p.wyaw); for (const [j, o] of live) { if (j === i) continue; const q = j >= 10000 ? spots[j - 10000] : W[j], qx = j >= 10000 ? q.x : q.wx + (o.sx || 0), qz = j >= 10000 ? q.z : q.wz + (o.sz || 0), dx = qx - p.wx, dz = qz - p.wz, d2 = dx * dx + dz * dz; if (d2 > 2.6 || Math.abs((j >= 10000 ? q.y - 0.17 : q.wy) - p.wy) > 1) continue;
          const f = dx * sy + dz * cyw, l = dx * cyw - dz * sy; if (f < -0.4 || Math.abs(l) > 0.85) continue; tgt -= (l > 0.02 ? 1 : l < -0.02 ? -1 : (i < j ? 1 : -1)) * (0.85 - Math.abs(l)) * (j >= 10000 ? 1 : 0.6); }
        if (p.okIn === undefined) band(p); const inS = -Math.sign(p.off || 1) * (p.wdir || 1), wR = Math.min(0.8, inS > 0 ? p.okIn : p.okOut), wL = Math.min(0.8, inS < 0 ? p.okIn : p.okOut);
        const side0 = b.fresh ? null : (b.side || 0), want = Math.max(-wL, Math.min(wR, tgt)), ob = obSide(p, b, want), dodge = ob !== want;      // 有东西挡着先绕东西
        if (b.fresh) { b.fresh = false; b.side = ob; for (const t of obNear) if (b.side > t[0] && b.side < t[1]) b.side = b.side - t[0] < t[1] - b.side ? t[0] : t[1]; }      // 刚换上场的人（身体是从池子里拿的，上一个人的站位不能带过来）：直接站到该站的位置，不从障碍里慢慢挪出来
        else { const mx = 1.15 * dts; b.side = (b.side || 0) + Math.max(-mx, Math.min(mx, (ob - (b.side || 0)) * Math.min(1, dts * (dodge ? 3.6 : 2.2)))); }      // 往旁边挪最快每秒 1.15 米（比走路慢一点），不横着闪
        for (const t of obNear) if (b.side > t[0] && b.side < t[1]) { const to = b.side - t[0] < t[1] - b.side ? t[0] : t[1]; b.side += (to - b.side) * Math.min(1, dts * 12);
          if (b.side > t[2] && b.side < t[3]) b.side = to === t[0] ? t[2] : t[3];
        }      // 兜底：东西已经在身边了、人还在它占的那一段里（刚出现、或者路拐了弯），快一点挪出来
        // 西平台搬迁后原东侧坡道上有更多走动的人可见。预测转向仍平滑；
        // 与杆子等已经接触时，把身体推出所有重叠的禁入区间。
        if (T.westDeck && p.rd === T.ROADS[1] && obNear.some(([lo, hi]) => b.side > lo && b.side < hi)) {
          obNear.sort((a, b) => a[0] - b[0]);
          let [lo, hi] = obNear[0];
          for (let j = 1; j <= obNear.length; j++) {
            const next = obNear[j];
            if (next && next[0] <= hi) { hi = Math.max(hi, next[1]); continue; }
            if (b.side > lo && b.side < hi) {
              b.side = b.side - lo < hi - b.side ? lo : hi;
              break;
            }
            if (next) [lo, hi] = next;
          }
        }
        /* 11/25：玩家的车开近时，绕东西踩进车行道的人退回路沿以内 */
        { const c = carAt ? carAt() : null; if (p.rd.name && c && (c.x - p.wx) ** 2 + (c.z - p.wz) ** 2 < 3600 && Math.abs(c.y - p.wy) < 4) { const lim = inS > 0 ? Math.min(b.side, p.okIn) : Math.max(b.side, -p.okIn), mx = 2.2 * dts; b.side += Math.max(-mx, Math.min(mx, lim - b.side)); } }      /* 玩家的车开到六十米以内：站到车道上去绕东西的人退回路沿里面（每秒 2.2 米，是走回去不是闪回去）；车不在跟前照旧绕 */
        if (wall && !p.rd.name && p.wx > WX0 - 2 && p.wx < WX1 + 2) {
          const sn = -sy;
          if (Math.abs(sn) > 0.5) {
            const wallSide = (frontLane(p) - p.wz) / sn;
            b.side = sn > 0 ? Math.min(b.side, wallSide) : Math.max(b.side, wallSide);
            // 墙面把行人推出原路线时，按实际落脚点检查路桩。从墙向步道一侧退出重叠区。
            const x = p.wx + cyw * b.side, z = p.wz + sn * b.side;
            const nearby = obG.get(Math.floor(x / 10) + ',' + Math.floor(z / 10));
            if (nearby) {
              const foot = p.wy + 0.17, intervals = [];
              for (const [ox, oz, radius, bottom, top] of nearby) {
                if (bottom > foot + 1.6 || top < foot + 0.15) continue;
                const dx = ox - p.wx, dz = oz - p.wz;
                const along = dx * sy + dz * cyw, reach = radius + 0.24;
                if (Math.abs(along) >= reach) continue;
                const side = dx * cyw + dz * sn, half = Math.sqrt(reach * reach - along * along);
                intervals.push([side - half, side + half]);
              }
              intervals.sort((a, c) => sn > 0 ? c[1] - a[1] : a[0] - c[0]);
              for (const [lo, hi] of intervals) {
                if (lo < b.side && b.side < hi) b.side = sn > 0 ? lo : hi;
              }
            }
          }
        }
        // The street offset already includes the motorist's avoidance request.
        // Share the lateral speed budget with local separation during that move.
        const carSide=(p.dodge||0)*(p.wdir||1);
        const carDelta=initial?0:carSide-(b.carSide||0);
        if(carSide)b.side=pavementRefuge(p,b.side);
        if(!initial && (carSide || carDelta) && dts>0){
          const lateral=b.side-side0+carDelta,limit=1.2*dts;
          b.side=side0+Math.max(-limit,Math.min(limit,lateral))-carDelta;
        }
        b.carSide=carSide;
        { const vs = side0 === null || dts <= 0 ? 0 : (b.side - side0 + carDelta) / dts; b.vs = side0 === null ? 0 : (b.vs || 0) + (vs - (b.vs || 0)) * Math.min(1, dts * 6); }      // 往旁边挪得多快（身子朝走的方向偏，挪完就摆正；以前按挪了多远偏，绕开东西以后身子一直歪着）
        b.sx = Math.cos(p.wyaw) * b.side; b.sz = -Math.sin(p.wyaw) * b.side; }
      p.dx = b.sx; p.dz = b.sz;      /* 画出来的位置比逻辑位置挪了多少：js/drive.js 给车刹车、tools/ped_test.mjs 量距离都加上它 */
      b.grp.position.set(p.wx + b.sx, p.wy + 0.17, p.wz + b.sz);
      if(p.pp){p.pp[0]=b.grp.position.x;p.pp[1]=b.grp.position.z;p.pp[2]=p.wy;}
      const targetYaw=p.wyaw+Math.atan2(b.vs||0,p.v||1.2);
      const diff=Math.atan2(Math.sin(targetYaw-b.grp.rotation.y),Math.cos(targetYaw-b.grp.rotation.y));
      b.grp.rotation.y=initial ? targetYaw : b.grp.rotation.y+Math.max(-Math.PI*dts,Math.min(Math.PI*dts,diff*(1-Math.exp(-10*dts)))); const sc = (p.h || 1) * 0.97; b.grp.scale.setScalar(sc);
      const d2 = (p.wx - cx) ** 2 + (p.wz - cz) ** 2; shade(b, d2);
      b.mixer.setTime(((p.wd / ((b.st || b.kd.stride) * sc)) % 1) * (b.du || b.kd.dur));
      light(b, p.wx, p.wz); } api.shown=live.size; };
  api.restoreOverlay=b=>{
    if(!b?.overlayActive)return;
    for(const [bone,q] of b.overlay)bone.quaternion.copy(q);
    b.overlayActive=false;
  };
  api.saveOverlay=b=>{
    if(!b || b.overlayActive)return;
    if(!b.overlay){b.overlay=[];b.root.traverse(o=>{if(o.isBone)b.overlay.push([o,o.quaternion.clone()]);});}
    for(const [bone,q] of b.overlay)q.copy(bone.quaternion);
    b.overlayActive=true;
  };
  api.actorPhone=(b,now)=>film(b,{yaw:b.grp.rotation.y,t0:0,k:0,film:1},now%3+12);
  api.releaseActor=b=>{
    if(!b)return;
    api.restoreOverlay(b);b.mixer.stopAllAction();b.previousIdle=b.idle=null;
    b.grp.visible=false;b.kd.pool.push(b);
  };
  api.actor=(gender,index,pose='idle')=>{
    const models=kinds.filter(k=>k.g===gender),kd=models[index%models.length]||kinds[0],b=get(kd);
    b.mixer.stopAllAction();b.previousIdle=b.idle=null;b.grp.visible=true;
    b.grp.scale.setScalar(1);visibility(b,1);b.bl.visible=true;
    b.stance={want:pose,t0:index*.73,k:index};
    if(b.phone)b.phone.visible=false;
    return b;
  };
  api.actorPose=(b,now)=>{
    api.restoreOverlay(b);
    if(b.filmed){for(const [bone,pose] of b.filmBase)bone.quaternion.copy(pose);b.filmed=false;}
    standPose(b,b.stance,now,idles[b.kd.g]);
    light(b,b.grp.position.x,b.grp.position.z);api.saveOverlay(b);
  };
  api.actorFade=visibility;
  api.reactionPose=(b,state,time,weight)=>{
    if(state.rider){api.actorPose(b,time);return;}
    const motion=b.walk.isRunning()?b.walk:b.idle;
    if(!motion)return;
    motion.setEffectiveWeight(1-weight);
    const clip=idles[b.kd.g].find(c=>c.name==='idle')||idles[b.kd.g][0];
    if(!clip)return;
    const action=b.mixer.clipAction(clip);
    if(weight>0){action.play().setEffectiveWeight(weight);sampleIdle(action,time);}
    else if(action!==motion)action.stop();
    b.mixer.update(0);
  };
  return api;
}
