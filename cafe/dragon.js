'use strict';
/* Cat Potion Café: café 19, a cozy cave full of gold and glowing crystals, where a sleepy little dragon keeps the cauldron warm. */

/* ───────── Painting helpers for this café ───────── */
// One glowing crystal: a bright side, a shady side and a sparkle
function dr_crystal(p, x, y, h, w, lean, c) {
  const q = ramp(c), sx = x + lean * .72, sy = y - h * .74, tx = x + lean, ty = y - h;
  p.poly([[x - w, y], [sx - w, sy], [tx, ty], [sx + w, sy], [x + w, y]], q[2]); p.poly([[x + w * .2, y], [sx + w * .2, sy + 1], [tx, ty], [sx + w, sy], [x + w, y]], mix(c, '#3a1f78', .3));
  p.poly([[x - w, y], [sx - w, sy], [sx - w * .4, sy + 1], [x - w * .4, y]], q[3]); p.poly([[sx - w, sy], [tx, ty], [sx + w * .2, sy + 1]], q[4]); for (let i = 0; i < h * .4; i++) p.dot(sx - w * .5 + (x - sx) * i / h, sy + 2 + i, '#ffffff');
}
// A little family of crystals growing together
function dr_cluster(p, x, y, s, c, c2 = c) { dr_crystal(p, x - 5 * s, y, 11 * s, 2.4 * s, -4 * s, c2); dr_crystal(p, x + 6 * s, y, 13 * s, 2.6 * s, 4 * s, c2); dr_crystal(p, x, y, 20 * s, 3.4 * s, 0, c); dr_crystal(p, x + 3 * s, y, 8 * s, 2 * s, 2 * s, c); p.flat(x, y, 9 * s, 2 * s, '#4a3a68'); }
const DR_GEMS = ['#ff4f7a', '#4fd8f0', '#7fe86a', '#b87aff'];
function dr_gem(p, x, y, r, c) { const q = ramp(c); p.poly([[x - r, y - r * .2], [x - r * .5, y - r], [x + r * .5, y - r], [x + r, y - r * .2], [x, y + r]], q[2]); p.poly([[x - r, y - r * .2], [x - r * .5, y - r], [x, y - r * .2], [x, y + r]], q[3]); p.rect(x - r * .5, y - r, r, 1, q[4]).rect(x - r, y - r * .2, r * 2, 1, q[1]).dot(x - r * .4, y - r * .6, '#ffffff'); }
// A heap of gold coins with gems tucked in. x is the middle, y is the floor
function dr_gold(p, x, y, w, h, R) {
  for (let i = -w; i <= w; i++) { const H = h * Math.cos(i / w * 1.5) ** .8; p.rect(x + i, y - H, 1, H, '#b8742a'); }
  const n = w * h * .22; for (let k = 0; k < n; k++) { const v = k / n, Y = y - h * (1 - v), half = w * Math.sqrt(v) * .97, X = x + (R() * 2 - 1) * half; if (Y < y - h * Math.cos((X - x) / w * 1.5) + 1) continue; const lit = R() - (X - x) / w * .3; p.flat(X, Y, 3, 1.8, '#a8621f'); p.flat(X, Y - 1, 3, 1.6, lit > .75 ? '#fff0a0' : lit > .35 ? '#ffd24a' : '#eda62e'); if (lit > .9) p.dot(X - 1, Y - 2, '#ffffff'); }
  for (let k = 0; k < w / 6; k++) { const u = (R() * 1.5 - .75), X = x + u * w, H = h * Math.cos(u * 1.5); dr_gem(p, X, y - H * (.3 + R() * .55), 3, DR_GEMS[k % 4]); }
}
function dr_cupOfGold(p, x, y, s, c = '#ffc83a') { const q = ramp(c); p.flat(x, y, 4 * s, 1.4 * s, q[1]); p.rect(x - s * .6, y - 6 * s, 1.4 * s, 6 * s, q[2]); p.ball(x, y - 9 * s, 4.4 * s, 4 * s, c, .3); p.rect(x - 4.6 * s, y - 13 * s, 9.2 * s, 3.6 * s, q[2]).rect(x - 4.6 * s, y - 13 * s, 9.2 * s, 1, q[4]).rect(x + 2.4 * s, y - 12 * s, 2 * s, 3 * s, q[1]); dr_gem(p, x, y - 9 * s, 1.8 * s, '#ff4f7a'); }


/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  dr_fruit(p) {                            // dragon fruit, cut open
    p.ball(7, 9, 6, 7, '#f0408a', .2); for (const [x, y, a, b] of [[2, 6, -3, -4], [6, 2, -1, -4], [10, 3, 3, -4], [1, 11, -3, 0], [4, 15, -3, 3]]) p.poly([[x - 1, y + 2], [x + 3, y], [x + a, y + b]], '#8fd84a');
    p.ball(12.5, 13, 6.8, 6, '#e8307a'); p.flat(12.5, 12.6, 5.6, 4.8, '#fff6fa'); for (const [x, y] of [[9, 12], [11, 10], [14, 10], [16, 12], [12, 13], [14, 15], [10, 15], [16, 14]]) p.dot(x, y, '#3a2538');
  },
  dr_ember(p) { p.rect(9, 1, 2, 5, '#6b4438'); leafShape(p, 10, 4, .8, -.1, '#5aa850'); leafShape(p, 9, 4, -.8, 0, '#4a9048'); for (const [x, y] of [[5, 9], [14, 9], [9.5, 8], [7, 14], [13, 14], [10, 18]]) { p.ball(x, y, 3.6, 3.6, '#f0502a', .3); p.flat(x, y + .4, 1.9, 1.9, '#ffb03a'); p.rect(x - 1, y - 1, 2, 1, '#fff2a8'); } },
  dr_mango(p) { p.ball(10, 11.5, 8, 6.8, '#ffb52e', .3); p.ball(13.5, 13, 4.2, 4.4, '#ff7a4a', .2); p.ball(6, 8.5, 2.6, 2, '#ffe88a', .6); p.rect(12, 2, 2, 4, '#7a5a3a'); leafShape(p, 12, 4, -.9, -.2, '#5fae4a'); },
  dr_pepper(p) {                           // a curly pepper, sweet with a little tickle
    for (let i = 0; i < 26; i++) { const k = i / 25, a = k * 2.4; p.ball(14 - Math.sin(a) * 6 * k - k * 5, 6 + k * 12, 4.4 * (1 - k * .82), 3.4 * (1 - k * .6), '#ff4a2e', .2); } for (let i = 0; i < 7; i++) p.rect(12 - i * .7, 6 + i, 1, 1, '#ffd0a0'); p.ball(14, 4, 4, 2, '#5fae4a', .2); p.rect(14, 0, 2, 4, '#4a8a40'); p.rect(4, 18, 2, 1, '#ffc04a');
  },
  dr_pom(p) {                              // a pomegranate with ruby seeds
    p.ball(10, 11.5, 8, 7.5, '#c8304a', .2); p.poly([[7, 5], [6, 0], [9, 2], [10, 0], [12, 2], [14, 0], [13, 5]], '#e0506a'); p.flat(11, 12.5, 5.6, 5, '#ffe8c8'); for (const [x, y] of [[8, 11], [11, 9], [14, 11], [9, 14], [12, 13], [14, 15], [11, 16]]) { p.flat(x, y, 1.7, 1.6, '#e01848'); p.dot(x - 1, y - 1, '#ff9ab0'); }
  },
  dr_sugar(p) { dr_crystal(p, 5, 18, 10, 2.4, -2, '#8fd8ff'); dr_crystal(p, 15, 18, 12, 2.6, 2, '#ff9ae0'); dr_crystal(p, 10, 18, 17, 3.2, 0, '#b89aff'); p.flat(10, 18, 8, 1.8, '#f4ecff'); },
  // toppings
  dr_coin(p) { p.ball(10, 10, 8.4, 8.4, '#f0b030', .2); p.flat(10, 10, 6.4, 6.4, '#8a4a30'); p.flat(9.6, 9.6, 5.8, 5.8, '#b0683e'); p.flat(10, 12, 2.6, 2.2, '#ffe0a0'); for (const [x, y] of [[6, 9], [9, 7], [12, 7], [14, 9]]) p.rect(x - .5, y - .5, 2, 2, '#ffe0a0'); p.rect(4, 5, 2, 2, '#fff6c8'); },
  dr_flame(p) { p.poly([[10, 0], [15, 7], [17, 13], [14, 18], [6, 18], [3, 13], [5, 8], [7, 10]], '#f0702a'); p.poly([[10, 5], [14, 12], [13, 17], [7, 17], [5, 13], [8, 12]], '#ffb03a'); p.poly([[10, 10], [12, 14], [11, 17], [8, 17], [8, 14]], '#fff0a8'); p.rect(5, 12, 1, 3, '#ffd8a0'); },
  dr_jelly(p) { dr_gem(p, 6, 8, 5.6, '#ff4f8a'); dr_gem(p, 14.5, 8.5, 4.6, '#4fd0f0'); dr_gem(p, 10.5, 15, 4.8, '#6fdc6a'); },
});
Object.assign(MORE_NAMES, { dr_fruit: 'dragon fruit', dr_ember: 'ember berries', dr_mango: 'golden mango', dr_pepper: 'sweet fire pepper', dr_pom: 'ruby pomegranate', dr_sugar: 'crystal sugar', dr_coin: 'chocolate coin', dr_flame: 'toffee flame', dr_jelly: 'jelly gems', dr_goblet: 'golden goblet', dr_egg: 'dragon egg cup' });
Object.assign(CUP_SHAPE, { dr_goblet: t => t < .07 ? .25 : t < .13 ? .14 : t < .27 ? .07 : .14 + .2 * Math.sqrt(Math.min(1, (t - .27) / .5)), dr_egg: t => t < .08 ? .22 : .4 * Math.sqrt(Math.max(.1, 1 - ((t - .46) / .59) ** 2)) });
Object.assign(CUP_LINE, { dr_goblet: .82, dr_egg: .74 });
Object.assign(CUP_TINT, { dr_goblet: ['#ffe890', '#ffd860', '#d8902a'], dr_egg: ['#c8f8dc', '#8fe0c0', '#3f9a88'] });

