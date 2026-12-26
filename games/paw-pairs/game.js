'use strict';
/* Paw Pairs: flip two cards at a time and find all the matching pictures. */
const PICS = [
  ['#8fc8f0', () => mini({ animal: 'cat', fur: '#f0a050', scarf: '#4fb0d8' })], ['#c9b0f0', () => mini({ animal: 'wolf', fur: '#8f97b5', scarf: '#ff6f96' })], ['#a8dca0', () => mini({ animal: 'fox', fur: '#ee7f3e' })],
  ['#ffc0d4', () => mini({ animal: 'bunny', fur: '#f4f0f6', scarf: '#c79bff' })], ['#ffe09a', () => mini({ animal: 'bear', fur: '#a0694a', scarf: '#5fae5e' })], ['#b0e0d8', () => mini({ animal: 'deer', fur: '#c98a5a' })],
  ['#ffd0a0', () => mini({ animal: 'cat', fur: '#4b4561', scarf: '#ffcf5e' })], ['#f0b8b0', () => mini({ animal: 'wolf', fur: '#f0f0fa', scarf: '#4f9cff' })], ['#b8c8f8', () => icon('shroomlet')], ['#d8f0a8', () => icon('flower')],
  ['#6f78c0', () => icon('moon')], ['#f8d8f0', () => icon('berry')], ['#c0f0e8', () => icon('cherry')], ['#7a68a8', () => icon('stardust')], ['#fff0b8', () => icon('honey')],
];
const SIZES = { easy: [4, 3], medium: [5, 4], hard: [6, 5] };
const face = (i, z) => art('face' + i + z, z, z, p => { const c = PICS[i][0]; p.rect(1, 0, z - 2, z, '#fff8ea').rect(0, 1, z, z - 2, '#fff8ea').rect(3, 3, z - 6, z - 6, c); for (let y = 4; y < z - 4; y += 6) for (let x = 4 + (y / 6 & 1) * 3; x < z - 5; x += 6) p.rect(x, y, 2, 2, mix(c, '#ffffff', .3)); const a = PICS[i][1](), k = Math.max(1, Math.floor((z - 8) / a.height)); p.g.imageSmoothingEnabled = false; p.g.drawImage(a, Math.round((z - a.width * k) / 2), Math.round((z - a.height * k) / 2), a.width * k, a.height * k); });
const cardBack = z => art('back' + z, z, z, p => { p.rect(1, 0, z - 2, z, '#fff0f6').rect(0, 1, z, z - 2, '#fff0f6').rect(3, 3, z - 6, z - 6, '#c74a8b').rect(3, 3, z - 6, 2, '#e272aa').rect(3, z - 5, z - 6, 2, '#94306a'); const k = z / 40, m = z / 2; p.ball(m, m + 5 * k, 8 * k, 6.5 * k, '#ffc0da', .4); [[-9, -3], [-3.5, -9], [3.5, -9], [9, -3]].forEach(([x, y]) => p.ball(m + x * k, m + y * k, 3 * k, 3.8 * k, '#ffc0da', .4)); });

