'use strict';
/* Cat Potion Café: the rules of the game. */

/* ───────── Things that are easy to change ───────── */
const GOAL = 25;             // about how many orders a café lasts. Orders get trickier on the way there
const MAX_OOPS = 10;         // mistakes allowed in each Challenge café
const RUSH = { wait: 70, lasts: 40, pay: 5 };   // rush hour: seconds between rushes, how long one lasts, bonus coins
const CHATTY = 16;           // a sitting guest says something about this often, in seconds
const HELP_TIMES = 3;        // how many times the game walks you through each recipe
const TUTORIAL_PLAYS = 2;    // the tutorial shows the first 2 times you play
const WALK_SPEED = 115;
const MIX_TIME = 15;         // seconds the mixer needs for one potion
const POUR_TIME = 4;         // seconds the potion pourer needs for one drink
const TRAY = 3;              // finished drinks that fit on the counter
const HELPERS = [
  { id: 'taker', name: 'Order taker', about: 'Walks to your guests and takes their orders.', look: { animal: 'bunny', fur: 'cream', pattern: '', apron: '#d9607f', hat: 'bow' } },
  { id: 'gather', name: 'Ingredient gatherer', about: 'Brings all the ingredients for an order to the cauldron.', look: { animal: 'fox', fur: '#e8834a', pattern: '', apron: '#5f8f4a', hat: 'leaf' } },
  { id: 'mixer', name: 'Potion mixer', about: 'Comes with a second mixing station and stirs potions there. You can drop off a basket too.', look: { animal: 'cat', fur: 'black', pattern: '', apron: '#8a5fb0', hat: 'witch' } },
  { id: 'finisher', name: 'Potion pourer', about: 'Pours stirred potions into the right cup and adds the ice and topping.', look: { animal: 'wolf', fur: 'grey', pattern: '', apron: '#e0a03f', hat: 'mushroom' } },
  { id: 'server', name: 'Drink server', about: 'Carries your finished drinks to the guests.', look: { animal: 'bear', fur: 'brown', pattern: '', apron: '#6f7fd0', hat: 'none' } },
];
const FOREST = [
  { id: 'tea', name: 'Mossy Mint Tea', items: ['mint', 'dew', 'honey'], cup: 'teacup', top: 'flower', color: '#6fd08a', from: 0 },
  { id: 'fizz', name: 'Moonberry Fizz', items: ['berry', 'dew', 'star'], cup: 'bottle', top: 'stardust', color: '#8a78f0', from: 2 },
  { id: 'cocoa', name: 'Glowcap Cocoa', items: ['glow', 'honey', 'star'], cup: 'mug', top: 'cream', color: '#c98256', from: 4 },
  { id: 'cider', name: 'Sunset Cider', items: ['honey', 'berry', 'mint'], cup: 'mug', top: 'stardust', color: '#ff8f5e', from: 7 },
  { id: 'purr', name: 'Midnight Purrtion', items: ['berry', 'glow', 'dew'], cup: 'bottle', top: 'shroomlet', color: '#4fb8dc', from: 10 },
  // Players can give these ones their own names
  { id: 'float', name: 'Firefly Float', items: ['mint', 'star', 'glow'], cup: 'teacup', top: 'cream', color: '#c3dc58', from: 13, nameable: true },
  { id: 'cloud', name: 'Rosy Cloud', items: ['berry', 'star', 'honey'], cup: 'mug', top: 'flower', color: '#f58ab8', from: 16, nameable: true },
  // Bigger potions need more ingredients and earn more coins
  { id: 'hug', name: 'Forest Hug', items: ['acorn', 'acorn', 'honey', 'glow', 'cherry'], cup: 'mug', top: 'shroomlet', color: '#b9784c', from: 22, nameable: true },
  { id: 'twinkle', name: 'Cherry Twinkle', items: ['cherry', 'cherry', 'star', 'dew', 'mint'], cup: 'bottle', top: 'flower', color: '#f0506e', from: 26, nameable: true },
  { id: 'owl', name: 'Owl Lullaby', items: ['feather', 'feather', 'berry', 'berry', 'glow', 'acorn', 'dew'], cup: 'teacup', top: 'stardust', color: '#6a62d8', from: 31, nameable: true },
  { id: 'grand', name: 'Grand Moonlight', items: ['berry', 'glow', 'honey', 'mint', 'star', 'dew', 'acorn', 'cherry', 'feather'], cup: 'teacup', top: 'shroomlet', color: '#f2c84e', from: 37, nameable: true },
  { id: 'frost', name: 'Frosty Fern', items: ['glow', 'mint', 'dew'], cup: 'bottle', top: 'cream', color: '#8fe6dc', from: 19, nameable: true },
];
FOREST.sort((a, b) => a.from - b.from);
// "from" counts orders served in that café, so a few recipes only show up if you keep playing after order 25.
// Ocean potions. ice = how many cubes to add.
const OCEAN = [
  { id: 'splash', name: 'Seafoam Splash', items: ['kelp', 'dew', 'citrus'], cup: 'tall', top: 'umbrella', color: '#5fdcc8', ice: 2, from: 0 },
  { id: 'cooler', name: 'Coral Cooler', items: ['coral', 'citrus', 'berry'], cup: 'shell', top: 'pearl', color: '#ff8f8a', ice: 2, from: 2 },
  { id: 'coco', name: 'Coconut Cloud', items: ['coconut', 'honey', 'star'], cup: 'shell', top: 'starfish', color: '#ecd0a4', from: 5 },
  { id: 'mermaid', name: 'Mermaid Tea', items: ['kelp', 'coral', 'mint', 'dew', 'dew'], cup: 'teacup', top: 'pearl', color: '#9a8cf0', from: 9 },
  { id: 'slush', name: 'Sunset Slush', items: ['citrus', 'citrus', 'coral', 'honey', 'star'], cup: 'tall', top: 'starfish', color: '#ffb04a', ice: 3, from: 13 },
  { id: 'lagoon', name: 'Lagoon Dream', items: ['coconut', 'coconut', 'kelp', 'berry', 'dew', 'mint', 'star'], cup: 'bottle', top: 'umbrella', color: '#3fb6e8', ice: 2, from: 18 },
  { id: 'tide', name: 'Treasure Tide', items: ['berry', 'coconut', 'honey', 'mint', 'star', 'dew', 'kelp', 'coral', 'citrus'], cup: 'shell', top: 'umbrella', color: '#f5d04e', ice: 3, from: 23 },
];
// The first two cafés share one floor plan. Every café has its own set of these numbers.
const classicPlan = kinds => ({
  W: 480, jars: kinds.map((k, i) => ({ k, x: 38 + i % 3 * 40, y: 40 + Math.floor(i / 3) * 33 })), tables: [[75, 206], [240, 198], [405, 200], [150, 258], [330, 258]].map(([x, y]) => ({ x, y })),
  cauldron: 318, station: 188, counter: { x: 420, l: 366, r: 480 }, homes: { taker: { x: 254, y: 146 }, gather: { x: 150, y: 146 }, mixer: { x: 216, y: 138 }, server: { x: 372, y: 152 }, finisher: { x: 450, y: 140 } },
  blocks: [[290, 114, 56, 14], [364, 114, 116, 15]], door: { x: 240, y: 284 }, lanterns: [[60, 14], [152, 20], [276, 20], [366, 16], [446, 14]], windowLight: [[218, 60, 80]], plants: [[18, 136, 24], [450, 256, 30], [290, 32, 24], [464, 148, 20]],
});
/* Everything that makes one café different from another.
   HOW TO ADD A CAFÉ: copy himalaya.js, give it the next number and change its parts, add its <script> line to index.html, and that's it!
   The travel map, saving, helpers and hints all read these settings:
     W                    how wide the room is (480 to 600)
     jars, tables         where they are. A jar on an island also needs at: { x, y, face }, the spot to stand, and depth: the island's y
     cauldron, station    the middle of the main cauldron and of the mixer's cauldron
     counter              x = where to stand, l and r = its left and right edges
     jars and prices      the top shelf is cheapest and lower shelves cost more, so put the ingredients to buy at the bottom
     homes, blocks        where the 5 helpers wait (the finisher's home is by the counter), and boxes [x, y, wide, tall] nobody can walk through
     door                 guests come in here. Add back: true for a door in the back wall
     tableDrop            how many pixels lower the table tops are, to show more of the guests
     leftSeats            the x of tables you serve from the left side
     furniture            things standing in the room: { y, x, top, art } (art is the name of a picture from paint)
     paint, view, live    paint makes the pictures. view paints the moving scenery behind the window holes, live adds moving things on the wall
     air                  things floating in the room. A picture called front in paint shows shapes close to the camera
     guests               the kinds of guests that visit (see the end of cats.js)
     shop, crew           ingredients to buy (leave enough free ones for at least 2 potions) and how the 5 helpers look.
                          Put them in the café's own file, or in TO_BUY and CREWS at the end of economy.js. Prices are at the top of economy.js
     rush, sound          words for rush hour, and the music and nature sounds */
const CAFES = {
  1: { ...classicPlan(['berry', 'honey', 'mint', 'star', 'dew', 'glow', 'acorn', 'cherry', 'feather']), name: 'Forest cottage', blurb: 'A mossy cottage at sunset', recipes: FOREST, cups: ['mug', 'teacup', 'bottle'], tops: ['cream', 'flower', 'shroomlet', 'stardust'], guests: [cats(FOREST_CLOTHES)], rush: { come: 'Rush hour! The firefly festival is on.', go: 'The festival is over. Phew, great work!', fx: 'bell' },
    paint: () => ({ room: paintRoom(), view: padded(paintView(), 10), table: paintTable(), cauldron: paintCauldron() }), live: drawForestWindow, ambient: '#8d7cae', warm: 1, sky: '#8a86d8', floor: '#5a62a8', lamp: '#ffbd5e', lampLight: '#ff9c3c', lampGlow: .32, fly: '#c8e85a' },
  2: { ...classicPlan(['berry', 'dew', 'honey', 'mint', 'star', 'kelp', 'citrus', 'coconut', 'coral']), name: 'Ocean café', blurb: 'A sunny beach by the sea', recipes: [...OCEAN, ...FOREST.filter(r => ['tea', 'fizz', 'cider', 'cloud'].includes(r.id))], borrowed: ['tea', 'fizz', 'cider', 'cloud'], cups: ['mug', 'teacup', 'bottle', 'shell', 'tall'], tops: ['flower', 'stardust', 'umbrella', 'pearl', 'starfish'], guests: [cats(OCEAN_CLOTHES)],
    paint: () => ({ room: paintOcean(), view: padded(paintSea(), 10), table: paintShellTable(), cauldron: paintCauldron('#3f7f92') }), live: drawOceanWindow, bar: oceanCounter, sound: SOUNDS.ocean, rush: { come: 'Rush hour! A boat is here.', go: 'The boat is leaving. Phew, great work!', fx: 'horn' }, ambient: '#ebe0e8', warm: .42, sky: '#ffe2a8', floor: '#ffdca0', lamp: '#8feae0', lampLight: '#8feae0', lampGlow: .2, fly: '#ffffff' },
  ...MORE_CAFES,
};
for (const n in CAFES) { CAFES[n].shop = CAFES[n].shop || TO_BUY[n] || []; if (CREWS[n] && !CAFES[n].crew) CAFES[n].crew = CREWS[n]; }
const STOPS = Object.keys(CAFES).map(Number);       // the order cafés open in
let cafe = 1, here = CAFES[1], art = null;           // here = the settings of the café you're in right now
const RECIPES = [];          // the potions in the café you're in right now
const HOLDS = 9;             // most ingredients the basket and cauldrons can hold
const NAME_LENGTH = 22;      // longest name a player can type
// Asking for a potion's name gives the player's own name for it, or the original if they didn't pick one
[...new Set(STOPS.flatMap(n => CAFES[n].recipes))].forEach(r => { r.nameable = r.nameable || !FOREST.includes(r); const original = r.name; r.original = original; Object.defineProperty(r, 'name', { get: () => (r.nameable && save.names[r.id]) || original }); });
const NAMES = { berry: 'moonberries', glow: 'glowcaps', honey: 'honey', mint: 'mint leaves', star: 'star petals', dew: 'dewdrops', coconut: 'coconuts', kelp: 'sea kelp', coral: 'coral sugar', citrus: 'sunny citrus', shell: 'shell cup', tall: 'tall glass', umbrella: 'a tiny umbrella', pearl: 'pearls', starfish: 'a starfish', acorn: 'acorns', cherry: 'cherries', feather: 'owl feathers',
                mug: 'mug', teacup: 'teacup', bottle: 'bottle', cream: 'whipped cream', flower: 'flowers', shroomlet: 'tiny mushrooms', stardust: 'stardust', ...MORE_NAMES };
const THANKS = ['Purrfect!', 'So cozy!', 'Yum!', 'Mmm, magic!', 'My favorite!', 'Pawsome!'];