/* ───────── The view: a valley of castles ───────── */
// A castle tower with a pointed roof
function dr_tower(p, x, base, w, h, wall, roof, lit = '#ffe08a') {
  const q = ramp(wall), r = ramp(roof), rh = w * 1.5; p.rect(x, base - h, w, h, q[2]).rect(x, base - h, Math.max(1, w * .25), h, q[4]).rect(x + w * .7, base - h, w * .3, h, mix(wall, '#5a5a9a', .4));
  p.poly([[x - 2, base - h], [x + w + 2, base - h], [x + w / 2, base - h - rh]], r[2]); p.poly([[x - 2, base - h], [x + w * .4, base - h], [x + w / 2, base - h - rh]], r[3]); p.rect(x - 2, base - h, w + 4, 1, r[0]); if (w > 6) for (let y = base - h + 5; y < base - 4; y += 9) p.rect(x + w / 2 - 1, y, 2, 4, '#4a4070').rect(x + w / 2 - 1, y + 1, 2, 2, lit);
}
function dr_castle(p, x, y, s, wall, roof) {
  const T = (a, w, h) => dr_tower(p, x + a * s, y, w * s, h * s, wall, roof), q = ramp(wall); T(-9, 8, 36); T(3, 7, 30); p.rect(x - 24 * s, y - 15 * s, 48 * s, 15 * s, q[2]).rect(x - 24 * s, y - 15 * s, 48 * s, 1, q[4]).rect(x + 12 * s, y - 14 * s, 12 * s, 14 * s, mix(wall, '#5a5a9a', .25)); for (let i = -24; i < 24; i += 4) p.rect(x + i * s, y - 17 * s, 2 * s, 2 * s, q[3]);
  T(-28, 9, 24); T(20, 9, 26); p.flat(x, y - 6 * s, 4 * s, 5 * s, '#5a4070'); p.rect(x - 4 * s, y - 6 * s, 8 * s, 6 * s, '#5a4070'); p.rect(x - 2 * s, y - 6 * s, 1, 6 * s, '#a87850').rect(x + 1 * s, y - 6 * s, 1, 6 * s, '#a87850'); for (const a of [-14, 12]) p.rect(x + a * s, y - 10 * s, 2, 3, '#ffe08a');
}
function dr_paintValley() {
  const w = 310, dr_sky = new Px(w, 96), dr_far = new Px(w, 96), dr_mid = new Px(w, 96), dr_near = new Px(w, 96), R = seeded(119);
  fade(dr_sky, 0, 0, w, 96, ['#4a9ad8', '#6cb8e4', '#98d4e8', '#c8ecdc', '#fdf0c0', '#ffd49a']); dr_sky.ball(214, 40, 9, 9, '#fff6c8', 1);
  // blue mountains far away, with a tiny castle
  for (const [x, h, W] of [[20, 44, 50], [80, 34, 44], [150, 50, 56], [240, 40, 54], [300, 48, 48]]) for (let i = 0; i < h; i++) { const k = i / h, a = Math.sin(i * .9 + x) * 1.5; dr_far.rect(x - W * k + a, 86 - h + i, W * k, 1, k < .22 ? '#ffffff' : '#b4c8ec').rect(x + a, 86 - h + i, W * k + 1, 1, k < .22 ? '#d8e4f8' : '#8fa8dc'); }
  dr_far.rect(0, 80, w, 16, '#8fc4b8'); dr_castle(dr_far, 82, 60, .5, '#f0e8f4', '#e0708a');
  // green hills with the big castle on top, and a waterfall
  for (let x = 0; x < w; x++) { const y = 76 - 22 * Math.exp(-(((x - 156) / 40) ** 2)) - 12 * Math.exp(-(((x - 270) / 34) ** 2)) - 5 * Math.sin(x / 26); dr_mid.rect(x, y, 1, 96 - y, '#6cb878').rect(x, y, 1, 2, '#b0e08a').rect(x, y + 8, 1, 96 - y, (x >> 2) % 3 ? '#5ca870' : '#64b074'); }
  dr_castle(dr_mid, 156, 58, 1.05, '#fff0dc', '#4a78d8');
  dr_mid.poly([[256, 66], [288, 60], [294, 94], [252, 94]], '#8f8ab0'); dr_mid.poly([[256, 66], [268, 64], [266, 94], [252, 94]], '#b0a8c8');
  // nearer hills with round trees, cottages and a river
  for (let x = 0; x < w; x++) { const y = 82 - Math.sin(x / 30 + 1) * 4 - Math.sin(x / 11) * 1; dr_near.rect(x, y, 1, 96 - y, (x + (y | 0)) % 4 ? '#4a9a58' : '#58a860').rect(x, y, 1, 1, '#a8e07a'); }
  for (let i = 0; i < 60; i++) { const k = i / 60; dr_near.rect(196 + Math.sin(k * 7) * 9 * k - 2 - k * 6, 78 + i * .3, 6 + k * 16, 1, i % 5 ? '#6cc8ec' : '#d0f4ff'); }
  for (const [x, y] of [[62, 80], [112, 84], [246, 82]]) { dr_near.rect(x, y - 7, 12, 8, '#fff0d8').rect(x + 9, y - 7, 3, 8, '#d8c0b8').poly([[x - 2, y - 7], [x + 14, y - 7], [x + 10, y - 13], [x + 2, y - 13]], '#e0784a').rect(x + 3, y - 4, 3, 5, '#7a4a48').rect(x + 7, y - 5, 2, 2, '#ffd86a'); }
  for (let i = 0; i < 34; i++) { const x = R() * w; if (Math.abs(x - 196) < 16) continue; const y = 82 + R() * 8, r = 3 + R() * 3; dr_near.rect(x, y - 2, 1, 5, '#6b4a48'); dr_near.ball(x, y - 4, r, r, ['#3f8f58', '#5aa850', '#f09ab8', '#4a9a68'][i % 4], .3); }
  return { dr_sky: dr_sky.c, dr_far: dr_far.c, dr_mid: dr_mid.c, dr_near: dr_near.c };
}
// A happy dragon in the sky. d = which way it flies, f = how high its wings are (-1 to 1)
function dr_flyer(p, x, y, s, d, f, c) {
  const q = ramp(c), P = (pts, k) => p.poly(pts.map(([a, b]) => [x + a * s * d, y + b * s]), k);
  P([[2, -1], [-3, -12 * f - 2], [-12, -10 * f - 2], [-9, -4 * f], [-6, 0]], q[1]); P([[-6, -2], [-16, 0], [-23, -3], [-16, 3], [-5, 3]], q[2]); P([[-21, -6], [-27, -4], [-21, 0]], q[3]);
  p.ball(x, y, 8 * s, 4 * s, c, .3); p.flat(x + s * d, y + 2 * s, 5 * s, 1.6 * s, '#ffe8b0'); P([[4, -3], [10, -8], [13, -6], [8, 2]], q[2]); p.ball(x + 13 * s * d, y - 7 * s, 4 * s, 3 * s, c, .4); p.ball(x + 16 * s * d, y - 6 * s, 2.6 * s, 1.8 * s, c, .4); P([[11, -9], [7, -13], [13, -10]], '#ffe08a'); p.rect(x + 13 * s * d, y - 8 * s, Math.max(1, s), Math.max(1, s), '#2a1d38');
  P([[4, -2], [3, -15 * f - 2], [-9, -13 * f - 2], [-6, -8 * f], [-3, -6 * f], [-3, -1]], q[3]); P([[4, -2], [3, -15 * f - 2], [1, -13 * f - 2], [2, -2]], q[4]);
}
function dr_view(g, p, t, party) {
  const X = 200, Y = 3; g.save(); g.beginPath(); g.rect(238, 2, 226, 92); g.clip(); g.drawImage(art.dr_sky, X + far(0), Y);
  for (let i = 0; i < 4; i++) { const x = 220 + (i * 77 + t * (1.6 + i % 2)) % 290; g.globalAlpha = .85; puff(p, x + far(.05), 22 + i % 3 * 13, .55 + i % 2 * .3); } g.globalAlpha = 1;
  g.drawImage(art.dr_far, X + far(.08), Y); for (const [x, y, s, c, v] of [[0, 30, .4, '#a878d8', 7], [130, 44, .35, '#e08a5a', 5]]) dr_flyer(p, 226 + (x + t * v) % 270 + far(.1), y + Math.sin(t + x) * 3, s, 1, Math.sin(t * 5 + x), c);
  g.drawImage(art.dr_mid, X + far(.18), Y);
  // flags on the castle, and falling water
  for (const [a, h] of [[-5.2, 50.4], [6.8, 42], [-24.7, 39.4], [25.7, 41.5]]) { const x = X + 156 + a * 1.05 + far(.18), y = Y + 58 - h * 1.05; p.rect(x, y - 4, 1, 6, '#5a4070'); for (let i = 0; i < 6; i++) p.rect(x + 1 + i, y - 4 + Math.sin(t * 5 + i + a) * .8, 1, 3 - i * .4, party > 0 ? '#ff4f7a' : '#ffc83a'); }
  const wx = X + 270 + far(.18); p.rect(wx, Y + 64, 8, 32, '#a8e4f8'); for (let i = 0; i < 9; i++) p.rect(wx + i * 3 % 8, Y + 64 + (i * 11 + t * 22) % 28, 1, 5, '#ffffff'); for (let i = 0; i < 4; i++) { g.globalAlpha = .6; p.flat(wx + i * 3 - 1, Y + 90 - Math.abs(Math.sin(t * 2 + i)) * 3, 4, 3, '#ffffff'); } g.globalAlpha = 1;
  g.drawImage(art.dr_near, X + far(.3), Y); for (let i = 0; i < 5; i++) { const k = (t * .15 + i / 5) % 1; p.rect(X + 196 + Math.sin(k * 7) * 9 * k + far(.3), Y + 79 + k * 16, 3, 1, '#ffffff'); }
  // two bigger dragons glide by, one each way
  dr_flyer(p, 210 + (t * 13 + 60) % 460 + far(.36), 34 + Math.sin(t * .8) * 8, .95, 1, Math.sin(t * 4.4), '#e85a4a'); dr_flyer(p, 490 - (t * 9 + 60) % 520 + far(.4), 58 + Math.sin(t * .6 + 2) * 6, .75, -1, Math.sin(t * 5), '#3fb58a');
  // in rush hour a whole line of them carries guests in baskets
  if (party > 0) for (let i = 0; i < 4; i++) { const x = 476 - party * (70 + i * 48) + Math.sin(t + i) * 4 + far(.42), y = 24 + i % 2 * 20 + Math.sin(t * 2 + i) * 3; dr_flyer(p, x, y, .7, -1, Math.sin(t * 6 + i), ['#ffb03a', '#b87aff', '#ff6f9a', '#4ac0e0'][i]); p.rect(x - 4, y + 3, 1, 5, '#6b4438').rect(x + 4, y + 3, 1, 5, '#6b4438').rect(x - 5, y + 8, 11, 6, '#c98a4a').rect(x - 5, y + 8, 11, 1, '#ffd08a'); for (const s of [-2, 3]) { p.ball(x + s, y + 7, 2.4, 2, ['#f0a050', '#f4f0f6', '#8f97b5'][i % 3], .3); p.dot(x + s - 2, y + 4, '#f0a050').dot(x + s + 1, y + 4, '#f0a050'); } }
  g.restore();
}

