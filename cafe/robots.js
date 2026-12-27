'use strict';
/* Cat Potion Café: café 7, a cheerful diner in a shining robot city. */

/* ───────── Ingredients and toppings. Everything here is a treat you'd really want to eat ───────── */
// A little gear shape, used for gummies, clips and cookies
const robotCog = (p, x, y, r, c, n = 6, hub = null) => {
  const q = ramp(c), X = Math.round(x), Y = Math.round(y); for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const d = Math.hypot(a, b); if (d > r + .3 || (d > r - 1.7 && Math.cos(Math.atan2(b, a) * n) < -.2)) continue; p.dot(X + a, Y + b, d < r * .36 ? hub || q[0] : q[Math.max(1, Math.min(4, Math.round(2.3 - (a + b) / r)))]); }
};
Object.assign(ICONS, {
  ro_spark(p) { p.ball(10, 15, 9, 4, '#ff8f6a', .3); for (let i = 0; i < 8; i++) p.flat(10, 13 - i, 7 - i * .8, 1.6, ['#ffd23f', '#ffe27a', '#fff2b0'][i % 3]); for (const [x, y] of [[6, 11], [11, 9], [13, 12], [9, 6]]) p.rect(x, y, 2, 2, '#ffffff'); for (const [x, y] of [[3, 5], [16, 3], [17, 9]]) p.rect(x - 1, y, 3, 1, '#ffb83f').rect(x, y - 1, 1, 3, '#ffb83f').dot(x, y, '#ffffff'); },
  ro_gummy(p) { for (const [x, y, c] of [[6, 5, '#ff6f9f'], [14, 9, '#5fd86a'], [6, 14, '#ffa83f']]) { robotCog(p, x, y, 5, c, 6, '#fff0d8'); p.rect(x - 2, y - 3, 2, 1, '#ffffff'); } },
  ro_mint(p) { leafShape(p, 10, 18, -.95, -.95, '#3fc88a'); leafShape(p, 10, 18, .95, -.95, '#3fc88a'); leafShape(p, 10, 15, 0, -1.6, '#6fe8a8'); p.rect(10, 5, 1, 11, '#f0fff0').rect(7, 8, 3, 1, '#f0fff0').rect(11, 11, 3, 1, '#f0fff0'); for (const [x, y] of [[6, 7], [13, 10], [9, 3]]) p.rect(x, y, 3, 3, '#ffe04a'); },
  ro_lime(p) { p.ball(10, 10, 8.4, 8.4, '#6fc83a', .3); p.flat(10, 10, 7, 7, '#f4ffd8'); p.flat(10, 10, 6, 6, '#b4f04a'); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; for (let j = -6; j <= 6; j++) p.dot(10 + Math.cos(a) * j, 10 + Math.sin(a) * j, '#f4ffd8'); } p.rect(9, 9, 3, 3, '#ffffff'); p.rect(5, 6, 2, 1, '#ffffff'); },
  ro_oat(p) { p.poly([[4, 6], [7, 1], [14, 1], [16, 6]], '#ffffff'); p.rect(4, 6, 12, 13, '#fff4dc').rect(13, 6, 3, 13, '#d8c8b8').rect(7, 1, 7, 2, '#ff8f9f').rect(4, 6, 12, 1, '#5fc8c0').rect(4, 16, 12, 3, '#5fc8c0'); p.rect(6, 9, 2, 3, '#4a3a5a').rect(11, 9, 2, 3, '#4a3a5a').rect(8, 13, 3, 1, '#4a3a5a').dot(7, 12, '#4a3a5a').dot(11, 12, '#4a3a5a'); },
  ro_banana(p) { for (let i = 0; i < 26; i++) { const a = .1 + i / 25 * 1.75, w = 1.2 + Math.sin(i / 25 * Math.PI) * 2.2; p.ball(4 + Math.cos(a) * 12, 4 + Math.sin(a) * 12, w, w, '#ffd83f', .4); } p.rect(14, 2, 3, 3, '#8a6a3a').rect(1, 14, 2, 2, '#8a6a3a'); for (const [x, y] of [[1, 5], [3, 8], [1, 11]]) p.rect(x - 1, y, 5, 1, '#5fd8e8'); p.rect(12, 10, 2, 2, '#ff6f6a').rect(9, 13, 2, 2, '#ff6f6a'); },
  ro_popcorn(p) { for (const [x, y] of [[4, 5], [8, 2], [12, 4], [15, 6], [7, 6], [11, 7]]) p.rect(x - 1, y - 1, 5, 5, '#fff6d8').rect(x - 1, y - 1, 5, 1, '#ffffff').rect(x + 1, y + 1, 2, 2, '#ffd35f').rect(x - 1, y + 3, 5, 1, '#e8c890'); p.poly([[3, 9], [18, 9], [16, 19], [5, 19]], '#fff4e8'); for (const x of [4, 9, 14]) p.poly([[x, 9], [x + 3, 9], [x + 2, 19], [x + 1, 19]], '#ef5a6a'); },
  ro_spring(p) { for (let i = 0; i < 3; i++) { const y = 1 + i * 6; if (i < 2) for (let j = 0; j < 13; j++) p.rect(3 + j, y + 6.5 - j * .25, 1, 2, '#a85a28'); for (let j = 0; j < 16; j++) p.rect(2 + j, y + j * .2, 1, 4, j < 6 ? '#ffc060' : j > 11 ? '#d07a30' : '#f09a40').rect(2 + j, y + j * .2, 1, 1, '#ffe4b0'); } p.ball(3, 2.5, 2, 2, '#ffc060', .4); p.ball(17, 18, 2, 2, '#d07a30'); },
  ro_neon(p) { for (const [x, y, c] of [[6, 13, '#ff3fa8'], [14, 13, '#3fd8ff'], [10, 6, '#b45fff']]) { p.flat(x, y, 5, 5, ramp(c)[3]); p.ball(x, y, 4, 4, c, .3); p.rect(x - 2, y - 2, 2, 2, '#ffffff'); } p.rect(9, 1, 3, 2, '#5fd86a'); },
  // toppings
  ro_bolt(p) { p.ball(10, 5, 7, 4, '#e8a860', .4); p.rect(4, 5, 13, 3, '#d08a4a').rect(8, 3, 5, 2, '#a8683a'); p.rect(7, 8, 6, 11, '#e8b070').rect(7, 8, 2, 11, '#ffd8a0'); for (const y of [10, 13, 16]) p.rect(6, y, 8, 1, '#a8683a'); p.dot(6, 4, '#fff4e0').dot(13, 5, '#fff4e0'); },
  ro_pop(p) { p.rect(9, 9, 2, 11, '#f4f8ff').rect(10, 9, 1, 11, '#b8c8d8'); p.ball(10, 6, 5.4, 5.4, '#ff4f8f', .5); p.rect(7, 3, 2, 2, '#ffffff'); for (const s of [-1, 1]) for (const y of [2, 5, 8]) p.rect(10 + s * (y === 5 ? 9 : 8) - 1, y, 2, 2, '#ffd84a'); },
  ro_mallow(p) { for (const [x, y, c] of [[2, 9, '#ffb0d0'], [11, 10, '#a8ecec'], [6, 2, '#fff0a8']]) p.rect(x, y, 8, 8, c).rect(x, y, 8, 2, '#ffffff').rect(x, y, 2, 8, '#ffffff').rect(x + 7, y + 2, 1, 6, mix(c, '#7a5a9a', .3)); },
  ro_catbot(p) { p.poly([[3, 9], [3, 1], [9, 6]], '#c88a50'); p.poly([[17, 9], [17, 1], [11, 6]], '#c88a50'); p.rect(2, 6, 16, 12, '#e8b070').rect(2, 6, 16, 2, '#ffd8a0').rect(2, 16, 16, 2, '#b87840'); p.rect(4, 9, 12, 6, '#fff4e4'); p.rect(6, 10, 2, 3, '#7a4a3a').rect(12, 10, 2, 3, '#7a4a3a').rect(9, 12, 2, 1, '#ff6f8f').rect(8, 13, 4, 1, '#7a4a3a'); p.rect(9, 2, 2, 4, '#b87840'); p.ball(10, 2, 1.8, 1.8, '#ff6f8f', .5); },
});
Object.assign(MORE_NAMES, { ro_spark: 'spark sugar', ro_gummy: 'gear gummies', ro_mint: 'circuit mint', ro_lime: 'laser limes', ro_oat: 'oat milk', ro_banana: 'turbo bananas', ro_popcorn: 'pixel popcorn', ro_spring: 'caramel springs', ro_neon: 'neon berries', ro_bolt: 'a bolt cookie', ro_pop: 'a lollipop', ro_mallow: 'pixel mallows', ro_catbot: 'a cat cookie', ro_battery: 'battery cup', ro_bulb: 'light bulb glass', ro_robocup: 'robot cup' });

