'use strict';
/* Cat Potion Café: café 15, a grand old library on a rainy evening. */

/* ───────── Ingredients, toppings and cups. Everything new starts with lb_ so it never clashes with another café ───────── */
// A tiny leaf with a stalk, used on fruit
const lbSprig = (p, x, y, c = '#6fae52') => { p.rect(x, y - 3, 1, 4, '#6b4438'); leafShape(p, x + 1, y - 2, .7, -.15, c); };
Object.assign(ICONS, {
  lb_tea(p) { p.rect(3, 7, 14, 12, '#2f6f5a').rect(3, 7, 3, 12, '#4f9a7a').rect(14, 7, 3, 12, '#1f4a48'); p.rect(2, 4, 16, 4, '#e8b04a').rect(2, 4, 16, 1, '#ffe6a0').rect(2, 7, 16, 1, '#a8702c').rect(8, 2, 4, 2, '#ffd05a'); p.rect(5, 10, 10, 7, '#fff0d0').rect(5, 16, 10, 1, '#d8b890'); leafShape(p, 7, 15, .7, -.4, '#5f9f4a'); },
  lb_vanilla(p) { for (const [x, d] of [[5, .5], [9, .3]]) for (let i = 0; i < 15; i++) p.rect(x + i * d, 19 - i, 2, 1, '#5a3428').rect(x + i * d, 19 - i, 1, 1, '#9a6444'); petals(p, 13, 7, 5, 4, 2.8, '#fff2d0', '#ffc84a'); p.rect(5, 13, 7, 2, '#e8b04a').rect(5, 13, 7, 1, '#ffe08a'); },
  lb_plum(p) { p.ball(7, 12, 5.8, 6.2, '#7a3f9a', .3); p.ball(14, 13.4, 5, 5.2, '#a04a90', .3); for (let i = 0; i < 7; i++) p.dot(8.6 + Math.sin(i / 2) * .8, 8 + i, '#4a2468'); p.rect(4, 8, 2, 3, '#d8b0f0').rect(12, 10, 1, 3, '#f0b8dc'); lbSprig(p, 8, 6); },
  lb_inkberry(p) { for (let i = 0; i < 9; i++) p.rect(10 - i * .2, 2 + i, 1, 1, '#5b8a48'); leafShape(p, 10, 4, .85, -.1, '#5fa05a'); leafShape(p, 9, 5, -.8, 0, '#4f8a5a'); for (const [x, y] of [[5, 10], [11, 9], [15.4, 12.6], [8, 14.6], [13, 16.4]]) { p.ball(x, y, 3.2, 3.2, '#2f4fb0', .3); p.rect(x - 1, y - 2, 2, 1, '#a8c8ff').dot(x + 1, y + 1, '#1a2460'); } },
  lb_orange(p) { p.flat(11, 11, 8, 8, '#ff9a34'); p.flat(11, 11, 6.8, 6.8, '#fff0d0'); p.flat(11, 11, 6, 6, '#ffb84a'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; for (let r = 1; r < 6; r++) p.dot(11 + Math.cos(a) * r, 11 + Math.sin(a) * r, '#fff0d0'); } for (let i = 0; i < 22; i++) { const a = 1.6 + i / 22 * 3; p.rect(9 + Math.cos(a) * (8 - i * .1), 12 + Math.sin(a) * 7, 2, 2, i % 5 ? '#f07a24' : '#ffb870'); } p.rect(8, 7, 2, 1, '#fffbe0'); },
  lb_toffee(p) { for (const [x, y, c] of [[2, 11, '#c9772f'], [10, 12, '#b8642a'], [6, 4, '#d98a3a']]) { p.rect(x, y, 9, 7, ramp(c)[2]).rect(x, y, 9, 2, ramp(c)[4]).rect(x, y + 6, 9, 1, ramp(c)[1]).rect(x + 8, y + 1, 1, 6, ramp(c)[1]).rect(x + 2, y + 3, 3, 1, ramp(c)[3]); } p.rect(9, 4, 2, 7, '#d9485f').rect(9, 4, 1, 7, '#ff8a94').poly([[9, 11], [11, 11], [11, 14], [10, 12.6], [9, 14]], '#d9485f'); },
  // toppings
  lb_quill(p) { for (let i = 0; i < 14; i++) { const w = Math.sin((i + 2) / 16 * Math.PI) * 4 + .6; p.flat(6.5 + i * .72, 14 - i, w, 1.4, i % 4 === 2 ? '#e8b8d8' : '#fff4f0'); p.rect(6.5 + i * .72 + w - 1, 14 - i, 1, 1, '#c890c0'); } for (let i = 0; i < 18; i++) p.dot(3.6 + i * .72, 19 - i, '#d98a4a'); p.rect(3, 18, 2, 2, '#5a3428'); },
  lb_biscuit(p) { p.poly([[2, 5], [9, 7], [9, 18], [2, 16]], '#f0bc74'); p.poly([[18, 5], [10, 7], [10, 18], [18, 16]], '#dc9c54'); p.poly([[3, 6.6], [8, 8], [8, 15.6], [3, 14]], '#fff2dc'); p.poly([[17, 6.6], [11, 8], [11, 15.6], [17, 14]], '#fff8ec'); p.rect(9, 7, 1, 12, '#a86a3a'); for (const y of [9, 11]) p.rect(4, y, 3, 1, '#c98a5a').rect(13, y, 3, 1, '#c98a5a'); p.rect(13, 13, 1, 1, '#ff7a94').rect(15, 13, 1, 1, '#ff7a94').rect(13, 14, 3, 1, '#ff7a94').dot(14, 15, '#ff7a94'); },
  lb_sugarplum(p) { p.ball(10, 12, 7, 6.6, '#a85ac8', .4); for (const [x, y] of [[6, 9], [9, 7], [12, 9], [15, 11], [7, 13], [11, 13], [14, 15], [9, 16], [5, 11]]) p.rect(x, y, 1, 1, '#ffe8ff'); p.rect(6, 8, 2, 2, '#ffffff'); lbSprig(p, 10, 5, '#7fce6a'); p.rect(16, 3, 1, 3, '#fff4b0').rect(15, 4, 3, 1, '#fff4b0'); },
});
Object.assign(MORE_NAMES, { lb_tea: 'library tea', lb_vanilla: 'vanilla pods', lb_plum: 'velvet plums', lb_inkberry: 'ink-blue berries', lb_orange: 'orange slices', lb_toffee: 'bookmark toffee', lb_quill: 'a sugar quill', lb_biscuit: 'a storybook biscuit', lb_sugarplum: 'a sugar plum', lb_inkpot: 'ink pot cup', lb_globe: 'globe glass' });
Object.assign(CUP_SHAPE, {
  lb_inkpot: t => t < .05 ? .36 : t < .56 ? .42 : t < .72 ? .42 - (t - .56) * 1.25 : t < .9 ? .22 : .28,
  lb_globe: t => t < .05 ? .27 : t < .1 ? .19 : t < .18 ? .11 : .43 * Math.sqrt(Math.max(.14, 1 - ((t - .58) / .42) ** 2)),
});
Object.assign(CUP_LINE, { lb_inkpot: .62, lb_globe: .76 });
Object.assign(CUP_TINT, { lb_inkpot: ['#e8f0ff', '#a8c0f0', '#5f78c0'], lb_globe: ['#fff0c8', '#c8e8e0', '#d99a34'] });

