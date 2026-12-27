'use strict';
/* Cat Potion Café: café 13, a desert oasis café under a big striped canopy. Dunes and camels outside, a cool blue pool inside. */

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  ds_date(p) { for (let i = 0; i < 8; i++) p.rect(3 + i * 1.7, 5 - Math.sin(i / 7 * Math.PI) * 2, 2, 1, '#a8854a'); for (const [x, y, c] of [[5, 9, '#8a4426'], [14, 9, '#7a3a24'], [10, 14, '#9a5230']]) { p.ball(x, y, 3.6, 5, c, .4); p.rect(x - 1, y - 5, 3, 2, '#d9b878'); p.rect(x - 2, y - 2, 1, 4, '#f0b080').rect(x + 1, y, 1, 3, '#5a2a20'); } },
  ds_blossom(p) { leafShape(p, 4, 17, .1, -1.1, '#4f9a4a'); leafShape(p, 15, 17, .1, -1, '#6fb558'); petals(p, 10, 9, 5, 4.8, 3.2, '#fffaf0', '#ffc83f'); for (const [x, y] of [[8, 8], [12, 8], [10, 11], [10, 6]]) p.dot(x, y, '#ff9a2e'); p.ball(4, 5, 2.2, 2.4, '#fff4e0', .4); },
  ds_fig(p) { p.poly([[8, 3], [11, 3], [13, 9], [6, 9]], '#7a4f9a'); p.ball(8.5, 12, 6.5, 6.4, '#7a4a9a', .2); p.rect(8, 1, 2, 3, '#7fa04a'); for (const x of [5, 8, 11]) p.rect(x, 8, 1, 7, '#a878c8'); p.ball(14.5, 14.5, 4.6, 4.6, '#e8dcb0', .6); p.flat(14.5, 14.5, 3.6, 3.6, '#e85a6a'); for (const [x, y] of [[13, 13], [15, 12], [16, 15], [14, 16], [12, 15]]) p.dot(x, y, '#ffe4a0'); },
  ds_pear(p) { p.ball(7, 12, 5.4, 6.8, '#e83f7a', .2); p.ball(14.5, 13, 4.2, 5.4, '#ff6a5a', .2); for (const [x, y] of [[4, 5], [7, 4], [10, 5]]) p.poly([[x - 1, y + 2], [x + 2, y + 2], [x, y - 3]], '#ffd84a'); for (const [x, y] of [[5, 10], [9, 9], [7, 13], [4, 15], [10, 15], [14, 11], [16, 14], [13, 16]]) p.rect(x, y, 1, 1, '#fff0c0'); leafShape(p, 14, 8, .1, -.4, '#7ac060'); },
  ds_pome(p) { p.ball(9.5, 11.5, 7.6, 7.4, '#d83a48', .1); p.poly([[7, 5], [6, 1], [9, 3], [10, 0], [12, 3], [14, 1], [13, 5]], '#e8604a'); p.flat(11.5, 13, 4.8, 4.4, '#ffe8c4'); for (const [x, y] of [[9, 11], [12, 10], [14, 12], [9, 14], [12, 13], [14, 15], [11, 16]]) { p.rect(x, y, 2, 2, '#b8183a').dot(x, y, '#ff8a9a'); } },
  ds_pista(p) { for (const [x, y] of [[6, 7], [14, 8], [9, 14]]) { p.ball(x, y, 4.6, 4, '#ecd2a0', .3); p.flat(x + .5, y - 1, 3, 1.9, '#7a4a5a'); p.ball(x + .5, y - 1.4, 2.6, 1.6, '#9ed04a', .4); p.rect(x - 2, y + 2, 4, 1, '#c8a470'); } },
  ds_petals(p) { for (const [x, y, c] of [[6, 13, '#ff7a9a'], [13, 14, '#f05a80'], [10, 8, '#ff9ab0'], [16, 8, '#ffb4c4'], [4, 7, '#f0688c']]) { p.ball(x, y, 3.2, 2.5, c, .4); p.rect(x - 1, y - 1, 2, 1, '#ffe0e6'); } },
  // a cookie shaped like a camel, with a sugar saddle
  ds_cookie(p) { p.ball(8, 11, 5.6, 3.8, '#dca05a', .4); p.ball(8, 7, 3, 3.2, '#dca05a', .5); p.rect(4, 13, 2, 6, '#c98a48').rect(10, 13, 2, 6, '#c98a48'); p.poly([[12, 12], [16, 9], [16, 4], [14, 4], [14, 8], [11, 9]], '#dca05a'); p.ball(16, 4, 3, 2, '#e8b06a', .4); p.rect(6, 7, 5, 4, '#ff6f8a').rect(6, 7, 5, 1, '#fff4e4').rect(6, 10, 5, 1, '#6fd8d0'); p.dot(16, 3, '#4a2a24'); },
  // a tiny paper palm tree on a stick
  ds_palmpick(p) { for (let i = 0; i < 13; i++) p.rect(10 + Math.sin(i / 5), 19 - i, 2, 1, i % 3 ? '#c98a4a' : '#8a5a34'); for (const [dx, dy] of [[-1, -.1], [1, -.1], [-.7, -.6], [.7, -.6]]) for (let i = 0; i < 9; i++) p.rect(10 + dx * i, 6 + dy * i + i * i * .07, 2, 2.6 - i * .18, i % 2 ? '#5cc060' : '#3f9a52'); p.ball(9, 8, 1.6, 1.6, '#e8823a', .4); p.ball(12, 8, 1.6, 1.6, '#d9682e', .4); },
});
Object.assign(CUP_SHAPE, { ds_glass: t => .25 - .075 * Math.sin(Math.min(1, t * 1.15) * Math.PI) + .07 * t, ds_brass: t => t < .16 ? .12 + (.16 - t) * 1.1 : .16 + .25 * Math.sqrt((t - .16) / .84) });
Object.assign(CUP_LINE, { ds_glass: .76, ds_brass: .76 });
Object.assign(CUP_TINT, { ds_glass: ['#f4fff4', '#bfe8dc', '#7fbab0'], ds_brass: ['#ffe9a0', '#e0a848', '#a86a2c'] });
Object.assign(MORE_NAMES, { ds_date: 'dates', ds_blossom: 'orange blossom', ds_fig: 'figs', ds_pear: 'prickly pear', ds_pome: 'pomegranate', ds_pista: 'pistachios', ds_petals: 'rose petals', ds_cookie: 'camel cookie', ds_palmpick: 'paper palm', ds_glass: 'tea glass', ds_brass: 'brass goblet' });
// Gold patterns go on top of the two desert cups
const ds_plainCup = drawCup;
drawCup = function (g, kind, cx, by, H, ...more) {
  ds_plainCup(g, kind, cx, by, H, ...more); if (kind !== 'ds_glass' && kind !== 'ds_brass') return; const p = new Px(g), f = CUP_SHAPE[kind], u = Math.max(1, Math.round(H * .035));
  const band = (t, c) => { const w = Math.round(f(t) * H); p.rect(cx - w, by - t * H, w * 2, u, c); };
  if (kind === 'ds_glass') { band(.99, '#ffd86a'); band(.1, '#ffd86a'); band(.36, '#ffd86a'); if (H > 20) for (let i = -2; i <= 2; i++) { const w = f(.24) * H * .4 * i; p.rect(cx + w - u / 2, by - H * .29, u, u * 3, i % 2 ? '#ff7a6a' : '#ffd86a'); } }
  else { band(.99, '#fff4c0'); band(.18, '#8a5424'); band(.05, '#ffe08a'); if (H > 20) { band(.34, '#c8843a'); for (let i = -2; i <= 2; i++) p.rect(cx + f(.44) * H * .38 * i - u, by - H * .45, u * 2, u * 2, i % 2 ? '#3fb8b0' : '#e8503f'); } }
};

