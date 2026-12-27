'use strict';
/* Cat Potion Café: café 11, a Viking longhouse with a long fire, looking over a fjord. */

/* ───────── Ingredients, toppings and cups. Everything new here starts with vk_ ───────── */
Object.assign(ICONS, {
  vk_lingon(p) { for (let i = 0; i < 14; i++) p.rect(4 + i * .85, 3 + i * .45, 1, 1, '#6b4a34'); for (const [x, y, r] of [[5, 10, 3.2], [11, 9, 3], [15.5, 12, 3], [8, 15, 3.4], [13, 16.5, 3]]) { p.ball(x, y, r, r, '#e02a40', .3); p.dot(x - 1, y - 1, '#ffd0d0').dot(x + 1, y + 2, '#7a1830'); } leafShape(p, 8, 5, -.6, -.35, '#3f8a4a'); leafShape(p, 12, 6, .7, -.4, '#5aa858'); },
  vk_oats(p) { p.poly([[5, 11], [15, 11], [18, 15], [17, 19], [3, 19], [2, 15]], '#c9a26a'); p.ball(10, 15.5, 8, 4.2, '#d9b47c', .1); p.rect(5, 10, 10, 2, '#a07844'); p.ball(10, 9, 5.4, 2.6, '#f6e2ae', .4); for (const [x, y] of [[6, 8], [9, 7], [12, 8], [14, 9], [8, 9]]) p.rect(x, y, 2, 1, '#c89a50'); for (const [x, d] of [[13, .35], [15, .7]]) { for (let i = 0; i < 8; i++) p.dot(x + i * d, 8 - i, '#a8843c'); for (let i = 1; i < 4; i++) p.ball(x + i * 2 * d + 1.4, 8 - i * 2, 1.4, 1.7, '#f0cc70', .3); } p.rect(7, 14, 6, 3, '#fff0cc').rect(8, 15, 4, 1, '#b8844a'); },
  vk_apple(p) { p.ball(7.4, 12, 5.6, 6.2, '#e8483c', .3); p.ball(12.6, 12, 5.6, 6.2, '#d93a3a', .2); p.flat(6.5, 13, 2.2, 3, '#ffb050'); p.rect(5, 8, 2, 2, '#ffe4d0'); p.rect(10, 3, 1, 5, '#6b4230').rect(8, 7, 5, 1, '#8a2434'); leafShape(p, 11, 5, .7, -.3, '#6fbf52'); },
  vk_hazel(p) { for (const [x, y] of [[6, 12], [14, 12.5], [10, 7]]) { p.ball(x, y, 4, 4.6, '#c07a3e', .3); p.rect(x - 1, y - 1, 1, 5, '#8a4f2a').rect(x + 1, y, 1, 4, '#e0a566'); p.ball(x, y - 3.4, 4.2, 2, '#e8cc94', .1); p.dot(x, y + 4, '#7a4628'); } for (const [x, y, s] of [[3, 17, -1], [15, 17, 1]]) p.ball(x + s, y, 3, 1.8, '#7fae4c', .3); },
  vk_rosehip(p) { for (let i = 0; i < 13; i++) p.dot(4 + i, 5 - Math.sin(i / 4) * 2, '#6b4a34'); for (const [x, y] of [[5, 11], [15, 11], [10, 14]]) { p.rect(x, y - 7, 1, 4, '#5f8a42'); p.ball(x, y, 3.4, 4.6, '#f0502c', .35); p.rect(x - 2, y - 2, 1, 2, '#ffd8b0'); p.rect(x - 2, y + 4, 1, 3, '#5a4a2c').rect(x, y + 4, 1, 3, '#5a4a2c').rect(x + 2, y + 4, 1, 3, '#5a4a2c'); } leafShape(p, 9, 6, -.5, -.4, '#5fa04e'); leafShape(p, 12, 5, .7, -.2, '#7aba5c'); },
  vk_elder(p) { for (const [x, y] of [[4, 8], [8, 5], [12, 5], [16, 8], [10, 9]]) for (let i = 0; i < 8; i++) p.dot(10 + (x - 10) * i / 8, 18 + (y - 18) * i / 8, '#6f9a4a'); for (const [x, y] of [[3, 8], [6, 5], [10, 3], [14, 5], [17, 8], [7, 9], [13, 9], [10, 7]]) petals(p, x, y, 5, 1.7, 1.4, '#fffbe8', '#f4cc4a'); leafShape(p, 9, 18, -.8, -.4, '#4f9a4e'); leafShape(p, 11, 18, .8, -.4, '#6fb45a'); },
  vk_cloud(p) { leafShape(p, 5, 17, -.4, -.5, '#5f9a4c'); leafShape(p, 14, 17, .5, -.5, '#7ab85a'); for (const [x, y] of [[10, 5], [6, 8], [14, 8], [10, 9], [5.4, 12], [14.6, 12], [10, 13], [8, 16], [12, 16]]) p.ball(x, y, 2.9, 2.9, '#ffa830', .5); for (const [x, y] of [[9, 4], [5, 7], [13, 7], [9, 8], [9, 12]]) p.dot(x, y, '#fff4d0'); p.rect(9, 0, 1, 3, '#5a8a40'); for (const s of [-1, 1]) p.rect(9 + s * 3, 2, 3, 1, '#7ab85a'); },
  // a bun plaited like Viking hair
  vk_braid(p) { for (let i = 0; i < 6; i++) { const y = 3.6 + i * 2.6, w = 3 + Math.sin((i + .6) / 6 * Math.PI) * 2.6, s = i % 2 ? 1 : -1; p.ball(10 - s * 2.2, y, w, 2.6, '#c97a34', .1); p.ball(10 + s * 2, y + .6, w, 2.7, '#eaa850', .4); } for (const [x, y] of [[8, 4], [12, 7], [7, 10], [12, 12], [8, 15], [11, 17]]) p.rect(x, y, 2, 1, '#fff6e0'); },
  // a wafer sail on a cinnamon-stick mast
  vk_sail(p) { p.rect(9, 1, 2, 18, '#9a5a34').rect(9, 1, 1, 18, '#cf8a54'); for (let y = 0; y < 11; y++) { const b = Math.round(Math.sin(y / 10 * Math.PI) * 1.4); for (let x = 2 - b; x < 19 + b; x++) p.dot(x, 4 + y, Math.floor((x + 2) / 3) % 2 ? '#fff0d4' : '#e04a42'); p.dot(18 + b, 4 + y, '#a83040'); } p.rect(1, 3, 18, 1, '#7a4630').rect(1, 15, 18, 1, '#b88a5a'); },
  vk_heather(p) { for (const [x, d, c] of [[7, -.35, '#c86ad0'], [10, 0, '#e08ae0'], [13, .35, '#b45ac4']]) { for (let i = 0; i < 17; i++) p.dot(10 + (x - 10) * i / 9 + d * i * .3, 19 - i, '#5f8a4a'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) p.ball(10 + (x - 10) * (i * 1.7 + 6) / 9 + d * (i * 1.7 + 6) * .3 + s * 1.3, 13 - i * 1.8, 1.5, 1.4, c, i % 2 ? .6 : .1); } p.rect(8, 17, 5, 2, '#ffd98a'); },
});
Object.assign(MORE_NAMES, { milk: MORE_NAMES.milk || 'warm milk', vk_lingon: 'lingonberries', vk_oats: 'toasted oats', vk_apple: 'orchard apples', vk_hazel: 'hazelnuts', vk_rosehip: 'rosehips', vk_elder: 'elderflowers', vk_cloud: 'cloudberries', vk_braid: 'a braided honey bun', vk_sail: 'a wafer sail', vk_heather: 'heather', vk_stave: 'wooden stave cup', vk_funnel: 'sea-glass beaker', vk_boat: 'longboat bowl' });
Object.assign(CUP_SHAPE, {
  vk_stave: t => .36 - t * .07 + (t > .12 && t < .24 || t > .7 && t < .82 ? .035 : 0),      // wider where the hoops go around
  vk_funnel: t => t < .08 ? .2 : .11 + .27 * t ** .8,
  vk_boat: t => .2 + .28 * t ** .45 + (t > .86 ? .05 : 0),
});
Object.assign(CUP_LINE, { vk_stave: .76, vk_funnel: .8, vk_boat: .7 });
Object.assign(CUP_TINT, { vk_stave: ['#e8b878', '#b87a4a', '#7a4630'], vk_funnel: ['#d8fff0', '#8fd8c8', '#4f9f98'], vk_boat: ['#d99a62', '#a8623c', '#6b3a30'] });

