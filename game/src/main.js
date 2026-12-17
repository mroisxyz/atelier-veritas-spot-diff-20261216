// Main entry & deterministic animation loop for Atelier Veritas v4.

import { SoundEngine } from './audio.js';
import { TIMING } from './config.js';
import { bindControls } from './input.js';
import { HudController } from './hud.js';
import { PlateRenderer } from './renderer.js';
import {
  activateFocusWager,
  createGameState,
  getScene,
  inspectPoint,
  startEndless,
  startPlate,
  stepState,
  triggerHint,
} from './state.js';

const state = createGameState();
const audio = new SoundEngine();
const canvasA = document.getElementById('canvas-a');
const canvasB = document.getElementById('canvas-b');
const renderer = new PlateRenderer(canvasA, canvasB);

const handlers = {
  onInspect(x, y) {
    const res = inspectPoint(state, x, y);
    if (res.kind === 'hit') res.sealCompleted ? audio.playSeal() : audio.playFind(state.streak);
    else if (res.kind === 'win') audio.playWin();
    else if (res.kind === 'miss' || res.kind === 'lose') audio.playMiss();
    hud.sync(state);
  },
  onHint() {
    if (triggerHint(state)) { audio.playHint(); hud.sync(state); }
  },
  onWager() {
    if (activateFocusWager(state)) { audio.playSeal(); hud.sync(state); }
  },
  onToggleLoupe() {
    state.loupeActive = !state.loupeActive;
    if (state.loupeActive) state.cursor.active = true;
    hud.sync(state);
  },
  onToggleLedger() {
    state.ledgerOpen = !state.ledgerOpen;
    hud.sync(state);
  },
  onToggleAtlas() {
    state.atlasOpen = !state.atlasOpen;
    hud.sync(state);
  },
  onCloseAtlas() {
    state.atlasOpen = false;
    hud.sync(state);
  },
  onTogglePause() {
    if (state.atlasOpen) return;
    if (state.status === 'playing') state.status = 'paused';
    else if (state.status === 'paused') state.status = 'playing';
    hud.sync(state);
  },
  onToggleMute() {
    state.muted = !state.muted;
    audio.muted = state.muted;
    hud.sync(state);
  },
  onRestart() {
    startPlate(state, state.sceneIndex, { runKind: state.runKind });
    hud.sync(state);
  },
  onSelectPlate(idx) {
    startPlate(state, idx, { runKind: 'folio' });
    hud.sync(state);
  },
  onSelectMode(modeId) {
    state.modeId = modeId;
    startPlate(state, state.sceneIndex, { runKind: 'folio' });
    state.atlasOpen = true;
    hud.sync(state);
  },
  onStartDaily() {
    startPlate(state, 0, { runKind: 'daily' });
    hud.sync(state);
  },
  onStartEndless() {
    startEndless(state);
    hud.sync(state);
  },
  onNextPlate() {
    if (state.runKind === 'endless') {
      state.endlessStage += 1;
      const nextIdx = state.endlessOrder[(state.endlessStage - 1) % state.endlessOrder.length];
      startPlate(state, nextIdx, { runKind: 'endless' });
    } else {
      startPlate(state, state.sceneIndex + 1, { runKind: 'folio' });
    }
    hud.sync(state);
  },
};

const hud = new HudController(renderer, handlers);
const stepKeyboard = bindControls({ state, canvasA, canvasB, ...handlers });

// Deterministic initial state or optional ?shot= stage setup for QA capture
function applyInitialSetup() {
  const q = new URLSearchParams(window.location.search);
  const shot = q.get('shot');
  if (!shot) {
    startPlate(state, 4, { runKind: 'folio' });
    hud.sync(state);
    return;
  }

  state.dailyInfo = { iso: '2026-12-16', label: 'EDITION #2026-12-16', seed: 20261216 };

  if (shot === 'cover') {
    // Shot 1: Plate V — The Grand Alchemist's Hearth (5/12 FOUND, 7 subtle unfound, single burst on #5)
    startPlate(state, 4, { runKind: 'folio' });
    state.timeRemainingSec = 148;
    const diffs = getScene(state).differences;
    [0, 1, 2, 3].forEach((i, k) => {
      state.elapsedSec = 10 + k * 12;
      inspectPoint(state, diffs[i].x, diffs[i].y);
    });
    state.effects = [];
    state.elapsedSec = 58;
    inspectPoint(state, diffs[4].x, diffs[4].y);
    const lastFx = state.effects.find((f) => f.kind === 'burst');
    if (lastFx) lastFx.age = 0.22;
    state.cursor = { x: 266, y: 112, active: false, panel: 'left' };
  } else if (shot === 'urgency') {
    // Shot 2: Plate IX — Midnight Celestial Rotunda (14/17 FOUND, 00:16 LOW TIME crimson frame, Compass Hint #15, 3x Focus active!)
    startPlate(state, 8, { runKind: 'folio' });
    const diffs = getScene(state).differences;
    for (let i = 0; i < 14; i++) {
      state.elapsedSec = 8 + i * 9;
      if (i === 12) activateFocusWager(state);
      inspectPoint(state, diffs[i].x, diffs[i].y);
    }
    state.timeRemainingSec = 16;
    state.effects = [];
    triggerHint(state);
    state.cursor = { x: 374, y: 396, active: false, panel: 'left' };
  } else if (shot === 'loupe') {
    // Shot 3: Plate VI — Sunken Bathysphere Hall (7/12 FOUND, Crystal 2.5x Optical Loupe on Greek amphora, Ledger open)
    startPlate(state, 5, { runKind: 'folio' });
    state.timeRemainingSec = 112;
    const diffs = getScene(state).differences;
    [0, 1, 2, 3, 4, 6, 11].forEach((i, k) => {
      state.elapsedSec = 12 + k * 11;
      inspectPoint(state, diffs[i].x, diffs[i].y);
    });
    state.effects = [];
    state.loupeActive = true;
    state.loupeLabel = null;
    state.cursor = { x: 274, y: 304, active: true, panel: 'right' };
    state.ledgerOpen = true;
  } else if (shot === 'atlas') {
    // Shot 4: Escalating 3x3 Perspective Diorama Atlas (APPRENTICE 8 -> MASTER 17 = 108 diffs)
    startPlate(state, 4, { runKind: 'folio' });
    state.progress.plates = {
      'botanist-greenhouse': { bestScore: 2940, stars: 3, bestFound: 8, seals: 1 },
      'watchmaker-atelier':  { bestScore: 3680, stars: 3, bestFound: 9, seals: 1 },
      'harbor-lantern-cafe': { bestScore: 4120, stars: 3, bestFound: 10, seals: 1 },
      'alpine-express-car':  { bestScore: 4590, stars: 2, bestFound: 11, seals: 1 },
      'candlelit-apothecary': { bestScore: 5640, stars: 3, bestFound: 12, seals: 2 },
      'sunken-conservatory': { bestScore: 5280, stars: 2, bestFound: 12, seals: 1 },
    };
    state.progress.endlessBest = 16420;
    state.atlasOpen = true;
  }
  hud.sync(state);
  renderer.draw(state, 1200);
}

applyInitialSetup();

// Expose inspection hook for automated 90-diff pixel verification
window.__VERITAS__ = { state, renderer, startPlate, hud };

const isShotFreeze = new URLSearchParams(window.location.search).has('shot');
let lastTime = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (!isShotFreeze) {
    stepKeyboard(dt);
    const { tick, timeout } = stepState(state, dt);
    if (tick) audio.playTick();
    if (timeout) audio.playMiss();
    hud.sync(state);
    renderer.draw(state, now);
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
