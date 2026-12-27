'use strict';
/* Super Kitty, part 1: painting the hero, the capes, the animals and the raccoon gang. */
const find = (list, id) => list.find(o => o.id === id) || list[0];
// A straight pixel line, used for strings, ropes and poles
const line = (p, x, y, X, Y, c, w = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y)))); for (let i = 0; i <= n; i++) p.rect(lerp(x, X, i / n), lerp(y, Y, i / n), w, w, c); };

/* ───────── Capes ───────── */
const COLORS = [['Red', '#e8455a'], ['Orange', '#ff9440'], ['Gold', '#ffd24a'], ['Lime', '#9fdc58'], ['Green', '#3fae6a'], ['Teal', '#38c4bc'], ['Sky', '#5fb8f5'], ['Blue', '#4664e0'], ['Purple', '#8a55d8'], ['Pink', '#ff7fb8'], ['White', '#fbf6ff'], ['Night', '#2c2850']];
const CW = 36, CH = 24;                          // how big the cape cloth is, in pixels
const tiny = { heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], paw: ['#.#.#', '#.#.#', '.###.', '#####', '.###.'], moon: ['.###.', '##...', '##...', '##...', '.###.'], fish: ['.......', '#..###.', '#######', '#..###.', '.......'], flake: ['#.#.#', '.###.', '##.##', '.###.', '#.#.#'], star: ['..#..', '#####', '.###.', '.###.', '#...#'], crown: ['.......', '#..#..#', '##.#.##', '#######', '#######'] };
const stamp = (p, k, x, y, c, s = 1) => tiny[k].forEach((row, j) => [...row].forEach((q, i) => q === '#' && p.rect(x + i * s, y + j * s, s, s, c)));
const spread = k => (p, c) => { for (let j = 0; j < 3; j++) for (let i = -1; i < 4; i++) stamp(p, k, i * 11 + (j % 2 ? 7 : 2), j * 8 + 1, c); };
const PATTERNS = [
  { id: 'plain', name: 'Plain', paint() { } },
  { id: 'stripes', name: 'Stripes', paint(p, c) { for (let y = 3; y < CH; y += 8) p.rect(0, y, CW, 4, c); } },
  { id: 'dots', name: 'Dots', paint(p, c) { for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) p.flat(i * 8 + (j % 2 ? 6 : 2), j * 7 + 2, 2, 2, c); } },
  { id: 'stars', name: 'Stars', paint: spread('star') },
  { id: 'hearts', name: 'Hearts', paint: spread('heart') },
  { id: 'checks', name: 'Checks', paint(p, c) { for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) if ((x + y) % 2) p.rect(x * 6, y * 6, 6, 6, c); } },
  { id: 'zigzag', name: 'Zigzag', paint(p, c) { for (let x = 0; x < CW; x++) for (let k = 0; k < 3; k++) p.rect(x, k * 9 + Math.abs(x % 10 - 5) - 1, 1, 4, c); } },
  { id: 'bolt', name: 'Lightning', paint(p, c) { p.poly([[22, 1], [8, 13], [17, 13], [12, 23], [28, 10], [19, 10]], c); } },
  { id: 'paws', name: 'Paws', paint: spread('paw') },
  { id: 'fish', name: 'Fish', need: 1, paint: spread('fish') },
  { id: 'circus', name: 'Sunburst', need: 2, paint(p, c) { for (let i = 0; i < 12; i += 2) { const a = i / 12 * TAU, b = (i + 1) / 12 * TAU; p.poly([[18, 12], [18 + Math.cos(a) * 40, 12 + Math.sin(a) * 40], [18 + Math.cos(b) * 40, 12 + Math.sin(b) * 40]], c); } } },
  { id: 'flakes', name: 'Snowflakes', need: 3, paint: spread('flake') },
  { id: 'neon', name: 'City grid', need: 4, paint(p, c) { for (let i = 2; i < CW; i += 7) p.rect(i, 0, 1, CH, c); for (let i = 2; i < CH; i += 6) p.rect(0, i, CW, 1, c); } },
  { id: 'crowns', name: 'Crowns', need: 5, paint: spread('crown') },
  { id: 'mine', name: 'Paint my own', paint(p, c, own) { for (let i = 0; i < 96; i++) if (own[i] === '1') p.rect(i % 12 * 3, Math.floor(i / 12) * 3, 3, 3, c); } },
];
const SHAPES = [{ id: 'classic', name: 'Classic' }, { id: 'round', name: 'Round' }, { id: 'points', name: 'Pointy' }, { id: 'tails', name: 'Two tails' }];
const TRAILS = [{ id: 'none', name: 'No sparkles', c: [] }, { id: 'gold', name: 'Stardust', cost: 60, c: ['#ffe66d', '#fff6c8', '#ffb84a'] }, { id: 'snow', name: 'Snow', cost: 60, c: ['#ffffff', '#cfeaff', '#9fd4ff'] }, { id: 'gum', name: 'Bubblegum', cost: 90, c: ['#ff8fc8', '#ffc4e4', '#c89bff'] }, { id: 'rainbow', name: 'Rainbow', cost: 150, c: ['#ff5f6d', '#ffb03a', '#ffe66d', '#6fdc7c', '#5fb8f5', '#a974ff'] }];
// The cloth is painted flat first. Its left edge is the bottom hem, its right edge is the neck.
const cloths = {};
function cloth(d) {
  const key = [d.c1, d.c2, d.c3, d.pattern, d.shape, d.pattern === 'mine' ? d.own : ''].join(); if (cloths[key]) return cloths[key];
  const p = new Px(CW, CH), solid = new Px(CW, CH); p.rect(0, 0, CW, CH, d.c1); find(PATTERNS, d.pattern).paint(p, d.c2, d.own || ''); p.rect(0, 0, CW, 2, d.c3).rect(0, CH - 2, CW, 2, d.c3);
  const cut = y => ({ round: 9 * (Math.abs(y - 11.5) / 11.5) ** 3, points: Math.abs((y + 4) % 8 - 4) * 1.5, tails: 11 * Math.max(0, 1 - Math.abs(y - 11.5) / 8) })[d.shape] || 0;
  for (let y = 0; y < CH; y++) { const c = Math.round(cut(y)); p.rect(c, y, 2, 1, d.c3); p.g.clearRect(0, y, c, 1); solid.rect(c, y, CW - c, 1, mix(d.c1, '#1a1030', .75)); }
  return cloths[key] = { c: p.c, back: solid.c };
}
// Draws the cape waving in the wind, one thin slice at a time
function wave(d, x, y, t, o = {}) {
  const k = cloth(d), L = o.len || 34, lift = o.lift || 0, at = i => { const u = i / L; return [Math.round(lerp(8, CH, Math.min(1, u * 1.7))), Math.round(y + Math.sin(t * 8 - i * .24) * u * 3.4 + lift * u * u - u * 3)]; };
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0]]) for (let i = 0; i < L; i++) { const [h, Y] = at(i), sx = CW - 1 - Math.floor(i * CW / L); G.drawImage(k.back, sx, 0, 1, CH, x - i + dx, Y - (h >> 1) + dy, 1, h); }
  for (let i = 0; i < L; i++) {
    const [h, Y] = at(i), sx = CW - 1 - Math.floor(i * CW / L), s = Math.cos(t * 8 - i * .24) * Math.min(1, i / 10); G.drawImage(k.c, sx, 0, 1, CH, x - i, Y - (h >> 1), 1, h);
    if (s > .55 && i < L - 10) box(x - i, Y - (h >> 1), 1, h, '#fff3'); else if (s < -.4 && i < L - 10) box(x - i, Y - (h >> 1), 1, h, '#1a103040');
  }
}

