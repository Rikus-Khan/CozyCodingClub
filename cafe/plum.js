'use strict';
/* Cat Potion Café: café 4, a wooden tea room in a Japanese plum garden. Plum trees bloom at the end of winter, when there can still be snow. */

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  ume(p) { p.ball(7, 12, 5, 5, '#a8cc5a', .3); p.ball(14, 13, 4.6, 4.6, '#c4d86a', .3); p.ball(12, 13.5, 2, 2.4, '#f0a888', .1); p.rect(7, 7, 1, 5, '#6f8f3a').rect(14, 9, 1, 4, '#8a9a4a'); for (let i = 0; i < 9; i++) p.rect(5 + i, 6 - i * .3, 1, 2, '#7a4a3c'); leafShape(p, 13, 4, .5, .1, '#5f9f4a'); },
  petal(p) { for (const [x, y, c] of [[6, 13, '#ff8fb4'], [14, 13, '#ffb8d0'], [10, 6, '#ffa4c4']]) { petals(p, x, y, 5, 3, 2.5, c, '#ffe07a'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; p.dot(x + Math.cos(a) * 2, y + Math.sin(a) * 2, '#d9486f'); } } },
  matcha(p) { p.ball(10, 14, 8, 5, '#3a3040', .3); p.flat(10, 11, 7, 2.6, '#1f1a28'); for (let i = 0; i < 7; i++) p.flat(10, 11 - i * .9, 6 - i * .85, 1.6, ramp('#8fc04a')[i > 3 ? 3 : 2]); p.rect(9, 5, 2, 2, '#d0ec88'); p.rect(4, 15, 12, 1, '#c8484f'); },
  yuzu(p) { p.ball(10, 11, 7.6, 7, '#ffd23a', .3); for (const [x, y] of [[6, 10], [11, 8], [13, 13], [8, 14], [14, 9]]) p.dot(x, y, '#d9a01e'); p.rect(9, 4, 3, 2, '#5f8a3a'); leafShape(p, 12, 4, .7, -.1, '#4f9a4a'); p.rect(6, 7, 2, 2, '#fff2a8'); },
  redbean(p) { p.ball(10, 14, 8, 4.6, '#4a2f3c', .3); p.flat(10, 11.5, 7, 2.8, '#2a1a28'); for (const [x, y] of [[6, 11], [10, 10], [14, 11], [8, 8], [12, 8], [10, 6]]) { p.ball(x, y, 2.5, 2, '#a8323c', .3); p.dot(x, y, '#ffd0c0'); } },
  sesame(p) { for (const [x, y] of [[4, 12], [8, 15], [12, 13], [16, 15], [6, 8], [11, 9], [15, 10], [9, 5], [13, 5]]) { p.ball(x, y, 1.6, 2.2, '#4a4058', .3); p.dot(x, y - 1, '#a8a0c0'); } },
  ricemilk(p) { p.ball(10, 13, 7.5, 6, '#f2ece0', .4); p.rect(6, 4, 8, 6, '#f2ece0').rect(5, 3, 10, 2, '#5f7fa8').rect(6, 8, 8, 1, '#cfc4b8'); p.flat(10, 14, 4, 3, '#5f7fa8'); p.flat(10, 14, 3, 2, '#fffaf0'); p.rect(9, 13, 3, 2, '#e0605a'); },
  kinako(p) { p.ball(10, 14, 8, 4.8, '#8a5a40', .2); for (let i = 0; i < 8; i++) p.flat(10, 12 - i * .9, 7 - i * .8, 1.7, ramp('#d9ac62')[i > 4 ? 3 : 2]); p.rect(12, 3, 2, 9, '#a87048').rect(12, 3, 1, 9, '#d9a070'); },
  mochi(p) { p.ball(6, 13, 4.6, 4, '#ffb8cc', .6); p.ball(14, 13, 4.6, 4, '#fff6ee', .6); p.ball(10, 8, 4.6, 4, '#b8d88a', .6); p.rect(4, 11, 2, 1, '#ffffff').rect(12, 11, 2, 1, '#ffffff').rect(8, 6, 2, 1, '#ffffff'); },
  dango(p) { for (let i = 0; i < 17; i++) p.rect(3 + i * .85, 18 - i * .9, 1, 2, '#c99a62'); p.ball(7, 13, 3.6, 3.6, '#a8cc7a', .5); p.ball(11, 9, 3.6, 3.6, '#fff6ee', .5); p.ball(15, 5, 3.6, 3.6, '#ff9cbc', .5); },
  goldleaf(p) { for (const [x, y, s] of [[7, 13, 4], [14, 10, 3], [9, 5, 3], [16, 16, 2], [3, 7, 2]]) { p.poly([[x, y - s], [x + s, y], [x, y + s], [x - s, y - .5]], '#ffd04a'); p.rect(x - 1, y - 1, 2, 1, '#fff4b8'); } },
});
Object.assign(MORE_NAMES, { ume: 'green plums', petal: 'plum blossoms', matcha: 'matcha powder', yuzu: 'yuzu fruit', redbean: 'sweet red beans', sesame: 'black sesame', ricemilk: 'rice milk', kinako: 'toasted soybean flour', mochi: 'mochi', dango: 'a dango stick', goldleaf: 'gold flakes', yunomi: 'round tea cup' });

