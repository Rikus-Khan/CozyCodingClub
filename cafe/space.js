'use strict';
/* Cat Potion Café: café 6, a cozy space station that circles the Earth. */

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  comet(p) { for (let i = 0; i < 11; i++) p.flat(17 - i * .7, 3 + i * .7, 1 + i * .3, 1 + i * .3, ['#6fc8ff', '#a8e4ff', '#e8faff'][i % 3]); p.ball(7, 13, 5.4, 5.4, '#c8f0ff', .6); p.rect(4, 10, 2, 2, '#ffffff').rect(8, 15, 2, 1, '#6fa8d8'); },
  moondust(p) { p.ball(10, 14, 8, 5, '#5f6a90', .3); p.flat(10, 11, 7, 2.6, '#3a4468'); for (let i = 0; i < 7; i++) p.flat(10, 11 - i * .9, 6 - i * .85, 1.6, ramp('#c8ccdc')[i > 3 ? 4 : 2]); for (const [x, y] of [[4, 4], [15, 3], [17, 7]]) p.rect(x, y, 1, 1, '#ffffff'); p.rect(6, 14, 8, 2, '#8fd8ff'); },
  sprout(p) { p.rect(5, 13, 10, 6, '#e8eef8').rect(5, 13, 10, 1, '#ffffff').rect(13, 13, 2, 6, '#a8b4d0').rect(7, 15, 4, 2, '#6fc4ff'); p.rect(9, 7, 2, 6, '#7fc05a'); leafShape(p, 9, 8, -.75, -.35, '#6fd05a'); leafShape(p, 11, 7, .75, -.45, '#8fe06a'); },
  cocoacube(p) { for (const [x, y] of [[2, 8], [10, 10], [6, 2]]) { p.rect(x, y, 8, 8, '#7a4a38').rect(x, y, 8, 2, '#b87a58').rect(x, y, 1, 8, '#a0664a').rect(x + 7, y + 1, 1, 7, '#4a2c2a').rect(x + 3, y + 3, 3, 3, '#8f5a42'); } },
  nebula(p) { for (const [x, y, r, c] of [[7, 8, 5, '#c86ff0'], [13, 9, 5, '#6f8aff'], [10, 5, 4, '#ff8fd0'], [10, 12, 4.4, '#8fd8ff']]) p.ball(x, y, r, r, c, .4); p.rect(9, 15, 2, 5, '#fff4e4'); for (const [x, y] of [[6, 6], [13, 5], [11, 10], [15, 11]]) p.dot(x, y, '#ffffff'); },
  sunseed(p) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; p.ball(10 + Math.cos(a) * 6.4, 10 + Math.sin(a) * 6.4, 2.4, 2.4, '#ffc83f', .4); } p.ball(10, 10, 5, 5, '#8a5a3a', .1); for (const [x, y] of [[8, 8], [11, 8], [9, 11], [12, 11]]) p.rect(x, y, 1, 2, '#e8c08a'); },
  freezeberry(p) { for (const [x, y] of [[6, 13], [14, 13], [10, 7]]) { p.ball(x, y, 4.2, 4.6, '#ff6f8f', .3); for (const [a, b] of [[-1, 0], [1, 1], [0, -2], [2, -1]]) p.dot(x + a, y + b, '#ffe08a'); p.rect(x - 2, y - 5, 5, 1, '#8fe0a8'); } for (const [x, y] of [[3, 6], [17, 7], [10, 18]]) p.rect(x - 1, y, 3, 1, '#d8f8ff').rect(x, y - 1, 1, 3, '#d8f8ff'); },
  ringcookie(p) { p.ball(10, 10, 5.4, 5.4, '#ffca7a', .3); p.rect(5, 8, 11, 1, '#e09a4a').rect(5, 12, 11, 1, '#e09a4a'); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, y = Math.sin(a) * 3; if (y < -1 && Math.abs(Math.cos(a)) < .6) continue; p.rect(10 + Math.cos(a) * 9 - .5, 10 + y - Math.cos(a) * 2.4, 2, 2, i % 5 ? '#ff9cc8' : '#fff0f8'); } },
  rocketcookie(p) { p.poly([[10, 0], [14, 6], [14, 14], [6, 14], [6, 6]], '#f4e0b8'); p.poly([[10, 0], [14, 6], [6, 6]], '#ef5a5a'); p.poly([[6, 10], [2, 16], [6, 15]], '#ef5a5a'); p.poly([[14, 10], [18, 16], [14, 15]], '#d9485a'); p.flat(10, 9, 2.4, 2.4, '#5fb8e8'); p.rect(8, 15, 4, 2, '#ffb04a').rect(9, 17, 2, 2, '#ffe08a'); },
});
Object.assign(MORE_NAMES, { comet: 'comet ice', moondust: 'moon sugar', sprout: 'space basil', cocoacube: 'cocoa cubes', nebula: 'nebula fluff', sunseed: 'sunflower seeds', freezeberry: 'frozen strawberries', ringcookie: 'a planet cookie', rocketcookie: 'a rocket cookie', zerog: 'space cup' });

