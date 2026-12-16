// HUD synchronization, Case Atlas gallery builder, timer urgency state, and Inspector Report modal.

import { DIFFICULTY_TIERS, TIMING } from './config.js';
import { computeStarRating, getAccuracyPercent, getActiveMode, getActiveScene } from './state.js';

export function formatClock(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createHudController(renderer, callbacks) {
  const el = {
    hudPlateNum: document.getElementById('hud-plate-num'),
    hudDifficulty: document.getElementById('hud-difficulty'),
    hudMode: document.getElementById('hud-mode'),
    hudSceneTitle: document.getElementById('hud-scene-title'),
    hudFoundText: document.getElementById('hud-found-text'),
    hudRemainingText: document.getElementById('hud-remaining-text'),
    hudPips: document.getElementById('hud-pips'),
    hudTimerBox: document.getElementById('hud-timer-box'),
    hudTimerLabel: document.getElementById('hud-timer-label'),
    hudTimerText: document.getElementById('hud-timer-text'),
    hudLowTimePill: document.getElementById('hud-low-time-pill'),
    hudTimerFill: document.getElementById('hud-timer-fill'),
    hudScore: document.getElementById('hud-score'),
    hudStreak: document.getElementById('hud-streak'),
    btnHint: document.getElementById('btn-hint'),
    hudHintCount: document.getElementById('hud-hint-count'),
    hudHintCooldown: document.getElementById('hud-hint-cooldown'),
    btnLoupe: document.getElementById('btn-loupe'),
    btnSound: document.getElementById('btn-sound'),
    btnPause: document.getElementById('btn-pause'),
    btnAtlas: document.getElementById('btn-atlas'),
    stageFrame: document.getElementById('stage-frame'),
    coordReadoutLeft: document.getElementById('coord-readout-left'),
    discoveryToast: document.getElementById('discovery-toast'),
    toastBadge: document.getElementById('toast-badge'),
    toastMessage: document.getElementById('toast-message'),
    footerAccuracy: document.getElementById('footer-accuracy'),
    footerMistakes: document.getElementById('footer-mistakes'),
    overlayAtlas: document.getElementById('overlay-atlas'),
    atlasGrid: document.getElementById('atlas-grid'),
    atlasStats: document.getElementById('atlas-stats'),
    modeSelector: document.getElementById('mode-selector'),
    btnPlayFeatured: document.getElementById('btn-play-featured'),
    overlayPause: document.getElementById('overlay-pause'),
    pauseSceneName: document.getElementById('pause-scene-name'),
    btnResume: document.getElementById('btn-resume'),
    btnPauseRestart: document.getElementById('btn-pause-restart'),
    btnPauseAtlas: document.getElementById('btn-pause-atlas'),
    overlayReport: document.getElementById('overlay-report'),
    reportEyebrow: document.getElementById('report-eyebrow'),
    reportTitle: document.getElementById('report-title'),
    reportStars: document.getElementById('report-stars'),
    repFound: document.getElementById('rep-found'),
    repTime: document.getElementById('rep-time'),
    repAccuracy: document.getElementById('rep-accuracy'),
    repStreak: document.getElementById('rep-streak'),
    repScore: document.getElementById('rep-score'),
    reportLedger: document.getElementById('report-ledger'),
    btnReportNext: document.getElementById('btn-report-next'),
    btnReportInspect: document.getElementById('btn-report-inspect'),
    btnReportReplay: document.getElementById('btn-report-replay'),
    btnReportAtlas: document.getElementById('btn-report-atlas'),
    inspectBanner: document.getElementById('inspect-banner'),
    btnShowReport: document.getElementById('btn-show-report'),
    btnInspectNext: document.getElementById('btn-inspect-next'),
  };

  let lastPipSignature = '';
  let lastReportSignature = '';

  // Wire UI buttons
  el.btnAtlas.addEventListener('click', callbacks.onOpenAtlas);
  el.btnHint.addEventListener('click', callbacks.onHint);
  el.btnLoupe.addEventListener('click', callbacks.onToggleLoupe);
  el.btnSound.addEventListener('click', callbacks.onToggleSound);
  el.btnPause.addEventListener('click', callbacks.onTogglePause);
  el.btnPlayFeatured.addEventListener('click', callbacks.onStartFeatured);
  el.btnResume.addEventListener('click', callbacks.onTogglePause);
  el.btnPauseRestart.addEventListener('click', callbacks.onRestart);
  el.btnPauseAtlas.addEventListener('click', callbacks.onOpenAtlas);
  el.btnReportNext.addEventListener('click', callbacks.onNextPlate);
  el.btnReportInspect.addEventListener('click', callbacks.onInspectBoard);
  el.btnReportReplay.addEventListener('click', callbacks.onRestart);
  el.btnReportAtlas.addEventListener('click', callbacks.onOpenAtlas);
  el.btnShowReport.addEventListener('click', callbacks.onShowReport);
  el.btnInspectNext.addEventListener('click', callbacks.onNextPlate);

  el.modeSelector.querySelectorAll('.mode-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onSelectMode(btn.dataset.mode);
    });
  });

  function renderAtlasCards(state) {
    el.atlasGrid.innerHTML = '';
    let totalFound = 0;
    let totalDiffs = 0;
    let totalStars = 0;

    state.scenes.forEach((scene, index) => {
      totalDiffs += scene.differences.length;
      const saved = state.progress.chapters[scene.id] || { stars: 0, bestScore: 0, foundCount: 0 };
      totalFound += saved.foundCount;
      totalStars += saved.stars;

      const tier = DIFFICULTY_TIERS[scene.tier] || DIFFICULTY_TIERS.standard;
      const card = document.createElement('button');
      card.className = `chapter-card${index === state.sceneIndex ? ' featured' : ''}`;
      card.type = 'button';

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'chapter-thumb-wrap';
      const thumbCanvas = document.createElement('canvas');
      renderer.renderThumbnail(scene, thumbCanvas);
      thumbWrap.appendChild(thumbCanvas);

      const platePill = document.createElement('span');
      platePill.className = 'thumb-plate-pill';
      platePill.textContent = scene.plateCode;
      thumbWrap.appendChild(platePill);

      const diffPill = document.createElement('span');
      diffPill.className = `thumb-diff-pill ${tier.cssClass}`;
      diffPill.textContent = tier.label;
      thumbWrap.appendChild(diffPill);

      const body = document.createElement('div');
      body.className = 'chapter-body';

      const head = document.createElement('div');
      head.className = 'chapter-head';
      head.innerHTML = `<span class="chapter-name">${scene.title}</span><span class="chapter-count">${scene.differences.length} DIFFS</span>`;

      const starsHtml = [1, 2, 3]
        .map((n) => (n <= saved.stars ? '&#9733;' : '<span class="dim-star">&#9733;</span>'))
        .join('');

      const meta = document.createElement('div');
      meta.className = 'chapter-meta';
      meta.innerHTML = `<span class="chapter-stars">${starsHtml}</span><span>${saved.bestScore > 0 ? `BEST ${saved.bestScore.toLocaleString()} PTS` : scene.subtitle}</span>`;

      body.appendChild(head);
      body.appendChild(meta);
      card.appendChild(thumbWrap);
      card.appendChild(body);
      card.addEventListener('click', () => callbacks.onSelectPlate(index));
      el.atlasGrid.appendChild(card);
    });

    el.atlasStats.textContent = `ARCHIVE PROGRESS: ${totalFound} / ${totalDiffs} ANOMALIES CATALOGUED · ${totalStars} / ${state.scenes.length * 3} STARS`;

    el.modeSelector.querySelectorAll('.mode-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.mode === state.modeId);
    });
  }

  function renderReportModal(state) {
    const scene = getActiveScene(state);
    const mode = getActiveMode(state);
    const cleared = state.outcome === 'cleared';
    const stars = computeStarRating(state);

    el.reportEyebrow.textContent = cleared ? `${scene.plateCode} · INSPECTION COMPLETE` : `${scene.plateCode} · CLOCK EXPIRED`;
    el.reportTitle.textContent = cleared ? `${scene.title} Cleared!` : `Time Up — ${scene.title}`;
    el.reportStars.innerHTML = [1, 2, 3]
      .map((n) => (n <= stars ? '&#9733;' : '<span class="dim-star">&#9733;</span>'))
      .join('');

    el.repFound.textContent = `${state.foundIds.length} / ${scene.differences.length}`;
    el.repTime.textContent = mode.timed ? formatClock(state.timeRemaining) : 'ZEN';
    el.repAccuracy.textContent = `${getAccuracyPercent(state)}%`;
    el.repStreak.textContent = `×${Math.max(1, state.maxStreak)}`;
    el.repScore.textContent = state.score.toLocaleString();

    el.reportLedger.innerHTML = '';
    scene.differences.forEach((diff) => {
      const wasFound = state.foundIds.includes(diff.id);
      const li = document.createElement('li');
      li.className = wasFound ? 'found-item' : 'missed-item';
      li.innerHTML = `<span class="ledger-mark">${wasFound ? '&#10003;' : '&#10007;'}</span><span>${diff.label}</span>`;
      el.reportLedger.appendChild(li);
    });

    const hasNext = state.sceneIndex < state.scenes.length - 1;
    el.btnReportNext.textContent = hasNext ? 'NEXT PLATE →' : 'PLATE I →';
  }

  function sync(state) {
    const scene = getActiveScene(state);
    const mode = getActiveMode(state);
    const tier = DIFFICULTY_TIERS[scene.tier] || DIFFICULTY_TIERS.standard;

    el.hudPlateNum.textContent = scene.plateCode;
    el.hudDifficulty.textContent = tier.label;
    el.hudDifficulty.className = `diff-badge ${tier.cssClass}`;
    el.hudMode.textContent = mode.label;
    el.hudSceneTitle.textContent = scene.title;

    const total = scene.differences.length;
    const found = state.foundIds.length;
    const remaining = Math.max(0, total - found);
    el.hudFoundText.textContent = `${found} / ${total} FOUND`;
    el.hudRemainingText.textContent = remaining === 0 ? 'ALL FOUND!' : `${remaining} REMAINING`;

    const pipSig = `${scene.id}:${found}:${state.revealedMissedIds.length}`;
    if (pipSig !== lastPipSignature) {
      lastPipSignature = pipSig;
      el.hudPips.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const pip = document.createElement('span');
        pip.className = 'pip-slot';
        if (i < found) pip.classList.add('found');
        else if (state.revealedMissedIds.length > 0) pip.classList.add('missed');
        el.hudPips.appendChild(pip);
      }
    }

    // Timer & Urgency frame state
    const ratio = mode.timed ? Math.max(0, Math.min(1, state.timeRemaining / Math.max(1, state.timeTotal))) : 1;
    const isUrgent = state.screen === 'playing' && mode.timed && state.timeRemaining <= TIMING.urgentThresholdSec;
    const isWarn = state.screen === 'playing' && mode.timed && !isUrgent && ratio <= TIMING.warnThresholdRatio;

    el.hudTimerLabel.textContent = mode.timed ? 'TIME LEFT' : 'ZEN CLOCK';
    el.hudTimerText.textContent = mode.timed ? formatClock(state.timeRemaining) : formatClock(state.elapsedSec);
    el.hudTimerFill.style.width = `${(ratio * 100).toFixed(1)}%`;
    el.hudTimerBox.classList.toggle('warn', isWarn);
    el.hudTimerBox.classList.toggle('urgent', isUrgent);
    el.hudTimerBox.classList.toggle('penalty-flash', state.penaltyFlashTimer > 0);
    el.hudLowTimePill.classList.toggle('hidden', !isUrgent);

    el.stageFrame.classList.toggle('urgent', isUrgent);
    el.stageFrame.classList.toggle('shake', state.shakeTimer > 0);

    // Score, streak & controls
    el.hudScore.innerHTML = `${state.score.toLocaleString()} <span class="score-unit">PTS</span>`;
    el.hudStreak.textContent = state.streak > 1 ? `STREAK ×${state.streak}` : 'STREAK ×1';

    el.hudHintCount.textContent = String(state.hintsRemaining);
    el.btnHint.disabled = state.screen !== 'playing' || state.hintsRemaining <= 0 || state.hintCooldown > 0 || Boolean(state.activeHint);
    const cdPct = mode.hintCooldownSec > 0 ? Math.min(100, (state.hintCooldown / mode.hintCooldownSec) * 100) : 0;
    el.hudHintCooldown.style.width = `${cdPct.toFixed(1)}%`;

    el.btnLoupe.classList.toggle('active', state.loupeActive || state.loupeRightClickHold);
    el.btnSound.textContent = state.soundEnabled ? '🔊' : '🔇';
    el.coordReadoutLeft.textContent = `X ${String(Math.round(state.cursor.x)).padStart(3, '0')} · Y ${String(Math.round(state.cursor.y)).padStart(3, '0')}`;

    // Footer toast & accuracy
    el.discoveryToast.className = `discovery-toast ${state.lastToast.tone}`;
    el.toastBadge.textContent = state.lastToast.badge;
    el.toastMessage.textContent = state.lastToast.message;
    el.footerAccuracy.textContent = `ACCURACY ${getAccuracyPercent(state)}%`;
    el.footerMistakes.textContent = `MISSES ${state.mistakes}`;

    // Overlays
    el.overlayAtlas.classList.toggle('hidden', state.screen !== 'atlas');
    el.overlayPause.classList.toggle('hidden', state.screen !== 'paused');
    el.overlayReport.classList.toggle('hidden', state.screen !== 'report');
    el.inspectBanner.classList.toggle('hidden', state.screen !== 'inspect');

    if (state.screen === 'paused') {
      el.pauseSceneName.textContent = `${scene.plateCode} · ${scene.title}`;
    }

    if (state.screen === 'report') {
      const repSig = `${scene.id}:${state.outcome}:${state.score}:${state.foundIds.length}`;
      if (repSig !== lastReportSignature) {
        lastReportSignature = repSig;
        renderReportModal(state);
      }
    }
  }

  return { renderAtlasCards, sync };
}
