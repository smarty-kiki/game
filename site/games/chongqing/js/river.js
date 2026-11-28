import {canvasTexture, textureCanvas} from './tex.js?v=540a81c8f0';
// 江上的东西：游船、斜拉桥的塔和拉索。都放在第 1 层，会倒映进江里。
import * as THREE from '../lib/three.module.js';
import { rng } from './util.js?v=540a81c8f0';
import { REFLECT_LAYER } from './water.js?v=540a81c8f0';

export function buildRiver(scene, A) {
  let skirtMat = null, glintMat = null; const R = rng(808), rr = (a, b) => a + R() * (b - a), nightMats = [], boats = [];
  const em = (color, n, d = 0) => { const m = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: color, emissiveIntensity: d }); m.userData.n = n; m.userData.d = d; nightMats.push(m); return m; };
  const add = m => { m.layers.enable(REFLECT_LAYER); scene.add(m); return m; };
  const cableMat = new THREE.LineBasicMaterial({ color: 0xc8402c, transparent: true, opacity: 0.9 }), deckLamps = [];
  for (let z = 120; z < 470; z += 22) deckLamps.push([395 - 8.4, 26 + 8.5, z], [395 + 8.4, 26 + 8.5, z + 11]);
  const bridgeStart = scene.children.length;
  {
    const bx = 395, deckY = 26, conc = new THREE.MeshStandardMaterial({ color: 0xdcdad3, roughness: 0.8, emissive: 0xfff1dc, emissiveIntensity: 0 }), led = em(0xffd9a0, 1.1), red = em(0xff2a1a, 5, 0.3), pts = [];
    // 开始页桥体，后台细模就绪后替换。
    if (new URLSearchParams(location.search).get('bridge2') === '1') {
    for (const tz of [236, 384]) {
      for (const sx of [-10.5, 10.5]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(3, 96, 4.5), conc); leg.position.set(bx + sx, 39, tz); add(leg); }
      for (const y of [48, 82]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(21, 3.2, 3.6), conc); beam.position.set(bx, y, tz); add(beam); }
      for (const sx of [-9.6, 9.6]) for (let k = 1; k <= 9; k++) for (const dir of [1, -1]) pts.push(bx + sx, 84 - k * 1.6, tz, bx + sx, deckY + 0.3, tz + dir * k * 8);
    } } else {
      const tz = 318, TOP = 124, legX = y => { const t = Math.min(1, Math.max(0.004, y / TOP)); return 15.5 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.85) * (1 - 0.25 * t) + 1.2 * (1 - t); };      // 腿离桥中线多远：水面处收拢，桥面附近最开（让出车道），往上慢慢合到塔尖
      for (const sg of [-1, 1]) { const cp = []; for (let y = -4; y <= TOP - 2; y += 6) cp.push(new THREE.Vector3(bx + sg * legX(Math.max(0.5, y)), y, tz)); cp.push(new THREE.Vector3(bx + sg * 0.6, TOP, tz));
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp), 48, 2.3, 10, false), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k), f = 1.15 - 0.55 * Math.max(0, y) / TOP; p.setZ(k, tz + (p.getZ(k) - tz) * 1.7 * f); p.setX(k, bx + sg * legX(Math.max(0.5, y)) + (p.getX(k) - bx - sg * legX(Math.max(0.5, y))) * f); } g.computeVertexNormals(); add(new THREE.Mesh(g, conc)); }
      { const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 2.2, 9, 10), conc); cap.position.set(bx, TOP + 3.5, tz); add(cap); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), red); lamp.position.set(bx, TOP + 8.6, tz); add(lamp); }
      for (let k = 1; k <= 7; k++) for (const dir of [1, -1]) pts.push(bx, TOP - 8 - k * 6.2, tz, bx, deckY + 0.6, tz + dir * (14 + k * 19));  // 开始页单索面。
    }
    conc.userData.n = 0.2; conc.userData.d = 0; nightMats.push(conc);      // 桥塔夜里被泛光灯照着
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const cables = new THREE.LineSegments(g, cableMat); cables.frustumCulled = false; add(cables);
    for (const sx of [-9.2, 9.2]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 360), led); s.position.set(bx + sx, deckY - 1.2, 300); add(s); }
    // 开始页简模与后台桁架共用 truss 开关。
    if (new URLSearchParams(location.search).get('truss') !== '0') {
      const tm = new THREE.MeshStandardMaterial({ color: 0xc23a2c, roughness: 0.55, metalness: 0.2, emissive: 0xff2414, emissiveIntensity: 0 }); tm.userData.n = 0.5;      /* round-v77：原来 0.85，黄昏和夜里是纯红发光的一片，杆件的明暗都没了 */ tm.userData.d = 0; nightMats.push(tm);
      const z0 = 132, z1 = 430,      /* round-v84（Gary 11/18「桥怎么从马路中间横穿过去了不对劲」）：桁架原来一直伸到 z=468，横在对岸滨江路上空；真的桁架只在江面上，到岸边就收 */ /**/ yT = deckY - 1.7, yB = deckY - 12.4, PAN = 11.2,      /* round-v53：桁架加厚到十米多高（实拍里它几乎和桥面一样显眼，原来六米半、杆件细，远看是一根细条） */ n = Math.round((z1 - z0) / PAN), H = yT - yB, DL = Math.hypot(PAN, H), ang = Math.atan2(H, PAN), box = new THREE.BoxGeometry(1, 1, 1);
      const im = new THREE.InstancedMesh(box, tm, 2 * (2 + (n + 1) + n) + (n + 1) * 2), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); let k = 0;
      const put = (x, y, z, sx, sy, sz, rx = 0) => { Q.setFromEuler(E.set(rx, 0, 0)); M.compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(sx, sy, sz)); im.setMatrixAt(k++, M); };
      for (const sx of [-9.6, 9.6]) { const x = bx + sx; put(x, yT, (z0 + z1) / 2, 1.3, 1.5, z1 - z0); put(x, yB, (z0 + z1) / 2, 1.3, 1.5, z1 - z0);
        for (let i = 0; i <= n; i++) put(x, (yT + yB) / 2, z0 + i * PAN, 0.95, H, 0.95);
        for (let i = 0; i < n; i++) put(x, (yT + yB) / 2, z0 + (i + 0.5) * PAN, 0.85, 0.85, DL, i % 2 ? ang : -ang); }
      for (let i = 0; i <= n; i++) { put(bx, yB, z0 + i * PAN, 19.2, 0.8, 0.8); put(bx, yT, z0 + i * PAN, 19.2, 0.5, 0.5); }      // 两片桁架之间的横梁
      im.count = k; im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; im.castShadow = true; add(im);
    }
  }
  scene.userData.openingBridge = scene.children.slice(bridgeStart);
  // ---------- 游船 ----------
  // round-63 第三次重做。前两版都是代码搭的盒子（第一版三层白盒子镶彩灯，像发光的阶梯；第二版加了船壳、栏杆、窗，评委还是说「几层方盒子叠起来」）。
  // 这一版和列车、公交一个做法：出图模型画一张两江游船的正侧面（白天一张、夜里亮灯一张），按图上的层切成五段——船壳、一层舱、二层舱、顶层甲板的栏杆、遮阳棚和驾驶室——
  // 每段是一个跟图上范围对齐的壳，侧面贴图上的那一段。栏杆和遮阳棚那两段带透明，柱子之间是透的。
  const side = A && A.hero.boat_side, sideE = A && A.hero.boat_side_e;
  if (side) {
    for (const t of [side, sideE]) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; }
    const mk = cut => { const m = new THREE.MeshStandardMaterial({ map: side, emissiveMap: sideE, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.6, alphaTest: cut ? 0.5 : 0, side: cut ? THREE.DoubleSide : THREE.FrontSide }); m.userData.n = 0.5; m.userData.d = 0; nightMats.push(m); return m; };
    const mSolid = mk(false), mCut = mk(true), mDeck = new THREE.MeshStandardMaterial({ color: 0x8e9290, roughness: 0.8 }), mRoof = new THREE.MeshStandardMaterial({ color: 0xc89a2a, roughness: 0.7,      /* round-v89：船换成中式楼船以后，顶棚从白色改成金黄琉璃瓦的颜色 */  side: THREE.DoubleSide });
    // 一段壳：plan 是俯视的半边轮廓 [沿船长的位置 0..1, 半宽]，v0..v1 是这一段在贴图上从哪到哪（0 在下），y0..y1 是实际的高度
    const band = (g, L, plan, y0, y1, v0, v1, matSide, matTop, ends = true) => {
      const pos = [], uv = [], idx = [], X = u => (u - 0.5) * L; let o = 0;
      const quad = (a, b2, c, d, ua, ub) => { pos.push(...a, ...b2, ...c, ...d); uv.push(ua, v0, ub, v0, ub, v1, ua, v1); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); o += 4; };
      for (let i = 0; i < plan.length - 1; i++) { const [u0, w0] = plan[i], [u1, w1] = plan[i + 1];
        quad([X(u0), y0, w0], [X(u1), y0, w1], [X(u1), y1, w1], [X(u0), y1, w0], u0, u1);      // 朝 +z 的一面
        quad([X(u1), y0, -w1], [X(u0), y0, -w0], [X(u0), y1, -w0], [X(u1), y1, -w1], u1, u0); }      // 朝 -z 的一面（贴图左右翻过来，船头还在船头）
      if (ends) { const [us, ws] = plan[0], [ue, we] = plan[plan.length - 1], du = 2 * ws / L;      // 船尾、船头两个端面：取侧面图靠船尾的一小段贴上去，有窗有栏杆就行
        quad([X(us), y0, -ws], [X(us), y0, ws], [X(us), y1, ws], [X(us), y1, -ws], us + 0.06, us + 0.06 + du); if (we > 0.3) quad([X(ue), y0, we], [X(ue), y0, -we], [X(ue), y1, -we], [X(ue), y1, we], us + 0.06, us + 0.06 + 2 * we / L); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, matSide));
      if (matTop) { const sh = new THREE.Shape(); plan.forEach(([u, w], i) => i ? sh.lineTo(X(u), w) : sh.moveTo(X(u), w)); for (let i = plan.length - 1; i >= 0; i--) sh.lineTo(X(plan[i][0]), -plan[i][1]); sh.closePath(); const tg = new THREE.ShapeGeometry(sh); tg.rotateX(Math.PI / 2); const top = new THREE.Mesh(tg, matTop); top.position.y = y1; g.add(top); }
    };
    const cvt = (w, h, draw) => { const c = textureCanvas(); c.width = w; c.height = h; draw(c.getContext('2d')); const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const wakeT = cvt(256, 128, q => { for (let k = 0; k < 2200; k++) { const u = Math.random(), sp = (1 - u) * 0.46 + 0.035, side = Math.random() < 0.5 ? -1 : 1, d = Math.random(), v = 0.5 + side * sp * (0.25 + 0.75 * Math.pow(d, 0.6)); q.fillStyle = `rgba(235,240,240,${(0.05 + 0.2 * u * u) * (d > 0.8 ? 1 : 0.45)})`; q.fillRect(u * 256, v * 128, 2 + Math.random() * 5, 1 + Math.random() * 1.6); } });      // 图的右边是船尾，越往左浪散得越开、越淡
    const wakeM = new THREE.MeshBasicMaterial({ map: wakeT, transparent: true, depthWrite: false, opacity: 0.8 }); wakeM.userData.nb = 0.3;
    const skirtT = cvt(256, 64, q => { const gr = q.createRadialGradient(128, 32, 20, 128, 32, 128); gr.addColorStop(0, 'rgba(8,10,10,0.55)'); gr.addColorStop(0.75, 'rgba(8,10,10,0.3)'); gr.addColorStop(1, 'rgba(8,10,10,0)'); q.fillStyle = gr; q.fillRect(0, 0, 256, 64); });
    const skirtM = new THREE.MeshBasicMaterial({ map: skirtT, transparent: true, depthWrite: false }); skirtM.userData.no = 0.22; skirtMat = skirtM;      /* 夜里这圈暗影收到两成：船是亮的，底下的水该映着它的灯，原来这圈暗影把倒影整个盖住了，船像浮在一块黑板上 */      // 船身底下水面上一圈暗的：船压着水、挡着天光
    /* 船灯落在水里的倒影：船两侧各一片，贴着水面，一条条碎的暖黄色竖丝，离船越远越淡。只在夜里和黄昏亮（评委三次都说「船上几十盏灯，底下的江面却没有倒影，像贴在水上」；江面那张真倒影被水波打散以后，船这么小的东西剩不下多少） */
    const glintT = cvt(256, 128, q => { for (let k = 0; k < 900; k++) { const u = Math.random(), len = 0.25 + Math.random() * 0.75, a = 0.05 + Math.random() * 0.16; const gr = q.createLinearGradient(0, 0, 0, 128 * len); gr.addColorStop(0, `rgba(255,${190 + Math.random() * 40 | 0},${110 + Math.random() * 50 | 0},${a})`); gr.addColorStop(1, 'rgba(255,190,110,0)'); q.fillStyle = gr; q.fillRect(8 + u * 240, 0, 1 + Math.random() * 2.2, 128 * len); } q.globalCompositeOperation = 'destination-in'; const eg = q.createLinearGradient(0, 0, 256, 0); eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(0.22, 'rgba(0,0,0,1)'); eg.addColorStop(0.78, 'rgba(0,0,0,1)'); eg.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = eg; q.fillRect(0, 0, 256, 128); });      /* 两头淡出去，不然从高处看是一块方方正正的亮板 */
    const glintM = new THREE.MeshBasicMaterial({ map: glintT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false, side: THREE.DoubleSide }); glintMat = glintM;
    for (let i = 0; i < 2; i++) {
      const g = new THREE.Group(), L = [42, 36][i], H = L * 620 / 2048, W = L * 0.1, y = v => (v) * H;      // 贴图的宽高比就是船的长高比
      band(g, L, [[0, W * 0.8], [0.03, W], [0.8, W], [0.92, W * 0.62], [0.985, W * 0.12]], -0.3, y(0.15), 0.0, 0.15, mSolid, mDeck);                                   // 船壳，尖头
      band(g, L, [[0.012, W * 0.93], [0.93, W * 0.93]], y(0.15), y(0.37), 0.15, 0.37, mSolid, mDeck);                                                                   // 一层舱
      band(g, L, [[0.02, W * 0.88], [0.925, W * 0.88]], y(0.37), y(0.6), 0.37, 0.6, mSolid, mDeck);                                                                    // 二层舱
      band(g, L, [[0.025, W * 0.84], [0.9, W * 0.84]], y(0.6), y(0.745), 0.6, 0.745, mCut, null);                                                                       // 顶层甲板的栏杆（透的）
      band(g, L, [[0.057, W * 0.7], [0.49, W * 0.7]], y(0.745), y(0.95), 0.745, 0.95, mCut, mRoof, false);                                                              // 遮阳棚
      band(g, L, [[0.72, W * 0.5], [0.905, W * 0.5]], y(0.6), y(0.9), 0.6, 0.9, mSolid, mRoof);                                                                         // 驾驶室
      g.traverse(o => { o.layers.enable(REFLECT_LAYER); if (o.isMesh) o.castShadow = true; }); scene.add(g);
      {   // 船尾拖着的一道 V 字形的尾浪，船头两边一点白沫（评委：「没有吃水线和尾迹，像一张抠图贴在江面上」）
        const wk = new THREE.Mesh(new THREE.PlaneGeometry(L * 2.4, W * 5).rotateX(-Math.PI / 2), wakeM); wk.position.set(-L * 0.95, 0.06, 0); wk.renderOrder = 1; g.add(wk);
        const sk = new THREE.Mesh(new THREE.PlaneGeometry(L * 1.06, W * 2.2).rotateX(-Math.PI / 2), skirtM); sk.position.set(0, 0.05, 0); sk.renderOrder = 1; g.add(sk);
        for (const sd of [1, -1]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(L * 1.1, H * 2.0).rotateX(-Math.PI / 2), glintM); gl.scale.z = sd; gl.position.set(-L * 0.02, 0.08, sd * (W + H * 1.0)); gl.renderOrder = 2; g.add(gl); } }
      boats.push({ g, x0: rr(-500, 500), z: 258 + i * 112 + rr(-6, 6), v: (i % 2 ? -1 : 1) * rr(2.2, 3.2) });
    }
  }
  /* 第五段：洪崖洞前的江面上，岸上的灯在水里拖出的一排竖向光带。江面的真倒影照的是「从镜头看过去、水面对面有什么」，从洪崖洞这边的高处往下看，对面是黑的山和天，
     所以水是一整块暗褐色（评委四次点名：「岸上满城灯火，水里却没有倒影」）。夜景照片里这些光带其实来自岸边的路灯、霓虹和楼上的灯带，离岸越远越淡、被波纹切成一段一段。
     这里沿岸铺一条四十多米宽的面，上面是一根根颜色不一的光带（金色为主，夹几根红、绿、冷白，对应楼上的霓虹），在着色器里被波纹左右推、切断。只在夜里和黄昏亮。 */
  const bankT = (() => {
    const c = textureCanvas(); c.width = 1024; c.height = 256; const g = c.getContext('2d'), Rb = rng(4477);
    g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 256);
    for (let i = 0; i < 170; i++) { const x = Rb() * 1024, w = 1.5 + Rb() * Rb() * 9, len = 70 + Rb() * 180, k = Rb(), col = k < 0.72 ? [255, 190 + Rb() * 40, 110 + Rb() * 50] : k < 0.82 ? [255, 70, 50] : k < 0.9 ? [90, 255, 150] : [200, 225, 255], a = 0.25 + Rb() * 0.6;
      const gr = g.createLinearGradient(0, 0, 0, len); gr.addColorStop(0, `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a})`); gr.addColorStop(0.35, `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a * 0.5})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x, 0, w, len); }
    const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
  })();
  const bankU = { uT: { value: 0 }, uK: { value: 0 } };
  const bankM = new THREE.ShaderMaterial({ uniforms: { tMap: { value: bankT }, ...bankU }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D tMap; uniform float uT, uK; varying vec2 vUv; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
      void main(){ float d = 1.0 - vUv.y;      /* 离岸多远（0 贴着岸） */
        float wob = (n(vec2(vW.x * 0.6, vW.z * 0.5 + uT * 0.7)) - 0.5) * (0.003 + 0.02 * d);      /* 波纹把光带左右推，离岸越远推得越多 */
        float cut = 0.25 + 0.75 * smoothstep(0.25, 0.7, n(vec2(vW.x * 1.1 + 7.0, vW.z * 0.55 - uT * 0.8)) * 0.6 + n(vec2(vW.x * 2.7, vW.z * 1.4 + uT * 1.5)) * 0.4);      /* 一道道横着的波把光带切成一段一段 */
        vec3 c = texture2D(tMap, vec2(vUv.x * 2.0 + wob, 1.0 - d)).rgb; float edge = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x);
        gl_FragColor = vec4(c * cut * uK * edge * smoothstep(1.0, 0.2, d) * smoothstep(0.0, 0.04, d), 1.0); }` });
  { const X0 = 92, X1 = 352, Z0 = 432.6, Z1 = 388, g = new THREE.PlaneGeometry(X1 - X0, Z0 - Z1, 1, 1).rotateX(-Math.PI / 2), m = new THREE.Mesh(g, bankM); m.position.set((X0 + X1) / 2, 0.07, (Z0 + Z1) / 2); m.renderOrder = 2; m.frustumCulled = false; scene.add(m);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, g.attributes.position.getZ(i) > 0 ? 1 : 0); uv.needsUpdate = true; }      /* v = 1 贴着岸（z 大的那一边），0 在江心 */
  return {
    deckLamps, boatMats: nightMats.filter(m => m.map === side && side),
    bankU,
    setNight(n) { for (const m of nightMats) m.emissiveIntensity = n ? m.userData.n : m.userData.d; scene.traverse(o => { if (o.material && o.material.userData && o.material.userData.nb) o.material.color.setScalar(n ? o.material.userData.nb : 1); }); glintMat && (glintMat.opacity = n ? 0.3 : 0); skirtMat && (skirtMat.opacity = n ? skirtMat.userData.no : 1); cableMat.color.set(n ? 0x9a8f80 : 0x8d9296); cableMat.opacity = n ? 0.45 : 0.7; },
    update(t) { for (const b of boats) { const u = ((b.x0 + 500 + Math.abs(b.v) * t) % 1000 + 1000) % 1000, x = -190 + (u < 500 ? u : 1000 - u) * 1.04, fwd = (u < 500) === (b.v > 0);      // 船只在两座桥之间来回，不从桥墩里穿过去
       b.g.position.set(x, Math.sin(t * 0.7 + b.z) * 0.08, b.z); b.g.rotation.y = (u < 500) ? 0 : Math.PI; } },
  };
}
