// Game state store — 3 modes, Daily Proof Case, Endless Remix, 3x Veritas Seal Wager, and Verification Ledger.

import {
  deterministicShuffle,
  GAME_MODES,
  getCalendarDateString,
  hashString,
  PLATE_HEIGHT,
  PLATE_WIDTH,
  PROOF_TYPES,
  SCORING,
  STORAGE_KEY,
  TIMING,
} from './config.js';

export function loadFolioProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { chapters: {}, dailyBest: {}, endlessBest: 0 };
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.chapters) return parsed;
  } catch {
    // Ignore storage restriction in sandboxed environments
  }
  return { chapters: {}, dailyBest: {}, endlessBest: 0 };
}

export function saveFolioProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage refusal
  }
}

export function createInitialState(scenes) {
  return {
    screen: 'atlas', // 'atlas' | 'playing' | 'paused' | 'report' | 'inspect'
    modeId: 'press',
    runKind: 'folio', // 'folio' | 'daily' | 'endless'
    dailyEdition: getCalendarDateString(),
    endlessOrder: [],
    endlessStage: 0,
    endlessTotalScore: 0,
    scenes,
    sceneIndex: 0,
    activeDiffIds: null, // Subset of diff IDs active on current folio (null = all 12)
    progress: loadFolioProgress(),

    // Round state
    foundIds: [],
    foundLog: [], // [{ id, order, timeSec, type, label, pts, wagered }]
    foundMeta: {},
    revealedMissedIds: [],
    score: 0,
    streak: 0,
    maxStreak: 0,
    mistakes: 0,
    hintsRemaining: 3,
    hintsUsed: 0,
    hintCooldown: 0,
    activeHint: null,
    timeRemaining: 165,
    timeTotal: 165,
    elapsedSec: 0,
    outcome: null, // 'cleared' | 'timeout' | 'rejected' | null

    // Veritas Seal Wager (3x Audit Streak)
    wagerActive: false,
    wagerRemaining: 0,
    wagerCompletedCount: 0,
    wagerCrackedFlash: 0,
    sealsEarned: 0,

    // Proofing tools & visual state
    cursor: { x: PLATE_WIDTH * 0.5, y: PLATE_HEIGHT * 0.5, activePanel: null, visible: false, viaKeyboard: false },
    loupeActive: false,
    loupeRightClickHold: false,
    inkProofMode: false, // 'F' toggle for CMYK/cyan-vermilion Ink-Proof filter inside loupe
    loupeCallout: null, // Optional crisp proof tag shown beside Ink-Proof loupe
    ledgerExpanded: false, // 'C' toggle for bottom Verification Ledger Timeline
    soundEnabled: true,
    particles: [],
    floatingTexts: [],
    missMarks: [],
    lastToast: {
      tone: 'neutral',
      badge: 'PROOF',
      message: 'Compare Master Plate A and Press Copy B. Click anomalies, [Z] 2.25× Loupe, [F] Ink-Proof, [W] 3× Seal.',
    },
    penaltyFlashTimer: 0,
    bonusFlashTimer: 0,
    shakeTimer: 0,
    lastTickSecond: -1,
  };
}

export function getActiveScene(state) {
  return state.scenes[state.sceneIndex];
}

export function getActiveMode(state) {
  return GAME_MODES[state.modeId] || GAME_MODES.press;
}

export function getActiveDifferences(state) {
  const scene = getActiveScene(state);
  if (!state.activeDiffIds) return scene.differences;
  return scene.differences.filter((d) => state.activeDiffIds.includes(d.id));
}

export function getActiveDiffIdSet(state) {
  const diffs = getActiveDifferences(state);
  return new Set(diffs.map((d) => d.id));
}

export function getAccuracyPercent(state) {
  const total = state.foundIds.length + state.mistakes;
  return total === 0 ? 100 : Math.round((state.foundIds.length / total) * 100);
}

export function canActivateVeritasSeal(state) {
  const mode = getActiveMode(state);
  if (state.screen !== 'playing' || !mode.wagerEnabled || state.wagerActive) return false;
  const remaining = getActiveDifferences(state).length - state.foundIds.length;
  return state.streak >= SCORING.wagerRequiredStreak && remaining >= SCORING.wagerFindCount;
}

