'use strict';
/* Critter Kart, part 1: the four tracks.
   A track is a loop of points. The code turns it into a smooth road made of short pieces,
   and each piece knows how much it bends and how high it is. */
const SEG = .2;                                  // how long one piece of road is (1 = half the road's width)

/* ───────── The look and shape of every track ───────── */
const TRACKS = [
  { id: 'meadow', name: 'Sunny Meadow', note: 'Wide, gentle bends', len: 150, hills: [.35, 2, .15, 5],
    path: [[50, 92], [76, 91], [96, 80], [97, 56], [80, 42], [77, 22], [56, 8], [28, 12], [10, 32], [20, 52], [12, 74], [26, 90]],
    ground: ['#6cbf58', '#61b250'], road: ['#6d6a86', '#676480'], curb: ['#f4f0f6', '#e0575f'], lane: '#d8d4ea', fog: '#b9e6d8', post: '#f4f0f6',
    sky: ['#4fa4e8', '#8fd0f4', '#fdf0c8'], side: [['appletree', 3], ['bush', 4], ['sunflower', 3], ['hay', 2], ['barn', .5]],
    song: { step: .17, busy: .5, drum: true, lead: 'square', chords: [[48, 60, 64, 67], [55, 59, 62, 67], [45, 60, 64, 69], [53, 60, 65, 69]], scale: [72, 74, 76, 79, 81, 84, 86] } },
  { id: 'beach', name: 'Seashell Beach', note: 'Splashy puddles', len: 165, hills: [.18, 3, .1, 7], spot: 'puddle', sea: true,
    path: [[50, 12], [74, 8], [94, 18], [96, 40], [78, 50], [84, 70], [70, 90], [44, 84], [36, 64], [18, 58], [6, 38], [14, 16], [32, 14]],
    ground: ['#f5d99a', '#efcf8b'], road: ['#c08c5c', '#b38152'], curb: ['#fff8e6', '#2fb3b8'], lane: '#8f6240', fog: '#ffe3c0', post: '#2fb3b8',
    sky: ['#2f9fd8', '#78d4e8', '#fff0cf'], side: [['palm', 4], ['umbrella', 3], ['castle', 2], ['shell', 3], ['hut', .6]],
    song: { step: .19, busy: .55, drum: true, lead: 'triangle', chords: [[50, 62, 66, 69], [43, 59, 62, 67], [45, 61, 64, 69], [50, 62, 66, 69]], scale: [74, 76, 78, 81, 83, 86, 88] } },
  { id: 'snow', name: 'Snowy Peak', note: 'Big hills and slippery ice', len: 175, hills: [.75, 2, .3, 5], spot: 'ice', falling: '#ffffff',
    path: [[50, 92], [76, 92], [95, 82], [92, 60], [72, 58], [64, 42], [82, 28], [74, 8], [48, 6], [40, 26], [24, 36], [8, 24], [4, 50], [22, 62], [12, 82], [28, 92]],
    ground: ['#e6eefc', '#d6e2f6'], road: ['#7f98c8', '#768ebf'], curb: ['#ffffff', '#4f6fd0'], lane: '#c9dcff', fog: '#a898d8', post: '#ff9a5c',
    sky: ['#1d1b52', '#5a4a9c', '#d99ac8'], side: [['snowpine', 5], ['snowman', 2], ['crystal', 2], ['lantern', 2], ['cabin', .6]],
    song: { step: .185, busy: .5, drum: true, lead: 'sine', chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 60, 64, 67], [43, 59, 62, 67]], scale: [69, 72, 74, 76, 79, 81, 84] } },
  { id: 'candy', name: 'Candy Land', note: 'Twisty, with bouncy jelly', len: 185, hills: [.5, 3, .25, 7], spot: 'jelly', falling: '#ffd0ea',
    path: [[50, 8], [76, 6], [96, 18], [88, 36], [68, 36], [62, 50], [84, 56], [96, 74], [82, 94], [60, 88], [50, 70], [36, 78], [26, 95], [6, 84], [10, 62], [28, 50], [14, 36], [6, 18], [24, 8]],
    ground: ['#ffb3d4', '#fba4ca'], road: ['#8a5648', '#814f42'], curb: ['#ffffff', '#ff5f8f'], lane: '#ffe9b0', fog: '#ffe0f0', post: '#9be8d8',
    sky: ['#9a7ff0', '#f0a4e8', '#fff0d8'], side: [['lolly', 4], ['cane', 3], ['gumdrop', 3], ['cupcake', 2], ['ginger', .6]],
    song: { step: .155, busy: .6, drum: true, lead: 'square', chords: [[53, 60, 65, 69], [50, 62, 65, 69], [46, 58, 62, 65], [48, 60, 64, 67]], scale: [77, 79, 81, 84, 86, 89] } },
];

