'use strict';
/* Cat Potion Café: café 5, a glass-walled café at the bottom of the deep sea, where the animals make their own light. */

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  glowkelp(p) { for (const [x, h, c] of [[5, 13, '#2fae9a'], [10, 17, '#3fe0b8'], [15, 12, '#2f9ab0']]) for (let i = 0; i < h; i++) { const X = x + Math.sin(i / 2.2 + x) * 2; p.flat(X, 18 - i, 1.7, 1.2, ramp(c)[i % 4 ? 2 : 3]); if (i % 4 === 2) p.ball(X + (i % 8 > 4 ? 2.4 : -2.4), 18 - i, 1.5, 1.5, '#c8ffe8', .8); } },
  bubbles(p) { for (const [x, y, r] of [[7, 12, 5.5], [14, 7, 4], [15, 15, 3], [8, 4, 2]]) { p.flat(x, y, r, r, '#4fb0e0'); p.flat(x + .5, y + .5, r - 1.3, r - 1.3, '#a8e8ff'); p.rect(x - r * .5, y - r * .5, 2, 2, '#ffffff'); } },
  inkberry(p) { for (const [x, y] of [[6, 13], [12, 15], [10, 9], [15, 10]]) { p.ball(x, y, 3.8, 3.8, '#5a4ad0', .2); p.rect(x - 1, y - 2, 1, 1, '#c8c0ff'); } for (let i = 0; i < 8; i++) p.dot(10 + i * .5, 7 - i * .7, '#3fae9a'); p.ball(14, 2, 2, 1.6, '#3fe0b8', .4); },
  anemone(p) { for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .3; for (let j = 0; j < 11; j++) p.flat(10 + Math.cos(a) * j, 13 + Math.sin(a) * j + Math.sin(j / 2 + i) * .5, 1.3, 1.2, ramp(i % 2 ? '#ff6fb8' : '#d85ad0')[j > 8 ? 4 : 2]); } p.ball(10, 16, 5.5, 3.4, '#a84a9a', .2); },
  plankton(p) { for (const [x, y, r, c] of [[6, 7, 3, '#8fffd0'], [14, 6, 2, '#8fd8ff'], [10, 13, 3.4, '#ffe88f'], [16, 14, 2.4, '#ff9ce0'], [4, 15, 2, '#c8a8ff']]) { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; p.dot(x + Math.cos(a) * (r + 1.6), y + Math.sin(a) * (r + 1.6), c); } p.ball(x, y, r, r, c, .7); } },
  seajelly(p) { for (const [x, y, c] of [[2, 9, '#6fe0ff'], [10, 11, '#ff9ce0'], [6, 2, '#b8a0ff']]) { p.rect(x, y, 8, 8, ramp(c)[2]).rect(x, y, 8, 2, ramp(c)[4]).rect(x, y, 1, 8, ramp(c)[3]).rect(x + 7, y + 1, 1, 7, ramp(c)[1]).rect(x + 2, y + 3, 2, 2, '#ffffff'); } },
  ventspice(p) { p.poly([[4, 18], [6, 9], [9, 5], [12, 9], [15, 18]], '#5a4a68'); p.poly([[4, 18], [6, 9], [9, 5], [8, 18]], '#8a7898'); p.flat(9.5, 6, 3, 1.6, '#ffb04a'); for (const [x, y] of [[10, 9], [8, 12], [12, 13], [9, 16]]) p.rect(x, y, 2, 2, '#ff7a3a').dot(x, y, '#ffe08a'); p.ball(10, 2.5, 2, 1.8, '#b8a8c8', .5); },
  seasalt(p) { for (const [x, y, s] of [[6, 13, 5], [14, 14, 4], [11, 7, 4]]) { p.poly([[x, y - s], [x + s, y - s * .3], [x, y + s * .4], [x - s, y - s * .3]], '#ffffff'); p.poly([[x - s, y - s * .3], [x, y + s * .4], [x, y + s], [x - s, y + s * .4]], '#c0e4f8'); p.poly([[x + s, y - s * .3], [x, y + s * .4], [x, y + s], [x + s, y + s * .4]], '#8fc0e8'); } },
  sunstone(p) { p.poly([[10, 1], [16, 7], [14, 17], [6, 17], [4, 7]], '#ffa83a'); p.poly([[10, 1], [4, 7], [9, 8]], '#ffe49a'); p.poly([[4, 7], [9, 8], [6, 17]], '#ffca5a'); p.poly([[10, 1], [16, 7], [9, 8]], '#fff4c8'); p.poly([[16, 7], [14, 17], [11, 9]], '#d9762a'); },
  tinyjelly(p) { p.ball(10, 7, 7, 5.6, '#ff9ce8', .5); p.rect(3, 8, 14, 1, '#ffd8f8'); for (let i = 0; i < 5; i++) for (let j = 0; j < 9 - i % 2 * 3; j++) p.dot(5 + i * 2.6 + Math.sin(j / 1.8 + i) * 1.2, 10 + j, j % 3 ? '#ffb8f0' : '#ffffff'); p.rect(6, 4, 3, 1, '#ffffff'); },
});
Object.assign(MORE_NAMES, { glowkelp: 'glowing kelp', bubbles: 'sea bubbles', inkberry: 'ink berries', anemone: 'pink sea petals', plankton: 'sparkle plankton', seajelly: 'sea jelly cubes', ventspice: 'warm vent spice', seasalt: 'sea salt', sunstone: 'sunstone sugar', tinyjelly: 'a candy jellyfish', flask: 'round glass flask' });

