'use strict';
/* Fashion Paws, part 1: the animal models.
   Every model has its own body shape. Clothes ask the body "how wide are you here?", so they fit everyone. */
const MW = 124, MH = 182, CX = 62, NECK = 92, WAIST = 119, CROTCH = 141, GROUND = 173;   // the paper a model is painted on, and where the body parts are

/* ───────── The 16 clothes colors ───────── */
const COLORS = [['white', '#f6f1ec'], ['black', '#4b4662'], ['grey', '#9aa3bc'], ['brown', '#a06c4c'], ['red', '#e2495c'], ['coral', '#ff8d74'], ['orange', '#f79b3e'], ['yellow', '#ffd450'],
  ['lime', '#a0d860'], ['green', '#4faa66'], ['teal', '#3bb8ae'], ['sky blue', '#82caf5'], ['blue', '#4c7ade'], ['purple', '#966adb'], ['pink', '#ff9ac6'], ['gold', '#e6bf68']];
const hue = i => COLORS[i][1];
// Five shades of a color. Softer than the kit's, so white clothes stay white.
const shadeBox = {};
const shades = c => shadeBox[c] = shadeBox[c] || [mix(c, '#20143c', .5), mix(c, '#4a3474', .24), c, mix(c, '#fff6d8', .34), mix(c, '#fffdf4', .68)];
const bright = c => { const [r, g, b] = rgb(c); return r * .3 + g * .59 + b * .11; };

/* ───────── Patterns ───────── */
// Each pattern is a small tile. 0 = the clothes color, 1 = a color that stands out, 2 = a second one.
const PATTERNS = [
  { id: 'plain', name: 'Plain', tags: [] },
  { id: 'stripes', name: 'Stripes', tags: ['sea', 'pirate', 'sport'], rows: ['0', '0', '0', '1', '1', '1'] },
  { id: 'lines', name: 'Thin lines', tags: ['school', 'baker'], rows: ['00001'] },
  { id: 'dots', name: 'Dots', tags: ['party', 'rain', 'picnic'], rows: ['01100000', '01100000', '00000000', '00000000', '00000110', '00000110', '00000000', '00000000'] },
  { id: 'checks', name: 'Checks', tags: ['picnic', 'baker', 'music'], rows: ['11110000', '11110000', '11110000', '11110000', '00001111', '00001111', '00001111', '00001111'] },
  { id: 'plaid', name: 'Plaid', tags: ['cozy', 'clues', 'west'], rows: ['22122222', '00100000', '00100000', '11111111', '00100000', '00100000', '00100000', '00100000'] },
  { id: 'hearts', name: 'Hearts', tags: ['party', 'cozy', 'royal'], rows: ['000000000', '011011000', '111111100', '111111100', '011111000', '001110000', '000100000', '000000000', '000000000'] },
  { id: 'stars', name: 'Stars', tags: ['space', 'magic', 'hero'], rows: ['...1......', '...1......', '.11111....', '..111.....', '.11.11....', '..........', '........2.', '.......222', '........2.', '..........'] },
  { id: 'flowers', name: 'Flowers', tags: ['garden', 'picnic', 'beach'], rows: ['..11......', '..11......', '112211....', '112211....', '..11......', '..11....1.', '.......121', '........1.', '..........', '..........'] },
  { id: 'waves', name: 'Waves', tags: ['sea', 'beach', 'rain'], rows: ['01100000', '10010000', '00001001', '00000110', '00000000', '00000000'] },
  { id: 'snow', name: 'Snowflakes', tags: ['snow', 'cozy'], rows: ['...1......', '.1.1.1....', '..111.....', '1111111...', '..111.....', '.1.1.1....', '...1......', '........1.', '..........', '..........'] },
  { id: 'paws', name: 'Paw prints', tags: ['explore', 'west'], rows: ['.1.1......', '.1.1......', '1...1.....', '1.111.....', '..111.....', '..........', '......1.1.', '..........', '......111.', '......111.'] },
];
const OWN = 12;                                  // a player's own pattern is 12 by 12 dots, saved as 144 letters
const isOwn = p => typeof p === 'string' && p.startsWith('my:');
// What color is the cloth at this spot?
function clothColor(c, p, x, y) {
  if (isOwn(p)) { const v = parseInt(p[3 + (y % OWN) * OWN + x % OWN], 36); return v && v <= 16 ? COLORS[v - 1][1] : c; }
  const t = PATTERNS.find(o => o.id === p); if (!t || !t.rows) return c;
  const r = t.rows[y % t.rows.length], v = r[x % r.length]; if (v === '0' || v === '.') return c;   // 0 and . both mean no pattern here
  const light = bright(c) > 205; return v === '1' ? light ? mix(c, '#e0557c', .62) : mix(c, '#fff8ea', .72) : light ? '#ffc84a' : mix(c, '#ffd84f', .7);
}

