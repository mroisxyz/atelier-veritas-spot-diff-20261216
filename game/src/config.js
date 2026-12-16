// Atelier Veritas — Core configuration, deterministic PRNG, 6 proof categories, and 3 inspection modes.

export const PLATE_WIDTH = 600;
export const PLATE_HEIGHT = 480;
export const PLATE_DPR = 2; // 2x HiDPI offscreen buffers (1200x960) for crisp Ligne Claire ink & 2.25x loupe

export const PROOF_TYPES = {
  omission: { id: 'omission', label: 'Ink Omission', short: 'INK OMISSION', color: '#e67e3e', bg: 'rgba(230, 126, 62, 0.22)' },
  color: { id: 'color', label: 'Color Misprint', short: 'COLOR MISPRINT', color: '#5ba4e6', bg: 'rgba(91, 164, 230, 0.22)' },
  time: { id: 'time', label: 'Time Slip', short: 'TIME SLIP', color: '#e8bd58', bg: 'rgba(232, 189, 88, 0.22)' },
  type: { id: 'type', label: 'Flipped Type', short: 'FLIPPED TYPE', color: '#d96bb8', bg: 'rgba(217, 107, 184, 0.22)' },
  prop: { id: 'prop', label: 'Swapped Prop', short: 'SWAPPED PROP', color: '#45c792', bg: 'rgba(69, 199, 146, 0.22)' },
  stowaway: { id: 'stowaway', label: 'Stowaway', short: 'STOWAWAY', color: '#e35d52', bg: 'rgba(227, 93, 82, 0.22)' },
};

export const DIFFICULTY_TIERS = {
  warmup: { label: 'FOLIO I–III', cssClass: 'tier-warmup' },
  standard: { label: 'STANDARD', cssClass: 'tier-standard' },
  hard: { label: 'PRESS HARD', cssClass: 'tier-hard' },
  expert: { label: 'MASTER PROOF', cssClass: 'tier-expert' },
};

export const GAME_MODES = {
  zen: {
    id: 'zen',
    label: 'Archivist Zen',
    short: 'ARCHIVIST ZEN',
    timed: false,
    timeScale: 1.0,
    hints: 5,
    hintCooldownSec: 8,
    misclickPenaltySec: 0,
    maxMistakes: Infinity,
    scoreMultiplier: 0.85,
    wagerEnabled: false,
  },
  press: {
    id: 'press',
    label: 'Deadline Press',
    short: 'DEADLINE PRESS',
    timed: true,
    timeScale: 1.0,
    hints: 3,
    hintCooldownSec: 11,
    misclickPenaltySec: 5,
    maxMistakes: Infinity,
    scoreMultiplier: 1.0,
    wagerEnabled: true,
  },
  ironman: {
    id: 'ironman',
    label: 'Master Proofreader',
    short: 'IRONMAN',
    timed: true,
    timeScale: 0.78,
    hints: 1,
    hintCooldownSec: 16,
    misclickPenaltySec: 8,
    maxMistakes: 3,
    scoreMultiplier: 1.5,
    wagerEnabled: true,
  },
};

export const SCORING = {
  baseFindPoints: 150,
  streakStepBonus: 45,
  maxStreakMultiplier: 7,
  wagerScoreMultiplier: 3,
  wagerClockBonusSec: 8,
  wagerMissPenaltySec: 10,
  wagerCompleteBonus: 500,
  wagerRequiredStreak: 3,
  wagerFindCount: 3,
  timeBonusPerSecond: 12,
  perfectAccuracyBonus: 450,
  noHintBonus: 250,
};

export const TIMING = {
  warnThresholdRatio: 0.35,
  urgentThresholdSec: 30,
  hintDurationSec: 9.5,
  loupeZoom: 2.25,
  loupeRadius: 72,
  keyboardSpeedPxPerSec: 270,
  keyboardSlowRatio: 0.42,
};

export const STORAGE_KEY = 'atelier_veritas_folio_v2';

// 100% deterministic PRNG (mulberry32)
export function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(input) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function deterministicShuffle(items, seed) {
  const arr = items.slice();
  const rng = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function getCalendarDateString(overrideDate = null) {
  if (overrideDate) return overrideDate;
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