/* ───────── The cave ───────── */
const DR_MOUTH = [[248, 87], [244, 64], [249, 42], [260, 25], [270, 17], [276, 31], [283, 13], [308, 8], [315, 19], [322, 7], [366, 7], [374, 24], [383, 9], [408, 12], [417, 33], [425, 18], [440, 30], [451, 48], [456, 68], [452, 87]];
// Lumpy cave rock, one boulder at a time
function dr_rock(p, R, x0, y0, x1, y1) { p.rect(x0, y0, x1 - x0, y1 - y0, '#54467a'); for (let y = y0 + 4; y < y1 + 6; y += 10) for (let x = x0 - R() * 18; x < x1 + 8;) { const w = 13 + R() * 13, h = 7 + R() * 4; p.flat(x + w * .8, y + 1.5, w, h, '#4a3c6c'); p.ball(x + w * .8, y, w, h, mix('#8a78a8', R() > .5 ? '#6f6698' : '#a488a8', Math.round(R() * 8) / 10), -.25); x += w * 1.35; } }
function dr_paintCave() {
  const W = 592, H = 270, p = new Px(W, H), R = seeded(1919), wall = 114; dr_rock(p, R, 0, 0, W, wall);
  // floor of big flat stones
  p.rect(0, wall, W, H - wall, '#7c6880'); for (let y = wall + 6, r = 0; y < H + 14; r++) {
    const d = 9 + r * .7; for (let x = -R() * 40; x < W + 20;) {
      const w = 15 + R() * 13, X = x + w, Y = y + R() * 3 - 1, q = ramp(mix('#b49aa6', R() > .5 ? '#a088a4' : '#c8aca8', Math.round(R() * 8) / 10)), slab = (up, c) => p.poly([[-w + 3, -d * .5], [-w * .3, -d * .62], [w - 5, -d * .52], [w - 1, d * .1], [w - 4, d * .5], [-w * .2, d * .62], [-w + 2, d * .4]].map(([m, n]) => [X + m, Y + n + up]), c);
      slab(1, q[1]); slab(-1, q[3]); slab(0, q[2]); for (let i = 0; i < 4; i++) p.rect(X - w * .7 + R() * w * 1.2, Y - d * .3 + R() * d * .6, 2 + R() * 4, 1, q[R() > .5 ? 3 : 1]); x += w * 2 + 1;
    } y += d * 1.12;
  }
  // round red rug with a pattern like dragon scales
  p.flat(298, 209, 129, 45, '#4a2040'); p.flat(298, 208, 127, 43, '#ffc84a'); p.flat(298, 208, 122, 40, '#8a2448'); p.flat(298, 208, 117, 38, '#ffc84a'); p.flat(298, 208, 115, 37, '#c43a50');
  p.g.save(); p.g.beginPath(); p.g.ellipse(298, 208, 114, 36, 0, 0, TAU); p.g.clip(); for (let y = 250, r = 0; y > 168; y -= 6, r++) for (let x = 178 + r % 2 * 7; x < 420; x += 14) { p.flat(x, y, 7, 6, '#8a2448'); p.flat(x, y - 1, 6, 5, (x + r) % 3 ? '#d04a58' : '#e06a5a'); p.rect(x - 2, y + 2, 4, 1, '#ffb070'); } p.g.restore(); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p.ball(298 + Math.cos(a) * 128, 209 + Math.sin(a) * 44, 2.4, 1.8, '#ffe08a', .3); }
  // where the wall meets the floor
  p.rect(0, wall - 1, W, 5, '#40325a'); for (let x = 0; x < W; x += 9 + R() * 8) p.ball(x, wall + 1, 5 + R() * 5, 3 + R() * 2, R() > .5 ? '#7a6a98' : '#94809f');
  // the big cave mouth, with a sunny edge
  const grow = (r, c) => { for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; p.poly(DR_MOUTH.map(([x, y]) => [x + Math.cos(a) * r, y + Math.sin(a) * r]), c); } }; grow(7, '#3a2c58'); grow(5.5, '#9a84b8'); grow(3.6, '#d8b8c0'); grow(1.4, '#5a4470'); hole(p, () => p.poly(DR_MOUTH, '#000000'));
  p.ball(350, 91, 112, 6, '#a890b0', .3); p.rect(244, 91, 212, 3, '#6a5888'); dr_rock(p, R, 246, 97, 456, 112); p.rect(246, 95, 210, 2, '#40325a');
  // treasure on the ledge: coins, a crown and a brass telescope
  dr_gold(p, 340, 91, 24, 10, R); p.poly([[330, 82], [328, 72], [333, 76], [337, 69], [341, 76], [346, 72], [344, 82]], '#ffd24a'); p.rect(330, 80, 15, 3, '#e89a2a').rect(330, 80, 15, 1, '#fff0a0'); for (const [x, y, i] of [[328, 71, 0], [337, 68, 1], [346, 71, 0]]) p.ball(x, y, 1.6, 1.6, DR_GEMS[i], .5);
  dr_cluster(p, 384, 90, .75, '#5fe0f0', '#a08aff'); for (const s of [-1, 1]) for (let i = 0; i < 13; i++) p.rect(425 + s * i * .45, 78 + i, 2, 1, '#8a5438'); for (let i = 0; i < 28; i++) { const k = i < 10 ? 3 : i < 20 ? 4 : 5; p.rect(411 + i, 81 - i * .42 - k / 2, 1, k, i % 10 === 9 ? '#fff0a0' : '#e0a03a').rect(411 + i, 81 - i * .42 - k / 2, 1, 1, '#ffe08a').rect(411 + i, 80 - i * .42 + k / 2, 1, 1, '#9a5a28'); }
  // left: a banner with a golden dragon, and a shelf of cups
  p.rect(12, 4, 96, 3, '#a8683c').rect(12, 4, 96, 1, '#ffd08a'); p.ball(11, 5, 3, 3, '#ffd24a', .4); p.ball(109, 5, 3, 3, '#ffd24a', .4);
  p.poly([[34, 7], [86, 7], [86, 34], [73, 40], [60, 34], [47, 40], [34, 34]], '#ffc84a'); p.poly([[36, 7], [84, 7], [84, 32], [73, 37], [60, 31], [47, 37], [36, 32]], '#b8304e'); p.rect(36, 7, 48, 2, '#8a2448').rect(36, 9, 3, 23, '#d8506a'); dr_flyer(p, 61, 24, .92, 1, 1, '#ffc83a');
  for (const [x, c] of [[17, '#3f8fb0'], [29, '#7a4ab0'], [93, '#7a4ab0'], [104, '#3f8fb0']]) { p.poly([[x - 5, 7], [x + 5, 7], [x, 22]], c); p.rect(x - 4, 7, 8, 1, ramp(c)[4]); p.dot(x, 12, '#ffe08a'); }
  shelfBoard(p, 8, 112, 57, '#b87848'); for (const x of [16, 104]) p.poly([[x - 3, 62], [x + 3, 62], [x, 68]], '#7a4a3a'); [['mug', 20, '#ff9a7a'], ['dr_goblet', 38, '#ff5fa8'], ['dr_egg', 56, '#3fd8a0'], ['flask', 74, '#8f7cff'], ['dr_goblet', 91, '#ffc23f'], ['mug', 106, '#ff9a7a']].forEach(([k, x, c], i) => drawCup(p.g, k, x - 1, 57, 14, i % 3 === 1 ? .8 : i % 2 ? .5 : 0, c, [], 0, .9));
  // the counter is a giant treasure chest
  counterBox(p, 4, 116, '#d08a4a', '#96503a', 15); p.rect(4, 97, 112, 3, '#ffc83a').rect(4, 97, 112, 1, '#fff0a0').rect(8, 123, 104, 4, '#e09a2e').rect(8, 123, 104, 1, '#ffe08a'); for (const x of [8, 32, 82, 106]) { p.rect(x, 97, 6, 29, '#eda62e').rect(x, 97, 2, 29, '#ffe08a').rect(x + 5, 97, 1, 29, '#a8621f'); for (const y of [102, 111, 120]) p.rect(x + 2, y, 2, 2, '#fff6c8'); }
  p.rect(51, 96, 18, 18, '#a8621f').rect(52, 97, 16, 16, '#ffc83a').rect(52, 97, 16, 2, '#fff0a0').rect(66, 99, 2, 14, '#d8902a'); p.flat(60, 104, 3, 3, '#4a2a40'); p.rect(59, 105, 2, 6, '#4a2a40'); p.g.drawImage(icon('dr_coin'), 92, 73, 17, 17); p.g.drawImage(icon('dr_jelly'), 6, 73, 16, 16);
  // sweet peppers and lemon slices drying on a string over the cauldron
  for (let i = 0; i <= 80; i++) { const x = 136 + i, y = 14 + Math.sin(i / 80 * Math.PI) * 9; p.rect(x, y, 1, 1, '#e8c890'); if (i % 9 === 4) { if (i % 2) { p.ball(x, y + 4, 2, 4, '#f0502a', .3); p.rect(x, y, 1, 2, '#5fae4a'); } else { p.flat(x, y + 4, 3.4, 3.4, '#ffb03a'); p.flat(x, y + 4, 2.2, 2.2, '#fff0a0'); p.rect(x, y + 2, 1, 5, '#ffb03a'); } } }
  p.flat(180, 119, 62, 7, '#40325a'); dr_gold(p, 180, 122, 60, 8, R);         // the dragon's golden bed
  // right: three shelves cut into the rock
  p.rect(465, 5, 124, 108, '#3a2c58'); p.rect(468, 8, 118, 102, '#4a3a70'); for (const y of [42, 75, 108]) shelfBoard(p, 466, 588, y, '#b87848', '#43335f'); for (const x of [464, 585]) { p.rect(x, 5, 6, 109, '#8a78a8').rect(x, 5, 2, 109, '#c0a8cc').rect(x + 5, 5, 1, 109, '#4a3a68'); for (let y = 14; y < 112; y += 16) p.rect(x, y, 6, 1, '#5a4a7c'); } p.rect(461, 2, 131, 8, '#a08ab4').rect(461, 2, 131, 2, '#d8c0d0').rect(461, 9, 131, 1, '#4a3a68'); for (const [x, i] of [[486, 0], [527, 1], [568, 3]]) dr_gem(p, x, 6, 3, DR_GEMS[i]);
  // stone icicles and crystals growing from the roof
  for (const [x, l, w] of [[4, 24, 6], [124, 20, 6], [134, 11, 4], [226, 22, 7], [236, 13, 4]]) { p.poly([[x - w, 0], [x + w, 0], [x, l]], '#6f6090'); p.poly([[x - w, 0], [x - w * .2, 0], [x, l]], '#a890b8'); }
  dr_cluster(p, 129, 112, .8, '#ff8ad0', '#b08aff'); dr_cluster(p, 244, 112, .8, '#5fe0f0', '#6fa0ff'); for (const [x, y, s, c, d] of [[334, 113, .55, '#b08aff', '#ff8ad0'], [404, 113, .7, '#6fe8b0', '#5fe0f0'], [440, 113, .5, '#ff8ad0', '#b08aff']]) dr_cluster(p, x, y, s, c, d);
  // heaps of gold in the front corners
  dr_gold(p, 18, 272, 48, 32, R); dr_gold(p, 576, 272, 50, 36, R); dr_cluster(p, 48, 266, .9, '#6fe8b0', '#5fe0f0'); dr_cluster(p, 536, 267, 1, '#b08aff', '#ff8ad0'); dr_cupOfGold(p, 18, 244, 1.3); dr_cupOfGold(p, 582, 240, 1.2);
  // a friendly spotted egg asleep in the gold
  p.ball(558, 243, 9, 11.5, '#7fd8c0', .4); for (const [x, y] of [[553, 240], [560, 236], [562, 245], [555, 248]]) p.flat(x, y, 1.8, 1.6, '#3f9a98'); for (let i = 0; i < 12; i++) p.flat(549 + i * 1.8, 254 + i % 2, 3, 1.6, i % 3 ? '#ffd24a' : '#fff0a0');
  for (let i = 0; i < 34; i++) { const x = 20 + R() * 550, y = 132 + R() * 132; if (Math.abs(x - 298) < 135 && y > 160) continue; p.flat(x, y + 1, 2.6, 1.4, '#4a3058'); p.flat(x, y, 2.6, 1.4, R() > .5 ? '#ffd24a' : '#fff0a0'); }
  p.flat(300, 265, 32, 8, '#4a2040'); p.flat(300, 264, 30, 7, '#c89a5a'); p.flat(300, 264, 26, 5.4, '#e0b878'); p.g.drawImage(icon('heart'), 289, 254);
  here.jars.forEach(j => paintJar(p, j, '#ffc83a')); return p.c;
}
function dr_paintTable() {                 // a slice of sparkly stone on stacks of gold coins
  const p = new Px(56, 40); for (const [x, h] of [[15, 9], [41, 9], [22, 12], [34, 12], [28, 13]]) for (let i = 0; i < h; i += 2) { p.flat(x + (i >> 1) % 2, 36 - i + (h - 9) / 2 - 1, 6, 2.2, '#a8621f'); p.flat(x + (i >> 1) % 2, 35 - i + (h - 9) / 2 - 1, 6, 2, i % 4 ? '#ffd24a' : '#f0ac34'); p.rect(x - 4, 34 - i + (h - 9) / 2, 3, 1, '#fff0a0'); }
  p.flat(28, 21, 26, 8, '#4a3a68'); p.flat(28, 19, 26, 8, '#8a7aa8'); for (const [a, b, c] of [[24, 7, '#f4ecff'], [22.5, 6.4, '#8fd0e8'], [20, 5.6, '#f4ecff'], [18.5, 5, '#c0a0f0'], [14, 3.8, '#a07ae0'], [8, 2.2, '#c8a8ff']]) p.flat(28, 19, a, b, c); for (const [x, y] of [[18, 18], [24, 21], [30, 17], [36, 20], [27, 19]]) p.dot(x, y, '#ffffff'); return p.outline().c;
}
// The sleepy dragon who keeps the cauldron warm. The body and head are separate, so it can breathe
function dr_paintSleeper() {
  const c = '#3fb8a0', q = ramp(c), p = new Px(136, 70), h = new Px(60, 44);
  for (let i = 0; i < 15; i++) { const a = Math.PI * (1.04 + i / 14 * .92), x = 68 + Math.cos(a) * 49, y = 42 + Math.sin(a) * 27; p.poly([[x - 4, y + 5], [x + 4, y + 5], [x + Math.cos(a) * 7, y + Math.sin(a) * 9]], '#ffc84a'); }
  p.ball(68, 42, 50, 27, c, .25); p.atop(() => { for (let y = 20, r = 0; y < 66; y += 6, r++) for (let x = 16 + r % 2 * 4; x < 122; x += 8) p.rect(x, y, 3, 1, q[1]).rect(x + 1, y + 1, 1, 1, q[3]); });
  for (let i = 0; i < 24; i++) { const k = i / 23; p.ball(40 - k * 32 + Math.sin(k * 3) * 2, 61 - Math.max(0, k - .6) * 34, 6.5 * (1 - k * .65), 5 * (1 - k * .6), c, .2); } p.poly([[8, 50], [0, 44], [5, 36], [13, 41], [12, 48]], '#ffc84a');
  p.poly([[40, 24], [22, 13], [10, 30], [15, 34], [16, 46], [24, 40], [30, 50], [36, 42], [44, 48]], '#2a7f88'); p.poly([[38, 25], [22, 16], [13, 30], [19, 33], [20, 41], [26, 36], [31, 44], [36, 38], [42, 43]], '#ff9a7a'); for (const [x, y] of [[13, 31], [20, 41], [31, 44]]) for (let i = 0; i < 20; i++) p.rect(22 + (x - 22) * i / 20, 16 + (y - 16) * i / 20, 1, 1, '#2a7f88');
  p.outline();
  h.ball(38, 38, 13, 4.4, c); h.ball(28, 39, 5, 3.6, c, .4); for (const x of [25, 28, 31]) h.rect(x, 40, 1, 2, '#fff0c8');              // a paw under the chin
  for (const [x, l] of [[38, 0], [46, 1]]) for (let i = 0; i < 13; i++) h.ball(x + i * .8, 16 - i * .9 - (i > 8 ? i - 8 : 0) * .5 + l * 2, 3 - i * .2, 3 - i * .2, i % 4 === 3 ? '#d8902a' : '#ffd86a', .2); h.poly([[48, 22], [58, 17], [56, 24], [59, 29], [49, 30]], '#ff9a7a');
  h.ball(35, 26, 17, 12.5, '#58d0b0', .7); h.ball(17, 30, 12, 8, '#58d0b0', .8); h.flat(18, 35, 12, 3, '#ffe8b8'); h.flat(9, 27, 1.6, 1.4, q[0]); h.flat(14, 26, 1.4, 1.2, q[0]); h.rect(8, 33, 17, 1, q[0]).rect(25, 32, 2, 1, q[0]).rect(27, 31, 1, 1, q[0]);
  for (const x of [26]) h.rect(x, 24, 1, 1, '#1c3a48').rect(x + 1, 25, 7, 2, '#1c3a48').rect(x + 8, 24, 1, 1, '#1c3a48').rect(x + 1, 27, 1, 2, '#1c3a48').rect(x + 5, 27, 1, 2, '#1c3a48'); h.flat(33, 31, 3.6, 2, '#ff9aa0'); for (const [x, y] of [[40, 22], [44, 26], [41, 30], [34, 18]]) h.rect(x, y, 3, 1, q[1]);
  return { dr_body: p.c, dr_head: h.outline().c };
}
function dr_paintFront() {                 // stone icicles and crystals close to the camera
  const p = new Px(672, 270), R = seeded(44); for (let x = 0; x < 672; x += 1) p.rect(x, 0, 1, 2 + Math.abs(Math.sin(x / 37)) * 3, '#241a3c'); for (let i = 0; i < 9; i++) { const x = 30 + i * 77 + R() * 20, l = 9 + R() * 9; p.poly([[x - 6, 0], [x + 6, 0], [x, l]], '#241a3c'); p.poly([[x - 5, 0], [x - 3, 0], [x, l - 2]], '#4a3a70'); } return p.c;
}
// The counter, up close
function dr_bar(g2, w, h, t) {
  const p = new Px(g2), R = seeded(6); p.rect(0, 0, w, 112, '#5a4a80'); for (let i = 0; i < 56; i++) { const x = i % 8 * 34 - 8 + (i >> 3) % 2 * 17 + R() * 8, y = (i >> 3) * 17 + 4 + R() * 4; p.flat(x, y + 2, 20, 11, '#4a3c6c'); p.flat(x, y, 19, 10, i % 2 ? '#6f6098' : '#7a6a9c'); p.flat(x - 4, y - 5, 9, 2, '#9a86b4'); }
  p.flat(w / 2, 58, 72, 50, '#d8b8c0'); p.flat(w / 2, 58, 69, 47, '#5a4470'); g2.save(); g2.beginPath(); g2.ellipse(w / 2, 58, 67, 45, 0, 0, TAU); g2.clip(); ['#6cb8e4', '#98d4e8', '#c8ecdc', '#fdf0c0'].forEach((c, i) => p.rect(0, 10 + i * 16, w, 20, c)); p.rect(0, 74, w, 38, '#fdf0c0'); p.flat(w / 2 - 40, 108, 70, 32, '#8fc4b8'); p.flat(w / 2 + 66, 108, 50, 38, '#a8c0e4'); dr_castle(p, w / 2 + 18, 86, 1, '#fff0dc', '#4a78d8'); p.flat(w / 2 + 20, 108, 90, 24, '#6cb878'); dr_flyer(p, w / 2 - 36 + Math.sin(t * .4) * 12, 44 + Math.sin(t) * 4, 1, 1, Math.sin(t * 4), '#e85a4a'); g2.restore();
  for (const [x, c, d] of [[22, '#b08aff', '#ff8ad0'], [w - 22, '#5fe0f0', '#6fe8b0']]) dr_cluster(p, x, 112, 1.9, c, d); p.rect(0, 112, w, h - 112, '#96503a').rect(0, 112, w, 4, '#d08a4a').rect(0, 112, w, 1, '#ffd08a').rect(0, 118, w, 4, '#ffc83a').rect(0, 118, w, 1, '#fff0a0'); for (let x = 8; x < w; x += 34) p.rect(x, 118, 8, 40, '#eda62e').rect(x, 118, 2, 40, '#ffe08a').rect(x + 3, 128, 3, 3, '#fff6c8'); return p;
}

