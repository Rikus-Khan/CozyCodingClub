'use strict';
/* Tiny Knight, part 2: all the pictures. Rooms, the knight, gear, bugs and bosses. */
const TL = 24, RW = 15, RH = 11;                 // one floor square, and the size of a room in squares

/* ───────── What each floor looks like ───────── */
const LOOK = [
  { floor: ['#b0765a', '#a56c54'], wall: '#d9a877', top: '#7a4a48', glow: '#ffb45a', water: ['#5aa6cc', '#8fd4ea'], dim: '#1c0f2a' },
  { floor: ['#8fae72', '#84a46a'], wall: '#6f9c68', top: '#3f6b56', glow: '#fff0a8', water: ['#3f8fb8', '#7fd0dc'], dim: '#0f1f2a' },
  { floor: ['#8a5f86', '#80577f'], wall: '#8c5a50', top: '#4a2f52', glow: '#ffc878', water: ['#38306e', '#6a5fc0'], dim: '#120a26' },
  { floor: ['#7f93b8', '#7589b0'], wall: '#9db4d6', top: '#4a5a86', glow: '#bfe6ff', water: ['#3a5f9c', '#a8dcf4'], dim: '#0c1430' },
  { floor: ['#c99ab0', '#8f6490'], wall: '#9a5a8c', top: '#5a3268', glow: '#ffd070', water: ['#c0506e', '#f08a9c'], dim: '#1c0a2c' },
];

/* ───────── Big things that stand on the floor (24 wide, 34 tall) ───────── */
const propArt = (f, v) => art('prop' + f + v, 24, 36, p => {
  p.flat(12, 32, 11, 3.5, '#2a1a3a55');
  if (f === 0) {
    if (v) { p.ball(12, 24, 9.5, 9, '#e8d2a4', .1); p.poly([[7, 16], [17, 16], [19, 9], [5, 9]], '#d9bd88'); p.rect(6, 15, 12, 3, '#b5705a'); p.ball(12, 9, 6.5, 2, '#fff8ea', .8); p.rect(8, 22, 8, 6, '#c99a64').rect(10, 24, 4, 2, '#fff2d0'); }
    else { p.ball(12, 25, 9, 7.5, '#d8405a', .1); p.rect(3, 15, 18, 12, '#d8405a').rect(3, 15, 3, 13, '#ff8a9a').rect(18, 15, 3, 13, '#a02a48'); p.rect(2, 9, 20, 6, '#ffe0a0').rect(2, 13, 20, 2, '#d9a860').rect(5, 9, 3, 6, '#fff6d8'); p.rect(7, 18, 11, 8, '#fff4dc').rect(10, 20, 5, 4, '#ff7f94'); }
  } else if (f === 1) {
    p.poly([[4, 23], [20, 23], [17, 33], [7, 33]], '#c0704e'); p.rect(3, 21, 18, 4, '#dd8f64').rect(3, 24, 18, 1, '#8f4a40');
    if (v) { for (const [x, y] of [[7, 15], [17, 15], [12, 9]]) leafShape(p, 12, 21, (x - 12) / 8, (y - 21) / 8, '#5fae5a'); petals(p, 12, 8, 6, 4, 2.8, '#ff9cc4', '#ffe27a'); petals(p, 5, 15, 5, 2.6, 1.8, '#fff0c8', '#ffb45a'); }
    else { p.ball(12, 13, 9.5, 9, '#4f9f5a'); p.ball(8, 9, 5, 4, '#7ccb6c', .4); [[6, 14], [14, 9], [17, 16], [11, 18]].forEach(([x, y]) => p.ball(x, y, 1.6, 1.6, '#ff6f7f', .4)); }
  } else if (f === 2) {
    const C = v ? ['#c8505e', '#4f86c0', '#e8b04a', '#5a9f72', '#9a6ac0'] : ['#5a9f72', '#e8b04a', '#9a6ac0', '#c8505e', '#4f86c0']; C.forEach((c, i) => { const x = 2 + (i * 7 + v * 3) % 4, y = 29 - i * 5.6; p.rect(x, y, 19, 6, c).rect(x, y, 19, 1, ramp(c)[3]).rect(x + 15, y + 1, 4, 4, '#fff0d0').rect(x, y + 5, 19, 1, ramp(c)[1]); p.rect(x + 3, y + 2, 2, 2, ramp(c)[4]); });
    if (v) { p.rect(9, 1, 5, 5, '#fff6e0'); p.poly([[11.5, -5], [14, 0], [9, 0]], '#ffb04a'); }
  } else if (f === 3) {
    if (v) { p.rect(2, 12, 20, 21, '#a8764e').rect(2, 12, 20, 3, '#d0a070').rect(2, 21, 20, 2, '#7a5040').rect(2, 31, 20, 2, '#6a4438').rect(2, 12, 3, 21, '#c08a5c'); p.ball(12, 11, 10.5, 4, '#f4f9ff', .7); p.rect(4, 12, 3, 4, '#e6f2ff').rect(15, 12, 4, 5, '#e6f2ff'); }
    else { p.rect(9, 20, 6, 13, '#7a86a8'); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; p.rect(12 + Math.cos(a) * 10 - 2, 16 + Math.sin(a) * 10 - 2, 4, 4, '#d8a048'); } p.ball(12, 16, 9, 9, '#e8b85c', .1); p.flat(12, 16, 4, 4, '#7a5040'); p.flat(12, 16, 2, 2, '#ffe6a0'); p.rect(5, 6, 8, 2, '#f4f9ff'); }
  } else {
    p.rect(3, 29, 18, 5, '#e8c070').rect(3, 29, 18, 1, '#fff0b0'); p.rect(6, 9, 12, 21, v ? '#8a4a8c' : '#e6dcec').rect(6, 9, 3, 21, v ? '#b070b0' : '#ffffff').rect(15, 9, 3, 21, v ? '#5a2f68' : '#b4a0c4'); p.rect(3, 5, 18, 5, '#e8c070').rect(3, 5, 18, 1, '#fff0b0').rect(3, 9, 18, 1, '#a8783c'); p.ball(12, 3, 4, 3, v ? '#ff6f96' : '#ffd84f', .3);
  }
}, true);
const potArt = f => art('pot' + f, 20, 22, p => { const c = ['#d98a5a', '#5fa88a', '#5a78c0', '#a8c4e8', '#e0b04a'][f]; p.flat(10, 19, 7, 2.5, '#2a1a3a44'); p.ball(10, 13, 7, 6.5, c); p.rect(6, 5, 8, 3, ramp(c)[1]); p.ball(10, 5, 5.5, 2, ramp(c)[3]); p.flat(10, 5, 3.5, 1, '#3a2438'); p.rect(4, 12, 12, 2, ramp(c)[4]); }, true);
const signArt = () => art('sign', 24, 28, p => { p.rect(10, 16, 4, 10, '#8a5a3c'); p.rect(2, 5, 20, 13, '#c98a56').rect(2, 5, 20, 2, '#e8b880').rect(2, 16, 20, 2, '#8a5a3c'); p.rect(5, 9, 14, 1, '#6b4438').rect(5, 12, 10, 1, '#6b4438'); }, true);
const lampArt = on => art('lampx' + on, 20, 30, p => { p.flat(10, 27, 7, 2, '#2a1a3a44'); p.rect(9, 17, 3, 9, '#5a4a6a').rect(5, 25, 11, 2, '#5a4a6a'); p.rect(4, 5, 13, 13, '#4a3a5a').rect(6, 7, 9, 9, on ? '#ffe28a' : '#6a6488'); if (on) p.poly([[10.5, 6], [14, 14], [7, 14]], '#ff9a3c').rect(9, 11, 3, 4, '#fff6d0'); p.poly([[10.5, 0], [18, 5], [3, 5]], '#7a6a8c'); }, true);
const chestArt = open => art('chestx' + open, 26, 26, p => { p.flat(13, 23, 12, 2.5, '#2a1a3a44'); p.rect(3, 12, 20, 11, '#a8623c').rect(3, 12, 20, 2, '#c98a56'); if (open) { p.rect(3, 4, 20, 7, '#7a4434').rect(5, 10, 16, 4, '#3a2030'); } else { p.ball(13, 11, 10.5, 7, '#b86f44', .2); p.rect(2, 11, 22, 3, '#ffcf5e').rect(11, 10, 5, 7, '#ffe28a').rect(13, 12, 1, 3, '#6b4438'); } p.rect(4, 13, 2, 10, '#ffcf5e').rect(20, 13, 2, 10, '#ffcf5e'); }, true);
const stairsArt = () => art('stairs', 40, 34, p => { p.rect(2, 2, 36, 30, '#3a2a4c'); for (let i = 0; i < 5; i++) p.rect(4 + i * 2, 26 - i * 5.4, 32 - i * 4, 5, mix('#e8d8f0', '#6a5a88', i / 6)).rect(4 + i * 2, 26 - i * 5.4, 32 - i * 4, 1, '#ffffff'); }, true);
const tackArt = up => art('tack' + up, 24, 24, p => { p.rect(1, 1, 22, 22, '#5a5478').rect(1, 1, 22, 1, '#8a84a8').rect(1, 22, 22, 1, '#3a3454'); for (const [x, y] of [[6, 7], [17, 7], [6, 18], [17, 18]]) { p.flat(x, y, 4, 3, '#2a2040').rect(x - 2, y + 2, 5, 1, '#8a84a8'); if (up === 1) p.dot(x, y - 1, '#ffffff').rect(x - 1, y, 3, 1, '#c9d2e6'); if (up === 2) { p.poly([[x + .5, y - 9], [x + 3, y], [x - 2, y]], '#dfe6f6'); p.rect(x, y - 7, 1, 7, '#ffffff'); } } });
const snailArt = b => art('snail' + b, 44, 38, p => { p.flat(22, 34, 18, 3, '#2a1a3a44'); p.ball(18, 32, 15, 3.5, '#f0c890'); p.ball(32, 26, 5, 8, '#f0c890'); p.rect(29, 8, 2, 11, '#f0c890').rect(35, 9, 2, 10, '#f0c890'); p.ball(30, 7, 3, 3, '#ffffff', .8); p.ball(36, 8, 3, 3, '#ffffff', .8); p.rect(30, 6, 2, 3, b ? '#f0c890' : '#241628').rect(36, 7, 2, 3, b ? '#f0c890' : '#241628'); p.rect(33, 24, 4, 1, '#8a4a48'); p.ball(16, 20, 12, 11.5, '#e07a94', .1); p.ball(16, 21, 7.5, 7, '#f7aabb', .1); p.ball(17, 22, 3.5, 3.5, '#c0506e', .2); p.rect(12, 5, 9, 5, '#5a8fd0').rect(10, 9, 13, 2, '#3f6aa8'); }, true);

