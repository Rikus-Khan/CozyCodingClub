'use strict';
/* Firefly Jar: every kind of firefly, the moths, and all the jars. */
const BUGS = {
  sun: { n: 'Sunny', c: '#ffe66d', v: 1, sp: 34, odds: 40 }, leaf: { n: 'Leafy', c: '#9dff7a', v: 1, sp: 40, odds: 30 }, sky: { n: 'Bluebell', c: '#6fd8ff', v: 2, sp: 52, odds: 16 },
  rose: { n: 'Rosy', c: '#ff8fd0', v: 3, sp: 62, odds: 9 }, star: { n: 'Starlight', c: '#c9a0ff', v: 5, sp: 74, odds: 4 }, gold: { n: 'Golden', c: '#ffb52e', v: 10, sp: 95, odds: 2 },
  // These live in just one place each
  petal: { n: 'Petal', c: '#ffc0b0', v: 3, sp: 46, odds: 14, at: 'meadow' }, bumble: { n: 'Bumble', c: '#ffd23f', v: 5, sp: 66, odds: 6, at: 'meadow' },
  spore: { n: 'Mushroom', c: '#ff8a6a', v: 3, sp: 38, odds: 14, at: 'woods' }, moss: { n: 'Mossy', c: '#4fe8b0', v: 5, sp: 60, odds: 6, at: 'woods' },
  pearl: { n: 'Pearl', c: '#e8f4ff', v: 3, sp: 44, odds: 14, at: 'cove' }, tide: { n: 'Splash', c: '#5aa0ff', v: 6, sp: 70, odds: 6, at: 'cove' },
  gem: { n: 'Crystal', c: '#a8fff4', v: 4, sp: 48, odds: 14, at: 'cave' }, ember: { n: 'Ember', c: '#ff9a4a', v: 7, sp: 74, odds: 6, at: 'cave' },
  // The surprise visitor
  fancy: { n: 'Fancy', c: '#fff0b0', v: 15, sp: 34, odds: 0 },
};
const FANCY_GLOW = ['#ffe66d', '#ff8fd0', '#c9a0ff', '#6fd8ff', '#9dff7a'];
const livesIn = (k, place) => BUGS[k].odds > 0 && (!BUGS[k].at || BUGS[k].at === place);
// Picks a kind by its odds. A moonflower makes the rarer ones a bit more likely.
function kindOf(place = 'pond', flower = 0) {
  const list = Object.keys(BUGS).filter(k => livesIn(k, place)).map(k => [k, BUGS[k].odds * (BUGS[k].odds < 10 ? 1 + flower * .6 : 1)]); let n = Math.random() * list.reduce((a, b) => a + b[1], 0);
  for (const [k, o] of list) if ((n -= o) < 0) return k; return 'sun';
}
const EXTRA = {                                          // the little details of the special kinds
  petal(p) { petals(p, 11, 17, 5, 3, 2, '#ffc0b0', '#fff0a0'); },
  bumble(p) { p.rect(8, 14, 6, 1, '#4a3040').rect(8, 17, 6, 1, '#4a3040'); p.dot(9, 5, '#4a3040').dot(13, 5, '#4a3040').dot(8, 4, '#4a3040').dot(14, 4, '#4a3040'); },
  spore(p) { p.ball(11, 7, 6, 3.6, '#e8604f', .3); p.rect(5, 9, 12, 2, '#0000'); p.dot(8, 6, '#fff').dot(11, 4, '#fff').rect(13, 6, 2, 1, '#fff'); },
  moss(p) { p.poly([[10, 7], [5, 1], [11, 4]], '#6fcf7c'); p.poly([[12, 7], [17, 1], [11, 4]], '#4fae6a'); },
  pearl(p) { p.ball(11, 16.5, 4, 4, '#f4f0ff', 1); p.dot(9, 15, '#fff').dot(10, 15, '#fff'); p.poly([[5, 21], [11, 18], [17, 21]], '#ffb8c8'); },
  tide(p) { p.poly([[11, 17], [5, 22], [8, 16]], '#8ac8ff'); p.poly([[11, 17], [17, 22], [14, 16]], '#4f8ae8'); },
  gem(p) { p.poly([[7, 14], [11, 11], [15, 14], [11, 22]], '#a8fff4'); p.poly([[11, 11], [15, 14], [11, 22]], '#5ac8d0'); p.rect(9, 14, 1, 3, '#fff'); },
  ember(p) { p.poly([[7, 14], [15, 14], [16, 18], [11, 22], [6, 18]], '#ff7a3a'); p.poly([[9, 15], [13, 15], [11, 21]], '#ffe07a'); p.dot(5, 20, '#ffb04a').dot(17, 21, '#ffb04a'); },
  fancy(p) { p.rect(6, 6, 10, 2, '#3a2a54').rect(8, 0, 6, 6, '#4a3868').rect(8, 4, 6, 1, '#ff6f96').rect(8, 0, 1, 4, '#7a68a8'); p.rect(12, 8, 3, 3, '#ffe08a').rect(13, 9, 1, 1, '#4a3040').rect(15, 11, 1, 4, '#ffe08a'); p.poly([[7, 11], [11, 13], [7, 15]], '#ff6f96'); p.poly([[15, 11], [11, 13], [15, 15]], '#ff6f96'); },
};
const bugArt = (k, f) => EXTRA[k] ? art('bug' + k + f, 22, 23, p => { const c = BUGS[k].c; for (const s of [-1, 1]) p.flat(11 + s * 5, f ? 8 : 10, 3.8, f ? 2.8 : 1.6, '#e8f0ffcc'); p.ball(11, 9.5, 2.6, 2.8, '#5a4668'); p.ball(11, 15.5, 3.4, 3.6, c, 1); p.flat(11, 15, 1.6, 1.6, '#fffef0'); EXTRA[k](p); }, true)
  : art('bug' + k + f, 18, 14, p => { const c = BUGS[k].c; for (const s of [-1, 1]) p.flat(9 + s * 4, f ? 4 : 6, 3.4, f ? 2.8 : 1.6, '#e8f0ffcc'); p.ball(9, 5.5, 2.4, 2.6, '#5a4668'); p.ball(9, 9.5, 2.8, 3, c, 1); p.flat(9, 9, 1.4, 1.4, '#fffef0'); }, true);
