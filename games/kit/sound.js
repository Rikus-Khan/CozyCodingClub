'use strict';
/* Cozy game kit: music, nature sounds and sound effects.
   Everything is made with the browser's own sound tools, so there are no sound files. */
const hz = m => 440 * 2 ** ((m - 69) / 12);     // turns a piano key number into a pitch
const Sound = {
  on: { music: true, sound: true }, ctx: null, bus: {}, beat: 0, next: 0, note: 4, song: null, place: '', quiet: false,
  // Browsers only allow sound after a click or key press, so this runs on the first one
  start() {
    if (this.ctx) { if (!document.hidden && this.ctx.state !== 'running') this.ctx.resume(); return; }
    try {
      const A = this.ctx = new (window.AudioContext || window.webkitAudioContext)(), all = A.createDynamicsCompressor(); all.connect(A.destination);
      for (const k of ['music', 'sound']) { this.bus[k] = A.createGain(); this.bus[k].gain.value = this.on[k] ? 1 : 0; this.bus[k].connect(all); }
      const echo = A.createDelay(1), fb = A.createGain(), wet = A.createGain(); echo.delayTime.value = .34; fb.gain.value = .35; wet.gain.value = .3;
      this.echo = echo; echo.connect(fb).connect(echo); echo.connect(wet).connect(all);
      const len = A.sampleRate * 2, buf = A.createBuffer(1, len, A.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; this.noise = buf;
      const windy = { wind: .06, forest: .03, birds: .018, cave: .025 }[this.place];
      if (windy) {                              // soft wind that rises and falls
        const w = A.createBufferSource(), lp = A.createBiquadFilter(), g = A.createGain(), lfo = A.createOscillator(), depth = A.createGain();
        w.buffer = buf; w.loop = true; lp.type = 'lowpass'; lp.frequency.value = this.place === 'cave' ? 180 : 380; g.gain.value = windy; lfo.frequency.value = .13; depth.gain.value = windy * .5;
        lfo.connect(depth).connect(g.gain); w.connect(lp).connect(g).connect(this.bus.sound); w.start(); lfo.start();
      }
      this.next = A.currentTime + .2; setInterval(() => this.tick(), 90);
    } catch (e) { this.ctx = null; }
  },
  toggle(k) { this.on[k] = !this.on[k]; if (this.ctx) this.bus[k].gain.setTargetAtTime(this.on[k] ? 1 : 0, this.ctx.currentTime, .05); },
  ready() { return this.ctx && this.ctx.state === 'running'; },
  tone(bus, f, t, len, vol, type = 'sine', f2 = f, echo = false) {
    const A = this.ctx, o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(this.bus[bus]); if (echo && this.on[bus]) g.connect(this.echo); o.start(t); o.stop(t + len + .02);
  },
  hiss(bus, t, len, vol, freq, q = 1) {
    const A = this.ctx, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(this.bus[bus]); s.start(t, Math.random()); s.stop(t + len);
  },
  // Plays the game's chords and makes up a new melody on top as it goes
  tick() {
    const A = this.ctx, m = this.song; if (!this.ready() || !m) return;
    if (this.next < A.currentTime) this.next = A.currentTime + .05;
    while (this.next < A.currentTime + .3) {
      const t = this.next, per = m.per || 8, b = this.beat++, ch = m.chords[Math.floor(b / per) % m.chords.length], e = b % per;
      if (this.on.music && !this.quiet) {
        if (e === 0) this.tone('music', hz(ch[0]), t, m.step * per * .8, .085, 'triangle');
        else if (e % 2 === 0) this.tone('music', hz(ch[1 + (e / 2) % (ch.length - 1)]), t, m.step * 2.4, .035, 'triangle');
        if (Math.random() < (e % 2 ? m.busy * .4 : m.busy)) { this.note = Math.max(0, Math.min(m.scale.length - 1, this.note + Math.floor(Math.random() * 5) - 2)); this.tone('music', hz(m.scale[this.note]), t, m.step * 3, m.lead === 'square' ? .018 : .05, m.lead || 'sine', undefined, true); }
        if (m.drum) { if (e === 0 || e === per / 2) this.tone('music', 110, t, .12, .1, 'sine', 45); if (e % 2) this.hiss('music', t, .035, .025, 6500); }
      }
      if (this.on.sound) {
        if (this.place === 'forest' && b % 7 === 3 && Math.random() < .6) for (let i = 0; i < 4; i++) this.tone('sound', 4200 + (b % 3) * 150, t + i * .055, .045, .01);
        if (this.place === 'birds' && Math.random() < .07) { const f = 2300 + Math.random() * 1200; for (let i = 0; i < 3; i++) this.tone('sound', f, t + i * .11, .08, .014, 'sine', f * 1.35); }
        if (this.place === 'cave' && Math.random() < .05) this.tone('sound', 1100 + Math.random() * 500, t, .14, .03, 'sine', 600, true);
      }
      this.next += m.step;
    }
  },
  fx(k, n = 0) {
    if (!this.ready() || !this.on.sound) return;
    const t = this.ctx.currentTime, r = Math.random(), T = (f, d, len, v, ty, f2, e) => this.tone('sound', f, t + d, len, v, ty, f2, e), N = (d, len, v, f, q) => this.hiss('sound', t + d, len, v, f, q);
    const all = {
      click: () => T(520, 0, .07, .07, 'triangle', 700),
      jump: () => T(300 + n * 120, 0, .18, .08, 'triangle', 640 + n * 200),
      land: () => N(0, .07, .1, 240),
      coin: () => { T(880 + n * 40, 0, .1, .07, 'triangle'); T(1320 + n * 40, .07, .22, .07, 'triangle', undefined, true); },
      good: () => [523, 659, 784].forEach((f, i) => T(f, i * .07, .28, .08, 'triangle')),
      perfect: () => { const f = hz(72 + [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, n)]); T(f, 0, .4, .1, 'triangle', undefined, true); T(f * 1.5, .06, .4, .06, 'sine', undefined, true); },
      bad: () => { T(260, 0, .25, .1, 'triangle', 150); N(0, .14, .12, 400); },
      win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => T(f, i * .11, .45, .09, 'triangle', undefined, true)),
      lose: () => [440, 392, 330, 262].forEach((f, i) => T(f, i * .16, .4, .08, 'triangle')),
      flip: () => { N(0, .06, .12, 1900); T(380 + r * 60, .01, .08, .05, 'triangle', 560); },
      dig: () => { N(0, .1, .22, 420 + r * 200); T(130, 0, .08, .1, 'sine', 70); },
      stone: () => { N(0, .05, .2, 2300); T(620 + r * 90, 0, .09, .07, 'square', 420); },
      gem: () => [1047, 1319, 1568, 2093].forEach((f, i) => T(f + n * 30, i * .05, .3, .05, 'sine', undefined, true)),
      water: () => { for (let i = 0; i < 5; i++) T(500 + Math.random() * 500, i * .05, .08, .05, 'sine', 900 + Math.random() * 500); N(0, .28, .06, 1600); },
      plant: () => { N(0, .09, .15, 600); T(330, .05, .12, .07, 'sine', 495); },
      pick: () => { T(660, 0, .1, .08, 'triangle', 990); T(1320, .08, .25, .06, 'sine', undefined, true); },
      step: () => N(0, .04, .05, 280 + r * 120),
      crunch: () => N(0, .05, .05, 1500 + r * 500),
      key: () => [1568, 1976, 2637].forEach((f, i) => T(f, i * .06, .25, .045)),
      door: () => { T(120, 0, .35, .12, 'sawtooth', 70); N(0, .3, .1, 300); T(660, .3, .25, .07, 'triangle'); },
      plop: () => { T(240, 0, .13, .16, 'sine', 90); N(0, .05, .1, 700); },
      buy: () => { T(988, 0, .08, .07, 'triangle'); T(1319, .08, .35, .08, 'triangle', undefined, true); },
      meow: () => { const p = .9 + r * .4; T(520 * p, 0, .16, .06, 'triangle', 820 * p); T(820 * p, .13, .3, .06, 'triangle', 460 * p); },
      yip: () => { const p = .9 + r * .5; T(480 * p, 0, .09, .08, 'triangle', 900 * p); T(560 * p, .11, .12, .07, 'triangle', 380 * p); },
      howl: () => { const f = n || 392; T(f * .72, 0, .16, .07, 'triangle', f); T(f, .1, .55, .11, 'triangle', f * .97, true); T(f * 2, .1, .4, .02, 'sine', undefined, true); },
    };
    if (all[k]) all[k]();
  },
};
document.addEventListener('visibilitychange', () => { if (Sound.ctx) document.hidden ? Sound.ctx.suspend() : Sound.ctx.resume(); });