/* ───────── Hats and outfits. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
Object.assign(WARDROBE, {
  // a shiny helmet with room for ears, a feather, and a tummy plate with a paw on it
  dr_helm(p, x, y, fx, back, c) {
    const s = '#c0cce4', q = ramp(s); for (const k of [-1, 1]) { p.poly([[x + k * 8 - 5, y + 4], [x + k * 11, y - 9], [x + k * 8 + 5, y + 4]], q[2]); p.poly([[x + k * 8 - 5, y + 4], [x + k * 11, y - 9], [x + k * 8 - 1, y + 4]], q[4]); p.rect(x + k * 13.5 - 1.5, y + 4, 3, 13, q[k < 0 ? 3 : 1]); }
    p.ball(x, y + 1, 11, 6, s, .4); p.rect(x - 13, y + 3, 26, 3, '#ffc83a').rect(x - 13, y + 3, 26, 1, '#fff0a0'); for (let i = 0; i < 9; i++) p.ball(x - i * 1.4, y - 7 - Math.sin(i / 8 * Math.PI) * 6 + i * .3, 3.4 - i * .15, 3, c, .3); if (!back) for (const i of [-6, 0, 6]) p.rect(x + fx + i - 1, y - 1, 2, 2, q[1]);
    p.ball(x + fx * .4, y + 28, 9, 7.5, s, .4); p.rect(x - 8, y + 33, 16, 2, '#8a5438'); if (!back) { const X = Math.round(x + fx * .6); p.flat(X, y + 30, 2.6, 2, c[2]); for (const i of [-3, -1, 1, 3]) p.rect(X + i - .5, y + 26 + (Math.abs(i) > 1 ? 1 : 0), 1, 1, c[2]); }
  },
  // a wizard's tall floppy hat with moons and stars
  dr_wizard(p, x, y, fx, back, c) { p.ball(x, y + 3, 17, 3.8, c, .1); p.poly([[x - 9, y + 2], [x + 9, y + 2], [x + 5, y - 10], [x + 10, y - 19], [x - 1, y - 14]], c[2]); p.poly([[x - 9, y + 2], [x - 3, y + 2], [x + 2, y - 12], [x - 1, y - 14]], c[3]); p.rect(x - 9, y, 18, 3, '#ffc83a').rect(x - 9, y, 18, 1, '#fff0a0'); for (const [a, b] of [[-2, -5], [4, -4], [3, -11]]) p.rect(x + a - 1, y + b, 3, 1, '#ffe88a').rect(x + a, y + b - 1, 1, 3, '#ffe88a'); p.ball(x + 10, y - 19, 2, 2, '#ffe88a', .5); },
  // a crown and a fluffy white collar for kings and queens
  dr_crown(p, x, y, fx, back, c) { p.poly([[x - 7, y + 4], [x - 8, y - 6], [x - 4, y - 2], [x, y - 10], [x + 4, y - 2], [x + 8, y - 6], [x + 7, y + 4]], '#ffc83a'); p.poly([[x - 7, y + 4], [x - 8, y - 6], [x - 4, y - 2], [x - 4, y + 4]], '#ffe88a'); p.rect(x - 7, y + 2, 15, 3, '#e89a2a').rect(x - 7, y + 2, 15, 1, '#fff0a0'); for (const [a, b, i] of [[-8, -6, 0], [0, -10, 1], [8, -6, 0]]) p.ball(x + a, y + b, 1.8, 1.8, DR_GEMS[i], .5); if (!back) dr_gem(p, x + fx * .5, y - 1, 2.4, '#ff4f7a'); p.ball(x, y + 21, 10, 3.4, '#fff8f0', .6); for (const i of [-7, -3, 1, 5]) p.rect(x + i, y + 21 + (i & 2 ? 1 : 0), 1, 2, '#4a3a58'); if (!back) p.ball(x + fx * .5, y + 25, 2, 2, '#ffc83a', .5); },
  // a storybook princess hat with a floaty veil
  dr_cone(p, x, y, fx, back, c) { for (let i = 0; i < 26; i++) p.rect(x + 3 + Math.sin(i / 5) * 2 + i * .55, y - 18 + i * 1.1, 5 - i * .08, 2, i % 2 ? '#fff0fa' : '#ffd8f0'); p.poly([[x - 8, y + 4], [x + 8, y + 4], [x + 2, y - 20]], c[2]); p.poly([[x - 8, y + 4], [x - 2, y + 4], [x + 2, y - 20]], c[3]); p.rect(x - 8, y + 2, 16, 3, '#ffc83a').rect(x - 8, y + 2, 16, 1, '#fff0a0'); for (const b of [-4, -10]) p.rect(x - 4 - b * .1, y + b, 7 + b * .3, 1, '#fff0c0'); if (!back) { p.ball(x + fx * .5, y + 25, 1.8, 1.8, '#5fe0f0', .5); for (const i of [-3, 3]) p.dot(x + fx * .5 + i, y + 23, '#fff8e8'); } },
  // a treasure hunter's hat, a bag strap and a map
  dr_hunter(p, x, y, fx, back, c) { p.ball(x, y + 3, 17, 3.4, c, .1); p.ball(x, y - 2, 9.5, 6, c, .2); p.rect(x - 2, y - 8, 4, 2, c[1]).rect(x - 9, y, 19, 3, '#5a3440'); p.ball(x + 6, y + 1, 2.6, 2.6, '#ffc83a', .5); for (let i = 0; i < 15; i++) p.rect(x - 7 + i, y + 22 + i * .8, 2, 2, '#7a4a38'); if (!back) { const X = x - 9, Y = y + 29; p.rect(X - 4, Y - 5, 10, 9, '#fbe6b4').rect(X - 5, Y - 6, 12, 2, '#d8b070').rect(X - 5, Y + 3, 12, 2, '#d8b070'); p.dot(X - 2, Y + 1, '#8a5438').dot(X, Y, '#8a5438').dot(X + 1, Y - 2, '#8a5438').rect(X + 3, Y - 2, 2, 2, '#e8405a'); } },
  // a jingly hat with bells
  dr_jester(p, x, y, fx, back, c) { for (const [k, col] of [[-1, c[2]], [1, '#ffc83a']]) for (let i = 0; i < 14; i++) p.ball(x + k * (2 + i * 1.05), y + 1 - Math.sin(i / 13 * 2.5) * 10, 5 - i * .28, 4.4 - i * .2, col, .2); p.rect(x - 11, y + 2, 22, 3, '#fff4e0').rect(x - 11, y + 4, 22, 1, '#c8a8b8'); for (const k of [-1, 1]) p.ball(x + k * 16, y - 3, 2.6, 2.6, '#ffe88a', .4); for (let i = -9; i < 10; i += 6) { p.poly([[x + i - 3, y + 19], [x + i + 3, y + 19], [x + i, y + 26]], i % 4 ? c[2] : '#ffc83a'); p.dot(x + i, y + 26, '#fff6c8'); } },
});
const DR_CLOTHES = [
  () => { const c = any('#e8485a', '#4f8fe0', '#58b868'); return { wear: { k: 'stripes', c: '#a8b4d0', d: '#8a96b8' }, hat: 'dr_helm', hatColor: c }; },     // knights in shiny armor
  () => { const c = any('#5a4ab8', '#3a7a9a', '#8a3f9a'); return { wear: { k: 'dress', c, d: '#ffe08a', e: '#ffe08a' }, hat: 'dr_wizard', hatColor: c }; },
  () => ({ wear: { k: 'coat', c: any('#c43050', '#6a3fa8', '#2f6fb0'), d: '#ffc83a', e: '#ffe08a' }, hat: 'dr_crown' }),
  () => { const c = any('#ff8ab8', '#8fc8f0', '#b89af0'); return { wear: { k: 'dress', c, d: '#fff4fa', e: '#fffaf0' }, hat: 'dr_cone', hatColor: c }; },
  () => ({ wear: { k: 'vest', c: any('#8a6a48', '#5f7a58'), d: '#fff0d8', sleeve: '#f0dcb8' }, hat: 'dr_hunter', hatColor: any('#a8703c', '#7a5a48') }),
  () => { const c = any('#e8485a', '#4a9ad0', '#8a5ac8'); return { wear: { k: 'plaid', c, d: '#ffc83a' }, hat: 'dr_jester', hatColor: c }; },
  () => ({ wear: { k: 'flight', c: any('#a8583a', '#4f7a6a'), d: '#ffc83a' }, hat: 'goggles', hatColor: '#6b4438' }),       // dragon riders
];

/* ───────── Somebody here is not a cat ───────── */
// A young dragon with the hiccups. Every hiccup makes a smoke ring
const dr_hiccup = blender('dr_hiccup', (p, o) => {
  const b = o.bob, c = '#f0644a', q = ramp(c), X = o.x + o.side, d = o.side > 0 ? -1 : 1; for (let i = 0; i < 17; i++) p.ball(o.x + d * (8 + i * .85), 57 + b - Math.max(0, i - 6) * 1.1, 4.4 - i * .17, 3.8 - i * .14, c, .1); p.poly([[o.x + d * 19, 48 + b], [o.x + d * 25, 47 + b], [o.x + d * 23, 37 + b], [o.x + d * 17, 43 + b]], '#ffc84a');
  for (const s of [-1, 1]) { p.poly([[o.x + s * 9, 46 + b], [o.x + s * 21, 34 + b + o.step], [o.x + s * 24, 45 + b + o.step], [o.x + s * 19, 45 + b], [o.x + s * 17, 51 + b], [o.x + s * 13, 48 + b]], '#ffa85a'); for (let i = 0; i < 12; i++) p.rect(o.x + s * (9 + i), 46 + b - i, 1, 2, q[1]); }
  for (const s of [-1, 1]) { p.ball(o.x + s * 6, 63 - Math.max(0, s * o.step), 5, 2.8, c); if (!o.back) for (const i of [-2, 0, 2]) p.rect(o.x + s * 6 + i, 64 - Math.max(0, s * o.step), 1, 1, '#fff0c8'); } p.ball(o.x, 51 + b, 12, 11.5, c, .2);
  if (!o.back) { p.flat(X * .5 + o.x * .5, 53 + b, 7.4, 8.6, '#ffe8b0'); for (let y = 47; y < 61; y += 3) p.rect(X * .5 + o.x * .5 - 5, y + b, 10, 1, '#f0b878'); } else for (let y = 42; y < 60; y += 5) p.poly([[o.x - 3, y + 4 + b], [o.x + 3, y + 4 + b], [o.x, y - 1 + b]], '#ffc84a'); for (const s of [-1, 1]) p.ball(o.x + s * 11, 50 + b + s * o.step, 3, 5, c, .2);
  for (const s of [-1, 1]) { p.ball(o.x + s * 15, 28 + b, 4, 3, '#ffa85a', .2); } p.ball(o.x, 29 + b, 14.5, 12, c, .4);
  if (!o.back) { p.ball(X, 35 + b, 9.4, 5.6, '#ff8a68', .7); for (const s of [-1, 1]) { p.rect(X + s * 4 - 1, 32 + b, 2, 2, q[0]); const ex = X + s * 7; if (o.blink || o.happy) p.rect(ex - 2, 26 + b, 5, 1, '#2a1a30').rect(ex - 3, 27 + b, 1, 1, '#2a1a30').rect(ex + 3, 27 + b, 1, 1, '#2a1a30'); else { p.flat(ex, 26 + b, 3.4, 4, '#ffffff'); p.flat(ex, 26.5 + b, 2.2, 3, '#2a1a30'); p.rect(ex - 2, 24 + b, 2, 2, '#ffffff'); p.dot(ex + 1, 28 + b, '#ffd05a'); } } p.flat(X, 38 + b, 2.4, 2, '#6a2438'); p.rect(X - 1, 39 + b, 2, 1, '#ff9ab0'); penWhiskers(p, X, 35 + b, 9, '#3a2030'); }
  else p.poly([[o.x - 3, 30 + b], [o.x + 3, 30 + b], [o.x, 23 + b]], '#ffc84a'); clipEars(p, o.x, 19 + b, 13, '#5a4a78');
  // the smoke rings from the last two hiccups
  if (!o.back) { const s = o.side < 0 ? -1 : 1; p.flat(o.x + s * 20, 19 + b, 6.6, 5.2, '#ffffff'); p.flat(o.x + s * 20, 20 + b, 6, 4.4, '#dcd4ee'); hole(p, () => p.flat(o.x + s * 20, 19.5 + b, 3.2, 2.2, '#000000')); p.flat(o.x + s * 19, 6 - b, 4, 3, '#ffffff'); hole(p, () => p.flat(o.x + s * 19, 6 - b, 1.8, 1.2, '#000000')); }
}, ['Meow! *hic* Oops.', 'Smoke? What smoke?', 'All cats have wings.', 'Purr... *hic*'], 'pop', 1.3);

