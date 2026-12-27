'use strict';
/* Pancake Tower, part 1: everything you can cook with, wear or buy, and how it is painted. */
const CH = 15;                                   // how tall one pancake is

// Things with cost 0 are yours from the start
const FLAVORS = [
  { id: 'plain', name: 'Classic', cost: 0, c: ['#f0b060', '#ffd592', '#b8702f'], cream: '#ffe6b8' },
  { id: 'choco', name: 'Chocolate', cost: 0, c: ['#8a5030', '#b07048', '#54301c'], cream: '#d9a878' },
  { id: 'blue', name: 'Blueberry', cost: 0, c: ['#a898ec', '#cfc6ff', '#6656b0'], cream: '#e8e2ff', dots: '#4a3aa0' },
  { id: 'pink', name: 'Strawberry', cost: 20, c: ['#ff9ec0', '#ffc8dc', '#d9608a'], cream: '#ffe4ee', dots: '#d0405f' },
  { id: 'green', name: 'Green tea', cost: 25, c: ['#9ccc6c', '#c8ea9c', '#5f8f40'], cream: '#eaf8d0' },
  { id: 'rainbow', name: 'Rainbow', cost: 45, c: ['#ffb25e', '#ffe07a', '#c070d0'], cream: '#8fdcf0', stripes: ['#ff7a8a', '#ffb25e', '#ffe66d', '#8fdc8a', '#7fc0f4', '#c090f0'] },
];
const TOPPINGS = [
  { id: 'butter', name: 'Butter', cost: 0 }, { id: 'syrup', name: 'Syrup', cost: 0 }, { id: 'strawberry', name: 'Strawberry', cost: 0 },
  { id: 'cream', name: 'Whipped cream', cost: 15 }, { id: 'banana', name: 'Banana', cost: 15 }, { id: 'cherry', name: 'Cherries', cost: 20 }, { id: 'stardust', name: 'Star sprinkles', cost: 30 },
];
const CHEFS = [
  { id: 'cat', name: 'Cat', cost: 0, look: { animal: 'cat', fur: 'orange', pattern: 'tabby' }, cheer: 'meow' },
  { id: 'wolf', name: 'Wolf', cost: 0, look: { animal: 'wolf', fur: 'grey' }, cheer: 'howl' },
  { id: 'bunny', name: 'Bunny', cost: 0, look: { animal: 'bunny', fur: 'cream' }, cheer: 'yip' },
  { id: 'fox', name: 'Fox', cost: 30, look: { animal: 'fox', fur: '#e8803c' }, cheer: 'yip' },
  { id: 'bear', name: 'Bear', cost: 35, look: { animal: 'bear', fur: 'brown' }, cheer: 'yip' },
  { id: 'deer', name: 'Deer', cost: 40, look: { animal: 'deer', fur: '#c08a5a' }, cheer: 'yip' },
  { id: 'nightcat', name: 'Midnight cat', cost: 50, look: { animal: 'cat', fur: 'black' }, cheer: 'meow' },
];
const CAPS = [{ id: 'chef', name: 'Chef hat', cost: 0 }, { id: 'none', name: 'No hat', cost: 0 }, { id: 'bow', name: 'Pink bow', cost: 10 }, { id: 'leaf', name: 'Leaf crown', cost: 15 }, { id: 'flowers', name: 'Flower crown', cost: 15 }, { id: 'mushroom', name: 'Mushroom hat', cost: 20 }, { id: 'witch', name: 'Witch hat', cost: 25 }];
const APRONS = [{ id: 'red', name: 'Red apron', cost: 0, c: '#e8607a' }, { id: 'sky', name: 'Blue apron', cost: 8, c: '#5fa8e8' }, { id: 'leafy', name: 'Green apron', cost: 8, c: '#5fb870' }, { id: 'violet', name: 'Purple apron', cost: 12, c: '#9a70d8' }, { id: 'gold', name: 'Golden apron', cost: 25, c: '#f5c040' }];
const KITCHENS = [
  { id: 'cottage', name: 'Cozy cottage', cost: 0, wall: ['#ffd8b0', '#ffe4c4'], trim: '#c98a56', wood: '#a8623c', cloth: ['#ff9ab0', '#fff0f0'], view: 'hills', drape: '#ff8fa8' },
  { id: 'beach', name: 'Beach hut', cost: 40, wall: ['#a8e0e8', '#c4eef0'], trim: '#e8c890', wood: '#c89a64', cloth: ['#6fc0dc', '#f4fcff'], view: 'sea', drape: '#ffd27a' },
  { id: 'cabin', name: 'Snowy cabin', cost: 40, wall: ['#9a6844', '#8a5a3a'], logs: true, trim: '#6b4030', wood: '#7a4a30', cloth: ['#c84a50', '#f4e8dc'], view: 'snow', drape: '#c84a50' },
  { id: 'space', name: 'Space station', cost: 80, wall: ['#5a608c', '#666c9c'], trim: '#a8b4e0', wood: '#4c5280', cloth: ['#7fe0d8', '#3c4270'], view: 'space', drape: '#9a7fe0' },
  // These are earned by playing, not bought. goal says how.
  { id: 'treehouse', name: 'Treehouse', cost: 0, goal: { day: 5 }, wall: ['#b88a58', '#c69a66'], trim: '#6f9a4a', wood: '#8a5f3a', cloth: ['#8cc870', '#f6fae4'], view: 'leaves', drape: '#7fbf60' },
  { id: 'candy', name: 'Candy house', cost: 0, goal: { day: 10 }, wall: ['#ffc4dc', '#fff0f6'], trim: '#e86a94', wood: '#8a4a3a', cloth: ['#a0e4d8', '#fffafc'], view: 'candy', drape: '#8fdccc' },
  { id: 'cloud', name: 'Cloud castle', cost: 0, goal: { sky: 80 }, wall: ['#c8d4fa', '#d8e2ff'], trim: '#f0c860', wood: '#8f98d0', cloth: ['#ffe9a8', '#ffffff'], view: 'clouds', drape: '#fff4d0' },
];
const PLATES = [{ id: 'white', name: 'White plate', cost: 0, c: ['#b8cce8', '#ffffff', '#dfeaf8'] }, { id: 'rose', name: 'Rosy plate', cost: 10, c: ['#d87a98', '#ffc4d8', '#ffe0ea'] }, { id: 'ocean', name: 'Ocean plate', cost: 15, c: ['#3c78b0', '#78c0e8', '#a8dcf4'] }, { id: 'golden', name: 'Golden plate', cost: 35, c: ['#b8802c', '#ffd45e', '#fff0a8'] }];
const find = (list, id) => list.find(o => o.id === id) || list[0];

