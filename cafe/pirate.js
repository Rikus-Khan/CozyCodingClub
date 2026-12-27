'use strict';
/* Cat Potion Café: café 10, a cozy captain's cabin at the back of a pirate ship. */

/* ───────── Ingredients, toppings and cups. Everything here starts with pi_ so it never clashes with another café ───────── */
Object.assign(ICONS, {
  pi_banana(p) { for (const [ox, oy, c] of [[2, -2, '#e8b030'], [0, 0, '#ffd23f']]) for (let i = 0; i < 17; i++) { const k = i / 16, x = 4 + k * 12 + ox * .6, y = 5 + Math.sin(k * Math.PI * .62) * 11 - k * 1.5 + oy, w = 1.5 + Math.sin(k * Math.PI) * 2; p.ball(x, y, w, w, c, .4); } p.rect(3, 2, 3, 4, '#8a6a34').rect(3, 2, 2, 1, '#c9a050'); p.rect(16, 12, 2, 2, '#6b4a34'); for (let i = 0; i < 7; i++) p.dot(6 + i, 11 + i * .5, '#fff0a0'); },
  pi_lime(p) { p.ball(7, 8, 6, 5.4, '#5fb83f', .2); p.rect(1, 8, 2, 1, '#3f8a34').rect(4, 5, 3, 1, '#d0f090'); p.flat(12.5, 13, 6.6, 6.2, '#4f9f3a'); p.flat(12.5, 13, 5.6, 5.2, '#f0fad0'); p.flat(12.5, 13, 4.7, 4.3, '#a8e05a'); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; for (let j = -4; j <= 4; j++) p.dot(12 + Math.cos(a) * j, 12.5 + Math.sin(a) * j, '#f0fad0'); } },
  pi_pineapple(p) { p.ball(10, 13, 5.6, 6.6, '#f5b02e', .2); p.atop(() => { for (let i = -20; i < 24; i += 4) for (let j = 0; j < 14; j++) p.dot(i + j, 6 + j, '#b8702a').dot(20 - i - j, 6 + j, '#b8702a'); }); for (const [x, y] of [[8, 9], [6, 13], [10, 13], [8, 17]]) p.dot(x, y, '#fff0a0'); for (const [dx, dy] of [[-.7, -.3], [.7, -.3], [-.4, -.65], [.4, -.65], [0, -.75]]) leafShape(p, 10, 7, dx, dy, '#4fa850'); },
  pi_mango(p) { p.ball(9.5, 11.5, 7.4, 6.4, '#ffa62e', .2); p.ball(6.5, 9.5, 4, 3.6, '#ff6f4a', .5); p.ball(13, 14, 4, 3.2, '#ffc84a', .2); p.rect(5, 7, 3, 1, '#ffe0b8').rect(4, 8, 1, 2, '#ffe0b8'); p.rect(12, 3, 1, 4, '#7a5a3a'); leafShape(p, 13, 4, .6, .1, '#5fae52'); },
  pi_vanilla(p) { for (const [x, s] of [[3, .02], [7, .06], [11, .1]]) for (let i = 0; i < 18; i++) p.rect(x + i * s * 1.4 + Math.sin(i / 5) * 1.4, 19 - i, 2, 1, '#5a3428').rect(x + i * s * 1.4 + Math.sin(i / 5) * 1.4, 19 - i, 1, 1, '#a06a48'); p.rect(3, 6, 13, 2, '#d9486f').rect(3, 6, 13, 1, '#ff9ab4'); petals(p, 13.5, 14, 5, 3.4, 2.4, '#fff4d0', '#ffc93f'); },
  pi_doubloon(p) { for (const [x, y] of [[6, 15], [14, 15], [10, 7]]) { p.ball(x, y, 5, 4.8, '#f5b93a', .3); p.flat(x, y, 3.4, 3.2, '#ffde7a'); p.rect(x - 1, y, 2, 1, '#b87828').dot(x - 2, y - 1, '#b87828').dot(x, y - 2, '#b87828').dot(x + 1, y - 1, '#b87828'); } p.poly([[10, 3], [15, 5], [15, 10], [12, 11]], '#6b3a2c'); p.rect(12, 5, 1, 4, '#9a5f42').rect(10, 3, 1, 8, '#fff0b0'); },
  pi_passion(p) { p.ball(7, 8, 6, 6, '#8a3f8f', .3); p.rect(4, 4, 2, 2, '#e0a8e8'); p.flat(12.5, 13, 6.4, 6, '#6b2f74'); p.flat(12.5, 13, 5.4, 5, '#ffe8f0'); p.flat(12.5, 13, 4.6, 4.2, '#ffb52e'); for (const [x, y] of [[10, 11], [13, 10], [15, 13], [12, 14], [9, 14], [14, 16]]) p.rect(x, y, 1, 2, '#3a2438').dot(x + 1, y, '#ffe890'); },
  // a cookie shaped like a ship's wheel
  pi_wheel(p) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; for (let r = 2; r < 9; r += .5) p.rect(9.5 + Math.cos(a) * r, 9.5 + Math.sin(a) * r, 2, 2, r > 7 ? '#8a4f2c' : '#d9914a'); } for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; p.rect(9 + Math.cos(a) * 5.4, 9 + Math.sin(a) * 5.4, 3, 3, '#d9914a'); } for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; p.dot(10 + Math.cos(a) * 5.4, 9.6 + Math.sin(a) * 5.4, a > 3 && a < 5.4 ? '#fff0d0' : '#ffd090'); } p.ball(10.5, 10.5, 2.4, 2.4, '#ff6f7a', .4); },
  // a crispy wafer map. X marks the tasty spot
  pi_map(p) { p.poly([[2, 5], [18, 3], [18, 16], [2, 18]], '#f8dfa0'); p.poly([[2, 14], [18, 12], [18, 16], [2, 18]], '#e0b468'); p.ball(2.5, 11.5, 2, 6.8, '#f0c880', .3); p.ball(17.5, 9.5, 2, 6.8, '#d9a45a', .2); for (const [x, y] of [[5, 14], [7, 12], [8, 10], [10, 8]]) p.rect(x, y, 1, 1, '#a8603a'); for (let i = 0; i < 4; i++) p.rect(11 + i, 6 + i, 2, 1, '#e23f4f').rect(14 - i, 6 + i, 2, 1, '#e23f4f'); p.rect(5, 7, 3, 1, '#4fa8a0').rect(6, 8, 3, 1, '#4fa8a0'); },
  // a little sugar flag with a paw on it
  pi_flag(p) { p.rect(4, 1, 2, 18, '#fff0d8').rect(5, 1, 1, 18, '#d9a878'); for (let y = 2; y < 18; y += 4) p.rect(4, y, 2, 2, '#ff6f7a'); for (let x = 0; x < 13; x++) { const y = 2 + Math.sin(x / 2.4) * 1.2; p.rect(6 + x, y, 1, 10, x % 6 < 3 ? '#4f4a86' : '#5f5a9c').rect(6 + x, y, 1, 1, '#8f8ad0'); } p.ball(12, 9, 2.4, 2, '#fff4e4', .5); for (const [x, y] of [[8, 6], [11, 4], [14, 5]]) p.rect(x, y, 2, 2, '#fff4e4'); },
});
Object.assign(MORE_NAMES, { pi_banana: 'golden bananas', pi_lime: 'lagoon limes', pi_pineapple: 'pineapples', pi_mango: 'island mangoes', pi_vanilla: 'vanilla pods', pi_doubloon: 'chocolate doubloons', pi_passion: 'passion fruit', pi_wheel: 'a ship wheel cookie', pi_map: 'a wafer map', pi_flag: 'a sugar flag', pi_barrel: 'barrel mug', pi_goblet: 'golden goblet' });
// How wide each cup is from its bottom to its top, how full it should be, and its colors
Object.assign(CUP_SHAPE, { pi_barrel: t => .3 + .09 * Math.sin(t * Math.PI), pi_goblet: t => t < .09 ? .28 : t < .3 ? .075 : .15 + .23 * Math.sqrt(Math.min(1, (t - .3) / .42)) });
Object.assign(CUP_LINE, { pi_barrel: .76, pi_goblet: .76 }); Object.assign(CUP_TINT, { pi_barrel: ['#f0c080', '#c98a50', '#8a5030'], pi_goblet: ['#ffeaa0', '#f0c050', '#b87828'] });