/* ───────── The view: a plum garden at the end of winter ───────── */
// A crooked old plum branch covered in blossoms. Buds and flowers grow right on the wood
function plumBranch(p, x, y, a, len, w, R, colors, bark = '#4f3a48') {
  let X = x, Y = y; const q = ramp(bark);
  for (let i = 0; i < len; i++) {
    if (R() > .82) a += (R() - .5) * 1.1; X += Math.cos(a); Y += Math.sin(a); const W = Math.max(1, w * (1 - i / len)); p.rect(X - W / 2, Y - W / 2, W, W, q[2]).rect(X - W / 2, Y - W / 2, W, 1, q[3]);
    if (w > 1.6 && i > 6 && R() > .9) plumBranch(p, X, Y, a + (R() > .5 ? 1 : -1) * (.5 + R() * .6), len * (.35 + R() * .3), w * .55, R, colors, bark);
    if (R() > (w > 3 ? .93 : .78)) { const c = colors[Math.floor(R() * colors.length)], fx = X + (R() - .5) * 4, fy = Y + (R() - .5) * 4; if (R() > .35) petals(p, fx, fy, 5, 1.7, 1.4, c, '#ffe07a'); else p.ball(fx, fy, 1.4, 1.4, mix(c, '#c8385f', .5), .3); }
  }
}
function plumTree(p, x, y, s, R, colors) { p.poly([[x - 5 * s, y], [x + 5 * s, y], [x + 3 * s, y - 16 * s], [x - 1 * s, y - 16 * s]], '#4f3a48'); p.rect(x - 3 * s, y - 14 * s, 1, 13 * s, '#8a6a70'); for (const a of [-2.5, -1.9, -1.3, -.6]) plumBranch(p, x + s, y - 14 * s, a, 30 * s, 3.4 * s, R, colors); }
function paintGarden() {
  const w = 380, H = 128, sky = new Px(w, H), mid = new Px(w, H), near = new Px(w, H), R = seeded(23), pinks = ['#ff8fb4', '#ffb4cc', '#ff6f98'], whites = ['#fff4f6', '#ffe0ea', '#ffffff'];
  fade(sky, 0, 0, w, H, ['#8fc4e4', '#b0d8ea', '#d8e8ea', '#fbe6dc', '#ffd9d0']); for (const [x, h, s, c] of [[60, 24, 70, '#b8c4dc'], [180, 32, 90, '#a8b8d4'], [320, 26, 80, '#b8c4dc']]) for (let i = -s; i < s; i++) { const y = 74 - h * Math.cos(i / s * Math.PI / 2) ** 1.4; sky.rect(x + i, y, 1, 60, c); if (h > 25 && y < 54) sky.rect(x + i, y, 1, 4 + (i & 3), '#f4f8ff'); }
  // soft clouds of blossom far away, a small bridge and stream
  for (let i = 0; i < 90; i++) { const x = R() * w, y = 70 + Math.sin(x / 25) * 4 + R() * 12; mid.ball(x, y, 4 + R() * 6, 3 + R() * 3, R() > .5 ? '#ffb8cc' : R() > .5 ? '#ff94b4' : '#fff0f2', .5); }
  mid.rect(0, 84, w, 50, '#9ab87a'); for (let i = 0; i < 260; i++) mid.rect(R() * w, 85 + R() * 40, 2 + R() * 4, 1, R() > .6 ? '#f4f8ff' : R() > .5 ? '#b4cc8a' : '#7fa06a');
  for (let y = 88; y < H; y++) { const c = 250 + Math.sin(y / 9) * 14; mid.rect(c - 10 - (y - 88) * .5, y, 24 + (y - 88), 1, (y & 3) ? '#7fc0d8' : '#a8dcea'); }
  for (let i = -26; i <= 26; i++) { const y = 92 - Math.cos(i / 26 * 1.4) * 9; mid.rect(254 + i, y, 1, 4, '#c8484f').rect(254 + i, y, 1, 1, '#f08a7a'); if (i % 9 === 0) mid.rect(254 + i, y - 7, 2, 8, '#c8484f'); mid.rect(254 + i, y - 7, 1, 1, '#e8685f'); }
  // stone lantern with snow, stepping stones, bamboo fence
  for (let x = 0; x < w; x += 6) near.rect(x, 84, 4, 20, (x / 6 | 0) % 3 ? '#a8a860' : '#8f9454').rect(x, 84, 1, 20, '#d0cc88'); near.rect(0, 88, w, 2, '#6f6a48').rect(0, 98, w, 2, '#6f6a48'); near.g.clearRect(205, 80, 130, 30); near.rect(0, 104, 205, 24, '#8fb070').rect(335, 104, 60, 24, '#8fb070');
  for (const x of [214, 332]) { near.rect(x - 4, 96, 9, 16, '#8f8a98').rect(x - 4, 96, 2, 16, '#b8b4c0').rect(x - 7, 93, 15, 4, '#a09aa8').rect(x - 5, 84, 11, 9, '#8f8a98').rect(x - 2, 86, 5, 6, '#ffe08a'); near.poly([[x - 10, 84], [x + 11, 84], [x + 4, 77], [x - 3, 77]], '#a09aa8'); near.rect(x - 8, 78, 17, 3, '#f8fbff').rect(x - 1, 74, 3, 4, '#a09aa8'); near.rect(x - 7, 111, 15, 4, '#7a7488'); }
  for (let i = 0; i < 5; i++) near.flat(268 - i * 4, 106 + i * 5, 8 + i, 2.4, '#a8a4b0');
  plumTree(near, 70, 112, 1.5, R, pinks); plumTree(near, 176, 112, 1.35, R, whites); plumTree(near, 318, 110, 1.4, R, pinks); plumTree(near, 236, 104, .8, R, whites); return { sky: sky.c, mid: mid.c, near: near.c };
}
function drawGarden(g, p, t, crowd) {
  const X = 172; g.save(); g.beginPath(); g.rect(168, 8, 320, 122); g.clip(); g.drawImage(art.sky, X - 30 + far(0), 2); g.drawImage(art.mid, X - 30 + far(.14), 2);
  for (let i = 0; i < 7; i++) p.rect(392 + (i * 13 + t * 5) % 34 + far(.14), 94 + i * 4, 6, 1, '#e0f6fa');
  if (crowd > 0) for (let i = 0; i < 7; i++) { const x = 480 - crowd * (30 + i * 21) + far(.2), y = 88 - Math.sin(t * 2 + i) * 1.5; p.rect(x, y - 8, 1, 14, '#6b4438'); p.ball(x, y - 6, 3.4, 4, i % 2 ? '#ffd86a' : '#ff8a70', .9); }     // a parade of paper lanterns
  g.drawImage(art.near, X - 30 + far(.3), 2);
  // little green birds hop along the branches
  for (const [x, y, s] of [[236, 47, 0], [462, 60, 3]]) { const h = Math.max(0, Math.sin(t * 1.3 + s) - .8) * 14, X = x + Math.round(Math.sin(t * .2 + s) * 8) + far(.3), Y = Math.round(y - h); p.ball(X, Y, 4, 3.2, '#a8c84a', .4); p.ball(X + 3, Y - 2, 2.6, 2.4, '#b8d85a', .4); p.rect(X + 3, Y - 3, 2, 2, '#ffffff').dot(X + 4, Y - 2, '#2a2038').rect(X + 6, Y - 2, 2, 1, '#5a4a4a').rect(X - 7, Y, 4, 1, '#7a9a3a').rect(X, Y + 3, 1, 2, '#6b5a5a'); }
  for (let i = 0; i < 18; i++) { const y = (i * 23 + t * (7 + i % 4 * 2)) % 124; p.rect(168 + (i * 61 + y * .7 + Math.sin(t + i) * 7) % 316 + far(.45), 6 + y, 2, 1, i % 3 ? '#ffc4d6' : '#ffffff'); }
  g.restore();
}

