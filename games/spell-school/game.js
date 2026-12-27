'use strict';
/* Spell School, part 3: the game.
   The school hall leads to every room: classes, exams, duels, the slime yard, practice, the mixing lab, the book and the shop.
   Drawing works the same everywhere: finish a line, Reader says which shape it is, then the room decides what the spell does. */
const D = () => Kit.data;
const KEYNAME = { ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R' };
const known = () => ID.slice(0, D().learned);
const found = () => MIXES.filter(m => D().mixes[m.key]);
const charm = id => D().own.includes(id);
const pay = n => { D().coins += n; Kit.put(); };
const later = (t, fn) => S.later.push({ t, fn });
const medal = n => n >= 88 ? 3 : n >= 65 ? 2 : 1;
const PRAISE = ['', 'Nice!', 'Great!', 'Perfect!'];
const LETTERS = ['', '', '', '', '', '', 'B', 'A', 'A+'];

// Old or broken saves get gently repaired, so the game always starts
function mend() {
  const d = D(), num = (k, max) => { d[k] = clamp(Math.floor(+d[k]) || 0, 0, max); }, obj = k => { if (!d[k] || typeof d[k] !== 'object' || Array.isArray(d[k])) d[k] = {}; };
  num('coins', 1e6); num('learned', 8); num('exams', 4); num('beaten', 9); num('casts', 1e9); ['best', 'mixes', 'neat', 'wear'].forEach(obj); if (!Array.isArray(d.own)) d.own = [];
  d.exams = Math.min(d.exams, d.learned >> 1); d.learned = Math.min(d.learned, d.exams * 2 + 2); const ok = (list, id, def) => { const o = list.find(o => o.id === id); return o && (!o.cost || d.own.includes(o.id)) ? id : def; };
  d.wear = { who: ok(STUDENTS, d.wear.who, 'cat'), hat: ok(CAPS, d.wear.hat, 'witch'), ink: ok(INKS, d.wear.ink, 'gold') };
}
const me = (dir = 'front', frame = 0, mood = '') => { const w = D().wear, o = STUDENTS.find(s => s.id === w.who); return drawChar({ ...o.look, hat: w.hat, scarf: '#8a5cc8' }, dir, frame, mood); };
// Which duels are open: two after every exam, and the Professor at the very end
const duelOpen = i => i <= D().beaten && (i < 8 ? D().exams >= (i >> 1) + 1 : D().exams >= 4);
const ROOMS = [
  { id: 'class', name: 'Class', icon: 'board', c: '#5f8fd0' }, { id: 'exam', name: 'Exam', icon: 'scroll', c: '#d0605f' }, { id: 'duel', name: 'Duel Club', icon: 'swords', c: '#8a5cc8' }, { id: 'yard', name: 'Slime Yard', icon: 'slime', c: '#5fae6a' },
  { id: 'practice', name: 'Practice', icon: 'chalk', c: '#4fa8a8' }, { id: 'lab', name: 'Mixing Lab', icon: 'mixer', c: '#5c7088' }, { id: 'book', name: 'Spell Book', icon: 'book', c: '#c06a9c' }, { id: 'shop', name: 'Shop', icon: 'shop', c: '#d09a4a' },
];

// Words without an outline, for boxes and paper
function plain(s, x, y, c, align = 'left') { G.font = "8px 'Press Start 2P', monospace"; G.textAlign = align; G.textBaseline = 'middle'; G.fillStyle = c; G.fillText(s, Math.round(x), Math.round(y)); }

const game = {
  id: 'spell-school', title: 'Spell School',
  about: 'Draw magic shapes to cast spells! Take classes, pass exams and duel the other students.',
  how: 'Drag to draw a shape, then let go. Keyboard: draw with arrow keys and press Space, or press 1 to 8 to cast a spell you know.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Learn 8 magic shapes, pass the exams and win every duel.'],
    ['Controls', 'Drag to draw a shape, then let go. Keys: draw with the arrows and press Space, or press 1 to 8 for a spell you know.'],
    ['Classes and exams', 'Take two classes, then try the exam. You need 6 right out of 8, and you can always try again.'],
    ['Duels', 'Draw the shape shown on each spell to bounce it back. If your hearts run out, the duel is over.'],
    ['Good to know', 'A fizzle just means the drawing was not clear, so draw it again. Mix two shapes in the lab to find secret spells.'],
  ],
  modes: [{ id: 'hall', label: 'Start class', get note() { return D().beaten > 8 ? 'You graduated!' : D().learned ? D().learned + ' of 8 shapes learned' : 'Start your first class'; } }, { id: 'yard', label: 'Slime Yard', note: 'Endless' }],
  bestText: (b, id) => id === 'yard' ? b + ' points' : 'Nice work',
  get menu() { return [Kit.state === 'over' && { label: 'Back to class', go: () => Kit.play('hall') }, { label: 'Spell book', go: () => book() }, { label: 'Shop', go: () => shop() }].filter(Boolean); },
  colors: { deep: '#1a1438', panel: '#2c2258', line: '#6a55a8', accent: '#ffe07a' }, music: MUSIC.main,
  icon(p) { sky(p, ['#1c1650', '#4a3090', '#a860b0'], 0, 42, 42); stars(p, seeded(4), 16, 30, 42); for (let i = 0; i < 17; i++) p.rect(4 + i, 38 - i, 4, 4, '#5a3a34').rect(4 + i, 38 - i, 2, 2, '#b07a50'); const pts = pathOf('star', 14); for (const [x, y] of pts) p.rect(25 + x - 2, 17 + y - 2, 5, 5, '#3a1c60'); for (const [x, y] of pts) p.rect(25 + x - 1, 17 + y - 1, 3, 3, '#ffd84f'); for (const [x, y] of pts) p.dot(25 + x - 1, 17 + y - 1, '#fffbe0'); for (const [x, y] of [[6, 10], [37, 35], [8, 27]]) p.rect(x - 2, y, 5, 1, '#fff').rect(x, y - 2, 1, 5, '#fff'); },

  /* ───────── Starting, and walking between rooms ───────── */
  init(mode) {
    mend(); S = { sel: 0 }; this.blank();
    if (mode === 'yard') this.go('yard'); else if (!D().learned) this.go('class', 0); else this.go('hub');
  },
  blank() { S = { t: 0, sel: S.sel || 0, lines: [], live: null, wait: 0, code: '', codeT: 0, magic: [], later: [], bits: [], note: null, stun: 0, idle: 0, typed: S.typed }; },
  go(room, arg) {
    this.blank(); S.room = room; this.rooms[room].start?.call(this, arg); const m = { duel: 'duel', yard: 'duel', exam: 'exam', lab: 'lab' }[room] || 'main'; if (Sound.song !== MUSIC[m]) { Sound.song = MUSIC[m]; Sound.beat = 0; }
    if (room === 'hub') { const n = this.next(); S.sel = Math.max(0, ROOMS.findIndex(r => r.id === n)); }
  },
  leave() { Sound.fx('click'); if (Kit.mode === 'yard') { if (Kit.score > (D().best.yard || 0)) D().best.yard = Kit.score; Kit.put(); if (D().learned) Kit.play('hall'); else Kit.toTitle(); } else this.go('hub'); },
  // The door that the Professor points at
  next() {
    const d = D(); if (d.learned >= (d.exams + 1) * 2 && d.exams < 4) return 'exam'; if (d.exams && !found().length) return 'lab'; if (d.beaten < 9 && duelOpen(d.beaten)) return 'duel'; return d.learned < 8 ? 'class' : 'yard';
  },
  why(id) { const d = D(); return id === 'exam' ? d.exams < 4 && d.learned < (d.exams + 1) * 2 && !d.exams ? 'Take two classes first!' : '' : ['duel', 'lab'].includes(id) && !d.exams ? 'Pass your first exam to open this door!' : ''; },
  enter(id) {
    const no = this.why(id); if (no) { Sound.fx('bad'); S.tip = no; return; } Sound.fx('door');
    if (id === 'book') return book(); if (id === 'shop') return shop(); if (id === 'yard') return Kit.play('yard');
    if (id === 'class') return D().learned || S.room !== 'hub' ? pickClass() : this.go('class', 0); if (id === 'exam') return pickExam(); if (id === 'duel') return pickDuel(); this.go(id);
  },
  stats() {
    const d = D(); if (S.room === 'yard') return [['star', Kit.score + ' points'], ['slime', 'Wave ' + Math.max(1, S.y.wave)], ['coin', d.coins]];
    if (S.room === 'duel') return [['swords', S.d.r.name], ['coin', d.coins]]; if (S.room === 'exam') return [['scroll', 'Question ' + Math.min(8, S.e.i + 1) + ' of 8'], ['star', S.e.good + ' right']];
    return [['coin', d.coins], ['hat', d.learned + (tall() ? '/8' : ' of 8 shapes')], ['mixer', found().length + (tall() ? '/28' : ' of 28 secrets')], d.beaten ? ['cup', d.beaten + (d.beaten === 1 ? ' duel won' : ' duels won')] : null].filter(Boolean);
  },

  /* ───────── Drawing with a finger or mouse ───────── */
  tap(x, y) { if (S.live) this.release(); S.live = [[x, y]]; S.idle = 0; },
  move(x, y) {
    if (!S.live || !Kit.mouse.down) return; const p = S.live, l = p[p.length - 1], d = Math.hypot(x - l[0], y - l[1]); if (d < 1.2) return; p.push([x, y]); S.idle = 0; if (!this.rooms[S.room].draws) return;
    if (d > 3 && Kit.parts.length < 160) Kit.burst(x, y, 1, this.ink(), { v: 18, g: 30, life: .5 }); if (p.length % 7 === 0) hum('scratch'); if (p.length > 900) this.release();
  },
  ink: () => INKS.find(i => i.id === D().wear.ink).c,
  release() {
    const p = S.live; S.live = null; const b = Reader.bounds(p); if (Math.max(b.w, b.h) < 9) return this.click(p[0][0], p[0][1]);
    if (!this.rooms[S.room].draws) { const hub = this.rooms.hub, e = p[p.length - 1], i = hub.at(...p[0]); if (S.room === 'hub' && i >= 0 && i === hub.at(...e)) this.click(...e); return; } S.lines.push(p); this.look();
  },
  // Read the lines so far. If they are not a shape yet, wait a moment: maybe another line is coming.
  look() {
    const n = S.lines.length, last = S.lines[n - 1]; let r = Reader.read(n > 1 ? Reader.join(S.lines) : last, S.want); if (!r.id && n > 1) { const q = Reader.read(last, S.want); if (q.id) r = q; }
    if (r.id) { S.lines = []; return this.cast(r.id, r); }
    S.guess = r; S.wait = .85; const b = Reader.bounds(S.lines.flat()); if (n >= 6 || Reader.lengthOf(last) > 9 * Math.max(b.w, b.h)) this.fizzle();
  },
  fizzle(code) {
    const g = S.guess || {}, at = S.lines.flat(); S.lines = []; S.guess = null; hum('fizz'); if (at.length) for (let i = 0; i < at.length; i += Math.ceil(at.length / 14)) Kit.burst(at[i][0], at[i][1], 1, ['#8f86b0', '#c3b8e0'], { v: 25, g: -40 });
    const s = code ? 'Hmm, not a spell' : g.why === 'small' ? 'Draw it bigger!' : g.why === 'close' && g.near && D().learned > ID.indexOf(g.near) ? 'So close to ' + spell(g.near).name + '!' : 'Fizzle! Try again';
    this.note(s, '#d8ccf0'); this.rooms[S.room].miss?.call(this, g);
  },
  note(s, c = '#fff') { S.note = { s, c, t: 1.5 }; },

  /* ───────── Drawing with the keyboard ───────── */
  key(k) {
    const R = this.rooms[S.room]; S.idle = 0; S.typed = true; if (k === 'b' || k === 'Backspace') { if (S.code) { S.code = S.code.slice(0, -1); return; } if (S.room !== 'hub') this.leave(); return; }
    if (S.room === 'hub') { const c = tall() ? 2 : 4, d = { L: -1, R: 1, U: -c, D: c }[KEYNAME[k]]; if (d) { S.sel = (S.sel + d + 8) % 8; S.tip = ''; Sound.fx('click'); } else if (k >= '1' && k <= '8') this.enter(ROOMS[+k - 1].id); return; }
    if (R.key && R.key.call(this, k)) return; if (!R.draws) return;
    if (KEYNAME[k]) { if (S.code.length < 7) S.code += KEYNAME[k]; S.codeT = 3; hum('arrow'); return; }
    if (k >= '1' && k <= '8') { const id = ID[k - 1]; if (this.can(id)) this.typedCast(id); else { hum('fizz'); this.note('You will learn that later!', '#d8ccf0'); } }
  },
  act(finger) {
    if (finger) return; S.idle = 0; S.typed = true; if (S.room === 'hub') return this.enter(ROOMS[S.sel].id); const R = this.rooms[S.room]; if (R.act && !S.code) return R.act.call(this); if (!R.draws || !S.code) return;
    const s = SPELLS.find(s => s.keys === S.code); S.code = ''; if (s) this.typedCast(s.id); else this.fizzle(true);
  },
  typedCast(id) { const [x, y, r] = this.spot(), to = Reader.even(Reader.SHOW[id].map(q => [x + q[0] * r, y + q[1] * r]), 64); S.code = ''; this.cast(id, { from: to, to, neat: 70, typed: true }); },
  can: id => known().includes(id) || S.room === 'class' && ID.indexOf(id) <= S.c.i || S.room === 'yard' && ID.indexOf(id) < 2,
  // Where the middle of the drawing space is, and how big shapes should be there
  spot() { if (S.room === 'class' || S.room === 'practice') { const [x, y, w, h] = this.board(); return [x + w / 2, y + h / 2, Math.min(w, h) * .33]; } return tall() ? [W / 2, S.room === 'duel' ? 268 : 210, 42] : [W / 2, 126, 40]; },
  board: () => tall() ? [12, 62, 246, 232] : [112, 24, 256, 172],

  /* ───────── A spell is cast! ───────── */
  cast(id, o) {
    if (!this.can(id)) { hum('fizz'); this.note('You will learn that shape later!', '#d8ccf0'); return; }
    if (S.stun > 0) { hum('fizz'); this.note('Dizzy! Wait a moment', '#d8ccf0'); return; }
    D().casts++; if (!o.typed) { if (o.neat > (D().neat[id] || 0)) D().neat[id] = o.neat; } hum(id); const n = medal(o.neat), b = Reader.bounds(o.to), at = [b.x + b.w / 2, b.y + b.h / 2];
    this.note(spell(id).name + '! ' + (o.typed ? '' : PRAISE[n]), spell(id).c); const m = { id, from: o.from, to: o.to, t: 0, at, goal: null }; S.magic.push(m); this.rooms[S.room].cast.call(this, id, n, m, o);
  },
  splash(id, x, y, n = 10) {                     // a burst of little flames, leaves, drops...
    Kit.burst(x, y, n * 2, [spell(id).c, '#ffffff', mix(spell(id).c, '#ffffff', .5)], { v: 90, g: 60 });
    for (let i = 0; i < Math.min(8, n / 2); i++) { const a = Math.random() * TAU; S.bits.push({ i: id, x, y, vx: Math.cos(a) * 70, vy: Math.sin(a) * 70 - 40, t: .9, r: a }); }
  },
  click(x, y) {
    if (S.room !== 'hub' && x < 40 && y < 38) return this.leave(); const R = this.rooms[S.room]; if (R.click && R.click.call(this, x, y)) return;
    if (R.bar) { const i = this.barAt(x, y); if (i >= 0) { S.ghost = { id: known().length ? known()[i] || ID[i] : ID[i], t: 3 }; Sound.fx('click'); R.pick?.call(this, S.ghost.id); } }
  },
  mixAt: () => tall() ? [200, 378, 64, 34] : [404, 234, 70, 32],
  hitMix(x, y) { const [a, b, w, h] = this.mixAt(); return x >= a - 3 && x < a + w + 3 && y >= b - 3 && y < b + h + 3; },
  barList: () => known().length > 1 ? known() : ID.slice(0, Math.max(2, D().learned)),
  barAt(x, y) { const n = this.barList().length, x0 = this.barX(), i = Math.floor((x - x0) / 33); return y >= H - 36 && i >= 0 && i < n ? i : -1; },
  barX() { const w = this.barList().length * 33; return Math.round(tall() ? (W - w) / 2 : W / 2 - w / 2); },

  step(dt) {
    S.t += dt; S.idle += dt; S.stun = Math.max(0, S.stun - dt); if (S.live && !Kit.mouse.down) this.release(); if (S.lines.length && !S.live && (S.wait -= dt) <= 0) this.fizzle();
    if (S.code && (S.codeT -= dt) <= 0) S.code = ''; if (S.ghost && (S.ghost.t -= dt) <= 0) S.ghost = null;
    const due = S.later.filter(l => (l.t -= dt) <= 0); S.later = S.later.filter(l => l.t > 0); for (const l of due) if (Kit.state === 'play') l.fn(); this.after(dt); if (Kit.state === 'play') this.rooms[S.room].step?.call(this, dt);
  },
  after(dt) {
    if (S.note && (S.note.t -= dt) <= 0) S.note = null; for (const m of S.magic) m.t += dt; S.magic = S.magic.filter(m => m.t < (m.goal ? .55 : .75));
    for (const b of S.bits) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 150 * dt; b.r += dt * 3; } S.bits = S.bits.filter(b => b.t > 0);
  },
  overNote: () => S.y ? 'You reached wave ' + S.y.wave + ' and earned ' + S.y.coins + ' coins.' : '',

  /* ───────── Things every room paints ───────── */
  draw() {
    if (Kit.state === 'title') return this.drawTitle(); this.rooms[S.room].draw.call(this); if (Kit.state === 'popup') return;
    if (S.ghost) this.guide(S.ghost.id, ...this.spot(), .8); this.drawInk(); if (S.room !== 'hub') this.backButton(); if (S.code) this.drawCode();
    if (S.note && !S.card) { const w = S.note.s.length * 8 / 2 + 8, y = S.room === 'duel' && tall() ? 226 : S.room === 'yard' && !tall() ? 44 : tall() ? 48 : 16; label(S.note.s, clamp(W / 2, w, W - w), y, S.note.c); }
  },
  drawTitle() {
    if (Sound.song !== MUSIC.main) Sound.song = MUSIC.main; G.drawImage(scenery('castle'), 0, 0); const y = H - 36;
    for (let i = 0; i < 8; i++) { const a = T * .25 + i * TAU / 8, x = W / 2 + Math.cos(a) * W * .4, q = H * .36 + Math.sin(a) * H * .2 + Math.sin(T * 2 + i) * 3; glow(x, q, 22, spell(ID[i]).c, .5); spr(rune(ID[i], 9, 3), x, q); }
    spr(me('front', 0, T % 4 < .15 ? 'blink' : ''), W / 2 - (tall() ? 62 : 128), y); spr(owl(T % 5 < .15 ? 'blink' : ''), W / 2 + (tall() ? 62 : 128), y - 4 + Math.sin(T * 2) * 2);
  },
  backButton() { box(4, 4, 34, 30, '#6a55a8'); box(6, 6, 30, 26, '#2c2258'); arrow(21, 19, 'L'); },
  line(p, cols, w = 5) {                         // a thick, sparkly pixel line
    for (const pass of [0, 1]) for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)), c = cols[Math.floor(i / 4) % cols.length]; for (let k = 0; k <= n; k++) { const x = lerp(a[0], b[0], k / n), y = lerp(a[1], b[1], k / n), z = pass ? w - 3 : w; box(x - z / 2, y - z / 2, z, z, pass ? mix(c, '#ffffff', .65) : c); } }
  },
  drawInk() {
    for (const l of S.lines) this.line(l, this.ink()); if (S.live && this.rooms[S.room].draws) { this.line(S.live, this.ink()); const e = S.live[S.live.length - 1]; glow(e[0], e[1], 18, '#fff6c8', .7); }
    for (const m of S.magic) {                   // wobbly line, then perfect shape, then off it flies
      const u = clamp(m.t / .16, 0, 1), c = spell(m.id).c, v = clamp((m.t - .2) / .3, 0, 1), k = 1 - v * .75, [gx, gy] = m.goal || m.at, x = lerp(m.at[0], gx, v * v), y = lerp(m.at[1], gy, v * v); if (!m.goal && v > .9) continue;
      const pts = m.from.map((p, i) => [x + (lerp(p[0], m.to[i][0], u) - m.at[0]) * k, y + (lerp(p[1], m.to[i][1], u) - m.at[1]) * k]); if ('fire leaf heart star'.includes(m.id) && u === 1) pts.push(pts[0]); glow(x, y, 46 * k + 10, c, .6 * (m.goal ? 1 : 1 - v)); this.line(pts, [c], 6 - v * 2);
    }
    for (const b of S.bits) spr(spellIcon(b.i), b.x, b.y, { rot: b.r, a: clamp(b.t * 2, 0, 1) });
  },
  // A dotted shape to follow, with a little light that shows how to draw it
  guide(id, x, y, r, a = 1) {
    const p = pathOf(id, r), c = spell(id).c; G.globalAlpha = a; for (let i = 0; i < p.length; i += 7) box(x + p[i][0] - 1.5, y + p[i][1] - 1.5, 3, 3, c); const n = Math.floor((T * .42 % 1.15) * p.length); if (n < p.length) { for (let i = Math.max(0, n - 26); i <= n; i++) box(x + p[i][0] - 2, y + p[i][1] - 2, 4, 4, mix(c, '#ffffff', Math.round((i - n + 26) / 26 * 5) / 5)); glow(x + p[n][0], y + p[n][1], 16, '#fff6c8', .8 * a); }
    const s = 4 + Math.sin(T * 5); G.fillStyle = '#ffffff'; G.globalAlpha = a; box(x + p[0][0] - s / 2, y + p[0][1] - s / 2, s, s, '#fff'); G.globalAlpha = 1;
  },
  drawCode() { const n = S.code.length, w = n * 20 + 12, x = W / 2 - w / 2, y = tall() ? H * .5 : 206; box(x, y - 12, w, 26, '#ffe07a'); box(x + 2, y - 10, w - 4, 22, '#2c2258'); [...S.code].forEach((d, i) => arrow(x + 16 + i * 20, y + 1, d, '#ffe07a')); const s = SPELLS.find(s => s.keys === S.code && this.can(s.id)); if (s) spr(rune(s.id, 10), x + w + 18, y + 1); },
  // The Professor's talking box at the bottom
  talk(str, keys) {
    const h = tall() ? 72 : 56, y = H - h - 4; box(4, y, W - 8, h, '#ffe07a'); box(6, y + 2, W - 12, h - 4, '#251c4e'); spr(owl(S.t % 4 < .15 ? 'blink' : ''), 34, y + h - 34); const wide = Math.floor((W - 78) / 8), rows = []; let r = '';
    for (const w of str.split(' ')) { if ((r + ' ' + w).trim().length > wide) { rows.push(r); r = w; } else r = (r + ' ' + w).trim(); } rows.push(r); const n = rows.length + (keys ? 1.4 : 0); rows.forEach((s, i) => plain(s, 66, y + h / 2 + (i - (n - 1) / 2) * 13, '#fff'));
    if (keys) { const Y = y + h / 2 + (n - 1) / 2 * 13; plain('Keys:', 66, Y, '#c3b8e0'); [...keys].forEach((d, i) => arrow(116 + i * 15, Y - 1, d, '#ffe07a')); plain(tall() ? 'Space' : 'then Space', 116 + keys.length * 15, Y, '#c3b8e0'); }
  },
  bar() {                                        // the shapes you know. Tap one to see how to draw it.
    const l = this.barList(), x0 = this.barX(), y = H - 35; l.forEach((id, i) => { const x = x0 + i * 33, on = S.ghost && S.ghost.id === id; box(x, y, 31, 33, on ? '#ffe07a' : '#6a55a8'); box(x + 2, y + 2, 27, 29, '#251c4e'); spr(rune(id, 8, 3), x + 17, y + 18); label(i + 1, x + 7, y + 8, '#fff', 8); });
  },
  mixButton(v) {
    const [x, y, w, h] = this.mixAt(), full = v >= 1; box(x, y, w, h, full ? '#fff' : '#6a55a8'); box(x + 2, y + 2, w - 4, h - 4, '#251c4e'); box(x + 2, y + 2, (w - 4) * clamp(v, 0, 1), h - 4, full ? '#b85ad0' : '#5a3f8c'); if (full && !CALM) glow(x + w / 2, y + h / 2, 50, '#ff9eff', .3 + Math.sin(T * 5) * .15);
    spr(icon('mixer'), x + 14, y + h / 2); label('MIX', x + w - 22, y + h / 2 + 1, full ? '#ffe07a' : '#a89ac8');
  },
  hearts(n, max, x, y) { for (let i = 0; i < max; i++) { G.globalAlpha = i < n ? 1 : .22; const c = max > 5 ? Math.min(max - Math.floor(i / 5) * 5, 5) : max; G.drawImage(icon('heart'), Math.round(x - c * 7 + (i % 5) * 14 - 4), Math.round(y + Math.floor(i / 5) * 13)); } G.globalAlpha = 1; },
  // Two spells become one secret spell
  brew(a, b) { const m = mixOf(a, b), fresh = !D().mixes[m.key]; D().mixes[m.key] = 1; D().casts++; if (fresh) pay(8); else Kit.put(); hum('secret'); return { m, fresh }; },
  card(m, fresh, t) {
    const k = Math.min(1, t * 5), x = W / 2, y = tall() ? 200 : 104, w = Math.min(W - 16, 300) * k, h = 96 * k; box(x - w / 2, y - h / 2, w, h, fresh ? '#ffe07a' : '#a89ac8'); box(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 4, '#2c2258'); if (k < 1) return;
    glow(x, y - 20, 44, spell(m.a).c, .4); spr(mixIcon(m), x, y - 20, { s: 2 }); label(m.name, x, y + 12, '#ffe07a'); label(KINDS[m.kind], x, y + 27, '#fff'); label(fresh ? 'New secret! +8 coins' : 'You know this one', x, y + 40, fresh ? '#8ff07a' : '#c3b8e0');
  },
};

