// Plate 6: Midnight Observatory Dome — 12 Ligne Claire anomalies.

import {
  celShadow,
  drawBooks,
  drawStar,
  drawSunbeam,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const observatoryScene = {
  id: 'observatory',
  plateCode: 'PLATE VI',
  title: 'Midnight Observatory Dome',
  subtitle: 'Celestial Rotunda · Velvet Ink',
  tier: 'hard',
  baseTimeSec: 185,
  differences: [
    { id: 'ob-comet', x: 282, y: 66, r: 25, type: 'prop', label: 'Inverted comet tail angle', regionHint: 'night sky inside dome slit' },
    { id: 'ob-finder', x: 332, y: 162, r: 24, type: 'omission', label: 'Missing brass finder scope', regionHint: 'top spine of main telescope' },
    { id: 'ob-sconce', x: 526, y: 136, r: 23, type: 'color', label: 'Extinguished dome wall sconce', regionHint: 'right interior dome rib' },
    { id: 'ob-astrolabe', x: 138, y: 130, r: 24, type: 'time', label: 'Horizontal astrolabe pointer', regionHint: 'hanging upper-left astrolabe' },
    { id: 'ob-globe', x: 82, y: 204, r: 24, type: 'prop', label: 'Folios replace brass globe', regionHint: 'top shelf of left bookcase' },
    { id: 'ob-frieze', x: 214, y: 250, r: 22, type: 'time', label: 'Full moon replaces crescent', regionHint: 'gilded moon-phase gallery rail' },
    { id: 'ob-owl', x: 470, y: 232, r: 24, type: 'stowaway', label: 'Barn owl turned head right', regionHint: 'mezzanine iron rail on right' },
    { id: 'ob-lantern', x: 544, y: 318, r: 23, type: 'omission', label: 'Missing spiral stair lantern', regionHint: 'right iron spiral steps' },
    { id: 'ob-armillary', x: 158, y: 374, r: 28, type: 'prop', label: 'Flipped armillary sphere ring', regionHint: 'lower-left marble pedestal' },
    { id: 'ob-northstar', x: 294, y: 382, r: 23, type: 'type', label: 'Four-point North Star glyph', regionHint: 'center celestial desk chart' },
    { id: 'ob-calipers', x: 374, y: 404, r: 23, type: 'prop', label: 'Closed drafting dividers', regionHint: 'right side of star chart' },
    { id: 'ob-quill', x: 448, y: 376, r: 24, type: 'color', label: 'Crimson replaces ivory quill', regionHint: 'inkwell on right desk corner' },
  ],

  render(ctx, diff) {
    inkRect(ctx, 0, 0, 600, 480, 0, '#181d33', 0);
    ctx.strokeStyle = 'rgba(222, 180, 102, 0.16)';
    ctx.lineWidth = 1.3;
    [130, 195, 260].forEach((r) => {
      ctx.beginPath();
      ctx.arc(300, 240, r, Math.PI, 0);
      ctx.stroke();
    });

    // Open Nebula Dome Slit (ob-comet)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(212, 240);
    ctx.quadraticCurveTo(216, 42, 300, 12);
    ctx.quadraticCurveTo(384, 42, 388, 240);
    ctx.closePath();
    ctx.clip();
    const neb = ctx.createLinearGradient(210, 10, 390, 240);
    neb.addColorStop(0, '#0d1430');
    neb.addColorStop(0.55, '#2b2c68');
    neb.addColorStop(1, '#4b3478');
    ctx.fillStyle = neb;
    ctx.fillRect(210, 10, 180, 232);
    halftoneBand(ctx, 210, 10, 180, 72);
    [[234, 46], [256, 98], [346, 52], [362, 114], [244, 146], [320, 92]].forEach(([sx, sy]) => drawStar(ctx, sx, sy, 4, 3.6, 1.3, '#fff5cc', null));

    const dir = diff('ob-comet') ? -1 : 1;
    inkPoly(ctx, [[282, 62], [282 + dir * 44, 42], [282 + dir * 38, 54], [282, 70]], '#a4dcff', 1.2);
    inkCircle(ctx, 282, 66, 5.5, '#fff9de', 1.3);
    ctx.restore();

    ctx.strokeStyle = '#3f476b';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(212, 244);
    ctx.quadraticCurveTo(216, 42, 300, 12);
    ctx.quadraticCurveTo(384, 42, 388, 244);
    ctx.stroke();
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    drawSunbeam(ctx, 298, 26, 300, 420, 40, 112, 'rgba(180, 210, 255, 0.12)');

    // Right Sconce (ob-sconce)
    ctx.strokeStyle = '#475075';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(492, 244);
    ctx.quadraticCurveTo(506, 98, 434, 24);
    ctx.stroke();
    inkRect(ctx, 518, 138, 16, 18, 4, '#c89844', 1.6);
    inkCircle(ctx, 526, 132, 8.5, diff('ob-sconce') ? '#494e63' : '#ffea8a', 1.6);

    // Hanging Brass Astrolabe (ob-astrolabe)
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(138, 0);
    ctx.lineTo(138, 106);
    ctx.stroke();
    ctx.save();
    ctx.translate(138, 130);
    inkCircle(ctx, 0, 0, 22, null, 3.6, '#e5bc64');
    inkCircle(ctx, 0, 0, 14, null, 1.8, '#e5bc64');
    ctx.rotate(diff('ob-astrolabe') ? 0 : -0.64);
    ctx.strokeStyle = '#fae29c';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.stroke();
    inkCircle(ctx, 0, 0, 4.2, '#fae29c', 1.2);
    ctx.restore();

    // Left Star-Atlas Bookcase (ob-globe)
    inkRect(ctx, 22, 168, 96, 198, 4, '#3d261c', 1.9);
    [224, 278, 332].forEach((sy) => inkRect(ctx, 26, sy, 88, 8, 1, '#5e3d2b', 1.3));
    drawBooks(ctx, 32, 278, [
      { w: 12, h: 42, color: '#2b476b' },
      { w: 14, h: 45, color: '#7a2f32' },
      { w: 11, h: 38, color: '#395e4c' },
      { w: 15, h: 44, color: '#8a622a' },
      { w: 12, h: 40, color: '#4d3661' },
    ]);
    drawBooks(ctx, 32, 332, [
      { w: 14, h: 40, color: '#5c2c2c' },
      { w: 12, h: 44, color: '#2c4f61' },
      { w: 13, h: 37, color: '#7a5829' },
      { w: 15, h: 43, color: '#3b4e73' },
    ]);
    drawBooks(ctx, 32, 224, [{ w: 12, h: 40, color: '#364d75' }, { w: 11, h: 36, color: '#823732' }]);
    if (!diff('ob-globe')) {
      inkCircle(ctx, 82, 203, 12.5, '#2e628f', 1.8, '#f2cf7e');
      inkRect(ctx, 74, 218, 16, 6, 2, '#cf9d44', 1.3);
    } else {
      inkRect(ctx, 62, 212, 46, 11, 2, '#82302b', 1.4);
      inkRect(ctx, 66, 200, 40, 11, 2, '#2d574c', 1.4);
      inkRect(ctx, 70, 189, 34, 10, 2, '#966b30', 1.4);
    }

    // Mezzanine Gallery Rail & Lunar Phase Frieze (ob-frieze)
    inkRect(ctx, 118, 240, 384, 24, 2, '#2a2d47', 1.8, '#c89b4b');
    [154, 184, 214, 244, 274].forEach((px, idx) => {
      inkCircle(ctx, px, 252, 9, '#141729', 1.2, '#c89b4b');
      ctx.fillStyle = '#f7e4a3';
      if (idx === 0) {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, Math.PI * 0.5, Math.PI * 1.5);
        ctx.fill();
      } else if (idx === 2) {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, 0, Math.PI * 2);
        ctx.fill();
        if (!diff('ob-frieze')) {
          ctx.fillStyle = '#141729';
          ctx.beginPath();
          ctx.arc(px + 3.5, 251, 5.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (idx === 4) {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Brass Refractor Telescope (ob-finder)
    ctx.save();
    inkRect(ctx, 294, 224, 26, 110, 4, '#2f354a', 1.9);
    ctx.translate(314, 194);
    ctx.rotate(-0.48);
    inkRect(ctx, -72, -16, 152, 32, 5, '#d9a84a', 1.9);
    inkRect(ctx, 74, -20, 26, 40, 4, '#ecc368', 1.7);
    inkRect(ctx, -98, -8, 28, 16, 3, '#b88838', 1.6);
    if (!diff('ob-finder')) {
      inkRect(ctx, -6, -28, 5, 12, 0, '#d4a34a', 1.2);
      inkRect(ctx, 36, -28, 5, 12, 0, '#d4a34a', 1.2);
      inkRect(ctx, -20, -33, 72, 10, 3, '#f5d47a', 1.5);
    }
    ctx.restore();

    // Barn Owl (ob-owl)
    ctx.save();
    ctx.translate(470, 228);
    if (diff('ob-owl')) ctx.scale(-1, 1);
    ctx.fillStyle = '#ebe2d3';
    ctx.beginPath();
    ctx.ellipse(0, 6, 13, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    inkCircle(ctx, -4, -10, 11, '#f9f3e8', 1.6);
    inkCircle(ctx, -9, -11, 2.2, INK, 0);
    inkCircle(ctx, -2, -11, 2.2, INK, 0);
    inkPoly(ctx, [[-11, -7], [-17, -5], [-10, -3]], '#e39c38', 1.1);
    ctx.restore();

    // Spiral Iron Staircase & Lantern (ob-lantern)
    inkRect(ctx, 512, 240, 14, 210, 0, '#25293d', 1.6);
    for (let i = 0; i < 6; i++) inkRect(ctx, 496 + Math.sin(i * 0.7) * 18, 266 + i * 28, 74, 9, 3, '#3b4260', 1.5);
    if (!diff('ob-lantern')) {
      inkRect(ctx, 536, 306, 16, 22, 4, '#ffe07d', 1.6);
      inkRect(ctx, 533, 302, 22, 5, 2, '#5c462e', 1.3);
    }

    // Inlaid Marble Floor & Armillary Sphere (ob-armillary)
    inkRect(ctx, 0, 355, 600, 125, 0, '#1e2033', 1.4);
    celShadow(ctx, 158, 464, 44, 9);
    inkRect(ctx, 128, 412, 60, 54, 4, '#464a66', 1.7, '#c89b4b');
    ctx.save();
    ctx.translate(158, 374);
    inkRect(ctx, -4, 22, 8, 18, 0, '#c89844', 1.3);
    inkCircle(ctx, 0, 0, 26, null, 3.4, '#e8bf66');
    inkCircle(ctx, 0, 0, 7, '#3b75a0', 1.4);
    ctx.rotate(diff('ob-armillary') ? 0.58 : -0.58);
    ctx.strokeStyle = '#fae196';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Celestial Chart Table (ob-northstar + ob-calipers + ob-quill)
    celShadow(ctx, 344, 466, 140, 14);
    inkRect(ctx, 214, 346, 262, 118, 8, '#543524', 1.9, '#c89b4b');
    inkRect(ctx, 230, 356, 178, 96, 4, '#1b2b4a', 1.6, '#e3ba64');
    ctx.strokeStyle = 'rgba(246, 222, 152, 0.58)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(250, 418);
    ctx.lineTo(294, 382);
    ctx.lineTo(342, 376);
    ctx.lineTo(364, 424);
    ctx.lineTo(294, 382);
    ctx.stroke();
    drawStar(ctx, 294, 382, diff('ob-northstar') ? 4 : 8, 16, 6.2, '#ffe58f', INK);

    // Drafting Dividers (ob-calipers)
    ctx.save();
    ctx.translate(374, 384);
    ctx.strokeStyle = '#f2ce75';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    if (!diff('ob-calipers')) {
      ctx.moveTo(0, 0);
      ctx.lineTo(-16, 38);
      ctx.moveTo(0, 0);
      ctx.lineTo(18, 38);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(-3, 40);
      ctx.moveTo(0, 0);
      ctx.lineTo(3, 40);
    }
    ctx.stroke();
    inkCircle(ctx, 0, 0, 4.5, '#fae29c', 1.3);
    ctx.restore();

    // Inkwell & Quill (ob-quill)
    ctx.save();
    ctx.translate(442, 410);
    inkRect(ctx, -11, -8, 22, 20, 4, '#cf9d44', 1.6);
    inkRect(ctx, -7, -13, 14, 6, 2, '#1d2233', 1.3);
    ctx.fillStyle = diff('ob-quill') ? '#d4383d' : '#f7f1e3';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.quadraticCurveTo(22, -32, 16, -54);
    ctx.quadraticCurveTo(-4, -38, 0, -12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  },
};
