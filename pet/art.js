'use strict';
/* Pixel Pet pictures: draws the pets, their outfits, yard decorations and visitors on little canvases. */

// ── Drawing helpers ───────────────────────────────────
const box = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
// A round blob made of whole pixels
function blob(g, cx, cy, rx, ry, c) {
  g.fillStyle = c;
  for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) {
    const half = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2)), x0 = Math.round(cx - half), x1 = Math.round(cx + half);
    if (x1 > x0) g.fillRect(x0, y, x1 - x0, 1);
  }
}
// A new canvas, w by h art pixels, shown `scale` times bigger
function pictureCanvas(w, h, scale, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  c.style.width = w * scale + 'px'; c.style.height = h * scale + 'px';
  draw(c.getContext('2d'));
  return c;
}

// ── Pets ──────────────────────────────────────────────
// The cat's pixels used to be drawn 4 times bigger than the other animals, so it hung off the bottom
// of the yard. Cats are still the biggest pets, but now you can see the whole cat.
const CAT_SCALE = { baby: 8, teen: 9, adult: 9 };
const HAT_ROOM = 7;                    // empty rows above the pet, so hats fit

// Turns a sprite's "Xpx Ypx COLOR" list into pixels
function spritePixels(type, color, stage, sleeping) {
  const s = getSprite(type, color, stage, sleeping);
  const list = s.boxShadow.split(',').map(t => { const [x, y, c] = t.trim().split(' '); return { x: parseInt(x), y: parseInt(y), c }; });
  return { list, w: Math.max(...list.map(p => p.x)) + 1, h: Math.max(...list.map(p => p.y)) + 1, scale: type === 'cat' ? CAT_SCALE[stage] : s.scale };
}

// Finds the head, eyes and neck of any animal, so outfits sit in the right place
const anchorCache = {};
function petAnchors(type, stage) {
  const key = type + stage;
  if (anchorCache[key]) return anchorCache[key];
  const { list } = spritePixels(type, { base: 'B', dark: 'D', light: 'L' }, stage, false);
  const at = (x, y) => list.find(p => p.x === x && p.y === y);
  const eyeY = Math.min(...list.filter(p => p.c === '#222').map(p => p.y));
  const eyes = list.filter(p => p.y === eyeY && (p.c === '#222' || p.c === '#ffffff')).map(p => p.x);
  const row = list.filter(p => p.y === eyeY).map(p => p.x), left = Math.min(...row), right = Math.max(...row), cx = (left + right) / 2;
  let top = 0; while (!at(Math.floor(cx), top)) top++;
  // The neck is where the darker body starts
  let neck = eyeY + 2; while (neck < 14 && !(at(Math.floor(cx), neck) && at(Math.floor(cx), neck).c === 'D')) neck++;
  return anchorCache[key] = { cx, top, eyeY, eyes, left, right, neck, size: stage === 'baby' ? 5 : stage === 'teen' ? 7 : 8 };
}

// Puts a pet's picture inside el. wear = { head, face, neck } outfit ids. scale is optional.
function paintPet(el, type, color, stage, sleeping, wear, scale) {
  const s = spritePixels(type, color, stage, sleeping), k = scale || s.scale;
  el.innerHTML = '';
  el.style.width = s.w * k + 'px'; el.style.height = s.h * k + 'px';
  el.style.marginTop = wear && wear.head ? 5 * k + 'px' : '';
  const c = pictureCanvas(s.w, s.h + HAT_ROOM, k, g => {
    g.translate(0, HAT_ROOM);
    s.list.forEach(p => box(g, p.x, p.y, 1, 1, p.c));
    if (!wear) return;
    const a = petAnchors(type, stage);
    ['neck', 'face', 'head'].forEach(spot => { const o = OUTFITS[wear[spot]]; if (o) o.draw(g, a); });
  });
  c.style.position = 'absolute'; c.style.left = 0; c.style.bottom = 0;
  el.appendChild(c);
}

