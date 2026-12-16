// Procedural Web Audio API foley synthesizer (zero external audio files).

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  _tone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gainVal, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  playFind(streak = 1) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const base = scale[Math.min(streak - 1, scale.length - 1)];
    this._tone(base, 0.22, 'triangle', 0.11, 0);
    this._tone(base * 1.5, 0.28, 'sine', 0.08, 0.055);
  }

  playSeal() {
    this._tone(130, 0.14, 'sine', 0.14, 0);
    this._tone(523.25, 0.35, 'triangle', 0.09, 0.06);
    this._tone(659.25, 0.35, 'triangle', 0.09, 0.12);
    this._tone(783.99, 0.45, 'sine', 0.09, 0.18);
  }

  playMiss() {
    this._tone(185, 0.15, 'sawtooth', 0.07, 0);
    this._tone(142, 0.2, 'triangle', 0.08, 0.06);
  }

  playHint() {
    this._tone(698.46, 0.18, 'sine', 0.07, 0);
    this._tone(1046.5, 0.28, 'sine', 0.06, 0.09);
  }

  playTick() {
    this._tone(1120, 0.04, 'square', 0.03, 0);
  }

  playWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone(f, 0.38, 'triangle', 0.09, i * 0.085));
  }
}
