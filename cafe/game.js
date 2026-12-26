'use strict';
/* Cat Potion Café: the rules of the game. */

/* ───────── Things that are easy to change ───────── */
const GOAL = 100;            // correct orders needed to finish the first café
const MAX_OOPS = 10;         // mistakes allowed in Challenge
const HELP_TIMES = 3;        // how many times the game walks you through each recipe
const TUTORIAL_PLAYS = 2;    // the tutorial shows the first 2 times you play
const WALK_SPEED = 115;
const MIX_TIME = 7;          // seconds the mixer needs for one potion
const SHOP_OPENS = 12;       // guests to serve before the helper shop opens
const HELPER_COINS = 10;     // what each helper costs...
const HELPER_ORDERS = 1;     // ...and how much your order count goes down (Challenge only)
const HELPERS = [
  { id: 'taker', name: 'Order taker', about: 'Walks to your guests and takes their orders.', look: { animal: 'bunny', fur: 'cream', pattern: '', apron: '#d9607f', hat: 'bow' }, home: { x: 254, y: 146 } },
  { id: 'gather', name: 'Ingredient gatherer', about: 'Brings all the ingredients for an order to the cauldron.', look: { animal: 'fox', fur: '#e8834a', pattern: '', apron: '#5f8f4a', hat: 'leaf' }, home: { x: 150, y: 146 } },
  { id: 'mixer', name: 'Potion mixer', about: 'Comes with a second mixing station and stirs potions there. You can drop off a basket too.', look: { animal: 'cat', fur: 'black', pattern: '', apron: '#8a5fb0', hat: 'witch' }, home: { x: 216, y: 138 } },
  { id: 'server', name: 'Drink server', about: 'Carries your finished drinks to the guests.', look: { animal: 'bear', fur: 'brown', pattern: '', apron: '#6f7fd0', hat: 'none' }, home: { x: 372, y: 152 } },
];
const RECIPES = [
  { id: 'tea', name: 'Mossy Mint Tea', items: ['mint', 'dew', 'honey'], cup: 'teacup', top: 'flower', color: '#6fd08a', from: 0 },
  { id: 'fizz', name: 'Moonberry Fizz', items: ['berry', 'dew', 'star'], cup: 'bottle', top: 'stardust', color: '#8a78f0', from: 2 },
  { id: 'cocoa', name: 'Glowcap Cocoa', items: ['glow', 'honey', 'star'], cup: 'mug', top: 'cream', color: '#c98256', from: 5 },
  { id: 'cider', name: 'Sunset Cider', items: ['honey', 'berry', 'mint'], cup: 'mug', top: 'stardust', color: '#ff8f5e', from: 9 },
  { id: 'purr', name: 'Midnight Purrtion', items: ['berry', 'glow', 'dew'], cup: 'bottle', top: 'shroomlet', color: '#4fb8dc', from: 14 },
  // Players can give these ones their own names
  { id: 'float', name: 'Firefly Float', items: ['mint', 'star', 'glow'], cup: 'teacup', top: 'cream', color: '#c3dc58', from: 20, nameable: true },
  { id: 'cloud', name: 'Rosy Cloud', items: ['berry', 'star', 'honey'], cup: 'mug', top: 'flower', color: '#f58ab8', from: 30, nameable: true },
  // Bigger potions need more ingredients and earn more coins
  { id: 'hug', name: 'Forest Hug', items: ['acorn', 'acorn', 'honey', 'glow', 'cherry'], cup: 'mug', top: 'shroomlet', color: '#b9784c', from: 50, nameable: true },
  { id: 'twinkle', name: 'Cherry Twinkle', items: ['cherry', 'cherry', 'star', 'dew', 'mint'], cup: 'bottle', top: 'flower', color: '#f0506e', from: 58, nameable: true },
  { id: 'owl', name: 'Owl Lullaby', items: ['feather', 'feather', 'berry', 'berry', 'glow', 'acorn', 'dew'], cup: 'teacup', top: 'stardust', color: '#6a62d8', from: 68, nameable: true },
  { id: 'grand', name: 'Grand Moonlight', items: ['berry', 'glow', 'honey', 'mint', 'star', 'dew', 'acorn', 'cherry', 'feather'], cup: 'teacup', top: 'shroomlet', color: '#f2c84e', from: 80, nameable: true },
  { id: 'frost', name: 'Frosty Fern', items: ['glow', 'mint', 'dew'], cup: 'bottle', top: 'cream', color: '#8fe6dc', from: 40, nameable: true },
];
RECIPES.sort((a, b) => a.from - b.from);
const HOLDS = 9;             // most ingredients the basket and cauldrons can hold
const EXTRA_PAY = 3;         // extra coins for each ingredient after the third
const NAME_LENGTH = 22;      // longest name a player can type
// Asking for a potion's name gives the player's own name for it, or the original if they didn't pick one
RECIPES.forEach(r => { const original = r.name; r.original = original; Object.defineProperty(r, 'name', { get: () => (r.nameable && save.names[r.id]) || original }); });
const NAMES = { berry: 'moonberries', glow: 'glowcaps', honey: 'honey', mint: 'mint leaves', star: 'star petals', dew: 'dewdrops', acorn: 'acorns', cherry: 'cherries', feather: 'owl feathers',
                mug: 'mug', teacup: 'teacup', bottle: 'bottle', cream: 'whipped cream', flower: 'flowers', shroomlet: 'tiny mushrooms', stardust: 'stardust' };
const CUPS = ['mug', 'teacup', 'bottle'], TOPS = ['cream', 'flower', 'shroomlet', 'stardust'];
const THANKS = ['Purrfect!', 'So cozy!', 'Yum!', 'Mmm, magic!', 'My favorite!', 'Pawsome!'];

/* ───────── Saving ───────── */
const SAVE_KEY = 'cozy-potion-cafe';
let save = { look: null, orders: 0, oops: 0, coins: 0, served: 0, made: {}, seen: {}, plays: 0, cafe2: false, helpers: {}, names: {}, sound: {} };
try { save = Object.assign(save, JSON.parse(localStorage.getItem(SAVE_KEY)) || {}); } catch (e) { /* start fresh */ }
Object.assign(Sound.on, save.sound);
function store() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* saving is turned off */ } }

/* ───────── Handy helpers ───────── */
const $ = id => document.getElementById(id);
const rand = n => Math.floor(Math.random() * n), pick = a => a[rand(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }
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
function toast(msg) { $('toast').textContent = msg; $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 3200); }

/* ───────── The world ───────── */
const cv = $('world'), g = cv.getContext('2d');
const roomArt = paintRoom(), viewArt = paintView(), tableArt = paintTable(), cauldronArt = paintCauldron(), stationArt = paintStation(), STATION = { x: 188, y: 128 };
const lightMap = document.createElement('canvas'); lightMap.width = ROOM.w; lightMap.height = ROOM.h;
const L = lightMap.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode = null, time = 0, tutorial = false, tutorialServed = 0, camX = 0, viewW = 480, spawnIn = 1, panel = null, afterStep = 0;
let me, guests = [], bits = [], staff = [], prep = null, pot = null;   // prep = the basket a helper left at the cauldron
const flies = Array.from({ length: 16 }, (_, i) => ({ x: rand(480), y: 100 + rand(160), s: i * 1.7 }));
const defaultLook = () => ({ animal: 'cat', fur: 'orange', pattern: 'tabby', apron: '#4f9f8a', hat: 'witch' });
function resetWorld() { me = { x: 290, y: 160, dir: 'front', path: [], walk: 0, then: null, carry: null }; guests = []; spawnIn = .6; prep = null; pot = null; later = []; losing = false; staff = []; HELPERS.forEach(h => { if (save.helpers[h.id]) addStaff(h); }); }

