'use strict';
/* Lantern Maze: explore a dark maze, find the key, and reach the campfire.
   The places, finds and friends live in places.js. */
const HERO = { animal: 'fox', fur: '#ee7f3e', scarf: '#5fc87a' }, FLAME = ['#ff6a3c', '#ffb03a', '#fff3a8'];

/* ───────── Things you can buy and choose ───────── */
const TOOLS = [
  { id: 'wick', icon: 'lantern', name: 'Brighter lantern', note: 'You can see farther in the dark.', cost: [40, 90, 160] },
  { id: 'flask', icon: 'flask', name: 'Oil flask', note: 'Start with 12 more oil.', cost: [40, 80, 140] },
  { id: 'chalk', icon: 'chalk', name: 'Glowing paw prints', note: 'Marks where you already walked.', cost: [40], sw: true },
  { id: 'compass', icon: 'compass', name: 'Compass', note: 'An arrow points to what you need next.', cost: [60], sw: true },
  { id: 'boots', icon: 'boots', name: 'Quick boots', note: 'You walk a bit faster.', cost: [90], sw: true },
  { id: 'map', icon: 'map', name: 'Magic map', note: 'Draws a little map while you explore.', cost: [130], sw: true },
];
const ANIMALS = ['fox', 'wolf', 'cat', 'bunny', 'bear', 'deer'], FURCOL = ['#ee7f3e', '#8f97b5', '#f4f0f6', '#a0694a', '#4b4561', '#e8a0ac', '#8fcbb0'], SCARFS = ['#5fc87a', '#ff6f96', '#6fb4ff', '#ffcf5e', '#b88fff', '#ffffff'];
const LIGHTS = [{ id: 'warm', name: 'Candle gold', c: '#ffb24a', cost: 0 }, { id: 'moon', name: 'Moon blue', c: '#7fb8ff', cost: 30 }, { id: 'rose', name: 'Rose pink', c: '#ff8fc0', cost: 30 }, { id: 'fern', name: 'Fern green', c: '#8fe88a', cost: 30 }, { id: 'rainbow', name: 'Rainbow', c: '', cost: 80 }];
const RAINBOW = ['#ff8f8f', '#ffc06a', '#ffe66d', '#8fe88a', '#7fb8ff', '#c08fff'], CAMP = 'Moonbeam Den';

/* ───────── The save. Old saves only had best scores, so everything else gets a safe start here ───────── */
let tidied = false;
function D() {
  const d = Kit.data; if (tidied) return d; tidied = true;
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, num = (v, or = 0) => Number.isFinite(v) && v >= 0 ? Math.floor(v) : or, hex = (v, or) => /^#[0-9a-f]{6}$/i.test(v) ? v : or;
  if (Array.isArray(d.best)) d.best = {}; for (const k in d.best) if (!Number.isFinite(d.best[k])) delete d.best[k];
  // Campfires reached open new places. Players from before this counter get credit for their best levels.
  d.fires = num(d.fires, ['adventure', 'cozy'].reduce((n, k) => n + Math.max(0, num(d.best[k], 1) - 1), 0));
  d.coins = num(d.coins); d.tools = obj(d.tools); d.off = obj(d.off); d.finds = obj(d.finds); d.friends = obj(d.friends); d.seen = obj(d.seen); d.lights = obj(d.lights); d.chest = num(d.chest); d.rescues = num(d.rescues);
  for (const t of TOOLS) d.tools[t.id] = Math.min(t.cost.length, num(d.tools[t.id]));
  const l = obj(d.look); d.look = { animal: ANIMALS.includes(l.animal) ? l.animal : HERO.animal, fur: hex(l.fur, HERO.fur), scarf: hex(l.scarf, HERO.scarf), light: LIGHTS.some(x => x.id === l.light && (!x.cost || d.lights[x.id])) ? l.light : 'warm' };
  d.camp = typeof d.camp === 'string' ? d.camp.slice(0, 14) : ''; if (!PLACES.some(p => p.id === d.place && p.need <= d.fires)) d.place = 'hedge';
  return d;
}
const place = () => PLACES.find(p => p.id === D().place) || PLACES[0], camp = () => D().camp.trim() || CAMP, using = id => D().tools[id] > 0 && !D().off[id], lampColor = () => { const l = LIGHTS.find(l => l.id === D().look.light); return l.c || RAINBOW[Math.floor(T * (CALM ? .3 : 1.2)) % RAINBOW.length]; };
const xy = k => k.split(',').map(Number), count = o => Object.keys(o).length, many = (n, s) => n + ' ' + s + (n === 1 ? '' : 's');

