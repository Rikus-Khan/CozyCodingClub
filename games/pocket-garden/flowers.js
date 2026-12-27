'use strict';
/* Pocket Garden, part 1: flowers, gardens, tools, decorations, visitors and their pictures. */

/* ───────── Flowers ─────────
   n name, cost of a seed, pay when picked, s seconds for each growing step, open = flowers to pick first.
   The first six are the original ones. New ones only go at the END, because saves count flowers by number. */
const SEEDS = [
  { n: 'Daisy', cost: 0, pay: 4, s: 5, open: 0, c: '#ffffff', mid: '#ffd45e', shape: 'daisy' }, { n: 'Tulip', cost: 4, pay: 13, s: 9, open: 4, c: '#ff6f96', shape: 'tulip' }, { n: 'Bluebell', cost: 10, pay: 28, s: 15, open: 12, c: '#7f9bff', shape: 'bell' },
  { n: 'Sunflower', cost: 22, pay: 60, s: 25, open: 24, c: '#ffc93a', mid: '#7a4a30', shape: 'sun' }, { n: 'Rose', cost: 45, pay: 120, s: 40, open: 40, c: '#e8405e', shape: 'rose' }, { n: 'Moonflower', cost: 90, pay: 260, s: 70, open: 60, c: '#d8c8ff', mid: '#fff3a8', shape: 'moon' },
  { n: 'Sand Daisy', cost: 0, pay: 7, s: 6, open: 0, c: '#ffe0a0', mid: '#ff8a5e', shape: 'daisy' }, { n: 'Beach Poppy', cost: 8, pay: 25, s: 11, open: 5, c: '#ff8a3a', mid: '#4a2a40', shape: 'poppy' }, { n: 'Sea Bell', cost: 18, pay: 52, s: 19, open: 14, c: '#3fd0c0', shape: 'bell' },
  { n: 'Hibiscus', cost: 40, pay: 112, s: 32, open: 26, c: '#ff5f9a', mid: '#ffe07a', shape: 'hib' }, { n: 'Coral Bloom', cost: 75, pay: 205, s: 50, open: 42, c: '#ff7a6a', shape: 'coral' }, { n: 'Pineapple', cost: 140, pay: 400, s: 85, open: 62, c: '#ffc23a', shape: 'pine' },
  { n: 'Star Daisy', cost: 0, pay: 10, s: 7, open: 0, c: '#ffe27a', mid: '#ff9ad0', shape: 'star' }, { n: 'Cloud Puff', cost: 14, pay: 50, s: 14, open: 6, c: '#eaf0ff', shape: 'puff' }, { n: 'Lantern Lily', cost: 32, pay: 115, s: 25, open: 16, c: '#ffa03a', shape: 'lantern' },
  { n: 'Crystal Rose', cost: 65, pay: 245, s: 42, open: 30, c: '#7fe0ff', shape: 'crystal' }, { n: 'Comet Tulip', cost: 120, pay: 460, s: 66, open: 46, c: '#ff7ad0', shape: 'comet' }, { n: 'Galaxy Bloom', cost: 220, pay: 880, s: 110, open: 66, c: '#9a6aff', mid: '#fff3a8', shape: 'galaxy' },
];
const PLOT_COST = [0, 0, 0, 0, 25, 50, 90, 150, 240, 360, 520, 750];
// first = the number of its first flower, more = how much more its plots cost
const GARDENS = [
  { id: 'meadow', n: 'Meadow garden', name: 'Biscuit Hill', first: 0, cost: 0, more: 1, t: 'Your very first garden.', sky: ['#6fc0ec', '#b0e4f4', '#f4f8dc'], hill: '#7fc47a', bush: '#5fa868', grass: ['#5fae5e', '#66b664', '#8fd07a', '#4a9450'], soil: ['#6b4030', '#b57a50', '#7d4c38', '#6b3f30', '#96604a'], tiny: ['#ffffff', '#ffd0e4', '#fff0a8'] },
  { id: 'beach', n: 'Beach garden', name: 'Shell Bay', first: 6, cost: 800, more: 1.6, t: 'Six sunny flowers, and one is a pineapple.', sky: ['#5fc8f0', '#a8ecf4', '#fff0d0'], hill: '#3fa8d0', bush: '#4fb58a', grass: ['#f0d49a', '#f5dda8', '#fff0c8', '#d9b478'], soil: ['#8a6a48', '#e0b880', '#a0744c', '#8a6040', '#bc8e60'], tiny: ['#ffb0a0', '#fff6ee', '#ffd0b0'] },
  { id: 'moon', n: 'Moon garden', name: 'Moonbeam Den', first: 12, cost: 4000, more: 3, t: 'Six glowing flowers that only grow on the moon.', sky: ['#14103c', '#33246e', '#7a4fa0'], hill: '#4a3f86', bush: '#6a55b0', grass: ['#6f68a8', '#7a73b4', '#a9a2dc', '#544d8a'], soil: ['#33285c', '#8f7fd0', '#453872', '#3a2e64', '#5f5096'], tiny: ['#fff3a8', '#a8e4ff', '#ffc0ec'] },
];

