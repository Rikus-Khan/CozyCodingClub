'use strict';
/* Tiny Knight, part 4: the game. Walk, swing, roll, open doors, bonk bugs, find treasure. */
const D = () => Kit.data;
const SIDES = { up: [7, 0, 0, -1], down: [7, 10, 0, 1], left: [0, 5, -1, 0], right: [14, 5, 1, 0] }, BACK = { up: 'down', down: 'up', left: 'right', right: 'left' };
const FULL_X = RW * TL, FULL_Y = RH * TL;
const own = (slot, id) => !id || id === 'toothpick' || (D().own || []).includes(slot + ':' + id);
const worn = slot => { const id = (D().wear || {})[slot]; return find(GEAR[slot], own(slot, id) ? id : undefined); };
const lookNow = () => ({ coat: (D().wear || {}).coat, shield: worn('shield').id, hat: worn('hat').id });
const maxHearts = () => 4 + (D().hearts || []).length + (worn('hat').heart ? 1 : 0);

/* ───────── Our own sound effects ───────── */
function beep(k) {
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime, o = (f, d, len, v, ty, f2, e) => Sound.tone('sound', f, t + d, len, v, ty, f2, e), n = (d, len, v, f, q) => Sound.hiss('sound', t + d, len, v, f, q), r = Math.random();
  const all = {
    swing: () => { n(0, .09, .16, 2200 + r * 900, 1.4); o(500 + r * 80, 0, .07, .03, 'triangle', 260); }, spin: () => { n(0, .3, .2, 1700, 1); o(420, 0, .3, .06, 'triangle', 1100); },
    bonk: () => { o(300 + r * 60, 0, .1, .14, 'square', 120); n(0, .05, .2, 900); o(900, .02, .06, .05, 'triangle', 1300); }, clonk: () => { o(1400, 0, .1, .06, 'square', 1250); o(2100, 0, .16, .05, 'triangle'); n(0, .03, .12, 4000); },
    roll: () => { n(0, .22, .12, 700, .8); o(220, 0, .2, .07, 'triangle', 420); }, ouch: () => { o(900, 0, .12, .1, 'triangle', 1500); o(1300, .1, .18, .09, 'triangle', 600); n(0, .08, .15, 500); },
    eep: () => { for (let i = 0; i < 4; i++) o(900 + i * 160 + r * 200, i * .06, .06, .05, 'triangle', 1300 + i * 160); }, ready: () => { o(1200, 0, .1, .05, 'triangle'); o(1800, .06, .15, .05, 'triangle', undefined, true); },
    lamp: () => { n(0, .18, .12, 1400); o(523, .02, .3, .07, 'triangle', undefined, true); o(784, .1, .3, .06, 'triangle', undefined, true); }, tell: () => { o(740, 0, .07, .045, 'square'); o(740, .1, .07, .045, 'square'); },
    secret: () => [659, 622, 523, 440, 415, 659, 831, 1047].forEach((f, i) => o(f, i * .085, .2, .07, 'triangle', undefined, true)), chest: () => [392, 440, 494, 523, 587, 659, 784, 1047].forEach((f, i) => o(f, i * .07 + (i > 6 ? .12 : 0), i > 5 ? .6 : .13, .08, 'triangle', undefined, i > 5)),
    spit: () => o(480, 0, .12, .06, 'triangle', 820), hide: () => { n(0, .12, .1, 350); }, cheer: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => o(f, i * .1, .22, .07, 'square')),
  }; if (all[k]) all[k]();
}

// Old or broken saves are repaired here so the game always starts
function mend() {
  const d = D(), arr = k => { if (!Array.isArray(d[k])) d[k] = []; }, obj = k => { if (!d[k] || typeof d[k] !== 'object' || Array.isArray(d[k])) d[k] = {}; }, num = (k, hi) => { d[k] = Number.isFinite(d[k]) ? clamp(Math.floor(d[k]), 0, hi) : 0; };
  arr('own'); arr('hearts'); d.hearts = [...new Set(d.hearts)].filter(h => typeof h === 'string').slice(0, 5); obj('wear'); obj('fl'); obj('bugs'); obj('best'); obj('tips'); num('coins', 99999); num('floor', 4); num('top', 5); num('tut', 9); num('loop', 2); num('wins', 9999);
  if (d.floor > d.top) d.floor = Math.min(4, d.top); for (const k in d.fl) if (!FLOORS[k] || !d.fl[k] || typeof d.fl[k] !== 'object') delete d.fl[k];
}
function floorSave(f) { const d = D(), s = d.fl[f] = d.fl[f] || {}; for (const k of ['seen', 'done', 'win', 'got', 'open']) if (!s[k] || typeof s[k] !== 'object') s[k] = {}; s.k = Number.isFinite(s.k) ? s.k : 0; return s; }

/* ───────── Where things sit on the screen ───────── */
const spot = () => tall()
  ? { view: [0, 30, 270, 264], stick: [58, 384], swing: [224, 394, 32], roll: [152, 414, 25], bag: [244, 322, 18], map: [196, 322], hearts: [4, 4, 10] }
  : { view: [60, 3, 360, 264], stick: [30, 222], swing: [451, 232, 26], roll: [451, 175, 22], bag: [450, 122, 18], map: [450, 48], hearts: [8, 8, 2] };
const fingers = new Map();                       // every finger or mouse on the screen right now
let device = matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys';

