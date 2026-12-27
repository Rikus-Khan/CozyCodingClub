'use strict';
/* Deep Sea Explorer, part 2: the ocean itself.
   The sea is always the same shape, so players can learn their way around. One pixel is one meter. */
const WIDE = 960, ZH = 700, BOTTOM = 4300, WALL = 3796, WALL2 = 3862, GATE = 480, SAND = 4254;
const ZONES = [
  { n: 'Sunny Reef', rock: '#c08a78', top: '#ffdca0', need: 0, air: 1, v: 4, bits: ['#ff7fa0', '#ffb05e', '#c77dff'] },
  { n: 'Kelp Forest', rock: '#5c7a78', top: '#8fc47a', need: 0, air: 1.2, v: 6, bits: ['#5fae5e', '#8fc85a', '#4f8f6a'] },
  { n: 'Jelly Drift', rock: '#5a5fa0', top: '#8f9ae8', need: 1, air: 1.45, v: 9, bits: ['#8a7fff', '#ff8fd8', '#6fc8ff'], glow: true },
  { n: 'Crystal Caves', rock: '#6a4a94', top: '#b48af0', need: 2, air: 1.7, v: 13, bits: ['#7ff0ff', '#ff9af0', '#b8a0ff'], glow: true },
  { n: 'Midnight Trench', rock: '#3f4678', top: '#6a78b8', need: 3, air: 1.95, v: 18, bits: ['#ff8a5e', '#ff5f7a', '#ffc86a'], glow: true },
  { n: 'Sunken City', rock: '#4a7f90', top: '#8fd8c8', need: 4, air: 1.95, v: 22, bits: ['#d8d0b8', '#b8c8c0', '#8fe8d0'], glow: true },
];
const zoneAt = y => clamp(Math.floor(y / ZH), 0, 5);

/* ───────── Where the rocks are ───────── */
const hashes = (() => { const r = seeded(77); return Float32Array.from({ length: 4096 }, () => r()); })();
const hash = (x, y) => hashes[(x * 73 + y * 1571 + ((x * y) >> 2)) & 4095];
function noise(x, y) { const X = Math.floor(x), Y = Math.floor(y); let u = x - X, v = y - Y; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(hash(X, Y), hash(X + 1, Y), u), lerp(hash(X, Y + 1), hash(X + 1, Y + 1), u), v); }
const CELL = 40, path = [];                      // path is a wide open way from the top to the bottom
const rocks = (() => {
  const r = seeded(2024), cols = WIDE / CELL + 1, rows = BOTTOM / CELL + 2, g = [];
  for (let y = 0; y < rows; y++) {
    const z = zoneAt(y * CELL), fill = [.13, .17, .15, .34, .22, .14][z], shelf = y > 5 && (y * CELL) % ZH > ZH - 55; g.push([]);
    for (let x = 0; x < cols; x++) { const edge = Math.min(x, cols - 1 - x); g[y].push(edge < 1 ? 1 : edge < 2 ? (y > 3 && r() < .75 ? 1 : 0) : y < 6 ? 0 : r() < (shelf ? .62 : fill + (edge < 4 ? .15 : 0)) ? 1 : 0); }
    if (z && z !== 2) for (let x = 2; x < cols - 2; x++) if (g[y - 1][x] && r() < .4) g[y][x] = 1;
  }
  let x = 12, to = 12; for (let y = 0; y < rows; y++) { if (y % 7 === 0) to = 4 + Math.floor(r() * (cols - 8)); if (y * CELL > WALL - 200) to = 12; x += clamp(to - x, -1.2, 1.2); path[y] = x; for (let k = 0; k < cols; k++) if (Math.abs(k - x) < 2.1) g[y][k] = 0; }
  return g;
})();
let gateOpen = false;
function solid(x, y, gate = true) {
  if (y < 0) return false; if (x < 16 || x > WIDE - 16 || y > BOTTOM - 10) return true;
  if (y >= WALL && y < WALL2) return Math.abs(x - GATE) > 46 || (gate && !gateOpen);
  if (y >= WALL2) return y > SAND + noise(x / 30, 5) * 5 || x < 40 + noise(3, y / 22) * 26 || x > WIDE - 40 - noise(8, y / 22) * 26;
  const X = x / CELL, Y = y / CELL, a = Math.floor(X), b = Math.floor(Y), u = X - a, v = Y - b, g = rocks[b], h = rocks[b + 1];
  return lerp(lerp(g[a], g[a + 1], u), lerp(h[a], h[a + 1], u), v) + (noise(x / 13, y / 13) - .5) * .4 > .5;
}
/* Which spots can the submarine really reach? Things are only ever placed there. */
const NAV = 10, NC = WIDE / NAV, NR = BOTTOM / NAV, reach = new Uint8Array(NC * NR), spots = ZONES.map(() => []), floors = ZONES.map(() => []), city = [];
(() => {
  const free = (i, j) => { const x = i * NAV + 5, y = j * NAV + 5; if (solid(x, y, false)) return false; for (let k = 0; k < 8; k++) if (solid(x + Math.cos(k * TAU / 8) * 13, y + Math.sin(k * TAU / 8) * 13, false)) return false; return true; };
  const q = [[48, 2]]; reach[2 * NC + 48] = 1;
  while (q.length) { const [i, j] = q.pop(); for (const [a, b] of Object.values(DIR)) { const X = i + a, Y = j + b; if (X < 1 || Y < 1 || X >= NC - 1 || Y >= NR - 1 || reach[Y * NC + X] || !free(X, Y)) continue; reach[Y * NC + X] = 1; q.push([X, Y]); } }
  for (let j = 6; j < NR - 1; j++) for (let i = 1; i < NC - 1; i++) if (reach[j * NC + i]) {
    const o = { x: i * NAV + 5, y: j * NAV + 5 }, z = zoneAt(o.y), inCity = o.y > WALL2; if (inCity) city.push(o); else if (o.y < WALL - 20) spots[z].push(o);
    if (!reach[(j + 1) * NC + i]) { let y = o.y; while (y < o.y + 30 && !solid(o.x, y, false)) y++; if (y < o.y + 30 && !inCity && y < WALL - 6) floors[z].push({ x: o.x, y }); }
  }
})();
// Each zone has one air bell near the top, right on the open path
const BELLS = ZONES.map((o, z) => { if (!z) return { x: 480, y: 30 }; const y = z * ZH + 85, x = path[Math.round(y / CELL)] * CELL; return spots[z].reduce((a, b) => Math.hypot(a.x - x, a.y - y) < Math.hypot(b.x - x, b.y - y) ? a : b); });

