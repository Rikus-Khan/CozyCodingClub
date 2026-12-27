'use strict';
/* Cat Potion Café: café 16, a grand old train station in autumn. */

/* ───────── Ingredients, toppings and cups. Everything here starts with tr_ so it never clashes with another café ───────── */
Object.assign(ICONS, {
  // a tin of tea with a little steam engine color band and a scoop of leaves
  tr_tea(p) { p.rect(3, 6, 14, 13, '#2f6b5a').rect(3, 6, 3, 13, '#5f9f84').rect(14, 6, 3, 13, '#1f4a44'); p.rect(3, 9, 14, 6, '#f8e6b8').rect(3, 9, 14, 1, '#ffd05a').rect(3, 14, 14, 1, '#d99a34'); leafShape(p, 7, 13, .8, -.25, '#4f9a4a'); p.rect(2, 3, 16, 4, '#e0a83c').rect(2, 3, 16, 1, '#fff0b0').rect(8, 1, 4, 2, '#c98a2c'); },
  tr_toffee(p) { for (const [x, y] of [[1, 11], [10, 12], [5, 3]]) { p.rect(x, y + 2, 9, 6, '#c8742c').rect(x + 1, y, 8, 3, '#f4b45a').rect(x + 1, y, 6, 1, '#ffe2a0').rect(x + 7, y + 3, 2, 5, '#8f4a24').rect(x + 1, y + 4, 2, 2, '#e89a48'); } },
  tr_apple(p) { p.ball(7, 12, 5.6, 6.4, '#e0483c', .3); p.ball(13, 12, 5.6, 6.4, '#d83a38', .1); p.flat(10, 7, 3, 1.4, '#9a2c34'); p.rect(10, 2, 1, 5, '#6b4438'); leafShape(p, 11, 4, .7, -.2, '#7ab84a'); p.rect(4, 9, 2, 3, '#ffc4a8').rect(5, 8, 2, 1, '#ffe4d0'); p.flat(14, 14, 2, 3, '#f0a040'); },
  tr_pear(p) { p.ball(10, 13, 6.4, 5.8, '#d8c848', .2); p.ball(10, 7.5, 3.6, 4.4, '#e4d85c', .3); p.rect(10, 1, 1, 4, '#6b4438'); leafShape(p, 11, 3, .7, .05, '#6faa48'); p.flat(13, 14, 2, 3, '#e89a48'); p.rect(6, 11, 1, 4, '#fffbd0').dot(8, 6, '#fffbd0'); },
  tr_bramble(p) { leafShape(p, 10, 5, -.8, -.1, '#5f9a44'); leafShape(p, 10, 5, .8, -.1, '#7ab852'); for (const [X, Y] of [[6, 11], [14, 12]]) for (const [x, y] of [[-2, -2], [1, -3], [3, -1], [-3, 1], [0, 0], [3, 2], [-1, 3], [2, 4], [0, 6]]) { p.ball(X + x, Y + y, 1.9, 1.9, '#6a3a90', .3); p.dot(X + x - 1, Y + y - 1, '#d0a8f0'); } },
  tr_chestnut(p) { p.ball(13, 8, 5.4, 5, '#8a4428', .2); p.flat(13, 11.5, 4, 1.6, '#e8c08a'); p.ball(6.5, 13, 5.6, 5.2, '#a0522d', .3); p.flat(6.5, 16.6, 4.2, 1.6, '#f0cc98'); p.poly([[5, 9], [8, 9], [6.5, 6]], '#7a3a24'); p.rect(3, 11, 2, 3, '#e8a068').rect(10, 6, 2, 2, '#d98a5a'); p.rect(6, 11, 1, 3, '#ffe0a8').rect(5, 12, 3, 1, '#ffe0a8'); },
  tr_pumpkin(p) { p.ball(4.5, 12, 4, 5.6, '#d9682a'); p.ball(15.5, 12, 4, 5.6, '#d06028'); p.ball(7.5, 12, 4, 6.4, '#ef8432', .1); p.ball(12.5, 12, 4, 6.4, '#ef8432'); p.ball(10, 12, 3.2, 6.6, '#ff9c40', .4); p.rect(9, 3, 3, 4, '#5f8a44').rect(11, 2, 3, 2, '#7aa852'); leafShape(p, 8, 5, -.6, -.1, '#6faa48'); },
  // toppings
  tr_ticket(p) { p.poly([[2, 9], [16, 3], [19, 11], [5, 17]], '#e8b468'); p.poly([[3, 9], [15, 4], [16, 6], [4, 11]], '#ffe0a0'); p.poly([[7, 10], [13, 7.6], [14.4, 11], [8.4, 13.4]], '#fff4dc'); p.ball(10.8, 10.6, 1.6, 1.4, '#d9584a', .4); p.rect(3, 11, 2, 2, '#b87c3c').rect(17, 6, 2, 2, '#b87c3c'); },
  tr_steam(p) { p.ball(6, 13, 5, 4.4, '#fff0f4', .7); p.ball(14, 13, 5, 4.4, '#f0e4f4', .5); p.ball(10, 9, 5.6, 5, '#fff8fa', .8); p.ball(14, 5, 3, 2.6, '#fff8fa', .8); p.ball(17, 2, 1.6, 1.4, '#ffffff', .8); p.rect(6, 15, 9, 1, '#d8c4dc'); },
  tr_maple(p) { p.poly([[10, 1], [12, 6], [16, 4], [15, 8], [19, 9], [15, 13], [15, 15], [5, 15], [5, 13], [1, 9], [5, 8], [4, 4], [8, 6]], '#e8823a'); p.poly([[10, 3], [10, 14], [6, 13], [3, 9], [6, 9], [5, 6], [8, 8]], '#f8ac58'); p.rect(10, 5, 1, 14, '#fff0cc').rect(6, 10, 9, 1, '#fff0cc').rect(7, 9, 1, 1, '#fff0cc').rect(13, 9, 1, 1, '#fff0cc'); },
});
Object.assign(MORE_NAMES, { milk: 'warm milk', tr_tea: 'station tea', tr_toffee: 'butter toffee', tr_apple: 'orchard apples', tr_pear: 'golden pears', tr_bramble: 'blackberries', tr_chestnut: 'roast chestnuts', tr_pumpkin: 'pumpkin', tr_ticket: 'a ticket biscuit', tr_steam: 'steam puff fluff', tr_maple: 'a maple leaf cookie', tr_chimney: 'chimney cup', tr_lamp: 'lantern glass' });
Object.assign(CUP_SHAPE, {
  tr_chimney: t => t < .12 ? .29 : t > .82 ? .29 + (t - .82) * .5 : .2 + (t - .12) * .06,      // like the chimney on an engine
  tr_lamp: t => t < .12 ? .27 : t > .86 ? .24 : .2 + .19 * Math.sin((t - .12) / .74 * Math.PI) ** .8,   // round like a railway lamp
});
Object.assign(CUP_LINE, { tr_chimney: .8, tr_lamp: .74 });
Object.assign(CUP_TINT, { tr_chimney: ['#ffe6a8', '#e0b060', '#a86a2c'], tr_lamp: ['#e0fff0', '#a8dcc8', '#4f9a84'] });

/* ───────── Tiny letters for the signs, 3 pixels wide. Each number is one row of dots ───────── */
const tr_FONT = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '61247', 3: '61216', 4: '55711', 5: '74616', 6: '74757', 7: '71222', 8: '75757', 9: '75717', ':': '02020' };
const tr_text = (p, s, x, y, c) => { [...s].forEach((ch, i) => { const f = tr_FONT[ch]; if (f) [...f].forEach((row, j) => { for (let k = 0; k < 3; k++) if (+row & 4 >> k) p.dot(x + i * 4 + k, y + j, c); }); }); };

