// Plate I: Sunlit Conservatory Pavilion (APPRENTICE · 8 differences, vaulted glasshouse + organic canopies).

import { drawGothicArchFrame, drawOrganicCanopy, drawPerspectiveTable } from '../architecture.js';
import {
  drawBrassClock,
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawLushPlant,
  drawPlateFinish,
  drawPotionBottle,
  drawShadedPanel,
  drawSleepingCat,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const botanistGreenhouse = {
  id: 'botanist-greenhouse',
  plateCode: 'PLATE I',
  title: 'Sunlit Conservatory Pavilion',
  subtitle: 'Morning Glasshouse · Wisteria Canopy',
  tier: 'apprentice',
  baseTimeSec: 150,
  differences: [
    { id: 'gh-clock', x: 300, y: 118, r: 26, type: 'time', label: 'Conservatory clock reads 10:10 instead of 2:45', regionHint: 'central glass roof beam' },
    { id: 'gh-butterfly', x: 404, y: 274, r: 24, type: 'stowaway', label: 'Monarch butterfly vanished from fern leaf', regionHint: 'right potted fern on potting bench' },
    { id: 'gh-vase', x: 266, y: 298, r: 24, type: 'hue', label: 'Ceramic lavender vase glazed crimson instead of cobalt', regionHint: 'center of oak potting bench' },
    { id: 'gh-can', x: 146, y: 296, r: 28, hitBox: [110, 266, 184, 326], type: 'craft', label: 'Brass watering can spout turned left', regionHint: 'left side of perspective bench' },
    { id: 'gh-cat', x: 492, y: 404, r: 28, hitBox: [454, 372, 532, 434], type: 'craft', label: 'Ginger conservatory cat facing the opposite side', regionHint: 'wooden garden stool on lower right' },
    { id: 'gh-cloche', x: 336, y: 294, r: 24, type: 'hue', label: 'Bell-jar orchid bloom shifted to sapphire blue', regionHint: 'glass cloche beside central vase' },
    { id: 'gh-lantern', x: 220, y: 98, r: 22, type: 'omission', label: 'Left brass conservatory pendant lamp dark', regionHint: 'hanging glass lantern upper center-left' },
    { id: 'gh-poster', x: 74, y: 206, r: 24, type: 'hue', label: 'Pressed botanical leaf colored amber instead of emerald', regionHint: 'framed botanical specimen on left wall' },
  ],

  render(ctx, diff) {
    fillBackdrop(ctx, 0, 0, 600, 326, [[0, '#78b8cc'], [0.45, '#c2e0d4'], [1, '#f4ebd0']]);
    // Distant misty arboretum hills & painterly cypress trees
    const hill = (pts, col) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 326);
      pts.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.lineTo(600, 326); ctx.closePath(); ctx.fill();
    };
    hill([[0, 232], [120, 190], [250, 218], [390, 178], [520, 206], [600, 188]], 'rgba(84, 132, 114, 0.44)');
    hill([[0, 262], [140, 228], [295, 250], [455, 216], [600, 246]], 'rgba(58, 106, 80, 0.65)');
    drawOrganicCanopy(ctx, 84, 52, 92, 44, '#1f4a30', '#397a49', '#6eb86c', '#b48ce0', 1104);
    drawOrganicCanopy(ctx, 518, 48, 96, 44, '#1f4a30', '#397a49', '#6eb86c', '#f2a8c2', 1105);

    // Vaulted Victorian iron conservatory ribs & converging mullions
    ctx.strokeStyle = 'rgba(38, 62, 50, 0.68)'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(300, 268, 256, Math.PI, 0); ctx.stroke();
    ctx.lineWidth = 1.6;
    for (const x of [98, 200, 300, 400, 502]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 300); ctx.stroke(); }
    for (const y of [76, 174]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke(); }

    // Diagonal golden volumetric morning sunbeams
    drawLightBeam(ctx, 135, 0, 265, 445, 92, 196, 'rgba(255, 244, 196, 0.30)', 1101);
    drawLightBeam(ctx, 395, 0, 520, 425, 74, 152, 'rgba(255, 238, 186, 0.24)', 1102);

    // Warm brick garden dado wall & converging 1-point perspective checkerboard limestone floor
    fillBackdrop(ctx, 0, 276, 600, 58, [[0, '#a35d42'], [1, '#753b26']], 'stone', 0.35);
    drawShadedPanel(ctx, 0, 272, 600, 7, 0, '#e5d4ba', '#b9a384');
    fillBackdrop(ctx, 0, 334, 600, 146, [[0, '#d8c2a0'], [1, '#9c7c58']], 'plaster', 0.38);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 334, 600, 146); ctx.clip();
    for (let r = 0; r < 5; r++) {
      const y1 = 334 + r * 30; const y2 = y1 + 30;
      const s1 = 1 + r * 0.14; const s2 = 1 + (r + 1) * 0.14;
      for (let c = -5; c <= 5; c++) {
        if ((r + c + 10) % 2 === 0) {
          ctx.fillStyle = 'rgba(132, 76, 46, 0.28)';
          ctx.beginPath();
          ctx.moveTo(300 + c * 52 * s1, y1); ctx.lineTo(300 + (c + 1) * 52 * s1, y1);
          ctx.lineTo(300 + (c + 1) * 52 * s2, y2); ctx.lineTo(300 + c * 52 * s2, y2); ctx.closePath(); ctx.fill();
        }
      }
    }
    ctx.restore();

    // Hanging botanical baskets & warm glowing brass pendants (gh-lantern)
    for (const [hx, hy, bl] of [[150, 158, '#e8785e'], [452, 154, '#f2b84b']]) {
      ctx.strokeStyle = 'rgba(54, 38, 26, 0.65)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(hx, 0); ctx.lineTo(hx, hy - 22); ctx.stroke();
      drawLushPlant(ctx, hx, hy + 8, 0.85, '#9d5834', bl);
    }
    for (const [px, isLeft] of [[220, true], [380, false]]) {
      const lit = !(isLeft && diff('gh-lantern'));
      ctx.strokeStyle = '#3b2b1e'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 86); ctx.stroke();
      if (lit) drawGlowHalo(ctx, px, 98, 46, 'rgba(255, 224, 148, 0.52)', 'rgba(255, 185, 92, 0.16)');
      drawShadedPanel(ctx, px - 8, 86, 16, 19, 6, lit ? '#fff4cf' : '#6c6862', lit ? '#e8b658' : '#3d3a36');
    }

    // Central brass conservatory clock (gh-clock)
    drawBrassClock(ctx, 300, 118, 24, diff('gh-clock') ? 305 : 82, diff('gh-clock') ? 60 : 270);

    // Framed pressed-botanical print on left (gh-poster)
    drawShadedPanel(ctx, 48, 170, 52, 72, 3, '#f6ebd4', '#d8c5a2', '#5c3c24', 2);
    const leafCol = diff('gh-poster') ? '#c97828' : '#3f854d';
    ctx.strokeStyle = leafCol; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(74, 228); ctx.quadraticCurveTo(73, 202, 75, 184); ctx.stroke();
    for (const [lx, ly, rot] of [[65, 210, -0.6], [83, 206, 0.6], [66, 194, -0.5], [82, 192, 0.5]]) {
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(rot);
      ctx.fillStyle = leafCol; ctx.beginPath(); ctx.ellipse(0, 0, 4.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    // 3D Trapezoidal Perspective Oak Potting Table
    drawPerspectiveTable(ctx, 272, 314, 338, 392, 86, '#9c6e44', '#5c3a20');

    // Brass watering can (gh-can)
    const dir = diff('gh-can') ? -1 : 1;
    drawContactShadow(ctx, 146, 326, 22, 5, 0.35);
    ctx.strokeStyle = '#d4a348'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(146 + dir * 13, 306); ctx.lineTo(146 + dir * 32, 288); ctx.stroke();
    ctx.beginPath(); ctx.arc(146 - dir * 14, 300, 9, 0, Math.PI * 2); ctx.lineWidth = 2.4; ctx.stroke();
    drawShadedPanel(ctx, 130, 286, 32, 36, 5, '#efd07d', '#9e7024');
    ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.ellipse(146 + dir * 34, 286, 5, 7, dir * 0.6, 0, Math.PI * 2); ctx.fill();

    // Small herb pot & Striped Ceramic Lavender Vase (gh-vase)
    drawLushPlant(ctx, 206, 324, 0.62, '#b85c38');
    drawContactShadow(ctx, 266, 324, 18, 4.5, 0.35);
    drawShadedPanel(ctx, 248, 282, 36, 42, 7, diff('gh-vase') ? '#e36a64' : '#6694cc', diff('gh-vase') ? '#b83c3c' : '#356099');
    ctx.fillStyle = 'rgba(255, 248, 232, 0.82)';
    for (const sy of [292, 304, 315]) ctx.fillRect(250, sy, 32, 4);
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = '#3b6e44'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(266 + i * 3, 282); ctx.lineTo(266 + i * 6, 250 + Math.abs(i) * 4); ctx.stroke();
      ctx.fillStyle = '#8d68b8'; ctx.beginPath(); ctx.ellipse(266 + i * 6, 246 + Math.abs(i) * 4, 3.5, 6, i * 0.12, 0, Math.PI * 2); ctx.fill();
    }

    // Glass Bell-Jar Cloche with Specimen Orchid (gh-cloche)
    drawContactShadow(ctx, 336, 324, 16, 4, 0.34);
    drawShadedPanel(ctx, 319, 317, 34, 7, 2, '#734b2e', '#402514');
    ctx.strokeStyle = '#3c7046'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(336, 317); ctx.lineTo(336, 286); ctx.stroke();
    ctx.fillStyle = diff('gh-cloche') ? '#3d7be0' : '#f2c344'; ctx.beginPath(); ctx.arc(336, 282, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff9df'; ctx.beginPath(); ctx.arc(336, 282, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(225, 246, 255, 0.24)';
    ctx.beginPath(); ctx.arc(336, 288, 15, Math.PI, 0); ctx.lineTo(351, 317); ctx.lineTo(321, 317); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)'; ctx.lineWidth = 1.1; ctx.stroke();

    // Lush Fern & Perched Monarch Butterfly (gh-butterfly)
    drawLushPlant(ctx, 392, 324, 0.96, '#2f5d54');
    if (!diff('gh-butterfly')) {
      ctx.save(); ctx.translate(406, 274);
      ctx.fillStyle = '#f2822e';
      ctx.beginPath(); ctx.ellipse(-5, -3, 7, 4.5, -0.45, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5, -3, 7, 4.5, 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#241810'; ctx.fillRect(-1.2, -7, 2.4, 12);
      ctx.restore();
    }

    // Tabletop foreground seed tin & glass misting bottles
    drawShadedPanel(ctx, 198, 356, 54, 28, 4, '#efe4cc', '#c7b592');
    ctx.fillStyle = '#3b2b1e'; ctx.font = '700 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('SEEDS', 225, 374);
    drawPotionBottle(ctx, 296, 386, 18, 30, '#4ea67e', null, 'tall', true);
    drawPotionBottle(ctx, 328, 386, 16, 26, '#d99b3c', null, 'round', true);

    // Sleeping Ginger Cat on Stool (gh-cat) & Foreground Potted Citrus
    drawContactShadow(ctx, 492, 444, 36, 7, 0.34);
    for (const sx of [464, 512]) drawShadedPanel(ctx, sx, 408, 8, 38, 2, '#7d5334', '#472b18');
    drawShadedPanel(ctx, 454, 400, 76, 10, 3, '#9d6d46', '#613c22');
    drawSleepingCat(ctx, 492, 402, '#df843a', '#f7d5a8', !diff('gh-cat'), false);
    drawLushPlant(ctx, 56, 456, 0.96, '#b85c38', '#f59c38');

    drawGothicArchFrame(ctx, '#284a3c', '#12241c', true);
    drawPlateFinish(ctx, 600, 480);
  },
};
