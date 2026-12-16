// Core configuration, difficulty tiers, game modes, and scoring formulas for Atelier Veritas.

export const PLATE_WIDTH = 600;
export const PLATE_HEIGHT = 480;

export const DIFFICULTY_TIERS = {
  warmup: { label: 'WARM-UP', cssClass: 'tier-warmup' },
  standard: { label: 'STANDARD', cssClass: 'tier-standard' },
  hard: { label: 'HARD', cssClass: 'tier-hard' },
  expert: { label: 'EXPERT', cssClass: 'tier-expert' },
};

export const GAME_MODES = {
  classic: {
    id: 'classic',
    label: 'CLASSIC',
    timed: true,
    timeScale: 1.0,
    hints: 3,
    hintCooldownSec: 12,
    misclickPenaltySec: 8,
    scoreMultiplier: 1.0,
  },
  expert: {
    id: 'expert',
    label: 'EXPERT BLITZ',
    timed: true,
    timeScale: 0.72,
    hints: 1,
    hintCooldownSec: 18,
    misclickPenaltySec: 15,
    scoreMultiplier: 1.5,
  },
  zen: {
    id: 'zen',
    label: 'ZEN ARCHIVE',
    timed: false,
    timeScale: 1.0,
    hints: 5,
    hintCooldownSec: 8,
    misclickPenaltySec: 0,
    scoreMultiplier: 0.8,
  },
};

export const SCORING = {
  baseFindPoints: 150,
  streakStepBonus: 50,
  maxStreakMultiplier: 6,
  timeBonusPerSecond: 12,
  perfectAccuracyBonus: 400,
  noHintBonus: 250,
};

export const TIMING = {
  warnThresholdRatio: 0.38,
  urgentThresholdSec: 30,
  hintDurationSec: 9.5,
  loupeZoom: 2.2,
  loupeRadius: 68,
  keyboardSpeedPxPerSec: 265,
  keyboardSlowRatio: 0.42,
};

export const STORAGE_KEY = 'atelier_veritas_archive_v1';
