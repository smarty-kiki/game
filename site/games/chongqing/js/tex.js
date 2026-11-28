// 全部贴图都是代码现画的（canvas），不带任何外部图片。
import * as THREE from '../lib/three.module.js';
import {signSources} from './sign-mips.js?v=540a81c8f0';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
// Draw in the existing design coordinates, then downsample non-lettered GPU textures once.
const canvasText = new WeakSet();
function phoneCanvasScale() {
  const q = new URLSearchParams(location.search);
  return window.__boot?.low && !(q.get('ktx') === '0' && q.get('adapt') === '0') ? 0.5 : 1;
}
export function textureCanvas() {
  const canvas = document.createElement('canvas');
  if (phoneCanvasScale() === 1) return canvas;
  const ctx = canvas.getContext('2d');
  for (const key of ['fillText','strokeText']) {
    const draw = ctx[key];
    ctx[key] = function (...args) { canvasText.add(canvas); return draw.apply(this,args); };
  }
  const drawImage = ctx.drawImage;
  ctx.drawImage = function (source,...args) {
    if (canvasText.has(source)) canvasText.add(canvas);
    return drawImage.call(this,source,...args);
  };
  return canvas;
}
export function canvasTexture(source, preserve = false) {
  const scale = phoneCanvasScale();
  let image = source;
  if (scale < 1 && !preserve && !canvasText.has(source)) {
    image = document.createElement('canvas');
    image.width = Math.max(1,Math.ceil(source.width*scale)); image.height = Math.max(1,Math.ceil(source.height*scale));
    const ctx=image.getContext('2d'); ctx.imageSmoothingQuality='high';
    ctx.drawImage(source,0,0,image.width,image.height);
  }
  const texture = new THREE.CanvasTexture(image);
  if (canvasText.has(source)) signSources.add(texture.source);
  // Small soft masks and glows use a single bilinear sample.
  if (scale < 1 && !canvasText.has(source) && !preserve && Math.max(image.width,image.height) <= 64) {
    texture.generateMipmaps = false; texture.minFilter = THREE.LinearFilter;
  }
  return texture;
}
const cv = (w, h) => { const c = textureCanvas(); c.width = w; c.height = h; return c; };