/* ───────── A layer: one piece of clothing or one body part ─────────
   Shapes are painted in secret code colors first. finish() swaps each code for real cloth,
   adds light on the top left, shadow on the bottom right, and an outline. */
class Layer extends Px {
  constructor(color = '#ffffff', pattern = 'plain') { super(MW, MH); this.mats = []; this.main = this.mat(color); this.pattern = pattern; }
  mat(color) {                                   // m[0] to m[4] are dark to light, m.a means "shade it for me"
    const hex = n => n.toString(16).padStart(2, '0'); let i = this.mats.indexOf(color, this.main ? 1 : 0); if (i < 0) i = this.mats.push(color) - 1;
    const m = [0, 1, 2, 3, 4].map(l => '#01' + hex(i + 2) + hex(l)); m.a = '#01' + hex(i + 2) + '09'; return m;
  }
  tube(pts, r, c) {                              // a soft pipe, for arms and sleeves
    for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))); for (let k = 0; k <= n; k++) this.flat(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n), r, r, c); } return this;
  }
  line(x0, y0, x1, y1, c, w = 1) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) this.rect(lerp(x0, x1, i / n), lerp(y0, y1, i / n), w, w, c); return this; }
  finish(outline = true) {
    const im = this.g.getImageData(0, 0, MW, MH), s = im.data, o = new Uint8ClampedArray(s), has = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH && s[(y * MW + x) * 4 + 3] > 40;
    const cache = {}, get = (c, l) => cache[c + l] = cache[c + l] || rgb(shades(c)[l]);
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const i = (y * MW + x) * 4; if (s[i + 3] < 200 || s[i] !== 1 || s[i + 1] < 2 || s[i + 1] > 60) continue;
      const k = s[i + 1] - 2; let l = s[i + 2], c = this.mats[k]; if (!c) continue;
      if (l === 9) { const dark = !has(x + 2, y + 1) || !has(x + 1, y + 3) || !has(x + 3, y + 1), half = !has(x + 5, y + 2) || !has(x + 2, y + 5), lit = !has(x - 2, y - 1) || !has(x - 1, y - 2); l = dark ? 1 : lit ? 3 : half && (x + y) % 2 ? 1 : 2; }
      if (k === 0 && this.pattern !== 'plain') c = clothColor(c, this.pattern, x + 58, y + 20);
      const q = get(c, Math.min(4, l)); o[i] = q[0]; o[i + 1] = q[1]; o[i + 2] = q[2];
    }
    if (outline) for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const i = (y * MW + x) * 4; if (s[i + 3] > 40) continue;
      for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { if (!has(x + a, y + b)) continue; const j = ((y + b) * MW + x + a) * 4; if (s[j + 3] < 200) continue; o[i] = o[j] * .3 + 17; o[i + 1] = o[j + 1] * .3 + 9; o[i + 2] = o[j + 2] * .3 + 31; o[i + 3] = 255; break; }
    }
    im.data.set(o); this.g.putImageData(im, 0, 0); return this.c;
  }
}