/* ───────── The view: dunes, palms and a camel caravan ───────── */
// A curvy palm tree. h = how tall, s = how long the leaves are
function ds_palm(p, x, y, h, s, lean = .2, a = '#4f9a4a', b = '#2f7048') {
  let X = x; for (let i = 0; i < h; i++) { X = x + lean * i * i / h; const w = Math.max(2, h * .07 + (i < 3 ? 1 : 0)); p.rect(X - w / 2, y - i, w, 1, i % 4 ? '#a8744a' : '#6f4634').rect(X - w / 2, y - i, 1, 1, '#d9a468'); }
  const Y = y - h;
  for (const [dx, up, c] of [[-.8, .75, b], [.8, .75, b], [-.35, 1, b], [.4, 1, b], [-1, .4, a], [1, .4, a], [-.95, .02, a], [.95, .02, a]]) for (let i = 0; i < s; i++) { const k = i / s, fx = X + dx * i, fy = Y - up * i + i * i * .85 / s, len = 1 + Math.sin(Math.min(1, k + .15) * Math.PI) * s * .24; p.rect(fx, fy, 1, len, i % 3 ? c : mix(c, '#1c3a40', .35)).rect(fx, fy, 1, 1, mix(c, '#fff0a0', .45)); }
  for (const d of [-2, 0, 2]) p.ball(X + d, Y + 2, Math.max(1.2, s * .08), Math.max(1.2, s * .09), '#c9682e', .3);
}
// One big dune with a sunny side, a shady side and a wavy edge between them
function ds_dune(p, x, base, h, l, r, lit, shade, R) {
  for (let i = 0; i < h; i++) { const k = i / h, y = base - h + i, L = x - l * k ** 1.5, E = x + r * k ** 1.25, M = x + Math.sin(k * 5) * r * .12 + r * .32 * k; p.rect(L, y, Math.max(1, M - L), 1, lit).rect(M, y, Math.max(1, E - M), 1, shade).rect(M - 1, y, 2, 1, mix(lit, '#fff4c8', .6)); if (i > 4 && i % 3 === 0) for (let n = 0; n < 3; n++) { const X = L + R() * (M - L); p.rect(X, y, 3 + R() * 8, 1, mix(lit, shade, .3)); } }
}
function ds_paintLand() {
  const w = 420, H = 114, R = seeded(130), day = [0, 1, 2, 3].map(() => new Px(w, H)), [sky, back, mid, near] = day;
  fade(sky, 0, 0, w, H, ['#4aa8d8', '#79c0e0', '#b0d4dc', '#f4dcb4', '#ffc888', '#ffb070', '#ffb070', '#ffb070']); sky.flat(120, 38, 15, 15, '#ffe0a0'); sky.ball(120, 38, 10, 10, '#fff6cc', 1);
  for (const [x, y, W] of [[200, 26, 44], [226, 29, 30], [70, 30, 30], [330, 32, 50]]) sky.rect(x, y, W, 1, '#fff0d8').rect(x + 6, y + 1, W * .5, 1, '#ffe0c0');
  // flat-topped rocks far away, then rows of dunes
  for (const [x, W, h] of [[214, 40, 15], [262, 20, 11], [60, 34, 12], [356, 34, 14]]) { back.poly([[x, 62], [x + 5, 62 - h], [x + W - 4, 62 - h], [x + W + 3, 62]], '#c98a8a'); back.poly([[x + W * .6, 62], [x + W * .65, 62 - h], [x + W - 4, 62 - h], [x + W + 3, 62]], '#a8708a'); back.rect(x + 5, 62 - h, W - 9, 1, '#f4b8a0').rect(x + 3, 62 - h * .55, W - 3, 1, '#b87c88'); }
  back.rect(0, 60, w, 54, '#eeb078'); for (const [x, h, l, r] of [[30, 14, 60, 50], [150, 18, 70, 60], [300, 17, 80, 60], [396, 16, 50, 40]]) ds_dune(back, x, 66, h, l, r, '#f8c88c', '#d99478', R);
  mid.rect(0, 74, w, 40, '#eca862'); for (const [x, h, l, r] of [[80, 15, 90, 90], [262, 13, 110, 90], [372, 19, 80, 70]]) ds_dune(mid, x, 76, h, l, r, '#f8bc70', '#cf7f5c', R);
  for (let x = 0; x < w; x++) { const y = 67 - Math.sin(x / 47 + 1) * 3 - Math.sin(x / 19) * 1; mid.rect(x, y, 1, H - y, '#f0b06a').rect(x, y, 1, 1, '#ffe0a0'); }
  for (let i = 0; i < 90; i++) mid.rect(R() * w, 72 + R() * 38, 6 + R() * 12, 1, R() > .5 ? '#ffd08a' : '#d9945a');
  // the oasis: water, reeds, grass and palm trees
  for (let x = 0; x < w; x++) { const y = 84 - Math.sin(x / 31 + 2) * 2; near.rect(x, y, 1, H - y, '#e8a862').rect(x, y, 1, 1, '#ffd898'); } for (let i = 0; i < 80; i++) near.rect(R() * w, 88 + R() * 24, 5 + R() * 12, 1, R() > .5 ? '#ffcf8a' : '#cf8c58');
  near.flat(150, 81, 58, 7, '#6fa050'); near.flat(150, 80, 54, 5.4, '#2f90b8'); near.flat(146, 79, 46, 3.6, '#58c0d8'); near.rect(112, 78, 26, 1, '#c8f4f4').rect(150, 80, 30, 1, '#c8f4f4').rect(124, 82, 18, 1, '#a0e4ec');
  for (let i = 0; i < 40; i++) { const a = R() * TAU, x = 150 + Math.cos(a) * 56, y = 81 + Math.sin(a) * 6; near.rect(x, y - 4 - R() * 3, 1, 6, R() > .5 ? '#4f8f48' : '#86b858'); }
  for (const a of [[64, 86, 42, 19, .25], [80, 87, 27, 14, .2], [228, 86, 40, 18, .2], [246, 88, 28, 14, .3], [318, 100, 52, 20, .2], [380, 100, 40, 18, -.2]]) ds_palm(near, ...a);
  // a little cactus with pink fruit
  for (const [x, y, s] of [[266, 87, 1], [20, 88, 1]]) { near.ball(x, y - 6, 4, 6, '#5fa068', .3); near.ball(x - 5, y - 11, 3, 4, '#6fb074', .3); near.ball(x + 5, y - 12, 3.4, 4.4, '#5fa068', .3); for (const [a, b] of [[-6, -15], [4, -17], [7, -16]]) near.ball(x + a, y + b, 1.4, 1.6, '#f04f86', .4); }
  // the same land again in the colors of starry dusk
  const out = {}; ['sky', 'back', 'mid', 'near'].forEach((k, i) => { const n = new Px(w, H); n.g.drawImage(day[i].c, 0, 0); n.atop(() => { n.g.globalAlpha = [0, .58, .55, .5][i]; n.rect(0, 0, w, H, '#33307c'); n.g.globalAlpha = 1; }); if (!i) { fade(n, 0, 0, w, H, ['#1a1d52', '#27286a', '#453a88', '#8a4f94', '#d8707e', '#f09a78', '#f09a78', '#f09a78']); n.ball(258, 33, 6, 6, '#fff4d0', 1); n.flat(256, 32, 1.4, 1.2, '#e8d0a0'); } out[k] = day[i].c; out[k + 'N'] = n.c; });
  return out;
}
const ds_CAMEL = ['...............hh...', '...............hhhh.', '......bb.......hhhd.', '.....bbbb......nn...', '....bsssbb.....nn...', '...bbsssbbb...nnn...', '..bbbsssbbbbnnnn....', '.bbbbsssbbbbnnn.....', '.dbbbfffbbbbnn......', 'd.ddbbbbbbdd........', 'd..dd.....dd........'];
function ds_camel(p, x, y, t, c, k, light) {
  const tone = h => mix(h, '#33307c', k * .25), body = { h: tone('#8f5636'), n: tone('#84502f'), b: tone('#9a5f3a'), d: tone('#5f3628'), s: mix(c, '#33307c', k * .2), f: mix('#fff0c8', '#33307c', k * .2) }, nod = Math.sin(t * 2) > 0 ? 1 : 0;
  for (const [i, s] of [[3, 0], [5, 2], [10, 1], [12, 3]]) p.rect(x + i + Math.sin(t * 2.4 + s * 1.57) * 1.4, y - 6, 1, 6, body[s > 1 ? 'd' : 'n']);
  ds_CAMEL.forEach((r, j) => [...r].forEach((q, i) => { if (q !== '.') p.dot(x + i, y - 16 + j + (i > 13 ? nod : 0), body[q]); })); p.dot(x + 17, y - 15 + nod, '#2a1a30');
  if (light) p.rect(x + 13, y - 8, 2, 3, '#ffe890').rect(x + 13, y - 9, 2, 1, '#a86a2c');
}
function ds_view(g, p, t, group) {
  const X = 186, k = Math.round((.5 - .5 * Math.cos(t / 26)) * 20) / 20;      // k goes from golden day (0) to starry dusk (1) and back
  g.save(); g.beginPath(); g.rect(224, 4, 340, 112); g.clip();
  const layer = (n, f, wob) => { for (const [m, a] of [[n, 1], [n + 'N', k]]) if (a) { g.globalAlpha = a; g.drawImage(art[m], X + far(f), 0); if (wob) for (let y = wob[0]; y < wob[1]; y++) g.drawImage(art[m], 0, y, 420, 1, X + far(f) + Math.round(Math.sin(t * 2.6 + y * .9) * (1.5 - k)), y, 420, 1); } g.globalAlpha = 1; };
  layer('sky', 0); if (k > .3) for (let i = 0; i < 46; i++) { g.globalAlpha = (k - .3) * 1.4 * (.45 + .4 * Math.sin(t * 1.3 + i * 2.1)); p.rect(X + 34 + i * 83 % 350, 20 + i * 37 % 28, i % 9 ? 1 : 2, i % 9 ? 1 : 2, i % 4 ? '#fff8e0' : '#bfe0ff'); } g.globalAlpha = 1;
  if (k > .6) { const a = (t * .16) % 1; if (a < .12) for (let i = 0; i < 9; i++) p.dot(X + 200 + a * 420 - i, 24 + a * 90 - i * .3, i < 3 ? '#ffffff' : '#a8a0e0'); }        // a shooting star
  layer('back', .08, [48, 62]);                   // hot air makes the far dunes wobble
  // the caravan walks along the ridge, led by a small cat in a robe
  layer('mid', .16); const C = ['#e8503f', '#2f9ab0', '#8f5ac0', '#e8a030'], cx = 200 + (t * 5 + 160) % 480, ground = x => { const q = x - X - far(.16); return 68 - Math.sin(q / 47 + 1) * 3 - Math.sin(q / 19); };
  for (let i = 0; i < 4; i++) { const x = cx - i * 27 + far(.16); ds_camel(p, x, ground(x + 8), t + i, C[i], k, k > .4); if (i) for (let j = 0; j < 9; j++) p.dot(x + 18 + j, ground(x + 8) - 12 + Math.sin(j / 8 * Math.PI) * 3, '#7a4a34'); }
  const lx = cx + 28 + far(.16), ly = ground(lx) - (Math.sin(t * 5) > 0 ? 1 : 0); p.poly([[lx, ly - 7], [lx + 5, ly - 7], [lx + 7, ly], [lx - 2, ly]], '#fff0d8').rect(lx - 1, ly - 4, 8, 1, '#2f9ab0').rect(lx, ly - 11, 5, 4, '#e8924a').rect(lx, ly - 13, 1, 2, '#e8924a').rect(lx + 4, ly - 13, 1, 2, '#e8924a').rect(lx, ly - 11, 5, 1, '#e8503f');
  layer('near', .28); for (let i = 0; i < 7; i++) { const a = Math.sin(t * 1.1 + i * 1.9); if (a > -.3) p.rect(X + 108 + i * 12 + far(.28), 78 + i * 3 % 6, 3 + a * 4, 1, k > .5 ? '#ffd8b0' : '#ffffff'); }
  if (group > 0) for (let i = 0; i < 5; i++) { const x = 204 + group * (34 + i * 37) + far(.3); ds_camel(p, x, 79, t * 1.6 + i, C[i % 4], k, true); }   // rush hour visitors come right up to the café
  // birds in the daytime, and sand blowing on the wind
  if (k < .5) for (let i = 0; i < 4; i++) { const x = 220 + (t * 11 + i * 13) % 380, y = 30 + i % 2 * 5 + Math.sin(t + i) * 2, f = Math.sin(t * 7 + i) > 0 ? 1 : 0; p.rect(x - 3, y - f, 3, 1, '#6b4a68').rect(x, y, 2, 1, '#6b4a68').rect(x + 2, y - f, 3, 1, '#6b4a68'); }
  g.globalAlpha = .6; for (let i = 0; i < 16; i++) p.rect(224 + (i * 53 + t * (16 + i % 4 * 5)) % 340, 56 + (i * 17) % 54, 2 + i % 3, 1, '#ffe8b8'); g.globalAlpha = 1; g.restore();
}

