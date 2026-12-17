// Core game state: 9 escalating plates, 3 modes, Daily Seeded Case, Endless Remix, Veritas 3x Focus & Ledger.

import { FOCUS_WAGER, MODES, TIMING } from './config.js';
import { getDailyEdition, seededShuffle } from './prng.js';
import { SCENES } from './scenes/index.js';

const STORAGE_KEY = 'atelier_veritas_v4_save';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { plates: {}, endlessBest: 0, dailyCleared: {} };
  } catch {
    return { plates: {}, endlessBest: 0, dailyCleared: {} };
  }
}

function saveProgress(progress) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {}
}

export function createGameState() {
  return {
    scenes: SCENES,
    progress: loadProgress(),
    sceneIndex: 4, // Default opens on Plate V: The Candlelit Apothecary
    modeId: 'classic',
    runKind: 'folio', // 'folio' | 'daily' | 'endless'
    dailyInfo: getDailyEdition(),
    endlessStage: 1,
    endlessScore: 0,
    endlessOrder: SCENES.map((_, i) => i),

    activeDiffs: [],
    foundMap: new Map(), // diffId -> { order, foundAtSec, points, streak, type, label, wagered }
    ledger: [],
    status: 'playing', // 'playing' | 'paused' | 'won' | 'lost'
    atlasOpen: false,
    ledgerOpen: false,

    timeRemainingSec: 170,
    totalTimeSec: 170,
    elapsedSec: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    misses: 0,
    hits: 0,
    hintsRemaining: 3,
    hintsUsed: 0,
    sealsEarned: 0,

    wager: { active: false, progress: 0 },
    loupeActive: false,
    blinkActive: false,
    loupeLabel: null,
    cursor: { x: 300, y: 240, active: false, panel: 'left' },

    activeHint: null, // { diffId, x, y, remainingSec }
    effects: [],      // { kind: 'burst'|'miss', x, y, text, sub, age, dur }
    banner: { tag: 'ARCHIVE', text: 'Inspect both plates carefully — click or press Space on any difference.', tone: 'neutral' },
    muted: false,
    lastTickSec: 0,
  };
}

export function getScene(state) {
  return state.scenes[state.sceneIndex] || state.scenes[0];
}

export function getMode(state) {
  return MODES[state.modeId] || MODES.classic;
}

export function startPlate(state, index, { runKind = 'folio', fixedDailyIso = null } = {}) {
  state.runKind = runKind;
  state.sceneIndex = ((index % state.scenes.length) + state.scenes.length) % state.scenes.length;
  const scene = getScene(state);
  const mode = getMode(state);

  if (runKind === 'daily') {
    state.dailyInfo = getDailyEdition(fixedDailyIso);
    const pickedIdx = state.dailyInfo.seed % state.scenes.length;
    state.sceneIndex = pickedIdx;
    const dScene = getScene(state);
    state.activeDiffs = seededShuffle(dScene.differences, state.dailyInfo.seed).slice(0, Math.min(8, dScene.differences.length));
  } else {
    state.activeDiffs = scene.differences.slice();
  }

  const activeScene = getScene(state);
  const endlessScale = runKind === 'endless' ? Math.max(0.62, 1 - (state.endlessStage - 1) * 0.05) : 1;
  state.totalTimeSec = Math.round(activeScene.baseTimeSec * mode.timeScale * endlessScale);
  state.timeRemainingSec = state.totalTimeSec;
  state.elapsedSec = 0;

  state.foundMap = new Map();
  state.ledger = [];
  state.status = 'playing';
  state.atlasOpen = false;
  state.score = runKind === 'endless' ? state.endlessScore : 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.misses = 0;
  state.hits = 0;
  state.hintsRemaining = mode.hints;
  state.hintsUsed = 0;
  state.sealsEarned = 0;
  state.wager = { active: false, progress: 0 };
  state.activeHint = null;
  state.effects = [];
  state.loupeLabel = null;
  state.banner = {
    tag: activeScene.plateCode,
    text: `${activeScene.title} — ${state.activeDiffs.length} subtle differences hidden between both plates.`,
    tone: 'neutral',
  };
}