/* ───────── Carving, weaving and longboats ───────── */
// Two carved ribbons that wind over and under each other
function vkKnot(p, x, y, len, wide, tall, a = '#e8b064', b = '#c98448', dark = '#4a2a30') {
  const m = wide / 2, at = (i, s) => m + s * Math.sin(i / wide * 2.1) * (m - 2);
  for (let i = 0; i < len; i++) for (const s of Math.floor(i * 2.1 / wide / Math.PI + .5) % 2 ? [1, -1] : [-1, 1]) {
    const v = Math.round(at(i, s)), c = s > 0 ? a : b;
    if (tall) p.rect(x + v - 1, y + i, 4, 1, dark).rect(x + v, y + i, 2, 1, c); else p.rect(x + i, y + v - 1, 1, 4, dark).rect(x + i, y + v, 1, 2, c);
  }
}
// A curled end, like the ones carved on old wooden ships
const vkCurl = (p, x, y, r, s, c) => { const q = ramp(c); for (let i = 0; i < 46; i++) { const k = i / 45, a = Math.PI / 2 + k * TAU * 1.3, R = r * (1 - k * .85), b = Math.max(.7, r * .2 * (1.1 - k * .4)); p.flat(x + s * Math.cos(a) * R, y + Math.sin(a) * R, b, b, q[k < .5 ? 3 : 2]); } };
// A longboat. L = half its length, crew = how many cats are on board
function vkShip(L, c, crew, flip) {
  const w = Math.round(L * 2 + 22), h = Math.round(L * 1.75), p = new Px(w, h + 4), q = ramp('#a8643c'), X = w / 2, Y = h - L * .22, thick = Math.max(2, L * .1);
  if (flip) { p.g.translate(w, 0); p.g.scale(-1, 1); }
  const rail = u => Y - L * .3 * Math.abs(u) ** 3;
  p.rect(X - 1, Y - L * 1.32, Math.max(1, L * .06), L * 1.36, '#6b4230');
  for (let j = 0; j < L * .78; j++) { const k = j / (L * .78), half = L * (.5 + Math.sin(k * Math.PI) * .08), y = Y - L * 1.24 + j; for (let x = -half; x < half; x++) p.dot(X + x + Math.sin(k * 3) * L * .05, y, mix(Math.floor((x + L * 2) / (L * .17)) % 2 ? '#fff0d4' : c, '#4a2a50', x > half * .55 ? .28 : k > .85 ? .16 : 0)); }
  p.rect(X - L * .56, Y - L * 1.28, L * 1.12, Math.max(1, L * .05), '#6b4230');
  for (let i = 0; i < crew; i++) { const x = X - L * .62 + i * L * 1.24 / Math.max(1, crew - 1), f = ['#f0a050', '#8f97b5', '#f4f0f6', '#6a5a70', '#f5dfb8'][i % 5], r = L * .1; p.ball(x, Y - r * .7, r, r, f, .3); for (const s of [-1, 1]) p.poly([[x + s * r * .1, Y - r * 1.4], [x + s * r, Y - r * 1.1], [x + s * r * .8, Y - r * 2.5]], f); if (r > 2.4) p.rect(x - r * .5, Y - r * .9, 1, 1, '#2a1a30').rect(x + r * .4, Y - r * .9, 1, 1, '#2a1a30'); }
  for (let i = -L; i <= L; i++) { const u = i / L, a = rail(u), b = Y + L * .22 * (1 - u ** 4); for (let y = a; y < b; y++) p.dot(X + i, y, q[Math.floor((y - a) / Math.max(1, L * .09)) % 2 ? 1 : 2]); p.rect(X + i, a, 1, Math.max(1, L * .04), '#f0c078'); }
  // the curly tail end, and a carved cat at the front
  for (const s of [-1, 1]) for (let i = 0; i < L * .42; i++) { const k = i / (L * .42); p.rect(X + s * (L + Math.sin(k * 2.2) * L * .13) - thick / 2, rail(1) - i, thick, 1, s > 0 ? '#c98448' : '#a8643c'); }
  const hx = X + L * 1.12, hy = rail(1) - L * .47, r = Math.max(2, L * .14); p.ball(hx, hy, r, r * .9, '#e0a050', .3); for (const s of [-.8, .5]) p.poly([[hx + s * r - r * .4, hy - r * .5], [hx + s * r + r * .5, hy - r * .5], [hx + s * r, hy - r * 1.7]], '#c98448'); p.rect(hx + r * .2, hy - r * .2, Math.max(1, r * .3), Math.max(1, r * .3), '#3a1f30');
  if (L > 20) vkCurl(p, X - L * 1.06, hy, r, 1, '#c98448'); else p.ball(X - L * 1.1, hy + 1, 1.6, 1.6, '#c98448');
  p.g.setTransform(1, 0, 0, 1, 0, 0); return p.outline(.55).c;
}