MORE_CAFES[19] = {
  name: 'Sleepy dragon café', blurb: 'A cave of gold, crystals and one snoozy dragon', W: 592, start: 300,
  jars: ['dr_fruit', 'honey', 'dr_ember', 'milk', 'ginger', 'dr_mango', 'dr_pepper', 'dr_pom', 'dr_sugar'].map((k, i) => ({ k, x: 490 + i % 3 * 37, y: 42 + Math.floor(i / 3) * 33 })),
  tables: [[80, 206], [174, 252], [298, 212], [424, 252], [514, 206]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [424],
  cauldron: 180, station: 292, counter: { x: 60, l: 4, r: 116 }, homes: { taker: { x: 250, y: 158 }, gather: { x: 470, y: 146 }, mixer: { x: 330, y: 138 }, server: { x: 122, y: 148 }, finisher: { x: 22, y: 140 } },
  blocks: [[4, 114, 112, 15], [120, 114, 124, 14], [0, 238, 66, 32], [530, 238, 62, 32]], door: { x: 300, y: 284 }, lanterns: [[124, 12], [236, 8], [460, 10]], windowLight: [[350, 50, 130], [300, 60, 70], [400, 60, 70]],
  plants: [[129, 100, 30, '#c060a8'], [244, 100, 34, '#3cb0c8'], [404, 100, 40, '#3cb890'], [48, 250, 44, '#3cb890'], [536, 250, 46, '#9a60d0'], [526, 60, 80, '#a88860']],
  recipes: [
    { id: 'dr_snooze', name: 'Dragon Snooze', items: ['milk', 'honey', 'dr_ember'], cup: 'mug', top: 'cream', color: '#ff9a7a', from: 0 },
    { id: 'dr_wingflap', name: 'Pink Wing Flap', items: ['dr_fruit', 'ginger', 'honey'], cup: 'dr_goblet', top: 'dr_jelly', color: '#ff5fa8', from: 2 },
    { id: 'dr_hoard', name: 'Golden Hoard', items: ['dr_mango', 'milk', 'honey'], cup: 'dr_goblet', top: 'dr_coin', color: '#ffc23f', from: 5 },
    { id: 'dr_tickle', name: 'Fire Tickle', items: ['dr_pepper', 'dr_pepper', 'dr_mango', 'ginger', 'honey'], cup: 'dr_egg', top: 'dr_flame', color: '#ff6a2e', from: 9 },
    { id: 'dr_ruby', name: 'Ruby Crown', items: ['dr_pom', 'dr_pom', 'dr_ember', 'dr_fruit', 'honey'], cup: 'flask', top: 'dr_jelly', color: '#e02850', from: 13 },
    { id: 'dr_caveglow', name: 'Crystal Cave Glow', items: ['dr_sugar', 'dr_sugar', 'dr_fruit', 'dr_ember', 'dr_mango', 'milk', 'honey'], cup: 'flask', top: 'cream', color: '#9a7cff', from: 18 },
    { id: 'dr_treasure', name: 'Dragon Treasure', items: ['dr_fruit', 'honey', 'dr_ember', 'milk', 'ginger', 'dr_mango', 'dr_pepper', 'dr_pom', 'dr_sugar'], cup: 'dr_egg', top: 'dr_coin', color: '#3fd8a0', from: 23 },
  ],
  cups: ['mug', 'dr_goblet', 'dr_egg', 'flask'], tops: ['cream', 'dr_jelly', 'dr_coin', 'dr_flame'], guests: [cats(DR_CLOTHES, 5, ['Purrr...', 'Mew! So shiny!', 'Shh! Dragon nap.', 'What a cozy cave!', 'I found a gem!']), dr_hiccup],
  shop: ['dr_mango', 'dr_pepper', 'dr_pom', 'dr_sugar'],   // ingredients to buy, cheapest first
  crew: {   // the cave helper team
    taker: { animal: 'cat', fur: 'orange', pattern: 'bicolor', wear: { k: 'plaid', c: '#8a5ac8', d: '#ffc83a' }, hat: 'dr_jester', hatColor: '#8a5ac8', eyes: '#9be86a' },
    gather: { animal: 'cat', fur: 'brown', pattern: 'tabby', fluff: 1, wear: { k: 'vest', c: '#5f7a58', d: '#fff0d8', sleeve: '#f0dcb8' }, hat: 'dr_hunter', hatColor: '#a8703c', eyes: '#ffc85a' },
    mixer: { animal: 'cat', fur: 'grey', pattern: '', wear: { k: 'dress', c: '#3f58b0', d: '#ffe08a', e: '#ffe08a' }, hat: 'dr_wizard', hatColor: '#3f58b0', eyes: '#9be86a' },
    server: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'stripes', c: '#a8b4d0', d: '#8a96b8' }, hat: 'dr_helm', hatColor: '#e8485a' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'coat', c: '#c43050', d: '#ffc83a', e: '#ffe08a' }, hat: 'dr_crown', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: dr_paintCave(), table: dr_paintTable(), cauldron: paintCauldron('#8a5a80'), front: dr_paintFront(), ...dr_paintSleeper(), ...dr_paintValley() }), view: dr_view, bar: dr_bar, brew: '#ff9a5a',
  // the dragon breathes slowly, warms the pot with tiny puffs, and the crystals twinkle
  live(g, p, t) {
    const b = Math.sin(t * 1.3) > 0 ? 1 : 0; g.drawImage(art.dr_body, 112, 54 - b); g.drawImage(art.dr_head, 200, 80);
    for (let i = 0; i < 3; i++) { const a = (t * .25 + i / 3) % 1; g.globalAlpha = Math.min(1, (1 - a) * 1.6); const x = 222 - a * 6 + Math.sin(a * 6) * 2, y = 78 - a * 38, z = 3 + Math.round(a * 3); for (const [c, o] of [['#3a2c58', 1], ['#ffffff', 0]]) { p.rect(x + o, y + o, z, 1, c).rect(x + o, y + z + o, z, 1, c); for (let k = 0; k < z; k++) p.dot(x + z - 1 - k + o, y + k + o, c); } } g.globalAlpha = 1;
    [[129, 98], [241, 99], [384, 78], [404, 102], [48, 88], [527, 5], [345, 84]].forEach(([x, y], i) => { const a = Math.sin(t * 1.6 + i * 2.1); if (a > .5) p.rect(x - 2, y, 5, 1, '#ffffff').rect(x, y - 2, 1, 5, '#ffffff'); });
  },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 9 + x) > 0 ? 1 : 0; p.rect(x - 3, y, 7, 2, '#d8902a').rect(x - 2, y - 2, 5, 2, '#ffd24a').rect(x - 1, y - 6 - f, 3, 4 + f, '#ff9a3a').rect(x, y - 5, 1, 3, '#fff4c0'); },
  drawLamp(p, x, y, s) { p.rect(x, 0, 1, y + 2, '#ffd24a'); dr_crystal(p, x + s, y + 16, 13, 3.6, 0, '#ffb85a'); p.rect(x + s - 5, y + 14, 11, 3, '#e09a2e').rect(x + s - 5, y + 14, 11, 1, '#fff0a0').rect(x + s - 3, y + 1, 7, 2, '#ffd24a').rect(x + s - 5, y + 3, 1, 11, '#ffd24a').rect(x + s + 5, y + 3, 1, 11, '#d8902a'); },
  // golden sparkles drift through the cave
  air(g, p, t) { for (let i = 0; i < 20; i++) { g.globalAlpha = .3 + .5 * Math.sin(t * .8 + i * 2) ** 2; p.rect(16 + (i * 67 + Math.sin(t * .3 + i) * 12) % 560, 250 - (i * 41 + t * (3 + i % 3)) % 190, 1 + (i & 1), 1 + (i & 1), ['#ffe08a', '#a8f0ff', '#ffb8e8'][i % 3]); } g.globalAlpha = 1; },
  ambient: '#c0b0ca', warm: .8, sky: '#ffe8c0', floor: '#94788a', lampLight: '#ffb050', lampGlow: .3, fly: null,
  rush: { come: 'Rush hour! The dragon riders have landed.', go: 'The dragons are flying home. Great work!', fx: 'horn' },
  // an old storybook tune, with water drips and a dragon's soft snore
  sound: { chords: [[38, 50, 57, 62], [36, 48, 55, 64], [41, 53, 57, 60], [43, 50, 59, 62]], scale: [62, 64, 65, 67, 69, 72, 74, 77], step: .36, every: 6, lead: ['triangle', 1.3, .045], busy: [.62, .14], wind: .04,
    nature(S, A, t, b) { if (b % 14 === 3) wave(S, A, t, 90, 260, 3, .12); if (b % 14 === 10) wave(S, A, t, 260, 110, 2.4, .07); if (b % 4 === 1 && Math.random() < .5) { const f = 900 + Math.random() * 700; S.tone('nature', f, t, .1, .014, 'sine', f * .6); S.tone('nature', f * .8, t + .16, .1, .005, 'sine', f * .5); } if (Math.random() < .18) S.hiss('nature', t, .05, .05, 900, 2); } },
};
