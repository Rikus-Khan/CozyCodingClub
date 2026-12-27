'use strict';
/* Cat Potion Café: café 3, a warm stone tea house high in the Himalaya. */

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  tealeaf(p) { leafShape(p, 10, 18, 0, -1.9, '#5f9f4a'); leafShape(p, 9, 16, -.8, -1, '#4f8a44'); leafShape(p, 11, 16, .8, -1, '#7ab85a'); },
  milk(p) { p.rect(6, 7, 8, 12, '#f7f3ea').rect(6, 7, 2, 12, '#ffffff').rect(12, 7, 2, 12, '#cfd2e0'); p.rect(7, 3, 6, 4, '#f7f3ea').rect(6, 1, 8, 3, '#c98a58').rect(6, 1, 8, 1, '#efc48c'); p.rect(6, 11, 8, 4, '#8fb8e0').rect(6, 11, 8, 1, '#c0dcf4'); p.ball(10, 13, 1.6, 1.4, '#ffffff', .6); },
  cardamom(p) { for (const [x, y, s] of [[6, 13, 1], [13, 14, -1], [10, 7, 1]]) { p.ball(x, y, 3.4, 5, '#a8c878', .3); p.rect(x - 1, y - 4, 1, 8, '#6f9a50').rect(x + 1, y - 3, 1, 7, '#d8eca8'); p.rect(x + s, y - 6, 1, 2, '#7a8a4a'); } },
  ginger(p) { p.ball(9, 12, 6, 4.4, '#d9a864', .2); p.ball(14, 8, 3.4, 4, '#e0b474', .2); p.ball(5, 7, 2.8, 3.4, '#d9a864', .2); p.ball(15, 14, 3, 2.6, '#c99550'); p.flat(15, 5, 2, 1.4, '#fff0b8'); for (const [x, y] of [[6, 11], [10, 14], [13, 9], [8, 9]]) p.rect(x, y, 3, 1, '#a87848'); },
  apricot(p) { p.ball(9.5, 11.5, 7, 6.8, '#ff9f4a', .2); p.ball(12, 13, 4, 4, '#ff8658', .1); for (let i = 0; i < 9; i++) p.dot(10 + Math.sin(i / 3) * 1.6, 6 + i, '#c9663a'); p.rect(10, 3, 1, 3, '#7a5a3a'); leafShape(p, 11, 4, .7, -.2, '#6fae52'); },
  pinksalt(p) { p.poly([[4, 18], [2, 11], [7, 5], [11, 9], [11, 18]], '#ff9f9c'); p.poly([[2, 11], [7, 5], [7, 18], [4, 18]], '#ffc4bc'); p.poly([[11, 18], [10, 11], [15, 7], [18, 12], [17, 18]], '#f78a90'); p.poly([[10, 11], [15, 7], [14, 18], [11, 18]], '#ffb0ac'); p.rect(5, 8, 1, 5, '#fff0ea').rect(13, 10, 1, 4, '#fff0ea'); },
  barley(p) { for (const [x, d] of [[6, -.25], [10, 0], [14, .25]]) { for (let i = 0; i < 17; i++) p.dot(x + d * (i - 5) * 1.2, 19 - i, '#b8954a'); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.ball(x + d * (i * 2 + 3) + s * 1.6, 10 - i * 1.8, 1.5, 1.6, '#ecc566', .3); } },
  buckthorn(p) { for (let i = 0; i < 16; i++) p.rect(3 + i, 15 - i * .7, 1, 2, '#7a5a44'); for (const [x, y] of [[5, 11], [8, 14], [9, 8], [12, 11], [14, 5], [16, 9], [6, 16], [12, 15]]) p.ball(x, y, 2.6, 2.6, '#ff8a2a', .3); leafShape(p, 6, 8, -.2, -.8, '#7fa87a'); leafShape(p, 16, 12, .2, .7, '#7fa87a'); },
  cinnamon(p) { for (const [x, y] of [[3, 13], [6, 9]]) { for (let i = 0; i < 12; i++) p.rect(x + i, y - i * .5, 2, 5, ['#8a4f30', '#b87040'][i % 5 ? 1 : 0]).rect(x + i, y - i * .5, 2, 1, '#e0a060'); p.ball(x, y + 2, 1.6, 2.5, '#6b3a28'); } },
  almond(p) { for (const [x, y] of [[6, 12], [13, 13], [10, 6]]) { p.ball(x, y, 3.2, 4.4, '#c98a52', .3); p.rect(x - 1, y - 2, 1, 5, '#8f5a34').rect(x + 1, y - 3, 1, 5, '#efc08a'); } },
  rhodo(p) { for (const [x, y] of [[6, 12], [14, 12], [10, 6]]) petals(p, x, y, 5, 2.6, 2.4, '#f0506e', '#ffd9a0'); leafShape(p, 3, 17, -.1, -.3, '#4f8a4a'); leafShape(p, 16, 17, .2, -.2, '#4f8a4a'); },
});
Object.assign(MORE_NAMES, { tealeaf: 'tea leaves', milk: 'warm milk', cardamom: 'cardamom', ginger: 'ginger', apricot: 'apricots', pinksalt: 'pink salt', barley: 'roasted barley', buckthorn: 'buckthorn berries', cinnamon: 'cinnamon sticks', almond: 'almonds', rhodo: 'mountain flowers', bowl: 'wooden bowl', chai: 'chai glass' });

