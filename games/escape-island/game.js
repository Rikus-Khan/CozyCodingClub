'use strict';
/* Escape the Island, part 3: the game you see and touch.
   It draws the places, listens to taps and keys, and asks rules.js what happens. */

/* ───────── Where everything stands ─────────
   Each thing has a place on wide screens, a place on tall phones, and how big its tap area is. */
const AT = {
  beach: {
    boat: [92, 158, 74, 176, 104, 96], barrel: [182, 160, 162, 186, 36, 42], sandcastle: [256, 166, 214, 208, 50, 46], palm: [332, 132, 246, 166, 30, 96], bottle: [208, 200, 146, 230, 38, 30],
    ball: [66, 238, 60, 270, 32, 32], starfish: [126, 226, 86, 316, 32, 32], coral: [186, 238, 140, 276, 34, 34], driftwood: [252, 232, 194, 310, 46, 30], anchor: [322, 220, 240, 262, 34, 38],
  },
  jungle: {
    totem: [42, 148, 28, 188, 42, 112], monkey: [112, 158, 86, 188, 46, 54], bananas: [214, 92, 164, 100, 54, 54], saptree: [310, 122, 230, 162, 56, 144], log: [190, 188, 128, 236, 86, 38], bush: [100, 208, 40, 262, 56, 40], stump: [262, 192, 206, 252, 46, 38], fireflies: [350, 196, 234, 286, 50, 40],
  },
  lagoon: { waterfall: [194, 104, 135, 134, 84, 130], heads: [72, 134, 42, 176, 46, 108], reeds: [322, 164, 232, 212, 50, 62], pads: [246, 206, 186, 256, 92, 40] },
  hill: { door: [318, 178, 212, 224, 34, 46], telescope: [44, 180, 38, 226, 48, 54], goat: [178, 176, 112, 238, 58, 52], crates: [254, 198, 150, 288, 54, 50] },
  cave: { dark: [194, 150, 135, 190, 300, 130], chest: [310, 196, 218, 268, 56, 50], crystals: [184, 176, 96, 250, 120, 74], spider: [58, 116, 36, 138, 52, 66], painting: [314, 122, 188, 168, 84, 52] },
};
// Six standing places for each thing to count. The game uses 2 to 6 of them.
const COUNT_AT = {
  crab: [[156, 196, 104, 238], [288, 206, 188, 252], [360, 206, 250, 224], [160, 256, 116, 340], [222, 256, 172, 338], [294, 250, 26, 246]],
  mushroom: [[54, 226, 66, 306], [146, 226, 104, 290], [178, 246, 142, 322], [230, 226, 166, 288], [304, 224, 200, 318], [262, 248, 72, 334]],
  duck: [[74, 214, 48, 254], [128, 198, 100, 244], [164, 230, 116, 290], [104, 242, 60, 292], [222, 244, 164, 316], [300, 226, 92, 326]],
  tulip: [[96, 214, 74, 286], [126, 240, 110, 314], [176, 224, 62, 326], [214, 246, 206, 290], [288, 240, 238, 278], [352, 224, 186, 330]],
  bat: [[112, 82, 82, 92], [152, 72, 124, 78], [192, 86, 162, 96], [230, 72, 204, 82], [268, 84, 242, 98], [350, 78, 86, 172]],
};
const SHELL_AT = { beach: [[24, 200, 24, 214], [366, 248, 212, 334]], jungle: [[262, 146, 178, 172], [334, 236, 162, 262]], lagoon: [[126, 146, 82, 208], [370, 204, 252, 262]], hill: [[108, 180, 70, 252], [374, 194, 254, 250]], cave: [[126, 230, 62, 306], [244, 226, 160, 288]] };
const GROUND = { beach: [192, 248], jungle: [196, 262], lagoon: [196, 236], hill: [198, 262], cave: [236, 304] };
const xy = a => tall() ? [a[2], a[3]] : [a[0], a[1]];
const LOOK = { animal: 'cat', fur: '#f0a050', scarf: '#4fb0d8' };
const D = () => Kit.data;
const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const say8 = (str, x, y, c = '#fff', align = 'left') => { G.font = "8px 'Press Start 2P', monospace"; G.textAlign = align; G.textBaseline = 'middle'; G.fillStyle = c; G.fillText(str, Math.round(x), Math.round(y)); };
function wrap(str, n) { const out = ['']; for (const w of str.split(' ')) { const l = out[out.length - 1]; if (l && (l + ' ' + w).length > n) out.push(w); else out[out.length - 1] = l ? l + ' ' + w : w; } return out; }
function frame(x, y, w, h, fill = '#3c2a50', edge = '#c89058') { box(x, y, w, h, '#1d1430'); box(x + 1, y + 1, w - 2, h - 2, edge); box(x + 3, y + 3, w - 6, h - 6, fill); }