/* ───────── The trains ───────── */
const tr_head = (p, x, y, c) => { p.poly([[x - 4, y - 2], [x - 3, y - 7], [x, y - 3]], c); p.poly([[x + 4, y - 2], [x + 3, y - 7], [x, y - 3]], c); p.ball(x, y, 4, 3.4, c, .3); p.dot(x - 2, y - 1, '#2a1a30').dot(x + 1, y - 1, '#2a1a30').dot(x, y + 1, '#ea7a90'); };
// A steam engine that faces left, with its coal wagon behind
function tr_engine(body, trim) {
  const p = new Px(122, 46), q = ramp(body), gold = '#ffcf5a';
  p.rect(6, 32, 112, 4, '#3a2c40').rect(6, 32, 112, 1, trim);
  p.poly([[14, 13], [23, 13], [21, 6], [16, 6]], '#3a3448').rect(13, 3, 11, 3, '#54496a').rect(13, 3, 11, 1, '#8a80a0').rect(16, 7, 1, 6, '#7a7092');
  p.rect(8, 13, 20, 19, '#3f384e').rect(8, 14, 20, 2, '#7a7092').rect(8, 28, 20, 4, '#2a2438').rect(6, 15, 3, 15, '#54496a').rect(4, 21, 3, 3, gold);
  for (let y = 0; y < 18; y++) p.rect(28, 14 + y, 42, 1, q[y < 1 ? 3 : y < 4 ? 4 : y < 7 ? 3 : y < 12 ? 2 : 1]); for (const x of [28, 42, 56]) p.rect(x, 14, 2, 18, gold).rect(x, 26, 2, 6, '#c98a34');
  p.ball(37, 13, 5, 5, gold, .3); p.rect(32, 14, 10, 1, '#c98a34'); p.rect(51, 9, 3, 5, gold).rect(50, 8, 5, 2, '#fff0b0'); p.rect(30, 21, 40, 1, trim);
  p.rect(68, 9, 24, 24, q[2]).rect(68, 9, 2, 24, q[3]).rect(89, 9, 3, 24, q[1]).rect(66, 5, 29, 4, '#3f384e').rect(66, 5, 29, 1, '#8a80a0'); p.rect(73, 11, 14, 12, '#4a2f3a').rect(74, 12, 12, 11, '#ffdf9a'); tr_head(p, 80, 19, '#8f97b5'); p.rect(76, 11, 8, 2, '#3f5f8f'); p.rect(72, 26, 17, 5, trim).rect(73, 27, 15, 3, q[2]);
  p.rect(95, 16, 23, 16, q[2]).rect(95, 16, 23, 1, q[4]).rect(115, 16, 3, 16, q[1]).rect(97, 21, 18, 7, trim).rect(98, 22, 16, 5, q[1]); for (let i = 0; i < 7; i++) p.ball(98 + i * 3, 15 - i % 2 * 2, 2.6, 2.2, '#2f2a3c', .3); p.rect(91, 28, 5, 3, '#2a2438');
  p.rect(3, 30, 4, 6, '#d9483c').rect(1, 31, 2, 4, '#8a80a0').poly([[6, 36], [14, 36], [6, 41]], '#8a3434'); return p.outline().c;
}
function tr_coach(low, high) {
  const p = new Px(96, 42), q = ramp(low); p.rect(2, 9, 92, 25, q[2]).rect(2, 9, 92, 11, high).rect(2, 20, 92, 1, '#ffd05a').rect(2, 32, 92, 2, q[0]).rect(2, 21, 92, 1, q[3]); p.rect(0, 5, 96, 4, '#5a4a58').rect(2, 4, 92, 1, '#8f7c88').rect(0, 9, 96, 1, '#2f2438');
  ['#f0a050', '#f4f0f6', '#4b4561', '#f5dfb8', '#8f97b5'].forEach((c, i) => { const x = 6 + i * 17.4; p.rect(x, 11, 14, 11, '#4a2f3a').rect(x + 1, 12, 12, 9, '#ffe2a0'); tr_head(p, x + 7, 20, c); p.rect(x, 21, 14, 2, q[1]).rect(x + 1, 12, 2, 4, '#d9685a').rect(x + 11, 12, 2, 4, '#d9685a').rect(x + 2, 26, 10, 4, q[1]).rect(x + 2, 26, 10, 1, q[3]); });
  p.rect(6, 34, 84, 2, '#2a2438'); return p.outline().c;
}
// The whole train. x is its nose and y is the rail. The wheels turn exactly as far as it rolls
function tr_train(g, p, engine, coach, x, y, t, coaches, moving) {
  x = Math.round(x); if (x > 640 || x < -122 - coaches * 96) return; const a = x / 7;
  for (let i = 0; i < 9; i++) { const k = (t * (moving ? .55 : .24) + i / 9) % 1; g.globalAlpha = (1 - k) * .8; p.flat(x + 18 + k * (moving ? 62 : 16) + Math.sin(i * 2.4) * 3, y - 44 - k * 26, 3 + k * 9, 2.4 + k * 6, i % 3 ? '#ffffff' : '#f0dfe0'); } g.globalAlpha = 1;
  const wheel = (X, r, c) => { if (X < 100 || X > 480) return; const Y = y - r; p.flat(X, Y, r, r, '#2a2036'); p.flat(X, Y, r - 1.4, r - 1.4, c); for (let i = 0; i < 3; i++) { const b = a * 7 / r + i * TAU / 6, u = Math.cos(b) * (r - 2), v = Math.sin(b) * (r - 2); for (let j = -2; j <= 2; j++) p.dot(X + u * j / 2, Y + v * j / 2, '#4a3548'); } p.rect(X - 1, Y - 1, 2, 2, '#ffd98a'); };
  for (let i = 0; i < coaches; i++) { const X = x + 121 + i * 95; for (const k of [15, 27, 69, 81]) wheel(X + k, 4, '#a8707a'); g.drawImage(coach, X, y - 41); }
  g.drawImage(engine, x, y - 44); for (const k of [14, 25, 101, 112]) wheel(x + k, 4.4, '#d9685a'); for (const k of [42, 58, 74]) wheel(x + k, 7.4, '#d9685a');
  const u = Math.cos(a) * 4, v = Math.sin(a) * 4; p.rect(x + 40 + u, y - 8 + v, 36, 2, '#dfe0ec').rect(x + 20, y - 9, 12, 5, '#6a6080').rect(x + 30, y - 7, 14 + u, 1, '#dfe0ec');
  if (!moving) for (let i = 0; i < 4; i++) { const k = (t * .6 + i / 4) % 1; g.globalAlpha = (1 - k) * .7; p.flat(x + 20 - k * 22, y - 3 - k * 3, 2 + k * 6, 1.6 + k * 3, '#ffffff'); } g.globalAlpha = 1;
}
// The everyday train: it waits, puffs away to the left, and later another one rolls in from the right
function tr_place(t) { const s = t % 46, stop = 150; return s < 13 ? [stop, false] : s < 25 ? [stop - (s - 13) ** 2 * 3.4, true] : s < 35.5 ? [900, true] : [stop + (46 - s) ** 2 * 4.8, true]; }

/* ───────── The view: autumn hills, a long stone bridge and the platform ───────── */
function tr_tree(p, x, y, s, c, R) { p.rect(x - 1, y - s * .5, Math.max(2, s * .16), s * .5, '#6b4438'); for (const [a, b, r] of [[-.3, .7, .34], [.32, .66, .32], [0, 1, .4], [-.12, .58, .34], [.14, .86, .3]]) p.ball(x + a * s, y - b * s, r * s, r * s * .86, c, .25); for (let i = 0; i < s; i++) p.dot(x + (R() - .5) * s * 1.1, y - s * (.45 + R() * .75), ramp(c)[R() > .5 ? 4 : 1]); }
function tr_land() {
  const w = 664, sky = new Px(w, 116), farP = new Px(w, 116), mid = new Px(w, 116), near = new Px(w, 116), R = seeded(1616);
  fade(sky, 0, 0, w, 90, ['#6fa8dc', '#8fc0e6', '#b8d8ea', '#e4e2d0', '#ffdca8', '#ffc88a']); sky.ball(452, 38, 7, 7, '#fff6cc', 1);
  for (let x = 0; x < w; x++) { const a = 47 - Math.sin(x / 47) * 7 - Math.sin(x / 19 + 1) * 2.4, b = 56 - Math.sin(x / 36 + 2) * 5 - Math.sin(x / 13) * 1; farP.rect(x, a, 1, 70, '#a99ac8').rect(x, a, 1, 1, '#d8c8e0'); if ((x + (a | 0)) % 3 === 0) farP.dot(x, a + 3, '#b8a8d0'); farP.rect(x, b, 1, 60, '#c89a90').rect(x, b, 1, 1, '#f0c8a0'); if ((x * 7) % 11 < 3) farP.rect(x, b + 3 + x % 5, 2, 1, '#d9ac90'); }
  // the long stone bridge
  farP.rect(0, 42, w, 5, '#e4c4b0').rect(0, 41, w, 1, '#fff0d8').rect(0, 46, w, 1, '#8a6880'); for (let x = 4; x < w; x += 20) { farP.rect(x, 47, 5, 29, '#d8b4a4').rect(x, 47, 1, 29, '#fae0c8').rect(x + 4, 47, 1, 29, '#94748a'); for (let i = 0; i < 15; i++) { const h = 6 - Math.sqrt(Math.max(0, 1 - ((i - 7) / 7.5) ** 2)) * 6; farP.rect(x + 5 + i, 47, 1, h, '#c49e98'); } }
  // golden hills with hedges, cottages and sheep
  for (let x = 0; x < w; x++) { const y = 64 - Math.sin(x / 31 + .6) * 4 - Math.sin(x / 12) * 1; mid.rect(x, y, 1, 60, '#d8a848').rect(x, y, 1, 1, '#ffe08a'); if (x % 4 < 2) mid.rect(x, y + 4, 1, 1, '#eec468').rect(x, y + 9, 1, 1, '#b88a3c'); if (Math.sin(x / 9) > .2) mid.rect(x, y + 6 + Math.sin(x / 20) * 2, 1, 2, '#8a7a3c'); }
  for (const [x, y] of [[176, 66], [196, 68], [404, 65], [426, 67], [560, 66]]) { mid.rect(x, y - 7, 13, 8, '#fff0d8').rect(x + 9, y - 7, 4, 8, '#d8b8a8').poly([[x - 2, y - 7], [x + 4, y - 13], [x + 11, y - 13], [x + 15, y - 7]], '#b8503c'); mid.rect(x + 10, y - 15, 3, 4, '#8a4a44').rect(x + 2, y - 5, 3, 3, '#5a6a90').rect(x + 6, y - 4, 2, 5, '#7a4a3c'); }
  for (let i = 0; i < 40; i++) { const x = R() * w; tr_tree(mid, x, 68 - Math.sin(x / 31 + .6) * 4, 7 + R() * 5, ['#e8803a', '#d9543a', '#f0b040', '#c8703a', '#9a9a48'][i % 5], R); }
  for (const x of [214, 222, 233, 446, 456]) { const y = 68; mid.ball(x, y, 3, 2.2, '#fff6e8', .5); mid.rect(x - 4, y - 1, 2, 2, '#4a3a4a').dot(x - 1, y + 2, '#4a3a4a').dot(x + 1, y + 2, '#4a3a4a'); }
  // big trees and a fence right behind the rails
  for (let x = -6, i = 0; x < w; x += 34 + R() * 52, i++) tr_tree(near, x, 78, 15 + R() * 13, ['#ef7a34', '#f4b43c', '#d8483a', '#e89a3a', '#c85a34'][i % 5], R);
  for (let x = 0; x < w; x++) { const y = 74 - Math.sin(x / 9) * .8; near.rect(x, y, 1, 10, '#8a9a44').rect(x, y, 1, 1, '#c0c860'); } for (let x = 0; x < w; x += 5) near.rect(x, 69, 2, 8, '#fff6e4').rect(x, 76, 2, 1, '#c8b0a8'); near.rect(0, 71, w, 1, '#fff6e4').rect(0, 74, w, 1, '#d8c4b8');
  // stones, sleepers and rails, then the platform
  near.rect(0, 77, w, 14, '#8a7a80'); for (let i = 0; i < 700; i++) near.rect(R() * w, 77 + R() * 13, 2, 1, R() > .5 ? '#b0a0a0' : '#6a5a68'); for (const y of [80, 87]) { for (let x = 0; x < w; x += 8) near.rect(x, y - 1, 5, 3, '#6b4438'); near.rect(0, y - 1, w, 1, '#dfe0ec').rect(0, y, w, 1, '#6a6080'); }
  const plat = new Px(w, 116); plat.rect(0, 90, w, 26, '#c8b0a4').rect(0, 90, w, 3, '#fff6e4').rect(0, 93, w, 1, '#8a7078').rect(0, 95, w, 2, '#ffd05a'); for (let y = 98, r = 0; y < 116; y += 6, r++) for (let x = -(r % 2) * 7; x < w; x += 14) plat.rect(x, y, 13, 5, R() > .5 ? '#d8c2b4' : '#ccb4a8').rect(x, y, 13, 1, '#ecdccc'); for (let i = 0; i < 120; i++) plat.rect(R() * w, 94 + R() * 20, 2, 1, ['#ef7a34', '#f4b43c', '#d8483a'][i % 3]);
  return { tr_sky: sky.c, tr_far: farP.c, tr_mid: mid.c, tr_near: near.c, tr_plat: plat.c, tr_green: tr_engine('#3a7f5c', '#ffe6a8'), tr_red: tr_engine('#c8403c', '#ffe6a8'), tr_maroon: tr_coach('#9a3a48', '#fff0d0'), tr_blue: tr_coach('#3a5f9a', '#fff0d0') };
}
function tr_view(g, p, t, bus) {
  const X = -36; g.save(); g.beginPath(); g.rect(-30, 0, 660, 17); g.rect(126, 17, 330, 99); g.clip();
  g.drawImage(art.tr_sky, X + far(0), 0); for (let i = 0; i < 7; i++) { const x = (i * 97 + t * (2 + i % 3)) % 680 - 40 + far(.05), y = [9, 26, 14, 33, 6, 22, 12][i]; g.globalAlpha = .75; p.flat(x, y, 17, 3, '#ffffff'); p.flat(x - 4, y - 2, 8, 3.6, '#ffffff'); p.flat(x + 6, y - 1, 6, 3, '#fff4ea'); } g.globalAlpha = 1;
  g.drawImage(art.tr_far, X + far(.1), 0);
  // a tiny far-away train crosses the bridge
  { const x = 90 + (t * 8 + 95) % 460 + far(.1); for (let i = 0; i < 4; i++) p.rect(x - 9 - i * 9, 37, 8, 4, i % 2 ? '#fff0d0' : '#c8584a').rect(x - 9 - i * 9, 38, 8, 1, '#5a3a58'); p.rect(x, 37, 9, 4, '#3a4a5a').rect(x + 6, 34, 2, 3, '#3a4a5a').rect(x, 35, 3, 3, '#3a4a5a'); for (let i = 0; i < 6; i++) { const k = (t * .4 + i / 6) % 1; g.globalAlpha = (1 - k) * .85; p.flat(x + 7 - k * 26, 33 - k * 8, 1.4 + k * 3.4, 1 + k * 2.4, '#ffffff'); } g.globalAlpha = 1; }
  g.drawImage(art.tr_mid, X + far(.2), 0);
  // a line of geese heading south
  { const x = 480 - (t * 7 + 60) % 420 + far(.1), f = Math.sin(t * 5) > 0 ? 1 : 0; for (let i = -2; i < 3; i++) { const a = x + Math.abs(i) * 7, y = 34 + i * 3 + Math.sin(t * .7) * 2; p.rect(a, y, 4, 1, '#4a4058').rect(a + 1, y - f, 2, 1, '#4a4058').rect(a + 2, y - 1 - f, 1, 1, '#4a4058'); } }
  g.drawImage(art.tr_near, X + far(.34), 0);
  const [x, moving] = tr_place(t); tr_train(g, p, art.tr_green, art.tr_maroon, x + far(.36), 81, t, 2, moving);
  if (bus > 0) tr_train(g, p, art.tr_red, art.tr_blue, 138 + (1 - bus) * 520 + far(.4), 88, t, 3, bus < 1);      // the rush hour train pulls in
  g.drawImage(art.tr_plat, X + far(.42), 0);
  for (let i = 0; i < 26; i++) { const a = (t * (5 + i % 4 * 2) + i * 31) % 104; p.rect(120 + (i * 47 + t * 6) % 350 + Math.sin(t + i) * 5 + far(.45), a, 2, 1 + (Math.sin(t * 3 + i) > 0 ? 1 : 0), ['#ef7a34', '#ffc84a', '#d8483a'][i % 3]); }
  g.restore();
}