/* ───────── The view: a deep blue fjord with the northern lights ───────── */
const VK_SEA = 52;                       // where the water starts in the picture
function vkCliffs(p, pts, R, lit, shade, snow, low) {     // steep walls of rock with snowy tops and grassy feet
  let run = 0, streak = 0;
  for (let i = 0; i + 1 < pts.length; i++) for (let x = pts[i][0]; x < pts[i + 1][0]; x++) {
    const k = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]), up = pts[i + 1][1] < pts[i][1], y = Math.round(pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k + (R() - .5) * 2);
    if (run-- <= 0) { run = 1 + R() * 3; streak = R(); }
    const base = mix(up ? lit : shade, shade, Math.round(streak * 5) / 10), cap = Math.max(0, (34 - y) * .42 + streak * 5 - 1), foot = VK_SEA - 5 - streak * 6 - Math.max(0, 30 - y) * .1;
    p.rect(x, y, 1, VK_SEA + 1 - y, base); p.rect(x, y, 1, cap, up ? snow : mix(snow, shade, .4)); if (foot > y) p.rect(x, foot, 1, VK_SEA + 1 - foot, mix(low, shade, up ? .1 : .45));
    if (streak > .7) p.rect(x, y + cap + 3, 1, 5 + R() * 9, mix(base, '#fff0e0', .22));
  }
}
function vkPine(p, x, y, s, c) { p.rect(x, y - 2, 1, 3, '#4a3038'); for (let i = 0; i < 4; i++) { const w = s * (.16 + i * .08), Y = y - s + i * s * .24; p.poly([[x + .5, Y - 1], [x + w + 1, Y + s * .3], [x - w, Y + s * .3]], i % 2 ? c : mix(c, '#8fd0a0', .2)); } }
function paintFjord() {
  const w = 270, R = seeded(1111), sky = new Px(w, 90), back = new Px(w, 90), sea = new Px(w, 40), shore = new Px(w, 90);
  fade(sky, 0, 0, w, 60, ['#1d2a63', '#27407c', '#355f96', '#5c8fae', '#a4c0b8', '#ffd8a4']); for (let i = 0; i < 60; i++) sky.dot(R() * w, R() * 28, R() > .7 ? '#ffffff' : '#a8c4f0');
  vkCliffs(back, [[96, 40], [112, 28], [122, 33], [136, 20], [150, 30], [160, 26], [178, 42]], R, '#a8b4dc', '#7a86bc', '#f0ecf8', '#86a0b8');
  vkCliffs(back, [[0, 14], [14, 8], [30, 16], [48, 6], [62, 15], [76, 13], [90, 30], [100, 34], [112, 52]], R, '#7c84b0', '#4a5288', '#fdf4f4', '#4f8a78');
  vkCliffs(back, [[158, 52], [168, 34], [180, 27], [194, 9], [208, 17], [224, 5], [244, 14], [269, 10]], R, '#7c84b0', '#454c82', '#fdf4f4', '#4a8272');
  // the sea, with the mountains upside down in it
  fade(sea, 0, 0, w, 40, ['#8fb4b4', '#5a94a8', '#3f7a98', '#2f6088', '#274a78']); sea.g.globalAlpha = .38; sea.g.save(); sea.g.translate(0, VK_SEA); sea.g.scale(1, -1); sea.g.drawImage(back.c, 0, 0); sea.g.restore(); sea.g.globalAlpha = 1;
  for (let y = 3; y < 40; y += 3) for (let i = 0; i < 10; i++) sea.rect(R() * w, y, 5 + R() * 14, 1, R() > .5 ? '#ffffff22' : '#1d2a6330');
  // a green shore with a turf house, and a wooden jetty
  for (let x = 0; x < 104; x++) { const y = 58 + (x / 104) ** 2 * 22 + Math.sin(x / 9) * 1.4; shore.rect(x, y, 1, 90 - y, (x * 7 + (y | 0)) % 5 ? '#4a8a5a' : '#5f9f62').rect(x, y, 1, 2, '#9ad07a'); if (R() > .7) shore.rect(x, y + 4 + R() * 12, 2, 1, '#7fbf6a'); if (R() > .86) shore.rect(x, y + 3 + R() * 10, 1, 1, R() > .5 ? '#ffe07a' : '#ffb0e0'); }
  for (let x = 0; x < 96; x++) { const y = 76 - (x / 96) ** 2 * 14 + Math.sin(x / 6) * 1.4; shore.rect(w - 1 - (95 - x), y, 1, 90 - y, x % 5 ? '#3f7a58' : '#569060').rect(w - 1 - (95 - x), y, 1, 1, '#8fc87a'); }
  for (const [x, y, s] of [[190, 77, 15], [198, 75, 22], [207, 74, 17], [218, 70, 23], [28, 61, 17], [36, 62, 13], [92, 74, 10]]) vkPine(shore, x, y, s, '#2f6a56');
  const H = shore; H.rect(50, 57, 36, 13, '#a8683f'); for (let x = 50; x < 86; x += 4) H.rect(x, 57, 1, 13, '#7a4632').rect(x + 1, 57, 1, 13, '#c98a58'); H.rect(64, 60, 7, 10, '#4a2a34').rect(65, 61, 5, 9, '#ffc860').rect(54, 61, 5, 4, '#ffd98a').rect(76, 61, 5, 4, '#ffd98a');
  for (let i = 0; i < 12; i++) H.rect(45 + i * .7, 57 - i, 46 - i * 1.4, 1, i % 4 === 2 ? '#5a9a50' : '#74b85e'); H.rect(45, 57, 46, 2, '#7a4a34'); for (let x = 46; x < 90; x += 3) H.rect(x + R() * 2, 44 + (x < 54 ? (54 - x) * 1.2 : x > 82 ? (x - 82) * 1.2 : 0), 1, 3, '#9ad87a'); for (const s of [0, 1]) { H.poly([[45 + s * 46, 58], [48 + s * 40, 58], [57 + s * 22, 42], [54 + s * 28, 42]], '#d99a5a'); }
  for (let x = 82; x < 124; x++) H.rect(x, 71, 1, 2, x % 4 ? '#b87a4c' : '#7a4a38'); for (const x of [98, 110, 122]) H.rect(x, 69, 2, 12, '#7a4a38').rect(x, 69, 2, 1, '#f0c890');
  return { vk_sky: sky.c, vk_back: back.c, vk_sea: sea.c, vk_shore: shore.c, vk_red: vkShip(13, '#e04a42', 2), vk_blue: vkShip(9, '#4a7fd0', 0, true), vk_moored: vkShip(20, '#3f8a7a', 0), vk_big: vkShip(33, '#e8a02c', 5, true) };
}
const VK_GOAT = ['.h......', 'ww......', 'wwwwwww.', '.wwwwwww', '.wwwwww.', '.w.w.w.w', '.d.d.d.d'];
function drawFjord(g, p, t, group) {
  const X = -8, Y = 8; g.save(); g.beginPath(); g.rect(14, 10, 192, 80); g.clip(); g.drawImage(art.vk_sky, X, Y);
  // northern lights, waving slowly
  for (let x = 0; x < 198; x += 2) for (const [o, c, d] of [[0, '#6fffb0', 0], [2.4, '#5fe0e8', 9]]) { const y = Y + 6 + d + Math.sin(x / 21 + t * .35 + o) * 5 + Math.sin(x / 8 - t * .5) * 1.5, a = .3 + .2 * Math.sin(x / 13 + t * .8 + o); g.globalAlpha = Math.max(.06, a); p.rect(12 + x, y, 2, 13, c); g.globalAlpha *= .8; p.rect(12 + x, y - 7, 2, 7, '#b48af0'); } g.globalAlpha = 1;
  const b = far(.1); g.drawImage(art.vk_back, X + b, Y); g.drawImage(art.vk_sea, X + b, Y + VK_SEA);
  for (const [x, y, h] of [[78, 21, 32], [214, 24, 29]]) for (let i = 0; i < h; i++) { p.rect(X + x + b, Y + y + i, 2, 1, (i - Math.floor(t * 14)) % 5 ? '#e4f4ff' : '#9ac4e8'); if (i > h - 3) p.rect(X + x - 2 + b + Math.sin(t * 9 + i) * 1.5, Y + y + i, 6, 1, '#ffffff'); }      // waterfalls
  for (let i = 0; i < 26; i++) { const y = 62 + i * 41 % 27, a = Math.sin(t * 1.3 + i * 2.2); if (a > 0) { g.globalAlpha = a * .7; p.rect(14 + (i * 67 + t * 2) % 190 + b, y, 3 + y % 5, 1, i % 3 ? '#d8f4f0' : '#8fffc8'); } } g.globalAlpha = 1;
  // little longboats far away and closer by
  const wake = (x, y, w) => { g.globalAlpha = .6; p.rect(x, y, w, 1, '#e8fbff').rect(x + 3 + Math.sin(t * 2) * 2, y + 2, w - 8, 1, '#c0e4f0'); g.globalAlpha = 1; };
  const x1 = 214 - (t * 1.7 + 60) % 250 + far(.14), y1 = 48 + Math.round(Math.sin(t * .9)); g.drawImage(art.vk_blue, x1, y1); wake(x1 + 5, 65, 28);
  const x2 = -50 + (t * 3 + 172) % 270 + far(.2), y2 = 51 + Math.round(Math.sin(t * 1.1)); g.drawImage(art.vk_red, x2, y2); wake(x2 + 4, 74, 38);
  // one longboat rests at the jetty, and makes room when the big one comes
  const mx = 107 - group * 160 + far(.3), my = 47 + Math.round(Math.sin(t * .8 + 1) * .8); g.drawImage(art.vk_moored, mx, my); wake(mx + 8, 78, 46); if (!group) p.rect(mx - 1, 78, 10, 1, '#e8c890');
  // a curious seal
  const up = Math.sin(t * .5) * 5 - 1; if (up > 0) { const sx = 146 + far(.24); g.save(); g.beginPath(); g.rect(sx - 8, 60, 16, 21); g.clip(); p.ball(sx, 83 - up, 4, 5, '#7a88a8', .3); p.rect(sx - 2, 81 - up, 1, 1, '#1d1a34').rect(sx + 1, 81 - up, 1, 1, '#1d1a34').rect(sx - 1, 83 - up, 2, 1, '#1d1a34'); g.restore(); wake(sx - 7, 81, 14); }
  // in rush hour a big longboat full of cats comes to the jetty
  if (group > 0) { const x = 212 - group * 92 + far(.26), y = 28 + Math.round(Math.sin(t * 1.4)); for (let i = 0; i < 5; i++) { const a = Math.sin(t * 3) * 4; for (let j = 0; j < 9; j++) p.dot(x + 24 + i * 9 + a * j / 9, y + 46 + j, '#e8b878'); } g.drawImage(art.vk_big, x, y); wake(x + 10, 85, 70); }
  const s = far(.32); g.drawImage(art.vk_shore, X + s, Y); for (let i = 0; i < 5; i++) { const a = (t * .16 + i / 5) % 1; g.globalAlpha = (1 - a) * .5; p.ball(X + 74 + s + Math.sin(a * 5 + i) * 3 + a * 8, Y + 42 - a * 30, 2 + a * 4, 1.6 + a * 2.6, '#e8ecf8', .4); } g.globalAlpha = 1;
  // a goat munches the grass on the roof
  const n = Math.sin(t * 1.6) > .3 ? 1 : 0; VK_GOAT.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') p.dot(X + 56 + i + s, Y + 39 + j + (i < 2 && j < 3 ? n : 0), { w: '#fffaf0', h: '#c8a070', d: '#6b5058' }[c]); }));
  for (let i = 0; i < 3; i++) { const x = 20 + (i * 71 + t * (6 + i)) % 210, y = 32 + i * 7 + Math.sin(t * .8 + i * 2) * 4, f = Math.round(Math.sin(t * 5 + i)); p.rect(x - 4, y - f, 3, 1, '#ffffff').rect(x - 1, y, 2, 1, '#ffffff').rect(x + 1, y - f, 3, 1, '#dfe8f4'); }
  g.restore();
}