/* ───────── The floor, walls and decorations of one room, painted once ───────── */
const roomArt = (f, id) => art('room' + f + id, RW * TL, RH * TL, (p, r) => {
  const L = LOOK[f], room = FLOORS[f].rooms[id], lay = SHAPES[room[2]], w = ramp(L.wall), t = ramp(L.top), at = (x, y) => (lay[y - 1] || '')[x - 1] || '#', X2 = RW * TL, Y2 = RH * TL; r = seeded(f * 40 + room[0] * 7 + room[1] * 3 + 5);
  for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {         // floor squares
    const X = x * TL, Y = y * TL, c = L.floor[f === 4 ? (x + y) & 1 : r() < .3 ? 1 : 0], q = ramp(c); p.rect(X, Y, TL, TL, c);
    if (f === 0) { p.rect(X, Y, TL, 1, mix(c, '#fff0c0', .22)).rect(X, Y, 1, TL, mix(c, '#fff0c0', .16)).rect(X, Y + 23, TL, 1, q[1]).rect(X + 23, Y, 1, TL, q[1]); if (r() < .3) p.rect(X + 4 + r() * 14, Y + 4 + r() * 14, 2, 2, '#f4d08a'); }
    if (f === 1) { const e = '#b8b48e'; if ((x * 5 + y * 3) % 7 < 4) { p.ball(X + 7, Y + 8, 6, 5, e, .15); p.ball(X + 17, Y + 17, 5, 5, e, .1); } for (let i = 0; i < 4; i++) { const a = X + r() * 22, b = Y + 3 + r() * 20; p.rect(a, b - 2, 1, 3, q[1]).rect(a + 1, b - 1, 1, 2, q[3]); } if (r() < .09) petals(p, X + 12, Y + 12, 5, 2, 1.4, pick(['#ffffff']), '#ffe27a'); }
    if (f === 2) { for (let i = 0; i < 3; i++) { const o = i * 8, s = ((x + i) % 2) * 12; p.rect(X, Y + o, TL, 1, q[1]).rect(X + s, Y + o, 1, 8, q[1]).rect(X + s + 1, Y + o + 1, 11, 1, mix(c, '#fff0c0', .12)); } }
    if (f === 3) { p.rect(X, Y, TL, 1, q[3]).rect(X, Y + 23, TL, 1, q[1]).rect(X + 23, Y, 1, TL, q[1]); if (r() < .15) p.ball(X + 12, Y + 13, 8, 5, '#eaf4ff', .8); else if (r() < .2) p.rect(X + 5, Y + 7, 5, 1, q[1]).rect(X + 9, Y + 8, 1, 5, q[1]); }
    if (f === 4) { p.rect(X, Y, TL, 1, mix(c, '#ffffff', .3)).rect(X, Y, 1, TL, mix(c, '#ffffff', .2)).rect(X + 23, Y, 1, TL, q[1]).rect(X, Y + 23, TL, 1, q[1]); }
  }
  if (['open', 'boss', 'start', 'shop'].includes(room[2]) && f !== 1) { const c = ['#c8505e', '', '#b0405a', '#4f6ab8', '#b8304e'][f], [x, y, a, b] = [84, 76, 192, 124]; p.rect(x, y, a, b, c).rect(x, y, a, 3, ramp(c)[3]).rect(x, y + b - 3, a, 3, ramp(c)[1]); for (const e of [6, 10]) { p.rect(x + e, y + e, a - e * 2, 1, '#ffd98a').rect(x + e, y + b - e, a - e * 2, 1, '#ffd98a').rect(x + e, y + e, 1, b - e * 2, '#ffd98a').rect(x + a - e, y + e, 1, b - e * 2 + 1, '#ffd98a'); } for (let i = 0; i < 24; i++) p.rect(x + i * 8, y - 3, 3, 3, '#ffe6b0').rect(x + i * 8, y + b, 3, 3, '#e0b878'); }
  for (let y = 1; y <= 9; y++) for (let x = 1; x <= 13; x++) {        // water, ice, honey and star tiles
    const k = at(x, y), X = x * TL, Y = y * TL, near = (a, b) => at(x + a, y + b) === k;
    if (k === '~') { const [c, l] = L.water; p.rect(X, Y, TL, TL, c); if (!near(0, -1)) p.rect(X, Y, TL, 6, ramp(L.floor[0])[1]).rect(X, Y + 6, TL, 2, l); if (!near(0, 1)) p.rect(X, Y + 21, TL, 3, l); if (!near(-1, 0)) p.rect(X, Y, 2, TL, l); if (!near(1, 0)) p.rect(X + 22, Y, 2, TL, l); p.rect(X + r() * 14, Y + 10 + r() * 8, 7, 1, l).rect(X + r() * 16, Y + 12 + r() * 6, 4, 1, mix(l, '#ffffff', .5)); if (f === 1 && r() < .25) { p.flat(X + 12, Y + 14, 6, 4, '#4f9f5a').flat(X + 12, Y + 13, 5, 3, '#7ccb6c'); p.rect(X + 12, Y + 13, 6, 1, c); } }
    if (k === 's') { p.rect(X, Y, TL, TL, '#bfe2f6').rect(X + (r() * 12), Y + 5 + r() * 12, 9, 1, '#ffffff').rect(X + 4 + r() * 12, Y + 3 + r() * 16, 5, 1, '#ffffff'); if (!near(0, -1)) p.rect(X, Y, TL, 2, '#ffffff'); if (!near(0, 1)) p.rect(X, Y + 22, TL, 2, '#8fbfe0'); if (!near(-1, 0)) p.rect(X, Y, 2, TL, '#e6f6ff'); if (!near(1, 0)) p.rect(X + 22, Y, 2, TL, '#8fbfe0'); }
    if (k === 'h') { p.ball(X + 12, Y + 12, 15, 13, '#f2b13b', .3); if (r() < .4) p.rect(X + 6, Y + 7, 5, 2, '#fff0b0'); }
    if (k === 'P') { p.rect(X + 1, Y + 1, 22, 22, '#4a3a68').rect(X + 2, Y + 2, 20, 19, '#8a7ab8').rect(X + 2, Y + 2, 20, 2, '#b8aae0'); }
    if ('ONS'.includes(k)) p.rect(X, Y + 18, TL, 6, '#2a1a3a33');
  }
  p.rect(TL, TL, 13 * TL, 5, '#1c123640').rect(TL, TL, 4, 9 * TL, '#1c123630');   // soft shadow by the walls
  // the back wall, which you can see the front of
  p.rect(0, 0, X2, TL, w[2]).rect(0, 0, X2, 5, t[2]).rect(0, 4, X2, 1, t[0]).rect(0, 22, X2, 2, t[1]);
  for (let i = 0; i < 40; i++) p.rect(r() * X2, 6 + r() * 14, 5, 1, r() < .5 ? w[1] : w[3]);
  for (const cx of [2, 4, 5, 9, 10, 12]) { const X = cx * TL + 2;
    if (f === 0) { p.rect(X, 16, 20, 2, '#8a5a3c'); ['#ff6f7f', '#ffcf5e', '#8fc86a'].forEach((c, i) => p.rect(X + 1 + i * 7, 9, 5, 7, c).rect(X + 1 + i * 7, 8, 5, 2, '#fff2d0')); }
    if (f === 1) { for (let i = 0; i < 9; i++) p.ball(X + i * 2.4, 6 + r() * 11, 3, 3, i % 2 ? '#4f8f5a' : '#5fae5a'); p.ball(X + 6, 11, 2, 2, '#ffb0d4', .5); p.ball(X + 15, 14, 2, 2, '#fff0a8', .5); }
    if (f === 2) { p.rect(X - 1, 6, 22, 16, '#5a3440'); for (let i = 0; i < 7; i++) p.rect(X + i * 3, 8 + (i * 5 % 3), 2, 12 - (i * 5 % 3), ['#c8505e', '#4f86c0', '#e8b04a', '#5a9f72', '#9a6ac0'][Math.floor(r() * 5)]); p.rect(X - 1, 20, 22, 2, '#7a4a50'); }
    if (f === 3) { if (cx % 2) { p.ball(X + 10, 13, 8, 8, '#fff6e0', .6); p.rect(X + 10, 8, 1, 6, '#3a2a4c').rect(X + 10, 13, 4, 1, '#3a2a4c'); } else { p.rect(X + 3, 7, 14, 13, '#2c3f7a').rect(X + 9, 7, 2, 13, '#eaf4ff').rect(X + 3, 12, 14, 2, '#eaf4ff').dot(X + 6, 9, '#fff').dot(X + 14, 16, '#fff'); p.rect(X + 2, 19, 16, 3, '#ffffff'); } }
    if (f === 4) { if (cx % 2) { p.rect(X + 4, 6, 12, 13, '#d8405a'); p.poly([[X + 4, 19], [X + 16, 19], [X + 10, 23]], '#d8405a'); p.ball(X + 10, 12, 3, 3, '#ffd84f', .3); } else { p.rect(X + 4, 6, 12, 14, '#ffd98a').rect(X + 6, 8, 8, 12, '#6fb8f0').rect(X + 9, 8, 2, 12, '#ffd98a'); } }
  }
  // the side and front walls, seen from the top
  const slab = (x, y, a, b) => { p.rect(x, y, a, b, t[2]); for (let i = 0; i < a * b / 60; i++) p.rect(x + r() * (a - 7), y + r() * (b - 2), 6, 1, r() < .5 ? t[1] : t[3]); };
  slab(0, 5, TL, Y2); slab(X2 - TL, 5, TL, Y2); slab(0, Y2 - TL, X2, TL); p.rect(TL - 2, TL - 2, 2, 9 * TL + 2, t[3]).rect(X2 - TL, TL - 2, 2, 9 * TL + 2, t[1]).rect(TL - 2, Y2 - TL, X2 - 2 * TL + 4, 2, t[3]);
  if (f === 3) p.rect(0, 0, X2, 3, '#ffffff');
});
// Doors. side: up, down, left or right. kind: open, shut, lock, big or crack
const doorArt = (f, side, kind) => art('door' + f + side + kind, 34, 34, p => {
  const L = LOOK[f], t = ramp(L.top), up = side === 'up', c = kind === 'big' ? '#c8405e' : kind === 'shut' ? '#8a86a8' : '#a8703f', q = ramp(c);
  if (kind === 'crack') { const k = up ? ramp(L.wall)[0] : t[0]; [[17, 8], [14, 12], [18, 15], [13, 19], [20, 19], [16, 23], [21, 11]].forEach(([x, y], i, a) => { const n = a[i + 1] || [18, 27]; p.poly([[x, y], [x + 2, y], [n[0] + 1, n[1]], [n[0], n[1]]], k); }); p.rect(9, 27, 3, 2, k).rect(21, 25, 3, 2, k); return; }
  const gold = kind === 'big' ? '#ffd84f' : '#e8c07a';
  p.rect(2, 2, 30, 30, gold).rect(2, 2, 30, 2, '#fff0b8').rect(2, 30, 30, 2, '#a8783c'); p.rect(5, up ? 5 : 5, 24, 24, '#1c1230');
  if (kind === 'open') { const fl = mix(L.floor[0], '#1c1230', .45); if (up) p.rect(5, 5, 24, 27, fl).rect(5, 5, 24, 5, '#1c1230'); else if (side === 'down') p.rect(5, 2, 24, 27, fl); else if (side === 'left') p.rect(5, 5, 27, 24, fl); else p.rect(2, 5, 27, 24, fl); return; }
  p.rect(5, 5, 24, 24, q[2]).rect(5, 5, 24, 2, q[3]); for (let i = 0; i < 4; i++) p.rect(10 + i * 6, 5, 1, 24, q[1]);
  if (kind === 'shut') { for (let i = 0; i < 4; i++) p.rect(7 + i * 6, 5, 3, 24, '#c9d2e6').rect(9 + i * 6, 5, 1, 24, '#5a5478'); }
  else { p.rect(5, 10, 24, 2, gold).rect(5, 23, 24, 2, gold); p.ball(17, 17, kind === 'big' ? 7 : 5.5, kind === 'big' ? 7 : 5.5, gold, .2); p.rect(16, 14, 3, 4, '#3a2030').rect(16, 17, 2, 4, '#3a2030'); if (kind === 'big') p.rect(12, 9, 2, 3, '#fff').rect(20, 9, 2, 3, '#fff'); }
}, true);