/* ───────── Turning the points into a road ───────── */
const roads = {};
function buildRoad(t) {
  if (roads[t.id]) return roads[t.id];
  const P = t.path, n = P.length, fine = [];
  // a smooth curve through all the points, back round to the first one
  for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => P[(i + k + n) % n]); for (let j = 0; j < 40; j++) { const u = j / 40; fine.push([0, 1].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3))); } }
  const gap = fine.map((p, i) => { const q = fine[(i + 1) % fine.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); }), total = gap.reduce((a, b) => a + b, 0), N = Math.round(t.len / SEG), map = [];
  for (let i = 0, k = 0, run = 0; i < N; i++) { const want = i / N * total; while (run + gap[k] < want) run += gap[k++]; const u = (want - run) / gap[k], a = fine[k], b = fine[(k + 1) % fine.length]; map.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); }
  // how much each piece bends: plus is right, minus is left. Then sand off the sharp corners.
  const head = map.map((p, i) => { const q = map[(i + 1) % N]; return Math.atan2(q[1] - p[1], q[0] - p[0]); });
  let bend = head.map((h, i) => { let d = head[(i + 1) % N] - h; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d / SEG; });
  for (let pass = 0; pass < 2; pass++) bend = bend.map((_, i) => { let s = 0; for (let k = -10; k <= 10; k++) s += bend[(i + k + N) % N]; return s / 21; });
  const r = seeded(77), segs = bend.map((k, i) => { const u = i / N * TAU, [a, f, b, g] = t.hills; return { k: clamp(k, -.2, .2), h: a * (1 - Math.cos(u * f)) + b * (1 - Math.cos(u * g)), side: [], flat: [] }; });
  const road = { ...t, N, map, segs, len: N * SEG, boxes: [], coins: [], at(d) { return segs[((Math.floor(d / SEG) % N) + N) % N]; } };
  // things painted flat on the road: they cover a few pieces in a row
  const lay = (k, i, x, w, long) => { for (let j = 0; j < long; j++) segs[(i + j) % N].flat.push({ k, x, w, a: j / long, b: (j + 1) / long }); };
  lay('start', 0, 0, 1, 4);
  // scenery next to the road
  const bag = t.side.flatMap(([k, m]) => Array(Math.round(m * 4)).fill(k));
  for (let i = 0; i < N; i++) {
    const s = segs[i];
    if (i % 6 === 0) s.side.push(['post', -1.22], ['post', 1.22]);
    if (Math.abs(s.k) > .085 && i % 9 === 0) s.side.push([s.k > 0 ? 'signR' : 'signL', s.k > 0 ? -1.5 : 1.5]);
    if (i > 5 && i < N - 3) for (const o of [-1, 1]) if (r() < .17) { const k = bag[Math.floor(r() * bag.length)], big = SIDE[k][2] > 1.6, wet = t.sea && o < 0; if (!(wet && big)) s.side.push([k, o * ((big ? 3.3 : wet ? 1.9 : 2.1) + r() * r() * (wet ? .6 : 4))]); }
  }
  segs[2].side.push(['arch', 0]);
  // the calmest bits of road get the zoom arrows; boxes, coins and spots are spread around the lap
  const place = (f, off = 0) => Math.floor(((f + off) % 1) * N);
  [.1, .36, .6, .86].forEach((f, i) => { let best = place(f), low = 9; for (let j = -24; j <= 24; j += 4) { const q = (place(f) + j + N) % N; if (Math.abs(segs[q].k) < low) { low = Math.abs(segs[q].k); best = q; } } const x = [-.45, .4, 0, .5][i]; lay('zoom', best, x, .2, 5); (road.pads = road.pads || []).push({ z: best * SEG, x }); });
  [.05, .3, .55, .8].forEach(f => { for (let j = 0; j < 4; j++) road.boxes.push({ z: place(f) * SEG, x: -.66 + j * .44, k: 'box' }); });
  [.17, .43, .68, .93].forEach((f, i) => { for (let j = 0; j < 5; j++) road.coins.push({ z: (place(f) + j * 5) % N * SEG, x: [-.4, .5, -.55, .35][i] + Math.sin(j * .8) * .12, k: 'coin' }); });
  road.spots = []; if (t.spot) [.24, .49, .74].forEach((f, i) => { const q = place(f), x = [.35, -.4, .1][i], long = t.spot === 'ice' ? 12 : 6; lay(t.spot, q, x, .32, long); road.spots.push({ z: q * SEG, x, long: long * SEG }); });
  // far away colors fade into the sky, so each color is mixed ahead of time
  road.paint = Array.from({ length: 10 }, (_, i) => { const m = c => mix(c, t.fog, Math.round(i * i / 81 * 80) / 100), two = a => a.map(m); return { ground: two(t.ground), road: two(t.road), curb: two(t.curb), lane: m(t.lane), sea: two(['#3fc0d8', '#58cfe0']), foam: m('#f4ffff') }; });
  return roads[t.id] = road;
}

