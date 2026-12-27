'use strict';
/* Cat Potion Café: all of the artwork.
   There are no picture files. Every pixel is painted by the code below. */

/* ───────── Colors ───────── */
const TAU = Math.PI * 2;
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mixes = {};
function mix(a, b, t) {                    // blend two colors
  const k = a + b + t; if (mixes[k]) return mixes[k];
  const p = rgb(a), q = rgb(b);
  return mixes[k] = '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
// A ramp is one color in 5 steps: purple shadows up to golden highlights
const ramps = {};
const ramp = c => ramps[c] = ramps[c] || [mix(c, '#1c1236', .62), mix(c, '#2a1a4a', .34), c, mix(c, '#fff0c0', .28), mix(c, '#fffbe6', .6)];
// Random numbers that come out the same every time, so the café never changes shape
function seeded(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; }; }

/* ───────── The pixel paintbrush ───────── */
class Px {
  constructor(w, h) {
    if (typeof w === 'number') { this.c = document.createElement('canvas'); this.c.width = w; this.c.height = h; this.g = this.c.getContext('2d', { willReadFrequently: true }); }
    else { this.g = w; this.c = w.canvas; }
  }
  rect(x, y, w, h, c) { this.g.fillStyle = c; this.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return this; }
  dot(x, y, c) { return this.rect(x, y, 1, 1, c); }
  // A round, shaded shape with light coming from the top left
  ball(cx, cy, rx, ry, color, lift = 0) {
    const r = Array.isArray(color) ? color : ramp(color);
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const nx = (x + .5 - cx) / rx, ny = (y + .5 - cy) / ry, d = nx * nx + ny * ny;
      if (d > 1) continue;
      const l = 2.1 + lift - nx * .8 - ny * 1.25 - (d > .8 ? .35 : 0) + ((x + y) & 1 ? .16 : -.16);
      this.dot(x, y, r[Math.max(0, Math.min(4, Math.round(l)))]);
    }
    return this;
  }
  flat(cx, cy, rx, ry, c) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
      const k = 1 - ((y + .5 - cy) / ry) ** 2; if (k <= 0) continue;
      const w = Math.sqrt(k) * rx; this.rect(Math.round(cx - w), y, Math.round(cx + w) - Math.round(cx - w), 1, c);
    }
    return this;
  }
  poly(pts, c) {
    const ys = pts.map(p => p[1]);
    this.g.fillStyle = c;
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const xs = [];
      pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], Y = y + .5; if ((a[1] <= Y) !== (b[1] <= Y)) xs.push(a[0] + (Y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); });
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) this.g.fillRect(Math.round(xs[i]), y, Math.max(1, Math.round(xs[i + 1]) - Math.round(xs[i])), 1);
    }
    return this;
  }
  atop(fn) { this.g.globalCompositeOperation = 'source-atop'; fn(this); this.g.globalCompositeOperation = 'source-over'; return this; }
  // Adds a soft dark outline made from each edge's own color
  outline(amount = .72) {
    const { width: w, height: h } = this.c, im = this.g.getImageData(0, 0, w, h), s = im.data, o = new Uint8ClampedArray(s);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4; if (s[i + 3] > 40) continue;
      for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const j = (Y * w + X) * 4; if (s[j + 3] < 200) continue;
        o[i] = s[j] * (1 - amount) + 24 * amount; o[i + 1] = s[j + 1] * (1 - amount) + 14 * amount; o[i + 2] = s[j + 2] * (1 - amount) + 44 * amount; o[i + 3] = 255; break;
      }
    }
    im.data.set(o); this.g.putImageData(im, 0, 0); return this;
  }
}