/* ───────── Cups ───────── */
Object.assign(CUP_SHAPE, { ro_battery: t => t > .9 ? .15 : t > .86 ? .22 : .28, ro_bulb: t => t < .16 ? .15 : t < .3 ? .15 + (t - .16) * .85 : t > .88 ? .27 : Math.sqrt(Math.max(.07, .17 - (t - .6) ** 2 * 1.1)), ro_robocup: t => t < .06 ? .22 : .33 });
Object.assign(CUP_LINE, { ro_battery: .7, ro_bulb: .68, ro_robocup: .74 });
Object.assign(CUP_TINT, { ro_battery: ['#e8fff4', '#b8ecdc', '#4fa898'], ro_bulb: ['#fffbe0', '#ffeeb0', '#d8a83f'], ro_robocup: ['#ffe8f0', '#ffc4d4', '#c86f8f'] });
// The parts that make each cup special, painted on top of the glass. s turns cup sizes into pixels
const robotTrim = {
  ro_battery(p, x, y, s) { p.rect(x - s(.28), y - s(.13), s(.56), s(.13), '#ff7a8a').rect(x - s(.28), y - s(.13), s(.56), Math.max(1, s(.03)), '#ffc0c8'); p.rect(x - s(.15), y - s(1), s(.3), s(.08), '#c8d8e8').rect(x - s(.15), y - s(1), s(.3), Math.max(1, s(.03)), '#ffffff'); p.poly([[x + s(.06), y - s(.56)], [x - s(.13), y - s(.34)], [x - s(.01), y - s(.34)], [x - s(.06), y - s(.16)], [x + s(.14), y - s(.42)], [x + s(.02), y - s(.42)]], '#fff27a'); },
  ro_bulb(p, x, y, s) { for (let i = 0; i < 3; i++) p.rect(x - s(.17), y - s(.05 + i * .055), s(.34), Math.max(1, s(.035)), i % 2 ? '#fff0b0' : '#d8a83f'); },
  ro_robocup(p, x, y, s) { for (const k of [-1, 1]) { p.rect(x + k * s(.38) - s(.05), y - s(.6), s(.1), s(.2), '#ffd05a'); p.rect(x + k * s(.15) - s(.05), y - s(.5), s(.1), s(.13), '#3a2a50').rect(x + k * s(.15) - s(.05), y - s(.5), Math.max(1, s(.04)), Math.max(1, s(.04)), '#ffffff'); } p.rect(x - s(.08), y - s(.25), s(.16), Math.max(1, s(.045)), '#3a2a50'); for (const k of [-1, 1]) p.rect(x + k * s(.1) - s(.02), y - s(.3), Math.max(1, s(.045)), Math.max(1, s(.05)), '#3a2a50'); },
};
// The usual cup painter does its job first, and then the robot parts go on
const robotPlainCup = drawCup;
drawCup = function (g, kind, cx, by, H, ...more) { robotPlainCup(g, kind, cx, by, H, ...more); if (robotTrim[kind]) robotTrim[kind](new Px(g), cx, by, v => Math.max(1, Math.round(v * H))); };

