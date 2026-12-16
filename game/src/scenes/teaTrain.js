// Plate 5: Alchemist's Tea Train Car — 12 Ligne Claire anomalies (zero pixel-bleed hitboxes).

import {
  celShadow,
  celSky,
  drawClock,
  drawPineTree,
  drawSignage,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const teaTrainScene = {
  id: 'tea-train',
  plateCode: 'PLATE V',
  title: "Alchemist's Tea Train Car",
  subtitle: 'Alpine Express · Velvet & Brass',
  tier: 'standard',
  baseTimeSec: 180,
  differences: [
    { id: 'tt-hatbox', x: 136, y: 64, r: 26, type: 'color', label: 'Navy replaces striped hatbox', regionHint: 'left overhead luggage rack' },
    { id: 'tt-clock', x: 548, y: 162, r: 22, type: 'omission', label: 'Missing brass clock pendulum', regionHint: 'right mahogany carriage clock' },
    { id: 'tt-viaduct', x: 244, y: 158, r: 28, type: 'stowaway', label: 'Missing viaduct steam train', regionHint: 'stone mountain bridge outside window' },
    { id: 'tt-pine', x: 410, y: 214, r: 24, type: 'omission', label: 'Absent snowy ridge pine', regionHint: 'lower-right window ridge' },
    { id: 'tt-curtain', x: 96, y: 214, r: 24, type: 'omission', label: 'Missing gold curtain tassel', regionHint: 'left burgundy velvet drape' },
    { id: 'tt-map', x: 50, y: 141, r: 22, type: 'omission', label: 'Missing red summit route pin', regionHint: 'far-left framed railway map' },
    { id: 'tt-lamp', x: 432, y: 314, r: 25, type: 'omission', label: 'Missing gold lamp tassels', regionHint: 'right brass table lamp rim' },
    { id: 'tt-samovar', x: 298, y: 322, r: 28, type: 'prop', label: 'Reversed samovar spigot', regionHint: 'center silver tea samovar' },
    { id: 'tt-teapot', x: 186, y: 322, r: 24, type: 'prop', label: 'Flat lid replaces gold finial', regionHint: 'left porcelain teapot' },
    { id: 'tt-cloth', x: 300, y: 422, r: 25, type: 'prop', label: 'Crescent replaces cloth diamond', regionHint: 'lower center tablecloth motif' },
    { id: 'tt-plaque', x: 300, y: 112, r: 26, type: 'type', label: 'Car number 04 reads 40', regionHint: 'top window brass car plate' },
    { id: 'tt-trunk', x: 418, y: 62, r: 26, type: 'color', label: 'Silver replaces brass trunk straps', regionHint: 'right overhead steamer trunk' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#402019', '#5c2e23', '#2e1610', 480);
    inkRect(ctx, 10, 10, 580, 460, 0, null, 2, '#c89b4b');

    // Panoramic Alpine Train Window (tt-viaduct + tt-pine)
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(102, 102, 396, 152, [20, 20, 6, 6]);
    ctx.clip();
    const sky = ctx.createLinearGradient(0, 100, 0, 255);
    sky.addColorStop(0, '#5a8bbd');
    sky.addColorStop(0.62, '#b9d6ee');
    sky.addColorStop(1, '#f7e5d0');
    ctx.fillStyle = sky;
    ctx.fillRect(102, 102, 396, 154);
    halftoneBand(ctx, 102, 102, 396, 36);

    inkPoly(ctx, [[100, 254], [164, 134], [228, 198], [314, 122], [396, 188], [452, 144], [504, 212], [504, 254]], '#e4eef7', 1.6);
    inkPoly(ctx, [[164, 134], [192, 198], [228, 198]], '#8daac7', 0);
    inkPoly(ctx, [[314, 122], [352, 194], [396, 188]], '#8daac7', 0);

    // Fixed 4-arch viaduct + miniature crimson express train (tt-viaduct)
    inkRect(ctx, 148, 168, 224, 13, 0, '#a69a8b', 1.4);
    for (let i = 0; i < 4; i++) {
      const ax = 148 + i * 56;
      inkRect(ctx, ax, 180, 12, 58, 0, '#948678', 1.3);
    }
    inkRect(ctx, 360, 180, 12, 58, 0, '#948678', 1.3);
    if (!diff('tt-viaduct')) {
      inkRect(ctx, 226, 157, 34, 11, 2, '#b5322d', 1.4);
      inkRect(ctx, 249, 151, 7, 6, 1, '#2a2523', 1.2);
      inkCircle(ctx, 254, 145, 4.5, '#fff', 1.1);
      inkCircle(ctx, 261, 142, 4, '#fff', 1.1);
    }

    inkPoly(ctx, [[100, 232], [280, 212], [502, 230], [502, 256], [100, 256]], '#eff5fa', 1.5);
    drawPineTree(ctx, 146, 238, 34);
    drawPineTree(ctx, 184, 242, 26);
    drawPineTree(ctx, 448, 238, 32);
    if (!diff('tt-pine')) drawPineTree(ctx, 410, 234, 38);
    ctx.restore();

    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.roundRect(102, 102, 396, 152, [20, 20, 6, 6]);
    ctx.stroke();
    drawSignage(ctx, 266, 102, 68, 18, diff('tt-plaque') ? 'CAR 40' : 'CAR 04', '#2c1814', '#f4cf7a', '#c89b4b', 9.5);

    // Velvet curtains (identical drape silhouette; tt-curtain toggles gold cord + tassel cleanly inside hitbox)
    const drawDrape = (cx, side, hasTassel) => {
      const s = side === 'left' ? 1 : -1;
      inkPoly(ctx, [[cx, 100], [cx + s * 36, 100], [cx + s * 22, 195], [cx + s * 30, 264], [cx, 264]], '#82232d', 1.7);
      if (hasTassel) {
        ctx.strokeStyle = '#f2cc6b';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx + s * 2, 208);
        ctx.lineTo(cx + s * 23, 212);
        ctx.stroke();
        inkCircle(ctx, cx + s * 23, 220, 5.5, '#f2cc6b', 1.3);
      }
    };
    drawDrape(84, 'left', !diff('tt-curtain'));
    drawDrape(516, 'right', true);

    // Luggage rack (tt-hatbox + tt-trunk)
    ctx.strokeStyle = '#d9ab54';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(74, 86);
    ctx.lineTo(526, 86);
    ctx.stroke();

    // Right steamer trunk (tt-trunk: brass vs silver straps)
    inkRect(ctx, 356, 40, 126, 45, 5, '#7a5131', 1.7);
    const strapCol = diff('tt-trunk') ? '#cfd9e3' : '#e0b352';
    inkRect(ctx, 382, 40, 10, 45, 0, strapCol, 1.3);
    inkRect(ctx, 448, 40, 10, 45, 0, strapCol, 1.3);

    // Hatbox (tt-hatbox)
    inkRect(ctx, 104, 42, 64, 43, 6, diff('tt-hatbox') ? '#263f63' : '#bf363a', 1.7);
    if (!diff('tt-hatbox')) {
      ctx.fillStyle = '#f6e8ce';
      [116, 134, 152].forEach((sx) => ctx.fillRect(sx, 44, 6, 39));
    }
    inkRect(ctx, 100, 38, 72, 10, 4, diff('tt-hatbox') ? '#345380' : '#d64449', 1.6);
    inkRect(ctx, 214, 48, 92, 37, 4, '#593622', 1.6);

    // Left Railway Route Map (tt-map)
    inkRect(ctx, 22, 108, 56, 72, 3, '#f5e7c9', 1.9, '#c49644');
    ctx.strokeStyle = '#3b4e63';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(30, 166);
    ctx.quadraticCurveTo(48, 136, 68, 124);
    ctx.stroke();
    if (!diff('tt-map')) inkCircle(ctx, 50, 141, 5.5, '#de3a2f', 1.3);

    // Right Carriage Clock & Pendulum (tt-clock)
    drawClock(ctx, 548, 114, 21, 300, 120, '#d9ab54', '#faf0d6');
    if (!diff('tt-clock')) {
      ctx.strokeStyle = '#d9ab54';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(548, 138);
      ctx.lineTo(548, 168);
      ctx.stroke();
      inkCircle(ctx, 548, 172, 7.5, '#f2cc74', 1.4);
    }

    // Velvet Booths & Dining Table (tt-cloth)
    inkRect(ctx, 14, 266, 98, 198, 14, '#80252f', 2);
    inkRect(ctx, 488, 266, 98, 198, 14, '#80252f', 2);
    celShadow(ctx, 300, 462, 186, 16);
    inkRect(ctx, 118, 352, 364, 126, [18, 18, 0, 0], '#f7edd8', 2);
    inkRect(ctx, 132, 368, 336, 98, 0, null, 2.2, '#c89b4b');

    ctx.save();
    ctx.translate(300, 422);
    if (!diff('tt-cloth')) {
      inkPoly(ctx, [[0, -18], [18, 0], [0, 18], [-18, 0]], '#8f2933', 1.8, '#c89b4b');
    } else {
      inkCircle(ctx, 0, 0, 16, '#8f2933', 1.8, '#c89b4b');
      ctx.fillStyle = '#f7edd8';
      ctx.beginPath();
      ctx.arc(7, -3, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Porcelain Teapot (tt-teapot)
    celShadow(ctx, 188, 364, 28, 7);
    ctx.save();
    ctx.translate(186, 344);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(18, -2);
    ctx.quadraticCurveTo(32, -10, 34, -22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-18, -4, 10, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    inkCircle(ctx, 0, 0, 20, '#f8f2e4', 1.8);
    ctx.fillStyle = '#2d5c8f';
    ctx.fillRect(-18, -4, 36, 6);
    ctx.fillStyle = '#f8f2e4';
    ctx.beginPath();
    ctx.arc(0, -14, 13, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (!diff('tt-teapot')) inkPoly(ctx, [[-4, -27], [0, -40], [4, -27]], '#ecc466', 1.5);
    ctx.restore();

    // Silver Samovar (tt-samovar)
    celShadow(ctx, 298, 366, 32, 8);
    ctx.save();
    ctx.translate(298, 316);
    inkRect(ctx, -22, 34, 44, 12, 3, '#b8c3cf', 1.6);
    inkPoly(ctx, [[-18, 34], [-24, 0], [-12, -38], [12, -38], [24, 0], [18, 34]], '#dde5ee', 1.8);
    inkRect(ctx, -12, -48, 24, 11, 3, '#edf2f7', 1.5);
    const dir = diff('tt-samovar') ? 1 : -1;
    ctx.strokeStyle = '#d9a84a';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(dir * 18, 8);
    ctx.lineTo(dir * 34, 8);
    ctx.lineTo(dir * 34, 18);
    ctx.stroke();
    inkCircle(ctx, dir * 28, 2, 4.2, '#f0cc74', 1.3);
    ctx.restore();

    // Brass Table Lamp (tt-lamp)
    celShadow(ctx, 432, 366, 24, 7);
    inkRect(ctx, 418, 354, 28, 10, 4, '#cf9d44', 1.6);
    inkRect(ctx, 429, 306, 6, 48, 0, '#e0b258', 1.5);
    inkPoly(ctx, [[414, 276], [450, 276], [462, 308], [402, 308]], '#f0b04d', 1.8);
    if (!diff('tt-lamp')) {
      ctx.strokeStyle = '#f7d678';
      ctx.lineWidth = 2.2;
      for (let tx = 406; tx <= 458; tx += 6.5) {
        ctx.beginPath();
        ctx.moveTo(tx, 308);
        ctx.lineTo(tx, 320);
        ctx.stroke();
      }
    }
  },
};