/* ───────── The view: Earth, turning slowly below ───────── */
// Paints a long strip of Earth that wraps around, then bends it into a ball
function paintEarth() {
  const w = 512, h = 150, strip = new Px(w, h), R = seeded(2026), waves = []; for (let i = 0; i < 9; i++) waves.push([1 + Math.floor(R() * 6), (R() - .5) * .09, R() * TAU, 1 / (1 + i * .28)]);
  const land = (x, y) => waves.reduce((a, [k, m, o, s]) => a + Math.sin(x / w * TAU * k + y * m + o) * s, 0) + Math.sin(x / w * TAU * 17 + y * .3) * .25 + Math.sin(x / w * TAU * 29 - y * .23) * .18;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = land(x, y), cold = Math.abs(y - 75) / 75, j = (x + y) & 1 ? .08 : -.08; let c; if (cold + n * .05 > .88) c = '#f4faff'; else if (n + j > .8) c = cold > .55 ? '#7a9a68' : n > 1.7 ? '#d9b878' : n > 1.2 ? '#8fb060' : '#5fa055'; else if (n + j > .62) c = '#e0cc90'; else c = n + j > .25 ? '#3f9fd8' : n + j > -.5 ? '#2a7cc8' : '#1f62b0'; strip.dot(x, y, c); }
  const clouds = new Px(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = Math.sin(x / w * TAU * 5 + y * .11) + Math.sin(x / w * TAU * 9 - y * .19 + 2) * .8 + Math.sin(x / w * TAU * 14 + y * .31 + 4) * .6 + Math.sin(x / w * TAU * 3 + y * .06) * .6; if (n > 1.25 + ((x + y) & 1 ? .15 : 0)) clouds.dot(x, y, n > 1.7 ? '#ffffff' : '#d8e8f8'); }
  const wide = c => { const o = new Px(w * 2, h); o.g.drawImage(c, 0, 0); o.g.drawImage(c, w, 0); return o.c; };
  const stars = new Px(520, 120); fade(stars, 0, 0, 520, 120, ['#070a24', '#0b1034', '#141646']); for (let i = 0; i < 90; i++) { const x = R() * 520, y = R() * 120; stars.g.globalAlpha = .06; stars.ball(x, 34 + Math.sin(x / 70) * 22 + (R() - .5) * 34, 13, 8, R() > .5 ? '#a86af0' : '#5f7af8', .5); } stars.g.globalAlpha = 1; for (let i = 0; i < 330; i++) stars.dot(R() * 520, R() * 120, ['#ffffff', '#a8c8ff', '#ffe8b8', '#6f7ab8'][Math.floor(R() * 4)]);
  return { stars: stars.c, earth: wide(strip.c), clouds: wide(clouds.c) };
}
const GLOBE = { x: 292, y: 150, r: 118 };
const globe = document.createElement('canvas'); globe.width = 240; globe.height = 92; let globeTurn = -1;
// Bends the strip: each row of the ball shows a different amount of the strip
function turnEarth(t) {
  const n = Math.floor(t * 5); if (n === globeTurn) return; globeTurn = n; const c = globe.getContext('2d'), r = GLOBE.r; c.imageSmoothingEnabled = false; c.clearRect(0, 0, 240, 92);
  for (let y = 0; y < 92; y++) { const k = 1 - y / r; if (k >= 1) continue; const half = Math.sqrt(1 - k * k) * r, row = Math.min(149, 18 + y * .9); for (const [src, sp] of [[art.earth, 1], [art.clouds, 1.5]]) for (let s = 0; s < 12; s++) { const a = Math.asin(-1 + s / 6), b = Math.asin(-1 + (s + 1) / 6), u = 128 + a / Math.PI * 256, v = (b - a) / Math.PI * 256; c.drawImage(src, (u + n * sp * .2) % 512, row, v, 1, Math.round(120 - half + s / 6 * half), y, Math.ceil(half / 6) + 1, 1); } }
  c.globalCompositeOperation = 'source-atop'; const q = c.createLinearGradient(30, 0, 220, 92); q.addColorStop(0, '#ffffff30'); q.addColorStop(.45, '#0a103000'); q.addColorStop(1, '#070a28d0'); c.fillStyle = q; c.fillRect(0, 0, 240, 92); c.globalCompositeOperation = 'source-over';
}
function drawOrbit(g, p, t, ship) {
  g.save(); g.beginPath(); g.rect(52, 6, 440, 74); g.clip(); g.drawImage(art.stars, 20 + far(0), 0); for (let i = 0; i < 26; i++) if (Math.sin(t * 1.6 + i * 2.1) > .4) p.dot(60 + (i * 67) % 430 + far(0), 8 + (i * 29) % 66, '#ffffff');
  const mx = 214 + far(.05); p.ball(mx, 26, 8, 8, '#e4e4ec', .5); p.flat(mx - 2, 24, 1.8, 1.5, '#b4b4c4'); p.flat(mx + 3, 29, 1.5, 1.2, '#b4b4c4');
  const X = GLOBE.x + far(.12); glow(g, X, GLOBE.y, GLOBE.r + 15, '#5fb0ff', .85); p.flat(X, GLOBE.y, GLOBE.r + 2, GLOBE.r + 2, '#8fd8ff'); turnEarth(t); g.drawImage(globe, Math.round(X - 120), GLOBE.y - GLOBE.r);
  // city lights sparkle on the night side
  for (let i = 0; i < 18; i++) { const x = X + 44 + (i * 17) % 58, y = 66 + (i * 7) % 14; if (Math.hypot(x - X, y - GLOBE.y) < GLOBE.r - 4) p.dot(x, y, i % 3 ? '#ffd98a' : '#fff4d0'); }
  const s = (t * .5) % 7; if (s < 1) for (let i = 0; i < 14; i++) { g.globalAlpha = 1 - i / 14; p.rect(420 - s * 150 + i * 2 + far(.05), 10 + s * 24 - i * .4, 2, 1, '#ffffff'); } g.globalAlpha = 1;
  // a satellite, and a shuttle for rush hour
  const a = 60 + (t * 6) % 480 + far(.25), b = 22 + Math.sin(t * .2) * 6; p.rect(a - 12, b - 2, 9, 5, '#3f6fd0').rect(a + 4, b - 2, 9, 5, '#3f6fd0').rect(a - 8, b - 2, 1, 5, '#a8c8ff').rect(a + 8, b - 2, 1, 5, '#a8c8ff').rect(a - 3, b - 3, 7, 7, '#e8d8a8').rect(a - 3, b - 3, 7, 1, '#fff8e0').rect(a, b - 6, 1, 3, '#ffffff').dot(a, b - 7, Math.sin(t * 5) > 0 ? '#ff5a5a' : '#8a2a3a');
  if (ship > 0) { const x = 520 - ship * 150 + far(.35), y = 40 + Math.sin(t) * 1.5; glow(g, x + 34, y, 18, '#6fd0ff', .7); p.poly([[x + 6, y - 6], [x + 28, y - 20], [x + 32, y - 4]], '#c8d4ec'); p.ball(x, y, 32, 9, '#f4f8ff', .4); p.rect(x - 14, y + 3, 40, 2, '#ef6a5a'); p.flat(x - 20, y - 2, 6, 3.4, '#3f5a90'); for (let i = 0; i < 4; i++) p.rect(x - 6 + i * 7, y - 3, 4, 3, '#ffe08a'); }
  g.restore();
}