/* ───────── The room ───────── */
const ds_ROWS = [['#c8443c', '#fff0d4'], ['#1f7f8c', '#fff0d4']];
// A woven rug with diamonds, zigzag edges and tassels
function ds_rug(p, R, x, y, w, h, a, b, c, d) {
  for (let i = y + 1; i < y + h; i += 3) p.rect(x - 5, i, 5, 1, '#fbe8c4').rect(x + w, i, 5, 1, '#fbe8c4');
  p.rect(x, y, w, h, mix(a, '#1c1236', .5)).rect(x + 1, y + 1, w - 2, h - 2, a).rect(x + 5, y + 5, w - 10, h - 10, c); for (let i = 0; i < w - 12; i++) { const z = Math.abs(i % 8 - 4); p.rect(x + 6 + i, y + 6 + z, 1, 2, b).rect(x + 6 + i, y + h - 8 - z, 1, 2, b); } p.rect(x + 10, y + 13, w - 20, h - 26, a).rect(x + 12, y + 15, w - 24, h - 30, d);
  const n = 3, sw = (w - 24) / n, cy = y + h / 2, hh = h / 2 - 16; for (let i = 0; i < n; i++) { const cx = x + 12 + sw * (i + .5); for (const [k, q] of [[1, c], [.78, a], [.52, b], [.26, d]]) p.poly([[cx - sw * .48 * k, cy], [cx, cy - hh * k], [cx + sw * .48 * k, cy], [cx, cy + hh * k]], q); if (i) for (const s of [-1, 1]) p.poly([[cx - sw / 2 - 6, cy + s * hh], [cx - sw / 2 + 6, cy + s * hh], [cx - sw / 2, cy + s * (hh - 7)]], c); }
  for (let i = 0; i < w * h / 16; i++) { p.g.globalAlpha = .12; p.rect(x + R() * (w - 3), y + R() * h, 3, 1, R() > .5 ? '#fff0c0' : '#1c1236'); } p.g.globalAlpha = 1;
}
function ds_paintRoom() {
  const W = 580, wall = 114, p = new Px(W, 270), R = seeded(113);
  // sandy clay wall, with straw in it and a painted band at the bottom
  for (let y = 0; y < wall; y += 2) p.rect(0, y, W, 2, mix('#f0c48c', '#d99c68', Math.round(y / wall * 10) / 10)); for (let i = 0; i < 520; i++) p.rect(R() * W, R() * wall, 2 + R() * 7, 1, R() > .5 ? '#f8d8a4' : '#cf9462');
  p.rect(0, 92, W, 16, '#1f7f8c').rect(0, 91, W, 1, '#ffd88a').rect(0, 107, W, 1, '#ffd88a'); for (let x = 0; x < W; x += 14) { p.poly([[x, 107], [x + 7, 94], [x + 14, 107]], '#fff0d4'); p.poly([[x + 3, 107], [x + 7, 99], [x + 11, 107]], '#d8603f'); } p.rect(0, 108, W, 6, '#a8643f').rect(0, 108, W, 1, '#e8a870');
  // sandstone floor tiles
  for (let y = wall, r = 0; y < 270; y += 13, r++) for (let x = -(r % 2) * 15; x < W; x += 30) { const c = mix('#f0c894', R() > .5 ? '#e4b480' : '#fadcac', Math.round(R() * 7) / 10), q = ramp(c); p.rect(x, y, 30, 13, mix(c, '#7a4a48', .4)).rect(x, y, 29, 12, q[2]).rect(x, y, 29, 1, q[3]); for (let i = 0; i < 4; i++) p.rect(x + 2 + R() * 20, y + 2 + R() * 8, 2 + R() * 6, 1, R() > .5 ? q[3] : mix(c, '#7a4634', .2)); if (R() > .8) p.poly([[x + 15, y + 2], [x + 20, y + 6], [x + 15, y + 10], [x + 10, y + 6]], R() > .5 ? '#2f8f98' : '#c8553f'); }
  p.rect(0, wall, W, 3, '#6a3a38');
  ds_rug(p, R, 14, 178, 186, 84, '#b83a3c', '#ffd070', '#1f5f78', '#e8884a'); ds_rug(p, R, 380, 178, 186, 84, '#1f7f8c', '#ffe0a0', '#8a2f58', '#d8603f');
  // the blue pool, with a tiled edge
  const pool = (i, c) => p.poly([[232 + i, 162 + i * .8], [348 - i, 162 + i * .8], [360 - i * 1.2, 172 + i * .4], [360 - i * 1.2, 196 - i * .4], [348 - i, 207 - i * .8], [232 + i, 207 - i * .8], [220 + i * 1.2, 196 - i * .4], [220 + i * 1.2, 172 + i * .4]], c);
  p.flat(290, 206, 72, 7, '#a8704f'); pool(-1, '#5a2f3c'); pool(0, '#fff0d4'); pool(2, '#e8c898'); for (let x = 234; x < 348; x += 7) p.rect(x, 163, 4, 4, x % 2 ? '#1f7f8c' : '#d8603f').rect(x, 201, 4, 4, x % 2 ? '#d8603f' : '#1f7f8c'); for (let y = 175; y < 196; y += 7) for (const x of [222, 354]) p.rect(x, y, 4, 4, '#1f7f8c');
  pool(8, '#134f78'); pool(9, '#1f86b0'); p.poly([[242, 174], [338, 174], [346, 180], [234, 180]], '#17638f'); p.flat(290, 187, 50, 9, '#35a8c8'); p.flat(284, 188, 34, 5.6, '#58c8dc');
  for (const [x, y, r] of [[250, 194, 6], [262, 197, 4], [330, 180, 5]]) { p.flat(x, y, r, r * .5, '#3f8f58'); p.flat(x - 1, y - .5, r * .7, r * .3, '#74c070'); p.rect(x, y, r, 1, '#1f86b0'); } petals(p, 250, 191, 6, 2.6, 1.8, '#ffb0cc', '#ffe07a'); petals(p, 331, 177, 6, 2.2, 1.5, '#fff4f0', '#ffd05a');
  // the big wide window, with poles and tied-back curtains
  p.rect(226, 16, 242, 72, '#6a3a38').rect(228, 17, 238, 70, '#b8713f').rect(228, 17, 1, 70, '#f0b478'); hole(p, () => p.rect(232, 20, 230, 63, '#000')); p.rect(222, 83, 250, 5, '#d0884c').rect(222, 83, 250, 1, '#ffd49a').rect(222, 87, 250, 1, '#6a3a38');
  for (const x of [308, 384]) { p.rect(x, 16, 4, 67, '#b8713f').rect(x, 16, 1, 67, '#f0b478').rect(x + 3, 16, 1, 67, '#7a4438'); for (const y of [40, 62]) p.rect(x - 1, y, 6, 2, '#ffd05a'); }
  const drape = (x, y, s, h, w, c) => { for (let i = 0; i < h; i++) { const k = i / h, b = k < .62 ? w * (1 - k / .62 * .7) : w * (.3 + (k - .62) * 1.1); for (let j = 0; j < b; j++) p.rect(s > 0 ? x + j : x - j - 1, y + i, 1, 1, ramp(c)[[3, 2, 2, 1][Math.floor(j / b * 9) % 4]]); } p.rect(s > 0 ? x : x - w * .4, y + h * .6, w * .4, 3, '#ffd05a'); };
  drape(230, 19, 1, 64, 24, '#d8603f'); drape(464, 19, -1, 64, 24, '#d8603f');
  // the way in: a tent door with curtains, a step and a little mat
  p.rect(486, 22, 68, 93, '#6a3a38').rect(488, 24, 64, 91, '#b8713f').rect(488, 24, 1, 91, '#f0b478').rect(488, 24, 64, 1, '#f0b478'); hole(p, () => p.rect(493, 28, 54, 86, '#000')); drape(492, 27, 1, 87, 19, '#1f7f8c'); drape(548, 27, -1, 87, 19, '#1f7f8c');
  p.rect(484, 113, 72, 5, '#e8c898').rect(484, 113, 72, 1, '#fff0d4').rect(484, 117, 72, 1, '#7a4634'); p.rect(496, 122, 48, 11, '#7a2f48').rect(498, 123, 44, 9, '#b83a3c'); p.g.drawImage(icon('heart'), 0, 0, 22, 22, 512, 120, 16, 14); for (let y = 122; y < 133; y += 2) p.rect(493, y, 3, 1, '#fbe8c4').rect(544, y, 3, 1, '#fbe8c4');
  // clay oven with a tiled arch
  p.ball(178, 78, 46, 47, '#d98a58', .3); p.rect(133, 78, 90, 44, '#c87848').rect(133, 78, 3, 44, '#f0b07a').rect(218, 78, 5, 44, '#95503c'); for (let i = 0; i < 80; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.rect(178 + Math.cos(a) * 41 * d, 78 + Math.sin(a) * 41 * d, 3, 1, R() > .5 ? '#f0b07a' : '#b0683f'); }
  for (let i = 0; i < 90; i++) { const a = Math.PI + i / 89 * Math.PI; p.rect(178 + Math.cos(a) * 37 - 2, 85 + Math.sin(a) * 40 - 2, 5, 5, '#fff0d4'); } for (let i = 0; i < 14; i++) { const a = Math.PI + (i + .5) / 14 * Math.PI, X = 178 + Math.cos(a) * 37, Y = 85 + Math.sin(a) * 40; p.poly([[X - 3, Y + .5], [X + .5, Y - 3], [X + 4, Y + .5], [X + .5, Y + 4]], i % 2 ? '#1f7f8c' : '#d8443c'); }
  p.flat(178, 86, 32, 35, '#8a4636'); p.flat(178, 87, 29, 32, '#2a1822'); p.rect(149, 87, 58, 35, '#2a1822'); p.rect(128, 119, 100, 5, '#e8c898').rect(128, 119, 100, 1, '#fff4dc').rect(128, 123, 100, 1, '#7a4634');
  // counter covered with a striped cloth, with cups, a tall brass teapot and a fruit bowl
  counterBox(p, 316, 448, '#d8985c', '#8a4638', 16); p.rect(330, 90, 104, 28, '#1f7f8c'); for (let x = 330; x < 434; x += 13) p.rect(x, 90, 6, 28, '#fff0d4').rect(x + 2, 90, 2, 28, '#d8603f'); p.rect(330, 90, 104, 1, '#fffaf0').rect(330, 114, 104, 2, '#ffd05a'); for (let x = 331; x < 434; x += 6) p.rect(x, 118, 2, 3, '#ffd05a');
  [['ds_glass', 326, 13, .75, '#8fcf6a'], ['ds_glass', 337, 13, .75, '#f0506a'], ['ds_brass', 436, 15, 0, '#fff']].forEach(([k, x, h, f, c]) => drawCup(p.g, k, x, 89, h, f, c, [], 0, .9));
  const o = new Px(40, 34); o.ball(19, 22, 9, 8, '#e0a240', .3); o.rect(16, 8, 6, 8, '#e0a240').rect(16, 8, 2, 8, '#ffe49a'); o.ball(19, 7, 4.4, 3, '#f0b850', .4); o.rect(18, 1, 2, 4, '#ffd86a'); o.poly([[11, 24], [3, 13], [1, 10], [5, 11], [12, 18]], '#d0903a'); for (let i = 0; i < 14; i++) { const a = -1.5 + i / 13 * 3; o.rect(26 + Math.cos(a) * 6, 18 + Math.sin(a) * 8, 2, 2, '#c07f30'); } o.rect(12, 21, 14, 1, '#a86a2c').rect(12, 24, 14, 1, '#ffe49a').rect(14, 30, 10, 2, '#a86a2c'); o.outline(); p.g.drawImage(o.c, 350, 57);
  for (const [k, x, y] of [['ds_pome', 398, 66], ['ds_fig', 412, 67], ['ds_date', 405, 60]]) p.g.drawImage(icon(k), x, y, 16, 16); p.poly([[394, 78], [430, 78], [424, 88], [400, 88]], '#c8743f'); p.rect(394, 78, 36, 2, '#ffc890').rect(399, 82, 26, 1, '#fff0d4');
  // jar shelves in front of blue cloth
  for (const y of [42, 75, 108]) shelfBoard(p, 6, 128, y, '#c98350', '#22586c'); for (const x of [4, 125]) p.rect(x, 9, 5, 104, '#b06a40').rect(x, 9, 1, 104, '#f0b478').rect(x + 4, 9, 1, 104, '#6a3a38');
  // clay water jar and a parasol by the door, a woven basket plate on the wall
  p.ball(567, 107, 10, 13, '#c8704a', .3); p.rect(562, 90, 10, 6, '#c8704a').rect(560, 89, 14, 2, '#f0a878').rect(558, 104, 18, 2, '#fff0d4').rect(558, 109, 18, 1, '#1f7f8c'); for (const [r, c] of [[10, '#8a5638'], [9, '#e8b86a'], [7, '#c8443c'], [5, '#e8b86a'], [3, '#1f7f8c'], [1.4, '#fff0d4']]) p.flat(567, 58, r, r, c);
  // the striped canopy, hanging in soft waves with tassels
  for (let x = 0; x < W; x++) { const s = Math.floor(x / 12) % 2, dip = 8 + (x % 24 < 24 ? Math.sin((x % 24) / 24 * Math.PI) * 4 : 0), c = s ? '#fff0d4' : '#c8443c', q = ramp(c); p.rect(x, 0, 1, dip, q[2]).rect(x, 0, 1, 2, q[3]).rect(x, dip - 3, 1, 2, '#ffd05a').rect(x, dip - 1, 1, 1, '#6a3a38'); if (x % 12 === 0) p.rect(x, 0, 1, dip, '#8a3a38'); if (x % 24 === 0) p.rect(x - 1, 8, 2, 4, '#1f7f8c').rect(x - 1, 12, 2, 2, '#ffd05a'); }
  // big potted palms, cushions and sand in the corners
  for (const [x, s] of [[16, 1], [566, -1]]) { p.flat(x, 268, 26, 6, '#f0c88c'); ds_palm(p, x, 250, 30, 24, s * .2, '#5cae52', '#38804c'); p.poly([[x - 13, 246], [x + 13, 246], [x + 9, 268], [x - 9, 268]], '#c8704a'); p.poly([[x - 13, 246], [x - 7, 246], [x - 5, 268], [x - 9, 268]], '#f0a070'); p.rect(x - 14, 244, 28, 4, '#e08a5a').rect(x - 14, 244, 28, 1, '#ffc090').rect(x - 11, 254, 22, 4, '#fff0d4'); for (let i = -9; i < 10; i += 5) p.rect(x + i, 255, 2, 2, '#1f7f8c'); }
  // floor cushions by the pool
  for (const [x, y, c, d] of [[232, 219, '#c8443c', '#ffd070'], [348, 219, '#8a4fa0', '#ffd070']]) { p.flat(x, y + 5, 14, 5, '#9a6548'); p.ball(x, y, 13, 7, c, .2); p.poly([[x - 6, y], [x, y - 4], [x + 6, y], [x, y + 4]], d); p.poly([[x - 3, y], [x, y - 2], [x + 3, y], [x, y + 2]], '#1f7f8c'); for (const s of [-1, 1]) p.rect(x + s * 13 - 1, y + 1, 2, 5, d); }
  here.jars.forEach(j => paintJar(p, j, '#e0a240')); return p.c;
}
function ds_paintTable() {                // a big round brass tray on folding wooden legs
  const p = new Px(56, 40); for (const [a, b] of [[13, 40], [40, 13], [22, 31], [31, 22]]) p.poly([[a - 2, 22], [a + 2, 22], [b + 2, 38], [b - 2, 38]], a < b ? '#a8643f' : '#7a4434'); p.rect(12, 29, 32, 2, '#c98350');
  p.flat(28, 21, 25, 8.4, '#8a5424'); p.flat(28, 19, 25, 8, '#e0a240'); p.flat(28, 18.6, 23, 6.8, '#ffd878'); p.flat(28, 19, 21, 6, '#e8b04a'); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; p.rect(28 + Math.cos(a) * 18, 19 + Math.sin(a) * 4.8, 2, 1, i % 2 ? '#a86a2c' : '#fff0b0'); } p.flat(28, 19, 11, 3.2, '#c98a34'); p.flat(28, 19, 9, 2.4, '#ffd878'); p.rect(10, 15, 9, 1, '#fffbe0');
  p.ball(44, 14, 3.4, 3.4, '#c8704a', .4); p.rect(42, 10, 4, 2, '#f0a070'); leafShape(p, 44, 11, -.2, -.6, '#5cae52'); return p.outline().c;
}
function ds_paintCauldron() {             // a round copper pot with a brass rim
  const p = new Px(56, 56); p.rect(12, 44, 4, 8, '#5a3030').rect(40, 44, 4, 8, '#5a3030'); p.ball(28, 31, 24, 18, '#c8683c', .2); p.atop(() => { p.rect(0, 30, 56, 9, '#1f7f8c').rect(0, 29, 56, 1, '#ffd878').rect(0, 39, 56, 1, '#ffd878'); for (let x = 3; x < 56; x += 10) { p.poly([[x, 34], [x + 5, 31], [x + 10, 34], [x + 5, 38]], '#fff0d4'); p.poly([[x + 3, 34], [x + 5, 33], [x + 7, 34], [x + 5, 36]], '#d8443c'); } });
  p.flat(28, 17, 23, 6.5, '#a86a2c'); p.flat(28, 16.5, 23, 6, '#ffd06a'); p.flat(28, 17, 20, 4.6, '#241a34'); p.ball(4, 27, 3, 4, '#e0a240'); p.ball(52, 27, 3, 4, '#c08030'); return p.outline().c;
}
function ds_paintFront() {                // palm leaves close to the camera
  const p = new Px(660, 270); for (const [x, d] of [[-6, 1], [666, -1]]) for (const [a, b, c] of [[1.1, .1, '#28503f'], [.8, .5, '#1f4038'], [.35, .9, '#28503f']]) for (let i = 0; i < 44; i++) { const X = x + d * i * a, Y = 2 + i * b * .7 + i * i * .004; p.rect(X, Y, 2, 2, '#4f7f50').rect(X, Y + 1, 1, Math.sin(Math.min(1, i / 44 + .1) * Math.PI) * 11, c); } return p.c;
}
function ds_bar(g2, w, h, t) {            // the big close-up behind the drinks
  const p = new Px(g2); ['#453a88', '#7a4a94', '#b85f8c', '#e8807c', '#ffb07a', '#ffcf90'].forEach((c, i) => p.rect(0, i * 14, w, 15, c)); for (let i = 0; i < 26; i++) if (Math.sin(t + i * 2) > -.5) p.rect(i * 61 % w, 14 + i * 23 % 32, 1 + (i % 7 ? 0 : 1), 1, '#fff8e0'); p.ball(182, 34, 9, 9, '#fff4d0', 1);
  for (let x = 0; x < w; x++) { const a = 80 + Math.sin(x / 27) * 8, b = 95 + Math.sin(x / 37 + 2) * 5; p.rect(x, a, 1, 40, '#d08a70').rect(x, a, 1, 1, '#ffd0a0').rect(x, b, 1, 24, '#e8a468').rect(x, b, 1, 1, '#ffe0a0'); } for (let i = 0; i < 3; i++) ds_camel(p, 60 + i * 29 + (t * 3) % 60, 84 + i, t + i, ['#e8503f', '#2f9ab0', '#8f5ac0'][i], .3, true);
  ds_palm(p, 18, 114, 56, 26, .15); ds_palm(p, 224, 114, 46, 24, -.15); for (let i = 0; i < w; i++) { const s = Math.floor(i / 12) % 2, d = 8 + Math.sin((i % 24) / 24 * Math.PI) * 4; p.rect(i, 0, 1, d, s ? '#fff0d4' : '#c8443c').rect(i, d - 2, 1, 2, '#ffd05a'); }
  p.rect(0, 112, w, 38, '#1f7f8c').rect(0, 112, w, 3, '#ffd878').rect(0, 118, w, 2, '#fff0d4'); for (let i = 4; i < w; i += 24) { p.poly([[i, 135], [i + 9, 126], [i + 18, 135], [i + 9, 144]], '#fff0d4'); p.poly([[i + 4, 135], [i + 9, 130], [i + 14, 135], [i + 9, 140]], '#d8603f'); } return p;
}