/* ───────── Pictures beside the road: [width, height, how wide it is next to the road, painter] ───────── */
const trunk = (p, x, y, w, h, c = '#8a5a3c') => { const q = ramp(c); p.rect(x - w / 2, y - h, w, h, q[2]).rect(x - w / 2, y - h, Math.max(1, w / 4), h, q[3]).rect(x + w / 4, y - h, w / 4, h, q[1]); };
const house = (p, w, h, wall, roof) => { const a = ramp(wall), b = ramp(roof); p.rect(8, h * .45, w - 16, h * .55, a[2]).rect(8, h * .45, 5, h * .55, a[3]).rect(w - 14, h * .45, 6, h * .55, a[1]); p.poly([[w / 2, 3], [w - 1, h * .5], [1, h * .5]], b[2]); p.poly([[w / 2, 3], [w / 2 + 3, h * .5], [1, h * .5]], b[3]); };
const chevron = (p, right) => { p.rect(20, 26, 4, 20, '#8a5a3c'); p.rect(2, 2, 40, 26, '#fff6dc').rect(4, 4, 36, 22, '#e0484f'); for (const x of [8, 20]) p.poly(right ? [[x, 6], [x + 7, 6], [x + 15, 15], [x + 7, 24], [x, 24], [x + 8, 15]] : [[44 - x, 6], [37 - x, 6], [29 - x, 15], [37 - x, 24], [44 - x, 24], [36 - x, 15]], '#fff6dc'); };
const SIDE = {
  post: [10, 24, .1, (p, t) => { p.rect(2, 2, 6, 21, t.post).rect(2, 2, 2, 21, '#ffffff').rect(2, 7, 6, 4, t.curb[1]); }],
  signR: [44, 46, .62, p => chevron(p, true)], signL: [44, 46, .62, p => chevron(p, false)],
  arch: [240, 104, 2.9, p => { for (const x of [4, 226]) { p.rect(x, 10, 10, 94, '#e0575f'); for (let i = 0; i < 6; i++) p.rect(x, 14 + i * 16, 10, 8, '#fff6dc'); } for (let y = 0; y < 3; y++) for (let x = 0; x < 24; x++) p.rect(x * 10, 4 + y * 10, 10, 10, (x + y) % 2 ? '#fff' : '#2c2440'); p.rect(0, 2, 240, 2, '#ffcf5e').rect(0, 34, 240, 4, '#ffcf5e'); for (const x of [8, 231]) p.ball(x, 6, 6, 6, '#ffcf5e', .3); }],
  appletree: [64, 84, 1.35, p => { trunk(p, 32, 83, 9, 28); [[20, 42, 17], [44, 42, 17], [32, 24, 20], [32, 44, 18]].forEach(([x, y, s]) => p.ball(x, y, s, s * .92, '#4fa650', .1)); [[18, 38], [30, 20], [44, 32], [36, 48], [24, 52], [50, 48]].forEach(([x, y]) => p.ball(x, y, 3, 3, '#ee4f58', .3)); }],
  bush: [48, 30, .8, p => { p.ball(13, 19, 12, 10, '#58b058'); p.ball(35, 19, 12, 10, '#58b058'); p.ball(24, 15, 14, 13, '#66c060', .2); [[12, 16, '#ff8fc0'], [24, 9, '#fff0c8'], [36, 16, '#ff8fc0'], [22, 21, '#ffd45e'], [32, 24, '#fff0c8']].forEach(([x, y, c]) => petals(p, x, y, 5, 2.4, 1.6, c, '#ffb03a')); }],
  sunflower: [30, 60, .5, p => { p.rect(14, 24, 3, 36, '#4f9a4a'); p.ball(8, 44, 6, 3, '#66c060'); p.ball(23, 38, 6, 3, '#66c060'); petals(p, 15, 15, 10, 9, 3.6, '#ffc93a', '#8a5a3c'); p.ball(15, 15, 6, 6, '#8a5434', .2); }],
  hay: [50, 38, .9, p => { p.ball(25, 20, 21, 17, '#e8bc58', .1); p.flat(25, 20, 14, 11, '#d6a444').flat(25, 20, 11, 8, '#f0cc70').flat(25, 20, 6, 4.5, '#d6a444').flat(25, 20, 3, 2, '#f0cc70'); }],
  barn: [110, 92, 2.4, p => { house(p, 110, 92, '#cf4f4a', '#8a5a6c'); p.rect(38, 54, 34, 38, '#fff0dc').rect(41, 57, 28, 35, '#a83c40'); for (let i = 0; i < 14; i++) p.rect(41 + i * 2, 57 + i * 2.5, 3, 3, '#fff0dc').rect(67 - i * 2, 57 + i * 2.5, 3, 3, '#fff0dc'); p.rect(46, 26, 18, 14, '#fff0dc').rect(49, 29, 12, 9, '#5a3044'); }],
  palm: [76, 96, 1.5, p => { for (let i = 0; i < 34; i++) { const x = 34 + Math.sin(i / 34 * 1.6) * 8; p.rect(x, 95 - i * 2, 7, 2, i % 4 ? '#b98a58' : '#8f6640').rect(x, 95 - i * 2, 2, 2, '#dcb07c'); } const c = [44, 27]; [[-36, 14], [-30, -8], [-12, -22], [14, -20], [28, -6], [30, 16]].forEach(([a, b]) => { for (let i = 0; i <= 14; i++) { const u = i / 14, x = c[0] + a * u, y = c[1] + b * u + u * u * 14 - 3; p.ball(x, y, 5 * (1 - u * .65), 4 * (1 - u * .5), i % 3 ? '#3fae6a' : '#58c878', .1); } }); p.ball(40, 31, 4, 4, '#8a5a3c', .2); p.ball(48, 32, 4, 4, '#8a5a3c', .2); }],
  umbrella: [64, 66, 1.15, p => { p.rect(31, 12, 3, 53, '#fff6dc'); for (let y = 4; y < 30; y++) { const w = Math.sqrt(1 - ((30 - y) / 27) ** 2) * 30; for (let x = -w; x < w; x++) p.dot(32 + x, y, Math.floor((x / Math.max(1, w) + 1) * 2.99) % 2 ? '#fff8e6' : '#ff6f7f'); } p.ball(32, 4, 2.5, 2.5, '#ffcf5e'); p.rect(38, 58, 24, 4, '#58b8e8').rect(38, 62, 3, 4, '#fff').rect(58, 62, 3, 4, '#fff'); }],
  castle: [56, 44, .95, p => { const c = ramp('#e0a85c'); for (const [x, y, w] of [[4, 20, 14], [38, 20, 14], [18, 10, 20]]) { p.rect(x, y, w, 44 - y, c[2]).rect(x, y, 3, 44 - y, c[3]).rect(x + w - 3, y, 3, 44 - y, c[1]); for (let i = 0; i < w; i += 5) p.rect(x + i, y - 3, 3, 3, c[2]); } p.flat(28, 40, 5, 9, c[0]); p.rect(27, 0, 1, 9, '#8a5a3c').poly([[28, 0], [36, 3], [28, 6]], '#ff6f7f'); }],
  shell: [26, 22, .4, p => { for (let i = -2; i <= 2; i++) p.poly([[13, 20], [13 + i * 5 - 3, 5 + Math.abs(i) * 2.5], [13 + i * 5 + 3, 5 + Math.abs(i) * 2.5]], i % 2 ? '#ff9ab0' : '#ffd0d8'); p.rect(9, 18, 8, 3, '#e87f98'); }],
  hut: [100, 84, 2.2, p => { house(p, 100, 84, '#58c4c8', '#f0a868'); p.rect(38, 46, 24, 38, '#fff6dc').rect(41, 49, 18, 35, '#2f8f98').rect(18, 52, 14, 13, '#fff6dc').rect(68, 52, 14, 13, '#fff6dc').rect(20, 54, 10, 9, '#ffe9a0').rect(70, 54, 10, 9, '#ffe9a0'); }],
  snowpine: [66, 94, 1.45, p => pine(p, 33, 93, 88, '#3f7f7c', true)],
  snowman: [46, 62, .85, p => { p.ball(23, 47, 15, 13, '#f0f5ff', .6); p.ball(23, 26, 11, 10, '#f0f5ff', .6); p.rect(12, 34, 22, 4, '#ff6f7f').rect(28, 37, 5, 10, '#ff6f7f'); p.rect(18, 23, 3, 3, '#2a2440').rect(26, 23, 3, 3, '#2a2440').poly([[22, 27], [31, 29], [22, 30]], '#ff9a3c'); p.rect(14, 14, 18, 3, '#3f3a6a').rect(17, 3, 12, 12, '#3f3a6a').rect(17, 11, 12, 2, '#ffcf5e'); p.dot(23, 44, '#2a2440').rect(22, 43, 2, 2, '#2a2440').rect(22, 50, 2, 2, '#2a2440'); }],
  crystal: [44, 48, .75, p => { for (const [x, h, w] of [[12, 26, 7], [32, 30, 7], [22, 45, 9]]) { p.poly([[x, 47 - h], [x + w, 58 - h], [x + w * .7, 47], [x - w * .7, 47], [x - w, 58 - h]], '#7fc4f4'); p.poly([[x, 47 - h], [x, 47], [x - w * .7, 47], [x - w, 58 - h]], '#c4ecff'); p.rect(x - 3, 60 - h, 2, h * .4, '#ffffff'); } }],
  lantern: [28, 66, .45, p => { p.rect(12, 20, 4, 46, '#5a4a7c'); p.rect(5, 6, 18, 20, '#3f3a6a').rect(8, 9, 12, 14, '#ffd27a').rect(11, 11, 6, 9, '#fff6cc'); p.poly([[14, 0], [27, 7], [1, 7]], '#f2f7ff'); }],
  cabin: [108, 86, 2.4, p => { house(p, 108, 86, '#9a6a54', '#f0f5ff'); for (let i = 0; i < 6; i++) p.rect(8, 44 + i * 7, 92, 1, '#6b4438'); p.rect(45, 52, 18, 34, '#5a3044').rect(18, 52, 18, 16, '#ffd27a').rect(72, 52, 18, 16, '#ffd27a').rect(26, 52, 2, 16, '#6b4438').rect(80, 52, 2, 16, '#6b4438').rect(78, 8, 10, 22, '#7a6a8c'); }],
  lolly: [48, 86, 1, p => { p.rect(22, 40, 5, 46, '#fff6ee').rect(25, 40, 2, 46, '#e0cfe0'); p.ball(24, 24, 22, 22, '#ff7fb0', .4); for (let i = 0; i < 120; i++) { const a = i / 11, r = i / 120 * 19; p.rect(24 + Math.cos(a) * r - 1, 24 + Math.sin(a) * r - 1, 3, 3, '#fff6fb'); } }],
  cane: [38, 80, .7, p => { const s = []; for (let i = 0; i < 28; i++) s.push([26, 79 - i * 2]); for (let i = 0; i <= 18; i++) s.push([17 + Math.cos(i / 18 * Math.PI) * 9, 24 - Math.sin(i / 18 * Math.PI) * 16]); for (let i = 0; i < 6; i++) s.push([8, 24 + i * 2]); s.forEach(([x, y], i) => p.ball(x, y, 5, 5, Math.floor(i / 4) % 2 ? '#ff4f72' : '#fff8f8', .3)); }],
  gumdrop: [42, 38, .75, (p, t, r) => { p.ball(21, 22, 18, 20, '#7fe0b0', .2); p.rect(0, 36, 42, 2, '#0000'); for (let i = 0; i < 26; i++) p.dot(8 + r() * 26, 8 + r() * 26, '#f4fff8'); }],
  cupcake: [56, 60, 1, p => { p.poly([[8, 32], [48, 32], [42, 59], [14, 59]], '#7fb8f4'); for (let i = 0; i < 6; i++) p.rect(12 + i * 6, 33, 2, 26, '#c4e0ff'); p.ball(28, 28, 25, 9, '#fff0f8', .4); p.ball(28, 19, 18, 8, '#fff0f8', .4); p.ball(28, 11, 11, 7, '#fff0f8', .4); p.ball(28, 5, 5, 5, '#ee4058', .4); [[14, 26, '#ff7fb0'], [24, 20, '#ffd45e'], [38, 26, '#7fe0b0'], [34, 14, '#9a8ff0'], [27, 29, '#7fb8f4']].forEach(([x, y, c]) => p.rect(x, y, 3, 2, c)); }],
  ginger: [112, 90, 2.4, p => { house(p, 112, 90, '#c0824e', '#fff0f8'); for (let i = 0; i < 9; i++) p.ball(6 + i * 12.5, 46, 5, 5, ['#ff5f8f', '#7fe0b0', '#ffd45e'][i % 3], .3); p.rect(46, 56, 20, 34, '#7a4a3c').rect(48, 58, 16, 32, '#ff9ac4'); p.ball(27, 68, 9, 9, '#fff0f8', .3); p.flat(27, 68, 6, 6, '#ffe08a'); p.ball(85, 68, 9, 9, '#fff0f8', .3); p.flat(85, 68, 6, 6, '#ffe08a'); }],
};
const sideArt = (k, t) => { const [w, h, , paint] = SIDE[k]; return art('side' + k + (k === 'post' ? t.id : ''), w, h, (p, r) => paint(p, t, r), k !== 'arch'); };

