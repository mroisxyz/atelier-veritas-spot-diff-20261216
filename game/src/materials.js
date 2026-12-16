// Deterministic procedural offscreen textures (woodgrain, masonry, paper grain, starfield, caustics).

import { mulberry32 } from './prng.js';

const cache = new Map();

function makeTile(key, w, h, drawFn) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  drawFn(c.getContext('2d'), w, h);
  cache.set(key, c);
  return c;
}

export function getPattern(ctx, key) {
  const tile = buildMaterialTile(key);
  return ctx.createPattern(tile, 'repeat');
}

function buildMaterialTile(key) {
  if (key === 'paper') {
    return makeTile('paper', 140, 140, (g, w, h) => {
      const rng = mulberry32(4109);
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < 650; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const a = 0.015 + rng() * 0.032;
        g.fillStyle = rng() > 0.5 ? `rgba(255,244,224,${a})` : `rgba(28,16,8,${a})`;
        g.fillRect(x, y, 1 + rng() * 1.6, 1 + rng() * 1.6);
      }
      g.strokeStyle = 'rgba(255,240,210,0.022)';
      g.lineWidth = 0.7;
      for (let y = 3; y < h; y += 7) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y + (rng() - 0.5) * 2);
        g.stroke();
      }
    });
  }

  if (key === 'mahogany' || key === 'oak' || key === 'cedar') {
    const pal = key === 'mahogany'
      ? { base: '#3d2418', dark: '#29160d', grain: 'rgba(18,8,4,0.22)', hi: 'rgba(218,164,114,0.07)', seed: 1011 }
      : key === 'oak'
        ? { base: '#6f4c30', dark: '#4f331e', grain: 'rgba(34,18,8,0.18)', hi: 'rgba(244,212,166,0.09)', seed: 2022 }
        : { base: '#2b3248', dark: '#1d2233', grain: 'rgba(10,12,24,0.25)', hi: 'rgba(160,185,220,0.06)', seed: 3033 };
    return makeTile(key, 128, 128, (g, w, h) => {
      const rng = mulberry32(pal.seed);
      g.fillStyle = pal.base;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 42; i++) {
        const y = rng() * h;
        g.strokeStyle = i % 3 === 0 ? pal.hi : pal.grain;
        g.lineWidth = 0.6 + rng() * 1.5;
        g.beginPath();
        g.moveTo(0, y);
        g.bezierCurveTo(w * 0.33, y + (rng() - 0.5) * 6, w * 0.66, y + (rng() - 0.5) * 6, w, y);
        g.stroke();
      }
      // Subtle vertical plank seams
      g.strokeStyle = pal.dark;
      g.lineWidth = 1.2;
      for (let x = 32; x <= w; x += 32) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
        g.strokeStyle = pal.hi;
        g.beginPath(); g.moveTo(x + 1.2, 0); g.lineTo(x + 1.2, h); g.stroke();
        g.strokeStyle = pal.dark;
      }
    });
  }

  if (key === 'plaster' || key === 'stone') {
    const isStone = key === 'stone';
    return makeTile(key, 120, 120, (g, w, h) => {
      const rng = mulberry32(isStone ? 5055 : 6066);
      g.fillStyle = isStone ? '#c8bca6' : '#e6d7bd';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 480; i++) {
        const x = rng() * w;
        const y = rng() * h;
        const r = 0.8 + rng() * 2.4;
        g.fillStyle = rng() > 0.5
          ? `rgba(255,248,232,${0.04 + rng() * 0.06})`
          : `rgba(74,56,38,${0.03 + rng() * 0.06})`;
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
      if (isStone) {
        g.strokeStyle = 'rgba(66,52,38,0.22)';
        g.lineWidth = 1;
        for (let r = 0; r < 4; r++) {
          const y = r * 30;
          g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
          const off = (r % 2) * 30;
          for (let x = off; x < w; x += 60) {
            g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 30); g.stroke();
          }
        }
      }
    });
  }

  // Water caustics shimmer tile
  return makeTile('caustics', 120, 120, (g, w, h) => {
    const rng = mulberry32(7077);
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const rx = 10 + rng() * 20;
      const ry = 4 + rng() * 8;
      g.strokeStyle = 'rgba(155, 245, 240, 0.085)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.ellipse(x, y, rx, ry, (rng() - 0.5) * 0.6, 0, Math.PI * 2);
      g.stroke();
    }
  });
}
