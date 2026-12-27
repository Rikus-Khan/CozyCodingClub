'use strict';
/* Space Mail, part 2: the pictures. Planets, black holes, rockets, stamps and everyone who gets mail. */

/* ───────── Backgrounds, one for each part of the map ───────── */
const WORLDS = [
  { n: 'Cozy Corner', sky: ['#17113f', '#2f2468', '#5b3a86'], fog: '#b07ae0', c: '#ffb0d4' },
  { n: 'Moon Meadow', sky: ['#0d1a42', '#1d3f74', '#3f7a98'], fog: '#7fd8e8', c: '#9fe8ff' },
  { n: 'Swirly Deep', sky: ['#0d0826', '#2a1052', '#5a1f6e'], fog: '#e07ad8', c: '#d8a0ff' },
  { n: 'Tumble Belt', sky: ['#1c1030', '#4a2146', '#8a4348'], fog: '#ffb07a', c: '#ffc08a' },
  { n: 'Far Far Post', sky: ['#071a2c', '#0e4050', '#217a6c'], fog: '#8affc0', c: '#9affc8' },
];
const spaceArt = w => art('space' + w, W, H, (p, r) => {
  const o = WORLDS[w]; for (let i = 0; i < w * 5; i++) r(); sky(p, o.sky);
  // soft clouds made of dots, so they look like glowing dust
  for (let i = 0; i < 7; i++) { const x = r() * W, y = r() * H, R = 34 + r() * 60; for (let k = 0; k < R * 9; k++) { const a = r() * TAU, d = Math.sqrt(r()) * r() * R * 1.5; p.rect(x + Math.cos(a) * d * 1.6, y + Math.sin(a) * d * .7, 2, 1, o.fog + (r() < .5 ? '1c' : '2c')); } }
  stars(p, r, 130, H);
  for (let i = 0; i < 3; i++) { const x = 30 + r() * (W - 60), y = 40 + r() * (H - 80); for (let k = 0; k < 26; k++) { const a = k * .42, d = k * .34; p.dot(x + Math.cos(a) * d, y + Math.sin(a) * d * .5, k < 8 ? '#fff6d0' : o.fog); } }
});

