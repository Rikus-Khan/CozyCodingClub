'use strict';
/* Cat Potion Café: artwork for café 2, the ocean café. */

/* ───────── Ocean ingredients, toppings and ice ───────── */
Object.assign(ICONS, {
  coconut(p) { p.ball(10, 11, 8, 7.5, '#8a5f42'); for (let i = 0; i < 8; i++) p.rect(3 + i * 1.9, 13 + i % 3, 1, 3, '#6b4535'); p.flat(10, 8, 7, 4.4, '#fff8ea'); p.flat(10, 8.5, 4.6, 2.6, '#d5eef0'); p.rect(6, 7, 3, 1, '#ffffff'); },
  kelp(p) { for (const [x, h, c] of [[5, 13, '#3f9a68'], [10, 17, '#4fb87a'], [15, 12, '#358a6a']]) for (let i = 0; i < h; i++) { const X = x + Math.sin(i / 2.4 + x) * 1.8; p.flat(X, 18 - i, 1.7, 1.2, ramp(c)[i % 4 ? 2 : 3]); if (i % 4 === 2) p.flat(X + (i % 8 > 4 ? 2.4 : -2.4), 18 - i, 1.6, 1, ramp(c)[3]); } },
  coral(p) { const c = ramp('#ff7f8e'); for (const [x, y, dx, n] of [[10, 18, 0, 14], [10, 13, -.8, 7], [10, 12, .8, 8], [7, 9, -.1, 6], [14, 8, .1, 5], [10, 9, .4, 6]]) for (let i = 0; i < n; i++) p.flat(x + dx * i, y - i, 1.6, 1.4, c[i % 3 ? 2 : 3]); [[10, 4], [4, 6], [16, 4], [7, 3], [14, 3]].forEach(([x, y]) => p.ball(x, y, 1.7, 1.7, '#ffc0c4', .5)); },
  citrus(p) { p.ball(10, 10.5, 7.5, 7.5, '#ffb03a', .2); p.flat(10, 10.5, 6, 6, '#fff0c0'); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .5; p.flat(10 + Math.cos(a) * 3.2, 10.5 + Math.sin(a) * 3.2, 1.8, 1.8, i % 2 ? '#ffc04e' : '#ffd070'); } leafShape(p, 13, 4, .6, -.2, '#6fbf5c'); },
  umbrella(p) { for (let i = 0; i < 11; i++) p.rect(10 + i * .3, 8 + i, 1, 1, '#c89a68'); for (let i = 0; i < 6; i++) p.poly([[9.5, 1], [1 + i * 3, 9], [4 + i * 3, 9]], i % 2 ? '#fff2dc' : '#ff6f86'); p.rect(9, 0, 2, 2, '#ffd97a'); },
  pearl(p) { p.ball(7, 12, 4.6, 4.6, '#f4e6f2', .7); p.ball(14, 13, 3.8, 3.8, '#e6e8fa', .7); p.ball(11.5, 7, 3.4, 3.4, '#ffeadc', .7); p.rect(5, 9, 2, 2, '#fff').rect(12, 11, 1, 2, '#fff').rect(10, 5, 1, 2, '#fff'); },
  starfish(p) { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; for (let j = 0; j < 8; j++) p.ball(10 + Math.cos(a) * j, 10.5 + Math.sin(a) * j, 3 - j * .24, 3 - j * .24, '#ff9a5c', .1); } for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; p.dot(10 + Math.cos(a) * 3, 10.5 + Math.sin(a) * 3, '#ffe0b0').dot(10 + Math.cos(a) * 5.5, 10.5 + Math.sin(a) * 5.5, '#ffe0b0'); } },
  ice(p) { p.poly([[10, 2], [18, 6], [10, 10], [2, 6]], '#f4fdff'); p.poly([[2, 6], [10, 10], [10, 19], [2, 14]], '#b9e4f6'); p.poly([[18, 6], [10, 10], [10, 19], [18, 14]], '#8fcbea'); p.rect(4, 9, 1, 4, '#ffffff').rect(8, 4, 3, 1, '#ffffff'); },
});