/* ───────── The room ───────── */
const tr_arch = (p, cx, hw, top, ry, bot, c) => p.flat(cx, top + ry, hw, ry, c).rect(cx - hw, top + ry, hw * 2, bot - top - ry, c);
// One suitcase, with leather corners, a handle and travel stickers
function tr_case(p, x, y, w, h, c, stickers = []) {
  const q = ramp(c); p.rect(x + w / 2 - 5, y - 3, 10, 1, '#4a2f3a').rect(x + w / 2 - 5, y - 3, 2, 3, '#4a2f3a').rect(x + w / 2 + 3, y - 3, 2, 3, '#4a2f3a'); p.rect(x, y, w, h, q[2]).rect(x, y, w, 1, q[4]).rect(x, y + 1, 1, h - 2, q[3]).rect(x, y + h - 2, w, 2, q[1]).rect(x + w - 2, y + 1, 2, h - 1, q[1]).rect(x + 2, y + (h >> 1) - 1, w - 4, 1, q[1]);
  for (const X of [x, x + w - 4]) p.rect(X, y, 4, 3, '#6b3f34').rect(X, y + h - 3, 4, 3, '#5a3430').rect(X, y, 4, 1, '#a86a50'); for (const X of [x + w * .25, x + w * .7]) p.rect(X, y, 3, h, '#6b3f34').rect(X, y, 1, h, '#a86a50').rect(X, y + 3, 3, 2, '#ffd05a');
  for (const [a, b, k] of stickers) { p.rect(x + a, y + b, 7, 5, '#fff4dc').rect(x + a + 1, y + b + 1, 5, 3, k).rect(x + a + 2, y + b + 2, 3, 1, '#fff4dc'); }
}
function tr_room() {
  const W = 592, p = new Px(W, 270), R = seeded(616), wall = 114, iron = '#2f6b60', stone = '#f0dcc0';
  // warm brick wall
  p.rect(0, 0, W, wall, '#8a4a40'); for (let y = 0, r = 0; y < wall; y += 6, r++) for (let x = -(r % 2) * 7; x < W; x += 14) { const q = ramp(mix('#b8624a', R() > .5 ? '#a04e42' : '#cf7c5a', Math.round(R() * 8) / 10)); p.rect(x, y, 13, 5, q[2]).rect(x, y, 13, 1, q[3]); if (R() > .7) p.rect(x + 2 + R() * 7, y + 2, 3, 1, q[1]); }
  // the glass roof high above, with iron ribs
  hole(p, () => p.rect(0, 0, W, 13, '#000')); p.rect(0, 0, W, 2, '#24504c'); for (let x = 0; x < W; x += 26) p.rect(x, 0, 2, 14, iron).rect(x, 0, 1, 14, '#6fb09a').rect(x + 13, 0, 1, 14, '#3f8274'); p.rect(0, 6, W, 1, '#3f8274').rect(0, 13, W, 5, iron).rect(0, 13, W, 1, '#8fd0b4').rect(0, 17, W, 1, '#1f3f44'); for (let x = 6; x < W; x += 13) p.rect(x, 15, 2, 1, '#ffd98a'); for (let x = 0; x < W; x += 10) p.poly([[x, 18], [x + 9, 18], [x + 4.5, 23]], '#f8ecd0').rect(x + 4, 19, 1, 2, iron);
  // green tiles along the bottom of the wall
  p.rect(0, 84, W, 30, '#1f4f4a'); for (let y = 88; y < 108; y += 7) for (let x = 0; x < W; x += 9) { const c = R() > .5 ? '#3f8a74' : '#378068'; p.rect(x, y, 8, 6, c).rect(x, y, 8, 1, '#7ac0a0').rect(x + 1, y + 2, 1, 2, '#a8e0c4'); } p.rect(0, 83, W, 4, stone).rect(0, 83, W, 1, '#fffbe8').rect(0, 87, W, 1, '#a08478').rect(0, 108, W, 6, '#6b3f3a').rect(0, 108, W, 1, '#b87c5c');
  // two tall arched windows with cream stone around them
  for (const [cx, hw] of [[184, 47], [396, 49]]) {
    tr_arch(p, cx, hw + 8, 19, 28, 90, '#5a3438'); tr_arch(p, cx, hw + 7, 20, 27, 89, stone); for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; for (let j = 0; j < 7; j++) p.dot(cx + Math.cos(a) * (hw + 1 + j), 47 + Math.sin(a) * (20 + j), '#b89a88'); } for (let y = 54; y < 86; y += 8) p.rect(cx - hw - 7, y, 6, 1, '#b89a88').rect(cx + hw + 1, y, 6, 1, '#b89a88');
    p.poly([[cx - 5, 19], [cx + 5, 19], [cx + 3, 29], [cx - 3, 29]], '#fff4dc'); tr_arch(p, cx, hw + 1, 26, 21, 86, '#24504c'); hole(p, () => tr_arch(p, cx, hw - 1, 28, 19, 84, '#000'));
    for (const s of [-.5, 0, .5]) p.rect(cx + s * hw, s ? 31 : 28, 2, s ? 53 : 56, iron).rect(cx + s * hw, s ? 31 : 28, 1, s ? 53 : 56, '#6fb09a'); p.rect(cx - hw, 47, hw * 2, 2, iron).rect(cx - hw, 47, hw * 2, 1, '#6fb09a'); for (let i = 0; i < 40; i++) { const a = Math.PI + i / 39 * Math.PI; p.rect(cx + Math.cos(a) * hw * .55, 47 + Math.sin(a) * 10, 2, 1, iron); }
    p.rect(cx - hw - 9, 86, hw * 2 + 18, 5, stone).rect(cx - hw - 9, 86, hw * 2 + 18, 1, '#fffbe8').rect(cx - hw - 9, 90, hw * 2 + 18, 1, '#8a6a64');
  }
  // window boxes full of autumn flowers
  for (let i = 0; i < 9; i++) { const x = 412 + i * 4; p.ball(x, 83 - i % 2, 3, 2.6, '#6f9a48', .1); petals(p, x, 80 - i % 3, 5, 1.8, 1.4, ['#ffb43c', '#ef6a3c', '#fff0d0'][i % 3], '#a84a34'); } p.rect(408, 84, 41, 5, '#b8603c').rect(408, 84, 41, 1, '#f0a070');
  // the doorway to the platform, with its doors folded open
  tr_arch(p, 290, 35, 40, 12, 114, '#5a3438'); tr_arch(p, 290, 34, 41, 12, 114, stone); for (let y = 60; y < 112; y += 9) p.rect(256, y, 7, 1, '#b89a88').rect(317, y, 7, 1, '#b89a88'); tr_arch(p, 290, 27, 45, 9, 114, '#24504c'); hole(p, () => tr_arch(p, 290, 25, 47, 8, 114, '#000'));
  for (const [x, s] of [[265, 1], [304, -1]]) { p.rect(x, 53, 11, 61, iron).rect(x, 53, 1, 61, '#6fb09a').rect(x + 10, 53, 1, 61, '#1f3f44'); p.rect(x + 2, 57, 7, 32, '#24504c').rect(x + 3, 58, 5, 30, '#bfe4e4').rect(x + 3, 58, 2, 14, '#f0fcfa').rect(x + 2, 72, 7, 1, iron); p.rect(x + 2, 94, 7, 15, '#3f8274').rect(x + 3, 95, 5, 13, '#2a5f56'); p.rect(s > 0 ? x + 8 : x + 1, 84, 2, 8, '#ffd05a'); } p.rect(265, 53, 50, 1, iron);
  // the big clock over the door. Its hands are added live
  p.flat(290, 24, 21, 20.5, '#4a2c38'); p.ball(290, 24, 20, 19.5, '#e0a83c', .3); p.flat(290, 24, 17, 16.6, '#7a4a34'); p.flat(290, 24, 16, 15.6, '#fffaea'); p.flat(290, 26, 14, 12, '#fff2d4'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = i % 3 ? 13.4 : 12.4; p.rect(290 + Math.cos(a) * r - (i % 3 ? 0 : 1), 24 + Math.sin(a) * r - (i % 3 ? 0 : 1), i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#4a2c38'); } for (const s of [-1, 1]) p.ball(290 + s * 24, 38, 4, 3, stone, .4);
  // a brass luggage rack for the jars
  for (const y of [64, 103]) shelfBoard(p, 6, 124, y, '#b87444', '#5a3038'); for (const x of [4, 122]) { p.rect(x, 30, 4, 82, '#d99a34').rect(x, 30, 1, 82, '#ffe49a').rect(x + 3, 30, 1, 82, '#8f5a28'); p.ball(x + 2, 110, 3, 3, '#ffcf5a', .3); } for (const y of [61, 100]) p.rect(8, y, 114, 1, '#ffd05a'); tr_case(p, 87, 85, 30, 18, '#d08a3c', [[14, 8, '#3f8ac0']]); tr_case(p, 92, 72, 21, 10, '#4f8a7a');
  // the frame of the departures board, hanging from the roof
  for (const x of [22, 104]) p.rect(x, 0, 2, 5, '#3a3040').rect(x, 0, 1, 5, '#8a80a0'); p.rect(2, 3, 124, 28, '#2a2030').rect(3, 4, 122, 26, '#e0a83c').rect(3, 4, 122, 1, '#fff0b0').rect(3, 29, 122, 1, '#8f5a28').rect(5, 6, 118, 22, '#241e30');
  // holiday posters on the pillar
  p.rect(456, 44, 19, 32, '#4a2c38').rect(457, 45, 17, 30, '#fff4dc'); p.rect(458, 46, 15, 22, '#7ac8e0').ball(468, 51, 3, 3, '#ffe07a', .6).poly([[458, 62], [463, 53], [469, 62]], '#5f7fb0').poly([[461.5, 56], [463, 53], [465, 56]], '#ffffff').rect(458, 61, 15, 7, '#3f9a70').rect(460, 63, 9, 2, '#d9483c').rect(460, 65, 2, 1, '#2a2030').rect(466, 65, 2, 1, '#2a2030'); tr_text(p, 'GO', 462, 69, '#c8403c');
  // an old steam engine, now a stove. The cauldron sits in its nose
  const C = 530, q = ramp('#3f7a5c');
  p.rect(518, 14, 24, 20, '#3a3448').rect(521, 14, 3, 20, '#7a7092').rect(536, 14, 6, 20, '#2a2438').rect(513, 10, 34, 6, '#d99a34').rect(513, 10, 34, 2, '#fff0b0').rect(513, 15, 34, 1, '#8f5a28'); p.poly([[512, 38], [548, 38], [542, 30], [518, 30]], '#3a3448'); p.rect(516, 0, 28, 11, '#4a4460').rect(519, 0, 4, 11, '#8a80a0');
  p.flat(C, 76, 50, 46, '#24182e'); p.ball(C, 76, 49, 45, q, .1); p.flat(C, 76, 41, 38, '#24403c'); p.ball(C, 76, 40, 37, '#e0a83c', .2); p.flat(C, 78, 35, 34, '#4a2c38'); p.flat(C, 79, 33, 33, '#20141f'); p.rect(C - 32, 80, 64, 38, '#20141f'); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; if (Math.sin(a) < .5) p.rect(C + Math.cos(a) * 45 - 1, 76 + Math.sin(a) * 41 - 1, 2, 2, '#a8d8b4').dot(C + Math.cos(a) * 45, 76 + Math.sin(a) * 41, '#24403c'); }
  for (const s of [-1, 1]) { const x = C + s * 38; p.poly([[x - 7, 42], [x + 7, 42], [x + s * 5, 27]], '#2f5f4a'); p.poly([[x - 4, 40], [x + 4, 40], [x + s * 3, 32]], '#ff9cb8'); p.rect(x - 6, 43, 12, 13, '#d99a34').rect(x - 6, 43, 12, 1, '#fff0b0'); p.flat(x, 49.5, 4.6, 4.6, '#fff8d0'); p.rect(x - 2, 47, 2, 2, '#ffffff'); }     // lamps and brass cat ears
  for (const s of [-1, 1]) { const x = C + s * 46; p.rect(x - 11, 96, 23, 15, '#3a2438').rect(x - 10, 97, 21, 13, '#c8403c').rect(x - 10, 97, 21, 2, '#ff8a70').rect(x - 10, 108, 21, 2, '#8a2c34'); p.flat(x, 104, 8, 8, '#3a2438'); p.flat(x, 104, 7, 7, '#a8a0b8'); p.flat(x, 104, 5.4, 5.4, '#dcd8e6'); p.flat(x, 104, 2.4, 2.4, '#8a8298'); p.rect(x - 4, 100, 3, 2, '#ffffff'); }
  p.rect(C - 17, 34, 34, 9, '#8f5a28').rect(C - 16, 35, 32, 7, '#ffd05a').rect(C - 16, 35, 32, 1, '#fff6c8'); tr_text(p, 'WHISKER', C - 14, 36, '#6b2f34'); p.rect(478, 116, 104, 6, '#8a7a88').rect(478, 116, 104, 1, '#d8ccd4').rect(478, 121, 104, 1, '#3a2c40');
  // tiled floor: cream eight-sided tiles with little green and red diamonds
  p.rect(0, wall, W, 270 - wall, '#a88474'); const s = 18; for (let y = wall - 2, r = 0; y < 272; y += s, r++) for (let x = -4, k = 0; x < W; x += s, k++) { const c = mix('#ecd4b4', R() > .5 ? '#dcbc9c' : '#f4e2c6', Math.round(R() * 7) / 10); p.poly([[x + 4, y + .5], [x + s - 4, y + .5], [x + s, y + 4], [x + s, y + s - 4], [x + s - 4, y + s], [x + 4, y + s], [x + 1, y + s - 4], [x + 1, y + 4]], c); p.rect(x + 4, y + 1, s - 8, 1, mix(c, '#ffffff', .5)); if (R() > .75) p.rect(x + 5 + R() * 5, y + 5 + R() * 8, 4, 1, mix(c, '#8a6a60', .25)); }
  for (let y = wall - 2 + s, r = 0; y < 272; y += s, r++) for (let x = -4, k = 0; x < W; x += s, k++) { const c = (r + k) % 2 ? '#3f7f70' : '#b8543f'; p.poly([[x, y - 4.5], [x + 4.5, y], [x, y + 4.5], [x - 4.5, y]], c); p.rect(x - 1, y - 3, 2, 1, ramp(c)[3]); }
  p.rect(0, wall, W, 3, '#5a3438').rect(0, wall + 3, W, 5, '#2f6b60').rect(0, wall + 3, W, 1, '#6fb09a').rect(0, wall + 8, W, 1, '#7a5450'); for (let x = 4; x < W; x += 12) p.rect(x, wall + 5, 6, 2, '#ffd98a'); p.rect(478, 114, 104, 8, '#8a7a88').rect(478, 114, 104, 1, '#d8ccd4').rect(478, 121, 104, 1, '#3a2c40');
  // a compass rose set into the floor
  p.flat(262, 206, 74, 38, '#7a5450'); p.flat(262, 206, 72, 36.6, '#2f6b60'); p.flat(262, 206, 67, 33.6, '#ffd98a'); p.flat(262, 206, 65, 32.4, '#b8543f'); for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; p.rect(262 + Math.cos(a) * 60 - 1, 206 + Math.sin(a) * 29.6, 3, 2, i % 2 ? '#ffe8b8' : '#8a3a34'); } p.flat(262, 206, 54, 26.6, '#f4e2c6'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, L = i % 2 ? .62 : 1, b = .34, pt = (A, r) => [262 + Math.cos(A) * r * 50, 206 + Math.sin(A) * r * 24.5]; p.poly([pt(a, L), pt(a + b * 1.8, .3), [262, 206]], i % 2 ? '#4f9a84' : '#d9684a'); p.poly([pt(a, L), pt(a - b * 1.8, .3), [262, 206]], i % 2 ? '#2f6b60' : '#8a3a3c'); } p.flat(262, 206, 9, 4.6, '#ffd98a');
  for (let i = 0; i < 260; i++) { p.g.globalAlpha = .1; p.rect(R() * W, 124 + R() * 146, 8, 1, R() > .5 ? '#fff6dc' : '#5a3438'); } p.g.globalAlpha = 1;
  // doormat and light from the platform
  p.rect(262, 119, 56, 9, '#4a3038').rect(264, 120, 52, 7, '#a8683f').rect(265, 121, 50, 1, '#d99a5c'); for (let x = 268; x < 314; x += 9) p.rect(x, 123, 5, 2, '#ffd98a');
  // ticket counter with a brass till, tickets and cups
  counterBox(p, 128, 240, '#c98a54', '#7a3a3c', 18); for (let x = 135; x < 232; x += 18) { p.rect(x, 101, 12, 21, '#5a2a30').rect(x + 1, 102, 10, 19, '#a04c48').rect(x + 1, 102, 10, 1, '#d98070'); p.ball(x + 6, 112, 2.6, 2.2, '#ffcf5a', .3); for (const k of [-3, 0, 3]) p.rect(x + 5 + k, 108 + Math.abs(k) / 3, 2, 2, '#ffcf5a'); } p.rect(128, 97, 112, 1, '#ffcf5a');
  p.rect(208, 74, 20, 14, '#c98a2c').rect(208, 74, 20, 2, '#fff0b0').rect(225, 76, 3, 12, '#8f5a28').rect(210, 68, 14, 7, '#e0a83c').rect(210, 68, 14, 1, '#fff6c8').rect(212, 70, 10, 4, '#fff8e0').rect(213, 71, 3, 2, '#c8403c').rect(218, 71, 3, 2, '#3a3040'); for (let i = 0; i < 8; i++) p.rect(210 + i % 4 * 4, 78 + (i >> 2) * 4, 3, 2, '#fff4dc'); p.rect(229, 77, 2, 6, '#5a3438').ball(230, 76, 2, 2, '#d9483c', .4);
  [['tr_lamp', 139, 14], ['tr_chimney', 154, 15]].forEach(([k, x, h]) => drawCup(p.g, k, x, 89, h, k === 'tr_lamp' ? .74 : .8, k === 'tr_lamp' ? '#9a4a9c' : '#f58a30', [], 0, .9));
  // mail sacks and umbrellas in the corner
  p.rect(6, 226, 16, 32, '#8f5a28').rect(6, 226, 16, 2, '#ffe08a').rect(8, 230, 12, 24, '#e0a83c').rect(8, 230, 3, 24, '#ffe49a').rect(6, 256, 16, 3, '#6b3f34'); for (const [x, c, h] of [[9, '#c8403c', 20], [14, '#3f6fa8', 25], [18, '#4f8a5a', 18]]) { p.rect(x, 226 - h, 2, h, c).rect(x, 226 - h, 1, h, ramp(c)[3]).rect(x - 2, 224 - h, 4, 1, '#8a5a3c').rect(x - 2, 224 - h, 1, 3, '#8a5a3c').rect(x, 224 - h, 2, 3, '#8a5a3c'); }
  for (const [x, y, c] of [[34, 257, '#d8c098'], [54, 262, '#e8d4ac']]) { p.ball(x, y, 13, 10, c, .1); p.poly([[x - 5, y - 8], [x + 5, y - 8], [x + 8, y - 14], [x - 7, y - 14]], c); p.rect(x - 5, y - 9, 11, 2, '#b8543f'); p.rect(x - 6, y - 2, 11, 7, '#fff4dc').rect(x - 6, y - 2, 11, 1, '#ffffff').poly([[x - 6, y - 2], [x + 5, y - 2], [x - .5, y + 2]], '#d9b48c').ball(x, y + 1, 1.4, 1.4, '#c8403c', .4); }
  // a fern in a brass pot by the door to the kitchen
  for (const [x, y, z] of [[578, 262, 24]]) { for (let i = 0; i < 15; i++) { const a = Math.PI + (i + .5) / 15 * Math.PI, k = z * (i % 2 ? .1 : .075); leafShape(p, x, y - 8, Math.cos(a) * k, Math.sin(a) * k * 1.3, ['#5f9f5a', '#7ab864', '#4a8a54'][i % 3]); } p.ball(x, y, 10, 8, '#e0a83c', .3); p.rect(x - 11, y - 8, 22, 3, '#ffd98a'); }
  for (let i = 0; i < 26; i++) { const x = 210 + R() * 160, y = 124 + Math.abs(R() + R() - 1) * 60; p.rect(x, y, 3, 2, ['#ef7a34', '#f4b43c', '#d8483a'][i % 3]).dot(x + 3, y - 1, '#8a4a34'); }     // leaves that blew in
  here.jars.forEach(j => { if (!j.depth) paintJar(p, j, '#d9a03a'); }); return p.c;
}
// The porter's trolley, with the special jars on it
function tr_trolley() {
  const p = new Px(152, 74), q = ramp('#c07a44'); p.g.translate(0, 14); for (const y of [0, 1]) p.rect(136 + y * 2, 4, 2, 36, y ? '#8f5a28' : '#ffd05a'); p.rect(132, 2, 14, 3, '#ffd05a').rect(132, 2, 14, 1, '#fff6c8').ball(131, 3, 2, 2, '#d9483c', .4);
  p.rect(4, 30, 134, 6, q[2]).rect(4, 30, 134, 2, q[4]).rect(4, 35, 134, 1, q[0]); p.rect(8, 36, 126, 8, '#8a3a3c').rect(8, 36, 126, 1, '#d9786a').rect(8, 43, 126, 1, '#4a2030'); for (const [x, c] of [[40, '#ffd98a'], [98, '#ffd98a']]) { p.ball(x, 40, 2, 1.8, c, .3); for (const k of [-3, 0, 3]) p.dot(x + k, 37 + Math.abs(k) / 3, c); } tr_text(p, 'LUGGAGE', 57, 38, '#ffe6a8');
  for (const x of [22, 118]) { p.flat(x, 49, 9, 9, '#3a2438'); p.flat(x, 49, 7.4, 7.4, '#d9543f'); p.flat(x, 49, 5, 5, '#5a2430'); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; for (let j = -6; j <= 6; j++) p.dot(x + Math.cos(a) * j, 49 + Math.sin(a) * j, '#f08a64'); } p.flat(x, 49, 2, 2, '#ffd05a'); } p.rect(32, 46, 76, 2, '#6b3f34'); p.g.setTransform(1, 0, 0, 1, 0, 0); p.outline(); here.jars.forEach(j => { if (j.depth) paintJar(p, { k: j.k, x: j.x - 388, y: j.y - 117 }, '#d9a03a'); }); return p.c;
}
// A tower of lost luggage on the floor
function tr_pile() { const p = new Px(74, 66); tr_case(p, 4, 44, 48, 18, '#a85a3c', [[17, 9, '#3f8a70'], [36, 3, '#3f7fb8']]); tr_case(p, 9, 29, 38, 14, '#3f7a84', [[14, 7, '#d9684a']]); p.ball(28, 20, 13, 8, '#e8a0a8', .1); p.rect(15, 14, 27, 5, '#f4c4c0').rect(15, 18, 27, 1, '#b8606c').rect(26, 13, 4, 15, '#c8485a').ball(24, 12, 4, 2.4, '#e0607a', .3).ball(32, 12, 4, 2.4, '#e0607a', .3); tr_case(p, 53, 48, 19, 14, '#d9a040'); return p.outline().c; }
function tr_table() {                    // a travel trunk with a little cloth on top
  const p = new Px(56, 40), q = ramp('#8f4f38'); p.rect(6, 24, 44, 13, q[2]).rect(6, 36, 44, 1, q[0]).rect(47, 24, 3, 13, q[1]).rect(6, 24, 44, 2, q[0]); for (const x of [11, 41]) p.rect(x, 24, 4, 13, '#e0a83c').rect(x, 24, 1, 13, '#fff0b0').rect(x + 3, 24, 1, 13, '#8f5a28'); p.rect(25, 25, 6, 5, '#ffd05a').rect(27, 27, 2, 2, '#4a2c38'); p.rect(17, 30, 7, 5, '#fff4dc').rect(18, 31, 5, 3, '#3f8ac0').rect(33, 29, 6, 6, '#f8dca0').ball(36, 32, 2, 2, '#d9483c', .3); for (const x of [5, 47]) p.rect(x, 33, 4, 5, '#d99a34');
  p.poly([[8, 13], [48, 13], [53, 24], [3, 24]], '#b87048'); p.rect(3, 24, 50, 2, '#5a3030').rect(3, 23, 50, 1, '#e0a070'); p.poly([[11, 14], [45, 14], [49, 23], [7, 23]], '#fff6e4'); for (let i = 0; i < 8; i++) p.poly([[11 + i * 4.4, 14], [13 + i * 4.4, 14], [9.6 + i * 5.4, 23], [7 + i * 5.4, 23]], '#e87a62'); p.rect(9, 18, 38, 1, '#fff6e4').rect(7, 23, 42, 1, '#c8584a'); for (let x = 8; x < 48; x += 3) p.dot(x, 24, '#fff6e4'); return p.outline().c;
}
function tr_front() {                    // leafy branches and iron curls close to the camera
  const p = new Px(672, 270), R = seeded(161); for (const x0 of [0, 236, 470, 660]) for (let i = 0; i < 22; i++) { const x = x0 + (R() - .5) * 74, y = R() * (9 - Math.abs(x - x0) * .16); leafShape(p, x, y, (R() - .5) * .8, .4 + R() * .3, ['#c8562c', '#d9882c', '#a83c30', '#8a4a30'][i % 4]); } return p.c;
}
function tr_bar(g2, w, h, t) {           // the picture behind the cauldron game
  const p = new Px(g2); ['#6fa8dc', '#8fc0e6', '#b8d8ea', '#e4e2d0', '#ffdca8'].forEach((c, i) => p.rect(0, i * 18, w, 19, c)); for (let x = 0; x < w; x += 2) { const a = 66 - Math.sin(x / 34) * 9, b = 82 - Math.sin(x / 25 + 2) * 6; p.rect(x, a, 2, 50, '#b8a0c4').rect(x, b, 2, 32, '#d8a848').rect(x, b, 2, 1, '#ffe08a'); } for (let i = 0; i < 9; i++) p.ball(8 + i * 28, 82 - Math.sin((8 + i * 28) / 25 + 2) * 6, 9, 8, ['#e8803a', '#d9543a', '#f0b040'][i % 3], .2);
  if (art.tr_green) { const x = Math.round(w + 40 - (t * 26 + 190) % 520); p.g.drawImage(art.tr_maroon, x + 121, 70); p.g.drawImage(art.tr_green, x, 67); for (const k of [42, 58, 74]) p.flat(x + k, 105, 6, 6, '#d9685a'); for (let i = 0; i < 6; i++) { const k = (t * .5 + i / 6) % 1; p.flat(x + 18 + k * 44, 66 - k * 22, 3 + k * 7, 2 + k * 5, i % 2 ? '#ffffff' : '#f4e8e8'); } }
  for (let i = 0; i < 16; i++) p.rect((i * 53 + t * 12) % w, (i * 29 + t * 15) % 110, 3, 2, ['#ef7a34', '#ffc84a', '#d8483a'][i % 3]); for (let i = 0; i < w; i += 12) p.poly([[i, 0], [i + 11, 0], [i + 11, 5], [i + 5.5, 11], [i, 5]], i % 24 ? '#2f6b60' : '#fff4dc');
  p.rect(0, 112, w, 38, '#7a3a3c').rect(0, 112, w, 4, '#c98a54').rect(0, 112, w, 1, '#ffd98a').rect(0, 117, w, 1, '#ffcf5a'); for (let i = 5; i < w; i += 24) p.rect(i, 124, 16, 20, '#a04c48').rect(i, 124, 16, 1, '#d98070').ball(i + 8, 135, 3, 2.6, '#ffcf5a', .3); return p;
}
// What the departures board says. Each page is painted once and kept
const tr_TRIPS = [['MAPLE HILL', 1], ['PUDDLEBY', 2], ['CREAM VALLEY', 1], ['YARN BRIDGE', 3], ['SUNNY SILLS', 2], ['MOUSEHOLE BAY', 1], ['NAPTON', 3]], tr_pages = {};
function tr_page(n, flip) {
  const k = n + '/' + flip; if (tr_pages[k]) return tr_pages[k]; const p = new Px(118, 22); tr_text(p, n < 0 ? 'NOW ARRIVING' : 'DEPARTURES', n < 0 ? 35 : 5, 1, '#ff9a5a'); if (n >= 0) tr_text(p, 'PLATFORM', 82, 1, '#ff9a5a');
  for (let i = 0; i < 2; i++) { const y = 8 + i * 7, [name, plat] = tr_TRIPS[(Math.max(0, n) + i) % tr_TRIPS.length], m = (Math.max(0, n) + i) % 6; p.rect(2, y - 1, 114, 6, '#352c44').rect(2, y + 2, 114, 1, '#2c243a'); if (flip) { for (let x = 4; x < 112; x += 4) p.rect(x, y + (x * 7 + i) % 3, 3, 2, '#8a7a68'); continue; } if (n < 0) { tr_text(p, ['WHISKER EXPRESS', 'MIND YOUR TAIL'][i], i ? 31 : 29, y, '#ffe49a'); continue; } tr_text(p, (3 + m) + ':' + ['05', '20', '35', '50', '10', '45'][m], 5, y, '#ffe49a'); tr_text(p, name, 29, y, '#fff6e0'); tr_text(p, String(plat), 104, y, '#8fe0b0'); }
  return tr_pages[k] = p.c;
}