/* ───────── Planets ───────── */
const LOOKS = { peach: '#ff9f7a', ocean: '#4fa8e8', stripe: '#e8a85a', berry: '#a878e8', leaf: '#6fc46a', cheese: '#ffd050', yarn: '#f07a9c', cookie: '#d09a5c', ice: '#a8e4f4', melon: '#5fc070', donut: '#e8b070', cake: '#fff0d8' };
const planetArt = (look, r) => art('planet' + look + r, r * 2 + 28, r * 2 + 10, (p, q) => {
  const c = LOOKS[look], m = r + 14, n = r + 5, k = ramp(c), band = (y, h, col) => p.rect(m - r, n + y * r, r * 2, Math.max(1, h * r), col), spots = (list, col) => list.forEach(([x, y, s]) => p.flat(m + x * r, n + y * r, Math.max(1, s * r), Math.max(1, s * r * .85), col));
  p.ball(m, n, r, r, c, .15);
  p.atop(() => {
    if (look === 'peach') { spots([[-.4, -.3, .24], [.35, .1, .3], [-.15, .5, .18], [.3, -.6, .13], [-.7, .25, .12]], k[1]); spots([[-.37, -.24, .17], [.38, .16, .22], [-.12, .54, .12]], mix(c, '#ffd0b0', .4)); }
    if (look === 'ocean') { spots([[-.4, -.35, .36], [-.1, -.2, .26], [.5, .3, .34], [.25, .5, .24], [-.55, .5, .2]], '#7fcf7a'); spots([[-.45, -.42, .2], [.5, .24, .18]], '#a4e28f'); spots([[.2, -.6, .16], [.42, -.55, .12], [-.35, .15, .16], [-.12, .2, .12]], '#ffffff'); }
    if (look === 'stripe') { band(-.62, .16, k[3]); band(-.3, .2, '#c8744a'); band(.06, .14, '#ffe2a8'); band(.38, .2, '#c8744a'); band(.72, .12, k[3]); p.flat(m + r * .3, n + r * .48, r * .24, r * .13, '#ff9a6b'); }
    if (look === 'berry') { spots([[-.5, -.1, .2], [.1, -.5, .22], [.5, .1, .17], [0, .35, .26], [-.35, .65, .13], [.6, -.45, .1]], '#c9a4ff'); spots([[0, .35, .13], [.1, -.5, .1]], '#ecd8ff'); }
    if (look === 'leaf') { spots([[-.4, -.2, .3], [.4, .3, .35], [.1, -.6, .22]], '#8fdc7a'); for (let i = 0; i < 14; i++) p.dot(m + (q() - .5) * r * 1.7, n + (q() - .5) * r * 1.7, ['#fff6a0', '#ffb0d4', '#fff'][i % 3]); }
    if (look === 'cheese') { spots([[-.4, -.35, .22], [.4, -.1, .28], [-.2, .4, .26], [.45, .6, .14], [.15, -.7, .12], [-.75, .1, .12]], '#d99a28'); spots([[-.36, -.3, .15], [.44, -.05, .2], [-.16, .45, .18]], '#b87a20'); }
    if (look === 'yarn') { for (let i = -5; i < 6; i++) for (let x = -r; x < r; x++) p.dot(m + x, n + i * r * .28 + Math.sin(x / r * 2 + 1) * r * .3, k[1]); for (let i = -3; i < 4; i++) for (let y = -r * .3; y < r; y++) p.dot(m + i * r * .22 + y * .5, n + y, k[4]); }
    if (look === 'cookie') spots([[-.45, -.3, .16], [.1, -.5, .14], [.5, -.05, .17], [-.1, .1, .16], [-.55, .4, .13], [.25, .55, .17], [-.15, -.75, .1]], '#6b4030');
    if (look === 'ice') { p.flat(m, n - r * .5, r, r * .5, '#ffffff'); for (let i = -3; i < 4; i++) p.rect(m + i * r * .27 - 1, n - r * .4, Math.max(2, r * .16), r * (.3 + ((i * 7 + 21) % 3) * .16), '#ffffff'); spots([[.3, .5, .13], [-.4, .45, .1]], '#dff8ff'); }
    if (look === 'melon') for (let i = -2; i < 3; i++) for (let y = -r; y < r; y++) { const w = Math.sqrt(1 - (y / r) ** 2); p.rect(m + i * r * .45 * w + Math.sin(y * .9) - 1, n + y, Math.max(1, 3 * w), 1, '#2f8a50'); }
    if (look === 'donut') { p.ball(m, n - r * .1, r * .88, r * .8, '#ff8fc4', .5); for (let i = 0; i < 18; i++) { const a = i * 2.4, d = r * (.45 + (i % 3) * .14); p.rect(m + Math.cos(a) * d, n - r * .1 + Math.sin(a) * d * .85, 2, 1, ['#fff', '#ffe66d', '#7fe0ff', '#a8ff9a'][i % 4]); } p.flat(m, n - r * .1, r * .27, r * .24, '#5a2a5c'); }
    if (look === 'cake') { band(-1, .75, '#ff9ec8'); for (let i = -3; i < 4; i++) p.rect(m + i * r * .28 - 2, n - r * .3, Math.max(2, r * .18), r * (.16 + (i & 1) * .2), '#ff9ec8'); band(.32, .12, '#ff7aa8'); spots([[-.5, -.6, .08], [0, -.75, .08], [.45, -.55, .08], [-.2, -.45, .07], [.2, -.4, .07]], '#fff'); }
    // shadow side, so every planet looks round
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * .55 + y > r * .62 && (x * .55 + y > r * .85 || (x + y) & 1)) p.dot(m + x, n + y, '#1c123655');
  });
  p.outline();
  if (look === 'stripe') for (let x = -r - 11; x <= r + 11; x++) { const e = r + 11, y = Math.sqrt(1 - (x / e) ** 2) * r * .3, slope = x * -.12; p.rect(m + x, n + y + slope, 1, 2, '#ffe9b0'); p.rect(m + x, n + y + slope + 2, 1, 1, '#b8743a'); if (Math.abs(x) > r - 1) p.rect(m + x, n - y + slope, 1, 2, '#d8b070'); }
});
const moonArt = () => art('moonlet', 22, 22, p => { p.ball(11, 11, 8, 8, '#d8d8ee', .4); [[8, 8, 2.2], [14, 12, 2.6], [9, 14, 1.6], [13, 6, 1.3]].forEach(([x, y, s]) => p.flat(x, y, s, s * .9, '#a8a8cc')); }, true);
const rockArt = () => art('rock', 26, 26, p => {
  p.ball(13, 13, 9.4, 8.6, '#a8806c'); p.ball(7, 10, 4.5, 4.5, '#a8806c', .3); p.ball(18, 17, 4.6, 4, '#a8806c', -.3); p.flat(17, 8, 2, 1.6, '#7c5850'); p.flat(8, 18, 1.8, 1.4, '#7c5850');
  p.rect(8, 11, 4, 1, '#3a2438').rect(14, 11, 4, 1, '#3a2438').rect(9, 12, 2, 3, '#3a2438').rect(15, 12, 2, 3, '#3a2438').dot(9, 12, '#fff').dot(15, 12, '#fff').rect(12, 17, 3, 1, '#3a2438').rect(7, 16, 2, 1, '#e88a8a').rect(18, 16, 2, 1, '#e88a8a');
}, true);
// The black hole is only sleepy, never scary
const holeArt = f => art('hole' + f, 64, 64, p => {
  for (let arm = 0; arm < 4; arm++) for (let i = 0; i < 46; i++) { const a = arm * TAU / 4 + i * .085 + f * TAU / 32, d = 11 + i * .42; p.rect(32 + Math.cos(a) * d, 32 + Math.sin(a) * d, i < 28 ? 2 : 1, i < 28 ? 2 : 1, i < 10 ? '#fff0c0' : i < 22 ? '#ffb07a' : i < 34 ? '#e070c8' : '#8a5ae0'); }
  p.flat(32, 32, 12, 12, '#ffd9a0'); p.flat(32, 32, 11, 11, '#0c0618'); p.flat(30, 29, 6, 5, '#1f1238');
  p.rect(26, 31, 4, 1, '#cbb0ff').rect(25, 30, 1, 1, '#cbb0ff').rect(30, 30, 1, 1, '#cbb0ff').rect(34, 31, 4, 1, '#cbb0ff').rect(33, 30, 1, 1, '#cbb0ff').rect(38, 30, 1, 1, '#cbb0ff').rect(31, 35, 2, 2, '#cbb0ff');
});
// The soft circle that shows how far a pull reaches
const pullArt = (R, c) => art('pull' + R + c, R * 2 + 2, R * 2 + 2, p => {
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R; if (d > 1) continue; const a = d > .97 ? 60 : Math.round((1 - d) * 62) + ((x + y) & 1 ? 9 : 0); p.dot(R + 1 + x, R + 1 + y, c + a.toString(16).padStart(2, '0')); }
});

