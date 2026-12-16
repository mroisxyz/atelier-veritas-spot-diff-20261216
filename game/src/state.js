// Game state store, persistence, anomaly hit detection, streak scoring, and hint logic.

import { GAME_MODES, PLATE_HEIGHT, PLATE_WIDTH, SCORING, STORAGE_KEY, TIMING } from './config.js';

export function loadArchiveProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { chapters: {} };
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.chapters) return parsed;
  } catch {
    // Sandboxed iframes or disabled storage simply start with an empty in-memory ledger.
  }
  return { chapters: {} };
}

export function saveArchiveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore persistence refusal when running in restricted static contexts.
  }
}

export function createInitialState(scenes) {
  return {
    screen: 'atlas', // 'atlas' | 'playing' | 'paused' | 'report' | 'inspect'
    modeId: 'classic',
    scenes,
    sceneIndex: 1, // Default featured plate: Watchmaker's Atelier
    progress: loadArchiveProgress(),

    // Active round state
    foundIds: [],
    foundMeta: {}, // id -> { order, foundAtSec, animProgress }
    revealedMissedIds: [],
    score: 0,
    streak: 0,
    maxStreak: 0,
    mistakes: 0,
    hintsRemaining: 3,
    hintsUsed: 0,
    hintCooldown: 0,
    activeHint: null, // { diffId, x, y, radius, age, maxAge }
    timeRemaining: 165,
    timeTotal: 165,
    elapsedSec: 0,
    outcome: null, // 'cleared' | 'timeout' | null

    // Tactile visuals & inspection tools
    cursor: { x: PLATE_WIDTH * 0.5, y: PLATE_HEIGHT * 0.5, activePanel: null, visible: false, viaKeyboard: false },
    loupeActive: false,
    loupeRightClickHold: false,
    soundEnabled: true,
    particles: [],
    floatingTexts: [],
    missMarks: [],
    lastToast: {
      tone: 'neutral',
      badge: 'INSPECT',
      message: 'Compare Plate A and Plate B side by side. Click any anomaly on either plate.',
    },
    penaltyFlashTimer: 0,
    shakeTimer: 0,
    lastTickSecond: -1,
  };
}

export function startPlate(state, sceneIndex, modeId = state.modeId) {
  const scene = state.scenes[sceneIndex];
  const mode = GAME_MODES[modeId] || GAME_MODES.classic;
  const totalSec = Math.round(scene.baseTimeSec * mode.timeScale);

  state.screen = 'playing';
  state.modeId = mode.id;
  state.sceneIndex = sceneIndex;
  state.foundIds = [];
  state.foundMeta = {};
  state.revealedMissedIds = [];
  state.score = 0;
  state.streak = 0;
  state.maxStreak = 0;
  state.mistakes = 0;
  state.hintsRemaining = mode.hints;
  state.hintsUsed = 0;
  state.hintCooldown = 0;
  state.activeHint = null;
  state.timeTotal = totalSec;
  state.timeRemaining = totalSec;
  state.elapsedSec = 0;
  state.outcome = null;
  state.particles = [];
  state.floatingTexts = [];
  state.missMarks = [];
  state.penaltyFlashTimer = 0;
  state.shakeTimer = 0;
  state.lastTickSecond = -1;
  state.lastToast = {
    tone: 'neutral',
    badge: scene.plateCode,
    message: `Locate all ${scene.differences.length} subtle anomalies across Plate A and Plate B.`,
  };
}

export function getActiveScene(state) {
  return state.scenes[state.sceneIndex];
}

export function getActiveMode(state) {
  return GAME_MODES[state.modeId] || GAME_MODES.classic;
}

export function getAccuracyPercent(state) {
  const totalClicks = state.foundIds.length + state.mistakes;
  if (totalClicks === 0) return 100;
  return Math.round((state.foundIds.length / totalClicks) * 100);
}

