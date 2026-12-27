'use strict';
/* Cat Potion Café: music, nature sounds and sound effects.
   Everything is made with the browser's own sound tools, so there are no sound files. */
/* The music for each café. chords repeat in order, scale is the notes the melody can pick, step is how long one beat lasts,
   every = beats in each chord, lead = [kind of wave, how long, how loud], busy = how often melody notes come, wind = how strong the wind is.
   nature(S, A, t, b) plays the sounds of the place: S is Sound, t is when to play and b counts the beats. */
const wave = (S, A, t, low, high, len, vol) => { const s = A.createBufferSource(), f = A.createBiquadFilter(), v = A.createGain(); s.buffer = S.noise; s.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(low, t); f.frequency.linearRampToValueAtTime(high, t + len * .4); f.frequency.linearRampToValueAtTime(low, t + len); v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(vol, t + len * .4); v.gain.linearRampToValueAtTime(.0001, t + len); s.connect(f).connect(v).connect(S.bus.nature); s.start(t); s.stop(t + len + .1); };
const WALTZ = { chords: [[48, 55, 64], [45, 52, 60], [53, 57, 64], [43, 55, 59], [48, 55, 64], [52, 55, 59], [53, 60, 64], [43, 53, 59]], scale: [60, 62, 64, 67, 69, 72, 74, 76, 79], step: .33, every: 6, lead: ['sine', 1, .06], busy: [.68, .22], wind: .035 };
const SOUNDS = {
  forest: { ...WALTZ, nature(S, A, t, b) {       // crickets and a crackling fire
    if (b % 8 === 3 && Math.random() < .7) for (let i = 0; i < 4; i++) S.tone('nature', 4200 + (b % 3) * 150, t + i * .055, .045, .012);
    if (Math.random() < .45) S.hiss('nature', t + Math.random() * .25, .03 + Math.random() * .04, .1, 900 + Math.random() * 2200, 2);
  } },
  ocean: { ...WALTZ, nature(S, A, t, b) {        // waves and seagulls
    if (b % 14 === 0) wave(S, A, t, 300, 1100, 4.5, .11);
    if (b % 24 === 9 && Math.random() < .6) for (let i = 0; i < 3; i++) S.tone('nature', 1500, t + i * .24, .18, .012, 'triangle', 950);
  } },
};
const Sound = {
  on: { music: true, nature: true, sound: true }, ctx: null, bus: {}, place: SOUNDS.forest, beat: 0, next: 0, note: 4,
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
      this.wind = g.gain; this.next = A.currentTime + .3; setInterval(() => this.tick(), 100);
    } catch (e) { this.ctx = null; }
  },
  toggle(k) { this.on[k] = !this.on[k]; if (this.ctx) this.bus[k].gain.setTargetAtTime(this.on[k] ? 1 : 0, this.ctx.currentTime, .05); },
  tone(bus, f, t, len, vol, type = 'sine', f2 = f, echo = false) {
    const A = this.ctx, o = A.createOscillator(), g = A.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(this.bus[bus]); if (echo) g.connect(this.echo); o.start(t); o.stop(t + len + .02);
  },
  hiss(bus, t, len, vol, freq, q = 1) {
    const A = this.ctx, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(this.bus[bus]); s.start(t, Math.random()); s.stop(t + len);
  },
  // A slow tune that makes up its own melody as it goes, using the notes of the café you're in
  tick() {
    const A = this.ctx, P = this.place; if (!A || A.state !== 'running') return;
    if (this.next < A.currentTime) this.next = A.currentTime + .05;
    this.wind.setTargetAtTime(P.wind, A.currentTime, .8);
    const hz = m => 440 * 2 ** ((m - 69) / 12), top = P.scale.length - 1, [kind, len, vol] = P.lead;
    while (this.next < A.currentTime + .35) {
      const t = this.next, b = this.beat++ % (P.every * P.chords.length), ch = P.chords[Math.floor(b / P.every)], e = b % P.every;
      if (this.on.music) {
        if (P.pad) { if (e === 0) ch.forEach((m, i) => this.tone('music', hz(m), t + i * .04, P.every * P.step * 1.1, i ? .022 : .05, i ? 'sine' : 'triangle', undefined, true)); }
        else if (P.arp) this.tone('music', hz(ch[e % ch.length] + (e % (ch.length * 2) >= ch.length ? 12 : 0)), t, .5, .026, 'triangle', undefined, true);
        else { if (e === 0) this.tone('music', hz(ch[0]), t, 1.6, .09, 'triangle'); if (e && e % 2 === 0) { this.tone('music', hz(ch[1]), t, .7, .035, 'triangle'); this.tone('music', hz(ch[2]), t, .7, .035, 'triangle'); } }
        if (Math.random() < P.busy[e % 2]) { this.note = Math.max(0, Math.min(top, this.note + Math.floor(Math.random() * 5) - 2)); const f = hz(P.scale[this.note]); this.tone('music', f, t, len, vol, kind, undefined, true); this.tone('music', f * 2, t, .35, vol * .23, 'sine', undefined, true); }
      }
      if (this.on.nature) P.nature(this, A, t, b);
      this.next += P.step;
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
    if (k === 'hello') { T(480, 0, .12, .07, 'triangle', 620); T(640, .14, .18, .07, 'triangle', 560); }
    if (k === 'horn') { T(147, 0, .9, .12, 'sawtooth'); T(196, 0, .9, .08, 'sawtooth'); T(147, 1.1, 1.3, .12, 'sawtooth'); T(196, 1.1, 1.3, .08, 'sawtooth'); }
    if (k === 'ice') { T(2100, 0, .08, .07, 'triangle', 1500); T(2700, .05, .1, .05, 'triangle', 2000); }
    if (k === 'boop') { T(880, 0, .09, .05, 'square', 880); T(1320, .12, .12, .04, 'square', 1320); T(700 + r * 300, .26, .18, .05, 'triangle', 1100); }
    if (k === 'hum') { T(150, 0, .5, .12, 'triangle', 210); T(210, .4, .5, .1, 'triangle', 130); }
    if (k === 'glorp') { T(260, 0, .2, .1, 'sine', 620); T(520, .18, .25, .09, 'sine', 300); }
    if (k === 'train') { T(494, 0, .5, .06, 'triangle'); T(587, 0, .5, .05, 'triangle'); T(494, .6, .8, .06, 'triangle'); T(587, .6, .8, .05, 'triangle'); }
    if (k === 'bell') { T(1568, 0, .7, .05); T(2093, .12, .8, .04); }
  },
};
document.addEventListener('visibilitychange', () => { if (Sound.ctx) document.hidden ? Sound.ctx.suspend() : Sound.ctx.resume(); });
