(function (FF) {
  'use strict';

  // Floating (non-fixed) multi-touch virtual joystick & compact action buttons.
  // Press, hold, and drag anywhere on screen outside the action buttons to spawn
  // the joystick right under your thumb! Each finger is tracked by pointerId.

  const DEADZONE = 0.16;
  const MAX_STICK_RADIUS = 42;
  const FOLLOW_FACTOR = 1.35; // Gently tethers the ring when dragging far so turning around is instant

  let overlayEl = null;
  let stickSurface = null;
  let stickRing = null;
  let stickKnob = null;
  let moveHintEl = null;
  let btnJump = null;
  let btnShoot = null;
  let btnDash = null;
  let btnSuper = null;

  // Live state
  let active = false;
  let visible = false;
  let hasDraggedOnce = false;
  let stickPointerId = null;
  let stickOriginX = 0; // clientX of current ring center
  let stickOriginY = 0; // clientY of current ring center
  let stickMaxRadius = MAX_STICK_RADIUS;
  let stickX = 0;
  let stickY = 0;

  const heldPointers = {
    jump: new Set(),
    shoot: new Set(),
    dash: new Set(),
    super: new Set()
  };

  let pendingJumpJust = false;
  let pendingDashJust = false;
  let pendingSuperJust = false;
  let onTouchActivity = null;

  function notifyTouchDetected() {
    if (typeof onTouchActivity === 'function') {
      onTouchActivity();
    }
  }

  function updateRingPosition() {
    if (!stickRing || !overlayEl) return;
    const rect = overlayEl.getBoundingClientRect();
    const localX = stickOriginX - rect.left;
    const localY = stickOriginY - rect.top;
    stickRing.style.left = `${localX.toFixed(1)}px`;
    stickRing.style.top = `${localY.toFixed(1)}px`;
  }

  function updateKnobVisual() {
    if (stickRing) {
      stickRing.dataset.active = String(stickPointerId !== null);
    }
    if (!stickKnob) return;
    const dx = stickX * stickMaxRadius;
    const dy = stickY * stickMaxRadius;
    stickKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  }

  function resetStick() {
    stickPointerId = null;
    stickX = 0;
    stickY = 0;
    updateKnobVisual();
  }

  function resetAll() {
    resetStick();
    heldPointers.jump.clear();
    heldPointers.shoot.clear();
    heldPointers.dash.clear();
    heldPointers.super.clear();
    pendingJumpJust = false;
    pendingDashJust = false;
    pendingSuperJust = false;
    if (btnJump) btnJump.dataset.pressed = 'false';
    if (btnShoot) btnShoot.dataset.pressed = 'false';
    if (btnDash) btnDash.dataset.pressed = 'false';
    if (btnSuper) btnSuper.dataset.pressed = 'false';
  }

  function updateStickFromPoint(clientX, clientY) {
    let dx = clientX - stickOriginX;
    let dy = clientY - stickOriginY;
    let dist = Math.hypot(dx, dy);

    // Gentle floating tether: if finger drags far past ring edge, slide origin smoothly behind finger
    const maxTether = stickMaxRadius * FOLLOW_FACTOR;
    if (dist > maxTether && dist > 0.01) {
      const pull = dist - maxTether;
      stickOriginX += (dx / dist) * pull;
      stickOriginY += (dy / dist) * pull;
      dx = clientX - stickOriginX;
      dy = clientY - stickOriginY;
      dist = Math.hypot(dx, dy);
      updateRingPosition();
    }

    if (dist < 0.01) {
      stickX = 0;
      stickY = 0;
    } else {
      const clamped = Math.min(dist, stickMaxRadius);
      const norm = clamped / stickMaxRadius;
      if (norm < DEADZONE) {
        stickX = 0;
        stickY = 0;
      } else {
        const scaled = (norm - DEADZONE) / (1 - DEADZONE);
        stickX = (dx / dist) * scaled;
        stickY = (dy / dist) * scaled;
      }
    }
    updateKnobVisual();
  }

  function bindActionButton(el, key, onPressEdge) {
    if (!el) return;

    const release = (e) => {
      if (e && e.pointerId !== undefined) {
        heldPointers[key].delete(e.pointerId);
      } else {
        heldPointers[key].clear();
      }
      el.dataset.pressed = String(heldPointers[key].size > 0);
    };

    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') notifyTouchDetected();
      e.preventDefault();
      e.stopPropagation();
      if (typeof el.setPointerCapture === 'function') {
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }
      const wasEmpty = heldPointers[key].size === 0;
      heldPointers[key].add(e.pointerId);
      el.dataset.pressed = 'true';
      if (wasEmpty && onPressEdge) onPressEdge();
    });

    el.addEventListener('pointerup', (e) => {
      e.preventDefault();
      e.stopPropagation();
      release(e);
    });
    el.addEventListener('pointercancel', release);
    el.addEventListener('lostpointercapture', release);
  }

  function init(opts) {
    const o = opts || {};
    onTouchActivity = o.onTouchDetected || null;

    overlayEl = document.getElementById('touch-controls');
    stickSurface = document.getElementById('touch-stick-surface');
    stickRing = document.getElementById('touch-stick');
    stickKnob = document.getElementById('touch-stick-knob');
    moveHintEl = document.getElementById('touch-move-hint');
    btnJump = document.getElementById('touch-jump');
    btnShoot = document.getElementById('touch-shoot');
    btnDash = document.getElementById('touch-dash');
    btnSuper = document.getElementById('touch-super');

    // Full-screen floating joystick surface (underneath the action buttons)
    if (stickSurface) {
      stickSurface.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'touch') return;
        notifyTouchDetected();
        e.preventDefault();
        e.stopPropagation();
        if (stickPointerId !== null) return;

        stickPointerId = e.pointerId;
        if (typeof stickSurface.setPointerCapture === 'function') {
          try { stickSurface.setPointerCapture(e.pointerId); } catch (_) {}
        }

        // Compute dynamic radius from rendered ring width (falls back cleanly to MAX_STICK_RADIUS)
        if (stickRing) {
          const ringRect = stickRing.getBoundingClientRect();
          if (ringRect && ringRect.width > 10) {
            stickMaxRadius = Math.max(26, Math.min(MAX_STICK_RADIUS, ringRect.width * 0.38));
          }
        }

        // Anchor the floating joystick right where the finger touched down!
        stickOriginX = e.clientX;
        stickOriginY = e.clientY;
        stickX = 0;
        stickY = 0;
        updateRingPosition();
        updateKnobVisual();

        if (!hasDraggedOnce) {
          hasDraggedOnce = true;
          if (moveHintEl) moveHintEl.hidden = true;
        }
      });

      stickSurface.addEventListener('pointermove', (e) => {
        if (e.pointerId !== stickPointerId) return;
        e.preventDefault();
        updateStickFromPoint(e.clientX, e.clientY);
      });

      const endStick = (e) => {
        if (e.pointerId !== stickPointerId) return;
        e.preventDefault();
        resetStick();
      };
      stickSurface.addEventListener('pointerup', endStick);
      stickSurface.addEventListener('pointercancel', endStick);
      stickSurface.addEventListener('lostpointercapture', endStick);
    }

    bindActionButton(btnJump, 'jump', () => { pendingJumpJust = true; });
    bindActionButton(btnShoot, 'shoot', null);
    bindActionButton(btnDash, 'dash', () => { pendingDashJust = true; });
    bindActionButton(btnSuper, 'super', () => { pendingSuperJust = true; });

    // Prevent iPadOS / iOS Safari long-press blue text selection, magnifier loupe,
    // callout menus, and two-finger pinch zoom inside the game stage during multi-touch!
    const stageEl = overlayEl ? overlayEl.parentElement : null;
    const preventNativeTouchUI = (e) => {
      e.preventDefault();
      if (window.getSelection) {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) sel.removeAllRanges();
      }
    };
    if (stageEl) {
      stageEl.addEventListener('touchstart', preventNativeTouchUI, { passive: false });
      stageEl.addEventListener('touchmove', preventNativeTouchUI, { passive: false });
      stageEl.addEventListener('touchend', preventNativeTouchUI, { passive: false });
      stageEl.addEventListener('selectstart', preventNativeTouchUI);
      stageEl.addEventListener('contextmenu', preventNativeTouchUI);
      stageEl.addEventListener('gesturestart', preventNativeTouchUI, { passive: false });
      stageEl.addEventListener('gesturechange', preventNativeTouchUI, { passive: false });
    }
    document.addEventListener('selectstart', (e) => {
      if (active) preventNativeTouchUI(e);
    });

    // Detect touch anywhere on the page to auto-switch into touch mode.
    // Defer via setTimeout(0) so switching to touch layout (hiding quick-hint /
    // resizing .paper-stage) never shifts button coordinates mid-tap before
    // pointerdown/click resolves!
    let touchDetectScheduled = false;
    const scheduleTouchDetected = () => {
      if (active || touchDetectScheduled) return;
      touchDetectScheduled = true;
      window.setTimeout(() => {
        touchDetectScheduled = false;
        notifyTouchDetected();
      }, 0);
    };

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        scheduleTouchDetected();
      }
    }, { passive: true });

    window.addEventListener('touchstart', () => {
      scheduleTouchDetected();
    }, { passive: true });

    window.addEventListener('blur', resetAll);
  }

  function setEnabled(isTouchMode) {
    active = !!isTouchMode;
    if (!active) {
      resetAll();
    }
    syncOverlayVisibility();
  }

  function setGameplayVisible(isPlaying) {
    visible = !!isPlaying;
    if (!visible) {
      resetAll();
    }
    syncOverlayVisibility();
  }

  function syncOverlayVisibility() {
    if (!overlayEl) return;
    const show = active && visible;
    overlayEl.hidden = !show;
  }

  function setSuperReady(isReady) {
    if (!btnSuper) return;
    btnSuper.dataset.ready = String(!!isReady);
  }

  function poll() {
    if (!active) {
      pendingJumpJust = false;
      pendingDashJust = false;
      pendingSuperJust = false;
      return {
        active: false,
        moveX: 0,
        moveY: 0,
        jumpHeld: false,
        jumpJust: false,
        shootHeld: false,
        dashJust: false,
        superJust: false
      };
    }

    const res = {
      active: true,
      moveX: stickX,
      moveY: stickY,
      jumpHeld: heldPointers.jump.size > 0,
      jumpJust: pendingJumpJust,
      shootHeld: heldPointers.shoot.size > 0,
      dashJust: pendingDashJust,
      superJust: pendingSuperJust
    };

    pendingJumpJust = false;
    pendingDashJust = false;
    pendingSuperJust = false;
    return res;
  }

  FF.Touch = {
    init,
    setEnabled,
    setGameplayVisible,
    setSuperReady,
    resetAll,
    poll,
    isActive: () => active
  };
})(window.FlowerFury = window.FlowerFury || {});
