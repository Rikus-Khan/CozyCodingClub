'use strict';
/* Howl Along: all the songs, and the voices that can sing them.
   Songs are lists of [piano key, how many beats].
   Every old tune here is more than 100 years old, so everybody is allowed to use it. The rest were made up for this game. */
const many = (s, len = 1) => s.split(' ').map(n => { const [k, l] = n.split(':'); return [+k, +(l || len)]; });
const twice = s => s + ' ' + s;
const BOAT = '60 60 60:.6667 62:.3333 64 64:.6667 62:.3333 64:.6667 65:.3333 67:2 72:.6667 72:.3333 67:.6667 67:.3333 64:.6667 64:.3333 60:.6667 60:.3333 67:.6667 65:.3333 64:.6667 62:.3333 60:2';
const BRIDGE = '67:1.5 69:.5 67 65 64 65 67:2 62 64 65:2 64 65 67:2 67:1.5 69:.5 67 65 64 65 67:2 62:2 67:2 64 60:3';
const SNEAK = up => many('57:.5 59:.5 60:.5 62:.5 64:.5 60:.5 64 63:.5 59:.5 63 62:.5 58:.5 62 57:.5 59:.5 60:.5 62:.5 64:.5 60:.5 64:.5 69:.5 67:.5 64:.5 60:.5 64:.5 67:2').map(([k, l]) => [k + up, l]);
const KICK = '60:2 62:.5 65:.5 64:.5 62:.5 67 67 67:.5 69:.5 64:.5 65:.5 62 62 62:.5 65:.5 64:.5 62:.5 ', RIFF = '69:.5 72:.5 74 72:.5 69:.5 67 69:.5 72:.5 76 74:.5 72:.5 69 76:.5 79:.5 76 74:.5 76:.5 72 74:.5 72:.5 69:.5 67:.5 69:2 ';
/* "need" is how many stars open the song. "chords" has one low note for each bar, "per" is the beats in a bar,
   and "pick" is the beats that come before the first bar. */
const SONGS = {
  twinkle: { title: 'Twinkle, Twinkle', level: 'Easy', need: 0, bpm: 104, bass: [48, 53, 48, 53, 48, 55, 48], notes: many('60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2 67 67 65 65 64 64 62:2 67 67 65 65 64 64 62:2 60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2') },
  joy: { title: 'Ode to Joy', level: 'Medium', need: 0, bpm: 126, bass: [48, 55, 48, 55], notes: many('64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2 62 62 64 60 62 64:.5 65:.5 64 60 62 64:.5 65:.5 64 62 60 62 55:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2') },
  jacques: { title: 'Frère Jacques', level: 'Medium', need: 0, bpm: 138, bass: [48, 48, 48, 48], notes: many('60 62 64 60 60 62 64 60 64 65 67:2 64 65 67:2 67:.5 69:.5 67:.5 65:.5 64 60 67:.5 69:.5 67:.5 65:.5 64 60 60 55 60:2 60 55 60:2 60 62 64 60 60 62 64 60 64 65 67:2 64 65 67:2') },
  moon: { title: 'Moon Song', level: 'Hard', need: 0, bpm: 150, bass: [45, 41, 48, 43], notes: many('69 72 76 74 72 69 67:2 69 72 76 79 76 74 72:2 76:.5 77:.5 76 74 72 74:.5 76:.5 74 71 67 69 72 71 69 67 64 69:2 69:.5 71:.5 72 76 81 79 76 74:2 72:.5 74:.5 76 74 72 71 67 69:2 81 79 76 72 74 71 69:2 69 76 72 76 69 76 81:2') },
  bridge: { title: 'London Bridge', level: 'Easy', need: 0, bpm: 120, chords: [48, 48, 43, 48, 48, 48, 43, 48], notes: many(BRIDGE) },
  boat: { title: 'Row Your Boat', level: 'Easy', need: 2, bpm: 96, chords: [48, 48, 48, 43, 48, 48, 48, 43], notes: many(twice(BOAT)) },
  jingle: { title: 'Jingle Bells', level: 'Medium', need: 4, bpm: 160, chords: [48, 48, 48, 48, 41, 48, 50, 43, 48, 48, 48, 48, 41, 48, 43, 48], notes: many('64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5 64 62 62 64 62:2 67:2 64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5 67 67 65 62 60:3') },
  lullaby: { title: 'Sleepy Lullaby', level: 'Easy', need: 6, bpm: 100, per: 3, pick: 1, chords: [48, 48, 48, 48, 43, 43, 43, 48, 41, 48, 43, 48, 41, 48, 43, 48], notes: many('64:.5 64:.5 67:1.5 64:.5 64 67:2 64:.5 67:.5 72 71:1.5 69:.5 69 67 62:.5 64:.5 65 62 62:.5 64:.5 65:2 62:.5 65:.5 71:.5 69:.5 67 71 72:2 60:.5 60:.5 72:2 69:.5 65:.5 67:2 64:.5 60:.5 65 67 69 67:2 60:.5 60:.5 72:2 69:.5 65:.5 67:2 64:.5 60:.5 65 64 62 60:2') },
  waltz: { title: 'Snowy Paws Waltz', level: 'Medium', need: 8, bpm: 144, per: 3, chords: [48, 48, 45, 45, 41, 41, 43, 43, 48, 48, 45, 45, 41, 43, 48, 48], notes: many('64 67 72 76:2 74 72 69 72 64:3 65 69 72 77:2 76 74 71 67 74:3 64 67 72 76:2 79 81 79 76 72:3 69 72 77 76 74 71 72 67 64 72:3') },
  sneak: { title: 'Mountain King', level: 'Hard', need: 11, bpm: 126, chords: [45, 45, 45, 48], notes: [...SNEAK(0), ...SNEAK(12), ...SNEAK(0), ...SNEAK(12).slice(0, -5), [81, .5], [76, .5], [72, .5], [76, .5], [69, 2]] },
  kick: { title: 'Can-Can', level: 'Hard', need: 14, bpm: 126, chords: [48, 48, 43, 48], notes: many(twice(KICK + '60:.5 72:.5 71:.5 69:.5 67:.5 65:.5 64:.5 62:.5 ' + KICK + '60:.5 67:.5 62:.5 64:.5 60:2')) },
  party: { title: 'Full Moon Party', level: 'Very hard', need: 18, bpm: 152, chords: [45, 45, 48, 45, 48, 41, 43, 45, 45, 45, 48, 45, 48, 45], notes: many(RIFF + '81 79:.5 76:.5 79 76 77 76:.5 74:.5 76:2 74:.5 76:.5 77:.5 76:.5 74 71 69:.5 71:.5 72:.5 74:.5 76:2 ' + RIFF + '81:.5 79:.5 76:.5 74:.5 76:.5 74:.5 72:.5 71:.5 69 76 81:2') },
};
const OWNSONGS = ['mine', 'mine2', 'mine3'], MINE = [60, 64, 67, 72], TEMPO = [{ name: 'Slow', bpm: 88 }, { name: 'Normal', bpm: 116 }, { name: 'Fast', bpm: 144 }];

