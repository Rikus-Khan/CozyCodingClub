'use strict';
/* Gem Digger: dig down, collect gems, then buy better tools for the next trip. */
const Z = 30, DEEP = 50;                         // tile size, and how far down the treasure is
const GEMS = [
  { n: 'Amber', c: '#ffb03a', v: 5, d: 1 }, { n: 'Emerald', c: '#3fd888', v: 10, d: 5 }, { n: 'Sapphire', c: '#4f9cff', v: 20, d: 11 },
  { n: 'Amethyst', c: '#b56bff', v: 35, d: 18 }, { n: 'Ruby', c: '#ff4f6e', v: 55, d: 25 }, { n: 'Moonstone', c: '#dff4ff', v: 80, d: 32 },
];
const TOOLS = [
  { k: 'pick', n: 'Pickaxe', t: 'Stone costs less energy', icon: 'pickaxe', cost: [30, 80, 180, 350] },
  { k: 'bag', n: 'Snack bag', t: '10 more energy each trip', icon: 'berry', cost: [20, 50, 100, 200, 350, 550] },
  { k: 'lamp', n: 'Lantern', t: 'See farther in the dark', icon: 'lamp', cost: [25, 70, 160] },
];
ICONS.pickaxe = p => { for (let i = 0; i < 13; i++) p.rect(4 + i, 17 - i, 2, 2, i % 3 ? '#a87350' : '#8a5a3c'); p.poly([[4, 6], [10, 1], [18, 5], [19, 14], [15, 7], [10, 5]], '#c9d2e6'); p.poly([[10, 1], [18, 5], [15, 7], [10, 4]], '#f0f4ff'); };
ICONS.lamp = p => { p.rect(8, 1, 5, 2, '#c98a4a').rect(5, 4, 11, 2, '#c98a4a').rect(5, 16, 11, 3, '#c98a4a').rect(6, 6, 9, 10, '#ffe28a').rect(9, 8, 3, 6, '#fff6d0'); };
const gemArt = i => art('gem' + i, 22, 22, p => { const r = ramp(GEMS[i].c); p.poly([[6, 4], [15, 4], [19, 9], [10.5, 19], [2, 9]], r[2]); p.poly([[6, 4], [10, 4], [8, 9], [2, 9]], r[4]); p.poly([[10, 4], [15, 4], [13, 9], [8, 9]], r[3]); p.poly([[13, 9], [19, 9], [10.5, 19]], r[1]); p.rect(5, 6, 2, 2, '#fff'); }, true);
const tileArt = (k, v) => art('tile' + k + v, Z, Z, (p, r) => {
  for (let i = 0; i < v * 9; i++) r(); const c = { dirt: ['#9a6644', '#7d4f58', '#54487c'][v % 3], stone: '#7c86a8', hard: '#4a4470' }[k], q = ramp(c); p.rect(0, 0, Z, Z, q[2]);
  if (k === 'dirt') { for (let i = 0; i < 16; i++) p.rect(r() * 28, r() * 28, 2 + r() * 3, 2, q[r() < .5 ? 1 : 3]); p.rect(0, 0, Z, 2, q[3]).rect(0, Z - 2, Z, 2, q[1]); }
  else { p.rect(0, 0, Z, 3, q[4]).rect(0, 0, 3, Z, q[3]).rect(0, Z - 3, Z, 3, q[0]).rect(Z - 3, 0, 3, Z, q[1]); for (const [a, b] of [[6, 8], [16, 5], [11, 18], [20, 17]]) p.rect(a, b, 6, 4, q[3]).rect(a, b + 4, 6, 1, q[1]); if (k === 'hard') p.poly([[8, 4], [13, 14], [9, 25], [11, 14]], q[0]).poly([[20, 6], [18, 16], [24, 24], [20, 16]], '#8f7fe0'); }
});
const chest = () => art('chest', 30, 28, p => { p.rect(3, 12, 24, 13, '#a8623c').rect(3, 12, 24, 3, '#c98a56'); p.ball(15, 11, 12.5, 8, '#b86f44', .2); p.rect(2, 11, 26, 3, '#ffcf5e').rect(12, 10, 6, 8, '#ffe28a').rect(14, 13, 2, 3, '#6b4438'); p.rect(4, 4, 2, 21, '#ffcf5e').rect(24, 4, 2, 21, '#ffcf5e'); }, true);
const CAT = { animal: 'cat', fur: '#f0a050', scarf: '#4fb0d8' };
const own = k => (Kit.data.tools || {})[k] || 0;

