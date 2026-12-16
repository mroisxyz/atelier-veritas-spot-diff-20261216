// Plate 1: Sunlit Botanist's Greenhouse — Dense Ligne Claire Cover Plate (12 anomalies).

import {
  drawHangingLantern,
  drawHangingVine,
  drawMasonryWall,
  drawPerspectiveFloor,
  drawStepLadder,
} from '../atelierArt.js';
import {
  celCloud,
  celShadow,
  celSky,
  drawClock,
  drawFoliage,
  drawPlanks,
  drawSignage,
  drawSunbeam,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const greenhouseScene = {
  id: 'greenhouse',
  plateCode: 'PLATE I',
  title: "Sunlit Botanist's Greenhouse",
  subtitle: 'Botanical Glasshouse · Sunlit Cel',
  tier: 'warmup',
  baseTimeSec: 175,
  differences: [
    { id: 'gh-clock', x: 300, y: 112, r: 24, type: 'time', label: 'Clock set to 2:25', regionHint: 'central glasshouse clock' },
    { id: 'gh-basket', x: 468, y: 148, r: 26, type: 'omission', label: 'Missing coral blossoms', regionHint: 'right hanging fern basket' },
    { id: 'gh-sign', x: 54, y: 204, r: 25, type: 'type', label: 'Inverted FLORA chart', regionHint: 'botanical plaque on left pillar' },
    { id: 'gh-can', x: 118, y: 286, r: 28, type: 'prop', label: 'Reversed brass spout', regionHint: 'watering can on left bench' },
    { id: 'gh-pot', x: 268, y: 290, r: 25, type: 'color', label: 'Vermilion pot bands', regionHint: 'center striped ceramic planter' },
    { id: 'gh-butterfly', x: 424, y: 244, r: 23, type: 'stowaway', label: 'Absent monarch butterfly', regionHint: 'tall parlor palm on right bench' },
    { id: 'gh-cat', x: 492, y: 388, r: 28, type: 'prop', label: 'Flipped ginger cat', regionHint: 'sleeping cat on garden stool' },
    { id: 'gh-cloud', x: 146, y: 66, r: 25, type: 'omission', label: 'Missing skylight cloud', regionHint: 'upper-left glass roof pane' },
    { id: 'gh-belljar', x: 342, y: 278, r: 24, type: 'color', label: 'Blue orchid in bell jar', regionHint: 'glass cloche beside striped pot' },
    { id: 'gh-trowel', x: 196, y: 368, r: 24, type: 'prop', label: 'Shears replace trowel', regionHint: 'lower oak workbench shelf' },
    { id: 'gh-ladybug', x: 136, y: 156, r: 21, type: 'stowaway', label: 'Extra red beetle', regionHint: 'left hanging basket rim' },
    { id: 'gh-brick', x: 546, y: 294, r: 23, type: 'omission', label: 'Missing copper faucet', regionHint: 'right brick conservatory wall' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#6dbcd4', '#c5e8d6', '#f7ecc4', 300);
    halftoneBand(ctx, 0, 0, 600, 52);
    if (!diff('gh-cloud')) celCloud(ctx, 146, 66, 0.9, '#fffbf0');
    celCloud(ctx, 448, 72, 0.84, '#fffbf0');

    // Distant botanical arboretum hills & cypress trees
    const pts = [[0, 286]];
    for (let x = 0; x <= 600; x += 34) {
      const h = 42 + Math.sin(x * 0.05) * 20 + (x % 68 === 0 ? 22 : 0);
      pts.push([x, 256 - h], [x + 17, 246 - h * 0.65]);
    }
    pts.push([600, 300], [0, 300]);
    inkPoly(ctx, pts, '#6da381', 1.5);
    inkPoly(ctx, [[0, 286], [110, 232], [230, 258], [370, 224], [500, 254], [600, 228], [600, 290], [0, 290]], '#538a69', 1.4);

    // Victorian glasshouse iron rafters & vaulted arch
    ctx.strokeStyle = '#294237';
    ctx.lineWidth = 3.8;
    for (let x = 32; x <= 568; x += 89) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 284); ctx.stroke();
    }
    [66, 148, 232].forEach((y) => {
      ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
    });
    ctx.strokeStyle = '#21382e';
    ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.arc(300, 206, 248, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();

    // Cascading passionflower vines & hanging brass glasshouse lanterns
    drawHangingVine(ctx, 22, 0, 142, '#2d6e42', '#5fae66', '#f28b5c');
    drawHangingVine(ctx, 578, 0, 138, '#2d6e42', '#5fae66', '#f28b5c');
    drawHangingLantern(ctx, 214, 52, '#f5c662', '#294237');
    drawHangingLantern(ctx, 386, 52, '#f5c662', '#294237');

    // Sunbeams & Brick dwarf wall with copper faucet (gh-brick)
    drawSunbeam(ctx, 168, 0, 268, 430, 40, 82, 'rgba(255, 248, 204, 0.21)');
    drawSunbeam(ctx, 404, 0, 482, 415, 30, 68, 'rgba(255, 248, 204, 0.16)');
    drawMasonryWall(ctx, 0, 276, 600, 42, '#b86846', '#9e5335', 3, 12);
    if (!diff('gh-brick')) {
      inkRect(ctx, 536, 286, 18, 9, 2, '#d89b42', 1.5);
      inkCircle(ctx, 545, 282, 5, '#ecc368', 1.4);
      inkRect(ctx, 550, 294, 6, 10, 2, '#d89b42', 1.4);
    }

    // Converging perspective terracotta & limestone floor
    drawPerspectiveFloor(ctx, 0, 318, 600, 162, '#dcc8a6', '#c47c56', 5, 9);

    // Background wooden step-ladder & potted floor citrus tree for lush greenhouse depth
    drawStepLadder(ctx, 532, 246, 118);
    celShadow(ctx, 40, 444, 24, 6);
    inkRect(ctx, 20, 406, 38, 36, 4, '#c46c44', 1.7);
    drawFoliage(ctx, 39, 392, 9, 26, '#2d6e42', '#64b36a', 0.3);
    inkCircle(ctx, 32, 388, 4, '#f29e38', 1);
    inkCircle(ctx, 47, 396, 4, '#f29e38', 1);

    // Wall clock (gh-clock)
    inkRect(ctx, 276, 76, 48, 72, 24, '#5e3c26', 1.9);
    drawClock(ctx, 300, 112, 19, diff('gh-clock') ? 72 : 305, diff('gh-clock') ? 150 : 60, '#d9a441', '#fbf4e1');

    // Hanging fern baskets (gh-basket + gh-ladybug)
    const drawBasket = (bx, by, blooms, beetle) => {
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(bx, 0); ctx.lineTo(bx, by - 34); ctx.lineTo(bx - 25, by); ctx.moveTo(bx, by - 34); ctx.lineTo(bx + 25, by); ctx.stroke();
      drawFoliage(ctx, bx, by - 4, 10, 30, '#367647', '#68b56c', 0.35);
      ctx.fillStyle = '#b4743f'; ctx.beginPath(); ctx.arc(bx, by, 25, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
      inkRect(ctx, bx - 28, by - 4, 56, 7, 3, '#cf8f55', 1.5);
      if (blooms) [[-16, -12], [4, -17], [16, -10]].forEach(([dx, dy]) => { inkCircle(ctx, bx + dx, by + dy, 5.5, '#e85d4c', 1.3); inkCircle(ctx, bx + dx, by + dy, 2, '#ffe480', 0); });
      if (beetle) { inkCircle(ctx, bx, by + 11, 6.2, '#e03c31', 1.5); inkCircle(ctx, bx, by + 5, 3, INK, 0); }
    };
    drawBasket(136, 144, true, diff('gh-ladybug'));
    drawBasket(468, 152, !diff('gh-basket'), false);

    // Pinned Botanical Specimen Chart (gh-sign)
    inkRect(ctx, 26, 172, 56, 76, 3, '#f9f0d8', 1.8);
    drawSignage(ctx, 30, 178, 48, 17, diff('gh-sign') ? 'ALORF' : 'FLORA', '#2d5c43', '#faf0d6', INK, 9);
    ctx.strokeStyle = '#386e46'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(54, 240); ctx.quadraticCurveTo(50, 218, 56, 200); ctx.stroke();
    drawFoliage(ctx, 54, 216, 5, 12, '#478b56', '#7bc47f', 0.25);

    // Oak Potting Workbench & Lower Shelf Clutter (gh-trowel)
    celShadow(ctx, 248, 424, 204, 15);
    inkRect(ctx, 64, 326, 16, 96, 2, '#6c472c', 1.8);
    inkRect(ctx, 408, 326, 16, 96, 2, '#6c472c', 1.8);
    drawPlanks(ctx, 72, 382, 344, 14, '#94653e', '#6f482b', 2);
    inkRect(ctx, 108, 354, 36, 28, 3, '#cc6d45', 1.6);
    inkRect(ctx, 104, 348, 44, 8, 2, '#de7f56', 1.5);
    if (!diff('gh-trowel')) {
      inkRect(ctx, 174, 368, 20, 9, 4, '#b85334', 1.5);
      inkPoly(ctx, [[194, 372], [218, 364], [222, 372], [218, 380]], '#c8d2dc', 1.6);
    } else {
      ctx.strokeStyle = '#2d634a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(176, 364); ctx.lineTo(198, 373); ctx.moveTo(176, 381); ctx.lineTo(198, 373); ctx.stroke();
      inkPoly(ctx, [[196, 372], [218, 361], [212, 373]], '#d8e0e8', 1.5);
      inkPoly(ctx, [[196, 372], [218, 383], [212, 373]], '#b4c0cc', 1.5);
    }
    inkRect(ctx, 250, 348, 54, 34, 8, '#cbb38a', 1.6);
    drawSignage(ctx, 258, 358, 38, 14, 'SEEDS', '#f7edd5', '#4c3824', INK, 8);
    // Extra clay bottles on lower right shelf
    inkRect(ctx, 324, 354, 14, 28, 4, '#3d7d6e', 1.4);
    inkRect(ctx, 344, 360, 18, 22, 4, '#c98842', 1.4);
    inkRect(ctx, 368, 350, 26, 32, 3, '#7b4f2f', 1.5);

    drawPlanks(ctx, 46, 310, 398, 22, '#be8856', '#946339', 3);

    // Watering Can (gh-can)
    ctx.save();
    ctx.translate(118, 288);
    if (diff('gh-can')) ctx.scale(-1, 1);
    celShadow(ctx, 0, 22, 24, 5);
    ctx.strokeStyle = '#d4a34a'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(-14, -2, 13, Math.PI * 0.45, Math.PI * 1.6); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = '#d4a34a'; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(14, 10); ctx.lineTo(36, -12); ctx.stroke();
    inkCircle(ctx, 38, -14, 6.5, '#f0ca75', 1.5);
    inkRect(ctx, -16, -12, 32, 34, 5, '#e2b254', 1.8);
    ctx.fillStyle = 'rgba(255, 250, 220, 0.45)'; ctx.fillRect(-11, -8, 6, 26);
    ctx.restore();

    // Succulent + Striped Ceramic Planter (gh-pot) + Bell Jar Orchid (gh-belljar) + Parlor Palm & Butterfly (gh-butterfly)
    inkRect(ctx, 184, 284, 34, 26, 4, '#cc6e46', 1.6);
    inkRect(ctx, 180, 279, 42, 7, 2, '#e0825a', 1.5);
    drawFoliage(ctx, 201, 274, 8, 19, '#499968', '#81cf98', 0.2);

    inkRect(ctx, 244, 268, 48, 42, 6, '#f6ebd4', 1.8);
    ctx.fillStyle = diff('gh-pot') ? '#d94438' : '#295b91';
    [277, 289, 301].forEach((sy) => ctx.fillRect(246, sy, 44, 4.8));
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(244, 268, 48, 42);
    for (let s = -14; s <= 14; s += 7) {
      ctx.strokeStyle = '#386f45'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(268 + s * 0.4, 268); ctx.quadraticCurveTo(268 + s, 244, 268 + s * 1.15, 224 + Math.abs(s) * 0.4); ctx.stroke();
      inkCircle(ctx, 268 + s * 1.15, 224 + Math.abs(s) * 0.4, 4.5, '#8b68be', 1.2);
    }

    inkRect(ctx, 322, 302, 40, 8, 3, '#6b472b', 1.5);
    ctx.fillStyle = 'rgba(220, 246, 250, 0.48)';
    ctx.beginPath(); ctx.moveTo(325, 302); ctx.lineTo(325, 274); ctx.arc(342, 274, 17, Math.PI, 0); ctx.lineTo(359, 302); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    inkCircle(ctx, 342, 254, 4, '#d9a441', 1.3);
    ctx.strokeStyle = '#356d45'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(342, 300); ctx.lineTo(342, 274); ctx.stroke();
    inkCircle(ctx, 342, 274, 8, diff('gh-belljar') ? '#3a7ce0' : '#f2c344', 1.4);

    inkRect(ctx, 376, 272, 42, 38, 5, '#3f6962', 1.8);
    inkRect(ctx, 372, 266, 50, 8, 3, '#58877f', 1.5);
    drawFoliage(ctx, 398, 250, 11, 44, '#2d6e42', '#5fae66', -0.5);
    if (!diff('gh-butterfly')) {
      ctx.save(); ctx.translate(424, 244); ctx.rotate(-0.2);
      ctx.fillStyle = '#f5892a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(-7, -4, 9, 6, -0.4, 0, Math.PI * 2); ctx.ellipse(7, -4, 9, 6, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-5, 5, 6, 4.5, 0.3, 0, Math.PI * 2); ctx.ellipse(5, 5, 6, 4.5, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.fillRect(-1.5, -7, 3, 14);
      ctx.restore();
    }

    // Stool & Ginger Cat (gh-cat)
    celShadow(ctx, 492, 442, 54, 11);
    inkRect(ctx, 460, 404, 10, 40, 2, '#6d4a2d', 1.6);
    inkRect(ctx, 516, 404, 10, 40, 2, '#6d4a2d', 1.6);
    inkRect(ctx, 448, 394, 90, 14, 4, '#af7b4c', 1.8);
    ctx.save();
    ctx.translate(492, 384);
    if (diff('gh-cat')) ctx.scale(-1, 1);
    ctx.strokeStyle = '#df7935'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(22, 6); ctx.bezierCurveTo(38, 8, 36, -14, 20, -10); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#e58640'; ctx.beginPath(); ctx.ellipse(4, 2, 26, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    inkCircle(ctx, -18, -5, 13, '#ed9350', 1.7);
    inkPoly(ctx, [[-27, -13], [-24, -24], [-17, -16]], '#e58640', 1.5);
    inkPoly(ctx, [[-14, -16], [-8, -24], [-6, -12]], '#e58640', 1.5);
    ctx.strokeStyle = '#c43e32'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-24, 6); ctx.lineTo(-8, 8); ctx.stroke();
    inkCircle(ctx, -15, 10, 4.2, '#f5d26b', 1.3);
    ctx.restore();
  },
};
