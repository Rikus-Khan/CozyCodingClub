'use strict';
/* Firefly Jar: scoop up glowing fireflies on a summer night. */

/* ───────── What is saved ───────── */
// Fills in anything missing from an older save, and tidies up anything broken. It never takes anything away.
const whole = v => typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0, thing = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
function D() {
  const d = Kit.data; if (d === D.ok) return d;
  d.best = thing(d.best); for (const k in d.best) if (typeof d.best[k] !== 'number' || !isFinite(d.best[k])) delete d.best[k];
  d.bugs = thing(d.bugs); for (const k in d.bugs) if (!whole(d.bugs[k])) delete d.bugs[k];
  const total = Object.values(d.bugs).reduce((a, b) => a + whole(b), 0);
  if (d.coins === undefined) d.coins = Math.min(80, Math.floor(total / 2));     // a thank-you for fireflies caught before there were coins
  if (d.plays === undefined) d.plays = total > 20 ? 3 : 0;                      // players who already know the game skip the hints
  d.coins = whole(d.coins); d.plays = whole(d.plays); d.wishes = whole(d.wishes);
  d.tools = thing(d.tools); for (const k in TOOLS) d.tools[k] = Math.min(TOOLS[k].cost.length, whole(d.tools[k]));
  d.jars = thing(d.jars); d.jars.classic = 1; if (!has(JARS, d.jar) || !has(d.jars, d.jar)) d.jar = 'classic'; if (!has(RIBBONS, d.ribbon)) d.ribbon = 'pink';
  d.name = typeof d.name === 'string' ? d.name.slice(0, 14) : '';
  d.placeBest = thing(d.placeBest); for (const k in d.placeBest) d.placeBest[k] = whole(d.placeBest[k]); if (d.placeBest.pond === undefined && d.best.night) d.placeBest.pond = d.best.night;
  D.ok = d; if (!PLACES.some(q => q.id === d.place && open(q))) d.place = 'pond';
  return d;
}
const caught = () => Object.values(D().bugs).reduce((a, b) => a + b, 0), open = q => caught() >= q.need, placeNow = () => PLACES.find(q => q.id === D().place), jarName = () => D().name.trim() || 'Moonbeam Jar';
const TOOLS = {
  lid: { n: 'Wide lid', icon: 'lid', cost: [20, 50], d: ['Catch fireflies from a little further away.', 'Catch them from even further away.'] },
  honey: { n: 'Honey drop', icon: 'honey', cost: [25, 60], d: ['Your combo waits longer for the next catch.', 'Your combo waits even longer.'] },
  sprig: { n: 'Lavender sprig', icon: 'lavender', cost: [30, 60], d: ['A moth only takes 2 seconds.', 'A moth only takes 1 second.'] },
  flower: { n: 'Moonflower', icon: 'flower', cost: [40, 80], d: ['Rare fireflies visit more often.', 'Rare fireflies love you.'] },
};
const FRIENDS = [['bunny', '#f4f0f6', '#c79bff'], ['fox', '#ee7f3e', '#4fb0d8'], ['cat', '#8f97b5', '#ffcf5e'], ['bear', '#a0694a', '#5fae5e'], ['deer', '#c98a5a', '#ff6f96'], ['wolf', '#8f97b5', '#ff6f96']].map(([animal, fur, scarf]) => ({ animal, fur, scarf, n: animal }));
const MUSIC = { step: .36, busy: .38, chords: [[48, 55, 64, 67], [45, 52, 60, 64], [41, 53, 60, 65], [43, 55, 59, 62]], scale: [67, 69, 72, 74, 76, 79, 81, 84] };

