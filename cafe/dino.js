'use strict';
/* Cat Potion Café: café 18, a time machine lab parked in a cave in the dinosaur jungle. */

/* ───────── Ingredients, toppings and cups. Everything here starts with dn_ so it never clashes with another café ───────── */
Object.assign(ICONS, {
  // a jar-sized lump of golden honey with a tiny flower inside, like amber
  dn_amber(p) { p.poly([[3, 12], [5, 5], [11, 2], [17, 6], [18, 13], [13, 18], [6, 18]], '#f5a02c'); p.poly([[3, 12], [5, 5], [11, 2], [10, 8], [6, 12]], '#ffd36a'); p.poly([[18, 13], [13, 18], [6, 18], [12, 13]], '#c8701e'); petals(p, 11, 10.5, 5, 2.4, 1.5, '#fff4d8', '#ff9ab0'); p.rect(6, 6, 2, 1, '#fff8e0').rect(5, 7, 1, 3, '#fff8e0'); },
  dn_mint(p) { for (let i = 0; i < 16; i++) p.rect(9 + Math.sin(i / 6) * 1.4, 19 - i, 2, 1, '#3f8a5a'); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) leafShape(p, 10, 16 - i * 2.8, s * (.95 - i * .15), -.35, i % 2 ? '#6fd89a' : '#4fbf7e'); p.ball(11, 3, 2.4, 2.4, '#8ff0b4', .4); p.dot(11, 3, '#3f8a5a'); },
  dn_lava(p) { leafShape(p, 10, 5, -.8, -.2, '#4f9a4a'); leafShape(p, 10, 5, .8, -.3, '#6fb85a'); for (const [x, y] of [[6, 9], [14, 9], [10, 11], [6, 15], [14, 15], [10, 17]]) { p.ball(x, y, 3.4, 3.2, '#f0482e', .3); p.rect(x - 1, y - 1, 2, 1, '#ffb04a').dot(x, y, '#ffe08a'); } },
  dn_egg(p) { for (const [x, y, c, d] of [[6, 12, '#8a5438', '#ffe0b0'], [14, 13, '#f7e6cc', '#8a5438'], [10, 7, '#6fc0b0', '#fff4d8']]) { p.ball(x, y, 4.4, 5.6, c, .3); for (const [a, b] of [[-2, 1], [1, -2], [2, 2], [-1, 3]]) p.dot(x + a, y + b, d).dot(x + a, y + b - 1, d); } },
  dn_mango(p) { p.ball(10, 11.5, 7.4, 6.8, '#ffa52e', .3); p.ball(13, 13, 4.6, 4.6, '#ff6f4a', .1); p.ball(7, 9, 3.4, 3, '#ffd45a', .5); p.rect(12, 3, 1, 3, '#7a5a3a'); leafShape(p, 12, 4, -.9, -.1, '#5fae52'); p.rect(5, 8, 1, 3, '#fff4c0'); },
  dn_ginkgo(p) { const f = (x, y, s, c) => { const q = ramp(c), T = [[0, 0], [-1, -.35], [-.86, -.8], [-.4, -1], [0, -.72], [.4, -1], [.86, -.8], [1, -.35]]; p.poly(T.map(([a, b]) => [x + a * s, y + b * s * 1.15]), q[2]); p.poly([[x, y], [x - s, y - s * .4], [x - s * .86, y - s * .92], [x - s * .4, y - s * 1.15]], q[3]); for (const a of [-.62, -.3, .3, .62]) for (let i = 3; i < s; i++) p.dot(x + a * i, y - i * .95, q[1]); for (let i = 0; i < 5; i++) p.rect(x + i * .3, y + i, 1, 1, '#8a7a3a'); }; f(13.5, 10, 5.6, '#a8c84a'); f(7.5, 15, 7.4, '#ffd23a'); },
  dn_swirl(p) { dn_ammonite(p, 9.5, 10.5, 8.4, '#c87f42'); p.rect(12, 16, 6, 3, '#c87f42').rect(12, 16, 6, 1, '#f0b878'); },
  dn_crystal(p) { for (const [x, y, w, h, c] of [[5, 18, 3, 10, '#7fa8ff'], [15, 18, 3, 11, '#b48aff'], [10, 19, 4, 17, '#6fe8f0']]) { p.poly([[x - w, y], [x - w, y - h * .66], [x, y - h], [x + w, y - h * .66], [x + w, y]], c); p.poly([[x - w, y], [x - w, y - h * .66], [x, y - h], [x - w * .2, y]], mix(c, '#ffffff', .6)); p.poly([[x + w * .4, y], [x + w * .4, y - h * .6], [x + w, y - h * .66], [x + w, y]], mix(c, '#3a2a7a', .3)); } p.rect(8, 7, 1, 3, '#ffffff'); },
  // toppings
  dn_biscuit(p) { for (const [x, y] of [[4, 13], [7, 16], [13, 4], [16, 7]]) p.ball(x, y, 3.4, 3.4, '#f4d29a', .3); for (let i = 0; i < 10; i++) p.rect(4 + i, 12 - i * .8, 4, 4, '#f4d29a').rect(4 + i, 12 - i * .8, 2, 1, '#fff0c8').rect(6 + i, 15 - i * .8, 2, 1, '#d09a5a'); for (const [x, y] of [[8, 11], [11, 9]]) p.dot(x, y, '#a86a3a'); },
  dn_gummy(p) { const c = '#58d86a'; p.ball(8, 14, 6, 3.8, c, .4); p.rect(4, 15, 3, 4, '#3fb058').rect(10, 15, 3, 4, '#3fb058'); for (let i = 0; i < 9; i++) p.ball(12 + i * .22, 13 - i, 2, 1.6, c, .4); p.ball(15, 4, 3.4, 2.6, c, .6); p.rect(1, 12, 3, 2, c); p.dot(15, 3, '#1f4a38').rect(6, 12, 3, 1, '#d8ffd0').rect(16, 5, 2, 1, '#2f8a48'); },
  dn_volcano(p) { p.poly([[7, 5], [13, 5], [19, 18], [1, 18]], '#fff0e0'); p.poly([[13, 5], [19, 18], [12, 18]], '#e4c4c0'); p.poly([[6, 6], [14, 6], [15, 10], [13, 9], [12, 14], [10, 10], [8, 12], [7, 9], [5, 10]], '#f0405a'); p.rect(7, 4, 6, 2, '#ff7a6a').rect(8, 7, 1, 2, '#ffb0b0'); p.ball(10, 2, 2, 1.6, '#fff8f0', .6); p.rect(1, 18, 18, 1, '#d0a8a8'); },
  dn_clock(p) { p.ball(10, 11, 8, 8, '#f0a83a', .3); p.flat(10, 11, 6, 6, '#fff6e0'); p.rect(8, 1, 4, 3, '#d98a2c'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; p.dot(10 + Math.cos(a) * 4.8, 11 + Math.sin(a) * 4.8, '#d9607f'); } p.rect(10, 7, 1, 5, '#4a3a68').rect(10, 11, 4, 1, '#4a3a68'); },
});
Object.assign(MORE_NAMES, { dn_amber: 'amber honey', dn_mint: 'fern mint', dn_lava: 'lava berries', dn_egg: 'chocolate dino eggs', dn_mango: 'jungle mango', dn_ginkgo: 'ginkgo tea leaves', dn_swirl: 'fossil cinnamon swirls', dn_crystal: 'time crystal candy', dn_biscuit: 'a bone biscuit', dn_gummy: 'a gummy long-neck', dn_volcano: 'a cream volcano', dn_clock: 'a candy clock', dn_shell: 'eggshell cup', dn_log: 'wooden log cup', dn_hourglass: 'hourglass', dn_beaker: 'lab beaker' });
// How wide each cup is from its bottom to its top, how full it should be, and its glass colors
Object.assign(CUP_SHAPE, {
  dn_shell: t => .43 * Math.sqrt(Math.max(.12, 1 - ((t - .56) / .66) ** 2)), dn_log: t => t < .08 || t > .93 ? .35 : .31 + .09 * Math.sin(t * Math.PI),
  dn_hourglass: t => .15 + .95 * (t - .46) ** 2, dn_beaker: t => t > .9 ? .27 : t > .7 ? .2 : .44 - t * .34,
});
Object.assign(CUP_LINE, { dn_shell: .74, dn_log: .78, dn_hourglass: .8, dn_beaker: .64 });
Object.assign(CUP_TINT, { dn_shell: ['#fff6e0', '#f0dcc0', '#c8a088'], dn_log: ['#d8a468', '#a87044', '#7a4a34'], dn_hourglass: ['#ffe9a8', '#cfe8f0', '#d09a3a'], dn_beaker: ['#d8fff8', '#a8e0e0', '#5fa8b0'] });