/* ───────── Saving ───────── */
const SAVE_KEY = 'cozy-potion-cafe';
let save = { look: null, orders: 0, oops: 0, coins: 0, served: 0, made: {}, seen: {}, plays: 0, helpers: {}, names: {}, sound: {}, freeTeam: {}, rest: {} };
try { save = Object.assign(save, JSON.parse(localStorage.getItem(SAVE_KEY)) || {}); } catch (e) { /* start fresh */ }
// Newer saves count each café on its own: count = orders, miss = mistakes, open = cafés you can visit, done = finished cafés.
// This turns an older save into a newer one without losing anything. The old numbers stay in the save too.
function upgradeSave() {
  const num = v => Number.isFinite(v) && v > 0 ? Math.floor(v) : 0, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  for (const k of ['made', 'seen', 'helpers', 'names', 'sound']) save[k] = obj(save[k]); for (const k of ['coins', 'served', 'plays', 'orders', 'oops']) save[k] = num(save[k]);
  if (save.look && !save.look.animal) save.look = null;
  const older = !save.team && save.plays + save.served + save.orders > 0;                            // from before cafés had their own teams, prices and ingredients
  if (!save.count) {
    const total = save.orders, second = !!save.cafe2, start = second ? num(save.start2) || Math.max(100, total) : 0;
    save.count = second ? { 1: Math.max(GOAL, start), 2: Math.max(0, total - start) } : { 1: total }; save.open = { 1: true, ...(second && { 2: true }) }; save.done = { ...(second && { 1: true }), ...(save.cafe3 && { 1: true, 2: true }) };
    save.miss = { [second ? 2 : 1]: Math.min(MAX_OOPS - 1, save.oops) };
  }
  for (const k of ['count', 'miss', 'open', 'done', 'team', 'rate', 'stock', 'earn', 'freeTeam', 'rest']) save[k] = obj(save[k]);
  save.open[1] = true; save.streak = num(save.streak); save.sinceSpecial = num(save.sinceSpecial);
  STOPS.forEach((n, i) => {
    save.count[n] = num(save.count[n]); save.miss[n] = num(save.miss[n]); save.rate[n] = num(save.rate[n]); save.team[n] = obj(save.team[n]); const e = obj(save.earn[n]); save.earn[n] = { box: Array.isArray(e.box) ? e.box.map(num) : [], t: num(e.t), c: num(e.c) };
    if (save.done[n]) { save.open[n] = true; save.miss[n] = 0; }
    if (older) {
      if (save.done[n] && STOPS[i + 1]) save.open[STOPS[i + 1]] = true;
      if (save.open[n]) { for (const h of HELPERS) if (save.helpers[h.id]) save.team[n][h.id] = 1; CAFES[n].shop.forEach(k => save.stock[k] = 1); if (!save.done[n]) save.rate[n] = Math.round(OLD_RATE * priceIn(PAY, i) * Math.min(1, save.count[n] / GOAL)); }   // helpers you hired work in every café you've opened
    }
    save.rest[n] = obj(save.rest[n]); if (save.done[n]) save.team[n].finisher = save.team[n].finisher || 1;      // cafés finished before there was a potion pourer get one for free
    if (save.done[n] && !save.rate[n]) save.rate[n] = OLD_RATE * priceIn(PAY, i);
  });
  if (!save.open[save.at]) save.at = [...STOPS].reverse().find(n => save.open[n]);
}
upgradeSave();
Object.assign(Sound.on, save.sound);
function store() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* saving is turned off */ } }

/* ───────── Handy helpers ───────── */
const $ = id => document.getElementById(id);
const rand = n => Math.floor(Math.random() * n), pick = a => a[rand(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// Big numbers are easier to read with commas: 1250000 becomes 1,250,000. The top bar has less room, so it says 1.25M
const commas = t => typeof t === 'string' ? t.replace(/\d{5,}/g, d => Number(d).toLocaleString('en-US')) : t;
const short = v => v < 1e6 ? String(v) : Math.floor(v / 1e4) / 100 + 'M';
function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); if (props.textContent) e.textContent = commas(props.textContent); e.append(...kids.map(commas)); return e; }
const urls = new Map();
function img(canvas, size, alt = '') { if (!urls.has(canvas)) urls.set(canvas, canvas.toDataURL()); return el('img', { src: urls.get(canvas), width: size, height: size, alt }); }
const drinkIcon = r => cupIcon(r.cup, r.color, r.top);
// Ingredient lists can have doubles, so these count them carefully
const missing = (need, have) => { const left = [...have]; return need.filter(i => { const at = left.indexOf(i); if (at < 0) return true; left.splice(at, 1); return false; }); };
const fits = (need, have) => missing(have, need).length === 0;       // could this basket still become that potion?
const groups = items => [...new Set(items)].map(k => [k, items.filter(i => i === k).length]);
const counted = (items, size) => groups(items).map(([k, n]) => el('span', { className: 'many' }, img(icon(k), size, NAMES[k]), n > 1 ? '×' + n : ''));
const listNames = items => groups(items).map(([k, n]) => NAMES[k] + (n > 1 ? ' ×' + n : '')).join(', ');
let toastTimer;
function toast(msg) { $('toast').textContent = commas(msg); $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 3200); }

/* ───────── The world ───────── */
const cv = $('world'); let g = cv.getContext('2d');
const lightMap = document.createElement('canvas');
const stationArt = paintStation(), artFor = {}, EDGE = 24;      // EDGE = extra room at both sides, for when the camera slides
function enterCafe(n) {
  cafe = n; here = CAFES[n]; Sound.place = here.sound || SOUNDS.forest; RECIPES.splice(0, RECIPES.length, ...here.recipes);
  if (!here.solid) here.solid = [...here.blocks, ...here.tables.map(t => [t.x - 22, t.y - 12, 44, 14])];
  if (!artFor[n]) { const a = here.paint(); a.wide = padded(a.room, EDGE); artFor[n] = a; } art = artFor[n];
  if (lightMap.width !== here.W + EDGE * 2) { lightMap.width = here.W + EDGE * 2; lightMap.height = ROOM.h; }
}
// Challenge progress. Every café keeps its own count, so losing one never touches the others
const count = () => save.count[cafe] || 0;
const finished = (n = cafe) => !!save.done[n];
const jar = k => here.jars.find(j => j.k === k), jarSpot = j => j.at || { x: j.x, y: 126, face: 'back' };
const homeOf = h => here.homes[h.id];
const L = lightMap.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode = null, time = 0, tutorial = false, tutorialServed = 0, camX = 0, peek = 0, mouse = 0, viewW = 480, spawnIn = 1, rush = { next: 40, left: 0, boat: 0 }, panel = null, afterStep = 0;
let me, guests = [], bits = [], staff = [], prep = null, pot = null, main = null, tray = [];
// prep = the basket a helper left at the cauldron, pot = the mixer's potion, main = a potion you stirred that waits for the pourer, tray = finished drinks on the counter
// Baskets, potions and drinks all carry a list called by: the helpers who worked on them. Only those helpers get a wage
const flies = Array.from({ length: 16 }, (_, i) => ({ x: Math.random(), y: 100 + rand(160), s: i * 1.7 }));
const defaultLook = () => ({ animal: 'cat', fur: 'orange', pattern: 'tabby', apron: '#4f9f8a', hat: 'witch' });
function resetWorld() { me = { x: here.start || 290, y: 160, dir: 'front', path: [], walk: 0, then: null, carry: null }; guests = []; spawnIn = .6; rush = { next: 40, left: 0, boat: 0 }; prep = null; pot = null; main = null; tray = []; later = []; losing = false; staff = []; HELPERS.forEach(h => { if (teamIn(cafe)[h.id] && !restIn(cafe)[h.id]) addStaff(h); }); }

// Where you can't walk
const blocked = (x, y) => x < 14 || x > here.W - 14 || y < 122 || (y > 264 && (here.door.back || Math.abs(x - here.door.x) > 20)) || y > 286 || (y < 131 && Math.abs(x - here.station) < 24 && staff.some(s => s.h.id === 'mixer')) || here.solid.some(b => x > b[0] - 5 && x < b[0] + b[2] + 5 && y > b[1] - 2 && y < b[1] + b[3] + 2);
const clear = (a, b) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 3); for (let i = 1; i <= n; i++) if (blocked(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false; return true; };
// Finds a way around the tables by spreading out one square at a time
function findPath(from, to) {
  if (clear(from, to)) return [to];
  const S = 6, cols = Math.ceil(here.W / 6), rows = 48, id = (x, y) => y * cols + x, sx = clamp(Math.floor(from.x / S), 0, cols - 1), sy = clamp(Math.floor(from.y / S), 0, rows - 1);
  const mid = i => ({ x: i % cols * S + 3, y: Math.floor(i / cols) * S + 3 }), prev = new Map([[id(sx, sy), -1]]), q = [id(sx, sy)];
  let best = q[0], bestD = 1e9;
  for (let h = 0; h < q.length; h++) {
    const c = q[h], m = mid(c), d = Math.hypot(m.x - to.x, m.y - to.y); if (d < bestD) { bestD = d; best = c; }
    const x = c % cols, y = Math.floor(c / cols);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, k = id(X, Y); if (X < 0 || Y < 0 || X >= cols || Y >= rows || prev.has(k) || blocked(X * S + 3, Y * S + 3)) continue; prev.set(k, c); q.push(k); }
  }
  const cells = []; for (let c = best; c !== -1; c = prev.get(c)) cells.unshift(mid(c));
  const seat = blocked(to.x, to.y); if (!seat || to.force) cells.push(to);
  // Pull the path tight so walking looks natural
  const out = []; let at = from, i = 0;
  while (i < cells.length) { let j = cells.length - 1; while (j > i && !clear(at, cells[j])) j--; out.push(cells[j]); at = cells[j]; i = j + 1; }
  return out;
}
function moveAlong(o, speed, dt) {
  let left = speed * dt;
  while (o.path.length && left > 0) {
    const t = o.path[0], dx = t.x - o.x, dy = t.y - o.y, d = Math.hypot(dx, dy);
    if (d > .5) o.dir = Math.abs(dx) > Math.abs(dy) * .8 ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'front' : 'back';
    if (d <= left) { o.x = t.x; o.y = t.y; left -= d; o.path.shift(); } else { o.x += dx / d * left; o.y += dy / d * left; left = 0; }
    o.walk += dt * 9;
  }
  if (!o.path.length) o.walk = 0;
}

/* ───────── Guests ───────── */
// Picks what kind of guest comes next. Only one guest at a time tries to blend in
function newGuest(others = guests) {
  const kinds = here.guests.filter(k => !k.blend || !others.some(q => q.type.blend)); let n = Math.random() * kinds.reduce((a, k) => a + k.odds, 0);
  const type = kinds.find(k => (n -= k.odds) < 0) || kinds[0]; return { type, look: type.look() };
}
const known = () => {
  if (mode === 'free') return RECIPES; const can = RECIPES.filter(r => r.items.every(stocked)), first = cafe > 1 ? can.slice(0, 2) : [];      // later cafés start with two potions, so it's never the same one over and over
  return can.filter(r => first.includes(r) || save.seen[r.id] || r.from <= count() || (here.borrowed || []).includes(r.id));
};
// How far along this café is, from 0 to 1. Orders get bigger and guests come faster as it goes up
const progress = () => mode === 'free' ? .5 : Math.min(1, count() / GOAL);
const maxGuests = () => {
  if (tutorial && tutorialServed < 2) return 1; if (rush.left > 0) return Math.min(5, here.tables.length);
  const n = mode === 'free' ? save.served + 6 : count(); return cafe > 1 ? (n < 6 ? 3 : n < 18 ? 4 : 5) : n < 2 ? 1 : n < 5 ? 2 : n < 10 ? 3 : n < 18 ? 4 : 5;
};
function pickRecipe(list) { const w = list.map(r => 1 + (r.items.length - 3) * progress()); let n = Math.random() * w.reduce((a, b) => a + b, 0); return list.find((r, i) => (n -= w[i]) < 0) || list[0]; }
function addGuest() {
  const free = here.tables.filter(t => !guests.some(q => q.table === t)); if (!free.length) return;
  const table = pick(free), list = known(), fresh = list.find(r => !save.seen[r.id]), first = tutorial && tutorialServed === 0;
  const q = { ...newGuest(), table, recipe: first ? RECIPES[0] : fresh && !guests.some(o => o.recipe === fresh) ? fresh : pickRecipe(list), x: here.door.x, y: here.door.y, dir: here.door.back ? 'front' : 'back', walk: 0, state: 'in', wait: 0, mood: 0, blink: rand(5), rush: rush.left > 0 };
  // Now and then somebody special orders two or three drinks, one after another
  if (mode === 'challenge' && count() >= SPECIAL.first && save.sinceSpecial >= SPECIAL.every && !guests.some(o => o.special)) { q.special = true; q.more = count() > 17 ? 2 : 1; q.rush = false; save.sinceSpecial = 0; toast('A special guest! They want ' + (q.more + 1) + ' drinks and leave a big tip.'); }
  q.path = findPath(q, { x: table.x, y: table.y - 15, force: true }); guests.push(q); Sound.fx('bell');
}
function updateGuests(dt) {
  if ((spawnIn -= dt) <= 0 && guests.length < maxGuests()) { addGuest(); spawnIn = rush.left > 0 ? 1.2 : 3 + Math.random() * 4; }
  if (here.rush && !(tutorial && tutorialServed < 3) && (mode === 'free' || rush.left > 0 || count() >= 5)) {        // now and then lots of guests arrive together
    if (rush.left > 0) { if ((rush.left -= dt) <= 0) { rush.next = RUSH.wait; toast(here.rush.go); } }
    else if ((rush.next -= dt) <= 0) { rush.left = RUSH.lasts; spawnIn = 2; Sound.fx(here.rush.fx); toast(here.rush.come + (mode === 'free' ? '' : ' These guests pay ' + RUSH.pay * priceIn(PAY, spotOn(cafe)) + ' extra coins!')); }
    rush.boat = clamp(rush.boat + (rush.left > 0 ? dt : -dt) * .4, 0, 1);
  }
  for (const q of [...guests]) {
    moveAlong(q, 62, dt); q.mood = Math.max(0, q.mood - dt);
    if (q.state === 'in' && !q.path.length) { q.state = 'ready'; q.dir = 'front'; Sound.fx(q.type.hello || 'meow'); }
    if (q.state === 'waiting') q.wait += dt;
    if (q.say) { if ((q.say.t -= dt) <= 0) q.say = null; } else if (q.type.lines && ['waiting', 'drinking'].includes(q.state) && Math.random() < dt / CHATTY) q.say = { text: pick(q.type.lines), t: 2.8 };
    if (q.state === 'drinking' && (q.sip -= dt) <= 0 && q.more > 0) { q.more--; q.state = 'ready'; q.wait = 0; q.recipe = pickRecipe(known().filter(r => r !== q.recipe)); }
    if (q.state === 'drinking' && q.sip <= 0) { q.state = 'out'; q.say = null; q.path = findPath(q, { x: here.door.x, y: here.door.y, force: true }); }
    if (q.state === 'out' && !q.path.length) guests.splice(guests.indexOf(q), 1);
  }
}