/* ───────── Gear pictures ───────── */
// Swords point to the right. The paw holds them at x = 5
const swordArt = id => art('sword' + id, 46, 16, p => {
  const len = find(SWORDS, id).reach + 5, g = '#ffcf5e';
  if (id === 'toothpick') { p.poly([[5, 7], [len - 6, 6], [len, 8], [len - 6, 10], [5, 10]], '#e8bc80'); p.rect(6, 7, len - 11, 1, '#fff0c8'); p.rect(8, 5, 2, 7, '#c8505e'); }
  if (id === 'needle') { p.poly([[4, 7], [len - 8, 7], [len, 8.5], [len - 8, 10], [4, 10]], '#c9d6ee'); p.rect(6, 7, len - 12, 1, '#ffffff'); p.ball(5, 8, 3.5, 3, '#c9d6ee'); p.rect(4, 8, 3, 1, '#3a2a4c'); p.rect(9, 5, 2, 7, '#e8607a'); }
  if (id === 'candy') { p.rect(4, 6, len - 8, 5, '#fff6f0'); for (let i = 0; i < 6; i++) p.poly([[6 + i * 5, 6], [8 + i * 5, 6], [6 + i * 5, 11], [4 + i * 5, 11]], '#e8405a'); p.ball(len - 4, 6, 4, 4, '#fff6f0', .3); p.rect(len - 6, 1, 4, 4, '#e8405a').rect(len - 4, 7, 3, 3, '#e8405a'); }
  if (id === 'pencil') { p.rect(3, 6, 5, 6, '#ff8fb0').rect(8, 6, 2, 6, '#c9d2e6').rect(10, 6, len - 18, 6, '#ffc84a').rect(10, 6, len - 18, 2, '#ffe88a').rect(10, 10, len - 18, 2, '#e09a2c'); p.poly([[len - 8, 6], [len, 9], [len - 8, 12]], '#f7ddb0'); p.poly([[len - 3, 7.6], [len + 1, 9], [len - 3, 10.4]], '#3a2a4c'); }
  if (id === 'icicle') { p.poly([[6, 5], [len - 12, 5], [len, 8.5], [len - 12, 12], [6, 12]], '#8fd4f4'); p.poly([[6, 6], [len - 12, 6], [len - 2, 8], [6, 8]], '#e8fbff'); p.rect(3, 6, 6, 5, '#6a7ac0').rect(8, 4, 2, 9, '#ffffff'); }
  if (id === 'fork') { p.rect(4, 7, len - 14, 3, g).rect(4, 7, len - 14, 1, '#fff4b0'); p.rect(len - 11, 3, 4, 11, g).rect(len - 9, 3, 9, 2, g).rect(len - 9, 7, 9, 3, g).rect(len - 9, 12, 9, 2, g).rect(len - 9, 3, 9, 1, '#fff4b0').rect(len - 9, 7, 9, 1, '#fff4b0'); p.ball(4, 8, 3, 3, g, .3); }
}, true);
const shieldPaint = (p, id, x, y, s = 1) => {
  if (id === 'button') { p.ball(x, y, 5.4 * s, 5.4 * s, '#5fa0dc', .1); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.rect(x + a * 1.6 * s - .5, y + b * 1.6 * s - .5, s, s, '#1f3a68'); }
  if (id === 'cap') { for (let i = 0; i < 10; i++) p.rect(x + Math.cos(i * .628) * 5.4 * s - 1, y + Math.sin(i * .628) * 5.4 * s - 1, 2 * s, 2 * s, '#b8304a'); p.ball(x, y, 5 * s, 5 * s, '#e8485e', .2); p.flat(x, y, 2 * s, 2 * s, '#fff2d0'); }
  if (id === 'cookie') { p.ball(x, y, 5.8 * s, 5.8 * s, '#dda15e', .1); [[-2, -2], [2, -1], [-1, 2], [3, 3], [0, 0]].forEach(([a, b]) => p.rect(x + a * s - .5, y + b * s - .5, 2 * s, 2 * s, '#5a3030')); }
  if (id === 'walnut') { p.ball(x, y, 5.4 * s, 6.4 * s, '#a8764a', .1); p.rect(x - .5 * s, y - 6 * s, s, 12 * s, '#6b4438'); p.rect(x - 3 * s, y - 3 * s, s, 5 * s, '#7f5238').rect(x + 3 * s, y - 2 * s, s, 5 * s, '#7f5238'); }
  if (id === 'watch') { p.ball(x, y, 6 * s, 6 * s, '#ffcf5e', .1); p.flat(x, y, 4.2 * s, 4.2 * s, '#fffaf0'); p.rect(x - .5 * s, y - 3 * s, s, 3.5 * s, '#3a2a4c').rect(x, y, 3 * s, s, '#3a2a4c'); p.rect(x - s, y - 7.5 * s, 2 * s, 2 * s, '#ffcf5e'); }
};
const hatPaint = (p, id, x, y) => {                // x, y is the top of the head
  if (id === 'acorn') { p.ball(x, y + 1, 9, 4.5, '#8a5a3c', .1); for (let i = 0; i < 6; i++) p.dot(x - 6 + i * 2.4, y + (i % 2) * 2, '#5f3b30'); p.rect(x - 1, y - 6, 2, 4, '#6b4438'); }
  if (id === 'leaf') { p.ball(x, y + 2, 10, 2.6, '#4f9f5a'); leafShape(p, x - 6, y + 1, 1.5, -.5, '#7ccb6c'); p.rect(x + 5, y - 7, 1, 4, '#3f7d4a'); }
  if (id === 'wizard') { p.ball(x, y + 2, 10.5, 2.6, '#4a4aa8'); p.poly([[x - 7, y + 2], [x + 7, y + 2], [x + 4, y - 6], [x + 6, y - 11], [x - 2, y - 7]], '#5f5fd0'); p.rect(x - 6, y - 1, 12, 2, '#ffd84f'); p.rect(x - 2, y - 5, 2, 2, '#fff0a0').rect(x + 2, y - 8, 1, 1, '#fff0a0'); }
  if (id === 'beanie') { p.ball(x, y + 1, 9, 5.5, '#4f9fd8', .1); p.rect(x - 9, y + 2, 18, 3, '#ffffff').rect(x - 7, y - 1, 14, 1, '#ffffff'); p.ball(x, y - 5, 2.8, 2.8, '#ffffff', .6); }
  if (id === 'party') { p.poly([[x, y - 12], [x + 6, y + 3], [x - 6, y + 3]], '#ff6f96'); p.poly([[x - 1.5, y - 7], [x + 2, y - 6], [x + 3, y - 3], [x - 3, y - 4]], '#ffe66d'); p.rect(x - 5, y, 10, 2, '#7fd8ff'); p.ball(x, y - 12, 2.2, 2.2, '#ffe66d', .3); }
  if (id === 'helmet') { p.ball(x, y + 2, 9.5, 6.5, '#aebbd8', .1); p.rect(x - 9, y + 4, 18, 2, '#7f8cb0'); p.rect(x - 1, y - 4, 2, 9, '#ffd84f'); for (let i = 0; i < 5; i++) p.ball(x - 1 - i * 1.6, y - 6 - Math.sin(i * .8) * 3, 2.4, 2.4, '#e8405a', .2); }
  if (id === 'spinner') { p.ball(x, y + 1, 9, 5.5, '#ff7f5e', .1); p.poly([[x - 2, y - 4], [x + 3, y - 4], [x + 5, y + 4], [x - 3, y + 4]], '#ffe66d'); p.rect(x - 9, y + 3, 19, 2, '#5fb0e8'); p.rect(x, y - 7, 1, 4, '#5a4a6a').rect(x - 7, y - 8, 7, 2, '#7fd86a').rect(x + 1, y - 8, 7, 2, '#ff6f96'); }
  if (id === 'crown') { p.poly([[x - 7, y + 4], [x - 8, y - 6], [x - 4, y - 1], [x, y - 8], [x + 4, y - 1], [x + 8, y - 6], [x + 7, y + 4]], '#ffcf3e'); p.rect(x - 7, y + 2, 14, 2, '#e09a2c').rect(x - 1, y - 2, 3, 3, '#ff5f7f').rect(x - 6, y - 1, 2, 2, '#fff4b0'); }
};
const gearArt = (slot, id) => slot === 'sword' ? swordArt(id) : art('gear' + slot + id, 28, 28, p => { if (!id) { p.rect(6, 13, 16, 3, '#8a80b0'); return; } if (slot === 'shield') shieldPaint(p, id, 14, 15, 2); else hatPaint(p, id, 14, 17); }, true);