/* ───────── Small pictures: ingredients, toppings, buttons ───────── */
const leafShape = (p, x, y, dx, dy, c) => { const r = ramp(c); for (let i = 0; i <= 8; i++) { const w = Math.sin(i / 8 * Math.PI) * 2.6; p.flat(x + dx * i, y + dy * i, w + .6, w + .6, r[i % 3 ? 2 : 3]); } for (let i = 1; i < 8; i++) p.dot(x + dx * i, y + dy * i, r[1]); };
const petals = (p, x, y, n, d, r, c, mid) => { for (let i = 0; i < n; i++) { const a = i / n * TAU - Math.PI / 2; p.ball(x + Math.cos(a) * d, y + Math.sin(a) * d, r, r, c, .3); } p.ball(x, y, r * .8, r * .8, mid, .5); };
const drop = (p, x, y, c) => { p.poly([[x, y - 9], [x + 4.5, y], [x - 4.5, y]], ramp(c)[3]); p.ball(x, y + 1, 5.5, 5.5, c, .3); p.rect(x - 3, y - 1, 1, 3, '#ffffff').dot(x - 2, y - 2, '#ffffff'); };
const shroom = (p, x, y, s, cap, stem = '#f3e2c4') => {
  p.ball(x, y - s * .35, s * .28, s * .42, stem, .2); p.ball(x, y - s * .8, s * .7, s * .46, cap, .2);
  p.atop(() => { p.rect(x - s * .8, y - s * .55, s * 1.6, s * .1 + 1, ramp(cap)[0]); });
  [[-.35, .85], [.1, 1.05], [.38, .75]].forEach(([a, b]) => p.flat(x + a * s, y - b * s, Math.max(1, s * .11), Math.max(1, s * .09), '#fff8e6'));
};
const ICONS = {
  berry(p) { leafShape(p, 10, 6, .7, -.35, '#5fae4e'); p.ball(6.5, 9, 4, 4, '#5b6ee8', .2); p.ball(13, 9.5, 4, 4, '#6c5be0', .2); p.ball(9.8, 14, 4.2, 4, '#4f62d8', .3); },
  glow(p) { shroom(p, 7.5, 18, 9, '#3fd8c2'); shroom(p, 14.5, 18, 6, '#58e8a8'); },
  honey(p) { p.ball(10, 12, 6.5, 6, '#f2a93b', .2); p.rect(5, 4, 10, 3, '#fbe3a8').rect(4, 5, 12, 2, '#e8c987'); p.rect(7, 10, 6, 5, '#fff0c4').rect(8, 11, 4, 1, '#c97b28').rect(8, 13, 3, 1, '#c97b28'); },
  mint(p) { leafShape(p, 10, 17, -.8, -1.05, '#4fb56a'); leafShape(p, 10, 17, .8, -1.05, '#6fcf7c'); leafShape(p, 10, 14, 0, -1.4, '#5cc474'); },
  star(p) { petals(p, 10, 10, 5, 5, 3.3, '#ffd45e', '#ff8fb8'); },
  dew(p) { drop(p, 10, 12, '#6cc8f5'); },
  acorn(p) { p.ball(10, 12.5, 5, 6, '#c98a4a', .3); p.rect(9, 18, 2, 1, '#8a5a34'); p.ball(10, 7.5, 6.5, 3.8, '#8a5a3c', .2); for (let i = 0; i < 5; i++) p.dot(5 + i * 2.4, 7 + i % 2 * 2, '#5f3b30'); p.rect(9, 2, 2, 3, '#6b4438'); },
  cherry(p) { for (let i = 0; i < 9; i++) p.dot(11 - i * .6, 3 + i, '#5b8a48').dot(11 + i * .45, 3 + i, '#5b8a48'); p.ball(5.5, 14, 4, 4, '#e2405a', .3); p.ball(14.5, 14.5, 4, 4, '#d0344f', .3); p.rect(4, 12, 1, 1, '#ffd0d8').rect(13, 12, 1, 1, '#ffd0d8'); leafShape(p, 11, 3, .8, .1, '#6fbf5c'); },
  feather(p) { for (let i = 0; i < 15; i++) { const w = Math.sin((i + 1) / 16 * Math.PI) * 4.2 + .8; p.flat(4.5 + i * .75, 17 - i, w * .8, 1.4, i > 10 ? '#7f8fd8' : i % 4 === 3 ? '#a9b4e8' : '#dfe4fb'); } for (let i = 0; i < 17; i++) p.dot(3 + i * .75, 19 - i, '#6a72b0'); },
  cream(p) { p.ball(10, 14, 7.5, 4, '#fff3e6', .5); p.ball(10, 10, 5.4, 3.4, '#fff3e6', .5); p.ball(10, 6.5, 3, 2.6, '#fff8ee', .5); p.dot(10, 3, '#fff8ee'); },
  flower(p) { petals(p, 10, 10, 6, 5, 3, '#ff8fc0', '#ffe07a'); },
  shroomlet(p) { shroom(p, 10, 18, 11, '#e8504f'); },
  stardust(p) { [[10, 9, 5], [4, 14, 3], [16, 15, 3], [15, 4, 2], [4, 5, 2]].forEach(([x, y, s]) => { p.poly([[x, y - s - 1], [x + 1.6, y - 1], [x + s + 1, y + .5], [x + 1.6, y + 2], [x, y + s + 2], [x - 1.6, y + 2], [x - s - 1, y + .5], [x - 1.6, y - 1]], '#ffd84f'); p.rect(x - 1, y - 1, 2, 3, '#fff6c8'); }); },
  coin(p) { p.ball(10, 10, 7, 7, '#f5bd3d', .2); p.flat(10, 10, 4.5, 4.5, '#ffdc78'); p.rect(9, 7, 2, 6, '#d99527'); },
  heart(p) { p.ball(6.7, 8, 4, 4, '#ff6f96', .3); p.ball(13.3, 8, 4, 4, '#ff6f96', .3); p.poly([[3, 9], [17, 9], [10, 17]], '#f0577f'); },
  book(p) { p.rect(3, 3, 14, 15, '#7a3f5c').rect(5, 4, 11, 12, '#a4557a').rect(5, 16, 12, 2, '#fff0d0').rect(8, 7, 5, 5, '#ffd97a').rect(9, 8, 3, 3, '#fff3c4'); },
  music(p) { p.ball(5.5, 15, 3, 2.5, '#c99bff', .3); p.ball(14.5, 13, 3, 2.5, '#c99bff', .3); p.rect(7, 5, 2, 10, '#c99bff').rect(16, 3, 2, 10, '#c99bff').rect(7, 3, 11, 3, '#dcbcff'); },
  nature(p) { leafShape(p, 4, 16, 1.4, -1.35, '#6fcf7c'); },
  sound(p) { p.rect(3, 8, 4, 5, '#8fd8ff').poly([[7, 8], [12, 3], [12, 18], [7, 13]], '#8fd8ff'); p.rect(14, 8, 1, 5, '#d6f1ff').rect(16, 6, 1, 9, '#d6f1ff'); },
  shop(p) { p.rect(6, 3, 9, 2, '#e8b078').rect(5, 4, 2, 5, '#e8b078').rect(14, 4, 2, 5, '#e8b078'); p.rect(3, 8, 15, 10, '#d9607f').rect(3, 8, 15, 2, '#f08aa4').rect(3, 16, 15, 2, '#a8405f'); p.ball(10.5, 13, 3.4, 3.4, '#ffd05a', .5); },
  lock(p) { p.rect(5, 3, 11, 2, '#c9d2e6').rect(4, 4, 3, 7, '#c9d2e6').rect(14, 4, 3, 7, '#a9b4cc'); p.rect(2, 9, 17, 10, '#ffcf5e').rect(2, 9, 17, 2, '#ffe9a0').rect(2, 17, 17, 2, '#d99a34').rect(9, 12, 3, 4, '#6b4438'); },
  map(p) { p.poly([[2, 5], [7, 3], [7, 16], [2, 18]], '#fbe6b4'); p.poly([[7, 3], [13, 5], [13, 18], [7, 16]], '#e8c98a'); p.poly([[13, 5], [18, 3], [18, 16], [13, 18]], '#fbe6b4'); p.ball(5, 8, 2, 2, '#6fbf5c'); p.rect(8, 11, 2, 1, '#b5705a').rect(11, 12, 2, 1, '#b5705a').rect(14, 10, 1, 1, '#b5705a'); p.ball(15.5, 7.5, 2, 2, '#4fb0d8', .3); },
  home(p) { p.rect(5, 10, 11, 8, '#d9a26a').poly([[10.5, 2], [19, 11], [2, 11]], '#c45a5a'); p.rect(9, 13, 3, 5, '#6b3f3a'); },
  oops(p) { shroom(p, 10, 18, 11, '#8c7b9c', '#c9bcc8'); },
};
const iconCache = {};
function icon(name) {
  if (!iconCache[name]) { const p = new Px(22, 22); p.g.translate(1, 1); ICONS[name](p); p.g.setTransform(1, 0, 0, 1, 0, 0); p.outline(); iconCache[name] = p.c; }
  return iconCache[name];
}

