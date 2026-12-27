'use strict';
/* Deep Sea Explorer, part 3: the game.
   Swim down, take photos for the sea book, collect treasure, buy upgrades, and find out why the sunken city went dark. */
const D = () => Kit.data;
const PARTS = [
  { k: 'light', n: 'Headlight', t: 'Go deeper and see farther', icon: 'lamp2', cost: [60, 190, 400, 680] },
  { k: 'speed', n: 'Propeller', t: 'Swim faster', icon: 'prop', cost: [45, 130, 270, 450] },
  { k: 'tank', n: 'Air tank', t: 'Stay down longer', icon: 'tank', cost: [40, 110, 220, 380, 560] },
];
const PAINTS = [{ id: 'sunny', n: 'Sunny yellow', c: '#ffc83a', cost: 0 }, { id: 'coral', n: 'Coral pink', c: '#ff7f9a', cost: 60 }, { id: 'mint', n: 'Mint green', c: '#5fd8a8', cost: 60 }, { id: 'grape', n: 'Grape purple', c: '#a87af0', cost: 90 }, { id: 'tomato', n: 'Tomato red', c: '#f05a4a', cost: 90 }, { id: 'moon', n: 'Moon silver', c: '#c8d8f0', cost: 150 }];
const STORY = ['Our city glowed like the moon. One big pearl lit up every street.', 'One night, the Moon Pearl was gone. The whole city went dark.', 'Someone who lives here took it. But nobody knows who.', 'We closed the gate. To open it, ring the five sea bells in the right order.', 'Please find our pearl. We miss the light.'];
const CLUES = [{ n: 'Inky stand', icon: 'ink', x: GATE, y: 4196, t: 'The pearl is gone! The empty stand is covered in splashes of purple ink.' }, { n: 'Round marks', icon: 'marks', x: 290, y: 4226, t: 'Eight rows of round marks in the sand. They look like suction cups!' }, { n: 'Tall tower', icon: 'snore', x: 760, y: 4074, t: 'Soft snores come from the big window. Something glows inside, like a night light.' }];
const SUSPECTS = [['king', '"Not me! My claws leave scratches, not round marks," says the crown crab.'], ['catfish', '"Me? I have fins and no arms at all," says the cat-fish. "Purr."'], ['ghost', '"I am see-through! You would see a pearl in my tummy," says the ghost fish.'], ['octo', '']];
const AIR = [40, 52, 66, 82, 100, 120], SPEED = [80, 95, 110, 126, 142];
const own = k => clamp((D().tools || {})[k] | 0, 0, PARTS.find(p => p.k === k).cost.length);
const snapped = () => SEA.filter(o => D().photos[o.id]).length;
const lamp = () => own('light');

/* ───────── Music: every zone has its own slow, dreamy chords ───────── */
const song = (step, busy, chords, scale, lead) => ({ step, busy, chords, scale, lead });
const SONGS = [
  song(.24, .5, [[53, 60, 64, 69], [50, 57, 62, 65], [46, 58, 62, 65], [48, 55, 60, 64]], [69, 72, 74, 77, 79, 81, 84]),
  song(.27, .42, [[50, 57, 62, 65], [46, 57, 62, 65], [43, 55, 58, 65], [45, 57, 60, 64]], [69, 72, 74, 76, 77, 81]),
  song(.3, .4, [[49, 56, 61, 65], [46, 56, 61, 65], [42, 54, 58, 65], [44, 56, 60, 63]], [68, 70, 73, 75, 77, 80, 82]),
  song(.26, .5, [[45, 57, 60, 67], [41, 57, 60, 64], [48, 55, 59, 64], [43, 55, 59, 62]], [76, 79, 81, 83, 84, 88, 91]),
  song(.36, .3, [[40, 52, 59, 62], [36, 52, 55, 59], [38, 50, 57, 60], [35, 50, 54, 59]], [64, 67, 69, 71, 74, 76]),
  song(.33, .36, [[42, 54, 57, 61], [38, 54, 57, 62], [45, 52, 57, 61], [40, 52, 56, 59]], [66, 69, 71, 73, 76, 78]),
];
const HAPPY = { ...song(.2, .55, [[54, 61, 66, 70], [51, 58, 63, 66], [47, 59, 63, 66], [49, 61, 65, 68]], [70, 73, 75, 78, 80, 82, 85]), drum: true };
// Extra sounds that only this game needs
const SFX = {
  snap: t => { Sound.hiss('sound', t, .04, .2, 3200); Sound.hiss('sound', t + .09, .06, .16, 1900); },
  bubble: t => { for (let i = 0; i < 4; i++) Sound.tone('sound', 380 + i * 130, t + i * .05, .09, .07, 'sine', 700 + i * 170); },
  bell: t => { for (const [f, v] of [[523, .1], [1046, .05], [1570, .03]]) Sound.tone('sound', f, t, 1.4, v, 'sine', f, true); },
  bonk: t => { Sound.tone('sound', 170, t, .2, .14, 'triangle', 80); Sound.tone('sound', 620, t + .03, .12, .05, 'sine', 300); },
  sonar: t => Sound.tone('sound', 940, t, .7, .05, 'sine', 900, true),
  rise: t => { for (let i = 0; i < 14; i++) Sound.tone('sound', 260 + i * 55, t + i * .08, .14, .05, 'sine', 420 + i * 70); Sound.hiss('sound', t, 1.4, .05, 900); },
  chest: t => { Sound.tone('sound', 150, t, .2, .1, 'sawtooth', 110); [659, 784, 988, 1319].forEach((f, i) => Sound.tone('sound', f, t + .16 + i * .07, .3, .06, 'triangle', f, true)); },
  low: t => { Sound.tone('sound', 440, t, .12, .05, 'sine'); Sound.tone('sound', 370, t + .16, .16, .05, 'sine'); },
  dark: t => Sound.tone('sound', 130, t, .5, .1, 'triangle', 80, true),
  shy: t => Sound.tone('sound', 700, t, .14, .05, 'triangle', 1300),
  whale: t => { Sound.tone('sound', 160, t, 1.3, .1, 'sine', 240, true); Sound.tone('sound', 240, t + 1.2, 1.4, .09, 'sine', 140, true); },
};
const play = k => { if (Sound.ready() && Sound.on.sound) SFX[k](Sound.ctx.currentTime); };
const chime = n => { if (Sound.ready() && Sound.on.sound) for (const m of [1, 2.01, 3]) Sound.tone('sound', hz([72, 74, 76, 79, 81][n]) * m, Sound.ctx.currentTime, 1.1, .1 / m / m, 'sine', undefined, true); };

