'use strict';
/* Cat Potion Café: café 12, a snow dome of glowing blue ice under the northern lights. */

/* ───────── Ingredients, toppings and cups. Everything new here starts with ar_ ───────── */
const AR_SNOW = ['#6a80c0', '#a4bdea', '#dcebfd', '#f3faff', '#ffffff'], AR_ICE = ['#3f6fc0', '#6aa4e4', '#9fd4f8', '#cdf0ff', '#ffffff'];
Object.assign(ICONS, {
  // three chunks of chocolate, with one square broken off
  ar_cocoa(p) { p.rect(3, 3, 11, 14, '#5a2f2c'); for (let y = 0; y < 3; y++) for (let x = 0; x < 2; x++) p.rect(4 + x * 5, 4 + y * 4.4, 4, 3, '#8f5238').rect(4 + x * 5, 4 + y * 4.4, 4, 1, '#c9855a').rect(7 + x * 5, 5 + y * 4.4, 1, 2, '#6f3c30'); p.poly([[11, 13], [18, 11], [19, 17], [12, 19]], '#6b3a2e'); p.poly([[11, 13], [18, 11], [18, 13], [12, 15]], '#c9855a'); p.rect(13, 16, 4, 1, '#94583c'); for (const [x, y] of [[16, 5], [18, 7], [2, 18], [5, 19]]) p.rect(x, y, 2, 1, '#a8684a'); },
  // golden berries that grow in the far north
  ar_cloudberry(p) { leafShape(p, 9, 17, -.9, -.2, '#5f9a5a'); leafShape(p, 11, 17, .9, -.3, '#7ab866'); for (const [x, y] of [[6, 8], [10, 6], [14, 8], [5, 12], [10, 11], [15, 12], [8, 15], [12, 15]]) p.ball(x, y, 3, 2.9, '#ffab38', .4); for (const [x, y] of [[5, 7], [9, 5], [13, 7], [9, 10]]) p.rect(x, y, 1, 1, '#fff6d0'); p.rect(10, 1, 1, 3, '#7a6a4a').rect(8, 3, 5, 1, '#6fae5a'); },
  // blueberries with a sparkly cap of frost
  ar_frostberry(p) { for (const [x, y, c] of [[6, 8, '#5a78e4'], [14, 8, '#6f6ae0'], [10, 14, '#4f68d8']]) { p.ball(x, y, 4.6, 4.5, c, .1); p.flat(x - .5, y - 2.6, 3, 1.6, '#e8f6ff'); p.rect(x - 3, y - 2, 1, 2, '#e8f6ff').rect(x + 1, y - 2, 1, 2, '#c4e4ff'); p.rect(x - 1, y, 3, 1, '#2f3a8a').rect(x, y - 1, 1, 3, '#2f3a8a'); } p.rect(17, 2, 1, 3, '#ffffff').rect(16, 3, 3, 1, '#ffffff').rect(2, 16, 1, 3, '#ffffff').rect(1, 17, 3, 1, '#ffffff'); },
  ar_lingon(p) { for (let i = 0; i < 15; i++) p.rect(4 + i * .8, 17 - i, 1, 2, '#7a5444'); leafShape(p, 6, 13, -.4, -.7, '#3f8a5a'); leafShape(p, 13, 6, .6, -.1, '#5fae6a'); leafShape(p, 11, 8, -.5, -.7, '#4f9a5e'); for (const [x, y] of [[10, 15], [14, 12], [6, 17], [16, 16], [12, 18]]) { p.ball(x, y, 2.7, 2.6, '#e8304a', .3); p.dot(x - 1, y - 1, '#ffd8dc'); } },
  // warm maple syrup rolled up on clean snow
  ar_maple(p) { p.ball(10, 17, 8, 3, AR_SNOW, .4); for (let i = 0; i < 12; i++) p.rect(10 + i * .2, 18 - i, 2, 1, '#e8c890'); p.ball(10, 8, 6.4, 6.2, '#d97a24', .4); for (let i = 0; i < 30; i++) p.rect(10 + Math.cos(i / 4.4) * i * .18, 8 + Math.sin(i / 4.4) * i * .18, 1, 1, i % 3 ? '#ffcc6a' : '#ffe8a8'); p.rect(6, 4, 2, 1, '#fff6d8'); },
  ar_glacier(p) { for (const [a, b, c, h] of [[2, 7, 5, 9], [12, 18, 15, 7], [6, 14, 10, 1]]) { p.poly([[a, 18], [a, h + 4], [c, h], [b, h + 5], [b, 18]], '#7fc8f4'); p.poly([[a, 18], [a, h + 4], [c, h], [c, 18]], '#d4f4ff'); p.rect(c, h + 2, 1, 16 - h, '#ffffff').rect(b - 1, h + 6, 1, 12 - h, '#4f94dc'); } leafShape(p, 4, 18, .5, -.3, '#5fc88a'); leafShape(p, 16, 18, -.4, -.35, '#7adca0'); },
  // sugar striped like the northern lights
  ar_aurora(p) { const c = ['#b98af4', '#ff9ad4', '#5fd8e4', '#6ff0a8', '#c8ffb0']; for (let x = 1; x < 19; x++) { const top = 5 + Math.abs(x - 10) * .95 + Math.sin(x * .9) * 1.2, h = 18 - top; for (let y = 0; y < h; y++) p.dot(x, 18 - y, c[Math.min(4, Math.floor((y + Math.sin(x * .7) * 1.4 + 1.4) / 3))]); p.dot(x, top, '#ffffff'); } for (const [x, y] of [[4, 4], [16, 5], [10, 1]]) p.rect(x, y - 1, 1, 3, '#fff8d0').rect(x - 1, y, 3, 1, '#fff8d0'); p.rect(7, 12, 1, 1, '#ffffff').rect(12, 15, 1, 1, '#ffffff').rect(11, 9, 1, 1, '#ffffff'); },
  // a marshmallow with cat ears
  ar_marsh(p) { p.poly([[3, 8], [4, 1], [9, 6]], '#fff0ea'); p.poly([[17, 8], [16, 1], [11, 6]], '#ffe0dc'); p.poly([[5, 6], [5, 3], [7, 6]], '#ffa4b8'); p.poly([[15, 6], [15, 3], [13, 6]], '#ffa4b8'); p.ball(10, 12, 8, 7, ['#c8a4b8', '#ecd0d4', '#fff0ea', '#fff8f4', '#ffffff'], .5); p.rect(6, 10, 2, 3, '#4a2c3c').rect(12, 10, 2, 3, '#4a2c3c').rect(6, 10, 1, 1, '#ffffff').rect(12, 10, 1, 1, '#ffffff').rect(9, 13, 2, 1, '#ff7a9a').rect(8, 14, 1, 1, '#7a4a5a').rect(11, 14, 1, 1, '#7a4a5a').rect(4, 13, 2, 1, '#ffb0c0').rect(14, 13, 2, 1, '#ffb0c0'); },
  ar_flake(p) { for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + Math.PI / 6, c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < 9; i++) p.rect(9.5 + c * i, 9.5 + s * i, 2, 2, i > 6 ? '#ffffff' : '#c4ecff'); for (const d of [-1, 1]) for (let i = 1; i < 4; i++) p.dot(10 + c * 5 + Math.cos(a + d) * i, 10 + s * 5 + Math.sin(a + d) * i, '#ffffff'); } p.ball(10.5, 10.5, 2.6, 2.6, '#7fd0ff', .8); },
  // a cookie shaped like a whale's tail, dipped in blue icing
  ar_fluke(p) { const tail = (c, k) => { p.poly([[10, 8 - k], [4, 2 + k], [1 + k, 3 + k], [3 + k, 9 - k], [8, 12 - k]], c); p.poly([[10, 8 - k], [16, 2 + k], [19 - k, 3 + k], [17 - k, 9 - k], [12, 12 - k]], c); p.poly([[7 + k, 9], [13 - k, 9], [12 - k, 19 - k], [8 + k, 19 - k]], c); }; tail('#d9995a', 0); tail('#5fa8e8', 1); p.rect(4, 5, 3, 1, '#d8f4ff').rect(14, 5, 2, 1, '#d8f4ff').rect(9, 11, 1, 5, '#bfe6ff'); for (const [x, y] of [[6, 7], [13, 7], [11, 14]]) p.dot(x, y, '#ffffff'); },
});
Object.assign(MORE_NAMES, { ar_cocoa: 'chocolate chunks', ar_cloudberry: 'golden cloudberries', ar_frostberry: 'frosty blueberries', ar_lingon: 'red lingonberries', ar_maple: 'maple snow candy', ar_glacier: 'minty glacier ice', ar_aurora: 'northern lights sugar', ar_marsh: 'a marshmallow kitty', ar_flake: 'a sugar snowflake', ar_fluke: 'a whale tail cookie', ar_goblet: 'carved ice cup', ar_globe: 'snow globe cup', ar_thermos: 'explorer flask' });
Object.assign(CUP_SHAPE, { ar_goblet: t => t < .1 ? .27 : t < .2 ? .12 : .25 + .1 * t, ar_globe: t => t < .13 ? .31 - t * .5 : Math.sqrt(Math.max(.07, .18 - (t - .54) ** 2)), ar_thermos: t => t < .06 ? .24 : t > .93 ? .23 : t > .78 ? .17 : t > .7 ? .27 - (t - .7) * 1.1 : .27 });
Object.assign(CUP_LINE, { ar_goblet: .8, ar_globe: .74, ar_thermos: .72 });
Object.assign(CUP_TINT, { ar_goblet: ['#e8fbff', '#b4e4fc', '#5f9ee0'], ar_globe: ['#ffffff', '#d4ecff', '#7f9ae0'], ar_thermos: ['#ffd9d0', '#f8a8a0', '#c8485a'] });