/* ───────── Extra sounds: a squawk, singing crystals and sea waves ───────── */
const canPlay = () => Sound.ready() && Sound.on.sound;
function squawk(n = 3) { if (!canPlay()) return; const t = Sound.ctx.currentTime; for (let i = 0; i < n; i++) { const f = 700 + Math.random() * 500; Sound.tone('sound', f, t + i * .1, .08, .035, 'sawtooth', f * (i % 2 ? .7 : 1.4)); } }
function sing(g) { if (!canPlay()) return; const f = hz([72, 74, 76, 79, 81][g]), t = Sound.ctx.currentTime; Sound.tone('sound', f, t, .9, .1, 'sine', f, true); Sound.tone('sound', f * 2, t, .5, .03, 'triangle', f * 2, true); }
function wave() { if (!canPlay()) return; const A = Sound.ctx, s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime; s.buffer = Sound.noise; s.loop = true; f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.035, t + 1.4); g.gain.linearRampToValueAtTime(.0001, t + 3.6); s.connect(f).connect(g).connect(Sound.bus.sound); s.start(t); s.stop(t + 3.7); }
const SONGS = {
  island: { step: .21, busy: .5, drum: true, lead: 'triangle', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [43, 59, 62, 67], [48, 60, 64, 67], [45, 60, 64, 69], [53, 60, 65, 69], [43, 59, 65, 67], [48, 60, 64, 72]], scale: [67, 69, 72, 74, 76, 79, 81, 84] },
  cave: { step: .34, busy: .4, lead: 'sine', chords: [[45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67], [40, 55, 59, 64]], scale: [69, 72, 74, 76, 79, 81, 84] },
  sea: { step: .17, busy: .6, drum: true, lead: 'triangle', chords: [[41, 57, 60, 65], [48, 60, 64, 67], [43, 59, 62, 67], [48, 60, 64, 72]], scale: [72, 74, 76, 79, 81, 84, 86] },
};
function mood() { const cave = S.s.place === 'cave' && !S.sea; Sound.song = S.sea ? SONGS.sea : cave ? SONGS.cave : SONGS.island; Sound.place = cave ? 'cave' : 'birds'; }