const game = {
  id: 'paw-pairs', title: 'Paw Pairs', about: 'Flip two cards at a time and find all the matching friends.', low: true, bestText: b => b + ' tries',
  how: 'Tap a card to flip it, or use the arrow keys and Space. You get a quick peek at the start!',
  modes: [{ id: 'easy', label: 'Easy', note: '6 pairs' }, { id: 'medium', label: 'Medium', note: '10 pairs' }, { id: 'hard', label: 'Hard', note: '15 pairs' }],
  colors: { deep: '#2c1a3c', panel: '#48285a', line: '#8a4f94', accent: '#ffb0d4' }, place: 'birds',
  music: { step: .26, busy: .5, chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 57, 62, 65], [43, 55, 59, 65]], scale: [72, 74, 76, 79, 81, 84] },
  icon(p) { p.rect(0, 0, 42, 42, '#6a3f7c'); p.g.save(); p.g.translate(14, 23); p.g.rotate(-.18); p.g.drawImage(cardBack(30), -14, -15); p.g.restore(); p.g.save(); p.g.translate(27, 21); p.g.rotate(.14); p.g.drawImage(face(0, 30), -14, -15); p.g.restore(); },
  init(mode) {
    let [c, r] = SIZES[mode] || SIZES.easy; if (tall()) [c, r] = [r, c]; const n = c * r / 2, z = Math.floor(Math.min((W - 16) / c, (H - 16) / r) - 5), list = PICS.map((p, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(a => a[1]);
    const L = Math.round((W - c * (z + 5) + 5) / 2), Y = Math.round((H - r * (z + 5) + 5) / 2);
    S = { c, r, z, open: [], wait: 0, tries: 0, left: n, cur: 0, peek: 1.8, streak: 0, cards: [...list, ...list].map(i => ({ i, o: Math.random() })).sort((a, b) => a.o - b.o).map((k, j) => ({ i: k.i, x: L + j % c * (z + 5) + z / 2, y: Y + Math.floor(j / c) * (z + 5) + z / 2, up: true, f: 0, in: j * .04, hop: 0 })) };
  },
  stats() { return [['pawprint', S.left + ' pairs left'], ['flag', S.tries + (S.tries === 1 ? ' try' : ' tries')]]; }, result: () => S.tries,
  flip(k) {
    if (!k || k.up || k.won || S.wait > 0 || S.peek > 0) return; k.up = true; S.open.push(k); Sound.fx('flip'); if (S.open.length < 2) return; S.tries++; const [a, b] = S.open;
    if (a.i !== b.i) { S.wait = .95; S.streak = 0; return; } a.won = b.won = true; S.open = []; S.left--; S.pop = [a, b, .3];
  },
  tap(x, y) { S.show = false; this.flip(S.cards.find(k => Math.abs(k.x - x) <= S.z / 2 + 2 && Math.abs(k.y - y) <= S.z / 2 + 2)); },
  key(k) { const d = DIR[k]; if (!d) return; S.show = true; S.cur = (S.cur % S.c + d[0] + S.c) % S.c + (Math.floor(S.cur / S.c) + d[1] + S.r) % S.r * S.c; Sound.fx('step'); },
  act(tap) { if (!tap) { S.show = true; this.flip(S.cards[S.cur]); } },
  step(dt) {
    if (S.peek > 0 && (S.peek -= dt) <= 0) { S.cards.forEach(k => { k.up = false; }); Sound.fx('flip'); }
    if (S.wait > 0 && (S.wait -= dt) <= 0) { S.open.forEach(k => { k.up = false; }); S.open = []; Sound.fx('flip'); }
    if (S.pop && (S.pop[2] -= dt) <= 0) { for (const k of S.pop.slice(0, 2)) { k.hop = 1; Kit.burst(k.x, k.y, 16, ['#ffb0d4', '#ffe66d', '#fff', PICS[k.i][0]], { v: 90 }); } Sound.fx('perfect', S.streak++); if (S.streak > 1) Kit.float(S.pop[1].x, S.pop[1].y, S.streak + ' in a row!'); S.pop = null; if (!S.left) Kit.over('You found them all!', true); }
    this.after(dt);
  },
  after(dt) { for (const k of S.cards) { k.in -= dt; k.f = clamp(k.f + (k.up ? dt : -dt) * 6, 0, 1); k.hop = Math.max(0, k.hop - dt * 1.8); } if (Kit.state === 'over' && Math.random() < dt * 9) Kit.burst(rand(W), rand(H * .6), 14, ['#ffb0d4', '#ffe66d', '#8fc8f0', '#a8dca0'], { v: 80 }); },
  draw() {
    if (Kit.state === 'title') S.cards.forEach((k, i) => { k.in = 0; k.f = clamp(Math.sin(T * .8 + i * 1.7) * 3, 0, 1); });
    G.drawImage(art('quilt', W, H, p => { const q = 30, c = ['#5a3570', '#6a3f7c', '#643a80', '#724888']; for (let y = 0; y < H; y += q) for (let x = 0; x < W; x += q) { const n = (x / q + y / q * 3) % 4; p.rect(x, y, q, q, c[n]); if (n === 2) petals(p, x + 15, y + 15, 5, 5, 3, '#8a5a9c', '#a878b0'); if (n === 0) p.poly([[x + 15, y + 7], [x + 23, y + 15], [x + 15, y + 23], [x + 7, y + 15]], '#6a4482'); for (let i = 2; i < q; i += 5) p.rect(x + i, y, 2, 1, '#a07ab0').rect(x, y + i, 1, 2, '#a07ab0'); } }), 0, 0);
    S.cards.forEach((k, i) => {
      if (k.in > 0) return; const w = Math.abs(Math.cos(k.f * Math.PI)), y = k.y - Math.sin(k.hop * Math.PI) * 12, on = S.show && i === S.cur && Kit.state === 'play'; G.globalAlpha = .3; box(k.x - S.z / 2 * w + 2, k.y - S.z / 2 + 4, S.z * w, S.z, '#1a0a24'); G.globalAlpha = 1;
      if (on) box(k.x - S.z / 2 - 3, y - S.z / 2 - 3, S.z + 6, S.z + 6, '#ffe66d'); if (k.won) glow(k.x, y, S.z * .8, '#ffe9a0', .22);
      spr(k.f > .5 ? face(k.i, S.z) : cardBack(S.z), k.x, y, { sx: Math.max(.04, w), rot: Math.sin(k.hop * 12) * k.hop * .12 });
    });
  },
};
Kit.run(game);
