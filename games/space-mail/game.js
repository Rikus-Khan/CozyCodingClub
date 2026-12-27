'use strict';
/* Space Mail, part 3: the game.
   Drag to aim, launch, and let the planets bend the rocket's path to the flag. */

/* ───────── Who gets mail, and what it says ───────── */
const MAIL = [
  { n: 'First Flight', to: 'the speedy snail', who: 'snail', c: '#f0905f', msg: 'Your running shoes are here! Please walk slowly in the hallway.', tip: 'Drag to aim at the flag. Then press LAUNCH!' },
  { n: 'Cheese Hill', to: 'the hungry mouse', who: 'mouse', c: '#b8b0d0', msg: 'You won a lifetime of cheese! Please stop eating your house.', tip: 'Drag farther from the rocket to use more fuel.' },
  { n: 'The Big Bend', to: 'the yarn cat', who: 'cat', c: '#f0a860', msg: 'Thank you for finding my ball of yarn. Yes, it is a planet. Yes, you may keep it.', tip: 'Planets pull you in. Let one bend your path!' },
  { n: 'Around We Go', to: 'the cookie bear', who: 'bear', c: '#b07a50', msg: 'Here are your cookies. They were whole when we left. Now they are crumbs.', tip: 'Something is in the way! Curve around it.' },
  { n: 'Snowy Slide', to: 'the chilly penguin', who: 'penguin', c: '#4f5f98', msg: 'Your winter scarf is ready. It is one mile long. Good luck!', tip: 'Less fuel means more bend, and more stars.' },
  { n: 'Hello, Moon', to: 'the singing frog', who: 'frog', c: '#6fcf6a', msg: 'Please stop croaking at the moon. The moon is trying to nap.', tip: 'Moons wait for you. They move when you launch.' },
  { n: 'Moon Hop', to: 'the counting sheep', who: 'sheep', c: '#f0c8b0', msg: 'We counted you 400 times last night. Thank you for the sleep!', tip: 'The ghost moon shows where it will be soon.' },
  { n: 'Twin Moons', to: 'the hugging robot', who: 'robot', c: '#8fa8d8', msg: 'Beep boop. This letter is a hug. Please press H to hug.', tip: 'Two moons, one gap. Time your trip!' },
  { n: 'Moving House', to: 'the moon bunny', who: 'bunny', c: '#f4e4ec', msg: 'You asked for one carrot. We sent ninety. You are welcome.', tip: 'This home moves! Aim where it is going.' },
  { n: 'Mitten Bay', to: 'the busy octopus', who: 'octo', c: '#e87ab0', msg: 'Eight mittens, as you asked. One of them is a sock. Sorry!', tip: '' },
  { n: 'Sleepy Swirl', to: 'the one-eyed blob', who: 'blob', c: '#8fdc6a', msg: 'Black holes are just donuts that forgot to stop.', tip: 'Black holes pull very hard. Stay far away!' },
  { n: 'Splash Zone', to: 'the space whale', who: 'whale', c: '#5f9fe0', msg: 'Your bathtub is ready. We had to use a whole planet.', tip: 'A quick trip past a black hole bends a lot.' },
  { n: 'Double Swirl', to: 'the hiding fox', who: 'fox', c: '#f08a4a', msg: 'You win the hide-and-seek prize! You can come out now. Please?', tip: '' },
  { n: 'Shhh, Sleeping', to: 'the sleepy ghost', who: 'ghost', c: '#e0d8ff', msg: 'Boo! Did it work? Write back if it worked.', tip: '' },
  { n: 'Howling Gap', to: 'the choir wolf', who: 'wolf', c: '#98a4c8', msg: 'The howling choir needs you! Bring your loudest scarf.', tip: '' },
  { n: 'Rocky Road', to: 'the joking mushroom', who: 'shroom', c: '#e85f6a', msg: 'Why did the mushroom go to the party? Because it was a fun guy!', tip: 'Asteroids drift around. Slip past them!' },
  { n: 'Quack Express', to: 'the chatty duck', who: 'duck', c: '#ffdc5a', msg: 'Quack quack. Quack? Quack! P.S. Quack.', tip: '' },
  { n: 'The Closing Gate', to: 'the tiny dragon', who: 'dragon', c: '#6fc8a0', msg: 'Thank you for toasting our marshmallows. And our tent.', tip: 'Watch the ghosts to see when the gate opens.' },
  { n: 'Wish Way', to: 'the wishing star', who: 'star', c: '#ffd84f', msg: 'Someone made a wish on you. They wished you a nice day!', tip: '' },
  { n: 'Slow And Steady', to: 'the racing snail', who: 'snail', c: '#9a8af0', msg: 'You won the race! It started last year. Well done!', tip: '' },
  { n: 'Honey Loop', to: 'the fuzzy bee', who: 'bee', c: '#ffcf3c', msg: 'The flowers say hello. They also say that you tickle.', tip: 'Everything together now. You can do it!' },
  { n: 'Battery Bend', to: 'the shy robot', who: 'robot', c: '#f0a0b8', msg: 'Your battery is 100 percent cute. No updates needed.', tip: '' },
  { n: 'Bamboo Run', to: 'the snacking panda', who: 'panda', c: '#fff6ee', msg: 'Your bamboo is here! We only nibbled it a little.', tip: '' },
  { n: 'Nap Harbor', to: 'the napping cat', who: 'cat', c: '#6a6090', msg: 'You are now Captain of Naps. Work starts at noon. Work ends at noon.', tip: '' },
  { n: 'The Last Letter', to: 'the queen of space', who: 'king', c: '#f0b8d8', msg: 'Surprise! The party is for YOU, mail pilot. Thank you for every letter!', tip: 'One last letter. Everybody is cheering for you!' },
];
const PILOTS = [{ n: 'Cat', animal: 'cat', fur: '#f0a050', scarf: '#4fb0d8' }, { n: 'Wolf', animal: 'wolf', fur: '#98a4c8', scarf: '#ff6f96' }, { n: 'Bunny', animal: 'bunny', fur: '#f4ecf4', scarf: '#6fcf8a' }, { n: 'Fox', animal: 'fox', fur: '#e8803c', scarf: '#ffd84f' }, { n: 'Bear', animal: 'bear', fur: '#a0694a', scarf: '#c78aff' }, { n: 'Deer', animal: 'deer', fur: '#c08a5a', scarf: '#ff8f5a' }];

