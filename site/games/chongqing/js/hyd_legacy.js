// Optional pre-Blender building kits for hyfront=0 or hyfz=460. The default
// roof needs none of their geometry or sign-placement code.
import * as THREE from '../lib/three.module.js';
import { rng } from './util.js?v=540a81c8f0';

  /* round-v25：洪崖洞的楼换成照实拍做的高精度楼。Gary 11/16 21:01：「洪崖洞真的只是远看有点相似，实际上跟实际的建筑差很远」。
     原来整片楼是一种重复开间的深色木楼（Blender 里拼的，贴一张立面图）。实拍（refs/xhs/hongyadong）里是米白墙板配深色木构、灰瓦翘角、石拱底层，一栋栋形状不一样。
     现在：三种楼（临街带石拱的 hyfront、方形多层的 hypav、高塔楼 hytower）是图生 3D 的模型（AI 生成），白天一张贴图、夜里一张发光贴图；
     按旧楼群的 47 个位置（W.hydUnits：[x0, x1, zf, z1, y0, ytop]）一栋栋摆上去，宽的并排摆几栋，高的换塔楼，每栋宽窄高矮按原位置缩放。近处两排用细模，后面几层用低模。
     旧的楼、灯带、灯笼、匾藏起来；台地、步道、崖壁、碰撞都不动。hyd2=0 回旧楼 */
    // 塔楼顶上的大招牌：实拍里最认得出的就是东头塔楼顶那块红字「洪崖洞」（地名）。最高的一座挂「洪崖洞」，另外几座挂编的店名
    // 大招牌：实拍里最认得出的是塔楼正面那块红字「洪崖洞」（地名）。从前面朝楼打一条线，打到哪就立在哪一层檐的前面，不会埋进楼里；其余几座塔挂编的店名
    // 招牌：从前面朝楼打一条线，打到哪就立在哪（不会埋进楼里也不会飘）。最高那座塔楼挂红字「洪崖洞」（地名，实拍里最认得出的那块），另外挑二十来栋挂编的店名

export function makeKit(A2,parts,api,have) {
    const geoOf = k => { let g = null; (A2['m_' + k] || A2['m_' + k.replace(/l$/, '') + 'l']).traverse(o => { if (o.isMesh && !g) g = o.geometry; }); g.computeBoundingBox(); return g; };
    const KIT = {}; for (const k of ['hyfront', 'hypav', 'hytower', 'hyhall', 'hygate']) if (have(k)) { const m = new THREE.MeshStandardMaterial({ map: A2['t_' + k], emissiveMap: A2['t_' + k + '_e'] || null, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.85, metalness: 0 }); m.userData.hy = [A2['t_' + k], A2['t_' + k + '_e'] || null]; (parts.hyd2m ||= []).push(m);      /* 白天：对岸整片背着太阳、又没烘光照，直接照是一片黑。拿白天那张贴图自己发一点光当天光；夜里换成夜景那张（setNight 里换） */
      const gn = geoOf(k), gf = geoOf(k + 'l'), bb = gn.boundingBox; KIT[k] = { m, gn, gf, w: bb.max.x - bb.min.x, h: bb.max.y - bb.min.y, d: bb.max.z - bb.min.z, near: [], far: [] }; }
    return KIT;
}

