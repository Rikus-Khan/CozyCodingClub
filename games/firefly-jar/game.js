'use strict';
/* Firefly Jar: scoop up glowing fireflies on a summer night. */
const BUGS = {
  sun: { n: 'Sunny', c: '#ffe66d', v: 1, sp: 34, odds: 40 }, leaf: { n: 'Leafy', c: '#9dff7a', v: 1, sp: 40, odds: 30 }, sky: { n: 'Bluebell', c: '#6fd8ff', v: 2, sp: 52, odds: 16 },
  rose: { n: 'Rosy', c: '#ff8fd0', v: 3, sp: 62, odds: 9 }, star: { n: 'Starlight', c: '#c9a0ff', v: 5, sp: 74, odds: 4 }, gold: { n: 'Golden', c: '#ffb52e', v: 10, sp: 95, odds: 2 },
};
const kindOf = () => { let n = rand(101); for (const k in BUGS) if ((n -= BUGS[k].odds) < 0) return k; return 'sun'; };
const bugArt = (k, f) => art('bug' + k + f, 18, 14, p => { const c = BUGS[k].c; for (const s of [-1, 1]) p.flat(9 + s * 4, f ? 4 : 6, 3.4, f ? 2.8 : 1.6, '#e8f0ffcc'); p.ball(9, 5.5, 2.4, 2.6, '#5a4668'); p.ball(9, 9.5, 2.8, 3, c, 1); p.flat(9, 9, 1.4, 1.4, '#fffef0'); }, true);
const mothArt = f => art('moth' + f, 26, 20, p => { for (const s of [-1, 1]) { p.poly([[13, 9], [13 + s * 11, f ? 2 : 7], [13 + s * 9, 12]], '#c2425e'); p.poly([[13, 10], [13 + s * 8, 12], [13 + s * 5, f ? 18 : 16]], '#8e2f50'); p.flat(13 + s * 7, f ? 7 : 9, 1.8, 1.8, '#ffb08a'); } p.ball(13, 10, 2.2, 5.5, '#4a2440'); p.dot(12, 3, '#ffb08a').dot(14, 3, '#ffb08a'); }, true);
const jarArt = () => art('jar', 34, 40, p => { p.g.globalAlpha = .25; p.rect(5, 9, 24, 27, '#cfeaff'); p.g.globalAlpha = 1; p.rect(4, 11, 2, 23, '#dff4ff').rect(28, 11, 2, 23, '#9dbfe0').rect(6, 35, 22, 2, '#dff4ff').rect(5, 34, 1, 2, '#dff4ff').rect(28, 34, 1, 2, '#9dbfe0').rect(6, 9, 22, 2, '#dff4ff'); p.g.globalAlpha = .7; p.rect(9, 14, 2, 14, '#fff').rect(9, 30, 2, 2, '#fff'); p.g.globalAlpha = 1; p.rect(6, 4, 22, 5, '#c98a56').rect(6, 4, 22, 2, '#edbb84').rect(6, 8, 22, 1, '#8a5a3c'); p.rect(4, 11, 26, 2, '#ff8fb8').ball(24, 13, 3, 2.4, '#ff6f9f', .3).ball(29, 13, 3, 2.4, '#ff6f9f', .3); });