/* ───────── The room ───────── */
function paintTeaRoom() {
  const W = 600, p = new Px(W, 270), R = seeded(9), wall = 114, wood = '#7a4a3c';
  // sand-colored clay walls with dark posts
  p.rect(0, 0, W, wall, '#e0c49c'); for (let i = 0; i < 1500; i++) p.rect(R() * W, R() * wall, 1 + R() * 3, 1, R() > .5 ? '#ecd6b0' : '#cdac84');
  // straw mats with cloth edges
  p.rect(0, wall, W, 156, '#c2bd7c'); for (let y = wall; y < 270; y++) for (let x = (y % 2) * 2; x < W; x += 4) p.rect(x, y, 2, 1, (y + (x >> 5)) % 3 ? '#cdc88a' : '#b3ae6c');
  for (const [x, y, w, h] of [[0, 126, 150, 72], [150, 126, 150, 72], [300, 126, 150, 72], [450, 126, 150, 72], [-70, 198, 150, 72], [80, 198, 150, 72], [230, 198, 150, 72], [380, 198, 150, 72], [530, 198, 150, 72]]) p.rect(x, y, w, 4, '#3f5a4a').rect(x, y + h - 4, w, 4, '#35503f').rect(x, y + 1, w, 1, '#6f8f6a').rect(x + w - 1, y, 1, h, '#8f8a50');
  boards(p, R, W, wall, 127, 13, '#8a5440', '#74463a', '#a0664a');
  // a big round window
  p.flat(238, 54, 47, 46, '#3a2530'); p.ball(238, 54, 45, 44, '#8a5440', .2); p.flat(238, 54, 41, 40, '#3a2530'); hole(p, () => p.flat(238, 54, 39, 38, '#000000')); for (let i = -1; i < 2; i += 2) p.rect(238 + i * 24, 24, 1, 62, '#6b4034'); p.rect(200, 70, 77, 1, '#6b4034');
  // open sliding doors to the garden
  p.rect(386, 0, 104, 124, '#5a3630'); hole(p, () => p.rect(404, 14, 68, 111, '#000000')); p.rect(386, 10, 104, 5, wood).rect(386, 10, 104, 1, '#b87a5a');
  for (const x of [388, 470]) { p.rect(x, 15, 18, 108, '#6b4034').rect(x + 2, 17, 14, 82, '#fff4dc'); for (let y = 17; y < 99; y += 14) p.rect(x + 2, y, 14, 1, '#8a5a48'); p.rect(x + 9, 17, 1, 82, '#8a5a48'); p.rect(x + 2, 100, 14, 21, '#9a644c').rect(x + 2, 100, 14, 1, '#c98a68'); } p.rect(404, 123, 68, 5, '#b87a56').rect(404, 123, 68, 1, '#efb888');
  // stair chest with a jar on every step
  const steps = [[18, 108], [54, 75], [92, 42], [130, 42]]; steps.forEach(([x, y], i) => { for (let Y = y; Y < 112; Y += 33) { p.rect(x, Y - 32, 38, 33, i % 2 ? '#5a3230' : '#643838'); } });
  steps.forEach(([x, y]) => { for (let Y = y; Y <= 110; Y += 33) { p.rect(x - 1, Y, 40, 5, '#a8644a').rect(x - 1, Y, 40, 1, '#e8a47c').rect(x - 1, Y + 4, 40, 1, '#5a3230'); } p.rect(x - 1, y - 33, 40, 4, '#a8644a').rect(x - 1, y - 33, 40, 1, '#f0b48a'); p.rect(x - 1, y - 30, 3, 118 - y + 26, '#8a4c3c').rect(x - 1, y - 30, 1, 118 - y + 26, '#d08a68'); }); p.rect(167, 10, 3, 108, '#8a4c3c');
  p.ball(34, 66, 6, 8, '#5f8fb0', .3); p.rect(32, 56, 5, 4, '#7fb0cc'); plumBranch(p, 34, 57, -1.2, 28, 2, seeded(4), ['#ff8fb4', '#ffb4cc']);
  // painted scroll with a plum branch, and a paper fan
  p.rect(20, 14, 28, 34, '#fffaf0'); p.rect(18, 12, 32, 3, wood).rect(18, 47, 32, 3, wood); plumBranch(p, 24, 44, -1, 26, 2, seeded(12), ['#e85a80'], '#3a3040');
  // hearth: a low clay stove with a curved hood
  p.poly([[312, 0], [356, 0], [372, 46], [296, 46]], '#6b5a62'); p.poly([[312, 0], [322, 0], [310, 46], [296, 46]], '#8a7a80'); p.rect(292, 44, 84, 6, '#8a5440').rect(292, 44, 84, 1, '#d08f68'); p.rect(290, 50, 88, 72, '#dcc4a4'); for (let i = 0; i < 200; i++) p.rect(290 + R() * 86, 51 + R() * 68, 2, 1, R() > .5 ? '#ecd8bc' : '#c4a688');
  p.flat(334, 86, 32, 35, '#8a6a5c'); p.flat(334, 87, 29, 32, '#241820'); p.rect(305, 87, 58, 35, '#241820'); p.rect(286, 118, 96, 6, '#8f8a98').rect(286, 118, 96, 1, '#c4c0cc').rect(286, 123, 96, 1, '#4a4458');
  // counter with hanging cloths
  for (let i = 0; i < 5; i++) { const x = 496 + i * 20; p.rect(x, 14, 19, 22, '#c8485a').rect(x, 14, 19, 1, '#f08a8a').rect(x + 18, 14, 1, 22, '#8f3048').rect(x, 35, 19, 1, '#8f3048'); if (i % 2 === 0) petals(p, x + 9, 25, 5, 3.4, 2.4, '#fff0ea', '#ffd05a'); } p.rect(490, 11, 110, 4, '#8a5440').rect(490, 11, 110, 1, '#d08f68');
  shelfBoard(p, 500, 592, 62, '#a8644a'); [['yunomi', 514, 14], ['teacup', 536, 13], ['tall', 556, 18], ['yunomi', 576, 14]].forEach(([k, x, h], i) => drawCup(p.g, k, x, 62, h, i === 2 ? .7 : 0, '#a8cc6a', [], 0, .9)); counterBox(p, 494, 598, '#c98a5c', '#8a4c40', 24); p.g.drawImage(icon('mochi'), 502, 70); p.g.drawImage(icon('dango'), 526, 69); p.g.drawImage(icon('petal'), 552, 70); p.g.drawImage(icon('goldleaf'), 574, 70);
  // posts and beams
  for (const x of [172, 288, 380, 490]) p.rect(x, 0, 7, 118, '#5f3a34').rect(x, 0, 1, 118, '#a06a54').rect(x + 6, 0, 1, 118, '#3a2228'); p.rect(0, 0, W, 9, '#6b4038').rect(0, 0, W, 2, '#a06a54').rect(0, 8, W, 2, '#3a2228'); p.rect(0, wall - 3, 290, 5, '#6b4038').rect(0, wall - 3, 290, 1, '#a87058');
  // bonsai plum tree, vase, cushions and a tea whisk
  p.rect(560, 160, 30, 7, '#5f7fa8').rect(560, 160, 30, 1, '#9ac0dc').rect(562, 167, 5, 3, '#3f5a80').rect(583, 167, 5, 3, '#3f5a80'); plumBranch(p, 574, 160, -1.9, 22, 5, seeded(6), ['#ff8fb4', '#ffb4cc', '#ff6f98']); plumBranch(p, 572, 146, -.4, 20, 3, seeded(15), ['#ff8fb4', '#ffb4cc']);
  for (const [x, y, c] of [[24, 256, '#c8485a'], [50, 262, '#5f7fa8']]) { p.ball(x, y, 14, 6, c, .2); p.rect(x - 1, y - 2, 3, 2, '#ffe08a'); } p.ball(16, 150, 9, 10, '#3f6f7a', .2); p.rect(11, 138, 10, 4, '#5f98a0'); plumBranch(p, 15, 139, -1.1, 30, 2.4, seeded(21), ['#fff4f6', '#ffe0ea']); plumBranch(p, 17, 139, -1.9, 22, 2, seeded(33), ['#fff4f6', '#ff9cbc']);
  p.rect(410, 128, 56, 12, '#8a4c40').rect(412, 129, 52, 9, '#c8485a').rect(414, 131, 48, 1, '#ffd0b8'); petals(p, 438, 134, 5, 2.4, 1.8, '#fff0ea', '#ffd05a');
  for (let i = 0; i < 40; i++) p.rect(392 + (R() + R() - 1) * 110 + 46, 126 + R() * R() * 90, 2, 1, R() > .4 ? '#ffb4cc' : '#fff4f6');
  here.jars.forEach(j => paintJar(p, j, '#c8485a')); return p.c;
}
function paintLowTable() {                // a low table with a floor cushion
  const p = new Px(56, 40); p.ball(28, 34, 26, 5, '#c8485a', .2); p.rect(7, 26, 5, 11, '#5f3430').rect(44, 26, 5, 11, '#4f2c2c'); p.poly([[8, 15], [48, 15], [54, 25], [2, 25]], '#a8624a'); p.poly([[10, 16], [46, 16], [50, 23], [6, 23]], '#c47c5a'); p.rect(12, 18, 26, 1, '#dc9a74').rect(16, 21, 28, 1, '#a8624a'); p.rect(2, 25, 52, 3, '#6b3a34').rect(2, 25, 52, 1, '#8f5444');
  p.rect(39, 13, 8, 8, '#fff0c8').rect(39, 13, 8, 1, '#5f3430').rect(39, 20, 8, 1, '#5f3430').rect(43, 13, 1, 8, '#8a5a48'); return p.outline().c;
}
function paintBlossomFront() {            // plum branches close to the camera
  const p = new Px(680, 270), R = seeded(61); plumBranch(p, 0, 26, -.32, 78, 4, R, ['#e8789c', '#ff9cbc', '#c85a80'], '#3a2836'); plumBranch(p, 680, 12, 3.2, 90, 4, R, ['#e8789c', '#ff9cbc', '#c85a80'], '#3a2836'); return p.c;
}
function plumBar(g2, w, h, t) {
  const p = new Px(g2); ['#8fc4e4', '#b0d8ea', '#d8e8ea', '#fbe6dc', '#ffd9d0'].forEach((c, i) => p.rect(0, i * 23, w, 24, c)); p.flat(60, 56, 26, 26, '#fff4e4'); const R = seeded(3); plumBranch(p, 0, 90, -.5, 120, 5, R, ['#ff8fb4', '#ffb4cc', '#ff6f98']); plumBranch(p, w, 30, 2.9, 110, 5, R, ['#ff8fb4', '#ffb4cc']); for (let i = 0; i < 14; i++) { const y = (i * 19 + t * 9) % 112; p.rect((i * 43 + y * .6) % w, y, 2, 1, '#ffb4cc'); }
  p.rect(0, 112, w, 38, '#a8624a').rect(0, 112, w, 3, '#e8a47c'); for (let i = 0; i < 10; i++) p.rect(i * 37 % 200, 119 + i * 11 % 26, 50, 1, '#8a4c3c'); return p;
}