export function evaluateInspectionClick(state, x, y, panelSide) {
  if (state.screen !== 'playing') return { kind: 'ignored' };
  const scene = getActiveScene(state);
  const mode = getActiveMode(state);

  let matched = null;
  let bestDist = Infinity;

  for (const diff of scene.differences) {
    if (state.foundIds.includes(diff.id)) continue;
    const dx = x - diff.x;
    const dy = y - diff.y;
    const dist = Math.hypot(dx, dy);
    const hitRadius = Math.max(24, diff.r + 7);
    if (dist <= hitRadius && dist < bestDist) {
      bestDist = dist;
      matched = diff;
    }
  }

  if (matched) {
    state.foundIds.push(matched.id);
    state.streak += 1;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    const order = state.foundIds.length;
    state.foundMeta[matched.id] = { order, foundAtSec: state.elapsedSec, animProgress: 0 };

    const streakTier = Math.min(state.streak, SCORING.maxStreakMultiplier);
    const earned = Math.round((SCORING.baseFindPoints + (streakTier - 1) * SCORING.streakStepBonus) * mode.scoreMultiplier);
    state.score += earned;

    if (state.activeHint && state.activeHint.diffId === matched.id) {
      state.activeHint = null;
    }

    spawnFindEffects(state, matched.x, matched.y, earned, state.streak);

    const remaining = scene.differences.length - state.foundIds.length;
    state.lastToast = {
      tone: 'success',
      badge: `FOUND #${order}`,
      message: `${matched.label} (+${earned} pts${state.streak > 1 ? ` · ×${state.streak} streak` : ''})${remaining > 0 ? ` — ${remaining} remaining` : ' — Plate complete!'}`,
    };

    if (remaining === 0) {
      finalizePlate(state, 'cleared');
      return { kind: 'cleared', diff: matched, earned, streak: state.streak };
    }
    return { kind: 'found', diff: matched, earned, streak: state.streak };
  }

  // Check if clicking an already-found spot (ignore gently without penalizing!)
  for (const diff of scene.differences) {
    if (!state.foundIds.includes(diff.id)) continue;
    if (Math.hypot(x - diff.x, y - diff.y) <= Math.max(22, diff.r + 4)) {
      state.lastToast = {
        tone: 'neutral',
        badge: 'CATALOGUED',
        message: `Already marked: ${diff.label}.`,
      };
      return { kind: 'already_found', diff };
    }
  }

  // Genuine misclick
  state.mistakes += 1;
  state.streak = 0;
  state.shakeTimer = 0.25;
  state.missMarks.push({ x, y, panelSide, age: 0, maxAge: 1.05 });

  if (mode.timed && mode.misclickPenaltySec > 0) {
    state.timeRemaining = Math.max(0, state.timeRemaining - mode.misclickPenaltySec);
    state.penaltyFlashTimer = 0.55;
    state.floatingTexts.push({
      x,
      y: y - 10,
      text: `-${mode.misclickPenaltySec}s`,
      color: '#ff7a6e',
      age: 0,
      maxAge: 1.05,
    });
  } else {
    state.floatingTexts.push({
      x,
      y: y - 10,
      text: 'NO ANOMALY',
      color: '#ff9c94',
      age: 0,
      maxAge: 0.9,
    });
  }

  state.lastToast = {
    tone: 'error',
    badge: 'MISS',
    message: mode.timed && mode.misclickPenaltySec > 0
      ? `No anomaly there — streak reset & -${mode.misclickPenaltySec}s clock penalty.`
      : 'No anomaly at that spot — streak reset.',
  };

  if (mode.timed && state.timeRemaining <= 0) {
    finalizePlate(state, 'timeout');
    return { kind: 'timeout' };
  }
  return { kind: 'miss' };
}

export function triggerCompassHint(state) {
  if (state.screen !== 'playing') return { ok: false, reason: 'inactive' };
  if (state.hintsRemaining <= 0) {
    state.lastToast = { tone: 'error', badge: 'NO HINTS', message: 'All compass hints for this plate have been used.' };
    return { ok: false, reason: 'empty' };
  }
  if (state.hintCooldown > 0) {
    state.lastToast = { tone: 'neutral', badge: 'RECHARGING', message: `Compass recalibrating (${Math.ceil(state.hintCooldown)}s left).` };
    return { ok: false, reason: 'cooldown' };
  }
  if (state.activeHint) {
    state.lastToast = { tone: 'hint', badge: 'ACTIVE HINT', message: 'A compass beacon is already guiding you on the plate.' };
    return { ok: false, reason: 'already_active' };
  }

  const scene = getActiveScene(state);
  const mode = getActiveMode(state);
  const unfound = scene.differences.filter((d) => !state.foundIds.includes(d.id));
  if (unfound.length === 0) return { ok: false, reason: 'complete' };

  const target = unfound[0];
  // Behaving hint: softly offset search zone so player still gets the delight of spotting the exact detail!
  const angle = ((target.x * 13 + target.y * 7) % 360) * (Math.PI / 180);
  const offsetDist = 14;
  const cx = Math.max(54, Math.min(PLATE_WIDTH - 54, target.x + Math.cos(angle) * offsetDist));
  const cy = Math.max(54, Math.min(PLATE_HEIGHT - 54, target.y + Math.sin(angle) * offsetDist));

  state.hintsRemaining -= 1;
  state.hintsUsed += 1;
  state.hintCooldown = mode.hintCooldownSec;
  state.activeHint = {
    diffId: target.id,
    x: cx,
    y: cy,
    radius: Math.max(46, target.r + 22),
    age: 0,
    maxAge: TIMING.hintDurationSec,
  };
  state.lastToast = {
    tone: 'hint',
    badge: 'COMPASS HINT',
    message: `Inspect inside the golden compass ring — look closely at ${target.regionHint}.`,
  };
  return { ok: true, target };
}