/* ───────── New little pictures ───────── */
ICONS.butter = p => { p.poly([[3, 9], [13, 6], [18, 9], [8, 13]], '#fff2a8'); p.poly([[3, 9], [8, 13], [8, 18], [3, 14]], '#f0c850'); p.poly([[8, 13], [18, 9], [18, 14], [8, 18]], '#ffdc6a'); p.rect(6, 9, 5, 1, '#fffbe0'); };
ICONS.syrup = p => { p.rect(8, 1, 5, 3, '#fff0d0').rect(8, 4, 5, 3, '#a8531a'); p.ball(10, 13, 6, 6.5, '#c86a20', .3); p.rect(6, 11, 9, 5, '#fff0d0').rect(8, 12, 5, 1, '#c86a20').rect(8, 14, 4, 1, '#c86a20'); };
ICONS.strawberry = p => { p.poly([[3, 7], [17, 7], [15, 13], [10, 19], [5, 13]], '#e8405a'); p.atop(() => p.ball(8, 9, 8, 8, '#f05a70', .4)); [[6, 10], [10, 9], [14, 10], [8, 13], [12, 13], [10, 16]].forEach(([x, y]) => p.dot(x, y, '#ffe6a0')); p.poly([[3, 7], [7, 3], [10, 6], [13, 3], [17, 7], [10, 9]], '#5fb550'); };
ICONS.banana = p => { for (const [x, y] of [[6, 14], [14, 14], [10, 9]]) { p.ball(x, y, 5, 4, '#ffe48a', .4); p.flat(x, y, 3, 2.2, '#fff6cc'); p.dot(x - 1, y, '#b88a40').dot(x + 1, y, '#b88a40'); } };
ICONS.bin = p => { p.rect(8, 2, 5, 2, '#a8b0cc').rect(3, 4, 15, 3, '#c4cce4'); p.poly([[4, 8], [17, 8], [15, 19], [6, 19]], '#8f98b8'); for (const x of [7, 10, 13]) p.rect(x, 10, 1, 7, '#5c6484'); };
ICONS.bell = p => { p.rect(9, 3, 3, 3, '#fff0a8'); p.ball(10.5, 13, 8, 8, '#f5c040', .3); p.g.clearRect(0, 15, 22, 7); p.rect(2, 15, 17, 3, '#a8623c').rect(2, 15, 17, 1, '#d99a64'); };

