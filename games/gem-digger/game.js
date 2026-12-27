'use strict';
/* Gem Digger, part 2: the game. Dig down, collect gems, then buy better tools for the next trip.
   Dig: the first way to play, where energy runs out. Cozy dig: endless energy, but gems only pay 1 coin. */
const Z = 30, DEEP = 50;                         // tile size, and how far down the treasure is

/* ───────── What is saved ─────────
   Old saves have coins, tools, gems, deep, chests and best. Newer things are only added next to them. */
const D = () => Kit.data, many = (n, s) => n + ' ' + s + (n === 1 ? '' : 's');
const good = (v, d = 0) => typeof v === 'number' && isFinite(v) && v >= 0 ? v : d;
const bag = k => (D()[k] && typeof D()[k] === 'object' && !Array.isArray(D()[k]) ? D()[k] : D()[k] = {});      // a saved list that might not exist yet
function fix() {                                 // repairs a broken save, and leaves good numbers exactly as they are
  const d = D(); for (const k of ['coins', 'deep', 'chests', 'moles']) d[k] = good(d[k]);
  if (typeof d.trips !== 'number') d.trips = d.deep || d.coins ? 9 : 0;                    // people who played before don't need the first hints
}
const own = k => Math.floor(clamp(good(bag('tools')[k]), 0, TOOLS.find(t => t.k === k).cost.length));
const deepIn = id => id === 'mine' ? good(D().deep) : good(bag('deeps')[id]);
const chestsIn = id => id === 'mine' ? Math.max(0, good(D().chests) - PLACES.slice(1).reduce((n, p) => n + good(bag('won')[p.id]), 0)) : good(bag('won')[id]);
const isOpen = p => !p.open || deepIn(p.open[0]) >= p.open[1] && isOpen(PLACES.find(q => q.id === p.open[0]));
const place = () => { const p = PLACES.find(q => q.id === D().place); return p && isOpen(p) ? p : PLACES[0]; };
const hasHat = h => !h.cost || !!bag('hats')[h.id];
const look = () => { const l = bag('look'), ok = (list, v) => list.includes(v) ? v : list[0], h = HATS_M.find(q => q.id === l.hat); return { animal: ok(ANIMALS, l.animal), fur: ok(COATS, l.fur), scarf: ok(SCARVES, l.scarf), tent: ok(TENTS, l.tent), hat: h && hasHat(h) ? h : HATS_M[0] }; };
const tidy = s => Array.from(String(s).replace(/\s+/g, ' ').trim()).slice(0, 14).join('');
const campName = () => typeof D().camp === 'string' && tidy(D().camp) || 'Biscuit Camp';