/* ───────── The longhouse ───────── */
// Little pictures for the weaving, drawn with letters
const VK_CAT = ['#..#.......#', '####.......#', '####......##', '.########.#.', '..#########.', '..########..', '..#.#..#.#..', '..#.#..#.#..'], VK_TREE = ['...#...', '..###..', '...#...', '.#####.', '...#...', '#######', '...#...', '...#...'];
const VK_WSHIP = ['.........#.........', '....###########....', '....#.#.#.#.#.#....', '....#.#.#.#.#.#....', '....###########....', '.#.......#.......#.', '##.......#.......##', '.##......#......##.', '..###############..', '...#############...'];
const vkStitch = (p, rows, x, y, c, flip) => rows.forEach((r, j) => [...r].forEach((q, i) => { if (q === '#') p.dot(x + (flip ? r.length - 1 - i : i), y + j, c); }));
function vkZig(p, x, y, w, a, b) { p.rect(x, y, w, 5, a); for (let i = 0; i < w; i++) p.dot(x + i, y + 1 + Math.abs(i % 6 - 3), b); }
// The long story cloth above the counter
function vkStoryCloth(p, x, y, w, R) {
  p.rect(x - 3, y - 3, w + 6, 3, '#8a5236').rect(x - 3, y - 3, w + 6, 1, '#e0a468'); p.ball(x - 4, y - 2, 2.6, 2.6, '#c98448', .3); p.ball(x + w + 4, y - 2, 2.6, 2.6, '#c98448', .3);
  p.rect(x, y, w, 42, '#f0dcb0'); vkZig(p, x, y + 1, w, '#b83a40', '#ffd884'); vkZig(p, x, y + 36, w, '#2f5a8a', '#ffe4a8');
  vkStitch(p, VK_TREE, x + 5, y + 9, '#3f7a5a'); vkStitch(p, VK_WSHIP, x + 16, y + 8, '#b83a40'); vkStitch(p, VK_WSHIP, x + 58, y + 8, '#2f5a8a'); vkStitch(p, VK_TREE, x + 42, y + 9, '#c98a2c'); vkStitch(p, VK_TREE, x + w - 14, y + 9, '#3f7a5a');
  for (let i = 0; i < w; i++) p.dot(x + i, y + 20 + (Math.sin(i / 2) > 0 ? 1 : 0), '#4f8fb0'); ['#c8783a', '#4a3a58', '#b83a40', '#2f5a8a', '#c98a2c', '#4a3a58'].forEach((c, i) => { if (5 + i * 16 + 12 < w) vkStitch(p, VK_CAT, x + 5 + i * 16, y + 25, c); });
  for (let i = 0; i < 260; i++) { p.g.globalAlpha = .13; p.rect(x + R() * (w - 2), y + R() * 42, 2, 1, R() > .5 ? '#fff8e0' : '#5a3040'); } p.g.globalAlpha = 1; for (let i = 0; i < w; i += 4) p.rect(x + i + 1, y + 42, 1, 5, '#f0dcb0').rect(x + i, y + 45, 3, 2, i % 8 ? '#b83a40' : '#2f5a8a');
}
function paintLonghouse() {
  const W = 600, p = new Px(W, 270), R = seeded(911), wall = 114;
  // tall wall planks
  for (let x = 0; x < W; x += 12) { const q = ramp(mix('#a06a48', R() > .5 ? '#875440' : '#b47c52', Math.round(R() * 7) / 10)); p.rect(x, 0, 12, wall, q[2]).rect(x, 0, 1, wall, q[0]).rect(x + 1, 0, 1, wall, q[3]).rect(x + 11, 0, 1, wall, q[1]); for (let i = 0; i < 14; i++) p.rect(x + 3 + R() * 7, 14 + R() * 96, 1, 4 + R() * 14, q[R() > .6 ? 3 : 1]); if (R() > .6) { const y = 22 + R() * 76; p.flat(x + 6, y, 2.6, 3.4, q[1]); p.flat(x + 6, y, 1.3, 2, q[0]); } }
  boards(p, R, W, wall, 270, 16, '#94644a', '#7c5042', '#ac7a56');
  // a long wool rug with woven bands
  const rx = 104, rw = 398; p.rect(rx, 208, rw, 50, '#4a2438').rect(rx + 1, 209, rw - 2, 48, '#2f6070'); for (let i = 0; i < rw - 2; i++) for (const y of [213, 247]) { const k = Math.abs(i % 12 - 6); p.rect(rx + 1 + i, y, 1, 7, '#f0dcb0').rect(rx + 1 + i, y + 6 - k, 1, 1, '#b83a40').rect(rx + 1 + i, y + 5 - Math.min(5, k), 1, 1, '#b83a40'); }
  for (let x = rx + 14; x < rx + rw - 8; x += 26) { for (let j = -8; j <= 8; j++) p.rect(x - (8 - Math.abs(j)) * 1.3, 233 + j, (8 - Math.abs(j)) * 2.6 + 1, 1, Math.abs(j) > 5 ? '#e8a83c' : '#b83a40'); for (let j = -3; j <= 3; j++) p.rect(x - (3 - Math.abs(j)) * 1.3, 233 + j, (3 - Math.abs(j)) * 2.6 + 1, 1, '#ffe4a8'); p.rect(x + 12, 231, 3, 3, '#8fc8c0'); }
  for (let i = 0; i < 1100; i++) { p.g.globalAlpha = .14; p.rect(rx + R() * (rw - 3), 208 + R() * 49, 3, 1, R() > .5 ? '#ffe8c0' : '#1c1236'); } p.g.globalAlpha = 1; for (let y = 209; y < 257; y += 3) p.rect(rx - 5, y, 5, 1, '#f0dcb0').rect(rx + rw, y, 5, 1, '#f0dcb0');
  p.rect(0, wall - 7, W, 7, '#6b4038').rect(0, wall - 7, W, 1, '#c08a5c').rect(0, wall, W, 3, '#3a2030');
  // the wide window: its top is curved like a boat turned upside down
  const top = x => 27 - 10 * (1 - ((x - 108) / 90) ** 2); for (let x = 11; x < 206; x++) { const y = top(x) - 6; p.rect(x, y, 1, 90 - y, '#3a2030').rect(x, y + 1, 1, 88 - y, '#c98448').rect(x, y + 1, 1, 1, '#ffd08a').rect(x, y + 5, 1, 1, '#7a4632'); if (x % 7 < 3) p.rect(x, y + 3, 1, 1, '#7a4632'); }
  hole(p, () => { for (let x = 17; x < 200; x++) p.rect(x, top(x), 1, 86 - top(x), '#000000'); });
  for (const x of [76, 138]) { p.rect(x, top(x) - 1, 4, 88 - top(x), '#a8643c').rect(x, top(x) - 1, 1, 88 - top(x), '#f0b878').rect(x + 3, top(x) - 1, 1, 88 - top(x), '#6b3a30'); }
  p.rect(6, 86, 205, 6, '#c98448').rect(6, 86, 205, 1, '#ffd08a').rect(6, 91, 205, 1, '#6b3a30');
  // a sleeping bench with folded wool blankets and cushions
  p.rect(10, 104, 192, 6, '#b87848').rect(10, 104, 192, 1, '#f0bc80').rect(10, 109, 192, 1, '#6b3a30').rect(12, 110, 188, 13, '#7a4a38'); vkKnot(p, 14, 111, 184, 11, false, '#d99a5a', '#b87444'); p.rect(12, 123, 188, 2, '#3a2030');
  for (const [x, c, d, e] of [[20, '#b83a40', '#ffe4a8', '#2f5a8a'], [86, '#3f7a6a', '#f0dcb0', '#c98a2c'], [158, '#2f5a8a', '#ffd884', '#b83a40']]) { [c, d, e].forEach((k, i) => { const q = ramp(k); p.rect(x + i, 100 - i * 4, 32 - i * 2, 4, q[2]).rect(x + i, 100 - i * 4, 32 - i * 2, 1, q[3]).rect(x + i, 103 - i * 4, 32 - i * 2, 1, q[1]); for (let j = 4; j < 28; j += 6) p.rect(x + i + j, 101 - i * 4, 2, 2, q[i === 1 ? 0 : 4]); }); for (let j = 1; j < 32; j += 3) p.rect(x + j, 104, 1, 4, ramp(c)[3]); }
  for (const [x, c] of [[66, '#e8a83c'], [132, '#c8586a']]) { p.ball(x, 97, 10, 8, c, .2); p.rect(x - 4, 93, 8, 1, '#fff0c8').rect(x - 5, 97, 10, 1, '#fff0c8').rect(x - 4, 101, 8, 1, '#fff0c8'); }
  // the stone hearth behind the big cauldron, with a clay hood and an iron chain
  p.poly([[362, 9], [398, 9], [416, 54], [344, 54]], '#5a3a40'); p.poly([[364, 9], [396, 9], [412, 52], [348, 52]], '#c98a62'); p.poly([[364, 9], [374, 9], [362, 52], [348, 52]], '#e8b084'); p.poly([[388, 9], [396, 9], [412, 52], [400, 52]], '#9a5f4c'); for (let i = 0; i < 40; i++) p.rect(362 + R() * 34, 14 + R() * 36, 4, 1, R() > .5 ? '#f0c498' : '#a86a50');
  p.rect(336, 52, 88, 72, '#4a4058'); for (let y = 53, r = 0; y < 123; y += 10, r++) for (let x = 336 - r % 2 * 7; x < 424; x += 14) { const a = Math.max(337, x), w = Math.min(423, x + 13) - a; if (w > 3) { const q = ramp(mix('#8f92a4', R() > .5 ? '#7a8494' : '#a89a9c', Math.round(R() * 8) / 10)); p.rect(a, y + 1, w, 8, q[2]).rect(a + 1, y, w - 2, 1, q[4]).rect(a + 1, y + 9, w - 2, 1, q[1]).rect(a + w - 1, y + 1, 1, 8, q[1]); if (R() > .7) p.rect(a + 2, y + 6, 4, 1, '#7a9a5a'); } }
  p.flat(380, 90, 32, 33, '#4a3a4c'); p.flat(380, 91, 30, 31, '#24151f'); p.rect(350, 91, 60, 32, '#24151f'); p.rect(334, 50, 92, 5, '#b87848').rect(334, 50, 92, 1, '#f0bc80').rect(334, 54, 92, 1, '#5a3030'); vkKnot(p, 366, 14, 34, 12, true, '#8a4a40', '#a8604c', '#d99a70'); for (let y = 56; y < 72; y += 4) p.rect(379, y, 2, 3, '#b8b4c8').rect(378, y + 1, 4, 1, '#77748c'); p.rect(332, 119, 96, 5, '#a8a4b4').rect(332, 119, 96, 1, '#e4e0e8').rect(332, 123, 96, 1, '#5a5068');
  // herbs, onions and wooden spoons above the small cauldron
  p.rect(430, 34, 46, 3, '#8a5236').rect(430, 34, 46, 1, '#e0a468'); for (const [x, c] of [[435, '#8fae5a'], [471, '#c88ad0']]) { p.rect(x, 37, 1, 4, '#e8c890'); for (let i = 0; i < 9; i++) p.rect(x - 1 - i * .35, 41 + i * 1.4, 3 + i * .7, 2, i % 2 ? c : mix(c, '#3f5a3a', .4)); }
  p.rect(445, 37, 1, 18, '#e8c890'); for (let i = 0; i < 4; i++) p.ball(445 + (i % 2 ? 2 : -2), 42 + i * 4, 3, 2.8, '#e0a04a', .4); for (const [x, l] of [[455, 13], [462, 16]]) { p.rect(x, 37, 2, l, '#d99a5a').rect(x, 37, 1, l, '#ffd08a'); p.ball(x + 1, 38 + l, 3, 4, '#c98448', .3); }
  // counter, with a story cloth above it
  vkStoryCloth(p, 492, 19, 100, R); counterBox(p, 484, 600, '#d99a5c', '#8a5040', 116); for (let x = 489; x < 594; x += 36) { p.rect(x, 99, 33, 26, '#5a3030').rect(x + 1, 100, 31, 24, '#a8643c').rect(x + 1, 100, 31, 1, '#e0a468'); vkCurl(p, x + 10, 111, 6, 1, '#f0b868'); vkCurl(p, x + 23, 111, 6, -1, '#f0b868'); }
  p.g.drawImage(cupIcon('vk_stave', '#e8a03c', ''), 485, 71, 20, 20); p.g.drawImage(cupIcon('vk_boat', '#e04a42', ''), 578, 71, 22, 20);
  // ingredient shelves
  for (const y of [42, 75, 108]) shelfBoard(p, 216, 332, y, '#c98a54', '#4f2e38'); 
  // carved posts and the big beam
  for (const x of [205, 330, 476]) { p.rect(x - 1, 8, 13, 117, '#3a2030').rect(x, 8, 11, 116, '#8a5236').rect(x, 8, 1, 116, '#e0a468').rect(x + 10, 8, 1, 116, '#5a3030'); vkKnot(p, x, 30, 88, 11, true); for (const s of [-1, 1]) p.poly([[x + 5 + s * 5, 26], [x + 5 + s * 16, 11], [x + 5 + s * 5, 11]], s < 0 ? '#b87848' : '#7a4632'); p.rect(x - 2, 118, 15, 7, '#a8643c').rect(x - 2, 118, 15, 1, '#f0b878').rect(x - 2, 25, 15, 3, '#c98448').rect(x - 2, 25, 15, 1, '#ffd08a'); }
  p.rect(0, 0, W, 13, '#8a5236').rect(0, 0, W, 1, '#c98448').rect(0, 12, W, 2, '#3a2030'); vkKnot(p, 0, 0, W, 12, false);
  // a carved cat's head at the top of every post
  for (const x of [210, 335, 481]) { const q = new Px(24, 24); for (const s of [-1, 1]) { q.poly([[12 + s * 1, 9], [12 + s * 8, 10], [12 + s * 7, 1]], '#c98448'); q.poly([[12 + s * 4, 8], [12 + s * 7, 9], [12 + s * 6, 4]], '#8a5034'); } q.ball(12, 13, 9, 7, '#d08c4c', .2); q.rect(7, 11, 2, 3, '#3a2030').rect(15, 11, 2, 3, '#3a2030').rect(11, 14, 2, 1, '#8a3a40').rect(9, 16, 3, 1, '#5a3030').rect(12, 16, 3, 1, '#5a3030').rect(3, 14, 4, 1, '#ffe4a8').rect(17, 14, 4, 1, '#ffe4a8'); p.g.drawImage(q.outline().c, x - 12, 6); }
  // apples in a barrel, a basket of wool and a welcome mat
  p.ball(20, 252, 15, 16, '#a8683f'); p.rect(6, 240, 28, 24, '#a8683f'); for (let x = 7; x < 34; x += 5) p.rect(x, 239, 1, 26, '#7a4632').rect(x + 1, 239, 1, 26, '#d09460'); p.rect(4, 244, 32, 2, '#8f94a8').rect(4, 258, 32, 2, '#8f94a8').rect(4, 244, 32, 1, '#d0d4e0'); p.flat(20, 238, 15, 4.6, '#5a3030'); for (const [x, y, c] of [[11, 236, '#e8483c'], [19, 234, '#f0b040'], [28, 236, '#e8483c'], [15, 239, '#d93a3a'], [24, 239, '#8fc050']]) { p.ball(x, y, 4.4, 4.2, c, .4); p.rect(x, y - 5, 1, 2, '#6b4230'); }
  p.ball(52, 262, 13, 8, '#c99a5c'); for (let i = -11; i < 12; i += 4) p.rect(52 + i, 257, 2, 10, '#8f6236'); for (const [x, y, c] of [[45, 254, '#b83a40'], [58, 254, '#2f6a9a'], [51, 250, '#f0dcb0']]) { p.ball(x, y, 6.4, 6, c, .3); for (let i = -3; i < 5; i += 3) p.poly([[x - 5, y + i], [x + 4, y + i - 3], [x + 4, y + i - 2], [x - 5, y + i + 1]], ramp(c)[3]); }
  p.rect(200, 259, 56, 11, '#4a2438').rect(202, 261, 52, 9, '#e8a83c').rect(204, 263, 48, 1, '#b83a40'); p.g.drawImage(icon('heart'), 217, 256);
  here.jars.forEach(j => paintJar(p, j, '#d98a4a')); return p.c;
}
// The long fire in the middle of the room. The stones are painted once, and the flames are added again and again by vkFire
function paintLongFire() {
  const p = new Px(204, 58), R = seeded(64); p.rect(5, 26, 194, 26, '#3a2838'); for (let x = 8; x < 200; x += 11) p.ball(x + R() * 2, 27, 6.4, 4.4, mix('#9a9cb0', '#7f7888', Math.round(R() * 10) / 10), .1);
  p.rect(12, 30, 180, 15, '#2a1620'); for (let i = 0; i < 120; i++) p.rect(13 + R() * 176, 33 + R() * 10, 2 + R() * 3, 2, ['#d9482c', '#ff8a3c', '#7a2c30', '#4a2430'][i % 4]);
  for (const x of [22, 88, 152]) { for (const [dx, dy] of [[0, 0], [6, 4]]) { p.rect(x + dx, 36 + dy, 28, 5, '#7a4634').rect(x + dx, 36 + dy, 28, 1, '#c98458').rect(x + dx, 40 + dy, 28, 1, '#4a2430'); p.flat(x + dx + 28, 38.5 + dy, 2, 2.6, '#e8b478'); } }
  for (const y of [32, 42]) for (const s of [0, 1]) p.ball(5 + s * 194, y, 5, 6, '#8a8a9c', .2); return p;
}
function vkFire(t) {                      // flames, with the front stones and warm flatbread on top
  const p = new Px(art.vk_hearth.getContext('2d')); p.g.clearRect(0, 0, 204, 58); p.g.drawImage(art.vk_stones, 0, 0);
  for (let i = 0; i < 48; i++) { const X = 11 + i * 3.8, e = Math.sin((X - 6) / 65 * Math.PI) ** 2, h = 2 + e * (15 + Math.sin(t * 8 + i * 2.1) * 5 + Math.sin(t * 5 + i) * 3); if (e < .12) continue; p.rect(X, 43 - h, 4, h, '#e8502f').rect(X, 43 - h * .72, 3, h * .72, '#ff9a34').rect(X + 1, 43 - h * .4, 2, h * .4, '#ffe88a'); }
  p.g.drawImage(art.vk_rim, 0, 0);
}
function paintFireRim() {
  const p = new Px(204, 58), R = seeded(23); for (let x = 7; x < 202; x += 13) p.ball(x + R() * 2, 49, 7.4, 5.6, mix('#a4a4b8', '#837c8c', Math.round(R() * 10) / 10), .3);
  for (const x of [70, 135]) { p.flat(x, 40, 13, 4.4, '#4a4258'); p.flat(x, 39, 13, 4, '#8f8ca0'); for (const [dx, dy] of [[-5, 0], [5, 1], [0, -2]]) { p.flat(x + dx, 38 + dy, 5.4, 2.6, '#b06c34'); p.flat(x + dx, 37 + dy, 5.4, 2.4, '#f0c070'); p.rect(x + dx - 2, 36 + dy, 1, 1, '#a8642c').rect(x + dx + 2, 37 + dy, 1, 1, '#a8642c'); } }
  return p.outline().c;
}
function paintLongTable() {               // thick planks, curled ends and a woven runner
  const p = new Px(56, 40); for (const s of [-1, 1]) { p.poly([[28 + s * 12, 25], [28 + s * 18, 25], [28 + s * 21, 38], [28 + s * 15, 38]], s < 0 ? '#a8683f' : '#7a4632'); } p.rect(12, 30, 32, 3, '#8a5236').rect(12, 30, 32, 1, '#d09460');
  p.poly([[7, 14], [49, 14], [53, 24], [3, 24]], '#d99a5c'); for (const [a, b] of [[17, '#b87848'], [21, '#c98448']]) p.rect(6, a, 44, 1, b); p.rect(8, 14, 40, 1, '#ffd49a'); p.rect(3, 24, 50, 5, '#a8643c').rect(3, 24, 50, 1, '#f0bc80').rect(3, 28, 50, 1, '#5a3030'); for (let x = 6; x < 50; x += 6) p.rect(x, 25, 3, 2, '#e8b064').rect(x + 1, 26, 3, 1, '#6b3a30');
  p.poly([[20, 14], [36, 14], [38, 24], [18, 24]], '#b83a40'); p.rect(18, 24, 20, 8, '#9a2f3a'); for (const x of [21, 34]) p.rect(x, 14, 1, 18, '#ffe4a8'); for (let y = 15; y < 31; y += 4) p.rect(27, y, 2, 2, '#ffe4a8').rect(25, y + 1, 1, 1, '#e8a83c').rect(30, y + 1, 1, 1, '#e8a83c'); for (let x = 18; x < 38; x += 2) p.rect(x, 32, 1, 2, '#ffe4a8');
  p.ball(12, 16, 4.6, 2.4, '#8a5236'); p.ball(10.6, 14, 2.2, 2, '#e0304a', .4); p.ball(13.6, 14, 2.2, 2, '#e0304a', .3); return p.outline().c;
}
function paintLoom() {                    // a standing loom, with stones that keep the threads straight
  const p = new Px(52, 78); for (const x of [5, 43]) p.rect(x, 4, 4, 72, '#a8683f').rect(x, 4, 1, 72, '#e8b078').rect(x + 3, 4, 1, 72, '#6b3a30'); p.rect(1, 6, 50, 5, '#c98448').rect(1, 6, 50, 1, '#ffd08a').rect(1, 10, 50, 1, '#6b3a30'); for (const x of [1, 50]) p.ball(x, 8, 2.4, 3.4, '#d99a5a', .3);
  for (let x = 11; x < 42; x += 2) p.rect(x, 11, 1, 53, '#fff0d0'); p.rect(10, 11, 32, 28, '#2f6070'); for (let i = 0; i < 32; i++) { const k = Math.abs(i % 8 - 4); p.rect(10 + i, 12 + k, 1, 2, '#ffe4a8').rect(10 + i, 21 + k, 1, 2, '#e8604a').rect(10 + i, 30 + k, 1, 2, '#ffd05a'); } p.rect(10, 39, 32, 2, '#e8604a'); p.rect(3, 45, 46, 3, '#b87848').rect(3, 45, 46, 1, '#f0bc80'); for (let x = 12; x < 42; x += 6) { p.ball(x, 65, 3, 3.6, '#a8a0b0', .3); p.dot(x, 64, '#4a4058'); }
  p.rect(26, 40, 14, 3, '#f0c890').rect(30, 39, 6, 5, '#e8604a'); return p.outline().c;
}
function paintVikingFront() {             // a braided rope with wool tassels, close to the camera
  const p = new Px(680, 270), c = ['#a83440', '#2f5a80', '#c08a2c', '#3f705a']; for (let i = 0; i < 680; i++) { const y = 1 + Math.abs(Math.sin(i / 54)) * 5; p.rect(i, y, 1, 4, i % 6 < 3 ? '#3f2430' : '#5a3438').rect(i, y + (i % 6) * .6, 1, 1, '#7a4a40'); if (i % 85 === 42) { p.ball(i, y + 6, 3.4, 3, c[(i / 85 | 0) % 4], .2); for (let j = -3; j <= 3; j++) p.rect(i + j, y + 8, 1, 8 - Math.abs(j) % 2, ramp(c[(i / 85 | 0) % 4])[j % 2 ? 1 : 2]); } } return p.c;
}
function vikingBar(g2, w, h, t) {
  const p = new Px(g2); if (art.vk_sky) { g2.drawImage(art.vk_sky, 0, 0, 270, 90, 0, 0, 270, 110); for (let x = 0; x < w; x += 3) { g2.globalAlpha = .17 + .12 * Math.sin(x / 15 + t * .8); p.rect(x, 12 + Math.sin(x / 24 + t * .4) * 7, 3, 20, '#6fffb0'); } g2.globalAlpha = 1; g2.drawImage(art.vk_back, 0, 0, 270, 53, 0, 12, 270, 66); g2.drawImage(art.vk_sea, 0, 78, 270, 40); const x = -40 + (t * 5 + 90) % (w + 60); g2.drawImage(art.vk_red, x, 78); p.rect(x + 4, 101, 38, 1, '#e8fbff'); }
  p.rect(0, 0, w, 11, '#8a5236').rect(0, 11, w, 2, '#3a2030'); vkKnot(p, 0, 0, w, 11, false); for (const x of [0, w - 11]) { p.rect(x, 0, 11, 112, '#8a5236').rect(x, 0, 1, 112, '#e0a468'); vkKnot(p, x, 12, 100, 11, true); }
  p.rect(0, 112, w, 38, '#a8643c').rect(0, 112, w, 6, '#d99a5c').rect(0, 112, w, 1, '#ffd49a').rect(0, 118, w, 1, '#5a3030'); for (let x = 12; x < w; x += 36) { vkCurl(p, x, 134, 7, 1, '#f0b868'); vkCurl(p, x + 16, 134, 7, -1, '#f0b868'); } return p;
}