/* ───────── The view: a busy, shiny city ───────── */
// One rounded tower. kind: 0 = dome, 1 = flying saucer top, 2 = rings, 3 = roof garden
function robotTower(p, R, x, base, w, h, c, kind, dim = 0) {
  const haze = v => dim ? mix(v, '#c4ecee', dim) : v, q = ramp(c).map(haze), y = base - h, m = x + w / 2;
  if (kind === 1) p.rect(m - 1, y - w * .5 - 9, 2, 10, q[1]).dot(m, y - w * .5 - 10, haze('#ff5f7a'));
  if (kind === 0) p.rect(m - 1, y - w * .55 - 6, 1, 8, q[1]).rect(m - 2, y - w * .55 - 7, 3, 2, haze('#ffd84a'));
  if (kind !== 3) p.ball(m, y + 1, w / 2, w * .55, q, .3);
  p.rect(x, y, w, h, q[2]).rect(x, y, Math.max(1, w * .16), h, q[4]).rect(x + w * .16, y, Math.max(1, w * .12), h, q[3]).rect(x + w * .78, y, w * .22, h, q[1]);
  for (let j = y + 4; j < base - 3; j += 5) for (let i = 3; i < w - 3; i += 4) p.rect(x + i, j, 2, 3, haze(R() > .3 ? ['#fff6b8', '#ffe07a', '#ffffff'][Math.floor(R() * 3)] : mix(c, '#3a4a88', .5)));
  if (kind === 1) { p.ball(m, y - w * .3, w * .95, 4.5, q, .4); for (let i = -2; i < 3; i++) p.rect(m + i * w * .3 - 1, y - w * .3, 2, 2, haze('#fff2a0')); }
  if (kind === 2) for (const k of [.12, .45, .78]) p.rect(x - 2, y + h * k, w + 4, 3, haze('#ffd05a')).rect(x - 2, y + h * k, w + 4, 1, haze('#fff6c8'));
  if (kind === 3) { p.rect(x - 1, y - 2, w + 2, 3, q[4]); for (let i = 0; i < w; i += 4) p.ball(x + i + 2, y - 4, 3, 3, haze(i % 8 ? '#5fc87a' : '#8fe07a'), .3); }
}
function paintRobotCity() {
  const w = 640, h = 90, sky = new Px(w, h), far = new Px(w, h), mid = new Px(w, h), near = new Px(w, h), R = seeded(707);
  fade(sky, 0, 0, w, h, ['#4fb8e8', '#74cdee', '#a0e0f0', '#cdf0ea', '#fff2cc', '#ffdcc0']); sky.ball(330, 40, 11, 11, '#fff2b0', 1);
  for (let x = 4; x < w; x += 17) robotTower(far, R, x, h, 9 + R() * 6, 28 + R() * 34, any2(R, '#9a8fe0', '#6fb8e0', '#e09ac0'), Math.floor(R() * 4), .55);
  for (const [x, W, H, c, k] of [[8, 22, 50, '#ff9ab0', 0], [52, 20, 40, '#5fc8c0', 3], [128, 22, 56, '#ffc45f', 2], [172, 26, 40, '#ff8f8a', 0], [222, 20, 60, '#8f9af0', 1], [268, 30, 38, '#5fd0b8', 3], [322, 20, 52, '#ff9fc8', 2], [366, 22, 42, '#ffd06a', 1], [402, 26, 58, '#5fb8e8', 0], [446, 22, 40, '#ff9a8a', 3], [500, 24, 48, '#b08ff0', 2], [556, 24, 54, '#ff9ab8', 0], [602, 26, 42, '#5fd0c0', 1]]) robotTower(mid, R, x, h, W, H, c, k, .12);
  // the monorail track, roof gardens and a little station
  for (let x = 20; x < w; x += 58) near.rect(x, 58, 5, 32, '#d8e4ee').rect(x, 58, 1, 32, '#ffffff').rect(x + 4, 58, 1, 32, '#8fa8c8').rect(x - 3, 56, 11, 3, '#b8c8dc'); near.rect(0, 53, w, 4, '#eef4fa').rect(0, 53, w, 1, '#ffffff').rect(0, 56, w, 1, '#8fa8c8');
  for (let x = -6, i = 0; x < w; x += 40, i++) { const H = 12 + R() * 7, c = ['#ff8fa8', '#4fbfb4', '#ffc85a', '#8f8fe8'][i % 4], W = 33; near.ball(x + W / 2, h - H, W / 2, 5, c, .4); near.rect(x, h - H, W, H, ramp(c)[2]).rect(x, h - H, 3, H, ramp(c)[4]).rect(x + W - 5, h - H, 5, H, ramp(c)[1]); for (let k = 6; k < W - 7; k += 6) near.rect(x + k, h - H + 4, 3, 4, '#fff2a8'); }
  return { sky: sky.c, far: far.c, mid: mid.c, near: near.c, cogs: [paintCog(14, 10, '#ffc83f'), paintCog(9, 7, '#ff8fa8'), paintCog(7, 6, '#fff0d0')] };
}
const any2 = (R, ...a) => a[Math.floor(R() * a.length)];
// A wall gear, painted 6 times as it turns by one tooth
function paintCog(r, teeth, c) {
  const q = ramp(c), n = r * 2 + 4; return Array.from({ length: 6 }, (_, f) => { const p = new Px(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = x + .5 - n / 2, b = y + .5 - n / 2, d = Math.hypot(a, b), tooth = Math.cos((Math.atan2(b, a) - f / 6 * TAU / teeth) * teeth) > 0; if (d > (tooth ? r : r - 2.6) || d < r * .22) continue; p.dot(x, y, d < r * .42 ? q[1] : d > r * .62 && d < r * .72 ? q[1] : q[Math.max(1, Math.min(4, Math.round(2.3 - (a + b) / r)))]); } return p.outline().c; });
}
// Flying car. way is 1 for right and -1 for left
function robotCar(p, x, y, c, way) { p.ball(x - way, y - 3, 5, 3.4, '#bff0ff', .5); p.ball(x, y, 9, 3, c, .4); p.rect(x - 6, y + 2, 12, 1, '#8ff4ff'); p.rect(x + way * 8, y - 1, 2, 1, '#fff6b0').rect(x - way * 8 - 1, y - 1, 2, 2, '#ff5f7a'); p.rect(x - way - 1, y - 3, 2, 2, '#ffb05a'); }
// A delivery drone with a parcel or a drink
function robotDrone(p, x, y, t, c = '#ffffff') { const f = Math.floor(t * 14) % 2 ? 4 : 2; for (const s of [-1, 1]) p.rect(x + s * 7 - f, y - 4, f * 2, 1, '#5f7f98').rect(x + s * 7, y - 4, 1, 3, '#5f7f98'); p.rect(x - 7, y - 1, 15, 1, '#5f7f98'); p.ball(x, y, 4, 3, c, .5); p.rect(x - 2, y - 1, 1, 2, '#3a3a5a').rect(x + 1, y - 1, 1, 2, '#3a3a5a'); p.rect(x - 1, y + 3, 1, 2, '#5f7f98').rect(x - 3, y + 5, 7, 5, '#e8b070').rect(x, y + 5, 1, 5, '#ff7a8a').rect(x - 3, y + 5, 7, 1, '#ffd8a0'); }
// One monorail train. Guests look out of the windows of the rush hour one
function robotTrain(p, x, y, cars, c, full, t) {
  for (let i = 0; i < cars; i++) { const X = x + i * 47; p.rect(X, y - 13, 45, 13, '#fffaf0').rect(X, y - 13, 45, 1, '#ffffff').rect(X, y - 4, 45, 3, c).rect(X, y - 1, 45, 1, '#8f9ab8').rect(X + 45, y - 9, 2, 6, '#6f7f9a'); if (!i) p.poly([[X - 9, y], [X - 7, y - 7], [X, y - 13], [X, y]], '#fffaf0').poly([[X - 6, y - 6], [X, y - 11], [X, y - 6]], '#5fa8d8').rect(X - 9, y - 3, 9, 2, c);
    for (let k = 0; k < 4; k++) { const a = X + 3 + k * 10, b = full ? Math.round(Math.max(0, Math.sin(t * 4 + i * 2 + k))) : 0; p.rect(a, y - 11, 8, 6, full ? '#5a78b0' : '#8fd8f0'); if (full) { const f = ['#f0a050', '#f4f0f6', '#8f97b5', '#f5dfb8'][(i + k) % 4]; p.rect(a + 2, y - 9 - b, 5, 4 + b, f).rect(a + 2, y - 10 - b, 1, 1, f).rect(a + 6, y - 10 - b, 1, 1, f).dot(a + 3, y - 8 - b, '#2a1a30').dot(a + 5, y - 8 - b, '#2a1a30'); } else p.rect(a, y - 11, 3, 1, '#ffffff'); } }
}
function drawRobotCity(g, p, t, train) {
  g.save(); g.beginPath(); g.rect(114, 4, 296, 72); g.rect(530, 14, 52, 52); g.clip(); g.drawImage(art.sky, -20 + far(0), 0);
  for (let i = 0; i < 5; i++) { g.globalAlpha = .8; puff(p, 90 + (i * 131 + t * (2 + i % 2)) % 520 + far(.04), 16 + i % 3 * 9, .5 + i % 2 * .3); } g.globalAlpha = 1; g.drawImage(art.far, -20 + far(.08), 0);
  // tiny cars far away, and a blimp shaped like a cat
  for (let i = 0; i < 7; i++) { const x = (i * 97 + t * (9 + i % 3 * 3)) % 640 - 20 + far(.12), y = 26 + i % 4 * 8; p.rect(x, y, 5, 2, ['#ff7a8a', '#ffd05a', '#7a7ae0'][i % 3]).rect(x + 1, y - 1, 2, 1, '#ffffff'); }
  const bx = 640 - (t * 7 + 380) % 760 + far(.14), by = 19 + Math.sin(t * .5) * 2; for (const s of [-1, 1]) p.poly([[bx - 14 + s * 6 - 4, by - 5], [bx - 14 + s * 7, by - 15], [bx - 14 + s * 6 + 4, by - 5]], '#ff9f5a'); p.ball(bx, by, 23, 9, '#ffb05f', .4); p.poly([[bx + 18, by], [bx + 29, by - 8], [bx + 27, by + 7]], '#ff8f5a'); p.rect(bx - 19, by - 2, 2, 3, '#4a2a3a').rect(bx - 9, by - 2, 2, 3, '#4a2a3a').rect(bx - 14, by + 1, 2, 1, '#ff5f7a').rect(bx - 16, by + 4, 2, 1, '#4a2a3a').rect(bx - 14, by + 3, 2, 1, '#4a2a3a').rect(bx - 12, by + 4, 2, 1, '#4a2a3a'); p.rect(bx - 6, by + 9, 13, 4, '#fff4dc').rect(bx - 4, by + 10, 2, 2, '#5fa8d8').rect(bx + 1, by + 10, 2, 2, '#5fa8d8');
  g.drawImage(art.mid, -20 + far(.18), 0);
  // a big screen on one tower takes turns: heart, cup, cat
  const sx = 249 + far(.18), pic = Math.floor(t / 3) % 3; p.rect(sx + 5, 46, 2, 14, '#7f8fb0').rect(sx + 19, 46, 2, 14, '#7f8fb0').rect(sx - 2, 26, 30, 22, '#ffd05a').rect(sx, 28, 26, 18, '#2a2a5a'); g.drawImage(pic ? pic > 1 ? icon('ro_catbot') : cupIcon('ro_robocup', '#5fe0d8', null) : icon('heart'), Math.round(sx + 5), 29, 16, 16);
  for (let i = 0; i < 12; i++) if (Math.sin(t * 1.5 + i * 2.3) > .5) p.rect(118 + (i * 83) % 460 + far(.18), 30 + (i * 17) % 34, 2, 2, '#ffffff');
  for (let i = 0; i < 4; i++) { const way = i % 2 ? -1 : 1, a = (i * 190 + t * (20 + i * 4)) % 700 - 30; robotCar(p, (way > 0 ? a : 640 - a) + far(.24), 14 + i * 9 + Math.sin(t * 1.3 + i) * 1.5, ['#ff6f8f', '#ffc83f', '#5fd0c0', '#9a7af0'][i], way); }
  // the everyday monorail, and a full one that pulls in at rush hour
  g.drawImage(art.near, -20 + far(.3), 0); if (train < .05) robotTrain(p, 660 - (t * 46 + 300) % 1100 + far(.3), 53, 3, '#3fb8b0', false, t); else { const x = 640 - (1 - (1 - train) ** 2) * 482; robotTrain(p, x + far(.3), 53, 6, '#ff6f9a', true, t); }
  for (let i = 0; i < 3; i++) robotDrone(p, (i * 230 + 60 + t * (13 + i * 5)) % 660 - 20 + far(.42), 22 + i * 12 + Math.sin(t * 1.7 + i * 2) * 4, t + i, ['#ffffff', '#ffe08a', '#ffc0d8'][i]);
  g.restore();
}

