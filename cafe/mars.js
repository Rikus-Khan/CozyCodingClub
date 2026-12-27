'use strict';
/* Cat Potion Café: café 8, a warm glass dome on Mars. */

/* ───────── Ingredients, toppings and cups. Everything here starts with ma_ so it never clashes with another café ───────── */
Object.assign(ICONS, {
  ma_cocoa(p) { p.ball(10, 9, 6.4, 5, '#c9482c', .3); p.ball(8, 6, 3, 2.4, '#e0643c', .5); p.rect(3, 10, 14, 9, '#e8d4b0').rect(3, 10, 14, 1, '#fff4d8').rect(3, 18, 14, 1, '#a8845c').rect(15, 11, 2, 7, '#c9ac80'); p.rect(3, 12, 14, 4, '#7a3a2c'); p.flat(10, 14, 2, 1.6, '#ffc86a'); for (const [x, y] of [[2, 6], [17, 5], [15, 2]]) p.dot(x, y, '#ff9a6a'); },
  ma_strawberry(p) { p.ball(10, 10, 7, 5.6, '#f0405a', .3); p.poly([[3.4, 11], [16.6, 11], [10, 20]], '#e0304e'); p.poly([[3.6, 11], [8, 11], [10, 19]], '#f0506a'); for (const [x, y] of [[6, 9], [10, 11], [14, 9], [8, 14], [12, 14], [10, 17]]) p.rect(x, y, 1, 1, '#ffe08a'); for (const d of [-1.1, -.5, .5, 1.1]) leafShape(p, 10, 5, d * .7, -.12 + Math.abs(d) * .2, '#5fc04a'); p.rect(10, 1, 1, 4, '#4f9a3c'); },
  ma_ice(p) { p.poly([[2, 12], [6, 4], [12, 2], [18, 8], [17, 16], [9, 19], [3, 17]], '#a8e0f8'); p.poly([[6, 4], [12, 2], [13, 9], [7, 11]], '#f0fcff'); p.poly([[2, 12], [6, 4], [7, 11], [5, 17], [3, 17]], '#d0f2ff'); p.poly([[13, 9], [18, 8], [17, 16], [10, 19]], '#78bfe8'); p.rect(8, 5, 3, 1, '#ffffff').rect(4, 17, 11, 2, '#d8744a').rect(6, 16, 3, 1, '#e89a68'); },
  ma_butterscotch(p) { p.poly([[0, 5], [5, 10], [0, 15], [2, 10]], '#ffe6b0'); p.poly([[20, 5], [15, 10], [20, 15], [18, 10]], '#f4c878'); p.ball(10, 10, 6, 6, '#f0982c', .3); for (let i = 0; i < 26; i++) p.rect(10 + Math.cos(i / 4) * i * .19, 10 + Math.sin(i / 4) * i * .19, 1, 1, '#ffe29a'); p.rect(6, 6, 2, 1, '#fff8e0'); },
  ma_rhubarb(p) { for (const [x, d] of [[4, .22], [9, 0], [14, -.22]]) for (let i = 0; i < 13; i++) p.rect(x + d * i, 7 + i, 3, 1, '#e84a70').rect(x + d * i, 7 + i, 1, 1, '#ff9ab0').rect(x + 2 + d * i, 7 + i, 1, 1, '#b02f58'); p.ball(5, 5, 4, 3.4, '#4fa84a', .3); p.ball(15, 5, 4, 3.4, '#4fa84a', .3); p.ball(10, 4, 4.4, 3.8, '#6fc85a', .3); p.rect(10, 2, 1, 5, '#b8e890').rect(5, 13, 10, 2, '#e8d4a0'); },
  ma_melon(p) { p.poly([[0, 7], [20, 7], [17, 14], [10, 18], [3, 14]], '#5fae5a'); p.poly([[2, 7], [18, 7], [15.6, 13], [10, 16], [4.4, 13]], '#e4f0b0'); p.poly([[3.4, 7], [16.6, 7], [14.4, 12], [10, 14.4], [5.6, 12]], '#ff9a50'); p.rect(3, 7, 14, 1, '#ffd0a0'); for (const [x, y] of [[7, 9], [10, 10], [13, 9]]) p.rect(x, y, 1, 2, '#8a4a30'); p.ball(15, 3, 2.6, 2.6, '#ffd9a0', .4); p.ball(9, 2, 1.6, 1.6, '#cfe0f0', .4); },
  ma_rockcandy(p) { for (let i = 0; i < 10; i++) p.rect(3 + i * .4, 19 - i, 2, 1, '#f4e0b8'); for (const [x, y, s, c] of [[13, 5, 4.4, '#ff8a4a'], [8, 7, 4, '#ff6a5a'], [14, 11, 4, '#ff6a5a'], [9, 12, 4, '#ffa85a']]) { p.poly([[x, y - s - 1], [x + s, y], [x, y + s + 1], [x - s, y]], c); p.poly([[x, y - s - 1], [x - s, y], [x, y]], mix(c, '#fff4d8', .6)); p.poly([[x, y + s + 1], [x + s, y], [x, y]], mix(c, '#8a2040', .35)); } p.rect(11, 3, 1, 2, '#ffffff').dot(6, 6, '#ffffff'); },
  ma_potato(p) { for (let i = 0; i < 9; i++) p.ball(5 + i * 1.1, 14.5 - i * .9, 4 + Math.sin(i / 8 * Math.PI) * 1.6, 4 + Math.sin(i / 8 * Math.PI) * 1.4, '#b8486a', .1); p.ball(15.5, 6, 3.8, 4.4, '#ffa040', .5); p.flat(15.5, 6, 2, 2.4, '#ffc870'); for (const [x, y] of [[5, 13], [8, 15], [9, 9]]) p.rect(x, y, 2, 1, '#7a2f50'); p.rect(1, 17, 3, 1, '#8a3a58'); },
  ma_milk(p) { p.rect(5, 7, 11, 12, '#fff4e0').rect(13, 7, 3, 12, '#e0c8b0'); p.poly([[5, 7], [16, 7], [13.6, 3], [7.4, 3]], '#ef7a4a'); p.rect(7, 1, 7, 3, '#ffb07a').rect(7, 1, 7, 1, '#ffe0c0'); p.ball(9.5, 13, 3.4, 3.4, '#d9583c', .3); p.rect(4, 13, 11, 1, '#ffd08a'); },
  ma_marsmallow(p) { for (const [x, y] of [[2, 9], [10, 11], [6, 2]]) { p.rect(x, y + 1, 8, 6, '#ffeedd').rect(x + 1, y, 6, 8, '#ffeedd').rect(x + 1, y, 6, 2, '#d98a4a').rect(x + 2, y, 3, 1, '#f0b070').rect(x + 7, y + 2, 1, 5, '#e0b8a8').rect(x + 1, y + 7, 6, 1, '#e0b8a8'); p.rect(x + 2, y + 4, 4, 1, '#ff9a8a'); } },
  ma_rovercookie(p) { p.rect(2, 9, 16, 5, '#d9914a').rect(2, 9, 16, 1, '#f4c07a').rect(4, 10, 12, 2, '#fff4e4'); p.rect(12, 3, 2, 6, '#d9914a').rect(10, 1, 7, 4, '#d9914a').rect(11, 2, 5, 2, '#fff4e4').rect(14, 2, 1, 2, '#5a3428'); for (const x of [4, 10, 16]) { p.ball(x, 16, 2.8, 2.8, '#a85f34', .2); p.rect(x - 1, 15, 2, 2, '#ffd98a'); } p.rect(5, 6, 4, 3, '#e8584a'); },
  ma_sprinkle(p) { p.ball(10, 14, 8, 4.4, '#d9583c', .2); const c = ['#ffd05a', '#ff7a4a', '#fff0d0', '#8fd86a', '#ff9ab0']; for (let i = 0; i < 26; i++) { const x = 3 + (i * 5) % 14, y = 17 - (i * 4) % 9 + (x < 5 || x > 13 ? 0 : -2); p.rect(x, y, i % 2 ? 3 : 1, i % 2 ? 1 : 3, c[i % 5]); } },
  ma_moons(p) { p.ball(7.5, 11, 7, 7, '#ffc85a', .4); p.g.globalCompositeOperation = 'destination-out'; p.flat(11, 8.6, 5.6, 5.6, '#000'); p.g.globalCompositeOperation = 'source-over'; p.ball(15.4, 6, 3.6, 3.6, '#8fc8f0', .4); p.g.globalCompositeOperation = 'destination-out'; p.flat(17.4, 4.8, 2.6, 2.6, '#000'); p.g.globalCompositeOperation = 'source-over'; p.rect(4, 13, 2, 1, '#fff4c8').dot(3, 10, '#fff4c8'); },
});
Object.assign(MORE_NAMES, { ma_cocoa: 'red dust cocoa', ma_strawberry: 'dome strawberries', ma_ice: 'canyon ice', ma_butterscotch: 'butterscotch', ma_rhubarb: 'ruby rhubarb', ma_melon: 'two-moon melon', ma_rockcandy: 'crater rock candy', ma_potato: 'red sweet potatoes', ma_milk: 'oat milk', ma_marsmallow: 'toasty marsmallows', ma_rovercookie: 'a rover cookie', ma_sprinkle: 'red dust sprinkles', ma_moons: 'two candy moons', ma_dome: 'dome cup', ma_crater: 'crater bowl', ma_rocket: 'rocket glass', ma_canyon: 'canyon glass' });
// How wide each cup is from its bottom to its top, how full it should be, and its glass colors
Object.assign(CUP_SHAPE, {
  ma_dome: t => .45 * Math.sqrt(Math.max(.1, 1 - (t * .86) ** 2)), ma_crater: t => (t < .16 ? .3 - t * .5 : .2 + .32 * Math.sqrt(t - .1)),
  ma_rocket: t => t < .3 ? .17 + (.3 - t) * .85 : .17 + .04 * Math.sin((t - .3) * 4), ma_canyon: t => .19 + .62 * (t - .4) ** 2,
});
Object.assign(CUP_LINE, { ma_dome: .66, ma_crater: .74, ma_rocket: .8, ma_canyon: .78 });
Object.assign(CUP_TINT, { ma_dome: ['#fff4e0', '#ffd8a8', '#e09a5a'], ma_crater: ['#e8a078', '#c8704a', '#8a4030'], ma_rocket: ['#fff8f0', '#f0c8b8', '#d9583c'], ma_canyon: ['#d8ffd8', '#a8e0b0', '#5fae78'] });

