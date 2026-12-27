'use strict';
/* Gem Digger, part 1: the caves, gems, silly things, tools, hats and their pictures. */

/* ───────── The caves ─────────
   Each new cave has one special block. "open" says how deep to dig in which cave to unlock it. */
const PLACES = [
  { id: 'mine', n: 'Mossy Mine', t: 'Where it all began. Good for every digger.', chest: 500,
    dirt: ['#9a6644', '#7d4f58', '#54487c'], stone: '#7c86a8', hard: '#4a4470', wall: ['#3a2634', '#33243c', '#282042'], sky: ['#2c2a66', '#7a4f94', '#f0906e', '#ffd08a'], tree: '#3f4a6e', turf: '#5fae5e',
    music: { step: .24, busy: .42, chords: [[43, 55, 58, 62], [39, 55, 58, 63], [46, 53, 58, 62], [41, 53, 57, 60]], scale: [67, 70, 72, 74, 77, 79, 82] } },
  { id: 'frost', n: 'Frosty Hollow', t: 'Slide along the ice! A whole line of ice costs only 1 energy.', chest: 600, open: ['mine', 25], tip: 'Ice! Slide along it',
    dirt: ['#7f9cc0', '#6682b4', '#56639c'], stone: '#93a4c4', hard: '#46548c', wall: ['#26365a', '#223054', '#1e264a'], sky: ['#1c2a5e', '#3f6aa8', '#8fc8e4', '#e8f6fa'], tree: '#4a6f8e', turf: '#dfeefa',
    music: { step: .27, busy: .36, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [72, 74, 76, 79, 81, 84, 86] } },
  { id: 'grotto', n: 'Mushroom Grotto', t: 'Pop a puffball to clear every block around it for free.', chest: 700, open: ['frost', 40], tip: 'Pop the puffballs!',
    dirt: ['#5f8a5a', '#4a7068', '#4a5080'], stone: '#8a8f86', hard: '#4a4a66', wall: ['#22362c', '#1e2f34', '#201f3c'], sky: ['#1a3a4a', '#2f7a6e', '#8fd08a', '#f4f0a8'], tree: '#3f7a5a', turf: '#7fc45e',
    music: { step: .22, busy: .46, chords: [[41, 53, 57, 60], [46, 53, 58, 62], [38, 53, 57, 62], [43, 55, 58, 62]], scale: [65, 67, 69, 72, 74, 77, 79] } },
  { id: 'star', n: 'Starfall Cave', t: 'Dig up a fallen star for double coins on your next 8 digs.', chest: 900, open: ['grotto', 50], tip: 'Stars double your coins!',
    dirt: ['#6a4f94', '#574488', '#40397a'], stone: '#8f86b8', hard: '#38306a', wall: ['#241a44', '#1e183e', '#161434'], sky: ['#0e0c30', '#2c1f66', '#6a3f98', '#d87ab0'], tree: '#33306a', turf: '#8f6fd0',
    music: { step: .29, busy: .4, chords: [[40, 56, 59, 64], [45, 57, 61, 64], [37, 56, 61, 64], [47, 54, 59, 63]], scale: [68, 71, 73, 76, 78, 80, 83] } },
];
// n name, c color, v coins, d first depth it shows up at, p cave. The first six are the original gems: new ones only go at the END, because saves count gems by number.
const GEMS = [
  { n: 'Amber', c: '#ffb03a', v: 5, d: 1 }, { n: 'Emerald', c: '#3fd888', v: 10, d: 5 }, { n: 'Sapphire', c: '#4f9cff', v: 20, d: 11 },
  { n: 'Amethyst', c: '#b56bff', v: 35, d: 18 }, { n: 'Ruby', c: '#ff4f6e', v: 55, d: 25 }, { n: 'Moonstone', c: '#dff4ff', v: 80, d: 32 },
  { n: 'Frost Pearl', c: '#f4fbff', v: 8, d: 1, p: 'frost' }, { n: 'Aquamarine', c: '#3fe0e8', v: 22, d: 9, p: 'frost' }, { n: 'Snow Opal', c: '#ffc4e4', v: 50, d: 19, p: 'frost' }, { n: 'Polar Light', c: '#6fffb0', v: 85, d: 31, p: 'frost' },
  { n: 'Glowdrop', c: '#d8ff5e', v: 10, d: 1, p: 'grotto' }, { n: 'Jade', c: '#2fc07a', v: 26, d: 9, p: 'grotto' }, { n: 'Fire Agate', c: '#ff7a3a', v: 56, d: 19, p: 'grotto' }, { n: 'Fairy Quartz', c: '#ff8fe0', v: 92, d: 31, p: 'grotto' },
  { n: 'Stardust', c: '#7fffd0', v: 12, d: 1, p: 'star' }, { n: 'Comet Glass', c: '#6fa8ff', v: 32, d: 9, p: 'star' }, { n: 'Nebula Stone', c: '#ff6fc0', v: 64, d: 19, p: 'star' }, { n: 'Wishing Star', c: '#ffb0f4', v: 110, d: 31, p: 'star' },
];
const gemsOf = id => GEMS.map((g, i) => i).filter(i => (GEMS[i].p || 'mine') === id);