/* ───────── The mouse knight (40 by 48, feet near the bottom) ───────── */
function knightArt(w, dir = 'front', frame = 0, mood = '') {
  return art('kn' + [w.coat, w.shield, w.hat, dir, frame, mood], 40, 50, p => {
    if (dir === 'left') { p.g.translate(40, 0); p.g.scale(-1, 1); }
    const side = dir === 'left' || dir === 'right', back = dir === 'back', fur = find(COATS, w.coat).c, r = ramp(fur), st = [0, 1.6, 0, -1.6][frame], b = frame % 2, cx = 20, hy = 26 - b, by = 38 - b, fx = side ? 3 : 0, pink = '#f4a0b0', steel = '#a9b8da', cape = '#d8405a';
    const tail = () => { for (let i = 0; i < 8; i++) p.ball(side ? 13 - i * 1.3 : back ? 20 + i * 1.2 : 26 + i * 1, 43 - Math.sin(i / 2.4) * 4, 1.3, 1.3, pink); };
    if (!back) tail();
    p.ball(16 + (side ? st * 1.3 : 0), 46 - Math.max(0, st), 3, 2, pink); p.ball(24 - (side ? st * 1.3 : 0), 46 - Math.max(0, -st), 3, 2, pink);
    if (!back) p.poly(side ? [[17, by - 6], [18, by + 5], [9 - b, by + 7]] : [[14, by - 5], [26, by - 5], [29, by + 7], [11, by + 7]], ramp(cape)[1]);
    p.ball(cx, by, 7, 7, steel, .1); if (!back) { p.rect(cx - 5 + fx, by + 1, 10, 2, '#8a5a3c').rect(cx - 1 + fx, by + 1, 3, 2, '#ffd84f'); p.rect(cx - 2 + fx, by - 5, 4, 4, '#e8eefc'); }
    if (back) { p.poly([[14, by - 6], [26, by - 6], [29 + b, by + 8], [11 - b, by + 8]], cape); p.rect(14, by - 6, 3, 13, ramp(cape)[3]).rect(23, by - 4, 2, 12, ramp(cape)[1]); }
    p.ball(cx + (side ? 5 : 7.5), by, 2.6, 3, fur); if (!side) p.ball(cx - 7.5, by, 2.6, 3, fur);
    const ear = (x, y) => { p.ball(x, y, 6, 6, fur); if (!back) p.flat(x, y + .5, 3.6, 3.8, pink); };
    if (side) { ear(14, hy - 8); } else { ear(cx - 9, hy - 8); ear(cx + 9, hy - 8); }
    p.ball(cx + (side ? 1 : 0), hy, 10, 8.2, fur, .15);
    if (side) { p.ball(cx + 9, hy + 3, 4.5, 3.4, mix(fur, '#ffffff', .4), .3); p.ball(cx + 13, hy + 2, 1.8, 1.7, '#ff7f94', .4); ear(18, hy - 7); }
    else if (!back) { p.ball(cx, hy + 4, 4.4, 3, mix(fur, '#ffffff', .5), .6); p.ball(cx, hy + 2, 1.9, 1.6, '#ff7f94', .3); p.rect(cx - 1, hy + 5, 2, 1, '#6a4458'); }
    if (w.hat) hatPaint(p, w.hat, cx + (side ? 1 : 0), hy - 8);   // the hat goes on before the eyes so it never hides them
    if (back) tail(); else for (const s of side ? [1] : [-1, 1]) {
      const ex = side ? cx + 4 : cx + s * 5 - 1, ey = hy - 3;
      if (mood === 'ouch') p.rect(ex - 1, ey + 1, 4, 1, '#241628').rect(ex, ey + 2, 3, 1, '#241628'); else if (mood === 'happy') p.rect(ex - 1, ey + 2, 1, 2, '#241628').rect(ex, ey + 1, 2, 1, '#241628').rect(ex + 2, ey + 2, 1, 2, '#241628');
      else if (mood === 'blink') p.rect(ex, ey + 3, 3, 1, '#241628'); else p.rect(ex, ey, 3, 5, '#241628').rect(ex, ey + 1, 1, 2, '#ffffff');
      p.rect(side ? cx + 3 : cx + s * 8 - 1, hy + 3, 2, 1, mix(fur, '#ff7a94', .6));
    }
    if (w.shield) { if (back) p.atop(() => 0); shieldPaint(p, w.shield, side ? cx + 1 : back ? 10 : 30, by + (side ? 2 : 1)); }
    p.g.setTransform(1, 0, 0, 1, 0, 0);
  }, true);
}