// ── Outfits ───────────────────────────────────────────
// One row of a hat: n pixels wide, in the middle of the head, `up` pixels above the top of it
const hatRow = (g, a, up, n, c) => box(g, a.cx - n / 2 + 0.5, a.top - up, n, 1, c);
// A band around the neck
const band = (g, a, c, dark) => { const n = a.size + 1 - (a.size + 1 + Math.round(a.cx * 2 + 1)) % 2, x = a.cx - n / 2 + 0.5; box(g, x, a.neck, n, 1, c); box(g, x, a.neck, 1, 1, dark); box(g, x + n - 1, a.neck, 1, 1, dark); return { x, n }; };
function lenses(g, a, lens, frame, thick) {
  const mid = a.eyes.filter(x => x < a.cx), other = a.eyes.filter(x => x > a.cx);
  [mid, other].forEach(e => { if (!e.length) return; const x0 = Math.min(...e) - 1, x1 = Math.max(...e) + 1;
    box(g, x0, a.eyeY - 1, x1 - x0 + 1, 1, frame); box(g, x0, a.eyeY + 1, x1 - x0 + 1, 1, frame); box(g, x0, a.eyeY, 1, 1, frame); box(g, x1, a.eyeY, 1, 1, frame);
    if (lens) { box(g, x0 + 1, a.eyeY, x1 - x0 - 1, 1, lens); if (thick) box(g, x0 + 1, a.eyeY, 1, 1, '#7fa3c4'); } });
  if (mid.length && other.length) { const x0 = Math.max(...mid) + 1, x1 = Math.min(...other) - 1; if (x1 >= x0) box(g, x0, a.eyeY - 1, x1 - x0 + 1, 1, frame); }
}
// Thin glasses: just the sides, the bottoms and a little bridge, so you can still see the eyes
function roundGlasses(g, a, c) {
  [a.eyes.filter(x => x < a.cx), a.eyes.filter(x => x > a.cx)].forEach(e => {
    if (!e.length) return;
    const x0 = Math.min(...e) - 1, x1 = Math.max(...e) + 1;
    box(g, x0, a.eyeY, 1, 1, c); box(g, x1, a.eyeY, 1, 1, c); box(g, x0 + 1, a.eyeY + 1, x1 - x0 - 1, 1, c); box(g, x0 + 1, a.eyeY - 1, x1 - x0 - 1, 1, c);
  });
}
const OUTFITS = {
  flowers: { name: 'Flower crown', spot: 'head', cost: 15, draw(g, a) { const n = a.size, x = a.cx - n / 2 + 0.5; hatRow(g, a, 0, n, '#3f8a3a'); for (let i = 0; i < n; i++) box(g, x + i, a.top - (i % 2 ? 0 : 1), 1, 1, ['#ff85a2', '#fff3c4', '#ffd23f', '#ffffff'][i % 4]); } },
  bow:     { name: 'Big bow', spot: 'head', cost: 15, draw(g, a) { const s = Math.floor(a.size / 3), m = a.cx % 1 ? 2 : 1, x = a.cx - m / 2 + 0.5; for (let i = 1; i <= s; i++) { box(g, x - i, a.top - 1 - Math.floor(i / 2), 1, 1 + Math.floor(i / 2) * 2, i % 2 ? '#e0483e' : '#c23028'); box(g, x + m - 1 + i, a.top - 1 - Math.floor(i / 2), 1, 1 + Math.floor(i / 2) * 2, i % 2 ? '#e0483e' : '#c23028'); } box(g, x, a.top - 1, m, 1, '#8f1f1c'); } },
  party:   { name: 'Party hat', spot: 'head', cost: 25, draw(g, a) { const n = a.size - 1, c = ['#ffd23f', '#3fa7d6', '#ff6b6b']; for (let i = 0; n - 2 * i > 0; i++) hatRow(g, a, i, n - 2 * i + (a.cx % 1 ? 1 : 0) - (n % 2 === (a.cx % 1 ? 1 : 0) ? 0 : 1) || 1, c[i % 3]); hatRow(g, a, Math.ceil(n / 2), a.cx % 1 ? 2 : 1, '#ffffff'); } },
  woolly:  { name: 'Woolly hat', spot: 'head', cost: 30, draw(g, a) { const n = a.size; hatRow(g, a, 0, n, '#f3e9d8'); hatRow(g, a, 1, n - 0, '#c8553d'); hatRow(g, a, 2, n - 2, '#c8553d'); for (let i = 0; i < n; i += 2) box(g, a.cx - n / 2 + 0.5 + i, a.top - 1, 1, 1, '#e8b04a'); if (n > 5) hatRow(g, a, 3, n - 4, '#a8412c'); hatRow(g, a, n > 5 ? 4 : 3, a.cx % 1 ? 2 : 1, '#f3e9d8'); } },
  cowboy:  { name: 'Cowboy hat', spot: 'head', cost: 40, draw(g, a) { const n = a.size; hatRow(g, a, 0, n + 2, '#8a5a2b'); box(g, a.cx - n / 2 - 0.5, a.top - 1, 1, 1, '#a87038'); box(g, a.cx + n / 2 + 0.5, a.top - 1, 1, 1, '#a87038'); hatRow(g, a, 1, n - 2, '#4a2e14'); hatRow(g, a, 2, n - 2, '#a87038'); hatRow(g, a, 3, n - 2, '#a87038'); hatRow(g, a, 3, a.cx % 1 ? 2 : 1, '#8a5a2b'); } },
  crown:   { name: 'Golden crown', spot: 'head', cost: 120, draw(g, a) { const n = a.size - (a.size > 5 ? 2 : 0), x = a.cx - n / 2 + 0.5; hatRow(g, a, 0, n, '#d99a1c'); hatRow(g, a, 1, n, '#ffd23f'); for (let i = 0; i < n; i++) if (i === 0 || i === n - 1 || i === Math.floor((n - 1) / 2) || i === Math.ceil((n - 1) / 2)) box(g, x + i, a.top - 2, 1, 1, '#fff0a0'); hatRow(g, a, 1, a.cx % 1 ? 2 : 1, '#e0483e'); } },
  round:   { name: 'Reading glasses', spot: 'face', cost: 20, draw(g, a) { roundGlasses(g, a, '#ffd23f'); } },
  shades:  { name: 'Cool sunglasses', spot: 'face', cost: 35, draw(g, a) { lenses(g, a, '#26334d', '#101018', true); } },
  bandana: { name: 'Red bandana', spot: 'neck', cost: 15, draw(g, a) { const b = band(g, a, '#d8392f', '#a3231d'); for (let i = 1; b.n - 2 * i > 0 && i < 4; i++) box(g, b.x + i, a.neck + i, b.n - 2 * i, 1, i === 1 ? '#d8392f' : '#c02c24'); box(g, b.x + 2, a.neck + 1, 1, 1, '#ffffff'); if (b.n > 5) box(g, b.x + b.n - 3, a.neck + 1, 1, 1, '#ffffff'); } },
  bell:    { name: 'Bell collar', spot: 'neck', cost: 25, draw(g, a) { band(g, a, '#2f7f8f', '#1f5866'); const n = a.cx % 1 ? 2 : 1; box(g, a.cx - n / 2 + 0.5, a.neck + 1, n, 1, '#ffd23f'); if (n > 1) box(g, a.cx - 0.5, a.neck + 2, 2, 1, '#c98a16'); } },
  scarf:   { name: 'Cozy scarf', spot: 'neck', cost: 30, draw(g, a) { const b = band(g, a, '#e8b04a', '#c98a2a'); for (let i = 1; i < b.n; i += 2) box(g, b.x + i, a.neck, 1, 1, '#4f8a5b'); const w = a.size > 5 ? 2 : 1; for (let i = 1; i <= (a.size > 5 ? 4 : 2); i++) box(g, b.x + b.n - w - 1, a.neck + i, w, 1, i % 2 ? '#e8b04a' : '#4f8a5b'); } },
};