/* ───────── Painting helpers ───────── */
// A curled-up fossil shell
function dn_ammonite(p, x, y, r, c) {
  const q = ramp(c); p.ball(x, y, r, r, c, .4);
  for (let a = 0; a < TAU * 2.4; a += .1) { const d = r * (1 - a / (TAU * 2.6)); p.dot(x + Math.cos(a) * d * .98, y + Math.sin(a) * d * .98, q[0]); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; for (let d = r * .72; d < r * .92; d++) p.dot(x + Math.cos(a) * d, y + Math.sin(a) * d, q[i > 7 ? 4 : 1]); }
}
// A three-toed dinosaur footprint
const dn_foot = (p, x, y, s, c) => { p.poly([[x - s * .5, y + s * .1], [x, y - s * .35], [x + s * .5, y + s * .1], [x + s * .28, y + s * .85], [x - s * .28, y + s * .85]], c); p.poly([[x - s * .3, y + s * .2], [x, y - s * 1.15], [x + s * .3, y + s * .2]], c); for (const d of [-1, 1]) p.poly([[x + d * s * .1, y - s * .1], [x + d * s * 1.05, y - s * .7], [x + d * s * .5, y + s * .45]], c); };
// Rounded rocks that fit together like a puzzle. w and h are the size of one rock
function dn_rocks(p, R, x0, y0, W, H, w, h, colors, gap, crack) {
  const nx = Math.ceil(W / w) + 3, ny = Math.ceil(H / h) + 3, dots = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) dots.push({ x: (i - 1 + .1 + R() * .8) * w, y: (j - 1 + .15 + R() * .7) * h, q: ramp(colors[Math.floor(R() * colors.length)]) });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const I = Math.floor(x / w) + 1, J = Math.floor(y / h) + 1; let a = 99, b = 99, n;
    for (let j = Math.max(0, J - 1); j <= Math.min(ny - 1, J + 1); j++) for (let i = Math.max(0, I - 1); i <= Math.min(nx - 1, I + 1); i++) { const o = dots[j * nx + i], d = Math.hypot((x - o.x) / w, (y - o.y) / h); if (d < a) { b = a; a = d; n = o; } else if (d < b) b = d; }
    if (b - a < gap) { p.dot(x0 + x, y0 + y, crack); continue; }
    const l = 2.1 - (x - n.x) / w * .7 - (y - n.y) / h * 1.5 - (b - a < gap * 2.6 ? .3 : 0) + ((x + y) & 1 ? .2 : -.2); p.dot(x0 + x, y0 + y, l > 2.5 ? n.q[3] : l > 1.4 ? n.q[2] : mix(n.q[2], n.q[1], .6));
  }
}
// A brass dial with little marks. The needle is painted live
function dn_dial(p, x, y, r, face = '#fff4dc') { p.ball(x, y, r + 2, r + 2, '#d99a3c', .3); p.flat(x, y, r, r, '#5a3a34'); p.flat(x, y, r - .6, r - .6, face); for (let i = 0; i < 7; i++) { const a = Math.PI * (.85 + i / 6 * 1.3); p.dot(x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2), i > 4 ? '#e8504a' : '#5a4a58'); } }
const dn_needle = (p, x, y, r, a) => { for (let i = 0; i < r; i++) p.dot(x + Math.cos(a) * i, y + Math.sin(a) * i, '#c8384a'); p.rect(x - 1, y - 1, 2, 2, '#5a3a34'); };
// A brass pipe that goes up and down (tall) or sideways
function dn_pipe(p, x, y, w, h) { const v = h > w; p.rect(x, y, w, h, '#c07f3a'); if (v) p.rect(x, y, 1, h, '#8a5230').rect(x + 1, y, 2, h, '#f0bf6a').rect(x + w - 1, y, 1, h, '#7a4630'); else p.rect(x, y, w, 1, '#f0bf6a').rect(x, y + h - 1, w, 1, '#7a4630'); for (let i = 8; i < (v ? h : w); i += 22) if (v) p.rect(x - 1, y + i, w + 2, 3, '#e0a04a').rect(x - 1, y + i, w + 2, 1, '#ffdc90'); else p.rect(x + i, y - 1, 3, h + 2, '#e0a04a').rect(x + i, y - 1, 1, h + 2, '#ffdc90'); }
// Glowing amber crystals growing out of the rock
function dn_gems(p, x, y, s, c = '#ffa83a') { for (const [d, h, w] of [[-.9, .8, .4], [.9, .7, .4], [-.3, 1.4, .45], [.4, 1.15, .4]]) { const X = x + d * s, T = X + d * s * .4, W = w * s; p.poly([[X - W, y], [T - W, y - h * s], [T, y - h * s - W], [T + W, y - h * s], [X + W, y]], c); p.poly([[X - W, y], [T - W, y - h * s], [T, y - h * s - W], [X, y]], mix(c, '#fff8d8', .55)); } }

