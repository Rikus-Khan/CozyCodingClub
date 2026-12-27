'use strict';
/* Pixel Pet sounds: gentle music, animal voices and little sound effects.
   Everything is made with the browser's own sound tools, so there are no sound files.
   Nothing plays until the player's first tap or key press. */
const PetSound = {
  on: { music: true, sound: true },   // the two off buttons change these
  ctx: null, bus: {}, beat: 0, next: 0, note: 4,
  shift: 0,                           // each place plays the song a little higher or lower
  // Slow, sleepy chords (piano key numbers), and the notes the melody can pick from
  chords: [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [43, 55, 59, 62, 67]],
  scale: [67, 69, 72, 74, 76, 79, 81, 84],

  start() {
    if (this.ctx) { if (!document.hidden && this.ctx.state !== 'running') this.ctx.resume(); return; }
    try {
      const A = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const all = A.createDynamicsCompressor(); all.connect(A.destination);
      for (const k of ['music', 'sound']) {
        this.bus[k] = A.createGain(); this.bus[k].gain.value = this.on[k] ? 1 : 0; this.bus[k].connect(all);
      }
      // A second of noise, used for crunches and splashes
      const buf = A.createBuffer(1, A.sampleRate, A.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
      this.next = A.currentTime + 0.2;
      setInterval(() => this.tick(), 100);
    } catch (e) { this.ctx = null; }
  },
  toggle(k) {
    this.on[k] = !this.on[k];
    if (this.ctx) this.bus[k].gain.setTargetAtTime(this.on[k] ? 1 : 0, this.ctx.currentTime, 0.05);
  },
  ready() { return !!this.ctx && this.ctx.state === 'running'; },

  // One note that slides from pitch f to pitch f2
  tone(bus, f, t, len, vol, type = 'triangle', f2 = f) {
    const A = this.ctx, o = A.createOscillator(), g = A.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2 && f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(this.bus[bus]); o.start(t); o.stop(t + len + 0.03);
  },
  hiss(t, len, vol, freq) {
    const A = this.ctx, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain();
    s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(f).connect(g).connect(this.bus.sound); s.start(t, Math.random() * 0.5); s.stop(t + len);
  },

  // Plays the chords and makes up a soft tune on top. Stops while the game is paused.
  tick() {
    if (!this.ready()) return;
    const A = this.ctx, step = 0.36, hz = m => 440 * 2 ** ((m + this.shift - 69) / 12);
    if (this.next < A.currentTime) this.next = A.currentTime + 0.05;
    while (this.next < A.currentTime + 0.35) {
      const t = this.next, b = this.beat++, ch = this.chords[Math.floor(b / 8) % 4], e = b % 8;
      this.next += step;
      if (!this.on.music || gameState.paused) continue;
      if (e === 0) this.tone('music', hz(ch[0]), t, 2.4, 0.075);
      if (e % 2 === 0) this.tone('music', hz(ch[1 + e / 2]), t, 1, 0.03);
      if (Math.random() < (e % 2 ? 0.14 : 0.4)) {
        this.note = Math.max(0, Math.min(7, this.note + Math.floor(Math.random() * 5) - 2));
        this.tone('music', hz(this.scale[this.note]), t, 0.9, 0.035, 'sine');
      }
    }
  },

  // Sound effects by name. The animal names are their voices.
  fx(k) {
    if (!this.ready() || !this.on.sound) return;
    const t = this.ctx.currentTime, p = 0.92 + Math.random() * 0.2;
    const T = (f, d, len, v, f2, type) => this.tone('sound', f * p, t + d, len, v, type, f2 && f2 * p), N = (d, len, v, f) => this.hiss(t + d, len, v, f);
    const all = {
      click: () => T(520, 0, 0.07, 0.06, 700),
      feed:  () => [0, 0.11, 0.22].forEach(d => { N(d, 0.06, 0.12, 1700); T(210, d, 0.05, 0.04); }),
      play:  () => { T(400, 0, 0.12, 0.07, 700); T(520, 0.13, 0.16, 0.07, 940); },
      sleep: () => [523, 440, 349].forEach((f, i) => T(f, i * 0.2, 0.5, 0.05, 0, 'sine')),
      walk:  () => [0, 0.14, 0.28, 0.42].forEach(d => N(d, 0.05, 0.1, 420)),
      coin:  () => { T(990, 0, 0.09, 0.05); T(1480, 0.07, 0.22, 0.05); },
      buy:   () => [784, 988, 1319].forEach((f, i) => T(f, i * 0.07, 0.25, 0.06)),
      no:    () => T(260, 0, 0.2, 0.07, 180),
      wear:  () => { N(0, 0.12, 0.06, 2600); T(660, 0.05, 0.14, 0.05, 880); },
      level: () => [523, 659, 784, 1047].forEach((f, i) => T(f, i * 0.09, 0.35, 0.07)),
      adopt: () => [523, 784, 659, 1047, 1319].forEach((f, i) => T(f, i * 0.12, 0.4, 0.07)),
      faint: () => [440, 370, 311].forEach((f, i) => T(f, i * 0.18, 0.3, 0.05)),
      visit: () => [880, 1175, 988, 1319].forEach((f, i) => T(f, i * 0.1, 0.3, 0.05, 0, 'sine')),
      wow:   () => [659, 784, 988, 1175, 1319, 1568].forEach((f, i) => T(f, i * 0.09, 0.5, 0.06)),
      swish: () => N(0, 0.14, 0.07, 900),
      rustle:() => { N(0, 0.09, 0.09, 2400); N(0.1, 0.09, 0.07, 1900); },
      // Animal voices
      cat:     () => { T(520, 0, 0.16, 0.06, 820); T(820, 0.13, 0.3, 0.06, 460); },
      dog:     () => { T(300, 0, 0.1, 0.09, 180); T(320, 0.18, 0.12, 0.09, 180); N(0, 0.05, 0.05, 700); },
      bunny:   () => { T(1100, 0, 0.06, 0.04, 1400); T(1200, 0.1, 0.06, 0.04, 1500); },
      hamster: () => [0, 0.08, 0.16].forEach(d => T(1700, d, 0.05, 0.035, 2100, 'sine')),
      fox:     () => { T(560, 0, 0.1, 0.07, 980); T(620, 0.13, 0.14, 0.06, 420); },
      chicken: () => { T(420, 0, 0.07, 0.07, 340); T(430, 0.12, 0.07, 0.07, 340); T(500, 0.25, 0.22, 0.07, 720); },
      owl:     () => { T(330, 0, 0.2, 0.09, 310, 'sine'); T(340, 0.3, 0.45, 0.1, 290, 'sine'); },
      penguin: () => { T(380, 0, 0.18, 0.06, 300, 'sawtooth'); T(410, 0.22, 0.2, 0.05, 280, 'sawtooth'); },
      duck:    () => [0, 0.2].forEach(d => T(430, d, 0.14, 0.05, 290, 'sawtooth')),
      wolf:    () => { T(290, 0, 0.2, 0.07, 420); T(420, 0.16, 0.75, 0.09, 390); },
    };
    try { if (all[k]) all[k](); } catch (e) { /* a sound problem must never stop the game */ }
  },
};

// Sound may only begin after a real tap or key press
['click', 'keydown'].forEach(type => document.addEventListener(type, () => PetSound.start(), true));
// Be quiet when the player looks at another tab
document.addEventListener('visibilitychange', () => { if (PetSound.ctx) document.hidden ? PetSound.ctx.suspend() : PetSound.ctx.resume(); });