/* ───────── The room ───────── */
// A copper pipe through a list of points, with shiny joints
function robotPipe(p, pts, w = 6, c = '#d8874f') {
  const q = ramp(c); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [x, y] = pts[i]; if (a === x) p.rect(a, Math.min(b, y), w, Math.abs(b - y), q[2]).rect(a + 1, Math.min(b, y), 1, Math.abs(b - y), q[4]).rect(a + w - 1, Math.min(b, y), 1, Math.abs(b - y), q[1]); else p.rect(Math.min(a, x), b, Math.abs(a - x), w, q[2]).rect(Math.min(a, x), b + 1, Math.abs(a - x), 1, q[4]).rect(Math.min(a, x), b + w - 1, Math.abs(a - x), 1, q[1]); }
  for (const [x, y] of pts) p.rect(x - 1, y - 1, w + 2, w + 2, q[1]).rect(x, y, w, w, q[3]).rect(x + 1, y + 1, 2, 2, q[4]);
}
function paintRobotDiner() {
  const W = 600, p = new Px(W, 270), R = seeded(77), wall = 114;
  // mint wall panels with rivets, and a teal band behind the conveyor belt
  p.rect(0, 0, W, wall, '#a4e0cc'); for (let x = 0; x < W; x += 50) { p.rect(x, 0, 49, 78, '#a8e4d0').rect(x, 0, 1, 78, '#d8fbea').rect(x + 48, 0, 2, 78, '#7cc4b0'); for (const y of [14, 70]) p.rect(x + 4, y, 2, 2, '#6fb4a4').rect(x + 43, y, 2, 2, '#6fb4a4'); }
  p.rect(0, 77, W, 37, '#2f8f90').rect(0, 77, W, 3, '#fff2d0').rect(0, 80, W, 1, '#1f6a74'); for (let x = 0; x < W; x += 12) p.rect(x, 82, 1, 28, '#277c80').rect(x + 1, 82, 1, 28, '#45a8a4'); p.rect(0, wall - 5, W, 5, '#ffc83f').rect(0, wall - 5, W, 1, '#fff0b0').rect(0, wall - 1, W, 3, '#1f5a68');
  // diner floor: cream and pink squares
  for (let y = wall + 2, r = 0; y < 270; y += 18, r++) for (let x = -(r % 2) * 28, i = 0; x < W; x += 28, i++) { const c = (i + (r % 2 ? 1 : 0) + r) % 2 ? '#fff0d8' : '#f4aeb0'; p.rect(x, y, 28, 18, c).rect(x, y, 28, 1, mix(c, '#ffffff', .6)).rect(x, y + 17, 28, 1, mix(c, '#a86a88', .35)).rect(x + 27, y, 1, 18, mix(c, '#a86a88', .25)); if (R() > .7) p.rect(x + 5 + R() * 12, y + 4 + R() * 8, 6, 1, mix(c, '#ffffff', .6)); }
  // a big gear rug
  for (let y = 166; y < 260; y++) for (let x = 174; x < 446; x++) { const a = (x - 310) / 132, b = (y - 213) / 44, d = Math.hypot(a, b), k = Math.cos(Math.atan2(b, a) * 12) > .1 ? 1 : .87; if (d > k) continue; const c = d > k - .035 ? '#2a7a80' : d > .8 ? '#3fb4ac' : d > .76 ? '#fff2d0' : d > .5 ? '#ffc94f' : d > .46 ? '#fff2d0' : d > .2 ? '#ff8fa4' : '#fff2d0'; p.dot(x, y, (x * 3 + y * 5) % 11 ? c : mix(c, '#5a3a68', .1)); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; p.ball(310 + Math.cos(a) * 83, 213 + Math.sin(a) * 27, 5, 3, '#2a9a96', .4); }
  // the long panorama window, round at the ends like a train window
  const pill = (d, c) => { p.flat(148, 38, 34 + d, 30 + d, c); p.flat(376, 38, 34 + d, 30 + d, c); p.rect(148, 8 - d, 228, 60 + d * 2, c); }; pill(7, '#1f6a74'); pill(6, '#fff4d8'); pill(4, '#ffc83f'); pill(2, '#e89a3a'); pill(1, '#1f6a74'); hole(p, () => pill(-1, '#000000'));
  for (const x of [204, 316]) p.rect(x, 8, 5, 60, '#fff4d8').rect(x, 8, 1, 60, '#ffffff').rect(x + 4, 8, 1, 60, '#d8a05a').rect(x - 2, 6, 9, 4, '#ffc83f').rect(x - 2, 66, 9, 4, '#ffc83f'); for (let x = 154; x < 376; x += 18) p.rect(x, 3, 2, 2, '#d88a3a').rect(x, 71, 2, 2, '#d88a3a');
  // one round window by the mixer
  p.flat(556, 40, 27, 27, '#1f6a74'); p.ball(556, 40, 26, 26, '#ff8fa8', .5); p.flat(556, 40, 21, 21, '#a8486a'); hole(p, () => p.flat(556, 40, 19, 19, '#000000')); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .4; p.rect(556 + Math.cos(a) * 23 - 1, 40 + Math.sin(a) * 23 - 1, 2, 2, '#fff0d0'); }
  // pipes that run up to the ceiling and along the top
  robotPipe(p, [[0, 0], [594, 0]], 5); robotPipe(p, [[430, 0], [430, 60]]); robotPipe(p, [[504, 0], [504, 64]]); robotPipe(p, [[590, 0], [590, 86], [512, 86]], 5, '#ff9ab0');
  // the potion boiler: a round pink oven with dials
  p.ball(470, 60, 47, 42, '#ff8fa4', .5); p.rect(423, 60, 94, 60, '#ff8fa4').rect(423, 60, 3, 60, '#ffd0d4').rect(512, 60, 5, 60, '#c85f84'); p.rect(423, 50, 94, 4, '#fff2d0').rect(423, 53, 94, 1, '#c85f84'); p.flat(470, 85, 35, 33, '#fff2d0'); p.flat(470, 85, 33, 32, '#c85f84'); p.flat(470, 86, 31, 31, '#3a2048'); p.rect(439, 86, 62, 34, '#3a2048').rect(435, 86, 4, 34, '#fff2d0').rect(501, 86, 4, 34, '#fff2d0');
  for (const x of [446, 494]) { p.ball(x, 38, 7, 7, '#ffc83f', .4); p.flat(x, 38, 5, 5, '#fffaf0'); p.rect(x - 3, 41, 1, 1, '#4a3a5a').rect(x + 2, 41, 1, 1, '#ff5f7a'); } p.rect(416, 118, 108, 6, '#ffc83f').rect(416, 118, 108, 1, '#fff6c8').rect(416, 123, 108, 2, '#a8683a');
  // the conveyor belt the jars ride on
  p.rect(112, 109, 304, 9, '#3a4a6a').rect(112, 109, 304, 1, '#8fa4c0').rect(112, 117, 304, 1, '#22304a').rect(110, 106, 4, 14, '#ffc83f').rect(414, 106, 4, 14, '#ffc83f'); for (let x = 122; x < 414; x += 48) p.rect(x, 118, 6, 7, '#ff8fa4').rect(x, 118, 1, 7, '#ffd0d4').rect(x - 2, 124, 10, 2, '#a8486a');
  // counter, a menu screen and a rail of cups
  counterBox(p, 0, 106, '#fff2d8', '#ff8a9a', 17); p.rect(4, 102, 98, 3, '#ffc83f'); for (let x = 10; x < 100; x += 17) p.ball(x + 1, 113, 3, 3, '#ffe07a', .4);
  p.rect(8, 13, 86, 46, '#1f6a74').rect(9, 14, 84, 44, '#fff4d8').rect(12, 17, 78, 38, '#24406a').rect(48, 9, 6, 6, '#ffc83f');
  [['ro_battery', 13, 18, '#ff9ab0'], ['ro_bulb', 31, 18, '#ffd84a'], ['ro_robocup', 50, 17, '#6fe0d0']].forEach(([k, x, h, c]) => drawCup(p.g, k, x, 88, h, .65, c, [], 0, .8)); p.g.drawImage(icon('ro_catbot'), 62, 68, 20, 20); p.g.drawImage(icon('ro_bolt'), 82, 68, 20, 20);
  // corner things: a charging spot, a box of spare gears and a flower with gear petals
  p.flat(552, 254, 34, 12, '#2a7a80'); p.flat(552, 253, 32, 11, '#3fd0c0'); p.flat(552, 253, 26, 8.5, '#eafff8'); p.poly([[555, 245], [545, 254], [551, 254], [548, 262], [560, 251], [553, 251]], '#ffb02f');
  p.rect(6, 146, 24, 15, '#ff8fa4').rect(6, 146, 24, 2, '#ffd0d4').rect(6, 159, 24, 2, '#b85a7a'); robotCog(p, 12, 140, 6, '#ffc83f'); robotCog(p, 23, 142, 5, '#5fc8c0');
  for (const [x, y, c] of [[14, 254, '#ff7a9a'], [586, 176, '#ffb83f']]) { p.rect(x - 6, y, 12, 11, '#5fb8c8').rect(x - 7, y, 14, 3, '#a8e8f0').rect(x + 3, y + 3, 3, 8, '#3f8a9f'); p.rect(x - 1, y - 14, 2, 14, '#3f9a6a'); leafShape(p, x, y - 3, .8, -.5, '#5fc87a'); leafShape(p, x, y - 5, -.8, -.5, '#5fc87a'); robotCog(p, x, y - 17, 7, c, 8, '#fff2b0'); }
  // a round welcome mat with arrows, at the door on the left
  p.rect(32, 256, 60, 14, '#2a7a80').rect(34, 258, 56, 12, '#3fc0b4').rect(34, 258, 56, 1, '#c8fff0'); for (const x of [44, 62, 80]) p.poly([[x - 6, 268], [x, 261], [x + 6, 268], [x + 3, 268], [x, 265], [x - 3, 268]], '#fff2a8');
  here.jars.forEach(j => paintJar(p, j, '#ffc83f')); return p.c;
}
function paintRobotTable() {              // a table with a gear for a top and a bolt for a leg
  const p = new Px(56, 40); p.flat(28, 36, 13, 3, '#b85a7a'); p.flat(28, 35, 12, 2.4, '#ff8fa4'); p.rect(25, 25, 7, 10, '#c8d8e4').rect(25, 25, 2, 10, '#ffffff'); for (const y of [27, 30, 33]) p.rect(24, y, 9, 1, '#7f94ac');
  for (const [d, c] of [[4, '#c8803a'], [0, '#ffd05a']]) { for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * TAU; p.rect(28 + Math.cos(a) * 24 - 2, 19 + d + Math.sin(a) * 6 - 1, 5, 3, c); } p.flat(28, 20 + d, 24, 6.4, c); } p.flat(28, 19.5, 22, 5.2, '#ffe9a0'); p.flat(28, 19.5, 17, 3.8, '#fff8e0'); p.rect(41, 15, 5, 5, '#8a94b8').rect(41, 15, 5, 1, '#d8e4f4'); return p.outline().c;
}
function paintRobotFront() {              // cables and little pennants close to the camera
  const p = new Px(680, 270); for (const [x0, x1, d, c] of [[-10, 190, 9, '#2a5a6a'], [500, 690, 10, '#2a5a6a'], [30, 140, 5, '#a8486a']]) for (let x = x0; x < x1; x++) p.rect(x, Math.sin((x - x0) / (x1 - x0) * Math.PI) * d - 1, 1, 2, c); return p.c;
}
// The scene behind your cup while you pour
function robotBar(g2, w, h, t) {
  const p = new Px(g2); ['#74cdee', '#a0e0f0', '#cdf0ea', '#fff2cc'].forEach((c, i) => p.rect(0, i * 28, w, 28, c)); g2.drawImage(art.far, 60, 10, w, 80, 0, 24, w, 88); g2.drawImage(art.mid, 118, 0, w, 90, 0, 22, w, 90); robotCar(p, (t * 22) % 290 - 20, 20, '#ff6f8f', 1); robotCar(p, 260 - (t * 16) % 290, 38, '#ffc83f', -1);
  p.rect(0, 0, w, 6, '#ffc83f').rect(0, 5, w, 2, '#a8683a'); p.rect(0, 112, w, 38, '#ff8fa4').rect(0, 112, w, 4, '#fff2d8').rect(0, 116, w, 2, '#c85f84').rect(0, 128, w, 12, '#3a4a6a').rect(0, 128, w, 1, '#8fa4c0'); for (let x = -((t * 12) % 16); x < w; x += 16) p.rect(x, 130, 8, 8, '#4f6488'); return p;
}