/* ───────── The post office and the flag ───────── */
const postArt = () => art('post', 74, 46, p => {
  p.ball(37, 34, 34, 11, '#8f7fc8', .3); p.atop(() => { p.flat(18, 36, 5, 2, '#6f60a8'); p.flat(56, 38, 6, 2, '#6f60a8'); p.flat(37, 41, 4, 1.4, '#6f60a8'); });
  p.rect(4, 10, 22, 17, '#fff0dc').rect(4, 24, 22, 3, '#d8b8a8').poly([[1, 11], [15, 1], [29, 11]], '#e85f72'); p.rect(1, 10, 28, 2, '#b83f58'); p.rect(18, 16, 6, 11, '#7a4a6a').rect(6, 15, 9, 7, '#ffe28a').rect(10, 15, 1, 7, '#a87350').rect(6, 18, 9, 1, '#a87350');
  p.rect(57, 14, 12, 9, '#4f8fe0').rect(57, 13, 12, 2, '#8fc0ff').rect(59, 17, 8, 1, '#1c2a5c').rect(62, 23, 2, 6, '#8a6a9c').rect(68, 9, 2, 6, '#ff6f6f').rect(69, 9, 4, 3, '#ff6f6f');
}, true);
const flagArt = f => art('flag' + f, 20, 22, p => { p.rect(3, 2, 2, 19, '#e8e0ff'); p.poly([[5, 3], [17, 4 + f], [17, 12 + f], [5, 12]], '#ff6f96'); p.rect(8, 5 + f * .5, 7, 5, '#fff6e6').rect(9, 6 + f * .5, 2, 1, '#c03a60').rect(12, 6 + f * .5, 2, 1, '#c03a60').rect(10, 7 + f * .5, 3, 1, '#c03a60'); }, true);