/* ───────── The view: the open sea behind the ship ───────── */
const piHead = (p, x, y, c, hat) => { for (const s of [-1, 1]) p.poly([[x + s * 4, y - 1], [x + s * 3.4, y - 6], [x, y - 3]], c); p.ball(x, y, 4, 3.4, c, .3); p.dot(x - 2, y, '#2a1a30').dot(x + 1, y, '#2a1a30'); p.rect(x - 3, y - 4, 7, 2, hat); };
function piPalm(p, x, y, h, lean) { for (let i = 0; i < h; i++) p.rect(x + lean * (i / h) ** 2, y - i, 2, 1, i % 3 ? '#8a5a4a' : '#b07a58'); const X = x + lean, Y = y - h; for (const d of [-1, 1]) for (const [l, dr] of [[9, .5], [8, .9], [6, 1.5]]) for (let i = 0; i < l; i++) p.rect(X + d * i, Y - 2 + i * i / l * dr - i * .3, 2, 2, i % 2 ? '#3f8a6a' : '#5fae72'); }
// A friendly ship with a paw on its sail
function paintPiShip() {
  const p = new Px(84, 78); for (const [x, top] of [[24, 12], [48, 5]]) p.rect(x, top, 2, 50, '#7a4a3a').rect(x, top, 1, 50, '#b07a50');
  for (const [x, y, w, h] of [[24, 17, 11, 14], [24, 35, 13, 17], [48, 10, 12, 14], [48, 27, 16, 24]]) { for (let j = 0; j < h; j++) { const b = Math.sin(j / h * Math.PI) * 3; p.rect(x - w + b, y + j, w * 2, 1, j > h * .7 ? '#e0c4a8' : '#fff0d8').rect(x + w - 4 + b, y + j, 4, 1, '#d8b0a0'); } p.rect(x - w - 1, y - 1, w * 2 + 2, 2, '#8a5a40'); }
  p.ball(50, 41, 4.4, 3.6, '#e8606a', .3); for (const [x, y] of [[44, 35], [48, 32], [53, 32], [57, 35]]) p.ball(x, y, 1.8, 2, '#e8606a', .3);
  p.poly([[62, 52], [80, 45], [62, 24]], '#f4dcc0'); for (let i = 0; i < 22; i++) p.rect(60 + i, 55 - i * .45, 2, 2, '#8a5a40'); p.poly([[50, 1], [62, 3], [50, 8]], '#4f4a86'); p.rect(53, 3, 2, 2, '#fff4e4');
  p.poly([[2, 47], [18, 47], [20, 55], [70, 55], [62, 74], [14, 74], [6, 62]], '#a85a3c'); p.poly([[2, 47], [18, 47], [19, 51], [3, 51]], '#ffca5a'); p.rect(8, 55, 62, 2, '#ffca5a').rect(9, 63, 57, 2, '#7a3a34').rect(12, 70, 52, 4, '#6b3038'); for (let x = 20; x < 62; x += 10) p.ball(x, 60, 2.4, 2.2, '#ffe9a0', .6);
  piHead(p, 11, 44, '#8f97b5', '#e8606a'); piHead(p, 33, 52, '#f0a050', '#4fa8c0'); piHead(p, 60, 52, '#f4f0f6', '#4f4a86'); return p.outline().c;
}
function paintPiSea() {
  const w = 300, sky = new Px(w, 92), isle = new Px(w, 92), R = seeded(1010), out = { pi_ship: paintPiShip() };
  fade(sky, 0, 0, w, 92, ['#5a68b8', '#8a80cc', '#c890c4', '#f4a49c', '#ffc48c', '#ffe0a0', '#ffecc0']); for (let y = 14; y < 62; y++) for (let x = 180; x < 240; x++) { const d = Math.hypot(x - 210, y - 40) + ((x + y) & 1 ? 1.5 : -1.5); if (d < 17) sky.dot(x, y, d < 13 ? '#fff4c0' : '#ffe49a'); } sky.ball(210, 40, 10, 10, '#fffbe0', 1);
  for (const [x, y, n] of [[20, 34, 30], [90, 26, 44], [150, 44, 30], [236, 24, 40]]) for (let i = 0; i < 4; i++) sky.rect(x + i * 5 + R() * 6, y + i * 2, n - i * 5, 2, i % 2 ? '#ffd0b8' : '#e8a4b8');
  // one island has two pointy hills, just like cat ears
  for (const [x, h, W] of [[96, 22, 13], [122, 22, 13]]) isle.poly([[x - W, 60], [x + (x < 100 ? -4 : 4), 60 - h], [x + W, 60]], '#8a78b8'); isle.ball(109, 60, 34, 12, '#7f78b0', .1); isle.ball(270, 60, 26, 7, '#9a86c0', .1); isle.ball(24, 60, 28, 9, '#5f7f9a', .2); isle.rect(-4, 57, 58, 3, '#f0d0a0'); piPalm(isle, 20, 54, 19, 5); piPalm(isle, 34, 56, 13, -4); isle.g.clearRect(0, 61, w, 40); out.pi_sky = sky.c; out.pi_isle = isle.c;
  // rows of waves, light and calm far away, tall and foamy up close
  [['#6fb4b8', '#ffe0a8', 1, 9, 40], ['#3f98a8', '#a8e8d8', 2, 17, 34], ['#2a7890', '#8fdcd4', 3.4, 27, 28], ['#1f5f80', '#d8fff0', 4.6, 39, 24]].forEach(([c, foam, h, len, tall], k) => {
    const p = new Px(w, tall), q = ramp(c); for (let x = 0; x < w; x++) { const s = Math.abs(Math.sin(x / len * Math.PI + k)), y = 1 + (1 - s) * h; p.rect(x, y, 1, tall, q[2]).rect(x, y, 1, k > 1 ? 2 : 1, s < .55 ? foam : q[3]); if (k > 1) p.rect(x, y + 5 + s * 3, 1, 1, q[3]).rect(x, y + 11 + s * 2, 1, 2, q[1]); }
    for (let i = 0; i < 70; i++) p.rect(R() * w, 3 + h + R() * tall, 3 + R() * 4 * (k + 1), 1, R() > .45 ? q[3] : q[1]); out['pi_w' + k] = p.c;
  }); return out;
}
const PI_DOLPHIN = [[-9, 2, 3], [-6, 0, 2.4], [-3, -2, 3], [0, -3, 3.4], [3, -2, 3.2], [6, 0, 2.6], [9, 3, 1.6]];
function drawPiSea(g, p, t, boat) {
  const X = 116, roll = Math.sin(t * .75) * 2.4; g.save(); g.beginPath(); g.rect(170, 10, 192, 74); g.clip();
  g.drawImage(art.pi_sky, X + far(0), Math.round(roll * .4)); for (let i = 0; i < 4; i++) { g.globalAlpha = .8; puff(p, 160 + (i * 63 + t * (1.5 + i % 2)) % 240 + far(.05), 22 + i % 3 * 9, .5 + i % 2 * .3, '#ffe4d4'); } g.globalAlpha = 1;
  const Y = Math.round(54 + roll); g.drawImage(art.pi_isle, X + far(.08), Y - 60);
  g.drawImage(art.pi_w0, X + far(.1), Y); for (let i = 0; i < 18; i++) if (Math.sin(t * 2.2 + i * 2.7) > -.1) p.rect(322 + Math.sin(i * 5) * (3 + i * .8) + far(.1), Y + 2 + i % 9, 5, 1, '#fff4c0');     // the sun sparkling on the water
  // another ship sails slowly along the horizon
  const sx = 420 - (t * 3.2) % 330; g.drawImage(art.pi_ship, Math.round(sx + far(.12)), Y - 25, 30, 28);
  g.drawImage(art.pi_w1, X + Math.round(Math.sin(t * .5) * 7) + far(.18), Y + 5);
  // a dolphin jumps now and then
  const d = (t % 9) / 1.7; if (d < 1 && t) { const x = 206 + d * 44 + far(.22), y = Y + 13 - Math.sin(d * Math.PI) * 21, a = (d - .5) * 1.7; for (const [u, v, r] of PI_DOLPHIN) p.ball(x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a), r, r, '#7fa0d0', .3); p.poly([[x - 2, y - 5], [x - 5, y - 9], [x + 3, y - 5]], '#5f80b8'); }
  g.drawImage(art.pi_w2, X + Math.round(Math.sin(t * .6 + 2) * 9) + far(.28), Math.round(Y + 12 + Math.sin(t * 1.1) * 1.4));
  // in rush hour a big friendly ship pulls up beside us
  if (boat > 0) g.drawImage(art.pi_ship, Math.round(376 - boat * 122 + far(.3)), Math.round(Y - 45 + Math.sin(t * 1.2) * 2));
  g.drawImage(art.pi_w3, X + Math.round(Math.sin(t * .7 + 4) * 11) + far(.38), Math.round(Y + 20 + Math.sin(t * 1.3 + 1) * 1.6));
  // our own foamy trail, getting smaller as it floats away
  for (let i = 0; i < 44; i++) { const a = (t * .16 + i / 44) % 1, k = 1 - a, s = i % 2 ? 1 : -1; g.globalAlpha = .3 + k * .6; p.rect(266 + s * (3 + k * k * 34) + Math.sin(i * 7) * 7 * k + far(.4 - a * .3), Y + 3 + k * k * 30, 2 + k * 6, k > .5 ? 2 : 1, '#f4fff8'); } g.globalAlpha = 1;
  for (let i = 0; i < 3; i++) { const x = 150 + (t * (7 + i * 2) + i * 95) % 250 + far(.42), y = 27 + i * 7 + Math.sin(t * .8 + i * 2) * 4, f = Math.round(Math.sin(t * 4 + i) * 2); p.rect(x - 6, y - f, 4, 1, '#ffffff').rect(x - 3, y - (f > 0 ? 1 : 0), 3, 1, '#ffffff').rect(x, y, 4, 2, '#ffffff').rect(x + 3, y - (f > 0 ? 1 : 0), 3, 1, '#ffffff').rect(x + 5, y - f, 4, 1, '#d8d8ec').dot(x + 4, y, '#ffb040'); }
  g.restore();
}

