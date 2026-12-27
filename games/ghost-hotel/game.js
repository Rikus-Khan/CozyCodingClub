'use strict';
/* Friendly Ghost Hotel, part 3: the game.
   Hotel Nights: ghosts check in one at a time. Read the clue, pick a room, and bring room service.
   Full House: a puzzle with no clock. Find a room for everyone so that nobody is grumpy. */
const D = () => Kit.data, num = (v, a, b) => clamp(Math.floor(+v || 0), a, b);
const tonight = () => num(D().night || 1, 1, 9999), floors = () => num(D().floors || 2, 2, 5), sofa = () => num(D().sofa, 0, 3), money = () => num(D().coins, 0, 1e9);
const bag = k => (D()[k] && typeof D()[k] === 'object' && !Array.isArray(D()[k]) ? D()[k] : D()[k] = {});      // a saved list that might not exist yet
const owns = (slot, o) => !o.cost || !!bag('own')[slot + ':' + o.id], items = () => ITEMS.filter(o => owns('item', o));
const wear = slot => { const list = { paint: PAINTS, roof: ROOFS, helper: HELPERS }[slot], o = find(list, bag('wear')[slot]); return owns(slot, o) ? o : list[0]; };
const earn = n => { D().coins = money() + n; if (S && !S.puzzle) S.earned = (S.earned || 0) + n; Kit.put(); };
const kindsFor = n => Object.keys(KINDS).filter(k => KINDS[k].from <= n), party = () => tonight() % 5 === 0;
const many = (n, s) => n + ' ' + s + (n === 1 ? '' : 's');

/* ───────── This game's own sounds ───────── */
function sfx(k, n = 0) {
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime, N = (f, d, len, v, ty, f2, e) => Sound.tone('sound', f, t + d, len, v, ty, f2, e);
  ({ woo: () => { const p = 1 + n * .07; N(330 * p, 0, .28, .07, 'sine', 560 * p, true); N(560 * p, .25, .4, .07, 'sine', 380 * p, true); },
    ding: () => { N(1568, 0, .5, .08, 'sine', undefined, true); N(2349, .01, .35, .035); }, call: () => { N(1175, 0, .16, .05, 'triangle'); N(1480, .13, .24, .05, 'triangle'); },
    pout: () => { N(300, 0, .16, .09, 'triangle', 220); N(230, .17, .28, .09, 'triangle', 150); }, giggle: () => { for (let i = 0; i < 5; i++) N(680 + (i % 2) * 130 + i * 24, i * .07, .07, .06, 'triangle'); },
    bye: () => { N(520, 0, .5, .05, 'sine', 940, true); }, pop: () => N(420 + n * 50, 0, .08, .08, 'triangle', 760 + n * 50) })[k]();
}

/* ───────── The rules ─────────
   why() says what is wrong with a room for a guest. An empty answer means the room is perfect. */
function why(g, i, occ, fl) {
  const r = ROOMS[i], next = touching(i, fl).map(j => occ[j]).filter(o => o && o !== g);
  if (!g.want.includes(r.theme)) return 'theme';
  if (g.x === 'top' && r.f !== fl - 1 || g.x === 'low' && r.f !== 0 || g.x === 'mid' && r.c !== 1 || g.x === 'edge' && r.c === 1) return 'x';
  if (g.x === 'quiet' && next.length || g.x === 'lonely' && !next.length || g.x === 'buddy' && !next.some(o => o.kind === g.pal)) return 'x';
  if (next.some(o => o.kind === KINDS[g.kind].foe)) return 'foe';
  if (next.some(o => o.x === 'quiet')) return 'hush'; return '';
}
function grump(g, i, occ, fl) {                  // the same answer, but in the ghost's own words
  const w = why(g, i, occ, fl), foe = KINDS[g.kind].foe;
  return w === 'theme' ? TOO[ROOMS[i].theme] : w === 'x' ? EXTRA[g.x].no(g.pal) : w === 'foe' ? cap(the(foe)) + ' ' + KINDS[foe].bug + '!' : w === 'hush' ? 'Shh! ' + cap(the((touching(i, fl).map(j => occ[j]).find(o => o && o.x === 'quiet') || g).kind)) + ' wants quiet.' : '';
}
// Makes a guest whose clues are all true for room i, so there is always at least one perfect room
function makeGuest(kind, i, occ, fl, type, extra, rnd) {
  const r = ROOMS[i], all = [...new Set(PLAN.slice(0, fl * COLS))], others = all.filter(t => t !== r.theme), any = a => a[Math.floor(rnd() * a.length)], g = { kind, want: [r.theme], say: any(WISH[r.theme]) };
  if (type === 'two') { const b = any(others); g.want = rnd() < .5 ? [r.theme, b] : [b, r.theme]; g.say = two(...g.want); }
  if (type === 'not') { const b = any(others); g.want = all.filter(t => t !== b); g.say = never(b); }
  if (extra) {
    const next = touching(i, fl).map(j => occ[j]).filter(o => o && o.kind !== kind), can = [r.c === 1 ? 'mid' : 'edge']; if (r.f === fl - 1) can.push('top'); if (!r.f) can.push('low'); if (next.length) { can.push('lonely', 'buddy', 'buddy'); g.pal = any(next).kind; } else if (fl > 2) can.push('quiet', 'quiet');
    g.x = any(can); if (g.x !== 'buddy') delete g.pal;
  }
  return g;
}

/* ───────── Full House puzzles ─────────
   Each level: floors, guests, how many have a second hint, how many answers are allowed, and the lucky number that builds it. */
