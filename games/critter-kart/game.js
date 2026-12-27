'use strict';
/* Critter Kart, part 3: the race itself.
   Everyone, including you, follows the same driving rules. The other racers just press the "buttons" by themselves. */
const LAPS = 3, NEAR = .87, FAR = 150;           // laps in a race, how far the camera sits behind you, how many road pieces we can see
const NTH = ['1st', '2nd', '3rd', '4th'], MEDAL = ['#ffd84f', '#d8e2f4', '#e8a06a', '#c8b8e8'];
const POINTS = [10, 7, 5, 3], PRIZE = [20, 14, 10, 6];
const D = () => Kit.data;
const num = (v, lo, hi, or) => Number.isFinite(v) ? clamp(Math.floor(v), lo, hi) : or;   // so an old or odd save can't break anything
const byId = (list, id) => list.find(o => o.id === id) || list[0];
const owns = id => Array.isArray(D().own) && D().own.includes(id);
const coins = () => num(D().coins, 0, 1e9, 0);
const wins = lv => num((D().wins || [])[lv], 0, 1e9, 0);
const level = () => { const v = num(D().level, 0, 2, 0); return levelOpen(v) ? v : 0; };
const levelOpen = v => !v || (v === 1 ? wins(0) >= 2 : wins(1) >= 3);
const opened = () => num(D().open, 1, 4, 1);     // how many tracks are unlocked
const myTrack = () => { const i = TRACKS.findIndex(t => t.id === D().track); return TRACKS[i >= 0 && i < opened() ? i : 0]; };
const myDriver = () => { const d = byId(DRIVERS, D().driver); return !d.cost || owns(d.id) ? d : DRIVERS[0]; };
const myPaint = d => { const p = PAINTS[num(D().paint, 0, PAINTS.length - 1, -1)]; return p && (!p[2] || owns('p' + p[0])) ? p[1] : d.paint; };
const myHat = () => { const h = HATS2[num(D().hat, 0, HATS2.length - 1, 0)]; return !h[2] || owns('h' + h[1]) ? h[1] : 'none'; };
const modeId = (base, lv = level()) => base + (lv ? lv + 1 : '');                          // each speed keeps its own best times
const clockText = cs => Math.floor(cs / 6000) + ':' + String(Math.floor(cs / 100) % 60).padStart(2, '0') + '.' + Math.floor(cs / 10) % 10;
const fingers = new Map();                       // every finger that is touching the screen