/* ───────── Helpers ───────── */
function addStaff(h) { staff.push({ h, x: homeOf(h).x, y: homeOf(h).y, dir: 'front', path: [], walk: 0, job: null, carry: null }); }
const helper = id => staff.find(s => s.h.id === id);
const waitingGuests = () => guests.filter(q => q.state === 'waiting').sort((a, b) => b.wait - a.wait);
// Potions and drinks that helpers are busy with right now, from the mixer's basket to the server's tray
function inMaking() {
  const sv = helper('server'), mx = helper('mixer'), fin = helper('finisher');
  return [sv && sv.job && sv.job.drink.recipe, pot && pot.recipe, main && main.recipe, mx && mx.carry && mx.job, fin && fin.carry && fin.carry.recipe, ...tray.map(d => d.recipe)].filter(Boolean);
}
const without = (list, recipes) => { for (const r of recipes) { const i = list.findIndex(q => q.recipe === r); if (i >= 0) list.splice(i, 1); } return list; };
// Orders that nobody has started making yet
function openOrders() {
  const c = me.carry, list = without(waitingGuests(), inMaking());
  if (c) { const i = list.findIndex(q => c.type === 'basket' ? fits(q.recipe.items, c.items) : q.recipe === c.recipe); if (i >= 0) list.splice(i, 1); }
  return list;
}
// Orders that no helper is working on
function playerOrders() { const gt = helper('gather'); return without(waitingGuests(), [...inMaking(), ...(gt && gt.job ? [gt.job.recipe] : []), ...(prep ? [prep.recipe] : [])]); }
function send(s, to, force) { s.path = findPath(s, { x: to.x, y: to.y, force }); }
function goHome(s) { s.job = null; s.carry = null; send(s, homeOf(s.h)); }
function updateStaff(dt) {
  if (prep && !waitingGuests().some(q => q.recipe === prep.recipe)) prep = null;
  const wanted = o => waitingGuests().some(q => q.recipe === o.recipe);
  if (pot && !wanted(pot)) pot = null; if (main && !wanted(main)) main = null; if (tray.some(d => !wanted(d))) tray = tray.filter(wanted);
  for (const s of staff) {
    const j = s.job, id = s.h.id, fast = FAST[levelOf(id) - 1]; moveAlong(s, 82 * fast, dt); if (s.path.length) continue;
    if (!j) s.dir = 'front';
    if (id === 'taker') {
      if (j) { goHome(s); if (guests.includes(j) && j.state === 'ready') { takeOrder(j, true); if (pop.open) return; } }
      const q = guests.find(q => q.state === 'ready'); if (q) { s.job = q; send(s, spot(q)); }
    }
    if (id === 'gather') {
      if (j) {
        if (!waitingGuests().some(q => q.recipe === j.recipe)) { goHome(s); continue; }      // that order is finished already
        const all = j.recipe.items; if (j.got.length < all.length) { do j.got.push(all[j.got.length]); while (levelOf(id) > 1 && all[j.got.length] === all[j.got.length - 1]);      // upgraded gatherers grab doubles in one go
          s.carry = { type: 'basket', items: [...j.got] }; s.dir = 'back'; send(s, j.got.length < all.length ? jarSpot(jar(j.recipe.items[j.got.length])) : { x: here.cauldron - 36, y: 138 }); }
        else { prep = { recipe: j.recipe, items: j.got, by: ['gather'] }; goHome(s); Sound.fx('pop'); }
      } else if (!prep) { const q = openOrders()[0]; if (q) { s.job = { recipe: q.recipe, got: [] }; send(s, jarSpot(jar(q.recipe.items[0]))); } }
    }
    if (id === 'mixer') {
      const home = Math.hypot(s.x - homeOf(s.h).x, s.y - homeOf(s.h).y) < 2;
      if (pot && !pot.done) {                       // stir until it's ready
        if (!home) { send(s, homeOf(s.h)); continue; }
        s.dir = homeOf(s.h).x > here.station ? 'left' : 'right'; const before = Math.floor(pot.t * 2); pot.t -= dt * fast; if (Math.floor(pot.t * 2) !== before) Sound.fx('bubble');
        if (pot.t <= 0) { pot.done = true; Sound.fx('done'); sparkle(here.station, 88, pot.recipe.color, 14); }
      } else if (s.carry) { if (!pot) { pot = { recipe: j, t: MIX_TIME, done: false, by: [...s.carry.by, 'mixer'] }; s.job = s.carry = null; Sound.fx('drop'); } }
      else if (j) { if (prep) { s.job = prep.recipe; s.carry = { type: 'basket', items: prep.items, by: prep.by }; prep = null; send(s, homeOf(s.h)); } else goHome(s); }
      else if (prep && !pot) { s.job = prep.recipe; send(s, { x: here.cauldron - 36, y: 138 }); }
    }
    // Fetches a stirred potion, pours it at the counter, adds the ice and topping, and leaves it on the tray
    if (id === 'finisher') {
      if (s.carry && !wanted(s.carry)) { goHome(s); continue; }
      if (!s.carry) {
        const from = main ? 'main' : pot && pot.done ? 'pot' : ''; if (!from) { if (j) goHome(s); continue; }
        if (j !== from) { s.job = from; send(s, from === 'main' ? { x: here.cauldron + 20, y: 138 } : { x: here.station + 8, y: 138 }); continue; }
        const o = main && from === 'main' ? main : pot; if (o === main) main = null; else pot = null;
        s.carry = { type: 'brew', recipe: o.recipe, stir: o.stir ?? 2, by: [...o.by, 'finisher'] }; s.left = POUR_TIME; Sound.fx('pop'); send(s, homeOf(s.h));
      } else if (s.left > 0) { s.dir = 'back'; const was = Math.floor(s.left * 3); s.left -= dt * fast; if (Math.floor(s.left * 3) !== was) Sound.fx('pour'); }
      else if (tray.length < TRAY) { const o = s.carry, d = o.recipe; tray.push({ type: 'drink', recipe: d, cup: d.cup, top: d.top, stir: o.stir, pour: 1, ice: d.ice ? 1 : 0, by: o.by }); s.job = s.carry = null; Sound.fx('done'); }
    }
    if (id === 'server' && !j && tray.length) { const d = tray.shift(); handOver(d); continue; }
    if (id === 'server' && j) {
      const q = waitingGuests().find(q => q.recipe === j.drink.recipe);
      if (!q) { goHome(s); toast('Nobody needed that drink anymore.'); }
      else if (!s.carry) { s.carry = j.drink; send(s, spot(q)); j.q = q; }
      else if (j.q !== q) { send(s, spot(q)); j.q = q; }
      else { goHome(s); serve(q, j.drink); if (pop.open) return; }
    }
  }
}
// Gives a finished drink to the server if they're free and somebody ordered it
function handOver(drink) {
  const s = helper('server'); if (!s || s.job || !waitingGuests().some(q => q.recipe === drink.recipe)) return false;
  s.job = { drink: { ...drink, by: [...drink.by, 'server'] } }; send(s, { x: here.counter.x - 28, y: 138 }); return true;
}

/* ───────── Walking up to things and using them ───────── */
const spot = q => { const s = q.table.x > here.W - 100 || (here.leftSeats || []).includes(q.table.x) ? -1 : 1; return { x: q.table.x + s * 32, y: q.table.y - 2, face: s > 0 ? 'left' : 'right' }; };
function goTo(target) {
  const to = target.kind === 'guest' ? spot(target.q) : target.kind === 'jar' ? jarSpot(target.j) : target.kind === 'cauldron' ? { x: here.cauldron, y: 138, face: 'back' } : target.kind === 'station' ? { x: here.station - 6, y: 138, face: 'back' } : target.kind === 'counter' ? { x: here.counter.x, y: 138, face: 'back' } : target;
  me.path = findPath(me, { x: to.x, y: to.y }); me.then = target.kind ? { target, face: to.face } : null;
}
function use(t) {
  const c = me.carry;
  if (t.kind === 'guest') return useGuest(t.q);
  if (t.kind === 'jar') {
    if (c && c.type !== 'basket') return toast(c.type === 'brew' ? 'Pour your potion at the counter first.' : 'Serve this drink first.');
    const items = c ? c.items : []; if (!stocked(t.j.k)) return askStock(t.j.k);
    if (items.length >= HOLDS) return toast('Your basket is full! It holds ' + HOLDS + ' ingredients.');
    me.carry = { type: 'basket', items: [...items, t.j.k], by: [] }; Sound.fx('pop'); sparkle(t.j.x, t.j.y - 14, '#fff0b0', 6); refresh();
  }
  if (t.kind === 'cauldron') {
    if (main) { if (c) return toast('Your potion pourer is coming to get this one.'); me.carry = { type: 'brew', ...main }; main = null; Sound.fx('pop'); return refresh(); }      // you can always take it and pour it yourself
    // A helper's full basket beats an empty or half-full one
    if (prep && (!c || (c.type === 'basket' && !playerOrders().some(q => fits(q.recipe.items, c.items))))) { const b = prep; prep = null; return brew(b.items, b.by); }
    if (!c) return toast('Pick some ingredients from the shelves first.');
    if (c.type !== 'basket') return toast(c.type === 'brew' ? 'Your potion is ready to pour at the counter.' : 'This drink is ready to serve.');
    if (notYet(c.items)) return;
    brew(c.items);
  }
  if (t.kind === 'station') {
    if (pot && pot.done && (!c || (c.type === 'basket' && !playerOrders().some(q => fits(q.recipe.items, c.items))))) { me.carry = { type: 'brew', recipe: pot.recipe, stir: 2, by: pot.by }; pot = null; Sound.fx('pop'); return refresh(); }
    if (pot) return toast(pot.done ? 'This potion is ready. Finish what you are carrying first.' : 'Your mixer is still stirring this one.');
    if (!c || c.type !== 'basket') return toast('Bring a basket of ingredients and your mixer will stir them.');
    if (notYet(c.items)) return;
    if (helper('mixer').carry) return toast('Your mixer is about to start another potion. Try the big cauldron!');
    const r = findRecipe(c.items); if (!r) return brew(c.items);
    me.carry = null; pot = { recipe: r, t: MIX_TIME, done: false, by: ['mixer'] }; Sound.fx('drop'); refresh();
  }
  if (t.kind === 'counter') {
    if (!c && tray.length) { me.carry = tray.shift(); Sound.fx('pop'); return refresh(); }
    if (!c || c.type === 'basket') return toast('This is where you pour. Brew a potion in the cauldron first.');
    if (c.type === 'drink') return toast('This drink is ready to serve.');
    chooseCup(c);
  }
}
// Stops you from brewing by accident when an order still needs more ingredients
function notYet(items) {
  const r = findRecipe(items), waiting = waitingGuests(); if (r && waiting.some(q => q.recipe === r)) return false;
  const q = waiting.find(q => fits(q.recipe.items, items));
  if (q) toast(q.recipe.name + ' needs ' + q.recipe.items.length + ' ingredients. You have ' + items.length + '.');
  else if (items.length < 3) toast('A potion needs at least 3 ingredients. You have ' + items.length + '.');
  return !!q || items.length < 3;
}
const patience = q => 110 - 30 * progress() + (q.recipe.items.length - 3) * 12;    // bigger potions get more time. Slow drinks only mean a smaller tip
function takeOrder(q, byHelper) {
  const r = q.recipe; q.state = 'waiting'; q.by = byHelper ? ['taker'] : []; Sound.fx('pop'); refresh();
  if (!save.seen[r.id]) { save.seen[r.id] = 1; store(); if (byHelper && staff.length === HELPERS.length) toast('A new potion: ' + r.name + '! It is in your recipe book.'); else whenFree(() => showRecipe(r, true)); }      // a full team never has to stop and wait for you
}
function useGuest(q) {
  if (!guests.includes(q)) return;
  const c = me.carry, r = q.recipe;
  if (q.state === 'ready') return takeOrder(q);
  if (q.state !== 'waiting') return;
  if (!c || c.type !== 'drink') return toast('This guest would like a ' + r.name + '.');
  me.carry = null; serve(q, c);
}
function serve(q, c) {
  const r = q.recipe;
  const wrong = c.recipe !== r ? 'This guest ordered a ' + r.name + '.' : c.cup !== r.cup ? r.name + ' goes in a ' + NAMES[r.cup] + '.' : c.top !== r.top ? r.name + ' is topped with ' + NAMES[r.top] + '.' : '';
  if (wrong) { refresh(); return mistake('Not quite! ' + wrong, c.recipe.items); }
  const paid = mode === 'challenge', quick = q.wait < patience(q) / 2, tip = quick ? 4 : q.wait < patience(q) ? 2 : 0, perfect = paid && quick && c.stir + c.pour >= 4;
  if (perfect) save.streak++; const bonus = Math.min(STREAK_MOST, Math.max(0, save.streak - 1)), last = q.special && !q.more;
  // Guests pay the potion's price plus tips. Then every helper who worked on this drink gets their wage. Your own work is free!
  const level = priceIn(PAY, spotOn(cafe)), workers = [...(q.by || []), ...(c.by || [])], wages = paid ? workers.reduce((a, k) => a + WAGE[k], 0) * level : 0;
  const alone = workers.length >= HELPERS.length;      // guests only tip when you helped with their drink
  const pay = paid ? priceOf(r) + ((alone ? 0 : c.stir + c.pour + (c.ice || 0) + tip + bonus) + (q.rush ? RUSH.pay : 0) + (last ? SPECIAL.bonus : 0)) * level : 0, kept = pay - wages;
  q.state = 'drinking'; q.sip = q.more ? 3 : 5; q.mood = 5; q.drink = c; save.served++; save.made[r.id] = (save.made[r.id] || 0) + 1; tutorialServed++;
  if (paid) { save.coins += kept; logIn(cafe).c += kept; save.count[cafe] = count() + 1; if (!q.special) save.sinceSpecial++; }
  Sound.fx('good'); sparkle(q.x, q.y - 46, last ? '#ffe27a' : '#ff8fb0', last ? 26 : 14, 'heart'); if (paid) bits.push({ x: q.x + 14, y: q.y - 62, vx: 0, vy: -11, t: 1.8, kind: 'coins', text: commas('+' + kept) });
  toast(!paid ? pick(THANKS) : (last ? 'Wow, a big tip!' : pick(THANKS)) + ' +' + pay + ' coins, ' + (wages ? 'wages -' + wages : 'no wages!') + (perfect && save.streak > 2 ? ' Perfect streak: ' + save.streak + '!' : ''));
  if (tutorial && tutorialServed === 3) endTutorial();
  store(); refresh(); if (paid && count() === hireAt() && teamSize(cafe) < HELPERS.length) toast('That makes ' + count() + ' orders! A new helper can join for free. Open the helper shop.'); checkFinished();
}
function mistake(msg, items = []) {
  Sound.fx('bad'); msg += wasted(items);
  // Once you finish a café, its progress is safe
  if (mode === 'challenge') save.streak = 0;
  if (mode === 'challenge' && !finished()) {
    save.miss[cafe]++; store(); refresh();
    if (save.miss[cafe] >= MAX_OOPS) { if (!losing) { losing = true; whenFree(lose); } return; }
    msg += ' Mistakes: ' + save.miss[cafe] + ' of ' + MAX_OOPS + '.';
  }
  toast(msg);
}
function endTutorial() { tutorial = false; refresh(); }