/* ───────── The hero ───────── */
const KITTIES = [{ id: 'orange', name: 'Orange', fur: '#f0a050', pattern: 'tabby' }, { id: 'grey', name: 'Grey', fur: '#98a2c4', pattern: 'tabby' }, { id: 'tuxedo', name: 'Tuxedo', fur: '#4b4561', pattern: 'tuxedo' }, { id: 'white', name: 'Snowy', fur: '#f4f0f6', pattern: '' }, { id: 'calico', name: 'Patches', fur: '#f8efe8', pattern: 'calico' }, { id: 'cream', name: 'Cream', fur: '#f5dfb8', pattern: 'points' }];
const heroBody = (id, f) => art('heroBody' + id + f, 60, 46, p => {
  const k = find(KITTIES, id), c = k.fur, dark = mix(c, '#2a1a3e', .5), pale = mix(c, '#fff8ec', .75);
  for (let i = 0; i < 14; i++) p.ball(15 - i * .85, 29 + Math.sin(i * .42 + f * 1.6) * 3 - i * .1, 2, 2, k.pattern === 'tabby' && i % 4 > 2 || k.pattern === 'points' && i > 7 ? dark : c);
  p.ball(16, 34 - f, 5.5, 3, c); p.ball(11, 36 - f, 3.4, 2.4, k.pattern === 'tuxedo' ? '#f8f2ee' : pale); p.ball(18, 36 + f, 5, 2.8, c); p.ball(13, 38 + f, 3.4, 2.4, k.pattern === 'tuxedo' ? '#f8f2ee' : pale);
  p.ball(26, 30, 12.5, 7.8, c); p.atop(() => { p.flat(29, 36, 10, 4, pale); if (k.pattern === 'tabby') [18, 23, 28].forEach(x => p.rect(x, 22, 2, 7, dark)); if (k.pattern === 'calico') { p.ball(19, 27, 5, 5, '#e8924a'); p.ball(29, 25, 4, 3, '#54495e'); } });
  p.ball(40, 37, 4.5, 2.6, c); p.ball(44, 37, 2.6, 2.4, k.pattern === 'tuxedo' ? '#f8f2ee' : pale);
}, true);
const heroHead = (id, mood, c1, c2) => art('heroHead' + [id, mood, c1, c2], 60, 46, p => {
  const k = find(KITTIES, id), c = k.fur, r = ramp(c), dark = mix(c, '#2a1a3e', .5), pale = mix(c, '#fff8ec', .75), X = 43, y = 19;
  p.ball(47, 33, 6, 3, c); p.ball(54, 32, 3.6, 3.2, k.pattern === 'tuxedo' ? '#f8f2ee' : pale); p.ball(35, 28, 3.2, 5, c1, .3);
  for (const [x, d] of [[33, -1], [47, 1]]) { p.poly([[x - 4, y - 4], [x + d * 2, y - 16], [x + 5, y - 5]], k.pattern === 'points' ? dark : r[2]); p.poly([[x - 1, y - 6], [x + d * 1.5, y - 12], [x + 3, y - 6]], '#f7a8b4'); }
  p.ball(40, y, 12, 10, c);
  p.atop(() => { if (k.pattern === 'tabby') [36, 40, 44].forEach(x => p.rect(x, 7, 2, x === 40 ? 6 : 4, dark)); if (k.pattern === 'calico') { p.ball(32, 13, 7, 6, '#e8924a'); p.ball(49, 12, 5, 5, '#54495e'); } if (k.pattern === 'points') p.flat(X, y + 4, 7, 6, dark); if (k.pattern === 'tuxedo') p.flat(X + 1, y + 7, 7, 6, '#f8f2ee'); });
  p.ball(X + 1, y + 5, 5, 3.4, k.pattern === 'points' ? mix(dark, '#ffffff', .2) : pale, 1.1); p.rect(X, y + 2, 3, 2, '#ea7a90').rect(X - 1, y + 6, 2, 1, '#6a4458').rect(X + 2, y + 6, 2, 1, '#6a4458').dot(X + 1, y + 5, '#6a4458');
  p.atop(() => { p.poly([[27, y - 5], [53, y - 5], [53, y + 1], [46, y + 2], [43, y], [39, y + 2], [33, y + 1]], c2); p.rect(27, y - 5, 26, 1, ramp(c2)[3]); });   // the hero mask
  for (const x of [36, 45]) {
    if (mood === 'happy') p.rect(x, y - 2, 1, 2, '#1a1030').rect(x + 1, y - 3, 3, 1, '#1a1030').rect(x + 4, y - 2, 1, 2, '#1a1030');
    else if (mood === 'sleep') p.rect(x, y - 1, 5, 1, '#1a1030').rect(x + 1, y, 3, 1, '#1a1030');
    else if (mood === 'hurt') for (let i = 0; i < 5; i++) p.dot(x + i, y - 4 + i, '#1a1030').dot(x + 4 - i, y - 4 + i, '#1a1030');
    else p.rect(x, y - 4, 5, 5, '#ffffff').rect(x + 2, y - 3, 3, 4, '#1f1430').dot(x + 3, y - 3, '#ffffff');
  }
}, true);
// Puts the whole flying hero together. The cape goes over the body but behind the head.
function hero(x, y, t, look, o = {}) {
  G.save(); G.translate(Math.round(x), Math.round(y)); if (o.s) G.scale(o.s, o.s); if (o.a != null) G.globalAlpha = o.a; const rot = Math.round(clamp((o.vy || 0) * .0017, -.3, .3) * 24) / 24; if (rot) G.rotate(rot);
  G.drawImage(heroBody(look.kitty, Math.floor(t * 5) % 2), -30, -27); wave(look, 6, -5, t, { len: o.len, lift: clamp(-(o.vy || 0) * .05, -9, 9) + (o.droop || 0) }); G.drawImage(heroHead(look.kitty, o.mood || '', look.c1, look.c2), -30, -27); G.restore();
}