/* ───────── The garden shed: useful things ───────── */
const SHED = [
  { k: 'can', n: 'Big watering can', t: ['Also waters the plots on both sides', 'Waters every thirsty plot at once'], icon: 'bigcan', cost: [80, 450] },
  { k: 'soil', n: 'Good soil', t: 'Flowers grow faster', icon: 'soil', cost: [120, 400, 1100] },
  { k: 'hive', n: 'Bee hive', t: 'Flowers sell for 10% more', icon: 'hive', cost: [200, 700, 2000] },
  { k: 'rain', n: 'Rain cloud', t: ['Waters little sprouts for you, even while you are away', 'Waters new seeds for you too'], icon: 'cloud', cost: [600, 2500] },
  { k: 'luck', n: 'Lucky clover', t: 'Golden flowers show up more often', icon: 'clover', cost: [300, 1500] },
];
ICONS.bigcan = p => { p.ball(9, 13, 6, 6, '#5fa8e0', .2); p.rect(4, 8, 10, 2, '#a8d8ff'); p.poly([[13, 14], [18, 5], [20, 7], [15, 17]], '#4a88c0'); p.rect(17, 4, 4, 3, '#a8d8ff'); for (let i = 0; i < 8; i++) p.rect(1 + Math.sin(i / 7 * Math.PI) * -1, 9 + i, 2, 1, '#4a88c0'); };
ICONS.soil = p => { p.poly([[4, 5], [16, 5], [18, 19], [2, 19]], '#c98a56'); p.rect(4, 3, 12, 4, '#a87350'); p.rect(5, 10, 10, 6, '#fff0d0'); leafShape(p, 10, 15, 0, -.5, '#5cc474'); };
ICONS.hive = p => { p.ball(10, 6, 5, 4, '#ffcf5e', .2); p.ball(10, 10, 7.5, 4, '#f5b03d', .2); p.ball(10, 15, 7.5, 4, '#ffcf5e', .2); p.flat(10, 14, 2, 2.4, '#6b4438'); p.rect(15, 2, 3, 3, '#3a2a4c').rect(16, 2, 1, 3, '#ffe28a').rect(15, 0, 3, 2, '#e8f4ff'); };
ICONS.cloud = p => { p.ball(6, 8, 5, 4, '#dfe8ff', .4); p.ball(12, 6, 6, 5, '#eef4ff', .4); p.ball(15, 9, 4, 3.5, '#dfe8ff', .4); for (const [x, y] of [[4, 14], [9, 16], [14, 14], [7, 18], [12, 19]]) p.rect(x, y, 2, 3, '#6cc8f5'); };
ICONS.clover = p => { for (const [x, y] of [[7, 6], [13, 6], [7, 12], [13, 12]]) p.ball(x, y, 3.8, 3.8, '#5fc46a', .3); for (let i = 0; i < 7; i++) p.rect(10 + i * .4, 12 + i, 2, 1, '#3f9a58'); };