/* ───────── The view: dunes, canyons, two moons and rovers ───────── */
// A flat-topped mountain with stripes in the rock. ears = make it look a bit like a cat
function marsMesa(p, x, base, w, h, lit, shade, R, ears) {
  const top = w * .62; for (let i = 0; i < h; i++) { const k = i / h, half = top + (w - top) * k * k + (R() - .5) * 1.4, y = base - h + i, band = i % 6 === 4; p.rect(x - half, y, half * 1.25, 1, band ? mix(lit, shade, .4) : lit).rect(x + half * .25, y, half * .75, 1, band ? mix(shade, '#5a2438', .25) : shade); }
  if (ears) for (const s of [-1, 1]) { const X = x + s * top * .66; p.poly([[X - 6, base - h + 1], [X + 6, base - h + 1], [X + s * 2, base - h - 10]], s < 0 ? lit : shade); }
  for (let i = 0; i < h / 3; i++) p.rect(x - w * .7 + R() * w * 1.3, base - R() * h * .8, 1, 2 + R() * 5, mix(lit, shade, .7));
}
// Little houses under domes, with plants growing inside
function marsHut(p, x, y, r) { p.flat(x, y, r + 1, r, '#fff0d8'); p.flat(x, y + 1, r, r - 1, '#8ab88a'); p.flat(x - r * .3, y - r * .35, r * .5, r * .4, '#c8e8c0'); for (let i = -2; i < 3; i++) p.ball(x + i * r * .32, y - 1, r * .22, r * .3, '#3f8a4a', .3); for (let i = 0; i < r; i += 4) p.rect(x - r + i * 2, y - Math.sqrt(1 - (1 - i * 2 / r) ** 2) * r, 1, r, '#fff0d888'); p.g.clearRect(x - r - 3, y, r * 2 + 6, r + 3); p.rect(x - r - 2, y - 2, r * 2 + 4, 3, '#f0d4b0').rect(x - r - 2, y, r * 2 + 4, 1, '#a8604a'); }
function paintMarsLand() {
  const w = 350, sky = new Px(w, 112), farP = new Px(w, 112), mid = new Px(w, 112), near = new Px(w, 112), R = seeded(808);
  fade(sky, 0, 0, w, 112, ['#c98458', '#d9986a', '#e6ae7c', '#f0c492', '#f8d8ac', '#fce6c4']);
  // on Mars the sun looks small, and the sky around it glows blue
  for (let y = 0; y < 90; y++) for (let x = 100; x < 230; x++) { const d = Math.hypot(x - 165, (y - 36) * 1.1) + ((x + y) & 1 ? 2 : -2); if (d < 44) sky.dot(x, y, d < 9 ? '#f4fbff' : d < 14 ? '#d0eaff' : d < 22 ? '#b8d8f0' : d < 32 ? '#ccd4d8' : '#e0ccb8'); } sky.ball(165, 36, 5.5, 5.5, '#ffffff', 1);
  for (const [x, W, h, e] of [[24, 34, 24], [96, 26, 16], [226, 28, 26, 1], [296, 40, 20], [344, 24, 30]]) marsMesa(farP, x, 86, W, h, '#dd9a72', '#c07a62', R, e); farP.rect(0, 84, w, 30, '#c9805e');
  for (const [x, W, h] of [[-4, 46, 42], [64, 24, 18], [330, 44, 46], [276, 20, 16]]) marsMesa(mid, x, 98, W, h, '#c8663e', '#98443a', R);
  for (let x = 0; x < w; x++) { const y = 88 + Math.sin(x / 41) * 4 + Math.sin(x / 17 + 1) * 1.6; mid.rect(x, y, 1, 112 - y, '#b85a3c').rect(x, y, 1, 1, '#eda070'); if ((x + (y | 0)) % 3 === 0) mid.dot(x, y + 2, '#d87a50'); } marsHut(mid, 172, 91, 14); marsHut(mid, 150, 92, 8); marsHut(mid, 196, 92, 9); mid.rect(205, 74, 1, 18, '#f0d4b0').ball(205, 73, 3, 2, '#fff0d8');
  for (let x = 0; x < w; x++) { const y = 98 + Math.sin(x / 29 + 2) * 3 + Math.sin(x / 11) * 1; near.rect(x, y, 1, 112 - y, '#94402f').rect(x, y, 1, 1, '#e08050').rect(x, y + 1, 1, 1, '#b8553a'); for (let j = 4; j < 12; j += 4) if (Math.sin(x / 9 + j) > -.3) near.dot(x, y + j + Math.sin(x / 14) * 1.5, '#b0523a'); }
  for (const [x, y, r] of [[40, 101, 5], [47, 103, 3], [130, 102, 4], [212, 100, 6], [222, 103, 3], [310, 102, 5]]) near.ball(x, y, r, r * .7, '#a84a38', .1);
  return { ma_sky: sky.c, ma_far: farP.c, ma_mid: mid.c, ma_near: near.c, ma_bus: marsBus(), ma_buggy: marsBuggy('#f4e6cc', '#ef7a3c'), ma_buggy2: marsBuggy('#8fc0b8', '#ffd05a') };
}
// Tiny cat heads that show through rover windows
const marsHead = (p, x, y, c) => { p.poly([[x - 4, y - 2], [x - 3, y - 7], [x, y - 3]], c); p.poly([[x + 4, y - 2], [x + 3, y - 7], [x, y - 3]], c); p.ball(x, y, 4, 3.4, c, .3); p.dot(x - 2, y - 1, '#2a1a30').dot(x + 1, y - 1, '#2a1a30'); };
function marsBuggy(body, trim) { const p = new Px(48, 34); p.flat(26, 14, 15, 12, '#fff4e4'); p.flat(26, 14, 13.4, 10.4, '#b8dce0'); marsHead(p, 24, 15, '#f0a050'); p.rect(4, 17, 40, 8, body).rect(4, 17, 40, 1, '#ffffff').rect(4, 21, 40, 2, trim); p.rect(6, 6, 1, 12, '#8a5a50').ball(6, 5, 2, 2, trim, .4); p.rect(42, 18, 3, 3, '#fff0a0'); return p.outline().c; }
function marsBus() {
  const p = new Px(116, 44); p.rect(6, 6, 100, 27, '#f0783c').rect(8, 4, 96, 3, '#ffb070').rect(6, 27, 100, 6, '#c8502f').rect(6, 24, 100, 3, '#fff0d4').rect(2, 12, 5, 17, '#d9603a'); p.rect(12, 9, 88, 14, '#7a3a34').rect(13, 10, 86, 12, '#ffe4a8');
  ['#8f97b5', '#f5dfb8', '#4b4561', '#f0a050', '#f4f0f6'].forEach((c, i) => marsHead(p, 22 + i * 17, 18, c)); for (let i = 1; i < 5; i++) p.rect(12 + i * 17.4, 9, 2, 14, '#c8502f'); p.rect(20, 0, 30, 4, '#e8d0a8').rect(54, 1, 16, 3, '#6fae8a').rect(1, 25, 3, 4, '#fff4b0').rect(86, 0, 1, 5, '#fff0d4'); return p.outline().c;
}
// Wheels turn, and dust puffs up behind
function marsDrive(g, p, img, x, y, dir, t, s, wheels, dust) {
  x = Math.round(x); y = Math.round(y); const w = img.width * s, h = img.height * s, b = Math.round(Math.sin(t * 5) * .6);
  for (let i = 0; i < 7; i++) { const a = (t * .9 + i / 7) % 1; g.globalAlpha = (1 - a) * .55; p.flat(x - dir * (w * .5 + a * w * .55), y - a * 9 * s - 1, (2 + a * 6) * s, (1.5 + a * 4) * s, dust); } g.globalAlpha = 1;
  g.save(); g.translate(x, y - h - 2 * s + b); if (dir < 0) g.scale(-1, 1); g.drawImage(img, Math.round(-w / 2), 0, Math.round(w), Math.round(h)); g.restore();
  for (const k of wheels) { const X = x + k * s * dir, r = 5.4 * s; p.flat(X, y - r, r, r, '#4a2a34'); p.flat(X, y - r, r * .5, r * .5, '#e8c8a0'); if (s > .5) { const a = t * 4 * dir; p.rect(X + Math.cos(a) * r * .75 - 1, y - r + Math.sin(a) * r * .75 - 1, 2, 2, '#8a5a50'); } }
}
function drawMars(g, p, t, bus) {
  g.save(); g.beginPath(); g.rect(110, 2, 300, 114); g.clip(); const X = 86; g.drawImage(art.ma_sky, X + far(0), 0);
  // the two moons: one is lumpy and hurries by, one is tiny and slow
  const mx = 170 + (t * 1.6 + 130) % 260 + far(.02), my = 26 - Math.sin((mx - 170) / 260 * Math.PI) * 6; p.ball(mx, my, 6.5, 5.4, '#f0dcc8', .3); p.flat(mx - 2, my - 1, 1.6, 1.3, '#c0a090'); p.flat(mx + 3, my + 1, 1.2, 1, '#c0a090'); p.ball(272 + far(.02) - (t * .3) % 60, 17, 2.8, 2.8, '#fff4e8', .5);
  for (let i = 0; i < 3; i++) { g.globalAlpha = .4; p.flat(110 + (i * 120 + t * 3) % 340 + far(.05), 44 + i * 9, 40, 1.6, '#fff0dc'); } g.globalAlpha = 1;
  g.drawImage(art.ma_far, X + far(.1), 0);
  // a friendly little dust twirl, and a rover very far away
  const dx = 380 - (t * 5) % 300 + far(.14); for (let i = 0; i < 24; i++) { g.globalAlpha = .5; p.rect(dx + Math.sin(t * 5 + i * .7) * (1 + i * .16) - i * .14, 88 - i, 2 + i * .22, 1, i % 3 ? '#e8a880' : '#f8d0a8'); } g.globalAlpha = 1;
  marsDrive(g, p, art.ma_buggy2, 90 + (t * 5 + 210) % 340 + far(.14), 90, 1, t, .28, [-14, 0, 14], '#e8b088');
  g.drawImage(art.ma_mid, X + far(.22), 0); for (let i = 0; i < 3; i++) p.dot(258 + [-24, 0, 24][i] + far(.22), 87, Math.sin(t * 2 + i) > 0 ? '#fff4b0' : '#ffb85a'); p.dot(291 + far(.22), 70, Math.sin(t * 4) > 0 ? '#ff5a4a' : '#8a3a34');
  marsDrive(g, p, art.ma_buggy, 450 - (t * 11 + 130) % 400 + far(.28), 100, -1, t, .55, [-14, 0, 14], '#e09468');
  // the rover bus rolls up to the airlock in rush hour
  if (bus > 0) { const x = 480 - bus * 245 + far(.34); glow(g, x - 60, 92, 26, '#ffe8a0', .6); marsDrive(g, p, art.ma_bus, x, 101, -1, t, .8, [-42, -28, 0, 28, 42], '#d98a60'); }
  g.drawImage(art.ma_near, X + far(.36), 0);
  marsDrive(g, p, art.ma_buggy2, 60 + (t * 19 + 70) % 620 + far(.42), 114, 1, t, 1, [-15, 0, 15], '#d07a50');
  // dust drifts by: slow and far, then quick and close
  for (let i = 0; i < 40; i++) { const k = i % 4; g.globalAlpha = .35 + k * .14; p.rect(110 + (i * 53 + t * (9 + k * 9)) % 310 + far(k * .13), 14 + (i * 37) % 98 + Math.sin(t * .8 + i) * 3, 1 + k, 1, k > 1 ? '#fff0d8' : '#d98a60'); } g.globalAlpha = 1; g.restore();
}