const TOOLS = [
  { k: 'pick', n: 'Pickaxe', t: 'Stone costs less energy', icon: 'pickaxe', cost: [30, 80, 180, 350] },
  { k: 'bag', n: 'Snack bag', t: '10 more energy each trip', icon: 'berry', cost: [20, 50, 100, 200, 350, 550] },
  { k: 'lamp', n: 'Lantern', t: 'See farther in the dark', icon: 'lamp', cost: [25, 70, 160] },
  { k: 'jam', n: 'Berry jam', t: 'Berries give 2 more energy', icon: 'honey', cost: [120, 400, 1000] },
  { k: 'boom', n: 'Boom rocks', t: 'Tap the rock button or press Space to clear all blocks around you', icon: 'boom', cost: [200, 700, 1800] },
  { k: 'compass', n: 'Treasure compass', t: 'An arrow points to the treasure', icon: 'compass', cost: [500] },
  { k: 'magnet', n: 'Gem magnet', t: ['Pulls in gems on your left and right', 'Pulls in gems above and below too'], icon: 'magnet', cost: [1500, 4000] },
];
ICONS.pickaxe = p => { for (let i = 0; i < 13; i++) p.rect(4 + i, 17 - i, 2, 2, i % 3 ? '#a87350' : '#8a5a3c'); p.poly([[4, 6], [10, 1], [18, 5], [19, 14], [15, 7], [10, 5]], '#c9d2e6'); p.poly([[10, 1], [18, 5], [15, 7], [10, 4]], '#f0f4ff'); };
ICONS.lamp = p => { p.rect(8, 1, 5, 2, '#c98a4a').rect(5, 4, 11, 2, '#c98a4a').rect(5, 16, 11, 3, '#c98a4a').rect(6, 6, 9, 10, '#ffe28a').rect(9, 8, 3, 6, '#fff6d0'); };
ICONS.boom = p => { p.ball(9, 13, 6.5, 6, '#6a5a8c', .2); p.rect(8, 5, 4, 3, '#a89ac8'); p.rect(12, 3, 2, 3, '#e8c98a').rect(14, 2, 2, 2, '#e8c98a'); p.poly([[17, 0], [18, 3], [20, 4], [18, 5], [17, 8], [16, 5], [14, 4], [16, 3]], '#ffcf5e'); };
ICONS.compass = p => { p.ball(10, 10, 8.5, 8.5, '#d99a34', .3); p.flat(10, 10, 6.4, 6.4, '#fff4d8'); p.poly([[10, 4], [12, 10], [8, 10]], '#f0577f'); p.poly([[8, 10], [12, 10], [10, 16]], '#6a72b0'); };
ICONS.magnet = p => { p.ball(10, 8, 7.5, 7, '#f0577f', .3); p.rect(2, 8, 6, 8, '#f0577f').rect(13, 8, 5, 8, '#d0344f'); p.g.clearRect(7, 7, 6, 12); p.rect(2, 14, 5, 4, '#f0f4ff').rect(13, 14, 5, 4, '#f0f4ff'); };