let _noise;
function noiseCanvas() {
  if (_noise) return _noise;
  const c = cv(256, 256), g = c.getContext('2d'), id = g.createImageData(256, 256), r = rng(7);
  for (let i = 0; i < id.data.length; i += 4) { const v = 90 + r() * 110 | 0; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0); return _noise = c;
}
function grime(g, W, H, r, amt = 0.35) {
  g.save();
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = amt * 0.3;
  g.fillStyle = g.createPattern(noiseCanvas(), 'repeat'); g.fillRect(0, 0, W, H);
  g.globalAlpha = amt * 0.8; g.imageSmoothingEnabled = true;
  g.drawImage(noiseCanvas(), 0, 0, 24, 24, 0, 0, W, H);      // 大块的色差
  g.restore();
}
function streaks(g, W, H, r, n, col = '40,36,30') {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, len = 30 + r() * 220, w = 2 + r() * 10;
    const gr = g.createLinearGradient(0, y, 0, y + len);
    gr.addColorStop(0, `rgba(${col},${0.10 + r() * 0.22})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.fillRect(x, y, w, len);
  }
}
function finish(c, repeat = true) {
  const t = canvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// 住宅楼立面：8 开间 × 8 层一张，返回 {map, emissive}
// style: 0 浅绿白瓷砖塔楼  1 米黄老居民楼（敞阳台、晾衣服）  2 灰水泥旧楼  3 对岸玻璃高层
export function facade(style, seed) {
  const W = 2048, H = 2048, NB = 8, NF = 8, bw = W / NB, fh = H / NF;
  const c = cv(W, H), g = c.getContext('2d'), e = cv(W / 2, H / 2), ge = e.getContext('2d'), r = rng(seed);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, H); ge.scale(0.5, 0.5);
  const base = [[196, 211, 196], [203, 190, 163], [150, 148, 142], [84, 104, 124]][style];
  g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, W, H);
  const floorP = Array.from({ length: NF }, () => { const t = r(); return t < 0.14 ? 0.92 : t < 0.4 ? 0.3 : 0.07; });     // 写字楼常常整层亮或整层黑
  if (style === 0) {  // 瓷砖缝
    g.strokeStyle = 'rgba(120,135,125,0.18)'; g.lineWidth = 1;
    for (let y = 0; y < H; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let x = 0; x < W; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  }
  const glassCols = ['#27323a', '#1f2a2e', '#33424a', '#2a3038', '#3a4a4c', '#20262c'];
  const lit = (x, y, w, h, p) => {
    if (r() > p) return;
    const warm = r() < 0.72, a = 0.55 + r() * 0.45;
    const col = warm ? [255, 196 + r() * 30 | 0, 120 + r() * 40 | 0] : [205, 228, 255];
    const gr = ge.createLinearGradient(x, y, x, y + h);
    gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},${a * 0.55})`);
    ge.fillStyle = gr; ge.fillRect(x, y, w, h);
    ge.fillStyle = 'rgba(0,0,0,0.55)';
    if (r() < 0.5) ge.fillRect(x, y, w * (0.2 + r() * 0.3), h);                 // 窗帘
    if (r() < 0.4) ge.fillRect(x + w * r(), y + h * 0.5, w * 0.2, h * 0.5);      // 家具或人影
    ge.fillStyle = 'rgba(0,0,0,0.8)'; ge.fillRect(x + w / 2 - 2, y, 4, h);
  };
  for (let f = 0; f < NF; f++) for (let b = 0; b < NB; b++) {
    const x = b * bw, y = f * fh;
    if (style === 3) {   // 玻璃幕墙
      g.fillStyle = `hsl(${205 + r() * 12},${22 + r() * 14}%,${24 + r() * 16}%)`; g.fillRect(x + 4, y + 10, bw - 8, fh - 14);
      const gr = g.createLinearGradient(x, y, x + bw, y + fh); gr.addColorStop(0, 'rgba(255,255,255,0.16)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x + 4, y + 10, bw - 8, fh - 14);
      g.fillStyle = '#5c6770'; g.fillRect(x, y, bw, 10); g.fillRect(x, y, 4, fh);
      g.fillStyle = '#3c4650'; g.fillRect(x, y + fh - 60, bw, 60);   // 窗下墙
      for (let k = 0; k < 3; k++) { g.fillStyle = '#56616b'; g.fillRect(x + 4 + (bw - 8) * k / 3 - 2, y + 10, 4, fh - 70); lit(x + 8 + (bw - 8) * k / 3, y + 16, (bw - 8) / 3 - 8, fh - 82, floorP[f]); }
      continue;
    }
    // 楼板线
    g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(x, y + fh - 8, bw, 8);
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(x, y + fh - 12, bw, 4);
    const kind = style === 1 ? (b % 4 < 2 ? 'balc' : 'win') : style === 2 ? (b % 3 === 0 ? 'balc' : 'win') : (b % 4 === 3 ? 'balc' : 'win');
    if (kind === 'win') {
      const ww = bw * (0.42 + r() * 0.06), wh = fh * 0.52, wx = x + (bw - ww) / 2, wy = y + fh * 0.2;
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(wx - 5, wy - 5, ww + 10, wh + 12);      // 窗洞阴影
      g.fillStyle = glassCols[r() * glassCols.length | 0]; g.fillRect(wx, wy, ww, wh);
      const gr = g.createLinearGradient(wx, wy, wx + ww, wy + wh); gr.addColorStop(0, 'rgba(190,210,225,0.30)'); gr.addColorStop(0.6, 'rgba(190,210,225,0)');
      g.fillStyle = gr; g.fillRect(wx, wy, ww, wh);
      if (r() < 0.45) { g.fillStyle = ['rgba(225,215,190,0.75)', 'rgba(170,190,205,0.7)', 'rgba(200,160,150,0.7)'][r() * 3 | 0]; g.fillRect(wx, wy, ww * (0.25 + r() * 0.5), wh); }
      g.strokeStyle = style === 0 ? '#e8ece8' : '#8d8a80'; g.lineWidth = 5; g.strokeRect(wx, wy, ww, wh);
      g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh * 0.3); g.lineTo(wx + ww, wy + wh * 0.3); g.stroke();
      if (r() < 0.35) {  // 防盗网
        g.strokeStyle = 'rgba(70,70,70,0.7)'; g.lineWidth = 2;
        for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(wx - 8 + (ww + 16) * i / 8, wy - 6); g.lineTo(wx - 8 + (ww + 16) * i / 8, wy + wh + 14); g.stroke(); }
        g.strokeRect(wx - 8, wy - 6, ww + 16, wh + 20);
      }
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(wx - 8, wy + wh + 5, ww + 16, 5);          // 窗台影子
      lit(wx + 3, wy + 3, ww - 6, wh - 6, 0.36);
      if (r() < 0.7) {   // 空调外机
        const ax = r() < 0.5 ? wx - 58 : wx + ww + 8, ay = wy + wh - 20 + r() * 30;
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(ax + 4, ay + 6, 52, 38);
        g.fillStyle = '#d9d8d0'; g.fillRect(ax, ay, 50, 34);
        g.fillStyle = '#6b6f70'; g.beginPath(); g.arc(ax + 18, ay + 17, 12, 0, 7); g.fill();
        g.fillStyle = 'rgba(90,60,30,0.35)'; g.fillRect(ax + 6, ay + 34, 5, 40 + r() * 80);    // 锈水痕
      }
      if (r() < 0.25) { g.fillStyle = `hsl(${r() * 360},18%,${50 + r() * 25}%)`; g.fillRect(wx + r() * ww * 0.5, wy + wh + 10, 18 + r() * 22, 26); } // 晾的衣服
    } else {
      const bx = x + 10, by = y + fh * 0.12, bww = bw - 20, bh = fh * 0.78;
      g.fillStyle = '#16191b'; g.fillRect(bx, by, bww, bh);                                   // 阳台洞
      g.fillStyle = glassCols[r() * 6 | 0]; g.fillRect(bx + bww * 0.12, by + bh * 0.1, bww * 0.76, bh * 0.5);
      lit(bx + bww * 0.12, by + bh * 0.1, bww * 0.76, bh * 0.5, 0.4);
      for (let i = 0; i < 5; i++) if (r() < 0.45) { g.fillStyle = `hsl(${r() * 360},${8 + r() * 22}%,${40 + r() * 40}%)`; g.fillRect(bx + 12 + i * (bww - 30) / 5, by + 8, 14 + r() * 14, 26 + r() * 40); } // 晾衣
      g.fillStyle = style === 1 ? '#b9ab8c' : style === 2 ? '#8f8d86' : '#cfd8cf'; g.fillRect(bx - 4, by + bh * 0.62, bww + 8, bh * 0.38 + 4);  // 栏板
      g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(bx - 4, by + bh * 0.62, bww + 8, 6);
      if (r() < 0.5) { g.fillStyle = '#3c5a34'; for (let i = 0; i < 4; i++) g.fillRect(bx + r() * bww * 0.85, by + bh * 0.62 - 14, 26, 16); } // 盆栽
      if (r() < 0.5) { g.fillStyle = '#d9d8d0'; g.fillRect(bx + bww - 60, by + bh * 0.7, 50, 34); g.fillStyle = '#6b6f70'; g.beginPath(); g.arc(bx + bww - 42, by + bh * 0.7 + 17, 12, 0, 7); g.fill(); }
    }
  }
  streaks(g, W, H, r, style === 3 ? 20 : 260, style === 0 ? '70,80,66' : '50,42,32');
  grime(g, W, H, r, style === 3 ? 0.15 : 0.38);
  const map = finish(c), em = finish(e);
  return { map, emissive: em };
}