/* ───────── Glass cups, at any size ───────── */
// How wide each cup is from its bottom (0) to its top (1)
const CUP_SHAPE = {
  mug: t => .37 - Math.max(0, .1 - t) ** 2 * 7,
  teacup: t => .17 + .33 * Math.sqrt(t),
  shell: t => .1 + .38 * Math.sin(Math.min(1, t * 1.05) * Math.PI / 2),
  tall: t => .21 + .06 * t,
  bottle: t => t > .94 ? .19 : Math.max(t > .55 ? .13 : 0, Math.sqrt(Math.max(.02, .137 - (t - .35) ** 2))),
};
Object.assign(CUP_SHAPE, {
  bowl: t => .24 + .24 * Math.sqrt(t),
  chai: t => t < .5 ? .2 + (.5 - t) * .1 : .2 + (t - .5) * .16,
  yunomi: t => .27 + .03 * Math.sin(t * 3),
  flask: t => t > .72 ? .13 : Math.sqrt(Math.max(.03, .18 - (t - .36) ** 2)),
  zerog: t => .1 + .36 * Math.sin(Math.min(1, .15 + t * .85) * 2.1) ** 1.4,
});
const CUP_LINE = { mug: .74, teacup: .7, bottle: .56, shell: .72, tall: .78, bowl: .72, chai: .78, yunomi: .74, flask: .56, zerog: .66 };
const CUP_TINT = { shell: ['#ffdcd6', '#ffc4bf', '#93b4d8'], bowl: ['#e8c08a', '#a8704a', '#8a5238'], yunomi: ['#dfe8e0', '#8fa8b8', '#5f7f9a'], flask: ['#c8f8ff', '#8fd8e8', '#5fa8c8'], zerog: ['#ffffff', '#c8d8f0', '#8fa8d0'] };
function drawTop(p, k, x, y, s) { p.g.drawImage(icon(k), Math.round(x - s / 2), Math.round(y - s * .8), Math.round(s), Math.round(s)); }
function drawCup(g, kind, cx, by, H, fill, color, tops = [], time = 0, glassy = .22) {
  const p = new Px(g), f = CUP_SHAPE[kind], r = ramp(color || '#7fd8a0'), tint = CUP_TINT[kind], glass = tint ? tint[0] : '#dff4ff';
  if (kind === 'bowl') { p.flat(cx, by, H * .26, Math.max(1.5, H * .06), '#7a4a34'); }
  if (kind === 'flask' || kind === 'zerog') p.flat(cx, by, H * .24, Math.max(1.5, H * .05), tint[2]);
  if (kind === 'shell') p.flat(cx, by, H * .24, Math.max(1.5, H * .06), '#f3a9a4');
  if (kind === 'tall') for (let i = 0; i < H * .75; i++) p.rect(cx + H * .02 + i * .22, by - H * .5 - i, Math.max(1, H * .05), 1, Math.floor(i / Math.max(2, H * .07)) % 2 ? '#ff7a86' : '#fff4ea');
  if (kind === 'teacup') { p.flat(cx, by, H * .52, Math.max(1.5, H * .07), '#b9d3ee'); p.flat(cx, by - 1, H * .42, Math.max(1, H * .04), '#e9f6ff'); }
  if (kind === 'mug' || kind === 'teacup') { // the handle is a ring on the right
    const hx = cx + H * (kind === 'mug' ? .42 : .47), hy = by - H * .55, R = H * .2, th = Math.max(1.2, H * .055);
    for (let y = -R - 1; y <= R + 1; y++) for (let x = -R; x <= R + 1; x++) if (Math.abs(Math.hypot(x, y) - R) < th) p.dot(hx + x, hy + y, x + y < 0 ? glass : '#9dbfe0');
  }
  const top = Math.round(H * Math.min(1, fill));
  for (let y = 0; y < H; y++) {
    const hw = Math.max(1, Math.round(f(y / H) * H)), Y = by - y - 1;
    if (y < top) {
      for (let x = -hw; x < hw; x++) {     // bright on the left and top, darker at the bottom right
        const l = 1.1 + y / top * 1.9 - (x / hw + .35) ** 2 * .75 + ((Math.round(cx) + x + Y) & 1 ? .22 : -.22); p.dot(cx + x, Y, r[Math.max(0, Math.min(3, Math.round(l)))]);
      }
      if (y >= top - Math.max(1, H * .035)) p.rect(cx - hw, Y, hw * 2, 1, r[4]);
    } else { g.globalAlpha = glassy; p.rect(cx - hw, Y, hw * 2, 1, tint ? tint[1] : glassy > .5 ? '#b5d6ea' : '#cfeaff'); g.globalAlpha = 1; }
    const e = Math.max(1, Math.round(H * .025)); p.rect(cx - hw, Y, e, 1, glass); p.rect(cx + hw - e, Y, e, 1, tint ? tint[2] : '#93b4d8');
    if (kind === 'bowl' && (y < H * .16 || y > H * .9)) p.rect(cx - hw, Y, hw * 2, 1, y > H * .9 ? '#d8dce8' : '#c98a58');
    if (kind === 'yunomi' && y < H * .2) p.rect(cx - hw, Y, hw * 2, 1, y < H * .16 ? '#4f6f9a' : '#e8f0ea');
    if (kind === 'shell') { g.globalAlpha = .5; for (const u of [-.62, -.22, .2, .6]) p.rect(cx + hw * u, Y, Math.max(1, H * .025), 1, '#fff2ec'); g.globalAlpha = 1; }
    if (y > H * .15 && y < H * .8 && hw > 4) { g.globalAlpha = .55; p.rect(cx - hw * .72, Y, Math.max(1, H * .04), 1, '#ffffff'); g.globalAlpha = 1; }
  }
  if (H > 40 && kind !== 'bottle') p.flat(cx, by - H, f(1) * H, 3, '#dff4ff66');
  if (H > 40) for (let i = 0; i < 7; i++) {   // little bubbles and sparkles in big cups
    const y = (i * 37 + time * 14) % Math.max(1, top - 4), hw = f(y / H) * H * .7; if (top > 8) p.rect(cx + Math.sin(i * 9) * hw, by - 3 - y, 2, 2, r[4]);
  }
  const hwTop = f(Math.min(1, fill)) * H;
  tops.forEach(t => drawTop(p, t.k, cx + t.u * hwTop * .7, by - top + H * .05, Math.max(12, H * .36)));
}
const cupCache = {};
function cupIcon(kind, color, topping, full = true) {
  const k = [kind, color, topping, full].join();
  if (!cupCache[k]) { const p = new Px(32, 32); drawCup(p.g, kind, 15, 30, 24, full ? CUP_LINE[kind] + .06 : 0, color, topping ? [{ k: topping, u: 0 }] : [], 0, 1); cupCache[k] = p.outline(.8).c; }
  return cupCache[k];
}

/* ───────── Animals ───────── */
const FURS = { orange: '#f0a050', cream: '#f5dfb8', grey: '#8f97b5', black: '#4b4561', white: '#f4f0f6', brown: '#a0694a', silver: '#c3cbe0', rose: '#e8a0ac', blue: '#7f9bd8', mint: '#8fcbb0' };
const HATS = ['none', 'witch', 'mushroom', 'flowers', 'bow', 'leaf'];
const charCache = {};
/* look: { animal, fur, pattern, apron, hat }   dir: front, back, right or left
   mood: '', 'blink' or 'happy'   frame: 0 to 3 for walking */