/* ───────── Who comes for tea ───────── */
const PLUM_CLOTHES = [
  () => ({ wear: { k: 'kimono', c: any('#e8789c', '#5f7fc0', '#7a5fa8', '#3f8f80'), d: any('#ffd05a', '#fff0e0', '#c8485a'), e: '#ffffff', dots: '#fff0f4' }, hat: 'blossom' }),
  () => ({ wear: { k: 'kimono', c: any('#4a5a88', '#5a6a5a', '#6b4a58'), d: any('#2f3a5a', '#8a5a40'), e: '#e8dcc8' } }),
  () => ({ wear: { k: 'haori', c: any('#3f5a7a', '#8f3a4a', '#4f6f5a'), d: any('#e8dcc8', '#b8c8d8'), e: '#ffe8b8' }, hat: any('none', 'glasses') }),
  () => ({ wear: { k: 'coat', c: any('#d98a5a', '#6f8fb0', '#a85a70'), e: '#fff0d0' }, hat: any('beret', 'none'), hatColor: any('#c8485a', '#5a6a88') }),
  () => ({ wear: { k: 'cardigan', c: any('#ff9cb4', '#8fb088'), d: '#fffaf0' }, hat: any('blossom', 'none', 'beanie'), hatColor: '#d9607f' }),
];
const lanternSpirit = blender('lantern', (p, o) => {
  const y = 36 + o.bob * 2, c = '#ffb07a'; p.flat(o.x, 63, 10, 2.4, '#c8785a'); for (let i = 0; i < 8; i++) p.rect(o.x + Math.sin(i / 2 + o.step) * 2 - 2, 54 + i, 4 - i * .4, 1, '#8fd0ff');
  p.ball(o.x, y, 17, 18, c, .9); p.flat(o.x, y + 2, 11, 12, '#ffd890'); p.flat(o.x, y + 3, 7, 8, '#fff0b8'); for (let i = -14; i <= 14; i += 4) { const w = Math.sqrt(1 - (i / 18) ** 2) * 17; p.g.globalAlpha = .35; p.rect(o.x - w, y + i, w * 2, 1, '#a8483a'); p.g.globalAlpha = 1; }
  p.rect(o.x - 9, y - 20, 18, 5, '#4a2c34').rect(o.x - 9, y - 20, 18, 1, '#a06a5a').rect(o.x - 8, y + 16, 16, 4, '#4a2c34').rect(o.x - 1, y + 20, 3, 4, '#c8485a');
  if (!o.back) { const X = o.x + o.side; for (const s of [-1, 1]) if (o.blink || o.happy) p.rect(X + s * 6 - 2, y - 1, 5, 1, '#3a2038'); else { p.flat(X + s * 6, y - 1, 3, 3.6, '#3a2038'); p.rect(X + s * 6 - 1, y - 4, 2, 2, '#ffffff'); } p.flat(X, y + 7, 4, 2.6, '#8f2f48'); p.rect(X - 2, y + 7, 4, 5, '#ff7a90'); penWhiskers(p, X, y + 5, 8); p.g.globalAlpha = .5; p.flat(X - 10, y + 4, 2.4, 1.6, '#ff7a80'); p.flat(X + 10, y + 4, 2.4, 1.6, '#ff7a80'); p.g.globalAlpha = 1; }
  clipEars(p, o.x, y - 19, 11, '#5f7fc0');
}, ['Meoooow, I say!', 'Paper? No, fur!', 'Flicker... purr!'], 'hello');