/* ───────── Clothes for city cats ───────── */
Object.assign(WARDROBE, {
  // a glowing visor pushed up on the forehead
  ro_visor(p, x, y, fx, back, c) { p.rect(x - 13, y + 2, 26, 3, '#3a3a68'); if (back) return; p.rect(x + fx - 11, y, 22, 6, c[1]).rect(x + fx - 10, y + 1, 20, 4, c[3]).rect(x + fx - 10, y + 1, 20, 1, '#ffffff').rect(x + fx + 3, y + 2, 4, 2, '#ffffff'); },
  ro_propeller(p, x, y, fx, back, c) { p.ball(x, y, 9.5, 6, c, .2); p.poly([[x - 3, y - 6], [x + 3, y - 6], [x + 4, y + 4], [x - 4, y + 4]], '#ffe07a'); p.rect(x - 10, y + 2, 20, 2, c[1]); p.rect(x - 1, y - 11, 2, 6, '#8a94b8'); p.ball(x - 5, y - 11, 5, 1.8, '#ff6f8f', .4); p.ball(x + 5, y - 11, 5, 1.8, '#5fc8e8', .4); },
  ro_clip(p, x, y, fx, back, c, look) { robotCog(p, x + 9, y + 2, 5, look.hatColor || '#ffc83f', 6, '#fff6e0'); },
});
const ROBOT_CLOTHES = [
  // mechanics, neon jackets, inventors with aprons, scientists and pilots of flying cars
  () => ({ wear: { k: 'overalls', c: any('#3f8fb8', '#ef7a4a', '#5f6ac0'), d: any('#ffd86a', '#fff0d8', '#ff9ab0') }, hat: any('goggles', 'goggles', 'cap', 'ro_clip'), hatColor: any('#ff8a4a', '#3fa8a0') }),
  () => { const c = any('#ff4f9a', '#1fc8b4', '#ffc81f', '#8f5af0'); return { wear: { k: 'puffer', c, d: '#ffffff' }, hat: any('ro_visor', 'ro_visor', 'headset', 'none'), hatColor: any('#3fe8e0', '#ff6fc0', '#ffe04a') }; },
  () => ({ apron: any('#ef7a5a', '#3f9aa8', '#8a6ad0', '#d9608a'), hat: any('ro_propeller', 'goggles', 'ro_clip'), hatColor: any('#3fb0a8', '#7a6ae0', '#ffa03f') }),
  () => ({ wear: { k: 'coat', c: '#f4f8f8', e: any('#ff6f8f', '#3fb8b0') }, hat: any('goggles', 'glasses', 'ro_propeller'), hatColor: '#7a6ae0' }),
  () => ({ wear: { k: 'flight', c: any('#4a4ab0', '#c84a7a', '#2f8f90'), d: any('#ffe04a', '#5ff0e0') }, hat: any('headset', 'ro_visor', 'goggles'), hatColor: '#ffb03f' }),
];