/* ───────── The captain's cabin ───────── */
// A coil or line of twisted rope
const piRope = (p, x, y, i, thick = 3, c = '#d9b070') => { const q = ramp(c); p.rect(x, y, thick, thick, q[i % 4 > 1 ? 2 : 3]); if (i % 4 === 0) p.rect(x, y, thick, 1, q[1]); };
function piCoil(p, x, y, r) { for (let i = 0; i < 22; i++) piRope(p, x + r - 5 + i, y + 3 + Math.sin(i / 4) * 2, i); for (let k = 3; k >= 2; k--) { p.flat(x, y - (3 - k) * 3 + 1, r, r * .42, '#6b4438'); p.ball(x, y - (3 - k) * 3, r - 1, r * .38, '#d9b070', .2); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; p.rect(x + Math.cos(a) * (r - 2), y - (3 - k) * 3 + Math.sin(a) * r * .32, 2, 1, i % 2 ? '#a87c48' : '#f4d898'); } } p.ball(x, y - 3, r * .68, r * .25, '#c89c5c', .2); p.flat(x, y - 3, r * .4, r * .15, '#5a3a3c'); }
function piBarrel(p, x, y, w, h, c = '#a8683f') { const q = ramp(c); for (let j = 0; j < h; j++) { const hw = w * (.42 + .08 * Math.sin(j / h * Math.PI)); for (let i = -hw; i < hw; i++) { const k = i / hw; p.dot(x + i, y - h + j, (Math.floor((k + 1) * 3.5) !== Math.floor((k + 1 + 1 / hw) * 3.5)) ? q[0] : q[k < -.55 ? 3 : k > .5 ? 1 : 2]); } if ([3, 4, h - 5, h - 4].includes(j)) p.rect(x - hw, y - h + j, hw * 2, 1, j % 2 ? '#e8c060' : '#b8883c'); } p.flat(x, y - h, w * .42, w * .14, q[0]); p.flat(x, y - h - 1, w * .4, w * .12, q[3]); }
function piChest(p, x, y) {         // an open chest full of treasure. x is the middle and y is the floor
  p.poly([[x - 23, y - 22], [x + 23, y - 22], [x + 20, y - 38], [x - 20, y - 38]], '#6b3a34'); p.poly([[x - 20, y - 24], [x + 20, y - 24], [x + 17, y - 35], [x - 17, y - 35]], '#8f4a4c'); p.rect(x - 21, y - 39, 42, 3, '#ffca5a').rect(x - 21, y - 39, 42, 1, '#fff0a8');
  const R = seeded(33); for (let i = 0; i < 46; i++) { const a = (R() - .5) * 38, h = 9 * (1 - (a / 21) ** 2); p.ball(x + a, y - 20 - R() * h, 2.6, 2, '#ffc93f', .4); p.dot(x + a - 1, y - 21 - R() * h, '#fff8c8'); } p.ball(x - 9, y - 28, 3, 3, '#ff6f8a', .5); p.ball(x + 11, y - 27, 3, 3, '#5fd0e0', .5); for (let i = 0; i < 9; i++) p.ball(x - 5 + i * 2, y - 23 + Math.sin(i / 8 * Math.PI) * 4, 1.4, 1.4, '#fff6f0', .6);
  p.rect(x - 23, y - 19, 46, 19, '#a8623c').rect(x - 23, y - 19, 46, 1, '#e8a868').rect(x - 23, y - 10, 46, 1, '#6b3a34').rect(x - 23, y - 2, 46, 2, '#5a2f34'); for (const X of [-23, -13, 9, 19]) p.rect(x + X, y - 19, 4, 19, '#e0a83a').rect(x + X, y - 19, 1, 19, '#ffe9a0'); p.rect(x - 4, y - 18, 8, 9, '#ffca5a').rect(x - 4, y - 18, 8, 1, '#fff4c0').rect(x - 1, y - 15, 2, 4, '#5a2f34');
}
function paintPiCabin() {
  const W = 600, p = new Px(W, 270), R = seeded(77), wall = 114;
  // sea-green panels with gold edges
  p.rect(0, 0, W, wall, '#2c5a62'); for (let x = 0; x < W; x += 12) p.rect(x, 0, 1, wall, '#1f4450').rect(x + 1, 0, 1, wall, '#3f7478'); for (let i = 0; i < 420; i++) p.rect(R() * W, R() * wall, 1, 3 + R() * 9, R() > .5 ? '#37696e' : '#264f58');
  // deck boards that get wider toward you
  const shades = []; for (let i = 0; i < 60; i++) shades.push([ramp(mix('#b87c4c', R() > .5 ? '#a0663f' : '#cc9058', Math.round(R() * 7) / 10)), R() * 60]); for (let y = wall; y < 270; y++) { const k0 = .72 + (y - wall) / 156 * .5; for (let x = 0; x < W; x++) { const k = k0 + (1 - k0) * (Math.abs(x - 300) / 300) ** 3, u = (x - 300) / k / 21, i = Math.floor(u), [q, o] = shades[i + 30], f = u - i, end = (y + (o | 0) + i * 23 + 900) % 68 === 0; p.dot(x, y, f < .05 || end ? mix(q[1], '#3a2030', .3) : f < .12 ? q[3] : (Math.sin(f * 21 + i * 3 + Math.sin(y / 17 + i) * 1.6) > .95) ? mix(q[2], q[1], .45) : q[2]); if (end && (Math.abs(f - .25) < .03 || Math.abs(f - .75) < .03)) p.dot(x, y + 3, '#ffe0a0'); } }
  // a round rug with a compass star
  for (const [a, b, c] of [[122, 45, '#23304f'], [118, 43, '#e8b84a'], [114, 41, '#2f4a78'], [92, 32, '#e8b84a'], [90, 31, '#b8484c']]) p.flat(290, 214, a, b, c); for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; p.rect(289 + Math.cos(a) * 103, 213 + Math.sin(a) * 36.5, i % 4 ? 2 : 4, i % 4 ? 2 : 3, i % 4 ? '#8fb8d8' : '#fff0d0'); }
  for (const [n, off, r, w] of [[4, .5, .72, .3], [4, 0, 1, .34]]) for (let i = 0; i < n; i++) { const a = (i + off) / n * TAU, P = (ang, d) => [290 + Math.cos(ang) * 88 * d, 214 + Math.sin(ang) * 30 * d]; p.poly([P(a, r), P(a + .78, w), [290, 214]], off ? '#d99a3a' : '#e8c890'); p.poly([P(a, r), P(a - .78, w), [290, 214]], off ? '#ffd06a' : '#fff4dc'); } p.flat(290, 214, 9, 3.6, '#2f4a78'); p.flat(290, 214, 5, 2, '#ffd06a'); for (let i = 0; i < 700; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.g.globalAlpha = .12; p.rect(290 + Math.cos(a) * 118 * d, 214 + Math.sin(a) * 43 * d, 3, 1, R() > .5 ? '#ffe8c0' : '#1c1236'); } p.g.globalAlpha = 1;
  // the bottom of the wall
  p.rect(0, 88, W, 26, '#8a4f38'); for (let x = 2; x < W; x += 24) p.rect(x, 92, 21, 18, '#6f3c34').rect(x + 1, 93, 19, 16, '#a0603f').rect(x + 1, 93, 19, 1, '#d08c58').rect(x + 4, 96, 13, 10, '#8a4f38'); p.rect(0, 86, W, 3, '#e0a850').rect(0, 86, W, 1, '#ffe09a'); p.rect(0, 111, W, 4, '#6b3a34').rect(0, 111, W, 1, '#c07a50').rect(0, 115, W, 2, '#4a2a34');

  // ── the big stern windows ──
  p.poly([[166, 88], [170, 14], [266, 2], [362, 14], [366, 88]], '#5a2f34'); p.poly([[169, 86], [173, 16], [266, 5], [359, 16], [363, 86]], '#b8713f'); for (let x = 173; x < 360; x++) { const y = 5 + Math.abs(x - 266) / 93 * 11; p.rect(x, y, 1, 2, '#ffe09a').rect(x, y + 3, 1, 1, '#8a4f38'); }
  for (let i = 0; i < 5; i++) { const x = 178 + i * 36, y = [23, 17, 13, 17, 23][i], w = 32; const arch = (gx, c) => { p.poly([[x - gx, y + 7 - gx], [x + 6 - gx, y + 1 - gx], [x + 12, y - gx], [x + 20, y - gx], [x + 26 + gx, y + 1 - gx], [x + w + gx, y + 7 - gx], [x + w + gx, 81 + gx], [x - gx, 81 + gx]], c); }; arch(2, '#7a4434'); arch(1, '#f0b868'); hole(p, () => arch(0, '#000'));
    p.rect(x, 43, w, 2, '#9a5a3a').rect(x, 43, w, 1, '#f0b868'); p.rect(x + 15, y, 2, 81 - y, '#9a5a3a').rect(x + 15, y, 1, 81 - y, '#f0b868'); }
  for (let i = 1; i < 5; i++) { p.ball(176 + i * 36, 45, 2.6, 2.6, '#ffca5a', .4); p.ball(176 + i * 36, 20, 2, 2, '#ffca5a', .4); } p.rect(170, 82, 192, 5, '#d08a50').rect(170, 82, 192, 1, '#ffdca0').rect(170, 86, 192, 1, '#5a2f34');
  // red velvet curtains tied back with gold rope
  for (const s of [-1, 1]) for (let y = 14; y < 88; y++) { const w = y < 56 ? 15 - Math.max(0, y - 34) * .34 : 8 + (y - 56) * .16, x0 = s < 0 ? 166 : 366 - w; for (let i = 0; i < w; i++) { const f = Math.sin((s < 0 ? i : w - i) * 1.25 / (w / 13)); p.dot(x0 + i, y, y > 53 && y < 57 ? (i % 3 ? '#ffca5a' : '#b8883c') : f > .5 ? '#e0586a' : f > -.4 ? '#b83a50' : '#82283f'); } }
  for (const x of [172, 360]) { p.rect(x - 1, 57, 2, 6, '#ffca5a'); p.ball(x, 64, 2.4, 3, '#ffca5a', .4); }
  // a cushioned seat under the window
  p.rect(172, 88, 188, 25, '#7a4434'); for (let x = 175; x < 356; x += 37) { p.rect(x, 97, 33, 13, '#a8623c').rect(x, 97, 33, 1, '#e0a060').rect(x + 3, 100, 27, 8, '#8f4f38'); p.rect(x + 14, 102, 5, 2, '#ffca5a'); } for (let i = 0; i < 4; i++) { p.rect(173 + i * 47, 88, 45, 8, '#c8485a').rect(173 + i * 47, 88, 45, 2, '#f08a90').rect(173 + i * 47, 95, 45, 1, '#7a2840'); p.dot(195 + i * 47, 92, '#ffca5a'); } p.ball(188, 86, 7, 5.6, '#4f8fb0', .3); p.rect(185, 84, 6, 1, '#fff0d0').rect(185, 87, 6, 1, '#fff0d0');

  // ── the doorway, with steps up to the sunny deck ──
  p.ball(44, 45, 34, 35, '#c07c48', .1); p.rect(10, 45, 68, 70, '#a8673f').rect(10, 45, 2, 70, '#e0a868').rect(76, 45, 2, 70, '#6b3a34'); p.flat(44, 47, 26, 29, '#5a2f34'); p.rect(18, 47, 52, 68, '#5a2f34'); p.g.save(); p.g.beginPath(); p.g.ellipse(44, 47, 24, 27, 0, Math.PI, TAU); p.g.rect(20, 46, 48, 70); p.g.clip(); fade(p, 20, 18, 48, 60, ['#8a9ad8', '#c8a0cc', '#ffc49c', '#ffe4a8']);
  puff(p, 34, 36, .7, '#fff0e4'); p.rect(56, 18, 3, 50, '#8a5a40').rect(56, 18, 1, 50, '#c89060'); p.poly([[55, 20], [55, 50], [30, 50]], '#fff0dc').poly([[55, 20], [55, 50], [48, 50]], '#f4d0bc'); p.rect(28, 50, 28, 2, '#8a5a40'); for (let x = 20; x < 68; x += 8) p.rect(x, 58, 3, 12, '#c98a54'); p.rect(20, 56, 48, 3, '#e8b070');
  for (let i = 0; i < 5; i++) { const y = 67 + i * 10; p.rect(20, y, 48, 3, ['#ffd89a', '#f0bc80', '#dca068', '#c88a58', '#b87a50'][i]).rect(20, y + 3, 48, 7, ['#a86a48', '#985e42', '#88523e', '#78483a', '#6b3f38'][i]).rect(20, y, 48, 1, '#ffecc0'); } p.g.restore();
  for (let i = 0; i < 11; i++) { const a = Math.PI + (i + .5) / 11 * Math.PI; p.ball(44 + Math.cos(a) * 30, 46 + Math.sin(a) * 31, 1.6, 1.6, '#ffca5a', .5); } p.rect(28, 8, 32, 12, '#5a2f34').rect(29, 9, 30, 10, '#4f4a86').rect(29, 9, 30, 1, '#8f8ad0'); p.ball(44, 16, 3, 2.2, '#fff4e4', .5); for (const x of [-4, -1, 2]) p.rect(43 + x, 11, 2, 2, '#fff4e4'); for (const y of [54, 100]) p.rect(18, y, 3, 7, '#ffca5a');

  // ── cupboards full of jars ──
  for (const [l, r] of [[82, 168], [364, 488]]) {
    p.rect(l, 14, r - l, 100, '#8a4f38').rect(l, 14, 2, 100, '#d08c58').rect(r - 2, 14, 2, 100, '#5a2f34'); for (const y of [50, 94]) { p.rect(l + 4, y - 32, r - l - 8, 32, '#3f2838'); for (let x = l + 14; x < r - 6; x += 11) p.rect(x, y - 32, 1, 32, '#2f1c30'); shelfBoard(p, l, r, y, '#c98350'); p.rect(l + 4, y - 32, r - l - 8, 2, '#2a1828'); }
    for (const y of [40, 84]) for (let i = 0; i < r - l - 8; i++) if (i % 3 < 2) p.dot(l + 4 + i, y + Math.sin(i / (r - l - 8) * Math.PI * (r - l > 100 ? 3 : 2)) ** 2 * 2, '#d9b070');     // ropes that stop the jars from sliding
    for (let x = l + 4; x < r - 10; x += (r - l - 6) / (r - l > 100 ? 3 : 2)) { const w = (r - l - 6) / (r - l > 100 ? 3 : 2) - 3; p.rect(x, 102, w, 10, '#a8623c').rect(x, 102, w, 1, '#e0a060').rect(x, 111, w, 1, '#5a2f34'); p.rect(x + w / 2 - 2, 106, 5, 2, '#ffca5a'); }
    p.rect(l - 2, 12, r - l + 4, 5, '#c98350').rect(l - 2, 12, r - l + 4, 1, '#ffe09a').rect(l - 2, 16, r - l + 4, 1, '#5a2f34');
  }
  // a tiny ship in a bottle
  p.rect(446, 90, 34, 4, '#8a5a40').rect(446, 90, 34, 1, '#d9a064'); p.ball(460, 80, 15, 9.6, '#8fc8d0', .3); p.rect(474, 77, 6, 7, '#a8d8dc').rect(480, 76, 4, 9, '#c98a54'); p.flat(460, 80, 13, 7.8, '#d0f0ec'); p.flat(460, 85, 11, 3, '#3f98a8'); p.poly([[451, 82], [469, 82], [466, 86], [454, 86]], '#a85a3c'); p.rect(460, 72, 1, 10, '#6b4438').poly([[461, 73], [468, 81], [461, 81]], '#fff8ec').poly([[459, 74], [459, 81], [453, 81]], '#ffd8c8'); p.rect(450, 74, 5, 1, '#ffffff').rect(449, 75, 2, 3, '#ffffff');

  // ── the captain's desk is the counter, with a treasure map above it ──
  p.poly([[502, 17], [566, 14], [568, 58], [500, 61]], '#a87840'); p.poly([[503, 18], [565, 15], [566, 56], [502, 59]], '#f4d898'); p.poly([[503, 50], [566, 47], [566, 56], [502, 59]], '#e0b870'); for (const [x, y, a, b] of [[518, 31, 10, 6], [524, 35, 8, 6], [549, 44, 10, 6], [552, 26, 5, 3]]) { p.flat(x, y + 1, a + 1, b + 1, '#7ab0a8'); p.flat(x, y, a, b, '#8fbe70'); p.flat(x - 2, y - 1, a * .5, b * .4, '#b8d88a'); } for (let i = 0; i < 9; i++) p.rect(526 + i * 2.6, 40 + Math.sin(i / 1.6) * 4, 2, 1, '#b8504a'); for (let i = -3; i < 4; i++) p.rect(550 + i, 43 + i, 2, 1, '#e03f4f').rect(550 - i, 43 + i, 2, 1, '#e03f4f'); for (const [x, y] of [[505, 20], [562, 18], [504, 56], [563, 53]]) p.ball(x, y, 1.6, 1.6, '#ffca5a', .5); petals(p, 512, 49, 4, 3, 1.6, '#c8803a', '#5a3a40');
  p.ball(583, 34, 13, 13, '#c98a34', .3); p.flat(583, 34, 10, 10, '#fff4dc'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.dot(583 + Math.cos(a) * 8, 34 + Math.sin(a) * 8, '#5a3a40'); }
  counterBox(p, 498, 600, '#d08a50', '#8f4a3c', 24); p.rect(496, 86, 104, 2, '#ffe09a'); for (let x = 504; x < 596; x += 24) if (x !== 528 && x !== 552) p.rect(x + 2, 102, 15, 9, '#b8683f').rect(x + 2, 102, 15, 1, '#f0b070').rect(x + 2, 114, 15, 9, '#b8683f').rect(x + 2, 114, 15, 1, '#f0b070').rect(x + 8, 105, 4, 2, '#ffca5a').rect(x + 8, 117, 4, 2, '#ffca5a');
  p.flat(549, 112, 20, 14, '#6b3438'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; for (let q = 3; q < 13; q += .5) p.rect(548 + Math.cos(a) * q, 111 + Math.sin(a) * q, 2, 2, q > 10 ? '#ffe09a' : '#e0a050'); } for (let i = 0; i < 90; i++) { const a = i / 90 * TAU; p.rect(548 + Math.cos(a) * 8.4, 111 + Math.sin(a) * 8.4, 2, 2, a > 3 && a < 5.4 ? '#ffe09a' : '#c8803f'); } p.ball(549, 112, 3, 3, '#ffca5a', .4);
  [['pi_goblet', 508, 16], ['pi_barrel', 522, 13]].forEach(([k, x, h]) => drawCup(p.g, k, x, 89, h, 0, '#d98a4a', [], 0, .95)); p.g.drawImage(icon('pi_wheel'), 562, 71, 18, 18); p.g.drawImage(icon('pi_flag'), 580, 70, 19, 19);

  // ceiling beams
  p.rect(0, 0, W, 8, '#7a4434').rect(0, 0, W, 2, '#a8623c').rect(0, 7, W, 2, '#42242f'); for (let x = 20; x < W; x += 56) p.rect(x, 0, 11, 11, '#9a5a3c').rect(x, 0, 2, 11, '#d08c58').rect(x, 10, 11, 2, '#42242f').rect(x + 5, 4, 2, 2, '#ffca5a');
  // bricks under the cauldron keep the deck safe
  p.rect(224, 111, 84, 14, '#5a3a40'); for (let y = 0; y < 3; y++) for (let x = 0; x < 7; x++) p.rect(225 + x * 12 - (y % 2) * 4 + (x ? 0 : (y % 2) * 4), 112 + y * 4, 11, 3, ['#c87a5a', '#b0664e', '#d98e68'][(x + y * 2) % 3]).rect(226 + x * 12 - (y % 2) * 4 + (x ? 0 : (y % 2) * 4), 112 + y * 4, 9, 1, '#eeb088'); p.rect(222, 124, 88, 2, '#42242f');
  // barrels, rope and treasure in the corners
  p.g.globalAlpha = .3; p.flat(20, 266, 30, 7, '#1c1236').flat(569, 267, 30, 6, '#1c1236'); p.g.globalAlpha = 1; piBarrel(p, 13, 262, 30, 34); piBarrel(p, 34, 270, 24, 24, '#b87848'); for (const [x, y, c] of [[29, 244, '#ffa62e'], [36, 245, '#ff7f4a'], [33, 240, '#5fb83f']]) p.ball(x, y, 4, 3.6, c, .4); piChest(p, 569, 267); for (const [x, y] of [[541, 266], [537, 261], [595, 265]]) p.ball(x, y, 2.8, 1.8, '#ffc93f', .4);
  piCoil(p, 14, 150, 13); here.jars.forEach(j => paintJar(p, j, '#e0a83a')); return p.c;
}
function paintPiTable() {                 // a barrel table with a sea chart on top
  const p = new Px(56, 40); piBarrel(p, 28, 38, 32, 18, '#a05c3a'); p.flat(28, 22, 25, 8, '#6b3a34'); p.flat(28, 20, 25, 7.6, '#d99a5c'); p.flat(28, 20, 22.5, 6.4, '#eab87a'); for (const y of [16, 20, 24]) p.rect(8, y, 40, 1, '#c98a50'); p.flat(28, 20, 25, 7.6, '#0000');
  p.poly([[13, 16], [34, 15], [37, 24], [11, 25]], '#fff0c4'); p.poly([[13, 16], [16, 16], [14, 25], [11, 25]], '#e8c888'); p.flat(21, 20, 4, 2, '#7fc0a8'); p.rect(26, 21, 2, 1, '#d9485a').rect(29, 20, 2, 1, '#d9485a').rect(32, 18, 1, 1, '#d9485a').rect(31, 17, 1, 1, '#d9485a').rect(33, 17, 1, 1, '#d9485a'); return p.outline().c;
}
function paintPiFront() {                 // ropes and net floats close to the camera
  const p = new Px(680, 270); for (let i = 0; i < 680; i++) piRope(p, i, Math.abs(Math.sin(i / 108 * Math.PI)) * 5, i, 3, '#8f6848'); for (const x of [40, 256, 472, 640]) { for (let i = 0; i < 9; i++) piRope(p, x, i, i, 3, '#8f6848'); p.ball(x + 1, 11, 5, 5, ['#3f8a90', '#8f5a80', '#4f9a70', '#a87838'][(x / 40 | 0) % 4], .4); p.rect(x - 1, 8, 2, 1, '#e8fff4'); p.rect(x - 3, 11, 9, 1, '#6b4a38'); } return p.c;
}
function piBar(g2, w, h, t) {             // the sea behind the pouring and stirring games
  const p = new Px(g2); ['#8a80cc', '#c890c4', '#f4a49c', '#ffc48c', '#ffe0a0'].forEach((c, i) => p.rect(0, i * 13, w, 14, c)); p.ball(w * .76, 48, 12, 12, '#fff4c0', 1); puff(p, 50 + Math.sin(t * .2) * 8, 22, 1.2, '#ffe4d4'); puff(p, w - 40, 16, .8, '#ffe4d4');
  [['#6fb4b8', '#ffe0a8', 62, 2, 9], ['#3f98a8', '#a8e8d8', 74, 3, 17], ['#2a7890', '#d8fff0', 90, 4, 26]].forEach(([c, f, y, a, l], k) => { for (let x = 0; x < w; x += 2) { const Y = y - Math.abs(Math.sin(x / l + t * (.5 + k * .2) + k)) * a; p.rect(x, Y, 2, 60, c).rect(x, Y, 2, 1, f); } }); for (let i = 0; i < 9; i++) p.rect(w * .76 + Math.sin(i * 5 + t) * (3 + i), 65 + i * 3, 7, 1, '#fff4c0');
  for (const x of [8, w - 20]) p.rect(x, 0, 12, 112, '#a8623c').rect(x, 0, 2, 112, '#f0b868').rect(x + 10, 0, 2, 112, '#6b3a34'); p.rect(0, 0, w, 7, '#a8623c').rect(0, 6, w, 1, '#5a2f34');
  p.rect(0, 112, w, 38, '#c07c48').rect(0, 112, w, 3, '#ffdca0').rect(0, 118, w, 2, '#7a4434'); for (let x = 0; x < w; x++) piRope(p, x, 131 + Math.sin(x / 16) * 2, x, 3); return p;
}