/* ───────── The room ───────── */
function paintStationRoom() {
  const W = 580, p = new Px(W, 270), R = seeded(64), wall = 114;
  // soft padded wall panels
  p.rect(0, 0, W, wall, '#aeb9d4'); for (let y = 0, r = 0; y < wall; y += 23, r++) for (let x = -(r % 2) * 22; x < W; x += 44) { p.rect(x, y, 43, 22, '#cfd8ea').rect(x + 1, y, 41, 1, '#f4f8ff').rect(x, y + 21, 43, 1, '#94a0c4').rect(x + 42, y + 1, 1, 21, '#a4b0d0').rect(x + 3, y + 3, 37, 16, '#d8e0f0'); if (R() > .72) p.rect(x + 6, y + 14, 8, 2, ['#ff9a6a', '#6fc4ff', '#8fd8a0'][Math.floor(R() * 3)]); }
  // floor grid, round carpet with orbits
  for (let y = wall, r = 0; y < 270; y += 26, r++) for (let x = -(r % 2) * 26; x < W; x += 52) { const q = R() > .5 ? '#8f9cc4' : '#8592bc'; p.rect(x, y, 51, 25, q).rect(x, y, 51, 1, '#b8c4e4').rect(x, y + 24, 51, 1, '#6a78a8').rect(x + 51, y, 1, 26, '#5a6898').rect(x, y + 25, 52, 1, '#5a6898'); for (const [a, b] of [[3, 3], [46, 3], [3, 20], [46, 20]]) p.rect(x + a, y + b, 2, 2, '#6a78a8'); }
  p.flat(290, 208, 128, 43, '#2f3a78'); p.flat(290, 207, 125, 41, '#4a58a8'); p.flat(290, 207, 121, 39, '#27306a'); for (const [r, c] of [[104, '#6f80d8'], [74, '#8f7ae0'], [44, '#6f80d8']]) for (let i = 0; i < 140; i++) { const a = i / 140 * TAU; p.dot(290 + Math.cos(a) * r, 207 + Math.sin(a) * r * .32, i % 6 < 4 ? c : '#27306a'); } p.ball(290, 207, 17, 9, '#ffc84a', .4); p.ball(350, 199, 7, 4, '#ff8a6a', .3); p.ball(208, 223, 10, 5.4, '#5fc8c0', .3); p.ball(376, 226, 8, 4.4, '#c88af0', .3); for (let i = 0; i < 60; i++) { const a = R() * TAU, d = Math.sqrt(R()) * 116; p.dot(290 + Math.cos(a) * d, 207 + Math.sin(a) * d * .32, '#c8d0ff'); }
  // the big seven-sided lookout window and two portholes
  const six = d => [[212 - d, 42], [234 - d * .6, 9 - d], [350 + d * .6, 9 - d], [372 + d, 42], [350 + d * .6, 75 + d], [234 - d * .6, 75 + d]]; p.poly(six(9), '#5a6898'); p.poly(six(8), '#e8eefa'); p.poly(six(4), '#98a6cc'); p.poly(six(2), '#4a5688'); hole(p, () => p.poly(six(0), '#000000')); for (const [x0, x1] of [[234, 262], [350, 322]]) for (let y = 9; y < 75; y++) { const k = Math.abs(y - 42) / 33, x = x1 + (x0 - x1) * k; p.rect(x, y, 3, 1, '#c8d4ec').rect(x, y, 1, 1, '#ffffff').rect(x + 2, y, 1, 1, '#6a78a8'); } for (const [x, y] of [[212, 42], [234, 8], [350, 8], [372, 42], [350, 76], [234, 76]]) p.ball(x, y, 3, 3, '#ffb86a', .3);
  for (const x of [78, 440]) { p.flat(x, 36, 26, 26, '#5a6898'); p.ball(x, 36, 25, 25, '#e0e8f8', .4); p.flat(x, 36, 20, 20, '#4a5688'); hole(p, () => p.flat(x, 36, 18, 18, '#000000')); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; p.rect(x + Math.cos(a) * 22, 36 + Math.sin(a) * 22, 2, 2, '#7a88b4'); } }
  // jar lockers at both ends, and a glowing shelf under the window
  for (const l of [6, 526]) { p.rect(l, 8, 48, 108, '#5f70a4').rect(l, 8, 48, 2, '#b8c8ec').rect(l, 8, 2, 108, '#a8b8e0').rect(l + 46, 8, 2, 108, '#46548a'); for (const y of [42, 75, 108]) p.rect(l + 4, y - 30, 40, 31, '#2a3566').rect(l + 4, y, 40, 3, '#6fe0ff').rect(l + 4, y, 40, 1, '#e0fcff'); }
  p.rect(236, 80, 114, 32, '#2a3566').rect(234, 112, 118, 4, '#5f70a4').rect(234, 111, 118, 2, '#6fe0ff').rect(234, 80, 2, 34, '#a8b8e0').rect(350, 80, 2, 34, '#46548a');
  // cauldron pod with a heating plate
  p.rect(100, 56, 80, 66, '#7a88b4'); p.ball(140, 62, 40, 30, '#c8d4ec', .3); p.rect(100, 62, 80, 58, '#b8c6e2').rect(100, 62, 2, 58, '#eaf2ff').rect(177, 62, 3, 58, '#8090bc'); p.flat(140, 84, 32, 33, '#6a78a8'); p.flat(140, 85, 29, 31, '#1a2148'); p.rect(111, 85, 58, 34, '#1a2148'); p.rect(94, 118, 92, 6, '#7a88b4').rect(94, 118, 92, 1, '#e0eaff').rect(94, 123, 92, 1, '#46548a'); for (let i = 0; i < 5; i++) p.rect(104 + i * 15, 40, 8, 4, ['#ff7a6a', '#ffd05a', '#7fe08a', '#6fc4ff', '#c88af0'][i]);
  // counter with cups and a little screen
  counterBox(p, 384, 520, '#f4f8ff', '#ff9a6a', 22); p.rect(388, 103, 128, 3, '#fff0d8'); [['zerog', 398, 17], ['flask', 418, 17]].forEach(([k, x, h], i) => drawCup(p.g, k, x, 88, h, .6, i ? '#ff8fc8' : '#6fd0ff', [], 0, .8)); p.g.drawImage(icon('ringcookie'), 430, 69); p.g.drawImage(icon('rocketcookie'), 452, 68); p.rect(480, 64, 34, 22, '#5f70a4').rect(482, 66, 30, 18, '#16204a'); for (let i = 0; i < 28; i++) p.rect(483 + i, 75 + Math.sin(i / 3) * 5, 1, 2, '#7ff0c0'); p.g.drawImage(icon('heart'), 502, 66, 9, 9); p.rect(494, 86, 6, 3, '#5f70a4');
  // light strips, hanging plants, cables
  p.rect(0, 0, W, 5, '#6a78a8').rect(0, 4, W, 2, '#f0faff'); p.rect(0, wall - 3, W, 4, '#6a78a8').rect(0, wall - 3, W, 1, '#6fe0ff'); for (const [x, y] of [[382, 6], [516, 6], [196, 6]]) { const q = seeded(x); p.rect(x - 7, y, 14, 7, '#f4f8ff').rect(x - 7, y + 6, 14, 1, '#94a0c4').rect(x - 3, y + 2, 6, 2, '#ffb86a'); for (let k = 0; k < 4; k++) for (let i = 0; i < 12 + q() * 16; i++) { const X = x - 6 + k * 4 + Math.sin(i / 4 + k) * 2; p.dot(X, y + 7 + i, '#4f9a5a'); if (i % 4 === 2) p.ball(X + (i % 8 > 4 ? 2 : -2), y + 7 + i, 2, 1.6, '#7fd070', .2); } }
  // garden box, a floaty cat-toy planet set and a tool case
  p.rect(6, 246, 58, 20, '#e8eefa').rect(6, 246, 58, 2, '#ffffff').rect(6, 264, 58, 2, '#94a0c4').rect(10, 251, 50, 3, '#ff8fe0'); for (let i = 0; i < 7; i++) { leafShape(p, 12 + i * 8, 246, -.35, -1.2, '#6fd05a'); leafShape(p, 14 + i * 8, 246, .4, -1, '#8fe06a'); } for (const x of [22, 46]) p.ball(x, 238, 3, 3, '#ff6a5a', .3);
  p.rect(520, 250, 46, 17, '#ff9a6a').rect(520, 250, 46, 2, '#ffd0b0').rect(520, 265, 46, 2, '#b85a48').rect(534, 245, 18, 5, '#5f70a4').rect(537, 247, 12, 3, '#8592bc').rect(538, 256, 10, 6, '#fff4e4');
  p.rect(254, 256, 72, 14, '#5f70a4').rect(256, 258, 68, 12, '#c8d4ec').rect(256, 258, 68, 1, '#ffffff'); for (let i = 0; i < 6; i++) p.poly([[258 + i * 11, 270], [264 + i * 11, 262], [269 + i * 11, 262], [263 + i * 11, 270]], '#ffb84a');
  here.jars.forEach(j => paintJar(p, j, '#ff9a6a')); return p.c;
}
function paintHoverTable() {
  const p = new Px(56, 40); p.flat(28, 36, 12, 2.6, '#4a5688'); p.flat(28, 35, 9, 1.6, '#6fe0ff'); p.rect(26, 27, 5, 7, '#8fd8ff').rect(27, 27, 2, 7, '#eafcff'); p.flat(28, 24, 25, 6, '#7a88b4'); p.flat(28, 21, 25, 6.4, '#a8b8dc'); p.flat(28, 20, 25, 6, '#f4f8ff'); p.flat(28, 20, 20, 4.4, '#d8e4f8'); p.flat(28, 20, 17, 3.4, '#f4f8ff'); p.rect(41, 15, 5, 5, '#5f70a4'); return p.outline().c;
}
function paintCabinFront() {              // cables and a floating plant tip close to the camera
  const p = new Px(660, 270); for (const [x0, x1, d, c] of [[-10, 210, 10, '#28315e'], [470, 680, 9, '#28315e'], [30, 150, 6, '#7a3a48']]) for (let x = x0; x < x1; x++) { const y = Math.sin((x - x0) / (x1 - x0) * Math.PI) * d; p.rect(x, y, 1, 3, c); } return p.c;
}
function spaceBar(g2, w, h, t) {
  const p = new Px(g2); ['#070a24', '#0b1034', '#141646'].forEach((c, i) => p.rect(0, i * 38, w, 38, c)); for (let i = 0; i < 60; i++) p.dot((i * 71) % w, (i * 37) % 110, i % 7 === Math.floor(t * 2) % 7 ? '#ffffff' : '#7a8ad0'); g2.drawImage(globe, 0, 44); p.rect(0, 112, w, 38, '#d8e0f0').rect(0, 112, w, 3, '#ffffff').rect(0, 117, w, 2, '#6fe0ff'); for (let i = 8; i < w; i += 40) p.rect(i, 128, 24, 10, '#c0cce4').rect(i, 128, 24, 1, '#94a0c4'); return p;
}

