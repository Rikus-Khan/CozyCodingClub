'use strict';
/* Critter Kart, part 2: the drivers, their karts, and the things they can use. */
// top = fastest speed, go = how quickly it speeds up, turn = steering, big = how hard it is to push
const DRIVERS = [
  { id: 'cat', name: 'Cool cat', note: 'Good at everything', top: 6.68, go: 3, turn: 1.95, big: 1, look: { animal: 'cat', fur: 'orange', pattern: 'tabby', scarf: '#4fb0d8' }, paint: '#e0484f', yell: 'meow' },
  { id: 'bunny', name: 'Zippy bunny', note: 'Quick starts and sharp turns', top: 6.6, go: 4.6, turn: 2.45, big: .8, look: { animal: 'bunny', fur: 'white', scarf: '#ff8fb8' }, paint: '#ff8fc0', yell: 'yip' },
  { id: 'bear', name: 'Big bear', note: 'So fast! But hard to turn', top: 6.92, go: 1.8, turn: 1.45, big: 1.6, look: { animal: 'bear', fur: 'brown', scarf: '#5fb870' }, paint: '#4fae5e', yell: 'howl' },
  { id: 'wolf', name: 'Moon wolf', note: 'Fast on long straights', top: 6.8, go: 2.4, turn: 1.75, big: 1.2, look: { animal: 'wolf', fur: 'silver', scarf: '#7f6fe0' }, paint: '#6a5fd8', yell: 'howl' },
  { id: 'fox', name: 'Sly fox', note: 'Glides around bends', top: 6.64, go: 3.4, turn: 2.2, big: .9, cost: 60, look: { animal: 'fox', fur: '#e8803c', scarf: '#ffd45e' }, paint: '#f0a03a', yell: 'yip' },
  { id: 'deer', name: 'Swift deer', note: 'Speeds up fast, turns wide', top: 6.65, go: 3.8, turn: 1.65, big: 1, cost: 90, look: { animal: 'deer', fur: '#c08a5a', scarf: '#e0575f' }, paint: '#3fb0b8', yell: 'yip' },
];
const PAINTS = [['Cherry', '#e0484f', 0], ['Sky', '#4f9cf0', 15], ['Mint', '#5fd0a8', 15], ['Sunshine', '#ffc93a', 20], ['Grape', '#8a5fe0', 20], ['Bubblegum', '#ff8fc8', 25], ['Midnight', '#4a4a7c', 30], ['Snow', '#e8ecfa', 30]];
const HATS2 = [['No hat', 'none', 0], ['Leaf', 'leaf', 20], ['Bow', 'bow', 25], ['Flower crown', 'flowers', 35], ['Mushroom', 'mushroom', 40], ['Witch hat', 'witch', 50]];
const SPEEDS = [{ name: 'Cozy', v: .84, ai: .917, eyes: .5 }, { name: 'Zippy', v: 1, ai: .942, eyes: .72 }, { name: 'Turbo', v: 1.14, ai: .973, eyes: .88 }];