// ── Yard decorations ──────────────────────────────────
// w, h = size in art pixels. x, y = where its feet first stand in the yard (percent).
const THINGS = {
  ball:   { name: 'Bouncy ball', cost: 20, use: 'Playing gives 1 extra coin', w: 12, h: 13, x: 28, y: 61, draw(g) { blob(g, 6, 12, 5, 1, 'rgba(20,50,10,.35)'); blob(g, 6, 6, 5.5, 5.5, '#8f1f1c'); blob(g, 6, 5.7, 5, 5, '#e0483e'); blob(g, 6, 6, 2, 5, '#fff3dc'); blob(g, 4, 3.5, 1.5, 1.5, '#ff9a8a'); } },
  bowl:   { name: 'Big food bowl', cost: 25, use: 'Feeding gives 1 extra coin', w: 20, h: 13, x: 39, y: 57, draw(g) { blob(g, 10, 12, 9, 1, 'rgba(20,50,10,.35)'); blob(g, 10, 4.5, 7, 3, '#6b4226'); [[6, 3], [9, 2], [12, 3], [8, 4], [11, 5]].forEach(([x, y]) => { box(g, x, y, 2, 2, '#a8703c'); box(g, x, y, 1, 1, '#d09a58'); }); for (let i = 0; i < 6; i++) box(g, 2 - Math.floor(i / 3), 6 + i, 16 + 2 * Math.floor(i / 3), 1, i ? '#2f7f8f' : '#58b3c2'); box(g, 1, 11, 18, 1, '#1f5866'); box(g, 9, 8, 2, 2, '#fff3dc'); box(g, 8, 7, 1, 1, '#fff3dc'); box(g, 11, 7, 1, 1, '#fff3dc'); } },
  leash:  { name: 'Comfy leash', cost: 30, use: 'Walks give 3 extra coins', carried: true, w: 16, h: 14, draw(g) { g.strokeStyle = '#c8553d'; for (let i = 0; i < 12; i++) box(g, 2 + i, Math.round(6 + 4 * Math.sin(i / 2)), 2, 2, '#c8553d'); box(g, 11, 1, 4, 1, '#7a2f20'); box(g, 11, 1, 1, 5, '#7a2f20'); box(g, 14, 1, 1, 5, '#7a2f20'); box(g, 1, 6, 2, 3, '#ffd23f'); } },
  flowerbed: { name: 'Flower bed', cost: 30, use: 'Butterflies come to your yard', w: 30, h: 17, x: 80, y: 60, draw(g) { blob(g, 15, 14, 14.5, 3, '#4a2e14'); blob(g, 15, 13, 13.5, 2.5, '#6b4226'); [[4, 6, '#ff85a2'], [9, 3, '#ffd23f'], [14, 6, '#ffffff'], [19, 3, '#ff6b6b'], [24, 6, '#ffb347']].forEach(([x, y, c]) => { box(g, x, y + 2, 1, 10 - y / 2, '#3a8c3a'); box(g, x + 1, y + 5, 2, 1, '#57ad4b'); box(g, x - 2, y, 5, 1, c); box(g, x, y - 2, 1, 5, c); box(g, x - 1, y - 1, 3, 3, c); box(g, x, y, 1, 1, '#a85a10'); }); for (let i = 0; i < 9; i++) box(g, 1 + i * 3, 14 + (i > 0 && i < 8 ? 1 : 0), 2, 2, i % 2 ? '#a9a59c' : '#8a867e'); } },
  pinwheel: { name: 'Pinwheel', cost: 35, use: 'Spins colors in the breeze', w: 17, h: 26, x: 20, y: 54, draw(g) { blob(g, 8, 25, 3, 1, 'rgba(20,50,10,.35)'); box(g, 8, 8, 1, 17, '#d8c8a8'); for (let i = 0; i < 7; i++) { box(g, 8 - i, 8 - 7 + i, 1, 7 - i, '#e0483e'); box(g, 8, 8 - i - 0, i, 1, '#ffd23f'); box(g, 8, 8 + i, 7 - i, 1, '#3fa7d6'); box(g, 8 - i, 9, 1, i, '#f3f0e4'); } box(g, 7, 7, 3, 3, '#fff3dc'); box(g, 8, 8, 1, 1, '#7a5230'); } },
  picnic: { name: 'Picnic blanket', cost: 40, use: 'Wishes give 3 extra coins', flat: true, w: 36, h: 18, x: 62, y: 72, draw(g) { for (let y = 0; y < 16; y++) for (let x = 0; x < 32; x++) { const c = ((x >> 2) + (y >> 1)) % 2; box(g, x + 4 - Math.floor(y / 4), y + 1, 1, 1, c ? '#fff3dc' : '#d8392f'); } box(g, 1, 17, 32, 1, '#a3231d'); box(g, 7, 3, 9, 6, '#a8703c'); box(g, 7, 3, 9, 1, '#d09a58'); box(g, 7, 6, 9, 1, '#8a5a2b'); box(g, 10, 1, 3, 1, '#8a5a2b'); blob(g, 23, 9, 4, 2, '#ffffff'); box(g, 21, 7, 4, 2, '#e8b04a'); box(g, 22, 6, 2, 1, '#ff85a2'); } },
  bath:   { name: 'Bird bath', cost: 45, use: 'Visitors come twice as often', w: 22, h: 24, x: 50, y: 54, draw(g) { blob(g, 11, 23, 7, 1, 'rgba(20,50,10,.35)'); blob(g, 11, 21, 6, 2, '#8a867e'); box(g, 9, 10, 4, 11, '#a9a59c'); box(g, 9, 10, 1, 11, '#c9c5bb'); box(g, 12, 10, 1, 11, '#7a766e'); blob(g, 11, 8, 10.5, 3.5, '#8a867e'); blob(g, 11, 7, 10.5, 3, '#c9c5bb'); blob(g, 11, 7, 8.5, 2, '#58b3e0'); box(g, 7, 6, 4, 1, '#c8efff'); box(g, 15, 1, 4, 3, '#8b5e3c'); box(g, 14, 2, 1, 1, '#e8a317'); box(g, 15, 1, 1, 1, '#222'); box(g, 16, 3, 3, 1, '#d8a070'); box(g, 19, 1, 2, 1, '#6b3f1f'); box(g, 16, 4, 1, 1, '#e8a317'); } },
  lantern: { name: 'Glowing lantern', cost: 50, use: 'Rare visitors come more often', w: 14, h: 28, x: 90, y: 55, draw(g) { blob(g, 7, 27, 4, 1, 'rgba(20,50,10,.35)'); box(g, 6, 12, 2, 15, '#4a4a55'); box(g, 4, 26, 6, 1, '#33333c'); blob(g, 7, 7, 6.5, 6.5, 'rgba(255,220,110,.35)'); box(g, 3, 3, 8, 9, '#33333c'); box(g, 4, 4, 6, 7, '#ffd23f'); box(g, 5, 5, 3, 5, '#fff3c4'); box(g, 2, 2, 10, 1, '#4a4a55'); box(g, 5, 0, 4, 2, '#4a4a55'); } },
  house:  { name: 'Pet house', cost: 60, use: 'Pets finish sleeping in 40 seconds', w: 34, h: 32, x: 8, y: 58, draw(g) { blob(g, 17, 31, 16, 1, 'rgba(20,50,10,.35)'); box(g, 4, 14, 26, 17, '#c9925a'); for (let y = 17; y < 31; y += 4) box(g, 4, y, 26, 1, '#a8703c'); box(g, 28, 14, 2, 17, '#a8703c'); for (let i = 0; i < 15; i++) { box(g, 16 - i, i + 1, 2 + 2 * i, 1, i % 4 === 3 ? '#8f1f1c' : '#c8453a'); box(g, 16 - i, i + 1, 2, 1, '#e8776a'); } blob(g, 17, 21, 6, 6, '#7a4a22'); box(g, 11, 21, 12, 10, '#7a4a22'); blob(g, 17, 21, 5, 5, '#2e1a0c'); box(g, 12, 21, 10, 10, '#2e1a0c'); box(g, 13, 28, 8, 3, '#e8b04a'); blob(g, 17, 11, 2.5, 2.5, '#fff3dc'); box(g, 16, 10, 2, 2, '#e0483e'); } },
  fountain: { name: 'Sparkly fountain', cost: 90, use: 'Every level up gives 5 extra coins', w: 40, h: 34, x: 70, y: 56, draw(g) { blob(g, 20, 32, 19, 1.5, 'rgba(20,50,10,.35)'); blob(g, 20, 27, 19, 5, '#8a867e'); blob(g, 20, 25, 19, 4.5, '#c9c5bb'); blob(g, 20, 25, 16.5, 3.5, '#3a92c8'); box(g, 18, 12, 4, 14, '#a9a59c'); box(g, 18, 12, 1, 14, '#dedad0'); blob(g, 20, 13, 9, 2.5, '#a9a59c'); blob(g, 20, 12, 9, 2, '#dedad0'); blob(g, 20, 12, 7, 1.2, '#58b3e0'); box(g, 19, 3, 2, 9, '#c8efff'); [[16, 4], [23, 4], [14, 7], [25, 7], [17, 2], [22, 2], [10, 15], [29, 15], [9, 19], [30, 19], [10, 22], [29, 22]].forEach(([x, y]) => box(g, x, y, 1, 2, '#dff6ff')); box(g, 8, 24, 6, 1, '#c8efff'); box(g, 25, 26, 6, 1, '#c8efff'); } },
};

