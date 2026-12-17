// Dual-plate canvas compositor: cached 2x HiDPI art, luminous emerald markers, sparkle bursts, compass hint & crystal 2.4x optical loupe.

import { LOUPE, SCENE_H, SCENE_W } from './config.js';
import { rrect } from './painter.js';
import { getScene } from './state.js';

export class PlateRenderer {
  constructor(canvasA, canvasB) {
    this.canvasA = canvasA;
    this.canvasB = canvasB;
    this.ctxA = canvasA.getContext('2d');
    this.ctxB = canvasB.getContext('2d');
    this.dpr = Math.min(2, window.devicePixelRatio || 2);

    this.baseA = document.createElement('canvas');
    this.baseB = document.createElement('canvas');
    this.baseA.width = this.baseB.width = SCENE_W * this.dpr;
    this.baseA.height = this.baseB.height = SCENE_H * this.dpr;
    this.cachedKey = null;

    this._sizeCanvas(canvasA);
    this._sizeCanvas(canvasB);
  }

  _sizeCanvas(c) {
    c.width = SCENE_W * this.dpr;
    c.height = SCENE_H * this.dpr;
  }

  ensureSceneCache(state) {
    const scene = getScene(state);
    const activeIds = state.activeDiffs.map((d) => d.id).join(',');
    const key = `${scene.id}|${activeIds}`;
    if (this.cachedKey === key) return;
    this.cachedKey = key;

    const activeSet = new Set(state.activeDiffs.map((d) => d.id));
    for (const [buf, isAltered] of [[this.baseA, false], [this.baseB, true]]) {
      const g = buf.getContext('2d');
      g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      g.clearRect(0, 0, SCENE_W, SCENE_H);
      scene.render(g, (id) => isAltered && activeSet.has(id));
    }
  }

  renderThumbnail(canvas, scene) {
    const g = canvas.getContext('2d');
    const sx = canvas.width / SCENE_W;
    const sy = canvas.height / SCENE_H;
    g.setTransform(sx, 0, 0, sy, 0, 0);
    g.clearRect(0, 0, SCENE_W, SCENE_H);
    scene.render(g, () => false);
  }