/* ───────── The view: a jungle valley with a sleepy volcano ───────── */
// A long-necked dinosaur looking right. sway bends its neck from -1 to 1
function dn_longneck(s, c, spot, sway, blink) {
  const p = new Px(Math.ceil(124 * s), Math.ceil(90 * s)), B = (x, y, rx, ry, k = c, l = .1) => p.ball(x * s, y * s, rx * s, ry * s, k, l), dark = mix(c, '#2a2a5a', .28), pale = mix(c, '#fff4d8', .55);
  for (const x of [40, 66]) { B(x, 72, 6, 12, dark, 0); B(x + 1, 84, 7, 4, dark, 0); }
  for (let i = 0; i < 18; i++) B(30 - i * 1.7, 58 + Math.sin(i / 17 * 2.4) * 9 + i * .5, 10.5 - i * .52, 9.5 - i * .48);
  B(52, 58, 27, 17); for (let i = 0; i <= 26; i++) { const k = i / 26, X = 68 + k * 22 + Math.sin(k * 3) * 5 + sway * k * k * 7, Y = 55 - k * 40; B(X, Y, 11 - k * 5.4, 10 - k * 4.4); }
  p.atop(() => { p.flat(56 * s, 73 * s, 24 * s, 6 * s, pale); for (const [x, y, r] of [[36, 48, 4], [48, 45, 5], [60, 48, 3.6], [26, 53, 3], [43, 56, 2.6], [56, 57, 3], [73, 46, 2.6], [78, 36, 2.2]]) p.flat(x * s, y * s, r * s, r * .7 * s, spot); });
  for (const x of [30, 58]) { B(x, 74, 7, 13); B(x + 1, 85, 8, 4); for (const d of [-3, 1, 5]) p.rect((x + d) * s, 86 * s, 2 * s, 2 * s, '#fff0d8'); }
  const X = 97 + sway * 7, Y = 13; B(X - 2, Y - 1, 8, 6.6); B(X + 6, Y + 2, 7.5, 5, c, .4); const e = Math.max(1, s * 3); if (blink) p.rect((X + 0) * s, (Y - 1) * s, e + 1, 1, '#2a2440'); else p.rect((X + 0) * s, (Y - 3) * s, e, e + 1, '#2a2440').dot((X + 0) * s, (Y - 3) * s, '#ffffff');
  p.rect((X + 11) * s, (Y + 0) * s, 1, 1, '#2a2440'); for (let i = 0; i < 6 * s; i++) p.dot((X + 4) * s + i, (Y + 5) * s - (i > 4 * s ? 1 : 0), '#4a3a58'); p.rect((X + 1) * s, (Y + 3) * s, 3 * s, 2 * s, '#ff9ab0'); return p.outline(.6).c;
}
function dn_pod() {                       // the round time tour ship, full of cats
  const p = new Px(76, 50); p.flat(38, 20, 25, 17, '#dff8ff'); p.flat(38, 21, 23, 15, '#5a7fb8'); p.flat(30, 12, 8, 4, '#a8dcf4');
  [['#f0a050', 22], ['#f4f0f6', 38], ['#8f97b5', 54]].forEach(([c, x]) => { for (const s of [-1, 1]) p.poly([[x + s * 5, 20], [x + s * 5, 11], [x + s, 17]], c); p.ball(x, 22, 6, 5, c, .3); p.rect(x - 3, 21, 1, 2, '#2a1a30').rect(x + 2, 21, 1, 2, '#2a1a30').dot(x, 23, '#ea7a90'); });
  p.ball(38, 33, 35, 9, '#e0a040', .3); p.rect(5, 32, 66, 2, '#fff0b8'); for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) p.ball(12 + i * 10.4, 37, 2, 2, ['#ff7a6a', '#6fe8f0', '', '', '#8fe86a', '#ff9ad0'][i], .6); dn_dial(p, 38, 38, 5); p.rect(38, 35, 1, 4, '#4a3a68').rect(38, 38, 3, 1, '#4a3a68'); p.rect(37, 0, 2, 5, '#d99a3c').ball(38, 2, 2, 2, '#6fe8f0', .6); return p.outline().c;
}
// A tree fern: a thin trunk with a crown of drooping leaves
function dn_palm(p, x, y, h, c, trunk, r = 1) {
  for (let i = 0; i < h; i++) p.rect(x + Math.sin(i / h * 1.6) * 4 - 1, y - i, 3, 1, i % 4 ? trunk : mix(trunk, '#fff0c0', .3)); const X = x + 4, Y = y - h;
  for (let k = 0; k < 8; k++) { const a = -Math.PI * (k / 7), L = 17 * r; for (let i = 0; i < L; i++) { const u = i / L, px = X + Math.cos(a) * i, py = Y + Math.sin(a) * i * .55 + u * u * 11 * r, l = Math.sin(u * 3) * 3.4 * r + 1; p.rect(px, py - (Math.abs(Math.cos(a)) > .3 ? l * .3 : 0), 1, l, ramp(c)[k % 2 ? 2 : 1]).dot(px, py - 1, ramp(c)[3]); } }
}
function dn_paintLand() {
  const w = 310, sky = new Px(w, 100), farP = new Px(w, 100), mid = new Px(w, 100), near = new Px(w, 100), R = seeded(1818);
  fade(sky, 0, 0, w, 100, ['#58b8cc', '#7accd0', '#a8dccc', '#dcebc0', '#ffe8a8', '#ffd08a']); for (let i = 5; i > 0; i--) { sky.g.globalAlpha = .16; sky.flat(76, 40, 9 + i * 5, 9 + i * 5, '#fff8d0'); } sky.g.globalAlpha = 1; sky.ball(76, 40, 9, 9, '#fff6c8', 1);
  // blue hills, then the volcano with a warm glowing top
  for (let x = 0; x < w; x++) { const y = 62 - Math.sin(x / 26) * 7 - Math.sin(x / 11 + 1) * 2.5; farP.rect(x, y, 1, 100 - y, '#8cc0bc').rect(x, y, 1, 2, '#b4dccc'); }
  let l = 0, r = 0; for (let i = 0; i < 62; i++) { const k = i / 62, y = 22 + i, a = 11 + k * k * 34 + k * 14; l += (R() - .5) * .9; r += (R() - .5) * .9; const L = 212 - a + l, E = 212 + a + r, M = 214 + Math.sin(i / 5) * 3; farP.rect(L, y, M - L, 1, '#b08a94').rect(M, y, E - M, 1, '#80688c'); for (let n = 0; n < 1 + k * 5; n++) { const X = L + R() * (E - L - 4); farP.rect(X, y, 2 + R() * 4, 1, X < M ? '#c8a4a4' : '#6c587c'); } if (i > 40) for (let n = 0; n < 6; n++) { const X = L + R() * (E - L - 4); farP.rect(X, y, 3 + R() * 5, 1, '#6fa08a'); } }
  farP.flat(212, 22, 11, 2.6, '#5a3a50'); farP.flat(212, 22.4, 9, 1.6, '#ff8a4a'); for (const [x, n] of [[205, 15], [213, 24], [219, 12]]) for (let i = 0; i < n; i++) farP.rect(x + Math.sin(i / 3) * 1.4, 23 + i, 2, 1, i < n * .6 ? '#ffb04a' : '#f0683e');
  // a lake with a waterfall
  mid.rect(0, 76, w, 24, '#5fb8c0'); for (let i = 0; i < 70; i++) mid.rect(R() * w, 77 + R() * 14, 4 + R() * 12, 1, R() > .5 ? '#a8e8dc' : '#4a9cb0');
  for (const [x0, x1, c, d] of [[-10, 84, '#5a9a74', 0], [236, 320, '#4f9070', 2]]) for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - x, 30) / 30, y = 80 - Math.sin(Math.min(1, e) * 1.57) * 26 - Math.sin(x / 7 + d) * 2; mid.rect(x, y, 1, 82 - y, c).rect(x, y, 1, 2, '#9ccf8a'); if (x % 4 === 0) mid.ball(x, y + 2, 4, 3.4, R() > .5 ? '#6fae7a' : '#4a8a6a', .2); }
  mid.rect(262, 58, 9, 22, '#c8f0ec').rect(264, 58, 2, 22, '#ffffff'); mid.flat(266, 80, 11, 2.4, '#ffffff');
  dn_palm(mid, 58, 72, 26, '#5fae78', '#7a7058', .7); dn_palm(mid, 288, 70, 28, '#5fae78', '#7a7058', .7);
  // the close bank, with ferns and flowers
  for (let x = 0; x < w; x++) { const y = 88 + Math.sin(x / 24 + 1) * 2.4 + Math.sin(x / 8); near.rect(x, y, 1, 100 - y, '#3f8a56').rect(x, y, 1, 2, '#8fd070'); } dn_palm(near, 20, 92, 58, '#3f9a5a', '#8a6048', 1.4); dn_palm(near, 280, 92, 50, '#3f9a5a', '#8a6048', 1.3);
  for (let i = 0; i < 20; i++) fern(near, 8 + i * 15.6 + R() * 6, 94, 8 + R() * 6, R() > .5 ? '#4fae62' : '#7acb58'); for (let i = 0; i < 9; i++) petals(near, 16 + i * 33, 90 + i % 2 * 3, 5, 2, 1.5, ['#ff8fb4', '#ffd05a', '#fff0f4'][i % 3], '#fff0a0');
  const sway = [-1, -.5, 0, .5, 1], o = { dn_sky: sky.c, dn_far: farP.c, dn_mid: mid.c, dn_near: near.c, dn_podArt: dn_pod() }; sway.forEach((s, i) => { o['dn_big' + i] = dn_longneck(.9, '#5fbfa0', '#3f9a8a', s); o['dn_bigb' + i] = dn_longneck(.9, '#5fbfa0', '#3f9a8a', s, true); o['dn_mum' + i] = dn_longneck(.5, '#b08fd8', '#8a6cc0', s); o['dn_kid' + i] = dn_longneck(.3, '#f0a87a', '#d9805a', s); }); return o;
}
function dn_ptero(p, x, y, t, s, c) {     // a flying pterosaur, gliding with slow flaps
  const f = Math.sin(t) * 5 * s, d = mix(c, '#2a2a5a', .35); p.poly([[x - 3 * s, y], [x - 9 * s, y - 3 * s - f], [x - 19 * s, y - f * 1.3 + 2 * s], [x - 9 * s, y + 2 * s - f * .3], [x - 2 * s, y + 4 * s]], c); p.poly([[x + 3 * s, y], [x + 7 * s, y - 4 * s - f], [x + 16 * s, y - f * 1.3 + 1 * s], [x + 8 * s, y + 2 * s - f * .3], [x + 2 * s, y + 4 * s]], d);
  p.ball(x, y + 2 * s, 6 * s, 2.4 * s, c, .3); p.ball(x + 8 * s, y - 1 * s, 3 * s, 2.4 * s, c, .5); p.poly([[x + 9 * s, y - 2 * s], [x + 17 * s, y + 1 * s], [x + 9 * s, y + 1 * s]], '#ffc060'); p.poly([[x + 7 * s, y - 2 * s], [x + 1 * s, y - 7 * s], [x + 9 * s, y - 3 * s]], '#ff8a5a'); p.dot(x + 8 * s, y - 2 * s, '#2a2440');
}
function dn_drawView(g, p, t, tour) {
  const X = 63; g.save(); g.beginPath(); g.rect(98, 4, 240, 94); g.clip(); g.drawImage(art.dn_sky, X + far(0), 0);
  for (let i = 0; i < 3; i++) { g.globalAlpha = .7; puff(p, 90 + (i * 103 + t * (2 + i)) % 280 + far(.05), 22 + i * 9, .6 + i % 2 * .3, '#fffaf0'); } g.globalAlpha = 1; g.drawImage(art.dn_far, X + far(.08), 0);
  // the volcano gently puffs round clouds
  for (let i = 0; i < 5; i++) { const a = (t * .07 + i / 5) % 1; g.globalAlpha = Math.min(1, (1 - a) * 1.3) * .85; puff(p, X + 212 + far(.08) + a * 26 + Math.sin(a * 5 + i) * 3, 19 - a * 17, .22 + a * .5, a < .25 ? '#ffd0b0' : '#f8e8ec'); } g.globalAlpha = 1;
  dn_ptero(p, 80 + (t * 13 + 150) % 330, 30 + Math.sin(t * .5) * 7, t * 2.2, .9, '#c87f9a'); dn_ptero(p, 70 + (t * 8) % 350, 17 + Math.sin(t * .4 + 2) * 4, t * 1.8 + 1, .55, '#7a7ab8');
  g.drawImage(art.dn_mid, X + far(.18), 0); for (let i = 0; i < 6; i++) { const a = (t * .9 + i / 6) % 1; p.rect(X + 263 + i % 3 * 3 + far(.18), 58 + a * 21, 1, 3, '#ffffff'); }
  const sway = (s, o) => Math.round(2 + 2 * Math.sin(t * s + o)); g.drawImage(art['dn_mum' + sway(.5, 1)], 236 + far(.22), 45); g.drawImage(art['dn_kid' + sway(.8, 3)], 218 + far(.23), 63);
  g.drawImage(art[(t % 5 > 4.8 ? 'dn_bigb' : 'dn_big') + sway(.6, 0)], 108 + far(.27), 13);
  // the time tour ship floats in during rush hour, leaving sparkles
  if (tour > 0) { const x = 350 - tour * 158 + far(.32), y = 15 + Math.sin(t * 1.6) * 3; for (let i = 0; i < 12; i++) { const a = (t * .8 + i / 12) % 1; g.globalAlpha = 1 - a; p.rect(x + 60 + a * 40, y + 18 + Math.sin(i * 5 + t) * 9, 2, 2, ['#6fe8f0', '#ffe08a', '#ff9ad0'][i % 3]); } g.globalAlpha = 1; g.drawImage(art.dn_podArt, Math.round(x), Math.round(y)); }
  g.drawImage(art.dn_near, X + far(.36), 0); g.restore();
}