function drawChar(look, dir = 'front', frame = 0, mood = '') {
  const key = [look.animal, look.fur, look.pattern, look.apron, look.hat, look.scarf, dir, frame, mood, look.fluff, look.fold, look.bob, look.eyes, look.hatColor, look.wear ? Object.values(look.wear).join('/') : ''].join();
  if (charCache[key]) return charCache[key];
  if (dir === 'left') {
    const src = drawChar(look, 'right', frame, mood), p = new Px(56, 68); p.g.translate(56, 0); p.g.scale(-1, 1); p.g.drawImage(src, 0, 0);
    return charCache[key] = p.c;
  }
  const p = new Px(56, 68), a = look.animal, fur = FURS[look.fur] || look.fur, f = ramp(fur), back = dir === 'back', fx = dir === 'right' ? 4 : 0;
  const pale = mix(fur, '#fff8ec', .72), dark = mix(fur, '#2a1a3e', .5), cx = 28, step = [0, 1, 0, -1][frame], bob = frame % 2 ? -1 : 0;
  const hy = 34 + bob, by = 52 + bob;
  const tail = () => {
    const s = dir === 'right' ? -1 : 1, tx = cx + s * (back ? 3 : 9);
    if (a === 'cat' && look.bob) p.ball(tx + s * 1, by + 2, 3.4, 3.2, fur, .3);
    else if (a === 'cat' && look.fluff) for (let i = 0; i < 12; i++) { const w = 2.4 + Math.sin(i / 11 * Math.PI) * 2.8; p.ball(tx + s * (Math.sin(i / 4) * 5 + 1), by + 3 - i * 1.3, w, 2.6, look.pattern === 'points' ? dark : look.pattern === 'tabby' && i % 4 > 2 ? dark : fur, .2); }
    else if (a === 'cat') for (let i = 0; i < 13; i++) p.ball(tx + s * (Math.sin(i / 4) * 4 + i * .15), by + 3 - i * 1.25, 2, 2, look.pattern === 'tabby' && i % 4 > 2 ? dark : i > 10 && look.pattern === 'points' ? dark : fur);
    if (a === 'wolf' || a === 'fox') { p.ball(tx + s * 3, by + 1, 5, 4.5, fur); p.ball(tx + s * 7, by - 4, 4.6, 6, fur); p.ball(tx + s * 8, by - 9, 3, 3.6, a === 'fox' ? '#fff3e4' : dark); }
    if (a === 'bunny' || a === 'deer') p.ball(cx + s * (back ? 0 : 9), by + 3, 3.6, 3.4, '#fff6ee', .4);
    if (a === 'bear') p.ball(cx + s * (back ? 0 : 9), by + 2, 3, 3, fur);
    if (a === 'otter') for (let i = 0; i < 9; i++) p.ball(cx + s * (8 + i), by + 5 - i * .4, 3.2 - i * .2, 2.8 - i * .2, fur);
    if (a === 'turtle') { p.ball(cx, by - 1, 14, 12, '#a5764c'); p.ball(cx - 5, by - 6, 3, 2.4, '#c99a62'); p.ball(cx + 6, by - 5, 3, 2.4, '#c99a62'); p.ball(cx, by + 1, 3.4, 2.8, '#c99a62'); }
  };
  const ears = () => {
    for (const s of [-1, 1]) {
      const x = cx + s * 8 + fx * .3, inner = back ? f[1] : '#f7a8b4';
      if (a === 'cat' && look.fold) { p.ball(x, hy - 8, 5, 3.6, fur, .2); p.poly([[x - 4, hy - 10], [x + 4, hy - 10], [x + s * 4, hy - 4]], f[1]); }
      else if (a === 'cat') { p.poly([[x - 5, hy - 5], [x + s * 3, hy - 17], [x + 5, hy - 4]], look.pattern === 'points' ? dark : f[2]); p.poly([[x - 2, hy - 6], [x + s * 2, hy - 13], [x + 3, hy - 6]], inner); }
      if (a === 'wolf') { p.poly([[x - 5, hy - 5], [x + s * 2, hy - 20], [x + 5, hy - 4]], f[1]); p.poly([[x - 2, hy - 6], [x + s, hy - 15], [x + 3, hy - 6]], back ? f[1] : pale); }
      if (a === 'fox') { p.poly([[x - 6, hy - 4], [x + s * 3, hy - 20], [x + 6, hy - 3]], f[2]); p.poly([[x + s * 1 - 2, hy - 14], [x + s * 3, hy - 20], [x + s * 3 + 1, hy - 13]], '#4a3040'); p.poly([[x - 2, hy - 6], [x + s, hy - 13], [x + 3, hy - 6]], back ? f[1] : '#fff3e4'); }
      if (a === 'bunny') { const X = cx + s * 5.5; p.ball(X + s, hy - 17, 3.6, 10, fur); if (!back) p.flat(X + s, hy - 16, 1.7, 7.5, '#f7a8b4'); }
      if (a === 'otter') { p.ball(x + s * 3, hy - 7, 3, 3, fur); if (!back) p.flat(x + s * 3, hy - 6.5, 1.4, 1.4, pale); }
      if (a === 'bear') { p.ball(x + s * 1.5, hy - 9, 4.6, 4.6, fur); if (!back) p.flat(x + s * 1.5, hy - 8.5, 2.4, 2.4, pale); }
      if (a === 'deer') { p.ball(x + s * 6, hy - 6, 5, 2.8, fur); if (!back) p.flat(x + s * 6, hy - 6, 2.8, 1.3, '#f7c0b4');
        const w = '#d8b088'; p.rect(x - s * 2, hy - 18, 2, 10, w).rect(x + (s > 0 ? 0 : -3), hy - 15, 5, 2, w).rect(x + s * 3, hy - 19, 2, 5, w); }
    }
  };
  if (!back) tail();
  // feet, body and arms
  p.ball(cx - 4.5 + (fx ? step * 2 : 0), 61 - Math.max(0, step) * 2, 4, 2.7, look.pattern === 'tuxedo' ? pale : a === 'fox' ? '#5a3a48' : a === 'penguin' ? '#f79a3c' : fur);
  p.ball(cx + 4.5 - (fx ? step * 2 : 0), 61 - Math.max(0, -step) * 2, 4, 2.7, look.pattern === 'tuxedo' ? pale : a === 'fox' ? '#5a3a48' : a === 'penguin' ? '#f79a3c' : fur);
  p.ball(cx, by, 9, 9.5, fur);
  if (!back) p.flat(cx + fx * .6, by + 1, 5.5, 7, pale);
  if (look.apron) {
    const q = ramp(look.apron);
    if (back) { p.rect(cx - 8, by - 1, 16, 2, q[2]).rect(cx - 4, by, 3, 4, q[3]).rect(cx + 1, by, 3, 4, q[3]).rect(cx - 1, by - 1, 2, 3, q[1]); }
    else {
      const X = cx + fx * .5; p.poly([[X - 5, by - 6], [X + 5, by - 6], [X + 8, by + 7], [X - 8, by + 7]], q[2]); p.rect(X - 8, by + 6, 16, 2, q[4]).rect(X - 7, by - 1, 14, 1, q[1]);
      p.rect(X - 4, by + 1, 8, 4, q[3]).rect(X - 4, by + 1, 8, 1, q[1]); p.dot(X - 1, by + 3, '#fff').dot(X + 1, by + 3, '#fff').dot(X, by + 4, '#fff');
    }
  }
  if (look.wear) dress(p, look.wear, cx, by, fx, back);
  const sleeve = look.wear && !SLEEVELESS.includes(look.wear.k) ? look.wear.sleeve || look.wear.c : fur;
  for (const [x, y] of [[cx - 9, by - 1 + step], [cx + 9, by - 1 - step]]) {
    if (look.wear && ['kimono', 'haori'].includes(look.wear.k)) { p.poly([[x - 3, y - 5], [x + 3, y - 5], [x + 4, y + 8], [x - 4, y + 8]], ramp(sleeve)[2]); p.rect(x - 4, y + 7, 8, 1, ramp(sleeve)[1]).rect(x - 3, y - 4, 1, 11, ramp(sleeve)[3]); if (look.wear.d) p.dot(x, y + 2, look.wear.d).dot(x + 1, y + 5, look.wear.d).dot(x - 2, y + 5, look.wear.d); p.ball(x, y + 4, 2.4, 2.2, fur); }
    else { p.ball(x, y, 2.8, 5, sleeve); if (sleeve !== fur) p.ball(x, y + 4, 2.4, 2.2, look.pattern === 'tuxedo' || look.pattern === 'bicolor' ? '#f8f2ee' : fur); }
  }
  if (look.scarf) { p.ball(cx, by - 8, 8.5, 3, look.scarf, .2); if (!back) p.rect(cx + 3, by - 6, 4, 8, ramp(look.scarf)[2]).rect(cx + 3, by + 1, 4, 1, ramp(look.scarf)[4]); }
  if (!back) ears();
  // head
  if (a === 'wolf' || a === 'fox') for (const s of [-1, 1]) p.poly([[cx + s * 9, hy + 1], [cx + s * 17, hy + 5], [cx + s * 9, hy + 9]], a === 'fox' ? '#fff3e4' : f[3]);
  if (look.fluff) for (const s of [-1, 1]) { p.poly([[cx + s * 9, hy - 1], [cx + s * 17, hy + 5], [cx + s * 13, hy + 6], [cx + s * 15, hy + 11], [cx + s * 5, hy + 11]], f[3]); }
  p.ball(cx, hy, 14, 11.5, fur);
  p.atop(() => {
    if (look.pattern === 'tabby') { [-4, 0, 4].forEach(x => p.rect(cx + x - 1 + fx * .5, hy - 12, 2, x ? 5 : 7, dark)); p.rect(cx - 14, hy - 1, 4, 1, dark).rect(cx - 14, hy + 2, 3, 1, dark).rect(cx + 10, hy - 1, 4, 1, dark).rect(cx + 11, hy + 2, 3, 1, dark); }
    if (look.pattern === 'calico') { p.ball(cx - 8, hy - 7, 8, 6, '#e8924a'); p.ball(cx + 10, hy - 5, 6, 6, '#54495e'); if (back) p.ball(cx + 2, by, 6, 5, '#e8924a'); }
    if (look.pattern === 'spots') { [[-9, -7], [-3, -9], [4, -9], [10, -6], [-12, 0], [12, 0], [-10, 6], [11, 6]].forEach(([x, y]) => p.flat(cx + x, hy + y, 1.8, 1.4, dark)); }
    if (look.pattern === 'tortie') { const R = seeded(9); for (let i = 0; i < 15; i++) p.flat(cx - 13 + R() * 26, hy - 11 + R() * 20, 1.5 + R() * 2.5, 1.2 + R() * 2, i % 3 ? '#d8803e' : '#f0c088'); }
    if (look.pattern === 'bicolor' && !back) p.poly([[cx + fx, hy - 8], [cx + fx + 10, hy + 12], [cx + fx - 10, hy + 12]], '#fdf6ee');
    if (look.pattern === 'points' && !back) p.flat(cx + fx, hy + 3, 7, 6, dark);
    if (look.pattern === 'tuxedo' && !back) { p.poly([[cx + fx, hy - 6], [cx + fx + 7, hy + 12], [cx + fx - 7, hy + 12]], '#f8f2ee'); }
    if (a === 'fox' && !back) for (const s of [-1, 1]) p.flat(cx + s * 9 + fx, hy + 7, 8, 5, '#fff3e4');
    if (a === 'wolf' && !back) { for (const s of [-1, 1]) p.flat(cx + s * 7 + fx, hy + 7, 7, 5, pale); p.poly([[cx + fx - 2, hy - 12], [cx + fx + 2, hy - 12], [cx + fx, hy - 2]], dark); }
    if (a === 'otter' && !back) p.flat(cx + fx, hy + 7, 12, 6.5, pale);
    if (a === 'seal') [[-9, -6], [-4, -9], [6, -8], [10, -4], [-11, 1], [1, -7]].forEach(([x, y]) => p.flat(cx + x, hy + y, 1.6, 1.2, dark));
    if (a === 'penguin' && !back) { for (const s of [-1, 1]) p.flat(cx + fx + s * 5.5, hy, 6.5, 7, '#fff8ee'); p.flat(cx + fx, hy + 6, 10, 5.5, '#fff8ee'); }
    if (a === 'turtle') [[-8, -7], [0, -9], [8, -7]].forEach(([x, y]) => p.flat(cx + x, hy + y, 2.6, 1.8, f[3]));
    if (a === 'deer') [[-7, -7], [-2, -9], [5, -8], [9, -5]].forEach(([x, y]) => p.rect(cx + x, hy + y, 2, 2, '#fff3e0'));
  });
  if (back) { ears(); tail(); }
  else {
    const X = cx + fx;
    if (a === 'penguin') { p.poly([[X - 4, hy + 2], [X + 4, hy + 2], [X, hy + 7]], '#f79a3c'); p.rect(X - 4, hy + 2, 8, 1, '#ffc46a'); }
    else if (a === 'turtle') p.rect(X - 4, hy + 5, 1, 1, '#2f5a48').rect(X - 3, hy + 6, 6, 1, '#2f5a48').rect(X + 3, hy + 5, 1, 1, '#2f5a48').dot(X - 1, hy + 2, '#2f5a48').dot(X + 1, hy + 2, '#2f5a48');
    else {
    p.ball(X, hy + 5, a === 'bear' || a === 'wolf' ? 6 : 5, 3.8, look.pattern === 'points' ? mix(dark, '#ffffff', .15) : pale, 1.1);
    const nose = a === 'wolf' || a === 'bear' || a === 'fox' || a === 'deer' || a === 'otter' || a === 'seal' ? '#3a2a3c' : '#ea7a90';
    p.rect(X - 2, hy + 2, 4, 2, nose).rect(X - 1, hy + 4, 2, 1, nose).dot(X - 1, hy + 2, '#ffd9de');
    p.rect(X - 3, hy + 6, 2, 1, '#6a4458').rect(X + 1, hy + 6, 2, 1, '#6a4458').rect(X - 1, hy + 5, 2, 1, '#6a4458');
    }
    for (const s of [-1, 1]) {
      const ex = X + s * (fx ? 6 : 7) - 2, ey = hy - 3;
      if (mood === 'happy') p.rect(ex, ey + 1, 1, 2, '#2a1a30').rect(ex + 1, ey, 2, 1, '#2a1a30').rect(ex + 3, ey + 1, 1, 2, '#2a1a30');
      else if (mood === 'blink') p.rect(ex, ey + 3, 4, 1, '#2a1a30');
      else { const iris = look.eyes || { wolf: '#ffc85a', cat: '#7fdc8a', fox: '#ffb45a' }[a] || '#a88a6a'; p.rect(ex, ey + 1, 4, 4, '#241628').rect(ex + 1, ey, 2, 6, '#241628').rect(ex + 1, ey + 4, 2, 1, iris).rect(ex, ey + 1, 2, 2, '#ffffff'); if (look.pattern === 'points' || look.fur === 'black' || look.eyes) p.rect(ex + 2, ey + 3, 2, 2, iris); }
      p.rect(X + s * 10 - 1, hy + 3, 3, 2, mix(fur, '#ff7a94', .6));
    }
    if (a === 'cat' || a === 'otter' || a === 'seal') for (const s of [-1, 1]) { p.rect(s > 0 ? cx + 13 : cx - 17, hy + 3, 4, 1, '#fff8f0').rect(s > 0 ? cx + 12 : cx - 16, hy + 6, 4, 1, '#fff8f0'); }
  }
  // hats
  const ht = hy - 10;
  if (look.hat === 'witch') { p.ball(cx, ht + 2, 14, 3, '#5a3f8c'); p.poly([[cx - 8, ht + 2], [cx + 8, ht + 2], [cx + 5, ht - 8], [cx + 9, ht - 17], [cx - 2, ht - 11]], '#6a4aa3'); p.rect(cx - 7, ht - 2, 14, 3, '#ffcf5e'); p.poly([[cx - 7, ht - 3], [cx - 2, ht - 11], [cx + 1, ht - 3]], '#8565c4'); }
  if (look.hat === 'straw') { p.ball(cx, ht + 3, 18, 4, '#edc878'); p.ball(cx, ht - 2, 10, 7, '#f3d48c'); p.rect(cx - 10, ht, 20, 3, '#ef6a62'); p.g.drawImage(icon('flower'), cx + 3, ht - 5, 11, 11); }
  if (look.hat === 'mushroom') { p.ball(cx, ht - 1, 14, 8, '#e25555'); p.rect(cx - 14, ht + 4, 28, 5, '#0000'); [[-8, 0], [0, -5], [8, -1], [-2, 2], [4, 3]].forEach(([x, y]) => p.flat(cx + x, ht + y, 2, 1.6, '#fff6e6')); }
  if (look.hat === 'flowers') for (let i = -2; i <= 2; i++) { const y = ht + 1 + Math.abs(i) * 1.6; p.ball(cx + i * 5.4 + 2, y + 2, 2.6, 1.6, '#5fb560'); petals(p, cx + i * 5.4, y, 5, 2, 1.6, ['#ff9cc4', '#fff0c8', '#b79cff', '#ffd06a', '#ff9cc4'][i + 2], '#ffe27a'); }
  if (look.hat === 'bow') { p.ball(cx + 4, ht, 4.5, 3.6, '#ff6f9f', .2); p.ball(cx + 13, ht + 1, 4.5, 3.6, '#ff6f9f', .2); p.ball(cx + 8.5, ht + 1, 2, 2.4, '#ffa3c2', .3); }
  if (look.hat === 'leaf') { for (let i = 0; i < 3; i++) leafShape(p, cx, ht + 2, [-1, 0, 1][i], [-.7, -1.2, -.7][i], ['#5cae58', '#78c96a', '#4f9f5a'][i]); p.ball(cx, ht + 1, 2, 2, '#e2574f', .3); }
  if (look.hat && WARDROBE[look.hat]) WARDROBE[look.hat](p, cx, ht, fx, back, ramp(look.hatColor || '#d9607f'), look);
  return charCache[key] = p.outline().c;
}