/* ───────── The room ───────── */
const MARS_DOME = { x: 284, y: 112, rx: 116, ry: 103 };
function marsPlant(p, x, y, s, c, dots) { const R = seeded(x * 7 + y); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .34; for (let j = 0; j < s; j++) p.dot(x + Math.cos(a) * j, y + Math.sin(a) * j + j * j * .02 * Math.abs(i - 3), ramp(c)[1]); leafShape(p, x + Math.cos(a) * s * .5, y + Math.sin(a) * s * .5, Math.cos(a) * s * .07, Math.sin(a) * s * .07 + .1, i % 2 ? c : mix(c, '#d8f08a', .3)); } if (dots) for (let i = 0; i < 4; i++) p.ball(x - s * .6 + R() * s * 1.2, y - 2 - R() * s * .8, 2, 2.2, dots, .4); }
function paintMarsRoom() {
  const W = 600, p = new Px(W, 270), R = seeded(1976), wall = 114, D = MARS_DOME;
  // red rock walls, in wavy layers like a real canyon
  const cols = ['#a9553c', '#964738', '#b96444', '#8c4038', '#c4704a', '#9f4d3a']; let y0 = -4, n = 0;
  while (y0 < wall) { const h = 7 + R() * 9, c = ramp(cols[n % 6]), o = R() * 9; for (let x = 0; x < W; x++) { const y = y0 + Math.sin(x / 37 + o) * 3 + Math.sin(x / 13 + o * 2) * 1.2, b = Math.min(wall, y + h + 8); if (y >= wall) continue; p.rect(x, y, 1, b - y, c[2]).rect(x, y, 1, 1, c[3]); if (R() > .9) p.rect(x, y + 3 + R() * 6, 3, 1, c[R() > .5 ? 1 : 3]); if ((x + n * 31) % 83 < 1) p.rect(x, y, 1, h, c[1]).rect(x + 1, y + 1, 1, h - 1, c[3]); } y0 += h; n++; }
  for (let i = 0; i < 26; i++) { const x = R() * W, y = 6 + R() * 100; p.poly([[x, y - 2], [x + 2, y], [x, y + 3], [x - 2, y]], ['#ffc07a', '#ff8f6a', '#ffe0a8'][i % 3]); p.dot(x, y - 1, '#ffffff'); }
  // sandstone floor with red dust blown into the corners
  for (let y = wall, r = 0; y < 270; y += 19, r++) for (let x = -(r % 2) * 24; x < W;) { const w = 40 + Math.floor(R() * 18), q = ramp(mix('#dcb288', R() > .5 ? '#cc9c76' : '#e8c49a', Math.round(R() * 6) / 10)); p.rect(x, y, w, 19, '#a87458').rect(x, y, w - 1, 18, q[2]).rect(x + 1, y, w - 3, 1, q[3]).rect(x, y + 17, w - 1, 1, mix(q[2], '#8a5a50', .35)); for (let i = 0; i < 5; i++) p.rect(x + R() * w * .9, y + 3 + R() * 12, 2 + R() * 6, 1, mix(q[2], R() > .5 ? '#ffe0b8' : '#8a4a48', .25)); x += w; }
  for (let i = 0; i < 520; i++) { const a = R(), side = R() > .5, x = side ? a * a * 90 : W - a * a * 90, y = 130 + R() * 140; p.g.globalAlpha = .35; p.rect(x, y, 3 + R() * 6, 1, '#b84a30'); } p.g.globalAlpha = 1;
  p.rect(0, wall - 4, W, 6, '#6b2f34').rect(0, wall - 4, W, 1, '#d88a5a');
  // a mossy green rug shaped like a landing pad with leaves around it
  for (const [a, b, c] of [[128, 46, '#2f5a48'], [125, 44, '#f0dcb0'], [121, 42, '#4f8f62'], [98, 33, '#f0dcb0'], [96, 32, '#3f7a58'], [44, 15, '#f0dcb0'], [42, 14, '#5fa06a']]) p.flat(286, 212, a, b, c); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; leafShape(p, 286 + Math.cos(a) * 108, 212 + Math.sin(a) * 37, -Math.sin(a) * .8, Math.cos(a) * .3, i % 2 ? '#a8d86a' : '#ffb05a'); }
  for (let i = 0; i < 900; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.g.globalAlpha = .12; p.rect(286 + Math.cos(a) * 124 * d, 212 + Math.sin(a) * 43 * d, 3, 1, R() > .5 ? '#fff0c0' : '#1c2a26'); } p.g.globalAlpha = 1;
  // dusty paw prints come in from the airlock
  for (let i = 0; i < 9; i++) { const x = 140 + i * 5 - (i % 2) * 9, y = 124 + i * 9; p.g.globalAlpha = .6 - i * .05; p.flat(x, y, 3, 2.2, '#a8432e'); for (const k of [-3, 0, 3]) p.rect(x + k - .5, y - 4 + Math.abs(k) * .3, 2, 1, '#a8432e'); } p.g.globalAlpha = 1;
  // the big dome: a ring of glass triangles around one wide view
  const arc = (k, a) => [D.x + Math.cos(a) * D.rx * k, D.y + Math.sin(a) * D.ry * k], half = (k, c) => { for (let y = D.y - D.ry * k; y < D.y; y++) { const w = Math.sqrt(Math.max(0, 1 - ((D.y - y) / (D.ry * k)) ** 2)) * D.rx * k; p.rect(D.x - w, y, w * 2, 1, c); } };
  const bar = ([x0, y0], [x1, y1]) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; p.rect(x - 1, y - 1, 3, 3, '#c89068'); } for (let i = 0; i <= n; i++) p.rect(x0 + (x1 - x0) * i / n - 1, y0 + (y1 - y0) * i / n - 1, 2, 2, '#fff0d8'); };
  half(1.075, '#5a2a34'); half(1.055, '#e8c8a0'); half(1.03, '#fff4e0'); half(1.005, '#b07858'); hole(p, () => half(.985, '#000')); const outer = [], inner = []; for (let i = 0; i <= 8; i++) outer.push(arc(.985, -Math.PI + i / 8 * Math.PI)); for (let i = 0; i < 8; i++) inner.push(arc(.78, -Math.PI + (i + .5) / 8 * Math.PI));
  for (let i = 0; i < 8; i++) { p.g.globalAlpha = i % 2 ? .1 : .2; p.poly([outer[i], outer[i + 1], inner[i]], '#fff8e8'); p.g.globalAlpha = 1; } inner.forEach((q, i) => { bar(outer[i], q); bar(q, outer[i + 1]); if (i) bar(inner[i - 1], q); }); [...inner, ...outer.slice(1, 8)].forEach(([x, y]) => p.ball(x, y, 3, 3, '#f0883c', .4));
  p.g.globalAlpha = .16; p.poly([[232, 44], [244, 38], [212, 100], [198, 100]], '#ffffff'); p.poly([[250, 36], [254, 34], [222, 100], [217, 100]], '#ffffff'); p.g.globalAlpha = 1;
  // a stone window seat with potted plants
  p.rect(160, 107, 250, 8, '#d9a070').rect(160, 107, 250, 2, '#ffdcae').rect(160, 113, 250, 2, '#7a3f38'); for (const [x, c, d] of [[190, '#6fb84a', '#ff6a7a'], [218, '#4f9a5a'], [336, '#5fae52', '#ffd05a']]) { marsPlant(p, x, 101, 11, c, d); p.rect(x - 6, 99, 12, 8, '#e8dcc8').rect(x - 6, 99, 12, 1, '#ffffff').rect(x - 6, 103, 12, 2, '#ef7a3c'); }
  // the airlock door, with a clear tunnel outside
  p.rect(108, 14, 52, 101, '#5a2a34'); p.rect(110, 12, 48, 103, '#f4e4c8').rect(110, 12, 48, 2, '#ffffff').rect(155, 14, 3, 101, '#c89c78').rect(114, 30, 40, 85, '#7a3f38'); hole(p, () => p.rect(117, 33, 34, 82, '#000')); for (const [k, a] of [[0, .5], [5, .35], [9, .25]]) { p.g.globalAlpha = a; p.rect(117 + k, 33 + k, 34 - k * 2, 1, '#ffffff').rect(117 + k, 33 + k, 1, 82 - k, '#ffffff').rect(150 - k, 33 + k, 1, 82 - k, '#ffffff'); } p.g.globalAlpha = 1;
  for (const x of [116, 148]) { p.rect(x, 33, 4, 82, '#ef8a4a').rect(x, 33, 1, 82, '#ffc08a').rect(x + 3, 33, 1, 82, '#a8482f'); for (let y = 36; y < 112; y += 10) p.poly([[x + 1, y + 4], [x + 3, y + 2], [x + 3, y + 6], [x + 1, y + 8]], '#fff0d0'); } p.rect(116, 17, 36, 10, '#3f7a58').rect(116, 17, 36, 1, '#8fd08a'); p.g.drawImage(icon('ma_strawberry'), 119, 17, 9, 9); for (const x of [131, 139]) { p.flat(x, 23, 2.4, 1.8, '#fff4d0'); for (const k of [-2, 0, 2]) p.dot(x + k, 20, '#fff4d0'); } p.rect(110, 112, 48, 4, '#d9a070').rect(110, 112, 48, 1, '#ffe0b8');
  // the counter, with a shelf of cups and finds from outside
  counterBox(p, 0, 100, '#f0c890', '#3f8068', 20); for (let x = 9; x < 92; x += 20) { p.rect(x, 104, 10, 16, '#f0d4a8').rect(x, 104, 10, 1, '#fff4dc'); p.ball(x + 5, 112, 3, 3, ['#ef7a3c', '#ffc04a'][x / 20 & 1], .3); }
  p.rect(4, 50, 92, 4, '#d9a070').rect(4, 50, 92, 1, '#ffdcae').rect(4, 54, 92, 1, '#5a2a34'); for (const x of [12, 86]) p.rect(x, 54, 3, 6, '#7a3f38'); [['ma_dome', 18, 17], ['ma_rocket', 38, 20], ['ma_canyon', 56, 18]].forEach(([k, x, h], i) => drawCup(p.g, k, x, 50, h, .6, ['#ff8f7a', '#ffd05a', '#8fd8a0'][i], [], 0, .8));
  p.poly([[70, 50], [73, 38], [79, 32], [84, 40], [90, 50]], '#e8804a'); p.poly([[70, 50], [73, 38], [79, 32], [79, 50]], '#ffb87a'); p.rect(76, 38, 1, 6, '#fff4dc'); drawCup(p.g, 'ma_crater', 16, 88, 12, 0, '#ff8f7a', [], 0, .9); p.g.drawImage(icon('ma_rovercookie'), 34, 69, 20, 20); p.g.drawImage(icon('ma_marsmallow'), 62, 70, 19, 19);
  // the warm stone oven around the cauldron
  p.g.save(); p.g.beginPath(); p.g.rect(400, 0, 104, 119); p.g.clip(); p.flat(452, 80, 51, 73, '#6b2f34'); p.flat(452, 80, 49, 71, '#b05238'); p.flat(448, 77, 43, 66, '#c06242'); for (let i = 0; i < 90; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.rect(452 + Math.cos(a) * 44 * d, 78 + Math.sin(a) * 66 * d, 3 + R() * 3, 1, R() > .5 ? '#d88058' : '#98452f'); } p.g.restore(); for (let i = 0; i < 13; i++) { const a = -Math.PI + (i + .5) / 13 * Math.PI, x = 452 + Math.cos(a) * 40, y = 82 + Math.sin(a) * 47; p.ball(x, y, 7.5, 7, ['#e0966a', '#cf7f58', '#eab080'][i % 3], .1); } for (const x of [411, 493]) for (const y of [90, 102, 114]) p.ball(x, y, 7, 6, ['#cf7f58', '#e0966a'][(x + y) & 1], .1); p.flat(452, 84, 34, 40, '#6b2f30'); p.flat(452, 85, 31, 37, '#2a1420'); p.rect(421, 85, 62, 35, '#2a1420'); p.g.drawImage(icon('ma_rockcandy'), 441, 20, 22, 22);
  p.rect(400, 118, 104, 6, '#e0a878').rect(400, 118, 104, 1, '#ffe4c0').rect(400, 123, 104, 1, '#5a2a34');
  // the greenhouse corner: green glass, jars on the shelves and vines everywhere
  p.rect(506, 4, 94, 112, '#2f5a44').rect(508, 6, 92, 110, '#4f8a68'); for (let y = 6; y < 114; y++) for (let x = 508; x < 600; x++) if ((x + y * 2) % 46 < 9) p.dot(x, y, '#5f9c78'); for (const y of [42, 75, 108]) { p.rect(510, y - 31, 90, 32, '#28503e'); for (let i = 0; i < 12; i++) { const x = 510 + R() * 86, s = 5 + R() * 8; leafShape(p, x, y, (R() - .5) * .7, -s * .22, R() > .5 ? '#3f7a4a' : '#4f8f52'); } p.rect(508, y, 92, 5, '#f0dcc0').rect(508, y, 92, 1, '#ffffff').rect(508, y + 4, 92, 1, '#a87858'); for (let x = 512; x < 600; x += 5) if (R() > .35) p.ball(x, y + 5, 2.4, 1.8 + R() * 2, R() > .5 ? '#6fbf52' : '#8fd86a', .2); }
  p.rect(504, 2, 5, 114, '#f4e4c8').rect(504, 2, 1, 114, '#ffffff').rect(508, 2, 1, 114, '#b88a68').rect(504, 1, 96, 5, '#f4e4c8').rect(504, 5, 96, 1, '#b88a68').rect(512, 6, 84, 2, '#ffe0f0'); for (const [x, l] of [[509, 60], [598, 86], [549, 20], [500, 34]]) for (let i = 0; i < l; i++) { const X = x + Math.sin(i / 5) * 2; p.dot(X, 7 + i, '#3f7a3c'); if (i % 5 === 2) p.ball(X + (i % 10 > 5 ? 2 : -2), 7 + i, 2.4, 1.9, '#7acb58', .2); if (i % 17 === 13) p.ball(X, 9 + i, 2.6, 2.6, '#ff6a4a', .4); }
  // leafy bits hang from the roof
  for (const x of [170, 398, 104]) for (let k = 0; k < 4; k++) { const l = 9 + R() * 17; for (let i = 0; i < l; i++) { const X = x - 5 + k * 3 + Math.sin(i / 4 + k) * 1.6; p.dot(X, i, '#3f7a3c'); if (i % 4 === 2) p.ball(X + (i % 8 > 4 ? 2 : -2), i, 2, 1.6, '#7acb58', .2); } }
  // a box of found rocks on the left, and a raised garden bed on the right
  p.ball(12, 246, 9, 8, '#c8603c', .1); p.ball(25, 243, 8, 8, '#e8a070', .1); p.ball(38, 247, 8, 7, '#a8485a', .1); p.poly([[24, 246], [27, 232], [32, 238], [33, 247]], '#ffc07a'); p.poly([[24, 246], [27, 232], [28, 247]], '#fff0d0'); p.rect(0, 248, 50, 21, '#e8dcc8').rect(0, 248, 50, 2, '#ffffff').rect(0, 266, 50, 3, '#a88468').rect(4, 253, 42, 3, '#ef7a3c').rect(16, 258, 18, 7, '#7a3f38'); p.flat(25, 263, 2.6, 1.8, '#fff0d0'); for (const k of [-3, 0, 3]) p.rect(25 + k - .5, 259 + Math.abs(k) * .3, 1, 1, '#fff0d0');
  for (const [x, s, c, d] of [[552, 15, '#5fae4a', '#ff4f62'], [572, 20, '#4f9a4a', '#ff4f62'], [591, 16, '#7ac85a', '#ffb04a']]) marsPlant(p, x, 248, s, c, d); p.rect(538, 247, 62, 22, '#c8784f').rect(538, 247, 62, 2, '#f4b888').rect(538, 266, 62, 3, '#7a3f38').rect(541, 248, 59, 3, '#5a3034'); for (let x = 543; x < 600; x += 14) p.rect(x, 253, 1, 13, '#a85a40');
  here.jars.filter(j => !j.at).forEach(j => paintJar(p, j, '#ffb45a')); return p.c;
}
// An old rover, too tired to explore, now has a cozy job as a jar shelf
function paintOldRover() {
  const p = new Px(136, 72); for (const x of [16, 38, 76, 98]) { p.ball(x, 60, 9, 9, '#5a3a44', .1); p.flat(x, 60, 5, 5, '#e8c8a0'); p.flat(x, 60, 2, 2, '#8a5a50'); for (let i = 0; i < 6; i++) p.dot(x + Math.cos(i + .3) * 7, 60 + Math.sin(i + .3) * 7, '#8a6470'); }
  p.rect(6, 42, 104, 14, '#f4e6cc').rect(6, 42, 104, 1, '#ffffff').rect(6, 53, 104, 3, '#c89c78').rect(10, 47, 60, 3, '#ef7a3c'); p.g.drawImage(icon('heart'), 80, 42, 13, 13); for (let i = 0; i < 9; i++) p.ball(10 + i * 11.6, 43 + i % 2 * 2, 3, 2.4, i % 3 ? '#6fbf52' : '#ff8f9a', .3); p.rect(2, 36, 112, 6, '#d9a070').rect(2, 36, 112, 1, '#ffe4c0').rect(2, 41, 112, 1, '#8a4a3a');
  p.rect(116, 22, 4, 28, '#e8d0a8').rect(108, 48, 12, 4, '#e8d0a8').rect(119, 22, 1, 28, '#b08a68'); p.poly([[108, 9], [112, 1], [117, 9]], '#ef7a3c'); p.poly([[119, 9], [124, 1], [128, 9]], '#ef7a3c'); p.rect(106, 8, 24, 15, '#f4e6cc').rect(106, 8, 24, 1, '#ffffff').rect(128, 9, 2, 14, '#c89c78'); for (const x of [112, 123]) { p.flat(x, 15, 4, 4, '#4a3a4c'); p.flat(x, 15, 2.6, 2.6, '#6fd0e0'); p.dot(x - 1, 13, '#ffffff'); } p.rect(116, 19, 3, 1, '#d9583c');
  here.jars.filter(j => j.at).forEach((j, i) => paintJar(p, { k: j.k, x: 22 + i * 36, y: 37 }, '#ffb45a')); return p.outline().c;
}
function paintCrateTable() {              // a packing crate with a cloth on it
  const p = new Px(56, 40); p.rect(9, 22, 38, 16, '#d98a58').rect(9, 22, 38, 1, '#ffc89a').rect(9, 36, 38, 2, '#8a4434').rect(42, 22, 5, 14, '#b8683f'); for (const x of [9, 42]) p.rect(x, 22, 5, 5, '#f4e6cc').rect(x, 33, 5, 5, '#f4e6cc'); p.flat(28, 32, 4, 3, '#fff0d0'); for (const k of [-4, 0, 4]) p.rect(27 + k, 26 + Math.abs(k) * .3, 2, 2, '#fff0d0');
  p.flat(28, 22, 26, 6.4, '#8a4434'); p.flat(28, 20, 26, 6.2, '#fff0d8'); p.flat(28, 19.6, 23, 5, '#5fa06a'); p.flat(28, 19.6, 20, 4, '#fff4e0'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; p.dot(28 + Math.cos(a) * 21.5, 19.6 + Math.sin(a) * 4.6, '#ffd05a'); } p.rect(39, 14, 8, 6, '#ef7a3c').rect(39, 14, 8, 1, '#ffc08a'); return p.outline().c;
}
function paintMarsCauldron() {            // copper, with a riveted band
  const p = new Px(56, 56); p.g.drawImage(paintCauldron('#b8583a'), 0, 0); p.atop(() => { p.g.globalAlpha = .5; p.flat(28, 17, 23, 6.5, '#d98a5a'); p.g.globalAlpha = 1; p.flat(28, 17, 20, 4.6, '#241a34'); for (let i = -20; i <= 20; i++) p.rect(28 + i, 43 - i * i * .012, 1, 2, '#ffc88a'); for (let i = -18; i <= 18; i += 6) p.dot(28 + i, 43 - i * i * .012, '#7a3a34'); }); return p.c;
}
function paintMarsFront() {               // big leaves close to the camera
  const p = new Px(680, 270); for (const [x, d, c] of [[-4, 1, '#1f3f34'], [16, 1, '#28503c'], [684, -1, '#1f3f34'], [664, -1, '#28503c'], [640, -1, '#1f3f34']]) for (let k = 0; k < 3; k++) for (let i = 0; i < 26 - k * 4; i++) { const w = Math.sin(i / (26 - k * 4) * Math.PI) * 4.5; p.flat(x + d * i * (.9 - k * .4), i * (.35 + k * .4) - 3, w + .8, w * .7 + .8, c); if (i % 4 === 0) p.dot(x + d * i * (.9 - k * .4), i * (.35 + k * .4) - 3, '#3f6f4c'); } return p.c;
}
function marsBar(g2, w, h, t) {
  const p = new Px(g2); ['#d9986a', '#e6ae7c', '#f0c492', '#f8d8ac', '#fce6c4'].forEach((c, i) => p.rect(0, i * 18, w, 19, c)); p.flat(52, 34, 20, 18, '#ccd8dc'); p.flat(52, 34, 11, 10, '#d0eaff'); p.flat(52, 34, 5, 5, '#ffffff'); p.ball(188, 24, 7, 6, '#f0dcc8', .3); p.ball(206, 42, 3, 3, '#fff4e8', .5);
  for (let x = 0; x < w; x++) { const a = 78 + Math.sin(x / 23) * 7, b = 95 + Math.sin(x / 31 + 2) * 5; p.rect(x, a, 1, 40, '#d08a64').rect(x, b, 1, 24, '#b85a3c').rect(x, b, 1, 1, '#eda070'); } for (let i = 0; i < 20; i++) p.rect((i * 61 + t * 14) % w, 12 + (i * 29) % 94, 2 + i % 3, 1, '#fff0d8'); for (const x of [8, 232]) marsPlant(p, x, 114, 24, '#5fae52', '#ff6a7a');
  p.rect(0, 112, w, 38, '#e8b07c').rect(0, 112, w, 3, '#ffe4c0').rect(0, 118, w, 2, '#a8472f'); for (let i = 10; i < w; i += 32) { p.flat(i + 6, 136, 4, 3, '#c87850'); for (const k of [-4, 0, 4]) p.rect(i + 5 + k, 129 + Math.abs(k) * .4, 2, 2, '#c87850'); } return p;
}