/* ───────── The ocean café room ───────── */
// A scallop shell: a fan with ribs, a wavy top edge and a little base
function shell(p, x, y, s, c) {
  const r = ramp(c), n = s > 7 ? 7 : 5;
  for (let j = 0; j <= s; j++) for (let i = -s; i <= s; i++) {
    const a = Math.atan2(i, j + 1.5), d = Math.hypot(i * .92, j), u = (a / 1.15 + 1) / 2; if (u < 0 || u > 1 || d > s * (.9 + .1 * Math.abs(Math.sin(u * n * Math.PI)))) continue;
    const rib = Math.abs(Math.sin(u * n * Math.PI)); p.dot(x + i, y - j - 1, rib < .4 ? r[1] : d > s * .78 ? r[4] : r[3]);
  }
  p.rect(x - s * .3, y - 2, s * .6 + 1, 2, r[1]).rect(x - s * .3, y - 2, s * .6 + 1, 1, r[2]);
}
function palm(p, x, y, s) {
  p.ball(x, y, s * .34, s * .26, '#e07a62'); p.rect(x - s * .36, y - s * .3, s * .72, 2, '#f7a58c');
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .42; for (let j = 0; j < s; j++) { const X = x + Math.cos(a) * j, Y = y - s * .3 + Math.sin(a) * j + j * j / s * .55; const w = Math.sin(j / s * Math.PI) * 2.6 + .6; p.rect(X - w / 2, Y, w, 2, ramp(i % 2 ? '#3f9f70' : '#58b97e')[j % 3 ? 2 : 3]); } }
}
function paintOcean() {
  const p = new Px(ROOM.w, ROOM.h), R = seeded(31), W = ROOM.w, wall = ROOM.wall;
  // whitewashed wall boards
  for (let y = 0; y < wall; y += 11) { let x = -R() * 80; while (x < W) { const w = 70 + R() * 70, r = ramp(mix('#c8e4dd', R() > .5 ? '#a9d2d2' : '#e6eee0', Math.round(R() * 7) / 10)); p.rect(x, y, w, 11, r[2]).rect(x, y, w, 1, r[4]).rect(x, y + 10, w, 1, mix(r[2], '#3f7f92', .5)).rect(x + w - 1, y, 1, 11, mix(r[2], '#3f7f92', .35)); for (let i = 0; i < 7; i++) p.rect(x + R() * w, y + 2 + R() * 7, 6 + R() * 18, 1, R() > .5 ? r[3] : mix(r[2], '#5fa0a8', .3)); p.dot(x + 3, y + 5, '#7aa8ac'); x += w; } }
  // sandy floor boards
  for (let y = wall, row = 0; y < ROOM.h; y += 13, row++) { let x = -R() * 60; while (x < W) { const w = 54 + R() * 50, r = ramp(mix('#dfc194', R() > .5 ? '#c9a478' : '#ecd4a8', Math.round(R() * 6) / 10)); p.rect(x, y, w, 13, r[2]).rect(x, y, w, 1, r[3]).rect(x, y + 12, w, 1, mix(r[2], '#8a5f58', .55)).rect(x + w - 1, y, 1, 13, mix(r[2], '#8a5f58', .5)); for (let i = 0; i < 8; i++) p.rect(x + R() * w, y + 2 + R() * 9, 6 + R() * 16, 1, R() > .5 ? r[3] : mix(r[2], '#a87a5c', .4)); x += w; } }
  for (let i = 0; i < 500; i++) { const x = R() * W, e = Math.min(x, W - x); if (e < 70 || R() > .8) p.dot(x, wall + 4 + R() * 150, R() > .5 ? '#fff0c8' : '#c9a070'); }
  // seashell rug
  for (let i = 0; i < 17; i++) { const a = Math.PI + (i / 16) * Math.PI; p.ball(240 + Math.cos(a) * 86, 218 + Math.sin(a) * 38, 11, 7, i % 2 ? '#f7a592' : '#f58f86'); }
  for (let y = 180; y <= 240; y++) for (let x = 146; x <= 334; x++) { const nx = (x - 240) / 90, ny = (y - 218) / (y < 218 ? 38 : 24); if (nx * nx + ny * ny > 1) continue; const a = Math.atan2(y - 246, x - 240), rib = Math.sin(a * 22), ring = Math.floor(Math.hypot((x - 240) / 2.3, y - 246) / 9) % 3; p.dot(x, y, rib > .55 ? '#fff0dc' : rib < -.6 ? '#dd746e' : ring === 0 ? '#f9b49e' : (x + y) % 2 ? '#f58f86' : '#f7988c'); }
  // skirting with shells
  p.rect(0, wall - 7, W, 7, '#7fc0c0').rect(0, wall - 7, W, 1, '#c8efe8').rect(0, wall, W, 3, '#8a6f68');
  for (let x = 4; x < W; x += 9) if (R() > .5) shell(p, x, wall + 2, 5, pick2(R, ['#ffd0c0', '#fff0dc', '#f7a8a0']));
  // big arched window (the sea is painted live)
  p.flat(218, 60, 56, 56, '#8a6a58'); p.rect(162, 60, 112, 42, '#8a6a58'); p.flat(218, 60, 55, 55, '#e6cfac'); p.rect(163, 60, 110, 42, '#e6cfac');
  for (let i = 0; i < 15; i++) { const a = Math.PI + i / 14 * Math.PI; p.rect(218 + Math.cos(a) * 52, 60 + Math.sin(a) * 52, 2, 2, '#b8906c'); } p.rect(166, 60, 104, 40, '#8a6a58'); p.flat(218, 60, 51, 51, '#8a6a58');
  p.rect(158, 98, 120, 6, '#f2dfba').rect(158, 98, 120, 1, '#fffbe6').rect(158, 104, 120, 2, '#a07c64');
  shell(p, 256, 98, 10, '#ff9d92'); p.g.drawImage(icon('starfish'), 236, 80); p.ball(268, 94, 4, 4, '#8fe0e0', .5);
  // shelves
  [42, 75, 108].forEach(y => { p.rect(12, y - 30, 132, 30, '#2f7284'); for (let x = 12; x < 144; x += 11) p.rect(x, y - 30, 1, 30, '#26606f'); p.rect(8, y, 140, 5, '#eed9b2').rect(8, y, 140, 1, '#fff8e0').rect(8, y + 4, 140, 1, '#b08d6c').rect(12, y + 5, 132, 2, '#1f505e'); });
  for (const x of [8, 143]) p.rect(x, 12, 5, 100, '#e0c69c').rect(x, 12, 1, 100, '#fff3d2'); p.rect(8, 11, 140, 4, '#eed9b2').rect(8, 11, 140, 1, '#fff8e0');
  shell(p, 18, 42, 8, '#ffc2b4'); shell(p, 138, 75, 8, '#fff0dc'); shell(p, 18, 108, 7, '#f7a8a0');
  // life ring and rope
  p.flat(156, 74, 8, 8, '#a34d50'); p.ball(156, 74, 7.5, 7.5, '#fff4e4', .4); for (const [x, y] of [[-6, -1], [4, -1], [-1, -7], [-1, 4]]) p.rect(156 + x, 74 + y, 3, 3, '#ef6a62'); p.flat(156, 74, 3, 3, '#7fb8bc');
  // sandstone hearth
  p.rect(280, 0, 76, wall + 6, '#b58d78');
  for (let y = -3, r = 0; y < wall + 4; y += 11, r++) for (let x = 280 - (r % 2) * 8; x < 354; x += 17) { const X = Math.max(281, x), w = Math.min(355, x + 16) - X; if (w < 4) continue; const q = ramp(mix('#eed0ac', R() > .5 ? '#f0b09c' : '#d9bc9c', Math.round(R() * 8) / 10)); p.rect(X, y, w, 10, q[2]).rect(X, y, w, 1, q[4]).rect(X, y + 9, w, 1, mix(q[2], '#9a6a68', .4)); for (let i = 0; i < 4; i++) p.dot(X + R() * w, y + 2 + R() * 6, R() > .5 ? '#fff0d8' : '#c99c84'); }
  p.flat(318, 84, 31, 34, '#c08a78'); p.flat(318, 85, 28, 31, '#2a2438'); p.rect(290, 85, 56, 35, '#2a2438');
  p.rect(276, 38, 84, 6, '#e6cfac').rect(276, 38, 84, 1, '#fffbe6').rect(276, 43, 84, 1, '#a07c64');
  // little lighthouse and corals on the mantel
  p.poly([[286, 38], [298, 38], [296, 18], [288, 18]], '#fff6e8'); p.rect(287, 23, 10, 4, '#ef6a62').rect(286, 31, 12, 4, '#ef6a62').rect(289, 13, 6, 5, '#ffe08a').rect(288, 11, 8, 2, '#d9525a'); p.g.drawImage(icon('coral'), 302, 18); shell(p, 344, 38, 10, '#ffd9b8');
  p.rect(284, 118, 70, 5, '#e6cfac').rect(284, 118, 70, 1, '#fffbe6').rect(284, 122, 70, 1, '#a07c64');
  // counter with a striped awning
  for (let i = 0; i < 9; i++) { const c = i % 2 ? '#fff8ea' : '#f27c74'; p.rect(370 + i * 11.4, 22, 12, 12, c); p.ball(376 + i * 11.4, 34, 5.8, 4.5, c); } p.rect(368, 20, 106, 3, '#c9a27a');
  p.rect(376, 56, 90, 4, '#eed9b2').rect(376, 56, 90, 1, '#fff8e0').rect(380, 60, 82, 2, '#6fa0a4');
  [['shell', 390], ['tall', 412], ['bottle', 432], ['mug', 452]].forEach(([k, x], i) => drawCup(p.g, k, x, 56, 16, i === 1 ? .7 : 0, '#5fdcc8', [], 0, .8));
  p.rect(370, 92, 100, 36, '#3f8f98'); for (let x = 370; x < 470; x += 12) { const q = ramp(x / 12 % 2 < 1 ? '#5fb4b4' : '#6fc2bc'); p.rect(x, 98, 11, 29, q[2]).rect(x, 98, 1, 29, q[4]).rect(x + 10, 98, 1, 29, '#35808a'); }
  p.rect(366, 88, 108, 9, '#f2dfba').rect(366, 88, 108, 2, '#fffbe6').rect(366, 95, 108, 2, '#b08d6c').rect(366, 127, 108, 2, '#8a6f68');
  p.g.drawImage(icon('umbrella'), 376, 68); p.g.drawImage(icon('pearl'), 398, 71); p.g.drawImage(icon('starfish'), 434, 70); p.g.drawImage(icon('ice'), 453, 69); shell(p, 420, 120, 14, '#fff0dc');
  // driftwood beam, rope and flags
  p.rect(0, 0, W, 9, '#d3b48c').rect(0, 0, W, 2, '#f0dab4').rect(0, 8, W, 2, '#9a7864'); for (let i = 0; i < 60; i++) p.rect(R() * W, 2 + R() * 5, 8 + R() * 20, 1, R() > .5 ? '#b8946e' : '#e8cfa4');
  const flags = ['#ef6a62', '#ffd06a', '#4fb0b8', '#fff4e4', '#f79ab0'];
  for (let s = 0; s < 4; s++) for (let i = 0; i <= 118; i++) { const x = 4 + s * 119 + i, y = 11 + Math.sin(i / 118 * Math.PI) * 9; p.rect(x, y, 1, 1, '#a8845e'); if (i % 14 === 7) p.poly([[x - 4, y + 1], [x + 5, y + 1], [x + .5, y + 9]], flags[(s * 3 + Math.floor(i / 14)) % 5]); }
  for (const s of [0, 1]) for (let y = 9; y < wall + 12; y++) p.rect(s ? W - 5 : 0, y, 5, 1, Math.floor((y + (s ? 2 : 0)) / 3) % 2 ? '#d9b78a' : '#b8946a');
  // beachy corners
  palm(p, 18, 150, 26); palm(p, 462, 164, 24); palm(p, 20, 262, 28);
  p.ball(452, 252, 11, 11, '#fff4e4', .3); p.atop(() => { p.poly([[452, 252], [444, 240], [452, 239]], '#ef6a62'); p.poly([[452, 252], [464, 246], [464, 256]], '#4fb0b8'); p.poly([[452, 252], [452, 264], [441, 258]], '#ffd06a'); }); p.dot(452, 252, '#c98a7a');
  shell(p, 40, 260, 9, '#ffb8a8'); shell(p, 430, 262, 8, '#fff0dc'); p.g.drawImage(icon('starfish'), 38, 128); p.g.drawImage(icon('coral'), 456, 178);
  p.rect(212, 258, 56, 12, '#4f9aa4').rect(214, 260, 52, 10, '#7fc8c8').rect(216, 262, 48, 1, '#4f9aa4'); shell(p, 240, 270, 9, '#fff0dc');
  CAFES[2].jars.forEach(j => paintJar(p, j));
  return p.c;
}
const pick2 = (R, a) => a[Math.floor(R() * a.length)];
function paintSea() {
  const p = new Px(104, 92), sky = ['#58b8ea', '#74c8ee', '#97d9f0', '#bfe8ee', '#ffe9c4', '#ffd9a4'], sea = ['#2b8fb4', '#35a3bd', '#4ab8c6', '#6fd0d0', '#a8e8da'];
  for (let y = 0; y < 92; y++) for (let x = 0; x < 104; x++) { const d = (x + y) & 1 ? .25 : -.25; let c; if (y < 50) c = sky[Math.max(0, Math.min(5, Math.round(y / 50 * 5.4 + d)))]; else if (y < 80 + Math.sin(x / 13) * 2) c = sea[Math.max(0, Math.min(4, Math.round((y - 50) / 30 * 4.4 + d)))]; else c = (x * 7 + y * 3) % 11 ? '#f5dfae' : '#e2c48c'; p.dot(x, y, c); }
  p.ball(78, 26, 8, 8, '#fff3b8', 1); for (const [x, y, s] of [[22, 18, 1], [50, 30, .7], [92, 40, .6]]) for (const [a, b, r] of [[-8, 1, 5], [0, -2, 7], [8, 1, 5], [3, 2, 6]]) p.ball(x + a * s, y + b * s, r * s, r * s * .7, '#ffffff', .8);
  p.ball(12, 50, 17, 6, '#5fae7a'); p.ball(26, 51, 10, 4, '#4f9f78'); p.rect(0, 51, 40, 3, '#2b8fb4'); return p.c;
}
function drawOceanWindow(g, p, t, boat) {
  g.save(); g.beginPath(); g.arc(218, 60, 50, Math.PI, 0); g.lineTo(268, 98); g.lineTo(168, 98); g.closePath(); g.clip(); g.drawImage(art.view, 156 + far(0), 8); const near = far(.35);
  for (let i = 0; i < 16; i++) { const y = 60 + i % 6 * 4.4, x = 168 + ((i * 37 + t * (3 + i % 3 * 2)) % 110) - 6; p.rect(x, y, 5 + i % 4 * 2, 1, i % 3 ? '#c4f2ea' : '#ffffff'); }
  if (boat > 0) {                       // the ferry sails in for rush hour
    const x = 282 - boat * 58 + far(.15), y = 62 + Math.sin(t * 1.6) * 1.2; p.poly([[x - 24, y], [x + 24, y], [x + 18, y + 10], [x - 18, y + 10]], '#d9525a'); p.rect(x - 24, y, 48, 2, '#fff4e4').rect(x - 14, y - 8, 26, 8, '#fff8ea').rect(x - 4, y - 18, 7, 10, '#f2b04a').rect(x - 4, y - 18, 7, 3, '#4a3a58');
    for (let i = 0; i < 4; i++) p.rect(x - 11 + i * 6, y - 5, 3, 3, '#4fb0d8'); for (let i = 0; i < 3; i++) { const a = (t * .5 + i / 3) % 1; g.globalAlpha = 1 - a; p.flat(x + a * 9, y - 20 - a * 12, 2 + a * 3, 2 + a * 2, '#ffffff'); } g.globalAlpha = 1; p.rect(x - 20, y + 10, 40, 1, '#ffffff');
  }
  const f = 86 + Math.sin(t * .9) * 2.5; for (let x = 166; x < 270; x += 2) p.rect(x, f + Math.sin((x - near) / 13) * 2, 2, 1, '#ffffff');
  for (let i = 0; i < 2; i++) { const x = 168 + (t * 7 + i * 60) % 120 - 10, y = 30 + i * 9 + Math.sin(t + i) * 3, w = Math.sin(t * 6 + i) > 0 ? 1 : -1; p.rect(x - 3, y - w, 3, 1, '#ffffff').rect(x, y, 1, 1, '#ffffff').rect(x + 1, y - w, 3, 1, '#ffffff'); }
  p.rect(216, 10, 4, 90, '#e6cfac').rect(216, 10, 1, 90, '#fffbe6').rect(166, 57, 104, 3, '#e6cfac').rect(166, 57, 104, 1, '#fffbe6'); g.restore();
}
function paintShellTable() {
  const p = new Px(56, 40);
  p.ball(28, 26, 13, 11, '#c78e62'); p.rect(15, 15, 26, 14, '#c78e62'); for (let i = 0; i < 6; i++) p.rect(16 + i * 4.4, 16, 1, 18, '#99694c'); p.rect(15, 20, 26, 2, '#5f8f98').rect(15, 30, 26, 2, '#4f7f88');
  p.flat(28, 14, 23, 9, '#c0625e'); p.flat(28, 12, 23, 8.5, '#ffc0ae'); for (let y = 4; y < 21; y++) for (let x = 5; x < 51; x++) { const nx = (x - 28) / 22, ny = (y - 12) / 7.8; if (nx * nx + ny * ny < 1) { const r = Math.sin(Math.atan2(y - 22, (x - 28) * .7) * 16); p.dot(x, y, r > .5 ? '#fff4e6' : r < -.6 ? '#f79d90' : '#ffc9b6'); } }
  shell(p, 12, 36, 7, '#fff0dc'); p.g.drawImage(icon('starfish'), 36, 24, 14, 14);
  p.rect(41, 7, 4, 5, '#e8fbff').rect(40, 11, 6, 2, '#7fc0c8'); return p.outline().c;
}
// Behind the glass while you pour and decorate
function oceanCounter(g2, w, h, time) {
  const p = new Px(g2); ['#74c8ee', '#97d9f0', '#bfe8ee', '#ffe9c4'].forEach((c, i) => p.rect(0, i * 17, w, 17, c)); ['#35a3bd', '#4ab8c6', '#6fd0d0'].forEach((c, i) => p.rect(0, 68 + i * 15, w, 15, c));
  p.ball(200, 30, 11, 11, '#fff3b8', 1); for (let i = 0; i < 12; i++) p.rect((i * 47 + time * 8) % (w + 20) - 20, 72 + i % 5 * 8, 14, 1, '#d8f8f0'); p.rect(0, 112, w, 38, '#ecd2a4').rect(0, 112, w, 3, '#fff6da'); for (let i = 0; i < 10; i++) p.rect(i * 37 % 200, 119 + i * 11 % 26, 50, 1, '#cba878'); shell(p, 26, 136, 14, '#ff9d92'); p.g.drawImage(icon('starfish'), 196, 120); return p;
}
