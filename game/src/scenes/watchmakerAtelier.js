// Plate II: The Grand Horologist's Workshop (STANDARD · 9 differences, 1-point perspective mahogany & lamplight).

import {
  drawChandelier,
  drawDetailedShelfStack,
  drawGothicArchFrame,
  drawPerspectiveRoom,
  drawPerspectiveTable,
  drawStainedGlassWindow,
} from '../architecture.js';
import {
  drawBrassClock,
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawPlateFinish,
  drawPorcelainCup,
  drawPotionBottle,
  drawShadedPanel,
  drawWoodShelf,
  SOFT_INK,
} from '../painter.js';

export const watchmakerAtelier = {
  id: 'watchmaker-atelier',
  plateCode: 'PLATE II',
  title: "The Grand Horologist's Workshop",
  subtitle: 'Lamplight Mahogany · Brass Escapement',
  tier: 'standard',
  baseTimeSec: 155,
  differences: [
    { id: 'wm-moon', x: 264, y: 120, r: 24, type: 'craft', label: 'Crescent moon turned full above twilight spires', regionHint: 'arched gothic stained-glass window' },
    { id: 'wm-clock', x: 120, y: 204, r: 26, type: 'time', label: 'Grandfather clock hands shifted from 2:00 to 9:15', regionHint: 'tall carved clock on left wall' },
    { id: 'wm-key', x: 184, y: 268, r: 22, type: 'omission', label: 'Ornate brass winding key missing from peg', regionHint: 'wall peg beside grandfather clock' },
    { id: 'wm-watch', x: 432, y: 162, r: 22, type: 'omission', label: 'Center pocket watch missing from oak rack', regionHint: 'five-watch upper display rail' },
    { id: 'wm-lamp', x: 448, y: 314, r: 28, hitBox: [412, 288, 484, 336], type: 'hue', label: 'Banker lamp shade shifted emerald to cobalt', regionHint: 'illuminated desk lamp on right' },
    { id: 'wm-gear', x: 280, y: 386, r: 24, type: 'hue', label: 'Ruby pivot jewel replaced with white pearl', regionHint: 'center brass gear on green baize mat' },
    { id: 'wm-vial', x: 492, y: 242, r: 24, type: 'craft', label: 'Slender crimson oil vial swapped for amber flask', regionHint: 'right end of mid mahogany shelf' },
    { id: 'wm-cup', x: 128, y: 374, r: 24, type: 'craft', label: 'Porcelain workshop teacup missing rising steam', regionHint: 'left side of perspective workbench' },
    { id: 'wm-chandelier', x: 248, y: 50, r: 22, type: 'omission', label: 'Left chandelier taper extinguished overhead', regionHint: 'hanging brass candelabrum above window' },
  ],

  render(ctx, diff) {
    drawPerspectiveRoom(ctx, 74, 52, 452, 272, {
      backHi: '#422618', backLo: '#1f110a',
      ceilHi: '#331c12', ceilLo: '#150a06',
      sideHi: '#361e12', sideLo: '#170b07',
      floorLo: '#3d2415', floorMid: '#5c3a22', floorHi: '#784e30',
    }, 'mahogany', 'oak');

    drawStainedGlassWindow(ctx, 264, 74, 108, 208, [
      [0, '#101938'], [0.58, '#253969'], [1, '#58678a'],
    ], { moonFull: diff('wm-moon'), moonX: 264, moonY: 120, stained: true, starSeed: 2208 });

    drawChandelier(ctx, 300, 14, 104, [!diff('wm-chandelier'), true, true, true]);

    // Carved Grandfather Pendulum Clock (wm-clock)
    drawShadedPanel(ctx, 84, 156, 72, 166, 8, '#663c22', '#331a0d');
    drawShadedPanel(ctx, 94, 240, 52, 74, 4, '#24140c', '#140a06', '#a87d3c', 1.1);
    ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(120, 244); ctx.lineTo(120, 298); ctx.stroke();
    ctx.fillStyle = '#f2cc6c'; ctx.beginPath(); ctx.arc(120, 298, 8.5, 0, Math.PI * 2); ctx.fill();
    drawBrassClock(ctx, 120, 204, 25, diff('wm-clock') ? 270 : 60, diff('wm-clock') ? 90 : 0);

    // Blueprint & Wall Peg with Brass Winding Key (wm-key)
    drawShadedPanel(ctx, 166, 174, 36, 50, 2, '#284566', '#192d45', '#c8a35a', 1.4);
    ctx.strokeStyle = 'rgba(216, 236, 255, 0.72)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(184, 197, 10, 0, Math.PI * 2); ctx.moveTo(172, 212); ctx.lineTo(196, 212); ctx.stroke();
    drawShadedPanel(ctx, 169, 246, 30, 38, 3, '#54331d', '#331d10');
    ctx.fillStyle = '#c89b44'; ctx.beginPath(); ctx.arc(184, 255, 2.5, 0, Math.PI * 2); ctx.fill();
    if (!diff('wm-key')) {
      ctx.strokeStyle = '#f0ca6a'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(184, 262, 5.5, 0, Math.PI * 2); ctx.moveTo(184, 267); ctx.lineTo(184, 281);
      ctx.moveTo(184, 276); ctx.lineTo(189, 276); ctx.moveTo(184, 280); ctx.lineTo(188, 280); ctx.stroke();
    }

    // Upper 5-Pocket-Watch Rail (wm-watch) & Mid Shelf (wm-vial)
    drawWoodShelf(ctx, 344, 132, 172, 9);
    [360, 396, 432, 468, 504].forEach((wx, idx) => {
      if (idx === 2 && diff('wm-watch')) {
        ctx.strokeStyle = 'rgba(220, 190, 120, 0.35)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(wx, 162, 10, 0, Math.PI * 2); ctx.stroke();
        return;
      }
      ctx.strokeStyle = '#c99b44'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(wx, 141); ctx.lineTo(wx, 150); ctx.stroke();
      drawBrassClock(ctx, wx, 162, 13, 30 + idx * 65, 90 + idx * 45, idx === 2 ? '#59b58a' : '#d6aa55');
    });

    drawWoodShelf(ctx, 344, 258, 172, 9);
    drawDetailedShelfStack(ctx, 348, 258, 76, 229);
    drawPotionBottle(ctx, 444, 258, 15, 30, '#d6a43e', null, 'tall', true);
    drawPotionBottle(ctx, 468, 258, 15, 26, '#3e85b8', null, 'round', true);
    if (diff('wm-vial')) drawPotionBottle(ctx, 494, 258, 22, 28, '#e39632', 'rgba(255,180,70,0.24)', 'round', true);
    else drawPotionBottle(ctx, 494, 258, 14, 42, '#c73a3a', 'rgba(255,90,70,0.20)', 'tall', true);

    // 3D Trapezoidal Perspective Watchmaker's Workbench
    drawPerspectiveTable(ctx, 294, 336, 440, 520, 114, '#8a5d38', '#4c2e19');

    // Banker's Lamp + Volumetric Cone (wm-lamp)
    const isBlue = diff('wm-lamp');
    drawLightBeam(ctx, 442, 322, 345, 456, 34, 215, isBlue ? 'rgba(166, 212, 255, 0.36)' : 'rgba(255, 224, 148, 0.40)', 2201);
    drawContactShadow(ctx, 452, 426, 24, 6, 0.42);
    ctx.strokeStyle = '#d9b056'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(452, 424); ctx.quadraticCurveTo(466, 366, 448, 316); ctx.stroke();
    drawShadedPanel(ctx, 428, 418, 48, 10, 4, '#f0cc74', '#8a6020');
    const sg = ctx.createLinearGradient(420, 298, 474, 326);
    sg.addColorStop(0, isBlue ? '#66a3e0' : '#5ac48e'); sg.addColorStop(1, isBlue ? '#1c4278' : '#185438');
    ctx.beginPath(); ctx.moveTo(434, 298); ctx.lineTo(464, 298); ctx.lineTo(476, 324); ctx.lineTo(418, 324); ctx.closePath();
    ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.95; ctx.stroke();
    drawGlowHalo(ctx, 446, 324, 34, 'rgba(255, 240, 178, 0.56)');

    // Green Baize Horology Mat & Interlocking Brass Gears (wm-gear)
    drawShadedPanel(ctx, 168, 354, 234, 80, 5, '#2b5e4c', '#18382d', '#d6b05c', 1.4);
    const drawGear = (gx, gy, r, teeth, hubCol) => {
      ctx.save(); ctx.translate(gx, gy); ctx.fillStyle = '#d6a94e';
      for (let i = 0; i < teeth; i++) { ctx.rotate((Math.PI * 2) / teeth); ctx.fillRect(-3, -r - 4, 6, 7); }
      const gg = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 2, 0, 0, r);
      gg.addColorStop(0, '#fae094'); gg.addColorStop(0.6, '#cf9d42'); gg.addColorStop(1, '#7c561a');
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2); ctx.fillStyle = '#1f4437'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = hubCol; ctx.fill();
      ctx.restore();
    };
    drawGear(224, 406, 16, 10, '#d9b562');
    drawGear(280, 386, 22, 12, diff('wm-gear') ? '#f2efe4' : '#d93838');
    drawGear(332, 406, 15, 10, '#d9b562');

    // Steaming Porcelain Teacup (wm-cup) & Velvet Watch Case
    drawPorcelainCup(ctx, 128, 396, '#2b558c', !diff('wm-cup'));
    drawShadedPanel(ctx, 64, 424, 46, 20, 4, '#7d2a34', '#47151b', '#d6b05c', 1.1);

    drawGothicArchFrame(ctx, '#362318', '#140c08', false);
    drawPlateFinish(ctx, 600, 480);
  },
};
