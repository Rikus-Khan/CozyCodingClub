'use strict';
/* Wolf Pack Parade: lead your pack through the snow. Every star brings another wolf. */
const Q = 30, FURS2 = ['#8f97b5', '#f4f0f6', '#a0694a', '#e8a0ac', '#7f9bd8', '#4b4561', '#8fcbb0', '#f0a050', '#c79bff', '#f5dfb8'], SCARF = ['#ff5f7e', '#4f9cff', '#ffcf5e', '#5fc87a', '#c77dff'];
const look = i => ({ animal: 'wolf', fur: FURS2[i % 10], scarf: SCARF[i % 5] });
const crown = () => art('crown', 16, 10, p => { p.poly([[2, 8], [1, 1], [5, 4], [8, 0], [11, 4], [15, 1], [14, 8]], '#ffd84f'); p.rect(2, 7, 12, 2, '#e0a030').dot(8, 4, '#ff5f7e'); }, true);

const game = {
  id: 'wolf-pack-parade', title: 'Wolf Pack Parade', about: 'Lead your pack through the snow. Every star you find brings another wolf into the line!',
  how: 'Steer with the arrow keys, or swipe the way you want to go. Don\'t bump into your own pack!',
  modes: [{ id: 'cozy', label: 'Cozy', note: 'Edges wrap around' }, { id: 'classic', label: 'Classic', note: 'Watch out for the edges and trees' }],
  colors: { deep: '#16284a', panel: '#22406e', line: '#5a86bc', accent: '#ffe066' }, place: 'wind',
  music: { step: .21, busy: .5, drum: true, chords: [[50, 57, 62, 66], [47, 59, 62, 66], [43, 59, 62, 67], [45, 57, 61, 64]], scale: [74, 76, 78, 81, 83, 86] },
  icon(p) { p.rect(0, 0, 42, 42, '#bcd4f0'); for (const [x, y] of [[4, 6], [34, 9], [8, 34], [30, 36], [22, 3]]) p.rect(x, y, 2, 2, '#fff'); p.g.drawImage(mini(look(4), 'right'), -3, 12); p.g.drawImage(mini(look(0), 'right'), 13, 10); p.g.drawImage(crown(), 21, 2); },
  init(mode) { const c = W / Q, r = H / Q, y = r >> 1; S = { c, r, wrap: mode !== 'classic', pack: [[4, y], [3, y], [2, y]], d: [1, 0], q: [], t: 0, k: 1, got: 0, trees: [], prints: [], go: false }; S.prev = S.pack.map(p => [...p]); this.star(); },
  free() { let p, n = 0; do p = [rand(S.c), rand(S.r)]; while (n++ < 400 && [...S.pack, ...S.trees, S.star || [-1, -1]].some(q => q[0] === p[0] && q[1] === p[1])); return p; },
  star() { S.star = this.free(); S.gold = S.got % 5 === 4; },
  stats() { return [['star', Kit.score + ' points'], ['pawprint', S.pack.length + ' wolves']]; },
  turn(d) { const l = S.q[S.q.length - 1] || S.d; S.go = true; if (d[0] * l[0] + d[1] * l[1] === 0 && S.q.length < 2) S.q.push(d); },
  key(k) { if (DIR[k]) this.turn(DIR[k]); }, act() { S.go = true; }, swipe(d) { this.turn(d); },
  pace: () => Math.max(.115, .235 - S.got * .0028),
  step(dt) {
    for (const f of S.prints) f.t -= dt; S.prints = S.prints.filter(f => f.t > 0); if (!S.go) return; S.t += dt; S.k = Math.min(1, S.t / this.pace()); if (S.t < this.pace()) return; S.t = 0; S.k = 0; S.d = S.q.shift() || S.d;
    const o = S.pack; let h = [o[0][0] + S.d[0], o[0][1] + S.d[1]]; if (S.wrap) h = [(h[0] + S.c) % S.c, (h[1] + S.r) % S.r]; const at = p => p[0] === h[0] && p[1] === h[1], ate = at(S.star), X = h[0] * Q + 15, Y = h[1] * Q + 15;
    const crash = msg => { S.k = 1; S.prev = S.pack.map(p => [...p]); Kit.shake = 8; Sound.fx('bad'); Kit.burst(o[0][0] * Q + 15, o[0][1] * Q + 10, 24, ['#fff', '#ffe066', '#cfe4ff'], { v: 110 }); Kit.over(msg); };
    if (h[0] < 0 || h[1] < 0 || h[0] >= S.c || h[1] >= S.r) return crash('Into the snowbank!'); if (S.trees.some(at)) return crash('Bonk! A pine tree.'); if ((ate ? o : o.slice(0, -1)).some(at)) return crash('Pack pile-up!');
    const t = o[o.length - 1]; S.prints.push({ x: t[0] * Q + 15, y: t[1] * Q + 24, t: 6 }); S.pack = [h, ...(ate ? o : o.slice(0, -1))]; S.prev = ate ? [...o, t] : o; Sound.fx('crunch');
    if (ate) { const v = S.gold ? 50 : 10; S.got++; Kit.score += v; Sound.fx(S.gold ? 'gem' : 'coin', Math.min(8, S.got)); Sound.fx('yip'); Kit.float(X, Y - 14, '+' + v); Kit.burst(X, Y, 18, ['#ffe066', '#fff', '#ffb52e'], { v: 90 }); if (!S.wrap && S.got % 4 === 0 && S.trees.length < 10) { let p; let n = 0; do p = this.free(); while (n++ < 60 && Math.abs(p[0] - h[0]) + Math.abs(p[1] - h[1]) < 5); S.trees.push(p); } if (S.pack.length >= S.c * S.r - S.trees.length - 1) return Kit.over('The biggest pack ever!', true); this.star(); }
  },
  overNote: () => 'Your pack had ' + S.pack.length + ' wolves.',
  draw() {
    G.drawImage(art('snow', W, H, (p, r) => { for (let y = 0; y < H; y += Q) for (let x = 0; x < W; x += Q) p.rect(x, y, Q, Q, (x + y) / Q % 2 ? '#c4d9f2' : '#cfe2f7'); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H; p.rect(x, y, 4 + r() * 6, 1, '#e8f3ff').rect(x + 1, y + 1, 4, 1, '#aec8e8'); } for (let i = 0; i < 26; i++) p.rect(r() * W, r() * H, 1, 1, '#ffffff'); }), 0, 0);
    for (const f of S.prints) { G.globalAlpha = Math.min(.5, f.t / 6); box(f.x - 5, f.y - 4, 3, 3, '#8fb0d8'); box(f.x + 2, f.y - 1, 3, 3, '#8fb0d8'); } G.globalAlpha = 1;
    if (Kit.mode === 'classic') { G.drawImage(art('edge', W, H, p => { for (let x = 0; x < W; x += 10) { p.ball(x + 5, 0, 7, 4, '#eaf4ff', .3); p.ball(x + 5, H, 7, 4, '#eaf4ff', .3); } for (let y = 0; y < H; y += 10) { p.ball(0, y + 5, 4, 7, '#eaf4ff', .3); p.ball(W, y + 5, 4, 7, '#eaf4ff', .3); } }), 0, 0); }
    const X = S.star[0] * Q + 15, Y = S.star[1] * Q + 14 + Math.sin(T * 4) * 2; G.globalAlpha = .25; box(X - 7, S.star[1] * Q + 25, 14, 3, '#2a4a7c'); G.globalAlpha = 1; glow(X, Y, S.gold ? 30 : 20, S.gold ? '#ffb52e' : '#8a7a30', .8); spr(icon('star'), X, Y, { s: S.gold ? 1.6 : 1.1 });
    const list = S.trees.map(([x, y]) => ({ y: y * Q, f: () => { spr(art('tree', 34, 44, p => pine(p, 17, 43, 42, '#3f8a78', true), true), x * Q + 15, y * Q + 8); } }));
    S.pack.forEach((p, i) => {
      const o = S.prev[i] || p, far = Math.abs(o[0] - p[0]) + Math.abs(o[1] - p[1]) > 1, k = far ? 1 : S.k, x = lerp(o[0], p[0], k) * Q + 15, y = lerp(o[1], p[1], k) * Q + 13; let d = [p[0] - o[0], p[1] - o[1]]; if (far) d = [-Math.sign(d[0]), -Math.sign(d[1])]; if (!d[0] && !d[1]) d = i ? [1, 0] : S.d;
      const face = Kit.state === 'over' ? 'front' : d[0] > 0 ? 'right' : d[0] < 0 ? 'left' : d[1] < 0 ? 'back' : 'front';
      list.push({ y, f: () => { G.globalAlpha = .2; box(x - 9, y + 12, 18, 4, '#1a3a6c'); G.globalAlpha = 1; const hop = S.go && Kit.state === 'play' ? Math.abs(Math.sin(T * 9 + i)) * 2 : 0; spr(mini(look(i), face, S.go && Kit.state === 'play' ? Math.floor(T * 8 + i) % 4 : 0), x, y - hop); if (!i) spr(crown(), x + (face === 'right' ? 2 : face === 'left' ? -2 : 0), y - 15 - hop); } });
    });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    for (let i = 0; i < 46; i++) { const s = 1 + i % 3; box((i * 73 + Math.sin(T * .7 + i) * 14 + T * 7 * s) % W, (i * 47 + T * 17 * s) % H, s > 2 ? 2 : 1, s > 2 ? 2 : 1, '#ffffff'); }
    if (Kit.state === 'play' && !S.go) label(tall() ? 'Swipe to start!' : 'Pick a way to go!', W / 2, H / 2 - 50, '#fff');
  },
};
Kit.run(game);