/* ───────── Viking clothes. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
const vkHair = look => mix(FURS[look.fur] || look.fur, '#7a3a20', look.fur === 'black' ? .1 : .22);
function vkPlait(p, x, y, n, c, bead) { for (let i = 0; i < n; i++) p.ball(x + (i % 2 ? .8 : -.8), y + i * 2.6, 2.7, 2.3, c, i % 2 ? .4 : 0); p.rect(x - 2, y + n * 2.6 - 1, 4, 2, bead); p.poly([[x - 2, y + n * 2.6 + 1], [x + 2, y + n * 2.6 + 1], [x + 1, y + n * 2.6 + 5], [x - 1, y + n * 2.6 + 5]], ramp(c)[3]); }
function vkBand(p, x, y, c, d) { p.rect(x - 13, y + 1, 26, 4, c).rect(x - 13, y + 1, 26, 1, ramp(c)[3]); for (let i = -12; i < 13; i += 4) p.rect(x + i, y + 2, 2, 2, d); }
const vkBrooch = (p, x, y, r = 2.6) => { p.ball(x, y, r, r, '#f0b83c', .4); p.rect(x - .5, y - .5, 1, 1, '#8a4a24'); };
// A wool cloak over the shoulders, pinned with a round brooch
function vkCloak(p, x, y, back, c, trim) {
  if (back) { p.poly([[x - 8, y + 20], [x + 8, y + 20], [x + 13, y + 40], [x - 13, y + 40]], c[2]); for (const i of [-6, 0, 6]) p.poly([[x + i * .7, y + 22], [x + i * .7 + 1, y + 22], [x + i * 1.4 + 1, y + 39], [x + i * 1.4, y + 39]], c[1]); p.rect(x - 13, y + 38, 26, 2, trim); }
  else { for (const s of [-1, 1]) { p.poly([[x + s * 4, y + 20], [x + s * 9, y + 21], [x + s * 14, y + 40], [x + s * 8, y + 40]], c[s < 0 ? 3 : 1]); p.poly([[x + s * 6, y + 38], [x + s * 13, y + 38], [x + s * 14, y + 40], [x + s * 8, y + 40]], trim); } }
  p.ball(x, y + 21, 10, 3, c, .4);
}
// A tunic's woven edges and belt
const vkTrim = (p, x, y, c, d) => { p.rect(x - 8, y + 30, 16, 2, '#6b4030').rect(x - 1, y + 29, 3, 4, '#f0b83c').rect(x, y + 30, 1, 2, '#6b4030'); p.rect(x - 9, y + 36, 18, 2, c); for (let i = -8; i < 9; i += 3) p.dot(x + i, y + 36, d); };
Object.assign(WARDROBE, {
  // two braids and an apron dress held up by round brooches, with a string of beads
  vk_apron(p, x, y, fx, back, c, look) {
    const X = Math.round(x + fx * .5); p.poly([[X - 6, y + 24], [X + 6, y + 24], [X + 9, y + 38], [X - 9, y + 38]], c[2]); p.poly([[X + 3, y + 24], [X + 6, y + 24], [X + 9, y + 38], [X + 5, y + 38]], c[1]); for (const s of [-1, 1]) p.rect(X + s * 5 - 1, y + 19, 2, 6, c[3]); p.rect(X - 6, y + 24, 12, 2, '#ffe4a8').rect(X - 9, y + 36, 18, 2, '#ffe4a8'); for (let i = -8; i < 9; i += 3) p.dot(X + i, y + 36, '#b83a40');
    if (!back) { ['#e04a42', '#5fd0d8', '#ffd05a', '#7fd07a', '#e04a42', '#5fd0d8'].forEach((k, i) => p.rect(X - 4 + i * 1.6, y + 24 + Math.sin(i / 5 * Math.PI) * 4, 2, 2, k)); for (const s of [-1, 1]) vkBrooch(p, X + s * 5, y + 23.5); }
    vkBand(p, x, y, '#b83a40', '#ffe4a8'); for (const s of [-1, 1]) vkPlait(p, x + s * 13, y + 14, 5, vkHair(look), '#5fb8c8');
  },
  vk_cloak(p, x, y, fx, back, c, look) { const X = Math.round(x + fx * .5); if (!back) { p.rect(X - 1, y + 21, 2, 6, '#ffe4a8'); vkTrim(p, X, y, '#ffe4a8', '#b83a40'); } vkCloak(p, x, y, back, c, '#ffe4a8'); if (!back) { vkBrooch(p, X - 5, y + 23, 3.2); vkPlait(p, x + 13, y + 14, 4, vkHair(look), '#ffd05a'); } vkBand(p, x, y, '#2f5a8a', '#ffd884'); },
  // a warm hood with a short cape. The ears poke out
  vk_hood(p, x, y, fx, back, c) { vkCloak(p, x, y, back, c, '#f0dcb0'); for (let i = 0; i < 30; i++) { const a = Math.PI * (1 + i / 29), X = x + Math.cos(a) * 13.4, Y = y + 9 + Math.sin(a) * 11.5; p.ball(X, Y, 2.4, 2.6, c, .3); } if (back) p.ball(x, y + 9, 13.5, 11.5, c, .1); for (const s of [-1, 1]) p.ball(x + s * 13, y + 13, 2.6, 6, c, .1); p.poly([[x - 4, y - 1], [x + 4, y - 1], [x + 1, y - 9]], c[3]); if (!back) vkBrooch(p, x + fx * .5, y + 23, 3); },
  // a sailor's knitted cap, with a rope over one shoulder
  vk_sailor(p, x, y, fx, back, c, look) { for (let i = 0; i < 17; i++) p.rect(x - 8 + i, y + 21 + i * .8, 3, 2, i % 3 ? '#e8c07a' : '#a87840'); if (!back) { for (let i = 0; i < 20; i++) p.rect(x + 7 + Math.cos(i / 20 * TAU) * 4, y + 33 + Math.sin(i / 20 * TAU) * 4, 2, 2, i % 3 ? '#e8c07a' : '#a87840'); } p.ball(x, y, 9.8, 6.4, c, .2); for (let i = -8; i < 9; i += 3) p.rect(x + i, y - 4 + Math.abs(i) * .3, 1, 6, c[1]); p.rect(x - 10, y + 2, 20, 3, '#ffe4a8').rect(x - 10, y + 4, 20, 1, '#c98a4a'); p.poly([[x - 3, y - 5], [x + 4, y - 5], [x + 6, y - 9]], c[3]); vkPlait(p, x - 13, y + 14, 5, vkHair(look), '#e04a42'); },
  // a grand braided beard with a gold bead
  vk_beard(p, x, y, fx, back, c, look) { const X = Math.round(x + fx); vkTrim(p, Math.round(x + fx * .5), y, '#ffe4a8', '#2f5a8a'); vkCloak(p, x, y, back, c, '#e8a83c'); vkBand(p, x, y, '#6b4030', '#f0b83c'); if (back) return; const h = vkHair(look); for (const [a, b] of [[-7, 18], [-4, 20], [0, 21], [4, 20], [7, 18]]) p.ball(X + a, y + b, 3, 2.6, h, .2); vkPlait(p, X, y + 23, 4, h, '#ffd05a'); },
  // a weaver with a headscarf and a spindle of wool
  vk_weaver(p, x, y, fx, back, c) { const X = Math.round(x + fx * .5); p.ball(x, y + 1, 11.5, 6.4, c, .2); for (const [a, b] of [[-6, 0], [-1, -3], [4, 0], [8, 2], [-2, 2]]) p.rect(x + a, y + b, 2, 1, '#fff0c8'); p.rect(x - 13, y + 4, 26, 2, c[3]); p.poly([[x + 11, y + 5], [x + 17, y + 11], [x + 13, y + 15], [x + 10, y + 7]], c[1]); if (back) { p.rect(X - 7, y + 28, 14, 2, '#fff0d8').rect(X - 3, y + 29, 2, 6, '#fff0d8').rect(X + 1, y + 29, 2, 5, '#fff0d8'); return; } p.poly([[X - 5, y + 23], [X + 5, y + 23], [X + 7, y + 37], [X - 7, y + 37]], '#fff0d8'); p.rect(X - 7, y + 34, 14, 1, '#b83a40').rect(X - 7, y + 36, 14, 1, '#2f5a8a'); p.rect(X + 4, y + 22, 1, 13, '#a8683f').ball(X + 4.5, y + 28, 3.4, 3.6, '#e8604a', .4); p.rect(X + 2, y + 33, 5, 2, '#c98448'); vkBrooch(p, X - 4, y + 23, 2.2); },
  // a storyteller with a small wooden lyre
  vk_teller(p, x, y, fx, back, c, look) { vkCloak(p, x, y, back, c, '#f0dcb0'); for (const s of [-1, 1]) vkPlait(p, x + s * 13, y + 13, 3, vkHair(look), '#ffd05a'); for (let i = -2; i <= 2; i++) petals(p, x + i * 5, y + 1 + Math.abs(i) * 1.4, 5, 1.8, 1.5, i % 2 ? '#d080d8' : '#fff4e0', '#ffd05a'); if (back) return; const X = Math.round(x + fx * .5) + 1, Y = y + 24; p.poly([[X - 5, Y], [X + 5, Y], [X + 4, Y + 13], [X - 4, Y + 13]], '#c98448'); p.rect(X - 3, Y + 2, 6, 5, '#5a3030').rect(X - 5, Y, 10, 1, '#ffd08a').rect(X - 5, Y, 1, 11, '#f0b878'); for (const i of [-2, 0, 2]) p.rect(X + i, Y + 1, 1, 10, '#fff4d8'); p.rect(X - 3, Y + 11, 6, 1, '#6b3a30'); },
});
const VK_WOOL = ['#b8443f', '#3f6fa0', '#4f8a5a', '#c08a30', '#7a5a90'];
const VIKING_CLOTHES = [
  () => ({ wear: { k: 'coat', c: any('#f4e4c4', '#e8c8a0'), d: '#ffe4a8' }, hat: 'vk_apron', hatColor: any(...VK_WOOL) }),
  () => ({ wear: { k: 'chuba', c: any('#a8684a', '#5a7f8a', '#8a9a5a'), d: '#6b4030', e: '#ffe4a8' }, hat: 'vk_cloak', hatColor: any(...VK_WOOL) }),
  () => ({ wear: { k: 'sweater', c: any('#d8b888', '#8f9ab0'), d: '#fff4dc' }, hat: 'vk_hood', hatColor: any('#4f8a5a', '#b8443f', '#c08a30') }),
  () => ({ wear: { k: 'stripes', c: '#f4e4c4', d: any('#3f6fa0', '#b8443f') }, hat: 'vk_sailor', hatColor: any('#3f6fa0', '#b8443f', '#4f8a5a') }),
  () => ({ wear: { k: 'chuba', c: any('#5f7f9a', '#a85a4a'), d: '#6b4030', e: '#ffe4a8' }, hat: 'vk_beard', hatColor: any('#5a6a50', '#7a4a5a', '#3f5f80') }),
  () => ({ wear: { k: 'dress', c: any('#5a8a8a', '#b86a50'), d: '#ffe4a8' }, hat: 'vk_weaver', hatColor: any('#e0a03c', '#b8443f', '#5a80b0') }),
  () => ({ wear: { k: 'sweater', c: any('#c8985a', '#6a8f7a'), d: '#fff4dc' }, hat: 'vk_teller', hatColor: any('#7a5a90', '#3f6fa0') }),
];

/* ───────── Two who are really not cats ───────── */
// A small troll with moss for fur and mushrooms on its head
const vkTroll = blender('vk_troll', (p, o) => {
  const b = o.bob, X = o.x + o.side, moss = '#6f9f4a', skin = '#a8b088', s0 = o.side > 0 ? -1 : 1;
  for (let i = 0; i < 13; i++) p.ball(o.x + s0 * (14 + Math.sin(i / 3) * 4), 57 + b - i * 1.5, i > 10 ? 3.4 : 1.8, i > 10 ? 3.6 : 1.8, i > 10 ? '#c8783a' : skin, .2); p.rect(o.x + s0 * 14 - 3, 53 + b, 6, 2, '#ffe4a8');       // a tail with a bow
  for (const s of [-1, 1]) { p.ball(o.x + s * 7, 62 - Math.max(0, s * o.step) * 2, 6, 3.4, skin); for (const d of [-3, 0, 3]) p.dot(o.x + s * 7 + d, 63 - Math.max(0, s * o.step) * 2, '#5a6048'); }
  p.ball(o.x, 50 + b, 14, 11, moss, .1); for (const s of [-1, 1]) { p.ball(o.x + s * 15, 49 + b + s * o.step, 3.6, 7, moss, .1); p.ball(o.x + s * 15, 56 + b + s * o.step, 3.6, 3, skin, .3); }
  for (const s of [-1, 1]) p.poly([[o.x + s * 12, 27 + b], [o.x + s * 25, 23 + b], [o.x + s * 13, 36 + b]], skin); p.ball(o.x, 31 + b, 17, 13, moss, .2);
  const R = seeded(77); for (let i = 0; i < 60; i++) { const a = R() * TAU, d = Math.sqrt(R()), low = i % 3 === 0; p.rect(o.x + Math.cos(a) * 13 * d, (low ? 51 : 30) + b + Math.sin(a) * 9 * d, 1, 3, i % 2 ? '#a4cc64' : '#4a7a3c'); } for (let i = -15; i < 16; i += 3) p.rect(o.x + i, 40 + b + 3 * Math.cos(i / 9), 2, 4, '#5a8a40');
  if (!o.back) { p.flat(X, 33 + b, 12, 8.4, skin); for (const s of [-1, 1]) { if (o.blink || o.happy) p.rect(X + s * 6 - 2, 30 + b, 5, 1, '#2f3420').rect(X + s * 6 - (o.happy ? 2 : 0), 31 + b, o.happy ? 1 : 0, 1, '#2f3420'); else { p.flat(X + s * 6, 30 + b, 3.2, 3.4, '#fff8dc'); p.rect(X + s * 6 - 1, 29 + b, 2, 3, '#2f2a30'); } } p.ball(X, 35 + b, 4.6, 4, '#d8a078', .4); p.rect(X - 6, 40 + b, 12, 1, '#4a4a34').rect(X - 7, 39 + b, 1, 1, '#4a4a34').rect(X + 6, 39 + b, 1, 1, '#4a4a34').rect(X + 2, 38 + b, 2, 2, '#fffbe8'); penWhiskers(p, X, 36 + b, 8, '#2f2a30'); }
  shroom(p, o.x - 1, 20 + b, 8, '#e8504a'); shroom(p, o.x + 6, 21 + b, 5, '#f0a040'); clipEars(p, o.x, 21 + b, 14, '#8f97b5');
}, ['Meow. Is that right?', 'Grumble. I mean purr.', 'I shed moss. As cats do.'], 'hum', 1);
// The carved front of an old longboat, which hopped ashore for a drink
const vkPlank = blender('vk_plank', (p, o) => {
  const b = o.bob, X = o.x + o.side, c = '#b8743f', q = ramp(c); p.poly([[o.x - 11, 62], [o.x + 11, 62], [o.x + 7, 54], [o.x - 7, 54]], q[1]); p.rect(o.x - 13 + o.step, 61, 26, 4, '#8a5034').rect(o.x - 13 + o.step, 61, 26, 1, q[3]);       // it rocks along on a plank
  for (let i = 0; i < 30; i++) { const w = 7 + i / 9, x = o.x + Math.sin(i / 7) * 2.4, y = 30 + i + b; p.rect(x - w, y, w * 2, 1, q[2]).rect(x - w, y, 2, 1, q[3]).rect(x + w - 3, y, 3, 1, q[1]); if (i % 7 === 6) p.rect(x - w, y, w * 2, 1, q[0]); }
  if (!o.back) { vkCurl(p, X - 4, 52 + b, 4, 1, '#f0b868'); vkCurl(p, X + 5, 52 + b, 4, -1, '#f0b868'); } p.ball(o.x, 40 + b, 10, 3.2, '#3f6fa0', .3); p.rect(o.x + 3, 41 + b, 5, 10, '#3f6fa0').rect(o.x + 3, 48 + b, 5, 1, '#ffe4a8');
  p.ball(o.x, 27 + b, 14, 11, c, .2); for (const [x, y, w] of [[-9, 20, 7], [2, 19, 8], [-12, 26, 4], [8, 26, 5], [-7, 35, 14]]) p.rect(o.x + x, y + b, w, 1, q[1]); p.flat(o.x + 9, 33 + b, 1.6, 2, q[0]); for (const s of [-1, 1]) vkCurl(p, o.x + s * 15, 31 + b, 3.4, s, '#d99a54');
  if (!o.back) { for (const s of [-1, 1]) if (o.blink || o.happy) p.rect(X + s * 6 - 3, 26 + b, 6, 1, '#3a2030'); else { p.flat(X + s * 6, 25 + b, 4, 4, '#fff4d0'); p.flat(X + s * 6, 25 + b, 2, 2.4, '#3a2030'); p.dot(X + s * 6 - 1, 24 + b, '#ffffff'); } p.poly([[X - 3, 29 + b], [X + 3, 29 + b], [X, 32 + b]], '#e04a42'); p.rect(X - 6, 34 + b, 12, 3, '#5a3030'); for (let i = -5; i < 6; i += 3) p.rect(X + i, 34 + b, 2, 2, '#fff4d0'); penWhiskers(p, X, 31 + b, 8, '#3a2030'); }
  clipEars(p, o.x, 18 + b, 12, '#5a4a78');
}, ['Creak. I mean mew!', 'Hello, fellow kittens.', 'Do cats float? I float.'], 'boop', .7);

