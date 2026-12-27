'use strict';
/* Cat Potion Café: café 17, a brass and velvet café in the gondola of a steam airship. */

/* ───────── Little painting tools for brass things ───────── */
const ST_BRASS = '#d9a040', ST_COPPER = '#c8703f', ST_DARK = '#3a1f2c';
// A gear with square teeth and a hole in the middle
function stGear(p, x, y, r, c, teeth = 8, spin = 0, hub = '#5a3428') {
  const q = ramp(c), s = Math.max(2, r * .42); for (let i = 0; i < teeth; i++) { const a = spin + i / teeth * TAU; p.rect(x + Math.cos(a) * r - s / 2, y + Math.sin(a) * r - s / 2, s, s, Math.sin(a) + Math.cos(a) < 0 ? q[3] : q[1]); }
  p.ball(x, y, r, r, c, .2); if (r > 5) { p.flat(x, y, r * .66, r * .66, q[1]); p.flat(x + .5, y + .5, r * .56, r * .56, q[2]); } p.flat(x, y, Math.max(1.2, r * .28), Math.max(1.2, r * .28), hub);
}
// A shiny pipe from one end to the other, going across or down, with a wide joint at each end
function stPipe(p, x, y, len, w, c, down) {
  const q = ramp(c), tone = i => i === 0 ? q[1] : i < w * .3 ? q[3] : i < w * .45 ? q[4] : i < w * .75 ? q[2] : q[1]; for (let i = 0; i < w; i++) down ? p.rect(x + i, y, 1, len, tone(i)) : p.rect(x, y + i, len, 1, tone(i));
  for (const e of [0, len - 4]) down ? p.rect(x - 1, y + e, w + 2, 4, q[1]).rect(x, y + e, w, 3, q[3]).rect(x + w * .3, y + e, 1, 3, q[4]) : p.rect(x + e, y - 1, 4, w + 2, q[1]).rect(x + e, y, 3, w, q[3]).rect(x + e, y + w * .3, 3, 1, q[4]);
}
// A round dial. The needle is painted live, so it can wobble
function stGauge(p, x, y, r) {
  p.flat(x, y, r + 2, r + 2, ST_DARK); p.ball(x, y, r + 1, r + 1, ST_BRASS, .4); p.flat(x, y, r - 1, r - 1, '#8a5428'); p.flat(x, y, r - 2, r - 2, '#fff4d8'); for (let i = 0; i < 7; i++) { const a = Math.PI * (.85 + i / 6 * 1.3); p.dot(x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3), i > 4 ? '#d9483a' : '#5a3a34'); }
}
function stNeedle(p, x, y, r, k) { const a = Math.PI * (.85 + k * 1.3); for (let i = 0; i < r - 2; i++) p.dot(x + Math.cos(a) * i, y + Math.sin(a) * i, '#c8382e'); p.rect(x - 1, y - 1, 2, 2, ST_DARK); }

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  st_toffee(p) { stGear(p, 13.5, 6.5, 4.6, '#c9742c', 8, .3, '#7a3f20'); stGear(p, 8, 12.5, 6, '#eda03c', 8, 0, '#8a4a20'); p.rect(4, 8, 4, 1, '#fff0c0').rect(3, 9, 1, 3, '#fff0c0').rect(12, 3, 2, 1, '#ffd898'); },
  st_orange(p) { p.ball(8, 9, 7, 7, '#ff8a2c', .3); p.rect(4, 5, 2, 2, '#ffe0a8'); leafShape(p, 9, 2.5, .8, -.05, '#5fa04a'); p.flat(13, 14, 6.4, 5.8, '#e8641f'); p.flat(13, 14, 5.4, 4.8, '#fff0c8'); p.flat(13, 14, 4.6, 4, '#ff9f3a'); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .2; for (let j = 1; j < 5; j++) p.dot(13 + Math.cos(a) * j, 14 + Math.sin(a) * j * .9, '#fff0c8'); } },
  st_vanilla(p) { for (const [x0, bend, c] of [[2, 5, '#4a2820'], [6, 4, '#6b3e2c'], [10, 3, '#54301f']]) for (let i = 0; i < 17; i++) { const x = x0 + Math.sin(i / 16 * Math.PI) * -1.5 + i * bend / 16, y = 19 - i; p.rect(x, y, 3, 1, c).dot(x, y, i % 6 === 5 ? '#e0a878' : '#a06a48'); } for (let i = 0; i < 6; i++) { const a = i / 6 * TAU - .5; p.flat(13 + Math.cos(a) * 3.8, 7 + Math.sin(a) * 3.8, 2.7, 2.7, i % 2 ? '#fff0b0' : '#ffe07a'); } p.ball(13, 7, 2.6, 2.6, '#ffb838', .5); p.rect(12, 7, 2, 1, '#c86a2c'); },
  st_pear(p) { p.ball(10, 13, 6.8, 6.2, '#d8843c', .3); p.ball(10, 7, 4, 4.6, '#e0924a', .4); p.ball(10, 10, 5, 4, '#dc8a42', .3); p.rect(6, 9, 1, 5, '#fff0c8').rect(8, 5, 1, 3, '#fff0c8'); p.rect(10, 1, 1, 3, '#6b4030'); leafShape(p, 11, 3, .7, -.1, '#7fae4a'); for (const [x, y] of [[12, 13], [10, 16], [13, 16], [14, 11]]) p.dot(x, y, '#9a4f28'); },
  st_currant(p) { for (let i = 0; i < 14; i++) p.dot(10 + Math.sin(i / 5) * 1.5, 2 + i, '#6f8a44'); for (const [x, y] of [[6, 6], [13, 6], [5, 11], [10, 9], [15, 11], [8, 14], [13, 15], [10, 18]]) { p.ball(x, y, 2.8, 2.8, '#6b45a8', .2); p.dot(x - 1, y - 1, '#e8d0ff'); } leafShape(p, 10, 3, .85, -.2, '#6fa84e'); leafShape(p, 10, 3, -.85, -.1, '#5a9444'); },
  st_ginger(p) { p.rect(5, 8, 11, 11, '#e8a030').rect(5, 8, 2, 11, '#ffd47a').rect(14, 8, 2, 11, '#b8641f').rect(6, 19, 9, 1, '#a8541c'); p.rect(7, 4, 7, 4, '#ffd890').rect(6, 2, 9, 3, ST_BRASS).rect(6, 2, 9, 1, '#ffe8a8'); p.rect(7, 11, 7, 5, '#fff0d0'); p.ball(10, 13.5, 2, 1.6, '#c98a4a', .3); p.ball(12, 12.8, 1.2, 1.2, '#c98a4a', .3); for (const [x, y] of [[8, 9], [12, 9], [9, 17], [13, 17]]) p.dot(x, y, '#fff8d8'); p.dot(10, 0, '#fff0b8').dot(13, 1, '#fff0b8'); },
  st_cloud(p) { p.poly([[8, 13], [13, 13], [11, 20], [10, 20]], '#fff4e0'); for (let i = 0; i < 6; i++) p.rect(8 + i * .3, 13 + i, 5 - i * .6, 1, i % 2 ? '#e86a5a' : '#fff4e0'); for (const [x, y, r, c] of [[5, 10, 4, '#ffb0c0'], [15, 10, 4, '#ffa8a0'], [7, 5.5, 4, '#ffd0cc'], [13, 5.5, 4, '#ffc4b0'], [10, 9, 5, '#ffc0c4']]) p.ball(x, y, r, r * .9, c, .6); p.rect(6, 4, 2, 1, '#ffffff').rect(12, 4, 2, 1, '#ffffff'); },
  st_gingergear(p) { stGear(p, 10, 10.5, 7.4, '#c07838', 8, .2, '#fff4e0'); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; p.dot(10 + Math.cos(a) * 5.6, 10.5 + Math.sin(a) * 5.6, '#fff8ea'); } for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .6; p.rect(10 + Math.cos(a) * 3.6 - 1, 10.5 + Math.sin(a) * 3.6 - 1, 2, 2, ['#e8544a', '#5fb0a0', '#ffd05a', '#8f6fd0'][i]); } },
  st_propeller(p) { p.rect(10, 10, 2, 10, '#b87840').rect(10, 10, 1, 10, '#f0c080'); for (const a of [-.35, Math.PI - .35, 1.22, 1.22 + Math.PI]) for (let i = 2; i < 9; i++) { const w = Math.sin((i - 1) / 8 * Math.PI) * 1.8 + 1; p.flat(10.5 + Math.cos(a) * i, 9 + Math.sin(a) * i, w, w, i % 3 ? '#f0b868' : '#d08c44'); } p.ball(10.5, 9, 2.6, 2.6, '#7a4028', .4); p.dot(10, 8, '#ffe0b0'); },
  st_blimp(p) { p.poly([[14, 5], [20, 2], [19, 8], [20, 14], [14, 11]], '#e8705a'); p.ball(9, 8, 8, 5.4, '#ffe4d4', .7); p.atop(() => { p.rect(4, 0, 2, 16, '#f0907a').rect(10, 0, 2, 16, '#f0907a'); }); p.rect(6, 13, 1, 3, '#a86a4a').rect(11, 13, 1, 3, '#a86a4a').rect(5, 16, 8, 3, '#9a5630').rect(5, 16, 8, 1, '#e0a068').dot(7, 17, '#ffe08a').dot(10, 17, '#ffe08a'); p.rect(3, 5, 1, 2, '#ffffff').rect(7, 4, 3, 1, '#ffffff'); },
});
Object.assign(MORE_NAMES, { st_toffee: 'toffee cogs', st_orange: 'sunset oranges', st_vanilla: 'vanilla pods', st_pear: 'copper pears', st_currant: 'twilight currants', st_ginger: 'fizzing ginger syrup', st_cloud: 'cloud floss', st_gingergear: 'a gingerbread gear', st_propeller: 'a wafer propeller', st_blimp: 'a marshmallow airship', st_balloon: 'balloon glass', st_boiler: 'brass boiler cup', st_beaker: "inventor's beaker", st_horn: 'trumpet glass' });
Object.assign(CUP_SHAPE, {
  st_balloon: t => t < .18 ? .22 - t * .6 : .13 + .29 * Math.sin(Math.min(1, (t - .18) / .72) * Math.PI * .72), st_boiler: t => t < .1 || t > .92 ? .37 : (t > .46 && t < .54 ? .36 : .31 + .02 * Math.sin(t * 6)),
  st_beaker: t => t < .62 ? .4 - t * .4 : t > .92 ? .22 : .16, st_horn: t => t < .12 ? .24 - t : .11 + .32 * t * t + .05 * t,
});
Object.assign(CUP_LINE, { st_balloon: .74, st_boiler: .76, st_beaker: .6, st_horn: .82 });
Object.assign(CUP_TINT, { st_balloon: ['#fff0d8', '#ffdca8', '#d9984a'], st_boiler: ['#ffd884', '#d99a40', '#8f5428'], st_beaker: ['#e0fff4', '#a8dcd0', '#c08040'], st_horn: ['#ffe4d0', '#f0b48a', '#b85f3a'] });

