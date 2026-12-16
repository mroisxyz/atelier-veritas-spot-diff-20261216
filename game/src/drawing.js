// Shared Ligne Claire storybook-gouache drawing primitives for Atelier Veritas scenes.

export const INK_DARK = '#211814';
export const INK_WARM = '#34241a';

export function fillRoundedRect(ctx, x, y, w, h, r, fill, stroke = INK_DARK, lineWidth = 1.6) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function drawWoodPlanks(ctx, x, y, w, h, topColor, bottomColor, plankCount = 5) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, topColor);
  grad.addColorStop(1, bottomColor);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = 'rgba(28, 16, 8, 0.35)';
  ctx.lineWidth = 1.2;
  const step = h / plankCount;
  for (let i = 1; i < plankCount; i++) {
    const py = y + i * step;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }

  // Subtle wood grain waves
  ctx.strokeStyle = 'rgba(255, 224, 178, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i < plankCount; i++) {
    const midY = y + (i + 0.5) * step;
    ctx.beginPath();
    ctx.moveTo(x + 8, midY);
    ctx.bezierCurveTo(x + w * 0.33, midY - 3, x + w * 0.66, midY + 3, x + w - 8, midY - 1);
    ctx.stroke();
  }
}

export function drawLightShaft(ctx, x1, y1, x2, y2, spreadTop, spreadBottom, colorTop, colorBottom) {
  ctx.save();
  const grad = ctx.createLinearGradient(x1, y1, x2, y2);
  grad.addColorStop(0, colorTop);
  grad.addColorStop(1, colorBottom);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x1 - spreadTop, y1);
  ctx.lineTo(x1 + spreadTop, y1);
  ctx.lineTo(x2 + spreadBottom, y2);
  ctx.lineTo(x2 - spreadBottom, y2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSoftShadow(ctx, cx, cy, rx, ry, alpha = 0.28) {
  ctx.save();
  ctx.fillStyle = `rgba(18, 11, 7, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBrassGear(ctx, cx, cy, outerR, teeth = 10, rotation = 0, bodyColor = '#d4a34a', centerColor = '#5e4321') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);

  const innerR = outerR * 0.78;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.25) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.55) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.8) / teeth) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    else ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();

  const grad = ctx.createRadialGradient(-outerR * 0.25, -outerR * 0.25, 2, 0, 0, outerR);
  grad.addColorStop(0, '#f4d68c');
  grad.addColorStop(0.65, bodyColor);
  grad.addColorStop(1, '#8c6222');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = INK_DARK;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Inner spokes cutout impression
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, 0, outerR * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Spokes
  ctx.strokeStyle = bodyColor;
  ctx.lineWidth = Math.max(2, outerR * 0.12);
  for (let s = 0; s < 4; s++) {
    const sa = (s * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(sa) * outerR * 0.14, Math.sin(sa) * outerR * 0.14);
    ctx.lineTo(Math.cos(sa) * outerR * 0.48, Math.sin(sa) * outerR * 0.48);
    ctx.stroke();
  }

  // Center axle jewel
  ctx.fillStyle = '#f8e3aa';
  ctx.beginPath();
  ctx.arc(0, 0, outerR * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK_DARK;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
}

export function drawClockFace(ctx, cx, cy, r, hourAngleDeg, minuteAngleDeg, rimColor = '#c99742', faceColor = '#f7ecd5') {
  ctx.save();
  ctx.translate(cx, cy);

  // Brass casing
  ctx.fillStyle = rimColor;
  ctx.beginPath();
  ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK_DARK;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Ivory dial
  ctx.fillStyle = faceColor;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6c5131';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // 12 hour ticks
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const major = i % 3 === 0;
    const r0 = major ? r * 0.7 : r * 0.8;
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = major ? 2 : 1.1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * (r * 0.92), Math.sin(a) * (r * 0.92));
    ctx.stroke();
  }

  // Hour hand
  const hRad = ((hourAngleDeg - 90) * Math.PI) / 180;
  ctx.strokeStyle = INK_DARK;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hRad) * r * 0.52, Math.sin(hRad) * r * 0.52);
  ctx.stroke();

  // Minute hand
  const mRad = ((minuteAngleDeg - 90) * Math.PI) / 180;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(mRad) * r * 0.76, Math.sin(mRad) * r * 0.76);
  ctx.stroke();

  // Center pin
  ctx.fillStyle = '#c43e32';
  ctx.beginPath();
  ctx.arc(0, 0, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBookRow(ctx, x, y, books) {
  let cursorX = x;
  for (const b of books) {
    const topY = y - b.h;
    fillRoundedRect(ctx, cursorX, topY, b.w, b.h, 2, b.color, INK_DARK, 1.3);
    // Spine gold bands
    ctx.strokeStyle = 'rgba(246, 215, 142, 0.72)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cursorX + 2, topY + 7);
    ctx.lineTo(cursorX + b.w - 2, topY + 7);
    ctx.moveTo(cursorX + 2, y - 8);
    ctx.lineTo(cursorX + b.w - 2, y - 8);
    ctx.stroke();
    // Highlight edge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(cursorX + 1.5, topY + 2, 2.5, b.h - 4);
    cursorX += b.w + 1;
  }
}

export function drawLeafCluster(ctx, cx, cy, count, radius, baseColor, lightColor, seedAngle = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < count; i++) {
    const a = seedAngle + (i / count) * Math.PI * 2;
    const len = radius * (0.75 + (i % 3) * 0.16);
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? baseColor : lightColor;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
    ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function drawLanternGlow(ctx, cx, cy, outerR, coreColor, glowColor) {
  ctx.save();
  const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, outerR);
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.42, glowColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawStarShape(ctx, cx, cy, spikes, outerR, innerR, fill, stroke = null) {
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
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.restore();
}