export function placeUnits(W,KIT,FRONT,HYFZ,ON) {
    const R = rng(86021), put = (k, cx, y, zf, w, h, d, lod) => { const K = KIT[k] || KIT.hyfront; (lod ? K.far : K.near).push([cx, y, zf, w / K.w, h / K.h, d / K.d, K]); };
    const cl = (v, a, b) => Math.max(a, Math.min(b, v)); let hallN = 0; let cut = null;
    for (const [x0, x1, zf, z1, y0, yt] of [...W.hydUnits].sort((a, b) => a[4] - b[4])) { if (FRONT && zf < HYFZ) continue; const w = x1 - x0, h = yt - y0, d = z1 - zf, lod = y0 > (FRONT ? 25 : 12) ? 1 : 0;
      if (cut && y0 > 12 && y0 < 30 && (x0 + x1) / 2 > cut[0] && (x0 + x1) / 2 < cut[1] && zf < cut[3]) continue;      // 原来坐在那块石台顶上的那一栋：石台挖掉了，换成从地面立起来的塔楼
      /* 只有贴着步道的第一排用细模（3 万多面一栋），往上几层人走不到跟前，用七千面的低模 */
      // 每栋尽量按原大小摆（缩放离 1 远了贴图就糊）：高的那几栋中间立一座塔楼，两边剩下的地方再摆矮的
      if (h >= 22 && KIT.hytower) { const T = KIT.hytower, sc = cl(h / T.h, 0.5, 0.95), tw = Math.min(w, T.w * sc), cx = cl((x0 + x1) / 2 + (R() - 0.5) * (w - tw), x0 + tw / 2, x1 - tw / 2); put('hytower', cx, y0, zf, tw, T.h * sc, Math.max(d, T.d * sc * 0.8), lod);
        for (const [a, b] of [[x0, cx - tw / 2], [cx + tw / 2, x1]]) if (b - a > 7) { const k = b - a > 17 ? 'hyfront' : 'hypav', K = KIT[k] || KIT.hyfront, ww = b - a; put(k, (a + b) / 2, y0, zf, cl(ww, K.w * 0.6, K.w * 1.25), K.h * cl(h * 0.55 / K.h, 0.7, 1.2), d, lod); } continue; }
      if (KIT.hygate && y0 < 9 && zf < 453 && w > 14 && w < 24) { const U = KIT.hygate; put('hygate', (x0 + x1) / 2, y0, zf - 1.2, w * 1.08, U.h * cl(h * 1.15 / U.h, 0.7, 1.4), d, lod); if (KIT.hytower && ON('hyfill')) { const T = KIT.hytower; put("hytower", (x0 + x1) / 2, y0, zf + 6, w * 1.32, 36, T.d * 0.8, lod); cut = [x0 - 0.4, x1 + 0.4, zf - 2, z1 + 3]; if (KIT.hypav) for (const sx of [-1, 1]) put('hypav', (x0 + x1) / 2 + sx * (w / 2 + 5.5), y0 + 6, zf + 9, 13, KIT.hypav.h * 1.25, KIT.hypav.d, lod); }      /* 两边再各补一栋，填住挖掉石台以后露出来的黑缝 */      /* round-v37：城墙楼后面那块旧石台又高又秃，城墙楼的上半截像嵌在石头里。后面再立一座塔楼，从正面和两侧把石台挡住 */ continue; }      /* 中间那块光秃的大石墙前面：摆一座带垛口和拱门的城墙楼把它挡住 */
      if (KIT.hyhall && w >= 26 && h < 17 && (hallN++ % 2 === 0)) { const U = KIT.hyhall, n2 = Math.max(1, Math.round(w / U.w)); for (let i = 0; i < n2; i++) put('hyhall', x0 + w / n2 * (i + 0.5), y0, zf, cl(w / n2 * 1.02, U.w * 0.7, U.w * 1.3), U.h * cl(h / U.h, 0.75, 1.3), Math.min(d * 1.05, U.d * 1.3), lod); continue; }
      const wide = w >= 17 || !KIT.hypav, K = wide ? KIT.hyfront : KIT.hypav, n = Math.max(1, Math.round(w / K.w)), ww = w / n;
      for (let i = 0; i < n; i++) { const use = wide && n > 2 && KIT.hypav && i % 3 === 1 ? 'hypav' : wide ? 'hyfront' : 'hypav', U = KIT[use], wx = use === 'hypav' && wide ? Math.min(ww, U.w * 1.2) : ww; put(use, x0 + ww * (i + 0.5), y0, zf + (n > 1 ? (R() - 0.5) * 1.0 : 0), cl(wx * 1.02, U.w * 0.5, U.w * 1.35), U.h * cl(h * (0.92 + R() * 0.16) / U.h, 0.5, 1.4), Math.min(d * 1.05, U.d * 1.3), lod); } }
    return cut;
}

export function hangSigns({W,KIT,scene,parts,all,frameM,rc,pm,Rn,cache,q}) {
      const NAMES = ['江畔茶楼', '崖上人家', '山城老火锅', '码头豆花', '嘉陵茶楼', '吊脚楼客栈', '巴渝人家', '老街小面', '临江阁', '竹枝词酒馆', '渝味坊', '半山茶舍'], COLS = ['#ff3a30', '#ffb030', '#ff3a30', '#ff3a30', '#49a8ff', '#ffb030', '#ff3a30', '#40e08a'];
      const hang = (K, g, [cx, y, zf, sx, sy, sz], text, col, w, fy) => { const bb = g.boundingBox, probe = new THREE.Mesh(g, pm); probe.position.set(cx, y - bb.min.y * sy, zf + bb.max.z * sz); probe.quaternion.copy(q); probe.scale.set(sx, sy, sz); probe.updateMatrixWorld(true);
        const hy = y + K.h * sy * fy; rc.set(new THREE.Vector3(cx, hy, zf - 30), new THREE.Vector3(0, 0, 1)); const hit = rc.intersectObject(probe, false)[0]; if (!hit) return;
        const key = text + col, [t, te, nch] = cache[key] ||= W.hydNeon(text, col), h = w / nch, sm = cache[key].m ||= new THREE.MeshStandardMaterial({ map: t, emissiveMap: te, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.55 }); if (!(parts.hyd2s ||= []).includes(sm)) parts.hyd2s.push(sm);
        const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), [frameM, frameM, frameM, frameM, frameM, sm]); b.position.set(cx, hy, hit.point.z - 0.45); b.castShadow = true; scene.add(b); all.push(b); };
      if (KIT.hytower) { const T = KIT.hytower, tw = [...T.near.map(t => [t, T.gn]), ...T.far.map(t => [t, T.gf])].sort((a, b) => (b[0][1] + b[0][4] * T.h) - (a[0][1] + a[0][4] * T.h)); tw.forEach(([t, g], i) => hang(T, T.gf, t, i ? NAMES[i % NAMES.length] : '洪崖洞', i ? COLS[i % COLS.length] : '#ff3a30', i ? Math.min(T.w * t[3] * 0.6, 10) : 17, i ? 0.7 : 0.8)); }
      for (const k of ['hyfront', 'hypav', 'hyhall']) if (KIT[k]) [...KIT[k].near, ...KIT[k].far].forEach((t, i) => { if (Rn() < 0.3) hang(KIT[k], KIT[k].gf, t, NAMES[Math.floor(Rn() * NAMES.length)], COLS[Math.floor(Rn() * COLS.length)], Math.min(KIT[k].w * t[3] * 0.5, 7.5), 0.6 + Rn() * 0.2); }); 
}