/* ───────── The view: a golden sky full of clouds, islands and airships ───────── */
const ST_SKY_W = 690, ST_STRIP = 360;
function stSky() {
  const p = new Px(ST_SKY_W, 116), cols = ['#6f5a9a', '#94669c', '#c0708c', '#e48872', '#f8a85e', '#ffc868', '#ffe08a']; fade(p, 0, 0, ST_SKY_W, 116, cols);
  // the big low sun, with rings of light around it
  const X = 392, Y = 58; for (let y = 0; y < 116; y++) for (let x = X - 100; x < X + 100; x++) { const d = Math.hypot(x - X, (y - Y) * 1.15) + ((x + y) & 1 ? 2.5 : -2.5); if (d < 88) p.dot(x, y, d < 22 ? '#fffbe4' : d < 30 ? '#fff0b4' : d < 42 ? '#ffe090' : d < 60 ? '#ffcf74' : mix(cols[Math.min(6, Math.round(y / 116 * 6.4))], '#ffcf74', .5)); }
  // thin streaks of high cloud
  const R = seeded(171); for (let i = 0; i < 34; i++) { const x = R() * ST_SKY_W, y = 6 + R() * 60, w = 20 + R() * 50; p.g.globalAlpha = .55; p.flat(x, y, w * .5, 1.4, '#ffd8a8'); p.rect(x - w * .3, y + 1, w * .7, 1, '#c8687a'); } p.g.globalAlpha = 1; return p.c;
}
// A strip of puffy clouds whose two ends match, so it can scroll forever
function stClouds(seed, h, size, lit, low, bumps) {
  const p = new Px(ST_STRIP, h), R = seeded(seed), q = [mix(lit, '#7a4a80', .55), mix(lit, '#b0607a', .4), lit, mix(lit, '#fff6d8', .5), '#fffae8']; p.rect(0, size * 1.5, ST_STRIP, h, low);
  for (let i = 0; i < bumps; i++) { const x = i / bumps * ST_STRIP + R() * 6, tall = .55 + .45 * Math.sin(i * 1.7) * Math.sin(i * .6 + seed), r = size * (.6 + R() * .5), y = size * 1.75 - tall * size * .7; for (const o of [-ST_STRIP, 0, ST_STRIP]) if (x + o > -r * 2 && x + o < ST_STRIP + r * 2) { p.ball(x + o, y, r * 1.25, r, q, .5); p.ball(x + o + r * .7, y + r * .3, r * .8, r * .6, q, .35); } }
  for (let i = 0; i < bumps; i++) { const x = R() * ST_STRIP, y = size * 1.9 + R() * (h - size * 1.9); for (const o of [-ST_STRIP, 0, ST_STRIP]) p.flat(x + o, y, size * (.8 + R() * .1), 1.6, q[3]).flat(x + o + 3, y + 2, size * .8, 1, q[1]); } return p.c;
}
const stTree = (p, x, y, s, c) => { p.rect(x - 1, y - s, 2, s, '#6b4038'); p.ball(x, y - s, s * .62, s * .6, c, .3); p.ball(x - s * .4, y - s * .7, s * .4, s * .36, c, .1); p.ball(x + s * .4, y - s * .75, s * .4, s * .36, c); };
// A floating island: grass on top and pointed rock underneath
function stIsland(w, h, seed, build) {
  const p = new Px(w + 12, h + 44), R = seeded(seed), top = 40, cx = w / 2 + 6; let j = 0;
  for (let y = 0; y < h; y++) { const k = y / h; j += (R() - .5) * 2; const half = w / 2 * (1 - k) ** .75 * (1 - .12 * Math.sin(k * 14)) + R() * 1.5, x = cx + j * .5 * k; p.rect(x - half, top + y, half * 2, 1, '#8a5560').rect(x - half, top + y, half * .8, 1, '#c8806a').rect(x + half * .45, top + y, half * .55, 1, '#5f3f5c'); if (R() > .5) p.rect(x - half * .6 + R() * half, top + y, 3 + R() * 5, 1, R() > .5 ? '#e8a880' : '#7a4a58'); }
  p.flat(cx, top, w / 2 + 2, 4.6, '#4f7a4a'); p.flat(cx, top - 1, w / 2 + 1, 3.6, '#86ac50'); p.flat(cx - w * .12, top - 1.6, w * .32, 2, '#c0d068'); for (let i = 0; i < w / 5; i++) { const x = cx - w * .46 + R() * w * .92; p.rect(x, top + 1, 2, 3 + R() * 5, '#5f8a4a'); } build(p, cx, top); return p.outline(.55).c;
}
const stHouse = (p, x, y, w, h, roof) => { p.rect(x, y - h, w, h, '#ffe4bc').rect(x + w - 3, y - h, 3, h, '#d09a80').poly([[x - 2, y - h], [x + w / 2, y - h - w * .55], [x + w + 2, y - h]], roof); p.poly([[x - 2, y - h], [x + w / 2, y - h - w * .55], [x + w / 2, y - h]], ramp(roof)[3]); p.rect(x + 2, y - h + 2, 3, 3, '#fff6a8').rect(x + w / 2 + 1, y - 5, 3, 5, '#7a4438'); };
// Tiny cat faces that show through the windows
const stFace = (p, x, y, c) => { p.poly([[x - 4, y - 1], [x - 3, y - 6], [x, y - 3]], c); p.poly([[x + 4, y - 1], [x + 3, y - 6], [x, y - 3]], c); p.ball(x, y, 4, 3.2, c, .3); p.dot(x - 2, y, '#2a1a30').dot(x + 1, y, '#2a1a30'); };
// An airship: a striped balloon with cat ears, ropes, a tail and a wooden boat. It flies to the left
function stShip(w, h, c1, c2, boat, faces) {
  const p = new Px(w + 16, h * 2 + 12), cx = w / 2 + 4, cy = h * .62 + 7, rx = w / 2, ry = h * .56, q = ramp(c1), d = ramp(c2);
  for (const [y0, y1, c] of [[cy - 2, cy - ry - 3, d[3]], [cy + 2, cy + ry + 1, d[1]]]) p.poly([[cx + rx * .55, y0], [cx + rx + 8, y1], [cx + rx + 6, cy]], c); for (const x of [-.62, -.3]) p.poly([[cx + rx * x - 5, cy - ry * .6], [cx + rx * x, cy - ry - 6], [cx + rx * x + 6, cy - ry * .7]], x < -.5 ? q[2] : q[1]);
  for (let y = -Math.ceil(ry); y < ry; y++) { const hw = Math.sqrt(Math.max(0, 1 - (y / ry) ** 2)) * rx; for (let x = -Math.round(hw); x < hw; x++) { const v = y / ry, band = Math.floor((v / Math.sqrt(Math.max(.05, 1 - (x / rx) ** 2)) + 1) * 2.99), l = 2.2 - v * 1.7 - x / rx * .5 + ((x + y) & 1 ? .15 : -.15); p.dot(cx + x, cy + y, (band % 2 ? d : q)[Math.max(0, Math.min(4, Math.round(l)))]); } }
  p.ball(cx - rx + 1, cy, 3, 4, ST_BRASS, .5); const by = cy + ry + h * .2, bw = w * .27; for (const s of [-1, 1]) for (let i = 0; i <= 8; i++) p.rect(cx + s * (bw * 1.15 - i * bw * .03), cy + ry * .8 + i * (by - cy - ry * .8) / 8, 1, 2, '#6b4038');
  const bh = h * .34, b = ramp(boat); p.poly([[cx - bw - 5, by], [cx + bw + 3, by], [cx + bw - 2, by + bh], [cx - bw + 3, by + bh]], b[2]); p.poly([[cx - bw + 1, by + bh * .7], [cx + bw - 1, by + bh * .7], [cx + bw - 2, by + bh], [cx - bw + 3, by + bh]], b[1]); p.rect(cx - bw - 5, by, bw * 2 + 8, 2, '#ffd06a');
  if (faces) { const n = Math.floor(bw * 2 / 15); for (let i = 0; i < n; i++) { const x = cx - bw + 9 + i * 15; p.flat(x, by + bh * .5, 6, 5.6, '#7a4428'); p.flat(x, by + bh * .5, 5, 4.6, '#ffe9a0'); stFace(p, x, by + bh * .5 + 1, ['#f0a050', '#8f97b5', '#f4f0f6', '#4b4561'][i % 4]); } } else for (let i = 0; i < 3; i++) p.rect(cx - bw + 3 + i * bw * .65, by + bh * .4, 3, 3, '#fff0a0');
  p.rect(cx + bw, by + bh * .4, 5, 3, '#8a5a48'); p.outline(.6); p.c.prop = [cx + bw + 5, by + bh * .4 + 1]; return p.c;
}
function paintStView() {
  const isleA = stIsland(92, 38, 5, (p, x, y) => { stHouse(p, x - 14, y, 14, 11, '#c8503f'); stHouse(p, x + 3, y, 11, 8, '#3f8a88'); stTree(p, x - 26, y, 13, '#5f9a4a'); stTree(p, x + 26, y, 15, '#7aa84a'); stTree(p, x + 37, y, 9, '#5f9a4a'); });
  // this one has a windmill. Its sails are painted live
  const isleB = stIsland(58, 30, 9, (p, x, y) => { p.poly([[x - 6, y], [x - 4, y - 20], [x + 4, y - 20], [x + 6, y]], '#ffe4bc'); p.poly([[x + 1, y], [x + 1, y - 20], [x + 4, y - 20], [x + 6, y]], '#d8a088'); p.ball(x, y - 21, 5.4, 4.6, '#c8503f', .3); p.rect(x - 2, y - 6, 4, 6, '#7a4438').rect(x - 1, y - 14, 3, 3, '#fff6a8'); stTree(p, x + 17, y, 11, '#6fa04a'); stTree(p, x - 18, y, 9, '#8fb050'); });
  const isleC = stIsland(40, 22, 14, (p, x, y) => { stTree(p, x - 6, y, 15, '#e89a5a'); stTree(p, x + 9, y, 11, '#f0b45a'); });
  return { st_sky: stSky(), st_c1: stClouds(3, 60, 11, '#f8c08a', '#eeb088', 26), st_c2: stClouds(8, 54, 14, '#ffcfa0', '#f0b494', 20), st_c3: stClouds(21, 44, 17, '#ffdcb8', '#f4bfa4', 15), st_isleA: isleA, st_isleB: isleB, st_isleC: isleC,
    st_ship1: stShip(62, 30, '#d8584a', '#fff0cc', '#9a5a38'), st_ship2: stShip(38, 20, '#3f8f8c', '#ffd88a', '#8a4a3a'), st_ship3: stShip(96, 42, '#8a4a78', '#f4c060', '#a8683c', 1), st_liner: stShip(150, 58, '#3f7f88', '#ffe2a8', '#a8603a', 1) };
}
// Draws one airship with its propeller spinning and little puffs of steam behind it
function stFly(g, p, img, x, y, t) {
  x = Math.round(x); y = Math.round(y + Math.sin(t * .7 + img.width) * 2); const [a, b] = img.prop, big = img.width > 90 ? 7 : 4; for (let i = 0; i < 5; i++) { const k = (t * .35 + i / 5) % 1; g.globalAlpha = (1 - k) * .7; p.flat(x + a + 4 + k * 30, y + b - k * 6, 2 + k * big, 1.4 + k * big * .6, '#fff4e0'); } g.globalAlpha = 1;
  g.drawImage(img, x, y); const r = Math.abs(Math.cos(t * 11)) * big + 1; p.rect(x + a, y + b - r, 2, r * 2, '#ffe0a0').rect(x + a, y + b - 1, 3, 2, ST_BRASS);
}
const stDrift = (t, v, from) => 640 - ((t * v + from) % 820);          // the café flies along, so everything slides past to the left
function stScroll(g, img, t, v, f, y) { for (let x = -Math.round((t * v) % ST_STRIP) - 45 + far(f); x < 645; x += ST_STRIP) g.drawImage(img, x, y); }
function drawStView(g, p, t, bus) {
  g.save(); g.beginPath(); g.rect(8, 4, 592, 112); g.clip(); g.drawImage(art.st_sky, -45 + far(0), 0);
  for (let i = 0; i < 7; i++) { const x = 340 + Math.cos(i * .9 + .2) * 110; g.globalAlpha = .1 + .06 * Math.sin(t * .5 + i); p.poly([[346, 58], [x + 40, 4 + (i % 2) * 108], [x + 58, 4 + (i % 2) * 108]], '#fff6c8'); } g.globalAlpha = 1;      // slow sunbeams
  stFly(g, p, art.st_ship2, stDrift(t, 3, 250) + far(.05), 16, t); stScroll(g, art.st_c1, t, 2.5, .08, 62);
  g.drawImage(art.st_isleC, stDrift(t, 5, 470) + far(.12), 6 + Math.sin(t * .5) * 2);
  // the windmill island
  const bx = Math.round(stDrift(t, 7, 60) + far(.16)), by = Math.round(14 + Math.sin(t * .4 + 1) * 2); g.drawImage(art.st_isleB, bx, by); for (let i = 0; i < 4; i++) { const a = t * .8 + i * Math.PI / 2; for (let k = 2; k < 14; k++) { p.rect(bx + 35 + Math.cos(a) * k, by + 19 + Math.sin(a) * k, 1, 1, '#7a4438'); if (k > 4) p.rect(bx + 35 + Math.cos(a) * k - Math.sin(a) * 2, by + 19 + Math.sin(a) * k + Math.cos(a) * 2, 2, 2, '#fff4dc'); } }
  stScroll(g, art.st_c2, t, 6, .2, 74);
  // the village island, with a waterfall that turns to mist
  const ax = Math.round(stDrift(t, 9, 330) + far(.24)), ay = Math.round(8 + Math.sin(t * .45) * 2); g.drawImage(art.st_isleA, ax, ay); for (let i = 0; i < 30; i++) { g.globalAlpha = .9 - i * .028; p.rect(ax + 82 + Math.sin(i * .2) * 1, ay + 41 + i, 4, 1, (i - Math.floor(t * 16)) % 5 ? '#d8f0f4' : '#ffffff'); } g.globalAlpha = 1;
  stFly(g, p, art.st_ship1, stDrift(t, 14, 380) + far(.28), 24, t);
  // a line of geese heading home
  const gx = stDrift(t, 11, 640) + far(.2); for (let i = 0; i < 7; i++) { const x = gx + Math.abs(i - 3) * 9, y = 26 + (i - 3) * 4 + Math.sin(t + i) * 1.5, f = Math.round(Math.sin(t * 6 + i) * 2); p.rect(x - 3, y, 6, 1, '#5a3a58').rect(x, y - Math.max(0, f), 2, Math.abs(f) + 1, '#5a3a58').rect(x - 4, y, 1, 1, '#ffb45a'); }
  stFly(g, p, art.st_ship3, 352 + Math.sin(t * .11) * 22 + far(.32), 9 - bus * 80, t);      // a friendly airship flies along beside us, and floats up to make room in rush hour
  // in rush hour a big passenger airship pulls up right beside the café
  if (bus > 0) { const x = 640 - bus * 378 + far(.36); glow(g, x + 80, 60, 90, '#ffe8a0', .35); stFly(g, p, art.st_liner, x, 2, t); }
  stScroll(g, art.st_c3, t, 20, .4, 86); for (let i = 0; i < 26; i++) { g.globalAlpha = .5; p.rect(620 - (i * 67 + t * (30 + i % 4 * 14)) % 640, 8 + (i * 29) % 100, 3 + i % 4 * 2, 1, '#fff6dc'); } g.globalAlpha = 1; g.restore();
}