const game = {
  id: 'gem-digger', title: 'Gem Digger', about: 'Dig deep, find gems and buy better tools. Can you reach the treasure at the bottom?',
  how: 'Tap next to your miner, or use the arrow keys, to dig that way. Dirt costs 1 energy and stone costs more. Berries give you more energy.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Dig down to the treasure at depth 50.'],
    ['Controls', 'Tap next to your miner, or use the arrow keys, to dig that way.'],
    ['Energy', 'Dirt costs 1 energy and stone costs more. Berries give some back. When it runs out, the trip ends.'],
    ['Tools', 'Gems earn coins. Buy better tools with them, so your next trip goes deeper.'],
    ['Good to know', 'Nobody reaches the bottom on the first try! Cozy dig has endless energy, but each gem pays just 1 coin.'],
  ],
  colors: { deep: '#1d1424', panel: '#33223a', line: '#6b4a5c', accent: '#ffc861' }, place: 'cave', music: PLACES[0].music,
  // Each cave keeps its own best score. The first cave still uses "play", so old best scores stay right.
  modes: [{ get id() { return place().id === 'mine' ? 'play' : 'play-' + place().id; }, label: 'Dig', get note() { return place().n; } }, { id: 'cozy', label: 'Cozy dig', note: 'Endless energy, gems pay 1 coin' }],
  menu: [{ label: 'Caves', go: () => caves() }, { label: 'Tool shop', go: () => shop() }, { label: 'Treasure book', go: () => book() }, { label: 'My miner', go: () => dress() }],
  repeat: true, bestText: (b, id) => id === 'cozy' ? many(b, 'gem') + ' in one trip' : b + ' coins in one trip',
  icon(p) { p.rect(0, 0, 42, 42, '#7d4f58'); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) p.g.drawImage(tileArt(x === y ? 'dirt' : 'stone', 0), x * 21, y * 21, 21, 21); p.g.drawImage(gemArt(2), 4, 4, 34, 34); },

  /* ───────── Making a new cave ───────── */
  init(mode) {
    fix(); const cols = Math.floor(W / Z), pl = place(), mine = gemsOf(pl.id), reach = pl.id === 'mine' ? 19 : 23;
    S = { cols, pl, cozy: mode === 'cozy', look: look(), x: cols >> 1, y: 0, fx: cols >> 1, fy: 0, cam: 0, map: [], wait: 0, face: 'front', max: 40 + own('bag') * 10, got: 0, found: 0, digs: 0, booms: own('boom'), double: 0, mole: null, chest: 0, low: false }; S.e = S.max; Sound.song = pl.music;
    for (let y = 0; y <= DEEP + 1; y++) S.map.push(Array.from({ length: cols }, () => {
      if (!y) return null; if (y > DEEP) return { k: 'end' }; const r = Math.random(), can = mine.filter(i => y >= GEMS[i].d && y < GEMS[i].d + reach);
      const t = { k: r < Math.min(.34, y * .016) ? 'stone' : y > 20 && r < .5 ? 'hard' : 'dirt', v: Math.min(2, Math.floor(y / 14)) }; if (t.k !== 'dirt') t.v = 0;
      const q = Math.random(); if (q < .13) t.gem = Math.random() < .35 ? can[can.length - 1] : pick(can); else if (q < .185) t.berry = true; else if (q < .19) t.odd = rand(ODD.length);
      else if (y > 2 && Math.random() < { grotto: .05, star: .028 }[pl.id]) { t.k = pl.id === 'star' ? 'star' : 'puff'; t.v = Math.min(2, Math.floor(y / 14)); }
      return t;
    }));
    if (pl.id === 'frost') for (let i = 0; i < cols * 1.6; i++) { let x = rand(cols), y = 3 + rand(DEEP - 9); const d = Math.random() < .55 ? [0, 1] : [Math.random() < .5 ? 1 : -1, 0]; for (let n = 3 + rand(3); n--; x += d[0], y += d[1]) if (S.map[y][x]) S.map[y][x].k = 'ice'; }
    S.map[DEEP][S.chest = rand(cols)] = { k: 'chest' };
  },
  stats() { return [['bolt', S.cozy ? 'Endless' : S.e], ['coin', D().coins || 0], ['flag', 'Depth ' + S.y + ' of ' + DEEP]]; },
  cost: t => !t ? 0 : t.k === 'stone' ? Math.max(1, 3 - own('pick')) : t.k === 'hard' ? Math.max(1, 6 - own('pick')) : 1,

  /* ───────── Controls ───────── */
  key(k) { if (DIR[k]) this.go(DIR[k]); }, act(tap) { if (!tap) this.boom(); },
  boomAt: () => [W - 24, H - 24],                // the boom rock button
  tap(x, y, held) {
    const [a, b] = this.boomAt(); if (own('boom') && Math.abs(x - a) < 21 && Math.abs(y - b) < 21) { S.pressed = true; if (!held) this.boom(); return; } if (held && S.pressed) return; S.pressed = false;
    const dx = x - (S.fx * Z + this.left() + Z / 2), dy = y - this.py(S.fy) - Z / 2; if (Math.hypot(dx, dy) < 10) return; this.go(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
  },
  left: () => Math.floor((W - S.cols * Z) / 2), py: y => Math.round(y * Z - S.cam + 100),
  mid(x, y) { return [this.left() + x * Z + 15, this.py(y) + 15]; },

  /* ───────── Digging ───────── */
  go(d) {
    if (S.wait > 0 || Kit.state !== 'play') return; let x = S.x + d[0], y = S.y + d[1]; if (x < 0 || x >= S.cols || y < 0 || y > DEEP) return; const t = S.map[y][x];
    S.wait = .12; S.face = d[0] < 0 ? 'left' : d[0] ? 'right' : d[1] < 0 ? 'back' : 'front'; if (!S.cozy) S.e -= this.cost(t); S.x = x; S.y = y;
    if (!t) Sound.fx('step'); else { S.digs++; if (S.digs === 1) { D().trips++; Kit.put(); } this.clear(x, y); }
    if (t && t.k === 'ice') {                    // slide to the end of the ice
      let n = 0; while (S.map[y + d[1]] && (S.map[y + d[1]][x + d[0]] || {}).k === 'ice') { x += d[0]; y += d[1]; S.x = x; S.y = y; n++; this.clear(x, y); } if (n) { S.wait = .1 + n * .05; const [X, Y] = this.mid(x, y); say(X, Y - 18, 'Wheee!', '#d4f4ff'); sfx('slide'); }
    }
    if (t && t.k === 'puff') { sfx('puff'); this.blast(x, y, ['#ff8fb0', '#fff4f8', '#ffd0e0']); }
    if (t && t.k === 'star') { S.double = 9; sfx('star'); const [X, Y] = this.mid(x, y); say(X, Y - 20, 'Double coins!', '#ffe27a'); }
    if (t && S.double) S.double--;
    const m = own('magnet'); if (m) for (const [a, b] of m > 1 ? [[-1, 0], [1, 0], [0, 1], [0, -1]] : [[-1, 0], [1, 0]]) { const q = (S.map[S.y + b] || [])[S.x + a]; if (q && q.gem != null) { this.loot(q, S.x + a, S.y + b); q.gem = null; } }
    if (t && S.y > 1 && !S.mole && Math.random() < .005) this.golden();
    if (S.pl.id === 'mine') { if (S.y > D().deep) D().deep = S.y; } else if (S.y > deepIn(S.pl.id)) bag('deeps')[S.pl.id] = S.y;
    if (t && t.k === 'chest') {
      const v = S.cozy ? 25 : S.pl.chest, [X, Y] = this.mid(S.x, S.y); this.pay(v); D().chests++; if (S.pl.id !== 'mine') bag('won')[S.pl.id] = good(bag('won')[S.pl.id]) + 1;
      Kit.burst(X, Y, 60, ['#ffcf5e', '#fff', '#ff6f96', '#4f9cff'], { v: 170, life: 1.4 }); say(X, Y - 22, '+' + v); return Kit.over('You found the treasure!', true);
    }
    if (!S.cozy && S.e <= 0) { S.e = 0; Kit.over('Time for a nap!'); }
  },
  clear(x, y, quiet) {                           // breaks one block and picks up what was inside
    const t = S.map[y][x]; if (!t) return; const [X, Y] = this.mid(x, y), rock = t.k === 'stone' || t.k === 'hard', c = ramp(rock ? S.pl[t.k] : t.k === 'ice' ? '#a8e4f8' : S.pl.dirt[t.v || 0]); S.map[y][x] = null;
    if (!quiet) Sound.fx(rock ? 'stone' : 'dig'); Kit.burst(X, Y, quiet ? 5 : 10, [c[1], c[2], c[3]], { v: 70, g: 260 }); if (rock && !quiet) Kit.shake = 3; this.loot(t, x, y);
  },
  loot(t, x, y) {
    const [X, Y] = this.mid(x, y);
    if (t.gem != null) { const g = GEMS[t.gem], v = (S.cozy ? 1 : g.v) * (S.double ? 2 : 1), b = bag('gems'); S.found++; b[t.gem] = good(b[t.gem]) + 1; this.pay(v); Sound.fx('gem', t.gem % 6); say(X, Y - 10, b[t.gem] === 1 ? 'New! ' + g.n : '+' + v, g.c); Kit.burst(X, Y, 16, [g.c, '#fff'], { v: 100 }); }
    if (t.berry) { const n = 6 + own('jam') * 2; S.e += n; Sound.fx('pick'); say(X, Y - 10, S.cozy ? 'Yum!' : '+' + n + ' energy', '#9fb0ff'); }
    if (t.odd != null) { const o = ODD[t.odd], b = bag('odd'), first = !b[t.odd], v = S.cozy ? 2 : first ? 25 : 10; b[t.odd] = good(b[t.odd]) + 1; this.pay(v); sfx('silly'); say(X, Y - 14, o.n + '!', '#ffd0f0'); Kit.burst(X, Y, 20, ['#ffd0f0', '#fff', '#ffe27a'], { v: 90 }); }
  },
  blast(cx, cy, colors) { for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) { const t = (S.map[y] || [])[x]; if (t && t.k !== 'end' && t.k !== 'chest') this.clear(x, y, true); } const [X, Y] = this.mid(cx, cy); Kit.burst(X, Y, 40, colors, { v: 130, g: 60 }); },
  boom() {
    if (Kit.state !== 'play' || !own('boom')) return; const [a, b] = this.boomAt();
    if (!S.booms) { say(a - 20, b - 30, 'None left', '#fff'); return Sound.fx('step'); } if (!S.y) { say(a - 20, b - 30, 'Dig first', '#fff'); return Sound.fx('step'); }
    S.booms--; sfx('boom'); this.blast(S.x, S.y, ['#ffcf5e', '#ff9a3c', '#fff', '#a89ac8']); Kit.shake = 5; say(...this.mid(S.x, S.y), 'Boom!');
  },
  golden() {                                     // the rare surprise
    S.mole = { x: S.x, y: S.y, t: 3, s: pick(['Boop!', 'Wrong tunnel!', 'Got any tea?', 'Shiny day!', 'Nice hat!']) }; D().moles++; const v = S.cozy ? 5 : 40; this.pay(v); if (!S.cozy) S.e += 5; sfx('silly'); const [X, Y] = this.mid(S.x, S.y); Kit.burst(X, Y, 40, ['#ffcf5e', '#fff3a8', '#fff'], { v: 120, life: 1.2 }); say(X, Y - 46, 'Golden mole! +' + v);
  },
  pay(v) { Kit.score += v; D().coins += v; Kit.put(); }, result: () => S.cozy ? S.found : Kit.score,
  overNote() { const next = PLACES.find(p => !isOpen(p)), k = PLACES.find(p => isOpen(p) && p.id !== 'mine' && !deepIn(p.id)); return 'You found ' + many(S.found, 'gem') + ' and dug to ' + S.y + '. ' + (k ? k.n + ' is open! Visit it from Caves.' : next ? 'Dig to ' + next.open[1] + ' in ' + PLACES.find(p => p.id === next.open[0]).n + ' to open a new cave.' : 'Spend your coins in the tool shop!'); },
  step(dt) { S.wait -= dt; this.after(dt); if (Kit.mouse.down && S.wait < -.12) this.tap(Kit.mouse.x, Kit.mouse.y, true); },
  after(dt) { const k = 1 - Math.exp(-dt * 16); S.fx = lerp(S.fx, S.x, k); S.fy = lerp(S.fy, S.y, k); S.cam = lerp(S.cam, Math.max(0, S.fy * Z - H * .32 + 40), 1 - Math.exp(-dt * 7)); if (S.mole && (S.mole.t -= dt) <= 0) S.mole = null; },

  // Little hints for the first three trips. They get fainter each time, then stop.
  hint() {
    const n = D().trips - (S.digs ? 1 : 0); if (S.cozy && !S.digs) return n > 2 ? '' : 'Endless energy. Explore!'; if (S.pl.tip && !deepIn(S.pl.id)) return S.pl.tip; if (n > 2) return '';
    if (!S.digs) return n ? n > 1 ? '' : 'Did you visit the tool shop?' : 'Tap next to you to dig!'; if (S.cozy) return ''; if (S.e < S.max * .45 && S.e > 8) return 'Blue berries give energy'; if (S.digs < 12) return n ? 'Stone costs more energy' : 'Dig to the shiny gems!'; return '';
  },

  /* ───────── Painting ───────── */
  draw() {
    const L = this.left(), top = this.py(1), pl = S.pl, me = S.look; box(0, 0, W, H, pl.id === 'mine' ? '#1a1222' : mix(pl.wall[2], '#0a0818', .5));
    if (top > 0) {
      G.drawImage(skyArt(pl), 0, top - 130); G.drawImage(campArt(me.tent), 12, top - 58); glow(87, top - 18, 34 + Math.sin(T * 9) * 3, '#ff9a3c', .7);
      G.font = "8px 'Press Start 2P', monospace"; const s = campName(), w = Math.min(136, Math.ceil(G.measureText(s).width) + 14), x = W - w / 2 - 8; box(x - w / 2 + 8, top - 30, 4, 32, '#6b4438'); box(x + w / 2 - 12, top - 30, 4, 32, '#6b4438'); box(x - w / 2, top - 46, w, 18, '#6b4438'); box(x - w / 2 + 2, top - 44, w - 4, 14, '#c98a56'); box(x - w / 2 + 2, top - 44, w - 4, 2, '#e8b078'); label(s, x, top - 36, '#fff6e0');
      G.drawImage(turfArt(pl), 0, top - 5);
    }
    for (let y = Math.max(1, Math.floor((S.cam - 100) / Z)); y <= DEEP + 1 && this.py(y) < H; y++) for (let x = -1; x <= S.cols; x++) {
      const X = L + x * Z, Y = this.py(y), t = x < 0 || x >= S.cols ? { k: 'end' } : S.map[y][x]; if (!t) { box(X, Y, Z, Z, pl.wall[Math.min(2, Math.floor(y / 14))]); box(X + (x * 7 + y * 5) % 22, Y + (x * 11 + y * 3) % 24, 4, 2, '#ffffff10'); continue; }
      if (t.k === 'end') { G.drawImage(tileArt('hard', 0, pl), X, Y); box(X, Y, Z, Z, '#0008'); continue; } if (t.k === 'chest') { box(X, Y, Z, Z, pl.wall[2]); G.drawImage(chest(), X, Y + 1); continue; }
      G.drawImage(tileArt(t.k, t.v || 0, pl), X, Y); if (t.gem != null) { G.drawImage(gemArt(t.gem), X + 4, Y + 4); if ((T * 1.3 + x * .7 + y * .4) % 3 < .12) box(X + 9, Y + 8, 3, 3, '#fff'); } if (t.berry) G.drawImage(icon('berry'), X + 4, Y + 4); if (t.odd != null) G.drawImage(oddArt(t.odd), X + 3, Y + 3);
    }
    const [X, Y] = this.mid(S.fx, S.fy), light = 74 + own('lamp') * 26 + Math.sin(T * 7) * 2, deep = clamp((S.cam - 10) / 160, 0, .93);
    if (S.double) glow(X, Y, 34, '#ffe27a', .5);
    spr(mini(me, S.face, S.wait > 0 ? 1 + rand(3) : 0), X, Y); spr(hatArt(me.hat), X, Y - 17);
    if (S.mole) { const m = S.mole, [a, b] = this.mid(m.x, m.y), up = Math.min(1, (3 - m.t) * 4, m.t * 4), side = m.x > S.cols / 2 ? -34 : 34; spr(mole(), a + side, b + 4 - up * 10 - (CALM ? 0 : Math.abs(Math.sin(T * 6)) * 4), { a: clamp(up, 0, 1) }); }
    if (deep > 0) { const lights = [[X, Y, light]]; if (S.mole) lights.push([X, Y, 90]); S.map.forEach((row, y) => { const Q = this.py(y); if (Q > -30 && Q < H + 30) row.forEach((t, x) => { if (t && (t.gem != null || t.odd != null || t.k === 'chest' || t.k === 'star')) lights.push([L + x * Z + 15, Q + 15, t.k === 'chest' ? 70 : 20, .55]); }); }); if (top > -60) lights.push([W / 2, top - 60, W * .7]); G.globalAlpha = deep; darkness('#0d0816', lights); G.globalAlpha = 1; }
    glow(X, Y - 12, 30, '#ffdf8a', .12);
    if (S.mole) { const [a, b] = this.mid(S.mole.x, S.mole.y); label(S.mole.s, clamp(a, 60, W - 60), b - 30, '#fff3a8'); }
    if (Kit.state === 'title' || Kit.state === 'popup') return;
    if (own('compass') && S.y < DEEP) { const a = Math.atan2(DEEP - S.y, S.chest - S.x), x = X + Math.cos(a) * 30, y = Y + Math.sin(a) * 30, q = (r, w) => [x + Math.cos(a + w) * r, y + Math.sin(a + w) * r]; for (const [k, c] of [[9, '#3a2030'], [7, '#ffcf5e']]) { G.fillStyle = c; G.beginPath(); G.moveTo(...q(k, 0)); G.lineTo(...q(k, 2.4)); G.lineTo(...q(k, -2.4)); G.fill(); } }
    if (own('boom')) { const [a, b] = this.boomAt(); box(a - 19, b - 19, 38, 38, S.booms ? '#ffc861' : '#6b4a5c'); box(a - 17, b - 17, 34, 34, '#33223a'); G.globalAlpha = S.booms ? 1 : .4; spr(icon('boom'), a - 3, b - 3); G.globalAlpha = 1; label(String(S.booms), a + 10, b + 10); }
    if (S.double) label('Double coins: ' + S.double, W / 2, 30, '#ffe27a');
    if (Kit.state !== 'play') return; if (!S.cozy && S.e <= 8) return label('Low energy!', W / 2, 14, CALM || Math.floor(T * 3) % 2 ? '#ff8fa8' : '#fff');
    const h = this.hint(); if (h && !S.double) { const w = h.length * 8 + 14; G.globalAlpha = clamp(1.1 - (D().trips - (S.digs ? 1 : 0)) * .15, .6, 1); box(W / 2 - w / 2, 6, w, 18, '#6b4a5c'); box(W / 2 - w / 2 + 2, 8, w - 4, 14, '#33223a'); label(h, W / 2, 15, '#fff6e0'); G.globalAlpha = 1; }
  },
};

