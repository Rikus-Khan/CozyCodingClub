'use strict';
/* Super Kitty, part 3: flying, rescuing, the raccoon gang and the boss fights. */

/* ───────── What gets saved ───────── */
const D = () => Kit.data, num = (v, d = 0) => Number.isFinite(v) ? v : d;
const lvl = () => clamp(Math.floor(num(D().level)), 0, 5), beaten = () => clamp(Math.floor(num(D().beaten)), 0, 6), up = k => clamp(num((D().ups || {})[k]), 0, 3);
const coins = n => { D().coins = num(D().coins) + n; };
const DEFAULT = { kitty: 'orange', c1: '#e8455a', c2: '#ffd24a', c3: '#ffd24a', pattern: 'stars', shape: 'classic', trail: 'none', own: '' };
// The hero's look. Anything missing or strange in an old save is replaced with the normal look.
function look() {
  const l = { ...DEFAULT, ...(D().look && typeof D().look === 'object' ? D().look : {}) }; for (const k of ['c1', 'c2', 'c3']) if (!/^#[0-9a-f]{6}$/i.test(l[k])) l[k] = DEFAULT[k];
  l.own = (typeof l.own === 'string' ? l.own : '').replace(/[^01]/g, '0').padEnd(96, '0').slice(0, 96); l.kitty = find(KITTIES, l.kitty).id; l.pattern = find(PATTERNS, l.pattern).id; l.shape = find(SHAPES, l.shape).id; l.trail = find(TRAILS, l.trail).id; return l;
}

/* ───────── Powers. A new one is found in each of the first five neighborhoods ───────── */
const POWERS = [
  { id: 'speed', name: 'Super Speed', about: 'Zoom right through the gang!', time: 2.6, wait: 12 },
  { id: 'shield', name: 'Bubble Shield', about: 'Nothing can bonk you.', time: 5, wait: 17 },
  { id: 'meow', name: 'Mega Meow', about: 'One huge MEOW clears the sky.', time: .7, wait: 18 },
  { id: 'storm', name: 'Star Storm', about: 'Stars fly in every direction.', time: 3.2, wait: 17 },
  { id: 'buddies', name: 'Bird Buddies', about: 'Two birds throw stars with you.', time: 9, wait: 22 },
];
const powers = () => clamp(Math.floor(num(D().powers)), 0, 5);

/* ───────── What happens in each neighborhood, in order ─────────
   C coins, P pet, K caged pet, G gliders, V group, B balloons, J rocket packs, D box planes,
   F jumping fish, R fireworks, W wind, S spotlight, Z grumpy cloud, H heart, O new power */
const TRIPS = [
  'C P G1 C P G2 B1 P C K G2 P O C G3 B2 P K C H G3 P B2 V C P K',
  'C P G3 F1 P J1 C B2 K F2 P O V J1 P C F2 K B3 H J1 P F3 C K V',
  'C P D1 G3 P R1 C K D1 P B3 R2 O J1 P V D2 C K R2 H P J2 B3 D2 P K',
  'C P W G3 P J1 K C D2 P W B3 O P V J2 K D2 H C W B3 P D3 J2 K P',
  'C P S1 V K J2 P S2 D2 C O B4 P S2 J2 K G4 H D3 P S2 J2 C K V D2 P',
  'C P Z1 V D2 K J2 P Z2 B4 C R2 P S2 D3 K H J2 Z2 P G5 W V K D3 P H J3 Z2 P',
].map(t => t.split(' '));
const TIPS = { move: 'Hold where you want to fly, or use the arrow keys.', G: 'Raccoons! Your stars fly by themselves. Line up and bonk!', P: 'A lost pet! Touch the bubble to save it.', K: 'That raccoon has a pet in a cage. Bonk it 3 times!', J: 'Rocket raccoons throw apple cores. Dodge!', D: 'See a "!"? A box plane is about to zoom at you.', F: 'Splash! A fish is about to jump.', R: 'Fly away from fireworks before they pop.', W: 'Hold on! It is getting windy.', S: 'Spotlight! Move out of the dotted lines.', Z: 'Grumpy cloud! Do not stay under it.', B: 'Balloon raccoons float up from below.' };
const FLOOR = () => H - GH - 18, CEIL = () => tall() ? 48 : 40, slow = () => tall() ? .74 : 1;
const fl = (x, y, s, c) => Kit.float(clamp(x, s.length * 4 + 6, W - s.length * 4 - 6), Math.max(30, y), s, c);

/* ───────── Sounds made just for this game ───────── */
const SFX = {
  throw: T => T(900, 0, .07, .018, 'triangle', 1500), bonk: (T, N) => { T(330, 0, .12, .1, 'square', 130); N(0, .06, .14, 900); T(1200, .05, .16, .04, 'sine', 700); },
  tink: T => T(1500, 0, .05, .03, 'triangle', 1100), pet: T => [784, 988, 1319].forEach((f, i) => T(f, i * .06, .2, .07, 'triangle', f * 1.05, true)), ouch: (T, N) => { T(700, 0, .25, .09, 'triangle', 260); N(0, .1, .1, 500); },
  warn: T => { T(620, 0, .1, .05, 'square'); T(620, .15, .1, .05, 'square'); }, speed: (T, N) => { T(220, 0, .7, .1, 'sawtooth', 1300); N(0, .8, .12, 1500); }, shield: T => [440, 660, 880].forEach((f, i) => T(f, i * .05, .6, .06, 'sine', f * 1.2, true)),
  mega: (T, N) => { T(430, 0, .25, .14, 'sawtooth', 860); T(860, .2, .7, .13, 'sawtooth', 380, true); N(.1, .5, .08, 1000); }, storm: T => { for (let i = 0; i < 9; i++) T(700 + i * 130, i * .06, .2, .05, 'triangle', undefined, true); }, buddies: T => { for (let i = 0; i < 6; i++) T(2100 + i % 2 * 500, i * .08, .07, .05, 'sine', 3000); },
  splash: (T, N) => { N(0, .25, .12, 1300); T(400, 0, .15, .05, 'sine', 800); }, pop: (T, N) => { N(0, .12, .16, 1800); T(500, 0, .1, .07, 'triangle', 120); }, zap: (T, N) => { N(0, .3, .16, 2600); T(160, 0, .3, .08, 'sawtooth', 60); }, rumble: (T, N) => { N(0, .5, .16, 160); T(80, 0, .5, .08, 'triangle', 60); },
  beam: T => { T(300, 0, .5, .06, 'sawtooth', 340); T(604, 0, .5, .03, 'square', 600); }, woosh: (T, N) => N(0, .5, .13, 700), ring: T => { T(1568, 0, .5, .07, 'sine', undefined, true); T(2093, .12, .6, .06, 'sine', undefined, true); }, run: (T, N) => { for (let i = 0; i < 5; i++) N(i * .07, .03, .05, 500); }, boss: T => [196, 185, 196, 147].forEach((f, i) => T(f, i * .16, .3, .1, 'square')), yawn: T => T(520, 0, .8, .05, 'triangle', 240),
};
function sfx(k) { if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime; SFX[k]((f, d, len, v, ty, f2, e) => Sound.tone('sound', f, t + d, len, v, ty, f2, e), (d, len, v, f) => Sound.hiss('sound', t + d, len, v, f)); }

let fly = null;                                  // the finger or mouse that is steering
const game = {
  id: 'super-kitty', title: 'Super Kitty', about: 'Fly over the city, rescue lost pets and send the raccoon gang running!',
  how: 'Hold where you want to fly, or use the arrow keys. Stars fly by themselves. Tap a power, or press Space, to use it.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Rescue lost pets and beat the raccoon boss in each part of the city.'],
    ['Controls', 'Hold where you want to fly, or use the arrow keys. Your stars fly by themselves.'],
    ['Pets', 'Touch a bubble to save the pet inside. Bonk raccoons that carry a cage to free that pet.'],
    ['Hearts', 'Getting bonked costs a heart. If you run out, you keep your coins and can try again.'],
    ['Powers', 'You find new powers as you play. Tap one or press Space to use it. Night Patrol goes on forever.'],
  ],
  bestText: b => b + ' points', repeat: false,
  modes: [{ id: 'story', label: 'Save the city', get note() { return (D().atBoss === lvl() ? 'Boss rematch at ' : '') + PLACES[lvl()].name; } }, { id: 'patrol', label: 'Night Patrol', note: 'Fly forever' }],
  menu: [{ label: 'Design my cape', go: () => capePage() }, { label: 'Map', go: () => mapPage() }, { label: 'Upgrades', go: () => shopPage() }, { label: 'Pet album', go: () => albumPage() }],
  colors: { deep: '#1a1540', panel: '#2b2260', line: '#6a55b8', accent: '#ffd84f' }, music: PLACES[0].music,
  icon(p) { sky(p, ['#2a2068', '#7a4698', '#f08a80'], 0, 42, 42); p.ball(31, 11, 8, 8, '#ffedb8', .6); for (const [x, y] of [[5, 6], [14, 3], [20, 9], [4, 17]]) p.dot(x, y, '#fff'); p.poly([[25, 14], [2, 13], [6, 22], [0, 30], [24, 31]], '#e8455a'); p.poly([[25, 14], [2, 13], [4, 17], [25, 19]], '#ff7a8a'); stamp(p, 'star', 10, 21, '#ffe66d'); p.g.drawImage(heroHead('orange', '', '#e8455a', '#4664e0'), 26, 0, 34, 40, 11, 6, 34, 40); },

  /* ───────── Starting ───────── */
  init(mode) {
    const patrol = mode === 'patrol', lv = patrol ? 0 : lvl(), max = 3 + up('heart') + (!patrol && num(D().tries) >= 2 ? 1 : 0);
    S = { lv, patrol, x: W * .22, y: H * .45, vx: 0, vy: 0, hp: max, max, safe: 0, dist: 0, dark: 0, i: 0, next: 1.2, foes: [], shots: [], stars: [], items: [], runs: [], pals: [], cols: [], cool: [0, 0, 0, 0, 0], on: {}, boss: null, ph: 'fly', t: 0, fire: 0, idle: 0, mood: '', moodT: 0, saved: 0, seen: 0, got: 0, bonks: 0, hits: 0, chain: 0, chainT: 0, tip: null, big: null, wind: 0, windY: 0, meow: 0, moved: 0, look: look(), own: powers(), quiet: 0, round: 0 };
    Sound.song = PLACES[lv].music; fly = null;
    if (!patrol && D().atBoss === lv) { S.i = TRIPS[lv].length; S.next = 1.5; }
    S.big = { a: patrol ? 'Night Patrol' : PLACES[lv].name, b: patrol ? 'How long can you fly?' : S.i ? 'Boss rematch!' : PLACES[lv].about, t: 2.6 };
  },
  stats() { return [['coin', num(D().coins)], ['pawprint', S.saved + ' saved'], ['star', Kit.score]]; },
  tip(k) { if (!TIPS[k]) return; const seen = D().tips = Array.isArray(D().tips) ? D().tips : []; if (seen.includes(k)) return; seen.push(k); S.tip = { s: TIPS[k], t: 5 }; },

  /* ───────── Powers ───────── */
  buttons() { return POWERS.slice(0, S.own).map((o, i) => ({ i, x: 5 + i * 41, y: H - 38, w: 36, h: 36 })); },
  power(i) {
    if (i >= S.own || S.ph === 'nap' || S.ph === 'won') return; const P = POWERS[i]; if (S.cool[i] > 0) { Sound.fx('click'); return fl(24 + i * 41, H - 46, 'Not yet!', '#cfc6ff'); }
    S.cool[i] = P.wait * (1 - up('snack') * .15); S.on[P.id] = P.time; S.used = true; S.idle = 0; fl(S.x + 20, S.y - 30, P.name + '!'); sfx({ meow: 'mega' }[P.id] || P.id);
    if (P.id === 'meow') { S.meow = 1; Kit.shake = 5; S.shots = []; S.cols = []; for (const f of [...S.foes]) this.bonk(f); if (S.boss) this.hitBoss(10); S.mood = 'happy'; S.moodT = 1; }
  },
  key(k) { if (k >= '1' && k <= '5') this.power(+k - 1); },
  act(finger) { if (finger) return; const i = S.cool.findIndex((c, i) => i < S.own && c <= 0); if (i >= 0) this.power(i); },

  /* ───────── Sending in the next thing ───────── */
  send(code) {
    const k = code[0], n = +code[1] || 1, top = CEIL(), bot = FLOOR(), hgt = bot - top, any = () => top + 12 + Math.random() * (hgt - 24), q = slow(), add = (k, x, y, o) => S.foes.push({ k, x, y, y0: y, t: 0, hp: 1, vx: 0, vy: 0, hurt: 0, ph: Math.random() * TAU, ...o }), hard = 1 + S.lv * .07 + S.round * .06;
    this.tip(k);
    if (k === 'C') { const y = any(), a = (Math.random() < .5 ? -1 : 1) * 34; for (let i = 0; i < 6; i++) S.items.push({ k: 'coin', x: W + 20 + i * 20, y: clamp(y + Math.sin(i / 5 * Math.PI) * a, top, bot), t: 0 }); }
    if (k === 'P') this.newPet(W + 24, any());
    if (k === 'G') { const y = any(); for (let i = 0; i < n; i++) add('glide', W + 34 + i * 62, clamp(y + (i % 2 ? 36 : 0) - 18, top + 24, bot - 24), { sp: 64 * q * hard, amp: 16 }); }
    if (k === 'V') { const y = top + 56 + Math.random() * (hgt - 112); for (let i = 0; i < 5; i++) add('glide', W + 34 + Math.abs(i - 2) * 38, y + (i - 2) * 27, { sp: 72 * q * hard, amp: 5 }); }
    if (k === 'B') for (let i = 0; i < n; i++) add('balloon', W * (.62 + Math.random() * .3) + i * 34, H + 20 + i * 52, { sp: 24 * q, up: 40 * hard });
    if (k === 'J') for (let i = 0; i < n; i++) add('jet', W + 40 + i * 30, top + hgt * (i + .5 + Math.random() * .3) / n, { hp: 2, wait: 1.3 + i * .6, shots: 2 });
    if (k === 'D') for (let i = 0; i < n; i++) add('dive', W + 40, any(), { hp: 1, wait: 1 + i * .75, hold: i * .6 });
    if (k === 'K') { S.seen++; add('sack', W + 40, top + 30 + Math.random() * (hgt - 90), { hp: 3, pet: this.pickPet() }); }
    if (k === 'F') for (let i = 0; i < n; i++) add('fish', W * (.3 + (i + Math.random()) / n * .6), H - 30, { wait: 1 + i * .45 });
    if (k === 'R') for (let i = 0; i < n; i++) add('rocket', W * (.45 + (i + Math.random()) / n * .45), H - 20, { wait: i * .7, goal: top + 20 + Math.random() * hgt * .5 });
    if (k === 'S' || k === 'Z') for (let i = 0; i < n; i++) S.cols.push({ k, x: i ? 40 + Math.random() * (W - 100) : clamp(S.x + 26, 40, W - 40), t: -1.5 - i * .9, w: tall() ? 17 : 21 });
    if (k === 'W') { S.wind = 3.4; S.windY = Math.random() < .5 ? -1 : 1; sfx('woosh'); for (let i = 0; i < 4; i++) S.shots.push({ k: 'flake', x: W + 20 + i * 60, y: any(), vx: -96 * q, vy: S.windY * 10, r: 6, t: 0, spin: 2 }); }
    if (k === 'H' && S.hp < S.max) S.items.push({ k: 'heart', x: W + 20, y: any(), t: 0 });
    if (k === 'O' && !S.patrol && S.own <= S.lv) S.items.push({ k: 'power', x: W + 20, y: H * .45, t: 0 });
  },
  pickPet() { return pick(PETS.filter(p => S.patrol ? p.lv <= Math.max(0, beaten()) : p.lv === S.lv || Math.random() < .12 && p.lv < S.lv)).id; },
  newPet(x, y, o) { S.seen++; S.items.push({ k: 'pet', pet: this.pickPet(), x, y, t: Math.random() * 6, ...o }); },
  // Night Patrol makes up its own list as it goes
  makeUp() {
    const n = S.i, pool = 'CCPPGGVBBJDK' + (n > 14 ? 'DJF' : '') + (n > 26 ? 'RSJ' : '') + (n > 40 ? 'ZWD' : ''), k = n < 2 ? 'CP'[n] : pick([...pool]); if (n % 14 === 13) return 'H';
    return k + ('GBJDFRSZ'.includes(k) ? clamp(1 + rand(1 + Math.min(3, Math.floor(n / 14) + 1)), 1, k === 'S' || k === 'Z' ? 2 : 4) : '');
  },

  /* ───────── Bonks, rescues and ouches ───────── */
  bonk(f) {
    if (f.gone) return; f.gone = true; const gang = !['fish', 'rocket', 'drone'].includes(f.k); S.bonks++; S.chain = S.chainT > 0 ? S.chain + 1 : 1; S.chainT = 2.4; const pts = 10 * Math.min(5, S.chain); Kit.score += pts; sfx('bonk'); fl(f.x, f.y - 24, S.chain > 1 ? 'x' + Math.min(5, S.chain) + ' +' + pts : '+' + pts, S.chain > 2 ? '#ff9ae0' : '#ffe66d');
    Kit.burst(f.x, f.y, 12, ['#ffe66d', '#fff', GANG[S.lv]], { v: 90 }); D().bonks = num(D().bonks) + 1; S.items.push({ k: 'coin', x: f.x, y: f.y, t: 0 });
    if (gang) S.runs.push({ x: f.x, y: f.y + 6, vy: -70, t: 0, ph: 'fall', lv: S.lv }); if (f.pet) S.items.push({ k: 'pet', pet: f.pet, x: f.x, y: clamp(f.y + 20, CEIL(), FLOOR()), t: 0, slow: true });
  },
  rescue(o) {
    S.saved++; Kit.score += 25; sfx('pet'); S.mood = 'happy'; S.moodT = .9; Kit.burst(o.x, o.y, 16, ['#ffb0d4', '#fff', '#a8e4ff'], { v: 80, g: 20 }); const P = D().pets = D().pets && typeof D().pets === 'object' ? D().pets : {}; P[o.pet] = num(P[o.pet]) + 1; if (P[o.pet] === 1) fl(o.x, o.y - 26, 'New friend!', '#ffb0d4'); else fl(o.x, o.y - 26, 'Saved!', '#9fffc0');
    S.pals.unshift({ pet: o.pet, x: o.x, y: o.y }); S.pals.length = Math.min(3, S.pals.length); for (let i = 0; i < 5; i++) S.cool[i] = Math.max(0, S.cool[i] - 1.5);
  },
  ouch() {
    if (S.safe > 0 || S.on.speed || S.ph === 'nap' || S.ph === 'won') return false; if (S.on.shield) { sfx('tink'); return false; }
    S.hp--; S.hits++; S.safe = 1.7; S.mood = 'hurt'; S.moodT = .8; Kit.shake = 6; sfx('ouch'); fl(S.x + 10, S.y - 28, 'Ouch!', '#ffb0c0'); Kit.burst(S.x, S.y, 12, ['#ff8fa8', '#fff'], { v: 90 }); if (S.hp <= 0) this.nap(); return true;
  },
  nap() {
    S.ph = 'nap'; S.t = 0; S.on = {}; S.big = S.tip = null; if (!S.patrol) { D().tries = num(D().tries) + 1; if (S.boss) D().atBoss = S.lv; } S.atBoss = !!S.boss; Kit.over('Time for a catnap!');
  },
  overNote: () => S.patrol ? 'You saved ' + S.saved + (S.saved === 1 ? ' pet' : ' pets') + ' and bonked ' + S.bonks + ' times. You keep all your coins!' : (S.atBoss ? 'You will start right at the boss next time. ' : '') + (num(D().tries) >= 2 ? 'Here is an extra heart to help you!' : 'You keep all your coins. Upgrades can help!'),

  /* ───────── Every tiny moment of play ───────── */
  step(dt) {
    S.t += dt; const rush = S.on.speed ? 2.5 : 1, q = slow(), world = 82 * q * rush; S.dist += world * dt;
    for (const k in S.on) if ((S.on[k] -= dt) <= 0) { delete S.on[k]; if (k === 'speed') S.safe = Math.max(S.safe, .7); }
    S.cool = S.cool.map(c => Math.max(0, c - dt)); S.safe -= dt; S.chainT -= dt; S.moodT -= dt; S.meow = Math.max(0, S.meow - dt * 1.5); S.wind = Math.max(0, S.wind - dt); if (S.tip && (S.tip.t -= dt) <= 0) S.tip = null; if (S.big && (S.big.t -= dt) <= 0) S.big = null;
    this.steer(dt); this.schedule(dt * (S.on.speed ? 2 : 1)); this.throwStars(dt); this.moveFoes(dt, q, rush, world); if (S.boss) this.moveBoss(dt); this.moveShots(dt); this.moveItems(dt, world); this.moveRuns(dt); this.columns(dt); this.follow(dt);
    if (S.ph === 'won' && S.t > 5.5 && !S.boss) winPage();
  },
  // Flying: speed changes a little at a time, so it always feels smooth
  steer(dt) {
    let tx = 0, ty = 0; const max = 178 * (tall() ? .92 : 1), h = Kit.held; tx = (h.ArrowRight ? 1 : 0) - (h.ArrowLeft ? 1 : 0); ty = (h.ArrowDown ? 1 : 0) - (h.ArrowUp ? 1 : 0); const keys = tx || ty; if (tx && ty) { tx *= .75; ty *= .75; } tx *= max; ty *= max;
    if (fly && !keys) { const dx = fly.x + (fly.touch ? 26 : 0) - S.x, dy = fly.y - (fly.touch ? 24 : 0) - S.y, d = Math.hypot(dx, dy), v = Math.min(max * 1.15, d * 7); if (d > .5) { tx = dx / d * v; ty = dy / d * v; } }
    if (keys || fly) { S.idle = 0; S.moved += dt; } else if ((S.idle += dt) > 7 && S.idle - dt <= 7) sfx('yawn');
    const k = 1 - Math.exp(-dt * (keys || fly ? 11 : 6)); S.vx = lerp(S.vx, tx, k); S.vy = lerp(S.vy, ty, k); if (S.wind > 0) { S.x -= 26 * dt; S.y += S.windY * 34 * dt; }
    S.x = clamp(S.x + S.vx * dt, 32, W - 28); S.y = clamp(S.y + S.vy * dt, CEIL(), FLOOR()); if (S.x <= 32 && S.vx < 0 || S.x >= W - 28 && S.vx > 0) S.vx = 0; if (S.y <= CEIL() && S.vy < 0 || S.y >= FLOOR() && S.vy > 0) S.vy = 0;
    if (!S.patrol && S.lv === 0 && S.t > 1.2 && S.moved < .4) this.tip('move');
    const c = find(TRAILS, S.look.trail).c; if (c.length && Math.floor(S.t * 24) !== Math.floor((S.t - dt) * 24)) Kit.parts.push({ x: S.x - 26 - rand(6), y: S.y - 10 + rand(20), vx: -50, vy: rand(20) - 10, g: 0, t: .7, life: .7, s: 2 + rand(2), c: c[Math.floor(S.t * 12) % c.length] });
    if (S.on.speed) Kit.parts.push({ x: S.x - 20, y: S.y - 12 + rand(26), vx: -260, vy: 0, g: 0, t: .35, life: .35, s: 2, c: pick(['#ffe66d', '#fff', '#ff9ae0']) });
  },
  schedule(dt) {
    if (S.ph !== 'fly' || (S.next -= dt) > 0) return; const list = TRIPS[S.lv];
    if (S.patrol ? S.i > 0 && S.i % 22 === 0 && !S.did : S.i >= list.length) { if (S.foes.length || S.items.some(o => o.k === 'power')) { S.next = .4; return; } S.did = true; return this.meetBoss(); }
    const code = S.patrol ? this.makeUp() : list[S.i]; S.did = false; S.i++; this.send(code); S.next = 'CPHO'.includes(code[0]) ? 1.5 : Math.max(1.7, 3.1 - S.lv * .12 - S.round * .15) + (+code[1] || 1) * .22;
  },
  throwStars(dt) {
    if (S.ph === 'won' || S.ph === 'nap') return;
    if (S.on.storm && Math.floor(S.on.storm * 22) !== Math.floor((S.on.storm + dt) * 22)) { const a = S.on.storm * 7.3; for (const b of [0, Math.PI]) S.stars.push({ x: S.x, y: S.y, vx: Math.cos(a + b) * 250, vy: Math.sin(a + b) * 250, t: 0, d: .8, wild: true }); }
    if ((S.fire -= dt) > 0 || S.idle > 7) return; const u = up('star'); S.fire = (u > 2 ? .23 : .29) / (S.on.speed ? 1.6 : 1); sfx('throw');
    for (const o of [[0], [-6, 6], [-10, 0, 10], [-10, 0, 10]][u]) S.stars.push({ x: S.x + 24, y: S.y + 4 + o, vx: 330, vy: o * 5, t: 0, d: [1, .7, .6, .6][u], big: !u || !o });
    if (S.on.buddies) for (const b of this.birds()) S.stars.push({ x: b[0] + 8, y: b[1], vx: 330, vy: 0, t: 0, d: .6 });
  },
  birds() { return [0, 1].map(i => { const a = S.t * 3 + i * Math.PI; return [S.x + 4 + Math.cos(a) * 14, S.y + Math.sin(a) * 38]; }); },
  hitBoss(d) {
    const b = S.boss; if (!b || b.ph === 'in' || b.ph === 'out') return; b.hp -= d; b.hurt = .12; Kit.score += 1; if (b.hp <= 0) return this.beatBoss();
    const p = b.hp < b.max * .33 ? 2 : b.hp < b.max * .66 ? 1 : 0; if (p > b.level) { b.level = p; b.ph = 'dizzy'; b.t = 0; b.x = clamp(b.x, W - this.bossX(), W - 40); S.shots = []; sfx('bonk'); sfx('ring'); fl(b.x, b.y - 60, p > 1 ? 'Almost there!' : 'Good bonk!', '#9fffc0'); Kit.burst(b.x, b.y, 30, ['#ffe66d', '#fff', '#ff9ae0'], { v: 130 }); if (S.hp < S.max && (p > 1 || S.hp === 1)) S.items.push({ k: 'heart', x: b.x - 30, y: b.y, t: 0 }); }
  },

  /* ───────── The gang ───────── */
  moveFoes(dt, q, rush, world) {
    for (const f of S.foes) {
      f.t += dt; f.hurt = Math.max(0, f.hurt - dt); let r = 15;
      if (f.k === 'glide') { f.x -= f.sp * rush * dt; f.y = clamp(f.y0 + Math.sin(f.t * 2.2 + f.ph) * f.amp, CEIL(), FLOOR()); }
      else if (f.k === 'balloon') { f.x -= f.sp * rush * dt; f.y -= f.up * dt; f.x += Math.sin(f.t * 3) * 12 * dt; if (f.y < -50) f.gone = 1; }
      else if (f.k === 'jet') {
        const home = W - (tall() ? 40 : 66) - Math.sin(f.ph) * 14; f.wait -= dt; f.y = clamp(f.y0 + Math.sin(f.t * 1.8 + f.ph) * 20, CEIL(), FLOOR());
        if (f.shots > 0) { f.x = lerp(f.x, home, 1 - Math.exp(-dt * 3)); if (f.wait <= 0) { f.shots--; f.wait = 1.7; const a = Math.atan2(S.y - f.y, S.x - f.x), v = 112 * (tall() ? .8 : 1); S.shots.push({ k: 'core', x: f.x - 10, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 6, t: 0, spin: 6 }); Sound.fx('flip'); } } else if (f.wait < .8) { f.x += 90 * dt; f.y0 -= 60 * dt; if (f.x > W + 40) f.gone = 1; }
      } else if (f.k === 'dive') {
        if ((f.hold -= dt) <= 0) { f.wait -= dt; if (f.wait > 0) { f.x = lerp(f.x, W - 34, 1 - Math.exp(-dt * 5)); if (f.wait > .35) f.y += clamp(S.y - f.y, -80 * dt, 80 * dt); if (f.wait < .7 && !f.told) { f.told = 1; sfx('warn'); } } else { if (!f.went) { f.went = 1; sfx('woosh'); } f.x -= 270 * q * dt; } }
      } else if (f.k === 'sack') { f.y = f.y0 + Math.sin(f.t * 1.6) * 22; if (f.t < 7) f.x = lerp(f.x, W * .72, 1 - Math.exp(-dt * 1.2)); else { f.x += 80 * dt; f.y0 -= 30 * dt; if (f.x > W + 40) f.gone = 1; } }
      else if (f.k === 'drone') { const a = Math.atan2(S.y - f.y, S.x - f.x), v = 62 * q; f.vx = lerp(f.vx, Math.cos(a) * v, dt * 2); f.vy = lerp(f.vy, Math.sin(a) * v, dt * 2); f.x += f.vx * dt; f.y += f.vy * dt; if (f.t > 9) f.gone = 1; r = 12; }
      else if (f.k === 'fish') { if ((f.wait -= dt) <= 0) { if (!f.went) { f.went = 1; f.vy = -Math.sqrt(2 * 300 * (H * (.5 + Math.random() * .22))); sfx('splash'); Kit.burst(f.x, H - 32, 14, ['#c8f4e0', '#5fb0b8', '#fff'], { up: 60 }); } f.vy += 300 * dt; f.y += f.vy * dt; f.x -= 14 * dt; if (f.vy > 0 && f.y > H - 26) { f.gone = 1; Kit.burst(f.x, H - 32, 10, ['#c8f4e0', '#5fb0b8'], { up: 40 }); } } else r = 0; }
      else if (f.k === 'rocket') { if ((f.wait -= dt) <= 0) { if (!f.went) { f.went = 1; sfx('woosh'); } f.y -= 120 * dt; f.x -= 10 * dt; Kit.parts.push({ x: f.x, y: f.y + 12, vx: rand(20) - 10, vy: 40, g: 0, t: .4, life: .4, s: 2, c: pick(['#ffe66d', '#ff9440']) }); if (f.y < f.goal) { f.gone = 1; sfx('pop'); Kit.burst(f.x, f.y, 34, ['#ff9ae0', '#ffe66d', '#8fe0ff'], { v: 120, g: 40 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; S.shots.push({ k: 'spark', x: f.x, y: f.y, vx: Math.cos(a) * 74 * q, vy: Math.sin(a) * 74 * q, r: 5, t: 0, life: 1.4 }); } } r = 9; } else r = 0; }
      if (f.x < -40) f.gone = 1; if (f.gone || !r) continue;
      const by = f.y;
      for (const s of S.stars) if (!s.gone && Math.hypot(s.x - f.x, s.y - by) < r + 6) { s.gone = 1; f.hp -= s.d >= 1 ? 1 : s.d + .3; f.hurt = .12; if (f.hp <= .01) { this.bonk(f); break; } sfx('tink'); }
      if (!f.gone && Math.hypot(S.x - f.x, S.y - by) < r + 9 && S.ph !== 'nap' && S.ph !== 'won') { if (S.on.speed || S.on.shield) this.bonk(f); else if (S.safe <= 0) { this.ouch(); this.bonk(f); } }
    }
    S.foes = S.foes.filter(f => !f.gone);
    const near = s => { let b = null, m = 74; for (const f of S.foes) if (f.x > s.x && f.x < W + 10 && Math.abs(f.y - s.y) < m && !(f.k === 'fish' && f.wait > 0) && !(f.k === 'rocket' && f.wait > 0)) { b = f; m = Math.abs(f.y - s.y); } return b; };
    for (const s of S.stars) { s.t += dt; if (!s.wild) { const f = near(s); if (f) s.vy = lerp(s.vy, clamp((f.y - s.y) * 4, -150, 150), 1 - Math.exp(-dt * 8)); } s.x += s.vx * dt; s.y += s.vy * dt; const b = S.boss; if (b && !s.gone && b.ph !== 'in' && b.ph !== 'out' && s.x > b.x - 30 && s.x < b.x + 30 && Math.abs(s.y - b.y) < 28) { s.gone = 1; Kit.burst(s.x, s.y, 3, ['#ffe66d', '#fff'], { v: 50 }); this.hitBoss(s.d); } if (s.x > W + 20 || s.x < -20 || s.y < -20 || s.y > H + 20) s.gone = 1; }
    S.stars = S.stars.filter(s => !s.gone);
  },
  moveShots(dt) {
    for (const s of S.shots) {
      s.t += dt; if (s.wait > 0) { s.wait -= dt; continue; } if (s.g) s.vy += s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.life && s.t > s.life) s.gone = 1;
      if (s.bounce) { if (s.y < CEIL() - 4 && s.vy < 0 || s.y > FLOOR() + 4 && s.vy > 0) { s.vy *= -1; Sound.fx('plop'); } }
      if (s.burst && s.t > s.burst) { s.gone = 1; sfx('pop'); Kit.burst(s.x, s.y, 20, ['#fff', '#cfeaff'], { v: 90 }); const n = s.n || 7; for (let i = 0; i < n; i++) { const a = i / n * TAU + s.t; S.shots.push({ k: 'flake', x: s.x, y: s.y, vx: Math.cos(a) * 82 * slow(), vy: Math.sin(a) * 82 * slow(), r: 6, t: 0, spin: 3 }); } }
      if (s.pop) for (const o of S.stars) if (!o.gone && Math.hypot(o.x - s.x, o.y - s.y) < s.r + 6) { o.gone = 1; if (--s.pop <= 0) { s.gone = 1; sfx('pop'); Kit.burst(s.x, s.y, 12, ['#a8e4ff', '#fff'], { v: 80 }); Kit.score += 5; S.items.push({ k: 'coin', x: s.x, y: s.y, t: 0 }); break; } }
      if (!s.gone && Math.hypot(s.x - S.x, s.y - S.y) < s.r + 8) { if (S.on.speed || S.on.shield) { s.gone = 1; sfx('tink'); Kit.burst(s.x, s.y, 5, ['#a8e4ff', '#fff'], { v: 60 }); } else if (this.ouch()) s.gone = 1; }
      if (s.x < -30 || s.x > W + 200 || s.y < -60 || s.y > H + 30) s.gone = 1;
    }
    S.shots = S.shots.filter(s => !s.gone);
  },
  moveItems(dt, world) {
    const pull = 30 + up('magnet') * 26;
    for (const o of S.items) {
      o.t += dt; const d = Math.hypot(o.x - S.x, o.y - S.y), near = o.k === 'coin' ? pull : o.k === 'power' ? 999 : o.k === 'heart' ? 44 : 30; if (o.k === 'power') { o.x -= 60 * dt; if (o.t > 2) o.pull = 1; } else o.x -= world * (o.k === 'pet' ? o.slow ? .3 : .62 : .8) * dt; if (o.k === 'pet') o.y += Math.sin(o.t * 2) * 9 * dt;
      if ((d < near && o.k !== 'power' || o.pull) && S.ph !== 'nap') { const v = 200 * dt / Math.max(1, d); o.x += (S.x - o.x) * v; o.y += (S.y - o.y) * v; if (o.k !== 'pet') o.pull = 1; }
      if (o.x < -30) o.gone = 1; if (d > (o.k === 'pet' ? 25 : 16) || S.ph === 'nap') continue; o.gone = 1;
      if (o.k === 'coin') { coins(1); S.got++; Kit.score += 2; Sound.fx('coin', S.got % 8); }
      if (o.k === 'heart') { S.hp = Math.min(S.max, S.hp + 1); Sound.fx('good'); fl(o.x, o.y - 20, 'Heart!', '#ffb0c8'); }
      if (o.k === 'pet') this.rescue(o);
      if (o.k === 'power') { S.own = D().powers = Math.max(powers(), S.lv + 1); Kit.put(); const P = POWERS[S.own - 1]; S.big = { a: P.name + '!', b: P.about, t: 4.5 }; S.tip = { s: 'New power! Tap its button, or press ' + S.own + '.', t: 7 }; S.used = false; Sound.fx('win'); Kit.burst(S.x, S.y, 40, ['#ffe66d', '#fff', '#ff9ae0', '#8fe0ff'], { v: 140 }); S.next = Math.max(S.next, 4); S.mood = 'happy'; S.moodT = 2; }
    }
    S.items = S.items.filter(o => !o.gone);
  },
  // Bonked raccoons tumble down to the street, then run away as fast as they can
  moveRuns(dt) {
    for (const r of S.runs) { r.t += dt; if (r.ph === 'fall') { r.vy += 330 * dt; r.y += r.vy * dt; if (r.y > H - GH - 6) { r.y = H - GH - 6; if (r.vy > 90) { r.vy *= -.35; Sound.fx('land'); } else { r.ph = 'run'; r.t = 0; sfx('run'); if (rand(3) === 0) fl(r.x, r.y - 22, pick(['Sorry!', 'Eek!', 'Bye bye!', 'My snacks!']), '#dfe8ff'); } } } else if (r.t > .35) r.x += (r.big ? 110 : 150) * dt; if (r.x > W + 70) r.gone = 1; }
    S.runs = S.runs.filter(r => !r.gone);
  },
  // Spotlights and grumpy clouds: dotted lines first, then watch out!
  columns(dt) {
    for (const c of S.cols) { const was = c.t; c.t += dt; if (was < -1.4 && c.t >= -1.4) sfx(c.k === 'Z' ? 'rumble' : 'warn'); if (was < 0 && c.t >= 0) sfx(c.k === 'Z' ? 'zap' : 'beam'); if (c.t > 0 && c.t < .7 && Math.abs(S.x - c.x) < c.w + 5) this.ouch(); if (c.t > .8) c.gone = 1; }
    S.cols = S.cols.filter(c => !c.gone);
  },
  follow(dt) { let x = S.x - 40, y = S.y + 12; const k = 1 - Math.exp(-dt * 5); S.pals.forEach((p, i) => { p.x = lerp(p.x, x - i * 4, k); p.y = lerp(p.y, y, k); x = p.x - 15; y = p.y + (i % 2 ? -8 : 9); }); },

  /* ───────── Boss fights ─────────
     Each attack has three parts: a warning you can see, the attack, then a rest. */
  bossX: () => tall() ? 56 : 82,
  meetBoss() { const i = S.patrol ? S.round % 6 : S.lv, B = BOSSES[i], hp = Math.round((S.patrol ? 50 + S.round * 18 : B.hp) * (tall() ? .85 : 1)); S.boss = { i, x: W + 80, y: (CEIL() + FLOOR()) / 2, hp, max: hp, ph: 'in', t: 0, n: 0, level: 0, hurt: 0 }; S.ph = 'boss'; S.big = { a: B.name, b: B.say, t: 2.8 }; Sound.song = BOSS_SONG(i); sfx('boss'); },
  beatBoss() {
    const b = S.boss; b.hp = 0; b.ph = 'out'; b.t = 0; b.vy = -90; S.shots = []; S.cols = []; for (const f of [...S.foes]) this.bonk(f); Kit.score += 200; coins(10); S.got += 10; Sound.fx('win'); S.mood = 'happy'; S.moodT = 5; S.on = {}; Kit.shake = 7; Kit.burst(b.x, b.y, 70, ['#ffe66d', '#fff', '#ff9ae0', '#8fe0ff'], { v: 180, life: 1.2 }); fl(b.x, b.y - 40, 'BONK! +200');
    if (!S.patrol) { S.ph = 'won'; S.t = 0; }
  },
  aim(k, n, wide, v, o = {}) { const b = S.boss, a0 = Math.atan2(S.y - b.y, S.x - b.x + 1); for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * wide; S.shots.push({ k, x: b.x - 24, y: b.y, vx: Math.cos(a) * v * slow(), vy: Math.sin(a) * v * slow(), r: 9, t: 0, spin: 7, ...o }); } },
  moveBoss(dt) {
    const b = S.boss, home = W - this.bossX(), top = CEIL() + 26, bot = FLOOR() - 22; b.t += dt; b.hurt = Math.max(0, b.hurt - dt);
    if (b.ph === 'out') { b.vy += 260 * dt; b.y += b.vy * dt; if (b.y > H - GH - 26 && b.vy > 0) { b.y = H - GH - 26; if (b.vy > 100) { b.vy *= -.35; Kit.shake = 4; Sound.fx('land'); } else { S.runs.push({ x: b.x, y: H - GH - 6, vy: 0, t: 0, ph: 'run', lv: b.i, big: true }); sfx('run'); fl(b.x - 10, b.y - 30, 'Sorry! Bye!', '#dfe8ff'); S.boss = null; if (S.patrol) { S.round++; S.lv = (S.lv + 1) % 6; S.ph = 'fly'; S.next = 1.6; S.dark = 1; Sound.song = PLACES[S.lv].music; S.big = { a: PLACES[S.lv].name, b: 'Patrol block ' + (S.round + 1), t: 2.4 }; if (S.hp < S.max) S.items.push({ k: 'heart', x: W * .7, y: H * .4, t: 0 }); } else for (let i = 0; i < 4; i++) S.items.push({ k: 'pet', pet: this.pickPet(), x: b.x - 10 + i * 12, y: H * .35 + i * 26, t: i, pull: 1 }), S.seen++; } } return; }
    if (S.ph !== 'boss') return;
    const drift = () => { b.x = lerp(b.x, home, 1 - Math.exp(-dt * 3)); b.y = clamp(lerp(b.y, (top + bot) / 2 + Math.sin(S.t * 1.1) * (bot - top) * (tall() ? .3 : .42), 1 - Math.exp(-dt * 1.8)), top, bot); };
    if (b.ph === 'in') { b.x = lerp(b.x, home, 1 - Math.exp(-dt * 2)); if (b.t > 2) { b.ph = 'rest'; b.t = 0; } }
    else if (b.ph === 'rest') { drift(); if (b.t > [1.5, 1.15, .9][b.level]) { b.a = BOSSES[b.i].atk[b.n++ % BOSSES[b.i].atk.length]; b.ph = 'warn'; b.t = 0; b.set = null; sfx('warn'); ATTACKS[b.a].plan(b); } }
    else if (b.ph === 'dizzy') { b.y = clamp(b.y, top, bot); if (b.t > 2.2) { b.ph = 'rest'; b.t = 0; } }
    else if (b.ph === 'warn') { if (!ATTACKS[b.a].still) drift(); else if (ATTACKS[b.a].hold) ATTACKS[b.a].hold(b, dt); if (b.t > ATTACKS[b.a].warn) { b.ph = 'go'; b.t = 0; ATTACKS[b.a].go(b); } }
    else if (b.ph === 'go') { const A = ATTACKS[b.a]; if (A.step) A.step(b, dt); else drift(); if (b.t > A.time(b)) { b.ph = 'rest'; b.t = 0; b.beam = 0; } }
    if (b.ph !== 'in' && Math.hypot(S.x - b.x, S.y - b.y) < 37) { if (S.on.speed) { if (!(b.ram > S.t)) { b.ram = S.t + .3; this.hitBoss(4); sfx('bonk'); S.vx = -200; } } else this.ouch(); }
  },
  // Also runs after the game ends, so the hero floats down onto a cozy cloud
  after(dt) { S.t += dt; S.dist += 20 * dt; S.y = lerp(S.y, H * .5, 1 - Math.exp(-dt * 2)); S.x = lerp(S.x, W * .5, 1 - Math.exp(-dt * 2)); S.vy = 0; this.moveRuns(dt); },
};