/* ───────── Decorations. Each one you put out makes visitors come sooner. ───────── */
const DECOR = [
  { id: 'wheel', n: 'Pinwheel', cost: 40, a: p => { p.rect(19, 16, 2, 22, '#c98a56'); } },
  { id: 'house', n: 'Birdhouse', cost: 90, a: p => { p.rect(18, 22, 4, 16, '#8a5a3c').rect(10, 12, 20, 13, '#ff9ac0').rect(10, 23, 20, 2, '#d8688f').poly([[20, 1], [33, 13], [7, 13]], '#8f6fd0'); p.flat(20, 18, 3.4, 3.4, '#4a2a40'); p.rect(19, 22, 3, 1, '#ffe28a'); } },
  { id: 'gnome', n: 'Sleepy gnome', cost: 180, a: p => { p.ball(20, 31, 8, 7, '#5fa8c8', .2); p.poly([[20, 1], [28, 19], [12, 19]], '#e8504f'); p.ball(20, 20, 6, 4.5, '#ffd8b8', .4); p.ball(20, 27, 6, 6, '#fff8f0', .5); p.rect(16, 20, 3, 1, '#4a2a40').rect(22, 20, 3, 1, '#4a2a40'); p.ball(20, 22, 1.8, 1.6, '#ff9a8a', .4); } },
  { id: 'pond', n: 'Frog pond', cost: 350, a: p => { p.ball(20, 32, 18, 6, '#a9a2b8', .2); p.flat(20, 32, 15, 4, '#4fb0e0'); p.rect(10, 31, 7, 1, '#d4f4ff').rect(22, 34, 6, 1, '#d4f4ff'); p.ball(27, 25, 6, 5, '#6fcf6c', .3); for (const x of [24, 30]) { p.ball(x, 20, 2.2, 2.2, '#6fcf6c', .3); p.rect(x - 1, 19, 2, 2, '#2a1a30'); } p.rect(24, 26, 6, 1, '#3f8a4a'); } },
  { id: 'lamp', n: 'Glow lantern', cost: 700, a: p => { p.rect(18, 14, 4, 24, '#4a4470').rect(14, 36, 12, 2, '#4a4470').rect(12, 3, 16, 14, '#4a4470').rect(14, 5, 12, 10, '#ffe28a').rect(18, 5, 4, 10, '#fff6d0').rect(10, 1, 20, 3, '#6a64a0'); } },
  { id: 'tea', n: 'Teapot fountain', cost: 1800, a: p => { p.ball(20, 34, 15, 4, '#c9d2e6', .2); p.flat(20, 33, 12, 2, '#4fb0e0'); p.rect(17, 24, 6, 8, '#a9b4cc'); p.ball(19, 17, 9, 8, '#ff9ac0', .3); p.poly([[26, 18], [34, 9], [36, 11], [29, 22]], '#ff9ac0'); p.rect(15, 7, 8, 3, '#fff0f6').rect(18, 4, 3, 3, '#ffcf5e'); p.rect(7, 13, 4, 2, '#d8688f').rect(6, 14, 2, 7, '#d8688f').rect(7, 20, 4, 2, '#d8688f'); for (let i = 0; i < 9; i++) p.rect(35 + i * .3, 12 + i * 2.2, 2, 2, '#8fd8ff'); } },
  { id: 'snail', n: 'Golden snail statue', cost: 9000, a: p => { p.rect(6, 33, 28, 5, '#c9d2e6').rect(6, 33, 28, 1, '#f0f4ff'); p.ball(20, 29, 14, 4, '#f5bd3d', .3); p.ball(17, 19, 10, 10, '#ffcf5e', .3); p.ball(17, 19, 6, 6, '#d99a34', .5); p.ball(17, 19, 3, 3, '#ffe9a0', .3); p.ball(31, 22, 4, 6, '#ffcf5e', .3); p.rect(29, 11, 1, 6, '#d99a34').rect(33, 11, 1, 6, '#d99a34'); } },
];
const decorArt = d => art('decor' + d.id, 40, 40, d.a, true), blades = () => art('blades', 26, 26, p => { for (const [a, c] of [[0, '#ff6f96'], [1, '#ffd45e'], [2, '#5fc4f0'], [3, '#8fd07a']]) { p.g.save(); p.g.translate(13, 13); p.g.rotate(a * Math.PI / 2); p.poly([[0, 0], [0, -11], [9, -7]], c); p.g.restore(); } p.ball(13, 13, 2, 2, '#fff', .4); }, true);