const game = {
  id: 'lantern-maze', title: 'Lantern Maze', bestText: b => 'level ' + b,
  get about() { return D().fires ? 'You are in the ' + place().name + '. Find the key, open the gate and reach ' + camp() + '.' : 'It\'s dark in the hedge maze! Find the key, open the gate and reach the campfire.'; },
  how: 'Use the arrow keys, or press and hold the side you want to walk toward. Oil jars keep your lantern bright. Open chests for coins and finds!',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Find the key, open the gate and reach the campfire.'],
    ['Controls', 'Use the arrow keys, or press and hold the side you want to walk toward.'],
    ['Lantern oil', 'Your lantern slowly burns down. Oil jars fill it up. If it goes out, the trip ends, but you keep your coins and finds.'],
    ['Lost Friends', 'Find all your friends first, then lead them to the campfire.'],
    ['Good to know', 'Want no rush? In Cozy, your lantern never goes out. Reach more campfires to open new places.'],
  ],
  modes: [{ id: 'adventure', label: 'Adventure', note: 'Watch your lantern oil' }, { id: 'cozy', label: 'Cozy', note: 'Your lantern never goes out' }, { id: 'rescue', label: 'Lost Friends', note: 'Lead them to the campfire' }],
  menu: [{ label: 'Places', go: () => placesPage() }, { label: 'Shop', go: () => shopPage() }, { label: 'My explorer', go: () => heroPage() }, { label: 'My finds', go: () => findsPage() }],
  colors: { deep: '#0c1222', panel: '#1a2640', line: '#3f5a7c', accent: '#ffc05a' }, place: 'forest', music: PLACES[0].music,
  icon(p) { p.rect(0, 0, 42, 42, '#0c1222'); for (const r of [20, 16, 12]) p.flat(21, 23, r, r, { 20: '#2a2a3c', 16: '#5a4636', 12: '#a87340' }[r]); p.rect(0, 0, 42, 5, '#2f6a50').rect(0, 0, 5, 42, '#2f6a50').rect(37, 0, 5, 42, '#275844').rect(0, 38, 42, 4, '#275844'); p.g.drawImage(fire(1), 6, 6); },
  init(mode) { const d = D(); S = { level: 1, cozy: mode === 'cozy', rescue: mode === 'rescue', oilMax: (mode === 'rescue' ? 120 : 99) + d.tools.flask * 12, oil: (mode === 'rescue' ? 75 : 60) + d.tools.flask * 12, earned: 0, msg: 0, toast: null }; Sound.song = place().music; Sound.place = place().air; if (Kit.state === 'title') S.help = d.fires < 3; this.build(); },
  result: () => S.level,
  stats() {
    if (Kit.state === 'popup') return [['coin', many(D().coins, 'coin')]];
    const up = tall(), need = S.rescue ? ['pawprint', S.gang.length + '/' + S.need] : up || S.need > 1 ? ['key', S.found + '/' + S.need] : ['key', S.found ? 'Got it!' : 'Find it!'];
    return [['flag', up ? S.level : 'Level ' + S.level], ['star', Kit.score], ['coin', D().coins], S.cozy ? null : ['lampoil', Math.ceil(S.oil)], need].filter(Boolean);
  },

  /* ───────── Growing a new maze ───────── */
  build() {
    const P = place(), cw = Math.min(12, 3 + S.level + (tall() ? 0 : 1)), ch = Math.min(12, 3 + S.level - (tall() ? 0 : 1) + (tall() ? 1 : 0)), w = cw * 2 + 1, h = Math.max(3, ch) * 2 + 1, m = Array.from({ length: h }, () => Array(w).fill(1)), path = [[1, 1]]; m[1][1] = 0;
    while (path.length) { const [x, y] = path[path.length - 1], ways = Object.values(DIR).filter(([a, b]) => m[y + b * 2] && m[y + b * 2][x + a * 2] === 1); if (!ways.length) { path.pop(); continue; } const [a, b] = pick(ways); m[y + b][x + a] = 0; m[y + b * 2][x + a * 2] = 0; path.push([x + a * 2, y + b * 2]); }
    // How far every spot is from the start. "stop" is a spot you can't walk through.
    const walk = stop => { const d = { '1,1': 0 }, from = {}, q = [[1, 1]]; for (const [x, y] of q) for (const [a, b] of Object.values(DIR)) { const X = x + a, Y = y + b, k = X + ',' + Y; if (m[Y][X] || k in d || k === stop) continue; d[k] = d[x + ',' + y] + 1; from[k] = x + ',' + y; q.push([X, Y]); } return { d, from }; };
    const { d, from } = walk(), room = k => { const [x, y] = xy(k); return x % 2 && y % 2; }, exit = Object.keys(d).filter(room).sort((a, b) => d[b] - d[a])[0], route = [exit]; while (from[route[0]]) route.unshift(from[route[0]]);
    // Gates go on the way to the campfire, and each key always goes on your side of its own gate
    const onWay = f => { const i = Math.max(3, Math.floor(route.length * f)); return room(route[i]) ? route[i - 1] : route[i]; }, two = P.trick === 'keys' && !S.rescue;
    const gates = two ? [{ at: onWay(.38), c: 0 }, { at: onWay(.74), c: 1 }] : [{ at: onWay(.62), c: S.rescue ? 'paw' : 0 }], used = new Set(['1,1', exit]);
    const deadEnd = k => { const [x, y] = xy(k); return Object.values(DIR).filter(([a, b]) => !m[y + b][x + a]).length === 1; }, free = list => list.filter(k => room(k) && !used.has(k)), take = list => { const k = pick(list); used.add(k); return k; };
    const near = Object.keys(walk(gates[0].at).d), things = [], hops = {}, ends = list => { const f = free(list), e = f.filter(deadEnd); return e.length ? e : f; };
    // Mushrooms come in pairs. They only grow in dead ends on your side of the gate, so they can never block the way or skip a gate.
    if (P.trick === 'hop') for (let i = 0; i < (S.level > 4 ? 2 : 1); i++) { const e = free(near).filter(deadEnd); if (e.length < 2 || free(near).length < 5) break; const a = take(e), b = take(e.filter(k => k !== a)); hops[a] = b; hops[b] = a; hops[a + 'c'] = hops[b + 'c'] = ['#ff7fb0', '#6fe0c8'][i]; }
    const friends = FRIENDS.filter(f => !f.rare).sort(() => Math.random() - .5); if (S.rescue && S.level > 1 && rand(12) === 0) friends[0] = FRIENDS[9];
    if (S.rescue) for (let i = 0; i < Math.min(5, 1 + Math.ceil(S.level / 2)) && free(near).length; i++) things.push({ k: 'friend', f: friends[i], at: take(ends(near)) });
    else gates.forEach((g, i) => { const past = i ? Object.keys(walk(g.at).d).filter(k => !near.includes(k)) : near; things.push({ k: 'key', c: g.c, at: take(ends(past)) }); });
    const need = things.length, all = Object.keys(d), add = t => { const f = free(all); if (f.length) things.push({ ...t, at: take(f) }); };
    for (let i = 0; i < 1 + Math.ceil(S.level / 2); i++) { add({ k: 'treasure' }); if (!S.cozy) add({ k: 'oil' }); }
    if (P.trick === 'crystal') for (let i = 0; i < 1 + Math.ceil(S.level / 3); i++) add({ k: 'crystal', on: 1 });
    const slick = new Set(); if (P.trick === 'ice') for (const k of all) if (!room(k) && !gates.some(g => g.at === k) && Math.random() < .5) slick.add(k);
    // The rare surprise: a treasure chest that grew legs and runs away
    const legs = free(near); S.runner = Kit.state !== 'title' && S.level > 1 && legs.length && rand(9) === 0 ? { at: xy(pick(legs)), was: null, k: 1, hops: 4 } : null;
    Object.assign(S, { m, w, h, x: 1, y: 1, px: 1, py: 1, k: 1, face: 'front', dir: null, slide: false, things, gates, exit, need, found: 0, keys: [], gang: [], trail: [], hops, slick, flare: 0, done: 0, msg: 2.6, seen: { '1,1': 1 }, known: {}, goalAt: '', cx: null, moved: S.moved || 0 }); this.learn();
  },
  // Remembers the squares around you for the magic map
  learn() { for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) S.known[(S.x + a) + ',' + (S.y + b)] = 1; },

  /* ───────── Walking ───────── */
  walk(d) {
    if (S.k < 1 || S.done) return; const x = S.x + d[0], y = S.y + d[1], at = x + ',' + y; S.face = d[0] < 0 ? 'left' : d[0] ? 'right' : d[1] < 0 ? 'back' : 'front'; if (!S.m[y] || S.m[y][x]) return;
    const g = S.gates.find(g => g.at === at);
    if (g) {
      if (S.rescue ? S.gang.length < S.need : !S.keys.includes(g.c)) { if (!(S.nag > T)) { S.nag = T + 1.5; Sound.fx('bad'); this.tell(S.rescue ? 'Find all your friends first!' : S.need > 1 ? 'Locked! Find the ' + (g.c ? 'moon key' : 'gold key') : 'Locked! Find the key', '#fff'); } return; }
      S.gates = S.gates.filter(q => q !== g); Sound.fx('door'); Kit.score += 10; Kit.burst(...this.at(x, y), 20, ['#a8623c', '#ffcf5e'], { v: 90 });
    }
    S.trail.unshift([S.x, S.y]); S.trail.length = Math.min(S.trail.length, 8); S.px = S.x; S.py = S.y; S.x = x; S.y = y; S.k = 0; S.dir = d; S.moved++; if (!S.slide) Sound.fx('step');
  },
  at(x, y) { return [x * M + M / 2 - S.cx, y * M + M / 2 - S.cy]; },
  hero() { return [lerp(S.px, S.x, S.k) * M + M / 2, lerp(S.py, S.y, S.k) * M + M / 2]; },
  tell(s, c = '#ffe28a', t = 2.2) { S.toast = { s, c, t }; },
  pay(n) { D().coins += n; S.earned += n; Kit.put(); },
  arrive() {
    const at = S.x + ',' + S.y, i = S.things.findIndex(t => t.at === at), [X, Y] = this.at(S.x, S.y); S.seen[at] = 1; this.learn();
    if (i >= 0) this.grab(S.things[i], i, X, Y);
    if (at === S.exit) return this.finish(X, Y);
    if (S.slick.has(at) && S.dir && !S.m[S.y + S.dir[1]][S.x + S.dir[0]]) { if (!S.slide) Sound.fx('jump', 1); S.slide = true; return this.walk(S.dir); }
    S.slide = false;
    if (S.hops[at]) { const [x, y] = xy(S.hops[at]); S.x = S.px = x; S.y = S.py = y; S.hop = .4; S.seen[x + ',' + y] = 1; this.learn(); Sound.fx('jump', 2); this.tell('Boing!', '#ffb0e8', 1); Kit.burst(X, Y, 16, ['#ff7fb0', '#6fe0c8', '#fff'], { v: 70 }); }
  },
  grab(t, i, X, Y) {
    if (t.k === 'crystal') { if (t.on) { t.on = 0; S.flare = 7; Sound.fx('gem', 4); this.tell('So bright!', '#8fe8ff'); Kit.burst(X, Y, 24, ['#6fe0ff', '#fff', '#ff8fd8'], { v: 100 }); } return; }
    S.things.splice(i, 1);
    if (t.k === 'key') { S.found++; S.keys.push(t.c); Kit.score += 10; Sound.fx('key'); this.tell(S.need > 1 ? 'You found the ' + (t.c ? 'moon' : 'gold') + ' key!' : 'You found the key!'); }
    if (t.k === 'friend') { S.gang.push(t.f); Kit.score += 40; S.oil = Math.min(S.oilMax, S.oil + 20); Sound.fx(t.f.animal === 'cat' ? 'meow' : 'yip'); this.tell(S.gang.length === S.need ? 'That\'s everyone! Find the gate' : t.f.name + ' follows you!', t.f.rare ? '#ffe66d' : '#ffb0cb'); }
    if (t.k === 'oil') { S.oil = Math.min(S.oilMax, S.oil + 15); Sound.fx('water'); Kit.float(X, Y - 14, '+15 oil'); }
    if (t.k === 'treasure') {
      Kit.score += 50; Sound.fx('gem', 2); Kit.float(X, Y - 14, '+5 coins'); const d = D(), f = pick(place().finds), fresh = !d.finds[f]; d.finds[f] = (d.finds[f] || 0) + 1; this.pay(5); this.tell((fresh ? 'New! ' : '') + FINDS[f], fresh ? '#ffe66d' : '#fff'); S.show = { f, t: 1.4 };
    }
    Kit.burst(X, Y, 20, ['#ffe28a', '#ffb03a', '#fff'], { v: 80 });
  },
  finish(X, Y) {
    const d = D(), open = PLACES.filter(p => p.need <= d.fires).length; S.done = 2; S.slide = false; Kit.score += 100; Sound.fx('win'); Kit.burst(X, Y, 50, FLAME, { v: 140, up: 40 });
    d.fires++; if (S.rescue) { d.rescues++; for (const f of S.gang) d.friends[f.id] = (d.friends[f.id] || 0) + 1; } S.got = 4 + S.level + S.gang.length * 2; this.pay(S.got);
    const p = PLACES[open]; if (p && p.need <= d.fires) { S.done = 3.6; S.news = p.name; } else S.news = '';
    if (S.level + 1 > (d.best[Kit.mode] || 0)) d.best[Kit.mode] = S.level + 1; Kit.put();
  },
  key(k) { if (DIR[k]) this.walk(DIR[k]); },
  step(dt) {
    S.msg -= dt; S.flare = Math.max(0, S.flare - dt); S.hop = Math.max(0, (S.hop || 0) - dt); if (S.toast && (S.toast.t -= dt) <= 0) S.toast = null; if (S.show && (S.show.t -= dt) <= 0) S.show = null;
    if (S.done) { if ((S.done -= dt) <= 0) { S.level++; S.oil = Math.min(S.oilMax, S.oil + (S.rescue ? 35 : 25)); S.help = D().fires < 3; this.build(); } return this.look(dt); }
    if (S.k < 1) { S.k = Math.min(1, S.k + dt * (S.slide ? 13 : using('boots') ? 8.6 : 7)); if (S.k === 1) this.arrive(); }
    if (S.k === 1 && !S.done) { const k = Kit.dir(); if (k) this.walk(DIR[k]); else if (Kit.mouse.down && S.cx != null) { const [x, y] = this.at(S.x, S.y), dx = Kit.mouse.x - x, dy = Kit.mouse.y - y, a = [Math.sign(dx), 0], b = [0, Math.sign(dy)], open = d => (d[0] || d[1]) && !(S.m[S.y + d[1]] || [])[S.x + d[0]]; if (Math.hypot(dx, dy) > 9) { const [one, two] = Math.abs(dx) > Math.abs(dy) ? [a, b] : [b, a]; this.walk(open(one) || Math.min(Math.abs(dx), Math.abs(dy)) < 12 ? one : two); } } }
    if (S.runner) this.scamper(dt);
    if (!S.cozy && !S.done && (S.oil -= dt) <= 0) { S.oil = 0; return Kit.over('Your lantern went out!'); } this.look(dt);
  },
  // The chest with legs hops away when you come close. After a few tries it gets too tired.
  scamper(dt) {
    const r = S.runner, far = (x, y) => Math.abs(x - S.x) + Math.abs(y - S.y); if (r.k < 1) r.k = Math.min(1, r.k + dt * 3.4);
    if (r.k > .6 && r.at[0] === S.x && r.at[1] === S.y && S.k > .5) { const [X, Y] = this.at(S.x, S.y); S.runner = null; D().chest++; this.pay(30); Kit.float(X, Y - 14, '+30 coins'); Sound.fx('win'); this.tell('You caught the runaway chest!', '#ffe66d', 3); return Kit.burst(X, Y, 50, ['#ffcf4a', '#ff6f96', '#fff', '#6fe0ff'], { v: 130, up: 40 }); }
    if (r.k < 1 || !r.hops || far(...r.at) > 4) return;
    const ways = Object.values(DIR).filter(([a, b]) => { const x = r.at[0] + a, y = r.at[1] + b, end = (r.at[0] + a * 2) + ',' + (r.at[1] + b * 2); return !S.m[y][x] && !S.gates.some(g => g.at === x + ',' + y) && !(S.x === x && S.y === y) && far(r.at[0] + a * 2, r.at[1] + b * 2) > far(...r.at) && end !== S.exit; });
    if (!ways.length) return; const [a, b] = pick(ways); r.was = r.at; r.at = [r.at[0] + a * 2, r.at[1] + b * 2]; r.k = 0; r.hops--; Sound.fx('yip'); if (!r.told) { r.told = 1; this.tell('A chest with legs! Catch it!', '#ffe66d', 3); }
  },
  look(dt) { const [x, y] = this.hero(), fit = (v, size, full) => full <= size ? (full - size) / 2 : clamp(v - size / 2, 0, full - size), X = fit(x, W, S.w * M), Y = fit(y, H, S.h * M); if (S.cx == null) { S.cx = X; S.cy = Y; } const k = 1 - Math.exp(-dt * 8); S.cx = lerp(S.cx, X, k); S.cy = lerp(S.cy, Y, k); },
  overNote: () => 'You got ' + Kit.score + ' points and ' + many(S.earned, 'coin') + '. You keep all your coins and finds.',
  // What you should look for next: the closest friend or key on foot, then the campfire
  goal() {
    const now = [S.x, S.y, S.things.length].join(); if (S.goalAt === now) return S.goalTo; S.goalAt = now; const want = S.things.filter(t => t.k === 'key' && t.c === S.found || t.k === 'friend').map(t => t.at); if (!want.length) return S.goalTo = S.exit;
    const q = [[S.x, S.y]], been = new Set([S.x + ',' + S.y]); for (const [x, y] of q) { if (want.includes(x + ',' + y)) return S.goalTo = x + ',' + y; for (const [a, b] of Object.values(DIR)) { const k = (x + a) + ',' + (y + b); if (!S.m[y + b][x + a] && !been.has(k)) { been.add(k); q.push([x + a, y + b]); } } } return S.goalTo = S.exit;
  },

  /* ───────── Painting ───────── */
  draw() {
    if (S.cx == null) this.look(1); const P = place(), d = D(), ox = Math.round(S.cx), oy = Math.round(S.cy), [hx, hy] = this.hero(), X = hx - ox, Y = hy - oy, play = Kit.state === 'play' || Kit.state === 'over', lamp = lampColor();
    box(0, 0, W, H, P.back); const x0 = Math.max(0, Math.floor(ox / M)), x1 = Math.min(S.w, Math.ceil((ox + W) / M)), y0 = Math.max(0, Math.floor(oy / M)), y1 = Math.min(S.h, Math.ceil((oy + H) / M) + 1), sprites = [], spot = k => { const [x, y] = xy(k); return [x * M + 14 - ox, y * M + 14 - oy]; };
    const floor = v => art(P.id + 'floor' + v, M, M, (p, r) => { for (let i = 0; i < v * 7; i++) r(); P.floor(p, r); }), wall = v => art(P.id + 'wall' + v, M, M + 10, (p, r) => { for (let i = 0; i < v * 11; i++) r(); P.wall(p, r, v); });
    const chalk = using('chalk');
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (!S.m[y][x]) { const k = x + ',' + y, a = x * M - ox, b = y * M - oy; G.drawImage(floor((x * 7 + y * 13) % 4), a, b); if (S.slick.has(k)) G.drawImage(ice(), a, b); if (chalk && S.seen[k]) { G.globalAlpha = .5; spr(icon('chalk'), a + 14, b + 15); G.globalAlpha = 1; } }
    const put = (at, c, dy, extra) => { const [x, y] = xy(at), [a, b] = spot(at); sprites.push({ y, f: () => { if (extra) extra(a, b); spr(c, a, b + dy); } }); };
    for (const k in S.hops) if (!k.endsWith('c')) put(k, hopper(S.hop && k === S.x + ',' + S.y ? 3 : 0, S.hops[k + 'c']), -2);
    S.things.forEach((t, i) => { const b = CALM ? 0 : Math.sin(T * 4 + i) * 2; if (t.k === 'key') put(t.at, icon(t.c ? 'moonkey' : 'key'), b, (x, y) => glow(x, y, 26, t.c ? '#8fc8ff' : '#ffd84f', .6)); else if (t.k === 'oil') put(t.at, oil(), b); else if (t.k === 'crystal') put(t.at, crystal(t.on), -2); else if (t.k === 'friend') put(t.at, mini(t.f, 'front', Math.floor(T * 3 + i) % 2), -3); else put(t.at, treasure(), 0); });
    for (const g of S.gates) put(g.at, door(g.c), -4);
    put(S.exit, fire(Math.floor(T * 9) % 4), -4);
    if (S.runner) { const r = S.runner, a = r.was || r.at, x = lerp(a[0], r.at[0], r.k), y = lerp(a[1], r.at[1], r.k); sprites.push({ y, f: () => spr(runner(r.k < 1 ? Math.floor(T * 14) % 4 : 0), x * M + 14 - ox, y * M + 11 - oy, { flip: r.at[0] < a[0] }) }); }
    // Friends you found walk behind you, or dance around the campfire at the end
    S.gang.forEach((f, i) => { const t = S.trail, to = t[Math.min(i, t.length - 1)] || [S.x, S.y], from = t[Math.min(i + 1, t.length - 1)] || to, jump = Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1]) > 1, k = jump ? 1 : S.k, x = lerp(from[0], to[0], k), y = lerp(from[1], to[1], k); if (S.done) return; sprites.push({ y: y - .4, f: () => spr(mini(f, to[0] < from[0] ? 'left' : to[0] > from[0] ? 'right' : to[1] < from[1] ? 'back' : 'front', S.k < 1 ? 1 + Math.floor(T * 10 + i) % 3 : 0), x * M + 14 - ox, y * M + 11 - oy) }); });
    sprites.push({ y: hy / M - .5, f: () => { G.globalAlpha = .3; box(X - 8, Y + 9, 16, 4, '#000'); G.globalAlpha = 1; const up = S.hop ? Math.sin(S.hop / .4 * Math.PI) * 14 : 0; spr(mini(d.look, S.face, S.k < 1 && !S.slide ? 1 + Math.floor(T * 10) % 3 : 0), X, Y - 3 - up); spr(icon('lampoil'), X + (S.face === 'left' ? -11 : 11), Y + 4 - up, { s: .6 }); } });
    for (let y = y0; y < y1; y++) { sprites.filter(s => Math.round(s.y) === y).forEach(s => s.f()); for (let x = x0; x < x1; x++) if (S.m[y][x]) G.drawImage(wall((x * 5 + y * 3) % 9), x * M - ox, y * M - oy - 8, M, M + 10); }
    // Now the dark, with holes where the lights are
    const bright = S.cozy || Kit.state === 'title' || Kit.state === 'popup' ? 1 : clamp(S.oil / 35, .5, 1), R = (92 + d.tools.wick * 14 + Math.sin(T * 8) * 2) * bright + Math.min(1, S.flare) * 170, [FX, FY] = spot(S.exit), lights = [[X, Y, R], [FX, FY, S.done ? 150 : 58 + Math.sin(T * 7) * 4, .95]];
    for (const t of S.things) { const [a, b] = spot(t.at); if (a < -40 || b < -40 || a > W + 40 || b > H + 40) continue; if (t.k === 'key') lights.push([a, b, 22, .6]); else if (t.k === 'friend') lights.push([a, b, 26, .65]); else if (t.k === 'crystal' && t.on) lights.push([a, b, 30, .7]); }
    for (const k in S.hops) if (!k.endsWith('c')) lights.push([...spot(k), 22, .6]); if (S.runner) lights.push([S.runner.at[0] * M + 14 - ox, S.runner.at[1] * M + 14 - oy, 30, .7]);
    G.globalAlpha = .96; darkness(P.dark, lights); G.globalAlpha = 1; glow(X, Y, R * .8, lamp, .22); glow(FX, FY, 60, '#ff7a3c', .4);
    for (let i = 0; i < 12; i++) { const fall = P.trick === 'ice' ? T * 14 : 0, x = (i * 83 + Math.sin(T * .5 + i) * 30 - ox * .5) % W, y = (i * 61 + Math.cos(T * .4 + i * 2) * 24 - oy * .5 + fall) % H; glow((x + W) % W, (y + H) % H, 6, P.mote, .25 + Math.sin(T * 2 + i) * .25); }
    if (play && !S.done && (using('compass') || S.help && S.moved > 2)) { const [gx, gy] = spot(this.goal()), a = Math.atan2(gy - Y, gx - X); if (Math.hypot(gx - X, gy - Y) > 34) spr(arrow(), X + Math.cos(a) * 25, Y - 2 + Math.sin(a) * 25, { rot: a }); }
    if (S.done && play) S.gang.forEach((f, i) => { const a = i / S.gang.length * TAU + T * .8; spr(mini(f, 'front', CALM ? 0 : Math.floor(T * 6 + i) % 4), FX + Math.cos(a) * 34, FY - 2 + Math.sin(a) * 20); });
    if (using('map') && play && !S.done) this.map(); if (Kit.state === 'play') this.words(P);
    if (S.show && play) { const y = Y - 26 - (1.4 - S.show.t) * 6; glow(X, y, 20, '#ffe28a', .5); spr(icon(S.show.f), X, y); }
  },
  map() { const z = 3, x = 8, y = H - S.h * z - 8; G.globalAlpha = .75; box(x - 3, y - 3, S.w * z + 6, S.h * z + 6, '#0c1222'); G.globalAlpha = 1; for (const k in S.known) { const [a, b] = xy(k); if (S.m[b] && S.m[b][a] != null) box(x + a * z, y + b * z, z, z, S.m[b][a] ? '#3f5a7c' : '#c8b08a'); } const dot = (k, c) => { if (S.known[k]) { const [a, b] = xy(k); box(x + a * z - 1, y + b * z - 1, 5, 5, c); } }; for (const g of S.gates) dot(g.at, '#e2705a'); for (const t of S.things) if (t.k === 'key' || t.k === 'friend') dot(t.at, '#ffe66d'); dot(S.exit, '#ff8a3c'); if (Math.floor(T * 3) % 2 || CALM) box(x + S.x * z - 1, y + S.y * z - 1, 5, 5, '#fff'); },
  words(P) {
    const low = H - (tall() ? 60 : 24), mid = W / 2;
    if (S.done) { label(S.news ? 'New place!' : 'Cozy campfire!', mid, 40, '#ffe28a', 16); label(S.news ? 'You can visit ' + S.news : 'Welcome to ' + camp(), mid, 60); label('+' + S.got + ' coins', mid, 76, '#ffe66d'); return; }
    if (S.msg > 0) { label('Level ' + S.level, mid, 40, '#ffe28a', 16); label(P.name, mid, 60); }
    if (S.toast) label(S.toast.s, mid, low, S.toast.c); else if (S.oil < 12 && !S.cozy) { if (CALM || Math.floor(T * 3) % 2) label('Your lantern is low!', mid, low, '#ff9a8a'); }
    else if (S.help) label(S.moved < 3 ? tall() ? 'Hold a side to walk there' : 'Arrow keys, or hold a side' : S.things.some(t => t.k === 'friend') ? 'Find your lost friends!' : S.things.some(t => t.k === 'key') ? 'Follow the arrow to the key' : S.gates.length ? 'Now find the wooden gate' : 'Go to the warm campfire!', mid, low);
    else if (S.level === 1 && S.rescue && D().rescues < 2 && S.msg > -5) label('Find your lost friends!', mid, low, '#ffb0cb'); else if (P.tip && S.level < 3 && S.msg > -4 && (D().seen[P.id] || 0) < 3 && (P.trick !== 'hop' || count(S.hops)) && !(S.rescue && P.trick === 'keys')) label(P.tip, mid, low, '#a8e8ff');
  },
};

