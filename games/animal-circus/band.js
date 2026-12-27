'use strict';
/* Animal Circus, part 2: the circus band.
   The band keeps the beat for the whole game. When sound is running, the beat comes from the browser's
   audio clock, so what you hear and what you tap always match. With no sound, it counts by itself. */
// Tunes are written as steps of the scale (1 is the home note, 0 is a rest). ch is the chord for each bar.
const TUNES = {
  // The trapeze is a waltz: ONE two three, ONE two three
  trapeze: { per: 3, step: 1, A: [5, 0, 3, 5, 0, 8, 7, 0, 6, 5, 0, 0, 4, 0, 2, 4, 0, 7, 5, 6, 5, 3, 0, 0], Ac: [1, 1, 5, 5, 5, 5, 1, 1], B: [6, 0, 4, 6, 0, 8, 5, 0, 3, 5, 0, 8, 7, 8, 9, 7, 0, 5, 8, 0, 0, 8, 0, 0], Bc: [4, 4, 1, 1, 5, 5, 1, 1] },
  trampoline: { per: 4, step: .5, A: [1, 0, 3, 0, 5, 0, 3, 0, 8, 0, 5, 0, 3, 0, 5, 0, 6, 0, 4, 0, 6, 0, 8, 0, 7, 0, 5, 0, 2, 0, 0, 0], Ac: [1, 1, 4, 5], B: [3, 0, 5, 0, 8, 0, 5, 0, 6, 0, 8, 0, 10, 0, 8, 0, 9, 0, 7, 0, 5, 0, 7, 0, 8, 0, 8, 0, 8, 0, 0, 0], Bc: [1, 6, 5, 1] },
  ball: { per: 4, step: .5, A: [3, 0, 0, 4, 5, 0, 0, 0, 6, 0, 0, 5, 3, 0, 0, 0, 4, 0, 0, 5, 6, 0, 8, 0, 5, 0, 0, 0, 0, 0, 0, 0], Ac: [1, 6, 4, 5], B: [3, 0, 0, 4, 5, 0, 0, 0, 6, 0, 0, 8, 10, 0, 0, 0, 9, 0, 8, 0, 7, 0, 6, 0, 8, 0, 0, 0, 0, 0, 0, 0], Bc: [1, 6, 5, 1] },
  bike: { per: 4, step: .5, A: [5, 5, 5, 6, 5, 0, 3, 0, 5, 5, 5, 6, 5, 0, 3, 0, 4, 4, 4, 5, 4, 0, 2, 0, 4, 4, 4, 5, 4, 0, 2, 0], Ac: [1, 1, 5, 5], B: [5, 5, 5, 6, 5, 0, 8, 0, 6, 0, 8, 0, 6, 0, 4, 0, 5, 0, 6, 0, 7, 0, 5, 0, 8, 0, 8, 0, 8, 0, 0, 0], Bc: [1, 4, 5, 1] },
};
const Band = {
  pos: 0, anchor: null, at: 0, n: 0, spb: .5, tune: TUNES.trapeze, town: TOWNS[0], bells: null, tier: 0, drift: 0,
  // Get ready to play. lead is how many seconds pass before beat 0.
  begin(seg, town, lead) { this.pos = -lead; this.anchor = null; this.at = performance.now(); this.spb = seg.spb; this.tune = TUNES[seg.act]; this.town = town; this.tier = seg.tier; this.count = -this.tune.per * 2; this.n = this.count; this.bells = new Set(seg.cues.map(c => Math.round(c.b * 2))); },
  // Move time along. The audio clock is the boss, and we glide gently to agree with it.
  step(dt) {
    this.pos += dt; this.at = performance.now();
    if (!Sound.ready()) { this.anchor = null; return; }
    const A = Sound.ctx, late = clamp(A.outputLatency || A.baseLatency || 0, 0, .35), heard = A.currentTime - late;   // late: time for sound to reach the speakers
    if (this.anchor == null) this.anchor = heard - this.pos;
    this.drift = heard - this.anchor - this.pos;
    if (Math.abs(this.drift) > .2) { this.anchor = heard - this.pos; this.drift = 0; }     // after a pause or a hiccup, the music waits for the player
    else this.pos += clamp(this.drift * .1, -dt * .4, dt * .4);
    for (; this.n * this.spb / 2 < this.pos + late + .15; this.n++) { const t = this.anchor + this.n * this.spb / 2; if (t > A.currentTime - .06) this.play(this.n, Math.max(t, A.currentTime + .003)); }
  },
  // The exact time right now, even between two pictures on the screen
  now() { return this.pos + clamp((performance.now() - this.at) / 1000, 0, .05); },
  key(d) { const s = this.town.scale, k = d - 1; return this.town.root + s[((k % 7) + 7) % 7] + 12 * Math.floor(k / 7); },
  chord() { const t = this.tune, bar = Math.max(0, Math.floor(this.pos / this.spb / t.per)), n = t.Ac.length; return (Math.floor(bar / n) % 4 === 2 ? t.Bc : t.Ac)[bar % n]; },
  // One half-beat of music
  play(n, t) {
    if (!Sound.on.music) return; const u = this.tune, L = this.spb, tone = (d, len, vol, type, o = 0, e) => Sound.tone('music', hz(this.key(d) + o), t, len, vol, type, undefined, e);
    if (n < 0) { if (n % 2 === 0) { Sound.hiss('music', t, .05, .16, 2600, 4); Sound.tone('music', n === this.count ? 1050 : 800, t, .06, .06, 'triangle'); } return; }
    const half = n % (u.per * 2), bar = Math.floor(n / (u.per * 2)), bars = u.Ac.length, B = Math.floor(bar / bars) % 4 === 2, ch = (B ? u.Bc : u.Ac)[bar % bars], beat = half / 2;
    if (half % 2 === 0) {                         // oom-pah, oom-pah
      if (beat === 0 || (u.per === 4 && beat === 2)) { tone(beat ? ch + 4 : ch, L * .8, .13, 'triangle', -24); Sound.tone('music', 120, t, .12, .13, 'sine', 48); }
      else { tone(ch, L * .45, .035, 'triangle'); tone(ch + 2, L * .45, .035, 'triangle'); tone(ch + 4, L * .45, .03, 'triangle'); Sound.hiss('music', t, .05, .03, 3200); }
    } else if (this.tier > 0) Sound.hiss('music', t, .03, .02, 7000);
    const i = u.step === 1 ? (half % 2 ? -1 : (bar % bars) * u.per + beat) : (bar % bars) * u.per * 2 + half, m = i < 0 ? 0 : (B ? u.B : u.A)[i];
    if (m) tone(m, L * (u.step === 1 ? 1.1 : .6), this.town.lead === 'square' ? .026 : .07, this.town.lead, 12, true);
    if (this.bells.has(n)) { tone(ch + 4, .35, .03, 'sine', 24, true); Sound.hiss('music', t, .06, .05, 5200, 2); }   // a little bell rings on every trick beat
  },
};

