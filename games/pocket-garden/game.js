'use strict';
/* Pocket Garden, part 2: the game. Plant, water and pick flowers. The garden is saved, and it keeps growing while you are away.
   My garden: relaxed, nothing ever wilts. Bouquet rush: 90 seconds of orders, on its own plots, so it never touches your garden. */

/* ───────── What is saved ─────────
   Old saves have plots, coins, picked and seed, and those keep their meaning. Newer things are only added next to them. */
const D = () => Kit.data, many = (n, s) => n + ' ' + s + (n === 1 ? '' : 's');
const good = (v, d = 0) => typeof v === 'number' && isFinite(v) && v >= 0 ? v : d;
const bag = k => (D()[k] && typeof D()[k] === 'object' && !Array.isArray(D()[k]) ? D()[k] : D()[k] = {});      // a saved list that might not exist yet
function tidyPlots(list, g) {                    // always 12 good plots. Plots that are fine are left exactly as they are.
  const a = Array.isArray(list) ? list : [];
  for (let i = 0; i < 12; i++) { const p = a[i]; if (!p || typeof p !== 'object') { a[i] = { on: i < 4, k: g.first, s: 0, t: 0 }; continue; } if (i < 4 && !p.on) p.on = true; if (![0, 1, 2, 3, 4, 5].includes(p.s)) p.s = 0; if (!Number.isInteger(p.k) || p.k < g.first || p.k > g.first + 5) { p.k = g.first; p.s = 0; } p.t = good(p.t); }
  return a;
}
function fix() {
  const d = D(); d.coins = good(d.coins, 10); const b = bag('picked'); for (const k in b) b[k] = good(b[k]); if (!SEEDS[d.seed] || d.seed > 5) d.seed = 0;
  d.plots = tidyPlots(d.plots, GARDENS[0]); for (const g of GARDENS.slice(1)) if (owned(g)) bag('more')[g.id] = tidyPlots(bag('more')[g.id], g); if (!Array.isArray(d.out)) d.out = []; d.out = d.out.filter((x, i, a) => bag('decor')[x] && DECOR.some(q => q.id === x) && a.indexOf(x) === i).slice(-4);
}
const owned = g => !g.cost || !!bag('own')[g.id], cur = () => { const g = GARDENS.find(q => q.id === D().garden); return g && owned(g) ? g : GARDENS[0]; };
const plotsOf = g => g.cost ? bag('more')[g.id] : D().plots, plots = () => S.rush ? S.rush.plots : plotsOf(cur());
const own = k => Math.floor(clamp(good(bag('shed')[k]), 0, SHED.find(t => t.k === k).cost.length));
const sum = a => a.reduce((x, y) => x + y, 0), total = () => sum(Object.values(bag('picked')));
const count = g => g.cost ? sum(SEEDS.slice(g.first, g.first + 6).map((_, i) => good(bag('picked')[g.first + i]))) : total();   // every flower counts for the meadow, like it always did
const opened = k => count(cur()) >= SEEDS[k].open;
const seed = () => { const g = cur(), k = g.cost ? bag('seeds')[g.id] : D().seed; return Number.isInteger(k) && k >= g.first && k < g.first + 6 && opened(k) ? k : g.first; };
const price = k => Math.ceil(SEEDS[k].pay * (10 + own('hive')) / 10 - 1e-9), secs = k => S.rush ? 2 : SEEDS[k].s * (1 - own('soil') * .1), plotCost = i => Math.round(PLOT_COST[i] * cur().more / 5) * 5;
const tidy = s => Array.from(String(s).replace(/\s+/g, ' ').trim()).slice(0, 14).join(''), nameOf = g => { const n = bag('names')[g.id]; return typeof n === 'string' && tidy(n) || g.name; };
const hasHat = h => !h.cost || !!bag('hats')[h.id], look = () => { const l = bag('look'), ok = (list, v) => list.includes(v) ? v : list[0], h = HATS_G.find(q => q.id === l.hat); return { animal: ok(ANIMALS, l.animal), fur: ok(COATS, l.fur), scarf: '#5fbf6e', fence: ok(FENCES, l.fence), hat: h && hasHat(h) ? h : HATS_G[0] }; };

