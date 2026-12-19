(function (FF) {
  'use strict';

  const VIEW_W = 1280;
  const VIEW_H = 720;

  function playSfx(name, fallbackName) {
    if (!FF.Audio) return;
    if (typeof FF.Audio[name] === 'function') {
      FF.Audio[name]();
    } else if (fallbackName && typeof FF.Audio[fallbackName] === 'function') {
      FF.Audio[fallbackName]();
    }
  }

  function createDragonBoss(stage, difficulty) {
    const isClassic = difficulty === 'classic';
    const maxHp = (stage && stage.bossMaxHp) || (isClassic ? 120 : 88);

    const dragon = {
      id: 'dragon',
      name: 'CLOUD DRAGON',
      difficulty: isClassic ? 'classic' : 'easy',
      hp: maxHp,
      maxHp,
      phase: 1, // 1 (100..60%), 2 (60..25%), 3 (<25%)
      alive: true,
      defeated: false,
      active: true,
      state: 'intro', // intro | idle | windup | attack | phase_intro | ko
      stateTimer: 1.4,
      koTimer: 0,
      hitFlash: 0,
      lastAttack: '',
      attackName: '',
      attackData: {},
      time: 0,

      // World-space anchor riding along the right edge of the scrolling viewport
      anchorOffsetX: 145, // Distance from right edge of viewport (camX + VIEW_W - anchorOffsetX)
      x: VIEW_W - 145,
      y: 355,
      headX: VIEW_W - 182,
      headY: 182,
      bellyX: VIEW_W - 138,
      bellyY: 392,
      jawOpen: 0.2, // 0..1 animation factor
      bobY: 0,

      // Active tail swing geometry (world space)
      tail: {
        active: false,
        telegraph: false,
        targetY: 470,
        ext: 0, // 0 = resting curled, 1 = fully whipped across clouds
        tipX: VIEW_W - 95,
        tipY: 600,
        points: []
      },

      // Active segmented zig-zag beam geometry (straight from concept art!)
      beam: {
        active: false,
        telegraph: false,
        progress: 0, // 0..1 extension
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        targetAngle: Math.PI + 0.18
      },

      phase2HealSpawned: false,

      // Instance methods (also exposed as static helpers on FF.DragonBoss)
      update(dt, game) {
        updateDragon(this, dt, game);
      },
      draw(ctx, game) {
        drawDragon(ctx, this, game);
      },
      takeDamage(dmg, hitX, hitY, game) {
        return damageDragon(this, dmg, hitX, hitY, game);
      },
      getHitboxes() {
        return getDragonHitboxes(this);
      },
      getHazardHitboxes() {
        return getDragonHazardHitboxes(this);
      }
    };

    return dragon;
  }

  function getScrollSpeed(game, dragon) {
    if (FF.Stage2 && typeof FF.Stage2.getScrollSpeed === 'function') {
      return FF.Stage2.getScrollSpeed(dragon.phase, dragon.difficulty);
    }
    return (game && game.stage && game.stage.scrollSpeed) || 125;
  }

  function updateDragon(d, dt, game) {
    if (!d.active) return;
    d.time += dt;
    if (d.hitFlash > 0) d.hitFlash = Math.max(0, d.hitFlash - dt);

    const camX = (game && game.camX) || 0;
    const t = d.time;
    const isClassic = d.difficulty === 'classic';

    // Ride smoothly along the right side of the scrolling sky viewport
    const baseAnchorX = camX + VIEW_W - d.anchorOffsetX;
    let targetX = baseAnchorX;
    let targetY = 352 + Math.sin(t * 2.15) * 22;

    if (d.state === 'intro') {
      const p = 1 - Math.max(0, d.stateTimer / 1.4);
      const ease = 1 - Math.pow(1 - p, 3);
      targetX = baseAnchorX + (1 - ease) * 240;
      d.jawOpen = 0.25 + Math.sin(p * Math.PI) * 0.55;
      d.x = targetX;
      d.y = targetY;
      syncBodyParts(d, t);
      d.stateTimer -= dt;
      if (d.stateTimer <= 0) {
        d.state = 'idle';
        d.stateTimer = isClassic ? 0.9 : 1.25;
        playSfx('dragonRoar', 'bossWarning');
      }
      return;
    }

    if (d.state === 'ko') {
      d.koTimer += dt;
      d.tail.active = false;
      d.tail.telegraph = false;
      d.beam.active = false;
      d.beam.telegraph = false;
      d.jawOpen = 0.15;
      d.x = baseAnchorX + Math.sin(t * 5) * 8;
      d.y = Math.min(540, 355 + d.koTimer * 52);
      syncBodyParts(d, t);
      if (game && game.spawnPetal && Math.random() < dt * 6) {
        game.spawnPetal(d.headX + (Math.random() - 0.5) * 110, d.headY + (Math.random() - 0.5) * 90);
      }
      return;
    }

    // Check Phase 2 (<= 60% HP) & Phase 3 (<= 25% HP) transitions!
    const hpRatio = d.hp / d.maxHp;
    if (d.phase === 1 && hpRatio <= 0.6 && d.state !== 'phase_intro') {
      enterPhase(d, 2, game, '巨龙的狂怒！小心尾巴和光束！');
      return;
    }
    if (d.phase === 2 && hpRatio <= 0.25 && d.state !== 'phase_intro') {
      enterPhase(d, 3, game, '最后的天空追击！拿出全力！');
      return;
    }

    // Phase transition roar
    if (d.state === 'phase_intro') {
      d.stateTimer -= dt;
      d.jawOpen = 0.95;
      d.x = baseAnchorX + Math.sin(t * 28) * 7;
      d.y = 344 + Math.cos(t * 22) * 8;
      syncBodyParts(d, t);
      if (d.stateTimer <= 0) {
        d.state = 'idle';
        d.stateTimer = isClassic ? 0.85 : 1.15;
      }
      return;
    }

    // Smoothly track viewport anchor
    d.x += (targetX - d.x) * Math.min(1, dt * 10);
    d.y += (targetY - d.y) * Math.min(1, dt * 6);

    if (d.state === 'idle') {
      d.tail.active = false;
      d.tail.telegraph = false;
      d.tail.ext += (0 - d.tail.ext) * Math.min(1, dt * 8);
      d.beam.active = false;
      d.beam.telegraph = false;
      d.jawOpen += (0.22 - d.jawOpen) * Math.min(1, dt * 7);
      syncBodyParts(d, t);

      d.stateTimer -= dt;
      if (d.stateTimer <= 0) {
        chooseNextAttack(d, game);
      }
      return;
    }

    if (d.state === 'windup') {
      d.stateTimer -= dt;
      runWindup(d, dt, t, game);
      syncBodyParts(d, t);
      if (d.stateTimer <= 0) {
        beginAttack(d, game);
      }
      return;
    }

    if (d.state === 'attack') {
      d.stateTimer -= dt;
      runAttack(d, dt, t, game);
      syncBodyParts(d, t);
      if (d.stateTimer <= 0) {
        d.tail.active = false;
        d.tail.telegraph = false;
        d.beam.active = false;
        d.beam.telegraph = false;
        d.state = 'idle';
        if (d.phase === 3) {
          d.stateTimer = isClassic ? 0.95 : 1.35;
        } else if (d.phase === 2) {
          d.stateTimer = isClassic ? 1.15 : 1.55;
        } else {
          d.stateTimer = isClassic ? 1.3 : 1.75;
        }
      }
    }
  }

  function enterPhase(d, nextPhase, game, bannerText) {
    d.phase = nextPhase;
    d.state = 'phase_intro';
    d.stateTimer = 1.35;
    d.tail.active = false;
    d.tail.telegraph = false;
    d.tail.ext = 0;
    d.beam.active = false;
    d.beam.telegraph = false;
    d.attackData = {};

    if (game && game.stage) {
      game.stage.scrollSpeed = getScrollSpeed(game, d);
    }
    if (game && game.addBanner) game.addBanner(bannerText, 1.9);
    if (game && game.addShake) game.addShake(9, 0.35);
    playSfx('dragonRoar', 'bossWarning');

    // Kid-friendly Easy mode bonus heal cup on Phase 2 if player lost HP
    if (
      nextPhase === 2 &&
      d.difficulty !== 'classic' &&
      !d.phase2HealSpawned &&
      game &&
      game.player &&
      game.player.hp < game.player.maxHp &&
      game.stage &&
      game.stage.healCups
    ) {
      d.phase2HealSpawned = true;
      game.stage.healCups.push({
        x: (game.camX || 0) + VIEW_W * 0.62,
        y: 350,
        heal: 1,
        collected: false,
        seed: 7899
      });
    }
  }

  function syncBodyParts(d, t) {
    const breathe = Math.sin(t * 3.1) * 5;
    const headPull = d.state === 'windup' && (d.attackName === 'spit_fire' || d.attackName === 'zig_beam') ? 18 : 0;
    d.headX = d.x - 42 + headPull + Math.sin(t * 2.4) * 6;
    d.headY = d.y - 178 + breathe;
    d.bellyX = d.x - 10;
    d.bellyY = d.y + 42 + breathe * 0.45;
  }

  function chooseNextAttack(d, game) {
    const pool = d.phase === 1
      ? ['spit_fire', 'tail_swing', 'ember_ring_volley']
      : ['tail_swing', 'spit_fire', 'zig_beam', 'ember_ring_volley'];

    const candidates = pool.filter((a) => a !== d.lastAttack);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    d.lastAttack = chosen;
    d.attackName = chosen;
    d.state = 'windup';
    d.attackData = {};

    const isClassic = d.difficulty === 'classic';
    const playerY = game && game.player ? game.player.y - 42 : 430;

    if (chosen === 'tail_swing') {
      // Pick a clear horizontal sweep height near the player's current cloud lane
      const targetY = playerY < 430 ? 405 : 505;
      d.stateTimer = isClassic ? 0.85 : 1.05;
      d.tail.telegraph = true;
      d.tail.active = false;
      d.tail.targetY = targetY;
      d.tail.ext = 0;
      playSfx('bossWarning');
    } else if (chosen === 'spit_fire') {
      d.stateTimer = isClassic ? 0.62 : 0.78;
      d.attackData = { fired: 0, nextShot: 0 };
      playSfx('bossWarning');
    } else if (chosen === 'ember_ring_volley') {
      d.stateTimer = isClassic ? 0.58 : 0.72;
      d.attackData = { fired: 0, nextShot: 0 };
    } else if (chosen === 'zig_beam') {
      d.stateTimer = isClassic ? 0.82 : 1.02;
      // Aim diagonal/angled beam across the cloud field (matching the drawing!)
      const clampedTargetY = Math.max(240, Math.min(540, playerY));
      d.beam.telegraph = true;
      d.beam.active = false;
      d.beam.progress = 0;
      d.attackData = { targetScreenY: clampedTargetY };
      playSfx('dragonRoar', 'bossWarning');
    }
  }

  function runWindup(d, dt, t, game) {
    const camX = (game && game.camX) || 0;
    if (d.attackName === 'tail_swing') {
      d.tail.telegraph = true;
      d.tail.ext = Math.max(-0.25, d.tail.ext - dt * 0.9);
      d.jawOpen = 0.45;
    } else if (d.attackName === 'spit_fire' || d.attackName === 'ember_ring_volley') {
      d.jawOpen = Math.min(1, d.jawOpen + dt * 2.5);
    } else if (d.attackName === 'zig_beam') {
      d.jawOpen = 0.85;
      d.beam.telegraph = true;
      d.beam.x1 = d.headX - 18;
      d.beam.y1 = d.headY + 58;
      d.beam.x2 = camX + 210;
      d.beam.y2 = d.attackData.targetScreenY || 360;
    }
  }

  function beginAttack(d, game) {
    d.state = 'attack';
    const isClassic = d.difficulty === 'classic';

    if (d.attackName === 'tail_swing') {
      d.tail.telegraph = false;
      d.tail.active = true;
      d.stateTimer = isClassic ? 1.25 : 1.45;
      d.attackData.totalTime = d.stateTimer;
      playSfx('tailSwing', 'dash');
      if (game && game.addShake) game.addShake(5, 0.18);
    } else if (d.attackName === 'spit_fire') {
      d.stateTimer = d.phase >= 2 ? 1.55 : 1.3;
      d.attackData.fired = 0;
      d.attackData.nextShot = 0.04;
    } else if (d.attackName === 'ember_ring_volley') {
      d.stateTimer = 1.45;
      d.attackData.fired = 0;
      d.attackData.nextShot = 0.05;
    } else if (d.attackName === 'zig_beam') {
      d.beam.telegraph = false;
      d.beam.active = true;
      d.beam.progress = 0;
      d.stateTimer = isClassic ? 1.35 : 1.5;
      d.attackData.totalTime = d.stateTimer;
      playSfx('fireSpit', 'superBlast');
      if (game && game.addShake) game.addShake(6, 0.22);
    }
  }

  function runAttack(d, dt, t, game) {
    const camX = (game && game.camX) || 0;
    const scrollSpd = getScrollSpeed(game, d);
    const isClassic = d.difficulty === 'classic';

    if (d.attackName === 'tail_swing') {
      const total = d.attackData.totalTime || 1.4;
      const elapsed = total - Math.max(0, d.stateTimer);
      const u = Math.max(0, Math.min(1, elapsed / total));

      // Fast whip out (0..0.34), brief sweep hold (0.34..0.58), smooth retract (0.58..1)
      let ext = 0;
      if (u < 0.34) {
        const k = u / 0.34;
        ext = 1 - Math.pow(1 - k, 3);
      } else if (u < 0.58) {
        ext = 1;
      } else {
        const k = (u - 0.58) / 0.42;
        ext = 1 - k * k;
      }
      d.tail.ext = ext;
      d.jawOpen = 0.55;
      return;
    }

    if (d.attackName === 'spit_fire') {
      d.jawOpen = 0.92;
      d.attackData.nextShot -= dt;
      const shots = d.phase >= 2 ? (isClassic ? 4 : 3) : (isClassic ? 3 : 2);
      if (d.attackData.fired < shots && d.attackData.nextShot <= 0) {
        const idx = d.attackData.fired;
        const mouthX = d.headX - 72;
        const mouthY = d.headY + 18;
        const p = game && game.player;
        const aimY = p ? (p.y - 44) : 440;
        const aimX = p ? p.x : (camX + 340);

        // Compute angle toward player with a slight fan spread on multi-shots
        const dx = aimX - mouthX;
        const dy = aimY - mouthY;
        const baseAng = Math.atan2(dy, Math.min(-180, dx));
        const spread = d.phase >= 2 ? (idx - (shots - 1) * 0.5) * 0.14 : (idx % 2 === 0 ? -0.05 : 0.08);
        const ang = baseAng + spread;

        // Screen-relative speed tuned so fireballs feel readable during auto-scroll
        const screenSpd = isClassic ? 355 : 295;
        const vx = Math.cos(ang) * screenSpd + scrollSpd;
        const vy = Math.sin(ang) * screenSpd;

        if (game && game.spawnEnemyProjectile) {
          game.spawnEnemyProjectile({
            x: mouthX,
            y: mouthY,
            vx,
            vy,
            r: 17,
            kind: 'fireball',
            parryable: false,
            seed: 3100 + Math.floor(t * 100) + idx * 19
          });
        }
        playSfx('fireSpit', 'shoot');
        d.attackData.fired++;
        d.attackData.nextShot = isClassic ? 0.34 : 0.44;
      }
      return;
    }

    if (d.attackName === 'ember_ring_volley') {
      d.jawOpen = 0.78;
      d.attackData.nextShot -= dt;
      const totalItems = d.phase >= 2 ? 4 : 3;
      if (d.attackData.fired < totalItems && d.attackData.nextShot <= 0) {
        const idx = d.attackData.fired;
        const mouthX = d.headX - 68;
        const mouthY = d.headY + 22;

        // Middle projectile is ALWAYS a glowing parriable pink fire ring so players build Super!
        const isParryRing = idx === 1;
        if (game && game.spawnEnemyProjectile) {
          if (isParryRing) {
            const targetY = 395 + (Math.random() - 0.5) * 60;
            game.spawnEnemyProjectile({
              x: mouthX,
              y: targetY,
              vx: scrollSpd - (isClassic ? 245 : 205),
              vy: 0,
              waveAmp: 28,
              waveSpeed: 3.2,
              baseY: targetY,
              r: 19,
              kind: 'pinkRing',
              parryable: true,
              seed: 3300 + Math.floor(t * 100) + idx * 23
            });
          } else if (d.phase >= 2 && idx === 3) {
            // Fast zig-zag energy bolt in Phase 2/3!
            const boltY = 360 + Math.random() * 140;
            game.spawnEnemyProjectile({
              x: mouthX,
              y: boltY,
              vx: scrollSpd - (isClassic ? 370 : 310),
              vy: 0,
              waveAmp: 18,
              waveSpeed: 9.5,
              baseY: boltY,
              r: 15,
              kind: 'zigBeam',
              parryable: false,
              seed: 3500 + Math.floor(t * 100) + idx * 29
            });
          } else {
            // Arcing fiery ember
            game.spawnEnemyProjectile({
              x: mouthX,
              y: mouthY,
              vx: scrollSpd - (230 + idx * 45),
              vy: -140 - (idx % 2) * 55,
              gravity: 340,
              r: 14,
              kind: 'ember',
              parryable: false,
              seed: 3400 + Math.floor(t * 100) + idx * 17
            });
          }
        }
        playSfx('fireSpit', 'shoot');
        d.attackData.fired++;
        d.attackData.nextShot = isClassic ? 0.34 : 0.42;
      }
      return;
    }

    if (d.attackName === 'zig_beam') {
      const total = d.attackData.totalTime || 1.45;
      const elapsed = total - Math.max(0, d.stateTimer);
      const u = Math.max(0, Math.min(1, elapsed / total));

      // Extend rapidly (0..0.28), hold crackling beam (0.28..0.72), retract (0.72..1)
      let prog = 0;
      if (u < 0.28) prog = u / 0.28;
      else if (u < 0.72) prog = 1;
      else prog = 1 - (u - 0.72) / 0.28;

      d.beam.progress = Math.max(0, Math.min(1, prog));
      d.beam.x1 = d.headX - 18;
      d.beam.y1 = d.headY + 58;
      d.beam.x2 = camX + 210;
      d.beam.y2 = d.attackData.targetScreenY || 360;
      d.jawOpen = 0.9;
    }
  }

  function damageDragon(d, dmg, hitX, hitY, game) {
    if (!d.alive || d.state === 'ko' || d.state === 'intro') return false;
    d.hp = Math.max(0, d.hp - dmg);
    d.hitFlash = 0.055;

    if (d.hp <= 0) {
      d.alive = false;
      d.defeated = true;
      d.state = 'ko';
      d.koTimer = 0;
      d.tail.active = false;
      d.tail.telegraph = false;
      d.beam.active = false;
      d.beam.telegraph = false;
      return true;
    }
    return false;
  }

  /**
   * Hurtboxes where player bullets & Super Blasts can damage the Dragon.
   */
  function getDragonHitboxes(d) {
    if (!d.alive || d.state === 'ko' || d.state === 'intro') return [];
    return [
      { x: d.headX - 18, y: d.headY + 4, r: 54 }, // Head & snout
      { x: d.x - 16, y: d.y - 68, r: 44 },        // Long S-neck
      { x: d.bellyX - 6, y: d.bellyY, r: 62 }     // Rounded belly/torso
    ];
  }

  /**
   * Active damaging hazards for player collision checks:
   * dragon body contact, sweeping arrow-tipped tail, and active zig-zag beam!
   */
  function getDragonHazardHitboxes(d) {
    if (!d.alive || d.state === 'ko' || d.state === 'intro') return [];
    const hazards = [
      { kind: 'circle', x: d.headX - 15, y: d.headY + 6, r: 42, source: 'body' },
      { kind: 'circle', x: d.bellyX - 6, y: d.bellyY, r: 48, source: 'body' }
    ];

    // Sweeping arrow-tipped tail hazard circles
    if (d.tail.active && d.tail.ext > 0.18) {
      const startX = d.bellyX + 18;
      const startY = d.bellyY + 42;
      const endX = startX - d.tail.ext * 820;
      const endY = d.tail.targetY;
      const count = 7;
      for (let i = 1; i <= count; i++) {
        const f = i / count;
        const cx = startX + (endX - startX) * f;
        // Slight graceful whip arc
        const arc = Math.sin(f * Math.PI) * 28 * (1 - d.tail.ext * 0.4);
        const cy = startY + (endY - startY) * f + arc;
        hazards.push({
          kind: 'circle',
          x: cx,
          y: cy,
          r: i === count ? 24 : 15,
          source: 'tail'
        });
      }
    }

    // Active segmented zig-zag beam hazard circles
    if (d.beam.active && d.beam.progress > 0.15) {
      const x1 = d.beam.x1;
      const y1 = d.beam.y1;
      const x2 = x1 + (d.beam.x2 - x1) * d.beam.progress;
      const y2 = y1 + (d.beam.y2 - y1) * d.beam.progress;
      const steps = 8;
      for (let i = 1; i <= steps; i++) {
        const f = i / steps;
        hazards.push({
          kind: 'circle',
          x: x1 + (x2 - x1) * f,
          y: y1 + (y2 - y1) * f,
          r: 17,
          source: 'beam'
        });
      }
    }

    return hazards;
  }

  // ------------------------------------------------------------------
  // HAND-DRAWN SKETCHBOOK DRAGON RENDERING (faithful to IMG_9165.heic!)
  // ------------------------------------------------------------------
  function drawDragon(ctx, d, game) {
    if (!d.active) return;
    const S = FF.Sketch;
    const t = d.time;
    const camX = (game && game.camX) || 0;
    const flash = d.hitFlash > 0;
    const enraged = d.phase >= 2 && d.state !== 'ko';
    const ink = flash ? '#8b2618' : S.INK;
    const fill = flash ? '#ffd9cc' : S.PAPER;
    const accent = enraged ? '#c83e2b' : S.INK;

    // 1. Telegraphs (drawn behind dragon & attacks)
    if (d.tail.telegraph) {
      drawTailTelegraph(ctx, d, camX, t);
    }
    if (d.beam.telegraph) {
      drawBeamTelegraph(ctx, d, t);
    }

    // 2. Active Segmented Zig-Zag Beam (straight from the concept drawing!)
    if (d.beam.active && d.beam.progress > 0.02) {
      drawZigZagBeam(ctx, d, t, enraged);
    }

    // 3. Long Curling / Sweeping Arrow-Tipped Tail
    drawDragonTail(ctx, d, t, ink, fill, accent);

    // 4. Four Slender Clawed Legs hanging beneath the rounded belly
    drawClawedLegs(ctx, d, t, ink);

    // 5. S-Curved Neck, Spiky Dorsal Crest & Rounded Pear Belly
    drawNeckAndBelly(ctx, d, t, ink, fill, accent);

    // 6. Pointed Dragon Head with Sharp Teeth, Horns & Vertical Eyes
    drawDragonHead(ctx, d, t, ink, fill, accent);
  }

  function drawTailTelegraph(ctx, d, camX, t) {
    const S = FF.Sketch;
    const laneY = d.tail.targetY;
    const rightX = d.bellyX - 45;
    const leftX = camX + 240;
    const pulse = 0.48 + Math.sin(t * 24) * 0.38;

    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.setLineDash([16, 10]);
    ctx.strokeStyle = '#c83e2b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(rightX, laneY);
    ctx.lineTo(leftX, laneY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Warning arrowhead pointing left
    S.poly(
      ctx,
      [
        [leftX + 24, laneY - 15],
        [leftX - 4, laneY],
        [leftX + 24, laneY + 15]
      ],
      { stroke: '#c83e2b', width: 3.4, seed: 4001 }
    );
    S.text(ctx, '甩尾！', (leftX + rightX) * 0.5, laneY - 22, {
      size: 18,
      color: '#c83e2b',
      halo: true
    });
    ctx.restore();
  }

  function drawBeamTelegraph(ctx, d, t) {
    const S = FF.Sketch;
    const pulse = 0.45 + Math.sin(t * 26) * 0.38;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = '#c83e2b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(d.beam.x1, d.beam.y1);
    ctx.lineTo(d.beam.x2, d.beam.y2);
    ctx.stroke();
    ctx.setLineDash([]);
    S.circle(ctx, d.beam.x1, d.beam.y1, 16 + Math.sin(t * 30) * 5, {
      fill: 'rgba(200, 62, 43, 0.25)',
      stroke: '#c83e2b',
      width: 2.8,
      seed: 4010
    });
    ctx.restore();
  }

  // Draws the iconic diagonal segmented tube with zig-zag triangles inside from IMG_9165.heic!
  function drawZigZagBeam(ctx, d, t, enraged) {
    const S = FF.Sketch;
    const x1 = d.beam.x1;
    const y1 = d.beam.y1;
    const x2 = x1 + (d.beam.x2 - x1) * d.beam.progress;
    const y2 = y1 + (d.beam.y2 - y1) * d.beam.progress;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 12) return;

    const ang = Math.atan2(dy, dx);
    const halfW = 14;

    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    // Outer tube fill & parallel sketchy walls
    S.poly(
      ctx,
      [
        [0, -halfW],
        [len, -halfW * 0.85],
        [len, halfW * 0.85],
        [0, halfW]
      ],
      {
        closed: true,
        fill: enraged ? '#fff3dc' : S.PAPER_LIGHT,
        stroke: S.INK,
        width: 3.2,
        seed: 4050
      }
    );

    // Zig-zag triangles inside the tube (exactly like the drawing!)
    const segStep = 26;
    const segCount = Math.max(2, Math.floor(len / segStep));
    const zigPts = [];
    for (let i = 0; i <= segCount; i++) {
      const px = (i / segCount) * len;
      const py = i % 2 === 0 ? -halfW + 2 : halfW - 2;
      zigPts.push([px, py]);
    }
    S.poly(ctx, zigPts, {
      closed: false,
      stroke: enraged ? '#c83e2b' : S.INK,
      width: 2.6,
      seed: 4055
    });

    // Crackling impact sparks at the leading tip!
    S.burst(ctx, len, 0, 10, 26, 6, {
      stroke: enraged ? '#c83e2b' : S.INK,
      width: 2.6,
      rotation: t * 9,
      seed: 4060
    });

    ctx.restore();
  }

  function drawDragonTail(ctx, d, t, ink, fill, accent) {
    const S = FF.Sketch;
    const baseX = d.bellyX + 22;
    const baseY = d.bellyY + 34;

    let pts;
    let tipAngle;

    if (d.tail.active && d.tail.ext > 0.05) {
      // Whipping straight across the cloud arena!
      const ext = d.tail.ext;
      const endX = baseX - ext * 820;
      const endY = d.tail.targetY;
      pts = [];
      const segs = 10;
      for (let i = 0; i <= segs; i++) {
        const f = i / segs;
        const px = baseX + (endX - baseX) * f;
        const arc = Math.sin(f * Math.PI) * 28 * (1 - ext * 0.4);
        const py = baseY + (endY - baseY) * f + arc;
        pts.push([px, py]);
      }
      const pPrev = pts[pts.length - 2];
      const pLast = pts[pts.length - 1];
      tipAngle = Math.atan2(pLast[1] - pPrev[1], pLast[0] - pPrev[0]);

      // Dramatic motion swoosh lines while whipping
      if (ext > 0.45) {
        S.line(ctx, pLast[0] + 40, pLast[1] - 24, pLast[0] + 190, pLast[1] - 18, {
          stroke: S.INK_MID,
          width: 2,
          seed: 4120
        });
        S.line(ctx, pLast[0] + 30, pLast[1] + 24, pLast[0] + 165, pLast[1] + 20, {
          stroke: S.INK_MID,
          width: 2,
          seed: 4121
        });
      }
    } else {
      // Resting long curling tail hanging down to the lower-right with arrow tip (like IMG_9165.heic!)
      const sway = Math.sin(t * 2.6) * 14;
      const coil = d.tail.telegraph ? -22 : 0;
      pts = [
        [baseX, baseY],
        [baseX + 34 + coil, baseY + 58],
        [baseX + 46 + sway * 0.5 + coil, baseY + 125],
        [baseX + 36 + sway + coil, baseY + 188],
        [baseX + 8 + sway * 1.1 + coil, baseY + 220],
        [baseX - 18 + sway + coil, baseY + 196]
      ];
      const pPrev = pts[pts.length - 2];
      const pLast = pts[pts.length - 1];
      tipAngle = Math.atan2(pLast[1] - pPrev[1], pLast[0] - pPrev[0]);
    }

    // Draw tapered double-outline tail body
    const upper = [];
    const lower = [];
    for (let i = 0; i < pts.length; i++) {
      const f = i / (pts.length - 1);
      const halfThick = Math.max(4, 15 * (1 - f * 0.68));
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[Math.min(pts.length - 1, i + 1)];
      const dx = p1[0] - p0[0];
      const dy = p1[1] - p0[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      upper.push([pts[i][0] + nx * halfThick, pts[i][1] + ny * halfThick]);
      lower.unshift([pts[i][0] - nx * halfThick, pts[i][1] - ny * halfThick]);
    }
    S.poly(ctx, upper.concat(lower), {
      closed: true,
      fill,
      stroke: ink,
      width: 3.1,
      seed: 4100
    });

    // Iconic Arrow-Shaped / Barbed Spade Tail Tip!
    const tip = pts[pts.length - 1];
    ctx.save();
    ctx.translate(tip[0], tip[1]);
    ctx.rotate(tipAngle);
    S.poly(
      ctx,
      [
        [28, 0],
        [-10, -17],
        [-2, -6],
        [-12, 0],
        [-2, 6],
        [-10, 17]
      ],
      {
        closed: true,
        fill: d.tail.active ? '#ffe7d1' : fill,
        stroke: d.tail.active ? accent : ink,
        width: 3.2,
        seed: 4108
      }
    );
    ctx.restore();
  }

  function drawClawedLegs(ctx, d, t, ink) {
    const S = FF.Sketch;
    const legs = [
      { ox: -42, oy: 42, len: 68, swayPhase: 0.0 },
      { ox: -20, oy: 56, len: 74, swayPhase: 0.9 },
      { ox: 12, oy: 62, len: 72, swayPhase: 1.8 },
      { ox: 34, oy: 54, len: 66, swayPhase: 2.7 }
    ];

    for (let i = 0; i < legs.length; i++) {
      const leg = legs[i];
      const sway = Math.sin(t * 3.0 + leg.swayPhase) * 6;
      const sx = d.bellyX + leg.ox;
      const sy = d.bellyY + leg.oy;
      const ex = sx - 8 + sway;
      const ey = sy + leg.len;

      // Slender two-line sketchy leg
      S.line(ctx, sx - 4, sy, ex - 3, ey, { stroke: ink, width: 2.8, seed: 4200 + i * 10 });
      S.line(ctx, sx + 5, sy, ex + 4, ey, { stroke: ink, width: 2.8, seed: 4201 + i * 10 });

      // 3 sharp little claws at the bottom of each foot!
      S.line(ctx, ex - 4, ey, ex - 10, ey + 13, { stroke: ink, width: 2.2, seed: 4202 + i * 10 });
      S.line(ctx, ex, ey, ex - 2, ey + 15, { stroke: ink, width: 2.2, seed: 4203 + i * 10 });
      S.line(ctx, ex + 4, ey, ex + 7, ey + 13, { stroke: ink, width: 2.2, seed: 4204 + i * 10 });
    }
  }

  function drawNeckAndBelly(ctx, d, t, ink, fill, accent) {
    const S = FF.Sketch;
    const hx = d.headX;
    const hy = d.headY;
    const bx = d.bellyX;
    const by = d.bellyY;

    // Continuous S-curved neck + pear-shaped belly silhouette matching IMG_9165.heic
    const bodyPts = [
      // Left/front edge of neck curving down to chest & rounded belly
      [hx + 8, hy + 26],
      [hx + 18, hy + 72],
      [hx + 34, hy + 122],
      [bx - 22, by - 66],
      [bx - 56, by - 26],
      [bx - 58, by + 24],
      [bx - 32, by + 62],
      [bx + 12, by + 68],
      [bx + 48, by + 44],
      [bx + 54, by - 4],
      // Right/back edge of neck curving back up to head
      [bx + 36, by - 62],
      [hx + 66, hy + 112],
      [hx + 54, hy + 64],
      [hx + 46, hy + 18]
    ];

    S.poly(ctx, bodyPts, {
      closed: true,
      fill,
      stroke: ink,
      width: 3.4,
      seed: 4300
    });

    // Spiky triangular dorsal crest running down the back of the neck & spine!
    const spineAnchors = [
      [hx + 48, hy + 30],
      [hx + 52, hy + 54],
      [hx + 58, hy + 78],
      [hx + 63, hy + 102],
      [hx + 62, hy + 126],
      [bx + 39, by - 54],
      [bx + 46, by - 30],
      [bx + 52, by - 4],
      [bx + 52, by + 22]
    ];
    for (let i = 0; i < spineAnchors.length; i++) {
      const a = spineAnchors[i];
      S.poly(
        ctx,
        [
          [a[0] - 2, a[1] - 8],
          [a[0] + 19, a[1] - 2],
          [a[0] - 1, a[1] + 9]
        ],
        {
          closed: true,
          fill: d.phase >= 2 ? '#ffd9c2' : fill,
          stroke: d.phase >= 2 ? accent : ink,
          width: 2.6,
          seed: 4320 + i
        }
      );
    }

    // Subtle sketchy belly contour lines
    S.line(ctx, bx - 30, by - 12, bx - 22, by + 34, {
      stroke: S.INK_LIGHT,
      width: 1.8,
      seed: 4350
    });
  }

  function drawDragonHead(ctx, d, t, ink, fill, accent) {
    const S = FF.Sketch;
    const hx = d.headX;
    const hy = d.headY;
    const jawAngle = 0.12 + d.jawOpen * 0.42;

    ctx.save();
    ctx.translate(hx, hy);

    // Sketchy curved crown/motion arc above the horns (signature detail from IMG_9165.heic!)
    S.poly(
      ctx,
      [
        [-28, -46],
        [4, -58],
        [38, -48],
        [52, -30]
      ],
      { closed: false, stroke: S.INK_MID, width: 2.2, seed: 4401 }
    );

    // Two pointed triangular horns/ears on top of the head
    S.poly(
      ctx,
      [[-4, -26], [8, -56], [22, -26]],
      { closed: true, fill, stroke: ink, width: 3.1, seed: 4402 }
    );
    S.poly(
      ctx,
      [[28, -22], [48, -50], [48, -14]],
      { closed: true, fill, stroke: ink, width: 3.1, seed: 4403 }
    );

    // Lower jaw (hinges open when roaring or spitting fire!)
    ctx.save();
    ctx.translate(4, 16);
    ctx.rotate(-jawAngle);
    S.poly(
      ctx,
      [
        [8, -4],
        [-74, 6],
        [-64, 22],
        [14, 18]
      ],
      { closed: true, fill, stroke: ink, width: 3.2, seed: 4410 }
    );
    // Sharp triangular lower teeth pointing UP!
    for (let i = 0; i < 4; i++) {
      const tx = -62 + i * 15;
      S.poly(
        ctx,
        [[tx, 5], [tx + 6, -9], [tx + 12, 4]],
        { closed: true, fill: S.PAPER_LIGHT, stroke: ink, width: 2.2, seed: 4420 + i }
      );
    }
    ctx.restore();

    // Upper skull & pointed snout facing left
    S.poly(
      ctx,
      [
        [48, -18],
        [44, 20],
        [10, 26],
        [2, 10],
        [-76, -16],
        [-66, -28],
        [14, -28]
      ],
      { closed: true, fill, stroke: ink, width: 3.4, seed: 4430 }
    );

    // Sharp triangular upper teeth pointing DOWN!
    for (let i = 0; i < 4; i++) {
      const tx = -66 + i * 16;
      const ty = -14 + i * 5.2;
      S.poly(
        ctx,
        [[tx, ty], [tx + 6, ty + 14], [tx + 13, ty + 4]],
        { closed: true, fill: S.PAPER_LIGHT, stroke: ink, width: 2.2, seed: 4440 + i }
      );
    }

    // Fiery glow inside open mouth when winding up or spitting fire
    if (d.jawOpen > 0.55 && d.state !== 'ko') {
      const glowR = 11 + Math.sin(t * 28) * 3;
      S.circle(ctx, -34, 10, glowR, {
        fill: 'rgba(255, 130, 45, 0.72)',
        stroke: accent,
        width: 2,
        seed: 4450
      });
    }

    // Eyes: vertical ink lines `| |` like IMG_9165.heic (or X X on KO!)
    if (d.state === 'ko') {
      S.line(ctx, -4, -18, 8, -4, { stroke: ink, width: 3, seed: 4460 });
      S.line(ctx, 8, -18, -4, -4, { stroke: ink, width: 3, seed: 4461 });
      S.line(ctx, 16, -18, 28, -4, { stroke: ink, width: 3, seed: 4462 });
      S.line(ctx, 28, -18, 16, -4, { stroke: ink, width: 3, seed: 4463 });
    } else {
      S.line(ctx, 2, -20, 2, -2, { stroke: ink, width: 3.1, seed: 4465 });
      S.line(ctx, 18, -20, 18, -2, { stroke: ink, width: 3.1, seed: 4466 });
      // Fierce angled eyebrow when attacking or enraged
      if (d.phase >= 2 || d.state === 'attack' || d.state === 'windup') {
        S.line(ctx, -6, -24, 24, -18, { stroke: accent, width: 2.8, seed: 4468 });
      }
    }

    // Nostril dot on snout tip
    S.circle(ctx, -56, -20, 2.5, { fill: ink, stroke: 'none', seed: 4470 });

    ctx.restore();
  }

  /**
   * Compact animated Dragon preview for the Title Screen Stage 2 card!
   */
  function drawPreview(ctx, x, y, time, scale) {
    const sc = scale !== undefined ? scale : 0.78;
    const dummy = createDragonBoss(null, 'easy');
    dummy.state = 'idle';
    dummy.time = time || 0;
    dummy.x = 0;
    dummy.y = 0;
    dummy.jawOpen = 0.28 + Math.sin((time || 0) * 3.2) * 0.14;
    syncBodyParts(dummy, dummy.time);

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    drawDragon(ctx, dummy, { camX: -VIEW_W });
    ctx.restore();
  }

  FF.DragonBoss = {
    create: createDragonBoss,
    update: updateDragon,
    draw: drawDragon,
    takeDamage: damageDragon,
    getHitboxes: getDragonHitboxes,
    getHazardHitboxes: getDragonHazardHitboxes,
    drawPreview
  };
})(window.FlowerFury = window.FlowerFury || {});