export function startFolio(state, sceneIndex, options = {}) {
  const modeId = options.modeId || state.modeId;
  const mode = GAME_MODES[modeId] || GAME_MODES.press;
  const scene = state.scenes[sceneIndex];
  const runKind = options.runKind || 'folio';
  const subsetIds = options.subsetIds || null;
  const timeScaleOverride = options.timeScaleOverride ?? 1.0;
  const totalSec = Math.max(55, Math.round(scene.baseTimeSec * mode.timeScale * timeScaleOverride));

  state.screen = 'playing';
  state.modeId = mode.id;
  state.runKind = runKind;
  state.sceneIndex = sceneIndex;
  state.activeDiffIds = subsetIds;
  state.foundIds = [];
  state.foundLog = [];
  state.foundMeta = {};
  state.revealedMissedIds = [];
  state.score = runKind === 'endless' ? state.endlessTotalScore : 0;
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
  state.wagerActive = false;
  state.wagerRemaining = 0;
  state.wagerCompletedCount = 0;
  state.wagerCrackedFlash = 0;
  state.sealsEarned = 0;
  state.loupeCallout = null;
  state.particles = [];
  state.floatingTexts = [];
  state.missMarks = [];
  state.penaltyFlashTimer = 0;
  state.bonusFlashTimer = 0;
  state.shakeTimer = 0;
  state.lastTickSecond = -1;

  const targetCount = subsetIds ? subsetIds.length : scene.differences.length;
  const labelPrefix = runKind === 'daily'
    ? `DAILY #${state.dailyEdition}`
    : runKind === 'endless'
      ? `REMIX STAGE ${state.endlessStage + 1}`
      : scene.plateCode;

  state.lastToast = {
    tone: 'neutral',
    badge: labelPrefix,
    message: `Audit ${targetCount} counterfeit print anomalies on Plate B before press lock.`,
  };
}

export function startDailyProofCase(state, fixedDateStr = null) {
  const edition = getCalendarDateString(fixedDateStr);
  state.dailyEdition = edition;
  const seed = hashString(`atelier-veritas-daily-${edition}`);
  const plateIdx = seed % state.scenes.length;
  const scene = state.scenes[plateIdx];
  const picked = deterministicShuffle(scene.differences, seed ^ 0x9e3779b9)
    .slice(0, 10)
    .map((d) => d.id);
  startFolio(state, plateIdx, {
    modeId: state.modeId === 'zen' ? 'press' : state.modeId,
    runKind: 'daily',
    subsetIds: picked,
    timeScaleOverride: 0.92,
  });
}

export function startEndlessRemix(state, seedOverride = 20261216) {
  const indices = state.scenes.map((_, i) => i);
  state.endlessOrder = deterministicShuffle(indices, seedOverride);
  state.endlessStage = 0;
  state.endlessTotalScore = 0;
  launchEndlessStage(state, seedOverride);
}

export function launchEndlessStage(state, seedBase = 20261216) {
  const idx = state.endlessOrder[state.endlessStage % state.endlessOrder.length];
  const scene = state.scenes[idx];
  const count = Math.min(12, 8 + Math.floor(state.endlessStage / 2));
  const picked = deterministicShuffle(scene.differences, seedBase + state.endlessStage * 97)
    .slice(0, count)
    .map((d) => d.id);
  const tighter = Math.max(0.66, 0.96 - state.endlessStage * 0.04);
  startFolio(state, idx, {
    modeId: state.modeId === 'zen' ? 'press' : state.modeId,
    runKind: 'endless',
    subsetIds: picked,
    timeScaleOverride: tighter,
  });
}

export function activateVeritasSeal(state) {
  if (!canActivateVeritasSeal(state)) return { ok: false };
  state.wagerActive = true;
  state.wagerRemaining = SCORING.wagerFindCount;
  state.wagerCompletedCount = 0;
  state.bonusFlashTimer = 0.55;
  state.lastToast = {
    tone: 'wager',
    badge: '3× VERITAS SEAL',
    message: `High-stakes audit LIVE! Find ${SCORING.wagerFindCount} anomalies cleanly for 3× pts & +${SCORING.wagerClockBonusSec}s each — one miss cracks the seal (-${SCORING.wagerMissPenaltySec}s)!`,
  };
  return { ok: true };
}

function hitTestDiff(diff, x, y) {
  const hitR = Math.max(22, diff.r + 5);
  if (Math.hypot(x - diff.x, y - diff.y) <= hitR) return Math.hypot(x - diff.x, y - diff.y);
  if (diff.hitBox) {
    const [bx, by, bw, bh] = diff.hitBox;
    if (x >= bx - 6 && x <= bx + bw + 6 && y >= by - 6 && y <= by + bh + 6) {
      return Math.hypot(x - diff.x, y - diff.y) * 0.85;
    }
  }
  return Infinity;
}

