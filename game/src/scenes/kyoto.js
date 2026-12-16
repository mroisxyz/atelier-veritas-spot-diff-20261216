// Plate 11: Kyoto Woodblock Printshop — Dense Ligne Claire Ukiyo-e Studio (12 anomalies, Shot 2 Ink-Proof Loupe Hero).

import { drawKakemonoScroll, drawTimberWall, drawWashiAndChisels } from '../atelierArt.js';
import {
  celShadow,
  drawClock,
  drawFoliage,
  drawPlanks,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const kyotoScene = {
  id: 'kyoto-printshop',
  plateCode: 'PLATE XI',
  title: 'Kyoto Woodblock Printshop',
  subtitle: 'Indigo Rain · Ukiyo-e Studio',
  tier: 'expert',
  baseTimeSec: 185,
  differences: [
    { id: 'ky-wave', x: 256, y: 122, r: 26, type: 'color', label: 'Green replaces indigo wave', regionHint: 'first drying ukiyo-e print' },
    { id: 'ky-sun', x: 374, y: 122, r: 24, type: 'omission', label: 'Missing crimson sun disc', regionHint: 'second drying Fuji woodblock' },
    { id: 'ky-stamp', x: 504, y: 144, r: 22, type: 'prop', label: 'Square replaces round hanko', regionHint: 'third drying crane woodblock' },
    { id: 'ky-moon', x: 544, y: 66, r: 22, type: 'omission', label: 'Missing rain-sky crescent', regionHint: 'upper-right shoji window' },
    { id: 'ky-clock', x: 52, y: 244, r: 22, type: 'time', label: 'Workshop clock at 7:10', regionHint: 'left cedar pillar clock' },
    { id: 'ky-kanji', x: 112, y: 118, r: 26, type: 'type', label: 'Lantern Kanji', regionHint: 'hanging vermilion paper lantern' },
    { id: 'ky-inkstone', x: 154, y: 368, r: 26, type: 'prop', label: 'Reversed sumi ink brush', regionHint: 'left carving workbench' },
    { id: 'ky-baren', x: 286, y: 392, r: 25, type: 'color', label: 'Vermilion replaces bamboo baren', regionHint: 'center printing burnisher disc' },
    { id: 'ky-bowl', x: 382, y: 386, r: 24, type: 'color', label: 'Gold replaces jade pigment', regionHint: 'pigment dish beside baren' },
    { id: 'ky-cat', x: 506, y: 388, r: 28, type: 'stowaway', label: 'Calico cat tail tucked away', regionHint: 'tatami cushion lower-right' },
    { id: 'ky-teapot', x: 204, y: 282, r: 23, type: 'prop', label: 'Iron tetsubin handle missing', regionHint: 'midground cedar tea shelf' },
    { id: 'ky-bamboo', x: 544, y: 224, r: 24, type: 'stowaway', label: 'Stowaway origami crane', regionHint: 'right shoji window sill' },
  ],

  render(ctx, diff) {
    // Rich cedar-slatted studio back wall + warm hanging kakemono scroll & carved woodblock rack
    drawTimberWall(ctx, 0, 0, 600, 340, '#2a3045', '#1d2233', 214, 44);
    halftoneBand(ctx, 0, 0, 600, 36);
    drawKakemonoScroll(ctx, 312, 198, 78, 118, '#f4e7cb', '#496b5e');

    // Carved cherrywood keyblock storage shelf (left-midground) so zero empty wall space
    inkRect(ctx, 94, 198, 194, 11, 2, '#7d5336', 1.7);
    [104, 134, 164, 194].forEach((bx, i) => {
      inkRect(ctx, bx, 168 + (i % 2) * 5, 22, 30 - (i % 2) * 5, 2, i % 2 === 0 ? '#8c5a36' : '#6e4529', 1.4);
    });
    inkRect(ctx, 232, 174, 16, 24, 3, '#264f78', 1.4);
    inkRect(ctx, 254, 178, 18, 20, 3, '#b83c32', 1.4);

    // Cedar shoji rain window (Right) (ky-moon + ky-bamboo)
    inkRect(ctx, 434, 34, 142, 206, 3, '#17254a', 2.2, '#6b472b');
    ctx.strokeStyle = 'rgba(176, 214, 255, 0.38)'; ctx.lineWidth = 1.3;
    for (let i = 0; i < 18; i++) {
      const rx = 446 + ((i * 29) % 120); const ry = 44 + ((i * 37) % 162);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8, ry + 20); ctx.stroke();
    }
    if (!diff('ky-moon')) {
      inkCircle(ctx, 544, 66, 11, '#fae8a6', 1.2);
      ctx.fillStyle = '#17254a'; ctx.beginPath(); ctx.arc(549, 63, 9.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#336b52'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(466, 240); ctx.lineTo(466, 86); ctx.moveTo(510, 240); ctx.lineTo(516, 118); ctx.stroke();
    ctx.strokeStyle = '#5c3c24'; ctx.lineWidth = 2.4;
    [480, 528].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, 34); ctx.lineTo(x, 240); ctx.stroke(); });
    [104, 174].forEach((y) => { ctx.beginPath(); ctx.moveTo(434, y); ctx.lineTo(576, y); ctx.stroke(); });
    inkRect(ctx, 428, 236, 154, 10, 2, '#7d5336', 1.7);
    if (diff('ky-bamboo')) inkPoly(ctx, [[526, 236], [542, 210], [554, 224], [564, 214], [552, 236]], '#f7efe0', 1.5);

    // Left Cedar Pillar & Workshop Clock (ky-clock)
    inkRect(ctx, 22, 0, 62, 336, 0, '#5c3924', 2);
    drawClock(ctx, 52, 244, 18, diff('ky-clock') ? 215 : 300, diff('ky-clock') ? 60 : 120, '#d9a84a', '#faf1dc');

    // Hanging Vermilion Chochin Lantern with tassel (ky-kanji — Shot 2 Hero!)
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(112, 0); ctx.lineTo(112, 76); ctx.stroke();
    inkRect(ctx, 98, 76, 28, 9, 2, '#241c18', 1.6);
    inkRect(ctx, 84, 85, 56, 68, 22, '#e64b3c', 2.2);
    inkRect(ctx, 98, 153, 28, 9, 2, '#241c18', 1.6);
    ctx.strokeStyle = '#f2cc6b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(112, 162); ctx.lineTo(112, 184); ctx.stroke();
    inkCircle(ctx, 112, 119, 17, '#fdf2d6', 1.6);
    ctx.save();
    ctx.translate(112, 120);
    if (diff('ky-kanji')) ctx.scale(-1, 1);
    ctx.fillStyle = INK; ctx.font = '900 22px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(diff('ky-kanji') ? '印' : '版', 0, 1);
    ctx.restore();

    // Hemp Drying Twine & 3 Ukiyo-e Woodblock Sheets (ky-wave + ky-sun + ky-stamp)
    ctx.strokeStyle = '#c9a874'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(186, 64); ctx.lineTo(548, 64); ctx.stroke();
    inkRect(ctx, 210, 72, 92, 110, 2, '#f7edd5', 1.9);
    inkRect(ctx, 218, 80, 76, 82, 1, '#e8dcc0', 1.2);
    inkPoly(ctx, [[218, 162], [234, 114], [254, 102], [268, 122], [254, 128], [294, 138], [294, 162]], diff('ky-wave') ? '#2c8a68' : '#264d8c', 1.6);
    inkPoly(ctx, [[236, 114], [254, 102], [266, 116], [250, 116]], '#fff', 1);

    inkRect(ctx, 326, 72, 92, 110, 2, '#f7edd5', 1.9);
    inkRect(ctx, 334, 80, 76, 82, 1, '#f2d9b8', 1.2);
    if (!diff('ky-sun')) inkCircle(ctx, 374, 106, 13, '#d93d34', 1.3);
    inkPoly(ctx, [[338, 162], [364, 122], [382, 122], [408, 162]], '#3a4f78', 1.5);
    inkPoly(ctx, [[360, 130], [364, 122], [382, 122], [386, 130]], '#fff', 1);

    inkRect(ctx, 442, 72, 92, 110, 2, '#f7edd5', 1.9);
    inkRect(ctx, 450, 80, 76, 82, 1, '#edf2e6', 1.2);
    drawFoliage(ctx, 476, 118, 7, 20, '#2c6648', '#569c6d', 0.2);
    if (!diff('ky-stamp')) inkCircle(ctx, 504, 144, 10, '#d93a32', 1.4);
    else inkRect(ctx, 494, 134, 20, 20, 2, '#d93a32', 1.4);

    // Midground Tea Shelf with Iron Tetsubin Kettle & Teacups (ky-teapot) + Washi Stack
    inkRect(ctx, 112, 294, 174, 11, 2, '#7a5134', 1.7);
    inkRect(ctx, 134, 276, 18, 18, 3, '#4f7a68', 1.4);
    inkRect(ctx, 158, 279, 16, 15, 3, '#c88c4b', 1.4);
    inkCircle(ctx, 204, 282, 15, '#2b3038', 1.8);
    inkRect(ctx, 198, 265, 12, 5, 2, '#434a54', 1.3);
    if (!diff('ky-teapot')) {
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(204, 274, 17, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    }
    drawWashiAndChisels(ctx, 434, 276);

    // Cedar Carving & Printing Bench (ky-inkstone + ky-baren + ky-bowl + ky-cat)
    drawPlanks(ctx, 0, 336, 600, 144, '#a67448', '#7c512e', 5);
    celShadow(ctx, 154, 412, 48, 10);
    inkRect(ctx, 112, 366, 82, 44, 5, '#2b313b', 1.9);
    inkRect(ctx, 122, 374, 62, 26, 4, '#14171f', 1.3);
    ctx.save();
    ctx.translate(154, 360);
    if (diff('ky-inkstone')) ctx.scale(-1, 1);
    inkRect(ctx, -38, -4, 56, 8, 3, '#c89b54', 1.5);
    inkPoly(ctx, [[18, -5], [38, 0], [18, 5]], '#222', 1.4);
    ctx.restore();

    celShadow(ctx, 286, 418, 32, 9);
    inkCircle(ctx, 286, 392, 28, diff('ky-baren') ? '#d94538' : '#d8b46c', 1.9);
    inkCircle(ctx, 286, 392, 18, diff('ky-baren') ? '#b53228' : '#bd944d', 1.4);
    inkRect(ctx, 268, 386, 36, 12, 5, '#f2dfa8', 1.5);

    inkCircle(ctx, 382, 386, 20, '#f4ead4', 1.8);
    inkCircle(ctx, 382, 386, 13, diff('ky-bowl') ? '#f0c441' : '#359c7a', 1.4);

    inkRect(ctx, 448, 362, 122, 86, 8, '#73915a', 1.9, '#3d542f');
    ctx.save();
    ctx.translate(508, 404);
    if (!diff('ky-cat')) {
      ctx.strokeStyle = '#df7d35'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(24, 12); ctx.bezierCurveTo(48, 12, 46, -24, 24, -20); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.fillStyle = '#faf5ea'; ctx.beginPath(); ctx.ellipse(0, 6, 28, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    inkCircle(ctx, 8, 2, 10, '#df7d35', 0);
    inkCircle(ctx, -8, 10, 7, '#2a2725', 0);
    inkCircle(ctx, -22, -2, 13, '#faf5ea', 1.7);
    inkPoly(ctx, [[-31, -10], [-28, -22], [-20, -13]], '#df7d35', 1.5);
    inkPoly(ctx, [[-18, -13], [-12, -22], [-10, -10]], '#2a2725', 1.5);
    ctx.restore();
  },
};