const LEVELS = [[2, 2, 0, 9], [2, 3, 0, 4], [2, 3, 0, 1], [2, 4, 1, 2], [2, 4, 1, 1], [3, 4, 1, 1], [3, 4, 2, 1], [3, 5, 1, 1], [3, 5, 2, 1], [3, 5, 2, 1], [4, 5, 2, 1], [4, 5, 3, 1], [4, 6, 2, 1], [4, 6, 3, 1], [4, 6, 3, 1], [4, 6, 4, 1], [5, 6, 3, 1], [5, 6, 4, 1], [5, 7, 3, 1], [5, 7, 4, 1], [5, 7, 4, 1], [5, 8, 4, 1], [5, 8, 5, 1], [5, 8, 6, 1]];
const LUCKY = [0, 0, 2, 5, 3, 34, 12, 6, 14, 27, 38, 10, 15, 11, 60, 0, 55, 11, 325, 84, 46, 1, 163, 154];
function answers(list, fl, stop = 99, themeOnly = false) {   // counts every way to make all the guests happy
  let n = 0; const occ = [], order = list.map((g, k) => k).sort((a, b) => list[a].want.length - list[b].want.length);
  const go = k => { if (n >= stop) return; if (k === order.length) { if (themeOnly || occ.every((g, i) => !g || !why(g, i, occ, fl))) n++; return; } const g = list[order[k]]; for (let i = 0; i < fl * COLS; i++) { if (occ[i] || !g.want.includes(ROOMS[i].theme)) continue; const foe = KINDS[g.kind].foe; if (!themeOnly && (g.x === 'top' && ROOMS[i].f !== fl - 1 || g.x === 'low' && ROOMS[i].f || g.x === 'mid' && ROOMS[i].c !== 1 || g.x === 'edge' && ROOMS[i].c === 1 || touching(i, fl).some(j => occ[j] && occ[j].kind === foe))) continue; occ[i] = g; go(k + 1); occ[i] = null; } };
  go(0); return n;
}
function buildLevel(L, lucky) {
  const [fl, n, ex, most] = LEVELS[L], rnd = seeded(L * 7919 + lucky * 131 + 5), occ = [], kinds = [], names = Object.keys(KINDS);
  while (kinds.length < n) { const k = names[Math.floor(rnd() * names.length)]; if (kinds.includes(k)) continue; kinds.push(k); if (kinds.length < n && rnd() < .8 && !kinds.includes(KINDS[k].foe)) kinds.push(KINDS[k].foe); }
  const spots = kinds.map(k => { for (let t = 0; t < 60; t++) { const i = Math.floor(rnd() * fl * COLS); if (!occ[i] && !touching(i, fl).some(j => occ[j] && occ[j].kind === KINDS[k].foe)) { occ[i] = { kind: k }; return i; } } return -1; });
  if (spots.includes(-1)) return null;
  const list = kinds.map((k, a) => { const t = rnd(); return makeGuest(k, spots[a], occ, fl, L < 3 ? 'one' : t < .6 ? 'one' : t < .85 ? 'two' : 'not', a < ex, rnd); });
  const c = answers(list, fl, most + 1); if (!c || c > most || L > 1 && answers(list, fl, c + 3, true) < c + 3) return null; return list.sort((a, b) => a.kind < b.kind ? -1 : 1);
}
function level(L) { for (let k = LUCKY[L] || 0; ; k++) { const g = buildLevel(L, k); if (g) return g; } }
const solved = () => LEVELS.filter((_, i) => bag('puz')[i]).length, nextLevel = () => { const i = LEVELS.findIndex((_, i) => !bag('puz')[i]); return i < 0 ? 0 : i; };
let chosen = null;                                // the puzzle picked from the list