/* ───────── Silly things: worth almost nothing, but very funny ───────── */
const ODD = [
  { n: 'Lost Sock', t: 'The other one is still missing.', a: p => { p.poly([[6, 2], [13, 2], [13, 11], [18, 15], [16, 19], [9, 18], [6, 13]], '#7fb8e8'); p.rect(6, 2, 7, 3, '#fff').rect(6, 7, 7, 2, '#ff8fa8').rect(6, 11, 8, 2, '#ff8fa8'); } },
  { n: 'Rubber Duck', t: 'Squeak! How did it get down here?', a: p => { p.ball(10, 14, 8, 5, '#ffd84f', .3); p.ball(13, 7, 4.5, 4.5, '#ffd84f', .3); p.rect(17, 7, 4, 3, '#ff9a3c').rect(14, 5, 2, 2, '#3a2a3c'); } },
  { n: 'Old Sandwich', t: 'Do not eat it. Really.', a: p => { p.poly([[2, 14], [11, 4], [20, 14]], '#f0d8a0'); p.rect(2, 13, 18, 2, '#7fc45e').rect(3, 15, 16, 1, '#ff6f6f').rect(2, 16, 18, 3, '#d9a86a'); p.dot(9, 9, '#5fae5e').dot(12, 11, '#5fae5e'); } },
  { n: 'Dino Bone', t: 'From a very big, very old puppy?', a: p => { for (let i = 0; i < 10; i++) p.rect(5 + i, 14 - i, 4, 3, '#f4ecd8'); for (const [x, y] of [[4, 14], [7, 18], [14, 4], [18, 7]]) p.ball(x, y, 3, 3, '#f4ecd8', .3); } },
  { n: 'Tiny Teapot', t: 'Moles love tea time.', a: p => { p.ball(10, 12, 6.5, 6, '#ff9ac0', .3); p.poly([[15, 13], [20, 7], [21, 9], [17, 16]], '#ff9ac0'); p.rect(1, 9, 3, 2, '#d8688f').rect(1, 9, 2, 6, '#d8688f').rect(1, 14, 3, 2, '#d8688f').rect(8, 4, 4, 2, '#fff0f6').rect(6, 11, 2, 2, '#fff').rect(11, 13, 2, 2, '#fff'); } },
  { n: 'Muddy Boot', t: 'Someone hopped home.', a: p => { p.rect(5, 2, 8, 12, '#8a5a3c').rect(5, 2, 8, 3, '#c98a56'); p.ball(12, 15, 7, 4, '#8a5a3c', .2); p.rect(4, 17, 16, 2, '#4a3040').rect(9, 8, 2, 1, '#ffe28a').rect(9, 11, 2, 1, '#ffe28a'); } },
  { n: 'Sleepy Robot', t: 'Beep... zzz... boop.', a: p => { p.rect(5, 4, 12, 9, '#a9b4cc').rect(5, 4, 12, 2, '#dfe6f4').rect(7, 8, 3, 1, '#3a2a4c').rect(12, 8, 3, 1, '#3a2a4c').rect(6, 14, 10, 6, '#7f8fb8').rect(10, 1, 2, 3, '#ff8fa8').rect(9, 16, 4, 2, '#ffcf5e'); } },
  { n: 'Banana Phone', t: 'It is ringing. It is for you!', a: p => { for (let i = 0; i < 14; i++) p.ball(4 + i, 9 + Math.sin(i / 13 * Math.PI) * 7, 2.6, 2.6, '#ffe04f', .3); p.rect(2, 5, 3, 3, '#8a5a3c').rect(17, 5, 3, 3, '#8a5a3c').rect(8, 14, 2, 2, '#5a4a30').rect(12, 14, 2, 2, '#5a4a30'); } },
];
const oddArt = i => art('odd' + i, 24, 24, p => { p.g.translate(1, 1); ODD[i].a(p); p.g.setTransform(1, 0, 0, 1, 0, 0); }, true);

