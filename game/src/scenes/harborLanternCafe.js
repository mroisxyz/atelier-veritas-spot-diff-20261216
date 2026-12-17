// Plate III: Twilight Harbor Lantern Terrace (STANDARD · 10 differences, rippled sunset reflections & bougainvillea).

import { drawOrganicCanopy, drawRippledWater } from '../architecture.js';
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
  title: 'Twilight Harbor Lantern Terrace',
  subtitle: 'Amber Dusk · Shimmering Quay',
  tier: 'standard',
  baseTimeSec: 160,
  differences: [
    { id: 'hc-lantern', x: 356, y: 118, r: 24, type: 'omission', label: 'Warm festoon lantern dark along terrace wire', regionHint: 'fourth lantern from left above bay' },
    { id: 'hc-sail', x: 184, y: 204, r: 28, hitBox: [148, 174, 224, 240], type: 'hue', label: 'Sloop mainsail tinted saffron instead of ivory', regionHint: 'sailboat crossing calm dusk bay' },
    { id: 'hc-beam', x: 518, y: 176, r: 28, hitBox: [468, 146, 574, 204], type: 'craft', label: 'Headland lighthouse beam sweeping left instead of right', regionHint: 'distant rocky headland lighthouse' },
    { id: 'hc-buoy', x: 396, y: 256, r: 22, type: 'omission', label: 'Channel bell buoy absent from bay waters', regionHint: 'open twilight water right of center' },
    { id: 'hc-gull', x: 486, y: 286, r: 24, type: 'stowaway', label: 'Harbor gull perched on stone balustrade gone', regionHint: 'stone railing on right side' },
    { id: 'hc-menu', x: 96, y: 382, r: 28, hitBox: [64, 344, 130, 424], type: 'glyph', label: 'Chalkboard special reads TART instead of TEA', regionHint: 'wooden A-frame menu board on left' },
    { id: 'hc-cup', x: 258, y: 374, r: 24, type: 'craft', label: 'Espresso cup missing rising steam wisps', regionHint: 'marble café table center-left' },
    { id: 'hc-croissant', x: 344, y: 384, r: 24, type: 'craft', label: 'Flaky croissant replaced by glazed berry tart', regionHint: 'porcelain plate on marble café table' },
    { id: 'hc-moon', x: 118, y: 72, r: 22, type: 'omission', label: 'Slender dusk crescent moon missing above awning', regionHint: 'upper-left indigo twilight sky' },
    { id: 'hc-candle', x: 302, y: 368, r: 22, type: 'omission', label: 'Tabletop glass votive candle unlit', regionHint: 'center of marble bistro table' },
  ],

  render(ctx, diff) {
    fillBackdrop(ctx, 0, 0, 600, 238, [[0, '#1a2448'], [0.42, '#4a456e'], [0.74, '#ba665a'], [1, '#f5bc72']]);
    drawGlowHalo(ctx, 270, 232, 168, 'rgba(255, 206, 130, 0.45)', 'rgba(242, 128, 86, 0.16)');
    if (!diff('hc-moon')) {
      drawGlowHalo(ctx, 118, 72, 22, 'rgba(255, 240, 188, 0.45)');
      ctx.fillStyle = '#fff2c2'; ctx.beginPath(); ctx.arc(118, 72, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#25325c'; ctx.beginPath(); ctx.arc(123, 69, 8.5, 0, Math.PI * 2); ctx.fill();
    }

    // Distant twilight headland & striped lighthouse (hc-beam)
    ctx.fillStyle = '#222b44';
    ctx.beginPath(); ctx.moveTo(404, 238); ctx.quadraticCurveTo(476, 196, 540, 204); ctx.lineTo(600, 212); ctx.lineTo(600, 238); ctx.closePath(); ctx.fill();
    if (diff('hc-beam')) drawLightBeam(ctx, 514, 164, 418, 146, 8, 56, 'rgba(255, 240, 174, 0.46)');
    else drawLightBeam(ctx, 518, 164, 598, 142, 8, 56, 'rgba(255, 240, 174, 0.46)');
    drawShadedPanel(ctx, 508, 166, 16, 42, 2, '#f2eadc', '#b3a796');
    ctx.fillStyle = '#c4453a'; ctx.fillRect(509, 178, 14, 9); ctx.fillRect(509, 195, 14, 8);
    drawGlowHalo(ctx, 516, 164, 20, 'rgba(255, 236, 156, 0.72)');

    // Shimmering rippled bay water with sunset light column
    drawRippledWater(ctx, 0, 236, 600, 112, [[0, '#2e4a73'], [0.5, '#1e365a'], [1, '#142440']], 270, 'rgba(255, 202, 126, 0.34)', 3301);

    // Sailing sloop (hc-sail) & channel buoy (hc-buoy)
    ctx.fillStyle = 'rgba(10, 18, 34, 0.42)'; ctx.beginPath(); ctx.ellipse(184, 246, 36, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2eadc';
    ctx.beginPath(); ctx.moveTo(152, 234); ctx.lineTo(216, 234); ctx.lineTo(206, 244); ctx.lineTo(160, 244); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a83c34'; ctx.fillRect(157, 239, 53, 2.5);
    ctx.strokeStyle = '#5c3c24'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(182, 234); ctx.lineTo(182, 176); ctx.stroke();
    ctx.fillStyle = diff('hc-sail') ? '#f0b84a' : '#fff8eb';
    ctx.beginPath(); ctx.moveTo(182, 178); ctx.lineTo(212, 228); ctx.lineTo(182, 228); ctx.closePath(); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
    ctx.fillStyle = 'rgba(255, 244, 224, 0.72)';
    ctx.beginPath(); ctx.moveTo(180, 186); ctx.lineTo(160, 228); ctx.lineTo(180, 228); ctx.closePath(); ctx.fill();
    if (!diff('hc-buoy')) {
      ctx.fillStyle = '#d4483c'; ctx.beginPath(); ctx.moveTo(396, 242); ctx.lineTo(405, 260); ctx.lineTo(387, 260); ctx.closePath(); ctx.fill();
      drawGlowHalo(ctx, 396, 242, 14, 'rgba(255, 190, 100, 0.62)');
    }

    // Striped awning + Organic overhanging coastal bougainvillea canopies
    for (let i = 0; i < 12; i++) {
      const x = i * 50;
      ctx.fillStyle = i % 2 === 0 ? '#9e302b' : '#eee0c8';
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 50, 0); ctx.lineTo(x + 50, 34); ctx.quadraticCurveTo(x + 25, 45, x, 34); ctx.closePath(); ctx.fill();
    }
    drawOrganicCanopy(ctx, 22, 34, 62, 36, '#1f4a30', '#367546', '#5aa666', '#e04868', 3304);
    drawOrganicCanopy(ctx, 576, 36, 66, 38, '#1f4a30', '#367546', '#5aa666', '#e04868', 3305);

    // Warm festoon string lanterns (hc-lantern)
    ctx.strokeStyle = 'rgba(28, 22, 18, 0.72)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 68); ctx.quadraticCurveTo(300, 146, 600, 68); ctx.stroke();
    [[96, 98], [182, 114], [268, 121], [356, 118], [444, 104], [526, 86]].forEach(([lx, ly], idx) => {
      const lit = !(idx === 3 && diff('hc-lantern'));
      if (lit) drawGlowHalo(ctx, lx, ly + 8, 44, 'rgba(255, 200, 106, 0.54)', 'rgba(255, 130, 56, 0.16)');
      ctx.beginPath(); ctx.ellipse(lx, ly + 8, 9, 11, 0, 0, Math.PI * 2);
      ctx.fillStyle = lit ? '#ffcb6b' : '#4a434a'; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
    });

    // Limestone balustrade & perched gull (hc-gull)
    drawShadedPanel(ctx, 0, 300, 600, 12, 2, '#ede0c8', '#b8a586');
    for (let x = 22; x < 600; x += 36) drawShadedPanel(ctx, x, 312, 14, 38, 3, '#ded0b6', '#9e8c6e');
    if (!diff('hc-gull')) {
      ctx.fillStyle = '#f8f5ec'; ctx.beginPath(); ctx.ellipse(486, 290, 13, 8, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(475, 281, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e89d34'; ctx.beginPath(); ctx.moveTo(469, 281); ctx.lineTo(461, 283); ctx.lineTo(469, 285); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6b788a'; ctx.beginPath(); ctx.ellipse(489, 290, 9, 4.5, -0.15, 0, Math.PI * 2); ctx.fill();
    }

    // Cobblestone terrace floor + Chalkboard menu (hc-menu)
    fillBackdrop(ctx, 0, 348, 600, 132, [[0, '#6e5c4a'], [1, '#3b2e22']], 'stone', 0.44);
    drawContactShadow(ctx, 96, 428, 36, 7, 0.38);
    drawShadedPanel(ctx, 64, 344, 64, 82, 4, '#7d5434', '#472c18');
    drawShadedPanel(ctx, 71, 352, 50, 66, 2, '#2a3330', '#1a211f', '#b89658', 0.9);
    ctx.fillStyle = '#f2ead8'; ctx.font = '700 8px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('CAFE', 96, 368);
    ctx.fillStyle = '#f0c46c'; ctx.font = '700 10px Georgia, serif'; ctx.fillText(diff('hc-menu') ? 'TART' : 'TEA', 96, 388);
    ctx.fillStyle = 'rgba(242,234,216,0.7)'; ctx.font = '700 7.5px Georgia, serif'; ctx.fillText('4.50', 96, 405);

    // Foreground Marble Bistro Table (hc-cup, hc-candle, hc-croissant)
    drawContactShadow(ctx, 302, 466, 136, 14, 0.45);
    drawShadedPanel(ctx, 290, 412, 24, 54, 4, '#443d38', '#221d1a');
    const tg = ctx.createRadialGradient(294, 376, 10, 302, 386, 142);
    tg.addColorStop(0, '#faf3e4'); tg.addColorStop(0.7, '#dfd2bc'); tg.addColorStop(1, '#a8977e');
    ctx.beginPath(); ctx.ellipse(302, 392, 136, 34, 0, 0, Math.PI * 2); ctx.fillStyle = tg; ctx.fill();
    ctx.strokeStyle = '#6b563c'; ctx.lineWidth = 2; ctx.stroke();

    drawPorcelainCup(ctx, 258, 386, '#a63830', !diff('hc-cup'));
    const vLit = !diff('hc-candle');
    if (vLit) drawGlowHalo(ctx, 302, 366, 44, 'rgba(255, 214, 130, 0.50)');
    drawShadedPanel(ctx, 295, 364, 14, 18, 3, vLit ? 'rgba(255,232,178,0.75)' : 'rgba(130,130,136,0.5)', vLit ? 'rgba(220,148,66,0.45)' : 'rgba(70,70,76,0.45)');
    if (vLit) { ctx.fillStyle = '#fff3b8'; ctx.beginPath(); ctx.ellipse(302, 360, 2.8, 5, 0, 0, Math.PI * 2); ctx.fill(); }

    ctx.fillStyle = '#f6efe0'; ctx.beginPath(); ctx.ellipse(344, 388, 22, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
    if (diff('hc-croissant')) {
      ctx.fillStyle = '#d49a4c'; ctx.beginPath(); ctx.ellipse(344, 385, 13, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a8283c'; ctx.beginPath(); ctx.ellipse(344, 383, 10, 4.8, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#d98a36'; ctx.beginPath(); ctx.ellipse(344, 384, 15, 7, -0.15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#854a18'; ctx.lineWidth = 1.1; ctx.stroke();
    }
    drawLushPlant(ctx, 548, 434, 1.05, '#a85a38', '#f2d988');
    drawPlateFinish(ctx, 600, 480);
  },
};
