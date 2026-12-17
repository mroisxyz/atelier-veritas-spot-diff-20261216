// Plate V: The Grand Alchemist's Hearth (HARD · 12 differences — SHOT 1 PERSPECTIVE COVER MASTERPIECE).

import {
  drawChandelier,
  drawDetailedShelfStack,
  drawGothicArchFrame,
  drawHearthFireplace,
  drawPersianRug,
  drawPerspectiveRoom,
  drawPerspectiveTable,
  drawStainedGlassWindow,
} from '../architecture.js';
import {
  drawBrassClock,
  drawCandle,
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawOpenGrimoire,
  drawOwl,
  drawPlateFinish,
  drawPotionBottle,
  drawShadedPanel,
  drawSleepingCat,
  drawWoodShelf,
  SOFT_INK,
} from '../painter.js';

export const alchemistApothecary = {
  id: 'candlelit-apothecary',
  plateCode: 'PLATE V',
  title: "The Grand Alchemist's Hearth",
  subtitle: 'Firelight & Moonbeam · Vaulted Apothecary',
  tier: 'hard',
  baseTimeSec: 175,
  differences: [
    { id: 'ap-moon', x: 266, y: 112, r: 24, type: 'craft', label: 'Harvest moon turned full above leaded spire', regionHint: 'gothic stained-glass moonlit window' },
    { id: 'ap-alembic', x: 244, y: 326, r: 26, type: 'hue', label: 'Alembic elixir glows sapphire instead of emerald', regionHint: 'copper still on perspective oak table' },
    { id: 'ap-scale', x: 364, y: 314, r: 26, hitBox: [330, 286, 398, 344], type: 'craft', label: 'Brass apothecary balance tilted left', regionHint: 'right half of oak worktable' },
    { id: 'ap-clock', x: 124, y: 158, r: 24, type: 'time', label: 'Hearth mantle clock reads 8:20 instead of 3:00', regionHint: 'limestone fireplace mantle on left' },
    { id: 'ap-candle', x: 178, y: 320, r: 24, type: 'omission', label: 'Tall beeswax taper snuffed out beside alembic', regionHint: 'left corner of perspective worktable' },
    { id: 'ap-chandelier', x: 373, y: 52, r: 22, type: 'omission', label: 'Rightmost brass chandelier candle unlit', regionHint: 'hanging chandelier near upper center' },
    { id: 'ap-owl', x: 492, y: 108, r: 24, type: 'stowaway', label: 'Feathered barn owl vanished from cabinet cornice', regionHint: 'upper-right apothecary shelf molding' },
    { id: 'ap-herbs', x: 438, y: 94, r: 22, type: 'omission', label: 'Hanging dried lavender sprig missing under beam', regionHint: 'rafter above right potion cabinet' },
    { id: 'ap-bottle', x: 372, y: 164, r: 24, type: 'craft', label: 'Tall emerald flask swapped for round amber bottle', regionHint: 'upper-right apothecary glass shelf' },
    { id: 'ap-label', x: 428, y: 166, r: 24, type: 'glyph', label: 'Parchment potion label reads ELXIR instead of ELIXIR', regionHint: 'labeled amber jar on upper-right shelf' },
    { id: 'ap-grimoire', x: 204, y: 398, r: 28, hitBox: [150, 372, 258, 424], type: 'glyph', label: 'Open herbal grimoire shows crescent instead of sun', regionHint: 'open leather book lower-left table' },
    { id: 'ap-cat', x: 494, y: 416, r: 28, hitBox: [454, 382, 534, 444], type: 'craft', label: 'Sleeping hearthside tabby tail curled upright', regionHint: 'woven Persian rug on lower right' },
  ],

  render(ctx, diff) {
    // 1. True 1-point perspective vaulted mahogany & oak chamber
    drawPerspectiveRoom(ctx, 76, 54, 448, 266, {
      backHi: '#422518', backLo: '#1f100a',
      ceilHi: '#341d13', ceilLo: '#160b07',
      sideHi: '#381e13', sideLo: '#170b07',
      floorLo: '#3a2214', floorMid: '#593720', floorHi: '#754b2c',
      trimHi: '#8a5d38', trimLo: '#3d2111',
    }, 'mahogany', 'oak');

    // 2. Left-Wall Crackling Limestone Fireplace Hearth & Mantlepiece Clock (ap-clock)
    drawHearthFireplace(ctx, 78, 186, 92, 132, true);
    drawBrassClock(ctx, 124, 158, 20, diff('ap-clock') ? 245 : 90, diff('ap-clock') ? 120 : 0);
    drawCandle(ctx, 90, 184, 22, true, 36);
    drawCandle(ctx, 158, 184, 20, true, 36);

    // 3. Towering Leaded Gothic Stained-Glass Window & Moonlight Shaft (ap-moon)
    drawStainedGlassWindow(ctx, 266, 66, 110, 212, [
      [0, '#0d1532'], [0.55, '#1e3162'], [1, '#4c5f8a'],
    ], { moonFull: diff('ap-moon'), moonX: 266, moonY: 112, stained: true, starSeed: 5511 });
    drawLightBeam(ctx, 272, 128, 336, 446, 86, 208, 'rgba(176, 208, 255, 0.17)', 5502);

    // 4. Right Recessed Apothecary Library Shelves (ap-herbs, ap-owl, ap-bottle, ap-label)
    const drawHerb = (hx, hy, tint) => {
      ctx.strokeStyle = '#c8a35a'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(hx, 54); ctx.lineTo(hx, hy - 12); ctx.stroke();
      for (const [dx, len] of [[-4, 20], [0, 24], [4, 19]]) {
        ctx.strokeStyle = '#486b44'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(hx, hy - 10); ctx.lineTo(hx + dx * 1.4, hy + len - 10); ctx.stroke();
        ctx.fillStyle = tint;
        for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(hx + dx * (0.9 + k * 0.18), hy + 3 + k * 4.5, 2.3, 0, Math.PI * 2); ctx.fill(); }
      }
    };
    drawHerb(404, 92, '#9a72c2');
    if (!diff('ap-herbs')) drawHerb(438, 94, '#b588e0');
    if (!diff('ap-owl')) drawOwl(ctx, 492, 114, 0.92, true, false);

    drawWoodShelf(ctx, 344, 186, 174, 9);
    drawWoodShelf(ctx, 344, 268, 174, 9);
    // Upper shelf glowing flasks + ELIXIR label + irregular leaning antique books
    if (diff('ap-bottle')) {
      drawPotionBottle(ctx, 372, 186, 24, 28, '#e39a34', 'rgba(255,188,82,0.34)', 'round', true);
    } else {
      drawPotionBottle(ctx, 372, 186, 15, 42, '#34ba80', 'rgba(72,238,164,0.34)', 'tall', true);
    }
    drawPotionBottle(ctx, 398, 186, 15, 30, '#d95462', 'rgba(255,112,126,0.26)', 'round', true);
    drawPotionBottle(ctx, 428, 186, 28, 44, '#e8a23c', 'rgba(255,198,96,0.38)', 'tall', true, diff('ap-label') ? 'ELXIR' : 'ELIXIR');
    drawDetailedShelfStack(ctx, 450, 186, 62, 512);

    // Lower shelf: antique spice cubbies, carved mortar & glowing flasks
    drawDetailedShelfStack(ctx, 348, 268, 54, 519);
    drawPotionBottle(ctx, 420, 268, 17, 34, '#568be0', 'rgba(104,175,255,0.32)', 'flask', true);
    drawPotionBottle(ctx, 448, 268, 19, 32, '#9a54c9', 'rgba(182,118,255,0.32)', 'round', true);
    drawPotionBottle(ctx, 480, 268, 16, 38, '#38b588', 'rgba(78,235,175,0.30)', 'tall', true);
    // Warm brass wall sconce & hanging botanical frame on right perspective wall
    drawGlowHalo(ctx, 558, 212, 42, 'rgba(255, 206, 118, 0.42)', 'rgba(255, 138, 54, 0.14)');
    drawShadedPanel(ctx, 552, 222, 12, 22, 3, '#d6aa55', '#6e4c18');
    ctx.fillStyle = '#fff2c4'; ctx.beginPath(); ctx.arc(558, 212, 9, 0, Math.PI * 2); ctx.fill();
    drawShadedPanel(ctx, 542, 260, 34, 48, 3, '#2d4459', '#192938', '#c89b44', 1.2);
    ctx.strokeStyle = 'rgba(232, 210, 160, 0.65)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(559, 284, 9, 0, Math.PI * 2); ctx.stroke();

    // 5. Overhead Ornate Brass Hanging Chandelier (ap-chandelier)
    drawChandelier(ctx, 300, 18, 146, [true, true, true, !diff('ap-chandelier')]);

    // 6. Woven Persian Hearth Rug on Perspective Oak Floorboards (ap-cat)
    drawPersianRug(ctx, 312, 434, 246, 42, '#691f2a', '#d6aa55', '#1f4254');
    drawSleepingCat(ctx, 494, 426, '#cf7d3a', '#f2cfa2', false, diff('ap-cat'));

    // 7. Center Foreground 3D Trapezoidal Perspective Oak Worktable
    drawPerspectiveTable(ctx, 276, 328, 312, 374, 102, '#91623b', '#52321b');
    // Embroidered Perspective Velvet Table Runner
    ctx.fillStyle = '#5c1d28';
    ctx.beginPath();
    ctx.moveTo(240, 328); ctx.lineTo(318, 328); ctx.lineTo(334, 430); ctx.lineTo(224, 430); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = '#d6aa55'; ctx.lineWidth = 1.2; ctx.stroke();

    // Tall Beeswax Taper Candle on Left Corner of Table (ap-candle)
    drawCandle(ctx, 178, 346, 36, !diff('ap-candle'), 76);

    // Bubbling Copper & Glass Distillation Alembic (ap-alembic)
    drawContactShadow(ctx, 244, 362, 36, 8, 0.42);
    ctx.strokeStyle = '#c48342'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(222, 360); ctx.lineTo(234, 338); ctx.moveTo(266, 360); ctx.lineTo(254, 338); ctx.stroke();
    drawGlowHalo(ctx, 244, 352, 22, 'rgba(255, 196, 94, 0.5)');
    ctx.fillStyle = '#ffbe4a'; ctx.beginPath(); ctx.ellipse(244, 352, 3.8, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    const isBlue = diff('ap-alembic');
    drawGlowHalo(ctx, 244, 324, 46, isBlue ? 'rgba(82, 168, 255, 0.46)' : 'rgba(72, 232, 152, 0.46)');
    ctx.beginPath(); ctx.arc(244, 324, 22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(220, 244, 255, 0.24)'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = isBlue ? '#3b88e0' : '#32b87c'; ctx.fillRect(220, 320, 48, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.48)';
    ctx.beginPath(); ctx.ellipse(244, 320, 20, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    for (const [bx, by, br] of [[237, 334, 2.4], [248, 328, 2], [242, 314, 2]]) { ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(244, 324, 22, 0, Math.PI * 2); ctx.stroke();
    drawShadedPanel(ctx, 233, 292, 22, 13, 5, '#e39e5c', '#85491c');
    ctx.strokeStyle = '#d99552'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(255, 298); ctx.quadraticCurveTo(288, 296, 288, 344); ctx.stroke();
    drawPotionBottle(ctx, 288, 364, 18, 28, isBlue ? '#3b88e0' : '#32b87c', null, 'flask', false);

    // Brass Apothecary Balance Scale on Right Side of Table (ap-scale)
    drawContactShadow(ctx, 364, 356, 22, 5, 0.36);
    drawShadedPanel(ctx, 348, 348, 32, 8, 3, '#ecc872', '#8c6120');
    drawShadedPanel(ctx, 361, 286, 6, 64, 2, '#e8c474', '#855c1d');
    ctx.save(); ctx.translate(364, 290); ctx.rotate(diff('ap-scale') ? -0.24 : 0);
    drawShadedPanel(ctx, -30, -2.5, 60, 5, 2, '#f2d280', '#8f6524');
    for (const px of [-24, 24]) {
      ctx.strokeStyle = '#d6aa55'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(px, 2); ctx.lineTo(px - 8, 24); ctx.moveTo(px, 2); ctx.lineTo(px + 8, 24); ctx.stroke();
      ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(px, 24, 9.5, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
    }
    ctx.restore();

    // Open Perspective Illuminated Grimoire & Wax-Sealed Scroll on Front Tabletop (ap-grimoire)
    drawOpenGrimoire(ctx, 204, 398, 108, 42, diff('ap-grimoire'));
    drawContactShadow(ctx, 336, 408, 32, 6, 0.36);
    drawShadedPanel(ctx, 304, 393, 62, 14, 5, '#f7ecd2', '#c8b48c', SOFT_INK, 0.85);
    ctx.fillStyle = '#b83238'; ctx.fillRect(331, 393, 8, 14);
    ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(335, 400, 3, 0, Math.PI * 2); ctx.fill();
    drawPotionBottle(ctx, 398, 412, 20, 32, '#d94c5a', 'rgba(255,105,120,0.34)', 'round', true);

    // 8. Foreground Carved Gothic Stone Arch Frame with Trailing Ivy
    drawGothicArchFrame(ctx, '#382920', '#140c08', true);
    drawPlateFinish(ctx, 600, 480);
  },
};