/* ───────── Painting a kart. way: back, front, left or right.  lean: -1, 0 or 1 when steering ───────── */
const wheel = (p, x, y, rx, ry) => { p.ball(x, y, rx, ry, '#4a4462', -.4); p.flat(x, y, rx * .42, ry * .42, '#c9d2e6'); };
function kartArt(look, paint, way = 'back', lean = 0) {
  return art('kart' + [look.animal, look.fur, look.pattern, look.hat, look.scarf, paint, way, lean], 80, 78, p => {
    if (way === 'left') { p.g.translate(80, 0); p.g.scale(-1, 1); }
    const c = ramp(paint), side = way === 'left' || way === 'right', who = drawChar(look, side ? 'right' : way);
    // The animal: only its top half shows, the rest is inside the kart
    const animal = (x, y) => p.g.drawImage(who, 0, 0, 56, 56, x, y, 56, 56);
    if (side) {
      wheel(p, 18, 66, 9, 9); wheel(p, 62, 66, 9, 9); animal(8, 2);
      p.poly([[4, 50], [28, 50], [34, 56], [62, 56], [77, 63], [77, 69], [4, 69]], c[2]); p.poly([[4, 50], [28, 50], [34, 56], [62, 56], [77, 63], [30, 60], [4, 56]], c[3]); p.rect(4, 66, 73, 3, c[1]).rect(2, 45, 12, 5, c[1]);
      p.rect(56, 46, 2, 11, '#4a4462').rect(51, 44, 9, 3, '#4a4462'); wheel(p, 18, 68, 8, 8); wheel(p, 62, 68, 8, 8); return;
    }
    if (way === 'front') {
      animal(12, 2); wheel(p, 12, 64, 8, 11); wheel(p, 68, 64, 8, 11);
      p.poly([[20, 48], [60, 48], [66, 70], [14, 70]], c[2]); p.poly([[20, 48], [60, 48], [62, 55], [18, 55]], c[3]); p.rect(14, 67, 52, 4, c[1]); for (const x of [22, 58]) { p.ball(x, 61, 5, 5, '#fff0b0', .5); } p.flat(40, 61, 7, 6, '#fff8e6'); p.g.drawImage(icon('pawprint'), 32, 53, 15, 15); return;
    }
    // From behind. When it leans, the body slides one way and we see a bit of its side
    const L = lean * 4;
    if (lean) { wheel(p, 40 + lean * 33, 57, 6, 9); p.poly([[40 + lean * 20, 46], [40 + lean * 37, 50], [40 + lean * 37, 62], [40 + lean * 20, 66]], c[1]); }
    else { wheel(p, 14, 56, 6, 8); wheel(p, 66, 56, 6, 8); }
    animal(12 + L, lean ? 3 : 2);
    p.poly([[18 + L, 47], [62 + L, 47], [66, 66], [14, 66]], c[2]); p.poly([[18 + L, 47], [62 + L, 47], [63 + L * .8, 52], [17 + L * .8, 52]], c[4]); p.poly([[17 + L * .8, 52], [63 + L * .8, 52], [64 + L * .6, 55], [16 + L * .6, 55]], c[3]); p.rect(14, 63, 52, 4, c[1]);
    wheel(p, 11, 65, 9, 11); wheel(p, 69, 65, 9, 11);
    p.rect(22, 56, 6, 4, '#ff5f5f').rect(52, 56, 6, 4, '#ff5f5f').rect(23, 56, 2, 1, '#ffd0c0').rect(53, 56, 2, 1, '#ffd0c0');
    p.rect(32, 53, 16, 12, '#fff8e6'); p.g.drawImage(icon('pawprint'), 34, 53, 13, 13);
    p.rect(24, 67, 32, 3, '#5a5474'); for (const x of [30, 50]) { p.ball(x, 70, 4, 4, '#a9b0c8', .2); p.flat(x, 70, 2, 2, '#2a2440'); }
  }, true);
}

/* ───────── Things to pick up and use ───────── */
Object.assign(ICONS, {
  peel(p) { for (const [a, b, c] of [[-7, 6, '#f0b830'], [7, 6, '#f0b830'], [0, 8, '#ffd84f']]) for (let i = 0; i <= 10; i++) { const u = i / 10; p.ball(10.5 + a * u, 7 + b * u * u + 2 * u, 3 - u * 1.3, 2.6 - u, c, .2); } p.ball(10.5, 6, 3, 3.6, '#fff0a0', .3); p.rect(10, 1, 2, 3, '#8a6a34'); },
  zoom(p) { p.ball(10, 12, 7, 7, '#ff6f4f', .3); p.poly([[11, 6], [6, 13], [10, 13], [9, 18], [15, 11], [11, 11]], '#fff27a'); leafShape(p, 10, 6, .8, -.35, '#5fbf5c'); },
  bubble(p) { p.ball(10, 10, 9, 9, '#8fe0ff', .6); p.flat(10, 11, 6.5, 6.5, '#c8f4ff'); p.rect(5, 5, 4, 2, '#ffffff').rect(4, 7, 2, 3, '#ffffff'); },
  cup(p) { p.rect(5, 2, 11, 8, '#ffcf5e').rect(5, 2, 3, 8, '#fff0b0').rect(2, 3, 3, 2, '#e8a93a').rect(2, 5, 1, 3, '#e8a93a').rect(16, 3, 3, 2, '#e8a93a').rect(18, 5, 1, 3, '#e8a93a'); p.poly([[5, 10], [16, 10], [11, 14], [10, 14]], '#f0b43a'); p.rect(9, 13, 3, 4, '#e8a93a').rect(6, 17, 9, 2, '#8a5a3c'); },
  kart(p) { p.g.drawImage(kartArt(DRIVERS[0].look, DRIVERS[0].paint), 0, 0, 20, 20); },
});
const boxArt = () => art('gift', 30, 30, p => { p.rect(3, 8, 24, 20, '#9a6ff0').rect(3, 8, 5, 20, '#b896ff').rect(23, 8, 4, 20, '#7450c8').rect(12, 8, 6, 20, '#ffe27a').rect(2, 7, 26, 5, '#b896ff').rect(12, 7, 6, 5, '#fff0a8'); p.ball(10, 5, 4.5, 3, '#ffe27a', .2); p.ball(20, 5, 4.5, 3, '#ffe27a', .2); p.rect(8, 16, 2, 2, '#fff').rect(21, 21, 2, 2, '#fff'); }, true);

