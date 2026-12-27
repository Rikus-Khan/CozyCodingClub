'use strict';
/* Cat Potion Café: café 14, a treehouse built around a giant trunk, high in the rainforest canopy. */

/* ───────── Ingredients, toppings and cups ───────── */
// A little orchid: three thin petals behind, two wide ones in front and a bright middle
function rfOrchid(p, x, y, s, c, mid = '#ffd04a') {
  for (const a of [-1.57, .75, 2.4]) p.ball(x + Math.cos(a) * s * .75, y + Math.sin(a) * s * .75, Math.max(1, s * .38), Math.max(1, s * .5), mix(c, '#ffffff', .3), .3);
  for (const d of [-1, 1]) p.ball(x + d * s * .7, y - s * .1, s * .62, s * .5, c, .4); p.ball(x, y + s * .25, Math.max(1, s * .32), Math.max(1, s * .4), '#d9366f', .2); p.rect(x - (s > 4 ? 1 : 0), y - 1, s > 4 ? 2 : 1, s > 4 ? 2 : 1, mid);
}
Object.assign(ICONS, {
  // a cacao pod, cut open to show its beans
  rf_cacao(p) { p.poly([[3, 15], [5, 7], [12, 2], [17, 3], [17, 9], [12, 16], [5, 18]], '#a8502f'); p.poly([[3, 15], [5, 7], [12, 2], [14, 2], [6, 10], [5, 17]], '#d9803f'); p.poly([[7, 15], [8, 10], [13, 5], [15, 6], [14, 10], [10, 15]], '#fff0d8'); for (const [x, y] of [[13, 7], [11, 9], [13, 10], [9, 12], [11, 13]]) p.ball(x, y, 1.6, 1.5, '#7a3f34', .2); p.rect(17, 1, 2, 3, '#6b4a34'); },
  // vanilla flower with two long pods
  rf_vanilla(p) { for (const [x0, k, c] of [[5, 1, '#4f3028'], [9, .8, '#6b4034']]) for (let i = 0; i < 17; i++) { const x = x0 + i * .72 * k, y = 18 - i + Math.sin(i / 16 * Math.PI) * 2; p.rect(x, y, 3, 2, c).rect(x, y, 1, 1, '#c08a60'); } petals(p, 7, 13, 6, 4, 2.4, '#fff2c4', '#ffb82e'); p.dot(6, 9, '#ffffff'); },
  // passion fruit: a purple half full of golden pulp
  rf_passion(p) { p.ball(13, 7, 5.6, 5.4, '#7a3f8c', .2); p.ball(8, 12.5, 7, 6.6, '#8c4a9c', .1); p.flat(8, 12, 5.8, 5.2, '#ffe9d4'); p.flat(8, 12, 4.6, 4, '#ffb52e'); for (const [x, y] of [[6, 10], [9, 10], [5, 13], [8, 13], [11, 12]]) p.rect(x, y, 1, 2, '#4a2a34').dot(x + 1, y, '#ffe890'); leafShape(p, 14, 3, .5, -.2, '#6fbf5c'); },
  rf_pine(p) { for (const [a, b] of [[-.8, -.5], [.8, -.5], [-.4, -.8], [.4, -.8], [0, -.9]]) leafShape(p, 10, 7, a, b, '#5fae4e'); p.ball(10, 13, 5.6, 6.4, '#f2b233', .3); p.atop(() => { for (let i = -12; i < 20; i += 4) for (let j = 7; j < 20; j++) p.dot(i + j, j, '#c97f2a').dot(20 - i - j, j, '#c97f2a'); }); p.rect(7, 10, 1, 2, '#fff0a8'); },
  rf_guava(p) { p.ball(13, 8, 5.4, 5.6, '#a8cf5a', .3); p.ball(8, 12, 7, 6.6, '#8fbf4a', .1); p.flat(8, 12, 5.8, 5.4, '#ffd8c8'); p.flat(8, 12, 4.8, 4.4, '#ff7a8c'); for (const [x, y] of [[6, 10], [9, 9], [5, 13], [8, 14], [11, 12], [8, 12]]) p.dot(x, y, '#fff0c0'); p.rect(15, 2, 1, 2, '#6b4a34'); },
  rf_acai(p) { for (let i = 0; i < 14; i++) p.dot(10 + Math.sin(i / 5) * 2, 2 + i, '#6f8f4a'); for (const [x, y] of [[6, 6], [13, 6], [9, 9], [15, 11], [4, 11], [11, 13], [7, 15], [14, 16]]) { p.ball(x, y, 2.9, 2.9, '#5a3a8c', .2); p.dot(x - 1, y - 1, '#c8b0f0'); } },
  // toppings
  rf_choc(p) { p.poly([[3, 7], [13, 2], [18, 12], [8, 18]], '#5a3028'); for (const [x, y] of [[6, 7], [11, 4.5], [8.4, 11.6], [13.4, 9]]) { p.poly([[x - 2, y], [x + 2, y - 2], [x + 4, y + 2], [x, y + 4]], '#a8663f'); p.poly([[x - 2, y], [x + 2, y - 2], [x + 2.6, y - 1], [x - 1.4, y + 1]], '#e0a070'); } p.poly([[8, 18], [6, 14], [10, 13], [16, 10], [18, 12]], '#ffcf5e'); p.poly([[8, 18], [6, 14], [8, 14], [10, 17]], '#fff0b0'); p.rect(13, 13, 2, 1, '#fff6d0'); },
  rf_bloom(p) { rfOrchid(p, 10, 10, 7.4, '#ff7ac0'); },
  // a green gummy tree frog
  rf_frog(p) { for (const s of [-1, 1]) { p.ball(10 + s * 6, 15, 3, 2.6, '#5fc84a', .2); p.rect(10 + s * 7 - 1, 17, 3, 1, '#ff9a3c'); } p.ball(10, 12.5, 6.4, 5, '#7fdc5a', .4); for (const s of [-1, 1]) { p.ball(10 + s * 4, 6.5, 2.8, 2.8, '#7fdc5a', .4); p.ball(10 + s * 4, 6.5, 1.7, 1.8, '#ff5a3c', .6); p.rect(10 + s * 4, 6, 1, 2, '#3a1f34'); } p.rect(7, 12, 6, 1, '#2f6f34').dot(6, 11, '#2f6f34').dot(13, 11, '#2f6f34'); p.rect(7, 9, 3, 1, '#e0ffc0'); },
});
Object.assign(MORE_NAMES, { rf_cacao: 'cacao', rf_vanilla: 'vanilla', rf_passion: 'passion fruit', rf_pine: 'tiny pineapple', rf_guava: 'pink guava', rf_acai: 'açaí berries', rf_choc: 'a chocolate square', rf_bloom: 'a sugar orchid', rf_frog: 'a gummy tree frog', rf_pod: 'cacao pod cup', rf_bamboo: 'bamboo cup', rf_petal: 'petal glass' });
// How wide each cup is from its bottom to its top, how full it should be, and its colors
Object.assign(CUP_SHAPE, { rf_pod: t => .17 + .25 * Math.sin((.08 + t * .74) * Math.PI), rf_bamboo: t => (t > .46 && t < .54) || t < .06 ? .31 : .28, rf_petal: t => t < .22 ? .13 + (.22 - t) * .7 : .13 + .36 * ((t - .22) / .78) ** .7 });
Object.assign(CUP_LINE, { rf_pod: .74, rf_bamboo: .78, rf_petal: .76 });
Object.assign(CUP_TINT, { rf_pod: ['#f0a860', '#d98048', '#9a4a30'], rf_bamboo: ['#e4f0a0', '#b8d070', '#7f9a44'], rf_petal: ['#ffe4f4', '#ffb8dc', '#d06fa8'] });