/* ───────── The view: dark water, living lights and gentle giants ───────── */
function paintDeep() {
  const w = 480, H = 130, sky = new Px(w, H), mid = new Px(w, H), near = new Px(w, H), R = seeded(88);
  fade(sky, 0, 0, w, H, ['#123a6b', '#0f2f60', '#0c2452', '#0a1c44', '#081638']); for (let i = 0; i < 5; i++) { sky.g.globalAlpha = .07; sky.poly([[130 + i * 50, 0], [150 + i * 50, 0], [110 + i * 60, 110], [60 + i * 60, 110]], '#8fd8ff'); } sky.g.globalAlpha = 1;
  for (let i = 0; i < 120; i++) sky.dot(R() * w, R() * H, R() > .5 ? '#2f6a9a' : '#3f8aa8');
  for (let x = 0; x < w; x++) { const y = 92 - Math.abs(Math.sin(x / 47)) * 26 - Math.sin(x / 11) * 3; mid.rect(x, y, 1, H - y, '#12284f').rect(x, y, 1, 1, '#24487a'); } for (const [x, h] of [[70, 44], [250, 34], [262, 50], [410, 42]]) { mid.poly([[x - 11, 104], [x + 11, 104], [x + 4, 104 - h], [x - 4, 104 - h]], '#1a2d55'); mid.poly([[x - 11, 104], [x - 6, 104], [x - 2, 104 - h], [x - 4, 104 - h]], '#2f4f80'); mid.rect(x - 4, 104 - h, 9, 2, '#ff8a4a').rect(x - 2, 104 - h, 5, 1, '#ffe08a'); }
  for (let x = 0; x < w; x++) { const y = 112 - Math.sin(x / 40 + 1) * 5 - Math.sin(x / 9); near.rect(x, y, 1, H - y, '#0c1c3c').rect(x, y, 1, 2, '#2a5078'); }
  // glowing corals, tube worms and sponges
  for (let i = 0; i < 44; i++) { const x = R() * w, y = 112 - Math.sin(x / 40 + 1) * 5, c = ['#ff6fc8', '#4fe8d0', '#8f7aff', '#ffb04a', '#5fb8ff'][i % 5], q = ramp(c); if (i % 3 === 0) for (const d of [-1, -.4, .3, .9]) for (let j = 0; j < 12; j++) near.rect(x + d * j + Math.sin(j) * .5, y - j, 2, 1, q[j > 9 ? 4 : 1 + (j >> 2) % 2]); else if (i % 3 === 1) for (const d of [-4, 0, 4]) { const h = 7 + R() * 10; near.rect(x + d, y - h, 3, h, '#d8d0e8').rect(x + d + 2, y - h, 1, h, '#8a88b0'); near.ball(x + d + 1.5, y - h - 1, 2.6, 3, c, .4); } else { near.ball(x, y - 2, 7, 6, c, -.3); for (let j = 0; j < 6; j++) near.dot(x - 4 + R() * 8, y - 6 + R() * 6, q[4]); } }
  return { sky: sky.c, mid: mid.c, near: near.c, whale: paintWhale(), squid: paintSquid() };
}
function paintWhale() {
  const p = new Px(230, 90), c = '#3f6a9f'; p.ball(92, 44, 84, 27, c, -.1); p.poly([[150, 28], [204, 38], [204, 46], [150, 60]], ramp(c)[2]); p.poly([[196, 40], [226, 18], [220, 40], [228, 62], [198, 46]], ramp(c)[1]); p.poly([[196, 41], [226, 18], [216, 40]], ramp(c)[2]);
  p.atop(() => { for (let i = 0; i < 9; i++) for (let x = 14; x < 100 - i * 4; x++) p.dot(x, 50 + i * 2.6 + Math.sin(x / 34) * 4, i % 2 ? '#a8c8e0' : '#7fa8cc'); p.flat(70, 70, 60, 9, '#8fb4d4'); }); p.poly([[88, 60], [126, 82], [118, 84], [76, 66]], ramp(c)[1]); p.poly([[88, 60], [126, 82], [124, 78], [94, 58]], ramp(c)[3]);
  p.flat(32, 45, 2.6, 2.2, '#0c1838'); p.dot(31, 44, '#ffffff'); for (let x = 9; x < 30; x++) p.dot(x, 50 + Math.sin(x / 8) * 2, '#1f3f6a'); const R = seeded(5); for (let i = 0; i < 46; i++) { const x = 30 + i * 3.6, y = 28 + Math.sin(i / 7) * 5 + R() * 9; p.rect(x, y, i % 3 ? 1 : 2, 1, i % 4 ? '#7ff0e0' : '#d8fff4'); } p.poly([[128, 22], [140, 14], [146, 25]], ramp(c)[2]); return p.c;
}
function paintSquid() { const p = new Px(120, 50), c = '#d86a9a'; p.poly([[0, 25], [16, 10], [22, 25], [16, 40]], ramp(c)[1]); p.ball(34, 25, 26, 11, c, .1); p.ball(62, 25, 9, 8, c, .2); p.flat(63, 25, 4.4, 4.4, '#fff4c8'); p.flat(64, 25, 2.4, 3, '#1c1236'); for (let i = 0; i < 14; i++) p.dot(14 + i * 3, 20 + Math.sin(i) * 5, '#ffd8f0'); return p.c; }
// A jellyfish made of soft light
function jellyfish(g, p, x, y, s, c, t) {
  const q = Math.sin(t * 1.7 + x * .1) * 1.2, r = ramp(c); glow(g, x, y, s * 3, c, .3); g.globalAlpha = .8; for (let i = -3; i <= 3; i++) for (let j = 0; j < s * (2.2 - Math.abs(i) * .15); j += 1) p.dot(x + i * s * .26 + Math.sin(j / 3 + t * 1.6 + i) * (1 + j * .08), y + j, j % 4 ? r[2] : r[4]);
  p.flat(x, y, s + q, s * .8, r[2]); g.clearRect(0, 0, 0, 0); p.flat(x, y - s * .15, s * .7 + q, s * .5, r[3]); p.rect(x - s - q + 1, y + s * .4, s * 2 + q * 2 - 2, 1, r[4]); p.rect(x - s * .4, y - s * .5, 2, 1, '#ffffff'); g.globalAlpha = 1;
}
function drawDeep(g, p, t, sub) {
  const X = 90; g.save(); g.beginPath(); g.rect(94, 6, 400, 114); g.clip(); g.drawImage(art.sky, X - 30 + far(0), 0);
  // once in a while somebody enormous drifts by, very slowly
  const w = (t + 14) % 110, wx = 520 - w * 13; if (w < 60) { g.globalAlpha = .9; g.drawImage(art.whale, Math.round(wx + far(.08)), Math.round(4 + Math.sin(t * .35) * 5)); g.globalAlpha = 1; for (let i = 0; i < 5; i++) glow(g, wx + 40 + i * 32 + far(.08), 38 + Math.sin(t * .35) * 5, 26, '#4fe0e0', .13); }
  g.drawImage(art.mid, X - 30 + far(.14), 0); for (const [x, h] of [[70, 44], [250, 34], [262, 50], [410, 42]]) { const V = X - 30 + x + far(.14); glow(g, V, 104 - h, 22, '#ff8a4a', .3); for (let i = 0; i < 6; i++) { const a = (t * .16 + i / 6) % 1; g.globalAlpha = (1 - a) * .3; p.flat(V + Math.sin(a * 5 + i) * 4, 102 - h - a * 38, 2 + a * 6, 2 + a * 4, '#8a90b8'); } g.globalAlpha = 1; }
  const s = (t + 40) % 90, sx = 70 + s * 17; if (s < 30) { const k = Math.sin(t * 2.4); for (let i = 0; i < 8; i++) for (let j = 0; j < 40 - i % 3 * 8; j++) p.dot(sx - 6 - j + far(.2), 73 + (i - 3.5) * 1.3 + Math.sin(j / 6 + t * 2 + i) * (j * .1), j % 5 ? '#d86a9a' : '#ffc8e0'); g.save(); g.translate(Math.round(sx + 60 + far(.2)), 48); g.scale(-1, 1); g.drawImage(art.squid, 0, Math.round(k)); g.restore(); }
  for (const [i, x, y, r, c] of [[0, 142, 40, 9, '#ff8fe0'], [1, 216, 72, 7, '#6fd8ff'], [2, 372, 34, 11, '#a890ff'], [3, 440, 70, 8, '#5ff0c8'], [4, 284, 26, 6, '#ffb86f']]) jellyfish(g, p, x + Math.sin(t * .13 + i) * 18 + far(.12 + i * .05), y + Math.sin(t * .4 + i * 2) * 8, r, c, t);
  // little lantern fish swim in groups
  for (let i = 0; i < 12; i++) { const x = 96 + (i * 9 + (i % 4) * 21 + t * 13) % 430 + far(.25), y = 84 + Math.sin(i * 1.7) * 10 + Math.sin(t + i) * 2; p.rect(x, y, 5, 2, '#5f8fc8').rect(x - 2, y - 1, 2, 4, '#3f6aa0').dot(x + 1, y + 1, '#c8fff0').dot(x + 3, y + 1, '#c8fff0'); }
  if (sub > 0) { const x = 520 - sub * 150 + far(.25), y = 52 + Math.sin(t * 1.4) * 2; glow(g, x - 38, y + 2, 44, '#fff0a0', .4); p.rect(x - 4, y - 16, 14, 10, '#d99a2a').rect(x + 2, y - 23, 2, 8, '#8a5a2a').rect(x - 4, y - 24, 8, 3, '#d99a2a'); p.ball(x, y, 28, 12, '#ffc83f', .3); p.rect(x + 26, y - 7, 4, 14, '#b8722a'); for (const d of [-14, 0, 14]) { p.flat(x + d, y, 5, 5, '#8a5a2a'); p.flat(x + d, y, 3.6, 3.6, '#bff4ff'); } }
  g.drawImage(art.near, X - 30 + far(.32), 0); for (let i = 0; i < 22; i++) { const a = (t * .12 + i * .37) % 1; g.globalAlpha = Math.sin(a * Math.PI); p.rect(98 + (i * 71) % 390 + Math.sin(t * .6 + i) * 6 + far(.42), 116 - a * 104, i % 4 ? 1 : 2, i % 4 ? 1 : 2, ['#8fffe0', '#8fd0ff', '#ffb8f0'][i % 3]); } g.globalAlpha = 1; g.restore();
}

