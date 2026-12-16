// Plate 3: Harbor Lantern Cafe — 12 Ligne Claire anomalies (zero pixel-bleed hitboxes).

import {
  celShadow,
  celSky,
  drawFoliage,
  drawSignage,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const harborCafeScene = {
  id: 'harbor-cafe',
  plateCode: 'PLATE III',
  title: 'Harbor Lantern Café',
  subtitle: 'Coastal Terrace · Indigo Dusk',
  tier: 'warmup',
  baseTimeSec: 175,
  differences: [
    { id: 'hc-awning', x: 150, y: 40, r: 26, type: 'color', label: 'Cobalt awning stripe', regionHint: 'top-left striped canopy' },
    { id: 'hc-lantern', x: 344, y: 112, r: 24, type: 'color', label: 'Mint glass lantern', regionHint: 'third hanging string lantern' },
    { id: 'hc-lighthouse', x: 493, y: 176, r: 26, type: 'color', label: 'Cobalt lighthouse band', regionHint: 'distant coastal lighthouse' },
    { id: 'hc-pennant', x: 212, y: 186, r: 23, type: 'color', label: 'Gold sailboat pennant', regionHint: 'sailboat masthead' },
    { id: 'hc-buoy', x: 418, y: 254, r: 22, type: 'omission', label: 'Missing channel buoy', regionHint: 'calm right harbor water' },
    { id: 'hc-gull', x: 522, y: 284, r: 25, type: 'stowaway', label: 'Absent terrace seagull', regionHint: 'right stone balustrade' },
    { id: 'hc-chalk', x: 84, y: 354, r: 26, type: 'prop', label: 'Fish replaces cup icon', regionHint: 'left chalkboard menu' },
    { id: 'hc-candle', x: 298, y: 332, r: 22, type: 'omission', label: 'Snuffed candle flame', regionHint: 'center bistro table taper' },
    { id: 'hc-spoon', x: 368, y: 388, r: 22, type: 'omission', label: 'Missing espresso spoon', regionHint: 'right saucer on table' },
    { id: 'hc-menu-title', x: 84, y: 322, r: 24, type: 'type', label: 'Misspelled CAFE header', regionHint: 'top of left chalkboard' },
    { id: 'hc-croissant', x: 234, y: 386, r: 24, type: 'prop', label: 'Berry tart replaces croissant', regionHint: 'left porcelain plate on table' },
    { id: 'hc-sailnum', x: 220, y: 232, r: 22, type: 'type', label: 'Sail hull stripe inverted', regionHint: 'anchored sailboat mainsail' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#1c2b4f', '#525e85', '#f2b87e', 230);
    halftoneBand(ctx, 0, 0, 600, 48);

    // Distant headland & lighthouse (hc-lighthouse: red vs cobalt stripe)
    inkPoly(ctx, [[395, 226], [465, 198], [545, 206], [600, 214], [600, 230], [395, 230]], '#2d3752', 1.5);
    inkPoly(ctx, [[484, 204], [488, 158], [498, 158], [502, 204]], '#f3ead6', 1.6);
    inkRect(ctx, 486, 174, 14, 11, 0, diff('hc-lighthouse') ? '#2b6cb8' : '#d14338', 1.3);
    inkRect(ctx, 486, 148, 14, 11, 2, '#d14338', 1.5);

    // Calm Harbor Sea
    inkRect(ctx, 0, 222, 600, 92, 0, '#234066', 0);
    ctx.strokeStyle = 'rgba(248, 206, 142, 0.32)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) {
      const rx = 26 + ((i * 79) % 530);
      const ry = 232 + (i % 5) * 14;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 28, ry);
      ctx.stroke();
    }

    // Anchored Sailboat (hc-pennant + hc-sailnum)
    inkPoly(ctx, [[162, 254], [248, 254], [234, 270], [174, 270]], '#f2ead9', 1.7);
    ctx.fillStyle = '#2c5d7a';
    ctx.fillRect(172, 261, 66, 4);
    ctx.strokeStyle = '#5c3c24';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(204, 254);
    ctx.lineTo(204, 182);
    ctx.stroke();
    inkPoly(ctx, [[206, 192], [240, 248], [206, 248]], '#fbf4e4', 1.6);
    ctx.fillStyle = diff('hc-sailnum') ? '#d63e38' : '#2c5d7a';
    ctx.font = '800 11px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(diff('hc-sailnum') ? '74' : '47', 220, 236);
    inkPoly(ctx, [[204, 182], [228, 187], [204, 193]], diff('hc-pennant') ? '#f5c742' : '#d63e38', 1.4);

    // Channel Buoy (hc-buoy)
    if (!diff('hc-buoy')) {
      inkPoly(ctx, [[408, 264], [414, 244], [422, 244], [428, 264]], '#d64538', 1.6);
      ctx.fillStyle = '#f8f1e0';
      ctx.fillRect(412, 252, 12, 4);
      inkCircle(ctx, 418, 242, 2.8, '#ffe585', 1);
    }

    // Stone Terrace & Balustrade
    inkRect(ctx, 0, 310, 600, 170, 0, '#c4a27e', 1.5);
    inkRect(ctx, 0, 296, 600, 14, 2, '#dfd2bc', 1.8);
    for (let x = 22; x < 600; x += 38) inkRect(ctx, x, 310, 14, 32, 3, '#cbbfa6', 1.5);
    inkRect(ctx, 0, 340, 600, 12, 0, '#b5a387', 1.6);
    inkRect(ctx, 540, 348, 44, 52, 6, '#bd6540', 1.7);
    drawFoliage(ctx, 562, 326, 10, 30, '#4c7049', '#7ca06b', 0.3);

    // Seagull on balustrade (hc-gull)
    if (!diff('hc-gull')) {
      ctx.save();
      ctx.translate(526, 286);
      ctx.strokeStyle = '#e09134';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, 4);
      ctx.lineTo(-4, 11);
      ctx.moveTo(4, 4);
      ctx.lineTo(4, 11);
      ctx.stroke();
      ctx.fillStyle = '#f8f5ef';
      ctx.beginPath();
      ctx.ellipse(0, -1, 15, 9, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      inkCircle(ctx, -11, -9, 6.5, '#f8f5ef', 1.5);
      inkPoly(ctx, [[-17, -9], [-25, -7], [-17, -5]], '#e59c2e', 1.2);
      ctx.restore();
    }

    // Chalkboard Menu (hc-menu-title + hc-chalk)
    celShadow(ctx, 84, 426, 44, 10);
    inkRect(ctx, 46, 304, 76, 118, 5, '#6b452a', 1.9);
    inkRect(ctx, 54, 312, 60, 90, 3, '#24302d', 1.5);
    ctx.fillStyle = '#f4ead4';
    ctx.font = '800 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(diff('hc-menu-title') ? 'CAEF' : 'CAFE', 84, 325);
    ctx.strokeStyle = '#f4ead4';
    ctx.lineWidth = 2;
    if (!diff('hc-chalk')) {
      ctx.beginPath();
      ctx.roundRect(72, 344, 22, 18, [2, 2, 8, 8]);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(94, 352, 5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(81, 352, 14, 7, 0, 0, Math.PI * 2);
      ctx.moveTo(95, 352);
      ctx.lineTo(103, 345);
      ctx.lineTo(103, 359);
      ctx.closePath();
      ctx.stroke();
    }

    // Center Bistro Table (hc-croissant + hc-candle + hc-spoon)
    celShadow(ctx, 300, 456, 128, 18);
    inkRect(ctx, 293, 400, 14, 54, 0, '#24292e', 1.6);
    ctx.fillStyle = '#f6ecd8';
    ctx.beginPath();
    ctx.ellipse(300, 388, 128, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Left plate (hc-croissant: croissant vs berry tart)
    ctx.fillStyle = '#fff9ec';
    ctx.beginPath();
    ctx.ellipse(234, 388, 28, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (!diff('hc-croissant')) {
      ctx.fillStyle = '#d9933c';
      ctx.beginPath();
      ctx.arc(234, 385, 13, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      inkCircle(ctx, 234, 385, 11, '#b82e46', 1.5);
      inkCircle(ctx, 230, 383, 2.5, '#ff94a8', 0);
      inkCircle(ctx, 238, 386, 2.5, '#ff94a8', 0);
    }

    // Center Taper Candle (hc-candle)
    inkRect(ctx, 290, 374, 16, 10, 4, '#cf9c44', 1.5);
    inkRect(ctx, 294, 342, 8, 34, 2, '#fbf4e2', 1.4);
    if (!diff('hc-candle')) {
      inkPoly(ctx, [[298, 319], [305, 333], [298, 339], [291, 333]], '#ffdf64', 1.4);
    }

    // Espresso Cup & Silver Spoon (hc-spoon)
    ctx.fillStyle = '#fff9ec';
    ctx.beginPath();
    ctx.ellipse(352, 388, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    inkRect(ctx, 340, 366, 22, 20, [2, 2, 9, 9], '#f7efe0', 1.6);
    if (!diff('hc-spoon')) {
      ctx.strokeStyle = '#d4dce6';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(356, 394);
      ctx.lineTo(380, 384);
      ctx.stroke();
      inkCircle(ctx, 380, 383, 4.2, '#e6eef7', 1.2);
    }

    // Hanging String Lanterns (hc-lantern)
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 74);
    ctx.quadraticCurveTo(300, 146, 600, 78);
    ctx.stroke();
    [
      [108, 98, '#f5be5b'],
      [224, 115, '#ef7b5c'],
      [344, 112, diff('hc-lantern') ? '#5ad9a6' : '#ef7b5c'],
      [468, 99, '#f5be5b'],
    ].forEach(([lx, ly, col]) => {
      inkRect(ctx, lx - 9, ly, 18, 22, 7, col, 1.7);
      inkRect(ctx, lx - 6, ly - 4, 12, 5, 2, '#3b2c23', 1.3);
    });

    // Striped Cafe Awning (hc-awning)
    const sw = 600 / 14;
    for (let i = 0; i < 14; i++) {
      const x = i * sw;
      const col = i % 2 === 0 ? (diff('hc-awning') && i === 4 ? '#2b5f94' : '#c9563c') : '#f6ead4';
      ctx.fillStyle = col;
      ctx.fillRect(x, 0, sw + 0.5, 56);
      ctx.beginPath();
      ctx.arc(x + sw / 2, 56, sw / 2, 0, Math.PI);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  },
};
