'use strict';
/* Lantern Maze: explore a dark hedge maze, find the key, and reach the campfire. */
const M = 28, HERO = { animal: 'fox', fur: '#ee7f3e', scarf: '#5fc87a' };
const fire = f => art('fire' + f, 30, 34, p => { p.rect(4, 27, 22, 4, '#8a5a3c').rect(6, 25, 18, 3, '#6b4030'); const h = [0, 3, 1, 4][f]; p.poly([[15, 1 + h], [25, 18], [22, 27], [8, 27], [5, 18], [10, 12 - h]], '#ff6a3c'); p.poly([[15, 8 + h], [21, 20], [19, 27], [11, 27], [9, 20]], '#ffb03a'); p.poly([[15, 16 + h / 2], [18, 23], [15, 27], [12, 23]], '#fff3a8'); }, true);
const oil = () => art('oil', 20, 22, p => { p.ball(10, 13, 6.5, 7, '#ffb03a', .4); p.rect(7, 2, 6, 5, '#c98a56').rect(6, 6, 8, 2, '#ffe28a'); p.rect(6, 10, 2, 5, '#fff3c8'); }, true);
const treasure = () => art('treasure', 24, 22, p => { p.rect(2, 9, 20, 11, '#a8623c'); p.ball(12, 9, 10, 6.5, '#c07c4c', .2); p.rect(2, 9, 20, 2, '#ffcf5e').rect(10, 8, 4, 6, '#ffe28a'); }, true);
const door = () => art('door', M, M + 8, p => { p.rect(1, 0, M - 2, M + 7, '#6b4030').rect(3, 2, M - 6, M + 5, '#a8623c'); for (let i = 0; i < 4; i++) p.rect(3 + i * 6, 2, 1, M + 5, '#7d4a34'); p.rect(3, 8, M - 6, 3, '#8f97b5').rect(3, 24, M - 6, 3, '#8f97b5'); p.ball(14, 18, 4.5, 4.5, '#ffcf5e', .3); p.rect(13, 17, 2, 4, '#4a2a2c'); });

