'use strict';
/* Cat Potion Café: café 9, an open wooden lanai in a green Hawaiian valley, next to a waterfall.
   (A lanai is a porch with a roof, where people in Hawaii like to sit together.) */

/* ───────── Painting helpers for leaves and flowers ───────── */
// One big leaf. ang = which way it points. kind: blade (long), split (monstera), heart, or banana
function hw_leaf(p, x, y, len, ang, c, kind = 'blade', wide = .3) {
  const q = ramp(c), W = len * wide, ca = Math.cos(ang), sa = Math.sin(ang);
  for (let Y = -len; Y <= len; Y++) for (let X = -len; X <= len; X++) {
    const u = (X * ca + Y * sa) / len, v = (Y * ca - X * sa) / W, a = Math.abs(v); if (u < 0 || u > 1) continue;
    const w = kind === 'blade' ? Math.sin(Math.PI * u ** .8) : kind === 'banana' ? Math.sin(Math.PI * u ** .9) ** .6 : Math.sin(Math.PI * u ** .55), rib = (u * (kind === 'banana' ? 11 : 6) + 6 - a * .9) % 1;
    if (a > w || (kind === 'split' && rib < .3 && a > w * .42 && u > .12 && u < .88) || (kind === 'banana' && rib < .13 && a > .5 && (u * 11 | 0) % 3 === 1)) continue;
    let k = (v * ca - (ca < 0 ? 0 : .001)) * (Math.abs(ca) > .2 ? 1 : 0) + (Math.abs(ca) > .2 ? 0 : v) < 0 ? 3 : 2; if (a < 1.1 / W) k = 4; else if (a > w - 1.2 / W) k -= 1; else if (kind !== 'blade' && rib < .16 + (kind === 'split' ? .24 : 0)) k -= 1;
    p.dot(x + X, y + Y, q[k]);
  }
}
// A hibiscus with ruffled petals and its long yellow middle
function hw_bloom(p, x, y, r, c, mid = '#ffe07a') {
  const q = ramp(c); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; p.ball(x + Math.cos(a) * r * .56, y + Math.sin(a) * r * .56, r * .5, r * .5, c, .35); }
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; for (let j = 1; j < r * .7; j++) p.dot(x + Math.cos(a) * j, y + Math.sin(a) * j, q[1]); }
  p.flat(x, y, Math.max(1, r * .2), Math.max(1, r * .2), q[0]); for (let j = 0; j < r * .8; j++) p.rect(x + j * .7, y - j * .7, 1, 1, j > r * .5 ? mid : '#fff0c0'); if (r > 5) p.rect(x + r * .5, y - r * .6 - 1, 2, 2, mid);
}
// A string of flowers hanging between two points
function hw_garland(p, x0, y0, x1, y1, sag, colors, size = 1.7) {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 4)); for (let i = 0; i <= n; i++) { const k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag; if (i % 3 === 2) p.ball(x, y, 2, 1.6, '#4f9a4a', .3); else { p.ball(x, y, size, size, colors[i % colors.length], .4); p.dot(x, y, '#ffe07a'); } }
}

/* ───────── Ingredients, toppings and cups ───────── */
Object.assign(ICONS, {
  hw_pine(p) { for (const [a, l, c] of [[-2.5, 7, '#4f9a4a'], [-.65, 7, '#4f9a4a'], [-2, 8, '#6fbf5a'], [-1.15, 8, '#6fbf5a'], [-1.57, 9, '#8fd86a']]) hw_leaf(p, 10, 8, l, a, c, 'blade', .24); p.ball(10, 13, 6, 6.6, '#ffb932', .3); p.atop(() => { for (let i = -14; i < 24; i += 4) for (let j = 0; j < 14; j++) { p.dot(i + j, 7 + j, '#d98a2a'); p.dot(i + 14 - j, 7 + j, '#d98a2a'); } }); for (const [x, y] of [[8, 10], [6, 12], [8, 14], [12, 12]]) p.dot(x, y, '#fff0a8'); },
  hw_mango(p) { p.ball(9, 12, 7, 6.6, '#ffb23a', .3); p.ball(13, 11, 5, 5.4, '#ff8a4a', .2); p.ball(5, 14, 4, 4, '#ffd04a', .4); p.rect(5, 9, 3, 1, '#fff4c0').rect(4, 10, 1, 2, '#fff4c0'); p.rect(14, 4, 1, 3, '#6b4438'); hw_leaf(p, 13, 5, 9, 2.9, '#5fae4e', 'blade', .28); },
  hw_cane(p) { for (const [x, d, c] of [[4, .16, '#b8d86a'], [10, 0, '#d8e88a'], [15, -.14, '#a8c858']]) { const q = ramp(c); for (let i = 0; i < 17; i++) { const X = x + d * (i - 8), k = i % 6 === 5; p.rect(X - 1, 2 + i, 4, 1, k ? '#7a9a48' : q[2]).dot(X - 1, 2 + i, k ? '#a8c868' : q[4]).dot(X + 2, 2 + i, q[1]); } p.rect(x - d * 8 - 1, 1, 4, 2, '#fff8d8').rect(x - d * 8, 2, 2, 1, '#e8dca0'); } },
  hw_guava(p) { p.ball(6.5, 8, 5.6, 6, '#b8d85a', .3); p.rect(5, 1, 2, 2, '#6b5a34'); leafShape(p, 7, 3, .7, -.1, '#5fae4e'); p.ball(13, 13, 6, 5.8, '#b8d85a'); p.flat(13, 13, 5, 4.8, '#ffd8c8'); p.flat(13, 13, 4.2, 4, '#ff7f92'); p.flat(13, 13, 2.2, 2, '#ffa8b0'); for (const [x, y] of [[11, 12], [14, 11], [15, 14], [12, 15], [13, 13]]) p.dot(x, y, '#fff0c8'); },
  hw_lilikoi(p) { p.ball(6.5, 7.5, 5.6, 5.4, '#8a4a9a', .3); p.rect(4, 4, 2, 1, '#e0b0f0'); p.ball(12.5, 13, 6.6, 6, '#8a4a9a'); p.flat(12.5, 12.6, 5.6, 4.8, '#fff0e0'); p.flat(12.5, 12.8, 4.6, 3.8, '#ffb92e'); for (const [x, y] of [[10, 11], [13, 10], [15, 12], [11, 14], [14, 14], [12, 12]]) p.rect(x, y, 1, 2, '#4a2a3a').dot(x + 1, y, '#fff0a0'); },
  hw_hibiscus(p) { leafShape(p, 6, 15, -.4, .25, '#5fae4e'); leafShape(p, 14, 15, .4, .2, '#4f9a4a'); hw_bloom(p, 10, 10, 9, '#f2405e'); },
  hw_macnut(p) { p.ball(6.5, 8, 5, 5, '#9a5f3a', .3); p.rect(4, 5, 2, 1, '#e8b078'); p.ball(14, 14, 5, 4.8, '#8a5234'); p.flat(14, 13.4, 3.8, 3.4, '#5f3828'); p.ball(14, 13.6, 3, 2.8, '#fff0cc', .5); p.ball(5, 16, 3, 2.7, '#fff0cc', .4); p.ball(14, 5, 2.8, 2.6, '#ffe8bc', .4); },
  hw_taro(p) { for (let i = 0; i < 8; i++) p.rect(10 + i * .3, 8 - i, 2, 1, '#c08ac0'); hw_leaf(p, 11, 3, 8, .5, '#5fb45a', 'heart', .5); p.ball(8, 13, 6.4, 6, '#8a6054', .2); for (const y of [9, 12, 16]) p.rect(3, y, 10, 1, '#6a4444'); p.flat(12, 14, 5, 4.6, '#6a4444'); p.flat(12, 14, 4.2, 3.8, '#e0c8f0'); for (const [x, y] of [[10, 13], [13, 12], [12, 15], [14, 15], [11, 16]]) p.dot(x, y, '#a878c8'); },
  // toppings
  hw_orchid(p) { for (const a of [-1.57, .55, 2.6]) hw_leaf(p, 10, 10, 9, a, '#f8d0f0', 'blade', .34); for (const s of [-1, 1]) p.ball(10 + s * 4.6, 8.4, 4.4, 3.8, '#e08ae0', .5); p.ball(10, 13, 2.8, 3.4, '#a83aa8', .4); p.ball(10, 10, 1.8, 1.6, '#ffe07a', .5); },
  hw_wedge(p) { p.poly([[2, 5], [18, 5], [10, 19]], '#ffd84a'); p.poly([[2, 5], [18, 5], [17, 7], [3, 7]], '#c98a34'); for (let x = 3; x < 18; x += 3) p.rect(x, 4, 2, 2, '#8a9a3a').dot(x, 4, '#c8d85a'); for (const x of [6, 10, 14]) for (let j = 0; j < 9; j++) { const X = x + (10 - x) * j / 11; p.dot(X, 8 + j, '#f0a82a'); } p.rect(5, 8, 1, 3, '#fff4b0').rect(8, 9, 1, 5, '#fff4b0'); },
  hw_malasada(p) { p.ball(10, 11.5, 8, 6.4, '#d98f48', .3); p.rect(3, 12, 15, 1, '#f4c88a'); for (const [x, y] of [[5, 9], [8, 7], [11, 8], [14, 9], [7, 11], [12, 11], [9, 9], [15, 12], [4, 13], [10, 14], [13, 15], [7, 15]]) p.dot(x, y, '#ffffff'); p.ball(14, 12, 3, 2.4, '#ffe8a0', .6); p.rect(13, 14, 2, 3, '#ffe8a0'); },
  hw_shaveice(p) { p.poly([[4, 11], [16, 11], [11.5, 20], [8.5, 20]], '#fff4e4'); p.poly([[11, 11], [16, 11], [11.5, 20], [10.5, 20]], '#d8cce0'); p.ball(10, 7.4, 7.6, 6.6, '#ffffff', .5); p.atop(() => { p.rect(2, 0, 6, 11, '#ff7f9a').rect(8, 0, 5, 11, '#ffe05a').rect(13, 0, 6, 11, '#6fcdf4'); for (let i = 0; i < 9; i++) p.dot(3 + i * 7 % 14, 2 + i * 5 % 9, '#ffffff'); p.rect(4, 3, 3, 1, '#ffd0dc').rect(9, 2, 3, 1, '#fff8c8'); }); p.rect(3, 11, 14, 1, '#ffffff'); },
});
Object.assign(MORE_NAMES, { hw_pine: 'pineapple', hw_mango: 'mango', hw_cane: 'sugar cane', hw_guava: 'guava', hw_lilikoi: 'passion fruit', hw_hibiscus: 'hibiscus', hw_macnut: 'macadamia nuts', hw_taro: 'purple taro', hw_orchid: 'orchid flower', hw_wedge: 'pineapple slice', hw_malasada: 'sugar doughnut', hw_shaveice: 'rainbow shave ice', hw_pinecup: 'pineapple cup', hw_coco: 'coconut bowl', hw_tulip: 'flower glass' });
Object.assign(CUP_SHAPE, {
  hw_pinecup: t => t < .07 ? .22 : .2 + .15 * Math.sin(Math.min(1, t * .85 + .12) * Math.PI) + (Math.round(t * 9) % 2 ? .02 : 0),        // bumpy, like a pineapple
  hw_coco: t => t < .05 ? .2 : .49 * Math.sqrt(1 - (1 - t) ** 3.4 * .86) - Math.max(0, t - .8) * .12,
  hw_tulip: t => t < .06 ? .24 : t < .2 ? .06 : t > .86 ? .24 + (t - .86) * .8 : .13 + .15 * Math.sin((t - .2) / .66 * 2.1),
});
Object.assign(CUP_LINE, { hw_pinecup: .74, hw_coco: .72, hw_tulip: .74 });
Object.assign(CUP_TINT, { hw_pinecup: ['#fff0a0', '#f4d070', '#c98a34'], hw_coco: ['#c89468', '#8a5a40', '#5a382c'], hw_tulip: ['#ffe4f0', '#ffc4dc', '#d880a8'] });