/* ───────── Bug pictures. They all look to the right ───────── */
const INK = '#241628';
function eyes(p, x, y, mood, gap = 6, s = 1) {   // big cross eyes with grumpy eyebrows
  for (const d of [0, 1]) { const ex = x + d * gap; p.ball(ex, y, 2.6 * s, 3 * s, '#ffffff', 1);
    if (mood === 'dizzy') { p.rect(ex - 1.5 * s, y - 1.5 * s, s, s, INK).rect(ex + .5 * s, y - 1.5 * s, s, s, INK).rect(ex - .5 * s, y - .5 * s, s, s, INK).rect(ex - 1.5 * s, y + .5 * s, s, s, INK).rect(ex + .5 * s, y + .5 * s, s, s, INK); }
    else { p.rect(ex + (d ? -.6 : .2) * s, y - .6 * s, 1.6 * s, 2.4 * s, INK); if (mood !== 'happy') p.poly(d ? [[ex - 2.6 * s, y - 1.4 * s], [ex + 2.8 * s, y - 4 * s], [ex + 2.8 * s, y - 2.4 * s], [ex - 2.6 * s, y + .2 * s]] : [[ex - 2.8 * s, y - 4 * s], [ex + 2.6 * s, y - 1.4 * s], [ex + 2.6 * s, y + .2 * s], [ex - 2.8 * s, y - 2.4 * s]], INK); } }
}
const legs = (p, xs, y, f, c = '#3a2a3c', h = 4) => xs.forEach((x, i) => p.rect(x + ((i + f) % 2 ? 1 : -1), y, 2, h, c));
// A bent leg: body, up to the knee, down to the foot
const bent = (p, x0, y0, x1, y1, x2, y2, w, c) => { p.poly([[x0, y0], [x1, y1], [x1, y1 + w], [x0, y0 + w]], c); p.poly([[x1 - w / 2, y1], [x1 + w / 2, y1], [x2 + w / 2, y2], [x2 - w / 2, y2]], c); };
const wing = (p, x, y, a, b) => p.ball(x, y, a, b, ['#8fb0d8', '#b8d4f0', '#dcecfb', '#f2faff', '#ffffff'], .3);
const BUGART = {
  ant(p, f, m) { legs(p, [10, 15, 20, 25], 25, f); p.ball(9, 19, 6, 5.5, '#b5503c'); p.ball(17, 21, 3.5, 3.5, '#c8644a'); p.ball(25, 17, 7, 6.5, '#d8704e'); p.rect(24, 7, 1, 5, '#7a3434').rect(30, 6, 1, 6, '#7a3434').rect(23, 6, 2, 2, '#ff9a6a').rect(30, 5, 2, 2, '#ff9a6a'); eyes(p, 23, 16, m); p.rect(24, 21, 5, 1, INK); },
  beetle(p, f, m) { legs(p, [9, 15, 21], 25, f); p.ball(26, 18, 6.5, 6, '#5a4a7a'); p.ball(14, 17, 11.5, 9.5, '#4f86c8'); p.rect(14, 8, 1, 17, '#2f4f8a').rect(6, 13, 5, 2, '#a8d0f8'); p.flat(9, 20, 2, 2, '#ffd84f').flat(19, 13, 2, 2, '#ffd84f').flat(20, 21, 2, 2, '#ffd84f'); eyes(p, 24, 17, m, 5.5); p.poly([[30, 21], [35, 18], [32, 24]], '#3a2a5a'); },
  fly(p, f, m) { wing(p, 11, f ? 10 : 14, 8, 4); p.ball(15, 19, 8.5, 6.5, '#8a5ac0'); p.rect(12, 14, 2, 11, '#c79af0').rect(17, 14, 2, 11, '#5f3a90'); p.ball(25, 17, 6.5, 6, '#a878dc'); eyes(p, 24, 16, m, 5); p.flat(27, 22, 3, 1.6, '#ff6f7f'); wing(p, 18, f ? 8 : 13, 7, 4); },
  pill(p, f, m) { if (m === 'ball') { p.ball(17, 17, 11, 11, '#7f8fa8', .1); for (let i = 0; i < 5; i++) { const a = f * .6 + i * TAU / 5; p.rect(17 + Math.cos(a) * 7 - 1.5, 17 + Math.sin(a) * 7 - 1.5, 3, 3, '#c9d6e8'); } p.flat(17, 17, 3, 3, '#4a5470'); return; } legs(p, [7, 12, 17, 22], 25, f, '#4a5470'); p.ball(15, 18, 12, 8.5, '#7f8fa8', .1); for (let i = 0; i < 5; i++) p.rect(6 + i * 4.4, 11 + Math.abs(i - 2), 1, 14 - Math.abs(i - 2), '#4a5470'); p.ball(26, 19, 6, 5.5, '#a8b8cc'); eyes(p, 25, 18, m, 5); },
  bee(p, f, m) { wing(p, 12, f ? 8 : 12, 6, 6); wing(p, 19, f ? 7 : 11, 6, 6); p.poly([[1, 18], [6, 15], [6, 21]], INK); p.ball(15, 18, 10, 8, '#ffcf3e', .1); p.atop(() => p.rect(8, 8, 3, 20, '#5a3a3c').rect(14, 8, 3, 20, '#5a3a3c')); p.ball(24, 17, 6.8, 6.5, '#ffdc6a', .2); p.rect(22, 6, 1, 5, INK).rect(28, 6, 1, 5, INK); eyes(p, 23, 16, m, 5.5); p.rect(24, 21, 4, 1, INK); },
  pillar(p, f, m) { p.ball(17, 18, 9.5, 9, '#8fd05a', .1); p.rect(12, 4, 2, 6, '#5a9a3c').rect(21, 4, 2, 6, '#5a9a3c'); p.ball(13, 4, 2, 2, '#ff8fb0', .3); p.ball(22, 4, 2, 2, '#ff8fb0', .3); eyes(p, 16, 17, m, 7, 1.15); p.ball(20, 23, 2.4, 1.6, '#ff9a4a', .3); p.rect(11, 21, 2, 1, '#ff9a7a').rect(27, 21, 2, 1, '#ff9a7a'); },
  worm(p, f, m) { p.flat(17, 28, 11, 3.5, '#3a2438').flat(17, 27, 9, 2.4, '#1c1230'); p.ball(17, 23, 6.5, 6, '#e8a08a'); p.ball(17, 15, 8, 7.5, '#f0b09a', .1); p.rect(11, 22, 12, 1, '#c07a6a'); p.ball(17, 28, 7, 2, '#6a4a5a'); eyes(p, 15, 14, m, 6.5); p.rect(11, 11, 8, 1, '#5a4030'); p.g.strokeStyle = '#4a3428'; p.g.strokeRect(11.5, 10.5, 6, 6); p.g.strokeRect(18.5, 10.5, 6, 6); p.rect(15, 20, 5, 1, INK); },
  moth(p, f, m) { const q = f ? 3 : 0; p.ball(9 + q, 13, 9 - q, 8, '#c9a878', .1); p.ball(25 - q, 13, 9 - q, 8, '#c9a878', .1); p.ball(11 + q, 22, 6 - q, 5, '#a8845c'); p.ball(23 - q, 22, 6 - q, 5, '#a8845c'); p.flat(8 + q, 13, 3, 3, '#7a4f6a').flat(26 - q, 13, 3, 3, '#7a4f6a').flat(8 + q, 13, 1.4, 1.4, '#ffe6b0').flat(26 - q, 13, 1.4, 1.4, '#ffe6b0'); p.ball(17, 18, 5.5, 8, '#f0dcc0', .1); p.poly([[14, 9], [11, 2], [15, 8]], '#8a6448'); p.poly([[20, 9], [23, 2], [19, 8]], '#8a6448'); eyes(p, 15, 15, m, 5); },
  silver(p, f, m) { for (let i = 0; i < 4; i++) p.ball(5 + i * 5, 20 + (i + f) % 2, 3 + i * .8, 3 + i * .9, '#b8c4dc', .1); p.rect(0, 16 + f, 4, 1, '#8a96b4').rect(0, 22 - f, 4, 1, '#8a96b4'); p.ball(25, 19, 7, 6, '#d8e2f4', .1); p.rect(28, 9, 1, 5, '#8a96b4').rect(31, 11, 3, 1, '#8a96b4'); eyes(p, 24, 18, m, 5.5); },
  spider(p, f, m) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) bent(p, 17 + s * 5, 18 + i * 2, 17 + s * (15 - i * 2), 9 + i * 5 + (f && i % 2 ? 2 : 0), 17 + s * (17 - i * 3), 26 + i, 2.4, '#5a4a88'); p.ball(17, 17, 9.5, 9, '#7a68b8', .1); eyes(p, 14, 16, m, 7, 1.2); p.rect(15, 22, 5, 1, INK); p.rect(12, 4, 11, 5, '#e8607a').rect(9, 8, 17, 2, '#b8405e'); },
  flea(p, f, m) { p.rect(8, 21, 2, 6 - f * 2, '#5a80b0').rect(24, 21, 2, 6 - f * 2, '#5a80b0').rect(5, 25 - f * 2, 4, 2, '#5a80b0').rect(25, 25 - f * 2, 4, 2, '#5a80b0'); p.ball(17, 18, 8, 7.5, '#a8d8f4', .2); p.ball(17, 11, 6, 3, '#ffffff', .8); eyes(p, 15, 17, m, 6); p.rect(16, 22, 4, 1, INK); },
  windup(p, f, m) { p.rect(1, 13 + f, 6, 3, '#ffd84f').rect(1, 18 - f, 6, 3, '#ffd84f').rect(6, 16, 4, 2, '#c98a3c'); legs(p, [12, 18, 24], 25, f, '#6a4438'); p.ball(18, 18, 10, 8.5, '#5fb8a0', .1); p.rect(10, 17, 16, 1, '#2f7a6a'); for (const x of [11, 16, 21]) p.dot(x, 20, '#d8fff0'); p.ball(26, 17, 6.5, 6, '#7fd8bc', .1); eyes(p, 25, 16, m, 5); p.ball(28, 7, 1.8, 1.8, '#ff6f7f', .3); p.rect(28, 8, 1, 3, INK); },
  frost(p, f, m) { legs(p, [10, 17, 24], 26, f, '#6a8ac0'); p.ball(17, 19, 11, 8.5, '#8fc4f0', .1); p.poly([[8, 13], [11, 3], [14, 12]], '#e8fbff'); p.poly([[14, 11], [18, 0], [21, 11]], '#d0f0ff'); p.poly([[21, 12], [25, 4], [27, 14]], '#e8fbff'); eyes(p, 16, 19, m, 7, 1.1); p.rect(17, 25, 5, 1, INK); },
  guard(p, f, m) { legs(p, [10, 16, 22], 25, f); p.poly([[17, 5], [29, 14], [26, 26], [8, 26], [5, 14]], '#6fae5a'); p.poly([[17, 5], [17, 26], [8, 26], [5, 14]], '#8fd070'); p.poly([[17, 9], [22, 14], [17, 20], [12, 14]], '#ffd84f'); eyes(p, 19, 18, m, 6); p.rect(20, 23, 5, 1, INK); },
  firefly(p, f, m) { wing(p, 12, f ? 8 : 13, 8, 4); p.ball(8, 20, 7, 6, m === 'glow' ? '#ffffff' : '#ffe66d', .6); p.ball(16, 18, 7, 6.5, '#5a3f68'); p.ball(24, 16, 7, 6.5, '#e8605a', .1); p.rect(23, 5, 1, 5, INK).rect(29, 6, 1, 5, INK); eyes(p, 23, 15, m, 5.5); wing(p, 19, f ? 7 : 12, 7, 4); },
  stag(p, f, m) { legs(p, [8, 14, 20], 26, f); p.ball(13, 18, 12, 10, '#a8503c', .1); p.rect(13, 9, 1, 18, '#6a2a30'); p.rect(5, 13, 6, 2, '#ffb090'); p.ball(25, 18, 7, 7, '#7a3a40', .1); p.poly([[28, 13], [35, 5], [36, 11], [31, 15]], '#ffcf8a'); p.poly([[29, 21], [36, 25], [35, 19], [31, 18]], '#ffcf8a'); eyes(p, 23, 17, m, 5.5); },
};
const bugArt = (k, f = 0, m = '') => art('bug' + k + f + m, 38, 32, p => BUGART[k](p, f, m), true);
const segArt = i => art('seg' + i, 18, 20, p => { p.rect(5, 15, 2, 4, '#4f7a34').rect(11, 15, 2, 4, '#4f7a34'); p.ball(9, 10, 7.5, 7.5, i % 2 ? '#7cbf4c' : '#a8dc6a', .1); p.rect(7, 4, 3, 2, '#ffd84f'); }, true);

