// True 1-point perspective architectural dioramas, stained glass, hearths, chandeliers, drapery & organic brushwork.

import { getPattern } from './materials.js';
import { drawContactShadow, drawGlowHalo, drawLeatherBook, drawShadedPanel, SOFT_INK } from './painter.js';
import { mulberry32 } from './prng.js';

export function drawPerspectiveRoom(ctx, bx, by, bw, bh, pal, wallMat = 'mahogany', floorMat = 'oak') {
  const rx = bx + bw;
  const by2 = by + bh;

  // 1. Back wall with soft radial center warmth
  const bg = ctx.createRadialGradient(bx + bw * 0.5, by + bh * 0.45, 24, bx + bw * 0.5, by + bh * 0.5, bw * 0.72);
  bg.addColorStop(0, pal.backHi);
  bg.addColorStop(1, pal.backLo);
  ctx.fillStyle = bg;
  ctx.fillRect(bx, by, bw, bh);
  if (wallMat) {
    ctx.save(); ctx.globalAlpha = 0.42; ctx.fillStyle = getPattern(ctx, wallMat); ctx.fillRect(bx, by, bw, bh); ctx.restore();
  }

  // 2. Receding coffered ceiling & exposed rafters
  const cg = ctx.createLinearGradient(0, 0, 0, by);
  cg.addColorStop(0, pal.ceilLo); cg.addColorStop(1, pal.ceilHi);
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(600, 0); ctx.lineTo(rx, by); ctx.lineTo(bx, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18, 10, 6, 0.55)'; ctx.lineWidth = 4;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    ctx.beginPath(); ctx.moveTo(t * 600, 0); ctx.lineTo(bx + t * bw, by); ctx.stroke();
  }

  // 3. Left & right angled perspective walls with recessed wainscoting panels & corner AO
  const sideWall = (pts, gx1, gx2) => {
    const g = ctx.createLinearGradient(gx1, 0, gx2, 0);
    g.addColorStop(0, pal.sideLo); g.addColorStop(1, pal.sideHi);
    ctx.fillStyle = g;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath(); ctx.fill();
    if (wallMat) {
      ctx.save(); ctx.clip(); ctx.globalAlpha = 0.38; ctx.fillStyle = getPattern(ctx, wallMat); ctx.fillRect(0, 0, 600, 480); ctx.restore();
    }
    ctx.strokeStyle = 'rgba(14, 8, 4, 0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  };
  sideWall([[0, 0], [bx, by], [bx, by2], [0, 480]], 0, bx);
  sideWall([[600, 0], [rx, by], [rx, by2], [600, 480]], 600, rx);

  // Subtle dado molding running along perspective walls
  ctx.strokeStyle = 'rgba(232, 196, 116, 0.22)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 360); ctx.lineTo(bx, by2 - 66); ctx.lineTo(rx, by2 - 66); ctx.lineTo(600, 360);
  ctx.stroke();

  // 4. Converging 1-point perspective oak/stone floor
  const fg = ctx.createLinearGradient(0, by2, 0, 480);
  fg.addColorStop(0, pal.floorLo); fg.addColorStop(0.5, pal.floorMid); fg.addColorStop(1, pal.floorHi);
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.moveTo(bx, by2); ctx.lineTo(rx, by2); ctx.lineTo(600, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.clip();
  if (floorMat) { ctx.globalAlpha = 0.34; ctx.fillStyle = getPattern(ctx, floorMat); ctx.fillRect(0, by2, 600, 480 - by2); }
  ctx.strokeStyle = 'rgba(22, 12, 6, 0.32)'; ctx.lineWidth = 1.1;
  // Converging plank lines toward vanishing center
  for (let i = -2; i <= 10; i++) {
    const t = i / 8;
    ctx.beginPath();
    ctx.moveTo(bx + t * bw, by2);
    ctx.lineTo(-90 + t * 780, 480);
    ctx.stroke();
  }
  for (const fy of [0.16, 0.36, 0.6, 0.84]) {
    const y = by2 + (480 - by2) * fy;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
  }
  ctx.restore();

  // Floorboard baseboard & deep wall-junction AO
  const ao = ctx.createLinearGradient(0, by2, 0, by2 + 22);
  ao.addColorStop(0, 'rgba(8, 4, 2, 0.56)'); ao.addColorStop(1, 'rgba(8, 4, 2, 0)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, by2, 600, 22);
  drawShadedPanel(ctx, bx, by2 - 6, bw, 7, 1, pal.trimHi || '#7d5434', pal.trimLo || '#3a2010', SOFT_INK, 0.8);
}

export function drawGothicArchFrame(ctx, stoneHi = '#3a2b22', stoneLo = '#160f0b', ivy = false) {
  // Subtle dark carved foreground arch framing top-left & top-right corners
  const drawCorner = (side) => {
    ctx.save();
    if (side < 0) { ctx.translate(600, 0); ctx.scale(-1, 1); }
    const g = ctx.createLinearGradient(0, 0, 92, 82);
    g.addColorStop(0, stoneLo); g.addColorStop(0.7, stoneHi); g.addColorStop(1, 'rgba(20,12,8,0.88)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(132, 0);
    ctx.bezierCurveTo(64, 10, 22, 54, 14, 134);
    ctx.lineTo(0, 134); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(232, 196, 116, 0.32)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(126, 2); ctx.bezierCurveTo(60, 14, 24, 56, 16, 130); ctx.stroke();
    if (ivy) {
      for (const [lx, ly, r] of [[78, 14, -0.5], [52, 26, 0.4], [32, 46, -0.4], [22, 74, 0.3], [16, 102, -0.3]]) {
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(r);
        ctx.fillStyle = '#2d5c3a'; ctx.beginPath(); ctx.ellipse(0, 0, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#589e64'; ctx.beginPath(); ctx.ellipse(-1, -2, 2.5, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  };
  drawCorner(1);
  drawCorner(-1);
}

export function drawHearthFireplace(ctx, x, y, w, h, lit = true) {
  // Carved limestone hearth & mantelpiece
  drawShadedPanel(ctx, x - 6, y, w + 12, 12, 3, '#b8a892', '#6e5e4b');
  drawShadedPanel(ctx, x, y + 12, w, h - 12, 2, '#9a8b78', '#54483a');
  // Recessed soot firebox arch
  const fx = x + 14; const fy = y + 26; const fw = w - 28; const fh = h - 26;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fx, y + h); ctx.lineTo(fx, fy + 16);
  ctx.quadraticCurveTo(fx + fw / 2, fy - 4, fx + fw, fy + 16);
  ctx.lineTo(fx + fw, y + h); ctx.closePath();
  ctx.fillStyle = '#140c08'; ctx.fill();
  ctx.clip();
  // Crossed birch logs
  ctx.strokeStyle = '#523420'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fx + 8, y + h - 8); ctx.lineTo(fx + fw - 8, y + h - 18);
  ctx.moveTo(fx + 10, y + h - 18); ctx.lineTo(fx + fw - 10, y + h - 7);
  ctx.stroke();
  if (lit) {
    // Glowing coal bed & multi-layered dancing flames
    drawGlowHalo(ctx, fx + fw / 2, y + h - 16, fw * 0.9, 'rgba(255, 130, 42, 0.75)', 'rgba(255, 72, 20, 0.25)');
    const flame = (ox, fw2, fh2, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(fx + fw / 2 + ox - fw2, y + h - 10);
      ctx.quadraticCurveTo(fx + fw / 2 + ox - fw2 * 0.5, y + h - 10 - fh2 * 0.65, fx + fw / 2 + ox, y + h - 10 - fh2);
      ctx.quadraticCurveTo(fx + fw / 2 + ox + fw2 * 0.5, y + h - 10 - fh2 * 0.65, fx + fw / 2 + ox + fw2, y + h - 10);
      ctx.closePath(); ctx.fill();
    };
    flame(-8, 12, 34, '#e85a20');
    flame(7, 11, 30, '#f27824');
    flame(0, 14, 42, '#ff9c32');
    flame(0, 8, 26, '#ffe67c');
    flame(0, 4, 15, '#fffbe0');
    // Rising golden sparks
    ctx.fillStyle = '#ffdf88';
    for (const [sx, sy] of [[-7, 46], [5, 54], [-2, 60], [10, 42]]) {
      ctx.beginPath(); ctx.arc(fx + fw / 2 + sx, y + h - sy, 1.3, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  // Warm firelight bounce wash onto nearby floor & wall
  if (lit) {
    drawGlowHalo(ctx, x + w / 2, y + h - 10, w * 1.65, 'rgba(255, 154, 62, 0.34)', 'rgba(255, 98, 32, 0.10)');
  }
}

export function drawStainedGlassWindow(ctx, cx, topY, w, h, skyStops, opts = {}) {
  const hw = w / 2;
  const botY = topY + h;
  const archY = topY + hw * 0.85;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - hw, botY); ctx.lineTo(cx - hw, archY);
  ctx.quadraticCurveTo(cx - hw, topY + 12, cx, topY);
  ctx.quadraticCurveTo(cx + hw, topY + 12, cx + hw, archY);
  ctx.lineTo(cx + hw, botY); ctx.closePath();
  const sky = ctx.createLinearGradient(cx, topY, cx, botY);
  skyStops.forEach(([p, c]) => sky.addColorStop(p, c));
  ctx.fillStyle = sky; ctx.fill();
  ctx.clip();

  // Stars & glowing moon
  const rng = mulberry32(opts.starSeed || 4411);
  ctx.fillStyle = 'rgba(255, 248, 224, 0.85)';
  for (let i = 0; i < 16; i++) {
    ctx.beginPath(); ctx.arc(cx - hw + 8 + rng() * (w - 16), topY + 16 + rng() * (h * 0.52), 0.8 + rng() * 1.1, 0, Math.PI * 2); ctx.fill();
  }
  if (opts.hasMoon !== false) {
    const mx = opts.moonX ?? cx; const my = opts.moonY ?? (topY + 46);
    drawGlowHalo(ctx, mx, my, 36, 'rgba(255, 242, 192, 0.52)', 'rgba(164, 198, 255, 0.16)');
    ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(mx, my, 12.5, 0, Math.PI * 2); ctx.fill();
    if (!opts.moonFull) {
      ctx.fillStyle = skyStops[0][1]; ctx.beginPath(); ctx.arc(mx + 5.5, my - 2.5, 11, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Medieval spires & warm illuminated village windows outside
  if (opts.village !== false) {
    ctx.fillStyle = '#111629';
    ctx.beginPath();
    ctx.moveTo(cx - hw, botY); ctx.lineTo(cx - hw, botY - 46);
    ctx.lineTo(cx - hw + 22, botY - 68); ctx.lineTo(cx - 10, botY - 42);
    ctx.lineTo(cx + 8, botY - 80); ctx.lineTo(cx + 28, botY - 46);
    ctx.lineTo(cx + hw, botY - 56); ctx.lineTo(cx + hw, botY); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffcf66';
    for (const [wx, wy] of [[-hw + 18, -36], [-hw + 27, -36], [4, -50], [28, -32], [37, -32]]) {
      ctx.fillRect(cx + wx, botY + wy, 5, 7);
    }
  }
  // Colored leaded stained-glass border accents along arch crown
  if (opts.stained) {
    ctx.strokeStyle = 'rgba(235, 184, 78, 0.55)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(cx, archY - 6, hw - 7, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.strokeStyle = 'rgba(72, 178, 196, 0.45)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, topY + 26, 12, 0, Math.PI * 2); ctx.stroke();
  }
  // Delicate diamond leaded glass tracery
  ctx.strokeStyle = 'rgba(26, 20, 18, 0.52)'; ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(cx, topY); ctx.lineTo(cx, botY);
  ctx.moveTo(cx - hw, topY + h * 0.42); ctx.lineTo(cx + hw, topY + h * 0.42);
  ctx.moveTo(cx - hw, topY + h * 0.72); ctx.lineTo(cx + hw, topY + h * 0.72);
  ctx.stroke();
  ctx.restore();

  // Carved gothic stone mullion surround & sill
  ctx.strokeStyle = '#6f4c30'; ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(cx - hw, botY); ctx.lineTo(cx - hw, archY);
  ctx.quadraticCurveTo(cx - hw, topY + 12, cx, topY);
  ctx.quadraticCurveTo(cx + hw, topY + 12, cx + hw, archY);
  ctx.lineTo(cx + hw, botY); ctx.closePath(); ctx.stroke();
  drawShadedPanel(ctx, cx - hw - 8, botY - 2, w + 16, 10, 2, '#8c613e', '#472c18');
}

export function drawChandelier(ctx, cx, topY, w = 136, litFlags = [true, true, true, true]) {
  const barY = topY + 42;
  ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, barY + 12); ctx.stroke();
  // Scrolled brass arms
  const offsets = [-w * 0.5, -w * 0.2, w * 0.2, w * 0.5];
  offsets.forEach((ox, idx) => {
    ctx.strokeStyle = '#d9b056'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx, barY + 8); ctx.quadraticCurveTo(cx + ox * 0.55, barY + 18, cx + ox, barY); ctx.stroke();
    // Brass drip cup & taper candle
    drawShadedPanel(ctx, cx + ox - 5, barY - 2, 10, 4, 1, '#f2d07a', '#855c1d');
    drawShadedPanel(ctx, cx + ox - 2.5, barY - 14, 5, 12, 1, '#f6ebd2', '#c8b48e');
    if (litFlags[idx]) {
      drawGlowHalo(ctx, cx + ox, barY - 19, 32, 'rgba(255, 214, 120, 0.42)', 'rgba(255, 148, 52, 0.12)');
      ctx.fillStyle = '#ffae38'; ctx.beginPath(); ctx.ellipse(cx + ox, barY - 19, 2.5, 4.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff9d6'; ctx.beginPath(); ctx.ellipse(cx + ox, barY - 18, 1.2, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    }
  });
  // Central brass finial & crystal teardrop
  ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(cx, barY + 10, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(220, 245, 255, 0.72)';
  ctx.beginPath(); ctx.moveTo(cx, barY + 15); ctx.lineTo(cx + 3.5, barY + 23); ctx.lineTo(cx, barY + 27); ctx.lineTo(cx - 3.5, barY + 23); ctx.closePath(); ctx.fill();
}

export function drawDrapedCurtain(ctx, x, y, w, h, side = 1, hi = '#a82c36', mid = '#6e1922', dark = '#3b0b10', tieY = 0.62) {
  ctx.save();
  const ty = y + h * tieY;
  const g = ctx.createLinearGradient(x, y, x + side * w, y);
  g.addColorStop(0, dark); g.addColorStop(0.35, hi); g.addColorStop(0.7, mid); g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + side * w, y);
  ctx.bezierCurveTo(x + side * w * 0.92, y + h * 0.35, x + side * w * 0.38, ty - 14, x + side * w * 0.32, ty);
  ctx.bezierCurveTo(x + side * w * 0.56, ty + 24, x + side * w * 0.45, y + h * 0.82, x + side * w * 0.34, y + h);
  ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  // Vertical velvet fold highlights
  ctx.strokeStyle = 'rgba(255, 196, 196, 0.16)'; ctx.lineWidth = 2;
  for (const f of [0.22, 0.48]) {
    ctx.beginPath();
    ctx.moveTo(x + side * w * f, y + 4);
    ctx.quadraticCurveTo(x + side * w * (f * 0.65), ty, x + side * w * (f * 0.55), y + h - 4);
    ctx.stroke();
  }
  // Braided gold tieback sash
  ctx.strokeStyle = '#e8c474'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(x, ty); ctx.quadraticCurveTo(x + side * w * 0.2, ty + 6, x + side * w * 0.34, ty); ctx.stroke();
  ctx.restore();
}

export function drawPerspectiveTable(ctx, cx, topY, topW, botW, depthH, topHi = '#9c6c42', topLo = '#5e3b1f') {
  drawContactShadow(ctx, cx, topY + depthH + 46, botW * 0.54, 15, 0.46);
  // Turned carved table legs
  for (const lx of [cx - botW * 0.42, cx + botW * 0.42 - 11]) {
    drawShadedPanel(ctx, lx, topY + depthH + 4, 11, 46, 3, '#734928', '#331c0e');
  }
  // Table front apron thickness
  drawShadedPanel(ctx, cx - botW / 2, topY + depthH - 2, botW, 13, 2, '#694225', '#381e0f');
  // Trapezoidal 3D oak tabletop surface
  const g = ctx.createLinearGradient(cx, topY, cx, topY + depthH);
  g.addColorStop(0, topLo); g.addColorStop(0.55, topHi); g.addColorStop(1, '#b58152');
  ctx.beginPath();
  ctx.moveTo(cx - topW / 2, topY); ctx.lineTo(cx + topW / 2, topY);
  ctx.lineTo(cx + botW / 2, topY + depthH); ctx.lineTo(cx - botW / 2, topY + depthH); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.globalAlpha = 0.35; ctx.fillStyle = getPattern(ctx, 'oak'); ctx.fillRect(cx - botW / 2, topY, botW, depthH); ctx.restore();
  ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1.1; ctx.stroke();
  // Specular rim along front lip
  ctx.strokeStyle = 'rgba(255, 240, 208, 0.32)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(cx - botW / 2 + 2, topY + depthH - 1); ctx.lineTo(cx + botW / 2 - 2, topY + depthH - 1); ctx.stroke();
}

export function drawPersianRug(ctx, cx, cy, rx, ry, base = '#6e202b', border = '#c89b44', center = '#244a5c') {
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = base; ctx.fill();
  ctx.strokeStyle = border; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.78, ry * 0.74, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(245, 218, 152, 0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.42, ry * 0.42, 0, 0, Math.PI * 2);
  ctx.fillStyle = center; ctx.fill();
  ctx.strokeStyle = border; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.restore();
}

export function drawDetailedShelfStack(ctx, x, y, w, seed = 101, cols = ['#7a292e', '#2d5c48', '#2d4b75', '#7a5828', '#5e3254', '#9c4c2c']) {
  const rng = mulberry32(seed);
  let cx = x;
  while (cx < x + w - 13) {
    const bw = 9 + Math.floor(rng() * 6);
    const bh = 28 + Math.floor(rng() * 16);
    const col = cols[Math.floor(rng() * cols.length)];
    const tilt = cx > x + w - 26 ? 9 : (rng() > 0.82 ? -5 : 0);
    drawLeatherBook(ctx, cx, y - bh, bw, bh, col, '#dfba69', tilt, rng() > 0.72 ? 'star' : null);
    cx += bw + (tilt ? 5 : 1.5);
  }
}

export function drawOrganicCanopy(ctx, cx, cy, rx, ry, dark, mid, hi, bloomCol = null, seed = 303) {
  const rng = mulberry32(seed);
  for (const [layerCol, count, yOff, scale] of [[dark, 18, 4, 1.0], [mid, 16, -2, 0.85], [hi, 12, -7, 0.65]]) {
    ctx.fillStyle = layerCol;
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2;
      const d = Math.sqrt(rng());
      const lx = cx + Math.cos(a) * rx * d * scale;
      const ly = cy + yOff + Math.sin(a) * ry * d * scale;
      ctx.beginPath(); ctx.ellipse(lx, ly, 7 + rng() * 8, 5 + rng() * 6, (rng() - 0.5) * 1.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (bloomCol) {
    for (let i = 0; i < 9; i++) {
      const a = rng() * Math.PI * 2;
      const d = 0.25 + rng() * 0.65;
      const bx = cx + Math.cos(a) * rx * d * 0.82;
      const by = cy + Math.sin(a) * ry * d * 0.78;
      ctx.fillStyle = bloomCol; ctx.beginPath(); ctx.arc(bx, by, 3.2 + rng() * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff5cc'; ctx.beginPath(); ctx.arc(bx, by, 1.2, 0, Math.PI * 2); ctx.fill();
    }
  }
}

export function drawRippledWater(ctx, x, y, w, h, stops, glintX, glintCol = 'rgba(255, 206, 126, 0.34)', seed = 707) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  stops.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  const rng = mulberry32(seed);
  // Shimmering reflected light column
  ctx.fillStyle = glintCol;
  for (let i = 0; i < 20; i++) {
    const ry = y + 4 + (i / 20) * (h - 10);
    const rw = (16 + rng() * 58) * (1 - (i / 26) * 0.45);
    ctx.fillRect(glintX - rw / 2 + Math.sin(i * 1.7) * 14, ry, rw, 1.8 + rng() * 1.3);
  }
  // Subtle dark horizontal water swells
  ctx.fillStyle = 'rgba(8, 18, 32, 0.22)';
  for (let i = 0; i < 14; i++) {
    const rx = x + rng() * (w - 40);
    const ry = y + rng() * (h - 6);
    ctx.fillRect(rx, ry, 18 + rng() * 36, 1.4);
  }
}