/* ───────── Tidy the saved game, so old or broken saves still work ───────── */
function fix() {
  const d = D(), obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, list = (v, ok) => Array.isArray(v) ? [...new Set(v)].filter(ok) : [], num = v => Math.max(0, Math.floor(Number(v)) || 0);
  d.best = obj(d.best); d.coins = num(d.coins); d.dives = num(d.dives); d.deep = num(d.deep); d.tools = obj(d.tools); d.photos = obj(d.photos); d.relics = obj(d.relics); d.paints = list(d.paints, x => PAINTS.some(p => p.id === x));
  d.tablets = list(d.tablets, x => x >= 0 && x < 5); d.clues = list(d.clues, x => x >= 0 && x < 3); d.bells = list(d.bells, x => x > 0 && x < 6);
  if (list(d.code, x => x >= 0 && x < 5).length !== 5) d.code = [0, 1, 2, 3, 4].map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  if (!PAINTS.some(p => p.id === d.paint)) d.paint = 'sunny'; d.start = num(d.start); if (d.start && (!d.bells.includes(d.start) || ZONES[d.start].need > own('light'))) d.start = 0; if (d.solved) d.gate = true; gateOpen = !!d.gate;
}
const demo = () => Kit.state === 'title' || (Kit.state === 'popup' && Kit.from !== 'play');

/* ───────── The submarine and its cat captain ───────── */
function subArt(color, f, tank = 0) {
  const k = 'sub' + color + f + tank; if (seaBox[k]) return seaBox[k]; const p = new Px(50, 38); p.g.translate(1, 1);
  p.rect(7, 18, 5, 4, '#8a94b0'); if (f) p.ball(5, 14, 2, 5, '#c9d2e6').ball(5, 26, 2, 5, '#8f9fc0'); else p.ball(5, 20, 2, 9, '#c9d2e6');
  p.poly([[9, 10], [16, 14], [16, 26], [9, 30]], ramp(color)[1]); p.rect(20, 5, 12, 8, ramp(color)[2]).rect(20, 5, 12, 2, ramp(color)[4]).rect(29, 1, 2, 5, '#8a94b0').rect(29, 1, 6, 2, '#c9d2e6');
  p.ball(26, 21, 17.5, 11.5, color); p.atop(() => p.rect(8, 26, 40, 2, '#fff6dc')); for (const x of [16, 21, 26, 31, 36]) p.dot(x, 29, ramp(color)[0]);
  if (tank) { p.rect(15, 31, 8 + tank * 2, 4, '#ff9a5a').rect(15, 31, 8 + tank * 2, 1, '#ffd0a0'); p.rect(18, 31, 1, 4, '#fff6dc'); }
  p.flat(30, 18, 9, 8, '#8a5a3c').flat(30, 18, 7.6, 6.8, '#9fe4f8'); p.atop(() => { for (const s of [-1, 1]) p.poly([[30 + s * 4 - 2, 16], [30 + s * 5, 11], [30 + s * 4 + 2, 16]], '#f0a050'); p.flat(30, 20, 6, 4.8, '#f0a050'); p.rect(27, 18, 2, 3, '#241628').rect(33, 18, 2, 3, '#241628').dot(27, 18, '#fff').dot(33, 18, '#fff').rect(30, 21, 2, 1, '#ff7a9a').rect(29, 15, 1, 2, '#c8703a').rect(31, 15, 1, 2, '#c8703a'); }); p.rect(25, 12, 3, 1, '#fff').rect(24, 13, 1, 2, '#fff');
  p.rect(42, 18, 4, 7, '#c9d2e6').rect(46, 17, 2, 9, '#ffe98a');
  p.g.setTransform(1, 0, 0, 1, 0, 0); return seaBox[k] = p.outline().c;
}
const chestArt = open => art('seachest' + open, 32, 28, p => { p.rect(3, 13, 25, 12, '#a8623c').rect(3, 13, 25, 2, '#c98a56'); if (open) { p.rect(4, 3, 23, 8, '#7a4430').rect(4, 3, 23, 2, '#ffcf5e'); for (let i = 0; i < 6; i++) p.ball(7 + i * 3.6, 12 - i % 2, 2.4, 2.2, '#ffd84f', .4); } else { p.ball(15.5, 12, 12.6, 8, '#b86f44', .2); p.rect(2, 12, 27, 2, '#ffcf5e').rect(13, 10, 5, 7, '#ffe28a').rect(15, 13, 1, 2, '#6b4438'); } p.rect(5, 14, 2, 11, '#ffcf5e').rect(24, 14, 2, 11, '#ffcf5e'); }, true);
const clamArt = open => art('clam' + open, 34, 28, p => { const c = '#c88ae0', r = ramp(c); p.ball(16, 21, 13, 5, c); if (open) { p.ball(16, 10, 13, 8, c); p.flat(16, 13, 11, 5, '#5c2f6a'); p.flat(16, 18, 11, 3, '#ffb0d0'); } else { p.ball(16, 17, 13, 6, c); p.rect(4, 19, 24, 1, r[0]); } for (const x of [8, 13, 18, 23]) p.rect(x, open ? 3 : 12, 1, open ? 6 : 6, r[1]); }, true);
const urchinArt = f => art('urchin' + f, 34, 34, p => { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 15 : 12 + f; p.poly([[16 + Math.cos(a) * r, 16 + Math.sin(a) * r], [16 + Math.cos(a + .25) * 7, 16 + Math.sin(a + .25) * 7], [16 + Math.cos(a - .25) * 7, 16 + Math.sin(a - .25) * 7]], i % 2 ? '#8a4a9a' : '#b86ab8'); } p.ball(16, 16, 9, 9, '#6a3a84'); p.rect(11, 15, 4, 1, '#fff').rect(18, 15, 4, 1, '#fff').rect(11, 13, 2, 1, '#2a1040').rect(20, 13, 2, 1, '#2a1040'); p.rect(15, 19, 4, 1, '#2a1040').dot(14, 20, '#2a1040').dot(19, 20, '#2a1040'); }, true);
const bellArt = lit => art('airbell' + lit, 54, 58, p => { p.rect(26, 0, 2, 8, '#8a94b0'); p.ball(27, 26, 22, 20, lit ? '#4fc8d8' : '#4a5f8c', .2); p.flat(27, 27, 17, 14, lit ? '#d8fff4' : '#2a3a64'); p.flat(27, 27, 17, 14, lit ? '#c0fff080' : '#2a3a6480'); p.rect(4, 36, 46, 6, '#ffcf5e').rect(4, 40, 46, 2, '#d99a34'); for (let i = 0; i < 6; i++) p.rect(8 + i * 7, 37, 2, 2, '#8a5a3c'); p.rect(10, 42, 4, 10, '#8a94b0').rect(40, 42, 4, 10, '#8a94b0').rect(6, 51, 12, 4, '#c9d2e6').rect(36, 51, 12, 4, '#c9d2e6'); p.rect(15, 17, 5, 3, '#fff').rect(13, 20, 2, 5, '#fff'); }, true);
const boatArt = () => art('boat', 130, 76, p => { p.rect(60, 4, 3, 44, '#8a5a3c').poly([[64, 6], [64, 40], [96, 40]], '#fff6e0').poly([[64, 30], [64, 40], [96, 40], [88, 30]], '#ff9ab0').poly([[58, 12], [58, 40], [36, 40]], '#ffe0b0').rect(63, 1, 14, 6, '#ff6f96'); p.poly([[8, 46], [122, 46], [106, 68], [24, 68]], '#c8643c'); p.rect(8, 46, 114, 4, '#fff0d0').rect(20, 56, 92, 3, '#8f3f34'); for (const x of [40, 62, 84]) p.ball(x, 60, 3.4, 3.4, '#9fe4f8', .5); }, true);