export function evaluateInspectionClick(state, x, y, panelSide) {
  if (state.screen !== 'playing') return { kind: 'ignored' };
  const diffs = getActiveDifferences(state);
  const mode = getActiveMode(state);

  let matched = null;
  let bestDist = Infinity;
  for (const diff of diffs) {
    if (state.foundIds.includes(diff.id)) continue;
    const d = hitTestDiff(diff, x, y);
    if (d < bestDist) {
      bestDist = d;
      matched = diff;
    }
  }

  if (matched) {
    state.foundIds.push(matched.id);
    state.streak += 1;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    const order = state.foundIds.length;
    const wagered = state.wagerActive;
    state.foundMeta[matched.id] = { order, foundAtSec: state.elapsedSec, animProgress: 0, wagered };

    const streakTier = Math.min(state.streak, SCORING.maxStreakMultiplier);
    const basePts = (SCORING.baseFindPoints + (streakTier - 1) * SCORING.streakStepBonus) * mode.scoreMultiplier;
    const earned = Math.round(basePts * (wagered ? SCORING.wagerScoreMultiplier : 1));
    state.score += earned;

    let sealStamped = false;
    if (state.wagerActive) {
      state.wagerRemaining -= 1;
      state.wagerCompletedCount += 1;
      if (mode.timed) {
        state.timeRemaining = Math.min(state.timeTotal + 24, state.timeRemaining + SCORING.wagerClockBonusSec);
        state.bonusFlashTimer = 0.55;
      }
      if (state.wagerRemaining <= 0) {
        state.wagerActive = false;
        state.sealsEarned += 1;
        state.score += SCORING.wagerCompleteBonus;
        sealStamped = true;
      }
    }

    const pType = PROOF_TYPES[matched.type] || PROOF_TYPES.prop;
    state.foundLog.push({
      id: matched.id,
      order,
      timeSec: state.elapsedSec,
      type: matched.type,
      label: matched.label,
      pts: earned,
      wagered,
    });

    if (state.activeHint && state.activeHint.diffId === matched.id) {
      state.activeHint = null;
    }

    spawnFindBurst(state, matched.x, matched.y, earned, state.streak, wagered, sealStamped);

    const remaining = diffs.length - state.foundIds.length;
    if (sealStamped) {
      state.lastToast = {
        tone: 'wager',
        badge: 'GOLD SEAL STAMPED!',
        message: `${pType.label}: ${matched.label} (+${earned} +${SCORING.wagerCompleteBonus} Seal Bonus, +${SCORING.wagerClockBonusSec}s)!`,
      };
    } else if (wagered) {
      state.lastToast = {
        tone: 'wager',
        badge: `3× AUDIT #${order}`,
        message: `${pType.label}: ${matched.label} (+${earned} pts, +${SCORING.wagerClockBonusSec}s · ${state.wagerRemaining} left for Gold Seal)`,
      };
    } else {
      state.lastToast = {
        tone: 'success',
        badge: `#${order} · ${pType.short}`,
        message: `${matched.label} (+${earned} pts${state.streak > 1 ? ` · ×${state.streak}` : ''})${remaining > 0 ? ` — ${remaining} left` : ' — Folio verified!'}`,
      };
    }

    if (remaining === 0) {
      finalizeFolio(state, 'cleared');
      return { kind: 'cleared', diff: matched, earned, streak: state.streak, sealStamped };
    }
    return { kind: 'found', diff: matched, earned, streak: state.streak, wagered, sealStamped };
  }

  // Clicking already-found spot is ignored gently
  for (const diff of diffs) {
    if (!state.foundIds.includes(diff.id)) continue;
    if (hitTestDiff(diff, x, y) < Infinity) {
      state.lastToast = { tone: 'neutral', badge: 'VERIFIED', message: `Already stamped: ${diff.label}.` };
      return { kind: 'already_found', diff };
    }
  }

  // Genuine misclick
  state.mistakes += 1;
  state.streak = 0;
  state.shakeTimer = 0.25;
  state.missMarks.push({ x, y, panelSide, age: 0, maxAge: 1.05 });

  const crackedSeal = state.wagerActive;
  let penaltySec = mode.misclickPenaltySec;
  if (crackedSeal) {
    state.wagerActive = false;
    state.wagerRemaining = 0;
    state.wagerCrackedFlash = 0.8;
    penaltySec = SCORING.wagerMissPenaltySec;
  }

  if (mode.timed && penaltySec > 0) {
    state.timeRemaining = Math.max(0, state.timeRemaining - penaltySec);
    state.penaltyFlashTimer = 0.6;
    state.floatingTexts.push({
      x,
      y: y - 10,
      text: crackedSeal ? `SEAL CRACKED -${penaltySec}s` : `-${penaltySec}s`,
      color: '#ff7066',
      age: 0,
      maxAge: 1.2,
    });
  } else {
    state.floatingTexts.push({ x, y: y - 10, text: 'CLEAN INK', color: '#ff968e', age: 0, maxAge: 0.9 });
  }

  state.lastToast = {
    tone: 'error',
    badge: crackedSeal ? 'SEAL CRACKED' : 'MISPRINT MISS',
    message: crackedSeal
      ? `Veritas Seal shattered! Streak reset & -${penaltySec}s press penalty.`
      : mode.maxMistakes < Infinity
        ? `Wrong spot — Ironman strike ${state.mistakes}/${mode.maxMistakes} (-${penaltySec}s).`
        : mode.timed && penaltySec > 0
          ? `No print anomaly there — streak reset & -${penaltySec}s.`
          : 'No print anomaly at that coordinate — streak reset.',
  };

  if (state.mistakes >= mode.maxMistakes) {
    finalizeFolio(state, 'rejected');
    return { kind: 'rejected', crackedSeal };
  }
  if (mode.timed && state.timeRemaining <= 0) {
    finalizeFolio(state, 'timeout');
    return { kind: 'timeout', crackedSeal };
  }
  return { kind: 'miss', crackedSeal };
}

