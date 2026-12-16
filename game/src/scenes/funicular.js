// Plate 8: Alpine Glacier Funicular — 12 Ligne Claire anomalies (Glacier ice-blue, crimson cable car, timber chalet).

import {
  celCloud,
  celShadow,
  celSky,
  drawClock,
  drawPineTree,
  drawSignage,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const funicularScene = {
  id: 'funicular',
  plateCode: 'PLATE VIII',
  title: 'Alpine Glacier Funicular',
  subtitle: 'Summit Cableway · Ice & Crimson',
  tier: 'hard',
  baseTimeSec: 185,
  differences: [
    { id: 'fn-carcol', x: 320, y: 188, r: 28, type: 'color', label: 'Cobalt replaces crimson car', regionHint: 'suspended alpine cable car' },
    { id: 'fn-carnum', x: 320, y: 222, r: 22, type: 'type', label: 'Cabin code N°7 reads N°1', regionHint: 'lower hull of cable car' },
    { id: 'fn-clock', x: 110, y: 204, r: 23, type: 'time', label: 'Chalet clock set to 9:40', regionHint: 'left timber station gable' },
    { id: 'fn-sign', x: 110, y: 262, r: 28, hitBox: [56, 250, 108, 24], type: 'type', label: 'Misspelled ALPES board', regionHint: 'station platform nameplate' },
    { id: 'fn-flag', x: 174, y: 146, r: 22, type: 'color', label: 'Gold replaces red summit flag', regionHint: 'chalet roof flagpole' },
    { id: 'fn-goat', x: 486, y: 360, r: 25, type: 'stowaway', label: 'Absent cliff mountain goat', regionHint: 'lower-right snowy boulder' },
    { id: 'fn-skis', x: 48, y: 344, r: 24, type: 'prop', label: 'Snowshoes replace wooden skis', regionHint: 'left chalet wooden wall' },
    { id: 'fn-lamp', x: 202, y: 286, r: 22, type: 'omission', label: 'Extinguished platform lantern', regionHint: 'station boarding rail post' },
    { id: 'fn-pine', x: 544, y: 304, r: 24, type: 'omission', label: 'Missing right ridge pine', regionHint: 'far-right alpine slope' },
    { id: 'fn-cloud', x: 454, y: 66, r: 25, type: 'omission', label: 'Missing high peak cloud', regionHint: 'upper-right glacier sky' },
    { id: 'fn-wheel', x: 526, y: 132, r: 24, type: 'prop', label: 'Red hub on pylon pulley', regionHint: 'upper-right cable tower' },
    { id: 'fn-luggage', x: 158, y: 374, r: 24, type: 'color', label: 'Green replaces tan valise', regionHint: 'snowy station boarding deck' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#387ab8', '#8dc9ec', '#e3f4fc', 340);
    halftoneBand(ctx, 0, 0, 600, 46);
    celCloud(ctx, 188, 66, 0.85, '#fff');
    if (!diff('fn-cloud')) celCloud(ctx, 454, 66, 0.88, '#fff');

    // Faceted Glacier Peaks
    inkPoly(ctx, [[0, 320], [116, 134], [220, 232], [358, 96], [488, 224], [562, 146], [600, 200], [600, 340], [0, 340]], '#eef6fc', 1.9);
    inkPoly(ctx, [[358, 96], [404, 226], [488, 224]], '#9bc4e2', 1.4);
    inkPoly(ctx, [[116, 134], [160, 230], [220, 232]], '#9bc4e2', 1.4);

    // Steel Pylon Tower (Right) (fn-wheel)
    inkPoly(ctx, [[504, 340], [520, 126], [534, 126], [550, 340]], '#425266', 1.9);
    inkCircle(ctx, 526, 132, 13, '#d9a84a', 1.8);
    inkCircle(ctx, 526, 132, 5.5, diff('fn-wheel') ? '#de423a' : '#2c3847', 1.3);

    // Main Steel Hawser Cable
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(180, 228);
    ctx.lineTo(526, 126);
    ctx.stroke();

    // Suspended Alpine Cable Car (fn-carcol + fn-carnum)
    ctx.save();
    ctx.translate(320, 198);
    inkRect(ctx, -6, -42, 12, 26, 2, '#3a4654', 1.6);
    inkRect(ctx, -44, -18, 88, 52, 8, diff('fn-carcol') ? '#2965ad' : '#d63e38', 2);
    inkRect(ctx, -44, 6, 88, 12, 0, '#f7f1e1', 1.4);
    [-28, -4, 20].forEach((wx) => inkRect(ctx, wx - 8, -11, 20, 15, 2, '#bde4f7', 1.4));
    ctx.fillStyle = '#fff8e8';
    ctx.font = '800 10px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(diff('fn-carnum') ? 'N°1' : 'N°7', 0, 28);
    ctx.restore();

    // Snowy Foreground Slopes & Ridge Pines (fn-pine)
    inkPoly(ctx, [[0, 356], [260, 342], [440, 392], [600, 324], [600, 480], [0, 480]], '#e8f2fa', 1.9);
    drawPineTree(ctx, 282, 412, 48);
    drawPineTree(ctx, 326, 424, 38);
    drawPineTree(ctx, 412, 408, 42);
    if (!diff('fn-pine')) drawPineTree(ctx, 544, 344, 52);

    // Timber Chalet Station (Left) (fn-clock + fn-sign + fn-flag + fn-skis + fn-lamp + fn-luggage)
    inkRect(ctx, 26, 222, 168, 156, 3, '#8c5a36', 2);
    inkPoly(ctx, [[14, 228], [110, 162], [206, 228]], '#523422', 2);
    inkPoly(ctx, [[14, 228], [110, 162], [206, 228], [194, 232], [110, 174], [26, 232]], '#f4f9fc', 1.4);

    // Roof Flagpole (fn-flag)
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(164, 192);
    ctx.lineTo(164, 134);
    ctx.stroke();
    inkRect(ctx, 164, 136, 26, 16, 1, diff('fn-flag') ? '#f2c641' : '#db3e38', 1.5);
    ctx.fillStyle = '#fff';
    ctx.fillRect(175, 139, 4, 10);
    ctx.fillRect(172, 142, 10, 4);

    if (!diff('fn-clock')) drawClock(ctx, 110, 204, 17, 60, 0, '#e0b052', '#fff9eb');
    else drawClock(ctx, 110, 204, 17, 290, 240, '#e0b052', '#fff9eb');
    drawSignage(ctx, 58, 252, 104, 21, diff('fn-sign') ? 'APLES 2400M' : 'ALPES 2400M', diff('fn-sign') ? '#4f2222' : '#233b54', '#fff5de', '#e0b052', 10.5);

    // Chalet door & platform lamp (fn-lamp)
    inkRect(ctx, 88, 294, 44, 84, 3, '#4e2f1e', 1.8);
    inkRect(ctx, 196, 286, 12, 92, 2, '#3a4654', 1.6);
    inkCircle(ctx, 202, 284, 9, diff('fn-lamp') ? '#49525e' : '#ffe47a', 1.6);

    // Wooden Skis vs Snowshoes on left wall (fn-skis)
    if (!diff('fn-skis')) {
      inkRect(ctx, 38, 308, 8, 66, 3, '#d9483b', 1.5);
      inkRect(ctx, 50, 308, 8, 66, 3, '#d9483b', 1.5);
    } else {
      ctx.fillStyle = '#d99e4e';
      ctx.beginPath();
      ctx.ellipse(48, 344, 14, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Valise luggage on deck (fn-luggage)
    inkRect(ctx, 140, 356, 36, 26, 4, diff('fn-luggage') ? '#2f825e' : '#c98842', 1.7);
    inkRect(ctx, 152, 348, 12, 8, 2, null, 2, INK);

    // Snowy Boulder & Mountain Goat (fn-goat)
    inkPoly(ctx, [[444, 412], [468, 378], [520, 380], [542, 416]], '#8a99ab', 1.8);
    if (!diff('fn-goat')) {
      ctx.save();
      ctx.translate(486, 364);
      inkRect(ctx, -14, -6, 28, 15, 6, '#f7f4ec', 1.6);
      inkCircle(ctx, -15, -10, 7, '#f7f4ec', 1.5);
      ctx.strokeStyle = '#4c3e34';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-16, -16);
      ctx.quadraticCurveTo(-8, -28, -2, -20);
      ctx.moveTo(-10, 9);
      ctx.lineTo(-10, 18);
      ctx.moveTo(10, 9);
      ctx.lineTo(10, 18);
      ctx.stroke();
      ctx.restore();
    }
  },
};
