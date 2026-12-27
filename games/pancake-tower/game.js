'use strict';
/* Pancake Tower, part 2: the game.
   Pancake Café: pick a flavor, hold to pour, tap to flip, drop it on the stack, add toppings, decorate, serve.
   Sky High: keep stacking all the way up to space. */
const SKIES = [['#ffb88a', '#ffd9a0', '#fff0c8'], ['#6fc4f0', '#a8e0f4', '#e4f6ec'], ['#4a7fd8', '#7fb4f0', '#cfe4ff'], ['#5a3f94', '#d8608a', '#ffb070'], ['#1a1648', '#3f2f7c', '#8a5aa0'], ['#080818', '#141440', '#2c2468']];
const PLACES = ['Breakfast time', 'Good morning, birds!', 'Above the clouds', 'Sunset snack', 'Midnight munchies', 'Pancakes in space!'];
const GUESTS = [{ id: 'tabby', name: 'Stripy cat', animal: 'cat', fur: 'grey', pattern: 'tabby' }, { id: 'calico', name: 'Patchwork cat', animal: 'cat', fur: 'white', pattern: 'calico' }, { id: 'points', name: 'Creamy cat', animal: 'cat', fur: 'cream', pattern: 'points' }, { id: 'silverwolf', name: 'Silver wolf', animal: 'wolf', fur: 'silver', scarf: '#e8607a' }, { id: 'brownwolf', name: 'Brown wolf', animal: 'wolf', fur: 'brown' }, { id: 'scarffox', name: 'Scarf fox', animal: 'fox', fur: '#e8803c', scarf: '#5fa8e8' }, { id: 'bowbunny', name: 'Bow bunny', animal: 'bunny', fur: 'white', hat: 'bow' }, { id: 'brownbunny', name: 'Brown bunny', animal: 'bunny', fur: 'brown' }, { id: 'bigbear', name: 'Big bear', animal: 'bear', fur: 'brown', scarf: '#5fb870' }, { id: 'flowerdeer', name: 'Flower deer', animal: 'deer', fur: '#c08a5a', hat: 'flowers' }];
const FULL = 88;                                 // how wide a perfectly poured café pancake is
const D = () => Kit.data;
// Some kitchens are earned by reaching a café day or a Sky High score
const bestDay = () => Math.max(day(), D().best.cafe || 0);
const reached = g => g.day ? bestDay() >= g.day : (D().best.sky || 0) >= g.sky;
const goalText = g => g.day ? 'Reach café day ' + g.day : 'Score ' + g.sky + ' in Sky High';
const has = (list, o) => o.goal ? reached(o.goal) : !o.cost || (D().own || []).includes(o.id);
const mine = list => list.filter(o => has(list, o));
const wear = () => ({ chef: 'cat', cap: 'chef', apron: 'red', kitchen: 'cottage', plate: 'white', ...D().wear });
const day = () => D().day || 1;
const NAME_MAX = 14, cafeName = () => (D().name || '').trim() || 'Syrup Hill';
// If a save got mixed up, mend only the broken bits so the game can always start
function mend() {
  const d = D(), obj = v => v && typeof v === 'object' && !Array.isArray(v), num = v => typeof v === 'number' && isFinite(v);
  for (const k of ['own', 'met']) if (d[k] != null && !Array.isArray(d[k])) delete d[k];
  for (const k of ['coins', 'day', 'high']) if (d[k] != null && !num(d[k])) { const n = parseInt(d[k], 10); if (n > 0) d[k] = n; else delete d[k]; }
  if (d.coins < 0) d.coins = 0; if (d.day != null) d.day = Math.max(1, Math.floor(d.day));
  if (d.wear != null && !obj(d.wear)) delete d.wear; if (d.name != null) d.name = typeof d.name === 'string' ? d.name.slice(0, NAME_MAX) : '';
  if (!obj(d.best)) d.best = {}; for (const k of ['cafe', 'sky']) if (d.best[k] != null && !num(d.best[k])) delete d.best[k];
}
const coins = n => { D().coins = (D().coins || 0) + n; Kit.put(); };
const holding = () => Kit.mouse.down || Kit.held[' '] || Kit.held.Enter;