/* ───────── The view: northern lights, icebergs and whales ───────── */
// An iceberg with a bright side and a shady side
function arBerg(p, x, base, pts, c = ['#f4fbff', '#a8ccf4', '#6f98dc']) {
  const P = pts.map(([a, b]) => [x + a, base - b]), top = P.reduce((m, q) => q[1] < m[1] ? q : m), last = P[P.length - 1];
  p.poly([...P, [last[0], base], [P[0][0], base]], c[0]); const R = P.filter(q => q[0] >= top[0]); p.poly([...R, [last[0], base], [top[0] - 5, base], [top[0] + 3, (top[1] + base) / 2]], c[1]);
  p.poly([[last[0] - 6, last[1] + 3], last, [last[0], base], [last[0] - 11, base]], c[2]); for (let i = 1; i < 5; i++) p.rect(P[0][0] + 5 + i * 4, base - i * 4, 7 - i, 1, '#cfe6fb'); p.rect(P[0][0], base - 2, last[0] - P[0][0], 2, '#5fc4e8');
}
function paintArSea() {
  const w = 270, sky = new Px(w, 104), bergs = new Px(w, 104), near = new Px(w, 104), R = seeded(1212), sea = 68;
  fade(sky, 0, 0, w, sea, ['#141a4c', '#1c2766', '#28397f', '#3b5298', '#6473b4', '#a88cc0', '#f0a8b8']);
  for (let i = 0; i < 70; i++) sky.dot(R() * w, R() * 46, R() > .4 ? '#dfe8ff' : '#8fa0e0'); for (const [x, y] of [[52, 16], [120, 12], [206, 34]]) sky.rect(x, y - 1, 1, 3, '#ffffff').rect(x - 1, y, 3, 1, '#ffffff');
  sky.ball(150, 34, 8, 8, ['#c8c0d8', '#e8e0e4', '#fff6dc', '#fffbee', '#ffffff'], .8); sky.flat(147, 32, 1.8, 1.5, '#e4dcd8').flat(153, 37, 1.4, 1.2, '#e4dcd8');
  fade(sky, 0, sea, w, 36, ['#8a90c8', '#4f78b8', '#35609f', '#2a4c8c', '#213c78']);
  // far away icebergs, soft and purple
  for (const [x, s] of [[4, 1], [74, .7], [116, .9], [188, .8], [236, 1.1]]) arBerg(bergs, x, sea + 1, [[0, 4 * s], [7 * s, 12 * s], [14 * s, 9 * s], [22 * s, 17 * s], [32 * s, 8 * s], [38 * s, 3 * s]], ['#c8c4ec', '#8f96d4', '#7482c4']);
  // big icebergs, and their wobbly mirror pictures in the water
  const big = [[46, 77, [[0, 6], [5, 24], [14, 30], [21, 45], [30, 38], [37, 21], [49, 14], [54, 4]]], [166, 79, [[0, 5], [6, 17], [17, 21], [25, 36], [34, 33], [41, 40], [50, 22], [58, 6]]]];
  for (const [x, y, q] of big) { arBerg(bergs, x, y, q); bergs.g.globalAlpha = .4; for (let i = 0; i < 15; i += 2) bergs.rect(x + 5 + i * 1.2 + (i % 4), y + 1 + i, 46 - i * 2.6, 1, i % 4 ? '#a8d8f8' : '#eefaff'); bergs.g.globalAlpha = 1; }
  // the snowy shore outside the window, with little pines and a flag trail
  for (let x = 0; x < w; x++) { const y = 91 + Math.sin(x / 31) * 2.4 + Math.sin(x / 12) * .8; near.rect(x, y, 1, 104 - y, '#c4d8f4').rect(x, y, 1, 2, '#ffffff').rect(x, y + 5, 1, 1, (x >> 2) % 3 ? '#a8c0e8' : '#c4d8f4'); }
  for (const [x, s] of [[36, 14], [49, 10], [232, 15], [220, 10]]) for (let i = 0; i < 4; i++) { const y = 94 - s + i * s * .24; near.poly([[x, y - s * .3], [x + s * (.16 + i * .09), y + s * .2], [x - s * (.16 + i * .09), y + s * .2]], '#2f5a78'); near.poly([[x, y - s * .3], [x + s * (.08 + i * .05), y + 1], [x - s * (.14 + i * .08), y + s * .12]], '#eaf6ff'); }
  // one bright strip of light. The game waves many of these to make the northern lights
  const strip = (a, b, c) => { const p = new Px(3, 46), G = p.g.createLinearGradient(0, 0, 0, 46); G.addColorStop(0, a + '00'); G.addColorStop(.4, b + '66'); G.addColorStop(.86, c + 'd8'); G.addColorStop(1, c + '00'); p.g.fillStyle = G; p.g.fillRect(0, 0, 3, 46); return p.c; };
  return { ar_sky: sky.c, ar_bergs: bergs.c, ar_near: near.c, ar_glow1: strip('#a86af4', '#4fd8c8', '#7affa8'), ar_glow2: strip('#ff8ad0', '#b87af8', '#5fe8e0'), ar_whale: paintArWhale(), ar_tail: paintArTail(), ar_snowcat: paintArSnowcat() };
}
function paintArWhale() {
  const p = new Px(74, 34); p.ball(38, 20, 33, 13, ['#2c4a94', '#3f6cb8', '#5c94dc', '#8cc4f4', '#c8ecff'], .1); p.atop(() => { p.flat(50, 31, 26, 9, '#d4e8f8'); for (let i = 0; i < 6; i++) p.rect(40 + i * 5, 25 + Math.abs(3 - i) * .4, 1, 9, '#93b4dc'); p.rect(48, 23, 24, 1, '#22366a'); });
  p.poly([[14, 10], [20, 8], [17, 2]], '#2f4c88'); p.rect(56, 17, 3, 3, '#141a3c').rect(56, 17, 1, 1, '#ffffff').rect(60, 20, 3, 1, '#ff9ab8'); p.rect(30, 9, 9, 1, '#d4ecff').rect(42, 9, 4, 1, '#d4ecff'); return p.outline(.5).c;
}
function paintArTail() { const p = new Px(42, 30); for (const s of [-1, 1]) { p.poly([[21, 13], [21 + s * 8, 5], [21 + s * 19, 3], [21 + s * 15, 11], [21 + s * 4, 16]], s < 0 ? '#5a88c0' : '#3a609c'); p.poly([[21 + s * 9, 6], [21 + s * 18, 4], [21 + s * 10, 8]], '#a8d0f0'); } p.poly([[17, 12], [25, 12], [29, 30], [13, 30]], '#4570ae'); p.rect(18, 14, 2, 15, '#6d9cd2'); return p.outline(.5).c; }
// A snowcat is a real truck with tracks for driving on snow. This one took its name very seriously
function paintArSnowcat() {
  const p = new Px(92, 46), head = (x, c) => { p.poly([[x - 5, 19], [x - 4, 13], [x, 17]], c); p.poly([[x + 5, 19], [x + 4, 13], [x, 17]], c); p.ball(x, 20, 5, 4, c, .3); p.rect(x - 3, 19, 1, 2, '#2a1a30').rect(x + 1, 19, 1, 2, '#2a1a30'); };
  for (const x of [22, 60]) { p.poly([[x - 9, 11], [x + 9, 11], [x, 0]], '#e8485a'); p.poly([[x - 4, 9], [x + 4, 9], [x, 3]], '#ffb4c4'); }
  p.rect(8, 8, 66, 27, '#e8485a').rect(8, 8, 66, 2, '#ff9a94').rect(8, 28, 66, 7, '#b0304f').rect(8, 26, 66, 2, '#fff4e4').rect(2, 22, 7, 12, '#c83c54'); p.rect(12, 12, 58, 13, '#5a2440').rect(13, 13, 56, 12, '#ffe2a0'); ['#8f97b5', '#f0a050', '#f4f0f6', '#4b4561'].forEach((c, i) => head(20 + i * 14, c)); for (const x of [27, 41, 55]) p.rect(x, 12, 1, 13, '#c83c54');
  p.rect(6, 6, 70, 3, '#f4faff'); p.poly([[76, 24], [82, 22], [86, 41], [80, 41]], '#ffc23f'); p.rect(72, 30, 8, 3, '#8a5a50').rect(2, 24, 3, 4, '#fff6c0'); p.ball(41, 38, 37, 6.5, '#3a3454'); p.rect(8, 33, 66, 11, '#3a3454'); for (let i = 0; i < 6; i++) p.ball(13 + i * 11.2, 38, 4, 4, '#8f9ac0', .3); for (let i = 0; i < 17; i++) p.rect(6 + i * 4.2, 44, 2, 1, '#6a6a90'); return p.outline().c;
}
// Wavy curtains of light
function arLights(g, x0, x1, t, y0, img, seed, drift) { for (let x = x0; x < x1; x += 3) { const a = x / 27 + seed, y = y0 + Math.sin(a + t * .21) * 7 + Math.sin(a * 2.3 - t * .15) * 3, k = .5 + .5 * Math.sin(x / 9 + seed + t * .7) * Math.sin(x / 23 - t * .3); g.globalAlpha = .28 + k * .62; g.drawImage(img, Math.round(x + drift), Math.round(y - k * 5), 3, 46); } g.globalAlpha = 1; }
const AR_BEAR = ['..........ww..', '.wwwwwwwwwwww.', 'wwwwwwwwwwwwkw', 'wwwwwwwwwwwwwk', 'wwwwwwwwwwss..', 'ww.ww..ww.ww..', 'ss.ss..ss.ss..'];
const AR_PUFFIN = ['.kkk..', 'kwwooo', 'kwwoo.', 'kkkk..', 'kwwk..', 'kwwk..', '.oo...'];
const arSprite = (p, rows, x, y, colors) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') p.dot(x + i, y + j, colors[c]); }));
function drawArSea(g, p, t, bus) {
  const X = 156, Y = 3; g.save(); g.beginPath(); g.rect(184, 6, 212, 98); g.clip(); g.drawImage(art.ar_sky, X + far(0), Y);
  arLights(g, 176, 404, t, 12, art.ar_glow2, 2, far(.04)); arLights(g, 176, 404, t * 1.2, 17, art.ar_glow1, 0, far(.06));
  // the lights shimmer in the water too
  for (let i = 0; i < 26; i++) { g.globalAlpha = .25 + .3 * Math.sin(t * 1.3 + i * 1.9) ** 2; p.rect(180 + (i * 53) % 220 + Math.sin(t * .6 + i) * 3, Y + 71 + (i * 7) % 20, 6 + i % 4 * 3, 1, ['#7affc0', '#8fd8ff', '#d8a8ff'][i % 3]); } g.globalAlpha = 1;
  g.drawImage(art.ar_bergs, X + far(.12), Y);
  // a whale comes up, puffs, dives, and waves its tail goodbye
  const u = (t / 16 + .24) % 1, level = 84, wx = 288 + u * 34 + far(.2), ring = (x, w) => { for (let i = 0; i < 3; i++) p.rect(x - w - i * 2 + Math.sin(t * 2 + i) * 2, level - 1 + i, w * 2 + i * 4, 1, i ? '#8fc8ec' : '#e4f8ff'); };
  g.save(); g.beginPath(); g.rect(170, 0, 240, level); g.clip();
  if (u < .5) { const up = Math.sin(u / .5 * Math.PI) * 25; g.drawImage(art.ar_whale, Math.round(wx - 37), Math.round(level - up)); if (u > .14 && u < .4) for (let i = 0; i < 16; i++) { const a = (t * .8 + i / 16) % 1, s = i % 2 ? 1 : -1; g.globalAlpha = 1 - a * .8; p.rect(wx + 12 + s * a * (4 + i % 5 * 2), level - up - 1 - Math.sin(Math.min(1, a * 1.2) * 2.4) * 15, 2, 2, i % 3 ? '#ffffff' : '#a8e0ff'); } g.globalAlpha = 1; }
  else if (u < .86) { const up = Math.sin((u - .5) / .36 * Math.PI) * 29; g.drawImage(art.ar_tail, Math.round(wx - 41), Math.round(level - up)); } g.restore(); if (u < .5) ring(wx, 32); else if (u < .86) ring(wx - 20, 12);
  // a polar bear and her cub float by on some ice
  const bx = 210 + Math.sin(t * .1) * 9 + far(.22), by = 80 + Math.round(Math.sin(t * .8)); p.flat(bx + 9, by + 1, 20, 2.6, '#5fb0e0'); p.flat(bx + 9, by, 20, 2.4, '#ffffff'); arSprite(p, AR_BEAR, bx - 4, by - 7, { w: '#fff4e0', s: '#d0bfc0', k: '#3a2c48' }); arSprite(p, AR_BEAR.filter((r, j) => j !== 3 && j !== 5).map(r => r.slice(5)), bx + 14, by - 5, { w: '#fff4e0', s: '#d0bfc0', k: '#3a2c48' });
  g.drawImage(art.ar_near, X + far(.32), Y); for (const [x, s] of [[262, 0], [271, 2], [336, 4]]) arSprite(p, AR_PUFFIN, x + far(.32), 88 - (Math.sin(t * 2.2 + s) > .8 ? 1 : 0), { k: '#2c2c4a', w: '#ffffff', o: '#ff9a3c' });
  if (bus > 0) { const x = 430 - bus * 190 + far(.4), b = Math.round(Math.sin(t * 9) * .6); glow(g, x - 6, 84, 24, '#ffe8a0', .7 * bus); for (let i = 0; i < 6; i++) { const a = (t + i / 6) % 1; g.globalAlpha = (1 - a) * .8; p.flat(x + 88 + a * 16, 98 - a * 8, 2 + a * 4, 1 + a * 3, '#ffffff'); } g.globalAlpha = 1; g.drawImage(art.ar_snowcat, Math.round(x), 54 + b); }
  for (let i = 0; i < 34; i++) p.rect(180 + (i * 61 + Math.sin(t * .5 + i) * 6 + t * (3 + i % 3)) % 224 + far(.5), 5 + (i * 37 + t * (6 + i % 4 * 3)) % 98, i % 5 ? 1 : 2, i % 5 ? 1 : 2, '#ffffff');
  g.restore();
}