/* ───────── Racing sounds ───────── */
const NOISES = {
  count: (t) => Sound.tone('sound', 392, t, .22, .09, 'triangle'),
  go: (t) => { Sound.tone('sound', 784, t, .5, .1, 'triangle', undefined, true); Sound.tone('sound', 1176, t, .5, .05, 'triangle'); },
  zoom: (t) => { Sound.tone('sound', 220, t, .6, .07, 'sawtooth', 1300); Sound.hiss('sound', t, .6, .14, 1400, .6); },
  spin: (t) => { for (let i = 0; i < 4; i++) Sound.tone('sound', 900 - i * 130, t + i * .13, .13, .07, 'triangle', 420 - i * 50); },
  bump: (t) => { Sound.tone('sound', 170, t, .12, .13, 'triangle', 80); Sound.hiss('sound', t, .05, .12, 700); },
  box: (t) => [659, 880, 1109, 1319].forEach((f, i) => Sound.tone('sound', f, t + i * .05, .14, .06, 'triangle')),
  drop: (t) => { Sound.tone('sound', 620, t, .16, .1, 'sine', 210); Sound.hiss('sound', t + .1, .05, .1, 900); },
  boing: (t) => { Sound.tone('sound', 180, t, .3, .13, 'sine', 620); Sound.tone('sound', 360, t + .06, .25, .05, 'triangle', 900); },
  pop: (t) => { Sound.tone('sound', 500, t, .09, .11, 'sine', 1500); Sound.hiss('sound', t, .06, .1, 3000); },
  shield: (t) => [523, 784, 1047].forEach((f, i) => Sound.tone('sound', f, t + i * .08, .4, .05, 'sine', undefined, true)),
  slide: (t) => Sound.tone('sound', 1300, t, .35, .03, 'sine', 900),
  lap: (t) => [659, 784, 988, 1319].forEach((f, i) => Sound.tone('sound', f, t + i * .09, .3, .07, 'triangle', undefined, true)),
  pass: (t) => { Sound.tone('sound', 660, t, .09, .05, 'triangle'); Sound.tone('sound', 990, t + .07, .14, .05, 'triangle'); },
  passed: (t) => { Sound.tone('sound', 440, t, .09, .04, 'triangle'); Sound.tone('sound', 330, t + .07, .14, .04, 'triangle'); },
};
const noise = k => { if (Sound.ready() && Sound.on.sound) NOISES[k](Sound.ctx.currentTime); };
// The hum of your engine. It gets higher as you go faster.
let hum = null;
function engine(speed, on) {
  if (!Sound.ready()) return; const A = Sound.ctx;
  if (!hum) { if (!on) return; const o = A.createOscillator(), o2 = A.createOscillator(), f = A.createBiquadFilter(), g = A.createGain(); o.type = 'sawtooth'; o2.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g).connect(Sound.bus.sound); o.start(); o2.start(); hum = { o, o2, g }; }
  hum.g.gain.setTargetAtTime(on ? .035 : 0, A.currentTime, .06); hum.o.frequency.setTargetAtTime(48 + speed * 13, A.currentTime, .08); hum.o2.frequency.setTargetAtTime(97 + speed * 26, A.currentTime, .08);
}