/* ───────── The robots. They are quite sure nobody can tell ───────── */
const ROBOT_STEEL = ['#46527a', '#7f8fb0', '#b8c8dc', '#e0eaf4', '#ffffff'];
// A cable tail with a plug on the end
function robotPlug(p, o, y) { const s = o.side > 0 ? -1 : 1, X = o.x + s * (o.back ? 4 : 11); for (let i = 0; i < 16; i++) p.rect(X + s * Math.sin(i / 5) * 6, y - i * 1.2, 2, 2, '#4a4a70'); const x = X + s * Math.sin(3.1) * 6, b = y - 20; p.rect(x - 2, b - 4, 7, 6, '#ffc83f').rect(x - 2, b - 4, 7, 1, '#fff0b0').rect(x - 1, b - 8, 2, 4, '#e0eaf4').rect(x + 3, b - 8, 2, 4, '#e0eaf4'); }
const robotBlock = (p, x, y, w, h, c) => { const q = Array.isArray(c) ? c : ramp(c); p.rect(x + 1, y, w - 2, h, q[2]).rect(x, y + 1, w, h - 2, q[2]).rect(x + 1, y, w - 2, 1, q[4]).rect(x, y + 1, 2, h - 2, q[3]).rect(x + w - 2, y + 1, 2, h - 2, q[1]).rect(x + 1, y + h - 1, w - 2, 1, q[1]); };
const robotScrews = (p, x, y, w, h) => { for (const a of [x + 3, x + w - 5]) for (const b of [y + 3, y + h - 5]) p.rect(a, b, 2, 2, '#46527a'); };
// 1: a TV on tank treads with antennas. Its face is only a picture of a cat
const robotTv = blender('ro_tv', (p, o) => {
  const y = o.bob, X = o.x + o.side * .8; if (!o.back) robotPlug(p, o, 56 + y);
  p.ball(o.x, 61, 15, 5, '#4a4a70'); for (let i = 0; i < 5; i++) p.ball(o.x - 10 + i * 5, 61, 2, 2, ROBOT_STEEL, .2); for (let i = 0; i < 5; i++) p.rect(o.x - 11 + i * 5 + o.step, 56, 2, 1, '#8a8ab0');
  robotBlock(p, o.x - 9, 44 + y, 18, 14, '#3fb8b0'); for (const s of [-1, 1]) { p.ball(o.x + s * 11, 48 + y, 2.6, 2.6, ROBOT_STEEL, .3); p.rect(o.x + s * 12 - 1, 49 + y, 3, 5, '#7f8fb0'); p.ball(o.x + s * 12, 55 + y + s * o.step, 3, 2.6, '#ffc83f', .3); } if (!o.back) p.rect(X - 6, 48 + y, 3, 3, '#ff6f8f').rect(X - 1, 48 + y, 3, 3, '#ffe04a').rect(X + 4, 48 + y, 3, 3, '#a8ff8a').rect(X - 6, 53 + y, 13, 1, '#1f7a80');
  for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) p.rect(o.x + s * (3 + i * 1.2), 17 + y - i * 1.7, 2, 2, '#7f8fb0'); p.ball(o.x + s * 13, 4 + y, 2.4, 2.4, s > 0 ? '#ff6f8f' : '#5fe0f0', .6); }
  robotBlock(p, o.x - 18, 18 + y, 36, 27, '#ff9a5a');
  if (o.back) { robotScrews(p, o.x - 18, 18 + y, 36, 27); for (let i = 0; i < 4; i++) p.rect(o.x - 9, 25 + i * 4 + y, 18, 2, '#a8503a'); }
  else { p.rect(X - 14, 21 + y, 28, 20, '#1f2f5a').rect(X - 13, 20 + y, 26, 22, '#1f2f5a'); for (let i = 0; i < 5; i++) p.rect(X - 13, 23 + i * 4 + y, 26, 1, '#28406f'); const c = '#6ffff0'; for (const s of [-1, 1]) { if (o.blink) p.rect(X + s * 7 - 2, 30 + y, 5, 1, c); else if (o.happy) p.rect(X + s * 7 - 2, 29 + y, 1, 2, c).rect(X + s * 7 - 1, 28 + y, 3, 1, c).rect(X + s * 7 + 2, 29 + y, 1, 2, c); else p.rect(X + s * 7 - 1, 26 + y, 3, 6, c); p.rect(X + s * 12 - 2, 33 + y, 3, 1, '#ff9fd0').rect(X + s * 12 - 2, 36 + y, 3, 1, '#ff9fd0'); } p.rect(X - 1, 33 + y, 3, 2, '#ff8fb8').rect(X - 4, 37 + y, 3, 1, c).rect(X - 1, 36 + y, 1, 1, c).rect(X + 1, 36 + y, 1, 1, c).rect(X + 2, 37 + y, 3, 1, c); }
  clipEars(p, o.x, 18 + y, 14, '#8a5fd0'); if (o.back) robotPlug(p, o, 56 + y);
}, ['Beep bop meow!', 'I like fish.exe', 'Purring at 100%!', 'My real face!'], 'boop', .55);
// 2: a round tin bot with a glass dome and one big wheel
const robotDome = blender('ro_dome', (p, o) => {
  const y = o.bob, X = o.x + o.side; if (!o.back) robotPlug(p, o, 54 + y);
  p.ball(o.x, 60, 7, 6, '#4a4a70', .1); p.ball(o.x, 60, 3.4, 3, '#ffc83f', .4); p.rect(o.x + o.step * 2 - 1, 57, 2, 2, '#ffffff'); p.rect(o.x - 9, 54 + y, 2, 6, '#7f8fb0').rect(o.x + 7, 54 + y, 2, 6, '#7f8fb0');
  p.ball(o.x, 46 + y, 14, 11, '#ffd04a', .3); p.rect(o.x - 13, 44 + y, 26, 3, '#fff6d8').rect(o.x - 13, 46 + y, 26, 1, '#c8903a'); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) p.rect(o.x + s * (14 + i % 2) - 1, 45 + i * 2 + y, 3, 1, '#7f8fb0'); p.ball(o.x + s * 15, 54 + y + s * o.step, 2.8, 2.4, '#ff7a8a', .3); }
  p.ball(o.x, 30 + y, 16, 14, '#a8ecf4', .5); p.rect(o.x - 15, 37 + y, 30, 5, '#f4f8ff').rect(o.x - 15, 41 + y, 30, 1, '#8f9ab8');
  if (!o.back) { if (o.blink) p.rect(X - 7, 30 + y, 15, 2, '#2a3a6a'); else { p.flat(X, 30 + y, 8.4, 8.4, '#2a3a6a'); p.flat(X, 30 + y, 7, 7, '#ffffff'); p.flat(X, 30 + (o.happy ? -1 : 0) + y, 4.4, 5, '#ff6f4a'); p.flat(X, 30 + y, 2.4, 3.4, '#2a1a30'); p.rect(X - 4, 26 + y, 3, 3, '#ffffff'); } p.rect(X - 5, 38 + y, 2, 1, '#3a2a50').rect(X - 3, 39 + y, 3, 1, '#3a2a50').rect(X, 38 + y, 1, 1, '#3a2a50').rect(X + 1, 39 + y, 3, 1, '#3a2a50').rect(X + 4, 38 + y, 2, 1, '#3a2a50'); penWhiskers(p, X, 38 + y, 9, '#3a2a50'); p.rect(o.x - 4, 50 + y, 9, 3, '#46527a').rect(o.x - 3, 51 + y, 2, 1, '#8fff9a').rect(o.x, 51 + y, 2, 1, '#ffe04a').rect(o.x + 3, 51 + y, 1, 1, '#ff7a8a'); }
  else p.rect(o.x - 5, 26 + y, 10, 7, '#7fc8dc').rect(o.x - 3, 28 + y, 6, 1, '#ffffff');
  p.rect(o.x - 1, 9 + y, 2, 8, '#7f8fb0'); p.ball(o.x, 8 + y, 3, 3, '#ff5f8a', .6); clipEars(p, o.x, 19 + y, 12, '#3a3a5a'); if (o.back) robotPlug(p, o, 54 + y);
}, ['Beep bop meow!', 'Lick paw. Clank!', 'Paws? Wheels. Mew!', 'No robots here!'], 'boop', .55);
// 3: a tall box bot with a spring neck, light bulb eyes and paper ears held on with tape
const robotBoing = blender('ro_boing', (p, o) => {
  const y = o.bob, X = o.x + o.side, h = y + (o.happy ? -2 : 0); if (!o.back) robotPlug(p, o, 56 + y);
  for (const s of [-1, 1]) { p.rect(o.x + s * 5 - 2, 56, 4, 5, '#7f8fb0'); robotBlock(p, o.x + s * 6 - 4, 60 - Math.max(0, s * o.step) * 2, 9, 5, '#ff7a9a'); }
  robotBlock(p, o.x - 11, 43 + y, 22, 15, '#9a7af0'); for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) p.rect(o.x + s * 13 - 1, 45 + i * 2 + y, 3, 1, i % 2 ? '#7f8fb0' : '#e0eaf4'); p.rect(o.x + s * 13 - 3, 55 + y + s * o.step, 2, 4, '#ffc83f').rect(o.x + s * 13 + 2, 55 + y + s * o.step, 2, 4, '#ffc83f').rect(o.x + s * 13 - 3, 54 + y + s * o.step, 7, 2, '#ffc83f'); }
  for (let i = 0; i < 4; i++) p.rect(o.x - 5 + i % 2, 37 + i * 2 + h, 9, 1, i % 2 ? '#7f8fb0' : '#e0eaf4'); if (!o.back) { p.poly([[X, 54 + y], [X - 5, 49 + y], [X - 3, 46 + y], [X, 48 + y], [X + 3, 46 + y], [X + 5, 49 + y]], '#ff6f8f'); }
  // the ears are only paper, and you can see the tape
  for (const s of [-1, 1]) { const a = o.x + s * 10; p.poly([[a - 6, 17 + h], [a + s * 4, 4 + h], [a + 6, 17 + h]], '#fff4dc'); for (let i = 0; i < 4; i++) p.rect(a - 2 + i, 15 - i * 2 + h, 2, 1, '#ff9cb8'); }
  robotBlock(p, o.x - 17, 15 + h, 34, 23, ROBOT_STEEL); for (const s of [-1, 1]) p.poly([[o.x + s * 10 - 5, 14 + h], [o.x + s * 10 + 4, 12 + h], [o.x + s * 10 + 5, 16 + h], [o.x + s * 10 - 4, 18 + h]], '#ffe07a'); for (const s of [-1, 1]) p.rect(o.x + s * 18 - 1, 23 + h, 3, 7, '#ff7a9a');
  if (o.back) { robotScrews(p, o.x - 17, 17 + h, 34, 20); p.rect(o.x - 6, 23 + h, 12, 8, '#7f8fb0').rect(o.x - 4, 25 + h, 8, 1, '#e0eaf4').rect(o.x - 4, 28 + h, 8, 1, '#e0eaf4'); }
  else { for (const s of [-1, 1]) { const a = X + s * 7; p.flat(a, 24 + h, 5, 5, '#46527a'); if (o.blink) p.rect(a - 4, 24 + h, 8, 1, '#ffe88a'); else { p.flat(a, 24 + h, 4, 4, '#ffe88a'); p.rect(a - 1, 22 + h, 3, 5, '#3a2a50').rect(a - 1, 22 + h, 1, 2, '#ffffff'); } } p.rect(X - 1, 28 + h, 3, 2, '#ff6f8f'); p.rect(X - 7, 32 + h, 15, 4, '#2a2a4a'); for (let i = 0; i < 6; i++) p.rect(X - 6 + i * 2.4, 33 + h + (i % 2), 1, 2, '#8fff9a'); penWhiskers(p, X, 30 + h, 11, '#3a2a50'); }
  if (o.back) robotPlug(p, o, 56 + y);
}, ['Beep bop meow!', 'Boing! Er, purr?', 'Loading cat...', '01 fur, 02 paws!'], 'boop', .55);
// 4: a toaster on little wheels. The toast is cut into cat ears
const robotToast = blender('ro_toast', (p, o) => {
  const y = o.bob, X = o.x + o.side, up = o.happy ? -4 : 0; if (!o.back) robotPlug(p, o, 54 + y); for (const s of [-1, 1]) { p.ball(o.x + s * 9, 61, 4, 4, '#4a4a70'); p.ball(o.x + s * 9, 61, 1.8, 1.8, '#ffffff'); p.dot(o.x + s * 9 + o.step, 59, '#ffc83f'); }
  for (const s of [-1, 1]) { const a = o.x + s * 8; p.poly([[a - 8, 27 + y], [a - 7, 20 + y + up], [a + s * 4, 11 + y + up], [a + 7, 20 + y + up], [a + 8, 27 + y]], '#b8743a'); p.poly([[a - 6, 27 + y], [a - 5, 21 + y + up], [a + s * 3, 14 + y + up], [a + 5, 21 + y + up], [a + 6, 27 + y]], '#ffdc9a'); p.rect(a - 1, 20 + y + up, 3, 2, '#e8b060'); }
  robotBlock(p, o.x - 18, 25 + y, 36, 33, '#6fd0e8'); p.rect(o.x - 15, 25 + y, 30, 2, '#2a4a6a').rect(o.x - 18, 51 + y, 36, 3, '#fff6e0').rect(o.x - 18, 53 + y, 36, 1, '#3f8aa8'); const s = o.side < 0 ? -1 : 1; p.rect(o.x + s * 18 - 1, 31 + y, 3, 12, '#2a4a6a').rect(o.x + s * 19 - 2, 33 + y - up, 5, 4, '#ff7a8a'); for (const k of [-1, 1]) p.ball(o.x + k * 16, 48 + y + k * o.step, 3, 3.4, ROBOT_STEEL, .3);
  if (!o.back) { for (const k of [-1, 1]) { const a = X + k * 8; if (o.blink || o.happy) p.rect(a - 3, 35 + y, 6, 1, '#2a2a4a'); else { p.flat(a, 35 + y, 4, 5, '#ffffff'); p.flat(a + .5, 36 + y, 2.4, 3.4, '#2a2a4a'); p.rect(a - 1, 33 + y, 2, 2, '#ffffff'); } p.rect(X + k * 13 - 2, 41 + y, 4, 2, '#ff9ab8'); } p.rect(X - 1, 39 + y, 3, 2, '#ff7a9a').rect(X - 4, 43 + y, 3, 1, '#2a2a4a').rect(X - 1, 42 + y, 1, 1, '#2a2a4a').rect(X + 1, 42 + y, 1, 1, '#2a2a4a').rect(X + 2, 43 + y, 3, 1, '#2a2a4a'); penWhiskers(p, X, 41 + y, 11, '#2a2a4a'); }
  else { robotScrews(p, o.x - 18, 27 + y, 36, 24); p.rect(o.x - 8, 34 + y, 16, 8, '#4fa8c8').rect(o.x - 5, 37 + y, 10, 1, '#c8f4ff'); robotPlug(p, o, 54 + y); }
}, ['Beep bop meow!', 'Ding! Er, mew!', 'Warm ears? Purr!', 'No crumbs here!'], 'boop', .55);

