// Plate 9: Art Nouveau Metro Entrance — 12 Ligne Claire anomalies (Verdigris iron, amber globes, kiosk posters).

import { drawMasonryWall, drawPerspectiveFloor } from '../atelierArt.js';
import {
  celShadow,
  celSky,
  drawClock,
  drawFoliage,
  drawSignage,
  halftoneBand,
  INK,
  inkCircle,
  inkPoly,
  inkRect,
} from '../drawing.js';

export const metroScene = {
  id: 'metro',
  plateCode: 'PLATE IX',
  title: 'Art Nouveau Metro Entrance',
  subtitle: 'Parisian Boulevard · Verdigris Iron',
  tier: 'hard',
  baseTimeSec: 185,
  differences: [
    { id: 'mt-sign', x: 300, y: 128, r: 30, type: 'type', label: 'Misspelled METROPOLITAIN', regionHint: 'overhead verdigris arch sign' },
    { id: 'mt-globe', x: 148, y: 118, r: 24, type: 'color', label: 'Green replaces amber globe', regionHint: 'left Art Nouveau lamp stem' },
    { id: 'mt-clock', x: 300, y: 214, r: 23, type: 'time', label: 'Station clock set to 5:05', regionHint: 'hanging brass metro clock' },
    { id: 'mt-hat', x: 218, y: 316, r: 24, type: 'color', label: 'Crimson commuter bowler hat', regionHint: 'gentleman commuter on stairs' },
    { id: 'mt-paper', x: 242, y: 368, r: 22, type: 'omission', label: 'Missing folded newspaper', regionHint: 'commuter right hand' },
    { id: 'mt-poster', x: 76, y: 292, r: 26, hitBox: [42, 246, 68, 90], type: 'color', label: 'Cobalt replaces coral poster', regionHint: 'left Paris newsstand kiosk' },
    { id: 'mt-kiosk-top', x: 76, y: 178, r: 24, type: 'prop', label: 'Orb replaces spire finial', regionHint: 'green kiosk dome roof' },
    { id: 'mt-umbrella', x: 468, y: 356, r: 25, type: 'prop', label: 'Folded cane replaces umbrella', regionHint: 'bench beside right railing' },
    { id: 'mt-dog', x: 526, y: 406, r: 24, type: 'stowaway', label: 'Stowaway boulevard poodle', regionHint: 'lower-right cobblestone walk' },
    { id: 'mt-balcony', x: 492, y: 108, r: 24, type: 'omission', label: 'Missing balcony flower box', regionHint: 'background Haussmann window' },
    { id: 'mt-badge', x: 452, y: 118, r: 24, type: 'omission', label: 'Extinguished right tulip lamp', regionHint: 'right Art Nouveau lamp stem' },
    { id: 'mt-ticket', x: 334, y: 422, r: 22, type: 'stowaway', label: 'Dropped yellow metro ticket', regionHint: 'bottom stone stair landing' },
  ],

  render(ctx, diff) {
    celSky(ctx, '#4f7ca6', '#9dc2db', '#f5dfc2', 190);
    halftoneBand(ctx, 0, 0, 600, 38);

    // Background Haussmann Limestone Facades (mt-balcony)
    drawMasonryWall(ctx, 0, 64, 600, 240, '#e6dac3', '#d6c7ac', 8, 12);
    [60, 150, 240, 360, 470].forEach((wx, idx) => {
      inkRect(ctx, wx, 82, 44, 66, 2, '#3d5066', 1.6);
      inkRect(ctx, wx - 4, 134, 52, 16, 1, null, 1.5, '#2b3a36');
      if (idx === 4 && !diff('mt-balcony')) {
        inkRect(ctx, wx + 2, 122, 40, 12, 2, '#b85a3a', 1.3);
        drawFoliage(ctx, wx + 22, 118, 6, 12, '#3c7a4c', '#e65b4c', 0.2);
      }
    });

    // Boulevard Cobblestone Sidewalk & Metro Descent Stairs
    drawPerspectiveFloor(ctx, 0, 304, 600, 176, '#aba296', '#948a7e', 5, 10);
    inkRect(ctx, 162, 250, 276, 160, 0, '#2a3338', 1.9);
    for (let s = 0; s < 5; s++) {
      inkRect(ctx, 174 + s * 6, 344 + s * 13, 252 - s * 12, 12, 0, '#c7bfb0', 1.4);
    }

    // Left Parisian Newsstand Kiosk (mt-kiosk-top + mt-poster)
    inkRect(ctx, 32, 212, 88, 176, 4, '#2f6b56', 2);
    ctx.fillStyle = '#245443';
    ctx.beginPath();
    ctx.arc(76, 212, 46, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.stroke();
    if (!diff('mt-kiosk-top')) inkPoly(ctx, [[72, 166], [76, 142], [80, 166]], '#d9a84a', 1.5);
    else inkCircle(ctx, 76, 158, 10, '#d9a84a', 1.6);
    drawSignage(ctx, 44, 248, 64, 86, 'OPERA', diff('mt-poster') ? '#2e68ad' : '#e0624c', '#fff7e4', INK, 11);

    // Iconic Verdigris Art Nouveau Guimard Arch & Tulip Lamps (mt-sign + mt-globe + mt-badge)
    ctx.strokeStyle = '#2d7a64';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(156, 360);
    ctx.lineTo(156, 128);
    ctx.lineTo(444, 128);
    ctx.lineTo(444, 360);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.strokeRect(152, 124, 296, 240);

    // Ornate overhead plaque (mt-sign)
    drawSignage(ctx, 198, 110, 204, 34, diff('mt-sign') ? 'METROPILITAIN' : 'METROPOLITAIN', '#f5ead0', '#235e4c', '#2d7a64', 15);

    // Left & Right Glowing Tulip Lamp Globes
    inkCircle(ctx, 148, 118, 15, diff('mt-globe') ? '#56d69a' : '#ffbf47', 1.9);
    inkCircle(ctx, 452, 118, 15, diff('mt-badge') ? '#49525c' : '#ffbf47', 1.9);

    // Hanging Brass Station Clock (mt-clock)
    ctx.strokeStyle = '#2d7a64';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(300, 144);
    ctx.lineTo(300, 192);
    ctx.stroke();
    if (!diff('mt-clock')) drawClock(ctx, 300, 214, 20, 330, 120, '#d9a84a', '#fdf5df');
    else drawClock(ctx, 300, 214, 20, 150, 30, '#d9a84a', '#fdf5df');

    // Bowler-Hat Commuter Silhouette (mt-hat + mt-paper)
    celShadow(ctx, 218, 418, 22, 6);
    inkPoly(ctx, [[200, 414], [206, 340], [230, 340], [236, 414]], '#2d3748', 1.8);
    inkCircle(ctx, 218, 326, 11, '#f4d2b4', 1.6);
    // Bowler hat (mt-hat)
    inkRect(ctx, 202, 316, 32, 5, 2, diff('mt-hat') ? '#c93832' : '#22242a', 1.5);
    ctx.fillStyle = diff('mt-hat') ? '#c93832' : '#22242a';
    ctx.beginPath();
    ctx.arc(218, 317, 11, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Folded newspaper in hand (mt-paper)
    if (!diff('mt-paper')) {
      inkRect(ctx, 232, 356, 18, 24, 2, '#f8f0dc', 1.5);
      ctx.strokeStyle = '#6c5c4a';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(235, 363);
      ctx.lineTo(247, 363);
      ctx.moveTo(235, 370);
      ctx.lineTo(247, 370);
      ctx.stroke();
    }

    // Boulevard Park Bench & Umbrella/Cane (mt-umbrella)
    inkRect(ctx, 456, 366, 98, 24, 3, '#6b472b', 1.7);
    inkRect(ctx, 464, 390, 8, 24, 1, '#26332f', 1.5);
    inkRect(ctx, 538, 390, 8, 24, 1, '#26332f', 1.5);
    if (!diff('mt-umbrella')) {
      inkPoly(ctx, [[456, 360], [492, 346], [472, 376]], '#c93e36', 1.6);
      ctx.strokeStyle = '#5c3a20';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(476, 362);
      ctx.lineTo(498, 342);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#d9a84a';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(462, 372);
      ctx.lineTo(496, 346);
      ctx.stroke();
    }

    // Stowaway Boulevard Poodle (mt-dog) & Dropped Metro Ticket (mt-ticket)
    if (diff('mt-dog')) {
      celShadow(ctx, 526, 426, 18, 5);
      inkCircle(ctx, 526, 412, 12, '#f8f5ef', 1.6);
      inkCircle(ctx, 514, 400, 8, '#f8f5ef', 1.6);
      inkCircle(ctx, 539, 405, 5, '#f8f5ef', 1.4);
      inkCircle(ctx, 511, 399, 1.5, INK, 0);
    }
    if (diff('mt-ticket')) {
      inkRect(ctx, 324, 416, 20, 11, 2, '#ffe066', 1.4);
      ctx.fillStyle = '#c93832';
      ctx.fillRect(327, 420, 14, 3);
    }
  },
};
