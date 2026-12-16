// Shared Ligne Claire (Herge / Bande Dessinee) graphic primitives — uniform ink contours, cel fills, and 2-step cast shadows.

import { getHalftonePattern } from './textures.js';

export const INK = '#1d1614';
export const INK_SOFT = '#382a23';

export function inkRect(ctx, x, y, w, h, r, fill, lw = 1.9, stroke = INK) {
  ctx.beginPath();
  if (r) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function inkCircle(ctx, cx, cy, r, fill, lw = 1.9, stroke = INK) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function inkPoly(ctx, pts, fill, lw = 1.9, stroke = INK, close = true) {
  if (!pts.length) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  if (close) ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

// 2-step graphic cel shadow (crisp flat polygon or ellipse, no muddy blur)
export function celShadow(ctx, cx, cy, rx, ry, color = 'rgba(24, 16, 14, 0.24)') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function halftoneBand(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = getHalftonePattern(ctx);
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

export function celSky(ctx, topColor, midColor, lowColor, h = 280) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, topColor);
  g.addColorStop(0.62, midColor);
  g.addColorStop(1, lowColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 600, h);
}

export function celCloud(ctx, cx, cy, scale = 1, fill = '#fbf5e8') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-34, 8);
  ctx.arc(-20, 0, 14, Math.PI * 0.65, Math.PI * 1.75);
  ctx.arc(0, -8, 17, Math.PI * 1.05, Math.PI * 1.92);
  ctx.arc(20, 0, 13, Math.PI * 1.2, Math.PI * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawPlanks(ctx, x, y, w, h, baseColor, shadowColor, count = 5) {
  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, w, h);
  // Graphic lower cel shadow strip
  ctx.fillStyle = shadowColor;
  ctx.fillRect(x, y + h * 0.65, w, h * 0.35);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  const step = h / count;
  for (let i = 1; i < count; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y + i * step);
    ctx.lineTo(x + w, y + i * step);
    ctx.stroke();
  }
  ctx.strokeRect(x, y, w, h);
}

export function drawClock(ctx, cx, cy, r, hourDeg, minDeg, rim = '#d9a441', dial = '#fbf4e1', numeral = false) {
  ctx.save();
  ctx.translate(cx, cy);
  inkCircle(ctx, 0, 0, r + 4, rim, 1.9);
  inkCircle(ctx, 0, 0, r, dial, 1.4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const major = i % 3 === 0;
    ctx.strokeStyle = INK;
    ctx.lineWidth = major ? 2 : 1.1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * (major ? 0.7 : 0.8), Math.sin(a) * r * (major ? 0.7 : 0.8));
    ctx.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92);
    ctx.stroke();
  }
  if (numeral) {
    ctx.fillStyle = INK;
    ctx.font = `700 ${Math.max(7, Math.round(r * 0.34))}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('XII', 0, -r * 0.52);
  }
  const hr = ((hourDeg - 90) * Math.PI) / 180;
  const mr = ((minDeg - 90) * Math.PI) / 180;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hr) * r * 0.52, Math.sin(hr) * r * 0.52);
  ctx.stroke();
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(mr) * r * 0.76, Math.sin(mr) * r * 0.76);
  ctx.stroke();
  inkCircle(ctx, 0, 0, 2.5, '#c9382e', 1);
  ctx.restore();
}

export function drawGear(ctx, cx, cy, outerR, teeth = 10, rot = 0, fill = '#dfa844', hole = '#274c41') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  const innerR = outerR * 0.77;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.24) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.56) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.8) / teeth) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    else ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  ctx.stroke();
  inkCircle(ctx, 0, 0, outerR * 0.48, hole, 1.5);
  ctx.strokeStyle = fill;
  ctx.lineWidth = Math.max(2.5, outerR * 0.12);
  for (let s = 0; s < 4; s++) {
    const sa = (s * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(sa) * outerR * 0.14, Math.sin(sa) * outerR * 0.14);
    ctx.lineTo(Math.cos(sa) * outerR * 0.47, Math.sin(sa) * outerR * 0.47);
    ctx.stroke();
  }
  inkCircle(ctx, 0, 0, outerR * 0.18, '#f6dd9c', 1.3);
  ctx.restore();
}

export function drawBooks(ctx, x, y, books) {
  let cx = x;
  for (const b of books) {
    const ty = y - b.h;
    inkRect(ctx, cx, ty, b.w, b.h, 2, b.color, 1.5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.fillRect(cx + 2, ty + 2, 2.5, b.h - 4);
    ctx.strokeStyle = '#f2cf7e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + 2, ty + 7);
    ctx.lineTo(cx + b.w - 2, ty + 7);
    ctx.moveTo(cx + 2, y - 8);
    ctx.lineTo(cx + b.w - 2, y - 8);
    ctx.stroke();
    cx += b.w + 1;
  }
}

export function drawFoliage(ctx, cx, cy, count, r, dark = '#367448', light = '#63a867', phase = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < count; i++) {
    const a = phase + (i / count) * Math.PI * 2;
    const len = r * (0.76 + (i % 3) * 0.14);
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? dark : light;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
    ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill, stroke = INK) {
  ctx.save();
  ctx.beginPath();
  let rot = -Math.PI / 2;
  const step = Math.PI / spikes;
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSignage(ctx, x, y, w, h, text, bg = '#f7ecd4', fg = INK, border = INK, fontSize = 10) {
  inkRect(ctx, x, y, w, h, 3, bg, 1.8, border);
  ctx.fillStyle = fg;
  ctx.font = `800 ${fontSize}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
}

export function drawBuntingFlag(ctx, x, y, w, h, color) {
  inkPoly(ctx, [[x, y], [x + w, y], [x + w / 2, y + h]], color, 1.5);
}

export function drawPineTree(ctx, cx, baseY, h, green = '#2e634e', snow = true) {
  inkPoly(ctx, [[cx, baseY - h], [cx - h * 0.36, baseY], [cx + h * 0.36, baseY]], green, 1.6);
  if (snow) {
    inkPoly(ctx, [[cx, baseY - h], [cx - h * 0.16, baseY - h * 0.56], [cx + h * 0.16, baseY - h * 0.56]], '#f4f8fc', 1.2);
  }
}

export function drawSunbeam(ctx, x1, y1, x2, y2, topHalf, botHalf, color = 'rgba(255, 245, 198, 0.2)') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1 - topHalf, y1);
  ctx.lineTo(x1 + topHalf, y1);
  ctx.lineTo(x2 + botHalf, y2);
  ctx.lineTo(x2 - botHalf, y2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawGlowDisc(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWindowArch(ctx, cx, topY, r, bottomY, fillFn) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - r, bottomY);
  ctx.lineTo(cx - r, topY + r);
  ctx.arc(cx, topY + r, r, Math.PI, 0, false);
  ctx.lineTo(cx + r, bottomY);
  ctx.closePath();
  ctx.clip();
  fillFn();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - r, bottomY);
  ctx.lineTo(cx - r, topY + r);
  ctx.arc(cx, topY + r, r, Math.PI, 0, false);
  ctx.lineTo(cx + r, bottomY);
  ctx.closePath();
  ctx.stroke();
}
