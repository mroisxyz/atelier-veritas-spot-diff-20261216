// Plate I: Sunlit Botanist's Greenhouse (Warm-Up, 6 handcrafted differences).

import {
  drawClockFace,
  drawLanternGlow,
  drawLeafCluster,
  drawLightShaft,
  drawSoftShadow,
  drawWoodPlanks,
  fillRoundedRect,
  INK_DARK,
} from '../drawing.js';

export const greenhouseScene = {
  id: 'greenhouse',
  plateCode: 'PLATE I',
  title: "Sunlit Botanist's Greenhouse",
  subtitle: 'Victorian Glasshouse · Morning Dew',
  tier: 'warmup',
  baseTimeSec: 150,
  warmTint: 'rgba(255, 240, 198, 0.06)',
  moteColor: 'rgba(255, 248, 210, 0.28)',
  differences: [
    {
      id: 'gh-clock',
      x: 300,
      y: 122,
      r: 25,
      label: 'Conservatory clock hands shifted from 10:10 to 2:25',
      regionHint: 'the glasshouse wall clock beneath the arch',
    },
    {
      id: 'gh-basket',
      x: 468,
      y: 156,
      r: 26,
      label: 'Coral blossoms missing from the right hanging fern basket',
      regionHint: 'the hanging baskets suspended from the iron rafters',
    },
    {
      id: 'gh-can',
      x: 118,
      y: 288,
      r: 28,
      label: 'Brass watering can spout reversed to face left',
      regionHint: 'the left side of the oak potting bench',
    },
    {
      id: 'gh-pot',
      x: 274,
      y: 294,
      r: 24,
      label: 'Painted ceramic planter shows two cobalt bands instead of three',
      regionHint: 'the center pots lined along the workbench',
    },
    {
      id: 'gh-butterfly',
      x: 416,
      y: 252,
      r: 23,
      label: 'Monarch butterfly absent from the tall parlor palm frond',
      regionHint: 'the sunlit foliage on the right end of the bench',
    },
    {
      id: 'gh-cat',
      x: 486,
      y: 392,
      r: 28,
      label: 'Ginger greenhouse cat curled tail reversed & brass collar bell missing',
      regionHint: 'the wooden garden stool in the lower right',
    },
  ],

  render(ctx, altered) {
    // 1. Morning sky & distant botanical garden silhouette outside glass
    const sky = ctx.createLinearGradient(0, 0, 0, 320);
    sky.addColorStop(0, '#9bd0dc');
    sky.addColorStop(0.52, '#d8efd8');
    sky.addColorStop(1, '#f5ecc9');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 600, 330);

    // Soft sunlit clouds
    ctx.fillStyle = 'rgba(255, 253, 245, 0.72)';
    [
      [110, 74, 48, 18],
      [152, 68, 36, 15],
      [440, 82, 54, 19],
      [486, 76, 32, 14],
    ].forEach(([cx, cy, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Distant cypress & hedge silhouettes through glass panes
    ctx.fillStyle = '#7ba889';
    ctx.beginPath();
    ctx.moveTo(0, 290);
    for (let x = 0; x <= 600; x += 38) {
      const h = 42 + Math.sin(x * 0.04) * 24 + (x % 76 === 0 ? 22 : 0);
      ctx.lineTo(x, 260 - h);
      ctx.lineTo(x + 20, 252 - h * 0.65);
    }
    ctx.lineTo(600, 320);
    ctx.lineTo(0, 320);
    ctx.closePath();
    ctx.fill();

    // 2. Victorian arched wrought-iron conservatory glass mullions
    ctx.save();
    ctx.strokeStyle = '#3b5145';
    ctx.lineWidth = 4.5;
    for (let x = 30; x <= 570; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 315);
      ctx.stroke();
    }
    [72, 158, 244].forEach((y) => {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    });

    // Vaulted central arch rib
    ctx.strokeStyle = '#2d4036';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(300, 210, 250, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#7b9886';
    ctx.beginPath();
    ctx.arc(300, 210, 242, Math.PI * 1.13, Math.PI * 1.87);
    ctx.stroke();
    ctx.restore();

    // Golden sunbeams pouring diagonally through skylight
    drawLightShaft(ctx, 160, 0, 260, 440, 48, 92, 'rgba(255, 247, 198, 0.28)', 'rgba(255, 242, 180, 0)');
    drawLightShaft(ctx, 390, 0, 470, 420, 36, 78, 'rgba(255, 247, 198, 0.22)', 'rgba(255, 242, 180, 0)');

    // 3. Flagstone tile floor in perspective
    const floorGrad = ctx.createLinearGradient(0, 320, 0, 480);
    floorGrad.addColorStop(0, '#c8b698');
    floorGrad.addColorStop(1, '#9c8668');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 320, 600, 160);

    // Checkerboard terracotta/stone paving accents
    ctx.strokeStyle = 'rgba(72, 54, 38, 0.35)';
    ctx.lineWidth = 1.4;
    for (let row = 0; row < 5; row++) {
      const y = 326 + row * 32;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
      for (let col = -1; col < 10; col++) {
        const x = col * 68 + (row % 2) * 34;
        if ((col + row) % 2 === 0) {
          ctx.fillStyle = 'rgba(168, 108, 72, 0.22)';
          ctx.fillRect(x, y, 68, 32);
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 16, y + 32);
        ctx.stroke();
      }
    }

    // Brick dwarf wall beneath glass panes
    fillRoundedRect(ctx, 0, 286, 600, 38, 0, '#9e6248', INK_DARK, 1.5);
    ctx.strokeStyle = 'rgba(56, 28, 18, 0.45)';
    ctx.lineWidth = 1;
    for (let y = 298; y < 324; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // 4. Climbing ivy framing top corners
    drawLeafCluster(ctx, 36, 48, 8, 30, '#3f784c', '#63a368', 0.2);
    drawLeafCluster(ctx, 78, 28, 7, 24, '#2f613c', '#53945b', 0.8);
    drawLeafCluster(ctx, 560, 44, 8, 30, '#3f784c', '#63a368', 0.5);
    drawLeafCluster(ctx, 518, 24, 7, 23, '#2f613c', '#53945b', 1.1);

    // 5. Wall Clock (DIFFERENCE 1: 10:10 vs 2:25)
    fillRoundedRect(ctx, 276, 86, 48, 72, 24, '#5a3d28', INK_DARK, 1.8);
    if (!altered) {
      drawClockFace(ctx, 300, 122, 19, 305, 60, '#cfa04e', '#fbf3df');
    } else {
      drawClockFace(ctx, 300, 122, 19, 72, 150, '#cfa04e', '#fbf3df');
    }

    // 6. Hanging fern baskets (Left normal, Right = DIFFERENCE 2: coral flowers)
    const drawHangingBasket = (bx, by, withFlowers) => {
      ctx.strokeStyle = '#362d26';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx, by - 36);
      ctx.moveTo(bx, by - 36);
      ctx.lineTo(bx - 26, by);
      ctx.moveTo(bx, by - 36);
      ctx.lineTo(bx + 26, by);
      ctx.stroke();

      drawLeafCluster(ctx, bx, by - 4, 10, 32, '#3c7a49', '#6eb86f', 0.4);
      // Woven basket bowl
      ctx.fillStyle = '#a46c3c';
      ctx.beginPath();
      ctx.arc(bx, by, 26, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Basket rim
      fillRoundedRect(ctx, bx - 29, by - 4, 58, 7, 3, '#c48952', INK_DARK, 1.4);

      if (withFlowers) {
        [
          [bx - 16, by - 12],
          [bx + 4, by - 17],
          [bx + 17, by - 9],
        ].forEach(([fx, fy]) => {
          ctx.fillStyle = '#eb6752';
          ctx.beginPath();
          ctx.arc(fx, fy, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = INK_DARK;
          ctx.lineWidth = 1.1;
          ctx.stroke();
          ctx.fillStyle = '#ffe58a';
          ctx.beginPath();
          ctx.arc(fx, fy, 2, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    };
    drawHangingBasket(136, 148, true);
    drawHangingBasket(468, 162, !altered);

    // 7. Pinned botanical specimen chart on left iron pillar
    fillRoundedRect(ctx, 26, 178, 52, 74, 3, '#f6ebd0', INK_DARK, 1.5);
    ctx.strokeStyle = '#3f6e49';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(52, 238);
    ctx.quadraticCurveTo(48, 212, 54, 192);
    ctx.stroke();
    drawLeafCluster(ctx, 52, 208, 5, 13, '#4c8c57', '#78ba7e', 0.3);
    ctx.fillStyle = '#c43e32';
    ctx.beginPath();
    ctx.arc(52, 184, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 8. Oak Potting Workbench
    drawSoftShadow(ctx, 255, 424, 205, 16, 0.28);
    // Legs
    fillRoundedRect(ctx, 64, 326, 16, 98, 2, '#6b472b', INK_DARK, 1.6);
    fillRoundedRect(ctx, 412, 326, 16, 98, 2, '#6b472b', INK_DARK, 1.6);
    // Lower shelf with seed bags & trowel
    drawWoodPlanks(ctx, 72, 384, 348, 14, '#8c603c', '#6e492b', 2);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(72, 384, 348, 14);

    // Terracotta pot stack on lower shelf
    fillRoundedRect(ctx, 118, 356, 36, 28, 3, '#c96d46', INK_DARK, 1.4);
    fillRoundedRect(ctx, 114, 350, 44, 8, 2, '#d87d55', INK_DARK, 1.4);
    // Burlap soil sack
    fillRoundedRect(ctx, 216, 348, 52, 36, 9, '#c9b187', INK_DARK, 1.5);
    ctx.strokeStyle = '#7e6340';
    ctx.beginPath();
    ctx.moveTo(222, 362);
    ctx.lineTo(262, 362);
    ctx.stroke();

    // Workbench top
    drawWoodPlanks(ctx, 48, 312, 398, 22, '#b68152', '#8e5e36', 3);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(48, 312, 398, 22);

    // 9. Brass Watering Can on left bench (DIFFERENCE 3: spout faces right vs left)
    ctx.save();
    ctx.translate(118, 290);
    if (altered) ctx.scale(-1, 1);
    drawSoftShadow(ctx, 0, 22, 24, 5, 0.25);
    // Handle
    ctx.strokeStyle = '#b98937';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-14, -2, 13, Math.PI * 0.45, Math.PI * 1.6);
    ctx.stroke();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Spout
    ctx.strokeStyle = '#cfa04b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(14, 10);
    ctx.lineTo(36, -12);
    ctx.stroke();
    // Rose nozzle
    ctx.fillStyle = '#e8c474';
    ctx.beginPath();
    ctx.ellipse(38, -14, 7, 4, -0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    // Can body
    fillRoundedRect(ctx, -16, -12, 32, 34, 5, '#d4a34a', INK_DARK, 1.6);
    ctx.fillStyle = 'rgba(255, 248, 212, 0.45)';
    ctx.fillRect(-11, -8, 6, 26);
    ctx.restore();

    // 10. Small succulent pot
    fillRoundedRect(ctx, 188, 286, 36, 26, 4, '#c76c45', INK_DARK, 1.5);
    fillRoundedRect(ctx, 184, 281, 44, 7, 2, '#dc7f57', INK_DARK, 1.4);
    drawLeafCluster(ctx, 206, 276, 9, 20, '#4f9c6d', '#82cc99', 0.2);

    // 11. Striped Ceramic Planter (DIFFERENCE 4: 3 cobalt stripes vs 2 cobalt stripes)
    fillRoundedRect(ctx, 250, 270, 48, 42, 6, '#f2e6cf', INK_DARK, 1.6);
    const stripeYs = altered ? [282, 298] : [279, 291, 303];
    ctx.fillStyle = '#2d5c8f';
    for (const sy of stripeYs) {
      ctx.fillRect(252, sy, 44, 4.5);
    }
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(250, 270, 48, 42);
    // Blooming lavender stems
    for (let s = -14; s <= 14; s += 7) {
      ctx.strokeStyle = '#3d6f45';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(274 + s * 0.4, 270);
      ctx.quadraticCurveTo(274 + s, 246, 274 + s * 1.2, 224 + Math.abs(s) * 0.4);
      ctx.stroke();
      ctx.fillStyle = '#8b68ba';
      ctx.beginPath();
      ctx.ellipse(274 + s * 1.2, 224 + Math.abs(s) * 0.4, 4, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // 12. Parlor Palm & Monarch Butterfly (DIFFERENCE 5: butterfly present vs absent)
    fillRoundedRect(ctx, 356, 272, 46, 40, 5, '#466a64', INK_DARK, 1.6);
    fillRoundedRect(ctx, 352, 266, 54, 8, 3, '#5c847d', INK_DARK, 1.4);
    drawLeafCluster(ctx, 380, 252, 11, 46, '#2f6d43', '#5ea665', -0.5);

    if (!altered) {
      // Vivid monarch butterfly perched on right frond
      ctx.save();
      ctx.translate(416, 252);
      ctx.rotate(-0.25);
      ctx.fillStyle = '#f28b2c';
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(-7, -4, 9, 6, -0.4, 0, Math.PI * 2);
      ctx.ellipse(7, -4, 9, 6, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-5, 5, 6, 4.5, 0.3, 0, Math.PI * 2);
      ctx.ellipse(5, 5, 6, 4.5, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK_DARK;
      ctx.fillRect(-1.5, -7, 3, 14);
      ctx.restore();
    }

    // 13. Wooden Garden Stool & Sleeping Ginger Cat (DIFFERENCE 6: tail direction & collar bell)
    drawSoftShadow(ctx, 490, 444, 54, 11, 0.3);
    fillRoundedRect(ctx, 458, 406, 10, 40, 2, '#6d4a2d', INK_DARK, 1.5);
    fillRoundedRect(ctx, 514, 406, 10, 40, 2, '#6d4a2d', INK_DARK, 1.5);
    fillRoundedRect(ctx, 446, 396, 90, 14, 4, '#a67448', INK_DARK, 1.6);

    // Sleeping ginger cat curled on stool
    ctx.save();
    ctx.translate(490, 386);
    // Tail (difference: curls left vs curls right)
    ctx.strokeStyle = '#d97a38';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (!altered) {
      ctx.moveTo(22, 6);
      ctx.bezierCurveTo(38, 8, 36, -14, 20, -10);
    } else {
      ctx.moveTo(-22, 6);
      ctx.bezierCurveTo(-40, 10, -40, -14, -22, -12);
    }
    ctx.stroke();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Body
    ctx.fillStyle = '#e08340';
    ctx.beginPath();
    ctx.ellipse(4, 2, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Tabby stripes
    ctx.strokeStyle = '#b45820';
    ctx.lineWidth = 2;
    [-6, 3, 12].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, -11);
      ctx.lineTo(sx - 2, -2);
      ctx.stroke();
    });

    // Head
    ctx.fillStyle = '#e8904e';
    ctx.beginPath();
    ctx.arc(-18, -5, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Ears
    ctx.fillStyle = '#e08340';
    ctx.beginPath();
    ctx.moveTo(-27, -13);
    ctx.lineTo(-24, -24);
    ctx.lineTo(-17, -16);
    ctx.moveTo(-14, -16);
    ctx.lineTo(-8, -24);
    ctx.lineTo(-6, -12);
    ctx.fill();
    ctx.stroke();

    // Closed peaceful eyes
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-22, -4, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-14, -4, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // Red collar & brass bell (bell present on left, absent on right)
    ctx.strokeStyle = '#c43e32';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-24, 6);
    ctx.lineTo(-8, 8);
    ctx.stroke();
    if (!altered) {
      ctx.fillStyle = '#f5d26b';
      ctx.beginPath();
      ctx.arc(-15, 10, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();

    // Warm skylight glow kiss
    drawLanternGlow(ctx, 300, 38, 120, 'rgba(255, 250, 218, 0.26)', 'rgba(255, 240, 185, 0.08)');
  },
};