/* ───────── The view: a green valley with a waterfall ───────── */
// Steep cliffs folded like a curtain. top(x) = how high the edge is at each spot
function hw_cliff(p, x0, x1, top, base, R, light, dark, fold = 11) {
  const q = [mix(dark, '#1a2a4a', .35), dark, mix(dark, light, .5), light, mix(light, '#fff8c0', .4)];
  for (let x = x0; x < x1; x++) {
    const t = top(x); for (let y = Math.round(t); y < base; y++) {
      const d = (y - t) / Math.max(1, base - t), wob = Math.sin(y / 9 + x / 40) * 1.6 + Math.sin(x / 17) * 4, f = ((x + wob + d * 3) / fold % 1 + 1) % 1, deep = Math.min(1, .35 + d * 1.1);
      let l = f < .42 ? 2 + deep * (1 - f * 1.4) : 2 - deep * (f - .3) * 2.6; l += (x + y & 1 ? .2 : -.2) + (R() - .5) * .8; if (y - t < 2) l = 3.6; if (d > .85) l += .5; p.dot(x, y, q[Math.max(0, Math.min(4, Math.round(l)))]);
    }
  }
}
const hw_ridge = pts => x => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const [a, b] = pts[i], [c, d] = pts[i + 1], k = Math.max(0, Math.min(1, (x - a) / (c - a))); return b + (d - b) * k + Math.sin(x * .9) * .7 + Math.sin(x * .37) * 1.4; };
function hw_palm(p, x, y, h, lean) {
  for (let i = 0; i < h; i++) { const X = x + lean * (i / h) ** 2; p.rect(X, y - i, 2, 1, i % 3 ? '#a8805a' : '#7a5a48'); } const X = x + lean, Y = y - h;
  for (const [a, c] of [[0, '#3f8a44'], [3.1, '#3f8a44'], [.7, '#4f9f4a'], [2.4, '#4f9f4a'], [-.7, '#7fc85a'], [-2.4, '#7fc85a'], [-1.5, '#6fb850']]) for (let i = 0; i < h * .5; i++) { const fx = X + Math.cos(a) * i, fy = Y + Math.sin(a) * i * .6 + i * i * .045; p.rect(fx, fy, 1, i % 2 ? 3 : 2, c); } p.ball(X, Y + 2, 1.6, 1.6, '#8a5f42').ball(X + 2.4, Y + 2, 1.4, 1.4, '#a8744a');
}
// An ohia tree, with fluffy red flowers
function hw_ohia(p, x, y, s, R) { p.rect(x - 1, y - s, 2, s, '#6a5650'); for (const [a, b, r] of [[-.6, -.9, .5], [.6, -1, .5], [0, -1.35, .6], [-.1, -.8, .5]]) p.ball(x + a * s, y + b * s, r * s, r * s * .7, '#4f8a54', .2); for (let i = 0; i < s; i++) { const X = x + (R() - .5) * s * 1.7, Y = y - s * (.65 + R() * .95); p.rect(X, Y, 2, 1, '#ff5a50').dot(X, Y - 1, '#ffa078'); } }
function hw_paintValley() {
  const w = 350, h = 112, sky = new Px(w, h), far = new Px(w, h), mid = new Px(w, h), near = new Px(w, h), R = seeded(909);
  fade(sky, 0, 0, w, h, ['#3fa4e4', '#62bcee', '#8ed4f4', '#bce8f4', '#ffeecb', '#ffdcb4', '#ffdcb4']);
  // a rainbow, and a wide old volcano far away
  ['#ff8a8a', '#ffb87a', '#ffe88a', '#9fe0a0', '#8fc8f4', '#c0a8ec'].forEach((c, i) => { sky.g.globalAlpha = .62; for (let a = Math.PI; a < TAU; a += .006) sky.dot(222 + Math.cos(a) * (62 - i * 1.6), 62 + Math.sin(a) * (54 - i * 1.6), c); }); sky.g.globalAlpha = 1;
  for (let x = 150; x < w; x++) { const y = 28 + Math.max(0, Math.abs(x - 246) - 7) * .34 + Math.sin(x / 5) * .6; far.rect(x, y, 1, 80, x < 246 ? '#9aa8dc' : '#8494cc'); far.rect(x, y, 1, 1, '#d0d4f4'); if ((x * 7) % 11 < 3) far.rect(x, y + 4 + x % 5 * 3, 1, 7, x < 246 ? '#8a98d0' : '#7686c0'); }
  hw_cliff(far, 0, w, hw_ridge([[0, 20], [40, 14], [90, 26], [130, 12], [176, 20], [206, 42], [250, 46], [284, 34], [310, 20], [350, 28]]), 70, R, '#8accb4', '#4f98a4', 9);
  // the big close cliffs, with a dip in the middle for the waterfall
  hw_cliff(mid, 0, 226, hw_ridge([[0, 2], [34, 6], [58, 24], [84, 4], [104, 10], [120, 3], [139, 15], [153, 15], [170, 5], [186, 14], [204, 36], [226, 56]]), 60, R, '#8cd05a', '#2f8252', 12);
  hw_cliff(mid, 262, w, hw_ridge([[262, 58], [276, 36], [292, 14], [310, 22], [328, 6], [350, 12]]), 70, R, '#8cd05a', '#2f8252', 12);
  mid.poly([[139, 14], [153, 14], [155, 58], [136, 58]], '#3f5f62'); for (let i = 0; i < 90; i++) mid.rect(137 + R() * 16, 15 + R() * 42, 2, 1, R() > .5 ? '#5f8078' : '#2f4a54'); for (let y = 16; y < 58; y += 3) for (const s of [0, 1]) mid.ball((s ? 155 : 136) + R() * 3 - 1, y, 2.4, 2, R() > .5 ? '#5fae4e' : '#3f8a4a', .2);
  // the lagoon
  for (let y = 53; y < 74; y++) for (let x = 0; x < w; x++) near.dot(x, y, ['#a0ecdc', '#62d4cc', '#3fbcc4', '#34a4b8'][Math.min(3, Math.floor((y - 53) / 5 + ((x + y) & 1 ? .3 : 0)))]);
  for (let i = 0; i < 70; i++) near.rect(R() * w, 55 + R() * 16, 4 + R() * 9, 1, R() > .5 ? '#c4f8ec' : '#2f98ac'); for (let x = 0; x < w; x++) near.rect(x, 51 + Math.sin(x / 7) * 1.2, 1, 3, x % 3 ? '#4f9a4a' : '#7fc85a');
  for (const [x, y, s] of [[26, 54, 11], [62, 54, 9], [102, 55, 12], [178, 54, 10], [200, 55, 12], [262, 56, 10], [308, 56, 12]]) hw_ohia(near, x, y, s, R); hw_palm(near, 78, 56, 27, 7); hw_palm(near, 90, 57, 21, -5); hw_palm(near, 216, 57, 30, -8); hw_palm(near, 228, 58, 22, 6); hw_palm(near, 268, 60, 26, 5);
  // the garden on this side, with a stone path up to the door
  for (let x = 0; x < w; x++) { const y = (x > 256 && x < 320 ? 72 : 66) + Math.sin(x / 9) * 1.5; near.rect(x, y, 1, h, '#5aa84c'); near.rect(x, y, 1, 2, '#a8e070'); for (let i = 0; i < 5; i++) near.rect(x, y + 3 + R() * 38, 1, 2, R() > .5 ? '#7cc45c' : '#438a48'); }
  for (let i = 0; i < 8; i++) { const X = 288 + Math.sin(i * 1.7) * 3, Y = 76 + i * 5, r = 4 + i * 1.1; near.flat(X, Y + 1, r, 2.4, '#3a6a44'); near.flat(X, Y, r, 2.2, '#a8a4b0'); near.rect(X - r * .5, Y - 2, r, 1, '#dcd8dc'); }
  for (const [x, y, c] of [[266, 78, '#ff6f9a'], [272, 86, '#ffd04a'], [265, 94, '#ff7a4a'], [306, 80, '#ffffff'], [311, 89, '#ff6f9a'], [268, 104, '#ff6f9a'], [310, 101, '#ffd04a']]) { near.ball(x, y, 6, 4.4, '#3f8f48', .3); for (let i = 0; i < 4; i++) petals(near, x - 4 + i * 2.8, y - 2 + (i & 1) * 3, 5, 1.2, .9, c, '#fff0a0'); }
  for (let x = 40; x < 258; x += 9) { near.ball(x + R() * 4, 67, 6, 4, R() > .5 ? '#3f8f48' : '#5fae4e', .2); if (R() > .4) petals(near, x + R() * 6, 64, 5, 1.6, 1.2, ['#ff6f9a', '#ffd04a', '#ffffff', '#ff7a4a'][x % 4], '#fff0a0'); }
  const cloud = new Px(48, 20); puff(cloud, 24, 11, 1.3);
  return { hw_sky: sky.c, hw_far: far.c, hw_mid: mid.c, hw_near: near.c, hw_cloud: cloud.c };
}
const HW_GOOSE = ['.kk.....', 'kkk.....', '..c.....', '..cbbbb.', '..bbbbbw', '...bbbb.', '...k.k..'];      // a nene, the state bird of Hawaii
function hw_drawValley(g, p, t, group) {
  const X = 98, Y = 4; g.save(); g.beginPath(); g.rect(138, 8, 270, 107); g.clip(); g.drawImage(art.hw_sky, X + far(0), Y);
  const cloud = (x, y, a) => { g.globalAlpha = a; g.drawImage(art.hw_cloud, Math.round(x), Math.round(y)); g.globalAlpha = 1; };
  for (let i = 0; i < 4; i++) cloud(90 + (i * 93 + t * (2 + i % 2)) % 350 + far(.05), 8 + i * 13 % 22, .85);
  g.drawImage(art.hw_far, X + far(.1), Y); for (let i = 0; i < 6; i++) { const a = (t * .07 + i / 6) % 1; g.globalAlpha = (1 - a) * .6; p.rect(X + 244 + a * 12 + Math.sin(i + t * .4) + far(.1), Y + 27 - a * 14, 2 + a * 4, 1 + a * 2, '#ffffff'); } g.globalAlpha = 1;       // the sleepy volcano breathes out a tiny puff
  g.drawImage(art.hw_mid, X + far(.2), Y);
  // the waterfall
  const wx = X + 140 + far(.2); for (let j = 0; j < 41; j++) { const w = (j < 3 ? 3 + j : 5.5) + j * .06 + (Math.sin(j * 1.9 + Math.floor(t * 6)) > .3 ? 1 : 0), c = wx + 6 + Math.sin(j / 9); p.rect(c - w, Y + 15 + j, w * 2, 1, '#a0d8f0').rect(c - w + 1, Y + 15 + j, w * 2 - 3, 1, '#d8f4fc'); } for (let i = 0; i < 26; i++) { const a = (t * 1.1 + i * .37) % 1; p.rect(wx + 1 + i * 5 % 11, Y + 18 + a * 33, 1, 5, i % 3 ? '#ffffff' : '#78bfe2'); } for (const [x, y, w] of [[-1, 32, 5], [8, 43, 6]]) p.ball(wx + x + 1, Y + y, w * .6, 2.4, '#4a7a5a', .3).rect(wx + x - 1, Y + y - 3, w - 1, 1, '#ffffff');
  for (let i = 0; i < 5; i++) { const y = Y + 22 + i * 6, x = X + 90 + Math.sin(i * 2) + far(.2); p.rect(x, y, 2, 7, '#e0f6ff').dot(x, y + (t * 9 + i * 3) % 7, '#8fcce8'); }
  for (let i = 0; i < 3; i++) cloud(100 + (i * 128 + t * 3) % 340 + far(.24), 34 - i * 7, .42);
  g.drawImage(art.hw_near, X + far(.34), Y); for (let i = 0; i < 14; i++) { const a = (t * .5 + i * .31) % 1; g.globalAlpha = (1 - a) * .75; p.rect(wx + 6 + Math.sin(i * 2.4) * (6 + a * 10), Y + 54 - a * 7, 3, 2, '#ffffff'); } g.globalAlpha = 1;
  for (let i = 0; i < 16; i++) { const s = Math.sin(t * 1.6 + i * 2.1); if (s > .1) p.rect(130 + i * 61 % 280 + far(.34), Y + 56 + i * 7 % 9, 2 + s * 4, 1, '#ffffff'); }
  // rush hour: little boats full of cats and flowers cross the lagoon
  if (group > 0) for (let i = 0; i < 6; i++) { const x = 400 - group * (50 + i * 40) + far(.34), y = Y + 62 + (i & 1) + Math.round(Math.sin(t * 2 + i)); for (const [d, c] of [[4, '#f0a050'], [11, '#c3cbe0']]) p.rect(x + d, y - 5, 5, 5, c).dot(x + d, y - 6, c).dot(x + d + 4, y - 6, c).dot(x + d + 1, y - 3, '#2a1a30').dot(x + d + 3, y - 3, '#2a1a30'); p.rect(x, y, 20, 3, '#9a5038').rect(x - 2, y - 1, 3, 2, '#c97a48').rect(x + 19, y - 1, 3, 2, '#c97a48').rect(x + 2, y + 3, 16, 1, '#6b3438'); for (let k = 0; k < 6; k++) p.rect(x + 1 + k * 3, y, 2, 2, ['#ff6f9a', '#ffe05a', '#ffffff'][(k + i) % 3]); }
  // white birds glide along the cliffs, with long tails
  for (const s of [0, 1]) { const x = 420 - (t * (8 + s * 3) + s * 170) % 340, y = Y + 18 + s * 12 + Math.sin(t * .7 + s * 2) * 5, f = Math.round(Math.sin(t * 5 + s) * 2); p.rect(x, y, 6, 2, '#ffffff').rect(x + 6, y, 7, 1, '#ffffff').dot(x - 1, y, '#ffb03a').poly([[x + 1, y], [x + 4, y], [x + 5, y - 4 * Math.sign(f || 1)]], '#eaf4ff'); }
  // two geese by the garden path
  for (const [x, y, s] of [[369, 100, 0], [389, 89, 2]]) { const n = Math.sin(t * .6 + s) > .5 ? 1 : 0; HW_GOOSE.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') p.dot(x + i + far(.34), y - 7 + j + (j < 2 ? n : 0), { k: '#33283a', c: '#f0dcb0', b: '#a08470', w: '#fff4e4' }[c]); })); }
  g.restore();
}

/* ───────── The room ───────── */
// A Hawaiian quilt: one folded-and-cut leaf shape, the same in all eight directions
function hw_quilt(p, x, y, s) {
  p.rect(x - 1, y - 1, s + 2, s + 2, '#3a2a3c').rect(x, y, s, s, '#f8efe0'); const c = s / 2 - .5;
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const a = Math.abs(i - c), b = Math.abs(j - c), hi = Math.max(a, b), lo = Math.min(a, b), r = Math.hypot(a, b), th = Math.atan2(lo, hi), leaf = 6 + 12 * Math.abs(Math.cos(th * 4)) ** .8 * (th > .4 ? 1.18 : 1), edge = hi > c - 3 - (lo % 6 < 3 ? 1 : 0) && hi < c;
    if (edge) p.dot(x + i, y + j, '#2f8a68'); else if (r < leaf && !(r > 7 && Math.sin(r * 1.5) > .72 && Math.abs(Math.cos(th * 4)) < .8) && r > 2.4) p.dot(x + i, y + j, i + j < s ? '#37a07a' : '#2f8a68'); else if ((Math.round(r) % 4) === 0) p.dot(x + i, y + j, '#e8dac8'); }
  p.rect(x - 3, y - 4, s + 6, 3, '#8a4a34').rect(x - 3, y - 4, s + 6, 1, '#d98f58');
}
function hw_ukulele(p, x, y) {
  p.rect(x - 1, y - 26, 3, 22, '#6b3a30').rect(x - 1, y - 26, 1, 22, '#a8644a'); p.rect(x - 2, y - 32, 5, 7, '#8a4a34').rect(x - 4, y - 31, 2, 1, '#fff0d0').rect(x + 3, y - 31, 2, 1, '#fff0d0').rect(x - 4, y - 28, 2, 1, '#fff0d0').rect(x + 3, y - 28, 2, 1, '#fff0d0'); for (let i = 0; i < 5; i++) p.rect(x - 1, y - 23 + i * 4, 3, 1, '#ffd98a');
  p.ball(x + .5, y, 6.5, 5.6, '#c9763c', .3); p.ball(x + .5, y + 8, 8.4, 7.4, '#c9763c', .2); p.flat(x + .5, y + 2, 2.6, 2.4, '#3a1f28'); p.rect(x - 2, y + 10, 5, 2, '#5a2f2c'); p.rect(x, y - 24, 1, 34, '#fff4dc');
}
function hw_pot(p, x, y, r, c) { p.poly([[x - r, y - r * 1.2], [x + r, y - r * 1.2], [x + r * .7, y], [x - r * .7, y]], ramp(c)[2]); p.poly([[x - r, y - r * 1.2], [x - r * .5, y - r * 1.2], [x - r * .4, y], [x - r * .7, y]], ramp(c)[3]); p.rect(x - r - 1, y - r * 1.2 - 2, r * 2 + 2, 3, ramp(c)[3]).rect(x - r - 1, y - r * 1.2, r * 2 + 2, 1, ramp(c)[1]); }
function hw_paintRoom() {
  const W = 592, p = new Px(W, 270), R = seeded(58), wall = 114;
  // pale green wall boards
  for (let x = 0; x < W; x += 12) { const q = ramp(mix('#a8c49a', R() > .5 ? '#90b48c' : '#bcd0a4', Math.round(R() * 6) / 10)); p.rect(x, 0, 12, wall, q[2]).rect(x, 0, 2, wall, q[3]).rect(x + 2, 0, 1, wall, q[1]); for (let i = 0; i < 7; i++) p.rect(x + 4 + R() * 7, R() * wall, 1, 4 + R() * 12, R() > .5 ? q[3] : mix(q[2], '#4a6a5a', .25)); }
  boards(p, R, W, wall, 270, 13, '#b87848', '#9f6240', '#cf925a', '#4a2438');
  // a big mat woven from hala leaves
  p.rect(176, 171, 236, 78, '#6b3f38').rect(178, 172, 232, 75, '#e4c48c'); for (let y = 172; y < 247; y += 4) for (let x = 178; x < 410; x += 4) { const k = ((x - 178) / 4 + (y - 172) / 4) % 2; p.rect(x, y, 4, 4, k ? '#dcb87c' : '#ecd09c').rect(x, y, k ? 4 : 1, k ? 1 : 4, '#f6e2b8').rect(x + (k ? 0 : 3), y + (k ? 3 : 0), k ? 4 : 1, k ? 1 : 4, '#bd935c'); }
  for (const i of [6, 12]) { p.rect(178 + i, 172 + i * .8, 232 - i * 2, 2, '#8a5238').rect(178 + i, 245 - i * .8, 232 - i * 2, 2, '#8a5238').rect(178 + i, 172 + i * .8, 2, 75 - i * 1.6, '#8a5238').rect(408 - i, 172 + i * .8, 2, 75 - i * 1.6, '#8a5238'); }
  for (let x = 214; x < 390; x += 32) for (const y of [196, 222]) { const c = '#a8664a'; for (let i = 0; i < 6; i++) p.rect(x - i, y - 6 + i, i * 2 + 1, 1, i % 2 ? c : '#e4c48c').rect(x - i, y + 6 - i, i * 2 + 1, 1, i % 2 ? c : '#e4c48c'); }
  // roof beam
  p.rect(0, 0, W, 10, '#8a5238').rect(0, 0, W, 2, '#b87848').rect(0, 9, W, 2, '#4a2838'); for (let i = 0; i < 70; i++) p.rect(R() * W, 2 + R() * 6, 8 + R() * 20, 1, R() > .5 ? '#74422f' : '#a06644'); for (let x = 12; x < W; x += 48) p.rect(x, 3, 7, 9, '#6b3c30').rect(x, 3, 7, 1, '#c98a58').rect(x, 11, 7, 1, '#3a2030');
  // the big opening, the rail below it, and the way out to the garden
  p.rect(136, 11, 278, 103, '#5a3430'); hole(p, () => p.rect(143, 11, 210, 57, '#000000').rect(363, 11, 42, 103, '#000000'));
  for (const x of [136, 353, 405]) { p.rect(x, 9, x === 353 ? 10 : 8, 107, '#a8663f').rect(x, 9, 2, 107, '#dca068').rect(x + (x === 353 ? 8 : 6), 9, 2, 107, '#7a4434'); for (let i = 0; i < 9; i++) p.rect(x + 3, 14 + i * 11, 1, 7, '#8f5438'); }
  p.rect(140, 67, 216, 6, '#c98550').rect(140, 67, 216, 1, '#ffd098').rect(140, 72, 216, 1, '#6b3c34'); p.rect(144, 73, 209, 41, '#7a4a3a'); for (let x = 144; x < 353; x += 8) p.rect(x, 73, 1, 41, '#5a3430').rect(x + 1, 73, 1, 41, '#95604a'); shelfBoard(p, 181, 341, 108, '#d9965c', '#5f3a38');
  p.rect(361, 111, 46, 4, '#d9965c').rect(361, 111, 46, 1, '#ffd098').rect(361, 115, 46, 2, '#5a3430');
  // flower garlands along the top, and vines on the posts
  for (let i = 0; i < 4; i++) hw_garland(p, 146 + i * 51.5, 12, 197 + i * 51.5, 12, 7, [['#ff7fa8', '#ffffff'], ['#ffd04a', '#fff4d0'], ['#ff7a5a', '#ffd04a'], ['#c88af0', '#ffffff']][i]); hw_garland(p, 365, 12, 403, 12, 6, ['#ff7fa8', '#ffd04a']);
  for (const [x, l] of [[139, 40], [358, 34], [409, 50]]) vine(p, x, 9, l, R);
  // shelves on the left, with a few baskets below
  for (const y of [46, 86]) shelfBoard(p, 6, 128, y, '#c98550', '#6b8a70'); for (const x of [4, 126]) p.rect(x, 9, 5, 105, '#a8663f').rect(x, 9, 1, 105, '#e8b078').rect(x + 4, 9, 1, 105, '#6b3c34');
  hw_pot(p, 106, 86, 7, '#4f8fb8'); for (const [a, l] of [[-2.7, 13], [-.4, 13], [-2.1, 10]]) hw_leaf(p, 106, 77, l, a, '#4f9a4a', 'blade', .22); for (let i = 0; i < 14; i++) p.dot(106 + Math.sin(i / 6) * 6, 77 - i, '#5a7a3a'); for (const [x, y] of [[109, 68], [112, 63], [103, 70]]) { petals(p, x, y, 5, 2.4, 1.8, '#e89af0', '#ffe07a'); }
  p.rect(9, 91, 117, 23, '#5a7a64'); for (const [x, c] of [[29, '#d9a860'], [66, '#c08a50'], [103, '#d9a860']]) { for (let i = 0; i < 5; i++) p.ball(x - 11 + i * 5.5, 100 - i % 2 * 2, 4, 4, [['#ffb23a', '#ff8a4a'], ['#b8d85a', '#ff9aa4'], ['#8a5f42', '#7a5038']][(x - 29) / 37][i % 2], .3); p.poly([[x - 16, 101], [x + 16, 101], [x + 13, 114], [x - 13, 114]], ramp(c)[2]); for (let y = 101; y < 114; y += 3) for (let i = -14; i < 14; i += 4) p.rect(x + i + (y % 2) * 2, y, 2, 2, ramp(c)[(y + i) % 2 ? 1 : 3]); p.rect(x - 17, 100, 34, 2, ramp(c)[4]); }
  // stove of dark lava rock, with ferns growing on it
  p.rect(413, 10, 72, 108, '#3a3040'); for (let y = 8, r = 0; y < 116; y += 10, r++) for (let x = 413 - (r % 2) * 9; x < 484;) { const w = 13 + R() * 8, l = Math.max(414, x), e = Math.min(484, x + w - 1); if (e - l > 3) { const q = ramp(mix('#6a6076', R() > .5 ? '#5a5a6e' : '#7e6a78', Math.round(R() * 8) / 10)); p.rect(l, y, e - l, 9, q[2]).rect(l + 1, y, e - l - 2, 1, q[4]).rect(l, y + 8, e - l, 1, q[1]); for (let i = 0; i < 6; i++) p.dot(l + R() * (e - l), y + 2 + R() * 5, R() > .5 ? q[1] : q[3]); } x += w; }
  p.flat(448, 85, 31, 34, '#4a4054'); p.flat(448, 86, 28, 31, '#241826'); p.rect(420, 86, 56, 32, '#241826'); p.rect(409, 117, 80, 6, '#8a8094').rect(409, 117, 80, 1, '#c0b4c0').rect(409, 122, 80, 1, '#4a4054');
  p.rect(413, 40, 72, 5, '#b87040').rect(413, 40, 72, 1, '#f0b478').rect(413, 44, 72, 1, '#6b3c34'); fern(p, 422, 40, 12, '#5fae4e'); p.ball(449, 35, 5, 5, '#9a5f3a', .3); p.rect(446, 31, 6, 1, '#fff4e0'); p.g.drawImage(icon('hw_pine'), 455, 19); fern(p, 480, 40, 10, '#4f9a4a');
  // the quilt, a ukulele and flower leis to give away
  hw_quilt(p, 494, 16, 46); hw_ukulele(p, 556, 46); for (const [x, a, b] of [[573, '#ff7fa8', '#ffffff'], [584, '#ffd04a', '#ff9a4a']]) { p.rect(x - 1, 14, 2, 3, '#6b3c34'); for (let i = 0; i < 22; i++) { const n = i / 22 * TAU, X = x + Math.sin(n) * 4.4 * (1 - Math.cos(n) * .25), Y = 33 - Math.cos(n) * 17; p.ball(X, Y, 1.9, 1.9, i % 2 ? a : b, .4); p.dot(X, Y, '#ffe07a'); } }
  p.rect(488, 72, 104, 1, '#7a9a78');
  // counter with a woven front
  counterBox(p, 488, 592, '#d9965c', '#9a5a3c', 13); for (let y = 101; y < 124; y += 4) for (let x = 496; x < 586; x += 4) p.rect(x, y, 3, 3, (x + y) / 4 % 2 < 1 ? '#e8c890' : '#c99c60'); p.rect(494, 99, 94, 2, '#7a4434').rect(494, 124, 94, 2, '#7a4434'); for (const x of [516, 541, 566]) hw_bloom(p, x, 112, 9, x === 541 ? '#ffb03a' : '#f2506a');
  [['hw_pinecup', 499, 14], ['hw_coco', 514, 10], ['hw_tulip', 529, 15]].forEach(([k, x, h]) => drawCup(p.g, k, x, 90, h, .7, ['#ffd23f', '#fff0e0', '#ff8fa8'][(x - 499) / 15], [], 0, .9)); p.g.drawImage(icon('hw_malasada'), 536, 71, 19, 19); p.g.drawImage(icon('hw_wedge'), 554, 70, 19, 19); p.g.drawImage(icon('hw_orchid'), 572, 70, 19, 19);
  // plants in the corners
  hw_pot(p, 18, 268, 13, '#c9764c'); for (const [a, l, c] of [[-2.7, 24, '#3f8a4a'], [-.35, 26, '#3f8a4a'], [-1.1, 27, '#5fae4e'], [-1.95, 25, '#4f9f4a']]) { for (let i = 0; i < 9; i++) p.rect(18 + Math.cos(a) * i, 252 + Math.sin(a) * i, 2, 2, '#4a7a3c'); hw_leaf(p, 18 + Math.cos(a) * 7, 252 + Math.sin(a) * 7, l, a, c, 'split', .46); }
  hw_pot(p, 572, 268, 13, '#4f8fb8'); for (const [a, l, c] of [[-2.8, 28, '#c84a7a'], [-.4, 24, '#a83a6a'], [-2.3, 32, '#e0608a'], [-.95, 30, '#d8507f'], [-1.6, 34, '#f07a9a']]) hw_leaf(p, 572, 254, l, a, c, 'blade', .17);      // a pink ti plant
  p.rect(364, 118, 40, 9, '#7a4a38').rect(366, 119, 36, 7, '#4f9a78').rect(368, 121, 32, 1, '#a8e0b0').rect(368, 123, 32, 1, '#a8e0b0');
  here.jars.forEach(j => paintJar(p, j, '#d98f4a')); return p.c;
}
function hw_paintTable() {                // one thick slice of a monkeypod tree
  const p = new Px(56, 40); for (const [x, d] of [[13, -3], [39, 3], [27, 0]]) p.poly([[x, 22], [x + 5, 22], [x + 5 + d, 37], [x + d, 37]], '#7a4434').rect(x + d * .5, 24, 1, 12, '#a86a48');
  p.flat(28, 18, 25, 9.4, '#6b3c30'); p.flat(28, 15.6, 25, 9.2, '#e8bc80'); p.flat(27, 15.4, 22, 7.6, '#c9824c'); p.flat(26, 15.2, 16, 5.4, '#a8623c'); p.flat(25, 15, 11, 3.6, '#c07a48'); p.flat(24, 15, 5, 1.6, '#96543a'); p.rect(12, 12, 9, 1, '#f4d09c').rect(30, 20, 12, 1, '#dc9c64');
  hw_leaf(p, 5, 17, 23, -.12, '#5fae4e', 'banana', .22); p.ball(42.5, 14.5, 4, 2.6, '#8a5a40', .2); p.flat(42.5, 13.4, 3, 1.4, '#b8f0ec'); return p.outline().c;
}
function hw_paintCauldron() { const p = new Px(paintCauldron('#2f8478').getContext('2d')); p.flat(28, 34, 8, 7, '#246a62'); hw_bloom(p, 28, 34, 7, '#ff8a5a'); return p.c; }
function hw_paintFront() {                // big leaves close to the camera
  const p = new Px(672, 270); for (const [x, y, l, a, c, k, w] of [[-4, -6, 52, .75, '#1f5a44', 'split', .46], [40, -10, 38, 1.2, '#2a6a4a', 'split', .46], [676, -6, 54, 2.4, '#1f5a44', 'split', .46], [630, -10, 36, 1.9, '#2a6a4a', 'split', .46]]) hw_leaf(p, x, y, l, a, c, k, w);
  hw_bloom(p, 12, 8, 9, '#c83a5a'); hw_bloom(p, 660, 8, 9, '#d8783a'); return p.c;
}
function hw_bar(g2, w, h, t) {            // the lagoon behind the big cup
  const p = new Px(g2); ['#62bcee', '#8ed4f4', '#bce8f4', '#ffeecb'].forEach((c, i) => p.rect(0, i * 18, w, 19, c)); const top = hw_ridge([[0, 14], [w * .2, 30], [w * .34, 10], [w * .5, 34], [w * .66, 22], [w * .8, 6], [w, 24]]);
  for (let x = 0; x < w; x += 2) { const y = top(x); p.rect(x, y, 2, 90 - y, ['#4f9f5a', '#6fb85a', '#8cd05a', '#3f8a54', '#2f7a50'][(x >> 1) % 5]).rect(x, y, 2, 2, '#c0ec8a'); } const f = Math.round(w * .5); p.rect(f - 6, 36, 12, 52, '#d4f2fc'); for (let i = 0; i < 16; i++) p.rect(f - 6 + i * 5 % 12, 36 + (i * 17 + t * 46) % 46, 1, 6, i % 2 ? '#ffffff' : '#8fcce8');
  p.rect(0, 86, w, 28, '#4fc8c8').rect(0, 86, w, 2, '#c4f8ec'); for (let i = 0; i < 14; i++) p.rect((i * 47 + Math.sin(t + i) * 5) % w, 90 + i * 7 % 20, 9, 1, '#c4f8ec');
  p.rect(0, 0, w, 6, '#8a5238').rect(0, 5, w, 1, '#4a2838'); for (let x = 0; x < w; x += 8) { const y = 8 + Math.abs(Math.sin(x / 40 * Math.PI / 2)) * 6; p.rect(x, y, 4, 4, ['#ff7fa8', '#ffffff', '#ffd04a', '#5fae4e'][x / 8 % 4]).rect(x + 1, y + 1, 2, 2, '#ffe07a'); }
  p.rect(0, 112, w, 38, '#c9824c').rect(0, 112, w, 3, '#ffd098').rect(0, 122, w, 1, '#a8623c').rect(0, 134, w, 1, '#a8623c'); for (let i = 5; i < w; i += 37) p.rect(i, 127, 16, 1, '#e8a870'); return p;
}