// ── Surprise visitors (they walk to the right) ────────
const VISITORS = {
  hedgehog: { name: 'Hedgehog', coins: 4, w: 18, h: 12, draw(g) { blob(g, 8, 6, 7.5, 5.5, '#5a4030'); for (let y = 1; y < 10; y += 2) for (let x = 2 + y % 4 / 2; x < 12; x += 3) box(g, x, y, 1, 2, '#a08468'); box(g, 11, 5, 5, 5, '#d8b48c'); box(g, 16, 7, 2, 1, '#222'); box(g, 13, 6, 1, 1, '#222'); box(g, 10, 3, 2, 2, '#d8b48c'); box(g, 4, 10, 2, 2, '#c09468'); box(g, 11, 10, 2, 2, '#c09468'); } },
  turtle:   { name: 'Turtle', coins: 5, w: 22, h: 12, draw(g) { blob(g, 9, 6, 8, 5, '#4a6b32'); blob(g, 9, 5, 6.5, 3.5, '#6f9445'); [[4, 4], [8, 2], [12, 4], [8, 6]].forEach(([x, y]) => box(g, x, y, 3, 2, '#8fb45c')); box(g, 1, 9, 16, 1, '#d8c080'); box(g, 16, 4, 5, 4, '#a8a860'); box(g, 19, 5, 1, 1, '#222'); box(g, 15, 7, 3, 2, '#a8a860'); box(g, 3, 10, 3, 2, '#8a8a48'); box(g, 12, 10, 3, 2, '#8a8a48'); } },
  raccoon:  { name: 'Raccoon with a snack', coins: 6, w: 24, h: 16, draw(g) { for (let i = 0; i < 6; i++) box(g, i, 5 + (i < 2 ? -1 : 0), 1, 4, i % 2 ? '#2e2e34' : '#9a9aa2'); blob(g, 11, 9, 6, 4.5, '#83838c'); box(g, 13, 2, 9, 8, '#9a9aa2'); box(g, 13, 0, 2, 2, '#5a5a62'); box(g, 20, 0, 2, 2, '#5a5a62'); box(g, 14, 4, 8, 2, '#2e2e34'); box(g, 15, 4, 1, 1, '#ffffff'); box(g, 19, 4, 1, 1, '#ffffff'); box(g, 15, 6, 6, 3, '#e8e8ec'); box(g, 17, 6, 2, 1, '#222'); box(g, 7, 13, 2, 3, '#2e2e34'); box(g, 13, 13, 2, 3, '#2e2e34'); box(g, 19, 9, 5, 3, '#e8b04a'); box(g, 19, 10, 5, 1, '#8a4a20'); } },
  capybara: { name: 'Capybara with an orange', coins: 25, rare: true, w: 28, h: 22, draw(g) { blob(g, 11, 12, 11, 6, '#8a6238'); blob(g, 11, 10.5, 9.5, 4, '#a5784a'); box(g, 16, 6, 11, 9, '#a5784a'); box(g, 24, 9, 4, 6, '#7a5230'); box(g, 26, 9, 1, 1, '#3a2412'); box(g, 21, 8, 2, 1, '#222'); box(g, 16, 5, 2, 2, '#7a5230'); box(g, 5, 17, 3, 5, '#6b4826'); box(g, 15, 17, 3, 5, '#6b4826'); box(g, 10, 17, 2, 4, '#5a3c20'); blob(g, 21, 3.5, 2.5, 2.5, '#f08a1c'); box(g, 20, 2, 1, 1, '#ffc070'); box(g, 21, 0, 1, 2, '#3f8a3a'); box(g, 22, 0, 2, 1, '#57ad4b'); } },
};

