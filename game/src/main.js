// Application bootstrap, 60fps loop, mode routing, Daily/Endless orchestration, and deterministic ?shot= QA hooks.

import { AtelierAudio } from './audio.js';
import { PROOF_TYPES } from './config.js';
import { createHudController } from './hud.js';
import { attachInputControllers } from './input.js';
import { DualPlateRenderer } from './renderer.js';
import { SCENES } from './scenes/index.js';
import {
  activateVeritasSeal,
  createInitialState,
  evaluateInspectionClick,
  finalizeFolio,
  getActiveDifferences,
  launchEndlessStage,
  startDailyProofCase,
  startEndlessRemix,
  startFolio,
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
      startFolio(state, index, { modeId: state.modeId, runKind: 'folio' });
      hud.sync(state);
    },
    onStepPlate(delta) {
      const next = (state.sceneIndex + delta + state.scenes.length) % state.scenes.length;
      startFolio(state, next, { modeId: state.modeId, runKind: 'folio' });
      hud.sync(state);
    },
    onStartFeatured() {
      startFolio(state, state.sceneIndex, { modeId: state.modeId, runKind: 'folio' });
      hud.sync(state);
    },
    onStartDaily() {
      startDailyProofCase(state);
      hud.sync(state);
    },
    onStartEndless() {
      startEndlessRemix(state);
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
      state.ledgerExpanded = false;
      hud.renderAtlasCards(state);
      hud.sync(state);
    },
    onInspect(x, y, side) {
      const res = evaluateInspectionClick(state, x, y, side);
      if (res.kind === 'cleared') audio.playClearFanfare();
      else if (res.sealStamped) audio.playSealComplete();
      else if (res.kind === 'found') audio.playFind(res.streak, res.wagered);
      else if (res.kind === 'miss' || res.kind === 'rejected') audio.playMiss(res.crackedSeal);
      else if (res.kind === 'timeout') audio.playTimeout();
      hud.sync(state);
    },
    onActivateSeal() {
      const res = activateVeritasSeal(state);
      if (res.ok) audio.playWaxStamp();
      hud.sync(state);
    },
    onHint() {
      const res = triggerCompassHint(state);
      if (res.ok) audio.playHint();
      hud.sync(state);
    },
    onToggleLoupe() {
      state.loupeActive = !state.loupeActive;
      audio.playLensToggle();
      hud.sync(state);
    },
    onToggleInkProof() {
      state.inkProofMode = !state.inkProofMode;
      if (state.inkProofMode && !state.loupeActive) state.loupeActive = true;
      audio.playLensToggle();
      hud.sync(state);
    },
    onToggleLedger() {
      state.ledgerExpanded = !state.ledgerExpanded;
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
      if (state.runKind === 'daily') startDailyProofCase(state, state.dailyEdition);
      else if (state.runKind === 'endless') startEndlessRemix(state);
      else startFolio(state, state.sceneIndex, { modeId: state.modeId, runKind: 'folio' });
      hud.sync(state);
    },
    onNextPlate() {
      if (state.runKind === 'endless' && state.outcome === 'cleared') {
        state.endlessStage += 1;
        launchEndlessStage(state);
      } else {
        const next = (state.sceneIndex + 1) % state.scenes.length;
        startFolio(state, next, { modeId: state.modeId, runKind: 'folio' });
      }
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

  const isShotMode = applyShotPreview(state, hud);

  if (state.screen === 'atlas') hud.renderAtlasCards(state);
  hud.sync(state);

  window.__ATELIER_VERITAS__ = { state, scenes: SCENES, callbacks };

  let lastTs = performance.now();
  function frame(now) {
    const dt = isShotMode ? 0 : (now - lastTs) / 1000;
    lastTs = now;

    input.updateKeyboardCursor(dt);
    stepSimulation(state, dt, audio);
    renderer.render(state, isShotMode ? 2.4 : now / 1000);
    hud.sync(state);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Deterministic ?shot= staging for reproducible visual QA & screenshots (fixed calendar seed 2026-12-16)
function applyShotPreview(state, hud) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;

  state.dailyEdition = '2026-12-16';

  if (shot === 'atlas') {
    const demo = [
      ['greenhouse', 3, 3840, 12, 1],
      ['watchmaker', 3, 4620, 12, 2],
      ['harbor-cafe', 3, 4210, 12, 1],
      ['conservatory', 2, 3590, 12, 1],
      ['lighthouse', 3, 4890, 12, 2],
      ['kyoto-printshop', 3, 5120, 12, 2],
    ];
    for (const [id, stars, bestScore, foundCount, seals] of demo) {
      state.progress.chapters[id] = { stars, bestScore, foundCount, seals };
    }
    state.progress.endlessBest = 14850;
    state.screen = 'atlas';
    state.sceneIndex = 0;
    hud.renderAtlasCards(state);
    return true;
  }

  const plateIdx = Math.max(0, Math.min(SCENES.length - 1, Number(params.get('plate') ?? 0)));
  const modeId = params.get('mode') || 'press';
  startFolio(state, plateIdx, { modeId, runKind: 'folio' });

  const diffs = getActiveDifferences(state);
  const foundCount = Math.max(0, Math.min(diffs.length, Number(params.get('found') ?? 4)));
  const wagerStartAt = params.has('wagerAt') ? Number(params.get('wagerAt')) : -1;

  for (let i = 0; i < foundCount; i++) {
    state.elapsedSec = 9 + i * 11;
    if (i === wagerStartAt) activateVeritasSeal(state);
    const d = diffs[i];
    evaluateInspectionClick(state, d.x, d.y, 'right');
    state.foundMeta[d.id].animProgress = 1;
  }

  if (params.get('wager') === '1' && !state.wagerActive) {
    activateVeritasSeal(state);
  }

  if (params.get('burst') === '1' && foundCount > 0) {
    const lastD = diffs[foundCount - 1];
    const lastEntry = state.foundLog[state.foundLog.length - 1];
    state.particles = [];
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18 + 0.12;
      const dist = 22 + (i % 3) * 11;
      state.particles.push({
        x: lastD.x + Math.cos(a) * dist,
        y: lastD.y + Math.sin(a) * dist,
        vx: 0,
        vy: 0,
        size: 2.6 + (i % 3) * 1.1,
        color: i % 2 === 0 ? '#ffd76e' : '#ff6a5c',
        age: 0.14,
        maxAge: 0.85,
      });
    }
    state.floatingTexts = [
      {
        x: lastD.x,
        y: lastD.y - 32,
        text: `+${lastEntry ? lastEntry.pts : 285}  ×${state.streak}`,
        color: '#ffe48f',
        age: 0.12,
        maxAge: 1.35,
      },
    ];
  } else {
    state.particles = [];
    state.floatingTexts = [];
  }

  if (params.has('time')) {
    state.timeRemaining = Math.max(1, Number(params.get('time')));
  }

  if (params.get('hint') === '1') {
    const hintIdx = params.has('hintIdx') ? Number(params.get('hintIdx')) : foundCount;
    const hTarget = diffs[hintIdx] || diffs[foundCount];
    if (hTarget) {
      state.hintsRemaining = Math.max(1, state.hintsRemaining - 1);
      state.activeHint = {
        diffId: hTarget.id,
        x: hTarget.x + 12,
        y: hTarget.y - 10,
        radius: Math.max(46, hTarget.r + 22),
        age: 1.8,
        maxAge: 9.5,
      };
    }
  }

  if (params.get('loupe') === '1') {
    const loupeIdx = params.has('loupeIdx') ? Number(params.get('loupeIdx')) : foundCount;
    const target = diffs[loupeIdx] || diffs[0];
    state.loupeActive = true;
    state.inkProofMode = params.get('inkproof') === '1';
    state.cursor.x = target.x;
    state.cursor.y = target.y;
    state.cursor.activePanel = 'right';
    state.cursor.visible = true;
    if (state.inkProofMode) {
      const pt = PROOF_TYPES[target.type] || PROOF_TYPES.type;
      state.loupeCallout = `${pt.short} · ${target.label}`;
    }
  }

  if (params.get('ledger') === '1') {
    state.ledgerExpanded = true;
  }

  if (shot === 'report') {
    for (const d of diffs) {
      if (!state.foundIds.includes(d.id)) {
        state.elapsedSec += 10;
        evaluateInspectionClick(state, d.x, d.y, 'right');
        state.foundMeta[d.id].animProgress = 1;
      }
    }
    finalizeFolio(state, 'cleared');
  }

  return true;
}

initAtelierVeritas();