export function spawnFindEffects(state, x, y, earned, streak) {
  const count = 18;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (i % 2) * 0.14;
    const speed = 36 + (i % 4) * 24;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2.2 + (i % 3) * 1.1,
      color: i % 3 === 0 ? '#f7dc94' : '#58e2a0',
      age: 0,
      maxAge: 0.65 + (i % 3) * 0.14,
    });
  }
  state.floatingTexts.push({
    x,
    y: y - 16,
    text: streak > 1 ? `+${earned}  ×${streak}` : `+${earned}`,
    color: '#9af7ca',
    age: 0,
    maxAge: 1.25,
  });
}

export function computeStarRating(state) {
  if (state.outcome !== 'cleared') return 0;
  const accuracy = getAccuracyPercent(state);
  const mode = getActiveMode(state);
  const timeRatio = mode.timed ? state.timeRemaining / Math.max(1, state.timeTotal) : 1;

  if (accuracy >= 85 && state.hintsUsed <= 1 && timeRatio >= 0.28) return 3;
  if (accuracy >= 65 && timeRatio >= 0.1) return 2;
  return 1;
}

export function finalizePlate(state, outcome) {
  const scene = getActiveScene(state);
  const mode = getActiveMode(state);
  state.outcome = outcome;
  state.activeHint = null;

  if (outcome === 'cleared') {
    const timeBonus = mode.timed ? Math.round(state.timeRemaining * SCORING.timeBonusPerSecond * mode.scoreMultiplier) : 0;
    const accuracyBonus = state.mistakes === 0 ? Math.round(SCORING.perfectAccuracyBonus * mode.scoreMultiplier) : 0;
    const noHintBonus = state.hintsUsed === 0 ? Math.round(SCORING.noHintBonus * mode.scoreMultiplier) : 0;
    state.score += timeBonus + accuracyBonus + noHintBonus;
    state.revealedMissedIds = [];

    const stars = computeStarRating(state);
    const prev = state.progress.chapters[scene.id] || { stars: 0, bestScore: 0, foundCount: 0 };
    state.progress.chapters[scene.id] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore, state.score),
      foundCount: scene.differences.length,
    };
    saveArchiveProgress(state.progress);
  } else {
    state.revealedMissedIds = scene.differences
      .filter((d) => !state.foundIds.includes(d.id))
      .map((d) => d.id);
    const prev = state.progress.chapters[scene.id] || { stars: 0, bestScore: 0, foundCount: 0 };
    state.progress.chapters[scene.id] = {
      stars: prev.stars,
      bestScore: Math.max(prev.bestScore, state.score),
      foundCount: Math.max(prev.foundCount, state.foundIds.length),
    };
    saveArchiveProgress(state.progress);
  }

  state.screen = 'report';
}

export function stepSimulation(state, dt, audio) {
  const clampedDt = Math.min(0.1, Math.max(0, dt));

  // Animate markers, particles, floating labels, miss marks even in inspect/report
  for (const id of Object.keys(state.foundMeta)) {
    const meta = state.foundMeta[id];
    if (meta.animProgress < 1) {
      meta.animProgress = Math.min(1, meta.animProgress + clampedDt * 2.8);
    }
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.age += clampedDt;
    p.x += p.vx * clampedDt;
    p.y += p.vy * clampedDt;
    p.vx *= 0.94;
    p.vy *= 0.94;
    if (p.age >= p.maxAge) state.particles.splice(i, 1);
  }

  for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
    const ft = state.floatingTexts[i];
    ft.age += clampedDt;
    ft.y -= 28 * clampedDt;
    if (ft.age >= ft.maxAge) state.floatingTexts.splice(i, 1);
  }

  for (let i = state.missMarks.length - 1; i >= 0; i--) {
    const m = state.missMarks[i];
    m.age += clampedDt;
    if (m.age >= m.maxAge) state.missMarks.splice(i, 1);
  }

  if (state.penaltyFlashTimer > 0) state.penaltyFlashTimer = Math.max(0, state.penaltyFlashTimer - clampedDt);
  if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - clampedDt);

  if (state.screen !== 'playing') return;

  state.elapsedSec += clampedDt;

  if (state.hintCooldown > 0) {
    state.hintCooldown = Math.max(0, state.hintCooldown - clampedDt);
  }

  if (state.activeHint) {
    state.activeHint.age += clampedDt;
    if (state.activeHint.age >= state.activeHint.maxAge) {
      state.activeHint = null;
    }
  }

  const mode = getActiveMode(state);
  if (mode.timed) {
    state.timeRemaining = Math.max(0, state.timeRemaining - clampedDt);
    const wholeSec = Math.ceil(state.timeRemaining);
    if (wholeSec <= TIMING.urgentThresholdSec && wholeSec > 0 && wholeSec !== state.lastTickSecond) {
      state.lastTickSecond = wholeSec;
      if (audio) audio.playUrgentTick(wholeSec <= 10);
    }
    if (state.timeRemaining <= 0) {
      if (audio) audio.playTimeout();
      finalizePlate(state, 'timeout');
    }
  }
}