/* ───────── The room ───────── */
// One block of ice, a little see-through, with light and bubbles caught inside
function arBlock(p, x, y, w, h, R, tilt = 0) {
  const c = mix('#6fa8e4', R() > .5 ? '#96d0f6' : '#6c94dc', Math.round(R() * 8) / 10), q = [mix(c, '#2c4aa0', .45), c, mix(c, '#d8f6ff', .45), '#ecfbff'], up = i => y + tilt * i / w;
  for (let i = 0; i < w; i++) p.rect(x + i, up(i), 1, h, i > w - 3 ? q[0] : q[1]).rect(x + i, up(i), 1, 1, q[3]).rect(x + i, up(i) + 1, 1, 1, q[2]).rect(x + i, up(i) + h - 1, 1, 1, q[0]); p.rect(x, y, 1, h, q[2]);
  const s = 3 + R() * (w - 10); for (let i = 3; i < h - 2; i++) p.rect(x + s + (h - i) * .5, up(s) + i, 3, 1, q[2]); if (R() > .4) p.rect(x + 3 + R() * (w - 8), up(w / 2) + 4 + R() * 5, 1, 1, q[3]).rect(x + 3 + R() * (w - 8), up(w / 2) + 5 + R() * 4, 2, 1, q[2]);
}
const arIcicle = (p, x, y, l) => { p.poly([[x - 2, y], [x + 2, y], [x, y + l]], '#a8dcfa'); p.rect(x - 1, y, 1, l * .6, '#ffffff'); };
const arMitten = (p, x, y, c, s = 1) => { const q = ramp(c); p.ball(x, y + 6, 4, 5, c, .3); p.ball(x + s * 4, y + 5, 2, 2.6, c, .2); p.rect(x - 4, y, 8, 3, '#fff4e4').rect(x - 4, y + 2, 8, 1, '#d8c4cc'); p.rect(x - 1, y + 4, 1, 5, '#fff4e4').rect(x - 3, y + 6, 5, 1, '#fff4e4').dot(x + 2, y + 9, q[1]); };
function paintArDome() {
  const W = 600, p = new Px(W, 270), R = seeded(121), wall = 114;
  // rows of ice blocks bend like the inside of a dome, with snow packed between them
  const bend = x => 17 * ((x - W / 2) / (W / 2)) ** 2; p.rect(0, 0, W, wall, '#e4f4ff');
  for (let y = -18, r = 0; y < wall; y += 16, r++) for (let x = -(r % 2) * 14 - R() * 8; x < W;) { const w = Math.round(25 + R() * 12), a = bend(x), b = bend(x + w); arBlock(p, x, y + a, w - 2, 14, R, b - a); x += w; }
  // floor of packed snow, cut into big soft tiles, with paw prints across it
  p.rect(0, wall, W, 156, '#b4bce0'); for (let y = wall, h = 13, r = 0; y < 270; y += h, h += 1.6, r++) for (let x = -R() * 40; x < W;) { const w = Math.round((42 + R() * 26) * (1 + r * .06)), c = mix('#f2ecf0', R() > .5 ? '#fdf6f0' : '#dfe2f2', Math.round(R() * 8) / 10); p.rect(x + 1, y, w - 2, h - 1, c).rect(x, y + 1, w, h - 3, c).rect(x + 1, y, w - 3, 1, '#ffffff').rect(x + 1, y + h - 2, w - 2, 1, mix(c, '#8f98d0', .4)).rect(x + w - 2, y + 1, 1, h - 3, mix(c, '#8f98d0', .25)); for (let i = 0; i < 9; i++) p.rect(x + 3 + R() * (w - 12), y + 2 + R() * (h - 5), 2 + R() * 6, 1, R() > .45 ? mix(c, '#8f98d0', .2) : '#ffffff'); x += w; }
  const paw = (x, y) => { p.flat(x, y, 2.6, 1.6, '#aeb6de'); for (const [a, b] of [[-3, -2], [0, -3], [3, -2]]) p.rect(x + a, y + b, 1, 1, '#aeb6de'); }; for (let i = 0; i < 9; i++) { paw(150 - i * 13 + (i % 2) * 3, 136 + i * 11 + (i % 2) * 5); paw(446 + i * 14, 146 + i * 12 - (i % 2) * 5); }
  for (let x = 0; x < W; x += 5) p.ball(x, wall + 1 + R() * 2, 5 + R() * 4, 2 + R() * 3, AR_SNOW, .4);
  // a big round knitted rug with snowflakes
  const rug = [[122, 47, '#7a2440'], [119, 45, '#fff2e0'], [113, 42, '#d23f55'], [96, 35, '#fff2e0'], [92, 33, '#2f5f8f'], [54, 19, '#fff2e0'], [50, 17, '#d23f55']]; for (const [a, b, c] of rug) p.flat(296, 208, a, b, c);
  for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p.poly([[296 + Math.cos(a) * 104 - 4, 210 + Math.sin(a) * 38.6], [296 + Math.cos(a) * 104, 206 + Math.sin(a) * 38.6], [296 + Math.cos(a) * 104 + 4, 210 + Math.sin(a) * 38.6]], '#fff2e0'); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .26, x = 296 + Math.cos(a) * 73, y = 208 + Math.sin(a) * 26; p.rect(x - 4, y, 9, 1, '#dff4ff').rect(x, y - 3, 1, 7, '#dff4ff').rect(x - 2, y - 2, 1, 1, '#dff4ff').rect(x + 2, y - 2, 1, 1, '#dff4ff').rect(x - 2, y + 2, 1, 1, '#dff4ff').rect(x + 2, y + 2, 1, 1, '#dff4ff'); }
  p.g.drawImage(icon('ar_flake'), 278, 194, 36, 28); for (let i = 0; i < 1000; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.g.globalAlpha = .16; p.rect(296 + Math.cos(a) * 118 * d, 208 + Math.sin(a) * 45 * d, 2, 1, R() > .5 ? '#ffffff' : '#1c1236'); } p.g.globalAlpha = 1; for (let i = 0; i < 64; i++) { const a = i / 64 * TAU; p.ball(296 + Math.cos(a) * 122, 208 + Math.sin(a) * 47, 2.2, 1.8, '#fff6ea', .4); }
  // the giant clear window, with a ring of ice blocks around it
  const cx = 290, base = 102, ring = (a, rx, ry) => [cx + Math.cos(a) * rx, base + Math.sin(a) * ry]; p.g.save(); p.g.beginPath(); p.g.rect(0, 0, W, base); p.g.clip(); p.flat(cx, base, 118, 100, '#3a5cae'); for (let i = 0; i < 17; i++) { const a = Math.PI + i / 17 * Math.PI + .012, b = Math.PI + (i + 1) / 17 * Math.PI - .012, c = i % 2 ? '#b4e4fc' : '#94ccf4'; p.poly([ring(a, 116, 98), ring((a + b) / 2, 117, 99), ring(b, 116, 98), ring(b, 102, 86), ring((a + b) / 2, 102, 87), ring(a, 102, 86)], c); p.poly([ring(a, 116, 98), ring(b, 116, 98), ring(b, 113, 95.5), ring(a, 113, 95.5)], '#f4fdff'); p.poly([ring(b - .025, 113, 95), ring(b, 113, 95), ring(b, 102, 86), ring(b - .025, 102, 86)], '#5f94dc'); const m = ring((a + b) / 2, 108, 91); p.rect(m[0] - 2, m[1] - 1, 3, 1, '#ffffff'); }
  hole(p, () => p.flat(cx, base, 100, 85, '#000000'));
  // two curved ribs of ice hold the window up, and frost grows in from the edges
  for (const s of [-1, 1]) for (let i = 0; i < 88; i++) { const x = cx + s * (30 + 32 * Math.sin(i / 88 * Math.PI / 2)), y = 20 + i; p.rect(x - 1, y, 4, 1, '#5f94dc').rect(x - 1, y, 3, 1, '#a8dcfa').rect(x - 1, y, 1, 1, '#ffffff'); }
  for (let i = 0; i < 260; i++) { const a = Math.PI * (1 + R()), k = 1 - R() ** 3 * .07, x = cx + Math.cos(a) * 99 * k, y = base + Math.sin(a) * 84 * k; p.rect(x - 1, y, 3, 1, '#e8f8ffb0').rect(x, y - 1, 1, 3, '#e8f8ffb0'); } p.g.restore();
  // window seat with a snowy step and a soft cushion
  p.rect(172, 98, 236, 17, '#3a5cae'); for (let x = 174; x < 406; x += 29) arBlock(p, x, 101, 27, 13, R); p.rect(170, 96, 240, 5, '#fff8ee').rect(170, 100, 240, 1, '#c4b4d4'); for (let x = 172; x < 408; x += 4) p.ball(x, 97, 2.6, 2.2, '#fff8f0', .6);
  for (const [x, c, d] of [[207, '#e8485a', '#fff2e0']]) { p.ball(x, 90, 9, 7.4, c, .3); p.rect(x - 5, 89, 10, 1, d).rect(x - 3, 86, 6, 1, d).rect(x - 3, 92, 6, 1, d); }
  // a sleepy toy seal on the window seat
  p.g.save(); p.g.translate(-31, 0); p.ball(270, 91, 13, 6, AR_SNOW, .2); p.ball(260, 87, 7, 6, AR_SNOW, .5); p.poly([[281, 92], [290, 85], [289, 95]], '#c4d8f8'); p.rect(255, 87, 3, 1, '#3a3458').rect(262, 87, 3, 1, '#3a3458').rect(259, 89, 2, 1, '#3a3458'); p.ball(272, 96, 4, 2, AR_SNOW); p.rect(255, 91, 12, 2, '#e8485a').rect(265, 92, 3, 5, '#e8485a'); p.g.restore();
  // shelves carved into the ice wall, glowing blue inside
  p.rect(0, 5, 128, 111, '#4a74c4').rect(3, 8, 122, 107, '#2c4a94'); for (const y of [42, 75, 108]) { for (const x of [24, 64, 104]) { p.flat(x, y - 14, 18, 17, '#3f78c8'); p.rect(x - 18, y - 14, 36, 14, '#3f78c8'); p.flat(x, y - 12, 14, 14, '#5fa8e8'); p.rect(x - 14, y - 12, 28, 12, '#5fa8e8'); p.flat(x, y - 8, 9, 9, '#8fdcfa'); } p.rect(0, y, 128, 5, '#cdeefe').rect(0, y, 128, 1, '#ffffff').rect(0, y + 4, 128, 2, '#5688d4'); for (let x = 5; x < 126; x += 6 + R() * 9) arIcicle(p, x, y + 4, 3 + R() * 5); }
  p.rect(125, 4, 5, 112, '#b4e0fa').rect(125, 4, 1, 112, '#ffffff').rect(129, 4, 1, 112, '#5688d4'); for (let x = 0; x < 132; x += 5) p.ball(x, 6, 5, 3.4, AR_SNOW, .5);
  // a round-topped front door, painted red, with a frosty window and a berry wreath
  p.flat(152, 58, 24, 26, '#e8f8ff'); p.rect(128, 58, 48, 57, '#e8f8ff'); p.flat(152, 58, 21, 23, '#5a2440'); p.rect(131, 58, 42, 57, '#5a2440'); p.flat(152, 59, 19, 21, '#d8465a'); p.rect(133, 59, 38, 56, '#d8465a'); for (let x = 141; x < 170; x += 8) p.rect(x, 42, 1, 72, '#a8304c').rect(x + 1, 42, 1, 72, '#f07a7c'); p.rect(133, 76, 38, 3, '#6a5a78').rect(133, 104, 38, 3, '#6a5a78').rect(133, 76, 38, 1, '#a89ab8').rect(133, 104, 38, 1, '#a89ab8');
  p.flat(152, 60, 11, 11, '#ffdf9a'); p.flat(152, 60, 9, 9, '#28397f'); p.poly([[144, 63], [148, 55], [152, 60], [156, 54], [161, 62]], '#6ff0b0'); p.rect(144, 64, 17, 3, '#dff2ff'); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; p.ball(152 + Math.cos(a) * 11.5, 60 + Math.sin(a) * 11.5, 2.6, 2.4, i % 2 ? '#3f8a62' : '#5fae76', .2); if (i % 4 === 1) p.ball(152 + Math.cos(a) * 11.5, 60 + Math.sin(a) * 11.5, 1.6, 1.6, '#ff5a64', .5); }
  p.ball(166, 90, 2.4, 2.4, '#ffd05a', .5); for (let x = 130; x < 176; x += 4) p.ball(x, 114, 4, 3, AR_SNOW, .4); p.rect(134, 117, 36, 9, '#7a4a44').rect(136, 118, 32, 7, '#c98a5a'); for (let x = 138; x < 168; x += 4) p.rect(x, 118, 1, 7, '#a06a48');
  // fireplace of round beach stones with a long stove pipe
  const C = 450; p.rect(C - 8, 0, 16, 40, '#4a4668').rect(C - 8, 0, 4, 40, '#8a88b0').rect(C - 10, 14, 20, 3, '#6a6890').rect(C - 10, 26, 20, 3, '#6a6890'); p.ball(C, 82, 50, 50, '#5a5474', .1); p.rect(C - 48, 82, 97, 38, '#4a4464');
  for (let k = 0; k < 2; k++) for (let i = 0; i < 15 - k * 2; i++) { const n = 15 - k * 2, a = Math.PI + (i + .5) / n * Math.PI, r = 45 - k * 8; p.ball(C + Math.cos(a) * r, 82 + Math.sin(a) * r, 5.4, 4.8, ['#a89aa8', '#8a8ea8', '#c0a898', '#7a84a0'][(i + k * 2) % 4], .2); } for (const s of [-1, 1]) for (let y = 0; y < 4; y++) p.ball(C + s * 42, 86 + y * 9, 7, 5, ['#8a8ea8', '#c0a898', '#a89aa8', '#7a84a0'][(y + s + 1) % 4], .2);
  p.flat(C, 86, 33, 36, '#3a2a44'); p.flat(C, 88, 31, 34, '#24162a'); p.rect(C - 31, 88, 62, 32, '#24162a'); p.rect(C - 52, 118, 104, 6, '#b0a4b4').rect(C - 52, 118, 104, 1, '#ece4ec').rect(C - 52, 123, 104, 1, '#5a4a6a'); for (const [x, y, r] of [[-26, 39, 9], [-13, 33, 9], [14, 33, 10], [27, 40, 8], [38, 50, 6], [-38, 50, 6]]) p.ball(C + x, y, r, r * .5, AR_SNOW, .5);
  // counter of clear ice with berries frozen inside, and a warm wood top
  counterBox(p, 500, 600, '#d99a62', '#6aa4e4', 24); for (let x = 504; x < 596; x += 24) { p.rect(x + 1, 98, 22, 1, '#e8fbff').rect(x + 3, 101, 2, 14, '#d0f2ff').rect(x + 6, 101, 1, 8, '#d0f2ff'); p.ball(x + 12, 112, 7, 7, '#8fd0f8', .4); p.g.drawImage(icon(['ar_cloudberry', 'ar_lingon', 'ar_frostberry', 'ar_cloudberry'][(x - 504) / 24]), x + 5, 105, 15, 15); }
  for (let x = 498; x < 600; x += 7) arIcicle(p, x + 3, 97, 3 + (x * 7) % 5);
  // cup shelf, a carved whale and a row of drying mittens
  p.rect(504, 60, 92, 4, '#c98a5a').rect(504, 60, 92, 1, '#ffc890').rect(508, 64, 84, 2, '#3f5aa8'); drawCup(p.g, 'ar_globe', 520, 60, 17, .7, '#8f6a5a', [], 0, .9); drawCup(p.g, 'ar_goblet', 539, 60, 17, 0, '#8fd8f0', [], 0, .8); drawCup(p.g, 'ar_thermos', 556, 60, 18, 1, '#e8485a', [], 0, 1); drawCup(p.g, 'mug', 575, 60, 15, .7, '#d9a05a', [], 0, .9);
  p.g.drawImage(icon('ar_marsh'), 504, 71, 18, 18); p.g.drawImage(icon('ar_flake'), 582, 71, 17, 17);
  for (let i = 0; i <= 92; i++) p.rect(504 + i, 14 + Math.sin(i / 92 * Math.PI) * 7, 1, 1, '#7a4a44'); [['#e8485a', 1], ['#ffc04a', -1], ['#4f9a78', 1], ['#a87ad8', -1]].forEach(([c, s], i) => { const x = 517 + i * 21, y = 14 + Math.sin((x - 504) / 92 * Math.PI) * 7; arMitten(p, x, y + 1, c, s); p.rect(x - 1, y - 1, 2, 4, '#e8b078'); });
  // snow boots by the door
  for (const [x, c] of [[182, '#4f9ad0'], [193, '#4f9ad0']]) { p.rect(x, 118, 7, 9, c).rect(x, 118, 2, 9, ramp(c)[3]).ball(x + 5, 128, 5.4, 3, c, .2); p.rect(x - 1, 116, 9, 3, '#fff6ea').rect(x, 130, 10, 1, '#3a3458'); }
  // a corner of snow in each corner, and a little pine tree in a pot
  for (const [x, y, r] of [[-2, 268, 26], [24, 272, 16], [602, 268, 26], [574, 273, 14]]) p.ball(x, y, r, r * .55, AR_SNOW, .5); for (let i = 0; i < 4; i++) { const y = 222 + i * 9, w = 9 + i * 3; p.poly([[17, y - 8], [17 + w, y + 9], [17 - w, y + 9]], '#2f6a68'); p.poly([[17, y - 8], [17 + w * .5, y + 2], [17 - w * .8, y + 6]], '#eef8ff'); p.rect(17 - w, y + 9, w * 2, 1, '#1f4a5a'); p.ball(17 + (i % 2 ? 5 : -4), y + 7, 1.8, 1.8, i % 2 ? '#ff6a6a' : '#ffd05a', .5); } p.rect(10, 258, 14, 9, '#d8465a').rect(10, 258, 14, 2, '#fff2e0');
  for (let x = 0; x < W; x += 6) if (x > 420 || x < 160) arIcicle(p, x + 3, 0, 4 + R() * 9);
  here.jars.forEach(j => paintJar(p, j, '#e8485a')); return p.c;
}
// A round table: a slab of ice on a snowy block, with a knitted mat
function paintArTable() {
  const p = new Px(56, 40); p.rect(14, 24, 28, 13, '#6aa4e4').rect(14, 24, 28, 2, '#3f6fc0').rect(14, 24, 5, 13, '#a8dcfa').rect(37, 24, 5, 13, '#4a7cd0').rect(22, 28, 2, 6, '#d0f2ff').rect(25, 28, 1, 4, '#d0f2ff'); p.g.drawImage(icon('ar_lingon'), 26, 26, 11, 11); p.ball(12, 37, 7, 2.6, AR_SNOW, .4); p.ball(44, 37, 7, 2.6, AR_SNOW, .4); p.ball(28, 38, 12, 2, AR_SNOW, .4);
  p.flat(28, 22, 25, 8, '#4a7cd0'); p.flat(28, 20, 25, 8, '#e8faff'); p.flat(28, 20, 23, 6.8, '#a8dcfa'); p.flat(27, 19, 20, 5.4, '#c8eefe'); p.flat(26, 20, 13, 4.2, '#fff4e4'); p.flat(26, 20, 11.4, 3.3, '#d8465a'); p.rect(18, 20, 16, 1, '#fff4e4').rect(22, 18, 1, 4, '#fff4e4').rect(29, 18, 1, 4, '#fff4e4'); p.rect(8, 17, 5, 1, '#ffffff').rect(44, 23, 4, 1, '#ffffff'); return p.outline().c;
}
// A glowing ice cat, carved by the helpers
function paintArStatue() {
  const p = new Px(40, 58); p.rect(3, 45, 34, 12, '#6aa4e4').rect(3, 45, 34, 2, '#ecfbff').rect(3, 45, 4, 12, '#b4e4fc').rect(32, 45, 5, 12, '#4a7cd0').rect(3, 55, 34, 2, '#3f6fc0'); p.rect(12, 49, 16, 5, '#ffd05a').rect(13, 50, 14, 1, '#fff2c0'); for (const s of [-1, 1]) p.poly([[20 + s * 3, 10], [20 + s * 10, 1], [20 + s * 11, 14]], s < 0 ? '#d4f4ff' : '#7fc0f4');
  for (let i = 0; i < 13; i++) p.ball(33 + Math.sin(i / 3) * 3, 42 - i * 1.6, 2.6, 2.4, AR_ICE, .2); p.ball(20, 34, 11.5, 12.5, AR_ICE, .2); p.ball(20, 16, 12.5, 10, AR_ICE, .4); p.ball(14, 43, 4, 3, AR_ICE, .5); p.ball(26, 43, 4, 3, AR_ICE, .2); p.rect(14, 15, 4, 1, '#3f6fc0').rect(23, 15, 4, 1, '#3f6fc0').rect(13, 14, 1, 1, '#3f6fc0').rect(18, 14, 1, 1, '#3f6fc0').rect(22, 14, 1, 1, '#3f6fc0').rect(27, 14, 1, 1, '#3f6fc0').rect(19, 19, 3, 2, '#5f94dc'); for (const s of [-1, 1]) p.rect(20 + s * 9 - 2, 19, 5, 1, '#f4fdff').rect(20 + s * 9 - 2, 22, 5, 1, '#f4fdff'); p.poly([[13, 27], [16, 25], [15, 38], [12, 36]], '#ffffff'); p.rect(12, 9, 4, 2, '#ffffff'); return p.outline(.6).c;
}
// A wooden sled full of blankets and a sack of cocoa
function paintArSled() {
  const p = new Px(58, 48); p.rect(6, 41, 48, 2, '#a8b4d0').rect(6, 41, 48, 1, '#eef4ff'); for (let i = 0; i < 8; i++) p.rect(50 + i * .7, 42 - i, 2, 2, '#c8d4ea'); for (const x of [12, 42]) p.rect(x, 34, 3, 8, '#8a5444'); p.rect(3, 31, 50, 4, '#c98a5a').rect(3, 31, 50, 1, '#ffc890').rect(3, 34, 50, 1, '#7a4a44');
  [['#4f9a78', 25], ['#fff2e0', 21], ['#d8465a', 17]].forEach(([c, y], i) => { p.ball(37 - i, y + 3, 15, 4, c, .3); p.rect(24, y + 2, 26 - i, 1, ramp(c)[i === 1 ? 1 : 3]); }); p.ball(15, 21, 11, 11, '#d9b88a', .2); p.rect(9, 8, 12, 5, '#c49c6c').rect(9, 11, 12, 2, '#d8465a'); p.g.drawImage(icon('ar_cocoa'), 7, 14, 16, 16); return p.outline().c;
}
// Snow and icicles close to the camera
function paintArFront() { const p = new Px(680, 270), R = seeded(77); for (let x = 0; x < 680; x += 6) { if (R() > .35) { const l = 5 + R() * 9; p.poly([[x, 0], [x + 5, 0], [x + 2, l]], '#7ab0ea'); p.rect(x + 1, 0, 1, l * .6, '#d8f4ff'); } p.ball(x, 0, 6, 3 + R() * 2, AR_SNOW, .2); } return p.c; }
function arBar(g2, w, h, t) {             // the potion table, with the northern lights behind it
  const p = new Px(g2); ['#1c2766', '#28397f', '#3b5298', '#6473b4', '#a88cc0'].forEach((c, i) => p.rect(0, i * 19, w, 20, c)); for (let i = 0; i < 20; i++) p.dot((i * 47) % w, (i * 23) % 60, '#dfe8ff'); arLights(g2, 0, w, t, 16, art.ar_glow2, 1, 0); arLights(g2, 0, w, t, 26, art.ar_glow1, 4, 0); p.rect(0, 92, w, 24, '#35609f'); arBerg(p, 8, 97, [[0, 5], [6, 22], [16, 28], [23, 42], [33, 34], [43, 14], [52, 5]]); arBerg(p, 182, 97, [[0, 4], [8, 18], [18, 34], [28, 27], [40, 36], [50, 12], [56, 4]]);
  for (let i = 0; i < 20; i++) p.rect((i * 53 + t * 6) % w, (i * 29 + t * 9) % 110, 2, 2, '#ffffff'); p.rect(0, 112, w, h - 112, '#6aa4e4').rect(0, 112, w, 3, '#f4fdff'); for (let x = 0; x < w; x += 40) p.rect(x, 117, 38, 40, '#86bcec').rect(x, 117, 38, 1, '#e8fbff').rect(x + 5, 121, 3, 16, '#cdeefe').rect(x + 10, 121, 1, 10, '#cdeefe'); return p;
}