const game = {
  id: 'critter-kart', title: 'Critter Kart', about: 'Zoom around bendy tracks, grab surprise boxes and race three other animals to the finish!',
  how: 'Hold the left or right side of the screen to steer, or use the arrow keys. Tap the round button, or press Space, to use your surprise.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Finish 3 laps before the other three animals.'],
    ['Controls', 'You drive by yourself, so just steer: hold the left or right side, or use the arrow keys.'],
    ['Surprise boxes', 'Drive through a box to get a surprise. Use it with the round button or Space.'],
    ['Watch out', 'Slippery things on the road make you spin.'],
    ['Good to know', 'Grab coins on the track and spend them in the Garage. The Critter Cup is 4 races for a trophy.'],
  ],
  modes: [{ get id() { return modeId(myTrack().id); }, label: 'Race!', get note() { return myTrack().name + ', ' + SPEEDS[level()].name; } }, { get id() { return modeId('cup'); }, label: 'Critter Cup', get note() { const c = savedCup(); return c ? 'Go on with race ' + (c.i + 1) + ' of 4' : '4 races, 1 trophy'; } }],
  menu: [{ label: 'Drivers', go: () => driverPage() }, { label: 'Tracks', go: () => trackPage() }, { label: 'Garage', go: () => garagePage() }],
  colors: { deep: '#231a45', panel: '#37296a', line: '#6f5bc4', accent: '#ffd84f' }, music: TRACKS[0].song,
  get low() { return !Kit.mode.startsWith('cup'); }, bestText: (b, id) => String(id).startsWith('cup') ? b + ' cup points' : clockText(b), result() { return S.cup ? S.cup.pts[0] : Math.round(S.me.fin * 100); },
  icon(p) { sky(p, ['#4fa4e8', '#c8ecf4'], 0, 42, 42); p.ball(6, 22, 12, 8, '#5fae74'); p.ball(36, 22, 14, 9, '#5fae74'); p.rect(0, 20, 42, 22, '#6cbf58'); p.poly([[18, 19], [24, 19], [52, 42], [-10, 42]], '#f4f0f6'); p.poly([[19, 19], [23, 19], [46, 42], [-4, 42]], '#6d6a86'); p.g.drawImage(kartArt(DRIVERS[3].look, DRIVERS[0].paint), 0, 0, 80, 78, 1, 1, 40, 39); },

  /* ───────── Getting ready ───────── */
  init(mode = '') {
    const cup = mode.startsWith('cup') ? savedCup() || newCup() : null; this.setup(cup);
  },
  setup(cup) {
    const lv = cup ? cup.lv : level(), t = cup ? TRACKS[cup.i] : myTrack(), d = myDriver(), sp = SPEEDS[lv];
    const others = cup ? cup.foes.map(id => byId(DRIVERS, id)) : DRIVERS.filter(o => o !== d).sort(() => Math.random() - .5).slice(0, 3);
    const road = buildRoad(t);
    S = { road, t, lv, cup, count: 3.6, clock: 0, turned: 0, zoom: 0, msg: null, peels: [], gone: new Map(), got: 0, demo: true, place: 3, boxes: 0, warned: {}, flakes: [], trail: 0 };
    const racer = (o, i) => ({ i, o, name: o.name, look: i ? o.look : { ...o.look, hat: myHat() }, paint: i ? o.paint : myPaint(o), d: 0, x: 0, v: 0, st: 0, top: o.top * sp.v, go: o.go * sp.v, turn: o.turn * sp.v, big: o.big, boost: 0, spin: 0, safe: 0, shield: 0, hop: 0, hv: 0, slip: 0, item: null, fin: null, use: 0, lane: 0, bold: Math.random(), wob: Math.random() * 9, wait: Math.random() * .25 });
    S.me = racer(d, 0); S.all = [S.me, ...others.map((o, i) => racer(o, i + 1))];
    // Starting spots: the three others are a little in front, and you start at the back with one banana peel
    [[-3, -.4], [-1.2, .4], [-1.8, -.4], [-2.4, .4]].forEach(([a, x], i) => { S.all[i].d = a; S.all[i].x = x; S.all[i].lane = x; }); S.me.item = { k: 'peel', n: 1 };
    Sound.song = { ...t.song }; fingers.clear(); this.view();
  },
  view() { S.v = tall() ? { hz: 158, f: 165, ch: 1.08, k: 190 } : { hz: 104, f: 200, ch: .6, k: 230 }; },
  // Who is winning? Finished racers come first (by time), then whoever has driven the farthest.
  order: () => [...S.all].sort((a, b) => (a.fin ?? 1e9) - (b.fin ?? 1e9) || b.d - a.d),
  lap: r => clamp(Math.floor(r.d / S.road.len) + 1, 1, LAPS),
  stats() { if (S.demo) return [['coin', coins()]]; return [['flag', 'Lap ' + this.lap(S.me) + ' of ' + LAPS], ['cup', NTH[S.place] + ' of 4'], ['coin', coins()]]; },
  say(s, c = '#ffe66d', t = 1.8) { S.msg = { s, c, t }; },
  hint(k, s) { if (S.warned[k] || num(D().races, 0, 1e9, 0) > 2) return; S.warned[k] = true; this.say(s, '#ffffff', 3); },

  /* ───────── Controls ───────── */
  button: () => tall() ? { x: W / 2, y: H - 38, r: 29 } : { x: W - 40, y: H - 88, r: 27 },
  onButton(x, y) { const b = this.button(); return Math.hypot(x - b.x, y - b.y) < b.r + 6; },
  tap(x, y) { if (this.onButton(x, y)) this.press(); },
  act(finger) { if (!finger) this.press(); },
  key(k) { if (k === 'ArrowUp') this.press(); },
  steer() {
    let l = Kit.held.ArrowLeft, r = Kit.held.ArrowRight; for (const f of fingers.values()) if (!f.btn) { if (f.x < W / 2) l = true; else r = true; }
    return { turn: (r ? 1 : 0) - (l ? 1 : 0), slow: !!(Kit.held.ArrowDown || l && r) };
  },
  press() {
    if (S.me.fin != null) return;
    if (S.count > .3) { S.early = true; if (S.count < 3) this.say('Wait for GO!', '#ffb0c0', .8); return; }
    if (S.count > -.45 && !S.early && !S.rocket) { S.rocket = true; S.me.boost = 1.2; noise('zoom'); return this.say('Rocket start!'); }
    this.useItem(S.me);
  },
  useItem(r) {
    if (!r.item || r.spin > 0 || S.count > 0 || r.fin != null) return; const me = r === S.me, k = r.item.k;
    if (k === 'peel') { S.peels.push({ z: wrap(r.d - .55), x: r.x, by: r.i, t: 24, age: 0, see: {} }); if (S.peels.length > 14) S.peels.shift(); if (me) noise('drop'); }
    if (k === 'zoom') { r.boost = Math.max(r.boost, 1.7); if (me) { noise('zoom'); this.say('Zoom!'); } }
    if (k === 'bubble') { r.shield = 9; if (me) { noise('shield'); this.say('Bubble shield!', '#a8ecff'); } }
    if (--r.item.n <= 0) r.item = null; else r.use = 1.5 + Math.random() * 3;
  },

  /* ───────── One tiny moment of racing ───────── */
  step(dt) {
    S.demo = false; const was = S.count; S.count -= dt; if (S.msg && (S.msg.t -= dt) <= 0) S.msg = null;
    if (was > 0) {
      const a = Math.ceil(was), b = Math.ceil(S.count); if (a !== b && b > 0 && b < 4) noise('count');
      if (S.count <= 0) { noise('go'); Sound.fx(byId(DRIVERS, S.me.o.id).yell); this.hint('steer', 'Hold left or right to steer!'); } else return;
    }
    this.world(dt, true); this.after2(dt);
    const p = this.order().indexOf(S.me); if (S.me.fin == null && p !== S.place) { if (S.clock > 3) noise(p < S.place ? 'pass' : 'passed'); S.place = p; }
    if (S.me.fin != null && (S.end -= dt) <= 0) this.done();
  },
  after(dt) { this.world(dt, false); },          // the karts keep rolling behind the results
  after2() {
    if (S.clock > 5) this.hint('box', tall() ? 'Tap the button: drop a peel!' : 'Tap the button or Space: drop a peel!'); if (S.clock > 10) this.hint('zoom', 'Drive over arrows to zoom!');
  },
  world(dt, live) {
    if (live) S.clock += dt;
    for (const r of S.all) {
      let c = { turn: 0, slow: false }; if (r === S.me && r.fin == null && !S.demo) c = this.steer(); else if (S.clock > r.wait) c = this.think(r, dt); else continue;
      this.drive(r, c, dt);
    }
    this.bumps(dt); const racing = S.me.fin == null; for (const r of S.all) this.touch(r, dt);
    if (racing && S.me.fin != null) this.finish();   // only after everyone has been checked, so a photo finish is judged right
    S.peels = S.peels.filter(p => { p.age += dt; return (p.t -= dt) > 0; });
    for (const [o, t] of S.gone) if (S.clock > t) S.gone.delete(o);
    const m = S.me; S.turned += S.road.at(m.d).k * m.v * dt; S.zoom = lerp(S.zoom, m.boost > 0 ? 1 : 0, 1 - Math.exp(-dt * 6));
  },
  // The driving rules. They are the same for everybody.
  drive(r, c, dt) {
    const seg = S.road.at(r.d), out = Math.abs(r.x) > 1.04 && r.hop <= 0, air = r.hop > 0;
    for (const k of ['boost', 'spin', 'safe', 'shield', 'slip']) r[k] = Math.max(0, r[k] - dt);
    let top = r.top * (r.boost > 0 ? 1.34 : 1) * (r.fin != null ? .7 : 1) * (r.help || 1); if (out && r.boost <= 0) top *= .52; if (c.slow) top *= .5; if (r.spin > 0) top *= .25; if (r.wet > 0) { r.wet -= dt; if (r.boost <= 0) top *= .68; }
    if (r.v < top) r.v = Math.min(top, r.v + r.go * (r.boost > 0 ? 3 : 1) * (1.25 - .75 * r.v / top) * dt); else r.v = Math.max(top, r.v - (r.spin > 0 ? 11 : 6) * dt);
    const want = r.spin > 0 ? 0 : c.turn; r.st += (want - r.st) * (1 - Math.exp(-dt * (r.slip > 0 ? 1.6 : 9)));
    // Bends push you toward the outside, more so when you are fast. Good turners can fight it better.
    const push = seg.k * r.v * r.v * .17 * (r.spin > 0 ? .5 : 1); r.x += ((air ? 0 : r.st * r.turn * Math.min(1, r.v / 2.5)) - push) * dt; r.x = clamp(r.x, -1.65, 1.65);
    const before = r.d; r.d += r.v * dt / Math.max(.7, 1 - seg.k * r.x);     // the inside of a bend is a shorter way round
    if (air || r.hv > 0) { r.hv -= 7 * dt; r.hop = Math.max(0, r.hop + r.hv * dt); if (!r.hop) { r.hv = 0; if (r === S.me && !S.demo) Sound.fx('land'); } }
    if (r !== S.me || S.demo) return;
    if (out && S.count < 0 && r.fin == null) { this.hint('grass', { beach: 'Soft sand is slow!', snow: 'Deep snow is slow!' }[S.t.id] || 'The grass is slow!'); if ((S.trail -= dt) < 0) { S.trail = .1; const [x, y] = this.meAt(); Kit.burst(x, y, 3, S.t.ground, { v: 50, up: 30, life: .4 }); } }
    const a = Math.floor(before / S.road.len), b = Math.floor(r.d / S.road.len); if (b > a && b > 0 && b < LAPS && r.fin == null) { noise('lap'); this.say(b === LAPS - 1 ? 'Last lap!' : 'Lap ' + (b + 1) + '!'); if (b === LAPS - 1) Sound.song = { ...S.t.song, step: S.t.song.step * .86 }; }
  },
  // Where a computer racer wants to go. Near, it dodges peels; far ahead, it lines up for the next bend.
  think(r, dt) {
    const road = S.road, sp = SPEEDS[S.lv]; let k = 0; for (let j = 4; j < 28; j += 4) k += road.at(r.d + j * SEG).k / 6; r.wob += dt * .5;
    let goal = clamp(r.lane * .7 + Math.sin(r.wob) * .16 + clamp(k * 5, -.6, .6), -.8, .8);
    const ahead = (o, far) => { const g = wrap(o.z - r.d); return g > .2 && g < far; };
    if (!r.item) for (const b of road.boxes) if (ahead(b, 6) && !S.gone.has(b) && Math.abs(b.x - r.x) < .35) goal = b.x;
    if (r.bold < .7) for (const p of road.pads) if (ahead(p, 6) && Math.abs(p.x - r.x) < .6) goal = p.x;
    for (const o of S.all) { const g = o.d - r.d; if (o !== r && g > .1 && g < 1.8 && Math.abs(o.x - goal) < .32 && o.v < r.v + .3) goal = o.x > 0 ? o.x - .42 : o.x + .42; }
    if (!r.shield) for (const p of S.peels) if (ahead(p, 4)) { p.see[r.i] = p.see[r.i] ?? Math.random() < sp.eyes; if (p.see[r.i] && Math.abs(p.x - goal) < .38) goal = p.x > 0 ? p.x - .45 : p.x + .45; }
    // A gentle nudge keeps the race close: a bit slower when far in front of you, a bit faster when far behind
    r.help = r === S.me ? 1 : sp.ai * (1 + clamp((S.me.d - r.d) * .0035, -.05, .03));
    if (r.item && S.count < 0 && (r.use -= dt) <= 0) { const chased = S.all.some(o => o !== r && r.d - o.d > .8 && r.d - o.d < 7); if (r.item.k === 'peel' ? chased : r.item.k === 'bubble' || Math.abs(k) < .06) this.useItem(r); }
    const push = road.at(r.d).k * r.v * r.v * .17; return { turn: clamp((goal - r.x) * 4 + push / r.turn, -1, 1), slow: Math.abs(push) > r.turn * .95 && r.x * -push > .5 };
  },
  // Karts push each other sideways. Heavy karts get pushed less.
  bumps(dt) {
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
      const a = S.all[i], b = S.all[j], g = b.d - a.d, s = b.x - a.x; if (Math.abs(g) > .4 || Math.abs(s) > .29 || a.hop > .3 || b.hop > .3) continue;
      const way = Math.sign(s) || 1, p = 2.2 * dt, all = a.big + b.big; a.x -= way * p * b.big / all; b.x += way * p * a.big / all;
      const back = g > 0 ? a : b, front = g > 0 ? b : a; if (Math.abs(g) > .15 && back.v > front.v && back.boost <= 0) back.v = Math.max(front.v * .97, back.v - 14 * dt);
      if ((a === S.me || b === S.me) && !S.demo && S.clock - (S.bumpT ?? -9) > .6) { S.bumpT = S.clock; noise('bump'); Kit.shake = 3; }
    }
  },
  spinOut(r) {
    if (r.spin > 0 || r.safe > 0) return false; const me = r === S.me && !S.demo;
    if (r.shield > 0) { r.shield = 0; r.safe = .8; if (me) { noise('pop'); this.say('Your bubble saved you!', '#a8ecff'); } return true; }
    r.spin = .9; r.safe = 2.8; r.boost = 0; if (me) { noise('spin'); this.say('Whoops! Slippery!', '#ffb0c0'); Kit.shake = 5; } return true;
  },
  // What is this kart driving over right now?
  touch(r, dt) {
    if (S.count > 0 || r.fin != null) return; const me = r === S.me && !S.demo, near = (o, w, l = .26) => Math.abs(wrap2(r.d - o.z)) < l && Math.abs(r.x - o.x) < w, [mx, my] = me ? this.meAt() : [0, 0];
    if (r.hop < .12) {
      for (const p of S.road.pads) { const g = wrap(r.d - p.z); if (g < 1 && Math.abs(r.x - p.x) < .32 && r.boost < .8) { if (me && r.boost < .3) { noise('zoom'); this.say('Zoom!'); } r.boost = 1.05; } }
      for (const p of S.road.spots) { const g = wrap(r.d - p.z); if (g < p.long && Math.abs(r.x - p.x) < .38) {
        if (S.t.spot === 'jelly' && r.hv <= 0) { r.hv = 2.5; r.hop = .13; if (me) noise('boing'); }
        if (S.t.spot === 'ice') { if (me && r.slip <= 0) { noise('slide'); this.hint('ice', 'Ice is slippery!'); } r.slip = .35; }
        if (S.t.spot === 'puddle') { if (me && !(r.wet > 0)) { Sound.fx('water'); Kit.burst(mx, my, 22, ['#8fe0f8', '#ffffff', '#58c4e8'], { v: 90, up: 60, g: 260 }); } r.wet = .25; }
      } }
      S.peels = S.peels.filter(p => { if (p.by === r.i && p.age < 1.2 || !near(p, .25)) return true; const hit = this.spinOut(r); if (hit && !me && p.by === 0 && !S.demo) { this.say('Got one! ' + NICE[rand(3)], '#ffe66d'); Sound.fx('good'); } return !hit; });
    }
    for (const b of S.road.boxes) if (!S.gone.has(b) && near(b, .26)) { S.gone.set(b, S.clock + 4); this.gift(r); if (me) Kit.burst(mx, my - 40, 18, ['#9a6ff0', '#ffe27a', '#fff'], { v: 110 }); }
    if (r === S.me) for (const c of S.road.coins) if (!S.gone.has(c) && near(c, .28)) { S.gone.set(c, S.clock + 9); if (me) { S.got++; D().coins = coins() + 1; Sound.fx('coin', S.got % 5); Kit.burst(mx, my - 30, 6, ['#ffd84f', '#fff6c8'], { v: 60 }); } }
    // The finish line. The exact crossing time is worked out so that close races are fair.
    const goal = LAPS * S.road.len; if (r.d >= goal && !S.demo) { r.fin = S.clock - (r.d - goal) / Math.max(1, r.v); }
  },
  gift(r) {
    if (r.item) return; const p = this.order().indexOf(r), odds = [[60, 85], [45, 65], [35, 50], [25, 38]][p], n = Math.random() * 100, k = n < odds[0] ? 'peel' : n < odds[1] ? 'bubble' : 'zoom';
    r.item = { k, n: k === 'peel' && r === S.me ? 2 : 1 }; r.use = 2 + Math.random() * 5; if (r === S.me && !S.demo) { noise('box'); this.say({ peel: '2 banana peels!', bubble: 'A bubble shield!', zoom: 'A zoom berry!' }[k], '#ffffff', 1.3); }
  },
  /* ───────── After the finish line ───────── */
  finish() {
    S.end = 2.4; S.place = this.order().indexOf(S.me); const p = S.place, d = D(); S.final = null; Sound.fx(p < 3 ? 'win' : 'good'); Kit.burst(W / 2, H * .35, CALM ? 20 : 70, ['#ffd84f', '#ff8fb8', '#7fe0b0', '#8fd0ff', '#fff'], { v: 170, life: 1.6, up: 40 });
    S.prize = PRIZE[p]; d.coins = coins() + S.prize; d.races = num(d.races, 0, 1e9, 0) + 1; S.news = [];
    if (!p) { d.wins = [0, 1, 2].map(wins); const had = [1, 2].filter(levelOpen); d.wins[S.lv]++; [1, 2].forEach(v => { if (levelOpen(v) && !had.includes(v)) S.news.push(SPEEDS[v].name + ' speed is open!'); }); }
    const at = TRACKS.indexOf(S.t), reach = Math.min(4, p < 3 ? at + 2 : at + 1); if (reach > opened()) { d.open = reach; S.news.push(TRACKS[reach - 1].name + ' is open!'); }   // racing a track in the cup opens it too
    if (S.cup) { const o = this.order(); S.cup.pts = S.cup.pts.map((n, i) => n + POINTS[o.findIndex(r => r.i === i)]); S.cup.i++; if (S.cup.i < 4) d.cup = S.cup; else delete d.cup; }
    if (S.cup) { const id = modeId(S.t.id, S.lv), v = Math.round(S.me.fin * 100); if (d.best[id] == null || v < d.best[id]) d.best[id] = v; }   // cup races count for best times too
    Kit.put();
  },
  done() {
    S.final = this.order(); const p = S.place; Kit.score = S.got + S.prize;
    if (!S.cup) return Kit.over(['You won the race!', 'Second place! So close!', 'Third place! Nice driving!', 'Fourth place. Good try!'][p], p < 3);
    if (S.cup.i < 4) { Kit.from = 'title'; Kit.state = 'popup'; return cupPage(); }
    const spot = cupTable().findIndex(r => r.me); if (spot < 3) { const c = D().cups = { ...(D().cups || {}) }; c[S.lv] = Math.min(c[S.lv] ?? 9, spot); }
    Kit.over(['You won the Critter Cup!', 'Silver trophy!', 'Bronze trophy!', 'Fourth in the cup. Good try!'][spot], spot < 3);
  },
  overNote() {
    const box = el('span', {}, S.cup ? cupList() : placeList(S.final.map(r => ({ look: r.look, me: r === S.me, name: r.name, end: r.fin != null ? clockText(Math.round(r.fin * 100)) : 'still racing' }))));
    box.append(el('span', { style: 'display:block;margin-top:8px' }, '+' + (S.prize + S.got) + ' coins. ' + S.news.join(' '))); return box;
  },
};
const shieldArt = () => art('shield', 88, 88, p => { for (let y = 0; y < 88; y++) for (let x = 0; x < 88; x++) { const d = Math.hypot(x - 43.5, y - 43.5); if (d < 43) p.dot(x, y, d > 40 ? '#e8fbffdd' : d > 36 ? '#a8ecff77' : '#8fe0ff26'); } p.rect(20, 18, 12, 4, '#ffffff').rect(15, 23, 5, 9, '#ffffff'); });
const NICE = ['Hee hee!', 'Bananas!', 'Slip slop!'];
const wrap = z => ((z % S.road.len) + S.road.len) % S.road.len;                            // turns any distance into a spot on the lap
const wrap2 = z => { const w = wrap(z); return w > S.road.len / 2 ? w - S.road.len : w; };   // same, but behind you counts as minus