/* ───────── The room ───────── */
const DN_MOUTH = [[104, 92], [105, 62], [112, 40], [128, 24], [154, 14], [194, 9], [240, 9], [282, 14], [309, 25], [324, 41], [331, 63], [332, 92]];
function dn_paintCave() {
  const W = 600, p = new Px(W, 270), R = seeded(180), wall = 114;
  dn_rocks(p, R, 0, 0, W, wall, 34, 22, ['#a87e6c', '#96706a', '#b88c74', '#8a6a70'], .07, '#54394a');
  dn_rocks(p, R, 0, wall, W, 270 - wall, 46, 21, ['#b08a68', '#a07c62', '#bd9872', '#987668'], .055, '#664a4c');
  for (let i = 0; i < 90; i++) { const x = R() * W, y = wall + 6 + R() * 146; p.ball(x, y, 1.6 + R() * 2.4, 1.2, R() > .5 ? '#7f9a58' : '#6a8a54', .1); }
  // a big mosaic clock in the floor, with a picture for each age of time
  for (const [a, b, c] of [[112, 41, '#5a3a40'], [110, 39, '#d99a3c'], [106, 36.5, '#2c5f68'], [80, 27, '#d99a3c'], [77.5, 25.5, '#e8d4a4'], [40, 13.5, '#d99a3c'], [38, 12.5, '#3a7a7c']]) p.flat(300, 220, a, b, c);
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, k = i % 5 ? .97 : .9; for (let d = k; d < 1.02; d += .02) p.rect(300 + Math.cos(a) * 103 * d, 220 + Math.sin(a) * 35 * d, i % 5 ? 1 : 2, 1, i % 5 ? '#7ab8b0' : '#ffe08a'); }
  for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU, x = 300 + Math.cos(a) * 91, y = 220 + Math.sin(a) * 30; if (i % 2) dn_foot(p, x, y, 5, '#ffd98a'); else dn_ammonite(p, x, y, 4.6, '#e8b878'); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.poly([[300 + Math.cos(a - .1) * 44, 220 + Math.sin(a - .1) * 15], [300 + Math.cos(a) * 73, 220 + Math.sin(a) * 24], [300 + Math.cos(a + .1) * 44, 220 + Math.sin(a + .1) * 15]], i % 3 ? '#c87a4a' : '#3a7a7c'); }
  for (let i = 0; i < 800; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.g.globalAlpha = .16; p.rect(300 + Math.cos(a) * 108 * d, 220 + Math.sin(a) * 38 * d, 3, 1, R() > .5 ? '#fff0c8' : '#1c1236'); } p.g.globalAlpha = 1;
  // somebody big walked through here once
  for (const [x, y, s] of [[62, 152, 7], [90, 164, 7], [124, 158, 7], [152, 172, 7], [470, 168, 7], [500, 160, 7], [534, 172, 7]]) { dn_foot(p, x, y + 1, s, '#d0aa80'); dn_foot(p, x, y, s, '#7a5a54'); }
  // where the wall meets the floor: moss and pebbles
  p.rect(0, wall - 1, W, 4, '#4a3040'); for (let x = 0; x < W; x += 4) { const c = R(); if (c > .4) p.ball(x, wall, 2.5 + R() * 3.5, 1.8 + R() * 2, c > .75 ? '#7aa858' : '#5a8a4e', .1); else if (c < .12) p.ball(x, wall + 2, 3.4, 2.4, '#a8908a', .1); }
  // the cave mouth, ringed with stones. The jungle shows through the hole
  const out = DN_MOUTH.map(([x, y]) => [218 + (x - 218) * 1.075, y > 90 ? y + 4 : y - 7]); p.poly(out, '#4a3040');
  for (let i = 0; i + 1 < DN_MOUTH.length; i++) { const [a, b] = DN_MOUTH[i], [c, d] = DN_MOUTH[i + 1], n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 11)); for (let k = 0; k < n; k++) p.ball(a + (c - a) * k / n + (R() - .5) * 2, b + (d - b) * k / n - 1, 7 + R() * 2, 6 + R() * 1.6, ['#c49a80', '#b08878', '#d0a888', '#a07a78'][Math.floor(R() * 4)], .2); }
  p.poly(DN_MOUTH, '#3a2436'); hole(p, () => p.poly(DN_MOUTH.map(([x, y]) => [218 + (x - 218) * .985, y > 90 ? y - 2 : y + 2]), '#000000'));
  p.rect(98, 89, 240, 8, '#c09a80').rect(98, 89, 240, 2, '#e8c8a0').rect(98, 96, 240, 2, '#5a3c48'); for (let x = 100; x < 336; x += 13 + R() * 12) p.rect(x, 91, 1, 6, '#7a5a5c');
  for (const [x, s] of [[110, 15], [126, 11], [278, 11], [324, 15]]) fern(p, x, 92, s, '#5fb85e'); for (const [x, c] of [[118, '#ff8fb4'], [292, '#ffd05a'], [306, '#ff8fb4']]) petals(p, x, 88, 5, 2.6, 2, c, '#fff0a0');
  // the time machine: a big brass ring you can walk through
  p.flat(50, 122, 47, 6, '#4a3040'); p.rect(8, 112, 84, 9, '#b8763a').rect(8, 112, 84, 2, '#ffd080').rect(8, 119, 84, 2, '#6a3c34').rect(14, 121, 72, 4, '#9a6034').rect(14, 121, 72, 1, '#e0a050');
  for (const x of [2, 90]) { dn_pipe(p, x, 10, 7, 108); p.rect(x - 1, 50, 9, 8, '#4a5a70').rect(x + 1, 52, 5, 4, '#6fe8f0'); }
  p.ball(50, 68, 43, 49, '#c98a3a', .2); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; p.ball(50 + Math.cos(a) * 41.5, 68 + Math.sin(a) * 47, 3, 3, '#8a5a34', .2); } p.flat(50, 68, 38, 44, '#7a4a34'); p.ball(50, 68, 36, 42, '#e8b050', .3); p.flat(50, 69, 29, 36, '#4a2c48'); for (let j = 0; j < 72; j++) for (let i = -28; i <= 28; i++) { const d = Math.hypot(i / 27.5, (j - 35) / 34.5); if (d < 1) p.dot(50 + i, 34 + j, ['#e8fff8', '#a8f4f0', '#6fd0e8', '#5f94dc', '#5a62c0', '#4a4090'][Math.max(0, Math.min(5, Math.floor(d * 5.6 + ((i + j) & 1 ? .3 : -.3))))]); }
  p.ball(50, 18, 15, 15, '#d99a3c', .3); p.flat(50, 18, 12, 12, '#5a3a34'); p.flat(50, 18, 11.4, 11.4, '#fff4dc'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.rect(50 + Math.cos(a) * 9.4 - .5, 18 + Math.sin(a) * 9.4 - .5, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#5a3a58'); }
  // stone alcove with driftwood shelves and two big curved fossil ribs
  p.rect(342, 6, 120, 110, '#4a3040'); for (let y = 8; y < 112; y += 7) p.rect(346, y, 112, 1, '#5a3c4a'); for (const [x, y] of [[383, 28], [421, 62], [384, 96]]) dn_ammonite(p, x, y - 4, 5, '#6a4a56');
  for (const y of [42, 75, 108]) { shelfBoard(p, 342, 462, y, '#b98a5c'); for (let i = 0; i < 9; i++) p.rect(344 + R() * 108, y + 1 + R() * 3, 6 + R() * 8, 1, '#8a6040'); p.ball(348 + R() * 6, y, 5, 1.8, '#7aa858'); p.ball(452 + R() * 6, y, 5, 1.8, '#5a8a4e'); }
  for (const s of [-1, 1]) for (let y = 4; y < 114; y++) { const x = 402 + s * (58 + Math.sin(y / 114 * Math.PI) * 4); p.rect(x - 2, y, 5, 1, '#efdfc0').rect(x - 2, y, 1, 1, '#fffaea').rect(x + 2, y, 1, 1, '#b89a88'); if (y % 16 === 3) p.rect(x - 1, y, 3, 1, '#cdb498'); }
  for (const x of [342, 462]) p.ball(x, 5, 6, 4, '#efdfc0', .3).ball(x, 113, 6, 4, '#efdfc0', .2); p.rect(340, 0, 124, 6, '#8a6250').rect(340, 5, 124, 1, '#4a3040');
  // the lab's control panel, full of dials
  dn_pipe(p, 483, 0, 6, 16); dn_pipe(p, 500, 24, 22, 5); p.rect(467, 13, 38, 60, '#5a3a34').rect(468, 14, 36, 58, '#3f7a80').rect(468, 14, 36, 2, '#7fc0b8').rect(468, 70, 36, 2, '#2a5058'); for (const [x, y] of [[470, 17], [501, 17], [470, 68], [501, 68]]) p.rect(x, y, 2, 2, '#ffd98a');
  dn_dial(p, 478, 27, 6); dn_dial(p, 494, 27, 6); p.rect(472, 39, 28, 11, '#1f3038').rect(472, 39, 28, 1, '#122028'); p.rect(490, 54, 4, 13, '#1f3038').rect(497, 54, 4, 13, '#1f3038');
  // the warm stone oven, with amber growing on it
  p.rect(508, 0, 92, 122, '#5a3c48'); dn_rocks(p, R, 510, 0, 90, 120, 22, 16, ['#c08a6c', '#a87468', '#d09c78', '#987070'], .09, '#54343e'); p.flat(552, 84, 38, 45, '#54343e'); for (let i = 0; i < 13; i++) { const a = Math.PI * (1 + (i + .5) / 13); p.ball(552 + Math.cos(a) * 37, 84 + Math.sin(a) * 42, 7, 6.6, i % 2 ? '#e0b08a' : '#c89478', .2); } p.flat(552, 86, 31, 36, '#2a1624'); p.rect(521, 86, 62, 36, '#2a1624'); p.flat(552, 112, 30, 11, '#7a3030'); p.rect(504, 118, 96, 6, '#b89a90').rect(504, 118, 96, 1, '#ecd8c0').rect(504, 123, 96, 1, '#54343e');
  dn_gems(p, 552, 38, 8); dn_gems(p, 516, 118, 6, '#ffb84a'); dn_gems(p, 590, 118, 7, '#ff9a3a'); dn_ammonite(p, 584, 22, 9, '#d8b090'); 
  // the counter: a stone slab on carved logs, with fossils in the front
  counterBox(p, 146, 266, '#c8a888', '#8f6248', 13); for (const [x, k] of [[168, 0], [206, 1], [244, 0]]) { p.ball(x, 112, 11, 10, '#e0c09a', .1); if (k) { p.flat(x, 112, 8.6, 8, '#b08a6c'); dn_foot(p, x, 112, 6.4, '#6a4640'); } else dn_ammonite(p, x, 112, 7.4, '#c8844a'); }
  drawCup(p.g, 'dn_shell', 157, 89, 16, .72, '#b87048', [], 0, .9); drawCup(p.g, 'dn_beaker', 175, 89, 18, .6, '#8fe86a', [], 0, .6); p.g.drawImage(icon('dn_clock'), 247, 70, 18, 18);
  // hanging rocks, moss and vines along the top
  for (let x = 0; x < W; x += 9) { const inWindow = x > 122 && x < 312, sh = x > 336 && x < 466, tm = x < 100; const h = (inWindow ? 5 : sh ? 4 : tm ? 5 : 8) + R() * (inWindow || sh || tm ? 3 : 9); p.poly([[x - 5, 0], [x + 8, 0], [x + 2, h]], R() > .5 ? '#7a5a5c' : '#664a54'); } p.rect(0, 0, W, 3, '#54394a'); for (let x = 0; x < W; x += 5) if (R() > .35) p.ball(x, 3, 3 + R() * 3, 2 + R() * 1.6, R() > .5 ? '#6a9a52' : '#85b460', .1);
  for (const [x, l] of [[99, 40], [106, 24], [146, 9], [262, 8], [334, 46], [328, 24], [466, 10], [509, 34], [597, 50]]) vine(p, x, 4, l, R);
  // a nest of speckled eggs, a dig spot with fossils, and lots of ferns
  p.flat(48, 262, 34, 8, '#6a4a48'); for (const [x, y, c, d] of [[35, 246, '#7fd0c0', '#5aa89a'], [61, 247, '#ffb890', '#d08a6a'], [48, 243, '#fff0d4', '#c8885a']]) { p.ball(x, y, 9, 11, c, .3); for (const [a, b] of [[-4, 0], [2, -5], [4, 2], [-1, -2]]) p.flat(x + a, y + b, 1.6, 1.4, d); }
  for (let i = 0; i < 90; i++) { const a = R() * TAU, x = 48 + Math.cos(a) * 28 * R() ** .3, y = 258 + Math.sin(a) * 5; p.rect(x - 4, y, 6 + R() * 6, 1, ['#f0c070', '#c89050', '#ffe0a0', '#a87848'][i % 4]); }
  p.flat(552, 256, 36, 11, '#8a6450'); p.flat(552, 255, 33, 9.4, '#d8b488'); dn_ammonite(p, 536, 252, 8, '#c8906a'); for (const x of [550, 557, 564, 571]) { p.rect(x, 249, 2, 9, '#fff4dc').rect(x + 1, 249, 1, 9, '#d8c0a4'); } p.rect(547, 252, 30, 3, '#fff4dc').rect(547, 254, 30, 1, '#d8c0a4'); p.ball(579, 252, 5, 4, '#fff4dc', .2).dot(580, 251, '#5a4048'); p.rect(524, 263, 13, 3, '#c0603a').rect(537, 262, 4, 5, '#ffe08a').rect(541, 262, 4, 5, '#f4e4c8');
  for (const [x, y, s] of [[8, 268, 25], [594, 268, 24], [595, 150, 17], [6, 146, 15]]) fern(p, x, y, s, '#5aa85a'); 
  here.jars.forEach(j => paintJar(p, j, '#d99a3c')); return p.c;
}
function dn_paintTable() {                // a slice of stone with a fossil in it, on two chunky bones
  const p = new Px(56, 40); for (const x of [16, 40]) { p.rect(x - 3, 24, 6, 11, '#f0e0c4').rect(x - 3, 24, 2, 11, '#fffaea').rect(x + 2, 24, 1, 11, '#b89a88'); for (const s of [-1, 1]) p.ball(x + s * 3, 35, 3.6, 3, '#f0e0c4', .3); }
  p.flat(28, 22, 26, 7.5, '#7a5450'); p.flat(28, 19, 26, 7.5, '#a87a64'); p.flat(28, 18, 26, 7.5, '#e0bc94'); p.flat(28, 18, 24, 6.4, '#cca480');
  for (const [a, b, c] of [[17, 5, '#8a5a48'], [16, 4.6, '#e8b87c'], [11.5, 3.4, '#8a5a48'], [10.5, 3, '#f0cc94'], [6, 1.8, '#8a5a48'], [5, 1.3, '#e8b87c']]) p.flat(24, 18, a, b, c); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; p.rect(24 + Math.cos(a) * 14, 18 + Math.sin(a) * 4, 2, 1, '#b07a50'); }
  p.ball(6, 23, 4, 2, '#7aa858'); p.ball(49, 24, 3.6, 1.8, '#5a8a4e'); return p.outline().c;
}
function dn_paintCauldron() {             // half of a giant speckled eggshell
  const p = new Px(56, 56); for (const x of [12, 28, 44]) p.ball(x, 49, 5, 4, '#8a6a68', .2);
  const c = '#f0dcb8'; p.ball(28, 31, 24, 18, c); p.atop(() => { for (const [x, y, r] of [[10, 30, 3], [20, 40, 4], [35, 32, 3.4], [46, 28, 3], [40, 43, 3], [25, 28, 2], [13, 40, 2]]) { p.flat(x, y, r, r * .9, '#58a89c'); p.rect(x - r * .5, y - r * .5, 2, 1, '#8fd4c4'); } });
  p.flat(28, 17, 23, 6.5, '#c8a888'); p.flat(28, 17, 21, 5.2, '#2a1a34'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .15, x = 28 + Math.cos(a) * 22, y = 17 + Math.sin(a) * 5.6, h = Math.sin(a) > .3 ? 0 : 6; if (h) p.poly([[x - 5, y + 2], [x, y - h], [x + 5, y + 2]], Math.sin(a) < 0 ? '#d8bc9c' : '#fff4dc'); }
  for (let x = 6; x < 50; x++) { const u = (x + .5 - 28) / 22.6, y = 17 + Math.sqrt(Math.max(0, 1 - u * u)) * 6; p.rect(x, y - (x % 8 < 4 ? x % 4 : 4 - x % 4) * .6, 1, 3, '#fff8e4'); } return p.outline().c;
}
function dn_paintFront() {                // big leaves and vines close to the camera
  const p = new Px(680, 270), c = ['#2f5f48', '#28523f', '#3a7052']; for (let i = 0; i < 26; i++) { const x = i * 27 + Math.sin(i * 5) * 8, h = 6 + (i * 7) % 9; leafShape(p, x, 0, Math.sin(i * 3) * .5, h / 8, c[i % 3]); leafShape(p, x + 9, 0, -Math.sin(i * 2) * .5, h / 10, c[(i + 1) % 3]); } return p.c;
}
function dn_bar(g2, w, h, t) {            // the picture behind the stirring game
  const p = new Px(g2); ['#58b8cc', '#7accd0', '#a8dccc', '#dcebc0', '#ffe8a8', '#ffd08a'].forEach((c, i) => p.rect(0, i * 18, w, 19, c)); p.ball(w * .2, 40, 13, 13, '#fff6c8', 1);
  const v = w * .74; p.poly([[v - 13, 34], [v + 13, 34], [v + 62, 112], [v - 62, 112]], '#b08a94'); p.poly([[v + 3, 34], [v + 13, 34], [v + 62, 112], [v + 8, 112]], '#80688c'); p.flat(v, 34, 13, 3, '#ff8a4a'); p.rect(v - 7, 35, 3, 17, '#ffb04a').rect(v + 2, 35, 3, 25, '#ff9a4a'); for (let i = 0; i < 4; i++) { const a = (t * .08 + i / 4) % 1; g2.globalAlpha = 1 - a; puff(p, v + a * 24, 28 - a * 24, .35 + a * .7, '#fff0ec'); } g2.globalAlpha = 1;
  for (let x = 0; x < w; x += 9) p.ball(x, 108 + Math.sin(x) * 3, 9, 10 + Math.sin(x / 7) * 4, x % 2 ? '#5a9a74' : '#4a8a68', .2); for (let x = 8; x < w; x += 34) fern(p, x, 114, 15, '#5fb85e');
  p.rect(0, 112, w, 38, '#a87e6c').rect(0, 112, w, 3, '#ecd0a8').rect(0, 118, w, 1, '#6a4a50'); for (let i = 14; i < w; i += 40) { dn_ammonite(p, i, 134, 8, '#d8a070'); dn_foot(p, i + 20, 134, 6, '#6a4a50'); } return p;
}