/* ───────── Who comes to the lanai ───────── */
const hw_ring = (p, x, y, back, colors) => { for (let i = -4; i <= 4; i++) { const X = x + i * 2.4, Y = y + (16 - i * i) * (back ? .1 : .42); p.ball(X, Y, 2.1, 2.1, colors[(i + 4) % colors.length], .4); p.dot(X, Y, '#ffe07a'); } };      // a flower lei around the neck
Object.assign(WARDROBE, {
  hw_lei(p, x, y, fx, back, c) { hw_ring(p, x + fx * .4, y + 20, back, [c[2], '#fff8f0']); if (!back) hw_bloom(p, x + 10, y + 3, 5, c[2]); },
  // a head garland of ferns and flowers, with a lei to match
  hw_haku(p, x, y, fx, back, c) { for (let i = -4; i <= 4; i++) { const X = x + i * 3, Y = y + 1 + i * i * .22; hw_leaf(p, X, Y + 1, 6, i % 2 ? -1 : -2.1, '#4f9a4a', 'blade', .3); if (i % 2 === 0) petals(p, X, Y + 1, 5, 1.9, 1.5, i % 4 ? '#ffd04a' : c[2], '#fff4c0'); } hw_ring(p, x + fx * .4, y + 20, back, [c[2], '#5fae4e', '#ffd04a']); },
  // a sun hat woven from hala leaves
  hw_papale(p, x, y, fx, back, c) { p.ball(x, y + 3, 18, 4.4, '#e4c48c', .1); p.ball(x, y - 2, 10, 7, '#ecd09c', .1); for (let j = -7; j < 1; j += 2) for (let i = -8; i < 9; i += 4) if (Math.abs(i) < 9 + j * .3) p.rect(x + i + (j & 2), y + j, 2, 1, '#c09a60'); for (let i = -16; i < 17; i += 4) p.rect(x + i, y + 4, 2, 1, '#c09a60'); for (let i = -3; i <= 3; i++) p.ball(x + i * 3, y + 1, 1.8, 1.7, i % 2 ? '#ffd04a' : c[2], .4); },
  // the hat of a paniolo, a Hawaiian cowboy, with fresh flowers around it
  hw_paniolo(p, x, y, fx, back, c) { p.ball(x, y + 3, 19, 3.6, '#a8764a', .2); for (const s of [-1, 1]) p.ball(x + s * 16, y + 1, 3.4, 2.4, '#b8865a', .4); p.poly([[x - 9, y + 2], [x - 8, y - 7], [x - 2, y - 10], [x, y - 8], [x + 2, y - 10], [x + 8, y - 7], [x + 9, y + 2]], '#a8764a'); p.rect(x - 7, y - 7, 2, 7, '#c99a68').rect(x - 1, y - 8, 2, 5, '#805238'); for (let i = -4; i <= 4; i++) { p.ball(x + i * 2.3, y, 1.7, 1.7, i % 2 ? '#fff4e0' : c[2], .4); } },
  // a ukulele to play, and a flower by one ear
  hw_uke(p, x, y, fx, back, c) { hw_bloom(p, x - 10, y + 4, 5, c[2]); if (back) { for (let i = 0; i < 14; i++) p.rect(x - 7 + i, y + 21 + i * .8, 2, 1, '#8a4a34'); return; } const X = x + fx * .5; for (let i = 0; i < 13; i++) p.rect(X + 3 + i, y + 29 - i * .55, 1, 3, i % 4 === 3 ? '#ffd98a' : '#6b3a30'); p.rect(X + 15, y + 20, 4, 4, '#8a4a34').dot(X + 16, y + 19, '#fff0d0').dot(X + 18, y + 24, '#fff0d0'); p.ball(X + 1, y + 30.5, 4, 4, '#d98a48', .3); p.ball(X - 5, y + 32, 5.4, 5, '#d98a48', .2); p.flat(X - 1, y + 31, 1.7, 1.7, '#3a1f28'); p.rect(X - 7, y + 31, 2, 3, '#5a2f2c'); for (let i = 0; i < 20; i += 2) p.dot(X - 5 + i, y + 32 - i * .5, '#fff4dc'); },
});
const HW_CLOTHES = [
  () => ({ wear: { k: 'floral', c: any('#2f8fb0', '#e8584a', '#2f8a68', '#ef8a2f'), d: any('#fff4e4', '#ffe08a') }, hat: 'hw_lei', hatColor: any('#ff7fa8', '#ffb03a', '#c88af0') }),       // aloha shirts
  () => ({ wear: { k: 'dress', c: any('#e0507a', '#3f8fa8', '#7a5ab8'), d: '#ffe8a8' }, hat: 'hw_haku', hatColor: any('#ff6f7a', '#ff9ac4') }),                                          // long flowery dresses
  () => ({ wear: { k: 'overalls', c: any('#5f8a5a', '#4f7fa0'), d: any('#ffd9a0', '#fff4e0') }, hat: 'hw_papale', hatColor: any('#ff6f7a', '#c88af0') }),                                 // fruit farmers
  () => ({ wear: { k: 'plaid', c: any('#b8504a', '#3f7f8a'), d: '#ffe0a8' }, hat: 'hw_paniolo', hatColor: any('#f2506a', '#ffb03a') }),                                                // paniolo
  () => ({ wear: { k: 'floral', c: any('#3f5fa8', '#c8486a'), d: any('#ffd04a', '#ffffff') }, hat: 'hw_uke', hatColor: any('#ff7a5a', '#ffd04a') }),                                    // ukulele players
  () => ({ wear: { k: 'coat', c: any('#ffcf3f', '#5fc0b0'), e: '#fff8e0' }, hat: any('goggles', 'none'), hatColor: '#ff8a5a' }),                                                       // raincoats for the waterfall
];
const hw_eyes = (p, o, X, y, gap, r = 3.4) => { for (const s of [-1, 1]) { if (o.happy) p.rect(X + s * gap - 3, y, 1, 2, '#3a1a2c').rect(X + s * gap - 2, y - 1, 4, 1, '#3a1a2c').rect(X + s * gap + 2, y, 1, 2, '#3a1a2c'); else if (o.blink) p.rect(X + s * gap - 3, y + 1, 6, 1, '#3a1a2c'); else { p.flat(X + s * gap, y, r, r + .6, '#ffffff'); p.flat(X + s * gap + s * -.6, y + .6, r * .6, r * .72, '#3a1a2c'); p.dot(X + s * gap - 1, y - 1, '#ffffff'); } } };
// 1: a small lava blob from the volcano. It wears oven mitts, so it never scorches a cup
const hw_lava = blender('hw_lava', (p, o) => {
  const b = o.bob, X = o.x + o.side, hot = ['#a8283a', '#e8482e', '#ff7f2e', '#ffb03e', '#ffe07a'];
  const s = o.side > 0 ? -1 : 1; for (let i = 0; i < 11; i++) p.ball(o.x + s * (12 + i * .9), 57 - i * 1.7 + Math.sin(i / 2), 2, 2, i % 4 > 1 ? '#5a4460' : '#8a7490'); p.rect(o.x + s * 13 - 3, 55, 5, 3, '#ffe07a');       // a stuffed sock for a tail
  p.ball(o.x, 60, 18 + o.step, 4.6, hot); p.ball(o.x, 49 + b, 14, 12, hot, .3); p.ball(o.x, 36 + b, 14.5, 13, hot, .5);
  p.atop(() => { for (const [x, y, w, h] of [[-9, 25, 9, 4], [3, 23, 10, 4], [13, 31, 4, 5], [-15, 36, 3, 5], [-10, 56, 6, 3], [9, 57, 6, 3], [12, 46, 4, 4], [-13, 47, 3, 4], ...(o.back ? [[-4, 35, 6, 5], [6, 43, 5, 4], [-6, 47, 4, 3]] : [])]) { p.flat(o.x + x, y + b, w, h, '#ffd04a'); p.ball(o.x + x, y + b - .6, w - 1, h - .8, '#6a4a5c', .2); } });
  for (const [x, l] of [[-12, 5], [11, 4], [-3, 3]]) p.rect(o.x + x, 58, 3, l + (o.step === x % 2 ? 1 : 0), hot[3]);
  for (const z of [-1, 1]) { const m = b + z * o.step, M = o.x + z * 14; p.ball(M, 52 + m, 5.4, 6, '#2f4f8a', .1); p.ball(M, 52 + m, 4.6, 5.2, '#5fb0e0', .4); p.ball(M - z * 4.6, 50 + m, 2.2, 2.8, '#5fb0e0', .5); p.rect(M - 4, 45 + m, 8, 3, '#fff4e0').rect(M - 4, 46 + m, 8, 1, '#ff7f9a'); petals(p, M, 53 + m, 4, 1.4, 1, '#ffffff', '#ffd04a'); }
  if (!o.back) { hw_eyes(p, o, X, 35 + b, 6, 3.8); p.rect(X - 1, 40 + b, 3, 2, '#ff8fb0'); p.poly([[X - 4, 43 + b], [X + 5, 43 + b], [X + 2, 47 + b], [X - 1, 47 + b]], '#8a1f34'); p.rect(X - 1, 46 + b, 3, 1, '#ff9ab0'); for (const z of [-1, 1]) p.rect(X + z * 11 - 1, 40 + b, 3, 2, '#ff5a5a'); penWhiskers(p, X, 42 + b, 9); }
  clipEars(p, o.x, 23 + b, 12, '#3f6fb0'); for (const [x, y] of [[-3, 9], [4, 6], [0, 13]]) p.ball(o.x + x + o.step, y, 1.8, 1.5, '#ffffff', .8);
}, ['Meow. Blub. Meow!', 'Purr... hiss... steam!', 'Is it cold in here?', 'Oops, warm paws!'], 'glorp', .9);
// 2: a shave ice machine that rolled in by itself
const hw_icer = blender('hw_icer', (p, o) => {
  const b = o.bob, X = o.x + o.side, c = '#4fc4c0', q = ramp(c), s = o.side > 0 ? -1 : 1;
  for (let i = 0; i < 12; i++) p.ball(o.x + s * (12 + Math.sin(i / 4) * 5), 56 - i * 1.5, 2.2, 2, i % 4 > 1 ? '#ff8a5a' : '#fff0d8'); for (const z of [-1, 1]) { p.ball(o.x + z * 8, 62, 4, 3.6, '#4a4058'); p.flat(o.x + z * 8, 62, 1.6, 1.4, '#d8d0e0'); }
  p.ball(o.x, 17 + b, 7, 9, '#ffffff', .5); p.atop(() => p.rect(o.x - 10, 6 + b, 7, 13, '#ff7f9a').rect(o.x - 3, 6 + b, 6, 13, '#ffe05a').rect(o.x + 3, 6 + b, 8, 13, '#6fcdf4').rect(o.x - 6, 12 + b, 3, 1, '#ffd0dc').rect(o.x, 11 + b, 2, 1, '#ffffff'));      // the ice on top of its head
  p.rect(o.x - 11, 21 + b, 22, 4, '#dfe8f0').rect(o.x - 11, 21 + b, 22, 1, '#ffffff'); p.rect(o.x - 14, 25 + b, 28, 34, q[2]).rect(o.x - 14, 25 + b, 3, 34, q[3]).rect(o.x + 10, 25 + b, 4, 34, q[1]).rect(o.x - 14, 25 + b, 28, 2, q[4]).rect(o.x - 14, 57 + b, 28, 2, q[0]);
  const cy = 34 + b + [0, 4, 0, -4][(o.step + 4) % 4]; p.rect(o.x + 14, 33 + b, 5, 2, '#d8d0e0').rect(o.x + 18, Math.min(cy, 33 + b), 2, Math.abs(cy - 33 - b) + 3, '#a89cb8').ball(o.x + 20, cy, 2.4, 2.4, '#ff6a5a', .4);
  if (!o.back) { p.rect(X - 11, 28 + b, 22, 17, q[1]).rect(X - 10, 29 + b, 20, 15, '#fff4e0'); hw_eyes(p, o, X, 34 + b, 5, 3.4); p.rect(X - 1, 38 + b, 3, 1, '#ff7f9a').rect(X - 3, 40 + b, 3, 1, '#3a1a2c').rect(X + 1, 40 + b, 3, 1, '#3a1a2c'); penWhiskers(p, X, 39 + b, 7);
    p.rect(X - 8, 47 + b, 17, 9, '#ffffff').rect(X - 8, 55 + b, 17, 1, '#c8c0d4'); ['###', '#..', '#..', '#..', '###'].forEach((r, j) => [...r].forEach((k, i) => k === '#' && p.dot(X - 6 + i, 49 + b + j, '#d0486a'))); ['.#.', '#.#', '###', '#.#', '#.#'].forEach((r, j) => [...r].forEach((k, i) => k === '#' && p.dot(X - 1 + i, 49 + b + j, '#d0486a'))); ['###', '.#.', '.#.', '.#.', '.#.'].forEach((r, j) => [...r].forEach((k, i) => k === '#' && p.dot(X + 4 + i, 49 + b + j, '#d0486a'))); }     // its sign says CAT
  else for (let y = 32; y < 52; y += 4) p.rect(o.x - 7, y + b, 14, 2, q[0]);
  clipEars(p, o.x, 26 + b, 18, '#6a4a9a');
}, ['Brrr-owr. Meow!', 'Cat. See my sign?', 'Purr. Whirr. Crunch!'], 'hum', .7);

