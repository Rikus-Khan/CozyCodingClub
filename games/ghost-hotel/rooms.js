'use strict';
/* Friendly Ghost Hotel, part 2: the rooms, and things you can buy to decorate the hotel. */

// Which room is where, from the bottom floor up. Each new floor you buy adds the next line.
const COLS = 3, PLAN = ['dusty', 'freezing', 'spooky', 'sunny', 'dusty', 'freezing', 'musical', 'spooky', 'sunny', 'garden', 'musical', 'bubbly', 'bubbly', 'starry', 'garden'];
const ROOMS = PLAN.map((theme, i) => ({ i, theme, c: i % COLS, f: Math.floor(i / COLS) }));
const FLOOR_COST = [0, 0, 70, 180, 340], SOFA_COST = [30, 80, 160];
// Neighbors share a wall, a floor or a ceiling
const touching = (i, floors) => { const { c, f } = ROOMS[i], out = []; if (c > 0) out.push(i - 1); if (c < COLS - 1) out.push(i + 1); if (f > 0) out.push(i - COLS); if (f < floors - 1) out.push(i + COLS); return out; };

function roomArt(theme, w, h) {
  return art('room' + theme + w + 'x' + h, w, h, (p, r) => {
    const fl = h - 13, F = c => p.rect(0, fl, w, h - fl, c).rect(0, fl, w, 1, mix(c, '#ffffff', .3)), many = (n, fn) => { for (let i = 0; i < n; i++) fn(r() * w, r() * fl, i); };
    const bed = (x, c) => p.rect(x, fl - 6, 22, 8, '#6b4438').rect(x, fl - 10, 3, 14, '#8a5a3c').rect(x + 3, fl - 8, 18, 5, c).rect(x + 3, fl - 9, 6, 3, '#fff8ee').rect(x + 20, fl - 5, 2, 9, '#8a5a3c');
    if (theme === 'dusty') {
      p.rect(0, 0, w, h, '#8f7a5a'); for (let x = 4; x < w; x += 12) p.rect(x, 0, 2, fl, '#a08a68'); F('#6e543c'); bed(5, '#b89a78');
      for (const [X, s] of [[0, 1], [w, -1]]) { for (let k = 1; k < 4; k++) for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2, d = k * 7; p.dot(X + s * Math.cos(a) * d, Math.sin(a) * d, '#efe6d2'); } for (let i = 0; i < 24; i++) p.dot(X + s * i, 0, '#efe6d2').dot(X + s * i * .8, i * .8, '#efe6d2').dot(X, i, '#efe6d2'); }
      p.rect(w - 24, fl - 14, 18, 17, '#6b4a34').rect(w - 23, fl - 9, 16, 1, '#4a3024').rect(w - 23, fl - 3, 16, 1, '#4a3024'); [[12, 5], [w - 14, 3], [w / 2, 6]].forEach(([x, q]) => { p.ball(x, h - 9, 4, 2.4, '#c9bda4'); p.dot(x - 1, h - 10, '#3a2c30').dot(x + 1, h - 10, '#3a2c30'); }); many(16, (x, y) => p.dot(x, y, '#d8c8a4'));
    }
    if (theme === 'freezing') {
      p.rect(0, 0, w, h, '#6fb0e0'); many(20, (x, y) => p.rect(x, y, 5, 1, '#86c2ea')); F('#d8efff'); for (let x = 2; x < w; x += 7) p.poly([[x, 0], [x + 5, 0], [x + 2.5, 5 + r() * 9]], '#e8f7ff');
      const s = w - 15; p.ball(s, fl + 1, 8, 6.5, '#f4fbff', .5); p.ball(s, fl - 8, 5.5, 5, '#f4fbff', .5); p.rect(s - 3, fl - 10, 1, 2, '#2c2044').rect(s + 1, fl - 10, 1, 2, '#2c2044').rect(s - 1, fl - 8, 4, 1, '#ff9a3c').rect(s - 5, fl - 5, 10, 2, '#e8506a').rect(s - 4, fl - 17, 8, 4, '#4a4a78').rect(s - 6, fl - 13, 12, 1, '#4a4a78');
      bed(5, '#a8d8ff'); p.flat(12, fl + 5, 11, 2, '#fff'); many(12, (x, y) => p.rect(x, y, 2, 2, '#fff'));
    }
    if (theme === 'spooky') {
      p.rect(0, 0, w, h, '#523a7a'); for (let y = 3; y < fl; y += 9) for (let x = (y % 2) * 6; x < w; x += 12) p.rect(x, y, 1, 4, '#6a4e96').rect(x - 1, y + 1, 3, 1, '#6a4e96'); F('#3a2850'); for (let x = 0; x < w; x += 14) p.rect(x, fl + 1, 1, h, '#2a1c3c');
      p.rect(w / 2 - 14, 2, 28, 17, '#2a1c3c').rect(w / 2 - 12, 4, 24, 13, '#2c3a70'); p.ball(w / 2 + 6, 9, 4, 4, '#ffedb8', .5); p.rect(w / 2 - 1, 4, 1, 13, '#2a1c3c');
      for (const [x, y] of [[13, 7], [w - 14, 11]]) p.poly([[x - 8, y - 2], [x - 3, y], [x, y + 1], [x + 3, y], [x + 8, y - 2], [x + 5, y + 4], [x, y + 3], [x - 5, y + 4]], '#1e1430').rect(x - 2, y - 2, 4, 5, '#1e1430').dot(x - 1, y, '#ffe66d').dot(x + 1, y, '#ffe66d');
      p.ball(w - 14, fl + 1, 8, 6, '#ff9038', .2); p.rect(w - 15, fl - 7, 2, 3, '#5a8a48'); p.poly([[w - 19, fl], [w - 15, fl], [w - 17, fl - 3]], '#ffe66d').poly([[w - 13, fl], [w - 9, fl], [w - 11, fl - 3]], '#ffe66d').rect(w - 17, fl + 2, 7, 2, '#ffe66d'); bed(4, '#8a5ac0');
    }
    if (theme === 'sunny') {
      sky(p, ['#58c0f0', '#a8e4f4', '#fff0b8'], 0, fl, w); p.ball(w / 2 + 14, 9, 7, 7, '#ffe04a', .7); p.rect(0, fl - 6, w, 7, '#3fa8d8').rect(6, fl - 4, 12, 1, '#bfeaff').rect(w - 34, fl - 3, 14, 1, '#bfeaff'); F('#f4d898'); many(14, (x, y) => p.dot(x, fl + 2 + y % 10, '#d8b468'));
      p.poly([[9, fl + 3], [12, fl - 16], [15, fl - 16], [13, fl + 3]], '#a8703c'); for (const [dx, dy] of [[-9, 3], [9, 3], [-7, -4], [8, -4], [0, -7]]) p.poly([[13, fl - 18], [13 + dx * .6, fl - 20 + dy * .5], [13 + dx, fl - 14 + dy], [13 + dx * .4, fl - 16 + dy * .4]], '#4fae58'); p.ball(13, fl - 15, 2, 2, '#8a5a3c');
      const b = w - 15; p.rect(b, fl - 14, 1, 18, '#fff'); p.poly([[b - 12, fl - 8], [b, fl - 18], [b + 12, fl - 8]], '#ff6f7f'); p.poly([[b - 4, fl - 8], [b, fl - 18], [b + 4, fl - 8]], '#fff'); p.rect(w - 32, fl + 3, 8, 5, '#d8a850').rect(w - 32, fl + 1, 2, 2, '#d8a850').rect(w - 26, fl + 1, 2, 2, '#d8a850');
    }
    if (theme === 'musical') {
      p.rect(0, 0, w, h, '#c85a8c'); for (let x = 0; x < w; x += 10) p.rect(x, 0, 5, fl, '#d86c9c'); F('#7a3a68'); p.rect(3, fl - 16, 25, 20, '#3a2440').rect(3, fl - 17, 25, 2, '#5a3a60').rect(2, fl - 6, 27, 4, '#fffaf0'); for (let i = 0; i < 6; i++) p.rect(5 + i * 4, fl - 6, 2, 2, '#2c2044');
      const d = w - 15; p.ball(d, fl - 1, 9, 6.5, '#4fb8d8', .1); p.flat(d, fl - 5, 8.5, 2.4, '#fff4e0'); p.rect(d - 6, fl - 14, 1, 9, '#ffe28a').rect(d + 4, fl - 13, 1, 8, '#ffe28a').rect(d + 5, fl - 14, 8, 2, '#ffcf5e');
      [[w * .36, 8], [w * .5, 4], [w * .64, 9]].forEach(([x, y], i) => { p.flat(x, y + 6, 2.4, 1.8, ['#ffe66d', '#8fffd8', '#fff'][i]); p.rect(x + 1, y, 1, 6, ['#ffe66d', '#8fffd8', '#fff'][i]).rect(x + 1, y, 4, 2, ['#ffe66d', '#8fffd8', '#fff'][i]); });
    }
    if (theme === 'garden') {
      p.rect(0, 0, w, h, '#a8e0a0'); for (let x = 0; x < w; x += 8) p.rect(x, 0, 1, fl, '#c8f0b8'); for (let x = -2; x < w; x += 9) p.ball(x + r() * 3, 1, 6, 4 + r() * 3, '#4fa860'); F('#6fbf5c'); grass(p, r, fl + 1, w, 40, '#4fa050');
      [[8, 14, '#ff7fb0'], [18, 9, '#ffd84f'], [26, 13, '#fff'], [w - 26, 9, '#c78aff'], [w - 17, 15, '#ff8a5a'], [w - 7, 11, '#ff7fb0']].forEach(([x, q, c]) => { p.rect(x, fl + 3 - q, 1, q, '#3f8a48'); petals(p, x, fl + 3 - q, 5, 2.8, 2, c, '#ffe28a'); });
      for (const [x, y, c] of [[w * .4, 10, '#ff9a3c'], [w * .66, 7, '#6a8aff']]) p.flat(x - 2, y, 2, 2.4, c).flat(x + 3, y, 2, 2.4, c).rect(x, y - 2, 1, 5, '#2c2044');
    }
    if (theme === 'bubbly') {
      sky(p, ['#38b8d0', '#2a88c0', '#2a5a9c'], 0, h, w); F('#e8cc90'); for (const x of [6, 13, w - 20, w - 8]) for (let i = 0; i < 9; i++) p.flat(x + Math.sin(i * .9 + x) * 2, fl + 2 - i * 2, 2, 1.4, i % 2 ? '#3fae78' : '#5fd090');
      for (const [x, y, c, s] of [[w * .26, 9, '#ff9a3c', 1], [w * .74, 15, '#ffe04a', -1]]) { p.ball(x, y, 5, 3.4, c, .3); p.poly([[x - s * 4, y], [x - s * 9, y - 4], [x - s * 9, y + 4]], c); p.rect(x + s * 2, y - 1, 1, 2, '#2c2044'); }
      many(13, (x, y, i) => { const s = 1.5 + i % 3; p.flat(x, y, s, s, '#a8ecff'); p.flat(x, y, s - 1, s - 1, '#58c4e0'); p.dot(x - 1, y - 1, '#fff'); }); p.ball(w - 30, fl + 5, 4, 3, '#ff8fb8', .3); p.poly([[24, fl + 6], [27, fl + 1], [30, fl + 6]], '#ff8a5a');
    }
    if (theme === 'starry') {
      sky(p, ['#1a1650', '#3a2a80', '#6a3a90'], 0, h, w); stars(p, r, 46, fl, w); F('#b8b0d8'); for (const [x, s] of [[10, 4], [36, 3], [w - 12, 5], [w * .6, 2.5]]) p.flat(x, fl + 5, s, 1.8, '#9088b8');
      p.ball(w * .24, 10, 6, 6, '#ff9a6a', .2); p.poly([[w * .24 - 11, 13], [w * .24 + 11, 6], [w * .24 + 11, 8], [w * .24 - 11, 15]], '#ffe0a0'); p.ball(w * .5, 6, 3, 3, '#6fe0c0', .3);
      const x = w - 14; p.poly([[x - 5, fl], [x - 5, fl - 12], [x, fl - 20], [x + 5, fl - 12], [x + 5, fl]], '#f0f2ff'); p.poly([[x - 5, fl - 12], [x, fl - 20], [x + 5, fl - 12]], '#ff5f7f'); p.poly([[x - 5, fl - 6], [x - 9, fl + 1], [x - 5, fl]], '#ff5f7f'); p.poly([[x + 5, fl - 6], [x + 9, fl + 1], [x + 5, fl]], '#ff5f7f'); p.flat(x, fl - 8, 2.4, 2.4, '#58b8f0');
    }
  });
}