/* ───────── The view: wet rooftops and a clock tower ───────── */
// One old house: tiled roof, chimney, and windows with lights on
function lbHouse(p, x, y, w, h, wall, roof, R, lit = .6) {
  const q = ramp(wall), r = ramp(roof), rh = w * .5; p.rect(x, y - h, w, h + 40, q[2]).rect(x, y - h, 2, h + 40, q[3]).rect(x + w - 4, y - h, 4, h + 40, q[1]);
  const cx = x + w * .72; p.rect(cx, y - h - rh - 1, 5, rh, mix(wall, '#3a2a50', .3)).rect(cx, y - h - rh - 1, 1, rh, q[3]).rect(cx - 1, y - h - rh - 2, 7, 2, r[3]);
  for (let i = 0; i < rh; i++) { const k = (i + 1) / rh, a = x + w / 2 - (w / 2 + 2) * k, W = (w + 4) * k; p.rect(a, y - h - rh + i, W, 1, i % 3 === 2 ? r[1] : r[2]).rect(a, y - h - rh + i, Math.max(1, W * .16), 1, r[3]); if (i % 3 === 1) for (let n = i % 2 * 2; n < W; n += 4) p.dot(a + n, y - h - rh + i, r[1]); }
  p.rect(x - 2, y - h, w + 4, 1, r[4]).rect(x - 2, y - h + 1, w + 4, 1, r[0]);          // a shiny wet gutter
  for (let Y = y - h + 5; Y < y + 24; Y += 11) for (let X = x + 4; X < x + w - 6; X += 9) { const on = R() < lit; p.rect(X - 1, Y - 1, 6, 8, q[0]).rect(X, Y, 4, 6, on ? '#ffc860' : '#4a5488'); p.rect(X, Y, 4, 1, on ? '#fff0b0' : '#7a88c0').rect(X, Y + 3, 4, 1, q[0]); }
}
function paintLbTown() {
  const w = 220, sky = new Px(w, 80), back = new Px(w, 80), tower = new Px(60, 90), near = new Px(w, 80), R = seeded(1515);
  fade(sky, 0, 0, w, 80, ['#343a78', '#444a90', '#5f5ea6', '#8472b0', '#b088b0', '#d8a0a0']);
  for (let i = 0; i < 12; i++) puff(sky, R() * w, 6 + R() * 24, .7 + R() * .8, i % 2 ? '#5a5c9c' : '#4a4c8c');
  for (let x = -6; x < w; x += 15 + R() * 6) { const W = 16 + R() * 8, H = 8 + R() * 12, c = '#6a66a4'; back.rect(x, 62 - H, W, 40, c).poly([[x - 2, 62 - H], [x + W + 2, 62 - H], [x + W / 2, 52 - H]], '#5a5896'); for (let i = 3; i < W - 3; i += 5) for (let j = 4; j < H + 10; j += 6) if (R() > .5) back.rect(x + i, 62 - H + j, 2, 3, '#f0b878'); }
  // the clock tower, with a cat on its weather vane
  const t = tower, s = ramp('#9a86a0'); t.rect(18, 40, 24, 50, s[2]).rect(18, 40, 4, 50, s[3]).rect(36, 40, 6, 50, s[1]); for (let y = 44; y < 90; y += 5) for (let x = 19 + y % 2 * 3; x < 40; x += 7) t.rect(x, y, 5, 1, s[1]);
  t.rect(14, 18, 32, 24, s[2]).rect(14, 18, 4, 24, s[3]).rect(40, 18, 6, 24, s[1]).rect(12, 16, 36, 3, s[4]).rect(12, 40, 36, 3, s[4]).rect(12, 43, 36, 1, s[0]);
  t.poly([[30, 3], [47, 16], [13, 16]], '#3f7a80'); t.poly([[30, 3], [24, 16], [13, 16]], '#6fb0a8'); for (let i = 6; i < 16; i += 3) t.rect(30 - i, i + 1, i * 2, 1, '#2f5a6a'); t.rect(27, 48, 6, 10, s[0]).rect(28, 49, 4, 9, '#ffc860').rect(28, 53, 4, 1, s[0]).rect(27, 66, 6, 10, s[0]).rect(28, 67, 4, 9, '#ffc860').rect(28, 71, 4, 1, s[0]);
  t.flat(30, 29.5, 11, 11, '#4a3450'); t.flat(30, 29.5, 10, 10, '#e8b04a'); t.flat(30, 29.5, 8.6, 8.6, '#fff4cc'); for (let i = 0; i < 12; i++) t.dot(29.5 + Math.sin(i * TAU / 12) * 7, 29 - Math.cos(i * TAU / 12) * 7, '#6b4438');
  t.rect(30, 0, 1, 4, '#ffd98a'); t.outline(.6);
  for (const [x, y, W, H, a, b] of [[-4, 74, 34, 14, '#8a6a88', '#6a4a7a'], [30, 76, 28, 8, '#a8806a', '#8a4a5a'], [60, 78, 34, 10, '#7a7098', '#4a5a88'], [128, 78, 34, 9, '#a8787a', '#7a4468'], [160, 76, 28, 15, '#8478a0', '#4a6a80'], [190, 77, 34, 10, '#a08070', '#8a4a5a']]) lbHouse(near, x, y, W, H, a, b, R, .7);
  return { lb_sky: sky.c, lb_back: back.c, lb_tower: tower.c, lb_near: near.c };
}
function drawLbTown(g, p, t, bus) {
  const X = 232, Y = 4; g.save(); g.beginPath(); g.rect(256, 4, 172, 76); g.clip(); g.drawImage(art.lb_sky, X + far(0), Y);
  for (let i = 0; i < 4; i++) { g.globalAlpha = .5; puff(p, 240 + (i * 61 + t * (1.5 + i % 2)) % 210 + far(.04), 14 + i % 3 * 7, .9, i % 2 ? '#6a68a8' : '#7a74b0'); } g.globalAlpha = 1;
  g.drawImage(art.lb_back, X + far(.1), Y + 2);
  // the tower, its glowing face and its moving hands
  const tx = 312 + far(.2), cx = tx + 30, cy = Y + 33; g.drawImage(art.lb_tower, tx, Y + 4); glow(g, cx, cy, 26, '#ffe08a', .35 + Math.sin(t * .8) * .05);
  for (const [a, l, c] of [[t * .1, 7, '#3a2538'], [t * .1 / 12 + 4, 5, '#a8404a']]) for (let i = 0; i < l; i++) p.dot(cx - .5 + Math.sin(a) * i, cy - .5 - Math.cos(a) * i, c); p.rect(cx - 1, cy - 1, 2, 2, '#3a2538');
  g.drawImage(art.lb_near, X + far(.32), Y + 2);
  for (const [x, y, s] of [[20, 50, 0], [181, 44, 2], [214, 50, 4]]) for (let i = 0; i < 4; i++) { const a = (t * .16 + i / 4 + s * .1) % 1; g.globalAlpha = (1 - a) * .4; p.flat(X + x + a * 9 + far(.32), Y + y - a * 20, 2 + a * 4, 1.5 + a * 3, '#e0d0e8'); } g.globalAlpha = 1;
  // the story tram brings the book club in rush hour
  if (bus > 0) { const x = Math.round(430 - bus * 118 + far(.42)), y = 53; p.rect(250, 76, 190, 2, '#3a2a50'); for (let i = 0; i < 2; i++) { const a = x + i * 58; p.rect(a, y, 54, 22, '#a83a4c').rect(a, y, 54, 3, '#f0c060').rect(a, y + 15, 54, 2, '#f0c060').rect(a, y + 20, 54, 2, '#5a2438').rect(a + 53, y + 4, 1, 16, '#6a2438'); for (let k = 0; k < 4; k++) { const wx = a + 4 + k * 12, f = ['#f0a050', '#8f97b5', '#f5dfb8', '#54495e', '#f4f0f6'][(k + i * 3) % 5]; p.rect(wx, y + 4, 10, 10, '#ffe8a0'); p.ball(wx + 5, y + 11, 3.6, 3.2, f, .3); p.rect(wx + 2, y + 6, 2, 3, f).rect(wx + 6, y + 6, 2, 3, f).dot(wx + 3, y + 10, '#2a1a30').dot(wx + 6, y + 10, '#2a1a30'); } for (const k of [10, 42]) p.ball(a + k, y + 22, 3, 2.6, '#4a4058'); } }
  // two layers of rain, then drops that run down the glass
  for (let i = 0; i < 70; i++) { const n = i % 2, x = 254 + (i * 37 + 900 - t * (n ? 16 : 26) % 900) % 180, y = 2 + (i * 29 + t * (n ? 95 : 150)) % 82; p.rect(x, y, 1, n ? 3 : 5, n ? '#a8b0e066' : '#d8e4ff88').rect(x - 1, y + (n ? 3 : 5), 1, 2, '#d8e4ff55'); }
  for (let i = 0; i < 17; i++) { const v = (t * (.05 + i % 4 * .02) + i * .37) % 1, x = 262 + (i * 53) % 158 + Math.round(Math.sin(v * 14 + i)), y = 8 + v * 70; p.rect(x, y - 7, 1, 7, '#e8f0ff44').rect(x, y, 2, 2, '#e8f4ff').dot(x, y, '#ffffff'); }
  g.restore();
}

