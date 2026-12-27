'use strict';
/* Cat Potion Café: café 20, a cloud castle at the very top of the sky. The last and most magical café. */

/* ───────── Ingredients, toppings and cups. Everything here starts with cl_ so it never clashes with another café ───────── */
const CL_WHITE = ['#a48fd0', '#c4b2e6', '#e6d8f6', '#f8f0ff', '#ffffff'];       // cloud colors, from shadow to sunlight
const CL_PINK = ['#b878b8', '#dc98c8', '#f8bcdc', '#ffdcec', '#fff6fa'];
const CL_BOW = ['#ff7f96', '#ffab6e', '#ffe07a', '#8fe09a', '#78cdf4', '#a596f0', '#e494e4'];       // rainbow colors
// A fat little star, painted with s as its size
function clStar(p, x, y, s, c = '#ffd85a', shine = '#fff8d0') {
  const pts = r => Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU - Math.PI / 2, d = i % 2 ? r * .52 : r; return [x + Math.cos(a) * d, y + Math.sin(a) * d]; });
  p.poly(pts(s), ramp(c)[1]); p.poly(pts(s * .86).map(([a, b]) => [a - s * .06, b - s * .1]), c); if (s > 3) p.poly(pts(s * .45).map(([a, b]) => [a - s * .14, b - s * .16]), shine);
}
// A crescent moon: only the part of a circle that a second circle doesn't cover
function clMoon(p, x, y, r, c = '#ffe08a', side = 1) {
  const q = Array.isArray(c) ? c : ramp(c);
  for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r, e = Math.hypot(i - side * r * .46, j + r * .22) / (r * .78); if (d <= 1 && e > 1) p.dot(x + i, y + j, q[d > .88 && j > 0 ? 1 : j + i * side < -r * .75 ? 4 : j > r * .5 ? 2 : 3]); }
}
Object.assign(ICONS, {
  cl_fluff(p) { for (const [x, y, r] of [[5, 13, 4.6], [15, 13, 4.6], [10, 14, 5], [7, 8, 4.4], [13, 7.6, 4.8]]) p.ball(x, y, r, r * .9, CL_PINK, .5); p.rect(5, 6, 3, 1, '#ffffff').rect(11, 5, 3, 1, '#ffffff').rect(4, 12, 2, 1, '#ffffff'); p.rect(9, 11, 3, 1, '#dc98c8').rect(12, 10, 1, 1, '#dc98c8').rect(14, 14, 2, 1, '#dc98c8'); },
  cl_peach(p) { p.ball(9.5, 11.5, 7.6, 7, '#ffa878', .3); p.ball(13, 12, 4.6, 6, '#ff7f86', .3); for (let i = 0; i < 10; i++) p.dot(10 + Math.sin(i / 3) * 1.7, 5 + i, '#d8586a'); p.rect(5, 8, 2, 3, '#ffe6c0').dot(7, 7, '#ffe6c0'); p.rect(10, 2, 1, 4, '#8a5a44'); leafShape(p, 11, 4, .8, -.15, '#6fc07a'); },
  cl_blueberry(p) { for (const [x, y, r] of [[10, 7, 4.4], [5.4, 14, 4.6], [14.6, 14, 4.6]]) { p.ball(x, y, r, r, '#5f8ff0', .3); p.flat(x, y - 1, 1.8, 1.4, '#2f4fa8'); for (const [a, b] of [[-2, -1], [1, -1], [0, -3], [0, 1]]) p.dot(x + a, y + b, '#b8d8ff'); } leafShape(p, 13, 5, .6, -.25, '#7fd0a0'); },
  cl_lavender(p) { for (const [x, d] of [[7, -.45], [10, 0], [13, .45]]) { for (let i = 0; i < 17; i++) p.dot(x + d * (i - 4), 19 - i, '#5fa878'); for (let i = 0; i < 5; i++) { const X = x + d * (i * 2.2 + 4), Y = 11 - i * 2.2; p.ball(X, Y, 2.5 - i * .3, 1.5, i % 2 ? '#c4a4fa' : '#8f68e0', .3); p.dot(X - 1, Y - 1, '#ecdcff'); } } p.rect(7, 14, 7, 2, '#ff9cc8').rect(7, 14, 7, 1, '#ffd0e4').rect(13, 16, 2, 2, '#ff9cc8'); },
  cl_starfruit(p) { clStar(p, 10, 10.5, 10, '#f4d83c', '#fff6a0'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; for (let k = 2; k < 7; k++) p.dot(10 + Math.cos(a) * k, 10 + Math.sin(a) * k, '#c8b428'); p.rect(10 + Math.cos(a + .6) * 2.6, 10 + Math.sin(a + .6) * 2.6, 1, 2, '#a07828'); } p.rect(9, 3, 1, 3, '#fffde0'); },
  cl_moonsugar(p) { p.poly([[2, 11], [18, 11], [16, 19], [4, 19]], '#8f86dc'); p.poly([[2, 11], [7, 11], [7, 19], [4, 19]], '#b4acf0'); p.rect(4, 14, 12, 2, '#ffd85a'); p.ball(10, 9, 7.6, 4, ['#8fb0e0', '#b8d0f4', '#dcecff', '#f4faff', '#ffffff'], .5); p.ball(10, 5.6, 4.4, 3, ['#8fb0e0', '#b8d0f4', '#dcecff', '#f4faff', '#ffffff'], .6); for (const [x, y] of [[6, 8], [12, 7], [9, 4], [14, 10]]) p.rect(x, y, 1, 1, '#8fb8f0'); p.rect(2, 1, 1, 3, '#ffffff').rect(1, 2, 3, 1, '#ffffff').rect(17, 3, 1, 3, '#ffffff').rect(16, 4, 3, 1, '#ffffff'); },
  cl_rainbow(p) { [[5, 6], [12, 5], [15.4, 11], [9, 11.4], [3.6, 13], [7, 17], [14, 17]].forEach(([x, y], i) => { p.ball(x, y, 3.3, 3, CL_BOW[i], .3); p.rect(x - 2, y - 2, 2, 1, '#ffffff'); }); },
  // toppings
  cl_cotton(p) { p.poly([[7, 11], [13, 11], [10.5, 20], [9.5, 20]], '#fff0d8'); p.poly([[10, 11], [13, 11], [10.5, 20]], '#e8c8a0'); for (const [x, y, r] of [[5, 9, 4], [15, 9, 4], [10, 10, 4.6], [7, 5, 3.8], [13, 5, 3.8], [10, 3.4, 3.2]]) p.ball(x, y, r, r * .9, x > 9 ? ['#5fa0d0', '#7fc0ec', '#a4dcfa', '#d0f0ff', '#ffffff'] : CL_PINK, .4); },
  cl_candybow(p) { CL_BOW.slice(0, 5).forEach((c, k) => { for (let i = 0; i <= 60; i++) { const a = Math.PI + i / 60 * Math.PI, r = 9.4 - k * 1.5; p.rect(9.5 + Math.cos(a) * r, 13 + Math.sin(a) * r, 2, 2, c); } }); for (const x of [3.4, 16.4]) { p.ball(x - 1, 15, 3, 2.6, CL_WHITE, .7); p.ball(x + 1.4, 15.4, 2.6, 2.2, CL_WHITE, .7); } },
  cl_mooncookie(p) { clMoon(p, 9, 10, 9, '#f0b45e'); clMoon(p, 8.4, 9.8, 7, ['#a890e0', '#c8b4f4', '#e0d0ff', '#f0e6ff', '#ffffff']); for (const [x, y, c] of [[3, 9, '#ff8fb4'], [4, 13, '#7fd0f4'], [7, 16, '#ffd85a'], [12, 16, '#8fe09a'], [5, 5, '#ffd85a']]) p.rect(x, y, 2, 1, c); clStar(p, 14.4, 6.4, 4, '#ffd85a'); },
});
Object.assign(MORE_NAMES, { cl_fluff: 'cloud fluff', cl_peach: 'sunrise peaches', cl_blueberry: 'sky blueberries', cl_lavender: 'dream lavender', cl_starfruit: 'starfruit', cl_moonsugar: 'moon sugar', cl_rainbow: 'rainbow drops', cl_cotton: 'cotton candy', cl_candybow: 'a candy rainbow', cl_mooncookie: 'a moon cookie', cl_puffcup: 'cloud cup', cl_tower: 'castle glass', cl_tulip: 'sky goblet' });
// How wide each cup is from its bottom to its top, how full it should be, and its glass colors
Object.assign(CUP_SHAPE, {
  cl_puffcup: t => (t > .9 ? .36 : .27 + .13 * Math.sqrt(Math.abs(Math.sin(t / .9 * Math.PI * 2)))),
  cl_tower: t => t < .1 ? .36 : t > .84 ? .37 : .28,
  cl_tulip: t => t < .07 ? .27 : t < .28 ? .06 : .13 + .25 * Math.sin(Math.min(1, (t - .28) / .6) * Math.PI / 2),
});
Object.assign(CUP_LINE, { cl_puffcup: .72, cl_tower: .76, cl_tulip: .8 });
Object.assign(CUP_TINT, { cl_puffcup: ['#ffffff', '#f0dcf8', '#b8a0e0'], cl_tower: ['#fff4d8', '#f4dcf0', '#d8a45a'], cl_tulip: ['#e8fcff', '#c8e8fa', '#8f9ae0'] });

