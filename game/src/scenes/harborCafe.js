// Plate III: Harbor Lantern Cafe (Standard+, 9 handcrafted differences).

import {
  drawLanternGlow,
  drawLeafCluster,
  drawSoftShadow,
  fillRoundedRect,
  INK_DARK,
} from '../drawing.js';

export const harborCafeScene = {
  id: 'harbor-cafe',
  plateCode: 'PLATE III',
  title: 'Harbor Lantern Café',
  subtitle: 'Coastal Terrace · Indigo Dusk',
  tier: 'standard',
  baseTimeSec: 170,
  warmTint: 'rgba(255, 200, 152, 0.06)',
  moteColor: 'rgba(255, 232, 185, 0.24)',
  differences: [
    {
      id: 'hc-awning',
      x: 150,
      y: 40,
      r: 26,
      label: 'Fourth café awning panel striped cobalt blue instead of terracotta',
      regionHint: 'the scalloped striped canopy along the top left',
    },
    {
      id: 'hc-lantern',
      x: 344,
      y: 112,
      r: 24,
      label: 'Third string lantern glows mint green instead of warm coral',
      regionHint: 'the glowing string of café lanterns overhead',
    },
    {
      id: 'hc-lighthouse',
      x: 492,
      y: 168,
      r: 26,
      label: 'Harbor lighthouse beacon angled left instead of right',
      regionHint: 'the distant stone lighthouse on the headland',
    },
    {
      id: 'hc-pennant',
      x: 204,
      y: 186,
      r: 23,
      label: 'Anchored sailboat mast pennant changed from crimson to gold',
      regionHint: 'the top of the sailboat mast in the harbor',
    },
    {
      id: 'hc-buoy',
      x: 418,
      y: 256,
      r: 22,
      label: 'Red channel buoy missing from the calm harbor water',
      regionHint: 'the open harbor water right of the sailboat',
    },
    {
      id: 'hc-gull',
      x: 526,
      y: 288,
      r: 25,
      label: 'Perched harbor seagull absent from the stone balustrade',
      regionHint: 'the right stone terrace railing overlooking the sea',
    },
    {
      id: 'hc-chalk',
      x: 82,
      y: 342,
      r: 26,
      label: 'Chalkboard menu emblem changed from steaming cup to coastal fish',
      regionHint: 'the wooden A-frame menu board on the left terrace',
    },
    {
      id: 'hc-candle',
      x: 298,
      y: 332,
      r: 22,
      label: 'Bistro table taper candle flame snuffed out',
      regionHint: 'the center wrought-iron café table',
    },
    {
      id: 'hc-spoon',
      x: 356,
      y: 386,
      r: 22,
      label: 'Silver espresso spoon missing beside the porcelain saucer',
      regionHint: 'the espresso cup and saucer on the right side of the table',
    },
  ],

  render(ctx, altered) {
    // 1. Coastal sunset-to-indigo harbor sky
    const sky = ctx.createLinearGradient(0, 0, 0, 230);
    sky.addColorStop(0, '#1d2b4d');
    sky.addColorStop(0.55, '#4c577d');
    sky.addColorStop(0.84, '#d98a6c');
    sky.addColorStop(1, '#f4c58a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 600, 232);

    // Distant headland & stone lighthouse (DIFFERENCE 3: beam left vs right)
    ctx.fillStyle = '#2d3752';
    ctx.beginPath();
    ctx.moveTo(395, 224);
    ctx.quadraticCurveTo(465, 194, 540, 206);
    ctx.lineTo(600, 214);
    ctx.lineTo(600, 230);
    ctx.lineTo(395, 230);
    ctx.closePath();
    ctx.fill();

    // Lighthouse tower
    ctx.fillStyle = '#efe5d2';
    ctx.beginPath();
    ctx.moveTo(484, 204);
    ctx.lineTo(488, 158);
    ctx.lineTo(498, 158);
    ctx.lineTo(502, 204);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#c44536';
    ctx.fillRect(486, 174, 14, 9);
    fillRoundedRect(ctx, 486, 148, 14, 11, 2, '#c44536', INK_DARK, 1.3);

    // Lighthouse light cone
    ctx.save();
    const beamDir = altered ? -1 : 1;
    const beamGrad = ctx.createLinearGradient(493, 154, 493 + beamDir * 95, 138);
    beamGrad.addColorStop(0, 'rgba(255, 245, 178, 0.72)');
    beamGrad.addColorStop(1, 'rgba(255, 245, 178, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(493, 154);
    ctx.lineTo(493 + beamDir * 96, 126);
    ctx.lineTo(493 + beamDir * 96, 166);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 2. Calm Harbor Sea with golden reflections
    const sea = ctx.createLinearGradient(0, 222, 0, 315);
    sea.addColorStop(0, '#2a466b');
    sea.addColorStop(0.5, '#1d3657');
    sea.addColorStop(1, '#162944');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 222, 600, 96);

    // Horizontal water shimmer ripples
    ctx.strokeStyle = 'rgba(248, 206, 142, 0.28)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 16; i++) {
      const rx = 25 + ((i * 73) % 530);
      const ry = 232 + (i % 5) * 14;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 26 + (i % 3) * 12, ry);
      ctx.stroke();
    }

    // 3. Anchored Sailboat (DIFFERENCE 4: crimson vs gold mast pennant)
    ctx.save();
    // Hull
    ctx.fillStyle = '#efe7d6';
    ctx.beginPath();
    ctx.moveTo(162, 254);
    ctx.lineTo(248, 254);
    ctx.lineTo(234, 270);
    ctx.lineTo(174, 270);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#2e5d7a';
    ctx.fillRect(172, 261, 66, 4);
    // Mast & sails
    ctx.strokeStyle = '#5c3c24';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(204, 254);
    ctx.lineTo(204, 182);
    ctx.stroke();
    ctx.fillStyle = '#f8f0df';
    ctx.beginPath();
    ctx.moveTo(206, 192);
    ctx.quadraticCurveTo(234, 218, 240, 248);
    ctx.lineTo(206, 248);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Masthead pennant (DIFFERENCE 4)
    ctx.fillStyle = altered ? '#f5c742' : '#d63e38';
    ctx.beginPath();
    ctx.moveTo(204, 182);
    ctx.lineTo(226, 187);
    ctx.lineTo(204, 193);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 4. Red Channel Buoy on harbor water (DIFFERENCE 5: present vs absent)
    if (!altered) {
      ctx.save();
      ctx.translate(418, 258);
      ctx.fillStyle = '#d14338';
      ctx.beginPath();
      ctx.moveTo(-10, 6);
      ctx.lineTo(-4, -14);
      ctx.lineTo(4, -14);
      ctx.lineTo(10, 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#f5eedc';
      ctx.fillRect(-6, -5, 12, 4);
      ctx.fillStyle = '#ffe585';
      ctx.beginPath();
      ctx.arc(0, -16, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 5. Stone Terrace Floor & Balustrade
    const tileGrad = ctx.createLinearGradient(0, 310, 0, 480);
    tileGrad.addColorStop(0, '#c8a885');
    tileGrad.addColorStop(1, '#8c6b4d');
    ctx.fillStyle = tileGrad;
    ctx.fillRect(0, 310, 600, 170);

    // Balustrade rail & stone balusters
    fillRoundedRect(ctx, 0, 296, 600, 14, 2, '#d9ccb6', INK_DARK, 1.6);
    for (let x = 22; x < 600; x += 38) {
      fillRoundedRect(ctx, x, 310, 14, 34, 4, '#c7b89e', INK_DARK, 1.4);
    }
    fillRoundedRect(ctx, 0, 340, 600, 12, 0, '#b5a488', INK_DARK, 1.5);

    // Potted Olive Tree on far right
    fillRoundedRect(ctx, 540, 348, 44, 52, 6, '#b8623d', INK_DARK, 1.6);
    drawLeafCluster(ctx, 562, 326, 10, 32, '#4e6f4a', '#7c9c6b', 0.3);

    // 6. Perched Seagull on right balustrade (DIFFERENCE 6: present vs absent)
    if (!altered) {
      ctx.save();
      ctx.translate(526, 286);
      // Legs
      ctx.strokeStyle = '#e09134';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, 4);
      ctx.lineTo(-4, 11);
      ctx.moveTo(4, 4);
      ctx.lineTo(4, 11);
      ctx.stroke();
      // Body
      ctx.fillStyle = '#f8f5ef';
      ctx.beginPath();
      ctx.ellipse(0, -1, 15, 9, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Slate wing
      ctx.fillStyle = '#8b99a8';
      ctx.beginPath();
      ctx.ellipse(3, -1, 10, 5, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Head & beak
      ctx.fillStyle = '#f8f5ef';
      ctx.beginPath();
      ctx.arc(-11, -9, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e59c2e';
      ctx.beginPath();
      ctx.moveTo(-17, -9);
      ctx.lineTo(-25, -7);
      ctx.lineTo(-17, -5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = INK_DARK;
      ctx.beginPath();
      ctx.arc(-13, -10, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Chalkboard A-frame Menu (Left Terrace) (DIFFERENCE 7: cup emblem vs fish emblem)
    drawSoftShadow(ctx, 84, 426, 44, 10, 0.32);
    fillRoundedRect(ctx, 46, 304, 76, 118, 5, '#6b452a', INK_DARK, 1.8);
    fillRoundedRect(ctx, 54, 312, 60, 90, 3, '#25302d', INK_DARK, 1.4);
    ctx.fillStyle = '#efe5d0';
    ctx.font = '700 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('DAILY MENU', 84, 326);

    ctx.strokeStyle = '#f0e7d4';
    ctx.lineWidth = 1.8;
    if (!altered) {
      // Chalk steaming cup emblem
      ctx.beginPath();
      ctx.roundRect(72, 342, 22, 18, [2, 2, 8, 8]);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(94, 350, 5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(79, 338);
      ctx.lineTo(79, 332);
      ctx.moveTo(86, 338);
      ctx.lineTo(86, 332);
      ctx.stroke();
    } else {
      // Chalk coastal fish emblem
      ctx.beginPath();
      ctx.ellipse(81, 350, 14, 7, 0, 0, Math.PI * 2);
      ctx.moveTo(95, 350);
      ctx.lineTo(103, 343);
      ctx.lineTo(103, 357);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = '#f0e7d4';
      ctx.beginPath();
      ctx.arc(73, 349, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Chalk text lines
    ctx.strokeStyle = 'rgba(240, 231, 212, 0.65)';
    ctx.lineWidth = 1.4;
    [372, 382, 392].forEach((ly) => {
      ctx.beginPath();
      ctx.moveTo(62, ly);
      ctx.lineTo(104, ly);
      ctx.stroke();
    });

    // 8. Center Wrought-Iron Bistro Table (Foreground)
    drawSoftShadow(ctx, 300, 456, 128, 18, 0.35);
    // Pedestal leg
    ctx.fillStyle = '#24292e';
    ctx.fillRect(293, 400, 14, 54);
    ctx.strokeStyle = '#24292e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(260, 456);
    ctx.quadraticCurveTo(300, 434, 340, 456);
    ctx.stroke();

    // Round linen-draped tabletop
    ctx.fillStyle = '#f4ead6';
    ctx.beginPath();
    ctx.ellipse(300, 388, 128, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Subtle inner woven cloth ring
    ctx.strokeStyle = '#c89b6e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(300, 388, 114, 34, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Croissant plate on left of table
    ctx.fillStyle = '#fff9ec';
    ctx.beginPath();
    ctx.ellipse(234, 388, 28, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#d6913e';
    ctx.beginPath();
    ctx.arc(234, 385, 13, Math.PI, 0);
    ctx.quadraticCurveTo(234, 394, 221, 385);
    ctx.fill();
    ctx.stroke();

    // Center Taper Candle (DIFFERENCE 8: Lit flame vs unlit wick)
    fillRoundedRect(ctx, 290, 374, 16, 10, 4, '#c79642', INK_DARK, 1.4);
    fillRoundedRect(ctx, 294, 342, 8, 34, 2, '#fbf4e2', INK_DARK, 1.3);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(298, 342);
    ctx.lineTo(298, 336);
    ctx.stroke();
    if (!altered) {
      drawLanternGlow(ctx, 298, 331, 38, 'rgba(255, 240, 165, 0.75)', 'rgba(255, 178, 72, 0.16)');
      ctx.fillStyle = '#ffdf6b';
      ctx.beginPath();
      ctx.moveTo(298, 319);
      ctx.quadraticCurveTo(305, 331, 298, 337);
      ctx.quadraticCurveTo(291, 331, 298, 319);
      ctx.fill();
      ctx.strokeStyle = '#c95c1e';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Espresso Cup & Silver Spoon (DIFFERENCE 9: Spoon present vs missing)
    ctx.fillStyle = '#fff9ec';
    ctx.beginPath();
    ctx.ellipse(352, 388, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    fillRoundedRect(ctx, 340, 366, 22, 20, [2, 2, 9, 9], '#f7efe0', INK_DARK, 1.5);
    ctx.fillStyle = '#4a2b17';
    ctx.beginPath();
    ctx.ellipse(351, 368, 9, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    if (!altered) {
      // Silver spoon resting along right saucer rim
      ctx.strokeStyle = '#d4dce6';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(356, 394);
      ctx.lineTo(379, 384);
      ctx.stroke();
      ctx.fillStyle = '#e5edf5';
      ctx.beginPath();
      ctx.ellipse(380, 383, 5, 3, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 9. Hanging String Lanterns (DIFFERENCE 2: 3rd lantern coral vs mint)
    ctx.strokeStyle = '#251d1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 74);
    ctx.quadraticCurveTo(300, 146, 600, 78);
    ctx.stroke();

    const lanterns = [
      { x: 108, y: 98, color: '#f5be5b' },
      { x: 224, y: 115, color: '#ef7b5c' },
      { x: 344, y: 112, color: altered ? '#69d9aa' : '#ef7b5c' },
      { x: 468, y: 99, color: '#f5be5b' },
    ];
    lanterns.forEach((l) => {
      drawLanternGlow(ctx, l.x, l.y + 10, 36, `${l.color}88`, `${l.color}15`);
      fillRoundedRect(ctx, l.x - 9, l.y, 18, 22, 7, l.color, INK_DARK, 1.5);
      fillRoundedRect(ctx, l.x - 6, l.y - 4, 12, 5, 2, '#3b2c23', INK_DARK, 1.2);
    });

    // 10. Striped Cafe Awning Canopy (DIFFERENCE 1: 4th terracotta band replaced with cobalt blue)
    const stripeCount = 14;
    const sw = 600 / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      const x = i * sw;
      const isColored = i % 2 === 0;
      const color = isColored ? (altered && i === 4 ? '#2b5d8c' : '#c7573c') : '#f4e8d2';
      ctx.fillStyle = color;
      ctx.fillRect(x, 0, sw + 0.5, 58);
      // Scalloped hem
      ctx.beginPath();
      ctx.arc(x + sw / 2, 58, sw / 2, 0, Math.PI);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  },
};