const game = {
  id: 'firefly-jar', title: 'Firefly Jar', about: 'Catch glowing fireflies on a warm summer night, and find new places where rare ones live.',
  how: 'Move the jar with your mouse, finger or arrow keys. Catch bugs quickly for combo points, and stay away from the red moths!',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Catch as many glowing fireflies as you can.'],
    ['Controls', 'Move the jar with your mouse, finger or arrow keys. Touch a firefly to catch it.'],
    ['Combos', 'Catch fireflies quickly, one after another, for more points.'],
    ['Red moths', 'In Summer night, a red moth takes away time and ends your combo.'],
    ['Good to know', 'The more you catch, the more places open. In Wishes, catch the fireflies with a heart.'],
  ],
  modes: [{ id: 'night', label: 'Summer night', note: '60 seconds' }, { id: 'calm', label: 'Calm', note: 'No timer and no moths' }, { id: 'wish', label: 'Wishes', note: 'Light lanterns for friends' }],
  colors: { deep: '#0e1a34', panel: '#182a4c', line: '#3a5a8a', accent: '#ffe66d' }, place: 'forest', music: MUSIC,
  menu: [{ label: 'Places', go: () => places() }, { label: 'My collection', go: () => collection() }, { label: 'Jar shop', go: () => shop() }],
  icon(p) { sky(p, ['#0e1a44', '#2c4a7c'], 0, 42, 42); p.rect(0, 36, 42, 6, '#24503f'); p.g.drawImage(jarArt(), -2, -2); for (const [x, y, c] of [[16, 18, '#ffe66d'], [23, 25, '#9dff7a'], [15, 29, '#ff8fd0']]) p.flat(x, y, 3.4, 3.4, mix(c, '#2c4a7c', .5)).flat(x, y, 2, 2, c); },
  init(mode) {
    const d = D(), q = placeNow(); Sound.song = q.song || MUSIC; Sound.place = q.air || 'forest';
    S = { x: W / 2, y: H * .6, time: 60, bugs: [], jar: [], combo: 0, since: 9, best: 0, calm: mode !== 'night', mode, place: q, hurt: 0, age: 0, coins: 0, news: '', fresh: 0, touched: false, hints: Kit.state === 'title' && d.plays < 3, fancyAt: Math.random() < .3 ? 10 + rand(28) : 0 };
    for (let i = 0; i < (tall() ? 12 : 15); i++) this.add(); if (!S.calm) for (let i = 0; i < 3; i++) this.add('moth');
    if (mode === 'wish') { S.friends = FRIENDS.map(f => [Math.random(), f]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(a => a[1]); S.round = -1; this.nextWish(); }
  },
  add(k = kindOf(S.place.id, D().tools.flower)) { let x, y, n = 0; do { x = 14 + rand(W - 28); y = 24 + rand(H - 70); } while (Math.hypot(x - S.x, y - S.y) < 70 && n++ < 30); S.bugs.push({ k, x, y, a: Math.random() * 6, p: Math.random() * 9, born: 0 }); },
  stats() {
    if (Kit.state === 'popup') return [['coin', D().coins + ' coins']];
    const time = S.mode === 'night' ? ['clock', Math.ceil(S.time) + ' seconds'] : S.mode === 'wish' ? ['heart', Math.min(4, S.round) + ' of 4 lit'] : ['nature', S.jar.length + ' caught'];
    return [['stardust', Kit.score + ' points'], time, ...(tall() ? [] : [['coin', String(D().coins)]]), S.combo > 1 ? ['', 'Combo x' + S.combo] : ['', '']];
  },
  tap(x, y) { this.move(x, y); }, move(x, y) { S.tx = x; S.ty = y; S.touched = true; },
  pay(n) { D().coins += n; S.coins += n; },
  result: () => S.mode === 'wish' ? null : Kit.score,

  /* ───────── Playing ───────── */
  step(dt) {
    const d = D(), t = d.tools; S.age += dt;
    for (const k in DIR) if (Kit.held[k]) { S.touched = true; S.tx = clamp((S.tx ?? S.x) + DIR[k][0] * 230 * dt, 10, W - 10); S.ty = clamp((S.ty ?? S.y) + DIR[k][1] * 230 * dt, 20, H - 20); }
    if (S.tx != null) { const k = 1 - Math.exp(-dt * 12); S.vx = (S.tx - S.x) * k; S.x += S.vx; S.y += (S.ty - S.y) * k; } S.x = clamp(S.x, 16, W - 16); S.y = clamp(S.y, 22, H - 20);
    if ((S.since += dt) > 1.6 + t.honey * .5) S.combo = 0; S.hurt -= dt; this.after(dt); if (S.mode === 'night' && (S.time -= dt) <= 0) { S.time = 0; return this.finish('The sun is coming up!'); }
    this.visitor(); if (S.mode === 'wish' && this.wishing(dt)) return;
    for (const b of [...S.bugs]) {
      if (b.born < .5 || Math.abs(b.x - S.x) > 17 + (b.k === 'moth' ? 0 : t.lid * 3) || Math.abs(b.y - S.y) > 20 + (b.k === 'moth' ? 0 : t.lid * 3)) continue;
      if (b.k === 'moth') { if (S.hurt > 0) continue; const cost = 3 - t.sprig; S.hurt = 1; S.time = Math.max(0, S.time - cost); S.combo = 0; Sound.fx('bad'); Kit.shake = 6; Kit.float(b.x, b.y - 10, '-' + cost + (cost > 1 ? ' seconds' : ' second'), '#ff8fa8'); S.bugs.splice(S.bugs.indexOf(b), 1); this.add('moth'); continue; }
      this.collect(b);
    }
  },
  collect(b) {
    const d = D(), q = BUGS[b.k], before = caught(); S.combo++; S.since = 0; S.best = Math.max(S.best, S.combo); const v = q.v * Math.min(5, 1 + Math.floor(S.combo / 4)); Kit.score += v; Sound.fx('perfect', S.combo - 1); Kit.float(b.x, b.y - 12, '+' + v, q.c); Kit.burst(b.x, b.y, 12, [q.c, '#fff'], { g: -20, v: 50, life: 1 });
    if (!d.bugs[b.k]) { Kit.float(W / 2, 62 + S.fresh % 3 * 14, 'New: ' + q.n + '! +5 coins', q.c); this.pay(5); S.fresh++; Sound.fx('gem'); }
    d.bugs[b.k] = (d.bugs[b.k] || 0) + 1; S.jar.push(b.k); S.bugs.splice(S.bugs.indexOf(b), 1);
    if (b.k === 'fancy') { this.pay(10); Kit.float(b.x, b.y - 26, 'So fancy! +10 coins', '#fff0b0'); Kit.burst(b.x, b.y, 30, FANCY_GLOW, { g: 20, v: 90, life: 1.4 }); Sound.fx('win'); } else this.add();
    if (S.jar.length % 2 === 0) this.pay(1);
    const found = PLACES.find(p => before < p.need && caught() >= p.need); if (found) { S.news = 'New place: ' + found.n + '!'; Kit.float(W / 2, 108, 'You found a new place!', '#fff'); Sound.fx('win'); }
    const w = S.want && !S.rest && S.want.find(a => a.k === b.k && a.got < a.n); if (w) { w.got++; Sound.fx('pick'); Kit.burst(W - 34, H - 58, 8, [q.c, '#fff'], { v: 40, g: -10 }); }
    Kit.put();
  },
  // Now and then a very fancy firefly strolls by
  visitor() {
    if (S.fancyAt && S.age > S.fancyAt) { S.fancyAt = S.mode === 'night' ? 0 : S.age + 70 + rand(90); const dir = pick([-1, 1]); S.bugs.push({ k: 'fancy', x: dir > 0 ? -12 : W + 12, y: H * .3, dir, base: H * (.25 + Math.random() * .25), a: 0, p: 0, born: 1 }); Sound.fx('key'); S.say = 'Ooh! Who is THAT?'; S.sayT = 4; }
    else if (!S.fancyAt && S.mode !== 'night') S.fancyAt = S.age + 60 + rand(90);
    S.bugs = S.bugs.filter(b => b.k !== 'fancy' || (b.x > -16 && b.x < W + 16));
  },
  finish(msg) { const d = D(), id = S.place.id; if (S.mode === 'night') { d.placeBest[id] = Math.max(d.placeBest[id] || 0, Kit.score); } d.plays++; Kit.over(msg, true); },
  after(dt) {
    if (S.sayT > 0) S.sayT -= dt;
    for (const b of S.bugs) {
      if (b.k === 'fancy') { b.x += b.dir * BUGS.fancy.sp * dt; b.y = b.base + Math.sin(b.x / 34) * 26; b.a = b.dir > 0 ? 0 : Math.PI; continue; }
      const sp = b.k === 'moth' ? 44 : BUGS[b.k].sp; b.born += dt; b.a += (Math.random() - .5) * 9 * dt; b.x += Math.cos(b.a) * sp * dt; b.y += Math.sin(b.a) * sp * dt + Math.sin(T * 3 + b.p) * 6 * dt; if (b.x < 10 || b.x > W - 10) { b.a = Math.PI - b.a; b.x = clamp(b.x, 10, W - 10); } if (b.y < 18 || b.y > H - 26) { b.a = -b.a; b.y = clamp(b.y, 18, H - 26); }
    }
  },
  overNote: () => jarName() + ' caught ' + S.jar.length + ' fireflies' + (S.best > 1 ? ', with a combo of ' + S.best : '') + '. You earned ' + S.coins + ' coins.' + (S.fresh ? ' New kinds: ' + S.fresh + '!' : '') + (S.news ? ' ' + S.news : ''),

  /* ───────── Wishes: a friend asks for certain fireflies to light a lantern ───────── */
  nextWish() {
    S.round++; S.rest = 0; if (S.round > 3) return;
    const easy = Object.keys(BUGS).filter(k => livesIn(k, S.place.id) && BUGS[k].odds >= 9), first = pick(easy), second = pick(easy.filter(k => k !== first));
    S.want = S.round < 2 ? [{ k: first, n: 2 + S.round, got: 0 }] : [{ k: first, n: 2, got: 0 }, { k: second, n: S.round, got: 0 }];
  },
  wishing(dt) {
    if (S.rest > 0) { if ((S.rest -= dt) <= 0) { this.nextWish(); if (S.round > 3) { this.pay(6); D().wishes++; this.finish('Every lantern is lit!'); return true; } } return false; }
    if (S.want.every(a => a.got >= a.n)) { S.rest = 2; this.pay(4); Kit.float(W - 48, H - 82, '+4 coins'); Kit.burst(W - 34, H - 50, 24, ['#ffe08a', '#ff8fb8', '#fff'], { v: 70, g: -10, life: 1.2 }); Sound.fx(S.friends[S.round].animal === 'cat' ? 'meow' : 'yip'); return false; }
    for (const a of S.want) if (a.got < a.n && !S.bugs.some(b => b.k === a.k)) this.add(a.k);       // there is always one to find
    return false;
  },
  drawWish() {
    if (S.round > 3) return; const x = W - 30, y = H - 24, f = S.friends[S.round], lit = S.rest > 0, up = lit ? Math.abs(Math.sin(S.rest * 7)) * (CALM ? 0 : 7) : 0;
    for (let i = 0; i < 3; i++) box(W - 62, y + 6 + i * 6, 62, 5, i % 2 ? '#7a5648' : '#8f6853'); box(W - 62, y + 6, 62, 1, '#c99a78'); for (const a of [W - 58, W - 24]) box(a, y + 12, 4, 14, '#5a3e3c');
    spr(mini(f), x, y - 8 - up); const lx = W - 52; if (lit) glow(lx, y - 4, 46, '#ffd98a', .8); box(lx - 5, y - 11, 10, 2, '#5a4a7c'); box(lx - 4, y - 9, 8, 12, lit ? '#ffe9a0' : '#3a3a5c'); box(lx - 5, y + 3, 10, 3, '#5a4a7c'); box(lx - 1, y - 14, 2, 3, '#5a4a7c');
    if (lit) return label('Thank you!', W - 48, y - 40, '#ffe9a0');
    const w = S.want.length * 48 + 6, X = W - w - 4, Y = y - 60; box(X, Y, w, 28, '#fff4dc'); box(X + 2, Y + 2, w - 4, 24, '#22304f'); box(x - 3, Y + 28, 6, 3, '#fff4dc'); box(x - 1, Y + 31, 3, 3, '#fff4dc');
    S.want.forEach((a, i) => { const bx = X + 14 + i * 48; spr(bugArt(a.k, 1), bx, Y + 14); label(a.got >= a.n ? 'OK' : a.got + '/' + a.n, bx + 22, Y + 15, a.got >= a.n ? '#9dff7a' : '#fff'); });
  },

  /* ───────── Friendly hints, only for the first few plays ───────── */
  hint() {
    if (S.sayT > 0) return S.say; if (!S.hints) return '';
    if (S.mode === 'wish' && S.age < 14 && S.touched) return 'Your friend wants the fireflies with a heart. Catch them!';
    if (!S.touched) return 'Slide the jar around to catch fireflies!'; if (S.jar.length < 3) return 'Touch a firefly with the jar.';
    if (S.mode === 'night' && S.age < 16) return 'Watch out for the red moths!'; if (S.age < 24) return 'Be quick for a combo!'; return '';
  },
  draw() {
    if (Kit.state === 'title') this.after(.016);
    const gy = groundY(), pl = S.place; G.drawImage(backArt(pl), 0, 0); pl.move(gy);
    for (const b of S.bugs) {
      const f = Math.floor(T * 14 + b.p) % 2, a = Math.min(1, b.born * 2);
      if (b.k === 'moth') { glow(b.x, b.y, 22, '#ff4060', .4 * a); spr(mothArt(Math.floor(T * 8 + b.p) % 2), b.x, b.y, { a }); continue; }
      const q = BUGS[b.k], c = b.k === 'fancy' ? FANCY_GLOW[Math.floor(T * 1.5) % 5] : q.c, l = .55 + Math.sin(T * 3 + b.p) * .35; glow(b.x, b.y + 2, b.k === 'gold' || b.k === 'fancy' ? 40 : 26, c, l * a); if (pl.mirror && b.y > gy - 60) glow(b.x, Math.min(H, gy + (gy - b.y) * .3 + 30), 16, c, l * .25); spr(bugArt(b.k, f), b.x, b.y, { a, flip: Math.cos(b.a) < 0 });
      if (S.want && !S.rest && S.want.some(w => w.k === b.k && w.got < w.n)) { spr(heartArt(), b.x, b.y - 17 + Math.sin(T * 4) * 1.5); }
    }
    G.drawImage(frontArt(pl), 0, H - 60);
    if (S.mode === 'wish' && Kit.state !== 'title') this.drawWish();
    if (S.jar.length) glow(S.x, S.y + 4, 34 + Math.min(30, S.jar.length), '#ffe9a0', Math.min(.32, .1 + S.jar.length * .01));
    S.jar.slice(-12).forEach((k, i) => { const x = S.x + Math.sin(T * 1.7 + i * 2.4) * 8, y = S.y + 5 + Math.cos(T * 1.3 + i * 1.9) * 9; glow(x, y, 8, BUGS[k].c, .5); box(x - 1, y - 1, 2, 2, '#fffef0'); });
    if (!(S.hurt > 0 && !CALM && Math.floor(T * 12) % 2)) spr(jarArt(D().jar, RIBBONS[D().ribbon][1]), S.x, S.y, { rot: clamp((S.vx || 0) * .05, -.3, .3) });
    if (Kit.state === 'play') { if (S.age < 3) label(jarName(), clamp(S.x, 60, W - 60), Math.min(H - 8, S.y + 30), '#ffe9a0'); wrap(this.hint(), W / 2, 16, Math.floor(W / 8) - 3); }
    if (Kit.state === 'popup') box(0, 0, W, H, '#0a1030b0');                 // darker behind the pages, so they are easy to read
  },
};
// Writes a sentence on one or more centered lines
function wrap(str, x, y, max) { if (!str) return; const out = ['']; for (const w of str.split(' ')) { if ((out.at(-1) + ' ' + w).trim().length > max) out.push(w); else out[out.length - 1] = (out.at(-1) + ' ' + w).trim(); } out.forEach((l, i) => label(l, x, y + i * 12, '#fff4c8')); }