/* ───────── What the save remembers ───────── */
const D = () => Kit.data;
const num = (v, a, b) => Number.isFinite(v) ? clamp(Math.floor(v), a, b) : a;
const log = i => { const o = (D().mail || {})[i]; return o && typeof o === 'object' ? { s: num(o.s, 0, 3), f: num(o.f, 0, 100), st: !!o.st } : { s: 0, f: 0, st: false }; };
const starSum = () => LEVELS.reduce((a, l, i) => a + log(i).s, 0), sent = () => LEVELS.filter((l, i) => log(i).s).length, stamps = () => LEVELS.filter((l, i) => log(i).st).length;
const nextUp = () => { const i = LEVELS.findIndex((l, i) => !log(i).s); return i < 0 ? LEVELS.length - 1 : i; };
const isOpen = i => log(i).s > 0 || i <= nextUp() + 2;      // you can always skip ahead a little, so nobody gets stuck
const owns = o => !o.cost || (Array.isArray(D().own) && D().own.includes(o.id));
const wearing = (k, list) => { const o = list.find(o => o.id === (D().wear || {})[k]); return o && owns(o) ? o.id : list[0].id; };
const pilot = () => PILOTS[num(D().pilot, 0, PILOTS.length - 1)];
const pay = n => { D().coins = num(D().coins, 0, 1e6) + n; };

/* ───────── This game's own sounds ───────── */
const Noise = {
  go(fn) { if (Sound.ready() && Sound.on.sound) fn(Sound.ctx.currentTime, (f, d, len, v, ty, f2, e) => Sound.tone('sound', f, Sound.ctx.currentTime + d, len, v, ty, f2, e), (d, len, v, f, q) => Sound.hiss('sound', Sound.ctx.currentTime + d, len, v, f, q)); },
  aim(k) { this.go((t, T) => T(500 + k * 5, 0, .03, .025, 'triangle')); },
  launch(p) { this.go((t, T, N) => { N(0, .9, .22, 500); N(0, .35, .16, 1500); T(120 + p, 0, .7, .1, 'triangle', 420 + p * 5); }); const r = wearing('ship', ROCKETS); if (r === 'wolf') Sound.fx('howl'); if (r === 'cat') Sound.fx('meow'); if (r === 'bee') this.go((t, T) => { for (let i = 0; i < 5; i++) T(210 + i % 2 * 30, i * .07, .08, .05, 'sawtooth'); }); },
  bonk() { this.go((t, T, N) => { T(320, 0, .16, .16, 'sine', 110); N(0, .07, .16, 700); [900, 760, 900, 760].forEach((f, i) => T(f, .16 + i * .09, .09, .03, 'triangle')); }); },
  slurp() { this.go((t, T, N) => { T(700, 0, .5, .1, 'sine', 70); N(0, .5, .06, 500); T(90, .62, .22, .16, 'sawtooth', 60); T(130, .66, .16, .06, 'square', 80); }); },
  lost() { this.go((t, T) => { T(900, 0, .8, .06, 'sine', 240, true); }); },
  whoosh() { this.go((t, T, N) => { N(0, .3, .12, 1100); T(500, 0, .22, .05, 'sine', 900); }); },
  stamp() { this.go((t, T, N) => { N(0, .05, .2, 500); [988, 1319, 1760].forEach((f, i) => T(f, .04 + i * .06, .25, .06, 'triangle', undefined, true)); }); },
  star(i) { this.go((t, T) => { T([784, 988, 1319][i], 0, .5, .1, 'triangle', undefined, true); T([1568, 1976, 2637][i], .04, .4, .04, 'sine', undefined, true); }); },
  back() { this.go((t, T) => T(400, 0, .2, .06, 'triangle', 700)); },
};

