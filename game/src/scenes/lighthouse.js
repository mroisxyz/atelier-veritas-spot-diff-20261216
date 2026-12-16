// Plate 7: Mediterranean Cliff Lighthouse — Rich Bande Dessinee Coastal Panorama (12 anomalies, Shot 3 Hero).

import {
  drawCoastalVillage,
  drawHangingVine,
  drawMasonryWall,
  drawOceanBands,
  drawQuayProps,
  drawTiledRoof,
} from '../atelierArt.js';
import {
  celCloud,
  celShadow,
  celSky,
  drawBuntingFlag,
  drawClock,
  drawFoliage,
  drawSignage,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const lighthouseScene = {
  id: 'lighthouse',
  plateCode: 'PLATE VII',
  title: 'Mediterranean Cliff Lighthouse',
  subtitle: 'Aegean Bluff · Cobalt & Vermilion',
  tier: 'hard',
  baseTimeSec: 180,
  differences: [
    { id: 'lh-stripe', x: 204, y: 186, r: 26, type: 'color', label: 'Cobalt replaces vermilion band', regionHint: 'mid-tower lighthouse stripe' },
    { id: 'lh-vane', x: 204, y: 54, r: 22, type: 'prop', label: 'Reversed copper weathervane', regionHint: 'top finial of lighthouse dome' },
    { id: 'lh-flags', x: 304, y: 152, r: 24, type: 'color', label: 'Swapped semaphore flag hue', regionHint: 'signal flag line from tower' },
    { id: 'lh-door', x: 204, y: 314, r: 24, type: 'color', label: 'Yellow replaces cobalt door', regionHint: 'arched lighthouse entrance' },
    { id: 'lh-sign', x: 96, y: 292, r: 26, type: 'type', label: 'Misspelled PHARE plaque', regionHint: 'cottage stucco wall sign' },
    { id: 'lh-clock', x: 96, y: 238, r: 22, type: 'time', label: 'Keeper clock set to 6:15', regionHint: 'whitewashed keeper cottage gable' },
    { id: 'lh-chimney', x: 56, y: 170, r: 22, type: 'omission', label: 'Missing chimney smoke puff', regionHint: 'left roof edge of cottage' },
    { id: 'lh-trawler', x: 494, y: 271, r: 26, type: 'prop', label: 'Reversed trawler pennant', regionHint: 'anchored wooden fishing boat' },
    { id: 'lh-hullnum', x: 474, y: 342, r: 24, type: 'type', label: 'Hull code M-12 reads M-21', regionHint: 'bow of anchored trawler' },
    { id: 'lh-pelican', x: 344, y: 358, r: 24, type: 'stowaway', label: 'Stowaway cliffside pelican', regionHint: 'limestone quay wall edge' },
    { id: 'lh-cloud', x: 482, y: 74, r: 26, type: 'omission', label: 'Missing upper-right cloud', regionHint: 'bright cobalt sky over sea' },
    { id: 'lh-ring', x: 138, y: 410, r: 24, type: 'omission', label: 'Missing red lifebuoy ring', regionHint: 'stone harbor quay wall' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#2466b0', '#64aee3', '#dff2f9', 266);
    halftoneBand(ctx, 0, 0, 600, 44);
    celCloud(ctx, 94, 70, 0.85, '#fffcf5');
    if (!diff('lh-cloud')) celCloud(ctx, 482, 74, 0.9, '#fffcf5');

    // Distant sunlit Aegean island bluff & hillside whitewashed village
    inkPoly(ctx, [[310, 266], [372, 224], [462, 212], [552, 228], [600, 240], [600, 266]], '#7aa1c4', 1.4);
    drawCoastalVillage(ctx, 378, 530, 250, '#f5ecda', '#d45c3c');

    // Layered graphic cobalt Mediterranean sea with wave crests & distant sail
    drawOceanBands(ctx, 0, 262, 600, 218, '#266eb5', '#1b5594', '#143f73', '#92d8f7');
    inkPoly(ctx, [[382, 286], [392, 264], [400, 286]], '#fff8e8', 1.2);

    // Anchored Wooden Trawler (lh-trawler + lh-hullnum)
    celShadow(ctx, 476, 366, 62, 8, 'rgba(10, 26, 52, 0.42)');
    inkPoly(ctx, [[406, 332], [546, 332], [526, 360], [420, 360]], '#f6ebd6', 2);
    inkRect(ctx, 420, 344, 110, 8, 0, '#d9483b', 1.3);
    ctx.fillStyle = INK; ctx.font = '900 12px Consolas, monospace'; ctx.textAlign = 'center';
    ctx.fillText(diff('lh-hullnum') ? 'M-21' : 'M-12', 474, 342);
    inkRect(ctx, 434, 304, 42, 28, 3, '#2d6fa8', 1.7);
    inkRect(ctx, 442, 310, 12, 10, 1, '#fff5cc', 1.3);
    inkRect(ctx, 458, 310, 12, 10, 1, '#fff5cc', 1.3);
    ctx.strokeStyle = '#5c3c24'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(494, 332); ctx.lineTo(494, 260); ctx.stroke();
    const pDir = diff('lh-trawler') ? -1 : 1;
    inkPoly(ctx, [[494, 264], [494 + pDir * 30, 271], [494, 279]], '#e64d42', 1.5);

    // Stone Harbor Quay Wall with weathered masonry & dock props
    inkPoly(ctx, [[0, 340], [362, 340], [386, 480], [0, 480]], '#ebe0ca', 2);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 392); ctx.lineTo(371, 392); ctx.lineTo(386, 480); ctx.lineTo(0, 480); ctx.closePath();
    ctx.clip();
    drawMasonryWall(ctx, 0, 392, 386, 88, '#cbbca0', '#b5a384', 4, 9);
    ctx.restore();
    inkPoly(ctx, [[0, 340], [362, 340], [386, 480], [0, 480]], null, 2);
    inkRect(ctx, 0, 340, 362, 14, 0, '#f7f1e3', 1.7);
    drawQuayProps(ctx, 212, 356);

    // Keeper's Cottage with tiled terracotta roof & climbing bougainvillea (lh-clock + lh-sign + lh-chimney)
    inkRect(ctx, 36, 232, 122, 108, 2, '#faf5e8', 2);
    ctx.fillStyle = 'rgba(42, 28, 20, 0.14)'; ctx.fillRect(38, 234, 118, 12);
    drawTiledRoof(ctx, 26, 234, 168, 234, 97, 184, '#d95b3b', '#b84428');
    inkRect(ctx, 46, 178, 16, 32, 2, '#e8dec8', 1.6);
    if (!diff('lh-chimney')) { inkCircle(ctx, 54, 168, 6, '#fff', 1.3); inkCircle(ctx, 62, 159, 5, '#fff', 1.2); }
    drawHangingVine(ctx, 40, 236, 94, '#367546', '#5ea868', '#de4d7a');
    drawClock(ctx, 96, 238, 16, diff('lh-clock') ? 185 : 300, diff('lh-clock') ? 90 : 60, '#d9a441', '#fff8e6');
    drawSignage(ctx, 64, 282, 64, 19, diff('lh-sign') ? 'PRAHE' : 'PHARE', '#245282', '#fff7e6', INK, 10);

    // Mediterranean Striped Lighthouse with cel cylindrical shading & gallery rail (lh-stripe + lh-vane + lh-door)
    inkPoly(ctx, [[168, 340], [182, 114], [226, 114], [240, 340]], '#fbf6ea', 2.2);
    inkPoly(ctx, [[179, 164], [229, 164], [233, 210], [175, 210]], diff('lh-stripe') ? '#2665ad' : '#e0493c', 1.8);
    inkPoly(ctx, [[172, 250], [236, 250], [239, 288], [169, 288]], '#e0493c', 1.8);
    // Crisp right-side cylindrical cel shadow band
    ctx.fillStyle = 'rgba(26, 32, 48, 0.14)';
    ctx.beginPath(); ctx.moveTo(212, 114); ctx.lineTo(226, 114); ctx.lineTo(240, 340); ctx.lineTo(220, 340); ctx.closePath(); ctx.fill();
    inkRect(ctx, 198, 222, 12, 18, 6, '#26384c', 1.4);

    inkRect(ctx, 172, 104, 64, 12, 2, '#2d3b4c', 1.8);
    inkRect(ctx, 184, 76, 40, 28, 2, '#ffe585', 1.8);
    ctx.fillStyle = '#e0493c'; ctx.beginPath(); ctx.arc(204, 76, 22, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.stroke();

    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(204, 54); ctx.lineTo(204, 42); ctx.stroke();
    const vDir = diff('lh-vane') ? -1 : 1;
    inkPoly(ctx, [[204 - vDir * 14, 47], [204 + vDir * 16, 47], [204 + vDir * 8, 41]], '#e8b954', 1.4);

    ctx.fillStyle = diff('lh-door') ? '#f2c342' : '#2661a6';
    ctx.beginPath(); ctx.moveTo(190, 340); ctx.lineTo(190, 304); ctx.arc(204, 304, 14, Math.PI, 0); ctx.lineTo(218, 340); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();

    // Semaphore Signal Flags Line (lh-flags)
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(228, 122); ctx.lineTo(356, 174); ctx.stroke();
    drawBuntingFlag(ctx, 250, 132, 16, 18, '#f5c742');
    drawBuntingFlag(ctx, 294, 149, 18, 20, diff('lh-flags') ? '#45c792' : '#e0493c');
    drawBuntingFlag(ctx, 336, 166, 15, 17, '#2965ad');

    // Red Lifebuoy Ring (lh-ring) & Olive Bush + Pelican (lh-pelican)
    if (!diff('lh-ring')) {
      inkCircle(ctx, 138, 410, 18, '#e0493c', 1.8);
      inkCircle(ctx, 138, 410, 9, '#cbbca0', 1.6);
      ctx.fillStyle = '#fbf4e2'; ctx.fillRect(135, 393, 6, 8); ctx.fillRect(135, 419, 6, 8);
    }
    drawFoliage(ctx, 286, 336, 9, 24, '#44784d', '#75ad6c', 0.2);
    if (diff('lh-pelican')) {
      celShadow(ctx, 346, 374, 18, 5);
      ctx.fillStyle = '#faf5ea'; ctx.beginPath(); ctx.ellipse(346, 360, 15, 11, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
      inkCircle(ctx, 334, 346, 7, '#faf5ea', 1.5);
      inkPoly(ctx, [[327, 345], [308, 350], [326, 354]], '#f29f38', 1.4);
    }
  },
};