/* ───────── The view: misty treetops ───────── */
// One round treetop made of leafy clumps, lit from the top left
function rfCrown(p, R, x, y, w, h, c) {
  const n = Math.round(w * .7); for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()), X = x + Math.cos(a) * w * d, Y = y + Math.sin(a) * h * d; p.ball(X, Y, w * .2 + 1.5, h * .26 + 1.2, mix(c, Y > y ? '#1f4a4a' : '#e8f08a', Math.round(Math.abs(Y - y) / h * 3) / 10), X < x ? .4 : -.2); }
}
// A tall tree that pokes out above all the others
function rfTall(p, R, x, y, h, w, c, bark) { for (let i = 0; i < h; i++) { const k = 1.5 + i / h * 2; p.rect(x - k + Math.sin(i / 9) * 1.2, y + i, k * 2, 1, bark).rect(x - k + Math.sin(i / 9) * 1.2, y + i, 1, 1, mix(bark, '#ffffff', .4)); } for (const s of [-1, 1]) for (let i = 0; i < w * .5; i++) p.rect(x + s * i, y + 9 - i * .5, 2, 2, bark); for (const [a, b, r] of [[-.55, 1, .55], [.55, 0, .55], [0, -4, .7]]) rfCrown(p, R, x + a * w, y + b, w * r, 6, c); }
// A palm made of long bending leaves
function rfPalm(p, x, y, h, s, c) { for (let i = 0; i < h; i++) p.rect(x + Math.sin(i / 14) * 2, y + i, 3, 1, i % 4 ? '#7a6a4a' : '#5a5040'); for (const a of [-2.9, -2.4, -1.9, -1.3, -.8, -.3]) for (let i = 0; i < s; i++) { const X = x + 1 + Math.cos(a) * i, Y = y + Math.sin(a) * i * .7 + i * i * .045; p.rect(X, Y, 2, 1, ramp(c)[3]); if (i > 2) p.rect(X, Y + 1, 1, 1 + (1 - i / s) * 5, ramp(c)[i % 2 + 1]); } }
function rfViewArt() {
  const w = 570, h = 116, R = seeded(1414), sky = new Px(w, h), far = new Px(w, h), mid = new Px(w, h), near = new Px(w, h), bow = new Px(260, 100);
  fade(sky, 0, 0, w, h, ['#6fb8d0', '#8fd0d4', '#b4e4d4', '#d8f0cc', '#f8f0c0', '#ffe8b0']); for (const [r, a] of [[30, .16], [21, .22], [13, .4]]) { sky.g.globalAlpha = a; sky.flat(400, 26, r, r, '#fff8d0'); } sky.g.globalAlpha = 1; sky.ball(400, 26, 8, 8, '#fff4c0', 1);
  // soft blue hills with a tall waterfall
  for (const [c, y0, a, f, s] of [['#9cc8c8', 50, 9, 47, 0], ['#7fb4ac', 60, 7, 31, 2]]) for (let x = 0; x < w; x++) { const y = y0 - Math.sin(x / f + s) * a - Math.sin(x / 13 + s) * 2; far.rect(x, y, 1, h - y, c).rect(x, y, 1, 2, mix(c, '#ffffff', .35)); if (x % 5 < 2) far.rect(x, y + 5 + R() * 20, 3, 1, mix(c, '#3f7a80', .25)); }
  for (const cx of [105, 352]) { far.poly([[cx - 28, 82], [cx - 22, 38], [cx - 12, 33], [cx + 18, 34], [cx + 26, 44], [cx + 34, 82]], '#6fa098'); far.poly([[cx - 28, 82], [cx - 22, 38], [cx - 12, 33], [cx - 6, 34], [cx - 12, 82]], '#94c0b0'); rfCrown(far, R, cx, 34, 22, 4, '#7fb488'); far.rect(cx - 3, 36, 8, 46, '#d8f4f4').rect(cx - 3, 36, 2, 46, '#ffffff').rect(cx + 2, 36, 1, 46, '#a8dce4'); }
  for (let x = -4; x < w; x += 13) rfCrown(far, R, x, 78 + R() * 7, 10 + R() * 5, 7, '#7ab492');
  // the canopy
  for (const [x, y, s] of [[52, 34, 24], [214, 44, 20], [288, 30, 26], [438, 40, 24], [538, 32, 24]]) rfTall(mid, R, x, y, 70, s, '#5fa468', '#a89a80'); for (let x = -6; x < w + 8; x += 17) rfCrown(mid, R, x, 82 + R() * 10, 13 + R() * 6, 9, R() > .8 ? '#8fb84a' : '#4f9a62'); mid.rect(0, 92, w, 24, '#3f8058');
  for (const [x, c] of [[78, '#ffc84a'], [250, '#ff8fb8'], [330, '#ffc84a'], [470, '#ff8a5a']]) for (let i = 0; i < 34; i++) { const a = R() * TAU, d = Math.sqrt(R()); mid.rect(x + Math.cos(a) * 14 * d, 78 + Math.sin(a) * 7 * d, 2, 1, i % 3 ? c : '#fff0c0'); }    // trees in flower
  for (const [x, y, s] of [[96, 66, 19], [176, 72, 17], [308, 62, 20], [372, 72, 17], [520, 62, 20]]) rfPalm(near, x, y, 50, s, '#4f9a4a'); for (let x = -6; x < w + 8; x += 20) rfCrown(near, R, x, 98 + R() * 8, 16 + R() * 5, 10, R() > .5 ? '#2f7a4c' : '#3f8a4a'); near.rect(0, 106, w, 10, '#245a44');
  ['#ff8a7a', '#ffc46a', '#fff08a', '#9fe08a', '#8fc8f4', '#c0a4f0'].forEach((c, i) => { for (let a = Math.PI; a < TAU; a += .006) bow.rect(130 + Math.cos(a) * (124 - i * 3), 98 + Math.sin(a) * (92 - i * 3), 2, 3, c); });
  const twig = new Px(480, 80), rope = new Px(310, 60); for (const [x0, x1, y0, d] of [[592, 470, 34, .07], [150, 214, 44, .1]]) { const s = Math.sign(x1 - x0), n = Math.abs(x1 - x0); for (let i = 0; i < n; i += 2) { const y = y0 + i * d + Math.sin(i / 11) * 1.5, k = 6 - i / n * 4; twig.rect(x0 - 130 + s * i, y, 2, k, '#7a5a44').rect(x0 + s * i, y, 2, 1, '#8fae5a').rect(x0 + s * i, y + k - 1, 2, 1, '#4a3438'); } for (let i = 0; i < 5; i++) leafShape(twig, x0 - 130 + s * (n - 14 + i * 4), y0 + n * d - 1, s * (.3 + i * .15), (i % 2 ? .7 : -.7), i % 2 ? '#4f9a4a' : '#7cc45a'); }
  for (let i = 0; i < 145; i++) { const k = i / 145; rope.rect(300 - k * 290, 14 + k * 22 + Math.sin(k * Math.PI) * 7, 2, 1, '#6b4f44'); }
  return { rf_branch: twig.c, rf_rope: rope.c, rf_sky: sky.c, rf_far: far.c, rf_mid: mid.c, rf_near: near.c, rf_bow: bow.c };
}
// A toucan. s is the side it looks to
function rfToucan(p, x, y, s, t, k) {
  const n = Math.sin(t * .8 + k * 2) > .75 ? 1 : 0; p.poly([[x - s * 2, y - 3], [x - s * 5, y + 7], [x - s * 1, y + 7], [x + s, y - 2]], '#2a2440'); p.ball(x, y - 5, 4.4, 5.6, '#3a3354', .1); p.ball(x + s, y - 11 + n, 4, 3.8, '#3a3354', .2); p.flat(x + s * 2.4, y - 8 + n, 2.6, 3.6, '#fff4c0'); p.rect(x - 2, y + 1, 5, 1, '#e2553f').rect(x - 1, y + 2, 1, 1, '#8fa8c8').rect(x + 1, y + 2, 1, 1, '#8fa8c8');
  p.poly([[x + s * 4, y - 14 + n], [x + s * 11, y - 13 + n], [x + s * 14, y - 8 + n], [x + s * 4, y - 9 + n]], '#ff9a2e'); p.poly([[x + s * 4, y - 14 + n], [x + s * 11, y - 13 + n], [x + s * 12, y - 12 + n], [x + s * 4, y - 12 + n]], '#ffd84a'); p.poly([[x + s * 12, y - 12 + n], [x + s * 14, y - 7 + n], [x + s * 11, y - 9 + n]], '#3a2440'); p.flat(x + s * 2, y - 12 + n, 1.8, 1.8, '#6fd0f0'); p.dot(x + s * 2, y - 12 + n, '#1c1430');
}
// A sloth hanging from a branch, very slowly waving
function rfSloth(p, x, y, t) {
  const w = Math.round(Math.sin(t * .4) * 3), c = '#a88a68'; for (const [a, b] of [[-9, 0], [7, 0]]) { p.rect(x + a, y, 4, 10, '#8a6e54').rect(x + a, y, 1, 10, '#c4a884'); p.rect(x + a, y - 3, 1, 3, '#fff0d0').rect(x + a + 2, y - 3, 1, 3, '#fff0d0'); }
  p.ball(x, y + 12, 11, 7, c, .2); p.flat(x + 1, y + 10, 6, 2.6, '#8fae68'); p.ball(x - 11, y + 13, 6, 5.6, '#c4a884', .3); p.flat(x - 12, y + 14, 4.4, 3.8, '#f4e4c4'); for (const s of [-1, 1]) p.rect(x - 12 + s * 2.6 - 1, y + 12, 2, 3, '#6b4c40').dot(x - 12 + s * 2.6 - 1, y + 12, '#ffffff'); p.rect(x - 13, y + 15, 2, 1, '#4a3034').rect(x - 14, y + 17, 4, 1, '#8a5a50');
  p.rect(x - 5, y + 16, 3, 6 + w, '#8a6e54').rect(x - 5, y + 16, 1, 6 + w, '#c4a884').rect(x - 5, y + 22 + w, 1, 2, '#fff0d0').rect(x - 3, y + 22 + w, 1, 2, '#fff0d0');
}
// A macaw flying by
function rfMacaw(p, x, y, t, c, d) { const f = Math.round(Math.sin(t * 7 + y) * 4); p.rect(x - 4, y, 9, 3, c).rect(x - 12, y + 1, 8, 1, d).rect(x - 10, y + 2, 6, 1, c); p.ball(x + 6, y + 1, 2.6, 2.4, c, .2); p.rect(x + 7, y, 2, 1, '#fff4e0').rect(x + 9, y + 1, 1, 2, '#3a2a3c'); p.poly([[x - 2, y + 1], [x + 3, y + 1], [x - 1, y - f * 1.6], [x - 5, y - f * 1.6]], d); p.rect(x - 2, y + 1, 4, 1, '#ffd04a'); }
// Clouds and mist are painted once and then reused, so the game stays quick
const rfPuffs = {};
function rfPuff(p, x, y, s, c = '#ffffff') { const k = s + c; if (!rfPuffs[k]) { const q = new Px(Math.ceil(36 * s), Math.ceil(20 * s)); puff(q, 19 * s, 10 * s, s, c); rfPuffs[k] = q.c; } p.g.drawImage(rfPuffs[k], Math.round(x - 19 * s), Math.round(y - 10 * s)); }
// How hard it is raining right now, from 0 to 1. Showers come and go
const rfRain = t => Math.max(0, Math.min(1, Math.sin(t * .12 + .4) * 2.4 - 1.1));
function rfView(g, p, t, group) {
  const X = 60, Y = 4, wet = rfRain(t); g.save(); g.beginPath(); g.rect(94, 6, 498, 112); g.clip();
  g.drawImage(art.rf_sky, X + far(0), Y); const after = Math.max(0, Math.min(1, Math.sin(t * .12 - .9) * 2 - .6)) * .6; if (after > 0) { g.globalAlpha = after * (1 - wet); g.drawImage(art.rf_bow, 330 + far(.04), 8); g.globalAlpha = 1; }
  for (let i = 0; i < 4; i++) { g.globalAlpha = .75; rfPuff(p, 80 + (i * 143 + t * (2 + i % 2)) % 540, 18 + i % 3 * 9, .6 + i % 2 * .3); } g.globalAlpha = 1;
  g.drawImage(art.rf_far, X + far(.1), Y - 8); for (const cx of [105, 352]) for (let i = 0; i < 7; i++) p.rect(X + cx - 3 + i * 3 % 8 + far(.1), Y + 28 + (i * 13 + t * 26) % 44, 1, 5, i % 2 ? '#ffffff' : '#b8e4ec');
  g.globalAlpha = .5; for (let i = 0; i < 5; i++) rfPuff(p, 70 + (i * 121 + t * 3) % 560 + far(.16), 64 + i % 2 * 6, 1.3, '#eefaf0'); g.globalAlpha = 1;       // mist between the trees
  g.drawImage(art.rf_mid, X + far(.2), Y - 17); g.globalAlpha = .38; for (let i = 0; i < 4; i++) rfPuff(p, 60 + (i * 157 + t * 5) % 580 + far(.25), 73 + i % 2 * 6, 1.5, '#e4f8ec'); g.globalAlpha = 1;
  const m = (t * 17) % 900; rfMacaw(p, 60 + m, 34 + Math.sin(t * .7) * 5, t, '#e2453f', '#3f7fd8'); rfMacaw(p, 38 + m, 42 + Math.sin(t * .7 + 1) * 5, t + .4, '#3f8fe0', '#ffc23a');
  g.drawImage(art.rf_near, X + far(.32), Y - 19);
  p.rect(90, 98, 506, 20, '#245a44');
  // the zip line: a rope with baskets, and visitors ride in at rush hour
  const zx = k => 600 - k * 290 + far(.38), zy = k => 14 + k * 22 + Math.sin(k * Math.PI) * 7; g.drawImage(art.rf_rope, 300 + far(.38), 0);
  if (group > 0) for (let i = 0; i < 4; i++) { const k = (t * .07 + i / 4) % 1, x = zx(k), y = zy(k); g.globalAlpha = Math.min(1, group * 2); const c = ['#f0a050', '#8f97b5', '#f4f0f6', '#6b5a78'][i]; p.rect(x, y, 1, 9, '#4a3438'); p.ball(x, y + 11, 5, 4, c, .3); p.poly([[x - 5, y + 9], [x - 4, y + 4], [x - 1, y + 8]], c); p.poly([[x + 5, y + 9], [x + 4, y + 4], [x + 1, y + 8]], c); p.rect(x - 3, y + 11, 1, 1, '#241628').rect(x + 2, y + 11, 1, 1, '#241628'); p.rect(x - 6, y + 14, 13, 7, '#c98a4a').rect(x - 6, y + 14, 13, 1, '#ffd08a').rect(x - 6, y + 17, 13, 1, '#8f5a34'); g.globalAlpha = 1; }
  // big branches near the window, and who lives on them
  const o = far(.45); g.drawImage(art.rf_branch, 130 + o, 0);
  rfSloth(p, 548 + o, 42, t); rfToucan(p, 506 + o, 37, -1, t, 0); rfToucan(p, 176 + o, 44, 1, t, 1);
  // two hummingbirds zip about
  for (const i of [0, 1]) { const k = Math.floor(t * .5 + i * .5), f = Math.min(1, (t * .5 + i * .5) % 1 * 3), at = n => [350 + (n * 37 + i * 50) % 92, 46 + (n * 23) % 24], a = at(k), b = at(k + 1), x = a[0] + (b[0] - a[0]) * f + o, y = a[1] + (b[1] - a[1]) * f; p.rect(x - 2, y, 5, 2, i ? '#3fc88a' : '#4f8fe8').rect(x + 3, y - 1, 2, 2, '#e2407a').rect(x + 5, y, 3, 1, '#3a2a3c').rect(x - 1, y - (Math.sin(t * 40) > 0 ? 3 : -2), 2, 3, '#d8f4f0'); }
  // the rope bridge to the next treehouse, seen through the door
  const bx = 122 + far(.5); p.rect(bx - 13, 54, 28, 15, '#a8744a').rect(bx - 13, 54, 28, 1, '#e0ac74').rect(bx - 3, 57, 8, 12, '#ffd98a').rect(bx - 11, 58, 5, 5, '#ffe8a8').rect(bx + 8, 58, 4, 5, '#ffe8a8').poly([[bx - 18, 55], [bx + 1, 41], [bx + 20, 55]], '#c9a85a'); p.poly([[bx - 18, 55], [bx + 1, 41], [bx + 1, 45], [bx - 12, 55]], '#ecd48a'); p.rect(bx - 17, 69, 36, 4, '#7a5238').rect(bx - 17, 69, 36, 1, '#c98f5c').rect(bx - 3, 73, 8, 45, '#5a4438');
  for (let i = 0; i <= 13; i++) { const k = (i / 13) ** 1.5, y = 72 + k * 44, W = 7 + k * 15, x = bx + 1 + Math.sin(t * .9 + i * .3) * (1 - k) * .8; p.rect(x - W, y, W * 2, 2 + k * 3, i % 2 ? '#c08a54' : '#d9a468').rect(x - W, y + 2 + k * 3, W * 2, 1, '#5a3a34'); for (const s of [-1, 1]) p.rect(x + s * (W + 1), y - 9 - k * 14, 1, 10 + k * 15, '#e8d09a').rect(x + s * (W + 1) - 1, y - 10 - k * 14, 3, 2, '#b8945a'); }
  if (wet > 0) { g.globalAlpha = wet * .22; p.rect(90, 0, 506, 118, '#5f8fa8'); g.globalAlpha = wet * .75; for (let i = 0; i < 80; i++) { const y = (i * 37 + t * (150 + i % 3 * 30)) % 124; p.rect(94 + (i * 61.7 - y * .15 + 500) % 500, y, 1, 4 + i % 3 * 2, i % 2 ? '#eafaff' : '#b8dcf0'); } g.globalAlpha = 1; }
  g.restore();
}