/* ───────── What pirate cats wear. x, y is the top of the head, and the tummy is 28 pixels lower ───────── */
const piScarf = (p, x, y, c) => { p.ball(x, y + 1, 10.6, 6.6, c, .1); for (const [a, b] of [[-6, 0], [-2, -3], [3, -3], [6, 0], [0, 1]]) p.rect(x + a, y + b, 2, 2, '#fff4e0'); p.rect(x - 11, y + 4, 22, 2, c[1]).rect(x - 11, y + 4, 22, 1, c[3]); p.ball(x + 13, y + 5, 2.6, 2.4, c, .4); p.poly([[x + 13, y + 6], [x + 19, y + 9], [x + 16, y + 13]], c[2]); p.poly([[x + 12, y + 7], [x + 15, y + 14], [x + 11, y + 14]], c[1]); };
Object.assign(WARDROBE, {
  // the captain's big hat, with a gold edge, a paw and a fluffy plume
  pi_captain(p, x, y, fx, back, c) {
    for (let i = 0; i < 13; i++) p.ball(x + 9 + Math.sin(i / 5) * 6, y - 3 - i * .9, 2.6 - i * .08, 2.2, '#fff0dc', .4); p.poly([[x - 18, y + 5], [x - 13, y - 5], [x - 5, y - 6], [x, y - 11], [x + 5, y - 6], [x + 13, y - 5], [x + 18, y + 5], [x, y + 2]], c[2]); p.poly([[x - 18, y + 5], [x - 13, y - 5], [x - 5, y - 6], [x, y - 11], [x, y - 8], [x - 9, y - 1]], c[3]);
    for (let i = -17; i <= 17; i++) p.rect(x + i, y + 4 - (1 - Math.abs(i) / 17) * 3, 1, 2, '#ffd05a'); if (!back) { p.ball(x, y - 3, 2.6, 2, '#fff6e6', .5); for (const s of [-1, 0, 1]) p.rect(x + s * 3 - 1, y - 7 + Math.abs(s), 2, 2, '#fff6e6'); p.rect(x + fx * .5 - 8, y + 30, 16, 3, '#d9485a').rect(x + fx * .5 - 2, y + 30, 4, 3, '#ffd05a'); }
  },
  // a dotted headscarf and a wide sash
  pi_bandana(p, x, y, fx, back, c) { piScarf(p, x, y, c); p.rect(x - 8, y + 31, 16, 3, c[2]).rect(x - 8, y + 31, 16, 1, c[3]); if (!back) p.poly([[x + 4, y + 33], [x + 8, y + 33], [x + 9, y + 39], [x + 5, y + 39]], c[1]); },
  // a headscarf and an eye patch with a heart on it, just for fun
  pi_patch(p, x, y, fx, back, c) { piScarf(p, x, y, c); if (back) return; const X = x + fx + (fx ? 6 : 7); for (let i = 0; i < 24; i++) p.rect(x - 12 + i, y + 5 + i * .17, 1, 1, '#3a2a48'); p.ball(X, y + 10, 4.6, 4.4, '#4a3a68', .2); p.rect(X - 2, y + 8, 2, 2, '#ff8fa8').rect(X + 1, y + 8, 2, 2, '#ff8fa8').rect(X - 2, y + 9, 5, 2, '#ff8fa8').rect(X - 1, y + 11, 3, 1, '#ff8fa8').dot(X, y + 12, '#ff8fa8'); },
  // a warm cap and a brass spyglass for the lookout
  pi_lookout(p, x, y, fx, back, c) { p.ball(x, y + 1, 10, 6.4, c, .1); for (let i = -8; i <= 8; i += 4) p.rect(x + i, y - 3 + Math.abs(i) * .3, 1, 6, c[1]); p.rect(x - 11, y + 3, 22, 3, c[3]).rect(x - 11, y + 5, 22, 1, c[1]); if (!back) { for (let i = 0; i < 14; i++) { const w = i < 5 ? 3 : i < 10 ? 4 : 5; p.rect(x + 7 + i * .55, y + 33 - i * .9, w, 2, i === 5 || i === 10 ? '#8a5a34' : i % 5 ? '#f0b83f' : '#fff0a8'); } p.rect(x + 15, y + 19, 5, 2, '#a8e8f0'); } },
  // the ship's cook has a puffy hat and a wooden spoon
  pi_cook(p, x, y, fx, back) { for (const [a, b] of [[-6, -4], [6, -4], [0, -7]]) p.ball(x + a, y + b, 6, 5, '#fff8ee', .4); p.rect(x - 9, y - 1, 18, 6, '#fff8ee').rect(x - 9, y + 3, 18, 2, '#e8606a').rect(x + 7, y - 1, 2, 4, '#d8c8d8'); if (!back) { for (let i = 0; i < 12; i++) p.rect(x - 11 - i * .2, y + 33 - i, 2, 1, '#c98a50'); p.ball(x - 13, y + 20, 2.6, 3.4, '#d99a5c', .3); } },
  // the map maker wears a wide feathered hat and carries a rolled chart
  pi_mapper(p, x, y, fx, back, c) { p.ball(x, y + 3, 18, 3.8, c, .1); p.ball(x, y - 2, 9.5, 6.4, c, .3); p.rect(x - 9, y, 19, 2, '#ffd05a'); for (let i = 0; i < 11; i++) p.ball(x - 8 - i * .9, y - 1 - Math.sin(i / 10 * 2.6) * 7, 2.2, 1.8, i % 3 ? '#5fc0b0' : '#a8ece0', .3); if (!back) { for (let i = 0; i < 13; i++) p.rect(x + 5 + i * .7, y + 34 - i * .8, 4, 3, i === 6 ? '#e8485a' : '#f8e0a8'); p.rect(x + 14, y + 24, 3, 2, '#c89a58'); } },
});
const PIRATE_CLOTHES = [
  () => ({ wear: { k: 'coat', c: any('#a83a4c', '#34588a', '#5a3f7a'), d: '#fff0d0', e: '#ffd05a' }, hat: 'pi_captain', hatColor: any('#3f3a5c', '#7a2f40') }),
  () => ({ wear: { k: 'stripes', c: '#fff4e4', d: any('#c8485a', '#3f7fa8', '#4f8f6a') }, hat: any('pi_bandana', 'pi_patch'), hatColor: any('#d9485a', '#2f8a90', '#8a5ab0') }),
  () => ({ wear: { k: 'vest', c: any('#6b4a3a', '#3f6a6a'), d: '#fff4e0', sleeve: '#fff0d8' }, hat: any('pi_patch', 'pi_bandana'), hatColor: any('#e8953a', '#c8485a') }),
  () => ({ wear: { k: 'sweater', c: any('#2f5a80', '#4f7a5a'), d: '#fff0d0' }, hat: 'pi_lookout', hatColor: any('#d9584a', '#e8b03f') }),
  () => ({ wear: { k: 'dress', c: any('#2f8a8a', '#b85a78', '#6a5aa8'), d: '#ffe0a0' }, hat: any('pi_mapper', 'pi_bandana'), hatColor: any('#9a5a3a', '#7a3f5a') }),
  () => ({ wear: { k: 'overalls', c: any('#5a6fa0', '#8a5a48'), d: '#fff4e4' }, hat: any('pi_cook', 'pi_bandana'), hatColor: '#e8b03f' }),
];

