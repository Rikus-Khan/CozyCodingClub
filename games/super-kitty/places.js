'use strict';
/* Super Kitty, part 2: the six neighborhoods.
   Each one has a sky, a far layer, a near layer and a street. They slide at different speeds, which makes the city feel deep. */
const GH = 40;                                   // how tall the street at the bottom is
const PLACES = [
  { name: 'Sleepy Rooftops', about: 'Warm windows and quiet chimneys.', sky: ['#17143e', '#33256a', '#6f3f86', '#d0708c'], music: { step: .2, busy: .5, drum: true, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81] } },
  { name: 'Fishbone Harbor', about: 'Watch out for jumping fish!', sky: ['#0c1a40', '#17406e', '#2c7890', '#86cdb6'], music: { step: .22, busy: .45, chords: [[50, 57, 62, 65], [43, 55, 59, 62], [48, 55, 60, 64], [45, 57, 60, 64]], scale: [74, 76, 77, 81, 84, 86] } },
  { name: 'Carnival Corner', about: 'Fireworks, tents and a giant wheel.', sky: ['#28103e', '#5a1f68', '#a83a78', '#f08a70'], music: { step: .19, per: 6, busy: .55, lead: 'square', drum: true, chords: [[43, 59, 62, 67], [48, 60, 64, 67], [50, 57, 62, 66], [43, 59, 62, 67]], scale: [67, 71, 74, 76, 79, 83] } },
  { name: 'Snowy Hill', about: 'Windy skies over sleepy cabins.', sky: ['#0e1c44', '#1f3f7c', '#4a82b8', '#c4e4f4'], music: { step: .27, busy: .5, chords: [[41, 57, 60, 64], [48, 60, 64, 67], [45, 57, 60, 64], [43, 55, 59, 62]], scale: [77, 79, 81, 84, 88, 89] } },
  { name: 'Neon Downtown', about: 'Bright signs and sneaky spotlights.', sky: ['#0a0822', '#1c1048', '#3e1b70', '#80308c'], music: { step: .16, busy: .45, drum: true, lead: 'square', chords: [[40, 55, 59, 64], [48, 55, 60, 64], [43, 55, 59, 62], [38, 54, 57, 62]], scale: [64, 67, 69, 71, 74, 76] } },
  { name: 'Cloud Castle', about: 'Somebody has stolen the moon!', sky: ['#1a1652', '#40409a', '#8f7cd2', '#ffc4de'], music: { step: .18, busy: .55, drum: true, chords: [[46, 58, 62, 65], [53, 57, 60, 65], [43, 58, 62, 67], [48, 58, 60, 64]], scale: [70, 72, 74, 77, 79, 82] } },
];
const BOSS_SONG = lv => { const k = [0, 2, 3, 5, -1, 1][lv]; return { step: .145, busy: .5, drum: true, lead: 'square', chords: [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 56, 59, 64]].map(c => c.map(n => n + k)), scale: [69, 71, 72, 74, 76, 80].map(n => n + k) }; };

// A house or tower with lit windows
function tower(p, r, x, y, w, h, c, o = {}) {
  const q = ramp(c); p.rect(x, y - h, w, h, q[2]).rect(x, y - h, 2, h, q[3]).rect(x + w - 4, y - h, 4, h, q[1]);
  const lit = o.lit || ['#ffd88a', '#ffb870'], gx = o.gx || 9, gy = o.gy || 12, ww = o.ww || 4, wh = o.wh || 5, n = Math.floor((w - 6) / gx), pad = Math.floor((w - n * gx + gx - ww) / 2);
  for (let j = 0; j < Math.floor((h - 10) / gy); j++) for (let i = 0; i < n; i++) { const on = r() < (o.on ?? .4), k = r(); p.rect(x + pad + i * gx, y - h + 8 + j * gy, ww, wh, on ? lit[k < .7 ? 0 : 1] : q[0]); }
}
const signs = [(p, x, y, c) => stamp(p, 'fish', x + 1, y + 3, c, 2), (p, x, y, c) => stamp(p, 'paw', x + 4, y + 4, c, 2), (p, x, y, c) => stamp(p, 'heart', x + 4, y + 4, c, 2), (p, x, y, c) => stamp(p, 'star', x + 4, y + 4, c, 2)];
const puffs = (p, list, c, top) => { for (const [x, y, q] of list) p.flat(x, y, q, q * .7, c); for (const [x, y, q] of list) p.flat(x - q * .08, y - 2, q * .9, q * .6, top); };

