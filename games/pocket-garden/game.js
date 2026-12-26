'use strict';
/* Pocket Garden: plant, water and pick flowers. The garden is saved, and it keeps growing while you are away. */
const SEEDS = [
  { n: 'Daisy', cost: 0, pay: 4, s: 5, open: 0, c: '#ffffff', mid: '#ffd45e', shape: 'daisy' }, { n: 'Tulip', cost: 4, pay: 13, s: 9, open: 4, c: '#ff6f96', shape: 'tulip' }, { n: 'Bluebell', cost: 10, pay: 28, s: 15, open: 12, c: '#7f9bff', shape: 'bell' },
  { n: 'Sunflower', cost: 22, pay: 60, s: 25, open: 24, c: '#ffc93a', mid: '#7a4a30', shape: 'sun' }, { n: 'Rose', cost: 45, pay: 120, s: 40, open: 40, c: '#e8405e', shape: 'rose' }, { n: 'Moonflower', cost: 90, pay: 260, s: 70, open: 60, c: '#d8c8ff', mid: '#fff3a8', shape: 'moon' },
];
const PLOT_COST = [0, 0, 0, 0, 25, 50, 90, 150, 240, 360, 520, 750];
// Steps: 1 thirsty seed, 2 growing, 3 thirsty sprout, 4 growing, 5 blooming
const plantArt = (k, s) => art('plant' + k + s, 40, 46, p => {
  const q = SEEDS[k], g = '#4fb56a', x = 20; if (s < 3) { p.ball(x, 40, 4, 2.6, '#c98a56', .3); if (s === 2) { p.rect(x, 33, 2, 6, g); leafShape(p, x + 1, 34, .45, -.3, g); } return; }
  const h = s === 3 ? 12 : s === 4 ? 19 : 25; for (let i = 0; i < h; i++) p.rect(x + Math.sin(i / 7) * 1.2, 41 - i, 2, 1, i % 4 ? '#3f9a58' : '#5cc474'); leafShape(p, x, 37, -.9, -.45, g); leafShape(p, x + 1, 35, .9, -.5, '#6fcf7c'); if (s === 3) return; if (s === 4) { p.ball(x + 1, 41 - h, 3.6, 4.6, mix(q.c, '#7fdc8a', .45), .5); return; }
  const y = 41 - h, c = q.c, r = ramp(c);
  if (q.shape === 'daisy') petals(p, x + 1, y, 9, 6.5, 3.2, c, q.mid); if (q.shape === 'sun') { petals(p, x + 1, y, 12, 9, 3.6, c, q.mid); p.ball(x + 1, y, 6, 6, q.mid, .4); for (let i = 0; i < 8; i++) p.dot(x - 2 + i % 3 * 3, y - 3 + Math.floor(i / 3) * 3, '#c98a4a'); }
  if (q.shape === 'tulip') { p.ball(x + 1, y, 7, 8, c); p.poly([[x - 6, y - 1], [x - 6, y - 10], [x - 1, y - 4], [x + 1, y - 11], [x + 4, y - 4], [x + 8, y - 10], [x + 8, y - 1]], r[2]); p.rect(x - 4, y - 5, 2, 8, r[4]); }
  if (q.shape === 'bell') for (const [a, b] of [[-7, 2], [0, -6], [8, 0]]) { p.rect(x + Math.min(a, 0), y + b - 5, Math.abs(a) + 2, 1, '#3f9a58'); p.ball(x + 1 + a, y + b, 4, 5, c, .3); p.poly([[x - 4 + a, y + b + 7], [x + 1 + a, y + b], [x + 6 + a, y + b + 7]], r[3]); }
  if (q.shape === 'rose') { p.ball(x + 1, y - 1, 8.5, 8, c); p.ball(x, y - 2, 5.5, 5, r[1], .6); p.ball(x, y - 3, 3.4, 3, c, 1); p.dot(x, y - 3, r[0]).dot(x + 1, y - 2, r[0]); }
  if (q.shape === 'moon') { petals(p, x + 1, y, 6, 7, 4.6, c, q.mid); petals(p, x + 1, y, 6, 3.4, 2.4, '#ffffff', q.mid); }
}, true);
const can = () => art('can', 34, 28, p => { p.ball(15, 17, 8, 8, '#5fa8e0'); p.rect(7, 11, 16, 9, '#5fa8e0').rect(7, 11, 16, 2, '#a8d8ff'); p.poly([[21, 18], [31, 8], [33, 10], [23, 22]], '#4a88c0'); p.rect(28, 6, 5, 4, '#a8d8ff'); for (let i = 0; i < 9; i++) p.rect(3 + Math.sin(i / 8 * Math.PI) * -2, 10 + i, 2, 1, '#4a88c0'); }, true);

