// HUD synchronization, 4x3 Ligne Claire Folio Atlas, Verification Ledger Timeline, and Press Proof Results modal.

import { DIFFICULTY_TIERS, PROOF_TYPES, SCORING, TIMING } from './config.js';
import {
  canActivateVeritasSeal,
  computeStarRating,
  getAccuracyPercent,
  getActiveDifferences,
  getActiveMode,
  getActiveScene,
} from './state.js';

export function formatClock(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createHudController(renderer, callbacks) {
  const el = {
    hudPlateNum: document.getElementById('hud-plate-num'),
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
    hudStrikes: document.getElementById('hud-strikes'),
    hudScore: document.getElementById('hud-score'),
    hudStreak: document.getElementById('hud-streak'),
    btnSeal: document.getElementById('btn-seal'),
    sealLabel: document.getElementById('seal-label'),
    btnHint: document.getElementById('btn-hint'),
    hudHintCount: document.getElementById('hud-hint-count'),
    hudHintCooldown: document.getElementById('hud-hint-cooldown'),
    btnLoupe: document.getElementById('btn-loupe'),
    btnInkProof: document.getElementById('btn-inkproof'),
    btnLedger: document.getElementById('btn-ledger'),
    btnSound: document.getElementById('btn-sound'),
    btnPause: document.getElementById('btn-pause'),
    btnAtlas: document.getElementById('btn-atlas'),
    stageFrame: document.getElementById('stage-frame'),
    wagerStrip: document.getElementById('wager-strip'),
    wagerStripText: document.getElementById('wager-strip-text'),
    coordReadoutLeft: document.getElementById('coord-readout-left'),
    plateRightMeta: document.getElementById('plate-right-meta'),
    footerBar: document.getElementById('footer-bar'),
    discoveryToast: document.getElementById('discovery-toast'),
    toastBadge: document.getElementById('toast-badge'),
    toastMessage: document.getElementById('toast-message'),
    ledgerBar: document.getElementById('ledger-bar'),
    ledgerItems: document.getElementById('ledger-items'),
    ledgerMeta: document.getElementById('ledger-meta'),
    footerAccuracy: document.getElementById('footer-accuracy'),
    footerSeals: document.getElementById('footer-seals'),
    overlayAtlas: document.getElementById('overlay-atlas'),
    atlasGrid: document.getElementById('atlas-grid'),
    atlasStats: document.getElementById('atlas-stats'),
    modeSelector: document.getElementById('mode-selector'),
    btnDailyCase: document.getElementById('btn-daily-case'),
    dailyEditionLabel: document.getElementById('daily-edition-label'),
    btnEndlessRemix: document.getElementById('btn-endless-remix'),
    endlessBestLabel: document.getElementById('endless-best-label'),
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
    repAccuracy: document.getElementById('rep-accuracy'),
    repStreak: document.getElementById('rep-streak'),
    repSeals: document.getElementById('rep-seals'),
    repScore: document.getElementById('rep-score'),
    reportCategories: document.getElementById('report-categories'),
    reportLedger: document.getElementById('report-ledger'),
    btnReportNext: document.getElementById('btn-report-next'),
    btnReportInspect: document.getElementById('btn-report-inspect'),
    btnReportReplay: document.getElementById('btn-report-replay'),
    btnReportAtlas: document.getElementById('btn-report-atlas'),
    inspectBanner: document.getElementById('inspect-banner'),
    btnShowReport: document.getElementById('btn-show-report'),
    btnInspectNext: document.getElementById('btn-inspect-next'),
  };

  let lastPipSig = '';
  let lastLedgerSig = '';
  let lastReportSig = '';

  el.btnAtlas.addEventListener('click', callbacks.onOpenAtlas);
  el.btnSeal.addEventListener('click', callbacks.onActivateSeal);
  el.btnHint.addEventListener('click', callbacks.onHint);
  el.btnLoupe.addEventListener('click', callbacks.onToggleLoupe);
  el.btnInkProof.addEventListener('click', callbacks.onToggleInkProof);
  el.btnLedger.addEventListener('click', callbacks.onToggleLedger);
  el.btnSound.addEventListener('click', callbacks.onToggleSound);
  el.btnPause.addEventListener('click', callbacks.onTogglePause);
  el.btnDailyCase.addEventListener('click', callbacks.onStartDaily);
  el.btnEndlessRemix.addEventListener('click', callbacks.onStartEndless);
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
    btn.addEventListener('click', () => callbacks.onSelectMode(btn.dataset.mode));
  });

  function renderAtlasCards(state) {
    el.atlasGrid.innerHTML = '';
    let totalFound = 0;
    let totalDiffs = 0;
    let totalSeals = 0;

    state.scenes.forEach((scene, index) => {
      totalDiffs += scene.differences.length;
      const saved = state.progress.chapters[scene.id] || { stars: 0, bestScore: 0, foundCount: 0, seals: 0 };
      totalFound += saved.foundCount;
      totalSeals += saved.seals || 0;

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

      const countPill = document.createElement('span');
      countPill.className = 'thumb-count-pill';
      countPill.textContent = `${scene.differences.length} DIFFS`;
      thumbWrap.appendChild(countPill);

      const body = document.createElement('div');
      body.className = 'chapter-body';
      const starsHtml = [1, 2, 3].map((n) => (n <= saved.stars ? '&#9733;' : '<span class="dim-star">&#9733;</span>')).join('');
      const sealTag = saved.seals > 0 ? `<span class="mini-seal">SEAL ×${saved.seals}</span>` : '';
      body.innerHTML = `
        <div class="chapter-name">${scene.title}</div>
        <div class="chapter-meta">
          <span class="chapter-stars">${starsHtml}</span>
          ${sealTag || `<span class="chapter-sub">${scene.subtitle}</span>`}
        </div>`;

      card.appendChild(thumbWrap);
      card.appendChild(body);
      card.addEventListener('click', () => callbacks.onSelectPlate(index));
      el.atlasGrid.appendChild(card);
    });

    el.dailyEditionLabel.textContent = `EDITION #${state.dailyEdition} · 10 CURATED ANOMALIES`;
    el.endlessBestLabel.textContent = state.progress.endlessBest > 0
      ? `BEST ${state.progress.endlessBest.toLocaleString()} PTS · 12-PLATE CIRCUIT`
      : 'SEEDED 12-PLATE CIRCUIT · TIGHTENING CLOCK';
    el.atlasStats.textContent = `CATALOGUED: ${totalFound} / ${totalDiffs} ANOMALIES · ${totalSeals} VERITAS SEALS`;

    el.modeSelector.querySelectorAll('.mode-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.mode === state.modeId);
    });
  }

  function renderReportModal(state) {
    const scene = getActiveScene(state);
    const diffs = getActiveDifferences(state);
    const cleared = state.outcome === 'cleared';
    const rejected = state.outcome === 'rejected';
    const stars = computeStarRating(state);

    el.reportEyebrow.textContent = cleared
      ? `${scene.plateCode} · PRESS PROOF VERIFIED`
      : rejected
        ? `${scene.plateCode} · FOLIO REJECTED (3 IRONMAN STRIKES)`
        : `${scene.plateCode} · PRESS DEADLINE EXPIRED`;
    el.reportTitle.textContent = cleared ? `${scene.title} Cleared!` : `${scene.title} — Press Halted`;
    el.reportStars.innerHTML = [1, 2, 3].map((n) => (n <= stars ? '&#9733;' : '<span class="dim-star">&#9733;</span>')).join('');

    el.repFound.textContent = `${state.foundIds.length} / ${diffs.length}`;
    el.repAccuracy.textContent = `${getAccuracyPercent(state)}%`;
    el.repStreak.textContent = `×${Math.max(1, state.maxStreak)}`;
    el.repSeals.textContent = String(state.sealsEarned);
    el.repScore.textContent = state.score.toLocaleString();

    // 6-Category Proof Tally
    const tally = {};
    for (const k of Object.keys(PROOF_TYPES)) tally[k] = { found: 0, total: 0 };
    for (const d of diffs) {
      if (tally[d.type]) {
        tally[d.type].total += 1;
        if (state.foundIds.includes(d.id)) tally[d.type].found += 1;
      }
    }
    el.reportCategories.innerHTML = Object.values(PROOF_TYPES)
      .filter((pt) => tally[pt.id].total > 0)
      .map(
        (pt) =>
          `<span class="cat-chip" style="border-color:${pt.color};background:${pt.bg};color:#fff5e6">${pt.label}: <strong>${tally[pt.id].found}/${tally[pt.id].total}</strong></span>`
      )
      .join('');

    // Chronological find log followed by missed anomalies
    el.reportLedger.innerHTML = '';
    for (const item of state.foundLog) {
      const pt = PROOF_TYPES[item.type] || PROOF_TYPES.prop;
      const li = document.createElement('li');
      li.className = 'found-item';
      li.innerHTML = `<span class="ledger-time">${formatClock(item.timeSec)}</span><span class="ledger-cat" style="color:${pt.color}">${pt.short}</span><span class="ledger-text">${item.label}</span>`;
      el.reportLedger.appendChild(li);
    }
    for (const d of diffs) {
      if (state.foundIds.includes(d.id)) continue;
      const pt = PROOF_TYPES[d.type] || PROOF_TYPES.prop;
      const li = document.createElement('li');
      li.className = 'missed-item';
      li.innerHTML = `<span class="ledger-time">MISS</span><span class="ledger-cat" style="color:${pt.color}">${pt.short}</span><span class="ledger-text">${d.label}</span>`;
      el.reportLedger.appendChild(li);
    }

    el.btnReportNext.textContent = state.runKind === 'endless' && cleared ? 'NEXT REMIX STAGE →' : 'NEXT PLATE →';
  }

  function sync(state) {
    const scene = getActiveScene(state);
    const mode = getActiveMode(state);
    const diffs = getActiveDifferences(state);

    el.hudPlateNum.textContent =
      state.runKind === 'daily'
        ? `DAILY #${state.dailyEdition}`
        : state.runKind === 'endless'
          ? `REMIX #${state.endlessStage + 1} · ${scene.plateCode}`
          : scene.plateCode;
    el.hudMode.textContent = mode.short;
    el.hudSceneTitle.textContent = scene.title;

    const total = diffs.length;
    const found = state.foundIds.length;
    const remaining = Math.max(0, total - found);
    el.hudFoundText.textContent = `${found}/${total} FOUND`;
    el.hudRemainingText.textContent = remaining === 0 ? 'VERIFIED!' : `${remaining} LEFT`;

    const pipSig = `${scene.id}:${total}:${found}:${state.revealedMissedIds.length}`;
    if (pipSig !== lastPipSig) {
      lastPipSig = pipSig;
      el.hudPips.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const pip = document.createElement('span');
        pip.className = 'pip-slot';
        if (i < found) pip.classList.add('found');
        else if (state.revealedMissedIds.length > 0) pip.classList.add('missed');
        el.hudPips.appendChild(pip);
      }
    }

    // Timer & Urgency
    const ratio = mode.timed ? Math.max(0, Math.min(1, state.timeRemaining / Math.max(1, state.timeTotal))) : 1;
    const isUrgent = state.screen === 'playing' && mode.timed && state.timeRemaining <= TIMING.urgentThresholdSec;
    const isWarn = state.screen === 'playing' && mode.timed && !isUrgent && ratio <= TIMING.warnThresholdRatio;

    el.hudTimerLabel.textContent = mode.timed ? 'PRESS CLOCK' : 'ZEN CLOCK';
    el.hudTimerText.textContent = mode.timed ? formatClock(state.timeRemaining) : formatClock(state.elapsedSec);
    el.hudTimerFill.style.width = `${(ratio * 100).toFixed(1)}%`;
    el.hudTimerBox.classList.toggle('warn', isWarn);
    el.hudTimerBox.classList.toggle('urgent', isUrgent);
    el.hudTimerBox.classList.toggle('penalty-flash', state.penaltyFlashTimer > 0);
    el.hudTimerBox.classList.toggle('bonus-flash', state.bonusFlashTimer > 0);
    el.hudLowTimePill.classList.toggle('hidden', !isUrgent);

    if (mode.maxMistakes < Infinity) {
      el.hudStrikes.classList.remove('hidden');
      const icons = [];
      for (let i = 0; i < mode.maxMistakes; i++) {
        icons.push(i < state.mistakes ? '<span class="strike-used">✕</span>' : '<span class="strike-ok">●</span>');
      }
      el.hudStrikes.innerHTML = icons.join('');
    } else {
      el.hudStrikes.classList.add('hidden');
    }

    el.stageFrame.classList.toggle('urgent', isUrgent);
    el.stageFrame.classList.toggle('wager-active', state.wagerActive);
    el.stageFrame.classList.toggle('shake', state.shakeTimer > 0);

    // Veritas Seal Wager button & ribbon
    const sealReady = canActivateVeritasSeal(state);
    el.btnSeal.classList.toggle('seal-ready', sealReady);
    el.btnSeal.classList.toggle('seal-live', state.wagerActive);
    el.btnSeal.disabled = !sealReady && !state.wagerActive;
    if (state.wagerActive) {
      el.sealLabel.textContent = `3× SEAL ${state.wagerCompletedCount}/${SCORING.wagerFindCount}`;
    } else if (sealReady) {
      el.sealLabel.textContent = 'VERITAS SEAL READY';
    } else {
      el.sealLabel.textContent = `SEAL (${Math.min(state.streak, 3)}/3)`;
    }

    el.wagerStrip.classList.toggle('hidden', !state.wagerActive);
    if (state.wagerActive) {
      el.wagerStripText.textContent = `3× VERITAS SEAL WAGER ACTIVE · ${state.wagerCompletedCount}/${SCORING.wagerFindCount} AUDITED · +${SCORING.wagerClockBonusSec}s PER FIND · 1 MISS CRACKS SEAL (-${SCORING.wagerMissPenaltySec}s)`;
    }

    // Score, streak & proofing tools
    el.hudScore.innerHTML = `${state.score.toLocaleString()} <span class="score-unit">PTS</span>`;
    el.hudStreak.textContent = state.streak > 1 ? `×${state.streak} STREAK` : '×1 STREAK';

    el.hudHintCount.textContent = String(state.hintsRemaining);
    el.btnHint.disabled = state.screen !== 'playing' || state.hintsRemaining <= 0 || state.hintCooldown > 0 || Boolean(state.activeHint);
    const cdPct = mode.hintCooldownSec > 0 ? Math.min(100, (state.hintCooldown / mode.hintCooldownSec) * 100) : 0;
    el.hudHintCooldown.style.width = `${cdPct.toFixed(1)}%`;

    const loupeOn = state.loupeActive || state.loupeRightClickHold;
    el.btnLoupe.classList.toggle('active', loupeOn);
    el.btnInkProof.classList.toggle('active', state.inkProofMode);
    el.btnLedger.classList.toggle('active', state.ledgerExpanded);
    el.btnSound.textContent = state.soundEnabled ? '🔊' : '🔇';

    el.coordReadoutLeft.textContent = `X ${String(Math.round(state.cursor.x)).padStart(3, '0')} · Y ${String(Math.round(state.cursor.y)).padStart(3, '0')}`;
    el.plateRightMeta.textContent = state.inkProofMode ? 'INK-PROOF FILTER ARMED [F]' : 'CLICK EITHER PLATE · [Z] 2.25× LOUPE · [F] INK-PROOF';

    // Footer Toast vs Docked Verification Ledger Timeline
    el.footerBar.classList.toggle('hidden', state.ledgerExpanded);
    el.ledgerBar.classList.toggle('hidden', !state.ledgerExpanded);

    el.discoveryToast.className = `discovery-toast ${state.lastToast.tone}`;
    el.toastBadge.textContent = state.lastToast.badge;
    el.toastMessage.textContent = state.lastToast.message;
    el.footerAccuracy.textContent = `${getAccuracyPercent(state)}% ACC`;
    el.footerSeals.textContent = `SEALS ${state.sealsEarned}`;

    if (state.ledgerExpanded) {
      const lSig = `${scene.id}:${state.foundLog.length}:${state.sealsEarned}:${state.streak}`;
      if (lSig !== lastLedgerSig) {
        lastLedgerSig = lSig;
        el.ledgerMeta.textContent = `VERIFICATION LEDGER · ${found}/${total} · ${getAccuracyPercent(state)}% ACC · ×${Math.max(1, state.streak)} STREAK`;
        if (state.foundLog.length === 0) {
          el.ledgerItems.innerHTML = '<span class="ledger-empty">No anomalies verified yet — stamp a counterfeit detail on Plate B to begin the timeline.</span>';
        } else {
          el.ledgerItems.innerHTML = state.foundLog
            .slice(-4)
            .map((entry) => {
              const pt = PROOF_TYPES[entry.type] || PROOF_TYPES.prop;
              return `<div class="ledger-chip${entry.wagered ? ' chip-wager' : ''}">
                <span class="chip-ord">#${entry.order}</span>
                <span class="chip-time">${formatClock(entry.timeSec)}</span>
                <span class="chip-type" style="color:${pt.color}">${pt.short}</span>
                <span class="chip-label">${entry.label}</span>
              </div>`;
            })
            .join('');
        }
      }
    }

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
      if (repSig !== lastReportSig) {
        lastReportSig = repSig;
        renderReportModal(state);
      }
    }
  }

  return { renderAtlasCards, sync };
}