/* ───────── What should I do next? Used by the tutorial and the recipe help ───────── */
function nextStep() {
  const c = me.carry, sv = helper('server'), gt = helper('gather'), waiting = waitingGuests(), ready = guests.find(q => q.state === 'ready');
  const at = q => ({ x: q.table.x, y: q.table.y - 104, depth: q.table.y }), pot1 = { x: here.cauldron, y: 54 };
  // Skip orders a helper is already taking care of
  const skip = r => { const i = waiting.findIndex(o => o.recipe === r); if (i >= 0) waiting.splice(i, 1); };
  const busy = gt && gt.job; if (busy && (!c || c.type === 'basket')) skip(busy.recipe);
  const mx = helper('mixer'), fin = helper('finisher'), fetching = prep && mx && mx.job && !mx.carry, making = inMaking();
  if (!c || c.type === 'basket') { making.forEach(skip); if (prep && (c || fetching)) skip(prep.recipe); } else if (sv && sv.job) skip(sv.job.drink.recipe);
  let q, step;
  if (c && c.type === 'drink') { q = waiting.find(o => o.recipe === c.recipe); step = q && { text: 'Carry the drink to your guest. Tap the guest!', ...at(q) }; }
  else if (c && c.type === 'brew') { q = waiting.find(o => o.recipe === c.recipe) || { recipe: c.recipe }; step = { text: 'Now take your potion to the counter to pour it.', x: here.counter.x, y: 74 }; }
  else {
    const have = c ? c.items : [];
    if (!c && tray.length && !sv) return { text: 'A drink is ready on the counter. Tap it!', x: here.counter.x, y: 74, show: true };
    if (!c && main && !fin) return { text: 'Your potion is ready. Tap the cauldron!', ...pot1, show: true };
    if (!fin && pot && pot.done && (!c || !waiting.some(o => fits(o.recipe.items, have)))) return { text: 'A potion is ready at the mixing station. Pick it up!', x: here.station, y: 74, show: true };
    if (!c && prep && !fetching) { q = waiting.find(o => o.recipe === prep.recipe); if (q) return { text: 'Your helper brought the ingredients. Tap the cauldron!', ...pot1, show: true }; }
    if (!c && (busy || fetching || making.length) && !waiting.length && !ready) return { text: 'Your helpers are working on the next potion.' };
    q = waiting.find(o => fits(o.recipe.items, have));
    if (q) { const left = missing(q.recipe.items, have), need = left[0], more = left.filter(i => i === need).length, j = jar(need); step = need ? { text: 'Get ' + NAMES[need] + (more > 1 ? ' ×' + more : '') + ' from the shelf.', x: j.x, y: j.y - 38, depth: j.depth, jar: j } : { text: 'You have everything! Tap the cauldron.', ...pot1 }; }
    else if (ready && !have.length) { q = ready; step = { text: 'A guest is here! Tap them to take their order.', ...at(q), order: true }; }
    else if (have.length && prep) step = { text: 'Your helper finished this basket first. Tap the cauldron!', ...pot1, order: true };
    else if (!have.length && !waiting.length) step = { text: 'You can tap the floor to walk around. A guest is on the way!' };
  }
  if (!step && c) step = { text: c.type === 'basket' ? "That doesn't match an order. Tap it in your basket to put it back." : 'Nobody ordered this one. You can pour it out.' };
  if (!step) return null;
  step.show = tutorial || (q && !step.order && (save.made[q.recipe.id] || 0) < HELP_TIMES); return step;
}

/* ───────── Top bar, orders and basket ───────── */
// A word that hides on small screens to save space. Screen readers still hear it
const word = t => el('span', { className: 'word', textContent: t });
function setIcons(node, ...kids) { node.replaceChildren(...kids); }
const helping = r => tutorial || (save.made[r.id] || 0) < HELP_TIMES;
const stepIcons = r => el('span', { className: 'steps' }, ...counted(r.items, 24), '→', img(cupIcon(r.cup, r.color, null, false), 24, NAMES[r.cup]), ...(r.ice ? ['→', ...counted(Array(r.ice).fill('ice'), 24)] : []), '→', img(icon(r.top), 24, NAMES[r.top]));
function refresh() {
  if (!mode) return;
  setIcons($('count'), img(icon('heart'), 26), word(mode === 'free' ? 'Served' : 'Orders'), mode === 'free' ? String(save.served) : count() + (teamSize(cafe) === HELPERS.length ? '' : ' / ' + hireAt()));
  showMoney(); $('count').title = mode === 'free' || teamSize(cafe) === HELPERS.length ? '' : 'Next helper at ' + hireAt() + ' orders'; const free = mode === 'free', full = teamSize(cafe) === HELPERS.length;
  $('team').hidden = free || finished(); setIcons($('team'), img(icon('shop'), 26), word('Team'), teamSize(cafe) + ' / ' + HELPERS.length); $('team').classList.toggle('ok', full);
  $('oops').hidden = free || finished(); setIcons($('oops'), img(icon('oops'), 26), word('Mistakes'), (save.miss[cafe] || 0) + ' / ' + MAX_OOPS);
  const c = me.carry, box = $('carry');
  if (!c) setIcons(box, el('span', { className: 'hint', textContent: 'Empty paws' }));
  else if (c.type === 'basket') setIcons(box, ...groups(c.items).map(([i, n]) => { const b = el('button', { className: 'chip', title: 'Put back ' + NAMES[i] }, img(icon(i), 28, 'Put back ' + NAMES[i]), n > 1 ? '×' + n : ''); b.onclick = () => { c.items.splice(c.items.lastIndexOf(i), 1); if (!c.items.length) me.carry = null; refresh(); cv.focus(); }; return b; }));
  else {
    const b = el('button', { textContent: 'Pour out', title: 'Throw this away and start again' }); b.onclick = () => { me.carry = null; Sound.fx('drop'); refresh(); cv.focus(); };
    setIcons(box, img(c.type === 'drink' ? cupIcon(c.cup, c.recipe.color, c.top) : potIcon(c.recipe.color), 46, c.recipe.name), b);
  }
  const waiting = guests.filter(q => q.state === 'waiting').sort((a, b) => b.wait - a.wait);
  setIcons($('orders'), ...(waiting.length ? waiting.map(q => {
    const r = q.recipe, b = el('button', { className: 'ticket', title: 'See how to make it' }, img(drinkIcon(r), 48), el('span', {}, r.name, helping(r) ? stepIcons(r) : '')); b.onclick = () => showRecipe(r); return b;
  }) : [el('span', { className: 'hint', textContent: 'No orders yet. Tap a guest with a ! to take one.' })]));
}
// Coins, coins a minute from your other cafés, and the price of your next location. Runs whenever money comes in
function showMoney() {
  const free = mode === 'free', next = nextCafe(cafe), more = passive(); $('coins').hidden = free; if (free) { $('location').hidden = true; for (const k of ['shop', 'cafes']) $('tools').querySelector('.' + k).classList.remove('ready'); return; }
  setIcons($('coins'), img(icon('coin'), 26), word('Coins'), commas(short(save.coins)), more ? el('small', { textContent: '+' + short(more) + ' a min' }) : '');
  $('location').hidden = !next || save.open[next]; if (next) setIcons($('location'), img(icon('map'), 26), word('Location'), commas(short(Math.min(save.coins, locationCost(next))) + ' / ' + short(locationCost(next))));
  const shop = canBuy(), go = canBuyLocation(cafe), b = k => $('tools').querySelector('.' + k); b('shop').classList.toggle('ready', shop); b('cafes').classList.toggle('ready', go);
  if (go && !showMoney.told) toast('You can buy the ' + CAFES[next].name + '! Open the travel map.'); showMoney.told = go;
}
const pots = {};
function potIcon(color) { if (!pots[color]) { const p = new Px(32, 32); p.ball(16, 19, 11, 9, '#6a608a'); p.flat(16, 12, 11, 4, '#8a7fae'); p.flat(16, 12, 9, 3, color); p.rect(3, 13, 3, 6, '#8a7fae').rect(26, 13, 3, 6, '#8a7fae'); pots[color] = p.outline().c; } return pots[color]; }

/* ───────── Pop-ups ───────── */
const pop = $('pop'); let onEscape = null, live = false, later = [], losing = false;
// live = the café keeps running behind this pop-up (used while you make a potion)
// Other pop-ups wait their turn, so they never interrupt a potion
function whenFree(fn) { if (pop.open) later.push(fn); else fn(); }
function popup(title, nodes, { escape = null, running = false } = {}) {
  live = running; pop.classList.toggle('live', running); pop.classList.remove('wide'); panel = null; onEscape = escape; pop.replaceChildren(el('h2', { textContent: title }), ...nodes); pop.scrollTop = 0;
  if (!pop.open) pop.showModal(); pop.scrollTop = 0;
}
function closePop() {
  panel = null; live = false; if (pop.open) pop.close();
  while (later.length && !pop.open) later.shift()();
  if (!pop.open && mode) cv.focus({ preventScroll: true });
}
pop.addEventListener('cancel', e => { e.preventDefault(); if (onEscape) onEscape(); });
const button = (label, fn, cls = '') => { const b = el('button', { textContent: label, className: cls }); b.onclick = fn; return b; };
const row = (...kids) => el('div', { className: 'row' }, ...kids), para = t => el('p', { textContent: t });