const game = {
  id: 'lantern-maze', title: 'Lantern Maze', about: 'It\'s dark in the hedge maze! Find the key, open the gate and reach the campfire.', bestText: b => 'level ' + b,
  how: 'Use the arrow keys, or press and hold the side you want to walk toward. Oil jars keep your lantern bright. Treasure is worth extra points!',
  modes: [{ id: 'adventure', label: 'Adventure', note: 'Watch your lantern oil' }, { id: 'cozy', label: 'Cozy', note: 'Your lantern never goes out' }],
  colors: { deep: '#0c1222', panel: '#1a2640', line: '#3f5a7c', accent: '#ffc05a' }, place: 'forest',
  music: { step: .32, busy: .36, chords: [[45, 52, 57, 60], [41, 53, 57, 60], [38, 53, 57, 62], [40, 52, 56, 59]], scale: [69, 71, 72, 76, 77, 81, 83] },
  icon(p) { p.rect(0, 0, 42, 42, '#0c1222'); for (const r of [20, 16, 12]) p.flat(21, 23, r, r, { 20: '#2a2a3c', 16: '#5a4636', 12: '#a87340' }[r]); p.rect(0, 0, 42, 5, '#2f6a50').rect(0, 0, 5, 42, '#2f6a50').rect(37, 0, 5, 42, '#275844').rect(0, 38, 42, 4, '#275844'); p.g.drawImage(fire(1), 6, 6); },
  init(mode) { S = { level: 1, cozy: mode === 'cozy', oil: 60, score: 0, msg: 0 }; this.build(); },
  result: () => S.level, stats() { return [['flag', 'Level ' + S.level], ['coin', Kit.score], S.cozy ? ['', ''] : ['lampoil', Math.ceil(S.oil)], ['key', S.key ? 'Got it!' : 'Find it!']]; },
  build() {
    const cw = Math.min(12, 3 + S.level + (tall() ? 0 : 1)), ch = Math.min(12, 3 + S.level - (tall() ? 0 : 1) + (tall() ? 1 : 0)), w = cw * 2 + 1, h = Math.max(3, ch) * 2 + 1, m = Array.from({ length: h }, () => Array(w).fill(1)), path = [[1, 1]]; m[1][1] = 0;
    while (path.length) { const [x, y] = path[path.length - 1], ways = Object.values(DIR).filter(([a, b]) => m[y + b * 2] && m[y + b * 2][x + a * 2] === 1); if (!ways.length) { path.pop(); continue; } const [a, b] = pick(ways); m[y + b][x + a] = 0; m[y + b * 2][x + a * 2] = 0; path.push([x + a * 2, y + b * 2]); }
    // How far every spot is from the start. "stop" is a spot you can't walk through.
    const walk = stop => { const d = { '1,1': 0 }, from = {}, q = [[1, 1]]; for (const [x, y] of q) for (const [a, b] of Object.values(DIR)) { const X = x + a, Y = y + b, k = X + ',' + Y; if (m[Y][X] || k in d || k === stop) continue; d[k] = d[x + ',' + y] + 1; from[k] = x + ',' + y; q.push([X, Y]); } return { d, from }; };
    const { d, from } = walk(), room = k => { const [x, y] = k.split(',').map(Number); return x % 2 && y % 2; }, exit = Object.keys(d).filter(room).sort((a, b) => d[b] - d[a])[0], route = [exit]; while (from[route[0]]) route.unshift(from[route[0]]);
    // The gate goes on the way to the campfire, and the key always goes on your side of it
    let gate = route[Math.max(3, Math.floor(route.length * .62))]; if (room(gate)) gate = route[route.indexOf(gate) - 1]; const near = walk(gate).d, spots = Object.keys(near).filter(k => room(k) && k !== '1,1'), ends = spots.filter(k => { const [x, y] = k.split(',').map(Number); return Object.values(DIR).filter(([a, b]) => !m[y + b][x + a]).length === 1; });
    const key = pick(ends.length ? ends : spots), rest = Object.keys(d).filter(k => room(k) && ![key, '1,1', exit].includes(k)).sort(() => Math.random() - .5), things = [{ k: 'key', at: key }]; for (let i = 0; i < 1 + Math.ceil(S.level / 2); i++) { if (rest.length) things.push({ k: 'treasure', at: rest.pop() }); if (rest.length && !S.cozy) things.push({ k: 'oil', at: rest.pop() }); }
    Object.assign(S, { m, w, h, x: 1, y: 1, px: 1, py: 1, k: 1, face: 'front', things, gate, exit, key: false, done: 0, msg: 2.2, seen: {}, cx: null });
  },
  walk(d) {
    if (S.k < 1 || S.done) return; const x = S.x + d[0], y = S.y + d[1], at = x + ',' + y; S.face = d[0] < 0 ? 'left' : d[0] ? 'right' : d[1] < 0 ? 'back' : 'front'; if (!S.m[y] || S.m[y][x]) return;
    if (at === S.gate) { if (!S.key) { if (!(S.nag > T)) { S.nag = T + 1.5; Sound.fx('bad'); Kit.float(...this.at(x, y), 'Locked! Find the key', '#fff'); } return; } S.gate = null; Sound.fx('door'); Kit.score += 10; Kit.burst(...this.at(x, y), 20, ['#a8623c', '#ffcf5e'], { v: 90 }); }
    S.px = S.x; S.py = S.y; S.x = x; S.y = y; S.k = 0; Sound.fx('step');
  },
  at(x, y) { return [x * M + M / 2 - S.cx, y * M + M / 2 - S.cy]; },
  hero() { return [lerp(S.px, S.x, S.k) * M + M / 2, lerp(S.py, S.y, S.k) * M + M / 2]; },
  arrive() {
    const at = S.x + ',' + S.y, i = S.things.findIndex(t => t.at === at), [X, Y] = this.at(S.x, S.y);
    if (i >= 0) { const t = S.things.splice(i, 1)[0]; if (t.k === 'key') { S.key = true; Kit.score += 10; Sound.fx('key'); Kit.float(X, Y - 14, 'You found the key!'); } if (t.k === 'oil') { S.oil = Math.min(99, S.oil + 15); Sound.fx('water'); Kit.float(X, Y - 14, '+15 oil'); } if (t.k === 'treasure') { Kit.score += 50; Sound.fx('gem', 2); Kit.float(X, Y - 14, '+50'); } Kit.burst(X, Y, 20, ['#ffe28a', '#ffb03a', '#fff'], { v: 80 }); }
    if (at === S.exit) { S.done = 1.8; Kit.score += 100; Sound.fx('win'); Kit.burst(X, Y, 50, ['#ff6a3c', '#ffb03a', '#fff3a8'], { v: 140, up: 40 }); if (S.level + 1 > (Kit.data.best[Kit.mode] || 0)) { Kit.data.best[Kit.mode] = S.level + 1; Kit.put(); } }
  },
  key(k) { if (DIR[k]) this.walk(DIR[k]); },
  step(dt) {
    S.msg -= dt; if (S.done) { if ((S.done -= dt) <= 0) { S.level++; S.oil = Math.min(99, S.oil + 25); this.build(); } return this.look(dt); }
    if (S.k < 1) { S.k = Math.min(1, S.k + dt * 7); if (S.k === 1) this.arrive(); }
    if (S.k === 1 && !S.done) { const k = Kit.dir(); if (k) this.walk(DIR[k]); else if (Kit.mouse.down && S.cx != null) { const [x, y] = this.at(S.x, S.y), dx = Kit.mouse.x - x, dy = Kit.mouse.y - y, a = [Math.sign(dx), 0], b = [0, Math.sign(dy)], open = d => (d[0] || d[1]) && !(S.m[S.y + d[1]] || [])[S.x + d[0]]; if (Math.hypot(dx, dy) > 9) { const [one, two] = Math.abs(dx) > Math.abs(dy) ? [a, b] : [b, a]; this.walk(open(one) || Math.min(Math.abs(dx), Math.abs(dy)) < 12 ? one : two); } } }
    if (!S.cozy && (S.oil -= dt) <= 0) { S.oil = 0; return Kit.over('Your lantern went out!'); } this.look(dt);
  },
  look(dt) { const [x, y] = this.hero(), fit = (v, size, full) => full <= size ? (full - size) / 2 : clamp(v - size / 2, 0, full - size), X = fit(x, W, S.w * M), Y = fit(y, H, S.h * M); if (S.cx == null) { S.cx = X; S.cy = Y; } const k = 1 - Math.exp(-dt * 8); S.cx = lerp(S.cx, X, k); S.cy = lerp(S.cy, Y, k); },
  overNote: () => 'You collected ' + Kit.score + ' points.',
  draw() {
    if (S.cx == null) this.look(1); const ox = Math.round(S.cx), oy = Math.round(S.cy), [hx, hy] = this.hero(), X = hx - ox, Y = hy - oy; box(0, 0, W, H, '#1c3a34'); const x0 = Math.max(0, Math.floor(ox / M)), x1 = Math.min(S.w, Math.ceil((ox + W) / M)), y1 = Math.min(S.h, Math.ceil((oy + H) / M) + 1), sprites = [];
    const floor = v => art('floor' + v, M, M, (p, r) => { for (let i = 0; i < v * 7; i++) r(); p.rect(0, 0, M, M, '#8a6a50'); for (let i = 0; i < 9; i++) p.ball(r() * M, r() * M, 2 + r() * 3, 2 + r() * 2, ['#9a7a5c', '#7a5a46', '#a88868'][Math.floor(r() * 3)]); for (let i = 0; i < 4; i++) p.rect(r() * M, r() * M, 1, 2, '#6f9a5c'); });
    const hedge = v => art('hedge' + v, M, M + 10, (p, r) => { for (let i = 0; i < v * 11; i++) r(); p.rect(0, 0, M, M + 10, '#2f6a50').rect(0, M, M, 10, '#1f4a3c'); for (let i = 0; i < 26; i++) p.ball(r() * M, r() * M, 3 + r() * 2, 2.5 + r() * 2, ['#3f8a5f', '#357a56', '#4f9a68'][Math.floor(r() * 3)], .2); for (let i = 0; i < 8; i++) p.ball(r() * M, M + r() * 7, 3, 2.5, '#275844'); if (v === 1) petals(p, 14, 12, 5, 3.4, 2, '#ffb0d4', '#ffe07a'); if (v === 2) p.ball(8, 16, 2, 2, '#ff6f7e', .4).ball(19, 9, 2, 2, '#ff6f7e', .4); });
    for (let y = Math.max(0, Math.floor(oy / M)); y < y1; y++) for (let x = x0; x < x1; x++) if (!S.m[y][x]) G.drawImage(floor((x * 7 + y * 13) % 4), x * M - ox, y * M - oy);
    const put = (at, c, dy, extra) => { const [x, y] = at.split(',').map(Number); sprites.push({ y, f: () => { if (extra) extra(x * M + 14 - ox, y * M + 14 - oy); spr(c, x * M + 14 - ox, y * M + 14 - oy + dy); } }); };
    S.things.forEach((t, i) => { const b = Math.sin(T * 4 + i) * 2; if (t.k === 'key') put(t.at, icon('key'), b, (x, y) => glow(x, y, 26, '#ffd84f', .6)); else if (t.k === 'oil') put(t.at, oil(), b); else put(t.at, treasure(), 0); });
    if (S.gate) put(S.gate, door(), -4); put(S.exit, fire(Math.floor(T * 9) % 4), -4); sprites.push({ y: hy / M - .5, f: () => { G.globalAlpha = .3; box(X - 8, Y + 9, 16, 4, '#000'); G.globalAlpha = 1; spr(mini(HERO, S.face, S.k < 1 ? 1 + Math.floor(T * 10) % 3 : 0), X, Y - 3); spr(icon('lampoil'), X + (S.face === 'left' ? -11 : 11), Y + 4, { s: .6 }); } });
    for (let y = Math.max(0, Math.floor(oy / M)); y < y1; y++) { sprites.filter(s => Math.round(s.y) === y).forEach(s => s.f()); for (let x = x0; x < x1; x++) if (S.m[y][x]) G.drawImage(hedge((x * 5 + y * 3) % 9), x * M - ox, y * M - oy - 8, M, M + 10); }
    const bright = S.cozy || Kit.state === 'title' ? 1 : clamp(S.oil / 35, .5, 1), R = (92 + Math.sin(T * 8) * 2) * bright, [ex, ey] = S.exit.split(',').map(Number), FX = ex * M + 14 - ox, FY = ey * M + 14 - oy, lights = [[X, Y, R], [FX, FY, S.done ? 150 : 58 + Math.sin(T * 7) * 4, .95]]; const k = S.things.find(t => t.k === 'key'); if (k) { const [a, b] = k.at.split(',').map(Number); lights.push([a * M + 14 - ox, b * M + 14 - oy, 22, .6]); }
    G.globalAlpha = .96; darkness('#080a1c', lights); G.globalAlpha = 1; glow(X, Y, R * .8, '#ffb24a', .22); glow(FX, FY, 60, '#ff7a3c', .4);
    for (let i = 0; i < 12; i++) { const x = (i * 83 + Math.sin(T * .5 + i) * 30 - ox * .5) % W, y = (i * 61 + Math.cos(T * .4 + i * 2) * 24 - oy * .5) % H; glow((x + W) % W, (y + H) % H, 6, '#a8ffb0', .25 + Math.sin(T * 2 + i) * .25); }
    if (Kit.state === 'play') { if (S.done) label('Cozy campfire!', W / 2, 40, '#ffe28a', 16); else if (S.msg > 0) label('Level ' + S.level, W / 2, 40, '#ffe28a', 16); else if (S.oil < 12 && !S.cozy && Math.floor(T * 3) % 2) label('Your lantern is low!', W / 2, 20, '#ff9a8a'); }
  },
};
ICONS.lampoil = p => { p.rect(8, 1, 5, 2, '#c98a4a').rect(5, 4, 11, 2, '#c98a4a').rect(5, 16, 11, 3, '#c98a4a').rect(6, 6, 9, 10, '#ffe28a').rect(9, 8, 3, 6, '#fff6d0'); };
Kit.run(game);