/* ───────── The models ───────── */
// sh, be and hip are how wide the shoulders, belly and hips are. rx and ry are the head size.
const MODELS = [
  { id: 'cat', name: 'Cat', cost: 0, sh: 13, be: 13, hip: 15, rx: 25, ry: 20, furs: ['#f2a558', '#8f97b5', '#5a5270', '#f5efe8'] },
  { id: 'bunny', name: 'Bunny', cost: 0, sh: 12, be: 14, hip: 16, rx: 24, ry: 20, furs: ['#f6efe8', '#c79a78', '#aab0c8', '#f2c4cc'] },
  { id: 'fox', name: 'Fox', cost: 0, sh: 13, be: 12, hip: 14, rx: 25, ry: 19, furs: ['#ee8644', '#d8dce8', '#b8604a', '#6b6078'] },
  { id: 'bear', name: 'Bear', cost: 25, sh: 16, be: 19, hip: 18, rx: 26, ry: 21, furs: ['#a87350', '#e8c896', '#6e5568', '#f2ece6'] },
  { id: 'wolf', name: 'Wolf', cost: 30, sh: 15, be: 14, hip: 15, rx: 25, ry: 20, furs: ['#a8b4d0', '#6a6684', '#c8a486', '#eef0f8'] },
  { id: 'deer', name: 'Deer', cost: 35, sh: 12, be: 12, hip: 14, rx: 23, ry: 20, furs: ['#cc9464', '#a87058', '#ecd4b0', '#9a8c9c'] },
  { id: 'raccoon', name: 'Raccoon', cost: 40, sh: 14, be: 16, hip: 16, rx: 26, ry: 19, furs: ['#9a9eb4', '#b89a86', '#7a7694', '#d0ccd8'] },
  { id: 'panda', name: 'Panda', cost: 50, sh: 16, be: 19, hip: 18, rx: 26, ry: 21, furs: ['#f8f4f0', '#ffe4d0', '#e8eefc', '#fbd8e2'] },
];
const modelOf = id => MODELS.find(m => m.id === id) || MODELS[0];

/* ───────── Poses ───────── */
// Arms are two bends each: first the elbow, then the paw. 0 hangs down, bigger numbers swing up and out.
const POSES = {
  stand: { a: [[.26, .1], [.26, .3]], leg: [0, 0], y: 0 },
  breathe: { a: [[.3, .14], [.3, .34]], leg: [0, 0], y: 1 },
  walk0: { a: [[.2, -.05], [.75, .7]], leg: [5, 0], y: -1 }, walk1: { a: [[.26, .1], [.26, .3]], leg: [0, 0], y: 0 },
  walk2: { a: [[.75, .7], [.2, .05]], leg: [0, 5], y: -1 }, walk3: { a: [[.26, .1], [.26, .3]], leg: [0, 0], y: 0 },
  hip: { a: [[1.15, -.95], [2.0, 2.5]], leg: [0, 0], y: 0 }, cheer: { a: [[2.05, 2.55], [2.05, 2.55]], leg: [3, 0], y: -2 },
  wave: { a: [[.42, .12], [2.1, 2.7]], leg: [0, 0], y: 0 }, both: { a: [[1.15, -.95], [1.15, -.95]], leg: [0, 0], y: 0 },
};
function body(model, pose, holds) {                     // works out where every part of this body goes
  const M = modelOf(model), P = POSES[pose] || POSES.stand, up = P.y, arms = [], legs = [];
  const w = y => { const Y = y - up; if (Y < NECK) return M.sh * .55; if (Y < NECK + 7) return lerp(M.sh * .6, M.sh, Math.sin((Y - NECK) / 7 * Math.PI / 2)); if (Y < WAIST) return lerp(M.sh, M.be, (Y - NECK - 7) / (WAIST - NECK - 7)); return lerp(M.be, M.hip, clamp((Y - WAIST) / 13, 0, 1)); };
  [-1, 1].forEach((s, i) => { const [a, b] = i && holds && P.a[1][0] < 1.1 ? [.62, 1.75 - P.a[1][0] * .3] : P.a[i], x = CX + s * (M.sh + .5), y = NECK + 9 + up, ex = x + s * Math.sin(a) * 13, ey = y + Math.cos(a) * 13; arms.push({ s, pts: [[x, y], [ex, ey], [ex + s * Math.sin(b) * 12, ey + Math.cos(b) * 12]] }); legs.push({ s, x: CX + s * (M.hip * .5 + .5), y: GROUND - P.leg[i] }); });
  return { M, w, arms, legs, up, neck: NECK + up, waist: WAIST + up, crotch: CROTCH + up, head: { x: CX, y: 71 + up, rx: M.rx, ry: M.ry, top: 71 + up - M.ry, brow: 60 + up } };
}