/* ───────── The five bosses ───────── */
const BOSSART = {
  bigbeetle(p, f, m) { legs(p, [16, 28, 40], 50, f, '#3a2a4c', 7); p.ball(30, 32, 26, 21, '#7a4fb0', .1); p.rect(29, 12, 2, 40, '#4a2a78'); for (const [x, y] of [[14, 26], [22, 40], [40, 22], [44, 38]]) p.ball(x, y, 4, 4, '#ff8fa0', .3); p.rect(12, 19, 10, 3, '#c8a0f0'); p.ball(55, 34, 13, 13, '#5a3f88', .1); eyes(p, 51, 31, m, 11, 2); p.poly([[60, 22], [72, 6], [74, 18], [66, 27]], '#ffd070'); p.poly([[52, 21], [54, 5], [60, 19]], '#ffd070'); p.rect(53, 41, 9, 2, INK); p.ball(28, 12, 9, 4, '#e8405a', .2); p.rect(20, 11, 16, 2, '#fff2d0'); },
  queenbee(p, f, m) { wing(p, 24, f ? 12 : 20, 14, 11); wing(p, 40, f ? 11 : 19, 13, 11); p.poly([[2, 40], [12, 32], [12, 46]], INK); p.ball(30, 37, 23, 17, '#ffc83a', .1); p.atop(() => { for (const x of [14, 26, 38]) p.rect(x, 10, 6, 50, '#5a3a3c'); }); p.ball(54, 33, 14, 13, '#ffdc6a', .2); eyes(p, 50, 31, m, 11, 2); p.rect(53, 41, 8, 2, INK); p.rect(46, 41, 4, 2, '#ff9a7a').rect(64, 41, 4, 2, '#ff9a7a'); p.poly([[44, 22], [42, 8], [49, 15], [54, 5], [59, 15], [66, 8], [64, 22]], '#ff8fc0'); p.rect(44, 19, 20, 3, '#ffe66d'); p.ball(54, 14, 2.4, 2.4, '#7fe8ff', .3); },
  bookworm(p, f, m) { p.flat(40, 54, 28, 7, '#3a2438').flat(40, 53, 24, 5, '#1c1230'); for (let i = 0; i < 3; i++) p.ball(40 + (i === 1 ? 2 : 0), 48 - i * 8, 17 - i, 9, i % 2 ? '#e8a08a' : '#f4b8a0', .1); p.ball(41, 23, 19, 17, '#f4b8a0', .1); eyes(p, 36, 22, m, 14, 2.2); p.g.strokeStyle = '#6a3a50'; p.g.lineWidth = 2; p.g.strokeRect(28, 14, 14, 14); p.g.strokeRect(43, 14, 14, 14); p.rect(39, 34, 9, 2, INK); p.rect(24, 4, 32, 5, '#3f4a8a').poly([[40, -3], [62, 4], [40, 10], [18, 4]], '#5a68c0'); p.rect(58, 4, 2, 11, '#ffd84f').rect(57, 14, 4, 4, '#ffd84f'); p.ball(40, 55, 20, 3, '#6a4a5a'); },
  clockspider(p, f, m) { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const kx = 40 + s * (35 - i * 2), ky = 12 + i * 8 - (f && i % 2 ? 2 : 0), fx = 40 + s * (37 - i * 5), fy = 50 + i * 2; bent(p, 40 + s * 16, 30 + i * 4, kx, ky, fx, fy, 3.4, '#4a5a90'); p.ball(kx, ky + 1, 2.6, 2.6, '#ffd070', .2); p.rect(fx - 2, fy - 1, 5, 3, '#ffd070'); } p.ball(40, 32, 23, 21, '#6a88c8', .1); p.ball(40, 41, 12, 9, '#fff6e0', .6); p.rect(39, 35, 2, 7, INK).rect(40, 41, 6, 2, INK); eyes(p, 34, 25, m, 13, 2.2); p.rect(28, 2, 25, 9, '#3a3f68').rect(22, 10, 37, 4, '#4f568c').rect(28, 7, 25, 3, '#ffd84f'); },
  bugking(p, f, m) { p.poly([[14, 24], [66, 24], [76, 58], [4, 58]], '#c8304e'); p.rect(4, 55, 72, 5, '#fff6ee'); for (let i = 0; i < 9; i++) p.rect(8 + i * 8, 56, 2, 3, INK); legs(p, [28, 48], 56, f, '#3a2a3c', 5); p.ball(40, 40, 20, 18, '#e8604a', .1); p.rect(39, 28, 2, 28, '#7a2438'); for (const [x, y] of [[29, 38], [51, 38], [33, 50], [47, 50]]) p.flat(x, y, 3.4, 3.4, '#4a2038'); p.ball(40, 26, 17, 14, '#5a3a5c', .1); eyes(p, 33, 25, m, 13, 2.2); p.ball(40, 35, 9, 2.6, '#e8d8c8', .3); const y = m === 'dizzy' ? 3 : 0, x = m === 'dizzy' ? 5 : 0; p.poly([[25 + x, 15 + y], [22 + x, 0 + y], [32 + x, 8 + y], [40 + x, -2 + y], [48 + x, 8 + y], [58 + x, 0 + y], [55 + x, 15 + y]], '#ffd23c'); p.rect(25 + x, 12 + y, 30, 3, '#e09a2c').rect(38 + x, 6 + y, 4, 4, '#7fe8ff'); },
};
const bossArt = (k, f = 0, m = '') => art('boss' + k + f + m, 80, 62, p => BOSSART[k](p, f, m), true);