export function startEndless(state, seed = 20261216) {
  state.endlessStage = 1;
  state.endlessScore = 0;
  state.endlessOrder = seededShuffle(state.scenes.map((_, i) => i), seed);
  startPlate(state, state.endlessOrder[0], { runKind: 'endless' });
}

export function activateFocusWager(state) {
  if (state.status !== 'playing' || state.wager.active || state.streak < FOCUS_WAGER.unlockStreak) return false;
  state.wager = { active: true, progress: 0 };
  state.banner = {
    tag: '3× FOCUS',
    text: `Veritas Focus Wager armed — 3 clean finds earn 3× score +${FOCUS_WAGER.timeBonusSec}s each!`,
    tone: 'gold',
  };
  return true;
}

export function hitTestDiff(diff, x, y) {
  if (diff.hitBox) {
    const [x1, y1, x2, y2] = diff.hitBox;
    if (x >= x1 && x <= x2 && y >= y1 && y <= y2) return true;
  }
  const dx = x - diff.x;
  const dy = y - diff.y;
  const rad = Math.max(22, diff.r || 24);
  return dx * dx + dy * dy <= rad * rad;
}

export function inspectPoint(state, x, y) {
  if (state.status !== 'playing' || state.atlasOpen) return { kind: 'ignored' };
  const mode = getMode(state);

  // Check if clicking an already found difference
  for (const d of state.activeDiffs) {
    if (state.foundMap.has(d.id) && hitTestDiff(d, x, y)) return { kind: 'already' };
  }

  // Find closest unfound hit
  let match = null;
  let bestDist = Infinity;
  for (const d of state.activeDiffs) {
    if (state.foundMap.has(d.id)) continue;
    if (hitTestDiff(d, x, y)) {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist < bestDist) { bestDist = dist; match = d; }
    }
  }

  if (match) {
    state.hits += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const wagerMult = state.wager.active ? FOCUS_WAGER.scoreMult : 1;
    const pts = Math.round((100 + Math.min(state.streak, 10) * 30) * mode.scoreMult * wagerMult);
    state.score += pts;

    let sealCompleted = false;
    const wasWager = state.wager.active;
    if (state.wager.active) {
      state.wager.progress += 1;
      if (mode.timed) state.timeRemainingSec = Math.min(state.totalTimeSec, state.timeRemainingSec + FOCUS_WAGER.timeBonusSec);
      if (state.wager.progress >= FOCUS_WAGER.targetFinds) {
        state.wager = { active: false, progress: 0 };
        state.sealsEarned += 1;
        state.score += FOCUS_WAGER.sealBonusPts;
        sealCompleted = true;
      }
    }

    const order = state.foundMap.size + 1;
    const entry = {
      order,
      id: match.id,
      type: match.type,
      label: match.label,
      foundAtSec: Math.round(state.elapsedSec),
      points: pts,
      streak: state.streak,
      wagered: wasWager,
    };
    state.foundMap.set(match.id, entry);
    state.ledger.push(entry);
    if (state.activeHint?.diffId === match.id) state.activeHint = null;

    state.effects.push({
      kind: 'burst',
      x: match.x,
      y: match.y,
      text: `+${pts}`,
      sub: `×${state.streak}`,
      age: 0,
      dur: TIMING.burstDurationSec,
    });

    const rem = state.activeDiffs.length - state.foundMap.size;
    state.banner = {
      tag: sealCompleted ? 'VERITAS SEAL' : `FOUND #${order}`,
      text: sealCompleted
        ? `${match.label} (+${pts} +${FOCUS_WAGER.sealBonusPts} Seal Bonus!) — ${rem} remaining`
        : `${match.label} (+${pts} pts · ×${state.streak} streak) — ${rem} remaining`,
      tone: sealCompleted ? 'gold' : 'good',
    };

    if (rem === 0) {
      completePlate(state);
      return { kind: 'win', entry, sealCompleted };
    }
    return { kind: 'hit', entry, sealCompleted };
  }

  // Miss penalty
  state.misses += 1;
  state.streak = 0;
  let cracked = false;
  let penalty = mode.missPenaltySec;
  if (state.wager.active) {
    state.wager = { active: false, progress: 0 };
    penalty = FOCUS_WAGER.missPenaltySec;
    cracked = true;
  }
  if (mode.timed) state.timeRemainingSec = Math.max(0, state.timeRemainingSec - penalty);

  state.effects.push({
    kind: 'miss',
    x,
    y,
    text: penalty > 0 ? `-${penalty}s` : 'MISS',
    sub: cracked ? 'SEAL CRACKED' : '',
    age: 0,
    dur: TIMING.missRippleSec,
  });

  state.banner = {
    tag: cracked ? 'SEAL CRACKED' : 'NO DIFFERENCE',
    text: penalty > 0
      ? `Nothing altered there (-${penalty}s penalty, streak reset).`
      : 'Nothing altered there — streak reset.',
    tone: 'bad',
  };

  if (state.misses >= mode.maxMisses || (mode.timed && state.timeRemainingSec <= 0)) {
    state.status = 'lost';
    return { kind: 'lose', cracked };
  }
  return { kind: 'miss', cracked };
}