const game = {
  id: 'escape-island', title: 'Escape the Island', about: 'Your boat is broken! Explore, solve puzzles, fix the boat and sail home.',
  how: 'Tap things to look at them. Tap something in your bag, then tap where to use it. Or use the arrow keys and Space. Stuck? Ask the parrot!',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Find the 4 things that fix your boat, then sail home.'],
    ['Controls', 'Tap things to look at them or pick them up. You can also use the arrow keys and Space.'],
    ['Your bag', 'Tap something in your bag, then tap where to use it. Some things in your bag can be put together.'],
    ['Stuck?', 'Tap the parrot for a hint, as often as you like.'],
    ['Good to know', 'Look for 10 golden shells. They buy hats for the parrot. Your adventure is saved, so you can take a break.'],
  ],
  modes: [{ id: 'play', label: 'Play', get note() { const s = checkSave(D().run); return s ? 'Keep going: ' + parts(s) + ' of 4 boat parts' : 'A brand new island'; } }],
  low: true, bestText: b => 'Home in ' + clock(b),
  menu: [{ label: 'New island', go: () => fresh() }, { label: 'Parrot hats', go: () => hats() }, { label: 'Badges', go: () => badges() }],
  colors: { deep: '#123a4c', panel: '#1f5a66', line: '#4fa09a', accent: '#ffd86a' }, music: SONGS.island, place: 'birds',
  icon(p) { sky(p, ['#4fb4f0', '#a8ecf0'], 0, 42, 42); p.ball(34, 8, 4, 4, '#fff2a8', 1); p.rect(0, 28, 42, 14, '#2f9fd0'); p.ball(20, 40, 20, 8, '#f6d696', .3); palm(p, 9, 36, 25, 2); p.g.drawImage(parrot('pirate'), 12, 2, 32, 39); },

  /* ───────── Starting, and saving everything ───────── */
  init() {
    const d = D(); for (const k of ['shells', 'wins']) if (!(d[k] >= 0)) d[k] = 0; d.shells = Number(d.shells); if (!HATLIST.some(h => h[0] === d.hat)) d.hat = 'none'; if (!d.badges || typeof d.badges !== 'object') d.badges = {};   // tidy up odd saves
    const saved = checkSave(D().run), s = saved || newIsland();
    S = { s, sel: null, view: null, back: null, msg: null, cur: null, keys: false, drag: null, hover: null, fade: 1, cat: null, idle: 0, saveIn: 3, flash: {}, frog: 0, glow: 0, sea: null, end: null, nav: 0 };
    const [x] = xy(AT.beach.barrel); S.cat = { x: x - 40, y: GROUND[s.place][tall() ? 1 : 0], tx: x - 40, d: 'front' }; S.cat.ty = S.cat.y;
    if (s.sailing) this.startSea(); mood();
    this.tell(saved ? 'Welcome back! Ask me if you forgot what we were doing.' : 'Squawk! Our boat is broken, and we are stuck! Look, something washed up. Tap the bottle!', saved ? 6 : 99);
  },
  save() { D().run = S.s; Kit.put(); },
  stats() { const s = S.s; if (S.sea) return [['boat', 'Sailing home!'], ['star', S.sea.stars + (S.sea.stars === 1 ? ' star' : ' stars')]]; return [['map', placeOf(s.place).name], ['boat', parts(s) + ' of 4'], ['shell', Object.keys(s.shells).length + ' of 10']]; },
  tell(say, t) { S.msg = { say, t: t || 4 + say.length * .07, age: 0 }; },

  /* ───────── Everything you can tap right now ───────── */
  hot() {
    const s = S.s, list = [], w = SW(), h = SH(), add = (id, x, y, bw, bh, go, name) => list.push({ id, x: x - bw / 2, y: y - bh / 2, w: bw, h: bh, cx: x, cy: y, go, name });
    if (S.sea || S.end) return list;
    if (S.view) this.viewHot(add);
    else {
      const put = (id, a, name, go) => { const [x, y] = xy(a); add(id, x, y, a[4] || 30, a[5] || 30, go || (() => this.touch(id)), name); }, A = AT[s.place];
      const NAME = { boat: 'Our boat', palm: 'Palm tree', bottle: 'Bottle', totem: 'Animal pole', monkey: 'Monkey', bananas: 'Bananas', saptree: 'Sticky tree', log: 'Fallen log', fireflies: 'Fireflies', waterfall: s.done.heads ? 'Go to the cave' : 'Waterfall', heads: 'Stone animals', pads: 'Lily pads', door: 'Lighthouse', telescope: 'Telescope', goat: 'Goat', chest: 'Chest', crystals: 'Crystals', spider: 'Spider', painting: 'Cave drawing', dark: 'A dark cave', ...HIDE_NAME, ...Object.fromEntries(MARKS) };
      const dark = s.place === 'cave' && !s.done.light;
      for (const id in A) if (dark ? id === 'dark' : id !== 'dark' && !(id === 'bottle' && s.done.map)) put(id, A[id], NAME[id][0].toUpperCase() + NAME[id].slice(1));
      if (!dark) { for (const [id, x, y] of this.counted(s.place)) add(id + '@' + x, x, y, 30, 30, () => this.touch(id, x, y), id[0].toUpperCase() + id.slice(1)); SHELL_AT[s.place].forEach((a, i) => { if (!s.shells[s.place + i]) put('shell' + i, a, 'Golden shell', () => this.shell(i)); }); }
      if (s.done.map) { const i = PLACES.findIndex(p => p.id === s.place), can = j => PLACES[j] && (PLACES[j].id !== 'cave' || s.done.heads); if (can(i - 1)) add('left', 20, h - 22, 38, 40, () => this.travel(PLACES[i - 1].id), 'To the ' + PLACES[i - 1].short.toLowerCase()); if (can(i + 1)) add('right', w - 20, h - 22, 38, 40, () => this.travel(PLACES[i + 1].id), 'To the ' + PLACES[i + 1].short.toLowerCase()); }
    }
    // The buttons and the bag
    const B = tall() ? [['hint', 45, 367, 86, 34], ['map', 135, 367, 86, 34], ['book', 225, 367, 86, 34]] : [['hint', 434, 24, 88, 42], ['map', 412, 64, 43, 34], ['book', 456, 64, 43, 34]];
    const go = { hint: () => this.askParrot(), map: () => this.openMap(), book: () => this.openBook() }; for (const [id, x, y, a, b] of B) add(id, x, y, a, b, go[id], { hint: 'Ask the parrot', map: 'Map', book: 'Clue book' }[id]);
    s.bag.forEach((it, i) => { const [x, y] = this.slot(i); add('item-' + it, x, y, tall() ? 52 : 42, tall() ? 31 : 35, () => this.pickItem(it), ITEMS[it][0][0].toUpperCase() + ITEMS[it][0].slice(1)); });
    return list;
  },
  // The bag has 10 big pockets. You can never hold more than 9 things at once.
  slot(i) { return tall() ? [27 + i % 5 * 54, 401 + Math.floor(i / 5) * 32] : [412 + i % 2 * 44, 101 + Math.floor(i / 2) * 37]; },
  counted(place) { const s = S.s, k = COUNTS.findIndex(c => c[2] === place), id = COUNTS[k][0]; return Array.from({ length: s.count[k] }, (_, i) => { const [x, y] = xy(COUNT_AT[id][(i + s.from[k]) % 6]); return [id, x, y]; }); },
  find(x, y) { let best = null, bd = 9; for (const o of this.hot()) { if (x < o.x || y < o.y || x > o.x + o.w || y > o.y + o.h) continue; const d = Math.hypot((x - o.cx) / o.w, (y - o.cy) / o.h); if (d < bd) { bd = d; best = o; } } return best; },

  /* ───────── Mouse, touch and keys ───────── */
  tap(x, y) {
    S.keys = false; S.idle = 0; if (S.sea || S.end) return; const o = this.find(x, y);
    if (!o) { if (S.view) { const [vx, vy, vw, vh] = this.panel(); if (x < SW() && y < SH() && (x < vx || x > vx + vw || y < vy || y > vy + vh)) this.close(); } else if (S.msg) S.msg.t = Math.min(S.msg.t, S.s.done.map ? 0 : 99); return; }
    if (o.id.startsWith('item-')) { const it = o.id.slice(5), was = S.sel === it; S.drag = { it, x, y, was }; if (!was) o.go(); return; }
    o.go();
  },
  // Browsers sometimes report a mouse that did not really move, so only a real move turns off the key marker
  move(x, y) { const o = S.mouse; S.mouse = [x, y]; if (S.keys && (!o || Math.hypot(x - o[0], y - o[1]) < 2)) return; S.keys = false; S.hover = [x, y]; },
  act(finger) { if (finger || S.sea || S.end) return; S.idle = 0; const o = this.hot().find(o => o.id === S.cur); if (o && S.keys) { if (o.id === 'item-' + S.sel) S.sel = null; else o.go(); } else { S.keys = true; if (!o) this.pickFirst(); } },
  key(k) {
    S.idle = 0; if (S.sea || S.end) return;
    if (DIR[k]) return this.look(DIR[k]); const q = k.toLowerCase(); if ('hmbx'.includes(q)) S.keys = true;   // show the key marker
    if (q === 'h') this.askParrot(); if (q === 'm') this.openMap(); if (q === 'b') this.openBook(); if ((q === 'x' || k === 'Backspace') && S.view) this.close();
  },
  pickFirst() { const l = this.hot(); S.cur = (l.find(o => o.id === 'bottle') || l[0] || {}).id; },
  // Arrow keys jump to the closest thing in that direction
  // (the numbers were picked by testing thousands of screens, so nothing is ever out of reach)
  look(d) {
    const l = this.hot(), c = l.find(o => o.id === S.cur); if (!c || !S.keys) { S.keys = true; if (!c) return this.pickFirst(); }
    let best = null, bs = 1e9; for (const o of l) { if (o === c) continue; const dx = o.cx - c.cx, dy = o.cy - c.cy, along = dx * d[0] + dy * d[1], off = Math.abs(dx * d[1]) + Math.abs(dy * d[0]); if (along < 2) continue; const v = along + off * (tall() ? 3 : d[0] ? 1 : 2.2); if (v < bs) { bs = v; best = o; } }
    if (best) { S.cur = best.id; Sound.fx('step'); }
  },

  /* ───────── Doing things ───────── */
  show(r, x, y) {                                 // shows whatever the rules say happened
    if (!r) return; if (r.go) return this.travel(r.go);
    if (r.say) { this.tell(r.say); if (r.fx !== 'click') squawk(2); } if (r.note != null) sing(r.note); if (r.fx) Sound.fx(r.fx);
    if (r.got) { S.newItem = { it: r.got, t: 1.2 }; Kit.burst(x, y, 14, ['#ffe98a', '#fff', '#ff9ec0'], { v: 70, up: 20 }); } if (r.fixed || r.solved) { Kit.burst(SW() / 2, SH() / 2, 40, ['#ffd86a', '#ff8fb0', '#8fe8ff', '#fff'], { v: 150, life: 1.2 }); if (!CALM) Kit.shake = 2; }
    if (r.open) { S.view = r.open; S.keysView = true; this.viewCur(); } if (S.sel && !S.s.bag.includes(S.sel)) S.sel = null;
    if (r.sail) { S.s.sailing = true; this.startSea(); } this.save();
  },
  touch(id, x, y) {
    const item = S.sel; if (x == null) [x, y] = xy(AT[S.s.place][id]); const c = S.cat, g = GROUND[S.s.place][tall() ? 1 : 0]; c.tx = clamp(x + (c.x < x ? -30 : 30), 24, SW() - 24); c.ty = clamp(y + 14, g - 8, g + 16);
    this.show(use(S.s, id, item), x, y);
  },
  shell(i) { const s = S.s, [x, y] = xy(SHELL_AT[s.place][i]); s.shells[s.place + i] = true; D().shells = (D().shells || 0) + 1; const n = Object.keys(s.shells).length; Kit.score = n; Sound.fx('gem', n); Kit.burst(x, y, 20, ['#ffd23f', '#fff6c0'], { v: 80 }); this.tell(n === 10 ? 'All 10 golden shells! You have eagle eyes. I have parrot eyes.' : 'A golden shell! Trade shells for my fancy hats on the title page.'); if (n === 10) this.badge('shells'); this.save(); },
  pickItem(it) {
    if (S.sel && S.sel !== it) { const [x, y] = this.slot(S.s.bag.indexOf(it)), old = S.sel, r = combine(S.s, old, it); if (r) { S.sel = null; S.cur = 'item-' + r.got; return this.show(r, x, y); } S.sel = it; Sound.fx('click'); this.tell('The ' + ITEMS[old][0] + ' and the ' + ITEMS[it][0] + ' don\'t fit together.'); return; }
    S.sel = it; Sound.fx('click'); this.tell(ITEMS[it][0][0].toUpperCase() + ITEMS[it][0].slice(1) + ': ' + ITEMS[it][1]);
  },
  letGo() { const d = S.drag, m = Kit.mouse; if (!d || Kit.state !== 'play') return; if (Math.hypot(m.x - d.x, m.y - d.y) > 14) this.drop(m.x, m.y); else if (d.was) S.sel = null; S.drag = null; },
  drop(x, y) {                                    // let go of something you dragged out of the bag
    const o = this.find(x, y), it = S.drag.it; if (!o || o.id === 'item-' + it) return; S.sel = it;
    if (o.id.startsWith('item-')) o.go(); else if (!['left', 'right', 'hint', 'map', 'book', 'close'].includes(o.id) && !o.id.startsWith('shell')) o.go();
  },
  travel(to) { if (to === S.s.place) return this.close(); S.s.place = to; S.view = S.back = null; S.fade = 1; S.cur = null; S.hover = null; Sound.fx('door'); const c = S.cat, right = PLACES.findIndex(p => p.id === to) % 2; c.x = right ? 40 : SW() - 40; c.tx = SW() * (to === 'lagoon' ? .42 : .5); c.y = c.ty = GROUND[to][tall() ? 1 : 0]; mood(); if (S.msg && S.msg.t < 50) S.msg = null; if (to === 'cave' && !S.s.done.light) this.tell('It is very dark in here. Something is sparkling!'); this.save(); },
  close() { const b = S.back; S.view = b; S.back = null; S.cur = b ? 'close' : null; Sound.fx('click'); },
  openMap() { if (S.view === 'map') return this.close(); if (!S.s.done.map) return this.tell('We have no map yet. Look for a bottle on the sand!'); S.view = 'map'; S.back = null; Sound.fx('flip'); this.viewCur(); },
  openBook() { if (S.view === 'book') return this.close(); S.back = VIEW_STEP[S.view] ? S.view : null; S.view = 'book'; Sound.fx('flip'); this.viewCur(); },
  viewCur() { const l = this.hot(); S.cur = l[0] ? l[0].id : null; },
  askParrot() { const r = hint(S.s, S.view); squawk(4); S.tipOn = r.lvl === 2 ? 14 : 0; this.tell(r.say, 14); this.save(); },
  badge(id) { D().badges = D().badges || {}; if (!D().badges[id]) { D().badges[id] = true; Kit.float(SW() / 2, 90, 'New badge!'); } },

  /* ───────── Sailing home ───────── */
  startSea() { S.view = null; S.msg = null; S.sel = null; S.sea = { t: 0, x: 0, y: H * .5, vy: 0, stars: 0, bumps: 0, slow: 0, things: [], next: 60, len: 1500 }; mood(); this.tell('Steer up and down with your finger or the arrow keys. Grab stars, dodge rocks!', 6); },
  sail(dt) {
    const q = S.sea, top = 76, low = H - 34, bx = 60; q.t += dt; q.slow = Math.max(0, q.slow - dt); q.x += dt * (q.slow > 0 ? 18 : 52);
    const up = (Kit.held.ArrowUp ? -1 : 0) + (Kit.held.ArrowDown ? 1 : 0); let want = up * 95; if (!up && Kit.mouse.down) want = clamp((Kit.mouse.y - q.y) * 4, -95, 95); q.vy = lerp(q.vy, want, 1 - Math.exp(-dt * 6)); q.y = clamp(q.y + q.vy * dt, top, low);
    if (q.x + W > q.next && q.next < q.len) { const y = top + Math.random() * (low - top), x = q.next + 30; if (q.n = (q.n || 0) + 1, q.n % 2) { q.things.push({ k: 'star', x, y }, { k: 'star', x: x + 24, y: clamp(y + 10, top, low) }); } else { q.things.push({ k: rand(4) ? 'rock' : 'whale', x, y }); } q.next += 62; }
    for (const o of q.things) { if (o.gone) continue; const dx = o.x - q.x - bx, dy = o.y - q.y; if (o.k === 'star' && Math.abs(dx) < 24 && Math.abs(dy) < 20) { o.gone = true; q.stars++; Sound.fx('coin', q.stars % 8); Kit.burst(bx + dx, o.y, 8, ['#ffe66d', '#fff']); } else if (o.k !== 'star' && Math.abs(dx) < 26 && Math.abs(dy) < 17 && q.slow <= 0) { o.gone = true; q.bumps++; q.slow = 1; Sound.fx(o.k === 'whale' ? 'water' : 'bad'); Kit.float(bx + 30, q.y - 26, o.k === 'whale' ? 'Boing!' : 'Bonk!'); if (!CALM) Kit.shake = 4; } }
    if (q.x >= q.len) { S.end = { t: 0 }; this.finish(); }
  },
  finish() {                                      // count everything up once, then clear the save
    const s = S.s, q = S.sea, n = Object.keys(s.shells).length, gift = 5 + Math.floor(q.stars / 5); D().wins = (D().wins || 0) + 1; D().shells = (D().shells || 0) + gift; S.end.gift = gift; S.end.shells = n;
    this.badge('home'); if (!s.hints) this.badge('nohint'); if (s.t < 900) this.badge('fast'); if (D().wins >= 3) this.badge('three'); if (!q.bumps) this.badge('smooth'); if (Object.keys(s.dug).length >= 5) this.badge('dig'); if (q.stars >= 15) this.badge('stars');
    D().run = null; Kit.put(); Sound.fx('win'); this.tell('Home sweet home! We did it! Can we do it again?', 9);
  },
  result: () => Math.max(1, Math.round(S.s.t)),
  overNote: () => 'You found ' + S.end.shells + ' of 10 golden shells and asked for ' + S.s.hints + (S.s.hints === 1 ? ' hint' : ' hints') + '. The parrot gives you ' + S.end.gift + ' bonus shells!',

  step(dt) {
    if (S.msg) { S.msg.age += dt; if ((S.msg.t -= dt) <= 0) S.msg = null; } S.fade = Math.max(0, S.fade - dt * 4);
    if (S.end) { S.end.t += dt; if (S.end.t > 5 && !S.end.over) { S.end.over = true; Kit.over('You sailed home!', true); } return; }
    if (S.sea) return this.sail(dt); const s = S.s; s.t += dt; S.idle += dt; if (S.tipOn > 0) S.tipOn -= dt; if (S.newItem && (S.newItem.t -= dt) <= 0) S.newItem = null; for (const k in S.flash) if ((S.flash[k] -= dt) <= 0) delete S.flash[k];
    if ((S.saveIn -= dt) <= 0) { S.saveIn = 5; this.save(); } S.frog += dt; if ((S.waves = (S.waves || 0) - dt) <= 0) { S.waves = 5; if (s.place === 'beach' || s.place === 'hill') wave(); }
    if (S.idle > 50) { S.idle = 0; this.tell(pick(['Psst! Tap me if you want a hint.', 'I will wait here. Waiting is my best trick. Are we there yet?', 'Need help? I know everything. Almost.'])); squawk(2); }
    if (S.drag && !Kit.mouse.down) S.drag = null;
    const c = S.cat, dx = c.tx - c.x, dy = c.ty - c.y, L = Math.hypot(dx, dy); c.go = L > 2; if (c.go) { const v = Math.min(L, 150 * dt); c.x += dx / L * v; c.y += dy / L * v; c.d = Math.abs(dx) > Math.abs(dy) * .6 ? dx < 0 ? 'left' : 'right' : dy < 0 ? 'back' : 'front'; } else if (c.d !== 'back') c.d = 'front';
  },
  after(dt) { if (S.end) S.end.t += dt; },
};