/* ───────── The treehouse ───────── */
// A wobbly wooden post, and a wobbly branch lying on its side
function rfPost(p, x, y0, y1, w, c) { const q = ramp(c); for (let y = y0; y < y1; y++) { const X = x + Math.sin(y / 12 + x) * 1.2; p.rect(X - 1, y, w + 2, 1, q[0]).rect(X, y, w, 1, q[2]).rect(X, y, 2, 1, q[3]).rect(X + w - 2, y, 2, 1, q[1]); if ((y * 7 + x) % 11 < 3) p.dot(X + 2 + (y >> 3) % Math.max(1, w - 3), y, q[1]); } }
function rfBeam(p, x0, x1, y, w, c) { const q = ramp(c); for (let x = x0; x < x1; x++) { const Y = y + Math.sin(x / 15 + y) * 1.2; p.rect(x, Y - 1, 1, w + 2, q[0]).rect(x, Y, 1, w, q[2]).rect(x, Y, 1, 1, q[4]).rect(x, Y + w - 1, 1, 1, q[1]); if ((x * 7 + y) % 13 < 4) p.dot(x, Y + 2 + (x >> 4) % Math.max(1, w - 3), q[1]); } }
const rfWrap = (p, x, y, w, h = 7) => { p.rect(x - 1, y, w + 2, h, '#8a6a44'); for (let i = 0; i < h; i += 2) p.rect(x - 1, y + i, w + 2, 1, '#f0d8a0'); };       // rope tied around a post
// A plant with a rosette of pointy leaves and a bright middle, the kind that grows on trees
function rfBromeliad(p, x, y, s, c = '#ff5a6a') { for (const a of [-3, -2.6, -.55, -.15]) leafShape(p, x, y, Math.cos(a) * s * .13, Math.sin(a) * s * .1 + .1, '#4f9a4a'); for (const a of [-2.2, -.95, -1.57]) leafShape(p, x, y, Math.cos(a) * s * .1, Math.sin(a) * s * .12, '#7cc45a'); for (const a of [-2.1, -1.57, -1.05]) leafShape(p, x, y, Math.cos(a) * s * .05, Math.sin(a) * s * .075, c); }
// A long hanging orchid stem
function rfSpray(p, x, y, s, c, n = 4) { for (const d of [-1, 0, 1]) leafShape(p, x, y, d * .7 - s * .2, .3, '#5fae52'); for (let i = 0; i < n * 5; i++) { const X = x + s * i * 1.1, Y = y - 5 + (i - 6) ** 2 * .09; p.rect(X, Y, 1, 1, '#5f8f44'); if (i % 5 === 4) rfOrchid(p, X, Y + 1, 3.6, c); } }
function rfBigLeaf(p, x, y, len, a, c) { const q = ramp(c), cx = Math.cos(a), sy = Math.sin(a); for (let i = 0; i < len; i++) { const w = Math.sin(Math.min(1, (i + 2) / len) ** .8 * Math.PI) * len * .3, b = i * i / len * .25; for (let j = -w; j <= w; j++) { const cut = Math.abs(j) > w * .45 && (i + Math.abs(j) * .5 | 0) % 6 === 0; if (!cut) p.rect(x + cx * i - sy * j, y + sy * i + cx * j + b, 1.6, 1.6, j < 0 ? q[3] : (i + Math.abs(j) * .5 | 0) % 6 === 2 ? q[1] : q[2]); } } for (let i = 0; i < len; i++) p.dot(x + cx * i, y + sy * i + i * i / len * .25, q[4]); }
// The rug is one giant green leaf with splits along its edges
function rfRug() {
  const p = new Px(250, 96), q = ramp('#5f9f56'); p.flat(118, 48, 108, 40, q[0]); p.flat(118, 47, 105, 38, '#d8e08a'); p.flat(118, 47, 102, 36, q[2]); p.poly([[210, 26], [246, 47], [210, 70]], q[2]);
  for (let y = 0; y < 47; y++) for (let x = 0; x < 250; x++) if (p.g.getImageData(x, y, 1, 1).data[1] === rgb(q[2])[1] && (x + y) % 2) p.dot(x, y, mix(q[2], '#c8e08a', .3));
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = 36 + i * 27; p.atop(() => { for (let j = 0; j < 36 - Math.abs(i - 3) * 4; j++) p.rect(x + j * .55, 47 + s * j, 2, 1, '#a8cf7a'); }); }
  hole(p, () => { for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const x = 44 + i * 27, e = 47 + s * 43; p.poly([[x + 8, e], [x + 1, 47 + s * 20], [x + 24, e]], '#000'); if (i % 2) p.flat(x + 14, 47 + s * 9, 4.5, 2, '#000'); } p.poly([[4, 38], [24, 47], [4, 56]], '#000'); });
  p.rect(20, 46, 224, 3, '#e4ec9a').rect(20, 48, 224, 1, q[1]); return p.outline().c;
}
function rfPaintRoom() {
  const W = 592, p = new Px(W, 270), R = seeded(214), wall = 114;
  // walls of split bamboo tied with rope
  for (let x = 0; x < W; x += 8) { const q = ramp(mix('#c9a660', R() > .5 ? '#a88a4a' : '#dcc07a', Math.round(R() * 7) / 10)); p.rect(x, 0, 8, wall, q[1]).rect(x, 0, 7, wall, q[2]).rect(x + 1, 0, 2, wall, q[3]); for (let y = R() * 26; y < wall; y += 24 + R() * 8) p.rect(x, y, 7, 2, q[1]).rect(x, y - 1, 7, 1, q[4]); }
  for (const y of [22, 88]) for (let x = 0; x < W; x += 4) p.rect(x, y + (x >> 2) % 2, 4, 2, '#8a6a44').rect(x, y + (x >> 2) % 2, 3, 1, '#f0d8a0');
  boards(p, R, W, wall, 270, 13, '#b8845c', '#a0704e', '#cc9c70');
  for (let i = 0; i < 16; i++) leafShape(p, R() * W, 134 + R() * 130, R() > .5 ? 1 : -1, R() * .8 - .4, ['#7a9a4a', '#c9a04a', '#5f8f4a'][i % 3]);      // leaves that blew in
  p.g.drawImage(rfRug(), 178, 166);
  p.rect(0, wall - 5, W, 6, '#7a5238').rect(0, wall - 5, W, 1, '#d09a64').rect(0, wall, W, 3, '#3a2a2c');
  // the open sides, with the canopy behind
  hole(p, () => { p.rect(103, 26, 40, 89, '#000').rect(156, 14, 70, 92, '#000').rect(312, 14, 150, 70, '#000').rect(472, 14, 114, 57, '#000'); });
  // rope railings under the views
  for (const [a, b, y] of [[156, 224, 98], [314, 462, 78], [472, 586, 67]]) { rfBeam(p, a, b, y + 4, 5, '#a8744a'); if (a === 156) { for (const d of [-20, -9]) for (let x = a; x < b; x++) p.rect(x, y + d + Math.sin((x - a) / (b - a) * Math.PI) * 4, 1, 2, x % 4 < 2 ? '#f0d8a0' : '#a8844a'); for (const x of [178, 202]) p.rect(x, 78, 3, 25, '#a8744a').rect(x, 78, 1, 25, '#e0ac74'); } }
  for (const [x, a, b, w] of [[92, 0, 120, 9], [145, 0, 120, 10], [462, 0, 114, 9], [584, 0, 114, 8]]) { rfPost(p, x, a, b, w, '#8f6244'); rfWrap(p, x, 24, w); rfWrap(p, x, 84, w, 5); }
  rfBeam(p, 98, 150, 22, 6, '#a8744a'); p.rect(100, 112, 46, 5, '#c08a54').rect(100, 112, 46, 1, '#f0c48a'); rfOrchid(p, 122, 23, 5.5, '#ff8fc8'); rfOrchid(p, 111, 25, 3.6, '#fff0f8'); rfOrchid(p, 133, 25, 3.6, '#fff0f8');
  p.flat(122, 126, 25, 6, '#6b4a34'); p.flat(122, 125, 23, 5, '#d0b070'); p.flat(122, 125, 17, 3.2, '#8fae5a'); p.flat(122, 125, 12, 2, '#d0b070');
  // the giant trunk, with roots that spread over the floor
  const q = ramp('#8a6248'), tx = 270; for (let y = 0; y < 137; y++) { const w = 45 + Math.max(0, (34 - y) / 34) ** 2 * 20 + Math.max(0, (y - 88) / 48) ** 2 * 20; for (let x = -w; x < w; x++) { const u = x / w, n = Math.sin(u * 17 + Math.sin(y / 19 + u * 4) * 1.6) + Math.sin(u * 41 + y / 8) * .35, l = 2.25 - u * 1.25 + n * .6 + ((x + y) & 1 ? .15 : -.15); if (y > 126 && Math.sin(u * 13) < (y - 128) / 8) continue; p.dot(tx + x, y, Math.abs(u) > .975 ? q[0] : q[Math.max(0, Math.min(3, Math.round(l)))]); } }
  for (const [x0, y0, s, n] of [[232, 19, -1, 80], [308, 19, 1, 150]]) for (let i = 0; i < n; i++) { const w = 15 - i / n * 9, y = y0 - 9 - Math.sin(i / n * 2.6) * 3; p.rect(x0 + s * i, y, 1, w, q[2]).rect(x0 + s * i, y, 1, 2, i % 7 < 4 ? '#7fa850' : '#5f8f4a').rect(x0 + s * i, y + w - 3, 1, 3, q[1]).rect(x0 + s * i, y + w, 1, 1, q[0]); if (i % 9 < 5) p.dot(x0 + s * i, y + 5 + i % 4, q[3]); }
  // the hollow where the cauldron sits, with a ring of stones
  for (let i = 0; i < 17; i++) { const a = Math.PI + i / 16 * Math.PI; p.ball(tx + Math.cos(a) * 34, 88 + Math.sin(a) * 35, 5, 4.6, ['#a89a94', '#8f9490', '#b8a898'][i % 3], .1); } for (const s of [-1, 1]) for (const y of [96, 105, 114]) p.ball(tx + s * 34, y, 5, 5, y % 2 ? '#9a9490' : '#b0a49a', .1);
  p.flat(tx, 88, 30, 32, '#3f2830'); p.rect(tx - 30, 88, 60, 33, '#3f2830'); p.flat(tx, 90, 27, 29, '#241820'); p.rect(tx - 27, 90, 54, 31, '#241820'); for (let i = 0; i < 26; i++) p.rect(tx - 25 + R() * 48, 66 + R() * 40, 1, 3, '#5a3434'); p.rect(tx - 44, 119, 88, 6, '#a89a94').rect(tx - 44, 119, 88, 1, '#e4dcd0').rect(tx - 44, 124, 88, 1, '#5a4a50'); for (let x = tx - 34; x < tx + 40; x += 15) p.rect(x, 120, 1, 4, '#6f6468');
  // things that grow on the trunk
  for (const [x, y, s, c] of [[235, 74, 1, '#e8b04a'], [231, 86, 1, '#d9803f'], [306, 98, -1, '#e8b04a']]) { p.flat(x, y, 7, 2.6, mix(c, '#3a2a2c', .5)); p.flat(x, y - 1, 7, 2.4, c); p.flat(x - 1, y - 2, 4, 1, '#fff0c0'); }
  for (let i = 0; i < 46; i++) { const s = R() > .5 ? 1 : -1; p.ball(tx + s * (34 + R() * 12), 30 + R() * 92, 2 + R() * 2, 1.4 + R(), R() > .5 ? '#6f9a48' : '#8fb85a'); }
  rfBromeliad(p, 247, 44, 20); rfBromeliad(p, 300, 56, 16, '#ffb03a'); rfSpray(p, 284, 36, 1, '#ff8fd0'); rfSpray(p, 238, 34, -1, '#fff0fa', 3);
  // the counter, made of green bamboo, with a leaf carved on the front
  counterBox(p, 336, 456, '#d9a864', '#7f9f4a', 8); for (let x = 340; x < 450; x += 8) { const y = 104 + (x * 7) % 15; p.rect(x, y, 7, 2, '#4f6f34').rect(x, y - 1, 7, 1, '#c8dc80'); } p.ball(396, 112, 17, 12, '#c98f54', .1); p.flat(396, 112, 14, 9.6, '#e8bc80'); for (const s of [-1, 0, 1]) leafShape(p, 396, 118, s * .9, -1.3 + Math.abs(s) * .45, '#5f9a48'); rfWrap(p, 337, 99, 6, 5); rfWrap(p, 449, 99, 6, 5);
  [['rf_pod', 348, 13], ['rf_bamboo', 364, 14]].forEach(([k, x, h], i) => drawCup(p.g, k, x, 89, h, i ? 0 : .8, '#a8623f', [], 0, .9)); drawCup(p.g, 'rf_petal', 379, 89, 14, 0, '#ff8fc8', [], 0, .9); p.g.drawImage(icon('rf_frog'), 412, 70, 19, 19); p.g.drawImage(icon('rf_bloom'), 434, 70, 19, 19);
  // jar shelves hung on ropes
  for (const y of [42, 75, 108]) shelfBoard(p, 4, 90, y, '#b8804c', '#6b4a3a'); for (const x of [8, 84]) for (let y = 4; y < 110; y++) p.rect(x, y, 3, 1, y % 4 < 2 ? '#f0d8a0' : '#a8844a'); for (const y of [42, 75, 108]) for (const x of [9, 85]) p.ball(x, y + 5, 2.6, 2.6, '#f0d8a0', .1);
  shelfBoard(p, 474, 584, 108, '#b8804c', '#6b4a3a'); p.rect(474, 74, 110, 3, '#b8804c').rect(474, 74, 110, 1, '#f0c48a');
  // a roof of palm leaves, with vines hanging down
  for (let r = 0; r < 3; r++) for (let x = -4; x < W; x += 3) { const c = ['#8a6a3c', '#b8924f', '#dcbc70'][2 - r], l = 13 - r * 4 + R() * 4; p.rect(x, 0, 3, l, mix(c, '#5a4a30', Math.round(R() * 4) / 10)).rect(x, 0, 1, l - 2, mix(c, '#fff0b0', .3)); }
  p.rect(0, 0, W, 2, '#6b4a34'); [[2, 26], [96, 18], [153, 30], [160, 16], [218, 22], [322, 26], [330, 14], [398, 13], [456, 34], [470, 24], [480, 12], [582, 30], [574, 15], [46, 5]].forEach(([x, l]) => vine(p, x, 12, l, R));
  // floor corners: a basket of cacao, a backpack with a map, and big pots of leaves
  rfBigLeaf(p, 14, 252, 38, -1.9, '#3f8a4a'); rfBigLeaf(p, 16, 252, 42, -1.2, '#5fae52'); rfBigLeaf(p, 16, 254, 30, -.5, '#4f9a4a'); p.ball(14, 256, 13, 11, '#c9704a', .1); p.rect(1, 246, 27, 4, '#e89468').rect(1, 249, 27, 1, '#8a4438'); for (let x = 2; x < 27; x += 5) p.poly([[x, 258], [x + 2, 254], [x + 4, 258]], '#ffd98a');
  p.ball(52, 260, 14, 8, '#b8844a', .1); for (let y = 254; y < 268; y += 3) for (let x = 39; x < 66; x += 4) p.rect(x + y % 2 * 2, y, 2, 1, '#7a5238'); p.flat(52, 254, 13, 3.4, '#5a3a30'); for (const [x, y, c] of [[45, 252, '#d9803f'], [53, 250, '#e8a83a'], [60, 253, '#b8503a']]) { p.ball(x, y, 6, 3.8, c, .3); p.rect(x - 4, y, 8, 1, ramp(c)[1]).rect(x - 3, y - 2, 6, 1, ramp(c)[4]); } p.rect(39, 256, 27, 2, '#e0b070');
  rfBigLeaf(p, 578, 250, 38, -1.3, '#3f8a4a'); rfBigLeaf(p, 577, 250, 42, -2, '#5fae52'); rfBigLeaf(p, 576, 254, 28, -2.7, '#4f9a4a'); p.ball(578, 257, 13, 11, '#5f8fa0', .1); p.rect(565, 247, 27, 4, '#8fbcc4').rect(565, 250, 27, 1, '#3a5a70'); for (let x = 567; x < 590; x += 6) p.rect(x, 256, 3, 3, '#ffe8a8');
  p.ball(544, 256, 12, 12, '#6f8f4a', .1); p.rect(533, 246, 22, 7, '#8fae5a').rect(533, 246, 22, 1, '#d0e08a').rect(533, 252, 22, 1, '#3f5a34').rect(538, 255, 12, 9, '#5a7a3f').rect(538, 255, 12, 1, '#a8c46a').rect(542, 251, 4, 6, '#c98a4a').rect(543, 253, 2, 2, '#ffe08a'); p.ball(544, 243, 11, 3, '#e8a05a', .3); p.poly([[520, 262], [532, 258], [536, 266], [523, 269]], '#f8e8bc'); for (let i = 0; i < 5; i++) p.dot(524 + i * 2, 264 - (i & 1), '#d9583c'); p.rect(530, 261, 2, 2, '#5f9a48');
  here.jars.forEach(j => paintJar(p, j, '#8a9a4a')); return p.c;
}
function rfPaintTable() {                 // a slice of tree on twisted legs, with a leaf for a place mat
  const p = new Px(56, 40), q = ramp('#8f6244'); for (const [a, b] of [[20, 9], [36, 47], [28, 28]]) for (let i = 0; i < 14; i++) { const x = a + (b - a) * (i / 13) ** 2 + Math.sin(i / 3 + a); p.rect(x - 3, 24 + i, 6, 1, q[1]).rect(x - 3, 24 + i, 3, 1, q[3]); }
  p.flat(28, 21.5, 25, 8, q[0]); p.flat(28, 20.5, 25, 8, q[2]); for (let x = 5; x < 52; x += 3) p.rect(x, 24, 1, 3, q[1]); p.flat(28, 18.5, 25, 7.4, '#c08a58'); p.flat(28, 18.5, 23, 6.4, '#ecc48a'); for (const [a, b] of [[19, 5], [14, 3.8]]) { p.flat(28, 18.5, a, b, '#cf9c62'); p.flat(28, 18.5, a - 1.4, b - .9, '#ecc48a'); }
  p.flat(22, 18.5, 13, 4.4, '#4f8a44'); p.flat(22, 18, 12, 3.8, '#7cba58'); p.rect(11, 18, 23, 1, '#c8e48a'); for (let i = 0; i < 4; i++) p.rect(14 + i * 5, 16, 1, 5, '#a4d070'); p.ball(9, 34, 4, 2, '#7fa850'); p.ball(46, 35, 5, 2, '#6f9a48'); rfOrchid(p, 48, 33, 2.6, '#ff8fc8'); return p.outline().c;
}
function rfPaintFront() {                 // dark leaves close to the camera
  const p = new Px(672, 270); for (const [x, y, l, a, c] of [[-4, 276, 46, -.9, '#1f4a3a'], [18, 280, 38, -1.3, '#2a5a40'], [676, 276, 46, -2.2, '#1f4a3a'], [652, 280, 38, -1.8, '#2a5a40'], [-6, -8, 34, .7, '#24503c'], [678, -8, 34, 2.4, '#24503c'], [210, -12, 20, 1.2, '#24503c'], [452, -12, 20, 1.9, '#24503c']]) rfBigLeaf(p, x, y, l, a, c); return p.c;
}
let rfBarArt;
function rfBar(g2, w, h, t) {             // the close-up counter where you stir and pour
  const p = new Px(g2); if (!rfBarArt) { const a = rfBarArt = new Px(w, h), R = seeded(9); fade(a, 0, 0, w, 114, ['#8fd0d4', '#b4e4d4', '#d8f0cc', '#f8f0c0']); for (let x = 0; x < w + 10; x += 13) rfCrown(a, R, x, 76 + R() * 6, 11, 7, '#9ccaa0'); for (const x of [34, 206]) rfTall(a, R, x, 44, 70, 24, '#6fae6c', '#a89a80'); for (let x = 0; x < w + 14; x += 17) rfCrown(a, R, x, 100 + R() * 7, 14, 10, '#4f9a5a'); for (let x = 0; x < w; x += 3) a.rect(x, 0, 3, 6 + R() * 6, ['#b8924f', '#dcbc70', '#8a6a3c'][R() * 3 | 0]); for (const x of [6, 60, 184, 232]) vine(a, x, 9, 18 + R() * 20, R); rfSpray(a, 12, 48, 1, '#ff8fd0', 2);
    for (let x = 0; x < w; x += 12) { const q = ramp(x % 24 ? '#7f9f4a' : '#8fae58'); a.rect(x, 120, 12, h - 120, q[1]).rect(x, 120, 11, h - 120, q[2]).rect(x + 1, 120, 2, h - 120, q[3]).rect(x, 132 + x % 7, 11, 2, q[1]); } a.rect(0, 112, w, 10, '#d9a864').rect(0, 112, w, 2, '#f8d8a0').rect(0, 120, w, 2, '#7a5238'); }
  g2.drawImage(rfBarArt.c, 0, 0); for (let i = 0; i < 3; i++) { g2.globalAlpha = .4; rfPuff(p, (i * 97 + t * 5) % (w + 40) - 20, 82 + i * 5, 1.2, '#eefaf0'); } g2.globalAlpha = 1; for (let i = 0; i < 2; i++) rfFlutter(p, 40 + i * 150 + Math.sin(t * .5 + i * 2) * 26, 40 + Math.sin(t * .8 + i) * 16, t + i); return p;
}
// A big shiny blue butterfly
function rfFlutter(p, x, y, t, c = '#3f8ff0') { const w = 1 + Math.abs(Math.round(Math.sin(t * 6) * 4)); for (const s of [-1, 1]) { const X = s > 0 ? x + 1 : x - w; p.rect(X, y - 3, w, 4, c).rect(X, y - 3, w, 1, '#2a3a78').rect(X, y + 1, Math.max(1, w - 1), 2, '#6fc4ff'); } p.rect(x, y - 3, 1, 6, '#2a2440'); }