/* ───────── The room ───────── */
const ST_NOSE = { x: 366, y: 60, rx: 117, ry: 55 };                     // the rounded glass nose
const stNoseHalf = (y, k) => { const n = ST_NOSE, d = Math.abs((y - n.y) / (n.ry * k)); return d >= 1 ? 0 : (1 - d ** 2.7) ** (1 / 2.7) * n.rx * k; };
function paintStRoom() {
  const W = 600, p = new Px(W, 270), R = seeded(1885), wall = 114;
  // velvet wallpaper with gold leaves on top, polished walnut panels below
  p.rect(0, 0, W, wall, '#7a2838'); for (let x = 0; x < W; x += 2) p.rect(x, 0, 1, 74, '#722434'); for (let y = 12, r = 0; y < 72; y += 14, r++) for (let x = 6 + (r % 2) * 11; x < W; x += 22) { const c = '#a8484c', d = '#c8743f'; p.flat(x, y, 3, 4, c); p.rect(x, y - 6, 1, 3, d).rect(x, y - 1, 1, 3, d); p.rect(x - 6, y + 2, 3, 1, c).rect(x + 4, y + 2, 3, 1, c).rect(x - 7, y, 1, 2, c).rect(x + 7, y, 1, 2, c).dot(x, y + 5, d); }
  p.rect(0, 74, W, 40, '#6b3a2c'); for (let x = 0; x < W; x += 30) { p.rect(x + 1, 79, 28, 28, '#8a4e34').rect(x + 1, 79, 28, 1, '#c88a58').rect(x + 1, 79, 1, 28, '#a86a44').rect(x + 28, 79, 1, 28, '#4a2424').rect(x + 5, 83, 20, 20, '#7a4230').rect(x + 5, 83, 20, 1, '#4a2424').rect(x + 5, 102, 20, 1, '#b87848'); for (let i = 0; i < 6; i++) p.rect(x + 7 + R() * 12, 85 + R() * 16, 4 + R() * 5, 1, R() > .5 ? '#935838' : '#66342a'); }
  p.rect(0, 72, W, 4, ST_BRASS).rect(0, 72, W, 1, '#ffe8a8').rect(0, 75, W, 1, '#7a4a24').rect(0, 108, W, 6, '#54292a').rect(0, 108, W, 1, '#a8643c');
  boards(p, R, W, wall, 270, 13, '#a8683c', '#8f5434', '#bd7c48'); p.rect(0, wall, W, 3, '#3a1c24');
  // brass strips set into the floor, with rivets
  for (const y of [152, 256]) { p.rect(0, y, W, 4, '#b07a34').rect(0, y, W, 1, '#f4cc78').rect(0, y + 3, W, 1, '#6b4024'); for (let x = 7; x < W; x += 16) p.rect(x, y + 1, 2, 2, '#ffe8a8').dot(x + 1, y + 2, '#8a5a28'); }
  // a round velvet rug: a ring of gear teeth around a compass star
  const cx = 300, cy = 214; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; p.flat(cx + Math.cos(a) * 146, cy + Math.sin(a) * 44, 7, 3.6, '#5a1c30'); p.flat(cx + Math.cos(a) * 145, cy + Math.sin(a) * 43, 6, 2.8, '#d9a040'); } for (const [a, b, c] of [[146, 45, '#5a1c30'], [143, 43, '#d9a040'], [140, 41, '#8a2a40'], [112, 32, '#f0cc84'], [110, 31, '#1f5a60'], [70, 20, '#d9a040'], [68, 19, '#2a7074']]) p.flat(cx, cy, a, b, c);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, l = i % 2 ? 62 : 104, pt = (b, r) => [cx + Math.cos(b) * r, cy + Math.sin(b) * r * .29]; p.poly([pt(a, l), pt(a + (i % 4 ? .5 : 1.1), 30), [cx, cy]], i % 2 ? '#c8703f' : '#fff0cc'); p.poly([pt(a, l), pt(a - (i % 4 ? .5 : 1.1), 30), [cx, cy]], i % 2 ? '#e89a58' : '#e0a848'); } p.flat(cx, cy, 13, 4, '#8a2a40'); p.flat(cx, cy, 8, 2.4, '#ffe08a');
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; p.rect(cx + Math.cos(a) * 126 - 2, cy + Math.sin(a) * 36.5 - 1, 4, 2, i % 2 ? '#f0cc84' : '#e0705a'); } for (let i = 0; i < 1100; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.g.globalAlpha = .12; p.rect(cx + Math.cos(a) * 144 * d, cy + Math.sin(a) * 43 * d, 3, 1, R() > .5 ? '#ffe8c0' : '#2a0c20'); } p.g.globalAlpha = 1;

  // the glass nose: thick brass frame, then a ring in the middle with ribs reaching out
  const shape = (k, c) => { for (let y = 2; y < 112; y++) { const h = stNoseHalf(y, k); if (h) p.rect(ST_NOSE.x - h, y, h * 2, 1, c); } }; shape(1.11, ST_DARK); shape(1.09, '#a86c2c'); shape(1.075, '#f0c468'); shape(1.045, ST_BRASS); shape(1.02, '#7a4824'); hole(p, () => shape(1, '#000'));
  const nx = ST_NOSE.x, ny = 46, strut = (x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (const [o, c, w] of [[0, '#6b3c22', 3], [0, '#f0c468', 2], [0, '#fff0b8', 1]]) for (let i = 0; i <= n; i++) p.rect(x0 + (x1 - x0) * i / n - 1, y0 + (y1 - y0) * i / n - 1 + o, w, w === 1 ? 1 : w, c); }, edge = a => { let r = 20; while (r < 150 && Math.abs(Math.cos(a) * r) < stNoseHalf(ny + Math.sin(a) * r, 1)) r++; return r; };
  for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * TAU, r = edge(a); strut(nx + Math.cos(a) * 27, ny + Math.sin(a) * 24, nx + Math.cos(a) * r, ny + Math.sin(a) * r); }
  for (const [rx, ry] of [[27, 24], [74, 47]]) for (const [o, c, w] of [[0, '#6b3c22', 3], [0, '#f0c468', 2], [0, '#fff0b8', 1]]) for (let i = 0; i < 420; i++) { const a = i / 420 * TAU, x = nx + Math.cos(a) * rx, y = ny + Math.sin(a) * ry; if (y > 6 && y < 108) p.rect(x - 1, y - 1, w, w, c); }
  p.g.globalAlpha = .17; p.poly([[290, 20], [306, 13], [272, 88], [258, 80]], '#ffffff'); p.poly([[314, 11], [320, 10], [286, 92], [279, 90]], '#ffffff'); p.g.globalAlpha = 1; for (let i = 0; i < 40; i++) { const a = Math.PI * (.98 + i / 39 * 1.04), X = nx + Math.cos(a) * ST_NOSE.rx * 1.06; let y = ST_NOSE.y + Math.sin(a) * ST_NOSE.ry * 1.06; const h = Math.sqrt(1) && y; p.dot(X, h, '#7a4824'); }
  // velvet curtains tied back on each side of the glass
  for (const s of [-1, 1]) { const X = nx + s * 124; for (let y = 6; y < 108; y++) { const k = (y - 6) / 102, w = y < 70 ? 13 - Math.sin(k * 2.3) * 5 : 6 + (y - 70) * .2; for (let i = 0; i < w; i++) { const n = Math.sin(i * 1.15 + y * .02); p.dot(X + s * (3 - i), y, n > .45 ? '#d85a58' : n < -.45 ? '#7a1f38' : '#b03a48'); } } p.rect(X - (s > 0 ? 6 : 5), 68, 11, 3, ST_BRASS).rect(X - (s > 0 ? 6 : 5), 68, 11, 1, '#fff0b8'); p.ball(X + s, 74, 2.4, 3, ST_BRASS, .4); }
  // the ledge under the glass where the first jars sit
  shelfBoard(p, 250, 482, 109, '#b8743f'); p.rect(250, 114, 232, 2, ST_DARK); for (let x = 256; x < 480; x += 14) p.rect(x, 111, 2, 2, '#ffe08a');

  // a round-topped hatch where guests come aboard, with a gangplank outside
  p.flat(40, 38, 30, 32, ST_DARK); p.rect(10, 38, 60, 77, ST_DARK); p.flat(40, 38, 28, 30, ST_BRASS); p.rect(12, 38, 56, 77, ST_BRASS).rect(12, 38, 1, 77, '#ffe8a8').rect(66, 38, 2, 77, '#8a5428'); p.flat(40, 38, 23, 25, '#7a4428'); p.rect(17, 38, 46, 77, '#7a4428'); hole(p, () => { p.flat(40, 39, 20, 23, '#000'); p.rect(20, 39, 40, 76, '#000'); });
  for (let i = 0; i < 13; i++) { const a = Math.PI + i / 12 * Math.PI; p.rect(40 + Math.cos(a) * 25.5 - 1, 38 + Math.sin(a) * 27.5 - 1, 2, 2, '#fff0b8'); } for (let y = 46; y < 112; y += 11) p.rect(14, y, 2, 2, '#fff0b8').rect(64, y, 2, 2, '#fff0b8');
  p.poly([[27, 88], [53, 88], [60, 115], [20, 115]], '#a86a40'); for (let i = 0; i < 6; i++) { const y = 89 + i * 4.6; p.rect(27 - (y - 88) * .26, y, 26 + (y - 88) * .52, 1, '#5f3428').rect(27 - (y - 88) * .26, y + 1, 26 + (y - 88) * .52, 1, '#d89a60'); } for (const s of [-1, 1]) { p.rect(40 + s * 14 - 1, 70, 2, 20, ST_BRASS).rect(40 + s * 19 - 1, 78, 2, 37, ST_BRASS); for (let i = 0; i < 7; i++) p.rect(40 + s * (14 + i * .8), 72 + i * 1.3 + Math.sin(i / 6 * Math.PI) * 4, 2, 2, '#d8584a'); }
  p.rect(12, 112, 56, 4, ST_BRASS).rect(12, 112, 56, 1, '#fff0b8'); p.rect(24, 1, 32, 11, '#5a2a24').rect(25, 2, 30, 9, '#1f5a60'); p.poly([[33, 5], [35, 3], [37, 5]], '#ffe08a'); p.poly([[43, 5], [45, 3], [47, 5]], '#ffe08a'); p.flat(40, 7, 6, 2.8, '#ffe08a'); p.dot(38, 6, '#1f5a60').dot(42, 6, '#1f5a60');

  // the big copper boiler around the main cauldron
  stPipe(p, 128, 0, 24, 13, ST_COPPER, 1); stPipe(p, 98, 0, 34, 7, ST_BRASS, 1); stPipe(p, 164, 0, 34, 7, ST_BRASS, 1); p.flat(134, 72, 51, 55, ST_DARK); p.rect(83, 72, 102, 46, ST_DARK); p.ball(134, 72, 49, 53, ST_COPPER, .15); p.rect(85, 72, 98, 46, '#b86038'); for (let x = 0; x < 98; x++) { const u = x / 98, c = u < .06 ? '#a85434' : u < .14 ? '#f0a870' : u < .2 ? '#ffd0a0' : u < .3 ? '#e08a54' : u > .9 ? '#7a3428' : u > .78 ? '#98482f' : null; if (c) p.rect(85 + x, 72, 1, 46, c); }
  for (const [y, h] of [[44, 4], [96, 4]]) { const w = y < 72 ? Math.sqrt(1 - ((72 - y) / 53) ** 2) * 49 : 49; p.rect(134 - w, y, w * 2, h, ST_BRASS).rect(134 - w, y, w * 2, 1, '#ffe8a8').rect(134 - w, y + h - 1, w * 2, 1, '#7a4824'); for (let x = 134 - w + 4; x < 134 + w - 2; x += 9) p.rect(x, y + 1, 2, 2, '#fff4c8'); }
  p.flat(134, 86, 35, 36, ST_BRASS); p.flat(134, 86, 33, 34, '#7a4824'); p.rect(100, 86, 68, 33, '#7a4824'); p.flat(134, 87, 30, 32, '#2a1420'); p.rect(104, 87, 60, 32, '#2a1420'); for (let i = 0; i < 9; i++) { const a = Math.PI + (i + .5) / 9 * Math.PI; p.rect(134 + Math.cos(a) * 33 - 1, 86 + Math.sin(a) * 34 - 1, 2, 2, '#fff0b8'); }
  stGauge(p, 134, 34, 9); stGauge(p, 110, 38, 6); stGauge(p, 158, 38, 6); p.rect(82, 117, 104, 6, '#8a5a48').rect(82, 117, 104, 1, '#d89a78').rect(82, 122, 104, 1, '#3a1c24');

  // ship's wheel clock above the mixer, and pipes that carry steam to the little cauldron
  stPipe(p, 184, 66, 52, 7, ST_COPPER); stPipe(p, 232, 0, 66, 6, ST_BRASS, 1); stPipe(p, 192, 70, 40, 6, ST_COPPER, 1); p.ball(208, 69, 5, 5, '#d8483a', .3); p.flat(208, 69, 2, 2, ST_BRASS);
  p.flat(209, 37, 25, 25, '#4a1828'); for (const [w, lit] of [[2.6, 0], [1.6, 1]]) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .39; for (let r = 12; r < 26; r++) { const k = w + (r > 20 ? .7 : 0); p.flat(209 + Math.cos(a) * r, 35 + Math.sin(a) * r, k, k, lit ? (r > 20 ? '#ffc888' : '#d08850') : ST_DARK); } }
  for (const [w, lit] of [[3.4, 0], [2.4, 1]]) for (let i = 0; i < 100; i++) { const a = i / 100 * TAU; p.flat(208 + Math.cos(a) * 17.5, 34 + Math.sin(a) * 17.5, w, w, !lit ? ST_DARK : Math.sin(a) + Math.cos(a) < .2 ? '#f0b070' : '#c47c48'); } stGauge(p, 208, 34, 12); p.flat(208, 34, 9.5, 9.5, '#fff4d8'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.rect(208 + Math.cos(a) * 8 - .5, 34 + Math.sin(a) * 8 - .5, 1, 1, '#5a3a34'); }

  // the counter, a shelf of cups and two portholes
  for (const x of [526, 574]) { p.flat(x, 25, 20, 20, ST_DARK); p.ball(x, 25, 19, 19, ST_BRASS, .3); p.flat(x, 25, 14.5, 14.5, '#7a4824'); hole(p, () => p.flat(x, 25, 13, 13, '#000')); p.g.globalAlpha = .25; p.poly([[x - 7, 17], [x - 2, 13], [x - 7, 33], [x - 10, 29]], '#ffffff'); p.g.globalAlpha = 1; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .39; p.rect(x + Math.cos(a) * 16.6 - 1, 25 + Math.sin(a) * 16.6 - 1, 2, 2, '#fff4c8'); } }
  counterBox(p, 496, 600, '#d89a58', '#6b3430', 26); for (let x = 502; x < 596; x += 26) { p.rect(x + 2, 102, 18, 20, '#4a2028').rect(x + 3, 103, 16, 18, '#1f5a60').rect(x + 3, 103, 16, 1, '#4f9a98'); stGear(p, x + 11, 112, 5.4, ST_BRASS, 8, .2); } p.rect(496, 95, 104, 2, ST_BRASS).rect(496, 95, 104, 1, '#ffe8a8');
  p.rect(500, 66, 96, 4, '#b8743f').rect(500, 66, 96, 1, '#f4bc80').rect(500, 70, 96, 1, ST_DARK); for (const x of [506, 586]) p.rect(x, 70, 3, 7, ST_BRASS); [['st_boiler', 512, 15], ['st_balloon', 530, 17], ['st_beaker', 548, 17], ['st_horn', 566, 18], ['st_boiler', 584, 15]].forEach(([k, x, h], i) => drawCup(p.g, k, x, 66, h, .66, ['#d98a4a', '#ffb03a', '#9a6fd0', '#ff8f9a', '#e8c87a'][i], [], 0, .9));
  // a little steam drink machine with a cat-eared lid
  p.poly([[571, 77], [573, 71], [577, 75]], ST_BRASS); p.poly([[583, 75], [587, 71], [589, 77]], ST_BRASS); p.ball(580, 79, 10, 5, ST_BRASS, .4); p.rect(570, 78, 20, 10, ST_COPPER).rect(570, 78, 3, 10, '#ffc090').rect(586, 78, 4, 10, '#8a4430').rect(570, 81, 20, 1, '#ffe8a8').rect(568, 82, 3, 2, ST_BRASS).rect(568, 84, 1, 3, ST_BRASS); p.flat(580, 84, 2.4, 2.4, '#fff4d8'); p.g.drawImage(icon('st_gingergear'), 500, 72, 17, 17); p.g.drawImage(icon('st_propeller'), 518, 71, 17, 17);

  // curved wooden ribs hold up the ceiling, and long pipes run along the top
  for (const x of [74, 186, 490]) { p.rect(x - 1, 0, 8, 115, ST_DARK).rect(x, 0, 6, 115, '#a8643c').rect(x, 0, 2, 115, '#d89458').rect(x + 5, 0, 1, 115, '#6b3626'); for (let y = 16; y < 112; y += 15) p.rect(x + 2, y, 2, 2, '#ffe08a'); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) p.rect(x + 3 + s * (3 + i) - 1, 8, 2, 11 - i - i * i * .02, s < 0 ? '#c07c48' : '#8a4e34'); }
  p.rect(0, 0, W, 5, '#5a2c28').rect(0, 0, W, 1, '#8a4a38'); for (const [x, l] of [[70, 60], [190, 58], [492, 108]]) stPipe(p, x, 2, l, 6, ST_COPPER); p.rect(0, 5, 70, 1, ST_DARK);

  // cozy things on the floor: rolled maps, a stack of suitcases and a potted fern in a copper kettle
  for (const [x, y, w, h, c] of [[2, 246, 44, 22, '#9a5434'], [6, 231, 36, 16, '#2f6f70'], [11, 219, 27, 13, '#b8863c']]) { p.rect(x, y, w, h, ramp(c)[0]).rect(x + 1, y + 1, w - 2, h - 2, c).rect(x + 1, y + 1, w - 2, 1, ramp(c)[4]).rect(x + 1, y + h - 4, w - 2, 1, ramp(c)[1]); for (const s of [.22, .7]) p.rect(x + w * s, y + 1, 4, h - 2, '#5a2c28').rect(x + w * s, y + h * .4, 4, 3, '#ffe08a'); p.rect(x + w / 2 - 4, y - 2, 8, 2, '#5a2c28'); } p.g.drawImage(icon('heart'), 17, 249, 12, 12); p.flat(31, 239, 3.4, 3, '#ffd88a'); p.poly([[28, 238], [31, 235], [34, 238]], '#d8584a');
  fern(p, 578, 244, 25, '#6f9a4e'); fern(p, 570, 246, 16, '#8fb058', -.3); p.ball(577, 255, 16, 12, ST_COPPER, .3); p.poly([[563, 256], [552, 246], [555, 244], [566, 250]], ST_COPPER); p.rect(565, 243, 24, 4, ST_BRASS).rect(565, 243, 24, 1, '#ffe8a8').rect(564, 254, 26, 1, '#ffd0a0');
  here.jars.filter(j => !j.at).forEach(j => paintJar(p, j, ST_BRASS)); return p.c;
}
// The traveling trunk on brass wheels. It holds the ingredients you can buy
function paintStTrunk() {
  const p = new Px(166, 72); for (const x of [22, 141]) { p.ball(x, 61, 9, 9, ST_BRASS, .2); p.flat(x, 61, 6, 6, '#5a3028'); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; for (let r = 0; r < 7; r++) p.dot(x + Math.cos(a) * r, 61 + Math.sin(a) * r, '#ffd888'); } p.ball(x, 61, 2, 2, ST_BRASS, .6); }
  p.rect(5, 41, 154, 19, '#8a4430').rect(5, 41, 154, 1, '#d88a58').rect(5, 57, 154, 3, '#5a2a24'); for (let i = 0; i < 34; i++) p.rect(8 + (i * 47) % 145, 44 + (i * 7) % 13, 4 + i % 5, 1, i % 2 ? '#9f583c' : '#763828'); for (const x of [40, 116]) p.rect(x, 41, 8, 19, '#e0a85c').rect(x, 41, 1, 19, '#ffe0a0').rect(x + 7, 41, 1, 19, '#a06c30').rect(x + 1, 47, 6, 5, ST_BRASS).rect(x + 3, 48, 2, 3, '#5a3028'); for (const x of [5, 150]) for (const y of [41, 54]) p.rect(x, y, 9, 6, ST_BRASS).rect(x, y, 9, 1, '#ffe8a8').rect(x + 4, y + 2, 2, 2, '#7a4824');
  // travel stickers: a balloon, a paw, an island and a sunset
  p.rect(18, 45, 17, 11, '#fff0d0'); p.ball(26, 49, 5, 3, '#d8584a', .3); p.rect(24, 53, 5, 2, '#8a4a30'); p.flat(60, 50, 7, 6, '#2f7a78'); p.flat(60, 52, 3, 2.2, '#fff0d0'); for (const k of [-3, 0, 3]) p.rect(59 + k, 47 + Math.abs(k) * .3, 2, 2, '#fff0d0'); p.rect(76, 45, 11, 9, ST_BRASS).rect(76, 45, 11, 1, '#fff0b8').rect(81, 48, 2, 4, '#4a2424'); p.rect(94, 45, 16, 11, '#f8a85e').rect(94, 52, 16, 4, '#8a4a78'); p.flat(102, 51, 4, 4, '#fff0a8'); p.rect(94, 53, 16, 1, '#ffd0a0'); p.flat(135, 50, 8, 5, '#ffe4b0'); p.flat(135, 50, 6, 3, '#6fa04a'); p.rect(131, 50, 9, 1, '#fff4d8');
  p.rect(1, 35, 162, 6, '#c88448').rect(1, 35, 162, 1, '#ffd8a0').rect(1, 40, 162, 1, '#6b3626'); for (let x = 6; x < 160; x += 11) p.rect(x, 37, 2, 2, '#ffe8a8'); here.jars.filter(j => j.at).forEach(j => paintJar(p, { k: j.k, x: j.x - 233, y: 36 }, ST_BRASS)); return p.outline().c;
}
function paintStTable() {                 // a gear for a table top, on a brass stand
  const p = new Px(56, 40); p.rect(25, 22, 6, 13, ST_BRASS).rect(25, 22, 2, 13, '#ffe8a8').rect(29, 22, 2, 13, '#8a5428'); p.ball(28, 28, 5, 3.4, ST_COPPER, .3); p.flat(28, 36, 14, 3, '#7a4824'); p.flat(28, 35, 13, 2.6, '#e8b858'); for (const x of [12, 41]) p.ball(x + 1, 37, 3, 2, ST_COPPER, .3);
  for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * TAU; p.rect(28 + Math.cos(a) * 23.5 - 2.5, 18.6 + Math.sin(a) * 7.4 - 1.5, 5, 5, '#8a5428'); p.rect(28 + Math.cos(a) * 23.5 - 2.5, 17 + Math.sin(a) * 7.4 - 1.5, 5, 3, '#f0c468'); } p.flat(28, 19.4, 23.5, 7.8, '#8a5428'); p.flat(28, 17.4, 23.5, 7.6, '#f0c468'); p.flat(28, 17.4, 21.5, 6.6, '#8a2a40'); p.flat(28, 17.2, 19.5, 5.7, '#b8404c'); p.flat(22, 15.6, 9, 2, '#d86460'); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; p.dot(28 + Math.cos(a) * 17, 17.2 + Math.sin(a) * 4.7, '#ffe08a'); }
  p.rect(40, 14, 7, 3, ST_BRASS).rect(40, 14, 7, 1, '#fff0b8').rect(42, 12, 3, 2, ST_COPPER); return p.outline().c;
}
function paintStCauldron() {              // polished brass with a riveted belt
  const p = new Px(56, 56); p.g.drawImage(paintCauldron('#c08a38'), 0, 0); p.atop(() => { p.flat(28, 17, 23, 6.5, '#ffdc8a'); p.flat(28, 17.4, 21, 5.4, '#a86c2c'); p.flat(28, 17, 20, 4.6, '#241a34'); for (let i = -23; i <= 23; i++) p.rect(28 + i, 40 - i * i * .011, 1, 3, '#8a4a30').dot(28 + i, 40 - i * i * .011, '#ffe8a8'); for (let i = -18; i <= 18; i += 6) p.rect(28 + i, 41 - i * i * .011, 2, 1, '#fff4c8'); }); return p.c;
}
function paintStFront() {                 // a pipe, a valve wheel and curtain edges close to the camera
  const p = new Px(680, 270); for (const [x, s] of [[0, 1], [679, -1]]) for (let y = 0; y < 120; y++) { const w = 26 * (1 - y / 120) ** 1.6; for (let i = 0; i < w; i++) p.dot(x + s * i, y, Math.sin(i * .9 + y * .05) > .3 ? '#5a1c30' : '#3f1226'); if (y % 5 === 0) p.rect(x + s * w - 1, y, 3, 3, '#a8742c'); } return p.c;
}
function stBar(g2, w, h, t) {
  const p = new Px(g2); ['#c0708c', '#e48872', '#f8a85e', '#ffc868', '#ffe08a', '#ffe8a8', '#ffe8a8'].forEach((c, i) => p.rect(0, i * 18, w, 19, c)); p.flat(182, 52, 26, 24, '#fff0b4'); p.flat(182, 52, 18, 17, '#fffbe4'); if (art.st_ship1) stFly(g2, p, art.st_ship1, 260 - (t * 9 + 180) % 360, 12, t);
  if (art.st_c2) for (let x = -Math.round(t * 7 % ST_STRIP); x < w; x += ST_STRIP) g2.drawImage(art.st_c2, x, 72); p.rect(0, 0, w, 7, '#7a4428').rect(0, 6, w, 2, ST_BRASS); for (const x of [0, 78, 156, w - 6]) { p.rect(x, 0, 6, 114, '#8a5428').rect(x + 1, 0, 3, 114, '#f0c468').rect(x + 1, 0, 1, 114, '#fff0b8'); for (let y = 14; y < 110; y += 16) p.rect(x + 2, y, 2, 2, '#8a5428'); }
  p.rect(0, 112, w, 38, '#8a4a34').rect(0, 112, w, 3, '#e8a868').rect(0, 117, w, 3, ST_BRASS).rect(0, 117, w, 1, '#fff0b8'); for (let i = 16; i < w; i += 34) stGear(p, i, 135, 8, '#b8743f', 8, t * .3 * (i / 34 & 1 ? -1 : 1)); return p;
}