/* ───────── The view: snowy peaks at sunrise ───────── */
// One snowy mountain with a sunny side and a shady side
function peak(p, x, base, h, w, R, lit, shade, rock) {
  let ridge = 0, a = 0, b = 0;
  for (let i = 0; i < h; i++) {
    const k = i / h, y = base - h + i; ridge += (R() - .48) * 1.8; a += (R() - .5) * 1.6; b += (R() - .5) * 1.6; const L = x - w * k * (.8 + .2 * k) + a, M = x + ridge, E = x + w * k * (.85 + .15 * k) + b;
    p.rect(L, y, Math.max(1, M - L), 1, lit).rect(M, y, Math.max(1, E - M), 1, shade);
    if (k > .22) for (let n = 0; n < w * k * .13; n++) { const X = L + R() * (E - L); p.rect(X, y, 1 + R() * 3 * k, 1, X < M ? mix(lit, rock, .55) : mix(shade, rock, .7)); }
  }
}
function paintPeaks() {
  const w = 300, sky = new Px(w, 96), far = new Px(w, 96), mid = new Px(w, 96), near = new Px(w, 96), R = seeded(77);
  fade(sky, 0, 0, w, 96, ['#3f63b8', '#5a83d0', '#86a9e4', '#bcc4ec', '#f6cfd2', '#ffdcb0']); sky.ball(70, 48, 9, 9, '#fff4c8', 1);
  peak(far, 44, 84, 46, 46, R, '#ffe6dc', '#9aa0d8', '#6f70b0'); peak(far, 214, 84, 52, 52, R, '#ffe6dc', '#9aa0d8', '#6f70b0'); peak(far, 278, 86, 40, 44, R, '#ffe0d4', '#9aa0d8', '#6f70b0'); peak(far, 96, 84, 38, 40, R, '#ffe0d4', '#9aa0d8', '#6f70b0');
  peak(far, 146, 86, 72, 60, R, '#fff4ea', '#8f98d8', '#5f64a8');          // the giant
  for (const [x, h, W] of [[10, 34, 44], [74, 26, 40], [120, 22, 38], [186, 30, 46], [244, 26, 42], [296, 34, 40]]) peak(mid, x, 92, h, W, R, '#cdd8f4', '#6676b8', '#3f4a80');
  for (let x = 0; x < w; x++) { const y = 80 - Math.sin(x / 34) * 5 - Math.sin(x / 13) * 1.5; near.rect(x, y, 1, 96 - y, (x + y | 0) % 5 ? '#6f8a5a' : '#7f9a64'); near.rect(x, y, 1, 2, '#eef4ff'); if (R() > .8) near.rect(x, y + 4 + R() * 8, 3, 1, '#a8b878'); }
  // stone houses and pine trees
  for (const [x, y, s] of [[30, 76, 1], [52, 80, .8], [170, 80, 1], [192, 76, .8], [262, 78, 1]]) { const W = 20 * s, H = 11 * s; near.rect(x, y - H, W, H + 3, '#f0e4d4').rect(x + W - 5, y - H, 5, H + 3, '#c9bcc4').rect(x - 2, y - H - 2, W + 4, 3, '#8a4a44').rect(x - 2, y - H - 2, W + 4, 1, '#f4f8ff'); for (let i = 3; i < W - 5; i += 7) near.rect(x + i, y - H + 4, 4, 4, '#4a3a58').rect(x + i, y - H + 4, 4, 1, '#ffd98a'); }
  for (const [x, y, s] of [[8, 82, 13], [84, 82, 14], [94, 84, 10], [148, 86, 12], [222, 82, 14], [234, 84, 10], [290, 84, 14]]) for (let i = 0; i < 3; i++) { near.poly([[x, y - s + i * s * .26], [x + s * (.2 + i * .09), y - s * .5 + i * s * .26], [x - s * (.2 + i * .09), y - s * .5 + i * s * .26]], '#3f6b5a'); near.rect(x - s * .1, y - s + i * s * .26 + 2, s * .16, 1, '#eef4ff'); }
  return { sky: sky.c, far: far.c, mid: mid.c, near: near.c };
}
const YAK = ['....bbbbbb....', '..bbbbbbbbbbw.', '.bbbbbbbbbbbbw', '.bbbbbbbbbbhhh', 'bbbbbbbbbbbbhh', 'b.dddddddddd..', '...d.d..d.d...'];
function drawPeaks(g, p, t, group) {
  const X = 142, Y = 6; g.save(); g.beginPath(); g.rect(120, 4, 250, 80); g.clip();
  g.drawImage(art.sky, X - 30 + far(0), Y); for (let i = 0; i < 4; i++) { const x = 110 + (i * 87 + t * (2 + i % 2)) % 300; g.globalAlpha = .75; puff(p, x + far(.06), 24 + i % 3 * 12, .55 + i % 2 * .25); } g.globalAlpha = 1;
  g.drawImage(art.far, X - 30 + far(.08), Y); for (let i = 0; i < 16; i++) { const a = (t * .22 + i / 16) % 1; g.globalAlpha = (1 - a) * .8; p.rect(X + 118 + a * 34 + far(.08), Y + 13 - a * 5 + Math.sin(i * 2.4) * 2, 4, 1, '#ffffff'); } g.globalAlpha = 1;     // snow blowing off the top
  g.drawImage(art.mid, X - 30 + far(.16), Y); g.globalAlpha = .55; for (let i = 0; i < 3; i++) puff(p, 120 + (i * 110 + t * 4) % 300 + far(.2), 68 + i * 3, 1); g.globalAlpha = 1; g.drawImage(art.near, X - 30 + far(.28), Y);
  // yaks grazing, and a big mountain bird gliding past
  for (const [x, y, s] of [[214, 80, 0], [264, 84, 2], [338, 81, 4]]) { const n = Math.sin(t * .5 + s) > .6 ? 1 : 0; YAK.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') p.dot(x + i + far(.3), y - 7 + j + (i > 10 ? n : 0), { b: '#4a3a4a', d: '#33283a', h: '#6b5560', w: '#e8dcc8' }[c]); })); }
  const bx = 130 + (t * 9) % 420, by = 26 + Math.sin(t * .6) * 5, f = Math.round(Math.sin(t * 1.4)); p.rect(bx - 9, by - f, 6, 1, '#4a4060').rect(bx - 4, by, 9, 2, '#4a4060').rect(bx + 4, by - f, 6, 1, '#4a4060').rect(bx - 1, by - 1, 3, 1, '#e8dcc8');
  // hikers' little lights climb the path in rush hour
  if (group > 0) for (let i = 0; i < 6; i++) { const x = 376 - group * (60 + i * 16) + far(.3), y = 84 - Math.abs(Math.sin(t * 5 + i)); p.rect(x, y - 6, 4, 6, ['#ef5a50', '#ffc23f', '#3fa8d8'][i % 3]).rect(x, y - 9, 4, 3, '#f5dfb8').rect(x + 1, y - 3, 2, 3, '#4a3a58'); }
  // strings of five-color flags in the wind
  for (const [x0, y0, x1, y1] of [[122, 14, 244, 46], [236, 40, 372, 12]]) for (let i = 0; i <= 60; i++) { const k = i / 60, x = x0 + (x1 - x0) * k + far(.42), y = y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * 9; p.rect(x, y, 2, 1, '#6b5560'); if (i % 6 === 3) for (let j = 0; j < 7; j++) p.rect(x - 3 + Math.sin(t * 3 + i + j * .5) * j * .22, y + 1 + j, 7, 1, ['#4f8fe0', '#fff8ee', '#ef5a50', '#5fb868', '#ffd04a'][Math.floor(i / 6) % 5]); }
  for (let i = 0; i < 26; i++) p.rect(122 + (i * 47 + t * (12 + i % 4 * 4)) % 250 + far(.5), 4 + (i * 31 + t * (9 + i % 3 * 4)) % 80, i % 4 ? 1 : 2, 1, '#ffffff');
  g.restore();
}

/* ───────── The room ───────── */
function paintTeaHouse() {
  const W = 568, p = new Px(W, 270), R = seeded(41), wall = 114;
  // rough white stone wall
  p.rect(0, 0, W, wall, '#b9a59a'); for (let y = 0, r = 0; y < wall; y += 10, r++) for (let x = -(r % 2) * 9 - R() * 6; x < W;) { const w = 14 + R() * 14, q = ramp(mix('#ecdcc6', R() > .5 ? '#d8c4b4' : '#f4e8d4', Math.round(R() * 8) / 10)); p.rect(x, y, w - 1, 9, q[2]).rect(x + 1, y, w - 3, 1, q[4]).rect(x, y + 8, w - 1, 1, mix(q[2], '#8a6a70', .35)); if (R() > .6) p.rect(x + 3 + R() * 6, y + 3 + R() * 3, 4, 1, mix(q[2], '#8a6a70', .25)); x += w; }
  boards(p, R, W, wall, 270, 14, '#8f5f48', '#74483e', '#a87250');
  // woven rug with a knotted border
  p.rect(166, 172, 236, 74, '#5a2438').rect(168, 174, 232, 70, '#b23a48').rect(173, 178, 222, 62, '#e8b04a').rect(175, 180, 218, 58, '#24406f'); for (let x = 180; x < 390; x += 10) for (const y of [183, 232]) p.rect(x, y, 5, 3, '#e8b04a').rect(x + 1, y + 1, 3, 1, '#b23a48'); for (let y = 190; y < 230; y += 9) for (const x of [179, 385]) p.rect(x, y, 4, 4, '#4fa8a0');
  p.rect(188, 188, 192, 42, '#a83246'); for (const [x, r] of [[284, 17], [222, 11], [346, 11]]) { p.flat(x, 209, r * 1.5, r, '#e8b04a'); p.flat(x, 209, r * 1.5 - 3, r - 2, '#24406f'); petals(p, x, 209, 8, r * .55, r * .22, '#f4e4c4', '#ef8a4a'); } for (let i = 0; i < 700; i++) { p.g.globalAlpha = .14; p.rect(166 + R() * 234, 172 + R() * 74, 3, 1, R() > .5 ? '#ffe8c0' : '#1c1236'); } p.g.globalAlpha = 1; for (let y = 173; y < 246; y += 3) p.rect(162, y, 4, 1, '#f4e4c4').rect(402, y, 4, 1, '#f4e4c4');
  // painted beam along the top
  p.rect(0, 0, W, 13, '#7a2f38').rect(0, 0, W, 2, '#a84a48').rect(0, 11, W, 3, '#3a2030'); for (let x = 3; x < W; x += 16) { p.rect(x, 3, 12, 7, '#24508a').rect(x + 1, 4, 10, 5, x / 16 % 2 < 1 ? '#3f9a90' : '#e8a03a'); p.rect(x + 4, 5, 4, 3, '#fff0d0').rect(x + 5, 6, 2, 1, '#d9486f'); }
  p.rect(0, wall - 8, W, 8, '#8a3a3e').rect(0, wall - 8, W, 1, '#c96a58').rect(0, wall, W, 3, '#3a2030');
  // three big windows with dark painted edges, wooden frames and cloth tops
  for (const [x, w] of [[126, 58], [194, 100], [304, 58]]) {
    p.poly([[x - 5, 15], [x + w + 5, 15], [x + w + 8, 86], [x - 8, 86]], '#3a2a3c'); p.rect(x - 3, 17, w + 6, 66, '#b8683c').rect(x - 3, 17, w + 6, 1, '#efb070').rect(x - 3, 17, 1, 66, '#efb070'); hole(p, () => p.rect(x, 20, w, 61, '#000000'));
    const n = w > 70 ? 2 : 1; for (let i = 1; i < n; i++) p.rect(x + w / n * i - 1, 20, 3, 61, '#a85a38').rect(x + w / n * i - 1, 20, 1, 61, '#e8a468');
    p.rect(x - 8, 83, w + 16, 5, '#c97a48').rect(x - 8, 83, w + 16, 1, '#ffc890').rect(x - 8, 87, w + 16, 1, '#6b3a34');
    for (let i = 0; i < w + 8; i += 6) { const c = ['#e05a4a', '#fff4e0', '#3f7fc0', '#fff4e0', '#e8b03a', '#fff4e0'][i / 6 % 6]; p.rect(x - 4 + i, 14, 6, 8, c).rect(x - 4 + i, 21, 6, 1, '#3a2a3c'); p.rect(x - 3 + i, 22, 4, 1, c); }
  }
  // clay stove with a pipe
  p.rect(82, 0, 13, 40, '#4a4a60').rect(82, 0, 3, 40, '#7a7a98').rect(80, 18, 17, 3, '#6a6a88'); p.ball(66, 78, 47, 48, '#c9764f', .1); p.rect(19, 78, 94, 44, '#b8683f').rect(19, 78, 3, 44, '#e09a68').rect(108, 78, 5, 44, '#8f4a38'); for (let i = 0; i < 70; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.rect(66 + Math.cos(a) * 42 * d, 76 + Math.sin(a) * 42 * d, 3, 1, R() > .5 ? '#e09a68' : '#9a5438'); }
  for (let i = 0; i < 13; i++) { const a = Math.PI + (i + .5) / 13 * Math.PI, X = 66 + Math.cos(a) * 38, Y = 80 + Math.sin(a) * 40; p.rect(X - 1, Y - 1, 4, 4, i % 2 ? '#3f9a90' : '#fff0d0').dot(X, Y, i % 2 ? '#fff0d0' : '#d9486f'); }
  p.flat(66, 86, 32, 35, '#8a4636'); p.flat(66, 87, 29, 32, '#2a1822'); p.rect(37, 87, 58, 35, '#2a1822'); p.rect(14, 119, 104, 5, '#a89aa0').rect(14, 119, 104, 1, '#e0d4d0').rect(14, 123, 104, 1, '#5a4a5a');
  // copper kettle and stacked firewood
  p.ball(28, 34, 8, 6.5, '#e08a4a', .4); p.rect(26, 24, 4, 4, '#ffb878'); p.poly([[35, 34], [42, 28], [42, 31], [36, 38]], '#c96f3a'); p.rect(12, 41, 38, 4, '#8a4a3a').rect(12, 41, 38, 1, '#d98a5a');
  // counter in the middle, under the big window
  counterBox(p, 170, 292, '#d08a54', '#9a3e42', 17); for (let x = 176; x < 284; x += 17) p.rect(x + 3, 103, 8, 18, '#24508a').rect(x + 4, 104, 6, 16, '#e8a03a').rect(x + 5, 106, 4, 12, '#3f9a90').rect(x + 6, 110, 2, 4, '#fff0d0');
  [['bowl', 182, 11], ['chai', 200, 13], ['chai', 212, 13]].forEach(([k, x, h]) => drawCup(p.g, k, x, 89, h, k === 'bowl' ? 0 : .7, '#d98a4a', [], 0, .9)); p.g.drawImage(icon('cinnamon'), 246, 70, 18, 18); p.g.drawImage(icon('rhodo'), 266, 70, 18, 18);
  // jars on carved shelves
  for (const y of [55, 92]) shelfBoard(p, 370, 560, y, '#c98350', '#5a2f3c'); for (const x of [368, 558]) p.rect(x, 18, 5, 90, '#a85a3c').rect(x, 18, 1, 90, '#efa468'); p.rect(366, 16, 199, 5, '#c98350').rect(366, 16, 199, 1, '#ffc890');
  // tall wooden tea churn with brass bands
  p.rect(528, 66, 16, 26, '#9a5f40').rect(528, 66, 4, 26, '#c98a5a').rect(540, 66, 4, 26, '#6b4038'); for (const y of [68, 78, 88]) p.rect(527, y, 18, 2, '#ffca5a'); p.rect(535, 56, 2, 11, '#c98a5a').rect(532, 55, 8, 2, '#e8b078');
  // yarn, sacks of barley and firewood
  p.ball(24, 250, 13, 11, '#d9bc90', .2); p.rect(17, 238, 14, 4, '#b8956a'); p.g.drawImage(icon('barley'), 14, 242, 18, 18); p.ball(48, 258, 9, 8, '#c9a878', .2); p.rect(43, 249, 10, 3, '#a88458');
  for (const [x, y, c] of [[530, 254, '#e05a5a'], [545, 260, '#4f8fd0'], [517, 262, '#f0b84a']]) { p.ball(x, y, 8, 7.5, c, .2); for (let i = -4; i < 6; i += 3) p.poly([[x - 6, y + i], [x + 5, y + i - 4], [x + 5, y + i - 3], [x - 6, y + i + 1]], ramp(c)[3]); }
  for (const [x, y] of [[6, 146], [6, 154], [17, 154], [6, 162], [17, 162], [28, 162]]) { p.ball(x, y, 5.6, 4.6, '#8a5a44'); p.flat(x, y, 3.6, 3, '#e0ac74'); p.flat(x, y, 1.6, 1.4, '#b87c50'); }
  p.rect(256, 258, 56, 12, '#5a2438').rect(258, 260, 52, 10, '#b23a48').rect(260, 262, 48, 1, '#e8b04a'); p.g.drawImage(icon('heart'), 273, 256);
  // skis
  for (const [x, c] of [[352, '#3f8fc0'], [358, '#3f8fc0']]) p.rect(x + 192, 126, 4, 48, c).rect(x + 192, 126, 1, 48, '#9ad8f4').rect(x + 192, 140, 4, 3, '#ffffff');
  here.jars.forEach(j => paintJar(p, j, '#d9a03a')); return p.c;
}
function paintTeaTable() {                // a low carved table
  const p = new Px(56, 40); p.rect(8, 25, 40, 10, '#8f3a3e'); for (let x = 9; x < 46; x += 8) p.rect(x, 26, 6, 7, '#24508a').rect(x + 1, 27, 4, 5, '#e8a03a').rect(x + 2, 28, 2, 3, '#fff0d0'); p.rect(6, 33, 7, 5, '#7a2f38').rect(43, 33, 7, 5, '#6a2834');
  p.poly([[8, 14], [48, 14], [53, 25], [3, 25]], '#c9804c'); p.rect(3, 25, 50, 2, '#7a3f34'); p.poly([[10, 15], [46, 15], [50, 23], [6, 23]], '#e0a064'); p.poly([[19, 15], [37, 15], [39, 24], [17, 24]], '#3f9a90'); p.rect(19, 17, 18, 1, '#fff0d0').rect(18, 22, 20, 1, '#fff0d0'); p.rect(40, 14, 6, 6, '#e8b84a').rect(41, 13, 4, 2, '#ffe08a'); return p.outline().c;
}
function paintTeaFront() {                // wool tassels and mugs close to the camera
  const p = new Px(648, 270), c = ['#8a2f40', '#24406f', '#b07a2a', '#2f6f6a']; for (let i = 0; i < 648; i += 1) { const y = 1 + Math.abs(Math.sin(i / 60)) * 4; p.rect(i, 0, 1, y, '#3a1f30'); if (i % 81 === 40) { p.rect(i, y, 1, 4, '#3a1f30'); p.ball(i, y + 6, 3, 3, c[(i / 81 | 0) % 4]); p.poly([[i - 3, y + 8], [i + 3, y + 8], [i + 4, y + 16], [i - 4, y + 16]], c[(i / 81 | 0) % 4]); } } return p.c;
}
function teaBar(g2, w, h, t) {
  const p = new Px(g2); ['#5a83d0', '#86a9e4', '#bcc4ec', '#f6cfd2', '#ffdcb0'].forEach((c, i) => p.rect(0, i * 18, w, 19, c)); const R = seeded(8); peak(p, 60, 112, 78, 70, R, '#fff4ea', '#8f98d8', '#5f64a8'); peak(p, 190, 112, 58, 66, R, '#ffe6dc', '#9aa0d8', '#6f70b0'); for (let i = 0; i < 24; i++) p.rect((i * 53 + t * 14) % w, (i * 29 + t * 11) % 112, 2, 1, '#ffffff'); for (let i = 0; i < w; i += 12) p.rect(i, 0, 12, 10, ['#e05a4a', '#fff4e0', '#3f7fc0', '#fff4e0', '#e8b03a', '#fff4e0'][i / 12 % 6]);
  p.rect(0, 112, w, 38, '#a83246').rect(0, 112, w, 3, '#e8b04a').rect(0, 118, w, 2, '#24406f'); for (let i = 6; i < w; i += 20) p.rect(i, 130, 9, 6, '#e8b04a').rect(i + 3, 132, 3, 2, '#24406f'); return p;
}

/* ───────── Who comes for tea ───────── */
const HIMALAYA_CLOTHES = [
  () => ({ wear: { k: 'chuba', c: any('#7a3f4a', '#3f5f8a', '#6b4a3a'), d: any('#e8a03a', '#d9486f'), e: '#fff0d0' }, hat: any('none', 'flaps'), hatColor: '#b8443f' }),
  () => ({ wear: { k: 'apronskirt', c: any('#3f4a78', '#5a3a5f', '#2f6f6a'), d: '#e8a03a' }, hat: any('none', 'flowers') }),
  () => ({ wear: { k: 'vest', c: '#5a4a4a', d: '#fff0d8', sleeve: '#f0e0c8' }, hat: 'topi', hatColor: any('#c8484f', '#3f7f9a') }),
  // mountaineers with goggles and a climbing rope
  () => ({ wear: { k: 'puffer', c: any('#ff7a3a', '#2f9ad0', '#e8485a', '#ffc23f'), d: '#fff4e0', e: any('#5fe0a0', '#ffd04a') }, hat: any('goggles', 'goggles', 'beanie'), hatColor: any('#e8485a', '#3f6fc0') }),
  () => ({ wear: { k: 'sweater', c: any('#c8504a', '#3f7f9a'), d: '#fff0d0' }, hat: any('flaps', 'beanie'), hatColor: any('#e8a03a', '#4f8f6a') }),
];
const yeti = blender('yeti', (p, o) => {
  const by = 50 + o.bob, hy = 30 + o.bob, fur = '#e4eefa'; p.ball(o.x - 6, 63 + Math.min(0, o.step), 6, 3.4, '#8fb0d8'); p.ball(o.x + 6, 63 - Math.max(0, o.step), 6, 3.4, '#8fb0d8');
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; p.ball(o.x + Math.cos(a) * 14, by + Math.sin(a) * 11, 4, 4.4, fur, .1); } p.ball(o.x, by, 15, 12, fur, .4); for (const s of [-1, 1]) { p.ball(o.x + s * 15, by + 1 + s * o.step, 4, 8, fur, .1); p.ball(o.x + s * 15, by + 8 + s * o.step, 3, 2.4, '#8fb0d8'); }
  for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; p.ball(o.x + Math.cos(a) * 14, hy + Math.sin(a) * 12, 4, 4, fur, .2); } p.ball(o.x, hy, 15, 13, fur, .5); for (const [x, y] of [[-8, 50], [6, 54], [-2, 58], [9, 46]]) p.rect(o.x + x, y + o.bob, 3, 1, '#b8cbe8').rect(o.x + x + 1, y + 1 + o.bob, 1, 2, '#b8cbe8');
  if (!o.back) { const X = o.x + o.side; p.flat(X, hy + 2, 11, 8.4, '#8fb0d8'); p.flat(X, hy + 1, 10, 7, '#a8c4e6'); for (const s of [-1, 1]) { if (o.blink || o.happy) p.rect(X + s * 5 - 2, hy, 4, 1, '#2a2a4a'); else { p.flat(X + s * 5, hy, 2.6, 3, '#2a2a4a'); p.rect(X + s * 5 - 1, hy - 2, 2, 2, '#ffffff'); } } p.rect(X - 4, hy + 5, 8, 2, '#4a4a78').rect(X - 3, hy + 5, 2, 1, '#ffffff').rect(X + 1, hy + 5, 2, 1, '#ffffff'); p.rect(X - 1, hy + 2, 3, 2, '#ff8fa8'); penWhiskers(p, X, hy + 4, 7, '#3a3a6a'); }
  clipEars(p, o.x, hy - 11, 13, '#e8784a');
}, ['Meow. Yes. Cat.', 'Mrow? So hot in here!', 'Purr... ROAR. Oops.'], 'hum');

