(function (FF) {
  'use strict';

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const GROUND_Y = 760; // Sky stage: no ground floor (fallback Y below viewport)
  const FALL_Y = 745;

  // Kid-friendly rightward auto-scroll speeds (px/s) by boss phase
  const SCROLL_SPEEDS = {
    1: 122,
    2: 142,
    3: 160
  };

  // Three comfortable jump-height lanes matching the hand-drawn cloud layout
  const LANE_Y = [378, 468, 552];

  // Deterministic pseudo-random helper so cloud streams feel varied yet balanced
  function nextRand(state) {
    state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
    return state.rng / 4294967296;
  }

  function makeCloud(x, y, w, seed, opts) {
    const o = opts || {};
    return {
      x,
      y,
      w,
      depth: o.depth || (w >= 175 ? 50 : 44),
      lobes: o.lobes || (w >= 185 ? 4 : 3),
      bobAmp: o.bobAmp !== undefined ? o.bobAmp : 4.5,
      bobSpeed: o.bobSpeed || (1.7 + (seed % 5) * 0.14),
      bobPhase: o.bobPhase !== undefined ? o.bobPhase : (seed % 11) * 0.55,
      seed,
      isCloud: true,
      isBonus: !!o.isBonus
    };
  }

  /**
   * Streams the next cloud platform ahead of `clouds` whenever the rightmost
   * main cloud ends before `rightEdgeX`. Also spawns occasional floating coins
   * and heal cups if `state.coins` / `state.healCups` are provided.
   *
   * @param {Array} clouds - Array of cloud platform objects (typically stage.bowlPlatforms)
   * @param {number} rightEdgeX - World X coordinate to populate clouds up to
   * @param {Object} [state] - Persistent streaming state (stage.cloudState)
   * @returns {Object|null} The newly spawned main cloud, or null if none needed yet
   */
  function spawnNextCloud(clouds, rightEdgeX, state) {
    const st = state || {
      rng: 202602,
      seedCounter: 2100,
      laneIndex: 1,
      cloudCount: clouds.length,
      lastRightX: 0,
      lastY: LANE_Y[1],
      coins: null,
      healCups: null
    };

    // Determine current rightmost main cloud edge
    let rightmostX = st.lastRightX || 0;
    let lastY = st.lastY !== undefined ? st.lastY : LANE_Y[1];
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      if (c.isBonus) continue;
      const edge = c.x + c.w;
      if (edge > rightmostX) {
        rightmostX = edge;
        lastY = c.y;
      }
    }

    if (rightmostX >= rightEdgeX) {
      return null;
    }

    // Pick next height lane (never jump more than 1 lane up/down so every jump is fair!)
    const rLane = nextRand(st);
    let nextLane = st.laneIndex !== undefined ? st.laneIndex : 1;
    if (nextLane === 0) {
      nextLane = rLane < 0.72 ? 1 : 0;
    } else if (nextLane === 2) {
      nextLane = rLane < 0.72 ? 1 : 2;
    } else {
      if (rLane < 0.38) nextLane = 0;
      else if (rLane < 0.76) nextLane = 2;
      else nextLane = 1;
    }

    const baseY = LANE_Y[nextLane];
    const jitterY = Math.round((nextRand(st) - 0.5) * 26);
    const y = Math.max(350, Math.min(572, baseY + jitterY));

    // Slightly tighter gap when jumping upward so kids always make it comfortably
    const rising = y < lastY - 25;
    const minGap = rising ? 88 : 96;
    const maxGap = rising ? 132 : 156;
    const gap = Math.round(minGap + nextRand(st) * (maxGap - minGap));
    const width = Math.round(145 + nextRand(st) * 44);
    const x = Math.round(rightmostX + gap);

    st.seedCounter = (st.seedCounter || 2100) + 1;
    st.cloudCount = (st.cloudCount || 0) + 1;
    st.laneIndex = nextLane;
    st.lastRightX = x + width;
    st.lastY = y;

    const cloud = makeCloud(x, y, width, st.seedCounter);
    clouds.push(cloud);

    // Every ~3rd cloud, add a staggered high/low bonus cloud so player has 2-tier dodge options
    if (st.cloudCount % 3 === 0) {
      const altLane = nextLane === 0 ? 2 : (nextLane === 2 ? 0 : (nextRand(st) < 0.5 ? 0 : 2));
      const altY = LANE_Y[altLane] + Math.round((nextRand(st) - 0.5) * 18);
      const altW = Math.round(132 + nextRand(st) * 32);
      const altX = Math.round(x + (nextRand(st) - 0.3) * 55);
      st.seedCounter++;
      clouds.push(makeCloud(altX, altY, altW, st.seedCounter, { isBonus: true, lobes: 3 }));
    }

    // Occasional floating Sketch Coins above clouds
    if (st.coins && st.cloudCount % 2 === 0) {
      const coinX = Math.round(x + width * 0.5);
      const coinY = Math.round(y - 54);
      st.coins.push({
        x: coinX,
        y: coinY,
        collected: false,
        seed: 7200 + st.cloudCount
      });
    }

    // Occasional floating Heal Cup (every ~12 clouds) so long sky battles feel generous
    if (st.healCups && st.cloudCount > 0 && st.cloudCount % 12 === 0) {
      st.healCups.push({
        x: Math.round(x + width * 0.5),
        y: Math.round(y - 72),
        heal: 1,
        collected: false,
        seed: 7800 + st.cloudCount
      });
    }

    return cloud;
  }

  /**
   * Convenience helper: keeps streaming clouds until `rightEdgeX` is covered.
   */
  function ensureCloudsAhead(stage, rightEdgeX) {
    let guard = 0;
    while (guard < 16) {
      const spawned = spawnNextCloud(stage.bowlPlatforms, rightEdgeX, stage.cloudState);
      if (!spawned) break;
      guard++;
    }
  }

  /**
   * Removes clouds, coins, and heal cups that have scrolled far behind `leftEdgeX`.
   */
  function pruneBehind(stage, leftEdgeX) {
    const plats = stage.bowlPlatforms;
    for (let i = plats.length - 1; i >= 0; i--) {
      if (plats[i].x + plats[i].w < leftEdgeX) {
        plats.splice(i, 1);
      }
    }
    if (stage.coins) {
      for (let i = stage.coins.length - 1; i >= 0; i--) {
        if (stage.coins[i].x < leftEdgeX) stage.coins.splice(i, 1);
      }
    }
    if (stage.healCups) {
      for (let i = stage.healCups.length - 1; i >= 0; i--) {
        if (stage.healCups[i].x < leftEdgeX) stage.healCups.splice(i, 1);
      }
    }
  }

  /**
   * Finds the safest visible cloud near `targetX` for rescuing the player
   * if they fall behind the scrolling left edge or drop below the clouds.
   */
  function findSafeCloud(stage, targetX, minX) {
    const plats = stage.bowlPlatforms || [];
    const floorX = minX !== undefined ? minX : targetX - 100;
    let best = null;
    let bestScore = Infinity;

    for (let i = 0; i < plats.length; i++) {
      const c = plats[i];
      const cx = c.x + c.w * 0.5;
      if (cx < floorX) continue;
      const score = Math.abs(cx - targetX) + (c.isBonus ? 60 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }

    // Fallback: spawn an emergency rescue cloud right at targetX if somehow none found
    if (!best) {
      best = makeCloud(Math.round(targetX - 85), 460, 175, 2999, { lobes: 3 });
      plats.push(best);
    }
    return best;
  }

  function getScrollSpeed(phase, difficulty) {
    const base = SCROLL_SPEEDS[phase] || SCROLL_SPEEDS[1];
    return difficulty === 'classic' ? Math.round(base * 1.12) : base;
  }

  function createStage2() {
    // Initial hand-crafted cloud layout inspired directly by the sketchbook drawing:
    // starter cloud on left, staggered 2-tier flat-top scalloped clouds stretching right!
    const clouds = [
      makeCloud(70, 456, 225, 2001, { lobes: 4, bobAmp: 3.5 }),
      makeCloud(375, 536, 155, 2002, { lobes: 3 }),
      makeCloud(480, 412, 165, 2003, { lobes: 3, isBonus: true }),
      makeCloud(620, 466, 168, 2004, { lobes: 3 }),
      makeCloud(865, 540, 160, 2005, { lobes: 3 }),
      makeCloud(955, 418, 155, 2006, { lobes: 3, isBonus: true }),
      makeCloud(1110, 462, 172, 2007, { lobes: 3 }),
      makeCloud(1365, 392, 162, 2008, { lobes: 3 }),
      makeCloud(1605, 474, 170, 2009, { lobes: 3 }),
      makeCloud(1865, 544, 160, 2010, { lobes: 3 }),
      makeCloud(1940, 415, 152, 2011, { lobes: 3, isBonus: true }),
      makeCloud(2110, 460, 175, 2012, { lobes: 4 })
    ];

    const coins = [
      { x: 560, y: 356, collected: false, seed: 7101 },
      { x: 704, y: 410, collected: false, seed: 7102 },
      { x: 1032, y: 362, collected: false, seed: 7103 },
      { x: 1446, y: 336, collected: false, seed: 7104 },
      { x: 1690, y: 418, collected: false, seed: 7105 },
      { x: 2195, y: 402, collected: false, seed: 7106 }
    ];

    const healCups = [
      { x: 1945, y: 472, heal: 1, collected: false, seed: 7601 }
    ];

    const cloudState = {
      rng: 202602,
      seedCounter: 2100,
      laneIndex: 1,
      cloudCount: clouds.length,
      lastRightX: 2110 + 175,
      lastY: 460,
      coins,
      healCups
    };

    return {
      id: 'stage2',
      name: 'Cloud Dragon',
      subtitle: '第二关：云端追击',
      autoScroll: true,
      noGround: true,
      scrollSpeed: SCROLL_SPEEDS[1],
      scrollSpeeds: SCROLL_SPEEDS,
      groundY: GROUND_Y,
      fallY: FALL_Y,
      arenaX: 0,
      bossTriggerX: 0,
      stageWidth: Infinity,
      playerStart: { x: 180, y: 456 },
      // Alias `clouds` and `bowlPlatforms` to the same array so platform physics works identically
      bowlPlatforms: clouds,
      clouds: clouds,
      solidLedges: [],
      thornZones: [],
      signposts: [],
      enemies: [],
      coins,
      healCups,
      checkpoint: { x: -9999, y: GROUND_Y, active: false },
      cloudState
    };
  }

  FF.Stage2 = {
    VIEW_W,
    VIEW_H,
    GROUND_Y,
    FALL_Y,
    SCROLL_SPEEDS,
    create: createStage2,
    spawnNextCloud,
    ensureCloudsAhead,
    pruneBehind,
    findSafeCloud,
    getScrollSpeed
  };
})(window.FlowerFury = window.FlowerFury || {});