/* ───────── The room ───────── */
const LB_SPINES = ['#a8404a', '#2f6f5a', '#34589a', '#c98a34', '#6a4a8a', '#7a4a34', '#b8603a', '#3f7f8a', '#e0c898', '#8a3a5a'];
// A row of old books standing on a shelf. y is the bottom, H is the space above it
function lbBooks(p, x0, x1, y, H, R) {
  for (let x = x0; x < x1 - 2;) {
    if (R() < .09 && x1 - x > 16) { let b = y; for (let i = 0; i < 3 + R() * 2; i++) { const c = ramp(LB_SPINES[Math.floor(R() * 10)]), w = 12 - i; b -= 4; p.rect(x + i % 2, b, w, 4, c[2]).rect(x + i % 2, b, w, 1, c[3]).rect(x + i % 2, b + 3, w, 1, c[0]).rect(x + 2 + i % 2, b + 1, 2, 2, '#ffd98a'); } x += 14; continue; }   // a pile lying flat
    const w = Math.min(x1 - x, 4 + Math.floor(R() * 4)), h = Math.round(H * (.66 + R() * .3)), c = ramp(LB_SPINES[Math.floor(R() * 10)]), gold = R() > .4 ? '#ffd98a' : c[4];
    p.rect(x, y - h, w, h, c[2]).rect(x, y - h, 1, h, c[3]).rect(x + w - 1, y - h, 1, h, c[0]).rect(x, y - h, w, 1, c[4]); p.rect(x + 1, y - h + 3, w - 2, 1, gold).rect(x + 1, y - 4, w - 2, 1, gold); if (w > 5) p.rect(x + 2, y - h + 6, w - 4, 4, gold).rect(x + 2, y - h + 7, w - 4, 1, c[1]); x += w;
  }
}
const LB_WOOD = '#8a5238', LB_DARK = '#38202e';
function lbPost(p, x, y0, y1) { const q = ramp(LB_WOOD); p.rect(x, y0, 6, y1 - y0, q[2]).rect(x, y0, 1, y1 - y0, q[4]).rect(x + 5, y0, 1, y1 - y0, q[0]).rect(x + 2, y0 + 6, 2, y1 - y0 - 12, q[1]).rect(x + 3, y0 + 6, 1, y1 - y0 - 12, q[3]); p.rect(x - 1, y0, 8, 3, '#d99a4a').rect(x - 1, y0, 8, 1, '#ffd98a').rect(x - 1, y1 - 4, 8, 4, q[1]).rect(x - 1, y1 - 4, 8, 1, q[3]); }
function lbPlank(p, l, r, y) { const q = ramp('#a8663f'); p.rect(l, y, r - l, 4, q[2]).rect(l, y, r - l, 1, q[4]).rect(l, y + 3, r - l, 1, q[0]); p.g.globalAlpha = .45; p.rect(l, y + 4, r - l, 3, '#1c1026'); p.g.globalAlpha = 1; }
function paintLibrary() {
  const W = 600, p = new Px(W, 270), R = seeded(150), wall = 114, wood = ramp(LB_WOOD);
  p.rect(0, 0, W, wall, LB_DARK);
  // bookcases all the way along the wall
  for (const [l, r, ys] of [[0, 66, [22]], [164, 214, [34, 61, 88, 113]], [476, 600, [34, 61, 88, 113]]]) for (let i = 0; i < ys.length; i++) { const y = ys[i]; lbBooks(p, l, r, y, i ? 23 : y - 11, R); lbPlank(p, l, r, y); }
  for (const x of [237, 447]) for (const y of [42, 75, 108]) { p.rect(x - 20, y - 30, 40, 30, '#4a2a36'); for (let i = -20; i < 20; i += 8) p.rect(x + i, y - 30, 1, 30, '#3a2030'); lbPlank(p, x - 21, x + 21, y); }
  // the front door: green, with a rainy pane of glass
  p.rect(2, 26, 60, 90, wood[0]).rect(4, 27, 56, 89, wood[2]).rect(4, 27, 56, 1, wood[4]).rect(4, 27, 1, 89, wood[4]).rect(9, 32, 46, 84, '#241828'); p.rect(11, 34, 42, 82, '#2f6a58').rect(11, 34, 1, 82, '#5fa888').rect(52, 34, 1, 82, '#1a3f40');
  p.flat(32, 57, 16, 19, '#1f4a48'); p.rect(16, 56, 32, 18, '#1f4a48'); p.flat(32, 57, 14, 17, '#5a62a8'); p.rect(18, 56, 28, 16, '#5a62a8'); for (let i = 0; i < 7; i++) p.flat(20 + i * 4, 70 - i % 3, 3, 5 + i % 3 * 2, '#45497f'); for (let i = 0; i < 16; i++) p.rect(20 + R() * 24, 44 + R() * 24, 1, 4, '#b8c4f0'); p.rect(26, 63, 3, 4, '#ffc860').rect(38, 65, 3, 3, '#ffc860'); p.rect(31, 40, 2, 34, '#2f6a58').rect(17, 56, 30, 2, '#2f6a58');
  p.rect(16, 80, 14, 28, '#245648').rect(16, 80, 14, 1, '#1a3f40').rect(17, 107, 13, 1, '#5fa888').rect(34, 80, 14, 28, '#245648').rect(34, 80, 14, 1, '#1a3f40').rect(35, 107, 13, 1, '#5fa888'); p.ball(49, 78, 2.6, 2.6, '#ffca5a', .4); p.rect(48, 82, 2, 3, '#a8702c');
  // floor: warm wood in a zigzag pattern
  for (let y = wall - 10; y < 280; y += 10) for (let x = -20, i = 0; x < W + 20; x += 20, i++) { const q = ramp(mix('#96604a', R() > .5 ? '#824e40' : '#a8704e', Math.round(R() * 7) / 10)), up = i % 2; for (let k = 0; k < 20; k++) { const Y = y + (up ? k >> 1 : 9 - (k >> 1)) - 5; if (Y < wall - 9) continue; p.rect(x + k, Math.max(wall, Y), 1, 10 - Math.max(0, wall - Y), q[2]); if (Y >= wall) p.dot(x + k, Y, mix(q[2], '#fff0c0', .14)); p.dot(x + k, Math.max(wall, Y + 9), mix(q[2], '#2a1a3a', .3)); if (k % 7 === 3 && Y + 4 >= wall) p.rect(x + k, Y + 4, 3, 1, q[R() > .5 ? 1 : 3]); } }
  p.rect(0, wall - 4, W, 4, wood[1]).rect(0, wall - 4, W, 1, wood[3]).rect(0, wall, W, 3, '#2a1626');
  // the reading rug, with cut corners, moons, stars and a big paw
  const rug = (d, c) => { const l = 112 + d, r = 480 - d, a = 162 + d * .7, b = 262 - d * .7, k = 14; p.poly([[l + k, a], [r - k, a], [r, a + k], [r, b - k], [r - k, b], [l + k, b], [l, b - k], [l, a + k]], c); };
  rug(-2, '#2a1a34'); rug(0, '#c98a3a'); rug(3, '#ffd98a'); rug(4, '#2a3f78'); rug(13, '#ffd98a'); rug(14, '#8a3048'); rug(18, '#a03c50');
  for (let x = 134; x < 462; x += 15) for (const y of [167, 255]) p.poly([[x, y - 3], [x + 3, y], [x, y + 3], [x - 3, y]], x / 15 % 2 < 1 ? '#ffd98a' : '#7fa8e0'); for (let y = 184; y < 244; y += 13) for (const x of [119, 473]) p.poly([[x, y - 3], [x + 3, y], [x, y + 3], [x - 3, y]], '#ffd98a');
  for (const [x, s] of [[178, 1], [414, -1]]) { p.flat(x, 212, 19, 14, '#e8b04a'); p.flat(x + s * 8, 209, 17, 12, '#a03c50'); p.g.drawImage(icon('stardust'), x + s * 7 - 9, 200, 18, 18); }
  p.flat(296, 212, 44, 29, '#ffd98a'); p.flat(296, 212, 42, 27.5, '#2a3f78'); p.flat(296, 219, 15, 10, '#e8b04a'); for (const [x, y] of [[-19, -3], [-7, -13], [7, -13], [19, -3]]) p.flat(296 + x, 212 + y, 5.4, 5, '#e8b04a');
  for (let i = 0; i < 1100; i++) { p.g.globalAlpha = .13; p.rect(116 + R() * 356, 166 + R() * 92, 3, 1, R() > .5 ? '#ffe8c0' : '#1c1236'); } p.g.globalAlpha = 1;
  // tall window over the rooftops: a curved top, thin bars and a low bookcase below it
  p.rect(256, 4, 172, 76, wood[0]); p.rect(258, 5, 168, 74, wood[2]).rect(258, 5, 168, 1, wood[4]).rect(258, 5, 1, 74, wood[4]);
  hole(p, () => { p.flat(342, 34, 79, 26, '#000'); p.rect(263, 33, 158, 42, '#000'); });
  for (let i = 0; i < 150; i++) { const a = Math.PI + i / 149 * Math.PI; p.rect(342 + Math.cos(a) * 80 - 1, 34 + Math.sin(a) * 27 - 1, 2, 2, '#e0a050').dot(342 + Math.cos(a) * 80 - 1, 34 + Math.sin(a) * 27 - 1, '#ffe0a0'); }
  for (const [x, y] of [[268, 11], [416, 11]]) { p.ball(x, y, 4, 3.6, '#e8b04a', .3); for (const s of [-1, 1]) p.poly([[x + s * 3 - 1, y - 2], [x + s * 3 + 2, y - 2], [x + s * 4, y - 6]], '#ffd98a'); }      // little carved cat faces in the corners
  for (const x of [302, 380]) p.rect(x, 12, 3, 63, wood[1]).rect(x, 12, 1, 63, '#d99a5a'); p.rect(263, 33, 158, 2, wood[1]).rect(263, 33, 158, 1, '#d99a5a');
  // velvet curtains tied back at the sides
  for (const s of [-1, 1]) for (let y = 6; y < 77; y++) { const k = y < 50 ? 15 - (y / 50) ** 2 * 10 : 5 + (y - 50) * .2; for (let i = 0; i < k; i++) p.dot(s < 0 ? 260 + i : 423 - i, y, ['#a83a50', '#c8506a', '#a83a50', '#7a2840'][(i + (y >> 4)) % 4]); if (y > 48 && y < 52) p.rect(s < 0 ? 259 : 418, y, 7, 1, '#ffd98a'); }
  p.rect(258, 81, 168, 29, '#4a2a36'); lbPlank(p, 256, 428, 77); lbPlank(p, 258, 426, 108); lbBooks(p, 261, 272, 108, 24, R); lbBooks(p, 308, 324, 108, 24, R); lbBooks(p, 360, 376, 108, 24, R); lbBooks(p, 412, 424, 108, 24, R);
  // carved posts, and a cornice with gold leaves along the top
  for (const x of [62, 162, 211, 254, 424, 469, 594]) if (x !== 62 && x !== 162) lbPost(p, x, 8, wall);
  p.rect(0, 0, W, 9, wood[2]).rect(0, 0, W, 1, wood[4]).rect(0, 8, W, 2, wood[0]).rect(0, 6, W, 1, '#d99a4a'); for (let x = 6; x < W; x += 12) p.flat(x, 3.6, 3, 1.6, x % 24 < 12 ? '#ffd98a' : '#5fa07a');
  // stone fireplace with a wide mantel and a portrait of the first librarian
  p.rect(66, 8, 98, 108, '#5a4a62'); for (let y = 9, r = 0; y < 116; y += 9, r++) for (let x = 66 - r % 2 * 9; x < 164; x += 18) { const X = Math.max(67, x), w = Math.min(163, x + 17) - X; if (w < 3) continue; const q = ramp(mix('#a8949c', R() > .5 ? '#8a8098' : '#c0a898', Math.round(R() * 8) / 10)); p.rect(X, y, w, 8, q[2]).rect(X, y, w, 1, q[4]).rect(X, y + 7, w, 1, q[1]); if (R() > .4) p.rect(X + 2 + R() * w * .5, y + 3, 3, 1, q[1]); }
  p.flat(115, 84, 37, 32, '#e0ccc0'); p.rect(78, 84, 74, 32, '#e0ccc0'); p.flat(115, 85, 34, 30, '#7a6070'); p.flat(115, 86, 32, 28, '#22141e'); p.rect(83, 86, 64, 32, '#22141e'); for (let y = 66; y < 116; y += 8) p.rect(90, y, 50, 1, '#38222c');
  for (const x of [70, 152]) { p.rect(x, 58, 8, 58, '#d8c4bc').rect(x, 58, 1, 58, '#fff0e4').rect(x + 7, 58, 1, 58, '#8a7480').rect(x + 3, 62, 1, 48, '#b09aa0').rect(x + 5, 62, 1, 48, '#b09aa0').rect(x - 1, 112, 10, 5, '#c0a8a8'); }
  p.rect(62, 50, 106, 5, '#e8d4c8').rect(62, 50, 106, 1, '#fff6ec').rect(64, 55, 102, 3, '#a89098').rect(62, 117, 106, 6, '#b8a0a4').rect(62, 117, 106, 1, '#f0dcd0').rect(62, 122, 106, 1, '#4a3a4a');
  p.rect(94, 10, 42, 38, '#8a5a28').rect(95, 11, 40, 36, '#ffd06a').rect(97, 13, 36, 32, '#a8702c').rect(98, 14, 34, 30, '#34525a'); for (let i = 0; i < 40; i++) p.rect(98 + R() * 31, 14 + R() * 28, 3, 1, '#3f626a');
  p.g.save(); p.g.beginPath(); p.g.rect(98, 14, 34, 30); p.g.clip(); p.g.drawImage(drawChar({ animal: 'cat', fur: 'silver', pattern: 'tabby', fluff: 1, eyes: '#ffc85a', wear: { k: 'cardigan', c: '#6a3f6a', d: '#fff0d0' }, hat: 'glasses' }), 87, 0); p.g.restore();
  // on the mantel: candles, a tiny clock and a plant
  for (const x of [72, 80]) p.rect(x, x < 76 ? 40 : 44, 4, x < 76 ? 10 : 6, '#fff0d8').rect(x, x < 76 ? 40 : 44, 1, 10 - (x > 76 ? 4 : 0), '#ffffff').rect(x - 1, 49, 6, 1, '#d99a34'); p.ball(144, 44, 5, 5.6, '#8a4a34', .3); p.flat(144, 43, 3.4, 3.4, '#fff4d8'); p.rect(144, 41, 1, 3, '#3a2538').rect(144, 43, 2, 1, '#3a2538'); p.ball(156, 46, 4, 4, '#c96f4a', .2); fern(p, 156, 43, 8, '#5fae62');
  // the borrowing desk: green leather front, stamps, cups and a tall ladder on a brass rail
  p.rect(476, 11, 118, 2, '#ffca5a').rect(476, 13, 118, 1, '#8a5424'); for (const x of [572, 586]) for (let y = 10; y < 90; y++) { const X = x + (y - 10) * .06; p.rect(X, y, 3, 1, '#d99a5c').rect(X, y, 1, 1, '#ffd09a').rect(X + 2, y, 1, 1, '#7a4630'); } for (let y = 18; y < 88; y += 9) p.rect(574 + y * .05, y, 14, 3, '#e8b078').rect(574 + y * .05, y, 14, 1, '#ffdcaa').rect(574 + y * .05, y + 2, 14, 1, '#8a5238'); p.ball(574, 11, 2.6, 2.6, '#ffca5a', .3); p.ball(588, 11, 2.6, 2.6, '#ffca5a', .3);
  counterBox(p, 474, 600, '#b8703f', '#7a4434', 20); for (let x = 480; x < 592; x += 20) { p.rect(x + 1, 101, 15, 22, '#d99a4a').rect(x + 2, 102, 13, 20, '#2f6a58').rect(x + 2, 102, 13, 1, '#5fa888'); p.rect(x + 8, 107, 1, 9, '#ffd98a').poly([[x + 4, 107], [x + 8, 109], [x + 8, 116], [x + 4, 114]], '#ffd98a').poly([[x + 13, 107], [x + 9, 109], [x + 9, 116], [x + 13, 114]], '#ffe8b8'); }
  drawCup(p.g, 'lb_inkpot', 487, 89, 14, .7, '#3f5fc8', [], 0, .9); p.g.drawImage(icon('lb_quill'), 485, 60, 18, 18); 
  for (const [i, c] of ['#a8404a', '#34589a', '#c98a34'].entries()) { const q = ramp(c); p.rect(562 + i, 84 - i * 5, 22 - i * 2, 5, q[2]).rect(562 + i, 84 - i * 5, 22 - i * 2, 1, q[3]).rect(580 - i, 85 - i * 5, 3, 3, '#fff0d0').rect(565 + i, 85 - i * 5, 1, 3, '#ffd98a'); }
  // doormat, umbrella stand and piles of books waiting to go home
  p.flat(32, 128, 27, 7.5, '#2a1a34'); p.flat(32, 127, 26, 7.5, '#4a7a68'); p.flat(32, 127, 22, 5.6, '#6fa084'); p.flat(32, 128.6, 3.8, 2.4, '#ffe8b8'); for (const x of [-4, -1, 2, 5]) p.rect(31 + x - 1, 124, 2, 1, '#ffe8b8');
  for (const [x, y, n, s] of [[588, 156, 6, 3], [570, 158, 3, 7], [10, 160, 4, 5], [504, 264, 3, 2]]) { p.flat(x, y + 1, 12, 3, '#2a1a3488'); for (let i = 0; i < n; i++) { const q = ramp(LB_SPINES[(i * 3 + s) % 10]), X = x - 9 + (i * 5 + s) % 4, Y = y - 5 - i * 5; p.rect(X, Y, 18, 5, q[2]).rect(X, Y, 18, 1, q[4]).rect(X, Y + 4, 18, 1, q[0]).rect(X + 15, Y + 1, 3, 3, '#fff0d0').rect(X + 3, Y + 1, 1, 3, '#ffd98a').rect(X + 5, Y + 1, 1, 3, '#ffd98a'); } }
  here.jars.forEach(j => paintJar(p, j, '#e0a040')); return p.c;
}
function paintLbTable() {                 // a round reading table with an open book on it
  const p = new Px(56, 40), q = ramp('#8a4a34'); p.poly([[24, 24], [32, 24], [34, 33], [22, 33]], q[1]); p.rect(25, 24, 2, 9, q[3]); for (const s of [-1, 1]) { p.poly([[28, 31], [28 + s * 14, 35], [28 + s * 15, 38], [28, 36]], q[s < 0 ? 2 : 1]); p.ball(28 + s * 14, 37, 3, 2, '#e8b04a', .3); }
  p.flat(28, 19, 25, 9, q[0]); p.flat(28, 18, 25, 9, q[1]); p.flat(28, 16, 25, 8.6, '#d99a4a'); p.flat(28, 16, 23.6, 7.8, '#a8603c'); p.flat(28, 16, 19, 6, '#2f6a58'); p.flat(28, 16, 18, 5.4, '#3f8068'); p.rect(20, 13, 14, 1, '#5fa888');
  p.poly([[5, 14], [11, 13], [11, 19], [5, 20]], '#fff4dc'); p.poly([[12, 13], [18, 14], [18, 20], [12, 19]], '#f0dcc0'); p.rect(4, 20, 7, 1, '#a8404a').rect(12, 20, 7, 1, '#a8404a').rect(11, 13, 1, 8, '#c8a888'); for (const y of [15, 17]) p.rect(6, y, 4, 1, '#a89098').rect(13, y, 4, 1, '#a89098');
  return p.outline().c;
}
function paintLbGlobe() {                 // a big globe in a wooden stand. The lands look like paws and fish
  const p = new Px(60, 76), q = ramp('#9a5a38'); for (const s of [-1, 1]) { p.poly([[30 + s * 24, 34], [30 + s * 27, 34], [30 + s * 20, 73], [30 + s * 16, 73]], q[s < 0 ? 3 : 1]); p.ball(30 + s * 18, 72, 3, 2.6, '#e8b04a', .2); } p.rect(14, 60, 32, 3, q[2]).rect(14, 60, 32, 1, q[4]).rect(29, 54, 3, 8, '#d99a34');
  for (let i = 0; i < 90; i++) { const a = i / 90 * TAU; p.rect(30 + Math.cos(a) * 24 - 1, 30 + Math.sin(a) * 25 - 1, 3, 3, a > 2.4 && a < 5 ? '#ffe08a' : '#c98a34'); } p.ball(30, 30, 21, 21, '#4f8ab0', .2);
  p.atop(() => { const land = (x, y, a, b, c = '#8fae5a') => p.ball(x, y, a, b, c, .3); p.g.save(); p.g.beginPath(); p.g.arc(30, 30, 20, 0, TAU); p.g.clip(); land(20, 26, 6, 5); land(14, 19, 2.6, 2.6); land(20, 17, 2.6, 2.8); land(26, 19, 2.6, 2.6); land(38, 38, 8, 4.4, '#e0b060'); p.poly([[44, 38], [50, 33], [50, 43]], '#e0b060'); p.dot(33, 37, '#4a3040'); land(42, 20, 5, 4, '#c98a6a'); land(20, 44, 5, 3, '#8fae5a'); p.g.globalAlpha = .4; for (const y of [18, 30, 42]) p.rect(9, y, 42, 1, '#d8f0ff'); p.g.globalAlpha = 1; p.g.restore(); });
  p.flat(22, 17, 4, 2, '#d8f4ffaa'); p.ball(30, 5, 3, 3, '#ffd05a', .4); p.rect(3, 31, 5, 3, '#e8b04a').rect(52, 31, 5, 3, '#c98a34'); return p.outline().c;
}
function paintLbChair() {                 // a squashy armchair with a blanket and a half-read book
  const p = new Px(66, 66), c = '#8a3448', q = ramp(c); for (const x of [10, 51]) p.rect(x, 58, 5, 6, '#6b4030').rect(x, 58, 1, 6, '#a8704a'); p.ball(33, 24, 24, 21, c, .1); p.rect(10, 24, 46, 30, q[2]).rect(10, 24, 2, 28, q[3]); for (let y = 0; y < 3; y++) for (let x = 0; x < 4 - y % 2; x++) { p.rect(18 + x * 10 + y % 2 * 5, 13 + y * 8, 2, 2, q[0]).dot(18 + x * 10 + y % 2 * 5, 12 + y * 8, q[4]); }
  p.ball(33, 45, 20, 7, '#a84458', .4); p.rect(14, 46, 38, 11, q[1]).rect(14, 46, 38, 1, q[3]); for (const s of [-1, 1]) { p.ball(33 + s * 24, 38, 7.4, 7, c, .4); p.rect(33 + s * 24 - 6, 40, 13, 18, q[s < 0 ? 2 : 1]).rect(33 + s * 24 - 6, 40, 1, 18, q[3]); p.flat(33 + s * 24, 38, 3.4, 3.2, q[1]); p.dot(33 + s * 24, 37, '#ffd98a'); }
  p.poly([[42, 6], [55, 13], [57, 36], [46, 34]], '#e8b04a'); for (let i = 0; i < 4; i++) p.poly([[42 + i, 10 + i * 6], [56, 15 + i * 6], [56, 17 + i * 6], [42 + i, 12 + i * 6]], i % 2 ? '#fff0d0' : '#3f7f8a'); for (let i = 0; i < 6; i++) p.rect(46 + i * 2, 34 + i * .4, 1, 3, '#fff0d0');
  p.poly([[20, 42], [30, 40], [30, 47], [20, 49]], '#fff4dc'); p.poly([[31, 40], [41, 42], [41, 49], [31, 47]], '#f0dcc0'); p.rect(20, 49, 21, 1, '#34589a'); for (const y of [43, 45]) p.rect(22, y, 6, 1, '#a89098').rect(33, y, 6, 1, '#a89098'); return p.outline().c;
}
function paintLbFront() {                 // a velvet curtain with a gold edge, close to the camera
  const p = new Px(700, 270); for (let x = 0; x < 700; x++) { const k = Math.abs(Math.sin(x / 50)), y = 1 + k * 2; p.rect(x, 0, 1, y, x % 7 < 2 ? '#3f1830' : '#54203a').rect(x, y, 1, 1, '#b8803a'); }
  return p.c;
}
function lbBar(g2, w, h, t) {             // the desk where you finish a drink, with shelves behind it
  const p = new Px(g2), R = seeded(33); p.rect(0, 0, w, 114, LB_DARK); for (const y of [34, 71, 108]) { lbBooks(p, 0, w, y, 31, R); lbPlank(p, 0, w, y); } p.g.globalAlpha = .5; p.rect(0, 0, w, 112, '#2a1834'); p.g.globalAlpha = 1; for (const x of [26, w - 26]) glow(g2, x, 78, 60, '#ffc870', .5 + Math.sin(t * 2 + x) * .03);
  p.rect(0, 112, w, 38, '#a8603c').rect(0, 112, w, 2, '#f0b878').rect(0, 117, w, 28, '#2f6a58').rect(0, 117, w, 1, '#ffd98a').rect(0, 144, w, 1, '#ffd98a'); for (let i = 0; i < 60; i++) p.rect(R() * w, 119 + R() * 24, 4, 1, '#3f8068');
  for (const x of [26, w - 26]) { p.flat(x, 118, 11, 3.4, '#c98a34'); p.flat(x, 117, 9, 2.4, '#ffd98a'); p.rect(x - 1, 86, 3, 31, '#d99a34').rect(x - 1, 86, 1, 31, '#ffe08a'); p.poly([[x - 12, 78], [x + 12, 78], [x + 18, 90], [x - 18, 90]], '#2f8a68'); p.poly([[x - 12, 78], [x - 5, 78], [x - 9, 90], [x - 18, 90]], '#6fc8a0'); p.rect(x - 18, 90, 36, 2, '#fff4b8'); } return p;
}