/* ───────── Who visits from other times ───────── */
Object.assign(WARDROBE, {
  // cave cat: a cozy coat of big overlapping leaves with an amber button, and leaves on its head
  dn_leafy(p, x, y, fx, back) { const leaf = (X, Y, a, l, c) => { const dx = Math.sin(a), dy = Math.cos(a), q = ramp(c); for (const [m, k] of [[1.2, q[0]], [0, q[3]]]) p.poly([[X - dy * (2 + m), Y + dx * (2 + m)], [X + dx * l * .55 - dy * (2.4 + m), Y + dy * l * .55 + dx * (2.4 + m)], [X + dx * (l + m), Y + dy * (l + m)], [X + dx * l * .55 + dy * (2.4 + m), Y + dy * l * .55 - dx * (2.4 + m)], [X + dy * (2 + m), Y - dx * (2 + m)]], k); for (let i = 1; i < l - 2; i++) p.dot(X + dx * i, Y + dy * i, q[1]); }, A = '#6fc850', B = '#a8d850';
    for (const i of [-2, 2, -1, 1, 0]) leaf(x + i * 4.4, y + 3 + Math.abs(i) * .6, Math.PI - i * .42, 9 - Math.abs(i), i % 2 ? B : A); p.rect(x - 11, y + 2, 22, 2, '#9a6238'); if (!back) p.ball(x + fx, y + 3, 2, 2, '#ff7a5a', .5); const X = x + fx * .5; for (const [Y, n, sp, l] of [[31, 3, 2.6, 7], [26, 3, 2.7, 8], [20, 2, 3.6, 8]]) for (let i = -n; i <= n; i++) leaf(X + i * sp, y + Y, i * .1, l, (i + Y) % 2 ? A : B); if (!back) { p.ball(X, y + 23, 2.4, 2.6, '#ffa83a', .6); } },
  // a bone-shaped bow in the fur between the ears
  dn_bonebow(p, x, y, fx, back) { p.ball(x, y + 1, 5, 3.6, '#c8603a', .2); p.rect(x - 7, y - 2, 14, 3, '#fff4dc').rect(x - 7, y, 14, 1, '#d8c0a4'); for (const s of [-1, 1]) for (const d of [-2, 1]) p.ball(x + s * 8, y + d, 2.6, 2.4, '#fff4dc', .4); if (!back) { const X = x + fx * .5; for (let i = -2; i <= 2; i++) p.ball(X + i * 3, y + 20 + (2 - Math.abs(i)), 1.8, 1.8, i ? '#fff0d0' : '#5fd0c0', .4); } },
  // fossil hunter: a wide sun hat and a magnifying glass
  dn_digger(p, x, y, fx, back) { p.ball(x, y + 3, 17, 3.8, '#c89a5c', .2); p.ball(x, y - 1, 9.4, 6.6, '#dcb074', .2); p.rect(x - 9, y + 1, 18, 2, '#7a4a38'); if (!back) dn_ammonite(p, x + fx + 6, y, 3, '#fff0d0'); if (back) return; const X = x + 11, Y = y + 29; for (let i = 0; i < 6; i++) p.rect(X - 2 + i * .2, Y + 3 + i, 2, 1, '#8a4a34'); p.ball(X, Y, 4.8, 4.8, '#e0a040', .3); p.flat(X, Y, 3.2, 3.2, '#c8f4f8'); p.rect(X - 2, Y - 2, 2, 1, '#ffffff'); },
  // from the future: a glowing visor and a tiny antenna
  dn_visor(p, x, y, fx, back) { p.rect(x - 14, y + 5, 28, 2, '#dfe6f4'); p.rect(x + 11, y - 6, 1, 10, '#dfe6f4').ball(x + 11.5, y - 7, 2, 2, '#ff7ad0', .6); if (back) return; p.rect(x + fx - 12, y + 6, 24, 8, '#4a4a78').rect(x + fx - 11, y + 7, 22, 6, '#48e0e8').rect(x + fx - 11, y + 7, 22, 2, '#b0fff8').rect(x + fx - 7, y + 7, 3, 6, '#e0ffff'); for (const s of [-1, 1]) p.rect(x + fx + s * 6 - 1, y + 9, 2, 3, '#2a3a68'); },
  // the clockwork age: a tall hat with goggles and a gear
  dn_tophat(p, x, y, fx, back, c) { p.ball(x, y + 3, 14, 3, c, .1); p.rect(x - 8, y - 11, 16, 14, c[2]).rect(x - 8, y - 11, 4, 14, c[3]).rect(x + 5, y - 11, 3, 14, c[1]); p.flat(x, y - 11, 8, 2, c[3]); p.rect(x - 8, y - 2, 16, 3, '#d99a3c'); if (back) return; for (const s of [-1, 1]) { p.ball(x + fx * .6 + s * 4, y - 2, 4, 3.6, '#e0a040', .3); p.flat(x + fx * .6 + s * 4, y - 2, 2.6, 2.2, '#6fe0e8'); } p.poly([[x - 1, y - 10], [x + 8, y - 17], [x + 7, y - 9]], '#e8604a'); },
  // a cat inventor in a white coat, with safety goggles and a big stopwatch
  dn_watch(p, x, y, fx, back) { WARDROBE.goggles(p, x, y, fx, back, ramp('#e8703a')); if (back) return; const X = x + fx * .5; for (let i = 0; i < 6; i++) p.dot(X - 6 + i, y + 19 + i, '#d99a3c').dot(X + 6 - i, y + 19 + i, '#d99a3c'); p.ball(X, y + 28, 4.6, 4.6, '#e0a040', .3); p.flat(X, y + 28, 3.2, 3.2, '#fff8e8'); p.rect(X, y + 26, 1, 3, '#4a3a68').rect(X, y + 28, 2, 1, '#4a3a68'); },
  // a dinosaur cap with soft spikes
  dn_cap(p, x, y, fx, back, c) { for (const [d, h] of [[-6, -3], [0, -6], [6, -3]]) p.poly([[x + d - 3, y + h + 1], [x + d + 3, y + h + 1], [x + d, y + h - 6]], '#ffb84a'); p.ball(x, y + 1, 10, 6.4, c, .3); if (back) return; p.ball(x + fx, y + 4, 9, 3, c, .7); for (const s of [-1, 1]) { p.flat(x + fx + s * 5, y - 1, 2.2, 2.4, '#ffffff'); p.rect(x + fx + s * 5 - 1, y - 1, 2, 2, '#2a2440'); } p.dot(x + fx - 2, y + 3, '#2a2440').dot(x + fx + 1, y + 3, '#2a2440'); },
  // the dancing age: a flower headband
  dn_band(p, x, y, fx, back) { p.rect(x - 13, y + 3, 26, 3, '#ffcf4a').rect(x - 13, y + 3, 26, 1, '#fff0a0'); for (let i = -10; i < 12; i += 5) p.rect(x + i, y + 4, 2, 1, '#e8508a'); petals(p, x + 10, y + 3, 5, 3.2, 2.4, '#ff7ab0', '#fff0a0'); },
});
const DN_CLOTHES = [
  () => ({ hat: 'dn_leafy' }), () => ({ hat: 'dn_leafy' }),
  () => ({ wear: { k: 'dress', c: any('#e09040', '#c8a070'), d: '#7a4430', e: '#8a5a3c' }, hat: 'dn_bonebow' }),
  () => ({ wear: { k: 'vest', c: any('#8a8a54', '#a87848'), d: '#fff0d0', sleeve: '#f0dcb4' }, hat: 'dn_digger' }),
  () => ({ wear: { k: 'flight', c: any('#d8e0f4', '#a894e8'), d: '#48e0e8' }, hat: 'dn_visor' }),
  () => ({ wear: { k: 'coat', c: any('#8a3a4a', '#3a5a6a'), e: '#ffd05a' }, hat: 'dn_tophat', hatColor: any('#4a3a58', '#5a4038') }),
  () => ({ wear: { k: 'coat', c: '#eef2fa', e: '#8fa8c8' }, hat: 'dn_watch' }),
  () => ({ wear: { k: 'sweater', c: any('#5fae5a', '#4f9ab0'), d: '#ffe08a' }, hat: 'dn_cap', hatColor: any('#6fc860', '#5fb8c8') }),
  () => ({ wear: { k: 'floral', c: any('#8a5fd0', '#f08a3a'), d: '#fff0a0' }, hat: 'dn_band' }),
];
// Pretender 1: a baby dinosaur who still wears half of its eggshell
const dn_rawr = blender('dn_rawr', (p, o) => {
  const b = o.bob, c = '#74cf86', X = o.x + o.side, s0 = o.side > 0 ? -1 : 1, sp = '#ff9a4a'; for (let i = 0; i < 13; i++) p.ball(o.x + s0 * (8 + i * 1.2), 56 + b - i * i * .07, 5.4 - i * .32, 4.6 - i * .28, c, .1);
  for (const s of [-1, 1]) { p.ball(o.x + s * 6, 62 - Math.max(0, s * o.step) * 2, 5, 3, c); for (const d of [-2, 1]) p.rect(o.x + s * 6 + d, 63 - Math.max(0, s * o.step) * 2, 2, 1, '#fff4dc'); }
  if (!o.back) for (const y of [0, 1]) p.poly([[o.x - 3, 19 + b + y], [o.x + 3, 19 + b + y], [o.x, 12 + b + y]], sp);
  p.ball(o.x, 50 + b, 11, 11, c, .1); if (!o.back) p.flat(X * .5 + o.x * .5, 50 + b, 7, 8, '#f4f0b8'); p.ball(o.x, 55 + b, 11.6, 6.6, '#fff4dc', .2); for (let i = -10; i < 11; i++) p.rect(o.x + i, 50 + b + (Math.abs(i % 6) < 3 ? Math.abs(i % 6) : 6 - Math.abs(i % 6)) * 1.3, 1, 5, '#fff4dc'); p.flat(o.x - 5, 57 + b, 1.8, 1.4, '#58a89c'); p.flat(o.x + 5, 58 + b, 2, 1.4, '#58a89c');
  for (const s of [-1, 1]) p.ball(o.x + s * 10, 47 + b + s * o.step, 2.6, 4, c, .1);
  p.ball(o.x, 30 + b, 15, 12, c, .3); for (const [x, y] of [[-10, 24], [9, 22], [12, 28]]) p.flat(o.x + x, y + b, 1.8, 1.4, '#4aa86c');
  if (o.back) for (const [y, h] of [[24, 7], [33, 7], [43, 6]]) p.poly([[o.x - 4, y + b], [o.x + 4, y + b], [o.x, y - h + b]], sp);
  else { p.ball(X, 36 + b, 10.5, 6.6, mix(c, '#fff4d8', .3), .5); p.rect(X - 4, 33 + b, 2, 1, '#2f6a4a').rect(X + 2, 33 + b, 2, 1, '#2f6a4a'); for (const s of [-1, 1]) { const ex = X + s * 7; if (o.happy) p.rect(ex - 2, 27 + b, 1, 2, '#2a2440').rect(ex - 1, 26 + b, 3, 1, '#2a2440').rect(ex + 2, 27 + b, 1, 2, '#2a2440'); else if (o.blink) p.rect(ex - 2, 29 + b, 4, 1, '#2a2440'); else { p.flat(ex, 27.5 + b, 2.8, 3.6, '#2a2440'); p.rect(ex - 2, 25 + b, 2, 2, '#ffffff').rect(ex, 29 + b, 2, 1, '#8ff0b0'); } p.rect(X + s * 11 - 1, 32 + b, 3, 2, '#ff9ab0'); }
    if (o.happy) { p.flat(X, 40 + b, 5, 3, '#8a3a58'); p.rect(X - 2, 41 + b, 4, 1, '#ff8fa8').rect(X - 3, 38 + b, 2, 1, '#ffffff').rect(X + 2, 38 + b, 2, 1, '#ffffff'); } else { p.rect(X - 5, 38 + b, 1, 1, '#2f6a4a').rect(X - 4, 39 + b, 8, 1, '#2f6a4a').rect(X + 4, 38 + b, 1, 1, '#2f6a4a').rect(X - 3, 40 + b, 2, 1, '#ffffff'); } penWhiskers(p, X, 36 + b, 9, '#2a2440'); }
  clipEars(p, o.x, 21 + b, 12, '#8a5fc0');
}, ['Me-RAWR! Oops. Meow!', 'Rawr means purr.', 'My ears are real cat.', 'Tiny cat. Big stomp!'], 'hum', 1.2);
// Pretender 2: a wind-up clock that wandered out of the time machine
const dn_tock = blender('dn_tock', (p, o) => {
  const b = o.bob, X = o.x + o.side, c = '#e0a040'; for (const s of [-1, 1]) { p.rect(o.x + s * 7 - 1, 54, 3, 8 - Math.max(0, s * o.step) * 2, '#8a5a34'); p.ball(o.x + s * 8, 63 - Math.max(0, s * o.step) * 2, 4.4, 2.6, '#c8504a', .2); }
  const s0 = o.side > 0 ? -1 : 1; for (let i = 0; i < 12; i++) p.rect(o.x + s0 * (13 + i * .7 + Math.sin(i / 3) * 2), 52 + b - i * 1.4, 2, 2, i % 3 ? '#b8c4d8' : '#e8f0ff'); p.ball(o.x + s0 * 22, 34 + b, 3, 3, '#ffd05a', .4);
  for (const s of [-1, 1]) { p.rect(o.x + s * 18 - 1, 42 + b + s * o.step, 3, 7, '#8a5a34'); p.ball(o.x + s * 18.5, 50 + b + s * o.step, 3, 2.6, '#fff4e4', .4); }
  p.ball(o.x, 40 + b, 18, 17.5, c, .3); if (o.back) { p.flat(o.x, 40 + b, 14, 13.6, '#c07f34'); for (const s of [-1, 1]) { p.ball(o.x + s * 5, 37 + b, 5, 4.6, '#ffd878', .3); p.flat(o.x + s * 5, 37 + b, 2, 1.8, '#a86a2c'); } p.rect(o.x - 1, 37 + b, 3, 9, '#ffd878').ball(o.x, 46 + b, 3, 3, '#8a5a34'); }
  else { p.flat(X * .6 + o.x * .4, 40 + b, 14.6, 14, '#6a3c34'); p.flat(X * .6 + o.x * .4, 40 + b, 13.8, 13.2, '#fff6e0'); const F = Math.round(X * .6 + o.x * .4); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.rect(F + Math.cos(a) * 11.6 - 1, 40 + b + Math.sin(a) * 11.2 - 1, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#c8504a'); }
    for (const s of [-1, 1]) { const ex = X + s * 5; if (o.happy) p.rect(ex - 2, 36 + b, 1, 2, '#2a2440').rect(ex - 1, 35 + b, 2, 1, '#2a2440').rect(ex + 1, 36 + b, 1, 2, '#2a2440'); else if (o.blink) p.rect(ex - 2, 37 + b, 4, 1, '#2a2440'); else { p.flat(ex, 36 + b, 2.2, 3, '#2a2440'); p.rect(ex - 1, 34 + b, 1, 2, '#ffffff'); } } p.rect(X - 1, 41 + b, 3, 2, '#ff8fa8').rect(X - 4, 45 + b, 3, 1, '#2a2440').rect(X + 2, 45 + b, 3, 1, '#2a2440').rect(X - 1, 44 + b, 3, 1, '#2a2440'); penWhiskers(p, X, 42 + b, 6); }
  clipEars(p, o.x, 25 + b, 12, '#5a4a78');
}, ['Tick... tock... mew?', 'It is meow o\'clock!', 'Purr. Purr. DING!'], 'bell', .8);

MORE_CAFES[18] = {
  name: 'Dino time café', blurb: 'A time machine lab in a jungle cave', W: 600, start: 300,
  jars: ['milk', 'dn_amber', 'dn_mint', 'dn_lava', 'dn_egg', 'dn_mango', 'dn_ginkgo', 'dn_swirl', 'dn_crystal'].map((k, i) => ({ k, x: 364 + i % 3 * 38, y: 42 + Math.floor(i / 3) * 33 })),
  tables: [[104, 206], [196, 257], [300, 212], [404, 257], [506, 206]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 552, station: 486, counter: { x: 206, l: 146, r: 266 }, homes: { taker: { x: 112, y: 144 }, gather: { x: 330, y: 146 }, mixer: { x: 514, y: 138 }, server: { x: 162, y: 146 }, finisher: { x: 250, y: 138 } },
  blocks: [[504, 114, 96, 14], [146, 114, 120, 15]], door: { x: 50, y: 125, back: true }, lanterns: [[338, 12], [466, 4], [104, 14]], windowLight: [[218, 56, 110], [150, 60, 60], [290, 60, 60], [50, 70, 60]],
  plants: [[50, 70, 64, '#5fc8e0'], [552, 34, 36, '#e09a40'], [486, 46, 40, '#4aa8a8'], [50, 248, 54, '#c89a70'], [552, 250, 54, '#c89a70']],
  recipes: [
    { id: 'dn_hatch', name: 'Hatching Cocoa', items: ['dn_egg', 'milk', 'dn_amber'], cup: 'dn_shell', top: 'dn_gummy', color: '#b87048', from: 0 },
    { id: 'dn_longsip', name: 'Long-Neck Mint', items: ['dn_mint', 'milk', 'dn_amber'], cup: 'dn_hourglass', top: 'dn_biscuit', color: '#7fe0a0', ice: 2, from: 2 },
    { id: 'dn_puffer', name: 'Puffing Volcano', items: ['dn_lava', 'dn_egg', 'milk'], cup: 'dn_beaker', top: 'dn_volcano', color: '#f0583e', from: 5 },
    { id: 'dn_cavecuddle', name: 'Cave Cat Cuddle', items: ['dn_swirl', 'dn_swirl', 'milk', 'dn_egg', 'dn_amber'], cup: 'dn_log', top: 'dn_biscuit', color: '#d99a5a', from: 9 },
    { id: 'dn_glide', name: 'Pterosaur Punch', items: ['dn_mango', 'dn_mango', 'dn_lava', 'dn_mint', 'dn_amber'], cup: 'dn_hourglass', top: 'dn_gummy', color: '#ffa03a', ice: 2, from: 13 },
    { id: 'dn_ticktock', name: 'Tick Tock Tea', items: ['dn_ginkgo', 'dn_ginkgo', 'dn_crystal', 'dn_mango', 'dn_mint', 'dn_amber', 'milk'], cup: 'dn_log', top: 'dn_clock', color: '#f0d050', from: 18 },
    { id: 'dn_backintime', name: 'Back in Time', items: ['dn_crystal', 'dn_ginkgo', 'dn_swirl', 'dn_mango', 'dn_egg', 'dn_lava', 'dn_mint', 'dn_amber', 'milk'], cup: 'dn_beaker', top: 'dn_clock', color: '#9a7af0', from: 23 },
  ],
  cups: ['dn_shell', 'dn_log', 'dn_hourglass', 'dn_beaker'], tops: ['dn_biscuit', 'dn_gummy', 'dn_volcano', 'dn_clock'],
  guests: [cats(DN_CLOTHES, 5, ['Purrr...', 'What year is it?', 'I found a fossil!', 'Mew from the future!', 'Hello, long-neck!']), dn_rawr, dn_tock],
  shop: ['dn_mango', 'dn_ginkgo', 'dn_swirl', 'dn_crystal'],   // ingredients to buy, cheapest first
  crew: {   // the time lab team
    taker: { animal: 'cat', fur: 'orange', pattern: 'tabby', hat: 'dn_leafy' },
    gather: { animal: 'cat', fur: 'brown', pattern: 'tabby', fluff: 1, wear: { k: 'vest', c: '#8a8a54', d: '#fff0d0', sleeve: '#f0dcb4' }, hat: 'dn_digger', eyes: '#ffc85a' },
    mixer: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'coat', c: '#eef2fa', e: '#8fa8c8' }, hat: 'dn_watch' },
    server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'coat', c: '#8a3a4a', e: '#ffd05a' }, hat: 'dn_tophat', hatColor: '#4a3a58', eyes: '#9be86a' },
    finisher: { animal: 'cat', fur: 'grey', pattern: '', wear: { k: 'flight', c: '#a894e8', d: '#48e0e8' }, hat: 'dn_visor' },
  },
  paint: () => ({ room: dn_paintCave(), table: dn_paintTable(), cauldron: dn_paintCauldron(), front: dn_paintFront(), ...dn_paintLand() }), view: dn_drawView, bar: dn_bar, fire: 'coals', brew: '#7fe07a',
  // the portal swirls, the clock runs backwards, and the lab's lights and needles move
  live(g, p, t, tour) {
    for (let k = 0; k < 3; k++) for (let i = 0; i < 26; i++) { const u = i / 26, a = -t * .9 + k * TAU / 3 + u * 4.4; p.rect(50 + Math.cos(a) * 26 * u, 69 + Math.sin(a) * 33 * u, u > .5 ? 2 : 1, u > .5 ? 2 : 1, ['#ffffff', '#c8b0ff', '#a8fff0'][k]); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU - Math.PI / 2, on = tour > 0 ? Math.sin(t * 8 + i * 2) > 0 : Math.floor(t * 2) % 12 === i; p.ball(50 + Math.cos(a) * 32.5, 69 + Math.sin(a) * 39, 2, 2, on ? '#fff4a0' : '#d9583c', on ? 1 : .2); }
    for (const [r, s, c] of [[8, -.8, '#c8384a'], [6, -.09, '#4a3a68']]) for (let i = 0; i < r; i++) p.rect(50 + Math.sin(t * s) * i, 18 - Math.cos(t * s) * i, 1, 1, c); p.rect(49, 17, 2, 2, '#d99a3c');
    dn_needle(p, 478, 28, 5, -1.57 + Math.sin(t * 1.3) * .9); dn_needle(p, 494, 28, 5, -1.2 + Math.sin(t * 2.7) * .4 + Math.sin(t * .6) * .5);
    for (let i = 0; i < 26; i++) p.rect(473 + i, 44 + Math.sin(i * .6 - t * 4) * 3 * Math.sin(i / 26 * Math.PI), 1, 1, '#7fffb0'); for (let i = 0; i < 6; i++) p.rect(472 + i % 3 * 5, 55 + (i / 3 | 0) * 6, 3, 3, Math.sin(t * (1.4 + i * .5) + i * 2) > 0 ? ['#ff7a6a', '#ffe08a', '#8fe86a', '#6fe8f0', '#ff9ad0', '#ffb84a'][i] : '#2a5058'); p.rect(489, 58 + Math.round(Math.sin(t * .4) * 3), 6, 3, '#ff8a5a').rect(496, 60 - Math.round(Math.sin(t * .3) * 3), 6, 3, '#ffe08a');
  },
  drawCandle(p, x, y, t) { const c = Math.sin(t * 2 + x) > 0 ? '#ffc04a' : '#ffb03a'; p.poly([[x - 3, y + 3], [x - 4, y - 3], [x - 1, y - 8], [x + 2, y - 4], [x + 2, y + 3]], c); p.poly([[x - 3, y + 3], [x - 4, y - 3], [x - 1, y - 8], [x - 1, y + 3]], '#fff0a8'); p.rect(x + 2, y - 1, 2, 4, '#f08a2c'); },     // a glowing piece of amber
  drawLamp(p, x, y, s) { p.rect(x, 0, 1, y + 2, '#5a3a34'); p.rect(x + s - 3, y + 1, 7, 4, '#d99a3c').rect(x + s - 3, y + 1, 7, 1, '#ffe08a'); p.ball(x + s + .5, y + 10, 5, 6.5, '#ffb03a', 1); p.rect(x + s - 1, y + 7, 2, 4, '#fff8d8').rect(x + s + 1, y + 11, 2, 1, '#a85a2a'); },
  // golden dust drifts in from the jungle, and a dragonfly comes to look around
  air(g, p, t) { for (let i = 0; i < 18; i++) { g.globalAlpha = .3 + .35 * Math.sin(t * .8 + i * 2) ** 2; p.rect(16 + (i * 67 + t * (2 + i % 3)) % 570, 118 + (i * 41) % 134 + Math.sin(t * .6 + i) * 6, 1 + (i & 1), 1, i % 3 ? '#ffeaa8' : '#a8f4e0'); } g.globalAlpha = 1; const x = 330 + Math.sin(t * .31) * 190, y = 150 + Math.sin(t * .73) * 14, w = Math.sin(t * 22) > 0 ? 1 : 0, d = Math.cos(t * .31) > 0 ? 1 : -1; g.globalAlpha = .8; for (const [k, l] of [[0, 9], [-3, 7]]) for (let i = 1; i < l; i++) { const X = x + d * k - d * i * .55, W = i > l - 3 ? 1 : 2; p.rect(X, y - i * (.8 + w * .25), W, 1, i % 3 ? '#e8ffff' : '#9fe0f0').rect(X, y + 1 + i * (.35 + w * .3), W, 1, i % 3 ? '#d0f4fc' : '#8fd0e8'); } g.globalAlpha = 1; for (let i = 0; i < 13; i++) p.rect(x - d * i, y + i * .15, 1, i < 4 ? 2 : 1, i % 3 ? '#2fa8a8' : '#8fffe8'); p.ball(x + d * 2, y + .5, 2.4, 2.2, '#ff7a4a', .4); },
  ambient: '#b4a2ac', warm: .72, sky: '#d8f0c8', floor: '#987a68', lampLight: '#ffb040', lampPool: '#d9903c', candleLight: '#ffc860', candlePool: '#b87a38', lampGlow: .28, fly: null,
  rush: { come: 'Rush hour! A time tour is here.', go: 'The time tour is zooming home. Great work!', fx: 'bell' },
  // bouncy, woody notes with a soft clock ticking, jungle bugs, a puffing volcano and faraway long-neck songs
  sound: { chords: [[50, 57, 62], [48, 55, 64], [53, 60, 65], [55, 59, 62]], scale: [62, 64, 65, 67, 69, 72, 74, 76, 77], step: .34, every: 9, arp: true, lead: ['triangle', .7, .045], busy: [.5, .16], wind: .04,
    nature(S, A, t, b) { if (b % 2 === 0) S.hiss('nature', t, .02, .035, b % 4 ? 2600 : 3300, 6); if (b % 18 === 0) wave(S, A, t, 90, 320, 3.5, .1); if (b % 36 === 20 && Math.random() < .7) { S.tone('nature', 190, t, 1.1, .03, 'sine', 270); S.tone('nature', 270, t + 1, 1.4, .026, 'sine', 160); } if (b % 9 === 5 && Math.random() < .6) for (let i = 0; i < 3; i++) S.tone('nature', 2300 + i * 220, t + i * .07, .05, .009); } },
};