/* ───────── What cats wear in the sky. x, y is the top of the head ───────── */
Object.assign(WARDROBE, {
  // a sky captain's peaked cap with golden wings
  st_captain(p, x, y, fx, back, c) { p.ball(x, y - 2, 12, 5.6, c, .2); p.rect(x - 9, y + 1, 18, 4, c[1]).rect(x - 9, y + 1, 18, 1, '#ffd86a').rect(x - 9, y + 4, 18, 1, '#ffd86a'); if (back) return; p.ball(x + fx, y + 5, 9, 2.2, '#2f2438', .4); const X = x + fx; p.ball(X, y - 1, 2.2, 2.2, '#ffd86a', .5); for (const s of [-1, 1]) p.rect(X + s * 4 - 1, y - 2, 3, 1, '#ffe8a0').rect(X + s * 5 - 1, y - 1, 3, 1, '#e0a840'); },
  // an inventor's top hat with goggles and a gear
  st_tophat(p, x, y, fx, back, c) { p.ball(x, y + 3, 14, 3, c, .2); p.poly([[x - 8, y + 2], [x - 9, y - 12], [x + 9, y - 12], [x + 8, y + 2]], c[2]); p.rect(x - 7, y - 11, 2, 12, c[3]).rect(x + 5, y - 11, 3, 12, c[1]); p.flat(x, y - 12, 9, 2, c[3]); p.rect(x - 8, y - 3, 16, 4, '#8a4a30'); if (back) return; for (const s of [-1, 1]) { p.ball(x + fx * .6 + s * 4, y - 2, 3.8, 3.6, ST_BRASS, .4); p.flat(x + fx * .6 + s * 4, y - 2, 2.4, 2.2, '#7fd0c8'); p.dot(x + fx * .6 + s * 4 - 1, y - 3, '#ffffff'); } stGear(p, x + 7, y - 8, 2.6, '#e8b04a', 6); },
  // a pilot's leather helmet with a cream scarf
  st_aviator(p, x, y, fx, back, c) { p.ball(x, y + 1, 10.4, 6.8, c, .2); p.rect(x, y - 5, 1, 9, c[1]); for (const s of [-1, 1]) { p.ball(x + s * 13, y + 11, 3, 6, c, .1); p.dot(x + s * 13, y + 13, '#ffd86a'); } p.rect(x - 13, y + 2, 26, 2, '#3a2028'); if (!back) for (const s of [-1, 1]) { p.ball(x + fx + s * 5.2, y + 1, 5.2, 4.4, ST_BRASS, .4); p.flat(x + fx + s * 5.2, y + 1, 3.6, 3, '#8fd8d0'); p.rect(x + fx + s * 5.2 - 2, y - 1, 2, 1, '#ffffff'); } p.ball(x, y + 20, 9.4, 3.2, '#fff0d4', .4); p.poly(back ? [[x - 2, y + 20], [x + 8, y + 20], [x + 10, y + 31], [x + 4, y + 30]] : [[x + 3, y + 21], [x + 8, y + 21], [x + 10, y + 31], [x + 5, y + 30]], '#ffe4b8'); },
  // a mechanic's flat cap, with a wrench in the pocket and a bit of soot
  st_mechanic(p, x, y, fx, back, c) { p.ball(x + 1, y, 11, 5, c, .2); for (let i = -8; i < 11; i += 5) p.rect(x + i, y - 3, 1, 6, c[1]); p.rect(x - 1, y - 6, 3, 2, c[3]); if (back) return; p.ball(x + fx * 2, y + 4, 10, 2, c, .5); const X = Math.round(x + fx * .5) + 3, Y = y + 25; p.rect(X, Y - 1, 2, 9, '#dfe6ee').rect(X - 2, Y - 4, 2, 4, '#dfe6ee').rect(X + 2, Y - 4, 2, 4, '#a8b4c4').rect(X - 1, Y - 1, 4, 1, '#c4ced8'); p.rect(x + fx - 12, y + 12, 3, 1, '#4a3a44').rect(x + fx - 11, y + 13, 3, 1, '#4a3a44'); },
  // a small velvet hat with a feather, and a gold locket
  st_plume(p, x, y, fx, back, c) { p.ball(x + 3, y + 2, 12, 3, c, .3); p.ball(x + 4, y - 1, 7.4, 5, c, .2); p.rect(x - 3, y, 15, 2, '#ffd86a'); for (let i = 0; i < 13; i++) { const w = Math.sin((i + 1) / 14 * Math.PI) * 2.8 + .6; p.flat(x + 9 + i * .6, y - 1 - i * .95 + i * i * .03, w, 1.4, i % 3 ? '#4fa8a0' : '#a0e0d0'); } stGear(p, x + 8, y, 2.6, '#e8b04a', 6); if (!back) { const X = Math.round(x + fx * .5); p.rect(X - 4, y + 20, 1, 2, '#ffd86a').rect(X + 4, y + 20, 1, 2, '#ffd86a').rect(X - 3, y + 22, 2, 1, '#ffd86a').rect(X + 2, y + 22, 2, 1, '#ffd86a'); p.ball(X + .5, y + 24, 2, 2, '#ffd86a', .5); } },
  // a map reader's round glass over one eye, and a rolled map on the back
  st_lens(p, x, y, fx, back, c) { p.rect(x - 13, y + 3, 26, 2, c[1]).rect(x - 13, y + 3, 26, 1, c[3]); if (back) { for (let i = 0; i < 18; i++) p.rect(x - 9 + i, y + 32 - i * .7, 3, 5, i < 3 || i > 14 ? '#d8b070' : '#fff0c8').rect(x - 9 + i, y + 36 - i * .7, 3, 1, '#a87848'); return; } const X = x + fx + (fx ? 6 : 7), Y = y + 10; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p.rect(X + Math.cos(a) * 5.6 - 1, Y + Math.sin(a) * 5.6 - 1, 2, 2, Math.sin(a) < 0 ? '#ffe08a' : '#b87a30'); } p.rect(X - 2, y + 2, 4, 3, ST_BRASS); stGear(p, X + 5, y + 4, 2.4, '#e8b04a', 6); },
});
const ST_CLOTHES = [
  () => ({ wear: { k: 'coat', c: any('#2f4a70', '#7a2f40', '#2a6a68'), d: '#ffe8c0', e: '#ffd86a' }, hat: 'st_captain', hatColor: any('#34507a', '#8a3444') }),               // sky captains
  () => ({ wear: { k: 'vest', c: any('#7a4a34', '#5a3a5f', '#3f6a5a'), d: '#fff0d8', sleeve: '#f4e4c8' }, hat: 'st_tophat', hatColor: any('#4a3448', '#6b3a34', '#2f5558') }),   // inventors
  () => ({ wear: { k: 'overalls', c: any('#4f6a80', '#8a5a34', '#5a6a44'), d: any('#e8c890', '#d8705a') }, hat: 'st_mechanic', hatColor: any('#8a5a3c', '#5a6a72') }),         // mechanics
  () => ({ wear: { k: 'flight', c: any('#a8683c', '#7a5240'), d: '#ffd05a' }, hat: 'st_aviator', hatColor: any('#8a5238', '#6b4038') }),                                    // pilots
  () => ({ wear: { k: 'dress', c: any('#8a3a5a', '#2f7470', '#a85a34'), d: '#ffdc98', e: '#fff0d8' }, hat: 'st_plume', hatColor: any('#7a2f50', '#5a3a70') }),               // elegant travelers
  () => ({ wear: { k: 'cardigan', c: any('#3f6f70', '#a86a3c'), d: '#fff0d8' }, hat: 'st_lens', hatColor: '#7a4a34' }),                                                     // map readers
];

