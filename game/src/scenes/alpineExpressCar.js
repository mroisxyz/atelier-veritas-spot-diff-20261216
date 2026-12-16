// Plate IV: The Alpine Express Salon Car (HARD · 9 subtle painterly differences).

import {
  drawBrassClock,
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawPlateFinish,
  drawPorcelainCup,
  drawShadedPanel,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const alpineExpressCar = {
  id: 'alpine-express-car',
  plateCode: 'PLATE IV',
  title: 'The Alpine Express Salon Car',
  subtitle: 'Velvet Pullman · Snowy Viaduct',
  tier: 'hard',
  baseTimeSec: 165,
  differences: [
    { id: 'ae-hatbox', x: 146, y: 66, r: 26, hitBox: [108, 42, 184, 90], type: 'hue', label: 'Striped hatbox dyed navy instead of burgundy', regionHint: 'brass luggage rack upper left' },
    { id: 'ae-clock', x: 544, y: 122, r: 24, type: 'time', label: 'Pullman brass clock shifted from 3:00 to 8:20', regionHint: 'mahogany wall panel upper right' },
    { id: 'ae-train', x: 246, y: 202, r: 26, hitBox: [212, 184, 282, 224], type: 'craft', label: 'Distant mountain locomotive missing smoke plume', regionHint: 'arched stone viaduct outside window' },
    { id: 'ae-pine', x: 408, y: 264, r: 24, type: 'omission', label: 'Snowy alpine pine absent on right slope', regionHint: 'snowy bank outside panoramic window' },
    { id: 'ae-map', x: 56, y: 156, r: 26, hitBox: [28, 122, 84, 192], type: 'craft', label: 'Alpine railway route chart drawn in reverse', regionHint: 'framed brass route map left wall' },
    { id: 'ae-sign', x: 300, y: 102, r: 26, hitBox: [256, 86, 344, 118], type: 'glyph', label: 'Brass carriage plaque reads CAR 14 instead of CAR 06', regionHint: 'centered above panoramic window' },
    { id: 'ae-sconce', x: 544, y: 218, r: 24, type: 'omission', label: 'Right brass wall sconce lamp unlit', regionHint: 'mahogany pillar beside right curtain' },
    { id: 'ae-samovar', x: 300, y: 368, r: 28, hitBox: [268, 336, 332, 412], type: 'hue', label: 'Silver samovar band gilded gold instead of crimson', regionHint: 'center of linen dining table' },
    { id: 'ae-lamp', x: 416, y: 366, r: 26, type: 'craft', label: 'Pleated table lamp shade missing fringe tassels', regionHint: 'right side of white linen table' },
  ],

  render(ctx, diff) {
    // Varnished mahogany Pullman salon car interior
    fillBackdrop(ctx, 0, 0, 600, 348, [
      [0, '#3a1d14'],
      [0.45, '#592d1e'],
      [1, '#2b140d'],
    ], 'mahogany', 0.45);

    // Upper brass luggage rack & vintage travel cases (ae-hatbox)
    drawShadedPanel(ctx, 84, 82, 432, 8, 3, '#e8c474', '#8c6222');
    for (const rx of [120, 300, 480]) drawShadedPanel(ctx, rx, 70, 6, 14, 2, '#d6aa55', '#78521c');
    // Hatbox (ae-hatbox)
    const hbCol = diff('ae-hatbox') ? '#28456e' : '#9e2e36';
    const hbHi = diff('ae-hatbox') ? '#496fa3' : '#cf4c54';
    drawShadedPanel(ctx, 112, 46, 68, 36, 4, hbHi, hbCol);
    ctx.fillStyle = 'rgba(246, 232, 204, 0.78)';
    for (const sx of [122, 142, 162]) ctx.fillRect(sx, 47, 6, 34);
    drawShadedPanel(ctx, 108, 40, 76, 9, 3, hbHi, hbCol);
    // Leather valise
    drawShadedPanel(ctx, 212, 48, 86, 34, 4, '#8a5534', '#4d2b18');
    ctx.fillStyle = '#e0ba68'; ctx.fillRect(232, 48, 5, 34); ctx.fillRect(274, 48, 5, 34);
    // Brass CAR plaque (ae-sign)
    drawShadedPanel(ctx, 260, 92, 80, 20, 3, '#e8c474', '#9e7024', SOFT_INK, 0.9);
    ctx.fillStyle = '#26140c'; ctx.font = '900 11.5px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(diff('ae-sign') ? 'CAR 14' : 'CAR 06', 300, 106);

    // Panoramic frosted window framing sunlit Alpine peaks & viaduct (ae-train, ae-pine)
    ctx.save();
    ctx.beginPath();
    ctx.rect(108, 120, 384, 174);
    ctx.clip();
    fillBackdrop(ctx, 108, 120, 384, 174, [[0, '#5a8bbd'], [0.55, '#b6d5eb'], [1, '#f4f0e6']]);
    // Distant snow-capped Alpine mountains
    const peak = (pts, col) => {
      ctx.fillStyle = col; ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath(); ctx.fill();
    };
    peak([[108, 250], [188, 152], [274, 250]], '#8ca7c4');
    peak([[188, 152], [220, 192], [188, 184], [164, 196]], '#ffffff');
    peak([[226, 250], [326, 134], [430, 250]], '#7391b5');
    peak([[326, 134], [364, 182], [326, 174], [292, 186]], '#fffdf8');
    peak([[370, 250], [452, 162], [492, 220], [492, 250]], '#8da8c4');
    peak([[452, 162], [472, 188], [452, 182], [432, 190]], '#ffffff');
    // Arched stone railway viaduct
    drawShadedPanel(ctx, 148, 214, 240, 14, 1, '#c9bda8', '#8d806c');
    for (let x = 162; x < 370; x += 48) {
      drawShadedPanel(ctx, x, 228, 16, 46, 1, '#b8ab96', '#7a6e5c');
    }
    // Distant steam train crossing viaduct (ae-train)
    drawShadedPanel(ctx, 226, 202, 22, 12, 2, '#9e302c', '#5e1a18');
    drawShadedPanel(ctx, 250, 204, 30, 10, 2, '#3a5473', '#203247');
    ctx.fillStyle = '#241b18'; ctx.fillRect(229, 196, 5, 7);
    if (!diff('ae-train')) {
      ctx.fillStyle = 'rgba(255, 252, 246, 0.85)';
      for (const [cx, cy, cr] of [[235, 190, 5.5], [244, 184, 7], [257, 180, 8], [272, 178, 6.5]]) {
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Foreground snowy ridge & alpine pines (ae-pine)
    ctx.fillStyle = '#f2f4f8';
    ctx.beginPath(); ctx.moveTo(108, 294); ctx.quadraticCurveTo(220, 248, 340, 268); ctx.quadraticCurveTo(430, 252, 492, 274); ctx.lineTo(492, 294); ctx.closePath(); ctx.fill();
    const drawPine = (px, py, s) => {
      ctx.fillStyle = '#244d3c';
      ctx.beginPath(); ctx.moveTo(px, py - 32 * s); ctx.lineTo(px + 13 * s, py); ctx.lineTo(px - 13 * s, py); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eef5f8';
      ctx.beginPath(); ctx.moveTo(px, py - 32 * s); ctx.lineTo(px + 6 * s, py - 18 * s); ctx.lineTo(px - 6 * s, py - 18 * s); ctx.closePath(); ctx.fill();
    };
    drawPine(154, 286, 1.0);
    drawPine(184, 280, 0.78);
    if (!diff('ae-pine')) drawPine(408, 282, 0.96);
    drawPine(446, 286, 0.82);
    // Crisp window daylight reflection beam
    drawLightBeam(ctx, 260, 120, 310, 294, 110, 180, 'rgba(255, 250, 232, 0.14)');
    ctx.restore();

    // Ornate window molding & draped crimson velvet curtains
    ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 3.2; ctx.strokeRect(108, 120, 384, 174);
    for (const [cx, side] of [[104, 1], [496, -1]]) {
      const cg = ctx.createLinearGradient(cx, 120, cx + side * 44, 296);
      cg.addColorStop(0, '#8f242c'); cg.addColorStop(0.5, '#68161d'); cg.addColorStop(1, '#3d0c10');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(cx, 118); ctx.lineTo(cx + side * 46, 118);
      ctx.quadraticCurveTo(cx + side * 26, 210, cx + side * 12, 296);
      ctx.lineTo(cx, 296); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#e5bd64'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, 224); ctx.lineTo(cx + side * 22, 224); ctx.stroke();
    }

    // Left railway route map (ae-map) & right brass clock + wall sconce (ae-clock, ae-sconce)
    drawShadedPanel(ctx, 30, 124, 52, 66, 3, '#f2e6cb', '#cbb892', '#c89b44', 1.8);
    ctx.strokeStyle = '#9c362c'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    if (diff('ae-map')) {
      ctx.moveTo(72, 138); ctx.quadraticCurveTo(50, 158, 40, 178);
    } else {
      ctx.moveTo(40, 138); ctx.quadraticCurveTo(60, 158, 72, 178);
    }
    ctx.stroke();
    ctx.fillStyle = '#332214';
    ctx.beginPath(); ctx.arc(40, 138, 2.5, 0, Math.PI * 2); ctx.arc(72, 178, 2.5, 0, Math.PI * 2); ctx.fill();

    drawBrassClock(ctx, 544, 122, 20, diff('ae-clock') ? 245 : 90, diff('ae-clock') ? 120 : 0);

    // Wall sconce (ae-sconce)
    drawShadedPanel(ctx, 538, 222, 12, 22, 3, '#e5bd64', '#8a6020');
    const sconceLit = !diff('ae-sconce');
    if (sconceLit) drawGlowHalo(ctx, 544, 212, 42, 'rgba(255, 220, 138, 0.52)', 'rgba(255, 160, 74, 0.16)');
    ctx.fillStyle = sconceLit ? '#fff4cf' : '#6c6866';
    ctx.beginPath(); ctx.arc(544, 212, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();

    // Plush burgundy velvet Pullman booths & crisp white linen dining table
    for (const bx of [22, 470]) {
      drawShadedPanel(ctx, bx, 300, 108, 176, 12, '#8a232c', '#471016', '#c89b44', 1.2);
    }
    drawContactShadow(ctx, 300, 444, 170, 18, 0.42);
    drawShadedPanel(ctx, 128, 366, 344, 114, 10, '#faf4e6', '#d8cab0', '#a38e70', 1.2);

    // Silver Russian Samovar center-table (ae-samovar)
    drawContactShadow(ctx, 300, 412, 30, 7, 0.34);
    drawShadedPanel(ctx, 276, 404, 48, 8, 3, '#e2e6ec', '#88929e');
    const smG = ctx.createLinearGradient(272, 342, 328, 404);
    smG.addColorStop(0, '#ffffff'); smG.addColorStop(0.5, '#cbd4df'); smG.addColorStop(1, '#687482');
    ctx.beginPath(); ctx.ellipse(300, 372, 24, 30, 0, 0, Math.PI * 2);
    ctx.fillStyle = smG; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1.0; ctx.stroke();
    // Samovar waist band (ae-samovar)
    ctx.fillStyle = diff('ae-samovar') ? '#e8bd54' : '#b83236';
    ctx.fillRect(277, 368, 46, 8);
    drawShadedPanel(ctx, 286, 336, 28, 8, 3, '#f0f4f8', '#8d98a6');

    // Steaming porcelain tea cup on left
    drawPorcelainCup(ctx, 206, 408, '#8f242c', true);

    // Pleated warm silk table lamp on right (ae-lamp)
    drawContactShadow(ctx, 416, 412, 22, 5, 0.32);
    drawGlowHalo(ctx, 416, 366, 54, 'rgba(255, 224, 146, 0.45)', 'rgba(255, 165, 76, 0.14)');
    drawShadedPanel(ctx, 408, 384, 16, 28, 3, '#e8c474', '#855c1d');
    const lg = ctx.createLinearGradient(392, 344, 440, 382);
    lg.addColorStop(0, '#fff2c4'); lg.addColorStop(1, '#d9a446');
    ctx.beginPath(); ctx.moveTo(400, 344); ctx.lineTo(432, 344); ctx.lineTo(444, 382); ctx.lineTo(388, 382); ctx.closePath();
    ctx.fillStyle = lg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    if (!diff('ae-lamp')) {
      ctx.fillStyle = '#c43e36';
      for (let fx = 392; fx <= 440; fx += 6) {
        ctx.beginPath(); ctx.arc(fx, 385, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }

    drawPlateFinish(ctx, 600, 480);
  },
};