/* ───────── Your gardener ───────── */
const ANIMALS = ['bunny', 'cat', 'wolf', 'fox', 'bear', 'deer'], COATS = ['#f4f0f6', '#f0a050', '#8f97b5', '#a0694a', '#f5dfb8', '#4b4561', '#e8a0ac', '#8fcbb0'], FENCES = ['#fff4e0', '#ffb8d0', '#a8d8f8', '#c98a56', '#c8b0f4', '#b8e8a8'];
const HATS_G = [
  { id: 'straw', n: 'Straw hat', cost: 0, a: p => { p.ball(13, 18, 12, 3, '#ffdc8a', .2); p.ball(13, 14, 7, 5, '#ffdc8a', .3); p.rect(6, 15, 14, 2, '#e8607a'); } },
  { id: 'none', n: 'No hat', cost: 0, a: () => { } },
  { id: 'bow', n: 'Big bow', cost: 100, a: p => { p.ball(7, 15, 6, 5, '#ff6f9f', .2); p.ball(19, 15, 6, 5, '#ff6f9f', .2); p.ball(13, 15, 2.6, 3, '#ffb0cc', .3); } },
  { id: 'flower', n: 'Flower crown', cost: 250, a: p => { p.rect(4, 18, 18, 2, '#5fae5e'); [[5, '#ff9cc4'], [13, '#fff0c8'], [21, '#b79cff']].forEach(([x, c]) => petals(p, x, 17, 5, 2.4, 1.8, c, '#ffd45e')); } },
  { id: 'bee', n: 'Bee hat', cost: 600, a: p => { p.ball(13, 16, 8, 5.5, '#ffd45e', .2); p.atop(() => { p.rect(9, 8, 3, 16, '#4a2a40').rect(15, 8, 3, 16, '#4a2a40'); }); p.rect(9, 5, 1, 6, '#4a2a40').rect(17, 5, 1, 6, '#4a2a40'); p.ball(9, 4, 1.6, 1.6, '#ff8fa8', .3); p.ball(17, 4, 1.6, 1.6, '#ff8fa8', .3); } },
  { id: 'pot', n: 'Flower pot', cost: 1500, a: p => { p.rect(5, 12, 16, 3, '#e8935e').poly([[6, 15], [20, 15], [18, 21], [8, 21]], '#c9704a'); p.rect(12, 6, 2, 6, '#3f9a58'); petals(p, 13, 5, 6, 3, 2, '#ffffff', '#ffd45e'); } },
];
const hatArt = h => art('hatg' + h.id, 26, 22, h.a, true);