/* ───────── What rainforest cats wear. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
Object.assign(WARDROBE, {
  // an explorer's floppy hat with a leaf in the band
  rf_explorer(p, x, y, fx, back, c) { p.ball(x, y + 3, 17, 3.8, c, .1); p.ball(x, y - 2, 9.5, 6.4, c, .3); p.rect(x - 9, y, 19, 3, '#5f8f4a').rect(x - 9, y, 19, 1, '#8fbe64'); leafShape(p, x + 6, y + 1, .5, -1, '#7cd05a'); if (!back) { p.rect(x - 13, y + 7, 1, 7, '#8a5a3c').rect(x + 13, y + 7, 1, 7, '#8a5a3c'); } },
  // a birdwatcher's cap, with binoculars around the neck
  rf_binos(p, x, y, fx, back, c) { p.ball(x, y, 9.8, 6, c, .2); p.rect(x - 9, y + 2, 19, 2, c[1]); if (back) { for (let i = 0; i < 7; i++) p.rect(x - 6 + i * 2, y + 19 + (i % 6 ? 1 : 0), 2, 1, '#4a3438'); return; } p.ball(x + fx * 2, y + 4, 11, 2.4, c, .5); p.rect(x - 1 + fx, y - 3, 3, 3, '#fff0d0'); const X = Math.round(x + fx * .7); for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) p.dot(X + s * (7 - i * .5), y + 18 + i, '#4a3438'); p.ball(X + s * 3.4, y + 27, 3, 4, '#5a4a5c', .3); p.flat(X + s * 3.4, y + 30, 2.4, 1.8, '#8fe0f4'); } p.rect(X - 1, y + 25, 2, 3, '#3a2f44'); },
  // a plant scientist's round glasses, and a leaf in a glass tube
  rf_loupe(p, x, y, fx, back) { leafShape(p, x + 10, y + 2, .3, -1, '#7cd05a'); if (back) return; WARDROBE.glasses(p, x, y, fx, back); p.rect(x + 7, y + 25, 5, 10, '#d8f4f4').rect(x + 7, y + 25, 5, 2, '#c98a4a').rect(x + 7, y + 27, 1, 8, '#ffffff'); p.rect(x + 9, y + 29, 1, 5, '#4f9a4a'); p.ball(x + 10, y + 29, 1.4, 1.4, '#7cd05a'); },
  // one giant leaf keeps the rain off
  rf_leafhat(p, x, y, fx, back) { const q = ramp('#5fae52'); p.poly([[x - 19, y + 6], [x - 12, y - 3], [x, y - 8], [x + 12, y - 3], [x + 19, y + 6], [x + 8, y + 3], [x, y + 5], [x - 8, y + 3]], q[2]); p.poly([[x - 19, y + 6], [x - 12, y - 3], [x, y - 8], [x, y - 3], [x - 9, y + 1]], q[3]); for (const s of [-1, 1]) for (const k of [5, 10, 14]) for (let i = 0; i < 5; i++) p.dot(x + s * (k - i * .8), y + 1 - i + k * .2, q[1]); p.rect(x, y - 9, 1, 13, q[4]).rect(x, y - 13, 2, 5, q[1]); for (const [a, b] of [[-12, 1], [9, -1], [15, 4]]) p.ball(x + a, y + b, 1.4, 1.6, '#c8f0ff', .6); },
  // a crown of orchids
  rf_orchids(p, x, y) { for (let i = -11; i < 12; i++) p.rect(x + i, y + 3 - (1 - Math.abs(i) / 11) * 3, 1, 2, '#4f8f44'); for (const [a, b, s, c] of [[-10, 3, 3.6, '#ffb0e0'], [10, 3, 3.6, '#ffb0e0'], [0, -1, 5, '#ff7ac0']]) rfOrchid(p, x + a, y + b, s, c); },
  // a sun visor and a camera for taking pictures of birds
  rf_camera(p, x, y, fx, back, c) { p.rect(x - 12, y + 2, 24, 3, c[2]).rect(x - 12, y + 2, 24, 1, c[3]); if (back) return; p.ball(x + fx * 1.5, y + 5, 12, 2.4, c, .5); const X = Math.round(x + fx * .7); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) p.dot(X + s * (7 - i * .3), y + 18 + i, '#6b3f34'); p.rect(X - 6, y + 24, 13, 9, '#4a4458').rect(X - 6, y + 24, 13, 2, '#d8d0c8').rect(X + 3, y + 22, 3, 2, '#ff7a5a'); p.ball(X, y + 29, 3.4, 3.4, '#8a8298', .4); p.flat(X, y + 29, 2, 2, '#6fd0f0'); },
});
const RF_CLOTHES = [
  () => ({ wear: { k: 'vest', c: any('#a8985a', '#8a9a5a'), d: any('#e2574f', '#ffb03a'), sleeve: '#f4e6c4' }, hat: 'rf_explorer', hatColor: any('#d8bc7a', '#c0a868') }),
  () => ({ wear: { k: 'coat', c: '#f0f4ec', d: '#8fc87a', e: '#5f9a48' }, hat: 'rf_loupe' }),
  () => ({ wear: { k: 'plaid', c: any('#5f8f6a', '#c8704a', '#4f7f9a'), d: '#ffe0a0' }, hat: 'rf_binos', hatColor: any('#e8a03a', '#5f8f4a', '#d9583c') }),
  () => ({ wear: { k: 'puffer', c: any('#ffd04a', '#ff8f6a', '#4fb8c0'), d: '#fff4e0' }, hat: 'rf_leafhat' }),
  () => ({ wear: { k: 'floral', c: any('#3f9a8a', '#8a5fb0', '#f08a5a'), d: '#fff4d8' }, hat: any('rf_camera', 'rf_orchids'), hatColor: any('#ffb03a', '#ff8fa8') }),
  () => ({ wear: { k: 'overalls', c: any('#5f8f4a', '#a8704a'), d: any('#ffe4a8', '#ffc8d8') }, hat: any('rf_orchids', 'rf_explorer'), hatColor: '#e4cc88' }),
];
/* ───────── Guests who are only pretending to be cats ───────── */
// A walking snap plant with lovely manners, a bow tie and a napkin
const rfSnappy = blender('rf_snappy', (p, o) => {
  const b = o.bob, X = o.x + o.side, green = '#6fc04a'; for (const s of [-1, 1]) for (const k of [0, 1, 2]) p.rect(o.x + s * (3 + k * 4) - 2, 60 + k - Math.max(0, s * o.step) * 2, 5, 3, '#a8784a').rect(o.x + s * (3 + k * 4) - 2, 60 + k - Math.max(0, s * o.step) * 2, 5, 1, '#dcb07a');      // little root feet
  p.poly([[o.x - 11, 47 + b], [o.x + 11, 47 + b], [o.x + 8, 61], [o.x - 8, 61]], '#c9643f'); p.poly([[o.x - 11, 47 + b], [o.x - 6, 47 + b], [o.x - 5, 61], [o.x - 8, 61]], '#ef9468'); p.rect(o.x - 13, 45 + b, 26, 4, '#e07a50').rect(o.x - 13, 45 + b, 26, 1, '#ffc09a'); p.flat(o.x, 45 + b, 10, 1.6, '#5a3a34'); p.rect(o.x - 3, 34 + b, 6, 12, '#5aa03f').rect(o.x - 3, 34 + b, 2, 12, '#8fd868');
  for (const s of [-1, 1]) { const y = 43 + b + s * o.step; for (let i = 0; i < 9; i++) p.rect(o.x + s * (3 + i * 1.2), y - 2 + Math.sin(i / 3) * 3, 2, 2, '#5aa03f'); leafShape(p, o.x + s * 13, y - 1, s * .55, .6, '#8fd868'); }
  // an open leaf trap with a pink middle and soft curly lashes all the way around
  for (let i = 0; i < 17; i++) { const A = -Math.PI * 1.18 + i / 16 * Math.PI * 1.36, cx = Math.cos(A), sy = Math.sin(A); for (let j = 0; j < 5; j++) p.rect(o.x + cx * (16 + j), 22 + b + sy * (13 + j), 1, 1, j > 3 ? '#ff9ab8' : '#c8ec88'); }
  p.ball(o.x, 22 + b, 17, 14, green, .2); if (o.back) for (let i = -12; i <= 12; i += 4) p.rect(o.x + i, 11 + b + Math.abs(i) * .4, 1, 21 - Math.abs(i) * .7, '#4f9a3a');
  else {
    p.ball(X, 22 + b, 13.4, 11, '#ff8aa8', .5); for (const [x, y] of [[-9, 16], [9, 16], [-3, 13], [4, 14], [0, 16]]) p.rect(X + x, y + b, 1, 1, '#e0557f');
    for (const s of [-1, 1]) if (o.blink || o.happy) p.rect(X + s * 6 - 2, 20 + b, 4, 1, '#3a2038').dot(X + s * 6 - 3, 21 + b - (o.happy ? 0 : 2), '#3a2038').dot(X + s * 6 + 2, 21 + b - (o.happy ? 0 : 2), '#3a2038'); else { p.flat(X + s * 6, 20 + b, 2.6, 3.6, '#3a2038'); p.rect(X + s * 6 - 1, 18 + b, 2, 2, '#ffffff'); }
    p.rect(X - 1, 23 + b, 3, 2, '#c83f68').rect(X - 3, 26 + b, 1, 1, '#8a2450').rect(X - 2, 27 + b, 2, 1, '#8a2450').rect(X, 26 + b, 1, 1, '#8a2450').rect(X + 1, 27 + b, 2, 1, '#8a2450').rect(X + 3, 26 + b, 1, 1, '#8a2450'); penWhiskers(p, X, 24 + b, 7, '#6a2048');
    const B = o.x + o.side * .4; p.poly([[B - 8, 36 + b], [B, 40 + b], [B - 8, 44 + b]], '#4f6fd0'); p.poly([[B + 8, 36 + b], [B, 40 + b], [B + 8, 44 + b]], '#3f58b0'); p.rect(B - 1, 39 + b, 3, 3, '#ffd05a');
  }
  clipEars(p, o.x + o.side * .4, 12 + b, 12, '#e8903a');
}, ['Pardon me. Meow.', 'Purr, if I may?', 'I only bite cookies.', 'After you, please!'], 'hum', 1.1);