/* ───────── Two guests who are totally cats. Promise. ───────── */
// 1: a wind-up tin teapot on wheels. Its handle has a sock on it, to look like a tail
const stTeapot = blender('st_teapot', (p, o) => {
  const b = o.bob, X = o.x + o.side, tin = '#4fa8a0', s = o.side > 0 ? 1 : -1, turn = o.step * .5;
  for (let i = 0; i < 24; i++) { const a = -1.5 + i / 23 * 3.1; p.ball(o.x - s * (13 + Math.cos(a) * 9), 42 + b + Math.sin(a) * 11, 2.6, 2.6, i % 6 > 3 ? '#b8643a' : '#f0a050', .2); }                 // the handle, in a stripy sock
  p.poly([[o.x + s * 10, 50 + b], [o.x + s * 12, 40 + b], [o.x + s * 21, 30 + b], [o.x + s * 26, 31 + b], [o.x + s * 19, 48 + b]], tin); p.poly([[o.x + s * 12, 41 + b], [o.x + s * 21, 30 + b], [o.x + s * 23, 31 + b], [o.x + s * 14, 44 + b]], '#a0e0d0'); p.rect(o.x + s * 23 - 4, 29 + b, 8, 3, ST_BRASS); p.flat(o.x + s * 25, 26 + b, 2, 1.6, '#fff4e4'); p.flat(o.x + s * 24, 22 + b, 1.4, 1.2, '#fff4e4');
  p.rect(o.x - 12, 56 + b, 24, 4, ST_BRASS).rect(o.x - 12, 56 + b, 24, 1, '#ffe8a8'); for (const k of [-1, 1]) { stGear(p, o.x + k * 9, 60, 4.6, ST_COPPER, 8, turn, '#ffe08a'); }
  p.ball(o.x, 43 + b, 16, 14, tin, .3); p.atop(() => { p.rect(o.x - 18, 52 + b, 36, 2, '#ffd86a').rect(o.x - 18, 33 + b, 36, 2, '#ffd86a'); }); p.ball(o.x, 30 + b, 11, 4.4, '#e0705a', .4); p.rect(o.x - 11, 31 + b, 22, 2, ST_BRASS);
  // the key on top turns as it rolls
  const w = [6, 3.4, 6, 3.4][(o.step + 4) % 4 | 0]; p.rect(o.x - 1, 19 + b, 2, 8, ST_BRASS); for (const k of [-1, 1]) { p.ball(o.x + k * w * .7, 16 + b, w * .7, 3.6, ST_BRASS, .4); p.flat(o.x + k * w * .7, 16 + b, w * .25, 1.4, '#7a4824'); }
  if (!o.back) { for (const k of [-1, 1]) { p.ball(X + k * 6.4, 42 + b, 5, 5, ST_BRASS, .4); p.flat(X + k * 6.4, 42 + b, 3.8, 3.8, '#fff8e4'); if (o.blink || o.happy) p.rect(X + k * 6.4 - 3, 42 + b, 6, 1, '#2a1a30').rect(X + k * 6.4 - 1, 41 + b, 3, 1, o.happy ? '#2a1a30' : '#fff8e4'); else { p.flat(X + k * 6, 42.6 + b, 2, 2.4, '#2a1a30'); p.dot(X + k * 6 - 1, 41 + b, '#ffffff'); } } p.poly([[X - 2, 46 + b], [X + 2, 46 + b], [X, 48.6 + b]], '#ff8fa8'); p.rect(X - 4, 49 + b, 3, 1, '#1f3a40').rect(X - 5, 48 + b, 1, 1, '#1f3a40').rect(X - 1, 48 + b, 2, 1, '#1f3a40').rect(X + 1, 49 + b, 3, 1, '#1f3a40').rect(X + 4, 48 + b, 1, 1, '#1f3a40'); penWhiskers(p, X, 47 + b, 9, '#1f3a40'); }
  else petals(p, o.x, 43 + b, 6, 5, 3, '#ffe0b0', '#e0705a');
  clipEars(p, o.x, 29 + b, 12, '#5a3a4a');
}, ['Meow-tick-tock!', 'Purr... clank. Purr.', 'Toot! I mean, mew!', 'Do cats need winding?'], 'boop', 1);