/* ───────── The Critter Cup: four races, and points for every place ───────── */
const newCup = () => ({ i: 0, lv: level(), pts: [0, 0, 0, 0], foes: DRIVERS.filter(o => o !== myDriver()).sort(() => Math.random() - .5).slice(0, 3).map(o => o.id) });
function savedCup() {
  const c = D().cup; if (!c || !(c.i > 0 && c.i < 4) || !SPEEDS[c.lv] || !Array.isArray(c.pts) || c.pts.length !== 4 || !c.pts.every(Number.isFinite) || !Array.isArray(c.foes) || c.foes.length !== 3) return null;
  const mine = myDriver().id, foes = []; for (const id of [...c.foes, ...DRIVERS.map(o => o.id)]) if (foes.length < 3 && id !== mine && !foes.includes(id) && DRIVERS.some(o => o.id === id)) foes.push(id);   // you may have switched drivers
  return { i: Math.floor(c.i), lv: c.lv, pts: [...c.pts], foes };
}
const cupTable = () => S.all.map(r => ({ look: r.look, name: r.name, me: r === S.me, n: S.cup.pts[r.i], end: S.cup.pts[r.i] + ' points' })).sort((a, b) => b.n - a.n || b.me - a.me);
const cupList = () => placeList(cupTable());
const placeList = rows => el('span', { className: 'places' }, ...rows.map((r, i) => el('span', { className: r.me ? 'me' : '' }, NTH[i], pic(mini(r.look), 28), r.me ? 'You' : r.name, el('b', {}, r.end))));
function cupPage() {
  Kit.menu(el('h1', {}, NTH[S.place] + ' place!'), el('p', {}, 'Critter Cup, race ' + S.cup.i + ' of 4 done. +' + (S.prize + S.got) + ' coins. ' + S.news.join(' ')), cupList(),
    el('div', { className: 'row' }, el('button', { className: 'main', onclick: () => { Sound.fx('click'); nextRace(); } }, 'Next: ' + TRACKS[S.cup.i].name), el('button', { onclick: () => Kit.toTitle() }, 'Back to title')), el('p', {}, 'Your cup is saved, so you can take a break.'));
}
function nextRace() { game.setup(S.cup); Kit.score = 0; Kit.parts = []; Kit.floats = []; Kit.held = {}; Kit.state = 'play'; Kit.menu(); Kit.focus(); }