/* ───────── Pages: places, collection and shop ───────── */
// Draws a page again after a choice, without losing your spot on it
function again(page, key) { const at = $('menu').scrollTop; page(); $('menu').scrollTop = at; const b = [...document.querySelectorAll('#menu button')].find(q => q.dataset.k === key); if (b && !b.disabled) b.focus({ preventScroll: true }); }
const btn = (key, text, go, off = false) => { const b = el('button', { disabled: off, onclick: go }, text); b.dataset.k = key; return b; };
const item = (img, name, text, ...more) => el('div', { className: 'item' }, img, el('div', {}, el('b', {}, name), text), ...more);
const purse = () => el('p', {}, 'You have ' + D().coins + ' coins. You get 1 for every 2 fireflies.');
const tabs = (now, list, go) => el('div', { className: 'row' }, ...list.map(([k, n]) => { const b = btn('tab' + k, n, () => { Sound.fx('click'); again(() => go(k), 'tab' + k); }); b.setAttribute('aria-pressed', k === now); if (k === now) b.style.cssText = 'border-color:var(--accent);color:var(--accent)'; return b; }));
function buy(cost, give, page, key) { const d = D(); if (d.coins < cost) return; d.coins -= cost; give(d); Kit.put(); Sound.fx(cost ? 'buy' : 'click'); again(page, key); }

