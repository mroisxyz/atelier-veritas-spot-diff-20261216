// Plate VII: Venetian Twilight Canal Bookshop (EXPERT · 14 differences, rippled reflections & glowing bookshop).

import { drawDetailedShelfStack, drawOrganicCanopy, drawRippledWater } from '../architecture.js';
import {
  drawBrassClock,
  drawGlowHalo,
  drawLeatherBook,
  drawLushPlant,
  drawPlateFinish,
  drawShadedPanel,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const venetianBookshop = {
  id: 'venetian-bookshop',
  plateCode: 'PLATE VII',
  title: 'Venetian Twilight Canal Bookshop',
  subtitle: 'Ochre Palazzo · Rippled Lagoon',
  tier: 'expert',
  baseTimeSec: 190,
  differences: [
    { id: 'vb-clock', x: 146, y: 88, r: 22, type: 'time', label: 'Palazzo façade clock set to 5:00 instead of 10:15', regionHint: 'upper-left ochre stone facade' },
    { id: 'vb-shutter', x: 56, y: 120, r: 24, type: 'hue', label: 'Left arched shutter painted burgundy instead of teal', regionHint: 'second-story window on left' },
    { id: 'vb-sign', x: 146, y: 174, r: 28, hitBox: [88, 158, 204, 190], type: 'glyph', label: 'Gilded sign reads LIBRI VENEZA missing an I', regionHint: 'above arched glowing bookshop window' },
    { id: 'vb-book', x: 126, y: 242, r: 22, type: 'omission', label: 'Gold-spined folio removed from upper shop display', regionHint: 'glowing arched bookshop window left' },
    { id: 'vb-mask', x: 196, y: 278, r: 22, type: 'craft', label: 'Carnival gilded sun mask missing crimson plume', regionHint: 'lower-right corner of bookshop arch' },
    { id: 'vb-lantern', x: 284, y: 156, r: 24, type: 'omission', label: 'Wrought-iron canal streetlamp unlit', regionHint: 'stone quay corner beside canal' },
    { id: 'vb-dome', x: 462, y: 138, r: 26, type: 'craft', label: 'Distant basilica dome missing golden spire cross', regionHint: 'twilight skyline across grand canal' },
    { id: 'vb-moon', x: 534, y: 74, r: 22, type: 'omission', label: 'Slender crescent moon absent over lagoon sky', regionHint: 'upper-right twilight indigo sky' },
    { id: 'vb-pole', x: 344, y: 318, r: 24, hitBox: [328, 272, 360, 364], type: 'hue', label: 'Striped mooring pole painted crimson instead of blue', regionHint: 'left canal mooring post in water' },
    { id: 'vb-gondola', x: 454, y: 332, r: 28, hitBox: [396, 304, 514, 358], type: 'craft', label: 'Moored gondola bow lantern shifted to stern', regionHint: 'wooden gondola floating on teal canal' },
    { id: 'vb-bird', x: 554, y: 282, r: 22, type: 'stowaway', label: 'Lagoon pigeon perched on right mooring post', regionHint: 'far-right striped canal post' },
    { id: 'vb-flower', x: 226, y: 126, r: 24, type: 'omission', label: 'Geranium blossom box missing under right window', regionHint: 'upper-right ochre palazzo sill' },
    { id: 'vb-chimney', x: 360, y: 168, r: 22, type: 'omission', label: 'Warm glowing palazzo window dark across canal', regionHint: 'distant twilight buildings right of lamp' },
    { id: 'vb-stool', x: 176, y: 416, r: 24, type: 'stowaway', label: 'Stacked antique books left on stone quay bench', regionHint: 'cobblestone quay outside bookshop' },
  ],

  render(ctx, diff) {
    fillBackdrop(ctx, 0, 0, 600, 248, [[0, '#1a274d'], [0.52, '#5a5078'], [0.84, '#c77a66'], [1, '#f4bf7c']]);
    if (!diff('vb-moon')) {
      drawGlowHalo(ctx, 534, 74, 24, 'rgba(255, 240, 190, 0.48)');
      ctx.fillStyle = '#fff0bf'; ctx.beginPath(); ctx.arc(534, 74, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#25335c'; ctx.beginPath(); ctx.arc(539, 71, 9, 0, Math.PI * 2); ctx.fill();
    }

    // Distant Venetian Basilica Dome & Illuminated Palazzos (vb-dome, vb-chimney)
    ctx.fillStyle = '#34385c'; ctx.fillRect(298, 184, 302, 64);
    ctx.fillStyle = '#44486e'; ctx.beginPath(); ctx.arc(462, 186, 36, Math.PI, 0); ctx.closePath(); ctx.fill();
    drawShadedPanel(ctx, 454, 140, 16, 14, 2, '#626894', '#383d5e');
    if (!diff('vb-dome')) {
      ctx.strokeStyle = '#f0cc74'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(462, 140); ctx.lineTo(462, 118); ctx.moveTo(455, 126); ctx.lineTo(469, 126); ctx.stroke();
    }
    ctx.fillStyle = '#ffd67a';
    for (const [wx, wy, skip] of [[334, 204, false], [358, 162, diff('vb-chimney')], [402, 212, false], [516, 204, false], [548, 210, false]]) {
      if (!skip) {
        if (wy < 180) { ctx.fillStyle = '#3c4066'; ctx.fillRect(346, 152, 32, 34); ctx.fillStyle = '#ffd67a'; }
        ctx.fillRect(wx, wy, 9, 13);
      }
    }

    // Shimmering Rippled Grand Canal Water
    drawRippledWater(ctx, 260, 246, 340, 234, [[0, '#2a6f7e'], [0.45, '#1b5062'], [1, '#0e303e']], 432, 'rgba(255, 206, 126, 0.28)', 7701);

    // Left Warm Ochre Bookshop Palazzo Facade
    fillBackdrop(ctx, 0, 0, 278, 370, [[0, '#db9b5a'], [0.6, '#c27b40'], [1, '#8c5328']], 'plaster', 0.46);
    drawShadedPanel(ctx, 0, 356, 294, 18, 2, '#dfd2b8', '#9e8f76');
    fillBackdrop(ctx, 0, 374, 294, 106, [[0, '#786858'], [1, '#3f3328']], 'stone', 0.45);

    const shutCol = diff('vb-shutter') ? '#7d2834' : '#28666e';
    drawShadedPanel(ctx, 36, 86, 40, 62, 4, '#243044', '#161f2e');
    drawShadedPanel(ctx, 20, 86, 16, 62, 2, shutCol, '#1a2e33');
    drawShadedPanel(ctx, 76, 86, 16, 62, 2, shutCol, '#1a2e33');
    drawBrassClock(ctx, 146, 88, 20, diff('vb-clock') ? 150 : 308, diff('vb-clock') ? 0 : 90);
    drawShadedPanel(ctx, 206, 86, 40, 56, 4, '#f2c872', '#a86e2c');
    if (!diff('vb-flower')) {
      drawShadedPanel(ctx, 202, 134, 48, 12, 2, '#7a4b2c', '#452614');
      drawOrganicCanopy(ctx, 226, 127, 22, 8, '#265c34', '#3d854a', '#5ca864', '#eb4d58', 7704);
    }

    // Gilded Bookshop Sign (vb-sign)
    drawShadedPanel(ctx, 84, 160, 124, 26, 3, '#2b3e54', '#182433', '#e8c474', 1.6);
    ctx.fillStyle = '#f8e6be'; ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(diff('vb-sign') ? 'LIBRI VENEZA' : 'LIBRI VENEZIA', 146, 177);

    // Warm Glowing Arched Bookshop Window (vb-book, vb-mask)
    ctx.save();
    ctx.beginPath(); ctx.arc(146, 250, 74, Math.PI, 0); ctx.lineTo(220, 344); ctx.lineTo(72, 344); ctx.closePath();
    const glow = ctx.createRadialGradient(146, 272, 10, 146, 272, 92);
    glow.addColorStop(0, '#ffe3a6'); glow.addColorStop(0.55, '#c97e38'); glow.addColorStop(1, '#522a14');
    ctx.fillStyle = glow; ctx.fill(); ctx.clip();
    drawShadedPanel(ctx, 72, 262, 148, 8, 1, '#5c361d', '#331b0e');
    drawShadedPanel(ctx, 72, 314, 148, 8, 1, '#5c361d', '#331b0e');
    drawDetailedShelfStack(ctx, 82, 262, 42, 771);
    if (!diff('vb-book')) drawLeatherBook(ctx, 121, 218, 14, 44, '#e0a236', '#fff2c2', 0, 'star');
    drawDetailedShelfStack(ctx, 138, 262, 68, 772);
    drawDetailedShelfStack(ctx, 84, 314, 84, 773);
    ctx.fillStyle = '#f2d072'; ctx.beginPath(); ctx.ellipse(192, 294, 14, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
    ctx.fillStyle = '#241810'; ctx.beginPath(); ctx.ellipse(187, 294, 3, 1.8, 0, 0, Math.PI * 2); ctx.ellipse(197, 294, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    if (!diff('vb-mask')) { ctx.fillStyle = '#d9444c'; ctx.beginPath(); ctx.ellipse(198, 276, 4.5, 11, 0.35, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = '#613a1e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(146, 250, 74, Math.PI, 0); ctx.lineTo(220, 344); ctx.lineTo(72, 344); ctx.closePath(); ctx.stroke();

    // Wrought-iron canal streetlamp (vb-lantern)
    ctx.strokeStyle = '#23201e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(278, 134); ctx.lineTo(298, 134); ctx.lineTo(284, 148); ctx.stroke();
    const lLit = !diff('vb-lantern');
    if (lLit) drawGlowHalo(ctx, 284, 160, 56, 'rgba(255, 214, 126, 0.62)', 'rgba(255, 146, 62, 0.18)');
    drawShadedPanel(ctx, 276, 148, 16, 22, 3, lLit ? '#fff2bd' : '#52565e', lLit ? '#e59e3c' : '#2d3138');

    // Mooring poles (vb-pole, vb-bird) & Gondola (vb-gondola)
    const pole = (px, py, sc) => {
      drawShadedPanel(ctx, px - 7, py, 14, 110, 3, '#f2ead8', '#bdb29c');
      ctx.fillStyle = sc; for (let sy = py + 12; sy < py + 95; sy += 22) ctx.fillRect(px - 6.5, sy, 13, 10);
      ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
    };
    pole(344, 276, diff('vb-pole') ? '#b83838' : '#285c94');
    pole(554, 292, '#285c94');
    if (diff('vb-bird')) {
      ctx.fillStyle = '#d4d8df'; ctx.beginPath(); ctx.ellipse(554, 280, 9, 6, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(547, 273, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(8, 22, 32, 0.45)'; ctx.beginPath(); ctx.ellipse(454, 352, 68, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f1b1a';
    ctx.beginPath(); ctx.moveTo(382, 322); ctx.quadraticCurveTo(454, 356, 526, 320); ctx.lineTo(514, 346); ctx.quadraticCurveTo(454, 358, 394, 346); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 1.4; ctx.stroke();
    drawShadedPanel(ctx, 434, 322, 38, 16, 4, '#9c2c34', '#57151a');
    const lx = diff('vb-gondola') ? 506 : 400;
    drawGlowHalo(ctx, lx, 316, 28, 'rgba(255, 220, 128, 0.65)');
    drawShadedPanel(ctx, lx - 5, 310, 10, 13, 2, '#fff5cc', '#e5a43b');

    // Foreground Stone Quay Bench & Stacked Antique Books (vb-stool) + Potted Geranium
    drawShadedPanel(ctx, 136, 418, 86, 12, 3, '#c8bca6', '#7d705e');
    for (const bx of [146, 206]) drawShadedPanel(ctx, bx, 430, 10, 22, 2, '#9e917c', '#574e40');
    if (diff('vb-stool')) {
      drawLeatherBook(ctx, 158, 404, 36, 13, '#8a2d34', '#e5bd64');
      drawLeatherBook(ctx, 164, 392, 28, 12, '#2d5c48', '#e5bd64');
    }
    drawLushPlant(ctx, 48, 444, 0.94, '#b85c38', '#e8525c');
    drawPlateFinish(ctx, 600, 480);
  },
};