const mothArt = f => art('moth' + f, 26, 20, p => { for (const s of [-1, 1]) { p.poly([[13, 9], [13 + s * 11, f ? 2 : 7], [13 + s * 9, 12]], '#c2425e'); p.poly([[13, 10], [13 + s * 8, 12], [13 + s * 5, f ? 18 : 16]], '#8e2f50'); p.flat(13 + s * 7, f ? 7 : 9, 1.8, 1.8, '#ffb08a'); } p.ball(13, 10, 2.2, 5.5, '#4a2440'); p.dot(12, 3, '#ffb08a').dot(14, 3, '#ffb08a'); }, true);

// Floats above the fireflies that a friend is wishing for
const heartArt = () => art('want', 11, 10, p => { ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((l, y) => [...l].forEach((c, x) => { if (c === '1') p.dot(x + 2, y + 2, y < 2 && x < 4 ? '#ffffff' : '#ffd0e0'); })); }, true);
ICONS.lid = p => { p.rect(1, 7, 18, 6, '#c98a56').rect(1, 7, 18, 2, '#edbb84').rect(1, 12, 18, 1, '#8a5a3c').rect(3, 14, 14, 3, '#dff4ff'); p.poly([[4, 1], [4, 6], [0, 3.5]], '#ffe66d'); p.poly([[16, 1], [16, 6], [20, 3.5]], '#ffe66d'); p.rect(4, 3, 12, 1, '#ffe66d'); };
ICONS.lavender = p => { for (const [x, l] of [[5, 1], [10, -1], [15, 1]]) { p.rect(x + (10 - x) * .3, 11, 1, 8, '#5b9a58'); for (let i = 0; i < 5; i++) p.ball(x + (i % 2 ? 1 : -1) * .8 + (i * (10 - x)) * .04, 3 + l + i * 2, 1.8, 1.6, i % 2 ? '#a888f0' : '#c4a8ff', .3); } p.rect(8, 15, 5, 2, '#ff8fb8'); };