/* ───────── Pages: drivers, tracks and the garage ───────── */
const bar = (name, v, lo, hi) => [name, el('i', { style: '--n:' + Math.round(15 + 85 * (v - lo) / (hi - lo)) + '%' })];
function keepPlace(draw) { const y = $('menu').scrollTop; draw(); $('menu').scrollTop = y; }
function buy(id, cost) { if (coins() < cost) return false; D().coins = coins() - cost; D().own = [...(Array.isArray(D().own) ? D().own : []), id]; Sound.fx('buy'); return true; }
const pickButton = (on, open, cost, go, id) => el('button', { className: on ? 'on' : '', disabled: !open && coins() < cost, onclick: () => { if (!open && !buy(id, cost)) return; if (open) Sound.fx('click'); go(); Kit.put(); } }, on ? 'Picked' : open ? 'Pick' : cost + ' coins');
function driverPage() {
  const me = myDriver();
  Kit.popup('Drivers', [el('p', {}, 'You have ' + coins() + ' coins.'), el('div', { className: 'list' }, ...DRIVERS.map(d => { const open = !d.cost || owns(d.id);
    return el('div', { className: 'item' + (d === me ? ' on' : '') }, pic(kartArt(d.look, d.paint, 'front'), 72), el('div', {}, el('b', {}, d.name), d.note, el('div', { className: 'bars' }, ...bar('Speed', d.top, 6.6, 6.92), ...bar('Start', d.go, 1.8, 4.6), ...bar('Turn', d.turn, 1.45, 2.45))), pickButton(d === me, open, d.cost, () => { D().driver = d.id; Sound.fx(d.yell); keepPlace(driverPage); }, d.id)); }))]);
}
function trackPage() {
  const now = myTrack(), lv = level();
  const go = () => { Kit.mode = modeId(myTrack().id); Kit.put(); Sound.fx('click'); keepPlace(trackPage); };
  Kit.popup('Tracks', [el('div', { className: 'row' }, ...SPEEDS.map((s, i) => el('button', { className: i === lv ? 'on' : '', disabled: !levelOpen(i), onclick: () => { D().level = i; go(); } }, s.name, el('small', {}, levelOpen(i) ? i === lv ? 'Picked' : 'Pick' : i === 1 ? 'Win ' + (2 - wins(0)) + ' more at Cozy' : 'Win ' + (3 - wins(1)) + ' more at Zippy')))),
    el('div', { className: 'list' }, ...TRACKS.map((t, i) => { const open = i < opened(), b = (D().best || {})[modeId(t.id, lv)]; return el('div', { className: 'item' + (open ? '' : ' no') + (t === now ? ' on' : '') }, pic(card(t), 76), el('div', {}, el('b', {}, t.name), open ? t.note + '.' : 'Get 1st, 2nd or 3rd on ' + TRACKS[i - 1].name + ' to open it.', open && Number.isFinite(b) ? el('div', {}, 'Best: ' + clockText(b)) : ''), open ? el('button', { className: t === now ? 'on' : '', onclick: () => { D().track = t.id; go(); } }, t === now ? 'Picked' : 'Pick') : pic(icon('lock'), 40)); })),
    el('p', {}, [0, 1, 2].filter(v => (D().cups || {})[v] != null).map(v => SPEEDS[v].name + ' cup: ' + ['gold', 'silver', 'bronze'][D().cups[v]]).join('. ') || 'Race all four tracks in the Critter Cup to win a trophy!')]);
}
function garagePage() {
  const d = myDriver(), paint = myPaint(d), hat = myHat(), look = { ...d.look, hat };
  Kit.popup('Garage', [el('div', { className: 'row' }, pic(kartArt(look, paint, 'front'), 110), pic(kartArt(look, paint, 'right'), 110), pic(kartArt(look, paint), 110)), el('p', {}, 'You have ' + coins() + ' coins.'),
    el('div', { className: 'list' }, ...PAINTS.map(([n, c, cost], i) => { const id = 'p' + n, open = !cost || owns(id); return el('div', { className: 'item' }, pic(kartArt(d.look, c), 54), el('div', {}, el('b', {}, n), 'Paint'), pickButton(D().paint === i && open, open, cost, () => { D().paint = i; keepPlace(garagePage); }, id)); }),
      ...HATS2.map(([n, h, cost], i) => { const id = 'h' + h, open = !cost || owns(id); return el('div', { className: 'item' }, pic(kartArt({ ...d.look, hat: h }, paint, 'front'), 54), el('div', {}, el('b', {}, n), 'Hat'), pickButton(hat === h, open, cost, () => { D().hat = i; keepPlace(garagePage); }, id)); }))]);
}
// A little postcard with the shape of the track on it
const card = t => art('card' + t.id, 60, 46, p => { const q = p.g; q.drawImage(skyArt(t, 60), 0, 0, W, 120, 0, 0, 60, 18); p.rect(0, 16, 60, 30, t.ground[0]); const m = buildRoad(t).map; for (const [s, c] of [[5, t.curb[1]], [3, t.road[0]]]) for (let i = 0; i < m.length; i += 3) p.rect(11 + m[i][0] * .4 - s / 2, 3 + m[i][1] * .4 - s / 2, s, s, c); });

