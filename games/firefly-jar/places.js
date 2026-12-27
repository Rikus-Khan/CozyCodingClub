'use strict';
/* Firefly Jar: the five places you can visit. Each one paints its own background and foreground. */
const groundY = () => H - (tall() ? 120 : 74);          // where the sky meets the water or the grass
const fill = (p, y, color) => p.rect(0, y, W, H - y, color);
// A row of soft hills
function hills(p, y, size, color, seed) { const q = ramp(color); for (let x = 0; x < W; x++) { const h = (Math.sin(x / 47 + seed) + Math.sin(x / 23 + seed * 2.3) * .45 + 1.5) * size; p.rect(x, y - h, 1, h + 4, q[2]).rect(x, y - h, 1, 1, q[3]); } }
function sunflower(p, x, y, h, s) { p.rect(x, y - h, Math.max(1, s * .5), h, '#3f7a48'); p.flat(x - s, y - h * .4, s, s * .5, '#4f9458'); p.flat(x + s + 1, y - h * .55, s, s * .5, '#3f7f4c'); petals(p, x, y - h, 9, s * 1.25, s * .6, '#ffc83f', '#7a4a34'); p.flat(x, y - h, s * .8, s * .8, '#6b3f30'); p.dot(x - 1, y - h - 1, '#a06a48'); }
function crystal(p, x, y, h, w, color, lean = 0) { const q = ramp(color), t = h > 0 ? 1 : -1; p.poly([[x - w, y], [x - w * .8 + lean, y - h * .7], [x + lean, y - h], [x, y]], q[3]); p.poly([[x, y], [x + lean, y - h], [x + w * .8 + lean, y - h * .7], [x + w, y]], q[1]); p.poly([[x - w * .5, y], [x - w * .4 + lean, y - h * .7], [x + lean, y - h], [x, y]], q[2]); p.rect(x - w * .6 + lean * .5, y - h * .55 - (t > 0 ? 0 : 4), 1, 5, '#ffffff'); }
// One long tapering blade of grass, with an optional tip
function reedRow(p, r, n, cols, tip) { for (let i = 0; i < W / n; i++) { const x = r() * W, h = 14 + r() * 26, side = Math.abs(x / W - .5) * 2; if (r() > side + .35) continue; const top = h * (.5 + side * .6); for (let k = 0; k < top; k++) p.rect(x + Math.sin(k / 14 + i) * 3, 60 - k, 2, 1, cols[i % 3 ? 0 : 1]); if (i % 9 === 0 && tip) tip(x + Math.sin(top / 14 + i) * 3, 60 - top, i); } }