const game = {
  id: 'pancake-tower', title: 'Pancake Tower', about: 'Cook, stack and serve pancakes, or build a tower all the way up to space!',
  how: 'Tap, or press Space, to drop a pancake. In the café, tap a bowl, hold to pour, then tap to flip when it\'s golden. Arrow keys work too.',
  // The How to play page: a short title and what it means
  help: [
    ['Pancake Café', 'Make each guest the order they ask for. Tap a bowl, hold to pour, then tap to flip when it is golden brown.'],
    ['Stack and serve', 'Drop pancakes in the right order, add the toppings, and tap the bell.'],
    ['Sky High', 'Tap or press Space to drop each pancake. Line it up well, because the parts that stick out fall off.'],
    ['Hearts', 'A miss, a wrong order or a guest who waits too long costs a heart. You have 3.'],
    ['Good to know', 'Spend your coins in the Shop. On a keyboard, use the arrow keys and Space.'],
  ],
  bestText: (b, id) => id === 'cafe' ? 'Day ' + b : b + ' points',
  modes: [{ id: 'cafe', label: 'Pancake Café', get note() { return 'Start day ' + day(); } }, { id: 'sky', label: 'Sky High', note: 'Stack to space' }],
  menu: [{ label: 'Pick your chef', go: () => shop('chefs') }, { label: 'Shop', go: () => shop('food') }, { label: 'My café', go: () => myCafe() }],
  colors: { deep: '#3c2232', panel: '#5a3344', line: '#a0604f', accent: '#ffd27a' },
  music: { step: .19, busy: .55, drum: true, lead: 'square', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [45, 57, 60, 64], [43, 59, 62, 67]], scale: [72, 74, 76, 79, 81, 84] },
  icon(p) { sky(p, ['#6fc4f0', '#ffe8c0'], 0, 42, 42); p.flat(21, 38, 19, 3, '#ffffff'); ['plain', 'choco', 'plain', 'pink'].forEach((f, i) => { const w = [30, 34, 28, 32][i]; cake(21 - w / 2 + i % 2, 23 - i * 5.5, w, f, false, p.g); }); p.rect(17, 2, 9, 5, '#ffe98a').rect(17, 2, 9, 2, '#fff6c8'); p.rect(28, 7, 3, 10, '#a8531a'); },

  /* ───────── Starting ───────── */
  init(mode) {
    mend();
    const cafe = mode === 'cafe', w = tall() ? 120 : 150;
    S = { cafe, hearts: 3, stack: [], tops: [], deco: [], bits: [], cam: 0, hit: 0, combo: 0, perfect: 0, happy: 0, sel: 0, item: null, drop: null, wear: wear(), flavors: mine(FLAVORS), toppings: mine(TOPPINGS), brush: 0 };
    S.slots = this.slots();
    if (cafe) { Object.assign(S, { left: Math.min(8, 3 + Math.floor(day() / 2)), earned: 0, served: 0, first: day() === 1 ? 2 : 0 }); this.nextGuest(); }
    else { S.stack = [{ x: W / 2 - w / 2, w, f: 'plain' }]; S.w = S.big = w; S.world = 0; S.turn = 1; S.ph = 'drop'; this.nextSky(1); }
  },
  // Where things are on the screen. Tall phone screens get their own layout.
  at() { return tall() ? { counter: 190, chef: [58, 166], guest: [212, 166], pan: [62, 262], plate: 184, base: 336, reach: 78, ticket: [212, 130] } : { counter: 150, chef: [92, 127], guest: [434, 127], pan: [92, 184], plate: 250, base: 203, reach: 92, ticket: [434, 90] }; },
  slots() {
    const fl = S.flavors.map(o => ({ k: 'f', id: o.id, name: o.name })), tp = S.toppings.map(o => ({ k: 't', id: o.id, name: o.name })), end = [{ k: 'bin', name: 'Throw away' }, { k: 'bell', name: 'Ready to serve' }];
    const row = (list, y, h) => { const w = Math.min(44, Math.floor((W - 6) / list.length)), x0 = (W - w * list.length) / 2; list.forEach((o, i) => Object.assign(o, { x: x0 + i * w, y, w, h })); return list; };
    return tall() ? [...row([...fl, ...end], 352, 47), ...row(tp, 401, 47)] : row([...fl, ...tp, ...end], 218, 50);
  },
  base() { return S.cafe ? this.at().base : H - (tall() ? 90 : 52); },
  y(i) { return this.base() - (i + 1) * CH + S.cam; },
  mid() { return S.cafe ? this.at().plate : W / 2; },
  top() { return S.stack[S.stack.length - 1] || { x: this.mid() - 60, w: 120, plate: true }; },
  stats() {
    if (S.cafe) return [['coin', (D().coins || 0) + ' coins'], ['', 'Day ' + day()], ['pawprint', S.left + (S.left === 1 ? ' guest' : ' guests') + ' left']];
    return [['flag', Kit.score + ' points'], ['', S.stack.length - 1 + ' pancakes'], S.combo > 1 ? ['star', S.combo + ' perfect'] : ['coin', (D().coins || 0) + ' coins']];
  },

  /* ───────── Guests and orders ───────── */
  nextGuest() {
    const d = day(), n = clamp(1 + Math.floor((d + 2) / 3) + rand(2), S.served || d > 1 ? 2 : 1, 6), t = clamp(rand(d < 3 ? 2 : 3) + (d > 5 ? 1 : 0), d === 1 && !S.served ? 1 : 0, 3);
    let look; do look = pick(GUESTS); while (look === S.guest && GUESTS.length > 1);
    const list = [...S.toppings].sort(() => Math.random() - .5).slice(0, t).map(o => o.id);
    Object.assign(S, { guest: look, order: Array.from({ length: n }, () => pick(S.flavors).id), want: list, stack: [], tops: [], deco: [], gold: 0, perfect: 0, ph: 'enter', t: 0, item: null, mood: '' });
    S.most = (12 + n * 15 + t * 8) * Math.max(1, 1.5 - d * .05); S.wait = S.most;
  },
  // Does the tower match the ticket? Pancakes must be in order. Toppings can go on in any order.
  matches() { return S.stack.map(p => p.f).join() === S.order.join() && S.tops.map(t => t.id).sort().join() === [...S.want].sort().join(); },
  need() { if (S.stack.length < S.order.length) return S.order[S.stack.length]; const left = [...S.want]; S.tops.forEach(t => { const i = left.indexOf(t.id); if (i >= 0) left.splice(i, 1); }); return left[0] || 'bell'; },
  loseHeart(why) {
    S.hearts--; Kit.shake = 6; Sound.fx('bad'); const [x, y] = [W / 2, tall() ? 60 : 44]; Kit.float(x, y, why, '#ffb0c0'); return S.hearts <= 0;
  },
  goodbye(mood) { S.mood = mood; S.ph = 'leave'; S.t = 0; S.item = null; },
  serve() {
    if (!S.stack.length) return Kit.float(this.mid(), this.base() - 40, 'Cook first!');
    if (this.matches()) { S.ph = 'deco'; S.happy = 1.5; Sound.fx('good'); this.cheer(); S.sel = S.slots.findIndex(s => s.k === 't'); S.brush = S.sel; return; }
    if (this.loseHeart('Wrong order!')) S.closing = true; this.goodbye('');
  },
  pay() {
    const fancy = f => (f === 'rainbow' ? 2 : ['pink', 'green'].includes(f) ? 1 : 0); let n = S.order.reduce((a, f) => a + 2 + fancy(f), 0) + S.want.length + S.gold * 5 + (S.wait > S.most * .5 ? 2 : 0) + (S.deco.length ? 1 : 0) + Math.floor(S.perfect / 2);
    const [gx, gy] = this.at().guest; if (!(D().met || []).includes(S.guest.id)) D().met = [...(D().met || []), S.guest.id]; coins(n); S.earned += n; S.served++; Kit.score += n; Sound.fx('buy'); Kit.float(gx, gy - 46, '+' + n + ' coins'); Kit.burst(gx, gy, 22, ['#ffd84f', '#fff6c8', '#ff9ec0'], { up: 40 }); this.goodbye('happy');
  },
  cheer() { const c = find(CHEFS, S.wear.chef).cheer; Sound.fx(c); S.happy = Math.max(S.happy, .9); },
  dayDone() {
    const d = day(); D().day = d + 1; D().best.cafe = Math.max(D().best.cafe || 0, d + 1); Kit.put(); Sound.fx('win'); Kit.state = 'popup'; dayPage(d, S.served, S.earned);
  },

  /* ───────── Buttons and taps ───────── */
  tap(x, y) {
    if (!S.cafe && S.ph !== 'deco') return this.dropIt();
    const i = S.slots.findIndex(s => x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h);
    if (i >= 0 && ['pick', 'pour', 'cook', 'drop', 'deco'].includes(S.ph)) { const s = S.slots[i]; if (S.ph === 'pick' || S.ph === 'deco' || s.k === 'bin') { S.sel = i; return this.use(s, true); } }
    if (S.ph === 'deco') return this.place(x, y);
    this.go();
  },
  act(finger) { if (finger) return; if (!S.cafe && S.ph !== 'deco') this.dropIt(); else if (S.ph === 'pick' || S.ph === 'deco') this.use(S.slots[S.sel], false); else this.go(); },
  key(k) {
    if (k === 'Backspace' || k === 'Delete') return this.use({ k: 'bin' });
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[k]; if (d && (S.ph === 'pick' || S.ph === 'deco')) { S.sel = (S.sel + d + S.slots.length) % S.slots.length; if (S.ph === 'deco' && S.slots[S.sel].k === 't') S.brush = S.sel; Sound.fx('click'); }
  },
  go() { if (S.ph === 'cook') this.flip(); else if (S.ph === 'drop') this.dropIt(); },
  dropIt() { if (S.item && S.drop == null) S.drop = 0; },
  use(s, finger) {
    if (S.ph === 'deco') {
      if (s.k === 'bell') { if (S.cafe) this.pay(); else this.finish(); } else if (s.k === 'bin') { if (S.deco.pop()) Sound.fx('click'); }
      else if (s.k === 't') { S.brush = S.slots.indexOf(s); if (finger) Sound.fx('click'); else { const n = S.stack.length, i = Math.max(0, n - 1 - rand(Math.min(n, 8))), p = S.stack[i]; this.place(p.x + 8 + Math.random() * Math.max(1, p.w - 16), this.y(i) + 8); } }
      return;
    }
    if (s.k === 'bin') return this.trash();
    if (!S.cafe || S.ph !== 'pick') return;
    if (s.k === 'bell') return this.serve();
    const oops = t => { Sound.fx('click'); Kit.float(this.mid(), this.base() - S.stack.length * CH - 24, t); };
    if (s.k === 'f') {
      if (S.tops.length) return oops('Toppings go last!'); if (S.stack.length >= 6) return oops('That\'s tall enough!');
      const gold = Math.random() < .09 && !S.first; S.batter = { f: s.id, size: 0, done: 0, gold }; S.ph = 'pour'; S.ready = false; Sound.fx(gold ? 'gem' : 'click'); if (gold) Kit.float(this.at().pan[0] + 20, this.at().pan[1] - 50, 'Golden!');
    } else { if (!S.stack.length) return oops('Pancakes go first!'); if (S.tops.length >= 3) return oops('That\'s plenty!'); Sound.fx('click'); this.slide({ top: s.id, w: 20 }); }
  },
  trash() {
    if (!S.cafe || !['pick', 'pour', 'cook', 'drop'].includes(S.ph)) return;
    if (S.ph === 'pick') { if (!S.tops.pop()) { const p = S.stack.pop(); if (!p) return; if (p.gold) S.gold--; } } S.ph = 'pick'; S.item = null; S.drop = null; Sound.fx('plop');
  },
  place(x, y) {                                  // put a decoration on the finished tower
    const s = S.slots[S.brush], n = S.stack.length, hit = S.stack.some((p, i) => x > p.x - 4 && x < p.x + p.w + 4 && y > this.y(i) - (i === n - 1 ? 16 : 0) && y <= this.y(i) + CH);
    if (!hit || !s) return; if (S.deco.length >= 12) return Kit.float(x, y - 14, 'So fancy!'); S.deco.push({ id: s.id, x, y: y - S.cam }); Sound.fx('pick'); Kit.burst(x, y, 6, ['#ffe98a', '#ffb0d4', '#fff'], { v: 40 });
  },

  /* ───────── Cooking ───────── */
  flip() {
    const b = S.batter; if (b.done < .5) return Kit.float(this.at().pan[0] + 10, this.at().pan[1] - 48, 'Not yet!');
    S.ph = 'flip'; S.t = 0; Sound.fx('flip'); const best = b.done > .58 && b.done < .74; if (best) { S.perfect++; S.happy = .8; Kit.float(this.at().pan[0] + 16, this.at().pan[1] - 58, 'Golden brown!'); }
  },
  slide(item) { const n = S.stack.length, d = n % 2 ? 1 : -1; S.item = { ...item, d, c: this.mid() - d * (S.cafe ? this.at().reach : W * .5) }; S.drop = null; S.ph = 'drop'; },
  nextSky() {
    const n = S.stack.length, f = n % 5 === 4 ? S.flavors[(n / 5 | 0) % S.flavors.length].id : 'plain';
    if (S.turn++ % 8 === 0) this.slide({ top: pick(S.toppings).id, w: 20 }); else this.slide({ f, w: S.w, gold: n > 4 && Math.random() < .07 });
  },
  land() {
    const it = S.item, t = this.top(), i = S.stack.length, Y = this.y(i), x = it.c - it.w / 2, off = it.c - (t.x + t.w / 2); S.drop = null;
    const fall = (x, w) => S.bits.push({ x, y: Y, w, f: it.f, top: it.top, gold: it.gold, vy: -20, vx: Math.sign(off || 1) * 45, r: 0 });
    if (it.top) {                                // a topping only needs to land somewhere on top. Missing one is free.
      if (it.c < t.x || it.c > t.x + t.w) { fall(x, it.w); Sound.fx('plop'); Kit.float(it.c, Y - 10, 'Oops!'); return S.cafe ? this.slide({ top: it.top, w: 20 }) : this.nextSky(); }
      S.tops.push({ id: it.top, x: it.c, i: i - 1 }); Sound.fx('pick'); Kit.burst(it.c, Y + 10, 8, ['#ffe98a', '#fff'], { v: 50 }); if (S.cafe) { S.ph = 'pick'; S.item = null; } else { Kit.score += 2; Kit.float(it.c, Y - 8, 'Yum! +2'); this.nextSky(); } return;
    }
    let l = Math.max(x, t.x), r = Math.min(x + it.w, t.x + t.w);
    if (r - l < 3) {                             // missed the tower completely
      fall(x, it.w); const out = this.loseHeart('Missed!'); if (S.cafe) { S.item = null; if (out) { S.closing = true; this.goodbye(''); } else S.ph = 'pick'; } else { S.combo = 0; if (out) this.towerDone(); else this.slide({ ...it, gold: false }); } return;
    }
    const perfect = Math.abs(off) < 4.5;
    if (perfect) {
      l = t.x + t.w / 2 - it.w / 2; r = l + it.w; S.combo++; S.perfect++; Sound.fx('perfect', S.combo - 1); Kit.float(l + it.w / 2, Y - 10, 'Perfect!'); for (const e of [l, r]) Kit.burst(e, Y + 8, 10, ['#ffe98a', '#fff'], { v: 80 }); S.happy = 1; if (S.combo % 5 === 0) this.cheer();
      if (!S.cafe) { Kit.score += 3; if (S.combo % 3 === 0) { const g = Math.min(14, S.big - (r - l)); if (g > 0) { l -= g / 2; r += g / 2; Kit.float(W / 2, Y - 26, 'Bigger!', '#ffb0d4'); Sound.fx('good'); } } }
    } else { S.combo = 0; Sound.fx('plop'); if (!S.cafe) Kit.score++; if (l - x > 1) fall(x, l - x); if (x + it.w - r > 1) fall(r, x + it.w - r); }
    S.stack.push({ x: l, w: r - l, f: it.f, gold: it.gold }); S.hit = 1;
    if (it.gold) { Sound.fx('gem', 3); Kit.burst(it.c, Y, 24, ['#ffd23c', '#fff4a0', '#fff'], { v: 90 }); if (S.cafe) { S.gold++; Kit.float(it.c, Y - 24, 'Golden bonus!'); } else { Kit.score += 5; coins(3); Kit.float(it.c, Y - 24, '+3 coins!'); } }
    if (S.cafe) { S.item = null; S.ph = 'pick'; return; }
    S.w = r - l; this.nextSky(); const w = Math.min(5, Math.floor(S.stack.length / 12)); if (w > S.world) { S.world = w; Kit.float(W / 2, 60, PLACES[w], '#fff'); Sound.fx('win'); }
  },
  towerDone() { S.item = null; if (S.stack.length < 4) return this.finish(); S.ph = 'deco'; S.brush = S.sel = S.slots.findIndex(s => s.k === 't'); },
  finish() { const n = Math.floor(Kit.score / 10); S.coins = n; S.found = KITCHENS.find(k => k.goal && k.goal.sky && (D().best.sky || 0) < k.goal.sky && Kit.score >= k.goal.sky); D().high = Math.max(D().high || 0, S.world); Kit.put(); if (n) coins(n); S.ph = 'end'; Kit.over(S.stack.length > 30 ? 'What a tower!' : 'Yummy tower!'); },
  result: () => S.cafe ? day() : Kit.score,
  overNote: () => S.cafe ? 'You keep all your coins! Try day ' + day() + ' again with 3 new hearts.' : 'You stacked ' + (S.stack.length - 1) + ' pancakes and earned ' + (S.coins || 0) + ' coins for your score.' + (S.found ? ' New kitchen: ' + S.found.name + '! Find it in the shop.' : ''),

  step(dt) {
    const A = this.at(); S.t = (S.t || 0) + dt; S.happy = Math.max(0, S.happy - dt);
    if (S.cafe && ['pick', 'pour', 'cook', 'flip', 'drop'].includes(S.ph)) { S.wait -= dt; if (S.wait <= 0) { if (this.loseHeart('Too slow!')) S.closing = true; this.goodbye(''); } }
    if (S.ph === 'enter' && S.t > .9) { S.ph = 'pick'; Sound.fx('door'); }
    else if (S.ph === 'leave' && S.t > 1.3) { S.left--; if (S.closing) { S.ph = 'end'; D().best.cafe = Math.max(D().best.cafe || 0, day()); Kit.over('The café is closed!'); } else if (S.left <= 0) this.dayDone(); else this.nextGuest(); return this.after(dt); }
    else if (S.ph === 'pour') {
      const b = S.batter, h = holding(); if (!h) S.ready = true;   // let go of the bowl first, then hold to pour
      if (h && S.ready) { b.size = Math.min(1.12, b.size + dt * .75); if (Math.floor(T * 9) !== Math.floor((T - dt) * 9)) Sound.fx('step'); }
      if (b.size >= 1.12 || !h && b.size > .5) { const good = b.size > .82 && b.size <= 1.03; if (good) S.perfect++; Kit.float(A.pan[0] + 16, A.pan[1] - 48, good ? 'Great pour!' : b.size > 1 ? 'Splat! Big one' : 'A little one!'); S.ph = 'cook'; Sound.fx('water'); }
    } else if (S.ph === 'cook') {
      const b = S.batter; b.done += dt * Math.min(.3, .17 + day() * .01); if (b.done >= 1) { Kit.float(A.pan[0] + 16, A.pan[1] - 48, 'Burnt! Try again', '#ffb0c0'); Kit.burst(A.pan[0], A.pan[1], 26, ['#4a4050', '#7a7080', '#2a2030'], { g: -90, v: 40, life: 1.1 }); Sound.fx('bad'); S.ph = 'pick'; }
    } else if (S.ph === 'flip' && S.t > .75) { const b = S.batter; this.slide({ f: b.f, gold: b.gold, w: Math.round(FULL * clamp(b.size, .5, 1)) }); }
    else if (S.ph === 'drop' && S.item) {
      const it = S.item; if (S.drop != null) { S.drop += dt * 150; if (S.drop >= 12) this.land(); }
      else { const v = S.cafe ? Math.min(190, 88 + day() * 6) : Math.min(300, 118 + S.stack.length * 3.6) * (tall() ? .72 : 1), R = S.cafe ? A.reach : W * .5 + it.w * .1; it.c += it.d * v * dt; const m = this.mid(); if (it.c < m - R) { it.c = m - R; it.d = 1; } if (it.c > m + R) { it.c = m + R; it.d = -1; } }
    }
    this.after(dt);
  },
  after(dt) {
    S.hit = Math.max(0, S.hit - dt * 5); const want = S.cafe ? 0 : Math.max(0, S.stack.length * CH - this.base() * .5); S.cam = lerp(S.cam, want, 1 - Math.exp(-dt * 6));
    for (const b of S.bits) { b.vy += 420 * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.r += b.vx * dt * .03; } S.bits = S.bits.filter(b => b.y < H + 60);
  },

  /* ───────── Painting the screen ───────── */
  draw() { if (S.cafe) this.drawCafe(); else this.drawSky(); },
  tower() {
    const n = S.stack.length; S.stack.forEach((p, i) => { const y = this.y(i); if (y > H || y < -CH) return; const q = i === n - 1 ? Math.sin(S.hit * Math.PI) * 3 : 0; cake(p.x - q, y + q * .6, p.w + q * 2, p.f, p.gold); });
    for (const t of S.tops) topping(t.id, t.x, this.y(t.i) + (S.cafe || t.i === n - 1 ? 2 : 17)); for (const o of S.deco) topping(o.id, o.x, o.y + S.cam + 9);
    for (const b of S.bits) { G.save(); G.translate(b.x + b.w / 2, b.y + CH / 2); G.rotate(b.r); if (b.top) topping(b.top, 0, 8); else cake(-b.w / 2, -CH / 2, b.w, b.f, b.gold); G.restore(); }
    const it = S.item; if (it && Kit.state !== 'over') { const y = this.y(n) - 12 + (S.drop || 0), c = Kit.state === 'title' ? W / 2 + Math.sin(T) * 60 : it.c; if (it.gold) glow(c, y + 7, 50, '#ffd23c', .4 + Math.sin(T * 6) * .15); if (it.top) topping(it.top, c, y + CH + 1); else cake(c - it.w / 2, y, it.w, it.f, it.gold); }
  },
  sign() {                                       // a wooden sign with the café's name
    const [x, y] = tall() ? [198, 207] : [404, 184], s = cafeName(); G.font = "8px 'Press Start 2P', monospace"; const w = Math.min(128, Math.ceil(G.measureText(s).width) + 16);
    box(x - w / 2 - 1, y - 10, w + 2, 20, '#4a2a24'); box(x - w / 2, y - 9, w, 18, '#c98a56'); box(x - w / 2, y - 9, w, 2, '#ecb884'); box(x - w / 2, y + 7, w, 2, '#9a6038');
    label(s, x, y + 1, '#fff6d8');
  },
  hearts() { for (let i = 0; i < 3; i++) { G.globalAlpha = i < S.hearts ? 1 : .25; G.drawImage(icon('heart'), 5 + i * 21, tall() ? 24 : 5); } G.globalAlpha = 1; },
  hint(s) { if (s && Kit.state === 'play') label(s, tall() ? W / 2 : 230, 13, '#fff6d8'); },
  tray() {
    const y = S.slots[0].y - 4, need = S.cafe && S.first > S.served && S.ph === 'pick' ? this.need() : ''; box(0, y, W, H - y, '#3a2434'); box(0, y, W, 2, '#a0604f');
    S.slots.forEach((s, i) => {
      const deco = S.ph === 'deco', on = i === S.sel && (S.ph === 'pick' || deco), off = deco ? s.k === 'f' : S.ph === 'pick' ? s.k === 'f' ? S.tops.length > 0 : s.k === 't' && !S.stack.length : s.k !== 'bin';
      const bell = s.k === 'bell' && (deco || S.ph === 'pick' && S.stack.length && this.need() === 'bell'); box(s.x + 1, s.y, s.w - 2, s.h - 2, on ? '#ffd27a' : bell ? '#8fd890' : '#7a4858'); box(s.x + 3, s.y + 2, s.w - 6, s.h - 6, bell ? '#3f7a50' : '#54303f');
      G.globalAlpha = off ? .35 : 1; spr(s.k === 'f' ? bowlArt(s.id) : icon(s.k === 't' ? s.id : s.k), s.x + s.w / 2, s.y + s.h / 2 - 1); G.globalAlpha = 1;
      if (need === s.id || need === s.k) { const b = Math.sin(T * 7) * 3; G.fillStyle = '#1a1030'; G.beginPath(); G.moveTo(s.x + s.w / 2 - 9, s.y - 14 + b); G.lineTo(s.x + s.w / 2 + 9, s.y - 14 + b); G.lineTo(s.x + s.w / 2, s.y + 1 + b); G.fill(); G.fillStyle = '#ffe66d'; G.beginPath(); G.moveTo(s.x + s.w / 2 - 6, s.y - 12 + b); G.lineTo(s.x + s.w / 2 + 6, s.y - 12 + b); G.lineTo(s.x + s.w / 2, s.y - 2 + b); G.fill(); }
    });
  },
  ticket() {                                     // the order: read it from the bottom up, just like the tower
    const [cx, bottom] = this.at().ticket, n = S.order.length, top = S.want.length ? 24 : 0, R = Math.min(11, Math.floor((bottom - 24 - top) / n)), h = n * R + top + 14, w = 84, x = cx - w / 2, y = bottom - h - 6; box(x - 1, y - 1, w + 2, h + 2, '#4a3040'); box(x, y, w, h, '#fffaf0'); box(cx - 3, y + h + 1, 6, 4, '#fffaf0');
    S.order.forEach((f, i) => { const Y = y + h - 9 - R - i * R, ok = S.stack[i] && S.stack[i].f === f; G.save(); G.beginPath(); G.rect(x, Y, w, R); G.clip(); cake(x + 18, Y, 48, f); G.restore(); if (S.stack[i]) mark(ok ? 'yes' : 'no', x + 72, Y + (R - 6 >> 1), ok ? '#2f9c4a' : '#d8405a'); else if (i === S.stack.length) mark('next', x + 6 + Math.round(Math.sin(T * 6)), Y + (R - 5 >> 1), '#e0702c'); });
    S.want.forEach((t, i) => { const X = cx + (i - (S.want.length - 1) / 2) * 25; G.globalAlpha = 1; G.drawImage(icon(t), Math.round(X - 11), y + 2); if (S.tops.some(o => o.id === t)) mark('yes', X + 4, y + 16, '#2f9c4a'); });
    const v = clamp(S.wait / S.most, 0, 1); box(x, y + h - 6, w, 6, '#4a3040'); box(x + 1, y + h - 5, (w - 2) * v, 4, v > .5 ? '#6fcf7c' : v > .22 ? '#ffc84a' : '#ff6f7f');
  },
  pan() {
    const [x, y] = this.at().pan, b = S.batter; spr(art('pan', 150, 52, p => { p.rect(98, 26, 50, 7, '#3a2838').rect(98, 26, 50, 2, '#7a5a5a'); p.flat(58, 28, 54, 20, '#1e1826').flat(58, 26, 54, 20, '#5a5468').flat(58, 26, 50, 17.5, '#322c40').flat(50, 22, 34, 9, '#3c364c'); }), x + 17, y + 2);
    if (!['pour', 'cook', 'flip'].includes(S.ph)) return; const f = find(FLAVORS, b.f), c = b.gold ? ['#ffd23c', '#fff4a0', '#d08a18'] : f.c, E = (dx, dy, rx, ry, col) => new Px(G).flat(x + dx, y + dy, rx, ry, col), k = b.size * 40;
    if (b.gold) glow(x, y, 60, '#ffd23c', .35);
    if (S.ph === 'flip') { const u = clamp(S.t / .7, 0, 1), up = Math.sin(u * Math.PI) * 58, s = Math.max(.12, Math.abs(Math.cos(u * TAU * .75 + .001))); E(0, -up, k, k * .36 * s + 2, '#4c2a24'); E(0, -up, k - 1, k * .36 * s + 1, u > .4 ? c[0] : c[1]); return; }
    if (k > 1) {
      const raw = mix(c[1], '#fffbe6', .55), done = clamp(b.done, 0, 1), col = mix(raw, done < .75 ? c[0] : '#2a1a20', done < .75 ? Math.round(done / .75 * 12) / 12 : Math.round((done - .75) * 4 * 8) / 8); E(0, 1, k + 1, k * .37 + 1, c[2]); E(0, 0, k, k * .37, col);
      if (S.ph === 'cook') for (let i = 0; i < 12 * done; i++) { const a = i * 2.4, q = Math.sqrt((i + 1) / 13) * k * .85; if (Math.sin(T * 5 + i * 2) > -.4) E(Math.cos(a) * q, Math.sin(a) * q * .36, 2, 1.4, mix(col, '#4a2a20', .4)); }
    }
    if (S.ph === 'pour') { for (let i = 0; i < 40; i++) if (i % 2) { const a = i / 40 * TAU; box(x + Math.cos(a) * 38, y + Math.sin(a) * 14, 2, 1, b.size > .82 ? '#8fff9a' : '#ffe66d'); } if (holding() && S.ready) { box(x - 2, y - 40, 5, 38, c[2]); box(x - 1, y - 40, 3, 38, c[1]); } spr(bowlArt(b.f), x + 8, y - 50, { rot: holding() && S.ready ? -.9 : -.2 }); }
    else { const X = x - 46, Y = y - 34; box(X - 1, Y - 1, 94, 10, '#2a1a28'); box(X, Y, 92, 8, '#f4e4c8'); box(X + 46, Y, 25, 8, '#ffc23c'); box(X + 53, Y, 15, 8, '#7fe08a'); box(X + 71, Y, 21, 8, '#c8503c'); box(X + b.done * 92 - 2, Y - 4, 4, 16, '#2a1a28'); box(X + b.done * 92 - 1, Y - 3, 2, 14, '#ffffff'); }
  },
  drawCafe() {
    const A = this.at(), K = find(KITCHENS, S.wear.kitchen), bob = Math.sin(T * 3) * 1;
    G.drawImage(art('wall' + K.id, W, A.counter + 4, (p, r) => paintWall(p, r, K, W, A.counter + 4)), 0, 0);
    const go = S.ph === 'enter' ? 1 - clamp(S.t / .8, 0, 1) : S.ph === 'leave' ? clamp((S.t - .5) / .8, 0, 1) : 0, hop = S.mood === 'happy' && S.ph === 'leave' || S.ph === 'deco' ? Math.abs(Math.sin(T * 9)) * 4 : 0, walk = go > 0 ? Math.floor(T * 8) % 4 : 0;
    spr(drawChar(S.guest, go > 0 ? S.ph === 'enter' ? 'left' : 'right' : 'front', walk, S.mood === 'happy' || S.ph === 'deco' ? 'happy' : T % 4 < .15 ? 'blink' : ''), A.guest[0] + go * 110, A.guest[1] - hop);
    spr(chefArt(S.wear, S.happy > 0 ? 'happy' : (T + 2) % 5 < .15 ? 'blink' : ''), A.chef[0], A.chef[1] + bob - (S.happy > 0 ? Math.abs(Math.sin(T * 10)) * 5 : 0));
    G.drawImage(art('counter' + K.id, W, H - A.counter, (p, r) => { paintTable(p, r, K, W, H - A.counter); cloth(p, K, A.plate - 70, A.base - A.counter - 10, 140, 20); }), 0, A.counter);
    this.sign(); this.pan(); spr(plateArt(S.wear.plate), A.plate, A.base + 3); if (Kit.state === 'title') return;
    if (!['enter', 'leave', 'end', 'deco'].includes(S.ph)) this.ticket(); if (S.ph === 'leave' && !S.mood) label('...', A.guest[0] + go * 110, A.guest[1] - 42);
    this.tower(); this.tray(); this.hearts();
    const n = S.slots[S.sel]; this.hint({ enter: 'A guest is coming!', pick: S.first > S.served ? this.need() === 'bell' ? 'Tap the bell!' : S.stack.length < S.order.length ? 'Tap a bowl' : 'Tap a topping' : n ? n.name : '', pour: 'Hold to fill the ring', cook: S.batter && S.batter.done >= .5 ? 'Flip it now!' : 'Wait for golden...', drop: 'Tap to drop!', deco: 'Decorate, then tap the bell' }[S.ph]);
  },
  drawSky() {
    const v = clamp(S.cam / (12 * CH), 0, 5), a = Math.floor(v), b = Math.min(5, a + 1), K = find(KITCHENS, S.wear.kitchen), bg = i => art('sky' + i, W, H, (p, r) => { sky(p, SKIES[i]); if (i > 3) stars(p, r, i === 5 ? 240 : 90, H); if (i === 3) p.ball(W * .75, H * .7, 28, 28, '#ffe0a0', .8); if (i === 4) bigMoon(p, W * .8, 60, 24); if (i === 5) { p.ball(W * .18, 70, 18, 18, '#e07a9c', .1); p.poly([[W * .18 - 32, 78], [W * .18 + 32, 60], [W * .18 + 32, 63], [W * .18 - 32, 82]], '#ffd0a0'); p.ball(W * .86, H * .6, 11, 11, '#6fc8c0'); } });
    G.drawImage(bg(a), 0, 0); G.globalAlpha = v - a; G.drawImage(bg(b), 0, 0); G.globalAlpha = 1;
    for (let i = 0; i < 9; i++) { const y = -40 - i * 95 + S.cam * .7 + 120, x = (i * 131 + T * (6 + i % 3 * 4)) % (W + 100) - 50; if (y > -30 && y < H + 30) spr(art('cloud' + i % 3, 80, 34, p => { for (const [q, z, s] of [[20, 20, 12], [38, 14, 16], [58, 20, 13]]) p.ball(q, z, s, s * .75, i % 3 === 2 ? '#ffe0ec' : '#ffffff', .8); }), x, y, { a: v > 3.6 ? .25 : .85 }); }
    if (S.cam < H) {
      const y = this.base() + S.cam; G.drawImage(art('kitchen' + K.id, W, 128, (p, r) => { paintWall(p, r, K, W, 128); p.rect(0, 0, W, 5, K.trim); }), 0, y - 123); spr(chefArt(S.wear, S.happy > 0 ? 'happy' : ''), tall() ? 30 : 60, y - 22 - (S.happy > 0 ? Math.abs(Math.sin(T * 10)) * 5 : 0));
      G.drawImage(art('table' + K.id, W, 200, (p, r) => { paintTable(p, r, K, W, 200); cloth(p, K, 0, 14, W, 20); }), 0, y + 5); spr(plateArt(S.wear.plate), W / 2, y + 3, { sx: S.big / 104 });
    }
    this.tower(); if (Kit.state === 'title') return; this.hearts(); if (S.ph === 'deco') { this.tray(); this.hint('Decorate, then tap the bell'); }
    else if (!D().best.sky && S.ph === 'drop' && S.stack.length < 5) this.hint(S.stack.length < 3 ? 'Tap to drop!' : 'Line it up, then tap!');   // only until your first score
  },
};