MORE_CAFES[17] = {
  name: 'Brass airship café', blurb: 'A cozy steam airship above golden clouds', W: 600, start: 300,
  jars: [...['st_toffee', 'milk', 'st_orange', 'st_vanilla', 'honey'].map((k, i) => ({ k, x: 282 + i * 42, y: 109 })), ...['st_pear', 'st_currant', 'st_ginger', 'st_cloud'].map((k, i) => ({ k, x: 260 + i * 37, y: 156, depth: 181, at: { x: 260 + i * 37, y: 190, face: 'back' } }))],
  tables: [[72, 210], [178, 250], [298, 258], [414, 250], [512, 212]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 134, station: 212, counter: { x: 540, l: 494, r: 600 }, homes: { taker: { x: 92, y: 156 }, gather: { x: 430, y: 168 }, mixer: { x: 242, y: 138 }, server: { x: 482, y: 152 }, finisher: { x: 580, y: 138 } },
  blocks: [[84, 114, 100, 14], [496, 114, 104, 15], [234, 167, 162, 14], [0, 238, 48, 30], [556, 244, 44, 24]], furniture: [{ y: 181, x: 233, top: 120, art: 'st_trunk' }], door: { x: 40, y: 125, back: true }, lanterns: [[78, 8], [242, 8], [490, 8]], windowLight: [[366, 60, 130], [40, 74, 50], [550, 30, 50]],
  plants: [[366, 150, 90, '#e8a058'], [574, 240, 30, '#8ab85a']],
  recipes: [
    { id: 'st_firstflight', name: 'First Flight Toffee', items: ['st_toffee', 'milk', 'st_vanilla'], cup: 'st_boiler', top: 'cream', color: '#d99650', from: 0 },
    { id: 'st_goldenhour', name: 'Golden Hour Fizz', items: ['st_orange', 'honey', 'st_vanilla'], cup: 'st_horn', top: 'st_propeller', color: '#ffa62e', ice: 2, from: 2 },
    { id: 'st_pearship', name: 'Pear Ship', items: ['st_pear', 'milk', 'honey'], cup: 'st_balloon', top: 'st_blimp', color: '#ecd07e', from: 5 },
    { id: 'st_twilight', name: 'Twilight Turbine', items: ['st_currant', 'st_currant', 'st_orange', 'honey', 'st_vanilla'], cup: 'st_beaker', top: 'st_propeller', color: '#8a5ac8', ice: 2, from: 9 },
    { id: 'st_whistle', name: 'Steam Whistle', items: ['st_ginger', 'st_ginger', 'st_pear', 'st_toffee', 'milk'], cup: 'st_boiler', top: 'st_gingergear', color: '#e8702c', from: 13 },
    { id: 'st_cloudnine', name: 'Cloud Nine', items: ['st_cloud', 'st_cloud', 'st_currant', 'st_pear', 'st_vanilla', 'milk', 'honey'], cup: 'st_balloon', top: 'st_blimp', color: '#ff9fb4', from: 18 },
    { id: 'st_grandtour', name: "Captain's Grand Tour", items: ['st_toffee', 'st_orange', 'st_vanilla', 'st_pear', 'st_currant', 'st_ginger', 'st_cloud', 'milk', 'honey'], cup: 'st_horn', top: 'st_gingergear', color: '#d8506a', from: 23 },
  ],
  cups: ['st_boiler', 'st_horn', 'st_balloon', 'st_beaker'], tops: ['cream', 'st_propeller', 'st_blimp', 'st_gingergear'], guests: [cats(ST_CLOTHES, 5, ['Purrr...', 'Full steam ahead!', 'Mew! An island!', 'What a sunset!', 'Smooth flying!']), stTeapot],
  shop: ['st_pear', 'st_currant', 'st_ginger', 'st_cloud'],   // ingredients to buy, cheapest first
  crew: {   // the airship helper team
    taker: { animal: 'cat', fur: 'silver', pattern: 'tabby', wear: { k: 'coat', c: '#2f4a70', d: '#ffe8c0', e: '#ffd86a' }, hat: 'st_captain', hatColor: '#34507a' },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'flight', c: '#a8683c', d: '#ffd05a' }, hat: 'st_aviator', hatColor: '#7a4634' },
    mixer: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'vest', c: '#7a3a4a', d: '#fff0d8', sleeve: '#f4e4c8' }, hat: 'st_tophat', hatColor: '#2f5f62', eyes: '#9be86a' },
    server: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'overalls', c: '#4f6a80', d: '#e8c890' }, hat: 'st_mechanic', hatColor: '#8a5a3c' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'dress', c: '#2f7470', d: '#ffdc98', e: '#fff0d8' }, hat: 'st_plume', hatColor: '#7a2f50', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: paintStRoom(), table: paintStTable(), cauldron: paintStCauldron(), st_trunk: paintStTrunk(), front: paintStFront(), ...paintStView() }), view: drawStView, bar: stBar, brew: '#ffb048',
  // needles wobble, the clock ticks, gears turn and the boiler lets out little puffs
  live(g, p, t, bus) {
    stNeedle(p, 134, 34, 9, .5 + Math.sin(t * 1.3) * .3 + (bus > 0 ? .15 : 0)); stNeedle(p, 110, 38, 6, .4 + Math.sin(t * 2.1) * .2); stNeedle(p, 158, 38, 6, .6 + Math.sin(t * 1.7 + 2) * .25);
    for (const [r, v] of [[8, .6], [5, .05]]) { const a = Math.floor(t * v * 4) / 4 - 1.2; for (let i = 0; i < r; i++) p.dot(208 + Math.cos(a) * i, 34 + Math.sin(a) * i, r > 6 ? '#c8382e' : '#3a2430'); } p.rect(207, 33, 2, 2, ST_BRASS);
    for (const [x, y, n] of [[100, 32, 0], [168, 32, 2], [234, 64, 1]]) for (let i = 0; i < 4; i++) { const k = (t * .4 + i / 4 + n * .3) % 1; g.globalAlpha = (1 - k) * .55; p.flat(x + Math.sin(k * 4 + n) * 4, y - k * 20, 2 + k * 5, 1.5 + k * 3.6, '#fff4e4'); } g.globalAlpha = 1;
  },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 2.4 + x) > 0; p.ball(x, y - 4, 3.6, 4, f ? '#ffe08a' : '#ffd06a', .8); p.rect(x - 1, y - 5, 2, 3, '#fff8d8').rect(x - 2, y - 1, 4, 1, ST_BRASS); },     // a round glowing bulb
  drawLamp(p, x, y, s) { p.rect(x, 5, 1, y - 1, ST_DARK); p.rect(x + s - 3, y + 2, 7, 3, ST_BRASS).rect(x + s - 3, y + 2, 7, 1, '#fff0b8'); p.ball(x + s, y + 10, 6, 6.4, '#ffd88a', .9); p.rect(x + s - 2, y + 7, 1, 5, '#ff9a3c').rect(x + s + 2, y + 7, 1, 5, '#ff9a3c').rect(x + s - 2, y + 11, 5, 1, '#fff8d8'); p.rect(x + s - 6, y + 10, 13, 1, '#b87a30').rect(x + s - 3, y + 16, 7, 2, ST_BRASS); },
  // golden dust in the sunlight, and a tiny paper airplane gliding around
  air(g, p, t) { for (let i = 0; i < 18; i++) { g.globalAlpha = .25 + .35 * Math.sin(t * .8 + i * 2) ** 2; p.rect(20 + (i * 67 + t * (2 + i % 3)) % 560, 118 + (i * 41) % 130 + Math.sin(t * .5 + i) * 6, 1 + (i & 1), 1, '#ffe8a8'); } g.globalAlpha = 1; const a = t * .28, x = 300 + Math.sin(a) * 220, y = 140 + Math.sin(a * 2.3) * 16, d = Math.cos(a) > 0 ? 1 : -1; p.poly([[x + d * 7, y], [x - d * 6, y - 4], [x - d * 3, y]], '#fffaf0'); p.poly([[x + d * 7, y], [x - d * 3, y], [x - d * 5, y + 3]], '#e0b8a0'); },
  ambient: '#b89aa4', warm: .75, sky: '#ffd490', floor: '#a87050', lampLight: '#ffb040', lampGlow: .32, candleLight: '#ffd070', fly: null,
  rush: { come: 'Rush hour! A big airship is alongside.', go: 'The big airship is sailing off. Great work!', fx: 'horn' },
  // a music-box waltz, with humming engines, a ticking clock, puffs of steam and a faraway whistle
  sound: { chords: [[50, 57, 66], [47, 54, 62], [43, 55, 59], [45, 55, 61], [50, 57, 66], [54, 57, 61], [43, 55, 62], [45, 52, 61]], scale: [62, 64, 66, 69, 71, 74, 76, 78, 81], step: .3, every: 6, lead: ['triangle', 1.3, .045], busy: [.7, .2], wind: .085,
    nature(S, A, t, b) { if (b % 24 === 0) wave(S, A, t, 160, 420, 7, .07); if (b % 3 === 0) S.tone('nature', b % 6 ? 1500 : 1900, t, .03, .007, 'triangle'); if (b % 12 === 7 && Math.random() < .6) S.hiss('nature', t, .5, .022, 2600, 1); if (b % 48 === 31) for (const f of [587, 740]) S.tone('nature', f, t, .9, .008, 'triangle', f * 1.02); } },
};