// Bouncy bleeps, humming cars and the monorail gliding by
const robotSound = { chords: [[48, 60, 55, 64], [45, 57, 52, 60], [53, 65, 60, 69], [43, 55, 50, 59]], scale: [72, 74, 76, 79, 81, 84, 86, 88], step: .2, every: 16, arp: true, lead: ['square', .13, .013], busy: [.42, .2], wind: .012,
  nature(S, A, t, b) { if (b % 64 === 0) wave(S, A, t, 180, 620, 4, .05); if (b % 32 === 18 && Math.random() < .7) { const f = 700 + Math.random() * 300; S.tone('nature', f, t, .07, .01, 'triangle'); S.tone('nature', f * .75, t + .12, .07, .01, 'triangle'); S.tone('nature', f, t + .26, .16, .01, 'triangle', f * 1.5); } if (b % 16 === 8) S.hiss('nature', t, .05, .02, 1800, 2); } };

MORE_CAFES[7] = {
  name: 'Robot city café', blurb: 'A bright diner where robots go meow', W: 600, start: 340,
  jars: ['ro_oat', 'ro_spark', 'ro_gummy', 'ro_lime', 'ro_mint', 'ro_banana', 'ro_popcorn', 'ro_spring', 'ro_neon'].map((k, i) => ({ k, x: 132 + i * 33, y: 108 })),
  tables: [[118, 208], [210, 256], [310, 210], [412, 256], [516, 210]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [412],
  cauldron: 470, station: 548, counter: { x: 56, l: 0, r: 106 }, homes: { taker: { x: 262, y: 156 }, gather: { x: 380, y: 146 }, mixer: { x: 575, y: 138 }, server: { x: 104, y: 146 }, finisher: { x: 26, y: 140 } },
  blocks: [[0, 114, 106, 15], [418, 114, 104, 14]], door: { x: 62, y: 284 }, lanterns: [[112, 6], [416, 6], [524, 6]], windowLight: [[180, 45, 90], [310, 45, 100], [556, 42, 50]], plants: [[264, 92, 90, '#5f9a90'], [60, 40, 60, '#5f8ab0'], [310, 212, 100, '#8a6a50'], [552, 250, 46, '#3fb8a8']],
  // four ingredients to buy. The first two potions only use free ones
  shop: ['ro_banana', 'ro_popcorn', 'ro_spring', 'ro_neon'],
  crew: {
    taker: { animal: 'cat', fur: 'silver', pattern: 'tabby', wear: { k: 'puffer', c: '#ff4f9a', d: '#ffffff' }, hat: 'ro_visor', hatColor: '#3fe8e0' }, gather: { animal: 'cat', fur: 'orange', pattern: 'bicolor', eyes: '#ffd76a', wear: { k: 'overalls', c: '#3f8fb8', d: '#ffd86a' }, hat: 'goggles', hatColor: '#ff8a4a' },
    mixer: { animal: 'cat', fur: 'grey', pattern: '', eyes: '#9be86a', apron: '#8a6ad0', hat: 'ro_propeller', hatColor: '#3fb0a8' }, server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', eyes: '#9be86a', wear: { k: 'flight', c: '#2f8f90', d: '#ffe04a' }, hat: 'ro_clip', hatColor: '#ffc83f' },
    finisher: { animal: 'cat', fur: 'white', pattern: 'calico', eyes: '#6fc4ff', wear: { k: 'coat', c: '#f4f8f8', e: '#ff6f8f' }, hat: 'ro_propeller', hatColor: '#ff7ab0' },
  },
  recipes: [
    { id: 'ro_sparkshake', name: 'Spark Shake', items: ['ro_oat', 'ro_spark', 'ro_gummy'], cup: 'ro_battery', top: 'ro_mallow', color: '#ff8fa8', from: 0 },
    { id: 'ro_limeade', name: 'Laser Limeade', items: ['ro_lime', 'ro_mint', 'ro_spark'], cup: 'tall', top: 'ro_pop', color: '#9be84a', ice: 2, from: 2 },
    { id: 'ro_boost', name: 'Banana Boost', items: ['ro_banana', 'ro_oat', 'ro_spark'], cup: 'ro_bulb', top: 'ro_catbot', color: '#ffd84a', from: 5 },
    { id: 'ro_parade', name: 'Popcorn Parade', items: ['ro_popcorn', 'ro_popcorn', 'ro_oat', 'ro_spark', 'ro_gummy'], cup: 'ro_robocup', top: 'ro_mallow', color: '#ffb87a', from: 9 },
    { id: 'ro_boingboing', name: 'Boing Boing Caramel', items: ['ro_spring', 'ro_spring', 'ro_banana', 'ro_oat', 'ro_mint'], cup: 'ro_battery', top: 'ro_bolt', color: '#d8883a', from: 13 },
    { id: 'ro_neonride', name: 'Neon Night Ride', items: ['ro_neon', 'ro_neon', 'ro_lime', 'ro_lime', 'ro_mint', 'ro_gummy', 'ro_spark'], cup: 'ro_bulb', top: 'ro_pop', color: '#a86af8', ice: 2, from: 18 },
    { id: 'ro_beepbop', name: 'Beep Bop Brew', items: ['ro_oat', 'ro_spark', 'ro_gummy', 'ro_lime', 'ro_mint', 'ro_banana', 'ro_popcorn', 'ro_spring', 'ro_neon'], cup: 'ro_robocup', top: 'ro_catbot', color: '#3fe0d8', from: 23 },
  ],
  cups: ['ro_battery', 'ro_bulb', 'ro_robocup', 'tall'], tops: ['ro_mallow', 'ro_pop', 'ro_bolt', 'ro_catbot'],
  guests: [cats(ROBOT_CLOTHES, 5, ['Purrr...', 'Mew! Flying cars!', 'Did it beep?', 'Shiny city!']), robotTv, robotDome, robotBoing, robotToast],
  paint: () => ({ room: paintRobotDiner(), table: paintRobotTable(), cauldron: paintCauldron('#d07a4a'), front: paintRobotFront(), ...paintRobotCity() }), view: drawRobotCity, bar: robotBar, fire: 'plate', plate: '#ffb84a', brew: '#ffd05a',
  live(g, p, t) {
    // turning gears, the rolling belt, and the boiler's needles and buttons
    const cog = (n, x, y, way) => { const f = art.cogs[n], c = f[(((Math.floor(t * 5) * way) % 6) + 6) % 6]; g.drawImage(c, x - c.width / 2, y - c.height / 2); }; cog(0, 104, 63, 1); cog(1, 530, 74, -1); cog(2, 517, 60, 1);
    for (let i = 0; i < 38; i++) { const x = 114 + (i * 8 + t * 10) % 300; p.rect(x, 112, 3, 3, '#6f86a8'); }
    for (const [x, s] of [[446, 1], [494, 1.6]]) { const a = -Math.PI / 2 + Math.sin(t * s) * .9; for (let i = 0; i < 4; i++) p.dot(x + Math.cos(a) * i, 39 + Math.sin(a) * i, '#d9486f'); } for (let i = 0; i < 5; i++) p.rect(454 + i * 7, 46, 4, 3, Math.sin(t * 2 + i * 1.3) > 0 ? ['#a8ff8a', '#fff08a', '#8ff4ff'][i % 3] : '#c85f84');
    // the menu screen: a cat face that blinks, and today's drinks sliding past
    const c = '#7ffff0', b = t % 4 > 3.8; for (const s of [-1, 1]) { p.poly([[30 + s * 11 - 5, 26], [30 + s * 12, 18], [30 + s * 11 + 5, 26]], c); p.rect(30 + s * 7 - 2, b ? 36 : 33, 4, b ? 1 : 5, c); p.rect(30 + s * 13 - 2, 40, 5, 1, c); } p.rect(16, 25, 29, 1, c).rect(16, 25, 1, 24, c).rect(44, 25, 1, 24, c).rect(16, 49, 29, 1, c); p.rect(29, 40, 3, 2, '#ff9ac8').rect(26, 44, 3, 1, c).rect(32, 44, 3, 1, c).rect(29, 43, 1, 1, c).rect(31, 43, 1, 1, c);
    const r = here.recipes[Math.floor(t / 4) % 7]; g.drawImage(cupIcon(r.cup, r.color, r.top), 54, 20, 32, 32); p.rect(14, 19 + (t * 9) % 34, 74, 1, '#ffffff30');
  },
  drawCandle(p, x, y, t) { const on = Math.sin(t * 2 + x) > -.6; p.ball(x, y - 3, 3, 3.4, on ? '#ffe88a' : '#f4c86a', on ? 1 : .4); p.rect(x - 1, y - 4, 1, 2, '#ffffff'); },
  drawLamp(p, x, y, s) { p.rect(x, 5, 1, y - 2, '#2a5a6a'); p.ball(x + s, y + 7, 8, 5, '#ff7a94', .4); p.rect(x + s - 8, y + 7, 16, 2, '#c84a70'); p.ball(x + s, y + 10, 4, 3, '#fff2a8', 1); },
  // a tiny delivery drone hovers in the gap between two tables
  air(g, p, t) { robotDrone(p, Math.round(412 + Math.sin(t * .3) * 58), Math.round(148 + Math.sin(t * .9) * 4), t, '#ffe08a'); },
  ambient: '#e6dedd', warm: .5, sky: '#fff0c8', floor: '#a89a90', fireLight: '#ffb060', candleLight: '#ffe08a', candlePool: '#5a4628', lampLight: '#ffe08a', lampPool: '#b8904a', lampGlow: .22, fly: null,
  rush: { come: 'Rush hour! A monorail full of guests is here.', go: 'The monorail is gliding away. Phew, great work!', fx: 'train' }, sound: robotSound,
};