const PLACES = [
  { id: 'pond', n: 'Moonlit Pond', need: 0, d: 'Where it all began.',
    song: null,
    back(p, r, g) {
      sky(p, ['#0a1030', '#152458', '#2f4a86', '#5a7aa8'], 0, g); stars(p, r, 120, g * .8); bigMoon(p, W * .22, 46, 20); for (let i = 0; i < 16; i++) pine(p, i * W / 14 + r() * 16 - 10, g + 4, 50 + r() * 50, '#1f3f5c');
      sky(p, ['#24508a', '#16305e', '#0f2148'], g, H - g); p.rect(0, g, W, 2, '#5f8ab8'); for (let i = 0; i < 9; i++) p.rect(W * .22 - 16 + r() * 14, g + 6 + i * 6, 12 + r() * 16, 2, '#ffedb888');
      for (let i = 0; i < 5; i++) { const x = r() * W, y = g + 18 + r() * (H - g - 50); p.flat(x, y, 12, 4, '#3f8a5c'); p.flat(x - 1, y - 1, 10, 3, '#5fb070'); if (i % 2) petals(p, x + 2, y - 4, 6, 3, 2, '#ffb0d0', '#ffe07a'); }
    },
    front(p, r) { reedRow(p, r, 5, ['#14303a', '#1d4444'], (x, y) => p.ball(x + 2, y, 2, 5, '#5a3a3c')); },
    move(g) { ripples(g + 10, H - g - 20); }, mirror: true },

  { id: 'meadow', n: 'Sunflower Meadow', need: 60, d: 'A windmill turns in the warm wind.',
    song: { step: .33, busy: .42, chords: [[53, 57, 60, 65], [50, 57, 62, 65], [46, 58, 62, 65], [48, 55, 60, 64]], scale: [65, 67, 69, 72, 74, 77, 79, 81] },
    back(p, r, g) {
      sky(p, ['#1a1444', '#3a2a6e', '#7a4a8a', '#d08a86'], 0, g); stars(p, r, 90, g * .6); bigMoon(p, W * .8, 42, 16);
      hills(p, g - 8, 17, '#544a80', 1); hills(p, g + 2, 11, '#3f4a70', 4);
      const x = W * .3, y = g - 16; p.poly([[x - 9, y + 8], [x - 6, y - 32], [x + 6, y - 32], [x + 9, y + 8]], '#c9a8a0'); p.poly([[x + 1, y + 8], [x + 1, y - 32], [x + 6, y - 32], [x + 9, y + 8]], '#97748a'); p.poly([[x - 9, y - 31], [x, y - 42], [x + 9, y - 31]], '#a04a60'); p.rect(x - 2, y - 2, 5, 10, '#5a3a4c').rect(x - 2, y - 19, 4, 5, '#ffe08a');
      sky(p, ['#4a7a58', '#335c4a', '#1f3f3c'], g, H - g); grass(p, r, g + 1, W, W / 2, '#4a7a58');
      for (let i = 0; i < W / 26; i++) { const X = i * 26; p.rect(X, g - 5, 3, 14, '#9a7a78').rect(X, g - 5, 1, 14, '#c9a89a').rect(X, g - 1, 26, 2, '#8a6a70').rect(X, g + 4, 26, 2, '#7a5c66'); }
      for (let row = 0; row < 3; row++) for (let i = 0; i < W / (24 + row * 9); i++) sunflower(p, i * (24 + row * 9) + r() * 12, g + 24 + row * (H - g) * .27 + r() * 4, 12 + row * 4, 3 + row * 1.1);
    },
    front(p, r) { reedRow(p, r, 4, ['#1c3f38', '#2a5644'], (x, y) => petals(p, x, y, 5, 2.4, 1.6, '#c79bff', '#ffe07a')); },
    move(g) { const x = Math.round(W * .3), y = g - 46; for (let i = 0; i < 4; i++) { const a = T * (CALM ? .1 : .5) + i * TAU / 4; for (let k = 3; k < 23; k++) { const X = x + Math.cos(a) * k, Y = y + Math.sin(a) * k; box(X, Y, 1, 1, '#f0dcd0'); if (k > 6) for (let j = 1; j < 5; j++) if (k % 4 === 0 || j === 4) box(X - Math.sin(a) * j, Y + Math.cos(a) * j, 1, 1, '#d8b4b4'); } } box(x - 2, y - 2, 4, 4, '#6b4458'); } },

  { id: 'woods', n: 'Mushroom Woods', need: 150, d: 'Somebody small lives in that mushroom.',
    song: { step: .38, busy: .34, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 55, 59, 64]], scale: [64, 67, 69, 71, 72, 76, 79, 81] },
    back(p, r, g) {
      sky(p, ['#071a28', '#0f3440', '#1f5a5c', '#4a8a78'], 0, g); stars(p, r, 40, g * .4);
      for (let i = 0; i < 12; i++) { const x = i * W / 11 + r() * 14, w = 5 + r() * 5; p.rect(x, 0, w, g, '#1b4a50').rect(x, 0, 2, g, '#26605f'); }
      for (let i = 0; i < 6; i++) { const x = i * W / 5 + r() * 24 - 12, w = 13 + r() * 8; p.rect(x, 0, w, g + 5, '#123038').rect(x, 0, 3, g + 5, '#1d4648'); p.poly([[x - 7, g + 6], [x, g - 12], [x + w, g - 12], [x + w + 7, g + 6]], '#123038'); for (let k = 0; k < 7; k++) p.rect(x + 3 + r() * (w - 6), r() * g, 2, 6, '#0c242c'); }
      for (let i = 0; i < 40; i++) p.ball(r() * W, r() * 16 - 3, 15, 10, i % 2 ? '#123c40' : '#18504c');
      sky(p, ['#2c6a55', '#1b4a44', '#0f2f34'], g, H - g); grass(p, r, g + 1, W, W / 2, '#2f7058');
      shroom(p, W * .16, g + 14, 34, '#d85a72'); shroom(p, W * .3, g + 20, 17, '#4fb8b0'); shroom(p, W * .91, g + 16, 24, '#8a6ad0'); shroom(p, W * .8, g + 24, 12, '#e8a04f');
      const x = W * .16, y = g + 14; p.rect(x - 4, y - 11, 8, 11, '#6b4438').rect(x - 3, y - 10, 6, 10, '#8a5a48').dot(x + 1, y - 5, '#ffe08a'); p.flat(x - 10, y - 24, 3, 3, '#ffe08a'); p.flat(x + 11, y - 24, 3, 3, '#ffe08a');
      for (let i = 0; i < 7; i++) p.flat(x + 3 + i * 7, y + 3 + i * 5, 5, 2, '#7a9a8a');
      for (let i = 0; i < 9; i++) shroom(p, r() * W, g + 30 + r() * (H - g - 34), 5 + r() * 3, ['#e8806a', '#58c8b8', '#c9a0ff'][i % 3]);
    },
    front(p, r) { for (let i = 0; i < W / 24; i++) { const x = r() * W, side = Math.abs(x / W - .5) * 2, h = 12 + side * 26; if (r() > side + .3) continue; for (const s of [-1, 1]) for (let k = 0; k < h; k++) { const X = x + s * k * .55, Y = 60 - h * Math.sin(k / h * 2.1); p.rect(X, Y, 2, 1, '#123838'); if (k % 3 === 0) p.rect(X - 3, Y + 1, 7, 1, i % 2 ? '#1a4a44' : '#143c3a'); } } },
    move(g) { [[.16, 14, 30, '#ff8fa8'], [.3, 10, 22, '#6ff0e0'], [.91, 4, 28, '#b08aff']].forEach(([x, y, R, c], i) => glow(W * x, g + y - 26 + i * 4, R, c, .28 + Math.sin(T * .8 + i * 2) * .08)); } },

  { id: 'cove', cut: 1, n: 'Seashell Cove', need: 280, d: 'The lighthouse keeps everyone company.',
    song: { step: .4, busy: .36, chords: [[50, 57, 62, 66], [47, 54, 59, 62], [43, 55, 59, 62], [45, 57, 61, 64]], scale: [66, 69, 71, 74, 76, 78, 81, 83] },
    back(p, r, g) {
      sky(p, ['#0a1a40', '#1c3c70', '#4274a0', '#9ac0b8'], 0, g - 22); stars(p, r, 110, g * .6); bigMoon(p, W * .3, 44, 18);
      sky(p, ['#4a90b0', '#2c6a98', '#1f4f80'], g - 22, 40); p.rect(0, g - 22, W, 1, '#b8e0d8'); for (let i = 0; i < 6; i++) p.rect(W * .3 - 14 + r() * 12, g - 19 + i * 5, 10 + r() * 14, 1, '#ffedb8');
      const x = W * .82, y = g - 14; p.poly([[x - 40, g + 6], [x - 26, y - 6], [x - 8, y - 12], [x + 14, y - 12], [x + 34, y - 4], [W, y], [W, g + 6]], '#3a4a68'); p.poly([[x - 26, y - 6], [x - 8, y - 12], [x + 14, y - 12], [x + 20, y - 8], [x - 10, y - 5]], '#5a7a78');
      for (let k = 0; k < 6; k++) p.poly([[x - 8 + k * .6, y - 12 - k * 8], [x - 7.4 + k * .6, y - 20 - k * 8], [x + 7.4 - k * .6, y - 20 - k * 8], [x + 8 - k * .6, y - 12 - k * 8]], k % 2 ? '#d85a62' : '#f4ece0'); p.rect(x + 2, y - 60, 3, 48, '#1a204030').rect(x - 7, y - 61, 14, 2, '#3a3454').rect(x - 4, y - 70, 8, 9, '#ffe9a0').rect(x - 1, y - 70, 1, 9, '#8a7a68'); p.poly([[x - 7, y - 69], [x, y - 77], [x + 7, y - 69]], '#a03f50'); p.rect(x - 2, y - 19, 4, 7, '#6b4458');
      for (let X = 0; X < W; X++) { const y0 = g + 12 + Math.sin(X / 38) * 5; p.rect(X, y0 - 3, 1, 3, '#d8f0ec').rect(X, y0, 1, H - y0, '#a89080').rect(X, y0, 1, 5, '#8a7a7c'); } p.atop(() => { for (let i = 0; i < W * 1.4; i++) p.rect(r() * W, g + 26 + r() * (H - g), 2, 1, i % 2 ? '#b8a08a' : '#98807a'); });
      for (let i = 0; i < 8; i++) { const X = r() * W, Y = g + 34 + r() * (H - g - 40); if (i % 3 === 0) { petals(p, X, Y, 5, 3, 2, '#ff9a7a', '#ffb89a'); } else if (i % 3 === 1) { p.poly([[X, Y + 4], [X - 6, Y - 2], [X - 3, Y - 5], [X + 3, Y - 5], [X + 6, Y - 2]], '#ffd0d8'); for (let k = -1; k < 2; k++) p.rect(X + k * 3, Y - 4, 1, 6, '#e8a0b0'); } else { p.ball(X, Y, 5, 3, '#7a7890'); } }
    },
    front(p, r) { reedRow(p, r, 6, ['#3a4a50', '#54685c'], null); for (let i = 0; i < 6; i++) { const s = i < 3 ? 0 : 1; p.ball(s ? W - r() * 60 : r() * 60, 58, 10 + r() * 8, 6 + r() * 7, '#3f4460'); } },
    move(g) {
      const x = W * .82, y = g - 79, a = Math.sin(T * .35) * .5; G.save(); G.globalAlpha = .1; G.fillStyle = '#fff0b0'; G.beginPath(); G.moveTo(x, y); G.lineTo(x - 420, y - 26 + a * 90); G.lineTo(x - 420, y + 34 + a * 90); G.fill(); G.restore(); glow(x, y, 26, '#ffe9a0', .6);
      ripples(g - 16, 22);
    } },

  { id: 'cave', cut: 0, n: 'Crystal Cave', need: 450, d: 'Shh. The crystals hum if you listen.',
    song: { step: .42, busy: .32, chords: [[48, 55, 63, 67], [44, 56, 60, 63], [51, 58, 63, 67], [46, 58, 62, 65]], scale: [67, 70, 72, 75, 77, 79, 82, 84] }, air: 'cave',
    back(p, r, g) {
      sky(p, ['#150f34', '#2a1f5a', '#46388a', '#5a5aa8'], 0, g);
      for (let i = 0; i < 12; i++) crystal(p, r() * W, g + 2, 18 + r() * 34, 4 + r() * 4, '#5a58a8', r() * 12 - 6);
      for (let i = 0; i < W / 16; i++) { const x = i * 16 + r() * 8, h = 8 + r() * (Math.abs(x / W - .5) > .3 ? 56 : 24); p.poly([[x - 11, -1], [x + 11, -1], [x + r() * 4 - 2, h]], i % 2 ? '#1f1744' : '#2a2056'); p.rect(x - 4, 0, 1, h * .4, '#3f3478'); } p.rect(0, 0, W, 5, '#1f1744');
      for (const [x, h, c] of [[.12, 34, '#7af0e8'], [.7, 28, '#ff9ad8'], [.92, 38, '#b09aff']]) { crystal(p, W * x, 2, -h, 6, c, 0); crystal(p, W * x + 9, 2, -h * .6, 4, c, 2); }
      sky(p, ['#3a5aa0', '#2a3f80', '#1a2458'], g, H - g); p.rect(0, g, W, 2, '#7ab0d8');
      for (const [x, y, h, c] of [[.07, 24, 54, '#6fe0e8'], [.16, 32, 34, '#8af0c8'], [.83, 26, 42, '#ff9ad8'], [.94, 32, 62, '#a88aff']]) { const X = W * x; p.ball(X, g + y + 1, 20, 6, '#2a2056'); crystal(p, X - 8, g + y, h * .55, 5, c, -6); crystal(p, X + 8, g + y, h * .6, 5, c, 6); crystal(p, X, g + y, h, 7, c, 0); }
      for (let i = 0; i < 6; i++) p.ball(W * .28 + r() * W * .5, g + 18 + r() * (H - g - 40), 6 + r() * 6, 3, '#3a3070');
    },
    front(p, r) { for (let i = 0; i < 22; i++) { const x = r() * W, side = Math.abs(x / W - .5) * 2; if (side < .4) continue; p.ball(x, 60, 12, 5 + side * 12 * r(), '#251c4c'); if (i % 3 === 0) crystal(p, x, 56, 10 + side * 14, 3, ['#4a8aa0', '#8a5a98', '#5f58a8'][i % 9 / 3 | 0], r() * 6 - 3); } },
    move(g) { [[.07, '#6fe0e8'], [.94, '#a88aff'], [.83, '#ff9ad8'], [.16, '#8af0c8']].forEach(([x, c], i) => glow(W * x, g + 2, 40, c, .22 + Math.sin(T * .7 + i * 1.7) * .08)); ripples(g + 10, H - g - 20); }, mirror: true },
];
const ripples = (y, h) => { for (let i = 0; i < 10; i++) { const x = (i * 61 + Math.sin(T * .6 + i) * 9) % W; G.globalAlpha = .3; box(x, y + (i * 23) % h, 14 + Math.sin(T + i) * 6, 1, '#a8d0f0'); G.globalAlpha = 1; } };
const backArt = q => art('bg' + q.id, W, H, (p, r) => q.back(p, r, groundY()));
const frontArt = q => art('front' + q.id, W, 60, (p, r) => q.front(p, r));
const postcard = q => art('card' + q.id, 160, 84, p => p.g.drawImage(backArt(q), -Math.round((W - 160) * (q.cut ?? .15)), -(groundY() - 62)));