/* ───────── Voices: what you hear when you hit a note. Every voice sings the right note at once ───────── */
const VOICES = [
  { id: 'howl', name: 'Wolf howl', note: 'The classic. Awoo!', cost: 0 },
  { id: 'box', name: 'Music box', note: 'Tiny and twinkly.', cost: 40, fx: (f, t, n) => { n(f * 2, 0, .9, .09, 'sine', f * 2, true); n(f * 6, 0, .18, .02, 'sine'); n(f * 4, .01, .4, .025, 'sine'); } },
  { id: 'flute', name: 'Wooden flute', note: 'Soft and breezy.', cost: 40, fx: (f, t, n, h) => { n(f, 0, .55, .11, 'triangle', f, true); n(f * 2, .02, .4, .02); h(.08, .05, f * 3); } },
  { id: 'meow', name: 'Kitty choir', note: 'Meow, but in tune.', cost: 60, fx: (f, t, n) => { n(f * .8, 0, .1, .06, 'triangle', f); n(f, .06, .34, .1, 'triangle', f * .98, true); n(f * 2, .06, .3, .035, 'triangle', f * 1.9); n(f * .97, .36, .16, .06, 'triangle', f * .7); } },
  { id: 'frog', name: 'Frog band', note: 'Ribbit in rhythm.', cost: 60, fx: (f, t, n) => { for (let i = 0; i < 4; i++) n(f, i * .045, .05, .06, 'square', f * 1.02); n(f / 2, 0, .22, .08, 'triangle'); } },
  { id: 'robot', name: 'Robot wolf', note: 'Beep boop awoo.', cost: 80, fx: (f, t, n) => { n(f, 0, .1, .045, 'square'); n(f * 1.5, .08, .08, .035, 'square'); n(f, .15, .25, .045, 'square', f, true); } },
];
function sing(voice, f) {
  const v = VOICES.find(v => v.id === voice); if (!v || !v.fx) return Sound.fx('howl', f); if (!Sound.ready() || !Sound.on.sound) return;
  const t = Sound.ctx.currentTime; v.fx(f, t, (a, d, len, vol, ty, b, e) => Sound.tone('sound', a, t + d, len, vol, ty, b, e), (len, vol, a) => Sound.hiss('sound', t, len, vol, a));
}
function moo() { if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime; Sound.tone('sound', 165, t, .3, .1, 'sawtooth', 196); Sound.tone('sound', 196, t + .28, .8, .1, 'sawtooth', 130); }
function hoot(f) { if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime; Sound.tone('sound', f, t, .32, .11, 'sine', f * .99, true); Sound.tone('sound', f * 2, t, .16, .03, 'triangle'); }