/* ───────── Pages: hats, badges and starting again ───────── */
function hats() {
  const d = D(); d.hats = Array.isArray(d.hats) ? d.hats : []; d.shells = d.shells || 0;
  Kit.popup('Parrot hats', [el('p', {}, 'You have ' + d.shells + ' golden shells. Find more on the island!'), el('div', { className: 'list' }, ...HATLIST.map(([id, name, cost]) => {
    const own = !cost || d.hats.includes(id), on = (d.hat || 'none') === id; return el('div', { className: 'item' }, pic(parrot(id), 57), el('div', {}, el('b', {}, name), own ? 'Yours' : cost + ' shells'), el('button', { disabled: on || !own && d.shells < cost, onclick: () => { if (!own) { d.shells -= cost; d.hats.push(id); } d.hat = id; Kit.put(); Sound.fx(own ? 'click' : 'buy'); squawk(3); hats(); } }, on ? 'On' : own ? 'Wear' : 'Get'));
  }))]);
}
const BADGES = [['home', 'Home again', 'Sail home', 'boat'], ['nohint', 'Super brain', 'Get home with no hints', 'star'], ['fast', 'Speedy paws', 'Get home in under 15 minutes', 'clock'], ['shells', 'Shell hunter', 'Find all 10 golden shells', 'shell'], ['dig', 'Busy digger', 'Dig in all 5 spots', 'shovel'], ['smooth', 'Smooth sailor', 'Sail home without a bump', 'wheel'], ['stars', 'Star catcher', 'Catch 15 stars at sea', 'stardust'], ['three', 'Island expert', 'Escape 3 times', 'map']];
function badges() { const b = D().badges || {}; Kit.popup('Badges', [el('p', {}, 'You have escaped ' + (D().wins || 0) + (D().wins === 1 ? ' time.' : ' times.')), el('div', { className: 'list' }, ...BADGES.map(([id, n, t, i]) => el('div', { className: 'item' + (b[id] ? '' : ' no') }, pic(icon(b[id] ? i : 'lock'), 44), el('div', {}, el('b', {}, n), t))))]); }
function fresh() {
  const go = () => { D().run = null; Kit.put(); Kit.play('play'); }; if (!checkSave(D().run)) return go();
  Kit.popup('A new island?', [el('p', {}, 'You are still on an adventure! A new island has new codes and new hiding places, but this adventure will be gone. You keep your shells, hats and badges.'), el('button', { onclick: go }, 'Start a new island')]);
  const keep = $('menu').querySelector('button.main'); if (keep) keep.textContent = 'Keep my adventure';
}
addEventListener('pointerup', () => { if (S.drag) game.letGo(); });