/* ───────── Snow clothes for the guests ───────── */
// Woolly mittens cover the paws, and a scarf can wrap around the neck
const arPaws = (p, x, y, c) => { for (const s of [-1, 1]) { p.ball(x + s * 9.5, y + 31, 3.5, 3.6, c, .3); p.rect(x + s * 9.5 - 3, y + 28, 6, 2, '#fff4e8'); } };
const arWrap = (p, x, y, fx, back, a, b) => { const q = ramp(a); p.ball(x, y + 21, 11, 3.8, a, .3); for (let i = -8; i < 9; i += 5) p.rect(x + i, y + 19, 2, 4, b); const X = back ? x - 5 : x + 4 + fx * .4; p.rect(X, y + 22, 5, 11, q[2]).rect(X, y + 22, 1, 11, q[3]).rect(X, y + 25, 5, 2, b).rect(X, y + 30, 5, 1, b); for (let i = 0; i < 5; i += 2) p.rect(X + i, y + 33, 1, 2, q[3]); };
Object.assign(WARDROBE, {
  // a big puffy hood with fluffy edges, and pockets for ears
  ar_hood(p, x, y, fx, back, c) {
    const col = c[2]; for (const s of [-1, 1]) { p.poly([[x + s * 3, y - 2], [x + s * 12, y - 12], [x + s * 15, y + 3]], c[s < 0 ? 3 : 1]); if (!back) p.poly([[x + s * 6, y - 2], [x + s * 11, y - 8], [x + s * 12, y + 1]], '#fff0e4'); }
    if (back) { p.ball(x, y + 10, 17, 14.5, col, .2); p.rect(x - 12, y + 4, 24, 1, c[1]).rect(x - 14, y + 13, 28, 1, c[1]); }
    else { for (let i = 0; i <= 26; i++) { const a = (156 + i * 228 / 26) * Math.PI / 180; p.ball(x + fx * .4 + Math.cos(a) * 17, y + 10 + Math.sin(a) * 14, 3.4, 3.2, col, .2); } for (let i = 0; i <= 24; i++) { const a = (150 + i * 10) * Math.PI / 180; p.ball(x + fx * .5 + Math.cos(a) * 14.6, y + 10.6 + Math.sin(a) * 11.4, 2.7, 2.6, i % 2 ? '#fff6ea' : '#f0dcd4', .5); } }
    arPaws(p, x, y, col);
  },
  // a knitted hat with a pompom, with a scarf and mittens to match
  ar_pom(p, x, y, fx, back, c) { const col = c[2]; p.ball(x, y - 1, 9.5, 6.6, col, .2); for (let i = -7; i < 8; i += 3) p.rect(x + i, y - 2 + (i & 1), 2, 1, '#fff4e4'); p.rect(x - 10, y + 2, 20, 4, '#fff4e4').rect(x - 10, y + 5, 20, 1, '#d4c0cc'); for (let i = -9; i < 10; i += 3) p.rect(x + i, y + 2, 1, 4, '#e4d2d8'); p.ball(x, y - 8, 4, 4, '#fff8ee', .6); arWrap(p, x, y, fx, back, col, '#fff4e4'); arPaws(p, x, y, col); },
  ar_muffs(p, x, y, fx, back, c) { const col = c[2]; for (let i = 0; i < 24; i++) { const a = Math.PI + i / 23 * Math.PI; p.rect(x + Math.cos(a) * 14 - 1, y + 9 + Math.sin(a) * 11, 2, 2, '#ffe0a0'); } for (const s of [-1, 1]) { p.ball(x + s * 14.5, y + 11, 4.6, 5.4, col, .5); p.rect(x + s * 14.5 - 1, y + 8, 2, 1, '#ffffff'); } arWrap(p, x, y, fx, back, col, '#fff4e4'); arPaws(p, x, y, col); },
  // big snow goggles pushed up over a warm headband
  ar_goggles(p, x, y, fx, back, c) { const col = c[2]; p.rect(x - 13, y + 1, 26, 5, c[2]).rect(x - 13, y + 1, 26, 1, c[3]).rect(x - 13, y + 5, 26, 1, c[1]); if (!back) { p.ball(x + fx, y + 1, 11, 5.4, '#fff4e8', .2); p.flat(x + fx, y + 1, 9, 3.8, '#3f4a9a'); p.flat(x + fx - 1, y + 1, 7.6, 2.8, '#ff9a6a'); p.flat(x + fx - 3, y, 4, 1.6, '#ffd88a'); p.rect(x + fx - 6, y - 1, 3, 1, '#ffffff'); } arWrap(p, x, y, fx, back, col, '#ffe0a0'); arPaws(p, x, y, col); },
  // a fluffy trapper hat with the flaps down
  ar_fluffy(p, x, y, fx, back, c) { const col = c[2], fluff = ['#a07a78', '#d4b4a4', '#f8e4cc', '#fff4e0', '#ffffff']; for (const s of [-1, 1]) p.ball(x + s * 14, y + 10, 3.6, 7, fluff, .3); p.ball(x, y - 1, 10.5, 7, col, .2); p.rect(x, y - 7, 1, 7, c[1]); if (back) p.ball(x, y + 7, 14, 7, fluff, .2); else for (let i = -3; i <= 3; i++) p.ball(x + i * 3.6 + fx * .5, y + 2 + Math.abs(i) * .5, 3, 3.6, fluff, .4); arPaws(p, x, y, col); },
});
const ARCTIC_CLOTHES = [
  () => { const c = any('#e8485a', '#2f8fd0', '#f09a30', '#4f9a78'); return { wear: { k: 'puffer', c, d: '#fff4e4' }, hat: 'ar_hood', hatColor: c }; },
  () => ({ wear: { k: 'puffer', c: any('#ffc04a', '#5fb8c8', '#8a6fd0'), d: '#fff4e4' }, hat: 'ar_pom', hatColor: any('#d8465a', '#2f6fb0') }),
  () => ({ wear: { k: 'sweater', c: any('#c8405a', '#2f6fa0', '#4f8a6a'), d: '#fff4e4' }, hat: 'ar_muffs', hatColor: any('#ff8fb4', '#8fd0f0', '#ffb84a') }),
  () => ({ wear: { k: 'overalls', c: any('#3f6fc0', '#7a5ab0'), d: '#ffd98a' }, hat: 'ar_goggles', hatColor: any('#e8485a', '#4fa884') }),
  () => ({ wear: { k: 'coat', c: any('#8a5a4a', '#4a5f90', '#a8485a'), e: '#ffe08a' }, hat: 'ar_fluffy', hatColor: any('#a8485a', '#3f7f7a') }),
  () => ({ wear: { k: 'vest', c: any('#f08a3c', '#4fa8a0'), d: '#fff4e4', sleeve: '#f4e4d4' }, hat: 'ar_pom', hatColor: any('#4f9a78', '#a87ad8') }),
];