/* ───────── What cats wear at the station. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
Object.assign(WARDROBE, {
  // a conductor's stiff cap with a gold band, and a whistle on a cord
  tr_conductor(p, x, y, fx, back, c) { p.rect(x - 9, y - 1, 18, 5, c[1]); p.ball(x, y - 3, 12, 4.4, c, .3); p.rect(x - 9, y + 1, 18, 2, '#ffd05a').rect(x - 9, y + 1, 18, 1, '#fff0b0'); if (back) return; p.ball(x + fx * 1.6, y + 5, 9, 1.8, '#2a2438', .3); p.ball(x + fx, y - 2, 2.4, 2.4, '#ffd05a', .5); for (let i = 0; i < 9; i++) p.dot(x + fx * .5 - 5 + i * .7, y + 20 + i * .8, '#ffd05a'); p.rect(x + fx * .5, y + 28, 4, 3, '#e8e4f0').dot(x + fx * .5 + 1, y + 29, '#4a4060'); },
  // a porter's round red cap with a chin strap, and a small suitcase to carry
  tr_porter(p, x, y, fx, back, c) { p.rect(x - 8, y - 5, 16, 8, c[2]).rect(x - 8, y - 5, 3, 8, c[3]).rect(x + 5, y - 5, 3, 8, c[1]).rect(x - 7, y - 6, 14, 1, c[4]).rect(x - 8, y + 1, 16, 2, '#ffd05a'); if (back) return; p.rect(x + fx - 2, y - 3, 4, 3, '#ffd05a'); const X = x + 7, Y = y + 28; p.rect(X + 3, Y - 2, 5, 1, '#4a2f3a').rect(X + 3, Y - 2, 1, 2, '#4a2f3a').rect(X + 7, Y - 2, 1, 2, '#4a2f3a').rect(X, Y, 11, 8, '#c8844a').rect(X, Y, 11, 1, '#f4c088').rect(X, Y + 7, 11, 1, '#7a4a34').rect(X + 2, Y, 1, 8, '#7a4a34').rect(X + 8, Y, 1, 8, '#7a4a34').rect(X + 4, Y + 3, 3, 2, '#fff4dc'); },
  // an engine driver's striped cap, red neck scarf and a smudge of coal
  tr_driver(p, x, y, fx, back) { p.ball(x, y - 1, 11, 6, '#4f78a8', .2); for (let i = -9; i < 10; i += 4) p.rect(x + i, y - 5 + Math.abs(i) * .35, 1, 7, '#e8f0f8'); p.rect(x - 10, y + 2, 20, 2, '#345480'); p.ball(x, y + 20, 9, 2.8, '#d9483c', .3); if (back) return p.poly([[x - 5, y + 20], [x + 5, y + 20], [x, y + 27]], '#d9483c'); p.ball(x + fx * 1.8, y + 4, 9, 1.8, '#4f78a8', .3); for (const s of [-1, 1]) { p.ball(x + fx + s * 4.4, y - 1, 3.8, 3, '#c98a34', .3); p.flat(x + fx + s * 4.4, y - 1, 2.4, 1.9, '#c8f0f4'); } p.poly([[x + fx - 3, y + 21], [x + fx + 3, y + 21], [x + fx + 1, y + 28]], '#b83438'); p.rect(x + fx + 7, y + 15, 3, 1, '#4a4058'); },
  // a tourist's sun hat, with a camera on a strap
  tr_tourist(p, x, y, fx, back, c) { p.ball(x, y + 3, 17, 3.4, '#f4dca0', .2); p.ball(x, y - 1, 9.4, 6, '#fbe8b8', .2); p.rect(x - 9, y + 1, 18, 2, c[2]); if (back) return; for (let i = 0; i < 7; i++) p.dot(x + fx * .5 - 7 + i * .6, y + 20 + i, '#5a3a44').dot(x + fx * .5 + 7 - i * .6, y + 20 + i, '#5a3a44'); const X = Math.round(x + fx * .5); p.rect(X - 5, y + 26, 11, 7, '#4a4460').rect(X - 5, y + 26, 11, 1, '#9a90b0').rect(X - 4, y + 25, 3, 1, '#c8c0d8'); p.ball(X + .5, y + 29.5, 3, 3, '#dfe4f0', .3); p.flat(X + .5, y + 29.5, 1.8, 1.8, '#3f6f9a'); p.rect(X + 4, y + 27, 1, 1, '#ffd05a'); },
  // a felt travel hat with a feather, and a railway map
  tr_traveler(p, x, y, fx, back, c) { p.ball(x, y + 3, 14, 2.6, c, .2); p.poly([[x - 8, y + 2], [x - 7, y - 6], [x - 2, y - 5], [x + 3, y - 7], [x + 7, y - 5], [x + 8, y + 2]], c[2]); p.rect(x - 7, y - 5, 3, 6, c[3]).rect(x - 8, y, 16, 2, c[0]); for (let i = 0; i < 8; i++) p.rect(x + 6 + i * .5, y - i, 2, 1, i % 3 ? '#ffb43c' : '#d8483a'); if (back) return; const X = Math.round(x + fx * .5) - 6, Y = y + 26; for (let i = 0; i < 3; i++) p.rect(X + i * 4, Y + i % 2, 4, 8, i % 2 ? '#e8d4a8' : '#fff4d8'); p.rect(X + 1, Y + 5, 3, 1, '#d8483a').rect(X + 4, Y + 4, 3, 1, '#d8483a').rect(X + 7, Y + 2, 3, 1, '#d8483a').rect(X + 2, Y + 1, 2, 2, '#6faa58').rect(X + 9, Y + 5, 2, 2, '#5fa0d0'); },
  // a grand hat with a ribbon and flowers
  tr_grand(p, x, y, fx, back, c) { p.ball(x, y + 2, 18, 4, c, .3); p.ball(x, y - 2, 9, 5, c, .2); p.rect(x - 9, y, 18, 2, '#fff0d0'); petals(p, x - 8, y - 1, 5, 2.6, 2.2, '#ffb43c', '#8a4a34'); petals(p, x - 2, y - 3, 5, 2, 1.8, '#fff0e0', '#ef7a34'); for (let i = 0; i < 9; i++) p.ball(x + 6 + i, y - 3 - Math.sin(i / 8 * Math.PI) * 5, 1.8, 1.6, '#fff4e4', .4); },
  // a backpack for a young explorer
  tr_pack(p, x, y, fx, back, c) { WARDROBE.beanie(p, x, y, fx, back, c); if (back) { p.ball(x, y + 29, 8, 9, '#d9883c', .2); p.rect(x - 6, y + 30, 12, 6, '#b8602c').rect(x - 6, y + 30, 12, 1, '#ffd98a').rect(x - 1, y + 29, 2, 4, '#ffd05a').rect(x - 8, y + 20, 16, 3, '#6faa58'); return; } for (const s of [-1, 1]) p.rect(x + fx * .5 + s * 5 - 1, y + 20, 3, 12, '#d9883c').rect(x + fx * .5 + s * 5 - 1, y + 25, 3, 1, '#ffd05a'); if (fx) p.ball(x - 10, y + 28, 5, 8, '#d9883c', .2); },
});
const tr_CLOTHES = [
  () => ({ wear: { k: 'coat', c: any('#2f4a7a', '#34506a'), d: '#ffd05a', e: '#ffd05a' }, hat: 'tr_conductor', hatColor: '#3a5a90' }),
  () => ({ wear: { k: 'vest', c: any('#b83c40', '#8a3a50'), d: '#fff4e4', sleeve: '#fff0dc' }, hat: 'tr_porter', hatColor: '#c8403c' }),
  () => ({ wear: { k: 'overalls', c: '#4a6f9a', d: any('#f4e0c0', '#e8b8a0') }, hat: 'tr_driver' }),
  () => ({ wear: { k: 'floral', c: any('#3fa0a8', '#ef8a5a', '#7a78c8'), d: '#fff4e4' }, hat: 'tr_tourist', hatColor: any('#d9483c', '#3f7fb8') }),
  () => ({ wear: { k: 'coat', c: any('#a87848', '#7a6a4a', '#8a4a44'), d: '#fff0d0' }, hat: 'tr_traveler', hatColor: any('#7a5a44', '#4f6a5a') }),
  () => ({ wear: { k: 'dress', c: any('#7a4a80', '#2f7a70', '#c05a6a'), d: '#ffe0a8' }, hat: 'tr_grand', hatColor: any('#8f5a98', '#3f8a7c') }),
  () => ({ wear: { k: any('sweater', 'stripes'), c: any('#d8603c', '#3f8a7a', '#e0a030'), d: '#fff4e0' }, hat: 'tr_pack', hatColor: any('#c8483c', '#3f6fa8') }),
];

/* ───────── Two travelers who are definitely, honestly cats ───────── */
const tr_ink = '#3a2030';
// 1: a wobbly stack of suitcases with a face drawn on in marker
const tr_cases = blender('tr_cases', (p, o) => {
  const b = o.bob, w = o.step * 1.4, X = o.x + o.side; for (const s of [-1, 1]) { p.rect(o.x + s * 11 - 2, 60, 4, 3, '#4a3a4a'); p.ball(o.x + s * 11, 63, 2, 2, '#8a80a0'); }
  for (let i = 0; i < 15; i++) p.ball(o.x + (o.side > 0 ? -1 : 1) * (15 + Math.sin(i / 3.4) * 4), 57 - i * 1.6 + b, 1.8, 1.6, i % 4 > 2 ? '#fff0d0' : '#c8485a', .2);                    // the tail is a rolled-up scarf
  const box = (x, y, W, H, c) => tr_case(p, Math.round(x - W / 2), y, W, H, c); box(o.x, 45 + b, 34, 16, '#b0643c'); box(o.x + 1 + w * .6, 32 + b, 28, 13, '#3f8a84'); box(o.x - 1 - w, 14 + b, 32, 18, '#e8b45a');
  const hx = Math.round(X - 1 - w), hy = 14 + b; p.rect(hx - 13, hy + 2, 26, 13, '#f4cc80'); if (!o.back) { for (const s of [-1, 1]) { if (o.happy) p.rect(hx + s * 7 - 2, hy + 5, 1, 2, tr_ink).rect(hx + s * 7 - 1, hy + 4, 2, 1, tr_ink).rect(hx + s * 7 + 1, hy + 5, 1, 2, tr_ink); else if (o.blink) p.rect(hx + s * 7 - 2, hy + 6, 4, 1, tr_ink); else { p.flat(hx + s * 7, hy + 6, s > 0 ? 3 : 2.4, s > 0 ? 3.4 : 2.8, tr_ink); p.rect(hx + s * 7 - 1, hy + 4, 1, 2, '#ffffff'); } } p.rect(hx - 1, hy + 8, 3, 2, '#e8607a').rect(hx, hy + 10, 1, 2, tr_ink).rect(hx - 3, hy + 12, 3, 1, tr_ink).rect(hx + 1, hy + 12, 3, 1, tr_ink).dot(hx - 4, hy + 11, tr_ink).dot(hx + 4, hy + 11, tr_ink); penWhiskers(p, hx, hy + 10, 8, tr_ink); }
  else p.rect(hx - 6, hy + 5, 12, 7, '#fff4dc').rect(hx - 5, hy + 6, 10, 5, '#5fa0d0').rect(hx - 3, hy + 8, 6, 1, '#fff4dc');
  if (!o.back) { p.rect(o.x - 4 + o.side, 36 + b, 10, 7, '#fff8e4').rect(o.x - 4 + o.side, 36 + b, 10, 1, '#ffffff'); tr_text(p, 'CAT', o.x - 4 + o.side, 37 + b, '#c8403c'); } clipEars(p, o.x - 1 - w, 14 + b, 13, '#6a4a7a');
}, ['Meow. Zip! Meow.', 'Is that table my cousin?', 'Purr... click. Clunk.', 'Please do not open me.'], 'hum', 1);
// 2: a very small steam engine standing on its back wheels
const tr_chuffy = blender('tr_chuffy', (p, o) => {
  const b = o.bob, X = o.x + o.side, c = '#5f8fd0'; for (const s of [-1, 1]) { p.flat(o.x + s * 9, 57 - Math.max(0, s * o.step), 6, 6, '#3a2438'); p.flat(o.x + s * 9, 57 - Math.max(0, s * o.step), 4.4, 4.4, '#d9543f'); p.flat(o.x + s * 9, 57 - Math.max(0, s * o.step), 1.6, 1.6, '#ffd05a'); }
  for (let i = 0; i < 12; i++) p.ball(o.x + (o.side > 0 ? -1 : 1) * (14 + Math.sin(i / 3) * 4), 54 - i * 1.5 + b, 1.8, 1.7, '#8a80a0', .3);
  p.rect(o.x - 5, 5 + b, 10, 12, '#3f384e').rect(o.x - 5, 5 + b, 3, 12, '#7a7092').rect(o.x - 7, 3 + b, 14, 3, '#ffcf5a').rect(o.x - 7, 3 + b, 14, 1, '#fff6c8'); if (o.happy || o.step) { p.ball(o.x + 9, 4, 3, 2.4, '#ffffff', .8); p.ball(o.x + 14, 2, 2, 1.6, '#ffffff', .8); }
  p.rect(o.x - 13, 44 + b, 26, 10, '#3a6aa8').rect(o.x - 13, 44 + b, 26, 1, '#a8d0ff').rect(o.x - 16, 49 + b, 32, 5, '#d9483c').rect(o.x - 16, 49 + b, 32, 1, '#ff9a80'); for (const s of [-1, 1]) p.ball(o.x + s * 15, 51 + b, 3, 3, '#c8c0d4', .3); p.ball(o.x, 31 + b, 16.5, 16, c, .2); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.dot(o.x + Math.cos(a) * 14.4, 31 + b + Math.sin(a) * 13.8, '#fff0b0'); }
  if (!o.back) { p.flat(X, 32 + b, 11.6, 11, '#ffcf5a'); p.flat(X, 32 + b, 10.6, 10, '#dfeaf8'); for (const s of [-1, 1]) if (o.happy) p.rect(X + s * 4 - 2, 29 + b, 4, 1, tr_ink).dot(X + s * 4 - 2, 30 + b, tr_ink).dot(X + s * 4 + 1, 30 + b, tr_ink); else if (o.blink) p.rect(X + s * 4 - 2, 30 + b, 4, 1, tr_ink); else { p.flat(X + s * 4, 30 + b, 2.2, 3, tr_ink); p.rect(X + s * 4 - 1, 28 + b, 1, 2, '#ffffff'); } p.ball(X, 35 + b, 1.6, 1.2, '#ff8fa8', .3); p.rect(X - 3, 38 + b, 6, 1, tr_ink).dot(X - 4, 37 + b, tr_ink).dot(X + 3, 37 + b, tr_ink); penWhiskers(p, X, 36 + b, 7, tr_ink); } else p.rect(o.x - 7, 25 + b, 14, 12, '#3a6aa8').rect(o.x - 6, 26 + b, 12, 10, '#2f2a3c').ball(o.x - 2, 32 + b, 3, 2.6, '#54496a', .3).ball(o.x + 3, 33 + b, 3, 2.6, '#54496a', .3);
  clipEars(p, o.x, 18 + b, 14, '#e8784a');
}, ['Chuff-chuff... purr-purr!', 'Mew-MEWWW! All aboard!', 'Toot! I said meow.'], 'train', .7);

