// Plate VI: Midnight Observatory Dome (Expert, 12 handcrafted differences — Deep hunt showcase).

import {
  drawBookRow,
  drawLanternGlow,
  drawLightShaft,
  drawSoftShadow,
  drawStarShape,
  fillRoundedRect,
  INK_DARK,
} from '../drawing.js';

export const observatoryScene = {
  id: 'observatory',
  plateCode: 'PLATE VI',
  title: 'Midnight Observatory Dome',
  subtitle: 'Celestial Rotunda · Velvet Nebula',
  tier: 'expert',
  baseTimeSec: 190,
  warmTint: 'rgba(176, 198, 255, 0.05)',
  moteColor: 'rgba(220, 232, 255, 0.28)',
  differences: [
    {
      id: 'ob-comet',
      x: 282,
      y: 66,
      r: 25,
      label: 'Streaking comet tail inverted from upper-right to upper-left',
      regionHint: 'the night sky through the parted observatory dome slit',
    },
    {
      id: 'ob-finder',
      x: 332,
      y: 162,
      r: 24,
      label: 'Brass finder scope missing atop the main refractor tube',
      regionHint: 'the upper spine of the monumental brass telescope',
    },
    {
      id: 'ob-sconce',
      x: 526,
      y: 136,
      r: 22,
      label: 'Amber wall sconce lamp extinguished on the right dome rib',
      regionHint: 'the curved right interior wall of the observatory dome',
    },
    {
      id: 'ob-astrolabe',
      x: 138,
      y: 130,
      r: 24,
      label: 'Hanging brass astrolabe pointer rotated horizontal instead of angled',
      regionHint: 'the suspended brass astrolabe in the upper left',
    },
    {
      id: 'ob-globe',
      x: 78,
      y: 204,
      r: 23,
      label: 'Celestial brass globe on top shelf swapped for stacked star folios',
      regionHint: 'the upper shelf of the left gothic atlas bookcase',
    },
    {
      id: 'ob-frieze',
      x: 214,
      y: 250,
      r: 22,
      label: 'Third lunar-phase medallion shows full moon instead of crescent',
      regionHint: 'the gilded moon-phase gallery rail spanning the midground',
    },
    {
      id: 'ob-owl',
      x: 470,
      y: 234,
      r: 24,
      label: 'Perched barn owl turned its head to look right instead of left',
      regionHint: 'the mezzanine iron railing on the right side',
    },
    {
      id: 'ob-lantern',
      x: 544,
      y: 318,
      r: 23,
      label: 'Spiral stair landing lantern absent on the right iron steps',
      regionHint: 'the curved iron staircase descending on the right',
    },
    {
      id: 'ob-armillary',
      x: 158,
      y: 374,
      r: 28,
      label: 'Brass armillary sphere ecliptic band tilted opposite direction',
      regionHint: 'the inlaid marble pedestal on the lower left',
    },
    {
      id: 'ob-northstar',
      x: 294,
      y: 382,
      r: 23,
      label: 'Chart table North Star emblem has four points instead of eight',
      regionHint: 'the illuminated celestial chart spread on the center desk',
    },
    {
      id: 'ob-calipers',
      x: 374,
      y: 404,
      r: 23,
      label: 'Brass drafting dividers closed shut beside the star chart',
      regionHint: 'the right edge of the center astronomy chart table',
    },
    {
      id: 'ob-quill',
      x: 446,
      y: 376,
      r: 24,
      label: 'Inkwell feather quill changed from ivory white to deep crimson',
      regionHint: 'the brass inkstand on the right corner of the chart desk',
    },
  ],

  render(ctx, altered) {
    // 1. Deep Velvet-Indigo Dome Interior & Open Nebula Slit
    ctx.fillStyle = '#181c30';
    ctx.fillRect(0, 0, 600, 480);

    // Subtle gilded celestial azimuth arcs painted along dome walls
    ctx.strokeStyle = 'rgba(217, 176, 102, 0.14)';
    ctx.lineWidth = 1.2;
    [130, 195, 260].forEach((r) => {
      ctx.beginPath();
      ctx.arc(300, 240, r, Math.PI, 0);
      ctx.stroke();
    });

    // Open dome sky slit (Center-Top)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(212, 240);
    ctx.quadraticCurveTo(216, 42, 300, 12);
    ctx.quadraticCurveTo(384, 42, 388, 240);
    ctx.closePath();
    ctx.clip();

    const nebula = ctx.createLinearGradient(210, 10, 390, 240);
    nebula.addColorStop(0, '#0c1229');
    nebula.addColorStop(0.5, '#252659');
    nebula.addColorStop(0.85, '#46316e');
    nebula.addColorStop(1, '#1d274c');
    ctx.fillStyle = nebula;
    ctx.fillRect(210, 10, 180, 232);

    // Starfield
    [
      [234, 46, 2.2],
      [256, 98, 2.6],
      [346, 52, 2.4],
      [362, 114, 2.1],
      [244, 146, 2],
      [320, 92, 2.5],
      [294, 134, 1.8],
      [352, 168, 2.2],
    ].forEach(([sx, sy, sr]) => drawStarShape(ctx, sx, sy, 4, sr * 1.5, sr * 0.55, '#fff5cc'));

    // Streaking Comet (DIFFERENCE 1: tail angled upper-right vs upper-left)
    ctx.save();
    ctx.translate(282, 66);
    const dir = altered ? -1 : 1;
    const tailGrad = ctx.createLinearGradient(0, 0, dir * 56, -24);
    tailGrad.addColorStop(0, 'rgba(255, 244, 198, 0.92)');
    tailGrad.addColorStop(1, 'rgba(138, 210, 255, 0)');
    ctx.fillStyle = tailGrad;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(dir * 56, -28);
    ctx.lineTo(dir * 50, -14);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff9de';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // Dome Structural Ribs & Starlight Slit Borders
    ctx.strokeStyle = '#3b4263';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(212, 244);
    ctx.quadraticCurveTo(216, 42, 300, 12);
    ctx.quadraticCurveTo(384, 42, 388, 244);
    ctx.stroke();

    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(212, 244);
    ctx.quadraticCurveTo(216, 42, 300, 12);
    ctx.quadraticCurveTo(384, 42, 388, 244);
    ctx.stroke();

    // Subtle moonlight beam entering dome
    drawLightShaft(ctx, 298, 26, 300, 420, 44, 118, 'rgba(180, 210, 255, 0.14)', 'rgba(150, 185, 255, 0)');

    // 2. Right Dome Wall Amber Sconce (DIFFERENCE 3: lit vs unlit)
    ctx.strokeStyle = '#475075';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(492, 244);
    ctx.quadraticCurveTo(506, 98, 434, 24);
    ctx.stroke();
    fillRoundedRect(ctx, 518, 138, 16, 18, 4, '#c49644', INK_DARK, 1.4);
    if (!altered) {
      drawLanternGlow(ctx, 526, 132, 42, 'rgba(255, 224, 132, 0.85)', 'rgba(255, 174, 72, 0.08)');
      ctx.fillStyle = '#fff0a8';
      ctx.beginPath();
      ctx.arc(526, 132, 7.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#4a4e61';
      ctx.beginPath();
      ctx.arc(526, 132, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // 3. Hanging Brass Astrolabe (Upper Left) (DIFFERENCE 4: pointer tilted 32 deg vs horizontal)
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(138, 0);
    ctx.lineTo(138, 106);
    ctx.stroke();
    ctx.save();
    ctx.translate(138, 130);
    ctx.strokeStyle = '#e3b85e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.stroke();
    // Rotating alidade pointer (DIFFERENCE 4)
    ctx.rotate(altered ? 0 : -0.62);
    ctx.strokeStyle = '#f8e09b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.stroke();
    ctx.fillStyle = '#f8e09b';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Left Gothic Star-Atlas Bookcase (DIFFERENCE 5: Brass celestial globe vs stacked books on top shelf)
    fillRoundedRect(ctx, 22, 168, 96, 198, 4, '#3a241b', INK_DARK, 1.8);
    [224, 278, 332].forEach((sy) => {
      fillRoundedRect(ctx, 26, sy, 88, 8, 1, '#5c3b2a', INK_DARK, 1.2);
    });
    // Bottom two shelves always have star atlases
    drawBookRow(ctx, 32, 278, [
      { w: 12, h: 42, color: '#2b476b' },
      { w: 14, h: 45, color: '#7a2f32' },
      { w: 11, h: 38, color: '#395e4c' },
      { w: 15, h: 44, color: '#8a622a' },
      { w: 12, h: 40, color: '#4d3661' },
    ]);
    drawBookRow(ctx, 32, 332, [
      { w: 14, h: 40, color: '#5c2c2c' },
      { w: 12, h: 44, color: '#2c4f61' },
      { w: 13, h: 37, color: '#7a5829' },
      { w: 15, h: 43, color: '#3b4e73' },
    ]);
    // Top shelf left books
    drawBookRow(ctx, 32, 224, [
      { w: 12, h: 40, color: '#364d75' },
      { w: 11, h: 36, color: '#823732' },
    ]);
    // Top shelf right slot (DIFFERENCE 5)
    if (!altered) {
      // Miniature brass celestial globe
      ctx.strokeStyle = '#d9ab54';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(82, 203, 15, -Math.PI * 0.65, Math.PI * 0.65);
      ctx.stroke();
      ctx.fillStyle = '#2d5c85';
      ctx.beginPath();
      ctx.arc(82, 203, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f2cf7e';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      fillRoundedRect(ctx, 74, 218, 16, 6, 2, '#c89844', INK_DARK, 1.1);
    } else {
      // Horizontal stacked folios
      fillRoundedRect(ctx, 62, 212, 46, 11, 2, '#7d2f2b', INK_DARK, 1.3);
      fillRoundedRect(ctx, 66, 200, 40, 11, 2, '#2d544a', INK_DARK, 1.3);
      fillRoundedRect(ctx, 70, 189, 34, 10, 2, '#916830', INK_DARK, 1.3);
    }

    // 5. Mezzanine Gallery Rail & Lunar Phase Frieze (DIFFERENCE 6: 3rd medallion crescent vs full moon)
    fillRoundedRect(ctx, 118, 240, 384, 24, 2, '#2a2c44', '#c89b4b', 1.6);
    const phaseXs = [154, 184, 214, 244, 274];
    phaseXs.forEach((px, idx) => {
      ctx.fillStyle = '#141729';
      ctx.beginPath();
      ctx.arc(px, 252, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#c89b4b';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.fillStyle = '#f7e4a3';
      if (idx === 0) {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, Math.PI * 0.5, Math.PI * 1.5);
        ctx.fill();
      } else if (idx === 2) {
        // DIFFERENCE 6: Crescent vs Full
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, 0, Math.PI * 2);
        ctx.fill();
        if (!altered) {
          ctx.fillStyle = '#141729';
          ctx.beginPath();
          ctx.arc(px + 3.5, 251, 5.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (idx === 4) {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(px, 252, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // 6. Monumental Brass Refractor Telescope (Center) (DIFFERENCE 2: Finder scope mounted on top vs absent)
    ctx.save();
    // Heavy cast-iron equatorial pier
    fillRoundedRect(ctx, 294, 224, 26, 110, 4, '#2f354a', INK_DARK, 1.8);
    ctx.translate(314, 194);
    ctx.rotate(-0.48);

    // Main polished brass optical tube
    const tubeGrad = ctx.createLinearGradient(0, -18, 0, 18);
    tubeGrad.addColorStop(0, '#f5d98c');
    tubeGrad.addColorStop(0.5, '#c4923d');
    tubeGrad.addColorStop(1, '#78521c');
    fillRoundedRect(ctx, -72, -16, 152, 32, 5, tubeGrad, INK_DARK, 1.8);
    // Objective dew shield
    fillRoundedRect(ctx, 74, -20, 26, 40, 4, '#e3b85e', INK_DARK, 1.6);
    // Eyepiece drawtube
    fillRoundedRect(ctx, -98, -8, 28, 16, 3, '#b88838', INK_DARK, 1.5);

    // Mounted Brass Finder Scope (DIFFERENCE 2: present vs absent)
    if (!altered) {
      ctx.fillStyle = '#d4a34a';
      ctx.fillRect(-6, -28, 5, 12);
      ctx.fillRect(36, -28, 5, 12);
      fillRoundedRect(ctx, -20, -33, 72, 10, 3, '#f0cc75', INK_DARK, 1.4);
    }
    ctx.restore();

    // 7. Perched Barn Owl on Right Rail (DIFFERENCE 7: Head & eyes facing left vs facing right)
    ctx.save();
    ctx.translate(470, 228);
    if (altered) ctx.scale(-1, 1);
    // Body
    ctx.fillStyle = '#e8dfd0';
    ctx.beginPath();
    ctx.ellipse(0, 6, 13, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Golden-tan wing
    ctx.fillStyle = '#b98d58';
    ctx.beginPath();
    ctx.ellipse(5, 8, 9, 13, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Heart-shaped owl face
    ctx.fillStyle = '#f7f1e6';
    ctx.beginPath();
    ctx.arc(-4, -10, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Eyes & beak oriented toward left (flipped when altered)
    ctx.fillStyle = INK_DARK;
    ctx.beginPath();
    ctx.arc(-9, -11, 2.2, 0, Math.PI * 2);
    ctx.arc(-2, -11, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e09a38';
    ctx.beginPath();
    ctx.moveTo(-11, -7);
    ctx.lineTo(-17, -5);
    ctx.lineTo(-10, -3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 8. Right Spiral Iron Staircase & Landing Lantern (DIFFERENCE 8: Lantern present vs absent)
    ctx.fillStyle = '#25293d';
    ctx.fillRect(512, 240, 14, 210);
    for (let i = 0; i < 6; i++) {
      const sy = 266 + i * 28;
      const sx = 496 + Math.sin(i * 0.7) * 18;
      fillRoundedRect(ctx, sx, sy, 74, 9, 3, '#39405c', INK_DARK, 1.4);
    }
    if (!altered) {
      drawLanternGlow(ctx, 544, 318, 30, 'rgba(255, 224, 132, 0.75)', 'rgba(255, 174, 72, 0)');
      fillRoundedRect(ctx, 536, 306, 16, 22, 4, '#ffd778', INK_DARK, 1.5);
      fillRoundedRect(ctx, 533, 302, 22, 5, 2, '#5c462e', INK_DARK, 1.2);
    }

    // 9. Observatory Inlaid Marble Floor with subtle brass compass arcs
    const floor = ctx.createLinearGradient(0, 355, 0, 480);
    floor.addColorStop(0, '#25273a');
    floor.addColorStop(1, '#141522');
    ctx.fillStyle = floor;
    ctx.fillRect(0, 355, 600, 125);
    ctx.strokeStyle = 'rgba(217, 176, 102, 0.16)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(300, 438, 240, 44, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 10. Armillary Sphere on Inlaid Pedestal (Lower Left) (DIFFERENCE 9: Ecliptic band tilted opposite)
    drawSoftShadow(ctx, 158, 464, 44, 9, 0.45);
    fillRoundedRect(ctx, 128, 412, 60, 54, 4, '#444863', '#c89b4b', 1.6);
    ctx.save();
    ctx.translate(158, 374);
    // Stand stem
    ctx.fillStyle = '#c89844';
    ctx.fillRect(-4, 22, 8, 18);
    // Outer meridian ring
    ctx.strokeStyle = '#e5bc64';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.stroke();
    // Inner earth sphere
    ctx.fillStyle = '#3b739c';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    // Ecliptic tilted band (DIFFERENCE 9)
    ctx.rotate(altered ? 0.58 : -0.58);
    ctx.strokeStyle = '#f8df94';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 11. Center Glowing Celestial Chart Table (DIFFERENCES 10, 11, 12)
    drawSoftShadow(ctx, 344, 466, 140, 14, 0.48);
    fillRoundedRect(ctx, 214, 346, 262, 118, 8, '#543524', '#c89b4b', 1.8);
    // Deep-blue parchment star chart
    fillRoundedRect(ctx, 230, 356, 178, 96, 4, '#1b2b4a', '#e3ba64', 1.5);

    // Constellation web lines
    ctx.strokeStyle = 'rgba(246, 222, 152, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(250, 418);
    ctx.lineTo(294, 382);
    ctx.lineTo(342, 376);
    ctx.lineTo(364, 424);
    ctx.lineTo(294, 382);
    ctx.stroke();

    // North Star Emblem (DIFFERENCE 10: 8-point star vs 4-point star)
    drawStarShape(ctx, 294, 382, altered ? 4 : 8, 16, 6.2, '#ffe38c', INK_DARK);

    // Brass Drafting Dividers / Calipers (DIFFERENCE 11: Wide open vs closed shut)
    ctx.save();
    ctx.translate(374, 384);
    ctx.strokeStyle = '#f0cc75';
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (!altered) {
      ctx.moveTo(0, 0);
      ctx.lineTo(-16, 38);
      ctx.moveTo(0, 0);
      ctx.lineTo(18, 38);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(-3, 40);
      ctx.moveTo(0, 0);
      ctx.lineTo(3, 40);
    }
    ctx.stroke();
    ctx.fillStyle = '#f8e09b';
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // Brass Inkwell & Feather Quill (DIFFERENCE 12: Ivory white feather vs Crimson feather)
    ctx.save();
    ctx.translate(442, 410);
    fillRoundedRect(ctx, -11, -8, 22, 20, 4, '#c89844', INK_DARK, 1.5);
    fillRoundedRect(ctx, -7, -13, 14, 6, 2, '#1d2233', INK_DARK, 1.2);
    // Feather plume curving upward
    ctx.fillStyle = altered ? '#cf383c' : '#f7f1e3';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.quadraticCurveTo(22, -32, 16, -54);
    ctx.quadraticCurveTo(-4, -38, 0, -12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  },
};
