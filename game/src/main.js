// Application bootstrap, animation loop, scene orchestration, and deterministic inspection state hooks.

import { AtelierAudio } from './audio.js';
import { createHudController } from './hud.js';
import { attachInputControllers } from './input.js';
import { DualPlateRenderer } from './renderer.js';
import { SCENES } from './scenes/index.js';
import {
  createInitialState,
  evaluateInspectionClick,
  finalizePlate,
  getActiveScene,
  startPlate,
  stepSimulation,
  triggerCompassHint,
} from './state.js';

function initAtelierVeritas() {
  const leftCanvas = document.getElementById('canvas-left');
  const rightCanvas = document.getElementById('canvas-right');

  const state = createInitialState(SCENES);
  const audio = new AtelierAudio();
  const renderer = new DualPlateRenderer(leftCanvas, rightCanvas);

  const callbacks = {
    onSelectPlate(index) {
      startPlate(state, index, state.modeId);
      hud.sync(state);
    },
    onStartFeatured() {
      startPlate(state, state.sceneIndex, state.modeId);
      hud.sync(state);
    },
    onSelectMode(modeId) {
      state.modeId = modeId;
      hud.renderAtlasCards(state);
      hud.sync(state);
    },
    onOpenAtlas() {
      state.screen = 'atlas';
      state.loupeActive = false;
      hud.renderAtlasCards(state);
      hud.sync(state);
    },
    onInspect(x, y, side) {
      const result = evaluateInspectionClick(state, x, y, side);
      if (result.kind === 'found') audio.playFind(result.streak);
      else if (result.kind === 'cleared') audio.playClearFanfare();
      else if (result.kind === 'miss') audio.playMiss();
      else if (result.kind === 'timeout') audio.playTimeout();
      hud.sync(state);
    },
    onHint() {
      const res = triggerCompassHint(state);
      if (res.ok) audio.playHint();
      hud.sync(state);
    },
    onToggleLoupe() {
      state.loupeActive = !state.loupeActive;
      hud.sync(state);
    },
    onToggleSound() {
      state.soundEnabled = !state.soundEnabled;
      audio.setEnabled(state.soundEnabled);
      hud.sync(state);
    },
    onTogglePause() {
      if (state.screen === 'playing') state.screen = 'paused';
      else if (state.screen === 'paused') state.screen = 'playing';
      hud.sync(state);
    },
    onRestart() {
      startPlate(state, state.sceneIndex, state.modeId);
      hud.sync(state);
    },
    onNextPlate() {
      const next = (state.sceneIndex + 1) % state.scenes.length;
      startPlate(state, next, state.modeId);
      hud.sync(state);
    },
    onInspectBoard() {
      state.screen = 'inspect';
      hud.sync(state);
    },
    onShowReport() {
      state.screen = 'report';
      hud.sync(state);
    },
  };

  const hud = createHudController(renderer, callbacks);
  const input = attachInputControllers({ state, leftCanvas, rightCanvas, callbacks });

  // Apply optional URL preview parameters for QA & deterministic screenshot verification
  applyPreviewParams(state, hud);

  if (state.screen === 'atlas') {
    hud.renderAtlasCards(state);
  }
  hud.sync(state);

  // Expose minimal read/QA handle for automated testing
  window.__ATELIER_VERITAS__ = { state, scenes: SCENES, startPlate: callbacks.onSelectPlate };

  let lastTs = performance.now();
  function frame(now) {
    const dt = (now - lastTs) / 1000;
    lastTs = now;

    input.updateKeyboardCursor(dt);
    stepSimulation(state, dt, audio);
    renderer.render(state, now / 1000);
    hud.sync(state);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function applyPreviewParams(state, hud) {
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  if (!view) return;

  if (view === 'atlas') {
    // Show sample earned progress in atlas preview if requested
    const demoStars = params.get('demoProgress') === '1';
    if (demoStars) {
      state.progress.chapters['greenhouse'] = { stars: 3, bestScore: 2680, foundCount: 6 };
      state.progress.chapters['watchmaker'] = { stars: 3, bestScore: 3420, foundCount: 8 };
      state.progress.chapters['harbor-cafe'] = { stars: 2, bestScore: 2890, foundCount: 9 };
    }
    state.screen = 'atlas';
    hud.renderAtlasCards(state);
    return;
  }

  const plateIdx = Math.max(0, Math.min(SCENES.length - 1, Number(params.get('plate') ?? 1)));
  const modeId = params.get('mode') || 'classic';
  startPlate(state, plateIdx, modeId);

  const scene = getActiveScene(state);
  const foundCount = Math.max(0, Math.min(scene.differences.length, Number(params.get('found') ?? 0)));
  for (let i = 0; i < foundCount; i++) {
    const d = scene.differences[i];
    evaluateInspectionClick(state, d.x, d.y, 'right');
    state.foundMeta[d.id].animProgress = 1;
  }
  state.particles = [];
  state.floatingTexts = [];

  if (params.has('time')) {
    state.timeRemaining = Math.max(1, Number(params.get('time')));
  }
  if (params.get('hint') === '1') {
    triggerCompassHint(state);
    if (state.activeHint) state.activeHint.age = 1.4;
  }
  if (params.get('loupe') === '1') {
    const target = scene.differences[foundCount] || scene.differences[0];
    state.loupeActive = true;
    state.cursor.x = target.x;
    state.cursor.y = target.y;
    state.cursor.activePanel = 'right';
    state.cursor.visible = true;
  } else if (params.get('cursor') === '1') {
    const target = scene.differences[foundCount] || scene.differences[0];
    state.cursor.x = target.x;
    state.cursor.y = target.y;
    state.cursor.activePanel = 'right';
    state.cursor.visible = true;
  }

  if (view === 'report') {
    for (const d of scene.differences) {
      if (!state.foundIds.includes(d.id)) {
        state.foundIds.push(d.id);
        state.foundMeta[d.id] = { order: state.foundIds.length, foundAtSec: 64, animProgress: 1 };
      }
    }
    state.streak = Math.min(scene.differences.length, 6);
    state.maxStreak = state.streak;
    state.score = 2240;
    state.timeRemaining = Number(params.get('time') ?? 74);
    finalizePlate(state, 'cleared');
  }
}

initAtelierVeritas();
