// Mouse, synchronized dual-panel coordinate mapping, right-click loupe, and full keyboard controls.

import { PLATE_HEIGHT, PLATE_WIDTH, TIMING } from './config.js';

export function attachInputControllers({ state, leftCanvas, rightCanvas, callbacks }) {
  const heldKeys = new Set();

  function canvasCoordsFromEvent(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    const sx = PLATE_WIDTH / Math.max(1, rect.width);
    const sy = PLATE_HEIGHT / Math.max(1, rect.height);
    const x = Math.max(0, Math.min(PLATE_WIDTH, (event.clientX - rect.left) * sx));
    const y = Math.max(0, Math.min(PLATE_HEIGHT, (event.clientY - rect.top) * sy));
    return { x, y };
  }

  function bindCanvas(canvas, side) {
    canvas.addEventListener('mousemove', (e) => {
      if (state.screen !== 'playing') return;
      const pt = canvasCoordsFromEvent(canvas, e);
      state.cursor.x = pt.x;
      state.cursor.y = pt.y;
      state.cursor.activePanel = side;
      state.cursor.visible = true;
      state.cursor.viaKeyboard = false;
    });

    canvas.addEventListener('mouseleave', () => {
      if (!state.cursor.viaKeyboard) {
        state.cursor.visible = false;
        state.cursor.activePanel = null;
      }
      state.loupeRightClickHold = false;
    });

    canvas.addEventListener('mousedown', (e) => {
      if (state.screen !== 'playing') return;
      if (e.button === 2) {
        state.loupeRightClickHold = true;
        return;
      }
      if (e.button !== 0) return;
      const pt = canvasCoordsFromEvent(canvas, e);
      state.cursor.x = pt.x;
      state.cursor.y = pt.y;
      state.cursor.activePanel = side;
      state.cursor.visible = true;
      callbacks.onInspect(pt.x, pt.y, side);
    });

    canvas.addEventListener('mouseup', (e) => {
      if (e.button === 2) {
        state.loupeRightClickHold = false;
      }
    });

    canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  }

  bindCanvas(leftCanvas, 'left');
  bindCanvas(rightCanvas, 'right');

  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      if (state.screen === 'playing') e.preventDefault();
    }

    heldKeys.add(key);

    if (state.screen === 'atlas') {
      if (key >= '1' && key <= '6') {
        callbacks.onSelectPlate(Number(key) - 1);
      } else if (key === 'enter' || key === ' ') {
        e.preventDefault();
        callbacks.onStartFeatured();
      }
      return;
    }

    if (key === 'h' && state.screen === 'playing') {
      callbacks.onHint();
    } else if (key === 'z' && state.screen === 'playing') {
      callbacks.onToggleLoupe();
    } else if (key === 'm') {
      callbacks.onToggleSound();
    } else if (key === 'p' && (state.screen === 'playing' || state.screen === 'paused')) {
      callbacks.onTogglePause();
    } else if (key === 'r' && (state.screen === 'playing' || state.screen === 'paused' || state.screen === 'report')) {
      callbacks.onRestart();
    } else if (key === 'escape') {
      if (state.screen === 'playing') callbacks.onTogglePause();
      else if (state.screen === 'paused') callbacks.onTogglePause();
      else if (state.screen === 'inspect') callbacks.onShowReport();
    } else if ((key === ' ' || key === 'enter') && state.screen === 'playing') {
      if (!state.cursor.visible) {
        state.cursor.visible = true;
        state.cursor.activePanel = 'right';
      }
      callbacks.onInspect(state.cursor.x, state.cursor.y, state.cursor.activePanel || 'right');
    }
  });

  window.addEventListener('keyup', (e) => {
    heldKeys.delete(e.key.toLowerCase());
  });

  window.addEventListener('blur', () => {
    heldKeys.clear();
    state.loupeRightClickHold = false;
  });

  return {
    updateKeyboardCursor(dt) {
      if (state.screen !== 'playing') return;
      let dx = 0;
      let dy = 0;
      if (heldKeys.has('arrowleft') || heldKeys.has('a')) dx -= 1;
      if (heldKeys.has('arrowright') || heldKeys.has('d')) dx += 1;
      if (heldKeys.has('arrowup') || heldKeys.has('w')) dy -= 1;
      if (heldKeys.has('arrowdown') || heldKeys.has('s')) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        const speed = TIMING.keyboardSpeedPxPerSec * (heldKeys.has('shift') ? TIMING.keyboardSlowRatio : 1);
        state.cursor.x = Math.max(8, Math.min(PLATE_WIDTH - 8, state.cursor.x + (dx / len) * speed * dt));
        state.cursor.y = Math.max(8, Math.min(PLATE_HEIGHT - 8, state.cursor.y + (dy / len) * speed * dt));
        state.cursor.visible = true;
        state.cursor.viaKeyboard = true;
        if (!state.cursor.activePanel) state.cursor.activePanel = 'right';
      }
    },
  };
}