/* ───────── The room ───────── */
function rock(p, x, y, rx, ry, c = '#4a5a80') { p.ball(x, y, rx, ry, c, -.2); p.atop(() => {}); for (let i = 0; i < rx * ry * .1; i++) { const a = i * 2.4, d = Math.sqrt((i * .618) % 1); p.rect(x + Math.cos(a) * rx * d * .85, y + Math.sin(a) * ry * d * .85, 2, 1, i % 2 ? '#6f82a8' : '#33406a'); } }
function paintDome() {
  const W = 600, p = new Px(W, 270), R = seeded(52), wall = 114;
  // curved metal walls with rivets
  for (let y = 0; y < wall; y++) for (let x = 0; x < W; x++) p.dot(x, y, ramp('#3f6a80')[y % 28 < 1 ? 0 : y % 28 < 2 ? 3 : (x * 7 + y * 13) % 41 === 0 ? 1 : 2]); for (let x = 6; x < W; x += 14) for (const y of [4, 32, 60, 88]) p.rect(x, y, 2, 2, '#8fc0c8').dot(x + 1, y + 1, '#24405a');
  // tiled floor with glowing mosaic
  for (let y = wall, r = 0; y < 270; y += 13, r++) for (let x = -(r % 2) * 13; x < W; x += 26) { const q = ramp(mix('#33557a', R() > .5 ? '#2a4468' : '#3f6a88', Math.round(R() * 8) / 10)); p.rect(x, y, 25, 12, q[2]).rect(x, y, 25, 1, q[3]).rect(x, y + 11, 25, 1, q[1]).rect(x + 25, y, 1, 13, '#1a2a4a').rect(x, y + 12, 26, 1, '#1a2a4a'); if (R() > .85) p.rect(x + 8 + R() * 8, y + 5, 2, 2, ['#5fe0d0', '#8fa8ff', '#ff9cd8'][Math.floor(R() * 3)]); }
  for (let i = 0; i < 190; i++) { const a = i * .165, d = i * .42; p.rect(296 + Math.cos(a) * d * 1.35, 206 + Math.sin(a) * d * .52, 5, 3, ['#4fe0d0', '#5fa8ff', '#a890ff', '#ff9cd8'][(i >> 3) % 4]).rect(296 + Math.cos(a) * d * 1.35, 206 + Math.sin(a) * d * .52, 5, 1, '#d8fff8'); }
  // the giant window: one wide arch of glass with brass ribs
  const arch = (l, r, top, bottom, c) => { for (let y = top; y < bottom; y++) { const k = Math.min(1, (y - top) / 44), e = (1 - Math.sqrt(1 - (1 - k) ** 2)) * 70; p.rect(l + e, y, r - l - e * 2, 1, c); } };
  arch(92, 494, 5, 118, '#5a3a2a'); arch(94, 492, 6, 116, '#d99a4a'); arch(97, 489, 8, 114, '#8a5a34'); hole(p, () => arch(100, 486, 11, 112, '#000000'));
  for (const [x, l] of [[182, -10], [404, 10]]) for (let y = 11; y < 112; y++) { const X = x - l * Math.cos(y / 112 * 1.4); p.rect(X, y, 5, 1, '#c98a3f').rect(X, y, 1, 1, '#ffd98a').rect(X + 4, y, 1, 1, '#7a4a2a'); } for (let i = 0; i < 26; i++) { const x = 106 + i * 15; p.rect(x, 114, 2, 2, '#ffe0a0'); }
  p.rect(92, 112, 402, 7, '#c98a3f').rect(92, 112, 402, 1, '#ffd98a').rect(92, 118, 402, 2, '#5a3a2a');
  // the cauldron sits on a warm sea vent, in front of the glass
  rock(p, 298, 122, 46, 12); p.poly([[256, 122], [264, 70], [274, 70], [278, 122]], '#4a5a80'); p.poly([[318, 122], [322, 70], [332, 70], [340, 122]], '#3a486e'); p.rect(265, 70, 2, 50, '#8a9cc0').rect(323, 70, 2, 50, '#6f82a8'); p.ball(268, 68, 6, 4, '#ff8fd0', .3); p.ball(328, 68, 6, 4, '#4fe0d0', .3); p.rect(275, 100, 46, 21, '#1a1a38');
  // jars in a wall of round nooks
  p.rect(6, 6, 82, 112, '#24405a').rect(6, 6, 82, 2, '#5f98a8'); for (const y of [42, 75, 108]) { for (const x of [27, 67]) { p.flat(x, y - 14, 19, 16, '#8a5a34'); p.flat(x, y - 14, 18, 15, '#d99a4a'); p.flat(x, y - 13, 16, 14, '#152a48'); } p.rect(8, y, 78, 3, '#c98a3f').rect(8, y, 78, 1, '#ffd98a'); }
  // counter made of a huge shell
  shelfBoard(p, 508, 594, 60, '#c98a3f'); [['flask', 522, 17], ['shell', 546, 15], ['tall', 566, 17], ['bottle', 584, 17]].forEach(([k, x, h], i) => drawCup(p.g, k, x, 60, h, i % 2 ? 0 : .6, i ? '#a890ff' : '#4fe0d0', [], 0, .8)); counterBox(p, 502, 600, '#ffc8d8', '#4a7a98', 14); for (let i = 0; i < 7; i++) shell(p, 512 + i * 13, 122, 6, i % 2 ? '#ff9cc8' : '#ffe0ea');
  p.g.drawImage(icon('pearl'), 508, 70); p.g.drawImage(icon('tinyjelly'), 530, 69); p.g.drawImage(icon('starfish'), 555, 70); p.g.drawImage(icon('stardust'), 577, 71);
  // pipes, a round gauge and a door hatch
  p.rect(494, 0, 6, 118, '#b8763a').rect(494, 0, 2, 118, '#ffc878').rect(499, 0, 1, 118, '#6b4028'); for (const y of [20, 56, 98]) p.rect(492, y, 10, 5, '#d99a4a').rect(492, y, 10, 1, '#ffe0a0'); p.rect(502, 14, 98, 5, '#b8763a').rect(502, 14, 98, 1, '#ffc878'); p.ball(550, 24, 9, 9, '#d99a4a', .4); p.flat(550, 24, 6.4, 6.4, '#eafcff'); p.rect(550, 20, 1, 5, '#e0485a');
  p.rect(262, 256, 72, 14, '#8a5a34').rect(264, 258, 68, 12, '#c98a3f').rect(264, 258, 68, 1, '#ffd98a'); for (let i = 0; i < 6; i++) p.rect(268 + i * 11, 262, 7, 8, '#6b4028');
  // corals, a treasure chest and an old diving helmet
  for (const [x, y, c] of [[14, 150, '#ff6fc8'], [586, 160, '#4fe0d0'], [16, 262, '#8f7aff'], [582, 262, '#ff9a5a'], [150, 268, '#4fe0d0']]) for (const d of [-1, -.5, 0, .5, 1]) for (let j = 0; j < 18; j++) p.rect(x + d * j * .8 + Math.sin(j / 2 + d) * 1, y - j, 3, 1, ramp(c)[j > 14 ? 4 : 1 + (j >> 2) % 3]);
  p.rect(40, 250, 32, 17, '#8a5540').rect(40, 250, 32, 1, '#c98a5a').rect(40, 240, 32, 9, '#a8684a').rect(40, 240, 32, 1, '#e0a878').rect(39, 248, 34, 3, '#ffd05a').rect(53, 247, 6, 7, '#ffe69a').rect(55, 250, 2, 3, '#5a3a2a'); for (let i = 0; i < 6; i++) p.ball(43 + i * 5, 248, 2.4, 2, i % 2 ? '#fff0f8' : '#ffd05a', .5);
  p.ball(552, 252, 13, 13, '#d99a3a', .3); p.flat(552, 252, 8, 7.4, '#8a5a2a'); p.flat(552, 252, 6.6, 6, '#8fe8f8'); p.rect(548, 248, 3, 2, '#ffffff'); p.rect(541, 263, 23, 5, '#b8763a').rect(541, 263, 23, 1, '#ffd98a');
  here.jars.filter(j => !j.at).forEach(j => paintJar(p, j, '#d99a4a')); return p.c;
}
function paintIsland() {                  // a coral rock with three jars on top
  const p = new Px(116, 62), [a, b, c] = here.jars.filter(j => j.at); rock(p, 58, 48, 56, 13); p.rect(6, 34, 104, 12, '#4a5a80').rect(6, 34, 104, 1, '#8fa8d0'); p.flat(58, 34, 54, 5, '#6f88b0'); p.flat(58, 33, 51, 3.6, '#8fa8d0'); for (let i = 0; i < 9; i++) p.ball(8 + i * 12, 53 + i % 2 * 3, 4, 3, ['#ff6fc8', '#4fe0d0', '#8f7aff'][i % 3], .3);
  [a, b, c].forEach((j, i) => paintJar(p, { k: j.k, x: 22 + i * 36, y: 35 }, '#d99a4a')); return p.outline().c;
}
function paintClamTable() {
  const p = new Px(56, 40); p.ball(28, 32, 11, 7, '#5a6a98', .1); for (let i = 0; i < 5; i++) p.rect(20 + i * 4, 26, 1, 11, '#8fa8d0'); p.flat(28, 23, 25, 6.4, '#a85a90'); p.flat(28, 21, 25, 6.2, '#ffb0d8'); for (let y = 14; y < 28; y++) for (let x = 3; x < 54; x++) { const nx = (x - 28) / 24, ny = (y - 21) / 5.6; if (nx * nx + ny * ny < 1) p.dot(x, y, Math.sin(Math.atan2(y - 30, (x - 28) * .5) * 17) > .3 ? '#ffe4f2' : '#ff9ccc'); }
  p.rect(40, 14, 6, 7, '#d8f8ff').rect(39, 20, 8, 2, '#c98a3f'); return p.outline().c;
}
function paintReefFront() {               // dark seaweed and coral close to the camera
  const p = new Px(680, 270), R = seeded(17); for (let i = 0; i < 26; i++) { const x = i < 13 ? R() * 66 : 680 - R() * 66, h = 14 + R() * 34, c = R() > .5 ? '#123050' : '#1a4060'; for (let j = 0; j < h; j++) p.rect(x + Math.sin(j / 7 + i) * 3, 270 - j, 4 - j / h * 2.6, 1, c); if (R() > .4) p.ball(x + Math.sin(h / 7 + i) * 3, 270 - h, 2, 2, ['#4fe0d0', '#ff8fd8', '#8fa8ff'][i % 3], .6); } return p.c;
}
function deepBar(g2, w, h, t) {
  const p = new Px(g2); ['#123a6b', '#0f2f60', '#0c2452', '#0a1c44'].forEach((c, i) => p.rect(0, i * 28, w, 29, c)); jellyfish(g2, p, 44, 40 + Math.sin(t) * 4, 13, '#ff8fe0', t); jellyfish(g2, p, 200, 34 + Math.sin(t + 2) * 4, 10, '#6fd8ff', t); for (let i = 0; i < 18; i++) p.rect((i * 53) % w, 112 - (t * 9 + i * 17) % 112, 1 + (i & 1), 1 + (i & 1), '#8fffe0');
  p.rect(0, 112, w, 38, '#d880b0').rect(0, 112, w, 3, '#ffe0ee'); for (let i = 0; i < w; i += 14) p.rect(i, 117, 2, 33, '#b85f94'); shell(p, 24, 142, 12, '#ffe0ea'); return p;
}