const game = {
  id: 'ghost-hotel', title: 'Friendly Ghost Hotel', about: 'Silly ghosts are checking in! Read their clues and find each one the perfect room.',
  how: 'Tap a room to check a ghost in. Tap a snack, then the room that wants it. Keys: arrows and Space, or 1 to 6 for snacks.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Give every ghost a room they love.'],
    ['Hotel Nights', 'Read the clue, then tap the best room. When a ghost wants something, tap the snack, then their room.'],
    ['Hearts', 'Ghosts float away if they wait too long, and that costs a heart. You have 3 each night.'],
    ['Full House', 'A puzzle with no clock. Some ghosts do not get along, so keep them apart. Ring the bell when everyone is in.'],
    ['Good to know', 'Spend coins in the Hotel shop on new floors and more. Keys: arrows and Space, or 1 to 6 for snacks.'],
  ],
  bestText: (b, id) => id === 'hotel' ? 'Night ' + b : b + ' of ' + LEVELS.length + ' solved',
  modes: [{ id: 'hotel', label: 'Hotel Nights', get note() { return 'Start night ' + tonight(); } }, { id: 'puzzle', label: 'Full House', get note() { return 'Puzzle ' + (nextLevel() + 1) + ', no clock'; } }],
  menu: [{ label: 'Hotel shop', go: () => shop('hotel') }, { label: 'Pick a puzzle', go: () => puzzles() }, { label: 'Guest book', go: () => guestBook() }],
  colors: { deep: '#221a44', panel: '#372a66', line: '#7a64b8', accent: '#ffd98a' }, place: 'forest',
  music: { step: .25, per: 6, busy: .42, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [38, 57, 62, 65], [40, 56, 59, 64], [45, 60, 64, 69], [43, 59, 62, 67], [41, 57, 60, 65], [40, 56, 62, 64]], scale: [69, 71, 72, 74, 76, 77, 80, 81] },
  repeat: true,
  icon(p) { sky(p, ['#241a5c', '#6a3f98', '#e07aa0'], 0, 42, 42); p.ball(33, 9, 6, 6, '#ffedb8', .5); p.rect(3, 32, 36, 10, '#7a5aa8').rect(3, 32, 36, 2, '#ffd27a'); for (const x of [7, 18, 29]) p.rect(x, 36, 6, 6, '#ffe28a'); p.g.drawImage(ghostArt('plain', .85, 'happy'), 2, -4); },

  /* ───────── Starting ───────── */
  init(mode) {
    const puzzle = mode === 'puzzle';
    S = { puzzle, t: 0, hearts: 3, occ: [], leaving: [], trays: [], cur: { f: 0, c: 0 }, keys: false, hover: null, held: null, hurt: 0, emo: null, emoT: 3, party: !puzzle && party(), msg: '', msgT: 0, fl: floors() };
    if (puzzle) { const L = chosen == null ? nextLevel() : chosen; Object.assign(S, { L, fl: LEVELS[L][0], list: level(L), sel: 0, tries: 0 }); }
    else Object.assign(S, { n: 0, total: Math.min(13, 4 + tonight()), earned: 0, wrong: 0, streak: 0, served: 0, asked: 0, ringT: 5, g: null });
    // The picture behind the title: a few guests who already moved in. They leave when the game starts.
    S.demo = true; ['cat', 'wizard', 'chef', 'pup'].forEach((k, a) => { S.occ[[0, 2, 4, 5][a]] = { kind: k, want: [] }; });
  },
  // Where everything goes. Tall phone screens get their own layout.
  at() {
    const fl = S.fl, t = tall(), h = Math.min(t ? 62 : 56, Math.floor((t ? 218 : 182) / fl));
    return t ? { bx: 9, bw: 84, by: 262, h, gx: 42, gy: 322, bub: [84, 272, 180, 112], tray: 407, msg: [135, 396, 262] } : { bx: 180, bw: 96, by: 224, h, gx: 52, gy: 174, bub: [5, 26, 164, 112], tray: 228, msg: [86, 248, 164] };
  },
  room(i) { const A = this.at(), r = ROOMS[i]; return { x: A.bx + r.c * A.bw, y: A.by - (r.f + 1) * A.h, w: A.bw, h: A.h, cx: A.bx + (r.c + .5) * A.bw, foot: A.by - r.f * A.h - 3 }; },
  slots() { const n = S.puzzle ? S.list.length + 1 : items().length, w = tall() ? Math.min(44, Math.floor(264 / n)) : Math.min(46, Math.floor(294 / n)), x0 = tall() ? (W - n * w) / 2 : 177 + (294 - n * w) / 2; return Array.from({ length: n }, (_, i) => ({ x: x0 + i * w, y: this.at().tray, w, h: 40 })); },
  size() { return clamp((this.at().h - 5) / 44, .7, 1.15); },
  stats() {
    if (S.puzzle) return [['coin', money() + ' coins'], ['ghost', 'Puzzle ' + (S.L + 1)], ['flag', S.occ.filter(Boolean).length + ' of ' + S.list.length + ' in']];
    return [['coin', money() + ' coins'], ['moon', 'Night ' + tonight()], ['ghost', S.total - S.n + ' to come']];
  },
  tell(s, t = 3) { S.msg = s; S.msgT = t; },

  /* ───────── Guests arriving and leaving (Hotel Nights) ───────── */
  leave(i) { const g = S.occ[i], r = this.room(i); if (!g) return; S.occ[i] = null; S.leaving.push({ kind: g.kind, gold: g.gold, x: r.cx, y: r.foot - 16, t: 0 }); sfx('bye'); },
  nextGuest() {
    const N = tonight(), rooms = S.fl * COLS, keep = Math.min(rooms - 2, 8), book = kindsFor(N), full = () => S.occ.filter(Boolean).length, oldest = () => { let b = -1; S.occ.forEach((g, i) => { if (g && (b < 0 || !!g.req < !!S.occ[b].req || !!g.req === !!S.occ[b].req && g.n < S.occ[b].n)) b = i; }); return b; };
    S.occ.forEach((g, i) => { if (g && --g.stay <= 0 && !g.req) this.leave(i); }); while (full() >= Math.min(keep, book.length - 1)) this.leave(oldest());
    let best = null;
    while (!best) {                               // try lots of guests and keep the most interesting one that has a perfect room
      const inside = S.occ.filter(Boolean).map(g => g.kind); let kinds = book.filter(k => !inside.includes(k) && k !== S.last);
      if (N === 2 && S.n === 1 && kinds.includes('cat')) kinds = ['cat']; if (N === 2 && S.n === 2 && kinds.includes('pup')) kinds = ['pup']; if (N === 2 && !S.n) kinds = kinds.filter(k => k !== 'cat' && k !== 'pup');
      for (let t = 0; t < 70 && kinds.length; t++) {
        const free = ROOMS.slice(0, rooms).filter(r => !S.occ[r.i]).map(r => r.i), i = pick(free), kind = pick(kinds), q = Math.random(), type = N > 3 && q < .14 ? 'not' : N > 2 && q < .34 ? 'two' : 'one';
        const g = makeGuest(kind, i, S.occ, S.fl, type, N > 2 && Math.random() < Math.min(.65, .2 + N * .05), Math.random); if (why(g, i, S.occ, S.fl)) continue;
        const good = free.filter(j => !why(g, j, S.occ, S.fl)).length, trap = free.filter(j => g.want.includes(ROOMS[j].theme)).length - good, met = inside.includes(KINDS[kind].foe);
        const v = Math.random() * 3 + (N > 1 ? Math.min(2, trap) * 1.3 + (met ? 1.2 : 0) : 0) + (good === 1 ? N < 3 && S.n ? 3 : .6 : 0) - (g.say === S.lastSay ? 9 : 0); if (!best || v > best.v) best = { g, v };
      }
      if (!best) this.leave(oldest());
    }
    const g = best.g; S.last = g.kind; S.lastSay = g.say; g.n = S.n; g.stay = 4 + rand(4); g.gold = N > 1 && Math.random() < .08; g.tries = 0; g.most = g.wait = Math.max(28, (N === 1 ? 70 : 54 - N * 1.6)) + sofa() * 6; g.ph = 'in'; g.pt = 0; S.g = g; sfx(g.gold ? 'giggle' : 'woo', rand(6)); if (g.gold) Sound.fx('gem');
  },
  fits() { const g = S.g; return g ? ROOMS.slice(0, S.fl * COLS).filter(r => !S.occ[r.i] && !why(g, r.i, S.occ, S.fl)).map(r => r.i) : []; },
  checkIn(i) {
    const g = S.g; if (!g || g.ph !== 'desk' || S.occ[i]) return; g.ph = 'fly'; g.pt = 0; g.to = i; Sound.fx('jump', 1);
  },
  settle() {                                      // the ghost has floated to the room. Do they like it?
    const g = S.g, i = g.to, r = this.room(i), w = why(g, i, S.occ, S.fl);
    if (w) { g.ph = 'pout'; g.pt = 0; g.tries++; g.wait -= g.most * .36; S.wrong++; S.streak = 0; g.tell = w === 'theme'; g.no = grump(g, i, S.occ, S.fl); sfx('pout'); if (S.wrong === 4) this.tell('Slow down and read the clue!', 4); if (!CALM) Kit.shake = 3; return; }
    g.ph = 'home'; S.occ[i] = g; S.g = null; S.n++; g.happy = 2; S.streak++; const met = bag('met'); met[g.kind] = num(met[g.kind], 0, 1e6) + 1;
    let pay = 4 + (g.tries ? 0 : 2) + (g.wait > g.most * .5 ? 2 : 0) + (g.x ? 2 : 0) + (S.streak % 3 === 0 ? 3 : 0); if (g.gold) pay *= 3; earn(pay); Kit.score += pay;
    Sound.fx('perfect', Math.min(7, S.streak - 1)); sfx('giggle'); Kit.burst(r.cx, r.y + r.h / 2, 18, ['#ffe66d', '#fff', '#ffb0d4', '#c0a8ff'], { up: 30 }); Kit.float(r.cx, r.y + 6, '+' + pay); if (S.streak % 3 === 0) this.tell(S.streak + ' in a row! Bonus tip!'); else if (g.gold) this.tell('A golden guest! Triple tip!');
    S.gap = .5;
  },
  giveUp() { const g = S.g, A = this.at(); S.hearts--; S.hurt = 1; S.streak = 0; S.leaving.push({ kind: g.kind, x: A.gx, y: A.gy, t: 0, sad: true }); S.g = null; S.n++; S.gap = 1.2; sfx('pout'); Sound.fx('bad'); this.tell(cap(the(g.kind)) + ' floated away!'); if (S.hearts <= 0) { S.ended = true; D().best.hotel = Math.max(num(D().best.hotel, 0, 9999), tonight()); Kit.put(); Kit.over('Closing early tonight!'); } },

  /* ───────── Room service ───────── */
  ring() {
    const max = S.party ? 3 : tonight() < 3 ? 1 : tonight() < 7 ? 2 : 3, busy = S.occ.filter(g => g && g.req).length, can = S.occ.filter(g => g && !g.req && !(g.happy > 0)); if (busy >= max || !can.length) return;
    const g = pick(can), it = pick(items()); g.req = { it, t: 30 - Math.min(10, tonight()) + (S.asked < 2 ? 15 : 0), riddle: tonight() > 3 && Math.random() < .5 ? pick(it.ask) : '' }; g.req.most = g.req.t; S.asked++; sfx('call');
  },
  deliver(i) {
    const g = S.occ[i], r = this.room(i); if (!g || !g.req) return this.tell(cap(the(g.kind)) + ' is happy as can be.'); if (!S.held) return this.tell(g.req.riddle ? cap(the(g.kind)) + ': ' + g.req.riddle : 'Pick up the ' + g.req.it.n.toLowerCase() + ' first!');
    const it = S.held, ok = it.id === g.req.it.id; S.held = null; S.trays.push({ it, i, ok, t: 0 }); Sound.fx('flip'); if (ok) { g.wasReq = g.req; g.req = null; g.happy = 1; }
  },
  arrive(o) {
    const g = S.occ[o.i], r = this.room(o.i); if (!g) return; if (!o.ok) { g.pout = 1.4; sfx('pout'); this.tell('Not that! ' + (g.req && g.req.riddle ? g.req.riddle : 'Look at the bubble.')); return; }
    let pay = o.it.tip + (g.wasReq && g.wasReq.riddle ? 2 : 0); if (S.party) pay *= 2; S.served++; g.happy = 2; earn(pay); Kit.score += pay; Kit.float(r.cx, r.y + 6, '+' + pay); Sound.fx('buy'); sfx('giggle'); Kit.burst(r.cx, r.y + r.h / 2, 12, ['#ff9ec0', '#fff', '#ffe66d'], { up: 30 });
  },

  /* ───────── Full House moves ───────── */
  put(i) {
    const o = S.occ[i], g = S.list[S.sel]; S.list.forEach(q => { q.no = ''; }); S.bad = false;
    if (o) { if (o === g) { S.occ[i] = null; sfx('bye'); } else { S.sel = S.list.indexOf(o); sfx('pop', S.sel); } return; }
    if (!g) return; const was = S.occ.indexOf(g); if (was >= 0) S.occ[was] = null; S.occ[i] = g; g.happy = .6; sfx('woo', S.sel % 6); const r = this.room(i); Kit.burst(r.cx, r.y + r.h / 2, 8, ['#fff', '#c0a8ff'], { v: 40 });
    const n = S.list.findIndex(q => !S.occ.includes(q)); if (n >= 0) S.sel = n;
  },
  bell() {
    if (S.won) return; sfx('ding'); if (S.list.some(g => !S.occ.includes(g))) return this.tell('Everyone needs a room first!'); S.tries++;
    let bad = 0; S.occ.forEach((g, i) => { if (!g) return; g.no = grump(g, i, S.occ, S.fl); if (g.no) { if (!bad++) S.sel = S.list.indexOf(g); } else g.happy = 2; });
    if (bad) { S.bad = true; sfx('pout'); return this.tell(many(bad, 'ghost') + (bad === 1 ? ' is' : ' are') + ' grumpy. Tap to see why.', 6); }
    S.won = 2.2; Sound.fx('win'); S.list.forEach(g => { g.happy = 9; }); for (const g of S.occ) if (g) { const r = this.room(S.occ.indexOf(g)); Kit.burst(r.cx, r.y + r.h / 2, 12, ['#ffe66d', '#fff', '#ff9ec0'], { up: 40 }); }
  },
  winPuzzle() {
    const stars = S.tries < 2 ? 3 : S.tries < 4 ? 2 : 1, p = bag('puz'), old = num(p[S.L], 0, 3), pay = Math.max(0, stars - old) * 5 + (old ? 0 : 10); p[S.L] = Math.max(old, stars); earn(pay); D().best.puzzle = solved(); Kit.put(); chosen = null; puzzleDone(S.L, stars, pay);
  },

  /* ───────── Taps and keys ───────── */
  where(x, y) { const t = this.slots().findIndex(s => x >= s.x && x < s.x + s.w && y >= s.y - 3 && y < s.y + s.h + 3); if (t >= 0) return { f: -1, c: t }; const A = this.at(), c = Math.floor((x - A.bx) / A.bw), f = Math.floor((A.by - y) / A.h); return c >= 0 && c < COLS && f >= 0 && f < S.fl ? { f, c } : null; },
  tap(x, y) { S.keys = false; const w = this.where(x, y); if (w) { S.cur = w; this.use(w); } },
  move(x, y) { S.hover = this.where(x, y); },
  act(finger) { if (!finger) { S.keys = true; this.use(S.cur); } },
  key(k) {
    const d = DIR[k], n = this.slots().length, c = S.cur; if (/^[1-9]$/.test(k)) { if (+k <= n) { this.use({ f: -1, c: +k - 1 }); } return; } if (k === 'b' && S.puzzle) return this.bell(); if (!d) return;
    S.keys = true; const row = c.f; if (row < 0) c.c = clamp(c.c + d[0], 0, n - 1); else c.c = clamp(c.c + d[0], 0, COLS - 1); c.f = clamp(row - d[1], -1, S.fl - 1);
    if (row < 0 && c.f >= 0) c.c = clamp(Math.floor(c.c / n * COLS), 0, COLS - 1); if (row >= 0 && c.f < 0) c.c = clamp(Math.round((c.c + .5) / COLS * n - .5), 0, n - 1); Sound.fx('click');
  },
  use(w) {
    if (S.demo || S.ended || S.won) return; const i = w.f * COLS + w.c;
    if (S.puzzle) { if (w.f >= 0) this.put(i); else if (w.c === S.list.length) this.bell(); else { S.sel = w.c; sfx('pop', w.c); } return; }
    if (w.f < 0) { const it = items()[w.c]; if (!it) return; S.held = S.held === it ? null : it; sfx('pop', w.c); return; }
    if (S.occ[i]) return this.deliver(i); if (S.held && !(S.g && S.g.ph === 'desk')) return this.tell('That room is empty!'); this.checkIn(i);
  },

  /* ───────── Every moment ───────── */
  step(dt) {
    if (S.demo) { S.demo = false; S.occ = []; S.gap = .2; chosen = null; }
    S.t += dt; S.msgT -= dt; if (S.puzzle) { if (S.won && (S.won -= dt) <= 0) this.winPuzzle(); else this.after(dt); return; }
    const g = S.g; if (g) {
      g.pt += dt; if (g.ph === 'in' && g.pt > .7) { g.ph = 'desk'; g.pt = 0; sfx('ding'); } else if (g.ph === 'fly' && g.pt > .5) this.settle(); else if (g.ph === 'pout' && g.pt > 1.5) { g.ph = 'back'; g.pt = 0; } else if (g.ph === 'back' && g.pt > .45) { g.ph = 'desk'; g.pt = 0; }
      if (S.g === g && g.ph === 'desk' && (g.wait -= dt) <= 0) { this.giveUp(); if (S.ended) return; }
    } else if ((S.gap -= dt) <= 0) {
      if (S.n < S.total) this.nextGuest();
      else if (!S.occ.some(o => o && o.req) && !S.trays.length) { S.bye = (S.bye || 0) + dt; const i = S.occ.findIndex(Boolean); if (S.bye > .6 && i >= 0) { S.bye = .35; this.leave(i); } else if (i < 0 && !S.leaving.length) return this.morning(); }
    }
    if (S.n < S.total) { if ((S.ringT -= dt) <= 0) { this.ring(); S.ringT = Math.max(4, (S.party ? 6 : 11) - tonight() * .3) + Math.random() * 3; } }
    for (const o of S.occ) if (o && o.req && (o.req.t -= dt) <= 0) { o.req = null; o.pout = 1.2; this.tell(cap(the(o.kind)) + ' went to sleep.'); }
    for (const o of S.trays) if ((o.t += dt / .55) >= 1) this.arrive(o); S.trays = S.trays.filter(o => o.t < 1);
    if ((S.emoT -= dt) <= 0) { const o = S.occ.filter(q => q && !q.req); S.emoT = 4 + Math.random() * 3; if (o.length) S.emo = { g: pick(o), t: 1.6 }; }
    this.after(dt);
  },
  after(dt) {
    S.hurt = Math.max(0, S.hurt - dt); if (S.emo && (S.emo.t -= dt) <= 0) S.emo = null; for (const g of S.occ) if (g) { g.happy = Math.max(0, (g.happy || 0) - dt); g.pout = Math.max(0, (g.pout || 0) - dt); }
    for (const l of S.leaving) l.t += dt; S.leaving = S.leaving.filter(l => l.t < 1.4);
  },
  morning() {
    if (S.wrong >= S.total) { S.ended = S.mixed = true; return Kit.over('What a mix-up!'); }   // tapping every room without reading doesn't count
    const N = tonight(), stars = S.hearts === 3 && S.wrong < 2 ? 3 : S.hearts > 1 ? 2 : 1, bonus = stars * 5, was = kindsFor(N); earn(bonus); D().night = N + 1; D().best.hotel = Math.max(num(D().best.hotel, 0, 9999), N + 1); Kit.put(); Sound.fx('win');
    nightDone({ N, stars, bonus, earned: S.earned, served: S.served, fresh: kindsFor(N + 1).filter(k => !was.includes(k)) });
  },
  result: () => S.puzzle ? solved() : tonight(),
  overNote: () => S.puzzle ? '' : (S.mixed ? 'Lots of ghosts saw the wrong room. Read each clue before you tap. ' : '') + 'You earned ' + (S.earned || 0) + ' coins and you keep them all. Try night ' + tonight() + ' again with 3 new hearts!',

  /* ───────── Painting the screen ───────── */
  text(s, x, y, w, color, align = 'left', go = true) {   // friendly round letters that wrap onto new lines
    G.font = "16px 'VT323', monospace"; G.textAlign = align; G.textBaseline = 'alphabetic'; G.fillStyle = color; let line = ''; const out = []; for (const q of s.split(' ')) { const t = line ? line + ' ' + q : q; if (G.measureText(t).width > w && line) { out.push(line); line = q; } else line = t; } out.push(line);
    if (go) out.forEach((l, i) => G.fillText(l, Math.round(x), Math.round(y + 10 + i * 12))); return out.length * 12;
  },
  // What the message line says. The first nights explain everything.
  hint() {
    if (S.msgT > 0) return S.msg; if (S.puzzle) return S.won ? 'Everyone is happy!' : S.list.every(g => S.occ.includes(g)) ? 'All in! Now ring the bell.' : S.L < 3 && !S.occ.some(Boolean) ? 'Tap a ghost below, then a room.' : S.L === 1 ? 'Pals who fight can\'t share a wall, floor or ceiling.' : S.L < 6 ? 'Tap a ghost in a room twice to take them out.' : 'Ring the bell when everyone is in.';
    const N = tonight(), g = S.g, r = S.occ.findIndex(o => o && o.req), desk = g && g.ph === 'desk'; if (S.held) return 'Take the ' + S.held.n.toLowerCase() + (r >= 0 ? ' to a ghost with a bubble.' : ' to a ghost who asks for it.');
    if (r >= 0) { const q = S.occ[r], late = S.occ.find(o => o && o.req && o.req.riddle); if (late) return cap(the(late.kind)) + ': ' + late.req.riddle; if (S.asked < 4 && N < 3) return cap(the(q.kind)) + ' wants a ' + q.req.it.n.toLowerCase() + '! Tap it below.'; }
    if (desk && S.n < 2 && N === 1) return 'Read the wish, then tap the glowing room!'; if (desk && N < 4 && S.occ.some(o => o && o.kind === KINDS[g.kind].foe)) return 'Red rooms touch ' + the(KINDS[g.kind].foe) + '. Keep them apart!';
    if (S.n >= S.total) return 'Good night, everyone!'; if (S.party) return 'Party night! Room service pays double.'; return desk ? N === 1 ? 'Which room would they love?' : '' : '';
  },
  draw() { this.scene(); this.hotel(); this.lobby(); this.tray(); this.flyers(); },
  scene() {
    const A = this.at(), P = wear('paint'), t = tall(), ground = A.by + 2;
    G.drawImage(art('sky' + S.party, W, H, (p, r) => {
      sky(p, S.party ? ['#2a1458', '#8a3a90', '#ff8a9a'] : ['#171440', '#3a2a78', '#8a5aa8'], 0, ground); stars(p, r, 90, ground * .7); bigMoon(p, t ? 40 : 212, t ? 66 : 38, t ? 20 : 17);
      p.flat(W * .3, ground + 20, W * .5, 70, '#2c2560').flat(W * .85, ground + 20, W * .4, 54, '#352c6c'); for (let i = 0; i < 12; i++) pine(p, i * W / 11, ground + 2, 24 + r() * 26, '#33406c'); p.rect(0, ground - 4, W, H, '#3f6a58').rect(0, ground - 4, W, 2, '#5a8c68'); grass(p, r, ground - 3, W, 90, '#4f8060');
    }), 0, 0);
    if (!CALM) for (let i = 0; i < 5; i++) { const x = (i * 97 + T * (5 + i)) % (W + 40) - 20, y = ground - 14 - i * 9 + Math.sin(T * 1.4 + i * 2) * 8; if (Math.sin(T * 2 + i * 1.7) > -.3) glow(x, y, 7, '#ffe98a', .6); }
    // lobby wall
    const [lx, ly, lw, lh] = t ? [0, ground, W, H - ground] : [0, 0, 174, H];
    G.drawImage(art('lobby' + P.id, lw, lh, (p, r) => { p.rect(0, 0, lw, lh, mix(P.wall, '#2a1c50', .55)); for (let x = 3; x < lw; x += 12) p.rect(x, 0, 5, lh, mix(P.wall, '#2a1c50', .47)); for (let y = 8; y < lh; y += 22) for (let x = 5; x < lw; x += 24) p.ball(x + (y % 4 ? 12 : 0), y, 1.6, 1.6, mix(P.wall, P.trim, .3)); p.rect(0, 0, lw, 2, P.trim); if (!t) p.rect(lw - 3, 0, 3, lh, P.trim).rect(lw - 1, 0, 1, lh, P.roof); }), lx, ly);
  },
  hotel() {
    const A = this.at(), P = wear('paint'), top = A.by - S.fl * A.h, L = A.bx, bw = A.bw * COLS, play = Kit.state !== 'title';
    G.drawImage(art('shell' + P.id + S.fl, bw + 16, S.fl * A.h + 26, p => { const y = 18; p.poly([[14, 6], [bw + 2, 6], [bw + 15, y], [1, y]], P.roof); for (let x = 6; x < bw + 8; x += 9) for (let k = 0; k < 2; k++) p.rect(x + k * 4, 9 + k * 5, 6, 1, mix(P.roof, '#ffffff', .25)); p.rect(1, y - 1, bw + 14, 3, P.trim); p.rect(4, y + 2, bw + 8, S.fl * A.h + 6, P.wall); p.rect(4, y + 2, 2, S.fl * A.h + 6, mix(P.wall, '#ffffff', .35)); }), L - 8, top - 20);
    spr(roofArt(wear('roof').id), L + bw - 26, top - 28 + (wear('roof').id === 'moon' ? Math.sin(T * 1.5) * 2 : 0)); if (top > 44 || !tall()) label('GHOST HOTEL', L + bw / 2 - 26, top - 20, P.trim, 8);
    if (S.party) { for (let i = 0; i < 16; i++) { const x = L + i * bw / 15; glow(x, top - 2, 8, ['#ff7fa8', '#ffe66d', '#7fe0ff', '#a8ff9a'][(i + Math.floor(T * (CALM ? 0 : 2))) % 4], .9); } }
    const g = S.puzzle ? S.list[S.sel] : S.g && ['desk', 'pout', 'back'].includes(S.g.ph) ? S.g : null, foe = g && KINDS[g.kind].foe, foeAt = S.occ.findIndex(o => o && o.kind === foe), teach = S.puzzle ? S.L < 4 : tonight() < 5, red = play && foeAt >= 0 && teach ? touching(foeAt, S.fl) : [];
    const shine = play && !S.puzzle && tonight() === 1 && S.n < 2 && g && g.ph === 'desk' ? this.fits() : [], u = this.size(), hov = S.keys ? S.cur : S.hover;
    for (let i = 0; i < S.fl * COLS; i++) {
      const r = this.room(i), o = S.occ[i], bob = o ? Math.sin(T * 2.2 + i * 1.9) * 1.6 - (o.happy > 0 ? Math.abs(Math.sin(T * 9)) * 3 : 0) : 0;
      G.drawImage(roomArt(ROOMS[i].theme, r.w - 3, r.h - 3), r.x + 2, r.y + 2);
      if (!o) { box(r.x + 2, r.y + r.h - 13, r.w - 3, 12, '#1c1438d8'); this.text((i + 1) + ' ' + cap(ROOMS[i].theme), r.cx, r.y + r.h - 13, 200, '#fff', 'center'); if (red.includes(i)) { box(r.x + 2, r.y + 2, r.w - 3, r.h - 3, '#ff3a6440'); this.frame(r, '#ff6f8a'); } }
      if (shine.includes(i)) { this.frame(r, '#fff6b0'); if (Math.sin(T * 5) > -.4) this.frame({ x: r.x - 1, y: r.y - 1, w: r.w + 2, h: r.h + 2 }, '#ffd84f'); }
      if (hov && hov.f * COLS + hov.c === i && hov.f >= 0 && play) this.frame(r, '#ffffff');
      if (S.puzzle && g === o && o && play) this.frame(r, '#ffd84f');
      if (o) {
        const rival = play && o.kind === foe && g && !(S.puzzle && S.won), mood = o.no || o.pout > 0 || rival && !o.happy ? 'pout' : o.happy > 0 ? 'happy' : o.req ? '' : o.kind === 'sleepy' && T % 9 > 4 ? 'sleep' : (T + i * 1.3) % 4.2 < .16 ? 'blink' : '';
        glow(r.cx, r.foot - 16, r.h * .7, o.gold ? '#ffd23c' : '#e8dcff', .22); box(r.cx - 11 * u, r.foot - 1, 22 * u, 2, '#1c143855'); const a = ghostArt(o.kind, u, mood, o.gold); spr(a, r.cx + (rival && !CALM ? Math.sin(T * 14) * 1 : 0), r.foot - a.height / 2 - 1 + bob, { a: .95 });
        if (rival) label('!', r.cx + 20 * u, r.y + 12, '#ff8aa0', 8); if (o.x === 'quiet' && play && !S.puzzle) this.text('Shh', r.x + 6, r.y + 2, 40, '#fff');
        if (o.req) this.wish(o, r); else if (S.emo && S.emo.g === o) { const w = KINDS[o.kind].emo; label(w, clamp(r.cx, L + w.length * 4, L + bw - w.length * 4), r.y + 8, '#fff', 8); }
      }
    }
  },
  frame(r, c) { box(r.x + 1, r.y + 1, r.w - 1, 2, c); box(r.x + 1, r.y + r.h - 2, r.w - 1, 2, c); box(r.x + 1, r.y + 1, 2, r.h - 1, c); box(r.x + r.w - 2, r.y + 1, 2, r.h - 1, c); },
  wish(o, r) { const x = r.x + r.w - 27, y = r.y + 3 + Math.sin(T * 5) * 1, q = o.req; box(x - 1, y, 26, 26, '#4a3a78'); box(x, y - 1, 24, 28, '#4a3a78'); box(x, y, 24, 26, '#fff8ea'); box(x - 3, y + 15, 4, 3, '#fff8ea'); if (q.riddle) label('?', x + 12, y + 11, '#ffd84f', 16); else G.drawImage(icon(q.it.id), Math.round(x + 1), Math.round(y)); const v = clamp(q.t / q.most, 0, 1); box(x + 2, y + 23, 20 * v, 2, v > .35 ? '#58c878' : '#ff6f7f'); },
  lobby() {
    if (Kit.state === 'title') return; const A = this.at(), t = tall(), P = wear('paint'), g = S.puzzle ? S.list[S.sel] : S.g;
    if (!S.puzzle) { for (let i = 0; i < 3; i++) { G.globalAlpha = i < S.hearts ? 1 : .25; G.drawImage(icon('heart'), 4 + i * 20, 2 + (i === S.hearts && S.hurt ? Math.sin(S.hurt * 20) * 2 : 0)); } G.globalAlpha = 1; }
    // the helper behind the front desk
    const hm = S.puzzle && S.won || S.occ.some(o => o && o.happy > 1.2) ? 'happy' : T % 4 < .15 ? 'blink' : '';
    if (t) spr(helperArt(wear('helper').id, hm), 24, 361); else spr(helperArt(wear('helper').id, hm), 128, 181);
    G.drawImage(art('desk' + P.id, t ? 84 : 171, t ? 24 : 30, p => { const w = t ? 84 : 171, h = t ? 24 : 30; p.rect(0, 4, w, h, '#7a4a3c'); for (let x = 4; x < w - 10; x += 27) p.rect(x, 9, 22, h - 13, '#96604a').rect(x, 9, 22, 1, '#b8805c'); p.rect(0, 0, w, 5, '#c08a5e').rect(0, 0, w, 1, '#e8b888'); }), 0, t ? 382 : 199);
    if (t) G.drawImage(icon('bell'), 56, 366); else G.drawImage(icon('bell'), 84, 183);
    if (!g) return; let x = A.gx, y = A.gy, a = 1, mood = T % 3.6 < .14 ? 'blink' : '';
    if (!S.puzzle) {
      if (g.ph === 'in') { const k = 1 - (1 - clamp(g.pt / .7, 0, 1)) ** 3; x = lerp(-40, A.gx, k); } if (['fly', 'pout', 'back'].includes(g.ph)) return; if (g.wait < g.most * .3) mood = 'pout';
    } else { if (g.no) mood = 'pout'; else if (S.won) mood = 'happy'; }
    const us = t ? 1.35 : 1.5, q = ghostArt(g.kind, us, mood, g.gold); if (g.gold) glow(x, y, 44, '#ffd23c', .5); spr(q, x, y + Math.sin(T * 2.4) * 3, { a: .97 }); if (g.ph === 'in') return; this.bubble(g);
  },
  bubble(g) {                                     // everything the guest at the desk has to say
    const A = this.at(), t = tall(), [x, y, w] = A.bub, foe = KINDS[g.kind].foe, near = S.puzzle ? S.list.some(o => o.kind === foe) : S.occ.some(o => o && o.kind === foe), rows = [[cap(the(g.kind)) + (g.gold ? '!' : ''), '#8a4ac0']];
    if (S.puzzle && g.no) rows.push([g.no, '#d03a5c']); if (g.no && g.tell && !S.puzzle) rows.push(['I want ' + (g.want.length > 2 ? 'a different room!' : 'a ' + g.want.join(' or ') + ' room!'), '#d03a5c']); else rows.push([g.say, '#2c2044']);
    if (g.x) rows.push([EXTRA[g.x].say(g.pal), '#2a6a8c']); if (near) rows.push(['No ' + KINDS[foe].n + ' ghost nearby!', '#c0392b']);
    if (!S.puzzle) { const n = this.fits().length; rows.push([n === 1 ? '1 room is just right.' : n + ' rooms are just right.', '#6a7a3c']); }
    const hs = rows.map(r => this.text(r[0], 0, 0, w - 12, '#000', 'left', false) + 1), h = hs.reduce((a, b) => a + b, 0) + (S.puzzle ? 8 : 14), Y = t ? y : Math.max(24, A.gy - 38 - h);
    box(x + 1, Y - 1, w - 2, h + 2, '#4a3a78'); box(x - 1, Y + 1, w + 2, h - 2, '#4a3a78'); box(x, Y, w, h, '#fff8ea'); if (t) { box(x - 5, Y + 34, 6, 6, '#4a3a78'); box(x - 4, Y + 35, 6, 4, '#fff8ea'); } else { box(A.gx - 5, Y + h, 10, 6, '#4a3a78'); box(A.gx - 4, Y + h - 1, 8, 6, '#fff8ea'); }
    let q = Y + 3; rows.forEach((r, i) => { this.text(r[0], x + 6, q, w - 12, r[1]); q += hs[i]; });
    if (!S.puzzle) { const v = clamp(g.wait / g.most, 0, 1); box(x + 5, Y + h - 7, w - 10, 4, '#d8ccc0'); box(x + 5, Y + h - 7, (w - 10) * v, 4, v > .5 ? '#58c878' : v > .25 ? '#ffb83c' : '#ff6f7f'); }
  },
  tray() {
    if (Kit.state === 'title') return; const A = this.at(), t = tall(), msg = this.hint(); box(t ? 0 : 174, A.tray - 2, W, H, '#2a1f50'); box(t ? 0 : 174, A.tray - 2, W, 1, '#7a64b8');
    if (t) box(0, A.tray - 13, W, 12, '#1c1438'); else box(0, 228, 171, 42, '#1c1438'); if (msg) { const h = this.text(msg, 0, 0, t ? 268 : 162, '#fff', 'center', false); if (t && h > 12) box(0, A.tray - 2 - h, W, h + 1, '#1c1438'); this.text(msg, A.msg[0], t ? A.tray - 2 - h : 249 - h / 2, t ? 268 : 162, '#ffeeb8', 'center'); }
    this.slots().forEach((s, i) => {
      const cur = S.keys && S.cur.f < 0 && S.cur.c === i, bell = S.puzzle && i === S.list.length, on = S.puzzle ? i === S.sel : items()[i] === S.held, ready = bell && S.list.every(g => S.occ.includes(g)) && !S.won, r = S.occ.find(o => o && o.req), help = !S.puzzle && tonight() < 3 && S.asked < 4 && r && !S.held && items()[i] === r.req.it;
      box(s.x + 1, s.y, s.w - 2, s.h, cur ? '#ffffff' : on ? '#ffd84f' : ready || help ? (Math.sin(T * 6) > 0 ? '#fff6b0' : '#8fe0a0') : '#6a56a8'); box(s.x + 3, s.y + 2, s.w - 6, s.h - 4, on ? '#6a4a88' : ready ? '#3f7a5c' : '#43347a');
      const cx = s.x + s.w / 2; if (bell) spr(icon('bell'), cx, s.y + 20); else if (S.puzzle) { const g = S.list[i], a = ghostArt(g.kind, .62, g.no ? 'pout' : ''); spr(a, cx, s.y + 19, { a: S.occ.includes(g) ? .4 : 1 }); if (S.occ.includes(g)) box(cx - 2, s.y + 33, 4, 3, g.no ? '#ff6f7f' : '#8fe0a0'); } else { spr(icon(items()[i].id), cx, s.y + 16); this.text(i + 1 + '', cx, s.y + 25, 40, '#d8c8ff', 'center'); }
    });
  },
  flyers() {                                      // ghosts and snack trays floating across the screen
    const A = this.at(), g = S.g, u = this.size();
    for (const l of S.leaving) { const k = l.t / 1.4; spr(ghostArt(l.kind, u, l.sad ? 'pout' : 'happy', l.gold), l.x + Math.sin(l.t * 5) * 8, l.y - k * 70, { a: 1 - k }); if (l.t < .9) label(l.sad ? 'Hmph!' : 'Bye!', clamp(l.x, 24, W - 24), l.y - k * 70 - 26, l.sad ? '#ffb0c0' : '#fff', 8); }
    if (g && ['fly', 'pout', 'back'].includes(g.ph)) { const r = this.room(g.to), a = [A.gx, A.gy], b = [r.cx, r.foot - 26 * u], k = g.ph === 'fly' ? clamp(g.pt / .5, 0, 1) : g.ph === 'back' ? 1 - clamp(g.pt / .45, 0, 1) : 1, e = k * k * (3 - 2 * k), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e) - Math.sin(k * Math.PI) * 20; spr(ghostArt(g.kind, u, g.ph === 'fly' ? 'happy' : 'pout', g.gold), x + (g.ph === 'pout' && !CALM ? Math.sin(g.pt * 30) * Math.max(0, 1 - g.pt) * 4 : 0), y, { s: lerp(1.3, 1, e) });
      if (g.ph === 'pout') { const n = this.text(g.no, 0, 0, 128, '#000', 'left', false), X = clamp(r.cx - 68, 4, W - 140), Y = Math.max(4, r.y - n - 4); box(X - 1, Y - 1, 138, n + 8, '#4a3a78'); box(X, Y, 136, n + 6, '#fff8ea'); this.text(g.no, X + 68, Y + 2, 128, '#d03a5c', 'center'); } }
    for (const o of S.trays) { const r = this.room(o.i), x = lerp(tall() ? 24 : 128, r.cx, o.t), y = lerp(A.tray - 40, r.y + r.h * .5, o.t) - Math.sin(o.t * Math.PI) * 30; box(x - 13, y + 11, 26, 2, '#e8ecff'); box(x - 9, y + 13, 18, 1, '#a8b0d8'); spr(icon(o.it.id), x, y); }
    if (S.held && !S.keys && S.hover && Kit.state === 'play') spr(icon(S.held.id), Kit.mouse.x + 14, Kit.mouse.y + 12);
  },
};