/* ───────── Painting the rocks, one square at a time, only when they are first seen ───────── */
const CH = 160, squares = {};
function square(cx, cy) {
  const key = cx + ',' + cy; if (squares[key]) return squares[key];
  const p = new Px(CH, CH), pad = 9, n = CH + pad * 2, mask = new Uint8Array(n * n), x0 = cx * CH, y0 = cy * CH, im = p.g.createImageData(CH, CH), d = im.data; let any = false;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (solid(x0 + x - pad, y0 + y - pad, false)) { mask[y * n + x] = 1; any = true; }
  if (!any) return squares[key] = 'empty';
  for (let y = 0; y < CH; y++) for (let x = 0; x < CH; x++) {
    const i = (y + pad) * n + x + pad; if (!mask[i]) continue; const X = x0 + x, Y = y0 + y, z = zoneAt(Y + (hash(X >> 2, Y >> 2) - .5) * 60), o = ZONES[z], r = ramp(o.rock); let c;
    const wall = Y >= WALL && Y < WALL2, dith = (X + Y) & 1, up = k => !mask[i - n * k], near = k => !mask[i - k] || !mask[i + k] || !mask[i + n * k] || !mask[i - n * k];
    if (wall) { const row = Math.floor((Y - WALL) / 11), bx = (X + row % 2 * 13) % 26, by = (Y - WALL) % 11; c = by === 0 || bx === 0 ? r[0] : by === 1 ? r[3] : hash(X >> 1, Y >> 1) > .9 ? r[3] : r[row === 0 || row === 5 ? 3 : 2]; }
    else if (up(1) || up(2)) c = ramp(o.top)[3]; else if (up(4) || (up(5) && dith)) c = o.top; else if (up(6)) c = ramp(o.top)[1];
    else if (near(2)) c = r[2]; else if (near(5) || (near(7) && dith)) c = noise(X / 5, Y / 4) > .6 ? r[2] : r[1]; else { const v = noise(X / 9, Y / 6); c = v > .72 ? r[1] : v > .66 && dith ? r[1] : r[0]; }
    const [a, b, e] = rgb(c), k = (y * CH + x) * 4; d[k] = a; d[k + 1] = b; d[k + 2] = e; d[k + 3] = 255;
  }
  p.g.putImageData(im, 0, 0); return squares[key] = p.c;
}
// Far away rocks, just soft shapes behind everything
function farSquare(cx, cy) {
  const key = 'f' + cx + ',' + cy; if (squares[key]) return squares[key];
  const p = new Px(CH, CH), im = p.g.createImageData(CH, CH), d = im.data;
  for (let y = 0; y < CH; y++) for (let x = 0; x < CH; x++) { const X = cx * CH + x + 5000, Y = cy * CH + y, v = noise(X / 62, Y / 80) * .75 + noise(X / 17, Y / 17) * .25, k = (y * CH + x) * 4; if (v > .6 || (v > .57 && (X + Y) & 1)) { d[k] = 12; d[k + 1] = 16; d[k + 2] = 66; d[k + 3] = v > .68 ? 105 : 72; } }
  p.g.putImageData(im, 0, 0); return squares[key] = p.c;
}