/* ───────── Who comes by ───────── */
const DEEP_CLOTHES = [
  () => ({ wear: { k: 'diver', c: any('#4a7a98', '#8a6a5a', '#5a6a88') }, hat: 'helmet' }), () => ({ wear: { k: 'diver', c: any('#3f8a90', '#a85a5a') }, hat: any('goggles', 'helmet'), hatColor: '#ffb04a' }),
  () => ({ wear: { k: 'flight', c: any('#ff9a3a', '#3f6fa8'), d: '#4fe0d0' }, hat: any('headlamp', 'cap', 'goggles'), hatColor: any('#e8a03a', '#3f5a90') }), () => ({ wear: { k: 'coat', c: '#ffcf3f', e: '#fff8e0' }, hat: any('watch', 'none'), hatColor: '#3f5a90' }),
  () => ({ wear: { k: 'sweater', c: any('#3f6a98', '#e8e0d0'), d: any('#ffffff', '#5f98c8') }, hat: any('watch', 'watch', 'none'), hatColor: any('#c8484f', '#2f4a78') }), () => ({ wear: { k: 'stripes', c: '#f4f8ff', d: '#3f7ab8' }, hat: any('goggles', 'cap'), hatColor: '#4fc0c0' }),
];
const jellyBlob = blender('jelly', (p, o) => {
  const w = o.bob, c = '#5fe0e8'; for (let i = -3; i <= 3; i++) for (let j = 0; j < 9 - Math.abs(i); j++) p.rect(o.x + i * 5 + Math.sin(j / 2 + o.step + i) * 1.4, 54 + j, 3, 1, j % 3 ? '#4fb8d8' : '#c8fff8'); p.ball(o.x, 40 + w, 18 + w, 18 - w, c, .5); p.flat(o.x, 54, 18, 4, '#3fa8c8'); p.flat(o.x + 2, 42 + w, 13, 11, '#8ff4ee'); p.flat(o.x + 3, 45 + w, 8, 7, '#c4fff4'); for (const [x, y, r, k] of [[-10, 34, 2.4, '#ff9ce0'], [10, 33, 2, '#ffe88f'], [-12, 46, 1.6, '#ffe88f'], [12, 47, 2.2, '#ff9ce0'], [0, 29, 1.6, '#ff9ce0']]) p.ball(o.x + x, y + w, r, r, k, .6); p.rect(o.x - 11, 28 + w, 5, 2, '#ffffff').rect(o.x - 13, 30 + w, 2, 3, '#ffffff');
  if (!o.back) { const X = o.x + o.side; for (const s of [-1, 1]) if (o.blink || o.happy) p.rect(X + s * 6 - 2, 40 + w, 5, 1, '#1f3a6a'); else { p.flat(X + s * 6, 40 + w, 2.6, 3.4, '#1f3a6a'); p.rect(X + s * 6 - 1, 37 + w, 2, 2, '#ffffff'); } p.rect(X - 2, 45 + w, 2, 1, '#1f3a6a').rect(X, 46 + w, 1, 1, '#1f3a6a').rect(X + 1, 45 + w, 2, 1, '#1f3a6a'); penWhiskers(p, X, 44 + w, 9, '#1f3a6a'); }
  clipEars(p, o.x, 24 + w, 12, '#ff8a5a');
}, ['Bloop. Er, meow!', 'Purrble, purrble!', 'So... furry today!'], 'glorp');