const game = {
  id: 'space-mail', title: 'Space Mail', about: 'Launch your mail rocket and let the planets bend its path. Everyone in space is waiting for a letter!',
  how: 'Drag to aim, farther for more fuel, then press LAUNCH. On a keyboard, use the arrow keys and Space. Less fuel earns more stars!',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Fly your rocket to the flag to deliver the letter.'],
    ['Controls', 'Drag to aim. Drag farther for more fuel. Then press LAUNCH. Keys: arrows and Space.'],
    ['Planets', 'Planets pull your rocket and bend its path. Curve around things that are in the way.'],
    ['Stars', 'Less fuel earns more stars, up to 3 for each letter.'],
    ['Good to know', 'You can try as often as you like. Fly through the floating stamp, then deliver the letter, to keep the stamp.'],
  ],
  modes: [{ id: 'mail', label: 'Deliver mail', get note() { return sent() ? starSum() + ' of 75 stars' : 'Your first letter is ready'; } }],
  menu: [{ label: 'Rocket shop', go: () => shop() }, { label: 'Stamp album', go: () => album() }],
  colors: { deep: '#120e30', panel: '#2a2058', line: '#6a55b0', accent: '#ffe07a' },
  music: { step: .3, busy: .38, per: 8, chords: [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [41, 57, 60, 64, 67], [43, 59, 62, 65, 69], [40, 55, 59, 62, 67], [41, 57, 60, 65, 69]], scale: [72, 74, 76, 79, 81, 84, 86, 88] },
  icon(p) { sky(p, ['#17113f', '#3a2a78', '#8a4f9c'], 0, 42, 42); for (const [x, y] of [[5, 6], [36, 20], [14, 3], [30, 5], [4, 22]]) p.dot(x, y, '#fff'); p.g.drawImage(planetArt('stripe', 13), -3, 18); for (const [x, y] of [[5, 15], [9, 11], [14, 9]]) p.rect(x, y, 2, 2, '#fff'); p.g.save(); p.g.translate(27, 14); p.g.rotate(-.1); p.g.drawImage(rocketArt('red'), -14, -12); p.g.restore(); p.g.drawImage(icon('mail'), 21, 21); },

  /* ───────── Starting ───────── */
  init() { S = { scr: 'title', sel: nextUp(), clock: 0, acc: 0 }; },
  // Picks the right screen shape, in case the phone was turned
  reshape() { Kit.state = 'title'; Kit.fit(); Kit.state = 'play'; Kit.parts = []; Kit.floats = []; Kit.shake = 0; Kit.menu(); Kit.focus(); },
  openMap(i) { this.reshape(); S = { scr: 'map', sel: i ?? S.sel ?? nextUp(), clock: 0, acc: 0 }; },
  start(i) {
    this.reshape(); const lv = LEVELS[i];
    S = { scr: 'aim', i, lv, w: Math.floor(i / 5), aim: 0, fuel: 60, clock: 0, acc: 0, t: 0, miss: 0, trail: [], old: [], close: new Set(), hold: 0, sel: i, last: 0, drag: false };
    S.dots = this.preview(); if (!D().seen) { D().seen = true; Kit.put(); }
  },
  stats() {
    const c = ['coin', num(D().coins, 0, 1e6) + ''];
    if (S.scr === 'map' || S.i == null) return [['star', starSum() + ' of 75'], ['mail', sent() + ' of 25'], c];
    return [['mail', 'Level ' + (S.i + 1)], ['star', log(S.i).s + ' of 3'], c];
  },

  /* ───────── Turning space spots into screen spots ─────────
     Wide screens fly to the right. Tall screens fly up. */
  at(x, y) { return tall() ? [15 + y, H - x] : [30 + x, 30 + y]; },
  back(sx, sy) { return tall() ? [H - sy, sx - 15] : [sx - 30, sy - 30]; },
  turn: a => tall() ? a - Math.PI / 2 : a,
  ui() { return tall() ? { go: [W - 86, H - 40, 82, 36], gauge: [8, H - 18, 64], map: [3, 3, 46, 32] } : { go: [6, H - 42, 80, 38], gauge: [8, H - 55, 92], map: [3, 3, 46, 32] }; },
  inside: ([a, b, w, h], x, y) => x >= a - 2 && x < a + w + 2 && y >= b - 2 && y < b + h + 2,

  /* ───────── Aiming ───────── */
  seconds() { return Math.min(4, [2, 2, 1.7, 1.6, 1.5][S.i] || [1.5, 1.4, 1.4, 1.3, 1.3][S.w]) + Math.floor(S.miss / 3) * .6; },
  // Flies a pretend rocket for a moment and remembers where it went
  preview() { const o = launch(S.aim, S.fuel), out = [], n = Math.min(300, this.seconds() * 60); while (o.n < n && !o.end) { fly(o, S.lv); if (o.n % 6 === 0) out.push([o.x, o.y]); } S.ahead = o.n * STEP; return out; },
  setAim(a, f) {
    a = clamp(Math.round(a), -180, 180); f = clamp(Math.round(f), LOW, FULL); if (a === S.aim && f === S.fuel) return;
    if (T - S.last > .06) { S.last = T; Noise.aim(f); } S.aim = a; S.fuel = f; S.dots = this.preview();
  },
  point(sx, sy) { const [x, y] = this.back(sx, sy), dx = x - START.x, dy = y - START.y, d = Math.hypot(dx, dy); if (d < 12) return; this.setAim(Math.atan2(dy, dx) / AIM, 20 + (d - 30) / 2); },
  go() {
    if (S.scr !== 'aim') return; S.scr = 'fly'; S.o = launch(S.aim, S.fuel); S.acc = 0; S.t = 0; S.clock = 0; S.trail = [[START.x, START.y]]; S.close.clear(); S.fast = false; S.drag = false; Noise.launch(S.fuel); Kit.shake = 4;
    const [x, y] = this.at(START.x - 8, START.y); Kit.burst(x, y, 22, ['#fff', '#d8d0ff', '#ffc27a'], { v: 55, g: 0, life: .8, s: 3 });
  },
  home() { Noise.back(); this.reset(); },
  reset() { S.scr = 'aim'; S.old = S.trail; S.trail = []; S.o = null; S.t = 0; S.dots = this.preview(); },

  /* ───────── Taps and keys ───────── */
  tap(x, y) {
    if (S.scr === 'map') { const h = this.heads().findIndex(b => this.inside(b.r, x, y)); if (h >= 0) { S.sel = 25 + h; return this.openSel(); } let best = -1, bd = 24; for (let i = 0; i < 25; i++) { const [a, b] = this.node(i), d = Math.hypot(a - x, b - y); if (d < bd) { bd = d; best = i; } } if (best >= 0) { S.sel = best; this.openSel(); } return; }
    if (!S.lv) return; const u = this.ui();
    if (this.inside(u.map, x, y) && S.scr !== 'land') { Sound.fx('click'); return this.openMap(S.i); }
    if (S.scr === 'aim') { if (this.inside(u.go, x, y)) return this.go(); S.drag = true; return this.point(x, y); }
    if (S.scr === 'fly') { if (this.inside(u.go, x, y)) this.home(); else S.fast = true; } else if (S.scr === 'miss' && S.t > .35) this.reset();
  },
  move(x, y) { if (S.scr === 'aim' && Kit.mouse.down && S.drag) this.point(x, y); },
  act(finger) { if (finger) return; if (S.scr === 'map') this.openSel(); else if (S.scr === 'aim') this.go(); else if (S.scr === 'fly' && S.t > .4) this.home(); else if (S.scr === 'miss' && S.t > .35) this.reset(); },
  key(k) {
    if (S.scr === 'map') {
      if (!DIR[k]) return; const [dx, dy] = DIR[k]; let s = S.sel;
      if (s >= 25) s = dy > 0 ? (s === 25 ? 3 : 4) : dx ? (s === 25 ? 26 : 25) : s; else if (dy < 0 && s < 5) s = s < 4 ? 25 : 26; else if (dy) s = clamp(s + dy * 5, 0, 24); else s = clamp(s + dx, 0, 24);
      if (s !== S.sel) { S.sel = s; Sound.fx('click'); } return;
    }
    if ((k === 'Backspace' || k === 'm') && S.scr !== 'land' && S.lv) { Sound.fx('click'); return this.openMap(S.i); }
    if (S.scr === 'aim' && DIR[k]) { S.hold = 0; this.nudge(k, 1); }
  },
  nudge(k, n) { const [dx, dy] = DIR[k], [turn, more] = tall() ? [dx, -dy] : [dy, dx]; this.setAim(S.aim + turn * n, S.fuel + more * n); },
  heads() { const w = tall() ? 62 : 74; return [{ s: 'Shop', r: [W - w * 2 - 8, 3, w, 30], go: shop }, { s: 'Stamps', r: [W - w - 4, 3, w, 30], go: album }]; },
  openSel() {
    if (S.sel >= 25) { Sound.fx('click'); return this.heads()[S.sel - 25].go(); }
    if (!isOpen(S.sel)) { Sound.fx('bad'); const [x, y] = this.node(S.sel); return Kit.float(x, y - 12, 'Not yet!'); } Sound.fx('good'); this.start(S.sel);
  },

  /* ───────── Every moment ───────── */
  step(dt) {
    if (S.scr === 'title') return sent() || D().seen ? this.openMap(nextUp()) : this.start(0);
    if (S.scr === 'map') return; S.t += dt;
    if (S.scr === 'aim') {
      if (S.clock > 0) S.clock = Math.max(0, S.clock - dt * Math.max(4, S.clock * 5));      // moons rewind to where they began
      const k = Kit.dir(); if (k) { S.hold += dt; if (S.hold > .28) { S.creep = (S.creep || 0) + dt * (S.hold > 1 ? 70 : 26); const n = Math.floor(S.creep); if (n) { S.creep -= n; this.nudge(k, n); } } } return;
    }
    if (S.scr === 'fly') {
      const fast = (S.fast && Kit.mouse.down) || Kit.held.ArrowRight || Kit.held.ArrowUp && tall(); S.acc += dt * (fast ? 2.5 : 1);
      // The flight only ever moves in whole steps of 1/60 second, however fast the screen is
      while (S.acc >= STEP && S.scr === 'fly') { S.acc -= STEP; const had = S.o.stamp; fly(S.o, S.lv); S.clock = S.o.n * STEP; if (S.o.n % 3 === 0) S.trail.push([S.o.x, S.o.y]); if (!had && S.o.stamp) this.gotStamp(); this.passing(); if (S.o.end) this.landed(); }
      return;
    }
    if (S.scr === 'miss') { if (S.t > (S.o.end === 'slurp' ? 1.5 : 1.15)) this.reset(); return; }
    if (S.scr === 'land') { if (!S.pop && S.t > .5) { S.pop = true; Sound.fx('perfect', 5); const [x, y] = this.goalAt(); Kit.burst(x, y - 20, 40, ['#ff7fa8', '#ffe66d', '#8fe8ff', '#fff'], { v: 110, up: 50, life: 1.2, s: 2 }); } if (S.t > 1.7) this.done(); }
  },
  gotStamp() { const [x, y] = this.at(...S.lv.stamp); Noise.stamp(); Kit.float(x, y - 14, log(S.i).st ? 'Stamp!' : 'New stamp!', '#ffb0d4'); Kit.burst(x, y, 16, ['#fff8ec', '#ff7fa8', '#8fd8ff'], { v: 60, g: 0 }); },
  passing() {                                    // a little cheer for close calls
    for (const b of S.lv.things) { if (b.k === 'goal') continue; const [x, y] = spot(b, S.clock), d = Math.hypot(x - S.o.x, y - S.o.y); if (d < b.r + 14) S.close.add(b); else if (d > b.r + 24 && S.close.delete(b)) { const [a, c] = this.at(S.o.x, S.o.y); Noise.whoosh(); Kit.float(a, c - 16, pick(['Whoosh!', 'So close!', 'Zoom!']), '#9fe8ff'); } }
  },
  landed() {
    const o = S.o, [x, y] = this.at(clamp(o.x, 14, FL - 14), clamp(o.y, 14, FB - 14)); S.t = 0;
    if (o.end === 'win') { S.scr = 'land'; S.pop = false; Sound.fx('good'); Kit.shake = 3; Kit.burst(x, y, 18, ['#fff', '#ffe66d'], { v: 60, g: 0 }); return; }
    S.scr = 'miss'; S.miss++; const say = { bonk: ['Bonk! Soft landing.', 'Boing!', 'Bonk! Hello there.'], slurp: ['Slurp!'], lost: ['Too far! Come back!', 'Bye bye, planets!'], sleepy: ['So dizzy! Nap time.'] }[o.end];
    ({ bonk: () => Noise.bonk(), slurp: () => Noise.slurp(), lost: () => Noise.lost(), sleepy: () => Sound.fx('lose') })[o.end](); if (o.end === 'bonk') { Kit.shake = 6; Kit.burst(x, y, 14, ['#ffe66d', '#fff'], { v: 70, g: 0 }); }
    S.say = pick(say); if (S.miss % 3 === 0 && S.miss <= 15) S.tip = 'Your dots grew longer to help you.';
  },
  goalAt() { const b = S.lv.things.find(b => b.k === 'goal'); return this.at(...spot(b, S.clock)); },
  // The letter arrives: work out stars, coins and stamps, then save
  done() {
    const i = S.i, old = log(i), s = starsFor(S.lv, S.fuel), st = S.o.stamp, all = sent(); let coins = 2 + Math.max(0, s - old.s) * 10 + (st && !old.st ? 15 : 0);
    D().mail = D().mail && typeof D().mail === 'object' ? D().mail : {}; D().mail[i] = { s: Math.max(s, old.s), f: old.s ? Math.min(old.f || 100, S.fuel) : S.fuel, st: old.st || st }; pay(coins); Kit.put(); S.scr = 'read';
    letter(i, s, coins, st, old, all < 25 && sent() === 25);
  },

  /* ───────── Drawing ───────── */
  button([x, y, w, h], text, color, lit) { box(x, y + 3, w, h, '#0c0820aa'); box(x, y, w, h, lit ? '#ffffff' : mix(color, '#1c1236', .55)); box(x + 2, y + 2, w - 4, h - 4, color); box(x + 2, y + 2, w - 4, 3, mix(color, '#ffffff', .45)); box(x + 2, y + h - 5, w - 4, 3, mix(color, '#1c1236', .3)); label(text, x + w / 2, y + h / 2 + 1, '#fff'); },
  words(text, x, y, wide, color = '#fff') { const lines = [''], n = Math.floor(wide / 8); for (const w of text.split(' ')) { const l = lines.length - 1; if ((lines[l] + ' ' + w).trim().length > n) lines.push(w); else lines[l] = (lines[l] + ' ' + w).trim(); } lines.forEach((s, i) => label(s, x, y + (i - (lines.length - 1) / 2) * 12, color)); },
  twinkle() { if (CALM) return; for (let i = 0; i < 16; i++) { const k = Math.sin(T * (.7 + i % 5 * .2) + i * 2.1); if (k > .55) { const x = i * 97.3 % W, y = i * 61.7 % H; box(x, y, 1, 1, '#fff'); if (k > .85) { box(x - 1, y, 3, 1, '#ffffff99'); box(x, y - 1, 1, 3, '#ffffff99'); } } } },
  draw() { ({ title: 'drawTitle', map: 'drawMap' })[S.scr] ? this[{ title: 'drawTitle', map: 'drawMap' }[S.scr]]() : this.drawLevel(); },
  drawTitle() {
    G.drawImage(spaceArt(0), 0, 0); this.twinkle(); const a = CALM ? 2.4 : T * .7, up = tall(), x = W / 2, y = H / 2, rx = up ? 116 : 205, ry = up ? 190 : 108, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry;
    spr(planetArt('stripe', 26), up ? 40 : 52, up ? 70 : 62); spr(planetArt('ocean', 20), W - 46, H - 52); spr(planetArt('donut', 16), up ? W - 38 : W - 70, up ? 110 : 52); spr(planetArt('leaf', 18), up ? 42 : 60, H - (up ? 80 : 48)); spr(friendArt('blob', '#8fdc6a'), up ? 42 : 60, H - (up ? 80 : 48) - 29); spr(friendArt('duck', '#ffdc5a'), W - 46, H - 82);
    for (let i = 1; i < 12; i++) { const b = a - i * .07; spr(trailArt(wearing('trail', TRAILS), i), x + Math.cos(b) * rx, y + Math.sin(b) * ry, { a: 1 - i / 12 }); } spr(rocketArt(wearing('ship', ROCKETS)), px, py, { rot: Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) });
  },
  // Where each level sits on the map. Every row is one part of space.
  node(i) { const r = Math.floor(i / 5), k = i % 5; return tall() ? [31 + k * 52, 82 + r * 82 + [6, -5, 7, -4, 4][k]] : [150 + k * 74, 63 + r * 46 + [3, -4, 4, -3, 2][k]]; },
  drawMap() {
    const up = tall(), row = up ? 82 : 46, y0 = up ? 38 : 38; G.drawImage(spaceArt(0), 0, 0);
    for (let r = 0; r < 5; r++) { const y = y0 + r * row; G.globalAlpha = .75; G.drawImage(spaceArt(r), 0, 60, W, row, 0, y, W, row); G.globalAlpha = 1; box(0, y, W, 1, '#ffffff22'); if (up) label(WORLDS[r].n, 8, y + 10, WORLDS[r].c, 8, 'left'); else this.words(WORLDS[r].n, 58, y + row / 2, 108, WORLDS[r].c); }
    this.twinkle(); label(up ? 'Mail map' : 'Pick a delivery', 10, 18, '#ffe07a', up ? 8 : 10, 'left'); this.heads().forEach((b, i) => this.button(b.r, b.s, i ? '#d8608f' : '#5f7fe0', S.sel === 25 + i));
    for (let i = 0; i < 25; i++) if (i % 5 < 4) { const [a, b] = this.node(i), [c, d] = this.node(i + 1); for (let k = 1; k < 6; k++) box(lerp(a, c, k / 6), lerp(b, d, k / 6), 2, 2, log(i).s ? '#ffe9a0' : '#ffffff55'); }
    for (let i = 0; i < 25; i++) {
      const [x, y] = this.node(i), g = LEVELS[i].things.find(b => b.k === 'goal'), l = log(i), ok = isOpen(i), on = S.sel === i;
      if (on) { glow(x, y, 30, '#ffe9a0', .6); }
      spr(planetArt(g.look, 13), x, y, { a: ok ? 1 : .28 }); if (!ok) spr(icon('lock'), x, y, { a: .8 }); else label('' + (i + 1), x, y + 1, '#fff');
      for (let s = 0; s < 3; s++) if (ok) this.tiny(x - 10 + s * 10, y + 18, s < l.s); if (l.st) spr(stampSpot(), x + 15, y - 9);
    }
    if (S.sel < 25) { const [x, y] = this.node(S.sel), b = CALM ? 0 : Math.sin(T * 4) * 2; if (up) spr(rocketArt(wearing('ship', ROCKETS)), x - 1, y - 23 + b, { rot: 1.57 }); else spr(rocketArt(wearing('ship', ROCKETS)), x - 29 + b, y); }
  },
  tiny(x, y, on) { const c = on ? '#ffd84f' : '#4a4078', e = '#140e30'; box(x - 3, y - 3, 7, 7, e); box(x, y - 3, 1, 7, c); box(x - 3, y - 1, 7, 2, c); box(x - 1, y - 2, 3, 4, c); box(x - 2, y + 2, 2, 1, c); box(x + 1, y + 2, 2, 1, c); if (on) box(x - 1, y - 1, 1, 1, '#fffbe0'); },
  // A slowly shrinking ring of dots shows which way the pull goes
  pull(b, x, y) {
    const c = b.k === 'hole' ? '#e080ff' : b.k === 'goal' ? '#8affb0' : b.k === 'moon' ? '#c8d8ff' : '#9fb8ff'; if (!b.reach) return; spr(pullArt(b.reach, c), x, y);
    for (let j = 0; j < 2; j++) { const k = CALM ? j * .4 + .2 : (T * (b.k === 'hole' ? .5 : .28) + j / 2) % 1, R = lerp(b.reach, b.r + 6, k), n = Math.round(b.reach / 4); G.globalAlpha = Math.sin(k * Math.PI) * .55; for (let i = 0; i < n; i++) { const a = i / n * TAU + (b.k === 'hole' ? k * 2 : 0); box(x + Math.cos(a) * R, y + Math.sin(a) * R, 1, 1, c); } } G.globalAlpha = 1;
  },
  thing(b, x, y, a = 1) {
    if (b.k === 'planet' || b.k === 'goal') spr(planetArt(b.look, b.r), x, y, { a }); else if (b.k === 'moon') spr(moonArt(), x, y, { a }); else if (b.k === 'rock') spr(rockArt(), x, y + (CALM ? 0 : Math.sin(T * 2 + b.x) * 1), { a });
    else { spr(holeArt(CALM ? 0 : Math.floor(T * 14) % 8), x, y, { a }); if (!CALM) for (let i = 0; i < 2; i++) { const k = (T * .4 + i / 2) % 1; G.globalAlpha = 1 - k; label('z', x + 12 + k * 10, y - 12 - k * 16, '#d8c0ff'); } G.globalAlpha = 1; }
  },
  drawLevel() {
    const lv = S.lv, aiming = S.scr === 'aim', o = S.o, u = this.ui(), up = tall(); if (!lv) return; G.drawImage(spaceArt(S.w), 0, 0); this.twinkle();
    // tracks that moving things follow
    for (const b of lv.things) if (b.secs) { for (let k = 0; k < (b.ring ? 40 : 24); k++) { const [x, y] = this.at(...(b.ring ? spot(b, k / 40 * b.secs) : [lerp(b.x, b.x2, k / 23), lerp(b.y, b.y2, k / 23)])); box(x, y, 1, 1, '#ffffff66'); } if (b.ring && aiming) { const t = b.secs * .11, [x, y] = this.at(...spot(b, t)), [x2, y2] = this.at(...spot(b, t + .05)), a = Math.atan2(y2 - y, x2 - x); G.save(); G.translate(Math.round(x), Math.round(y)); G.rotate(a); for (let i = 0; i < 4; i++) box(-i, -i, 1, i * 2 + 1, '#ffe9a0'); G.restore(); } }
    const where = lv.things.map(b => this.at(...spot(b, S.clock))); lv.things.forEach((b, i) => this.pull(b, ...where[i]));
    const [sx, sy] = this.at(START.x, START.y); G.drawImage(postArt(), Math.round(sx - 37), Math.round(sy + (up ? -8 : 3)));
    lv.things.forEach((b, i) => {
      const [x, y] = where[i]; this.thing(b, x, y); if (b.k !== 'goal') return; const happy = S.scr === 'land', hop = CALM ? 0 : happy ? Math.abs(Math.sin(T * 9)) * 7 : Math.max(0, Math.sin(T * 2.4)) * 1.5, m = MAIL[S.i];
      spr(flagArt(CALM ? 0 : Math.floor(T * 4) % 2), x + 14, y - b.r - 7); spr(friendArt(m.who, m.c), x - 4, y - b.r - 9 - hop); if (aiming && S.i < 5) label('v', x + 4, y - b.r - 28 + (CALM ? 0 : Math.sin(T * 5) * 2), '#ffe07a');
    });
    if (lv.stamp && !(o && o.stamp)) { const [x, y] = this.at(...lv.stamp); glow(x, y, 16, '#ffb0d4', .35); spr(stampSpot(), x, y + (CALM ? 0 : Math.sin(T * 3) * 1.5), { a: log(S.i).st ? .55 : 1 }); }
    const look = pilot(); spr(mini(look, up ? 'front' : aiming ? 'right' : 'front', 0), sx + (up ? -48 : 6), sy + (up ? 7 : 22) - (S.scr === 'land' && !CALM ? Math.abs(Math.sin(T * 8)) * 5 : 0));
    // the last try stays as a faint line, so you can learn from it
    if (aiming) S.old.forEach(([x, y], i) => { if (i % 2) { const [a, b] = this.at(x, y); box(a, b, 1, 1, '#ffb0d488'); } });
    const ship = rocketArt(wearing('ship', ROCKETS)), tr = wearing('trail', TRAILS); S.trail.forEach(([x, y], i) => { if (tr !== 'rainbow' && i % 3) return; const n = S.trail.length - i, [a, b] = this.at(x, y); spr(trailArt(tr, tr === 'rainbow' ? Math.floor(i / 2) % 6 : i % 6), a, b, { a: clamp(1.1 - n / 90, .22, 1) }); });
    if (aiming) {
      S.dots.forEach(([x, y], i) => { const [a, b] = this.at(x, y), big = CALM ? i % 2 : (i + Math.floor(T * 8)) % 4 === 0; G.globalAlpha = 1 - i / S.dots.length * .55; box(a - 1, b - 1, big ? 3 : 2, big ? 3 : 2, '#fff'); }); G.globalAlpha = 1;
      for (const b of lv.things) if (b.secs) { const [x, y] = this.at(...spot(b, S.ahead)); this.thing(b, x, y, .3); }                  // ghosts show the near future
      const d = 30 + (S.fuel - 20) * 2, a = S.aim * AIM, [hx, hy] = this.at(START.x + Math.cos(a) * d, START.y + Math.sin(a) * d), c = ['', '#ff9f7a', '#ffe07a', '#8affb0'][starsFor(lv, S.fuel)];
      for (const [i, j] of [[-7, 0], [5, 0], [0, -7], [0, 5]]) { box(hx + i - (j ? 1 : 0), hy + j - (i ? 1 : 0), i ? 4 : 3, j ? 4 : 3, '#140e30'); box(hx + i, hy + j, i ? 3 : 1, j ? 3 : 1, c); }
      spr(ship, sx, sy, { rot: this.turn(a) });
    } else if (o) {
      const [x, y] = this.at(o.x, o.y), a = this.turn(Math.atan2(o.vy, o.vx));
      if (S.scr === 'fly') { glow(x - Math.cos(a) * 12, y - Math.sin(a) * 12, 9, '#ffb04a', .8); spr(ship, x, y, { rot: a }); const ex = clamp(x, 12, W - 12), ey = clamp(y, 12, H - 12); if (ex !== x || ey !== y) { G.save(); G.translate(Math.round(ex), Math.round(ey)); G.rotate(Math.atan2(y - ey, x - ex)); for (let i = 0; i < 6; i++) box(6 - i, -i, 1, i * 2 + 1, '#ffe07a'); G.restore(); } }
      else if (S.scr === 'land') { if (S.t < .25) spr(ship, x, y, { rot: a, s: 1 - S.t * 2 }); else { const [gx, gy] = this.goalAt(), k = Math.min(1, (S.t - .25) * 3); spr(icon('mail'), lerp(x, gx, k), lerp(y, gy - 52, k)); } }
      else if (o.end === 'slurp') { const [hx, hy] = this.at(...spot(o.hit, S.clock)); if (S.t < .6) { const k = S.t / .6; spr(ship, lerp(x, hx, k), lerp(y, hy, k), { rot: a + (CALM ? 0 : k * 9), s: 1 - k * .9 }); } else { const k = Math.min(1, (S.t - .6) / .75); spr(ship, lerp(hx, sx, k), lerp(hy, sy, k) - Math.sin(k * Math.PI) * 50, { rot: CALM ? this.turn(0) : k * 12, s: .3 + k * .7 }); if (k < .9) label('Burp!', hx, hy - 26, '#d8c0ff'); } }
      else if (S.scr === 'miss' && o.end !== 'lost') { const k = S.t, d = Math.atan2(o.vy, o.vx), b = o.end === 'bonk' ? Math.min(20, k * 40) : 0, [bx, by] = this.at(o.x - Math.cos(d) * b, o.y - Math.sin(d) * b); spr(ship, bx, by, { rot: a + (CALM ? 0 : Math.sin(k * 10) * .5) }); for (let i = 0; i < 3; i++) { const q = T * (CALM ? 0 : 5) + i * 2.1; this.tiny(bx + Math.cos(q) * 14, by - 12 + Math.sin(q) * 4, true); } }
    }
    this.hud(u, up, aiming);
  },
  hud(u, up, aiming) {
    this.button(u.map, 'Map', '#5f7fe0'); const [gx, gy, gw] = u.gauge, lv = S.lv, n = starsFor(lv, S.fuel), at = f => gx + (f - 10) / 90 * gw;
    label('Fuel ' + S.fuel, gx, gy - (up ? 22 : 9), '#fff', 8, 'left'); for (let s = 0; s < 3; s++) this.tiny(gx + (up ? 7 : 67) + s * 11, gy - (up ? 10 : 9), s < n);
    box(gx - 1, gy - 1, gw + 2, 9, '#140e30'); box(gx, gy, gw, 7, '#3a2f66'); box(gx, gy, at(S.fuel) - gx, 7, ['', '#ff8f7a', '#ffd84f', '#6fe89a'][n]); box(gx, gy, at(S.fuel) - gx, 2, '#ffffff66'); for (const f of lv.par) box(at(f), gy - 2, 1, 11, '#fff');
    if (S.scr === 'aim') this.button(u.go, 'LAUNCH', CALM || S.t % 1.6 < 1.3 ? '#e8506a' : '#ff7a8a'); else if (S.scr === 'fly') this.button(u.go, 'BACK', '#7a6ab8');
    const m = MAIL[S.i], mid = up ? 160 : 270, wide = up ? 212 : 400, y = 19; let s = '', c = '#fff';
    if (S.scr === 'miss') { s = S.o.end === 'slurp' ? 'Slurp! It spat you back out.' : S.say; c = '#ffb0c8'; } else if (S.scr === 'land') { s = 'Delivered!'; c = '#8affb0'; } else if (aiming) { const tip = S.tip || m.tip; if (S.t < 2.2 && !S.miss && S.i || !tip) { s = m.n + ', for ' + m.to; c = '#ffe07a'; } else s = tip; } else if (S.t > 2.5 && S.i < 2) s = 'Hold the screen to fly faster.';
    if (s) { box(mid - wide / 2 - 2, 3, wide + 4, 32, '#140e3088'); this.words(s, mid, y, wide, c); }
  },
};

