// High-density Ligne Claire architectural, texture, and storytelling prop builders shared across all 12 folio plates.

import { celShadow, drawFoliage, INK, inkCircle, inkPoly, inkRect } from './drawing.js';

export function drawMasonryWall(ctx, x, y, w, h, base, alt, rows = 6, cols = 10) {
  inkRect(ctx, x, y, w, h, 0, base, 1.7);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const rh = h / rows;
  const cw = w / cols;
  ctx.lineWidth = 1.1;
  for (let r = 0; r < rows; r++) {
    const py = y + r * rh;
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const px = x + c * cw + off;
      if ((r * 7 + c * 3) % 5 === 0) {
        ctx.fillStyle = alt;
        ctx.fillRect(px, py, cw, rh);
      }
      ctx.strokeStyle = 'rgba(34, 22, 16, 0.36)';
      ctx.strokeRect(px, py, cw, rh);
    }
  }
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  ctx.strokeRect(x, y, w, h);
}

export function drawTimberWall(ctx, x, y, w, h, base, dark, railY = 0, plankW = 42) {
  inkRect(ctx, x, y, w, h, 0, base, 0);
  // 2-step cel upper cornice shadow
  ctx.fillStyle = dark;
  ctx.fillRect(x, y, w, 18);
  ctx.fillRect(x, y + h - 22, w, 22);
  ctx.strokeStyle = 'rgba(26, 15, 10, 0.42)';
  ctx.lineWidth = 1.3;
  for (let px = x + plankW; px < x + w; px += plankW) {
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + h);
    ctx.stroke();
  }
  if (railY > y && railY < y + h) {
    inkRect(ctx, x, railY, w, 9, 0, dark, 1.5);
  }
}

export function drawPerspectiveFloor(ctx, x, y, w, h, lightCol, accentCol, rows = 5, cols = 9) {
  inkRect(ctx, x, y, w, h, 0, lightCol, 1.6);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const rh = h / rows;
  const cw = w / cols;
  for (let r = 0; r < rows; r++) {
    const py = y + r * rh;
    const shift = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      if ((c + r) % 2 === 0) {
        ctx.fillStyle = accentCol;
        ctx.fillRect(x + c * cw + shift, py, cw, rh);
      }
    }
    ctx.strokeStyle = 'rgba(42, 28, 18, 0.42)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }
  // Subtle converging perspective joints
  const vanishX = x + w * 0.5;
  ctx.strokeStyle = 'rgba(42, 28, 18, 0.34)';
  for (let c = 0; c <= cols; c++) {
    const topX = x + c * cw;
    const botX = vanishX + (topX - vanishX) * 1.48;
    ctx.beginPath();
    ctx.moveTo(topX, y);
    ctx.lineTo(botX, y + h);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawTiledRoof(ctx, x1, y1, x2, y2, apexX, apexY, baseCol, shadeCol) {
  inkPoly(ctx, [[x1, y1], [apexX, apexY], [x2, y2]], baseCol, 2);
  // Crisp right-slope cel shadow
  inkPoly(ctx, [[apexX, apexY], [x2, y2], [apexX + (x2 - apexX) * 0.25, y2]], shadeCol, 0);
  // Horizontal roof tile courses
  ctx.strokeStyle = 'rgba(34, 16, 12, 0.45)';
  ctx.lineWidth = 1.3;
  for (let t = 0.25; t < 0.96; t += 0.22) {
    const lx = apexX + (x1 - apexX) * t;
    const rx = apexX + (x2 - apexX) * t;
    const ty = apexY + (y1 - apexY) * t;
    ctx.beginPath();
    ctx.moveTo(lx, ty);
    ctx.lineTo(rx, ty);
    ctx.stroke();
  }
  inkPoly(ctx, [[x1, y1], [apexX, apexY], [x2, y2]], null, 2);
}

export function drawOceanBands(ctx, x, y, w, h, topCol, midCol, deepCol, foamCol = '#a8e2f5') {
  ctx.fillStyle = topCol;
  ctx.fillRect(x, y, w, h * 0.28);
  ctx.fillStyle = midCol;
  ctx.fillRect(x, y + h * 0.28, w, h * 0.36);
  ctx.fillStyle = deepCol;
  ctx.fillRect(x, y + h * 0.64, w, h * 0.36);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.stroke();

  // Crisp graphic wave crests & horizon glint
  ctx.strokeStyle = foamCol;
  ctx.lineWidth = 1.6;
  for (let r = 0; r < 6; r++) {
    const wy = y + 12 + r * ((h - 22) / 6);
    for (let c = 0; c < 4; c++) {
      const wx = x + 18 + ((r * 67 + c * 145) % Math.max(40, w - 64));
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.quadraticCurveTo(wx + 14, wy - 3.5, wx + 28, wy);
      ctx.stroke();
    }
  }
}

export function drawHangingVine(ctx, x, y, len, leafDark = '#2f6e44', leafLight = '#5fa868', bloomCol = null) {
  ctx.strokeStyle = '#254f34';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 8, y + len * 0.5, x - 4, y + len);
  ctx.stroke();
  for (let d = 12; d < len; d += 15) {
    const side = (Math.floor(d / 15) % 2 === 0 ? 1 : -1);
    const lx = x + side * 6;
    const ly = y + d;
    ctx.fillStyle = side > 0 ? leafDark : leafLight;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 7, 3.6, side * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    if (bloomCol && d % 30 < 15) inkCircle(ctx, lx + side * 2, ly - 1, 3.5, bloomCol, 1);
  }
}

export function drawCoastalVillage(ctx, xStart, xEnd, baseY, wallCol = '#f2e8d4', roofCol = '#cf5c3e') {
  let x = xStart;
  let i = 0;
  while (x < xEnd - 22) {
    const bw = 20 + (i % 3) * 8;
    const bh = 18 + ((i * 7) % 4) * 7;
    inkRect(ctx, x, baseY - bh, bw, bh, 0, wallCol, 1.3);
    inkPoly(ctx, [[x - 2, baseY - bh], [x + bw / 2, baseY - bh - 9], [x + bw + 2, baseY - bh]], roofCol, 1.2);
    ctx.fillStyle = '#29405c';
    ctx.fillRect(x + bw * 0.35, baseY - bh + 5, 4, 6);
    x += bw - 2;
    i++;
  }
}

export function drawKakemonoScroll(ctx, x, y, w, h, silkCol = '#f2e6ca', borderCol = '#47665c') {
  celShadow(ctx, x + w / 2 + 3, y + h / 2 + 4, w * 0.52, h * 0.5, 'rgba(14, 12, 16, 0.32)');
  inkRect(ctx, x - 5, y - 4, w + 10, 6, 3, '#3b261b', 1.4);
  inkRect(ctx, x, y + 2, w, h, 1, borderCol, 1.6);
  inkRect(ctx, x + 5, y + 12, w - 10, h - 22, 1, silkCol, 1.2);
  inkRect(ctx, x - 6, y + h, w + 12, 7, 3, '#3b261b', 1.5);
  // Stylized ink mountain + calligraphy strokes inside scroll
  inkPoly(ctx, [[x + 8, y + h - 18], [x + w * 0.45, y + h * 0.46], [x + w - 8, y + h - 18]], '#3e4d63', 1.2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.72, y + 20);
  ctx.lineTo(x + w * 0.72, y + 42);
  ctx.stroke();
  inkRect(ctx, x + w * 0.67, y + 46, 6, 6, 1, '#d13a32', 0);
}

export function drawQuayProps(ctx, x, y) {
  // Slatted wooden harbor crate + iron-hooped barrel + coiled mooring rope
  celShadow(ctx, x + 28, y + 36, 46, 8);
  inkRect(ctx, x, y + 4, 34, 30, 2, '#b8824c', 1.7);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x, y + 4);
  ctx.lineTo(x + 34, y + 34);
  ctx.moveTo(x + 34, y + 4);
  ctx.lineTo(x, y + 34);
  ctx.stroke();

  // Barrel beside crate
  inkRect(ctx, x + 38, y - 2, 26, 36, 8, '#8a5532', 1.7);
  ctx.fillStyle = '#363c44';
  ctx.fillRect(x + 39, y + 6, 24, 4);
  ctx.fillRect(x + 39, y + 22, 24, 4);

  // Coiled rope
  for (let r = 11; r >= 5; r -= 3) inkCircle(ctx, x + 78, y + 26, r, null, 2.5, '#d6b376');
  inkCircle(ctx, x + 78, y + 26, 12.5, null, 1.3, INK);
}

