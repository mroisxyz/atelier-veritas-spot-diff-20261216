// Plate V: The Candlelit Apothecary (HARD · 10 subtle differences — SHOT 1 COVER MASTERPIECE).

import {
  drawCandle,
  drawContactShadow,
  drawGlowHalo,
  drawLeatherBook,
  drawLightBeam,
  drawPlateFinish,
  drawPotionBottle,
  drawShadedPanel,
  drawSleepingCat,
  drawWoodShelf,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const alchemistApothecary = {
  id: 'candlelit-apothecary',
  plateCode: 'PLATE V',
  title: 'The Candlelit Apothecary',
  subtitle: 'Glowing Elixirs · Gothic Moonbeam',
  tier: 'hard',
  baseTimeSec: 170,
  differences: [
    { id: 'ap-moon', x: 244, y: 108, r: 24, type: 'craft', label: 'Harvest moon turned full above midnight gable', regionHint: 'leaded gothic windowpane' },
    { id: 'ap-alembic', x: 246, y: 318, r: 26, type: 'hue', label: 'Alembic elixir glows sapphire instead of emerald', regionHint: 'bubbling copper still on oak counter' },
    { id: 'ap-scale', x: 356, y: 294, r: 26, hitBox: [324, 266, 388, 324], type: 'craft', label: 'Brass apothecary balance tilted left', regionHint: 'right of bubbling copper alembic' },
    { id: 'ap-candle', x: 164, y: 294, r: 24, type: 'omission', label: 'Tall beeswax taper snuffed out beside alembic', regionHint: 'left edge of central oak workbench' },
    { id: 'ap-owl', x: 520, y: 66, r: 24, type: 'stowaway', label: 'Tiny perched barn owl vanished from cabinet cornice', regionHint: 'top right walnut shelf molding' },
    { id: 'ap-bottle', x: 84, y: 122, r: 24, type: 'craft', label: 'Tall emerald flask swapped for round amber bottle', regionHint: 'upper-left apothecary shelf' },
    { id: 'ap-label', x: 422, y: 132, r: 24, type: 'glyph', label: 'Parchment vial tag reads ELXIR instead of ELIXIR', regionHint: 'right upper potion shelf center' },
    { id: 'ap-herbs', x: 476, y: 68, r: 24, type: 'omission', label: 'Middle dried lavender bundle missing from rafter', regionHint: 'hanging herbs above right potion rack' },
    { id: 'ap-grimoire', x: 122, y: 404, r: 28, hitBox: [82, 376, 162, 434], type: 'glyph', label: 'Open herbal grimoire shows crescent instead of sun', regionHint: 'open leather book lower-left workbench' },
    { id: 'ap-cat', x: 492, y: 394, r: 28, hitBox: [454, 360, 532, 424], type: 'craft', label: 'Sleeping apothecary cat tail curled upright', regionHint: 'velvet cushion lower-right counter' },
  ],

  render(ctx, diff) {
    // Rich warm shadowed walnut apothecary interior
    fillBackdrop(ctx, 0, 0, 600, 344, [
      [0, '#24140e'],
      [0.45, '#3b2116'],
      [1, '#21110b'],
    ], 'mahogany', 0.48);

    // Ceiling timber beam & hanging dried lavender/herb bundles (ap-herbs)
    drawShadedPanel(ctx, 0, 0, 600, 24, 0, '#4f2f1e', '#26140c');
    const drawHerbBundle = (hx, hy, tint) => {
      ctx.strokeStyle = '#c8a35a'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(hx, 24); ctx.lineTo(hx, hy - 14); ctx.stroke();
      for (const [dx, len] of [[-5, 24], [0, 28], [5, 22]]) {
        ctx.strokeStyle = '#486b44'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(hx, hy - 12); ctx.lineTo(hx + dx * 1.4, hy + len - 12); ctx.stroke();
        ctx.fillStyle = tint;
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); ctx.arc(hx + dx * (0.9 + k * 0.2), hy + 4 + k * 5, 2.6, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.fillStyle = '#d9b056'; ctx.fillRect(hx - 4, hy - 13, 8, 3);
    };
    drawHerbBundle(438, 62, '#9e76c4');
    if (!diff('ap-herbs')) drawHerbBundle(476, 66, '#b084d9');
    drawHerbBundle(556, 60, '#d99c52');

    // Arched Gothic Moonlit Window with Starry Rooftops & Moonlight Shaft (ap-moon)
    ctx.save();
    ctx.beginPath();
    ctx.arc(244, 140, 56, Math.PI, 0);
    ctx.lineTo(300, 274);
    ctx.lineTo(188, 274);
    ctx.closePath();
    const sky = ctx.createLinearGradient(244, 84, 244, 274);
    sky.addColorStop(0, '#0e1633');
    sky.addColorStop(0.55, '#203263');
    sky.addColorStop(1, '#485b85');
    ctx.fillStyle = sky; ctx.fill();
    ctx.clip();
    // Stars
    ctx.fillStyle = 'rgba(255, 248, 218, 0.85)';
    for (const [sx, sy, sr] of [[204, 114, 1.4], [282, 108, 1.3], [268, 146, 1.2], [216, 154, 1.1], [234, 174, 1.3], [278, 178, 1.1]]) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    // Luminous Moon (ap-moon)
    drawGlowHalo(ctx, 244, 108, 36, 'rgba(255, 242, 190, 0.5)', 'rgba(170, 200, 255, 0.16)');
    ctx.fillStyle = '#fff2c2';
    ctx.beginPath(); ctx.arc(244, 108, 13, 0, Math.PI * 2); ctx.fill();
    if (!diff('ap-moon')) {
      ctx.fillStyle = '#142045';
      ctx.beginPath(); ctx.arc(250, 105, 11.5, 0, Math.PI * 2); ctx.fill();
    }
    // Medieval apothecary quarter rooftops & warm attic lights
    ctx.fillStyle = '#13182b';
    ctx.beginPath();
    ctx.moveTo(186, 274); ctx.lineTo(186, 224); ctx.lineTo(210, 204); ctx.lineTo(234, 228);
    ctx.lineTo(256, 194); ctx.lineTo(278, 224); ctx.lineTo(302, 214); ctx.lineTo(302, 274); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffcf66';
    for (const [wx, wy] of [[205, 236], [214, 236], [252, 224], [280, 240], [289, 240]]) ctx.fillRect(wx, wy, 5, 7);
    ctx.restore();
    // Gothic stone/oak window trim & diamond leaded mullions
    ctx.strokeStyle = '#785232'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(244, 140, 56, Math.PI, 0); ctx.lineTo(300, 274); ctx.lineTo(188, 274); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = 'rgba(120, 82, 50, 0.72)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(244, 84); ctx.lineTo(244, 274);
    ctx.moveTo(188, 176); ctx.lineTo(300, 176);
    ctx.stroke();
    drawShadedPanel(ctx, 180, 272, 128, 9, 2, '#825938', '#472c18');

    // Volumetric cool-silver moonlight beam diagonal across workbench
    drawLightBeam(ctx, 250, 140, 320, 440, 88, 195, 'rgba(186, 212, 255, 0.16)', 5501);

    // LEFT APOTHECARY CABINET SHELVES (ap-bottle)
    drawWoodShelf(ctx, 26, 148, 142, 10);
    drawWoodShelf(ctx, 26, 248, 142, 10);
    // Upper-left shelf: glowing bottles & leather tomes
    drawLeatherBook(ctx, 34, 102, 13, 46, '#7a292e', '#e5bd64', 0, 'star');
    drawLeatherBook(ctx, 48, 108, 12, 40, '#2c5947', '#e5bd64');
    if (diff('ap-bottle')) {
      drawPotionBottle(ctx, 84, 148, 24, 30, '#e39a34', 'rgba(255,188,82,0.32)', 'round', true);
    } else {
      drawPotionBottle(ctx, 84, 148, 16, 44, '#38b57c', 'rgba(84,235,165,0.32)', 'tall', true);
    }
    drawPotionBottle(ctx, 114, 148, 18, 34, '#8d52c4', 'rgba(176,120,255,0.28)', 'flask', true);
    drawPotionBottle(ctx, 144, 148, 19, 28, '#c94448', 'rgba(255,105,105,0.26)', 'round', true);
    // Lower-left shelf: mortar, ceramic jars & glowing amber vial
    drawPotionBottle(ctx, 50, 248, 20, 34, '#e5a43b', 'rgba(255,198,90,0.34)', 'round', true);
    drawPotionBottle(ctx, 82, 248, 16, 40, '#3a87bf', 'rgba(90,180,255,0.28)', 'tall', true);
    // Carved stone mortar & wooden pestle
    drawContactShadow(ctx, 128, 248, 20, 4, 0.36);
    ctx.strokeStyle = '#9c6e44'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(126, 232); ctx.lineTo(142, 214); ctx.stroke();
    ctx.fillStyle = '#9e978e';
    ctx.beginPath(); ctx.arc(128, 230, 17, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    drawShadedPanel(ctx, 116, 244, 24, 5, 2, '#b0a99f', '#6b645c');

    // RIGHT APOTHECARY CABINET SHELVES (ap-owl, ap-label)
    drawWoodShelf(ctx, 326, 152, 246, 10);
    drawWoodShelf(ctx, 326, 250, 246, 10);
    // Tiny perched barn owl on upper-right cornice (ap-owl)
    if (!diff('ap-owl')) {
      ctx.save();
      ctx.translate(520, 68);
      ctx.fillStyle = '#d8c5a8';
      ctx.beginPath(); ctx.ellipse(0, 4, 10, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.stroke();
      ctx.fillStyle = '#f8f1e4';
      ctx.beginPath(); ctx.arc(0, -6, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1a1410';
      ctx.beginPath(); ctx.arc(-3, -6, 1.7, 0, Math.PI * 2); ctx.arc(3, -6, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e09d38';
      ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(2, -3); ctx.lineTo(0, 1); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // Upper-right glowing potion collection + labelled Elixir (ap-label)
    drawPotionBottle(ctx, 352, 152, 18, 36, '#3fb885', 'rgba(84,235,170,0.34)', 'flask', true);
    drawPotionBottle(ctx, 384, 152, 16, 30, '#d95462', 'rgba(255,112,126,0.28)', 'round', true);
    drawPotionBottle(ctx, 422, 152, 30, 46, '#e8a23c', 'rgba(255,198,96,0.40)', 'tall', true, diff('ap-label') ? 'ELXIR' : 'ELIXIR');
    drawPotionBottle(ctx, 462, 152, 18, 34, '#568be0', 'rgba(110,175,255,0.30)', 'round', true);
    drawLeatherBook(ctx, 488, 106, 13, 46, '#3c4d7a', '#e5bd64', 0, 'moon');
    drawLeatherBook(ctx, 502, 112, 12, 40, '#853238', '#e5bd64');
    drawLeatherBook(ctx, 515, 108, 14, 44, '#2d5c46', '#e5bd64');
    drawLeatherBook(ctx, 532, 114, 12, 38, '#7a5828', '#e5bd64', 10);

    // Lower-right apothecary spice drawers & jars
    for (let i = 0; i < 4; i++) {
      const dx = 338 + i * 36;
      drawShadedPanel(ctx, dx, 212, 32, 36, 3, '#6e4328', '#3e2313', '#a67b3c', 0.9);
      ctx.fillStyle = '#e8c474'; ctx.beginPath(); ctx.arc(dx + 16, 230, 3, 0, Math.PI * 2); ctx.fill();
    }
    drawPotionBottle(ctx, 504, 250, 20, 34, '#9a54c9', 'rgba(182,118,255,0.32)', 'flask', true);
    drawPotionBottle(ctx, 538, 250, 18, 38, '#3eb58a', 'rgba(84,235,175,0.30)', 'tall', true);

    // WARM OAK APOTHECARY COUNTERTOP
    fillBackdrop(ctx, 0, 336, 600, 144, [[0, '#784e30'], [0.45, '#59361f'], [1, '#331c0f']], 'oak', 0.45);
    drawShadedPanel(ctx, 0, 332, 600, 7, 0, '#9c6c44', '#57361e', SOFT_INK, 0.85);

    // Warm candlelight pool on left workbench (ap-candle)
    drawCandle(ctx, 164, 342, 36, !diff('ap-candle'), 76);
    drawCandle(ctx, 424, 344, 26, true, 64);

    // BUBBLING COPPER & GLASS DISTILLATION ALEMBIC (ap-alembic)
    drawContactShadow(ctx, 246, 358, 42, 9, 0.40);
    // Copper tripod & tiny spirit burner flame
    ctx.strokeStyle = '#c48342'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(222, 356); ctx.lineTo(234, 332); ctx.moveTo(270, 356); ctx.lineTo(258, 332); ctx.stroke();
    drawGlowHalo(ctx, 246, 348, 24, 'rgba(255, 196, 94, 0.5)');
    ctx.fillStyle = '#ffbe4a'; ctx.beginPath(); ctx.ellipse(246, 348, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    // Glowing alembic glass bulb (ap-alembic)
    const isBlueElixir = diff('ap-alembic');
    drawGlowHalo(ctx, 246, 316, 48, isBlueElixir ? 'rgba(82, 168, 255, 0.45)' : 'rgba(72, 232, 152, 0.45)');
    ctx.beginPath(); ctx.arc(246, 316, 24, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(220, 244, 255, 0.24)'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = isBlueElixir ? '#3b88e0' : '#32b87c';
    ctx.fillRect(220, 312, 52, 34);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.ellipse(246, 312, 22, 4, 0, 0, Math.PI * 2); ctx.fill();
    for (const [bx, by, br] of [[239, 326, 2.6], [250, 320, 2.0], [244, 304, 2.2]]) {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(24,18,14,0.6)'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(246, 316, 24, 0, Math.PI * 2); ctx.stroke();
    // Copper helmet & condenser coil tube leading into collection flask
    drawShadedPanel(ctx, 234, 282, 24, 14, 6, '#e39e5c', '#85491c');
    ctx.strokeStyle = '#d99552'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(258, 288); ctx.quadraticCurveTo(294, 286, 294, 336); ctx.stroke();
    drawPotionBottle(ctx, 294, 358, 20, 30, isBlueElixir ? '#3b88e0' : '#32b87c', null, 'flask', false);

    // BRASS APOTHECARY BALANCE SCALE (ap-scale)
    drawContactShadow(ctx, 356, 352, 22, 5, 0.36);
    drawShadedPanel(ctx, 340, 344, 32, 8, 3, '#ecc872', '#8c6120');
    drawShadedPanel(ctx, 353, 278, 6, 68, 2, '#e8c474', '#855c1d');
    const tilt = diff('ap-scale') ? -0.24 : 0;
    ctx.save();
    ctx.translate(356, 282);
    ctx.rotate(tilt);
    drawShadedPanel(ctx, -32, -2.5, 64, 5, 2, '#f2d280', '#8f6524');
    for (const px of [-26, 26]) {
      ctx.strokeStyle = '#d6aa55'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(px, 2); ctx.lineTo(px - 8, 24); ctx.moveTo(px, 2); ctx.lineTo(px + 8, 24); ctx.stroke();
      ctx.fillStyle = '#e5bd64';
      ctx.beginPath(); ctx.arc(px, 24, 10, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
    }
    ctx.restore();

    // OPEN ILLUMINATED HERBAL GRIMOIRE ON LOWER LEFT (ap-grimoire)
    drawContactShadow(ctx, 134, 434, 62, 10, 0.38);
    drawShadedPanel(ctx, 76, 376, 116, 56, 4, '#6b2824', '#381210');
    drawShadedPanel(ctx, 82, 380, 52, 48, 2, '#f8eed8', '#dfd0b0', '#8c7250', 0.8);
    drawShadedPanel(ctx, 134, 380, 52, 48, 2, '#f5ebd2', '#d8c7a4', '#8c7250', 0.8);
    // Left page illuminated emblem (ap-grimoire)
    if (diff('ap-grimoire')) {
      ctx.fillStyle = '#486ca8';
      ctx.beginPath(); ctx.arc(108, 404, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#efe2c6';
      ctx.beginPath(); ctx.arc(113, 402, 9.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#d99832';
      ctx.beginPath(); ctx.arc(108, 404, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#d99832'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath(); ctx.moveTo(108 + Math.cos(a) * 11, 404 + Math.sin(a) * 11);
        ctx.lineTo(108 + Math.cos(a) * 15, 404 + Math.sin(a) * 15); ctx.stroke();
      }
    }
    // Right page handwritten lines
    ctx.strokeStyle = 'rgba(66, 44, 28, 0.52)'; ctx.lineWidth = 1.1;
    for (let ly = 390; ly <= 418; ly += 6) {
      ctx.beginPath(); ctx.moveTo(142, ly); ctx.lineTo(178, ly); ctx.stroke();
    }

    // VELVET CUSHION & SLEEPING TABBY CAT ON LOWER RIGHT (ap-cat)
    drawContactShadow(ctx, 492, 434, 52, 10, 0.42);
    const cg = ctx.createRadialGradient(486, 412, 6, 492, 420, 48);
    cg.addColorStop(0, '#9e3342'); cg.addColorStop(1, '#4f151e');
    ctx.beginPath(); ctx.ellipse(492, 420, 46, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = '#e5bd64'; ctx.lineWidth = 1.4; ctx.stroke();
    drawSleepingCat(ctx, 492, 416, '#cf7d3a', '#f2cfa2', false, diff('ap-cat'));

    // Foreground rich woven table runner, coiled parchment scroll, brass compass & glowing bottles
    drawShadedPanel(ctx, 212, 366, 190, 96, 4, '#591e28', '#330e15', '#c89b44', 1.2);
    ctx.strokeStyle = 'rgba(232, 196, 116, 0.35)'; ctx.lineWidth = 1;
    ctx.strokeRect(218, 372, 178, 84);
    // Tied parchment apothecary scroll
    drawContactShadow(ctx, 304, 424, 34, 6, 0.35);
    drawShadedPanel(ctx, 272, 408, 64, 15, 6, '#f7ecd2', '#c8b48c', SOFT_INK, 0.85);
    ctx.fillStyle = '#b83238'; ctx.fillRect(300, 408, 8, 15);
    ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(304, 416, 3.2, 0, Math.PI * 2); ctx.fill();
    // Glowing front-edge potion flasks & amber firefly lantern jar
    drawPotionBottle(ctx, 242, 444, 22, 36, '#d94c5a', 'rgba(255,105,120,0.34)', 'round', true);
    drawPotionBottle(ctx, 368, 444, 20, 34, '#44b888', 'rgba(92,235,175,0.34)', 'flask', true);
    drawPotionBottle(ctx, 304, 398, 18, 26, '#f2b844', 'rgba(255,220,118,0.45)', 'round', true);
    // Warm candlelight spill pools on oak countertop
    drawGlowHalo(ctx, 164, 356, 56, 'rgba(255, 204, 112, 0.24)');
    drawGlowHalo(ctx, 424, 356, 52, 'rgba(255, 204, 112, 0.24)');

    drawPlateFinish(ctx, 600, 480);
  },
};