/* ───────── Animals to rescue ───────── */
const face = (p, x, y, gap = 3) => { for (const s of [-1, 1]) p.rect(x + s * gap - 1, y, 2, 3, '#241628').dot(x + s * gap - 1, y, '#fff'); };
const PETS = [
  { id: 'bird', name: 'Little bird', lv: 0, paint(p) { p.poly([[4, 18], [10, 15], [9, 22]], '#3f7fd0'); p.ball(15, 17, 7.5, 7, '#5fb0f0'); p.flat(17, 20, 4.5, 4, '#fff2dc'); p.ball(11, 18, 4, 3, '#3f7fd0'); p.poly([[21, 13], [26, 15], [21, 17]], '#ffb03a'); p.rect(17, 12, 2, 3, '#241628').dot(17, 12, '#fff'); p.rect(12, 24, 2, 3, '#ffb03a').rect(17, 24, 2, 3, '#ffb03a').rect(14, 7, 2, 4, '#5fb0f0'); } },
  { id: 'kitten', name: 'Rooftop kitten', lv: 0, look: { animal: 'cat', fur: '#8f97b5' } },
  { id: 'duck', name: 'Duckling', lv: 1, paint(p) { p.ball(12, 21, 8, 5.5, '#ffd84f'); p.poly([[2, 16], [8, 18], [6, 22]], '#ffd84f'); p.ball(11, 20, 4.5, 3, '#efb93a'); p.ball(17, 12, 6, 5.6, '#ffd84f'); p.rect(21, 12, 6, 3, '#ff9440'); p.rect(18, 9, 2, 3, '#241628').dot(18, 9, '#fff'); p.rect(9, 26, 3, 2, '#ff9440').rect(14, 26, 3, 2, '#ff9440').rect(16, 5, 2, 2, '#ffd84f'); } },
  { id: 'otter', name: 'Baby otter', lv: 1, paint(p) { for (let i = 0; i < 7; i++) p.ball(20 + i * .8, 25 - i * .6, 2, 1.8, '#8a5a40'); p.ball(14, 21, 6, 6.5, '#a0694a'); p.flat(14, 22, 3.6, 4.6, '#f0d8b8'); for (const s of [-1, 1]) { p.ball(14 + s * 7, 6, 2, 2, '#8a5a40'); p.ball(14 + s * 4, 21, 1.8, 2.8, '#8a5a40'); } p.ball(14, 10, 8.4, 7, '#a0694a'); p.ball(14, 13, 5, 3.4, '#f0d8b8', .8); p.rect(13, 11, 3, 2, '#3a2a3c'); face(p, 14, 7, 4); p.ball(14, 20, 3, 2, '#5fb8f5', .4); } },
  { id: 'bunny', name: 'Bunny', lv: 2, look: { animal: 'bunny', fur: '#f4e4ea' } },
  { id: 'mouse', name: 'Carnival mouse', lv: 2, paint(p) { for (let i = 0; i < 8; i++) p.dot(20 + i, 24 - Math.sin(i * .7) * 2, '#f0a8b8').dot(20 + i, 25 - Math.sin(i * .7) * 2, '#f0a8b8'); p.ball(14, 21, 6, 5.6, '#b8a8d0'); p.flat(14, 22, 3, 3.6, '#f4ecfa'); for (const s of [-1, 1]) { p.ball(14 + s * 7.5, 6, 5, 5, '#b8a8d0'); p.flat(14 + s * 7.5, 6, 3, 3, '#f7a8b4'); } p.ball(14, 12, 7.5, 6, '#b8a8d0'); p.rect(13, 14, 2, 2, '#ea7a90'); face(p, 14, 10, 4); } },
  { id: 'penguin', name: 'Chilly penguin', lv: 3, paint(p) { for (const s of [-1, 1]) { p.ball(14 + s * 8, 18, 2, 5, '#34406e'); p.ball(14 + s * 3.4, 27, 3, 1.8, '#ffb03a'); } p.ball(14, 16, 8.4, 11, '#3f4d84'); p.flat(14, 19, 5.6, 7.4, '#fbf8ff'); p.flat(11, 11, 3.4, 4, '#fbf8ff').flat(17, 11, 3.4, 4, '#fbf8ff'); face(p, 14, 9, 3); p.poly([[11, 13], [17, 13], [14, 17]], '#ffb03a'); p.ball(14, 20, 8, 1.8, '#e8455a', .3); } },
  { id: 'cub', name: 'Bear cub', lv: 3, look: { animal: 'bear', fur: '#a0694a' } },
  { id: 'pup', name: 'Wolf pup', lv: 3, look: { animal: 'wolf', fur: '#a8b0cc' } },
  { id: 'owl', name: 'City owl', lv: 4, paint(p) { for (const s of [-1, 1]) p.poly([[14 + s * 8, 9], [14 + s * 9, 1], [14 + s * 2, 6]], '#9a6a4a'); p.ball(14, 16, 9, 10.5, '#b07a54'); p.flat(14, 20, 5.5, 6, '#f0d8b0'); for (let i = 0; i < 6; i++) p.rect(10 + i % 3 * 3, 18 + (i > 2 ? 4 : 0), 2, 1, '#b07a54'); for (const s of [-1, 1]) { p.ball(14 + s * 9, 18, 2.4, 6, '#8a5a40'); p.flat(14 + s * 4, 10, 4, 4, '#fff6e0'); p.rect(13 + s * 4, 8, 3, 4, '#241628').dot(13 + s * 4, 8, '#fff'); p.rect(13 + s * 3, 26, 3, 2, '#ffb03a'); } p.poly([[12, 12], [16, 12], [14, 16]], '#ffb03a'); } },
  { id: 'hedgehog', name: 'Hedgehog', lv: 4, paint(p) { for (let i = 0; i < 13; i++) { const a = Math.PI * (.85 + i * .095), x = 12 + Math.cos(a) * 11, y = 19 + Math.sin(a) * 12; p.poly([[x, y], [12 + Math.cos(a - .2) * 7, 19 + Math.sin(a - .2) * 7], [12 + Math.cos(a + .2) * 7, 19 + Math.sin(a + .2) * 7]], '#7a5648'); } p.ball(12, 18, 9, 8, '#8f6a58'); p.ball(18, 20, 6.6, 5.4, '#f4dcc0'); p.rect(24, 19, 3, 3, '#3a2a3c').rect(19, 17, 2, 3, '#241628').dot(19, 17, '#fff').rect(21, 22, 2, 1, '#f0a0a0'); p.ball(9, 26, 2.4, 1.6, '#f4dcc0'); p.ball(17, 26, 2.4, 1.6, '#f4dcc0'); } },
  { id: 'fawn', name: 'Star fawn', lv: 5, look: { animal: 'deer', fur: '#c08a5a' } },
  { id: 'fox', name: 'Cloud fox', lv: 5, look: { animal: 'fox', fur: '#f0a0a8' } },
];
const petArt = id => { const o = find(PETS, id); return o.look ? mini(o.look) : art('pet' + o.id, 28, 30, o.paint, true); };
const bubble = r => art('bubble' + r, r * 2 + 2, r * 2 + 2, p => { const c = r + 1; for (let y = 0; y < c * 2; y++) for (let x = 0; x < c * 2; x++) { const d = Math.hypot(x + .5 - c, y + .5 - c); if (d < r) p.dot(x, y, d > r - 1.2 ? '#e8fbffdd' : d > r - 3 ? '#a8e4ff66' : '#a8e4ff22'); } p.rect(c - r * .55, c - r * .6, 4, 2, '#ffffff').rect(c - r * .7, c - r * .4, 2, 3, '#ffffff'); });

