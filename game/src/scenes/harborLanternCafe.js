// Plate III: Twilight Harbor Lantern Cafe (STANDARD · 8 subtle painterly differences).

import {
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawLushPlant,
  drawPlateFinish,
  drawPorcelainCup,
  drawShadedPanel,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const harborLanternCafe = {
  id: 'harbor-lantern-cafe',
  plateCode: 'PLATE III',
  title: 'Twilight Harbor Lantern Café',
  subtitle: 'Amber Dusk · Shimmering Quay',
  tier: 'standard',
  baseTimeSec: 155,
  differences: [
    { id: 'hc-lantern', x: 356, y: 118, r: 24, type: 'omission', label: 'Warm festoon lantern dark along terrace wire', regionHint: 'fourth lantern from left above harbor' },
    { id: 'hc-sail', x: 184, y: 204, r: 28, hitBox: [148, 174, 224, 240], type: 'hue', label: 'Sloop mainsail tinted saffron instead of ivory', regionHint: 'sailboat crossing calm dusk bay' },
    { id: 'hc-beam', x: 518, y: 176, r: 28, hitBox: [478, 152, 566, 204], type: 'craft', label: 'Headland lighthouse beam sweeping left instead of right', regionHint: 'distant rocky headland lighthouse' },
    { id: 'hc-buoy', x: 396, y: 256, r: 22, type: 'omission', label: 'Channel bell buoy absent from bay waters', regionHint: 'open twilight water right of center' },
    { id: 'hc-gull', x: 492, y: 286, r: 24, type: 'stowaway', label: 'Harbor gull perched on stone balustrade gone', regionHint: 'stone railing on right side' },
    { id: 'hc-menu', x: 96, y: 382, r: 28, hitBox: [64, 344, 130, 424], type: 'glyph', label: 'Chalkboard special reads TART instead of TEA', regionHint: 'wooden A-frame menu board on left' },
    { id: 'hc-cup', x: 258, y: 376, r: 24, type: 'craft', label: 'Espresso cup missing rising steam wisps', regionHint: 'marble café table center-left' },
    { id: 'hc-croissant', x: 342, y: 382, r: 24, type: 'craft', label: 'Flaky croissant replaced by glazed berry tart', regionHint: 'porcelain plate on marble café table' },
  ],

  render(ctx, diff) {
    // Rich sunset-to-indigo coastal twilight sky
    fillBackdrop(ctx, 0, 0, 600, 238, [
      [0, '#1e284c'],
      [0.42, '#4a476e'],
      [0.74, '#b8685c'],
      [1, '#f2b872'],
    ]);

    // Soft glowing horizon sun haze
    drawGlowHalo(ctx, 270, 232, 160, 'rgba(255, 206, 130, 0.42)', 'rgba(242, 128, 86, 0.14)');

    // Distant twilight headland & striped lighthouse (hc-beam)
    ctx.fillStyle = '#222b44';
    ctx.beginPath();
    ctx.moveTo(410, 238); ctx.quadraticCurveTo(476, 198, 540, 204); ctx.lineTo(600, 212); ctx.lineTo(600, 238); ctx.closePath();
    ctx.fill();
    // Lighthouse beam
    if (diff('hc-beam')) {
      drawLightBeam(ctx, 514, 164, 420, 146, 8, 54, 'rgba(255, 240, 174, 0.42)');
    } else {
      drawLightBeam(ctx, 518, 164, 598, 142, 8, 54, 'rgba(255, 240, 174, 0.42)');
    }
    drawShadedPanel(ctx, 508, 166, 16, 42, 2, '#f2eadc', '#b3a796', SOFT_INK, 0.9);
    ctx.fillStyle = '#c4453a'; ctx.fillRect(509, 178, 14, 9); ctx.fillRect(509, 195, 14, 8);
    drawGlowHalo(ctx, 516, 164, 20, 'rgba(255, 236, 156, 0.72)');

    // Shimmering twilight bay water
    fillBackdrop(ctx, 0, 236, 600, 108, [
      [0, '#2e4a73'],
      [0.5, '#20385c'],
      [1, '#162844'],
    ]);
    // Golden sunset water shimmer reflections
    ctx.fillStyle = 'rgba(255, 198, 122, 0.28)';
    for (let i = 0; i < 16; i++) {
      const y = 242 + i * 5.5;
      const w = 85 - i * 3;
      ctx.fillRect(270 - w / 2 + Math.sin(i * 1.9) * 14, y, w, 2);
    }

    // Sailing sloop on calm bay (hc-sail)
    ctx.fillStyle = 'rgba(10, 18, 34, 0.38)';
    ctx.beginPath(); ctx.ellipse(184, 246, 36, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2eadc';
    ctx.beginPath(); ctx.moveTo(152, 234); ctx.lineTo(216, 234); ctx.lineTo(206, 244); ctx.lineTo(160, 244); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.fillStyle = '#a83c34'; ctx.fillRect(157, 239, 53, 2.5);
    ctx.strokeStyle = '#5c3c24'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(182, 234); ctx.lineTo(182, 176); ctx.stroke();
    ctx.fillStyle = diff('hc-sail') ? '#f0b84a' : '#fff8eb';
    ctx.beginPath(); ctx.moveTo(182, 178); ctx.lineTo(212, 228); ctx.lineTo(182, 228); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
    ctx.fillStyle = 'rgba(255, 244, 224, 0.72)';
    ctx.beginPath(); ctx.moveTo(180, 186); ctx.lineTo(160, 228); ctx.lineTo(180, 228); ctx.closePath();
    ctx.fill();

    // Channel red bell buoy (hc-buoy)
    if (!diff('hc-buoy')) {
      ctx.fillStyle = '#d4483c';
      ctx.beginPath(); ctx.moveTo(396, 242); ctx.lineTo(405, 260); ctx.lineTo(387, 260); ctx.closePath(); ctx.fill();
      drawGlowHalo(ctx, 396, 242, 12, 'rgba(255, 190, 100, 0.55)');
    }

    // Striped café awning & warm festoon string lanterns (hc-lantern)
    for (let i = 0; i < 12; i++) {
      const x = i * 50;
      const g = ctx.createLinearGradient(x, 0, x, 46);
      g.addColorStop(0, i % 2 === 0 ? '#a83630' : '#f2e4cc');
      g.addColorStop(1, i % 2 === 0 ? '#6e201c' : '#cbb99b');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + 50, 0); ctx.lineTo(x + 50, 38);
      ctx.quadraticCurveTo(x + 25, 50, x, 38); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
    }
    // Wire & 5 glowing lanterns
    ctx.strokeStyle = 'rgba(28, 22, 18, 0.72)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 68); ctx.quadraticCurveTo(300, 146, 600, 68); ctx.stroke();
    const lanterns = [[96, 98], [182, 114], [268, 121], [356, 118], [444, 104], [526, 86]];
    lanterns.forEach(([lx, ly], idx) => {
      const lit = !(idx === 3 && diff('hc-lantern'));
      if (lit) drawGlowHalo(ctx, lx, ly + 8, 42, 'rgba(255, 200, 106, 0.52)', 'rgba(255, 130, 56, 0.16)');
      ctx.beginPath(); ctx.ellipse(lx, ly + 8, 9, 11, 0, 0, Math.PI * 2);
      ctx.fillStyle = lit ? '#ffcb6b' : '#4a434a';
      ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = '#332216'; ctx.fillRect(lx - 4, ly - 4, 8, 3);
    });

    // Limestone harbor terrace balustrade & perched seagull (hc-gull)
    drawShadedPanel(ctx, 0, 300, 600, 12, 2, '#ede0c8', '#b8a586');
    for (let x = 22; x < 600; x += 36) {
      drawShadedPanel(ctx, x, 312, 14, 38, 3, '#ded0b6', '#9e8c6e');
    }
    if (!diff('hc-gull')) {
      ctx.fillStyle = '#f8f5ec';
      ctx.beginPath(); ctx.ellipse(492, 290, 13, 8, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(481, 281, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e89d34';
      ctx.beginPath(); ctx.moveTo(475, 281); ctx.lineTo(467, 283); ctx.lineTo(475, 285); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6b788a';
      ctx.beginPath(); ctx.ellipse(495, 290, 9, 4.5, -0.15, 0, Math.PI * 2); ctx.fill();
    }

    // Warm cobblestone terrace floor
    fillBackdrop(ctx, 0, 348, 600, 132, [[0, '#6e5c4a'], [1, '#3d3025']], 'stone', 0.42);

    // Chalkboard A-frame Café Menu (hc-menu)
    drawContactShadow(ctx, 96, 428, 36, 7, 0.38);
    drawShadedPanel(ctx, 64, 344, 64, 82, 4, '#7d5434', '#472c18');
    drawShadedPanel(ctx, 71, 352, 50, 66, 2, '#2a3330', '#1a211f', '#b89658', 0.9);
    ctx.fillStyle = '#f2ead8'; ctx.font = '700 8px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('CAFE', 96, 368);
    ctx.fillStyle = '#f0c46c'; ctx.font = '700 10px Georgia, serif';
    ctx.fillText(diff('hc-menu') ? 'TART' : 'TEA', 96, 388);
    ctx.fillStyle = 'rgba(242,234,216,0.7)'; ctx.font = '700 7.5px Georgia, serif';
    ctx.fillText('4.50', 96, 405);

    // Foreground Marble Bistro Table with Candle, Espresso & Pastry (hc-cup, hc-croissant)
    drawContactShadow(ctx, 302, 466, 136, 14, 0.45);
    drawShadedPanel(ctx, 290, 412, 24, 54, 4, '#443d38', '#221d1a');
    const tg = ctx.createRadialGradient(294, 376, 10, 302, 386, 142);
    tg.addColorStop(0, '#faf3e4'); tg.addColorStop(0.7, '#dfd2bc'); tg.addColorStop(1, '#a8977e');
    ctx.beginPath(); ctx.ellipse(302, 392, 136, 34, 0, 0, Math.PI * 2);
    ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = '#6b563c'; ctx.lineWidth = 2; ctx.stroke();

    // Espresso cup (hc-cup)
    drawPorcelainCup(ctx, 258, 386, '#a63830', !diff('hc-cup'));

    // Glowing tabletop glass candle
    drawGlowHalo(ctx, 302, 366, 42, 'rgba(255, 214, 130, 0.45)');
    drawShadedPanel(ctx, 295, 364, 14, 18, 3, 'rgba(255, 232, 178, 0.7)', 'rgba(220, 148, 66, 0.45)', SOFT_INK, 0.8);
    ctx.fillStyle = '#fff3b8'; ctx.beginPath(); ctx.ellipse(302, 362, 2.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();

    // Pastry plate: golden croissant vs glazed berry tart (hc-croissant)
    ctx.fillStyle = '#f6efe0';
    ctx.beginPath(); ctx.ellipse(344, 388, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
    if (diff('hc-croissant')) {
      // Berry tart
      ctx.fillStyle = '#d49a4c'; ctx.beginPath(); ctx.ellipse(344, 385, 13, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a8283c'; ctx.beginPath(); ctx.ellipse(344, 383, 10, 4.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2c8d4'; ctx.beginPath(); ctx.arc(344, 382, 2.2, 0, Math.PI * 2); ctx.fill();
    } else {
      // Flaky golden croissant
      ctx.fillStyle = '#d98a36';
      ctx.beginPath(); ctx.ellipse(344, 384, 15, 7, -0.15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#854a18'; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(336, 380); ctx.lineTo(339, 389); ctx.moveTo(347, 379); ctx.lineTo(350, 388); ctx.stroke();
    }

    // Potted olive tree on right foreground
    drawLushPlant(ctx, 548, 434, 1.05, '#a85a38', '#f2d988');

    drawPlateFinish(ctx, 600, 480);
  },
};