const game = {
  id: 'deep-sea', title: 'Deep Sea Explorer', about: 'Dive into the glowing sea, take photos of its creatures, and find out why the sunken city went dark.',
  how: 'Hold where you want to swim, or use the arrow keys. Tap the camera, or press Space, to take a photo. Out of air? You just float gently home.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Fill your sea book with photos, and find out why the sunken city went dark.'],
    ['Controls', 'Hold where you want to swim, or use the arrow keys. Tap the camera or press Space for a photo.'],
    ['Air', 'Big bubbles give you more air. If you run out, you float home and keep everything.'],
    ['Best photos', 'Get close and wait for sparkles. Drift up slowly to shy creatures.'],
    ['Good to know', 'Buy a brighter headlight in the Workshop to see in darker water. Stone tablets hold clues for the Mystery.'],
  ],
  colors: { deep: '#071430', panel: '#10244c', line: '#2f5f94', accent: '#7ff0e0', text: '#effcff', soft: '#a8c8e8' }, place: 'cave', music: SONGS[0],
  modes: [{ id: 'dive', label: 'Dive!', get note() { return D().start ? 'Start: ' + ZONES[D().start].n : 'Start at the boat'; } }],
  menu: [{ label: 'Workshop', go: () => shop() }, { label: 'Sea book', go: () => book() }, { label: 'Sea map', go: () => seaMap() }, { label: 'Mystery', go: () => mystery() }],
  bestText: b => b + ' coins in one dive', result: () => Kit.score,
  icon(p) { sky(p, ['#2fa3d0', '#1a4a94', '#0d1444'], 0, 42, 42); p.g.fillStyle = '#ffe98a55'; p.g.beginPath(); p.g.moveTo(26, 20); p.g.lineTo(42, 8); p.g.lineTo(42, 34); p.g.fill(); p.g.drawImage(subArt('#ffc83a', 0), 0, 5, 38, 29); p.g.drawImage(seaArt(find('jelly')), 29, 23, 13, 17); for (const [x, y] of [[4, 8], [8, 4], [5, 36]]) p.dot(x, y, '#cff'); },

  /* ───────── Starting a dive ───────── */
  init() {
    fix(); const z0 = Kit.state === 'title' ? D().start : 0, b = BELLS[z0], old = S.colors;
    S = { t: 0, x: b.x, y: z0 ? b.y : 30, vx: 0, vy: 0, face: 1, aim: .35, tilt: 0, moved: 0, max: AIR[own('tank')], air: AIR[own('tank')], stun: 0, cool: 0, flash: 0, camX: 0, camY: 0, zone: z0, zoneT: z0 ? 3 : 0, seen: { [z0]: 1 }, creatures: [], items: [], urchins: [], bubbles: [], used: { [z0]: 1 }, toast: null, wait: {}, snaps: 0, got: 0, steer: false, up: false, target: null, news: [] };
    S.snow = Array.from({ length: 46 }, () => [Math.random() * 600, Math.random() * 600, .5 + Math.random()]);
    this.fill(); this.camera(1); this.playSong();
  },
  // Put creatures, coins, chests, clams and bubbles in new places for each dive
  fill() {
    const used = []; const place = (list, gap, ok = () => true) => { for (let i = 0; i < 90; i++) { const s = pick(list); if (s && ok(s) && !BELLS.some(b => Math.hypot(b.x - s.x, b.y - s.y) < 60) && !used.some(u => Math.hypot(u.x - s.x, u.y - s.y) < gap)) { used.push(s); return s; } } return pick(list); };
    ZONES.forEach((Z, z) => {
      const add = (k, s, o = {}) => S.items.push({ k, x: s.x, y: s.y, z, t: Math.random() * 6, ...o }), sea = spots[z], sand = floors[z], early = z ? undefined : s => s.y > 90;
      if (!D().tablets.includes(z) && z < 5) add('tablet', place(sand, 40, s => s.y % ZH > 300), {});
      const relic = RELICS.find(r => r.z === z && !D().relics[r.id]); add('chest', place(sand, 46, s => s.y % ZH > 220), { relic }); if (z !== 0) add('chest', place(sand, 46), {});
      for (let i = 0; i < 2; i++) add('clam', place(sand, 46, early));
      for (let i = 0; i < 4; i++) { const s = place(sea, 50, early); for (let k = 0; k < 4; k++) { const x = s.x + (k - 1.5) * 19, y = s.y - Math.sin((k + .5) / 4 * Math.PI) * 14; if (!solid(x, y, false) && !solid(x, y + 8, false)) add('coin', { x, y }); } }
      for (let i = 0; i < 5; i++) add('air', place(sea, 60, early));
      for (const o of SEA.filter(o => o.z === z)) for (let i = 0; i < o.many; i++) this.addSea(o, place(o.floor ? sand : sea, 44, z === 5 ? s => s.y < WALL - 40 : early));
      for (let i = 0; i < [0, 3, 4, 5, 6, 3][z]; i++) { const s = place(sea, 70, s => s.y % ZH > 150); S.urchins.push({ x: s.x, y: s.y, hy: s.y, t: Math.random() * 6 }); }
    });
    // Two friendly clownfish wait near the boat, so the first photo is easy
    const c = S.creatures.filter(o => o.o.id === 'clown'); if (c[0]) Object.assign(c[0], { x: 560, y: 120, hx: 560, hy: 120 }); if (c[1]) Object.assign(c[1], { x: 400, y: 190, hx: 400, hy: 190 });
    for (const [x, y] of [[480, 150], [480, 172], [480, 194]]) S.items.push({ k: 'coin', x, y, z: 0, t: 0 });
    for (let i = 0; i < 4; i++) S.items.push({ k: 'coin', x: 330 + i * 100, y: 4110 - i % 2 * 20, z: 5, t: i });
    this.addSea(find('ghost'), { x: 620, y: 4000 }); this.addSea(find('catfish'), { x: 340, y: 4020 }); this.addSea(find('king'), { x: 200, y: SAND });
    for (const x of [200, 480, 640]) S.items.push({ k: 'air', x, y: 3940, z: 5, t: x });
    if (D().solved) this.addSea(find('octo'), { x: 590, y: 4180 });
    if (D().solved || Math.random() < .3) { const s = { x: 480, y: 1720 }; this.addSea(find('whale'), s); }
  },
  addSea(o, s) { if (s) S.creatures.push({ o, x: s.x, y: o.floor ? s.y - o.h / 2 : s.y, hx: s.x, hy: o.floor ? s.y - o.h / 2 : s.y, d: Math.random() < .5 ? -1 : 1, t: Math.random() * 6, run: 0, paid: 0, stars: 0 }); },
  playSong() { Sound.song = demo() || !S.creatures.length ? SONGS[0] : S.zone === 5 && D().solved ? HAPPY : SONGS[S.zone]; },
  stats() { return [['coin', D().coins + ' coins'], ['flag', Math.max(0, Math.round(S.y / 10) * 10) + ' m deep'], ['camera', snapped() + ' of ' + SEA.length]]; },

  /* ───────── Controls ───────── */
  buttons: () => ({ cam: [W - 30, H - 30, 22], home: [30, H - 30, 19] }),
  hit(b, x, y) { return Math.hypot(x - b[0], y - b[1]) < b[2] + 3; },
  tap(x, y) {
    if (S.up) return; const b = this.buttons(); S.steer = false;
    if (this.hit(b.cam, x, y)) return this.photo(); if (this.hit(b.home, x, y)) return this.askHome();
    if (S.target && Math.hypot(S.target.x - S.camX - x, S.target.y - S.camY - y) < Math.max(20, S.target.o.w * .6)) return this.photo();
    S.steer = true;
  },
  act(finger) { if (!finger && !S.up) this.photo(); },
  key(k) { if (k === 'h' && !S.up) this.askHome(); },
  letGo() { Kit.held = {}; Kit.mouse.down = false; S.steer = false; },
  askHome() {
    this.letGo(); Sound.fx('click'); Kit.from = 'play'; Kit.state = 'popup';
    Kit.menu(el('h1', {}, 'Float home?'), el('p', {}, 'You keep all your coins, photos and treasure.'), el('div', { className: 'row' }, el('button', { className: 'main', onclick: () => { Kit.resume(); this.goUp(); } }, 'Float home'), el('button', { onclick: () => Kit.resume() }, 'Keep exploring')));
  },
  say(text, t = 2.6) { S.toast = { text, t }; },
  // Only say something once every few seconds
  once(k, gap, fn) { if ((S.wait[k] || 0) > S.t) return; S.wait[k] = S.t + gap; fn(); },

  /* ───────── Taking photos ───────── */
  range: () => 88 + lamp() * 13,
  posing: c => c.t % 5.5 < 2.2,
  findTarget() {
    let best = null, top = 1e9; const R = this.range();
    for (const c of S.creatures) { if (c.stars >= 3) continue; const X = c.x - S.camX, Y = c.y - S.camY, d = Math.hypot(c.x - S.x, c.y - S.y) - (c.o.w > 60 ? 34 : 0); if (d > R || X < 4 || X > W - 4 || Y < 16 || Y > H - 4) continue; const v = d - (D().photos[c.o.id] ? 0 : 200) + (c.stars ? 60 : 0); if (v < top) { top = v; best = c; } }
    S.target = best;
  },
  photo() {
    if (S.cool > 0 || S.stun > 0) return; S.cool = .55; play('snap'); S.flash = 1; this.findTarget(); const c = S.target; if (!c) return this.say('Nothing close enough. Swim nearer!', 1.6);
    const d = Math.hypot(c.x - S.x, c.y - S.y) - (c.o.w > 60 ? 34 : 0), stars = 1 + (d < this.range() * .62) + this.posing(c), id = c.o.id, isNew = !D().photos[id], v = ZONES[c.o.z].v;
    const pay = Math.max(0, Math.ceil(v * stars / 2) - c.paid) + (isNew ? v * 2 + (c.o.many ? 0 : 60) : 0); c.paid = Math.max(c.paid, Math.ceil(v * stars / 2)); c.stars = Math.max(c.stars, stars); D().photos[id] = Math.max(D().photos[id] || 0, stars); S.snaps++;
    this.pay(pay, c.x, c.y - 16); S.card = { o: c.o, stars, isNew, t: 2.6 }; if (isNew) { S.news.push(c.o.n); Sound.fx('win'); Kit.burst(c.x - S.camX, c.y - S.camY, 22, ['#fff', '#ffe66d', '#7ff0e0'], { g: 10 }); if (snapped() === SEA.length) this.say('Your sea book is full! Amazing!', 5); } else Sound.fx('perfect', stars * 2);
  },
  pay(n, x, y) { if (n <= 0) return; D().coins += n; Kit.score += n; if (x != null) Kit.float(x - S.camX, y - S.camY, '+' + n); Kit.put(); },

  /* ───────── Every moment ───────── */
  step(dt) {
    S.t += dt; for (const k of ['cool', 'stun', 'zoneT']) S[k] = Math.max(0, S[k] - dt); S.flash = Math.max(0, S.flash - dt * 6); if (S.toast && (S.toast.t -= dt) <= 0) S.toast = null; if (S.card && (S.card.t -= dt) <= 0) S.card = null;
    if (S.up) return this.floating(dt);
    this.swim(dt); this.camera(dt); this.sea(dt); this.grab(dt); this.places(); this.findTarget();
    if (S.y < 26) S.air = Math.min(S.max, S.air + dt * 30); else S.air -= dt * (S.y > WALL2 && D().solved ? .5 : ZONES[S.zone].air);
    if (S.air < S.max * .25) { this.once('low', 3.2, () => play('low')); if (S.air < S.max * .25 && !S.warned) { S.warned = true; this.say('Air is low! Find a big bubble, or just float home.', 3.5); } } else S.warned = false;
    if (S.air <= 0) { S.air = 0; this.say('Out of air! A big bubble takes you home.', 4); this.goUp(); }
  },
  swim(dt) {
    let ax = 0, ay = 0; for (const k in DIR) if (Kit.held[k]) { ax += DIR[k][0]; ay += DIR[k][1]; } const top = SPEED[own('speed')];
    if (ax || ay) { const l = Math.hypot(ax, ay); ax /= l; ay /= l; } else if (Kit.mouse.down && S.steer) { const dx = Kit.mouse.x + S.camX - S.x, dy = Kit.mouse.y + S.camY - S.y, l = Math.hypot(dx, dy); if (l > 10) { const k = Math.min(1, l / 46) / l; ax = dx * k; ay = dy * k; } }
    if (S.stun > 0) ax = ay = 0; const k = 1 - Math.exp(-dt * 4.5); S.vx = lerp(S.vx, ax * top, k); S.vy = lerp(S.vy, ay * top, k); S.go = Math.hypot(ax, ay);
    if (S.go > .15) { const a = Math.atan2(ay, ax); let q = a - S.aim; q = Math.atan2(Math.sin(q), Math.cos(q)); S.aim += q * (1 - Math.exp(-dt * 7)); if (Math.abs(ax) > .2) S.face = Math.sign(ax); }
    S.tilt = lerp(S.tilt, clamp(S.vy / top * .4, -.4, .4), k); let x = S.x + S.vx * dt, y = S.y + S.vy * dt; S.push = 0;
    for (const s of streams) if (x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h) { x += s.d * 42 * dt; S.push = s.d; }
    // Slide along rocks instead of getting stuck on them
    for (let n = 0; n < 5; n++) { let px = 0, py = 0; for (let i = 0; i < 12; i++) { const c = Math.cos(i * TAU / 12), q = Math.sin(i * TAU / 12); if (solid(x + c * 11, y + q * 11)) { px -= c; py -= q; } } if (!px && !py) break; const l = Math.hypot(px, py) || 1; x += px / l * 1.2; y += py / l * 1.2; const hit = S.vx * px / l + S.vy * py / l; if (hit < 0) { S.vx -= hit * px / l * .5; S.vy -= hit * py / l * .5; } }
    // Too dark to go on without a better light
    const z = ZONES.findIndex(o => o.need > lamp()); if (z > 0 && y > z * ZH - 14) { y = z * ZH - 14; S.vy = Math.min(S.vy, -46); this.once('dark', 3.5, () => { play('dark'); this.say('Too dark! You need headlight level ' + (ZONES[z].need + 1) + ' to go deeper.', 3.4); }); }
    if (solid(x, y)) { x = S.x; y = S.y; S.vx = S.vy = 0; if (solid(x, y) && S.safe) [x, y] = S.safe; } else S.safe = [x, y];
    if (y < 14) { y = 14; S.vy = Math.max(0, S.vy); } S.moved += Math.hypot(x - S.x, y - S.y); S.x = x; S.y = y;
    if (S.y > D().deep) D().deep = Math.round(S.y); if (S.go > .3 && Math.random() < dt * 9) S.bubbles.push([S.x - Math.cos(S.aim) * 18, S.y + 2, .6 + Math.random(), 1 + rand(3)]);
    if (!S.hello && !S.zone && S.y > 95) { S.hello = true; S.zoneT = 3; } const zn = zoneAt(S.y); if (zn !== S.zone) { S.zone = zn; this.playSong(); if (!S.seen[zn]) { S.seen[zn] = 1; S.zoneT = 3; Sound.fx('good'); } }
  },
  camera(dt) { const k = dt >= 1 ? 1 : 1 - Math.exp(-dt * 6); S.camX = lerp(S.camX, clamp(S.x + Math.cos(S.aim) * 24 - W / 2, 0, WIDE - W), k); S.camY = lerp(S.camY, clamp(S.y + Math.sin(S.aim) * 20 - H * .48, -92, BOTTOM - H), k); },
  sea(dt) {
    for (const b of S.bubbles) { b[1] -= 34 * dt; b[0] += Math.sin(S.t * 5 + b[1]) * 8 * dt; b[2] -= dt; } S.bubbles = S.bubbles.filter(b => b[2] > 0);
    for (const c of S.creatures) {
      if (Math.abs(c.y - S.y) > 500) continue; c.t += dt; c.run = Math.max(0, c.run - dt); const o = c.o, dx = c.x - S.x, dy = c.y - S.y, near = Math.hypot(dx, dy);
      if (o.shy && near < 74 && Math.hypot(S.vx, S.vy) > SPEED[own('speed')] * .62 && !c.run) { c.run = 1.6; c.d = Math.sign(dx) || 1; play('shy'); Kit.float(c.x - S.camX, c.y - S.camY - 18, 'Eek!', '#fff'); this.once('shy', 20, () => this.say('That one is shy. Drift up to it slowly.', 3)); }
      if (o.floor) continue; if (near < 38 && !solid(c.x + Math.sign(dx || 1) * (o.w / 2 + 4), c.y)) c.x += Math.sign(dx || 1) * 34 * dt; const sp = c.run ? 105 : o.big ? 14 : o.float ? 5 : 15 + o.w * .15, nx = c.x + c.d * sp * dt; if (solid(nx + c.d * (o.w / 2 + 3), c.y) || (!c.run && Math.abs(nx - c.hx) > (o.big ? 200 : 75) && Math.sign(nx - c.hx) === c.d)) c.d *= -1; else c.x = nx;
      const wy = c.hy + Math.sin(c.t * (o.float ? 1.1 : .8)) * (o.float ? 14 : 6); if (!solid(c.x, wy + Math.sign(wy - c.y) * o.h / 2)) c.y = wy;
      if (o.big && near < 260) this.once('whale', 14, () => play('whale'));
    }
    for (const u of S.urchins) { u.t += dt; const y = u.hy + Math.sin(u.t * .8) * 28; if (!solid(u.x, y + Math.sign(y - u.y) * 14)) u.y = y; if (S.stun <= 0 && Math.hypot(u.x - S.x, u.y - S.y) < 25) { const a = Math.atan2(S.y - u.y, S.x - u.x); S.vx = Math.cos(a) * 150; S.vy = Math.sin(a) * 150; S.stun = .5; S.air = Math.max(1, S.air - 5); play('bonk'); if (!CALM) Kit.shake = 4; Kit.float(S.x - S.camX, S.y - S.camY - 24, 'Bonk! -5 air', '#ffb0c0'); } }
  },
  /* ───────── Picking things up ───────── */
  grab(dt) {
    S.items = S.items.filter(o => {
      if (Math.abs(o.y - S.y) > 400) return true; o.t += dt; const lift = { chest: 12, clam: 12, tablet: 16 }[o.k] || 0, d = Math.hypot(o.x - S.x, o.y - lift - S.y), X = o.x - S.camX, Y = o.y - lift - S.camY, v = ZONES[o.z].v;
      if (o.k === 'coin') { if (d > 24) return true; this.pay(1 + o.z, o.x, o.y); S.got++; Sound.fx('coin', o.z); return false; }
      if (o.k === 'air') { if (d > 26) return true; const n = 8 + own('tank') * 2; S.air = Math.min(S.max, S.air + n); play('bubble'); Kit.float(X, Y, '+' + n + ' air', '#a8ecff'); Kit.burst(X, Y, 12, ['#dff8ff', '#7fd0f0'], { g: -60 }); S.tookAir = true; return false; }
      if (o.k === 'chest' && !o.open) { if (d > 27) return true; o.open = true; play('chest'); Kit.burst(X, Y, 24, ['#ffcf5e', '#fff', '#ff9ab0'], { up: 40 }); if (o.relic && !D().relics[o.relic.id]) { D().relics[o.relic.id] = 1; this.pay(v * 4, o.x, o.y - 26); S.news.push(o.relic.n); S.card = { relic: o.relic, t: 3 }; } else this.pay(v * 3, o.x, o.y - 26); return true; }
      if (o.k === 'clam' && !o.empty) { if (d > 26) return true; if (this.clamOpen(o)) { o.empty = true; Sound.fx('gem', 2); this.pay(v * 2, o.x, o.y - 24); Kit.burst(X, Y, 14, ['#fff', '#ffd0f0']); } else this.once('clam', 2.5, () => { Sound.fx('click'); this.say('The clam is closed. Wait for it to open!', 2); }); return true; }
      if (o.k === 'tablet') { this.once('hum', 4, () => { if (d < 300) play('sonar'); }); if (d > 30) return true; D().tablets.push(o.z); Kit.put(); Sound.fx('win'); this.tabletPage(o.z); return false; }
      return true;
    });
  },
  clamOpen: o => o.empty || o.t % 5 < 2.8,
  /* ───────── Bells, the city gate and the clues ───────── */
  places() {
    BELLS.forEach((b, z) => { if (!z || Math.hypot(b.x - S.x, b.y - S.y) > 36 || S.used[z]) return; S.used[z] = 1; S.air = S.max; play('bell'); Kit.burst(b.x - S.camX, b.y - S.camY, 26, ['#c0fff0', '#fff', '#7ff0e0'], { g: -30 }); if (!D().bells.includes(z)) { D().bells.push(z); D().start = z; Kit.put(); this.say('Air bell found! Your next dive can start here.', 4); } else this.say('Air tank full!', 2); });
    if (!D().gate) { const near = Math.hypot(GATE - S.x, WALL - 20 - S.y) < 56; if (near && !S.atGate) { S.atGate = true; this.gatePage(); } else if (!near && Math.hypot(GATE - S.x, WALL - 20 - S.y) > 90) S.atGate = false; }
    else if (!D().solved) {
      CLUES.forEach((c, i) => { if (!D().clues.includes(i) && Math.hypot(c.x - S.x, c.y - S.y) < 44) { D().clues.push(i); Kit.put(); Sound.fx('pick'); if (i === 0) S.atStand = true; this.letGo(); Kit.popup('Clue ' + D().clues.length + ' of 3', [pic(icon(c.icon), 72), el('p', {}, c.t), el('p', {}, D().clues.length < 3 ? 'Look around the city for more clues.' : 'That is every clue! Go back to the pearl stand and say who took it.')]); } });
      if (D().clues.length === 3 && Kit.state === 'play') { const d = Math.hypot(CLUES[0].x - S.x, CLUES[0].y - S.y); if (d < 44 && !S.atStand) { S.atStand = true; this.askWho(); } else if (d > 80) S.atStand = false; }
    }
  },
  tabletPage(z) { this.letGo(); const n = D().code[z]; Kit.popup('Stone tablet', [pic(icon('tablet'), 72), el('p', {}, '"' + STORY[z] + '"'), el('p', {}, 'On the back: sea bell number ' + (z + 1) + ' is the ' + SIGNS[n] + '.'), pic(icon('sign' + n), 56), el('p', {}, D().tablets.length + ' of 5 tablets found. You can read them again on the Mystery page.')]); },
  gatePage() {
    this.letGo(); const D0 = D(), rung = [], row = el('div', { className: 'row' }), msg = el('p', {}, D0.tablets.length === 5 ? 'Ring the five sea bells in the order from your tablets.' : 'Ring the bells in the right order. You have ' + D0.tablets.length + ' of 5 tablets. Each zone above hides one.');
    const hint = el('p', { className: 'how' }, 'Your tablets: ', ...D0.code.map((s, i) => (i + 1) + ' ' + (D0.tablets.includes(i) ? SIGNS[s] : '???') + (i < 4 ? ', ' : '')));
    const show = () => row.replaceChildren(...[0, 1, 2, 3, 4].map(i => rung[i] == null ? el('span', { className: 'big' }, '_') : pic(icon('sign' + rung[i]), 40))); show();
    const bells = el('div', { className: 'row' }, ...SIGNS.map((n, i) => el('button', { ariaLabel: 'Ring the ' + n + ' bell', style: 'padding:6px 4px;min-width:60px', onclick: () => {
      if (rung.length > 4) return; rung.push(i); chime(i); show(); if (rung.length < 5) return;
      if (rung.join() === D0.code.join()) { D0.gate = true; gateOpen = true; Kit.put(); msg.textContent = 'The bells sing together!'; setTimeout(() => { if (!gateOpen) return; Sound.fx('win'); Kit.popup('The gate opens!', [el('p', {}, 'The old stone doors slide apart. The city is dark and quiet inside.'), el('p', {}, 'Look for three clues. Who took the Moon Pearl?')]); }, 700); }
      else { msg.textContent = 'The bells go quiet. That was not the right order. Try again!'; setTimeout(() => { Sound.fx('bad'); rung.length = 0; show(); }, 600); }
    } }, pic(icon('sign' + i), 40), el('small', {}, n))));
    Kit.popup('The city gate', [msg, row, bells, hint]);
  },
  askWho() {
    this.letGo(); const msg = el('p', {}, 'Purple ink, eight rows of round marks, and a sleepy snore from a very big window.');
    Kit.popup('Who took the Moon Pearl?', [msg, el('div', { className: 'row' }, ...SUSPECTS.map(([id, no]) => { const o = find(id); return el('button', { onclick: () => { if (id !== 'octo') { Sound.fx('bad'); msg.textContent = no; } else this.solve(); } }, pic(seaArt(o), 66), el('small', {}, o.n)); }))]);
  },
  solve() {
    const d = D(); if (d.solved) return; d.solved = true; this.pay(400); Kit.put(); Sound.fx('win'); S.air = S.max; S.party = 6; this.addSea(find('octo'), { x: 590, y: 4180 }); this.playSong();
    Kit.popup('Mystery solved!', [pic(seaArt(find('octo')), 130), el('p', {}, 'It was the giant octopus! It is scared of the dark, so it borrowed the Moon Pearl as a night light. It is very sorry.'), el('p', {}, 'You give it a little lamp from your submarine. The pearl goes back on its stand, and the whole city glows again!'), el('p', { className: 'big' }, '+400 coins'), el('p', {}, 'Take a photo of your new friend. And listen for a song in the Jelly Drift...')]);
  },

  /* ───────── Floating home ───────── */
  goUp() { if (S.up) return; S.up = true; S.rise = 0; this.letGo(); play('rise'); S.target = null; },
  floating(dt) {
    S.rise = Math.min(1500, S.rise + dt * 620); S.y -= S.rise * dt * clamp((S.y + 40) / 500, .12, 1); S.x = lerp(S.x, 480, 1 - Math.exp(-dt * 1.4)); S.tilt = Math.sin(S.t * 2) * .1; S.vx = S.vy = 0; S.aim = lerp(S.aim, .2, dt); this.camera(dt * 4); for (const c of S.creatures) if (Math.abs(c.y - S.y) < 300) c.t += dt;
    if (Math.random() < dt * 20) S.bubbles.push([S.x + rand(40) - 20, S.y + 24, 1, 1 + rand(3)]); for (const b of S.bubbles) b[2] -= dt; S.bubbles = S.bubbles.filter(b => b[2] > 0);
    const z = zoneAt(S.y); if (z !== S.zone) S.zone = z; if (S.y <= 16) { S.y = 16; D().dives++; Kit.put(); S.bubbles = []; S.up = false; Sound.song = SONGS[0]; Kit.over('Back on the boat!', true); }
  },
  after(dt) { S.t += dt; S.y = 16 + Math.sin(S.t * 2) * 1.5; this.camera(dt); },
  overNote() { const list = [...new Set(S.news)]; return (list.length ? 'New: ' + list.slice(0, 4).join(', ') + (list.length > 4 ? ' and ' + (list.length - 4) + ' more' : '') + '. ' : '') + nextGoal(); },
  // Short hints for the first dive
  tip() {
    const d = D(); if (Kit.state !== 'play') return ''; if (S.toast) return S.toast.text; if (S.up) return ''; if (d.dives > 0) return '';
    if (S.moved < 70) return 'Hold where you want to swim, or use the arrow keys.'; if (!snapped()) return S.target ? (matchMedia('(pointer: coarse)').matches ? 'Tap the camera to take a photo!' : 'Press Space or tap the camera to take a photo!') : 'Swim down and look for an orange fish.';
    if (snapped() === 1 && S.snaps < 3) return 'Get close and wait for sparkles. That makes a 3 star photo!'; if (!S.got) return 'Grab coins, chests and pearls to buy upgrades.'; if (!S.tookAir && S.air < S.max * .7) return 'Touch a big bubble for more air.'; return '';
  },
  draw() { paint(); },
};
// What should the player do next? Shown after every dive.
function nextGoal() {
  const d = D(), l = lamp(), c = PARTS[0].cost[l]; if (d.solved) return snapped() < SEA.length ? 'The city glows! Can you fill your whole sea book?' : 'You have found every creature. What an explorer!';
  if (PARTS.some(p => p.cost[own(p.k)] <= d.coins)) return 'You can buy something new in the Workshop!'; if (c && !ZONES.slice(1).some(z => z.need > l)) return 'Keep exploring!';
  if (c) return 'Save up ' + (c - d.coins) + ' more coins for a brighter headlight.'; if (d.tablets.length < 5) return 'Look for the stone tablets. The Mystery page helps.'; return d.gate ? 'Find the clues in the sunken city.' : 'Ring the bells at the city gate.';
}