/* ───────── Plants, crystals and ruins that sit on the rocks ───────── */
const DECOR = [
  (p, c, v) => { if (v === 0) { for (const [x, h] of [[7, 14], [13, 22], [19, 17], [25, 10]]) { p.rect(x - 2, 30 - h, 5, h, ramp(c)[2]).rect(x - 2, 30 - h, 1, h, ramp(c)[3]).rect(x + 2, 30 - h, 1, h, ramp(c)[1]); p.ball(x + .5, 30 - h, 3, 2, c, .6); p.rect(x - 1, 30 - h, 3, 1, ramp(c)[0]); } }
    else if (v === 1) { const r = (x, y, a, l) => { if (l < 3) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; for (let i = 0; i < l; i++) p.rect(x + Math.cos(a) * i, y + Math.sin(a) * i, l > 6 ? 3 : 2, 2, ramp(c)[l > 5 ? 2 : 3]); r(X, Y, a - .5, l * .72); r(X, Y, a + .5, l * .72); }; r(16, 30, -1.57, 9); }
    else { p.ball(16, 27, 9, 5, c); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) p.rect(6 + i * 2.5 + Math.sin(j / 3 + i) * 1.4, 25 - j, 2, 1, ramp(c)[j > 6 ? 4 : 3]); } },
  (p, c, v) => { if (v === 0) for (const [x, h] of [[8, 14], [16, 20], [23, 12]]) leafShape(p, x, 30, (x - 16) * .05, -h / 8, c); else if (v === 1) { shroom(p, 11, 31, 11, c); shroom(p, 22, 31, 8, c); } else { p.ball(16, 28, 10, 5, '#7a8a8f'); leafShape(p, 12, 25, -.5, -.9, c); leafShape(p, 18, 25, .4, -1.2, c); } },
  (p, c, v) => { if (v < 2) for (const [x, h, s] of [[9, 12, 4], [17, 20, 5.5], [25, 9, 3.4]]) { p.rect(x - 1, 31 - h, 2, h, ramp(c)[1]); p.ball(x, 31 - h, s, s * (v ? .7 : 1), c, .7); } else for (let i = 0; i < 7; i++) for (let j = 0; j < 14 - Math.abs(i - 3) * 2; j++) p.rect(5 + i * 3.4 + Math.sin(j / 3 + i) * 2, 30 - j, 2, 1, ramp(c)[j > 9 ? 4 : j > 4 ? 2 : 1]); },
  (p, c, v) => { const r = ramp(c), L = [[[9, 14, -4], [16, 27, 1], [23, 17, 5]], [[12, 20, -3], [20, 13, 3]], [[7, 9, -3], [13, 15, -1], [19, 22, 2], [26, 11, 4]]][v]; for (const [x, h, t] of L) { p.poly([[x - 3, 31], [x + t - 2, 34 - h], [x + t, 30 - h], [x + t + 1, 31]], r[4]); p.poly([[x + 1, 31], [x + t, 30 - h], [x + t + 3, 35 - h], [x + 4, 31]], r[2]); } },
  (p, c, v) => { if (v === 0) { p.poly([[6, 31], [11, 10], [20, 10], [26, 31]], '#4a4268'); p.poly([[6, 31], [11, 10], [14, 10], [13, 31]], '#6a608c'); p.rect(11, 9, 9, 3, c); } else for (const [x, h] of v === 1 ? [[6, 12], [11, 20], [17, 15], [23, 23], [27, 10]] : [[10, 10], [16, 16], [22, 9]]) { p.rect(x - 1, 31 - h, 3, h, '#f0e4dc').rect(x + 1, 31 - h, 1, h, '#b8a8b8'); p.ball(x + .5, 30 - h, 3, 3.6, c, .3); } },
  (p, c, v) => { const r = ramp('#a8c4c0'); if (v === 0) { p.rect(9, 5, 14, 3, r[3]).rect(11, 8, 10, 21, r[2]).rect(8, 28, 16, 3, r[3]); for (const x of [13, 17]) p.rect(x, 8, 1, 20, r[1]); p.rect(20, 8, 1, 20, r[0]); } else if (v === 1) { p.poly([[11, 31], [11, 17], [15, 13], [19, 18], [21, 15], [21, 31]], r[2]); p.rect(8, 28, 16, 3, r[3]).rect(13, 18, 1, 10, r[1]).rect(17, 19, 1, 9, r[1]); } else { p.ball(16, 22, 7, 8, '#d88a5e'); p.rect(12, 11, 8, 3, '#e8a878').rect(14, 13, 4, 3, '#c87a50').rect(10, 21, 12, 2, '#5c3a4a'); } },
];
const decorArt = (z, c, v) => { const k = 'dec' + z + c + v; if (!seaBox[k]) { const p = new Px(34, 34); p.g.translate(1, 1); DECOR[z](p, c, v); p.g.setTransform(1, 0, 0, 1, 0, 0); seaBox[k] = p.outline(.6).c; } return seaBox[k]; };
const decor = (() => { const r = seeded(9), out = []; floors.forEach((list, z) => { let last = null; for (const f of [...list].sort((a, b) => (a.y >> 5) - (b.y >> 5) || a.x - b.x)) { if (r() > (z === 1 ? .55 : .38) || (last && Math.hypot(last.x - f.x, last.y - f.y) < 20)) continue; last = f; out.push({ x: f.x, y: f.y, z, c: ZONES[z].bits[Math.floor(r() * 3)], v: Math.floor(r() * 3), kelp: z === 1 && r() < .55 ? 40 + r() * 90 : 0, t: r() * 9 }); } }); return out; })();
// Streams that gently push you sideways
const streams = (() => { const r = seeded(31), out = []; for (let z = 1; z < 5; z++) for (let i = 0; i < 3; i++) { const s = spots[z][Math.floor(r() * spots[z].length)]; if (s.y % ZH > 170) out.push({ x: s.x - 140, y: s.y - 26, w: 280, h: 52, d: r() < .5 ? -1 : 1 }); } return out; })();