export function asphalt() {
  const W = 512, H = 1024, c = cv(W, H), g = c.getContext('2d'), r = rng(11);
  g.fillStyle = '#5b5d60'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '20,20,22' : '120,120,118'},${r() * 0.25})`; g.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); }
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(25,25,28,${0.10 + r() * 0.2})`; g.fillRect(r() * W, 0, 20 + r() * 50, H); }   // 轮迹
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(30,30,32,${0.3 + r() * 0.3})`; g.fillRect(r() * W, r() * H, 30 + r() * 90, 20 + r() * 60); } // 补丁
  g.strokeStyle = 'rgba(15,15,16,0.55)'; g.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) { let x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (r() - 0.5) * 40; y += r() * 45; g.lineTo(x, y); } g.stroke(); }   // 裂缝
  for (const [mx, my] of [[150, 300], [370, 820]]) { g.fillStyle = '#2f3032'; g.beginPath(); g.arc(mx, my, 17, 0, 7); g.fill(); g.strokeStyle = '#6a6c6e'; g.lineWidth = 2; g.beginPath(); g.arc(mx, my, 17, 0, 7); g.stroke(); g.beginPath(); g.arc(mx, my, 9, 0, 7); g.stroke(); }  // 井盖
  g.fillStyle = 'rgba(214,180,60,0.85)'; g.fillRect(W / 2 - 9, 0, 6, H); g.fillRect(W / 2 + 3, 0, 6, H);   // 双黄线
  g.fillStyle = 'rgba(225,225,220,0.8)'; g.fillRect(14, 0, 7, H); g.fillRect(W - 21, 0, 7, H);             // 边线
  g.fillRect(W * 0.26, 0, 6, H * 0.45); g.fillRect(W * 0.74 - 6, 0, 6, H * 0.45);                           // 车道虚线
  grime(g, W, H, r, 0.3);
  return finish(c);
}

export function concrete(seed = 3, tone = [168, 166, 160]) {
  const W = 512, c = cv(W, W), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = `rgb(${tone})`; g.fillRect(0, 0, W, W);
  streaks(g, W, W, r, 70, '40,38,30');
  g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2;
  for (let y = 0; y < W; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  grime(g, W, W, r, 0.45);
  return finish(c);
}

export function ground() {  // 地面细节：乘在顶点色上
  const W = 512, c = cv(W, W), g = c.getContext('2d'), r = rng(5);
  g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, W, W);
  for (let i = 0; i < 9000; i++) { const v = 150 + r() * 100 | 0; g.fillStyle = `rgba(${v},${v},${v},0.35)`; const s = 1 + r() * 4; g.beginPath(); g.arc(r() * W, r() * W, s, 0, 7); g.fill(); }
  grime(g, W, W, r, 0.4);
  return finish(c);
}

export function leaves() {
  const W = 256, c = cv(W, W), g = c.getContext('2d'), r = rng(9);
  g.fillStyle = '#9aa888'; g.fillRect(0, 0, W, W);
  for (let i = 0; i < 5200; i++) {
    const l = 22 + r() * 70; g.fillStyle = `hsla(${85 + r() * 40},${25 + r() * 30}%,${l}%,0.75)`;
    const s = 1.5 + r() * 3.5; g.beginPath(); g.ellipse(r() * W, r() * W, s, s * 0.6, r() * 3, 0, 7); g.fill();
  }
  return finish(c);
}

export function trainSide(seed = 1) {
  const W = 1024, H = 256, c = cv(W, H), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = '#e4e7e4'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#3f8f63'; g.fillRect(0, 150, W, 16); g.fillStyle = '#9fc8ae'; g.fillRect(0, 168, W, 6);
  g.fillStyle = '#4a4e52'; g.fillRect(0, 196, W, 60);                 // 裙板
  g.fillStyle = '#cfd3d0'; g.fillRect(0, 0, W, 22);
  for (let i = 0; i < 2; i++) {      // 车门
    const x = 200 + i * 520; g.fillStyle = '#d2d6d3'; g.fillRect(x, 34, 104, 160); g.strokeStyle = '#7d8280'; g.lineWidth = 3; g.strokeRect(x, 34, 104, 160);
    g.beginPath(); g.moveTo(x + 52, 34); g.lineTo(x + 52, 194); g.stroke();
    g.fillStyle = '#1c2429'; g.fillRect(x + 10, 46, 34, 70); g.fillRect(x + 60, 46, 34, 70);
  }
  for (const [x, w] of [[40, 130], [330, 360], [850, 140]]) {   // 车窗
    g.fillStyle = '#1c2429'; g.fillRect(x, 46, w, 78);
    const gr = g.createLinearGradient(x, 46, x, 124); gr.addColorStop(0, 'rgba(170,200,220,0.35)'); gr.addColorStop(1, 'rgba(170,200,220,0)'); g.fillStyle = gr; g.fillRect(x, 46, w, 78);
    g.strokeStyle = '#8a8f8d'; g.lineWidth = 3; g.strokeRect(x, 46, w, 78);
    for (let xx = x + 120; xx < x + w - 20; xx += 120) { g.beginPath(); g.moveTo(xx, 46); g.lineTo(xx, 124); g.stroke(); }
  }
  streaks(g, W, H, r, 14, '60,60,55'); grime(g, W, H, r, 0.18);
  return finish(c, false);
}
export function trainFront() {
  const c = cv(256, 256), g = c.getContext('2d');
  g.fillStyle = '#e4e7e4'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#151b1f'; g.beginPath(); g.roundRect(22, 22, 212, 112, 14); g.fill();
  g.fillStyle = '#3f8f63'; g.fillRect(0, 150, 256, 16);
  g.fillStyle = '#fff6d0'; g.fillRect(30, 172, 36, 14); g.fillRect(190, 172, 36, 14);
  g.fillStyle = '#4a4e52'; g.fillRect(0, 196, 256, 60);
  g.fillStyle = '#ffb347'; g.fillRect(84, 30, 88, 16);
  return finish(c, false);
}

export function glow() {
  const c = cv(128, 128), g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return finish(c, false);
}

export function sign(text, fg = '#1f7a4a', bg = '#eef0ec', vertical = true) {
  const n = [...text].length, c = vertical ? cv(128, 128 * n) : cv(128 * n, 128), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = fg; g.font = 'bold 96px "PingFang SC","Heiti SC","Microsoft YaHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  [...text].forEach((ch, i) => vertical ? g.fillText(ch, 64, 64 + i * 128) : g.fillText(ch, 64 + i * 128, 64));
  return finish(c, false);
}

export function waterNormal() {
  const W = 256, c = cv(W, W), g = c.getContext('2d'), id = g.createImageData(W, W), r = rng(21);
  const waves = []; for (let i = 0; i < 14; i++) waves.push([(1 + (r() * 5 | 0)) * (r() < 0.5 ? -1 : 1), 1 + (r() * 7 | 0), r() * 6.28, 0.3 + r()]);
  const hgt = (x, y) => { let s = 0; for (const [kx, ky, p, a] of waves) s += a * Math.sin((kx * x + ky * y) * 6.2832 / W + p); return s; };
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const dx = hgt(x + 1, y) - hgt(x - 1, y), dy = hgt(x, y + 1) - hgt(x, y - 1), i = (y * W + x) * 4;
    id.data[i] = 128 + dx * 60; id.data[i + 1] = 128 + dy * 60; id.data[i + 2] = 255; id.data[i + 3] = 255;
  }
  g.putImageData(id, 0, 0);
  const t = canvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export function leafClump() {   // 一簇叶子，边缘透明
  const W = 256, c = cv(W, W), g = c.getContext('2d'), r = rng(31);
  for (let i = 0; i < 1300; i++) {
    const a = r() * 6.283, d = Math.pow(r(), 0.7) * 114, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d * 0.92;
    const l = 16 + (i / 1300) * 30 + r() * 26; g.fillStyle = `hsl(${72 + r() * 36},${22 + r() * 26}%,${l}%)`;
    const sz = 2.6 + r() * 3.6; g.beginPath(); g.ellipse(x, y, sz, sz * 0.45, r() * 3.14, 0, 7); g.fill();
  }
  const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function lattice() {   // 吊脚楼的木格窗，16 间一排：白天深色木头；夜里每间的灯不一样，暖黄、橙、冷白，有的黑着，有的挂红招牌
  const N = 16, W = 128 * N, H = 256, c = cv(W, H), g = c.getContext('2d'), e = cv(W, H), ge = e.getContext('2d'), r = rng(41);
  g.fillStyle = '#4a3527'; g.fillRect(0, 0, W, H); ge.fillStyle = 'rgb(70,34,12)'; ge.fillRect(0, 0, W, H);
  for (let i = 0; i < N; i++) {
    const x = i * 128 + 14, y = 50, w = 100, h = 150, t = r(), k = 0.55 + r() * 0.45;
    const col = t < 0.5 ? [255, 176, 78] : t < 0.7 ? [255, 132, 48] : t < 0.82 ? [236, 232, 214] : t < 0.9 ? [255, 70, 40] : [36, 18, 8];
    g.fillStyle = '#c9a86a'; g.fillRect(x, y, w, h);
    const gr = ge.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, `rgb(${col.map(v => v * k | 0)})`); gr.addColorStop(1, `rgb(${col.map(v => v * k * 0.6 | 0)})`); ge.fillStyle = gr; ge.fillRect(x, y, w, h);
    if (r() < 0.4) { ge.fillStyle = 'rgba(0,0,0,0.5)'; ge.fillRect(x + r() * 60, y + h * 0.5, 30 + r() * 30, h * 0.5); }
    g.strokeStyle = '#2e2018'; ge.strokeStyle = '#000'; g.lineWidth = ge.lineWidth = 5;
    for (let q2 = 0; q2 <= 4; q2++) for (const q of [g, ge]) { q.beginPath(); q.moveTo(x + w * q2 / 4, y); q.lineTo(x + w * q2 / 4, y + h); q.moveTo(x, y + h * q2 / 4); q.lineTo(x + w, y + h * q2 / 4); q.stroke(); }
    g.fillStyle = '#7a1f16'; g.fillRect(i * 128, 0, 10, H); ge.fillStyle = 'rgba(200,50,24,0.5)'; ge.fillRect(i * 128 + 2, 0, 6, H);
    if (r() < 0.22) { ge.fillStyle = `rgb(${r() < 0.6 ? '255,40,24' : '255,200,60'})`; ge.fillRect(x + 6, 8, w - 12, 30); g.fillStyle = '#8a1a12'; g.fillRect(x + 6, 8, w - 12, 30); }     // 门头招牌
  }
  g.fillStyle = '#2e2018'; g.fillRect(0, 212, W, 44);
  grime(g, W, H, r, 0.3);
  return { map: finish(c), emissive: finish(e) };
}

// ---------- 窗户图集：4 列 × 4 行，每格一扇窗 ----------
// 行（从下往上 0–3）：0 白塑钢推拉窗  1 铝合金三扇窗  2 老式绿/棕铁窗带亮子  3 封阳台的大玻璃
// 列：同一种窗的四个样子（窗帘、开合、堆的东西不一样）
// 返回三张图：颜色、夜里亮灯、粗糙度+金属度（玻璃亮、窗框糙）
export function windowAtlas(seed = 77) {
  const C = 256, W = C * 4, c = cv(W, W), g = c.getContext('2d'), e = cv(W, W), ge = e.getContext('2d'), m = cv(W, W), gm = m.getContext('2d'), r = rng(seed);
  ge.fillStyle = '#000'; ge.fillRect(0, 0, W, W);
  gm.fillStyle = 'rgb(0,170,0)'; gm.fillRect(0, 0, W, W);                  // G=粗糙度 B=金属度
  const frames = [['#e9ebe8', '#c9ccc8'], ['#9aa0a4', '#70767a'], ['#4d5b4a', '#3a4638'], ['#d9dcd8', '#aab0ae']];
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    const x0 = col * C, y0 = (3 - row) * C, [fc, fd] = row === 2 && col % 2 ? ['#5a4636', '#43342a'] : frames[row];
    const panes = row === 0 ? 2 : row === 1 ? 3 : row === 2 ? 2 : 4, transom = row === 2 || (row === 3) || (row === 1 && col % 2 === 0), fw = row === 2 ? 9 : 12;
    g.fillStyle = fc; g.fillRect(x0, y0, C, C);
    g.fillStyle = fd; g.fillRect(x0, y0 + C - 10, C, 10); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x0, y0, C, 4);      // 窗台、上沿高光
    const gx = x0 + fw, gy = y0 + fw, gw = C - 2 * fw, gh = C - 2 * fw - 8;
    // 玻璃：暗的室内 + 一点天光反射
    const tint = [[38, 48, 56], [30, 40, 44], [44, 52, 50], [34, 42, 52]][(col + row) % 4];
    const gr = g.createLinearGradient(gx, gy, gx + gw * 0.3, gy + gh);
    gr.addColorStop(0, `rgb(${tint.map(v => v + 46)})`); gr.addColorStop(0.45, `rgb(${tint})`); gr.addColorStop(1, `rgb(${tint.map(v => v - 14)})`);
    g.fillStyle = gr; g.fillRect(gx, gy, gw, gh);
    gm.fillStyle = 'rgb(0,22,150)'; gm.fillRect(gx, gy, gw, gh);
    // 室内：亮灯图
    const warm = r() < 0.7, lc = warm ? [255, 190 + r() * 40 | 0, 110 + r() * 50 | 0] : r() < 0.5 ? [215, 232, 255] : [150, 190, 255];
    const lg = ge.createLinearGradient(gx, gy, gx, gy + gh); lg.addColorStop(0, `rgb(${lc})`); lg.addColorStop(1, `rgb(${lc.map(v => v * 0.55 | 0)})`);
    ge.fillStyle = lg; ge.fillRect(gx, gy, gw, gh);
    if (r() < 0.6) { ge.fillStyle = 'rgba(0,0,0,0.45)'; ge.fillRect(gx + gw * r() * 0.6, gy + gh * 0.55, gw * (0.15 + r() * 0.25), gh * 0.45); }     // 家具的影子
    if (r() < 0.5) { ge.fillStyle = 'rgba(255,255,255,0.5)'; ge.beginPath(); ge.arc(gx + gw * (0.2 + r() * 0.6), gy + gh * 0.12, 9, 0, 7); ge.fill(); }   // 顶灯
    // 窗帘：每格不一样
    const nc = col === 0 ? 0 : col === 3 ? 2 : 1;
    for (let k = 0; k < nc; k++) {
      const cw = gw * (0.18 + r() * 0.3), cx = k === 0 ? gx : gx + gw - cw, hue = [42, 28, 200, 0, 95][r() * 5 | 0], lt = 62 + r() * 24;
      g.fillStyle = `hsl(${hue},${10 + r() * 22}%,${lt}%)`; g.fillRect(cx, gy, cw, gh);
      g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2; for (let f = 6; f < cw; f += 9) { g.beginPath(); g.moveTo(cx + f, gy); g.lineTo(cx + f, gy + gh); g.stroke(); }
      gm.fillStyle = 'rgb(0,140,60)'; gm.fillRect(cx, gy, cw, gh);
      ge.fillStyle = 'rgba(0,0,0,0.55)'; ge.fillRect(cx, gy, cw, gh);
    }
    if (row === 3 && r() < 0.8) for (let k = 0; k < 5; k++) {       // 封阳台里晾的衣服
      const lx = gx + 10 + r() * (gw - 40), lw = 14 + r() * 16, lh = 30 + r() * 46;
      g.fillStyle = `hsl(${r() * 360},${8 + r() * 26}%,${40 + r() * 42}%)`; g.fillRect(lx, gy + 14, lw, lh); ge.fillStyle = 'rgba(0,0,0,0.6)'; ge.fillRect(lx, gy + 14, lw, lh);
      gm.fillStyle = 'rgb(0,150,40)'; gm.fillRect(lx, gy + 14, lw, lh);
    }
    if (r() < 0.3) { g.fillStyle = 'rgba(20,24,26,0.9)'; g.fillRect(gx + (r() < 0.5 ? 0 : gw / panes), gy + (transom ? gh * 0.26 : 0), gw / panes, gh); }    // 开着的一扇
    // 窗棂
    for (const q of [g, ge, gm]) {
      q.fillStyle = q === g ? fc : q === ge ? '#000' : 'rgb(0,150,40)';
      for (let k = 1; k < panes; k++) q.fillRect(gx + gw * k / panes - 4, gy, 8, gh);
      if (transom) q.fillRect(gx, gy + gh * 0.26 - 4, gw, 8);
      if (row === 2) for (let k = 1; k < 4; k++) q.fillRect(gx, gy + gh * 0.26 + (gh * 0.74) * k / 4 - 1.5, gw, 3);
    }
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; g.strokeRect(gx, gy, gw, gh);
    const rs = g.createLinearGradient(0, y0 + C - 40, 0, y0 + C); rs.addColorStop(0, 'rgba(60,50,40,0)'); rs.addColorStop(1, `rgba(60,50,40,${row === 2 ? 0.5 : 0.22})`);
    g.fillStyle = rs; g.fillRect(x0, y0 + C - 40, C, 40);
  }
  const map = finish(c, false), em = finish(e, false), rm = canvasTexture(m);
  for (const t of [map, em, rm]) { t.anisotropy = 8; }
  return { map, emissive: em, rm };
}

// 空调外机正面
export function acUnit() {
  const c = cv(128, 96), g = c.getContext('2d');
  g.fillStyle = '#d6d5cd'; g.fillRect(0, 0, 128, 96);
  g.fillStyle = '#8f9290'; g.beginPath(); g.arc(46, 48, 34, 0, 7); g.fill();
  g.strokeStyle = '#c9c8c0'; g.lineWidth = 2; for (let k = 6; k < 34; k += 6) { g.beginPath(); g.arc(46, 48, k, 0, 7); g.stroke(); }
  g.fillStyle = '#3a3d3c'; g.beginPath(); g.arc(46, 48, 7, 0, 7); g.fill();
  g.strokeStyle = '#a9a8a0'; for (let y = 14; y < 86; y += 7) { g.beginPath(); g.moveTo(92, y); g.lineTo(120, y); g.stroke(); }
  g.fillStyle = 'rgba(90,60,30,0.25)'; g.fillRect(0, 80, 128, 16);
  return finish(c, false);
}

// 防盗网：一格格的铁条，中间透明
export function cageGrid() {
  const c = cv(128, 128), g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128); g.strokeStyle = '#d8d8d8'; g.lineWidth = 5; g.strokeRect(3, 3, 122, 122);
  g.lineWidth = 3; for (let k = 1; k < 8; k++) { g.beginPath(); g.moveTo(k * 16, 0); g.lineTo(k * 16, 128); g.stroke(); }
  for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(0, k * 43); g.lineTo(128, k * 43); g.stroke(); }
  const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// 大尺度的脏：R 通道是一大块一大块的深浅，G 通道是往下流的水渍。按世界坐标铺在墙上、地上，盖掉小贴图一遍遍重复的痕迹。
export function macroTex() {
  const W = 512, c = cv(W, W), g = c.getContext('2d'), id = g.createImageData(W, W), r = rng(1234), per = (x, y, f) => {
    const n = (i, j) => { const s = Math.sin(((i % f) + f) % f * 127.1 + ((j % f) + f) % f * 311.7) * 43758.5453; return s - Math.floor(s); };
    const X = x * f / W, Y = y * f / W, xi = Math.floor(X), yi = Math.floor(Y), u = X - xi, v = Y - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
    return (n(xi, yi) * (1 - su) + n(xi + 1, yi) * su) * (1 - sv) + (n(xi, yi + 1) * (1 - su) + n(xi + 1, yi + 1) * su) * sv;
  };
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, a = per(x, y, 4) * 0.5 + per(x, y, 9) * 0.3 + per(x, y, 23) * 0.2;
    id.data[i] = a * 255; id.data[i + 1] = 255; id.data[i + 2] = per(x, y, 64) * 255; id.data[i + 3] = 255;
  }
  for (let k = 0; k < 220; k++) {       // 水渍：从某一点往下拖一道
    const x0 = r() * W | 0, y0 = r() * W | 0, len = 20 + r() * 160 | 0, w = 1 + r() * 5 | 0, dk = 0.25 + r() * 0.5;
    for (let d = 0; d < len; d++) for (let dx = 0; dx < w; dx++) { const i = (((y0 + d) % W) * W + (x0 + dx) % W) * 4 + 1, f = 1 - dk * (1 - d / len); id.data[i] = Math.min(id.data[i], f * 255); }
  }
  g.putImageData(id, 0, 0);
  const t = canvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; t.anisotropy = 8; return t;      /* 第八段：斜着看墙面时细颗粒不被拉成丝 */
}

// 墙上的雨水印：窗台、空调底下往下流的黑道道。四种样子横着排
export function rainStreaks() {
  const W = 256, H = 256, c = cv(W, H), g = c.getContext('2d'), r = rng(555);
  g.clearRect(0, 0, W, H);
  for (let k = 0; k < 4; k++) {
    const x0 = k * 64;
    for (let i = 0; i < 9 + k * 3; i++) {
      const x = x0 + 4 + r() * 56, w = 1.5 + r() * 7, len = 60 + r() * 190, a = 0.25 + r() * 0.5, gr = g.createLinearGradient(0, 0, 0, len);
      gr.addColorStop(0, `rgba(24,22,18,${a})`); gr.addColorStop(0.3, `rgba(24,22,18,${a * 0.7})`); gr.addColorStop(1, 'rgba(24,22,18,0)');
      g.fillStyle = gr; g.fillRect(Math.min(x, x0 + 62 - w), 0, w, len);
    }
    const top = g.createLinearGradient(0, 0, 0, 26); top.addColorStop(0, 'rgba(24,22,18,0.5)'); top.addColorStop(1, 'rgba(24,22,18,0)'); g.fillStyle = top; g.fillRect(x0 + 2, 0, 60, 26);
  }
  const t = canvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