/* ───────── Pages: places, shop, explorer and finds ───────── */
// Shows a page. When a button redraws the same page, you stay at the same spot.
let onPage = '';
function page(title, nodes) {
  const m = $('menu'), same = onPage === title && Kit.state === 'popup', y = m.scrollTop, i = same ? [...m.querySelectorAll('button')].indexOf(document.activeElement) : -1;
  onPage = title; Kit.popup(title, nodes); if (same) { m.scrollTop = y; const b = m.querySelectorAll('button')[i]; if (b && !b.disabled) b.focus({ preventScroll: true }); }
}
const item = (img, name, note, ...b) => el('div', { className: 'item' }, img, el('div', {}, el('b', {}, name), note), ...b);
function buy(cost, fn) { const d = D(); if (d.coins < cost) return Sound.fx('bad'); d.coins -= cost; fn(d); Kit.put(); Sound.fx('buy'); }
const picture = p => art('view' + p.id, 72, 48, (q, r) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) { const c = new Px(M, M + 10), wall = y === 0 || x === 2; if (wall) p.wall(c, r, x + y); else p.floor(c, r); q.g.drawImage(c.c, x * M, y * M - (wall ? 8 : 0)); } if (p.trick === 'ice') q.g.drawImage(ice(), 0, M); if (p.trick === 'crystal') q.g.drawImage(crystal(1), 0, 20); if (p.trick === 'hop') q.g.drawImage(hopper(0, '#ff7fb0'), 0, 18); if (p.trick === 'keys') q.g.drawImage(door(1), 0, 18); if (!p.trick) q.g.drawImage(treasure(), 2, 24); q.g.drawImage(fire(1), 28, 16); });
function placesPage() {
  const d = D(); page('Places', [el('p', {}, 'You reached ' + many(d.fires, 'campfire') + '. More campfires open more places.'), el('div', { className: 'list', style: 'grid-template-columns:1fr;width:min(600px,100%)' }, ...PLACES.map(p => {
    const open = p.need <= d.fires, here = d.place === p.id, img = pic(picture(p), innerWidth < 500 ? 72 : 108), b = el('button', { disabled: !open || here, onclick: () => { d.place = p.id; Kit.put(); Sound.fx('door'); Kit.from = 'title'; game.init(Kit.mode); placesPage(); } }, here ? 'Here' : open ? 'Go' : 'Locked'); if (!open) img.style.filter = 'brightness(.35)';
    return item(img, p.name, open ? p.about : 'Reach ' + many(p.need - d.fires, 'more campfire') + '.', b);
  }))]);
}
function shopPage() {
  const d = D(); page('Lantern Shop', [el('div', { className: 'list' }, ...TOOLS.map(t => {
    const n = d.tools[t.id], cost = t.cost[n], max = n >= t.cost.length;
    const b = max ? t.sw ? el('button', { onclick: () => { d.off[t.id] = !d.off[t.id]; Kit.put(); Sound.fx('click'); shopPage(); } }, d.off[t.id] ? 'Turned off' : 'Turned on') : el('button', { disabled: true }, 'All yours') : el('button', { disabled: d.coins < cost, onclick: () => { buy(cost, d => d.tools[t.id]++); shopPage(); } }, cost + ' coins');
    return item(pic(icon(t.icon), 44), t.name, t.note + (t.cost.length > 1 ? ' ' + n + ' of ' + t.cost.length + '.' : ''), b);
  }), ...LIGHTS.filter(l => l.cost).map(l => item(swatch(l), l.name + ' light', d.lights[l.id] ? 'Pick it on the My explorer page.' : 'A new color for your lantern.', el('button', { disabled: !!d.lights[l.id] || d.coins < l.cost, onclick: () => { buy(l.cost, d => { d.lights[l.id] = 1; d.look.light = l.id; }); shopPage(); } }, d.lights[l.id] ? 'Yours' : l.cost + ' coins'))))]);
}
const swatch = l => el('span', { style: 'width:36px;height:36px;border-radius:50%;flex:none;box-shadow:0 0 12px ' + (l.c || '#fff') + ';background:' + (l.c || 'conic-gradient(' + RAINBOW.join() + ',' + RAINBOW[0] + ')') });
function heroPage() {
  const d = D(), k = d.look, set = (key, v) => { k[key] = v; Kit.put(); Sound.fx('click'); heroPage(); }, on = 'border-color:#fff;outline:3px solid var(--accent);';
  const colors = (key, name, list) => el('div', { className: 'row' }, ...list.map((c, i) => el('button', { title: name + ' ' + (i + 1), ariaLabel: name + ' color ' + (i + 1), ariaPressed: k[key] === c, style: 'width:40px;padding:0;background:' + c + ';' + (k[key] === c ? on : ''), onclick: () => set(key, c) })));
  const name = el('input', { type: 'text', maxLength: 14, value: d.camp, placeholder: CAMP, ariaLabel: 'Campfire name', autocomplete: 'off', spellcheck: false, style: 'font:24px var(--body);width:240px;min-height:46px;padding:6px 12px;color:var(--text);background:var(--deep);border:3px solid var(--line);text-align:center', oninput: () => { d.camp = name.value.slice(0, 14); Kit.put(); }, onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') name.blur(); } });
  page('My explorer', [el('div', { className: 'row' }, ...['front', 'right', 'back'].map(v => pic(mini(k, v), 84))),
    el('div', { className: 'row' }, ...ANIMALS.map(a => el('button', { ariaPressed: k.animal === a, style: k.animal === a ? on : '', onclick: () => set('animal', a) }, a[0].toUpperCase() + a.slice(1)))), el('p', {}, 'Fur'), colors('fur', 'Fur', FURCOL), el('p', {}, 'Scarf'), colors('scarf', 'Scarf', SCARFS), el('p', {}, 'Lantern light'),
    el('div', { className: 'row' }, ...LIGHTS.map(l => { const own = !l.cost || d.lights[l.id]; return el('button', { disabled: !own, ariaPressed: k.light === l.id, style: k.light === l.id ? on : '', onclick: () => set('light', l.id) }, l.name, own ? '' : el('small', {}, 'In the shop')); })),
    el('p', {}, 'Name your campfire'), name, el('p', { style: 'font-size:20px' }, 'Use a made-up name, not your real one.')]);
}
function findsPage() {
  const d = D(), got = Object.keys(FINDS).filter(f => d.finds[f]).length, pals = FRIENDS.filter(f => d.friends[f.id]).length;
  const tile = (img, name, have, n) => { if (!have) img.style.filter = 'brightness(0)'; img.style.opacity = have ? 1 : .55; return el('div', { style: 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 2px;font-size:20px;line-height:1;background:var(--panel);border:2px solid ' + (have ? 'var(--accent)' : 'var(--line)') }, img, el('span', {}, have ? name : '???'), el('span', { style: 'color:var(--soft)' }, have ? 'x' + n : ' ')); };
  const shelf = kids => el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;width:min(720px,100%)' }, ...kids);
  page('My finds', [el('p', {}, 'Treasures: ' + got + ' of 20. Friends: ' + pals + ' of ' + FRIENDS.length + '.'), ...PLACES.flatMap(p => [el('p', {}, p.name), shelf(p.finds.map(f => tile(pic(icon(f), 44), FINDS[f], d.finds[f], d.finds[f])))]),
    el('p', {}, 'Lost friends'), shelf(FRIENDS.map(f => tile(pic(mini(f), 56), f.name, d.friends[f.id], d.friends[f.id]))), el('p', {}, 'Silly surprise'), shelf([tile(pic(runner(0), 56), 'Runaway chest', d.chest, d.chest)])]);
}
// Counts how often you started in each place, so the tips can fade away
const kitPlay = Kit.play; Kit.play = function (mode) { const d = D(), p = d.place; d.seen[p] = (d.seen[p] || 0) + 1; Kit.put(); return kitPlay.call(this, mode); };
Kit.run(game);
