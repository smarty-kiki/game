(function (FF) {
  'use strict';

  const S = FF.Sketch;
  const Sprites = FF.Sprites;
  const Audio = FF.Audio;
  const GamepadMgr = FF.Gamepad;
  const TouchMgr = FF.Touch;

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const FIXED_DT = 1 / 60;

  // Physics constants (tuned for joyful, responsive Cuphead-lite platforming)
  const GRAVITY = 1680;
  const MAX_FALL = 880;
  const RUN_SPEED = 345;
  const JUMP_VEL = -705;
  const DASH_SPEED = 650;
  const DASH_DURATION = 0.23;
  const DASH_COOLDOWN = 0.62;
  const COYOTE_TIME = 0.12;
  const JUMP_BUFFER = 0.12;
  const FIRE_COOLDOWN = 0.15;

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // Toolbar UI bindings
  const btnAutoFire = document.getElementById('btn-autofire');
  const lblAutoFire = document.getElementById('autofire-label');
  const btnMute = document.getElementById('btn-mute');
  const lblMute = document.getElementById('mute-label');
  const btnPause = document.getElementById('btn-pause');
  const btnControls = document.getElementById('btn-controls');
  const controlsDialog = document.getElementById('controls-dialog');
  const padStatusBadge = document.getElementById('pad-status');
  const quickHintBar = document.getElementById('quick-hint');
  const btnStagePrev = document.getElementById('btn-stage-prev');
  const btnStageNext = document.getElementById('btn-stage-next');
  const stageTagEl = document.getElementById('stage-tag');

  // Stage metadata catalog (Stage 1: Flower Fury, Stage 2: Cloud Dragon)
  const STAGES = [
    {
      num: 1,
      id: 'stage1',
      title: 'Flower Fury',
      subtitle: '第一关：速写草地',
      bossTitle: '“FLOWER FURY”',
      victorySub: '“Flower Fury” 已被击败！'
    },
    {
      num: 2,
      id: 'stage2',
      title: 'Cloud Dragon',
      subtitle: '第二关：云端追击',
      bossTitle: '“CLOUD DRAGON”',
      victorySub: '“Cloud Dragon” 已被击败！'
    }
  ];

  function getStageMeta(num) {
    return STAGES[(num || game.selectedStage || 1) - 1] || STAGES[0];
  }

  // Keyboard & pointer state
  const keys = {};
  const justPressed = {};
  const pointer = { x: VIEW_W * 0.5, y: VIEW_H * 0.5, down: false, activeAim: false };

  // Clickable canvas hit regions for Title / Pause / Game Over / Victory buttons
  let uiButtons = [];
  let menuIndex = 0;

  // Core game state object
  const game = {
    mode: 'title', // title | playing | paused | gameover | victory
    selectedStage: 1, // 1 (Flower Fury) | 2 (Cloud Dragon)
    inputMode: 'keyboard', // keyboard | gamepad | touch
    difficulty: 'easy', // easy (5 HP) | classic (3 HP)
    autoFire: false,
    time: 0,
    runTime: 0,
    hitstop: 0,
    shakeTime: 0,
    shakeMag: 0,
    lagFlashTimer: 0,
    camX: 0,
    bossLocked: false,
    checkpointReached: false,
    stage: null,
    boss: null,
    player: null,
    bullets: [],
    enemyProjectiles: [],
    particles: [],
    popups: [],
    banners: [],
    stats: {
      coins: 0,
      totalCoins: 12,
      parries: 0,
      hitsTaken: 0
    },
    koSequenceTimer: 0,
    pausedByDialog: false,
    spawnBossChomper,
    spawnBossWingedSeed,
    spawnBossScribbleSpire,
    spawnBossVine,
    spawnEnemyProjectile,
    activateBossFloorThorns,
    addBanner,
    addShake,
    spawnPetal,
    selectStage: switchStageTo
  };

  // Expose light debug/test hook for verification without polluting globals
  FF.Game = game;

  // ------------------------------------------------------------------
  // INITIALIZATION & STAGE RESET
  // ------------------------------------------------------------------
  function createPlayer(x, y, difficulty) {
    const maxHp = difficulty === 'classic' ? 3 : 5;
    return {
      x,
      y,
      prevY: y,
      vx: 0,
      vy: 0,
      w: 38,
      h: 82,
      facing: 1,
      aimAngle: 0,
      aimLocked: false,
      onGround: false,
      standingPlat: null,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      dropTimer: 0,
      dashing: false,
      dashTimer: 0,
      dashCooldown: 0,
      airDashReady: true,
      fireTimer: 0,
      shootFlash: 0,
      hp: maxHp,
      maxHp,
      superMeter: 0, // 0 .. 100
      invulnTimer: 0,
      hurtTimer: 0,
      squashX: 1,
      squashY: 1,
      victory: false
    };
  }

  function syncStageChrome() {
    const meta = getStageMeta(game.selectedStage);
    if (stageTagEl) {
      stageTagEl.textContent = `第 ${meta.num} 关`;
    }
    document.title = `Flower Fury — 第 ${meta.num} 关：${meta.title}`;
  }

  function switchStageTo(targetNum, startImmediately) {
    const total = STAGES.length;
    const normalized = ((((targetNum - 1) % total) + total) % total) + 1;
    game.selectedStage = normalized;
    syncStageChrome();
    Audio.coin();
    if (startImmediately) {
      startStage(false);
    }
  }

  function switchStageBy(delta, startImmediately) {
    switchStageTo(game.selectedStage + delta, startImmediately);
  }

  function startStage(fromCheckpoint) {
    Audio.unlock();
    const isStage2 = game.selectedStage === 2 && !!(FF.Stage2 && FF.DragonBoss);
    const stage = isStage2 ? FF.Stage2.create() : FF.Stage1.create();
    game.stage = stage;
    game.bullets = [];
    game.enemyProjectiles = [];
    game.particles = [];
    game.popups = [];
    game.banners = [];
    game.hitstop = 0;
    game.shakeTime = 0;
    game.lagFlashTimer = 0;
    game.koSequenceTimer = 0;
    syncStageChrome();

    if (isStage2) {
      stage.scrollSpeed = FF.Stage2.getScrollSpeed(1, game.difficulty);
      const spawnX = stage.playerStart.x;
      const spawnY = stage.playerStart.y;
      game.player = createPlayer(spawnX, spawnY, game.difficulty);
      game.player.onGround = true;
      game.boss = FF.DragonBoss.create(stage, game.difficulty);
      game.bossLocked = false;
      game.checkpointReached = false;
      game.runTime = 0;
      game.camX = 0;
      game.stats = {
        coins: 0,
        totalCoins: stage.coins.length,
        parries: 0,
        hitsTaken: 0
      };
      addBanner('第二关：CLOUD DRAGON — 跟上别掉队！', 2.0);
      game.mode = 'playing';
      Audio.readyWallop();
      Audio.startMusic('dragon');
      canvas.focus({ preventScroll: true });
      return;
    }

    const spawnX = fromCheckpoint ? stage.checkpoint.x : stage.playerStart.x;
    const spawnY = stage.groundY;

    game.player = createPlayer(spawnX, spawnY, game.difficulty);
    game.boss = FF.Boss.create(stage.arenaX, stage.groundY, game.difficulty);
    game.bossLocked = false;

    if (fromCheckpoint) {
      stage.checkpoint.active = true;
      game.checkpointReached = true;
      // Clear earlier stage enemies behind checkpoint so retry feels crisp
      for (const e of stage.enemies) {
        if ((e.x || 0) < stage.checkpoint.x - 100) e.alive = false;
      }
      game.camX = Math.max(0, spawnX - 300);
      addBanner('检查点！准备好了吗？出发！', 1.5);
    } else {
      game.checkpointReached = false;
      game.runTime = 0;
      game.stats = {
        coins: 0,
        totalCoins: stage.coins.length,
        parries: 0,
        hitsTaken: 0
      };
      game.camX = 0;
      addBanner('第一关：FLOWER FURY — 准备好了吗？出发！', 1.8);
    }

    game.mode = 'playing';
    Audio.readyWallop();
    Audio.startMusic('meadow');
    canvas.focus({ preventScroll: true });
  }

  function addBanner(text, duration) {
    game.banners.push({ text, timer: duration || 1.7, maxTimer: duration || 1.7 });
  }

  function addPopup(text, x, y) {
    game.popups.push({ text, x, y, vy: -52, life: 0.95, maxLife: 0.95 });
  }

  function addShake(mag, dur) {
    game.shakeMag = Math.max(game.shakeMag, mag);
    game.shakeTime = Math.max(game.shakeTime, dur);
  }

  function spawnInkBurst(x, y, count, speed) {
    const n = count || 10;
    const spd = speed || 190;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const v = spd * (0.45 + Math.random() * 0.85);
      game.particles.push({
        kind: i % 3 === 0 ? 'ring' : 'ink',
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 40,
        r: 4 + Math.random() * 6,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        gravity: 340,
        seed: Math.floor(Math.random() * 9999)
      });
    }
  }

  function spawnScribbleShreds(x, y, count) {
    for (let i = 0; i < (count || 14); i++) {
      const a = -Math.PI * 0.95 + Math.random() * Math.PI * 0.9;
      const v = 140 + Math.random() * 240;
      game.particles.push({
        kind: 'shred',
        x: x + (Math.random() - 0.5) * 40,
        y: y - Math.random() * 120,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 80,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        r: 10 + Math.random() * 10,
        life: 0.65 + Math.random() * 0.35,
        maxLife: 1.0,
        gravity: 540,
        seed: Math.floor(Math.random() * 9999)
      });
    }
  }

  function spawnPetal(x, y) {
    game.particles.push({
      kind: 'petal',
      x,
      y,
      vx: (Math.random() - 0.5) * 90,
      vy: 30 + Math.random() * 45,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 5,
      r: 12,
      life: 1.8 + Math.random() * 1.1,
      maxLife: 2.9,
      gravity: 18,
      seed: Math.floor(Math.random() * 9999)
    });
  }

  // ------------------------------------------------------------------
  // BOSS HELPER SPAWNERS (recreating every creature from Graham's drawing)
  // ------------------------------------------------------------------
  function spawnBossChomper(x, y, vx) {
    game.stage.enemies.push({
      type: 'chomper',
      bossSpawned: true,
      x,
      y,
      homeX: x,
      homeY: y,
      vx: vx || -150,
      w: 46,
      h: 44,
      hp: 2,
      maxHp: 2,
      patrolAmpX: 0,
      patrolAmpY: 24,
      speed: 2.6,
      seed: 460 + Math.floor(Math.random() * 400),
      hitFlash: 0,
      alive: true
    });
  }

  function spawnBossWingedSeed(isClassic) {
    const arenaX = game.stage.arenaX;
    game.stage.enemies.push({
      type: 'winged',
      bossSpawned: true,
      x: arenaX + 1140,
      y: 138,
      homeX: arenaX + 1140,
      homeY: 138,
      vx: isClassic ? -175 : -138,
      w: 76,
      h: 38,
      hp: 3,
      maxHp: 3,
      patrolAmpX: 0,
      patrolAmpY: 18,
      speed: 2.8,
      dropTimer: 1.15,
      dropCount: 0,
      seed: 560 + Math.floor(Math.random() * 400),
      hitFlash: 0,
      alive: true
    });
  }

  function spawnBossScribbleSpire(x, isClassic) {
    game.stage.enemies.push({
      type: 'scribble',
      bossSpawned: true,
      x,
      baseY: game.stage.groundY,
      height: 335,
      currentHeight: 0,
      width: 112,
      hp: 5,
      maxHp: 5,
      destructible: true,
      temporary: true,
      state: 'warning',
      timer: isClassic ? 1.05 : 1.38,
      upDuration: isClassic ? 1.7 : 1.45,
      seed: 650 + Math.floor(Math.random() * 300),
      hitFlash: 0,
      alive: true
    });
  }

  function spawnBossVine(x) {
    // Only keep one boss vine at a time
    for (const e of game.stage.enemies) {
      if (e.bossSpawned && e.type === 'vine' && e.alive) return;
    }
    game.stage.enemies.push({
      type: 'vine',
      bossSpawned: true,
      x,
      baseY: game.stage.groundY,
      height: 225,
      currentHeight: 10,
      width: 34,
      hp: 3,
      maxHp: 3,
      curveDir: 1,
      spitTimer: 1.4,
      lifeTimer: 5.5,
      seed: 750 + Math.floor(Math.random() * 200),
      hitFlash: 0,
      alive: true
    });
  }

  function spawnEnemyProjectile(proj) {
    proj.age = 0;
    game.enemyProjectiles.push(proj);
  }

  function activateBossFloorThorns() {
    for (const tz of game.stage.thornZones) {
      if (tz.isBossFloor) {
        tz.active = true;
        tz.grow = 0.05;
      }
    }
  }

  // ------------------------------------------------------------------
  // INPUT HANDLING (Keyboard, Mouse, Gamepad & Native <dialog>)
  // ------------------------------------------------------------------
  const PREVENT_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);

  window.addEventListener('keydown', (e) => {
    setInputMode('keyboard');
    if (controlsDialog.open) return;
    if (PREVENT_KEYS.has(e.code)) e.preventDefault();

    Audio.unlock();
    if (!keys[e.code]) justPressed[e.code] = true;
    keys[e.code] = true;

    if (e.code === 'KeyT') toggleAutoFire();
    if (e.code === 'KeyM') toggleMute();

    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (game.mode === 'playing') {
        enterPause();
      } else if (game.mode === 'paused') {
        game.mode = 'playing';
      }
    }

    if (game.mode === 'title') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        switchStageBy(-1, false);
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        switchStageBy(1, false);
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'ArrowDown' || e.code === 'KeyS') {
        game.difficulty = game.difficulty === 'easy' ? 'classic' : 'easy';
        Audio.coin();
      } else if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyZ' || e.code === 'KeyX') {
        startStage(false);
      }
    } else if (game.mode === 'paused') {
      const items = getPauseMenuItems();
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        menuIndex = (menuIndex - 1 + items.length) % items.length;
        Audio.coin();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        menuIndex = (menuIndex + 1) % items.length;
        Audio.coin();
      } else if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyZ') {
        items[menuIndex].action();
      }
    } else if (game.mode === 'gameover') {
      const items = getGameOverMenuItems();
      if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        menuIndex = (menuIndex - 1 + items.length) % items.length;
        Audio.coin();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        menuIndex = (menuIndex + 1) % items.length;
        Audio.coin();
      } else if (e.code === 'Space' || e.code === 'Enter') {
        items[menuIndex].action();
      } else if (e.code === 'KeyR') {
        startStage(false);
      }
    } else if (game.mode === 'victory') {
      const items = getVictoryMenuItems();
      if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD') {
        menuIndex = (menuIndex + 1) % items.length;
        Audio.coin();
      } else if (e.code === 'Space' || e.code === 'Enter') {
        items[menuIndex].action();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  window.addEventListener('blur', () => {
    for (const k in keys) keys[k] = false;
    pointer.down = false;
  });

  function canvasCoordsFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((e.clientY - rect.top) / rect.height) * VIEW_H
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    Audio.unlock();
    const isTouch = e.pointerType === 'touch';
    // Read canvas coordinates BEFORE any touch-mode layout switch can resize the stage!
    const pt = canvasCoordsFromEvent(e);
    pointer.x = pt.x;
    pointer.y = pt.y;

    if (isTouch) {
      setInputMode('touch');
    }
    canvas.focus({ preventScroll: true });

    // Check interactive canvas buttons first when on menus/overlays
    if (game.mode !== 'playing') {
      const hitPad = isTouch ? 12 : 0;
      let hitBtn = null;
      let bestDist = Infinity;
      for (const b of uiButtons) {
        if (
          pt.x >= b.x - hitPad &&
          pt.x <= b.x + b.w + hitPad &&
          pt.y >= b.y - hitPad &&
          pt.y <= b.y + b.h + hitPad
        ) {
          const cx = b.x + b.w * 0.5;
          const cy = b.y + b.h * 0.5;
          const dist = Math.hypot(pt.x - cx, pt.y - cy);
          if (dist < bestDist) {
            bestDist = dist;
            hitBtn = b;
          }
        }
      }
      if (hitBtn) {
        hitBtn.onClick();
      }
      return;
    }

    // In touch mode, on-screen buttons handle shooting so stray taps don't hijack aim
    if (isTouch) return;

    pointer.down = true;
    pointer.activeAim = true;
  });

  canvas.addEventListener('pointermove', (e) => {
    const pt = canvasCoordsFromEvent(e);
    pointer.x = pt.x;
    pointer.y = pt.y;
  });

  window.addEventListener('pointerup', () => {
    pointer.down = false;
  });

  // Toolbar buttons
  function toggleAutoFire() {
    game.autoFire = !game.autoFire;
    btnAutoFire.setAttribute('aria-pressed', String(game.autoFire));
    lblAutoFire.textContent = game.autoFire ? '开' : '关';
  }

  function toggleMute() {
    const isMuted = Audio.toggleMute();
    btnMute.setAttribute('aria-pressed', String(isMuted));
    lblMute.textContent = isMuted ? '关' : '开';
  }

  if (btnStagePrev) {
    btnStagePrev.addEventListener('click', () => {
      Audio.unlock();
      switchStageBy(-1, game.mode !== 'title');
      canvas.focus({ preventScroll: true });
    });
  }

  if (btnStageNext) {
    btnStageNext.addEventListener('click', () => {
      Audio.unlock();
      switchStageBy(1, game.mode !== 'title');
      canvas.focus({ preventScroll: true });
    });
  }

  btnAutoFire.addEventListener('click', () => {
    toggleAutoFire();
    canvas.focus({ preventScroll: true });
  });

  btnMute.addEventListener('click', () => {
    Audio.unlock();
    toggleMute();
    canvas.focus({ preventScroll: true });
  });

  btnPause.addEventListener('click', () => {
    if (game.mode === 'playing') {
      enterPause();
    } else if (game.mode === 'paused') {
      game.mode = 'playing';
      canvas.focus({ preventScroll: true });
    }
  });

  function enterPause() {
    game.mode = 'paused';
    menuIndex = 0;
  }

  function getPauseMenuItems() {
    const mode = game.inputMode;
    const resumeLabel = mode === 'touch'
      ? '继续游戏'
      : (mode === 'gamepad' ? '继续游戏 [A]' : '继续游戏 [P]');
    const otherStage = game.selectedStage === 1 ? 2 : 1;
    const items = [
      { label: resumeLabel, action: () => { game.mode = 'playing'; } }
    ];
    if (game.checkpointReached && game.selectedStage === 1) {
      items.push({ label: '从检查点重试', action: () => startStage(true) });
    }
    items.push({ label: `重开第 ${game.selectedStage} 关`, action: () => startStage(false) });
    items.push({ label: `去玩第 ${otherStage} 关`, action: () => switchStageTo(otherStage, true) });
    items.push({
      label: '返回标题',
      action: () => {
        Audio.stopMusic();
        game.mode = 'title';
      }
    });
    return items;
  }

  function getGameOverMenuItems() {
    const mode = game.inputMode;
    const hint = mode === 'touch' ? '' : (mode === 'gamepad' ? ' [A]' : ' [SPACE]');
    const restartHint = mode === 'keyboard' ? ' [R]' : '';
    if (game.checkpointReached && game.selectedStage === 1) {
      return [
        { label: `从检查点重试${hint}`, action: () => startStage(true) },
        { label: `从头重开本关${restartHint}`, action: () => startStage(false) },
        { label: '返回标题', action: () => { game.mode = 'title'; } }
      ];
    }
    return [
      { label: `再试一次！${hint}`, action: () => startStage(false) },
      { label: '返回标题', action: () => { game.mode = 'title'; } }
    ];
  }

  function getVictoryMenuItems() {
    const mode = game.inputMode;
    const primaryHint = mode === 'touch'
      ? ''
      : (mode === 'gamepad' ? ' [A]' : ' [SPACE]');
    if (game.selectedStage === 1) {
      return [
        { label: `第二关！${primaryHint}`, action: () => switchStageTo(2, true) },
        { label: '重玩第一关', action: () => startStage(false) },
        { label: '返回标题', action: () => { game.mode = 'title'; } }
      ];
    }
    return [
      { label: `再玩一次${primaryHint}`, action: () => startStage(false) },
      { label: '去玩第一关', action: () => switchStageTo(1, true) },
      { label: '返回标题', action: () => { game.mode = 'title'; } }
    ];
  }

  // Unified 3-way input mode switcher: 'keyboard' | 'gamepad' | 'touch'
  function renderInputChrome() {
    if (document.body && document.body.dataset) {
      document.body.dataset.inputMode = game.inputMode;
    }

    const padConnected = !!(GamepadMgr && GamepadMgr.isConnected());
    const padLabel = (GamepadMgr && GamepadMgr.getLabel()) || 'Controller';

    if (padStatusBadge) {
      if (game.inputMode === 'touch') {
        padStatusBadge.textContent = '触控操作：已开启';
        padStatusBadge.dataset.connected = 'true';
      } else if (padConnected) {
        padStatusBadge.textContent = `${padLabel}：已连接`;
        padStatusBadge.dataset.connected = 'true';
      } else {
        padStatusBadge.textContent = '手柄：按任意键';
        padStatusBadge.dataset.connected = 'false';
      }
    }

    if (quickHintBar) {
      if (game.inputMode === 'touch') {
        quickHintBar.hidden = true;
      } else {
        quickHintBar.hidden = false;
        if (game.inputMode === 'gamepad') {
          quickHintBar.innerHTML =
            '<span><kbd>左摇杆</kbd> / <kbd>十字键</kbd> 移动</span>' +
            '<span><kbd>右摇杆</kbd> 360° 瞄准</span>' +
            '<span><kbd>A</kbd> 跳跃与弹反</span>' +
            '<span><kbd>X</kbd> / <kbd>RT</kbd> 射击</span>' +
            '<span><kbd>Y</kbd> / <kbd>LB</kbd> 冲刺</span>' +
            '<span><kbd>B</kbd> 超级射击</span>' +
            '<span><kbd>RB</kbd> / <kbd>LT</kbd> 锁定瞄准</span>' +
            '<span><kbd>View</kbd> 自动射击</span>';
        } else {
          quickHintBar.innerHTML =
            '<span><kbd>方向键</kbd> / <kbd>WASD</kbd> 移动与瞄准</span>' +
            '<span><kbd>空格</kbd> / <kbd>Z</kbd> 跳跃与弹反</span>' +
            '<span><kbd>X</kbd> / <kbd>J</kbd> 射击</span>' +
            '<span><kbd>Shift</kbd> / <kbd>C</kbd> / <kbd>K</kbd> 冲刺</span>' +
            '<span><kbd>E</kbd> / <kbd>V</kbd> 超级射击</span>' +
            '<span><kbd>T</kbd> 自动射击</span>';
        }
      }
    }
  }

  function setInputMode(nextMode) {
    const changed = game.inputMode !== nextMode;
    game.inputMode = nextMode;
    if (TouchMgr) {
      TouchMgr.setEnabled(nextMode === 'touch');
      TouchMgr.setGameplayVisible(game.mode === 'playing' && !controlsDialog.open);
    }
    if (changed) {
      pointer.down = false;
      pointer.activeAim = false;
    }
    renderInputChrome();
  syncStageChrome();
  }

  if (TouchMgr) {
    TouchMgr.init({
      onTouchDetected: () => {
        Audio.unlock();
        setInputMode('touch');
      }
    });
  }

  if (GamepadMgr) {
    GamepadMgr.onChange((isConnected) => {
      if (isConnected && game.inputMode !== 'touch') {
        setInputMode('gamepad');
      } else if (!isConnected && game.inputMode === 'gamepad') {
        setInputMode('keyboard');
      } else {
        renderInputChrome();
  syncStageChrome();
      }
    });
  }

  renderInputChrome();
  syncStageChrome();

  // Native <dialog> Controls Modal (following modern-web-guidance dialog spec!)
  btnControls.addEventListener('click', () => {
    if (game.mode === 'playing') {
      game.mode = 'paused';
      game.pausedByDialog = true;
    } else {
      game.pausedByDialog = false;
    }
    controlsDialog.showModal();
  });

  controlsDialog.addEventListener('close', () => {
    // Reset returnValue so stale values never leak on subsequent Esc dismissals
    controlsDialog.returnValue = '';
    if (game.pausedByDialog && game.mode === 'paused') {
      game.mode = 'playing';
    }
    game.pausedByDialog = false;
    canvas.focus({ preventScroll: true });
  });

  // Progressive enhancement fallback for closedby="any" in browsers without native closedBy (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    controlsDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, controlsDialog);
    });
    controlsDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, controlsDialog)) {
        controlsDialog.close();
      }
    });
  }

  // Combined Keyboard + Mouse + Xbox Gamepad + Touch input reader
  function readInput(pad, touch) {
    let moveX = 0;
    let moveY = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) moveX -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) moveX += 1;
    if (keys['ArrowUp'] || keys['KeyW']) moveY -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) moveY += 1;

    let jumpHeld = !!(keys['Space'] || keys['KeyZ']);
    let jumpJust = !!(justPressed['Space'] || justPressed['KeyZ']);
    let shootHeld = !!(keys['KeyX'] || keys['KeyJ'] || pointer.down || game.autoFire);
    let dashJust = !!(justPressed['ShiftLeft'] || justPressed['ShiftRight'] || justPressed['KeyC'] || justPressed['KeyK']);
    let superJust = !!(justPressed['KeyE'] || justPressed['KeyV'] || justPressed['KeyL']);
    let aimLock = !!(keys['KeyQ'] || keys['KeyI']);
    let hasRightAim = false;
    let aimX = moveX;
    let aimY = moveY;

    // Merge analog Left Stick, D-Pad, Right Stick, and Xbox buttons
    if (pad && pad.connected) {
      if (Math.abs(pad.moveX) > 0.01) moveX = pad.moveX;
      if (Math.abs(pad.moveY) > 0.01) moveY = pad.moveY;
      if (pad.hasRightAim) {
        hasRightAim = true;
        aimX = pad.aimX;
        aimY = pad.aimY;
        pointer.activeAim = false;
      } else if (Math.abs(pad.moveX) > 0.01 || Math.abs(pad.moveY) > 0.01) {
        // Snap Left-Stick aim to crisp 8-way Cuphead angles so running straight fires flat
        const rawAng = Math.atan2(pad.moveY, pad.moveX);
        const snapped = Math.round(rawAng / (Math.PI / 4)) * (Math.PI / 4);
        aimX = Math.cos(snapped);
        aimY = Math.sin(snapped);
        pointer.activeAim = false;
      }
      if (pad.jumpHeld) jumpHeld = true;
      if (pad.jumpJust) jumpJust = true;
      if (pad.shootHeld) {
        shootHeld = true;
        pointer.activeAim = false;
      }
      if (pad.dashJust) dashJust = true;
      if (pad.superJust) superJust = true;
      if (pad.aimLock) aimLock = true;
    }

    // Merge on-screen virtual touch joystick & action buttons
    if (touch && touch.active) {
      if (Math.abs(touch.moveX) > 0.01) moveX = touch.moveX;
      if (Math.abs(touch.moveY) > 0.01) moveY = touch.moveY;
      if (Math.abs(touch.moveX) > 0.01 || Math.abs(touch.moveY) > 0.01) {
        const rawAng = Math.atan2(touch.moveY, touch.moveX);
        const snapped = Math.round(rawAng / (Math.PI / 4)) * (Math.PI / 4);
        aimX = Math.cos(snapped);
        aimY = Math.sin(snapped);
        pointer.activeAim = false;
      }
      if (touch.jumpHeld) jumpHeld = true;
      if (touch.jumpJust) jumpJust = true;
      if (touch.shootHeld) {
        shootHeld = true;
        pointer.activeAim = false;
      }
      if (touch.dashJust) dashJust = true;
      if (touch.superJust) superJust = true;
    }

    // If keyboard directional keys are pressed, release mouse aim override
    if (keys['ArrowLeft'] || keys['ArrowRight'] || keys['ArrowUp'] || keys['ArrowDown'] || keys['KeyA'] || keys['KeyD'] || keys['KeyW'] || keys['KeyS'] || keys['KeyX'] || keys['KeyJ']) {
      pointer.activeAim = false;
    }

    return { moveX, moveY, aimX, aimY, hasRightAim, jumpHeld, jumpJust, shootHeld, dashJust, superJust, aimLock };
  }

  function handleGamepadMenus(pad) {
    if (!pad || !pad.connected) return false;
    if (pad.anyPressed) Audio.unlock();

    if (controlsDialog.open) {
      if (pad.backJust || pad.confirmJust || pad.pauseJust) {
        controlsDialog.close();
        return true;
      }
      return true;
    }

    if (pad.autoFireJust) {
      toggleAutoFire();
    }

    if (game.mode === 'title') {
      if (pad.menuX !== 0) {
        switchStageBy(pad.menuX, false);
      } else if (pad.menuY !== 0) {
        game.difficulty = game.difficulty === 'easy' ? 'classic' : 'easy';
        Audio.coin();
      } else if (pad.confirmJust) {
        startStage(false);
        return true;
      }
    } else if (game.mode === 'paused') {
      const items = getPauseMenuItems();
      if (pad.backJust || pad.pauseJust) {
        game.mode = 'playing';
        return true;
      } else if (pad.menuY !== 0) {
        menuIndex = (menuIndex + pad.menuY + items.length) % items.length;
        Audio.coin();
      } else if (pad.confirmJust) {
        items[menuIndex].action();
        return true;
      }
    } else if (game.mode === 'gameover') {
      const items = getGameOverMenuItems();
      if (pad.menuY !== 0) {
        menuIndex = (menuIndex + pad.menuY + items.length) % items.length;
        Audio.coin();
      } else if (pad.confirmJust) {
        items[menuIndex].action();
        return true;
      }
    } else if (game.mode === 'victory') {
      const items = getVictoryMenuItems();
      if (pad.menuX !== 0 || pad.menuY !== 0) {
        const delta = pad.menuX !== 0 ? pad.menuX : pad.menuY;
        menuIndex = (menuIndex + delta + items.length) % items.length;
        Audio.coin();
      } else if (pad.confirmJust) {
        items[menuIndex].action();
        return true;
      }
    } else if (game.mode === 'playing' && pad.pauseJust) {
      enterPause();
      return true;
    }
    return false;
  }

  // ------------------------------------------------------------------
  // FIXED-TIMESTEP SIMULATION UPDATE
  // ------------------------------------------------------------------
  function getPlatformTopY(plat, time) {
    const bob = plat.bobAmp
      ? Math.sin(time * (plat.bobSpeed || 2.0) + (plat.bobPhase || 0)) * plat.bobAmp
      : 0;
    return plat.y + bob + (plat.bounceOffset || 0);
  }

  function update(dt) {
    game.time += dt;
    S.setTime(game.time);

    const pad = GamepadMgr ? GamepadMgr.poll(dt) : null;
    if (
      pad &&
      pad.connected &&
      (pad.anyPressed || Math.abs(pad.moveX) > 0.1 || Math.abs(pad.moveY) > 0.1 || pad.hasRightAim)
    ) {
      if (game.inputMode !== 'gamepad') {
        setInputMode('gamepad');
      }
    }

    if (TouchMgr) {
      TouchMgr.setGameplayVisible(game.mode === 'playing' && !controlsDialog.open);
      TouchMgr.setSuperReady(!!(game.player && game.player.superMeter >= 100));
    }

    if (handleGamepadMenus(pad)) {
      if (TouchMgr) TouchMgr.poll();
      for (const k in justPressed) delete justPressed[k];
      return;
    }

    if (game.shakeTime > 0) {
      game.shakeTime = Math.max(0, game.shakeTime - dt);
      if (game.shakeTime === 0) game.shakeMag = 0;
    }
    if (game.lagFlashTimer > 0) {
      game.lagFlashTimer = Math.max(0, game.lagFlashTimer - dt);
    }

    if (game.mode !== 'playing') {
      if (TouchMgr) TouchMgr.poll();
      // Clear edge triggers
      for (const k in justPressed) delete justPressed[k];
      return;
    }

    if (game.hitstop > 0) {
      game.hitstop = Math.max(0, game.hitstop - dt);
      if (TouchMgr) TouchMgr.poll();
      for (const k in justPressed) delete justPressed[k];
      return;
    }

    const touch = TouchMgr ? TouchMgr.poll() : null;
    const input = readInput(pad, touch);
    for (const k in justPressed) delete justPressed[k];

    const stage = game.stage;
    const p = game.player;
    const boss = game.boss;

    if (boss.state !== 'ko') {
      game.runTime += dt;
    }

    // Update banners & popups
    for (let i = game.banners.length - 1; i >= 0; i--) {
      game.banners[i].timer -= dt;
      if (game.banners[i].timer <= 0) game.banners.splice(i, 1);
    }
    for (let i = game.popups.length - 1; i >= 0; i--) {
      const pop = game.popups[i];
      pop.y += pop.vy * dt;
      pop.life -= dt;
      if (pop.life <= 0) game.popups.splice(i, 1);
    }

    // Grow active floor thorns smoothly (Phase 2 reveal)
    for (const tz of stage.thornZones) {
      if (tz.active && tz.grow < 1) {
        tz.grow = Math.min(1, tz.grow + dt * 1.15);
      }
    }

    // Relax any cloud landing bounce offsets
    for (const plat of stage.bowlPlatforms) {
      if (plat.bounceOffset) {
        plat.bounceOffset *= Math.max(0, 1 - dt * 11);
        if (Math.abs(plat.bounceOffset) < 0.15) plat.bounceOffset = 0;
      }
    }

    // --- 1. UPDATE PLAYER ---
    updatePlayer(p, input, dt, stage);

    // --- 2. CAMERA, STAGE 2 AUTO-SCROLL & BOSS ARENA TRIGGER ---
    if (stage.autoScroll) {
      if (boss.state !== 'ko') {
        const scrollSpeed = stage.scrollSpeed || 122;
        game.camX += scrollSpeed * dt;
      }
      if (FF.Stage2) {
        FF.Stage2.ensureCloudsAhead(stage, game.camX + VIEW_W + 420);
        FF.Stage2.pruneBehind(stage, game.camX - 300);
      }

      // Keep player inside the right edge before the dragon
      p.x = Math.min(game.camX + VIEW_W - 220, p.x);

      // Catch-up / Left-edge penalty & Fall-below-clouds rescue!
      if (boss.state !== 'ko') {
        if (p.x < game.camX + 22) {
          rescuePlayerInSky(p, stage, 'TOO SLOW! -1 HP!', 'KEEP UP WITH THE SCREEN!');
        } else if (p.y > (stage.fallY || 745)) {
          rescuePlayerInSky(p, stage, 'FELL OFF! -1 HP!', null);
        }
      }
    } else {
      if (!game.bossLocked && p.x >= stage.bossTriggerX) {
        game.bossLocked = true;
        FF.Boss.start(boss);
        Audio.readyWallop();
        Audio.startMusic('boss');
        addBanner('一场大战正在酝酿！开打！', 2.2);
        addShake(6, 0.25);
      }

      if (game.bossLocked) {
        const targetCam = stage.arenaX;
        game.camX += (targetCam - game.camX) * Math.min(1, dt * 6);
        // Keep player inside the Boss Arena (left edge to right before Flower Fury's stem)
        p.x = Math.max(stage.arenaX + 36, Math.min(stage.arenaX + 995, p.x));
      } else {
        const targetCam = Math.max(0, Math.min(stage.arenaX, p.x - VIEW_W * 0.34));
        game.camX += (targetCam - game.camX) * Math.min(1, dt * 7);
        p.x = Math.max(32, Math.min(stage.stageWidth - 60, p.x));
      }
    }

    // --- 3. CHECKPOINT & COLLECTIBLES ---
    if (!stage.noGround && stage.checkpoint && !stage.checkpoint.active && p.x >= stage.checkpoint.x - 24) {
      stage.checkpoint.active = true;
      game.checkpointReached = true;
      Audio.checkpoint();
      addBanner('到达检查点！', 1.6);
      spawnInkBurst(stage.checkpoint.x, stage.checkpoint.y - 75, 14, 210);
    }

    for (const c of stage.coins) {
      if (c.collected) continue;
      if (Math.hypot(p.x - c.x, (p.y - 44) - c.y) < 38) {
        c.collected = true;
        game.stats.coins++;
        p.superMeter = Math.min(100, p.superMeter + 12);
        Audio.coin();
        addPopup('+金币！', c.x, c.y - 18);
        spawnInkBurst(c.x, c.y, 7, 130);
      }
    }

    for (const h of stage.healCups) {
      if (h.collected) continue;
      if (Math.hypot(p.x - h.x, (p.y - 44) - h.y) < 42) {
        h.collected = true;
        const gained = Math.min(h.heal, p.maxHp - p.hp);
        p.hp = Math.min(p.maxHp, p.hp + h.heal);
        Audio.heal();
        addPopup(gained > 0 ? `+${gained} 生命！` : '生命回满！', h.x, h.y - 20);
        spawnInkBurst(h.x, h.y, 12, 160);
      }
    }

    // --- 4. UPDATE PLAYER BULLETS ---
    updateBullets(dt, stage, boss);

    // --- 5. UPDATE ENEMIES ---
    updateEnemies(dt, stage, p);

    // --- 6. UPDATE BOSS ---
    if (boss.active) {
      if (boss.id === 'dragon') {
        boss.update(dt, game);
        if (boss.state !== 'ko' && boss.state !== 'intro') {
          const hazards = boss.getHazardHitboxes();
          const px = p.x;
          const py = p.y - 42;
          for (let i = 0; i < hazards.length; i++) {
            const h = hazards[i];
            if (Math.hypot(px - h.x, py - h.y) < h.r + 16) {
              damagePlayer(p, h.x);
              break;
            }
          }
        }
      } else {
        FF.Boss.update(boss, dt, game.time, game);
        if (boss.state !== 'ko' && boss.state !== 'intro') {
          // Boss head contact check (forgiving circle check)
          const headDist = Math.hypot(p.x - boss.headX, (p.y - 42) - boss.headY);
          if (headDist < boss.headRadius + 14) {
            damagePlayer(p, boss.headX);
          }
          // Erupted scribbled bowl-vine spire hazards (safe during rising/warning!)
          if (typeof FF.Boss.getBowlVineHazards === 'function') {
            const vineHazards = FF.Boss.getBowlVineHazards(boss);
            const pLeft = p.x - p.w * 0.38;
            const pRight = p.x + p.w * 0.38;
            const pTop = p.y - p.h + 12;
            const pBottom = p.y - 4;
            for (let i = 0; i < vineHazards.length; i++) {
              const hz = vineHazards[i];
              if (
                pRight > hz.x &&
                pLeft < hz.x + hz.w &&
                pBottom > hz.y &&
                pTop < hz.y + hz.h
              ) {
                damagePlayer(p, hz.centerX);
                break;
              }
            }
          }
        }
      }
      if (boss.state === 'ko') {
        game.koSequenceTimer += dt;
        p.victory = true;
        if (game.koSequenceTimer >= 2.55) {
          game.mode = 'victory';
          menuIndex = 0;
          Audio.stopMusic();
        }
      }
    }

    // --- 7. UPDATE ENEMY PROJECTILES ---
    updateEnemyProjectiles(dt, p);

    // --- 8. UPDATE PARTICLES ---
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.vy += (pt.gravity || 0) * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.rot !== undefined) pt.rot += (pt.vrot || 0) * dt;
      pt.life -= dt;
      if (pt.life <= 0) game.particles.splice(i, 1);
    }
  }

  function updatePlayer(p, input, dt, stage) {
    // Relax squash/stretch back toward (1, 1)
    p.squashX += (1 - p.squashX) * Math.min(1, dt * 14);
    p.squashY += (1 - p.squashY) * Math.min(1, dt * 14);

    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.hurtTimer > 0) p.hurtTimer = Math.max(0, p.hurtTimer - dt);
    if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);
    if (p.fireTimer > 0) p.fireTimer = Math.max(0, p.fireTimer - dt);
    if (p.shootFlash > 0) p.shootFlash = Math.max(0, p.shootFlash - dt);
    if (p.dropTimer > 0) p.dropTimer = Math.max(0, p.dropTimer - dt);

    p.aimLocked = input.aimLock && p.onGround && !p.dashing;

    // Facing & aiming (8-way Left-Stick/Keyboard or free 360° Right-Stick/Mouse!)
    if (Math.abs(input.moveX) > 0.12) {
      p.facing = input.moveX > 0 ? 1 : -1;
    }

    if (pointer.activeAim && pointer.down) {
      const worldMouseX = pointer.x + game.camX;
      const worldMouseY = pointer.y;
      const dx = worldMouseX - p.x;
      const dy = worldMouseY - (p.y - 50);
      p.aimAngle = Math.atan2(dy, dx);
      if (Math.abs(dx) > 10) p.facing = dx >= 0 ? 1 : -1;
    } else if (input.hasRightAim) {
      p.aimAngle = Math.atan2(input.aimY, input.aimX);
      if (Math.abs(input.aimX) > 0.15) p.facing = input.aimX >= 0 ? 1 : -1;
    } else {
      let ax = input.aimX;
      let ay = input.aimY;
      // On the ground, Down alone still shoots forward unless jumping or locking aim
      if (ay > 0.35 && p.onGround && !p.aimLocked) ay = 0;
      if (Math.abs(ax) < 0.1 && Math.abs(ay) < 0.1) ax = p.facing;
      p.aimAngle = Math.atan2(ay, ax);
    }

    // --- PARRY CHECK (press Jump in mid-air near a glowing Star-Seed!) ---
    if (input.jumpJust && !p.onGround) {
      if (tryParry(p)) {
        input.jumpJust = false;
      }
    }

    // --- DASH ---
    if (input.dashJust && !p.dashing && p.dashCooldown <= 0 && (p.onGround || p.airDashReady)) {
      p.dashing = true;
      p.dashTimer = DASH_DURATION;
      p.dashCooldown = DASH_COOLDOWN;
      if (!p.onGround) p.airDashReady = false;
      p.vx = p.facing * DASH_SPEED;
      p.vy = 0;
      p.squashX = 1.28;
      p.squashY = 0.78;
      Audio.dash();
      if (GamepadMgr) GamepadMgr.rumble(55, 0.22, 0.06);
      spawnInkBurst(p.x, p.y - 42, 7, 120);
    }

    if (p.dashing) {
      p.dashTimer -= dt;
      p.vy = 0;
      if (Math.random() < 0.6) {
        game.particles.push({
          kind: 'ring',
          x: p.x - p.facing * 18,
          y: p.y - 42 + (Math.random() - 0.5) * 20,
          vx: -p.facing * 60,
          vy: 0,
          r: 8,
          life: 0.22,
          maxLife: 0.22,
          gravity: 0,
          seed: Math.floor(Math.random() * 9999)
        });
      }
      if (p.dashTimer <= 0) {
        p.dashing = false;
        p.vx *= 0.45;
      }
    } else {
      // Horizontal movement
      const targetVx = p.aimLocked ? 0 : input.moveX * RUN_SPEED;
      const accel = p.onGround ? 2600 : 1900;
      if (p.vx < targetVx) p.vx = Math.min(targetVx, p.vx + accel * dt);
      else if (p.vx > targetVx) p.vx = Math.max(targetVx, p.vx - accel * dt);

      // Jump buffer & coyote time
      if (input.jumpJust) {
        // Drop through floating bowl platform when holding Down + Jump!
        if (input.moveY > 0.55 && p.onGround && p.standingPlat) {
          p.dropTimer = 0.24;
          p.onGround = false;
          p.standingPlat = null;
          p.y += 6;
          p.vy = 110;
        } else {
          p.jumpBufferTimer = JUMP_BUFFER;
        }
      }
      if (p.jumpBufferTimer > 0) p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);

      if (p.onGround) {
        p.coyoteTimer = COYOTE_TIME;
        p.airDashReady = true;
      } else {
        p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
      }

      if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0) {
        p.vy = JUMP_VEL;
        p.onGround = false;
        p.standingPlat = null;
        p.coyoteTimer = 0;
        p.jumpBufferTimer = 0;
        p.squashX = 0.82;
        p.squashY = 1.24;
        Audio.jump();
        spawnInkBurst(p.x, p.y, 5, 95);
      }

      // Variable jump height (short tap = smaller hop)
      if (!input.jumpHeld && p.vy < -240) {
        p.vy += GRAVITY * 1.15 * dt;
      }

      // Gravity
      p.vy = Math.min(MAX_FALL, p.vy + GRAVITY * dt);
    }

    // Move & resolve collisions
    p.prevY = p.y;
    p.x += p.vx * dt;

    // Horizontal solid ledge collisions
    for (const ledge of stage.solidLedges) {
      if (p.y > ledge.y + 8 && p.y - p.h < ledge.y + ledge.h) {
        if (p.x + p.w * 0.5 > ledge.x && p.x - p.w * 0.5 < ledge.x + ledge.w) {
          if (p.vx > 0) p.x = ledge.x - p.w * 0.5;
          else if (p.vx < 0) p.x = ledge.x + ledge.w + p.w * 0.5;
          p.vx = 0;
        }
      }
    }

    p.y += p.vy * dt;
    const wasOnGround = p.onGround;
    p.onGround = false;
    p.standingPlat = null;

    // Solid ledge top landing
    for (const ledge of stage.solidLedges) {
      if (
        p.vy >= 0 &&
        p.x + p.w * 0.4 > ledge.x &&
        p.x - p.w * 0.4 < ledge.x + ledge.w &&
        p.prevY <= ledge.y + 12 &&
        p.y >= ledge.y
      ) {
        p.y = ledge.y;
        p.vy = 0;
        p.onGround = true;
      }
    }

    // One-way floating Bowl Platforms!
    if (p.dropTimer <= 0 && p.vy >= 0) {
      for (const plat of stage.bowlPlatforms) {
        const topY = getPlatformTopY(plat, game.time);
        if (
          p.x + 14 > plat.x + 4 &&
          p.x - 14 < plat.x + plat.w - 4 &&
          p.prevY <= topY + 14 &&
          p.y >= topY - 4
        ) {
          p.y = topY;
          p.vy = 0;
          p.onGround = true;
          p.standingPlat = plat;
          break;
        }
      }
    }

    // Ground landing (skipped on sky stages with no ground floor)
    if (!stage.noGround && p.y >= stage.groundY) {
      p.y = stage.groundY;
      p.vy = 0;
      p.onGround = true;
    }

    if (!wasOnGround && p.onGround) {
      p.squashX = 1.2;
      p.squashY = 0.84;
      if (p.standingPlat && p.standingPlat.isCloud) {
        p.standingPlat.bounceOffset = 7;
        if (typeof Audio.cloudBounce === 'function') Audio.cloudBounce();
      }
    }

    // Check dangerous ground thorn patches (safely bounces player upward!)
    if (!stage.noGround && p.y >= stage.groundY - 22 && !p.dashing) {
      for (const tz of stage.thornZones) {
        if (tz.active && tz.grow > 0.65 && p.x > tz.x1 + 8 && p.x < tz.x2 - 8) {
          damagePlayer(p, p.x);
          // Safe spring bounce so kids never get trapped in floor thorns!
          p.vy = -640;
          p.onGround = false;
          p.airDashReady = true;
          break;
        }
      }
    }

    // --- SHOOTING (Finger-Gun Dashes & Super Straw Blast!) ---
    if (input.superJust && p.superMeter >= 100) {
      fireSuperBlast(p);
    } else if (input.shootHeld && p.fireTimer <= 0 && !p.dashing) {
      fireFingerGun(p);
    }
  }

  function tryParry(p) {
    const px = p.x;
    const py = p.y - 44;
    for (let i = game.enemyProjectiles.length - 1; i >= 0; i--) {
      const proj = game.enemyProjectiles[i];
      if (!proj.parryable) continue;
      if (Math.hypot(px - proj.x, py - proj.y) < proj.r + 52) {
        game.enemyProjectiles.splice(i, 1);
        p.vy = -665;
        p.airDashReady = true;
        p.squashX = 0.8;
        p.squashY = 1.28;
        p.superMeter = Math.min(100, p.superMeter + 35);
        game.stats.parries++;
        game.hitstop = 0.068;
        Audio.parry();
        if (GamepadMgr) GamepadMgr.rumble(90, 0.45, 0.25);
        addPopup('弹反！', proj.x, proj.y - 24);
        spawnInkBurst(proj.x, proj.y, 14, 240);
        return true;
      }
    }
    return false;
  }

  function fireFingerGun(p) {
    p.fireTimer = FIRE_COOLDOWN;
    p.shootFlash = 0.085;
    const ang = p.aimAngle;
    const muzzleX = p.x + p.facing * 12 + Math.cos(ang) * 44;
    const muzzleY = p.y - 50 + Math.sin(ang) * 44;
    const speed = 910;
    game.bullets.push({
      x: muzzleX,
      y: muzzleY,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      damage: 1,
      r: 13,
      isSuper: false,
      age: 0,
      seed: Math.floor(Math.random() * 9999)
    });
    Audio.shoot();
  }

  function fireSuperBlast(p) {
    p.superMeter = 0;
    p.shootFlash = 0.25;
    p.fireTimer = 0.35;
    const ang = p.aimAngle;
    const muzzleX = p.x + p.facing * 14 + Math.cos(ang) * 46;
    const muzzleY = p.y - 50 + Math.sin(ang) * 46;
    const speed = 780;
    game.bullets.push({
      x: muzzleX,
      y: muzzleY,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      damage: 10,
      r: 42,
      isSuper: true,
      hitBoss: false,
      age: 0,
      seed: Math.floor(Math.random() * 9999)
    });
    game.hitstop = 0.055;
    addShake(7, 0.22);
    addPopup('超级射击！', p.x, p.y - 108);
    spawnInkBurst(muzzleX, muzzleY, 16, 260);
    Audio.superBlast();
    if (GamepadMgr) GamepadMgr.rumble(210, 0.55, 0.5);
  }

  function rescuePlayerInSky(p, stage, popupText, bannerText) {
    if (game.boss && game.boss.state === 'ko') return;

    // Place player safely onto a nearby visible cloud ahead of the left edge
    const targetX = game.camX + VIEW_W * 0.42;
    const safeCloud = FF.Stage2
      ? FF.Stage2.findSafeCloud(stage, targetX, game.camX + 190)
      : null;

    if (safeCloud) {
      p.x = safeCloud.x + safeCloud.w * 0.5;
      p.y = getPlatformTopY(safeCloud, game.time) - 8;
    } else {
      p.x = targetX;
      p.y = 420;
    }
    p.prevY = p.y - 12;
    p.vx = Math.max(120, (stage.scrollSpeed || 122) + 70);
    p.vy = -260;
    p.onGround = false;
    p.standingPlat = null;
    p.dashing = false;
    p.airDashReady = true;
    p.dropTimer = 0;
    p.squashX = 0.84;
    p.squashY = 1.22;

    if (p.invulnTimer <= 0) {
      p.hp = Math.max(0, p.hp - 1);
      game.stats.hitsTaken++;
      p.invulnTimer = game.difficulty === 'classic' ? 1.55 : 1.95;
      p.hurtTimer = 0.4;
      game.lagFlashTimer = 0.6;
      addShake(9, 0.28);
      spawnInkBurst(p.x, p.y - 36, 14, 210);
      addPopup(popupText || '太慢了！-1 HP！', p.x, p.y - 84);
      if (bannerText) addBanner(bannerText, 1.35);
      if (typeof Audio.screenLagHurt === 'function') {
        Audio.screenLagHurt();
      } else {
        Audio.playerHurt();
      }
      if (GamepadMgr) GamepadMgr.rumble(200, 0.45, 0.7);

      if (p.hp <= 0) {
        game.mode = 'gameover';
        menuIndex = 0;
        Audio.stopMusic();
        Audio.gameOver();
      }
    }
  }

  function damagePlayer(p, sourceX) {
    if (p.invulnTimer > 0 || p.dashing || game.boss.state === 'ko') return;
    p.hp = Math.max(0, p.hp - 1);
    game.stats.hitsTaken++;
    p.invulnTimer = game.difficulty === 'classic' ? 1.25 : 1.65;
    p.hurtTimer = 0.36;
    const knockDir = p.x < sourceX ? -1 : 1;
    const knockX = game.stage && game.stage.autoScroll ? 140 : 240;
    p.vx = knockDir * knockX;
    p.vy = -340;
    p.onGround = false;
    addShake(9, 0.26);
    spawnInkBurst(p.x, p.y - 44, 14, 210);
    Audio.playerHurt();
    if (GamepadMgr) GamepadMgr.rumble(180, 0.4, 0.65);

    if (p.hp <= 0) {
      game.mode = 'gameover';
      menuIndex = 0;
      Audio.stopMusic();
      Audio.gameOver();
    }
  }

  // ------------------------------------------------------------------
  // BULLETS, ENEMIES & PROJECTILE COLLISIONS
  // ------------------------------------------------------------------
  function updateBullets(dt, stage, boss) {
    for (let i = game.bullets.length - 1; i >= 0; i--) {
      const b = game.bullets[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.age += dt;

      if (b.age > 1.8 || b.x < game.camX - 120 || b.x > game.camX + VIEW_W + 160 || b.y < -80 || b.y > VIEW_H + 80) {
        game.bullets.splice(i, 1);
        continue;
      }

      // Super Blast clears non-parryable enemy projectiles!
      if (b.isSuper) {
        for (let j = game.enemyProjectiles.length - 1; j >= 0; j--) {
          const ep = game.enemyProjectiles[j];
          if (!ep.parryable && Math.hypot(b.x - ep.x, b.y - ep.y) < b.r + ep.r) {
            spawnInkBurst(ep.x, ep.y, 5, 110);
            game.enemyProjectiles.splice(j, 1);
          }
        }
      }

      let consumed = false;

      // Hit stage & boss-spawned enemies
      for (const e of stage.enemies) {
        if (!e.alive) continue;
        if (bulletHitsEnemy(b, e)) {
          e.hp -= b.damage;
          e.hitFlash = 0.1;
          if (!b.isSuper) {
            game.player.superMeter = Math.min(100, game.player.superMeter + 4);
            consumed = true;
          }
          spawnInkBurst(b.x, b.y, 4, 120);
          if (e.hp <= 0) {
            killEnemy(e);
          } else {
            Audio.hitEnemy();
          }
          if (consumed) break;
        }
      }
      if (consumed) {
        game.bullets.splice(i, 1);
        continue;
      }

      // Hit Boss (Stage 1 Flower Fury OR Stage 2 Cloud Dragon)!
      if (boss.active && boss.state !== 'ko' && boss.state !== 'intro') {
        if (boss.id === 'dragon') {
          const hitboxes = boss.getHitboxes();
          let hitDragon = false;
          for (let h = 0; h < hitboxes.length; h++) {
            const hb = hitboxes[h];
            if (Math.hypot(b.x - hb.x, b.y - hb.y) < hb.r + b.r + 6) {
              hitDragon = true;
              break;
            }
          }
          if (hitDragon && !(b.isSuper && b.hitBoss)) {
            const killed = boss.takeDamage(b.damage, b.x, b.y, game);
            if (b.isSuper) {
              b.hitBoss = true;
            } else {
              game.player.superMeter = Math.min(100, game.player.superMeter + 3.2);
              consumed = true;
            }
            spawnInkBurst(b.x, b.y, b.isSuper ? 16 : 4, b.isSuper ? 240 : 120);
            Audio.hitEnemy();
            if (killed) {
              triggerBossKnockout(boss);
            }
          }
        } else {
          const hitHead = Math.hypot(b.x - boss.headX, b.y - boss.headY) < boss.headRadius + b.r + 14;
          const hitStem =
            Math.abs(b.x - boss.baseX) < 34 + b.r &&
            b.y > boss.headY &&
            b.y < boss.baseY;

          if ((hitHead || hitStem) && !(b.isSuper && b.hitBoss)) {
            boss.hp = Math.max(0, boss.hp - b.damage);
            boss.hitFlash = 0.09;
            if (b.isSuper) {
              b.hitBoss = true;
            } else {
              game.player.superMeter = Math.min(100, game.player.superMeter + 3.2);
              consumed = true;
            }
            spawnInkBurst(b.x, b.y, b.isSuper ? 16 : 4, b.isSuper ? 240 : 120);
            Audio.hitEnemy();

            if (boss.hp <= 0) {
              triggerBossKnockout(boss);
            }
          }
        }
      }

      if (consumed) {
        game.bullets.splice(i, 1);
      }
    }
  }

  function bulletHitsEnemy(b, e) {
    if (e.type === 'scribble') {
      if (e.state === 'hidden' || e.state === 'warning' || e.currentHeight < 20) return false;
      const halfW = (e.width || 96) * 0.42;
      return (
        b.x + b.r > e.x - halfW &&
        b.x - b.r < e.x + halfW &&
        b.y + b.r > e.baseY - e.currentHeight &&
        b.y - b.r < e.baseY
      );
    }
    if (e.type === 'vine') {
      if (e.currentHeight < 25) return false;
      return (
        b.x + b.r > e.x - 24 &&
        b.x - b.r < e.x + 24 &&
        b.y + b.r > e.baseY - e.currentHeight &&
        b.y - b.r < e.baseY
      );
    }
    const hw = (e.w || 46) * 0.55;
    const hh = (e.h || 44) * 0.55;
    return (
      b.x + b.r > e.x - hw &&
      b.x - b.r < e.x + hw &&
      b.y + b.r > e.y - hh &&
      b.y - b.r < e.y + hh
    );
  }

  function killEnemy(e) {
    e.alive = false;
    Audio.popEnemy();
    if (e.type === 'scribble') {
      spawnScribbleShreds(e.x, e.baseY - 40, 16);
      addShake(5, 0.16);
    } else if (e.type === 'vine') {
      spawnInkBurst(e.x, e.baseY - e.currentHeight * 0.5, 12, 180);
    } else {
      spawnInkBurst(e.x, e.y, 12, 190);
    }
  }

  function triggerBossKnockout(boss) {
    boss.state = 'ko';
    boss.koTimer = 0;
    game.hitstop = 0.28;
    addShake(14, 0.55);
    addBanner('击倒！', 2.5);
    Audio.stopMusic();
    Audio.knockout();
    if (GamepadMgr) GamepadMgr.rumble(360, 0.7, 0.8);

    // Clear all remaining boss hazards & floor thorns!
    game.enemyProjectiles = [];
    if (boss.bowlVines) boss.bowlVines = [];
    for (const e of game.stage.enemies) {
      if (e.bossSpawned) e.alive = false;
    }
    for (const tz of game.stage.thornZones) {
      if (tz.isBossFloor) {
        tz.active = false;
        tz.grow = 0;
      }
    }
    for (let i = 0; i < 18; i++) {
      spawnPetal(boss.headX + (Math.random() - 0.5) * 160, boss.headY + (Math.random() - 0.5) * 140);
    }
  }

  function updateEnemies(dt, stage, p) {
    const px = p.x;
    const py = p.y - 42;

    for (let i = stage.enemies.length - 1; i >= 0; i--) {
      const e = stage.enemies[i];
      if (!e.alive) {
        if (e.bossSpawned) stage.enemies.splice(i, 1);
        continue;
      }
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

      // Only activate enemies when reasonably close to camera
      const ex = e.x;
      if (!e.bossSpawned && (ex < game.camX - 240 || ex > game.camX + VIEW_W + 240)) {
        continue;
      }

      if (e.type === 'chomper') {
        if (e.bossSpawned) {
          e.x += (e.vx || -150) * dt;
          e.y = e.homeY + Math.sin(game.time * e.speed + e.seed) * e.patrolAmpY;
          if (e.x < stage.arenaX - 90) {
            e.alive = false;
            continue;
          }
        } else {
          e.x = e.homeX + Math.sin(game.time * e.speed + e.seed) * e.patrolAmpX;
          e.y = e.homeY + Math.cos(game.time * e.speed * 1.3 + e.seed) * e.patrolAmpY;
        }
        if (Math.hypot(px - e.x, py - e.y) < 34) {
          damagePlayer(p, e.x);
        }
      } else if (e.type === 'winged') {
        if (e.bossSpawned) {
          e.x += (e.vx || -140) * dt;
          e.y = e.homeY + Math.sin(game.time * e.speed + e.seed) * e.patrolAmpY;
          if (e.x < stage.arenaX - 100) {
            e.alive = false;
            continue;
          }
        } else {
          e.x = e.homeX + Math.sin(game.time * e.speed + e.seed) * e.patrolAmpX;
          e.y = e.homeY + Math.cos(game.time * e.speed * 1.8 + e.seed) * e.patrolAmpY;
        }

        // Drop a slow seed (alternating normal & glowing Parryable Star-Seed!)
        e.dropTimer -= dt;
        if (e.dropTimer <= 0) {
          e.dropTimer = e.bossSpawned ? 1.55 : 2.15;
          e.dropCount = (e.dropCount || 0) + 1;
          const isParry = e.dropCount % 2 === 0;
          spawnEnemyProjectile({
            x: e.x,
            y: e.y + 18,
            vx: 0,
            vy: isParry ? 155 : 195,
            r: isParry ? 17 : 12,
            kind: 'seed',
            parryable: isParry,
            seed: 1200 + Math.floor(game.time * 100)
          });
        }

        if (Math.abs(px - e.x) < 42 && Math.abs(py - e.y) < 32) {
          damagePlayer(p, e.x);
        }
      } else if (e.type === 'scribble') {
        if (e.periodic || e.temporary) {
          e.timer -= dt;
          if (e.state === 'hidden') {
            e.currentHeight = 0;
            if (e.timer <= 0) {
              e.state = 'warning';
              e.timer = 1.35;
              Audio.bossWarning();
            }
          } else if (e.state === 'warning') {
            e.currentHeight = 0;
            if (e.timer <= 0) {
              e.state = 'rising';
              e.timer = 0.25;
              addShake(5, 0.16);
              Audio.dash();
            }
          } else if (e.state === 'rising') {
            e.currentHeight = Math.min(e.height, e.currentHeight + e.height * 4.5 * dt);
            if (e.currentHeight >= e.height) {
              e.state = 'up';
              e.timer = e.upDuration || 1.45;
            }
          } else if (e.state === 'up') {
            if (e.timer <= 0) {
              e.state = 'retracting';
            }
          } else if (e.state === 'retracting') {
            e.currentHeight = Math.max(0, e.currentHeight - e.height * 3.0 * dt);
            if (e.currentHeight <= 2) {
              if (e.temporary) {
                e.alive = false;
                continue;
              }
              e.state = 'hidden';
              e.timer = 2.0;
            }
          }
        }

        // Player contact with raised scribbled spike!
        if (e.currentHeight > 32 && e.state !== 'warning') {
          const topY = e.baseY - e.currentHeight;
          if (p.y > topY + 24 && p.y - p.h < e.baseY) {
            // Tapered triangle hitbox so edges feel super fair
            const frac = Math.max(0.15, Math.min(1, (py - topY) / e.currentHeight));
            const halfW = (e.width * 0.42) * frac;
            if (Math.abs(px - e.x) < halfW + 12) {
              damagePlayer(p, e.x);
            }
          }
        }
      } else if (e.type === 'vine') {
        if (e.currentHeight < e.height) {
          e.currentHeight = Math.min(e.height, e.currentHeight + 210 * dt);
        }
        if (e.lifeTimer !== undefined) {
          e.lifeTimer -= dt;
          if (e.lifeTimer <= 0) {
            e.currentHeight -= 260 * dt;
            if (e.currentHeight <= 6) {
              e.alive = false;
              continue;
            }
          }
        }

        // Occasionally lobs a slow parryable Star-Seed!
        e.spitTimer -= dt;
        if (e.spitTimer <= 0 && e.currentHeight >= e.height * 0.85) {
          e.spitTimer = 2.6;
          spawnEnemyProjectile({
            x: e.x,
            y: e.baseY - e.currentHeight - 6,
            vx: -135,
            vy: -95,
            gravity: 115,
            r: 16,
            kind: 'pollen',
            parryable: true,
            seed: 1400 + Math.floor(game.time * 100)
          });
        }

        if (
          e.currentHeight > 40 &&
          Math.abs(px - e.x) < 24 &&
          p.y > e.baseY - e.currentHeight + 10
        ) {
          damagePlayer(p, e.x);
        }
      }
    }
  }

  function updateEnemyProjectiles(dt, p) {
    const px = p.x;
    const py = p.y - 42;
    for (let i = game.enemyProjectiles.length - 1; i >= 0; i--) {
      const proj = game.enemyProjectiles[i];
      proj.age += dt;
      if (proj.gravity) proj.vy += proj.gravity * dt;
      proj.x += proj.vx * dt;
      if (proj.waveAmp) {
        proj.y = proj.baseY + Math.sin(proj.age * proj.waveSpeed) * proj.waveAmp;
      } else {
        proj.y += proj.vy * dt;
      }

      // Remove if out of bounds or hits ground
      const hitFloor = !game.stage.noGround && proj.y > game.stage.groundY + 12;
      const outOfSky = game.stage.noGround && (proj.y > VIEW_H + 80 || proj.y < -120);
      if (
        hitFloor ||
        outOfSky ||
        proj.x < game.camX - 160 ||
        proj.x > game.camX + VIEW_W + 220 ||
        proj.age > 8
      ) {
        if (hitFloor) {
          spawnInkBurst(proj.x, game.stage.groundY, 4, 80);
        }
        game.enemyProjectiles.splice(i, 1);
        continue;
      }

      // Player hit check (forgiving inner radius)
      if (Math.hypot(px - proj.x, py - proj.y) < proj.r + 16) {
        damagePlayer(p, proj.x);
        game.enemyProjectiles.splice(i, 1);
      }
    }
  }

  // ------------------------------------------------------------------
  // RENDERING
  // ------------------------------------------------------------------
  function render() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(VIEW_W * dpr);
    const targetH = Math.round(VIEW_H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    uiButtons = [];

    if (game.mode === 'title') {
      renderTitleScreen();
      return;
    }

    // World space camera + subtle cartoon shake
    const sx = game.shakeTime > 0 ? (Math.random() - 0.5) * game.shakeMag * 2 : 0;
    const sy = game.shakeTime > 0 ? (Math.random() - 0.5) * game.shakeMag * 2 : 0;

    const stage = game.stage;

    if (stage.autoScroll && typeof Sprites.drawSkyBackdrop === 'function') {
      Sprites.drawSkyBackdrop(ctx, game.camX, game.time, VIEW_W, VIEW_H);
    } else {
      Sprites.drawBackground(ctx, VIEW_W, VIEW_H, game.camX, game.time, game.bossLocked);
    }

    ctx.save();
    ctx.translate(-game.camX + sx, sy);

    // Signposts & Checkpoint (Stage 1 ground stages)
    if (!stage.noGround) {
      for (const sign of stage.signposts) {
        if (sign.x > game.camX - 240 && sign.x < game.camX + VIEW_W + 240) {
          Sprites.drawSignpost(ctx, sign);
        }
      }
      if (stage.checkpoint) {
        Sprites.drawCheckpoint(ctx, stage.checkpoint, game.time);
      }
    }

    // Solid Ledges
    for (const ledge of stage.solidLedges) {
      Sprites.drawSolidLedge(ctx, ledge);
    }

    // Rising bowl-vine columns BEHIND the floating bowls (IMG_9166.heic!)
    if (
      game.boss &&
      game.boss.active &&
      game.boss.bowlVines &&
      typeof Sprites.drawBowlVine === 'function'
    ) {
      for (const vine of game.boss.bowlVines) {
        Sprites.drawBowlVine(ctx, vine, game.time, 'back');
      }
    }

    // Floating Bowl OR Cloud Platforms!
    for (const plat of stage.bowlPlatforms) {
      if (plat.x + plat.w > game.camX - 100 && plat.x < game.camX + VIEW_W + 100) {
        if (plat.isCloud && typeof Sprites.drawCloudPlatform === 'function') {
          Sprites.drawCloudPlatform(ctx, plat, game.time);
        } else {
          Sprites.drawBowlPlatform(ctx, plat, game.time);
        }
      }
    }

    // Bowl-vine rim-wrapping warning curls & erupted towering spires IN FRONT of bowls!
    if (
      game.boss &&
      game.boss.active &&
      game.boss.bowlVines &&
      typeof Sprites.drawBowlVine === 'function'
    ) {
      for (const vine of game.boss.bowlVines) {
        Sprites.drawBowlVine(ctx, vine, game.time, 'front');
      }
    }

    // Ground & Thorns (skipped on sky stages)
    if (!stage.noGround) {
      Sprites.drawGround(ctx, game.camX, VIEW_W, stage.groundY, stage.thornZones, stage.stageWidth);
    }

    // Collectibles
    for (const c of stage.coins) {
      if (!c.collected && c.x > game.camX - 60 && c.x < game.camX + VIEW_W + 60) {
        Sprites.drawCoin(ctx, c, game.time);
      }
    }
    for (const h of stage.healCups) {
      if (!h.collected && h.x > game.camX - 60 && h.x < game.camX + VIEW_W + 60) {
        Sprites.drawHealCup(ctx, h, game.time);
      }
    }

    // Boss (Stage 1 Flower Fury OR Stage 2 Cloud Dragon)
    if (game.boss.active) {
      if (game.boss.id === 'dragon') {
        game.boss.draw(ctx, game);
      } else {
        FF.Boss.drawTelegraph(ctx, game.boss, game.time);
        Sprites.drawFlowerBoss(ctx, game.boss, game.time);
      }
    }

    // Enemies
    for (const e of stage.enemies) {
      if (!e.alive) continue;
      if (e.x < game.camX - 180 || e.x > game.camX + VIEW_W + 180) continue;
      if (e.type === 'chomper') Sprites.drawChomper(ctx, e, game.time);
      else if (e.type === 'winged') Sprites.drawWingedSeed(ctx, e, game.time);
      else if (e.type === 'scribble') Sprites.drawScribbleSpire(ctx, e, game.time);
      else if (e.type === 'vine') Sprites.drawWigglingVine(ctx, e, game.time);
    }

    // Player Bullets
    for (const b of game.bullets) {
      Sprites.drawBullet(ctx, b);
    }

    // Enemy Projectiles & Parryable Star-Seeds
    for (const proj of game.enemyProjectiles) {
      Sprites.drawEnemyProjectile(ctx, proj, game.time);
    }

    // Hero Cup-Kid
    Sprites.drawPlayer(ctx, game.player, game.time);

    // Ink Particles, Scribble Shreds & Petals
    drawParticles(ctx);

    // Floating popups ("PARRY!", "+COIN!", "+1 HP!")
    for (const pop of game.popups) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
      S.text(ctx, pop.text, pop.x, pop.y, { size: 22, halo: true });
      ctx.restore();
    }

    ctx.restore();

    // Stage 2 left-edge catch-up warning / hurt flash
    if (stage.autoScroll && game.boss.state !== 'ko') {
      const distFromLeft = game.player.x - game.camX;
      if (game.lagFlashTimer > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(215, 58, 42, ${Math.min(0.28, game.lagFlashTimer * 0.45)})`;
        ctx.fillRect(0, 0, 120, VIEW_H);
        ctx.restore();
      }
      if (distFromLeft < 165 || game.lagFlashTimer > 0) {
        const pulse = 0.55 + Math.sin(game.time * 18) * 0.4;
        ctx.save();
        ctx.globalAlpha = pulse;
        ctx.strokeStyle = '#c83428';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(14, 115);
        ctx.lineTo(14, VIEW_H - 30);
        ctx.stroke();
        ctx.setLineDash([]);
        S.text(ctx, '快走 →', 76, Math.max(150, Math.min(VIEW_H - 60, game.player.y - 48)), {
          size: 18,
          color: '#b8251a',
          halo: true
        });
        ctx.restore();
      }
    }

    // Screen-space HUD & Banners
    renderHUD();
    renderBanners();

    // Modal overlays inside canvas
    if (game.mode === 'paused') renderPauseOverlay();
    else if (game.mode === 'gameover') renderGameOverOverlay();
    else if (game.mode === 'victory') renderVictoryOverlay();
  }

  function drawParticles(ctx) {
    for (const pt of game.particles) {
      const alpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
      ctx.save();
      ctx.globalAlpha = alpha;
      if (pt.kind === 'ring') {
        S.circle(ctx, pt.x, pt.y, pt.r * (1.4 - alpha * 0.4), {
          fill: 'none',
          width: 2.2,
          seed: pt.seed
        });
      } else if (pt.kind === 'shred') {
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        S.poly(
          ctx,
          [[-pt.r, -4], [-3, 5], [4, -5], [pt.r, 3]],
          { stroke: S.INK, width: 2.8, seed: pt.seed }
        );
      } else if (pt.kind === 'petal') {
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        S.ellipse(ctx, 0, 0, 14, 9, { fill: S.PAPER, width: 2.3, seed: pt.seed });
      } else {
        S.circle(ctx, pt.x, pt.y, pt.r * alpha + 1.5, { fill: S.INK, stroke: 'none', seed: pt.seed });
      }
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------
  // HUD & CALLOUT BANNERS
  // ------------------------------------------------------------------
  function renderHUD() {
    const p = game.player;

    // Top-left HP Cups (hand-drawn mini cup icons!)
    S.rect(ctx, 18, 16, 268, 86, { fill: S.PAPER, width: 2.8, seed: 8001 });
    for (let i = 0; i < p.maxHp; i++) {
      const cx = 44 + i * 36;
      const cy = 40;
      const full = i < p.hp;
      S.poly(
        ctx,
        [[cx - 11, cy - 10], [cx + 11, cy - 10], [cx + 9, cy + 5], [cx + 4, cy + 11], [cx - 4, cy + 11], [cx - 9, cy + 5]],
        {
          closed: true,
          fill: full ? S.INK : S.PAPER,
          stroke: full ? S.INK : S.INK_LIGHT,
          width: 2.4,
          seed: 8010 + i
        }
      );
      // Tiny straw on full cups!
      if (full) {
        S.line(ctx, cx + 4, cy - 10, cx + 10, cy - 17, { width: 2.2, seed: 8020 + i });
      }
    }

    // Super Meter Bar (5 Cuphead-style card segments!)
    const barX = 32;
    const barY = 66;
    const barW = 166;
    const barH = 20;
    S.rect(ctx, barX, barY, barW, barH, { fill: S.PAPER, width: 2.4, seed: 8030 });
    const fillW = (p.superMeter / 100) * (barW - 4);
    if (fillW > 2) {
      if (p.superMeter >= 100) {
        ctx.fillStyle = S.INK;
        ctx.fillRect(barX + 2, barY + 2, fillW, barH - 4);
      } else {
        S.hatchRect(ctx, barX + 2, barY + 2, fillW, barH - 4, { step: 7, width: 2.2, seed: 8032 });
      }
    }
    for (let seg = 1; seg < 5; seg++) {
      const sx = barX + (barW * seg) / 5;
      S.line(ctx, sx, barY, sx, barY + barH, { width: 1.8, seed: 8035 + seg });
    }
    if (p.superMeter >= 100) {
      const flash = Math.sin(game.time * 12) > 0;
      const superHint = game.inputMode === 'touch'
        ? '超级就绪！'
        : (game.inputMode === 'gamepad' ? '超级！[B]' : '超级！[E/V]');
      S.text(ctx, superHint, barX + barW * 0.5, barY + barH * 0.5 + 1, {
        size: 12,
        color: flash ? S.PAPER : S.INK,
        halo: !flash
      });
    } else {
      S.text(ctx, '超级', barX + barW + 36, barY + 10, { size: 13, align: 'center' });
    }

    // Coin badge (top-right)
    S.rect(ctx, VIEW_W - 182, 16, 164, 44, { fill: S.PAPER, width: 2.6, seed: 8050 });
    S.circle(ctx, VIEW_W - 156, 38, 12, { fill: S.PAPER, width: 2.4, seed: 8051 });
    Sprites.drawMiniStar(ctx, VIEW_W - 156, 38, 5.5, S.INK, 8052);
    const coinText = game.stage && game.stage.autoScroll
      ? `x ${game.stats.coins}`
      : `${game.stats.coins} / ${game.stats.totalCoins}`;
    S.text(ctx, coinText, VIEW_W - 86, 39, { size: 18 });

    // Boss HP Bar OR Stage Progress Tracker (top-center)
    if (game.boss.active && game.boss.state !== 'ko') {
      const bw = 460;
      const bh = 26;
      const bx = (VIEW_W - bw) * 0.5;
      const by = 36;
      const bossLabel = getStageMeta(game.selectedStage).bossTitle;
      S.text(ctx, bossLabel, VIEW_W * 0.5, 20, { size: 19, halo: true });
      S.rect(ctx, bx, by, bw, bh, { fill: S.PAPER, width: 3.1, seed: 8100 });
      const hpFrac = Math.max(0, game.boss.hp / game.boss.maxHp);
      if (hpFrac > 0) {
        S.hatchRect(ctx, bx + 3, by + 3, (bw - 6) * hpFrac, bh - 6, {
          step: 8,
          width: 3,
          seed: 8102
        });
      }
      if (game.boss.id === 'dragon') {
        // Phase 2 (60%) & Phase 3 (25%) notches
        S.line(ctx, bx + bw * 0.6, by - 4, bx + bw * 0.6, by + bh + 4, { width: 2.6, seed: 8105 });
        S.line(ctx, bx + bw * 0.25, by - 4, bx + bw * 0.25, by + bh + 4, { width: 2.6, seed: 8106 });
      } else {
        // 50% Phase 2 notch
        S.line(ctx, bx + bw * 0.5, by - 4, bx + bw * 0.5, by + bh + 4, { width: 2.8, seed: 8105 });
      }
    } else if (!game.bossLocked && !game.stage.autoScroll) {
      // Compact stage progress line leading to Flower icon!
      const px1 = VIEW_W * 0.5 - 150;
      const px2 = VIEW_W * 0.5 + 150;
      const py = 36;
      S.line(ctx, px1, py, px2, py, { stroke: S.INK_MID, width: 2.5, seed: 8110 });
      const prog = Math.max(0, Math.min(1, p.x / game.stage.bossTriggerX));
      const dotX = px1 + (px2 - px1) * prog;
      // Mini flower mark at end
      S.circle(ctx, px2 + 12, py, 10, { fill: S.PAPER, width: 2.3, seed: 8112 });
      S.text(ctx, '❀', px2 + 12, py + 1, { size: 14 });
      // Mini player dot
      S.circle(ctx, dotX, py, 8, { fill: S.INK, stroke: S.PAPER, width: 2, seed: 8114 });
    }
  }

  function renderBanners() {
    if (game.banners.length === 0) return;
    const b = game.banners[game.banners.length - 1];
    const progress = 1 - b.timer / b.maxTimer;
    const scale = progress < 0.12 ? 0.6 + (progress / 0.12) * 0.48 : (progress > 0.85 ? 1 - (progress - 0.85) * 2.2 : 1);

    ctx.save();
    ctx.translate(VIEW_W * 0.5, 138);
    ctx.scale(Math.max(0.1, scale), Math.max(0.1, scale));
    const w = Math.min(760, Math.max(360, b.text.length * 18 + 64));
    S.rect(ctx, -w * 0.5, -34, w, 68, { fill: S.PAPER, width: 3.8, seed: 8200 });
    S.rect(ctx, -w * 0.5 + 6, -28, w - 12, 56, { fill: 'none', width: 1.6, seed: 8201 });
    S.text(ctx, b.text, 0, 2, { size: 28 });
    ctx.restore();
  }

  // ------------------------------------------------------------------
  // TITLE, PAUSE, GAME OVER & VICTORY SCREENS
  // ------------------------------------------------------------------
  function drawSketchButton(label, x, y, w, h, selected, seed, onClick) {
    const hovered =
      pointer.x >= x && pointer.x <= x + w && pointer.y >= y && pointer.y <= y + h;
    const active = selected || hovered;

    // Offset ink drop shadow
    ctx.fillStyle = S.INK;
    ctx.fillRect(x + 5, y + 6, w, h);

    S.rect(ctx, x, y, w, h, {
      fill: active ? S.INK : S.PAPER,
      stroke: S.INK,
      width: 3.2,
      seed
    });
    S.text(ctx, label, x + w * 0.5, y + h * 0.5 + 1, {
      size: 21,
      color: active ? S.PAPER : S.INK
    });
    uiButtons.push({ x, y, w, h, onClick });
  }

  function renderTitleScreen() {
    const meta = getStageMeta(game.selectedStage);

    if (game.selectedStage === 2) {
      // Live animated Stage 2 Sky Cloud Chase preview!
      if (typeof Sprites.drawSkyBackdrop === 'function') {
        Sprites.drawSkyBackdrop(ctx, game.time * 95, game.time, VIEW_W, VIEW_H);
      } else {
        Sprites.drawBackground(ctx, VIEW_W, VIEW_H, game.time * 40, game.time, false);
      }

      const cloud1 = { x: 115, y: 492, w: 185, depth: 48, lobes: 4, bobAmp: 4.5, bobPhase: 0.2, seed: 951, isCloud: true };
      const cloud2 = { x: 435, y: 545, w: 170, depth: 45, lobes: 3, bobAmp: 5, bobPhase: 1.4, seed: 952, isCloud: true };
      const cloud3 = { x: 675, y: 465, w: 168, depth: 45, lobes: 3, bobAmp: 4.5, bobPhase: 2.5, seed: 953, isCloud: true };
      const drawCloud = typeof Sprites.drawCloudPlatform === 'function'
        ? Sprites.drawCloudPlatform
        : Sprites.drawBowlPlatform;
      drawCloud(ctx, cloud1, game.time);
      drawCloud(ctx, cloud2, game.time);
      drawCloud(ctx, cloud3, game.time);

      const heroTopY = getPlatformTopY(cloud1, game.time);
      Sprites.drawPlayer(
        ctx,
        {
          x: 205,
          y: heroTopY,
          vx: 0,
          facing: 1,
          aimAngle: -0.06,
          onGround: true,
          shootFlash: Math.sin(game.time * 14) > 0.3 ? 1 : 0,
          invulnTimer: 0,
          hurtTimer: 0
        },
        game.time
      );

      // Animated shots flying right toward the Cloud Dragon!
      const shotOffset = (game.time * 240) % 240;
      Sprites.drawBullet(ctx, { x: 280 + shotOffset, y: heroTopY - 52, vx: 1, vy: 0, seed: 954 });
      Sprites.drawBullet(ctx, { x: 280 + ((shotOffset + 120) % 240), y: heroTopY - 52, vx: 1, vy: 0, seed: 955 });

      if (FF.DragonBoss && typeof FF.DragonBoss.drawPreview === 'function') {
        FF.DragonBoss.drawPreview(ctx, 1085, 368, game.time, 0.92);
      }
    } else {
      Sprites.drawBackground(ctx, VIEW_W, VIEW_H, game.time * 24, game.time, false);
      const groundY = 610;

      // Live animated recreation of Graham's exact drawing on the title screen!!
      const demoThorns = [{ x1: 110, x2: 1160, active: true, grow: 1, isBossFloor: true }];
      Sprites.drawGround(ctx, 0, VIEW_W, groundY, demoThorns, VIEW_W + 200);

      // Left Scribble Spire & Bowl Platform
      Sprites.drawBowlPlatform(ctx, { x: 110, y: 495, w: 145, depth: 42, bobAmp: 4, bobPhase: 0, seed: 901 }, game.time);
      Sprites.drawScribbleSpire(
        ctx,
        { x: 185, baseY: groundY, height: 320, currentHeight: 320, width: 120, state: 'up', seed: 902 },
        game.time
      );

      // Center Bowl Platform + Cup-Kid firing finger-gun dashes to the left!
      const centerPlat = { x: 480, y: 492, w: 150, depth: 44, bobAmp: 5, bobPhase: 1.2, seed: 903 };
      const centerTopY = getPlatformTopY(centerPlat, game.time);
      Sprites.drawBowlPlatform(ctx, centerPlat, game.time);
      Sprites.drawPlayer(
        ctx,
        {
          x: 555,
          y: centerTopY,
          vx: 0,
          facing: -1,
          aimAngle: Math.PI,
          onGround: true,
          shootFlash: Math.sin(game.time * 14) > 0.3 ? 1 : 0,
          invulnTimer: 0,
          hurtTimer: 0
        },
        game.time
      );
      // Animated flying rectangle dashes!
      const dashOffset = (game.time * 210) % 210;
      Sprites.drawBullet(ctx, { x: 468 - dashOffset, y: centerTopY - 52, vx: -1, vy: 0, seed: 904 });
      Sprites.drawBullet(ctx, { x: 468 - ((dashOffset + 105) % 210), y: centerTopY - 52, vx: -1, vy: 0, seed: 905 });

      // Right Bowl Platform + Chomper Cube + Wiggling Vine
      Sprites.drawBowlPlatform(ctx, { x: 750, y: 496, w: 135, depth: 40, bobAmp: 5, bobPhase: 2.3, seed: 906 }, game.time);
      Sprites.drawChomper(ctx, { x: 790, y: 424 + Math.sin(game.time * 3) * 10, w: 46, h: 44, seed: 907, hitFlash: 0 }, game.time);
      Sprites.drawWigglingVine(ctx, { x: 892, baseY: groundY, height: 225, currentHeight: 225, curveDir: 1, seed: 908 }, game.time);

      // Top Winged Seed Pod gliding gently!
      Sprites.drawWingedSeed(
        ctx,
        { x: 640 + Math.sin(game.time * 1.1) * 110, y: 92 + Math.cos(game.time * 2) * 8, seed: 909, hitFlash: 0 },
        game.time
      );

      // Right Giant Smiling Sunflower!
      Sprites.drawFlowerBoss(
        ctx,
        {
          baseX: 1090,
          baseY: groundY,
          headX: 1085 + Math.sin(game.time * 2) * 10,
          headY: 360 + Math.cos(game.time * 2.2) * 10,
          headRadius: 76,
          expression: 'happy',
          state: 'idle',
          hitFlash: 0
        },
        game.time
      );
    }

    // Hand-drawn Title Card Banner with < / > Stage Selector Arrows!
    S.rect(ctx, VIEW_W * 0.5 - 305, 138, 610, 226, { fill: S.PAPER, width: 4, seed: 920 });
    S.rect(ctx, VIEW_W * 0.5 - 295, 148, 590, 206, { fill: 'none', width: 1.8, seed: 921 });
    S.text(ctx, `“${meta.title}”`, VIEW_W * 0.5, 198, { size: 54 });

    // Little < and > arrows flanking the stage name so player can switch back and forth!
    drawSketchButton(
      '<',
      VIEW_W * 0.5 - 268,
      228,
      56,
      46,
      false,
      922,
      () => switchStageBy(-1, false)
    );
    S.text(ctx, meta.subtitle, VIEW_W * 0.5, 252, { size: 22, color: S.INK_MID });
    drawSketchButton(
      '>',
      VIEW_W * 0.5 + 212,
      228,
      56,
      46,
      false,
      923,
      () => switchStageBy(1, false)
    );

    // Difficulty Selector Pills (Easy Arcade default!)
    drawSketchButton(
      '简单模式（5 生命）',
      VIEW_W * 0.5 - 235,
      292,
      220,
      46,
      game.difficulty === 'easy',
      925,
      () => {
        game.difficulty = 'easy';
        Audio.coin();
      }
    );
    drawSketchButton(
      '经典模式（3 生命）',
      VIEW_W * 0.5 + 15,
      292,
      220,
      46,
      game.difficulty === 'classic',
      926,
      () => {
        game.difficulty = 'classic';
        Audio.coin();
      }
    );

    // Big Play Button at bottom center (above ground line!)
    const playLabel = game.inputMode === 'touch'
      ? `开始第 ${meta.num} 关！`
      : (game.inputMode === 'gamepad' ? `开始第 ${meta.num} 关！ [A]` : `开始第 ${meta.num} 关！ [空格]`);
    drawSketchButton(
      playLabel,
      VIEW_W * 0.5 - 190,
      628,
      380,
      58,
      true,
      930,
      () => startStage(false)
    );
  }

  function renderPauseOverlay() {
    ctx.fillStyle = 'rgba(246, 243, 234, 0.72)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const cx = VIEW_W * 0.5;
    const items = getPauseMenuItems();
    const safeIdx = Math.min(menuIndex, items.length - 1);
    const gap = items.length >= 5 ? 56 : 62;
    const boxH = 128 + items.length * gap;
    const boxY = Math.round((VIEW_H - boxH) * 0.5);
    S.rect(ctx, cx - 220, boxY, 440, boxH, { fill: S.PAPER, width: 4, seed: 8500 });
    S.text(ctx, '已暂停', cx, boxY + 52, { size: 42 });

    items.forEach((item, idx) => {
      const by = boxY + 94 + idx * gap;
      drawSketchButton(item.label, cx - 155, by, 310, 46, idx === safeIdx, 8501 + idx, item.action);
    });
  }

  function renderGameOverOverlay() {
    ctx.fillStyle = 'rgba(246, 243, 234, 0.8)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const cx = VIEW_W * 0.5;
    const isStage2 = game.selectedStage === 2;
    S.rect(ctx, cx - 285, 132, 570, 446, { fill: S.PAPER, width: 4, seed: 8600 });
    S.text(ctx, isStage2 ? '哎呀！被云困住了！' : '哎呀！你被枯萎了！', cx, 188, { size: 32 });
    S.text(
      ctx,
      isStage2 ? '“继续向右跳——你能打赢这条龙！”' : '“别放弃——再给它来一发！”',
      cx,
      232,
      { size: 19, color: S.INK_MID }
    );

    // Cuphead-style sketched stage progress line!
    const lx1 = cx - 210;
    const lx2 = cx + 210;
    const ly = 300;
    S.line(ctx, lx1, ly, lx2, ly, { width: 4, seed: 8605 });

    let totalProg = 0;
    if (isStage2) {
      totalProg = Math.max(0, Math.min(1, 1 - game.boss.hp / game.boss.maxHp));
      S.text(ctx, 'CLOUD DRAGON 生命', cx, ly + 28, { size: 14, color: S.INK_MID });
    } else {
      // Checkpoint tick
      const cpFrac = (game.stage.checkpoint.x / game.stage.bossTriggerX) * 0.72;
      const cpX = lx1 + (lx2 - lx1) * cpFrac;
      S.line(ctx, cpX, ly - 12, cpX, ly + 12, { width: 3, seed: 8606 });
      S.text(ctx, '存档点', cpX, ly + 26, { size: 13 });

      // Boss progress (0..72% is meadow run, 72..100% is boss HP!)
      if (game.bossLocked) {
        const bossDmgFrac = 1 - game.boss.hp / game.boss.maxHp;
        totalProg = 0.72 + bossDmgFrac * 0.28;
      } else {
        totalProg = Math.min(0.72, (game.player.x / game.stage.bossTriggerX) * 0.72);
      }
    }

    const markerX = lx1 + (lx2 - lx1) * totalProg;
    S.circle(ctx, markerX, ly, 13, { fill: S.INK, stroke: S.PAPER, width: 2.5, seed: 8608 });
    S.circle(ctx, lx2 + 18, ly, 15, { fill: S.PAPER, width: 2.8, seed: 8609 });
    S.text(ctx, isStage2 ? '★' : '❀', lx2 + 18, ly + 1, { size: 18 });

    const items = getGameOverMenuItems();
    const safeIdx = Math.min(menuIndex, items.length - 1);
    const startY = items.length === 3 ? 368 : 386;
    const gap = items.length === 3 ? 64 : 72;
    items.forEach((item, idx) => {
      drawSketchButton(
        item.label,
        cx - 185,
        startY + idx * gap,
        370,
        idx === 0 ? 52 : 48,
        idx === safeIdx,
        8610 + idx,
        item.action
      );
    });
  }

  function computeGrade() {
    let score = 0;
    if (game.player.hp >= game.player.maxHp) score += 3;
    else if (game.player.hp >= 3) score += 2;
    else score += 1;

    if (game.stats.coins >= 10) score += 3;
    else if (game.stats.coins >= 6) score += 2;
    else score += 1;

    if (game.stats.parries >= 2) score += 2;
    else if (game.stats.parries >= 1) score += 1;

    if (game.runTime < 110) score += 2;
    else if (game.runTime < 160) score += 1;

    if (score >= 9) return 'A+';
    if (score >= 7) return 'A';
    if (score >= 5) return 'B+';
    return 'B';
  }

  function renderVictoryOverlay() {
    ctx.fillStyle = 'rgba(246, 243, 234, 0.84)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const cx = VIEW_W * 0.5;
    const meta = getStageMeta(game.selectedStage);
    S.rect(ctx, cx - 320, 102, 640, 512, { fill: S.PAPER, width: 4.2, seed: 8700 });
    S.rect(ctx, cx - 308, 114, 616, 488, { fill: 'none', width: 1.8, seed: 8701 });

    S.text(ctx, `第 ${meta.num} 关 通关！`, cx, 166, { size: 44 });
    S.text(ctx, meta.victorySub, cx, 210, { size: 22, color: S.INK_MID });

    const mins = Math.floor(game.runTime / 60);
    const secs = Math.floor(game.runTime % 60).toString().padStart(2, '0');

    const coinSummary = game.stage && game.stage.autoScroll
      ? `${game.stats.coins}`
      : `${game.stats.coins} / ${game.stats.totalCoins}`;
    const rows = [
      ['用时', `${mins}:${secs}`],
      ['生命奖励', `${game.player.hp} / ${game.player.maxHp}`],
      ['速写金币', coinSummary],
      ['星之弹反', `${game.stats.parries}`]
    ];

    rows.forEach((row, idx) => {
      const ry = 266 + idx * 42;
      S.text(ctx, row[0], cx - 230, ry, { size: 21, align: 'left' });
      S.line(ctx, cx - 60, ry + 6, cx + 25, ry + 6, { stroke: S.INK_FAINT, width: 2, seed: 8710 + idx });
      S.text(ctx, row[1], cx + 52, ry, { size: 22, align: 'left' });
    });

    // Big Circled Hand-Drawn Grade!
    const grade = computeGrade();
    const gx = cx + 195;
    const gy = 330;
    S.circle(ctx, gx, gy, 58, { fill: S.PAPER, width: 4, seed: 8720 });
    S.circle(ctx, gx, gy, 50, { fill: 'none', width: 2, seed: 8721 });
    S.text(ctx, '评级', gx, gy - 26, { size: 15 });
    S.text(ctx, grade, gx, gy + 12, { size: 46 });

    const vItems = getVictoryMenuItems();
    const safeV = Math.min(menuIndex, vItems.length - 1);
    const btnW = 192;
    const btnGap = 12;
    const totalW = vItems.length * btnW + (vItems.length - 1) * btnGap;
    const startX = cx - totalW * 0.5;
    vItems.forEach((item, idx) => {
      drawSketchButton(
        item.label,
        startX + idx * (btnW + btnGap),
        476,
        btnW,
        54,
        safeV === idx,
        8730 + idx,
        item.action
      );
    });

    const footerMsg = meta.num === 1
      ? '第二关：Cloud Dragon 已就绪——快上吧！'
      : '太棒的天空胜利！随时用 < / > 重玩任意一关！';
    S.text(ctx, footerMsg, cx, 566, { size: 17, color: S.INK_MID });
  }

  // ------------------------------------------------------------------
  // MAIN LOOP (Fixed-Timestep Accumulator)
  // ------------------------------------------------------------------
  let lastTimestamp = 0;
  let accumulator = 0;

  function loop(ts) {
    if (!lastTimestamp) lastTimestamp = ts;
    const frameDt = Math.min(0.05, (ts - lastTimestamp) / 1000);
    lastTimestamp = ts;

    accumulator += frameDt;
    while (accumulator >= FIXED_DT) {
      update(FIXED_DT);
      accumulator -= FIXED_DT;
    }

    render();
    window.requestAnimationFrame(loop);
  }

  window.requestAnimationFrame(loop);
})(window.FlowerFury = window.FlowerFury || {});
