// Plate IX: Midnight Celestial Rotunda (MASTER · 17 differences — SHOT 2 LATE-HUNT 14/17 & URGENCY HERO).

import { drawDetailedShelfStack, drawGothicArchFrame, drawPerspectiveTable } from '../architecture.js';
import {
  drawBrassClock,
  drawCandle,
  drawGlowHalo,
  drawLeatherBook,
  drawLightBeam,
  drawOwl,
  drawPlateFinish,
  drawShadedPanel,
  fillBackdrop,
} from '../painter.js';

export const midnightObservatory = {
  id: 'midnight-observatory',
  plateCode: 'PLATE IX',
  title: 'Midnight Celestial Rotunda',
  subtitle: 'Velvet Nebula · Equatorial Dome',
  tier: 'master',
  baseTimeSec: 210,
  differences: [
    { id: 'ob-comet', x: 288, y: 108, r: 24, type: 'craft', label: 'Shooting comet streak angled left instead of right', regionHint: 'top of velvet nebula dome opening' },
    { id: 'ob-finder', x: 326, y: 214, r: 26, type: 'omission', label: 'Small brass finder scope missing atop main tube', regionHint: 'upper side of brass refractor telescope' },
    { id: 'ob-sconce', x: 518, y: 158, r: 24, type: 'omission', label: 'Right celestial dome lantern extinguished', regionHint: 'right indigo dome wall sconce' },
    { id: 'ob-pendulum', x: 146, y: 154, r: 24, type: 'craft', label: 'Suspended brass astrolabe ring rotated horizontal', regionHint: 'hanging instrument upper left' },
    { id: 'ob-globe', x: 96, y: 222, r: 24, type: 'craft', label: 'Mini celestial globe replaced by stacked tomes', regionHint: 'top shelf of oak observatory bookcase' },
    { id: 'ob-lunar', x: 188, y: 274, r: 22, type: 'craft', label: 'Lunar frieze shows full moon instead of crescent', regionHint: 'left railing beneath telescope mount' },
    { id: 'ob-owl', x: 468, y: 254, r: 24, type: 'craft', label: 'Snowy observatory owl eyes wide open instead of shut', regionHint: 'railing ledge right of telescope' },
    { id: 'ob-notebook', x: 534, y: 344, r: 22, type: 'omission', label: 'Brass star-log notebook missing from spiral stair', regionHint: 'iron mezzanine steps on lower right' },
    { id: 'ob-armillary', x: 156, y: 374, r: 26, type: 'craft', label: 'Armillary sphere meridian band tilted opposite', regionHint: 'stone pedestal lower-left foreground' },
    { id: 'ob-star', x: 294, y: 386, r: 22, type: 'glyph', label: 'Star chart centerpiece drawn 4-point instead of 8-point', regionHint: 'left half of illuminated astronomy chart' },
    { id: 'ob-clock', x: 64, y: 112, r: 22, type: 'time', label: 'Sidereal wall clock reads 11:20 instead of 4:40', regionHint: 'upper-left indigo rotunda wall' },
    { id: 'ob-candle', x: 238, y: 326, r: 22, type: 'omission', label: 'Observatory desk beeswax taper snuffed out', regionHint: 'left corner of astronomer desk' },
    { id: 'ob-book', x: 58, y: 318, r: 22, type: 'hue', label: 'Lower-left astronomy tome bound gold instead of crimson', regionHint: 'bottom shelf of oak observatory bookcase' },
    { id: 'ob-crescent', x: 446, y: 110, r: 22, type: 'omission', label: 'Gilded brass moon medallion absent on dome arch', regionHint: 'upper-right celestial dome rib' },
    { id: 'ob-compass', x: 374, y: 396, r: 26, type: 'craft', label: 'Brass divider calipers closed tight instead of spread', regionHint: 'right half of illuminated astronomy chart' },
    { id: 'ob-quill', x: 438, y: 376, r: 24, type: 'hue', label: 'Goose-feather quill dyed crimson instead of ivory', regionHint: 'inkwell on right side of star-chart desk' },
    { id: 'ob-planet', x: 344, y: 138, r: 22, type: 'omission', label: 'Ringed golden Saturn absent from nebula window', regionHint: 'upper-right edge of starry dome slit' },
  ],

  render(ctx, diff) {
    fillBackdrop(ctx, 0, 0, 600, 480, [[0, '#0d1226'], [0.5, '#192242'], [1, '#0b1020']]);

    // Sweeping Observatory Dome Meridian Ribs & Perspective Floor Arc
    ctx.strokeStyle = 'rgba(98, 122, 180, 0.36)'; ctx.lineWidth = 3.8;
    ctx.beginPath(); ctx.arc(300, 290, 260, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(300, 290, 195, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.strokeStyle = 'rgba(216, 178, 96, 0.16)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(300, 456, 286, 56, 0, 0, Math.PI * 2); ctx.stroke();

    // Gilded Brass Moon Medallion on Right Arch Rib (ob-crescent)
    if (!diff('ob-crescent')) {
      drawGlowHalo(ctx, 446, 110, 22, 'rgba(246, 210, 110, 0.42)');
      ctx.fillStyle = '#f2cc6e'; ctx.beginPath(); ctx.arc(446, 110, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#141c36'; ctx.beginPath(); ctx.arc(451, 108, 8.5, 0, Math.PI * 2); ctx.fill();
    }

    // Starry Observatory Dome Slit (ob-comet, ob-planet)
    ctx.save();
    ctx.beginPath(); ctx.moveTo(214, 276); ctx.quadraticCurveTo(222, 68, 300, 44); ctx.quadraticCurveTo(378, 68, 386, 276); ctx.closePath();
    const neb = ctx.createLinearGradient(300, 44, 300, 276);
    neb.addColorStop(0, '#0a0f26'); neb.addColorStop(0.45, '#2b245e'); neb.addColorStop(0.8, '#423880'); neb.addColorStop(1, '#1e2852');
    ctx.fillStyle = neb; ctx.fill(); ctx.clip();
    drawGlowHalo(ctx, 310, 150, 124, 'rgba(154, 124, 245, 0.40)', 'rgba(84, 148, 255, 0.16)');
    ctx.fillStyle = 'rgba(255, 250, 232, 0.88)';
    for (const [sx, sy, sr] of [[248, 114, 1.4], [272, 144, 1.2], [322, 92, 1.5], [354, 178, 1.3], [244, 188, 1.5], [336, 212, 1.2], [296, 174, 1.1], [268, 226, 1.3]]) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    const cDir = diff('ob-comet') ? -1 : 1;
    const cg = ctx.createLinearGradient(288, 108, 288 + cDir * 36, 94);
    cg.addColorStop(0, 'rgba(255, 252, 224, 0.94)'); cg.addColorStop(1, 'rgba(180, 220, 255, 0)');
    ctx.strokeStyle = cg; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(288, 108); ctx.lineTo(288 + cDir * 36, 94); ctx.stroke();
    ctx.fillStyle = '#fff9d6'; ctx.beginPath(); ctx.arc(288, 108, 4.2, 0, Math.PI * 2); ctx.fill();
    if (!diff('ob-planet')) {
      ctx.strokeStyle = '#f0cc74'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(344, 138, 14, 4.5, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#e5a94c'; ctx.beginPath(); ctx.arc(344, 138, 6.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(214, 276); ctx.quadraticCurveTo(222, 68, 300, 44); ctx.quadraticCurveTo(378, 68, 386, 276); ctx.stroke();
    drawLightBeam(ctx, 300, 120, 326, 434, 112, 214, 'rgba(166, 198, 255, 0.15)', 9901);

    // Sidereal Clock (ob-clock), Hanging Astrolabe (ob-pendulum), Right Sconce (ob-sconce)
    drawBrassClock(ctx, 64, 112, 18, diff('ob-clock') ? 335 : 140, diff('ob-clock') ? 120 : 240);
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(146, 0); ctx.lineTo(146, 130); ctx.stroke();
    ctx.strokeStyle = '#e8c474'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(146, 154, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(146, 154, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.translate(146, 154); ctx.rotate(diff('ob-pendulum') ? 0 : -0.68); ctx.beginPath(); ctx.moveTo(-21, 0); ctx.lineTo(21, 0); ctx.stroke(); ctx.restore();

    const sLit = !diff('ob-sconce');
    if (sLit) drawGlowHalo(ctx, 518, 158, 52, 'rgba(255, 218, 128, 0.54)', 'rgba(255, 160, 74, 0.16)');
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(518, 158, 18, 0, Math.PI * 2); ctx.stroke();
    drawShadedPanel(ctx, 512, 162, 12, 12, 2, '#9c702e', '#523814');
    ctx.fillStyle = sLit ? '#fff4c4' : '#4a4e5c'; ctx.beginPath(); ctx.arc(518, 154, 7.5, 0, Math.PI * 2); ctx.fill();

    // Oak Astronomy Bookcase (ob-globe, ob-book)
    drawShadedPanel(ctx, 32, 198, 92, 144, 3, '#54321c', '#2e180c', '#8f6532', 1.2);
    for (const sy of [242, 290]) drawShadedPanel(ctx, 36, sy, 84, 6, 1, '#784c2c', '#3d2212');
    drawLeatherBook(ctx, 42, 208, 11, 34, '#8a2d34'); drawLeatherBook(ctx, 55, 212, 10, 30, '#2c5c48');
    if (diff('ob-globe')) {
      drawLeatherBook(ctx, 76, 228, 38, 12, '#32527a'); drawLeatherBook(ctx, 80, 216, 32, 12, '#8a3234');
    } else {
      ctx.strokeStyle = '#d6aa55'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(96, 232); ctx.lineTo(96, 242); ctx.moveTo(88, 242); ctx.lineTo(104, 242); ctx.stroke();
      ctx.fillStyle = '#3c7a9c'; ctx.beginPath(); ctx.arc(96, 221, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6db88a'; ctx.beginPath(); ctx.ellipse(93, 219, 5, 3, 0.4, 0, Math.PI * 2); ctx.fill();
    }
    drawDetailedShelfStack(ctx, 40, 290, 78, 902);
    drawLeatherBook(ctx, 40, 300, 12, 36, '#2d5c48');
    drawLeatherBook(ctx, 54, 298, 14, 38, diff('ob-book') ? '#e8b648' : '#a82c34', '#fff2c2');
    drawDetailedShelfStack(ctx, 70, 336, 48, 903);

    // Mezzanine Railing, Lunar Frieze (ob-lunar) & Feathered Snowy Owl (ob-owl)
    drawShadedPanel(ctx, 134, 266, 360, 16, 2, '#4a3d5c', '#261e33', '#c89b44', 1.2);
    [156, 188, 222, 256, 290].forEach((px, idx) => {
      ctx.fillStyle = '#181c30'; ctx.beginPath(); ctx.arc(px, 274, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f5e2a8';
      if (idx === 1 && !diff('ob-lunar')) {
        ctx.beginPath(); ctx.arc(px, 274, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#181c30'; ctx.beginPath(); ctx.arc(px + 3.2, 274, 6.2, 0, Math.PI * 2); ctx.fill();
      } else if (idx === 0 || idx === 4) { ctx.beginPath(); ctx.arc(px, 274, 7, -Math.PI / 2, Math.PI / 2); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(px, 274, 7, 0, Math.PI * 2); ctx.fill(); }
    });
    drawOwl(ctx, 468, 252, 1.02, diff('ob-owl'), true);

    // Grand Brass Equatorial Refractor Telescope (ob-finder)
    drawShadedPanel(ctx, 294, 240, 22, 102, 3, '#4c5875', '#252c40');
    ctx.save(); ctx.translate(310, 232); ctx.rotate(-0.42);
    if (!diff('ob-finder')) {
      drawShadedPanel(ctx, -32, -24, 64, 8, 2, '#f2d484', '#8c6220');
      drawShadedPanel(ctx, -18, -16, 4, 7, 1, '#c89b44', '#6e4c18');
      drawShadedPanel(ctx, 16, -16, 4, 7, 1, '#c89b44', '#6e4c18');
    }
    drawShadedPanel(ctx, -84, -10, 174, 22, 4, '#fae094', '#8f631e');
    drawShadedPanel(ctx, 76, -14, 26, 30, 3, '#f2cc6e', '#785016');
    drawShadedPanel(ctx, -106, -6, 24, 14, 2, '#e8c474', '#7a5218');
    ctx.restore();

    // Iron Mezzanine Steps & Notebook (ob-notebook)
    for (let i = 0; i < 4; i++) drawShadedPanel(ctx, 502 + i * 6, 310 + i * 24, 72 - i * 6, 8, 2, '#3a4666', '#1e263b');
    if (!diff('ob-notebook')) drawShadedPanel(ctx, 524, 336, 20, 24, 2, '#f2e0aa', '#b89b52');

    // Pedestal & Brass Armillary Sphere (ob-armillary)
    drawShadedPanel(ctx, 128, 408, 56, 54, 3, '#454e6b', '#22283a');
    ctx.strokeStyle = '#e8c474'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(156, 374, 25, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.translate(156, 374); ctx.rotate(diff('ob-armillary') ? 0.55 : -0.55); ctx.beginPath(); ctx.ellipse(0, 0, 25, 9, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#f2c85b'; ctx.beginPath(); ctx.arc(156, 374, 5.5, 0, Math.PI * 2); ctx.fill();

    // Perspective Illuminated Star-Chart Desk (ob-candle, ob-star, ob-compass, ob-quill)
    drawPerspectiveTable(ctx, 338, 344, 244, 286, 114, '#734a2d', '#3a2212');
    drawCandle(ctx, 238, 344, 26, !diff('ob-candle'), 56);
    drawShadedPanel(ctx, 234, 356, 180, 90, 4, '#1b3554', '#0e1d30', '#d6aa55', 1.2);
    ctx.strokeStyle = 'rgba(170, 210, 255, 0.25)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(324, 400, 36, 0, Math.PI * 2); ctx.moveTo(240, 400); ctx.lineTo(408, 400); ctx.stroke();

    ctx.save(); ctx.translate(294, 386); ctx.fillStyle = '#f7d872';
    const pts = diff('ob-star') ? 4 : 8; ctx.beginPath();
    for (let i = 0; i < pts * 2; i++) { const a = (i * Math.PI) / pts - Math.PI / 2; const r = i % 2 === 0 ? 15 : 5; if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.restore();

    ctx.save(); ctx.translate(374, 378); ctx.strokeStyle = '#f0cc72'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    const sp = diff('ob-compass') ? 4 : 18;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-sp, 38); ctx.moveTo(0, 0); ctx.lineTo(sp, 38); ctx.stroke();
    ctx.fillStyle = '#fae094'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();

    drawShadedPanel(ctx, 424, 398, 26, 22, 4, '#c89b44', '#6e4c18');
    ctx.save(); ctx.translate(438, 398); ctx.rotate(0.22);
    ctx.fillStyle = diff('ob-quill') ? '#cf4046' : '#f8f3e4';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -18, 2, -40); ctx.quadraticCurveTo(-8, -18, 0, 0); ctx.fill(); ctx.restore();

    drawGothicArchFrame(ctx, '#1e2848', '#0a0e1c', false);
    drawPlateFinish(ctx, 600, 480);
  },
};
