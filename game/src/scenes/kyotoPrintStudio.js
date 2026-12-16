// Plate VIII: Rainy Kyoto Woodblock Atelier (EXPERT · 13 subtle painterly differences).

import {
  drawBrassClock,
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawPlateFinish,
  drawShadedPanel,
  drawSleepingCat,
  drawWoodShelf,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const kyotoPrintStudio = {
  id: 'kyoto-print-studio',
  plateCode: 'PLATE VIII',
  title: 'Rainy Kyoto Woodblock Atelier',
  subtitle: 'Indigo Monsoon · Ukiyo-e Lantern',
  tier: 'expert',
  baseTimeSec: 190,
  differences: [
    { id: 'ky-lantern', x: 88, y: 122, r: 28, type: 'glyph', label: 'Paper lantern kanji printed mirrored', regionHint: 'glowing vermilion lantern upper left' },
    { id: 'ky-wave', x: 194, y: 128, r: 26, type: 'hue', label: 'First hanging woodblock print tinted jade instead of indigo', regionHint: 'left drying ukiyo-e sheet on twine' },
    { id: 'ky-sun', x: 300, y: 122, r: 24, type: 'omission', label: 'Vermilion sun disc missing above Fuji peak', regionHint: 'middle hanging woodblock print' },
    { id: 'ky-stamp', x: 406, y: 138, r: 22, type: 'craft', label: 'Artist seal stamped square instead of round', regionHint: 'rightmost hanging botanical woodblock print' },
    { id: 'ky-moon', x: 522, y: 82, r: 22, type: 'omission', label: 'Crescent moon hidden behind rainy shoji window', regionHint: 'upper-right indigo rain window' },
    { id: 'ky-clock', x: 64, y: 274, r: 22, type: 'time', label: 'Studio brass clock shifted from 10:10 to 7:15', regionHint: 'left cedar wall below lantern' },
    { id: 'ky-crane', x: 526, y: 246, r: 24, type: 'stowaway', label: 'Folded white origami crane perched on window sill', regionHint: 'right wet shoji windowsill' },
    { id: 'ky-scroll', x: 300, y: 236, r: 26, hitBox: [274, 218, 326, 254], type: 'craft', label: 'Hanging kakemono seal shifted to left edge', regionHint: 'center silk scroll below drying prints' },
    { id: 'ky-kettle', x: 186, y: 274, r: 26, hitBox: [164, 246, 208, 304], type: 'craft', label: 'Cast-iron tetsubin kettle missing rising steam', regionHint: 'lower-left cedar tea shelf' },
    { id: 'ky-baren', x: 252, y: 394, r: 24, type: 'hue', label: 'Bamboo baren printing pad wrapped crimson instead of gold', regionHint: 'center-left woodblock workbench' },
    { id: 'ky-bowl', x: 344, y: 394, r: 24, type: 'hue', label: 'Pigment dish holds ochre ink instead of verdigris', regionHint: 'center-right woodblock workbench' },
    { id: 'ky-chisel', x: 466, y: 312, r: 24, type: 'omission', label: 'Second woodcarving chisel missing beside washi stack', regionHint: 'right shelf under rainy window' },
    { id: 'ky-cat', x: 484, y: 404, r: 28, hitBox: [446, 374, 524, 434], type: 'craft', label: 'Sleeping calico cat tail curled upward', regionHint: 'green tatami mat lower right' },
  ],

  render(ctx, diff) {
    // Deep rainy indigo cedar woodblock studio wall
    fillBackdrop(ctx, 0, 0, 600, 344, [
      [0, '#1e273d'],
      [0.5, '#2b3654'],
      [1, '#1a2033'],
    ], 'cedar', 0.45);

    // Rainy shoji-framed indigo twilight window on right (ky-moon, ky-crane)
    ctx.save();
    ctx.beginPath(); ctx.rect(456, 52, 114, 198); ctx.clip();
    fillBackdrop(ctx, 456, 52, 114, 198, [[0, '#0e172e'], [1, '#263c66']]);
    if (!diff('ky-moon')) {
      drawGlowHalo(ctx, 522, 82, 26, 'rgba(255, 240, 184, 0.45)');
      ctx.fillStyle = '#fff2c2'; ctx.beginPath(); ctx.arc(522, 82, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#142240'; ctx.beginPath(); ctx.arc(527, 79, 10, 0, Math.PI * 2); ctx.fill();
    }
    // Slanted diagonal rain streaks
    ctx.strokeStyle = 'rgba(164, 210, 255, 0.42)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      const rx = 460 + (i * 23) % 112;
      const ry = 60 + (i * 37) % 168;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8, ry + 22); ctx.stroke();
    }
    // Bamboo silhouettes outside rain glass
    ctx.strokeStyle = 'rgba(26, 78, 66, 0.72)'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(480, 250); ctx.lineTo(484, 128); ctx.moveTo(500, 250); ctx.lineTo(506, 152); ctx.stroke();
    ctx.restore();
    // Cedar shoji lattice frame & windowsill
    ctx.strokeStyle = '#6b472b'; ctx.lineWidth = 3.5; ctx.strokeRect(456, 52, 114, 198);
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(513, 52); ctx.lineTo(513, 250); ctx.moveTo(456, 118); ctx.lineTo(570, 118); ctx.moveTo(456, 184); ctx.lineTo(570, 184); ctx.stroke();
    drawShadedPanel(ctx, 448, 248, 130, 9, 2, '#7d5334', '#472c18');
    // Folded white paper origami crane (ky-crane)
    if (diff('ky-crane')) {
      ctx.fillStyle = '#f8f5ec';
      ctx.beginPath(); ctx.moveTo(514, 248); ctx.lineTo(526, 232); ctx.lineTo(538, 248); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(526, 244); ctx.lineTo(540, 236); ctx.lineTo(532, 248); ctx.closePath(); ctx.fill();
    }

    // Glowing Vermilion Paper Lantern Casting Warm Amber Light (ky-lantern)
    drawGlowHalo(ctx, 88, 122, 92, 'rgba(255, 148, 72, 0.45)', 'rgba(255, 96, 48, 0.14)');
    drawLightBeam(ctx, 88, 132, 142, 344, 56, 150, 'rgba(255, 196, 118, 0.16)', 8801);
    ctx.strokeStyle = '#241810'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(88, 0); ctx.lineTo(88, 86); ctx.stroke();
    const lg = ctx.createRadialGradient(80, 112, 6, 88, 122, 38);
    lg.addColorStop(0, '#ff8e5c'); lg.addColorStop(0.55, '#d94534'); lg.addColorStop(1, '#7a1c18');
    ctx.beginPath(); ctx.ellipse(88, 122, 30, 34, 0, 0, Math.PI * 2);
    ctx.fillStyle = lg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1.0; ctx.stroke();
    drawShadedPanel(ctx, 73, 84, 30, 7, 2, '#2d221c', '#140e0b');
    drawShadedPanel(ctx, 73, 153, 30, 7, 2, '#2d221c', '#140e0b');
    // Kanji character mirrored on Plate B (ky-lantern)
    ctx.save();
    ctx.translate(88, 130);
    if (diff('ky-lantern')) ctx.scale(-1, 1);
    ctx.fillStyle = '#fff3d4'; ctx.font = '900 26px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('版', 0, 0);
    ctx.restore();

    // Twine & 3 Hanging Ukiyo-e Woodblock Drying Sheets (ky-wave, ky-sun, ky-stamp)
    ctx.strokeStyle = '#c8a35a'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(140, 76); ctx.lineTo(446, 76); ctx.stroke();
    const drawSheet = (sx, sy, fn) => {
      drawContactShadow(ctx, sx + 38, sy + 94, 36, 5, 0.28);
      drawShadedPanel(ctx, sx, sy, 76, 92, 2, '#f8eed8', '#dfd0b0', '#5c4632', 0.9);
      fn(sx, sy);
    };
    // Print 1: Great Wave / Fuji (ky-wave)
    drawSheet(156, 78, (sx, sy) => {
      ctx.fillStyle = diff('ky-wave') ? '#2e7d5e' : '#2c548c';
      ctx.beginPath(); ctx.moveTo(sx + 8, sy + 82); ctx.lineTo(sx + 38, sy + 26); ctx.lineTo(sx + 68, sy + 82); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff9eb';
      ctx.beginPath(); ctx.moveTo(sx + 38, sy + 26); ctx.lineTo(sx + 48, sy + 44); ctx.lineTo(sx + 28, sy + 44); ctx.closePath(); ctx.fill();
    });
    // Print 2: Red Sun above Mountain (ky-sun)
    drawSheet(262, 78, (sx, sy) => {
      if (!diff('ky-sun')) {
        ctx.fillStyle = '#d94538'; ctx.beginPath(); ctx.arc(sx + 38, sy + 36, 13, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#2e4a73';
      ctx.beginPath(); ctx.moveTo(sx + 10, sy + 82); ctx.lineTo(sx + 38, sy + 44); ctx.lineTo(sx + 66, sy + 82); ctx.closePath(); ctx.fill();
    });
    // Print 3: Maple Leaf & Red Artist Seal (ky-stamp)
    drawSheet(368, 78, (sx, sy) => {
      ctx.fillStyle = '#3c7a48';
      for (let i = 0; i < 5; i++) {
        ctx.save(); ctx.translate(sx + 28, sy + 38); ctx.rotate(i * 1.15);
        ctx.beginPath(); ctx.ellipse(0, -8, 3.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      ctx.fillStyle = '#c93c34';
      if (diff('ky-stamp')) {
        ctx.fillRect(sx + 36, sy + 52, 18, 18);
      } else {
        ctx.beginPath(); ctx.arc(sx + 45, sy + 61, 9.5, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Studio Wall Clock (ky-clock)
    drawBrassClock(ctx, 64, 274, 21, diff('ky-clock') ? 215 : 305, diff('ky-clock') ? 90 : 60);

    // Lower-left cedar tea shelf with cast-iron Tetsubin kettle (ky-kettle)
    drawWoodShelf(ctx, 118, 308, 108, 9);
    drawContactShadow(ctx, 186, 308, 16, 4, 0.34);
    ctx.strokeStyle = '#242830'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(186, 290, 12, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#323842'; ctx.beginPath(); ctx.arc(186, 298, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    if (!diff('ky-kettle')) {
      ctx.strokeStyle = 'rgba(242, 246, 255, 0.78)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(182, 276); ctx.bezierCurveTo(176, 266, 188, 258, 182, 248); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(191, 276); ctx.bezierCurveTo(186, 268, 196, 260, 191, 252); ctx.stroke();
    }
    // Ceramic matcha cups
    drawShadedPanel(ctx, 132, 294, 12, 14, 2, '#5c8f73', '#305240');
    drawShadedPanel(ctx, 150, 296, 12, 12, 2, '#d49d5a', '#855826');

    // Center Silk Kakemono Scroll (ky-scroll)
    drawShadedPanel(ctx, 264, 206, 72, 110, 2, '#507568', '#304a41');
    drawShadedPanel(ctx, 272, 216, 56, 90, 1, '#f7eed8', '#ddd0b2');
    ctx.fillStyle = '#324a6e';
    ctx.beginPath(); ctx.moveTo(276, 300); ctx.lineTo(300, 256); ctx.lineTo(324, 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c93c34';
    ctx.fillRect(diff('ky-scroll') ? 278 : 311, 228, 11, 11);
    drawShadedPanel(ctx, 260, 202, 80, 6, 2, '#805736', '#472c18');
    drawShadedPanel(ctx, 260, 314, 80, 6, 2, '#805736', '#472c18');

    // Right Washi Paper Ream Stack & Carving Chisels (ky-chisel)
    drawWoodShelf(ctx, 372, 316, 152, 8);
    drawShadedPanel(ctx, 384, 296, 52, 20, 2, '#faf2e0', '#d6c8aa');
    ctx.fillStyle = '#c93c34'; ctx.fillRect(408, 296, 5, 20);
    const drawChisel = (cx, cy) => {
      drawShadedPanel(ctx, cx, cy, 24, 6, 2, '#a36b3c', '#5e381c');
      drawShadedPanel(ctx, cx + 24, cy + 1, 14, 4, 1, '#d8e0e8', '#7d8a96');
    };
    drawChisel(452, 300);
    if (!diff('ky-chisel')) drawChisel(452, 309);

    // Warm Cypress Woodblock Printmaking Workbench
    fillBackdrop(ctx, 0, 342, 600, 138, [[0, '#8f623c'], [0.45, '#6b4528'], [1, '#422814']], 'oak', 0.45);
    drawShadedPanel(ctx, 0, 338, 600, 7, 0, '#ad7b50', '#633f22');

    // Inkstone & Brush on Left
    drawContactShadow(ctx, 136, 412, 36, 8, 0.36);
    drawShadedPanel(ctx, 100, 376, 72, 36, 5, '#353e4a', '#1c222a');
    drawShadedPanel(ctx, 108, 384, 56, 20, 3, '#141820', '#0a0d12');

    // Bamboo Baren Printing Pad (ky-baren)
    drawContactShadow(ctx, 252, 412, 24, 6, 0.36);
    ctx.fillStyle = diff('ky-baren') ? '#c4423b' : '#dfbd6e';
    ctx.beginPath(); ctx.arc(252, 394, 21, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1.0; ctx.stroke();
    drawShadedPanel(ctx, 238, 390, 28, 8, 3, '#f2e0b6', '#ad8f54');

    // Ceramic Pigment Dish (ky-bowl)
    drawContactShadow(ctx, 344, 412, 22, 6, 0.34);
    ctx.fillStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(344, 394, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.fillStyle = diff('ky-bowl') ? '#e0aa3a' : '#3d9976';
    ctx.beginPath(); ctx.arc(344, 394, 12, 0, Math.PI * 2); ctx.fill();

    // Woven Green Tatami Mat & Sleeping Calico Cat (ky-cat)
    drawShadedPanel(ctx, 430, 366, 114, 72, 6, '#5c8258', '#395437', '#2b4029', 1.2);
    drawSleepingCat(ctx, 486, 412, '#f5efe2', '#ffffff', false, diff('ky-cat'));
    // Calico orange & charcoal patches
    ctx.fillStyle = '#de7e38'; ctx.beginPath(); ctx.arc(492, 404, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2624'; ctx.beginPath(); ctx.arc(474, 406, 4.5, 0, Math.PI * 2); ctx.fill();

    drawPlateFinish(ctx, 600, 480);
  },
};
