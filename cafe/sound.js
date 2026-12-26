'use strict';
/* Cat Potion Café: music, nature sounds and sound effects.
   Everything is made with the browser's own sound tools, so there are no sound files. */
const Sound = {
  on: { music: true, nature: true, sound: true }, ctx: null, bus: {}, beat: 0, next: 0, note: 4,
  // Browsers only allow sound after a click, so this runs on the first one
  start() {
    if (this.ctx) { if (!document.hidden) this.ctx.resume(); return; }
    try {
      const A = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      for (const k of ['music', 'nature', 'sound']) { this.bus[k] = A.createGain(); this.bus[k].gain.value = this.on[k] ? 1 : 0; this.bus[k].connect(A.destination); }
      const echo = A.createDelay(1), fb = A.createGain(), wet = A.createGain(); echo.delayTime.value = .36; fb.gain.value = .35; wet.gain.value = .3;
      this.echo = echo; echo.connect(fb).connect(echo); echo.connect(wet).connect(this.bus.music);
      const len = A.sampleRate * 2, buf = A.createBuffer(1, len, A.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; this.noise = buf;
      // soft wind in the trees
      const w = A.createBufferSource(), lp = A.createBiquadFilter(), g = A.createGain(), lfo = A.createOscillator(), depth = A.createGain();
      w.buffer = buf; w.loop = true; lp.type = 'lowpass'; lp.frequency.value = 320; g.gain.value = .035; lfo.frequency.value = .12; depth.gain.value = .015;
      lfo.connect(depth).connect(g.gain); w.connect(lp).connect(g).connect(this.bus.nature); w.start(); lfo.start();
      this.next = A.currentTime + .3; setInterval(() => this.tick(), 100);
    } catch (e) { this.ctx = null; }
  },
  toggle(k) { this.on[k] = !this.on[k]; if (this.ctx) this.bus[k].gain.setTargetAtTime(this.on[k] ? 1 : 0, this.ctx.currentTime, .05); },
  tone(bus, f, t, len, vol, type = 'sine', f2 = f, echo = false) {
    const A = this.ctx, o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(this.bus[bus]); if (echo) g.connect(this.echo); o.start(t); o.stop(t + len + .02);
  },
  hiss(bus, t, len, vol, freq, q = 1) {
    const A = this.ctx, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(this.bus[bus]); s.start(t, Math.random()); s.stop(t + len);
  },
  // A slow waltz that makes up its own melody as it goes
  tick() {
    const A = this.ctx; if (!A || A.state !== 'running') return;
    if (this.next < A.currentTime) this.next = A.currentTime + .05;
    const chords = [[48, 55, 64], [45, 52, 60], [53, 57, 64], [43, 55, 59], [48, 55, 64], [52, 55, 59], [53, 60, 64], [43, 53, 59]], scale = [60, 62, 64, 67, 69, 72, 74, 76, 79], hz = m => 440 * 2 ** ((m - 69) / 12);
    while (this.next < A.currentTime + .35) {
      const t = this.next, b = this.beat++ % 48, ch = chords[Math.floor(b / 6)], e = b % 6;
      if (this.on.music) {
        if (e === 0) this.tone('music', hz(ch[0]), t, 1.6, .09, 'triangle'); if (e === 2 || e === 4) { this.tone('music', hz(ch[1]), t, .7, .035, 'triangle'); this.tone('music', hz(ch[2]), t, .7, .035, 'triangle'); }
        if (Math.random() < (e % 2 ? .22 : .68)) { this.note = Math.max(0, Math.min(8, this.note + Math.floor(Math.random() * 5) - 2)); this.tone('music', hz(scale[this.note]), t, 1, .06, 'sine', undefined, true); this.tone('music', hz(scale[this.note]) * 2, t, .35, .014, 'sine', undefined, true); }
      }
      if (this.on.nature) {
        if (b % 8 === 3 && Math.random() < .7) for (let i = 0; i < 4; i++) this.tone('nature', 4200 + (b % 3) * 150, t + i * .055, .045, .012);
        if (Math.random() < .45) this.hiss('nature', t + Math.random() * .25, .03 + Math.random() * .04, .1, 900 + Math.random() * 2200, 2);
      }
      this.next += .33;
    }
  },
  fx(k) {
    const A = this.ctx; if (!A || !this.on.sound || A.state !== 'running') return; const t = A.currentTime, T = (f, d, len, v, ty, f2) => this.tone('sound', f, t + d, len, v, ty, f2), r = Math.random();
    if (k === 'pop') T(420, 0, .1, .12, 'sine', 760);
    if (k === 'drop') { T(700, 0, .14, .14, 'sine', 240); this.hiss('sound', t + .05, .16, .12, 1100); }
    if (k === 'bubble') T(240 + r * 260, 0, .09, .09, 'sine', 520 + r * 500);
    if (k === 'pour') { this.hiss('sound', t, .16, .07, 700 + r * 700, 2); T(300 + r * 200, 0, .08, .03, 'sine', 600); }
    if (k === 'good') [523, 659, 784, 1047].forEach((f, i) => T(f, i * .09, .35, .09, 'triangle'));
    if (k === 'done') [659, 880].forEach((f, i) => T(f, i * .1, .3, .09, 'triangle'));
    if (k === 'bad') { T(300, 0, .3, .1, 'triangle', 170); this.hiss('sound', t, .4, .12, 400); }
    if (k === 'win') [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => T(f, i * .13, .5, .1, 'triangle'));
    if (k === 'step') this.hiss('sound', t, .05, .035, 260 + r * 80);
    if (k === 'meow') { const p = .9 + r * .4; T(520 * p, 0, .16, .06, 'triangle', 820 * p); T(820 * p, .13, .3, .06, 'triangle', 460 * p); }
    if (k === 'bell') { T(1568, 0, .7, .05); T(2093, .12, .8, .04); }
  },
};
document.addEventListener('visibilitychange', () => { if (Sound.ctx) document.hidden ? Sound.ctx.suspend() : Sound.ctx.resume(); });