/* ───────── Your miner ───────── */
const ANIMALS = ['cat', 'wolf', 'fox', 'bunny', 'bear', 'deer'];
const COATS = ['#f0a050', '#f5dfb8', '#8f97b5', '#4b4561', '#f4f0f6', '#a0694a', '#e8a0ac', '#7f9bd8'];
const SCARVES = ['#4fb0d8', '#f0577f', '#ffcf5e', '#5fbf6e', '#a87fe0', '#ff9a3c'];
// Hats are 26 by 22 with the brim at the bottom
const HATS_M = [
  { id: 'helmet', n: 'Lamp helmet', cost: 0, a: p => { p.ball(13, 18, 7, 5, '#ffcf5e', .2); p.rect(5, 18, 16, 2, '#d99a34'); p.flat(13, 15, 2, 2, '#fff8d8'); } },
  { id: 'beanie', n: 'Snow beanie', cost: 80, a: p => { p.ball(13, 17, 8, 7, '#5fa8e0', .2); p.rect(4, 17, 18, 4, '#f4f8ff').rect(6, 13, 14, 2, '#fff'); p.ball(13, 8, 3, 3, '#ffffff', .5); } },
  { id: 'flower', n: 'Flower crown', cost: 200, a: p => { p.rect(4, 18, 18, 2, '#5fae5e'); [[5, '#ff9cc4'], [13, '#fff0c8'], [21, '#b79cff']].forEach(([x, c]) => petals(p, x, 17, 5, 2.4, 1.8, c, '#ffd45e')); } },
  { id: 'frog', n: 'Frog hat', cost: 500, a: p => { p.ball(13, 17, 9, 6, '#6fcf6c', .2); for (const x of [7, 19]) { p.ball(x, 10, 3.4, 3.4, '#6fcf6c', .3); p.flat(x, 10, 2, 2, '#fff'); p.rect(x, 10, 1, 2, '#2a1a30'); } p.rect(9, 17, 8, 1, '#3f8a4a'); } },
  { id: 'wizard', n: 'Wizard hat', cost: 1500, a: p => { p.poly([[5, 20], [21, 20], [17, 9], [19, 1], [10, 9]], '#6a4aa3'); p.ball(13, 19, 10, 2, '#8565c4', .2); p.rect(7, 16, 12, 2, '#ffcf5e'); p.dot(13, 11, '#fff6c0').dot(11, 14, '#fff6c0').dot(16, 13, '#fff6c0'); } },
  { id: 'crown', n: 'Golden crown', cost: 8000, a: p => { p.poly([[5, 20], [5, 9], [9, 14], [13, 6], [17, 14], [21, 9], [21, 20]], '#ffcf5e'); p.rect(5, 18, 16, 2, '#d99a34'); p.rect(12, 14, 3, 3, '#ff4f6e').rect(7, 15, 2, 2, '#4f9cff').rect(18, 15, 2, 2, '#4f9cff'); p.dot(13, 7, '#fff'); } },
];
const hatArt = h => art('hatm' + h.id, 26, 22, h.a, true);
const TENTS = ['#e07a5e', '#5fa8c8', '#8f6fd0', '#6fae5e', '#e8a030', '#e87aa8'];
const mole = () => art('mole', 34, 30, p => { p.ball(17, 19, 10, 10, '#ffcf5e', .3); p.ball(17, 14, 8.5, 7.5, '#ffd97a', .3); p.ball(17, 17, 3.6, 2.8, '#ffb0c4', .5); p.rect(12, 12, 2, 2, '#3a2a3c').rect(20, 12, 2, 2, '#3a2a3c'); for (const x of [7, 27]) p.ball(x, 21, 3.4, 4, '#ffb0c4', .3); p.rect(15, 20, 2, 3, '#fff').rect(17, 20, 2, 3, '#fff'); p.poly([[11, 7], [13, 1], [15, 5], [17, 0], [19, 5], [21, 1], [23, 7]], '#fff3a8'); }, true);

