// Plate II: The Grand Watchmaker's Atelier (STANDARD · 7 subtle differences, remastered warm mahogany lighting).

import {
  drawBrassClock,
  drawContactShadow,
  drawGlowHalo,
  drawLeatherBook,
  drawLightBeam,
  drawPlateFinish,
  drawPorcelainCup,
  drawPotionBottle,
  drawShadedPanel,
  drawWoodShelf,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const watchmakerAtelier = {
  id: 'watchmaker-atelier',
  plateCode: 'PLATE II',
  title: "The Watchmaker's Atelier",
  subtitle: 'Lamplight Mahogany · Brass Horology',
  tier: 'standard',
  baseTimeSec: 150,
  differences: [
    { id: 'wm-moon', x: 256, y: 122, r: 24, type: 'craft', label: 'Crescent moon turned full above twilight spires', regionHint: 'arched gothic windowpane' },
    { id: 'wm-clock', x: 102, y: 204, r: 26, type: 'time', label: 'Grandfather clock hands shifted from 2:00 to 9:15', regionHint: 'tall carved clock on left' },
    { id: 'wm-key', x: 170, y: 268, r: 22, type: 'omission', label: 'Ornate brass winding key missing from peg', regionHint: 'wall peg beside grandfather clock' },
    { id: 'wm-watch', x: 432, y: 158, r: 22, type: 'omission', label: 'Center pocket watch missing from oak rack', regionHint: 'five-watch upper display rail' },
    { id: 'wm-lamp', x: 440, y: 314, r: 28, hitBox: [404, 290, 476, 336], type: 'hue', label: 'Banker lamp glass shade shifted emerald to cobalt', regionHint: 'illuminated desk lamp on right' },
    { id: 'wm-gear', x: 274, y: 386, r: 24, type: 'hue', label: 'Ruby pivot jewel replaced with white pearl', regionHint: 'center interlocking brass gear on green mat' },
    { id: 'wm-vial', x: 492, y: 242, r: 24, type: 'craft', label: 'Slender crimson oil vial swapped for amber flask', regionHint: 'right end of mid mahogany shelf' },
  ],

  render(ctx, diff) {
    // Rich shadowed mahogany paneled wall
    fillBackdrop(ctx, 0, 0, 600, 344, [
      [0, '#2a1810'],
      [0.5, '#422619'],
      [1, '#26140d'],
    ], 'mahogany', 0.48);

    // Arched gothic window with moonlit twilight skyline
    ctx.save();
    ctx.beginPath();
    ctx.arc(256, 152, 54, Math.PI, 0);
    ctx.lineTo(310, 290);
    ctx.lineTo(202, 290);
    ctx.closePath();
    const sky = ctx.createLinearGradient(256, 95, 256, 290);
    sky.addColorStop(0, '#121b38');
    sky.addColorStop(0.6, '#273a69');
    sky.addColorStop(1, '#58678a');
    ctx.fillStyle = sky;
    ctx.fill();
    ctx.clip();
    // Twinkling stars
    ctx.fillStyle = 'rgba(255, 248, 220, 0.78)';
    for (const [sx, sy, sr] of [[218, 126, 1.3], [292, 118, 1.4], [278, 154, 1.1], [230, 166, 1.2], [260, 174, 1.0]]) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    // Moon (wm-moon)
    drawGlowHalo(ctx, 256, 122, 34, 'rgba(255, 242, 184, 0.45)', 'rgba(180, 200, 255, 0.14)');
    ctx.fillStyle = '#fdf0bd';
    ctx.beginPath(); ctx.arc(256, 122, 13, 0, Math.PI * 2); ctx.fill();
    if (!diff('wm-moon')) {
      ctx.fillStyle = '#192547';
      ctx.beginPath(); ctx.arc(262, 119, 11.5, 0, Math.PI * 2); ctx.fill();
    }
    // Distant village rooftops & glowing dormer windows
    ctx.fillStyle = '#181c30';
    ctx.beginPath();
    ctx.moveTo(200, 290); ctx.lineTo(200, 246); ctx.lineTo(222, 230); ctx.lineTo(242, 246);
    ctx.lineTo(260, 212); ctx.lineTo(282, 244); ctx.lineTo(312, 236); ctx.lineTo(312, 290); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd573';
    for (const [wx, wy] of [[215, 258], [224, 258], [258, 248], [286, 260], [295, 260]]) {
      ctx.fillRect(wx, wy, 5, 7);
    }
    ctx.restore();
    // Window frame & mullions
    ctx.strokeStyle = '#6e4a2d'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(256, 152, 54, Math.PI, 0); ctx.lineTo(310, 290); ctx.lineTo(202, 290); ctx.closePath(); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(256, 98); ctx.lineTo(256, 290); ctx.moveTo(202, 188); ctx.lineTo(310, 188); ctx.stroke();
    drawShadedPanel(ctx, 192, 288, 128, 10, 2, '#7d5434', '#422716');

    // Carved Grandfather Pendulum Clock (wm-clock)
    drawShadedPanel(ctx, 64, 156, 76, 188, 8, '#663c22', '#331a0d');
    drawShadedPanel(ctx, 74, 242, 56, 92, 4, '#24140c', '#140a06', '#a87d3c', 1.2);
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(102, 246); ctx.lineTo(102, 314); ctx.stroke();
    ctx.fillStyle = '#f2cc6c'; ctx.beginPath(); ctx.arc(102, 314, 9, 0, Math.PI * 2); ctx.fill();
    drawBrassClock(ctx, 102, 204, 26, diff('wm-clock') ? 270 : 60, diff('wm-clock') ? 90 : 0);

    // Framed horology blueprint & wall peg with brass winding key (wm-key)
    drawShadedPanel(ctx, 152, 174, 38, 52, 2, '#284566', '#192d45', '#c8a35a', 1.5);
    ctx.strokeStyle = 'rgba(216, 236, 255, 0.72)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(171, 198, 11, 0, Math.PI * 2); ctx.moveTo(158, 214); ctx.lineTo(184, 214); ctx.stroke();
    drawShadedPanel(ctx, 156, 246, 30, 38, 3, '#54331d', '#331d10');
    ctx.fillStyle = '#c89b44'; ctx.beginPath(); ctx.arc(170, 255, 2.5, 0, Math.PI * 2); ctx.fill();
    if (!diff('wm-key')) {
      ctx.strokeStyle = '#f0ca6a'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(170, 262, 5.5, 0, Math.PI * 2); ctx.moveTo(170, 267); ctx.lineTo(170, 281);
      ctx.moveTo(170, 276); ctx.lineTo(175, 276); ctx.moveTo(170, 280); ctx.lineTo(174, 280); ctx.stroke();
    }

    // Upper five-pocket-watch display rail (wm-watch)
    drawWoodShelf(ctx, 344, 128, 176, 9);
    const watchX = [360, 396, 432, 468, 504];
    watchX.forEach((wx, idx) => {
      if (idx === 2 && diff('wm-watch')) {
        ctx.strokeStyle = 'rgba(220, 190, 120, 0.35)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(wx, 158, 10, 0, Math.PI * 2); ctx.stroke();
        return;
      }
      ctx.strokeStyle = '#c99b44'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(wx, 137); ctx.lineTo(wx, 146); ctx.stroke();
      drawBrassClock(ctx, wx, 158, 13, 30 + idx * 65, 90 + idx * 45, idx === 2 ? '#59b58a' : '#d6aa55');
    });

    // Mid mahogany bookshelf & oil vials (wm-vial)
    drawWoodShelf(ctx, 344, 258, 178, 10);
    const books = [
      [352, 214, 12, 44, '#8c332d'], [365, 220, 11, 38, '#2f5c4a'], [377, 212, 13, 46, '#2d4b73'],
      [391, 222, 11, 36, '#7a582b'], [403, 216, 12, 42, '#6e3456'],
    ];
    for (const [bx, by, bw, bh, bc] of books) drawLeatherBook(ctx, bx, by, bw, bh, bc);
    drawPotionBottle(ctx, 444, 258, 16, 30, '#d6a43e', null, 'tall', true);
    drawPotionBottle(ctx, 468, 258, 15, 26, '#3e85b8', null, 'round', true);
    if (diff('wm-vial')) {
      drawPotionBottle(ctx, 494, 258, 22, 28, '#e39632', 'rgba(255,180,70,0.22)', 'round', true);
    } else {
      drawPotionBottle(ctx, 494, 258, 14, 42, '#c73a3a', 'rgba(255,90,70,0.18)', 'tall', true);
    }

    // Polished oak watchmaker workbench
    fillBackdrop(ctx, 0, 342, 600, 138, [[0, '#7d5434'], [0.4, '#603d24'], [1, '#3b2212']], 'oak', 0.45);
    drawShadedPanel(ctx, 0, 340, 600, 6, 0, '#9c6e46', '#5c3b22', SOFT_INK, 0.8);

    // Banker's lamp + Volumetric golden light cone (wm-lamp)
    const isBlueLamp = diff('wm-lamp');
    drawLightBeam(
      ctx, 434, 322, 345, 456, 34, 210,
      isBlueLamp ? 'rgba(170, 212, 255, 0.34)' : 'rgba(255, 224, 148, 0.38)',
      2201,
    );
    drawContactShadow(ctx, 444, 426, 26, 6, 0.42);
    // Curved brass neck & heavy base
    ctx.strokeStyle = '#d9b056'; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(444, 424); ctx.quadraticCurveTo(458, 366, 440, 316); ctx.stroke();
    drawShadedPanel(ctx, 420, 418, 48, 10, 4, '#f0cc74', '#8a6020');
    // Stained glass banker's shade
    const sg = ctx.createLinearGradient(412, 298, 466, 326);
    sg.addColorStop(0, isBlueLamp ? '#66a3e0' : '#5ac48e');
    sg.addColorStop(1, isBlueLamp ? '#1c4278' : '#185438');
    ctx.beginPath();
    ctx.moveTo(426, 298); ctx.lineTo(456, 298); ctx.lineTo(468, 324); ctx.lineTo(410, 324); ctx.closePath();
    ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1.0; ctx.stroke();
    drawGlowHalo(ctx, 438, 324, 34, 'rgba(255, 240, 178, 0.55)');

    // Green baize horology work mat with interlocking brass gears (wm-gear)
    drawContactShadow(ctx, 276, 438, 126, 8, 0.36);
    drawShadedPanel(ctx, 158, 356, 236, 82, 5, '#2b5e4c', '#18382d', '#d6b05c', 1.4);
    const drawGear = (gx, gy, r, teeth, hubCol) => {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.fillStyle = '#d6a94e';
      for (let i = 0; i < teeth; i++) {
        ctx.rotate((Math.PI * 2) / teeth);
        ctx.fillRect(-3, -r - 4, 6, 7);
      }
      const gg = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 2, 0, 0, r);
      gg.addColorStop(0, '#fae094'); gg.addColorStop(0.6, '#cf9d42'); gg.addColorStop(1, '#7c561a');
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = gg; ctx.fill();
      ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2); ctx.fillStyle = '#1f4437'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = hubCol; ctx.fill();
      ctx.restore();
    };
    drawGear(218, 408, 16, 10, '#d9b562');
    drawGear(274, 386, 22, 12, diff('wm-gear') ? '#f2efe4' : '#d93838');
    drawGear(326, 408, 15, 10, '#d9b562');
    // Jeweler's screwdriver & coiled hairspring
    drawShadedPanel(ctx, 174, 366, 20, 6, 2, '#b84038', '#6b1e1a');
    ctx.strokeStyle = '#d8dee6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(194, 369); ctx.lineTo(222, 373); ctx.stroke();
    ctx.strokeStyle = '#e8c474'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let t = 0; t < 24; t++) {
      const a = t * 0.7; const rad = t * 0.52;
      const sx = 358 + Math.cos(a) * rad; const sy = 376 + Math.sin(a) * rad;
      if (t === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Steaming porcelain teacup & velvet watch box on left desk
    drawPorcelainCup(ctx, 114, 396, '#2b558c', true);
    drawShadedPanel(ctx, 48, 424, 46, 22, 4, '#7d2a34', '#47151b', '#d6b05c', 1.1);
    ctx.fillStyle = '#f2cc70'; ctx.beginPath(); ctx.arc(71, 435, 3.2, 0, Math.PI * 2); ctx.fill();
    // Jeweler's brass loupe resting on bottom-right
    drawContactShadow(ctx, 514, 436, 16, 6, 0.36);
    ctx.fillStyle = '#2d3b4d'; ctx.beginPath(); ctx.ellipse(514, 434, 14, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e5bd64'; ctx.lineWidth = 2.6; ctx.stroke();

    drawPlateFinish(ctx, 600, 480);
  },
};