/* ───────── Not cats. Not even a little bit ───────── */
// Eyes shaped like little hills when happy, or shut when blinking
const arEye = (p, x, y, o) => { if (o.happy) p.rect(x - 2, y, 1, 2, '#2a2444').rect(x - 1, y - 1, 3, 1, '#2a2444').rect(x + 2, y, 1, 2, '#2a2444'); else if (o.blink) p.rect(x - 2, y, 4, 1, '#2a2444'); else { p.flat(x, y, 2.6, 2.8, '#2a2444'); p.rect(x - 1, y - 2, 2, 2, '#ffffff'); } };
// A snowman who came in to get warm. Not a great plan for a snowman
const arSnowman = blender('ar_snowman', (p, o) => {
  const b = o.bob, x = o.x, X = x + o.side, soft = o.happy ? 2 : 0, d = o.step + 1, wet = '#7fccf4'; p.flat(x, 64, 21 + soft, 3, '#5fb0e4'); p.flat(x - 2, 63.4, 17 + soft, 1.8, '#c4ecff');
  const s = o.side > 0 ? -1 : 1; for (let i = 0; i < 11; i++) p.ball(x + s * (13 + Math.sin(i / 3) * 4), 55 - i * 1.6, 2.4, 2.4, i % 4 > 2 ? '#c87a3a' : '#f0a050', .2); p.rect(x + s * 10, 54, 5, 2, '#ffd05a');       // a sock tail, held on with tape
  p.ball(x, 60, 17, 4.5, AR_SNOW, .2); p.ball(x, 51, 14.5, 11, AR_SNOW, .2); for (const k of [-1, 1]) { for (let i = 0; i < 9; i++) p.rect(x + k * (12 + i * .9), 47 + b - i * .35 + k * o.step, 2, 2, '#7a4f44'); arMitten(p, x + k * 21, 38 + b + k * o.step, '#4fa884', -k); }
  p.ball(x, 28 + b + soft, 13, 11, AR_SNOW, .4); p.ball(x + 7, 35 + b + soft, 6, 4, AR_SNOW, .1); p.ball(x, 39 + b, 12, 3.6, '#e8485a', .3); if (!o.back) p.rect(x + 4, 40 + b, 5, 11, '#d8405a').rect(x + 4, 44 + b, 5, 2, '#ffe0a0').rect(x + 4, 49 + b, 5, 1, '#ffe0a0');
  // melty drips slide down
  for (const [a, y, l] of [[-9, 34, 3], [10, 37, 5], [-12, 52, 5], [9, 56, 4], [-3, 57, 3]]) p.rect(x + a, y + d + b, 2, l + d, wet).rect(x + a, y + d + b, 1, 2, '#ffffff'); p.rect(x + 14, 55 + d * 2, 2, 3, wet);
  if (!o.back) { const y = 26 + b + soft; arEye(p, X - 5, y, o); arEye(p, X + 6, y + 2, o); p.poly([[X - 1, y + 2], [X + 2, y + 6], [X + 11 + o.side, y + 9]], '#ff8a2c'); p.rect(X + 2, y + 4, 3, 1, '#ffc07a'); for (const [a, c] of [[-6, 7], [-3, 9], [0, 10], [3, 10]]) p.rect(X + a, y + c, 2, 1, '#2a2444'); penWhiskers(p, X, y + 6, 9, '#4a4470'); for (const c of [47, 53]) p.ball(x - 2, c, 1.8, 1.8, '#3a3458', .4); }
  clipEars(p, x + 1, 20 + b + soft, 11, '#e88a3c');
}, ['Meow! Is it hot?', 'Drip. I mean purr!', 'Brrr-meow. Drip.', 'Just a wet cat!'], 'hum');
// A tiny iceberg who walked in from the sea
const arLittleBerg = blender('ar_littleberg', (p, o) => {
  const b = o.bob, x = o.x, X = x + o.side; for (const k of [-1, 1]) { p.rect(x + k * 7 - 3, 55 - Math.max(0, k * o.step), 7, 8, '#ffc23f').ball(x + k * 7 + 1, 63 - Math.max(0, k * o.step), 5, 2.6, '#e89a2c', .3); p.rect(x + k * 7 - 3, 55 - Math.max(0, k * o.step), 7, 1, '#fff0a8'); } const s = o.side > 0 ? -1 : 1; for (let i = 0; i < 12; i++) p.ball(x + s * (17 + Math.sin(i / 3) * 3), 53 + b - i * 1.5, 2.2, 2.2, i % 3 ? '#8f97b5' : '#5a5f88', .2);
  p.poly([[x - 21, 57 + b], [x - 18, 40 + b], [x - 11, 33 + b], [x - 9, 20 + b], [x + 1, 11 + b], [x + 9, 21 + b], [x + 12, 32 + b], [x + 18, 38 + b], [x + 20, 57 + b]], '#a8dcfa'); p.poly([[x - 18, 40 + b], [x - 11, 33 + b], [x - 9, 20 + b], [x + 1, 11 + b], [x - 2, 28 + b], [x - 8, 44 + b], [x - 19, 48 + b]], '#f0fcff'); p.poly([[x + 1, 11 + b], [x + 9, 21 + b], [x + 12, 32 + b], [x + 18, 38 + b], [x + 20, 57 + b], [x + 11, 57 + b], [x + 6, 30 + b]], '#6aa4e4'); p.poly([[x - 21, 57 + b], [x - 20, 50 + b], [x + 19, 50 + b], [x + 20, 57 + b]], '#4f94dc'); for (let i = -19; i < 19; i += 6) p.rect(x + i, 50 + b + (i & 1), 4, 1, '#ffffff'); p.rect(x - 14, 38 + b, 4, 1, '#ffffff').rect(x + 8, 42 + b, 3, 1, '#d0f2ff');
  if (!o.back) { const y = 33 + b; for (const k of [-1, 1]) { if (!o.happy && !o.blink) p.flat(X + k * 5, y, 4.4, 4.6, '#ffffff'); arEye(p, X + k * 5 + (o.happy || o.blink ? 0 : k * .6), y + .5, o); } p.poly([[X - 2, y + 6], [X + 2, y + 6], [X, y + 9]], '#ff8fa8'); p.rect(X - 4, y + 9, 1, 1, '#2f4a8a').rect(X - 3, y + 10, 3, 1, '#2f4a8a').rect(X, y + 9, 1, 1, '#2f4a8a').rect(X + 1, y + 10, 3, 1, '#2f4a8a').rect(X + 4, y + 9, 1, 1, '#2f4a8a'); penWhiskers(p, X, y + 8, 8, '#2f4a8a'); for (const k of [-1, 1]) p.rect(X + k * 9 - 1, y + 5, 3, 2, '#ffb4cc'); }
  clipEars(p, x, 22 + b, 11, '#c86a8a');
}, ['Crack! I mean mew.', 'Most of me is purr.', 'I float. Cats float?', 'Splash... er, meow!'], 'glorp', .8);

