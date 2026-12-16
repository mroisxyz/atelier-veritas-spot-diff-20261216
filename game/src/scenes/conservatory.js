// Plate 4: Sunken Conservatory Aquarium — 12 Ligne Claire anomalies.

import {
  celShadow,
  celSky,
  drawSignage,
  drawStar,
  drawSunbeam,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const conservatoryScene = {
  id: 'conservatory',
  plateCode: 'PLATE IV',
  title: 'Sunken Conservatory Aquarium',
  subtitle: 'Abyssal Gallery · Caustic Teal',
  tier: 'standard',
  baseTimeSec: 180,
  differences: [
    { id: 'aq-gauge', x: 42, y: 126, r: 24, type: 'time', label: 'Pressure dial in red zone', regionHint: 'upper-left brass pressure gauge' },
    { id: 'aq-jellies', x: 472, y: 86, r: 24, type: 'omission', label: 'Missing top jellyfish', regionHint: 'upper-right sunlit tank' },
    { id: 'aq-turtle', x: 312, y: 144, r: 28, type: 'color', label: 'Jade turtle carapace spots', regionHint: 'center sea turtle shell' },
    { id: 'aq-fish', x: 196, y: 222, r: 24, type: 'omission', label: 'Two stripes on angelfish', regionHint: 'left midground striped fish' },
    { id: 'aq-starfish', x: 118, y: 300, r: 22, type: 'stowaway', label: 'Absent crimson starfish', regionHint: 'lower-left coral reef mound' },
    { id: 'aq-amphora', x: 274, y: 304, r: 25, type: 'omission', label: 'Broken right amphora handle', regionHint: 'center sunken clay amphora' },
    { id: 'aq-clam', x: 432, y: 316, r: 24, type: 'prop', label: 'Closed pearl clam shell', regionHint: 'right seabed sandy floor' },
    { id: 'aq-porthole', x: 546, y: 224, r: 24, type: 'prop', label: 'Opened porthole clasp', regionHint: 'right bulkhead brass porthole' },
    { id: 'aq-helmet', x: 132, y: 408, r: 28, type: 'prop', label: 'Ring grille on diving helmet', regionHint: 'left pedestal copper helmet' },
    { id: 'aq-compass', x: 474, y: 416, r: 24, type: 'omission', label: 'Missing brass pocket compass', regionHint: 'right observation railing' },
    { id: 'aq-plaque', x: 300, y: 22, r: 28, type: 'type', label: 'Misspelled ABYSS header', regionHint: 'top center brass gallery sign' },
    { id: 'aq-seahorse', x: 228, y: 130, r: 22, type: 'stowaway', label: 'Stowaway golden seahorse', regionHint: 'upper-left aquarium glass' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#186b7f', '#124e63', '#0c2e40', 360);
    halftoneBand(ctx, 78, 34, 444, 46);
    drawSunbeam(ctx, 180, 34, 120, 340, 34, 82, 'rgba(160, 245, 240, 0.2)');
    drawSunbeam(ctx, 340, 34, 310, 340, 40, 92, 'rgba(160, 245, 240, 0.18)');

    // Sandy reef bed & kelp
    inkPoly(ctx, [[64, 345], [210, 314], [360, 330], [536, 345], [536, 365], [64, 365]], '#cbb288', 1.6);
    const drawKelp = (kx, h) => {
      ctx.strokeStyle = '#21755d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(kx, 335);
      ctx.bezierCurveTo(kx - 14, 335 - h * 0.35, kx + 14, 335 - h * 0.7, kx - 4, 335 - h);
      ctx.stroke();
      for (let i = 1; i <= 4; i++) {
        const ly = 335 - (h * i) / 5;
        ctx.fillStyle = '#339c78';
        ctx.beginPath();
        ctx.ellipse(kx + (i % 2 ? -10 : 10), ly, 10, 4, (i % 2 ? -0.4 : 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    };
    drawKelp(96, 145);
    drawKelp(488, 152);

    // Coral mound & Starfish (aq-starfish)
    ctx.fillStyle = '#dc7a59';
    ctx.beginPath();
    ctx.arc(122, 322, 34, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    if (!diff('aq-starfish')) drawStar(ctx, 118, 300, 5, 13, 5.5, '#e03e47', INK);

    // Sunken Amphora (aq-amphora)
    ctx.save();
    ctx.translate(274, 314);
    ctx.rotate(-0.18);
    ctx.strokeStyle = '#b8724b';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(-13, -10, 9, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    if (!diff('aq-amphora')) {
      ctx.beginPath();
      ctx.arc(13, -10, 9, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
    }
    ctx.fillStyle = '#c87e54';
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.stroke();
    inkRect(ctx, -8, -26, 16, 10, 2, '#d89066', 1.5);
    ctx.restore();

    // Giant Pearl Clam (aq-clam)
    ctx.save();
    ctx.translate(432, 324);
    ctx.fillStyle = '#8b7da6';
    ctx.beginPath();
    if (!diff('aq-clam')) ctx.ellipse(0, -14, 22, 11, -0.15, Math.PI, 0);
    else ctx.ellipse(0, -4, 23, 10, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    if (!diff('aq-clam')) inkCircle(ctx, 0, -6, 7.5, '#fff9eb', 1.4);
    ctx.fillStyle = '#a495bf';
    ctx.beginPath();
    ctx.ellipse(0, -1, 24, 10, 0, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Angelfish school (aq-fish)
    const drawFish = (fx, fy, sc, bands) => {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(sc, sc);
      inkPoly(ctx, [[22, 0], [4, -18], [-16, -8], [-26, -15], [-21, 0], [-26, 15], [-16, 8], [4, 18]], '#f5c34c', 1.6);
      ctx.fillStyle = '#1d2d3b';
      const xs = bands === 3 ? [-9, 0, 9] : [-6, 6];
      xs.forEach((sx) => ctx.fillRect(sx - 2.3, -12, 4.6, 24));
      inkCircle(ctx, 13, -3, 2.5, '#fff', 1);
      inkCircle(ctx, 14, -3, 1.3, INK, 0);
      ctx.restore();
    };
    drawFish(196, 222, 1.15, diff('aq-fish') ? 2 : 3);
    drawFish(152, 184, 0.72, 2);

    // Stowaway Golden Seahorse (aq-seahorse)
    if (diff('aq-seahorse')) {
      ctx.save();
      ctx.translate(228, 130);
      ctx.strokeStyle = '#f5b841';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.bezierCurveTo(10, -6, -8, 6, 4, 15);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      inkCircle(ctx, -3, -15, 6, '#f5b841', 1.4);
      inkRect(ctx, -14, -16, 7, 3, 1, '#f5b841', 1.2);
      ctx.restore();
    }

    // Sea Turtle (aq-turtle)
    ctx.save();
    ctx.translate(312, 144);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#4e9177';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(12, 16, 16, 6, 0.6, 0, Math.PI * 2);
    ctx.ellipse(-18, 12, 11, 5, -0.5, 0, Math.PI * 2);
    ctx.ellipse(34, -2, 11, 7.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#366858';
    ctx.beginPath();
    ctx.ellipse(0, 0, 29, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const spotCol = diff('aq-turtle') ? '#6be6b8' : '#ebaa48';
    [[-12, -3, 6], [2, -5, 7], [15, -2, 5.5], [-4, 6, 6], [10, 6, 5]].forEach(([sx, sy, sr]) => inkCircle(ctx, sx, sy, sr, spotCol, 1.1));
    ctx.restore();

    // Jellyfish trio (aq-jellies)
    const drawJelly = (jx, jy, s) => {
      ctx.save();
      ctx.translate(jx, jy);
      ctx.scale(s, s);
      ctx.strokeStyle = '#ffcae8';
      ctx.lineWidth = 1.6;
      [-7, -2, 3, 8].forEach((tx) => {
        ctx.beginPath();
        ctx.moveTo(tx, 2);
        ctx.quadraticCurveTo(tx + 3, 14, tx - 2, 24);
        ctx.stroke();
      });
      ctx.fillStyle = '#f5a6d2';
      ctx.beginPath();
      ctx.arc(0, 2, 13, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };
    drawJelly(438, 108, 0.92);
    drawJelly(496, 134, 0.84);
    if (!diff('aq-jellies')) drawJelly(472, 86, 0.8);

    // Art-Nouveau Tank Bulkhead & Top Plaque (aq-plaque)
    inkRect(ctx, 0, 0, 78, 365, 0, '#362e27', 1.8);
    inkRect(ctx, 522, 0, 78, 365, 0, '#362e27', 1.8);
    inkRect(ctx, 0, 0, 600, 34, 0, '#362e27', 1.8);
    drawSignage(ctx, 232, 8, 136, 20, diff('aq-plaque') ? 'ABSYSS HALL' : 'ABYSS HALL', '#1f1914', '#f2cf7e', '#c99b4a', 10);

    ctx.strokeStyle = '#d1a14c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(78, 355);
    ctx.lineTo(78, 84);
    ctx.quadraticCurveTo(78, 34, 140, 34);
    ctx.lineTo(460, 34);
    ctx.quadraticCurveTo(522, 34, 522, 84);
    ctx.lineTo(522, 355);
    ctx.stroke();

    // Pressure Gauge (aq-gauge)
    ctx.save();
    ctx.translate(42, 126);
    inkCircle(ctx, 0, 0, 22, '#cf9d44', 1.8);
    inkCircle(ctx, 0, 0, 17, '#f8eed8', 1.3);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38a169';
    ctx.beginPath();
    ctx.arc(0, 0, 12, Math.PI * 0.8, Math.PI * 1.6);
    ctx.stroke();
    ctx.strokeStyle = '#d63e38';
    ctx.beginPath();
    ctx.arc(0, 0, 12, Math.PI * 1.6, Math.PI * 2.2);
    ctx.stroke();
    const na = diff('aq-gauge') ? -0.15 : -2.25;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(na) * 13, Math.sin(na) * 13);
    ctx.stroke();
    ctx.restore();

    // Brass Porthole (aq-porthole)
    ctx.save();
    ctx.translate(558, 228);
    inkCircle(ctx, 0, 0, 25, '#c2903c', 1.8);
    inkCircle(ctx, 0, 0, 16, '#185b70', 1.6);
    ctx.strokeStyle = '#f5d27e';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    if (!diff('aq-porthole')) {
      ctx.moveTo(-24, -4);
      ctx.lineTo(-24, 11);
    } else {
      ctx.moveTo(-24, -4);
      ctx.lineTo(-39, -17);
    }
    ctx.stroke();
    ctx.restore();

    // Foreground Observation Deck, Helmet (aq-helmet) & Compass (aq-compass)
    inkRect(ctx, 0, 354, 600, 126, 0, '#2a201a', 1.6);
    inkRect(ctx, 0, 352, 600, 18, 2, '#805336', 1.8);
    celShadow(ctx, 132, 466, 48, 9);
    inkRect(ctx, 94, 436, 76, 36, 4, '#5c3b25', 1.7);
    inkCircle(ctx, 132, 408, 30, '#c46f38', 1.9);
    inkRect(ctx, 102, 430, 60, 11, 5, '#d4a14a', 1.6);
    inkCircle(ctx, 132, 408, 15, '#73cdd6', 2.6, '#e8c16c');
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    if (!diff('aq-helmet')) {
      ctx.beginPath();
      ctx.moveTo(118, 408);
      ctx.lineTo(146, 408);
      ctx.moveTo(132, 394);
      ctx.lineTo(132, 422);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(132, 408, 7.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Open field ledger & Pocket Compass (aq-compass)
    inkRect(ctx, 326, 392, 116, 62, 5, '#6e3e26', 1.7);
    inkRect(ctx, 333, 398, 50, 50, 2, '#f7edd5', 1.3);
    inkRect(ctx, 385, 398, 50, 50, 2, '#f0e4c7', 1.3);
    if (!diff('aq-compass')) {
      inkCircle(ctx, 474, 418, 16, '#ddae54', 1.7);
      inkCircle(ctx, 474, 418, 12, '#fbf3de', 1.2);
      inkPoly(ctx, [[474, 408], [478, 418], [470, 418]], '#cf382e', 1);
      inkPoly(ctx, [[474, 428], [478, 418], [470, 418]], '#2c3d4f', 1);
    }
  },
};