/* ───────── The letter page after a delivery ───────── */
const starRow = (n, w = 48) => el('div', { className: 'stars', ariaLabel: n + ' of 3 stars' }, ...[0, 1, 2].map(i => { const p = pic(icon('star'), w); if (i >= n) p.classList.add('off'); return p; }));
function letter(i, s, coins, st, old, finale) {
  Kit.state = 'popup'; Kit.from = 'play'; const m = MAIL[i], lv = LEVELS[i], bits = ['Fuel ' + S.fuel, '+' + coins + ' coins']; if (st && !old.st) bits.push('New stamp!');
  const note = s === 3 ? (st || old.st ? 'Perfect flying, mail pilot!' : 'Three stars! Can you catch the stamp too?') : 'Use ' + lv.par[s === 2 ? 0 : 1] + ' fuel or less for ' + (s === 2 ? 3 : 2) + ' stars.', last = i === LEVELS.length - 1;
  const to = last ? () => game.openMap(i) : () => game.start(i + 1), next = el('button', { className: 'main', disabled: true, onclick: () => { Sound.fx('click'); to(); } }, last ? 'Back to the map' : 'Next letter');
  const row = starRow(s, 54); Kit.menu(el('h1', {}, finale ? 'All mail delivered!' : ['', 'Delivered!', 'Great flying!', 'Amazing!'][s]), row, el('div', { className: 'letter' }, pic(friendArt(m.who, m.c, 4), 88), el('p', {}, el('b', {}, 'To ' + m.to + ':'), el('br'), m.msg)),
    el('p', {}, bits.join('. ').replace('!.', '!')), el('p', {}, finale ? 'Every planet got its letter. You have ' + starSum() + ' of 75 stars and ' + stamps() + ' of 25 stamps!' : note),
    el('div', { className: 'row' }, next, el('button', { onclick: () => { Sound.fx('click'); game.start(i); } }, 'Fly it again'), last ? el('button', { onclick: () => { Sound.fx('click'); album(); } }, 'Stamp album') : el('button', { onclick: () => { Sound.fx('click'); game.openMap(i); } }, 'Mail map')));
  for (let k = 0; k < s; k++) setTimeout(() => Noise.star(k), 150 + k * 220); if (finale) setTimeout(() => Sound.fx('win'), 900);
  setTimeout(() => { next.disabled = false; if (Kit.state === 'popup' && next.isConnected) next.focus({ preventScroll: true }); }, 450);
}
// Opens a page and always goes back to the right place
function page(title, nodes) { if (S.scr === 'read') { S.scr = 'map'; S.sel = S.i; S.i = null; } Kit.popup(title, nodes); }