/* ───────── Pages: workshop, sea book, map and mystery ───────── */
// A list with roomy boxes, one or two next to each other
const wide = (...kids) => el('div', { className: 'list', style: 'grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr))' }, ...kids);
const tabs = (now, list, go) => el('div', { className: 'row' }, ...list.map(([k, n]) => el('button', { disabled: k === now, onclick: () => { Sound.fx('click'); go(k); } }, n)));
function shop(tab = 'parts') {
  const d = D(); fix(); const spend = (c, fn) => { if (d.coins < c) return; d.coins -= c; fn(); Kit.put(); Sound.fx('buy'); shop(tab); };
  const parts = () => PARTS.map(t => { const n = own(t.k), c = t.cost[n]; return el('div', { className: 'item' }, pic(icon(t.icon), 44), el('div', {}, el('b', {}, t.n + ' level\u00a0' + (n + 1)), t.k === 'light' && c != null && ZONES.find(z => z.need === n + 1) ? 'Opens the ' + ZONES.find(z => z.need === n + 1).n : t.t), el('button', { disabled: c == null || d.coins < c, onclick: () => spend(c, () => { d.tools[t.k] = n + 1; }) }, c == null ? 'Best one!' : c + ' coins')); });
  const paints = () => PAINTS.map(t => { const has = !t.cost || d.paints.includes(t.id), on = d.paint === t.id; return el('div', { className: 'item' }, pic(subArt(t.c, 0, own('tank')), 60), el('div', {}, el('b', {}, t.n)), el('button', { disabled: on || (!has && d.coins < t.cost), onclick: () => { if (has) { d.paint = t.id; Kit.put(); Sound.fx('good'); shop(tab); } else spend(t.cost, () => { d.paints.push(t.id); d.paint = t.id; }); } }, on ? 'Using it' : has ? 'Use it' : t.cost + ' coins')); });
  Kit.popup('Workshop', [el('p', {}, 'You have ' + d.coins + ' coins.'), tabs(tab, [['parts', 'Upgrades'], ['paint', 'Paint']], shop), wide(...(tab === 'parts' ? parts() : paints()))]);
}
function book(tab = 'sea') {
  const d = D(); fix(); const size = o => Math.min(72, Math.round(o.w * 1.6)), out = [];
  if (tab === 'sea') ZONES.forEach((Z, z) => { out.push(el('p', { style: 'color:var(--accent)' }, Z.n), wide(...SEA.filter(o => o.z === z).map(o => { const n = d.photos[o.id]; return el('div', { className: 'item' }, pic(n ? seaArt(o) : shade(o), size(o)), el('div', {}, el('b', {}, n ? o.n : '???'), n ? o.fact : o.secret || (o.shy ? 'It is shy. Swim up slowly.' : o.floor ? 'It walks on the rocks.' : 'It swims around here.'), n ? el('div', { title: n + ' of 3 stars', style: 'display:flex' }, ...[1, 2, 3].map(i => { const q = pic(icon('star'), 22); if (i > n) q.style.cssText = 'filter:grayscale(1);opacity:.35'; return q; })) : '')); }))); });
  else out.push(el('p', {}, 'Special treasures hide in chests.'), wide(...RELICS.map(r => { const n = d.relics[r.id], i = pic(relicArt(r), 48); if (!n) i.style.filter = 'brightness(.25)'; return el('div', { className: 'item' }, i, el('div', {}, el('b', {}, n ? r.n : '???'), ZONES[r.z].n)); })));
  Kit.popup('Sea book', [el('p', {}, snapped() + ' of ' + SEA.length + ' creatures. ' + RELICS.filter(r => d.relics[r.id]).length + ' of ' + RELICS.length + ' treasures.'), tabs(tab, [['sea', 'Creatures'], ['relics', 'Treasures']], book), ...out]);
}
function seaMap() {
  const d = D(); fix(); Kit.popup('Sea map', [el('p', {}, 'Find air bells to start your dive deeper. Your deepest dive is ' + d.deep + ' m.'), wide(...ZONES.map((Z, z) => {
    const has = !z || d.bells.includes(z), list = SEA.filter(o => o.z === z); return el('div', { className: 'item' }, pic(z ? bellArt(has ? 1 : 0) : boatArt(), z ? 44 : 60), el('div', {}, el('b', {}, has || d.deep > z * ZH ? Z.n : '???'), z * ZH + ' m. ' + list.filter(o => d.photos[o.id]).length + ' of ' + list.length + ' photos. ' + (z < 5 ? d.tablets.includes(z) ? 'Tablet found.' : 'A tablet is hiding here.' : d.solved ? 'The city glows!' : 'Something is wrong here.') + (Z.need > lamp() ? ' Needs headlight level ' + (Z.need + 1) + '.' : '')), el('button', { disabled: !has || d.start === z, onclick: () => { d.start = z; Kit.put(); Sound.fx('good'); seaMap(); } }, d.start === z ? 'Start here!' : has ? 'Pick' : 'No bell'));
  }))]);
}
function mystery() {
  const d = D(); fix(); const card = (i, name, text, dim) => el('div', { className: 'item' + (dim ? ' no' : '') }, pic(icon(i), 44), el('div', {}, el('b', {}, name), text));
  Kit.popup('The city mystery', [el('p', {}, d.solved ? 'Solved! The giant octopus borrowed the Moon Pearl because it was scared of the dark. Now it has its own little lamp.' : d.gate ? 'The gate is open. Find three clues in the city, then go to the pearl stand.' : 'A sunken city lies at the very bottom. Its lights went out long ago. Find a stone tablet in each zone above it to learn why.'),
    wide(...STORY.map((t, z) => d.tablets.includes(z) ? card('sign' + d.code[z], 'Bell ' + (z + 1) + ': ' + SIGNS[d.code[z]], t) : card('tablet', 'Bell ' + (z + 1) + ': ???', 'Hidden in the ' + (z && !d.bells.includes(z) ? 'dark below' : ZONES[z].n) + '. Listen for a hum.', true)), ...(d.gate ? CLUES.map((c, i) => d.clues.includes(i) ? card(c.icon, c.n, c.t) : card('lock', 'Clue: ???', 'Somewhere in the city.', true)) : []))]);
}