// Floating words that never hang off the edge of the screen
function say(x, y, s, c) { const w = s.length * 4 + 4; Kit.float(clamp(x, w, W - w), y, s, c); }

/* ───────── This game's own sounds ───────── */
function sfx(k) {
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime, N = (f, d, len, v, ty, f2, e) => Sound.tone('sound', f, t + d, len, v, ty, f2, e);
  ({ boom: () => { N(150, 0, .4, .2, 'sine', 40); Sound.hiss('sound', t, .35, .25, 300); }, puff: () => { N(300, 0, .16, .12, 'sine', 900); Sound.hiss('sound', t + .05, .3, .12, 1200); }, slide: () => { N(900, 0, .4, .05, 'sine', 1900, true); Sound.hiss('sound', t, .35, .05, 4200); },
    star: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => N(f, i * .06, .35, .05, 'triangle', f, true)), silly: () => { N(700, 0, .1, .08, 'triangle', 1100); N(500, .12, .1, .08, 'triangle', 900); N(900, .24, .2, .07, 'triangle', 1500, true); } })[k]();
}

/* ───────── The pages: caves, shop, treasure book and miner ───────── */
function page(title, nodes) {                    // like Kit.popup, but stays at the same spot when you buy or pick something
  const m = $('menu'), same = Kit.state === 'popup' && m.dataset.page === title, y = m.scrollTop, focus = same && document.activeElement ? document.activeElement.dataset.f : ''; Kit.popup(title, nodes); m.dataset.page = title;
  if (same) { const b = focus && [...m.querySelectorAll('[data-f]')].find(q => q.dataset.f === focus && !q.disabled); if (b) b.focus({ preventScroll: true }); m.scrollTop = y; }
}
const key = (e, f) => { e.dataset.f = f; return e; };
const purse = () => el('p', {}, 'You have ' + many(D().coins, 'coin') + '.');
const card = (p, name, text, side, off) => el('div', { className: 'item' + (off ? ' no' : '') }, p, el('div', {}, el('b', {}, name), ...[text].flat()), side);
function buy(cost, give) { if (D().coins < cost) return; D().coins -= cost; give(); Kit.put(); Sound.fx('buy'); }
function shop() {
  fix(); page('Tool shop', [purse(), el('div', { className: 'list' }, ...TOOLS.map(t => {
    const n = own(t.k), c = t.cost[n], one = t.cost.length === 1; return card(pic(icon(t.icon), 44), t.n + (one ? '' : c == null ? ' level ' + n : ' level ' + (n + 1)), Array.isArray(t.t) ? t.t[Math.min(n, 1)] : t.t, key(el('button', { disabled: c == null || D().coins < c, onclick: () => { buy(c, () => { bag('tools')[t.k] = n + 1; }); shop(); } }, c == null ? one ? 'Got it!' : 'Best one!' : c + ' coins'), t.k));
  }))]);
}
function caves() {
  fix(); const now = place(); page('Caves', [el('p', {}, 'Every cave has its own gems and a treasure at the bottom.'), el('div', { className: 'list' }, ...PLACES.map(p => {
    const open = isOpen(p), here = p === now, best = D().best[p.id === 'mine' ? 'play' : 'play-' + p.id], n = chestsIn(p.id);
    const text = open ? [p.t, deepIn(p.id) ? 'Deepest dig: ' + deepIn(p.id) + '.' : 'You have not dug here yet.', best ? 'Best: ' + best + ' coins.' : '', n ? 'Treasures: ' + n + '.' : ''].filter(Boolean).join(' ') : 'Dig to depth ' + p.open[1] + ' in ' + (isOpen(PLACES.find(q => q.id === p.open[0])) ? PLACES.find(q => q.id === p.open[0]).n : 'the cave before it') + ' to open it.';
    return card(pic(open ? postcard(p) : icon('lock'), open ? 72 : 48), open ? p.n : '???', [text, open ? el('br') : '', open ? key(el('button', { disabled: here, onclick: () => { D().place = p.id; Kit.put(); Sound.fx('good'); caves(); } }, here ? 'You are here' : 'Go here'), p.id) : ''], null, !open);
  }))]);
}
function book() {
  fix(); const g = bag('gems'), o = bag('odd'), have = GEMS.filter((_, i) => good(g[i])).length, odd = ODD.filter((_, i) => good(o[i])).length;
  page('Treasure book', [el('p', {}, 'You have found ' + have + ' of ' + GEMS.length + ' gems and ' + odd + ' of ' + ODD.length + ' silly things.'),
    ...PLACES.flatMap(p => [el('h2', {}, isOpen(p) ? p.n : 'Hidden cave'), el('div', { className: 'list' }, ...gemsOf(p.id).map(i => { const n = good(g[i]); return card(pic(n ? gemArt(i) : icon('lock'), 44), n ? GEMS[i].n : '???', n ? 'Found ' + n + ', worth ' + GEMS[i].v : isOpen(p) ? 'Look around depth ' + GEMS[i].d : 'Open this cave first', null, !n); }))]),
    el('h2', {}, 'Silly things'), el('div', { className: 'list' }, ...ODD.map((q, i) => { const n = good(o[i]); return card(pic(n ? oddArt(i) : icon('lock'), 44), n ? q.n : '???', n ? q.t + ' Found ' + n + '.' : 'Buried somewhere, in any cave', null, !n); }), card(pic(D().moles ? mole() : icon('lock'), 48), D().moles ? 'Golden mole' : '???', D().moles ? 'Met ' + many(D().moles, 'time') + '. Very shiny, a bit lost.' : 'A rare visitor. Keep digging!', null, !D().moles))]);
}
// The name box. The name is only saved on this device.
function nameBox(title, now, ready, save) {
  const i = el('input', { className: 'name', type: 'text', maxLength: 14, value: now === ready ? '' : now, placeholder: ready, ariaLabel: title, autocomplete: 'off', spellcheck: false }); for (const k of ['keydown', 'keyup']) i.addEventListener(k, e => { e.stopPropagation(); if (k === 'keydown' && e.key === 'Enter') i.blur(); });
  i.addEventListener('input', () => { save(tidy(i.value)); Kit.put(); }); return [el('h2', {}, title), i, el('p', {}, 'Use a made-up name, not your real one.')];
}
function dress() {
  fix(); const l = look(), L = bag('look'), set = (k, v) => { L[k] = v; Kit.put(); Sound.fx('click'); dress(); };
  const picks = (k, list, draw, name) => el('div', { className: 'row picks' }, ...list.map((v, i) => { const b = key(el('button', { title: name(v, i), ariaLabel: name(v, i), onclick: () => set(k, v) }, draw(v)), k + i); b.setAttribute('aria-pressed', l[k] === v); return b; }));
  const sw = c => { const s = el('span', { className: 'swatch' }); s.style.background = c; return s; };
  const me = art('me' + [l.animal, l.fur, l.scarf, l.hat.id], 34, 42, p => { p.g.drawImage(mini(l), 3, 12); p.g.drawImage(hatArt(l.hat), 4, -1); });
  page('My miner', [pic(me, 102), purse(), el('h2', {}, 'Animal'), picks('animal', ANIMALS, a => pic(mini({ ...l, animal: a }), 42), a => a), el('h2', {}, 'Fur'), picks('fur', COATS, sw, (_, i) => 'Fur color ' + (i + 1)), el('h2', {}, 'Scarf'), picks('scarf', SCARVES, sw, (_, i) => 'Scarf color ' + (i + 1)),
    el('h2', {}, 'Hats'), el('div', { className: 'list' }, ...HATS_M.map(h => { const have = hasHat(h), on = l.hat === h; return card(pic(hatArt(h), 52), h.n, have ? 'Yours' : many(h.cost, 'coin'), key(el('button', { disabled: on || !have && D().coins < h.cost, onclick: () => { if (!have) buy(h.cost, () => { bag('hats')[h.id] = true; }); set('hat', h.id); } }, on ? 'Wearing it' : have ? 'Wear it' : 'Buy it'), 'hat' + h.id)); })),
    el('h2', {}, 'Tent'), picks('tent', TENTS, sw, (_, i) => 'Tent color ' + (i + 1)), ...nameBox('Name your camp', campName(), 'Biscuit Camp', v => { D().camp = v; })]);
}
Kit.run(game);