/* ───────── Rockets, painted pointing to the right ───────── */
const ROCKETS = [
  { id: 'red', n: 'Red Rocket', t: 'The trusty old mail rocket', cost: 0, b: '#f4ecf8', a: '#f0505f' },
  { id: 'mint', n: 'Minty Mail', t: 'Smells like toothpaste', cost: 40, b: '#d8fff0', a: '#38c0a0' },
  { id: 'bee', n: 'Bumble Post', t: 'Buzzes when it is happy', cost: 80, b: '#ffd23c', a: '#4a3450' },
  { id: 'berry', n: 'Berry Express', t: 'Fresh, sweet and speedy', cost: 130, b: '#f0506e', a: '#5fc060' },
  { id: 'cat', n: 'Cat Rocket', t: 'Always lands on its feet', cost: 190, b: '#f0a860', a: '#c8703c' },
  { id: 'wolf', n: 'Wolf Rocket', t: 'Howls on every launch', cost: 260, b: '#a8b4d8', a: '#5f6a98' },
  { id: 'gold', n: 'Golden Comet', t: 'The fanciest mail in space', cost: 400, b: '#ffe070', a: '#e08a2c' },
];
const rocketArt = id => art('rocket' + id, 30, 24, p => {
  const o = ROCKETS.find(r => r.id === id) || ROCKETS[0], a = ramp(o.a);
  p.poly([[9, 8], [3, 1], [13, 5]], a[3]); p.poly([[9, 15], [3, 22], [13, 18]], a[1]); p.rect(3, 9, 4, 6, '#8f86b0').rect(3, 9, 4, 2, '#c8c0e0');
  p.ball(15, 12, 10, 6.4, o.b, .5);
  p.atop(() => {
    if (id === 'bee') for (const x of [8, 13]) p.rect(x, 4, 3, 16, o.a); else if (id === 'berry') { for (const [x, y] of [[9, 9], [12, 15], [14, 8], [21, 14], [10, 13], [20, 9]]) p.dot(x, y, '#ffe9a0'); p.rect(4, 4, 4, 16, a[2]); } else if (id === 'cat') for (const x of [8, 12]) p.rect(x, 4, 2, 5, a[2]); else p.rect(20, 3, 8, 18, a[2]).rect(20, 3, 8, 6, a[3]);
    if (id === 'wolf') p.rect(4, 13, 16, 8, '#e8eefc'); if (id === 'gold') p.rect(9, 5, 2, 14, '#fff8d0');
  });
  if (id === 'cat' || id === 'wolf') { p.poly([[15, 7], [17, 0], [21, 7]], a[2]); p.rect(17, 4, 2, 3, '#ffb0c0'); p.rect(22, 9, 2, 3, '#2a1a30').dot(22, 9, '#fff').rect(24, 13, 2, 1, id === 'cat' ? '#ea7a90' : '#3a2a3c'); }
  p.flat(16, 12, 3.6, 3.4, '#4a3a6c'); p.flat(16, 12, 2.6, 2.5, '#8fe0ff'); p.rect(15, 10, 2, 1, '#ffffff');
}, true);

