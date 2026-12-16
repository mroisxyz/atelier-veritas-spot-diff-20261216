// Dual-plate canvas renderer with cached offscreen plates, animated ink rings, compass hints, and brass 2.2x loupe.

import { PLATE_HEIGHT, PLATE_WIDTH, TIMING } from './config.js';
import { getActiveScene } from './state.js';
import { applyAtelierFinish } from './textures.js';

export class DualPlateRenderer {
  constructor(leftCanvas, rightCanvas) {
    this.leftCanvas = leftCanvas;
    this.rightCanvas = rightCanvas;
    this.leftCtx = leftCanvas.getContext('2d');
    this.rightCtx = rightCanvas.getContext('2d');

    this.cachedSceneId = null;
    this.leftBuffer = this.createOffscreenPlate();
    this.rightBuffer = this.createOffscreenPlate();
  }

  createOffscreenPlate() {
    const c = document.createElement('canvas');
    c.width = PLATE_WIDTH;
    c.height = PLATE_HEIGHT;
    return c;
  }

  ensureSceneBuffers(scene) {
    if (this.cachedSceneId === scene.id) return;
    this.cachedSceneId = scene.id;

    const lCtx = this.leftBuffer.getContext('2d');
    lCtx.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    scene.render(lCtx, false);
    applyAtelierFinish(lCtx, scene.warmTint);

    const rCtx = this.rightBuffer.getContext('2d');
    rCtx.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    scene.render(rCtx, true);
    applyAtelierFinish(rCtx, scene.warmTint);
  }

  renderThumbnail(scene, targetCanvas) {
    targetCanvas.width = 360;
    targetCanvas.height = 174;
    const temp = this.createOffscreenPlate();
    const tCtx = temp.getContext('2d');
    scene.render(tCtx, false);
    applyAtelierFinish(tCtx, scene.warmTint);

    const ctx = targetCanvas.getContext('2d');
    // Slight panoramic crop focusing on the rich midground of each plate
    ctx.drawImage(temp, 0, 52, PLATE_WIDTH, 290, 0, 0, targetCanvas.width, targetCanvas.height);
  }

  render(state, timeSec) {
    const scene = getActiveScene(state);
    this.ensureSceneBuffers(scene);

    this.renderSinglePlate(this.leftCtx, this.leftBuffer, state, scene, 'left', timeSec);
    this.renderSinglePlate(this.rightCtx, this.rightBuffer, state, scene, 'right', timeSec);
  }

  renderSinglePlate(ctx, buffer, state, scene, side, timeSec) {
    ctx.clearRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
    ctx.drawImage(buffer, 0, 0);

    // Subtle synchronized ambient dust motes (identical across both plates so never distracting)
    this.drawAmbientMotes(ctx, scene, timeSec);

    // Pause veil hides artwork cleanly while timer is paused
    if (state.screen === 'paused') {
      ctx.fillStyle = 'rgba(18, 14, 11, 0.92)';
      ctx.fillRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT);
      ctx.fillStyle = '#d9b066';
      ctx.font = '700 18px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('PLATE VEILED', PLATE_WIDTH / 2, PLATE_HEIGHT / 2);
      return;
    }

    // Found difference calligraphic markers
    for (const diff of scene.differences) {
      if (state.foundIds.includes(diff.id)) {
        const meta = state.foundMeta[diff.id] || { order: 1, animProgress: 1 };
        this.drawFoundMarker(ctx, diff, meta, timeSec);
      } else if (state.revealedMissedIds.includes(diff.id)) {
        this.drawMissedMarker(ctx, diff, timeSec);
      }
    }

    // Behaving compass hint halo
    if (state.activeHint) {
      this.drawCompassHint(ctx, state.activeHint, timeSec);
    }

    // Misclick marks
    for (const mark of state.missMarks) {
      if (mark.panelSide === side) {
        this.drawMissCross(ctx, mark);
      }
    }

    // Celebration particles & floating score callouts
    this.drawParticles(ctx, state.particles);
    this.drawFloatingTexts(ctx, state.floatingTexts);