/* ───────── The forest cottage ───────── */
const ROOM = { w: 480, h: 270, wall: 114 };

function fern(p, x, y, s, c, dir = 0) {
  for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * .38 + dir; for (let j = 0; j < s; j++) { const X = x + Math.cos(a) * j, Y = y + Math.sin(a) * j + j * j * .02 * Math.abs(i); p.rect(X, Y, 1, 1, ramp(c)[j > s * .6 ? 3 : 2]); if (j % 2 && j > 2) { const l = (1 - j / s) * 3 + 1; p.rect(X - l, Y, l * 2 + 1, 1, ramp(c)[(j >> 1) % 2 ? 2 : 1]); } } }
}
function vine(p, x, y, len, R) {
  for (let i = 0; i < len; i++) { const X = x + Math.sin(i / 7 + x) * 2.5; p.dot(X, y + i, '#3f6b3c'); if (i % 4 === 1) { const s = i % 8 > 3 ? 1 : -1; p.ball(X + s * 3, y + i, 2.6, 2, R() > .3 ? '#5b9a4c' : '#79b85a'); } }
  if (R() > .4) petals(p, x + Math.sin(len / 7 + x) * 2.5, y + len, 5, 2, 1.5, '#ffb0d0', '#ffe27a');
}
function paintRoom() {
  const p = new Px(ROOM.w, ROOM.h), R = seeded(12), W = ROOM.w, wall = ROOM.wall;
  // wall planks
  for (let x = 0; x < W; x += 15) {
    const c = mix('#8a5b40', R() > .5 ? '#6f4636' : '#a87350', Math.round(R() * 5) / 10), r = ramp(c);
    p.rect(x, 0, 15, wall, r[2]).rect(x, 0, 1, wall, r[0]).rect(x + 1, 0, 1, wall, r[3]).rect(x + 14, 0, 1, wall, r[1]);
    for (let i = 0; i < 16; i++) p.rect(x + 3 + R() * 10, R() * wall, 1, 4 + R() * 14, r[R() > .6 ? 3 : 1]);
    if (R() > .5) { const ky = 20 + R() * 80; p.flat(x + 8, ky, 3, 4, r[1]); p.flat(x + 8, ky, 1.6, 2.4, r[0]); }
  }
  // floor boards
  for (let y = wall, row = 0; y < ROOM.h; y += 13, row++) {
    let x = -R() * 60;
    while (x < W) {
      const w = 50 + R() * 45, r = ramp(mix('#a9714c', R() > .5 ? '#8c5a42' : '#bd8559', Math.round(R() * 6) / 10));
      p.rect(x, y, w, 13, r[2]).rect(x, y, w, 1, r[3]).rect(x, y + 12, w, 1, r[0]).rect(x + w - 1, y, 1, 13, r[0]);
      for (let i = 0; i < 8; i++) p.rect(x + R() * w, y + 2 + R() * 9, 6 + R() * 16, 1, r[R() > .5 ? 1 : 3]);
      p.dot(x + 3, y + 6, r[0]).dot(x + w - 5, y + 6, r[0]); x += w;
    }
  }
  // woven rug
  [[96, 40, '#4b6b50'], [92, 37, '#d9b877'], [88, 35, '#5f8a5c'], [70, 27, '#e4c98c'], [67, 25, '#527a5a'], [40, 15, '#d9b877'], [37, 13, '#6c9a62']].forEach(([a, b, c]) => p.flat(240, 210, a, b, c));
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; p.ball(240 + Math.cos(a) * 79, 210 + Math.sin(a) * 31, 2.6, 2, i % 2 ? '#e87a6a' : '#f3dca0'); }
  for (let i = 0; i < 900; i++) { const a = R() * TAU, d = Math.sqrt(R()); p.g.globalAlpha = .13; p.rect(240 + Math.cos(a) * 95 * d, 210 + Math.sin(a) * 39 * d, 3, 1, R() > .5 ? '#fff0c0' : '#1c1236'); } p.g.globalAlpha = 1;
  // baseboard with moss
  p.rect(0, wall - 6, W, 6, '#5a3a34').rect(0, wall - 6, W, 1, '#8f614a').rect(0, wall, W, 3, '#4a2f3a');
  for (let x = 0; x < W; x += 3) if (R() > .55) p.ball(x, wall - 1, 2 + R() * 3, 1.5 + R() * 1.5, R() > .5 ? '#5f8f4a' : '#4a7a48');
  // round window frame (the view is painted live)
  p.flat(218, 57, 46, 46, '#3e2734'); p.ball(218, 57, 45, 45, '#9a6846'); 
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; p.rect(218 + Math.cos(a) * 42, 57 + Math.sin(a) * 42, 2, 2, '#6b4438'); }
  p.flat(218, 57, 39, 39, '#3e2734');
  // sill with plants
  p.rect(170, 97, 96, 6, '#b27c52').rect(170, 97, 96, 1, '#dba873').rect(170, 103, 96, 2, '#5a3a34');
  [[182, '#c96f54'], [252, '#7a86b8']].forEach(([x, c], i) => { fern(p, x, 90, 15, i ? '#6fae62' : '#55995a'); p.ball(x, 93, 6, 5, c); p.rect(x - 7, 88, 14, 2, ramp(c)[3]); });
  // ingredient shelves
  [42, 75, 108].forEach(y => {
    p.rect(12, y - 30, 132, 30, '#4f3238'); for (let x = 12; x < 144; x += 11) p.rect(x, y - 30, 1, 30, '#3d2630');
    p.rect(8, y, 140, 5, '#b07a50').rect(8, y, 140, 1, '#e0b07a').rect(8, y + 4, 140, 1, '#6b4438').rect(12, y + 5, 132, 2, '#3a2430');
  });
  p.rect(8, 12, 5, 100, '#8f5f44').rect(8, 12, 1, 100, '#c08a5e').rect(143, 12, 5, 100, '#8f5f44').rect(143, 12, 1, 100, '#c08a5e').rect(8, 11, 140, 4, '#a87350').rect(8, 11, 140, 1, '#d8a470');
  shroom(p, 17, 42, 7, '#e2574f'); shroom(p, 139, 75, 7, '#e8a04a'); shroom(p, 17, 108, 6, '#58d8c0'); for (let i = 0; i < 24; i++) p.ball(10 + R() * 136, 43 + Math.floor(R() * 3) * 33, 2.5, 1.4, '#5f8f4a');
  // stone hearth
  p.rect(280, 0, 76, wall + 6, '#4a4258');
  for (let y = -3, r = 0; y < wall + 4; y += 11, r++) for (let x = 280 - (r % 2) * 8; x < 354; x += 17) {
    const X = Math.max(281, x), w = Math.min(355, x + 16) - X; if (w < 4) continue;
    const q = ramp(mix('#8a8298', R() > .5 ? '#6e7f86' : '#a08f94', Math.round(R() * 8) / 10));
    p.rect(X, y, w, 10, q[2]).rect(X, y, w, 1, q[3]).rect(X, y + 9, w, 1, q[1]).rect(X + w - 1, y, 1, 10, q[1]); for (let i = 0; i < 4; i++) p.dot(X + R() * w, y + 2 + R() * 6, q[R() > .5 ? 3 : 1]);
  }
  p.flat(318, 84, 31, 34, '#5a5068'); p.flat(318, 85, 28, 31, '#1f1424'); p.rect(290, 85, 56, 35, '#1f1424');
  p.rect(276, 38, 84, 6, '#a06b48').rect(276, 38, 84, 1, '#dba873').rect(276, 43, 84, 1, '#4a2f3a');
  shroom(p, 288, 38, 8, '#58b8d8'); shroom(p, 296, 38, 5, '#58d8c0'); p.rect(340, 28, 8, 10, '#f3e2c4').rect(343, 25, 1, 3, '#5a3a34'); 
  p.rect(284, 118, 70, 5, '#7a7088').rect(284, 118, 70, 1, '#a59ab2').rect(284, 122, 70, 1, '#3a3046');
  // counter with cups above it
  p.rect(376, 56, 90, 4, '#b07a50').rect(376, 56, 90, 1, '#e0b07a').rect(380, 60, 82, 2, '#3a2430');
  [['mug', 388], ['teacup', 412], ['bottle', 436], ['mug', 456]].forEach(([k, x], i) => drawCup(p.g, k, x, 56, 17, i === 2 ? .5 : 0, '#c99bff'));
  for (let i = 0; i < 6; i++) { const x = 384 + i * 14; p.rect(x, 62, 1, 5 + i % 3 * 2, '#c9a27a'); p.ball(x, 72 + i % 3 * 2, 3, 5, ['#8a9a5a', '#c58aa8', '#7a9a6a'][i % 3]); }
  p.rect(370, 92, 100, 36, '#7a4c3a'); for (let x = 370; x < 470; x += 12) { p.rect(x, 98, 11, 29, ramp('#94603f')[2]).rect(x, 98, 1, 29, ramp('#94603f')[3]).rect(x + 10, 98, 1, 29, ramp('#94603f')[0]); for (let i = 0; i < 4; i++) p.rect(x + 2 + R() * 7, 100 + R() * 18, 1, 6, ramp('#94603f')[1]); }
  p.rect(366, 88, 108, 9, '#c89060').rect(366, 88, 108, 2, '#efc48c').rect(366, 95, 108, 2, '#7a4c3a').rect(366, 127, 108, 2, '#3a2430');
  p.g.drawImage(icon('cream'), 376, 70); p.g.drawImage(icon('flower'), 398, 71); p.g.drawImage(icon('shroomlet'), 438, 70); p.g.drawImage(icon('stardust'), 455, 72);
  petals(p, 420, 111, 5, 5, 3, '#e8b078', '#ffdf9a');
  // tree trunks at the sides and a big mossy beam
  for (const s of [0, 1]) for (let y = 0; y < wall + 14; y++) { const w = 5 + Math.sin(y / 13) * 1.5, r = ramp('#6d4a3e'); for (let i = 0; i < w; i++) p.dot(s ? W - 1 - i : i, y, r[(i * 3 + (y >> 3)) % 5 === 0 ? 1 : i > w - 2 ? 3 : 2]); }
  p.rect(0, 0, W, 9, '#6d4a3e').rect(0, 0, W, 2, '#8f6450').rect(0, 8, W, 2, '#3a2430'); for (let i = 0; i < 60; i++) p.rect(R() * W, 2 + R() * 5, 8 + R() * 20, 1, R() > .5 ? '#573a36' : '#805848');
  for (let x = 0; x < W; x += 4) if (R() > .35) p.ball(x, 9, 2 + R() * 4, 1.5 + R() * 2, R() > .5 ? '#5f8f4a' : '#7aa858');
  [[158, 30], [166, 18], [272, 24], [361, 34], [368, 20], [470, 46], [4, 40], [120, 6], [262, 12]].forEach(([x, l]) => vine(p, x, 9, l, R));
  // floor plants
  [[10, 132, 20], [474, 146, 18], [8, 268, 26], [472, 268, 26], [204, 268, 9], [276, 268, 9]].forEach(([x, y, s]) => fern(p, x, y, s, '#4f9458'));
  [[24, 262, 11, '#e2574f'], [36, 266, 7, '#e2574f'], [452, 262, 11, '#58c8d8'], [440, 266, 7, '#58d8c0'], [16, 140, 8, '#58d8c0'], [466, 152, 7, '#e8a04a']].forEach(a => shroom(p, ...a));
  // welcome mat
  p.rect(212, 258, 56, 12, '#8f6b48').rect(214, 260, 52, 10, '#c9a068').rect(216, 262, 48, 1, '#8f6b48'); p.g.drawImage(icon('heart'), 229, 256);
  CAFES[1].jars.forEach(j => paintJar(p, j));
  return p.c;
}
function paintJar(p, j, lid = '#b98556') {
  const q = new Px(34, 38); q.ball(17, 24, 13, 12, '#7fa8b8'); q.rect(5, 20, 24, 14, '#6f98ac').rect(5, 33, 24, 2, '#4f7088'); q.flat(17, 25, 11, 10, '#35505f');
  q.g.drawImage(icon(j.k), 6, 13); q.g.globalAlpha = .55; q.rect(7, 17, 2, 12, '#fff').rect(10, 15, 1, 5, '#fff'); q.g.globalAlpha = 1;
  q.rect(8, 7, 18, 6, lid).rect(8, 7, 18, 1, ramp(lid)[3]).rect(8, 12, 18, 1, ramp(lid)[0]); q.outline(); p.g.drawImage(q.c, j.x - 17, j.y - 34);
}
function paintView() {                    // the forest outside the window
  const p = new Px(80, 80), R = seeded(5), sky = ['#1d2050', '#2b2a68', '#45357e', '#6b4490', '#96548f', '#c56d88', '#e8967e'];
  for (let y = 0; y < 80; y++) for (let x = 0; x < 80; x++) { const t = y / 80 * 6.4 + ((x + y) & 1 ? .25 : -.25); p.dot(x, y, sky[Math.max(0, Math.min(6, Math.round(t)))]); }
  for (let i = 0; i < 26; i++) p.dot(R() * 80, R() * 36, '#fff4d0');
  p.ball(56, 22, 9, 9, '#ffeec0', .9); p.flat(53, 20, 1.6, 1.4, '#ecd29a'); p.flat(59, 25, 2, 1.6, '#ecd29a');
  [['#6a4a86', 46, 9], ['#43386c', 54, 12], ['#28294e', 64, 16]].forEach(([c, y, s], k) => { for (let x = -4; x < 86; x += s * .7) { const h = s * (1.2 + R() * 1.1); for (let i = 0; i < 4; i++) p.poly([[x, y - h + i * h * .25], [x + s * (.25 + i * .12), y - h * .55 + i * h * .3], [x - s * (.25 + i * .12), y - h * .55 + i * h * .3]], c); p.rect(x - 1, y - 2, 2, 30, c); } p.rect(0, y + 6 - k, 80, 40, c); });
  return p.c;
}
function paintTable() {
  const p = new Px(56, 40);
  p.ball(28, 28, 14, 9, '#8a5a44'); p.rect(14, 14, 28, 14, '#8a5a44'); for (let i = 0; i < 9; i++) p.rect(15 + i * 3, 15, 1, 16, i % 2 ? '#6b4438' : '#a87350');
  p.poly([[14, 28], [6, 36], [18, 35]], '#7a4c3c'); p.poly([[42, 28], [50, 36], [38, 35]], '#6b4438');
  p.flat(28, 14, 23, 9, '#7a4c3c'); p.flat(28, 12, 23, 8.5, '#d9a873'); [[19, 6.8, '#c08c5c'], [17, 6, '#e2b680'], [11, 3.8, '#c08c5c'], [9, 3, '#e2b680'], [3, 1, '#b07c50']].forEach(a => p.flat(28, 12, a[0], a[1], a[2]));
  p.ball(11, 30, 4, 2.4, '#6b9a4e'); p.ball(44, 31, 5, 2.4, '#5f8f4a'); shroom(p, 45, 32, 7, '#e2574f');
  p.rect(41, 7, 4, 5, '#fff0d0').rect(40, 11, 6, 2, '#b98556');
  return p.outline().c;
}
function paintStation() {                 // the mixer's smaller cauldron on a stone stove
  const p = new Px(44, 50);
  for (let y = 0; y < 2; y++) for (let x = 0; x < 4; x++) p.ball(7 + x * 10 + y * 1, 38 + y * 7, 5.6, 4.2, ['#8a8298', '#7b8a92', '#a08f94'][(x + y) % 3]);
  p.rect(14, 38, 16, 11, '#2a1a28'); p.ball(22, 24, 18, 13, '#4d7274'); p.flat(22, 14, 17, 5, '#79a3a0'); p.flat(22, 14, 14.5, 3.6, '#1f2a34');
  p.ball(4, 21, 2.4, 3, '#5f8a88'); p.ball(40, 21, 2.4, 3, '#4d7274'); drawTop(p, 'star', 22, 33, 14);
  return p.outline().c;
}
function paintCauldron(body = '#51496b') {
  const p = new Px(56, 56);
  p.rect(12, 44, 4, 8, '#2f2a40').rect(40, 44, 4, 8, '#2f2a40'); p.ball(28, 31, 24, 18, body); p.atop(() => { for (let i = 0; i < 6; i++) p.dot(12 + i * 6, 38 + i % 2 * 3, '#7a6f98'); });
  p.flat(28, 17, 23, 6.5, '#7c719a'); p.flat(28, 16.5, 23, 6, '#6a608a'); p.flat(28, 17, 20, 4.6, '#241a34');
  petals(p, 28, 34, 5, 4, 2.4, '#7f76a0', '#a59cc4'); p.ball(4, 27, 3, 4, '#6a608a'); p.ball(52, 27, 3, 4, '#5a5078');
  return p.outline().c;
}