/* ───────── The shop and the end-of-day page ───────── */
const thumb = (w, h, paint) => { const p = new Px(w, h); paint(p); return p.c; };
const TABS = {
  chefs: ['Chefs', [['chef', CHEFS, o => chefArt({ ...wear(), chef: o.id })]]],
  outfits: ['Outfits', [['cap', CAPS, o => chefArt({ ...wear(), cap: o.id })], ['apron', APRONS, o => chefArt({ ...wear(), apron: o.id })]]],
  food: ['Pancakes and toppings', [['', FLAVORS, o => thumb(44, 34, p => { for (let i = 0; i < 2; i++) cake(2, 18 - i * CH, 40, o.id, false, p.g); })], ['', TOPPINGS, o => icon(o.id)]]],
  rooms: ['Kitchens and plates', [['kitchen', KITCHENS, o => thumb(100, 84, p => paintWall(p, seeded(5), o, 100, 84))], ['plate', PLATES, o => plateArt(o.id)]]],
};
function shop(tab, back) {
  back = back || (Kit.state === 'over' || Kit.state === 'title' ? () => Kit.toTitle() : null); Kit.state = 'popup';
  const m = $('menu'), money = D().coins || 0, again = () => { const y = m.scrollTop; shop(tab, back); m.scrollTop = y; };
  const row = ([slot, list, paint]) => list.map(o => {
    const own = has(list, o), on = own && slot && wear()[slot] === o.id, b = el('button', { disabled: on || own && !slot || !own && (!!o.goal || money < o.cost) }, on ? 'Using' : own ? slot ? 'Use' : 'Yours' : o.goal ? 'Locked' : o.cost + ' coins');
    b.setAttribute('aria-label', o.name + ', ' + b.textContent); b.onclick = () => { if (!own) { D().own = [...(D().own || []), o.id]; D().coins = money - o.cost; Sound.fx('buy'); } else Sound.fx('click'); if (slot) D().wear = { ...wear(), [slot]: o.id }; Kit.put(); again(); };
    const c = paint(o); return el('div', { className: 'item' }, pic(c, Math.min(84, c.width * 1.5)), el('div', {}, el('b', {}, o.name), !own && o.goal ? goalText(o.goal) : !own && money < o.cost ? 'Need ' + (o.cost - money) + ' more' : ''), b);
  });
  Kit.menu(el('h1', {}, 'Pancake Shop'), el('p', {}, 'You have ' + money + ' coins'), el('div', { className: 'row' }, ...Object.entries(TABS).map(([k, t]) => { const b = el('button', { className: k === tab ? 'main' : '', onclick: () => { Sound.fx('click'); shop(k, back); } }, t[0]); b.setAttribute('aria-pressed', k === tab); return b; })),
    el('div', { className: 'list' }, ...TABS[tab][1].flatMap(row)), el('button', { onclick: () => { Sound.fx('click'); back(); } }, 'Done'));
}
/* ───────── My café: name it, and see what you have and don't have yet ───────── */
function myCafe() {
  Kit.state = 'popup'; const met = D().met || [], high = D().high ?? (D().best.sky ? 0 : -1);
  const skyPic = i => thumb(60, 40, p => { sky(p, SKIES[i], 0, 40, 60); if (i > 3) stars(p, seeded(4), 14, 40, 60); });
  const items = tab => TABS[tab][1].flatMap(([, list, paint]) => list.filter(o => o.id !== 'none').map(o => ({ name: o.name, art: paint(o), got: has(list, o), how: o.goal ? goalText(o.goal) : o.cost + ' coins in the shop' })));
  const parts = [...Object.keys(TABS).map(k => [TABS[k][0], items(k)]),
    ['Happy guests', GUESTS.map(o => ({ name: o.name, art: drawChar(o), got: met.includes(o.id), how: 'Serve one in the café' }))],
    ['Sky High places', PLACES.map((name, i) => ({ name, art: skyPic(i), got: i <= high, how: i ? 'Stack ' + (i * 12 - 1) + ' pancakes' : 'Play Sky High' }))]];
  const all = parts.flatMap(p => p[1]), count = l => l.filter(o => o.got).length + ' of ' + l.length;
  const input = el('input', { type: 'text', id: 'cafeName', maxLength: NAME_MAX, value: D().name || '', placeholder: 'Syrup Hill', autocomplete: 'off', spellcheck: false });
  input.oninput = () => { D().name = input.value.slice(0, NAME_MAX); Kit.put(); }; input.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') input.blur(); };   // typing never reaches the game
  const done = () => el('button', { onclick: () => { Sound.fx('click'); Kit.toTitle(); } }, 'Done');
  Kit.menu(el('h1', {}, 'My Café'), el('label', { htmlFor: 'cafeName' }, 'Name your café, if you want to'), input, el('p', { className: 'note' }, 'Use a made-up name, not your real one.'),
    el('p', { className: 'big' }, count(all) + ' found'), done(),
    ...parts.flatMap(([title, list]) => [el('h2', {}, title + ': ' + count(list)), el('div', { className: 'book' }, ...list.map(o => el('div', { className: o.got ? 'got' : 'not' }, pic(o.art, Math.min(66, o.art.width * 1.5)), el('b', {}, o.name), el('span', {}, o.got ? 'Got it!' : o.how))))]), done());
}
function dayPage(d, served, earned) {
  const found = KITCHENS.find(k => k.goal && k.goal.day === d + 1);
  const next = el('button', { className: 'main', onclick: () => Kit.play('cafe') }, 'Start day ' + (d + 1));
  Kit.menu(pic(chefArt(wear(), 'happy'), 84), el('h1', {}, 'Day ' + d + ' is done!'), el('p', { className: 'big' }, '+' + earned + ' coins'), el('p', {}, 'You served ' + served + (served === 1 ? ' happy guest' : ' happy guests') + '. You have ' + (D().coins || 0) + ' coins to spend.'), found ? el('p', {}, 'New kitchen: ' + found.name + '! Find it in the shop.') : null,
    el('div', { className: 'row' }, next, el('button', { onclick: () => shop('food', () => dayPage(d, served, earned)) }, 'Visit the shop'), el('button', { onclick: () => Kit.toTitle() }, 'Back to title')));
}
Kit.run(game);