const FAR = [
  (p, r, w, h) => { for (let x = 0; x < w; x += 38) { const b = 26 + r() * 30, t = h * (.35 + r() * .5); tower(p, r, x, h, b, t, '#4c3a7e', { on: .25, lit: ['#d89a80', '#b07a88'], ww: 3, wh: 4 }); if (r() < .5) p.poly([[x - 3, h - t], [x + b / 2, h - t - 14], [x + b + 3, h - t]], '#3f2f6c'); } },
  (p, r, w, h) => {
    for (let i = 0; i < 5; i++) p.flat(i * w / 5 + 40, h + 6, 80, h * (.3 + r() * .18), i % 2 ? '#28617f' : '#235674');
    const x = w * .3, y = h * .8; p.poly([[x - 11, y], [x - 7, h * .2], [x + 7, h * .2], [x + 11, y]], '#b8d4d0'); for (let i = 0; i < 3; i++) p.rect(x - 10 + (3 - i) * .8, h * .3 + i * h * .16, 20 - (3 - i) * 1.6, h * .07, '#c8607a'); p.rect(x - 10, h * .2 - 3, 20, 3, '#1f3d60').rect(x - 6, h * .2 - 13, 12, 10, '#ffe9a8').poly([[x - 9, h * .2 - 13], [x, h * .2 - 22], [x + 9, h * .2 - 13]], '#1f3d60');
    for (let i = 0; i < 3; i++) { const X = w * (.55 + i * .16), k = 26 + r() * 14; p.poly([[X, h - 20 - k], [X + k * .6, h - 24], [X, h - 24]], '#8fc0c4').poly([[X - 2, h - 16 - k], [X - k * .4, h - 24], [X - 2, h - 24]], '#79aeb8').poly([[X - k * .6, h - 22], [X + k * .7, h - 22], [X + k * .5, h - 14], [X - k * .4, h - 14]], '#1f4664'); }
  },
  (p, r, w, h) => {
    const x = w * .35, R = Math.min(h * .4, 92), y = h - R - 26, c = '#7f3a86'; line(p, x, y, x - R * .6, h, c, 3); line(p, x, y, x + R * .6, h, c, 3);
    for (let i = 0; i < 90; i++) { const a = i / 90 * TAU; p.rect(x + Math.cos(a) * R, y + Math.sin(a) * R, 3, 3, c).rect(x + Math.cos(a) * R * .72, y + Math.sin(a) * R * .72, 2, 2, c); if (i % 9 === 0) { line(p, x, y, x + Math.cos(a) * R, y + Math.sin(a) * R, c, 1); p.ball(x + Math.cos(a) * R, y + Math.sin(a) * R + 5, 6, 5, ['#d0607a', '#d89a5a', '#5a9ac0'][i / 9 % 3 | 0]); } if (i % 5 === 0) p.rect(x + Math.cos(a) * R * .88, y + Math.sin(a) * R * .88, 2, 2, '#ffd890'); } p.ball(x, y, 6, 6, '#d89a5a');
    for (let X = w * .62; X < w * .98; X += 3) { const Y = h * .6 + Math.sin(X * .045) * h * .2; p.rect(X, Y, 4, 3, '#93458c'); if (X % 4 < 2) p.rect(X, Y + 3, 1, h - Y, '#7f3a86'); }
    for (let i = 0; i < 5; i++) tower(p, r, i * w / 5, h, 34, h * (.12 + r() * .14), '#6a2f7c', { on: .3, lit: ['#f0a878', '#e08088'] });
  },
  (p, r, w, h) => { for (let i = 0; i < 5; i++) { const x = i * w / 5 + 50, t = h * (.5 + r() * .4), b = 90; p.poly([[x, h - t], [x + b, h], [x - b, h]], '#3f6da4'); p.poly([[x, h - t], [x + b * .1, h], [x - b, h]], '#4d7db4'); p.poly([[x, h - t], [x + b * .28, h - t * .7], [x + 8, h - t * .74], [x - 2, h - t * .64], [x - 12, h - t * .75], [x - b * .28, h - t * .7]], '#e0effa'); } },
  (p, r, w, h) => { for (let x = 0; x < w; x += 30) { const b = 22 + r() * 22, t = h * (.4 + r() * .55); tower(p, r, x, h, b, t, '#33205e', { on: .45, lit: ['#a860c0', '#5f7fd0'], ww: 2, wh: 3, gx: 6, gy: 8 }); if (r() < .5) { p.rect(x + b / 2, h - t - 14, 1, 14, '#33205e').rect(x + b / 2 - 1, h - t - 15, 3, 3, '#ff6f9f'); } } },
  (p, r, w, h) => { for (let k = 0; k < 2; k++) { const l = []; for (let i = 0; i < 13; i++) l.push([i * w / 13 + r() * 20, h - 14 - r() * h * .24 + k * 26, 26 + r() * 18]); puffs(p, l, ['#8f84d4', '#a996dc'][k], ['#a294e0', '#c0aae8'][k]); p.rect(0, h - 14 + k * 8, w, 30, ['#a294e0', '#c0aae8'][k]); } },
];
const NEAR = [
  (p, r, w, h) => {
    for (let i = 0; i < 9; i++) {
      const x = i * w / 9 + r() * 8, b = 50 + r() * 18, t = h * (.28 + r() * .42), c = ['#6a3f6e', '#4f3a78', '#7a4664'][i % 3], y = h - t; tower(p, r, x, h, b, t, c, { on: .5, gx: 13, gy: 16, ww: 6, wh: 8 });
      if (i % 3 === 0) { p.poly([[x - 5, y], [x + b / 2, y - 24], [x + b + 5, y]], '#3a2a5c'); p.poly([[x - 5, y], [x + b / 2, y - 24], [x + b / 2, y - 20], [x + 2, y]], '#57427e'); p.rect(x + b * .7, y - 24, 9, 18, '#5c3a64').rect(x + b * .7 - 1, y - 26, 11, 3, '#8a5a78'); }
      else if (i % 3 === 1) { p.rect(x - 2, y - 4, b + 4, 5, '#3a2a5c'); for (const q of [0, 10, 20]) p.rect(x + 14 + q, y - 16, 2, 13, '#2f2350'); p.rect(x + 11, y - 34, 28, 19, '#8a5a5c').rect(x + 11, y - 34, 6, 19, '#a87068'); p.poly([[x + 9, y - 34], [x + 25, y - 44], [x + 41, y - 34]], '#5c3a50'); }
      else { p.rect(x - 2, y - 4, b + 4, 5, '#3a2a5c').rect(x + 10, y - 20, 1, 17, '#2f2350').rect(x + 5, y - 19, 11, 1, '#2f2350').rect(x + 7, y - 15, 7, 1, '#2f2350'); p.ball(x + b - 16, y - 8, 5, 4, '#241c44').ball(x + b - 11, y - 12, 3.4, 3.2, '#241c44'); p.rect(x + b - 14, y - 17, 2, 4, '#241c44').rect(x + b - 9, y - 17, 2, 4, '#241c44').rect(x + b - 10, y - 13, 1, 1, '#ffe66d'); }
    }
  },
  (p, r, w, h) => {
    for (let i = 0; i < 6; i++) { const x = i * w / 6 + r() * 12, b = 64, t = h * (.17 + r() * .16), c = ['#8a4a58', '#2f5f7a', '#a8704a'][i % 3], y = h - t; if (i % 2) { line(p, x + 30, h, x + 30, h * .35, '#4a3448', 3); p.poly([[x + 34, h * .37], [x + 66, h - 16], [x + 34, h - 16]], '#e4ddc8').poly([[x + 28, h * .42], [x + 6, h - 16], [x + 28, h - 16]], '#cbd4cc'); p.rect(x + 30, h * .35, 14, 7, '#e8607a'); p.poly([[x - 4, h - 14], [x + 74, h - 14], [x + 64, h], [x + 6, h]], '#a8505a').rect(x - 4, h - 14, 78, 3, '#f0d8a8'); continue; } tower(p, r, x, h, b, t, c, { on: .6, gx: 17, gy: 18, ww: 8, wh: 8 }); p.poly([[x - 5, y], [x + b / 2, y - 20], [x + b + 5, y]], ramp(c)[1]); p.rect(x + b / 2 - 11, y - 11, 22, 14, '#fff3d8'); stamp(p, 'fish', x + b / 2 - 7, y - 9, '#2f5f7a', 2); }
  },
  (p, r, w, h) => {
    for (let i = 0; i < 6; i++) { const x = i * w / 6 + 6, b = 72 + r() * 14, t = h * (.13 + r() * .07), c = ['#d8485a', '#3f90c0', '#e08a40'][i % 3], y = h - t, k = 30 + r() * 12; for (let s = 0; s < 6; s++) { const A = s / 6, B = (s + 1) / 6, col = s % 2 ? '#f0dcc8' : c; p.poly([[x + b / 2, y - k], [x + b * B, y], [x + b * A, y]], col); p.rect(x + b * A + 1, y, b / 6, t, s % 2 ? '#d0b4b4' : ramp(c)[1]); p.flat(x + b * (A + B) / 2, y + 1, b / 12, 5, col); } p.poly([[x + b / 2 - 7, h], [x + b / 2, y + 6], [x + b / 2 + 7, h]], '#3a1a44'); p.rect(x + b / 2, y - k - 12, 1, 13, '#f0dcc8').poly([[x + b / 2, y - k - 12], [x + b / 2 + 11, y - k - 8], [x + b / 2, y - k - 4]], '#ffd24a'); }
    for (let i = 0; i < 80; i++) { const x = i * w / 80, y = h * .52 + Math.abs(Math.sin(i / 80 * Math.PI * 6)) * 18; p.rect(x, y, 3, 1, '#4a1c54'); if (i % 3 === 0) p.rect(x, y + 1, 3, 4, ['#ffe08a', '#ff9ab8', '#9fe0ff'][i / 3 % 3 | 0]); } for (let i = 0; i < 6; i++) p.rect(i * w / 6, h * .52 - 2, 2, h * .48, '#4a1c54');
  },
  (p, r, w, h) => {
    for (let i = 0; i < 4; i++) p.flat(i * w / 4 + 60, h + 14, 110, 30 + r() * 14, '#a8c8e4'); for (let i = 0; i < 16; i++) pine(p, i * w / 16 + r() * 16, h - r() * 8, h * (.16 + r() * .26), ['#2f5f74', '#3a7080', '#285468'][i % 3], true);
    for (let i = 0; i < 3; i++) { const x = i * w / 3 + 50 + r() * 30; p.rect(x, h - 34, 54, 34, '#8a5a4a'); for (let k = 0; k < 6; k++) p.rect(x, h - 34 + k * 6, 54, 1, '#6a4440'); p.rect(x + 8, h - 25, 12, 11, '#ffd88a').rect(x + 13, h - 25, 2, 11, '#6a4440').rect(x + 33, h - 24, 12, 24, '#5c3a44').rect(x + 40, h - 60, 8, 22, '#7a5a60'); p.poly([[x - 8, h - 33], [x + 27, h - 58], [x + 62, h - 33]], '#d4e6f6').poly([[x - 8, h - 33], [x + 27, h - 58], [x + 27, h - 53], [x + 2, h - 33]], '#ffffff'); p.rect(x + 38, h - 62, 12, 4, '#fff'); }
  },
  (p, r, w, h) => {
    for (let i = 0; i < 9; i++) {
      const x = i * w / 9 + r() * 6, b = 48 + r() * 16, t = h * (.32 + r() * .5), c = ['#3a2a78', '#2c3478', '#4a2468'][i % 3], y = h - t, neon = ['#ff5fc8', '#5ff0ff', '#ffe66d', '#8fff9a'][i % 4]; tower(p, r, x, h, b, t, c, { on: .42, lit: ['#ffe0a0', '#8fe0ff'], gx: 9, gy: 13, ww: 5, wh: 5 }); p.rect(x, y, b, 2, neon); if (i % 3 === 0) p.rect(x + 1, y, 1, t, neon);
      const s = 18, sx = x + b / 2 - 9, sy = y + 16; p.rect(sx - 2, sy - 2, s + 4, s + 3, '#140e30').rect(sx - 2, sy - 2, s + 4, 1, neon).rect(sx - 2, sy + s, s + 4, 1, neon).rect(sx - 2, sy - 2, 1, s + 3, neon).rect(sx + s + 1, sy - 2, 1, s + 3, neon); signs[i % 4](p, sx + (i % 4 ? 0 : 1), sy, neon);
      if (i % 3 === 2) p.rect(x + b / 2 - 1, y - 20, 2, 20, '#6a5aa8').rect(x + b / 2 - 2, y - 22, 4, 4, '#ff5f7f');
    }
  },
  (p, r, w, h) => {
    for (let i = 0; i < 3; i++) { const x = i * w / 3 + 40, y = h - 18, t = h * (.3 + r() * .16); for (const [dx, k, b] of [[0, 1, 26], [38, .7, 20], [-28, .62, 18]]) { const c = '#c0a4e4', T2 = t * k; p.rect(x + dx, y - T2, b, T2, c).rect(x + dx, y - T2, 4, T2, '#dcc8f4').rect(x + dx + b - 5, y - T2, 5, T2, '#9c84cc'); p.poly([[x + dx - 4, y - T2], [x + dx + b / 2, y - T2 - b * 1.3], [x + dx + b + 4, y - T2]], '#e87aa8').poly([[x + dx - 4, y - T2], [x + dx + b / 2, y - T2 - b * 1.3], [x + dx + b * .4, y - T2]], '#ffa0c4'); p.rect(x + dx + b / 2 - 3, y - T2 + 10, 6, 9, '#ffe9a8').flat(x + dx + b / 2, y - T2 + 10, 3, 3, '#ffe9a8'); p.rect(x + dx + b / 2, y - T2 - b * 1.3 - 9, 1, 10, '#fff').poly([[x + dx + b / 2 + 1, y - T2 - b * 1.3 - 9], [x + dx + b / 2 + 10, y - T2 - b * 1.3 - 6], [x + dx + b / 2 + 1, y - T2 - b * 1.3 - 3]], '#ffd24a'); } }
    const l = []; for (let i = 0; i < 18; i++) l.push([i * w / 18 + r() * 14, h - 6 - r() * 14, 18 + r() * 14]); puffs(p, l, '#c8b4ec', '#ece0fa'); p.rect(0, h - 10, w, 10, '#ece0fa');
  },
];
const STREET = [
  (p, r, w) => { p.rect(0, 6, w, 34, '#2c2250').rect(0, 6, w, 3, '#6a5490').rect(0, 9, w, 2, '#443470'); for (let y = 0; y < 4; y++) for (let x = 0; x < w / 16; x++) p.rect(x * 16 + (y % 2 ? 8 : 0), 13 + y * 7, 14, 5, r() < .5 ? '#372b60' : '#3e316a'); for (let i = 0; i < 3; i++) { const x = i * w / 3 + 30; p.rect(x, -0, 2, 9, '#1c1538'); } },
  (p, r, w) => { p.rect(0, 0, w, 14, '#2f7f98'); for (let i = 0; i < 40; i++) p.rect(r() * w, r() * 13, 5 + r() * 9, 1, r() < .4 ? '#c8f4e0' : '#5fb0b8'); p.rect(0, 12, w, 28, '#7a5248').rect(0, 12, w, 3, '#b88a68'); for (let x = 0; x < w; x += 22) p.rect(x, 15, 2, 25, '#5a3a40'); for (let i = 0; i < 24; i++) p.rect(r() * w, 18 + r() * 20, 8, 1, '#8f6454'); },
  (p, r, w) => { p.rect(0, 6, w, 34, '#6a2a5c').rect(0, 6, w, 3, '#ffb07a').rect(0, 9, w, 2, '#8f3f70'); for (let x = 0; x < w; x += 20) for (let y = 0; y < 3; y++) if ((x / 20 + y) % 2) p.rect(x, 12 + y * 10, 20, 10, '#7a3468'); for (let i = 0; i < 40; i++) p.rect(r() * w, 12 + r() * 26, 2, 2, pick(['#ffd24a', '#5fb8f5', '#ff8fb8', '#8fdc7a'])); },
  (p, r, w) => { p.rect(0, 9, w, 31, '#d8e8f6'); for (let i = 0; i < 16; i++) p.flat(i * w / 16 + 12, 10, 22, 6 + r() * 4, '#f4faff'); for (let i = 0; i < 40; i++) p.rect(r() * w, 16 + r() * 22, 6 + r() * 8, 1, r() < .5 ? '#b0cbe4' : '#ffffff'); },
  (p, r, w) => { p.rect(0, 6, w, 34, '#181238').rect(0, 6, w, 2, '#5ff0ff').rect(0, 8, w, 2, '#2c2460'); for (let i = 0; i < 36; i++) p.rect(r() * w, 12 + r() * 26, 10 + r() * 22, 1, pick(['#ff5fc850', '#5ff0ff50', '#ffe66d40', '#8f7fff50'])); for (let x = 0; x < w; x += 44) p.rect(x, 25, 22, 2, '#8f84c8'); },
  (p, r, w) => { p.rect(0, 14, w, 26, '#f4ecfc'); const l = []; for (let i = 0; i < 20; i++) l.push([i * w / 20 + 8, 14 + r() * 4, 14 + r() * 7]); puffs(p, l, '#d4c4f0', '#fbf6ff'); for (let i = 0; i < 26; i++) p.rect(r() * w, 24 + r() * 14, 10 + r() * 10, 1, '#d8c8f0'); },
];
const MOON = () => art('bigmoon', 60, 60, p => bigMoon(p, 30, 30, 25));
// Paints a whole neighborhood. "off" is how far we have flown.
function drawPlace(lv, off, moonBack) {
  const base = H - GH, fh = Math.round(Math.min(H * .62, 250)), nh = Math.round(Math.min(H * .5, 200));
  G.drawImage(art('sky' + lv, W, H, (p, r) => { sky(p, PLACES[lv].sky); stars(p, r, lv === 5 ? 120 : 60, H * .5); if (lv === 3) for (let k = 0; k < 3; k++) for (let x = 0; x < W; x++) { const y = H * (.12 + k * .06) + Math.sin(x * .025 + k) * 14; for (let i = 0; i < 26; i++) if ((x + i) % 2) p.dot(x, y + i, ['#5ff0c0', '#8f9fff', '#5fd0f0'][k] + ['30', '28', '20', '14'][i / 7 | 0]); } }), 0, 0);
  if (lv < 5 || moonBack) { const x = W * (.72 - lv * .07), y = tall() ? 92 : 62; glow(x, y, 56, '#ffe9b0', .35); spr(MOON(), x, y); }
  if (lv === 1) { const x = 520 * .3 - (off * .15 % 520), y = base - fh * .8 - 7; for (const X of [x, x + 520]) glow(X, y, 30, '#ffe9a8', .5 + Math.sin(T * 2) * .3); }
  for (let i = 0; i < 4; i++) { const x = ((i * 170 - off * .08) % (W + 160) + W + 160) % (W + 160) - 80; spr(art('wisp' + i % 2 + lv, 90, 24, p => { p.flat(45, 14, 40, 5, '#ffffff18').flat(36 + i * 9, 10, 20, 6, '#ffffff18').flat(58, 9, 14, 4, '#ffffff18'); }), x, 70 + i * 23); }
  scroll(layer('far' + lv, 520, fh, (p, r) => FAR[lv](p, r, 520, fh)), off * .15, base - fh + 6);
  scroll(layer('near' + lv, 640, nh, (p, r) => NEAR[lv](p, r, 640, nh)), off * .42, base - nh + 8);
  box(0, base - 70, W, 78, PLACES[lv].sky[2] + '30');
  scroll(layer('street' + lv, 480, GH, (p, r) => STREET[lv](p, r, 480)), off, base);
  if (lv === 3) for (let i = 0; i < 34; i++) { const x = ((i * 73 - off * .5 - T * (14 + i % 3 * 8)) % W + W) % W, y = (i * 47 + T * (18 + i % 4 * 7)) % base; box(x, y, 1 + i % 2, 1 + i % 2, '#ffffffc0'); }
}
