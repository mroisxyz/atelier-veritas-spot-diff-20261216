// Plate VI: The Sunken Glass Conservatory (HARD · 11 subtle differences — SHOT 3 OPTICAL LOUPE HERO).

import { getPattern } from '../materials.js';
import {
  drawContactShadow,
  drawGlowHalo,
  drawLightBeam,
  drawPlateFinish,
  drawShadedPanel,
  fillBackdrop,
  SOFT_INK,
} from '../painter.js';

export const sunkenConservatory = {
  id: 'sunken-conservatory',
  plateCode: 'PLATE VI',
  title: 'The Sunken Glass Conservatory',
  subtitle: 'Bioluminescent Reef · Brass Bathysphere',
  tier: 'hard',
  baseTimeSec: 175,
  differences: [
    { id: 'sc-gauge', x: 56, y: 174, r: 24, type: 'time', label: 'Brass pressure needle deflected into amber zone', regionHint: 'left riveted iron wall depth gauge' },
    { id: 'sc-jelly', x: 468, y: 132, r: 24, type: 'omission', label: 'Translucent moon jellyfish vanished near surface', regionHint: 'upper-right kelp canopy water' },
    { id: 'sc-turtle', x: 310, y: 184, r: 26, type: 'hue', label: 'Sea turtle shell tiles shifted amber to mint', regionHint: 'swimming sea turtle upper center' },
    { id: 'sc-fish', x: 204, y: 246, r: 24, type: 'craft', label: 'Banded angelfish missing dorsal stripe', regionHint: 'mid-left sunlit underwater column' },
    { id: 'sc-starfish', x: 128, y: 314, r: 24, type: 'omission', label: 'Crimson starfish absent from coral rock', regionHint: 'lower-left reef ledge inside tank' },
    { id: 'sc-amphora', x: 274, y: 304, r: 26, type: 'craft', label: 'Ancient terracotta amphora missing right handle', regionHint: 'sunken Greek jar on sandy seafloor' },
    { id: 'sc-pearl', x: 416, y: 316, r: 22, type: 'omission', label: 'Glowing white pearl missing inside giant clam', regionHint: 'lavender oyster shell lower-right seafloor' },
    { id: 'sc-porthole', x: 534, y: 248, r: 28, hitBox: [498, 224, 566, 274], type: 'craft', label: 'Brass observation porthole latch unlocked', regionHint: 'round brass window on right iron wall' },
    { id: 'sc-orb', x: 146, y: 404, r: 24, type: 'glyph', label: 'Glowing diving-bell lantern crosshair turned ring', regionHint: 'brass pedestal lower-left gallery' },
    { id: 'sc-compass', x: 454, y: 412, r: 22, type: 'omission', label: 'Pocket brass compass missing beside field logbook', regionHint: 'dark gallery bench lower right' },
    { id: 'sc-kelp', x: 506, y: 204, r: 24, type: 'stowaway', label: 'Golden seahorse tucked beside right kelp frond', regionHint: 'tall swaying kelp stalk on right' },
  ],

  render(ctx, diff) {
    // Riveted deep charcoal bathysphere observatory wall
    fillBackdrop(ctx, 0, 0, 600, 480, [
      [0, '#1e2428'],
      [0.5, '#2b3236'],
      [1, '#161b1e'],
    ], 'stone', 0.25);

    // Grand Arched Aquamarine Observatory Tank
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(92, 344);
    ctx.lineTo(92, 134);
    ctx.quadraticCurveTo(92, 74, 152, 74);
    ctx.lineTo(448, 74);
    ctx.quadraticCurveTo(508, 74, 508, 134);
    ctx.lineTo(508, 344);
    ctx.closePath();
    const water = ctx.createLinearGradient(300, 74, 300, 344);
    water.addColorStop(0, '#3699a8');
    water.addColorStop(0.5, '#1d6b80');
    water.addColorStop(1, '#103e52');
    ctx.fillStyle = water;
    ctx.fill();
    ctx.clip();

    // Volumetric underwater sunlight shafts & shimmering caustics
    drawLightBeam(ctx, 184, 70, 232, 344, 62, 130, 'rgba(166, 248, 245, 0.26)', 6601);
    drawLightBeam(ctx, 354, 70, 410, 344, 54, 120, 'rgba(150, 240, 248, 0.22)', 6602);
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = getPattern(ctx, 'caustics');
    ctx.fillRect(92, 74, 416, 270);
    ctx.restore();

    // Distant sunken reef silhouettes
    ctx.fillStyle = 'rgba(12, 48, 66, 0.45)';
    ctx.beginPath();
    ctx.moveTo(92, 344); ctx.lineTo(92, 260); ctx.quadraticCurveTo(175, 224, 248, 274);
    ctx.quadraticCurveTo(340, 230, 428, 266); ctx.lineTo(508, 240); ctx.lineTo(508, 344); ctx.closePath();
    ctx.fill();

    // Sandy sunlit seafloor
    const sand = ctx.createLinearGradient(300, 308, 300, 344);
    sand.addColorStop(0, '#e3cfa4'); sand.addColorStop(1, '#a88c5e');
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(92, 344); ctx.lineTo(92, 322); ctx.quadraticCurveTo(220, 308, 340, 320);
    ctx.quadraticCurveTo(430, 310, 508, 324); ctx.lineTo(508, 344); ctx.closePath();
    ctx.fill();

    // Rising translucent pearl bubbles
    ctx.strokeStyle = 'rgba(210, 250, 255, 0.55)'; ctx.lineWidth = 1.1;
    for (const [bx, by, br] of [[248, 128, 3.2], [256, 162, 2.2], [244, 198, 2.8], [362, 146, 3.5], [354, 190, 2.4], [366, 232, 2.8]]) {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
    }

    // Swaying emerald kelp fronds on left and right
    const drawKelp = (kx, h) => {
      ctx.strokeStyle = '#2d7a5e'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(kx, 336);
      ctx.bezierCurveTo(kx - 12, 336 - h * 0.35, kx + 14, 336 - h * 0.7, kx - 4, 336 - h);
      ctx.stroke();
      ctx.fillStyle = '#3c9674';
      for (let i = 1; i <= 5; i++) {
        const y = 336 - i * (h / 5.5);
        const side = i % 2 ? 1 : -1;
        ctx.beginPath(); ctx.ellipse(kx + side * 9, y, 8, 3.8, side * 0.35, 0, Math.PI * 2); ctx.fill();
      }
    };
    drawKelp(116, 155);
    drawKelp(474, 178);
    // Golden seahorse stowaway on right kelp (sc-kelp)
    if (diff('sc-kelp')) {
      ctx.fillStyle = '#f2c152';
      ctx.beginPath(); ctx.arc(500, 198, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f2c152'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(500, 202); ctx.quadraticCurveTo(494, 212, 502, 218); ctx.stroke();
      ctx.fillStyle = '#20160c'; ctx.beginPath(); ctx.arc(498, 197, 1.1, 0, Math.PI * 2); ctx.fill();
    }

    // Bioluminescent Jellyfish pair (sc-jelly)
    const drawJelly = (jx, jy, col, glow) => {
      drawGlowHalo(ctx, jx, jy, 28, glow);
      ctx.strokeStyle = col; ctx.lineWidth = 1.2;
      for (const tx of [-7, -2, 3, 7]) {
        ctx.beginPath(); ctx.moveTo(jx + tx, jy + 4); ctx.quadraticCurveTo(jx + tx + 3, jy + 16, jx + tx - 2, jy + 26); ctx.stroke();
      }
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(jx, jy + 4, 12, Math.PI, 0); ctx.closePath(); ctx.fill();
    };
    drawJelly(438, 166, 'rgba(232, 162, 224, 0.85)', 'rgba(232, 150, 240, 0.35)');
    if (!diff('sc-jelly')) drawJelly(468, 122, 'rgba(150, 240, 232, 0.85)', 'rgba(130, 248, 240, 0.35)');
    drawJelly(482, 186, 'rgba(232, 162, 224, 0.78)', 'rgba(232, 150, 240, 0.28)');

    // Swimming Sea Turtle (sc-turtle)
    ctx.save();
    ctx.translate(310, 184);
    ctx.fillStyle = '#3f8c68';
    ctx.beginPath(); ctx.ellipse(-18, 10, 12, 5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(16, 10, 12, 5, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(26, -2, 9, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#285e46';
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.fillStyle = diff('sc-turtle') ? '#74f0c4' : '#e8b654';
    for (const [sx, sy] of [[-9, -3], [0, -5], [9, -3], [-5, 4], [5, 4]]) {
      ctx.beginPath(); ctx.arc(sx, sy, 3.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#18241e'; ctx.beginPath(); ctx.arc(29, -3, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Tropical Banded Angelfish (sc-fish) & smaller companion
    const drawFish = (fx, fy, s, stripes) => {
      ctx.save(); ctx.translate(fx, fy); ctx.scale(s, s);
      ctx.fillStyle = '#f2c84b';
      ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-26, -10); ctx.lineTo(-26, 10); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.clip();
      ctx.fillStyle = '#1e3044';
      for (let i = 0; i < stripes; i++) ctx.fillRect(-10 + i * 7, -14, 3.2, 28);
      ctx.restore();
      ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.85; ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#18242e'; ctx.beginPath(); ctx.arc(10, -2, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    drawFish(162, 212, 0.58, 3);
    drawFish(204, 246, 1.0, diff('sc-fish') ? 2 : 3);

    // Coral Reef Ledge & Crimson Starfish (sc-starfish)
    ctx.fillStyle = '#c46a52';
    ctx.beginPath(); ctx.arc(138, 326, 26, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.9; ctx.stroke();
    if (!diff('sc-starfish')) {
      ctx.save(); ctx.translate(128, 314);
      ctx.fillStyle = '#eb5852';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 12 : 4.8;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 0.8; ctx.stroke();
      ctx.restore();
    }

    // ANCIENT TERRACOTTA AMPHORA ON SEAFLOOR — SHOT 3 LOUPE TARGET! (sc-amphora)
    drawContactShadow(ctx, 274, 330, 20, 5, 0.38);
    // Left handle (always present)
    ctx.strokeStyle = '#c47448'; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.arc(260, 304, 8, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    // Right handle (MISSING on Plate B — crystal clear under 2.4× optical loupe!)
    if (!diff('sc-amphora')) {
      ctx.beginPath(); ctx.arc(288, 304, 8, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    }
    const ag = ctx.createLinearGradient(258, 286, 290, 330);
    ag.addColorStop(0, '#e39666'); ag.addColorStop(0.55, '#b8683e'); ag.addColorStop(1, '#6b381e');
    ctx.beginPath(); ctx.ellipse(274, 310, 14, 20, 0, 0, Math.PI * 2);
    ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1.0; ctx.stroke();
    drawShadedPanel(ctx, 266, 284, 16, 10, 2, '#d98c5c', '#824624');

    // Giant Lavender Clam & Luminous Pearl (sc-pearl)
    drawContactShadow(ctx, 416, 326, 22, 5, 0.36);
    ctx.fillStyle = '#8d7ca8';
    ctx.beginPath(); ctx.ellipse(416, 322, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a896c4';
    ctx.beginPath(); ctx.ellipse(416, 315, 19, 6, -0.1, Math.PI, 0); ctx.fill();
    if (!diff('sc-pearl')) {
      drawGlowHalo(ctx, 416, 316, 16, 'rgba(255, 252, 240, 0.72)');
      ctx.fillStyle = '#fffdf8'; ctx.beginPath(); ctx.arc(416, 316, 5.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Ornate Brass Aquarium Arch Molding
    ctx.strokeStyle = '#d6aa55'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(92, 344); ctx.lineTo(92, 134); ctx.quadraticCurveTo(92, 74, 152, 74);
    ctx.lineTo(448, 74); ctx.quadraticCurveTo(508, 74, 508, 134); ctx.lineTo(508, 344); ctx.closePath();
    ctx.stroke();

    // Left Brass Depth Pressure Gauge (sc-gauge)
    ctx.fillStyle = '#d6aa55'; ctx.beginPath(); ctx.arc(56, 174, 21, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = SOFT_INK; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#f5ecd4'; ctx.beginPath(); ctx.arc(56, 174, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c4453c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(56, 174, 12, -Math.PI * 0.2, Math.PI * 0.15); ctx.stroke();
    const na = diff('sc-gauge') ? -0.35 : -2.15;
    ctx.strokeStyle = '#241810'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(56, 174); ctx.lineTo(56 + Math.cos(na) * 12, 174 + Math.sin(na) * 12); ctx.stroke();

    // Right Brass Observation Porthole (sc-porthole)
    ctx.fillStyle = '#c89b44'; ctx.beginPath(); ctx.arc(540, 248, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b5068'; ctx.beginPath(); ctx.arc(540, 248, 15, 0, Math.PI * 2); ctx.fill();
    if (diff('sc-porthole')) {
      ctx.strokeStyle = '#f2d07a'; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(519, 248); ctx.lineTo(503, 232); ctx.stroke();
      ctx.fillStyle = '#fae094'; ctx.beginPath(); ctx.arc(503, 232, 4.5, 0, Math.PI * 2); ctx.fill();
    }

    // Dark Walnut Gallery Counter Below Tank
    drawShadedPanel(ctx, 0, 344, 600, 12, 0, '#855938', '#4a2e1a');
    fillBackdrop(ctx, 0, 356, 600, 124, [[0, '#2a221c'], [1, '#181310']], 'mahogany', 0.35);

    // Glowing Brass Diving-Bell Lantern Pedestal (sc-orb)
    drawShadedPanel(ctx, 118, 424, 56, 22, 3, '#734d30', '#3d2514');
    drawGlowHalo(ctx, 146, 404, 38, 'rgba(130, 210, 255, 0.45)', 'rgba(255, 200, 110, 0.22)');
    ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(146, 404, 20, 0, Math.PI * 2); ctx.fill();
    const og = ctx.createRadialGradient(142, 400, 2, 146, 404, 15);
    og.addColorStop(0, '#eefaff'); og.addColorStop(0.55, '#68b4d8'); og.addColorStop(1, '#265c7a');
    ctx.fillStyle = og; ctx.beginPath(); ctx.arc(146, 404, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1d3647'; ctx.lineWidth = 2.2;
    if (diff('sc-orb')) {
      ctx.beginPath(); ctx.arc(146, 404, 7, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(136, 404); ctx.lineTo(156, 404); ctx.moveTo(146, 394); ctx.lineTo(146, 414); ctx.stroke();
    }

    // Open Marine Naturalist Logbook & Pocket Brass Compass (sc-compass)
    drawShadedPanel(ctx, 260, 384, 108, 60, 3, '#633c24', '#381e10');
    drawShadedPanel(ctx, 266, 388, 48, 52, 2, '#f7eed8', '#dcd0b4');
    drawShadedPanel(ctx, 314, 388, 48, 52, 2, '#f5ecd4', '#d8cab0');
    ctx.strokeStyle = 'rgba(72, 54, 36, 0.48)'; ctx.lineWidth = 1.2;
    for (let y = 398; y <= 430; y += 7) {
      ctx.beginPath(); ctx.moveTo(273, y); ctx.lineTo(306, y); ctx.moveTo(321, y); ctx.lineTo(354, y); ctx.stroke();
    }
    if (!diff('sc-compass')) {
      ctx.fillStyle = '#e5bd64'; ctx.beginPath(); ctx.arc(454, 412, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#faf3e2'; ctx.beginPath(); ctx.arc(454, 412, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c43e36';
      ctx.beginPath(); ctx.moveTo(454, 403); ctx.lineTo(457, 412); ctx.lineTo(451, 412); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2a3c54';
      ctx.beginPath(); ctx.moveTo(454, 421); ctx.lineTo(457, 412); ctx.lineTo(451, 412); ctx.closePath(); ctx.fill();
    }

    drawPlateFinish(ctx, 600, 480);
  },
};
