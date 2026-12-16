// Plate VII: Venetian Canal Antiquarian Bookshop (EXPERT · 12 subtle painterly differences).

import {
  drawBrassClock,
  drawContactShadow,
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
  title: 'Venetian Canal Bookshop',
  subtitle: 'Ochre Palazzo · Twilight Lagoon',
  tier: 'expert',
  baseTimeSec: 185,
  differences: [
    { id: 'vb-clock', x: 146, y: 88, r: 22, type: 'time', label: 'Palazzo façade clock set to 5:00 instead of 10:15', regionHint: 'upper-left ochre stone facade' },
    { id: 'vb-shutter', x: 56, y: 120, r: 24, type: 'hue', label: 'Left arched shutter painted burgundy instead of teal', regionHint: 'second-story window on left' },
    { id: 'vb-sign', x: 146, y: 174, r: 28, hitBox: [88, 158, 204, 190], type: 'glyph', label: 'Gilded sign reads LIBRI VENEZA missing an I', regionHint: 'above arched glowing bookshop window' },
    { id: 'vb-book', x: 122, y: 244, r: 22, type: 'omission', label: 'Gold-spined folio removed from upper shop display', regionHint: 'glowing arched bookshop window left' },
    { id: 'vb-mask', x: 196, y: 274, r: 22, type: 'craft', label: 'Carnival gilded sun mask missing upper feather', regionHint: 'lower-right corner of bookshop arch' },
    { id: 'vb-lantern', x: 284, y: 156, r: 24, type: 'omission', label: 'Wrought-iron canal streetlamp unlit', regionHint: 'stone quay corner beside canal' },
    { id: 'vb-dome', x: 462, y: 142, r: 26, type: 'craft', label: 'Distant basilica dome missing golden spire finial', regionHint: 'twilight skyline across grand canal' },
    { id: 'vb-moon', x: 534, y: 74, r: 22, type: 'omission', label: 'Slender crescent moon absent over lagoon sky', regionHint: 'upper-right twilight indigo sky' },
    { id: 'vb-pole', x: 344, y: 318, r: 24, hitBox: [328, 272, 360, 364], type: 'hue', label: 'Striped mooring pole painted crimson instead of blue', regionHint: 'left canal mooring post in water' },
    { id: 'vb-gondola', x: 454, y: 332, r: 28, hitBox: [396, 304, 514, 358], type: 'craft', label: 'Moored gondola bow lantern shifted to stern', regionHint: 'wooden gondola floating on teal canal' },
    { id: 'vb-bird', x: 554, y: 282, r: 22, type: 'stowaway', label: 'Lagoon pigeon perched on right mooring post', regionHint: 'far-right striped canal post' },
    { id: 'vb-flower', x: 226, y: 126, r: 24, type: 'omission', label: 'Geranium blossom box missing under right window', regionHint: 'upper-right ochre palazzo sill' },
  ],

  render(ctx, diff) {
    // Warm Venetian twilight rose-to-indigo lagoon sky
    fillBackdrop(ctx, 0, 0, 600, 248, [
      [0, '#1e2c52'],
      [0.52, '#5a5378'],
      [0.84, '#c77a66'],
      [1, '#f2bd7c'],
    ]);
    // Distant crescent moon (vb-moon)
    if (!diff('vb-moon')) {
      drawGlowHalo(ctx, 534, 74, 24, 'rgba(255, 240, 190, 0.45)');
      ctx.fillStyle = '#fff0bf'; ctx.beginPath(); ctx.arc(534, 74, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#28365e'; ctx.beginPath(); ctx.arc(539, 71, 9, 0, Math.PI * 2); ctx.fill();
    }

    // Distant Venetian basilica dome & palazzos across canal (vb-dome)
    ctx.fillStyle = '#363b5e';
    ctx.fillRect(300, 186, 300, 62);
    ctx.fillStyle = '#464a70';
    ctx.beginPath(); ctx.arc(462, 188, 36, Math.PI, 0); ctx.closePath(); ctx.fill();
    drawShadedPanel(ctx, 454, 142, 16, 14, 2, '#626894', '#383d5e');
    if (!diff('vb-dome')) {
      ctx.strokeStyle = '#f0cc74'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(462, 142); ctx.lineTo(462, 122); ctx.moveTo(456, 129); ctx.lineTo(468, 129); ctx.stroke();
    }
    ctx.fillStyle = '#ffd67a';
    for (const [wx, wy] of [[336, 206], [362, 206], [402, 212], [516, 204], [548, 210]]) ctx.fillRect(wx, wy, 7, 11);

    // Rippled teal Venetian Grand Canal water
    fillBackdrop(ctx, 260, 246, 340, 234, [
      [0, '#2a6f7e'],
      [0.45, '#1c5364'],
      [1, '#103442'],
    ]);
    // Golden lantern & twilight water shimmer streaks
    ctx.fillStyle = 'rgba(255, 205, 120, 0.22)';
    for (let i = 0; i < 14; i++) {
      const y = 258 + i * 15;
      ctx.fillRect(276 + Math.sin(i * 1.4) * 10, y, 42 - i * 1.4, 2.2);
      ctx.fillRect(420 + Math.cos(i * 1.8) * 16, y + 6, 56, 1.8);
    }

    // Left Warm Venetian Ochre Bookshop Palazzo Facade
    fillBackdrop(ctx, 0, 0, 278, 370, [
      [0, '#d99858'],
      [0.6, '#c27b40'],
      [1, '#8c5328'],
    ], 'plaster', 0.45);
    drawShadedPanel(ctx, 0, 356, 294, 18, 2, '#dfd2b8', '#9e8f76');
    fillBackdrop(ctx, 0, 374, 294, 106, [[0, '#786858'], [1, '#42362c']], 'stone', 0.45);

    // Upper palazzo windows & flowerbox (vb-shutter, vb-clock, vb-flower)
    const shutCol = diff('vb-shutter') ? '#7d2834' : '#28666e';
    drawShadedPanel(ctx, 36, 86, 40, 62, 4, '#243044', '#161f2e');
    drawShadedPanel(ctx, 20, 86, 16, 62, 2, shutCol, '#1a2e33');
    drawShadedPanel(ctx, 76, 86, 16, 62, 2, shutCol, '#1a2e33');

    drawBrassClock(ctx, 146, 88, 20, diff('vb-clock') ? 150 : 308, diff('vb-clock') ? 0 : 90);

    drawShadedPanel(ctx, 206, 86, 40, 56, 4, '#f2c872', '#a86e2c');
    if (!diff('vb-flower')) {
      drawShadedPanel(ctx, 202, 134, 48, 12, 2, '#7a4b2c', '#452614');
      ctx.fillStyle = '#3c7a48'; ctx.fillRect(206, 127, 40, 8);
      ctx.fillStyle = '#e04854';
      for (const fx of [212, 224, 236]) { ctx.beginPath(); ctx.arc(fx, 125, 4.2, 0, Math.PI * 2); ctx.fill(); }
    }

    // Gilded Bookshop Sign Plaque (vb-sign)
    drawShadedPanel(ctx, 84, 160, 124, 26, 3, '#2b3e54', '#182433', '#e8c474', 1.6);
    ctx.fillStyle = '#f8e6be'; ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(diff('vb-sign') ? 'LIBRI VENEZA' : 'LIBRI VENEZIA', 146, 177);

    // Warm Glowing Arched Antiquarian Bookshop Window (vb-book, vb-mask)
    ctx.save();
    ctx.beginPath();
    ctx.arc(146, 250, 74, Math.PI, 0);
    ctx.lineTo(220, 344); ctx.lineTo(72, 344); ctx.closePath();
    const glow = ctx.createRadialGradient(146, 272, 10, 146, 272, 90);
    glow.addColorStop(0, '#ffdfa0'); glow.addColorStop(0.55, '#c97e38'); glow.addColorStop(1, '#522a14');
    ctx.fillStyle = glow; ctx.fill();
    ctx.clip();
    // Shelves packed with glowing antique leather books
    drawShadedPanel(ctx, 72, 262, 148, 8, 1, '#5c361d', '#331b0e');
    drawShadedPanel(ctx, 72, 314, 148, 8, 1, '#5c361d', '#331b0e');
    const row1 = [[84, 224, 11, 38, '#8a2b30'], [96, 228, 10, 34, '#2c5947'], [108, 222, 11, 40, '#2b4a73']];
    for (const [bx, by, bw, bh, bc] of row1) drawLeatherBook(ctx, bx, by, bw, bh, bc);
    if (!diff('vb-book')) drawLeatherBook(ctx, 121, 218, 14, 44, '#d99a32', '#fff2c2', 0, 'star');
    drawLeatherBook(ctx, 138, 226, 11, 36, '#6e3456');
    drawLeatherBook(ctx, 152, 224, 12, 38, '#385c48');
    // Lower shelf books & gilded Venetian carnival mask (vb-mask)
    for (const [bx, by, bw, bh, bc] of [[86, 278, 12, 36, '#3c4e75'], [100, 282, 11, 32, '#8c3234'], [114, 276, 12, 38, '#7a5828']]) {
      drawLeatherBook(ctx, bx, by, bw, bh, bc);
    }
    // Carnival mask on stand
    ctx.fillStyle = '#f2d072';
    ctx.beginPath(); ctx.ellipse(192, 294, 14, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
    ctx.fillStyle = '#241810';
    ctx.beginPath(); ctx.ellipse(187, 294, 3, 1.8, 0, 0, Math.PI * 2); ctx.ellipse(197, 294, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    if (!diff('vb-mask')) {
      ctx.fillStyle = '#d9444c';
      ctx.beginPath(); ctx.ellipse(198, 276, 4.5, 11, 0.35, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = '#613a1e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(146, 250, 74, Math.PI, 0); ctx.lineTo(220, 344); ctx.lineTo(72, 344); ctx.closePath(); ctx.stroke();

    // Wrought-iron canal streetlamp (vb-lantern)
    ctx.strokeStyle = '#23201e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(278, 134); ctx.lineTo(298, 134); ctx.lineTo(284, 148); ctx.stroke();
    const lampLit = !diff('vb-lantern');
    if (lampLit) drawGlowHalo(ctx, 284, 160, 52, 'rgba(255, 214, 126, 0.58)', 'rgba(255, 146, 62, 0.18)');
    drawShadedPanel(ctx, 276, 148, 16, 22, 3, lampLit ? '#fff2bd' : '#52565e', lampLit ? '#e59e3c' : '#2d3138');

    // Striped Venetian Mooring Poles (vb-pole, vb-bird)
    const drawPole = (px, py, stripeCol) => {
      drawShadedPanel(ctx, px - 7, py, 14, 110, 3, '#f2ead8', '#bdb29c');
      ctx.fillStyle = stripeCol;
      for (let sy = py + 12; sy < py + 95; sy += 22) ctx.fillRect(px - 6.5, sy, 13, 10);
      ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
    };
    drawPole(344, 276, diff('vb-pole') ? '#b83838' : '#285c94');
    drawPole(554, 292, '#285c94');
    if (diff('vb-bird')) {
      ctx.fillStyle = '#d4d8df';
      ctx.beginPath(); ctx.ellipse(554, 280, 9, 6, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(547, 273, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e59c34'; ctx.fillRect(540, 273, 4, 2);
    }

    // Moored Venetian Gondola & Brass Bow Lantern (vb-gondola)
    ctx.fillStyle = 'rgba(8, 22, 32, 0.45)';
    ctx.beginPath(); ctx.ellipse(454, 352, 68, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f1b1a';
    ctx.beginPath();
    ctx.moveTo(382, 322); ctx.quadraticCurveTo(454, 356, 526, 320);
    ctx.lineTo(514, 346); ctx.quadraticCurveTo(454, 358, 394, 346); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 1.4; ctx.stroke();
    // Plush red velvet passenger seat
    drawShadedPanel(ctx, 434, 322, 38, 16, 4, '#9c2c34', '#57151a');
    // Bow lantern position (vb-gondola)
    const lx = diff('vb-gondola') ? 506 : 400;
    drawGlowHalo(ctx, lx, 316, 26, 'rgba(255, 220, 128, 0.62)');
    drawShadedPanel(ctx, lx - 5, 310, 10, 13, 2, '#fff5cc', '#e5a43b');

    // Foreground potted geranium on quay
    drawLushPlant(ctx, 48, 438, 0.94, '#b85c38', '#e8525c');

    drawPlateFinish(ctx, 600, 480);
  },
};