function places() {
  const d = D(), n = caught(), next = PLACES.find(q => !open(q));
  Kit.popup('Places', [el('p', {}, next ? 'You have caught ' + n + ' fireflies. ' + (next.need - n) + ' more and you find ' + next.n + '!' : 'You have found every place!'), el('div', { className: 'list' }, ...PLACES.map(q => {
    const ok = open(q), im = pic(postcard(q), 128), only = Object.keys(BUGS).filter(k => BUGS[k].at === q.id); if (!ok) im.style.filter = 'brightness(.35) saturate(.4)'; else im.style.border = '3px solid ' + (d.place === q.id ? 'var(--accent)' : 'var(--line)');
    const box = el('div', { className: 'item', style: 'flex-wrap:wrap' }, im, el('div', { style: 'min-width:130px' }, el('b', {}, q.n), ok ? q.d + (only.length ? ' Special kinds: ' + only.filter(k => d.bugs[k]).length + ' of 2.' : '') + (d.placeBest[q.id] ? ' Best night: ' + d.placeBest[q.id] + '.' : '') : 'Catch ' + q.need + ' fireflies to find it.'),
      ok ? btn(q.id, d.place === q.id ? 'You are here' : 'Go here', () => { d.place = q.id; Kit.put(); Sound.fx('good'); game.init(Kit.mode); again(places, q.id); }, d.place === q.id) : null); return box;
  }))]);
}
function collection() {
  const d = D().bugs, keys = Object.keys(BUGS), n = keys.filter(k => d[k]).length;
  Kit.popup('My collection', [el('p', {}, 'You have found ' + n + ' of ' + keys.length + ' kinds, and caught ' + caught() + ' fireflies.'), el('div', { className: 'list' }, ...keys.map(k => {
    const b = BUGS[k], home = PLACES.find(q => q.id === b.at), im = pic(bugArt(k, 1), 48); if (!d[k]) im.style.filter = 'brightness(0) opacity(.6)';
    const e = item(im, d[k] ? b.n + ' firefly' : '???', d[k] ? 'Caught ' + d[k] + ', worth ' + b.v + (home ? '. Lives in ' + home.n : '') : k === 'fancy' ? 'A surprise visitor. Keep your eyes open!' : home ? 'Lives in ' + (open(home) ? home.n : 'a place you have not found yet') : b.v > 4 ? 'Very rare' : 'Not found yet'); if (!d[k]) e.classList.add('no'); return e;
  }))]);
}
function shop(tab = 'tools') {
  const d = D(), page = () => shop(tab), rib = RIBBONS[d.ribbon][1]; let body;
  if (tab === 'tools') body = [el('div', { className: 'list' }, ...Object.entries(TOOLS).map(([k, t]) => { const l = d.tools[k], max = l >= t.cost.length; return item(pic(icon(t.icon), 48), t.n + (l ? ' ' + l : ''), max ? t.d[l - 1] : t.d[l], btn(k, max ? 'Got it' : t.cost[l] + ' coins', () => buy(t.cost[l], () => d.tools[k]++, page, k), max || d.coins < t.cost[l])); }))];
  if (tab === 'jars') body = [el('div', { className: 'list' }, ...Object.entries(JARS).map(([k, j]) => { const own = d.jars[k], on = d.jar === k; return item(pic(jarArt(k, rib), 69), j.n, j.d, btn(k, on ? 'Using' : own ? 'Use' : j.cost + ' coins', () => buy(own ? 0 : j.cost, () => { d.jars[k] = 1; d.jar = k; }, page, k), on || (!own && d.coins < j.cost))); }))];
  if (tab === 'mine') {
    const tag = el('p', { className: 'big' }), input = el('input', { type: 'text', maxLength: 14, value: d.name, placeholder: 'Moonbeam Jar', autocomplete: 'off', spellcheck: false, ariaLabel: 'Jar name', style: 'font:26px var(--body);width:min(260px,100%);min-height:46px;padding:6px 12px;color:var(--text);background:var(--deep);border:3px solid var(--line);text-align:center' });
    tag.textContent = jarName(); input.oninput = () => { d.name = input.value.slice(0, 14); tag.textContent = jarName(); Kit.put(); }; input.onkeydown = e => e.stopPropagation();
    body = [pic(jarArt(d.jar, rib), 138), tag, el('label', { style: 'display:grid;gap:6px;justify-items:center' }, 'Name your jar, if you like', input), el('p', { style: 'font-size:20px' }, 'Use a made-up name, not your real one.'), el('p', {}, 'Pick a ribbon. They are all free!'),
      el('div', { className: 'row' }, ...Object.entries(RIBBONS).map(([k, [n, c]]) => { const b = btn(k, n, () => buy(0, () => { d.ribbon = k; }, page, k)); b.style.borderColor = c; b.setAttribute('aria-pressed', d.ribbon === k); if (d.ribbon === k) b.prepend('✓ '); return b; }))];
  }
  Kit.popup('Jar shop', [purse(), tabs(tab, [['tools', 'Helpers'], ['jars', 'Jars'], ['mine', 'Ribbon and name']], shop), ...body]);
}
Kit.run(game);