const game = {
  id: 'gem-digger', title: 'Gem Digger', about: 'Dig deep, find gems and buy better tools. Can you reach the treasure at the bottom?',
  how: 'Tap next to your cat, or use the arrow keys, to dig that way. Dirt costs 1 energy and stone costs more. Berries give you 6 more.',
  colors: { deep: '#1d1424', panel: '#33223a', line: '#6b4a5c', accent: '#ffc861' }, place: 'cave',
  music: { step: .24, busy: .42, chords: [[43, 55, 58, 62], [39, 55, 58, 63], [46, 53, 58, 62], [41, 53, 57, 60]], scale: [67, 70, 72, 74, 77, 79, 82] },
  menu: [{ label: 'Tool shop', go: () => shop() }], repeat: true, bestText: b => b + ' coins in one trip',
  icon(p) { p.rect(0, 0, 42, 42, '#7d4f58'); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) p.g.drawImage(tileArt(x === y ? 'dirt' : 'stone', 0), x * 21, y * 21, 21, 21); p.g.drawImage(gemArt(2), 4, 4, 34, 34); },
  init() {
    const cols = Math.floor(W / Z); S = { cols, x: cols >> 1, y: 0, fx: cols >> 1, fy: 0, cam: 0, map: [], wait: 0, face: 'front', max: 40 + own('bag') * 10, got: 0, found: 0 }; S.e = S.max;
    for (let y = 0; y <= DEEP + 1; y++) S.map.push(Array.from({ length: cols }, () => {
      if (!y) return null; if (y > DEEP) return { k: 'end' }; const r = Math.random(), can = GEMS.map((g, i) => i).filter(i => y >= GEMS[i].d && y < GEMS[i].d + 19);
      const t = { k: r < Math.min(.34, y * .016) ? 'stone' : y > 20 && r < .5 ? 'hard' : 'dirt', v: Math.min(2, Math.floor(y / 14)) }; if (t.k !== 'dirt') t.v = 0;
      const q = Math.random(); if (q < .13) t.gem = Math.random() < .35 ? can[can.length - 1] : pick(can); else if (q < .185) t.berry = true; return t;
    }));
    S.map[DEEP][rand(cols)] = { k: 'chest' };
  },
  stats() { return [['bolt', S.e], ['coin', Kit.data.coins || 0], ['flag', 'Depth ' + S.y + ' of ' + DEEP]]; },
  cost: t => !t ? 0 : t.k === 'stone' ? Math.max(1, 3 - own('pick')) : t.k === 'hard' ? Math.max(1, 6 - own('pick')) : 1,
  key(k) { if (DIR[k]) this.go(DIR[k]); },
  tap(x, y) { const dx = x - (S.fx * Z + this.left() + Z / 2), dy = y - this.py(S.fy) - Z / 2; if (Math.hypot(dx, dy) < 10) return; this.go(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]); },
  left: () => Math.floor((W - S.cols * Z) / 2), py: y => Math.round(y * Z - S.cam + 100),
  go(d) {
    if (S.wait > 0) return; const x = S.x + d[0], y = S.y + d[1]; if (x < 0 || x >= S.cols || y < 0 || y > DEEP) return; const t = S.map[y][x], X = this.left() + x * Z + 15, Y = this.py(y) + 15;
    S.wait = .12; S.face = d[0] < 0 ? 'left' : d[0] ? 'right' : d[1] < 0 ? 'back' : 'front'; S.e -= this.cost(t); S.x = x; S.y = y; S.map[y][x] = null;
    if (!t) Sound.fx('step'); else { Sound.fx(t.k === 'dirt' ? 'dig' : 'stone'); Kit.burst(X, Y, 10, t.k === 'dirt' ? ['#9a6644', '#6e4434', '#c08a5e'] : ['#7c86a8', '#c9d2e6', '#4a4470'], { v: 70, g: 260 }); if (t.k !== 'dirt') Kit.shake = 3; }
    if (t && t.gem != null) { const g = GEMS[t.gem]; this.pay(g.v); S.found++; Kit.data.gems = Kit.data.gems || {}; Kit.data.gems[t.gem] = (Kit.data.gems[t.gem] || 0) + 1; Sound.fx('gem', t.gem); Kit.float(X, Y - 10, '+' + g.v, g.c); Kit.burst(X, Y, 16, [g.c, '#fff'], { v: 100 }); }
    if (t && t.berry) { S.e = S.e + 6; Sound.fx('pick'); Kit.float(X, Y - 10, '+6 energy', '#9fb0ff'); }
    if (y > (Kit.data.deep || 0)) Kit.data.deep = y;
    if (t && t.k === 'chest') { this.pay(500); Kit.data.chests = (Kit.data.chests || 0) + 1; Kit.burst(X, Y, 60, ['#ffcf5e', '#fff', '#ff6f96', '#4f9cff'], { v: 170, life: 1.4 }); return Kit.over('You found the treasure!', true); }
    if (S.e <= 0) { S.e = 0; Kit.over('Time for a nap!'); }
  },
  pay(v) { Kit.score += v; Kit.data.coins = (Kit.data.coins || 0) + v; },
  overNote: () => 'You found ' + S.found + (S.found === 1 ? ' gem' : ' gems') + '. Your deepest dig is ' + (Kit.data.deep || 0) + '. Spend your coins in the tool shop!',
  step(dt) { S.wait -= dt; this.after(dt); if (Kit.mouse.down && S.wait < -.12) this.tap(Kit.mouse.x, Kit.mouse.y); },
  after(dt) { const k = 1 - Math.exp(-dt * 16); S.fx = lerp(S.fx, S.x, k); S.fy = lerp(S.fy, S.y, k); S.cam = lerp(S.cam, Math.max(0, S.fy * Z - H * .32 + 40), 1 - Math.exp(-dt * 7)); },
  draw() {
    const L = this.left(), top = this.py(1); box(0, 0, W, H, '#1a1222');
    if (top > 0) { G.drawImage(art('sky', W, 130, (p, r) => { sky(p, ['#2c2a66', '#7a4f94', '#f0906e', '#ffd08a'], 0, 130); stars(p, r, 40, 50); for (let i = 0; i < 9; i++) pine(p, i * W / 8 + r() * 20, 130, 40 + r() * 34, '#3f4a6e'); }), 0, top - 130);
      G.drawImage(art('camp', 90, 60, p => { p.poly([[30, 6], [58, 56], [2, 56]], '#e07a5e'); p.poly([[30, 6], [36, 56], [2, 56]], '#f4a27e'); p.poly([[30, 20], [38, 56], [22, 56]], '#5c2f44'); p.rect(66, 48, 18, 3, '#8a5a3c'); p.poly([[75, 28], [82, 48], [68, 48]], '#ff9a3c'); p.poly([[75, 36], [79, 48], [71, 48]], '#ffe28a'); }, true), 12, top - 58); glow(87, top - 18, 34 + Math.sin(T * 9) * 3, '#ff9a3c', .7);
      G.drawImage(art('turf', W, 12, (p, r) => { p.rect(0, 4, W, 5, '#5fae5e').rect(0, 9, W, 2, '#3f7d4a'); grass(p, r, 6, W, 120, '#6fbf5c'); }), 0, top - 5); }
    for (let y = Math.max(1, Math.floor((S.cam - 100) / Z)); y <= DEEP + 1 && this.py(y) < H; y++) for (let x = -1; x <= S.cols; x++) {
      const X = L + x * Z, Y = this.py(y), t = x < 0 || x >= S.cols ? { k: 'end' } : S.map[y][x]; if (!t) { box(X, Y, Z, Z, ['#3a2634', '#33243c', '#282042'][Math.min(2, Math.floor(y / 14))]); box(X + (x * 7 + y * 5) % 22, Y + (x * 11 + y * 3) % 24, 4, 2, '#ffffff10'); continue; }
      if (t.k === 'end') { G.drawImage(tileArt('hard', 0), X, Y); box(X, Y, Z, Z, '#0008'); continue; } if (t.k === 'chest') { box(X, Y, Z, Z, '#282042'); G.drawImage(chest(), X, Y + 1); continue; }
      G.drawImage(tileArt(t.k, t.v), X, Y); if (t.gem != null) { G.drawImage(gemArt(t.gem), X + 4, Y + 4); if ((T * 1.3 + x * .7 + y * .4) % 3 < .12) box(X + 9, Y + 8, 3, 3, '#fff'); } if (t.berry) G.drawImage(icon('berry'), X + 4, Y + 4);
    }
    const X = L + S.fx * Z + 15, Y = this.py(S.fy) + 15, light = 74 + own('lamp') * 26 + Math.sin(T * 7) * 2, deep = clamp((S.cam - 10) / 160, 0, .93);
    spr(mini(CAT, S.face, S.wait > 0 ? 1 + rand(3) : 0), X, Y); spr(art('hat', 20, 10, p => { p.ball(10, 7, 7, 5, '#ffcf5e', .2); p.rect(2, 7, 16, 2, '#d99a34'); p.flat(10, 4, 2, 2, '#fff8d8'); }, true), X, Y - 11);
    if (deep > 0) { const lights = [[X, Y, light]]; S.map.forEach((row, y) => row.forEach((t, x) => { const Q = this.py(y); if (t && (t.gem != null || t.k === 'chest') && Q > -30 && Q < H + 30) lights.push([L + x * Z + 15, Q + 15, t.k === 'chest' ? 70 : 20, .55]); })); if (top > -60) lights.push([W / 2, top - 60, W * .7]); G.globalAlpha = deep; darkness('#0d0816', lights); G.globalAlpha = 1; }
    glow(X, Y - 12, 30, '#ffdf8a', .12); if (Kit.state === 'play' && S.e <= 8) label('Low energy!', W / 2, 14, Math.floor(T * 3) % 2 ? '#ff8fa8' : '#fff');
  },
};
function shop() {
  const D = Kit.data; D.coins = D.coins || 0; D.tools = D.tools || {};
  Kit.popup('Tool shop', [el('p', {}, 'You have ' + D.coins + ' coins.'), el('div', { className: 'list' }, ...TOOLS.map(t => {
    const n = own(t.k), c = t.cost[n]; return el('div', { className: 'item' }, pic(icon(t.icon), 44), el('div', {}, el('b', {}, t.n + ' level ' + (n + 1)), t.t), el('button', { disabled: c == null || D.coins < c, onclick: () => { D.coins -= c; D.tools[t.k] = n + 1; Kit.put(); Sound.fx('buy'); shop(); } }, c == null ? 'Best one!' : c + ' coins'));
  })), el('p', {}, 'Gems you have found'), el('div', { className: 'list' }, ...GEMS.map((g, i) => { const n = (D.gems || {})[i] || 0; return el('div', { className: 'item' + (n ? '' : ' no') }, pic(gemArt(i), 44), el('div', {}, el('b', {}, n ? g.n : '???'), n ? 'Found ' + n + ', worth ' + g.v : 'Look around depth ' + g.d)); }))]);
}
Kit.run(game);
