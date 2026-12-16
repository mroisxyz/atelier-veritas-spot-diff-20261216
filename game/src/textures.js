// Procedural vintage lithograph paper grain, halftone pattern, and Ligne Claire plate registration marks.

import { mulberry32, PLATE_DPR, PLATE_HEIGHT, PLATE_WIDTH } from './config.js';

let cachedPaper = null;
let cachedHalftone = null;

export function getLithographPaper() {
  if (cachedPaper) return cachedPaper;
  const c = document.createElement('canvas');
  c.width = PLATE_WIDTH;
  c.height = PLATE_HEIGHT;
  const ctx = c.getContext('2d');
  const rng = mulberry32(20261216);

  const img = ctx.createImageData(PLATE_WIDTH, PLATE_HEIGHT);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = rng();
    if (v > 0.72) {
      d[i] = 252;
      d[i + 1] = 244;
      d[i + 2] = 224;
      d[i + 3] = Math.floor((v - 0.72) * 32);
    } else if (v < 0.2) {
      d[i] = 36;
      d[i + 1] = 26;
      d[i + 2] = 18;
      d[i + 3] = Math.floor((0.2 - v) * 36);
    }
  }
  ctx.putImageData(img, 0, 0);

  // Subtle laid-paper horizontal fiber tooth
  ctx.strokeStyle = 'rgba(255, 248, 232, 0.035)';
  ctx.lineWidth = 1;
  for (let y = 4; y < PLATE_HEIGHT; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(PLATE_WIDTH, y);
    ctx.stroke();
  }
  cachedPaper = c;
  return c;
}

export function getHalftonePattern(ctx) {
  if (!cachedHalftone) {
    const tile = document.createElement('canvas');
    tile.width = 6;
    tile.height = 6;
    const tCtx = tile.getContext('2d');
    tCtx.fillStyle = 'rgba(26, 20, 18, 0.14)';
    tCtx.beginPath();
    tCtx.arc(1.5, 1.5, 0.85, 0, Math.PI * 2);
    tCtx.arc(4.5, 4.5, 0.85, 0, Math.PI * 2);
    tCtx.fill();
    cachedHalftone = tile;
  }
  return ctx.createPattern(cachedHalftone, 'repeat');
}

export function applyLigneClairePlateFinish(ctx, plateCode = '') {
  ctx.save();
  // Crisp paper texture overlay
  ctx.drawImage(getLithographPaper(), 0, 0, PLATE_WIDTH, PLATE_HEIGHT);

  // Crisp Bande Dessinee ink border inside the folio margin
  ctx.strokeStyle = '#1b1614';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(4, 4, PLATE_WIDTH - 8, PLATE_HEIGHT - 8);

  // Editorial corner registration / crop marks (⊕)
  const marks = [
    [16, 16],
    [PLATE_WIDTH - 16, 16],
    [16, PLATE_HEIGHT - 16],
    [PLATE_WIDTH - 16, PLATE_HEIGHT - 16],
  ];
  ctx.strokeStyle = 'rgba(250, 240, 218, 0.55)';
  ctx.lineWidth = 1.1;
  for (const [mx, my] of marks) {
    ctx.beginPath();
    ctx.arc(mx, my, 4.2, 0, Math.PI * 2);
    ctx.moveTo(mx - 7, my);
    ctx.lineTo(mx + 7, my);
    ctx.moveTo(mx, my - 7);
    ctx.lineTo(mx, my + 7);
    ctx.stroke();
  }

  // Tiny registration imprint bottom-left
  if (plateCode) {
    ctx.fillStyle = 'rgba(24, 18, 15, 0.62)';
    ctx.fillRect(28, PLATE_HEIGHT - 21, 56, 12);
    ctx.fillStyle = '#f2deb4';
    ctx.font = '700 7.5px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(plateCode, 56, PLATE_HEIGHT - 15);
  }
  ctx.restore();
}

// Precomputes a crisp cyan-vermilion CMYK Ink-Proof registration plate from an offscreen 2x plate buffer
export function buildInkProofPlate(sourceCanvas) {
  const out = document.createElement('canvas');
  out.width = sourceCanvas.width;
  out.height = sourceCanvas.height;
  const ctx = out.getContext('2d');
  const w = out.width;
  const h = out.height;

  ctx.drawImage(sourceCanvas, 0, 0);
  const img = ctx.getImageData(0, 0, w, h);
  const data = img.data;

  // High-contrast cyanotype / blueprint lithograph transform accentuating dark ink lines & bright warm accents
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const warmDelta = (r - b) / 255;

    if (lum < 0.24) {
      // Crisp vermilion-ink highlight on dark structural linework
      data[i] = 246;
      data[i + 1] = 88;
      data[i + 2] = 68;
    } else if (warmDelta > 0.28) {
      // Warm pigments shift to bright amber-coral proof register
      data[i] = Math.min(255, Math.round(180 + lum * 75));
      data[i + 1] = Math.min(255, Math.round(135 + lum * 90));
      data[i + 2] = Math.min(255, Math.round(80 + lum * 55));
    } else {
      // Cool blueprint paper base with crisp luminance steps
      const step = Math.round(lum * 5) / 5;
      data[i] = Math.round(16 + step * 58);
      data[i + 1] = Math.round(52 + step * 150);
      data[i + 2] = Math.round(86 + step * 155);
    }
  }
  ctx.putImageData(img, 0, 0);

  // Subtle registration grid lines inside Ink-Proof plate
  ctx.strokeStyle = 'rgba(182, 240, 255, 0.14)';
  ctx.lineWidth = PLATE_DPR;
  for (let x = 0; x < w; x += 30 * PLATE_DPR) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 30 * PLATE_DPR) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  return out;
}