export function drawStepLadder(ctx, x, y, h) {
  ctx.strokeStyle = '#7d5232';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 14, y + h);
  ctx.moveTo(x + 26, y);
  ctx.lineTo(x + 40, y + h);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  for (let sy = y + 14; sy < y + h - 8; sy += 16) {
    const t = (sy - y) / h;
    inkRect(ctx, x - 14 * t, sy, 26 + 28 * t, 5, 1, '#a67144', 1.3);
  }
}

export function drawWashiAndChisels(ctx, x, y) {
  // Stacked handmade washi paper reams tied with crimson cord
  celShadow(ctx, x + 32, y + 28, 36, 6);
  for (let i = 0; i < 4; i++) {
    inkRect(ctx, x, y + 18 - i * 5, 64, 7, 1, i % 2 === 0 ? '#faf2df' : '#eee3c8', 1.2);
  }
  ctx.strokeStyle = '#cf3a32';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + 32, y + 2);
  ctx.lineTo(x + 32, y + 26);
  ctx.stroke();
  // Woodblock carving gouge chisels beside stack
  [0, 12].forEach((dy, idx) => {
    inkRect(ctx, x + 72, y + 6 + dy, 26, 6, 2, idx === 0 ? '#a86436' : '#6c4228', 1.3);
    inkPoly(ctx, [[x + 98, y + 7 + dy], [x + 114, y + 9 + dy], [x + 98, y + 11 + dy]], '#cfd8e3', 1.2);
  });
}

export function drawHangingLantern(ctx, x, y, bodyCol = '#f5be5b', capCol = '#2a221d') {
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, y);
  ctx.stroke();
  inkRect(ctx, x - 9, y, 18, 22, 7, bodyCol, 1.7);
  inkRect(ctx, x - 6, y - 4, 12, 5, 2, capCol, 1.3);
  inkCircle(ctx, x, y + 11, 5, 'rgba(255, 250, 214, 0.72)', 0);
}