/* ───────── The raccoon gang ───────── */
// One raccoon at any size, so the same painter makes tiny helpers and giant bosses
function coon(p, x, y, s, o = {}) {
  const fur = o.fur || '#9298b4', dark = mix(fur, '#241c3c', .72), pale = mix(fur, '#fffaf0', .78), B = (a, b, c, d, col, l) => p.ball(x + a * s, y + b * s, c * s, d * s, col, l), R = (a, b, w, h, c) => p.rect(x + a * s, y + b * s, Math.max(1, w * s), Math.max(1, h * s), c);
  if (!o.noTail) for (let i = 0; i < 10; i++) B(8 + i * 1.3, 12 - i * 1.5 - (o.f ? 1 : 0), 4.2 - i * .12, 4, i % 4 > 1 ? dark : fur);
  if (!o.noLegs) { const st = o.run ? [3, -3][o.f || 0] : 0; B(-4 + st, 18, 3.4, 2.4, dark); B(4 - st, 18, 3.4, 2.4, dark); }
  B(0, 11, 8, 7.6, fur); p.flat(x - 1 * s, y + 12 * s, 4.6 * s, 5.4 * s, pale);
  const up = o.arms === 'up'; B(-8, up ? 3 : 9, 2.6, up ? 5 : 4, dark); B(8, up ? 3 : 9, 2.6, up ? 5 : 4, dark);
  if (o.scarf) { B(0, 5.6, 7.6, 2.6, o.scarf, .3); p.poly([[x - 5 * s, y + 6 * s], [x + 1 * s, y + 6 * s], [x - 3 * s, y + 12 * s]], ramp(o.scarf)[2]); }
  for (const k of [-1, 1]) { B(k * 9, -10, 4.4, 4.4, fur); p.flat(x + k * 9 * s, y - 9.6 * s, 2.4 * s, 2.4 * s, '#f0a8b4'); }
  for (const k of [-1, 1]) p.poly([[x + k * 9 * s, y - 3 * s], [x + k * 16.5 * s, y + 2 * s], [x + k * 9 * s, y + 6 * s]], pale);
  B(0, -2, 13, 10.4, fur);
  p.atop(() => {
    for (const k of [-1, 1]) { p.flat(x + (k * 7 - 1) * s, y - 3 * s, 7 * s, 5.6 * s, pale); p.flat(x + (k * 6.4 - 1) * s, y - .6 * s, 6 * s, 4.4 * s, dark); }
    p.poly([[x - 3 * s, y - 13 * s], [x + 1 * s, y - 13 * s], [x + .4 * s, y + 1 * s], [x - 2.4 * s, y + 1 * s]], dark);
  });
  B(-1, 4, 5, 3.6, pale, .9); R(-2.6, .8, 3.4, 2.4, '#241628'); R(-2, 1, 1, .8, '#c8c8e8');
  if (o.mood === 'dizzy') B(-1, 6, 1.5, 1.3, '#7a3f5c'); else if (o.mood === 'sorry') R(-2.6, 5.6, 3.4, 1, '#5a3a58'); else { R(-4, 5, 1.2, 1, '#5a3a58'); R(-3, 5.8, 4, 1, '#5a3a58'); R(1, 5, 1.2, 1, '#5a3a58'); }
  for (const k of [-1, 1]) {
    const ex = k * 5.6 - 1;
    if (o.mood === 'dizzy') { for (let i = -2; i <= 2; i++) { R(ex + i, -1 + i, 1.2, 1.2, '#ffffff'); R(ex - i, -1 + i, 1.2, 1.2, '#ffffff'); } }
    else if (o.mood === 'sorry') { R(ex - 2, -1, 4.6, 1.2, '#ffffff'); }
    else { R(ex - 1.8, -3, 4, 4.4, '#ffffff'); R(ex - 1.8, -1.8, 2.2, 3.2, '#241628'); if (o.mood === 'mad') p.poly([[x + (ex - k * 3) * s, y - 2.4 * s], [x + (ex + k * 3.4) * s, y - 5.6 * s], [x + (ex + k * 3.4) * s, y - 3.4 * s], [x + (ex - k * 3) * s, y - .6 * s]], dark); }
  }
}
const GANG = ['#e8455a', '#38c4bc', '#ffd24a', '#5fb8f5', '#ff5fc8', '#a974ff'];   // each neighborhood's gang color
// Raccoon helpers, each with their own silly flying machine. The raccoon is in the middle of the picture.
const foeArt = (k, lv, f) => art('foe' + [k, lv, f], 64, 68, p => {
  const c = GANG[lv], r = ramp(c), x = 32, y = 38;
  if (k === 'glide') { line(p, 23, 46, 32, 12, '#e8d8c0'); line(p, 41, 46, 32, 12, '#e8d8c0'); p.poly([[3, 20], [32, 5], [61, 20], [46, 17], [32, 15], [18, 17]], r[2]); p.poly([[3, 20], [32, 5], [32, 15], [18, 17]], r[3]); p.rect(38, 11, 6, 5, '#fff3d8').rect(40, 12, 2, 3, r[1]); }
  if (k === 'balloon') { p.ball(32, 11, 10, 10.5, c, .2); p.poly([[32, 20], [35, 24], [29, 24]], r[1]); line(p, 32, 24, 32, 30, '#fff3d8'); p.rect(26, 5, 3, 4, '#ffffffaa'); }
  if (k === 'jet') { p.rect(41, 35, 9, 15, r[2]).rect(41, 35, 3, 15, r[3]).rect(41, 39, 9, 4, '#fbf6ff').rect(43, 33, 5, 2, '#c9d2e6'); p.poly([[42, 50], [49, 50], [46 - f, 60 + f * 4]], '#ff9440'); p.poly([[44, 50], [47, 50], [45, 56]], '#ffe66d'); }
  if (k === 'sack') { line(p, 32, 14, 32, 26, '#e8d8c0', 2); const w = f ? 20 : 9; p.flat(32 - w / 2, 14, w / 2 + 1, 2, '#dfe8ff').flat(32 + w / 2, 14, w / 2 + 1, 2, '#dfe8ff'); p.ball(32, 14, 2, 2, '#ffd24a'); }
  coon(p, x, y, .8, { f, scarf: c, arms: k === 'glide' || k === 'balloon' ? 'up' : '' });
  if (k === 'sack') { p.ball(32, 26, 9, 4, c, .2); p.rect(23, 27, 18, 2, r[1]); }
  if (k === 'jet' || k === 'dive') { p.rect(21, 32, 22, 1, '#6b4438'); for (const s of [-1, 1]) { p.flat(31.5 + s * 5, 27, 4, 3, '#a8743f').flat(31.5 + s * 5, 27, 2.6, 2, '#aee8ff'); } }
  if (k === 'dive') { p.poly([[10, 44], [54, 42], [58, 50], [46, 60], [16, 60]], '#c8935a'); p.rect(11, 44, 44, 2, '#e8bc84').rect(18, 53, 26, 5, '#b07c48'); p.poly([[24, 50], [44, 50], [52, 60], [30, 60]], '#e0ac70'); p.rect(26, 47, 9, 5, c); stamp(p, 'paw', 28, 47, '#fff3d8'); p.poly([[54, 42], [61, 33], [61, 48]], '#c8935a'); if (f) p.rect(7, 40, 2, 18, '#dfe8ff'); else p.rect(7, 46, 2, 6, '#dfe8ff'); p.ball(9, 49, 2, 2, '#e8455a'); }
}, true);
// A bonked raccoon: dizzy while falling, then running away
const runArt = (lv, f, mood) => art('run' + [lv, f, mood], 44, 40, p => { p.g.translate(44, 0); p.g.scale(-1, 1); coon(p, 22, 16, .8, { f, run: true, mood, scarf: GANG[lv] }); p.g.setTransform(1, 0, 0, 1, 0, 0); }, true);
const droneArt = f => art('drone' + f, 34, 32, p => { p.flat(17 - (f ? 6 : 3), 4, f ? 7 : 4, 1.6, '#dfe8ff').flat(17 + (f ? 6 : 3), 4, f ? 7 : 4, 1.6, '#dfe8ff'); p.rect(16, 4, 2, 5, '#8f97b5'); for (const s of [-1, 1]) p.ball(17 + s * 9, 11, 4, 4, '#8f97b5'); p.ball(17, 18, 11, 9.5, '#aab4d0'); p.flat(17, 18, 7.6, 5.4, '#241c44'); p.rect(12, 16, 3, 4, '#ff5fc8').rect(19, 16, 3, 4, '#ff5fc8'); p.rect(14, 26, 2, 4, '#8f97b5').rect(19, 26, 2, 4, '#8f97b5'); }, true);
const fishArt = lv => art('fish' + lv, 30, 20, p => { const c = lv === 5 ? '#ffd8f0' : '#ff9a5a', r = ramp(c); p.poly([[19, 10], [28, 3], [28, 17]], r[1]); p.ball(13, 10, 10.5, 6.6, c); p.poly([[11, 5], [17, 0], [18, 5]], r[1]); p.rect(6, 7, 3, 4, '#ffffff').rect(6, 8, 2, 2, '#241628'); for (let i = 0; i < 3; i++) p.rect(12 + i * 3, 8, 1, 4, r[1]); }, true);
const cage = () => art('cage', 34, 36, p => { p.rect(16, 0, 2, 5, '#ffd24a'); p.ball(17, 7, 15, 5, '#c98a4a'); p.rect(2, 7, 30, 2, '#ffd24a').rect(2, 32, 30, 3, '#c98a4a'); for (let x = 2; x < 33; x += 7) p.rect(x, 8, 1, 25, '#ffe9a0'); }, true);