/* ───────── Pictures of blocks and gems ───────── */
const gemArt = i => art('gem' + i, 22, 22, p => {
  const g = GEMS[i], r = ramp(g.c);
  if (g.p === 'frost') { p.ball(10.5, 11, 8, 8, g.c, .3); p.poly([[10.5, 3], [14, 11], [10.5, 19], [7, 11]], r[4]); p.poly([[10.5, 3], [14, 11], [10.5, 11]], r[3]); p.rect(5, 7, 2, 2, '#fff'); }
  else if (g.p === 'grotto') { p.poly([[10.5, 1], [17, 12], [4, 12]], r[3]); p.ball(10.5, 13, 6.8, 6, g.c, .2); p.poly([[10.5, 2], [10.5, 12], [5, 12]], r[4]); p.rect(6, 12, 2, 3, '#fff'); }
  else if (g.p === 'star') { const pts = k => Array.from({ length: 10 }, (_, j) => { const a = j * Math.PI / 5 - Math.PI / 2, q = (j % 2 ? 4.6 : 9.6) * k; return [10.5 + Math.cos(a) * q, 11 + Math.sin(a) * q]; }); p.poly(pts(1), r[1]); p.poly(pts(.82), r[2]); p.poly(pts(.5), r[4]); p.rect(8, 7, 2, 2, '#fff'); }
  else { p.poly([[6, 4], [15, 4], [19, 9], [10.5, 19], [2, 9]], r[2]); p.poly([[6, 4], [10, 4], [8, 9], [2, 9]], r[4]); p.poly([[10, 4], [15, 4], [13, 9], [8, 9]], r[3]); p.poly([[13, 9], [19, 9], [10.5, 19]], r[1]); p.rect(5, 6, 2, 2, '#fff'); }
}, true);
const tileArt = (k, v, pl = PLACES[0]) => art('tile' + k + v + pl.id, Z, Z, (p, r) => {
  for (let i = 0; i < v * 9; i++) r(); const soft = !['stone', 'hard'].includes(k), c = soft ? pl.dirt[v % 3] : pl[k], q = ramp(c); p.rect(0, 0, Z, Z, q[2]);
  if (soft) { for (let i = 0; i < 16; i++) p.rect(r() * 28, r() * 28, 2 + r() * 3, 2, q[r() < .5 ? 1 : 3]); p.rect(0, 0, Z, 2, q[3]).rect(0, Z - 2, Z, 2, q[1]); }
  else { p.rect(0, 0, Z, 3, q[4]).rect(0, 0, 3, Z, q[3]).rect(0, Z - 3, Z, 3, q[0]).rect(Z - 3, 0, 3, Z, q[1]); for (const [a, b] of [[6, 8], [16, 5], [11, 18], [20, 17]]) p.rect(a, b, 6, 4, q[3]).rect(a, b + 4, 6, 1, q[1]); if (k === 'hard') p.poly([[8, 4], [13, 14], [9, 25], [11, 14]], q[0]).poly([[20, 6], [18, 16], [24, 24], [20, 16]], '#8f7fe0'); }
  if (k === 'ice') { p.rect(0, 0, Z, Z, '#a8e4f8').rect(0, 0, Z, 3, '#f0fcff').rect(0, 0, 2, Z, '#d8f4ff').rect(0, Z - 2, Z, 2, '#6fb4dc').rect(Z - 2, 0, 2, Z, '#7fc0e4'); p.poly([[5, 24], [20, 5], [24, 5], [9, 24]], '#d4f4ff'); p.poly([[14, 24], [25, 11], [27, 11], [16, 24]], '#d4f4ff'); }
  if (k === 'puff') { p.rect(13, 18, 5, 9, '#f3e2c4'); p.ball(15, 13, 11, 9, '#ff8fb0', .3); for (const [a, b, s] of [[9, 11, 2.4], [16, 7, 2], [21, 14, 2.4], [14, 16, 1.6]]) p.flat(a, b, s, s, '#fff4f8'); p.dot(12, 13, '#4a2a40').dot(18, 13, '#4a2a40'); }
  if (k === 'star') { p.flat(15, 15, 13, 13, '#ffe27a55'); p.flat(15, 15, 11, 11, '#fff3a855'); p.g.drawImage(icon('star'), 4, 4); p.dot(4, 5, '#fff').dot(25, 8, '#fff').dot(6, 25, '#fff'); }
});
const chest = () => art('chest', 30, 28, p => { p.rect(3, 12, 24, 13, '#a8623c').rect(3, 12, 24, 3, '#c98a56'); p.ball(15, 11, 12.5, 8, '#b86f44', .2); p.rect(2, 11, 26, 3, '#ffcf5e').rect(12, 10, 6, 8, '#ffe28a').rect(14, 13, 2, 3, '#6b4438'); p.rect(4, 4, 2, 21, '#ffcf5e').rect(24, 4, 2, 21, '#ffcf5e'); }, true);

