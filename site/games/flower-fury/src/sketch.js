(function (FF) {
  'use strict';

  const PAPER = '#f6f3ea';
  const PAPER_LIGHT = '#fbf9f3';
  const INK = '#161616';
  const INK_MID = '#3c3a35';
  const INK_LIGHT = '#8a8579';
  const INK_FAINT = '#c2bcb0';

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  let currentBoil = 0;
  let paperPatternCanvas = null;

  function setTime(t) {
    currentBoil = reducedMotionQuery.matches ? 0 : Math.floor(t * 7.5) % 3;
  }

  function getBoil() {
    return currentBoil;
  }

  // Deterministic fast hash -> [-1, 1]
  function hashSigned(n) {
    let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
    x = (x ^ (x >>> 16)) >>> 0;
    return (x / 2147483647.5) - 1;
  }

  function hash01(n) {
    return (hashSigned(n) + 1) * 0.5;
  }

  function buildPaperTile() {
    if (paperPatternCanvas) return paperPatternCanvas;
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');

    g.fillStyle = PAPER;
    g.fillRect(0, 0, size, size);

    // Subtle warm paper speckles and tiny organic paper fibers
    for (let i = 0; i < 650; i++) {
      const x = hash01(i * 17 + 3) * size;
      const y = hash01(i * 31 + 11) * size;
      const alpha = 0.015 + hash01(i * 47 + 7) * 0.032;
      g.fillStyle = i % 3 === 0 ? `rgba(255,255,255,${alpha * 1.4})` : `rgba(38,32,22,${alpha})`;
      g.fillRect(x, y, 1.4, 1.4);
    }

    g.lineWidth = 0.7;
    for (let i = 0; i < 48; i++) {
      const x = hash01(i * 73 + 5) * size;
      const y = hash01(i * 89 + 19) * size;
      const len = 4 + hash01(i * 53 + 23) * 11;
      const ang = hash01(i * 61 + 29) * Math.PI * 2;
      g.strokeStyle = 'rgba(70, 62, 48, 0.04)';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }

    paperPatternCanvas = c;
    return c;
  }

  function drawPaperBackground(ctx, w, h, camX) {
    const tile = buildPaperTile();
    const pattern = ctx.createPattern(tile, 'repeat');
    ctx.save();
    // Paper gently scrolls at very slow parallax to feel like a long scroll of drawing paper
    const offsetX = -((camX * 0.15) % tile.width);
    ctx.translate(offsetX, 0);
    ctx.fillStyle = pattern;
    ctx.fillRect(-offsetX, 0, w + tile.width, h);
    ctx.restore();

    // Subtle warm page-edge shading like a real photographed sheet of sketchbook paper
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, h * 0.35, w * 0.5, h * 0.5, w * 0.72);
    vig.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    vig.addColorStop(0.75, 'rgba(30, 26, 20, 0)');
    vig.addColorStop(1, 'rgba(35, 30, 22, 0.11)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  function applyStroke(ctx, opts) {
    ctx.strokeStyle = (opts && opts.stroke) || INK;
    ctx.lineWidth = (opts && opts.width) || 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }

  // Hand-drawn wobbly ink line
  function line(ctx, x1, y1, x2, y2, opts) {
    const o = opts || {};
    const seed = ((o.seed || 1) * 131 + currentBoil * 997) | 0;
    const jitter = o.jitter !== undefined ? o.jitter : 1.45;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.5) return;

    const nx = -dy / dist;
    const ny = dx / dist;
    const segs = Math.max(2, Math.min(18, Math.ceil(dist / 24)));

    applyStroke(ctx, o);
    ctx.beginPath();
    ctx.moveTo(
      x1 + hashSigned(seed + 1) * jitter * 0.45,
      y1 + hashSigned(seed + 2) * jitter * 0.45
    );
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const off = hashSigned(seed + i * 17) * jitter;
      const along = hashSigned(seed + i * 29) * jitter * 0.25;
      ctx.lineTo(
        x1 + dx * t + nx * off + (dx / dist) * along,
        y1 + dy * t + ny * off + (dy / dist) * along
      );
    }
    ctx.lineTo(
      x2 + hashSigned(seed + 91) * jitter * 0.45,
      y2 + hashSigned(seed + 97) * jitter * 0.45
    );
    ctx.stroke();

    if (o.double) {
      ctx.save();
      ctx.globalAlpha = (ctx.globalAlpha || 1) * 0.48;
      ctx.lineWidth = Math.max(1, ((o.width || 3) * 0.55));
      ctx.beginPath();
      ctx.moveTo(x1 + hashSigned(seed + 211) * jitter * 0.7, y1 + hashSigned(seed + 213) * jitter * 0.7);
      const midX = (x1 + x2) * 0.5 + nx * hashSigned(seed + 219) * jitter * 1.1;
      const midY = (y1 + y2) * 0.5 + ny * hashSigned(seed + 223) * jitter * 1.1;
      ctx.quadraticCurveTo(
        midX,
        midY,
        x2 + hashSigned(seed + 227) * jitter * 0.7,
        y2 + hashSigned(seed + 229) * jitter * 0.7
      );
      ctx.stroke();
      ctx.restore();
    }
  }

  // Hand-drawn polyline or closed polygon with optional fill
  function poly(ctx, pts, opts) {
    if (!pts || pts.length < 2) return;
    const o = opts || {};
    const closed = !!o.closed;
    const seed = ((o.seed || 7) * 193 + currentBoil * 1103) | 0;
    const jitter = o.jitter !== undefined ? o.jitter : 1.4;

    const built = [];
    const count = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < count; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      const dist = Math.hypot(dx, dy);
      const segs = Math.max(1, Math.min(10, Math.ceil(dist / 26)));
      const nx = dist > 0.1 ? -dy / dist : 0;
      const ny = dist > 0.1 ? dx / dist : 0;

      if (i === 0) {
        built.push([
          p1[0] + hashSigned(seed + 3) * jitter * 0.45,
          p1[1] + hashSigned(seed + 5) * jitter * 0.45
        ]);
      }
      for (let s = 1; s <= segs; s++) {
        const t = s / segs;
        const isEnd = s === segs;
        const w = isEnd ? jitter * 0.48 : jitter;
        const off = hashSigned(seed + i * 71 + s * 19) * w;
        const off2 = hashSigned(seed + i * 83 + s * 23) * w * 0.35;
        built.push([
          p1[0] + dx * t + nx * off + (dist > 0.1 ? (dx / dist) * off2 : 0),
          p1[1] + dy * t + ny * off + (dist > 0.1 ? (dy / dist) * off2 : 0)
        ]);
      }
    }

    ctx.beginPath();
    ctx.moveTo(built[0][0], built[0][1]);
    for (let i = 1; i < built.length; i++) {
      ctx.lineTo(built[i][0], built[i][1]);
    }
    if (closed) ctx.closePath();

    if (o.fill) {
      ctx.fillStyle = o.fill;
      ctx.fill();
    }
    if (o.stroke !== 'none') {
      applyStroke(ctx, o);
      ctx.stroke();
    }
  }

  function rect(ctx, x, y, w, h, opts) {
    poly(
      ctx,
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h]
      ],
      Object.assign({ closed: true }, opts)
    );
  }

  function ellipse(ctx, cx, cy, rx, ry, opts) {
    const o = opts || {};
    const seed = ((o.seed || 13) * 211 + currentBoil * 1217) | 0;
    const jitter = o.jitter !== undefined ? o.jitter : 1.35;
    const steps = o.steps || Math.max(14, Math.min(34, Math.ceil((rx + ry) * 0.55)));
    const aStart = o.startAngle !== undefined ? o.startAngle : 0;
    const aEnd = o.endAngle !== undefined ? o.endAngle : Math.PI * 2;
    const full = Math.abs(aEnd - aStart) >= Math.PI * 1.99;

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = aStart + (aEnd - aStart) * t;
      const idx = full && i === steps ? 0 : i;
      const rJitter = 1 + hashSigned(seed + idx * 37) * (jitter / Math.max(8, (rx + ry) * 0.5));
      const px = cx + Math.cos(a) * rx * rJitter + hashSigned(seed + idx * 13) * jitter * 0.35;
      const py = cy + Math.sin(a) * ry * rJitter + hashSigned(seed + idx * 17) * jitter * 0.35;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    if (full || o.closed) ctx.closePath();

    if (o.fill) {
      ctx.fillStyle = o.fill;
      ctx.fill();
    }
    if (o.stroke !== 'none') {
      applyStroke(ctx, o);
      ctx.stroke();
    }
  }

  function circle(ctx, cx, cy, r, opts) {
    ellipse(ctx, cx, cy, r, r, opts);
  }

  // Intense black-pen scribble shading inside a pointed spire or polygon — straight from the drawing!
  function scribbleTriangle(ctx, apexX, apexY, leftX, rightX, baseY, opts) {
    const o = opts || {};
    const seed = ((o.seed || 41) * 179 + currentBoil * 733) | 0;
    const strokes = o.strokes || 52;
    const height = baseY - apexY;
    if (height < 4) return;

    ctx.save();
    // Clip to slightly jittered triangle silhouette so scribbles burst naturally inside
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(rightX, baseY);
    ctx.lineTo(leftX, baseY);
    ctx.closePath();

    // Faint dark wash underneath so silhouette reads cleanly
    ctx.fillStyle = o.underfill || 'rgba(22, 22, 22, 0.22)';
    ctx.fill();
    ctx.clip();

    // Furiously scribbled pen loops zig-zagging up & down like Graham's black tower
    ctx.strokeStyle = o.stroke || INK;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Pass 1: Heavy diagonal/horizontal erratic zig-zag scribbles
    ctx.lineWidth = o.scribbleWidth || 2.8;
    ctx.beginPath();
    for (let i = 0; i <= strokes; i++) {
      const t = i / strokes;
      const y = apexY + t * height + hashSigned(seed + i * 19) * 14;
      const halfSpan = ((y - apexY) / height) * ((rightX - leftX) * 0.56);
      const midX = apexX + ((leftX + rightX) * 0.5 - apexX) * Math.max(0, Math.min(1, (y - apexY) / height));
      const side = i % 2 === 0 ? -1 : 1;
      const x = midX + side * halfSpan * (0.65 + hash01(seed + i * 31) * 0.65);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Pass 2: Vertical wild pen strokes for extra density at the core
    ctx.lineWidth = (o.scribbleWidth || 2.8) * 0.85;
    const vCount = Math.max(8, Math.floor(strokes * 0.4));
    ctx.beginPath();
    for (let i = 0; i < vCount; i++) {
      const u = hash01(seed + 500 + i * 23);
      const bx = leftX + u * (rightX - leftX);
      const topT = Math.abs(u - 0.5) * 1.5;
      const ty = apexY + Math.min(0.85, topT) * height;
      const ctrlX = (bx + apexX) * 0.5 + hashSigned(seed + 700 + i * 17) * 18;
      const ctrlY = (ty + baseY) * 0.5 + hashSigned(seed + 900 + i * 13) * 16;
      ctx.moveTo(bx, baseY + 6);
      ctx.quadraticCurveTo(ctrlX, ctrlY, apexX + hashSigned(seed + 1100 + i * 29) * 14, ty);
    }
    ctx.stroke();

    ctx.restore();

    // Crisp outer jagged silhouette stroke
    poly(
      ctx,
      [
        [apexX, apexY],
        [rightX, baseY],
        [leftX, baseY]
      ],
      {
        closed: true,
        stroke: o.stroke || INK,
        width: o.outlineWidth || 3.4,
        seed: (o.seed || 41) + 9,
        jitter: 2.2
      }
    );
  }

  // Diagonal hatch lines clipped to a rectangle (great for bars, shading)
  function hatchRect(ctx, x, y, w, h, opts) {
    const o = opts || {};
    const step = o.step || 8;
    const seed = ((o.seed || 5) * 89 + currentBoil * 401) | 0;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.strokeStyle = o.stroke || INK;
    ctx.lineWidth = o.width || 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    let idx = 0;
    for (let d = -h; d < w + h; d += step) {
      const j = hashSigned(seed + idx * 13) * 1.1;
      ctx.moveTo(x + d + j, y - 2);
      ctx.lineTo(x + d - h + j, y + h + 2);
      idx++;
    }
    ctx.stroke();
    ctx.restore();
  }

  // Hand-lettered ink text with optional paper halo
  function text(ctx, str, x, y, opts) {
    const o = opts || {};
    const size = o.size || 28;
    const weight = o.weight || '800';
    ctx.save();
    ctx.font = `${weight} ${size}px "Comic Sans MS", "Chalkboard SE", "Marker Felt", ui-rounded, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif`;
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.baseline || 'middle';
    if (o.halo) {
      ctx.lineWidth = o.haloWidth || Math.max(4, size * 0.22);
      ctx.strokeStyle = o.haloColor || PAPER;
      ctx.lineJoin = 'round';
      ctx.strokeText(str, x, y);
    }
    ctx.fillStyle = o.color || INK;
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  // Radial comic action/spark lines
  function burst(ctx, cx, cy, rInner, rOuter, count, opts) {
    const o = opts || {};
    const rot = o.rotation || 0;
    for (let i = 0; i < count; i++) {
      const a = rot + (i / count) * Math.PI * 2;
      line(
        ctx,
        cx + Math.cos(a) * rInner,
        cy + Math.sin(a) * rInner,
        cx + Math.cos(a) * rOuter,
        cy + Math.sin(a) * rOuter,
        {
          stroke: o.stroke || INK,
          width: o.width || 2.5,
          seed: (o.seed || 33) + i * 7,
          jitter: 0.9
        }
      );
    }
  }

  FF.Sketch = {
    PAPER,
    PAPER_LIGHT,
    INK,
    INK_MID,
    INK_LIGHT,
    INK_FAINT,
    setTime,
    getBoil,
    hashSigned,
    hash01,
    drawPaperBackground,
    line,
    poly,
    rect,
    ellipse,
    circle,
    scribbleTriangle,
    hatchRect,
    text,
    burst
  };
})(window.FlowerFury = window.FlowerFury || {});