/* ───────── The big bosses ───────── */
const BOSSES = [
  { name: 'Bin Boss Raccoon', say: 'My snacks! My rules!', hp: 54, atk: ['lids', 'rain'], fur: '#8d93ad' },
  { name: 'Captain Raccoon', say: 'All aboard the snack ship!', hp: 80, atk: ['lanes', 'bubbles'], fur: '#a08a80' },
  { name: 'Ringmaster Raccoon', say: 'Welcome to my big show!', hp: 105, atk: ['bounce', 'charge'], fur: '#9a86b0' },
  { name: 'Snowball Raccoon', say: 'Snowball fight!', hp: 130, atk: ['snow', 'wall'], fur: '#a8b8d4' },
  { name: 'Gadget Raccoon', say: 'Smile for my big flashlight!', hp: 155, atk: ['beam', 'drones'], fur: '#8088a8' },
  { name: 'The Raccoon King', say: 'The moon is MY night light!', hp: 200, atk: ['spiral', 'charge', 'lids', 'moons'], fur: '#9c90b8' },
];
const bossArt = (i, mood, f = 0) => art('boss' + [i, mood, f], 128, 128, p => {
  const x = 64, y = 54, s = 1.75, fur = BOSSES[i].fur, up = mood === 'mad' ? 'up' : '', C = o => coon(p, x, y, s, { fur, mood, arms: up, ...o });
  if (i === 0) {
    for (const k of [-1, 1]) { p.rect(x + k * 36 - 1, 78, 3, 14, '#6a7090'); p.flat(x + k * 36, 77, f ? 14 : 6, 2, '#dfe8ff'); }
    C({ noLegs: true }); p.poly([[32, 74], [96, 74], [90, 120], [38, 120]], '#7c86a8'); for (let k = 0; k < 6; k++) p.rect(39 + k * 9, 80, 3, 38, k < 2 ? '#aab4d0' : '#5a6284'); p.rect(29, 72, 70, 6, '#aab4d0').rect(29, 77, 70, 2, '#5a6284'); p.rect(56, 90, 16, 14, '#e8455a'); stamp(p, 'paw', 61, 94, '#fff'); p.poly([[84, 74], [96, 66], [104, 82], [94, 92]], '#ffe07a'); p.rect(90, 78, 4, 3, '#ff9440');
    p.ball(x, 32, 24, 6, '#aab4d0', .3); p.flat(x, 31, 18, 3, '#c9d2e6'); p.rect(x - 5, 23, 10, 3, '#5a6284').rect(x - 5, 23, 2, 6, '#5a6284').rect(x + 3, 23, 2, 6, '#5a6284');
  }
  if (i === 1) {
    line(p, 100, 20, 100, 84, '#8a5a3c', 3); p.poly([[103, 22], [124, 34], [103, 46]], '#38c4bc'); p.poly([[97, 24], [74, 66], [97, 66]], '#fff3d8'); C({ noLegs: true, noTail: true, scarf: '#38c4bc' });
    p.poly([[10, 78], [118, 78], [102, 114], [30, 114]], '#a8623c'); p.rect(10, 78, 108, 5, '#d9935a'); for (let k = 0; k < 2; k++) p.rect(20 + k * 5, 91 + k * 11, 88 - k * 14, 2, '#7a4430'); for (let k = 0; k < 4; k++) p.ball(38 + k * 17, 96, 4, 4, '#ffd24a'); p.rect(30, 113, 72, 3, '#7a4430'); for (const q of [36, 92]) p.flat(q, 119, f ? 12 : 6, 2, '#dfe8ff').rect(q - 1, 114, 3, 5, '#6a7090');
    p.poly([[34, 36], [44, 16], [64, 10], [84, 16], [94, 36], [64, 28]], '#2c3a6a'); p.poly([[34, 36], [64, 28], [94, 36], [64, 32]], '#ffd24a'); stamp(p, 'fish', 61, 18, '#ffffff');
  }
  if (i === 2) {
    p.ball(x, 98, 25, 25, '#fbf6ff', .2); p.atop(() => { }); const q = f ? 4 : 0; for (const k of [-1, 1]) p.poly([[x + k * 6 + q, 74], [x + k * 18 + q, 80], [x + k * 20 + q, 114], [x + k * 7 + q, 121]], '#e8455a'); p.flat(x, 98, 7, 7, '#ffd24a'); stamp(p, 'star', x - 3, 95, '#ff7a3a');
    C({}); p.poly([[x - 4, 65], [x - 16, 60], [x - 16, 72]], '#e8455a'); p.poly([[x, 65], [x + 12, 60], [x + 12, 72]], '#e8455a'); p.rect(x - 5, 63, 6, 5, '#ffd24a');
    p.flat(x, 34, 24, 4, '#3a2050'); p.rect(x - 14, 8, 28, 26, '#5a3078').rect(x - 14, 8, 5, 26, '#7a4aa0').rect(x - 14, 26, 28, 5, '#ffd24a'); p.flat(x, 8, 14, 3, '#7a4aa0');
  }
  if (i === 3) {
    p.poly([[96, 84], [122, 78], [122, 104], [96, 100]], '#e8455a'); p.poly([[118, 84], [127, 90 + f * 2], [118, 98]], '#ffb03a'); C({ noLegs: true, scarf: '#e8455a' });
    p.rect(20, 88, 84, 8, '#c98a4a').rect(20, 88, 84, 2, '#e8b078'); for (const q of [34, 62, 90]) p.rect(q, 96, 4, 14, '#8a5a3c'); p.rect(18, 110, 88, 4, '#e8455a'); for (let k = 0; k < 10; k++) p.rect(17 - Math.sin(k / 9 * 3) * 8, 110 - k * 2.4, 4, 4, '#e8455a'); p.ball(92, 80, 8, 7, '#fbfdff', .6); p.ball(80, 82, 7, 6, '#fbfdff', .6); p.ball(86, 72, 6, 6, '#fbfdff', .6);
    p.ball(x, 27, 21, 13, '#4664e0'); p.atop(() => { }); p.rect(x - 22, 30, 44, 8, '#fbf6ff'); for (let k = 0; k < 11; k++) p.rect(x - 21 + k * 4, 31, 1, 6, '#c8d4f0'); p.ball(x, 12, 7, 7, '#fbf6ff', .5);
  }
  if (i === 4) {
    C({ noLegs: true, noTail: true, scarf: '#ff5fc8' }); p.ball(x, 94, 56, 16, '#8a94c0'); p.flat(x, 88, 46, 8, '#5a6298'); p.flat(x - 2, 85, 26, 5, fur); for (let k = 0; k < 7; k++) p.ball(20 + k * 14.6, 97 + Math.sin(k / 6 * Math.PI) * 6, 3.4, 3.4, (k + f) % 2 ? '#ff5fc8' : '#5ff0ff', .5); p.ball(x, 111, 14, 7, '#5a6298'); p.flat(x, 115, 9, 4, '#5ff0ff'); p.ball(14, 84, 9, 9, '#ffe66d', .5); p.rect(14, 77, 12, 14, '#5a6298'); p.flat(8, 84, 3, 7, '#fffbe0');
    p.rect(x - 24, 38, 48, 3, '#3a3050'); for (const k of [-1, 1]) p.ball(x - 2 + k * 11, 36, 9, 8, '#ffb03a').flat(x - 2 + k * 11, 36, 6, 5, '#5ff0ff').rect(x - 5 + k * 11, 33, 3, 2, '#ffffff'); line(p, x, 24, x, 12, '#8f97b5', 2); p.ball(x + 1, 10, 4, 4, f ? '#ff5fc8' : '#5ff0ff', .4);
  }
  if (i === 5) {
    p.ball(x, 52, 47, 47, '#ffe9a8', .7); for (const [a, b, q] of [[-34, -14, 6], [32, 6, 7], [26, -28, 5], [-30, 24, 5]]) p.flat(x + a, 52 + b, q, q * .9, '#efd08a');
    p.poly([[x - 16, 60], [x + 16, 60], [x + 40, 112], [x - 40, 112]], '#c83a6a'); p.poly([[x - 16, 60], [x - 6, 60], [x - 20, 112], [x - 40, 112]], '#e8557f'); C({ noLegs: true, noTail: true }); p.ball(x, 64, 16, 5, '#fbf6ff', .5); [-10, 0, 10].forEach(k => p.rect(x + k, 63, 2, 3, '#3a3050'));
    for (const [a, b, q] of [[-38, 108, 14], [-18, 104, 18], [6, 106, 19], [28, 105, 17], [44, 110, 12]]) p.flat(x + a, b, q, q * .8, '#d8ccf4'); for (const [a, b, q] of [[-38, 105, 12], [-18, 100, 16], [6, 102, 17], [28, 101, 15], [44, 107, 10]]) p.flat(x + a - 1, b, q, q * .75, '#ffffff');
    p.poly([[x - 21, 34], [x - 24, 12], [x - 12, 22], [x, 6], [x + 12, 22], [x + 24, 12], [x + 21, 34]], '#ffd24a'); p.rect(x - 21, 28, 42, 6, '#f0a830').rect(x - 21, 28, 42, 2, '#ffe9a0'); p.ball(x, 28, 4, 4, '#e8455a', .4); p.ball(x - 13, 29, 3, 3, '#5fb8f5', .4); p.ball(x + 13, 29, 3, 3, '#5fb8f5', .4);
  }
}, true);