MORE_CAFES[9] = {
  name: 'Hawaiian lanai', blurb: 'A flowery porch by a waterfall', W: 592, start: 320,
  jars: [['hw_pine', 29, 46], ['coconut', 67, 46], ['hw_mango', 105, 46], ['hw_cane', 29, 86], ['hw_guava', 67, 86], ['hw_lilikoi', 202, 108], ['hw_hibiscus', 241, 108], ['hw_macnut', 280, 108], ['hw_taro', 319, 108]].map(([k, x, y]) => ({ k, x, y })),
  tables: [[84, 206], [186, 254], [294, 212], [410, 254], [510, 208]].map(([x, y]) => ({ x, y })), tableDrop: 8, leftSeats: [510],
  cauldron: 448, station: 156, counter: { x: 540, l: 488, r: 592 }, homes: { taker: { x: 500, y: 158 }, gather: { x: 44, y: 146 }, mixer: { x: 122, y: 138 }, server: { x: 412, y: 156 }, finisher: { x: 572, y: 140 } },
  blocks: [[410, 114, 78, 14], [488, 114, 104, 15], [0, 242, 34, 28], [556, 242, 36, 28]], door: { x: 384, y: 125, back: true }, lanterns: [[140, 6], [357, 6], [410, 6], [488, 4]], windowLight: [[248, 44, 110], [384, 76, 60]], plants: [[18, 246, 34, '#7ad87a'], [572, 244, 34, '#f0a0b0']],
  recipes: [
    { id: 'hw_sunshine', name: 'Pineapple Sunshine', items: ['hw_pine', 'coconut', 'hw_cane'], cup: 'hw_pinecup', top: 'hw_wedge', color: '#ffd23f', ice: 2, from: 0 },
    { id: 'hw_guavacloud', name: 'Guava Cloud', items: ['hw_guava', 'coconut', 'hw_mango'], cup: 'hw_coco', top: 'hw_orchid', color: '#ff93a4', from: 2 },
    { id: 'hw_mangobow', name: 'Mango Rainbow', items: ['hw_mango', 'hw_lilikoi', 'hw_cane'], cup: 'tall', top: 'hw_shaveice', color: '#ff9f2e', ice: 2, from: 5 },
    { id: 'hw_hibhello', name: 'Hibiscus Hello', items: ['hw_hibiscus', 'hw_hibiscus', 'hw_guava', 'hw_pine', 'hw_cane'], cup: 'hw_tulip', top: 'hw_orchid', color: '#f0385a', ice: 2, from: 9 },
    { id: 'hw_machug', name: 'Macadamia Hug', items: ['hw_macnut', 'hw_macnut', 'coconut', 'hw_cane', 'hw_mango'], cup: 'hw_coco', top: 'hw_malasada', color: '#e4b478', from: 13 },
    { id: 'hw_purplefall', name: 'Purple Waterfall', items: ['hw_taro', 'hw_taro', 'coconut', 'coconut', 'hw_macnut', 'hw_cane', 'hw_lilikoi'], cup: 'hw_tulip', top: 'hw_shaveice', color: '#a97ae0', from: 18 },
    { id: 'hw_valley', name: 'Rainbow Valley', items: ['hw_pine', 'coconut', 'hw_mango', 'hw_cane', 'hw_guava', 'hw_lilikoi', 'hw_hibiscus', 'hw_macnut', 'hw_taro'], cup: 'hw_pinecup', top: 'hw_malasada', color: '#ff7a4a', ice: 2, from: 23 },
  ],
  cups: ['hw_pinecup', 'hw_coco', 'hw_tulip', 'tall'], tops: ['hw_wedge', 'hw_orchid', 'hw_shaveice', 'hw_malasada'], guests: [cats(HW_CLOTHES, 5, ['Aloha! Purrr...', 'Mew! A rainbow!', 'So many flowers!', 'Hear the waterfall?', 'Mahalo, little chef!']), hw_lava, hw_icer],
  shop: ['hw_lilikoi', 'hw_hibiscus', 'hw_macnut', 'hw_taro'],   // ingredients to buy, cheapest first
  crew: {   // the lanai helper team
    taker: { animal: 'cat', fur: 'white', pattern: 'calico', wear: { k: 'dress', c: '#e0507a', d: '#ffe8a8' }, hat: 'hw_haku', hatColor: '#ff9ac4', bob: 1 },
    gather: { animal: 'cat', fur: 'orange', pattern: 'tabby', wear: { k: 'overalls', c: '#4f8a5a', d: '#ffe4b8' }, hat: 'hw_papale', hatColor: '#c88af0' },
    mixer: { animal: 'cat', fur: 'black', pattern: 'tuxedo', wear: { k: 'floral', c: '#ef8a2f', d: '#fff4e4' }, hat: 'hw_lei', hatColor: '#ff7fa8', eyes: '#9be86a' },
    server: { animal: 'cat', fur: '#d9a45e', pattern: 'spots', wear: { k: 'plaid', c: '#3f7f8a', d: '#ffe0a8' }, hat: 'hw_paniolo', hatColor: '#f2506a', eyes: '#8fe08a' },
    finisher: { animal: 'cat', fur: 'cream', pattern: 'points', wear: { k: 'floral', c: '#3f5fa8', d: '#ffd04a' }, hat: 'hw_uke', hatColor: '#ff7a5a', eyes: '#6fc4ff' },
  },
  paint: () => ({ room: hw_paintRoom(), table: hw_paintTable(), cauldron: hw_paintCauldron(), front: hw_paintFront(), ...hw_paintValley() }), view: hw_drawValley, bar: hw_bar, brew: '#ffd05a',
  // a tiny green gecko wanders on the warm stones
  live(g, p, t) { const x = 432 + Math.round(Math.sin(t * .23) * 6), y = 17 + Math.round(Math.sin(t * .31) * 2), w = Math.round(Math.sin(t * 3)); p.rect(x, y, 3, 7, '#6fd85a').rect(x, y - 3, 3, 3, '#8ff06a').dot(x, y - 2, '#2a1a30').dot(x + 2, y - 2, '#2a1a30').rect(x - 2, y + 1, 2, 1, '#6fd85a').rect(x + 3, y + 1, 2, 1, '#6fd85a').rect(x - 2, y + 5, 2, 1, '#6fd85a').rect(x + 3, y + 5, 2, 1, '#6fd85a').rect(x + 1, y + 7, 1, 3, '#4fae48').rect(x + 1 + w, y + 10, 1, 3, '#4fae48').rect(x + 1, y + 2, 1, 2, '#ff7a5a'); },
  drawCandle(p, x, y, t) { petals(p, x, y, 5, 2.6, 1.7, '#fff4f0', Math.sin(t * 3 + x) > 0 ? '#fff0a0' : '#ffc83a'); },     // a glowing flower floating in half a coconut
  drawLamp(p, x, y, s) { p.rect(x, 4, 1, y + 1, '#4a2838'); p.ball(x + s, y + 11, 6, 7, '#e8b860', .8); for (let i = -4; i < 5; i += 3) p.rect(x + s - 5, y + 11 + i, 11, 1, '#b87c3c'); p.rect(x + s - 2, y + 5, 1, 13, '#c98f48').rect(x + s + 2, y + 5, 1, 13, '#c98f48').rect(x + s - 3, y + 3, 7, 2, '#7a4434').rect(x + s - 3, y + 17, 7, 2, '#7a4434'); },
  // petals float by, and two orange butterflies
  air(g, p, t) { for (let i = 0; i < 12; i++) { const x = (i * 71 + t * (7 + i % 3 * 3)) % 620 - 14, y = 24 + (i * 47 + t * (5 + i % 4)) % 230; p.rect(x + Math.sin(t + i) * 5, y, 3, 2, ['#ff9ac0', '#fff4f0', '#ffd86a'][i % 3]).dot(x + Math.sin(t + i) * 5 + (Math.sin(t * 2 + i) > 0 ? 3 : -1), y, '#ffffff'); } for (const i of [0, 1]) { const x = 296 + Math.sin(t * .29 + i * 3) * 230, y = 150 + Math.sin(t * .6 + i * 2) * 22, w = 1 + Math.abs(Math.round(Math.sin(t * 9 + i) * 3)); p.rect(x - w, y - 3, w, 3, '#ff9a3a').rect(x + 1, y - 3, w, 3, '#ff9a3a').dot(x - w, y - 3, '#3a2538').dot(x + w, y - 3, '#3a2538').rect(x - w + 1, y, w - 1, 2, '#ffc05a').rect(x + 1, y, w - 1, 2, '#ffc05a').rect(x, y - 3, 1, 5, '#3a2538'); } },
  ambient: '#d6d4d0', warm: .5, sky: '#fff0c0', floor: '#d9b078', lampLight: '#ffc060', lampGlow: .2, fly: null,
  rush: { come: 'Rush hour! It is Lei Day.', go: 'The flower boats sail home. Great work!', fx: 'bell' },
  // gentle rolling guitar, a waterfall that never stops, and little birds
  sound: { chords: [[43, 50, 55, 59, 62], [48, 55, 60, 64, 67], [43, 50, 55, 59, 62], [50, 54, 57, 62, 66], [48, 55, 60, 64, 67], [43, 50, 55, 59, 62]], scale: [62, 64, 67, 69, 71, 74, 76, 79], step: .27, every: 10, arp: true, lead: ['triangle', 1.3, .045], busy: [.3, .1], wind: .03,
    nature(S, A, t, b) { if (b % 10 === 0) wave(S, A, t, 900, 1500, 5.4, .05); if (b % 20 === 6 && Math.random() < .8) { const f = 2300 + Math.random() * 700; for (let i = 0; i < 3 + b % 3; i++) S.tone('nature', f + i * 130, t + i * .13, .09, .011, 'sine', f * 1.25); } if (b % 30 === 17 && Math.random() < .6) for (const d of [0, .22]) S.tone('nature', 1250, t + d, .18, .009, 'triangle', 1700); } },
};
