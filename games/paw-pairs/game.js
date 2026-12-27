'use strict';
/* Paw Pairs: flip two cards at a time and find all the matching pictures. */

/* ───────── What is saved ───────── */
// Fills in anything missing from an older save, and tidies up anything broken. It never takes anything away.
const whole = v => typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0, thing = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
function D() {
  const d = Kit.data; if (d === D.ok) return d;
  d.best = thing(d.best); for (const k in d.best) if (typeof d.best[k] !== 'number' || !isFinite(d.best[k])) delete d.best[k];
  const before = Object.keys(d.best).length;                      // sizes finished before there were coins and decks
  if (d.coins === undefined) d.coins = before * 15; if (d.boards === undefined) d.boards = before; if (d.plays === undefined) d.plays = before ? 3 : 0;
  for (const k of ['coins', 'boards', 'plays', 'golds']) d[k] = whole(d[k]);
  d.tools = thing(d.tools); for (const k in TOOLS) d.tools[k] = Math.min(TOOLS[k].cost.length, whole(d.tools[k]));
  d.album = thing(d.album); for (const k in d.album) if (!whole(d.album[k])) delete d.album[k];
  d.backs = thing(d.backs); d.backs.paw = 1; if (!has(BACKS, d.back) || !has(d.backs, d.back)) d.back = 'paw';
  d.cloths = thing(d.cloths); d.cloths.plum = 1; if (!has(CLOTHS, d.cloth) || !has(d.cloths, d.cloth)) d.cloth = 'plum';
  if (!has(BUDDIES, d.buddy)) d.buddy = 'cat'; d.name = typeof d.name === 'string' ? d.name.slice(0, 14) : '';
  D.ok = d; if (!DECKS.some(q => q.id === d.deck && open(q))) d.deck = 'forest';
  return d;
}
const open = q => D().boards >= q.need, deckNow = () => DECKS.find(q => q.id === D().deck), clubName = () => D().name.trim() || 'Biscuit Hill', stickers = q => q.pics.filter((_, i) => D().album[q.id + ':' + i]).length;