/* ───────── Things that fly through the air ───────── */
const SHOTS = {
  core: [18, p => { p.flat(9, 4, 5, 3, '#e8455a').flat(9, 14, 5, 3, '#e8455a'); p.rect(7, 4, 4, 10, '#fff3c8').rect(8, 8, 2, 3, '#6b4438').rect(9, 0, 1, 3, '#6b4438'); }],
  lid: [28, p => { p.ball(14, 14, 11.5, 11.5, '#aab4d0', .2); p.flat(14, 14, 8, 8, '#8a94b4').flat(14, 14, 7, 7, '#c9d2e6'); p.rect(10, 12, 8, 4, '#5a6284').rect(11, 13, 6, 2, '#aab4d0'); }],
  bag: [30, p => { p.ball(15, 18, 10, 9.5, '#5a5078'); p.poly([[11, 9], [19, 9], [22, 3], [15, 6], [8, 3]], '#7a70a0'); p.rect(10, 8, 10, 2, '#ffd24a'); p.rect(9, 14, 3, 5, '#a098c8'); }],
  bubble: [36, p => { p.g.drawImage(bubble(16), 1, 1); p.poly([[10, 13], [18, 18], [10, 23]], '#ff9a5a'); p.ball(20, 18, 6, 4.5, '#ff9a5a'); p.rect(22, 16, 2, 2, '#241628'); }],
  ball: [26, p => { p.ball(13, 13, 11, 11, '#5fb8f5', .2); p.atop(() => p.poly([[8, 0], [15, 0], [20, 26], [11, 26]], '#ffd24a')); p.flat(13, 13, 3.6, 3.6, '#fff'); }],
  snowball: [36, p => { p.ball(18, 18, 15.5, 15.5, '#eaf4ff', .4); p.flat(12, 12, 3, 2, '#fff'); p.flat(22, 23, 2, 1.5, '#b8cce8'); p.flat(13, 24, 2, 1.5, '#b8cce8'); }],
  flake: [18, p => { p.ball(9, 9, 7, 7, '#cfeaff', .5); p.g.translate(2, 2); p.g.scale(1.4, 1.4); stamp(p, 'flake', 2.6, 2.6, '#4a8ad8'); p.g.setTransform(1, 0, 0, 1, 0, 0); }],
  icicle: [26, p => { p.poly([[1, 13], [22, 6], [25, 13], [22, 20]], '#8fd4ff'); p.poly([[1, 13], [22, 6], [23, 11]], '#e8faff'); }],
  spark: [12, p => { p.ball(6, 6, 4.4, 4.4, '#ff9ae0', .5); p.flat(6, 6, 2, 2, '#fff'); }],
  crown: [22, p => { p.poly([[2, 18], [1, 5], [7, 10], [11, 2], [15, 10], [21, 5], [20, 18]], '#ffd24a'); p.rect(3, 14, 17, 4, '#f0a830'); p.ball(11, 15, 2, 2, '#e8455a', .4); }],
  moon: [30, p => { p.ball(15, 15, 12.5, 12.5, '#ffe9a8', .6); p.flat(11, 11, 2.6, 2.2, '#efd08a').flat(19, 18, 3, 2.6, '#efd08a').flat(12, 20, 1.6, 1.4, '#efd08a'); }],
};
const shotArt = k => art('shot' + k, SHOTS[k][0], SHOTS[k][0], SHOTS[k][1], true);
const starArt = (big, f) => art('throw' + big + f, big ? 18 : 14, big ? 18 : 14, p => { const c = big ? 9 : 7, pts = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + f * .31, r = i % 2 ? c * .4 : c * .86; pts.push([c + Math.cos(a) * r, c + Math.sin(a) * r]); } p.poly(pts, '#ffe66d'); p.flat(c, c, 2, 2, '#fffbe6'); }, true);