/* ───────── Painting fur ───────── */
const paleOf = f => mix(f, '#fffaf0', .74), darkOf = f => mix(f, '#2a1a3e', .55);
function paintTail(L, g, a, fur) {
  const y = g.crotch - 6, f = L.main, x = CX + g.M.hip - 2, dk = L.mat(darkOf(fur)), pale = L.mat(a === 'fox' ? '#fff5e8' : paleOf(fur));
  if (a === 'cat') { const pts = []; for (let i = 0; i <= 16; i++) pts.push([x + 4 + Math.sin(i / 4.2) * 9 + i * .4, y + 6 - i * 2.5]); L.tube(pts, 3.6, f.a); for (const i of [5, 9, 13]) L.tube([pts[i], [pts[i][0] + 1, pts[i][1] - 2]], 3.6, dk.a); }
  else if (a === 'fox' || a === 'wolf') { L.tube([[x, y + 8], [x + 9, y + 7]], 6, f.a); L.flat(x + 15, y - 2, 9, 12, f.a); L.flat(x + 17, y - 14, 6, 9, a === 'fox' ? pale.a : dk.a); L.poly([[x + 13, y - 16], [x + 20, y - 27], [x + 22, y - 14]], a === 'fox' ? pale.a : dk.a); for (let i = 0; i < 4; i++) L.poly([[x + 9 + i * 4, y - 9], [x + 11 + i * 4, y - 3 - i % 2 * 2], [x + 13 + i * 4, y - 9]], f.a); }
  else if (a === 'raccoon') { for (let i = 0; i < 10; i++) L.flat(x + 3 + Math.sin(i / 3.2) * 13, y + 8 - i * 4, 7 - (i > 7 ? i - 6 : 0), 4.4, (i >> 1) % 2 ? dk.a : f.a); }
  else if (a === 'bunny') L.ball(x + 3, y + 3, 7, 7, L.mat('#fffaf4'), .3);
  else if (a === 'deer') { L.flat(x + 3, y + 1, 5, 6, f.a); L.flat(x + 4, y + 4, 4, 4, pale.a); }
  else L.ball(x + 2, y + 3, 5.5, 5.5, a === 'panda' ? dk : f);
}
function paintBody(L, g, a, fur) {
  const f = L.main, dk = L.mat('#4b4560'), leg = a === 'panda' || a === 'raccoon' ? L.mat(a === 'panda' ? '#4b4560' : mix(fur, '#2a1a3e', .4)) : a === 'fox' ? L.mat(mix(fur, '#3a2030', .62)) : f;
  for (const q of g.legs) { L.tube([[q.x, g.crotch - 6], [q.x, q.y - 8]], 6, f.a); L.tube([[q.x, q.y - 14], [q.x, q.y - 7]], 6, leg.a); L.flat(q.x + q.s, q.y - 5, 8.6, 5.4, leg.a); for (const d of [-3, 1]) L.rect(q.x + q.s + d, q.y - 4, 1, 3, leg[0]); }
  const l = [], r = []; for (let y = g.neck - 4; y <= g.crotch + 2; y += 2) { const w = g.w(y) - (y > g.crotch - 3 ? 2 : 0); l.unshift([CX - w, y]); r.push([CX + w, y]); } L.poly([...l, ...r], f.a);
  if (a === 'panda') { L.poly([[CX - g.M.sh, g.neck + 4], [CX + g.M.sh, g.neck + 4], [CX + g.M.sh, g.neck + 15], [CX - g.M.sh, g.neck + 15]], dk.a); }
  else L.flat(CX, g.waist - 5, g.M.be - 5, 14, L.mat(a === 'fox' ? '#fff5e8' : paleOf(fur))[2]);
}
const armColor = (a, fur) => a === 'panda' ? '#4b4560' : fur;
function paintArm(L, q) { L.tube(q.pts, 4.6, L.main.a); }
function paintPaw(L, q, a, fur) { const [x, y] = q.pts[2], c = a === 'fox' || a === 'raccoon' ? L.mat(mix(fur, '#3a2030', .6)) : L.main; L.flat(x, y, 5.4, 5.2, c.a); L.rect(x - 2, y + 2, 1, 2, c[0]).rect(x + 1, y + 2, 1, 2, c[0]); }
function paintEars(L, g, a, fur) {
  const { x: X, y: hy, rx, top } = g.head, f = L.main, pink = L.mat('#f7a9b6'), pale = L.mat(paleOf(fur)), dk = L.mat('#4b4560');
  for (const s of [-1, 1]) {
    const x = X + s * (rx - 9);
    if (a === 'cat') { L.poly([[x - s * 9, top + 5], [x + s * 6, top - 14], [x + s * 9, top + 16]], f.a); L.poly([[x - s * 4, top + 4], [x + s * 5, top - 7], [x + s * 6, top + 10]], pink[2]); }
    if (a === 'wolf') { L.poly([[x - s * 9, top + 6], [x + s * 4, top - 19], [x + s * 9, top + 16]], f.a); L.poly([[x - s * 4, top + 4], [x + s * 3, top - 11], [x + s * 6, top + 10]], pale[2]); }
    if (a === 'fox') { L.poly([[x - s * 11, top + 6], [x + s * 6, top - 19], [x + s * 10, top + 17]], f.a); L.poly([[x + s * 1, top - 11], [x + s * 6, top - 19], [x + s * 8, top - 9]], dk.a); L.poly([[x - s * 5, top + 4], [x + s * 4, top - 7], [x + s * 6, top + 10]], L.mat('#fff5e8')[2]); }
    if (a === 'bunny') { const q = X + s * 10; L.flat(q + s * 2, top - 15, 6.5, 20, f.a); L.flat(q + s * 2, top - 14, 3, 14, pink[2]); }
    if (a === 'bear' || a === 'panda') { const e = a === 'panda' ? dk : f; L.flat(x + s * 3, top + 1, 9, 9, e.a); L.flat(x + s * 3, top + 2, 4.6, 4.6, a === 'panda' ? dk[1] : pale[2]); }
    if (a === 'raccoon') { L.flat(x + s * 2, top + 1, 8.5, 9, f.a); L.flat(x + s * 2, top + 2, 4.6, 5.4, dk[1]); }
    if (a === 'deer') { L.poly([[X + s * (rx - 5), top + 9], [X + s * (rx + 13), top + 2], [X + s * (rx + 8), top + 14], [X + s * (rx - 3), top + 18]], f.a); L.poly([[X + s * (rx - 1), top + 10], [X + s * (rx + 9), top + 5], [X + s * (rx + 5), top + 12]], pink[2]); const w = L.mat('#d8b088').a, b = X + s * 9; L.tube([[b, top + 4], [b + s * 3, top - 8], [b + s * 9, top - 17]], 1.6, w); L.tube([[b + s * 3, top - 7], [b - s * 2, top - 14]], 1.4, w); L.tube([[b + s * 5, top - 10], [b + s * 12, top - 10]], 1.3, w); }
  }
}
function paintHead(L, g, a, fur, mood) {
  const { x: X, y: hy, rx, ry } = g.head, f = L.main, pale = L.mat(a === 'fox' ? '#fff5e8' : paleOf(fur)), dk = L.mat(darkOf(fur)), ink = '#2c1b34';
  if (a === 'fox' || a === 'wolf') for (const s of [-1, 1]) for (let i = 0; i < 2; i++) L.poly([[X + s * (rx - 7), hy + 2 + i * 6], [X + s * (rx + 6 - i * 4), hy + 9 + i * 5], [X + s * (rx - 9), hy + 14 + i * 3]], pale.a);
  L.flat(X, hy, rx, ry, f.a); L.flat(X, hy + 5, rx - 1.5, ry - 5, f.a);
  L.atop(() => {
    if (a === 'cat') { for (const d of [-7, 0, 7]) L.rect(X + d - 1, hy - ry, 3, d ? 7 : 10, dk[2]); for (const s of [-1, 1]) for (const d of [1, 6]) L.rect(s < 0 ? X - rx : X + rx - 6, hy + d, 6, 2, dk[2]); }
    if (a === 'fox') for (const s of [-1, 1]) L.flat(X + s * 17, hy + 13, 15, 10, pale[2]);
    if (a === 'wolf') { for (const s of [-1, 1]) L.flat(X + s * 14, hy + 13, 13, 9, pale[2]); L.poly([[X - 5, hy - ry - 1], [X + 5, hy - ry - 1], [X, hy - 3]], dk[2]); }
    if (a === 'raccoon') { L.rect(X - 2, hy - ry, 5, 14, dk[2]); for (const s of [-1, 1]) { L.flat(X + s * 13, hy - 7, 10, 4, pale[2]); L.flat(X + s * 13, hy + 1, 12, 7, dk[2]); L.flat(X + s * 21, hy + 10, 9, 5, pale[2]); } }
    if (a === 'panda') for (const s of [-1, 1]) { L.flat(X + s * 11, hy, 7.5, 7.5, L.mat('#7a7292')[2]); L.flat(X + s * 13, hy + 3, 7, 6, L.mat('#7a7292')[2]); }
    if (a === 'deer') { for (const [x, y] of [[-13, -12], [-6, -15], [8, -14], [15, -10], [1, -11]]) L.rect(X + x, hy + y, 3, 2, pale[3]); L.flat(X, hy + 14, 11, 9, pale[2]); }
  });
  L.flat(X, hy + 9, a === 'bear' || a === 'wolf' || a === 'fox' ? 9 : 7.5, 6, pale[2]); L.flat(X, hy + 7, a === 'bear' ? 8 : 6, 4, pale[3]);
  const nose = a === 'cat' || a === 'bunny' ? '#ec7c94' : ink, big = a === 'bear' || a === 'panda' || a === 'wolf' ? 1 : 0;
  L.flat(X + .5, hy + 5.5, 3 + big, 2, nose); L.rect(X, hy + 7, 1, 3, '#7a4a5c').dot(X - 1, hy + 5, '#ffd9e0');
  if (mood === 'wow') L.flat(X + .5, hy + 12, 2.5, 3, '#7a3048'); else { L.rect(X - 4, hy + 9, 1, 1, '#7a4a5c').rect(X - 3, hy + 10, 3, 1, '#7a4a5c').rect(X + 1, hy + 10, 3, 1, '#7a4a5c').rect(X + 4, hy + 9, 1, 1, '#7a4a5c'); if (mood === 'happy') L.rect(X - 1, hy + 11, 3, 3, '#e0607c').rect(X - 1, hy + 11, 3, 1, '#7a3048'); }
  for (const s of [-1, 1]) {
    const x = X + s * 11 - 3, y = hy - 4, line = a === 'panda' || a === 'raccoon' ? '#fff6ee' : ink;
    if (mood === 'happy') L.rect(x, y + 4, 1, 2, line).rect(x + 1, y + 2, 1, 3, line).rect(x + 2, y + 1, 3, 2, line).rect(x + 5, y + 2, 1, 3, line).rect(x + 6, y + 4, 1, 2, line);
    else if (mood === 'blink') L.rect(x, y + 5, 7, 1, line).rect(x + 1, y + 6, 5, 1, line);
    else {
      const iris = { cat: '#58b86c', wolf: '#e0a030', fox: '#c87828', bunny: '#c8607c', raccoon: '#5a8ad0' }[a] || '#8a5c3c';
      L.rect(x + 1, y, 5, 9, ink).rect(x, y + 1, 7, 7, ink).rect(x + 1, y + 5, 5, 3, iris).rect(x + 2, y + 6, 3, 2, mix(iris, '#ffffff', .4)).rect(x + 2, y + 3, 3, 3, ink).rect(x + 1, y + 2, 2, 3, '#ffffff').rect(x + 4, y + 6, 1, 1, '#ffffff');
    }
    L.flat(X + s * 18, hy + 7, 4, 2.4, mix(fur, '#ff7f9c', .5));
  }
  if (a === 'cat') for (const s of [-1, 1]) for (const d of [0, 4]) L.rect(s < 0 ? X - rx - 3 : X + rx - 5, hy + 8 + d, 9, 1, '#fffaf2');
}