/* ───────── Things to buy and choose ───────── */
const TOOLS = {
  look: { n: 'Long look', icon: 'eye', cost: [15, 35], d: ['See all the cards a little longer at the start.', 'See them even longer.'] },
  paw: { n: 'Lucky paw', icon: 'pawprint', cost: [25, 50], d: ['Your first miss on a board is free.', 'Your first two misses are free.'] },
  feather: { n: 'Peek feather', icon: 'feather', cost: [30, 60], d: ['Peek at every card, once on each board.', 'Peek twice on each board.'] },
  fold: { n: 'Folded corners', icon: 'fold', cost: [40], d: ['Cards you have flipped before get a folded corner.'] },
};
ICONS.eye = p => { p.flat(10, 10, 9.5, 6, '#fff8ea'); p.ball(10, 10, 4.4, 4.6, '#4fb0d8', .3); p.flat(10, 10, 2, 2.2, '#241628'); p.rect(8, 7, 2, 2, '#fff'); };
ICONS.fold = p => { p.rect(3, 1, 14, 18, '#c74a8b').rect(3, 1, 14, 2, '#e272aa'); p.poly([[10, 1], [18, 1], [18, 9]], '#48285a'); p.poly([[10, 1], [10, 9], [18, 9]], '#ffe9a0'); };
const BACKS = {
  paw: { n: 'Pink paw', cost: 0, c: '#c74a8b', old(p, z) { p.rect(3, 3, z - 6, 2, '#e272aa').rect(3, z - 5, z - 6, 2, '#94306a'); const k = z / 40, m = z / 2; p.ball(m, m + 5 * k, 8 * k, 6.5 * k, '#ffc0da', .4); [[-9, -3], [-3.5, -9], [3.5, -9], [9, -3]].forEach(([x, y]) => p.ball(m + x * k, m + y * k, 3 * k, 3.8 * k, '#ffc0da', .4)); } },
  heart: { n: 'Big heart', cost: 15, c: '#3f8f9a', draw(b) { b.ball(7, 8.4, 3.8, 3.8, '#ff9ab8', .3).ball(13, 8.4, 3.8, 3.8, '#ff9ab8', .3).poly([[3.6, 9.6], [16.4, 9.6], [10, 17]], '#f0708f'); } },
  moon: { n: 'Night moon', cost: 15, c: '#3a4488', draw(b) { b.ball(9.6, 10, 6, 6, '#ffe9a0', .3).flat(12.6, 8.4, 4.8, 4.8, '#3a4488').rect(14, 5, 1.4, 1.4, '#fff').rect(16, 11, 1, 1, '#fff').rect(12.6, 13.6, 1, 1, '#fff'); } },
  fish: { n: 'Fish snack', cost: 20, c: '#4a78c0', draw(b) { b.poly([[13, 10], [17.4, 6], [16.4, 10], [17.4, 14]], '#ffc07a').ball(8.6, 10, 6, 4.2, '#ffd8a0', .3).rect(5, 8.6, 1.2, 1.4, '#241628').arc(9, 10, 1.6, 2.6, -1.2, 1.2, .7, '#c8844a'); } },
  yarn: { n: 'Ball of yarn', cost: 25, c: '#7a58b0', draw(b) { b.ball(10, 9.6, 6, 6, '#ff9a6a', .3).arc(6, 6, 7, 7, .1, 1.5, .8, '#c85a3a').arc(6, 6, 4.4, 4.4, .1, 1.5, .8, '#c85a3a').arc(14, 14, 6.4, 6.4, 3.4, 4.6, .8, '#c85a3a').line([[12, 15], [15, 17], [18, 15.6]], .9, '#ff9a6a'); } },
  leaf: { n: 'Forest leaf', cost: 25, c: '#3f7a4c', draw(b) { b.poly([[4, 16], [4, 8], [9, 3.6], [16, 4], [16, 10], [12, 15]], '#a8e07a').line([[2.6, 17.4], [14, 6]], .9, '#4f9448').line([[8, 12], [8, 7.6]], .7, '#4f9448').line([[8, 12], [12.6, 12]], .7, '#4f9448'); } },
  star: { n: 'Wishing star', cost: 35, c: '#8a4a6c', draw(b) { b.poly(spikes(10, 10.6, 5, 7.6, 3.5), '#d89a34').poly(spikes(10, 10.6, 5, 6.2, 2.9), '#ffe066'); } },
  cat: { n: 'Sleepy kitty', cost: 45, c: '#c8803c', draw(b) { b.poly([[4, 9], [4.4, 3], [9, 6]], '#fff0dc').poly([[16, 9], [15.6, 3], [11, 6]], '#fff0dc').ball(10, 11, 7, 5.6, '#fff0dc', .4).arc(7, 10, 1.5, 1.1, .2, 2.9, .8, '#4a3040').arc(13, 10, 1.5, 1.1, .2, 2.9, .8, '#4a3040').rect(9.3, 12, 1.5, 1, '#f08098'); } },
};
const CLOTHS = {
  plum: { n: 'Plum quilt', cost: 0, c: ['#5a3570', '#6a3f7c', '#643a80', '#724888'], f: ['#8a5a9c', '#a878b0'], g: '#6a4482', s: '#a07ab0' }, forest: { n: 'Forest quilt', cost: 20, c: ['#2f5a4a', '#386a52', '#2a5648', '#427a5c'], f: ['#6aa078', '#c0d890'], g: '#3a6e56', s: '#78a888' },
  ocean: { n: 'Ocean quilt', cost: 20, c: ['#28507a', '#305e8a', '#2a4a78', '#3a6c98'], f: ['#6aa0c8', '#b8e0e8'], g: '#34608c', s: '#74a0c4' }, sunset: { n: 'Sunset quilt', cost: 30, c: ['#8a4458', '#9a5058', '#7c3c5c', '#a86058'], f: ['#d08a78', '#f0c088'], g: '#9a4c60', s: '#d0988c' },
  cocoa: { n: 'Cocoa quilt', cost: 30, c: ['#5a4038', '#6a4c40', '#523a38', '#785848'], f: ['#a88468', '#e0c098'], g: '#664840', s: '#a4866e' },
};
const BUDDIES = { cat: ['Kitten', '#f5dfb8', '#ff6f96'], bunny: ['Bunny', '#e8a0ac', '#8fd8c0'], fox: ['Fox', '#ee7f3e', '#4fb0d8'], bear: ['Bear', '#c98a5a', '#ffcf5e'], wolf: ['Wolf', '#8f97b5', '#ffb0d4'], deer: ['Deer', '#c98a5a', '#a8dca0'] };
const buddyArt = (id, frame = 0) => mini({ animal: id, fur: BUDDIES[id][1], scarf: BUDDIES[id][2] }, 'front', frame), SNEAK = { animal: 'cat', fur: '#4b4561', scarf: '#c79bff' };
const cardBack = (z, id = 'paw') => art('back' + id + z, z, z, p => { const q = BACKS[id], c = q.c; p.rect(1, 0, z - 2, z, '#fff0f6').rect(0, 1, z, z - 2, '#fff0f6').rect(3, 3, z - 6, z - 6, c).rect(3, 3, z - 6, 2, mix(c, '#ffffff', .25)).rect(3, z - 5, z - 6, 2, mix(c, '#2a1040', .35)); if (q.old) return q.old(p, z); const n = z * .86, o = Math.round((z - n) / 2); p.g.save(); p.g.translate(o, o); q.draw(brush(p, n / 22)); p.g.restore(); });
const quilt = id => art('quilt' + id, W, H, p => { const q = 30, k = CLOTHS[id]; for (let y = 0; y < H; y += q) for (let x = 0; x < W; x += q) { const n = (x / q + y / q * 3) % 4; p.rect(x, y, q, q, k.c[n]); if (n === 2) petals(p, x + 15, y + 15, 5, 5, 3, ...k.f); if (n === 0) p.poly([[x + 15, y + 7], [x + 23, y + 15], [x + 15, y + 23], [x + 7, y + 15]], k.g); for (let i = 2; i < q; i += 5) p.rect(x + i, y, 2, 1, k.s).rect(x, y + i, 1, 2, k.s); } });