/* ───────── Pancakes and toppings ───────── */
function cake(x, y, w, id, gold = false, g = G) {
  if (w < 1) return; const f = find(FLAVORS, id), c = gold ? ['#ffd23c', '#fff4a0', '#d08a18'] : f.c, k = w > 8 ? 1 : 0;
  const B = (a, b, d, e, col) => { if (d > 0) { g.fillStyle = col; g.fillRect(Math.round(a), Math.round(b), Math.round(d), Math.round(e)); } };
  B(x + k, y, w - k * 2, CH, '#4c2a24'); B(x, y + 2, w, CH - 4, '#4c2a24');
  B(x + 1, y + 2, w - 2, CH - 3, c[2]); B(x + 1 + k, y + 1, w - 2 - k * 2, 6, c[0]); B(x + 2 + k, y + 1, w - 6, 2, c[1]); B(x + 1, y + 9, w - 2, 2, gold ? '#fffbd0' : f.cream);
  if (gold) { for (let i = 0; i < w - 10; i += 14) B(x + 5 + i, y + 3 + i % 4, 3, 1, '#ffffff'); return; }
  if (f.stripes) for (let i = 1; i < w - 2; i++) B(x + i, y + 3, 1, 5, f.stripes[Math.floor(i / 5) % 6]);
  if (f.dots) for (let i = 5; i < w - 5; i += 9) { B(x + i, y + 3 + i % 2 * 2, 2, 2, f.dots); if (i + 4 < w - 4) B(x + i + 4, y + 11, 2, 1, f.dots); }
}
// Little marks for the order ticket: a check, a cross and an arrow
const MARKS = {
  yes: ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'], no: ['#....#', '##..##', '.####.', '.####.', '##..##', '#....#'], next: ['##....', '####..', '######', '####..', '##....'],
};
function mark(k, x, y, c) { MARKS[k].forEach((r, j) => [...r].forEach((v, i) => { if (v === '#') box(x + i, y + j, 1, 1, c); })); }
// A topping sitting on the tower. Syrup is a shiny puddle that drips down the side.
function topping(id, x, y) {
  if (id !== 'syrup') return G.drawImage(icon(id), Math.round(x - 11), Math.round(y - 19));
  box(x - 14, y - 2, 28, 4, '#a8531a'); box(x - 13, y - 2, 26, 3, '#d8822c'); box(x - 10, y - 2, 12, 1, '#ffd08a');
  for (const [a, h] of [[-12, 9], [-4, 5], [4, 11], [10, 6]]) { box(x + a - 1, y, 5, h, '#a8531a'); box(x + a, y, 3, h - 1, '#d8822c'); box(x + a, y + h - 4, 1, 2, '#ffd08a'); }
}
const plateArt = id => art('plate' + id, 126, 14, p => { const c = find(PLATES, id).c; p.flat(63, 7, 62, 6, '#4a3a58').flat(63, 6, 61, 6, c[0]).flat(63, 5, 60, 5, c[1]).flat(63, 4, 46, 3, c[2]); });
const bowlArt = id => art('bowl' + id, 30, 28, p => { const f = find(FLAVORS, id); p.ball(15, 14, 12, 11, '#f4f0fa', .1); p.g.clearRect(0, 0, 30, 11); p.flat(15, 11, 13, 5, '#d8d0ea').flat(15, 11, 11, 3.6, f.c[0]).flat(12, 10, 5, 1.4, f.c[1]); if (f.stripes) f.stripes.forEach((c, i) => p.rect(6 + i * 3, 10, 3, 3, c)); if (f.dots) for (const [x, y] of [[9, 12], [15, 10], [20, 12]]) p.rect(x, y, 2, 1, f.dots); p.rect(10, 24, 10, 2, '#b8a8d0'); }, true);

