// Refined museum HUD, 3x3 live-rendered Folio Atlas, collapsible Verification Ledger & Results Timeline.

import { DIFF_CATEGORIES, FOCUS_WAGER, MODES, TIERS } from './config.js';

const getScene = (s) => s.scenes[s.sceneIndex] || s.scenes[0];
const getMode = (s) => MODES[s.modeId] || MODES.classic;
const getAccuracy = (s) => (s.hits + s.misses === 0 ? 100 : Math.round((s.hits / (s.hits + s.misses)) * 100));

export function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class HudController {
  constructor(renderer, handlers) {
    this.renderer = renderer;
    this.handlers = handlers;
    this.el = {
      app: document.getElementById('app'),
      plateNum: document.getElementById('hud-plate-num'),
      tierBadge: document.getElementById('hud-tier'),
      modeBadge: document.getElementById('hud-mode'),
      sceneTitle: document.getElementById('hud-scene-title'),
      foundText: document.getElementById('hud-found-text'),
      remText: document.getElementById('hud-rem-text'),
      pips: document.getElementById('hud-pips'),
      timerWrap: document.getElementById('hud-timer-wrap'),
      timerVal: document.getElementById('hud-timer-val'),
      lowTimePill: document.getElementById('hud-low-time'),
      timerFill: document.getElementById('hud-timer-fill'),
      scoreVal: document.getElementById('hud-score'),
      streakVal: document.getElementById('hud-streak'),
      btnFocus: document.getElementById('btn-focus'),
      btnHint: document.getElementById('btn-hint'),
      hintCount: document.getElementById('hud-hint-count'),
      btnLoupe: document.getElementById('btn-loupe'),
      btnMute: document.getElementById('btn-mute'),
      coords: document.getElementById('hud-coords'),
      bannerTag: document.getElementById('banner-tag'),
      bannerText: document.getElementById('banner-text'),
      accStat: document.getElementById('stat-acc'),
      ledgerDrawer: document.getElementById('ledger-drawer'),
      ledgerMeta: document.getElementById('ledger-meta'),
      ledgerChips: document.getElementById('ledger-chips'),
      atlasOverlay: document.getElementById('atlas-overlay'),
      atlasGrid: document.getElementById('atlas-grid'),
      atlasModes: document.getElementById('atlas-modes'),
      atlasProgress: document.getElementById('atlas-progress'),
      dailyMeta: document.getElementById('daily-meta'),
      endlessMeta: document.getElementById('endless-meta'),
      modalOverlay: document.getElementById('modal-overlay'),
      modalTitle: document.getElementById('modal-title'),
      modalSub: document.getElementById('modal-sub'),
      modalStats: document.getElementById('modal-stats'),
      modalLog: document.getElementById('modal-log'),
      modalPrimary: document.getElementById('modal-primary'),
      modalSecondary: document.getElementById('modal-secondary'),
    };
    this._atlasBuilt = false;
    this._bindButtons();
  }

  _bindButtons() {
    document.getElementById('btn-atlas').onclick = () => this.handlers.onToggleAtlas();
    document.getElementById('btn-hint').onclick = () => this.handlers.onHint();
    document.getElementById('btn-loupe').onclick = () => this.handlers.onToggleLoupe();
    document.getElementById('btn-focus').onclick = () => this.handlers.onWager();
    document.getElementById('btn-mute').onclick = () => this.handlers.onToggleMute();
    document.getElementById('btn-pause').onclick = () => this.handlers.onTogglePause();
    document.getElementById('btn-daily').onclick = () => this.handlers.onStartDaily();
    document.getElementById('btn-endless').onclick = () => this.handlers.onStartEndless();
    document.getElementById('btn-begin').onclick = () => this.handlers.onCloseAtlas();
  }

  buildAtlasOnce(state) {
    if (this._atlasBuilt) return;
    this._atlasBuilt = true;
    this.el.atlasGrid.innerHTML = '';

    state.scenes.forEach((scene, idx) => {
      const tier = TIERS[scene.tier] || TIERS.standard;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'atlas-card';
      card.dataset.idx = String(idx);
      card.innerHTML = `
        <div class="atlas-thumb-wrap">
          <canvas class="atlas-thumb" width="300" height="176"></canvas>
          <span class="atlas-plate-tag">${scene.plateCode}</span>
          <span class="atlas-tier-tag" style="color:${tier.color};background:${tier.bg};border-color:${tier.color}55">${tier.label}</span>
        </div>
        <div class="atlas-card-foot">
          <div class="atlas-card-row">
            <span class="atlas-card-title">${scene.title}</span>
            <span class="atlas-diff-count">${scene.differences.length} DIFFS</span>
          </div>
          <div class="atlas-card-row atlas-card-sub">
            <span class="atlas-stars" data-stars="${scene.id}">☆☆☆</span>
            <span class="atlas-best" data-best="${scene.id}">${scene.subtitle}</span>
          </div>
        </div>
      `;
      card.onclick = () => this.handlers.onSelectPlate(idx);
      this.el.atlasGrid.appendChild(card);
      const canvas = card.querySelector('canvas');
      this.renderer.renderThumbnail(canvas, scene);
    });

    this.el.atlasModes.innerHTML = '';
    Object.values(MODES).forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-btn';
      btn.dataset.mode = m.id;
      btn.innerHTML = `<span class="mode-btn-title">${m.label}</span><span class="mode-btn-desc">${m.desc}</span>`;
      btn.onclick = () => this.handlers.onSelectMode(m.id);
      this.el.atlasModes.appendChild(btn);
    });
  }

  sync(state) {
    const scene = getScene(state);
    const mode = getMode(state);
    const tier = TIERS[scene.tier] || TIERS.standard;
    const found = state.foundMap.size;
    const total = state.activeDiffs.length;
    const rem = total - found;

    this.el.plateNum.textContent = state.runKind === 'daily'
      ? 'DAILY CASE'
      : state.runKind === 'endless'
        ? `REMIX #${state.endlessStage}`
        : scene.plateCode;
    this.el.tierBadge.textContent = tier.label;
    this.el.tierBadge.style.color = tier.color;
    this.el.tierBadge.style.background = tier.bg;
    this.el.modeBadge.textContent = mode.short;
    this.el.sceneTitle.textContent = scene.title;

    this.el.foundText.textContent = `${found} / ${total} FOUND`;
    this.el.remText.textContent = `${rem} REMAINING`;
    if (this.el.pips.childElementCount !== total) {
      this.el.pips.innerHTML = Array.from({ length: total }, () => '<span class="pip"></span>').join('');
    }
    Array.from(this.el.pips.children).forEach((pip, i) => {
      pip.classList.toggle('filled', i < found);
    });

    // Clock & low-time atmospheric urgency frame
    const lowTime = mode.timed && state.status === 'playing' && !state.atlasOpen && state.timeRemainingSec <= 30;
    this.el.app.classList.toggle('low-time', lowTime);
    this.el.timerWrap.classList.toggle('urgent', lowTime);
    this.el.lowTimePill.hidden = !lowTime;
    this.el.timerVal.textContent = mode.timed ? formatClock(state.timeRemainingSec) : 'ZEN';
    const pct = mode.timed ? Math.max(0, Math.min(100, (state.timeRemainingSec / state.totalTimeSec) * 100)) : 100;
    this.el.timerFill.style.width = `${pct}%`;

    this.el.scoreVal.textContent = `${state.score.toLocaleString()} PTS`;
    this.el.streakVal.textContent = `STREAK ×${state.streak}`;

    // Focus Wager button appears cleanly when ready or active
    const wagerReady = !state.wager.active && state.streak >= FOCUS_WAGER.unlockStreak;
    this.el.btnFocus.hidden = !(state.wager.active || wagerReady);
    this.el.btnFocus.classList.toggle('active', state.wager.active);
    this.el.btnFocus.innerHTML = state.wager.active
      ? `3× FOCUS <strong>${state.wager.progress}/${FOCUS_WAGER.targetFinds}</strong>`
      : `3× FOCUS <kbd>F</kbd>`;

    this.el.hintCount.textContent = String(state.hintsRemaining);
    this.el.btnHint.disabled = state.hintsRemaining <= 0;
    this.el.btnLoupe.classList.toggle('active', state.loupeActive);
    this.el.btnMute.textContent = state.muted ? '🔇' : '🔊';
    this.el.coords.textContent = `X ${Math.round(state.cursor.x)} · Y ${Math.round(state.cursor.y)}`;

    // Bottom editorial banner
    this.el.bannerTag.textContent = state.banner.tag;
    this.el.bannerTag.className = `banner-tag tone-${state.banner.tone}`;
    this.el.bannerText.textContent = state.banner.text;
    const acc = getAccuracy(state);
    this.el.accStat.textContent = `ACCURACY ${acc}% · MISSES ${state.misses}`;

    // Collapsible Verification Ledger (last 4 timestamped finds)
    this.el.ledgerDrawer.hidden = !state.ledgerOpen || state.atlasOpen;
    if (state.ledgerOpen) {
      this.el.ledgerMeta.textContent = `VERIFICATION LEDGER · ${found}/${total} · ${acc}% ACC · ×${state.bestStreak} BEST`;
      this.el.ledgerChips.innerHTML = state.ledger.slice(-4).map((item) => {
        const cat = DIFF_CATEGORIES[item.type] || DIFF_CATEGORIES.craft;
        return `<span class="ledger-chip${item.wagered ? ' gold' : ''}"><strong>#${item.order}</strong> <em>${formatClock(item.foundAtSec)}</em> <b style="color:${cat.color}">${cat.short}</b> ${item.label.split(' ').slice(0, 4).join(' ')}</span>`;
      }).join('');
    }

    // 3x3 Live-Rendered Folio Atlas
    this.el.atlasOverlay.hidden = !state.atlasOpen;
    if (state.atlasOpen) {
      this.buildAtlasOnce(state);
      let catalogued = 0;
      let totalDiffs = 0;
      let totalStars = 0;
      state.scenes.forEach((s, i) => {
        totalDiffs += s.differences.length;
        const p = state.progress.plates[s.id];
        if (p) { catalogued += p.bestFound || 0; totalStars += p.stars || 0; }
        const card = this.el.atlasGrid.children[i];
        if (card) {
          card.classList.toggle('selected', i === state.sceneIndex);
          const starEl = card.querySelector(`[data-stars="${s.id}"]`);
          const bestEl = card.querySelector(`[data-best="${s.id}"]`);
          if (starEl) {
            const st = p?.stars || 0;
            starEl.textContent = '★'.repeat(st) + '☆'.repeat(3 - st);
            starEl.classList.toggle('lit', st > 0);
          }
          if (bestEl && p?.bestScore) {
            bestEl.textContent = `BEST ${p.bestScore.toLocaleString()} PTS`;
          }
        }
      });
      Array.from(this.el.atlasModes.children).forEach((b) => {
        b.classList.toggle('selected', b.dataset.mode === state.modeId);
      });
      this.el.dailyMeta.textContent = `${state.dailyInfo.label} · 8 CURATED DIFFERENCES`;
      this.el.endlessMeta.textContent = state.progress.endlessBest
        ? `BEST ${state.progress.endlessBest.toLocaleString()} PTS · 9-PLATE GAUNTLET`
        : 'SEEDED 9-PLATE CIRCUIT · TIGHTENING CLOCK';
      this.el.atlasProgress.textContent = `ARCHIVE PROGRESS: ${catalogued} / ${totalDiffs} DIFFERENCES CATALOGUED · ${totalStars} / ${state.scenes.length * 3} STARS`;
    }

    // Pause / Completion Modal
    const showModal = !state.atlasOpen && state.status !== 'playing';
    this.el.modalOverlay.hidden = !showModal;
    if (showModal) this._renderModal(state, scene, acc);
  }

  _renderModal(state, scene, acc) {
    if (state.status === 'paused') {
      this.el.modalTitle.textContent = 'Inspection Paused';
      this.el.modalSub.textContent = `${scene.plateCode} · ${scene.title}`;
      this.el.modalStats.innerHTML = '';
      this.el.modalLog.innerHTML = '';
      this.el.modalPrimary.textContent = 'Resume Inspection';
      this.el.modalPrimary.onclick = () => this.handlers.onTogglePause();
      this.el.modalSecondary.textContent = 'Open Folio Atlas';
      this.el.modalSecondary.onclick = () => this.handlers.onToggleAtlas();
      return;
    }

    const won = state.status === 'won';
    this.el.modalTitle.textContent = won ? 'Folio Verified' : 'Press Clock Expired';
    this.el.modalSub.textContent = `${scene.plateCode} · ${scene.title}`;
    this.el.modalStats.innerHTML = `
      <div class="m-stat"><span>SCORE</span><strong>${state.score.toLocaleString()}</strong></div>
      <div class="m-stat"><span>ACCURACY</span><strong>${acc}%</strong></div>
      <div class="m-stat"><span>BEST STREAK</span><strong>×${state.bestStreak}</strong></div>
      <div class="m-stat"><span>FOUND</span><strong>${state.foundMap.size}/${state.activeDiffs.length}</strong></div>
    `;
    this.el.modalLog.innerHTML = state.ledger.slice(0, 6).map((e) => {
      const cat = DIFF_CATEGORIES[e.type] || DIFF_CATEGORIES.craft;
      return `<div class="m-log-row"><span>#${e.order} · ${formatClock(e.foundAtSec)}</span><b style="color:${cat.color}">${cat.short}</b><em>${e.label}</em></div>`;
    }).join('');
    this.el.modalPrimary.textContent = won ? 'Next Illustrated Plate' : 'Retry Plate';
    this.el.modalPrimary.onclick = () => (won ? this.handlers.onNextPlate() : this.handlers.onRestart());
    this.el.modalSecondary.textContent = 'Folio Atlas';
    this.el.modalSecondary.onclick = () => this.handlers.onToggleAtlas();
  }
}