/* ───────── What cats wear on Mars. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
const marsDust = (p, x, y) => { for (const [a, b] of [[-7, 34], [-3, 36], [2, 35], [6, 33], [-5, 31], [5, 37]]) p.rect(x + a, y + b, 2, 1, '#c8502f'); };
Object.assign(WARDROBE, {
  // a rover driver's cap with ear flaps and big orange goggles
  ma_driver(p, x, y, fx, back) { p.ball(x, y + 1, 10, 6.6, '#8a5238', .2); for (const s of [-1, 1]) { p.ball(x + s * 13, y + 11, 3, 5.4, '#8a5238', .1); p.rect(x + s * 13 - 1, y + 15, 2, 2, '#ffd98a'); } p.rect(x - 13, y + 2, 26, 3, '#4a2a34'); if (!back) for (const s of [-1, 1]) { p.ball(x + fx + s * 5.4, y + 2, 5.6, 4.6, '#f4e6cc', .3); p.flat(x + fx + s * 5.4, y + 2, 4, 3.2, '#ff9a3c'); p.rect(x + fx + s * 5.4 - 2, y, 3, 1, '#fff0c0'); } marsDust(p, x, y); },
  // a garden hat with something growing on top, and a trowel in the pocket
  ma_garden(p, x, y, fx, back) { p.ball(x, y + 3, 17, 3.6, '#e8cc84', .2); p.ball(x, y - 1, 9, 6, '#f4dc98', .2); p.rect(x - 9, y + 1, 18, 2, '#4f9a52'); p.rect(x, y - 11, 1, 5, '#4f9a3c'); leafShape(p, x, y - 10, -.7, -.3, '#6fd05a'); leafShape(p, x + 1, y - 10, .7, -.4, '#8fe06a'); if (!back) { p.ball(x + fx + 9, y + 1, 2.4, 2.6, '#f0405a', .4); p.rect(x + fx * .5 - 1, y + 21, 2, 5, '#b8683f').rect(x + fx * .5 - 1, y + 19, 2, 2, '#dfe6ee'); } },
  // a hard hat with a lamp, and today's best rock
  ma_rocks(p, x, y, fx, back) { p.ball(x, y, 10.5, 6.6, '#ffb03a', .3); p.rect(x - 12, y + 3, 24, 2, '#e0862c').rect(x - 1, y - 6, 3, 8, '#ffe08a'); if (back) return p.rect(x - 6, y + 20, 12, 11, '#8a5a3c').rect(x - 6, y + 20, 12, 3, '#b07a50'); p.ball(x + fx, y + 1, 3.6, 3.4, '#f4e6cc'); p.flat(x + fx, y + 1, 2, 2, '#fffbc8'); const X = x + 10, Y = y + 31; p.poly([[X - 5, Y + 2], [X - 3, Y - 5], [X + 2, Y - 7], [X + 6, Y - 1], [X + 4, Y + 3]], '#b05ad0'); p.poly([[X - 5, Y + 2], [X - 3, Y - 5], [X + 2, Y - 7], [X, Y]], '#e8a8ff'); p.dot(X + 1, Y - 5, '#ffffff'); },
  // a clear bubble helmet, big enough for ears and whiskers
  ma_bubble(p, x, y, fx, back) { const cy = y + 6; for (let i = 0; i < 130; i++) { const a = i / 130 * TAU; if (Math.sin(a) > .86) continue; p.rect(x + Math.cos(a) * 20 - .5, cy + Math.sin(a) * 18.5, 1, 1, a > 3.4 && a < 5 ? '#ffffff' : '#a8dcec'); } p.rect(x - 14, y - 4, 2, 6, '#ffffff').rect(x - 12, y - 7, 2, 3, '#ffffff').rect(x + 14, y + 12, 2, 3, '#e8faff'); p.ball(x, y + 23, 11, 2.6, '#f4e6cc', .3); p.rect(x + 14, y - 15, 1, 5, '#c89c78').ball(x + 14, y - 16, 1.8, 1.8, '#ff5a4a', .4); marsDust(p, x, y); },
  // a desert scarf, with a fresh dusting of Mars
  ma_scarf(p, x, y, fx, back, c) { p.ball(x, y + 20, 10, 3.6, c, .3); p.poly(back ? [[x - 7, y + 20], [x + 7, y + 20], [x, y + 31]] : [[x + 2, y + 21], [x + 8, y + 21], [x + 7, y + 32], [x + 3, y + 31]], c[2]); p.rect(x - 8, y + 20, 15, 1, c[4]); marsDust(p, x, y); },
});
const MARS_CLOTHES = [
  () => ({ wear: { k: 'astro', c: any('#f0d8b4', '#e8905a'), d: any('#c8502f', '#5fa06a') }, hat: any('ma_bubble', 'ma_scarf'), hatColor: any('#5fa8a0', '#ffc04a') }),       // dusty explorers
  () => ({ wear: { k: 'flight', c: any('#b8683f', '#7a8a4a'), d: '#ffd05a' }, hat: 'ma_driver' }),
  () => ({ wear: { k: 'overalls', c: any('#5f9a52', '#4f8a7a'), d: any('#fff0d0', '#ffc8a0') }, hat: 'ma_garden' }),
  () => ({ wear: { k: 'vest', c: any('#d98a4a', '#a8584a'), d: '#fff0d8', sleeve: '#f0dcb4' }, hat: 'ma_rocks' }),
  () => ({ wear: { k: 'sweater', c: any('#c8503a', '#4f8f6a'), d: '#ffd9a0' }, hat: any('none', 'glasses', 'ma_scarf'), hatColor: '#ef8a3c' }),
];

/* ───────── Little green aliens who are definitely, absolutely cats ───────── */
const marsAntenna = (p, x, y, dx, h, c, tip) => { for (let i = 0; i < h; i++) p.rect(x + dx * i / h + Math.sin(i / 2) * .8, y - i, 2, 1, c); p.ball(x + dx + .5, y - h, 2.6, 2.6, tip, .6); };
// A stuffed tail, tied on with string and a bow. s = which side it hangs on
function marsTail(p, o, y, s, reach, c) {
  for (let i = 0; i < 12; i++) p.ball(o.x + s * (reach + Math.sin(i / 3.4) * 5), y + 4 - i * 1.5, 2.6, 2.4, i % 4 > 2 ? mix(c, '#4a2030', .5) : c, .2);
  for (let i = -reach; i <= reach; i++) p.dot(o.x + i, y + 2 + Math.sin(i / 3) * .7, '#fff4dc'); const b = o.x + s * (reach - 3); p.flat(b - 3, y + 1, 2.6, 1.8, '#fff4dc'); p.flat(b + 3, y + 1, 2.6, 1.8, '#fff4dc'); p.rect(b - 2, y + 3, 1, 4, '#fff4dc').rect(b + 1, y + 3, 1, 3, '#fff4dc');
}
const marsShut = (p, x, y, w) => p.rect(x - w, y, w * 2 + 1, 1, '#24402a').rect(x - w, y - 1, 1, 1, '#24402a').rect(x + w, y - 1, 1, 1, '#24402a');
// 1: long neck, giant dark eyes
const marsLanky = blender('ma_lanky', (p, o) => {
  const b = o.bob, c = '#a4dc4a', X = o.x + o.side; marsTail(p, o, 50 + b, o.side > 0 ? -1 : 1, 10, '#f0a050'); for (const s of [-1, 1]) { p.rect(o.x + s * 4 - 1, 54, 3, 8 + s * o.step, '#7fb83a'); p.ball(o.x + s * 5, 63 - Math.max(0, s * o.step), 4, 2.2, '#7fb83a'); } p.ball(o.x, 49 + b, 7, 7.6, '#ef7a3c', .2); p.rect(o.x - 6, 50 + b, 12, 2, '#fff0d0'); for (const s of [-1, 1]) for (let i = 0; i < 13; i++) p.rect(o.x + s * (7 + Math.sin(i / 4) * 3) - 1, 44 + b + i, 2, 1, c); p.rect(o.x - 2, 34 + b, 5, 9, c).rect(o.x - 2, 34 + b, 1, 9, '#d8f890').rect(o.x - 3, 41 + b, 7, 2, '#e8485a').rect(o.x, 43 + b, 2, 2, '#ffd05a');
  marsAntenna(p, o.x - 1, 14 + b, 1, 9, '#7fb83a', '#ff7ac0'); p.ball(o.x, 25 + b, 15, 10, c, .3); p.ball(o.x, 32 + b, 7, 4, c, .1);
  if (!o.back) { for (const s of [-1, 1]) if (o.blink || o.happy) marsShut(p, X + s * 7, 25 + b, 3); else { for (let i = -4; i <= 4; i++) p.flat(X + s * (7 + i * .5), 25 + b + i * .5, 2.6, 3.2 - Math.abs(i) * .4, '#241a38'); p.rect(X + s * 7 - 2, 22 + b, 2, 2, '#ffffff').dot(X + s * 7 + 1, 27 + b, '#8f7ad8'); } p.rect(X - 1, 29 + b, 3, 1, '#ff7a9a').rect(X - 4, 31 + b, 1, 1, '#24402a').rect(X - 3, 32 + b, 3, 1, '#24402a').rect(X, 31 + b, 1, 1, '#24402a').rect(X + 1, 32 + b, 3, 1, '#24402a').rect(X + 4, 31 + b, 1, 1, '#24402a'); penWhiskers(p, X, 31 + b, 9, '#24402a'); }
  clipEars(p, o.x, 18 + b, 13, '#b0603a');
}, ['Meow, fellow Mars cats!', 'I too enjoy... string.', 'Quack? No. Meow!'], 'glorp', .5);
// 2: round as a melon, one big eye, and the ears are clipped to the wrong place
const marsRound = blender('ma_round', (p, o) => {
  const b = o.bob, c = '#4fc48a', X = o.x + o.side; marsTail(p, o, 52 + b, o.side > 0 ? -1 : 1, 17, '#8f97b5'); for (const s of [-1, 1]) p.ball(o.x + s * 7, 62 - Math.max(0, s * o.step), 5, 3, '#3a9a70');
  for (const s of [-1, 1]) { const ax = o.x + s * 15, ay = 13 + b; for (let i = 0; i < 16; i++) p.rect(o.x + s * (6 + i * .58), 30 + b - i, 2, 1, '#3a9a70'); p.poly([[ax - 6, ay + 3], [ax + 6, ay + 3], [ax + s * 2, ay - 9]], '#5a4a78'); p.poly([[ax - 3, ay + 2], [ax + 3, ay + 2], [ax + s, ay - 5]], '#ff9cb8'); p.rect(ax - 3, ay + 3, 6, 2, '#ffd05a'); }
  p.ball(o.x, 45 + b, 18, 16.5, c, .3); for (const s of [-1, 1]) p.ball(o.x + s * 17, 49 + b + s * o.step, 3, 4.6, c, .1); for (const [x, y, r] of [[-12, 38, 2], [13, 41, 1.6], [-10, 55, 1.6]]) p.flat(o.x + x, y + b, r, r * .8, '#8fe8b0');
  if (!o.back) { if (o.blink || o.happy) marsShut(p, X, 42 + b, 6); else { p.flat(X, 41 + b, 8.4, 8, '#ffffff'); p.flat(X, 42 + b, 4.6, 4.8, '#ef7a3c'); p.flat(X, 42 + b, 2.4, 3.4, '#241a38'); p.rect(X - 3, 38 + b, 2, 2, '#ffffff'); } p.rect(X - 1, 51 + b, 3, 1, '#ff8fa8').rect(X - 5, 53 + b, 1, 1, '#1f4a38').rect(X - 4, 54 + b, 4, 1, '#1f4a38').rect(X, 53 + b, 1, 1, '#1f4a38').rect(X + 1, 54 + b, 4, 1, '#1f4a38').rect(X + 5, 53 + b, 1, 1, '#1f4a38'); penWhiskers(p, X, 52 + b, 9, '#1f4a38'); }
}, ['Moo! Wait. Meow!', 'My ears are so real.', 'Beep. I mean purr.'], 'boop', .5);
// 3: two of them, sharing one cat costume
const marsStack = blender('ma_stack', (p, o) => {
  const b = o.bob, c = '#7fdc6a', fur = '#f0a050', dark = '#b8643a', X = o.x + o.side; marsTail(p, o, 54, o.side > 0 ? -1 : 1, 13, fur); for (const s of [-1, 1]) p.ball(o.x + s * 5, 63 - Math.max(0, s * o.step), 4, 2.4, '#4fa84a');
  p.poly([[o.x - 7, 30 + b], [o.x + 7, 30 + b], [o.x + 13, 61], [o.x - 13, 61]], fur); p.poly([[o.x - 7, 30 + b], [o.x - 4, 30 + b], [o.x - 9, 61], [o.x - 13, 61]], '#ffc47a'); for (const y of [36, 43, 50, 57]) { const w = 8 + (y - 30) * .17; p.rect(o.x - w, y + b, 5, 2, dark).rect(o.x + w - 5, y + b, 5, 2, dark); } for (const s of [-1, 1]) { p.ball(o.x + s * 11, 40 + b + s * o.step, 3, 6, fur); p.ball(o.x + s * 12, 46 + b + s * o.step, 2.6, 2.4, c); }
  // the one at the bottom peeks out between the buttons
  if (!o.back) { p.flat(X, 50 + b, 7, 4.6, '#4a2430'); p.flat(X, 51 + b, 6, 3.6, '#6fc85a'); for (const s of [-1, 1]) if (o.happy) marsShut(p, X + s * 3, 50 + b, 1); else { p.flat(X + s * 3, 50 + b, 2, 2.2, '#ffffff'); p.rect(X + s * 3, 50 + b, 1, 2, '#241a38'); } p.rect(X, 35 + b, 2, 2, '#fff0d0').rect(X, 41 + b, 2, 2, '#fff0d0').rect(X, 57 + b, 2, 2, '#fff0d0'); } else for (let y = 32; y < 60; y += 4) p.rect(o.x - 1, y + b, 3, 1, '#fff0d0');
  for (const s of [-1, 1]) marsAntenna(p, o.x + s * 10, 16 + b, s * 6, 8, '#4fa84a', '#ffe04a'); p.ball(o.x, 23 + b, 13.4, 9.6, c, .3); p.flat(o.x - 5, 16 + b, 3, 1.2, '#d0ffb0');
  if (!o.back) { for (const s of [-1, 1]) if (o.blink || o.happy) marsShut(p, X + s * 5, 23 + b, 2); else { p.flat(X + s * 5, 22 + b, 3.6, 4, '#ffffff'); p.flat(X + s * 4.4, 22.5 + b, 1.8, 2.4, '#241a38'); } p.rect(X - 1, 27 + b, 3, 1, '#ff8fa8').rect(X - 4, 29 + b, 8, 1, '#24402a').rect(X - 5, 28 + b, 1, 1, '#24402a').rect(X + 4, 28 + b, 1, 1, '#24402a'); penWhiskers(p, X, 27 + b, 9, '#24402a'); } clipEars(p, o.x, 16 + b, 8, '#d9703a');
}, ['We are one cat.', 'Purr. Your turn!', 'Two tails? No, one!'], 'hum', .5);
// 4: heard that cats love boxes, so it never leaves this one
const marsBoxy = blender('ma_boxy', (p, o) => {
  const b = o.bob, c = '#8fd83c', X = o.x + o.side; for (const s of [-1, 1]) p.ball(o.x + s * 8, 63 - Math.max(0, s * o.step), 4, 2.2, '#6aae2c'); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) p.rect(o.x + s * (5 + i * .5), 25 + b - i, 2, 1, '#6aae2c'); } p.ball(o.x, 33 + b, 12, 11, c, .3);
  for (const s of [-1, 1]) { const ex = o.x + s * 10 + o.side * .4, ey = 13 + b; p.ball(ex, ey, 5, 5, c, .4); if (!o.back) { if (o.blink || o.happy) marsShut(p, ex, ey, 2); else { p.flat(ex, ey, 3.6, 3.8, '#ffffff'); p.flat(ex + s * -.4, ey + .5, 1.8, 2.2, '#241a38'); } } }
  if (!o.back) { p.rect(X - 1, 31 + b, 3, 1, '#ff7a9a').rect(X - 5, 34 + b, 10, 1, '#2f4a1f').rect(X - 6, 33 + b, 1, 1, '#2f4a1f').rect(X + 5, 33 + b, 1, 1, '#2f4a1f').rect(X + 1, 35 + b, 2, 2, '#ffffff'); penWhiskers(p, X, 32 + b, 8, '#2f4a1f'); } clipEars(p, o.x, 25 + b, 9, '#4a4058');
  p.rect(o.x - 17, 42 + b, 34, 20, '#d9a464').rect(o.x - 17, 42 + b, 34, 2, '#f4cc90').rect(o.x + 12, 44 + b, 5, 18, '#b88048').rect(o.x - 17, 60 + b, 34, 2, '#a06c3c').poly([[o.x - 17, 43 + b], [o.x - 22, 49 + b], [o.x - 12, 49 + b], [o.x - 9, 43 + b]], '#f0c080').poly([[o.x + 17, 43 + b], [o.x + 22, 49 + b], [o.x + 13, 49 + b], [o.x + 9, 43 + b]], '#c89054');
  if (!o.back) { const y = 53 + b; p.rect(o.x - 5, y - 3, 1, 4, '#4a2c34').rect(o.x + 4, y - 3, 1, 4, '#4a2c34').rect(o.x - 1, y + 1, 2, 1, '#4a2c34').rect(o.x - 3, y + 3, 6, 1, '#4a2c34'); for (const s of [-1, 1]) p.rect(o.x + s * 8 - 1, y, 3, 1, '#4a2c34').rect(o.x + s * 8 - 1, y + 2, 3, 1, '#4a2c34'); } marsTail(p, o, 54 + b, o.side > 0 ? -1 : 1, 17, '#5a5470');
}, ['If I fit, I zorp.', 'Cats love box. Yes?', 'Ribbit... er, mew!'], 'glorp', .5);

