// Plate IV: Sunken Conservatory Aquarium (Hard, 10 handcrafted differences).

import {
  drawLanternGlow,
  drawLightShaft,
  drawSoftShadow,
  drawStarShape,
  fillRoundedRect,
  INK_DARK,
} from '../drawing.js';

export const conservatoryScene = {
  id: 'conservatory',
  plateCode: 'PLATE IV',
  title: 'Sunken Conservatory Aquarium',
  subtitle: 'Art-Nouveau Abyss · Caustic Teal',
  tier: 'hard',
  baseTimeSec: 175,
  warmTint: 'rgba(136, 235, 224, 0.05)',
  moteColor: 'rgba(182, 248, 255, 0.28)',
  differences: [
    {
      id: 'aq-gauge',
      x: 42,
      y: 126,
      r: 24,
      label: 'Bulkhead brass pressure gauge needle swung into the red danger zone',
      regionHint: 'the brass pressure dial bolted to the upper left arch pillar',
    },
    {
      id: 'aq-jellies',
      x: 472,
      y: 86,
      r: 24,
      label: 'Top luminous jellyfish missing from the drifting trio',
      regionHint: 'the upper-right sunlit aquarium water',
    },
    {
      id: 'aq-turtle',
      x: 312,
      y: 144,
      r: 28,
      label: 'Gliding sea turtle carapace spots shifted from warm amber to jade',
      regionHint: 'the sea turtle swimming near the center glass arch',
    },
    {
      id: 'aq-fish',
      x: 196,
      y: 222,
      r: 24,
      label: 'Lead angelfish bears two vertical stripes instead of three',
      regionHint: 'the striped angelfish swimming on the left midground',
    },
    {
      id: 'aq-starfish',
      x: 118,
      y: 300,
      r: 22,
      label: 'Crimson starfish absent from the left coral reef ledge',
      regionHint: 'the pink-orange coral mound on the lower left seabed',
    },
    {
      id: 'aq-amphora',
      x: 274,
      y: 304,
      r: 25,
      label: 'Sunken clay amphora missing its right curved handle',
      regionHint: 'the ancient sunken vase resting near center seabed',
    },
    {
      id: 'aq-clam',
      x: 432,
      y: 316,
      r: 24,
      label: 'Giant seabed clam shell closed shut, hiding its lustrous pearl',
      regionHint: 'the sandy reef floor on the right side of the glass',
    },
    {
      id: 'aq-porthole',
      x: 544,
      y: 228,
      r: 24,
      label: 'Brass porthole locking clasp opened on the right bulkhead',
      regionHint: 'the circular riveted brass porthole on the far right wall',
    },
    {
      id: 'aq-helmet',
      x: 132,
      y: 408,
      r: 28,
      label: 'Display diving helmet faceplate uses circular bars instead of cross grille',
      regionHint: 'the copper diving helmet on the left gallery pedestal',
    },
    {
      id: 'aq-compass',
      x: 474,
      y: 416,
      r: 24,
      label: 'Brass pocket compass missing from the oak observation railing',
      regionHint: 'the right observation railing next to the ledger notebook',
    },
  ],

  render(ctx, altered) {
    // 1. Deep aquatic glass backdrop
    const waterGrad = ctx.createLinearGradient(0, 0, 0, 360);
    waterGrad.addColorStop(0, '#186a7c');
    waterGrad.addColorStop(0.45, '#124e63');
    waterGrad.addColorStop(1, '#0b2c3d');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, 0, 600, 365);

    // Shimmering underwater caustic light shafts
    drawLightShaft(ctx, 180, 0, 120, 340, 35, 86, 'rgba(154, 245, 240, 0.25)', 'rgba(110, 224, 224, 0)');
    drawLightShaft(ctx, 340, 0, 310, 340, 42, 96, 'rgba(165, 250, 244, 0.24)', 'rgba(110, 224, 224, 0)');
    drawLightShaft(ctx, 470, 0, 490, 340, 26, 72, 'rgba(154, 245, 240, 0.18)', 'rgba(110, 224, 224, 0)');

    // 2. Sandy Seabed & Coral Reef Arches
    ctx.fillStyle = '#204d5c';
    ctx.beginPath();
    ctx.moveTo(0, 305);
    ctx.quadraticCurveTo(160, 270, 300, 294);
    ctx.quadraticCurveTo(440, 266, 600, 298);
    ctx.lineTo(600, 365);
    ctx.lineTo(0, 365);
    ctx.closePath();
    ctx.fill();

    // Foreground warm sand bed inside tank
    ctx.fillStyle = '#c8b087';
    ctx.beginPath();
    ctx.moveTo(64, 345);
    ctx.quadraticCurveTo(210, 314, 360, 330);
    ctx.quadraticCurveTo(470, 316, 536, 345);
    ctx.lineTo(536, 365);
    ctx.lineTo(64, 365);
    ctx.closePath();
    ctx.fill();

    // Swaying kelp fronds
    const drawKelp = (kx, baseH, height) => {
      ctx.strokeStyle = '#24755d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(kx, baseH);
      ctx.bezierCurveTo(kx - 14, baseH - height * 0.35, kx + 14, baseH - height * 0.7, kx - 4, baseH - height);
      ctx.stroke();
      for (let i = 1; i <= 4; i++) {
        const ly = baseH - (height * i) / 5;
        const dir = i % 2 === 0 ? 1 : -1;
        ctx.fillStyle = '#339473';
        ctx.beginPath();
        ctx.ellipse(kx + dir * 10, ly, 10, 4, dir * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawKelp(96, 335, 145);
    drawKelp(154, 326, 118);
    drawKelp(488, 334, 152);

    // Coral mound on left & Crimson Starfish (DIFFERENCE 5)
    ctx.fillStyle = '#d97859';
    ctx.beginPath();
    ctx.arc(122, 322, 34, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#eb9b71';
    ctx.beginPath();
    ctx.arc(146, 326, 20, Math.PI, 0);
    ctx.fill();
    ctx.stroke();

    if (!altered) {
      drawStarShape(ctx, 118, 300, 5, 13, 5.5, '#df3e47', INK_DARK);
    }

    // 3. Sunken Clay Amphora (Center Seabed) (DIFFERENCE 6: intact vs broken right handle)
    ctx.save();
    ctx.translate(274, 314);
    ctx.rotate(-0.18);
    // Left handle (always intact)
    ctx.strokeStyle = '#b8724b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-13, -10, 9, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    // Right handle (only intact on left plate)
    if (!altered) {
      ctx.beginPath();
      ctx.arc(13, -10, 9, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
    }
    // Amphora body
    ctx.fillStyle = '#c47b52';
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    fillRoundedRect(ctx, -8, -26, 16, 10, 2, '#d48d63', INK_DARK, 1.3);
    ctx.restore();

    // 4. Giant Pearl Clam (Right Seabed) (DIFFERENCE 7: open with pearl vs closed)
    ctx.save();
    ctx.translate(432, 324);
    if (!altered) {
      // Open upper shell
      ctx.fillStyle = '#8b7da6';
      ctx.beginPath();
      ctx.ellipse(0, -14, 22, 11, -0.15, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Glowing pearl
      drawLanternGlow(ctx, 0, -6, 18, 'rgba(255, 252, 232, 0.8)', 'rgba(180, 240, 255, 0)');
      ctx.fillStyle = '#fff9eb';
      ctx.beginPath();
      ctx.arc(0, -6, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Closed shell lid
      ctx.fillStyle = '#8b7da6';
      ctx.beginPath();
      ctx.ellipse(0, -4, 23, 10, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    // Lower shell bowl
    ctx.fillStyle = '#a495bf';
    ctx.beginPath();
    ctx.ellipse(0, -1, 24, 10, 0, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // 5. Striped Angelfish School (DIFFERENCE 4: Lead fish 3 bands vs 2 bands)
    const drawAngelfish = (fx, fy, scale, stripeCount) => {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.quadraticCurveTo(4, -22, -16, -8);
      ctx.lineTo(-26, -15);
      ctx.lineTo(-22, 0);
      ctx.lineTo(-26, 15);
      ctx.lineTo(-16, 8);
      ctx.quadraticCurveTo(4, 22, 22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Stripes clipped to body
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#1d2d3b';
      const xs = stripeCount === 3 ? [-9, 0, 9] : [-6, 6];
      xs.forEach((sx) => ctx.fillRect(sx - 2.3, -24, 4.6, 48));
      ctx.restore();

      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(13, -3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK_DARK;
      ctx.beginPath();
      ctx.arc(14, -3, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawAngelfish(196, 222, 1.15, altered ? 2 : 3);
    drawAngelfish(152, 184, 0.72, 2);
    drawAngelfish(242, 248, 0.68, 2);

    // 6. Gliding Sea Turtle (DIFFERENCE 3: amber vs jade shell spots)
    ctx.save();
    ctx.translate(312, 144);
    ctx.rotate(-0.12);
    // Flippers
    ctx.fillStyle = '#4e9177';
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(12, 16, 16, 6, 0.6, 0, Math.PI * 2);
    ctx.ellipse(-18, 12, 11, 5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Head
    ctx.beginPath();
    ctx.ellipse(34, -2, 11, 7.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK_DARK;
    ctx.beginPath();
    ctx.arc(38, -4, 1.6, 0, Math.PI * 2);
    ctx.fill();
    // Carapace shell
    ctx.fillStyle = '#366858';
    ctx.beginPath();
    ctx.ellipse(0, 0, 29, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Shell spots (DIFFERENCE 3)
    ctx.fillStyle = altered ? '#6be6b8' : '#e8a848';
    [
      [-12, -3, 6],
      [2, -5, 7],
      [15, -2, 5.5],
      [-4, 6, 6],
      [10, 6, 5],
    ].forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.restore();

    // 7. Luminous Jellyfish (Upper Right) (DIFFERENCE 2: 3 jellies vs 2 jellies)
    const drawJelly = (jx, jy, s) => {
      ctx.save();
      ctx.translate(jx, jy);
      ctx.scale(s, s);
      drawLanternGlow(ctx, 0, 0, 26, 'rgba(255, 176, 224, 0.45)', 'rgba(170, 220, 255, 0)');
      ctx.strokeStyle = 'rgba(255, 198, 232, 0.8)';
      ctx.lineWidth = 1.5;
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
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();
    };
    drawJelly(438, 104, 0.95);
    drawJelly(496, 132, 0.85);
    if (!altered) {
      drawJelly(472, 82, 0.78);
    }

    // 8. Art-Nouveau Brass Tank Pillars & Viewing Arch Frame
    const ironGrad = ctx.createLinearGradient(0, 0, 80, 0);
    ironGrad.addColorStop(0, '#2a241f');
    ironGrad.addColorStop(0.55, '#4c4034');
    ironGrad.addColorStop(1, '#26201b');
    ctx.fillStyle = ironGrad;
    ctx.fillRect(0, 0, 78, 365);
    ctx.fillRect(522, 0, 78, 365);
    ctx.fillRect(0, 0, 600, 34);

    // Delicate rising oxygen bubble streams & reef pebbles for aquarium depth
    ctx.strokeStyle = 'rgba(204, 248, 255, 0.55)';
    ctx.lineWidth = 1.2;
    [
      [136, 260, 4],
      [142, 232, 3],
      [132, 198, 2.5],
      [392, 274, 4.5],
      [398, 242, 3.2],
      [388, 206, 2.6],
      [396, 168, 2],
    ].forEach(([bx, by, br]) => {
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Curved brass window arch trim + Art-Nouveau corner scrollwork
    ctx.strokeStyle = '#c99b4a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(78, 355);
    ctx.lineTo(78, 84);
    ctx.quadraticCurveTo(78, 34, 140, 34);
    ctx.lineTo(460, 34);
    ctx.quadraticCurveTo(522, 34, 522, 84);
    ctx.lineTo(522, 355);
    ctx.stroke();

    // Ornate corner brass flourishes
    ctx.strokeStyle = '#e5be6a';
    ctx.lineWidth = 2;
    [
      [96, 52],
      [504, 52],
    ].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.stroke();
    });

    // 9. Bulkhead Brass Pressure Gauge (Left Pillar) (DIFFERENCE 1: green vs red zone needle)
    ctx.save();
    ctx.translate(42, 126);
    ctx.fillStyle = '#c89742';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#f6ecd4';
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    // Green and Red gauge arcs
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38a169';
    ctx.beginPath();
    ctx.arc(0, 0, 12, Math.PI * 0.8, Math.PI * 1.6);
    ctx.stroke();
    ctx.strokeStyle = '#d63e38';
    ctx.beginPath();
    ctx.arc(0, 0, 12, Math.PI * 1.6, Math.PI * 2.2);
    ctx.stroke();
    // Needle
    const needleAngle = altered ? -0.15 : -2.25;
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(needleAngle) * 13, Math.sin(needleAngle) * 13);
    ctx.stroke();
    ctx.fillStyle = '#c89742';
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 10. Riveted Brass Porthole (Right Pillar) (DIFFERENCE 8: top latch closed vs flipped open)
    ctx.save();
    ctx.translate(558, 228);
    ctx.fillStyle = '#b9893a';
    ctx.beginPath();
    ctx.arc(0, 0, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#18596e';
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Rivets
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = '#f2d082';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 20.5, Math.sin(a) * 20.5, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Locking clasp handle on left rim of porthole
    ctx.strokeStyle = '#f2cf7e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (!altered) {
      ctx.moveTo(-24, -4);
      ctx.lineTo(-24, 10);
    } else {
      ctx.moveTo(-24, -4);
      ctx.lineTo(-39, -16);
    }
    ctx.stroke();
    ctx.restore();

    // 11. Foreground Observation Deck & Mahogany Railing
    fillRoundedRect(ctx, 0, 354, 600, 126, 0, '#2a201a', INK_DARK, 1.5);
    fillRoundedRect(ctx, 0, 352, 600, 18, 2, '#7d5034', INK_DARK, 1.8);

    // Wooden Display Pedestal & Copper Diving Helmet (Left Foreground) (DIFFERENCE 9: cross grille vs circular grille)
    drawSoftShadow(ctx, 132, 466, 48, 9, 0.4);
    fillRoundedRect(ctx, 94, 436, 76, 36, 4, '#5a3a25', INK_DARK, 1.6);
    // Copper helmet dome
    const helmGrad = ctx.createRadialGradient(122, 396, 4, 132, 408, 34);
    helmGrad.addColorStop(0, '#f2b879');
    helmGrad.addColorStop(0.65, '#b86835');
    helmGrad.addColorStop(1, '#6e3718');
    ctx.fillStyle = helmGrad;
    ctx.beginPath();
    ctx.arc(132, 408, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Shoulder collar
    fillRoundedRect(ctx, 102, 430, 60, 11, 5, '#d19e49', INK_DARK, 1.5);
    // Faceplate glass
    ctx.fillStyle = '#73cbd4';
    ctx.beginPath();
    ctx.arc(132, 408, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e8c16c';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Grille pattern (DIFFERENCE 9)
    ctx.strokeStyle = '#3b2414';
    ctx.lineWidth = 2.2;
    if (!altered) {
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

    // Explorer's Open Field Ledger & Brass Pocket Compass (Right Foreground) (DIFFERENCE 10: compass present vs absent)
    fillRoundedRect(ctx, 326, 392, 116, 62, 5, '#6e3e26', INK_DARK, 1.6);
    fillRoundedRect(ctx, 333, 398, 50, 50, 2, '#f5ebd3', INK_DARK, 1.2);
    fillRoundedRect(ctx, 385, 398, 50, 50, 2, '#efe3c6', INK_DARK, 1.2);
    ctx.strokeStyle = '#6f5c47';
    ctx.lineWidth = 1.2;
    for (let ly = 408; ly <= 438; ly += 8) {
      ctx.beginPath();
      ctx.moveTo(340, ly);
      ctx.lineTo(376, ly);
      ctx.moveTo(392, ly);
      ctx.lineTo(428, ly);
      ctx.stroke();
    }

    if (!altered) {
      ctx.save();
      ctx.translate(474, 418);
      drawSoftShadow(ctx, 2, 4, 17, 13, 0.35);
      ctx.fillStyle = '#d9ab54';
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#fbf3de';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c9382e';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(3.5, 0);
      ctx.lineTo(-3.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2c3d4f';
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.lineTo(3.5, 0);
      ctx.lineTo(-3.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  },
};