MORE_CAFES[3] = {
  name: 'Himalaya tea house', blurb: 'A stone tea house among snowy peaks', W: 568, start: 250,
  jars: ['tealeaf', 'milk', 'cardamom', 'honey', 'pinksalt', 'apricot', 'ginger', 'barley', 'buckthorn'].map((k, i) => ({ k, x: i < 5 ? 392 + i * 36 : 392 + (i - 5) * 36, y: i < 5 ? 55 : 92 })),
  tables: [[92, 206], [196, 256], [300, 204], [412, 254], [494, 204]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [412],
  cauldron: 66, station: 330, counter: { x: 231, l: 168, r: 294 }, homes: { taker: { x: 250, y: 160 }, gather: { x: 440, y: 146 }, mixer: { x: 358, y: 138 }, server: { x: 150, y: 146 }, finisher: { x: 284, y: 138 } },
  blocks: [[14, 114, 104, 14], [168, 114, 126, 15]], door: { x: 284, y: 284 }, lanterns: [[120, 8], [300, 8], [366, 8]], windowLight: [[155, 50, 60], [244, 50, 80], [333, 50, 60]], plants: [],
  recipes: [
    { id: 'chaisun', name: 'Sunrise Chai', items: ['tealeaf', 'milk', 'cardamom'], cup: 'chai', top: 'cinnamon', color: '#d9955a', from: 0 },
    { id: 'butter', name: 'Mountain Butter Tea', items: ['tealeaf', 'milk', 'pinksalt'], cup: 'bowl', top: 'almond', color: '#efc890', from: 2 },
    { id: 'avalanche', name: 'Apricot Avalanche', items: ['apricot', 'honey', 'milk'], cup: 'mug', top: 'cream', color: '#ffb060', from: 5 },
    { id: 'blanket', name: 'Barley Blanket', items: ['barley', 'barley', 'milk', 'honey', 'cardamom'], cup: 'bowl', top: 'cinnamon', color: '#c99a5a', from: 9 },
    { id: 'blaze', name: 'Buckthorn Blaze', items: ['buckthorn', 'buckthorn', 'ginger', 'honey', 'tealeaf'], cup: 'chai', top: 'rhodo', color: '#ff7a2e', from: 13 },
    { id: 'alpen', name: 'Pink Peak Punch', items: ['pinksalt', 'apricot', 'apricot', 'buckthorn', 'ginger', 'honey', 'milk'], cup: 'mug', top: 'rhodo', color: '#ff8f9c', from: 18 },
    { id: 'summit', name: 'Top of the World', items: ['tealeaf', 'milk', 'cardamom', 'ginger', 'honey', 'apricot', 'pinksalt', 'barley', 'buckthorn'], cup: 'bowl', top: 'cream', color: '#f6d468', from: 23 },
  ],
  cups: ['mug', 'chai', 'bowl', 'bottle'], tops: ['cinnamon', 'almond', 'cream', 'rhodo'], guests: [cats(HIMALAYA_CLOTHES, 5, ['Purrr...', 'Brrr-mew!', 'What a view!', 'Warm paws!']), yeti],
  paint: () => ({ room: paintTeaHouse(), table: paintTeaTable(), cauldron: paintCauldron('#8a5a4a'), front: paintTeaFront(), ...paintPeaks() }), view: drawPeaks, bar: teaBar, brew: '#ffb060',
  drawCandle(p, x, y, t) { const f = Math.sin(t * 9 + x) > 0 ? 1 : 0; p.rect(x - 1, y - 4 - f, 2, 4 + f, '#ffb03a').rect(x - 1, y - 2, 2, 2, '#fff4c0'); },
  drawLamp(p, x, y, s) { p.rect(x, 12, 1, y - 6, '#3a2030'); p.rect(x + s - 5, y + 3, 11, 13, '#c9882e').rect(x + s - 3, y + 5, 7, 9, '#ffe49a').rect(x + s - 6, y + 2, 13, 2, '#ffd05a').rect(x + s - 6, y + 15, 13, 2, '#8a5424').rect(x + s, y + 5, 1, 9, '#c9882e'); },
  ambient: '#a898b8', warm: .85, sky: '#c8d4ff', floor: '#8a6a78', lampLight: '#ffa840', lampGlow: .26, fly: null,
  rush: { come: 'Rush hour! A hiking group is here.', go: 'The hikers are heading up again. Great work!', fx: 'bell' },
  sound: { chords: [[48, 55, 60], [48, 55, 62], [45, 52, 60], [43, 50, 59]], scale: [60, 62, 64, 67, 69, 72, 74, 76], step: .42, every: 8, lead: ['triangle', 1.5, .05], busy: [.6, .12], wind: .1,
    nature(S, A, t, b) { if (b % 16 === 0) wave(S, A, t, 200, 700, 6, .1); if (b % 8 === 5 && Math.random() < .5) for (const [f, d] of [[640, 0], [910, .02], [600, .5]]) S.tone('nature', f, t + d, .6, .014, 'triangle'); if (Math.random() < .3) S.hiss('nature', t, .04, .07, 1400, 2); } },
};