// Moves one plot forward in time. The rain cloud also works for the time you were away.
function ripen(p, now) {
  let moved = false; const rain = S.rush ? 0 : own('rain');
  for (;;) {
    if (p.s === 2 || p.s === 4) { if (p.t - now > secs(p.k) * 2000) p.t = now + secs(p.k) * 1000; if (now < p.t) return moved; p.s++; if (p.s === 5 && !S.rush && Math.random() < .03 + own('luck') * .03) p.g = 1; }
    else if (p.s === 3 && rain || p.s === 1 && rain > 1) { p.t = (p.s === 3 ? p.t : now) + secs(p.k) * 1000; p.s++; } else return moved;
    moved = true;
  }
}
const MUSIC = { meadow: { step: .3, busy: .48, chords: [[48, 55, 64, 67], [53, 57, 60, 65], [45, 57, 60, 64], [43, 55, 59, 62]], scale: [72, 74, 76, 79, 81, 84, 86] }, beach: { step: .26, busy: .5, chords: [[53, 57, 60, 65], [50, 57, 62, 65], [46, 58, 62, 65], [48, 55, 60, 64]], scale: [65, 69, 72, 74, 77, 79, 81] }, moon: { step: .36, busy: .4, chords: [[45, 57, 61, 64], [42, 57, 61, 66], [50, 57, 62, 66], [40, 56, 59, 64]], scale: [69, 73, 76, 78, 81, 83, 85] }, rush: { step: .19, busy: .6, drum: true, chords: [[48, 60, 64, 67], [45, 60, 64, 69], [53, 60, 65, 69], [43, 59, 62, 67]], scale: [72, 74, 76, 79, 81, 84, 86] } };
const TOPS = [['map', () => gardens()], ['shop', () => shed()], ['book', () => book()], ['flower', () => decorate()]];   // the little buttons in the garden's sky