    // Synchronized ghost crosshair or dual brass 2.2x loupe
    if (state.screen === 'playing' && state.cursor.visible) {
      const loupeOn = state.loupeActive || state.loupeRightClickHold;
      if (loupeOn) {
        this.drawBrassLoupe(ctx, buffer, state.cursor.x, state.cursor.y, side === state.cursor.activePanel);
      } else {
        this.drawSyncReticle(ctx, state.cursor.x, state.cursor.y, side === state.cursor.activePanel, state.cursor.viaKeyboard);
      }
    }
  }

  drawAmbientMotes(ctx, scene, timeSec) {
    ctx.save();
    const color = scene.moteColor || 'rgba(255, 236, 186, 0.22)';
    ctx.fillStyle = color;
    for (let i = 0; i < 14; i++) {
      const px = ((i * 89.3 + timeSec * (4 + (i % 3) * 2.2)) % (PLATE_WIDTH + 20)) - 10;
      const py = ((i * 53.7 + Math.sin(timeSec * 0.7 + i * 1.4) * 14) % PLATE_HEIGHT + PLATE_HEIGHT) % PLATE_HEIGHT;
      const r = 1.1 + (i % 3) * 0.55;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawFoundMarker(ctx, diff, meta, timeSec) {
    const p = meta.animProgress;
    const ease = 1 - Math.pow(1 - p, 3);
    const radius = Math.max(20, diff.r + 3);
    const pulse = 1 + Math.sin(timeSec * 3 + meta.order) * 0.03;

    ctx.save();
    ctx.translate(diff.x, diff.y);

    // Subtle soft emerald-gold halo fill
    ctx.fillStyle = 'rgba(68, 200, 139, 0.14)';
    ctx.beginPath();
    ctx.arc(0, 0, radius * ease, 0, Math.PI * 2);
    ctx.fill();

    // Outer shadow stroke for high readability over both bright and dark art
    ctx.strokeStyle = 'rgba(14, 10, 7, 0.72)';
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, radius * pulse, -Math.PI * 0.65, -Math.PI * 0.65 + Math.PI * 2 * ease);
    ctx.stroke();

    // Crisp luminous emerald-gold ring
    ctx.strokeStyle = '#5ee8a6';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 0, radius * pulse, -Math.PI * 0.65, -Math.PI * 0.65 + Math.PI * 2 * ease);
    ctx.stroke();

    // Secondary delicate inner brass ink ring
    if (ease > 0.45) {
      ctx.strokeStyle = 'rgba(247, 217, 146, 0.85)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, 0, (radius - 3.6) * pulse, -Math.PI * 0.4, -Math.PI * 0.4 + Math.PI * 1.85 * ease);
      ctx.stroke();
    }

    // Small numbered brass seal badge at top-right rim
    if (ease > 0.7) {
      const bx = radius * 0.74;
      const by = -radius * 0.74;
      ctx.fillStyle = '#1b1510';
      ctx.beginPath();
      ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5ee8a6';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#f8f2e4';
      ctx.font = '800 9.5px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(meta.order), bx, by + 0.5);
    }

    ctx.restore();
  }

  drawMissedMarker(ctx, diff, timeSec) {
    const radius = Math.max(21, diff.r + 4);
    ctx.save();
    ctx.translate(diff.x, diff.y);
    ctx.rotate(timeSec * 0.35);

    ctx.strokeStyle = 'rgba(16, 10, 8, 0.75)';
    ctx.lineWidth = 5;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ff7266';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  drawCompassHint(ctx, hint, timeSec) {
    const fadeOut = Math.min(1, (hint.maxAge - hint.age) / 1.2);
    const fadeIn = Math.min(1, hint.age / 0.35);
    const alpha = Math.max(0, Math.min(fadeIn, fadeOut));
    const wave = (timeSec * 0.85) % 1;

    ctx.save();
    ctx.translate(hint.x, hint.y);
    ctx.globalAlpha = alpha;

    // Soft warm amber search glow
    const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, hint.radius * 1.15);
    grad.addColorStop(0, 'rgba(245, 198, 92, 0.16)');
    grad.addColorStop(0.75, 'rgba(245, 180, 68, 0.24)');
    grad.addColorStop(1, 'rgba(245, 180, 68, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Expanding sonar wave inside region
    ctx.strokeStyle = `rgba(255, 224, 140, ${(1 - wave) * 0.8})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius * (0.35 + wave * 0.75), 0, Math.PI * 2);
    ctx.stroke();

    // Rotating segmented brass compass reticle
    ctx.save();
    ctx.rotate(timeSec * 0.7);
    ctx.strokeStyle = 'rgba(20, 14, 8, 0.75)';
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffd573';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, hint.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Four brass compass cardinal ticks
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

    // Compact label pill
    ctx.fillStyle = 'rgba(22, 16, 10, 0.88)';
    ctx.strokeStyle = '#f2c86b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-34, -hint.radius - 22, 68, 17, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffe59c';
    ctx.font = '800 9.5px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HINT ZONE', 0, -hint.radius - 13.5);

    ctx.restore();
  }

  drawMissCross(ctx, mark) {
    const t = mark.age / mark.maxAge;
    const alpha = Math.max(0, 1 - t);
    const sz = 10 + t * 5;
    ctx.save();
    ctx.translate(mark.x, mark.y);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(18, 10, 8, 0.75)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-sz, -sz);
    ctx.lineTo(sz, sz);
    ctx.moveTo(sz, -sz);
    ctx.lineTo(-sz, sz);
    ctx.stroke();

    ctx.strokeStyle = '#ff6d61';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-sz, -sz);
    ctx.lineTo(sz, sz);
    ctx.moveTo(sz, -sz);
    ctx.lineTo(-sz, sz);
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
    ctx.font = '800 13px Consolas, monospace';
    ctx.textAlign = 'center';
    for (const ft of texts) {
      const alpha = Math.max(0, 1 - ft.age / ft.maxAge);
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(15, 11, 8, 0.85)';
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
    const strokeMain = isPrimary ? 'rgba(247, 224, 162, 0.88)' : 'rgba(116, 232, 180, 0.85)';

    ctx.strokeStyle = 'rgba(14, 10, 8, 0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = strokeMain;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshair ticks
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

    ctx.fillStyle = strokeMain;
    ctx.beginPath();
    ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawBrassLoupe(ctx, buffer, x, y, isPrimary) {
    const r = TIMING.loupeRadius;
    const zoom = TIMING.loupeZoom;
    const srcHalf = r / zoom;

    ctx.save();
    // Drop shadow behind magnifying glass
    ctx.fillStyle = 'rgba(10, 7, 5, 0.48)';
    ctx.beginPath();
    ctx.arc(x + 4, y + 6, r + 4, 0, Math.PI * 2);
    ctx.fill();

    // Clip zoomed lens view
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#18130f';
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    ctx.drawImage(
      buffer,
      x - srcHalf,
      y - srcHalf,
      srcHalf * 2,
      srcHalf * 2,
      x - r,
      y - r,
      r * 2,
      r * 2
    );

    // Subtle glass specular arc
    const glassGrad = ctx.createLinearGradient(x - r, y - r, x + r * 0.4, y + r * 0.4);
    glassGrad.addColorStop(0, 'rgba(255, 250, 232, 0.22)');
    glassGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0)');
    glassGrad.addColorStop(1, 'rgba(0, 0, 0, 0.16)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    // Fine reticle inside lens
    ctx.strokeStyle = 'rgba(247, 219, 146, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(x + 10, y);
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x, y + 10);
    ctx.stroke();
    ctx.restore();

    // Brass rim
    ctx.strokeStyle = '#1b140d';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = isPrimary ? '#f2cf88' : '#7ae8b5';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    // 2.2x badge at bottom rim
    ctx.fillStyle = '#1d1610';
    ctx.strokeStyle = isPrimary ? '#e5be70' : '#6be0a9';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x - 21, y + r - 9, 42, 16, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f7ebd4';
    ctx.font = '800 9.5px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2.2×', x, y + r - 0.5);

    ctx.restore();
  }
}