/* ───────── Circus sounds ───────── */
function honk(k, n = 0) {
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime, tone = (f, d, len, v, ty, f2, e) => Sound.tone('sound', f, t + d, len, v, ty, f2, e), hiss = (d, len, v, f, q) => Sound.hiss('sound', t + d, len, v, f, q), c = d => hz(Band.key(Band.chord() + d) + 12);
  ({
    go: () => { hiss(0, .22, .1, 1500, .8); tone(c(0), 0, .16, .08, 'triangle', c(4)); },
    grab: () => { hiss(0, .05, .16, 900); tone(c(4), 0, .2, .09, 'triangle'); },
    spin: () => [0, 2, 4].forEach((d, i) => tone(c(d) * 2, i * .035, .14, .05, 'sine', undefined, true)),
    boing: () => { tone(150, 0, .22, .16, 'triangle', 420 + n * 160); tone(c(2), .02, .2, .05, 'triangle'); },
    pop: () => { hiss(0, .05, .2, 1800); tone(900, 0, .07, .06, 'square', 300); },
    hold: () => { tone(c(0), 0, .5, .07, 'triangle', c(2)); hiss(0, .3, .04, 500); },
    let: () => { tone(c(4), 0, .12, .07, 'triangle'); tone(c(7), .07, .3, .07, 'triangle', undefined, true); },
    hop: () => { tone(330, 0, .16, .09, 'triangle', 700); tone(c(4), .03, .14, .04, 'square'); },
    duck: () => { tone(620, 0, .16, .08, 'triangle', 280); hiss(0, .12, .06, 700); },
    perfect: () => tone(c(7) * 2, .02, .4, .045, 'sine', undefined, true),
    ooh: () => { for (const f of [330, 392, 440]) tone(f, 0, .55, .035, 'triangle', f * .62); },
    whee: () => tone(980, 0, .55, .07, 'sine', 240),
    net: () => { tone(110, 0, .35, .18, 'sine', 230); tone(180, .28, .25, .08, 'sine', 300); hiss(0, .1, .08, 400); },
    clap: () => { for (let i = 0; i < 9 + n * 5; i++) hiss(Math.random() * (.45 + n * .25), .035, .035 + Math.random() * .04, 1100 + Math.random() * 1300, 1.6); },
    cheer: () => { honk('clap', 3); for (let i = 0; i < 5; i++) { const f = 420 + Math.random() * 380; tone(f, Math.random() * .3, .4, .028, 'triangle', f * 1.35); } },
    fanfare: () => [[1, 0], [1, .12], [1, .24], [5, .36], [3, .6], [5, .72], [8, .84]].forEach(([d, w]) => { tone(hz(Band.key(d) + 12), w, .3, .08, 'triangle', undefined, true); tone(hz(Band.key(d + 2)), w, .3, .05, 'triangle'); }),
    wobble: () => tone(300, 0, .16, .06, 'triangle', 230),
    flower: () => { tone(880 + n * 60, 0, .09, .06, 'triangle'); tone(1320 + n * 60, .05, .2, .05, 'sine', undefined, true); },
  })[k]?.();
}