/* ───────── Drawing the race ───────── */
Object.assign(game, {
  meAt() { const v = S.v, k = v.f / NEAR; return [W / 2 + (S.me.x - S.me.x * .8) * k, v.hz + v.ch * k - S.me.hop * k]; },
  draw() {
    if (S.demo && !CALM && (Kit.state === 'title' || Kit.state === 'popup')) { const dt = clamp(T - (S.demoT ?? T), 0, .05); S.demoT = T; S.count = -1; S.clock += dt; this.world(dt, false); if (S.me.d > S.road.len * 50) S.all.forEach(r => r.d -= S.road.len * 49); }
    engine(S.me.v, Kit.state === 'play' && S.me.fin == null);
    const { road, t, me, v } = S, f = v.f * (1 - S.zoom * (CALM ? 0 : .13)), camZ = me.d - NEAR, first = Math.floor(camZ / SEG), part = camZ / SEG - first, N = road.N;
    const seg = i => road.segs[((i % N) + N) % N], high = d => { const i = Math.floor(d / SEG), u = d / SEG - i; return lerp(seg(i).h, seg(i + 1).h, u); };
    const camX = me.x * .8, camY = high(me.d) + v.ch, hz = v.hz, zf = v.f / NEAR;
    // sky, clouds and far hills slide sideways as you turn
    const drop = Math.round(clamp((high(me.d + 5) - high(me.d)) * -9, -12, 12)); G.drawImage(skyArt(t, hz), 0, 0); const cl = cloudArt(t); scroll(cl, S.turned * 90 + T * 3, hz - (tall() ? 125 : 88)); const hi = hillArt(t); scroll(hi, S.turned * 170, hz - 54 + drop); box(0, hz + 4 + drop, W, H - hz, road.paint[9].ground[0]);
    // Work out where every piece of road lands on the screen, then paint from near to far
    const pt = []; let x = 0, dx = -seg(first).k * SEG * SEG * part;
    for (let n = 0; n <= FAR; n++) { const s = seg(first + n), z = (n - part) * SEG, zz = Math.max(z, .25), k = f / zz * (zf * NEAR / v.f); pt.push({ x, y: s.h, z, k, sx: W / 2 + (x - camX) * k, sy: hz + (camY - s.h) * k, clip: H }); x += dx; dx += s.k * SEG * SEG; }
    let top = H;
    for (let n = 0; n < FAR; n++) {
      const a = pt[n], b = pt[n + 1], s = seg(first + n), at = ((first + n) % N + N) % N; a.clip = top; if (b.z < .3 || b.sy >= top) continue;
      const c = road.paint[Math.min(9, Math.floor(n / FAR * 10))], odd = Math.floor(at / 3) % 2, y1 = Math.min(top, Math.ceil(a.sy)), y0 = Math.max(0, Math.ceil(b.sy)), tall1 = Math.max(.001, a.sy - b.sy);
      for (let y = y1 - 1; y >= y0; y--) {
        const u = clamp((a.sy - y) / tall1, 0, 1), cx = lerp(a.sx, b.sx, u), w = lerp(a.k, b.k, u); box(0, y, W, 1, c.ground[odd]);
        if (t.sea) { const shore = cx - w * (2.9 + Math.sin(at * .21) * .25); if (shore > 0) { box(0, y, shore, 1, c.sea[Math.floor(at / 2 + T * 2) % 2]); box(shore - w * .12, y, w * .16 + 1, 1, c.foam); } }
        const l = Math.round(cx - w), q = Math.max(1, Math.round(w * .09)), wide = Math.round(w * 2); box(l - q, y, wide + q * 2, 1, c.curb[odd]); box(l, y, wide, 1, c.road[odd]);
        if (at % 6 < 3 && w > 14) for (const o of [-.33, .33]) box(cx + o * w, y, Math.max(1, w * .025), 1, c.lane);
        for (const p of s.flat) { const im = flatArt(p.k), row = clamp(Math.floor((1 - lerp(p.a, p.b, u)) * 40), 0, 39); G.drawImage(im, 0, row, 80, 1, Math.round(cx + (p.x - p.w) * w), y, Math.round(p.w * 2 * w), 1); }
      }
      top = y0;
    }
    pt[FAR].clip = top;
    // Sort everything that stands up into the road piece it belongs to, then paint from far to near
    const put = new Map(), add = (d, o) => { const n = Math.floor((d - camZ) / SEG + part); if (n < 0 || n >= FAR) return; if (!put.has(n)) put.set(n, []); put.get(n).push({ d: d - camZ, ...o }); };
    const lapped = z => camZ + wrap(z - camZ);
    for (const b of road.boxes) if (!S.gone.has(b)) add(lapped(b.z), { im: boxArt(), x: b.x, w: .3, up: .07 + Math.sin(T * 3 + b.x * 4) * .03 });
    for (const c of road.coins) if (!S.gone.has(c)) add(lapped(c.z), { im: icon('coin'), x: c.x, w: .2, up: .05, thin: Math.abs(Math.cos(T * 3 + c.z)) * .8 + .2 });
    for (const p of S.peels) add(lapped(p.z), { im: icon('peel'), x: p.x, w: .24, up: 0 });
    for (const r of S.all) { let d = r.d; if (r !== me) d = camZ + wrap2(r.d - camZ); add(d, { r, x: r.x }); }
    for (let n = FAR - 1; n >= 0; n--) {
      const a = pt[n], b = pt[n + 1], here = (o, z) => { const u = clamp((z - a.z) / SEG, 0, 1), k = f / Math.max(z, .25) * (zf * NEAR / v.f); return [W / 2 + (lerp(a.x, b.x, u) - camX + o) * k, hz + (camY - lerp(a.y, b.y, u)) * k, k]; };
      if (a.z > .45) for (const [k, o] of seg(first + n).side) { if (k === 'arch' && a.z < .9) continue; const [X, Y, q] = here(o, a.z), im = sideArt(k, t), w = SIDE[k][2] * q; this.stand(im, X, Y, w, w * im.height / im.width, a.clip); }
      const list = put.get(n); if (!list) continue; list.sort((p, q) => q.d - p.d);
      for (const o of list) {
        if (o.d < .4) continue; const [X, Y, q] = here(o.x, o.d); if (o.r) this.kart(o.r, X, Y, q / zf, a.clip, q);
        else { const w = o.w * q; if (w > 7) this.shade(X, Y, w * .45, a.clip); this.stand(o.im, X, Y - o.up * q, w * (o.thin || 1), w * o.im.height / o.im.width, a.clip); }
      }
    }
    this.weather(); this.dash();
  },
  shade(x, y, w, clip) { if (y < clip + 3) { G.globalAlpha = .28; box(x - w, y - w * .1, w * 2, Math.max(1, w * .26), '#1c1236'); box(x - w * .75, y - w * .2, w * 1.5, Math.max(1, w * .46), '#1c1236'); G.globalAlpha = 1; } },
  // Draws a standing picture. Hills in front hide the bottom of it.
  stand(im, x, y, w, h, clip) {
    if (w < 1 || h < 1 || x + w / 2 < 0 || x - w / 2 > W) return; const top = Math.round(y - h), bottom = Math.min(Math.round(y), clip); if (bottom <= top) return;
    const full = Math.max(1, Math.round(y) - top); G.drawImage(im, 0, 0, im.width, im.height * (bottom - top) / full, Math.round(x - w / 2), top, Math.max(1, Math.round(w)), bottom - top);
  },
  kart(r, x, y, s, clip, k) {
    const me = r === S.me; let way = 'back', lean = Math.abs(r.st) > .35 ? Math.sign(r.st) : 0; if (r.spin > 0) { way = ['back', 'right', 'front', 'left'][Math.floor((.9 - r.spin) * 8.9) % 4]; lean = 0; }
    this.shade(x, y, 36 * s, clip); const bob = !CALM && r.v > 1 && Math.floor(T * 14 + r.i * 3) % 2 && s > .5 ? 1 : 0, Y = y - r.hop * k + 3 * s - bob, im = kartArt(r.look, r.paint, way, lean);
    if (r.boost > 0 && r.spin <= 0) for (const o of [-10, 10]) { const l = (9 + Math.sin(T * 40 + o) * 3) * s; box(x + (o - 4) * s, Y - 9 * s, 8 * s, l + 4 * s, '#ff8a3c'); box(x + (o - 2) * s, Y - 9 * s, 4 * s, l, '#fff27a'); }
    if (r.safe > 0 && r.spin <= 0 && Math.floor(T * 8) % 2) G.globalAlpha = CALM ? 1 : .65; this.stand(im, x, Y, 80 * s, 78 * s, clip); G.globalAlpha = 1;
    if (r.shield > 0 && (r.shield > 2 || Math.floor(T * 5) % 2)) { const R = 42 * s; this.stand(shieldArt(), x, Y + 5 * s, R * 2.1, R * 2.1, clip); }
    if (r.spin > 0) for (let i = 0; i < 3; i++) { const a = T * 7 + i * TAU / 3; this.stand(icon('star'), x + Math.cos(a) * 26 * s, Y - 62 * s + Math.sin(a) * 7 * s, 15 * s, 15 * s, clip); }
    if (me && r.slip > 0 && Math.floor(T * 20) % 2) box(x - 30 + rand(60), Y - 4, 2, 2, '#fff');
  },
  // Snowflakes and sprinkles, plus lines that rush past when you zoom
  weather() {
    if (S.t.falling && !CALM) { while (S.flakes.length < 34) S.flakes.push([Math.random() * W, Math.random() * H, .4 + Math.random()]); S.flakes.forEach((f, i) => { const out = (f[0] - W / 2) / W; box(f[0], f[1], f[2] > .9 ? 2 : 1, f[2] > .9 ? 2 : 1, S.t.id === 'candy' ? ['#ff8fb8', '#9be8d8', '#ffe28a', '#fff'][i % 4] : '#fff'); if (Kit.state !== 'paused') { f[1] += .5 * f[2] + S.me.v * .08; f[0] += out * S.me.v * .5; } if (f[1] > H || f[0] < 0 || f[0] > W) { f[0] = Math.random() * W; f[1] = Math.random() * H * .5; } }); }
    if (S.zoom > .15 && !CALM) { G.globalAlpha = S.zoom * .55; for (let i = 0; i < 22; i++) { const a = i * 2.4 + Math.floor(T * 16) * .7, d = Math.max(W, H) * (.36 + (i * .37 + T * 2) % .3), x = W / 2 + Math.cos(a) * d, y = S.v.hz + 30 + Math.sin(a) * d; for (let j = 0; j < 7; j++) box(x + Math.cos(a) * j * 4, y + Math.sin(a) * j * 4, 2, 2, '#fffbe6'); } G.globalAlpha = 1; }
  },
  // The numbers, the map and the buttons
  dash() {
    if (Kit.state === 'title' || Kit.state === 'popup' || Kit.state === 'over') return; const me = S.me, up = tall();
    label(NTH[S.place], 10, 20, MEDAL[S.place], 24, 'left'); label(clockText(Math.round((me.fin ?? S.clock) * 100)), 10, 42, '#fff', 8, 'left');
    // the map is the true shape of the track
    const m = S.road.map, mx = W - 72, my = 6, k = .64; G.globalAlpha = .55; box(mx - 2, my - 2, 70, 70, '#1c1236'); G.globalAlpha = 1; for (let i = 0; i < m.length; i += 5) box(mx + m[i][0] * k, my + m[i][1] * k, 3, 3, '#d8d0f4'); box(mx + m[0][0] * k - 1, my + m[0][1] * k - 2, 2, 7, '#ffd84f');
    for (const r of [...S.all].reverse()) { const p = m[Math.floor(wrap(r.d) / SEG) % m.length], b = r === me ? 7 : 5; box(mx + p[0] * k + 1 - b / 2 - 1, my + p[1] * k + 1 - b / 2 - 1, b + 2, b + 2, r === me ? '#fff' : '#1c1236'); box(mx + p[0] * k + 1 - b / 2, my + p[1] * k + 1 - b / 2, b, b, r.paint); }
    if (me.fin == null) {
      const c = this.steer(), new1 = num(D().races, 0, 1e9, 0) < 3, y = up ? H - 38 : H - 32; if (up || new1) for (const s of [-1, 1]) { const x = up ? W / 2 + s * 90 : W / 2 + s * 190, on = c.turn === s; G.globalAlpha = on ? .95 : new1 && Math.floor(T * 2) % 2 && !CALM ? .75 : .45; new Px(G).poly([[x + s * 17, y], [x - s * 7, y - 18], [x - s * 7, y - 7], [x - s * 19, y - 7], [x - s * 19, y + 7], [x - s * 7, y + 7], [x - s * 7, y + 18]], on ? '#ffd84f' : '#ffffff'); G.globalAlpha = 1; }
      const b = this.button(); G.drawImage(art('btn' + !!me.item, 64, 64, p => { p.ball(32, 32, 28, 28, me.item ? '#ffd84f' : '#6f5bc4', .1); p.flat(32, 32, 22, 22, '#37296a'); }, true), b.x - 32, b.y - 32); if (!me.item) G.globalAlpha = 1; else { const im = icon(me.item.k), z = 33 + (CALM ? 0 : Math.round(Math.sin(T * 5) * 1.5)); G.drawImage(im, Math.round(b.x - z / 2), Math.round(b.y - z / 2), z, z); if (me.item.n > 1) label('x' + me.item.n, b.x + 15, b.y + 17, '#fff'); }
    }
    const mid = up ? 118 : 74;
    if (S.count > 0) { const n = Math.ceil(S.count); if (n > 3) label(S.t.name, W / 2, mid, '#fff', up ? 14 : 18); else { G.drawImage(art('lights' + n, 104, 40, p => { p.rect(2, 2, 100, 36, '#2c2440').rect(4, 4, 96, 32, '#4a4070'); for (let i = 0; i < 3; i++) p.ball(20 + i * 32, 20, 12, 12, i <= 3 - n ? '#ffb03a' : '#2c2440', .4); }, true), W / 2 - 52, mid - 48); label(String(n), W / 2, mid + 14, '#ffd84f', 28); } if (S.cup) label('Race ' + (S.cup.i + 1) + ' of 4', W / 2, mid + 44, '#fff'); else if (num(D().races, 0, 1e9, 0) < 3) { box(0, mid + 34, W, 20, '#1c1236cc'); label(up ? 'Hold left or right to steer' : 'Hold left or right to steer. Racing is automatic!', W / 2, mid + 44, '#fff'); } }
    else if (S.count > -.8) label('GO!', W / 2, mid, '#8ff0a0', 34);
    else if (me.fin != null) { label('Finish!', W / 2, mid - 10, '#ffd84f', up ? 26 : 32); label(NTH[S.place] + ' place', W / 2, mid + 22, MEDAL[S.place], 14); }
    else if (S.msg) label(S.msg.s, W / 2, mid - (up ? 14 : 10), S.msg.c, S.msg.s.length < (up ? 16 : 24) ? 14 : 8);
    if (S.count < -.8 && me.fin == null && me.x * Math.sign(me.x) > 1.55 && Math.floor(T * 3) % 2) label(me.x > 0 ? '< Steer left' : 'Steer right >', W / 2, mid + 14, '#ffffff', 8);
  },
});
// If an old save has a broken list of best times, start that list again
try { const k = 'cozy-game-' + game.id, d = JSON.parse(localStorage.getItem(k)); if (d && (!d.best || typeof d.best !== 'object')) { d.best = {}; localStorage.setItem(k, JSON.stringify(d)); } } catch (e) { /* no save yet */ }
Kit.run(game);

/* ───────── Touch: remember where each finger is, so you can steer and press the button at the same time ───────── */
{
  const c = $('world'), at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  c.addEventListener('pointerdown', e => { const [x, y] = at(e); fingers.set(e.pointerId, { x, btn: game.onButton(x, y) }); });
  c.addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (f) f.x = at(e)[0]; });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => fingers.delete(e.pointerId)); addEventListener('blur', () => fingers.clear());
  c.addEventListener('contextmenu', e => e.preventDefault());
}
