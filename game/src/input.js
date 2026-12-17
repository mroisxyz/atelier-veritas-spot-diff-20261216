// Unified Mouse + Keyboard controller (WASD/Arrows + Shift precision, Space/Enter inspect, Z/Right-click Loupe, H Hint, W Focus, C Ledger).

import { SCENE_H, SCENE_W } from './config.js';

export function bindControls({ state, canvasA, canvasB, onInspect, onHint, onWager, onToggleLoupe, onToggleLedger, onToggleAtlas, onTogglePause, onToggleMute, onRestart, onSelectPlate }) {
  const held = new Set();

  function toSceneCoords(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * SCENE_W;
    const y = ((clientY - rect.top) / rect.height) * SCENE_H;
    return { x: Math.max(0, Math.min(SCENE_W, x)), y: Math.max(0, Math.min(SCENE_H, y)) };
  }

  for (const [canvas, panel] of [[canvasA, 'left'], [canvasB, 'right']]) {
    canvas.addEventListener('pointermove', (e) => {
      const pt = toSceneCoords(canvas, e.clientX, e.clientY);
      state.cursor = { x: pt.x, y: pt.y, active: true, panel };
    });
    canvas.addEventListener('pointerleave', () => {
      if (!state.loupeActive) state.cursor.active = false;
    });
    canvas.addEventListener('pointerdown', (e) => {
      const pt = toSceneCoords(canvas, e.clientX, e.clientY);
      state.cursor = { x: pt.x, y: pt.y, active: true, panel };
      if (e.button === 2) {
        state.loupeActive = true;
        return;
      }
      if (e.button === 0) onInspect(pt.x, pt.y);
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  window.addEventListener('pointerup', (e) => {
    if (e.button === 2) state.loupeActive = false;
  });

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    held.add(k);

    if (k === ' ' || k === 'enter') {
      if (state.status === 'playing' && !state.atlasOpen) {
        state.cursor.active = true;
        onInspect(state.cursor.x, state.cursor.y);
      }
      return;
    }
    if (k === 'z') onToggleLoupe();
    else if (k === 'b') { state.blinkActive = !state.blinkActive; if (state.blinkActive) { state.loupeActive = true; state.cursor.active = true; } }
    else if (k === 'h') onHint();
    else if (k === 'f') onWager();
    else if (k === 'c') onToggleLedger();
    else if (k === 'escape') onToggleAtlas();
    else if (k === 'p') onTogglePause();
    else if (k === 'm') onToggleMute();
    else if (k === 'r') onRestart();
    else if (k === '[') onSelectPlate(state.sceneIndex - 1);
    else if (k === ']') onSelectPlate(state.sceneIndex + 1);
    else if (k >= '1' && k <= '9') onSelectPlate(Number(k) - 1);
  });

  window.addEventListener('keyup', (e) => held.delete(e.key.toLowerCase()));

  return function stepKeyboard(dt) {
    if (state.status !== 'playing' || state.atlasOpen) return;
    let dx = 0;
    let dy = 0;
    if (held.has('arrowleft') || held.has('a')) dx -= 1;
    if (held.has('arrowright') || held.has('d')) dx += 1;
    if (held.has('arrowup') || held.has('w')) dy -= 1;
    if (held.has('arrowdown') || held.has('s')) dy += 1;
    if (!dx && !dy) return;
    const speed = held.has('shift') ? 110 : 280;
    const norm = dx && dy ? 0.7071 : 1;
    state.cursor.active = true;
    state.cursor.x = Math.max(8, Math.min(SCENE_W - 8, state.cursor.x + dx * norm * speed * dt));
    state.cursor.y = Math.max(8, Math.min(SCENE_H - 8, state.cursor.y + dy * norm * speed * dt));
  };
}
