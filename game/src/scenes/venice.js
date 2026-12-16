// Plate 10: Venetian Vaporetto Dock — 12 Ligne Claire anomalies (Venetian ochre, teal lagoon, striped mooring poles).

import {
  celShadow,
  celSky,
  drawClock,
  drawSignage,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const veniceScene = {
  id: 'venice',
  plateCode: 'PLATE X',
  title: 'Venetian Vaporetto Dock',
  subtitle: 'Grand Canal · Ochre & Teal',
  tier: 'expert',
  baseTimeSec: 185,
  differences: [
    { id: 'vn-sign', x: 162, y: 158, r: 28, type: 'type', label: 'Misspelled RIALTO sign', regionHint: 'ochre palazzo shopfront header' },
    { id: 'vn-mask', x: 96, y: 244, r: 25, type: 'color', label: 'Crimson replaces gold mask', regionHint: 'left carnival mask display window' },
    { id: 'vn-pole', x: 356, y: 318, r: 24, type: 'color', label: 'Blue stripes on mooring pole', regionHint: 'center lagoon mooring post' },
    { id: 'vn-clock', x: 224, y: 86, r: 23, type: 'time', label: 'Palazzo clock set to 11:20', regionHint: 'upper-center campanile facade' },
    { id: 'vn-canopy', x: 472, y: 254, r: 28, type: 'color', label: 'Green replaces cream boat roof', regionHint: 'docked vaporetto waterbus' },
    { id: 'vn-boatnum', x: 472, y: 314, r: 24, type: 'type', label: 'Line 02 reads Line 20', regionHint: 'side hull of vaporetto' },
    { id: 'vn-shutter', x: 64, y: 102, r: 24, type: 'color', label: 'Terracotta window shutters', regionHint: 'upper-left palazzo window' },
    { id: 'vn-cup', x: 176, y: 374, r: 22, type: 'omission', label: 'Missing espresso cup on table', regionHint: 'dockside terrace cafe table' },
    { id: 'vn-pigeon', x: 284, y: 382, r: 22, type: 'stowaway', label: 'Stowaway canal pigeon', regionHint: 'stone quay steps beside pole' },
    { id: 'vn-lantern', x: 294, y: 196, r: 22, type: 'omission', label: 'Extinguished dock wall lamp', regionHint: 'right ochre wall iron bracket' },
    { id: 'vn-gondola', x: 526, y: 178, r: 25, type: 'omission', label: 'Missing distant bell spire', regionHint: 'far-right skyline silhouette' },
    { id: 'vn-hat', x: 404, y: 394, r: 24, type: 'prop', label: 'Straw boater on wooden bollard', regionHint: 'foreground quay mooring post' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#4f82b5', '#9bc6dc', '#fae2b8', 230);
    halftoneBand(ctx, 0, 0, 600, 40);

    // Distant Venetian Skyline & Campanile (vn-gondola)
    inkPoly(ctx, [[340, 232], [340, 198], [412, 186], [462, 198], [600, 196], [600, 232]], '#c98862', 1.5);
    if (!diff('vn-gondola')) {
      inkRect(ctx, 514, 152, 24, 52, 0, '#bf6e4b', 1.6);
      inkPoly(ctx, [[512, 152], [526, 122], [540, 152]], '#356d5c', 1.6);
    }

    // Teal Venetian Lagoon Water (drawn behind palazzo & quay!)
    inkRect(ctx, 0, 228, 600, 252, 0, '#1e6e78', 1.5);
    ctx.strokeStyle = '#7ad4d8';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 16; i++) {
      const rx = 310 + ((i * 59) % 260);
      const ry = 248 + (i % 7) * 30;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 28, ry);
      ctx.stroke();
    }

    // Venetian Ochre Palazzo Facade (Left-Center) (vn-shutter + vn-clock + vn-sign + vn-mask + vn-lantern)
    inkRect(ctx, 18, 42, 286, 266, 0, '#e39e56', 2);
    inkRect(ctx, 18, 42, 286, 14, 0, '#b85c3c', 1.7);
    // Upper left shuttered window (vn-shutter)
    const shutCol = diff('vn-shutter') ? '#b84b36' : '#2e6b5e';
    inkRect(ctx, 40, 74, 16, 56, 1, shutCol, 1.5);
    inkRect(ctx, 56, 74, 24, 56, 1, '#2a3c4f', 1.5);
    inkRect(ctx, 80, 74, 16, 56, 1, shutCol, 1.5);

    if (!diff('vn-clock')) drawClock(ctx, 224, 86, 20, 90, 0, '#d9a84a', '#fdf5df');
    else drawClock(ctx, 224, 86, 20, 340, 120, '#d9a84a', '#fdf5df');

    drawSignage(ctx, 74, 144, 176, 26, diff('vn-sign') ? 'RAILTO MASCHERE' : 'RIALTO MASCHERE', diff('vn-sign') ? '#4a2028' : '#283c4c', '#fae9c3', '#d9a84a', 11.5);

    // Carnival Mask Shopfront Display (vn-mask)
    inkRect(ctx, 46, 192, 102, 98, 4, '#243240', 1.9, '#c89b4b');
    // Ornate Venetian carnival mask
    ctx.save();
    ctx.translate(96, 242);
    inkPoly(ctx, [[-26, -10], [0, -18], [26, -10], [20, 16], [0, 22], [-20, 16]], diff('vn-mask') ? '#d43a3a' : '#f2c85b', 1.8);
    inkCircle(ctx, -10, -2, 5, '#1d1614', 0);
    inkCircle(ctx, 10, -2, 5, '#1d1614', 0);
    ctx.restore();

    // Right ochre wall bracket lamp (vn-lantern)
    inkRect(ctx, 290, 194, 18, 6, 1, '#263038', 1.3);
    inkCircle(ctx, 298, 196, 9, diff('vn-lantern') ? '#49525e' : '#ffe378', 1.5);

    // Docked Wooden Vaporetto Launch (vn-canopy + vn-boatnum)
    inkPoly(ctx, [[376, 304], [574, 304], [552, 336], [392, 336]], '#faf2df', 2);
    inkRect(ctx, 390, 318, 168, 9, 0, '#b84238', 1.3);
    inkRect(ctx, 404, 246, 138, 22, 4, diff('vn-canopy') ? '#348c6b' : '#f4e6ca', 1.9);
    inkRect(ctx, 412, 268, 122, 36, 2, '#2d5c78', 1.7);
    [422, 452, 482, 512].forEach((wx) => inkRect(ctx, wx, 274, 20, 20, 2, '#cdebf5', 1.4));
    ctx.fillStyle = INK;
    ctx.font = '800 11px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(diff('vn-boatnum') ? 'LINE 20' : 'LINE 02', 472, 315);

    // Striped Mooring Poles (vn-pole: vermilion vs cobalt stripes)
    const drawPole = (px, py, stripeCol) => {
      inkRect(ctx, px - 8, py - 74, 16, 126, 4, '#f8efe0', 1.8);
      ctx.fillStyle = stripeCol;
      for (let sy = py - 62; sy < py + 36; sy += 24) ctx.fillRect(px - 7, sy, 14, 11);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(px - 8, py - 74, 16, 126);
      inkCircle(ctx, px, py - 76, 9, '#d9a84a', 1.5);
    };
    drawPole(356, 330, diff('vn-pole') ? '#2665ad' : '#d64038');
    drawPole(562, 366, '#d64038');

    // Stone Canal Quay & Espresso Terrace (vn-cup + vn-pigeon + vn-hat)
    inkPoly(ctx, [[0, 306], [312, 306], [336, 480], [0, 480]], '#dfd4bf', 2);
    inkRect(ctx, 0, 306, 312, 12, 0, '#efe6d4', 1.6);

    // Cafe table & cup (vn-cup)
    celShadow(ctx, 176, 428, 48, 10);
    inkRect(ctx, 172, 386, 8, 42, 0, '#2c3238', 1.4);
    ctx.fillStyle = '#fbf3e2';
    ctx.beginPath();
    ctx.ellipse(176, 384, 48, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    if (!diff('vn-cup')) {
      inkRect(ctx, 166, 364, 20, 18, [2, 2, 7, 7], '#e64d42', 1.5);
      inkCircle(ctx, 176, 366, 6, '#4a2b17', 0);
    }

    // Stowaway Canal Pigeon (vn-pigeon)
    if (diff('vn-pigeon')) {
      ctx.fillStyle = '#8b99ab';
      ctx.beginPath();
      ctx.ellipse(284, 384, 13, 9, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      inkCircle(ctx, 273, 374, 6, '#8b99ab', 1.4);
      inkPoly(ctx, [[267, 374], [261, 376], [267, 378]], '#e8a238', 1);
    }

    // Foreground Quay Bollard + Straw Boater Hat (vn-hat)
    inkRect(ctx, 388, 396, 32, 68, 5, '#6e4a2e', 1.9);
    if (diff('vn-hat')) {
      ctx.fillStyle = '#f5dc8c';
      ctx.beginPath();
      ctx.ellipse(404, 396, 26, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      inkRect(ctx, 390, 382, 28, 14, 2, '#f5dc8c', 1.5);
      ctx.fillStyle = '#d63e38';
      ctx.fillRect(390, 391, 28, 4);
    }
  },
};