/* ───────── Visitors: they walk past now and then. Tap one to say hello! ───────── */
const VISITORS = [
  { n: 'Snail in a top hat', gift: 15, odds: 5, v: 11, t: 'Always fashionably late.', a: p => { p.ball(17, 27, 13, 3.4, '#e8c08a', .3); p.ball(14, 18, 8.5, 8.5, '#c97a9a', .3); p.ball(14, 18, 5, 5, '#ffb0cc', .4); p.ball(14, 18, 2, 2, '#c97a9a'); p.ball(28, 21, 4, 6, '#e8c08a', .3); p.rect(28, 19, 2, 3, '#2a1a30'); p.rect(22, 13, 13, 2, '#3a2a4c').rect(25, 5, 8, 9, '#3a2a4c').rect(25, 11, 8, 2, '#ff6f96'); } },
  { n: 'Rubber boot duck', gift: 25, odds: 4, v: 24, t: 'Loves puddles. Brings its own boots.', a: p => { p.ball(15, 18, 10, 7, '#ffd84f', .3); p.ball(24, 9, 6, 6, '#ffd84f', .3); p.rect(29, 9, 6, 4, '#ff9a3c').rect(25, 6, 2, 3, '#2a1a30'); p.ball(13, 17, 5, 3.5, '#f5bd3d', .3); for (const x of [10, 18]) p.rect(x, 23, 4, 7, '#e8504f').rect(x, 28, 7, 3, '#e8504f'); } },
  { n: 'Hedgehog with cake', gift: 40, odds: 3, v: 19, t: 'It was somebody else\'s birthday.', a: p => { for (let i = 0; i < 9; i++) p.poly([[4 + i * 2.4, 20], [2 + i * 2.6, 7 + Math.abs(i - 4)], [8 + i * 2.4, 20]], '#7a5548'); p.ball(15, 21, 11, 7, '#8f6654', .1); p.ball(26, 23, 6, 5, '#f0d0a8', .3); p.rect(31, 22, 3, 2, '#2a1a30').rect(26, 20, 2, 3, '#2a1a30'); p.rect(8, 5, 12, 6, '#fff0f6').rect(8, 5, 12, 2, '#ff8fb8').rect(13, 1, 2, 4, '#7fc8ff').dot(13, 0, '#ffcf5e').dot(14, 0, '#ffcf5e'); p.rect(11, 27, 3, 4, '#f0d0a8').rect(20, 27, 3, 4, '#f0d0a8'); } },
  { n: 'Dancing crab', gift: 60, odds: 3, v: 34, at: 'beach', t: 'Only walks sideways. Only dances forwards.', a: p => { p.ball(18, 21, 11, 7, '#ff6f5e', .3); for (const s of [-1, 1]) { p.ball(18 + s * 14, 11, 4, 4, '#ff6f5e', .3); p.rect(17 + s * 12, 13, 2, 6, '#d8503f'); p.rect(17 + s * 4, 9, 2, 7, '#ff6f5e'); p.ball(18 + s * 4, 9, 2.4, 2.4, '#fff', .6); p.dot(18 + s * 4, 9, '#2a1a30'); for (const k of [6, 10]) p.rect(17 + s * k, 26, 2, 5, '#d8503f'); } p.rect(15, 21, 6, 1, '#7a2a30'); } },
  { n: 'Lost little alien', gift: 120, odds: 3, v: 22, at: 'moon', t: 'Zorp! It means "nice tulips".', a: p => { p.ball(18, 25, 6, 6, '#8fe07a', .2); p.ball(18, 13, 10, 8.5, '#a0f08a', .3); for (const s of [-1, 1]) { p.flat(18 + s * 4.5, 13, 3, 4, '#2a1a4c'); p.dot(17 + s * 4, 11, '#fff'); p.rect(17 + s * 6, 1, 1, 6, '#6fc45e'); p.ball(17.5 + s * 6, 2, 2, 2, '#ff9ad0', .4); } p.rect(16, 18, 4, 1, '#3f7a4a').rect(14, 29, 3, 2, '#6fc45e').rect(20, 29, 3, 2, '#6fc45e'); } },
  { n: 'Frog king', gift: 150, odds: 1, v: 15, t: 'Very rare. Very royal. Very damp.', a: p => { p.ball(18, 22, 12, 9, '#5fbf5c', .2); p.flat(18, 25, 7, 5, '#d8f4a8'); for (const s of [-1, 1]) { p.ball(18 + s * 6, 13, 4, 4, '#5fbf5c', .3); p.flat(18 + s * 6, 12, 2.4, 2.4, '#fff'); p.rect(17 + s * 6, 12, 2, 2, '#2a1a30'); } p.rect(13, 19, 11, 1, '#2f7a3c'); p.poly([[11, 9], [11, 1], [15, 5], [18, 0], [21, 5], [25, 1], [25, 9]], '#ffcf5e'); p.rect(17, 5, 2, 2, '#ff4f6e'); } },
];
const visitorArt = i => art('visit' + i, 36, 32, VISITORS[i].a, true);