/* ───────── The attacks ───────── */
const LANES = () => tall() ? 8 : 5, laneY = i => { const a = CEIL() - 8, b = FLOOR() + 10; return a + (b - a) * (i + .5) / LANES(); };
const ATTACKS = {
  // Bin Boss: throws trash can lids in a fan. Fly between them.
  lids: { warn: .9, time: () => 1.1, plan() { }, go(b) { Sound.fx('flip'); if (b.i === 5) S.boss && game.aim('crown', b.level + 4, .3, 135, { r: 7 }); else game.aim('lid', b.level ? 5 : 3, b.level ? .3 : .36, 125); } },
  // Bin Boss: trash bags fall where the dotted lines are
  rain: { warn: 1.25, time: () => 1.6, plan(b) { const n = 2 + b.level, w = W - 130; b.set = [clamp(S.x, 26, w)]; for (let i = 1; i < n + (tall() ? 0 : 1); i++) { let x, k = 0; do x = 30 + Math.random() * (w - 20); while (b.set.some(o => Math.abs(o - x) < 44) && k++ < 20); if (k < 20) b.set.push(x); } }, go(b) { b.set.forEach((x, i) => S.shots.push({ k: 'bag', x, y: -20, vx: 0, vy: 90, g: 240, r: 10, t: 0, spin: 1, wait: i * .12 })); b.set = null; Sound.fx('door'); } },
  // Captain: schools of fish swim down the lanes with arrows. Find a safe lane!
  lanes: { warn: 1.5, time: b => 1.9 + b.level * .1, plan(b) { const n = LANES(), safe = rand(n - 1); b.set = Array.from({ length: n }, (_, i) => i).filter(i => i !== safe && i !== safe + 1 && (b.level > 1 || i !== (safe + 3) % n)); }, go(b) { sfx('splash'); for (const i of b.set) for (let k = 0; k < 3; k++) S.shots.push({ k: 'fish', x: W + 20 + k * 34, y: laneY(i), vx: -270 * slow(), vy: 0, r: 7, t: 0 }); b.set = null; } },
  // Captain: big slow bubbles that you can pop
  bubbles: { warn: .8, time: () => 2, plan() { }, go(b) { sfx('shield'); const n = 4 + b.level; for (let i = 0; i < n; i++) S.shots.push({ k: 'bubble', x: b.x - 20, y: b.y, vx: -(48 + i * 9) * slow(), vy: (i - (n - 1) / 2) * 24, r: 14, t: 0, pop: 2, bounce: 1, wait: i * .18 }); } },
  // Ringmaster: juggling balls that bounce off the top and bottom
  bounce: { warn: .9, time: () => 2.4, plan() { }, go(b) { Sound.fx('jump', 1); const n = 3 + b.level; for (let i = 0; i < n; i++) S.shots.push({ k: 'ball', x: b.x - 20, y: b.y, vx: -(80 + i % 2 * 22) * slow(), vy: (i % 2 ? 1 : -1) * (90 + i * 14), r: 9, t: 0, bounce: 1, spin: 5, wait: i * .28 }); } },
  // Ringmaster and King: rolls straight across the sky, then comes back
  charge: { warn: 1.15, still: true, time: () => 2.2, plan(b) { b.set = clamp(S.y, CEIL() + 20, FLOOR() - 16); }, hold(b, dt) { b.y = lerp(b.y, b.set, 1 - Math.exp(-dt * 7)); b.x = lerp(b.x, W - 42, dt * 4); }, go() { sfx('woosh'); }, step(b, dt) { const u = b.t / 2.2, far = 44, home = W - game.bossX(); b.x = u < .4 ? lerp(W - 42, far, u / .4) : lerp(far, home, (1 - Math.cos((u - .4) / .6 * Math.PI)) / 2); if (u > .4) b.y = lerp(b.y, CEIL() + 26 + (b.set < H * .45 ? FLOOR() - CEIL() - 50 : 0), dt * 3); } },
  // Snowball Raccoon: a giant snowball that pops into snowflakes
  snow: { warn: 1, time: b => 1.8 + b.level * .5, plan() { }, go(b) { Sound.fx('jump'); for (let i = 0; i <= b.level; i++) { const tx = clamp(S.x + 50 - i * 30, 50, W * .6), ty = clamp(S.y + (i ? (i % 2 ? 80 : -80) : 0), CEIL() + 10, FLOOR() - 10), t = 1.15; S.shots.push({ k: 'snowball', x: b.x - 20, y: b.y, vx: (tx - b.x + 20) / t, vy: (ty - b.y) / t - 45 * t, g: 90, r: 14, t: 0, burst: t, n: 7 + b.level, spin: 2, wait: i * .6 }); S.shots.at(-1).burst += i * .6; } } },
  // Snowball Raccoon: a wall of icicles with one gap
  wall: { warn: 1.3, time: b => b.level ? 3 : 2.2, plan(b) { const mid = () => CEIL() + 34 + Math.random() * (FLOOR() - CEIL() - 68); b.set = [mid()]; if (b.level) b.set.push(clamp(b.set[0] + (Math.random() < .5 ? -1 : 1) * 62, CEIL() + 34, FLOOR() - 34)); }, go(b) { sfx('ring'); b.set.forEach((g, i) => { for (let y = CEIL() - 14; y < FLOOR() + 20; y += 19) if (Math.abs(y - g) > 38) S.shots.push({ k: 'icicle', x: W + 10, y, vx: -128 * slow(), vy: 0, r: 7, t: 0, wait: i * 1.5 }); }); b.gap = b.set; b.set = null; } },
  // Gadget Raccoon: a flashlight that follows you, stops, then shines
  beam: { warn: .4, still: true, time: b => (1 + b.level) * 1.75, plan() { }, hold(b, dt) { b.x = lerp(b.x, W - game.bossX(), dt * 3); }, go(b) { b.k = -1; }, step(b, dt) { const u = b.t % 1.75, k = Math.floor(b.t / 1.75); if (k !== b.k) { b.k = k; b.shine = false; sfx('warn'); } if (u < .7) b.y += clamp(S.y - b.y, -170 * dt, 170 * dt); b.beam = u < 1.1 ? u < .7 ? 1 : 2 : u < 1.6 ? 3 : 0; if (b.beam === 3) { if (!b.shine) { b.shine = true; sfx('beam'); } if (S.x < b.x && Math.abs(S.y - b.y) < 20) game.ouch(); } } },
  // Gadget Raccoon: little robots that follow you. Bonk them!
  drones: { warn: .8, time: () => 2.2, plan() { }, go(b) { sfx('buddies'); for (let i = 0; i < 2 + b.level; i++) S.foes.push({ k: 'drone', x: b.x - 10, y: b.y + (i - 1) * 24, t: 0, hp: 2, vx: -100, vy: (i - 1) * 70, hurt: 0, ph: i }); } },
  // King: a swirl of crowns
  spiral: { warn: 1, time: b => 2.4 + b.level * .4, plan(b) { b.a0 = Math.random() * .6; }, go() { sfx('storm'); }, step(b) { const n = Math.floor(b.t / .17); if (n !== b.last && b.t < 2 + b.level * .4) { b.last = n; const a = Math.PI + Math.sin(b.a0 + n * .42) * 1.05; S.shots.push({ k: 'crown', x: b.x - 26, y: b.y, vx: Math.cos(a) * 112 * slow(), vy: Math.sin(a) * 112, r: 7, t: 0, spin: 3 }); if (n % 3 === 0) Sound.fx('click'); } } },
  // King: drops little moons, then leaves one gap
  moons: { warn: 1.4, time: () => 2, plan(b) { const n = tall() ? 6 : 8, w = (W - 110) / n, gap = rand(n - 1); b.set = Array.from({ length: n }, (_, i) => i).filter(i => i !== gap && i !== gap + 1).map(i => 20 + w * (i + .3)); }, go(b) { sfx('ring'); b.set.forEach((x, i) => S.shots.push({ k: 'moon', x, y: -20, vx: 0, vy: 70, g: 170, r: 10, t: 0, spin: 1 })); b.set = null; } },
};

