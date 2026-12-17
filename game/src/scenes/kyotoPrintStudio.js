// Plate VIII: Rainy Kyoto Woodblock Studio (EXPERT · 15 differences, perspective cedar & indigo rain).

import { drawGothicArchFrame, drawPerspectiveRoom, drawPerspectiveTable } from '../architecture.js';
import {
  drawBrassClock,
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawPlateFinish,
  drawShadedPanel,
  drawSleepingCat,
  drawWoodShelf,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const kyotoPrintStudio = {
  id: 'kyoto-print-studio',
  plateCode: 'PLATE VIII',
  title: 'Rainy Kyoto Woodblock Studio',
  subtitle: 'Indigo Monsoon · Ukiyo-e Lantern',
  tier: 'expert',
  baseTimeSec: 195,
  differences: [
    { id: 'ky-lantern', x: 108, y: 122, r: 28, type: 'glyph', label: 'Paper lantern kanji printed mirrored', regionHint: 'glowing vermilion lantern upper left' },
    { id: 'ky-wave', x: 204, y: 128, r: 26, type: 'hue', label: 'First hanging woodblock print tinted jade instead of indigo', regionHint: 'left drying ukiyo-e sheet on twine' },
    { id: 'ky-sun', x: 300, y: 122, r: 24, type: 'omission', label: 'Vermilion sun disc missing above Fuji peak', regionHint: 'middle hanging woodblock print' },
    { id: 'ky-stamp', x: 396, y: 138, r: 22, type: 'craft', label: 'Artist seal stamped square instead of round', regionHint: 'rightmost hanging botanical print' },
    { id: 'ky-moon', x: 512, y: 86, r: 22, type: 'omission', label: 'Crescent moon hidden behind rainy shoji window', regionHint: 'upper-right indigo rain window' },
    { id: 'ky-clock', x: 84, y: 268, r: 22, type: 'time', label: 'Studio brass clock shifted from 10:10 to 7:15', regionHint: 'left cedar wall below lantern' },
    { id: 'ky-crane', x: 514, y: 242, r: 24, type: 'stowaway', label: 'Folded white origami crane perched on windowsill', regionHint: 'right wet shoji windowsill' },
    { id: 'ky-scroll', x: 300, y: 236, r: 26, hitBox: [274, 218, 326, 254], type: 'craft', label: 'Hanging kakemono seal shifted to left edge', regionHint: 'center silk scroll below drying prints' },
    { id: 'ky-kettle', x: 186, y: 274, r: 26, hitBox: [164, 246, 208, 304], type: 'craft', label: 'Cast-iron tetsubin kettle missing rising steam', regionHint: 'lower-left cedar tea shelf' },
    { id: 'ky-baren', x: 252, y: 392, r: 24, type: 'hue', label: 'Bamboo baren pad wrapped crimson instead of gold', regionHint: 'center-left woodblock workbench' },
    { id: 'ky-bowl', x: 344, y: 392, r: 24, type: 'hue', label: 'Pigment dish holds ochre ink instead of verdigris', regionHint: 'center-right woodblock workbench' },
    { id: 'ky-chisel', x: 454, y: 306, r: 24, type: 'omission', label: 'Second woodcarving chisel missing beside washi stack', regionHint: 'right shelf under rainy window' },
    { id: 'ky-cat', x: 484, y: 404, r: 28, hitBox: [446, 372, 524, 434], type: 'craft', label: 'Sleeping calico cat tail curled upward', regionHint: 'green tatami mat lower right' },
    { id: 'ky-cup', x: 136, y: 298, r: 20, type: 'omission', label: 'Celadon matcha cup missing on tea shelf', regionHint: 'left side of cedar tea shelf' },
    { id: 'ky-brush', x: 136, y: 374, r: 24, type: 'omission', label: 'Calligraphy bamboo brush missing atop inkstone', regionHint: 'black slate inkstone lower left' },
  ],

  render(ctx, diff) {
    drawPerspectiveRoom(ctx, 56, 44, 488, 286, {
      backHi: '#2c3756', backLo: '#171d30',
      ceilHi: '#222b45', ceilLo: '#111626',
      sideHi: '#26304c', sideLo: '#131829',
      floorLo: '#3d2514', floorMid: '#633f24', floorHi: '#855834',
    }, 'cedar', 'oak');

    // Rainy shoji lattice window (ky-moon, ky-crane)
    ctx.save(); ctx.beginPath(); ctx.rect(448, 56, 92, 188); ctx.clip();
    fillBackdrop(ctx, 448, 56, 92, 188, [[0, '#0c152b'], [1, '#263d68']]);
    if (!diff('ky-moon')) {
      drawGlowHalo(ctx, 512, 86, 24, 'rgba(255, 240, 184, 0.48)');
      ctx.fillStyle = '#fff2c2'; ctx.beginPath(); ctx.arc(512, 86, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#12203d'; ctx.beginPath(); ctx.arc(517, 83, 9, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(164, 210, 255, 0.45)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      const rx = 452 + (i * 21) % 90; const ry = 60 + (i * 31) % 162;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8, ry + 22); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(28, 86, 70, 0.78)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(470, 244); ctx.lineTo(474, 126); ctx.moveTo(490, 244); ctx.lineTo(496, 148); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#6b472b'; ctx.lineWidth = 3.2; ctx.strokeRect(448, 56, 92, 188);
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(494, 56); ctx.lineTo(494, 244); ctx.moveTo(448, 120); ctx.lineTo(540, 120); ctx.moveTo(448, 182); ctx.lineTo(540, 182); ctx.stroke();
    drawShadedPanel(ctx, 440, 242, 108, 8, 2, '#7d5334', '#472c18');
    if (diff('ky-crane')) {
      ctx.fillStyle = '#f8f5ec';
      ctx.beginPath(); ctx.moveTo(502, 242); ctx.lineTo(514, 226); ctx.lineTo(526, 242); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(514, 238); ctx.lineTo(528, 230); ctx.lineTo(520, 242); ctx.closePath(); ctx.fill();
    }

    // Glowing Vermilion Paper Lantern (ky-lantern)
    drawGlowHalo(ctx, 108, 122, 94, 'rgba(255, 148, 72, 0.48)', 'rgba(255, 96, 48, 0.14)');
    drawLightBeam(ctx, 108, 132, 160, 344, 54, 148, 'rgba(255, 196, 118, 0.16)', 8801);
    ctx.strokeStyle = '#241810'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(108, 44); ctx.lineTo(108, 86); ctx.stroke();
    const lg = ctx.createRadialGradient(100, 112, 6, 108, 122, 36);
    lg.addColorStop(0, '#ff8e5c'); lg.addColorStop(0.55, '#d94534'); lg.addColorStop(1, '#7a1c18');
    ctx.beginPath(); ctx.ellipse(108, 122, 28, 33, 0, 0, Math.PI * 2); ctx.fillStyle = lg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.95; ctx.stroke();
    drawShadedPanel(ctx, 94, 85, 28, 7, 2, '#2d221c', '#140e0b');
    drawShadedPanel(ctx, 94, 152, 28, 7, 2, '#2d221c', '#140e0b');
    ctx.save(); ctx.translate(108, 130); if (diff('ky-lantern')) ctx.scale(-1, 1);
    ctx.fillStyle = '#fff3d4'; ctx.font = '900 25px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('版', 0, 0); ctx.restore();

    // Hanging Drying Ukiyo-e Sheets (ky-wave, ky-sun, ky-stamp)
    ctx.strokeStyle = '#c8a35a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(156, 76); ctx.lineTo(438, 76); ctx.stroke();
    const sheet = (sx, sy, fn) => { drawShadedPanel(ctx, sx, sy, 74, 90, 2, '#f8eed8', '#dfd0b0', '#5c4632', 0.9); fn(sx, sy); };
    sheet(167, 78, (sx, sy) => {
      ctx.fillStyle = diff('ky-wave') ? '#2e7d5e' : '#2c548c';
      ctx.beginPath(); ctx.moveTo(sx + 8, sy + 80); ctx.lineTo(sx + 37, sy + 26); ctx.lineTo(sx + 66, sy + 80); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff9eb'; ctx.beginPath(); ctx.moveTo(sx + 37, sy + 26); ctx.lineTo(sx + 47, sy + 44); ctx.lineTo(sx + 27, sy + 44); ctx.closePath(); ctx.fill();
    });
    sheet(263, 78, (sx, sy) => {
      if (!diff('ky-sun')) { ctx.fillStyle = '#d94538'; ctx.beginPath(); ctx.arc(sx + 37, sy + 36, 13, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#2e4a73'; ctx.beginPath(); ctx.moveTo(sx + 10, sy + 80); ctx.lineTo(sx + 37, sy + 44); ctx.lineTo(sx + 64, sy + 80); ctx.closePath(); ctx.fill();
    });
    sheet(359, 78, (sx, sy) => {
      ctx.fillStyle = '#3c7a48';
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(sx + 26, sy + 38); ctx.rotate(i * 1.15); ctx.beginPath(); ctx.ellipse(0, -8, 3.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = '#c93c34';
      if (diff('ky-stamp')) ctx.fillRect(sx + 34, sy + 50, 18, 18);
      else { ctx.beginPath(); ctx.arc(sx + 43, sy + 59, 9.5, 0, Math.PI * 2); ctx.fill(); }
    });

    // Studio Wall Clock (ky-clock) + Tea Shelf (ky-kettle, ky-cup)
    drawBrassClock(ctx, 84, 268, 20, diff('ky-clock') ? 215 : 305, diff('ky-clock') ? 90 : 60);
    drawWoodShelf(ctx, 118, 308, 108, 8);
    ctx.strokeStyle = '#242830'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(186, 290, 12, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#323842'; ctx.beginPath(); ctx.arc(186, 298, 13, 0, Math.PI * 2); ctx.fill();
    if (!diff('ky-kettle')) {
      ctx.strokeStyle = 'rgba(242, 246, 255, 0.78)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(182, 276); ctx.bezierCurveTo(176, 266, 188, 258, 182, 248); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(191, 276); ctx.bezierCurveTo(186, 268, 196, 260, 191, 252); ctx.stroke();
    }
    if (!diff('ky-cup')) drawShadedPanel(ctx, 130, 292, 13, 16, 2, '#5c9c7e', '#2d5c46');
    drawShadedPanel(ctx, 149, 296, 12, 12, 2, '#d49d5a', '#855826');

    // Center Kakemono Scroll (ky-scroll) & Washi Stack + Chisels (ky-chisel)
    drawShadedPanel(ctx, 264, 204, 72, 108, 2, '#507568', '#304a41');
    drawShadedPanel(ctx, 272, 214, 56, 88, 1, '#f7eed8', '#ddd0b2');
    ctx.fillStyle = '#324a6e'; ctx.beginPath(); ctx.moveTo(276, 298); ctx.lineTo(300, 254); ctx.lineTo(324, 298); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c93c34'; ctx.fillRect(diff('ky-scroll') ? 278 : 311, 228, 11, 11);
    drawShadedPanel(ctx, 260, 200, 80, 6, 2, '#805736', '#472c18');
    drawShadedPanel(ctx, 260, 310, 80, 6, 2, '#805736', '#472c18');

    drawWoodShelf(ctx, 368, 314, 156, 8);
    drawShadedPanel(ctx, 378, 294, 52, 20, 2, '#faf2e0', '#d6c8aa');
    ctx.fillStyle = '#c93c34'; ctx.fillRect(402, 294, 5, 20);
    const chisel = (cx, cy) => { drawShadedPanel(ctx, cx, cy, 24, 6, 2, '#a36b3c', '#5e381c'); drawShadedPanel(ctx, cx + 24, cy + 1, 14, 4, 1, '#d8e0e8', '#7d8a96'); };
    chisel(442, 298); if (!diff('ky-chisel')) chisel(442, 307);

    // Perspective Cypress Woodblock Workbench (ky-brush, ky-baren, ky-bowl, ky-cat)
    drawPerspectiveTable(ctx, 300, 344, 510, 588, 112, '#9c6e44', '#5c3b20');
    drawContactShadow(ctx, 136, 412, 36, 8, 0.36);
    drawShadedPanel(ctx, 100, 376, 72, 36, 5, '#353e4a', '#1c222a');
    drawShadedPanel(ctx, 108, 384, 56, 20, 3, '#141820', '#0a0d12');
    if (!diff('ky-brush')) {
      drawShadedPanel(ctx, 104, 370, 52, 6, 2, '#d4a65a', '#855c24');
      ctx.fillStyle = '#181a20'; ctx.beginPath(); ctx.moveTo(156, 370); ctx.lineTo(170, 373); ctx.lineTo(156, 376); ctx.closePath(); ctx.fill();
    }

    drawContactShadow(ctx, 252, 410, 24, 6, 0.36);
    ctx.fillStyle = diff('ky-baren') ? '#c4423b' : '#dfbd6e'; ctx.beginPath(); ctx.arc(252, 392, 21, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.95; ctx.stroke();
    drawShadedPanel(ctx, 238, 388, 28, 8, 3, '#f2e0b6', '#ad8f54');

    drawContactShadow(ctx, 344, 410, 22, 6, 0.34);
    ctx.fillStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(344, 392, 18, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.fillStyle = diff('ky-bowl') ? '#e0aa3a' : '#3d9976'; ctx.beginPath(); ctx.arc(344, 392, 12, 0, Math.PI * 2); ctx.fill();

    drawShadedPanel(ctx, 428, 366, 114, 72, 6, '#5c8258', '#395437', '#2b4029', 1.2);
    drawSleepingCat(ctx, 484, 412, '#f5efe2', '#ffffff', false, diff('ky-cat'));
    ctx.fillStyle = '#de7e38'; ctx.beginPath(); ctx.arc(490, 404, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2624'; ctx.beginPath(); ctx.arc(472, 406, 4.5, 0, Math.PI * 2); ctx.fill();

    drawGothicArchFrame(ctx, '#242c44', '#101422', false);
    drawPlateFinish(ctx, 600, 480);
  },
};