/* ───────── Guests who are definitely, absolutely cats ───────── */
// A treasure chest with teeth and little boots. The lock is its nose
const piChesty = blender('pi_chesty', (p, o) => {
  const b = o.bob, X = o.x + o.side, wood = '#b06a40', gold = '#ffca4a', T = o.side > 0 ? -1 : 1; for (let i = 0; i < 17; i++) piRope(p, o.x + T * (16 + i * .42 + Math.sin(i / 2.6) * 1.8) - 1, 52 + b - i, i, 3); for (const k of [-1, 1]) p.ball(o.x + T * 22 + k * 2.4, 38 + b, 2.2, 2.4, '#e8606a', .3);     // a rope tail with a bow
  for (const s of [-1, 1]) { const u = 63 - Math.max(0, s * o.step) * 2; p.rect(o.x + s * 8 - 2, 54, 5, 8, '#8f97b5'); p.ball(o.x + s * 8 + o.side * .4, u, 5, 2.8, '#4a3a5c', .3); }
  if (!o.back) { p.rect(o.x - 15, 26 + b, 30, 14, '#3a1c30'); p.ball(X, 38 + b, 8, 4.4, '#ff7f92', .3); p.rect(X, 35 + b, 1, 4, '#c84f6a'); }
  p.rect(o.x - 17, 39 + b, 34, 17, wood).rect(o.x - 17, 47 + b, 34, 1, '#6b3a34').rect(o.x - 17, 54 + b, 34, 2, '#7a4434').rect(o.x - 17, 39 + b, 34, 2, gold).rect(o.x - 17, 39 + b, 34, 1, '#fff0a8'); for (const x of [-17, 13]) p.rect(o.x + x, 39 + b, 4, 17, '#e0a030').rect(o.x + x, 39 + b, 1, 17, '#ffe89a');
  for (let y = 11; y < 28; y++) { const w = 17 * Math.sqrt(Math.min(1, .5 + (y - 11) / 14)); p.rect(o.x - w, y + b, w * 2, 1, y < 14 ? '#e0a468' : y % 6 === 5 ? '#7a4434' : wood).rect(o.x - w, y + b, 4, 1, '#ffd05a').rect(o.x + w - 4, y + b, 4, 1, '#d8982c'); } p.rect(o.x - 17, 26 + b, 34, 3, gold).rect(o.x - 17, 26 + b, 34, 1, '#fff0a8');
  if (o.back) { for (const s of [-1, 1]) p.rect(o.x + s * 9 - 2, 24 + b, 4, 20, '#e0a030'); p.rect(o.x - 13, 29 + b, 26, 10, wood).rect(o.x - 13, 33 + b, 26, 1, '#6b3a34'); }
  else {
    for (let i = -13; i < 13; i += 5) { p.poly([[o.x + i, 29 + b], [o.x + i + 5, 29 + b], [o.x + i + 2.5, 33 + b]], '#fffaf0'); p.poly([[o.x + i + 2, 39 + b], [o.x + i + 7, 39 + b], [o.x + i + 4.5, 36 + b]], '#fff0dc'); }
    for (const s of [-1, 1]) { const e = X + s * 7; if (o.blink || o.happy) p.rect(e - 3, 20 + b, 6, 1, '#3a1c30').rect(e - 3, 21 + b, 1, 1, '#3a1c30').rect(e + 2, 21 + b, 1, 1, '#3a1c30'); else { p.flat(e, 19 + b, 4, 4.2, '#fffaf0'); p.flat(e - s, 20 + b, 2.2, 2.8, '#2a1a38'); p.rect(e - s - 2, 18 + b, 2, 2, '#ffffff'); } }
    p.rect(X - 3, 24 + b, 6, 6, '#ff8fa8').rect(X - 3, 24 + b, 6, 1, '#ffd0d8').rect(X - 1, 26 + b, 2, 3, '#6b2f48'); penWhiskers(p, X, 45 + b, 8, '#3a1c30'); p.rect(X - 4, 50 + b, 8, 1, '#ffca4a');
  }
  clipEars(p, o.x, 13 + b, 13, '#5a4a78');
}, ['Meow! Creak! Meow!', 'No gold in here. Purr.', 'My lid is real fur.'], 'hum');
// The deck mop, riding in its bucket. It hopes nobody asks it to clean
const piMoppy = blender('pi_moppy', (p, o) => {
  const b = o.bob, X = o.x + o.side, T = o.side > 0 ? -1 : 1; for (let i = 0; i < 20; i++) p.rect(o.x + T * (13 + i * .42), 54 + b - i, 2, 1, i % 6 ? '#c98a50' : '#f0c080'); for (let i = -3; i < 4; i++) p.rect(o.x + T * 21 + i * 1.6, 27 + b + Math.abs(i) * .6, 2, 8, i % 2 ? '#f0a050' : '#c87038');     // a paintbrush for a tail
  for (const s of [-1, 1]) { p.ball(o.x + s * 9, 62 - Math.max(0, s * o.step), 3.6, 3.4, '#5a5478', .2); p.dot(o.x + s * 9, 62 - Math.max(0, s * o.step), '#ffe09a'); }
  for (let y = 40; y < 60; y++) { const w = 15.5 - (y - 40) * .2; p.rect(o.x - w, y + b, w * 2, 1, '#5f9ab0').rect(o.x - w, y + b, 4, 1, '#a0d4e0').rect(o.x + w - 5, y + b, 5, 1, '#3f7088'); } for (const y of [44, 55]) p.rect(o.x - 15, y + b, 30, 2, '#ffca5a').rect(o.x - 15, y + b, 30, 1, '#fff0a8'); p.flat(o.x, 40 + b, 15.5, 4, '#3f7088'); for (const [x, y, r] of [[-12, 39, 4], [12, 39, 4], [-6, 41, 4], [6, 41, 4], [0, 42, 3.4]]) p.ball(o.x + x, y + b, r, r * .8, '#e8f8ff', .7);
  p.ball(o.x, 25 + b, 15, 12, '#e8dcc8', .1); for (let i = -7; i <= 7; i++) { const l = 13 + (i * 5 & 3) + Math.sin(i * 2) * 2, bend = i * .9; for (let j = 0; j < 12 + l; j++) { const k = j / (12 + l), x = o.x + i * 1.2 + bend * Math.sin(k * 1.9), y = 14 + b + j; if (!o.back && Math.abs(x - X) < 9.5 && y > 21 + b && y < 35 + b) continue; p.rect(x, y, 2, 1, i & 1 ? (j % 4 ? '#fff6e4' : '#d8c4b0') : (j % 4 ? '#e0ccb4' : '#c0a890')); } }
  if (!o.back) { p.flat(X, 28 + b, 9.6, 7, '#c89a70'); p.flat(X, 28 + b, 8.8, 6.2, '#eac498'); for (const s of [-1, 1]) if (o.blink || o.happy) p.rect(X + s * 4 - 2, 27 + b, 4, 1, '#3a2538'); else { p.flat(X + s * 4, 27 + b, 2.2, 2.8, '#3a2538'); p.rect(X + s * 4 - 1, 25 + b, 1, 2, '#ffffff'); } p.rect(X - 1, 30 + b, 3, 1, '#ff8fa8').rect(X - 2, 32 + b, 5, 1, '#8a5040'); penWhiskers(p, X, 31 + b, 6, '#3a2538'); }
  p.ball(o.x + 11, 49 + b, 2, 2, '#ffffff', .5); clipEars(p, o.x, 15 + b, 12, '#d9603a');
}, ['Swish! I mean, meow.', 'My fur is a bit wet.', 'Do not mop with me!'], 'glorp', 1);