const game = {
  id: 'firefly-jar', title: 'Firefly Jar', about: 'Catch glowing fireflies on a warm summer night. Can you find all six kinds?',
  how: 'Move the jar with your mouse, finger or arrow keys. Catch bugs quickly for combo points, and stay away from the red moths!',
  modes: [{ id: 'night', label: 'Summer night', note: '60 seconds' }, { id: 'calm', label: 'Calm', note: 'No timer and no moths' }],
  colors: { deep: '#0e1a34', panel: '#182a4c', line: '#3a5a8a', accent: '#ffe66d' }, place: 'forest',
  music: { step: .36, busy: .38, chords: [[48, 55, 64, 67], [45, 52, 60, 64], [41, 53, 60, 65], [43, 55, 59, 62]], scale: [67, 69, 72, 74, 76, 79, 81, 84] },
  menu: [{ label: 'My collection', go: () => collection() }],
  icon(p) { sky(p, ['#0e1a44', '#2c4a7c'], 0, 42, 42); p.rect(0, 36, 42, 6, '#24503f'); p.g.drawImage(jarArt(), 4, 0); for (const [x, y, c] of [[16, 18, '#ffe66d'], [23, 25, '#9dff7a'], [15, 29, '#ff8fd0']]) p.flat(x, y, 3.4, 3.4, mix(c, '#2c4a7c', .5)).flat(x, y, 2, 2, c); },
  init(mode) { S = { x: W / 2, y: H * .6, time: 60, bugs: [], jar: [], combo: 0, since: 9, best: 0, calm: mode === 'calm', hurt: 0 }; for (let i = 0; i < (tall() ? 12 : 15); i++) this.add(); if (!S.calm) for (let i = 0; i < 3; i++) this.add('moth'); },
  add(k = kindOf()) { let x, y, n = 0; do { x = 14 + rand(W - 28); y = 24 + rand(H - 70); } while (Math.hypot(x - S.x, y - S.y) < 70 && n++ < 30); S.bugs.push({ k, x, y, a: Math.random() * 6, p: Math.random() * 9, born: 0 }); },
  stats() { return [['stardust', Kit.score + ' points'], S.calm ? ['nature', S.jar.length + ' caught'] : ['clock', Math.ceil(S.time) + ' seconds'], S.combo > 1 ? ['', 'Combo x' + S.combo] : ['', '']]; },
  tap(x, y) { this.move(x, y); }, move(x, y) { S.tx = x; S.ty = y; },
  step(dt) {
    for (const k in DIR) if (Kit.held[k]) { S.tx = clamp((S.tx ?? S.x) + DIR[k][0] * 230 * dt, 10, W - 10); S.ty = clamp((S.ty ?? S.y) + DIR[k][1] * 230 * dt, 20, H - 20); }
    if (S.tx != null) { const k = 1 - Math.exp(-dt * 12); S.vx = (S.tx - S.x) * k; S.x += S.vx; S.y += (S.ty - S.y) * k; } S.x = clamp(S.x, 16, W - 16); S.y = clamp(S.y, 22, H - 20);
    if ((S.since += dt) > 1.6) S.combo = 0; S.hurt -= dt; this.after(dt); if (!S.calm && (S.time -= dt) <= 0) { S.time = 0; return Kit.over('The sun is coming up!', true); }
    for (const b of [...S.bugs]) {
      if (b.born < .5 || Math.abs(b.x - S.x) > 17 || Math.abs(b.y - S.y) > 20) continue;
      if (b.k === 'moth') { if (S.hurt > 0) continue; S.hurt = 1; S.time = Math.max(0, S.time - 3); S.combo = 0; Sound.fx('bad'); Kit.shake = 6; Kit.float(b.x, b.y - 10, '-3 seconds', '#ff8fa8'); S.bugs.splice(S.bugs.indexOf(b), 1); this.add('moth'); continue; }
      const q = BUGS[b.k]; S.combo++; S.since = 0; S.best = Math.max(S.best, S.combo); const v = q.v * Math.min(5, 1 + Math.floor(S.combo / 4)); Kit.score += v; Sound.fx('perfect', S.combo - 1); Kit.float(b.x, b.y - 12, '+' + v, q.c); Kit.burst(b.x, b.y, 12, [q.c, '#fff'], { g: -20, v: 50, life: 1 });
      const D = Kit.data; D.bugs = D.bugs || {}; if (!D.bugs[b.k]) Kit.float(W / 2, 50, 'New: ' + q.n + '!', q.c); D.bugs[b.k] = (D.bugs[b.k] || 0) + 1; if (S.jar.length % 5 === 0) Kit.put(); S.jar.push(b.k); S.bugs.splice(S.bugs.indexOf(b), 1); this.add();
    }
  },
  after(dt) { for (const b of S.bugs) { const sp = b.k === 'moth' ? 44 : BUGS[b.k].sp; b.born += dt; b.a += (Math.random() - .5) * 9 * dt; b.x += Math.cos(b.a) * sp * dt; b.y += Math.sin(b.a) * sp * dt + Math.sin(T * 3 + b.p) * 6 * dt; if (b.x < 10 || b.x > W - 10) { b.a = Math.PI - b.a; b.x = clamp(b.x, 10, W - 10); } if (b.y < 18 || b.y > H - 26) { b.a = -b.a; b.y = clamp(b.y, 18, H - 26); } } },
  overNote: () => 'You caught ' + S.jar.length + ' fireflies. Your longest combo was ' + S.best + '.',
  draw() {
    if (Kit.state === 'title') this.after(.016);
    const pond = H - (tall() ? 120 : 74);
    G.drawImage(art('bg', W, H, (p, r) => {
      sky(p, ['#0a1030', '#152458', '#2f4a86', '#5a7aa8'], 0, pond); stars(p, r, 120, pond * .8); bigMoon(p, W * .22, 46, 20); for (let i = 0; i < 16; i++) pine(p, i * W / 14 + r() * 16 - 10, pond + 4, 50 + r() * 50, '#1f3f5c');
      sky(p, ['#24508a', '#16305e', '#0f2148'], pond, H - pond); p.rect(0, pond, W, 2, '#5f8ab8'); for (let i = 0; i < 9; i++) p.rect(W * .22 - 16 + r() * 14, pond + 6 + i * 6, 12 + r() * 16, 2, '#ffedb888');
      for (let i = 0; i < 5; i++) { const x = r() * W, y = pond + 18 + r() * (H - pond - 50); p.flat(x, y, 12, 4, '#3f8a5c'); p.flat(x - 1, y - 1, 10, 3, '#5fb070'); if (i % 2) petals(p, x + 2, y - 4, 6, 3, 2, '#ffb0d0', '#ffe07a'); }
    }), 0, 0);
    for (let i = 0; i < 10; i++) { const x = (i * 61 + Math.sin(T * .6 + i) * 9) % W; G.globalAlpha = .3; box(x, pond + 10 + (i * 23) % (H - pond - 20), 14 + Math.sin(T + i) * 6, 1, '#a8d0f0'); G.globalAlpha = 1; }
    for (const b of S.bugs) { const f = Math.floor(T * 14 + b.p) % 2, a = Math.min(1, b.born * 2); if (b.k === 'moth') { glow(b.x, b.y, 22, '#ff4060', .4 * a); spr(mothArt(Math.floor(T * 8 + b.p) % 2), b.x, b.y, { a }); } else { const q = BUGS[b.k], l = .55 + Math.sin(T * 3 + b.p) * .35; glow(b.x, b.y + 2, b.k === 'gold' ? 40 : 26, q.c, l * a); if (b.y > pond - 60) glow(b.x, Math.min(H, pond + (pond - b.y) * .3 + 30), 16, q.c, l * .25); spr(bugArt(b.k, f), b.x, b.y, { a, flip: Math.cos(b.a) < 0 }); } }
    G.drawImage(art('reeds', W, 60, (p, r) => { for (let i = 0; i < W / 5; i++) { const x = r() * W, h = 14 + r() * 26, side = Math.abs(x / W - .5) * 2; if (r() > side + .35) continue; for (let k = 0; k < h * (.5 + side * .6); k++) p.rect(x + Math.sin(k / 14 + i) * 3, 60 - k, 2, 1, i % 3 ? '#14303a' : '#1d4444'); if (i % 9 === 0) p.ball(x + 2, 60 - h * (.5 + side * .6), 2, 5, '#5a3a3c'); } }), 0, H - 60);
    if (S.jar.length) glow(S.x, S.y + 4, 34 + Math.min(30, S.jar.length), '#ffe9a0', Math.min(.32, .1 + S.jar.length * .01));
    S.jar.slice(-12).forEach((k, i) => { const x = S.x + Math.sin(T * 1.7 + i * 2.4) * 8, y = S.y + 5 + Math.cos(T * 1.3 + i * 1.9) * 9; glow(x, y, 8, BUGS[k].c, .5); box(x - 1, y - 1, 2, 2, '#fffef0'); });
    if (!(S.hurt > 0 && Math.floor(T * 12) % 2)) spr(jarArt(), S.x, S.y, { rot: clamp((S.vx || 0) * .05, -.3, .3) });
  },
};
function collection() { const d = Kit.data.bugs || {}, n = Object.keys(BUGS).filter(k => d[k]).length; Kit.popup('My collection', [el('p', {}, 'You have found ' + n + ' of 6 kinds.'), el('div', { className: 'list' }, ...Object.entries(BUGS).map(([k, b]) => el('div', { className: 'item' + (d[k] ? '' : ' no') }, pic(d[k] ? bugArt(k, 1) : icon('lock'), 48), el('div', {}, el('b', {}, d[k] ? b.n + ' firefly' : '???'), d[k] ? 'Caught ' + d[k] + ', worth ' + b.v : b.v > 4 ? 'Very rare' : 'Not found yet'))))]); }
Kit.run(game);