MORE_CAFES[4] = {
  name: 'Plum blossom café', blurb: 'A Japanese tea room in a plum garden', W: 600, start: 260,
  jars: [['yuzu', 37, 108], ['matcha', 73, 75], ['redbean', 73, 108], ['petal', 111, 42], ['ume', 111, 75], ['sesame', 111, 108], ['honey', 149, 42], ['ricemilk', 149, 75], ['kinako', 149, 108]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[72, 206], [180, 250], [308, 214], [436, 252], [532, 206]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [436],
  cauldron: 334, station: 238, counter: { x: 546, l: 494, r: 600 }, homes: { taker: { x: 392, y: 160 }, gather: { x: 176, y: 146 }, mixer: { x: 266, y: 138 }, server: { x: 502, y: 146 }, finisher: { x: 576, y: 139 } },
  blocks: [[286, 114, 96, 14], [494, 114, 106, 15], [556, 150, 40, 20]], door: { x: 438, y: 125, back: true }, lanterns: [[186, 8], [282, 8], [374, 8], [486, 8]], windowLight: [[238, 54, 80], [438, 70, 90], [438, 120, 60]], plants: [],
  recipes: [
    { id: 'plumtea', name: 'Plum Garden Tea', items: ['ume', 'petal', 'honey'], cup: 'yunomi', top: 'petal', color: '#ff9cb4', from: 0 },
    { id: 'matchacloud', name: 'Matcha Cloud', items: ['matcha', 'ricemilk', 'honey'], cup: 'teacup', top: 'mochi', color: '#a8cc6a', from: 2 },
    { id: 'yuzusun', name: 'Yuzu Sunbeam', items: ['yuzu', 'honey', 'petal'], cup: 'tall', top: 'goldleaf', color: '#ffd84a', from: 5 },
    { id: 'beancozy', name: 'Red Bean Cuddle', items: ['redbean', 'redbean', 'ricemilk', 'kinako', 'honey'], cup: 'yunomi', top: 'dango', color: '#b85a5f', from: 9 },
    { id: 'sesamenight', name: 'Sesame Night', items: ['sesame', 'sesame', 'ricemilk', 'kinako', 'honey'], cup: 'teacup', top: 'goldleaf', color: '#7a7090', from: 13 },
    { id: 'lastsnow', name: 'Last Snow', items: ['ricemilk', 'ricemilk', 'ume', 'yuzu', 'petal', 'petal', 'honey'], cup: 'tall', top: 'mochi', color: '#ffe4ec', from: 18 },
    { id: 'thousand', name: 'Thousand Blossoms', items: ['ume', 'petal', 'matcha', 'yuzu', 'redbean', 'ricemilk', 'sesame', 'kinako', 'honey'], cup: 'yunomi', top: 'dango', color: '#ff7aa8', from: 23 },
  ],
  cups: ['yunomi', 'teacup', 'tall', 'mug'], tops: ['petal', 'mochi', 'dango', 'goldleaf'], guests: [cats(PLUM_CLOTHES, 5, ['Purrr...', 'So pretty!', 'Mew! Petals!', 'Spring is coming!']), lanternSpirit],
  paint: () => ({ room: paintTeaRoom(), table: paintLowTable(), cauldron: paintCauldron('#4a4a5a'), front: paintBlossomFront(), ...paintGarden() }), view: drawGarden, bar: plumBar, fire: 'coals', brew: '#ff9cb4',
  drawCandle(p, x, y, t) { p.rect(x - 1, y - 4 + (Math.sin(t * 8 + x) > 0 ? 0 : 1), 3, 3, '#fff8d0'); },
  drawLamp(p, x, y, s) { p.rect(x, 8, 1, y - 2, '#3a2228'); p.ball(x + s, y + 11, 7, 8, '#fff0cc', .9); for (let i = 0; i < 4; i++) p.rect(x + s - 6, y + 6 + i * 3, 12, 1, '#efc890'); p.rect(x + s - 4, y + 2, 8, 2, '#5f3430').rect(x + s - 4, y + 18, 8, 2, '#5f3430').rect(x + s, y + 20, 1, 4, '#c8485a'); petals(p, x + s, y + 11, 5, 2, 1.4, '#e8607f', '#ffd05a'); },
  air(g, p, t) { for (let i = 0; i < 12; i++) { const y = (i * 37 + t * (8 + i % 3 * 3)) % 170, x = 400 + Math.sin(i * 2.7) * 70 - y * (.3 + i % 4 * .22) + Math.sin(t * 1.2 + i) * 9; p.rect(x, 96 + y, 2, 2, i % 3 ? '#ffb4cc' : '#fff4f6').dot(x + 2, 96 + y, '#ff8fb4'); } },
  ambient: '#cfc0cc', warm: .55, sky: '#fff0e8', floor: '#c8a890', lampLight: '#ffd08a', lampGlow: .24, fly: null,
  rush: { come: 'Rush hour! The lantern parade is here.', go: 'The parade moves on. Phew, great work!', fx: 'bell' },
  // plucked notes from an old Japanese scale, a trickling stream and a bush warbler
  sound: { chords: [[52, 59, 64], [53, 57, 64], [52, 59, 65], [48, 57, 64]], scale: [64, 65, 69, 71, 72, 76, 77, 81], step: .45, every: 8, lead: ['triangle', .9, .075], busy: [.5, .2], wind: .02,
    nature(S, A, t, b) { for (let i = 0; i < 2; i++) S.tone('nature', 700 + Math.random() * 900, t + Math.random() * .4, .06, .009, 'sine', 1200 + Math.random() * 700); if (b % 16 === 6 && Math.random() < .7) { S.tone('nature', 1700, t, .7, .014, 'sine', 1720); S.tone('nature', 2300, t + .74, .1, .016, 'sine', 3100); S.tone('nature', 3000, t + .86, .16, .016, 'sine', 2000); } if (b % 32 === 20) S.hiss('nature', t, .09, .12, 500, 3); } },
};
