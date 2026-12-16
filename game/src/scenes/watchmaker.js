// Plate II: The Watchmaker's Atelier (Standard, 8 handcrafted differences — Cover showcase plate).

import {
  drawBookRow,
  drawBrassGear,
  drawClockFace,
  drawLanternGlow,
  drawLightShaft,
  drawSoftShadow,
  drawStarShape,
  drawWoodPlanks,
  fillRoundedRect,
  INK_DARK,
} from '../drawing.js';

export const watchmakerScene = {
  id: 'watchmaker',
  plateCode: 'PLATE II',
  title: "The Watchmaker's Atelier",
  subtitle: 'Horology Loft · Amber Dusk',
  tier: 'standard',
  baseTimeSec: 165,
  warmTint: 'rgba(255, 206, 134, 0.07)',
  moteColor: 'rgba(255, 224, 152, 0.28)',
  differences: [
    {
      id: 'wm-moon',
      x: 274,
      y: 96,
      r: 23,
      label: 'Crescent moon in the arched window turned into a full moon',
      regionHint: 'the twilight sky seen through the arched workshop window',
    },
    {
      id: 'wm-clock',
      x: 84,
      y: 168,
      r: 25,
      label: 'Grandfather clock dial changed from 4:00 to 8:15',
      regionHint: 'the tall mahogany grandfather clock on the left wall',
    },
    {
      id: 'wm-key',
      x: 168,
      y: 232,
      r: 22,
      label: 'Ornate brass winding key missing from the wooden wall peg',
      regionHint: 'the peg rail between the grandfather clock and the window',
    },
    {
      id: 'wm-watches',
      x: 464,
      y: 122,
      r: 23,
      label: 'Center pocket watch missing from the five-watch brass rack',
      regionHint: 'the upper brass watch rack on the right wall',
    },
    {
      id: 'wm-vial',
      x: 528,
      y: 204,
      r: 24,
      label: 'Tall ruby oil vial swapped for a squat amber apothecary flask',
      regionHint: 'the right oak wall shelf above the workbench',
    },
    {
      id: 'wm-lamp',
      x: 472,
      y: 294,
      r: 28,
      label: "Banker's desk lamp glass shade shifted from emerald to sapphire",
      regionHint: 'the glowing desk lamp on the right side of the bench',
    },
    {
      id: 'wm-gear',
      x: 292,
      y: 382,
      r: 26,
      label: 'Mainspring gear center jewel changed from crimson ruby to silver pin',
      regionHint: 'the precision brass gear assembly at the center of the workbench',
    },
    {
      id: 'wm-teacup',
      x: 126,
      y: 374,
      r: 24,
      label: 'Porcelain teacup handle reversed from right side to left side',
      regionHint: 'the steaming teacup on the left corner of the oak desk',
    },
  ],

  render(ctx, altered) {
    // 1. Warm paneled workshop back wall
    const wallGrad = ctx.createLinearGradient(0, 0, 0, 340);
    wallGrad.addColorStop(0, '#3a2a21');
    wallGrad.addColorStop(0.55, '#543c2e');
    wallGrad.addColorStop(1, '#3e2b20');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, 600, 340);

    // Subtle vertical wainscoting panels & architectural crown cornice
    ctx.strokeStyle = 'rgba(24, 14, 9, 0.36)';
    ctx.lineWidth = 1.4;
    for (let x = 24; x < 600; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 340);
      ctx.stroke();
    }
    fillRoundedRect(ctx, 0, 0, 600, 18, 0, '#2c1e16', INK_DARK, 1.4);
    ctx.fillStyle = '#c89b4b';
    ctx.fillRect(0, 17, 600, 2);
    // Warm horizontal chair-rail trim across workshop wall
    fillRoundedRect(ctx, 0, 294, 600, 9, 0, '#4a3224', INK_DARK, 1.2);
    // Soft twilight moonlight cast softly from the arched window
    drawLightShaft(ctx, 266, 128, 250, 345, 52, 88, 'rgba(164, 198, 255, 0.09)', 'rgba(164, 198, 255, 0)');

    // 2. Tall Arched Mullioned Window (Center-Left)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(204, 270);
    ctx.lineTo(204, 114);
    ctx.arc(266, 114, 62, Math.PI, 0, false);
    ctx.lineTo(328, 270);
    ctx.closePath();
    ctx.clip();

    // Twilight indigo-to-apricot sky
    const sky = ctx.createLinearGradient(0, 50, 0, 270);
    sky.addColorStop(0, '#172340');
    sky.addColorStop(0.58, '#3d4c73');
    sky.addColorStop(0.84, '#b87654');
    sky.addColorStop(1, '#e6a86a');
    ctx.fillStyle = sky;
    ctx.fillRect(200, 48, 134, 226);

    // Tiny stars
    [
      [226, 84],
      [246, 72],
      [304, 80],
      [294, 114],
      [232, 128],
    ].forEach(([sx, sy]) => drawStarShape(ctx, sx, sy, 4, 3, 1.1, '#fff3c4'));

    // Moon (DIFFERENCE 1: Crescent moon vs Full moon)
    ctx.fillStyle = '#fce8a4';
    ctx.beginPath();
    ctx.arc(274, 96, 13, 0, Math.PI * 2);
    ctx.fill();
    if (!altered) {
      ctx.fillStyle = '#223052';
      ctx.beginPath();
      ctx.arc(280, 93, 11, 0, Math.PI * 2);
      ctx.fill();
    }

    // European gabled rooftops silhouette
    ctx.fillStyle = '#1f2336';
    ctx.beginPath();
    ctx.moveTo(200, 270);
    ctx.lineTo(200, 212);
    ctx.lineTo(222, 192);
    ctx.lineTo(244, 212);
    ctx.lineTo(256, 212);
    ctx.lineTo(272, 178);
    ctx.lineTo(286, 212);
    ctx.lineTo(304, 198);
    ctx.lineTo(332, 218);
    ctx.lineTo(332, 270);
    ctx.closePath();
    ctx.fill();

    // Lit amber cottage windows in distance
    ctx.fillStyle = '#f6c76d';
    [
      [218, 224],
      [226, 224],
      [270, 218],
      [304, 224],
    ].forEach(([wx, wy]) => ctx.fillRect(wx, wy, 5, 7));
    ctx.restore();

    // Window timber frame & mullions
    ctx.strokeStyle = '#2c1e16';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(204, 270);
    ctx.lineTo(204, 114);
    ctx.arc(266, 114, 62, Math.PI, 0, false);
    ctx.lineTo(328, 270);
    ctx.closePath();
    ctx.stroke();

    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(266, 52);
    ctx.lineTo(266, 270);
    ctx.moveTo(204, 138);
    ctx.lineTo(328, 138);
    ctx.moveTo(204, 204);
    ctx.lineTo(328, 204);
    ctx.stroke();
    fillRoundedRect(ctx, 194, 268, 144, 11, 3, '#6c4932', INK_DARK, 1.6);

    // 3. Tall Mahogany Grandfather Clock (Left) (DIFFERENCE 2: 4:00 vs 8:15)
    fillRoundedRect(ctx, 44, 108, 80, 232, 6, '#5c3422', INK_DARK, 2);
    // Ornamental pediment hood
    ctx.fillStyle = '#6c3e28';
    ctx.beginPath();
    ctx.moveTo(38, 114);
    ctx.quadraticCurveTo(84, 72, 130, 114);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Brass finial
    ctx.fillStyle = '#e5be6a';
    ctx.beginPath();
    ctx.arc(84, 86, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pendulum glass window
    fillRoundedRect(ctx, 59, 214, 50, 104, 4, '#241610', '#b88c42', 1.6);
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(84, 218);
    ctx.lineTo(84, 292);
    ctx.stroke();
    ctx.fillStyle = '#f0ca75';
    ctx.beginPath();
    ctx.arc(84, 294, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Clock face
    if (!altered) {
      drawClockFace(ctx, 84, 168, 24, 120, 0, '#d9ab56', '#fbf0d4');
    } else {
      drawClockFace(ctx, 84, 168, 24, 248, 90, '#d9ab56', '#fbf0d4');
    }

    // 4. Framed Gear Blueprint & Peg Rail between Clock and Window (DIFFERENCE 3: Brass key on peg)
    fillRoundedRect(ctx, 140, 124, 50, 62, 3, '#213a52', '#c79a4b', 2);
    ctx.strokeStyle = 'rgba(182, 224, 255, 0.72)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(165, 152, 14, 0, Math.PI * 2);
    ctx.arc(165, 152, 6, 0, Math.PI * 2);
    ctx.moveTo(148, 174);
    ctx.lineTo(182, 174);
    ctx.stroke();

    // Wooden peg rail
    fillRoundedRect(ctx, 142, 206, 52, 10, 2, '#7d5437', INK_DARK, 1.4);
    [154, 168, 182].forEach((px) => {
      ctx.fillStyle = '#c89b4b';
      ctx.beginPath();
      ctx.arc(px, 211, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });
    // Small brass tweezers hanging on left peg
    ctx.strokeStyle = '#c5c7cc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(154, 213);
    ctx.lineTo(150, 240);
    ctx.moveTo(154, 213);
    ctx.lineTo(158, 240);
    ctx.stroke();

    // Ornate brass key hanging on center peg (present on left, missing on right)
    if (!altered) {
      ctx.save();
      ctx.translate(168, 213);
      ctx.strokeStyle = '#f2cb72';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 7, 5.5, 0, Math.PI * 2);
      ctx.moveTo(0, 12.5);
      ctx.lineTo(0, 32);
      ctx.moveTo(0, 25);
      ctx.lineTo(6, 25);
      ctx.moveTo(0, 30);
      ctx.lineTo(5, 30);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Upper Brass Pocket-Watch Display Rack (Right Wall) (DIFFERENCE 4: 5 watches vs 4 watches)
    fillRoundedRect(ctx, 358, 76, 210, 12, 3, '#6e4930', INK_DARK, 1.6);
    ctx.fillStyle = '#d4a34a';
    ctx.fillRect(364, 84, 198, 4);

    const watchXs = altered ? [384, 424, 504, 544] : [384, 424, 464, 504, 544];
    watchXs.forEach((wx, idx) => {
      ctx.strokeStyle = '#b98b3a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wx, 88);
      ctx.lineTo(wx, 108);
      ctx.stroke();
      const rim = idx % 2 === 0 ? '#e3b85f' : '#c6ccd4';
      drawClockFace(ctx, wx, 122, 13, 35 + idx * 58, 120 + idx * 45, rim, '#faf1dc');
    });

    // 6. Middle Oak Wall Shelf with Books & Apothecary Vials (DIFFERENCE 5: ruby tall bottle vs amber squat flask)
    fillRoundedRect(ctx, 354, 224, 220, 13, 2, '#7d5336', INK_DARK, 1.6);
    // Shelf brackets
    fillRoundedRect(ctx, 370, 237, 10, 22, 2, '#4a3120', INK_DARK, 1.3);
    fillRoundedRect(ctx, 548, 237, 10, 22, 2, '#4a3120', INK_DARK, 1.3);

    drawBookRow(ctx, 366, 224, [
      { w: 14, h: 48, color: '#7b2f2a' },
      { w: 12, h: 42, color: '#2b4d44' },
      { w: 16, h: 52, color: '#39486b' },
      { w: 13, h: 44, color: '#8f5f2d' },
      { w: 15, h: 49, color: '#5b364f' },
    ]);

    // Small brass oil can
    fillRoundedRect(ctx, 456, 198, 24, 26, 4, '#c79642', INK_DARK, 1.4);
    ctx.beginPath();
    ctx.moveTo(468, 198);
    ctx.lineTo(468, 180);
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Blue glass flask
    fillRoundedRect(ctx, 492, 196, 18, 28, 6, '#3c7da8', INK_DARK, 1.4);
    fillRoundedRect(ctx, 497, 187, 8, 9, 2, '#c89b6e', INK_DARK, 1.2);

    // Vial (DIFFERENCE 5)
    if (!altered) {
      // Tall slender crimson ruby bottle
      fillRoundedRect(ctx, 521, 178, 15, 46, 5, '#b83232', INK_DARK, 1.5);
      fillRoundedRect(ctx, 524, 170, 9, 9, 2, '#d8b48a', INK_DARK, 1.2);
      ctx.fillStyle = 'rgba(255, 220, 220, 0.35)';
      ctx.fillRect(524, 184, 3, 34);
    } else {
      // Squat round amber apothecary bottle
      ctx.fillStyle = '#d9892b';
      ctx.beginPath();
      ctx.arc(528, 209, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      fillRoundedRect(ctx, 523, 190, 10, 8, 2, '#d8b48a', INK_DARK, 1.2);
      ctx.fillStyle = 'rgba(255, 244, 205, 0.45)';
      ctx.beginPath();
      ctx.arc(523, 205, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Heavy Oak Horologist's Workbench Surface (Foreground)
    drawWoodPlanks(ctx, 0, 326, 600, 154, '#9a6840', '#633e24', 6);
    ctx.fillStyle = '#472a18';
    ctx.fillRect(0, 324, 600, 5);

    // Warm desk lamp light pool across workbench
    drawLightShaft(ctx, 464, 304, 412, 470, 26, 130, 'rgba(255, 232, 152, 0.32)', 'rgba(255, 215, 118, 0.02)');

    // Green felt cutting mat in center of desk
    fillRoundedRect(ctx, 186, 342, 226, 112, 6, '#23473c', '#c8a15a', 1.8);
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = 206; gx < 406; gx += 20) {
      ctx.beginPath();
      ctx.moveTo(gx, 348);
      ctx.lineTo(gx, 448);
      ctx.stroke();
    }

    // 8. Precision Brass Gears on Desk Mat (DIFFERENCE 7: Center jewel crimson ruby vs silver pin)
    drawSoftShadow(ctx, 292, 388, 34, 12, 0.35);
    drawBrassGear(ctx, 244, 414, 22, 9, 0.3, '#cfa04c', '#23473c');
    drawBrassGear(ctx, 348, 410, 20, 8, 0.8, '#d4a34a', '#23473c');
    drawBrassGear(ctx, 292, 382, 34, 12, 0.15, '#e2b75e', '#23473c');

    // Center jewel override (crimson ruby vs bright silver stud)
    ctx.fillStyle = altered ? '#cfd9e3' : '#d63131';
    ctx.beginPath();
    ctx.arc(292, 382, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(289.5, 379.5, 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Jeweler's brass screwdriver, coiled mainspring & wooden watchmaker's tray on desk
    ctx.strokeStyle = '#c8ced6';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(204, 360);
    ctx.lineTo(246, 368);
    ctx.stroke();
    fillRoundedRect(ctx, 194, 355, 24, 9, 3, '#a44332', INK_DARK, 1.3);

    // Coiled brass watch spring on upper-right of cutting mat
    ctx.strokeStyle = '#e8c16c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 6; a += 0.25) {
      const sr = 2 + a * 0.62;
      const px = 382 + Math.cos(a) * sr;
      const py = 368 + Math.sin(a) * sr;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Open crimson velvet watch box on lower-left desk foreground
    drawSoftShadow(ctx, 64, 444, 34, 8, 0.34);
    fillRoundedRect(ctx, 34, 412, 58, 30, 4, '#592328', '#c89b4b', 1.4);
    fillRoundedRect(ctx, 40, 417, 46, 20, 3, '#822b33', INK_DARK, 1.1);
    ctx.fillStyle = '#e8c16c';
    ctx.beginPath();
    ctx.arc(63, 427, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Jeweler's brass monocle loupe resting near bottom-right desk foreground
    drawSoftShadow(ctx, 540, 444, 20, 6, 0.32);
    ctx.fillStyle = '#3b2c22';
    ctx.beginPath();
    ctx.ellipse(538, 438, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e5be6a';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.fillStyle = 'rgba(176, 224, 242, 0.55)';
    ctx.beginPath();
    ctx.ellipse(538, 436, 10, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // 9. Steaming Porcelain Teacup on Left Corner (DIFFERENCE 8: Handle right vs left)
    drawSoftShadow(ctx, 126, 398, 28, 9, 0.32);
    // Saucer
    ctx.fillStyle = '#efe5d1';
    ctx.beginPath();
    ctx.ellipse(126, 392, 28, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Teacup handle (right side on left plate, left side on right plate)
    ctx.strokeStyle = '#efe5d1';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    if (!altered) {
      ctx.arc(143, 375, 8.5, -Math.PI * 0.5, Math.PI * 0.5);
    } else {
      ctx.arc(109, 375, 8.5, Math.PI * 0.5, Math.PI * 1.5);
    }
    ctx.stroke();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Cup body
    ctx.fillStyle = '#f7efe0';
    ctx.beginPath();
    ctx.roundRect(108, 362, 36, 28, [3, 3, 14, 14]);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Cobalt decorative rim band
    ctx.fillStyle = '#315d8a';
    ctx.fillRect(110, 368, 32, 4);
    // Tea surface
    ctx.fillStyle = '#8a4c22';
    ctx.beginPath();
    ctx.ellipse(126, 363, 15, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Delicate rising steam curls
    ctx.strokeStyle = 'rgba(255, 248, 232, 0.45)';
    ctx.lineWidth = 1.6;
    [120, 131].forEach((sx, idx) => {
      ctx.beginPath();
      ctx.moveTo(sx, 355);
      ctx.bezierCurveTo(sx - 5, 344, sx + 6, 336, sx - 2, 324 - idx * 4);
      ctx.stroke();
    });

    // 10. Banker's Brass Desk Lamp (Right) (DIFFERENCE 6: Emerald vs Sapphire shade)
    drawSoftShadow(ctx, 488, 412, 38, 12, 0.38);
    // Base
    ctx.fillStyle = '#c89844';
    ctx.beginPath();
    ctx.ellipse(492, 404, 34, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Curved brass stem
    ctx.strokeStyle = '#d9ab56';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(492, 398);
    ctx.bezierCurveTo(500, 346, 496, 314, 474, 294);
    ctx.stroke();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Banker's glass shade
    const shadeGrad = ctx.createLinearGradient(434, 274, 498, 308);
    if (!altered) {
      shadeGrad.addColorStop(0, '#5be09d');
      shadeGrad.addColorStop(0.55, '#258759');
      shadeGrad.addColorStop(1, '#124d33');
    } else {
      shadeGrad.addColorStop(0, '#6bb8ff');
      shadeGrad.addColorStop(0.55, '#2764b3');
      shadeGrad.addColorStop(1, '#153466');
    }
    ctx.fillStyle = shadeGrad;
    ctx.beginPath();
    ctx.moveTo(434, 306);
    ctx.quadraticCurveTo(458, 268, 502, 286);
    ctx.lineTo(494, 312);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Warm filament glow under shade
    drawLanternGlow(ctx, 466, 310, 52, 'rgba(255, 245, 190, 0.72)', 'rgba(255, 214, 110, 0.18)');
  },
};