MORE_CAFES[10] = {
  name: 'Pirate ship café', blurb: 'A captain\'s cabin on the rolling sea', W: 600, start: 200,
  jars: [['milk', 106, 50], ['honey', 146, 50], ['pi_banana', 386, 50], ['pi_lime', 425, 50], ['pi_pineapple', 464, 50], ['pi_mango', 106, 94], ['pi_vanilla', 146, 94], ['pi_doubloon', 386, 94], ['pi_passion', 425, 94]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[78, 222], [184, 206], [290, 258], [396, 206], [508, 222]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [396],
  cauldron: 266, station: 338, counter: { x: 548, l: 498, r: 600 }, homes: { taker: { x: 88, y: 152 }, gather: { x: 430, y: 146 }, mixer: { x: 370, y: 138 }, server: { x: 494, y: 150 }, finisher: { x: 584, y: 138 } },
  blocks: [[228, 114, 76, 14], [498, 114, 102, 15], [0, 242, 46, 28], [546, 242, 54, 28]], door: { x: 44, y: 125, back: true }, lanterns: [[81, 10], [167, 10], [365, 10], [492, 10]], windowLight: [[266, 50, 110], [44, 60, 54]],
  plants: [[574, 246, 44, '#ffc04a']],
  recipes: [
    { id: 'pi_deckhand', name: 'Deckhand Shake', items: ['pi_banana', 'milk', 'honey'], cup: 'pi_barrel', top: 'cream', color: '#ffe08a', from: 0 },
    { id: 'pi_lagoon', name: 'Lime Lagoon', items: ['pi_lime', 'pi_pineapple', 'honey'], cup: 'bottle', top: 'pi_flag', color: '#8fdc6a', ice: 2, from: 2 },
    { id: 'pi_sunnysails', name: 'Sunny Sails', items: ['pi_pineapple', 'pi_banana', 'milk', 'milk'], cup: 'pi_goblet', top: 'pi_wheel', color: '#ffc85a', from: 5 },
    { id: 'pi_mangotide', name: 'Mango Tide', items: ['pi_mango', 'pi_mango', 'pi_lime', 'milk', 'honey'], cup: 'mug', top: 'pi_flag', color: '#ff9a3c', ice: 2, from: 9 },
    { id: 'pi_crowsnest', name: 'Crow\'s Nest Cocoa', items: ['pi_doubloon', 'pi_doubloon', 'milk', 'pi_vanilla', 'honey'], cup: 'pi_barrel', top: 'cream', color: '#a0603c', from: 13 },
    { id: 'pi_xmarks', name: 'X Marks the Sip', items: ['pi_passion', 'pi_passion', 'pi_mango', 'pi_pineapple', 'pi_lime', 'pi_vanilla', 'honey'], cup: 'bottle', top: 'pi_map', color: '#e85a8a', ice: 2, from: 18 },
    { id: 'pi_treasure', name: 'Captain\'s Treasure', items: ['milk', 'honey', 'pi_banana', 'pi_lime', 'pi_pineapple', 'pi_mango', 'pi_vanilla', 'pi_doubloon', 'pi_passion'], cup: 'pi_goblet', top: 'pi_map', color: '#ffb52e', from: 23 },
  ],
  cups: ['mug', 'bottle', 'pi_barrel', 'pi_goblet'], tops: ['cream', 'pi_flag', 'pi_wheel', 'pi_map'], guests: [cats(PIRATE_CLOTHES, 5, ['Purrr...', 'Ahoy! Mew!', 'Yarrr-meow!', 'Land ahoy!', 'Shiver me whiskers!']), piChesty, piMoppy],
  shop: ['pi_mango', 'pi_vanilla', 'pi_doubloon', 'pi_passion'],   // ingredients to buy, cheapest first
  crew: {   // the ship's crew
    taker: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'coat', c: '#a83a4c', d: '#fff0d0', e: '#ffd05a' }, hat: 'pi_captain', hatColor: '#3f3a5c', eyes: '#9be86a' },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'stripes', c: '#fff4e4', d: '#3f7fa8' }, hat: 'pi_bandana', hatColor: '#d9485a' },
    mixer: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'overalls', c: '#5a6fa0', d: '#fff4e4' }, hat: 'pi_cook', bob: 1 },
    server: { animal: 'cat', fur: 'grey', pattern: '', wear: { k: 'sweater', c: '#2f5a80', d: '#fff0d0' }, hat: 'pi_lookout', hatColor: '#e8b03f', eyes: '#ffd75a' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'dress', c: '#2f8a8a', d: '#ffe0a0' }, hat: 'pi_mapper', hatColor: '#9a5a3a', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: paintPiCabin(), table: paintPiTable(), cauldron: paintCauldron('#4f6a80'), front: paintPiFront(), ...paintPiSea() }), view: drawPiSea, bar: piBar, brew: '#5fd0c0', fire: 'coals',
  // the ship's clock ticks, and rush hour rings the little brass bell
  live(g, p, t, boat) { const hand = (a, l, c) => { for (let i = 0; i < l; i++) p.dot(583 + Math.cos(a) * i, 34 + Math.sin(a) * i, c); }; hand(t * .1 - 1.6, 7, '#5a3a40'); hand(t * .012 + .4, 5, '#c8485a'); const s = boat > 0 ? Math.round(Math.sin(t * 11) * 2) : 0; p.rect(583, 52, 1, 4, '#5a2f34'); p.ball(583 + s, 59, 4, 4, '#ffca5a', .4); p.rect(578 + s, 62, 11, 2, '#e0a030').rect(583 - s, 64, 2, 2, '#8a5a34'); },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 9 + x) > 0 ? 1 : 0; p.rect(x - 2, y + 1, 5, 5, '#4f9a80').rect(x - 2, y + 1, 1, 5, '#a8e8c8').rect(x - 1, y - 3, 3, 4, '#fff4dc').rect(x + 1, y - 1, 1, 4, '#e8d0b0'); p.rect(x, y - 6 - f, 1, 3 + f, '#ffb03a').dot(x, y - 4, '#fff8d0'); },     // a candle in a green bottle
  // brass ship lanterns swing together as the ship rolls
  drawLamp(p, x, y, s, t) { const w = Math.round(Math.sin(t * .75) * 3); for (let i = 0; i < y; i++) p.dot(x + w * i / y, i, '#42242f'); const X = x + w; p.rect(X - 2, y - 2, 5, 2, '#c98a34').rect(X - 4, y, 9, 2, '#ffd06a').rect(X - 5, y + 2, 11, 10, '#a86a28').rect(X - 4, y + 3, 9, 8, '#ffe49a').rect(X - 2, y + 4, 5, 6, '#fffbe0').rect(X, y + 2, 1, 10, '#a86a28').rect(X - 6, y + 12, 13, 2, '#e0a03a').rect(X - 6, y + 12, 13, 1, '#fff0a8'); },
  // golden dust in the sunshine, and a twinkle on the treasure
  air(g, p, t) { for (let i = 0; i < 16; i++) { g.globalAlpha = .2 + .35 * Math.sin(t * .6 + i * 2) ** 2; p.rect(150 + (i * 53 + t * (2 + i % 3)) % 260, 100 + (i * 37) % 120 + Math.sin(t * .5 + i) * 6, 1 + (i & 1), 1, '#ffeab8'); } g.globalAlpha = 1; for (const [x, y, k] of [[561, 240, 0], [577, 244, 2], [570, 236, 4]]) if (Math.sin(t * 1.6 + k) > .75) p.rect(x - 2, y, 5, 1, '#fffbe0').rect(x, y - 2, 1, 5, '#fffbe0'); },
  ambient: '#b8a6ba', warm: .85, sky: '#ffd0b0', floor: '#a07868', fireLight: '#ff8a48', lampLight: '#ffb84a', lampPool: '#d99048', candleLight: '#ffc870', lampGlow: .28, fly: null,
  rush: { come: 'Rush hour! A friendly ship is here.', go: 'The ship is sailing on. Phew, great work!', fx: 'bell' },
  // a bouncy little sea song, with waves, creaky boards, gulls and a faraway bell
  sound: { chords: [[50, 57, 65], [50, 57, 65], [48, 55, 64], [48, 55, 64], [46, 53, 62], [53, 60, 65], [45, 52, 61], [50, 57, 65]], scale: [62, 64, 65, 67, 69, 72, 74, 76, 77], step: .27, every: 6, lead: ['triangle', .7, .05], busy: [.7, .3], wind: .05,
    nature(S, A, t, b) { if (b % 16 === 0) wave(S, A, t, 240, 900, 5, .11); if (b % 12 === 7 && Math.random() < .5) S.tone('nature', 190, t, .5, .014, 'triangle', 150); if (b % 24 === 14 && Math.random() < .5) for (let i = 0; i < 3; i++) S.tone('nature', 1450, t + i * .26, .19, .01, 'triangle', 930); if (b === 40) for (const d of [0, .45]) S.tone('nature', 1240, t + d, 1, .009, 'sine'); } },
};