// ── Small pictures ────────────────────────────────────
const drawCoin = g => { blob(g, 5, 4.5, 5, 4.5, '#b87410'); blob(g, 5, 4.5, 4, 3.8, '#ffd23f'); box(g, 4, 2, 2, 5, '#d99a1c'); box(g, 2, 2, 1, 3, '#fff0a0'); };
const drawHeart = g => { ['0110110', '1111111', '1211111', '0111110', '0011100', '0001000'].forEach((r, y) => [...r].forEach((c, x) => +c && box(g, x, y, 1, 1, c === '2' ? '#ffd0d8' : '#ff5a78'))); };
const drawBush = g => { blob(g, 15, 21, 14, 1, 'rgba(20,50,10,.35)'); blob(g, 7, 14, 7, 7, '#1e6b1e'); blob(g, 23, 14, 7, 7, '#1e6b1e'); blob(g, 15, 12, 10, 9, '#267326'); blob(g, 14, 9, 8, 6, '#2d8b2d'); blob(g, 7, 12, 5, 4, '#2d8b2d'); blob(g, 23, 12, 5, 4, '#2d8b2d'); blob(g, 12, 6, 4, 2.5, '#48b848'); [[6, 10], [11, 13], [18, 7], [23, 11], [16, 15], [8, 17], [25, 16]].forEach(([x, y]) => { box(g, x, y, 2, 1, '#55cc55'); box(g, x + 1, y + 1, 1, 1, '#1a5c1a'); }); box(g, 19, 11, 2, 2, '#e0483e'); box(g, 5, 14, 2, 2, '#e0483e'); box(g, 12, 17, 2, 2, '#e0483e'); };
const drawWish = { feed: g => { blob(g, 5, 6, 4, 3, '#a8703c'); box(g, 2, 3, 6, 2, '#d09a58'); box(g, 0, 6, 10, 3, '#2f7f8f'); }, play: THINGS.ball.draw, sleep: g => { box(g, 1, 1, 6, 1, '#3a6fb0'); box(g, 5, 2, 1, 1, '#3a6fb0'); box(g, 4, 3, 1, 1, '#3a6fb0'); box(g, 3, 4, 1, 1, '#3a6fb0'); box(g, 1, 5, 6, 1, '#3a6fb0'); box(g, 7, 6, 3, 1, '#3a6fb0'); box(g, 8, 7, 1, 1, '#3a6fb0'); box(g, 7, 8, 3, 1, '#3a6fb0'); }, walk: g => { [[0, 4], [2, 1], [6, 1], [8, 4]].forEach(([x, y]) => box(g, x, y, 2, 3, '#7a5230')); box(g, 3, 6, 4, 5, '#7a5230'); box(g, 2, 8, 6, 3, '#7a5230'); } };

