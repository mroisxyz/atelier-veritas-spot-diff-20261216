// Plate V: Alchemist's Tea Train Car (Hard+, 10 handcrafted differences).

import {
  drawClockFace,
  drawLanternGlow,
  drawSoftShadow,
  fillRoundedRect,
  INK_DARK,
} from '../drawing.js';

export const teaTrainScene = {
  id: 'tea-train',
  plateCode: 'PLATE V',
  title: "Alchemist's Tea Train Car",
  subtitle: 'Alpine Express · Velvet & Brass',
  tier: 'hard',
  baseTimeSec: 180,
  warmTint: 'rgba(255, 208, 152, 0.06)',
  moteColor: 'rgba(255, 232, 180, 0.24)',
  differences: [
    {
      id: 'tt-hatbox',
      x: 136,
      y: 64,
      r: 25,
      label: 'Striped crimson luggage hatbox replaced by a solid navy box',
      regionHint: 'the brass overhead luggage rack on the left',
    },
    {
      id: 'tt-clock',
      x: 544,
      y: 122,
      r: 24,
      label: 'Brass carriage pendulum missing beneath the wall clock',
      regionHint: 'the ornate carriage clock mounted on the right mahogany pillar',
    },
    {
      id: 'tt-viaduct',
      x: 244,
      y: 162,
      r: 28,
      label: 'Distant alpine steam locomotive missing atop the stone viaduct',
      regionHint: 'the snowy mountain bridge visible through the panoramic window',
    },
    {
      id: 'tt-pine',
      x: 410,
      y: 204,
      r: 22,
      label: 'Snow-dusted foreground pine tree absent on the right mountain ridge',
      regionHint: 'the right lower edge of the alpine window view',
    },
    {
      id: 'tt-curtain',
      x: 92,
      y: 212,
      r: 25,
      label: 'Gold braided curtain tieback tassel removed from the velvet drape',
      regionHint: 'the deep burgundy curtain framing the left side of the window',
    },
    {
      id: 'tt-map',
      x: 52,
      y: 134,
      r: 22,
      label: 'Red summit route pin missing from the framed railway map',
      regionHint: 'the small alpine railway route map on the far left wall',
    },
    {
      id: 'tt-lamp',
      x: 432,
      y: 300,
      r: 25,
      label: 'Gold fringe tassels missing along the brass table lamp shade',
      regionHint: 'the glowing brass lamp on the right side of the dining table',
    },
    {
      id: 'tt-samovar',
      x: 298,
      y: 318,
      r: 26,
      label: 'Silver samovar pouring spigot reversed to point right',
      regionHint: 'the gleaming silver tea samovar in the center of the table',
    },
    {
      id: 'tt-teapot',
      x: 186,
      y: 334,
      r: 24,
      label: 'Porcelain teapot lid changed from tall gold finial to flat dome',
      regionHint: 'the blue-and-ivory teapot on the left side of the table',
    },
    {
      id: 'tt-cloth',
      x: 300,
      y: 422,
      r: 25,
      label: 'Tablecloth embroidered centerpiece changed from diamond to crescent',
      regionHint: 'the draped linen tablecloth in the lower center foreground',
    },
  ],

  render(ctx, altered) {
    // 1. Rich Mahogany Cabin Interior Walls
    const wall = ctx.createLinearGradient(0, 0, 0, 480);
    wall.addColorStop(0, '#3d1f19');
    wall.addColorStop(0.5, '#592c22');
    wall.addColorStop(1, '#2b1510');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, 600, 480);

    // Brass decorative molding lines
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, 580, 460);

    // 2. Panoramic Arched Train Window — Snowy Alpine Viaduct
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(102, 102, 396, 152, [22, 22, 6, 6]);
    ctx.clip();

    // Crisp winter alpine sky
    const sky = ctx.createLinearGradient(0, 100, 0, 255);
    sky.addColorStop(0, '#5a88b8');
    sky.addColorStop(0.6, '#b5d3eb');
    sky.addColorStop(1, '#f4e3cf');
    ctx.fillStyle = sky;
    ctx.fillRect(102, 102, 396, 154);

    // Distant snow-capped peaks
    ctx.fillStyle = '#dce9f5';
    ctx.beginPath();
    ctx.moveTo(100, 254);
    ctx.lineTo(164, 134);
    ctx.lineTo(228, 198);
    ctx.lineTo(314, 122);
    ctx.lineTo(396, 188);
    ctx.lineTo(452, 144);
    ctx.lineTo(504, 212);
    ctx.lineTo(504, 254);
    ctx.closePath();
    ctx.fill();

    // Mountain shadow facets
    ctx.fillStyle = '#89a7c4';
    ctx.beginPath();
    ctx.moveTo(164, 134);
    ctx.lineTo(192, 198);
    ctx.lineTo(228, 198);
    ctx.moveTo(314, 122);
    ctx.lineTo(352, 194);
    ctx.lineTo(396, 188);
    ctx.fill();

    // Stone Alpine Viaduct + Distant Miniature Steam Express (DIFFERENCE 3: Steam engine present vs absent)
    ctx.fillStyle = '#a39789';
    ctx.fillRect(148, 168, 224, 14);
    const archCount = 4;
    const archSpan = 224 / archCount;
    for (let i = 0; i < archCount; i++) {
      const ax = 148 + i * archSpan;
      ctx.fillStyle = '#928577';
      ctx.fillRect(ax, 180, 12, 60);
      ctx.beginPath();
      ctx.arc(ax + archSpan / 2, 194, archSpan * 0.36, Math.PI, 0);
      ctx.lineTo(ax + archSpan, 194);
      ctx.lineTo(ax + archSpan, 178);
      ctx.lineTo(ax, 178);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#928577';
    ctx.fillRect(360, 180, 12, 60);

    if (!altered) {
      // Vintage miniature crimson steam train crossing viaduct
      fillRoundedRect(ctx, 224, 157, 36, 11, 2, '#9e2e2b', INK_DARK, 1.2);
      fillRoundedRect(ctx, 249, 152, 8, 6, 1, '#2d2926', INK_DARK, 1);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(255, 146, 5, 0, Math.PI * 2);
      ctx.arc(262, 142, 6, 0, Math.PI * 2);
      ctx.arc(271, 139, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Foreground snowy ridge & pine trees (DIFFERENCE 4: extra pine tree on right)
    ctx.fillStyle = '#edf3f8';
    ctx.beginPath();
    ctx.moveTo(100, 232);
    ctx.quadraticCurveTo(280, 206, 502, 230);
    ctx.lineTo(502, 256);
    ctx.lineTo(100, 256);
    ctx.closePath();
    ctx.fill();

    const drawPine = (px, py, h) => {
      ctx.fillStyle = '#2e5948';
      ctx.beginPath();
      ctx.moveTo(px, py - h);
      ctx.lineTo(px - h * 0.36, py);
      ctx.lineTo(px + h * 0.36, py);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#f4f8fc';
      ctx.beginPath();
      ctx.moveTo(px, py - h);
      ctx.lineTo(px - h * 0.16, py - h * 0.55);
      ctx.lineTo(px + h * 0.16, py - h * 0.55);
      ctx.closePath();
      ctx.fill();
    };
    drawPine(146, 238, 34);
    drawPine(184, 242, 26);
    drawPine(448, 238, 32);
    if (!altered) {
      drawPine(410, 234, 40);
    }
    ctx.restore();

    // Window brass frame
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(102, 102, 396, 152, [22, 22, 6, 6]);
    ctx.stroke();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 3. Velvet Window Curtains (DIFFERENCE 5: Gold tieback tassel on left curtain)
    const drawCurtain = (cx, side, hasTieback) => {
      ctx.fillStyle = '#7c212b';
      ctx.beginPath();
      if (side === 'left') {
        ctx.moveTo(cx, 100);
        ctx.lineTo(cx + 38, 100);
        ctx.quadraticCurveTo(cx + (hasTieback ? 16 : 36), 192, cx + 30, 264);
        ctx.lineTo(cx, 264);
      } else {
        ctx.moveTo(cx, 100);
        ctx.lineTo(cx - 38, 100);
        ctx.quadraticCurveTo(cx - 16, 192, cx - 30, 264);
        ctx.lineTo(cx, 264);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (hasTieback) {
        const tx = side === 'left' ? cx + 14 : cx - 14;
        ctx.strokeStyle = '#f0c869';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx, 206);
        ctx.lineTo(tx + (side === 'left' ? 8 : -8), 210);
        ctx.stroke();
        ctx.fillStyle = '#f0c869';
        ctx.beginPath();
        ctx.arc(tx + (side === 'left' ? 8 : -8), 218, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = INK_DARK;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };
    drawCurtain(84, 'left', !altered);
    drawCurtain(516, 'right', true);

    // 4. Overhead Brass Luggage Rack & Hatbox (DIFFERENCE 1: Striped crimson vs solid navy)
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(74, 86);
    ctx.lineTo(526, 86);
    ctx.stroke();
    // Steamer trunk on right
    fillRoundedRect(ctx, 356, 40, 126, 45, 5, '#7a5131', INK_DARK, 1.6);
    ctx.fillStyle = '#d4a34a';
    ctx.fillRect(382, 40, 8, 45);
    ctx.fillRect(450, 40, 8, 45);

    // Hatbox on left (DIFFERENCE 1)
    fillRoundedRect(ctx, 104, 42, 64, 43, 6, altered ? '#263c5e' : '#b83539', INK_DARK, 1.6);
    if (!altered) {
      ctx.fillStyle = '#f4e6cb';
      [116, 134, 152].forEach((sx) => ctx.fillRect(sx, 44, 6, 39));
    }
    fillRoundedRect(ctx, 100, 38, 72, 10, 4, altered ? '#314e78' : '#cf4348', INK_DARK, 1.5);

    // Leather briefcase in middle of rack
    fillRoundedRect(ctx, 214, 48, 92, 37, 4, '#593622', INK_DARK, 1.5);
    fillRoundedRect(ctx, 250, 39, 20, 9, 3, null, '#d4a34a', 2.4);

    // 5. Left Wall Railway Route Map (DIFFERENCE 6: Red summit pin present vs absent)
    fillRoundedRect(ctx, 22, 108, 56, 72, 3, '#f3e5c6', '#c49644', 2);
    ctx.strokeStyle = '#3b4e63';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(30, 166);
    ctx.quadraticCurveTo(48, 136, 68, 124);
    ctx.stroke();
    // Station dots
    [
      [30, 166],
      [68, 124],
    ].forEach(([dx, dy]) => {
      ctx.fillStyle = '#2d3b4a';
      ctx.beginPath();
      ctx.arc(dx, dy, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });
    if (!altered) {
      ctx.fillStyle = '#d9382e';
      ctx.beginPath();
      ctx.arc(50, 141, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // 6. Right Wall Carriage Clock & Pendulum (DIFFERENCE 2: Pendulum visible vs absent)
    drawClockFace(ctx, 548, 114, 21, 300, 120, '#d9ab54', '#faf0d6');
    if (!altered) {
      ctx.strokeStyle = '#d9ab54';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(548, 138);
      ctx.lineTo(548, 168);
      ctx.stroke();
      ctx.fillStyle = '#f2cc74';
      ctx.beginPath();
      ctx.arc(548, 172, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK_DARK;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }

    // 7. Velvet Booth Seats (Left & Right Foreground)
    fillRoundedRect(ctx, 14, 266, 98, 198, 14, '#7d242e', INK_DARK, 2);
    fillRoundedRect(ctx, 488, 266, 98, 198, 14, '#7d242e', INK_DARK, 2);
    // Tufted vertical ribs
    ctx.strokeStyle = 'rgba(34, 10, 14, 0.45)';
    ctx.lineWidth = 1.5;
    [46, 78, 520, 552].forEach((rx) => {
      ctx.beginPath();
      ctx.moveTo(rx, 276);
      ctx.lineTo(rx, 454);
      ctx.stroke();
    });

    // 8. Center Dining Table with Embroidered Linen Tablecloth (DIFFERENCE 10: diamond vs crescent motif)
    drawSoftShadow(ctx, 300, 462, 186, 16, 0.4);
    fillRoundedRect(ctx, 118, 352, 364, 126, [18, 18, 0, 0], '#f5ebd6', INK_DARK, 2);
    // Gold runner hem
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(132, 368, 336, 98);

    // Centerpiece embroidery (DIFFERENCE 10)
    ctx.save();
    ctx.translate(300, 422);
    ctx.fillStyle = '#8c2832';
    ctx.strokeStyle = '#c89b4b';
    ctx.lineWidth = 1.8;
    if (!altered) {
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(18, 0);
      ctx.lineTo(0, 18);
      ctx.lineTo(-18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5ebd6';
      ctx.beginPath();
      ctx.arc(7, -3, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 9. Porcelain Teapot (Left Table) (DIFFERENCE 9: tall gold finial lid vs smooth dome lid)
    drawSoftShadow(ctx, 188, 364, 30, 8, 0.25);
    ctx.save();
    ctx.translate(186, 344);
    // Spout & handle
    ctx.strokeStyle = '#f6efe0';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(18, -2);
    ctx.quadraticCurveTo(32, -10, 34, -22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-18, -4, 10, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Body
    ctx.fillStyle = '#f7f1e3';
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2d5c8f';
    ctx.fillRect(-19, -4, 38, 6);
    // Lid
    ctx.fillStyle = '#f7f1e3';
    ctx.beginPath();
    ctx.arc(0, -14, 13, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (!altered) {
      // Tall gold finial knob
      ctx.fillStyle = '#e5bd64';
      ctx.beginPath();
      ctx.moveTo(-4, -27);
      ctx.lineTo(0, -39);
      ctx.lineTo(4, -27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 10. Gleaming Silver Samovar (Center Table) (DIFFERENCE 8: Spigot points left vs right)
    drawSoftShadow(ctx, 298, 366, 34, 9, 0.28);
    ctx.save();
    ctx.translate(298, 316);
    // Pedestal & urn body
    fillRoundedRect(ctx, -22, 34, 44, 12, 3, '#b8c3cf', INK_DARK, 1.5);
    const samGrad = ctx.createLinearGradient(-24, 0, 24, 0);
    samGrad.addColorStop(0, '#9aa6b5');
    samGrad.addColorStop(0.42, '#f2f6fa');
    samGrad.addColorStop(1, '#7f8c9c');
    ctx.fillStyle = samGrad;
    ctx.beginPath();
    ctx.moveTo(-18, 34);
    ctx.bezierCurveTo(-28, 6, -24, -26, -12, -38);
    ctx.lineTo(12, -38);
    ctx.bezierCurveTo(24, -26, 28, 6, 18, 34);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Chimney crown
    fillRoundedRect(ctx, -12, -48, 24, 11, 3, '#d7e0ea', INK_DARK, 1.4);
    // Spigot (DIFFERENCE 8)
    const dir = altered ? 1 : -1;
    ctx.strokeStyle = '#d4a34a';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(dir * 18, 8);
    ctx.lineTo(dir * 34, 8);
    ctx.lineTo(dir * 34, 18);
    ctx.stroke();
    ctx.fillStyle = '#e8c474';
    ctx.beginPath();
    ctx.arc(dir * 28, 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // 11. Brass Fringed Table Lamp (Right Table) (DIFFERENCE 7: Gold fringe tassels present vs plain rim)
    drawSoftShadow(ctx, 432, 366, 24, 7, 0.28);
    drawLanternGlow(ctx, 432, 298, 56, 'rgba(255, 232, 162, 0.6)', 'rgba(255, 198, 102, 0)');
    fillRoundedRect(ctx, 418, 354, 28, 10, 4, '#c89844', INK_DARK, 1.4);
    ctx.fillStyle = '#d9ab56';
    ctx.fillRect(429, 306, 6, 48);
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(429, 306, 6, 48);

    // Amber pleated shade
    ctx.fillStyle = '#ebaa4b';
    ctx.beginPath();
    ctx.moveTo(414, 276);
    ctx.lineTo(450, 276);
    ctx.lineTo(462, 308);
    ctx.lineTo(402, 308);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK_DARK;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (!altered) {
      // Gold fringe tassels hanging below shade
      ctx.strokeStyle = '#f5d273';
      ctx.lineWidth = 2;
      for (let tx = 406; tx <= 458; tx += 6.5) {
        ctx.beginPath();
        ctx.moveTo(tx, 308);
        ctx.lineTo(tx, 319);
        ctx.stroke();
      }
    }
  },
};