const game = {
  id: 'pocket-garden', title: 'Pocket Garden', about: 'Grow a cozy little garden. It is saved, so your flowers will be waiting when you come back!',
  how: 'Pick a seed, then tap a plot to plant it. Tap water drops to water, and tap flowers to pick them for coins. You can drag across plots too.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Grow flowers, sell them for coins and make your garden bigger.'],
    ['Controls', 'Pick a seed at the bottom, then tap a plot. Tap water drops to water, and tap open flowers to pick them.'],
    ['Growing', 'Each plant needs water two times: once as a seed and once as a sprout.'],
    ['No rush', 'Nothing ever wilts, and your garden keeps growing while you are away.'],
    ['Good to know', 'Bouquet rush is 90 seconds of flower orders. It has its own plots, so your garden stays safe.'],
  ],
  modes: [{ id: 'play', label: 'Go to my garden', note: 'Nothing ever wilts' }, { id: 'rush', label: 'Bouquet rush', note: '90 seconds of orders' }], colors: { deep: '#1f3d33', panel: '#2c5444', line: '#5a9470', accent: '#ffe07a' }, place: 'birds', music: MUSIC.meadow,
  menu: [{ label: 'My gardens', go: () => gardens() }, { label: 'Garden shed', go: () => shed() }, { label: 'Flower book', go: () => book() }, { label: 'Decorate', go: () => decorate() }],
  bestText: b => b + ' coins', repeat: false,
  icon(p) { sky(p, ['#8fd8f0', '#d8f4e0'], 0, 42, 42); p.rect(0, 33, 42, 9, '#5fae5e').rect(0, 33, 42, 2, '#8fd07a'); p.g.drawImage(plantArt(0, 5), -8, -6); p.g.drawImage(plantArt(1, 5), 10, -6); p.g.drawImage(plantArt(3, 5), 1, -2); },
  init(mode) {
    fix(); const up = tall(), c = up ? 3 : 6, z = up ? 76 : 66, L = Math.round((W - c * z) / 2), Y = up ? 104 : 72;
    S = { z, c, cur: 0, hop: [], fly: [], can: [], spots: PLOT_COST.map((_, i) => [L + i % c * z + z / 2, Y + Math.floor(i / c) * z + z / 2]), trayY: H - 46, trayW: Math.floor((W - 8) / 6), base: up ? 100 : 70, gx: W * .43, gt: W * .43, look: look(), visit: null, visitIn: 14 + rand(16), rush: null };
    if (mode === 'rush') { S.rush = { plots: PLOT_COST.map(() => ({ on: true, k: 0, s: 0, t: 0 })), seed: 0, time: 90, orders: [], made: 0, basket: {}, tick: 0 }; S.rush.orders = [this.order(), this.order()]; }
    Sound.song = MUSIC[S.rush ? 'rush' : cur().id]; for (let i = 0; i < 4; i++) S.fly.push({ x: rand(W), y: 60 + rand(H - 140), a: rand(6), c: pick(['#ffb0d4', '#ffe07a', '#a8c8ff', '#ffffff']) });
  },
  total,
  stats() { const R = S.rush; return R ? [['clock', Math.ceil(R.time)], ['coin', Kit.score + ' earned'], ['flower', many(R.made, 'bouquet')]] : [['coin', D().coins + ' coins'], ['flower', total() + ' picked']]; },

  /* ───────── Planting, watering and picking ───────── */
  use(i, drag) {
    const d = D(), p = plots()[i], R = S.rush; if (!p) return; const [x, y] = S.spots[i]; S.gt = x;
    if (!p.on) { if (drag) return; const c = plotCost(i); if (d.coins < c) { Kit.float(x, y, 'Costs ' + c, '#fff'); return Sound.fx('step'); } d.coins -= c; p.on = true; Sound.fx('buy'); Kit.float(x, y, 'New plot!'); Kit.burst(x, y, 24, ['#a8623c', '#8fd07a', '#ffe07a'], { v: 90 }); return Kit.put(); }
    const q = SEEDS[p.k];
    if (!p.s) { const k = R ? R.seed : seed(), s = SEEDS[k], c = R ? 0 : s.cost; if (d.coins < c) { if (!drag) { Kit.float(x, y, 'Need ' + c + ' coins', '#fff'); Sound.fx('step'); } return; } d.coins -= c; p.k = k; p.s = 1; Sound.fx('plant'); Kit.burst(x, y + 12, 8, ['#8a5a3c', '#c98a56']); }
    else if (p.s === 1 || p.s === 3) this.water(i);
    else if (p.s === 5) this.pick(p, i, x, y, q);
    else return; S.hop[i] = 1; if (!R) Kit.put();
  },
  water(i) {
    const n = S.rush ? 0 : own('can'), all = n > 1 ? S.spots.map((_, j) => j) : n ? [i - 1, i, i + 1].filter(j => j >= 0 && Math.floor(j / S.c) === Math.floor(i / S.c)) : [i]; Sound.fx('water');
    for (const j of all) { const p = plots()[j]; if (!p || !p.on || p.s !== 1 && p.s !== 3) continue; const [x, y] = S.spots[j]; p.s++; p.t = Date.now() + secs(p.k) * 1000; S.can.push({ x, y: y - 26, t: .6 }); S.hop[j] = 1; Kit.burst(x + 8, y - 8, 14, ['#8fd8ff', '#dff4ff'], { v: 35, g: 260 }); }
  },
  pick(p, i, x, y, q) {
    p.s = 0; Sound.fx('pick'); Kit.burst(x, y - 8, 16, [q.c, q.mid || '#fff', '#8fd07a'], { v: 80 }); if (S.rush) return this.give(p.k, x, y);
    const d = D(), g = cur(), was = count(g), gold = !!p.g, v = price(p.k) * (gold ? 5 : 1); delete p.g; d.coins += v; Kit.score += v; d.picked[p.k] = (d.picked[p.k] || 0) + 1; Kit.float(x, y - 16, '+' + v);
    if (gold) { bag('gold')[p.k] = good(bag('gold')[p.k]) + 1; sfx('gold'); say(x, y - 32, 'Golden ' + q.n + '!'); Kit.burst(x, y - 8, 40, ['#ffcf5e', '#fff3a8', '#fff'], { v: 130, life: 1.2 }); }
    const n = SEEDS.slice(g.first, g.first + 6).find(s => s.open === was + 1); if (n) { Kit.float(W / 2, H - 70, 'New seed: ' + n.n + '!', '#fff'); Sound.fx('good'); }
  },

  /* ───────── Bouquet rush ───────── */
  kinds: () => Math.min(6, 3 + Math.floor(S.rush.made / 3)),
  order() { const R = S.rush, n = Math.min(4, 1 + Math.floor(R.made / 3) + rand(2)), k = Array.from({ length: n }, () => rand(this.kinds())).sort(); return { need: k, got: k.map(() => false), who: { animal: pick(ANIMALS), fur: pick(COATS), scarf: pick(['#f0577f', '#4fb0d8', '#ffcf5e']) }, in: 0, bye: 0 }; },
  give(k, x, y) {                                // the first order that needs this flower gets it. Extras wait in the basket.
    const R = S.rush, o = R.orders.find(o => !o.bye && o.need.some((q, i) => q === k && !o.got[i])); if (!o) { R.basket[k] = (R.basket[k] || 0) + 1; return Kit.float(x, y - 16, 'Saved', '#fff'); }
    o.got[o.need.findIndex((q, i) => q === k && !o.got[i])] = true; Kit.float(x, y - 16, 'Yes!'); this.check(o);
  },
  check(o) {
    if (o.bye || !o.got.every(Boolean)) return; const R = S.rush, v = o.need.length * 2 + 3, X = this.orderX(R.orders.indexOf(o)); o.bye = .9; R.made++; Kit.score += v; D().coins += v; Kit.put(); sfx('ding'); Kit.float(X, S.base - 34, '+' + v); Kit.burst(X, S.base - 14, 24, ['#ff8fc0', '#ffe07a', '#fff'], { v: 90 });
    if (R.made % 3 === 0 && this.kinds() > 2 + R.made / 3 && this.kinds() <= 6) say(W / 2, S.trayY - 12, 'New: ' + SEEDS[this.kinds() - 1].n + '!', '#fff');
  },
  orderX: i => W * (i ? .75 : .25),
  rushStep(dt) {
    const R = S.rush; R.time -= dt; if (R.time < 10 && Math.ceil(R.time) !== R.tick) { R.tick = Math.ceil(R.time); if (R.tick > 0) Sound.fx('click'); }
    R.orders.forEach((o, i) => { o.in = Math.min(1, o.in + dt * 3); if (o.bye && (o.bye -= dt) <= 0) { const q = R.orders[i] = this.order(); q.need.forEach((k, j) => { if (R.basket[k]) { R.basket[k]--; q.got[j] = true; } }); this.check(q); } });
    if (R.time <= 0) { R.time = 0; D().rushes = good(D().rushes) + 1; Kit.over('Time is up!', R.made > 0); }
  },
  overNote: () => S.rush ? 'You made ' + many(S.rush.made, 'bouquet') + '. The coins are yours to spend in your garden!' : '',

  /* ───────── Controls ───────── */
  at(x, y) { return S.spots.findIndex(([a, b]) => Math.abs(a - x) < S.z / 2 - 2 && Math.abs(b - y) < S.z / 2 - 2); },
  tap(x, y) {
    S.show = false; const v = S.visit; if (!S.rush && y < 37 && x < 4 + TOPS.length * 34) { Sound.fx('click'); Kit.mouse.down = false; return TOPS[Math.min(TOPS.length - 1, Math.floor(Math.max(0, x - 3) / 34))][1](); }
    if (v && !v.met && Math.abs(x - v.x) < 24 && y > S.base - 42 && y < S.base + 5) return this.hello(); if (y > S.trayY) return this.choose(clamp(Math.floor((x - 4) / S.trayW), 0, 5)); S.last = this.at(x, y); if (S.last >= 0) this.use(S.last);
  },
  move(x, y) { if (!Kit.mouse.down || y > S.trayY) return; const i = this.at(x, y); if (i >= 0 && i !== S.last) { S.last = i; this.use(i, true); } },
  choose(i) {
    const R = S.rush, X = 4 + i * S.trayW + S.trayW / 2; if (R) { if (i >= this.kinds()) { say(X, S.trayY - 8, 'Soon!', '#fff'); return Sound.fx('step'); } R.seed = i; return Sound.fx('click'); }
    const g = cur(), k = g.first + i, s = SEEDS[k]; if (!s) return; if (!opened(k)) { say(X, S.trayY - 8, 'Pick ' + (s.open - count(g)) + ' more', '#fff'); return Sound.fx('step'); } if (g.cost) bag('seeds')[g.id] = k; else D().seed = k; Sound.fx('click');
  },
  key(k) {
    const d = DIR[k]; if (d) { S.show = true; const r = 12 / S.c; S.cur = (S.cur % S.c + d[0] + S.c) % S.c + (Math.floor(S.cur / S.c) + d[1] + r) % r * S.c; return Sound.fx('step'); }
    if ('123456'.includes(k)) this.choose(+k - 1); else if (!S.rush) ({ g: gardens, b: shed, f: book, c: decorate, v: () => this.hello() }[k.toLowerCase()] || (() => { }))();
  },
  act(tap) { if (!tap) { S.show = true; this.use(S.cur); } },
  hello() {                                      // say hi to a visitor
    const v = S.visit; if (!v || v.met) return; const q = VISITORS[v.i], b = bag('friends'), first = !b[v.i]; v.met = true; b[v.i] = good(b[v.i]) + 1; D().coins += q.gift; Kit.put(); sfx('hello'); say(v.x, S.base - 40, (first ? 'New friend! +' : 'Hello! +') + q.gift); Kit.burst(v.x, S.base - 18, 26, ['#ffb0d4', '#ffe07a', '#fff'], { v: 80 });
  },
  step(dt) {
    this.grow(); S.hop = S.hop.map(h => Math.max(0, (h || 0) - dt * 3)); S.can = S.can.filter(c => (c.t -= dt) > 0); if (S.rush) return this.rushStep(dt);
    const far = S.gt - S.gx; S.walk = Math.abs(far) > 2; if (S.walk) { S.gx += Math.sign(far) * Math.min(Math.abs(far), dt * 90); S.face = far < 0 ? 'left' : 'right'; }
    const v = S.visit; if (v) { v.x += v.d * VISITORS[v.i].v * dt * (v.met ? 1.6 : 1); if (v.x < -40 || v.x > W + 40) S.visit = null; }
    else if ((S.visitIn -= dt) <= 0) this.arrive();
  },
  arrive(i) { if (i == null) { const list = VISITORS.flatMap((q, j) => q.at && q.at !== cur().id ? [] : Array(q.odds).fill(j)); i = pick(list); } const d = Math.random() < .5 ? 1 : -1; S.visit = { i, d, x: d > 0 ? -30 : W + 30, met: false }; S.visitIn = (45 + rand(40)) / (1 + D().out.length * .2); sfx('come'); },
  grow() {
    const now = Date.now(), live = Kit.state === 'play', here = plots(); let moved = false;
    for (const list of S.rush ? [here] : GARDENS.filter(owned).map(plotsOf)) list.forEach((p, i) => { if (!ripen(p, now)) return; moved = true; if (live && list === here) { Sound.fx(p.s === 5 ? 'coin' : 'click'); S.hop[i] = 1; if (p.g && p.s === 5) sfx('gold'); } }); if (moved && !S.rush) Kit.put();
  },
  // Help for the first flowers. It goes away once you have picked a few.
  hint() {
    if (S.rush) return good(D().rushes) < 2 && !S.rush.made ? 'Grow what they want!' : ''; if (S.visit && !S.visit.met && !Object.keys(bag('friends')).length) return 'A visitor! Tap to say hello'; if (total() >= 5) return ''; const l = plots();
    return l.some(p => p.s === 5) ? 'Tap the flower to pick it' : l.some(p => p.s === 1 || p.s === 3) ? 'Tap the water drop' : l.some(p => p.s) ? 'It is growing. Plant more!' : 'Tap a plot to plant a seed';
  },

  /* ───────── Painting ───────── */
  draw() {
    if (Kit.state === 'title') { if (S.rush) this.init('play'); this.grow(); }
    const d = D(), up = tall(), R = S.rush, g = cur(), h = S.base - 8, me = S.look; G.drawImage(art('bg' + g.id + me.fence, W, H, (p, r) => land(p, r, g, me.fence, W, h, H)), 0, 0);
    if (R) this.drawOrders(); else this.drawFront(g, up);
    plots().forEach((p, i) => {
      const [x, y] = S.spots[i], z = S.z - 8, hop = S.hop[i] || 0; G.globalAlpha = p.on ? 1 : .55; spr(plotArt(!!p.on, z, g), x, y); G.globalAlpha = 1;
      if (S.show && S.cur === i && Kit.state === 'play') { G.strokeStyle = '#ffe07a'; G.lineWidth = 2; G.strokeRect(x - z / 2 - 1, y - z / 2 - 1, z + 2, z + 2); }
      if (!p.on) { spr(icon('coin'), x, y - 8); label(String(plotCost(i)), x, y + 12); return; } if (!p.s) return;
      if (p.s === 5) glow(x, y - 12, p.g ? 38 : 30, p.g ? '#ffcf5e' : SEEDS[p.k].c, (p.g ? .8 : .25) + Math.sin(T * 3 + i) * .1); spr(plantArt(p.k, p.s), x, y - 5 + (up ? 2 : 0), { rot: Math.sin(T * 1.6 + i) * .04, sy: 1 + Math.sin(hop * Math.PI) * .22 });
      if (p.g && p.s === 5) for (let k = 0; k < 5; k++) { const a = k * TAU / 5 + T * (CALM ? 0 : 1.2); box(x + Math.cos(a) * 20 - 1, y - 12 + Math.sin(a) * 14 - 1, 3, 3, k % 2 ? '#fff' : '#ffe07a'); }
      if (p.s === 1 || p.s === 3) spr(icon('dew'), x + z / 2 - 10, y - z / 2 + 10 + Math.sin(T * 5 + i) * 2); if (p.s === 2 || p.s === 4) { const f = clamp(1 - (p.t - Date.now()) / 1000 / secs(p.k), 0, 1); box(x - 17, y + z / 2 - 9, 34, 5, '#3a2030'); box(x - 16, y + z / 2 - 8, 32 * f, 3, '#8fe07a'); }
    });
    S.fly.forEach((b, i) => { b.a += (Math.random() - .5) * .3; b.x = (b.x + Math.cos(b.a) * .4 + W) % W; b.y = clamp(b.y + Math.sin(b.a) * .35, 50, H - 60); const w = Math.abs(Math.sin(T * 9 + i)) * 4 + 1; box(b.x - w, b.y - 3, w, 4, b.c); box(b.x + 1, b.y - 3, w, 4, b.c); box(b.x - w + 1, b.y + 1, w - 1, 2, b.c); box(b.x + 1, b.y + 1, w - 1, 2, b.c); box(b.x, b.y - 3, 1, 6, '#3a2a4c'); });
    for (const c of S.can) spr(can(), c.x - 8, c.y, { rot: .5 });
    this.drawTray(g); const t = Kit.state === 'play' && this.hint(); if (t) { const w = t.length * 8 + 14, y = R ? up ? 14 : 208 : up ? 383 : 205; G.globalAlpha = R ? 1 : clamp(1.25 - total() * .15, .6, 1); box(W / 2 - w / 2, y, w, 18, '#6b4030'); box(W / 2 - w / 2 + 2, y + 2, w - 4, 14, '#2c5444'); label(t, W / 2, y + 9, '#fff6e0'); G.globalAlpha = 1; }
  },
  drawFront(g, up) {                             // the name sign, decorations, gardener and visitor by the fence
    const s = nameOf(g), y = up ? 38 : 17, b = S.base, me = S.look; G.font = "8px 'Press Start 2P', monospace"; const w = Math.min(136, Math.ceil(G.measureText(s).width) + 16), x = W / 2; for (const a of [-1, 1]) box(x + a * (w / 2 - 10) - 2, y + 16, 4, b - 18 - y - 16, '#6b4030'); box(x - w / 2, y, w, 18, '#6b4030'); box(x - w / 2 + 2, y + 2, w - 4, 14, '#c98a56'); box(x - w / 2 + 2, y + 2, w - 4, 2, '#e8b078'); label(s, x, y + 10, '#fff6e0');
    D().out.forEach((id, i) => { const q = DECOR.find(o => o.id === id), X = W * (up ? [.1, .3, .7, .9] : [.11, .31, .69, .89])[i]; if (!q) return; if (id === 'lamp') glow(X, b - 26, 28, '#ffe28a', .5); spr(decorArt(q), X, b - 18); if (id === 'wheel') spr(blades(), X, b - 24, { rot: CALM ? .3 : T * 1.4 }); });
    const X = S.gx, f = S.walk ? Math.floor(T * 8) % 4 : 0, dir = S.walk ? S.face : 'front', Y = b - 13; spr(mini(me, dir, f), X, Y); spr(hatArt(me.hat), X, Y - 17);
    const v = S.visit; if (v) { const k = Math.abs(Math.sin(T * 6)) * (CALM ? 0 : v.met ? 7 : 2); spr(visitorArt(v.i), v.x, b - 15 - k, { flip: v.d < 0 }); if (!v.met) spr(icon('heart'), v.x, b - 42 + Math.sin(T * 4) * 2); }
    if (Kit.state === 'play') TOPS.forEach(([n], i) => { const a = 4 + i * 34; box(a, 4, 30, 30, '#5a9470'); box(a + 2, 6, 26, 26, '#2c5444'); spr(icon(n), a + 15, 19); });
  },
  drawOrders() {
    S.rush.orders.forEach((o, i) => {
      const n = o.need.length, w = n * 24 + 8, X = this.orderX(i) - (w + 30) / 2 + (1 - o.in) * (i ? 90 : -90), b = S.base, hop = o.bye ? Math.abs(Math.sin(T * 10)) * (CALM ? 0 : 6) : 0; spr(mini(o.who, 'front', o.bye ? Math.floor(T * 8) % 4 : 0), X + 14, b - 13 - hop); const x = X + 30, y = b - 44; box(x, y, w, 32, '#6b4030'); box(x + 2, y + 2, w - 4, 28, '#fff6e0'); box(x - 3, y + 20, 5, 4, '#fff6e0');
      o.need.forEach((k, j) => { const a = x + 4 + j * 24; if (o.got[j]) box(a, y + 3, 24, 26, '#a8e08a'); G.drawImage(plantArt(k, 5), 9, 4, 24, 25, a, y + 4, 24, 25); if (o.got[j]) { box(a + 13, y + 22, 3, 5, '#2f7a3c'); box(a + 15, y + 24, 3, 3, '#2f7a3c'); box(a + 17, y + 19, 3, 6, '#2f7a3c'); } });
    });
  },
  drawTray(g) {
    const R = S.rush, first = R ? 0 : g.first, on = R ? R.seed : seed() - first; box(0, S.trayY, W, 46, '#6b4030'); box(0, S.trayY, W, 3, '#b57a50');
    for (let i = 0; i < 6; i++) {
      const s = SEEDS[first + i], x = 4 + i * S.trayW, w = S.trayW - 3, open = R ? i < this.kinds() : opened(first + i); box(x, S.trayY + 5, w, 38, on === i ? '#ffe07a' : '#4a2a2c'); box(x + 2, S.trayY + 7, w - 4, 34, on === i ? '#a8784a' : open ? '#8a5a44' : '#5a3a3c'); if (!open) { spr(icon('lock'), x + w / 2, S.trayY + 23); continue; }
      G.save(); G.beginPath(); G.rect(x + 2, S.trayY + 7, w - 4, 34); G.clip(); G.drawImage(plantArt(first + i, 5), Math.round(x + w / 2 - 21), S.trayY + 2); G.restore(); if (!R) { label(s.cost ? String(s.cost) : 'Free', x + w / 2, S.trayY + 36); continue; }
      const need = sum(R.orders.map(o => o.bye ? 0 : o.need.filter((k, j) => k === i && !o.got[j]).length)); if (need) { box(x + w - 14, S.trayY + 3, 14, 13, '#f0577f'); label(String(need), x + w - 7, S.trayY + 10); } if (R.basket[i]) label('+' + R.basket[i], x + w / 2, S.trayY + 36, '#c8f0a8');
    }
  },
};
// Floating words that never hang off the edge of the screen
function say(x, y, s, c) { const w = s.length * 4 + 4; Kit.float(clamp(x, w, W - w), y, s, c); }