/* ───────── Little signs for the screen edges ───────── */
ICONS.bag = p => { p.ball(10, 12, 7.5, 7, '#c98a56', .2); p.rect(4, 6, 13, 5, '#a8623c').rect(8, 10, 5, 4, '#ffd84f').rect(7, 2, 7, 2, '#a8623c').rect(6, 3, 2, 4, '#a8623c').rect(13, 3, 2, 4, '#a8623c'); };
ICONS.bigkey = p => { p.ball(6, 8, 5.4, 5.4, '#ff6f96', .3); p.flat(6, 8, 2, 2, '#5a2040'); p.rect(10, 6, 10, 4, '#ff6f96').rect(14, 10, 2, 4, '#c8406a').rect(18, 10, 2, 4, '#c8406a').rect(10, 6, 10, 1, '#ffc0d4'); };
ICONS.sword = p => { p.poly([[18, 1], [19, 5], [9, 15], [5, 11]], '#f0d8a0'); p.poly([[18, 1], [7, 13], [5, 11]], '#fff6d8'); p.poly([[3, 10], [10, 17], [8, 18], [2, 12]], '#e8607a'); p.rect(2, 15, 4, 4, '#8a5a3c'); };
ICONS.roll = p => { p.ball(11, 10, 7.5, 7.5, '#a9b8da', .2); p.flat(11, 10, 4, 4, '#5a6a98').flat(11, 10, 2.4, 2.4, '#e8eefc'); p.rect(0, 6, 4, 2, '#fff').rect(0, 11, 3, 2, '#fff').rect(1, 16, 5, 2, '#fff'); };
ICONS.crown = p => hatPaint(p, 'crown', 10, 12);
ICONS.shield = p => shieldPaint(p, 'button', 10, 10, 1.6);
ICONS.big = ICONS.bigkey;