/* ═════════ The rooms ═════════ */
game.rooms = {
  /* ───────── The school hall ───────── */
  hub: {
    cell(i) { const c = tall() ? 2 : 4, w = tall() ? 132 : 114, h = tall() ? 90 : 101, x0 = (W - c * w) / 2, y0 = tall() ? 5 : 3; return [x0 + (i % c) * w, y0 + Math.floor(i / c) * h, w, h]; },
    at: (x, y) => ROOMS.findIndex((_, i) => { const [a, b, w, h] = game.rooms.hub.cell(i); return x >= a && x < a + w && y >= b && y < b + h; }),
    click(x, y) { const i = game.rooms.hub.at(x, y); if (i >= 0) { S.sel = i; game.enter(ROOMS[i].id); } return true; },
    draw() {
      G.drawImage(scenery('hall'), 0, 0); const next = this.next();
      ROOMS.forEach((r, i) => {
        const [x, y, w, h] = game.rooms.hub.cell(i), cx = x + w / 2, no = this.why(r.id), on = S.sel === i, dw = 62, dh = h - 24; if (r.id === next) glow(cx, y + h / 2, 74, '#ffe07a', .45 + (CALM ? 0 : Math.sin(T * 3) * .12));
        if (on) G.drawImage(halo(dw + 8, dh + 6), Math.round(cx - dw / 2) - 4, y + 3); G.drawImage(doorArt(r.c, dw, dh), Math.round(cx - dw / 2), y + 7); if (no) box(cx - dw / 2, y + 7, dw, dh, '#1a1438a0'); spr(art('sign', 32, 30, p => { p.rect(2, 2, 28, 26, '#e8b078').rect(4, 4, 24, 22, '#4a3060'); }, true), cx, y + 40); spr(icon(no ? 'lock' : r.icon), cx, y + 40); label(r.name, cx, y + h - 9, on ? '#ffe07a' : '#fff');
        if (r.id === next) { const b = CALM ? 0 : Math.round(Math.sin(T * 5) * 3); arrow(cx + 42, y + 34 + b, 'D', '#ffe07a'); }
      });
      const d = D(); this.talk(S.tip || { exam: 'You know enough for exam ' + (d.exams + 1) + '! Tap the Exam door when you are ready.', lab: 'New door! Mix two shapes in the lab to find a secret spell.', duel: d.beaten === 8 ? 'One last duel. Against... me! Hoo hoo!' : RIVALS[Math.min(8, d.beaten)].name + ' wants to duel you! Try the Duel Club.', class: 'Next class: ' + (SPELLS[d.learned] || {}).name + '! Tap the Class door.', yard: found().length < 28 ? 'You did it all! There are still ' + (28 - found().length) + ' secret spells to find.' : 'You know every spell in the school! Hoo hoo!' }[next]);
    },
  },

  /* ───────── Class: learn one new shape ───────── */
  class: {
    draws: true,
    start(i = 0) { const s = SPELLS[i]; Object.assign(S, { c: { i, s, part: 0, done: 0, misses: 0, show: true, targets: [], look: 0 }, want: s.id }); },
    cast(id, n, m) {
      const c = S.c, [bx, by, bw, bh] = this.board(); if (c.part > 2) return;
      if (c.part < 2) {
        if (id !== c.s.id) { c.say = 'That was ' + spell(id).name + '. Now try ' + c.s.name + '!'; c.show = true; return; }
        c.done++; c.misses = 0; c.say = ''; later(.35, () => { this.splash(id, bx + bw / 2, by + bh / 2, 16); Sound.fx('good'); }); if (c.part === 0) { c.part = 1; c.done = 0; c.show = false; } else if (c.done >= 2) { c.part = 2; c.done = 0; S.want = ''; const pool = ID.slice(0, c.i + 1), other = c.i ? pick(pool.slice(0, -1)) : c.s.id; c.targets = [c.s.id, other, c.i > 1 ? pick(pool.slice(0, -1)) : c.s.id, c.s.id].map((id, k) => ({ id, k, up: 0, gone: 0 })); }
        return;
      }
      const t = c.targets.find(t => !t.gone && t.id === id); if (!t) { c.say = 'Look at the shapes on the targets.'; return; }
      t.gone = .01; c.done++; c.say = ''; const [x, y] = game.rooms.class.targetAt(t.k); m.goal = [x, y]; later(.5, () => { this.splash(id, x, y, 14); Sound.fx('perfect', c.done); }); if (c.done === 4) { c.part = 3; later(1.5, () => classDone(c.i)); }
    },
    miss(g) { const c = S.c; if (c.part < 2) { c.misses++; c.show = true; c.say = g.why === 'small' ? 'Make it bigger. Fill the board!' : c.s.tip; } },
    targetAt(k) { const [x, y, w, h] = game.board(); return [x + w * (.3 + .4 * (k % 2)), y + h * (k < 2 ? .3 : .72)]; },
    step() { const c = S.c; if (c.part === 1 && S.idle > 5) c.show = true; for (const t of c.targets) { t.up += 1 / 60; if (t.gone) t.gone += 1 / 60; } },
    draw() {
      G.drawImage(scenery('room'), 0, 0); const c = S.c, s = c.s, [x, y, w, h] = this.board(), floor = H - (tall() ? 126 : 82); boardArt(x, y, w, h);
      if (c.part < 2) { if (c.show && !S.live && !S.lines.length || c.part === 0) this.guide(s.id, x + w / 2, y + h / 2, Math.min(w, h) * .33, S.live ? .5 : 1); for (let i = 0; i < 3; i++) { const on = i < (c.part ? 1 + c.done : 0); box(x + w - 48 + i * 14, y + h - 16, 9, 9, on ? s.c : '#ffffff40'); } spr(spellIcon(s.id), x + 18, y + 18); label(s.name, x + 32, y + 19, s.c, 8, 'left'); }
      else for (const t of c.targets) { const [a, b] = game.rooms.class.targetAt(t.k), k = Math.min(1, t.up * 3 - t.k * .3); if (k <= 0 || t.gone > .5) continue; spr(art('target', 52, 52, p => { p.flat(26, 26, 24, 24, '#e86f7f').flat(26, 26, 19, 19, '#fff3e0').flat(26, 26, 14, 14, '#e86f7f'); }, true), a, b, { s: k }); badge(a, b, t.id, { s: k }); }
      const hop = S.magic.length ? Math.abs(Math.sin(T * 12)) * 5 : 0, mood = S.magic.length ? 'happy' : T % 4 < .15 ? 'blink' : '', fy = tall() ? 340 : floor + 10; spr(me('front', 0, mood), tall() ? 44 : 78, fy - 16 - hop); const mate = [0, 2, 5, 3, 4, 6, 1, 7]; spr(whoArt(RIVALS[mate[c.i]], 'front', 0, mood && 'happy'), tall() ? 226 : 400, fy - 16 - hop * .6); if (tall()) spr(whoArt(RIVALS[mate[(c.i + 3) % 8]], 'front', 0, mood && 'happy'), 170, fy - 16 - hop * .8); else spr(whoArt(RIVALS[mate[(c.i + 3) % 8]], 'front', 0, mood && 'happy'), 444, fy - 14 - hop * .8);
      this.talk(c.say || (c.part === 0 ? (c.i ? 'Today: ' : 'Welcome! First class: ') + s.name + '. It is a ' + s.shape + '. ' + (S.typed ? 'Copy the keys!' : 'Draw over the dots!') : c.part === 1 ? c.done ? 'Lovely! One more time.' : 'Now you! Draw the ' + s.shape + ' without help.' : c.part === 2 ? 'Target time! Draw the shape on each target.' : 'Hoo hoo! Wonderful!'), c.part < 2 && (S.typed || !matchMedia('(pointer: coarse)').matches) ? s.keys : '');
    },
  },

  /* ───────── Exam: eight questions, six right to pass ───────── */
  exam: {
    draws: true,
    start(n = 0) {                               // questions get trickier with every exam
      const ids = ID.slice(0, n * 2 + 2), fresh = ids.slice(-2), any = () => { let a; do a = pick(ids); while (a === any.last); return any.last = a; };
      const memo = k => { const l = []; while (l.length < k) { const a = pick(ids); if (a !== l[l.length - 1]) l.push(a); } return { k: 'memo', seq: l, q: 'Remember these!' }; };
      const job = id => ({ k: 'job', seq: [id], q: pick(spell(id).jobs) }), name = id => ({ k: 'name', seq: [id], q: 'Cast ' + spell(id).name + '!' });
      const pair = () => { const m = pick(MIXES.filter(m => ids.includes(m.a) && ids.includes(m.b))); return { k: 'pair', seq: [m.a, m.b], q: 'Mix ' + spell(m.a).name + ' and ' + spell(m.b).name + '!' }; };
      S.e = { n, i: 0, good: 0, ph: 'ready', t: 0, max: n > 2 ? 15 : 14, marks: [], list: [name(fresh[0]), name(fresh[1]), job(fresh[0]), job(any()), n ? memo(2) : name(any()), job(fresh[1]), n > 1 ? pair() : n ? name(any()) : job(any()), n > 1 ? memo(3) : n ? memo(2) : name(fresh[0])] };
    },
    ask() { const e = S.e; S.lines = []; S.live = null; S.code = ''; e.at = 0; e.t = 0; e.time = e.max + (e.list[e.i].seq.length - 1) * 5; e.ph = e.list[e.i].k === 'memo' ? 'show' : 'ask'; e.left = [...e.list[e.i].seq]; Sound.fx('click'); },
    act() { if (S.e.ph === 'ready') game.rooms.exam.ask(); },
    click() { if (S.e.ph === 'ready') { game.rooms.exam.ask(); return true; } },
    mark(ok) { const e = S.e; e.ph = 'mark'; e.t = 0; e.marks.push(ok); if (ok) { e.good++; Sound.fx('good'); } else Sound.fx('bad'); },
    cast(id, n, m) {
      const e = S.e, q = e.list[e.i], [x, y] = this.spot(); if (e.ph !== 'ask') return; const right = q.k === 'pair' ? e.left.includes(id) : e.left[0] === id; if (!right) return game.rooms.exam.mark(false);
      e.left.splice(e.left.indexOf(id), 1); this.splash(id, x, y, 12); if (!e.left.length) game.rooms.exam.mark(true);
    },
    step(dt) {
      const e = S.e; e.t += dt; if (e.ph === 'show' && e.t > e.list[e.i].seq.length * 1.3 + .4) { e.ph = 'ask'; e.t = 0; } if (e.ph === 'ask') { if (!S.live) e.time -= dt; if (e.time <= 0) { S.lines = []; game.rooms.exam.mark(false); } }
      if (e.ph === 'mark' && e.t > (e.marks[e.i] ? 1.1 : 2)) { e.i++; if (e.i >= 8) { e.ph = 'end'; examDone(e); } else game.rooms.exam.ask(); }
    },
    draw() {
      G.drawImage(scenery('exam'), 0, 0); const e = S.e, q = e.list[Math.min(7, e.i)], [cx, cy] = this.spot();
      for (let i = 0; i < 9; i++) { const x = (i + .5) * W / 9, y = (i % 2 ? 16 : 26) + Math.sin(T * 1.4 + i) * 3; if (x < 46 && y < 40) continue; spr(art('candle', 12, 20, p => candle(p, 4, 9)), x, y); glow(x, y - 5, 18, '#ffb84a', .35); }
      const w = tall() ? 250 : 270, h = tall() ? 268 : 150, x = W / 2 - w / 2, y = tall() ? 62 : 38; box(x - 2, y - 2, w + 4, h + 4, '#8a5a3c'); box(x, y, w, h, '#fff3d8'); box(x, y, w, 26, '#f0d8a8'); const ink = (s, X, Y, c = '#4a3060') => plain(s, X, Y, c, 'center');
      for (let i = 0; i < 8; i++) { const X = x + w / 2 - 68 + i * 19, ok = e.marks[i]; box(X, y + h - 14, 12, 8, ok == null ? '#d8bc88' : ok ? '#4fae5a' : '#d8606a'); }
      if (e.ph === 'ready') { ink('Exam ' + (e.n + 1), cx, y + 14); ['8 questions. Get 6 right.', 'Read, then draw the shape.', 'Tap the paper to start!'].forEach((s, i) => ink(s, cx, cy - 20 + i * 24, i === 2 ? '#a8408c' : '#4a3060')); }
      else {
        ink(e.ph === 'show' ? 'Remember these!' : q.k === 'memo' ? 'Now draw them in order!' : q.q, cx, y + 14); if (e.ph === 'ask') { const v = clamp(e.time / (e.max + (q.seq.length - 1) * 5), 0, 1); box(x + 10, y + 30, w - 20, 5, '#d8bc88'); box(x + 10, y + 30, (w - 20) * v, 5, v > .3 ? '#5fae7a' : '#e0803c'); }
        const dots = q.seq.length > 1 && (e.ph === 'ask' || e.ph === 'show'); if (e.ph === 'show') { const k = Math.floor(e.t / 1.3); if (q.seq[k] && e.t % 1.3 > .15) badge(cx, cy + 6, q.seq[k], { s: 1 }); } if (dots) q.seq.forEach((_, i) => box(cx - q.seq.length * 9 + i * 18 + 2, y + h - 32, 12, 12, i < q.seq.length - e.left.length ? '#4fae5a' : '#d8bc88'));
        if (e.ph === 'mark') { const ok = e.marks[e.i]; ink(ok ? pick2(e.i) : 'The answer was:', cx, cy - (ok ? 0 : 34), ok ? '#2f8a4a' : '#a8405f'); if (!ok) q.seq.forEach((id, i) => badge(cx + (i - (q.seq.length - 1) / 2) * 42, cy + 8, id)); }
        if (e.ph === 'ask' && q.k === 'job' && !S.live && !S.lines.length) { G.globalAlpha = .9; ink('Which spell helps?', cx, cy + 6, '#b89a70'); G.globalAlpha = 1; }
      }
      const fy = tall() ? 344 : 184; spr(me('front', 0, e.ph === 'mark' && e.marks[e.i] ? 'happy' : ''), tall() ? 44 : 62, fy); spr(whoArt(RIVALS[e.n * 2 % 8], 'front', 0, T % 5 < .15 ? 'blink' : ''), tall() ? 226 : 424, fy);
      this.talk(e.ph === 'ready' ? 'No rush and no worry. You can always try again!' : e.ph === 'show' ? 'Watch closely...' : e.ph === 'mark' ? e.marks[e.i] ? 'Correct! Hoo hoo!' : 'Not quite. Now you know!' : 'Take your time. A fizzle does not count as wrong.');
    },
  },

  /* ───────── Duel: bounce spells back at the other student ───────── */
  duel: {
    draws: true, bar: true,
    start(i = 0) { const r = RIVALS[i], hp = 3 + (charm('heart') ? 1 : 0); S.d = { i, r, hp: r.hp, me: hp, top: hp, balls: [], cool: 2.6, n: 0, weak: null, meter: 0, need: charm('spoon') ? 4 : 5, shield: 0, sleep: 0, mix: null, say: r.hi, sayT: 2.6, wind: 0, hitMe: 0, hitYou: 0, end: '' }; },
    spots: () => tall() ? { me: [60, 336], you: [206, 160] } : { me: [66, 188], you: [414, 188] },
    trick() { const d = S.d; return d.r.trick !== 'all' ? d.r.trick : ['hide', 'pic', 'two', 'swap', 'pair', ''][d.n % 6]; },
    fresh() { const l = known(); let a; do a = pick(l); while (a === S.d.last && l.length > 1); return S.d.last = a; },
    at(b) { const { me, you } = game.rooms.duel.spots(), u = b.back != null ? b.from + (1 - b.from) * 0 - b.from * b.back : b.t; return [lerp(you[0], me[0], u), lerp(you[1] - 14, me[1] - 14, u) - Math.sin(u * Math.PI) * (tall() ? 18 : 62) + (b.k ? 0 : 0)]; },
    throw() {
      const d = S.d, R = game.rooms.duel, k = R.trick(), fly = d.r.fly * (charm('sand') ? 1.15 : 1), ball = (t = 0) => ({ seq: k === 'pair' ? [R.fresh(), R.fresh()] : [R.fresh()], t, fly, trick: k, c: '' }); hum('throw'); d.balls.push(ball()); if (k === 'two') later(1.9, () => { if (!d.end && !d.mix && d.sleep <= 0) { d.balls.push(ball()); hum('throw'); } });
    },
    hurt(n) {                                    // the other student gets bonked
      const d = S.d, [x, y] = game.rooms.duel.spots().you; if (d.end) return; d.hp = Math.max(0, d.hp - n); d.hitYou = .7; Kit.float(x, y - 42, n > 1 ? 'Bonk x' + n + '!' : 'Bonk!', '#ffe07a'); Kit.shake = 4; Sound.fx('jump'); Kit.burst(x, y - 10, 18, ['#ffe07a', '#fff', '#d9a8ff'], { v: 100 });
      if (!d.hp) { d.end = 'win'; d.balls = []; d.weak = null; d.mix = null; d.say = d.r.bye; d.sayT = 9; Sound.fx('win'); later(2.4, () => duelDone(d, true)); }
    },
    ouch() {
      const d = S.d, [x, y] = game.rooms.duel.spots().me; if (d.shield > 0) { d.shield--; hum('shield'); Kit.float(x, y - 40, 'Blocked!', '#8fdcff'); return; }
      d.me--; d.hitMe = .7; Kit.shake = 6; Sound.fx('bad'); Kit.burst(x, y - 10, 16, ['#ff8fb8', '#fff'], { v: 80 }); Kit.float(x, y - 40, 'Bonked!', '#ffb0c0'); if (d.me <= 0) { d.end = 'lose'; d.balls = []; d.weak = null; d.mix = null; S.lines = []; d.say = 'Good duel! Again?'; d.sayT = 9; later(1.8, () => duelDone(d, false)); }
    },
    cast(id, n, m) {
      const d = S.d, R = game.rooms.duel, { you } = R.spots(); if (d.end) return;
      if (d.mix) { if (d.mix.includes(id)) { this.note('Pick a different one!', '#d8ccf0'); return; } d.mix.push(id); m.goal = tall() ? [W / 2, 250] : [W / 2, 110]; if (d.mix.length === 2) later(.5, () => R.secret.call(this)); return; }
      const b = d.balls.filter(b => b.back == null && b.seq[0] === id).sort((a, b) => b.t - a.t)[0];
      if (b) {
        d.meter = Math.min(d.need, d.meter + (n === 3 ? 1.5 : 1)); const at = R.at(b); m.goal = at; if (b.seq.length > 1) { b.seq.shift(); b.t = Math.max(0, b.t - .15); Sound.fx('perfect', 1); return; } b.back = 0; b.from = b.t; Sound.fx('perfect', 3); return;
      }
      if (d.weak && d.weak.id === id) { d.weak = null; d.cool = d.r.gap + .6; d.meter = Math.min(d.need, d.meter + 1); m.goal = [you[0], you[1] - 14]; later(.5, () => { this.splash(id, you[0], you[1] - 14); R.hurt(1); }); return; }
      const near = d.balls.filter(b => b.back == null).sort((a, b) => b.t - a.t)[0]; if (!near && !d.weak) { this.note('Wait for a spell to come!', '#d8ccf0'); return; }
      // A wrong spell makes the magic zoom right at you, so guessing does not work
      Sound.fx('bad'); this.note('Oops, wrong shape! Zoom!', '#ffb0c0'); S.stun = 1.3; d.meter = Math.max(0, d.meter - 2); d.hp = Math.min(d.r.hp, d.hp + 1); if (near) { m.goal = R.at(near); near.t = Math.max(near.t, .93); } else { d.weak = null; d.cool = .4; }
    },
    startMix() { const d = S.d; if (d.mix || d.end || known().length < 2) return; if (d.meter < d.need) { this.note('Bounce spells to fill it!', '#d8ccf0'); Sound.fx('click'); return; } d.mix = []; S.lines = []; hum('brew'); this.note('Draw 2 different shapes!', '#ffb0ff'); },
    secret() {
      const d = S.d, R = game.rooms.duel; if (d.end || !d.mix || d.mix.length < 2) return; const { m, fresh } = this.brew(...d.mix); d.mix = null; d.meter = 0; d.balls = []; d.weak = null; d.cool = 2.6; S.card = { m, fresh, t: 0 }; const { me, you } = R.spots();
      later(1.5, () => { if (d.end) return; if (m.kind === 'shield') d.shield = 2; if (m.kind === 'heal' && d.me < d.top) { d.me++; Kit.float(me[0], me[1] - 40, '+1 heart', '#ff9ec8'); } if (m.kind === 'sleep') { d.sleep = 7; d.say = 'Must... dance!'; d.sayT = 3; } this.splash(m.a, you[0], you[1] - 10); this.splash(m.b, you[0], you[1] - 10); R.hurt(m.kind === 'bonk' ? 3 : 1); });
    },
    key(k) { if (k === 'm') { game.rooms.duel.startMix.call(this); return true; } },
    click(x, y) { if (this.hitMix(x, y)) { game.rooms.duel.startMix.call(this); return true; } },
    step(dt) {
      const d = S.d, R = game.rooms.duel; d.sayT -= dt; d.hitMe = Math.max(0, d.hitMe - dt); d.hitYou = Math.max(0, d.hitYou - dt); if (S.card && (S.card.t += dt) > 2.2) S.card = null; if (d.end) return;
      const k = d.mix ? .12 : 1;                 // time goes slowly while you mix
      for (const b of d.balls) { if (b.back != null) { b.back += dt * 2.2; if (b.back >= 1) { b.gone = true; R.hurt(1); } } else { b.t += dt * k / b.fly; if (b.trick === 'swap' && !b.did && b.t > .3) { b.did = true; b.seq = [R.fresh()]; Sound.fx('flip'); } if (b.t >= 1) { b.gone = true; R.ouch(); } } } d.balls = d.balls.filter(b => !b.gone); if (d.end) return;
      if (d.sleep > 0) { d.sleep -= dt; if (!d.weak && !S.card && !d.mix) d.weak = { id: R.fresh(), t: 5 }; } if (d.weak && !d.mix && (d.weak.t -= dt) <= 0) { d.weak = null; d.cool = d.r.gap; }
      if (d.wind > 0) { if ((d.wind -= dt * k) <= 0) R.throw(); return; }
      if (!d.balls.length && !d.weak && !d.mix && !S.card && d.sleep <= 0 && (d.cool -= dt) <= 0) { d.n++; d.cool = d.r.gap; if (d.n % 3 === 0) d.weak = { id: R.fresh(), t: 6.5 }; else d.wind = .6; }
    },
    draw() {
      const d = S.d, R = game.rooms.duel, { me: A, you: B } = R.spots(); G.drawImage(scenery('duel', d.i === 8 ? 3 : d.i >> 1), 0, 0);
      const face = tall() ? 'back' : 'right', wig = h => h > 0 && !CALM ? Math.sin(T * 40) * 3 : 0; spr(me(d.end === 'win' ? 'front' : face, 0, d.end === 'win' ? 'happy' : ''), A[0] + wig(d.hitMe), A[1] - 6 - (d.end === 'win' ? Math.abs(Math.sin(T * 9)) * 8 : 0)); if (d.shield > 0) { glow(A[0], A[1] - 6, 46, '#8fdcff', .5); spr(art('bubble', 72, 72, p => { for (let i = 0; i < 80; i++) { const a = i / 80 * TAU; p.rect(35 + Math.cos(a) * 33, 35 + Math.sin(a) * 33, 2, 2, i % 9 < 6 ? '#bfeaff' : '#fff'); } }), A[0], A[1] - 4, { rot: T * .4 }); }
      const dance = d.sleep > 0 || d.hitYou > 0; spr(whoArt(d.r, tall() ? 'front' : dance || d.end ? 'front' : 'left', 0, d.end === 'lose' ? 'happy' : dance ? 'blink' : ''), B[0] + wig(d.hitYou), B[1] - 6 - (d.wind > 0 ? 5 : 0) - (d.sleep > 0 ? Math.abs(Math.sin(T * 6)) * 7 : 0), { flip: d.sleep > 0 && Math.sin(T * 6) > 0 }); if (d.hitYou > 0 || d.end === 'win') for (let i = 0; i < 3; i++) { const a = T * 5 + i * TAU / 3; spr(icon('star'), B[0] + Math.cos(a) * 24, B[1] - 34 + Math.sin(a) * 6, { s: .6 }); }
      this.hearts(d.me, d.top, A[0], A[1] + (tall() ? 40 : 34)); this.hearts(d.hp, d.r.hp, B[0], tall() ? B[1] - 88 : 8);
      if (d.weak) { const y = B[1] - (tall() ? 62 : 66), v = d.weak.t; badge(B[0] - (tall() ? 58 : 0), tall() ? B[1] - 14 : y, d.weak.id, { s: v < 1.5 && !CALM ? 1 + Math.sin(T * 14) * .06 : 1 }); label('Now!', B[0] - (tall() ? 58 : 0), (tall() ? B[1] - 14 : y) - 26, '#ffe07a'); }
      for (const b of d.balls) { const [x, y] = R.at(b), c = b.trick === 'hide' && b.t < .38 && b.back == null ? null : b.seq[0]; glow(x, y, 34, c ? spell(c).c : '#c3b8e0', .7); badge(x, y, c, { pic: b.trick === 'pic' }); if (b.seq.length > 1) badge(x + 30, y - 6, b.seq[1], { s: .8 }); }
      if (d.sayT > 0) { const w = d.say.length * 8 + 14, x = clamp(B[0] - w / 2, 4, W - w - 4), y = tall() ? 54 : 92; box(x, y - 10, w, 20, '#fff'); box(B[0] - 4, y + 9, 8, 4, '#fff'); plain(d.say, x + 7, y + 1, '#3a2458'); }
      if (d.mix) { box(0, 0, W, H, '#1a143890'); [0, 1].forEach(i => { const X = W / 2 - 26 + i * 52, Y = 62; if (d.mix[i]) badge(X, Y, d.mix[i]); else spr(art('slot', 38, 38, p => p.flat(19, 19, 17, 17, '#ffe07a').flat(19, 19, 15, 15, '#2c2258')), X, Y); }); }
      this.bar(); this.mixButton(d.meter / d.need); if (S.card) this.card(S.card.m, S.card.fresh, S.card.t);
      if (d.i === 0 && !d.end && !d.mix && !S.live && d.sayT <= 0 && d.hp > 2) label(d.weak ? 'Draw the shape by the bear!' : d.balls.length ? 'Draw the shape to bounce it!' : '', W / 2, tall() ? 252 : 46, '#ffe07a'); if (d.meter >= d.need && !d.mix && !S.card && !d.end) label(S.typed ? 'Press M to mix!' : 'Tap MIX!', this.mixAt()[0] + 32, this.mixAt()[1] - 10, '#ffb0ff');
    },
  },

  /* ───────── Slime Yard: draw the shapes over the slimes ───────── */
  yard: {
    draws: true, bar: true,
    start() { const h = 3 + (charm('heart') ? 1 : 0); S.y = { me: h, top: h, wave: 0, foes: [], left: 0, next: 0, rest: 1.2, combo: 0, meter: 0, need: charm('spoon') ? 5 : 7, mix: null, coins: 0, slow: 0, shield: 0 }; },
    pool: () => ID.slice(0, Math.max(2, D().learned)),
    at(f) { const u = f.t; return tall() ? [[52, 135, 218][f.lane], lerp(56, 332, u)] : [lerp(W + 10, 92, u), [104, 154, 204][f.lane]]; },
    spawn() {
      const y = S.y, R = game.rooms.yard, l = R.pool(), king = y.wave % 5 === 0 && y.left === 1, n = king ? 4 : y.wave > 2 && Math.random() < Math.min(.5, .12 + y.wave * .03) ? 2 : 1, seq = []; while (seq.length < n) { const a = pick(l); if (a !== seq[seq.length - 1]) seq.push(a); } let lane; do lane = rand(3); while (lane === y.lane); y.lane = lane;
      y.foes.push({ seq, lane, king, t: 0, fly: (king ? 27 : Math.max(9.5, 17 - y.wave * .5) + (n - 1) * 3) * (charm('sand') ? 1.15 : 1) * (tall() ? .95 : 1), pic: y.wave > 3 && !king && Math.random() < .25, c: king ? '#b58fe8' : pick(['#7fd86a', '#6fc8e0', '#ff9ec0', '#ffc860']) }); y.left--; if (king) { this.note('The slime king!', '#d9a8ff'); Sound.fx('howl', 200); }
    },
    cast(id, n, m) {
      const y = S.y, R = game.rooms.yard; if (y.mix) { if (y.mix.includes(id)) { this.note('Pick a different one!', '#d8ccf0'); return; } y.mix.push(id); m.goal = [W / 2, tall() ? 190 : 100]; if (y.mix.length === 2) later(.5, () => R.secret.call(this)); return; }
      const f = y.foes.filter(f => !f.out && f.seq[0] === id).sort((a, b) => b.t - a.t)[0]; if (!f) { if (y.foes.some(f => !f.out)) { y.combo = 0; S.stun = .5; Sound.fx('bad'); this.note('No slime has that shape', '#ffb0c0'); } return; }
      y.combo++; y.meter = Math.min(y.need, y.meter + 1); f.seq.shift(); const [x, q] = R.at(f); m.goal = [x, q - 6]; f.t = Math.max(0, f.t - (f.king ? .06 : .03)); const p = (8 + n * 2 + Math.min(10, y.combo)) * 1; Kit.score += p; if (!f.seq.length) R.pop(f, .48); later(.48, () => { this.splash(id, x, q, 10); Kit.float(x, q - 30, '+' + p, spell(id).c); Sound.fx('perfect', Math.min(7, y.combo - 1)); });
    },
    pop(f, wait) { f.out = 1; f.wait = wait; f.seq = []; },
    startMix() { const y = S.y; if (y.mix) return; if (y.meter < y.need) { this.note('Pop slimes to fill it!', '#d8ccf0'); Sound.fx('click'); return; } y.mix = []; S.lines = []; hum('brew'); this.note('Draw 2 different shapes!', '#ffb0ff'); },
    secret() {
      const y = S.y, R = game.rooms.yard; if (!y.mix || y.mix.length < 2) return; const { m, fresh } = this.brew(...y.mix); y.mix = null; y.meter = 0; S.card = { m, fresh, t: 0 }; if (fresh) y.coins += 8;
      later(1.4, () => { for (const f of y.foes) { if (f.out) continue; const [a, b] = R.at(f); this.splash(pick([m.a, m.b]), a, b, 8); Kit.score += 10; if (f.king && f.seq.length > 2) f.seq = f.seq.slice(-2); else R.pop(f, 0); } Sound.fx('win'); if (m.kind === 'heal') y.me = Math.min(y.top, y.me + 1); if (m.kind === 'shield') y.shield = 2; if (m.kind === 'sleep') y.slow = 8; if (m.kind === 'bonk') Kit.score += 20; });
    },
    key(k) { if (k === 'm') { game.rooms.yard.startMix.call(this); return true; } }, click(x, y) { if (this.hitMix(x, y)) { game.rooms.yard.startMix.call(this); return true; } },
    step(dt) {
      const y = S.y, R = game.rooms.yard, k = y.mix || S.card ? .1 : y.slow > 0 ? .5 : 1; y.slow -= dt; if (S.card && (S.card.t += dt) > 2) S.card = null;
      for (const f of y.foes) { if (f.out) { if ((f.wait -= dt) <= 0) f.out += dt * 3; continue; } f.t += dt * k / f.fly; if (f.t >= 1) { f.gone = true; const [a, b] = R.at(f); if (y.shield > 0) { y.shield--; hum('shield'); Kit.float(a, b - 20, 'Blocked!', '#8fdcff'); continue; } y.me--; y.combo = 0; Sound.fx('plop'); Kit.shake = 5; Kit.burst(a, b, 20, [f.c, '#fff'], { v: 90 }); Kit.float(a + (tall() ? 0 : 30), b - 20, 'Splat!', '#ffb0c0'); } }
      y.foes = y.foes.filter(f => !f.gone && !(f.out > 2)); if (y.me <= 0) { S.lines = []; y.mix = null; Kit.over('Slimed! What fun!'); return; }
      if (y.rest > 0) { if ((y.rest -= dt) <= 0) { y.wave++; y.left = Math.min(14, 3 + y.wave); y.next = .3; this.note('Wave ' + y.wave + '!', '#ffe07a'); } return; }
      if (y.left > 0) { if ((y.next -= dt * k) <= 0) { R.spawn.call(this); y.next = Math.max(1.7, 4 - y.wave * .22); } } else if (!y.foes.length) { const c = 2 + Math.floor(y.wave / 2); pay(c); y.coins += c; Kit.float(W / 2, H / 2, 'Wave done! +' + c + ' coins'); Sound.fx('buy'); y.rest = 2.2; }
    },
    draw() {
      const y = S.y, R = game.rooms.yard; G.drawImage(scenery('yard'), 0, 0); const [mx, my] = tall() ? [40, 388] : [32, 152]; spr(me(tall() ? 'back' : 'right', 0), mx, my); if (y.shield > 0) glow(mx, my, 44, '#8fdcff', .6); this.hearts(y.me, y.top, tall() ? 110 : 34, tall() ? 384 : 190);
      for (const f of [...y.foes].sort((a, b) => R.at(a)[1] - R.at(b)[1])) {
        const [a, b] = R.at(f), hop = Math.abs(Math.sin(T * 4 + f.lane * 2)) * 4, s = f.out > 1 ? f.out : 1, img = slimeArt(f.c, !!f.king); spr(img, a, b - hop - (f.king ? 8 : 0) - (s - 1) * 30, { sx: s * (1 + hop * .01), sy: s, a: f.out > 1 ? clamp(2 - f.out, 0, 1) : 1 });
        const n = f.seq.length, top = b - (f.king ? 50 : 32); f.seq.forEach((id, i) => { if (i > 2) return; badge(tall() ? a + (i - Math.min(2, n - 1) / 2) * 27 : a + (f.king ? 48 : 36) + i * 32, tall() ? Math.max(20, top) : b - 2, id, { s: i ? .75 : 1, pic: f.pic }); });
      }
      if (y.mix) { box(0, 0, W, H, '#1a143890'); [0, 1].forEach(i => { const X = W / 2 - 26 + i * 52, Y = tall() ? 120 : 66; if (y.mix[i]) badge(X, Y, y.mix[i]); else spr(art('slot', 38, 38, p => p.flat(19, 19, 17, 17, '#ffe07a').flat(19, 19, 15, 15, '#2c2258')), X, Y); }); }
      this.bar(); this.mixButton(y.meter / y.need); if (S.card) this.card(S.card.m, S.card.fresh, S.card.t); if (Kit.state === 'play' && y.wave < 2 && !S.live && !S.note) label('Draw the shape over a slime!', W / 2, tall() ? 48 : 44, '#ffe07a'); else if (y.meter >= y.need && !y.mix && !S.card) label(S.typed ? 'Press M!' : 'Tap MIX!', this.mixAt()[0] + 32, this.mixAt()[1] - 10, '#ffb0ff');
    },
  },

  /* ───────── Practice: draw anything, no pressure ───────── */
  practice: {
    draws: true, bar: true,
    start() { S.p = { show: known().slice(-1)[0] || 'fire', last: null }; },
    pick(id) { S.p.show = id; S.p.last = null; S.ghost = null; },
    cast(id, n, m, o) { S.p.show = id; S.p.last = { id, neat: o.neat, typed: o.typed, t: S.t }; S.p.casts = (S.p.casts || 0) + 1; const [x, y] = this.spot(); later(.4, () => this.splash(id, x, y, 14)); Sound.fx(n === 3 ? 'gem' : 'good'); Kit.put(); },
    miss(g) { const id = g.near; S.p.last = { bad: g.why === 'small' ? 'Too tiny! Draw it bigger.' : id ? 'A bit like ' + spell(id).name + '.' : 'I see a scribble!', t: S.t }; if (id && this.can(id)) S.p.show = id; },
    draw() {
      G.drawImage(scenery('room'), 0, 0); const p = S.p, [x, y, w, h] = this.board(), l = p.last; boardArt(x, y, w, h); if (!S.live && !S.lines.length && !S.magic.length) this.guide(p.show, x + w / 2, y + h / 2, Math.min(w, h) * .33, .9); const best = D().neat[p.show] || 0; spr(spellIcon(p.show), x + 18, y + 18); label('Best ' + best + '%', x + 32, y + 19, '#fff', 8, 'left'); for (let i = 0; i < 3; i++) { G.globalAlpha = best && i < medal(best) ? 1 : .2; spr(icon('star'), x + w - 54 + i * 20, y + 18); } G.globalAlpha = 1;
      const str = l ? l.bad || spell(l.id).name + (l.typed ? '! Nice typing.' : '! ' + l.neat + '% neat.') : 'Draw any shape you know!'; label(str, x + w / 2, y + h - 13, l && l.bad ? '#d8ccf0' : '#ffe07a'); const y2 = tall() ? 336 : 178, hop = S.magic.length ? Math.abs(Math.sin(T * 12)) * 5 : 0; spr(me('front', 0, hop ? 'happy' : ''), tall() ? 44 : 74, y2 - hop); spr(owl(hop ? 'happy' : ''), tall() ? 226 : 410, y2 - 2);
      if (!tall()) label('Tap a shape below to see it', W / 2, 208, '#c3b8e0'); else label('Tap a shape to see it', W / 2, 386, '#c3b8e0'); this.bar();
    },
  },

  /* ───────── Mixing Lab: two shapes make a secret ───────── */
  lab: {
    draws: true, bar: true,
    start() { S.m = { put: [], ph: 'draw', t: 0 }; game.rooms.lab.clue(); },
    clue() { const l = known(), left = MIXES.filter(m => !D().mixes[m.key] && l.includes(m.a) && l.includes(m.b)); S.m.left = left.length; S.m.hint = left.length ? pick(left) : null; },
    cast(id, n, m) { const q = S.m; if (q.ph === 'card') { if (q.t < .8) return; q.ph = 'draw'; q.put = []; S.card = null; } if (q.ph !== 'draw' || q.put.length > 1) return; const pot = tall() ? [W / 2, 300] : [W / 2, 186]; m.goal = pot; if (q.put.includes(id)) { this.note('Two the same? Try another!', '#d8ccf0'); later(.5, () => hum('fizz')); return; } q.put.push(id); later(.5, () => { this.splash(id, pot[0], pot[1] - 16, 10); Sound.fx('plop'); }); if (q.put.length === 2) { later(.7, () => { q.ph = 'brew'; q.t = 0; hum('brew'); }); } },
    act() { const q = S.m; if (q.ph === 'card' && q.t > .8) { q.ph = 'draw'; q.put = []; S.card = null; } }, click(x, y) { const q = S.m; if (q.ph === 'card' && q.t > .8 && this.barAt(x, y) < 0) { game.rooms.lab.act(); return true; } },
    step(dt) { const q = S.m; q.t += dt; if (S.card) S.card.t += dt; if (q.ph === 'brew' && q.t > 1.1) { const { m, fresh } = this.brew(...q.put); S.card = { m, fresh, t: 0 }; q.ph = 'card'; q.t = 0; game.rooms.lab.clue(); for (const c of [m.a, m.b]) this.splash(c, W / 2, tall() ? 300 : 196, 12); } },
    draw() {
      G.drawImage(scenery('lab'), 0, 0); const q = S.m, cx = W / 2, cy = tall() ? 304 : 190, wob = q.ph === 'brew' && !CALM ? Math.sin(T * 34) * 2 : 0, c = q.put.length ? spell(q.put[q.put.length - 1]).c : '#8fe07a'; glow(cx, cy - 20, 80, c, .35);
      spr(art('pot' + c, 116, 76, p => { p.rect(18, 66, 8, 9, '#2a2444').rect(90, 66, 8, 9, '#2a2444'); p.ball(58, 42, 50, 32, '#4a4668', .1); p.flat(58, 18, 48, 11, '#6a6690').flat(58, 18, 43, 8.5, '#1e1a34').flat(58, 20, 40, 7, c).flat(48, 19, 14, 2.5, mix(c, '#ffffff', .5)); }, true), cx + wob, cy); for (let i = 0; i < 6; i++) { const u = (T * .5 + i / 6) % 1; spr(art('pop' + c, 10, 10, p => p.ball(5, 5, 4, 4, c, .8)), cx - 32 + i * 13 + Math.sin(T * 3 + i) * 3, cy - 20 - u * 46, { s: 1 - u * .5, a: 1 - u }); }
      [0, 1].forEach(i => { const X = cx - 28 + i * 56, Y = tall() ? 86 : 32; if (q.put[i]) badge(X, Y, q.put[i]); else spr(art('slot', 38, 38, p => p.flat(19, 19, 17, 17, '#ffe07a').flat(19, 19, 15, 15, '#2c2258')), X, Y); }); label('+', cx, tall() ? 86 : 32, '#ffe07a', 16);
      const y2 = tall() ? 352 : 182; spr(me('front', 0, q.ph === 'card' ? 'happy' : ''), tall() ? 40 : 132, y2); if (!tall()) spr(owl(q.ph === 'card' ? 'happy' : ''), 348, y2 - 2); if (S.card) this.card(S.card.m, S.card.fresh, S.card.t);
      else if (!S.live && !S.lines.length && !q.put.length) label('Draw two shapes', cx, tall() ? 130 : 78, '#ffe07a');
      const s = q.hint && q.ph !== 'card' ? 'Hint: something ' + spell(q.hint.a).clue + ' and ' + spell(q.hint.b).clue : q.hint ? 'Draw again to mix more' : D().learned < 8 ? 'Learn more shapes to find more!' : 'You found every secret!'; if (tall() && s.length > 31) { const k = s.indexOf(' ', 14); label(s.slice(0, k), cx, 392, '#fff'); label(s.slice(k + 1), cx, 404, '#fff'); } else label(s, cx, H - 44, '#fff'); this.bar();
    },
  },
};
const pick2 = i => ['Correct!', 'Well done!', 'Yes!', 'Magic!'][i % 4];
function boardArt(x, y, w, h) { G.drawImage(art('board' + w, w, h, (p, r) => { p.rect(0, 0, w, h, '#8a5a3c').rect(0, 0, w, 2, '#c98a56').rect(0, h - 3, w, 3, '#5c3a34').rect(6, 6, w - 12, h - 12, '#234a48').rect(6, 6, w - 12, 2, '#183634'); for (let i = 0; i < 60; i++) p.rect(8 + r() * (w - 40), 10 + r() * (h - 24), 6 + r() * 20, 1, '#2b5552'); p.rect(20, h - 5, 14, 3, '#fff').rect(38, h - 5, 9, 3, '#ff9ec8'); }), x, y); }