/* ───────── This game's own sounds ───────── */
function sfx(k) {
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime, N = (f, d, len, v, ty, f2, e) => Sound.tone('sound', f, t + d, len, v, ty, f2, e);
  ({ gold: () => [1047, 1319, 1568, 2093, 2637].forEach((f, i) => N(f, i * .07, .4, .05, 'triangle', f, true)), ding: () => { N(1568, 0, .4, .07, 'sine', 1568, true); N(2093, .1, .4, .06, 'sine', 2093, true); }, come: () => { N(523, 0, .14, .05, 'triangle'); N(659, .16, .14, .05, 'triangle'); N(587, .32, .22, .05, 'triangle'); }, hello: () => { N(600, 0, .1, .08, 'triangle', 900); N(800, .12, .1, .08, 'triangle', 1200); N(1047, .24, .3, .06, 'triangle', 1047, true); } })[k]();
}

/* ───────── The pages: gardens, shed, flower book and decorating ───────── */
function page(title, nodes) {                    // like Kit.popup, but stays at the same spot when you buy or pick something
  if (S.rush) game.init('play');                 // the pages always show your garden behind them
  const m = $('menu'), same = Kit.state === 'popup' && m.dataset.page === title, y = m.scrollTop, focus = same && document.activeElement ? document.activeElement.dataset.f : ''; Kit.popup(title, nodes); m.dataset.page = title;
  if (same) { const b = focus && [...m.querySelectorAll('[data-f]')].find(q => q.dataset.f === focus && !q.disabled); if (b) b.focus({ preventScroll: true }); m.scrollTop = y; }
}
const mark = (e, f) => { e.dataset.f = f; return e; }, purse = () => el('p', {}, 'You have ' + many(D().coins, 'coin') + '.');
const card = (p, name, text, side, off) => el('div', { className: 'item' + (off ? ' no' : '') }, p, el('div', {}, el('b', {}, name), ...[text].flat()), side);
function buy(cost, give) { if (D().coins < cost) return false; D().coins -= cost; give(); Kit.put(); Sound.fx('buy'); return true; }
function shed() {
  fix(); page('Garden shed', [purse(), el('div', { className: 'list' }, ...SHED.map(t => {
    const n = own(t.k), c = t.cost[n]; return card(pic(icon(t.icon), 44), t.n + ' level ' + (c == null ? n : n + 1), Array.isArray(t.t) ? t.t[Math.min(n, t.t.length - 1)] : t.t, mark(el('button', { disabled: c == null || D().coins < c, onclick: () => { buy(c, () => { bag('shed')[t.k] = n + 1; }); shed(); } }, c == null ? 'Best one!' : c + ' coins'), t.k));
  }))]);
}
function gardens() {
  fix(); if (Kit.state !== 'play') game.grow(); const now = cur(), go = g => { D().garden = g.id; Kit.put(); game.init('play'); gardens(); };
  page('My gardens', [purse(), el('div', { className: 'list' }, ...GARDENS.map(g => {
    const have = owned(g), here = g === now, l = have ? plotsOf(g) : [], ready = l.filter(p => p.s === 5).length, dry = l.filter(p => p.on && (p.s === 1 || p.s === 3)).length;
    const text = have ? g.n + '. ' + (ready ? many(ready, 'flower') + ' ready to pick. ' : '') + (dry ? many(dry, 'plant') + ' thirsty. ' : '') + (ready || dry ? '' : g.t) : g.t;
    const b = el('button', { disabled: here || !have && D().coins < g.cost, onclick: () => { if (have) { Sound.fx('good'); go(g); } else if (buy(g.cost, () => { bag('own')[g.id] = true; })) { fix(); go(g); } } }, here ? 'You are here' : have ? 'Go here' : 'Buy for ' + g.cost + ' coins'); return card(pic(postcard(g, look().fence), 72), have ? nameOf(g) : g.n, [text, el('br'), mark(b, g.id)], null, !have && D().coins < g.cost);
  })), ...nameBox('Name this garden', nameOf(now), now.name, v => { bag('names')[now.id] = v; })]);
}
function book() {
  fix(); const d = bag('picked'), b = bag('friends'), gold = bag('gold'), have = SEEDS.filter((_, i) => d[i]).length, met = VISITORS.filter((_, i) => b[i]).length;
  page('Flower book', [el('p', {}, 'You have grown ' + have + ' of ' + SEEDS.length + ' flowers and met ' + met + ' of ' + VISITORS.length + ' visitors.'), ...GARDENS.flatMap(g => [el('h2', {}, g.n), el('div', { className: 'list' }, ...SEEDS.slice(g.first, g.first + 6).map((s, j) => { const i = g.first + j; return card(pic(d[i] ? plantArt(i, 5) : icon('lock'), 48), d[i] ? s.n : '???', d[i] ? 'Picked ' + d[i] + (gold[i] ? ' (' + gold[i] + ' golden)' : '') + '. Sells for ' + price(i) : !owned(g) ? 'Grows in the ' + g.n.toLowerCase() : s.open ? 'Seeds open after ' + s.open + (g.cost ? ' flowers from this garden' : ' flowers') : 'Pick one to see it here', null, !d[i]); }))]),
    el('h2', {}, 'Visitors'), el('div', { className: 'list' }, ...VISITORS.map((v, i) => card(pic(b[i] ? visitorArt(i) : icon('lock'), 54), b[i] ? v.n : '???', b[i] ? v.t + ' Said hello ' + many(b[i], 'time') + '.' : v.at ? 'Only visits the ' + v.at + ' garden' : 'Watch the path by your fence', null, !b[i])))]);
}
// The name box. The name is only saved on this device.
function nameBox(title, now, ready, save) {
  const i = el('input', { className: 'name', type: 'text', maxLength: 14, value: now === ready ? '' : now, placeholder: ready, ariaLabel: title, autocomplete: 'off', spellcheck: false }); for (const k of ['keydown', 'keyup']) i.addEventListener(k, e => { e.stopPropagation(); if (k === 'keydown' && e.key === 'Enter') i.blur(); });
  i.addEventListener('input', () => { save(tidy(i.value)); Kit.put(); }); return [el('h2', {}, title), i, el('p', {}, 'Use a made-up name, not your real one.')];
}
function decorate() {
  fix(); const l = S.look = look(), L = bag('look'), set = (k, v) => { L[k] = v; Kit.put(); Sound.fx('click'); decorate(); }, out = D().out;
  const picks = (k, list, draw, name) => el('div', { className: 'row picks' }, ...list.map((v, i) => { const b = mark(el('button', { title: name(v, i), ariaLabel: name(v, i), onclick: () => set(k, v) }, draw(v)), k + i); b.setAttribute('aria-pressed', l[k] === v); return b; })), sw = c => { const s = el('span', { className: 'swatch' }); s.style.background = c; return s; };
  const me = art('me' + [l.animal, l.fur, l.hat.id], 34, 42, p => { p.g.drawImage(mini(l), 3, 12); p.g.drawImage(hatArt(l.hat), 4, -1); });
  page('Decorate', [pic(me, 102), purse(), el('h2', {}, 'Your gardener'), picks('animal', ANIMALS, a => pic(mini({ ...l, animal: a }), 42), a => a), picks('fur', COATS, sw, (_, i) => 'Fur color ' + (i + 1)), el('h2', {}, 'Fence'), picks('fence', FENCES, sw, (_, i) => 'Fence color ' + (i + 1)),
    el('h2', {}, 'Decorations'), el('p', {}, 'Put out up to 4. Each one makes visitors come sooner.'), el('div', { className: 'list' }, ...DECOR.map(q => { const have = !!bag('decor')[q.id], on = out.includes(q.id), put = () => { if (out.length > 3) out.shift(); out.push(q.id); }; return card(pic(q.id === 'wheel' ? art('wheelpic', 40, 40, p => { p.g.drawImage(decorArt(q), 0, 0); p.g.drawImage(blades(), 7, 1); }) : decorArt(q), 52), q.n, have ? on ? 'In your garden' : 'In the shed' : many(q.cost, 'coin'), mark(el('button', { disabled: !have && D().coins < q.cost, onclick: () => { if (!have) buy(q.cost, () => { bag('decor')[q.id] = true; put(); }); else { if (on) out.splice(out.indexOf(q.id), 1); else put(); Kit.put(); Sound.fx('plant'); } decorate(); } }, have ? on ? 'Put away' : 'Put out' : 'Buy it'), 'dec' + q.id)); })),
    el('h2', {}, 'Hats'), el('div', { className: 'list' }, ...HATS_G.map(h => { const have = hasHat(h), on = l.hat === h; return card(pic(h.id === 'none' ? icon('nature') : hatArt(h), 52), h.n, have ? 'Yours' : many(h.cost, 'coin'), mark(el('button', { disabled: on || !have && D().coins < h.cost, onclick: () => { if (!have) buy(h.cost, () => { bag('hats')[h.id] = true; }); set('hat', h.id); } }, on ? 'Wearing it' : have ? 'Wear it' : 'Buy it'), 'hat' + h.id)); }))]);
}
Kit.run(game);