/* ───────── What cats wear in the desert ───────── */
// A long loose robe, a striped shawl and a short tunic
const ds_oldDress = dress;
dress = function (p, w, cx, by, fx, back) {
  if (!['ds_robe', 'ds_shawl', 'ds_tunic'].includes(w.k)) return ds_oldDress(p, w, cx, by, fx, back);
  const q = ramp(w.c), d = ramp(w.d), X = Math.round(cx + fx * .5), end = w.k === 'ds_tunic' ? 7 : 11, wide = w.k === 'ds_tunic' ? 9 : 10;
  p.poly([[X - 6, by - 8], [X + 6, by - 8], [X + wide, by + end], [X - wide, by + end]], q[2]); p.poly([[X - 6, by - 8], [X - 3, by - 8], [X - wide + 4, by + end], [X - wide, by + end]], q[3]); p.poly([[X + 4, by - 8], [X + 6, by - 8], [X + wide, by + end], [X + wide - 3, by + end]], q[1]); p.rect(X - 4, by + 3, 1, end - 4, q[1]).rect(X + 3, by + 2, 1, end - 3, q[1]);
  p.rect(X - wide, by + end - 2, wide * 2, 2, d[2]); for (let i = -wide + 1; i < wide; i += 3) p.dot(X + i, by + end - 2, d[4]);
  if (w.k !== 'ds_shawl') { p.rect(X - 7, by + 1, 14, 2, w.e || d[1]); if (!back) { p.poly([[X - 5, by - 9], [X + 5, by - 9], [X, by - 3]], d[2]); p.poly([[X - 3, by - 9], [X + 3, by - 9], [X, by - 5]], '#fffaf0'); p.rect(X, by - 3, 1, 4, d[2]).rect(X + 3, by + 3, 2, 5, w.e || d[1]); } }
  else { p.atop(() => { for (let i = 0; i < 20; i++) for (let j = 0; j < 8; j++) { const y = by - 9 + j + (back ? 0 : Math.round(i * .45)); if (y < by + 4) p.dot(X - 10 + i, y, j === 7 ? q[0] : [w.d, w.d, w.e, w.e, '#fff4e0', w.d, w.d][j]); } }); if (!back) { p.ball(X + 6, by - 1, 2, 2, '#ffd05a', .4); for (let i = 0; i < 3; i++) p.rect(X + 5 + i * 2, by + 3, 1, 4, w.e); } }
};
Object.assign(WARDROBE, {
  // a wide woven sun hat with a colored band
  ds_sunhat(p, x, y, fx, back, c) { p.flat(x, y + 5, 20, 4.6, '#a87840'); p.flat(x, y + 3.6, 20, 4.4, '#f0cc80'); for (let i = -17; i < 18; i += 4) p.rect(x + i, y + 3 + (i & 2 ? 1 : 0), 2, 1, '#cf9f58'); p.ball(x, y - 2, 9.6, 6.6, '#f4d48c', .3); for (let j = -6; j < 0; j += 2) for (let i = -6 + (j & 2); i < 8; i += 4) p.dot(x + i, y + j, '#cf9f58'); p.rect(x - 9, y, 19, 3, c[2]).rect(x - 9, y, 19, 1, c[3]); if (!back) p.rect(x + 7, y + 2, 3, 5, c[2]).dot(x + 8, y + 6, c[4]); },
  // a long light cloth wound around the head to keep off sun and sand
  ds_wrap(p, x, y, fx, back, c) { p.ball(x, y + 1, 12, 6.6, c, .3); for (let i = -10; i <= 10; i++) { p.dot(x + i, y + 3 - i * .22, c[1]).dot(x + i, y - 1 - i * .25, c[1]).dot(x + i, y + i * .22, c[4]); } p.ball(x + 2, y - 4, 7, 3.4, c, .5); p.rect(x - 4, y - 3, 12, 1, c[1]); p.poly([[x + 10, y + 2], [x + 15, y + 4], [x + 17, y + 20], [x + 13, y + 22], [x + 11, y + 10]], c[2]); p.rect(x + 13, y + 6, 1, 13, c[1]).rect(x + 13, y + 19, 4, 1, '#ffd878'); },
  // an explorer cap with a cloth at the back to shade the neck
  ds_shade(p, x, y, fx, back, c) { for (const s of [-1, 1]) p.poly([[x + s * 9, y + 2], [x + s * 15, y + 6], [x + s * 17, y + 20], [x + s * 13, y + 20]], '#fff0d4'); p.ball(x, y, 11, 6.6, c, .3); p.rect(x - 11, y + 3, 22, 2, c[1]); if (back) p.poly([[x - 11, y + 4], [x + 11, y + 4], [x + 14, y + 20], [x - 14, y + 20]], '#fff0d4').rect(x - 13, y + 18, 26, 1, '#d9b888'); else { p.ball(x + fx * 1.5, y + 5, 11, 2.6, c, .5); p.ball(x + fx, y, 2.6, 2.6, '#ffd05a', .5); p.dot(x + fx, y - 1, '#d8443c').dot(x + fx, y, '#d8443c').dot(x + fx, y + 1, '#d8443c'); } },
  // desert flowers tucked by one ear
  ds_bloom(p, x, y) { leafShape(p, x + 7, y + 4, .5, -.6, '#5cae52'); petals(p, x + 9, y + 3, 6, 3.4, 2.4, '#ff6f9a', '#ffe07a'); petals(p, x + 2, y, 5, 2.2, 1.7, '#ffd05a', '#ff8a3a'); },
  // tail and scarf travellers: a patterned cloth tied over the head like a kerchief
  ds_kerchief(p, x, y, fx, back, c) { p.ball(x, y + 1, 12, 6.4, c, .3); p.rect(x - 13, y + 4, 26, 2, c[1]).rect(x - 12, y + 3, 24, 1, '#ffd878'); for (const [i, j] of [[-7, 0], [-2, -3], [3, 0], [7, -2], [-4, 2], [0, 2]]) p.rect(x + i, y + j, 2, 1, '#fff4e0'); p.poly([[x + 11, y + 3], [x + 19, y + 1], [x + 17, y + 7]], c[2]); p.poly([[x + 11, y + 4], [x + 17, y + 10], [x + 12, y + 11]], c[1]); },
});
const ds_CLOTHES = [
  () => ({ wear: { k: 'ds_robe', c: any('#fff0d8', '#8fc4d0', '#e8b890'), d: any('#d8603f', '#1f7f8c'), e: '#e8a030' }, hat: 'ds_wrap', hatColor: any('#3f6fb0', '#e8904a', '#f4e4c4') }),
  () => ({ wear: { k: 'ds_robe', c: any('#f4c8a0', '#c8e0c8'), d: '#8a4fa0', e: '#d8443c' }, hat: 'ds_sunhat', hatColor: any('#d8443c', '#1f7f8c') }),
  () => ({ wear: { k: 'ds_shawl', c: any('#f4dcb0', '#fff0dc'), d: any('#c8443c', '#1f7f8c', '#8a4fa0'), e: '#ffc84a' }, hat: any('ds_bloom', 'none', 'ds_sunhat'), hatColor: '#e8904a' }),
  () => ({ wear: { k: 'ds_tunic', c: any('#6fb0a8', '#e8a05a', '#d87a7a'), d: '#fff0c8', e: '#7a3f58' }, hat: any('ds_kerchief', 'ds_wrap'), hatColor: any('#c8443c', '#2f7fa0') }),
  // explorers with a dusty scarf
  () => ({ wear: { k: 'vest', c: '#b88a54', d: '#fff4e0', sleeve: '#f8ecd0' }, hat: any('ds_shade', 'goggles'), hatColor: any('#d8b070', '#c8784a'), scarf: any('#d8443c', '#2f9ab0') }),
  () => ({ wear: { k: 'dress', c: any('#ff9a7a', '#7fc8c0', '#f4c85a'), d: '#fff4e0' }, hat: any('ds_bloom', 'ds_sunhat', 'ds_kerchief'), hatColor: any('#8a4fa0', '#d8443c') }),
];