/* ───────── Rocket shop ───────── */
function shop() {
  const d = D(), row = (list, k, art) => el('div', { className: 'list' }, ...list.map(o => {
    const mine = owns(o), on = wearing(k, list) === o.id, c = num(d.coins, 0, 1e6);
    return el('div', { className: 'item' }, pic(art(o.id), k === 'ship' ? 60 : 42), el('div', {}, el('b', {}, o.n), o.t), el('button', { disabled: on || !mine && c < o.cost, onclick: () => {
      if (!mine) { d.coins = c - o.cost; d.own = [...(Array.isArray(d.own) ? d.own : []), o.id]; Sound.fx('buy'); } else Sound.fx('click'); d.wear = { ...d.wear, [k]: o.id }; Kit.put(); const m = $('menu'), y = m.scrollTop; shop(); m.scrollTop = y; } }, on ? 'Using it' : mine ? 'Use it' : o.cost + ' coins'));
  }));
  page('Rocket shop', [el('p', {}, 'You have ' + num(d.coins, 0, 1e6) + ' coins. Win stars and stamps to get more!'), el('p', {}, 'Rockets'), row(ROCKETS, 'ship', rocketArt), el('p', {}, 'Trails'), row(TRAILS, 'trail', id => trailArt(id, 0)), el('p', {}, 'Your mail pilot (free!)'),
    el('div', { className: 'row' }, ...PILOTS.map((q, i) => el('button', { disabled: pilot() === q, ariaLabel: q.n + ' pilot', onclick: () => { d.pilot = i; Kit.put(); Sound.fx(q.animal === 'cat' ? 'meow' : q.animal === 'wolf' ? 'howl' : 'yip'); const m = $('menu'), y = m.scrollTop; shop(); m.scrollTop = y; } }, pic(mini(q), 56), pilot() === q ? 'Flying' : q.n)))]);
}
/* ───────── Stamp album ───────── */
function album() {
  page('Stamp album', [el('p', {}, 'You have ' + stamps() + ' of 25 stamps. Fly through the floating stamp, then deliver the letter to keep it.'), el('div', { className: 'album' }, ...MAIL.map((m, i) => { const got = log(i).st; return el('div', {}, got ? pic(stampArt(i), 66) : el('span', { className: 'blank' }, '?'), got ? m.n : 'Level ' + (i + 1)); }))]);
}
// If an old save is broken, tidy it so the game can still start
try { const k = 'cozy-game-' + game.id, d = JSON.parse(localStorage.getItem(k)); if (d && (typeof d.best !== 'object' || !d.best)) { d.best = {}; localStorage.setItem(k, JSON.stringify(d)); } } catch (e) { /* start fresh */ }
Kit.run(game);
