(function (FF) {
  'use strict';

  // First-class Xbox / Standard Gamepad manager
  // Standard W3C mapping (Xbox One / Xbox Series X|S over Bluetooth or USB):
  //   0: A (Jump / Parry / Confirm)
  //   1: B (Super Blast / Back)
  //   2: X (Shoot)
  //   3: Y (Dash)
  //   4: LB (Dash)
  //   5: RB (Aim Lock)
  //   6: LT (Aim Lock)
  //   7: RT (Shoot)
  //   8: View / Back (Toggle Auto-Shoot)
  //   9: Menu / Start (Pause / Confirm)
  //  12..15: D-Pad Up / Down / Left / Right
  //  Axes 0,1: Left Stick | Axes 2,3: Right Stick (optional 360° aim)

  const LEFT_DEADZONE = 0.22;
  const RIGHT_DEADZONE = 0.34;
  const TRIGGER_THRESHOLD = 0.25;

  let connected = false;
  let activeIndex = -1;
  let controllerLabel = '';
  let prevButtons = [];
  let prevNavX = 0;
  let prevNavY = 0;
  let navRepeatTimerX = 0;
  let navRepeatTimerY = 0;
  const listeners = [];

  function formatLabel(id) {
    if (!id) return 'Controller';
    const lower = id.toLowerCase();
    if (lower.includes('xbox') || lower.includes('045e') || lower.includes('xinput') || lower.includes('microsoft')) {
      return 'Xbox Controller';
    }
    if (lower.includes('dualshock') || lower.includes('dualsense') || lower.includes('054c') || lower.includes('playstation')) {
      return 'PlayStation Controller';
    }
    if (lower.includes('nintendo') || lower.includes('pro controller') || lower.includes('057e')) {
      return 'Nintendo Controller';
    }
    return 'Controller';
  }

  function notifyConnectionChange() {
    for (let i = 0; i < listeners.length; i++) {
      listeners[i](connected, controllerLabel);
    }
  }

  function findActivePad() {
    if (!navigator.getGamepads) return null;
    const pads = navigator.getGamepads();
    if (!pads) return null;

    if (activeIndex >= 0 && pads[activeIndex] && pads[activeIndex].connected) {
      return pads[activeIndex];
    }
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      if (p && p.connected) {
        activeIndex = i;
        return p;
      }
    }
    activeIndex = -1;
    return null;
  }

  function syncConnection(pad) {
    const nowConnected = !!pad;
    const nextLabel = pad ? formatLabel(pad.id) : '';
    if (nowConnected !== connected || nextLabel !== controllerLabel) {
      connected = nowConnected;
      controllerLabel = nextLabel;
      if (!connected) {
        prevButtons = [];
        prevNavX = 0;
        prevNavY = 0;
      }
      notifyConnectionChange();
    }
  }

  window.addEventListener('gamepadconnected', (e) => {
    const pad = e && e.gamepad;
    if (pad) {
      activeIndex = pad.index;
      syncConnection(pad);
    }
  });

  window.addEventListener('gamepaddisconnected', (e) => {
    if (e && e.gamepad && e.gamepad.index === activeIndex) {
      activeIndex = -1;
    }
    syncConnection(findActivePad());
  });

  function readAnalogStick(ax, ay, deadzone) {
    const mag = Math.hypot(ax, ay);
    if (mag < deadzone) return { x: 0, y: 0, mag: 0 };
    const norm = Math.min(1, (mag - deadzone) / (1 - deadzone));
    return {
      x: (ax / mag) * norm,
      y: (ay / mag) * norm,
      mag: norm
    };
  }

  function isPressed(btn) {
    if (!btn) return false;
    return !!(btn.pressed || (typeof btn.value === 'number' && btn.value > TRIGGER_THRESHOLD));
  }

  function poll(dt) {
    const pad = findActivePad();
    syncConnection(pad);

    if (!pad) {
      return {
        connected: false,
        anyPressed: false,
        moveX: 0,
        moveY: 0,
        aimX: 0,
        aimY: 0,
        hasRightAim: false,
        jumpHeld: false,
        jumpJust: false,
        shootHeld: false,
        dashJust: false,
        superJust: false,
        aimLock: false,
        pauseJust: false,
        autoFireJust: false,
        confirmJust: false,
        backJust: false,
        menuX: 0,
        menuY: 0
      };
    }

    const cur = [];
    let anyPressed = false;
    for (let i = 0; i < pad.buttons.length; i++) {
      const down = isPressed(pad.buttons[i]);
      cur[i] = down;
      if (down) anyPressed = true;
    }
    const just = (idx) => !!cur[idx] && !prevButtons[idx];

    // Left stick (analog walk/run + aim) & D-pad
    const left = readAnalogStick(pad.axes[0] || 0, pad.axes[1] || 0, LEFT_DEADZONE);
    let moveX = left.x;
    let moveY = left.y;

    if (cur[14]) moveX = -1;
    else if (cur[15]) moveX = 1;
    if (cur[12]) moveY = -1;
    else if (cur[13]) moveY = 1;

    // Right stick (optional free 360° twin-stick aiming!)
    const right = readAnalogStick(pad.axes[2] || 0, pad.axes[3] || 0, RIGHT_DEADZONE);
    const hasRightAim = right.mag > 0;

    // Menu directional edge detection with gentle hold-to-repeat
    const rawNavX = moveX < -0.5 ? -1 : (moveX > 0.5 ? 1 : 0);
    const rawNavY = moveY < -0.5 ? -1 : (moveY > 0.5 ? 1 : 0);

    let menuX = 0;
    if (rawNavX !== 0) {
      if (rawNavX !== prevNavX) {
        menuX = rawNavX;
        navRepeatTimerX = 0.34;
      } else {
        navRepeatTimerX -= dt;
        if (navRepeatTimerX <= 0) {
          menuX = rawNavX;
          navRepeatTimerX = 0.16;
        }
      }
    } else {
      navRepeatTimerX = 0;
    }

    let menuY = 0;
    if (rawNavY !== 0) {
      if (rawNavY !== prevNavY) {
        menuY = rawNavY;
        navRepeatTimerY = 0.34;
      } else {
        navRepeatTimerY -= dt;
        if (navRepeatTimerY <= 0) {
          menuY = rawNavY;
          navRepeatTimerY = 0.16;
        }
      }
    } else {
      navRepeatTimerY = 0;
    }

    const jumpJust = just(0);
    const dashJust = just(3) || just(4);
    const superJust = just(1);
    const pauseJust = just(9);
    const autoFireJust = just(8);
    const confirmJust = just(0) || just(9);
    const backJust = just(1);

    prevNavX = rawNavX;
    prevNavY = rawNavY;
    prevButtons = cur;

    return {
      connected: true,
      anyPressed,
      moveX,
      moveY,
      aimX: hasRightAim ? right.x : moveX,
      aimY: hasRightAim ? right.y : moveY,
      hasRightAim,
      // Xbox button mapping:
      // A (0): Jump / Parry / Confirm
      // X (2) or RT (7): Shoot
      // Y (3) or LB (4): Dash
      // B (1): Super Blast / Menu Back
      // RB (5) or LT (6): Aim Lock
      // View (8): Auto-Shoot toggle
      // Menu/Start (9): Pause
      jumpHeld: !!cur[0],
      jumpJust,
      shootHeld: !!(cur[2] || cur[7]),
      dashJust,
      superJust,
      aimLock: !!(cur[5] || cur[6]),
      pauseJust,
      autoFireJust,
      confirmJust,
      backJust,
      menuX,
      menuY
    };
  }

  function rumble(durationMs, weakMagnitude, strongMagnitude) {
    const pad = findActivePad();
    if (!pad || !pad.vibrationActuator || typeof pad.vibrationActuator.playEffect !== 'function') {
      return;
    }
    try {
      const res = pad.vibrationActuator.playEffect('dual-rumble', {
        startDelay: 0,
        duration: durationMs || 90,
        weakMagnitude: Math.min(1, Math.max(0, weakMagnitude || 0.3)),
        strongMagnitude: Math.min(1, Math.max(0, strongMagnitude || 0.2))
      });
      if (res && typeof res.catch === 'function') res.catch(() => {});
    } catch (_) {
      // Ignore browsers/controllers that do not support dual-rumble
    }
  }

  function onChange(cb) {
    listeners.push(cb);
    cb(connected, controllerLabel);
  }

  FF.Gamepad = {
    poll,
    rumble,
    onChange,
    isConnected: () => connected,
    getLabel: () => controllerLabel
  };
})(window.FlowerFury = window.FlowerFury || {});