MORE_CAFES[8] = {
  name: 'Mars dome café', blurb: 'A glass garden on the red planet', W: 600, start: 340,
  jars: [['ma_cocoa', 528, 42], ['ma_strawberry', 568, 42], ['ma_ice', 528, 75], ['ma_milk', 568, 75], ['ma_butterscotch', 528, 108], ['ma_melon', 568, 108], ['ma_potato', 250, 157], ['ma_rhubarb', 286, 157], ['ma_rockcandy', 322, 157]].map(([k, x, y], i) => i < 6 ? { k, x, y } : { k, x, y, depth: 181, at: { x, y: 190, face: 'back' } }),
  tables: [[74, 212], [170, 252], [286, 262], [402, 252], [500, 214]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 452, station: 372, counter: { x: 54, l: 0, r: 100 }, homes: { taker: { x: 196, y: 150 }, gather: { x: 500, y: 146 }, mixer: { x: 400, y: 138 }, server: { x: 84, y: 146 }, finisher: { x: 22, y: 140 } },
  blocks: [[404, 114, 96, 14], [0, 114, 100, 15], [224, 167, 126, 14], [0, 242, 48, 28], [540, 242, 60, 28]], furniture: [{ y: 181, x: 228, top: 120, art: 'ma_rover' }], door: { x: 134, y: 125, back: true }, lanterns: [[58, 0], [182, 4], [386, 4], [482, 2]], windowLight: [[284, 60, 120], [134, 74, 50]],
  plants: [[550, 60, 70, '#7ad87a'], [570, 246, 40, '#7ad86a'], [286, 212, 80, '#7ab87a']],
  recipes: [
    { id: 'ma_dustypaws', name: 'Dusty Paws Cocoa', items: ['ma_cocoa', 'ma_milk', 'ma_butterscotch'], cup: 'ma_crater', top: 'ma_marsmallow', color: '#b8583a', from: 0 },
    { id: 'ma_domeberry', name: 'Dome Berry Cooler', items: ['ma_strawberry', 'ma_ice', 'ma_milk'], cup: 'ma_dome', top: 'ma_sprinkle', color: '#ff7f94', ice: 2, from: 2 },
    { id: 'ma_twomoon', name: 'Two Moon Float', items: ['ma_melon', 'ma_milk', 'ma_ice'], cup: 'ma_canyon', top: 'ma_moons', color: '#ffb866', from: 5 },
    { id: 'ma_canyoncuddle', name: 'Canyon Cuddle', items: ['ma_potato', 'ma_potato', 'ma_milk', 'ma_butterscotch', 'ma_cocoa'], cup: 'ma_crater', top: 'ma_marsmallow', color: '#e8823c', from: 9 },
    { id: 'ma_roverfuel', name: 'Rover Fuel', items: ['ma_rhubarb', 'ma_rhubarb', 'ma_strawberry', 'ma_ice', 'ma_butterscotch'], cup: 'ma_rocket', top: 'ma_rovercookie', color: '#f0405f', ice: 2, from: 13 },
    { id: 'ma_bluesunset', name: 'Blue Sunset', items: ['ma_rockcandy', 'ma_rockcandy', 'ma_melon', 'ma_melon', 'ma_ice', 'ma_strawberry', 'ma_milk'], cup: 'ma_canyon', top: 'ma_moons', color: '#6fb0f0', ice: 2, from: 18 },
    { id: 'ma_bigredpurr', name: 'Big Red Purr', items: ['ma_cocoa', 'ma_strawberry', 'ma_rhubarb', 'ma_potato', 'ma_rockcandy', 'ma_melon', 'ma_milk', 'ma_butterscotch', 'ma_ice'], cup: 'ma_dome', top: 'ma_rovercookie', color: '#e8482f', from: 23 },
  ],
  cups: ['ma_dome', 'ma_crater', 'ma_rocket', 'ma_canyon'], tops: ['ma_marsmallow', 'ma_sprinkle', 'ma_moons', 'ma_rovercookie'], guests: [cats(MARS_CLOTHES, 5, ['Purrr...', 'Mew! Red sand!', 'Dusty paws!', 'Two moons tonight!', 'I found a rock!']), marsLanky, marsRound, marsBoxy],   // marsStack (two aliens in one costume) is resting for now
  shop: ['ma_melon', 'ma_potato', 'ma_rhubarb', 'ma_rockcandy'],   // ingredients to buy, cheapest first
  crew: {   // the Mars helper team
    taker: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'flight', c: '#b8683f', d: '#ffd05a' }, hat: 'ma_driver', bob: 1 },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'overalls', c: '#5f9a52', d: '#fff0d0' }, hat: 'ma_garden' },
    mixer: { animal: 'cat', fur: 'grey', pattern: '', wear: { k: 'vest', c: '#d98a4a', d: '#fff0d8', sleeve: '#f0dcb4' }, hat: 'ma_rocks', eyes: '#9be86a' },
    server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'astro', c: '#f0d8b4', d: '#c8502f' }, hat: 'ma_bubble', eyes: '#9be86a' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'flight', c: '#8a5a9a', d: '#ffb45a' }, hat: 'ma_scarf', hatColor: '#5fa8b0', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: paintMarsRoom(), table: paintCrateTable(), cauldron: paintMarsCauldron(), ma_rover: paintOldRover(), front: paintMarsFront(), ...paintMarsLand() }), view: drawMars, bar: marsBar, fire: 'plate', plate: '#ff9a3c', brew: '#ff8f5a',
  // the airlock light, a drip of water for the plants, and glowing stones in the oven
  live(g, p, t, bus) { p.ball(155, 24, 2.4, 2.4, bus > 0 && Math.sin(t * 8) > 0 ? '#ffe04a' : '#7fe08a', .5); for (let i = 0; i < 3; i++) { const a = (t * .5 + i * .37) % 1; g.globalAlpha = 1 - a; p.rect([516, 547, 590][i], 8 + a * 24, 1, 3, '#c8f4ff'); } g.globalAlpha = 1; for (let i = 0; i < 9; i++) p.ball(428 + i * 6, 117 + i % 2, 3.4, 2.6, Math.sin(t * 1.7 + i * 2) > .1 ? '#ff9a4a' : '#d9583c', .3); },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 2.2 + x) > 0; p.rect(x - 4, y - 1, 1, 1, '#4f9a4a'); leafShape(p, x - 2, y, -.3, -.6, '#7acb58'); p.ball(x + 1, y - 4, 2.6, 2.6, f ? '#fff0b0' : '#ffe08a', .6); },     // a sprout with a glowing flower
  drawLamp(p, x, y, s) { p.rect(x, 0, 1, y + 3, '#5a2a34'); p.poly([[x + s - 4, y + 3], [x + s + 4, y + 3], [x + s + 9, y + 11], [x + s - 9, y + 11]], '#ef7a3c'); p.rect(x + s - 4, y + 3, 4, 1, '#ffc08a').rect(x + s - 9, y + 11, 18, 1, '#a8452f'); p.ball(x + s, y + 13, 4.4, 3.6, '#fff0b8', 1); },
  // golden dust floats in the light, and two butterflies visit the greenhouse
  air(g, p, t) { for (let i = 0; i < 16; i++) { g.globalAlpha = .25 + .3 * Math.sin(t * .7 + i * 2) ** 2; p.rect(20 + (i * 71 + t * (2 + i % 3)) % 560, 120 + (i * 43) % 130 + Math.sin(t * .5 + i) * 6, 1 + (i & 1), 1, '#ffe8c0'); } g.globalAlpha = 1; for (const [i, c] of [[0, '#ffd05a'], [1, '#8fd8f0']]) { const x = 548 + Math.sin(t * .37 + i * 3) * 40, y = 146 + Math.sin(t * .6 + i * 2) * 22, w = 1 + Math.abs(Math.round(Math.sin(t * 9 + i) * 2)); p.rect(x - w, y - 2, w, 3, c).rect(x + 1, y - 2, w, 3, c).rect(x - w + 1, y + 1, w - 1, 1, c).rect(x + 1, y + 1, w - 1, 1, c).rect(x, y - 2, 1, 4, '#4a2a34'); } },
  ambient: '#c6aab0', warm: .7, sky: '#ffd8a8', floor: '#b88468', fireLight: '#ff8a48', lampLight: '#ffb458', lampPool: '#d98a50', candleLight: '#ffe890', candlePool: '#c08850', lampGlow: .28, fly: null,
  rush: { come: 'Rush hour! A rover bus is here.', go: 'The rover bus is rolling home. Great work!', fx: 'horn' },
  // slow, wide chords with soft bells, a warm wind outside, water drips and faraway rover beeps
  sound: { chords: [[41, 53, 60, 64, 67], [36, 55, 60, 64, 71], [38, 53, 60, 65, 69], [34, 53, 58, 62, 69]], scale: [65, 67, 69, 72, 74, 76, 79, 81], step: .58, every: 10, pad: true, lead: ['triangle', 2.4, .036], busy: [.42, .1], wind: .045,
    nature(S, A, t, b) { if (b % 20 === 4) wave(S, A, t, 160, 520, 7, .09); if (b % 5 === 2 && Math.random() < .55) S.tone('nature', 1300 + Math.random() * 500, t, .09, .012, 'sine', 700); if (b % 40 === 27) for (const [f, d] of [[880, 0], [1175, .16], [988, .34]]) S.tone('nature', f, t + d, .12, .008, 'triangle'); } },
};
