(function (FF) {
  'use strict';

  const S = FF.Sketch;

  // ------------------------------------------------------------------
  // 1. CUP-KID PLAYER (faithful to Graham's drawing)
  // ------------------------------------------------------------------
  function drawPlayer(ctx, p, time) {
    if (p.invulnTimer > 0 && Math.floor(time * 20) % 2 === 0 && !p.dashing) {
      ctx.save();
      ctx.globalAlpha = 0.42;
      renderPlayerBody(ctx, p, time);
      ctx.restore();
      return;
    }
    renderPlayerBody(ctx, p, time);
  }

  function renderPlayerBody(ctx, p, time) {
    const facing = p.facing || 1;
    const running = p.onGround && Math.abs(p.vx) > 20 && !p.aimLocked;
    const runCycle = running ? time * 14 : 0;
    const bobY = running ? Math.abs(Math.sin(runCycle)) * -4.5 : Math.sin(time * 4.5) * 1.6;
    const squashX = p.squashX || 1;
    const squashY = p.squashY || 1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(squashX * 1.12, squashY * 1.12);

    // Subtle ground contact shadow when near ground
    if (p.onGround) {
      S.ellipse(ctx, 0, 2, 22, 5, {
        fill: 'rgba(22,22,22,0.14)',
        stroke: 'none',
        seed: 101
      });
    }

    // Dashing aerodynamic lines
    if (p.dashing) {
      for (let i = 0; i < 4; i++) {
        const ly = -18 - i * 18;
        S.line(ctx, -facing * 18, ly, -facing * (48 + i * 7), ly, {
          width: 2.6,
          seed: 120 + i
        });
      }
    }

    // --- Legs & Oval Shoes ---
    const legSwing = running ? Math.sin(runCycle) * 13 : (p.onGround ? 0 : 7);
    const leftHipX = -8;
    const rightHipX = 8;

    // Back leg
    drawLeg(ctx, leftHipX, -29 + bobY * 0.4, leftHipX - legSwing * 0.85, -3 + (running ? Math.max(0, -Math.cos(runCycle)) * -8 : 0), facing, 201);
    // Front leg
    drawLeg(ctx, rightHipX, -29 + bobY * 0.4, rightHipX + legSwing * 0.85, -3 + (running ? Math.max(0, Math.cos(runCycle)) * -8 : 0), facing, 211);

    // --- Back Arm (slightly bent behind body, just like the drawing) ---
    ctx.save();
    ctx.translate(-facing * 14, -50 + bobY);
    const backSwing = running ? Math.sin(runCycle + Math.PI) * 0.35 : Math.sin(time * 3.5) * 0.08;
    ctx.rotate(facing * (0.45 + backSwing));
    S.poly(
      ctx,
      [
        [0, -4],
        [-facing * 20, 4],
        [-facing * 24, 12],
        [-facing * 15, 16],
        [0, 6]
      ],
      { closed: true, fill: S.PAPER, width: 2.8, seed: 221 }
    );
    ctx.restore();

    // --- Torso (rounded bean/cup body) ---
    S.poly(
      ctx,
      [
        [-14, -60 + bobY],
        [14, -60 + bobY],
        [18, -42 + bobY],
        [13, -27 + bobY],
        [-13, -27 + bobY],
        [-18, -42 + bobY]
      ],
      { closed: true, fill: S.PAPER, width: 3.1, seed: 231, jitter: 1.3 }
    );

    // --- Cup Head + Bent Striped Straw ---
    const headY = -75 + bobY;
    const headTilt = p.dashing ? facing * 0.16 : (running ? Math.sin(runCycle * 2) * 0.03 : 0);

    ctx.save();
    ctx.translate(0, headY);
    ctx.rotate(headTilt);

    // Bent Striped Straw sticking out the top-back of the cup head (just like Graham's drawing!)
    drawStripedStraw(ctx, facing, time, running);

    // Cup Head silhouette: flat rim on top, rounded U-bowl bottom
    const cupPts = [
      [-23, -15],
      [23, -15],
      [22, -2],
      [17, 10],
      [8, 16],
      [-8, 16],
      [-17, 10],
      [-22, -2]
    ];
    S.poly(ctx, cupPts, { closed: true, fill: S.PAPER, width: 3.3, seed: 241, jitter: 1.2 });

    // Face details shifted slightly toward facing direction
    const faceOffX = facing * 3;
    if (p.hurtTimer > 0) {
      // Startled > < eyes and O mouth
      S.line(ctx, faceOffX - 10, -8, faceOffX - 4, -4, { width: 2.8, seed: 251 });
      S.line(ctx, faceOffX - 4, -4, faceOffX - 10, 0, { width: 2.8, seed: 252 });
      S.line(ctx, faceOffX + 10, -8, faceOffX + 4, -4, { width: 2.8, seed: 253 });
      S.line(ctx, faceOffX + 4, -4, faceOffX + 10, 0, { width: 2.8, seed: 254 });
      S.circle(ctx, faceOffX, 7, 5, { fill: S.PAPER, width: 2.6, seed: 255 });
    } else if (p.victory) {
      // Joyful cheering face!
      S.line(ctx, faceOffX - 6, -9, faceOffX - 6, -1, { width: 3, seed: 261 });
      S.line(ctx, faceOffX + 6, -9, faceOffX + 6, -1, { width: 3, seed: 262 });
      S.ellipse(ctx, faceOffX, 5, 11, 7, {
        startAngle: 0.05,
        endAngle: Math.PI - 0.05,
        closed: true,
        fill: S.INK,
        width: 2.6,
        seed: 263
      });
    } else {
      // Iconic vertical || eyes & big happy curved smile from the drawing!
      S.line(ctx, faceOffX - 6, -10, faceOffX - 6, -1, { width: 3.1, seed: 271, jitter: 0.6 });
      S.line(ctx, faceOffX + 6, -10, faceOffX + 6, -1, { width: 3.1, seed: 272, jitter: 0.6 });
      S.ellipse(ctx, faceOffX, 1, 13, 10, {
        startAngle: 0.2,
        endAngle: Math.PI - 0.2,
        width: 2.9,
        seed: 273,
        jitter: 0.7
      });
    }
    ctx.restore();

    // --- Finger-Gun Front Arm ---
    const aimAngle = p.aimAngle !== undefined ? p.aimAngle : (facing === 1 ? 0 : Math.PI);
    ctx.save();
    ctx.translate(facing * 12, -50 + bobY);
    ctx.rotate(aimAngle);
    // Keep thumb pointing up when aiming to the left!
    if (Math.cos(aimAngle) < 0) {
      ctx.scale(1, -1);
    }

    // Sleeve / arm extended
    S.poly(
      ctx,
      [
        [-2, -6],
        [24, -6],
        [26, -13], // thumb up!
        [30, -13],
        [30, -6],
        [39, -5],  // pointing index finger!
        [39, 0],
        [31, 1],
        [32, 6],   // curled middle/ring fingers
        [25, 8],
        [-2, 7]
      ],
      { closed: true, fill: S.PAPER, width: 2.8, seed: 281, jitter: 0.9 }
    );

    // Little fingertip muzzle flash ticks (exact match to Graham's drawing!)
    if (p.shootFlash > 0) {
      S.line(ctx, 43, -3, 52, -3, { width: 2.6, seed: 291, jitter: 0.7 });
      S.line(ctx, 42, -9, 50, -14, { width: 2.4, seed: 292, jitter: 0.7 });
      S.line(ctx, 42, 3, 50, 8, { width: 2.4, seed: 293, jitter: 0.7 });
    }
    ctx.restore();

    ctx.restore();
  }

  function drawLeg(ctx, hx, hy, fx, fy, facing, seed) {
    // Straight rectangular cartoon leg + oval shoe
    const dx = fx - hx;
    const dy = fy - hy;
    const len = Math.max(8, Math.hypot(dx, dy));
    const nx = (-dy / len) * 4.5;
    const ny = (dx / len) * 4.5;
    S.poly(
      ctx,
      [
        [hx - nx, hy - ny],
        [hx + nx, hy + ny],
        [fx + nx, fy + ny],
        [fx - nx, fy - ny]
      ],
      { closed: true, fill: S.PAPER, width: 2.8, seed: seed, jitter: 0.9 }
    );
    S.ellipse(ctx, fx + facing * 4, fy + 2, 11, 5.5, {
      fill: S.PAPER,
      width: 2.8,
      seed: seed + 5,
      jitter: 0.8
    });
  }

  function drawStripedStraw(ctx, facing, time, running) {
    // Sticks out top-back corner (top-right in drawing when facing left!)
    const dir = -facing; // back side of head like the drawing!
    const bob = Math.sin(time * (running ? 16 : 5)) * 1.4;
    const p0x = dir * 6;
    const p0y = -15;
    const p1x = dir * 19;
    const p1y = -32 + bob;
    const p2x = dir * 28;
    const p2y = -24 + bob;

    // Straw outer silhouette (two segments bent sharply)
    const w = 4.2;
    S.poly(
      ctx,
      [
        [p0x - w, p0y],
        [p1x - w * 0.5, p1y - w],
        [p1x + w * 0.8, p1y - w * 0.6],
        [p2x + w * 0.6, p2y - w * 0.7],
        [p2x - w * 0.6, p2y + w * 0.8],
        [p1x, p1y + w * 0.9],
        [p0x + w, p0y]
      ],
      { closed: true, fill: S.PAPER, width: 2.6, seed: 245, jitter: 0.8 }
    );

    // Candy-stripe bars across the straw
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      const sx = p0x + (p1x - p0x) * t;
      const sy = p0y + (p1y - p0y) * t;
      S.line(ctx, sx - 3.6, sy - 2.4, sx + 3.6, sy + 2.4, { width: 2.2, seed: 246 + i, jitter: 0.4 });
    }
    const mx = (p1x + p2x) * 0.5;
    const my = (p1y + p2y) * 0.5;
    S.line(ctx, mx - 2.5, my - 3.5, mx + 2.5, my + 3.5, { width: 2.2, seed: 250, jitter: 0.4 });
  }

  // ------------------------------------------------------------------
  // 2. FINGER-GUN RECTANGLE DASH BULLETS & SUPER BLAST
  // ------------------------------------------------------------------
  function drawBullet(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.atan2(b.vy, b.vx));

    if (b.isSuper) {
      // Giant hand-drawn Cuphead-style Mega Straw Blast!
      const pulse = 1 + Math.sin(b.age * 28) * 0.08;
      ctx.scale(pulse, pulse);
      // Outer shockwave rings
      S.ellipse(ctx, -18, 0, 14, 34, { fill: 'none', width: 2.8, seed: b.seed + 1 });
      S.ellipse(ctx, -36, 0, 10, 26, { fill: 'none', width: 2.2, seed: b.seed + 2 });
      // Giant hollow double-walled comet dash
      S.poly(
        ctx,
        [
          [-32, -24],
          [20, -22],
          [40, 0],
          [20, 22],
          [-32, 24],
          [-22, 0]
        ],
        { closed: true, fill: S.PAPER, width: 4, seed: b.seed + 3, jitter: 2.2 }
      );
      S.poly(
        ctx,
        [
          [-16, -11],
          [14, -10],
          [24, 0],
          [14, 10],
          [-16, 11]
        ],
        { closed: true, fill: S.INK, width: 2.5, seed: b.seed + 4 }
      );
      // Speed streaks
      S.line(ctx, -56, -16, -26, -16, { width: 2.5, seed: b.seed + 5 });
      S.line(ctx, -64, 0, -28, 0, { width: 3, seed: b.seed + 6 });
      S.line(ctx, -56, 16, -26, 16, { width: 2.5, seed: b.seed + 7 });
    } else {
      // Exact rectangular dash bullet from Graham's drawing!
      S.rect(ctx, -12, -4.5, 24, 9, {
        fill: S.PAPER,
        width: 2.7,
        seed: b.seed,
        jitter: 0.9
      });
      // Tiny trailing speed tick
      S.line(ctx, -20, 0, -15, 0, { width: 2, seed: b.seed + 11, jitter: 0.5 });
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------
  // 3. FLOATING BOWL PLATFORM WITH '+' STEM (exact match!)
  // ------------------------------------------------------------------
  function drawBowlPlatform(ctx, plat, time) {
    const bob = plat.bobAmp ? Math.sin(time * (plat.bobSpeed || 2.1) + (plat.bobPhase || 0)) * plat.bobAmp : 0;
    const x = plat.x;
    const y = plat.y + bob;
    const w = plat.w;
    const cx = x + w * 0.5;
    const depth = plat.depth || 42;

    // Rounded D-bowl shape: flat top, smooth U-shaped bottom
    const pts = [[x, y], [x + w, y]];
    const steps = 12;
    for (let i = 1; i < steps; i++) {
      const a = (i / steps) * Math.PI;
      pts.push([
        cx + Math.cos(a) * (w * 0.5),
        y + Math.sin(a) * depth
      ]);
    }
    S.poly(ctx, pts, {
      closed: true,
      fill: S.PAPER,
      width: 3.4,
      seed: plat.seed || 301,
      jitter: 1.3
    });

    // Subtle double top rim so standable surface reads crisply
    S.line(ctx, x + 5, y + 3.5, x + w - 5, y + 3.5, {
      stroke: S.INK_MID,
      width: 1.6,
      seed: (plat.seed || 301) + 4,
      jitter: 0.7
    });

    // Iconic '+' stem hanging under the bowl!
    const stemTop = y + depth;
    const stemBot = stemTop + 26;
    S.line(ctx, cx, stemTop, cx, stemBot, { width: 3.1, seed: (plat.seed || 301) + 8, jitter: 0.9 });
    S.line(ctx, cx - 12, stemTop + 14, cx + 12, stemTop + 14, { width: 3.1, seed: (plat.seed || 301) + 12, jitter: 0.9 });
  }

  // ------------------------------------------------------------------
  // 4. FLOATING CHOMPER CUBE (jagged teeth box from drawing!)
  // ------------------------------------------------------------------
  function drawChomper(ctx, e, time) {
    const snap = Math.sin(time * 7.5 + (e.seed || 0));
    const openAmt = 0.35 + (snap + 1) * 0.32; // jaws open & shut
    const halfW = (e.w || 46) * 0.5;
    const halfH = (e.h || 44) * 0.5;
    const hit = e.hitFlash > 0;

    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(Math.sin(time * 4 + e.seed) * 0.08);

    // Outer boxy rounded frame
    S.poly(
      ctx,
      [
        [-halfW, -halfH],
        [halfW, -halfH],
        [halfW + 3, 0],
        [halfW, halfH],
        [-halfW, halfH],
        [-halfW - 3, 0]
      ],
      {
        closed: true,
        fill: hit ? S.INK : S.PAPER,
        stroke: hit ? S.PAPER : S.INK,
        width: 3.2,
        seed: e.seed || 401,
        jitter: 1.3
      }
    );

    const strokeCol = hit ? S.PAPER : S.INK;
    // Top jagged teeth \/\/\/
    const toothCount = 3;
    const innerL = -halfW + 6;
    const innerR = halfW - 6;
    const span = innerR - innerL;
    const topY = -halfH + 4;
    const botY = halfH - 4;
    const biteDepth = 10 + (1 - openAmt) * 10;

    const topPts = [[innerL, topY]];
    for (let i = 0; i < toothCount; i++) {
      const xMid = innerL + ((i + 0.5) / toothCount) * span;
      const xEnd = innerL + ((i + 1) / toothCount) * span;
      topPts.push([xMid, topY + biteDepth]);
      topPts.push([xEnd, topY]);
    }
    S.poly(ctx, topPts, { stroke: strokeCol, width: 2.7, seed: e.seed + 10, jitter: 0.9 });

    // Bottom jagged teeth /\/\/\
    const botPts = [[innerL, botY]];
    for (let i = 0; i < toothCount; i++) {
      const xMid = innerL + ((i + 0.5) / toothCount) * span;
      const xEnd = innerL + ((i + 1) / toothCount) * span;
      botPts.push([xMid, botY - biteDepth]);
      botPts.push([xEnd, botY]);
    }
    S.poly(ctx, botPts, { stroke: strokeCol, width: 2.7, seed: e.seed + 20, jitter: 0.9 });

    // Little comic chomp accent lines when jaws snap shut
    if (openAmt < 0.48) {
      S.line(ctx, -halfW - 10, -8, -halfW - 5, -5, { width: 2, seed: e.seed + 31 });
      S.line(ctx, halfW + 10, 8, halfW + 5, 5, { width: 2, seed: e.seed + 32 });
    }

    ctx.restore();
  }

  // ------------------------------------------------------------------
  // 5. WINGED SEED POD / FLUTTER-NUT (top-center of drawing!)
  // ------------------------------------------------------------------
  function drawWingedSeed(ctx, e, time) {
    const flap = Math.sin(time * 12 + (e.seed || 0)) * 0.32;
    const hit = e.hitFlash > 0;
    const strokeCol = hit ? S.PAPER : S.INK;
    const fillCol = hit ? S.INK : S.PAPER;

    ctx.save();
    ctx.translate(e.x, e.y);

    // Left & Right Curved Striped Wings
    [-1, 1].forEach((side, idx) => {
      ctx.save();
      ctx.translate(side * 24, -4);
      ctx.rotate(side * (-0.52 + flap));
      // Wing blade shape
      S.poly(
        ctx,
        [
          [0, -6],
          [side * 28, -14],
          [side * 38, -22],
          [side * 36, -6],
          [side * 20, 4],
          [0, 6]
        ],
        {
          closed: true,
          fill: fillCol,
          stroke: strokeCol,
          width: 2.8,
          seed: (e.seed || 501) + idx * 17,
          jitter: 1.1
        }
      );
      // Stripes across wing (exact detail from drawing!)
      for (let s = 1; s <= 4; s++) {
        const t = s / 5;
        const wx = side * (t * 34);
        const wy = -t * 14;
        S.line(ctx, wx - side * 2, wy - 7, wx + side * 2, wy + 5, {
          stroke: strokeCol,
          width: 2.1,
          seed: (e.seed || 501) + idx * 40 + s,
          jitter: 0.6
        });
      }
      ctx.restore();
    });

    // Central cracked-vein oval seed pod body
    S.ellipse(ctx, 0, 0, 30, 17, {
      fill: fillCol,
      stroke: strokeCol,
      width: 3.1,
      seed: (e.seed || 501) + 99,
      jitter: 1.2
    });

    // Cracked shell vein lines inside the seed pod (straight from Graham's drawing!)
    S.poly(ctx, [[-24, -2], [-10, 5], [2, -4], [14, 4], [25, -3]], {
      stroke: strokeCol,
      width: 2.2,
      seed: (e.seed || 501) + 111,
      jitter: 0.8
    });
    S.poly(ctx, [[-12, -13], [-6, -2], [-12, 12]], {
      stroke: strokeCol,
      width: 1.9,
      seed: (e.seed || 501) + 115,
      jitter: 0.7
    });
    S.poly(ctx, [[10, -13], [5, 0], [12, 13]], {
      stroke: strokeCol,
      width: 1.9,
      seed: (e.seed || 501) + 119,
      jitter: 0.7
    });

    ctx.restore();
  }

  // ------------------------------------------------------------------
  // 6. SCRIBBLED DARK SPIKE / BOWL-VINE SPIRE & BOSS FLOOR LOOPS
  // ------------------------------------------------------------------

  // Wild hand-drawn ballpoint scribble-loop column (matching IMG_9166.heic!)
  function drawScribbleLoopColumn(ctx, x1, y1, x2, y2, rStart, rEnd, opts) {
    const o = opts || {};
    const strokeCol = o.stroke || S.INK;
    const baseSeed = ((o.seed || 601) * 157 + S.getBoil() * 751) | 0;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 4) return;

    const loops = o.loops || Math.max(10, Math.floor(dist / 9));
    const ctrlX = o.ctrlX !== undefined ? o.ctrlX : (x1 + x2) * 0.5;
    const ctrlY = o.ctrlY !== undefined ? o.ctrlY : (y1 + y2) * 0.5;
    const lineW = o.width || 2.1;

    ctx.save();
    ctx.strokeStyle = strokeCol;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Optional soft translucent paper/ink underwash so column reads against background
    if (o.underfill) {
      ctx.beginPath();
      const leftPts = [];
      const rightPts = [];
      const segs = 10;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const inv = 1 - t;
        const px = inv * inv * x1 + 2 * inv * t * ctrlX + t * t * x2;
        const py = inv * inv * y1 + 2 * inv * t * ctrlY + t * t * y2;
        const rad = rStart + (rEnd - rStart) * t;
        leftPts.push([px - rad * 0.78, py]);
        rightPts.unshift([px + rad * 0.78, py]);
      }
      const all = leftPts.concat(rightPts);
      ctx.moveTo(all[0][0], all[0][1]);
      for (let i = 1; i < all.length; i++) ctx.lineTo(all[i][0], all[i][1]);
      ctx.closePath();
      ctx.fillStyle = o.underfill;
      ctx.fill();
    }

    // Pass 1: Continuous overlapping wild ink loops coiled up the column
    ctx.lineWidth = lineW;
    ctx.beginPath();
    for (let i = 0; i < loops; i++) {
      const t = i / Math.max(1, loops - 1);
      const inv = 1 - t;
      const cx = inv * inv * x1 + 2 * inv * t * ctrlX + t * t * x2;
      const cy = inv * inv * y1 + 2 * inv * t * ctrlY + t * t * y2;
      const rad = Math.max(4, rStart + (rEnd - rStart) * t);

      const s = baseSeed + i * 37;
      const rx = rad * (0.68 + S.hash01(s + 1) * 0.55);
      const ry = Math.max(6, rad * (0.48 + S.hash01(s + 3) * 0.58));
      const ox = S.hashSigned(s + 5) * rad * 0.34;
      const oy = S.hashSigned(s + 7) * Math.min(10, rad * 0.25);
      const tilt = S.hashSigned(s + 11) * 0.9;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const steps = 10;
      const startAng = S.hash01(s + 13) * Math.PI * 2;
      const span = Math.PI * (2.15 + S.hash01(s + 17) * 0.45);

      for (let k = 0; k <= steps; k++) {
        const a = startAng + (k / steps) * span;
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        const wx = cx + ox + lx * cosT - ly * sinT;
        const wy = cy + oy + lx * sinT + ly * cosT;
        if (k === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
    }
    ctx.stroke();

    // Pass 2: A few wild looping tendrils sweeping diagonally through the core
    ctx.lineWidth = lineW * 0.85;
    ctx.beginPath();
    const zigCount = Math.max(6, Math.floor(loops * 0.65));
    for (let i = 0; i <= zigCount; i++) {
      const t = i / zigCount;
      const inv = 1 - t;
      const cx = inv * inv * x1 + 2 * inv * t * ctrlX + t * t * x2;
      const cy = inv * inv * y1 + 2 * inv * t * ctrlY + t * t * y2;
      const rad = Math.max(3, rStart + (rEnd - rStart) * t);
      const side = i % 2 === 0 ? -1 : 1;
      const px = cx + side * rad * (0.55 + S.hash01(baseSeed + 900 + i * 19) * 0.55);
      const py = cy + S.hashSigned(baseSeed + 950 + i * 23) * 8;
      if (i === 0) ctx.moveTo(px, py);
      else {
        const prevT = (i - 0.5) / zigCount;
        const pinv = 1 - prevT;
        const mx = pinv * pinv * x1 + 2 * pinv * prevT * ctrlX + prevT * prevT * x2 + S.hashSigned(baseSeed + 1000 + i * 13) * rad * 0.9;
        const my = pinv * pinv * y1 + 2 * pinv * prevT * ctrlY + prevT * prevT * y2;
        ctx.quadraticCurveTo(mx, my, px, py);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // Boss arena continuous tangled scribble-vine floor matching IMG_9166.heic!
  function drawBossVineFloor(ctx, x1, x2, groundY, grow, time, seed) {
    const g = grow !== undefined ? grow : 1;
    if (g <= 0.04 || x2 <= x1) return;
    const baseSeed = ((seed || 3900) * 131 + S.getBoil() * 613) | 0;
    const h = 28 * g;
    const span = x2 - x1;
    const count = Math.max(8, Math.ceil(span / 26));

    ctx.save();
    // Subtle dark-tinted base strip so the tangled floor silhouette reads immediately as hazardous
    ctx.fillStyle = 'rgba(22, 22, 22, 0.09)';
    ctx.fillRect(x1, groundY - h * 0.72, span, h * 0.78);

    ctx.strokeStyle = S.INK;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Layer 1: Bold horizontal overlapping scribble loops along the floor
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const s = baseSeed + i * 41;
      const cx = x1 + (i + 0.5) * (span / count) + S.hashSigned(s + 1) * 10;
      const cy = groundY - h * (0.35 + S.hash01(s + 3) * 0.35);
      const rx = 24 + S.hash01(s + 5) * 26;
      const ry = Math.max(4, h * (0.36 + S.hash01(s + 7) * 0.38));
      const tilt = S.hashSigned(s + 9) * 0.28;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const startA = S.hash01(s + 11) * Math.PI * 2;
      const arcSpan = Math.PI * (2.2 + S.hash01(s + 13) * 0.5);
      const steps = 12;
      for (let k = 0; k <= steps; k++) {
        const a = startA + (k / steps) * arcSpan;
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        const wx = cx + lx * cosT - ly * sinT;
        const wy = cy + lx * sinT + ly * cosT;
        if (k === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
    }
    ctx.stroke();

    // Layer 2: Secondary tighter inner curls for dense ballpoint texture
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const s = baseSeed + 500 + i * 29;
      const cx = x1 + (i + 0.25) * (span / count) + S.hashSigned(s + 2) * 12;
      const cy = groundY - h * (0.25 + S.hash01(s + 4) * 0.45);
      const rx = 14 + S.hash01(s + 6) * 18;
      const ry = Math.max(3, h * (0.28 + S.hash01(s + 8) * 0.32));
      const steps = 10;
      for (let k = 0; k <= steps; k++) {
        const a = (k / steps) * Math.PI * 2.25;
        const wx = cx + Math.cos(a) * rx;
        const wy = cy + Math.sin(a) * ry;
        if (k === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // Stage 1 Boss Bowl-Vine ("spike") attack matching IMG_9166.heic!
  // layer: 'back' (rising column behind bowl), 'front' (rim warning curls + erupted spire above bowl), or omitted/'all' (both)
  function drawBowlVine(ctx, vine, time, layer) {
    if (!vine || vine.state === 'delayed') return;
    const t = time || 0;
    const drawBack = !layer || layer === 'all' || layer === 'back';
    const drawFront = !layer || layer === 'all' || layer === 'front';

    const baseY = vine.baseY !== undefined ? vine.baseY : 610;
    const bowlW = vine.bowlW || vine.width || 112;
    const bowlX = vine.bowlX !== undefined ? vine.bowlX : ((vine.x || 0) - bowlW * 0.5);
    const cx = vine.x !== undefined ? vine.x : (bowlX + bowlW * 0.5);
    const bowlY = vine.bowlY !== undefined ? vine.bowlY : (baseY - 170);
    const seed = vine.seed || 6400;
    const state = vine.state || 'warning';

    // Determine column rise (floor -> bowl rim) & spire eruption (bowl rim -> tall pointed cone above bowl)
    let riseP = vine.riseProgress !== undefined ? vine.riseProgress : 1;
    let eruptP = vine.eruptProgress !== undefined ? vine.eruptProgress : 0;

    if (vine.riseProgress === undefined) {
      if (state === 'rising' || state === 'warning') riseP = 1;
      else if (state === 'erupting' || state === 'up') riseP = 1;
      else if (state === 'retracting') riseP = Math.max(0, Math.min(1, (vine.currentHeight || 0) / Math.max(1, baseY - bowlY)));
    }
    if (vine.eruptProgress === undefined) {
      if (state === 'erupting' || state === 'up') eruptP = 1;
      else if (state === 'retracting') eruptP = Math.max(0, Math.min(1, ((vine.currentHeight || 0) - (baseY - bowlY)) / 180));
    }

    const spireH = vine.spireHeight || vine.eruptHeight || 195;
    const sway = Math.sin(t * 9 + seed) * 4;
    const colTopY = baseY - (baseY - bowlY) * Math.max(0, Math.min(1, riseP));
    const colRadBot = Math.min(44, bowlW * 0.36);
    const colRadTop = Math.min(34, bowlW * 0.28);

    // 1) BACK LAYER: Rising tangled scribble-loop vine column from floor up to the bowl
    if (drawBack && riseP > 0.03) {
      drawScribbleLoopColumn(ctx, cx, baseY + 6, cx + sway * 0.5, colTopY, colRadBot, colRadTop, {
        seed: seed + 10,
        width: 2.15,
        loops: Math.max(12, Math.floor((baseY - colTopY) / 10)),
        ctrlX: cx + Math.sin(t * 4.5 + seed) * 10,
        underfill: 'rgba(246, 243, 234, 0.35)'
      });
    }

    // 2) FRONT LAYER: Rim-wrapping warning scribble curls (right bowl in IMG_9166.heic)
    //    + Towering pointed scribble-loop spire bursting through & above bowl (middle bowl in IMG_9166.heic)
    if (drawFront) {
      const showRimCurls = (state === 'rising' && riseP > 0.62) || state === 'warning' || eruptP > 0.05;
      if (showRimCurls) {
        const pulse = state === 'warning' || state === 'rising' ? (0.85 + Math.sin(t * 20) * 0.2) : 1;
        const rimLeft = bowlX - 4;
        const rimRight = bowlX + bowlW + 4;

        // Horizontal scribble loops hugging the top rim of the bowl (exact match to right bowl in IMG_9166.heic!)
        drawScribbleLoopColumn(ctx, rimLeft, bowlY + 1, rimRight, bowlY + 1, 8 * pulse, 8 * pulse, {
          seed: seed + 70,
          width: 2.2,
          loops: 10
        });

        // Distinct dark curled knots at the left & right rim corners warning the player to jump!
        if (state === 'warning' || state === 'rising') {
          const cornerR = 11 * pulse;
          drawScribbleLoopColumn(ctx, rimLeft - 2, bowlY - 6, rimLeft + 8, bowlY + 4, cornerR, cornerR * 0.7, {
            seed: seed + 91,
            width: 2.3,
            loops: 6
          });
          drawScribbleLoopColumn(ctx, rimRight + 2, bowlY - 6, rimRight - 8, bowlY + 4, cornerR, cornerR * 0.7, {
            seed: seed + 97,
            width: 2.3,
            loops: 6
          });
        }
      }

      // Erupted towering pointed scribble-loop spire shooting straight UP above the bowl!
      if (eruptP > 0.03) {
        const curSpireH = spireH * Math.max(0, Math.min(1, eruptP));
        const apexX = cx + sway;
        const apexY = bowlY - curSpireH;
        const baseRad = Math.min(48, bowlW * 0.44);

        // Front-wrapping tangle across the bowl face so the spire bursts right through the bowl
        drawScribbleLoopColumn(ctx, cx, bowlY + 36, cx + sway * 0.3, bowlY - 4, bowlW * 0.34, baseRad * 0.92, {
          seed: seed + 130,
          width: 2.1,
          loops: 10
        });

        // Tall tapered cone of wild overlapping dark ink loops (middle bowl in IMG_9166.heic!)
        drawScribbleLoopColumn(ctx, cx, bowlY + 2, apexX, apexY, baseRad, 7, {
          seed: seed + 180,
          width: 2.35,
          loops: Math.max(14, Math.floor(curSpireH / 6.5)),
          ctrlX: cx + sway * 0.65,
          underfill: 'rgba(22, 22, 22, 0.08)'
        });

        // Tight dark coiled tip at the top apex of the spire
        S.ellipse(ctx, apexX, apexY + 6, 8, 13, {
          stroke: S.INK,
          width: 2.4,
          seed: seed + 220,
          jitter: 1.0
        });
      }
    }
  }

  function drawScribbleSpire(ctx, spire, time) {
    // Delegate Stage 1 boss bowl-vine attacks to the new IMG_9166.heic bowl-vine renderer!
    if (spire && (spire.isBowlVine || spire.bowlY !== undefined)) {
      drawBowlVine(ctx, spire, time);
      return;
    }

    const baseY = spire.baseY;
    const curH = spire.currentHeight !== undefined ? spire.currentHeight : spire.height;
    const halfW = (spire.width || 96) * 0.5;
    const cx = spire.x;

    // Telegraph rumble warning before erupting
    if (spire.state === 'warning') {
      const pulse = Math.sin(time * 24) * 0.5 + 0.5;
      // Dashed warning silhouette showing where spire will shoot up!
      ctx.save();
      ctx.setLineDash([9, 8]);
      ctx.strokeStyle = S.INK_MID;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - spire.height * 0.72);
      ctx.lineTo(cx + halfW * 0.8, baseY);
      ctx.lineTo(cx - halfW * 0.8, baseY);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Bubbling ink scribble mound at the base
      const moundH = 20 + pulse * 14;
      S.scribbleTriangle(ctx, cx, baseY - moundH, cx - halfW * 0.75, cx + halfW * 0.75, baseY, {
        seed: spire.seed || 601,
        strokes: 16,
        scribbleWidth: 2.6
      });

      // Clear hand-drawn "!" badge above rumble
      S.circle(ctx, cx, baseY - 56 - pulse * 6, 16, { fill: S.PAPER, width: 2.8, seed: spire.seed + 5 });
      S.text(ctx, '!', cx, baseY - 55 - pulse * 6, { size: 22 });
      return;
    }

    if (curH <= 4) return;

    const hit = spire.hitFlash > 0;
    const apexX = cx + Math.sin(time * 9 + (spire.seed || 0)) * 4;
    const apexY = baseY - curH;

    S.scribbleTriangle(ctx, apexX, apexY, cx - halfW, cx + halfW, baseY, {
      seed: spire.seed || 601,
      strokes: Math.max(24, Math.floor(curH * 0.24)),
      scribbleWidth: hit ? 1.8 : 3.0,
      stroke: hit ? S.INK_MID : S.INK,
      underfill: hit ? 'rgba(246, 243, 234, 0.75)' : 'rgba(20, 20, 20, 0.28)'
    });

    // Optional crack indicators when a destructible bramble is damaged
    if (spire.destructible && spire.hp < spire.maxHp) {
      const dmgFrac = 1 - spire.hp / spire.maxHp;
      const crackCount = Math.ceil(dmgFrac * 3);
      for (let i = 0; i < crackCount; i++) {
        const cy = baseY - curH * (0.28 + i * 0.22);
        S.poly(
          ctx,
          [
            [cx - halfW * 0.45, cy - 8],
            [cx - 4, cy + 4],
            [cx + 6, cy - 5],
            [cx + halfW * 0.45, cy + 7]
          ],
          { stroke: S.PAPER, width: 3.4, seed: spire.seed + 70 + i }
        );
      }
    }
  }

  // ------------------------------------------------------------------
  // 7. WIGGLING CURVING VINE (beside sunflower in drawing!)
  // ------------------------------------------------------------------
  function drawWigglingVine(ctx, vine, time) {
    const h = vine.currentHeight !== undefined ? vine.currentHeight : vine.height;
    if (h <= 4) return;
    const sway = Math.sin(time * 3.4 + (vine.seed || 0)) * 16;
    const baseY = vine.baseY;
    const x = vine.x;
    const hit = vine.hitFlash > 0;
    const fill = hit ? S.INK : S.PAPER;
    const stroke = hit ? S.PAPER : S.INK;

    const leftSide = [];
    const rightSide = [];
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const vy = baseY - t * h;
      const curve = Math.sin(t * Math.PI * 1.65) * (sway + 12 * (vine.curveDir || 1)) + Math.sin(t * Math.PI) * (vine.curveDir || 1) * 16;
      const halfThick = (1 - t * 0.48) * 11;
      leftSide.push([x + curve - halfThick, vy]);
      rightSide.unshift([x + curve + halfThick, vy]);
    }
    // Rounded curled bud tip
    const tipX = x + Math.sin(1.65 * Math.PI) * (sway + 12 * (vine.curveDir || 1));
    const tipY = baseY - h;
    S.poly(ctx, leftSide.concat(rightSide), {
      closed: true,
      fill,
      stroke,
      width: 3,
      seed: vine.seed || 701,
      jitter: 1.1
    });
    S.circle(ctx, tipX, tipY - 3, 9, {
      fill,
      stroke,
      width: 2.8,
      seed: (vine.seed || 701) + 7
    });
  }

  // ------------------------------------------------------------------
  // 8. GIANT SUNFLOWER BOSS — "FLOWER FURY" (matching IMG_9166.heic!)
  // ------------------------------------------------------------------
  function drawFlowerBoss(ctx, boss, time) {
    const baseX = boss.baseX;
    const baseY = boss.baseY;
    const headX = boss.headX;
    const headY = boss.headY;
    const headR = boss.headRadius || 76;
    const hit = boss.hitFlash > 0;
    const fillCol = hit ? S.INK : S.PAPER;
    const strokeCol = hit ? S.PAPER : S.INK;

    // --- Tall Wild Tangled Scribble-Loop Vine Stem/Body (matching IMG_9166.heic!) ---
    const ctrlX = (baseX + headX) * 0.5 + Math.sin(time * 2.8) * 16;
    const ctrlY = (baseY + headY) * 0.5;
    const neckY = Math.min(baseY - 12, headY + headR * 0.72);
    drawScribbleLoopColumn(ctx, baseX, baseY + 6, headX, neckY, 44, 34, {
      stroke: hit ? S.INK_MID : S.INK,
      width: hit ? 1.9 : 2.35,
      seed: 801,
      ctrlX,
      ctrlY,
      loops: Math.max(18, Math.floor(Math.hypot(headX - baseX, neckY - baseY) / 9.5)),
      underfill: hit ? 'rgba(22, 22, 22, 0.28)' : 'rgba(246, 243, 234, 0.55)'
    });

    // --- Spiky Triangular Flower Petals around head (exact match to IMG_9166.heic!) ---
    ctx.save();
    ctx.translate(headX, headY);
    const petalRot = boss.state === 'ko'
      ? Math.sin(time * 3) * 0.1
      : Math.sin(time * 2.4) * 0.06;
    ctx.rotate(petalRot);

    const petalCount = 15;
    const droop = boss.state === 'ko' ? 0.85 : 1;
    for (let i = 0; i < petalCount; i++) {
      const a = (i / petalCount) * Math.PI * 2;
      const seed = 850 + i * 7;
      const tipLen = (headR + 28 + S.hash01(seed) * 14) * droop;
      const halfSpread = (Math.PI / petalCount) * 0.96;
      const baseR = headR - 4;
      const lean = S.hashSigned(seed + 2) * 0.08;

      const p1 = [Math.cos(a - halfSpread) * baseR, Math.sin(a - halfSpread) * baseR];
      const pTip = [Math.cos(a + lean) * tipLen, Math.sin(a + lean) * tipLen];
      const p2 = [Math.cos(a + halfSpread) * baseR, Math.sin(a + halfSpread) * baseR];

      S.poly(ctx, [p1, pTip, p2], {
        closed: true,
        fill: fillCol,
        stroke: strokeCol,
        width: 3.0,
        seed,
        jitter: 1.15
      });
    }

    // --- Big Round Face ---
    S.circle(ctx, 0, 0, headR, {
      fill: fillCol,
      stroke: strokeCol,
      width: 3.6,
      seed: 899,
      jitter: 1.35
    });

    // --- Expressive Face matching IMG_9166.heic (big solid dark oval eyes + wide toothy grin!) ---
    const expr = boss.expression || 'happy';
    if (expr === 'ko') {
      // Dizzy cartoon spiral eyes (@ @) + wobbly mouth!
      drawSpiral(ctx, -22, -16, 15, strokeCol, 910);
      drawSpiral(ctx, 20, -16, 15, strokeCol, 920);
      S.poly(
        ctx,
        [[-30, 22], [-15, 14], [0, 26], [15, 14], [30, 22]],
        { stroke: strokeCol, width: 3.4, seed: 930 }
      );
      // Orbiting dizzy stars above head
      for (let i = 0; i < 3; i++) {
        const sa = time * 4 + (i * Math.PI * 2) / 3;
        drawMiniStar(ctx, Math.cos(sa) * 58, -headR - 28 + Math.sin(sa) * 14, 11, S.INK, 940 + i);
      }
    } else if (expr === 'windup' || expr === 'spit') {
      // Mischievous tilted brows + big solid dark oval eyes + open O mouth firing!
      S.line(ctx, -34, -40, -10, -30, { stroke: strokeCol, width: 3.6, seed: 951 });
      S.line(ctx, 34, -40, 10, -30, { stroke: strokeCol, width: 3.6, seed: 952 });
      drawFlowerEye(ctx, -22, -14, 13, 20, hit, 953);
      drawFlowerEye(ctx, 22, -14, 13, 20, hit, 954);
      S.ellipse(ctx, 0, 26, 22, 18, {
        fill: hit ? S.PAPER : S.INK,
        stroke: strokeCol,
        width: 3.2,
        seed: 955
      });
      // Action / windup comic burst lines around petals
      S.burst(ctx, 0, 0, headR + 40, headR + 58, 8, {
        stroke: S.INK,
        width: 2.6,
        rotation: time * 2,
        seed: 958
      });
    } else {
      // Iconic IMG_9166.heic Face: two big solid dark oval eyes + wide curved toothy grin!
      if (expr === 'phase2' || expr === 'lunge') {
        S.line(ctx, -36, -42, -10, -33, { stroke: strokeCol, width: 3.6, seed: 961 });
        S.line(ctx, 36, -42, 10, -33, { stroke: strokeCol, width: 3.6, seed: 962 });
      }
      drawFlowerEye(ctx, -22, -14, 13.5, 21, hit, 971);
      drawFlowerEye(ctx, 21, -14, 14.5, 22, hit, 972);

      // Wide curved toothy grin (matching IMG_9166.heic!)
      const mouthW = expr === 'phase2' || expr === 'lunge' ? 42 : 36;
      const mouthH = expr === 'phase2' || expr === 'lunge' ? 28 : 23;
      S.ellipse(ctx, 0, 14, mouthW, mouthH, {
        startAngle: 0.08,
        endAngle: Math.PI - 0.08,
        closed: true,
        fill: fillCol,
        stroke: strokeCol,
        width: 3.4,
        seed: 973,
        jitter: 0.9
      });
      // Vertical cartoon teeth dividers inside the smile
      const toothXs = expr === 'phase2' || expr === 'lunge'
        ? [-26, -13, 0, 13, 26]
        : [-22, -11, 0, 11, 22];
      for (let i = 0; i < toothXs.length; i++) {
        const tx = toothXs[i];
        const frac = Math.sqrt(Math.max(0, 1 - (tx * tx) / (mouthW * mouthW)));
        S.line(ctx, tx, 15, tx, 14 + mouthH * frac - 2, {
          stroke: strokeCol,
          width: 2.1,
          seed: 975 + i,
          jitter: 0.5
        });
      }
      // Mid-grin horizontal teeth bite line for extra toothy character
      S.line(ctx, -mouthW * 0.82, 14 + mouthH * 0.44, mouthW * 0.82, 14 + mouthH * 0.44, {
        stroke: strokeCol,
        width: 1.7,
        seed: 982,
        jitter: 0.6
      });
    }

    ctx.restore();
  }

  function drawFlowerEye(ctx, cx, cy, rx, ry, hit, seed) {
    const eyeFill = hit ? S.PAPER : S.INK;
    const eyeStroke = hit ? S.PAPER : S.INK;
    S.ellipse(ctx, cx, cy, rx, ry, {
      fill: eyeFill,
      stroke: eyeStroke,
      width: 2.8,
      seed,
      jitter: 0.9
    });
    // Tiny subtle notebook pen-glint dot so the dark oval eyes feel alive
    S.circle(ctx, cx - rx * 0.25, cy - ry * 0.28, 2.6, {
      fill: hit ? S.INK : S.PAPER,
      stroke: 'none',
      seed: seed + 10
    });
  }

  function drawSpiral(ctx, cx, cy, maxR, stroke, seed) {
    const pts = [];
    const steps = 22;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * Math.PI * 4.5;
      const r = t * maxR;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    S.poly(ctx, pts, { stroke, width: 2.7, seed, jitter: 0.5 });
  }

  function drawMiniStar(ctx, cx, cy, r, fill, seed) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? r : r * 0.44;
      pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
    S.poly(ctx, pts, { closed: true, fill: S.PAPER, stroke: fill || S.INK, width: 2.3, seed, jitter: 0.6 });
  }

  // ------------------------------------------------------------------
  // 9. PROJECTILES, PARRY STAR-SEEDS, COLLECTIBLES & STAGE PROPS
  // ------------------------------------------------------------------
  function drawEnemyProjectile(ctx, proj, time) {
    if (
      proj &&
      (proj.kind === 'fireball' ||
        proj.kind === 'pinkRing' ||
        proj.kind === 'parrySpark' ||
        proj.kind === 'ember' ||
        proj.kind === 'zigBeam' ||
        proj.kind === 'beam' ||
        proj.kind === 'lightning' ||
        proj.kind === 'smokeRing' ||
        proj.kind === 'puff')
    ) {
      drawDragonProjectile(ctx, proj, time);
      return;
    }

    ctx.save();
    ctx.translate(proj.x, proj.y);

    if (proj.parryable) {
      // Unmistakable high-contrast B&W Parryable Star-Seed!
      const rot = time * 3.8 + (proj.seed || 0);
      const pulse = 1 + Math.sin(time * 10) * 0.1;
      ctx.scale(pulse, pulse);

      // Pulsing outer dashed halo
      ctx.save();
      ctx.rotate(-rot * 0.6);
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = S.INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, proj.r + 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Solid black star badge with bold white paper star core
      ctx.rotate(rot);
      const outer = [];
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rad = i % 2 === 0 ? proj.r + 4 : proj.r * 0.56;
        outer.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
      S.poly(ctx, outer, { closed: true, fill: S.INK, stroke: S.INK, width: 2.6, seed: proj.seed || 1001 });
      drawMiniStar(ctx, 0, 0, proj.r * 0.62, S.PAPER, (proj.seed || 1001) + 3);
    } else if (proj.kind === 'spikyBall') {
      // Hand-drawn little ball with sharp spikes sticking out all around!
      const r = proj.r || 18;
      const rot = time * 3.4 + (proj.seed || 0);
      ctx.rotate(rot);
      const spikes = 8;
      const bodyR = r * 0.72;
      const tipR = r * 1.24;
      for (let i = 0; i < spikes; i++) {
        const a = (i / spikes) * Math.PI * 2;
        const spread = 0.24;
        S.poly(
          ctx,
          [
            [Math.cos(a - spread) * (bodyR - 2), Math.sin(a - spread) * (bodyR - 2)],
            [Math.cos(a) * tipR, Math.sin(a) * tipR],
            [Math.cos(a + spread) * (bodyR - 2), Math.sin(a + spread) * (bodyR - 2)]
          ],
          { closed: true, fill: S.INK, stroke: S.INK, width: 2.2, seed: (proj.seed || 1050) + i * 3, jitter: 0.7 }
        );
      }
      S.circle(ctx, 0, 0, bodyR, { fill: S.PAPER, stroke: S.INK, width: 3.1, seed: (proj.seed || 1050) + 40, jitter: 1.0 });
      // Subtle inner scribble core so the spiky ball pops crisply
      S.circle(ctx, 0, 0, bodyR * 0.44, { fill: S.INK, stroke: 'none', seed: (proj.seed || 1050) + 45 });
    } else if (proj.kind === 'pollen') {
      // Fluffy hand-drawn dandelion/pollen puff
      S.circle(ctx, 0, 0, proj.r, { fill: S.PAPER, width: 2.6, seed: proj.seed || 1010 });
      S.burst(ctx, 0, 0, proj.r - 1, proj.r + 7, 8, {
        width: 1.9,
        rotation: time * 2,
        seed: (proj.seed || 1010) + 2
      });
      S.circle(ctx, 0, 0, 4, { fill: S.INK, stroke: 'none', seed: (proj.seed || 1010) + 4 });
    } else {
      // Falling hand-drawn seed teardrop
      const ang = Math.atan2(proj.vy, proj.vx) - Math.PI * 0.5;
      ctx.rotate(ang);
      S.poly(
        ctx,
        [
          [0, -proj.r - 4],
          [proj.r * 0.85, 2],
          [0, proj.r + 2],
          [-proj.r * 0.85, 2]
        ],
        { closed: true, fill: S.PAPER, width: 2.8, seed: proj.seed || 1020 }
      );
      S.line(ctx, 0, -proj.r + 2, 0, proj.r - 3, { width: 1.8, seed: (proj.seed || 1020) + 5 });
    }
    ctx.restore();
  }

  function drawCoin(ctx, c, time) {
    const bob = Math.sin(time * 4.5 + c.seed) * 5;
    const spinW = 0.55 + Math.abs(Math.cos(time * 3.2 + c.seed)) * 0.45;
    ctx.save();
    ctx.translate(c.x, c.y + bob);
    S.ellipse(ctx, 0, 0, 16 * spinW, 17, { fill: S.PAPER, width: 3, seed: c.seed });
    S.ellipse(ctx, 0, 0, 11 * spinW, 12, { fill: 'none', width: 1.6, seed: c.seed + 3 });
    if (spinW > 0.72) {
      drawMiniStar(ctx, 0, 0, 6.5, S.INK, c.seed + 7);
    }
    ctx.restore();
  }

  function drawHealCup(ctx, item, time) {
    const bob = Math.sin(time * 4 + item.seed) * 6;
    ctx.save();
    ctx.translate(item.x, item.y + bob);

    // Sparkle halo
    S.burst(ctx, 0, 0, 23, 30, 6, { width: 2, rotation: time * 1.4, seed: item.seed + 1 });
    // Mini Cup icon
    S.poly(
      ctx,
      [[-15, -11], [15, -11], [13, 6], [6, 13], [-6, 13], [-13, 6]],
      { closed: true, fill: S.PAPER, width: 2.9, seed: item.seed + 2 }
    );
    // Cute cup handle
    S.ellipse(ctx, 15, -2, 6, 7, { startAngle: -Math.PI * 0.5, endAngle: Math.PI * 0.5, width: 2.6, seed: item.seed + 3 });
    // Bold '+' heart cross inside
    S.line(ctx, 0, -6, 0, 7, { width: 3.2, seed: item.seed + 4 });
    S.line(ctx, -6, 0.5, 6, 0.5, { width: 3.2, seed: item.seed + 5 });

    ctx.restore();
  }

  function drawCheckpoint(ctx, cp, time) {
    const x = cp.x;
    const y = cp.y;
    // Wooden sketched flagpole
    S.line(ctx, x, y, x, y - 108, { width: 4, seed: 1101 });
    S.circle(ctx, x, y - 112, 6, { fill: S.PAPER, width: 2.6, seed: 1102 });

    const wave = cp.active ? Math.sin(time * 8) * 5 : 0;
    const flagY = cp.active ? y - 104 : y - 52;
    S.poly(
      ctx,
      [
        [x + 2, flagY],
        [x + 64, flagY + 14 + wave],
        [x + 2, flagY + 30]
      ],
      {
        closed: true,
        fill: cp.active ? S.INK : S.PAPER,
        width: 3,
        seed: 1105
      }
    );

    if (cp.active) {
      S.text(ctx, '存档点', x + 26, flagY + 15 + wave * 0.4, {
        size: 13,
        color: S.PAPER
      });
    }
  }

  // ------------------------------------------------------------------
  // 10. GROUND, THORNS & SKETCHBOOK BACKGROUND DOODLES
  // ------------------------------------------------------------------
  function drawBackground(ctx, w, h, camX, time, bossMode) {
    S.drawPaperBackground(ctx, w, h, camX);

    // Distant sketched notebook clouds (slow parallax 0.18)
    const cloudSpan = 420;
    const startCloud = Math.floor((camX * 0.18) / cloudSpan) - 1;
    for (let i = startCloud; i <= startCloud + 5; i++) {
      const cx = i * cloudSpan - camX * 0.18 + 160;
      const cy = 95 + ((Math.abs(i * 53) % 3) * 42) + Math.sin(time * 0.6 + i) * 4;
      drawDoodleCloud(ctx, cx, cy, 0.85 + (Math.abs(i * 17) % 3) * 0.18, 2000 + i * 11);
    }

    // Faint distant rolling sketchbook hills (parallax 0.35)
    const hillSpan = 520;
    const startHill = Math.floor((camX * 0.35) / hillSpan) - 1;
    ctx.save();
    for (let i = startHill; i <= startHill + 4; i++) {
      const hx = i * hillSpan - camX * 0.35;
      const hy = 590;
      const hh = 90 + (Math.abs(i * 37) % 3) * 34;
      S.ellipse(ctx, hx + hillSpan * 0.5, hy + 40, hillSpan * 0.56, hh + 40, {
        startAngle: Math.PI,
        endAngle: Math.PI * 2,
        stroke: S.INK_FAINT,
        width: 2.2,
        seed: 2200 + i * 13,
        jitter: 1.8
      });

      // Tiny background sketched wildflowers on hill crests
      const fx = hx + hillSpan * 0.5 + (i % 2 === 0 ? -40 : 60);
      const fy = hy - hh * 0.45;
      S.line(ctx, fx, fy + 24, fx, fy, { stroke: S.INK_FAINT, width: 1.7, seed: 2300 + i });
      S.circle(ctx, fx, fy - 4, 7, { stroke: S.INK_FAINT, width: 1.7, seed: 2301 + i });
    }

    // Midground faint wooden fence posts (parallax 0.55)
    if (!bossMode) {
      const postGap = 190;
      const startPost = Math.floor((camX * 0.55) / postGap) - 1;
      const fenceY = 582;
      S.line(ctx, 0, fenceY - 26, w, fenceY - 26, { stroke: S.INK_FAINT, width: 1.5, seed: 2401, jitter: 1.1 });
      S.line(ctx, 0, fenceY - 10, w, fenceY - 10, { stroke: S.INK_FAINT, width: 1.5, seed: 2402, jitter: 1.1 });
      for (let i = startPost; i <= startPost + 9; i++) {
        const px = i * postGap - camX * 0.55;
        S.rect(ctx, px - 5, fenceY - 40, 10, 44, {
          fill: 'none',
          stroke: S.INK_FAINT,
          width: 1.6,
          seed: 2420 + i
        });
      }
    }
    ctx.restore();
  }

  function drawDoodleCloud(ctx, cx, cy, scale, seed) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    S.poly(
      ctx,
      [
        [-58, 14],
        [-64, 0],
        [-48, -14],
        [-28, -12],
        [-14, -28],
        [14, -26],
        [28, -10],
        [52, -12],
        [62, 4],
        [50, 16],
        [-58, 14]
      ],
      {
        closed: true,
        fill: 'none',
        stroke: S.INK_FAINT,
        width: 2.2,
        seed,
        jitter: 1.5
      }
    );
    ctx.restore();
  }

  function drawGround(ctx, camX, viewW, groundY, thornZones, stageWidth) {
    const startX = Math.max(-100, Math.floor(camX / 80) * 80 - 80);
    const endX = Math.min(stageWidth + 200, camX + viewW + 160);

    // Fill paper below ground so underground parts stay crisp
    ctx.fillStyle = S.PAPER;
    ctx.fillRect(startX, groundY, endX - startX, 220);

    // Main wobbly hand-drawn ground line (matching bottom of Graham's drawing!)
    for (let x = startX; x < endX; x += 160) {
      S.line(ctx, x, groundY, x + 160, groundY, {
        width: 3.6,
        seed: 3000 + Math.floor(x / 160) * 7,
        jitter: 1.5
      });
    }

    // Subtle sketchbook grass tufts along safe ground
    for (let x = startX; x < endX; x += 44) {
      if (isInsideThorn(x, thornZones)) continue;
      const seed = 3400 + Math.floor(x / 44) * 13;
      const h = 11 + S.hash01(seed) * 11;
      const w = 12 + S.hash01(seed + 1) * 8;
      S.poly(
        ctx,
        [
          [x, groundY],
          [x + w * 0.5, groundY - h],
          [x + w, groundY]
        ],
        { stroke: S.INK_MID, width: 2.1, seed, jitter: 0.9 }
      );
    }

    // Spiky inked thorn patches (or wild tangled scribble-vine floor for Flower Fury boss arena!)
    for (let z = 0; z < thornZones.length; z++) {
      const tz = thornZones[z];
      if (!tz.active) continue;
      if (tz.x2 < startX || tz.x1 > endX) continue;
      const grow = tz.grow !== undefined ? tz.grow : 1;
      if (grow <= 0.05) continue;

      if (tz.isBossFloor) {
        drawBossVineFloor(
          ctx,
          Math.max(startX, tz.x1),
          Math.min(endX, tz.x2),
          groundY,
          grow,
          0,
          3800 + z * 200
        );
        continue;
      }

      const step = 28;
      const count = Math.max(2, Math.floor((tz.x2 - tz.x1) / step));
      const actualStep = (tz.x2 - tz.x1) / count;

      for (let i = 0; i < count; i++) {
        const tx = tz.x1 + i * actualStep;
        const seed = 3800 + z * 200 + i * 11;
        const th = (30 + S.hash01(seed) * 16) * grow;
        const lean = S.hashSigned(seed + 3) * 5;

        // Sharp dark-shaded thorn tooth
        S.poly(
          ctx,
          [
            [tx + 1, groundY],
            [tx + actualStep * 0.5 + lean, groundY - th],
            [tx + actualStep - 1, groundY]
          ],
          {
            closed: true,
            fill: S.PAPER,
            stroke: S.INK,
            width: 3.1,
            seed,
            jitter: 1.0
          }
        );
        // Dark inner hatch scribble inside each dangerous thorn so hazards pop from safe grass!
        S.line(ctx, tx + actualStep * 0.32, groundY - 3, tx + actualStep * 0.5 + lean * 0.7, groundY - th * 0.72, {
          width: 2.2,
          seed: seed + 19
        });
        S.line(ctx, tx + actualStep * 0.62, groundY - 3, tx + actualStep * 0.5 + lean * 0.7, groundY - th * 0.65, {
          width: 2.2,
          seed: seed + 23
        });
      }
    }

    // Subtle sketchy earth hash marks below the ground line
    for (let x = startX; x < endX; x += 68) {
      const seed = 4200 + Math.floor(x / 68) * 17;
      const yOff = 18 + S.hash01(seed) * 32;
      S.line(ctx, x, groundY + yOff, x + 22 + S.hash01(seed + 1) * 16, groundY + yOff + 2, {
        stroke: S.INK_FAINT,
        width: 1.6,
        seed
      });
    }
  }

  function isInsideThorn(x, thornZones) {
    for (let i = 0; i < thornZones.length; i++) {
      const tz = thornZones[i];
      if (tz.active && x >= tz.x1 - 14 && x <= tz.x2 + 14) return true;
    }
    return false;
  }

  function drawSignpost(ctx, sign) {
    const x = sign.x;
    const y = sign.y;
    const bw = sign.w || 195;
    const bh = sign.h || 58;
    // Wooden post
    S.line(ctx, x, y, x, y - 92, { width: 4, seed: sign.seed + 1 });
    // Sketchy wooden board
    S.rect(ctx, x - bw * 0.5, y - 92 - bh * 0.5, bw, bh, {
      fill: S.PAPER,
      width: 3,
      seed: sign.seed + 2
    });
    const lines = Array.isArray(sign.text) ? sign.text : [sign.text];
    lines.forEach((ln, idx) => {
      const ly = y - 92 + (idx - (lines.length - 1) * 0.5) * 20;
      S.text(ctx, ln, x, ly, { size: 15, color: S.INK });
    });
  }

  function drawSolidLedge(ctx, ledge) {
    // Elevated hand-drawn grassy earth shelf
    S.rect(ctx, ledge.x, ledge.y, ledge.w, ledge.h, {
      fill: S.PAPER,
      width: 3.4,
      seed: ledge.seed || 4500
    });
    S.hatchRect(ctx, ledge.x + 6, ledge.y + 12, ledge.w - 12, ledge.h - 18, {
      stroke: S.INK_FAINT,
      step: 16,
      width: 1.5,
      seed: (ledge.seed || 4500) + 5
    });
    // Little grass blades along ledge top
    for (let gx = ledge.x + 14; gx < ledge.x + ledge.w - 18; gx += 34) {
      S.poly(
        ctx,
        [
          [gx, ledge.y],
          [gx + 6, ledge.y - 11],
          [gx + 12, ledge.y]
        ],
        { stroke: S.INK_MID, width: 2, seed: 4600 + Math.floor(gx) }
      );
    }
  }

  // ------------------------------------------------------------------
  // 11. STAGE 2: CLOUD PLATFORMS, SKY BACKDROP & DRAGON PROJECTILES
  // ------------------------------------------------------------------
  function drawCloudPlatform(ctx, cloud, time) {
    const t = time || 0;
    const bob = cloud.bobAmp !== undefined
      ? Math.sin(t * (cloud.bobSpeed || 1.9) + (cloud.bobPhase || 0)) * cloud.bobAmp
      : Math.sin(t * 1.9 + (cloud.seed || 0) * 0.17) * 3;
    const dip = cloud.bounceOffset || 0;
    const x = cloud.x;
    const y = cloud.y + bob + dip;
    const w = cloud.w || 140;
    const depth = cloud.depth || cloud.h || 44;
    const seed = cloud.seed || 3100;
    const lobes = cloud.lobes || (w >= 165 ? 4 : 3);

    // Build flat-top, 3-to-4 scalloped puffy-bottom cloud silhouette matching IMG_9165.heic
    const pts = [];
    // Slight top shelf overhang on left & right just like Graham's drawing
    const overhang = 5;
    pts.push([x - overhang, y]);
    pts.push([x + w + overhang, y]);
    pts.push([x + w, y + 6]);

    // Scalloped bottom lobes running right-to-left so polygon winds cleanly
    const lobeW = w / lobes;
    const segsPerLobe = 7;
    for (let l = lobes - 1; l >= 0; l--) {
      const lx0 = x + l * lobeW;
      const lx1 = lx0 + lobeW;
      // Middle lobe(s) dip slightly deeper for natural hand-drawn silhouette
      const centerDist = Math.abs((l + 0.5) / lobes - 0.5) * 2;
      const lobeDepth = depth * (1.06 - centerDist * 0.22);
      const pinchY = y + depth * 0.42;

      for (let s = 0; s <= segsPerLobe; s++) {
        // Skip duplicate cusp vertices between adjacent lobes
        if (l < lobes - 1 && s === 0) continue;
        const u = s / segsPerLobe; // 0 (right) -> 1 (left)
        const px = lx1 - u * lobeW;
        // Smooth U-shaped puffy lobe curve with crisp pinch between lobes
        const arc = Math.sin(u * Math.PI);
        const edgeDip = (l === 0 && s === segsPerLobe) || (l === lobes - 1 && s === 0) ? 0.16 : 0.42;
        const py = y + depth * edgeDip + Math.pow(arc, 0.78) * (lobeDepth - depth * 0.28);
        // Keep interior cusps pinched upward like the drawing
        if ((s === 0 && l < lobes - 1) || (s === segsPerLobe && l > 0)) {
          pts.push([px, pinchY]);
        } else {
          pts.push([px, py]);
        }
      }
    }
    pts.push([x, y + 6]);

    // Soft sky-white cloud fill + subtle sky underside tint
    ctx.save();
    S.poly(ctx, pts, {
      closed: true,
      fill: '#fcfbf7',
      stroke: 'none',
      seed,
      jitter: 1.15
    });

    // Pale sky-blue bottom shading clipped inside the cloud silhouette
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.closePath();
    ctx.clip();
    const shade = ctx.createLinearGradient(x, y, x, y + depth * 1.15);
    shade.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
    shade.addColorStop(0.52, 'rgba(175, 212, 240, 0.08)');
    shade.addColorStop(1, 'rgba(130, 182, 224, 0.26)');
    ctx.fillStyle = shade;
    ctx.fillRect(x - 10, y - 4, w + 20, depth + 24);
    ctx.restore();

    // Crisp hand-drawn notebook ink outline
    S.poly(ctx, pts, {
      closed: true,
      fill: 'none',
      stroke: S.INK,
      width: 3.3,
      seed,
      jitter: 1.2
    });

    // Subtle double rim line under the flat top so standable surface reads crisply
    S.line(ctx, x + 6, y + 4, x + w - 6, y + 4, {
      stroke: S.INK_LIGHT,
      width: 1.5,
      seed: seed + 13,
      jitter: 0.7
    });

    // Little sketchy crease ticks above each scallop cusp
    for (let l = 1; l < lobes; l++) {
      const cx = x + l * lobeW;
      S.line(ctx, cx, y + depth * 0.42, cx + (l % 2 === 0 ? 2 : -2), y + depth * 0.26, {
        stroke: S.INK_MID,
        width: 2.0,
        seed: seed + 30 + l * 7,
        jitter: 0.6
      });
    }
    ctx.restore();
  }

  function drawSkyBackdrop(ctx, camX, time, W, H) {
    const w = W || 1280;
    const h = H || 720;
    const t = time || 0;
    const cx = camX || 0;

    // Warm sketchbook paper texture base
    S.drawPaperBackground(ctx, w, h, cx);

    // Soft colored-pencil / watercolor sky wash over the notebook paper
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, 'rgba(150, 202, 242, 0.28)');
    skyGrad.addColorStop(0.55, 'rgba(198, 226, 246, 0.15)');
    skyGrad.addColorStop(0.84, 'rgba(232, 240, 246, 0.10)');
    skyGrad.addColorStop(1, 'rgba(165, 204, 236, 0.22)');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Far-distance drifting sketchbook clouds (very slow parallax 0.14)
    const farSpan = 440;
    const farDrift = cx * 0.14 + t * 14;
    const startFar = Math.floor(farDrift / farSpan) - 1;
    ctx.save();
    for (let i = startFar; i <= startFar + 5; i++) {
      const bx = i * farSpan - farDrift + 120;
      const by = 82 + ((Math.abs(i * 47) % 4) * 58) + Math.sin(t * 0.7 + i) * 5;
      const sc = 0.72 + (Math.abs(i * 19) % 3) * 0.2;
      drawDoodleCloud(ctx, bx, by, sc, 5100 + i * 13);
    }

    // Distant tiny hand-drawn V-birds gliding in the upper sky
    const birdSpan = 560;
    const birdDrift = cx * 0.2 + t * 26;
    const startBird = Math.floor(birdDrift / birdSpan) - 1;
    for (let i = startBird; i <= startBird + 4; i++) {
      const bbx = i * birdSpan - birdDrift + 210;
      const bby = 70 + (Math.abs(i * 61) % 3) * 44 + Math.sin(t * 2.2 + i) * 6;
      const flap = Math.sin(t * 7 + i * 2.1) * 4;
      S.poly(
        ctx,
        [
          [bbx - 11, bby - 3 + flap],
          [bbx, bby + 3],
          [bbx + 11, bby - 3 + flap]
        ],
        { stroke: S.INK_LIGHT, width: 1.6, seed: 5300 + i * 7, jitter: 0.6 }
      );
    }

    // Mid-distance soft billowing cloud bank along the bottom horizon (parallax 0.26)
    const bankSpan = 300;
    const bankDrift = cx * 0.26 + t * 22;
    const startBank = Math.floor(bankDrift / bankSpan) - 1;
    for (let i = startBank; i <= startBank + 6; i++) {
      const mx = i * bankSpan - bankDrift;
      const my = h + 18 - (Math.abs(i * 29) % 3) * 18;
      const rx = 145 + (Math.abs(i * 17) % 3) * 28;
      const ry = 68 + (Math.abs(i * 23) % 3) * 18;
      S.ellipse(ctx, mx + bankSpan * 0.5, my, rx, ry, {
        startAngle: Math.PI,
        endAngle: Math.PI * 2,
        fill: 'rgba(251, 249, 243, 0.55)',
        stroke: S.INK_FAINT,
        width: 2.0,
        seed: 5500 + i * 11,
        jitter: 1.6
      });
    }

    // Lively wind / speed streaks scrolling left so rightward auto-scroll feels crisp and readable
    const streakSpan = 260;
    const streakDrift = cx * 0.65 + t * 140;
    const startStreak = Math.floor(streakDrift / streakSpan) - 1;
    for (let i = startStreak; i <= startStreak + 7; i++) {
      const seed = 5800 + i * 19;
      const sx = i * streakSpan - streakDrift + S.hash01(seed) * 110;
      const sy = 64 + S.hash01(seed + 3) * (h - 150);
      const len = 42 + S.hash01(seed + 5) * 68;
      ctx.globalAlpha = 0.34;
      S.line(ctx, sx, sy, sx + len, sy, {
        stroke: S.INK_LIGHT,
        width: 1.6,
        seed,
        jitter: 0.7
      });
      // Occasional playful notebook wind curl on every 3rd streak
      if (Math.abs(i) % 3 === 0) {
        S.ellipse(ctx, sx + len + 7, sy - 6, 7, 6, {
          startAngle: -Math.PI * 0.25,
          endAngle: Math.PI * 1.15,
          stroke: S.INK_LIGHT,
          width: 1.5,
          seed: seed + 9,
          jitter: 0.6
        });
      }
    }
    ctx.restore();
  }

  function drawDragonProjectile(ctx, proj, time) {
    const t = time || 0;
    const kind = proj.kind || (proj.parryable ? 'pinkRing' : 'fireball');
    const r = proj.r || 16;
    const seed = proj.seed || 6100;

    // Special case: beam segment defined by endpoints (x1, y1) -> (x2, y2)
    if ((kind === 'zigBeam' || kind === 'beam') && proj.x1 !== undefined && proj.x2 !== undefined) {
      drawZigBeamSegment(ctx, proj.x1, proj.y1, proj.x2, proj.y2, proj.width || proj.thickness || 26, t, seed, proj.parryable);
      return;
    }

    ctx.save();
    ctx.translate(proj.x, proj.y);

    if (kind === 'pinkRing' || kind === 'parrySpark' || proj.parryable) {
      // Unmistakable Cuphead-style parriable PINK fire ring / spark!
      const rot = t * 4.2 + seed * 0.1;
      const pulse = 1 + Math.sin(t * 12 + seed) * 0.1;
      ctx.scale(pulse, pulse);

      // Pulsing outer dashed parry halo
      ctx.save();
      ctx.rotate(-rot * 0.7);
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = '#d81b78';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, r + 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Rotating sketchy pink flame-ring / star wreath
      ctx.rotate(rot);
      const spikes = kind === 'parrySpark' ? 8 : 10;
      const outerPts = [];
      for (let i = 0; i < spikes * 2; i++) {
        const a = (i / (spikes * 2)) * Math.PI * 2;
        const rad = i % 2 === 0 ? r + 6 : r * 0.68;
        outerPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
      S.poly(ctx, outerPts, {
        closed: true,
        fill: '#ff5cad',
        stroke: S.INK,
        width: 2.8,
        seed: seed + 1,
        jitter: 1.0
      });

      // Hollow white-paper center ring so it reads as a bright glowing pink fire ring
      S.circle(ctx, 0, 0, r * 0.48, {
        fill: S.PAPER_LIGHT,
        stroke: '#c2186a',
        width: 2.4,
        seed: seed + 5,
        jitter: 0.7
      });

      if (kind === 'parrySpark') {
        drawMiniStar(ctx, 0, 0, r * 0.36, '#ff4fa3', seed + 9);
      }
    } else if (kind === 'zigBeam' || kind === 'beam' || kind === 'lightning') {
      // Traveling segmented zig-zag flame/energy bolt matching IMG_9165.heic!
      const ang = proj.angle !== undefined
        ? proj.angle
        : (proj.vx !== undefined || proj.vy !== undefined ? Math.atan2(proj.vy || 0, proj.vx || -1) : Math.PI);
      const len = proj.length || Math.max(68, r * 4.2);
      const halfThick = proj.thickness ? proj.thickness * 0.5 : Math.max(10, r * 0.68);
      ctx.rotate(ang);
      drawZigBeamSegment(ctx, -len * 0.5, 0, len * 0.5, 0, halfThick * 2, t, seed, false);
    } else if (kind === 'ember') {
      // Bouncing crackling ember/coal
      const spin = t * 7.5 + seed;
      const pulse = 1 + Math.sin(t * 16 + seed) * 0.12;
      ctx.scale(pulse, pulse);
      ctx.rotate(spin);

      // Spiky ember silhouette
      const emberPts = [];
      const count = 8;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const rad = i % 2 === 0 ? r + 4 : r * 0.62;
        emberPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
      S.poly(ctx, emberPts, {
        closed: true,
        fill: '#ff6f2c',
        stroke: S.INK,
        width: 2.8,
        seed: seed + 2,
        jitter: 1.1
      });
      // Hot yellow-white core
      S.circle(ctx, 0, 0, r * 0.42, {
        fill: '#fff1a8',
        stroke: S.INK,
        width: 1.9,
        seed: seed + 6,
        jitter: 0.6
      });
      // Crackling spark ticks around ember
      S.burst(ctx, 0, 0, r + 4, r + 10, 4, {
        stroke: S.INK,
        width: 1.8,
        rotation: -spin * 1.4,
        seed: seed + 12
      });
    } else if (kind === 'smokeRing' || kind === 'puff') {
      // Swirling sketchy ash/smoke ring
      const wobble = 1 + Math.sin(t * 8 + seed) * 0.08;
      ctx.scale(wobble, 2 - wobble);
      S.circle(ctx, 0, 0, r + 2, {
        fill: 'rgba(235, 232, 224, 0.82)',
        stroke: S.INK,
        width: 3.0,
        seed: seed + 3,
        jitter: 1.5
      });
      S.circle(ctx, 0, 0, r * 0.46, {
        fill: S.PAPER,
        stroke: S.INK_MID,
        width: 2.0,
        seed: seed + 7,
        jitter: 1.0
      });
    } else {
      // Classic sketchbook dragon FIREBALL (default)
      const vx = proj.vx !== undefined ? proj.vx : -1;
      const vy = proj.vy !== undefined ? proj.vy : 0;
      const ang = Math.atan2(vy, vx);
      const flicker = Math.sin(t * 22 + seed) * 3.5;
      ctx.rotate(ang);

      // Outer blazing flame teardrop with flickering tail tongues pointing backward (-x)
      const flamePts = [
        [r * 1.15, 0],
        [r * 0.65, -r * 0.82],
        [-r * 0.25, -r * 0.96],
        [-r * 1.35 - flicker * 0.4, -r * 0.52],
        [-r * 0.85, -r * 0.18],
        [-r * 1.75 + flicker, 0],
        [-r * 0.85, r * 0.18],
        [-r * 1.35 + flicker * 0.4, r * 0.52],
        [-r * 0.25, r * 0.96],
        [r * 0.65, r * 0.82]
      ];
      S.poly(ctx, flamePts, {
        closed: true,
        fill: '#f56a28',
        stroke: S.INK,
        width: 3.0,
        seed: seed + 4,
        jitter: 1.2
      });

      // Inner bright yellow-cream flame core
      S.poly(
        ctx,
        [
          [r * 0.68, 0],
          [r * 0.25, -r * 0.46],
          [-r * 0.72 + flicker * 0.3, 0],
          [r * 0.25, r * 0.46]
        ],
        {
          closed: true,
          fill: '#fff2a6',
          stroke: S.INK,
          width: 1.8,
          seed: seed + 11,
          jitter: 0.7
        }
      );

      // Trailing ink heat ticks
      S.line(ctx, -r * 1.9, -r * 0.35, -r * 2.35, -r * 0.42, { width: 2.0, seed: seed + 15 });
      S.line(ctx, -r * 1.9, r * 0.35, -r * 2.35, r * 0.42, { width: 2.0, seed: seed + 16 });
    }

    ctx.restore();
  }

  function drawZigBeamSegment(ctx, x1, y1, x2, y2, thickness, time, seed, parryable) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 4) return;
    const ang = Math.atan2(dy, dx);
    const halfT = thickness * 0.5;
    const fillCol = parryable ? 'rgba(255, 92, 173, 0.78)' : 'rgba(255, 198, 72, 0.86)';

    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    // Outer hand-drawn beam tube matching the diagonal segmented beam in IMG_9165.heic
    S.poly(
      ctx,
      [
        [0, -halfT],
        [len, -halfT],
        [len, halfT],
        [0, halfT]
      ],
      {
        closed: true,
        fill: fillCol,
        stroke: S.INK,
        width: 3.1,
        seed,
        jitter: 1.2
      }
    );

    // Internal zig-zag cross-strokes /\/\/\/\ inside the beam!
    const step = Math.max(14, thickness * 0.82);
    const count = Math.max(2, Math.floor(len / step));
    const zigPts = [];
    const scrollPhase = Math.floor(time * 10) % 2;
    for (let i = 0; i <= count; i++) {
      const px = (i / count) * len;
      const py = ((i + scrollPhase) % 2 === 0 ? -1 : 1) * (halfT - 2.5);
      zigPts.push([px, py]);
    }
    S.poly(ctx, zigPts, {
      stroke: S.INK,
      width: 2.4,
      seed: seed + 23,
      jitter: 0.9
    });

    // Little impact/spark ticks at the leading tip
    S.line(ctx, len + 4, -halfT * 0.7, len + 13, -halfT * 1.2, { width: 2.2, seed: seed + 41 });
    S.line(ctx, len + 5, 0, len + 15, 0, { width: 2.4, seed: seed + 42 });
    S.line(ctx, len + 4, halfT * 0.7, len + 13, halfT * 1.2, { width: 2.2, seed: seed + 43 });

    ctx.restore();
  }

  FF.Sprites = {
    drawPlayer,
    drawBullet,
    drawBowlPlatform,
    drawCloudPlatform,
    drawChomper,
    drawWingedSeed,
    drawScribbleSpire,
    drawBowlVine,
    drawBossVineFloor,
    drawWigglingVine,
    drawFlowerBoss,
    drawEnemyProjectile,
    drawDragonProjectile,
    drawCoin,
    drawHealCup,
    drawCheckpoint,
    drawBackground,
    drawSkyBackdrop,
    drawGround,
    drawSignpost,
    drawSolidLedge,
    drawMiniStar
  };
})(window.FlowerFury = window.FlowerFury || {});