/* ───────── Pictures painted flat on the road ───────── */
const FLAT = {
  start: p => { for (let y = 0; y < 4; y++) for (let x = 0; x < 20; x++) p.rect(x * 4, y * 10, 4, 10, (x + y) % 2 ? '#ffffff' : '#2c2440'); },
  zoom: p => { p.rect(0, 0, 80, 40, '#1f8fa0').rect(4, 2, 72, 36, '#2fc4c8'); for (const y of [0, 13, 26]) p.poly([[40, y], [72, y + 11], [72, y + 17], [40, y + 6], [8, y + 17], [8, y + 11]], '#fff27a'); },
  puddle: p => { p.flat(40, 20, 39, 19, '#e8fbff').flat(40, 20, 36, 17, '#58c4e8').flat(34, 16, 20, 8, '#8fe0f8'); },
  ice: p => { p.flat(40, 20, 39, 19, '#ffffff').flat(40, 20, 36, 18, '#bff0ff'); for (let i = 0; i < 4; i++) p.poly([[18 + i * 12, 32], [30 + i * 12, 8], [33 + i * 12, 8], [21 + i * 12, 32]], '#f0fdff'); },
  jelly: p => { p.flat(40, 20, 39, 19, '#2fa870').flat(40, 19, 36, 17, '#5fe0a0').flat(32, 13, 16, 5, '#c8ffe0'); },
};
const flatArt = k => art('flat' + k, 80, 40, FLAT[k]);