/* ───────── Trails the rocket can leave behind ───────── */
const TRAILS = [
  { id: 'puff', n: 'Puffs', t: 'Little white clouds', cost: 0, c: ['#ffffff', '#d8d0ff'] }, { id: 'star', n: 'Star dust', t: 'Twinkle all the way', cost: 30, c: ['#ffe66d', '#fff8d0'] },
  { id: 'heart', n: 'Hearts', t: 'Sent with love', cost: 60, c: ['#ff7fa8', '#ffb0cc'] }, { id: 'bubble', n: 'Bubbles', t: 'Pop, pop, pop', cost: 100, c: ['#8fe8ff', '#d8f8ff'] },
  { id: 'paw', n: 'Paw prints', t: 'Someone walked on the sky', cost: 150, c: ['#ffc08a', '#ffe0c0'] }, { id: 'rainbow', n: 'Rainbow', t: 'Every color at once', cost: 220, c: ['#ff7a8a', '#ffb85a', '#ffee6d', '#7fe88a', '#7fc8ff', '#c890ff'] },
];
const TRAIL_DOTS = { puff: ['.##.', '####', '####', '.##.'], star: ['..#..', '.###.', '#####', '.###.', '..#..'], heart: ['.#.#.', '#####', '#####', '.###.', '..#..'], bubble: ['.###.', '#...#', '#.#.#', '#...#', '.###.'], paw: ['#.#.#', '#.#.#', '.....', '.###.', '.###.'], rainbow: ['####', '####', '####', '####'] };
const trailArt = (id, n) => art('trail' + id + n, 7, 7, p => { const o = TRAILS.find(t => t.id === id) || TRAILS[0], m = TRAIL_DOTS[o.id]; m.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') p.dot(x + 1, y + 1, o.c[n % o.c.length]); })); });

/* ───────── Everyone who gets mail ─────────
   Each one is painted in an 18 by 20 box, and s makes the same picture bigger for letters. */
const friendArt = (kind, color, s = 1) => art('friend' + kind + color + s, 24 * s, 24 * s, p => {
  const c = color, r = ramp(c), pale = mix(c, '#fff8ec', .7), B = (x, y, a, b, col = c, l = .2) => p.ball(x * s, y * s, a * s, b * s, col, l), F = (x, y, a, b, col) => p.flat(x * s, y * s, a * s, b * s, col), R = (x, y, w, h, col) => p.rect(x * s, y * s, w * s, h * s, col), P = (pts, col) => p.poly(pts.map(([x, y]) => [x * s, y * s]), col);
  const eyes = (y = 12, gap = 3, x = 12) => { for (const e of [-1, 1]) { R(x + e * gap - 1, y, 2, 3, '#241628'); R(x + e * gap - 1, y, 1, 1, '#ffffff'); R(x + e * (gap + 2.5) - 1, y + 3, 2, 1, '#ff8fa8'); } R(x - 1, y + 3, 2, 1, '#5a3048'); };
  const ear = (dx, h, w, inner) => { for (const e of [-1, 1]) { P([[12 + e * dx - w, 10], [12 + e * (dx + 1), 10 - h], [12 + e * dx + w, 10]], r[2]); if (inner) P([[12 + e * dx - w * .4, 10], [12 + e * (dx + .7), 12 - h], [12 + e * dx + w * .5, 10]], inner); } };
  if (kind === 'snail') { B(11, 19, 9, 3, pale); B(8.5, 12.5, 7, 7, c); for (let i = 0; i < 40 * s; i++) { const a = i / s * .32, d = i / s * .13; p.rect((8.5 + Math.cos(a) * d) * s, (12.5 + Math.sin(a) * d) * s, Math.max(1, s * .8), Math.max(1, s * .8), r[0]); } B(18.5, 15, 3.4, 4, pale); R(16.5, 6, 1, 6, pale); R(20, 6, 1, 6, pale); F(16.5, 5.5, 1.8, 1.8, '#fff'); F(20.7, 5.5, 1.8, 1.8, '#fff'); R(16.5, 5, 1, 2, '#241628'); R(20.5, 5, 1, 2, '#241628'); R(19, 17, 2, 1, '#5a3048'); }
  else if (kind === 'octo') { for (let i = 0; i < 5; i++) B(4 + i * 4, 19, 2.3, 3, c, i % 2 ? .4 : 0); B(12, 11.5, 9, 8, c); F(8, 6, 1.4, 1, pale); F(15, 5.6, 1, .8, pale); eyes(11, 4); }
  else if (kind === 'whale') { P([[2, 9], [0, 4], [5, 7], [8, 4], [7, 12]], r[2]); B(13, 15, 10, 7, c); p.atop(() => F(15, 20, 9, 4, '#f4fbff')); R(14, 3, 1, 5, '#bfeaff'); R(11, 2, 3, 1, '#bfeaff'); R(15, 2, 3, 1, '#bfeaff'); R(17, 13, 2, 3, '#241628'); R(17, 13, 1, 1, '#fff'); R(19, 17, 3, 1, '#ff8fa8'); }
  else if (kind === 'robot') { R(11, 2, 2, 4, '#c8c0e0'); B(12, 2.4, 1.8, 1.8, '#ff7f7f'); R(4, 6, 16, 11, r[2]); R(4, 6, 16, 2, r[4]); R(4, 15, 16, 2, r[1]); R(6, 9, 12, 5, '#2a2048'); R(8, 10, 2, 3, '#8fffd0'); R(14, 10, 2, 3, '#8fffd0'); R(7, 17, 10, 5, r[1]); R(9, 18, 6, 2, r[3]); R(2, 10, 2, 4, '#c8c0e0'); R(20, 10, 2, 4, '#c8c0e0'); }
  else if (kind === 'ghost') { B(12, 11, 8, 9, c, .6); R(4, 11, 16, 8, r[3]); for (let i = 0; i < 4; i++) B(6 + i * 4, 19, 2, 2.4, c, .4); for (const e of [-1, 1]) { R(12 + e * 3.5 - 1.5, 11, 3, 1, '#4a3a70'); R(12 + e * 6 - 1, 13, 2, 1, '#ffb0cc'); } F(12, 15, 1.4, 1.6, '#7a6aa8'); }
  else if (kind === 'shroom') { B(12, 16, 5.5, 6, '#fff0d8', .4); B(12, 9, 10, 6.5, c, .2); [[7, 7, 2], [14, 5.5, 2.2], [18, 9, 1.4], [11, 10, 1.3]].forEach(([x, y, a]) => F(x, y, a, a * .8, '#fff8ea')); eyes(15, 2.5); }
  else if (kind === 'star') { const pts = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? 6 : 11.4; pts.push([12 + Math.cos(a) * d, 12.5 + Math.sin(a) * d]); } P(pts, r[2]); p.atop(() => B(9, 9, 12, 12, c, .4)); eyes(11, 3); }
  else if (kind === 'blob') { R(7, 2, 1, 6, r[1]); R(16, 2, 1, 6, r[1]); B(7.5, 2.6, 1.8, 1.8, '#ffe66d'); B(16.5, 2.6, 1.8, 1.8, '#ffe66d'); B(12, 14, 9.5, 8, c); F(12, 12, 4, 3.6, '#fff'); F(12.5, 12.5, 2, 2.4, '#241628'); R(11.5, 11, 1, 1, '#fff'); R(10, 17.5, 4, 1, '#3a2048'); }
  else {                                       // round animals that share one body and change ears and faces
    if (kind === 'dragon') { P([[2, 11], [0, 5], [7, 11]], r[1]); P([[22, 11], [24, 5], [17, 11]], r[1]); } if (kind === 'sheep') for (let i = 0; i < 8; i++) B(12 + Math.cos(i * TAU / 8) * 7, 14 + Math.sin(i * TAU / 8) * 5, 3.6, 3.6, '#fff6ee', .4);
    if (kind === 'cat') ear(5, 8, 4, '#ffb0c0'); if (kind === 'fox') ear(5.5, 9, 4, '#4a3040'); if (kind === 'wolf') ear(5, 10, 4, pale); if (kind === 'bunny') for (const e of [-1, 1]) { B(12 + e * 3.6, 5, 2.4, 5, c); F(12 + e * 3.6, 5, 1, 3.4, '#ffb0c0'); }
    if (kind === 'bear' || kind === 'panda') for (const e of [-1, 1]) B(12 + e * 6, 7, 3, 3, kind === 'panda' ? '#4a4060' : c); if (kind === 'mouse') for (const e of [-1, 1]) { B(12 + e * 7, 7, 4.2, 4.2, c); F(12 + e * 7, 7.4, 2.5, 2.5, '#ffb0c0'); } if (kind === 'frog') for (const e of [-1, 1]) B(12 + e * 5, 7, 3.2, 3.4, c);
    if (kind === 'dragon') { P([[7, 8], [8, 2], [10, 7]], '#ffe9a0'); P([[17, 8], [16, 2], [14, 7]], '#ffe9a0'); } if (kind === 'bee') { F(4, 9, 4, 3, '#e8f8ff'); F(20, 9, 4, 3, '#e8f8ff'); R(8, 3, 1, 5, '#4a3450'); R(15, 3, 1, 5, '#4a3450'); }
    B(12, 14, 8.6, 8, kind === 'sheep' ? '#fff6ee' : c);
    p.atop(() => {
      if (kind === 'bee') { R(2, 9, 20, 2, '#4a3450'); R(2, 18, 20, 2, '#4a3450'); } if (kind === 'fox') for (const e of [-1, 1]) F(12 + e * 6, 18, 5, 4, '#fff3e4'); if (kind === 'penguin') { F(12, 16, 6.4, 6.6, '#fff'); F(9, 12, 3, 3, '#fff'); F(15, 12, 3, 3, '#fff'); }
      if (kind === 'panda') for (const e of [-1, 1]) F(12 + e * 3.6, 13, 2.6, 3, '#4a4060'); if (kind === 'sheep') F(12, 15, 5.6, 5.4, c); if (['bear', 'mouse', 'wolf', 'cat', 'dragon'].includes(kind)) F(12, 18, 4.4, 3, pale); if (kind === 'frog') F(12, 19, 6, 3, pale);
    });
    if (kind === 'frog') { for (const e of [-1, 1]) { F(12 + e * 5, 7, 2, 2, '#fff'); R(12 + e * 5 - .5, 6, 1.5, 2, '#241628'); R(12 + e * 7 - 1, 14, 2, 1, '#ff8fa8'); } R(8, 14, 8, 1, '#2a5a38'); } else eyes(12, kind === 'sheep' ? 2.6 : 3.6);
    if (kind === 'duck' || kind === 'penguin') { R(9, 15, 6, 2, '#ff9a3c'); R(10, 17, 4, 1, '#d8742c'); } if (kind === 'duck') R(11, 4, 2, 3, r[3]); if (kind === 'fox' || kind === 'bear' || kind === 'panda' || kind === 'wolf') R(11, 14, 2, 1, '#2a1a30'); if (kind === 'king') { P([[6, 7], [5, 0], [9, 4], [12, -1], [15, 4], [19, 0], [18, 7]], '#ffd23c'); R(6, 6, 12, 2, '#e8a02c'); R(11, 3, 2, 2, '#ff6f96'); }
  }
}, true);

/* ───────── Stamps for the album ───────── */
const stampArt = i => art('stampart' + i, 44, 52, p => {
  const m = MAIL[i], w = WORLDS[Math.floor(i / 5)], g = LEVELS[i].things.find(b => b.k === 'goal'), back = ['#ffd0dc', '#c8ecff', '#e8d4ff', '#ffe0c0', '#cff5dc'][Math.floor(i / 5)];
  p.rect(1, 1, 42, 50, '#fff8ec'); p.g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 9; k++) { p.flat(2 + k * 5, 1, 1.6, 1.6, '#000'); p.flat(2 + k * 5, 51, 1.6, 1.6, '#000'); } for (let k = 1; k < 10; k++) { p.flat(1, 1 + k * 5, 1.6, 1.6, '#000'); p.flat(43, 1 + k * 5, 1.6, 1.6, '#000'); } p.g.globalCompositeOperation = 'source-over';
  p.rect(5, 5, 34, 42, back); p.g.save(); p.g.beginPath(); p.g.rect(5, 5, 34, 42); p.g.clip(); p.g.drawImage(planetArt(g.look, 24), 22 - 38, 28); p.g.drawImage(friendArt(m.who, m.c), 10, 11); p.g.restore();
  for (const [x, y] of [[8, 9], [34, 12], [9, 26], [33, 24]]) p.rect(x, y, 2, 2, '#ffffff'); p.rect(5, 41, 34, 6, w.c); for (let k = 0; k <= i % 5; k++) p.rect(9 + k * 6, 43, 3, 2, '#5a3a78');
});
const stampSpot = () => art('stampspot', 18, 20, p => { p.rect(2, 2, 14, 16, '#fff8ec'); for (let k = 0; k < 4; k++) { p.rect(3 + k * 4, 2, 1, 1, '#c8a8d8').rect(3 + k * 4, 17, 1, 1, '#c8a8d8'); } p.rect(4, 4, 10, 12, '#8fd8ff'); p.poly([[9, 5], [10.5, 8.5], [14, 9], [11, 11], [12, 15], [9, 12.5], [6, 15], [7, 11], [4, 9], [7.5, 8.5]], '#ff7fa8'); }, true);

ICONS.mail = p => { p.rect(1, 4, 19, 13, '#fff6e6').rect(1, 15, 19, 2, '#d8c0c8'); for (let i = 0; i < 9; i++) p.rect(1 + i, 4 + i * .8, 2, 1, '#c89ab0').rect(18 - i, 4 + i * .8, 2, 1, '#c89ab0'); p.ball(10.5, 11, 2.6, 2.4, '#ff6f96', .3); };
ICONS.stamp = p => p.g.drawImage(stampSpot(), 1, 0);
ICONS.rocket = p => p.g.drawImage(rocketArt('red'), 4, 0, 22, 24, 0, 0, 20, 21);
