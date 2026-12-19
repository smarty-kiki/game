(function (FF) {
  'use strict';

  const GROUND_Y = 610;
  const ARENA_X = 3600;
  const STAGE_WIDTH = 4880;

  // Clean stage factory so future stages (Stage 2, Stage 3...) can follow the exact same shape!
  function createStage1() {
    const bowlPlatforms = [
      // Zone 1: Sketchbook Meadow intro bowl
      { x: 455, y: 498, w: 145, depth: 40, bobAmp: 5, bobSpeed: 2.0, bobPhase: 0.2, seed: 301 },

      // Zone 2: Thorn Patch Hop (generous kid-friendly gaps)
      { x: 1030, y: 495, w: 150, depth: 42, bobAmp: 5, bobSpeed: 2.1, bobPhase: 0.5, seed: 302 },
      { x: 1275, y: 448, w: 150, depth: 42, bobAmp: 6, bobSpeed: 1.9, bobPhase: 1.4, seed: 303 },
      { x: 1525, y: 486, w: 150, depth: 42, bobAmp: 5, bobSpeed: 2.2, bobPhase: 2.2, seed: 304 },
      { x: 1755, y: 432, w: 135, depth: 38, bobAmp: 5, bobSpeed: 2.0, bobPhase: 3.1, seed: 305 },

      // Zone 3: Bramble Hollow (high & low paths)
      { x: 1930, y: 488, w: 135, depth: 38, bobAmp: 4, bobSpeed: 2.1, bobPhase: 0.8, seed: 306 },
      { x: 2320, y: 388, w: 140, depth: 40, bobAmp: 5, bobSpeed: 1.8, bobPhase: 1.7, seed: 307 },
      { x: 2635, y: 465, w: 140, depth: 40, bobAmp: 5, bobSpeed: 2.3, bobPhase: 2.6, seed: 308 },
      { x: 2875, y: 425, w: 145, depth: 40, bobAmp: 6, bobSpeed: 2.0, bobPhase: 3.4, seed: 309 },
      { x: 3080, y: 486, w: 135, depth: 38, bobAmp: 4, bobSpeed: 2.1, bobPhase: 0.4, seed: 310 },

      // Zone 5: Boss Arena — 3 Iconic Floating Bowl Platforms matching Graham's drawing!
      { x: ARENA_X + 135, y: 492, w: 155, depth: 44, bobAmp: 5, bobSpeed: 1.9, bobPhase: 0.0, seed: 321, arenaSlot: 0 },
      { x: ARENA_X + 410, y: 482, w: 155, depth: 44, bobAmp: 5, bobSpeed: 2.1, bobPhase: 1.3, seed: 322, arenaSlot: 1 },
      { x: ARENA_X + 685, y: 492, w: 155, depth: 44, bobAmp: 5, bobSpeed: 2.0, bobPhase: 2.6, seed: 323, arenaSlot: 2 }
    ];

    const solidLedges = [
      { x: 2245, y: 500, w: 285, h: 110, seed: 4501 }
    ];

    const thornZones = [
      { x1: 1055, x2: 1745, active: true, grow: 1 },
      // Boss Phase 2 floor thorns (inactive until Flower Fury reaches 50% HP!)
      { x1: ARENA_X + 20, x2: ARENA_X + 985, active: false, grow: 0, isBossFloor: true }
    ];

    const signposts = [
      { x: 265, y: GROUND_Y, w: 215, h: 60, text: ['边跑边射 →', 'X / J / 自动射击'], seed: 5001 },
      { x: 925, y: GROUND_Y, w: 205, h: 60, text: ['跳上碗台！', '小心荆棘'], seed: 5002 },
      { x: 1855, y: GROUND_Y, w: 215, h: 60, text: ['轰掉涂鸦！', '或者直接跳过去'], seed: 5003 },
      { x: 3505, y: GROUND_Y, w: 210, h: 60, text: ['Boss 就在前面 →', '“FLOWER FURY”'], seed: 5004 }
    ];

    // Stage enemies (enemies in the side-scrolling section; boss spawns its own!)
    const enemies = [
      // Zone 1: Friendly intro Chomper
      {
        type: 'chomper',
        x: 780,
        y: 475,
        homeX: 780,
        homeY: 475,
        w: 46,
        h: 44,
        hp: 3,
        maxHp: 3,
        patrolAmpX: 65,
        patrolAmpY: 22,
        speed: 1.5,
        seed: 410,
        hitFlash: 0,
        alive: true
      },
      // Zone 2: Winged Seed Pod patrolling over the thorn bowls
      {
        type: 'winged',
        x: 1410,
        y: 185,
        homeX: 1410,
        homeY: 185,
        w: 76,
        h: 38,
        hp: 4,
        maxHp: 4,
        patrolAmpX: 180,
        patrolAmpY: 16,
        speed: 1.15,
        dropTimer: 1.4,
        dropCount: 0,
        seed: 510,
        hitFlash: 0,
        alive: true
      },
      // Zone 2->3: Destructible Giant Scribble Bramble (shoot it like Graham's drawing!)
      {
        type: 'scribble',
        x: 2095,
        baseY: GROUND_Y,
        height: 215,
        currentHeight: 215,
        width: 96,
        hp: 7,
        maxHp: 7,
        destructible: true,
        state: 'up',
        seed: 610,
        hitFlash: 0,
        alive: true
      },
      // Zone 3: Bramble Hollow Chompers + Wiggling Vine + Winged Pod + Periodic Scribble
      {
        type: 'chomper',
        x: 2450,
        y: 415,
        homeX: 2450,
        homeY: 415,
        w: 46,
        h: 44,
        hp: 3,
        maxHp: 3,
        patrolAmpX: 70,
        patrolAmpY: 20,
        speed: 1.7,
        seed: 412,
        hitFlash: 0,
        alive: true
      },
      {
        type: 'vine',
        x: 2710,
        baseY: GROUND_Y,
        height: 175,
        currentHeight: 175,
        width: 34,
        hp: 4,
        maxHp: 4,
        curveDir: -1,
        spitTimer: 2.2,
        seed: 710,
        hitFlash: 0,
        alive: true
      },
      {
        type: 'winged',
        x: 2810,
        y: 175,
        homeX: 2810,
        homeY: 175,
        w: 76,
        h: 38,
        hp: 4,
        maxHp: 4,
        patrolAmpX: 170,
        patrolAmpY: 16,
        speed: 1.25,
        dropTimer: 1.8,
        dropCount: 1,
        seed: 512,
        hitFlash: 0,
        alive: true
      },
      {
        type: 'scribble',
        x: 2995,
        baseY: GROUND_Y,
        height: 210,
        currentHeight: 0,
        width: 90,
        hp: 6,
        maxHp: 6,
        destructible: true,
        periodic: true,
        state: 'hidden',
        timer: 0.8,
        seed: 615,
        hitFlash: 0,
        alive: true
      },
      {
        type: 'chomper',
        x: 3115,
        y: 385,
        homeX: 3115,
        homeY: 385,
        w: 46,
        h: 44,
        hp: 3,
        maxHp: 3,
        patrolAmpX: 55,
        patrolAmpY: 26,
        speed: 1.6,
        seed: 415,
        hitFlash: 0,
        alive: true
      }
    ];

    // 12 Sketch Coins placed along fun arcs & rewards
    const coins = [
      { x: 495, y: 440, collected: false, seed: 7001 },
      { x: 530, y: 415, collected: false, seed: 7002 },
      { x: 565, y: 440, collected: false, seed: 7003 },

      { x: 1105, y: 432, collected: false, seed: 7004 },
      { x: 1350, y: 385, collected: false, seed: 7005 },
      { x: 1600, y: 422, collected: false, seed: 7006 },
      { x: 1822, y: 368, collected: false, seed: 7007 },

      { x: 2095, y: 548, collected: false, seed: 7008 }, // Hidden right inside the Scribble Bramble!
      { x: 2390, y: 448, collected: false, seed: 7009 },
      { x: 2705, y: 402, collected: false, seed: 7010 },
      { x: 2948, y: 362, collected: false, seed: 7011 },
      { x: 3148, y: 424, collected: false, seed: 7012 }
    ];

    const healCups = [
      { x: 2390, y: 332, heal: 1, collected: false, seed: 7501 },
      { x: 3415, y: 530, heal: 2, collected: false, seed: 7502 }
    ];

    const checkpoint = {
      x: 3290,
      y: GROUND_Y,
      active: false
    };

    return {
      id: 'stage1',
      name: 'Flower Fury',
      groundY: GROUND_Y,
      arenaX: ARENA_X,
      bossTriggerX: ARENA_X + 75,
      stageWidth: STAGE_WIDTH,
      playerStart: { x: 135, y: GROUND_Y },
      bowlPlatforms,
      solidLedges,
      thornZones,
      signposts,
      enemies,
      coins,
      healCups,
      checkpoint
    };
  }

  FF.Stage1 = {
    GROUND_Y,
    ARENA_X,
    STAGE_WIDTH,
    create: createStage1
  };
})(window.FlowerFury = window.FlowerFury || {});