/* ───────── Who comes to read. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
const lbLens = (p, X, Y) => { p.poly([[X + 1, Y + 3], [X + 3, Y + 2], [X + 6, Y + 8], [X + 4, Y + 9]], '#8a5238'); p.flat(X, Y, 5, 5, '#ffca5a'); p.flat(X, Y, 3.8, 3.8, '#c8f0ff'); p.rect(X - 2, Y - 2, 2, 1, '#ffffff'); };
Object.assign(WARDROBE, {
  // a detective's hat with a peak at both ends, and a magnifying glass
  lb_detective(p, x, y, fx, back, c) { p.ball(x, y, 10.5, 7, c, .2); p.atop(() => { }); for (const i of [-6, -1, 4]) p.rect(x + i, y - 5 + Math.abs(i) * .3, 1, 8, c[1]); p.rect(x - 9, y - 1, 18, 1, c[3]); for (const s of [-1, 1]) p.ball(x + s * 9, y + 4, 6, 2.2, c, .4); p.rect(x - 10, y + 2, 20, 2, c[1]); p.rect(x - 3, y - 8, 6, 2, c[4]).rect(x - 1, y - 9, 2, 3, c[1]); if (!back) lbLens(p, x + 11, y + 27); },
  // a wizard's hat with a moon and stars, and a wand with a star on it
  lb_wizard(p, x, y, fx, back, c) { p.ball(x, y + 3, 17, 3.6, c, .1); p.poly([[x - 10, y + 3], [x + 10, y + 3], [x + 5, y - 9], [x + 9, y - 17], [x - 1, y - 13]], c[2]); p.poly([[x - 10, y + 3], [x - 5, y + 3], [x + 1, y - 12], [x - 1, y - 13]], c[3]); p.rect(x - 9, y, 18, 3, '#ffd05a').rect(x - 9, y, 18, 1, '#fff0b0'); p.flat(x + 2, y - 5, 2.6, 2.6, '#ffe48a'); p.flat(x + 3.4, y - 6, 2, 2, c[2]); p.dot(x - 4, y - 3, '#fff4c0').dot(x + 4, y - 12, '#fff4c0'); if (!back) { for (let i = 0; i < 9; i++) p.rect(x + 10 + i * .3, y + 33 - i, 1, 1, '#8a5238'); p.rect(x + 12, y + 21, 3, 3, '#ffe04a').rect(x + 11, y + 22, 5, 1, '#fff4b0').rect(x + 13, y + 20, 1, 5, '#fff4b0'); } },
  // the librarian: gold half-moon glasses on a chain, and a pencil behind one ear
  lb_librarian(p, x, y, fx, back, c) { p.ball(x, y, 5, 3.6, c, .3); p.rect(x - 4, y + 1, 8, 1, c[1]); for (let i = 0; i < 13; i++) p.rect(x - 7 + i, y + 1 - i * .5, 1, 2, i > 10 ? '#ff9ab0' : i < 2 ? '#3a2538' : '#ffc23f'); if (back) return; for (const s of [-1, 1]) { const X = x + fx + s * (fx ? 6 : 7); for (let i = 0; i < 12; i++) { const a = i / 11 * Math.PI; p.dot(X + Math.cos(a) * 4.6, y + 10 + Math.sin(a) * 4, '#e8a02c'); } p.rect(X - 5, y + 10, 10, 1, '#ffd05a'); for (let i = 0; i < 7; i++) p.dot(x + s * (12 + (i > 3 ? 0 : 1)) , y + 11 + i, '#ffd05a'); } p.rect(x + fx - 2, y + 10, 4, 1, '#ffd05a'); },
  // the poet: a beret with a feather, a floppy scarf and a page of rhymes
  lb_poet(p, x, y, fx, back, c) { p.ball(x - 2, y, 12, 5, c, .3); p.rect(x - 9, y + 3, 17, 2, c[1]); for (let i = 0; i < 10; i++) p.flat(x + 7 + i * .5, y - i, 1 + Math.sin(i / 9 * Math.PI) * 2, 1, i % 3 ? '#fff6ea' : '#e8c0d8'); p.ball(x, y + 20, 9.5, 3, '#e8b04a', .3); if (!back) { p.rect(x - 8, y + 21, 4, 8, '#e8b04a').rect(x - 8, y + 28, 4, 1, '#fff0c0'); p.poly([[x + 6, y + 25], [x + 14, y + 23], [x + 15, y + 33], [x + 7, y + 35]], '#fffaf0'); for (const i of [0, 2, 4]) p.rect(x + 8, y + 27 + i, 5 - i % 4 / 2, 1, '#7a78a8'); } },
  // a bright rain hat, still dripping
  lb_rainhat(p, x, y, fx, back, c) { p.ball(x, y + 3, 16, 4, c, .2); p.ball(x, y - 1, 10, 6.6, c, .3); p.rect(x - 9, y + 1, 18, 1, c[1]); for (const [a, b] of [[-12, 6], [13, 8], [-5, -4], [4, -3]]) p.rect(x + a, y + b, 1, 2, '#a8e0ff').dot(x + a, y + b, '#ffffff'); },
  // a sleepy cap for bedtime stories
  lb_nightcap(p, x, y, fx, back, c) { p.ball(x, y, 9.6, 6, c, .2); p.poly([[x - 6, y - 4], [x + 6, y - 5], [x + 15, y + 2], [x + 14, y + 8], [x + 8, y]], c[2]); for (const i of [-5, 0, 5]) p.rect(x + i, y - 4 + Math.abs(i) * .2, 2, 6, c[4]); p.rect(x - 10, y + 2, 20, 3, '#fff4e4').rect(x - 10, y + 4, 20, 1, '#d8c0c8'); p.ball(x + 15, y + 9, 3, 3, '#fff8ee', .5); },
});
const LIBRARY_CLOTHES = [
  () => ({ wear: { k: 'cardigan', c: any('#4f7f6a', '#8a4a5a', '#5a5a90'), d: '#fff0d8', e: '#ffd05a' }, hat: 'lb_librarian', hatColor: any('#7a4a3a', '#5a4a68') }),
  () => { const c = any('#a8744a', '#7a7a5a', '#8a6a78'); return { wear: { k: 'coat', c, e: '#fff0c0' }, hat: 'lb_detective', hatColor: c }; },
  () => { const [c, d] = any(['#4a4a9a', '#ffe07a'], ['#7a3f8a', '#ffd0f0'], ['#2f7a7a', '#fff0a0']); return { wear: { k: 'dress', c, d, e: '#ffd05a' }, hat: 'lb_wizard', hatColor: c }; },
  () => ({ wear: { k: 'stripes', c: '#fff4e4', d: any('#3f5fa0', '#8a3f5a', '#3a3a58') }, hat: 'lb_poet', hatColor: any('#a83a50', '#34589a', '#4a4058') }),
  () => { const c = any('#ffc93a', '#f0705a', '#5fa8d8'); return { wear: { k: 'coat', c, e: '#fff8e0' }, hat: 'lb_rainhat', hatColor: c }; },
  () => { const c = any('#7f9ad8', '#c88ab0', '#7fb09a'); return { wear: { k: 'plaid', c, d: '#fff0e0' }, hat: 'lb_nightcap', hatColor: c }; },
  () => ({ wear: { k: 'vest', c: any('#6a4a3a', '#3f5f5a'), d: '#fffaf0', sleeve: '#f4e8d4' }, hat: any('glasses', 'none', 'bow') }),
];
// Shut eyes: a flat line for a blink, a happy curve for a smile
const lbShut = (p, x, y, happy, c) => { p.rect(x - 2, y, 5, 1, c); if (happy) p.rect(x - 3, y + 1, 1, 1, c).rect(x + 3, y + 1, 1, 1, c); };
// Pretender 1: a big enchanted book with legs
const lbBook = blender('lb_book', (p, o) => {
  const b = o.bob, X = o.x + o.side, c = '#7a48b0', q = ramp(c), ink = '#2a1a3a';
  for (const s of [-1, 1]) { const y = s < 0 ? Math.max(0, o.step) : Math.max(0, -o.step); p.rect(o.x + s * 7 - 1, 54, 3, 8 - y, '#f0c060'); p.ball(o.x + s * 7 + o.side * .4, 63 - y, 4.4, 2.6, '#c8485a', .3); }
  for (let i = 0; i < 13; i++) p.rect(o.x + (o.side > 0 ? -1 : 1) * (15 + Math.sin(i / 3) * 3 + i * .3), 54 + b - i, 3, 2, i > 10 ? '#ffd05a' : '#e0506a');      // a ribbon bookmark for a tail
  p.rect(o.x - 15, 20 + b, 33, 36, '#fff2d4'); for (let y = 22; y < 56; y += 2) p.rect(o.x + 14, y + b, 4, 1, '#d0b090'); for (let y = 0; y < 3; y++) p.rect(o.x - 13, 54 + b + y, 31, 1, y % 2 ? '#d0b090' : '#fff2d4');
  p.rect(o.x - 17, 17 + b, 33, 38, q[2]).rect(o.x - 17, 17 + b, 33, 1, q[4]).rect(o.x - 17, 17 + b, 5, 38, q[1]).rect(o.x - 16, 17 + b, 1, 38, q[3]).rect(o.x - 17, 54 + b, 33, 1, q[0]); for (const y of [23, 46]) p.rect(o.x - 17, y + b, 5, 2, '#ffd05a');
  p.rect(o.x - 10, 19 + b, 24, 1, '#ffd05a').rect(o.x - 10, 52 + b, 24, 1, '#ffd05a').rect(o.x - 10, 19 + b, 1, 34, '#ffd05a').rect(o.x + 13, 19 + b, 1, 34, '#ffd05a'); for (const [x, y] of [[-12, 17], [12, 17], [-12, 51], [12, 51]]) p.rect(o.x + x, y + b, 4, 4, '#e8a83a').rect(o.x + x, y + b, 3, 1, '#fff0b0');
  for (const s of [-1, 1]) p.ball(o.x + s * 18, 43 + b + s * o.step, 2.8, 5, '#f0c060', .2);
  if (o.back) p.g.drawImage(icon('stardust'), o.x - 9, 24 + b); else {
    const F = X + 1; for (const s of [-1, 1]) if (o.blink || o.happy) lbShut(p, F + s * 5 - 1, 31 + b, o.happy, '#fff4d8'); else { p.flat(F + s * 5, 31 + b, 4, 4.6, '#ffffff'); p.flat(F + s * 5 + o.side * .3, 31.6 + b, 2.4, 3, ink); p.rect(F + s * 5 - 1, 29 + b, 2, 2, '#ffffff'); }
    p.rect(F - 1, 37 + b, 3, 2, '#ff8fb0'); p.rect(F - 4, 41 + b, 9, 1, '#fff4d8').rect(F - 5, 40 + b, 1, 1, '#fff4d8').rect(F + 5, 40 + b, 1, 1, '#fff4d8'); penWhiskers(p, F, 38 + b, 6, '#fff4d8'); p.rect(o.x - 4, 46 + b, 12, 4, '#ffe8b0').rect(o.x - 2, 47 + b, 8, 1, ink); 
  }
  clipEars(p, o.x, 18 + b, 12, '#e8843c');
}, ['Meow, chapter one.', 'Purr. The end!', 'Page... I mean paw!', 'No spoilers. Meow.'], 'hum', 1.1);
// Pretender 2: a grandfather clock whose hands are its whiskers
const lbClock = blender('lb_clock', (p, o) => {
  const b = o.bob, X = o.x + o.side, q = ramp('#a8623a'), ink = '#3a2438';
  for (const s of [-1, 1]) p.ball(o.x + s * 8, 63 - (s < 0 ? Math.max(0, o.step) : Math.max(0, -o.step)), 5, 2.6, '#e8b04a', .3); for (let i = 0; i < 12; i++) p.rect(o.x + (o.side > 0 ? -1 : 1) * (12 + i * .6 + Math.sin(i / 2) * 1.5), 58 + b - i, 2, 2, i % 3 ? '#e8b04a' : '#fff0b0');       // a wind-up spring for a tail
  p.rect(o.x - 11, 38 + b, 22, 22, q[2]).rect(o.x - 11, 38 + b, 2, 22, q[4]).rect(o.x + 8, 38 + b, 3, 22, q[1]).rect(o.x - 14, 57 + b, 28, 4, q[2]).rect(o.x - 14, 57 + b, 28, 1, q[4]); p.ball(o.x, 27 + b, 17, 15, '#a8623a', .3); p.rect(o.x - 15, 39 + b, 30, 3, q[3]).rect(o.x - 15, 41 + b, 30, 1, q[0]);
  for (const s of [-1, 1]) p.ball(o.x + s * 13, 48 + b + s * o.step, 2.6, 4.6, '#c98048', .2);
  if (o.back) { p.flat(o.x, 27 + b, 10, 9, q[1]); p.ball(o.x, 27 + b, 3, 3, '#e8b04a', .3); p.rect(o.x - 6, 26 + b, 12, 3, '#e8b04a'); } else {
    p.flat(X, 27 + b, 13, 12.4, '#ffca5a'); p.flat(X, 27 + b, 11.4, 11, '#fff6dc'); for (let i = 0; i < 12; i++) p.rect(X - .5 + Math.sin(i * TAU / 12) * 9.6, 26.5 + b - Math.cos(i * TAU / 12) * 9.2, 1, 1, '#c98a34');
    for (const s of [-1, 1]) if (o.blink || o.happy) lbShut(p, X + s * 5 - 1, 24 + b, o.happy, ink); else { p.flat(X + s * 4.6, 23.6 + b, 2.6, 3.2, ink); p.rect(X + s * 4.6 - 1, 21.6 + b, 2, 2, '#ffffff'); }
    p.rect(X - 1, 28 + b, 3, 2, '#ff8fa8'); for (const s of [-1, 1]) for (let i = 2; i < 9; i++) p.rect(X + s * i, 30 + b - i * .3, 1, i > 6 ? 2 : 1, ink); p.rect(X - 2, 33 + b, 5, 1, ink);
    const sw = [0, 2, 0, -2][o.step === 1 ? 1 : o.step === -1 ? 3 : 0]; p.rect(X - 6, 43 + b, 12, 13, '#3a2030').rect(X - 6, 43 + b, 12, 1, '#ffca5a'); p.rect(X + sw * .5, 44 + b, 1, 6, '#ffca5a'); p.ball(X + sw, 51 + b, 3, 3, '#ffca5a', .5);
  }
  clipEars(p, o.x, 14 + b, 11, '#54486a');
}, ['Tick-tock-meow!', 'It is half past purr.', 'Ding! Er... mew!', 'Bong. Hairball.'], 'bell', .9);

MORE_CAFES[15] = {
  name: 'Rainy day library', blurb: 'A grand old library on a rainy evening', W: 600, start: 262,
  jars: [['lb_tea', 237, 42], ['cinnamon', 447, 42], ['milk', 237, 75], ['honey', 447, 75], ['lb_plum', 237, 108], ['lb_orange', 290, 108], ['lb_inkberry', 342, 108], ['lb_vanilla', 394, 108], ['lb_toffee', 447, 108]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[150, 216], [296, 216], [442, 216], [222, 261], [370, 261]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 115, station: 190, counter: { x: 536, l: 474, r: 600 }, homes: { taker: { x: 72, y: 152 }, gather: { x: 368, y: 140 }, mixer: { x: 160, y: 138 }, server: { x: 484, y: 146 }, finisher: { x: 580, y: 140 } },
  blocks: [[64, 114, 102, 14], [474, 114, 126, 15], [10, 236, 56, 16], [530, 238, 62, 16]], door: { x: 32, y: 125, back: true }, furniture: [{ y: 252, x: 8, top: 180, art: 'lb_ball' }, { y: 254, x: 528, top: 192, art: 'lb_chair' }],
  lanterns: [[64, 8], [213, 6], [471, 6], [536, 14]], windowLight: [[300, 48, 66], [384, 48, 66], [32, 60, 40]], plants: [[36, 220, 40, '#a87848'], [560, 226, 46, '#b87850']],
  recipes: [
    { id: 'lb_onceupon', name: 'Once Upon a Tea', items: ['lb_tea', 'milk', 'honey'], cup: 'teacup', top: 'lb_biscuit', color: '#d9a060', from: 0 },
    { id: 'lb_plottwist', name: 'Plum Plot Twist', items: ['lb_plum', 'cinnamon', 'honey'], cup: 'lb_globe', top: 'lb_sugarplum', color: '#a8508f', from: 2 },
    { id: 'lb_inkwell', name: 'Inkwell Fizz', items: ['lb_inkberry', 'lb_orange', 'honey'], cup: 'lb_inkpot', top: 'lb_quill', color: '#3f5fd0', from: 5 },
    { id: 'lb_rainyread', name: 'Rainy Day Read', items: ['lb_tea', 'lb_tea', 'milk', 'lb_vanilla', 'cinnamon'], cup: 'mug', top: 'cream', color: '#c98a5a', from: 9 },
    { id: 'lb_mystery', name: 'Purple Mystery', items: ['lb_inkberry', 'lb_inkberry', 'lb_plum', 'lb_orange', 'honey'], cup: 'lb_inkpot', top: 'lb_sugarplum', color: '#6a4ad0', from: 13 },
    { id: 'lb_fireside', name: 'Fireside Chapter', items: ['lb_toffee', 'lb_toffee', 'milk', 'lb_vanilla', 'cinnamon', 'lb_plum', 'lb_orange'], cup: 'mug', top: 'lb_biscuit', color: '#e0843a', from: 18 },
    { id: 'lb_happily', name: 'Happily Ever After', items: ['lb_tea', 'milk', 'honey', 'cinnamon', 'lb_plum', 'lb_orange', 'lb_inkberry', 'lb_vanilla', 'lb_toffee'], cup: 'lb_globe', top: 'lb_quill', color: '#ff86a0', from: 23 },
  ],
  cups: ['mug', 'teacup', 'lb_inkpot', 'lb_globe'], tops: ['cream', 'lb_biscuit', 'lb_quill', 'lb_sugarplum'],
  guests: [cats(LIBRARY_CLOTHES, 5, ['Purrr...', 'Shhh... mew!', 'A clue! Mew!', 'One more page!', 'Listen to the rain!']), lbBook, lbClock],
  shop: ['lb_orange', 'lb_inkberry', 'lb_vanilla', 'lb_toffee'],   // ingredients to buy, cheapest first
  crew: {   // the library helper team
    taker: { animal: 'cat', fur: 'cream', pattern: 'tabby', wear: { k: 'cardigan', c: '#8a4a5a', d: '#fff0d8', e: '#ffd05a' }, hat: 'lb_librarian', hatColor: '#a8704a' },
    gather: { animal: 'cat', fur: 'grey', pattern: 'bicolor', fold: 1, wear: { k: 'coat', c: '#a8744a', e: '#fff0c0' }, hat: 'lb_detective', hatColor: '#a8744a', eyes: '#ffb84a' },
    mixer: { animal: 'cat', fur: 'white', pattern: '', fluff: 1, wear: { k: 'dress', c: '#4a4a9a', d: '#ffe07a', e: '#ffd05a' }, hat: 'lb_wizard', hatColor: '#4a4a9a', eyes: '#6fc4ff' },
    server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'stripes', c: '#fff4e4', d: '#3f5fa0' }, hat: 'lb_poet', hatColor: '#a83a50', eyes: '#9be86a' },
    finisher: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'plaid', c: '#7fb09a', d: '#fff0e0' }, hat: 'lb_nightcap', hatColor: '#7fb09a' },
  },
  paint: () => ({ room: paintLibrary(), table: paintLbTable(), cauldron: paintCauldron('#3f5a6a'), lb_ball: paintLbGlobe(), lb_chair: paintLbChair(), front: paintLbFront(), ...paintLbTown() }), view: drawLbTown, bar: lbBar, brew: '#b87ae0',
  // candle flames on the mantel, and one curious book that peeks out of its shelf
  live(g, p, t) {
    for (const [x, y] of [[74, 40], [82, 44]]) { const f = Math.sin(t * 8 + x) > 0 ? 1 : 0; p.rect(x - 1, y - 4 - f, 2, 4 + f, '#ffb03a').rect(x - 1, y - 2, 1, 2, '#fff4c0'); }
    const k = Math.max(0, Math.sin(t * .5)), y = 61 - Math.round(k * 5); p.rect(520, 39, 9, 22, LB_DARK).rect(521, y - 19, 7, 19, '#5fb8d8').rect(521, y - 19, 1, 19, '#c8f4ff').rect(527, y - 19, 1, 19, '#2f7090').rect(522, y - 16, 5, 1, '#ffe08a').rect(522, y - 4, 5, 1, '#ffe08a').rect(523, y - 12, 1, 2, '#22304a').rect(526, y - 12, 1, 2, '#22304a'); if (k > .5) for (let i = 0; i < 4; i++) { const a = (t * .7 + i / 4) % 1; g.globalAlpha = 1 - a; p.rect(518 + i * 4, y - 20 - a * 10, 1, 1, '#fff4b0'); } g.globalAlpha = 1;
  },
  drawCandle(p, x, y) { p.flat(x, y + 1, 4, 1.8, '#c98a34'); p.rect(x, y - 9, 1, 10, '#ffd05a'); p.poly([[x - 4, y - 13], [x + 4, y - 13], [x + 7, y - 8], [x - 6, y - 8]], '#2f9a70'); p.rect(x - 4, y - 13, 3, 4, '#7fd8b0').rect(x - 6, y - 8, 13, 1, '#fff4b0').rect(x + 3, y - 7, 1, 3, '#ffd98a'); },    // a green reading lamp
  drawLamp(p, x, y, s) { p.rect(x, 0, 1, y + 3, '#d99a34'); p.rect(x + s - 2, y + 2, 5, 2, '#ffca5a'); p.poly([[x + s - 5, y + 4], [x + s + 5, y + 4], [x + s + 10, y + 11], [x + s - 10, y + 11]], '#2f8a68'); p.poly([[x + s - 5, y + 4], [x + s - 2, y + 4], [x + s - 5, y + 11], [x + s - 10, y + 11]], '#6fc8a0'); p.rect(x + s - 10, y + 11, 20, 1, '#ffd98a'); p.flat(x + s, y + 12.6, 5, 2, '#fff4c0'); },
  // golden dust, and two folded pages that flap about like birds
  air(g, p, t) {
    for (let i = 0; i < 18; i++) { g.globalAlpha = .2 + .35 * Math.sin(t * .6 + i * 2) ** 2; p.rect(16 + (i * 67 + t * (2 + i % 3)) % 568, 118 + (i * 41) % 134 + Math.sin(t * .5 + i) * 6, 1 + (i & 1), 1, '#ffe8b0'); } g.globalAlpha = 1;
    for (const i of [0, 1]) { const x = (i ? 420 : 150) + Math.sin(t * .23 + i * 2.6) * 110, y = 140 + Math.sin(t * .41 + i * 2) * 9, f = 2 + Math.round(Math.sin(t * 6 + i) * 3); for (const [d, a, b] of [[1, '#6a4a5a', '#6a4a5a'], [0, '#fffaf0', '#ecd8c0']]) { p.poly([[x, y - 1 - d], [x - 10 - d, y - 3 - f - d], [x - 8 - d, y + 1 - f + d], [x, y + 4 + d]], a); p.poly([[x, y - 1 - d], [x + 10 + d, y - 3 - f - d], [x + 8 + d, y + 1 - f + d], [x, y + 4 + d]], b); } p.rect(x - 6, y - f * .5, 4, 1, '#a89098').rect(x + 3, y - f * .5, 4, 1, '#a89098'); }
  },
  ambient: '#b0a2bc', warm: .85, sky: '#98a4ec', floor: '#8a6478', lampLight: '#ffd070', lampPool: '#d99a48', candleLight: '#ffe08a', candlePool: '#b88a40', lampGlow: .26, fly: null,
  rush: { come: 'Rush hour! The book club tram is here.', go: 'The book club is rolling home. Great work!', fx: 'bell' },
  // slow, sleepy piano chords, with rain on the glass, a crackling fire, turning pages and a faraway clock
  sound: { chords: [[50, 57, 60, 65], [43, 55, 59, 65], [48, 55, 59, 64], [45, 55, 60, 64], [53, 57, 60, 64], [52, 55, 62, 67], [45, 55, 60, 64], [43, 53, 57, 60]], scale: [62, 64, 67, 69, 71, 74, 76, 79], step: .5, every: 8, lead: ['triangle', 1.8, .042], busy: [.45, .12], wind: .03,
    nature(S, A, t, b) {
      if (b % 8 === 0) wave(S, A, t, 1500, 2600, 6.5, .035); for (let i = 0; i < 3; i++) if (Math.random() < .7) S.hiss('nature', t + Math.random() * .45, .03, .025 + Math.random() * .03, 2600 + Math.random() * 2400, 3);
      if (Math.random() < .25) S.hiss('nature', t + Math.random() * .3, .04, .07, 900 + Math.random() * 900, 2); if (b % 32 === 13) S.hiss('nature', t, .28, .035, 3800, .8);
      if (b % 64 === 40) for (const [f, d] of [[392, 0], [330, .7], [349, 1.4], [262, 2.1]]) S.tone('nature', f, t + d, 1.6, .012, 'triangle');
    } },
};