const game = {
  id: 'pocket-garden', title: 'Pocket Garden', about: 'Grow a cozy little garden. It is saved, so your flowers will be waiting when you come back!',
  how: 'Pick a seed, then tap a plot to plant it. Tap water drops to water, and tap flowers to pick them for coins. You can drag across plots too.',
  modes: [{ id: 'play', label: 'Go to my garden', note: 'Nothing ever wilts' }], colors: { deep: '#1f3d33', panel: '#2c5444', line: '#5a9470', accent: '#ffe07a' }, place: 'birds',
  music: { step: .3, busy: .48, chords: [[48, 55, 64, 67], [53, 57, 60, 65], [45, 57, 60, 64], [43, 55, 59, 62]], scale: [72, 74, 76, 79, 81, 84, 86] },
  menu: [{ label: 'Flower book', go: () => book() }],
  icon(p) { sky(p, ['#8fd8f0', '#d8f4e0'], 0, 42, 42); p.rect(0, 33, 42, 9, '#5fae5e').rect(0, 33, 42, 2, '#8fd07a'); p.g.drawImage(plantArt(0, 5), -8, -6); p.g.drawImage(plantArt(1, 5), 10, -6); p.g.drawImage(plantArt(3, 5), 1, -2); },
  init() {
    const D = Kit.data, up = tall(); if (!D.plots) Object.assign(D, { plots: PLOT_COST.map((c, i) => ({ on: i < 4, k: 0, s: 0, t: 0 })), coins: 10, picked: {}, seed: 0 });
    const c = up ? 3 : 6, z = up ? 76 : 66, L = Math.round((W - c * z) / 2), Y = up ? 104 : 72; S = { z, c, cur: 0, hop: [], fly: [], can: null, spots: D.plots.map((_, i) => [L + i % c * z + z / 2, Y + Math.floor(i / c) * z + z / 2]), trayY: H - 46, trayW: Math.floor((W - 8) / 6) };
    for (let i = 0; i < 4; i++) S.fly.push({ x: rand(W), y: 60 + rand(H - 140), a: rand(6), c: pick(['#ffb0d4', '#ffe07a', '#a8c8ff', '#ffffff']) });
  },
  total: () => Object.values(Kit.data.picked).reduce((a, b) => a + b, 0),
  stats() { return [['coin', Kit.data.coins + ' coins'], ['flower', this.total() + ' picked']]; },
  use(i, drag) {
    const D = Kit.data, p = D.plots[i]; if (!p) return; const [x, y] = S.spots[i];
    if (!p.on) { if (drag) return; const c = PLOT_COST[i]; if (D.coins < c) { Kit.float(x, y, 'Costs ' + c, '#fff'); return Sound.fx('step'); } D.coins -= c; p.on = true; Sound.fx('buy'); Kit.float(x, y, 'New plot!'); Kit.burst(x, y, 24, ['#a8623c', '#8fd07a', '#ffe07a'], { v: 90 }); return Kit.put(); }
    const q = SEEDS[p.k];
    if (!p.s) { const s = SEEDS[D.seed]; if (D.coins < s.cost) { if (!drag) { Kit.float(x, y, 'Need ' + s.cost + ' coins', '#fff'); Sound.fx('step'); } return; } D.coins -= s.cost; p.k = D.seed; p.s = 1; Sound.fx('plant'); Kit.burst(x, y + 12, 8, ['#8a5a3c', '#c98a56']); }
    else if (p.s === 1 || p.s === 3) { p.s++; p.t = Date.now() + q.s * 1000; Sound.fx('water'); S.can = { x, y: y - 26, t: .6 }; Kit.burst(x + 8, y - 8, 14, ['#8fd8ff', '#dff4ff'], { v: 35, g: 260 }); }
    else if (p.s === 5) { D.coins += q.pay; Kit.score += q.pay; const was = this.total(); D.picked[p.k] = (D.picked[p.k] || 0) + 1; p.s = 0; Sound.fx('pick'); Kit.float(x, y - 16, '+' + q.pay); Kit.burst(x, y - 8, 16, [q.c, q.mid || '#fff', '#8fd07a'], { v: 80 }); const n = SEEDS.find(s => s.open === was + 1); if (n) { Kit.float(W / 2, H - 70, 'New seed: ' + n.n + '!', '#fff'); Sound.fx('good'); } }
    else return; S.hop[i] = 1; Kit.put();
  },
  at(x, y) { return S.spots.findIndex(([a, b]) => Math.abs(a - x) < S.z / 2 - 2 && Math.abs(b - y) < S.z / 2 - 2); },
  tap(x, y) { S.show = false; if (y > S.trayY) return this.choose(Math.floor((x - 4) / S.trayW)); S.last = this.at(x, y); if (S.last >= 0) this.use(S.last); },
  move(x, y) { if (!Kit.mouse.down || y > S.trayY) return; const i = this.at(x, y); if (i >= 0 && i !== S.last) { S.last = i; this.use(i, true); } },
  choose(i) { const s = SEEDS[i]; if (!s) return; if (this.total() < s.open) { Kit.float(4 + i * S.trayW + S.trayW / 2, S.trayY - 8, 'Pick ' + (s.open - this.total()) + ' more', '#fff'); return Sound.fx('step'); } Kit.data.seed = i; Sound.fx('click'); },
  key(k) { const d = DIR[k]; if (d) { S.show = true; const r = 12 / S.c; S.cur = (S.cur % S.c + d[0] + S.c) % S.c + (Math.floor(S.cur / S.c) + d[1] + r) % r * S.c; Sound.fx('step'); } else if ('123456'.includes(k)) this.choose(+k - 1); }, act(tap) { if (!tap) { S.show = true; this.use(S.cur); } },
  step(dt) { this.grow(); S.hop = S.hop.map(h => Math.max(0, (h || 0) - dt * 3)); if (S.can && (S.can.t -= dt) <= 0) S.can = null; },
  grow() { for (const p of Kit.data.plots) if ((p.s === 2 || p.s === 4) && Date.now() >= p.t) { p.s++; if (Kit.state === 'play') { Sound.fx(p.s === 5 ? 'coin' : 'click'); S.hop[Kit.data.plots.indexOf(p)] = 1; Kit.put(); } } },
  draw() {
    const D = Kit.data, up = tall(); if (Kit.state === 'title') this.grow();
    G.drawImage(art('bg', W, H, (p, r) => {
      const h = up ? 92 : 62; sky(p, ['#6fc0ec', '#b0e4f4', '#f4f8dc'], 0, h); p.ball(W * .86, 24, 13, 13, '#ffe58a', .8); for (const [x, y, s] of [[.15, 18, 1], [.5, 28, .8], [.68, 14, .6]]) for (const [a, b, q] of [[-12, 2, 8], [0, -2, 11], [13, 2, 8]]) p.ball(W * x + a * s, y + b * s, q * s * 1.4, q * s * .8, '#ffffff', .8);
      for (let i = 0; i < 7; i++) p.ball(i * W / 6, h + 8, W / 7, 24, '#7fc47a'); for (let i = 0; i < 10; i++) p.ball(r() * W, h - 2, 7 + r() * 6, 9, '#5fa868'); for (let x = 2; x < W; x += 12) p.rect(x, h - 12, 8, 18, '#fff4e0').poly([[x, h - 12], [x + 4, h - 17], [x + 8, h - 12]], '#fff4e0').rect(x + 7, h - 12, 1, 18, '#d8c4a8'); p.rect(0, h - 6, W, 3, '#f0dcc0').rect(0, h + 1, W, 3, '#f0dcc0');
      p.rect(0, h + 5, W, H, '#5fae5e'); for (let y = h + 5; y < H; y += 12) for (let x = y / 12 % 2 * 12; x < W; x += 24) p.rect(x, y, 12, 12, '#66b664'); for (let i = 0; i < 90; i++) { const x = r() * W, y = h + 10 + r() * (H - h); p.rect(x, y, 1, 3, '#8fd07a').rect(x + 2, y + 1, 1, 2, '#4a9450'); } for (let i = 0; i < 14; i++) petals(p, r() * W, h + 14 + r() * (H - h - 60), 4, 2, 1.4, pick(['#ffffff', '#ffd0e4', '#fff0a8']), '#ffd45e');
    }), 0, 0);
    D.plots.forEach((p, i) => {
      const [x, y] = S.spots[i], z = S.z - 8, hop = S.hop[i] || 0; G.globalAlpha = p.on ? 1 : .55; spr(art('plot' + p.on, z, z, (q, r) => { q.rect(1, 0, z - 2, z, '#6b4030').rect(0, 1, z, z - 2, '#6b4030').rect(2, 1, z - 4, z - 5, '#b57a50').rect(5, 5, z - 10, z - 12, '#7d4c38'); for (let k = 0; k < 4; k++) q.rect(6, 9 + k * (z - 14) / 4, z - 12, 3, '#6b3f30').rect(6, 12 + k * (z - 14) / 4, z - 12, 1, '#96604a'); for (let k = 0; k < 14; k++) q.rect(6 + r() * (z - 14), 6 + r() * (z - 14), 2, 1, '#a87052'); }), x, y); G.globalAlpha = 1;
      if (S.show && S.cur === i && Kit.state === 'play') { G.strokeStyle = '#ffe07a'; G.lineWidth = 2; G.strokeRect(x - z / 2 - 1, y - z / 2 - 1, z + 2, z + 2); }
      if (!p.on) { spr(icon('coin'), x, y - 8); label(String(PLOT_COST[i]), x, y + 12); return; } if (!p.s) return;
      if (p.s === 5) glow(x, y - 12, 30, SEEDS[p.k].c, .25 + Math.sin(T * 3 + i) * .1); spr(plantArt(p.k, p.s), x, y - 5 + (up ? 2 : 0), { rot: Math.sin(T * 1.6 + i) * .04, sy: 1 + Math.sin(hop * Math.PI) * .22 });
      if (p.s === 1 || p.s === 3) spr(icon('dew'), x + z / 2 - 10, y - z / 2 + 10 + Math.sin(T * 5 + i) * 2); if (p.s === 2 || p.s === 4) { const f = clamp(1 - (p.t - Date.now()) / 1000 / SEEDS[p.k].s, 0, 1); box(x - 17, y + z / 2 - 9, 34, 5, '#3a2030'); box(x - 16, y + z / 2 - 8, 32 * f, 3, '#8fe07a'); }
    });
    S.fly.forEach((b, i) => { b.a += (Math.random() - .5) * .3; b.x = (b.x + Math.cos(b.a) * .4 + W) % W; b.y = clamp(b.y + Math.sin(b.a) * .35, 50, H - 60); const w = Math.abs(Math.sin(T * 9 + i)) * 4 + 1; box(b.x - w, b.y - 3, w, 4, b.c); box(b.x + 1, b.y - 3, w, 4, b.c); box(b.x - w + 1, b.y + 1, w - 1, 2, b.c); box(b.x + 1, b.y + 1, w - 1, 2, b.c); box(b.x, b.y - 3, 1, 6, '#3a2a4c'); });
    if (S.can) spr(can(), S.can.x - 8, S.can.y, { rot: .5 });
    box(0, S.trayY, W, 46, '#6b4030'); box(0, S.trayY, W, 3, '#b57a50'); const n = this.total();
    SEEDS.forEach((s, i) => { const x = 4 + i * S.trayW, w = S.trayW - 3, open = n >= s.open, on = D.seed === i; box(x, S.trayY + 5, w, 38, on ? '#ffe07a' : '#4a2a2c'); box(x + 2, S.trayY + 7, w - 4, 34, on ? '#a8784a' : open ? '#8a5a44' : '#5a3a3c'); if (open) { G.save(); G.beginPath(); G.rect(x + 2, S.trayY + 7, w - 4, 34); G.clip(); G.drawImage(plantArt(i, 5), Math.round(x + w / 2 - 21), S.trayY + 2); G.restore(); label(s.cost ? String(s.cost) : 'Free', x + w / 2, S.trayY + 36); } else spr(icon('lock'), x + w / 2, S.trayY + 23); });
  },
};
function book() { const d = Kit.data.picked || {}; Kit.popup('Flower book', [el('div', { className: 'list' }, ...SEEDS.map((s, i) => el('div', { className: 'item' + (d[i] ? '' : ' no') }, pic(d[i] ? plantArt(i, 5) : icon('lock'), 48), el('div', {}, el('b', {}, d[i] ? s.n : '???'), d[i] ? 'Picked ' + d[i] + '. Sells for ' + s.pay : s.open ? 'Seeds open after ' + s.open + ' flowers' : 'Pick one to see it here'))))]); }
Kit.run(game);