/* ───────── The land above each cave ───────── */
const skyArt = pl => art('sky' + pl.id, W, 130, (p, r) => {
  sky(p, pl.sky, 0, 130); stars(p, r, pl.id === 'star' ? 90 : 40, pl.id === 'star' ? 90 : 50); if (pl.id === 'star') bigMoon(p, W * .72, 34, 17);
  for (let i = 0; i < 9; i++) { const x = i * W / 8 + r() * 20, h = 40 + r() * 34; if (pl.id === 'grotto' && i % 2) shroom(p, x, 130, h * .55, i % 4 === 1 ? '#e8607a' : '#e89a4a'); else pine(p, x, 130, h, pl.tree, pl.id === 'frost'); }
});
const turfArt = pl => art('turf' + pl.id, W, 12, (p, r) => { p.rect(0, 4, W, 5, pl.turf).rect(0, 9, W, 2, mix(pl.turf, '#2a3a4a', .4)); grass(p, r, 6, W, 120, mix(pl.turf, '#ffffff', .12)); });
const campArt = c => art('camp' + c, 90, 60, p => { p.poly([[30, 6], [58, 56], [2, 56]], c); p.poly([[30, 6], [36, 56], [2, 56]], mix(c, '#ffe0c0', .35)); p.poly([[30, 20], [38, 56], [22, 56]], '#5c2f44'); p.rect(66, 48, 18, 3, '#8a5a3c'); p.poly([[75, 28], [82, 48], [68, 48]], '#ff9a3c'); p.poly([[75, 36], [79, 48], [71, 48]], '#ffe28a'); }, true);
// A small postcard of a cave for the Caves page
const postcard = pl => art('post' + pl.id, 72, 60, (p, r) => {
  sky(p, pl.sky, 0, 24, 72); for (const x of [10, 30, 52, 66]) pine(p, x, 24, 18 + r() * 6, pl.tree, pl.id === 'frost'); p.rect(0, 22, 72, 3, pl.turf); const sp = { frost: 'ice', grotto: 'puff', star: 'star' }[pl.id] || 'stone';
  p.g.drawImage(tileArt('dirt', 0, pl), 0, 25, 30, 30); p.g.drawImage(tileArt(sp, 0, pl), 28, 25, 30, 30); p.g.drawImage(tileArt('dirt', 1, pl), 56, 25, 30, 30); p.rect(0, 55, 72, 5, pl.wall[2]); p.g.drawImage(gemArt(gemsOf(pl.id)[2]), 4, 29);
}, false);