export function triggerCompassHint(state) {
  if (state.screen !== 'playing') return { ok: false };
  if (state.hintsRemaining <= 0) {
    state.lastToast = { tone: 'error', badge: 'NO HINTS', message: 'All compass hints expended for this folio.' };
    return { ok: false };
  }
  if (state.hintCooldown > 0) {
    state.lastToast = { tone: 'neutral', badge: 'RECHARGING', message: `Compass recalibrating (${Math.ceil(state.hintCooldown)}s).` };
    return { ok: false };
  }
  if (state.activeHint) {
    state.lastToast = { tone: 'hint', badge: 'HINT ACTIVE', message: 'Compass beacon already illuminating an unfound anomaly.' };
    return { ok: false };
  }

  const mode = getActiveMode(state);
  const unfound = getActiveDifferences(state).filter((d) => !state.foundIds.includes(d.id));
  if (unfound.length === 0) return { ok: false };

  const target = unfound[0];
  const angle = ((target.x * 17 + target.y * 11) % 360) * (Math.PI / 180);
  const cx = Math.max(54, Math.min(PLATE_WIDTH - 54, target.x + Math.cos(angle) * 14));
  const cy = Math.max(54, Math.min(PLATE_HEIGHT - 54, target.y + Math.sin(angle) * 14));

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
  const pType = PROOF_TYPES[target.type] || PROOF_TYPES.prop;
  state.lastToast = {
    tone: 'hint',
    badge: `COMPASS · ${pType.short}`,
    message: `Inspect inside the brass search ring — check ${target.regionHint}.`,
  };
  return { ok: true, target };
}

export function spawnFindBurst(state, x, y, earned, streak, wagered, sealStamped) {
  const count = sealStamped ? 28 : wagered ? 22 : 16;
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (i % 2) * 0.14;
    const sp = 38 + (i % 4) * 26;
    state.particles.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      size: 2.3 + (i % 3) * 1.1,
      color: wagered || sealStamped ? (i % 2 === 0 ? '#ffd76e' : '#ff6c5c') : i % 3 === 0 ? '#f7dc94' : '#58e2a0',
      age: 0,
      maxAge: 0.72 + (i % 3) * 0.14,
    });
  }
  state.floatingTexts.push({
    x,
    y: y - 18,
    text: sealStamped ? `GOLD SEAL +${earned + SCORING.wagerCompleteBonus}` : wagered ? `3× +${earned}  +${SCORING.wagerClockBonusSec}s` : streak > 1 ? `+${earned}  ×${streak}` : `+${earned}`,
    color: wagered || sealStamped ? '#ffe28a' : '#9af7ca',
    age: 0,
    maxAge: 1.35,
  });
}

export function computeStarRating(state) {
  if (state.outcome !== 'cleared') return 0;
  const acc = getAccuracyPercent(state);
  const mode = getActiveMode(state);
  const ratio = mode.timed ? state.timeRemaining / Math.max(1, state.timeTotal) : 1;
  if (acc >= 88 && state.hintsUsed <= 1 && ratio >= 0.24) return 3;
  if (acc >= 68 && ratio >= 0.1) return 2;
  return 1;
}