/* ───────── The sunken city ───────── */
function cityArt(lit) {
  const k = 'city' + lit; if (seaBox[k]) return seaBox[k];
  const p = new Px(WIDE, 380), r = seeded(6), B = 372, win = lit ? '#ffe28a' : '#1a2a50', tone = lit ? ['#5a7fb0', '#4f8fa0', '#7a78b8'] : ['#33507c', '#2f5a70', '#454a80'];
  for (let i = 0; i < 26; i++) { const x = 30 + i * 36, h = 70 + r() * 130, c = lit ? '#3a5a8c' : '#223a64'; p.rect(x, B - h, 30, h, c); p.poly([[x - 2, B - h], [x + 15, B - h - 24], [x + 32, B - h]], mix(c, '#101840', .3)); if (lit) for (let k = 0; k < 5; k++) p.rect(x + 5 + r() * 18, B - h + 8 + r() * (h - 30), 3, 4, '#ffd88a'); }
  const tower = (x, w, h, c, dome) => { const q = ramp(c); p.rect(x, B - h, w, h, q[2]).rect(x, B - h, 4, h, q[3]).rect(x + w - 6, B - h, 6, h, q[1]).rect(x - 3, B - h, w + 6, 5, q[3]).rect(x - 3, B - 6, w + 6, 6, q[3]); if (dome) p.ball(x + w / 2, B - h, w / 2 + 1, w / 2, lit ? '#e8b45e' : '#6a6a8c').rect(x + w / 2 - 1, B - h - w / 2 - 9, 3, 10, '#ffdf8a'); else p.poly([[x - 5, B - h], [x + w / 2, B - h - w * .7], [x + w + 5, B - h]], ramp(lit ? '#d8705e' : '#5a4a74')[2]); for (let y = B - h + 14; y < B - 34; y += 22) for (let X = x + 9; X < x + w - 12; X += 15) { p.rect(X - 1, y - 1, 9, 12, q[0]); p.rect(X, y, 7, 10, r() < .75 ? win : '#1a2a50'); } p.flat(x + w / 2, B - 12, 8, 14, q[0]); p.rect(x + w / 2 - 8, B - 12, 16, 12, q[0]); };
  tower(90, 60, 120, tone[0], true); tower(168, 46, 190, tone[1]); tower(232, 70, 96, tone[2], true); tower(330, 50, 150, tone[0]); tower(574, 54, 140, tone[1], true); tower(646, 50, 100, tone[2]); tower(716, 88, 262, tone[0], true); tower(824, 56, 130, tone[1]);
  p.flat(760, B - 180, 28, 34, ramp(tone[0])[0]).flat(760, B - 180, 25, 31, lit ? '#ffe8a8' : '#5a4a3c'); // the big round window
  const s = ramp(lit ? '#d8d0e8' : '#7a88a8'); p.rect(440, B - 12, 80, 12, s[2]).rect(440, B - 12, 80, 3, s[3]).rect(452, B - 22, 56, 10, s[2]).rect(452, B - 22, 56, 3, s[3]).rect(470, B - 44, 20, 22, s[2]).rect(470, B - 44, 4, 22, s[3]).rect(464, B - 48, 32, 5, s[4]);
  return seaBox[k] = p.c;
}