/* ───────── Who comes by ───────── */
const SPACE_CLOTHES = [
  () => ({ wear: { k: 'astro', c: '#f4f8ff', d: any('#ff7a4a', '#4f8fe8', '#5fc08a') }, hat: any('none', 'headset') }), () => ({ wear: { k: 'astro', c: any('#ff9a4a', '#f4f8ff'), d: any('#4f8fe8', '#ef5a6a') }, hat: any('headset', 'none') }),
  () => ({ wear: { k: 'flight', c: any('#3f6fd0', '#4a5a90'), d: any('#ffd05a', '#ff8a5a') }, hat: any('headset', 'cap', 'none'), hatColor: '#3f5ab0' }), () => ({ wear: { k: 'flight', c: any('#ff8a4a', '#e85a6a'), d: '#6fe0ff' }, hat: any('headset', 'none') }),
  () => ({ wear: { k: 'cardigan', c: any('#e8eefa', '#8f7ad0'), d: '#6fc4ff', e: '#ff9a6a' }, hat: any('glasses', 'none') }),
];
const alien = blender('alien', (p, o) => {
  const y = o.bob, c = '#7fdc5a'; p.ball(o.x - 5, 63 + Math.min(0, o.step), 4, 2.6, '#5fb84a'); p.ball(o.x + 5, 63 - Math.max(0, o.step), 4, 2.6, '#5fb84a'); p.ball(o.x, 55 + y, 8.5, 8, '#c8a8f8', .3); p.rect(o.x - 7, 57 + y, 14, 2, '#8f6ad0').rect(o.x - 1, 57 + y, 3, 2, '#ffe08a'); for (const s of [-1, 1]) p.ball(o.x + s * 9, 54 + y + s * o.step, 2.4, 4.4, c);
  for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) p.rect(o.x + s * (12 + i * .5), 25 + y - i, 2, 1, '#5fb84a'); p.ball(o.x + s * 17, 14 + y, 2.8, 2.8, '#ffe85a', .7); } p.ball(o.x, 35 + y, 17, 13, c, .3); p.flat(o.x - 6, 26 + y, 4, 1.6, '#d8ffb0');
  if (!o.back) { const X = o.x + o.side; if (o.blink || o.happy) { for (const [a, b] of [[-9, 36], [8, 36], [0, 31]]) p.rect(X + a - 2, b + y, 5, 1, '#1f2a50'); } else for (const [a, b, r] of [[-9, 36, 4], [8, 36, 4], [0, 31, 3.4]]) { p.flat(X + a, b + y, r, r + .6, '#ffffff'); p.flat(X + a, b + .5 + y, r * .55, r * .7, '#1f2a50'); p.dot(X + a - 1, b - 1 + y, '#ffffff'); } p.rect(X - 4, 42 + y, 2, 1, '#2f5a2a').rect(X - 2, 43 + y, 5, 1, '#2f5a2a').rect(X + 3, 42 + y, 2, 1, '#2f5a2a'); penWhiskers(p, X, 41 + y, 10, '#2f5a2a'); }
  clipEars(p, o.x, 24 + y, 10, '#ff8a5a');
}, ['Meow, fellow cats!', 'Zorp... er, mew!', 'Take me to your milk!'], 'boop');