// Where you can't walk
const BLOCKS = [[290, 114, 56, 14], [364, 114, 116, 15], ...TABLES.map(t => [t.x - 22, t.y - 12, 44, 14])];
const blocked = (x, y) => x < 14 || x > 466 || y < 122 || (y > 264 && Math.abs(x - 240) > 20) || y > 286 || (y < 131 && Math.abs(x - STATION.x) < 24 && staff.some(s => s.h.id === 'mixer')) || BLOCKS.some(b => x > b[0] - 5 && x < b[0] + b[2] + 5 && y > b[1] - 2 && y < b[1] + b[3] + 2);
const clear = (a, b) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 3); for (let i = 1; i <= n; i++) if (blocked(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false; return true; };
// Finds a way around the tables by spreading out one square at a time
function findPath(from, to) {
  if (clear(from, to)) return [to];
  const S = 6, cols = 80, rows = 48, id = (x, y) => y * cols + x, sx = clamp(Math.floor(from.x / S), 0, cols - 1), sy = clamp(Math.floor(from.y / S), 0, rows - 1);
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
function guestLook() {
  if (Math.random() < .72) return { animal: 'cat', fur: pick(['orange', 'cream', 'grey', 'black', 'white', 'brown', 'silver']), pattern: pick(['', 'tabby', 'tabby', 'calico', 'points', 'tuxedo']), hat: pick(['none', 'none', 'none', 'leaf', 'flowers', 'bow', 'mushroom']), scarf: pick([null, null, '#e2574f', '#5fa8d8', '#e8b84a', '#8f6fd0']) };
  const animal = pick(['fox', 'bunny', 'bear', 'deer']);
  return { animal, fur: { fox: '#e8834a', bunny: pick(['cream', 'grey', 'white']), bear: 'brown', deer: '#c98f5e' }[animal], pattern: '', hat: pick(['none', 'leaf', 'flowers']), scarf: pick([null, '#6fae62', '#e2574f']) };
}
const known = () => RECIPES.filter(r => mode === 'free' || r.from <= save.orders || save.seen[r.id]);
const maxGuests = () => { if (tutorial && tutorialServed < 2) return 1; const n = mode === 'free' ? save.served + 6 : save.orders; return n < 2 ? 1 : n < 5 ? 2 : n < 10 ? 3 : n < 25 ? 4 : 5; };
function addGuest() {
  const free = TABLES.filter(t => !guests.some(q => q.table === t)); if (!free.length) return;
  const table = pick(free), list = known(), fresh = list.find(r => !save.seen[r.id]), first = tutorial && tutorialServed === 0;
  const q = { look: guestLook(), table, recipe: first ? RECIPES[0] : fresh && !guests.some(o => o.recipe === fresh) ? fresh : pick(list), x: 240, y: 284, dir: 'back', walk: 0, state: 'in', wait: 0, mood: 0, blink: rand(5) };
  q.path = findPath(q, { x: table.x, y: table.y - 15, force: true }); guests.push(q); Sound.fx('bell');
}
function updateGuests(dt) {
  if ((spawnIn -= dt) <= 0 && guests.length < maxGuests()) { addGuest(); spawnIn = 3 + Math.random() * 4; }
  for (const q of [...guests]) {
    moveAlong(q, 62, dt); q.mood = Math.max(0, q.mood - dt);
    if (q.state === 'in' && !q.path.length) { q.state = 'ready'; q.dir = 'front'; Sound.fx('meow'); }
    if (q.state === 'waiting') q.wait += dt;
    if (q.state === 'drinking' && (q.sip -= dt) <= 0) { q.state = 'out'; q.path = findPath(q, { x: 240, y: 284, force: true }); }
    if (q.state === 'out' && !q.path.length) guests.splice(guests.indexOf(q), 1);
  }
}

/* ───────── Helpers ───────── */
function addStaff(h) { staff.push({ h, x: h.home.x, y: h.home.y, dir: 'front', path: [], walk: 0, job: null, carry: null }); }
const helper = id => staff.find(s => s.h.id === id);
const waitingGuests = () => guests.filter(q => q.state === 'waiting').sort((a, b) => b.wait - a.wait);
// Orders that nobody has started making yet
function openOrders() {
  const list = waitingGuests(), c = me.carry, take = test => { const i = list.findIndex(test); if (i >= 0) list.splice(i, 1); }, sv = helper('server');
  if (sv && sv.job) take(q => q.recipe === sv.job.drink.recipe);
  const mx = helper('mixer'); if (pot) take(q => q.recipe === pot.recipe); if (mx && mx.carry) take(q => q.recipe === mx.job);
  if (c) take(q => c.type === 'basket' ? fits(q.recipe.items, c.items) : q.recipe === c.recipe);
  return list;
}
// Orders that no helper is working on
function playerOrders() {
  const list = waitingGuests(), skip = r => { const i = list.findIndex(q => q.recipe === r); if (i >= 0) list.splice(i, 1); }, sv = helper('server'), gt = helper('gather'), mx = helper('mixer');
  if (sv && sv.job) skip(sv.job.drink.recipe); if (gt && gt.job) skip(gt.job.recipe); if (pot) skip(pot.recipe); if (mx && mx.carry) skip(mx.job); if (prep) skip(prep.recipe);
  return list;
}
function send(s, to, force) { s.path = findPath(s, { x: to.x, y: to.y, force }); }
function goHome(s) { s.job = null; s.carry = null; send(s, s.h.home); }
function updateStaff(dt) {
  if (prep && !waitingGuests().some(q => q.recipe === prep.recipe)) prep = null;
  if (pot && !waitingGuests().some(q => q.recipe === pot.recipe)) pot = null;
  for (const s of staff) {
    moveAlong(s, 82, dt); if (s.path.length) continue; const j = s.job, id = s.h.id;
    if (!j) s.dir = 'front';
    if (id === 'taker') {
      if (j) { goHome(s); if (guests.includes(j) && j.state === 'ready') { takeOrder(j); if (pop.open) return; } }
      const q = guests.find(q => q.state === 'ready'); if (q) { s.job = q; send(s, spot(q)); }
    }
    if (id === 'gather') {
      if (j) {
        if (!waitingGuests().some(q => q.recipe === j.recipe)) { goHome(s); continue; }      // that order is finished already
        const all = j.recipe.items; if (j.got.length < all.length) { j.got.push(j.recipe.items[j.got.length]); s.carry = { type: 'basket', items: [...j.got] }; s.dir = 'back'; send(s, j.got.length < all.length ? { x: JARS.find(o => o.k === j.recipe.items[j.got.length]).x, y: 126 } : { x: 282, y: 138 }); }
        else { prep = { recipe: j.recipe, items: j.got }; goHome(s); Sound.fx('pop'); }
      } else if (!prep) { const q = openOrders()[0]; if (q) { s.job = { recipe: q.recipe, got: [] }; send(s, { x: JARS.find(o => o.k === q.recipe.items[0]).x, y: 126 }); } }
    }
    if (id === 'mixer') {
      const here = Math.hypot(s.x - s.h.home.x, s.y - s.h.home.y) < 2;
      if (pot && !pot.done) {                       // stir until it's ready
        if (!here) { send(s, s.h.home); continue; }
        s.dir = 'left'; const before = Math.floor(pot.t * 2); pot.t -= dt; if (Math.floor(pot.t * 2) !== before) Sound.fx('bubble');
        if (pot.t <= 0) { pot.done = true; Sound.fx('done'); sparkle(STATION.x, 88, pot.recipe.color, 14); }
      } else if (s.carry) { if (!pot) { pot = { recipe: j, t: MIX_TIME, done: false }; s.job = s.carry = null; Sound.fx('drop'); } }
      else if (j) { if (prep) { s.job = prep.recipe; s.carry = { type: 'basket', items: prep.items }; prep = null; send(s, s.h.home); } else goHome(s); }
      else if (prep && !pot) { s.job = prep.recipe; send(s, { x: 282, y: 138 }); }
    }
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
  s.job = { drink }; send(s, { x: 392, y: 138 }); return true;
}
function showShop() {
  const open = save.served >= SHOP_OPENS, pays = mode === 'challenge';
  const why = h => !open ? 'Not open yet' : save.coins < HELPER_COINS ? 'Need ' + (HELPER_COINS - save.coins) + ' more coins' : pays && save.orders < HELPER_ORDERS ? 'Need ' + HELPER_ORDERS + ' order' : '';
  popup('Helper shop', [
    para(open ? 'Hire a helper for ' + HELPER_COINS + ' coins' + (pays ? ' and ' + HELPER_ORDERS + ' order' : '') + '. You pay once and they stay!' : 'Serve ' + SHOP_OPENS + ' guests to open the shop. You have served ' + save.served + '.'),
    para('You have ' + save.coins + ' coins' + (pays ? ' and ' + save.orders + ' orders' : '') + '.'),
    ...HELPERS.map(h => {
      const b = button(save.helpers[h.id] ? 'Hired!' : why(h) || 'Hire', () => hire(h), 'main'); b.disabled = !!(save.helpers[h.id] || why(h)); b.setAttribute('aria-label', b.textContent + ' ' + h.name);
      const face = img(drawChar(h.look), 84); face.style.width = '70px';
      return el('div', { className: 'recipe helper' }, face, el('div', {}, el('h3', { textContent: h.name }), el('span', { textContent: h.about })), b);
    }), row(button('Close shop', closePop))], { escape: closePop });
}
function hire(h) {
  const pays = mode === 'challenge';
  if (save.helpers[h.id] || save.served < SHOP_OPENS || save.coins < HELPER_COINS || (pays && save.orders < HELPER_ORDERS)) return;
  save.coins -= HELPER_COINS; if (pays) save.orders -= HELPER_ORDERS; save.helpers[h.id] = 1; store();
  addStaff(h); Sound.fx('good'); sparkle(h.home.x, h.home.y - 30, '#ffe27a', 16); refresh(); showShop();
}

/* ───────── Walking up to things and using them ───────── */
const spot = q => { const s = q.table.x > 380 ? -1 : 1; return { x: q.table.x + s * 32, y: q.table.y - 2, face: s > 0 ? 'left' : 'right' }; };
function goTo(target) {
  const to = target.kind === 'guest' ? spot(target.q) : target.kind === 'jar' ? { x: target.j.x, y: 126, face: 'back' } : target.kind === 'cauldron' ? { x: 318, y: 138, face: 'back' } : target.kind === 'station' ? { x: STATION.x - 6, y: 138, face: 'back' } : target.kind === 'counter' ? { x: 420, y: 138, face: 'back' } : target;
  me.path = findPath(me, { x: to.x, y: to.y }); me.then = target.kind ? { target, face: to.face } : null;
}
function use(t) {
  const c = me.carry;
  if (t.kind === 'guest') return useGuest(t.q);
  if (t.kind === 'jar') {
    if (c && c.type !== 'basket') return toast(c.type === 'brew' ? 'Pour your potion at the counter first.' : 'Serve this drink first.');
    const items = c ? c.items : [];
    if (items.length >= HOLDS) return toast('Your basket is full! It holds ' + HOLDS + ' ingredients.');
    me.carry = { type: 'basket', items: [...items, t.j.k] }; Sound.fx('pop'); sparkle(t.j.x, t.j.y - 14, '#fff0b0', 6); refresh();
  }
  if (t.kind === 'cauldron') {
    // A helper's full basket beats an empty or half-full one
    if (prep && (!c || (c.type === 'basket' && !playerOrders().some(q => fits(q.recipe.items, c.items))))) { const b = prep; prep = null; return brew(b.items); }
    if (!c) return toast('Pick some ingredients from the shelves first.');
    if (c.type !== 'basket') return toast(c.type === 'brew' ? 'Your potion is ready to pour at the counter.' : 'This drink is ready to serve.');
    if (notYet(c.items)) return;
    brew(c.items);
  }
  if (t.kind === 'station') {
    if (pot && pot.done && (!c || (c.type === 'basket' && !playerOrders().some(q => fits(q.recipe.items, c.items))))) { me.carry = { type: 'brew', recipe: pot.recipe, stir: 2 }; pot = null; Sound.fx('pop'); return refresh(); }
    if (pot) return toast(pot.done ? 'This potion is ready. Finish what you are carrying first.' : 'Your mixer is still stirring this one.');
    if (!c || c.type !== 'basket') return toast('Bring a basket of ingredients and your mixer will stir them.');
    if (notYet(c.items)) return;
    if (helper('mixer').carry) return toast('Your mixer is about to start another potion. Try the big cauldron!');
    const r = findRecipe(c.items); if (!r) return brew(c.items);
    me.carry = null; pot = { recipe: r, t: MIX_TIME, done: false }; Sound.fx('drop'); refresh();
  }
  if (t.kind === 'counter') {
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
const patience = q => 110 + (q.recipe.items.length - 3) * 12;    // bigger potions get more time
function takeOrder(q) {
  const r = q.recipe; q.state = 'waiting'; Sound.fx('pop'); refresh();
  if (!save.seen[r.id]) { save.seen[r.id] = 1; store(); whenFree(() => showRecipe(r, true)); }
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
  if (wrong) { refresh(); return mistake('Not quite! ' + wrong); }
  const tip = mode === 'challenge' ? (q.wait < patience(q) / 2 ? 4 : q.wait < patience(q) ? 2 : 0) : 0, pay = 8 + (r.items.length - 3) * EXTRA_PAY + c.stir + c.pour + tip;
  q.state = 'drinking'; q.sip = 5; q.mood = 5; q.drink = c; save.coins += pay; save.served++; save.made[r.id] = (save.made[r.id] || 0) + 1; tutorialServed++;
  if (mode === 'challenge') save.orders++;
  Sound.fx('good'); sparkle(q.x, q.y - 46, '#ff8fb0', 14, 'heart'); toast(save.served === SHOP_OPENS ? 'The helper shop is open! Tap the pink bag to hire help.' : pick(THANKS) + ' You earned ' + pay + ' coins.');
  if (tutorial && tutorialServed === 3) endTutorial();
  store(); refresh();
  if (mode === 'challenge' && save.orders >= GOAL && !save.cafe2) { save.cafe2 = true; save.oops = 0; store(); refresh(); whenFree(winCafe); }
}
function mistake(msg) {
  Sound.fx('bad');
  // Once the first café is finished your progress is safe
  if (mode === 'challenge' && !save.cafe2) {
    save.oops++; store(); refresh();
    if (save.oops >= MAX_OOPS) { if (!losing) { losing = true; whenFree(lose); } return; }
    msg += ' Mistakes: ' + save.oops + ' of ' + MAX_OOPS + '.';
  }
  toast(msg);
}
function endTutorial() { tutorial = false; refresh(); }

/* ───────── What should I do next? Used by the tutorial and the recipe help ───────── */
function nextStep() {
  const c = me.carry, sv = helper('server'), gt = helper('gather'), waiting = waitingGuests(), ready = guests.find(q => q.state === 'ready');
  const at = q => ({ x: q.table.x, y: q.table.y - 104 });
  // Skip orders a helper is already taking care of
  const skip = r => { const i = waiting.findIndex(o => o.recipe === r); if (i >= 0) waiting.splice(i, 1); };
  if (sv && sv.job) skip(sv.job.drink.recipe);
  const busy = gt && gt.job; if (busy && (!c || c.type === 'basket')) skip(busy.recipe);
  const mx = helper('mixer'), fetching = prep && mx && mx.job && !mx.carry;
  if (!c || c.type === 'basket') { if (pot) skip(pot.recipe); if (mx && mx.carry) skip(mx.job); if (prep && (c || fetching)) skip(prep.recipe); }
  let q, step;
  if (c && c.type === 'drink') { q = waiting.find(o => o.recipe === c.recipe); step = q && { text: 'Carry the drink to your guest. Tap the guest!', ...at(q) }; }
  else if (c && c.type === 'brew') { q = waiting.find(o => o.recipe === c.recipe) || { recipe: c.recipe }; step = { text: 'Now take your potion to the counter to pour it.', x: 420, y: 74 }; }
  else {
    const have = c ? c.items : [];
    if (pot && pot.done && (!c || !waiting.some(o => fits(o.recipe.items, have)))) return { text: 'A potion is ready at the mixing station. Pick it up!', x: STATION.x, y: 74, show: true };
    if (!c && prep && !fetching) { q = waiting.find(o => o.recipe === prep.recipe); if (q) return { text: 'Your helper brought the ingredients. Tap the cauldron!', x: 318, y: 54, show: true }; }
    if (!c && (busy || fetching || pot || (mx && mx.carry)) && !waiting.length && !ready) return { text: 'Your helpers are working on the next potion.' };
    q = waiting.find(o => fits(o.recipe.items, have));
    if (q) { const left = missing(q.recipe.items, have), need = left[0], more = left.filter(i => i === need).length, j = JARS.find(j => j.k === need); step = need ? { text: 'Get ' + NAMES[need] + (more > 1 ? ' ×' + more : '') + ' from the shelf.', x: j.x, y: j.y - 38 } : { text: 'You have everything! Tap the cauldron.', x: 318, y: 54 }; }
    else if (ready && !have.length) { q = ready; step = { text: 'A guest is here! Tap them to take their order.', ...at(q), order: true }; }
    else if (have.length && prep) step = { text: 'Your helper finished this basket first. Tap the cauldron!', x: 318, y: 54, order: true };
    else if (!have.length && !waiting.length) step = { text: 'You can tap the floor to walk around. A guest is on the way!' };
  }
  if (!step && c) step = { text: c.type === 'basket' ? "That doesn't match an order. Tap it in your basket to put it back." : 'Nobody ordered this one. You can pour it out.' };
  if (!step) return null;
  step.show = tutorial || (q && !step.order && (save.made[q.recipe.id] || 0) < HELP_TIMES); return step;
}

/* ───────── Top bar, orders and basket ───────── */
function setIcons(node, ...kids) { node.replaceChildren(...kids); }
const helping = r => tutorial || (save.made[r.id] || 0) < HELP_TIMES;
const stepIcons = r => el('span', { className: 'steps' }, ...counted(r.items, 24), '→', img(cupIcon(r.cup, r.color, null, false), 24, NAMES[r.cup]), '→', img(icon(r.top), 24, NAMES[r.top]));
function refresh() {
  if (!mode) return;
  setIcons($('count'), img(icon('heart'), 26), mode === 'free' ? 'Served ' + save.served : 'Orders ' + save.orders + (save.cafe2 ? '' : ' / ' + GOAL));
  setIcons($('coins'), img(icon('coin'), 26), 'Coins ' + save.coins);
  $('oops').hidden = mode === 'free' || save.cafe2; setIcons($('oops'), img(icon('oops'), 26), 'Mistakes ' + save.oops + ' / ' + MAX_OOPS);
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
const pots = {};
function potIcon(color) { if (!pots[color]) { const p = new Px(32, 32); p.ball(16, 19, 11, 9, '#6a608a'); p.flat(16, 12, 11, 4, '#8a7fae'); p.flat(16, 12, 9, 3, color); p.rect(3, 13, 3, 6, '#8a7fae').rect(26, 13, 3, 6, '#8a7fae'); pots[color] = p.outline().c; } return pots[color]; }

/* ───────── Pop-ups ───────── */
const pop = $('pop'); let onEscape = null, live = false, later = [], losing = false;
// live = the café keeps running behind this pop-up (used while you make a potion)
// Other pop-ups wait their turn, so they never interrupt a potion
function whenFree(fn) { if (pop.open) later.push(fn); else fn(); }
function popup(title, nodes, { escape = null, running = false } = {}) {
  live = running; pop.classList.toggle('live', running); panel = null; onEscape = escape; pop.replaceChildren(el('h2', { textContent: title }), ...nodes); pop.scrollTop = 0;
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

function showRecipe(r, fresh = false) {
  const naming = r.nameable ? [button(save.names[r.id] ? 'Change its name' : 'Name this potion', () => nameIt(r, () => showRecipe(r, fresh)))] : [];
  popup(r.name, [...(fresh && r.nameable ? [para('You discovered a new potion!')] : []), row(img(drinkIcon(r), 128)), el('div', { className: 'big-steps' },
    el('span', {}, '1. Collect ', ...counted(r.items, 36)), el('span', { textContent: listNames(r.items) }), el('span', { textContent: '2. Stir them in the cauldron' }),
    el('span', {}, '3. Pour into a ' + NAMES[r.cup], img(cupIcon(r.cup, r.color, null, false), 36)), el('span', {}, '4. Top with ' + NAMES[r.top], img(icon(r.top), 36))),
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
function showBook() {
  const list = RECIPES.filter(r => save.seen[r.id]);
  popup('Recipe book', [...(list.length ? list : []).map(r => el('div', { className: 'recipe' }, img(drinkIcon(r), 64), el('div', {}, el('h3', { textContent: r.name }), el('div', { className: 'steps' },
    ...groups(r.items).map(([i, n]) => el('span', {}, img(icon(i), 28), NAMES[i] + (n > 1 ? ' ×' + n : ''))), el('span', {}, img(cupIcon(r.cup, r.color, null, false), 28), NAMES[r.cup]), el('span', {}, img(icon(r.top), 28), NAMES[r.top])), r.nameable ? button(save.names[r.id] ? 'Change its name' : 'Name this potion', () => nameIt(r, showBook)) : ''))),
    para(list.length < RECIPES.length ? 'New recipes appear here when guests order them.' : 'You found every recipe in this café!'), row(button('Close book', closePop, 'main'))], { escape: closePop });
}
function lose() {
  losing = false; if (save.cafe2) return;
  save.orders = 0; save.oops = 0; store(); Sound.fx('bad');
  popup('The café is closing for today', [para('That was 10 mistakes, so your orders go back to 0.'), para('You keep all ' + save.coins + ' of your coins, and you remember your recipes. You can do this!'), row(button('Try again', () => { resetWorld(); refresh(); closePop(); }, 'main'), button('Go to title', () => { closePop(); toTitle(); }))]);
}
function winCafe() {
  Sound.fx('win'); for (let i = 0; i < 6; i++) sparkle(80 + i * 65, 110 + rand(60), pick(['#ffe27a', '#ff9cc4', '#8fd8ff']), 14);
  popup('You finished the first café!', [row(img(icon('heart'), 88)), para(GOAL + ' happy guests! You earned the key to café 2.'), para('Café 2 is still being built. Your progress is safe, so keep serving here as long as you like.'), row(button('Keep brewing', closePop, 'main'))], { escape: closePop });
}
let forestPic;
// Shows which cafés you have and which are still locked
function showCafes() {
  const left = Math.max(1, GOAL - save.orders), more = left === 1 ? ' more order' : ' more orders';
  const c = el('canvas', { width: 480, height: 270 }), x = c.getContext('2d'); x.drawImage(roomArt, 0, 0); x.beginPath(); x.arc(218, 57, 37, 0, TAU); x.clip(); x.drawImage(viewArt, 178, 17);
  if (!forestPic) { forestPic = img(c, 240); forestPic.height = 135; }
  const list = [
    { name: 'Forest cottage', have: true, pic: forestPic, note: 'You have this café!' },
    { name: 'Ocean café', have: false, note: save.cafe2 ? 'You have the key! Opening soon' : 'Locked: ' + left + more },
  ];
  const have = list.filter(o => o.have).length;
  popup('My cafés', [para('You have ' + have + ' of ' + list.length + ' cafés in Challenge.'), row(...list.map(o => el('div', { className: 'place card' + (o.have ? ' have' : ' locked') },
    el('div', { className: 'view' }, o.pic || el('span', { className: 'mystery', textContent: '?' }), o.have ? '' : img(icon('lock'), 44, 'Locked')), el('b', { textContent: o.name }), el('span', { textContent: o.note })))), row(button('Close', closePop, 'main'))], { escape: closePop });
}
function showMaker(done) {
  const look = { ...(save.look || defaultLook()) }, view = el('canvas', { width: 56, height: 68 }), form = el('div');
  const groups = [['Animal', 'animal', { cat: 'Cat', wolf: 'Wolf', fox: 'Fox', bunny: 'Bunny', bear: 'Bear' }], ['Fur', 'fur', FURS], ['Markings', 'pattern', { '': 'Plain', tabby: 'Stripes', calico: 'Patches', tuxedo: 'Tuxedo', points: 'Mask' }],
    ['Apron', 'apron', ['#4f9f8a', '#d9607f', '#6f7fd0', '#e0a03f', '#8a5fb0', '#5f8f4a']], ['Hat', 'hat', { none: 'None', witch: 'Witch hat', mushroom: 'Mushroom', flowers: 'Flowers', bow: 'Bow', leaf: 'Leaves' }]];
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
function brew(items) {
  const r = findRecipe(items);
  me.carry = null; Sound.fx('drop');
  if (!r) { sparkle(318, 96, '#9a8fb0', 26, 'smoke'); refresh(); return mistake('Poof! Those don\'t mix.'); }
  me.carry = { type: 'brew', recipe: r, stir: 0 };   // so helpers know this order is being made
  refresh(); stir(r, items);
}
function stir(r, items) {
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
      if (s.end && (s.end -= dt) <= 0) { me.carry = { type: 'brew', recipe: r, stir: Math.max(0, 3 - s.splash) }; sparkle(318, 92, r.color, 16); refresh(); closePop(); }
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
  const p = new Px(g2); p.rect(0, 0, PW, PH, '#4f3238'); for (let x = 0; x < PW; x += 24) p.rect(x, 0, 1, 112, '#3d2630').rect(x + 1, 0, 1, 112, '#633f42');
  for (let i = 0; i < 9; i++) p.flat(20 + i * 26, 10 + (i % 3) * 7, 4, 4, i % 2 ? '#ffd97a' : '#ffb07a'); p.rect(0, 112, PW, 38, '#b98050').rect(0, 112, PW, 3, '#efc48c'); for (let i = 0; i < 10; i++) p.rect(i * 37 % 200, 119 + i * 11 % 26, 50, 1, '#9a6640'); return p;
}
function chooseCup(c) {
  const r = c.recipe, help = helping(r);
  popup('Choose a cup', [para(help ? r.name + ' goes in a ' + NAMES[r.cup] + '.' : 'Which cup does ' + r.name + ' go in?'), row(...CUPS.map(k => { const b = button('', () => pour(c, k), 'pick' + (help && k === r.cup ? ' glowing' : '')); b.append(img(cupIcon(k, r.color, null, false), 96), NAMES[k]); return b; })), row(button('Not yet', closePop))], { escape: closePop, running: true });
}
function pour(c, cup) {
  const r = c.recipe, line = CUP_LINE[cup], P = potionPanel('Pour the potion', 'Hold to pour, or hold Space. Let go at the dotted line!'), s = { fill: 0, on: false, snd: 0, end: 0, used: false };
  const down = () => { if (!s.end) s.on = s.used = true; }, up = () => { if (!s.on) return; s.on = false; if (s.fill > line - .1) stop(); };
  const stop = () => { if (s.end) return; s.on = false; s.end = 1.2; const d = Math.abs(s.fill - line); s.q = d < .035 ? 3 : d < .08 ? 2 : d < .14 ? 1 : 0; P.note.textContent = ['Oops, a bit messy, but it still tastes good!', 'Good pour!', 'Great pour!', 'Perfect pour!'][s.q]; Sound.fx('done'); };
  P.c.onpointerdown = e => { try { P.c.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } down(); }; P.c.onpointerup = P.c.onpointercancel = up;
  P.c.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); if (!e.repeat) down(); } }; P.c.onkeyup = e => { if (e.key === ' ') up(); }; P.c.onblur = up;
  panel = {
    s, step(dt) { if (s.on) { s.fill += dt * .3; if ((s.snd -= dt) < 0) { s.snd = .11; Sound.fx('pour'); } if (s.fill >= 1) { s.fill = 1; stop(); } } if (s.end && (s.end -= dt) <= 0) decorate(c, cup, s.q); },
    draw() {
      const p = counterScene(P.g), H = 84, by = 126, col = ramp(r.color), y = by - H * s.fill;
      if (s.on) { p.rect(117, 24, 6, y - 24, col[2]).rect(118, 24, 2, y - 24, col[4]); for (let i = 0; i < 5; i++) p.rect(120 + Math.sin(time * 30 + i * 2) * 9, y - 2 - Math.random() * 6, 2, 2, col[4]); }
      P.g.save(); P.g.translate(150, 18); P.g.rotate(s.on ? -.42 : -.12); const q = new Px(P.g); P.g.drawImage(potIcon(r.color), -34, -26, 64, 64); P.g.restore();
      drawCup(P.g, cup, 120, by, H, s.fill, r.color, [], time);
      const ly = Math.round(by - H * line), hw = CUP_SHAPE[cup](line) * H + 9; for (let x = -hw; x < hw; x += 6) q.rect(120 + x, ly, 3, 2, '#ffe27a'); q.poly([[120 - hw - 9, ly - 5], [120 - hw - 1, ly + 1], [120 - hw - 9, ly + 7]], '#ffe27a');
    } };
}
function decorate(c, cup, q) {
  const r = c.recipe, help = helping(r), s = { k: null, tops: [] };
  const add = u => { if (!s.k || s.tops.length >= 7) return; s.tops.push({ k: s.k, u }); Sound.fx('pop'); ok.disabled = false; };
  const ok = button('Done', () => { const d = { type: 'drink', recipe: r, cup, top: s.k, stir: c.stir, pour: q }; me.carry = handOver(d) ? null : d; Sound.fx('done'); refresh(); closePop(); }, 'main'); ok.disabled = true;
  const picks = row(...TOPS.map(k => { const b = button('', () => { if (s.k !== k) s.tops = []; s.k = k; add(s.tops.length ? Math.random() * 2 - 1 : 0); picks.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); }, 'pick' + (help && k === r.top ? ' glowing' : '')); b.append(img(icon(k), 44), NAMES[k]); return b; }));
  const P = potionPanel('Decorate it', help ? 'Top it with ' + NAMES[r.top] + '. Then tap the drink to add more!' : 'Choose a topping, then tap the drink to add more.', [picks, row(ok)]);
  P.c.onpointerdown = e => { const at = P.at(e); if (!s.k) P.note.textContent = 'Choose a topping first.'; add(clamp((at.x - 120) / (CUP_SHAPE[cup](CUP_LINE[cup]) * 84 * .7), -1, 1)); };
  panel = { s, step() {}, draw() { counterScene(P.g); drawCup(P.g, cup, 120, 126, 84, CUP_LINE[cup] + .02, r.color, s.tops, time); } };
}

/* ───────── Sparkles, hearts and smoke ───────── */
function sparkle(x, y, color, n, kind = 'dot') { for (let i = 0; i < n; i++) bits.push({ x: x + rand(24) - 12, y: y + rand(12) - 6, vx: rand(30) - 15, vy: -12 - rand(26), t: .8 + Math.random() * .8, color, kind }); }

/* ───────── Drawing the café ───────── */
const lights = [...LANTERNS.map(([x, y]) => [x, y + 14, 74, '#d98a3c']), ...TABLES.map(t => [t.x + 16, t.y - 30, 44, '#b86a30'])];
function glow(ctx, x, y, r, color, a = 1) { const q = ctx.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, color); q.addColorStop(1, color + '00'); ctx.globalAlpha = a; ctx.fillStyle = q; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }
function bubble(p, x, y, w = 24) { const X = Math.round(x - w / 2), Y = Math.round(y); p.rect(X + 1, Y - 1, w - 2, 26, '#3a2538').rect(X - 1, Y + 1, w + 2, 22, '#3a2538').rect(X + 1, Y, w - 2, 24, '#fff6df').rect(X, Y + 1, w, 22, '#fff6df').rect(x - 3, Y + 24, 6, 2, '#fff6df').rect(x - 1, Y + 26, 2, 2, '#fff6df'); }
function drawCarry(o) {
  const c = o.carry; if (!c) return; const x = Math.round(o.x + ({ left: -13, right: 13 }[o.dir] || 0)), y = Math.round(o.y - 20), p = new Px(g);
  if (c.type === 'basket') { p.ball(x, y + 6, 10, 6, '#c08c5c'); groups(c.items).slice(0, 4).forEach(([k], i, all) => g.drawImage(icon(k), x - 14 + i * (all.length > 3 ? 5 : 8), y - 8, 14, 14)); p.rect(x - 10, y + 3, 20, 3, '#e2b680'); for (let i = 0; i < 5; i++) p.rect(x - 8 + i * 4, y + 7, 2, 3, '#8a5a44'); }
  else g.drawImage(c.type === 'brew' ? potIcon(c.recipe.color) : cupIcon(c.cup, c.recipe.color, c.top), x - 12, y - 10, 24, 24);
}
function drawBody(o, look, mood) {
  const f = o.walk ? Math.floor(o.walk) % 4 : 0, y = Math.round(o.y);
  g.globalAlpha = .28; new Px(g).flat(o.x, y - 1, 12, 4, '#1c1236'); g.globalAlpha = 1;
  if (o.carry && o.dir === 'back') drawCarry(o);
  g.drawImage(drawChar(look, o.dir, f, mood), Math.round(o.x) - 28, y - 64); if (o.carry && o.dir !== 'back') drawCarry(o);
}
function drawWorld() {
  g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.translate(-Math.round(camX), 0); const p = new Px(g), t = calm ? 0 : time;
  g.drawImage(roomArt, 0, 0);
  // the window: sky, twinkling stars and the wooden cross
  g.save(); g.beginPath(); g.arc(218, 57, 37, 0, TAU); g.clip(); g.drawImage(viewArt, 178, 17);
  for (let i = 0; i < 7; i++) { const a = Math.sin(t * 1.3 + i * 2); if (a > 0) { p.rect(190 + (i * 23) % 58 + Math.sin(t * .5 + i) * 5, 60 + (i * 11) % 28 + Math.cos(t * .7 + i) * 4, 2, 2, '#fff2a0'); } }
  p.rect(216, 17, 4, 80, '#7a4c3a').rect(216, 17, 1, 80, '#b07a50').rect(178, 55, 80, 4, '#7a4c3a').rect(178, 55, 80, 1, '#b07a50'); g.restore();
  // lanterns
  for (const [x, y] of LANTERNS) { const s = Math.round(Math.sin(t * .9 + x) * 1.4); p.rect(x, 9, 1, y - 5, '#3a2430'); p.ball(x + s, y + 9, 6, 7, '#ffbd5e', 1); p.rect(x + s - 5, y + 2, 10, 2, '#6b4438').rect(x + s - 4, y + 15, 8, 2, '#6b4438').rect(x + s - 1, y + 7, 2, 5, '#fff8d8'); }
  // fire
  for (let i = 0; i < 13; i++) { const h = 9 + Math.sin(t * 9 + i * 2.1) * 4 + 8 * Math.sin(i / 12 * Math.PI), x = 295 + i * 3.6; p.rect(x, 121 - h, 4, h, '#e2553f').rect(x, 121 - h * .7, 3, h * .7, '#ff9a3c').rect(x + 1, 121 - h * .38, 2, h * .38, '#ffe58a'); }
  p.ball(306, 120, 11, 3, '#6b4438'); p.ball(330, 120, 11, 3, '#5a3a34');
  p.rect(294, 60, 1, 30, '#8a7fae').rect(341, 60, 1, 30, '#8a7fae'); g.drawImage(cauldronArt, 290, 59); const cc = me.carry && me.carry.type === 'brew' ? me.carry.recipe.color : '#5fc99a';
  p.flat(318, 76, 19, 4, ramp(cc)[2]); p.flat(314, 75, 11, 2, ramp(cc)[3]); for (let i = 0; i < 5; i++) { const a = (t * .8 + i * .43) % 1; p.flat(305 + i * 6.5, 76 - a * 3, 1 + a * 2, 1 + a * 1.6, ramp(cc)[4]); }
  for (let i = 0; i < 6; i++) { const a = (t * .3 + i / 6) % 1; g.globalAlpha = (1 - a) * .3; p.flat(318 + Math.sin(a * 6 + i * 2) * 9, 71 - a * 42, 3 + a * 6, 2 + a * 5, ramp(cc)[4]); } g.globalAlpha = 1;

  // everyone and every table, back to front
  const list = !mode ? [] : [{ y: me.y, d: () => drawBody(me, save.look || defaultLook(), (time % 4.3) > 4.15 ? 'blink' : '') }];
  if (mode) for (const s of staff) list.push({ y: s.y, d: () => drawBody(s, s.h.look, (time + s.h.home.x) % 4.7 > 4.55 ? 'blink' : '') });
  if (helper('mixer')) list.push({ y: 129, d: () => {
    const X = STATION.x, col = pot ? pot.recipe.color : '#5f7f8a';
    g.drawImage(stationArt, X - 22, 80); for (let i = 0; i < 4; i++) { const h = 5 + Math.sin(t * 9 + i * 2) * 2; p.rect(X - 7 + i * 4, 128 - h, 3, h, '#ff8a3c').rect(X - 6 + i * 4, 128 - h * .5, 1, h * .5, '#ffe58a'); }
    p.flat(X, 94, 14, 3.2, ramp(col)[2]); p.flat(X - 3, 93, 8, 1.6, ramp(col)[3]);
    const a = pot && !pot.done ? t * 5 : .6, sx = X + Math.cos(a) * 8, sy = 94 + Math.sin(a) * 2; for (let i = 0; i < 18; i++) p.rect(sx + i * .4, sy - i, 2, 1, i > 15 ? '#e2574f' : '#d9a873');
    if (pot) for (let i = 0; i < 4; i++) { const b = (t * .5 + i / 4) % 1; g.globalAlpha = (1 - b) * .4; p.flat(X + Math.sin(b * 6 + i * 2) * 7, 89 - b * 30, 2 + b * 4, 2 + b * 3, ramp(col)[4]); } g.globalAlpha = 1;
  } });
  if (prep) list.push({ y: 129, d: () => drawCarry({ x: 278, y: 142, dir: 'front', carry: { type: 'basket', items: prep.items } }) });
  const left = helper('server'); if (left && left.job && !left.carry) list.push({ y: 129, d: () => g.drawImage(cupIcon(left.job.drink.cup, left.job.drink.recipe.color, left.job.drink.top), 380, 70, 24, 24) });
  for (const q of guests) list.push({ y: q.y, d: () => { const sit = ['ready', 'waiting', 'drinking'].includes(q.state), o = sit ? { ...q, y: q.y - 1 + (q.mood && !calm ? -Math.abs(Math.round(Math.sin(time * 6) * 2)) : 0) } : q; drawBody(o, q.look, q.mood ? 'happy' : (time + q.blink) % 5 > 4.85 ? 'blink' : ''); } });
  for (const tb of TABLES) list.push({ y: tb.y, d: () => {
    g.globalAlpha = .3; p.flat(tb.x, tb.y + 1, 27, 6, '#1c1236'); g.globalAlpha = 1; g.drawImage(tableArt, tb.x - 28, tb.y - 36);
    const f = Math.sin(t * 11 + tb.x) > 0 ? 1 : 0; p.rect(tb.x + 14, tb.y - 32 - f, 2, 3 + f, '#ffcf5e').rect(tb.x + 14, tb.y - 30, 2, 1, '#fff8d8');
    const q = guests.find(q => q.table === tb && q.state === 'drinking'); if (q) g.drawImage(cupIcon(q.drink.cup, q.drink.recipe.color, q.drink.top), tb.x - 14, tb.y - 46, 24, 24);
  } });
  list.sort((a, b) => a.y - b.y).forEach(o => o.d());

  // evening light: paint shadows and lamps on their own sheet, then lay it over the room
  L.globalCompositeOperation = 'source-over'; L.fillStyle = '#8d7cae'; L.fillRect(0, 0, ROOM.w, ROOM.h); L.globalCompositeOperation = 'lighter';
  lights.forEach(([x, y, r, c], i) => glow(L, x, y, r, c, .75 + Math.sin(t * 3 + i * 2) * .06)); glow(L, 318, 116, 100 + Math.sin(t * 8) * 4, '#ff8a3c', .8); glow(L, 218, 60, 80, '#8a86d8', .6); glow(L, 230, 160, 90, '#5a62a8', .5); glow(L, me.x, me.y - 24, 48, '#9a7050', .45);
  [[18, 136, 24], [450, 256, 30], [290, 32, 24], [464, 148, 20]].forEach(([x, y, r]) => glow(L, x, y, r, '#3cc8b8', .5));
  if (helper('mixer')) glow(L, STATION.x, 118, 50, '#d9783c', .7);
  g.globalCompositeOperation = 'multiply'; g.drawImage(lightMap, 0, 0); g.globalCompositeOperation = 'lighter';
  for (const [x, y] of LANTERNS) glow(g, x, y + 9, 30, '#ff9c3c', .32); glow(g, 318, 114, 46, '#ff7a2c', .3 + Math.sin(t * 9) * .04); for (const tb of TABLES) glow(g, tb.x + 15, tb.y - 31, 17, '#ffb04c', .35);
  for (const f of flies) { const x = f.x + Math.sin(t * .4 + f.s) * 26, y = f.y + Math.cos(t * .5 + f.s * 2) * 14, a = Math.max(0, Math.sin(t * 1.4 + f.s * 3)); if (a > .05) { glow(g, x, y, 9, '#c8e85a', a * .5); g.globalAlpha = a; p.rect(x, y, 1, 1, '#ffffd0'); g.globalAlpha = 1; } }
  g.globalCompositeOperation = 'source-over';

  // order bubbles stay bright above the lighting
  if (mode && pot) {
    if (pot.done) { const b = Math.round(Math.sin(t * 5) * 1.5); bubble(p, STATION.x, 48 + b); g.drawImage(potIcon(pot.recipe.color), STATION.x - 11, 49 + b, 22, 22); }
    else p.rect(STATION.x - 13, 74, 26, 5, '#3a2538').rect(STATION.x - 12, 75, 24 * (1 - pot.t / MIX_TIME), 3, '#8fe07a');
  }
  for (const q of guests) {
    if (!mode) break; const x = clamp(q.x, 16, 464), y = q.y - 84;
    if (q.state === 'ready') { const b = Math.round(Math.sin(t * 5) * 1.5); bubble(p, x, y + b); p.rect(x - 2, y + 5 + b, 4, 9, '#d9486f').rect(x - 2, y + 16 + b, 4, 4, '#d9486f'); }
    if (q.state === 'waiting') { bubble(p, x, y); g.drawImage(drinkIcon(q.recipe), x - 12, y, 24, 24); if (mode === 'challenge') { const left = clamp(1 - q.wait / patience(q), 0, 1); p.rect(x - 9, y + 25, 18, 3, '#3a2538').rect(x - 9, y + 25, 18 * left, 3, left > .5 ? '#7fd06a' : left > 0 ? '#ffc85a' : '#a08a98'); } }
  }
  for (const b of bits) { g.globalAlpha = Math.min(1, b.t * 2); if (b.kind === 'heart') g.drawImage(icon('heart'), Math.round(b.x), Math.round(b.y), 11, 11); else if (b.kind === 'smoke') p.flat(b.x, b.y, 6 - b.t * 2, 5 - b.t * 2, b.color); else p.rect(b.x, b.y, 2, 2, b.color); } g.globalAlpha = 1;

  if (!mode) return;
  // the bouncing helper arrow, which slides to the edge if its target is off the screen
  const n = nextStep();
  if (n && n.show && n.x !== undefined && !pop.open) {
    const lo = camX + 14, hi = camX + viewW - 14, x = clamp(n.x, lo, hi), b = Math.sin(time * 6) * 3, y = Math.max(16, n.y) + (n.x === x ? b : 26), arrow = n.x < lo ? [[-9, 0], [3, -9], [3, 9]] : n.x > hi ? [[9, 0], [-3, -9], [-3, 9]] : [[-8, -9], [8, -9], [0, 2]];
    p.poly(arrow.map(([a, c]) => [x + a * 1.35, y + c * 1.35 + (n.x === x ? 1 : 0)]), '#3a2538'); p.poly(arrow.map(([a, c]) => [x + a, y + c]), '#ffe27a');
  }
  for (const q of guests) if (q.state === 'ready' && (q.x < camX || q.x > camX + viewW)) { const x = q.x < camX ? camX + 12 : camX + viewW - 12; bubble(p, x, q.y - 60, 16); p.rect(x - 1, q.y - 55, 3, 8, '#d9486f').rect(x - 1, q.y - 45, 3, 3, '#d9486f'); }
}

/* ───────── Mouse, touch and keyboard ───────── */
const keys = {}, WALK = { ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0], ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1] };
function thingAt(x, y) {
  const q = guests.find(q => Math.abs(x - q.table.x) < 28 && y > q.table.y - 96 && y < q.table.y + 2 && ['ready', 'waiting'].includes(q.state) && !guests.some(o => o !== q && o.table.y > q.table.y && Math.abs(x - o.table.x) < 26 && y > o.table.y - 70)); if (q) return { kind: 'guest', q };
  const j = JARS.find(j => Math.abs(x - j.x) < 20 && y > j.y - 30 && y < j.y + 4); if (j) return { kind: 'jar', j };
  if (Math.abs(x - 318) < 36 && y > 44 && y < 128) return { kind: 'cauldron' }; if (helper('mixer') && Math.abs(x - STATION.x) < 24 && y > 46 && y < 132) return { kind: 'station' }; if (x > 366 && y > 40 && y < 130) return { kind: 'counter' }; return null;
}
cv.addEventListener('pointerdown', e => {
  if (!mode) return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * viewW + camX, y = (e.clientY - r.top) / r.height * ROOM.h; cv.focus({ preventScroll: true });
  goTo(thingAt(x, y) || { x: clamp(x, 16, 464), y: clamp(y, 124, 262) });
});
function nearest() {
  const all = [...JARS.map(j => ({ t: { kind: 'jar', j }, x: j.x, y: 126 })), { t: { kind: 'cauldron' }, x: 318, y: 138 }, { t: { kind: 'counter' }, x: 420, y: 138 }, ...(helper('mixer') ? [{ t: { kind: 'station' }, x: STATION.x - 6, y: 138 }] : []), ...guests.filter(q => ['ready', 'waiting'].includes(q.state)).map(q => ({ t: { kind: 'guest', q }, x: q.table.x, y: q.table.y - 4 }))];
  // Two jars share each spot, so choose the one the player still needs
  const n = nextStep(), want = j => (n && n.x === j.x && n.y === j.y - 38 ? -30 : 0) + (me.carry && me.carry.items && me.carry.items.includes(j.k) ? 25 : 0);
  return all.map(o => ({ ...o, d: Math.hypot(o.x - me.x, o.y - me.y) })).filter(o => o.d < 46).sort((a, b) => a.d + (a.t.j ? want(a.t.j) : 0) - b.d - (b.t.j ? want(b.t.j) : 0))[0];
}
cv.addEventListener('keydown', e => {
  if (!mode) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (WALK[k]) { e.preventDefault(); keys[k] = true; }
  if ((k === ' ' || k === 'Enter' || k === 'e') && !e.repeat) { e.preventDefault(); const n = nearest(); if (n) use(n.t); }
  const jar = JARS['123456789'.indexOf(k)]; if (k.length === 1 && jar) goTo({ kind: 'jar', j: jar });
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
  viewW = clamp(Math.round(ROOM.h * s.width / s.height), 190, ROOM.w); const k = Math.min(s.width / viewW, s.height / ROOM.h);
  if (cv.width !== viewW || cv.height !== ROOM.h) { cv.width = viewW; cv.height = ROOM.h; } cv.style.width = Math.floor(viewW * k) + 'px'; cv.style.height = Math.floor(ROOM.h * k) + 'px';
}
new ResizeObserver(resize).observe($('stage'));
function begin(m) {
  if (!save.look) return showMaker(() => begin(m));
  mode = m; save.plays++; tutorial = save.plays <= TUTORIAL_PLAYS; tutorialServed = 0; store(); resetWorld();
  $('title').hidden = true; $('hud').hidden = $('bar').hidden = false; refresh(); resize(); cv.focus({ preventScroll: true });
}
function toTitle() {
  mode = null; tutorial = false; store(); resetWorld(); $('title').hidden = false; $('hud').hidden = $('bar').hidden = $('coach').hidden = $('toast').hidden = true;
  $('challengeInfo').textContent = save.cafe2 ? 'First café finished!' : save.orders ? save.orders + ' of ' + GOAL + ' orders done' : 'Serve ' + GOAL + ' guests to open café 2';
  // guests sit in the café behind the title
  [TABLES[3], TABLES[4], TABLES[2]].forEach((t, i) => guests.push({ look: [{ animal: 'cat', fur: 'grey', pattern: 'tabby', hat: 'flowers' }, { animal: 'fox', fur: '#e8834a', pattern: '', hat: 'none', scarf: '#6fae62' }, { animal: 'cat', fur: 'cream', pattern: 'points', hat: 'mushroom' }][i], table: t, x: t.x, y: t.y - 15, dir: 'front', walk: 0, path: [], state: 'waiting', recipe: RECIPES[i], wait: 0, mood: 0, blink: i }));
}
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => begin(b.dataset.mode));
$('change').onclick = () => showMaker(); $('cafes').onclick = showCafes; $('coach').querySelector('button').onclick = () => { endTutorial(); cv.focus(); };
addEventListener('pointerdown', () => Sound.start(), true); addEventListener('keydown', () => Sound.start(), true);
for (const [k, label] of [['shop', 'Helper shop'], ['cafes', 'My cafés'], ['book', 'Recipe book'], ['music', 'Music'], ['nature', 'Nature sounds'], ['sound', 'Potion sounds'], ['home', 'Go to title']]) {
  const b = el('button', { title: label }, img(icon(k === 'cafes' ? 'map' : k), 30, label));
  if (k === 'cafes') b.onclick = showCafes; else if (k === 'shop') b.onclick = showShop; else if (k === 'book') b.onclick = showBook; else if (k === 'home') b.onclick = toTitle;
  else { b.setAttribute('aria-pressed', Sound.on[k]); b.onclick = () => { Sound.toggle(k); b.setAttribute('aria-pressed', Sound.on[k]); save.sound = { ...Sound.on }; store(); }; }
  $('tools').append(b);
}
function update(dt) {
  time += dt;
  bits.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt; }); bits = bits.filter(b => b.t > 0);
  // Reading a recipe or shopping pauses the café, but making a potion doesn't
  const running = mode && (!pop.open || live);
  if (pop.open && panel && panel.step) panel.step(dt);
  if (running) { updateGuests(dt); updateStaff(dt); if (!pop.open) updateMe(dt); }
  const want = clamp(me.x - viewW / 2, 0, ROOM.w - viewW); camX += (want - camX) * Math.min(1, dt * 6);
  const n = tutorial && !pop.open && nextStep(); $('coach').hidden = !tutorial || !mode; if (n && $('coach').firstChild.textContent !== n.text) $('coach').firstChild.textContent = n.text;
}
let last = 0;
function frame(now) { const dt = clamp((now - last) / 1000, .001, .05); last = now; update(dt); drawWorld(); if (panel && panel.draw) panel.draw(); requestAnimationFrame(frame); }
toTitle(); resize(); requestAnimationFrame(frame);