MORE_CAFES[16] = {
  name: 'Paw Junction station', blurb: 'A grand old station where steam trains stop for tea', W: 592, start: 300,
  jars: [['tr_tea', 26, 64], ['milk', 64, 64], ['honey', 102, 64], ['tr_toffee', 26, 103], ['tr_apple', 64, 103], ['tr_pear', 410, 161], ['tr_bramble', 443, 161], ['tr_chestnut', 476, 161], ['tr_pumpkin', 509, 161]].map(([k, x, y], i) => i < 5 ? { k, x, y } : { k, x, y, depth: 187, at: { x, y: 196, face: 'back' } }),
  tables: [[66, 206], [160, 254], [262, 210], [356, 254], [544, 230]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 530, station: 366, counter: { x: 184, l: 126, r: 242 }, homes: { taker: { x: 172, y: 150 }, gather: { x: 110, y: 146 }, mixer: { x: 394, y: 138 }, server: { x: 326, y: 148 }, finisher: { x: 226, y: 138 } },
  blocks: [[126, 114, 116, 15], [482, 114, 96, 14], [394, 173, 130, 14], [432, 252, 66, 18], [0, 246, 62, 24]], furniture: [{ y: 187, x: 388, top: 117, art: 'tr_trolley' }, { y: 268, x: 428, top: 205, art: 'tr_pile' }], door: { x: 290, y: 125, back: true }, lanterns: [[128, 22], [246, 30], [334, 30], [464, 20]], windowLight: [[184, 56, 70], [290, 84, 50], [396, 56, 70]], plants: [[530, 20, 40, '#d99a54']],
  recipes: [
    { id: 'tr_whistle', name: 'First Whistle Tea', items: ['tr_tea', 'milk', 'honey'], cup: 'teacup', top: 'tr_ticket', color: '#d9a060', from: 0 },
    { id: 'tr_orchard', name: 'Orchard Stop', items: ['tr_apple', 'honey', 'tr_tea'], cup: 'mug', top: 'tr_maple', color: '#f0b83c', from: 2 },
    { id: 'tr_toffeepuff', name: 'Puffing Toffee', items: ['tr_toffee', 'milk', 'tr_apple'], cup: 'tr_chimney', top: 'tr_steam', color: '#ffd080', from: 5 },
    { id: 'tr_chugger', name: 'Chestnut Chugger', items: ['tr_chestnut', 'tr_chestnut', 'milk', 'tr_toffee', 'honey'], cup: 'mug', top: 'cream', color: '#9a5f40', from: 9 },
    { id: 'tr_branchline', name: 'Bramble Branch Line', items: ['tr_bramble', 'tr_bramble', 'tr_pear', 'honey', 'tr_tea'], cup: 'tr_lamp', top: 'tr_maple', color: '#9a4a9c', from: 13 },
    { id: 'tr_express', name: 'Pumpkin Express', items: ['tr_pumpkin', 'tr_pumpkin', 'milk', 'tr_toffee', 'tr_chestnut', 'honey', 'tr_apple'], cup: 'tr_chimney', top: 'tr_steam', color: '#f58a30', from: 18 },
    { id: 'tr_grandtour', name: 'The Grand Tour', items: ['tr_tea', 'milk', 'honey', 'tr_toffee', 'tr_apple', 'tr_pear', 'tr_bramble', 'tr_chestnut', 'tr_pumpkin'], cup: 'tr_lamp', top: 'tr_ticket', color: '#d8485a', from: 23 },
  ],
  cups: ['mug', 'teacup', 'tr_chimney', 'tr_lamp'], tops: ['cream', 'tr_ticket', 'tr_steam', 'tr_maple'], guests: [cats(tr_CLOTHES, 5, ['Purrr...', 'Tickets, please!', 'All aboard! Mew!', 'I love trains!', 'Window seat, please.']), tr_cases, tr_chuffy],
  shop: ['tr_pear', 'tr_bramble', 'tr_chestnut', 'tr_pumpkin'],   // ingredients to buy, cheapest first
  crew: {   // the station team
    taker: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'coat', c: '#2f4a7a', d: '#ffd05a', e: '#ffd05a' }, hat: 'tr_conductor', hatColor: '#3a5a90', eyes: '#9be86a' },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'vest', c: '#b83c40', d: '#fff4e4', sleeve: '#fff0dc' }, hat: 'tr_porter', hatColor: '#c8403c' },
    mixer: { animal: 'cat', fur: 'grey', pattern: 'bicolor', wear: { k: 'overalls', c: '#4a6f9a', d: '#f4e0c0' }, hat: 'tr_driver', eyes: '#ffb84a' },
    server: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'dress', c: '#2f7a70', d: '#ffe0a8' }, hat: 'tr_grand', hatColor: '#3f8a7c' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'cardigan', c: '#d9883c', d: '#fff0d8' }, hat: 'beret', hatColor: '#8a3a50', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: tr_room(), table: tr_table(), cauldron: paintCauldron('#a8603c'), tr_trolley: tr_trolley(), tr_pile: tr_pile(), front: tr_front(), ...tr_land() }), view: tr_view, bar: tr_bar, fire: 'coals', brew: '#ffb45a',
  // the departures board flips over, the clock tells the real time and the old engine still puffs
  live(g, p, t, bus) {
    const s = t % 9; g.drawImage(tr_page(bus > .1 ? -1 : Math.floor(t / 9) % tr_TRIPS.length, bus <= .1 && t > 9 && s < .5 ? 1 : 0), 5, 6);
    const now = new Date(), m = now.getMinutes() / 60, hand = (a, L, w) => { for (let i = -2; i < L; i++) p.rect(290 + Math.sin(a * TAU) * i - w / 2, 24 - Math.cos(a * TAU) * i - w / 2, w, w, '#4a2c38'); }; hand((now.getHours() % 12 + m) / 12, 8, 2); hand(m, 12, 1); p.rect(289, 23, 2, 2, '#d9483c');
    for (let i = 0; i < 3; i++) { const k = (t * .35 + i / 3) % 1; g.globalAlpha = (1 - k) * .5; p.flat(478 - k * 12, 112 - k * 12, 2 + k * 6, 2 + k * 4, '#ffffff'); } g.globalAlpha = 1;
  },
  // a tiny railway lantern on every table
  drawCandle(p, x, y, t) { const f = Math.sin(t * 7 + x) > 0; p.rect(x - 3, y, 7, 2, '#8f5a28').rect(x - 2, y - 5, 5, 5, f ? '#fff4b8' : '#ffe08a').rect(x, y - 3, 1, 2, '#ff9a3c').rect(x - 3, y - 6, 7, 1, '#ffcf5a').rect(x - 1, y - 8, 3, 2, '#d99a34').rect(x - 3, y - 5, 1, 5, '#d99a34').rect(x + 3, y - 5, 1, 5, '#8f5a28'); },
  drawLamp(p, x, y, s) { p.rect(x, 16, 1, y - 14, '#2a2030'); p.poly([[x + s - 3, y + 2], [x + s + 4, y + 2], [x + s + 9, y + 9], [x + s - 8, y + 9]], '#2f7a64'); p.rect(x + s - 3, y + 2, 3, 1, '#a8e8c8').rect(x + s - 6, y + 5, 3, 1, '#7ac8a4').rect(x + s - 8, y + 9, 17, 1, '#ffd05a'); p.ball(x + s + .5, y + 12, 4, 3.4, '#fff2b8', 1); },
  // a few leaves drift in through the door, and dust sparkles in the light
  air(g, p, t) { for (let i = 0; i < 12; i++) { g.globalAlpha = .2 + .3 * Math.sin(t * .7 + i * 2) ** 2; p.rect(20 + (i * 71 + t * 3) % 550, 122 + (i * 43) % 120, 1, 1, '#fff6d0'); } g.globalAlpha = 1; for (let i = 0; i < 4; i++) { const k = (t * .06 + i / 4) % 1, x = 290 + (i % 2 ? 1 : -1) * k * 130 + Math.sin(t * 1.3 + i) * 8, y = 108 + k * 110 + Math.sin(t * 2 + i) * 5; g.globalAlpha = Math.min(1, (1 - k) * 4, k * 8); p.rect(x, y, 3, Math.sin(t * 4 + i) > 0 ? 2 : 1, ['#ef7a34', '#f4b43c', '#d8483a', '#e89a3a'][i]).dot(x + 3, y - 1, '#8a4a34'); } g.globalAlpha = 1; },
  ambient: '#d8c2c2', warm: .66, sky: '#ffe4b8', floor: '#b08a74', lampLight: '#ffc060', lampPool: '#d99a54', candleLight: '#ffd070', lampGlow: .28, fly: null,
  rush: { come: 'Rush hour! The Whisker Express is here.', go: 'All aboard! The train is leaving. Great work!', fx: 'train' },
  // a bouncy tune like wheels on the rails, with chuffing steam, far-off whistles and birds
  sound: { chords: [[48, 55, 64], [53, 60, 65], [50, 57, 65], [43, 55, 62], [45, 52, 60], [53, 57, 64], [43, 55, 59], [48, 55, 64]], scale: [60, 62, 64, 65, 67, 69, 72, 74, 76], step: .27, every: 8, lead: ['triangle', .8, .05], busy: [.55, .25], wind: .025,
    nature(S, A, t, b) { if (b % 32 < 12 && b % 2 === 0) S.hiss('nature', t, .16, b % 4 ? .025 : .045, 520, 1.2); if (b % 64 === 14) for (const f of [587, 740, 880]) { S.tone('nature', f, t, .5, .007, 'triangle'); S.tone('nature', f, t + .65, 1, .007, 'triangle'); } if (b % 16 === 9 && Math.random() < .5) for (let i = 0; i < 3; i++) S.tone('nature', 2300 + i * 250, t + i * .11, .08, .008, 'sine', 2700); if (b % 48 === 30) wave(S, A, t, 400, 1800, 2.4, .05); } },
};