/* ───────── Painting the screen ───────── */
Object.assign(game, {
  draw() {
    const title = Kit.state === 'title' || Kit.state === 'popup'; drawPlace(S.lv, title ? T * 40 : S.dist, S.ph === 'won' && S.lv === 5);
    if (title) { hero(tall() ? W / 2 : 78, H * (tall() ? .945 : .52) + Math.sin(T * 2) * 4, T, look(), { vy: Math.cos(T * 2) * 20, s: tall() ? 1 : 2 }); return; }
    for (const r of S.runs) { const f = Math.floor(S.t * 10) % 2; spr(runArt(r.lv, f, r.ph === 'fall' ? 'dizzy' : 'sorry'), r.x, r.y - (r.big ? 20 : 0), { rot: r.ph === 'fall' ? Math.sin(r.t * 7) * .5 : 0, s: r.big ? 2 : 1 }); if (r.ph === 'fall') this.dizzy(r.x, r.y - 20, 14); }
    this.drawWarnings(); for (const o of S.items) this.drawItem(o); this.drawFoes(); if (S.boss) this.drawBoss(); for (const s of S.stars) spr(starArt(s.big, Math.floor(s.t * 16) % 2), s.x, s.y);
    for (const s of S.shots) if (!(s.wait > 0)) { if (s.k === 'fish') spr(fishArt(S.boss ? 1 : S.lv), s.x, s.y); else spr(shotArt(s.k), s.x, s.y, { rot: s.spin ? Math.round(s.t * s.spin * 4) / 4 : 0 }); }
    this.drawHero(); this.drawTop();
  },
  dizzy(x, y, r) { for (let i = 0; i < 3; i++) { const a = T * 5 + i * TAU / 3; spr(starArt(false, 0), x + Math.cos(a) * r, y + Math.sin(a) * r * .35, { s: .7 }); } },
  dots(x, y, X, Y, c) { const n = Math.floor(Math.hypot(X - x, Y - y) / 9), m = (T * 12 % 9) / 9; for (let i = 0; i < n; i++) box(lerp(x, X, (i + m) / n) - 1, lerp(y, Y, (i + m) / n) - 1, 3, 3, c); },
  bang(x, y) { box(x - 8, y - 11, 17, 22, '#1a1030'); box(x - 7, y - 10, 15, 20, '#ffe66d'); box(x - 1, y - 7, 4, 9, '#c8304a'); box(x - 1, y + 4, 4, 4, '#c8304a'); },
  drawWarnings() {
    for (const c of S.cols) {
      const x = c.x, w = c.w; if (c.k === 'S') { box(x - 9, H - GH + 1, 18, 10, '#4a4478'); box(x - 7, H - GH - 3, 14, 5, '#ffe66d'); } else spr(art('grump', 60, 38, p => { p.ball(16, 22, 13, 11, '#7a78b0'); p.ball(44, 22, 13, 11, '#7a78b0'); p.ball(30, 16, 16, 14, '#8f8cc4'); p.rect(12, 25, 38, 7, '#7a78b0'); p.poly([[19, 12], [27, 17], [19, 15]], '#241c44').poly([[41, 12], [33, 17], [41, 15]], '#241c44'); p.rect(22, 17, 3, 4, '#241c44').rect(35, 17, 3, 4, '#241c44').rect(27, 24, 7, 2, '#241c44'); }, true), x, 44);
      if (c.t < 0 && c.t > -1.4) { this.dots(x - w, 60, x - w, H - GH, '#ffe66d'); this.dots(x + w, 60, x + w, H - GH, '#ffe66d'); this.bang(x, H - GH - 18); }
      if (c.t >= 0 && c.t < .75) { if (c.k === 'S') { box(x - w, 24, w * 2, H - GH - 26, '#fff3a066'); box(x - w * .6, 24, w * 1.2, H - GH - 26, '#fffbe088'); } else { G.fillStyle = '#fffbe0'; let y = 56, X = x; while (y < H - GH) { const nx = x + (Math.sin(y * 7.7) * w * .7); for (let i = 0; i <= 16; i += 2) box(lerp(X, nx, i / 16) - 4, y + i, 8, 3, '#ffe66d'), box(lerp(X, nx, i / 16) - 2, y + i, 4, 3, '#fffbe6'); X = nx; y += 17; } } }
    }
    const b = S.boss; if (!b || b.ph !== 'warn' || b.set == null) { if (b && b.beam && b.beam < 3) { this.dots(b.x - 44, b.y - 16, 0, b.y - 16, b.beam > 1 ? '#ff8fa8' : '#ffe66d'); this.dots(b.x - 44, b.y + 16, 0, b.y + 16, b.beam > 1 ? '#ff8fa8' : '#ffe66d'); if (b.beam > 1) this.bang(18, b.y); } return; }
    if (b.a === 'rain' || b.a === 'moons') for (const x of b.set) { box(x - 13, 24, 26, H - GH - 24, '#ff8fa822'); this.dots(x, 58, x, H - GH, '#ffb0c0'); this.bang(x, 46); }
    if (b.a === 'lanes') { const h = (FLOOR() - CEIL() + 18) / LANES(); for (let i = 0; i < LANES(); i++) { const y = laneY(i), bad = b.set.includes(i); if (bad) { box(0, y - h / 2 + 1, W, h - 2, '#ff6f8f30'); for (let k = 0; k < 4; k++) { const x = W - 20 - ((T * 60 + k * 26) % 104); G.fillStyle = '#ffb0c0'; G.beginPath(); G.moveTo(x, y - 6); G.lineTo(x - 9, y); G.lineTo(x, y + 6); G.fill(); } } else box(0, y - h / 2 + 1, W, h - 2, '#8fffb018'); } }
    if (b.a === 'charge') { box(0, b.set - 40, W, 80, '#ff6f8f28'); this.dots(W, b.set - 40, 0, b.set - 40, '#ffb0c0'); this.dots(W, b.set + 40, 0, b.set + 40, '#ffb0c0'); this.bang(20, b.set); }
    if (b.a === 'wall') { const g = b.set[0]; box(0, CEIL() - 14, W, g - 34 - CEIL() + 14, '#ff6f8f28'); box(0, g + 34, W, FLOOR() + 14 - g - 34, '#ff6f8f28'); this.dots(W, g - 33, 0, g - 33, '#9fffc0'); this.dots(W, g + 33, 0, g + 33, '#9fffc0'); label('Fly here!', W * .42, g, '#9fffc0'); }
  },
  drawItem(o) {
    const b = Math.sin(o.t * 3) * 2; if (o.k === 'coin') spr(icon('coin'), o.x, o.y, { sx: Math.max(.4, Math.abs(Math.cos(o.t * 4))), s: .8 }); if (o.k === 'heart') { glow(o.x, o.y, 22, '#ff8fb0', .5); spr(icon('heart'), o.x, o.y + b); }
    if (o.k === 'power') { glow(o.x, o.y, 40, '#ffe66d', .7); spr(bubble(20), o.x, o.y + b); spr(icon(POWERS[Math.min(4, S.lv)].id), o.x, o.y + b, { s: 1.4 }); } if (o.k === 'pet') { spr(petArt(o.pet), o.x, o.y + b); spr(bubble(20), o.x, o.y + b); }
  },
  drawFoes() {
    for (const f of S.foes) {
      const fr = Math.floor(f.t * 10) % 2, a = f.hurt > 0 ? .6 : 1;
      if (f.k === 'fish') { if (f.wait > 0) { this.bang(clamp(f.x, 12, W - 12), H - GH - 14); for (let i = 0; i < 3; i++) box(f.x - 8 + i * 8, H - GH - 2 - Math.abs(Math.sin(T * 8 + i)) * 4, 3, 3, '#c8f4e0'); } else spr(fishArt(1), f.x, f.y, { rot: clamp(f.vy / 260, -1, 1) }); continue; }
      if (f.k === 'rocket') { if (f.wait > 0) continue; spr(art('fw', 16, 34, p => { p.poly([[8, 1], [14, 9], [2, 9]], '#e8455a'); p.rect(4, 9, 9, 14, '#5fb8f5').rect(4, 13, 9, 3, '#ffd24a').rect(4, 19, 9, 2, '#fff'); p.rect(8, 23, 1, 10, '#c98a4a'); }, true), f.x, f.y); if (f.y < f.goal + 70) this.dizzyRing(f.x, f.goal); continue; }
      if (f.k === 'drone') { spr(droneArt(fr), f.x, f.y, { a }); continue; }
      if (f.k === 'sack') { spr(petArt(f.pet), f.x, f.y + 40, { s: .9 }); spr(cage(), f.x, f.y + 39); }
      spr(foeArt(f.k, S.lv, fr), f.x, f.y, { a, rot: f.k === 'dive' && f.went ? -.05 : Math.round(Math.sin(f.t * 2) * 2) * .03 }); if (f.k === 'jet' && f.shots > 0 && f.wait < .5 && f.x < W - 10) this.bang(f.x - 4, f.y - 32); if (f.k === 'dive' && f.told && !f.went) { this.bang(f.x - 6, f.y - 32); this.dots(f.x - 30, f.y + 8, 0, f.y + 8, '#ffb0c0'); }
      if (f.k === 'sack') for (let i = 0; i < 3; i++) box(f.x - 10 + i * 7, f.y - 34, 5, 4, i < Math.ceil(f.hp) ? '#ff8fa8' : '#3a3060');
    }
  },
  dizzyRing(x, y) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + T; box(x + Math.cos(a) * 24, y + Math.sin(a) * 24, 2, 2, '#ffe66d'); } },
  drawBoss() {
    const b = S.boss, m = b.ph === 'dizzy' || b.ph === 'out' ? 'dizzy' : b.ph === 'warn' || b.beam ? 'mad' : '', shake = b.ph === 'warn' && !CALM ? Math.sin(T * 40) * 1 : 0;
    if (b.beam === 3) { box(0, b.y - 18, b.x - 40, 36, '#fff3a077'); box(0, b.y - 11, b.x - 40, 22, '#fffbe6aa'); }
    if (b.i === 5) glow(b.x, b.y, 74, '#ffe9a8', .3); spr(bossArt(b.i, m, Math.floor(T * 8) % 2), b.x + shake, b.y + Math.sin(T * 3) * 3, { a: b.hurt > 0 ? .75 : 1, rot: b.ph === 'out' ? Math.sin(b.t * 8) * .3 : 0 }); if (m === 'dizzy') this.dizzy(b.x, b.y - 48, 30); if (b.ph === 'warn') this.bang(b.x - 44, b.y - 44);
  },
  drawHero() {
    S.pals.forEach(p => { spr(petArt(p.pet), p.x, p.y + Math.sin(T * 4 + p.x * .1), { s: .7 }); spr(bubble(13), p.x, p.y + Math.sin(T * 4 + p.x * .1)); });
    const nap = S.ph === 'nap', sleepy = S.idle > 7, mood = nap || sleepy ? 'sleep' : S.moodT > 0 ? S.mood : ''; if (nap) spr(art('bed', 90, 40, p => puffs(p, [[22, 24, 16], [44, 20, 20], [66, 25, 16]], '#c8b8ec', '#ffffff')), S.x, S.y + 24);
    const a = S.safe > 0 && !nap ? CALM ? .6 : Math.floor(S.t * 12) % 2 ? .45 : 1 : 1; if (S.on.speed) glow(S.x, S.y, 44, '#ffe66d', .6); hero(S.x, S.y + (nap ? 0 : Math.sin(S.t * 3) * 1.6), S.t * (S.on.speed ? 2 : 1), S.look, { vy: S.vy, mood, a, len: S.on.speed ? 46 : 37 + clamp(S.vx * .03, -5, 5), droop: nap ? 8 : 0 });
    if (S.on.shield) { const w = S.on.shield < 1.2 && !CALM && Math.floor(T * 8) % 2; if (!w) { glow(S.x, S.y, 46, '#5fb8f5', .35); spr(bubble(35), S.x, S.y); } }
    if (S.on.buddies) this.birds().forEach((b, i) => spr(petArt('bird'), b[0], b[1] + Math.sin(T * 14 + i) * 1.5, { s: .8 }));
    if (S.meow > 0) for (let i = 0; i < 3; i++) { const r = (1 - S.meow) * W * .8 - i * 18; if (r > 0) { G.globalAlpha = S.meow; G.strokeStyle = ['#ff9ae0', '#fff', '#ffe66d'][i]; G.lineWidth = 4; G.beginPath(); G.arc(S.x + 14, S.y, r, 0, TAU); G.stroke(); G.globalAlpha = 1; } }
    if (sleepy || nap) label('Z z z', S.x + 30, S.y - 30 + Math.sin(T * 2) * 3, '#cfe4ff');
  },
  // Hearts, the trip bar, tips and power buttons
  drawTop() {
    for (let i = 0; i < S.max; i++) { G.globalAlpha = i < S.hp ? 1 : .28; G.drawImage(icon('heart'), 4 + i * (tall() ? 18 : 21), 3); } G.globalAlpha = 1;
    const w = tall() ? 122 : 170, x = W - w - 10, b = S.boss, y = 10; box(x - 2, y - 2, w + 4, 12, '#1a1030');
    if (b) { const v = clamp(b.hp / b.max, 0, 1); box(x, y, w, 8, '#4a3a6c'); box(x, y, w * v, 8, v > .66 ? '#ff6f8f' : v > .33 ? '#ff9a4a' : '#ffe66d'); box(x + w * .33, y, 1, 8, '#1a1030'); box(x + w * .66, y, 1, 8, '#1a1030'); if (!tall()) label('Boss', x - 24, y + 5, '#ffb0c0'); }
    else { const u = S.ph === 'won' ? 1 : S.patrol ? (S.i % 22) / 22 : clamp(S.i / TRIPS[S.lv].length, 0, 1); box(x, y, w, 8, '#4a3a6c'); box(x, y, w * u, 8, '#ffd84f'); spr(icon('pawprint'), x + w * u, y + 3, { s: .8 }); spr(coonHead(), x + w - 3, y + 4); }
    if (S.big) { const v = clamp(Math.min(S.big.t, 1) * 1.5, 0, 1), Y = H * .27; G.globalAlpha = v; const s = tall() ? 9 : 14, bw = Math.min(W, Math.max(S.big.a.length * s, S.big.b.length * 7) + 30); box((W - bw) / 2, Y - 17, bw, 42, '#1a1030b0'); label(S.big.a, W / 2, Y, '#ffe66d', s); this.text(S.big.b, W / 2, Y + 16, '#fff'); G.globalAlpha = 1; }
    let tip = S.tip && S.tip.s; if (S.idle > 7) tip = 'Dozing off! Move to wake up.'; if (tip && S.ph !== 'nap') this.tipBox(tip);
    if (S.ph === 'nap') return; for (const q of this.buttons()) {
      const c = S.cool[q.i], P = POWERS[q.i], on = S.on[P.id], ready = c <= 0; box(q.x - 1, q.y - 1, q.w + 2, q.h + 2, '#1a1030'); box(q.x, q.y, q.w, q.h, on ? '#fff' : ready ? '#ffd84f' : '#6a55a0'); box(q.x + 2, q.y + 2, q.w - 4, q.h - 4, on ? '#7a5ad0' : ready ? '#4a3a9c' : '#2c2454'); G.globalAlpha = ready || on ? 1 : .45; spr(icon(P.id), q.x + 18, q.y + 17, { s: 1.2 }); G.globalAlpha = 1;
      if (!ready) { const h = (q.h - 4) * c / (P.wait * (1 - up('snack') * .15)); box(q.x + 2, q.y + 2, q.w - 4, h, '#1a1030a0'); } label(String(q.i + 1), q.x + 30, q.y + 29, ready ? '#fff' : '#a89ad0');
      if (ready && S.used === false && q.i === S.own - 1) { const Y = q.y - 12 + Math.sin(T * 6) * 3; G.fillStyle = '#1a1030'; G.beginPath(); G.moveTo(q.x + 7, Y - 3); G.lineTo(q.x + 29, Y - 3); G.lineTo(q.x + 18, Y + 10); G.fill(); G.fillStyle = '#ffe66d'; G.beginPath(); G.moveTo(q.x + 10, Y - 1); G.lineTo(q.x + 26, Y - 1); G.lineTo(q.x + 18, Y + 7); G.fill(); }
    }
  },
  text(s, x, y, c, size = 16) { G.font = size + "px 'VT323', monospace"; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillStyle = c; G.fillText(s, Math.round(x), Math.round(y)); },
  tipBox(s) {
    G.font = "16px 'VT323', monospace"; const max = Math.min(W - 26, 400), lines = ['']; for (const w of s.split(' ')) { const t = (lines.at(-1) + ' ' + w).trim(); if (G.measureText(t).width > max) lines.push(w); else lines[lines.length - 1] = t; }
    const w = Math.max(...lines.map(l => G.measureText(l).width)) + 18, h = lines.length * 15 + 8, x = (W - w) / 2, y = S.y > H * .55 && !S.cols.some(c => c.k === 'Z') ? CEIL() - 12 : H - GH - 12 - h; box(x - 2, y - 2, w + 4, h + 4, '#ffd84f'); box(x, y, w, h, '#241a50'); lines.forEach((l, i) => this.text(l, W / 2, y + 12 + i * 15, '#fff'));
  },
});
const coonHead = () => art('coonHead', 18, 16, p => coon(p, 9, 9, .5, { noTail: true, noLegs: true }), true);