/* ───────── Two who are NOT cats, but try very hard ───────── */
const ds_shut = (p, x, y) => p.rect(x - 2, y, 1, 1, '#2a1a30').rect(x - 1, y - 1, 3, 1, '#2a1a30').rect(x + 2, y, 1, 1, '#2a1a30');
// 1: a cactus in a flower pot. Please do not hug
const ds_cactus = blender('ds_cactus', (p, o) => {
  const b = o.bob, c = '#5cb060', X = o.x + o.side, q = ramp(c);
  for (const s of [-1, 1]) { const y = 40 + b + s * o.step + (s > 0 ? -3 : 2); p.ball(o.x + s * 14, y + 4, 6, 3.6, c); p.ball(o.x + s * 18, y - 2, 3.8, 7.6, c, .3); p.rect(o.x + s * 18, y - 7, 1, 9, q[1]); p.rect(o.x + s * 18 + 2, y - 4, 2, 1, '#fff8d8').rect(o.x + s * 18 - 3, y, 2, 1, '#fff8d8'); }
  p.ball(o.x, 38 + b, 12.6, 24, c, .2); for (const i of [-7, 0, 7]) for (let y = -19 + Math.abs(i); y < 20; y++) p.dot(o.x + i, 38 + y + b, q[1]).dot(o.x + i - 1, 38 + y + b, q[3]);
  for (const [x, y] of [[-10, 26], [-4, 19], [4, 19], [10, 27], [-10, 42], [10, 42], [-4, 48], [4, 47]]) p.rect(o.x + x - 1, y + b, 3, 1, '#fff8d8').rect(o.x + x, y - 1 + b, 1, 3, '#fff8d8');
  for (const s of [-1, 1]) p.ball(o.x + s * 5, 65 - Math.max(0, s * o.step), 4, 2, '#8a4a38'); p.poly([[o.x - 14, 51 + b], [o.x + 14, 51 + b], [o.x + 10, 64], [o.x - 10, 64]], '#d0744a'); p.poly([[o.x - 14, 51 + b], [o.x - 8, 51 + b], [o.x - 6, 64], [o.x - 10, 64]], '#f0a878'); p.rect(o.x - 15, 49 + b, 30, 4, '#e08a5a').rect(o.x - 15, 49 + b, 30, 1, '#ffc89a'); for (let i = -9; i < 9; i += 6) p.poly([[o.x + i, 60], [o.x + i + 3, 56], [o.x + i + 6, 60]], '#fff0d4');
  if (o.back) { for (let i = 0; i < 12; i++) p.ball(o.x + 3 + Math.sin(i / 3) * 3, 58 + b - i * 1.4, 2, 2, i % 4 > 2 ? '#b8643a' : '#f0a050', .2); p.rect(o.x - 3, 56 + b, 11, 2, '#fff4dc'); }
  else { for (const s of [-1, 1]) { if (o.blink || o.happy) ds_shut(p, X + s * 5, 32 + b); else { p.flat(X + s * 5, 32 + b, 2.6, 3.2, '#2a1a30'); p.rect(X + s * 5 - 1, 30 + b, 2, 2, '#ffffff'); } p.rect(X + s * 9 - 1, 36 + b, 3, 2, '#ff9a9a'); } p.rect(X - 1, 35 + b, 3, 2, '#ff8fa8').rect(X - 3, 39 + b, 3, 1, '#1f4a30').rect(X + 1, 39 + b, 3, 1, '#1f4a30').rect(X, 38 + b, 1, 1, '#1f4a30'); penWhiskers(p, X, 37 + b, 8, '#1f3a30'); }
  clipEars(p, o.x, 19 + b, 11, '#e88a3a'); petals(p, o.x, 13 + b, 6, 3, 2.2, '#ff6fa8', '#ffe07a');
}, ['Meow. Do not hug me.', 'I sip. I mean, I lap!', 'My fur is just pointy.', 'Prick... er, purr!'], 'boop');
// 2: a little swirl of sand that has only heard about cats
const ds_sandy = blender('ds_sandy', (p, o) => {
  const b = o.bob, X = o.x + o.side, sway = o.step * 1.5, tones = ['#fff0c0', '#f8d48c', '#e8b468', '#cf9250'];
  for (let y = 65; y > 34; y--) { const k = (y - 34) / 31, w = 3 + (1 - k) * 12 + Math.sin(y * .9) * 1.2, cx = o.x + Math.sin(y / 5) * 2.4 * k + sway * k; for (let i = -w; i < w; i++) p.dot(cx + i, y, tones[Math.max(0, Math.min(3, Math.floor((i / w + 1) * 1.5 + ((y + (i >> 1)) % 5 ? 0 : 1))))]); }
  p.flat(o.x, 65, 11, 2, '#e8b468'); for (const [y, w] of [[41, 13], [48, 10], [55, 6]]) for (let i = -w; i < w; i++) p.rect(o.x + i, y + b + (i / w) ** 2 * -2 + 2, 1, 1, '#b87c44');
  for (const s of [-1, 1]) { p.ball(o.x + s * 16, 43 + b + s * o.step, 4, 3.6, '#f8d48c', .4); p.ball(o.x + s * 13, 46 + b, 2, 2, '#e8b468'); }
  p.ball(o.x, 27 + b, 15.4, 12.6, '#f4cc84', .4); for (const [x, y, w] of [[-10, 20, 8], [2, 18, 9], [-13, 33, 5], [7, 35, 6]]) p.rect(o.x + x, y + b, w, 1, '#d9a45c'); p.ball(o.x + 2, 14 + b, 4, 3, '#f4cc84', .4); p.ball(o.x + 6, 11 + b, 2.4, 2, '#fbe0a4', .4);
  // a yarn tail held on with a very clear ribbon
  const s = o.side > 0 ? -1 : 1; for (let i = 0; i < 11; i++) p.ball(o.x + s * (15 + Math.sin(i / 3) * 4), 58 + b - i * 1.4, 2.3, 2.2, i % 3 ? '#8f97b5' : '#5f678a', .2); for (let i = 6; i < 15; i++) p.rect(o.x + s * i, 56 + b, 1, 2, '#e8503f');
  if (!o.back) { for (const e of [-1, 1]) { if (o.blink || o.happy) ds_shut(p, X + e * 6, 27 + b); else { p.flat(X + e * 6, 26.5 + b, 3.4, 4, '#2f7f98'); p.flat(X + e * 6, 27 + b, 2.2, 3, '#1f2a50'); p.rect(X + e * 6 - 2, 24 + b, 2, 2, '#ffffff').dot(X + e * 6 + 1, 29 + b, '#a8f0f0'); } p.rect(X + e * 10 - 1, 31 + b, 3, 2, '#f89a7a'); } p.rect(X - 1, 30 + b, 3, 2, '#ff8fa8').rect(X - 4, 33 + b, 1, 1, '#6a3a38').rect(X - 3, 34 + b, 6, 1, '#6a3a38').rect(X + 3, 33 + b, 1, 1, '#6a3a38'); penWhiskers(p, X, 31 + b, 10, '#6a3a38'); }
  clipEars(p, o.x, 18 + b, 13, '#5f678a');
}, ['Whoosh! I mean, meow.', 'I shed. A lot. Sorry!', 'Real cat. Very solid.', 'Fsssh... purr?'], 'hum');

