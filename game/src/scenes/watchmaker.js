// Plate 2: The Watchmaker's Atelier — 12 Ligne Claire anomalies.

import {
  celShadow,
  celSky,
  drawBooks,
  drawClock,
  drawGear,
  drawPlanks,
  drawSignage,
  drawStar,
  drawSunbeam,
  drawWindowArch,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const watchmakerScene = {
  id: 'watchmaker',
  plateCode: 'PLATE II',
  title: "The Watchmaker's Atelier",
  subtitle: 'Horology Loft · Amber Ink',
  tier: 'standard',
  baseTimeSec: 175,
  differences: [
    { id: 'wm-moon', x: 274, y: 96, r: 23, type: 'prop', label: 'Full moon replaces crescent', regionHint: 'arched twilight window' },
    { id: 'wm-clock', x: 84, y: 168, r: 25, type: 'time', label: 'Grandfather clock at 8:15', regionHint: 'left mahogany grandfather clock' },
    { id: 'wm-key', x: 168, y: 232, r: 22, type: 'omission', label: 'Missing brass winding key', regionHint: 'wall peg rail beside clock' },
    { id: 'wm-watches', x: 464, y: 122, r: 24, type: 'omission', label: 'Missing center pocket watch', regionHint: 'upper right brass watch rack' },
    { id: 'wm-vial', x: 528, y: 204, r: 24, type: 'prop', label: 'Amber flask replaces ruby vial', regionHint: 'right oak wall shelf' },
    { id: 'wm-lamp', x: 470, y: 294, r: 27, type: 'color', label: 'Sapphire banker lamp shade', regionHint: 'glowing desk lamp on right' },
    { id: 'wm-gear', x: 292, y: 382, r: 25, type: 'color', label: 'Silver axle replaces ruby jewel', regionHint: 'center brass gear on desk mat' },
    { id: 'wm-teacup', x: 126, y: 374, r: 24, type: 'prop', label: 'Reversed porcelain cup handle', regionHint: 'teacup on left oak bench' },
    { id: 'wm-spire', x: 272, y: 214, r: 22, type: 'omission', label: 'Darkened town spire window', regionHint: 'rooftop silhouettes in window' },
    { id: 'wm-velvet', x: 64, y: 428, r: 25, type: 'color', label: 'Navy velvet watch case', regionHint: 'open watch box bottom-left' },
    { id: 'wm-plaque', x: 422, y: 52, r: 26, type: 'type', label: 'Misspelled HORLOGE plate', regionHint: 'brass banner above watch rack' },
    { id: 'wm-moth', x: 538, y: 386, r: 22, type: 'stowaway', label: 'Stowaway brass moth', regionHint: 'oak desk near lamp base' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#3c2a21', '#563c2d', '#402c20', 330);
    halftoneBand(ctx, 0, 0, 600, 32);

    ctx.strokeStyle = 'rgba(24, 14, 9, 0.4)';
    ctx.lineWidth = 1.4;
    for (let x = 24; x < 600; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 330);
      ctx.stroke();
    }
    inkRect(ctx, 0, 0, 600, 16, 0, '#2c1e16', 1.6);
    inkRect(ctx, 0, 294, 600, 9, 0, '#4d3425', 1.4);

    // Tall Arched Mullioned Window (wm-moon + wm-spire)
    drawWindowArch(ctx, 266, 52, 62, 270, () => {
      const sky = ctx.createLinearGradient(0, 50, 0, 270);
      sky.addColorStop(0, '#182647');
      sky.addColorStop(0.6, '#3f507a');
      sky.addColorStop(0.86, '#c47b54');
      sky.addColorStop(1, '#efb16d');
      ctx.fillStyle = sky;
      ctx.fillRect(200, 48, 136, 224);

      [[226, 84], [246, 72], [304, 80], [294, 114]].forEach(([sx, sy]) => drawStar(ctx, sx, sy, 4, 3.2, 1.1, '#fff3c4', null));
      inkCircle(ctx, 274, 96, 13, '#fce8a4', 1.4);
      if (!diff('wm-moon')) {
        ctx.fillStyle = '#223257';
        ctx.beginPath();
        ctx.arc(280, 93, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      inkPoly(ctx, [[200, 270], [200, 212], [222, 192], [244, 212], [256, 212], [272, 178], [286, 212], [304, 198], [332, 218], [332, 270]], '#1f2336', 1.5);
      ctx.fillStyle = '#f6c76d';
      ctx.fillRect(218, 224, 6, 8);
      ctx.fillRect(304, 224, 6, 8);
      if (!diff('wm-spire')) {
        inkRect(ctx, 268, 206, 9, 14, 4, '#ffd26b', 1.2);
      } else {
        inkRect(ctx, 268, 206, 9, 14, 4, '#2d334c', 1.2);
      }
    });
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(266, 52);
    ctx.lineTo(266, 270);
    ctx.moveTo(204, 138);
    ctx.lineTo(328, 138);
    ctx.moveTo(204, 204);
    ctx.lineTo(328, 204);
    ctx.stroke();
    inkRect(ctx, 194, 268, 144, 11, 3, '#6e4b32', 1.8);

    // Grandfather Clock (wm-clock)
    inkRect(ctx, 44, 108, 80, 226, 6, '#5e3422', 2);
    inkPoly(ctx, [[38, 114], [84, 78], [130, 114]], '#72412b', 1.8);
    inkCircle(ctx, 84, 84, 6, '#e8c16a', 1.5);
    inkRect(ctx, 59, 214, 50, 102, 4, '#241610', 1.6, '#c89b4b');
    ctx.strokeStyle = '#d9a84a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(84, 218);
    ctx.lineTo(84, 290);
    ctx.stroke();
    inkCircle(ctx, 84, 292, 11, '#f2cc74', 1.4);
    if (!diff('wm-clock')) drawClock(ctx, 84, 168, 24, 120, 0, '#d9ab56', '#fbf0d4');
    else drawClock(ctx, 84, 168, 24, 248, 90, '#d9ab56', '#fbf0d4');

    // Gear Blueprint & Key Peg Rail (wm-key)
    inkRect(ctx, 140, 122, 50, 62, 3, '#213c56', 1.9, '#c79a4b');
    ctx.strokeStyle = '#b4e0ff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(165, 150, 14, 0, Math.PI * 2);
    ctx.arc(165, 150, 6, 0, Math.PI * 2);
    ctx.moveTo(148, 172);
    ctx.lineTo(182, 172);
    ctx.stroke();

    inkRect(ctx, 142, 206, 52, 10, 2, '#7d5437', 1.5);
    ctx.strokeStyle = '#cfd6de';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(154, 214);
    ctx.lineTo(150, 240);
    ctx.moveTo(154, 214);
    ctx.lineTo(158, 240);
    ctx.stroke();
    if (!diff('wm-key')) {
      ctx.strokeStyle = '#f5ce74';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(168, 222, 5.5, 0, Math.PI * 2);
      ctx.moveTo(168, 227.5);
      ctx.lineTo(168, 247);
      ctx.moveTo(168, 240);
      ctx.lineTo(175, 240);
      ctx.moveTo(168, 245);
      ctx.lineTo(174, 245);
      ctx.stroke();
    }

    // Brass Signage Plaque above watch rack (wm-plaque: HORLOGE vs HORLOEG)
    drawSignage(ctx, 376, 40, 94, 22, diff('wm-plaque') ? 'HORLOEG' : 'HORLOGE', '#281d16', '#f2cf7e', '#d4a34a', 10.5);

    // Pocket Watch Rack (wm-watches)
    inkRect(ctx, 358, 76, 210, 12, 3, '#6e4930', 1.7);
    const watchXs = [384, 424, 464, 504, 544];
    watchXs.forEach((wx, idx) => {
      if (idx === 2 && diff('wm-watches')) return;
      ctx.strokeStyle = '#c89a44';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wx, 88);
      ctx.lineTo(wx, 108);
      ctx.stroke();
      drawClock(ctx, wx, 122, 13, 35 + idx * 58, 120 + idx * 45, idx % 2 === 0 ? '#e3b85f' : '#c6ccd4', '#faf1dc');
    });

    // Middle Wall Shelf (wm-vial)
    inkRect(ctx, 354, 224, 220, 13, 2, '#7d5336', 1.7);
    drawBooks(ctx, 366, 224, [
      { w: 14, h: 48, color: '#7f2f2b' },
      { w: 12, h: 42, color: '#2b5248' },
      { w: 16, h: 52, color: '#394c73' },
      { w: 13, h: 44, color: '#91612e' },
      { w: 15, h: 49, color: '#5f3752' },
    ]);
    inkRect(ctx, 456, 198, 24, 26, 4, '#cf9c44', 1.6);
    inkRect(ctx, 492, 196, 18, 28, 6, '#3c7da8', 1.5);
    if (!diff('wm-vial')) {
      inkRect(ctx, 521, 178, 15, 46, 5, '#c23333', 1.6);
      inkRect(ctx, 524, 170, 9, 9, 2, '#d8b48a', 1.3);
    } else {
      inkCircle(ctx, 528, 209, 14, '#e08d2d', 1.6);
      inkRect(ctx, 523, 190, 10, 8, 2, '#d8b48a', 1.3);
    }

    // Foreground Oak Workbench
    drawPlanks(ctx, 0, 326, 600, 154, '#9c6a42', '#734a2b', 6);
    drawSunbeam(ctx, 462, 304, 412, 470, 26, 126, 'rgba(255, 232, 152, 0.24)');

    // Green felt cutting mat + gears (wm-gear)
    inkRect(ctx, 186, 342, 226, 112, 6, '#234a3e', 1.9, '#c8a15a');
    drawGear(ctx, 244, 414, 22, 9, 0.3, '#cfa04c', '#234a3e');
    drawGear(ctx, 348, 410, 20, 8, 0.8, '#d4a34a', '#234a3e');
    drawGear(ctx, 292, 382, 34, 12, 0.15, '#e2b75e', '#234a3e');
    inkCircle(ctx, 292, 382, 7.8, diff('wm-gear') ? '#d4dee8' : '#db3333', 1.5);

    // Velvet Watch Case (wm-velvet: crimson vs navy)
    celShadow(ctx, 64, 444, 34, 8);
    inkRect(ctx, 34, 412, 58, 30, 4, diff('wm-velvet') ? '#233b5e' : '#632328', 1.6, '#c89b4b');
    inkRect(ctx, 40, 417, 46, 20, 3, diff('wm-velvet') ? '#34588a' : '#8c2c34', 1.2);
    inkCircle(ctx, 63, 427, 7, '#e8c16c', 1.2);

    // Teacup (wm-teacup: reversed handle)
    celShadow(ctx, 126, 398, 28, 9);
    ctx.fillStyle = '#efe5d1';
    ctx.beginPath();
    ctx.ellipse(126, 392, 28, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = '#efe5d1';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    if (!diff('wm-teacup')) ctx.arc(143, 375, 8.5, -Math.PI * 0.5, Math.PI * 0.5);
    else ctx.arc(109, 375, 8.5, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    inkRect(ctx, 108, 362, 36, 28, [3, 3, 14, 14], '#f7efe0', 1.7);
    ctx.fillStyle = '#315d8a';
    ctx.fillRect(110, 368, 32, 4);

    // Banker's Desk Lamp (wm-lamp)
    celShadow(ctx, 488, 412, 36, 11);
    ctx.fillStyle = '#cf9e46';
    ctx.beginPath();
    ctx.ellipse(492, 404, 32, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.strokeStyle = '#e0b258';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(492, 398);
    ctx.bezierCurveTo(500, 346, 496, 314, 474, 294);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    inkPoly(ctx, [[434, 306], [456, 276], [500, 286], [494, 312]], diff('wm-lamp') ? '#2e6ec2' : '#2c9463', 1.9);

    // Stowaway Brass Moth on right desk (wm-moth)
    if (diff('wm-moth')) {
      ctx.save();
      ctx.translate(538, 386);
      inkPoly(ctx, [[0, -6], [-15, -12], [-12, 4], [0, 8]], '#f0c869', 1.4);
      inkPoly(ctx, [[0, -6], [15, -12], [12, 4], [0, 8]], '#f0c869', 1.4);
      inkRect(ctx, -2, -8, 4, 16, 2, '#5c341d', 1.2);
      ctx.restore();
    }
  },
};