// How a potion's price adds up
const priceTag = r => el('p', { className: 'price' }, img(icon('coin'), 24), 'Price: ' + r.items.map(k => worth(k)).join(' + ') + ' = ' + priceOf(r) + ' coins');
function showRecipe(r, fresh = false) {
  const naming = r.nameable ? [button(save.names[r.id] ? 'Change its name' : 'Name this potion', () => nameIt(r, () => showRecipe(r, fresh)))] : [];
  popup(r.name, [...(fresh && r.nameable ? [para('You discovered a new potion!')] : []), row(img(drinkIcon(r), 128)), el('div', { className: 'big-steps' },
    el('span', {}, '1. Collect ', ...counted(r.items, 36)), el('span', { textContent: listNames(r.items) }), el('span', { textContent: '2. Stir them in the cauldron' }),
    el('span', {}, '3. Pour into a ' + NAMES[r.cup], img(cupIcon(r.cup, r.color, null, false), 36)), ...(r.ice ? [el('span', {}, '4. Add ' + r.ice + ' ice cubes', img(icon('ice'), 36))] : []), el('span', {}, (r.ice ? 5 : 4) + '. Top with ' + NAMES[r.top], img(icon(r.top), 36))), ...(mode === 'challenge' ? [priceTag(r)] : []),
    row(button("Let's make it!", closePop, 'main'), ...naming)], { escape: closePop });
}
// Lets the player name a potion. The name is only saved in their own browser, so nobody else sees it.
function nameIt(r, back) {
  const box = el('input', { type: 'text', id: 'potionName', maxLength: NAME_LENGTH, value: save.names[r.id] || '', placeholder: r.original, autocomplete: 'off' });
  const keep = name => { name = name.replace(/\s+/g, ' ').trim().slice(0, NAME_LENGTH); if (name && name !== r.original) save.names[r.id] = name; else delete save.names[r.id]; store(); refresh(); Sound.fx('done'); back(); };
  const form = el('form', {}, el('label', { htmlFor: 'potionName', textContent: 'What will you call it?' }), box, row(el('button', { type: 'submit', className: 'main', textContent: 'Save name' }), el('button', { type: 'button', textContent: 'Use ' + r.original, onclick: () => keep('') })));
  form.onsubmit = e => { e.preventDefault(); keep(box.value); };
  popup('Name your potion', [row(img(drinkIcon(r), 110)), form, para('Only you can see this name. It stays on this device.')], { escape: back }); box.focus(); box.select();
}
// How to play, for new players. It opens from the title screen
const HELP = [
  ['Goal', 'Make potions for your guests, earn coins and open new cafés, from the forest all the way to a castle in the clouds.'],
  ['Controls', 'Tap where you want to go, or walk with the arrow keys and press Space to use things.'],
  ['Make a potion', 'Tap a guest with a ! to take the order. Collect the ingredients, stir them in the cauldron, then pour, add the topping and serve it. Tap an order to see its recipe.'],
  ['Coins', 'Every ingredient has a price, and they add up to the price of the potion. A wrong mix costs you the ingredients.'],
  ['Mistakes', MAX_OOPS + ' mistakes in Challenge close the café for the day. Its orders start again from 0, but you keep your coins, team and recipes.'],
  ['Helpers', 'A new helper can join after every 5 orders. They get paid for each drink they help with, and your own work is free.'],
  ['New cafés', 'Hire all ' + HELPERS.length + ' helpers, then save up to buy the next location. Your old team keeps earning coins for you.'],
  ['Just want to relax?', 'Free play has no timers and no losing.'],
];
function showHelp() { popup('How to play', [...HELP.map(([name, text]) => el('div', { className: 'how' }, el('h3', { textContent: name }), para(text))), row(button('Got it!', closePop, 'main'))], { escape: closePop }); }
function showBook() {
  const list = RECIPES.filter(r => save.seen[r.id]);
  popup('Recipe book', [...(list.length ? list : []).map(r => el('div', { className: 'recipe' }, img(drinkIcon(r), 64), el('div', {}, el('h3', { textContent: r.name + (mode === 'challenge' ? ', ' + priceOf(r) + ' coins' : '') }), el('div', { className: 'steps' },
    ...groups(r.items).map(([i, n]) => el('span', {}, img(icon(i), 28), NAMES[i] + (n > 1 ? ' ×' + n : ''))), el('span', {}, img(cupIcon(r.cup, r.color, null, false), 28), NAMES[r.cup]), ...(r.ice ? [el('span', {}, img(icon('ice'), 28), r.ice + ' ice')] : []), el('span', {}, img(icon(r.top), 28), NAMES[r.top])), r.nameable ? button(save.names[r.id] ? 'Change its name' : 'Name this potion', () => nameIt(r, showBook)) : ''))),
    para(list.length < RECIPES.length ? 'New recipes appear here when guests order them.' : 'You found every recipe in this café!'), row(button('Close book', closePop, 'main'))], { escape: closePop });
}
function lose() {
  losing = false; if (finished()) return;
  save.count[cafe] = 0; save.miss[cafe] = 0; store(); Sound.fx('bad');
  popup('This café is closing for today', [para('That was ' + MAX_OOPS + ' mistakes, so your orders in the ' + here.name + ' start again from 0.'), para('Your other cafés are safe. You keep all ' + save.coins + ' of your coins, your team and your recipes. You can do this!'), row(button('Try again', () => { later = []; closePop(); begin('challenge', cafe); }, 'main'), button('Go to title', () => { closePop(); toTitle(); }))]);
}
function winCafe(n) {
  const next = nextCafe(n); Sound.fx('win'); for (let i = 0; i < 6; i++) sparkle(here.W / 6 * (i + .5), 110 + rand(60), pick(['#ffe27a', '#ff9cc4', '#8fd8ff']), 14);
  const stay = button('Stay here', closePop), earns = para('It will earn about ' + save.rate[n] + ' coins a minute while you are in another café.'), yay = para('Your team can run this café!' + (next && !save.open[next] ? ' The next location is for sale.' : ''));
  if (next && !save.open[next]) { const b = button('Buy this location', () => askLocation(n), 'main'); b.disabled = !canBuyLocation(n); popup('You finished the ' + here.name + '!', [yay, earns, row(forSale(next)), el('h3', { textContent: 'For sale: ' + CAFES[next].name }), para(b.disabled ? 'This location costs ' + locationCost(next) + ' coins. You need ' + stillNeed(n) + '. Your team keeps earning while you save up!' : 'You have enough coins to buy it!'), row(b, stay)], { escape: closePop }); }
  else if (next) popup('You finished the ' + here.name + '!', [yay, earns, row(button("Let's go to the " + CAFES[next].name, () => { later = []; closePop(); begin('challenge', next); }, 'main'), stay)], { escape: closePop });
  else popup('You finished every café!', [row(img(icon('heart'), 88)), para('Cats everywhere love your potions! More places are being planned.'), para('You can keep serving here, or visit any café on your travel map.'), row(button('Open the travel map', () => showCafes(), 'main'), stay)], { escape: closePop });
}
/* ───────── The travel map ───────── */
// A little picture of a café: the real room with a few guests, painted small
const pictures = {};
function picture(n) {
  if (!pictures[n]) {
    const was = { g, guests, mode, camX, peek, viewW, bits }, old = cafe, c = el('canvas', { width: CAFES[n].W, height: ROOM.h });
    enterCafe(n); g = c.getContext('2d'); mode = null; camX = peek = 0; viewW = here.W; bits = []; guests = []; guests = sitters(); drawWorld();
    ({ g, guests, mode, camX, peek, viewW, bits } = was); enterCafe(old);
    const s = el('canvas', { width: 480, height: 216 }), x = s.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, (c.width - 480) / 2, 8, 480, 216, 0, 0, 480, 216); pictures[n] = s;
  }
  const i = img(pictures[n], 240, CAFES[n].name); i.height = 108; return i;
}
const sitters = () => here.tables.slice(0, 5).reduce((all, t, i) => [...all, { ...newGuest(all), table: t, x: t.x, y: t.y - 15, dir: 'front', walk: 0, path: [], state: 'drinking', drink: { recipe: here.recipes[i], cup: here.recipes[i].cup, top: here.recipes[i].top }, recipe: here.recipes[i], wait: 0, mood: 0, blink: i }], []);
// Shows every café: where you've been, where you can go and what is still locked
// Painting every café at once would freeze the map, so each picture is painted when you scroll near it, one at a time
function pictureSoon(n) {
  if (pictures[n]) return picture(n);
  const i = el('img', { width: 240, height: 108, alt: CAFES[n].name, src: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==' });
  const watch = new IntersectionObserver(seen => { if (!seen.some(s => s.isIntersecting)) return; watch.disconnect(); waiting.push([i, n]); if (waiting.length === 1) setTimeout(paintNext, 30); }, { rootMargin: '300px' });
  watch.observe(i); return i;
}
const waiting = [];
function paintNext() { const [i, n] = waiting[0]; if (i.isConnected) i.src = picture(n).src; waiting.shift(); if (waiting.length) setTimeout(paintNext, 16); }
function showCafes(free = mode === 'free') {
  const go = n => { later = []; closePop(); begin(free ? 'free' : 'challenge', n); }, have = STOPS.filter(n => save.open[n]).length, inside = n => mode && n === cafe;
  const card = (n, i) => {
    const open = free || save.open[n], done = save.done[n], c = done ? 1 : Math.min(1, save.count[n] / GOAL), before = STOPS[i - 1], sale = !open && save.open[before], b = button(inside(n) ? 'You are here' : 'Go', () => go(n), 'main'); b.disabled = !!inside(n); b.setAttribute('aria-label', b.textContent + ': ' + CAFES[n].name);
    return el('div', { className: 'place card' + (done ? ' have' : '') + (open ? '' : sale ? ' forsale' : ' locked') }, el('div', { className: 'view' }, pictureSoon(n), open ? '' : sale ? saleSign(n) : img(icon('lock'), 44, 'Locked'), el('span', { className: 'stop', textContent: i + 1 })), el('b', { textContent: CAFES[n].name }), el('span', { textContent: CAFES[n].blurb }),
      free || !open ? '' : el('div', { className: 'track' }, el('i', { style: 'width:' + c * 100 + '%' })), free ? '' : open && done ? el('span', { className: 'earns' }, img(icon('coin'), 24), inside(n) ? 'Earns ' + save.rate[n] + ' a minute when you leave' : save.rate[n] + ' coins a minute') : open ? checklist(n) : sale ? checklist(before) : el('span', { textContent: 'Finish the ' + CAFES[before].name + ' first' }), open ? b : sale ? buy(before) : '');
  };
  function buy(from) { const need = stillNeed(from), b = button(need ? 'You need ' + need : 'Buy this location', () => askLocation(from), 'main'); b.disabled = !canBuyLocation(from); return b; }
  popup('Travel map', [para(free ? 'Free play: pick any café you like!' : 'You can visit ' + have + ' of ' + STOPS.length + ' cafés. To open the next one, hire all ' + HELPERS.length + ' helpers and buy its location.'), el('div', { className: 'map' }, ...STOPS.map(card)), row(button('Close', closePop))], { escape: closePop }); pop.classList.add('wide');
  const at = STOPS.indexOf(mode ? cafe : save.at); if (at > 2) pop.querySelectorAll('.map .place')[at].scrollIntoView({ block: 'center' });      // start at the café you're in
}
function showMaker(done) {
  const look = { ...(save.look || defaultLook()) }, view = el('canvas', { width: 56, height: 68 }), form = el('div');
  const groups = [['Animal', 'animal', { cat: 'Cat', wolf: 'Wolf', fox: 'Fox', bunny: 'Bunny', bear: 'Bear' }], ['Fur', 'fur', FURS], ['Markings', 'pattern', { '': 'Plain', tabby: 'Stripes', calico: 'Patches', tuxedo: 'Tuxedo', points: 'Mask' }],
    ['Apron', 'apron', ['#4f9f8a', '#d9607f', '#6f7fd0', '#e0a03f', '#8a5fb0', '#5f8f4a']], ['Hat', 'hat', { none: 'None', witch: 'Witch hat', mushroom: 'Mushroom', flowers: 'Flowers', bow: 'Bow', leaf: 'Leaves', straw: 'Sun hat' }]];
  const names = { '#4f9f8a': 'teal', '#d9607f': 'pink', '#6f7fd0': 'blue', '#e0a03f': 'gold', '#8a5fb0': 'purple', '#5f8f4a': 'green' };
  for (const [label, key, opts] of groups) {
    const chips = el('div', { className: 'chips' }), color = key === 'fur' || key === 'apron';
    for (const v of Array.isArray(opts) ? opts : Object.keys(opts)) {
      const b = el('button', { type: 'button', textContent: color ? '' : opts[v] }); b.dataset.v = v;
      if (color) { b.style.background = key === 'fur' ? FURS[v] : v; b.setAttribute('aria-label', key === 'fur' ? v : names[v]); }
      b.setAttribute('aria-pressed', look[key] === v);
      b.onclick = () => { look[key] = v; chips.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o.dataset.v === v)); Sound.fx('pop'); }; chips.append(b);
    }
    form.append(el('fieldset', {}, el('legend', { textContent: label }), chips));
  }
  popup('Make your character', [el('div', { id: 'maker' }, view, form), row(button('Save character', () => { save.look = look; store(); closePop(); if (done) done(); }, 'main'))], { escape: save.look ? closePop : null });
  const x = view.getContext('2d');
  panel = { draw() { x.clearRect(0, 0, 56, 68); const t = time % 6; x.drawImage(drawChar(look, t < 3 ? 'front' : t < 4 ? 'right' : t < 5 ? 'back' : 'left', t < 3 ? 0 : Math.floor(time * 7) % 4, time % 3 > 2.85 ? 'blink' : ''), 0, 0); } };
}