// ── The logo: a kitten in the sunny yard with a heart ──
function drawLogo(g) {
  box(g, 2, 0, 28, 32, '#8fd0f0'); box(g, 0, 2, 32, 28, '#8fd0f0'); box(g, 1, 1, 30, 30, '#8fd0f0');
  box(g, 1, 19, 30, 12, '#78c850'); box(g, 0, 19, 32, 11, '#78c850'); box(g, 2, 25, 28, 7, '#60a840'); box(g, 0, 25, 32, 5, '#60a840');
  for (let x = 1; x < 32; x += 5) { box(g, x, 12, 3, 9, '#d4b070'); box(g, x, 11, 2, 1, '#e8cc90'); } box(g, 0, 14, 32, 1, '#c8a060'); box(g, 0, 18, 32, 1, '#c8a060');
  const s = spritePixels('cat', ANIMALS.cat.colors[0], 'adult', false), on = (x, y) => s.list.some(p => p.x === x && p.y === y);
  g.fillStyle = '#5a2c10'; s.list.forEach(p => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if (!on(p.x + a, p.y + b)) g.fillRect(8 + p.x + a, 14 + p.y + b, 1, 1); }));
  s.list.forEach(p => box(g, 8 + p.x, 14 + p.y, 1, 1, p.c));
  g.save(); g.translate(12, 4); drawHeart(g); g.restore();
  [[3, 27, '#ff85a2'], [27, 23, '#ffd23f'], [28, 29, '#ffffff']].forEach(([x, y, c]) => { box(g, x - 1, y, 3, 1, c); box(g, x, y - 1, 1, 3, c); });
}