/* ───────── The view: castles on drifting islands ───────── */
// One soft cloud, w wide
function clCloud(w, q = CL_WHITE) {
  const h = Math.ceil(w * .5), p = new Px(w, h), R = seeded(w); for (let i = 0; i < 9; i++) { const k = i / 8, r = w * (.1 + .13 * Math.sin(k * Math.PI)) * (.85 + R() * .3); p.ball(w * .12 + k * w * .76, h * .74 - Math.sin(k * Math.PI) * h * .22 * (1 + (i & 1) * .5), r, r * .8, q, .5); }
  p.g.clearRect(0, Math.round(h * .86), w, h); return p.c;
}
// A pointed castle tower with a glowing window. y is its foot
function clTower(p, x, y, w, h, wall, roof, flag) {
  const q = ramp(wall), r = ramp(roof), l = x - w / 2; p.rect(l, y - h, w, h, wall).rect(l, y - h, Math.max(1, w * .25), h, '#ffffff').rect(l + w * .7, y - h, w * .3, h, mix(wall, '#7a6ac0', .4)); p.rect(l - 1, y - h, w + 2, 2, q[3]).rect(l - 1, y - h + 2, w + 2, 1, mix(wall, '#7a6ac0', .5));
  p.poly([[l - 2, y - h], [x + w / 2 + 2, y - h], [x, y - h - w * 1.5]], roof); p.poly([[l - 2, y - h], [x - w * .1, y - h], [x, y - h - w * 1.5]], r[3]); p.poly([[x + w * .22, y - h], [x + w / 2 + 2, y - h], [x, y - h - w * 1.5]], r[1]);
  p.rect(x - 1, y - h + 5, 2, 4, '#ffd86a').dot(x - 1, y - h + 4, '#fff4c0'); if (h > 22) p.rect(x - 1, y - h + 14, 2, 4, '#ffd86a'); if (flag) p.rect(x, y - h - w * 1.5 - 5, 1, 6, '#8a6ab0').rect(x + 1, y - h - w * 1.5 - 5, 4, 3, flag);
}
// A floating island: grass on top, rock and roots below. Returns the paintbrush so more can be added on top
function clIsle(W, H, top, w, seed) {
  const p = new Px(W, H), x = W / 2, R = seeded(seed), deep = H - top - 2;
  for (let i = 0; i < deep; i++) { const k = i / deep, a = w / 2 * (1 - k ** 1.4) * (.9 + .1 * Math.sin(i * 1.3)) , c = x + Math.sin(i * .4) * 2 * k; p.rect(c - a, top + i, a * 2, 1, '#a888b8').rect(c - a, top + i, a * .6, 1, '#d4b0d0').rect(c + a * .35, top + i, a * .65, 1, '#7f68a8'); if (R() > .4) p.rect(c - a + R() * a * 1.6, top + i, 3, 1, R() > .5 ? '#e4c8dc' : '#6a5898'); }
  p.flat(x, top, w / 2 + 1, 5, '#4fae94'); p.flat(x, top - 1, w / 2, 4, '#7fd8a8'); p.flat(x - w * .1, top - 2, w * .36, 2.4, '#aef0bc'); for (let i = -w / 2 + 2; i < w / 2 - 1; i += 3) p.rect(x + i, top + 2, 1, 2 + R() * 4, '#5fc09c'); return p;
}
const clTree = (p, x, y, s, q) => { p.rect(x - 1, y - s * .6, 2, s * .6, '#8a5f88'); for (const [a, b, r] of [[-.3, -.7, .34], [.3, -.7, .34], [0, -1, .4]]) p.ball(x + a * s, y + b * s, r * s, r * s * .9, q, .3); };
function clPaintSky() {
  const w = 470, h = 122, sky = new Px(w, h), farL = new Px(w, h), near = new Px(w, h), R = seeded(2020);
  fade(sky, 0, 0, w, h, ['#4a4fb0', '#6a68cc', '#9484e0', '#c4a0ea', '#f0b8e0', '#ffd0cc', '#ffe6c4', '#ffe6c4']);
  for (let i = 0; i < 90; i++) { const y = R() * 44; sky.dot(R() * w, y, i % 5 ? '#d8d0ff' : '#ffffff'); }
  // a big pale moon outside the round window
  sky.ball(398, 34, 15, 15, ['#d8b8e8', '#ecd0ec', '#fff0dc', '#fffae8', '#ffffff'], .7); for (const [x, y, r] of [[392, 30, 3], [404, 38, 4], [400, 26, 2], [393, 41, 2]]) sky.flat(x, y, r, r * .8, '#f0d8dc');
  // the great rainbow
  farL.g.globalAlpha = .8; CL_BOW.forEach((c, k) => { for (let i = 0; i < 700; i++) { const a = Math.PI + i / 700 * Math.PI, r = 84 - k * 2.4; farL.rect(166 + Math.cos(a) * r, 98 + Math.sin(a) * r * .98, 2, 2, c); } }); farL.g.globalAlpha = 1;
  // faraway castles, faded by the distance
  for (const [x, s] of [[18, 1], [60, .8], [116, .7], [222, .9], [250, .7], [362, 1], [430, 1]]) for (const [a, b, c] of [[-8, 16, 6], [0, 26, 8], [9, 19, 6]]) { const X = x + a * s, W = c * s, H = b * s; farL.rect(X - W / 2, 84 - H, W, H + 8, '#d4b8ec').rect(X - W / 2, 84 - H, 1, H + 8, '#f0dcfa'); farL.poly([[X - W / 2 - 1, 84 - H], [X + W / 2 + 1, 84 - H], [X, 84 - H - W * 1.4]], '#b494dc'); farL.dot(X, 88 - H, '#ffe6a0'); }
  const bank = (p, y0, r, q, step) => { for (let x = -6; x < w + 6; x += step) { const s = r * (.7 + R() * .6); p.ball(x, y0 + Math.sin(x / 21) * 3, s, s * .75, q, .4); } };
  bank(farL, 86, 9, ['#b89ad8', '#ccaee6', '#e4c8f2', '#f4dcf6', '#fff0fa'], 9); farL.rect(0, 90, w, 40, '#dcc0ee');
  bank(near, 88, 8, CL_WHITE, 9); near.rect(0, 92, w, 40, '#e6d8f6'); bank(near, 98, 10, CL_WHITE, 11); bank(near, 110, 12, CL_WHITE, 13);
  // floating stairs climb up to the café's door
  for (let i = 0; i < 6; i++) { const y = 107 - i * 9, W = 34 - i * 4, x = 44 + Math.sin(i * .9) * i * 1.6; near.rect(x - W / 2, y, W, 3, '#fffaf0').rect(x - W / 2, y, W, 1, '#ffffff').rect(x - W / 2, y + 3, W, 2, '#b49cd8').rect(x - W / 2 + 2, y + 5, W - 4, 1, '#8f78c0').rect(x - W / 2, y + 2, W, 1, '#ffd86a'); }
  // the castle island, a waterfall island and little ones
  const A = clIsle(104, 92, 58, 88, 5); clTree(A, 14, 58, 13, CL_PINK); clTree(A, 91, 58, 12, CL_PINK); clTower(A, 34, 58, 9, 22, '#ece0fa', '#f58ab4', '#ffd85a'); clTower(A, 72, 58, 9, 24, '#ece0fa', '#6fb8f0', '#ff8fb4'); A.rect(34, 40, 38, 19, '#f4eafc').rect(34, 40, 38, 1, '#ffffff').rect(34, 57, 38, 2, '#b49cd8'); for (let x = 35; x < 72; x += 5) A.rect(x, 37, 3, 3, '#f4eafc').rect(x, 37, 3, 1, '#ffffff'); clTower(A, 53, 46, 13, 24, '#f8f0ff', '#a478e8', '#ff8fb4');
  A.flat(53, 52, 5, 6, '#8a5f98'); A.rect(48, 52, 10, 7, '#8a5f98').rect(52, 48, 1, 11, '#6a4888').dot(55, 54, '#ffd86a'); for (const x of [40, 64]) A.rect(x, 46, 3, 5, '#ffd86a').rect(x, 46, 3, 1, '#fff4c0'); for (const [x, y, c] of [[20, 59, '#ff8fb4'], [28, 60, '#ffe07a'], [78, 60, '#ff8fb4'], [84, 59, '#ffe07a'], [44, 61, '#ffffff']]) A.rect(x, y, 2, 1, c); A.outline(.45);
  const B = clIsle(58, 54, 24, 46, 9); clTree(B, 14, 24, 16, ['#4f90c0', '#6fb0dc', '#94d4f4', '#c0ecff', '#ffffff']); clTree(B, 28, 23, 12, CL_PINK); B.rect(38, 22, 6, 28, '#b8ecff').rect(39, 22, 1, 28, '#ffffff').rect(42, 24, 1, 26, '#7fc4ec'); B.outline(.4);
  const C = clIsle(40, 38, 18, 30, 3); C.rect(14, 9, 11, 9, '#fff0f4').rect(21, 9, 4, 9, '#d8c0e4').rect(16, 13, 3, 5, '#a478c8').rect(20, 11, 2, 2, '#ffd86a'); C.poly([[12, 9], [27, 9], [19.5, 1]], '#f58ab4'); C.poly([[12, 9], [18, 9], [19.5, 1]], '#ffb8d0'); C.outline(.4);
  // a whale made of cloud, and the star ferry
  const K = new Px(48, 26); K.ball(17, 15, 14, 8.6, CL_WHITE, .4); K.ball(29, 14, 9, 5.6, CL_WHITE, .4); K.ball(38, 11, 4, 3, CL_WHITE, .4); K.ball(41, 7, 4, 2.4, CL_WHITE, .6); K.ball(44, 11, 3, 2.4, CL_WHITE, .4); K.ball(20, 21, 4, 2.4, CL_WHITE, 0); K.rect(8, 13, 2, 3, '#4a3a78').dot(8, 13, '#ffffff'); K.rect(5, 18, 7, 1, '#8f78c0').rect(12, 17, 1, 1, '#8f78c0'); K.rect(11, 16, 3, 1, '#ff9cc8'); for (const [x, y] of [[15, 3], [13, 1], [17, 1], [15, 5]]) K.rect(x, y, 2, 2, '#c8ecff'); K.outline(.35);
  const F = new Px(60, 60); F.poly([[31, 6], [31, 33], [50, 33]], '#ff9cc8'); F.poly([[31, 6], [31, 33], [37, 33]], '#ffd0e4'); F.poly([[28, 10], [28, 33], [12, 33]], '#fff4fa'); F.rect(29, 3, 2, 34, '#a8703f'); clStar(F, 30, 5, 5);
  for (const [x, c, e] of [[18, '#f0a050', '#c87838'], [40, '#6a608a', '#4a406a']]) { F.poly([[x - 5, 31], [x - 4, 25], [x - 1, 29]], c); F.poly([[x + 5, 31], [x + 4, 25], [x + 1, 29]], c); F.ball(x, 33, 5, 4.4, c, .2); F.rect(x - 3, 32, 1, 2, '#241628').rect(x + 2, 32, 1, 2, '#241628').dot(x, 34, '#ff9cb8'); F.rect(x - 4, 37, 8, 2, e); }
  for (let i = 0; i < 20; i++) { const k = i / 19, a = 25 * Math.sqrt(1 - k * k * .8) - (k > .8 ? 4 : 0); F.rect(30 - a, 37 + i * .62, a * 2, 1, i < 3 ? '#fff4c0' : '#ffd05a').rect(30 + a * .4, 37 + i * .62, a * .6, 1, '#e09a3c'); } F.rect(4, 32, 3, 6, '#ffe08a').rect(53, 32, 3, 6, '#ffe08a'); F.outline(.55);
  return { cl_sky: sky.c, cl_far: farL.c, cl_near: near.c, cl_isleA: A.c, cl_isleB: B.c, cl_isleC: C.c, cl_whale: K.c, cl_ferry: F.c, cl_c1: clCloud(44), cl_c2: clCloud(30, CL_PINK), cl_c3: clCloud(64) };
}
function clDrawView(g, p, t, group) {
  const X = 117, Y = 4, put = (a, x, y, f) => g.drawImage(art[a], Math.round(x) + far(f), Math.round(y)); g.save(); g.beginPath(); g.rect(140, 4, 410, 114); g.clip();
  put('cl_sky', X, Y, 0);
  for (let i = 0; i < 22; i++) if (Math.sin(t * 1.6 + i * 2.3) > .5) { const x = 146 + (i * 71) % 400 + far(0), y = 14 + (i * 17) % 38; p.rect(x - 1, y, 3, 1, '#ffffff').rect(x, y - 1, 1, 3, '#ffffff'); }
  // shooting stars, one after another
  for (const [o, every, sx, sy] of [[0, 3.7, 380, 20], [1.9, 5.3, 300, 16], [3.1, 6.1, 548, 26]]) { const a = (t + o) % every; if (a < 1.1) { const n = Math.floor((t + o) / every) % 3 * 18; for (let i = 0; i < 18; i++) { g.globalAlpha = (1 - i / 18) * Math.min(1, (1.1 - a) * 4); p.rect(sx - n - a * 80 + i * 1.7, sy + a * 34 - i * .72, i < 2 ? 3 : 2, i < 2 ? 3 : 1, ['#ffffff', '#fff0a0', '#ffc0e0'][Math.min(2, i / 5 | 0)]); } g.globalAlpha = 1; } }
  for (let i = 0; i < 4; i++) put(i % 2 ? 'cl_c2' : 'cl_c1', 100 + (i * 127 + t * (2 + i % 2)) % 480, 34 + i % 3 * 13, .05);
  put('cl_far', X, Y, .08); put('cl_whale', 560 - (t * 7) % 520, 34 + Math.sin(t * .5) * 5, .14);
  put('cl_isleC', 206, 45 + Math.sin(t * .6 + 1) * 2, .16); put('cl_isleB', 330, 30 + Math.sin(t * .5 + 3) * 2.4, .2); put('cl_isleC', 154, 40 + Math.sin(t * .55 + 4) * 2, .14); put('cl_isleC', 490, 52 + Math.sin(t * .6 + 5) * 2, .16);
  put('cl_isleA', 232, 14 + Math.sin(t * .45) * 2, .24);
  for (let i = 0; i < 3; i++) put(i === 1 ? 'cl_c3' : 'cl_c1', 90 + (i * 171 + t * (5 + i)) % 500, 66 + i * 4, .3);
  if (group > 0) put('cl_ferry', 384 - group * 80, 20 + Math.sin(t * 1.2) * 2.5, .3);       // the star ferry sails up in rush hour
  put('cl_near', X, Y, .34);
  g.restore();
}