/* ═════════ Pages: lessons, results, the book and the shop ═════════ */
const btn = (label, go, main, off) => el('button', { className: main ? 'main' : '', disabled: !!off, onclick: () => { Sound.start(); Sound.fx('click'); go(); } }, label);
const toRoom = (room, arg) => () => { Kit.resume(); game.go(room, arg); };
const row = (img, title, text, ...rest) => el('div', { className: 'item' }, pic(img, Math.min(66, img.width * 2)), el('div', {}, el('b', {}, title), text), ...rest);
function page(title, nodes) { Kit.state = 'popup'; Kit.from = 'play'; S.live = null; S.lines = []; Kit.menu(el('h1', {}, title), ...nodes); }
function classDone(i) {
  const first = i >= D().learned, n = first ? 10 : 3; if (first) D().learned = i + 1; pay(n); Sound.fx('win'); const s = SPELLS[i], more = game.next();
  page('You learned ' + s.name + '!', [pic(rune(s.id, 30, 5), 120), el('p', {}, s.about + ' You earned ' + n + ' coins.'), el('div', { className: 'row' }, more === 'class' ? btn('Next class: ' + SPELLS[D().learned].name, toRoom('class', D().learned), true) : more === 'exam' ? btn('Take exam ' + (D().exams + 1), toRoom('exam', D().exams), true) : btn('Back to the hall', toRoom('hub'), true), more === 'class' || more === 'exam' ? btn('Back to the hall', toRoom('hub')) : null)]);
}
function examDone(e) {
  const ok = e.good >= 6, first = ok && e.n >= D().exams, n = ok ? first ? 15 + e.n * 5 + (e.good - 6) * 5 : 4 : 1; if (first) D().exams = e.n + 1; pay(n); Sound.fx(ok ? 'win' : 'lose'); if (ok) Kit.burst(W / 2, H / 2, 50, ['#ffe07a', '#ff8fb8', '#8fdcff', '#8ff07a'], { v: 150, life: 1.3 });
  const open = ok && first ? ['The Mixing Lab and the Duel Club are open!', 'New classes and duels are open!', 'New classes and duels are open!', 'You passed every exam! Two more duels, then the Professor.'][e.n] : '';
  page(ok ? 'Grade: ' + LETTERS[e.good] : 'Almost!', [pic(whoArt(RIVALS[8], '', 0, ok ? 'happy' : ''), 100), el('p', { className: 'big' }, e.good + ' of 8 right'), el('p', {}, ok ? 'You passed! You earned ' + n + ' coins. ' + open : 'You need 6 to pass. Practice a little and try again. You got 1 coin for being brave.'), el('div', { className: 'row' }, ok ? btn('Back to the hall', toRoom('hub'), true) : btn('Try again', toRoom('exam', e.n), true), ok ? null : btn('Practice', toRoom('practice')), ok ? null : btn('Back to the hall', toRoom('hub')))]);
}
function duelDone(d, win) {
  const first = win && d.i >= D().beaten, n = win ? first ? 15 + d.i * 5 : 5 : 2; if (first) D().beaten = d.i + 1; const grad = first && d.i === 8; if (grad && !D().own.includes('rainbow')) D().own.push('rainbow'); pay(n); if (!win) Sound.fx('lose');
  page(grad ? 'You graduated!' : win ? 'You won the duel!' : 'Good try!', [pic(grad ? icon('cup') : whoArt(d.r, 'front', 0, win ? 'blink' : 'happy'), grad ? 88 : 100), el('p', {}, grad ? 'Hoo hoo! You are a real spell master now. You earned ' + n + ' coins and the Rainbow ink!' : win ? d.r.name + ' says: ' + d.r.bye + ' You earned ' + n + ' coins.' : d.r.name + ' won this time. You still get ' + n + ' coins. Tip: look at the shape first, then draw.'),
    el('div', { className: 'row' }, btn(win ? 'Back to the hall' : 'Duel again', win ? toRoom('hub') : toRoom('duel', d.i), true), win ? btn('Duel again', toRoom('duel', d.i)) : btn('Practice', toRoom('practice')), win ? null : btn('Back to the hall', toRoom('hub')))]);
}
const listPage = (title, text, items) => { Kit.popup(title, [text ? el('p', {}, text) : null, el('div', { className: 'list' }, ...items)].filter(Boolean)); const m = $('menu').querySelector('.list button.main'); if (m) m.focus({ preventScroll: true }); };
function pickClass() {
  const d = D(); listPage('Classes', d.learned >= (d.exams + 1) * 2 && d.exams < 4 ? 'Pass exam ' + (d.exams + 1) + ' to open more classes.' : 'One class, one new shape.', SPELLS.map((s, i) => { const has = i < d.learned, open = has || i === d.learned && d.learned < (d.exams + 1) * 2; return row(open ? rune(s.id, 12, 4) : icon('lock'), (i + 1) + '. ' + (open ? s.name : '???'), has ? 'You know this one' : open ? 'New shape: ' + s.shape : 'Not open yet', btn(has ? 'Again' : 'Start', toRoom('class', i), i === d.learned && open, !open)); }));
}
function pickExam() {
  const d = D(); listPage('Exams', '8 questions. Get 6 right to pass.', [0, 1, 2, 3].map(i => { const open = i < d.exams || i === d.exams && d.learned >= (i + 1) * 2; return row(icon(open ? 'scroll' : 'lock'), 'Exam ' + (i + 1), i < d.exams ? 'Passed!' : 'Shapes 1 to ' + (i * 2 + 2), btn(i < d.exams ? 'Again' : 'Start', toRoom('exam', i), i === d.exams && open, !open)); }));
}
function pickDuel() {
  const d = D(); listPage('Duel Club', 'Draw the shape on each spell to bounce it back!', RIVALS.map((r, i) => { const open = duelOpen(i); return row(open ? whoArt(r, 'front', 0, '') : icon('lock'), open ? r.name : '???', i < d.beaten ? 'You won! ' + r.about : open ? r.about : i > d.beaten && duelOpen(d.beaten) ? 'Win the duel before this one' : 'Pass more exams first', btn(i < d.beaten ? 'Again' : 'Duel', toRoom('duel', i), i === d.beaten && open, !open)); }));
}
const starRow = n => el('span', { ariaLabel: n + ' of 3 stars', style: 'white-space: nowrap' }, ...[1, 2, 3].map(i => { const s = pic(icon('star'), 22); s.style.opacity = i <= n ? 1 : .2; return s; }));
function book(tab = 'shapes') {
  mend(); const d = D(), tabs = [['shapes', 'Shapes'], ['secret', 'Secret spells'], ['notes', 'My notes']], a = { U: '↑', D: '↓', L: '←', R: '→' };
  const list = tab === 'shapes' ? SPELLS.map((s, i) => i < d.learned ? row(rune(s.id, 14, 4), (i + 1) + '. ' + s.name, el('span', {}, s.about + ' Keys: ' + [...s.keys].map(k => a[k]).join(' ') + ' ', d.neat[s.id] ? starRow(medal(d.neat[s.id])) : '')) : row(icon('lock'), (i + 1) + '. ???', 'Learn this one in class.'))
    : tab === 'secret' ? MIXES.map(m => { const has = d.mixes[m.key], can = known().includes(m.a) && known().includes(m.b); return has ? row(mixIcon(m), m.name, m.about + ' ' + spell(m.a).name + ' + ' + spell(m.b).name + '. ' + KINDS[m.kind] + '.') : row(icon('mixer'), '???', can ? 'Hint: ' + spell(m.a).clue + ' and ' + spell(m.b).clue : 'Learn more shapes first.'); })
    : [row(icon('hat'), 'Shapes learned', d.learned + ' of 8'), row(icon('scroll'), 'Exams passed', d.exams + ' of 4'), row(icon('swords'), 'Duels won', d.beaten + ' of 9'), row(icon('mixer'), 'Secret spells', found().length + ' of 28'), row(icon('star'), 'Neatest shape', (() => { const b = known().filter(i => d.neat[i]).sort((a, b) => d.neat[b] - d.neat[a])[0]; return b ? spell(b).name + ', ' + d.neat[b] + '% neat' : 'Draw some shapes first'; })()), row(icon('chalk'), 'Spells cast', String(d.casts)), row(icon('slime'), 'Slime Yard best', (d.best.yard || 0) + ' points')];
  Kit.popup('Spell Book', [el('div', { className: 'row' }, ...tabs.map(([k, n]) => { const b = btn(n, () => book(k)); b.setAttribute('aria-pressed', k === tab); if (k === tab) b.style.borderColor = 'var(--accent)'; return b; })), el('div', { className: 'list' }, ...list)]);
}
function shop() {
  mend(); const d = D(), m = $('menu'), dab = c => { const p = new Px(40, 40); Reader.even(Reader.SHOW.wind.map(([x, y]) => [20 + x * 15, 20 + y * 15]), 90).forEach(([x, y], i) => p.rect(x - 2, y - 2, 4, 4, c[Math.floor(i / 6) % c.length])); return p.outline().c; };
  const item = (o, slot, img, text) => { const own = !o.cost || d.own.includes(o.id), on = slot && d.wear[slot] === o.id; const b = btn(on ? 'Using' : own ? slot ? 'Use' : 'Yours' : o.cost + ' coins', () => { if (!own) { d.own.push(o.id); d.coins -= o.cost; Sound.fx('buy'); } if (slot) d.wear[slot] = o.id; Kit.put(); const y = m.scrollTop; shop(); m.scrollTop = y; }, false, on || own && !slot || !own && d.coins < o.cost); b.setAttribute('aria-label', o.name + ', ' + b.textContent); return row(img, o.name, text || (!own && d.coins < o.cost ? 'Need ' + (o.cost - d.coins) + ' more' : ''), b); };
  const part = (t, l) => [el('p', {}, t), el('div', { className: 'list' }, ...l)];
  Kit.popup('Magic Shop', [el('p', {}, 'You have ' + d.coins + ' coins.'), ...part('Lucky charms', CHARMS.map(o => item(o, '', icon(o.icon), o.about))), ...part('Magic ink', INKS.map(o => item(o, 'ink', dab(o.c)))), ...part('Hats', CAPS.map(o => item(o, 'hat', drawChar({ ...STUDENTS.find(s => s.id === d.wear.who).look, hat: o.id, scarf: '#8a5cc8' })))), ...part('Students', STUDENTS.map(o => item(o, 'who', drawChar({ ...o.look, hat: d.wear.hat, scarf: '#8a5cc8' }))))]);
}
// Only the first finger draws, so a resting hand does not spoil the shape
for (const k of ['pointerdown', 'pointermove', 'pointerup']) document.addEventListener(k, e => { if (!e.isPrimary && e.target.id === 'world') e.stopImmediatePropagation(); }, true);
Kit.run(game);