MORE_CAFES[14] = {
  name: 'Rainforest treehouse', blurb: 'A treehouse café high in the misty canopy', W: 592, start: 230,
  jars: [['rf_cacao', 28, 42], ['rf_vanilla', 66, 42], ['milk', 28, 75], ['honey', 66, 75], ['rf_passion', 28, 108], ['coconut', 66, 108], ['rf_pine', 494, 108], ['rf_guava', 529, 108], ['rf_acai', 564, 108]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[74, 206], [172, 250], [300, 218], [428, 252], [518, 206]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 270, station: 190, counter: { x: 396, l: 334, r: 458 }, homes: { taker: { x: 160, y: 156 }, gather: { x: 60, y: 146 }, mixer: { x: 220, y: 138 }, server: { x: 326, y: 148 }, finisher: { x: 444, y: 140 } },
  blocks: [[226, 114, 88, 14], [336, 114, 120, 15], [0, 244, 64, 26], [532, 244, 60, 26]], door: { x: 122, y: 125, back: true }, lanterns: [[96, 14], [226, 22], [330, 18], [466, 12]], windowLight: [[190, 56, 70], [122, 74, 46], [386, 50, 80], [530, 44, 64]],
  plants: [[16, 246, 34, '#5fb86a'], [576, 246, 34, '#5fb86a']],
  recipes: [
    { id: 'rf_slothcocoa', name: 'Sleepy Sloth Cocoa', items: ['rf_cacao', 'milk', 'rf_vanilla'], cup: 'rf_pod', top: 'rf_choc', color: '#a8623f', from: 0 },
    { id: 'rf_sunbeam', name: 'Canopy Sunbeam', items: ['rf_passion', 'honey', 'milk'], cup: 'rf_bamboo', top: 'rf_bloom', color: '#ffc23f', from: 2 },
    { id: 'rf_toucan', name: 'Toucan Fizz', items: ['rf_passion', 'coconut', 'rf_pine'], cup: 'rf_petal', top: 'rf_frog', color: '#ff8f3a', ice: 2, from: 5 },
    { id: 'rf_mistymorning', name: 'Misty Morning', items: ['coconut', 'coconut', 'milk', 'honey', 'rf_vanilla'], cup: 'mug', top: 'cream', color: '#f0e4c0', from: 9 },
    { id: 'rf_vineswing', name: 'Pink Vine Swing', items: ['rf_guava', 'rf_guava', 'rf_passion', 'rf_pine', 'honey'], cup: 'rf_petal', top: 'rf_bloom', color: '#ff7a90', ice: 2, from: 13 },
    { id: 'rf_junglerain', name: 'Jungle Rain', items: ['rf_acai', 'rf_acai', 'rf_guava', 'coconut', 'milk', 'honey', 'rf_vanilla'], cup: 'rf_bamboo', top: 'rf_frog', color: '#9a6fd8', from: 18 },
    { id: 'rf_treetop', name: 'Top of the Trees', items: ['rf_cacao', 'rf_vanilla', 'rf_passion', 'coconut', 'rf_pine', 'rf_guava', 'rf_acai', 'milk', 'honey'], cup: 'rf_pod', top: 'rf_bloom', color: '#d95f7a', from: 23 },
  ],
  cups: ['mug', 'rf_pod', 'rf_bamboo', 'rf_petal'], tops: ['cream', 'rf_choc', 'rf_bloom', 'rf_frog'], guests: [cats(RF_CLOTHES, 5, ['Purrr...', 'Mew! A toucan!', 'Shh, a sloth!', 'What a big leaf!', 'So high up!']), rfSnappy],
  shop: ['coconut', 'rf_pine', 'rf_guava', 'rf_acai'],   // ingredients to buy, cheapest first
  crew: {   // the treehouse helper team
    taker: { animal: 'cat', fur: '#d9a45e', pattern: 'spots', wear: { k: 'vest', c: '#8a9a5a', d: '#e2574f', sleeve: '#f4e6c4' }, hat: 'rf_explorer', hatColor: '#d8bc7a', eyes: '#8fe08a' },
    gather: { animal: 'cat', fur: 'brown', pattern: 'tabby', fluff: 1, wear: { k: 'overalls', c: '#5f8f4a', d: '#ffe4a8' }, hat: 'rf_leafhat', eyes: '#ffc85a' },
    mixer: { animal: 'cat', fur: 'grey', pattern: '', wear: { k: 'coat', c: '#f0f4ec', d: '#8fc87a', e: '#5f9a48' }, hat: 'rf_loupe', eyes: '#9be86a' },
    server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'plaid', c: '#c8704a', d: '#ffe0a0' }, hat: 'rf_binos', hatColor: '#5f8f4a', eyes: '#ffd75a' },
    finisher: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'dress', c: '#8a5fb0', d: '#ffd8f0' }, hat: 'rf_orchids' },
  },
  paint: () => ({ room: rfPaintRoom(), table: rfPaintTable(), cauldron: paintCauldron('#4f7f62'), front: rfPaintFront(), ...rfViewArt() }), view: rfView, bar: rfBar, brew: '#ffb84a',
  // a tree frog on the trunk that blinks, and drips from the roof when it rains
  live(g, p, t) {
    const n = t % 5 > 4.7, u = Math.sin(t * 3) > .6 ? 1 : 0; p.ball(300, 80, 4, 5, '#6fd84a', .3); for (const s of [-1, 1]) { p.rect(300 + s * 5 - 1, 77, 2, 1, '#4fa83a').rect(300 + s * 6 - 1, 75, 2, 2, '#ff9a3c').rect(300 + s * 5 - 1, 83, 2, 1, '#4fa83a').rect(300 + s * 6 - 1, 84, 2, 2, '#ff9a3c'); p.ball(300 + s * 3, 75, 2, 2, n ? '#6fd84a' : '#ff4f3a', .4); if (!n) p.dot(300 + s * 3, 75, '#2a1430'); } p.rect(299, 80, 3, 2 + u, '#d8ff9a');
    const wet = rfRain(t); if (wet > 0) for (let i = 0; i < 12; i++) { const a = (t * .9 + i * .37) % 1; g.globalAlpha = wet * (1 - a * .5); p.rect([112, 131, 166, 186, 208, 340, 372, 410, 440, 490, 530, 566][i], 14 + a * a * 58, 1, 3, '#e0f8ff'); } g.globalAlpha = 1;
  },
  drawCandle(p, x, y, t) { p.rect(x - 4, y - 7, 9, 9, '#8fc8c8').rect(x - 3, y - 6, 7, 7, '#3f6f5a').rect(x - 3, y - 6, 1, 6, '#e8fff8').rect(x - 3, y - 9, 7, 2, '#c98a4a').rect(x - 3, y - 9, 7, 1, '#f0c080'); for (const i of [0, 1, 2]) if (Math.sin(t * 2 + i * 2.1 + x) > -.3) p.rect(x - 2 + (i * 2 + Math.sin(t + i) + 1) % 5, y - 5 + (i * 2 + Math.cos(t * .8 + i) + 1) % 5, 2, 2, '#f8ff9a'); },     // a jar of glowing sparkles
  drawLamp(p, x, y, s) { for (let i = 8; i < y + 3; i++) p.rect(x, i, 1, 1, i % 3 ? '#e8d09a' : '#8a6a44'); const X = x + s; p.ball(X, y + 11, 6.4, 8.6, '#ff9a3c', .8); for (const i of [-3, 0, 3]) p.rect(X + i, y + 5 + Math.abs(i) * .5, 1, 12 - Math.abs(i), '#e2742c'); p.rect(X - 1, y + 7, 2, 7, '#fff4b8'); leafShape(p, X, y + 3, -.7, .1, '#5fae52'); leafShape(p, X, y + 3, .7, .1, '#7cc45a'); },     // lamps shaped like cacao pods
  // blue butterflies, a falling leaf and bits of golden light
  air(g, p, t) { for (let i = 0; i < 16; i++) { g.globalAlpha = .3 + .35 * Math.sin(t * .8 + i * 2) ** 2; p.rect(20 + (i * 73 + t * (2 + i % 3)) % 560, 122 + (i * 41) % 130 + Math.sin(t * .5 + i) * 6, 1 + (i & 1), 1, '#fff4b0'); } g.globalAlpha = 1; for (const i of [0, 1]) rfFlutter(p, 296 + Math.sin(t * .19 + i * 3) * 230, 150 + Math.sin(t * .43 + i * 2) * 26, t * .7 + i); const a = (t * .07) % 1; if (a < .8) leafShape(p, 250 + Math.sin(a * 22) * 16 + a * 60, 126 + a * 150, Math.cos(a * 22) * .6, .3, '#c8b04a'); },
  ambient: '#c8d0bc', warm: .6, sky: '#d8f0b8', floor: '#a89a68', lampLight: '#ffb04a', lampPool: '#c88a40', lampGlow: .26, candleLight: '#e8f880', candlePool: '#8a9a48', fly: null,
  rush: { come: 'Rush hour! Birdwatchers on the zip line.', go: 'The birdwatchers are off again. Great work!', fx: 'bell' },
  // bouncy wooden notes, with frogs, bird calls and passing rain
  sound: { chords: [[48, 55, 64, 67], [45, 52, 60, 67], [41, 53, 60, 69], [43, 55, 62, 65]], scale: [60, 62, 64, 67, 69, 72, 74, 76, 79], step: .27, every: 8, lead: ['triangle', .5, .065], busy: [.66, .3], wind: .03,
    nature(S, A, t, b) {
      if (b % 64 === 8) wave(S, A, t, 900, 3600, 9, .07); if (b % 14 === 5 && Math.random() < .6) for (let i = 0; i < 3; i++) S.tone('nature', 1700 + i * 260, t + i * .11, .1, .011, 'sine', 2300 - i * 200);
      if (b % 9 === 2 && Math.random() < .5) for (let i = 0; i < 2; i++) S.tone('nature', 420, t + i * .14, .07, .016, 'triangle', 620); if (b % 38 === 21) for (let i = 0; i < 4; i++) S.tone('nature', 560, t + i * .2, .12, .012, 'triangle', 430); if (Math.random() < .2) S.tone('nature', 1900 + Math.random() * 900, t, .04, .008, 'sine', 900);
    } },
};
