export class ArcadeAudio {
  constructor(muted = false) {
    this.ctx = null;
    this.muted = muted;
  }

  ensure() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  tone(freq, dur, type = 'square', gain = 0.04, delay = 0, slideTo = null) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    vol.gain.setValueAtTime(0.0001, t0);
    vol.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
    vol.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(vol);
    vol.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  nav() { this.tone(660, 0.045, 'square', 0.022); }
  select() { this.tone(520, 0.05, 'triangle', 0.045); this.tone(780, 0.07, 'triangle', 0.045, 0.05); }
  start() { [392, 523, 659, 784].forEach((f, i) => this.tone(f, 0.09, 'square', 0.032, i * 0.07)); }
  unlock() { [659, 784, 988, 1319].forEach((f, i) => this.tone(f, 0.12, 'triangle', 0.05, i * 0.09)); }
  hit() { this.tone(140, 0.18, 'sawtooth', 0.045, 0, 55); }
  leak() { this.tone(220, 0.16, 'square', 0.035, 0, 110); }
  pulse() { this.tone(180, 0.3, 'sawtooth', 0.05, 0, 900); }
  over() { [330, 262, 196, 131].forEach((f, i) => this.tone(f, 0.22, 'square', 0.038, i * 0.16)); }
  deny() { this.tone(160, 0.09, 'square', 0.035, 0, 120); }
}