const game = {
  id: 'tiny-knight', title: 'Tiny Knight', about: 'The bugs have taken the castle! Grab your toothpick sword, little mouse, and bonk your way to the top.',
  how: 'Arrow keys walk, Space swings, X rolls. Hold Space to charge a spin. On a phone, drag to walk and tap the round buttons. With a mouse, hold to walk and click to swing.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Bonk your way up the castle, floor by floor, and beat the boss on each one.'],
    ['Keyboard', 'Arrow keys walk, Space swings and X rolls. Hold Space, then let go, to spin.'],
    ['Phone or mouse', 'On a phone, drag to walk and tap the round buttons. With a mouse, hold to walk, click to swing and right click to roll.'],
    ['Doors', 'Bonk every bug to open the doors. The big key opens the red boss door.'],
    ['Good to know', 'Roll over water, and bonk walls with cracks in them. If you run out of hearts, your coins, keys and treasure are safe.'],
  ],
  modes: [{ id: 'quest', label: 'Adventure', get note() { mend(); return 'Floor ' + (D().floor + 1) + ': ' + FLOORS[D().floor].name; } }, { id: 'rush', label: 'Boss Parade', note: 'All 5 bosses in a row' }],
  menu: [{ label: 'Your knight', go: () => gearPage() }, { label: 'Castle map', go: () => mapPage() }, { label: 'Bug book', go: () => bugPage() }],
  colors: { deep: '#1d1733', panel: '#33284f', line: '#7a6496', accent: '#ffd46a' }, place: '', music: SONGS[0],
  bestText: (b, id) => id === 'rush' ? b + (b === 1 ? ' boss' : ' bosses') : b > 5 ? 'Castle saved!' : 'Floor ' + b,
  icon(p) { p.rect(0, 0, 42, 42, '#7a5a9a'); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) p.rect(x * 11 - (y % 2) * 5, y * 9, 10, 8, y % 2 ? '#8a68aa' : '#9478b4'); p.rect(0, 34, 42, 8, '#d8a060').rect(0, 34, 42, 1, '#ffe0a0'); p.g.save(); p.g.translate(30, 25); p.g.rotate(-1.1); p.g.scale(1.1, 1.1); p.g.drawImage(swordArt('toothpick'), -6, -8); p.g.restore(); p.g.drawImage(knightArt({ coat: 'grey', shield: 'button', hat: 'helmet' }, 'front', 0, ''), 0, 0, 40, 50, -3, -7, 44, 50); },

  /* ───────── Starting ───────── */
  init(mode) {
    mend(); fingers.clear(); const d = D(), rush = mode === 'rush';
    S = { mode, rush: rush ? 0 : null, f: rush ? 0 : d.floor, h: { x: 180, y: 150, a: Math.PI / 2, vx: 0, vy: 0, kx: 0, ky: 0, swing: 0, cool: 0, roll: 0, rest: 0, safe: 0, charge: 0, walk: 0, n: 0 }, hp: 0, cam: 0, id: 0, broken: {}, hits: 0, beaten: 0, msg: null };
    S.hp = maxHearts(); S.st = rush ? { seen: {}, done: {}, win: {}, got: {}, open: {}, k: 0 } : floorSave(S.f);
    if (rush) this.load('boss', 'down'); else { const ok = FLOORS[S.f].rooms[d.room] && S.st.seen[d.room]; this.load(ok ? d.room : 'start', ok && SIDES[d.side] ? d.side : null); }
    S.title = rush ? 2 : 2.6;
  },
  // On the title screen the knight and three bugs glare at each other
  pose() { S.posed = true; S.bugs = []; S.hp = maxHearts(); const w = tall() ? 60 : 0; Object.assign(S.h, { x: 66 + w, y: 205, a: 0 }); S.cam = this.camGoal(); [['ant', 300, 100], ['beetle', 316, 150], ['bee', 292, 205]].forEach(([k, x, y]) => { this.addBug(k, x - w, y).flip = true; }); },
  stats() { return [['coin', D().coins || 0], ...(S.rush == null ? [['key', S.st.k], ...(S.st.big ? [['bigkey', 'Big key']] : [])] : [['crown', S.beaten + ' of 5']]), ['', S.rush == null ? 'Floor ' + (S.f + 1) : 'Boss Parade']]; },
  room() { return FLOORS[S.f].rooms[S.id2]; }, extra() { return this.room()[4] || {}; },

  /* ───────── Going into a room ───────── */
  load(id, side) {
    const F = FLOORS[S.f], R = F.rooms[id], st = S.st, h = S.h; S.id2 = id; S.bugs = []; S.shots = []; S.waves = []; S.items = []; S.runs = []; S.gift = null; S.stairs = null; S.feast = 0; S.tip = ''; S.msg = null;
    const old = S.broken[id] || {}; S.grid = SHAPES[R[2]].map((r, y) => [...r].map((c, x) => c === 'o' && old[x + ',' + y] ? '.' : c));
    S.doors = {}; if (S.rush == null) for (const l of F.links) if (l.a === id || l.b === id) { const to = l.a === id ? l.b : l.a, q = F.rooms[to], s = Object.keys(SIDES).find(k => q[0] - R[0] === SIDES[k][2] && q[1] - R[1] === SIDES[k][3]); S.doors[s] = { to, type: l.type, id: l.id, hits: 0 }; }
    if (side) { const [x, y, dx, dy] = SIDES[side]; h.x = (x + .5 - dx * .85) * TL; h.y = (y + .5 - dy * .95) * TL + (dy ? 0 : 4); h.a = Math.atan2(-dy, -dx); } else { h.x = 180; h.y = 158; h.a = Math.PI / 2; }
    h.kx = h.ky = h.roll = h.charge = 0; h.ox = h.x; h.oy = h.y; S.block = worn('shield').block; S.lit = {}; S.first = !st.seen[id]; st.seen[id] = 1; st.links = st.links || {};
    const boss = R[3] === 'BOSS'; S.boss = null;
    if (boss && !st.boss) { S.boss = this.addBug(F.boss, 180, 108, true); S.boss.wake = 1.4; }
    else if (!boss && R[3] && !st.done[id]) for (const k of R[3].split(' ')) { const [x, y] = this.freeSpot(95, 400); this.addBug(k, x, y); }
    S.shut = S.rush != null || boss && !st.boss || !!(this.extra().shut && S.bugs.length);
    if (boss && st.boss) this.bossGone();
    if (!this.goal()) this.showGift(true); if (st.win[id]) this.each((c, x, y) => { if (c === 'P' || c === 'L') S.lit[x + ',' + y] = 1; });
    const song = boss && !st.boss ? BOSS_SONG : SONGS[S.f]; if (Sound.song !== song) { Sound.song = song; Sound.beat = 0; }
    S.cam = this.camGoal(); if (S.rush == null && Kit.state !== 'title') { D().room = id; D().side = side; Kit.put(); }
    if (boss && S.boss) this.say(BOSSES[F.boss].hint, 5); else if (S.shut && !D().tips.shut) { this.say('Bonk all the bugs to open the doors!', 5); D().tips.shut = 1; } else if (this.extra().win && !st.win[id]) this.say(this.extra().win === 'lamps' ? 'Bonk all 4 lanterns to light them!' : 'Step on all 4 star tiles!', 5);
  },
  each(fn) { S.grid.forEach((r, y) => r.forEach((c, x) => fn(c, x, y))); },
  // What still has to be done before the treasure shows up? Empty means nothing.
  goal() { const e = this.extra(); if (e.win && !S.st.win[S.id2]) return e.win; if (!e.win && this.room()[3] && S.bugs.length && (e.shut || e.gift === 'key')) return 'bugs'; return ''; },
  spotC() { let at = [6, 4]; this.each((c, x, y) => { if (c === 'C') at = [x, y]; }); return [(at[0] + 1.5) * TL, (at[1] + 1.5) * TL + 4]; },
  showGift(quiet) { const e = this.extra(); if (!e.gift) return; const [x, y] = this.spotC(), got = !!S.st.got[S.id2]; if (got && ['key', 'big'].includes(e.gift)) return; S.gift = { x, y, what: e.gift, got, z: quiet ? 0 : 30 }; if (!quiet && !got) { beep('secret'); this.puff(x, y, 18, ['#fff', '#ffe28a']); } },
  freeSpot(near, far) { const list = []; this.each((c, x, y) => { const X = (x + 1.5) * TL, Y = (y + 1.5) * TL, d = Math.hypot(X - S.h.x, Y - S.h.y); if ('.hsC'.includes(c) && d >= near && d <= far && x > 0 && x < 12) list.push([X, Y]); }); return list.length ? pick(list) : [180, 60]; },
  // A boss gets a little more tired every time you try again
  addBug(k, x, y, boss) { const B = boss ? BOSSES[k] : BUGS[k], tired = boss && S.rush == null ? 1 - .12 * Math.min(4, S.st.tries || 0) : 1, hp = Math.ceil((B.hp + (boss ? D().loop * 8 : D().loop)) * tired), b = { k, x, y, id: S.id++, hp, max: hp, r: B.r, fly: B.fly, boss, st: '', t: Math.random() * .5, hurt: 0, z: 0, a: Math.random() * TAU, look: '', wake: .5, helper: B.helper }; S.bugs.push(b); return b; },

  /* ───────── What is solid? ───────── */
  doorOpen(d) { return !!d && !S.shut && (d.type === '-' || !!S.st.open[d.id]); },
  blocked(px, py, mode) {
    const x = Math.floor(px / TL), y = Math.floor(py / TL);
    if (x < 1 || y < 1 || x > 13 || y > 9) { if (mode !== 'hero' && mode !== 'roll') return true; const s = Object.keys(SIDES).find(k => SIDES[k][0] === x && SIDES[k][1] === y); return !(s && this.doorOpen(S.doors[s])); }
    const c = S.grid[y - 1][x - 1]; if (mode === 'fly') return false; return 'OoLSN'.includes(c) || c === '~' && mode !== 'roll';
  },
  free(x, y, a, b, mode) { return !this.blocked(x - a, y - b, mode) && !this.blocked(x + a - .01, y - b, mode) && !this.blocked(x - a, y + b - .01, mode) && !this.blocked(x + a - .01, y + b - .01, mode); },
  // Moves something and stops at walls. Returns true if it bumped into something.
  walk(e, dx, dy, mode) {
    const a = e.boss ? 17 : e === S.h ? 6 : 7, b = e.boss ? 12 : e === S.h ? 5 : 6; let hit = false; if (e.boss) { mode = 'fly'; this.smash(e); }
    if (dx) { if (this.free(e.x + dx, e.y, a, b, mode) || !this.free(e.x, e.y, a, b, mode) && this.free(e.x + dx, e.y, 1, 1, 'fly')) e.x += dx; else hit = true; }
    if (dy) { if (this.free(e.x, e.y + dy, a, b, mode) || !this.free(e.x, e.y, a, b, mode) && this.free(e.x, e.y + dy, 1, 1, 'fly')) e.y += dy; else hit = true; } return hit;
  },
  smash(b) { this.each((c, x, y) => { if (c === 'o' && Math.hypot((x + 1.5) * TL - b.x, (y + 1.5) * TL - b.y) < 32 && b.z < 6 && !b.under) this.breakPot(x, y); }); },
  unstick(b) { if (b.boss) { b.x = clamp(b.x, 44, FULL_X - 44); b.y = clamp(b.y, 42, FULL_Y - 40); return; } if (this.free(b.x, b.y, 7, 6, 'walk')) return; let best, d = 1e9; this.each((c, x, y) => { if (!'.hsC^P'.includes(c)) return; const X = (x + 1.5) * TL, Y = (y + 1.5) * TL, q = Math.hypot(X - b.x, Y - b.y); if (q < d) { d = q; best = [X, Y]; } }); if (best) [b.x, b.y] = best; },
  tile(x, y) { return (S.grid[Math.floor(y / TL) - 1] || [])[Math.floor(x / TL) - 1] || ''; },

  /* ───────── Buttons, keys and fingers ───────── */
  act(finger) { if (!finger) { device = 'keys'; this.wantSwing(); } },
  key(k) { const q = k.toLowerCase(); if (DIR[k]) device = 'keys'; else if ('xzcek'.includes(q) || k === 'Shift') { device = 'keys'; this.wantRoll(); } else if (q === 'j') this.wantSwing(); else if (q === 'b' || q === 'g') gearPage(); else if (q === 'm') mapPage(); },
  wantSwing(a) { S.h.want = .16; S.h.wantA = a; if (S.get && S.get.t < 1.6) S.get.t = 0; }, wantRoll(a) { S.h.wantRoll = .16; S.h.rollA = a; if (S.get && S.get.t < 1.6) S.get.t = 0; },
  holding() { return !!(Kit.held[' '] || Kit.held.Enter || Kit.held.j || [...fingers.values()].some(p => p.k === 'swing')); },
  world(x, y) { const v = spot().view; return [x - v[0] + S.cam, y - v[1]]; }, scr(x, y) { const v = spot().view; return [x + v[0] - Math.round(S.cam), y + v[1]]; },
  down(e, x, y) {
    if (Kit.state !== 'play') return; const p = spot(), near = ([a, b, r], more = 6) => Math.hypot(x - a, y - b) < r + more, mouse = e.pointerType === 'mouse', f = { x, y, x0: x, y0: y, t: performance.now(), mouse }; device = mouse ? 'mouse' : 'touch';
    if (near(p.swing)) { f.k = 'swing'; this.wantSwing(); } else if (near(p.roll)) { f.k = 'roll'; this.wantRoll(); } else if (near(p.bag, 2)) return gearPage(); else if (S.rush == null && Math.abs(x - p.map[0]) < 28 && Math.abs(y - p.map[1]) < 26) return mapPage();
    else if (mouse) { f.k = 'point'; const [a, b] = this.world(x, y), an = Math.atan2(b - S.h.y + 8, a - S.h.x); if (e.button === 2) { this.wantRoll(an); return; } this.wantSwing(an); }
    else f.k = 'stick'; fingers.set(e.pointerId, f);
  },
  drag(e, x, y) { const f = fingers.get(e.pointerId); if (!f) return; f.x = x; f.y = y; if (f.k === 'stick') { const d = Math.hypot(x - f.x0, y - f.y0); if (d > 6) f.moved = true; if (d > 30) { f.x0 = x - (x - f.x0) / d * 30; f.y0 = y - (y - f.y0) / d * 30; } } },
  up(e) { const f = fingers.get(e.pointerId); if (!f) return; fingers.delete(e.pointerId); if (f.k === 'stick' && !f.moved && performance.now() - f.t < 260 && Kit.state === 'play') { const v = spot().view, inRoom = f.x > v[0] && f.x < v[0] + v[2] && f.y > v[1] && f.y < v[1] + v[3], [a, b] = this.world(f.x, f.y); this.wantSwing(inRoom ? Math.atan2(b - S.h.y + 8, a - S.h.x) : undefined); } },
  // Which way does the player want to walk? Gives x and y between -1 and 1.
  aim() {
    let x = 0, y = 0; for (const k in DIR) if (Kit.held[k]) { x += DIR[k][0]; y += DIR[k][1]; } let m = Math.hypot(x, y); if (m) return [x / m, y / m];
    for (const f of fingers.values()) { if (f.k === 'stick') { x = f.x - f.x0; y = f.y - f.y0; m = Math.hypot(x, y); if (m > 6) { const v = Math.min(1, m / 18); return [x / m * v, y / m * v]; } } if (f.k === 'point' && performance.now() - f.t > 200) { const [a, b] = this.world(f.x, f.y); x = a - S.h.x; y = b - S.h.y + 6; m = Math.hypot(x, y); if (m > 9) return [x / m, y / m]; } } return [0, 0];
  },

  /* ───────── Every moment of the game ───────── */
  step(dt) {
    S.title -= dt; if (S.msg && (S.msg.t -= dt) <= 0) S.msg = null;
    if (S.slide) { S.slide.t += dt / .32; if (S.slide.t >= 1) S.slide = null; return; }
    if (S.get) { S.get.t -= dt; if (S.get.t <= 0) { S.get = null; S.h.safe = Math.max(S.h.safe, .6); } return; }
    if (S.stop > 0) { S.stop -= dt; return; }                         // a tiny freeze makes a bonk feel crunchy
    if (S.feast) return this.feastStep(dt);
    this.hero(dt); if (S.slide || Kit.state !== 'play') return; this.bugStep(dt); this.shotStep(dt); this.itemStep(dt); this.after(dt); this.tips();
    if (S.hp <= 0) this.nap();
  },
  after(dt) { S.cam = lerp(S.cam, this.camGoal(), 1 - Math.exp(-dt * 8)); for (const r of S.runs) { r.t += dt; if (r.t > .35) { r.x += r.vx * dt; r.y += r.vy * dt; if (Math.random() < dt * 14) this.puff(r.x, r.y, 1, ['#fff', '#d8c8e8']); } } S.runs = S.runs.filter(r => r.t < 1.7); },
  camGoal() { const w = spot().view[2], b = S.boss; return clamp((b ? lerp(S.h.x, b.x, .3) : S.h.x) - w / 2, 0, FULL_X - w); },
  hero(dt) {
    const h = S.h, [ax, ay] = this.aim(), moving = Math.hypot(ax, ay) > .1, sword = worn('sword'), hat = worn('hat'), on = this.tile(h.x, h.y), ice = on === 's' && !hat.grip, honey = on === 'h';
    for (const k of ['swing', 'cool', 'rest', 'safe', 'want', 'wantRoll', 'spin']) h[k] = Math.max(-1, (h[k] || 0) - dt);
    if (h.swing <= 0 && h.roll <= 0 && moving) h.a = Math.atan2(ay, ax);
    // roll
    if (h.wantRoll > 0 && h.rest <= 0 && h.roll <= 0) { h.wantRoll = 0; if (h.rollA != null) h.a = h.rollA; else if (moving) h.a = Math.atan2(ay, ax); h.roll = hat.roll ? .42 : .34; h.rest = h.roll + .16; h.swing = 0; h.charge = 0; h.crossed = 0; h.extra = .15; h.ox = h.x; h.oy = h.y; beep('roll'); this.puff(h.x, h.y, 5, ['#fff', '#d8c8e8']); }
    // swing
    if (h.want > 0 && h.cool <= 0 && h.roll <= 0) { h.want = 0; if (h.wantA != null) h.a = h.wantA; else if (moving) h.a = Math.atan2(ay, ax); this.helpAim(sword.reach); h.swing = .17; h.cool = .29; h.n++; h.hitIds = {}; h.charge = 0; beep('swing'); if (sword.star && S.hp >= maxHearts()) S.shots.push({ x: h.x, y: h.y - 8, vx: Math.cos(h.a) * 210, vy: Math.sin(h.a) * 210, k: 'star', t: .7, mine: true }); }
    // hold to charge, let go to spin
    if (this.holding() && h.roll <= 0) { const was = h.charge; h.charge += dt * (hat.spin ? 2 : 1); if (was < .75 && h.charge >= .75) beep('ready'); } else { if (h.charge >= .75 && h.roll <= 0) { h.swing = h.spin = .32; h.cool = .42; h.hitIds = {}; beep('spin'); D().tips.spin = 1; } h.charge = 0; }
    let vx, vy; if (h.roll > 0) { h.roll -= dt; if (on === '~') { h.crossed = .05; if (h.roll < .02 && h.extra > 0) { h.extra -= dt; h.roll = .02; } }   // nearly across? glide a little farther
       if (on !== '~' && h.crossed > 0 && (h.crossed -= dt) <= 0) h.roll = Math.min(h.roll, 0);   // safely over the water, so stop here
      vx = Math.cos(h.a) * 218; vy = Math.sin(h.a) * 218; h.vx = vx * .4; h.vy = vy * .4; }
    else { const v = 96 * (hat.fast ? 1.16 : 1) * (honey ? .55 : 1) * (h.swing > 0 ? .5 : h.charge > .3 ? .7 : 1), k = 1 - Math.exp(-dt * (ice ? 2.6 : 22)); h.vx = lerp(h.vx, ax * v, k); h.vy = lerp(h.vy, ay * v, k); vx = h.vx; vy = h.vy; }
    vx += h.kx; vy += h.ky; const q = Math.exp(-dt * 9); h.kx *= q; h.ky *= q; const mode = h.roll > 0 ? 'roll' : 'hero', bx = this.walk(h, vx * dt, 0, mode), by = this.walk(h, 0, vy * dt, mode);
    if (bx && Math.abs(ay) < .3 && Math.abs(vx) > 20) this.nudge(h, vx * dt, 0, dt, mode); if (by && Math.abs(ax) < .3 && Math.abs(vy) > 20) this.nudge(h, 0, vy * dt, dt, mode); if (bx) h.vx *= .5; if (by) h.vy *= .5;
    if (moving) { h.walk += dt * 9; S.moved = (S.moved || 0) + dt; } else h.walk = 0;
    // water: rolling across is fine, landing in it is a splash
    const wet = this.tile(h.x, h.y) === '~'; if (wet && h.roll <= 0) { Sound.fx('water'); this.puff(h.x, h.y, 16, LOOK[S.f].water); h.x = h.ox; h.y = h.oy; h.vx = h.vy = h.kx = h.ky = 0; h.safe = Math.max(h.safe, .5); this.float(h.x, h.y - 36, 'Splash!', '#bfe6ff'); } else if (!wet && h.roll <= 0 && this.free(h.x, h.y, 6, 5, 'hero')) { h.ox = h.x; h.oy = h.y; }
    if (h.swing > 0) this.swingHits(sword); this.touchTiles(h); this.useDoors(h, ax, ay, dt);
  },
  // Slides you around corners so you never get stuck on an edge
  nudge(h, dx, dy, dt, mode) { for (let i = 1; i <= 11; i++) for (const s of [-1, 1]) if (dx ? this.free(h.x + dx, h.y + s * i, 6, 5, mode) : this.free(h.x + s * i, h.y + dy, 6, 5, mode)) { const v = s * Math.min(i, 80 * dt); this.walk(h, dx ? 0 : v, dx ? v : 0, mode); return; } },
  // Turns the sword a little toward a bug that is close by
  helpAim(reach) { const h = S.h; let best = 1.1; for (const b of S.bugs) { if (b.under) continue; const d = Math.hypot(b.x - h.x, b.y - h.y); if (d > reach + b.r + 16) continue; const to = Math.atan2(b.y - h.y, b.x - h.x), off = Math.abs(Math.atan2(Math.sin(to - h.a), Math.cos(to - h.a))); if (off < best) { best = off; h.best = to; } } if (best < 1.1) h.a = h.best; },
  swingHits(sword) {
    const h = S.h, spin = h.spin > 0, reach = sword.reach + (spin ? 8 : 0), hits = (x, y, r) => { const dx = x - h.x, dy = y - h.y, d = Math.hypot(dx, dy); return d < reach + r && (spin || d < r + 8 || Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - h.a), Math.cos(Math.atan2(dy, dx) - h.a))) < 1.15); };
    for (const b of [...S.bugs]) if (!h.hitIds[b.id] && !b.under && b.z < 18 && (hits(b.x, b.y, b.r) || (b.seg || []).some(s => hits(s.x, s.y, 7)))) { h.hitIds[b.id] = 1; this.hitBug(b, sword.hit + (spin ? 1 : 0), Math.atan2(b.y - h.y, b.x - h.x), sword.ice); }
    this.each((c, x, y) => { if (!'oL'.includes(c)) return; const X = (x + 1.5) * TL, Y = (y + 1.5) * TL; if (!hits(X, Y, 9)) return; if (c === 'o') { this.breakPot(x, y); S.pots = 1; } else if (!S.lit[x + ',' + y]) { S.lit[x + ',' + y] = 1; beep('lamp'); this.puff(X, Y - 14, 12, ['#ffe28a', '#ff9a3c']); this.puzzle('L'); } });
    for (const s of S.shots) if (!s.mine && s.k !== 'dust' && hits(s.x, s.y + 6, 5)) { s.t = 0; beep('clonk'); this.puff(s.x, s.y, 6, ['#fff', '#ffe28a']); }
    for (const s in S.doors) { const d = S.doors[s], [x, y] = SIDES[s]; if (d.type !== '~' || S.st.open[d.id] || h.hitIds[s] || S.shut || !hits((x + .5) * TL, (y + .5) * TL, 10)) continue; h.hitIds[s] = 1; d.hits++; Kit.shake = 3; Sound.fx('stone'); this.puff((x + .5) * TL, (y + .5) * TL, 10, ['#c9b8a8', '#7a6a78', '#fff']); if (d.hits >= 2) { S.st.open[d.id] = 1; beep('secret'); this.say('You found a secret room!', 3); Kit.put(); } }
  },
  touchTiles(h) {
    const c = this.tile(h.x, h.y), key = (Math.floor(h.x / TL) - 1) + ',' + (Math.floor(h.y / TL) - 1); if (c === 'P' && !S.lit[key] && h.roll <= 0) { S.lit[key] = 1; Sound.fx('perfect', Object.keys(S.lit).length); this.puff(h.x, h.y, 10, ['#ffe28a', '#fff']); this.puzzle('P'); }
    if (c === '^' && this.tacks() === 2 && h.roll <= 0) this.hurt(h.x, h.y + 1);
  },
  tacks: () => { const u = T % 2.6; return u < 1.35 ? 0 : u < 1.85 ? 1 : 2; },
  puzzle(k) { let all = 0, lit = 0; this.each((c, x, y) => { if (c === k) { all++; if (S.lit[x + ',' + y]) lit++; } }); if (lit < all) return this.float(S.h.x, S.h.y - 40, lit + ' of ' + all); S.st.win[S.id2] = 1; Sound.fx('good'); if (S.rush == null) Kit.put(); this.showGift(); },
  useDoors(h, ax, ay, dt) {
    for (const s in S.doors) {
      const d = S.doors[s], [x, y, dx, dy] = SIDES[s], X = (x + .5) * TL, Y = (y + .5) * TL; if (Math.hypot(h.x - X, h.y - Y) > 36) continue;
      if (this.doorOpen(d)) { if (dx < 0 && h.x < 13 || dx > 0 && h.x > FULL_X - 13 || dy < 0 && h.y < 14 || dy > 0 && h.y > FULL_Y - 12) { this.leave(s, d); return; } continue; }
      if (S.shut || d.type === '~' || ax * dx + ay * dy < .5 || Math.abs(dx ? h.y - Y : h.x - X) > 15) continue;
      const big = d.type === '#', have = big ? S.st.big : S.st.k > 0; if (have) { if (!big) S.st.k--; S.st.open[d.id] = 1; Kit.put(); Sound.fx('key'); Sound.fx('door'); this.puff(X, Y, 14, ['#ffd84f', '#fff']); } else if (!S.msg) { Sound.fx('click'); this.say(big ? 'This door needs the big key.' : 'Locked! Find a key.', 2.4); }
    }
  },
  leave(s, d) { const from = S.id2, cam = S.cam; this.load(d.to, BACK[s]); S.slide = { t: 0, from, cam, dx: SIDES[s][2], dy: SIDES[s][3] }; Sound.fx('step'); },

  /* ───────── Bonking and getting bonked ───────── */
  hitBug(b, n, a, ice) {
    const [sx, sy] = [b.x, b.y - 12]; if (b.hurt > 0 && b.boss) return;
    const face = b.a, side = Math.atan2(S.h.y - b.y, S.h.x - b.x), front = b.front && Math.abs(Math.atan2(Math.sin(side - face), Math.cos(side - face))) < 1.15;
    if (b.boss && !b.open || b.hard || front) { beep('clonk'); this.puff(sx, sy, 6, ['#fff', '#c9d2e6']); S.h.kx -= Math.cos(a) * 120; S.h.ky -= Math.sin(a) * 120; this.float(sx, sy - 20, 'Clonk!', '#dfe6f6'); return; }
    b.hp -= n; b.hurt = b.boss ? .36 : .24; b.kx = Math.cos(a) * (b.boss ? 20 : 190); b.ky = Math.sin(a) * (b.boss ? 20 : 190); if (ice && !b.boss) b.ice = 3; S.stop = b.boss ? .05 : .035; S.hits++; beep('bonk'); this.puff(sx, sy, 9, ['#ffe66d', '#fff', '#ff9ec0']); this.float(sx, sy - 14, n > 2 ? 'BONK!' : pick(['Bonk!', 'Bop!', 'Boink!']));
    if (b.hp <= 0) this.scurry(b);
  },
  // Nobody gets hurt: a beaten bug sees stars, says eep, and runs away
  scurry(b) {
    S.bugs.splice(S.bugs.indexOf(b), 1); const d = D(), side = Object.values(SIDES).map(s => [(s[0] + .5) * TL, (s[1] + .5) * TL]).sort((p, q) => Math.hypot(p[0] - b.x, p[1] - b.y) - Math.hypot(q[0] - b.x, q[1] - b.y))[0], a = Math.atan2(side[1] - b.y, side[0] - b.x); S.runs.push({ k: b.k, x: b.x, y: b.y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, t: 0, boss: b.boss, seg: b.seg }); d.bugs[b.k] = (d.bugs[b.k] || 0) + 1; beep('eep'); this.float(b.x, b.y - 34, pick(['Eep!', 'Yikes!', 'Bye bye!', 'I give up!']), '#bfffd0');
    if (b.boss) return this.bossWin(b); const hat = worn('hat'); this.drop(b.x, b.y, 'coin', 1 + (hat.rich ? 2 : 0) + rand(2)); if (Math.random() < .12 + (hat.luck ? .16 : 0) + (S.hp <= 2 ? .28 : 0)) this.drop(b.x, b.y, 'heart', 1);
    if (!S.bugs.length && !S.boss) { S.st.done[S.id2] = 1; if (S.shut) { S.shut = false; Sound.fx('door'); Sound.fx('good'); } if (!this.extra().win && !S.gift && this.extra().gift) this.showGift(); if (S.rush == null) Kit.put(); }
  },
  bossWin(b) {
    const st = S.st; S.boss = null; for (const o of [...S.bugs]) { S.bugs.splice(S.bugs.indexOf(o), 1); S.runs.push({ k: o.k, x: o.x, y: o.y, vx: o.x < 180 ? -150 : 150, vy: 0, t: 0 }); } S.shots = []; S.waves = []; st.boss = 1; S.beaten++; S.shut = S.rush != null; Kit.shake = CALM ? 0 : 6; beep('cheer'); Sound.song = SONGS[S.f]; S.hp = maxHearts();
    for (let i = 0; i < 12; i++) this.drop(b.x, b.y, 'coin', 1); if (S.rush == null) { D().top = Math.max(D().top, S.f + 1); Kit.put(); } this.say('The boss ran away! ' + (S.f === 4 ? '' : 'Take the stairs up.'), 4); this.bossGone();
  },
  bossGone() { if (S.f === 4) { if (S.rush == null) { S.feast = .01; S.say = 0; } else S.stairs = { x: 180, y: 130, t: 0 }; } else S.stairs = { x: 180, y: 130, t: 0 }; },
  hurt(x, y) {
    const h = S.h; if (h.safe > 0 || h.roll > 0 || S.get || S.feast) return; const a = Math.atan2(h.y - y, h.x - x); h.kx = Math.cos(a) * 170; h.ky = Math.sin(a) * 170; h.charge = 0;
    if (S.block > 0) { S.block--; h.safe = .9; beep('clonk'); this.float(h.x, h.y - 36, 'Blocked!', '#bfe6ff'); this.puff(h.x, h.y - 10, 10, ['#bfe6ff', '#fff']); return; }
    S.hp--; h.safe = 1.35; h.ouch = .5; beep('ouch'); Kit.shake = CALM ? 0 : 5; this.puff(h.x, h.y - 12, 10, ['#ff6f96', '#fff']);
  },
  // Out of hearts means nap time. After a boss you wake up right outside its door.
  nap() { S.nap = 1; S.msg = null; S.tip = ''; S.hp = 0; if (S.rush == null) { D().room = 'start'; D().side = null; if (S.boss) { const s = Object.keys(S.doors)[0], d = S.doors[s]; D().room = d.to; D().side = BACK[s]; S.st.tries = (S.st.tries || 0) + 1; } Kit.put(); } Kit.over(S.rush == null ? 'Nap time!' : 'What a parade!'); },
  result: () => S.rush != null ? S.beaten : S.won ? 6 : S.f + 1,
  overNote: () => S.won ? 'The bugs only wanted to be asked to the party. You got the Cheese Crown! Play again for a tougher castle.' : S.rush != null ? 'You beat ' + S.beaten + ' of 5 bosses.' : (S.boss ? 'Your knight wakes up right outside the boss door, and the boss is getting tired!' : 'Your knight wakes up at the start of the floor.') + ' Your coins, keys and treasure are all safe.',

  bugStep(dt) {
    const h = S.h;
    for (const b of [...S.bugs]) {
      b.hurt -= dt; b.ice = (b.ice || 0) - dt; if (b.wake > 0) { b.wake -= dt; continue; } const d = dt * (b.ice > 0 ? .45 : 1), was = b.tell;
      if (b.kx || b.ky) { this.walk(b, b.kx * dt, b.ky * dt, b.fly ? 'fly' : 'walk'); const q = Math.exp(-dt * 10); b.kx *= q; b.ky *= q; if (Math.abs(b.kx) + Math.abs(b.ky) < 8) b.kx = b.ky = 0; }
      if (b.hurt <= 0 || b.boss) { b.t += d; if (b.boss) bossThink(b, d); else BUGS[b.k].think(b, d); } if (b.tell && !was) beep('tell');
      if (!S.bugs.includes(b)) continue; const dx = h.x - b.x; if (Math.abs(dx) > 6 && !b.hard) b.flip = b.st === 'rush' || b.st === 'dive' || b.st === 'dash' || b.st === 'lunge' || b.front ? Math.cos(b.a) < 0 : dx < 0;
      const calm = b.under || b.z > 13 || b.look === 'dizzy' || b.open || b.soft || b.hurt > 0; if (!calm && (Math.hypot(dx, h.y - b.y) < b.r + 6 || (b.seg || []).some(s => Math.hypot(h.x - s.x, h.y - s.y) < 11))) this.hurt(b.x, b.y);
    }
    for (const w of S.waves) { w.r += 92 * dt; const d = Math.hypot(h.x - w.x, (h.y - w.y)); if (!w.hit && Math.abs(d - w.r) < 8 && h.roll <= 0) { w.hit = 1; this.hurt(w.x, w.y); } } S.waves = S.waves.filter(w => w.r < w.most);
  },
  shoot(x, y, a, v, k) { S.shots.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, k, t: k === 'dust' ? 2.6 : 3.2, c: rand(6) }); if (k !== 'dust') beep('spit'); },
  ring(x, y, n, v, k, off = 0) { for (let i = 0; i < n; i++) S.shots.push({ x, y, vx: Math.cos(off + i * TAU / n) * v, vy: Math.sin(off + i * TAU / n) * v, k, t: 3.4, c: i }); beep('spit'); Sound.fx('plop'); },
  shotStep(dt) {
    const h = S.h;
    for (const s of S.shots) {
      s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt; const wall = s.x < TL || s.y < 16 || s.x > FULL_X - TL || s.y > FULL_Y - TL || 'OL'.includes(this.tile(s.x, s.y + 6) || '.'); if (wall && s.k !== 'dust') { s.t = 0; this.puff(s.x, s.y, 4, ['#fff', '#d8c8e8']); continue; }
      if (s.mine) { for (const b of [...S.bugs]) if (!b.under && b.z < 18 && Math.hypot(b.x - s.x, b.y - 8 - s.y) < b.r + 7) { s.t = 0; this.hitBug(b, 1, Math.atan2(s.vy, s.vx)); break; } }
      else if (Math.hypot(h.x - s.x, h.y - 6 - s.y) < (s.k === 'dust' ? 13 : 9) && h.roll <= 0 && h.safe <= 0) { if (worn('shield').bounce && s.k !== 'dust') { s.vx *= -1.4; s.vy *= -1.4; s.mine = true; s.k = 'star'; s.t = 1; beep('clonk'); this.float(h.x, h.y - 36, 'Bounce!', '#bfe6ff'); } else { s.t = 0; this.hurt(s.x, s.y + 6); } }
    } S.shots = S.shots.filter(s => s.t > 0);
  },

  /* ───────── Treasure ───────── */
  drop(x, y, k, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU; S.items.push({ k, x, y, vx: Math.cos(a) * (20 + rand(45)), vy: Math.sin(a) * (20 + rand(45)), z: 6, vz: 70 + rand(50), t: 0 }); } },
  breakPot(x, y) { const X = (x + 1.5) * TL, Y = (y + 1.5) * TL; S.grid[y][x] = '.'; (S.broken[S.id2] = S.broken[S.id2] || {})[x + ',' + y] = 1; Sound.fx('stone'); Sound.fx('crunch'); this.puff(X, Y - 4, 12, [ramp(['#d98a5a', '#5fa88a', '#5a78c0', '#a8c4e8', '#e0b04a'][S.f])[2], '#fff2d0', '#6a4a5a']); const r = Math.random(); if (r < .12 + (S.hp < 3 ? .2 : 0)) this.drop(X, Y, 'heart', 1); else if (r < .6) this.drop(X, Y, 'coin', 1); },
  itemStep(dt) {
    const h = S.h, D0 = D();
    for (const i of S.items) {
      i.t += dt; i.vz -= 320 * dt; i.z += i.vz * dt; if (i.z < 0) { i.z = 0; i.vz *= -.45; i.vx *= .5; i.vy *= .5; } const X = clamp(i.x + i.vx * dt, 32, FULL_X - 32), Y = clamp(i.y + i.vy * dt, 32, FULL_Y - 32); i.x = X; i.y = Y; const d = Math.hypot(h.x - i.x, h.y - i.y), want = i.k === 'coin' || S.hp < maxHearts();
      if (want && i.t > .4 && d < 58) { i.x += (h.x - i.x) / d * 150 * dt; i.y += (h.y - i.y) / d * 150 * dt; } if (want && i.t > .3 && d < 13) { i.gone = 1; if (i.k === 'coin') { D0.coins++; Kit.score++; Sound.fx('coin', rand(4)); } else { S.hp++; Sound.fx('pick'); this.float(h.x, h.y - 36, '+1 heart', '#ff9ec0'); } }
    } S.items = S.items.filter(i => !i.gone);
    const g = S.gift; if (g) { g.z = Math.max(0, g.z - 110 * dt); if (!g.got && g.z <= 0 && Math.hypot(h.x - g.x, h.y - g.y) < 19) this.take(g); }
    const s = S.stairs; if (s) { s.t += dt; if (s.t > 1.2 && Math.hypot(h.x - s.x, h.y - s.y) < 15) this.climb(); }
    if (this.room()[2] === 'shop' && Kit.state === 'play') { const d = Math.hypot(h.x - 180, h.y - 84); if (d > 40) S.shopped = false; else if (d < 27 && !S.shopped) { S.shopped = true; shopPage(); } }
  },
  take(g) {
    const d = D(), st = S.st; g.got = true; st.got[S.id2] = 1; let [slot, id] = g.what.split(':'), pic1, name, note = ''; S.h.vx = S.h.vy = 0;
    if (GEAR[slot]) { const o = find(GEAR[slot], id); if (own(slot, id)) slot = 'coins'; else { d.own.push(g.what); d.wear[slot] = id; pic1 = gearArt(slot, id); name = o.name; note = o.note; S.block = worn('shield').block; if (o.heart) S.hp++; } }
    if (slot === 'heart') { const k = S.f + '-' + S.id2; if (d.hearts.includes(k)) slot = 'coins'; else { d.hearts.push(k); S.hp = maxHearts(); pic1 = icon('heart'); name = 'A new heart!'; note = 'You are tougher now.'; } }
    if (slot === 'key') { st.k++; pic1 = icon('key'); name = 'A cheese key!'; note = 'It opens one locked door.'; S.gift = null; } if (slot === 'big') { st.big = 1; pic1 = icon('bigkey'); name = 'The big key!'; note = 'It opens the red boss door.'; S.gift = null; } if (slot === 'coins') { d.coins += 30; pic1 = icon('coin'); name = '30 coins!'; note = 'Spend them at the snail shop.'; }
    if (!GEAR[slot] || !d.tips.bag) { if (GEAR[slot]) { d.tips.bag = 1; note += ' Open your bag to change gear.'; } } S.get = { t: 2.6, pic: pic1, name, note }; beep('chest'); this.puff(g.x, g.y - 20, 22, ['#ffe28a', '#fff', '#ff9ec0']); if (S.rush == null) Kit.put();
  },
  climb() {
    if (S.rush != null) { if (S.f === 4) { S.won = 0; return Kit.over('Parade champion!', true); } S.f++; S.rush++; S.st = { seen: {}, done: {}, win: {}, got: {}, open: {}, k: 0 }; S.broken = {}; this.load('boss', 'down'); S.title = 2; return; }
    const f = S.f; D().floor = f + 1; D().room = 'start'; D().side = null; Kit.put(); Sound.fx('win'); floorPage(f);
  },
  /* The party at the end */
  feastStep(dt) {
    S.feast += dt; S.cam = lerp(S.cam, (FULL_X - spot().view[2]) / 2, dt * 3); const h = S.h; h.x = lerp(h.x, 180, dt * 3); h.y = lerp(h.y, 196, dt * 3); h.a = Math.PI / 2; h.walk = 0; h.roll = 0; h.swing = 0; this.after(dt); S.items = [];
    const lines = [[.5, 'Bug King: Nobody asked us to the party. That is why we got grumpy!'], [5, 'Tiny Knight: Oh! Then you are invited now. There is lots of cheese!'], [10, 'Hooray! Everybody dance!']]; const n = S.say || 0; if (lines[n] && S.feast > lines[n][0]) { S.say = n + 1; this.say(lines[n][1], 4.4); Sound.fx(n === 2 ? 'win' : 'good'); }
    if (S.feast > 10 && Math.random() < dt * 9) this.puff(40 + rand(280), 40, 5, ['#ff6f96', '#ffe66d', '#7fd8ff', '#8fe08a']);
    if (S.feast > 14.5) { const d = D(); S.won = 1; if (!own('hat', 'crown')) { d.own.push('hat:crown'); d.wear.hat = 'crown'; } d.wins++; d.loop = Math.min(2, d.wins); d.top = 5; d.floor = 0; d.fl = {}; d.room = 'start'; d.side = null; Kit.over('The castle is saved!', true); }
  },

  /* ───────── Words on the screen ───────── */
  say(s, t = 3) { S.msg = { s, t }; },
  tips() {
    const d = D(), t = device; let s = ''; const say3 = (a, b, c) => t === 'touch' ? b : t === 'mouse' ? c : a;
    if (S.f === 0 && S.id2 === 'start' && d.tut < 3 && S.rush == null) { if (d.tut === 0) { s = say3('Walk with the arrow keys.', 'Drag down here to walk.', 'Hold the mouse button to walk.'); if (S.moved > .7) d.tut = 1; } if (d.tut === 1) { s = say3('Press Space to swing. Bonk a pot!', 'Tap the sword button. Bonk a pot!', 'Click to swing. Bonk a pot!'); if (S.pots) d.tut = 2; } if (d.tut === 2) s = 'Nice bonk! Now go up through the door.'; }
    else if (d.tut === 2) d.tut = 3;
    if (S.id2 === 'stream' && S.h.x > 150 && !S.st.got.stream) s = say3('Press X to roll over the water!', 'Walk at the water and tap roll!', 'Face the water. Right click to roll!');
    if (!s && S.st.big && !d.tips.big) { d.tips.big = 1; this.say('Take the big key to the red door!', 4); } if (!s && S.hits > 7 && !d.tips.spin) { d.tips.spin = 1; this.say(say3('Hold Space, then let go to spin!', 'Hold the sword button, then let go to spin!', 'Hold Space, then let go to spin!'), 5); }
    this.each((c, x, y) => { if (c === 'S' && Math.hypot((x + 1.5) * TL - S.h.x, (y + 1.5) * TL - S.h.y) < 34 && this.extra().sign) s = this.extra().sign; }); S.tip = s;
  },
  float(x, y, s, c) { Kit.float(...this.scr(x, y), s, c); }, puff(x, y, n, c) { Kit.burst(...this.scr(x, y), n, c, { v: 65, g: 90, up: 18, life: .55 }); },
  draw() { paintGame(); },
};