/* ───────── Making a potion ───────── */
const PW = 240, PH = 150;
function potionPanel(title, text, extra = []) {
  const c = el('canvas', { id: 'panel', width: PW, height: PH, tabIndex: 0 }), note = para(text); popup(title, [note, c, ...extra], { running: true });
  const at = e => { const b = c.getBoundingClientRect(), k = c.clientLeft; return { x: (e.clientX - b.left - k) / (b.width - k * 2) * PW, y: (e.clientY - b.top - k) / (b.height - k * 2) * PH }; };
  c.setAttribute('aria-label', text); c.focus(); return { c, g: c.getContext('2d'), at, note };
}
const findRecipe = items => RECIPES.find(r => r.items.length === items.length && fits(r.items, items));
function brew(items, by = []) {
  const r = findRecipe(items);
  me.carry = null; Sound.fx('drop');
  if (!r) { sparkle(here.cauldron, 96, '#9a8fb0', 26, 'smoke'); refresh(); return mistake('Poof! Those don\'t mix.', items); }
  me.carry = { type: 'brew', recipe: r, stir: 0, by };   // so helpers know this order is being made
  refresh(); stir(r, items, by);
}
function stir(r, items, by = []) {
  const P = potionPanel('Stir the cauldron', 'Hold and move in circles, or hold Space. Not too fast, or it splashes!');
  const s = { a: 0, spin: 0, p: 0, splash: 0, cool: 0, hold: false, key: false, drops: [], bub: 0, end: 0 }, dark = rgb('#4a4058'), col = rgb(r.color), hi = rgb(ramp(r.color)[4]), im = P.g.createImageData(PW, PH);
  const cx = 120, cy = 78, rx = 92, ry = 58, ang = p => Math.atan2((p.y - cy) / ry, (p.x - cx) / rx);
  P.c.onpointerdown = e => { s.hold = true; s.a = ang(P.at(e)); try { P.c.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } };
  P.c.onpointerup = P.c.onpointercancel = () => s.hold = false;
  P.c.onpointermove = e => { if (!s.hold || s.end) return; const a = ang(P.at(e)); let d = a - s.a; d = Math.atan2(Math.sin(d), Math.cos(d)); s.a = a; s.moved = (s.moved || 0) + d; };
  P.c.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); s.key = true; } }; P.c.onkeyup = e => { if (e.key === ' ') s.key = false; }; P.c.onblur = () => s.key = false;
  panel = {
    s, step(dt) {
      let d = s.moved || 0; s.moved = 0; if (s.key && !s.end) { d = 5 * dt; s.a += d; }
      s.speed = (s.speed || 0) * .8 + d / dt * .2; s.spin += s.speed * dt * .7; s.cool -= dt;
      if (Math.abs(s.speed) > 19 && s.cool < 0 && !s.end) { s.splash++; s.cool = 1; Sound.fx('drop'); P.note.textContent = 'Splash! Slow and gentle.'; for (let i = 0; i < 14; i++) { const a = Math.random() * TAU; s.drops.push({ x: cx + Math.cos(a) * 70, y: cy + Math.sin(a) * 42, vx: Math.cos(a) * 70, vy: Math.sin(a) * 40 - 60, t: .7 }); } }
      s.p = Math.min(1, s.p + Math.min(Math.abs(d), 14 * dt) / (TAU * 3.5)); if (Math.abs(s.speed) > 2 && (s.bub -= dt) < 0) { s.bub = .16; Sound.fx('bubble'); }
      s.drops.forEach(o => { o.x += o.vx * dt; o.y += o.vy * dt; o.vy += 220 * dt; o.t -= dt; }); s.drops = s.drops.filter(o => o.t > 0);
      if (s.p >= 1 && !s.end) { s.end = 1.1; s.hold = s.key = false; Sound.fx('done'); P.note.textContent = 'Beautiful! Your potion is ready.'; }
      if (s.end && (s.end -= dt) <= 0) { const fin = helper('finisher'), done = { type: 'brew', recipe: r, stir: Math.max(0, 3 - s.splash), by };
        if (fin && !fin.job && waitingGuests().some(q => q.recipe === r)) { main = done; me.carry = null; } else me.carry = done;      // a free pourer takes it from here, unless you grab it first
        sparkle(here.cauldron, 92, r.color, 16); refresh(); closePop(); }
    },
    draw() {
      const q = im.data, k = s.p;
      for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
        const nx = (x - cx) / rx, ny = (y - cy) / ry, d = Math.hypot(nx, ny), i = (y * PW + x) * 4; let c;
        if (d > 1.16) { const st = (Math.floor(y / 14) % 2 * 13 + x) % 30 < 1 || y % 14 < 1; c = st ? [44, 34, 58] : [72 + (x * 7 + y * 13) % 9, 60, 84]; const glow = Math.max(0, 1.6 - d) * .5; c = c.map((v, n) => v + glow * [150, 80, 30][n]); }
        else if (d > 1) { const l = (-nx - ny) * 40 + (d > 1.08 ? 0 : -16); c = [108 + l, 98 + l, 142 + l]; }
        else {
          const a = Math.atan2(ny, nx), band = Math.sin(a * 3 + d * 9 - s.spin * 3) + .6 * Math.sin(a * 2 - d * 14 - s.spin * 2 + 2) + ((x + y) & 1 ? .13 : -.13), b = Math.round(band * 1.6) / 1.6;
          c = [0, 1, 2].map(n => { let v = dark[n] + (col[n] - dark[n]) * k; v += b > 0 ? (hi[n] - v) * b * .28 * (.4 + k) : v * b * .2; return d > .93 ? v * .7 : v; });
        }
        q[i] = c[0]; q[i + 1] = c[1]; q[i + 2] = c[2]; q[i + 3] = 255;
      }
      P.g.putImageData(im, 0, 0); const p = new Px(P.g);
      if (k < .6) { P.g.globalAlpha = 1 - k / .6; items.forEach((it, i) => { const a = i / items.length * TAU + s.spin * .8, d = .55 - k * .4; P.g.drawImage(icon(it), Math.round(cx + Math.cos(a) * rx * d - 16), Math.round(cy + Math.sin(a) * ry * d - 16), 32, 32); }); P.g.globalAlpha = 1; }
      for (let i = 0; i < 9; i++) { const t = (time * .7 + i * .37) % 1, a = i * 2.4 + s.spin * .5, R = 1 + t * 4; p.flat(cx + Math.cos(a) * rx * .7, cy + Math.sin(a) * ry * .7, R, R * .8, ramp(r.color)[t > .85 ? 4 : 3]); }
      const X = cx + Math.cos(s.a) * rx * .6, Y = cy + Math.sin(s.a) * ry * .6; p.flat(X, Y + 2, 12, 6, mix('#4a4058', r.color, Math.round(k * 10) / 10)); for (let i = 0; i < 62; i++) p.rect(X + i * .45 - 2, Y - i, 5, 1, i > 56 ? '#e2574f' : '#d9a873').rect(X + i * .45 - 2, Y - i, 1, 1, '#f5cf98'); p.ball(X, Y, 8, 5, '#c89060');
      s.drops.forEach(o => p.rect(o.x, o.y, 3, 3, ramp(r.color)[3]));
      if (k > .7) for (let i = 0; i < 12; i++) { const t = (time + i * .31) % 1; p.rect(cx + Math.sin(i * 5) * 80, cy + Math.cos(i * 7) * 40 - t * 20, t < .5 ? 2 : 1, t < .5 ? 2 : 1, '#fff6c8'); }
      p.rect(30, 140, 180, 7, '#241a34').rect(32, 142, 176 * k, 3, ramp(r.color)[3]);
    } };
}
function counterScene(g2) {
  if (here.bar) return here.bar(g2, PW, PH, time);
  const p = new Px(g2); p.rect(0, 0, PW, PH, '#4f3238'); for (let x = 0; x < PW; x += 24) p.rect(x, 0, 1, 112, '#3d2630').rect(x + 1, 0, 1, 112, '#633f42');
  for (let i = 0; i < 9; i++) p.flat(20 + i * 26, 10 + (i % 3) * 7, 4, 4, i % 2 ? '#ffd97a' : '#ffb07a'); p.rect(0, 112, PW, 38, '#b98050').rect(0, 112, PW, 3, '#efc48c'); for (let i = 0; i < 10; i++) p.rect(i * 37 % 200, 119 + i * 11 % 26, 50, 1, '#9a6640'); return p;
}
function chooseCup(c) {
  const r = c.recipe, help = helping(r);
  popup('Choose a cup', [para(help ? r.name + ' goes in a ' + NAMES[r.cup] + '.' : 'Which cup does ' + r.name + ' go in?'), row(...here.cups.map(k => { const b = button('', () => pour(c, k), 'pick' + (help && k === r.cup ? ' glowing' : '')); b.append(img(cupIcon(k, r.color, null, false), 96), NAMES[k]); return b; })), row(button('Not yet', closePop))], { escape: closePop, running: true });
}
function pour(c, cup) {
  const r = c.recipe, line = CUP_LINE[cup], P = potionPanel('Pour the potion', 'Hold to pour, or hold Space. Let go at the dotted line!'), s = { fill: 0, on: false, snd: 0, end: 0, used: false };
  const down = () => { if (!s.end) s.on = s.used = true; }, up = () => { if (!s.on) return; s.on = false; if (s.fill > line - .1) stop(); };
  const stop = () => { if (s.end) return; s.on = false; s.end = 1.2; const d = Math.abs(s.fill - line); s.q = d < .035 ? 3 : d < .08 ? 2 : d < .14 ? 1 : 0; P.note.textContent = ['Oops, a bit messy, but it still tastes good!', 'Good pour!', 'Great pour!', 'Perfect pour!'][s.q]; Sound.fx('done'); };
  P.c.onpointerdown = e => { try { P.c.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } down(); }; P.c.onpointerup = P.c.onpointercancel = up;
  P.c.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); if (!e.repeat) down(); } }; P.c.onkeyup = e => { if (e.key === ' ') up(); }; P.c.onblur = up;
  panel = {
    s, step(dt) { if (s.on) { s.fill += dt * .3; if ((s.snd -= dt) < 0) { s.snd = .11; Sound.fx('pour'); } if (s.fill >= 1) { s.fill = 1; stop(); } } if (s.end && (s.end -= dt) <= 0) { if (r.ice) addIce(c, cup, s.q); else decorate(c, cup, s.q); } },
    draw() {
      const p = counterScene(P.g), H = 84, by = 126, col = ramp(r.color), y = by - H * s.fill;
      if (s.on) { p.rect(117, 24, 6, y - 24, col[2]).rect(118, 24, 2, y - 24, col[4]); for (let i = 0; i < 5; i++) p.rect(120 + Math.sin(time * 30 + i * 2) * 9, y - 2 - Math.random() * 6, 2, 2, col[4]); }
      P.g.save(); P.g.translate(150, 18); P.g.rotate(s.on ? -.42 : -.12); const q = new Px(P.g); P.g.drawImage(potIcon(r.color), -34, -26, 64, 64); P.g.restore();
      drawCup(P.g, cup, 120, by, H, s.fill, r.color, [], time);
      const ly = Math.round(by - H * line), hw = CUP_SHAPE[cup](line) * H + 9; for (let x = -hw; x < hw; x += 6) q.rect(120 + x, ly, 3, 2, '#ffe27a'); q.poly([[120 - hw - 9, ly - 5], [120 - hw - 1, ly + 1], [120 - hw - 9, ly + 7]], '#ffe27a');
    } };
}
// Iced drinks: a scoop swings back and forth, and you drop cubes into the cup
function addIce(c, cup, q) {
  const r = c.recipe, line = CUP_LINE[cup], wide = CUP_SHAPE[cup](line) * 84, top = 126 - 84 * line, P = potionPanel('Add ' + r.ice + ' ice cubes', 'Tap or press Space when the scoop is over the cup!');
  const s = { swing: 0, x: 120, fall: null, ice: [], miss: 0, end: 0, lost: [] };
  const drop = () => { if (!s.fall && !s.end) s.fall = { x: s.x, y: 40, v: 20 }; };
  P.c.onpointerdown = drop; P.c.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); if (!e.repeat) drop(); } };
  panel = {
    s, step(dt) {
      s.swing += dt * 2.1; s.x = 120 + Math.sin(s.swing) * 72; const f = s.fall;
      if (f) {
        f.v += 380 * dt; f.y += f.v * dt; const inside = Math.abs(f.x - 120) < wide - 2;
        if (inside && f.y >= top) { s.ice.push({ k: 'ice', u: clamp((f.x - 120) / (wide * .7), -1, 1) }); s.fall = null; Sound.fx('ice'); P.note.textContent = s.ice.length < r.ice ? 'Splash! ' + (r.ice - s.ice.length) + ' more.' : 'Nice and frosty!'; if (s.ice.length === r.ice) s.end = .9; }
        else if (f.y >= 128) { s.lost.push(f.x); s.miss++; s.fall = null; Sound.fx('drop'); P.note.textContent = 'Oops, that one slid away. Try again!'; }
      }
      if (s.end && (s.end -= dt) <= 0) decorate(c, cup, q, s.ice, Math.max(0, 2 - s.miss));
    },
    draw() {
      const p = counterScene(P.g); s.lost.slice(-4).forEach(x => P.g.drawImage(icon('ice'), Math.round(x) - 9, 116, 18, 18)); drawCup(P.g, cup, 120, 126, 84, line, r.color, s.ice, time);
      if (s.fall) P.g.drawImage(icon('ice'), Math.round(s.fall.x) - 13, Math.round(s.fall.y) - 13, 26, 26);
      const x = Math.round(s.x); p.rect(x - 2, 0, 4, 18, '#8a9ab8').rect(x - 2, 0, 1, 18, '#dfe8f8'); p.ball(x, 24, 17, 9, '#a9b8d4', .3); if (!s.fall) P.g.drawImage(icon('ice'), x - 13, 8, 26, 26); p.rect(x - 17, 24, 34, 4, '#8a9ab8').rect(x - 17, 24, 34, 1, '#eef4ff');
    } };
}
function decorate(c, cup, q, ice = [], iceCoins = 0) {
  const r = c.recipe, help = helping(r), s = { k: null, tops: [] };
  const add = u => { if (!s.k || s.tops.length >= 7) return; s.tops.push({ k: s.k, u }); Sound.fx('pop'); ok.disabled = false; };
  const ok = button('Done', () => { const d = { type: 'drink', recipe: r, cup, top: s.k, stir: c.stir, pour: q, ice: iceCoins, by: c.by || [] }; me.carry = handOver(d) ? null : d; Sound.fx('done'); refresh(); closePop(); }, 'main'); ok.disabled = true;
  const picks = row(...here.tops.map(k => { const b = button('', () => { if (s.k !== k) s.tops = []; s.k = k; add(s.tops.length ? Math.random() * 2 - 1 : 0); picks.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); }, 'pick' + (help && k === r.top ? ' glowing' : '')); b.append(img(icon(k), 44), NAMES[k]); return b; }));
  const P = potionPanel('Decorate it', help ? 'Top it with ' + NAMES[r.top] + '. Then tap the drink to add more!' : 'Choose a topping, then tap the drink to add more.', [picks, row(ok)]);
  P.c.onpointerdown = e => { const at = P.at(e); if (!s.k) P.note.textContent = 'Choose a topping first.'; add(clamp((at.x - 120) / (CUP_SHAPE[cup](CUP_LINE[cup]) * 84 * .7), -1, 1)); };
  panel = { s, step() {}, draw() { counterScene(P.g); drawCup(P.g, cup, 120, 126, 84, CUP_LINE[cup] + .02, r.color, [...ice, ...s.tops], time); } };
}

/* ───────── Sparkles, hearts and smoke ───────── */
function sparkle(x, y, color, n, kind = 'dot') { for (let i = 0; i < n; i++) bits.push({ x: x + rand(24) - 12, y: y + rand(12) - 6, vx: rand(30) - 15, vy: -12 - rand(26), t: .8 + Math.random() * .8, color, kind }); }

/* ───────── Drawing the café ───────── */
function glow(ctx, x, y, r, color, a = 1) { const q = ctx.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, color); q.addColorStop(1, color + '00'); ctx.globalAlpha = a; ctx.fillStyle = q; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }
function bubble(p, x, y, w = 24, fill = '#fff6df') { const X = Math.round(x - w / 2), Y = Math.round(y); p.rect(X + 1, Y - 1, w - 2, 26, '#3a2538').rect(X - 1, Y + 1, w + 2, 22, '#3a2538').rect(X + 1, Y, w - 2, 24, fill).rect(X, Y + 1, w, 22, fill).rect(x - 3, Y + 24, 6, 2, fill).rect(x - 1, Y + 26, 2, 2, fill); }
function drawCarry(o) {
  const c = o.carry; if (!c) return; const x = Math.round(o.x + ({ left: -13, right: 13 }[o.dir] || 0)), y = Math.round(o.y - 20), p = new Px(g);
  if (c.type === 'basket') { p.ball(x, y + 6, 10, 6, '#c08c5c'); groups(c.items).slice(0, 4).forEach(([k], i, all) => g.drawImage(icon(k), x - 14 + i * (all.length > 3 ? 5 : 8), y - 8, 14, 14)); p.rect(x - 10, y + 3, 20, 3, '#e2b680'); for (let i = 0; i < 5; i++) p.rect(x - 8 + i * 4, y + 7, 2, 3, '#8a5a44'); }
  else g.drawImage(c.type === 'brew' ? potIcon(c.recipe.color) : cupIcon(c.cup, c.recipe.color, c.top), x - 12, y - 10, 24, 24);
}
// seen is 0 to 1, for guests stepping through a door. paintGuest is for guests who aren't cats
function drawBody(o, look, mood, seen = 1, paintGuest = null) {
  const f = o.walk ? Math.floor(o.walk) % 4 : 0, y = Math.round(o.y);
  g.globalAlpha = .28 * seen; new Px(g).flat(o.x, y - 1, 12, 4, '#1c1236'); g.globalAlpha = seen;
  if (o.carry && o.dir === 'back') drawCarry(o);
  g.drawImage((paintGuest || drawChar)(look, o.dir, f, mood), Math.round(o.x) - 28, y - 64); if (o.carry && o.dir !== 'back') drawCarry(o); g.globalAlpha = 1;
}
/* The camera. Far things slide less than near things when it moves, which makes a flat picture look deep.
   depth is a y position on the floor: anything on the back wall counts as 0, and the front of the room is 270. */