/* ───────── The chef ───────── */
function chefArt(d, mood = '', dir = 'front') {
  const look = { ...find(CHEFS, d.chef).look, apron: find(APRONS, d.apron).c, hat: d.cap === 'chef' ? 'none' : d.cap }, c = drawChar(look, dir, 0, mood);
  if (d.cap !== 'chef') return c;
  return art('chef' + d.chef + d.apron + mood + dir, 56, 68, p => { p.g.drawImage(c, 0, 0); const h = new Px(32, 26); h.rect(7, 12, 18, 11, '#f4f0fa').rect(7, 19, 18, 3, '#cfc8e4'); h.ball(8, 9, 6, 6, '#ffffff', .8).ball(24, 9, 6, 6, '#ffffff', .8).ball(16, 7, 8, 6, '#ffffff', .9); for (const x of [11, 16, 21]) h.rect(x, 13, 1, 5, '#d8d2ea'); h.outline(); p.g.drawImage(h.c, 12, 3); });
}

/* ───────── Kitchens ───────── */
function paintView(p, r, v, w, h) {              // what you see through the window
  if (v === 'space') { sky(p, ['#080818', '#1a1a50'], 0, h, w); stars(p, r, 70, h, w); p.ball(w * .7, h * .4, 11, 11, '#e07a9c', .1); p.poly([[w * .7 - 19, h * .4 + 6], [w * .7 + 19, h * .4 - 7], [w * .7 + 19, h * .4 - 5], [w * .7 - 19, h * .4 + 8]], '#ffd0a0'); return; }
  sky(p, v === 'snow' ? ['#8fa8e0', '#e4ecff'] : ['#7fd0f4', '#e8f8f0'], 0, h, w);
  if (v === 'hills') { p.ball(w * .25, h, w * .3, h * .35, '#7fc47a').ball(w * .75, h, w * .35, h * .45, '#6fb46a'); p.ball(w * .7, h * .25, 6, 6, '#ffe48a', .8); }
  if (v === 'sea') { p.rect(0, h * .55, w, h * .5, '#3c9cc8'); for (let i = 0; i < 16; i++) p.rect(r() * w, h * (.58 + r() * .3), 5, 1, '#a8e4f4'); p.rect(0, h * .85, w, h * .2, '#f4dca0'); p.poly([[w * .6, h * .3], [w * .6, h * .55], [w * .8, h * .55]], '#fff8ee').rect(w * .54, h * .56, w * .28, 3, '#c85a50'); }
  if (v === 'snow') { p.rect(0, h * .8, w, h, '#f4f8ff'); for (const [x, s] of [[.2, 34], [.5, 24], [.8, 38]]) pine(p, w * x, h * .88, s, '#4a7a6a', true); for (let i = 0; i < 26; i++) p.dot(r() * w, r() * h, '#ffffff'); }
  if (v === 'leaves') { for (const [x, y, s, c] of [[.1, .9, 20, '#5fa650'], [.5, 1, 22, '#6fb85c'], [.92, .85, 20, '#5fa650'], [.05, .15, 13, '#7fc86a'], [.95, .1, 14, '#7fc86a']]) p.ball(w * x, h * y, s, s * .8, c, .4); p.rect(w * .5, h * .4, 22, 3, '#7a5236'); p.ball(w * .62, h * .33, 5, 4, '#5fa8e8', .4); p.dot(w * .65, h * .31, '#241628'); p.rect(w * .68, h * .34, 3, 1, '#ffb03c'); }
  if (v === 'candy') { p.ball(w * .2, h, w * .32, h * .3, '#ffb0d0').ball(w * .8, h, w * .36, h * .38, '#b8ecd8'); for (const [x, y, c] of [[.25, .45, '#ff7a9c'], [.72, .35, '#9a80f0']]) { p.rect(w * x - 1, h * y, 3, h * .4, '#ffffff'); p.ball(w * x, h * y, 9, 9, c, .3); p.flat(w * x, h * y, 5, 5, '#fff0f6'); p.flat(w * x, h * y, 3, 3, c); } }
  if (v === 'clouds') { for (const [x, y, s] of [[.15, .35, 9], [.3, .3, 12], [.72, .55, 10], [.86, .5, 13], [.1, .98, 17], [.4, 1, 20], [.75, 1, 18]]) p.ball(w * x, h * y, s, s * .65, '#ffffff', .7); ['#ff8a9a', '#ffc070', '#fff08a', '#9ae0a0', '#90c4f8'].forEach((c, i) => { for (let a = Math.PI; a < TAU; a += .02) p.rect(w * .55 + Math.cos(a) * (28 - i * 2), h * .75 + Math.sin(a) * (28 - i * 2), 2, 2, c); }); }
}
// The wall behind the counter, with a window in the middle and shelves
function paintWall(p, r, k, w, h) {
  if (k.logs) for (let y = 0; y < h; y += 14) p.rect(0, y, w, 14, k.wall[y / 14 % 2]).rect(0, y + 13, w, 1, '#5a3828').rect(0, y, w, 1, '#b07c54');
  else for (let x = 0; x < w; x += 24) p.rect(x, 0, 12, h, k.wall[0]).rect(x + 12, 0, 12, h, k.wall[1]);
  if (k.id === 'space') for (let x = 6; x < w; x += 48) for (let y = 8; y < h; y += 40) p.rect(x, y, 2, 2, '#a8b4e0').rect(x + 34, y, 2, 2, '#a8b4e0');
  if (k.id === 'treehouse') for (let x = 4; x < w; x += 13) { const y = r() * 9; p.rect(x, 0, 1, y + 4, '#4f8a40'); leafShape(p, x, y + 2, 1, 1.2, x % 2 ? '#6fb85c' : '#8ccc70'); }
  if (k.id === 'candy') for (let x = 0; x < w; x += 16) p.ball(x + 8, 0, 8, 8, x % 32 ? '#fff6fa' : '#ff8fb4', .4);
  if (k.id === 'cloud') for (let i = 0; i < w * h / 1100; i++) { const x = r() * w, y = r() * h; p.rect(x - 1, y, 3, 1, '#fff4c0').rect(x, y - 1, 1, 3, '#fff4c0'); }
  p.rect(0, h - 5, w, 5, k.trim);
  const X = Math.round(w / 2) - 46, Y = Math.max(8, Math.round(h * .5) - 42), v = new Px(84, 64); paintView(v, r, k.view, 84, 64);
  p.rect(X - 1, Y - 1, 94, 74, '#4a3040').rect(X, Y, 92, 72, '#fff4e4'); p.g.drawImage(v.c, X + 4, Y + 4); p.rect(X + 44, Y, 4, 72, '#fff4e4').rect(X - 4, Y + 69, 100, 6, k.trim);
  p.poly([[X, Y], [X + 28, Y], [X, Y + 42]], k.drape).poly([[X + 92, Y], [X + 64, Y], [X + 92, Y + 42]], k.drape);
}
function paintTable(p, r, k, w, h) {             // the counter you cook on
  const q = ramp(k.wood); p.rect(0, 0, w, h, q[2]).rect(0, 0, w, 3, q[4]).rect(0, 3, w, 2, q[3]);
  for (let i = 0; i < w * h / 900; i++) p.rect(r() * w, 8 + r() * h, 14 + r() * 40, 1, q[1]);
}
const cloth = (p, k, x0, y0, w, h) => { for (let x = 0; x < w; x += 10) for (let y = 0; y < h; y += 5) p.rect(x0 + x, y0 + y, 10, 5, k.cloth[(x / 10 + y / 5) % 2]); };