export function finalizeFolio(state, outcome) {
  const scene = getActiveScene(state);
  const mode = getActiveMode(state);
  const diffs = getActiveDifferences(state);
  state.outcome = outcome;
  state.activeHint = null;
  state.wagerActive = false;

  if (outcome === 'cleared') {
    const timeBonus = mode.timed ? Math.round(state.timeRemaining * SCORING.timeBonusPerSecond * mode.scoreMultiplier) : 0;
    const accBonus = state.mistakes === 0 ? Math.round(SCORING.perfectAccuracyBonus * mode.scoreMultiplier) : 0;
    const noHintBonus = state.hintsUsed === 0 ? Math.round(SCORING.noHintBonus * mode.scoreMultiplier) : 0;
    state.score += timeBonus + accBonus + noHintBonus;
    state.revealedMissedIds = [];

    if (state.runKind === 'endless') {
      state.endlessTotalScore = state.score;
      state.progress.endlessBest = Math.max(state.progress.endlessBest || 0, state.score);
    } else if (state.runKind === 'daily') {
      state.progress.dailyBest = state.progress.dailyBest || {};
      state.progress.dailyBest[state.dailyEdition] = Math.max(state.progress.dailyBest[state.dailyEdition] || 0, state.score);
    }

    const stars = computeStarRating(state);
    const prev = state.progress.chapters[scene.id] || { stars: 0, bestScore: 0, foundCount: 0, seals: 0 };
    state.progress.chapters[scene.id] = {
      stars: Math.max(prev.stars, stars),
      bestScore: Math.max(prev.bestScore, state.score),
      foundCount: Math.max(prev.foundCount, state.foundIds.length),
      seals: Math.max(prev.seals || 0, state.sealsEarned),
    };
    saveFolioProgress(state.progress);
  } else {
    state.revealedMissedIds = diffs.filter((d) => !state.foundIds.includes(d.id)).map((d) => d.id);
    const prev = state.progress.chapters[scene.id] || { stars: 0, bestScore: 0, foundCount: 0, seals: 0 };
    state.progress.chapters[scene.id] = {
      stars: prev.stars,
      bestScore: Math.max(prev.bestScore, state.score),
      foundCount: Math.max(prev.foundCount, state.foundIds.length),
      seals: prev.seals || 0,
    };
    saveFolioProgress(state.progress);
  }

  state.screen = 'report';
}

export function stepSimulation(state, dt, audio) {
  const cdt = Math.min(0.1, Math.max(0, dt));

  for (const id of Object.keys(state.foundMeta)) {
    const m = state.foundMeta[id];
    if (m.animProgress < 1) m.animProgress = Math.min(1, m.animProgress + cdt * 3.0);
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.age += cdt;
    p.x += p.vx * cdt;
    p.y += p.vy * cdt;
    p.vx *= 0.93;
    p.vy *= 0.93;
    if (p.age >= p.maxAge) state.particles.splice(i, 1);
  }

  for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
    const ft = state.floatingTexts[i];
    ft.age += cdt;
    ft.y -= 24 * cdt;
    if (ft.age >= ft.maxAge) state.floatingTexts.splice(i, 1);
  }

  for (let i = state.missMarks.length - 1; i >= 0; i--) {
    const m = state.missMarks[i];
    m.age += cdt;
    if (m.age >= m.maxAge) state.missMarks.splice(i, 1);
  }

  if (state.penaltyFlashTimer > 0) state.penaltyFlashTimer = Math.max(0, state.penaltyFlashTimer - cdt);
  if (state.bonusFlashTimer > 0) state.bonusFlashTimer = Math.max(0, state.bonusFlashTimer - cdt);
  if (state.wagerCrackedFlash > 0) state.wagerCrackedFlash = Math.max(0, state.wagerCrackedFlash - cdt);
  if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - cdt);

  if (state.screen !== 'playing') return;

  state.elapsedSec += cdt;
  if (state.hintCooldown > 0) state.hintCooldown = Math.max(0, state.hintCooldown - cdt);

  if (state.activeHint) {
    state.activeHint.age += cdt;
    if (state.activeHint.age >= state.activeHint.maxAge) state.activeHint = null;
  }

  const mode = getActiveMode(state);
  if (mode.timed) {
    state.timeRemaining = Math.max(0, state.timeRemaining - cdt);
    const whole = Math.ceil(state.timeRemaining);
    if (whole <= TIMING.urgentThresholdSec && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (audio) audio.playUrgentTick(whole <= 10);
    }
    if (state.timeRemaining <= 0) {
      if (audio) audio.playTimeout();
      finalizeFolio(state, 'timeout');
    }
  }
}