const nearness = y => y < 130 ? .5 : .5 + (y - 130) / 280;
const slide = depth => -Math.round(camX + peek * nearness(depth || 0));
const at = (depth, fn) => { g.setTransform(1, 0, 0, 1, slide(depth), 0); fn(); };
// How far scenery outside the window moves compared to the wall. 0 is the horizon and .5 is right outside
const far = f => Math.round(peek * (.5 - f));
// Copies a strip of the picture onto each side, backwards, so there's always something to see at the edges
function padded(c, m) {
  const o = document.createElement('canvas'); o.width = c.width + m * 2; o.height = c.height; const x = o.getContext('2d'); x.drawImage(c, m, 0);
  x.save(); x.translate(m, 0); x.scale(-1, 1); x.drawImage(c, 0, 0, m, c.height, 0, 0, m, c.height); x.restore(); x.save(); x.translate(o.width, 0); x.scale(-1, 1); x.drawImage(c, c.width - m, 0, m, c.height, 0, 0, m, c.height); x.restore(); return o;
}
function drawForestWindow(g, p, t, party) {       // sky, twinkling stars and the wooden cross
  g.save(); g.beginPath(); g.arc(218, 57, 37, 0, TAU); g.clip(); g.drawImage(art.view, 168 + far(0), 17);
  for (let i = 0; i < 7; i++) { const a = Math.sin(t * 1.3 + i * 2); if (a > 0) { p.rect(190 + (i * 23) % 58 + Math.sin(t * .5 + i) * 5 + far(.3), 60 + (i * 11) % 28 + Math.cos(t * .7 + i) * 4, 2, 2, '#fff2a0'); } }
  if (party > 0) for (let i = 0; i < 9; i++) { const x = 262 - ((t * 9 + i * 19) % 96) + far(.3), y = 74 - (i % 3) * 11 + Math.sin(t * 1.5 + i) * 4; g.globalAlpha = party; glow(g, x, y, 9, '#ffd05a', .8 * party); g.globalAlpha = party; p.ball(x, y, 2.6, 3.2, ['#ffd05a', '#ff9c6a', '#c8f07a'][i % 3], .8); g.globalAlpha = 1; }      // little lanterns for the firefly festival
  p.rect(216, 17, 4, 80, '#7a4c3a').rect(216, 17, 1, 80, '#b07a50').rect(178, 55, 80, 4, '#7a4c3a').rect(178, 55, 80, 1, '#b07a50'); g.restore();
}
// What keeps the cauldron hot: a wood fire, coals or a glowing plate
const FIRES = {
  wood(p, x, y, t) { for (let i = 0; i < 13; i++) { const h = 9 + Math.sin(t * 9 + i * 2.1) * 4 + 8 * Math.sin(i / 12 * Math.PI), X = x - 23 + i * 3.6; p.rect(X, y - h, 4, h, '#e2553f').rect(X, y - h * .7, 3, h * .7, '#ff9a3c').rect(X + 1, y - h * .38, 2, h * .38, '#ffe58a'); } p.ball(x - 12, y - 1, 11, 3, '#6b4438'); p.ball(x + 12, y - 1, 11, 3, '#5a3a34'); },
  coals(p, x, y, t) { for (let i = 0; i < 16; i++) { const a = .5 + Math.sin(t * 2 + i * 2.3) * .5; p.ball(x - 22 + i * 3, y - 2 - i % 3 * 2, 3, 2.4, a > .6 ? '#ff9a4a' : a > .3 ? '#d9583c' : '#5a3a44', a > .6 ? .6 : 0); } for (let i = 0; i < 5; i++) { const b = (t * .5 + i * .3) % 1; g.globalAlpha = 1 - b; p.rect(x - 18 + i * 9 + Math.sin(b * 5 + i) * 3, y - 6 - b * 16, 1, 1, '#ffd98a'); } g.globalAlpha = 1; },
  plate(p, x, y, t) { const a = .5 + Math.sin(t * 2.4) * .2, c = here.plate || '#5fe0ff'; p.flat(x, y - 2, 26, 4, '#2a3550'); p.flat(x, y - 3, 24, 3, mix('#2a3550', c, Math.round(a * 10) / 10)); p.flat(x, y - 3, 15, 1.8, mix('#ffffff', c, .5)); },
};
function tag(p, x, y, text, color) { const w = Math.round(text.length * 5.6 + (text.length > 4 ? 2 : 5)); p.rect(x - w / 2 - 1, y - 1, w + 2, 12, '#3a2538').rect(x - w / 2, y, w, 10, color); g.font = "14px 'VT323', monospace"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a2538'; g.fillText(text, x, y + 5.5); }
function drawWorld() {
  g.imageSmoothingEnabled = false; const p = new Px(g), t = calm ? 0 : time, T = here, C = T.cauldron, D = T.tableDrop || 0, floor = 130;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, viewW, ROOM.h);
  if (T.view) at(0, () => T.view(g, p, t, rush.boat));
  // the back wall is one piece, but the floor slides more and more toward the front
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(art.wide, 0, 0, art.wide.width, floor, slide(0) - EDGE, 0, art.wide.width, floor);
  for (let y = floor; y < ROOM.h;) { const s = slide(y); let e = y + 1; while (e < ROOM.h && slide(e) === s) e++; g.drawImage(art.wide, 0, y, art.wide.width, e - y, s - EDGE, y, art.wide.width, e - y); y = e; }
  at(0, () => {
    if (T.live) T.live(g, p, t, rush.boat);
    for (const [x, y] of T.lanterns) { const s = Math.round(Math.sin(t * .9 + x) * 1.4); if (T.drawLamp) T.drawLamp(p, x, y, s, t); else { p.rect(x, 9, 1, y - 5, '#3a2430'); p.ball(x + s, y + 9, 6, 7, T.lamp, 1); p.rect(x + s - 5, y + 2, 10, 2, '#6b4438').rect(x + s - 4, y + 15, 8, 2, '#6b4438').rect(x + s - 1, y + 7, 2, 5, '#fff8d8'); } }
    FIRES[T.fire || 'wood'](p, C, 121, t);
    g.drawImage(art.cauldron, C - 28, 59); const cc = me.carry && me.carry.type === 'brew' ? me.carry.recipe.color : main ? main.recipe.color : T.brew || '#5fc99a';
    p.flat(C, 76, 19, 4, ramp(cc)[2]); p.flat(C - 4, 75, 11, 2, ramp(cc)[3]); for (let i = 0; i < 5; i++) { const a = (t * .8 + i * .43) % 1; p.flat(C - 13 + i * 6.5, 76 - a * 3, 1 + a * 2, 1 + a * 1.6, ramp(cc)[4]); }
    for (let i = 0; i < 6; i++) { const a = (t * .3 + i / 6) % 1; g.globalAlpha = (1 - a) * .3; p.flat(C + Math.sin(a * 6 + i * 2) * 9, 71 - a * 42, 3 + a * 6, 2 + a * 5, ramp(cc)[4]); } g.globalAlpha = 1;
  });

  // everyone and every table, back to front
  const list = !mode ? [] : [{ y: me.y, d: () => drawBody(me, save.look || defaultLook(), (time % 4.3) > 4.15 ? 'blink' : '') }];
  if (mode) for (const s of staff) list.push({ y: s.y, d: () => drawBody(s, lookOf(s.h), (time + homeOf(s.h).x) % 4.7 > 4.55 ? 'blink' : '') });
  if (mode && helper('mixer')) list.push({ y: 129, d: () => {
    const X = T.station, col = pot ? pot.recipe.color : '#5f7f8a';
    g.drawImage(stationArt, X - 22, 80); if (T.fire === 'plate') p.rect(X - 7, 122, 15, 4, mix('#2a3550', T.plate || '#5fe0ff', .6)).rect(X - 6, 123, 13, 1, '#ffffff'); else for (let i = 0; i < 4; i++) { const h = 5 + Math.sin(t * 9 + i * 2) * 2; p.rect(X - 7 + i * 4, 128 - h, 3, h, '#ff8a3c').rect(X - 6 + i * 4, 128 - h * .5, 1, h * .5, '#ffe58a'); }
    p.flat(X, 94, 14, 3.2, ramp(col)[2]); p.flat(X - 3, 93, 8, 1.6, ramp(col)[3]);
    const a = pot && !pot.done ? t * 5 : .6, sx = X + Math.cos(a) * 8, sy = 94 + Math.sin(a) * 2; for (let i = 0; i < 18; i++) p.rect(sx + i * .4, sy - i, 2, 1, i > 15 ? '#e2574f' : '#d9a873');
    if (pot) for (let i = 0; i < 4; i++) { const b = (t * .5 + i / 4) % 1; g.globalAlpha = (1 - b) * .4; p.flat(X + Math.sin(b * 6 + i * 2) * 7, 89 - b * 30, 2 + b * 4, 2 + b * 3, ramp(col)[4]); } g.globalAlpha = 1;
  } });
  if (prep) list.push({ y: 129, d: () => drawCarry({ x: C - 40, y: 142, dir: 'front', carry: { type: 'basket', items: prep.items } }) });
  const left = helper('server'); if (left && left.job && !left.carry) list.push({ y: 129, d: () => g.drawImage(cupIcon(left.job.drink.cup, left.job.drink.recipe.color, left.job.drink.top), T.counter.x - 40, 70, 24, 24) });
  if (mode) tray.forEach((d, i) => list.push({ y: 129, d: () => g.drawImage(cupIcon(d.cup, d.recipe.color, d.top), T.counter.x - 24 + i * 15, 70, 24, 24) }));
  // every jar has a little tag: what that ingredient adds to a potion's price
  if (mode === 'challenge') for (const j of T.jars) if (stocked(j.k)) list.push({ y: (j.depth || 0) + .1, d: () => tag(p, j.x, j.y - 5, String(worth(j.k)), '#fff0c8') });
  // ingredients you haven't bought yet are covered up, with their price on a tag
  if (mode === 'challenge') for (const j of T.jars) if (!stocked(j.k)) list.push({ y: (j.depth || 0) + .1, d: () => { g.globalAlpha = .72; p.rect(j.x - 13, j.y - 27, 26, 27, '#2a1d38'); g.globalAlpha = 1; g.drawImage(icon('lock'), j.x - 8, j.y - 29, 16, 16); tag(p, j.x, j.y - 12, String(stockCost(j.k)), save.coins >= stockCost(j.k) ? '#a9e394' : '#ffe6a8'); } });
  for (const f of T.furniture || []) list.push({ y: f.y, d: () => g.drawImage(art[f.art], f.x, f.top) });
  for (const q of guests) list.push({ y: q.y, d: () => {
    const sit = ['ready', 'waiting', 'drinking'].includes(q.state), o = sit ? { ...q, y: q.y - 1 + (q.mood && !calm ? -Math.abs(Math.round(Math.sin(time * 6) * 2)) : 0) } : q;
    drawBody(o, q.look, q.mood ? 'happy' : (time + q.blink) % 5 > 4.85 ? 'blink' : '', T.door.back ? clamp((q.y - T.door.y + Math.abs(q.x - T.door.x)) / 12, 0, 1) : 1, q.type.art);
  } });
  for (const tb of T.tables) list.push({ y: tb.y, d: () => {
    g.globalAlpha = .3; p.flat(tb.x, tb.y + 1, 27, 6, '#1c1236'); g.globalAlpha = 1; g.drawImage(art.table, tb.x - 28, tb.y - 36);
    if (T.drawCandle) T.drawCandle(p, tb.x + 15, tb.y - 30 + D, t); else { const f = Math.sin(t * 11 + tb.x) > 0 ? 1 : 0; p.rect(tb.x + 14, tb.y - 32 - f, 2, 3 + f, '#ffcf5e').rect(tb.x + 14, tb.y - 30, 2, 1, '#fff8d8'); }
    const q = guests.find(q => q.table === tb && q.state === 'drinking'); if (q) g.drawImage(cupIcon(q.drink.cup, q.drink.recipe.color, q.drink.top), tb.x - 14, tb.y - 46 + D, 24, 24);
  } });
  list.sort((a, b) => a.y - b.y).forEach(o => at(o.y, o.d));

  // mood lighting: paint shadows and lamps on their own sheet, then lay it over the room
  const warm = T.fireLight || '#ff8a3c', candle = T.candleLight || '#ffb04c';
  L.setTransform(1, 0, 0, 1, EDGE, 0); L.globalCompositeOperation = 'source-over'; L.fillStyle = T.ambient; L.fillRect(-EDGE, 0, lightMap.width, ROOM.h); L.globalCompositeOperation = 'lighter';
  T.lanterns.forEach(([x, y], i) => glow(L, x, y + 14, 74, T.lampPool || '#d98a3c', (.75 + Math.sin(t * 3 + i * 2) * .06) * T.warm)); T.tables.forEach((b, i) => glow(L, b.x + 16, b.y - 30, 44, T.candlePool || '#b86a30', (.75 + Math.sin(t * 3 + i * 2 + 10) * .06) * T.warm));
  glow(L, C, 116, 100 + Math.sin(t * 8) * 4, warm, .8 * T.warm); for (const [x, y, r] of T.windowLight) glow(L, x, y, r, T.sky, .6); glow(L, T.W / 2 - 10, 160, 90, T.floor, .5); if (mode) glow(L, me.x, me.y - 24, 48, '#9a7050', .45);
  T.plants.forEach(([x, y, r, c]) => glow(L, x, y, r, c || '#3cc8b8', .5)); if (mode && helper('mixer')) glow(L, T.station, 118, 50, T.fire === 'plate' ? warm : '#d9783c', .7);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.drawImage(lightMap, slide(180) - EDGE, 0); g.globalCompositeOperation = 'lighter';
  at(0, () => { for (const [x, y] of T.lanterns) glow(g, x, y + 9, 30, T.lampLight, T.lampGlow); glow(g, C, 114, 46, T.fireLight || '#ff7a2c', .3 + Math.sin(t * 9) * .04); }); for (const tb of T.tables) at(tb.y, () => glow(g, tb.x + 15, tb.y - 31 + D, 17, candle, .35));
  if (T.fly) for (const f of flies) at(f.y, () => { const x = f.x * T.W + Math.sin(t * .4 + f.s) * 26, y = f.y + Math.cos(t * .5 + f.s * 2) * 14, a = Math.max(0, Math.sin(t * 1.4 + f.s * 3)); if (a > .05) { glow(g, x, y, 9, T.fly, a * .5); g.globalAlpha = a; p.rect(x, y, 1, 1, '#ffffd0'); g.globalAlpha = 1; } });
  g.globalCompositeOperation = 'source-over';
  if (T.air) at(200, () => T.air(g, p, t));
  if (art.front) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(art.front, -Math.round(camX + peek * 1.9) - 40, 0); }   // closest to the camera, so it slides the most

  // order bubbles stay bright above the lighting
  if (mode && pot) at(0, () => {
    if (pot.done) { const b = Math.round(Math.sin(t * 5) * 1.5); bubble(p, T.station, 48 + b); g.drawImage(potIcon(pot.recipe.color), T.station - 11, 49 + b, 22, 22); }
    else p.rect(T.station - 13, 74, 26, 5, '#3a2538').rect(T.station - 12, 75, 24 * (1 - pot.t / MIX_TIME), 3, '#8fe07a');
  });
  if (mode && main) at(0, () => { const b = Math.round(Math.sin(t * 5) * 1.5); bubble(p, C, 32 + b); g.drawImage(potIcon(main.recipe.color), C - 11, 33 + b, 22, 22); });
  const fin = mode && helper('finisher'); if (fin && fin.carry && !fin.path.length) at(0, () => { p.rect(fin.x - 13, 74, 26, 5, '#3a2538').rect(fin.x - 12, 75, 24 * clamp(1 - fin.left / POUR_TIME, 0, 1), 3, '#8fe07a'); });
  for (const q of guests) at(q.y, () => {
    if (!mode) return; const x = clamp(q.x, 16, T.W - 16), y = q.y - 84; if (q.special && ['ready', 'waiting'].includes(q.state)) for (let i = 0; i <= q.more; i++) g.drawImage(icon('star'), x + 14, y - 3 + i * 11, 12, 12);
    if (q.state === 'ready') { const b = Math.round(Math.sin(t * 5) * 1.5); bubble(p, x, y + b, 24, q.special ? '#ffc4e4' : q.rush ? '#ffdf7a' : undefined); p.rect(x - 2, y + 5 + b, 4, 9, '#d9486f').rect(x - 2, y + 16 + b, 4, 4, '#d9486f'); }
    if (q.state === 'waiting') { bubble(p, x, y, 24, q.special ? '#ffc4e4' : q.rush ? '#ffdf7a' : undefined); g.drawImage(drinkIcon(q.recipe), x - 12, y, 24, 24); if (mode === 'challenge') { const left = clamp(1 - q.wait / patience(q), 0, 1); p.rect(x - 9, y + 25, 18, 3, '#3a2538').rect(x - 9, y + 25, 18 * left, 3, left > .5 ? '#7fd06a' : left > 0 ? '#ffc85a' : '#a08a98'); } }
  });
  for (const b of bits) at(b.y, () => { g.globalAlpha = Math.min(1, b.t * 2); if (b.kind === 'heart') g.drawImage(icon('heart'), Math.round(b.x), Math.round(b.y), 11, 11); else if (b.kind === 'coins') { g.font = "16px 'VT323', monospace"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a2538'; for (const [a, c] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.fillText(b.text, Math.round(b.x) + a, Math.round(b.y) + c); g.fillStyle = '#ffe27a'; g.fillText(b.text, Math.round(b.x), Math.round(b.y)); } else if (b.kind === 'smoke') p.flat(b.x, b.y, 6 - b.t * 2, 5 - b.t * 2, b.color); else p.rect(b.x, b.y, 2, 2, b.color); }); g.globalAlpha = 1;
  if (!mode) return;
  g.setTransform(1, 0, 0, 1, 0, 0); const n = nextStep(), hint = n && n.show && n.x !== undefined && !pop.open ? { x: n.x + slide(n.depth), y: n.y } : null;
  said = []; for (const q of guests) if (q.say) speech(p, q, hint);
  // the bouncing helper arrow, which slides to the edge if its target is off the screen
  if (hint) {
    const x = clamp(hint.x, 14, viewW - 14), b = Math.sin(time * 6) * 3, on = hint.x === x, y = Math.max(16, hint.y) + (on ? b : 26), arrow = hint.x < 14 ? [[-9, 0], [3, -9], [3, 9]] : !on ? [[9, 0], [-3, -9], [-3, 9]] : [[-8, -9], [8, -9], [0, 2]];
    p.poly(arrow.map(([a, c]) => [x + a * 1.35, y + c * 1.35 + (on ? 1 : 0)]), '#3a2538'); p.poly(arrow.map(([a, c]) => [x + a, y + c]), '#ffe27a');
  }
  for (const q of guests) { const X = q.x + slide(q.y); if (q.state === 'ready' && (X < 0 || X > viewW)) { const x = X < 0 ? 12 : viewW - 12; bubble(p, x, q.y - 60, 16); p.rect(x - 1, q.y - 55, 3, 8, '#d9486f').rect(x - 1, q.y - 45, 3, 3, '#d9486f'); } }
}
let said = [];      // the words already on screen, so two guests never talk over each other
// Where a guest's words go: beside their head, or nowhere if that would cover an order bubble or the hint arrow
function speechBox(q, w, h, hint) {
  const X = q.x + slide(q.y), y = Math.round(q.y - 52);
  for (const l of [Math.round(X + 18), Math.round(X - 18 - w)]) {
    const hits = l < 2 || said.some(o => l < o.l + o.w + 5 && l + w + 5 > o.l && y < o.y + h + 4 && y + h + 4 > o.y) || l + w > viewW - 2 || (hint && hint.x > l - 14 && hint.x < l + w + 14 && hint.y > y - 14 && hint.y < y + h + 16) || guests.some(o => { const ox = o.x + slide(o.y), oy = o.y - 84; return ['ready', 'waiting'].includes(o.state) && ox + 15 > l && ox - 15 < l + w && oy + 30 > y && oy - 4 < y + h; });
    if (!hits) return { l, y, right: l > X };
  }
  return null;
}
function speech(p, q, hint) {
  g.font = "16px 'VT323', monospace"; const w = Math.ceil(g.measureText(q.say.text).width) + 8, h = 15, b = speechBox(q, w, h, hint); if (!b) return; const { l, y } = b; said.push({ l, y, w });
  p.rect(l - 1, y, w + 2, h, '#3a2538').rect(l, y - 1, w, h + 2, '#3a2538').rect(l, y, w, h, '#ffffff').rect(b.right ? l - 3 : l + w, y + 7, 3, 3, '#ffffff'); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#3a2538'; g.fillText(q.say.text, l + 4, y + 8);
}

/* ───────── Mouse, touch and keyboard ───────── */
const keys = {}, WALK = { ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0], ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1] };
// sx is where you tapped on the screen. Near and far things slide by different amounts, so each one checks its own distance
function thingAt(sx, y) {
  const X = depth => sx - slide(depth);
  const q = guests.find(q => Math.abs(X(q.table.y) - q.table.x) < 28 && y > q.table.y - 96 && y < q.table.y + 2 && ['ready', 'waiting'].includes(q.state) && !guests.some(o => o !== q && o.table.y > q.table.y && Math.abs(X(o.table.y) - o.table.x) < 26 && y > o.table.y - 70)); if (q) return { kind: 'guest', q };
  const j = here.jars.filter(j => Math.abs(X(j.depth) - j.x) < 20 && y > j.y - 30 && y < j.y + 4).sort((a, b) => Math.abs(X(a.depth) - a.x) - Math.abs(X(b.depth) - b.x))[0]; if (j) return { kind: 'jar', j };
  const x = X(0); if (Math.abs(x - here.cauldron) < 36 && y > 44 && y < 128) return { kind: 'cauldron' }; if (helper('mixer') && Math.abs(x - here.station) < 24 && y > 46 && y < 132) return { kind: 'station' }; if (x > here.counter.l && x < here.counter.r && y > 40 && y < 130) return { kind: 'counter' }; return null;
}
cv.addEventListener('pointerdown', e => {
  if (!mode) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * viewW, y = (e.clientY - r.top) / r.height * ROOM.h; cv.focus({ preventScroll: true });
  goTo(thingAt(x, y) || { x: clamp(x - slide(y), 16, here.W - 16), y: clamp(y, 124, 262) });
});
// Moving the mouse lets you peek around the room. Fingers don't, so the room holds still while you tap
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const r = cv.getBoundingClientRect(); mouse = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); } });
document.documentElement.addEventListener('pointerleave', () => mouse = 0);
function nearest() {
  const all = [...here.jars.map(j => ({ t: { kind: 'jar', j }, ...jarSpot(j) })), { t: { kind: 'cauldron' }, x: here.cauldron, y: 138 }, { t: { kind: 'counter' }, x: here.counter.x, y: 138 }, ...(helper('mixer') ? [{ t: { kind: 'station' }, x: here.station - 6, y: 138 }] : []), ...guests.filter(q => ['ready', 'waiting'].includes(q.state)).map(q => ({ t: { kind: 'guest', q }, x: q.table.x, y: q.table.y - 4 }))];
  // Jars can share a spot, so choose the one the player still needs
  const n = nextStep(), want = j => (n && n.jar === j ? -30 : 0) + (me.carry && me.carry.items && me.carry.items.includes(j.k) ? 25 : 0);
  return all.map(o => ({ ...o, d: Math.hypot(o.x - me.x, o.y - me.y) })).filter(o => o.d < 46).map(o => ({ ...o, d: o.d + (o.t.j ? want(o.t.j) : 0) })).sort((a, b) => a.d - b.d)[0];
}
cv.addEventListener('keydown', e => {
  if (!mode) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (WALK[k]) { e.preventDefault(); keys[k] = true; }
  if ((k === ' ' || k === 'Enter' || k === 'e') && !e.repeat) { e.preventDefault(); const n = nearest(); if (n) use(n.t); }
  const j = k.length === 1 && here.jars['123456789'.indexOf(k)]; if (j) goTo({ kind: 'jar', j });
});
addEventListener('keyup', e => delete keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]);
const letGo = () => { for (const k in keys) delete keys[k]; }; cv.addEventListener('blur', letGo); addEventListener('blur', letGo);