MORE_CAFES[6] = {
  name: 'Space station café', blurb: 'Floating high above planet Earth', W: 580, start: 290,
  jars: [['comet', 30, 42], ['moondust', 30, 75], ['nebula', 30, 108], ['sprout', 256, 111], ['milk', 293, 111], ['citrus', 330, 111], ['cocoacube', 550, 42], ['star', 550, 75], ['freezeberry', 550, 108]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[80, 200], [176, 254], [290, 212], [404, 254], [500, 202]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [404],
  cauldron: 140, station: 208, counter: { x: 450, l: 384, r: 520 }, homes: { taker: { x: 340, y: 156 }, gather: { x: 60, y: 146 }, mixer: { x: 234, y: 138 }, server: { x: 400, y: 146 }, finisher: { x: 494, y: 140 } },
  blocks: [[96, 114, 88, 14], [384, 114, 136, 15]], door: { x: 290, y: 284 }, lanterns: [], windowLight: [[292, 45, 110], [78, 36, 50], [440, 36, 50]], plants: [[293, 98, 60, '#5fb8e0'], [30, 70, 60, '#5f98d0'], [550, 70, 60, '#5f98d0'], [36, 244, 40, '#e07ac8'], [290, 206, 90, '#7a7ac8']],
  recipes: [
    { id: 'orbitlatte', name: 'Orbit Latte', items: ['milk', 'moondust', 'cocoacube'], cup: 'zerog', top: 'cream', color: '#c99a7a', from: 0 },
    { id: 'cometcooler', name: 'Comet Cooler', items: ['comet', 'citrus', 'sprout'], cup: 'flask', top: 'stardust', color: '#6fe0e8', ice: 2, from: 2 },
    { id: 'nebulamilk', name: 'Nebula Shake', items: ['nebula', 'milk', 'freezeberry'], cup: 'zerog', top: 'ringcookie', color: '#d88af8', from: 5 },
    { id: 'liftoff', name: 'Lift-Off Punch', items: ['freezeberry', 'freezeberry', 'citrus', 'star', 'comet'], cup: 'bottle', top: 'rocketcookie', color: '#ff6f7a', ice: 2, from: 9 },
    { id: 'moonmocha', name: 'Moonwalk Mocha', items: ['moondust', 'moondust', 'cocoacube', 'cocoacube', 'milk'], cup: 'mug', top: 'ringcookie', color: '#a8a0b8', from: 13 },
    { id: 'aurora', name: 'Northern Lights', items: ['sprout', 'sprout', 'nebula', 'nebula', 'comet', 'star', 'moondust'], cup: 'flask', top: 'stardust', color: '#5ff0a8', from: 18 },
    { id: 'bluemarble', name: 'Little Blue Planet', items: ['comet', 'moondust', 'star', 'sprout', 'milk', 'citrus', 'cocoacube', 'nebula', 'freezeberry'], cup: 'zerog', top: 'rocketcookie', color: '#4f9cff', from: 23 },
  ],
  cups: ['zerog', 'flask', 'bottle', 'mug'], tops: ['cream', 'stardust', 'ringcookie', 'rocketcookie'], guests: [cats(SPACE_CLOTHES, 5, ['Purrr...', 'Mew! Earth!', 'Hello, moon!', 'Floaty paws!']), alien],
  paint: () => ({ room: paintStationRoom(), table: paintHoverTable(), cauldron: paintCauldron('#5f70b0'), front: paintCabinFront(), ...paintEarth() }), view: drawOrbit, bar: spaceBar, fire: 'plate', plate: '#6fe0ff', brew: '#8f9cff',
  live(g, p, t) { for (let i = 0; i < 6; i++) p.rect(388 + i * 9, 108 + (i & 1) * 6, 3, 3, Math.sin(t * 2 + i * 1.7) > 0 ? ['#7fe08a', '#ffe08a', '#6fe0ff'][i % 3] : '#c8705a'); p.rect(483 + (t * 9) % 28, 67, 1, 16, '#c8ffe8'); },
  drawCandle(p, x, y, t) { p.rect(x - 1, y - 5, 3, 5, '#aef4ff').rect(x - 1, y - 5, 1, 5, '#ffffff'); },
  // a few little things float around the room
  air(g, p, t) { [['star', 128, 158], ['ringcookie', 366, 146], ['cocoacube', 236, 238], ['citrus', 470, 156]].forEach(([k, x, y], i) => { const X = x + Math.sin(t * .23 + i * 2) * 26, Y = y + Math.sin(t * .5 + i) * 7; g.save(); g.globalAlpha = .9; g.translate(Math.round(X), Math.round(Y)); g.rotate(Math.round((t * .25 + i) * 4) / 4 * Math.PI / 2 % TAU); g.drawImage(icon(k), -6, -6, 12, 12); g.restore(); }); },
  ambient: '#c2bcd4', warm: .6, sky: '#a8c0f0', floor: '#7888c0', fireLight: '#6fb8e8', candleLight: '#7fe8ff', candlePool: '#6f98c8', lampGlow: .2, fly: null,
  rush: { come: 'Rush hour! A shuttle is docking.', go: 'The shuttle is flying home. Phew, great work!', fx: 'boop' },
  sound: { chords: [[48, 55, 62, 64], [45, 52, 59, 64], [53, 60, 64, 67], [50, 57, 62, 66]], scale: [67, 69, 71, 74, 76, 79, 81, 83], step: .27, every: 16, arp: true, lead: ['sine', 1.3, .045], busy: [.3, .1], wind: .02,
    nature(S, A, t, b) { if (b % 16 === 0) { S.tone('nature', 65, t, 4.6, .05, 'triangle'); S.tone('nature', 98, t, 4.6, .02, 'sine'); } if (b % 32 === 21 && Math.random() < .7) { S.tone('nature', 1250, t, .08, .012); S.tone('nature', 1570, t + .13, .1, .012); } } },
};