/* ───────── Things you can buy ───────── */
const PAINTS = [
  { id: 'plum', n: 'Plum purple', wall: '#7a5aa8', trim: '#ffd27a', roof: '#4a3478' }, { id: 'mint', n: 'Minty green', cost: 40, wall: '#5aa88c', trim: '#fff0c0', roof: '#2f6a5c' },
  { id: 'rose', n: 'Rosy pink', cost: 40, wall: '#d0709a', trim: '#fff0d8', roof: '#8a3a64' }, { id: 'pumpkin', n: 'Pumpkin orange', cost: 60, wall: '#d8803c', trim: '#ffe6a0', roof: '#7a3a3c' },
  { id: 'night', n: 'Midnight blue', cost: 60, wall: '#4a68b0', trim: '#c8f0ff', roof: '#26366c' },
];
const ROOFS = [
  { id: 'flag', n: 'Ghost flag', paint: p => { p.rect(8, 2, 2, 28, '#c9d2e6'); p.poly([[10, 3], [27, 5], [24, 10], [27, 15], [10, 15]], '#ff7fa8'); p.flat(17, 8, 3, 3, '#fff').rect(14, 8, 6, 4, '#fff').rect(15, 8, 1, 1, '#2c2044').rect(18, 8, 1, 1, '#2c2044'); } },
  { id: 'pump', n: 'Smiling pumpkin', cost: 50, paint: p => { p.ball(16, 20, 13, 10, '#ff9038', .2); p.rect(15, 7, 3, 5, '#5a8a48'); p.poly([[8, 19], [13, 19], [10.5, 15]], '#ffe66d').poly([[19, 19], [24, 19], [21.5, 15]], '#ffe66d'); p.poly([[9, 22], [23, 22], [16, 27]], '#ffe66d'); } },
  { id: 'cat', n: 'Weather cat', cost: 50, paint: p => { p.rect(15, 16, 2, 14, '#c9d2e6').rect(4, 20, 24, 2, '#c9d2e6').poly([[28, 17], [32, 21], [28, 25]], '#c9d2e6'); p.ball(17, 12, 7, 4.5, '#3a2c50'); p.ball(9, 8, 4, 4, '#3a2c50'); p.poly([[5, 7], [6, 1], [9, 5]], '#3a2c50').poly([[9, 5], [12, 1], [13, 7]], '#3a2c50'); for (let i = 0; i < 6; i++) p.ball(24 + i * .5, 11 - i * 1.6, 1.4, 1.4, '#3a2c50'); p.dot(7, 8, '#ffe66d').dot(10, 8, '#ffe66d'); } },
  { id: 'moon', n: 'Moon balloon', cost: 80, paint: p => { p.rect(15, 20, 1, 10, '#fff'); p.ball(16, 11, 10, 10, '#ffe28a', .5); p.rect(12, 9, 2, 3, '#5a4030').rect(18, 9, 2, 3, '#5a4030').rect(13, 14, 6, 1, '#5a4030').rect(12, 13, 1, 1, '#5a4030').rect(19, 13, 1, 1, '#5a4030'); p.flat(10, 13, 1.6, 1, '#ff9fb0').flat(22, 13, 1.6, 1, '#ff9fb0'); } },
  { id: 'disco', n: 'Disco ball', cost: 100, paint: p => { p.rect(15, 24, 3, 6, '#8a7ab8'); p.ball(16, 14, 11, 11, '#a8c0f0', .2); p.atop(() => { for (let y = 3; y < 26; y += 4) p.rect(4, y, 24, 1, '#5a68a0'); for (let x = 6; x < 28; x += 5) p.rect(x, 2, 1, 24, '#5a68a0'); p.rect(10, 8, 4, 3, '#fff').rect(20, 16, 4, 3, '#ff9fe0').rect(12, 20, 3, 3, '#fff0a0'); }); } },
];
const HELPERS = [
  { id: 'cat', n: 'Cat bellhop', look: { animal: 'cat', fur: 'orange', pattern: 'tabby' } }, { id: 'bunny', n: 'Bunny bellhop', cost: 60, look: { animal: 'bunny', fur: 'white' } },
  { id: 'fox', n: 'Fox bellhop', cost: 60, look: { animal: 'fox', fur: 'orange' } }, { id: 'bear', n: 'Bear bellhop', cost: 80, look: { animal: 'bear', fur: 'brown' } },
  { id: 'wolf', n: 'Wolf bellhop', cost: 80, look: { animal: 'wolf', fur: 'silver' } },
];
const find = (list, id) => list.find(o => o.id === id) || list[0];
const roofArt = id => art('roof' + id, 34, 32, p => find(ROOFS, id).paint(p), true);
// The bellhop wears a red jacket with gold buttons and a little round cap
function helperArt(id, mood = '') {
  const src = drawChar({ ...find(HELPERS, id).look, apron: '#c8405c' }, 'front', 0, mood);
  return art('helper' + id + mood, 56, 68, p => { p.g.drawImage(src, 0, 0); p.rect(21, 18, 14, 7, '#c8405c').rect(21, 18, 14, 2, '#e8607a').rect(20, 24, 16, 2, '#ffcf5e').rect(27, 16, 2, 2, '#ffcf5e'); });
}
