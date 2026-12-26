'use strict';
/* Cozy game kit: the paintbrush, small pictures and animals.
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
// Random numbers that come out the same every time, so the scenery never changes shape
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

/* ───────── Animals ───────── */
const FURS = { orange: '#f0a050', cream: '#f5dfb8', grey: '#8f97b5', black: '#4b4561', white: '#f4f0f6', brown: '#a0694a', silver: '#c3cbe0', rose: '#e8a0ac', blue: '#7f9bd8', mint: '#8fcbb0' };
const HATS = ['none', 'witch', 'mushroom', 'flowers', 'bow', 'leaf'];
const charCache = {};
/* look: { animal, fur, pattern, apron, hat }   dir: front, back, right or left
   mood: '', 'blink' or 'happy'   frame: 0 to 3 for walking */
function drawChar(look, dir = 'front', frame = 0, mood = '') {
  const key = [look.animal, look.fur, look.pattern, look.apron, look.hat, look.scarf, dir, frame, mood].join();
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
    if (a === 'cat') for (let i = 0; i < 13; i++) p.ball(tx + s * (Math.sin(i / 4) * 4 + i * .15), by + 3 - i * 1.25, 2, 2, look.pattern === 'tabby' && i % 4 > 2 ? dark : i > 10 && look.pattern === 'points' ? dark : fur);
    if (a === 'wolf' || a === 'fox') { p.ball(tx + s * 3, by + 1, 5, 4.5, fur); p.ball(tx + s * 7, by - 4, 4.6, 6, fur); p.ball(tx + s * 8, by - 9, 3, 3.6, a === 'fox' ? '#fff3e4' : dark); }
    if (a === 'bunny' || a === 'deer') p.ball(cx + s * (back ? 0 : 9), by + 3, 3.6, 3.4, '#fff6ee', .4);
    if (a === 'bear') p.ball(cx + s * (back ? 0 : 9), by + 2, 3, 3, fur);
  };
  const ears = () => {
    for (const s of [-1, 1]) {
      const x = cx + s * 8 + fx * .3, inner = back ? f[1] : '#f7a8b4';
      if (a === 'cat') { p.poly([[x - 5, hy - 5], [x + s * 3, hy - 17], [x + 5, hy - 4]], look.pattern === 'points' ? dark : f[2]); p.poly([[x - 2, hy - 6], [x + s * 2, hy - 13], [x + 3, hy - 6]], inner); }
      if (a === 'wolf') { p.poly([[x - 5, hy - 5], [x + s * 2, hy - 20], [x + 5, hy - 4]], f[1]); p.poly([[x - 2, hy - 6], [x + s, hy - 15], [x + 3, hy - 6]], back ? f[1] : pale); }
      if (a === 'fox') { p.poly([[x - 6, hy - 4], [x + s * 3, hy - 20], [x + 6, hy - 3]], f[2]); p.poly([[x + s * 1 - 2, hy - 14], [x + s * 3, hy - 20], [x + s * 3 + 1, hy - 13]], '#4a3040'); p.poly([[x - 2, hy - 6], [x + s, hy - 13], [x + 3, hy - 6]], back ? f[1] : '#fff3e4'); }
      if (a === 'bunny') { const X = cx + s * 5.5; p.ball(X + s, hy - 17, 3.6, 10, fur); if (!back) p.flat(X + s, hy - 16, 1.7, 7.5, '#f7a8b4'); }
      if (a === 'bear') { p.ball(x + s * 1.5, hy - 9, 4.6, 4.6, fur); if (!back) p.flat(x + s * 1.5, hy - 8.5, 2.4, 2.4, pale); }
      if (a === 'deer') { p.ball(x + s * 6, hy - 6, 5, 2.8, fur); if (!back) p.flat(x + s * 6, hy - 6, 2.8, 1.3, '#f7c0b4');
        const w = '#d8b088'; p.rect(x - s * 2, hy - 18, 2, 10, w).rect(x + (s > 0 ? 0 : -3), hy - 15, 5, 2, w).rect(x + s * 3, hy - 19, 2, 5, w); }
    }
  };
  if (!back) tail();
  // feet, body and arms
  p.ball(cx - 4.5 + (fx ? step * 2 : 0), 61 - Math.max(0, step) * 2, 4, 2.7, look.pattern === 'tuxedo' || a === 'fox' && 0 ? pale : a === 'fox' ? '#5a3a48' : fur);
  p.ball(cx + 4.5 - (fx ? step * 2 : 0), 61 - Math.max(0, -step) * 2, 4, 2.7, look.pattern === 'tuxedo' ? pale : a === 'fox' ? '#5a3a48' : fur);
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
  p.ball(cx - 9, by - 1 + step, 2.8, 5, fur); p.ball(cx + 9, by - 1 - step, 2.8, 5, fur);
  if (look.scarf) { p.ball(cx, by - 8, 8.5, 3, look.scarf, .2); if (!back) p.rect(cx + 3, by - 6, 4, 8, ramp(look.scarf)[2]).rect(cx + 3, by + 1, 4, 1, ramp(look.scarf)[4]); }
  if (!back) ears();
  // head
  if (a === 'wolf' || a === 'fox') for (const s of [-1, 1]) p.poly([[cx + s * 9, hy + 1], [cx + s * 17, hy + 5], [cx + s * 9, hy + 9]], a === 'fox' ? '#fff3e4' : f[3]);
  p.ball(cx, hy, 14, 11.5, fur);
  p.atop(() => {
    if (look.pattern === 'tabby') { [-4, 0, 4].forEach(x => p.rect(cx + x - 1 + fx * .5, hy - 12, 2, x ? 5 : 7, dark)); p.rect(cx - 14, hy - 1, 4, 1, dark).rect(cx - 14, hy + 2, 3, 1, dark).rect(cx + 10, hy - 1, 4, 1, dark).rect(cx + 11, hy + 2, 3, 1, dark); }
    if (look.pattern === 'calico') { p.ball(cx - 8, hy - 7, 8, 6, '#e8924a'); p.ball(cx + 10, hy - 5, 6, 6, '#54495e'); if (back) p.ball(cx + 2, by, 6, 5, '#e8924a'); }
    if (look.pattern === 'points' && !back) p.flat(cx + fx, hy + 3, 7, 6, dark);
    if (look.pattern === 'tuxedo' && !back) { p.poly([[cx + fx, hy - 6], [cx + fx + 7, hy + 12], [cx + fx - 7, hy + 12]], '#f8f2ee'); }
    if (a === 'fox' && !back) for (const s of [-1, 1]) p.flat(cx + s * 9 + fx, hy + 7, 8, 5, '#fff3e4');
    if (a === 'wolf' && !back) { for (const s of [-1, 1]) p.flat(cx + s * 7 + fx, hy + 7, 7, 5, pale); p.poly([[cx + fx - 2, hy - 12], [cx + fx + 2, hy - 12], [cx + fx, hy - 2]], dark); }
    if (a === 'deer') [[-7, -7], [-2, -9], [5, -8], [9, -5]].forEach(([x, y]) => p.rect(cx + x, hy + y, 2, 2, '#fff3e0'));
  });
  if (back) { ears(); tail(); }
  else {
    const X = cx + fx;
    p.ball(X, hy + 5, a === 'bear' || a === 'wolf' ? 6 : 5, 3.8, look.pattern === 'points' ? mix(dark, '#ffffff', .15) : pale, 1.1);
    const nose = a === 'wolf' || a === 'bear' || a === 'fox' || a === 'deer' ? '#3a2a3c' : '#ea7a90';
    p.rect(X - 2, hy + 2, 4, 2, nose).rect(X - 1, hy + 4, 2, 1, nose).dot(X - 1, hy + 2, '#ffd9de');
    p.rect(X - 3, hy + 6, 2, 1, '#6a4458').rect(X + 1, hy + 6, 2, 1, '#6a4458').rect(X - 1, hy + 5, 2, 1, '#6a4458');
    for (const s of [-1, 1]) {
      const ex = X + s * (fx ? 6 : 7) - 2, ey = hy - 3;
      if (mood === 'happy') p.rect(ex, ey + 1, 1, 2, '#2a1a30').rect(ex + 1, ey, 2, 1, '#2a1a30').rect(ex + 3, ey + 1, 1, 2, '#2a1a30');
      else if (mood === 'blink') p.rect(ex, ey + 3, 4, 1, '#2a1a30');
      else { const iris = { wolf: '#ffc85a', cat: '#7fdc8a', fox: '#ffb45a' }[a] || '#a88a6a'; p.rect(ex, ey + 1, 4, 4, '#241628').rect(ex + 1, ey, 2, 6, '#241628').rect(ex + 1, ey + 4, 2, 1, iris).rect(ex, ey + 1, 2, 2, '#ffffff'); if (look.pattern === 'points' || look.fur === 'black') p.rect(ex + 2, ey + 3, 2, 2, iris); }
      p.rect(X + s * 10 - 1, hy + 3, 3, 2, mix(fur, '#ff7a94', .6));
    }
    if (a === 'cat') for (const s of [-1, 1]) { p.rect(s > 0 ? cx + 13 : cx - 17, hy + 3, 4, 1, '#fff8f0').rect(s > 0 ? cx + 12 : cx - 16, hy + 6, 4, 1, '#fff8f0'); }
  }
  // hats
  const ht = hy - 10;
  if (look.hat === 'witch') { p.ball(cx, ht + 2, 14, 3, '#5a3f8c'); p.poly([[cx - 8, ht + 2], [cx + 8, ht + 2], [cx + 5, ht - 8], [cx + 9, ht - 17], [cx - 2, ht - 11]], '#6a4aa3'); p.rect(cx - 7, ht - 2, 14, 3, '#ffcf5e'); p.poly([[cx - 7, ht - 3], [cx - 2, ht - 11], [cx + 1, ht - 3]], '#8565c4'); }
  if (look.hat === 'mushroom') { p.ball(cx, ht - 1, 14, 8, '#e25555'); p.rect(cx - 14, ht + 4, 28, 5, '#0000'); [[-8, 0], [0, -5], [8, -1], [-2, 2], [4, 3]].forEach(([x, y]) => p.flat(cx + x, ht + y, 2, 1.6, '#fff6e6')); }
  if (look.hat === 'flowers') for (let i = -2; i <= 2; i++) { const y = ht + 1 + Math.abs(i) * 1.6; p.ball(cx + i * 5.4 + 2, y + 2, 2.6, 1.6, '#5fb560'); petals(p, cx + i * 5.4, y, 5, 2, 1.6, ['#ff9cc4', '#fff0c8', '#b79cff', '#ffd06a', '#ff9cc4'][i + 2], '#ffe27a'); }
  if (look.hat === 'bow') { p.ball(cx + 4, ht, 4.5, 3.6, '#ff6f9f', .2); p.ball(cx + 13, ht + 1, 4.5, 3.6, '#ff6f9f', .2); p.ball(cx + 8.5, ht + 1, 2, 2.4, '#ffa3c2', .3); }
  if (look.hat === 'leaf') { for (let i = 0; i < 3; i++) leafShape(p, cx, ht + 2, [-1, 0, 1][i], [-.7, -1.2, -.7][i], ['#5cae58', '#78c96a', '#4f9f5a'][i]); p.ball(cx, ht + 1, 2, 2, '#e2574f', .3); }
  return charCache[key] = p.outline().c;
}