const SIZES = { easy: [4, 3], medium: [5, 4], hard: [6, 5], sneaky: [4, 4], duo: [5, 4] }, BONUS = { easy: 3, medium: 5, hard: 8, sneaky: 6, duo: 5 }, TEAMS = ['Sun', 'Moon'];
const MUSIC = { step: .26, busy: .5, chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 57, 62, 65], [43, 55, 59, 65]], scale: [72, 74, 76, 79, 81, 84] };

const game = {
  id: 'paw-pairs', title: 'Paw Pairs', about: 'Flip two cards at a time and find all the matching pictures.', low: true, bestText: b => b + (b === 1 ? ' try' : ' tries'),
  how: 'Tap a card to flip it, or use the arrow keys and Space. You get a quick peek at the start!',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Find all the matching pictures in as few tries as you can.'],
    ['Controls', 'Tap a card to flip it, or use the arrow keys and Space.'],
    ['Rules', 'Flip two cards. If they match, they stay. If not, they flip back, so remember where they were!'],
    ['More ways to play', 'In Sneaky kitten, some cards swap places. In Two players, you take turns.'],
    ['Good to know', 'New pairs become stickers in your album. Finish boards to open new card decks.'],
  ],
  modes: [{ id: 'easy', label: 'Easy', note: '6 pairs' }, { id: 'medium', label: 'Medium', note: '10 pairs' }, { id: 'hard', label: 'Hard', note: '15 pairs' }, { id: 'sneaky', label: 'Sneaky kitten', note: 'Some cards swap places' }, { id: 'duo', label: 'Two players', note: 'Take turns' }],
  colors: { deep: '#2c1a3c', panel: '#48285a', line: '#8a4f94', accent: '#ffb0d4' }, place: 'birds', music: MUSIC,
  menu: [{ label: 'Card decks', go: () => decks() }, { label: 'Sticker album', go: () => album() }, { label: 'Card shop', go: () => shop() }],
  icon(p) { p.rect(0, 0, 42, 42, '#6a3f7c'); p.g.save(); p.g.translate(14, 23); p.g.rotate(-.18); p.g.drawImage(cardBack(30), -14, -15); p.g.restore(); p.g.save(); p.g.translate(27, 21); p.g.rotate(.14); p.g.drawImage(face(DECKS[0], 0, 30), -14, -15); p.g.restore(); },
  init(mode) {
    const d = D(), dk = deckNow(), t = d.tools, up = dk.up; Sound.song = up ? { ...MUSIC, chords: MUSIC.chords.map(c => c.map(n => n + up)), scale: MUSIC.scale.map(n => n + up) } : MUSIC;
    let [c, r] = SIZES[mode] || SIZES.easy; if (tall()) [c, r] = [r, c]; const n = c * r / 2, z = Math.floor(Math.min((W - 16) / c, (H - 16) / r) - 5), list = dk.pics.map((p, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(a => a[1]);
    const L = Math.round((W - c * (z + 5) + 5) / 2), Y = Math.round((H - r * (z + 5) + 5) / 2), first = Kit.state === 'title' && d.plays < 3;
    S = { c, r, z, mode, deck: dk, L, foot: Y, open: [], wait: 0, tries: 0, left: n, cur: 0, peek: 1.8 + t.look * .9, glance: 0, streak: 0, miss: 0, coins: 0, news: '', slide: 0, hop: 0, turn: 0, got: [0, 0], hints: first, say: '', sayT: 0,
      peeks: mode === 'duo' ? 0 : t.feather, free: mode === 'duo' ? 0 : t.paw, gold: Math.random() < .15 ? list[0] : -1,
      cards: [...list, ...list].map(i => ({ i, o: Math.random() })).sort((a, b) => a.o - b.o).map((k, j) => ({ i: k.i, x: L + j % c * (z + 5) + z / 2, y: Y + Math.floor(j / c) * (z + 5) + z / 2, up: true, f: 0, in: j * .04, hop: 0, dx: 0, dy: 0 })) };
    if (mode === 'duo') this.tell(TEAMS[0] + ' team starts!', 99); else if (mode === 'sneaky') this.tell('I might swap some cards!', 4); else if (first) this.tell('Take a good look!', 99);
  },
  tell(s, t = 2.5) { S.say = s; S.sayT = t; },
  stats() {
    if (Kit.state === 'popup') return [['coin', D().coins + ' coins']]; const coins = tall() ? [] : [['coin', String(D().coins)]];
    if (S.mode === 'duo') return [['sun', 'Sun ' + S.got[0]], ['moon', 'Moon ' + S.got[1]], ['pawprint', S.left + ' left'], ...coins];
    return [['pawprint', S.left + (S.left === 1 ? ' pair left' : ' pairs left')], ['flag', S.tries + (S.tries === 1 ? ' try' : ' tries')], ...coins];
  },
  result: () => S.mode === 'duo' ? null : S.tries, pay(n) { D().coins += n; S.coins += n; },

  /* ───────── Playing ───────── */
  busy: () => S.wait > 0 || S.peek > 0 || S.glance > 0 || S.slide > 0,
  flip(k) {
    if (!k || k.up || k.won || this.busy()) return; k.up = true; k.seen = true; S.open.push(k); Sound.fx('flip'); if (S.open.length < 2) { if (S.hints) this.tell('Now find its twin!', 99); return; } S.tries++; const [a, b] = S.open;
    if (a.i !== b.i) {
      S.wait = .95; S.streak = 0; S.miss++; if (S.free > 0) { S.free--; S.tries--; Kit.float(b.x, b.y - 10, 'Free miss!'); } if (S.hints) this.tell('Remember those two!', 3); return;
    }
    a.won = b.won = true; S.open = []; S.left--; S.pop = [a, b, .3];
  },
  // Every card shows its picture for a moment
  useFeather() { if (S.peeks < 1 || this.busy() || S.pop) return; S.peeks--; S.glance = 1.5; Sound.fx('gem'); },
  featherAt: () => tall() ? [W - 34, H - S.foot / 2] : [W - S.L / 2, H - 38],
  tap(x, y) { S.show = false; if (S.peeks > 0) { const [a, b] = this.featherAt(); if (Math.abs(x - a) < 30 && Math.abs(y - b) < 25) return this.useFeather(); } this.flip(S.cards.find(k => Math.abs(k.x - x) <= S.z / 2 + 2 && Math.abs(k.y - y) <= S.z / 2 + 2)); },
  key(k) { if (k === 'e' || k === 'E') return this.useFeather(); const d = DIR[k]; if (!d) return; S.show = true; S.cur = (S.cur % S.c + d[0] + S.c) % S.c + (Math.floor(S.cur / S.c) + d[1] + S.r) % S.r * S.c; Sound.fx('step'); },
  act(tap) { if (!tap) { S.show = true; this.flip(S.cards[S.cur]); } },
  step(dt) {
    if (S.sayT > 0) S.sayT -= dt;
    if (S.peek > 0 && (S.peek -= dt) <= 0) { S.cards.forEach(k => { k.up = false; }); Sound.fx('flip'); if (S.hints) this.tell('Now flip a card!', 99); }
    if (S.glance > 0 && (S.glance -= dt) <= 0) Sound.fx('flip');
    if (S.slide > 0) S.slide = Math.max(0, S.slide - dt / 1.1);
    if (S.wait > 0 && (S.wait -= dt) <= 0) { S.open.forEach(k => { k.up = false; }); S.open = []; Sound.fx('flip'); if (S.mode === 'duo') { S.turn = 1 - S.turn; this.tell(TEAMS[S.turn] + ' team, your turn!', 99); } if (S.mode === 'sneaky' && S.miss % 3 === 0) this.sneak(); }
    if (S.pop && (S.pop[2] -= dt) <= 0) this.match();
    this.after(dt);
  },
  match() {
    const d = D(), [a, b] = S.pop, dk = S.deck, id = dk.id + ':' + a.i, gold = a.i === S.gold; S.pop = null; S.hop = 1; for (const k of [a, b]) { k.hop = 1; Kit.burst(k.x, k.y, 16, ['#ffb0d4', '#ffe66d', '#fff', dk.pics[k.i][1]], { v: 90 }); } Sound.fx('perfect', S.streak++);
    if (S.streak > 1) Kit.float(b.x, b.y, S.streak + ' in a row!'); this.pay(S.streak > 1 ? 2 : 1); if (S.mode === 'duo') { S.got[S.turn]++; this.tell(TEAMS[S.turn] + ' team goes again!', 99); } else this.tell(gold ? 'Ooh, shiny!' : pick(['Yay!', 'Nice!', 'You did it!', 'Purrfect!', 'Wow!']), 1.6);
    if (gold) { this.pay(10); d.golds++; Kit.float(a.x, a.y - 14, 'Golden pair! +10 coins', '#ffe066'); Sound.fx('gem'); }
    if (!d.album[id]) { d.album[id] = 0; Kit.float(b.x, b.y + 14, 'New sticker!', '#a8ffe0'); } d.album[id]++; Kit.put(); if (S.left) return;
    const was = d.boards; d.boards++; d.plays++; this.pay(BONUS[S.mode] || 3); const next = DECKS.find(q => was < q.need && d.boards >= q.need); if (next) S.news = ' New deck: ' + next.n + '!';
    if (S.mode === 'duo') { const [x, y] = S.got; Kit.score = Math.max(x, y); return Kit.over(x === y ? 'It\'s a tie! Hooray!' : TEAMS[x > y ? 0 : 1] + ' team wins!', true); }
    Kit.over('You found them all!', true);
  },
  // The sneaky kitten trades two face-down cards while you watch
  sneak() {
    const list = S.cards.filter(k => !k.won); if (list.length < 4) return; const a = pick(list), b = pick(list.filter(k => k.i !== a.i)), i = S.cards.indexOf(a), j = S.cards.indexOf(b);
    S.cards[i] = b; S.cards[j] = a; [a.x, b.x] = [b.x, a.x]; [a.y, b.y] = [b.y, a.y]; a.dx = b.x - a.x; a.dy = b.y - a.y; b.dx = -a.dx; b.dy = -a.dy; S.moving = [a, b]; S.slide = 1; S.hop = 1; this.tell(pick(['Swap!', 'Hee hee!', 'Watch closely!']), 2); Sound.fx('meow');
  },
  after(dt) { S.hop = Math.max(0, S.hop - dt * 1.5); for (const k of S.cards) { k.in -= dt; k.f = clamp(k.f + (k.up || S.glance > 0 ? dt : -dt) * 6, 0, 1); k.hop = Math.max(0, k.hop - dt * 1.8); } if (Kit.state === 'over' && !CALM && Math.random() < dt * 9) Kit.burst(rand(W), rand(H * .6), 14, ['#ffb0d4', '#ffe66d', '#8fc8f0', '#a8dca0'], { v: 80 }); },
  overNote: () => (S.mode === 'duo' ? 'Sun ' + S.got[0] + ', Moon ' + S.got[1] + '. ' : '') + clubName() + ' Club earned ' + S.coins + ' coins.' + S.news,

  /* ───────── Drawing ───────── */
  draw() {
    const d = D(); if (Kit.state === 'title') S.cards.forEach((k, i) => { k.in = 0; k.f = clamp(Math.sin(T * .8 + i * 1.7) * 3, 0, 1); });
    G.drawImage(quilt(d.cloth), 0, 0); if (Kit.state !== 'title') this.drawBuddy();
    const moving = S.slide > 0 ? S.moving : [], order = [...S.cards.keys()].sort((a, b) => moving.includes(S.cards[a]) - moving.includes(S.cards[b])), e = S.slide * S.slide * (3 - 2 * S.slide);
    for (const i of order) {
      const k = S.cards[i]; if (k.in > 0) continue; const go = moving.includes(k), side = k === moving[0] ? 1 : -1, len = Math.hypot(k.dx, k.dy) || 1, arc = go ? Math.sin(e * Math.PI) * 16 * side : 0, X = k.x + (go ? k.dx * e - k.dy / len * arc * side : 0), Y0 = k.y + (go ? k.dy * e + k.dx / len * arc * side : 0);
      const w = Math.abs(Math.cos(k.f * Math.PI)), y = Y0 - Math.sin(k.hop * Math.PI) * 12, on = S.show && i === S.cur && Kit.state === 'play'; G.globalAlpha = .3; box(X - S.z / 2 * w + 2, Y0 - S.z / 2 + 4, S.z * w, S.z, '#1a0a24'); G.globalAlpha = 1;
      if (on) box(X - S.z / 2 - 3, y - S.z / 2 - 3, S.z + 6, S.z + 6, '#ffe66d'); if (k.won) glow(X, y, S.z * .8, '#ffe9a0', .22);
      const o = { sx: Math.max(.04, w), rot: Math.sin(k.hop * 12) * k.hop * .12 }; spr(k.f > .5 ? face(S.deck, k.i, S.z, k.i === S.gold) : k.seen && d.tools.fold ? foldedBack(S.z, d.back) : cardBack(S.z, d.back), X, y, o);
    }
    if (Kit.state === 'popup') box(0, 0, W, H, '#2c1a3cb0');                 // darker behind the pages, so they are easy to read
  },
  // Your buddy sits next to the cards, gives tips and cheers
  drawBuddy() {
    const up = tall(), big = up ? S.foot >= 62 : S.L >= 60, s = big ? 2 : 1, x = up ? (big ? 32 : 20) : S.L / 2, y = up ? H - S.foot / 2 : H - 36, lift = CALM ? 0 : Math.abs(Math.sin(S.hop * Math.PI * 2)) * 8;
    G.globalAlpha = .3; box(x - 9 * s, y + 13 * s, 18 * s, 3, '#1a0a24'); G.globalAlpha = 1; spr(S.mode === 'sneaky' ? mini(SNEAK) : buddyArt(D().buddy), x, y - lift, { s });
    if (S.sayT > 0 && Kit.state !== 'over') { if (up) { const l = x + 15 * s, r = S.peeks > 0 ? W - 64 : W - 6; wrap(S.say, (l + r) / 2, y, Math.floor((r - l) / 8)); } else wrap(S.say, S.L / 2, H - 92, Math.floor((S.L - 4) / 8), true); }
    if (S.peeks > 0 && Kit.state !== 'over') { const [a, b] = this.featherAt(); box(a - 28, b - 22, 56, 46, '#1a0a2460'); box(a - 28, b - 24, 56, 46, '#fff0f6'); box(a - 26, b - 22, 52, 42, '#48285a'); spr(icon('feather'), a - (S.peeks > 1 ? 9 : 0), b - 7); if (S.peeks > 1) label('x' + S.peeks, a + 13, b - 5); label('Peek', a, b + 12, '#ffe9a0'); }
  },
};
ICONS.sun = p => { const b = brush(p, .92); b.poly(spikes(10, 10, 8, 10, 6), '#f0982c').ball(10, 10, 6, 6, '#ffd84f', .4); };
const foldedBack = (z, id) => art('fold' + id + z, z, z, p => { p.g.drawImage(cardBack(z, id), 0, 0); const n = Math.round(z * .3); for (let i = 0; i < n; i++) p.g.clearRect(z - n + i, 0, n - i, 1); for (let y = 0; y < n; y++) { p.g.clearRect(z - n + y, y, n - y, 1); p.rect(z - n, y, y + 1, 1, y > n - 2 ? '#c8a050' : '#ffe9a0'); } p.rect(z - n, 0, 1, n, '#c8a050'); });
// Writes a sentence on a few short lines. With "above", the last line stays where it is and the rest stack up.
function wrap(str, x, y, max, above) { const out = ['']; for (const w of str.split(' ')) { if ((out.at(-1) + ' ' + w).trim().length > max && out.at(-1)) out.push(w); else out[out.length - 1] = (out.at(-1) + ' ' + w).trim(); } const top = above ? y - (out.length - 1) * 12 : y - (out.length - 1) * 6; out.forEach((l, i) => label(l, x, top + i * 12, '#fff4c8')); }

/* ───────── Pages: decks, stickers and shop ───────── */
// Draws a page again after a choice, without losing your spot on it
function again(page, key) { const at = $('menu').scrollTop; page(); $('menu').scrollTop = at; const b = [...document.querySelectorAll('#menu button')].find(q => q.dataset.k === key); if (b && !b.disabled) b.focus({ preventScroll: true }); }
const btn = (key, text, go, off = false) => { const b = el('button', { disabled: off, onclick: go }, text); b.dataset.k = key; return b; };
const item = (img, name, text, ...more) => el('div', { className: 'item' }, img, el('div', {}, el('b', {}, name), text), ...more);
const tabs = (now, list, go) => el('div', { className: 'row' }, ...list.map(([k, n]) => { const b = btn('tab' + k, n, () => { Sound.fx('click'); again(() => go(k), 'tab' + k); }); b.setAttribute('aria-pressed', k === now); if (k === now) b.style.cssText = 'border-color:var(--accent);color:var(--accent)'; return b; }));
function buy(cost, give, page, key) { const d = D(); if (d.coins < cost) return; d.coins -= cost; give(d); Kit.put(); Sound.fx(cost ? 'buy' : 'click'); again(page, key); }
const fan = q => art('fan' + q.id, 84, 52, p => [0, 3, 6].forEach((n, i) => { p.g.save(); p.g.translate(24 + i * 18, 28 - i % 2 * 3); p.g.rotate((i - 1) * .16); p.g.drawImage(face(q, n, 36), -18, -18); p.g.restore(); }));

function decks() {
  const d = D(), next = DECKS.find(q => !open(q)), n = next ? next.need - d.boards : 0;
  Kit.popup('Card decks', [el('p', {}, next ? 'Finish ' + n + ' more ' + (n === 1 ? 'board' : 'boards') + ' to open ' + next.n + '!' : 'You have every deck!'), el('div', { className: 'list' }, ...DECKS.map(q => {
    const ok = open(q), im = pic(fan(q), 126); if (!ok) im.style.filter = 'brightness(.3) saturate(.3)'; const e = item(im, q.n, ok ? stickers(q) + ' of 15 stickers' : 'Finish ' + q.need + ' boards', ok ? btn(q.id, d.deck === q.id ? 'Using' : 'Use', () => { d.deck = q.id; Kit.put(); Sound.fx('good'); game.init(Kit.mode); again(decks, q.id); }, d.deck === q.id) : null); e.style.flexWrap = 'wrap'; return e;
  }))]);
}
function album(tab = D().deck) {
  const q = DECKS.find(a => a.id === tab), d = D(), all = DECKS.reduce((a, b) => a + stickers(b), 0);
  Kit.popup('Sticker album', [el('p', {}, 'Every new pair you match becomes a sticker. You have ' + all + ' of 75.' + (d.golds ? ' Golden pairs found: ' + d.golds + '.' : '')), tabs(tab, DECKS.map(a => [a.id, a.n]), album),
    open(q) ? null : el('p', {}, 'Finish ' + q.need + ' boards to open this deck.'), el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px;width:min(640px,100%)' }, ...q.pics.map(([n], i) => { const c = d.album[q.id + ':' + i], im = pic(face(q, i, 44), 88); if (!c) im.style.filter = 'grayscale(1) brightness(.35)'; return el('div', { style: 'font-size:20px;line-height:1.05' }, im, el('div', {}, c ? n : '???'), c > 1 ? el('div', { style: 'color:var(--soft)' }, 'x' + c) : null); }))]);
}
function shop(tab = 'tools') {
  const d = D(), page = () => shop(tab); let body;
  const wares = (list, owned, now, img) => el('div', { className: 'list' }, ...Object.entries(list).map(([k, j]) => { const own = d[owned][k], on = d[now] === k; return item(pic(img(k), 66), j.n, own ? 'It\'s yours!' : 'Costs ' + j.cost, btn(k, on ? 'Using' : own ? 'Use' : 'Buy', () => buy(own ? 0 : j.cost, () => { d[owned][k] = 1; d[now] = k; }, page, k), on || (!own && d.coins < j.cost))); }));
  if (tab === 'tools') body = [el('div', { className: 'list' }, ...Object.entries(TOOLS).map(([k, t]) => { const l = d.tools[k], max = l >= t.cost.length; return item(pic(icon(t.icon), 48), t.n + (l && t.cost.length > 1 ? ' ' + l : ''), max ? t.d[l - 1] : t.d[l], btn(k, max ? 'Got it' : t.cost[l] + ' coins', () => buy(t.cost[l], () => d.tools[k]++, page, k), max || d.coins < t.cost[l])); }))];
  if (tab === 'backs') body = [wares(BACKS, 'backs', 'back', k => cardBack(44, k))];
  if (tab === 'cloths') body = [wares(CLOTHS, 'cloths', 'cloth', k => art('swatch' + k, 44, 44, p => p.g.drawImage(quilt(k), -46, -16)))];
  if (tab === 'club') {
    const tag = el('p', { className: 'big' }), input = el('input', { type: 'text', maxLength: 14, value: d.name, placeholder: 'Biscuit Hill', autocomplete: 'off', spellcheck: false, ariaLabel: 'Card club name', style: 'font:26px var(--body);width:min(260px,100%);min-height:46px;padding:6px 12px;color:var(--text);background:var(--deep);border:3px solid var(--line);text-align:center' });
    const show = () => { tag.textContent = clubName() + ' Club'; }; show(); input.oninput = () => { d.name = input.value.slice(0, 14); show(); Kit.put(); }; input.onkeydown = e => e.stopPropagation();
    body = [tag, el('label', { style: 'display:grid;gap:6px;justify-items:center' }, 'Name your card club, if you like', input), el('p', { style: 'font-size:20px' }, 'Use a made-up name, not your real one.'), el('p', {}, 'Who sits with you while you play?'),
      el('div', { className: 'row' }, ...Object.entries(BUDDIES).map(([k, [n]]) => { const on = d.buddy === k, b = btn(k, '', () => buy(0, () => { d.buddy = k; }, page, k)); b.append(pic(buddyArt(k), 56), el('div', {}, (on ? '✓ ' : '') + n)); b.setAttribute('aria-pressed', on); if (on) b.style.borderColor = 'var(--accent)'; return b; }))];
  }
  Kit.popup('Card shop', [el('p', {}, 'You have ' + d.coins + ' coins. Pairs and finished boards earn more.'), tabs(tab, [['tools', 'Helpers'], ['backs', 'Card backs'], ['cloths', 'Tablecloths'], ['club', 'Buddy and name']], shop), ...body]);
}
Kit.run(game);