/* ───────── Pictures of plants ───────── */
// Steps: 1 thirsty seed, 2 growing, 3 thirsty sprout, 4 growing, 5 blooming
const plantArt = (k, s) => art('plant' + k + s, 40, 46, p => {
  const q = SEEDS[k], g = k > 11 ? '#5fa8b0' : '#4fb56a', x = 20; if (s < 3) { p.ball(x, 40, 4, 2.6, '#c98a56', .3); if (s === 2) { p.rect(x, 33, 2, 6, g); leafShape(p, x + 1, 34, .45, -.3, g); } return; }
  const h = s === 3 ? 12 : s === 4 ? 19 : 25; for (let i = 0; i < h; i++) p.rect(x + Math.sin(i / 7) * 1.2, 41 - i, 2, 1, k > 11 ? i % 4 ? '#4a8a98' : '#7fc8cc' : i % 4 ? '#3f9a58' : '#5cc474'); leafShape(p, x, 37, -.9, -.45, g); leafShape(p, x + 1, 35, .9, -.5, k > 11 ? '#8fd4d0' : '#6fcf7c'); if (s === 3) return; if (s === 4) { p.ball(x + 1, 41 - h, 3.6, 4.6, mix(q.c, '#7fdc8a', .45), .5); return; }
  const y = 41 - h, c = q.c, r = ramp(c);
  if (q.shape === 'daisy') petals(p, x + 1, y, 9, 6.5, 3.2, c, q.mid); if (q.shape === 'sun') { petals(p, x + 1, y, 12, 9, 3.6, c, q.mid); p.ball(x + 1, y, 6, 6, q.mid, .4); for (let i = 0; i < 8; i++) p.dot(x - 2 + i % 3 * 3, y - 3 + Math.floor(i / 3) * 3, '#c98a4a'); }
  if (q.shape === 'tulip' || q.shape === 'comet') { p.ball(x + 1, y, 7, 8, c); p.poly([[x - 6, y - 1], [x - 6, y - 10], [x - 1, y - 4], [x + 1, y - 11], [x + 4, y - 4], [x + 8, y - 10], [x + 8, y - 1]], r[2]); p.rect(x - 4, y - 5, 2, 8, r[4]); }
  if (q.shape === 'comet') { for (let i = 0; i < 9; i++) p.rect(x + 8 + i, y - 4 - i * .9, 3 - i * .3, 3 - i * .3, i % 2 ? '#ffe27a' : '#ffc0ec'); p.dot(x + 1, y + 2, '#fff').dot(x + 4, y - 1, '#fff').dot(x - 2, y + 5, '#fff'); }
  if (q.shape === 'bell') for (const [a, b] of [[-7, 2], [0, -6], [8, 0]]) { p.rect(x + Math.min(a, 0), y + b - 5, Math.abs(a) + 2, 1, '#3f9a58'); p.ball(x + 1 + a, y + b, 4, 5, c, .3); p.poly([[x - 4 + a, y + b + 7], [x + 1 + a, y + b], [x + 6 + a, y + b + 7]], r[3]); }
  if (q.shape === 'rose') { p.ball(x + 1, y - 1, 8.5, 8, c); p.ball(x, y - 2, 5.5, 5, r[1], .6); p.ball(x, y - 3, 3.4, 3, c, 1); p.dot(x, y - 3, r[0]).dot(x + 1, y - 2, r[0]); }
  if (q.shape === 'moon') { petals(p, x + 1, y, 6, 7, 4.6, c, q.mid); petals(p, x + 1, y, 6, 3.4, 2.4, '#ffffff', q.mid); }
  if (q.shape === 'poppy') { for (const [a, b] of [[-5, 1], [6, 1], [1, -5], [1, 4]]) p.ball(x + a, y + b, 6, 5.4, c, .3); p.ball(x + 1, y, 3, 3, q.mid, .4); for (const [a, b] of [[-3, -2], [5, -2], [-2, 3], [5, 3]]) p.dot(x + a, y + b, q.mid); }
  if (q.shape === 'hib') { petals(p, x + 1, y, 5, 7, 5.4, c, r[1]); for (let i = 0; i < 9; i++) p.rect(x + 1 + i * .8, y - i, 2, 2, q.mid); p.ball(x + 9, y - 9, 2, 2, '#ff9a3c', .3); }
  if (q.shape === 'coral') { for (const [a, b] of [[-9, -3], [-5, -10], [1, -13], [7, -10], [11, -3]]) { for (let i = 0; i < 8; i++) p.rect(x + a * i / 8, y + 5 + (b - 5) * i / 8, 3, 3, i % 2 ? r[2] : r[3]); p.ball(x + 1 + a, y + b, 3.2, 3.2, c, .5); } }
  if (q.shape === 'pine') { for (const a of [-1, -.5, 0, .5, 1]) leafShape(p, x + 1, y - 5, a * .7, -1.05 + Math.abs(a) * .4, '#4fb56a'); p.ball(x + 1, y + 4, 7.5, 9, c, .2); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) p.rect(x - 4 + j * 5 - i % 2 * 2, y - 2 + i * 4, 2, 2, r[1]); }
  if (q.shape === 'star') { const pts = k => Array.from({ length: 10 }, (_, j) => { const a = j * Math.PI / 5 - Math.PI / 2, d = (j % 2 ? 5 : 11) * k; return [x + 1 + Math.cos(a) * d, y + Math.sin(a) * d]; }); p.poly(pts(1), r[2]); p.poly(pts(.6), r[4]); p.ball(x + 1, y, 2.6, 2.6, q.mid, .4); }
  if (q.shape === 'puff') { for (const [a, b, z] of [[-6, 2, 5], [7, 2, 5], [0, -4, 7], [4, 4, 5], [-2, 4, 5]]) p.ball(x + 1 + a, y + b, z, z * .8, c, .7); p.dot(x - 2, y, '#5a4a8c').dot(x + 4, y, '#5a4a8c').rect(x, y + 2, 2, 1, '#ff9ad0'); }
  if (q.shape === 'lantern') for (const [a, b, z] of [[-9, 4, .7], [1, -2, 1], [11, 3, .7]]) { p.rect(x + Math.min(a, 0), y + b - 9 * z, Math.abs(a) + 1, 1, '#4a8a98'); p.ball(x + 1 + a, y + b, 6 * z, 7.5 * z, c, .4); p.flat(x + 1 + a, y + b + 1, 3 * z, 4 * z, '#fff3a8'); p.poly([[x - 3 * z + a, y + b + 10 * z], [x + 1 + a, y + b + 4 * z], [x + 1 + a + 4 * z, y + b + 10 * z]], r[1]); }
  if (q.shape === 'crystal') { for (const [a, b] of [[-7, 0], [9, 0], [1, 5]]) p.poly([[x + a, y + b - 7], [x + a + 5, y + b], [x + a, y + b + 6], [x + a - 5, y + b]], r[1]); p.poly([[x + 1, y - 12], [x + 8, y - 1], [x + 1, y + 7], [x - 6, y - 1]], r[2]); p.poly([[x + 1, y - 12], [x + 1, y + 7], [x - 6, y - 1]], r[4]); p.rect(x + 3, y - 4, 2, 5, '#fff'); }
  if (q.shape === 'galaxy') { petals(p, x + 1, y, 8, 8, 4.2, '#5a3ac0', '#ff9ad0'); petals(p, x + 1, y, 8, 5, 3, c, q.mid); for (const [a, b] of [[-9, -3], [-4, 8], [6, -9], [10, 2], [-3, -9], [5, 8]]) p.dot(x + 1 + a, y + b, '#fff').dot(x + a, y + b, '#ffe27a'); }
}, true);
const can = () => art('can', 34, 28, p => { p.ball(15, 17, 8, 8, '#5fa8e0'); p.rect(7, 11, 16, 9, '#5fa8e0').rect(7, 11, 16, 2, '#a8d8ff'); p.poly([[21, 18], [31, 8], [33, 10], [23, 22]], '#4a88c0'); p.rect(28, 6, 5, 4, '#a8d8ff'); for (let i = 0; i < 9; i++) p.rect(3 + Math.sin(i / 8 * Math.PI) * -2, 10 + i, 2, 1, '#4a88c0'); }, true);
const plotArt = (on, z, g) => art('plot' + on + g.id, z, z, (q, r) => { const c = g.soil; q.rect(1, 0, z - 2, z, c[0]).rect(0, 1, z, z - 2, c[0]).rect(2, 1, z - 4, z - 5, c[1]).rect(5, 5, z - 10, z - 12, c[2]); for (let k = 0; k < 4; k++) q.rect(6, 9 + k * (z - 14) / 4, z - 12, 3, c[3]).rect(6, 12 + k * (z - 14) / 4, z - 12, 1, c[4]); for (let k = 0; k < 14; k++) q.rect(6 + r() * (z - 14), 6 + r() * (z - 14), 2, 1, mix(c[1], c[2], .3)); });