MORE_CAFES[5] = {
  name: 'Deep sea café', blurb: 'A glass dome where the sea glows', W: 600, start: 340,
  jars: [['glowkelp', 27, 42], ['bubbles', 67, 42], ['anemone', 27, 75], ['seajelly', 67, 75], ['seasalt', 27, 108], ['plankton', 67, 108], ['inkberry', 412, 171], ['ventspice', 448, 171], ['sunstone', 484, 171]].map(([k, x, y], i) => i < 6 ? { k, x, y } : { k, x, y, depth: 192, at: { x, y: 200, face: 'back' } }),
  tables: [[72, 200], [186, 250], [296, 206], [396, 256], [544, 226]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [544],
  cauldron: 298, station: 150, counter: { x: 552, l: 502, r: 600 }, homes: { taker: { x: 226, y: 150 }, gather: { x: 104, y: 146 }, mixer: { x: 178, y: 138 }, server: { x: 512, y: 146 }, finisher: { x: 580, y: 140 } },
  blocks: [[254, 114, 88, 16], [502, 114, 98, 15], [394, 178, 108, 14]], furniture: [{ y: 192, x: 390, top: 136, art: 'island' }], door: { x: 298, y: 284 }, lanterns: [[182, 8], [410, 8]], windowLight: [[170, 60, 100], [300, 50, 110], [430, 60, 100]],
  plants: [[14, 146, 30, '#ff6fc8'], [586, 154, 30], [16, 254, 34, '#8f7aff'], [582, 254, 34, '#ff9a5a'], [448, 170, 60, '#5f9ae0'], [150, 262, 26], [47, 60, 70, '#5a90b0']],
  recipes: [
    { id: 'glowfizz', name: 'Glow Fizz', items: ['glowkelp', 'bubbles', 'seasalt'], cup: 'flask', top: 'stardust', color: '#4ff0c8', from: 0 },
    { id: 'jellyjig', name: 'Jelly Jiggle', items: ['seajelly', 'anemone', 'bubbles'], cup: 'shell', top: 'tinyjelly', color: '#ff8fe0', from: 2 },
    { id: 'whalesong', name: 'Whale Song', items: ['inkberry', 'plankton', 'seasalt'], cup: 'bottle', top: 'pearl', color: '#5f7aff', from: 5 },
    { id: 'ventcocoa', name: 'Warm Vent Cocoa', items: ['ventspice', 'ventspice', 'sunstone', 'seasalt', 'seajelly'], cup: 'flask', top: 'starfish', color: '#e8824a', from: 9 },
    { id: 'lanternlemon', name: 'Lantern Fish Light', items: ['sunstone', 'sunstone', 'plankton', 'bubbles', 'glowkelp'], cup: 'tall', top: 'stardust', color: '#ffe05a', ice: 2, from: 13 },
    { id: 'midnightreef', name: 'Midnight Reef', items: ['inkberry', 'inkberry', 'anemone', 'anemone', 'glowkelp', 'ventspice', 'seajelly'], cup: 'shell', top: 'tinyjelly', color: '#9a6af0', from: 18 },
    { id: 'abyss', name: 'Heart of the Deep', items: ['glowkelp', 'bubbles', 'inkberry', 'anemone', 'plankton', 'seajelly', 'ventspice', 'seasalt', 'sunstone'], cup: 'flask', top: 'pearl', color: '#3fd0ff', ice: 2, from: 23 },
  ],
  cups: ['flask', 'shell', 'bottle', 'tall'], tops: ['pearl', 'tinyjelly', 'starfish', 'stardust'], guests: [cats(DEEP_CLOTHES, 5, ['Purrr...', 'Mew! A whale?', 'So glowy!', 'Fish friends!']), jellyBlob],
  paint: () => ({ room: paintDome(), table: paintClamTable(), cauldron: paintCauldron('#3f5a90'), island: paintIsland(), front: paintReefFront(), ...paintDeep() }), view: drawDeep, bar: deepBar, fire: 'coals', brew: '#4ff0d8',
  drawCandle(p, x, y, t) { p.ball(x, y - 2, 3, 3, Math.sin(t * 2 + x) > 0 ? '#9ff8ff' : '#7fe8f8', .7); },
  drawLamp(p, x, y, s) { p.rect(x, 6, 1, y, '#5a3a2a'); p.ball(x + s, y + 11, 7, 7, '#8ff4e8', 1); p.rect(x + s - 6, y + 3, 12, 3, '#c98a3f').rect(x + s - 6, y + 3, 12, 1, '#ffd98a').rect(x + s - 1, y + 4, 1, 14, '#c98a3f').rect(x + s - 7, y + 11, 14, 1, '#c98a3f'); },
  air(g, p, t) { for (let i = 0; i < 9; i++) { const a = (t * .07 + i * .39) % 1; g.globalAlpha = Math.sin(a * Math.PI) * .7; const x = 30 + (i * 71) % 540 + Math.sin(t + i) * 4, y = 250 - a * 130, r = 2 + i % 3; p.flat(x, y, r, r, '#5fa8d8'); p.flat(x + .5, y + .5, r - 1, r - 1, '#2f5a88'); p.rect(x - 1, y - r + 1, 1, 1, '#ffffff'); } g.globalAlpha = 1; },
  ambient: '#7f94cc', warm: .9, sky: '#7fb0e8', floor: '#4f78b0', fireLight: '#e88a5a', lampLight: '#6ff0e0', lampPool: '#5fb8b0', candleLight: '#7ff0ff', candlePool: '#4f98b0', lampGlow: .34, fly: '#6fffe0',
  rush: { come: 'Rush hour! A submarine is here.', go: 'The submarine is leaving. Phew, great work!', fx: 'horn' },
  sound: { chords: [[36, 55, 62, 67], [41, 57, 60, 67], [33, 52, 60, 67], [38, 53, 60, 65]], scale: [67, 69, 72, 74, 76, 79, 81], step: .5, every: 12, pad: true, lead: ['sine', 2, .035], busy: [.34, .08], wind: .06,
    nature(S, A, t, b) { if (b % 24 === 6) { S.tone('nature', 150, t, 2.4, .05, 'sine', 260, true); S.tone('nature', 250, t + 2.2, 2, .045, 'sine', 120, true); } if (Math.random() < .3) for (let i = 0; i < 4; i++) S.tone('nature', 300 + i * 90 + Math.random() * 90, t + i * .08, .07, .02, 'sine', 700 + i * 90); } },
};