/* ───────── New icons ───────── */
ICONS.speed = p => { p.poly([[13, 1], [5, 11], [10, 11], [7, 19], [18, 8], [12, 8]], '#ffd84f'); p.rect(1, 6, 5, 1, '#fff').rect(0, 10, 4, 1, '#fff').rect(1, 14, 5, 1, '#fff'); };
ICONS.shield = p => { p.poly([[10, 1], [18, 4], [17, 12], [10, 19], [3, 12], [2, 4]], '#5fb8f5'); p.poly([[10, 1], [10, 19], [3, 12], [2, 4]], '#9fdcff'); stamp(p, 'paw', 8, 7, '#fff'); };
ICONS.meow = p => { p.ball(6, 11, 4.6, 4.6, '#f0a050'); p.poly([[2, 8], [3, 3], [6, 7]], '#f0a050').poly([[7, 7], [10, 3], [10, 8]], '#f0a050'); p.rect(4, 10, 1, 2, '#241628').rect(7, 10, 1, 2, '#241628').rect(5, 13, 3, 2, '#c8405a'); for (const [x, h] of [[12, 5], [15, 9], [18, 13]]) p.rect(x, 11 - h / 2, 2, h, '#ff9ae0'); };
ICONS.storm = p => { p.ball(10, 10, 3, 3, '#ffe66d', .6); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; p.rect(9 + Math.cos(a) * 7.5, 9 + Math.sin(a) * 7.5, 3, 3, i % 2 ? '#ffd24a' : '#fff6c8'); } };
ICONS.buddies = p => { for (const [x, y, c] of [[6, 7, '#5fb0f0'], [13, 13, '#ff8fb8']]) { p.ball(x, y, 4.6, 4.2, c); p.rect(x + 4, y, 3, 2, '#ffb03a').rect(x + 1, y - 2, 2, 2, '#241628').rect(x - 6, y, 3, 2, ramp(c)[1]); } };
ICONS.cape = p => { p.poly([[7, 2], [14, 2], [19, 18], [2, 18]], '#e8455a'); p.poly([[7, 2], [10, 2], [8, 18], [2, 18]], '#ff7a8a'); p.rect(6, 2, 9, 3, '#ffd24a'); stamp(p, 'star', 8, 9, '#ffe66d'); };
ICONS.magnet = p => { p.ball(10, 9, 8, 8, '#e8455a'); p.rect(2, 9, 6, 6, '#e8455a').rect(13, 9, 6, 6, '#e8455a').rect(2, 14, 6, 4, '#dfe8ff').rect(13, 14, 6, 4, '#dfe8ff'); p.g.clearRect(8, 7, 5, 13); };
ICONS.snack = p => { p.ball(11, 10, 7, 4.6, '#c98a4a', .3); p.poly([[6, 10], [0, 5], [1, 15]], '#c98a4a'); p.rect(14, 8, 2, 2, '#4a2a20').rect(9, 7, 1, 5, '#8a5a34'); };
ICONS.medal = p => { p.rect(5, 1, 4, 8, '#e8455a').rect(12, 1, 4, 8, '#5fb8f5'); p.ball(10.5, 13, 6, 6, '#ffd24a', .2); stamp(p, 'paw', 8, 11, '#b87a20'); };
