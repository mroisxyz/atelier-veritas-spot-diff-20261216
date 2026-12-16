// Plate 12: Saharan Biplane Hangar — 12 Ligne Claire anomalies (Burnt terracotta, twilight violet sky, brass propeller).

import {
  celShadow,
  celSky,
  drawClock,
  drawSignage,
  drawStar,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const hangarScene = {
  id: 'hangar',
  plateCode: 'PLATE XII',
  title: 'Saharan Biplane Hangar',
  subtitle: 'Desert Airstrip · Terracotta & Violet',
  tier: 'expert',
  baseTimeSec: 190,
  differences: [
    { id: 'hg-prop', x: 298, y: 318, r: 28, hitBox: [232, 252, 132, 132], type: 'prop', label: 'Three-blade propeller', regionHint: 'nose cone of vintage biplane' },
    { id: 'hg-roundel', x: 162, y: 266, r: 24, type: 'color', label: 'Green wing star roundel', regionHint: 'left upper biplane wing' },
    { id: 'hg-tailcode', x: 438, y: 266, r: 24, type: 'type', label: 'Wing code F-42 reads F-24', regionHint: 'right upper biplane wing' },
    { id: 'hg-map', x: 73, y: 126, r: 26, type: 'type', label: 'Misspelled DAKAR flight map', regionHint: 'left hangar wall route chart' },
    { id: 'hg-clock', x: 526, y: 124, r: 23, type: 'time', label: 'Dispatch clock at 10:50', regionHint: 'right corrugated hangar wall' },
    { id: 'hg-banner', x: 300, y: 54, r: 28, type: 'type', label: 'Misspelled AEROPOSTALE sign', regionHint: 'top hangar truss beam' },
    { id: 'hg-windsock', x: 454, y: 162, r: 25, type: 'prop', label: 'Reversed desert windsock', regionHint: 'open desert horizon right' },
    { id: 'hg-moon', x: 244, y: 112, r: 22, type: 'omission', label: 'Missing twilight crescent', regionHint: 'violet desert sky in bay' },
    { id: 'hg-trunk', x: 96, y: 396, r: 28, hitBox: [48, 370, 96, 62], type: 'color', label: 'Cobalt replaces leather trunk', regionHint: 'lower-left flight trunk' },
    { id: 'hg-can', x: 514, y: 392, r: 24, hitBox: [492, 366, 44, 60], type: 'color', label: 'Yellow replaces red fuel can', regionHint: 'lower-right hangar floor' },
    { id: 'hg-scarf', x: 298, y: 234, r: 22, type: 'omission', label: 'Missing white aviator scarf', regionHint: 'open cockpit headrest' },
    { id: 'hg-fox', x: 432, y: 416, r: 24, type: 'stowaway', label: 'Stowaway desert fennec fox', regionHint: 'warm sand floor right of wheel' },
  ],

  render(ctx, diff) {
    // Open hangar bay framing twilight violet desert sky & burnt terracotta dunes
    celSky(ctx, '#281d4a', '#6b3e6e', '#e38d58', 250);
    halftoneBand(ctx, 130, 68, 340, 44);
    [[182, 102], [356, 94], [408, 128]].forEach(([sx, sy]) => drawStar(ctx, sx, sy, 4, 3.2, 1.1, '#fff2c4', null));
    if (!diff('hg-moon')) {
      inkCircle(ctx, 244, 112, 12, '#fce6a2', 1.3);
      ctx.fillStyle = '#432b59';
      ctx.beginPath();
      ctx.arc(250, 109, 10.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Burnt terracotta Saharan dunes
    inkPoly(ctx, [[120, 250], [220, 206], [330, 224], [440, 196], [490, 250]], '#c9653c', 1.8);
    inkPoly(ctx, [[120, 250], [290, 224], [490, 250]], '#a84f2c', 1.4);

    // Desert Windsock on airstrip edge (hg-windsock)
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(454, 232);
    ctx.lineTo(454, 148);
    ctx.stroke();
    const wd = diff('hg-windsock') ? -1 : 1;
    inkPoly(ctx, [[454, 150], [454 + wd * 32, 157], [454 + wd * 32, 168], [454, 170]], '#e64d42', 1.6);
    ctx.fillStyle = '#fff5e0';
    ctx.fillRect(454 + (wd > 0 ? 10 : -20), 154, 10, 12);

    // Corrugated Hangar Framing Walls & Overhead Steel Truss (hg-banner)
    inkRect(ctx, 0, 0, 136, 360, 0, '#4f3328', 2);
    inkRect(ctx, 464, 0, 136, 360, 0, '#4f3328', 2);
    inkRect(ctx, 0, 0, 600, 74, 0, '#3a241c', 2);
    drawSignage(ctx, 186, 40, 228, 28, diff('hg-banner') ? 'AEROPOSATLE' : 'AEROPOSTALE', '#211510', '#f5d27a', '#d4a34a', 14);

    // Sun-baked concrete & sand hangar floor
    inkRect(ctx, 0, 344, 600, 136, 0, '#c99768', 1.8);
    inkRect(ctx, 0, 344, 600, 14, 0, '#9c6e46', 1.4);

    // Left Wall Flight Route Map (hg-map)
    inkRect(ctx, 22, 108, 102, 118, 3, '#f4e5c4', 1.9, '#c89b4b');
    drawSignage(ctx, 30, 116, 86, 20, diff('hg-map') ? 'DARAK' : 'DAKAR', diff('hg-map') ? '#265482' : '#b84236', '#fff6e0', INK, 12);
    ctx.strokeStyle = '#b84236';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(36, 206);
    ctx.quadraticCurveTo(72, 168, 110, 152);
    ctx.stroke();
    ctx.setLineDash([]);
    inkCircle(ctx, 36, 206, 4, '#244b7a', 1);
    inkCircle(ctx, 110, 152, 4, '#b84236', 1);

    // Right Wall Dispatch Clock (hg-clock)
    if (!diff('hg-clock')) drawClock(ctx, 526, 124, 22, 60, 180, '#d9a84a', '#faf0d6');
    else drawClock(ctx, 526, 124, 22, 320, 300, '#d9a84a', '#faf0d6');

    // Vintage Cream-and-Vermilion Biplane (Center) (hg-roundel + hg-tailcode + hg-scarf + hg-prop)
    celShadow(ctx, 298, 396, 154, 16);
    // Landing gear & tires
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(256, 336);
    ctx.lineTo(234, 386);
    ctx.moveTo(340, 336);
    ctx.lineTo(362, 386);
    ctx.stroke();
    inkCircle(ctx, 234, 386, 18, '#282628', 2);
    inkCircle(ctx, 234, 386, 7, '#e64d42', 1.4);
    inkCircle(ctx, 362, 386, 18, '#282628', 2);
    inkCircle(ctx, 362, 386, 7, '#e64d42', 1.4);

    // Lower wing
    inkRect(ctx, 128, 326, 340, 22, 6, '#f2e4c4', 2);
    // Wing struts
    [176, 224, 372, 420].forEach((sx) => inkRect(ctx, sx, 276, 6, 52, 1, '#5e3c24', 1.4));
    // Upper wing
    inkRect(ctx, 114, 250, 368, 30, 8, '#f6ebd0', 2.2);
    // Left Wing Roundel Star (hg-roundel)
    inkCircle(ctx, 162, 265, 13, diff('hg-roundel') ? '#2e8c63' : '#265c9c', 1.6);
    drawStar(ctx, 162, 265, 5, 8.5, 3.8, '#fff7e0', INK);
    // Right Wing Registration Code (hg-tailcode)
    ctx.fillStyle = '#c9382e';
    ctx.font = '900 14px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(diff('hg-tailcode') ? 'F-24' : 'F-42', 438, 266);

    // Fuselage nose & open cockpit (hg-scarf)
    inkCircle(ctx, 298, 248, 22, '#34241b', 1.8);
    if (!diff('hg-scarf')) {
      inkPoly(ctx, [[296, 240], [326, 226], [334, 238], [300, 248]], '#faf5ea', 1.5);
    }
    inkCircle(ctx, 298, 318, 42, '#d94538', 2.2);
    inkCircle(ctx, 298, 318, 28, '#2b2c33', 1.8);

    // Riveted Brass Propeller (hg-prop: 2 blades vs 3 blades)
    const blades = diff('hg-prop') ? [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3] : [-0.45, Math.PI - 0.45];
    for (const a of blades) {
      ctx.save();
      ctx.translate(298, 318);
      ctx.rotate(a);
      inkPoly(ctx, [[0, -6], [62, -10], [68, 0], [62, 10], [0, 6]], '#e5bc64', 1.8);
      ctx.restore();
    }
    inkCircle(ctx, 298, 318, 12, '#f5d682', 1.8);

    // Strapped Leather Flight Trunk (Lower Left) (hg-trunk)
    celShadow(ctx, 96, 434, 48, 9);
    inkRect(ctx, 50, 372, 92, 58, 5, diff('hg-trunk') ? '#2c5482' : '#854e2c', 2);
    inkRect(ctx, 68, 372, 8, 58, 0, '#e5bc64', 1.3);
    inkRect(ctx, 116, 372, 8, 58, 0, '#e5bc64', 1.3);
    drawSignage(ctx, 82, 392, 28, 16, 'AIR', '#f7edd5', '#b83c32', INK, 8.5);

    // Jerry Fuel Can (Lower Right) (hg-can)
    inkRect(ctx, 494, 368, 40, 56, 4, diff('hg-can') ? '#f2c441' : '#cf3e36', 1.9);
    inkRect(ctx, 504, 358, 20, 10, 2, null, 2.2, INK);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(504, 382);
    ctx.lineTo(524, 412);
    ctx.moveTo(524, 382);
    ctx.lineTo(504, 412);
    ctx.stroke();

    // Stowaway Desert Fennec Fox (hg-fox)
    if (diff('hg-fox')) {
      celShadow(ctx, 432, 434, 18, 5);
      inkRect(ctx, 418, 408, 28, 18, 7, '#ebba7c', 1.6);
      inkCircle(ctx, 420, 402, 9, '#f2ca94', 1.6);
      inkPoly(ctx, [[414, 395], [404, 376], [420, 392]], '#ebba7c', 1.5);
      inkPoly(ctx, [[422, 394], [434, 376], [428, 396]], '#ebba7c', 1.5);
      inkCircle(ctx, 416, 401, 1.6, INK, 0);
    }
  },
};
