// Plate I: Sunlit Botanist's Conservatory (WARM-UP · 6 subtle painterly differences).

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
  rrect,
  SOFT_INK,
} from '../painter.js';

export const botanistGreenhouse = {
  id: 'botanist-greenhouse',
  plateCode: 'PLATE I',
  title: "Sunlit Botanist's Conservatory",
  subtitle: 'Morning Glasshouse · Golden Sunbeams',
  tier: 'warmup',
  baseTimeSec: 150,
  differences: [
    { id: 'gh-clock', x: 300, y: 124, r: 26, type: 'time', label: 'Conservatory clock reads 10:10 instead of 2:45', regionHint: 'central glass roof beam' },
    { id: 'gh-butterfly', x: 404, y: 274, r: 24, type: 'stowaway', label: 'Monarch butterfly vanished from fern leaf', regionHint: 'right potted fern on potting bench' },
    { id: 'gh-vase', x: 266, y: 298, r: 24, type: 'hue', label: 'Ceramic lavender vase glazed crimson instead of cobalt', regionHint: 'center of oak potting bench' },
    { id: 'gh-can', x: 132, y: 294, r: 28, hitBox: [96, 266, 170, 326], type: 'craft', label: 'Brass watering can spout turned left', regionHint: 'left end of potting bench' },
    { id: 'gh-cat', x: 472, y: 374, r: 28, hitBox: [436, 344, 512, 404], type: 'craft', label: 'Ginger conservatory cat facing the opposite side', regionHint: 'wooden stool on lower right' },
    { id: 'gh-cloche', x: 336, y: 294, r: 24, type: 'hue', label: 'Bell-jar orchid bloom shifted to sapphire blue', regionHint: 'glass cloche beside central vase' },
  ],

  render(ctx, diff) {
    // Luminous morning conservatory sky through glass panels
    fillBackdrop(ctx, 0, 0, 600, 330, [
      [0, '#8cc8d6'],
      [0.45, '#cbe5d8'],
      [1, '#f4ebd0'],
    ]);

    // Soft distant misty arboretum hills (3 atmospheric planes)
    const hill = (pts, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 330);
      for (const [x, y] of pts) ctx.lineTo(x, y);
      ctx.lineTo(600, 330);
      ctx.closePath();
      ctx.fill();
    };
    hill([[0, 238], [110, 198], [235, 224], [385, 186], [520, 212], [600, 194]], 'rgba(92, 138, 120, 0.42)');
    hill([[0, 268], [140, 232], [290, 255], [450, 222], [600, 250]], 'rgba(66, 112, 86, 0.62)');

    // Glasshouse iron arch & slender mullions
    ctx.strokeStyle = 'rgba(42, 68, 56, 0.62)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(300, 270, 250, Math.PI, 0);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    for (const x of [95, 200, 300, 400, 505]) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 305); ctx.stroke();
    }
    for (const y of [82, 178]) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
    }

    // Diagonal golden morning sunbeams with floating pollen motes
    drawLightBeam(ctx, 130, 0, 265, 440, 95, 195, 'rgba(255, 244, 196, 0.28)', 1101);
    drawLightBeam(ctx, 390, 0, 520, 420, 75, 150, 'rgba(255, 238, 186, 0.22)', 1102);

    // Warm brick garden dado wall & sunlit stone floor
    fillBackdrop(ctx, 0, 276, 600, 62, [[0, '#a35d42'], [1, '#7a3f2a']], 'stone', 0.32);
    drawShadedPanel(ctx, 0, 272, 600, 8, 0, '#e5d4ba', '#b9a384', SOFT_INK, 0.8);
    fillBackdrop(ctx, 0, 338, 600, 142, [[0, '#d8c2a0'], [1, '#a68864']], 'plaster', 0.42);
    // Subtle sunlit checkerboard floor stone perspective
    ctx.fillStyle = 'rgba(138, 86, 54, 0.22)';
    for (let r = 0; r < 4; r++) {
      const y = 338 + r * 36;
      for (let c = 0; c < 10; c++) {
        if ((r + c) % 2 === 0) ctx.fillRect(c * 60 + (r % 2) * 30 - 15, y, 58, 34);
      }
    }

    // Hanging botanical baskets & warm brass conservatory pendants
    for (const [hx, hy, hasBlooms] of [[152, 162, '#e8785e'], [452, 156, '#f2b84b']]) {
      ctx.strokeStyle = 'rgba(54, 38, 26, 0.65)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(hx, 0); ctx.lineTo(hx, hy - 22); ctx.stroke();
      drawLushPlant(ctx, hx, hy + 8, 0.85, '#9d5834', hasBlooms);
    }
    for (const px of [224, 376]) {
      ctx.strokeStyle = '#3b2b1e'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 90); ctx.stroke();
      drawGlowHalo(ctx, px, 102, 46, 'rgba(255, 224, 148, 0.48)', 'rgba(255, 185, 92, 0.16)');
      drawShadedPanel(ctx, px - 8, 90, 16, 18, 6, '#fff4cf', '#e8b658', SOFT_INK, 0.85);
    }

    // Central brass conservatory clock (gh-clock)
    drawBrassClock(ctx, 300, 124, 24, diff('gh-clock') ? 305 : 82, diff('gh-clock') ? 60 : 270);

    // Framed pressed-botanical print on left mullion
    drawShadedPanel(ctx, 38, 174, 54, 72, 3, '#f6ebd4', '#d8c5a2', '#5c3c24', 2.2);
    ctx.strokeStyle = '#3d6b44'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(65, 232); ctx.quadraticCurveTo(64, 206, 66, 190); ctx.stroke();
    for (const [lx, ly, rot] of [[57, 212, -0.6], [73, 208, 0.6], [58, 198, -0.5], [72, 196, 0.5]]) {
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(rot);
      ctx.fillStyle = '#4e8a54'; ctx.beginPath(); ctx.ellipse(0, 0, 4, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Warm oak potting workbench with lower shelf
    drawContactShadow(ctx, 250, 434, 195, 12, 0.34);
    for (const lx of [84, 396]) drawShadedPanel(ctx, lx, 330, 12, 102, 2, '#7d5232', '#472a16');
    drawShadedPanel(ctx, 70, 386, 352, 11, 2, '#7a5132', '#4c2e19');
    drawShadedPanel(ctx, 64, 322, 366, 15, 3, '#9a6a44', '#5c3920');

    // Benchtop props: brass watering can (gh-can)
    const dir = diff('gh-can') ? -1 : 1;
    drawContactShadow(ctx, 132, 322, 22, 5, 0.35);
    ctx.strokeStyle = '#d4a348'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(132 + dir * 13, 304); ctx.lineTo(132 + dir * 32, 286); ctx.stroke();
    ctx.beginPath(); ctx.arc(132 - dir * 14, 298, 9, 0, Math.PI * 2); ctx.lineWidth = 2.4; ctx.stroke();
    drawShadedPanel(ctx, 116, 284, 32, 36, 5, '#efd07d', '#9e7024', SOFT_INK, 1.0);
    ctx.fillStyle = '#e5bd64';
    ctx.beginPath(); ctx.ellipse(132 + dir * 34, 284, 5, 7, dir * 0.6, 0, Math.PI * 2); ctx.fill();

    // Small herb pot
    drawLushPlant(ctx, 198, 322, 0.62, '#b85c38');

    // Striped Ceramic Lavender Vase (gh-vase)
    drawContactShadow(ctx, 266, 322, 18, 4.5, 0.35);
    const vaseCol = diff('gh-vase') ? '#b83c3c' : '#356099';
    const vaseHi = diff('gh-vase') ? '#e36a64' : '#6694cc';
    drawShadedPanel(ctx, 248, 280, 36, 42, 7, vaseHi, vaseCol, SOFT_INK, 0.95);
    ctx.fillStyle = 'rgba(255, 248, 232, 0.82)';
    for (const sy of [290, 302, 313]) ctx.fillRect(250, sy, 32, 4);
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = '#3b6e44'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(266 + i * 3, 280); ctx.lineTo(266 + i * 6, 248 + Math.abs(i) * 4); ctx.stroke();
      ctx.fillStyle = '#8d68b8';
      ctx.beginPath(); ctx.ellipse(266 + i * 6, 244 + Math.abs(i) * 4, 3.5, 6, i * 0.12, 0, Math.PI * 2); ctx.fill();
    }

    // Glass Bell-Jar Cloche with Specimen Orchid (gh-cloche)
    drawContactShadow(ctx, 336, 322, 16, 4, 0.34);
    drawShadedPanel(ctx, 319, 315, 34, 7, 2, '#734b2e', '#402514');
    ctx.strokeStyle = '#3c7046'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(336, 315); ctx.lineTo(336, 284); ctx.stroke();
    ctx.fillStyle = diff('gh-cloche') ? '#3d7be0' : '#f2c344';
    ctx.beginPath(); ctx.arc(336, 280, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff9df';
    ctx.beginPath(); ctx.arc(336, 280, 3, 0, Math.PI * 2); ctx.fill();
    // Translucent glass dome & specular arc
    ctx.fillStyle = 'rgba(225, 246, 255, 0.24)';
    ctx.beginPath(); ctx.arc(336, 286, 15, Math.PI, 0); ctx.lineTo(351, 315); ctx.lineTo(321, 315); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)'; ctx.lineWidth = 1.2; ctx.stroke();

    // Lush Fern & Perched Monarch Butterfly (gh-butterfly)
    drawLushPlant(ctx, 392, 322, 0.96, '#2f5d54');
    if (!diff('gh-butterfly')) {
      ctx.save();
      ctx.translate(406, 274);
      ctx.fillStyle = '#f2822e';
      ctx.beginPath(); ctx.ellipse(-5, -3, 7, 4.5, -0.45, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5, -3, 7, 4.5, 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#241810';
      ctx.fillRect(-1.2, -7, 2.4, 12);
      ctx.restore();
    }

    // Lower shelf: ceramic pots, seed tin, glass misting bottles
    drawShadedPanel(ctx, 118, 354, 34, 32, 3, '#c96f44', '#854022');
    drawShadedPanel(ctx, 212, 356, 52, 30, 4, '#efe4cc', '#c7b592');
    ctx.fillStyle = '#3b2b1e'; ctx.font = '700 9px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('SEEDS', 238, 375);
    drawPotionBottle(ctx, 312, 386, 18, 32, '#4ea67e', null, 'tall', true);
    drawPotionBottle(ctx, 342, 386, 16, 28, '#d99b3c', null, 'round', true);

    // Sleeping Ginger Cat on Stool (gh-cat)
    drawContactShadow(ctx, 472, 428, 36, 7, 0.34);
    for (const sx of [444, 492]) drawShadedPanel(ctx, sx, 386, 8, 42, 2, '#7d5334', '#472b18');
    drawShadedPanel(ctx, 434, 378, 76, 10, 3, '#9d6d46', '#613c22');
    drawSleepingCat(ctx, 472, 378, '#df843a', '#f7d5a8', !diff('gh-cat'), false);

    // Foreground potted citrus sapling on bottom-left
    drawLushPlant(ctx, 44, 456, 0.92, '#b85c38', '#f59c38');

    drawPlateFinish(ctx, 600, 480);
  },
};