/* ───────── Far away: sky and hills ───────── */
const skyArt = (t, hz) => art('sky' + t.id + hz, W, hz + 60, (p, r) => {
  sky(p, t.sky, 0, hz + 60, W);
  if (t.id === 'snow') { stars(p, r, 90, hz * .7); bigMoon(p, W * .72, hz * .34, 15); for (let i = 0; i < W; i += 2) { const y = hz * .45 + Math.sin(i / 40) * 12; p.rect(i, y, 1, 20 + Math.sin(i / 9) * 7, '#7fffd02a'); } }
  else p.ball(W * .72, hz * .4, 14, 14, t.id === 'candy' ? '#ffe6a0' : '#fff0a8', .8);
});
const cloudArt = t => layer('cloud' + t.id, 480, 60, (p, r) => { if (t.id === 'snow') return; for (let i = 0; i < 5; i++) { const x = r() * 480, y = 14 + r() * 28, c = t.id === 'candy' ? '#ffd8f0' : '#ffffff'; for (const [a, b, s] of [[-14, 3, 8], [0, 0, 12], [14, 3, 9], [24, 5, 5]]) p.ball(x + a, y + b, s, s * .6, c, .7); } });
const hillArt = t => layer('hills' + t.id, 480, 60, (p, r) => {
  const c = { meadow: ['#7fc4a8', '#5fae74'], beach: ['#8fd4d8', '#4fb4cc'], snow: ['#8a88cc', '#c4cdf0'], candy: ['#f4a8dc', '#e88cc4'] }[t.id];
  if (t.id === 'beach') { p.rect(0, 46, 480, 14, c[1]); for (let i = 0; i < 60; i++) p.rect(r() * 480, 47 + r() * 12, 8, 1, '#a8ecf0'); [[90, 34], [300, 24]].forEach(([x, s]) => { p.ball(x, 50, s, 14, '#6fbf8a'); p.rect(x - s, 50, s * 2, 14, c[1]); }); [[190, 38], [400, 40]].forEach(([x, y]) => p.poly([[x, y - 16], [x + 11, y + 6], [x, y + 6]], '#fff').rect(x - 9, y + 7, 22, 4, '#e0575f')); return; }
  if (t.id === 'snow') { for (let i = 0; i < 8; i++) { const x = i * 60 + r() * 24, h = 30 + r() * 26; p.poly([[x, 60 - h], [x + h * .95, 60], [x - h * .95, 60]], c[0]); p.poly([[x, 60 - h], [x + h * .95, 60], [x + 4, 60]], '#6f6cb4'); p.poly([[x, 60 - h], [x + h * .32, 60 - h * .66], [x + 3, 60 - h * .74], [x - h * .3, 60 - h * .66]], '#f4f7ff'); } return; }
  for (let i = 0; i < 9; i++) p.ball(i * 54 + r() * 20, 62, 44, 24 + r() * 26, c[0]);
  for (let i = 0; i < 12; i++) p.ball(i * 40 + r() * 14, 64, 30, 14 + r() * 12, c[1]);
  if (t.id === 'candy') for (let i = 0; i < 6; i++) { const x = 30 + i * 80; p.rect(x, 26, 3, 34, '#fff6fb'); p.ball(x + 1, 22, 9, 9, ['#ff8fb8', '#9be8d8', '#ffd98a'][i % 3], .4); }
});