  draw(state, nowMs) {
    this.ensureSceneCache(state);
    const pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.006);
    this._drawPanel(this.ctxA, this.baseA, state, pulse, false, nowMs);
    this._drawPanel(this.ctxB, this.baseB, state, pulse, true, nowMs);
  }

  _drawPanel(ctx, base, state, pulse, isRight, nowMs = 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, base.width, base.height);
    ctx.drawImage(base, 0, 0);
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1. Luminous Emerald-Mint Double-Ring Found Markers
    for (const d of state.activeDiffs) {
      const found = state.foundMap.get(d.id);
      if (!found) continue;
      this._drawFoundMarker(ctx, d, found);
    }

    // 2. Animated Golden Compass Hint Ring
    if (state.activeHint) {
      this._drawHintRing(ctx, state.activeHint, pulse);
    }

    // 3. Celebratory Find Sparkle Bursts & Miss Ripples
    for (const fx of state.effects) {
      if (fx.kind === 'burst') this._drawBurst(ctx, fx);
      else this._drawMiss(ctx, fx);
    }

    // 4. Synchronized 2.5x Crystal Optical Glass Loupe (+ optional Blink Comparator)
    if (state.loupeActive && state.cursor.active) {
      const altBase = isRight && state.blinkActive && Math.floor(nowMs / 280) % 2 === 1 ? this.baseA : base;
      this._drawOpticalLoupe(ctx, altBase, state.cursor.x, state.cursor.y, isRight, state.loupeLabel, state.blinkActive);
    } else if (state.cursor.active && state.status === 'playing' && !state.atlasOpen) {
      this._drawCrosshair(ctx, state.cursor.x, state.cursor.y);
    }
  }

  _drawFoundMarker(ctx, diff, found) {
    const r = Math.max(21, Math.min(28, diff.r || 24));
    ctx.save();
    // Soft luminous emerald aura
    ctx.shadowColor = found.wagered ? 'rgba(246, 204, 96, 0.72)' : 'rgba(66, 240, 174, 0.65)';
    ctx.shadowBlur = 10;
    ctx.strokeStyle = found.wagered ? '#f6cc60' : '#4ef2b0';
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.stroke();

    // Inner crisp highlight ring
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r - 3.5, 0, Math.PI * 2);
    ctx.stroke();

    // Numbered archival badge pill
    const bx = diff.x + r * 0.72;
    const by = diff.y - r * 0.72;
    ctx.fillStyle = '#121816';
    ctx.beginPath(); ctx.arc(bx, by, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = found.wagered ? '#f6cc60' : '#4ef2b0';
    ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#fff9ea';
    ctx.font = '800 9.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(found.order), bx, by + 0.5);
    ctx.restore();
  }

  _drawHintRing(ctx, hint, pulse) {
    const r = 34 + pulse * 4;
    ctx.save();
    ctx.strokeStyle = 'rgba(245, 206, 102, 0.92)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.arc(hint.x, hint.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Compass cardinal ticks
    ctx.strokeStyle = '#ffdf84'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(hint.x + Math.cos(a) * (r - 6), hint.y + Math.sin(a) * (r - 6));
      ctx.lineTo(hint.x + Math.cos(a) * (r + 7), hint.y + Math.sin(a) * (r + 7));
      ctx.stroke();
    }

    // Floating HINT ZONE pill
    const py = hint.y - r - 22 > 14 ? hint.y - r - 20 : hint.y + r + 8;
    rrect(ctx, hint.x - 36, py, 72, 16, 8);
    ctx.fillStyle = 'rgba(24, 18, 12, 0.9)'; ctx.fill();
    ctx.strokeStyle = '#f2c85b'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = '#ffe599';
    ctx.font = '800 8.5px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('HINT ZONE', hint.x, py + 8.5);
    ctx.restore();
  }

  _drawBurst(ctx, fx) {
    const t = Math.min(1, fx.age / fx.dur);
    const alpha = Math.max(0, 1 - t * 0.9);
    ctx.save();
    // Expanding emerald-gold shockwave ring
    ctx.strokeStyle = `rgba(92, 245, 182, ${alpha * 0.85})`;
    ctx.lineWidth = 2.5 * (1 - t * 0.5);
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, 22 + t * 26, 0, Math.PI * 2);
    ctx.stroke();

    // 8 radiant golden-mint sparkle motes
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + 0.35;
      const dist = 20 + t * 24;
      const px = fx.x + Math.cos(a) * dist;
      const py = fx.y + Math.sin(a) * dist;
      ctx.fillStyle = i % 2 === 0 ? `rgba(255, 224, 118, ${alpha})` : `rgba(92, 245, 182, ${alpha})`;
      ctx.beginPath(); ctx.arc(px, py, 3.2 * (1 - t * 0.6), 0, Math.PI * 2); ctx.fill();
    }

    // Crisp floating score & streak callout above marker
    const ty = fx.y - 34 - t * 14;
    ctx.globalAlpha = Math.min(1, alpha * 1.25);
    rrect(ctx, fx.x - 42, ty - 11, 84, 20, 10);
    ctx.fillStyle = 'rgba(16, 22, 18, 0.9)'; ctx.fill();
    ctx.strokeStyle = '#56f0b2'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.font = '800 10.5px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffe592';
    ctx.fillText(`${fx.text}  ${fx.sub}`, fx.x, ty - 0.5);
    ctx.restore();
  }

  _drawMiss(ctx, fx) {
    const t = Math.min(1, fx.age / fx.dur);
    const alpha = 1 - t;
    ctx.save();
    ctx.strokeStyle = `rgba(242, 92, 84, ${alpha})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(fx.x, fx.y, 10 + t * 18, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx.x - 7, fx.y - 7); ctx.lineTo(fx.x + 7, fx.y + 7);
    ctx.moveTo(fx.x + 7, fx.y - 7); ctx.lineTo(fx.x - 7, fx.y + 7);
    ctx.stroke();
    ctx.fillStyle = `rgba(255, 152, 146, ${alpha})`;
    ctx.font = '800 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(fx.text, fx.x, fx.y - 16 - t * 10);
    ctx.restore();
  }

  _drawOpticalLoupe(ctx, base, cx, cy, isRight, label, blink = false) {
    const r = LOUPE.radius;
    const zoom = LOUPE.zoom;
    const lx = Math.max(r + 10, Math.min(SCENE_W - r - 10, cx));
    const ly = Math.max(r + 10, Math.min(SCENE_H - r - 18, cy));

    ctx.save();
    // Soft shadow under brass lens rim
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 18;
    ctx.beginPath(); ctx.arc(lx, ly, r + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#141210'; ctx.fill();
    ctx.shadowBlur = 0;

    // Magnified crystal-clear optical glass interior
    ctx.save();
    ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.clip();
    const srcW = (r * 2) / zoom;
    const sx = (cx - srcW / 2) * this.dpr;
    const sy = (cy - srcW / 2) * this.dpr;
    ctx.drawImage(base, sx, sy, srcW * this.dpr, srcW * this.dpr, lx - r, ly - r, r * 2, r * 2);

    // Subtle glass rim reflection & optical warmth
    const gl = ctx.createRadialGradient(lx - r * 0.3, ly - r * 0.35, 4, lx, ly, r);
    gl.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
    gl.addColorStop(0.7, 'rgba(255, 255, 255, 0)');
    gl.addColorStop(1, 'rgba(10, 18, 28, 0.22)');
    ctx.fillStyle = gl;
    ctx.fillRect(lx - r, ly - r, r * 2, r * 2);

    // Fine precision reticle crosshair
    ctx.strokeStyle = 'rgba(255, 232, 166, 0.65)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(lx - 11, ly); ctx.lineTo(lx + 11, ly);
    ctx.moveTo(lx, ly - 11); ctx.lineTo(lx, ly + 11);
    ctx.stroke();
    ctx.restore();

    // Machined Emerald / Gold Brass Rim
    ctx.strokeStyle = isRight ? '#f2cc6e' : '#58f0b4';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(20, 14, 10, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(lx, ly, r + 3, 0, Math.PI * 2); ctx.stroke();

    // Bottom magnification pill
    rrect(ctx, lx - 34, ly + r - 8, 68, 17, 8);
    ctx.fillStyle = 'rgba(16, 14, 12, 0.92)'; ctx.fill();
    ctx.strokeStyle = isRight ? '#f2cc6e' : '#58f0b4'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = '#fff5dc';
    ctx.font = '800 9px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(blink && isRight ? 'BLINK 2.5×' : `${zoom.toFixed(1)}× LOUPE`, lx, ly + r + 1);

    // Optional clean inspection callout above Plate B loupe
    if (isRight && label) {
      const pw = Math.max(128, label.length * 6.4 + 20);
      const py = ly - r - 24 > 8 ? ly - r - 24 : ly + r + 14;
      rrect(ctx, lx - pw / 2, py, pw, 18, 9);
      ctx.fillStyle = 'rgba(18, 14, 12, 0.92)'; ctx.fill();
      ctx.strokeStyle = '#f2cc6e'; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.font = '800 9px system-ui, sans-serif';
      ctx.fillText(label, lx, py + 9.5);
    }
    ctx.restore();
  }

  _drawCrosshair(ctx, x, y) {
    ctx.save();
    ctx.strokeStyle = 'rgba(248, 224, 148, 0.78)';
    ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 14, y); ctx.lineTo(x - 6, y);
    ctx.moveTo(x + 6, y); ctx.lineTo(x + 14, y);
    ctx.moveTo(x, y - 14); ctx.lineTo(x, y - 6);
    ctx.moveTo(x, y + 6); ctx.lineTo(x, y + 14);
    ctx.stroke();
    ctx.restore();
  }
}