/* ───────── Pages: shop, puzzles, guest book and good morning ───────── */
function page(title, nodes, back, name = 'Done') { const l = nodes.find(n => n.className === 'list'); if (l && !l.style.gridTemplateColumns) l.style.gridTemplateColumns = 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))'; Kit.state = 'popup'; Kit.menu(el('h1', {}, title), ...nodes, el('button', { onclick: () => { Sound.fx('click'); (back || (() => Kit.toTitle()))(); } }, name)); }
const starRow = n => el('div', { className: 'row', role: 'img', ariaLabel: many(n, 'star') }, ...[0, 1, 2].map(i => { const e = pic(icon('star'), 44); e.style.opacity = i < n ? 1 : .2; return e; }));
const TABS = { hotel: 'Hotel', snacks: 'Room service', style: 'Decorate' };
function shop(tab, back) {
  const m = $('menu'), have = money(), again = () => { const y = m.scrollTop; shop(tab, back); m.scrollTop = y; };
  const row = (img, name, note, cost, done, buy, owned) => { const b = el('button', { disabled: done || !owned && have < cost }, done || (owned ? 'Use' : cost + ' coins')); b.setAttribute('aria-label', name + ', ' + b.textContent); b.onclick = () => { if (!owned) { D().coins = have - cost; Sound.fx('buy'); sfx('giggle'); } else Sound.fx('click'); buy(); Kit.put(); again(); }; return el('div', { className: 'item' }, pic(img, Math.min(80, img.width * 1.6)), el('div', {}, el('b', {}, name), !done && !owned && have < cost ? note + ' Need ' + (cost - have) + ' more.' : note), b); };
  let list = []; const fl = floors(), so = sofa();
  if (tab === 'hotel') list = [fl < 5 ? row(roomArt(ROOMS[fl * COLS].theme, 60, 44), 'Floor ' + (fl + 1), 'Adds these rooms: ' + PLAN.slice(fl * COLS, fl * COLS + COLS).join(', ') + '.', FLOOR_COST[fl], '', () => { D().floors = fl + 1; }) : row(icon('home'), 'All 5 floors', 'What a grand hotel!', 0, 'Yours', () => {}), row(icon('sofa'), 'Comfy sofa ' + Math.min(3, so + 1), 'Guests wait longer at the desk.', SOFA_COST[so] || 0, so > 2 ? 'Best one!' : '', () => { D().sofa = so + 1; })];
  if (tab === 'snacks') list = ITEMS.map(o => row(icon(o.id), o.n, 'Ghosts tip ' + o.tip + ' coins.', o.cost || 0, owns('item', o) ? 'Yours' : '', () => { bag('own')['item:' + o.id] = 1; }));
  if (tab === 'style') for (const [slot, L, img] of [['paint', PAINTS, o => { const p = new Px(48, 40); p.poly([[8, 3], [40, 3], [47, 14], [1, 14]], o.roof); p.rect(4, 14, 40, 26, o.wall).rect(2, 13, 44, 3, o.trim); for (const x of [10, 21, 32]) p.rect(x, 21, 7, 9, '#ffe28a'); return p.c; }], ['roof', ROOFS, o => roofArt(o.id)], ['helper', HELPERS, o => helperArt(o.id)]]) list.push(...L.map(o => row(img(o), o.n, { paint: 'Hotel paint.', roof: 'For the roof.', helper: 'Helps at the desk.' }[slot], o.cost || 0, wear(slot) === o ? 'Using' : '', () => { bag('own')[slot + ':' + o.id] = 1; bag('wear')[slot] = o.id; }, owns(slot, o))));
  page('Hotel shop', [el('p', {}, 'You have ' + many(have, 'coin') + '.'), el('div', { className: 'row' }, ...Object.entries(TABS).map(([k, n]) => { const b = el('button', { className: k === tab ? 'main' : '', onclick: () => { Sound.fx('click'); shop(k, back); } }, n); b.setAttribute('aria-pressed', k === tab); return b; })), el('div', { className: 'list' }, ...list)], back);
}
function puzzles() {
  const p = bag('puz'), next = nextLevel(), g = el('div', { className: 'list' }); g.style.gridTemplateColumns = 'repeat(auto-fill, minmax(74px, 1fr))';
  LEVELS.forEach((l, i) => { const st = num(p[i], 0, 3), open = i <= next || st || solved() === LEVELS.length; g.append(el('button', { className: i === next ? 'main' : '', disabled: !open, title: 'Puzzle ' + (i + 1), onclick: () => { chosen = i; Kit.play('puzzle'); } }, i + 1 + '', el('small', {}, st ? '★'.repeat(st) : open ? 'New' : 'Locked'))); });
  page('Full House puzzles', [el('p', {}, 'Give every ghost a room they love. There is no clock. Solve one to open the next.'), g], () => { chosen = null; Kit.toTitle(); });
}
function guestBook() {
  const met = bag('met'); page('Guest book', [el('p', {}, 'Ghosts who don\'t get along can\'t be neighbors. Neighbors share a wall, a floor or a ceiling.'), el('div', { className: 'list' }, ...Object.entries(KINDS).map(([k, K]) => { const n = num(met[k], 0, 1e6), c = ghostArt(k, 1, 'happy'); let im = pic(c, 66); if (!n) im.style.filter = 'brightness(.25)'; return el('div', { className: 'item' + (n ? '' : ' no') }, im, el('div', {}, el('b', {}, n ? cap(the(k)).slice(4).replace(/^./, s => s.toUpperCase()) : '???'), n ? K.bio + ' Stayed ' + many(n, 'time') + '. Keep apart from ' + the(K.foe) + '.' : K.from > tonight() ? 'Arrives on night ' + K.from + '.' : 'Not checked in yet.')); }))]);
}
function nightDone(o) {
  const cheap = floors() < 5 && money() >= FLOOR_COST[floors()], fresh = o.fresh.length ? 'New ' + (o.fresh.length > 1 ? 'guests' : 'guest') + ' tomorrow: ' + o.fresh.map(the).join(' and ') + '!' : (o.N + 1) % 5 === 0 ? 'Tomorrow is party night! Room service pays double.' : '';
  Kit.state = 'popup'; Kit.menu(el('h1', {}, 'Night ' + o.N + ' is done!'), starRow(o.stars), el('p', { className: 'big' }, '+' + o.earned + ' coins'), el('p', {}, 'That includes ' + o.bonus + ' for your stars. You brought ' + many(o.served, 'snack') + ' to rooms.'), cheap ? el('p', {}, 'You have enough coins for a new floor!') : null, fresh ? el('p', {}, fresh) : null,
    el('div', { className: 'row' }, el('button', { className: 'main', onclick: () => Kit.play('hotel') }, 'Start night ' + (o.N + 1)), el('button', { onclick: () => shop('hotel', () => nightDone(o)) }, 'Hotel shop'), el('button', { onclick: () => Kit.toTitle() }, 'Back to title')));
}
function puzzleDone(L, stars, pay) {
  const end = solved() === LEVELS.length; Kit.state = 'popup'; Kit.menu(el('h1', {}, 'Everyone is happy!'), starRow(stars), pay ? el('p', { className: 'big' }, '+' + many(pay, 'coin')) : null, el('p', {}, stars < 3 ? 'Ring the bell just once to get 3 stars.' : 'Perfect on the first ring!'), end ? el('p', {}, 'You solved every puzzle. You are a master hotel keeper!') : null,
    el('div', { className: 'row' }, el('button', { className: 'main', onclick: () => { chosen = L + 1 < LEVELS.length ? L + 1 : null; if (end && chosen == null) puzzles(); else Kit.play('puzzle'); } }, L + 1 < LEVELS.length ? 'Next puzzle' : 'All puzzles'), stars < 3 ? el('button', { onclick: () => { chosen = L; Kit.play('puzzle'); } }, 'Try again') : null, el('button', { onclick: () => puzzles() }, 'Pick a puzzle'), el('button', { onclick: () => Kit.toTitle() }, 'Back to title')));
}
Kit.run(game);
$('menu').style.background = 'color-mix(in srgb, var(--deep) 72%, transparent)';   // a bit darker, so words are easy to read