function updateMe(dt) {
  let dx = 0, dy = 0; for (const k in keys) if (WALK[k]) { dx += WALK[k][0]; dy += WALK[k][1]; } dx = Math.sign(dx); dy = Math.sign(dy);
  if (dx || dy) {
    me.path = []; me.then = null; const s = WALK_SPEED * dt / Math.hypot(dx, dy), ok = (x, y) => !blocked(x, y) && y < 263;
    if (ok(me.x + dx * s, me.y)) me.x += dx * s; if (ok(me.x, me.y + dy * s)) me.y += dy * s; me.dir = dx ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'front' : 'back'; me.walk += dt * 9;
  } else {
    moveAlong(me, WALK_SPEED, dt);
    if (!me.path.length && me.then) { const t = me.then; me.then = null; if (t.face) me.dir = t.face; use(t.target); }
  }
  if (me.walk && (afterStep -= dt) < 0) { afterStep = .24; Sound.fx('step'); }
}

/* ───────── Starting up and running ───────── */
function resize() {
  const s = $('stage').getBoundingClientRect(); if (!s.width || !s.height) return;
  viewW = clamp(Math.round(ROOM.h * s.width / s.height), 190, here.W); const k = Math.min(s.width / viewW, s.height / ROOM.h);
  if (cv.width !== viewW || cv.height !== ROOM.h) { cv.width = viewW; cv.height = ROOM.h; } cv.style.width = Math.floor(viewW * k) + 'px'; cv.style.height = Math.floor(ROOM.h * k) + 'px';
}
new ResizeObserver(resize).observe($('stage'));
function begin(m, n = save.at) {
  if (!save.look) return showMaker(() => begin(m, n));
  if (m === 'challenge') { if (!save.open[n]) n = save.open[save.at] ? save.at : 1; save.at = n; }      // you can only work in cafés you own
  enterCafe(n); mode = m; save.plays++; tutorial = save.plays <= TUTORIAL_PLAYS; tutorialServed = 0; store(); resetWorld();
  $('title').hidden = true; $('hud').hidden = $('bar').hidden = false; $('coach').hidden = !tutorial; refresh(); resize(); camX = clamp(me.x - viewW / 2, 0, here.W - viewW); cv.focus({ preventScroll: true });
}
function toTitle() {
  mode = null; tutorial = false; store(); enterCafe(save.at); resetWorld(); me.x = here.W / 2; $('title').hidden = false; $('hud').hidden = $('bar').hidden = $('coach').hidden = $('toast').hidden = true;
  $('challengeInfo').textContent = here.name + (finished() ? (nextCafe(cafe) && !save.open[nextCafe(cafe)] ? ': buy your next location!' : ': finished!') : ': team ' + teamSize(cafe) + ' of ' + HELPERS.length);
  guests = sitters().slice(0, 4);                    // guests sit in the café behind the title
}
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => b.dataset.mode === 'free' ? showCafes(true) : begin('challenge'));
$('help').onclick = () => showHelp(); $('change').onclick = () => showMaker(); $('cafes').onclick = () => showCafes(false); $('coach').querySelector('button').onclick = () => { endTutorial(); cv.focus(); };
addEventListener('pointerdown', () => Sound.start(), true); addEventListener('keydown', () => Sound.start(), true);
for (const [k, label] of [['shop', 'Helper shop'], ['cafes', 'Travel map'], ['book', 'Recipe book'], ['music', 'Music'], ['nature', 'Nature sounds'], ['sound', 'Potion sounds'], ['home', 'Go to title']]) {
  const b = el('button', { title: label, className: k }, img(icon(k === 'cafes' ? 'map' : k), 30, label));
  if (k === 'cafes') b.onclick = () => showCafes(); else if (k === 'shop') b.onclick = showShop; else if (k === 'book') b.onclick = showBook; else if (k === 'home') b.onclick = toTitle;
  else { b.setAttribute('aria-pressed', Sound.on[k]); b.onclick = () => { Sound.toggle(k); b.setAttribute('aria-pressed', Sound.on[k]); save.sound = { ...Sound.on }; store(); }; }
  $('tools').append(b);
}
$('team').onclick = showShop; $('location').onclick = () => showCafes();
function update(dt) {
  time += dt;
  bits.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt; }); bits = bits.filter(b => b.t > 0);
  // Reading a recipe or shopping pauses the café, but making a potion doesn't
  const running = mode && (!pop.open || live);
  if (pop.open && panel && panel.step) panel.step(dt);
  if (running) { updateMoney(dt); updateGuests(dt); updateStaff(dt); if (!pop.open) updateMe(dt); }
  // The camera follows you, and leans a little toward where you walk or point. It holds still for players who turn motion off
  const room = here.W - viewW, want = clamp(me.x - viewW / 2, 0, room); camX += (want - camX) * Math.min(1, dt * 6);
  const lean = calm ? 0 : clamp((me.x / here.W - .5) * 18 + mouse * 7, -16, 16); peek += (lean - peek) * Math.min(1, dt * 3.5);
  const n = tutorial && !pop.open && nextStep(); $('coach').hidden = !tutorial || !mode; if (n && $('coach').firstChild.textContent !== n.text) $('coach').firstChild.textContent = n.text;
}
let last = 0;
function frame(now) { const dt = clamp((now - last) / 1000, .001, .05); last = now; update(dt); drawWorld(); if (panel && panel.draw) panel.draw(); requestAnimationFrame(frame); }
toTitle(); resize(); requestAnimationFrame(frame);