MORE_CAFES[13] = {
  name: 'Desert oasis café', blurb: 'A striped canopy by a cool blue pool', W: 580, start: 290,
  jars: ['mint', 'ds_date', 'honey', 'milk', 'ds_blossom', 'ds_fig', 'ds_pear', 'ds_pome', 'ds_pista'].map((k, i) => ({ k, x: 28 + i % 3 * 39, y: 42 + Math.floor(i / 3) * 33 })),
  tables: [[66, 212], [160, 254], [290, 264], [420, 254], [514, 212]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [420, 514],
  cauldron: 178, station: 270, counter: { x: 382, l: 314, r: 450 }, homes: { taker: { x: 466, y: 148 }, gather: { x: 72, y: 146 }, mixer: { x: 298, y: 140 }, server: { x: 366, y: 150 }, finisher: { x: 430, y: 138 } },
  blocks: [[130, 114, 96, 14], [314, 114, 136, 15], [220, 162, 140, 45], [0, 244, 34, 26], [548, 244, 32, 26]], door: { x: 520, y: 125, back: true }, lanterns: [[140, 8], [226, 8], [346, 6], [470, 8], [566, 8]], windowLight: [[270, 50, 70], [346, 50, 80], [424, 50, 70], [520, 74, 50]], plants: [],
  recipes: [
    { id: 'ds_oasismint', name: 'Oasis Mint Tea', items: ['mint', 'honey', 'ds_blossom'], cup: 'ds_glass', top: 'ds_petals', color: '#8fcf5a', from: 0 },
    { id: 'ds_datecuddle', name: 'Date Cuddle', items: ['ds_date', 'milk', 'honey'], cup: 'bowl', top: 'cream', color: '#d8a06a', from: 2 },
    { id: 'ds_figdream', name: 'Fig Daydream', items: ['ds_fig', 'milk', 'ds_blossom'], cup: 'ds_brass', top: 'ds_petals', color: '#b47ad0', from: 5 },
    { id: 'ds_sleepycamel', name: 'Sleepy Camel', items: ['ds_date', 'ds_date', 'ds_pista', 'milk', 'honey'], cup: 'bowl', top: 'ds_cookie', color: '#b8c86a', from: 9 },
    { id: 'ds_cactusblush', name: 'Cactus Blush', items: ['ds_pear', 'ds_pear', 'mint', 'honey', 'ds_blossom'], cup: 'tall', top: 'ds_palmpick', color: '#ff5f9a', ice: 2, from: 13 },
    { id: 'ds_dunesunset', name: 'Dune Sunset', items: ['ds_pome', 'ds_pome', 'ds_pear', 'ds_fig', 'ds_blossom', 'mint', 'honey'], cup: 'ds_glass', top: 'ds_palmpick', color: '#f0503f', ice: 2, from: 18 },
    { id: 'ds_thousandstars', name: 'Thousand Stars', items: ['ds_date', 'ds_fig', 'ds_pear', 'ds_pome', 'ds_pista', 'milk', 'honey', 'ds_blossom', 'mint'], cup: 'ds_brass', top: 'ds_cookie', color: '#7a6ae8', from: 23 },
  ],
  cups: ['ds_glass', 'ds_brass', 'bowl', 'tall'], tops: ['cream', 'ds_petals', 'ds_cookie', 'ds_palmpick'], guests: [cats(ds_CLOTHES, 5, ['Purrr...', 'Mew! Warm sand!', 'Ahh, shade!', 'Sandy paws!', 'So many stars!']), ds_cactus, ds_sandy],
  shop: ['ds_fig', 'ds_pear', 'ds_pome', 'ds_pista'],   // ingredients to buy, cheapest first
  crew: {   // the oasis helper team
    taker: { animal: 'cat', fur: '#d9a45e', pattern: 'spots', wear: { k: 'ds_robe', c: '#fff0d8', d: '#1f7f8c', e: '#e8a030' }, hat: 'ds_wrap', hatColor: '#2f8f9c', eyes: '#8fe08a' },
    gather: { animal: 'cat', fur: '#b97f56', pattern: '', wear: { k: 'overalls', c: '#5f8f5a', d: '#fff0d0' }, hat: 'ds_sunhat', hatColor: '#d8443c', eyes: '#a8e07a' },
    mixer: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'ds_tunic', c: '#e8904a', d: '#fff0c8', e: '#7a3f58' }, hat: 'ds_kerchief', hatColor: '#c8443c', eyes: '#ffd75a' },
    server: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'ds_shawl', c: '#fff0dc', d: '#8a4fa0', e: '#ffc84a' }, hat: 'ds_bloom', eyes: '#6fc4ff' },
    finisher: { animal: 'cat', fur: 'grey', pattern: '', wear: { k: 'vest', c: '#b88a54', d: '#fff4e0', sleeve: '#f8ecd0' }, hat: 'ds_shade', hatColor: '#d8b070', scarf: '#d8443c', eyes: '#9be86a' },
  },
  paint: () => ({ room: ds_paintRoom(), table: ds_paintTable(), cauldron: ds_paintCauldron(), front: ds_paintFront(), ...ds_paintLand() }), view: ds_view, bar: ds_bar, brew: '#ffb45a',
  // the pool: sparkles, two little gold fish and a bubbling spring
  live(g, p, t) {
    for (let i = 0; i < 9; i++) { const a = Math.sin(t * 1.2 + i * 1.7); if (a > -.2) p.rect(246 + i * 41 % 86, 177 + i * 5 % 19, 4 + a * 5, 1, i % 3 ? '#a0ecf0' : '#ffffff'); }
    for (let i = 0; i < 2; i++) { const a = t * .4 + i * 3, x = 290 + Math.cos(a) * 38, y = 187 + Math.sin(a) * 7, d = Math.sin(a) > 0 ? -1 : 1; p.rect(x - 2, y, 5, 2, i ? '#ff9a4a' : '#ffd05a').rect(x - d * 4, y - 1 + (Math.sin(t * 8) > 0 ? 1 : 0), 2, 2, '#ffb87a'); }
    for (let i = 0; i < 2; i++) { const a = (t * .5 + i * .5) % 1; g.globalAlpha = 1 - a; for (let j = 0; j < 20; j++) { const b = j / 20 * TAU; p.rect(290 + Math.cos(b) * (4 + a * 15), 185 + Math.sin(b) * (1.4 + a * 5), 2, 1, '#d8fafa'); } } g.globalAlpha = 1; for (let i = 0; i < 6; i++) { const a = (t * .9 + i / 6) % 1; p.rect(290 + Math.sin(i * 2.4) * a * 7, 184 - Math.sin(a * Math.PI) * 10, 1 + (i & 1), 2, '#e8ffff'); }
  },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 8 + x) > 0 ? 1 : 0; p.rect(x - 3, y - 2, 6, 3, '#1f9aa0').rect(x - 3, y - 2, 6, 1, '#8ff0e8'); p.rect(x - 1, y - 5 - f, 2, 4 + f, '#ffb03a').rect(x - 1, y - 3, 1, 2, '#fff4c0'); },
  // pierced brass lamps with colored glass
  drawLamp(p, x, y, s) { const X = x + s; p.rect(x, 9, 1, y - 5, '#6a3a38'); p.rect(X - 1, y + 1, 3, 3, '#ffd878'); p.poly([[X - 3, y + 3], [X + 4, y + 3], [X + 8, y + 9], [X + 4, y + 17], [X - 3, y + 17], [X - 7, y + 9]], '#c98a34'); p.poly([[X - 2, y + 5], [X + 3, y + 5], [X + 6, y + 9], [X + 3, y + 15], [X - 2, y + 15], [X - 5, y + 9]], '#ffe9a0'); p.rect(X, y + 4, 1, 12, '#c98a34').rect(X - 6, y + 9, 13, 1, '#8a5424'); p.rect(X - 3, y + 7, 2, 2, '#ff7a5a').rect(X + 2, y + 7, 2, 2, '#4fd0c8').rect(X - 2, y + 11, 2, 2, '#4fd0c8').rect(X + 2, y + 11, 2, 2, '#ff7a5a'); p.rect(X - 2, y + 17, 5, 1, '#8a5424').rect(X, y + 18, 1, 4, '#d8443c'); },
  // sand sparkles float in the light
  air(g, p, t) { for (let i = 0; i < 18; i++) { g.globalAlpha = .2 + .35 * Math.sin(t * .8 + i * 2) ** 2; p.rect((i * 67 + t * (3 + i % 3)) % 580, 118 + (i * 43) % 140 + Math.sin(t * .5 + i) * 6, 1 + (i & 1), 1, '#fff0c0'); } g.globalAlpha = 1; },
  ambient: '#c0a4b8', warm: .75, sky: '#ffdcae', floor: '#d8a880', fireLight: '#ff8a48', lampLight: '#ffb04a', lampPool: '#d99a58', lampGlow: .28, fly: null,
  rush: { come: 'Rush hour! The evening caravan is here.', go: 'The caravan is trotting home. Great work!', fx: 'bell' },
  // slow plucked notes, evening crickets, trickling water, a soft wind and faraway camel bells
  sound: { chords: [[45, 52, 57, 64], [43, 50, 59, 62], [41, 48, 57, 64], [43, 50, 55, 62]], scale: [57, 60, 62, 64, 67, 69, 72, 74], step: .46, every: 8, lead: ['triangle', 1.3, .048], busy: [.55, .14], wind: .06,
    nature(S, A, t, b) { if (b % 24 === 0) wave(S, A, t, 180, 560, 7, .08); if (b % 3 === 0) S.tone('nature', 700 + Math.random() * 500, t + Math.random() * .2, .07, .009, 'sine', 1300); if (b % 8 === 5 && Math.random() < .6) for (let i = 0; i < 3; i++) S.tone('nature', 3900, t + i * .06, .04, .007); if (b % 16 === 11 && Math.random() < .6) for (const [f, d] of [[520, 0], [660, .3], [520, .62]]) S.tone('nature', f, t + d, .5, .01, 'triangle'); } },
};