/* ───────── The land behind each garden ───────── */
function land(p, r, g, fence, w, h, tallH) {     // h = how high the sky is
  sky(p, g.sky, 0, h, w);
  if (g.id === 'moon') { stars(p, r, 50, h, w); p.ball(w * .86, 26, 15, 15, '#4f9ce0', .4); p.atop(() => { p.flat(w * .86 - 5, 22, 6, 4, '#6fc47a'); p.flat(w * .86 + 6, 31, 6, 4, '#6fc47a'); p.rect(w * .86 - 8, 15, 10, 2, '#f4faff'); }); }
  else { p.ball(w * .86, 24, 13, 13, '#ffe58a', .8); for (const [x, y, s] of [[.15, 18, 1], [.5, 28, .8], [.68, 14, .6]]) for (const [a, b, q] of [[-12, 2, 8], [0, -2, 11], [13, 2, 8]]) p.ball(w * x + a * s, y + b * s, q * s * 1.4, q * s * .8, '#ffffff', .8); }
  if (g.id === 'beach') { p.rect(0, h - 20, w, 26, '#3fa8d0').rect(0, h - 20, w, 2, '#8fe0f0'); for (let i = 0; i < 26; i++) p.rect(r() * w, h - 17 + r() * 14, 6 + r() * 10, 1, '#a8ecf4'); for (const x of [.06, .94]) { for (let i = 0; i < 34; i++) p.rect(w * x + Math.sin(i / 14) * 5, h - i, 4, 1, i % 4 ? '#a87350' : '#c98a56'); for (const [a, b] of [[-1.6, -.1], [-1.1, -.7], [1.5, -.1], [1, -.7], [0, -1]]) leafShape(p, w * x + 4, h - 34, a * 1.1, b, '#4fb56a'); } }
  else { for (let i = 0; i < 7; i++) p.ball(i * w / 6, h + 8, w / 7, 24, g.hill); for (let i = 0; i < 10; i++) p.ball(r() * w, h - 2, 7 + r() * 6, 9, g.bush); }
  const f = ramp(fence), dark = fence === '#fff4e0' ? '#d8c4a8' : f[1], bar = fence === '#fff4e0' ? '#f0dcc0' : mix(fence, f[1], .3);
  for (let x = 2; x < w; x += 12) p.rect(x, h - 12, 8, 18, fence).poly([[x, h - 12], [x + 4, h - 17], [x + 8, h - 12]], fence).rect(x + 7, h - 12, 1, 18, dark); p.rect(0, h - 6, w, 3, bar).rect(0, h + 1, w, 3, bar);
  const c = g.grass; p.rect(0, h + 5, w, tallH, c[0]); for (let y = h + 5; y < tallH; y += 12) for (let x = Math.floor(y / 12) % 2 * 12; x < w; x += 24) p.rect(x, y, 12, 12, c[1]);
  for (let i = 0; i < 90; i++) { const x = r() * w, y = h + 10 + r() * (tallH - h); if (g.id === 'meadow') p.rect(x, y, 1, 3, c[2]).rect(x + 2, y + 1, 1, 2, c[3]); else p.rect(x, y, 2, 1, c[2]).rect(x + 2, y + 2, 2, 1, c[3]); }
  for (let i = 0; i < 14; i++) { const x = r() * w, y = h + 14 + r() * (tallH - h - 60), t = g.tiny[i % 3]; if (g.id === 'meadow') petals(p, x, y, 4, 2, 1.4, t, '#ffd45e'); else if (g.id === 'beach') { p.ball(x, y, 3, 2.4, t, .4); p.rect(x - 1, y - 1, 1, 3, '#d99a7a').rect(x + 1, y - 1, 1, 3, '#d99a7a'); } else { p.ball(x, y, 4, 2.4, '#544d8a', .1); p.flat(x, y, 2.4, 1.2, '#453e78'); p.rect(x + 5, y - 5, 1, 1, t); } }
}
const postcard = (g, fence) => art('post' + g.id + fence, 72, 60, (p, r) => { land(p, r, g, fence, 72, 30, 60); p.g.drawImage(plantArt(g.first + 1, 5), -4, 12); p.g.drawImage(plantArt(g.first + 5, 5), 16, 14); p.g.drawImage(plantArt(g.first + 3, 5), 36, 12); });