export function triggerHint(state) {
  if (state.status !== 'playing' || state.atlasOpen || state.hintsRemaining <= 0) return null;
  const unfound = state.activeDiffs.find((d) => !state.foundMap.has(d.id));
  if (!unfound) return null;
  state.hintsRemaining -= 1;
  state.hintsUsed += 1;
  state.activeHint = { diffId: unfound.id, x: unfound.x, y: unfound.y, remainingSec: TIMING.hintDurationSec };
  state.banner = {
    tag: 'COMPASS HINT',
    text: `Inspect inside the golden compass ring — look closely near the ${unfound.regionHint}.`,
    tone: 'gold',
  };
  return unfound;
}

function completePlate(state) {
  state.status = 'won';
  const scene = getScene(state);
  const mode = getMode(state);
  const timeBonus = mode.timed ? Math.round(state.timeRemainingSec * 8) : 0;
  state.score += timeBonus;

  const acc = state.hits + state.misses > 0 ? state.hits / (state.hits + state.misses) : 1;
  const stars = acc >= 0.92 && state.hintsUsed <= 1 ? 3 : acc >= 0.78 ? 2 : 1;

  if (state.runKind === 'endless') {
    state.endlessScore = state.score;
    state.progress.endlessBest = Math.max(state.progress.endlessBest || 0, state.endlessScore);
  } else if (state.runKind === 'daily') {
    state.progress.dailyCleared[state.dailyInfo.iso] = Math.max(
      state.progress.dailyCleared[state.dailyInfo.iso] || 0,
      state.score,
    );
  } else {
    const prev = state.progress.plates[scene.id] || { bestScore: 0, stars: 0, bestFound: 0, seals: 0 };
    state.progress.plates[scene.id] = {
      bestScore: Math.max(prev.bestScore, state.score),
      stars: Math.max(prev.stars, stars),
      bestFound: state.activeDiffs.length,
      seals: Math.max(prev.seals, state.sealsEarned),
    };
  }
  saveProgress(state.progress);
}

export function stepState(state, dt) {
  for (const fx of state.effects) fx.age += dt;
  state.effects = state.effects.filter((fx) => fx.age < fx.dur);

  if (state.status !== 'playing' || state.atlasOpen) return { tick: false, timeout: false };
  state.elapsedSec += dt;

  if (state.activeHint) {
    state.activeHint.remainingSec -= dt;
    if (state.activeHint.remainingSec <= 0) state.activeHint = null;
  }

  const mode = getMode(state);
  if (!mode.timed) return { tick: false, timeout: false };

  const prevWhole = Math.ceil(state.timeRemainingSec);
  state.timeRemainingSec = Math.max(0, state.timeRemainingSec - dt);
  const currWhole = Math.ceil(state.timeRemainingSec);

  if (state.timeRemainingSec <= 0) {
    state.status = 'lost';
    state.banner = { tag: 'TIME UP', text: 'The press clock expired — review the folio or retry.', tone: 'bad' };
    return { tick: false, timeout: true };
  }
  const tick = currWhole !== prevWhole && currWhole <= 15 && currWhole > 0;
  return { tick, timeout: false };
}

export function getAccuracy(state) {
  const total = state.hits + state.misses;
  return total === 0 ? 100 : Math.round((state.hits / total) * 100);
}
