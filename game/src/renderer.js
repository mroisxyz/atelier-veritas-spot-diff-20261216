// 2x HiDPI Ligne Claire dual-plate renderer — editorial red-gold proof stamps, 2.25x Daylight & Ink-Proof Loupe, and Compass Hint.

import { PLATE_DPR, PLATE_HEIGHT, PLATE_WIDTH, TIMING } from './config.js';
import { getActiveDifferences, getActiveDiffIdSet, getActiveScene } from './state.js';
import { applyLigneClairePlateFinish, buildInkProofPlate } from './textures.js';

export class DualPlateRenderer {
  constructor(leftCanvas, rightCanvas) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.leftCanvas.width = PLATE_WIDTH * PLATE_DPR;
    this.leftCanvas.height = PLATE_HEIGHT * PLATE_DPR;
    this.rightCanvas.width = PLATE_WIDTH * PLATE_DPR;
    this.rightCanvas.height = PLATE_HEIGHT * PLATE_DPR;

    this.leftCtx = leftCanvas.getContext('2d');
    this.rightCtx = rightCanvas.getContext('2d');

    this.cacheKey = null;
    this.leftBuffer = this.createHiDpiBuffer();
    this.rightBuffer = this.createHiDpiBuffer();
    this.leftProofBuffer = null;
    this.rightProofBuffer = null;
  }

  createHiDpiBuffer() {
    const c = document.createElement('canvas');
    c.width = PLATE_WIDTH * PLATE_DPR;
    c.height = PLATE_HEIGHT * PLATE_DPR;
    return c;
  }

  ensureSceneBuffers(state) {
    const scene = getActiveScene(state);
    const subsetKey = state.activeDiffIds ? state.activeDiffIds.join(',') : 'ALL';
    const nextKey = `${scene.id}:${subsetKey}`;
    if (this.cacheKey === nextKey) return;
    this.cacheKey = nextKey;

    const activeSet = getActiveDiffIdSet(state);
    const hasDiff = (id) => activeSet.has(id);

    const drawSide = (buf, altered) => {
      const ctx = buf.getContext('2d');
      ctx.setTransform(PLATE_DPR, 0, 0, PLATE_DPR, 0, 0);
      ctx.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
      scene.render(ctx, (id) => altered && hasDiff(id));
      applyLigneClairePlateFinish(ctx, scene.plateCode);
    };

    drawSide(this.leftBuffer, false);
    drawSide(this.rightBuffer, true);
    this.leftProofBuffer = null;
    this.rightProofBuffer = null;
  }

  ensureInkProofBuffers() {
    if (!this.leftProofBuffer) this.leftProofBuffer = buildInkProofPlate(this.leftBuffer);
    if (!this.rightProofBuffer) this.rightProofBuffer = buildInkProofPlate(this.rightBuffer);
  }

  renderThumbnail(scene, targetCanvas) {
    targetCanvas.width = 280;
    targetCanvas.height = 128;
    const temp = document.createElement('canvas');
    temp.width = PLATE_WIDTH;
    temp.height = PLATE_HEIGHT;
    const tCtx = temp.getContext('2d');
    scene.render(tCtx, () => false);
    applyLigneClairePlateFinish(tCtx, '');

    const ctx = targetCanvas.getContext('2d');
    ctx.drawImage(temp, 0, 40, PLATE_WIDTH, 320, 0, 0, targetCanvas.width, targetCanvas.height);
  }

  render(state, timeSec) {
    this.ensureSceneBuffers(state);
    const loupeOn = state.screen === 'playing' && state.cursor.visible && (state.loupeActive || state.loupeRightClickHold);
    if (loupeOn && state.inkProofMode) {
      this.ensureInkProofBuffers();
    }

    this.renderSinglePlate(this.leftCtx, this.leftBuffer, this.leftProofBuffer, state, 'left', timeSec, loupeOn);
    this.renderSinglePlate(this.rightCtx, this.rightBuffer, this.rightProofBuffer, state, 'right', timeSec, loupeOn);
  }

  renderSinglePlate(ctx, buffer, proofBuffer, state, side, timeSec, loupeOn) {
    ctx.setTransform(PLATE_DPR, 0, 0, PLATE_DPR, 0, 0);
    ctx.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    ctx.drawImage(buffer, 0, 0, PLATE_WIDTH, PLATE_HEIGHT);

    if (state.screen === 'paused') {
      ctx.fillStyle = 'rgba(18, 14, 12, 0.93)';
      ctx.fillRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
      ctx.fillStyle = '#e5bc68';
      ctx.font = '700 18px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('PRESS FOLIO VEILED', PLATE_WIDTH / 2, PLATE_HEIGHT / 2);
      return;
    }

    const diffs = getActiveDifferences(state);

    // Editorial red-gold proof circles on found anomalies
    for (const diff of diffs) {
      if (state.foundIds.includes(diff.id)) {
        const meta = state.foundMeta[diff.id] || { order: 1, animProgress: 1, wagered: false };
        this.drawProofStamp(ctx, diff, meta, timeSec);
      } else if (state.revealedMissedIds.includes(diff.id)) {
        this.drawMissedStamp(ctx, diff, timeSec);
      }
    }

    // Behaving brass compass hint beacon
    if (state.activeHint) {
      this.drawCompassHint(ctx, state.activeHint, timeSec);
    }

    // Misclick marks
    for (const mark of state.missMarks) {
      if (mark.panelSide === side) this.drawMissCross(ctx, mark);
    }

    this.drawParticles(ctx, state.particles);
    this.drawFloatingTexts(ctx, state.floatingTexts);

    // Synchronized ghost reticle or Dual-Mode 2.25x Brass Proofing Loupe
    if (state.screen === 'playing' && state.cursor.visible) {
      if (loupeOn) {
        const lensSource = state.inkProofMode && proofBuffer ? proofBuffer : buffer;
        this.drawBrassLoupe(
          ctx,
          lensSource,
          state.cursor.x,
          state.cursor.y,
          side === state.cursor.activePanel,
          state.inkProofMode,
          side === 'right' ? state.loupeCallout : null
        );
      } else {
        this.drawSyncReticle(ctx, state.cursor.x, state.cursor.y, side === state.cursor.activePanel, state.cursor.viaKeyboard);
      }
    }
  }

  drawProofStamp(ctx, diff, meta, timeSec) {
    const p = meta.animProgress;
    const ease = 1 - Math.pow(1 - p, 3);
    const radius = Math.max(20, diff.r + 2);
    const pulse = 1 + Math.sin(timeSec * 3.2 + meta.order) * 0.025;
    const primaryStroke = meta.wagered ? '#ffcf54' : '#eb5246';
    const innerStroke = meta.wagered ? '#ff594d' : '#f4cf7a';

    ctx.save();
    ctx.translate(diff.x, diff.y);

    // Subtle luminous proof wash
    ctx.fillStyle = meta.wagered ? 'rgba(255, 207, 84, 0.16)' : 'rgba(235, 82, 70, 0.13)';
    ctx.beginPath();
    ctx.arc(0, 0, radius * ease, 0, Math.PI * 2);
    ctx.fill();

    // Crisp dark ink casing for high legibility on any palette
    ctx.strokeStyle = 'rgba(20, 14, 12, 0.82)';
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, radius * pulse, -Math.PI * 0.65, -Math.PI * 0.65 + Math.PI * 2 * ease);
    ctx.stroke();

    // Editorial vermilion-or-gold proof ink ring
    ctx.strokeStyle = primaryStroke;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 0, radius * pulse, -Math.PI * 0.65, -Math.PI * 0.65 + Math.PI * 2 * ease);
    ctx.stroke();

    // Delicate inner registration arc
    if (ease > 0.4) {
      ctx.strokeStyle = innerStroke;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, (radius - 3.6) * pulse, -Math.PI * 0.35, -Math.PI * 0.35 + Math.PI * 1.8 * ease);
      ctx.stroke();
    }

    // Crisp numbered proof pip (#1, #2...)
    if (ease > 0.65) {
      const bx = radius * 0.74;
      const by = -radius * 0.74;
      ctx.fillStyle = meta.wagered ? '#6e1e18' : '#1b1411';
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = innerStroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#fff5e0';
      ctx.font = '800 9px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`#${meta.order}`, bx, by + 0.5);
    }
    ctx.restore();
  }

  drawMissedStamp(ctx, diff, timeSec) {
    const r = Math.max(21, diff.r + 3);
    ctx.save();
    ctx.translate(diff.x, diff.y);
    ctx.rotate(timeSec * 0.35);
    ctx.strokeStyle = 'rgba(18, 12, 10, 0.78)';
    ctx.lineWidth = 5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ff6d61';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  drawCompassHint(ctx, hint, timeSec) {
    const fadeOut = Math.min(1, (hint.maxAge - hint.age) / 1.2);
    const fadeIn = Math.min(1, hint.age / 0.3);
    const alpha = Math.max(0, Math.min(fadeIn, fadeOut));
    const wave = (timeSec * 0.85) % 1;

    ctx.save();
    ctx.translate(hint.x, hint.y);
    ctx.globalAlpha = alpha;

    ctx.fillStyle = 'rgba(245, 198, 92, 0.16)';
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(255, 224, 140, ${(1 - wave) * 0.85})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius * (0.32 + wave * 0.72), 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.rotate(timeSec * 0.65);
    ctx.strokeStyle = 'rgba(20, 14, 8, 0.8)';
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffd573';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.strokeStyle = '#fff0bf';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (hint.radius - 7), Math.sin(a) * (hint.radius - 7));
      ctx.lineTo(Math.cos(a) * (hint.radius + 7), Math.sin(a) * (hint.radius + 7));
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(22, 16, 10, 0.9)';
    ctx.strokeStyle = '#f2c86b';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(-42, -hint.radius - 22, 84, 17, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe59c';
    ctx.font = '800 9px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('COMPASS HINT', 0, -hint.radius - 13.5);
    ctx.restore();
  }

  drawMissCross(ctx, mark) {
    const t = mark.age / mark.maxAge;
    const alpha = Math.max(0, 1 - t);
    const sz = 10 + t * 5;
    ctx.save();
    ctx.translate(mark.x, mark.y);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(18, 10, 8, 0.82)';
    ctx.lineWidth = 5.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-sz, -sz);
    ctx.lineTo(sz, sz);
    ctx.moveTo(sz, -sz);
    ctx.lineTo(-sz, sz);
    ctx.stroke();
    ctx.strokeStyle = '#ff6157';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();
  }

  drawParticles(ctx, particles) {
    ctx.save();
    for (const p of particles) {
      const alpha = Math.max(0, 1 - p.age / p.maxAge);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.6 + alpha * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawFloatingTexts(ctx, texts) {
    ctx.save();
    ctx.font = '800 12.5px Consolas, monospace';
    ctx.textAlign = 'center';
    for (const ft of texts) {
      const alpha = Math.max(0, 1 - ft.age / ft.maxAge);
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3.8;
      ctx.strokeStyle = 'rgba(15, 11, 8, 0.9)';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
  }

  drawSyncReticle(ctx, x, y, isPrimary, isKeyboard) {
    ctx.save();
    ctx.translate(x, y);
    const radius = isKeyboard ? 14 : 11;
    const color = isPrimary ? '#f7dfa2' : '#ff8a7a';

    ctx.strokeStyle = 'rgba(16, 10, 8, 0.72)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-radius - 5, 0);
    ctx.lineTo(-radius + 3, 0);
    ctx.moveTo(radius - 3, 0);
    ctx.lineTo(radius + 5, 0);
    ctx.moveTo(0, -radius - 5);
    ctx.lineTo(0, -radius + 3);
    ctx.moveTo(0, radius - 3);
    ctx.lineTo(0, radius + 5);
    ctx.stroke();
    ctx.restore();
  }

  drawBrassLoupe(ctx, hiDpiSource, x, y, isPrimary, inkProofMode, calloutText) {
    const r = TIMING.loupeRadius;
    const zoom = TIMING.loupeZoom;
    const srcHalf = (r / zoom) * PLATE_DPR;
    const sx = x * PLATE_DPR - srcHalf;
    const sy = y * PLATE_DPR - srcHalf;

    ctx.save();
    // Graphic drop shadow
    ctx.fillStyle = 'rgba(10, 7, 5, 0.5)';
    ctx.beginPath();
    ctx.arc(x + 4, y + 6, r + 5, 0, Math.PI * 2);
    ctx.fill();

    // Clipped 2.25x lens interior (from 2x HiDPI buffer -> razor crisp!)
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = inkProofMode ? '#102438' : '#18130f';
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.drawImage(hiDpiSource, sx, sy, srcHalf * 2, srcHalf * 2, x - r, y - r, r * 2, r * 2);

    // Registration crosshair inside lens
    ctx.strokeStyle = inkProofMode ? 'rgba(128, 236, 255, 0.78)' : 'rgba(247, 219, 146, 0.65)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x - 12, y);
    ctx.lineTo(x + 12, y);
    ctx.moveTo(x, y - 12);
    ctx.lineTo(x, y + 12);
    ctx.stroke();

    // Subtle glass specular arc
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, r - 6, Math.PI * 1.12, Math.PI * 1.48);
    ctx.stroke();
    ctx.restore();

    // Heavy ink + brass/cyan registration collar
    ctx.strokeStyle = '#18120e';
    ctx.lineWidth = 7.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = inkProofMode ? '#6ce4ff' : isPrimary ? '#f2cf88' : '#f07f6a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    // Bottom collar pill
    const badgeLabel = inkProofMode ? 'INK-PROOF · 2.25×' : 'DAYLIGHT · 2.25×';
    const bw = inkProofMode ? 114 : 106;
    ctx.fillStyle = inkProofMode ? '#0e2436' : '#1d1610';
    ctx.strokeStyle = inkProofMode ? '#6ce4ff' : '#e5be70';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x - bw / 2, y + r - 8, bw, 17, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = inkProofMode ? '#ccf6ff' : '#f7ebd4';
    ctx.font = '800 9px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeLabel, x, y + r + 0.5);

    // Optional compact editorial proof callout pill above loupe
    if (calloutText) {
      ctx.font = '800 9.5px Consolas, monospace';
      const tw = Math.min(220, ctx.measureText(calloutText).width + 18);
      const cy = Math.max(18, y - r - 18);
      const cx = Math.max(tw / 2 + 12, Math.min(PLATE_WIDTH - tw / 2 - 12, x));
      ctx.fillStyle = 'rgba(17, 13, 12, 0.94)';
      ctx.strokeStyle = '#ff7266';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(cx - tw / 2, cy - 10, tw, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe8d6';
      ctx.fillText(calloutText, cx, cy + 0.5);
    }

    ctx.restore();
  }
}
