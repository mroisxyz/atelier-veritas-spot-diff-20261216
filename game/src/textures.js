// Procedural offscreen paper grain, linen weave, and atmospheric lighting overlays (deterministic, zero assets).

import { PLATE_HEIGHT, PLATE_WIDTH } from './config.js';

let cachedPaperCanvas = null;

function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function getPaperGrainOverlay() {
  if (cachedPaperCanvas) return cachedPaperCanvas;

  const canvas = document.createElement('canvas');
  canvas.width = PLATE_WIDTH;
  canvas.height = PLATE_HEIGHT;
  const ctx = canvas.getContext('2d');
  const rng = mulberry32(20261216);

  // Fine warm archival speckling
  const img = ctx.createImageData(PLATE_WIDTH, PLATE_HEIGHT);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = rng();
    if (v > 0.65) {
      data[i] = 252;
      data[i + 1] = 240;
      data[i + 2] = 212;
      data[i + 3] = Math.floor((v - 0.65) * 34);
    } else if (v < 0.25) {
      data[i] = 44;
      data[i + 1] = 30;
      data[i + 2] = 18;
      data[i + 3] = Math.floor((0.25 - v) * 36);
    }
  }
  ctx.putImageData(img, 0, 0);

  // Subtle horizontal laid-paper fiber lines
  ctx.strokeStyle = 'rgba(255, 244, 218, 0.03)';
  ctx.lineWidth = 1;
  for (let y = 3; y < PLATE_HEIGHT; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PLATE_WIDTH, y);
    ctx.stroke();
  }

  cachedPaperCanvas = canvas;
  return canvas;
}

export function applyAtelierFinish(ctx, warmTint = 'rgba(255, 224, 175, 0.05)') {
  ctx.save();
  // Subtle gouache paper tooth
  ctx.drawImage(getPaperGrainOverlay(), 0, 0);

  // Soft warm glaze
  ctx.fillStyle = warmTint;
  ctx.fillRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);

  // Archival plate edge vignette
  const vig = ctx.createRadialGradient(
    PLATE_WIDTH * 0.5,
    PLATE_HEIGHT * 0.48,
    PLATE_WIDTH * 0.28,
    PLATE_WIDTH * 0.5,
    PLATE_HEIGHT * 0.5,
    PLATE_WIDTH * 0.66
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(20, 13, 8, 0.28)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
  ctx.restore();
}