/* ───────── Putting a whole model together ───────── */
// look = { animal, fur (0 to 3), wear: { hat: { id, c, p }, top: ..., shoes: ... } }
const lookBox = new Map();
const lookKey = (l, pose, mood) => l.animal + l.fur + pose + mood + Object.keys(l.wear).sort().map(k => l.wear[k] ? k + l.wear[k].id + l.wear[k].c + l.wear[k].p : '').join('|');
function drawModel(look, pose = 'stand', mood = '') {
  const key = lookKey(look, pose, mood); if (lookBox.has(key)) return lookBox.get(key);
  const h = look.wear.hand && itemOf(look.wear.hand.id), g = body(look.animal, pose, h && !h.front), a = look.animal, fur = g.M.furs[look.fur] || g.M.furs[0], out = new Px(MW, MH), wear = look.wear, put = L => out.g.drawImage(L.finish(), 0, 0), skin = (fn, c = fur) => { const L = new Layer(c); fn(L); put(L); };
  const dress = (slot, part = 'paint', extra) => { const w = wear[slot], o = w && itemOf(w.id); if (!o || !o[part]) return; const L = new Layer(hue(w.c), w.p); o[part](kitFor(L, g, w.c, o, extra)); put(L); };
  const low = wear.shoes && !(itemOf(wear.shoes.id) || {}).boot;
  dress('back'); skin(L => paintTail(L, g, a, fur)); skin(L => paintBody(L, g, a, fur)); if (low) dress('shoes');
  dress('bottom'); dress('full', 'under'); if (!low) dress('shoes'); dress('top'); dress('full'); dress('back', 'straps');
  g.arms.forEach((q, i) => { skin(L => paintArm(L, q, a, fur), armColor(a, fur)); for (const s of ['top', 'full']) dress(s, 'sleeve', q); if (i === 1) dress('hand'); skin(L => paintPaw(L, q, a, fur), armColor(a, fur)); });
  dress('neck'); dress('hat', 'behind'); skin(L => paintEars(L, g, a, fur)); skin(L => paintHead(L, g, a, fur, mood)); dress('face'); dress('hat');
  if (lookBox.size > 420) lookBox.delete(lookBox.keys().next().value); lookBox.set(key, out.c); return out.c;
}