/* ───────── The room ───────── */
function clPearl(p, x, y, w, h, c = '#e8dcf6') {        // a smooth pearly pillar
  p.rect(x, y, w, h, c).rect(x, y, Math.max(1, w * .2), h, '#ffffff').rect(x + w * .2, y, Math.max(1, w * .16), h, '#fbeef8').rect(x + w * .66, y, w * .34, h, mix(c, '#8a78c8', .38)).rect(x + w - 1, y, 1, h, '#8f7cc4').rect(x, y, 1, h, '#c4b0e4');
}
const clTufts = (p, l, r, y, s, seed, q = CL_WHITE) => { const R = seeded(seed); for (let x = l; x <= r; x += s * .95) { const a = s * (.75 + R() * .5); p.ball(x, y - R() * s * .3, a, a * .72, q, .35); } };
function clPaintRoom() {
  const W = 568, p = new Px(W, 270), R = seeded(20), wall = 114, inArch = (x, y, k = 1) => y > 46 ? Math.abs(x - 289) <= 85 * k && y < 92 : ((x - 289) / (85 * k)) ** 2 + ((y - 46) / (30 * k)) ** 2 <= 1;
  // pearly blocks that shine pink, blue and mint
  p.rect(0, 0, W, wall, '#b8a6dc'); for (let y = 14, r = 0; y < wall; y += 12, r++) for (let x = -(r % 2) * 13 - R() * 5; x < W;) { const w = 20 + R() * 12, c = ['#ddd0f2', '#d2d6f6', '#ecd2ea', '#d2e4f2', '#e2d4f4'][R() * 5 | 0]; p.rect(x, y, w - 1, 11, c).rect(x + 1, y, w - 3, 1, '#fbf4ff').rect(x, y + 1, 1, 9, '#f0e6fc').rect(x, y + 10, w - 1, 1, mix(c, '#8a78c8', .4)); if (R() > .55) p.rect(x + 4, y + 3, 5, 1, '#ffffff').rect(x + 3, y + 5, 2, 1, '#ffffff'); if (R() > .85) clStar(p, x + w * .6, y + 6, 3, '#f4d88a'); x += w; }
  // the cloud floor: rows and rows of soft puffs, bigger toward the front
  p.rect(0, wall, W, 160, '#c4b6e8'); for (let y = 118, k = 0; y < 296; k++) { const r = 8 + (y - 114) * .07; for (let x = (k % 2) * r * 1.9 - r; x < W + r * 3; x += r * 3.8) { const X = x + R() * r, q = [['#a998d8', '#baaae4', '#cdbff0', '#e0d5f8', '#f6f0ff'], ['#b498d6', '#c8aee2', '#dcc6ee', '#ecdcf6', '#fff4ff'], ['#9ca0dc', '#b0b4e8', '#c6caf4', '#dce0fc', '#f4f6ff']][R() * 3 | 0]; for (const [a, b, m] of [[-1.5, .2, .8], [1.5, .2, .85], [.7, -.12, .95], [-.6, -.2, 1]]) p.ball(X + a * r, y + b * r, r * m * 1.15, r * m * .8, q, .15); } y += r * .8; }
  clPaintGlassFloor(p);
  // a row of rainbow glass along the ceiling
  p.rect(0, 0, W, 14, '#6a589c').rect(0, 0, W, 2, '#ffd86a').rect(0, 11, W, 3, '#e8b84a').rect(0, 11, W, 1, '#fff0b0'); for (let x = 1, i = 0; x < W; x += 13, i++) { const c = CL_BOW[i % 7]; p.rect(x, 3, 11, 7, c).rect(x, 3, 11, 1, mix(c, '#ffffff', .6)).rect(x + 7, 6, 4, 4, mix(c, '#5a3a90', .22)).rect(x + 2, 4, 1, 4, '#ffffff'); }
  // the staircase of jars: a starry nook with three floating steps
  p.poly([[2, 15], [102, 15], [142, 80], [142, 114], [2, 114]], '#6a5fae'); p.poly([[4, 15], [100, 15], [139, 80], [139, 114], [4, 114]], '#7d72c4'); for (let i = 0; i < 60; i++) { const x = 5 + R() * 130, y = 17 + R() * 94; if (x < 98 || y > 15 + (x - 98) * 1.6) p.dot(x, y, i % 4 ? '#a89ce8' : '#fff0b8'); }
  for (const [l, r, y] of [[2, 112, 45], [2, 127, 78], [2, 142, 111]]) { p.rect(l, y, r - l, 5, '#f0e4fa').rect(l, y, r - l, 1, '#ffffff').rect(l, y + 3, r - l, 1, '#ffd05a').rect(l, y + 4, r - l, 1, '#8f7cc4'); p.ball(r - 1, y + 3, 6, 4.4, CL_WHITE, .4); p.ball(r + 5, y + 4, 4, 3, CL_WHITE, .4); }
  // the open doorway, with the sky right outside
  p.rect(140, 57, 52, 57, '#8f7cc4'); p.flat(166, 57, 26, 25, '#8f7cc4'); p.flat(166, 57, 25, 24, '#f4eafc'); p.rect(141, 57, 50, 57, '#f4eafc'); p.flat(166, 58, 21, 20, '#ffd05a'); p.rect(145, 57, 42, 57, '#ffd05a'); hole(p, () => { p.flat(166, 58, 19, 18, '#000'); p.rect(147, 57, 38, 57, '#000'); }); clPearl(p, 141, 58, 4, 56); clPearl(p, 187, 58, 4, 56);
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i + .5) / 9 * Math.PI; p.ball(166 + Math.cos(a) * 23, 57 + Math.sin(a) * 22, 2.2, 2.2, CL_BOW[i % 7], .3); } clStar(p, 166, 32, 8);
  p.rect(144, 113, 44, 4, '#fff6e4').rect(144, 113, 44, 1, '#ffffff').rect(144, 116, 44, 1, '#b49cd8');
  // the great window: clear below, rainbow glass around the arch
  for (let y = 10; y < 96; y++) for (let x = 196; x < 382; x++) if (inArch(x, y, 1.075)) p.dot(x, y, inArch(x, y, 1.062) ? inArch(x, y, 1.03) ? '#e8b84a' : x + y < 300 ? '#ffffff' : '#ecdcf8' : '#7f6cb8');
  hole(p, () => { for (let y = 14; y < 92; y++) for (let x = 204; x < 374; x++) if (inArch(x, y)) p.dot(x, y, '#000'); });
  for (let y = 14; y < 47; y++) for (let x = 204; x < 374; x++) { const d = Math.hypot((x - 289) / 85, (y - 46) / 30); if (d > 1 || d < .74) continue; const a = (Math.atan2(y - 46, (x - 289) * .36) + Math.PI) / Math.PI * 14, s = Math.floor(a), edge = a - s; if (d < .78 || edge < .07) { p.dot(x, y, '#6a589c'); continue; } p.g.globalAlpha = .88; p.dot(x, y, mix(CL_BOW[s % 7], '#ffffff', d > .93 ? .6 : (x + y) % 9 === 0 ? .7 : .2)); p.g.globalAlpha = 1; }
  for (const x of [246, 330]) p.rect(x, 26, 2, 66, '#f8f0ff').rect(x + 2, 26, 1, 66, '#8f7cc4');
  p.rect(194, 91, 190, 6, '#f4eafc').rect(194, 91, 190, 1, '#ffffff').rect(194, 94, 190, 1, '#ffd05a').rect(194, 96, 190, 1, '#7f6cb8');
  // a cloud window box with sky flowers
  clTufts(p, 206, 318, 104, 8, 6); for (let i = 0; i < 9; i++) { const x = 208 + i * 13, y = 99 + (i % 3) * 2; p.rect(x, y, 1, 6, '#5fb88a'); petals(p, x, y - 1, 5, 2.4, 1.8, ['#ff9cc8', '#8fd0ff', '#ffe08a', '#c0a0ff'][i % 4], '#fff8d0'); }
  // the pearl tower that holds the cauldron
  p.rect(380, 36, 72, 84, '#8f7cc4'); clPearl(p, 381, 36, 70, 83, '#ecdff8'); for (let y = 42, r = 0; y < 118; y += 9, r++) for (let x = 382 + r % 2 * 8; x < 448; x += 16) p.rect(x, y, 8, 1, '#c8b4e6'); p.rect(377, 33, 78, 6, '#f8f0ff').rect(377, 33, 78, 1, '#ffffff').rect(377, 37, 78, 1, '#ffd05a').rect(377, 38, 78, 1, '#8f7cc4');
  for (let i = 0; i < 20; i++) { const a = (i + 1) * 1.95; p.rect(416 - a, 14 + i, a * 2, 1, i % 5 === 4 ? '#7a50b8' : '#a878e4').rect(416 - a, 14 + i, a * .6, 1, i % 5 === 4 ? '#a878e4' : '#d0a8fa').rect(416 + a * .5, 14 + i, a * .5, 1, '#8458c4'); } clStar(p, 416, 13, 7);
  p.flat(416, 74, 31, 30, '#ffd05a'); p.rect(385, 74, 62, 45, '#ffd05a'); p.flat(416, 75, 29, 28, '#3a3478'); p.rect(387, 75, 58, 45, '#3a3478'); for (let i = 0; i < 26; i++) { const x = 390 + R() * 52, y = 52 + R() * 50; if (Math.hypot((x - 416) / 27, (y - 75) / 26) < 1) p.dot(x, y, i % 3 ? '#a8a0f0' : '#fff0b8'); } p.rect(378, 117, 76, 6, '#f4eafc').rect(378, 117, 76, 1, '#ffffff').rect(378, 122, 76, 1, '#8f7cc4');
  // the round moon window above the counter
  p.flat(514, 50, 33, 33, '#7f6cb8'); p.flat(514, 50, 32, 32, '#f8f0ff'); p.flat(515, 51, 29.5, 29.5, '#c4b0e4'); p.flat(514, 50, 28, 28, '#ffd05a'); hole(p, () => p.flat(514, 50, 26, 26, '#000')); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.ball(514 + Math.cos(a) * 30, 50 + Math.sin(a) * 30, 1.8, 1.8, CL_BOW[i % 7], .3); }
  for (const [x, c, d] of [[472, '#ff8fb4', '#ffc4d8'], [556, '#78b8f4', '#b8e0ff']]) { p.rect(x - 7, 22, 14, 2, '#ffd05a'); p.poly([[x - 6, 24], [x + 6, 24], [x + 6, 66], [x, 60], [x - 6, 66]], c); p.rect(x - 6, 24, 2, 40, d); clStar(p, x, 36, 5); clMoon(p, x, 50, 5, '#fff0b8'); }
  // the counter: a slab of pearl on rainbow glass arches
  p.rect(464, 96, 104, 32, '#d4c4ee'); for (let x = 468, i = 0; x < 566; x += 17, i++) { const c = CL_BOW[i % 7]; p.rect(x, 107, 13, 18, '#8a70b8'); p.flat(x + 6.5, 107, 6.5, 7, '#8a70b8'); p.rect(x + 1, 107, 11, 17, c); p.flat(x + 6.5, 107, 5.5, 6, c); p.rect(x + 2, 105, 2, 15, mix(c, '#ffffff', .65)).rect(x + 8, 110, 4, 14, mix(c, '#5a3a90', .2)); clStar(p, x + 6.5, 113, 4, '#fff4c0'); p.rect(x - 3, 98, 2, 28, '#ffffff'); }
  p.rect(460, 88, 108, 10, '#f0e4fa').rect(460, 88, 108, 2, '#ffffff').rect(460, 95, 108, 1, '#ffd05a').rect(460, 97, 108, 1, '#8f7cc4'); for (let x = 466; x < 566; x += 9) p.rect(x + R() * 4, 91 + R() * 3, 5, 1, '#d8c8f0'); clTufts(p, 466, 566, 128, 6, 31);
  [['cl_puffcup', 534, 13, '#ffc0dc'], ['cl_tulip', 548, 15, '#a8d8ff']].forEach(([k, x, h, c]) => drawCup(p.g, k, x, 90, h, .8, c, [], 0, .9)); p.g.drawImage(icon('cl_cotton'), 553, 70, 18, 20);
  // soft cloud all along the bottom of the wall
  clTufts(p, 196, 376, 116, 6, 12); clTufts(p, 2, 136, 119, 5, 13);
  here.jars.forEach(j => paintJar(p, j, '#f0b8d8')); return p.c;
}
// A round rainbow glass picture in the floor: you can see the sky glow through it
function clPaintGlassFloor(p) {
  const X = 290, Y = 208, rx = 138, ry = 46; p.flat(X, Y + 2, rx + 7, ry + 5, '#9484cc'); p.flat(X, Y, rx + 6, ry + 4, '#fbf4ff'); p.flat(X, Y, rx + 2, ry + 1.6, '#ffd05a');
  for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
    const d = Math.hypot(x / rx, y / ry); if (d > 1) continue; const a = (Math.atan2(y / ry, x / rx) + Math.PI) / TAU, dith = (x + y) & 1; let c;
    if (d > .7) { const k = a * 28, s = Math.floor(k); c = k - s < .06 || d < .72 ? '#5f4f9a' : mix(CL_BOW[s % 7], d > .92 || (dith && d > .86) ? '#ffffff' : '#fff0ff', d > .86 ? .42 : .14); }
    else if (d > .64) c = '#ffd86a'; else { const k = a * 16, s = Math.floor(k), ray = .3 + .26 * (1 - Math.abs(k - s - .5) * 2); c = d < ray ? s % 2 ? '#ffe9a8' : '#ffd0e2' : dith && d < ray + .06 ? '#a8b8f4' : d > .6 ? '#5f4f9a' : '#7f8ce4'; if (Math.abs(d - ray) < .014) c = '#5f4f9a'; }
    p.dot(X + x, Y + y, c);
  }
  p.g.globalAlpha = .3; for (const x of [-96, -84, 40, 60]) p.poly([[X + x, Y + 26], [X + x + 7, Y + 26], [X + x + 36, Y - 26], [X + x + 29, Y - 26]], '#ffffff'); p.g.globalAlpha = 1;
}
function clPaintTable() {                 // a pearl table top resting on a little cloud
  const p = new Px(56, 40); for (const [x, y, r] of [[13, 33, 6], [43, 33, 6], [21, 31, 8], [35, 31, 8], [28, 33, 8]]) p.ball(x, y, r, r * .72, CL_WHITE, .2); p.flat(28, 21, 25, 7.6, '#e0a43c'); p.flat(28, 19.6, 25, 7.4, '#ffe08a'); p.flat(28, 19, 23.4, 6.6, '#cdbdf0'); p.flat(27, 18.6, 21, 5.6, '#f0e6fc'); p.flat(28, 18.6, 12, 3.4, '#ffc4dc'); p.flat(28, 18.6, 10, 2.6, '#b8dcff'); p.rect(12, 16, 8, 1, '#ffffff').rect(10, 18, 4, 1, '#ffffff'); return p.outline().c;
}
function clPaintCauldron() {              // a deep blue pot with a golden rim and a moon on it
  const p = new Px(56, 56); for (const x of [12, 40]) p.ball(x + 2, 50, 4, 3, '#ffd05a', .2); p.ball(28, 31, 24, 18, '#7468d4', .1); p.atop(() => { for (const [x, y] of [[10, 30], [14, 40], [40, 28], [45, 36], [37, 43], [20, 45], [18, 26]]) p.rect(x, y, 1, 1, '#ffffff').rect(x - 1, y, 3, 1, '#c8c0ff'); });
  p.flat(28, 17, 23.6, 7, '#c8842e'); p.flat(28, 16.4, 23.4, 6.2, '#ffd86a'); p.flat(28, 17, 20, 4.6, '#241a4a'); clMoon(p, 27, 35, 8, '#ffe08a'); clStar(p, 31, 33, 4, '#ffd0e4'); for (const x of [4, 52]) p.ball(x, 27, 3, 4, '#ffd05a', .2); return p.outline().c;
}
function clPaintScope() {                 // a golden telescope for finding new islands
  const p = new Px(64, 74); for (const [a, b] of [[14, 70], [30, 72], [46, 70]]) for (let i = 0; i < 34; i++) p.rect(30 + (a - 30) * i / 34, 38 + (b - 38) * i / 34, 3, 2, i % 9 ? '#a8784f' : '#ffd05a');
  for (let i = 0; i < 42; i++) { const r = i < 10 ? 3 : i < 26 ? 5 : 7, x = 12 + i, y = 46 - i * .72; p.rect(x, y - r, 2, r * 2, '#8a70d8').rect(x, y - r, 2, r * .6, '#c8b4ff').rect(x, y + r * .4, 2, r * .6, '#5f48a8'); if ([10, 26, 40, 41].includes(i)) p.rect(x, y - r - 1, 2, r * 2 + 2, '#ffd86a'); } p.flat(54, 16, 2.4, 6.6, '#c8f0ff'); p.ball(31, 38, 3.4, 3.4, '#ffd05a', .3); clStar(p, 30, 32, 3.6); return p.outline().c;
}
function clPaintStars() {                 // a basket of fallen stars beside a cloud cushion
  const p = new Px(74, 50); for (const [x, y, r] of [[50, 40, 9], [64, 41, 7], [40, 42, 7], [57, 36, 9]]) p.ball(x, y, r, r * .7, CL_PINK, .3); clMoon(p, 58, 36, 5, '#fff0b8');
  clStar(p, 14, 18, 9); clStar(p, 27, 16, 9, '#ff9cc8', '#ffe0ee'); clStar(p, 21, 11, 9, '#8fd8ff', '#e8faff'); clStar(p, 8, 23, 6, '#a8eab0', '#f0fff0'); clStar(p, 34, 22, 7); p.poly([[2, 24], [40, 24], [35, 46], [7, 46]], '#d8a468'); for (let y = 26; y < 45; y += 4) for (let x = 4 + (y / 4 & 1) * 3; x < 37; x += 6) if (x > 3 + (y - 24) * .24 && x < 36 - (y - 24) * .24) p.rect(x, y, 4, 2, '#f4cc90').rect(x, y + 2, 4, 1, '#a87440'); p.rect(1, 23, 40, 3, '#f4cc90').rect(1, 23, 40, 1, '#fff0c8'); return p.outline().c;
}
function clPaintFront() {                 // shadowy cloud puffs and hanging stars close to the camera
  const p = new Px(664, 270), R = seeded(4); for (let x = 0; x < 664; x += 11) { const e = Math.min(x, 664 - x), r = 3 + Math.max(0, 80 - e) * .11 + R() * 2; p.flat(x, -1, r * 1.6, r, '#6f5fb0'); p.flat(x - 1, -3, r * 1.4, r * .8, '#8a7ac8'); } for (const [x, l] of [[44, 26], [92, 14], [574, 14], [620, 27]]) { p.rect(x, 0, 1, l, '#6f5fb0'); clStar(p, x + .5, l + 4, 5, '#d8a848', '#f0d080'); } return p.c;
}
function clBar(g2, w, h, t) {             // the counter while you make a potion
  const p = new Px(g2); ['#6a68cc', '#9484e0', '#c4a0ea', '#f0b8e0', '#ffd8c8'].forEach((c, i) => p.rect(0, i * 23, w, 24, c)); CL_BOW.forEach((c, k) => { for (let i = 0; i < 90; i++) { const a = Math.PI + i / 89 * Math.PI, r = 104 - k * 4; p.rect(120 + Math.cos(a) * r - 2, 116 + Math.sin(a) * r, 5, 5, c); } });
  for (let i = 0; i < 16; i++) if (Math.sin(t * 1.8 + i * 2) > -.2) p.rect((i * 67) % w, 5 + (i * 23) % 50, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#ffffff'); if (art.cl_c3) for (let i = 0; i < 3; i++) g2.drawImage(art[i % 2 ? 'cl_c2' : 'cl_c3'], Math.round((i * 110 + t * 5) % (w + 70) - 66), 22 + i * 22);
  p.rect(0, 112, w, 38, '#ecdff8').rect(0, 112, w, 2, '#ffffff').rect(0, 117, w, 2, '#ffd05a').rect(0, 119, w, 1, '#a08cd0'); for (let i = 4, k = 0; i < w; i += 20, k++) p.rect(i, 126, 13, 24, '#8a70b8').rect(i + 1, 127, 11, 23, CL_BOW[k % 7]).rect(i + 2, 128, 2, 22, mix(CL_BOW[k % 7], '#ffffff', .6)); return p;
}

/* ───────── What cats wear in the sky. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
const CL_GLOW = ['#ff9cc8', '#8fd8ff', '#ffe08a', '#c0a0ff', '#9cecb4'];
// A long cape: all of it from behind, and just the edges and a star clasp from the front
function clCape(p, x, y, fx, back, c) {
  if (back) { p.poly([[x - 8, y + 19], [x + 8, y + 19], [x + 13, y + 38], [x - 13, y + 38]], c[2]); p.poly([[x - 8, y + 19], [x - 4, y + 19], [x - 7, y + 38], [x - 13, y + 38]], c[3]); p.rect(x - 13, y + 36, 26, 2, '#ffe08a'); for (const [a, b] of [[-5, 25], [4, 23], [0, 30], [8, 32], [-8, 32]]) p.rect(x + a - 1, y + b, 3, 1, '#fff0b8').rect(x + a, y + b - 1, 1, 3, '#fff0b8'); return; }
  for (const s of [-1, 1]) { p.poly([[x + s * 6, y + 18], [x + s * 11, y + 20], [x + s * 16, y + 37], [x + s * 11, y + 38]], c[s > 0 ? 1 : 2]); p.rect(x + s * 13.5 - 2.5, y + 36, 5, 2, '#ffe08a'); } p.ball(x, y + 19, 9, 2.4, '#fff6ff', .5); clStar(p, x + fx * .5, y + 21, 4);
}
Object.assign(WARDROBE, {
  // a cloud keeper's cap: a real puff of cloud with a golden badge
  cl_keeper(p, x, y, fx, back) { for (const [a, b, r] of [[-7, 0, 5], [7, 0, 5], [-3, -4, 5.6], [4, -4, 5.6]]) p.ball(x + a, y + b, r, r * .85, CL_WHITE, .4); p.rect(x - 11, y + 3, 22, 3, '#4f7fd0').rect(x - 11, y + 3, 22, 1, '#8fbcf4'); if (!back) { p.ball(x + fx * 2, y + 6, 8, 1.8, '#3f64b0', .4); clStar(p, x + fx, y + 1, 4); } },
  // a star prince's crown and cape
  cl_prince(p, x, y, fx, back, c) { clCape(p, x, y, fx, back, c); p.poly([[x - 9, y + 4], [x - 11, y - 6], [x - 5, y - 1], [x, y - 9], [x + 5, y - 1], [x + 11, y - 6], [x + 9, y + 4]], '#ffc83f'); p.poly([[x - 9, y + 4], [x - 11, y - 6], [x - 5, y - 1], [x - 4, y + 4]], '#ffe89a'); p.rect(x - 9, y + 2, 18, 3, '#e8a030').rect(x - 9, y + 2, 18, 1, '#fff0b8'); clStar(p, x, y - 11, 4.6); for (const s of [-1, 1]) p.ball(x + s * 11, y - 7, 1.8, 1.8, '#ff8fc0', .4); if (!back) p.rect(x + fx - 1, y + 2, 3, 3, '#6fc4ff').dot(x + fx - 1, y + 2, '#ffffff'); },
  // a princess's tall pointed hat, with a floating ribbon
  cl_princess(p, x, y, fx, back, c) { const s = fx ? -1 : 1; for (let i = 0; i < 24; i++) p.rect(x + s * (4 + i * .55 + Math.sin(i / 4) * 2), y - 17 + i * 1.5, 3, 2, i % 2 ? '#fff6ff' : '#e4d4fa'); p.poly([[x - 8, y + 4], [x + 8, y + 4], [x + s * 3, y - 19]], c[2]); p.poly([[x - 8, y + 4], [x - 2, y + 4], [x + s * 3, y - 19]], c[3]); for (const [a, b] of [[-3, 0], [2, -4], [0, -9]]) p.rect(x + a, y + b, 2, 1, '#fff6d0'); p.rect(x - 9, y + 3, 18, 3, '#ffd86a').rect(x - 9, y + 3, 18, 1, '#fff6c8'); if (!back) clStar(p, x + fx, y + 4, 3.6, '#ff9cc8'); },
  // a moon painter's beret, with a brush and spots of paint
  cl_painter(p, x, y, fx, back, c) { p.ball(x + 1, y, 13, 5, c, .3); p.rect(x - 8, y + 3, 16, 2, c[1]).rect(x + 1, y - 7, 2, 3, c[1]); if (back) return; clMoon(p, x - 5 + fx, y, 3.6, '#ffe08a'); for (const [a, b, i] of [[-5, 24, 0], [4, 27, 1], [-3, 32, 2], [5, 33, 3]]) p.ball(x + a, y + b, 1.6, 1.4, CL_GLOW[i], .3); for (let i = 0; i < 13; i++) p.rect(x + 11 + i * .35, y + 33 - i, 2, 1, i > 9 ? '#ffe08a' : i > 8 ? '#dfe6f4' : '#a8703f'); p.ball(x + 15.6, y + 19.6, 2, 2.4, '#ffe89a', .5); p.ball(x - 11, y + 31, 5.4, 4, '#e8c08a', .3); for (const [a, b, i] of [[-13, 30, 0], [-10, 29, 1], [-11, 33, 3]]) p.rect(x + a, y + b, 2, 2, CL_GLOW[i]); },
  // a dream collector's sleepy hat, and a jar with a dream glowing inside
  cl_dreamer(p, x, y, fx, back, c) { const s = fx ? -1 : 1; p.ball(x, y, 10, 6.4, c, .2); for (let i = 0; i < 16; i++) p.ball(x + s * (2 + i * .95), y - 5 + (i / 6) ** 2.6, 5 - i * .22, 4 - i * .16, i % 5 > 2 ? '#fff6e8' : c, .2); p.rect(x - 11, y + 2, 22, 4, '#fff6ff').rect(x - 11, y + 5, 22, 1, '#d0bce8'); clStar(p, x + s * 18, y + 10, 5); if (back) return; const X = x + 10, Y = y + 30; p.rect(X - 5, Y - 4, 10, 10, '#a8d8f4').rect(X - 4, Y - 3, 8, 8, '#4a4a9c').rect(X - 4, Y - 7, 8, 3, '#d8a468'); p.ball(X, Y + 1, 3, 3, c === 0 ? '#fff' : '#ffb8e0', .5); p.rect(X - 1, Y, 2, 2, '#ffffff').rect(X - 4, Y - 3, 1, 5, '#ffffff'); },
  // a rainbow weaver: a warm rainbow scarf and a little rainbow on a headband
  cl_weaver(p, x, y, fx, back) { CL_BOW.slice(0, 6).forEach((c, i) => p.rect(x - 9, y + 17 + i * .8, 18, 1, c)); if (!back) for (let i = 0; i < 14; i++) p.rect(x + 2, y + 21 + i, 6, 1, CL_BOW[(i >> 1) % 7]); if (!back) p.rect(x + 2, y + 35, 1, 2, '#fff6ff').rect(x + 4, y + 35, 1, 2, '#fff6ff').rect(x + 6, y + 35, 1, 2, '#fff6ff'); CL_BOW.slice(0, 5).forEach((c, k) => { for (let i = 0; i <= 50; i++) { const a = Math.PI + i / 50 * Math.PI, r = 12 - k * 1.5; p.rect(x + Math.cos(a) * r - 1, y + 3 + Math.sin(a) * r, 2, 2, c); } }); for (const s of [-1, 1]) for (const [a, r] of [[-2, 3], [2, 3], [0, 3.4]]) p.ball(x + s * 9 + a, y + 3, r, r * .8, CL_WHITE, .6); },
  // a sky racer: see-through rainbow glider wings and star goggles
  cl_glider(p, x, y, fx, back, c) { p.g.globalCompositeOperation = back ? 'source-over' : 'destination-over'; for (const s of [-1, 1]) for (const [a, b, i] of [[24, 13, 1], [22, 26, 0], [18, 36, 3]]) { p.poly([[x + s * 5, y + 24], [x + s * a, y + b - 3], [x + s * (a + 2), y + b + 5]], ramp(CL_GLOW[i])[2]); p.poly([[x + s * 7, y + 24], [x + s * a, y + b - 1], [x + s * (a + .5), y + b + 2]], ramp(CL_GLOW[i])[4]); } p.g.globalCompositeOperation = 'source-over'; p.ball(x, y, 9.5, 6, c, .2); p.rect(x - 11, y + 2, 22, 3, c[1]); if (!back) for (const s of [-1, 1]) { p.ball(x + fx + s * 5.4, y + 2, 4.8, 4, '#ffd86a', .3); p.flat(x + fx + s * 5.4, y + 2, 3.2, 2.6, '#8fd8ff'); p.rect(x + fx + s * 5.4 - 2, y, 2, 1, '#ffffff'); } else p.rect(x - 1, y + 19, 3, 10, '#ffd86a'); },
});
const CL_CLOTHES = [
  () => ({ wear: { k: 'coat', c: any('#5f94e0', '#6fc0d8'), e: '#ffe08a' }, hat: 'cl_keeper' }),
  () => ({ wear: { k: 'coat', c: any('#7a5fd0', '#3f6fc0'), e: '#ffe08a' }, hat: 'cl_prince', hatColor: any('#d95f9a', '#5a58c8') }),
  () => ({ wear: { k: 'dress', c: any('#ff9cc4', '#a88cf0', '#7fc8f4'), d: '#ffe89a', e: '#fff6ff' }, hat: 'cl_princess', hatColor: any('#f07fb4', '#9a78e8', '#5fb0ec') }),
  () => ({ wear: { k: 'cardigan', c: any('#fff0dc', '#d8e6fa'), d: '#b8a0f0', e: '#ff9cc8' }, hat: 'cl_painter', hatColor: any('#e0607f', '#5f70d0') }),
  () => ({ wear: { k: 'stripes', c: any('#b8d8ff', '#ffd0e4'), d: '#ffffff' }, hat: 'cl_dreamer', hatColor: any('#7f8cf0', '#e884bc') }),
  () => ({ wear: { k: 'sweater', c: any('#fff4f8', '#8f9af0'), d: '#ffd86a' }, hat: 'cl_weaver' }),
  () => ({ wear: { k: 'flight', c: any('#e8788f', '#4fa8b8'), d: '#ffd86a' }, hat: 'cl_glider', hatColor: any('#a8604a', '#5a5aa8') }),
];

/* ───────── Someone who is definitely a cat ───────── */
// 1: a shy little cloud. It rains whenever somebody is nice to it
const clShyCloud = blender('cl_shycloud', (p, o) => {
  const b = o.bob, wet = o.happy, X = o.x + o.side, q = wet ? ['#7f88c8', '#9aa4dc', '#bcc8f0', '#d8e2fc', '#ffffff'] : ['#9aa0d4', '#b8bee8', '#dce2fa', '#f4f8ff', '#ffffff'];
  // rain, and the puddle it is trying to hide
  if (wet || o.blink) { p.flat(o.x, 64, wet ? 17 : 10, 2.6, '#6fb4ec'); p.flat(o.x - 2, 63.4, wet ? 11 : 6, 1.4, '#b8e4ff'); }
  for (const s of [-1, 1]) { p.rect(o.x + s * 6 - 1, 53, 3, 8 - Math.max(0, s * o.step) * 2, '#8a7ac0'); p.ball(o.x + s * 6 + (o.side ? Math.sign(o.side) : 0), 62 - Math.max(0, s * o.step) * 2, 4, 2.4, '#ff8fb4', .3); }
  if (wet) for (const [x, y] of [[-15, 55], [-10, 59], [0, 56], [11, 58], [15, 54], [-1, 61]]) { p.rect(o.x + x, y, 2, 3, '#5fa8ec').dot(o.x + x, y - 1, '#a8dcff'); }
  for (const [x, y, r] of [[-15, 44, 7], [15, 44, 7], [-8, 47, 8], [8, 47, 8], [-11, 34, 9], [11, 34, 9], [0, 30, 10], [0, 40, 13]]) p.ball(o.x + x, y + b, r, r * .88, q, .5);
  // a striped sock, tied on for a tail
  if (o.side <= 0 || o.back) for (let i = 0; i < 12; i++) p.ball(o.x + 20 + Math.sin(i / 3) * 2, 47 + b - i * 1.5, 2.4, 2, i % 4 < 2 ? '#f0a050' : '#fff0d8', .2); else for (let i = 0; i < 12; i++) p.ball(o.x - 20 - Math.sin(i / 3) * 2, 47 + b - i * 1.5, 2.4, 2, i % 4 < 2 ? '#f0a050' : '#fff0d8', .2);
  if (!o.back) { const y = 38 + b; for (const s of [-1, 1]) { if (wet) p.rect(X + s * 6 - 2, y, 1, 2, '#3a3468').rect(X + s * 6 - 1, y - 1, 3, 1, '#3a3468').rect(X + s * 6 + 2, y, 1, 2, '#3a3468'); else if (o.blink) p.rect(X + s * 6 - 2, y + 1, 5, 1, '#3a3468'); else { p.flat(X + s * 6, y, 2.6, 3.4, '#3a3468'); p.rect(X + s * 6 - 1, y - 2, 2, 2, '#ffffff'); } p.flat(X + s * 10, y + 5, 3, 1.8, wet ? '#ff7fa8' : '#ffb0cc'); } p.rect(X - 1, y + 4, 3, 2, '#ff7f9c'); p.rect(X - 3, y + 7, 3, 1, '#3a3468').rect(X + 1, y + 7, 3, 1, '#3a3468').rect(X, y + 6, 1, 1, '#3a3468'); penWhiskers(p, X, y + 6, 12, '#5a3a8a'); }
  clipEars(p, o.x, 22 + b, 12, '#7a5a9c');
}, ['Meow. *drip drip*', 'Rumble... er, purr!', 'I only rain when shy.', 'Cats are fluffy. Like me!'], 'hum');
// 2: a sleepy moon that rolled out of the sky for a snack
const clMoonCat = blender('cl_mooncat', (p, o) => {
  const b = o.bob, X = o.x + o.side, y = 40 + b, q = ['#c08a4a', '#e8b860', '#ffe08a', '#fff0b4', '#fffbe0'];
  for (const s of [-1, 1]) { p.rect(o.x + s * 6 - 1, 56, 3, 5, '#c08a4a'); p.ball(o.x + s * 6, 62 - Math.max(0, s * o.step) * 2, 4.4, 2.6, '#7f8cf0', .3); p.ball(o.x + s * 19, y + 5 + s * o.step, 3, 4.4, q); } p.ball(o.x, y, 19, 18, q, .3);
  for (const [a, c, r] of [[-12, -8, 2.6], [11, -10, 2], [13, 7, 2.8], [-9, 12, 2]]) { p.flat(o.x + a, y + c, r, r * .8, '#e0ac58'); p.flat(o.x + a + .5, y + c + .6, r * .7, r * .5, '#f4cc78'); }
  const s = o.side > 0 ? -1 : 1; for (let i = 0; i < 9; i++) p.rect(o.x + s * (18 + i * .6), y + 10 - i * 1.6, 3, 2, '#c8a0e0'); clStar(p, o.x + s * 23, y - 6, 4.6, '#c8a0e0', '#f0dcff');
  if (!o.back) { for (const d of [-1, 1]) { const x = X + d * 7; if (o.blink || o.happy) p.rect(x - 3, y - 1, 1, 1, '#4a3468').rect(x - 2, y, 5, 1, '#4a3468').rect(x + 3, y - 1, 1, 1, '#4a3468'); else { p.flat(x, y, 3.4, 3.6, '#ffffff'); p.flat(x, y + 1, 2, 2.4, '#4a3468'); p.rect(x - 4, y - 4, 8, 3, '#e8b860').rect(x - 4, y - 1, 8, 1, '#a8703f'); } p.flat(X + d * 12, y + 6, 2.6, 1.6, '#ffa08c'); }
    p.flat(X, y + 6, 6.4, 4, '#fff8ec'); p.rect(X - 6, y + 9, 12, 1, '#d0b090'); p.rect(X - 1, y + 3, 3, 2, '#ff7f9c'); p.rect(X - 2, y + 6, 2, 1, '#4a3468').rect(X + 1, y + 6, 2, 1, '#4a3468').dot(X, y + 5, '#4a3468'); for (const d of [-1, 1]) p.rect(d > 0 ? X + 6 : X - 13, y + 4, 8, 1, '#4a3468').rect(d > 0 ? X + 6 : X - 12, y + 7, 7, 1, '#4a3468'); }      // a cardboard cat nose on a string
  clipEars(p, o.x, 25 + b, 13, '#5a5aa8');
}, ['Meow. Not a moon.', 'Purr... zzz... huh?', 'All cats glow. Right?', 'Moo-n. I mean mew!'], 'boop', 1.2);

MORE_CAFES[20] = {
  name: 'Cloud castle café', blurb: 'A magic castle at the top of the sky', W: 568, start: 290,
  jars: [['milk', 22, 45], ['honey', 57, 45], ['cl_fluff', 92, 45], ['cl_peach', 36, 78], ['cl_blueberry', 71, 78], ['cl_lavender', 106, 78], ['cl_starfruit', 50, 111], ['cl_moonsugar', 85, 111], ['cl_rainbow', 120, 111]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[82, 212], [180, 258], [290, 212], [400, 258], [492, 212]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [400],
  cauldron: 416, station: 348, counter: { x: 510, l: 460, r: 568 }, homes: { taker: { x: 214, y: 148 }, gather: { x: 112, y: 148 }, mixer: { x: 318, y: 138 }, server: { x: 548, y: 146 }, finisher: { x: 474, y: 140 } },
  blocks: [[380, 114, 72, 14], [460, 114, 108, 15], [12, 250, 50, 20], [506, 250, 62, 20]], furniture: [{ y: 262, x: 8, top: 198, art: 'cl_scope' }, { y: 266, x: 494, top: 220, art: 'cl_stars' }], door: { x: 166, y: 125, back: true }, lanterns: [[197, 6], [381, 6], [127, 4]], windowLight: [[289, 56, 100], [166, 84, 46], [514, 50, 46]], plants: [[290, 208, 110, '#8f6fc8']],
  recipes: [
    { id: 'cl_firstfluff', name: 'First Fluff', items: ['milk', 'cl_fluff', 'honey'], cup: 'cl_puffcup', top: 'cl_cotton', color: '#ffc4dc', from: 0 },
    { id: 'cl_peachdawn', name: 'Peach Sunrise', items: ['cl_peach', 'milk', 'cl_fluff'], cup: 'teacup', top: 'cl_mooncookie', color: '#ffa87c', from: 2 },
    { id: 'cl_bluefloat', name: 'Blue Sky Float', items: ['cl_blueberry', 'cl_blueberry', 'milk', 'honey'], cup: 'cl_tulip', top: 'cl_cotton', color: '#7fb4f8', from: 5 },
    { id: 'cl_sleepymoon', name: 'Sleepy Moon Milk', items: ['cl_lavender', 'cl_lavender', 'milk', 'honey', 'cl_moonsugar'], cup: 'teacup', top: 'cl_mooncookie', color: '#b89cf4', from: 9 },
    { id: 'cl_starwish', name: 'Shooting Star Wish', items: ['cl_starfruit', 'cl_starfruit', 'cl_peach', 'cl_moonsugar', 'honey'], cup: 'cl_tower', top: 'stardust', color: '#ffd84f', ice: 2, from: 13 },
    { id: 'cl_overbow', name: 'Over the Rainbow', items: ['cl_rainbow', 'cl_rainbow', 'cl_blueberry', 'cl_starfruit', 'cl_peach', 'cl_fluff', 'milk'], cup: 'cl_tulip', top: 'cl_candybow', color: '#7fe0b0', from: 18 },
    { id: 'cl_dreamcome', name: 'Dreams Come Mew', items: ['milk', 'honey', 'cl_fluff', 'cl_peach', 'cl_blueberry', 'cl_lavender', 'cl_starfruit', 'cl_moonsugar', 'cl_rainbow'], cup: 'cl_puffcup', top: 'cl_candybow', color: '#e08cf0', from: 23 },
  ],
  cups: ['cl_puffcup', 'teacup', 'cl_tulip', 'cl_tower'], tops: ['cl_cotton', 'cl_mooncookie', 'stardust', 'cl_candybow'], guests: [cats(CL_CLOTHES, 6, ['Purrr...', 'So fluffy!', 'I caught a dream!', 'Mew! A rainbow!', 'Make a wish!']), clShyCloud, clMoonCat],
  shop: ['cl_lavender', 'cl_starfruit', 'cl_moonsugar', 'cl_rainbow'],     // ingredients to buy, cheapest first
  crew: {   // the cloud castle helper team
    taker: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'dress', c: '#ff9cc4', d: '#ffe89a', e: '#fff6ff' }, hat: 'cl_princess', hatColor: '#9a78e8', bob: 1 },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'stripes', c: '#b8d8ff', d: '#ffffff' }, hat: 'cl_dreamer', hatColor: '#7f8cf0' },
    mixer: { animal: 'cat', fur: 'grey', pattern: 'bicolor', wear: { k: 'cardigan', c: '#fff0dc', d: '#b8a0f0', e: '#ff9cc8' }, hat: 'cl_painter', hatColor: '#e0607f', fold: 1, eyes: '#ffb84a' },
    server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'coat', c: '#5f94e0', e: '#ffe08a' }, hat: 'cl_keeper', eyes: '#9be86a' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'coat', c: '#7a5fd0', e: '#ffe08a' }, hat: 'cl_prince', hatColor: '#d95f9a', fluff: 1, eyes: '#6fc4ff' },
  },
  paint: () => ({ room: clPaintRoom(), table: clPaintTable(), cauldron: clPaintCauldron(), cl_scope: clPaintScope(), cl_stars: clPaintStars(), front: clPaintFront(), ...clPaintSky() }), view: clDrawView, bar: clBar, fire: 'plate', plate: '#ffc85a', brew: '#ff9cd8',
  // little stars jump under the pot to keep it warm
  live(g, p, t) { for (let i = 0; i < 6; i++) clStar(p, 394 + i * 9, 114 - Math.abs(Math.sin(t * 2.2 + i * 1.7)) * 4, 4.4, i % 2 ? '#ffd85a' : '#ffa8c8'); },
  drawCandle(p, x, y, t) { const f = Math.round(Math.sin(t * 2 + x) * 1.4); p.rect(x - 2, y, 5, 2, '#d8a03c').rect(x - 2, y, 5, 1, '#fff0b8'); clStar(p, x + .5, y - 6 + f, 4.4); },       // a tiny star floating over its stand
  drawLamp(p, x, y, s) { p.rect(x, 12, 1, y - 2, '#8a70b8'); clMoon(p, x + s, y + 16, 8, '#ffe08a'); p.rect(x + s + 3, y + 10, 1, 5, '#8a70b8'); clStar(p, x + s + 3.5, y + 17, 3.4, '#ff9cc8'); },
  // sparkles float through the room
  air(g, p, t) { for (let i = 0; i < 20; i++) { const a = Math.sin(t * .9 + i * 2.1); if (a < 0) continue; const x = 14 + (i * 83 + t * (2 + i % 3)) % 540, y = 122 + (i * 47) % 136 - (t * 2 + i * 5) % 12; g.globalAlpha = a * .8; p.rect(x - 1, y, 3, 1, i % 3 ? '#ffffff' : '#ffe89a').rect(x, y - 1, 1, 3, i % 3 ? '#ffffff' : '#ffe89a'); } g.globalAlpha = 1; },
  ambient: '#b4a6d4', warm: .62, sky: '#ffd8e8', floor: '#8478a8', fireLight: '#ffb45a', lampLight: '#ffd070', lampPool: '#c08a60', candleLight: '#ffe08a', candlePool: '#a87a50', lampGlow: .26, fly: null,
  rush: { come: 'Rush hour! The star ferry is here.', go: 'The star ferry is sailing home. Great work!', fx: 'bell' },
  // slow floating chords, music box notes, a soft high wind, chimes and now and then a tiny rain shower
  sound: { chords: [[41, 53, 60, 64, 67], [43, 55, 59, 62, 69], [40, 52, 59, 62, 67], [45, 57, 60, 64, 71]], scale: [72, 74, 76, 77, 79, 83, 84, 86, 88], step: .5, every: 12, pad: true, lead: ['sine', 2.6, .036], busy: [.5, .2], wind: .06,
    nature(S, A, t, b) { if (b % 18 === 2) wave(S, A, t, 240, 900, 6.5, .08); if (b % 12 === 7 && Math.random() < .6) [1568, 1976, 2349, 2637].forEach((f, i) => S.tone('nature', f, t + i * .11, .9, .007, 'sine')); if (b % 48 > 38) for (let i = 0; i < 3; i++) S.hiss('nature', t + Math.random() * .45, .03, .035, 2600 + Math.random() * 1600, 3); } },
};