/* ───────── Helpers for painting new cafés ───────── */
// Cuts a see-through hole in the wall, so the moving view behind it shows
const hole = (p, fn) => { p.g.globalCompositeOperation = 'destination-out'; fn(p); p.g.globalCompositeOperation = 'source-over'; };
// Blends a list of colors from top to bottom, in a dotted pixel-art way
function fade(p, x, y, w, h, colors) { const n = colors.length - 1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) p.dot(x + i, y + j, colors[Math.max(0, Math.min(n, Math.round(j / h * (n + .4) + ((i + j) & 1 ? .25 : -.25))))]); }
// Rows of boards with wood grain
function boards(p, R, W, y0, y1, size, a, b, c, dark = '#2a1a3a') {
  for (let y = y0; y < y1; y += size) { let x = -R() * 60; while (x < W) { const w = 54 + R() * 60, q = ramp(mix(a, R() > .5 ? b : c, Math.round(R() * 6) / 10)); p.rect(x, y, w, size, q[2]).rect(x, y, w, 1, q[3]).rect(x, y + size - 1, w, 1, mix(q[2], dark, .55)).rect(x + w - 1, y, 1, size, mix(q[2], dark, .5)); for (let i = 0; i < 8; i++) p.rect(x + R() * w, y + 2 + R() * (size - 4), 6 + R() * 16, 1, R() > .5 ? q[3] : mix(q[2], dark, .22)); x += w; } }
}
// A shelf board with jars on it, and a counter with a top and a front
const shelfBoard = (p, l, r, y, c, back) => { const q = ramp(c); if (back) { p.rect(l + 2, y - 31, r - l - 4, 31, back); for (let x = l + 12; x < r - 4; x += 11) p.rect(x, y - 31, 1, 31, mix(back, '#1c1236', .3)); } p.rect(l, y, r - l, 5, q[2]).rect(l, y, r - l, 1, q[4]).rect(l, y + 4, r - l, 1, q[1]).rect(l + 3, y + 5, r - l - 6, 2, q[0]); };
function counterBox(p, l, r, top, front, step = 12) { const a = ramp(top), b = ramp(front); p.rect(l + 4, 92, r - l - 8, 36, b[1]); for (let x = l + 4; x < r - 5; x += step) { const w = Math.min(step - 1, r - 4 - x); p.rect(x, 98, w, 29, b[2]).rect(x, 98, 1, 29, b[3]).rect(x + w - 1, 98, 1, 29, b[1]); } p.rect(l, 88, r - l, 9, a[2]).rect(l, 88, r - l, 2, a[4]).rect(l, 95, r - l, 2, a[1]).rect(l, 127, r - l, 2, b[0]); }
const puff = (p, x, y, s, c = '#ffffff') => { for (const [a, b, r] of [[-8, 1, 5], [0, -2, 7], [8, 1, 5], [3, 2, 6], [-13, 3, 3]]) p.ball(x + a * s, y + b * s, r * s, r * s * .62, c, .8); };