MORE_CAFES[12] = {
  name: 'Arctic snow dome', blurb: 'A cozy dome of ice under the northern lights', W: 600, start: 320,
  jars: ['ar_cocoa', 'milk', 'honey', 'ar_cloudberry', 'ar_frostberry', 'ar_lingon', 'ar_maple', 'ar_glacier', 'ar_aurora'].map((k, i) => ({ k, x: 24 + i % 3 * 40, y: 42 + Math.floor(i / 3) * 33 })),
  tables: [[84, 250], [180, 212], [296, 256], [412, 212], [514, 250]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [],
  cauldron: 450, station: 366, counter: { x: 546, l: 500, r: 600 }, homes: { taker: { x: 236, y: 146 }, gather: { x: 108, y: 146 }, mixer: { x: 400, y: 138 }, server: { x: 508, y: 146 }, finisher: { x: 578, y: 140 } },
  blocks: [[398, 114, 104, 14], [500, 114, 100, 15], [172, 112, 236, 6], [0, 172, 60, 13], [560, 180, 40, 14]], furniture: [{ y: 186, x: 2, top: 140, art: 'ar_sled' }, { y: 194, x: 560, top: 138, art: 'ar_statue' }],
  door: { x: 152, y: 125, back: true }, lanterns: [[152, 4], [404, 4], [498, 4]], windowLight: [[290, 50, 110], [64, 60, 70]], plants: [[64, 64, 66, '#4f9ae8'], [580, 166, 40, '#6fd0f8'], [290, 190, 90, '#4fb8a0']],
  recipes: [
    { id: 'ar_snugmug', name: 'Snug Mug Cocoa', items: ['ar_cocoa', 'milk', 'honey'], cup: 'mug', top: 'ar_marsh', color: '#9a5a40', from: 0 },
    { id: 'ar_whiskers', name: 'Frosty Whiskers', items: ['ar_frostberry', 'milk', 'honey'], cup: 'ar_goblet', top: 'ar_flake', color: '#8a8cf0', ice: 2, from: 2 },
    { id: 'ar_midnightsun', name: 'Midnight Sun', items: ['ar_cloudberry', 'honey', 'milk'], cup: 'ar_globe', top: 'cream', color: '#ffb84a', from: 5 },
    { id: 'ar_mittens', name: 'Warm Mittens', items: ['ar_lingon', 'ar_lingon', 'ar_maple', 'honey', 'milk'], cup: 'ar_thermos', top: 'ar_marsh', color: '#e84a5c', from: 9 },
    { id: 'ar_whalesong', name: 'Whale Tail Splash', items: ['ar_glacier', 'ar_glacier', 'ar_frostberry', 'ar_maple', 'milk'], cup: 'ar_globe', top: 'ar_fluke', color: '#4fa0e8', ice: 2, from: 13 },
    { id: 'ar_chocoberg', name: 'Choco Iceberg', items: ['ar_cocoa', 'ar_cocoa', 'ar_glacier', 'ar_maple', 'ar_lingon', 'ar_cloudberry', 'milk'], cup: 'mug', top: 'cream', color: '#7a4a78', from: 18 },
    { id: 'ar_northlights', name: 'Dancing Green Sky', items: ['ar_aurora', 'ar_glacier', 'ar_frostberry', 'ar_cloudberry', 'ar_lingon', 'ar_maple', 'ar_cocoa', 'honey', 'milk'], cup: 'ar_goblet', top: 'ar_flake', color: '#4fe0a4', from: 23 },
  ],
  cups: ['mug', 'ar_goblet', 'ar_globe', 'ar_thermos'], tops: ['ar_marsh', 'ar_flake', 'cream', 'ar_fluke'], guests: [cats(ARCTIC_CLOTHES, 5, ['Purrr...', 'Brrr-mew!', 'I saw a whale!', 'Toasty paws!', 'Look, green sky!']), arSnowman, arLittleBerg],
  shop: ['ar_lingon', 'ar_maple', 'ar_glacier', 'ar_aurora'],      // ingredients to buy, cheapest first
  crew: {   // the snow dome helper team
    taker: { animal: 'cat', fur: 'orange', pattern: 'bicolor', wear: { k: 'puffer', c: '#2f8fd0', d: '#fff4e4' }, hat: 'ar_hood', hatColor: '#2f8fd0', eyes: '#ffd76a' },
    gather: { animal: 'cat', fur: 'brown', pattern: 'tabby', fluff: 1, wear: { k: 'overalls', c: '#4f8a6a', d: '#ffd98a' }, hat: 'ar_goggles', hatColor: '#e8485a', eyes: '#ffc85a' },
    mixer: { animal: 'cat', fur: 'silver', pattern: 'tabby', fluff: 1, wear: { k: 'sweater', c: '#c8405a', d: '#fff4e4' }, hat: 'ar_muffs', hatColor: '#ffb84a' },
    server: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'vest', c: '#f08a3c', d: '#fff4e4', sleeve: '#f4e4d4' }, hat: 'ar_pom', hatColor: '#4f9a78', eyes: '#9be86a' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'coat', c: '#4a5f90', e: '#ffe08a' }, hat: 'ar_fluffy', hatColor: '#a8485a', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: paintArDome(), table: paintArTable(), cauldron: paintCauldron('#3f5f9a'), front: paintArFront(), ar_sled: paintArSled(), ar_statue: paintArStatue(), ...paintArSea() }), view: drawArSea, bar: arBar, brew: '#8f6ad8',
  // sparkles in the ice, a drip from an icicle, and colored fairy lights around the window
  live(g, p, t) {
    for (let i = 0; i < 19; i++) { const a = Math.PI * (1.03 + i / 18 * .94), x = 290 + Math.cos(a) * 109, y = 102 + Math.sin(a) * 92, on = Math.sin(t * 1.6 + i * 1.7) > -.3, c = ['#ffd05a', '#ff8a9a', '#8ff0b8', '#ffb060'][i % 4]; if (on) glow(g, x, y, 11, c, .6); p.ball(x, y, 2.6, 3, c, on ? .9 : .1); }
    for (let i = 0; i < 9; i++) { const a = Math.sin(t * 1.1 + i * 2.3); if (a > .6) { const x = [186, 414, 494, 12, 420, 590, 136, 402, 486][i], y = [20, 60, 40, 20, 30, 40, 24, 88, 76][i]; p.rect(x, y - 2, 1, 5, '#ffffff').rect(x - 2, y, 5, 1, '#ffffff'); } }
    const d = (t * .35) % 1; g.globalAlpha = 1 - d; p.rect(490, 12 + d * d * 96, 1, 3, '#d8f6ff'); g.globalAlpha = 1;
  },
  drawCandle(p, x, y, t) { const f = Math.sin(t * 8 + x) > 0 ? 1 : 0; p.rect(x - 4, y - 6, 8, 7, '#8fd0f8').rect(x - 4, y - 6, 1, 7, '#f0fcff').rect(x + 3, y - 6, 1, 7, '#5f9ee0').rect(x - 2, y - 5, 4, 5, '#ffdc8a').rect(x - 1, y - 5 - f, 2, 4 + f, '#fff8d8').rect(x - 4, y, 8, 1, '#5f9ee0'); },      // a tea light in a cup of ice
  drawLamp(p, x, y, s) { p.rect(x, 0, 1, y + 4, '#5a3a48'); const X = x + s; p.poly([[X - 6, y + 7], [X + 6, y + 7], [X, y + 1]], '#c8405a'); p.rect(X - 7, y + 7, 14, 1, '#7a2440').rect(X - 5, y + 8, 10, 10, '#ffd98a').rect(X - 3, y + 10, 6, 7, '#fff4c4').rect(X - 5, y + 8, 1, 10, '#7a2440').rect(X + 4, y + 8, 1, 10, '#7a2440').rect(X, y + 8, 1, 10, '#c8405a').rect(X - 6, y + 18, 12, 2, '#7a2440'); p.rect(X - 5, y + 5, 10, 1, '#ffffff').rect(X - 3, y + 3, 6, 1, '#ffffff'); },
  // tiny snow sparkles drift through the room
  air(g, p, t) { for (let i = 0; i < 20; i++) { g.globalAlpha = .3 + .5 * Math.sin(t * .9 + i * 2) ** 2; p.rect((i * 67 + t * (2 + i % 3) + Math.sin(t * .4 + i) * 8) % 600, 110 + (i * 41 + t * (3 + i % 3)) % 150, 1 + (i % 4 === 0), 1 + (i % 4 === 0), i % 3 ? '#ffffff' : '#a8f4dc'); } g.globalAlpha = 1; },
  ambient: '#b0a4c2', warm: 1, sky: '#9fd8e8', floor: '#6a6a9a', lampLight: '#ffa850', lampPool: '#d98a4a', candlePool: '#b8743c', lampGlow: .3, fly: null,
  rush: { come: 'Rush hour! The big snowcat is here.', go: 'The snowcat is rumbling home. Great work!', fx: 'horn' },
  // slow glassy chords, high bells like ice, wind over the dome and whales singing far away
  sound: { chords: [[40, 52, 59, 63, 68], [45, 52, 59, 61, 68], [42, 54, 57, 61, 68], [47, 54, 59, 63, 66]], scale: [68, 71, 73, 75, 78, 80, 83, 85], step: .52, every: 10, pad: true, lead: ['sine', 2.2, .04], busy: [.5, .14], wind: .075,
    nature(S, A, t, b) { if (b % 20 === 0) wave(S, A, t, 260, 820, 7, .1); if (b % 40 === 13) for (const [f, h, d, l] of [[170, 290, 0, 1.5], [290, 210, 1.4, 1.1], [240, 400, 2.9, 1.6]]) S.tone('nature', f, t + d, l, .024, 'sine', h); if (b % 5 === 3 && Math.random() < .35) S.tone('nature', 2300 + Math.random() * 900, t, .12, .008, 'triangle'); if (Math.random() < .3) S.hiss('nature', t, .04, .06, 1300, 2); } },
};
