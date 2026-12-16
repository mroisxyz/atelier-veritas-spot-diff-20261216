// Plate 1: Sunlit Botanist's Greenhouse — 12 Ligne Claire anomalies (Cover Showcase Plate).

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
    { id: 'gh-basket', x: 472, y: 146, r: 26, type: 'omission', label: 'Missing coral blossoms', regionHint: 'right hanging fern basket' },
    { id: 'gh-sign', x: 54, y: 204, r: 25, type: 'type', label: 'Inverted FLORA chart', regionHint: 'botanical plaque on left pillar' },
    { id: 'gh-can', x: 118, y: 286, r: 28, type: 'prop', label: 'Reversed brass spout', regionHint: 'watering can on left bench' },
    { id: 'gh-pot', x: 268, y: 292, r: 25, type: 'color', label: 'Vermilion pot bands', regionHint: 'center striped ceramic planter' },
    { id: 'gh-butterfly', x: 422, y: 244, r: 23, type: 'stowaway', label: 'Absent monarch butterfly', regionHint: 'tall parlor palm on right bench' },
    { id: 'gh-cat', x: 492, y: 386, r: 28, type: 'prop', label: 'Flipped ginger cat', regionHint: 'sleeping cat on garden stool' },
    { id: 'gh-cloud', x: 146, y: 64, r: 25, type: 'omission', label: 'Missing skylight cloud', regionHint: 'upper-left glass roof pane' },
    { id: 'gh-belljar', x: 342, y: 278, r: 24, type: 'color', label: 'Blue orchid in bell jar', regionHint: 'glass cloche beside striped pot' },
    { id: 'gh-trowel', x: 196, y: 368, r: 24, type: 'prop', label: 'Shears replace trowel', regionHint: 'lower oak workbench shelf' },
    { id: 'gh-ladybug', x: 136, y: 158, r: 21, type: 'stowaway', label: 'Extra red beetle', regionHint: 'left hanging basket rim' },
    { id: 'gh-brick', x: 546, y: 294, r: 23, type: 'omission', label: 'Missing copper faucet', regionHint: 'right brick conservatory wall' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#7ec4d8', '#cbead8', '#f7ecc4', 310);
    halftoneBand(ctx, 0, 0, 600, 56);

    // Sunlit clouds (gh-cloud)
    if (!diff('gh-cloud')) celCloud(ctx, 146, 66, 0.92, '#fffaf0');
    celCloud(ctx, 448, 72, 0.85, '#fffaf0');

    // Distant cypress garden silhouettes
    const pts = [[0, 290]];
    for (let x = 0; x <= 600; x += 40) {
      const h = 44 + Math.sin(x * 0.045) * 20 + (x % 80 === 0 ? 24 : 0);
      pts.push([x, 260 - h], [x + 20, 250 - h * 0.6]);
    }
    pts.push([600, 310], [0, 310]);
    inkPoly(ctx, pts, '#72a684', 1.6);

    // Victorian glasshouse iron ribs & central arch
    ctx.strokeStyle = '#2d453a';
    ctx.lineWidth = 4;
    for (let x = 32; x <= 568; x += 89) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 290);
      ctx.stroke();
    }
    [68, 152, 236].forEach((y) => {
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    });
    ctx.strokeStyle = '#243a30';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(300, 206, 248, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    // Graphic cel sunbeams
    drawSunbeam(ctx, 168, 0, 268, 430, 42, 84, 'rgba(255, 248, 204, 0.22)');
    drawSunbeam(ctx, 404, 0, 482, 415, 32, 70, 'rgba(255, 248, 204, 0.17)');

    // Brick dwarf wall & copper garden faucet (gh-brick)
    inkRect(ctx, 0, 278, 600, 38, 0, '#b56746', 1.8);
    ctx.strokeStyle = '#6c3420';
    ctx.lineWidth = 1.2;
    for (let y = 290; y < 316; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }
    if (!diff('gh-brick')) {
      inkRect(ctx, 536, 286, 18, 9, 2, '#d89b42', 1.5);
      inkCircle(ctx, 545, 282, 5, '#e8be66', 1.4);
      inkRect(ctx, 550, 294, 6, 10, 2, '#d89b42', 1.4);
    }

    // Checkered terracotta & limestone perspective floor
    inkRect(ctx, 0, 316, 600, 164, 0, '#d8c5a3', 1.6);
    for (let r = 0; r < 5; r++) {
      const y = 318 + r * 33;
      for (let c = -1; c < 10; c++) {
        const x = c * 68 + (r % 2) * 34;
        if ((c + r) % 2 === 0) {
          ctx.fillStyle = '#c27b56';
          ctx.fillRect(x, y, 68, 33);
        }
      }
      ctx.strokeStyle = '#6b5139';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // Corner framing ivy
    drawFoliage(ctx, 34, 42, 8, 28, '#367546', '#67b06d', 0.2);
    drawFoliage(ctx, 566, 40, 8, 28, '#367546', '#67b06d', 0.5);

    // Wall clock (gh-clock)
    inkRect(ctx, 276, 76, 48, 72, 24, '#5e3c26', 1.9);
    if (!diff('gh-clock')) drawClock(ctx, 300, 112, 19, 305, 60, '#d9a441', '#fbf4e1');
    else drawClock(ctx, 300, 112, 19, 72, 150, '#d9a441', '#fbf4e1');

    // Hanging baskets (gh-basket + gh-ladybug)
    const drawBasket = (bx, by, withBlooms, withBeetle) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx, by - 34);
      ctx.lineTo(bx - 25, by);
      ctx.moveTo(bx, by - 34);
      ctx.lineTo(bx + 25, by);
      ctx.stroke();
      drawFoliage(ctx, bx, by - 4, 10, 30, '#367647', '#68b56c', 0.35);
      ctx.fillStyle = '#b4743f';
      ctx.beginPath();
      ctx.arc(bx, by, 25, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      inkRect(ctx, bx - 28, by - 4, 56, 7, 3, '#cf8f55', 1.5);
      if (withBlooms) {
        [[-16, -12], [4, -17], [16, -10]].forEach(([dx, dy]) => {
          inkCircle(ctx, bx + dx, by + dy, 5.5, '#e85d4c', 1.3);
          inkCircle(ctx, bx + dx, by + dy, 2, '#ffe480', 0);
        });
      }
      if (withBeetle) {
        inkCircle(ctx, bx, by + 11, 6.2, '#e03c31', 1.5);
        inkCircle(ctx, bx, by + 5, 3, INK, 0);
        inkCircle(ctx, bx - 2.5, by + 11, 1.3, INK, 0);
        inkCircle(ctx, bx + 2.5, by + 12, 1.3, INK, 0);
      }
    };
    drawBasket(136, 144, true, diff('gh-ladybug'));
    drawBasket(472, 152, !diff('gh-basket'), false);

    // Pinned Botanical Chart (gh-sign: FLORA vs ALORF)
    inkRect(ctx, 26, 172, 56, 76, 3, '#f9f0d8', 1.8);
    drawSignage(ctx, 30, 178, 48, 17, diff('gh-sign') ? 'ALORF' : 'FLORA', '#2d5c43', '#faf0d6', INK, 9);
    ctx.strokeStyle = '#386e46';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(54, 240);
    ctx.quadraticCurveTo(50, 218, 56, 200);
    ctx.stroke();
    drawFoliage(ctx, 54, 216, 5, 12, '#478b56', '#7bc47f', 0.25);

    // Oak Potting Workbench
    celShadow(ctx, 248, 424, 204, 15);
    inkRect(ctx, 64, 326, 16, 96, 2, '#6c472c', 1.8);
    inkRect(ctx, 408, 326, 16, 96, 2, '#6c472c', 1.8);
    drawPlanks(ctx, 72, 382, 344, 14, '#94653e', '#6f482b', 2);

    // Lower shelf props: clay pot stack + tool (gh-trowel: trowel vs pruning shears)
    inkRect(ctx, 108, 354, 36, 28, 3, '#cc6d45', 1.6);
    inkRect(ctx, 104, 348, 44, 8, 2, '#de7f56', 1.5);
    if (!diff('gh-trowel')) {
      // Garden hand trowel
      inkRect(ctx, 174, 368, 20, 9, 4, '#b85334', 1.5);
      inkPoly(ctx, [[194, 372], [218, 364], [222, 372], [218, 380]], '#c8d2dc', 1.6);
    } else {
      // Open brass pruning shears
      ctx.strokeStyle = '#2d634a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(176, 364);
      ctx.lineTo(198, 373);
      ctx.moveTo(176, 381);
      ctx.lineTo(198, 373);
      ctx.stroke();
      inkPoly(ctx, [[196, 372], [218, 361], [212, 373]], '#d8e0e8', 1.5);
      inkPoly(ctx, [[196, 372], [218, 383], [212, 373]], '#b4c0cc', 1.5);
    }
    // Burlap seed sack
    inkRect(ctx, 250, 348, 54, 34, 8, '#cbb38a', 1.6);
    drawSignage(ctx, 258, 358, 38, 14, 'SEEDS', '#f7edd5', '#4c3824', INK, 8);

    // Workbench top
    drawPlanks(ctx, 46, 310, 398, 22, '#be8856', '#946339', 3);

    // Watering can (gh-can: reversed spout)
    ctx.save();
    ctx.translate(118, 288);
    if (diff('gh-can')) ctx.scale(-1, 1);
    celShadow(ctx, 0, 22, 24, 5);
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(-14, -2, 13, Math.PI * 0.45, Math.PI * 1.6);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(14, 10);
    ctx.lineTo(36, -12);
    ctx.stroke();
    inkCircle(ctx, 38, -14, 6.5, '#f0ca75', 1.5);
    inkRect(ctx, -16, -12, 32, 34, 5, '#e2b254', 1.8);
    ctx.fillStyle = 'rgba(255, 250, 220, 0.45)';
    ctx.fillRect(-11, -8, 6, 26);
    ctx.restore();

    // Small cactus pot
    inkRect(ctx, 184, 284, 34, 26, 4, '#cc6e46', 1.6);
    inkRect(ctx, 180, 279, 42, 7, 2, '#e0825a', 1.5);
    drawFoliage(ctx, 201, 274, 8, 19, '#499968', '#81cf98', 0.2);

    // Striped ceramic planter (gh-pot: cobalt vs vermilion bands)
    inkRect(ctx, 244, 268, 48, 42, 6, '#f6ebd4', 1.8);
    const bandColor = diff('gh-pot') ? '#d94438' : '#295b91';
    ctx.fillStyle = bandColor;
    [277, 289, 301].forEach((sy) => ctx.fillRect(246, sy, 44, 4.8));
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(244, 268, 48, 42);
    for (let s = -14; s <= 14; s += 7) {
      ctx.strokeStyle = '#386f45';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(268 + s * 0.4, 268);
      ctx.quadraticCurveTo(268 + s, 244, 268 + s * 1.15, 224 + Math.abs(s) * 0.4);
      ctx.stroke();
      inkCircle(ctx, 268 + s * 1.15, 224 + Math.abs(s) * 0.4, 4.5, '#8b68be', 1.2);
    }

    // Glass Bell Jar with Rare Orchid (gh-belljar: gold vs cobalt blue flower)
    inkRect(ctx, 322, 302, 40, 8, 3, '#6b472b', 1.5);
    ctx.fillStyle = 'rgba(220, 246, 250, 0.46)';
    ctx.beginPath();
    ctx.moveTo(325, 302);
    ctx.lineTo(325, 274);
    ctx.arc(342, 274, 17, Math.PI, 0);
    ctx.lineTo(359, 302);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    inkCircle(ctx, 342, 254, 4, '#d9a441', 1.3);
    ctx.strokeStyle = '#356d45';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(342, 300);
    ctx.lineTo(342, 274);
    ctx.stroke();
    inkCircle(ctx, 342, 274, 8, diff('gh-belljar') ? '#3a7ce0' : '#f2c344', 1.4);
    inkCircle(ctx, 342, 274, 3, '#fff7d6', 0);

    // Parlor Palm & Monarch Butterfly (gh-butterfly)
    inkRect(ctx, 376, 272, 42, 38, 5, '#3f6962', 1.8);
    inkRect(ctx, 372, 266, 50, 8, 3, '#58877f', 1.5);
    drawFoliage(ctx, 398, 250, 11, 44, '#2d6e42', '#5fae66', -0.5);
    if (!diff('gh-butterfly')) {
      ctx.save();
      ctx.translate(424, 244);
      ctx.rotate(-0.2);
      ctx.fillStyle = '#f5892a';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(-7, -4, 9, 6, -0.4, 0, Math.PI * 2);
      ctx.ellipse(7, -4, 9, 6, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-5, 5, 6, 4.5, 0.3, 0, Math.PI * 2);
      ctx.ellipse(5, 5, 6, 4.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.fillRect(-1.5, -7, 3, 14);
      ctx.restore();
    }

    // Wooden Garden Stool & Sleeping Ginger Cat (gh-cat: flipped orientation + bell)
    celShadow(ctx, 492, 442, 54, 11);
    inkRect(ctx, 460, 404, 10, 40, 2, '#6d4a2d', 1.6);
    inkRect(ctx, 516, 404, 10, 40, 2, '#6d4a2d', 1.6);
    inkRect(ctx, 448, 394, 90, 14, 4, '#af7b4c', 1.8);

    ctx.save();
    ctx.translate(492, 384);
    if (diff('gh-cat')) ctx.scale(-1, 1);
    ctx.strokeStyle = '#df7935';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, 6);
    ctx.bezierCurveTo(38, 8, 36, -14, 20, -10);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#e58640';
    ctx.beginPath();
    ctx.ellipse(4, 2, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    inkCircle(ctx, -18, -5, 13, '#ed9350', 1.7);
    inkPoly(ctx, [[-27, -13], [-24, -24], [-17, -16]], '#e58640', 1.5);
    inkPoly(ctx, [[-14, -16], [-8, -24], [-6, -12]], '#e58640', 1.5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(-22, -4, 3, 0.2, Math.PI - 0.2);
    ctx.moveTo(-11, -4);
    ctx.arc(-14, -4, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.strokeStyle = '#c43e32';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-24, 6);
    ctx.lineTo(-8, 8);
    ctx.stroke();
    inkCircle(ctx, -15, 10, 4.2, '#f5d26b', 1.3);
    ctx.restore();
  },
};