MORE_CAFES[11] = {
  name: 'Viking longhouse café', blurb: 'A cozy longhouse by the fjord', W: 600, start: 170,
  jars: ['vk_lingon', 'vk_oats', 'honey', 'milk', 'vk_apple', 'vk_hazel', 'vk_rosehip', 'vk_elder', 'vk_cloud'].map((k, i) => ({ k, x: 238 + i % 3 * 36, y: 42 + Math.floor(i / 3) * 33 })),
  tables: [[72, 204], [150, 258], [296, 264], [436, 258], [510, 204]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [436],
  cauldron: 380, station: 452, counter: { x: 542, l: 484, r: 600 }, homes: { taker: { x: 150, y: 148 }, gather: { x: 206, y: 146 }, mixer: { x: 480, y: 138 }, server: { x: 424, y: 150 }, finisher: { x: 586, y: 138 } },
  blocks: [[10, 114, 192, 10], [332, 114, 96, 14], [482, 114, 118, 15], [198, 162, 196, 22], [0, 240, 66, 30], [546, 252, 54, 18]], door: { x: 228, y: 284 },
  furniture: [{ y: 184, x: 194, top: 132, art: 'vk_hearth' }, { y: 266, x: 546, top: 190, art: 'vk_loom' }],
  lanterns: [[210, 27], [335, 27], [481, 27]], windowLight: [[50, 56, 70], [108, 56, 90], [170, 56, 70]], plants: [[226, 160, 62, '#d9702c'], [296, 160, 70, '#d9702c'], [364, 160, 62, '#d9702c'], [274, 60, 70, '#8a5a3a'], [540, 40, 70, '#7a5a40']],
  recipes: [
    { id: 'vk_fireside', name: 'Fireside Oats', items: ['vk_oats', 'milk', 'honey'], cup: 'mug', top: 'cream', color: '#e8bc78', from: 0 },
    { id: 'vk_applesail', name: 'Apple Longboat', items: ['vk_apple', 'vk_lingon', 'honey'], cup: 'vk_stave', top: 'vk_sail', color: '#f0603c', from: 2 },
    { id: 'vk_hazelhug', name: 'Hazel Hug', items: ['vk_hazel', 'milk', 'honey'], cup: 'vk_boat', top: 'vk_braid', color: '#b8804c', from: 5 },
    { id: 'vk_blanket', name: 'Wool Blanket', items: ['vk_oats', 'vk_oats', 'vk_hazel', 'milk', 'vk_apple'], cup: 'mug', top: 'vk_braid', color: '#f4d8a4', from: 9 },
    { id: 'vk_rosyfjord', name: 'Rosy Fjord', items: ['vk_rosehip', 'vk_rosehip', 'vk_lingon', 'vk_apple', 'honey'], cup: 'vk_funnel', top: 'vk_heather', color: '#ff5f78', from: 13 },
    { id: 'vk_lights', name: 'Midnight Meadow', items: ['vk_elder', 'vk_elder', 'vk_cloud', 'vk_apple', 'vk_lingon', 'milk', 'honey'], cup: 'vk_funnel', top: 'vk_heather', color: '#5fe0a8', from: 18 },
    { id: 'vk_saga', name: 'Saga of Nine Purrs', items: ['vk_oats', 'milk', 'honey', 'vk_lingon', 'vk_apple', 'vk_hazel', 'vk_rosehip', 'vk_elder', 'vk_cloud'], cup: 'vk_boat', top: 'vk_sail', color: '#ffb43c', from: 23 },
  ],
  cups: ['mug', 'vk_stave', 'vk_funnel', 'vk_boat'], tops: ['cream', 'vk_braid', 'vk_sail', 'vk_heather'],
  guests: [cats(VIKING_CLOTHES, 5, ['Purrr...', 'Mew! What a fire!', 'My braids are frosty!', 'Tell me a saga!', 'Land, ho-meow!']), vkTroll, vkPlank],
  shop: ['vk_hazel', 'vk_rosehip', 'vk_elder', 'vk_cloud'],   // ingredients to buy, cheapest first
  crew: {   // the longhouse helper team
    taker: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'coat', c: '#f4e4c4', d: '#ffe4a8' }, hat: 'vk_apron', hatColor: '#3f6fa0', eyes: '#ffd76a' },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'sweater', c: '#d8b888', d: '#fff4dc' }, hat: 'vk_hood', hatColor: '#4f8a5a' },
    mixer: { animal: 'cat', fur: 'brown', pattern: 'tabby', fluff: 1, wear: { k: 'chuba', c: '#a85a4a', d: '#6b4030', e: '#ffe4a8' }, hat: 'vk_beard', hatColor: '#3f5f80', eyes: '#ffc85a' },
    server: { animal: 'cat', fur: 'silver', pattern: 'tabby', fluff: 1, wear: { k: 'stripes', c: '#f4e4c4', d: '#b8443f' }, hat: 'vk_sailor', hatColor: '#b8443f' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'dress', c: '#5a8a8a', d: '#ffe4a8' }, hat: 'vk_weaver', hatColor: '#e0a03c', eyes: '#6fc4ff' },
  },
  paint: () => { const stones = paintLongFire().c, hearth = new Px(204, 58).c; return { room: paintLonghouse(), table: paintLongTable(), cauldron: paintCauldron('#4f5468'), front: paintVikingFront(), vk_stones: stones, vk_rim: paintFireRim(), vk_hearth: hearth, vk_loom: paintLoom(), ...paintFjord() }; },
  view: drawFjord, bar: vikingBar, brew: '#e8a83c',
  live(g, p, t) { vkFire(t); },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 9 + x) > 0 ? 1 : 0; p.flat(x, y + 1, 4, 1.6, '#8a5236'); p.rect(x - 1, y - 4, 3, 5, '#ffe8b0').rect(x + 1, y - 4, 1, 5, '#e0b878'); p.rect(x, y - 8 - f, 1, 4 + f, '#ffb03a').rect(x, y - 6, 1, 2, '#fff8d0'); },      // a beeswax candle
  // a stone bowl lamp hanging on three chains
  drawLamp(p, x, y, s, t) { for (let i = 0; i < 12; i++) p.dot(x - i * .5 + s, y + i, '#d8d0dc').dot(x + i * .5 + s, y + i, '#d8d0dc'); p.ball(x + s, y + 14, 8, 4, '#8f8ca4', .3); p.flat(x + s, y + 12, 7, 1.8, '#4a4058'); const f = Math.round(Math.sin((t || 0) * 8 + x) * 1.2); p.poly([[x + s - 3, y + 12], [x + s + 3, y + 12], [x + s, y + 4 - f]], '#ff9a34'); p.rect(x + s - 1, y + 8, 2, 4, '#fff0a8'); },
  // sparks and thin smoke rise from the long fire
  air(g, p, t) { for (let i = 0; i < 14; i++) { const a = (t * (.16 + i % 3 * .05) + i * .37) % 1; g.globalAlpha = (1 - a) * .9; p.rect([226, 296, 364][i % 3] + Math.sin(a * 7 + i * 2) * 14, 160 - a * 70, 1 + i % 2, 1, i % 3 ? '#ffc05a' : '#fff0b0'); } for (let i = 0; i < 6; i++) { const a = (t * .12 + i / 6) % 1; g.globalAlpha = (1 - a) * .1; p.flat([228, 298, 366][i % 3] + Math.sin(a * 4 + i) * 8, 148 - a * 100, 4 + a * 8, 3 + a * 5, '#e8dcf0'); } g.globalAlpha = 1; },
  ambient: '#a494b0', warm: .85, sky: '#a8d8e8', floor: '#8a6058', lampLight: '#ffa840', lampGlow: .26, fly: null,
  rush: { come: 'Rush hour! A big longboat is here.', go: 'The longboat is sailing home. Great work!', fx: 'horn' },
  // a slow lyre tune, with waves on the shore, a crackling fire, gulls and a creaking boat
  sound: { chords: [[50, 57, 62], [48, 55, 64], [45, 52, 60], [50, 57, 65], [53, 60, 65], [48, 55, 60]], scale: [62, 64, 65, 67, 69, 72, 74, 76, 77], step: .36, every: 8, arp: true, lead: ['triangle', 1.3, .05], busy: [.5, .14], wind: .05,
    nature(S, A, t, b) { if (b % 16 === 2) wave(S, A, t, 220, 900, 5, .08); if (Math.random() < .5) S.hiss('nature', t + Math.random() * .25, .03 + Math.random() * .04, .1, 900 + Math.random() * 2000, 2); if (b % 24 === 13 && Math.random() < .6) for (let i = 0; i < 3; i++) S.tone('nature', 1350, t + i * .27, .2, .01, 'triangle', 900); if (b % 32 === 20) S.tone('nature', 130, t, .5, .02, 'triangle', 175); } },
};
