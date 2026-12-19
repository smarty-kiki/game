(function (FF) {
  'use strict';

  // Stage 1 Finale Boss: "FLOWER FURY" (Giant Smiling Sunflower — IMG_9166.heic!)
  function createBoss(arenaX, groundY, difficulty) {
    const isClassic = difficulty === 'classic';
    // Way more health so Flower Fury feels like a big, epic Cuphead boss!
    const maxHp = isClassic ? 340 : 260;

    return {
      name: 'FLOWER FURY',
      arenaX,
      baseX: arenaX + 1090,
      baseY: groundY,
      restHeadX: arenaX + 1075,
      restHeadY: groundY - 268,
      headX: arenaX + 1075,
      headY: groundY + 120, // Rises up dramatically during intro!
      headRadius: 78,
      hp: maxHp,
      maxHp,
      phase: 1,
      state: 'dormant', // dormant | intro | idle | windup | attack | phase2_intro | ko
      expression: 'happy',
      stateTimer: 0,
      hitFlash: 0,
      lastAttack: '',
      attackName: '',
      queuedAttack: '',
      attackData: {},
      bowlVines: [], // Active rising/warning/erupting/retracting scribbled bowl-vine hazards!
      vineIdCounter: 1,
      difficulty: isClassic ? 'classic' : 'easy',
      phase2HealSpawned: false,
      active: false,
      koTimer: 0
    };
  }

  function startBoss(boss) {
    boss.active = true;
    boss.state = 'intro';
    boss.stateTimer = 1.25;
    boss.expression = 'happy';
    boss.bowlVines = [];
    boss.queuedAttack = '';
  }

  function getArenaBowls(game) {
    if (!game || !game.stage || !game.stage.bowlPlatforms) return [];
    return game.stage.bowlPlatforms.filter((p) => p.arenaSlot !== undefined);
  }

  function spawnBowlVine(boss, plat, isClassic, delaySec) {
    if (!plat) return null;
    const vine = {
      id: boss.vineIdCounter++,
      arenaSlot: plat.arenaSlot,
      bowlX: plat.x,
      bowlY: plat.y,
      bowlW: plat.w,
      bowlDepth: plat.depth || 44,
      x: plat.x + plat.w * 0.5,
      baseY: boss.baseY,
      spireHeight: 235,
      state: delaySec > 0 ? 'delayed' : 'rising',
      riseProgress: 0,
      eruptProgress: 0,
      hurtActive: false,
      timer: delaySec > 0 ? delaySec : 0.28,
      warningDuration: isClassic ? 0.95 : 1.15,
      eruptDuration: isClassic ? 1.15 : 1.05,
      retractDuration: 0.36,
      seed: 6200 + boss.vineIdCounter * 17
    };
    boss.bowlVines.push(vine);
    return vine;
  }

  function updateBowlVines(boss, dt, game) {
    const bowls = getArenaBowls(game);
    for (let i = boss.bowlVines.length - 1; i >= 0; i--) {
      const v = boss.bowlVines[i];

      // Keep bowl Y synced if needed
      for (let b = 0; b < bowls.length; b++) {
        if (bowls[b].arenaSlot === v.arenaSlot) {
          v.bowlX = bowls[b].x;
          v.bowlY = bowls[b].y;
          v.bowlW = bowls[b].w;
          v.x = bowls[b].x + bowls[b].w * 0.5;
          break;
        }
      }

      if (v.state === 'delayed') {
        v.timer -= dt;
        v.hurtActive = false;
        if (v.timer <= 0) {
          v.state = 'rising';
          v.timer = 0.28;
          if (FF.Audio && FF.Audio.bossWarning) FF.Audio.bossWarning();
        }
      } else if (v.state === 'rising') {
        v.timer -= dt;
        v.riseProgress = Math.min(1, 1 - Math.max(0, v.timer / 0.28));
        v.eruptProgress = 0;
        v.hurtActive = false;
        if (v.timer <= 0) {
          v.state = 'warning';
          v.riseProgress = 1;
          v.timer = v.warningDuration;
        }
      } else if (v.state === 'warning') {
        // Safe telegraph window: scribbled vine body wraps the bowl rim so player can jump!
        v.timer -= dt;
        v.riseProgress = 1;
        v.eruptProgress = 0;
        v.hurtActive = false;
        if (v.timer <= 0) {
          v.state = 'erupting';
          v.timer = v.eruptDuration;
          if (game && game.addShake) game.addShake(5.5, 0.18);
          if (FF.Audio && FF.Audio.dash) FF.Audio.dash();
        }
      } else if (v.state === 'erupting') {
        v.timer -= dt;
        const elapsed = v.eruptDuration - Math.max(0, v.timer);
        // Rapid burst straight up through the bowl in 0.16s, then hold tall spire!
        v.eruptProgress = Math.min(1, elapsed / 0.16);
        v.hurtActive = v.eruptProgress >= 0.25;
        if (v.timer <= 0) {
          v.state = 'retracting';
          v.timer = v.retractDuration;
          v.hurtActive = false;
        }
      } else if (v.state === 'retracting') {
        v.timer -= dt;
        v.hurtActive = false;
        const p = Math.max(0, v.timer / v.retractDuration);
        if (p > 0.45) {
          v.eruptProgress = (p - 0.45) / 0.55;
          v.riseProgress = 1;
        } else {
          v.eruptProgress = 0;
          v.riseProgress = p / 0.45;
        }
        if (v.timer <= 0) {
          boss.bowlVines.splice(i, 1);
        }
      }
    }
  }

  function countActiveSpikyBalls(game) {
    if (!game || !game.enemyProjectiles) return 0;
    let count = 0;
    for (let i = 0; i < game.enemyProjectiles.length; i++) {
      if (game.enemyProjectiles[i].kind === 'spikyBall') count++;
    }
    return count;
  }

  function updateBoss(boss, dt, time, game) {
    if (!boss.active) return;
    if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt);

    const isClassic = boss.difficulty === 'classic';

    if (boss.state === 'ko') {
      boss.koTimer += dt;
      boss.expression = 'ko';
      boss.bowlVines = [];
      const droopX = boss.restHeadX + Math.sin(time * 3.5) * 8;
      const droopY = Math.min(boss.baseY - 140, boss.restHeadY + 105);
      boss.headX += (droopX - boss.headX) * Math.min(1, dt * 3);
      boss.headY += (droopY - boss.headY) * Math.min(1, dt * 3);
      if (Math.random() < dt * 7) {
        game.spawnPetal(
          boss.headX + (Math.random() - 0.5) * 140,
          boss.headY + (Math.random() - 0.5) * 100
        );
      }
      return;
    }

    // Always update active bowl-vine lifecycles independently of Flower Fury's next move!
    updateBowlVines(boss, dt, game);

    // Check Phase 2 transition at 50% HP!
    if (boss.phase === 1 && boss.hp <= boss.maxHp * 0.5 && boss.state !== 'intro' && boss.state !== 'phase2_intro') {
      boss.phase = 2;
      boss.state = 'phase2_intro';
      boss.stateTimer = 1.25;
      boss.expression = 'phase2';
      boss.attackData = {};
      boss.queuedAttack = 'bowl_vines';
      game.activateBossFloorThorns();
      game.addBanner('藤蔓狂怒！在碗台之间跳跃！', 1.9);
      game.addShake(8, 0.35);
      FF.Audio.bossWarning();

      // Kid-friendly Easy mode bonus: toss a floating Heal Cup if player took damage
      if (!isClassic && !boss.phase2HealSpawned && game.player.hp < game.player.maxHp) {
        boss.phase2HealSpawned = true;
        game.stage.healCups.push({
          x: boss.arenaX + 488,
          y: 350,
          heal: 1,
          collected: false,
          seed: 7599
        });
      }
      return;
    }

    // Intro rise from the ground!
    if (boss.state === 'intro') {
      boss.stateTimer -= dt;
      const p = 1 - Math.max(0, boss.stateTimer / 1.25);
      const ease = 1 - Math.pow(1 - p, 3);
      boss.headX = boss.restHeadX;
      boss.headY = (boss.baseY + 110) + (boss.restHeadY - (boss.baseY + 110)) * ease;
      if (boss.stateTimer <= 0) {
        boss.state = 'idle';
        boss.stateTimer = isClassic ? 0.5 : 0.7;
        // Start with the iconic IMG_9166.heic bowl-vine -> spiky-ball combo!
        boss.queuedAttack = 'bowl_vines';
      }
      return;
    }

    // Phase 2 transition roar
    if (boss.state === 'phase2_intro') {
      boss.stateTimer -= dt;
      boss.headX = boss.restHeadX + Math.sin(time * 24) * 6;
      boss.headY = boss.restHeadY + Math.cos(time * 18) * 6;
      if (boss.stateTimer <= 0) {
        boss.state = 'idle';
        boss.stateTimer = isClassic ? 0.45 : 0.65;
      }
      return;
    }

    // Idle sway between attacks (much shorter cooldowns so Flower Fury stays lively!)
    if (boss.state === 'idle') {
      boss.expression = boss.phase === 2 ? 'phase2' : 'happy';
      const swayX = boss.restHeadX + Math.sin(time * 2.5) * 18;
      const swayY = boss.restHeadY + Math.cos(time * 3.0) * 20;
      boss.headX += (swayX - boss.headX) * Math.min(1, dt * 7);
      boss.headY += (swayY - boss.headY) * Math.min(1, dt * 7);

      boss.stateTimer -= dt;
      if (boss.stateTimer <= 0) {
        chooseNextAttack(boss, game);
      }
      return;
    }

    // Windup telegraph
    if (boss.state === 'windup') {
      boss.stateTimer -= dt;
      runWindup(boss, dt, time, game);
      if (boss.stateTimer <= 0) {
        beginAttackExecution(boss, game);
      }
      return;
    }

    // Active attack execution
    if (boss.state === 'attack') {
      boss.stateTimer -= dt;
      runAttack(boss, dt, time, game);
      if (boss.stateTimer <= 0) {
        if (boss.queuedAttack) {
          // Immediately chain queued follow-up (e.g. spiky_ball_spit right after bowl_vines!)
          chooseNextAttack(boss, game);
        } else {
          boss.state = 'idle';
          boss.stateTimer = isClassic
            ? (boss.phase === 2 ? 0.42 : 0.55)
            : (boss.phase === 2 ? 0.62 : 0.78);
        }
      }
    }
  }

  function chooseNextAttack(boss, game) {
    let chosen;
    if (boss.queuedAttack) {
      chosen = boss.queuedAttack;
      boss.queuedAttack = '';
    } else {
      const pool = boss.phase === 1
        ? ['bowl_vines', 'spit_chompers', 'sunflower_lunge', 'summon_winged', 'bowl_vines']
        : ['bowl_vines', 'pollen_wave', 'sunflower_lunge', 'vine_and_chomper', 'bowl_vines'];

      const candidates = pool.filter((a) => a !== boss.lastAttack);
      chosen = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    }

    boss.lastAttack = chosen;
    boss.attackName = chosen;
    boss.state = 'windup';
    boss.attackData = {};

    const isClassic = boss.difficulty === 'classic';

    if (chosen === 'bowl_vines') {
      boss.expression = 'phase2';
      boss.stateTimer = isClassic ? 0.35 : 0.45;
      // Pick target bowl(s) — ALWAYS leaving at least 1 of the 3 arena bowls safe!
      const bowls = getArenaBowls(game);
      // Sort bowls by distance to player so the closest bowl is targeted first
      const sorted = bowls.slice().sort((a, b) => {
        const da = Math.abs(a.x + a.w * 0.5 - game.player.x);
        const db = Math.abs(b.x + b.w * 0.5 - game.player.x);
        return da - db;
      });
      const primary = sorted[0] || null;
      // In Phase 2 (or 50% of Phase 1 on Classic), stagger a 2nd bowl right after so
      // 1 bowl erupts while a 2nd rises & 1 bowl stays completely safe (just like IMG_9166.heic!)
      let secondary = null;
      if (sorted.length >= 3 && (boss.phase === 2 || (isClassic && Math.random() < 0.5))) {
        secondary = sorted[1];
      }
      boss.attackData = { primary, secondary };
      FF.Audio.bossWarning();
    } else if (chosen === 'spiky_ball_spit') {
      // Chained right after bowl_vines: spits 1 spiky ball, waits ~1s, spits 2nd (max 2!)
      boss.expression = 'windup';
      boss.stateTimer = isClassic ? 0.32 : 0.4;
      boss.attackData = { fired: 0, nextShot: 0 };
    } else if (chosen === 'spit_chompers') {
      boss.expression = 'windup';
      boss.stateTimer = isClassic ? 0.45 : 0.58;
      boss.attackData = { fired: 0, nextShot: 0 };
    } else if (chosen === 'summon_winged') {
      boss.expression = 'happy';
      boss.stateTimer = 0.42;
    } else if (chosen === 'sunflower_lunge') {
      boss.expression = 'windup';
      boss.stateTimer = isClassic ? 0.65 : 0.8;
      const highLane = Math.random() < 0.5;
      boss.attackData = {
        targetY: highLane ? 345 : 515,
        targetX: boss.arenaX + 410,
        highLane
      };
      FF.Audio.bossWarning();
    } else if (chosen === 'pollen_wave') {
      boss.expression = 'windup';
      boss.stateTimer = 0.48;
      boss.attackData = { fired: 0, nextShot: 0 };
    } else if (chosen === 'vine_and_chomper') {
      boss.expression = 'phase2';
      boss.stateTimer = 0.45;
    }
  }

  function runWindup(boss, dt, time) {
    if (boss.attackName === 'sunflower_lunge') {
      const pullX = boss.restHeadX + 52;
      const pullY = boss.attackData.targetY;
      boss.headX += (pullX - boss.headX) * Math.min(1, dt * 8);
      boss.headY += (pullY - boss.headY) * Math.min(1, dt * 8);
    } else {
      boss.headX = boss.restHeadX + Math.sin(time * 28) * 5;
      boss.headY = boss.restHeadY + Math.cos(time * 24) * 5;
    }
  }

  function beginAttackExecution(boss, game) {
    boss.state = 'attack';
    const isClassic = boss.difficulty === 'classic';

    if (boss.attackName === 'bowl_vines') {
      boss.expression = 'phase2';
      const primary = boss.attackData.primary;
      const secondary = boss.attackData.secondary;
      if (primary) {
        spawnBowlVine(boss, primary, isClassic, 0);
      }
      if (secondary) {
        // Stagger 2nd bowl by 0.65s so player sees one erupting + one rising + one safe!
        spawnBowlVine(boss, secondary, isClassic, 0.65);
      }
      boss.stateTimer = 0.65;
      // Right after using the bowl-vine spike ability, chain into spiky-ball spit (1, wait ~1s, 2 — max 2!)
      boss.queuedAttack = 'spiky_ball_spit';
    } else if (boss.attackName === 'spiky_ball_spit') {
      boss.expression = 'spit';
      // 1st shot immediately, wait ~1.0s, 2nd shot, brief follow-through
      boss.stateTimer = 1.45;
      boss.attackData.fired = 0;
      boss.attackData.nextShot = 0.05;
    } else if (boss.attackName === 'spit_chompers') {
      boss.expression = 'spit';
      boss.stateTimer = 1.15;
      boss.attackData.fired = 0;
      boss.attackData.nextShot = 0.05;
    } else if (boss.attackName === 'summon_winged') {
      boss.expression = 'happy';
      boss.stateTimer = 0.6;
      game.spawnBossWingedSeed(isClassic);
      FF.Audio.bossWarning();
    } else if (boss.attackName === 'sunflower_lunge') {
      boss.expression = 'lunge';
      boss.stateTimer = isClassic ? 1.3 : 1.5;
      boss.attackData.totalTime = boss.stateTimer;
      FF.Audio.dash();
    } else if (boss.attackName === 'pollen_wave') {
      boss.expression = 'spit';
      boss.stateTimer = 1.35;
      boss.attackData.fired = 0;
      boss.attackData.nextShot = 0.05;
    } else if (boss.attackName === 'vine_and_chomper') {
      boss.expression = 'phase2';
      boss.stateTimer = 0.85;
      game.spawnBossVine(boss.arenaX + 868);
      game.spawnBossChomper(boss.headX - 65, 425, isClassic ? -195 : -158);
      FF.Audio.bossWarning();
    }
  }

  function runAttack(boss, dt, time, game) {
    const isClassic = boss.difficulty === 'classic';

    if (boss.attackName === 'spiky_ball_spit') {
      boss.attackData.nextShot -= dt;
      // Spits 1 spiky ball, waits ~1.0s, then spits a 2nd — strictly max 2 at a time!
      if (boss.attackData.fired < 2 && boss.attackData.nextShot <= 0) {
        if (countActiveSpikyBalls(game) < 2) {
          const idx = boss.attackData.fired;
          const mouthX = boss.headX - 68;
          const mouthY = boss.headY + 14;
          const targetX = game.player ? game.player.x : (boss.arenaX + 420);
          const targetY = game.player ? (game.player.y - 44) : 440;
          const dx = targetX - mouthX;
          const dy = targetY - mouthY;
          const ang = Math.atan2(dy, Math.min(-180, dx));
          const spd = isClassic ? 285 : 235;

          game.spawnEnemyProjectile({
            x: mouthX,
            y: mouthY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 18,
            kind: 'spikyBall',
            parryable: false,
            seed: 1600 + Math.floor(time * 100) + idx * 31
          });
          FF.Audio.shoot();
        }
        boss.attackData.fired++;
        // Wait ~1 full second before spitting the 2nd spiky ball!
        boss.attackData.nextShot = 1.0;
      }
      boss.headX = boss.restHeadX - Math.sin(time * 14) * 9;
      boss.headY = boss.restHeadY + Math.cos(time * 10) * 10;
    } else if (boss.attackName === 'spit_chompers') {
      boss.attackData.nextShot -= dt;
      const maxShots = isClassic ? 3 : 2;
      if (boss.attackData.fired < maxShots && boss.attackData.nextShot <= 0) {
        const idx = boss.attackData.fired;
        const laneY = idx % 2 === 0 ? 450 : 355;
        game.spawnBossChomper(boss.headX - 65, laneY, isClassic ? -200 : -158);
        FF.Audio.shoot();
        boss.attackData.fired++;
        boss.attackData.nextShot = isClassic ? 0.42 : 0.56;
      }
      boss.headX = boss.restHeadX - Math.sin(time * 12) * 8;
      boss.headY = boss.restHeadY + Math.cos(time * 8) * 10;
    } else if (boss.attackName === 'sunflower_lunge') {
      const total = boss.attackData.totalTime || 1.5;
      const elapsed = total - Math.max(0, boss.stateTimer);
      const t = elapsed / total;
      let ext = 0;
      if (t < 0.38) {
        const u = t / 0.38;
        ext = 1 - Math.pow(1 - u, 3);
      } else if (t < 0.58) {
        ext = 1;
      } else {
        const u = (t - 0.58) / 0.42;
        ext = 1 - u * u;
      }
      const startX = boss.restHeadX + 45;
      boss.headX = startX + (boss.attackData.targetX - startX) * ext;
      boss.headY = boss.attackData.targetY + Math.sin(time * 14) * 5;
    } else if (boss.attackName === 'pollen_wave') {
      boss.attackData.nextShot -= dt;
      const totalPollen = isClassic ? 4 : 3;
      if (boss.attackData.fired < totalPollen && boss.attackData.nextShot <= 0) {
        const idx = boss.attackData.fired;
        const isParry = idx === 1;
        const speed = isClassic ? -205 : -162;
        const startY = 345 + (idx % 3) * 68;
        game.spawnEnemyProjectile({
          x: boss.headX - 68,
          y: startY,
          vx: speed,
          vy: 0,
          waveAmp: 34,
          waveSpeed: 3.0,
          baseY: startY,
          r: isParry ? 17 : 13,
          kind: 'pollen',
          parryable: isParry,
          seed: 1300 + Math.floor(time * 100) + idx * 17
        });
        FF.Audio.shoot();
        boss.attackData.fired++;
        boss.attackData.nextShot = isClassic ? 0.34 : 0.46;
      }
      boss.headX = boss.restHeadX - Math.sin(time * 14) * 10;
      boss.headY = boss.restHeadY + Math.cos(time * 10) * 12;
    } else {
      boss.headX = boss.restHeadX + Math.sin(time * 5) * 12;
      boss.headY = boss.restHeadY + Math.cos(time * 4) * 12;
    }
  }

  /**
   * Returns active damaging hitboxes for erupted bowl-vine spires.
   * Safe during 'rising', 'warning', and 'retracting'!
   */
  function getBowlVineHazards(boss) {
    if (!boss || !boss.bowlVines || boss.state === 'ko') return [];
    const hazards = [];
    for (let i = 0; i < boss.bowlVines.length; i++) {
      const v = boss.bowlVines[i];
      if (!v.hurtActive) continue;
      const topY = v.bowlY - v.spireHeight * v.eruptProgress;
      const halfW = Math.min(46, v.bowlW * 0.34);
      hazards.push({
        x: v.x - halfW,
        y: topY,
        w: halfW * 2,
        h: v.baseY - topY,
        centerX: v.x,
        vine: v
      });
    }
    return hazards;
  }

  function drawBossTelegraph(ctx, boss, time) {
    if (!boss.active || boss.state !== 'windup' || boss.attackName !== 'sunflower_lunge') return;
    const S = FF.Sketch;
    const laneY = boss.attackData.targetY;
    const leftX = boss.arenaX + 350;
    const rightX = boss.headX - 88;
    const pulse = 0.55 + Math.sin(time * 24) * 0.35;

    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.setLineDash([14, 10]);
    ctx.strokeStyle = S.INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rightX, laneY);
    ctx.lineTo(leftX, laneY);
    ctx.stroke();
    ctx.setLineDash([]);

    S.poly(
      ctx,
      [
        [leftX + 20, laneY - 14],
        [leftX - 4, laneY],
        [leftX + 20, laneY + 14]
      ],
      { stroke: S.INK, width: 3.2, seed: 991 }
    );
    ctx.restore();
  }

  FF.Boss = {
    create: createBoss,
    start: startBoss,
    update: updateBoss,
    getBowlVineHazards,
    drawTelegraph: drawBossTelegraph
  };
})(window.FlowerFury = window.FlowerFury || {});
