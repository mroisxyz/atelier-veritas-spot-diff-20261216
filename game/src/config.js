// Core configuration: 9 escalating diorama plates (108 diffs), 5 tiers, 3 modes, 2.5x Loupe & Blink Comparator.

export const SCENE_W = 600;
export const SCENE_H = 480;

export const DIFF_CATEGORIES = {
  craft:    { label: 'CRAFT DETAIL',  short: 'CRAFT',    color: '#63e2b7' },
  time:     { label: 'TIME & DIAL',   short: 'TIME',     color: '#f2c166' },
  hue:      { label: 'PIGMENT SHIFT', short: 'PIGMENT',  color: '#8ab4f8' },
  glyph:    { label: 'INSCRIPTION',   short: 'GLYPH',    color: '#e598d8' },
  omission: { label: 'MISSING RELIC', short: 'OMISSION', color: '#f28b82' },
  stowaway: { label: 'STOWAWAY',      short: 'STOWAWAY', color: '#a8e6cf' },
};

export const TIERS = {
  apprentice: { label: 'APPRENTICE', color: '#5ce0b0', bg: 'rgba(38, 128, 92, 0.36)' },
  standard:   { label: 'STANDARD',   color: '#f0c46c', bg: 'rgba(155, 112, 34, 0.36)' },
  hard:       { label: 'HARD',       color: '#f59c6c', bg: 'rgba(168, 86, 36, 0.38)' },
  expert:     { label: 'EXPERT',     color: '#f27c8c', bg: 'rgba(166, 46, 68, 0.40)' },
  master:     { label: 'MASTER',     color: '#c9a0ff', bg: 'rgba(104, 62, 168, 0.42)' },
};

export const MODES = {
  classic: { id: 'classic', label: 'CLASSIC TIMED', short: 'CLASSIC', desc: 'Timed · 3 Hints', timed: true, timeScale: 1.0, hints: 3, missPenaltySec: 6, maxMisses: Infinity, scoreMult: 1.0 },
  ironman: { id: 'ironman', label: 'MASTER IRONMAN', short: 'IRONMAN', desc: '3 Strikes · 1.5× Score', timed: true, timeScale: 0.84, hints: 1, missPenaltySec: 10, maxMisses: 3, scoreMult: 1.5 },
  zen:     { id: 'zen',     label: 'ZEN ARCHIVE', short: 'ZEN', desc: 'Untimed · Relaxed', timed: false, timeScale: 1.0, hints: 5, missPenaltySec: 0, maxMisses: Infinity, scoreMult: 0.8 },
};

export const LOUPE = { zoom: 2.5, radius: 76 };

export const FOCUS_WAGER = {
  unlockStreak: 3,
  targetFinds: 3,
  scoreMult: 3,
  timeBonusSec: 8,
  missPenaltySec: 10,
  sealBonusPts: 500,
};

export const TIMING = {
  lowTimeThresholdSec: 30,
  hintDurationSec: 5.5,
  missRippleSec: 0.75,
  burstDurationSec: 1.15,
};