/* ───────── Jars. Every jar is 46 by 44, with the glass in the middle ───────── */
const RIBBONS = { pink: ['Pink', '#ff8fb8'], sky: ['Sky blue', '#6fc8ff'], mint: ['Mint', '#7fe0b0'], sun: ['Sunny', '#ffd45e'], plum: ['Plum', '#b48aff'], red: ['Berry red', '#ec5a6a'] };
const seeThrough = (p, fn) => { const q = new Px(46, 44); fn(q); p.g.globalAlpha = .25; p.g.drawImage(q.c, 0, 0); p.g.globalAlpha = 1; };
const shine = (p, x, y, h) => { p.g.globalAlpha = .7; p.rect(x, y, 2, h, '#fff').rect(x, y + h + 2, 2, 2, '#fff'); p.g.globalAlpha = 1; };
const bow = (p, x, y, c) => { p.ball(x - 2.5, y, 3, 2.4, c, .3); p.ball(x + 2.5, y, 3, 2.4, c, .3); p.dot(x - 1, y, ramp(c)[1]).dot(x, y, ramp(c)[1]); };
// A round glass outline: bright on the left, blue on the right
const glassRing = (p, cx, cy, rx, ry) => { for (let i = 0; i < 160; i++) { const a = i / 160 * TAU; p.rect(cx + Math.cos(a) * rx - 1, cy + Math.sin(a) * ry - 1, 2, 2, Math.cos(a) > .2 ? '#9dbfe0' : '#dff4ff'); } };
const JARS = {
  classic: { n: 'Classic jar', cost: 0, d: 'Your very first jar.', paint(p, c) { p.g.translate(6, 2); seeThrough(p, q => q.rect(5, 9, 24, 27, '#cfeaff')); p.rect(4, 11, 2, 23, '#dff4ff').rect(28, 11, 2, 23, '#9dbfe0').rect(6, 35, 22, 2, '#dff4ff').rect(5, 34, 1, 2, '#dff4ff').rect(28, 34, 1, 2, '#9dbfe0').rect(6, 9, 22, 2, '#dff4ff'); shine(p, 9, 14, 14); p.rect(6, 4, 22, 5, '#c98a56').rect(6, 4, 22, 2, '#edbb84').rect(6, 8, 22, 1, '#8a5a3c'); p.rect(4, 11, 26, 2, c).ball(24, 13, 3, 2.4, c === '#ff8fb8' ? '#ff6f9f' : c, .3).ball(29, 13, 3, 2.4, c === '#ff8fb8' ? '#ff6f9f' : c, .3); } },
  bowl: { n: 'Fishbowl', cost: 15, d: 'No fish. Just sparkles.', paint(p, c) { seeThrough(p, q => q.flat(23, 25, 16, 15, '#cfeaff')); glassRing(p, 23, 25, 16, 15); p.rect(12, 9, 22, 3, '#eafaff').rect(12, 12, 22, 2, c); shine(p, 13, 20, 9); bow(p, 23, 14, c); p.rect(16, 39, 14, 2, '#9dbfe0'); } },
  cat: { n: 'Kitty jar', cost: 25, d: 'It purrs. Probably.', paint(p, c) { seeThrough(p, q => q.rect(9, 12, 28, 27, '#ffe0f0')); for (const s of [-1, 1]) { p.poly([[23 + s * 5, 11], [23 + s * 12, 2], [23 + s * 14, 13]], '#f4dfe8'); p.poly([[23 + s * 8, 11], [23 + s * 11.5, 5], [23 + s * 12.5, 12]], '#ff9ab8'); } p.rect(9, 11, 28, 2, '#fff4fa').rect(8, 13, 2, 24, '#fff4fa').rect(36, 13, 2, 24, '#d8a8c8').rect(9, 37, 28, 2, '#fff4fa'); for (const s of [-1, 1]) { p.rect(23 + s * 7 - 1, 19, 2, 3, '#4a3050'); for (const y of [24, 27]) p.rect(s > 0 ? 35 : 5, y, 6, 1, '#fff4fa'); } p.rect(22, 24, 2, 2, '#ff8fb0').rect(20, 26, 2, 1, '#4a3050').rect(24, 26, 2, 1, '#4a3050'); p.rect(9, 33, 28, 3, c).ball(23, 36, 2.6, 2.6, '#ffd45e', .3); } },
  lantern: { n: 'Lantern', cost: 30, d: 'For brave night walks.', paint(p, c) { seeThrough(p, q => q.rect(11, 12, 24, 25, '#ffeecc')); for (let i = 0; i < 40; i++) { const a = Math.PI + i / 40 * Math.PI; p.rect(23 + Math.cos(a) * 9, 9 + Math.sin(a) * 8, 2, 2, '#8a7aa8'); } p.poly([[9, 13], [15, 7], [31, 7], [37, 13]], '#7a6a9c'); p.rect(15, 7, 16, 1, '#b0a0d0').rect(9, 12, 28, 2, '#5a4a7c'); for (const x of [10, 34]) p.rect(x, 14, 2, 23, '#7a6a9c'); p.rect(8, 37, 30, 4, '#7a6a9c').rect(8, 37, 30, 1, '#b0a0d0'); shine(p, 14, 17, 11); bow(p, 23, 10, c); } },
  mushroom: { n: 'Mushroom jar', cost: 40, d: 'The lid is a mushroom cap.', paint(p, c) { seeThrough(p, q => q.rect(12, 14, 22, 26, '#fff0d8')); p.rect(11, 15, 2, 23, '#fff4e4').rect(33, 15, 2, 23, '#d8bca8').rect(13, 39, 20, 2, '#fff4e4'); shine(p, 15, 19, 12); p.ball(23, 11, 16, 10, '#e8604f', .1); p.g.clearRect(5, 14, 36, 8); p.rect(7, 13, 32, 2, '#a83a48'); [[14, 8, 3], [24, 5, 3], [32, 9, 2.4], [20, 11, 1.6]].forEach(([x, y, s]) => p.flat(x, y, s, s * .8, '#fff6e6')); p.rect(12, 16, 22, 2, c); bow(p, 23, 17, c); seeThrough(p, q => q.rect(13, 18, 20, 4, '#fff0d8')); p.rect(11, 15, 2, 8, '#fff4e4').rect(33, 15, 2, 8, '#d8bca8'); } },
  teapot: { n: 'Glass teapot', cost: 55, d: 'Firefly tea, but nobody drinks it.', paint(p, c) { seeThrough(p, q => { q.flat(23, 26, 15, 13, '#d8ffe8'); }); glassRing(p, 23, 26, 15, 13); p.poly([[36, 28], [43, 16], [45, 17], [40, 31]], '#c8ecdf'); for (let i = 0; i < 40; i++) { const a = Math.PI * .55 + i / 40 * Math.PI * .95; p.rect(8 + Math.cos(a) * 6, 25 + Math.sin(a) * 8, 2, 2, '#c8ecdf'); } p.rect(13, 12, 20, 3, '#eafff4').rect(14, 15, 18, 1, c); p.ball(23, 9, 3, 3, c, .3); shine(p, 13, 22, 7); p.rect(16, 39, 14, 2, '#9dd0c0'); bow(p, 23, 16, c); } },
  pumpkin: { n: 'Pumpkin jar', cost: 70, d: 'It grew this way.', paint(p, c) { seeThrough(p, q => q.flat(23, 25, 18, 14, '#ffb060')); glassRing(p, 23, 25, 18, 14); for (const x of [9, 4]) for (let i = 0; i < 70; i++) { const a = i / 70 * TAU; p.dot(23 + Math.cos(a) * x, 25 + Math.sin(a) * 13, '#ffcf98'); } p.rect(21, 3, 5, 9, '#5f8a48').rect(21, 3, 2, 9, '#86b45e'); p.poly([[26, 10], [36, 4], [34, 11]], '#6fae58'); bow(p, 15, 12, c); shine(p, 10, 20, 7); } },
};
const jarArt = (kind = 'classic', ribbon = '#ff8fb8') => art('jar' + kind + ribbon, 46, 44, p => { JARS[kind].paint(p, ribbon); p.g.setTransform(1, 0, 0, 1, 0, 0); });
