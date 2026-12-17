// High-craft painterly 3D prop studio: glowing refraction glassware, perspective grimoires, feathered owls, tabby cats, clocks & paper finish.

import { getPattern } from './materials.js';
import { mulberry32 } from './prng.js';

export const SOFT_INK = 'rgba(24, 15, 10, 0.64)';

export function rrect(ctx, x, y, w, h, r = 4) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillBackdrop(ctx, x, y, w, h, stops, materialKey = null, matAlpha = 0.35) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [pos, col] of stops) g.addColorStop(pos, col);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (materialKey) {
    ctx.save(); ctx.globalAlpha = matAlpha; ctx.fillStyle = getPattern(ctx, materialKey); ctx.fillRect(x, y, w, h); ctx.restore();
  }
}

export function drawGlowHalo(ctx, x, y, r, innerRgba, midRgba = null) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, innerRgba);
  if (midRgba) g.addColorStop(0.45, midRgba);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawLightBeam(ctx, x1, y1, x2, y2, wTop, wBot, colTop, dustSeed = 0) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0, colTop);
  g.addColorStop(0.62, colTop.replace(/[\d.]+\)$/, '0.07)'));
  g.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x1 - wTop / 2, y1); ctx.lineTo(x1 + wTop / 2, y1);
  ctx.lineTo(x2 + wBot / 2, y2); ctx.lineTo(x2 - wBot / 2, y2); ctx.closePath();
  ctx.fill();
  if (dustSeed) {
    const rng = mulberry32(dustSeed);
    for (let i = 0; i < 20; i++) {
      const t = 0.08 + rng() * 0.84;
      const cx = x1 + (x2 - x1) * t + (rng() - 0.5) * (wTop + (wBot - wTop) * t) * 0.85;
      const cy = y1 + (y2 - y1) * t;
      ctx.fillStyle = `rgba(255, 246, 214, ${0.18 + rng() * 0.45})`;
      ctx.beginPath(); ctx.arc(cx, cy, 0.8 + rng() * 1.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

export function drawContactShadow(ctx, x, y, rx, ry, alpha = 0.34) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(10, 5, 2, ${alpha})`);
  g.addColorStop(0.7, `rgba(10, 5, 2, ${alpha * 0.45})`);
  g.addColorStop(1, 'rgba(10, 5, 2, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawShadedPanel(ctx, x, y, w, h, r, topCol, botCol, stroke = SOFT_INK, lw = 0.9) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, topCol); g.addColorStop(1, botCol);
  rrect(ctx, x, y, w, h, r);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255, 242, 214, 0.2)'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(x + r, y + 1); ctx.lineTo(x + w - r, y + 1); ctx.stroke();
  if (stroke && lw > 0) { rrect(ctx, x, y, w, h, r); ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function drawWoodShelf(ctx, x, y, w, h = 10, topCol = '#7c5335', faceCol = '#472a17') {
  const sh = ctx.createLinearGradient(x, y + h, x, y + h + 16);
  sh.addColorStop(0, 'rgba(8, 4, 2, 0.48)'); sh.addColorStop(1, 'rgba(8, 4, 2, 0)');
  ctx.fillStyle = sh; ctx.fillRect(x + 2, y + h, w - 4, 16);
  for (const bx of [x + 16, x + w - 24]) drawShadedPanel(ctx, bx, y + h - 1, 7, 14, 2, '#5c3a22', '#2e1a0e', SOFT_INK, 0.8);
  drawShadedPanel(ctx, x, y, w, h, 3, topCol, faceCol, SOFT_INK, 0.9);
}

export function drawPotionBottle(ctx, x, y, w, h, liquidCol, glowCol, shape = 'round', cork = true, label = null) {
  drawContactShadow(ctx, x, y + 2, w * 0.65, 4, 0.34);
  const bodyH = h * 0.68; const neckW = Math.max(6, w * 0.34); const neckH = h * 0.26; const topY = y - h;
  ctx.save();
  if (glowCol) drawGlowHalo(ctx, x, y - bodyH * 0.5, Math.max(w, h) * 0.95, glowCol);
  ctx.beginPath();
  if (shape === 'round') {
    const r = w * 0.5;
    ctx.moveTo(x - neckW / 2, topY + neckH); ctx.lineTo(x - neckW / 2, topY + 2);
    ctx.lineTo(x + neckW / 2, topY + 2); ctx.lineTo(x + neckW / 2, topY + neckH);
    ctx.arc(x, y - r, r, -Math.PI * 0.36, Math.PI * 1.36); ctx.closePath();
  } else if (shape === 'tall') {
    rrect(ctx, x - w / 2, y - bodyH, w, bodyH, 5);
  } else {
    ctx.moveTo(x - neckW / 2, topY + 2); ctx.lineTo(x + neckW / 2, topY + 2);
    ctx.lineTo(x + neckW / 2, topY + neckH); ctx.lineTo(x + w / 2, y - 4);
    ctx.quadraticCurveTo(x + w / 2, y, x + w / 2 - 4, y); ctx.lineTo(x - w / 2 + 4, y);
    ctx.quadraticCurveTo(x - w / 2, y, x - w / 2, y - 4); ctx.lineTo(x - neckW / 2, topY + neckH); ctx.closePath();
  }
  const glassG = ctx.createLinearGradient(x - w / 2, topY, x + w / 2, y);
  glassG.addColorStop(0, 'rgba(235, 246, 255, 0.34)'); glassG.addColorStop(0.5, 'rgba(180, 205, 225, 0.14)'); glassG.addColorStop(1, 'rgba(35, 50, 68, 0.36)');
  ctx.fillStyle = glassG; ctx.fill();
  ctx.save(); ctx.clip();
  const liqTop = y - bodyH * 0.72;
  const liqG = ctx.createLinearGradient(x - w / 2, liqTop, x + w / 2, y);
  liqG.addColorStop(0, liquidCol); liqG.addColorStop(0.58, liquidCol); liqG.addColorStop(1, 'rgba(10, 6, 16, 0.56)');
  ctx.fillStyle = liqG; ctx.fillRect(x - w, liqTop, w * 2, bodyH);
  ctx.fillStyle = 'rgba(255, 252, 236, 0.45)';
  ctx.beginPath(); ctx.ellipse(x, liqTop + 1, w * 0.46, 2.3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.40)';
  ctx.fillRect(x - w * 0.32, topY + neckH + 2, Math.max(2, w * 0.13), bodyH * 0.68);
  ctx.restore();
  ctx.strokeStyle = 'rgba(24, 18, 14, 0.6)'; ctx.lineWidth = 0.95; ctx.stroke();
  if (shape === 'tall') drawShadedPanel(ctx, x - neckW / 2, topY + 2, neckW, neckH, 2, 'rgba(230,242,250,0.4)', 'rgba(90,110,130,0.35)', 'rgba(24,18,14,0.52)', 0.8);
  if (cork) drawShadedPanel(ctx, x - neckW * 0.44, topY - 4, neckW * 0.88, 7, 2, '#c89b68', '#7d542d', SOFT_INK, 0.8);
  if (label) {
    const lw = Math.min(w * 0.88, 26);
    drawShadedPanel(ctx, x - lw / 2, y - bodyH * 0.55, lw, 11, 1.5, '#f6ebd2', '#d8c59e', 'rgba(60,40,20,0.5)', 0.7);
    ctx.fillStyle = '#382414'; ctx.font = '700 6.5px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(label, x, y - bodyH * 0.55 + 8);
  }
  ctx.restore();
}

export function drawLeatherBook(ctx, x, y, w, h, col, bandCol = '#dfba69', tiltDeg = 0, emblem = null) {
  ctx.save();
  ctx.translate(x + w / 2, y + h);
  if (tiltDeg) ctx.rotate((tiltDeg * Math.PI) / 180);
  rrect(ctx, -w / 2, -h, w, h, 2);
  ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = 'rgba(14, 8, 6, 0.26)'; ctx.fillRect(w * 0.12, -h, w * 0.38, h);
  ctx.fillStyle = 'rgba(255, 244, 218, 0.16)'; ctx.fillRect(-w / 2 + 1.5, -h + 1, 2, h - 2);
  ctx.fillStyle = bandCol; ctx.fillRect(-w / 2 + 1, -h + 5, w - 2, 1.8); ctx.fillRect(-w / 2 + 1, -9, w - 2, 1.8);
  if (emblem === 'star') { ctx.beginPath(); ctx.arc(0, -h * 0.52, 2.2, 0, Math.PI * 2); ctx.fill(); }
  rrect(ctx, -w / 2, -h, w, h, 2);
  ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
  ctx.restore();
}

export function drawOpenGrimoire(ctx, cx, cy, w = 114, h = 44, moonCrest = false) {
  drawContactShadow(ctx, cx, cy + h * 0.55, w * 0.55, 8, 0.42);
  // Perspective leather cover trapezoid
  ctx.fillStyle = '#5c1f1c';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.45, cy - h * 0.5); ctx.lineTo(cx + w * 0.45, cy - h * 0.5);
  ctx.lineTo(cx + w * 0.54, cy + h * 0.5); ctx.lineTo(cx - w * 0.54, cy + h * 0.5); ctx.closePath();
  ctx.fill(); ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 1.2; ctx.stroke();
  // Curved arched open parchment pages
  const page = (side) => {
    const g = ctx.createLinearGradient(cx, cy, cx + side * w * 0.48, cy);
    g.addColorStop(0, '#cfc0a0'); g.addColorStop(0.2, '#faf1dc'); g.addColorStop(1, '#e6d6b5');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx, cy - h * 0.42);
    ctx.quadraticCurveTo(cx + side * w * 0.24, cy - h * 0.58, cx + side * w * 0.42, cy - h * 0.44);
    ctx.lineTo(cx + side * w * 0.49, cy + h * 0.42);
    ctx.quadraticCurveTo(cx + side * w * 0.24, cy + h * 0.28, cx, cy + h * 0.44);
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(72,48,24,0.45)'; ctx.lineWidth = 0.8; ctx.stroke();
  };
  page(-1); page(1);
  // Crimson satin ribbon bookmark draping off spine
  ctx.fillStyle = '#b82e36';
  ctx.beginPath(); ctx.moveTo(cx - 2, cy + h * 0.42); ctx.lineTo(cx + 3, cy + h * 0.42); ctx.lineTo(cx + 6, cy + h * 0.72); ctx.lineTo(cx + 1, cy + h * 0.65); ctx.lineTo(cx - 3, cy + h * 0.72); ctx.closePath(); ctx.fill();
  // Illuminated Left-Page Emblem (Sun vs Crescent Moon)
  const ex = cx - w * 0.23; const ey = cy - 1;
  if (moonCrest) {
    ctx.fillStyle = '#3c62a6'; ctx.beginPath(); ctx.arc(ex, ey, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f5ead0'; ctx.beginPath(); ctx.arc(ex + 4.5, ey - 1.5, 8.5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#d99832'; ctx.beginPath(); ctx.arc(ex, ey, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d99832'; ctx.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 9.5, ey + Math.sin(a) * 9.5); ctx.lineTo(ex + Math.cos(a) * 13, ey + Math.sin(a) * 13); ctx.stroke();
    }
  }
  // Right-page script calligraphy lines
  ctx.strokeStyle = 'rgba(66, 44, 24, 0.5)'; ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(cx + 9, cy + i * 6); ctx.lineTo(cx + w * 0.39, cy + i * 6 + 1); ctx.stroke();
  }
}

export function drawBrassClock(ctx, x, y, r, hrDeg, minDeg, rimCol = '#d6aa55', faceCol = '#f7ecd4') {
  ctx.save();
  const rg = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  rg.addColorStop(0, '#f5d98e'); rg.addColorStop(0.5, rimCol); rg.addColorStop(1, '#755320');
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = rg; ctx.fill();
  ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1; ctx.stroke();
  const fg = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, 1, x, y, r * 0.84);
  fg.addColorStop(0, '#fffaf0'); fg.addColorStop(0.75, faceCol); fg.addColorStop(1, '#d4c29e');
  ctx.beginPath(); ctx.arc(x, y, r * 0.82, 0, Math.PI * 2); ctx.fillStyle = fg; ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.strokeStyle = '#332214'; ctx.lineWidth = i % 3 === 0 ? 1.4 : 0.75;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * (i % 3 === 0 ? 0.56 : 0.65), y + Math.sin(a) * r * (i % 3 === 0 ? 0.56 : 0.65));
    ctx.lineTo(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74); ctx.stroke();
  }
  const hand = (deg, len, lw) => {
    const a = ((deg - 90) * Math.PI) / 180;
    ctx.strokeStyle = '#26160c'; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
  };
  hand(hrDeg, r * 0.44, 2); hand(minDeg, r * 0.62, 1.3);
  ctx.fillStyle = '#9e3828'; ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x, y, r * 0.66, -Math.PI * 0.82, -Math.PI * 0.4); ctx.stroke();
  ctx.restore();
}

export function drawCandle(ctx, x, y, h = 28, lit = true, haloR = 56, waxCol = '#f4ead4') {
  drawContactShadow(ctx, x, y + 1, 10, 3.5, 0.34);
  drawShadedPanel(ctx, x - 9, y - 3, 18, 4, 2, '#eac46e', '#876022', SOFT_INK, 0.8);
  drawShadedPanel(ctx, x - 4.5, y - h - 2, 9, h, 2, waxCol, '#c7b593', SOFT_INK, 0.8);
  ctx.strokeStyle = '#24170e'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x, y - h - 2); ctx.lineTo(x, y - h - 5); ctx.stroke();
  if (lit) {
    drawGlowHalo(ctx, x, y - h - 10, haloR, 'rgba(255, 210, 120, 0.44)', 'rgba(255, 145, 58, 0.16)');
    ctx.fillStyle = '#ffaa38';
    ctx.beginPath(); ctx.moveTo(x, y - h - 16); ctx.quadraticCurveTo(x + 5, y - h - 8, x, y - h - 4); ctx.quadraticCurveTo(x - 5, y - h - 8, x, y - h - 16); ctx.fill();
    ctx.fillStyle = '#fff9d6'; ctx.beginPath(); ctx.ellipse(x, y - h - 8.5, 1.8, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawOwl(ctx, x, y, scale = 1, eyesOpen = false, snowy = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  drawContactShadow(ctx, 0, 16, 12, 4, 0.34);
  // Layered feathered body & folded wings
  const bodyCol = snowy ? '#ede8dc' : '#c9b496';
  const wingCol = snowy ? '#b8b0a0' : '#8a6f50';
  ctx.fillStyle = bodyCol; ctx.beginPath(); ctx.ellipse(0, 3, 11, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
  // Folded wing plumage
  ctx.fillStyle = wingCol;
  ctx.beginPath(); ctx.ellipse(-7, 5, 5, 11, 0.18, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(7, 5, 5, 11, -0.18, 0, Math.PI * 2); ctx.fill();
  // Subtle breast feather chevrons
  ctx.strokeStyle = 'rgba(72, 56, 40, 0.36)'; ctx.lineWidth = 0.85;
  for (const [fx, fy] of [[-3, 3], [3, 3], [0, 8], [-3, 12], [3, 12]]) {
    ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0.2, Math.PI - 0.2); ctx.stroke();
  }
  // Head, ear tufts & heart facial disc
  ctx.fillStyle = bodyCol; ctx.beginPath(); ctx.arc(0, -9, 9, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.stroke();
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(s * 4, -15); ctx.lineTo(s * 9, -20); ctx.lineTo(s * 8, -11); ctx.closePath(); ctx.fillStyle = wingCol; ctx.fill();
  }
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.ellipse(0, -8, 7.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  if (eyesOpen) {
    ctx.fillStyle = '#f2be44'; ctx.beginPath(); ctx.arc(-3.2, -9, 2.8, 0, Math.PI * 2); ctx.arc(3.2, -9, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#141418'; ctx.beginPath(); ctx.arc(-3.2, -9, 1.3, 0, Math.PI * 2); ctx.arc(3.2, -9, 1.3, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = '#241810'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(-3.2, -9, 2.3, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.beginPath(); ctx.arc(3.2, -9, 2.3, 0.2, Math.PI - 0.2); ctx.stroke();
  }
  ctx.fillStyle = '#df9a34'; ctx.beginPath(); ctx.moveTo(-2, -6); ctx.lineTo(2, -6); ctx.lineTo(0, -2.5); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawLushPlant(ctx, x, y, scale = 1, potCol = '#b85c38', blooms = null) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  drawContactShadow(ctx, 0, 2, 18, 5, 0.34);
  const pg = ctx.createLinearGradient(-15, -24, 15, 0);
  pg.addColorStop(0, '#dc7b52'); pg.addColorStop(0.5, potCol); pg.addColorStop(1, '#6e301a');
  ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(14, -22); ctx.lineTo(10, 0); ctx.lineTo(-10, 0); ctx.closePath();
  ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
  drawShadedPanel(ctx, -16, -27, 32, 6, 2, '#e2845a', '#8c3d22', SOFT_INK, 0.85);
  const leaves = [[-16, -34, -0.7, '#224c30'], [15, -35, 0.7, '#224c30'], [0, -44, 0, '#275938'], [-11, -39, -0.45, '#3b7a48'], [11, -40, 0.45, '#3b7a48'], [-4, -46, -0.15, '#4e9658'], [5, -45, 0.2, '#5da864'], [0, -37, 0.05, '#76bf72']];
  for (const [lx, ly, rot, col] of leaves) {
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(rot);
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (blooms) {
    for (const [bx, by] of [[-11, -42], [10, -44], [0, -50]]) {
      ctx.fillStyle = blooms; ctx.beginPath(); ctx.arc(bx, by, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff3b8'; ctx.beginPath(); ctx.arc(bx, by, 1.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

export function drawPorcelainCup(ctx, x, y, stripeCol = '#2c5b8c', steam = true) {
  drawContactShadow(ctx, x, y + 3, 18, 4.5, 0.34);
  const sg = ctx.createLinearGradient(x - 18, y, x + 18, y);
  sg.addColorStop(0, '#fffaf0'); sg.addColorStop(1, '#c9bda8');
  ctx.beginPath(); ctx.ellipse(x, y + 1, 18, 4.2, 0, 0, Math.PI * 2); ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.strokeStyle = '#efe5d2'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x + 11, y - 9, 5, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
  const cg = ctx.createLinearGradient(x - 11, y - 16, x + 11, y);
  cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.6, '#f2eadb'); cg.addColorStop(1, '#bfb39d');
  ctx.beginPath(); ctx.moveTo(x - 11, y - 16); ctx.lineTo(x + 11, y - 16);
  ctx.quadraticCurveTo(x + 10, y, x, y); ctx.quadraticCurveTo(x - 10, y, x - 11, y - 16);
  ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
  ctx.fillStyle = stripeCol; ctx.fillRect(x - 10.5, y - 13, 21, 2.4);
  if (steam) {
    ctx.strokeStyle = 'rgba(255, 248, 232, 0.48)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    for (const ox of [-4, 2]) {
      ctx.beginPath(); ctx.moveTo(x + ox, y - 20); ctx.bezierCurveTo(x + ox - 4, y - 27, x + ox + 4, y - 34, x + ox, y - 41); ctx.stroke();
    }
  }
}

export function drawSleepingCat(ctx, x, y, coat = '#d8823c', belly = '#f5d2a4', faceRight = true, tailUp = false) {
  ctx.save(); ctx.translate(x, y); if (!faceRight) ctx.scale(-1, 1);
  drawContactShadow(ctx, 0, 2, 24, 6, 0.36);
  ctx.strokeStyle = coat; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) { ctx.moveTo(-16, -6); ctx.bezierCurveTo(-27, -13, -27, -28, -16, -30); }
  else { ctx.moveTo(-16, -4); ctx.bezierCurveTo(-24, -1, -24, 5, -10, 4); }
  ctx.stroke();
  const bg = ctx.createRadialGradient(-4, -14, 2, 0, -8, 22);
  bg.addColorStop(0, belly); bg.addColorStop(0.55, coat); bg.addColorStop(1, '#7a4118');
  ctx.beginPath(); ctx.ellipse(-2, -9, 19, 11, 0, 0, Math.PI * 2); ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
  // Subtle tabby stripes along back
  ctx.strokeStyle = 'rgba(84, 42, 16, 0.42)'; ctx.lineWidth = 1.8;
  for (const sx of [-9, -3, 3]) { ctx.beginPath(); ctx.moveTo(sx, -18); ctx.quadraticCurveTo(sx - 2, -12, sx + 1, -7); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(13, -13, 9.5, 0, Math.PI * 2); ctx.fillStyle = coat; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
  for (const [ex, ey] of [[8, -20], [17, -20]]) {
    ctx.beginPath(); ctx.moveTo(ex - 3.5, ey + 3); ctx.lineTo(ex, ey - 5); ctx.lineTo(ex + 3.5, ey + 3); ctx.closePath();
    ctx.fillStyle = coat; ctx.fill(); ctx.stroke();
  }
  ctx.strokeStyle = '#2c180c'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(11, -13, 2.2, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.beginPath(); ctx.arc(17, -13, 2.2, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.fillStyle = '#f2c85b'; ctx.beginPath(); ctx.arc(11, -4, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawPlateFinish(ctx, w, h) {
  ctx.save(); ctx.globalAlpha = 0.42; ctx.fillStyle = getPattern(ctx, 'paper'); ctx.fillRect(0, 0, w, h); ctx.restore();
  const vg = ctx.createRadialGradient(w / 2, h / 2, w * 0.34, w / 2, h / 2, w * 0.68);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(8, 5, 3, 0.34)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(232, 196, 116, 0.46)'; ctx.lineWidth = 1.2;
  const m = 9; const len = 14;
  for (const [cx, cy, dx, dy] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(cx + dx * len, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + dy * len); ctx.stroke();
  }
}
