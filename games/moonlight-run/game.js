'use strict';
/* Moonlight Run: a wolf races through the night, jumping logs and grabbing moons.
   Play is the endless run. Trails are 12 short runs home to the den. The stroll is a calm walk with nothing to lose. */
const D = () => Kit.data;
const num = (v, lo, hi, or) => Number.isFinite(v) ? clamp(Math.floor(v), lo, hi) : or;   // so an old or odd save can't break anything
const listOf = k => Array.isArray(D()[k]) ? D()[k] : [];
const owns = id => listOf('own').includes(id);
const coins = () => num(D().coins, 0, 1e9, 0);
const up = id => num((D().up || {})[id], 0, 3, 0);                     // how far a den shop helper has been upgraded
const runs = () => num(D().runs, 0, 1e9, D().best && D().best.play ? 3 : 0);   // players from before this update already know how to jump
const nameOf = (k, or) => typeof D()[k] === 'string' && D()[k].trim() ? D()[k].trim().slice(0, 14) : or;
const wolfName = () => nameOf('wolf', 'Moonpaw'), denName = () => nameOf('den', 'Moonbeam Den');

/* ───────── The places. The first three are the ones the endless run always had. ───────── */
const SONG = { step: .17, busy: .5, drum: true, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81, 84] };
const PLACES = [
  { name: 'Moonlit forest', sky: ['#0d0e33', '#1d1c55', '#3a2f78', '#6a4a92'], hue: ['#3c3a78', '#2f3f66', '#24465a'], land: '#3f7a5c', grass: '#4f9a68', song: SONG },
  { name: 'Northern lights', sky: ['#07203a', '#0d4a5c', '#1f8a7c', '#6fd0a0'], hue: ['#1d5468', '#1c5a5c', '#1a5648'], land: '#2f8068', grass: '#3fa07c', song: SONG },
  { name: 'Sunrise hills', sky: ['#1c1746', '#5a2f78', '#c2557e', '#ffb27a'], hue: ['#6b3f7c', '#6a4470', '#4c4a5e'], land: '#8a7a52', grass: '#b89a5c', song: SONG },
  { name: 'Snowy peaks', sky: ['#0f1a48', '#25468a', '#5a8ac8', '#b8d4f0'], hue: ['#5a7ab8', '#3f6a94', '#2f5a7c'], land: '#c4d8f2', grass: '#f4f9ff', song: { step: .19, busy: .45, drum: true, chords: [[50, 57, 62, 66], [47, 59, 62, 66], [43, 59, 62, 67], [45, 57, 61, 64]], scale: [74, 76, 78, 81, 83, 86] } },
  { name: 'Moon beach', sky: ['#0b1040', '#243a86', '#4f6ec0', '#a9a8ee'], hue: ['#2c4c9c', '#2a4a6c', '#234458'], land: '#d2b482', grass: '#e8cf9c', song: { step: .18, busy: .55, drum: true, chords: [[48, 55, 60, 64], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]], scale: [72, 74, 76, 79, 81, 84] } },
  { name: 'Above the clouds', sky: ['#080818', '#1c1450', '#4a2c86', '#a05aa8'], hue: ['#5a4a9c', '#7a62b4', '#a88ad0'], land: '#d8c4f0', grass: '#f6ecff', song: { step: .2, busy: .6, chords: [[41, 57, 60, 64], [43, 59, 62, 67], [40, 55, 59, 64], [45, 57, 60, 64]], scale: [72, 76, 77, 79, 83, 84, 88] } },
];

/* ───────── Trails: two in every place. Each one has three stars to earn. ───────── */
const TRAILS = 12, placeOf = i => i >> 1, trailName = i => PLACES[placeOf(i)].name + ' ' + (i % 2 + 1);
const trailLen = i => 5000 + i * 450, trailMoons = i => 24 + i * 3;
const marks = i => num(listOf('trails')[i], 0, 7, 0);                  // 1 = got home, 2 = enough moons, 4 = no bumps
const starsOf = m => (m & 1) + (m >> 1 & 1) + (m >> 2 & 1);
const allStars = () => { let n = 0; for (let i = 0; i < TRAILS; i++) n += starsOf(marks(i)); return n; };
const trailOpen = i => i === 0 || !!(marks(i - 1) & 1);
const myTrail = () => { const i = num(D().trail, 0, TRAILS - 1, 0); return trailOpen(i) ? i : 0; };
const placeOpen = p => p < 3 || trailOpen(p * 2);                      // new places join the endless run once their trail is open

/* ───────── The wolf: colors, scarves, hats and paw sparkles ───────── */
const FUR = '#aab4d6';
const FURS2 = [['silver', 'Silver', FUR], ['snow', 'Snow', '#eef0fa'], ['cocoa', 'Cocoa', '#a0745a'], ['ink', 'Midnight', '#5a5488'], ['peach', 'Peach', '#f0b48c', 40], ['mint', 'Mint', '#8fcbb0', 40], ['pink', 'Pink', '#eaa0bc', 60], ['aurora', 'Aurora', '#58c4c0', 90], ['gold', 'Golden', '#f0c258', 120]];
const SCARVES = [['pink', 'Pink', '#ff6f96'], ['blue', 'Blue', '#4f9cff'], ['yellow', 'Yellow', '#ffcf5e'], ['green', 'Green', '#5fc87a'], ['purple', 'Purple', '#b47dff']];
const HATS2 = [['none', 'No hat'], ['bow', 'Bow', 0, 30], ['leaf', 'Leaf', 0, 30], ['flowers', 'Flowers', 0, 60], ['beanie', 'Bobble hat', 0, 60], ['witch', 'Magic hat', 0, 90], ['crown', 'Star crown', 0, 150]];
const SPARKS = [['none', 'Just paws'], ['star', 'Stardust', ['#ffe28a', '#fff6d0'], 50], ['petal', 'Petals', ['#ff9cc4', '#ffd0e4'], 50], ['rainbow', 'Rainbow', ['#ff8fa8', '#ffd45e', '#7fe0a0', '#7fc4ff', '#c79bff'], 120]];
const KINDS = { fur: FURS2, scarf: SCARVES, hat: HATS2, spark: SPARKS };
const worn = k => { const o = KINDS[k].find(o => o[0] === (D().wear || {})[k]); return o && (!o[3] || owns(k + '-' + o[0])) ? o : KINDS[k][0]; };
const myLook = () => ({ fur: worn('fur')[2], scarf: worn('scarf')[2], hat: worn('hat')[0] });
const PLAIN = { fur: FUR, scarf: '#ff6f96', hat: 'none' };
function hatOn(p, k, x, y) {                     // x, y is the top of the head
  if (k === 'bow') { p.ball(x - 4, y, 3.6, 2.8, '#ff5f8e', .2); p.ball(x + 3, y, 3.6, 2.8, '#ff5f8e', .2); p.ball(x - .5, y, 1.6, 2, '#ffa3c2', .3); }
  if (k === 'leaf') { leafShape(p, x, y + 1, -.6, -.6, '#5cae58'); leafShape(p, x, y + 1, .6, -.7, '#78c96a'); p.ball(x, y, 1.8, 1.8, '#e2574f', .3); }
  if (k === 'flowers') for (let i = -2; i <= 2; i++) petals(p, x + i * 3.6, y + Math.abs(i) * .9, 5, 1.6, 1.2, ['#ff9cc4', '#fff0c8', '#b79cff', '#ffd06a', '#ff9cc4'][i + 2], '#ffe27a');
  if (k === 'beanie') { p.ball(x, y - 1, 6.5, 5, '#4f9cff'); p.rect(x - 7, y + 1, 14, 3, '#f2f7ff'); p.ball(x, y - 6, 2.4, 2.4, '#ffffff', .4); }
  if (k === 'witch') { p.ball(x, y + 1, 9, 2.2, '#5a3f8c'); p.poly([[x - 5, y + 1], [x + 5, y + 1], [x + 1, y - 7], [x - 5, y - 10]], '#6a4aa3'); p.rect(x - 5, y - 1, 10, 2, '#ffcf5e'); }
  if (k === 'crown') { p.poly([[x - 6, y + 3], [x - 7, y - 4], [x - 3, y - 1], [x, y - 6], [x + 3, y - 1], [x + 7, y - 4], [x + 6, y + 3]], '#ffd84f'); p.rect(x - 6, y + 1, 12, 2, '#e0a030').dot(x, y - 2, '#ff5f7e'); }
}
// The running wolf. leg says where the legs are in their stride, and air is the jumping pose.
const wolfRun = (leg, air, L = PLAIN) => art('run' + [leg, air, L.fur, L.scarf, L.hat], 58, 56, p => {
  p.g.translate(0, 8);                           // leaves room for hats
  const F = L.fur, r = ramp(F), limb = (x, y, a, c) => { for (let i = 0; i < 12; i++) p.ball(x + Math.sin(a) * i, y + Math.cos(a) * i * .95, 2.3 - i * .08, 1.8, c); }, ph = leg / 6 * TAU, sw = air ? 0 : 1;
  const A = [air ? -1 : Math.sin(ph) * .9, air ? -.8 : Math.sin(ph + .7) * .9, air ? 1 : Math.sin(ph + 3) * .9, air ? 1.2 : Math.sin(ph + 3.7) * .9], bob = sw * Math.sin(ph * 2) * .8, dark = mix(F, '#2a1a4a', .4);
  limb(18, 24 + bob, A[1], dark); limb(38, 24 + bob, A[3], dark);
  for (let i = 0; i < 12; i++) p.ball(14 - i, 18 + bob + Math.sin(ph + i * .4) * 1.6 - i * .25, 2.2 + Math.sin(i / 11 * Math.PI) * 2.4, 2 + Math.sin(i / 11 * Math.PI) * 2, i > 8 ? '#f0f3ff' : F);
  p.ball(26, 20 + bob, 13, 6.6, F); p.ball(36, 19 + bob, 8, 7.6, F); p.flat(35, 23 + bob, 6, 3, '#eef1ff');
  limb(16, 23 + bob, A[0], F); limb(35, 24 + bob, A[2], F);
  p.poly([[37, 10 + bob], [38, 1 + bob], [43, 8 + bob]], r[1]); p.poly([[42, 9 + bob], [44, 0 + bob], [48, 8 + bob]], r[2]);
  p.ball(39, 15 + bob, 5.5, 6, F); p.ball(44, 12 + bob, 7, 6, F); p.ball(50, 14.5 + bob, 4.6, 2.8, '#f0f3ff', .4); p.rect(53, 12 + bob, 3, 2, '#2a1a30'); p.rect(45, 9 + bob, 3, 4, '#2a1a30').rect(45, 9 + bob, 1, 2, '#fff');
  const q = ramp(L.scarf); p.ball(39, 20 + bob, 5, 2.4, L.scarf, .3); p.poly([[36, 19 + bob], [28, 15 + bob + Math.sin(ph) * 2], [30, 22 + bob]], L.scarf === PLAIN.scarf ? '#e0557c' : q[1]);
  hatOn(p, L.hat, 43, 5 + bob); p.g.setTransform(1, 0, 0, 1, 0, 0);
}, true);

/* ───────── Things in the way. Every place has a low one and a tall one. ───────── */
const logArt = () => art('log', 30, 20, p => { p.rect(4, 3, 20, 14, '#8a5a3c').rect(4, 3, 20, 4, '#a97650').rect(4, 13, 20, 4, '#66402f'); p.ball(24, 10, 4.5, 7, '#d8a878', .2); p.flat(24, 10, 2.2, 3.6, '#b07c54'); p.ball(9, 3, 4, 2, '#6fbf5c'); }, true);
const stumpArt = () => art('stump', 28, 34, p => { p.poly([[6, 4], [21, 4], [25, 32], [2, 32]], '#7a4f38'); p.poly([[6, 4], [12, 4], [9, 32], [2, 32]], '#96684a'); p.flat(13.5, 5, 8, 3, '#e0b588'); p.flat(13.5, 5, 4, 1.5, '#b98a5e'); shroom(p, 22, 32, 9, '#e8504f'); }, true);
const owlArt = f => art('owl' + f, 36, 26, p => { for (const s of [-1, 1]) p.poly([[18 + s * 5, 11], [18 + s * 16, f ? 3 : 19], [18 + s * 6, 18]], '#7a5a78'); p.ball(18, 14, 7.5, 8.5, '#a17c98'); p.poly([[11, 8], [12, 2], [16, 6]], '#7a5a78'); p.poly([[25, 8], [24, 2], [20, 6]], '#7a5a78'); p.ball(14.6, 11, 3.2, 3.2, '#ffe28a', .6); p.ball(21.4, 11, 3.2, 3.2, '#ffe28a', .6); p.rect(14, 10, 2, 3, '#241628').rect(21, 10, 2, 3, '#241628').rect(17, 13, 2, 2, '#ffa94d'); p.flat(18, 18, 4, 3, '#dcc3d2'); }, true);
const snowballArt = () => art('snowball', 22, 22, p => { p.ball(11, 11, 9, 9, '#dfeafa', .2); p.rect(6, 7, 4, 2, '#a8c0e4').rect(12, 12, 4, 2, '#a8c0e4').rect(8, 15, 3, 1, '#a8c0e4').rect(14, 6, 2, 2, '#ffffff'); }, true);
const snowmanArt = () => art('snowman', 30, 36, p => { p.ball(15, 26, 9, 8, '#e8f1ff', .2); p.ball(15, 13, 7, 7, '#e8f1ff', .3); p.rect(9, 5, 12, 2, '#3a3458').rect(11, 1, 8, 5, '#4a4470'); p.rect(12, 11, 2, 2, '#241628').rect(17, 11, 2, 2, '#241628'); p.poly([[14, 14], [8, 16], [14, 16]], '#ff9a4a'); p.rect(9, 19, 12, 3, '#ff6f96').rect(10, 21, 3, 5, '#e0557c'); p.dot(15, 25, '#3a3458').dot(15, 29, '#3a3458'); }, true);
const crabArt = f => art('crab' + f, 34, 22, p => { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.rect(17 + s * (7 + i * 2) - 1, 14 + i, 2, 5 - i + (f && i % 2 ? -1 : 0), '#c0444e'); p.ball(17 + s * 12, 7 + (f ? s : -s), 3.6, 3.4, '#f0705e', .2); p.rect(17 + s * 12 - 1, 3 + (f ? s : -s), 2, 3, '#8a2f44'); } p.ball(17, 13, 9, 6, '#f0705e', .1); for (const s of [-1, 1]) { p.rect(17 + s * 3 - 1, 4, 2, 5, '#c0444e'); p.ball(17 + s * 3, 4, 2.2, 2.2, '#fff', .6); p.rect(16 + s * 3, 4, 2, 2, '#241628'); } p.rect(15, 14, 4, 1, '#8a2f44'); }, true);
const castleArt = () => art('castle', 32, 36, p => { p.rect(5, 16, 22, 18, '#d8ac68').rect(5, 16, 7, 18, '#ecc888').rect(22, 16, 5, 18, '#b88a4c'); for (const x of [4, 12, 21]) p.rect(x, 12, 6, 5, '#ecc888'); p.rect(12, 6, 8, 12, '#e2b878').rect(12, 6, 3, 12, '#f0d098'); p.rect(15, 0, 1, 7, '#8a5a3c').poly([[16, 0], [23, 2], [16, 5]], '#ff6f96'); p.flat(16, 29, 3.6, 6, '#7a5238'); p.rect(8, 21, 3, 3, '#8a6040').rect(21, 21, 3, 3, '#8a6040'); }, true);
const grumpArt = () => art('grump', 34, 24, p => { p.ball(9, 15, 7, 6, '#8d84b8'); p.ball(25, 15, 7, 6, '#8d84b8'); p.ball(17, 11, 9, 8.5, '#9d94c8', .1); p.ball(17, 17, 13, 4.5, '#8d84b8'); p.rect(12, 8, 4, 1, '#2a1a40').rect(19, 8, 4, 1, '#2a1a40').rect(13, 10, 2, 3, '#2a1a40').rect(20, 10, 2, 3, '#2a1a40').rect(15, 16, 5, 1, '#2a1a40').dot(14, 17, '#2a1a40').dot(20, 17, '#2a1a40'); }, true);
const gemArt = () => art('gemrock', 28, 36, p => { for (const [x, w, h, c] of [[8, 5, 18, '#7fd0ff'], [20, 5, 15, '#ff9cd8'], [14, 6, 30, '#c79bff']]) { const r = ramp(c); p.poly([[x, 34 - h], [x + w, 40 - h], [x + w * .7, 34], [x - w * .7, 34], [x - w, 40 - h]], r[2]).poly([[x, 34 - h], [x + w, 40 - h], [x + w * .7, 34], [x, 34]], r[1]).rect(x - w * .6, 41 - h, 1, h - 12, r[4]); } }, true);
const LOW = [logArt, logArt, logArt, snowballArt, () => crabArt(Math.floor(T * 7) % 2), grumpArt], TALL = [stumpArt, stumpArt, stumpArt, snowmanArt, castleArt, gemArt], BITS = [['#8a5a3c', '#d8a878'], ['#8a5a3c', '#d8a878'], ['#8a5a3c', '#d8a878'], ['#ffffff', '#a8c0e4'], ['#ecc888', '#b88a4c'], ['#c4b8f0', '#8d84b8']];
const denArt = () => art('den', 116, 92, p => { p.ball(58, 84, 54, 66, '#5a6a8c', -.2); p.ball(24, 90, 22, 26, '#4c5a7c'); p.ball(95, 90, 20, 22, '#4c5a7c'); p.ball(50, 22, 26, 7, '#5fae7c', .2); p.ball(78, 32, 16, 6, '#5fae7c'); p.flat(58, 92, 32, 48, '#33304e'); p.flat(58, 92, 27, 42, '#ffb45e'); p.flat(58, 92, 19, 31, '#ffe0a0'); for (const [x, y] of [[20, 66], [92, 62], [40, 34], [86, 48]]) p.rect(x, y, 7, 2, '#7f8fb4'); shroom(p, 16, 92, 12, '#e8504f'); shroom(p, 104, 92, 9, '#3fd8c2'); }, true);

/* ───────── Night friends: two live in every place ───────── */
const face = (p, x, y, g = 4) => { p.rect(x - g, y, 2, 3, '#241628').dot(x - g, y, '#fff').rect(x + g - 1, y, 2, 3, '#241628').dot(x + g - 1, y, '#fff'); };
const wool = (p, x, y, c) => { for (let i = 0; i < 9; i++) p.ball(x + Math.cos(i / 9 * TAU) * 8, y + Math.sin(i / 9 * TAU) * 5, 4, 4, c, .3); p.ball(x, y, 9, 6, c, .4); };
const friend = (key, paint) => () => art('pal' + key, 32, 32, paint, true), small = (animal, fur, scarf) => () => mini({ animal, fur, scarf }, 'front');
const PALS = [
  ['Sleepy hedgehog', 'Zzz... oh, hi!', friend('hog', p => { for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI * .85; p.poly([[17 + Math.cos(a) * 8, 21 + Math.sin(a) * 6], [17 + Math.cos(a) * 14, 21 + Math.sin(a) * 13], [17 + Math.cos(a + .35) * 8, 21 + Math.sin(a + .35) * 6]], '#6f4c44'); } p.ball(17, 21, 11, 8.5, '#8a6054'); p.ball(9, 23, 6.5, 5, '#f0d0a8', .3); p.rect(2, 22, 3, 2, '#3a2a3c').rect(7, 21, 3, 1, '#3a2a3c'); p.ball(11, 29, 2.4, 1.6, '#c99a78'); p.ball(22, 29, 2.4, 1.6, '#c99a78'); })],
  ['Lantern fox', 'This way!', small('fox', '#f0843c', '#ffcf5e')],
  ['Glow moth', 'Follow the light!', friend('moth', p => { for (const s of [-1, 1]) { p.ball(16 + s * 8, 11, 7, 7, '#9fe8c8', .3); p.ball(16 + s * 6, 21, 5, 5.5, '#7fd0d8', .3); p.flat(16 + s * 9, 11, 2.6, 2.6, '#fff6c0'); p.rect(16 + s * 3 - 1, 2, 1, 5, '#e8e0f4'); } p.ball(16, 16, 4, 9, '#f4ead8', .3); face(p, 16, 10, 2); })],
  ['Aurora deer', 'Pretty sky, right?', small('deer', '#6cc8b8', '#c77dff')],
  ['Morning bunny', 'Good morning!', small('bunny', '#f5dfb8', '#ff8fb8')],
  ['Early bird', 'I got up first!', friend('bird', p => { p.poly([[24, 20], [31, 15], [30, 23]], '#d8803c'); p.ball(16, 20, 9.5, 9, '#f0a04c'); p.ball(14, 12, 7, 6.5, '#f0a04c', .1); p.flat(13, 22, 6, 6, '#fff0c8'); p.ball(21, 20, 4, 5.5, '#d8803c'); p.poly([[8, 12], [2, 14], [8, 16]], '#ffd84f'); p.rect(10, 9, 2, 3, '#241628').dot(10, 9, '#fff'); p.rect(12, 28, 1, 3, '#c97b28').rect(18, 28, 1, 3, '#c97b28'); })],
  ['Penguin on holiday', 'Brrr-illiant!', friend('peng', p => { p.ball(16, 18, 10, 12, '#3f4a78'); p.flat(16, 21, 7, 9, '#f6f8ff'); p.flat(16, 12, 7, 5, '#f6f8ff'); for (const s of [-1, 1]) { p.ball(16 + s * 10, 19, 2.6, 7, '#35406c'); p.ball(16 + s * 4.5, 29.5, 3.4, 1.8, '#ffb03a'); } face(p, 16, 10, 4); p.poly([[13, 14], [19, 14], [16, 18]], '#ffb03a'); p.rect(8, 18, 16, 3, '#ff6f96'); })],
  ['Snow cat', 'My paws are cold!', small('cat', '#f4f0f6', '#4f9cff')],
  ['Baby seal', 'Arf arf!', friend('seal', p => { p.ball(18, 23, 12, 6.5, '#a9b8d4'); p.poly([[27, 22], [32, 16], [32, 26]], '#8f9fc0'); p.ball(11, 16, 8.5, 8, '#b8c6e0', .1); p.ball(9, 19, 4.5, 3, '#eef3ff', .5); p.rect(8, 16, 3, 2, '#241628'); face(p, 10, 12, 4); p.ball(16, 28, 4.5, 2, '#8f9fc0'); })],
  ['Slow turtle', 'Wait... for... me!', friend('turt', p => { p.ball(9, 28, 3, 2.4, '#6fae6c'); p.ball(23, 28, 3, 2.4, '#6fae6c'); p.ball(17, 20, 11, 8, '#4f8a78'); p.rect(6, 24, 22, 3, '#8fcf9c'); for (const [x, y] of [[12, 18], [18, 15], [23, 20], [17, 21]]) p.flat(x, y, 2.4, 2, '#7fc4a0'); p.ball(5, 18, 5, 5, '#8fcf8c', .2); p.rect(3, 16, 2, 3, '#241628').dot(3, 16, '#fff'); })],
  ['Cloud sheep', 'Baa-loon!', friend('sheep', p => { p.rect(11, 26, 2, 5, '#4a4060').rect(20, 26, 2, 5, '#4a4060'); wool(p, 17, 19, '#f6f0ff'); p.ball(10, 17, 5.5, 6, '#5f5478', .1); face(p, 10, 15, 3); wool(p, 11, 9, '#f6f0ff'); })],
  ['Stargazer bear', 'I counted 9 stars!', small('bear', '#7a5cae', '#ffd84f')],
];
const met = i => !!num(listOf('pals')[i], 0, 1, 0);

/* ───────── The den shop: things that really help on a run ───────── */
const HELPERS = [
  { id: 'magnet', icon: 'moon', name: 'Moon magnet', costs: [60, 150], note: 'Moons float over to you.' },
  { id: 'heart', icon: 'heart', name: 'Warm blanket', costs: [120], note: 'Start every run with one more heart.' },
  { id: 'glow', icon: 'star', name: 'Brighter shield', costs: [70, 140], note: 'Moon shields last 3 seconds longer.' },
  { id: 'glide', icon: 'feather', name: 'Feather paws', costs: [90], note: 'Keep holding after you jump to float down slowly.' },
  { id: 'lucky', icon: 'nature', name: 'Lucky clover', costs: [130], note: 'Golden moons come twice as often.' },
];
ICONS.den = p => { p.ball(10, 15, 9, 11, '#6a7a9c'); p.rect(0, 19, 21, 3, '#4fae6c'); p.flat(10, 19, 5, 7, '#33304e'); p.flat(10, 19, 3.6, 5, '#ffc86e'); };

const game = {
  id: 'moonlight-run', title: 'Moonlight Run', about: 'Race through the forest at night. Jump the logs and grab the moons!',
  how: 'Tap or press Space to jump. Do it again in the air for a double jump. A glowing golden moon gives you a shield.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Run as far as you can and grab the moons.'],
    ['Controls', 'Tap or press Space to jump. Do it again in the air for a double jump.'],
    ['Hearts', 'Every bump costs a heart. The run ends when they are gone.'],
    ['Golden moon', 'A glowing golden moon gives you a shield for a little while.'],
    ['Good to know', 'Trails have an end. Win stars for getting home, finding enough moons and never bumping. Moon stroll is calm, with no hearts to lose.'],
  ],
  modes: [{ id: 'play', label: 'Play', note: 'Run as far as you can' }, { id: 'trail', label: 'Trails', get note() { return trailName(myTrail()); } }, { id: 'stroll', label: 'Moon stroll', note: 'Calm. No hearts to lose' }],
  get menu() {
    const next = Kit.state === 'over' && S.home && S.trail != null && S.trail < TRAILS - 1 ? [{ label: 'Next trail', go: () => { D().trail = S.trail + 1; Kit.put(); Kit.play('trail'); } }] : [];
    return [...next, { label: 'Trail map', go: trailPage }, { label: 'My wolf', go: wolfPage }, { label: 'Den shop', go: shopPage }, { label: 'Friends', go: friendPage }];
  },
  bestText: (b, id) => id === 'trail' ? b + ' of ' + TRAILS * 3 + ' stars' : id === 'stroll' ? b + ' moons' : b + ' points',
  result: () => S.trail != null ? allStars() : S.stroll ? S.moons : Kit.score,
  colors: { deep: '#12123a', panel: '#1e1c50', line: '#4a479a', accent: '#ffe28a' }, place: 'forest', music: SONG,
  icon(p) { sky(p, ['#1d1c55', '#6a4a92'], 0, 42, 42); bigMoon(p, 21, 17, 13); pine(p, 5, 40, 26, '#2c4a5e'); pine(p, 38, 40, 22, '#2c4a5e'); p.rect(0, 36, 42, 6, '#2f6a58'); p.g.drawImage(wolfRun(0, 1), 0, 8, 58, 40, 0, 9, 42, 29); },

  /* ───────── Getting ready ───────── */
  init(mode) {
    tidy(); const trail = mode === 'trail' ? myTrail() : null, stroll = mode === 'stroll', open = PLACES.map((o, i) => i).filter(placeOpen), route = trail != null ? [placeOf(trail)] : open;
    S = { x: 0, y: 0, vy: 0, jumps: 0, things: [], next: 1.4, speed: 150, hearts: 3 + (up('heart') ? 1 : 0), safe: 0, shield: 0, moons: 0, streak: 0, place: route[0], fade: 1,
      route, leg: stroll ? 12000 / route.length : 5000, trail, stroll, len: trail != null ? trailLen(trail) : stroll ? 12000 : 0, r: trail != null ? seeded(trail * 77 + 5) : Math.random,
      top: trail != null ? 185 + trail * 9 : stroll ? 165 : 330, bumps: 0, pal: trail != null ? trailLen(trail) * .5 : 2200, told: {}, tip: null, look: myLook(), help: runs() < 3, sneeze: 0, start: 0 };
    Sound.song = PLACES[S.place].song;
  },
  stats() {
    const list = [S.len ? ['flag', Math.min(S.len / 40, Math.floor(S.x / 40)) + ' of ' + S.len / 40 + ' m'] : ['flag', Kit.score + ' points'], ['moon', S.trail != null ? S.moons + ' of ' + trailMoons(S.trail) : S.moons]];
    return S.stroll ? list : [...list, ['heart', S.hearts]];
  },
  ground: () => H - (tall() ? 120 : 48),
  tell(k, s) { if (!S.help || S.told[k]) return; S.told[k] = true; S.tip = { s, t: 2.6 }; },   // hints for the first three runs only
  act() { if (S.home) return; if (S.jumps < 2) { S.vy = S.jumps ? -265 : -310; Sound.fx('jump', S.jumps); Kit.burst(80, this.ground() - S.y, 6, ['#cfd6ff', '#8f9bd0'], { v: 30, g: 60 }); S.jumps++; } },
  key(k) { if (k === 'ArrowUp') this.act(); },

  /* ───────── One tiny moment of running ───────── */
  step(dt) {
    S.start += dt; S.speed = Math.min(S.top, S.speed + dt * (S.stroll ? 1 : 2.6)); const v = S.speed * (tall() ? .8 : 1); S.x += v * dt; S.safe -= dt; S.shield = Math.max(0, S.shield - dt); S.fade = Math.min(1, S.fade + dt / 3);
    S.vy += 820 * dt; if (S.vy > 95 && up('glide') && (Kit.mouse.down || Kit.held[' '] || Kit.held.Enter || Kit.held.ArrowUp)) S.vy = 95;
    S.y -= S.vy * dt; if (S.y <= 0) { if (S.jumps) Sound.fx('land'); S.y = 0; S.vy = 0; S.jumps = 0; }
    if (S.tip && (S.tip.t -= dt) <= 0) S.tip = null; if (S.say && (S.say.t -= dt) <= 0) S.say = null;
    const place = S.route[Math.floor(S.x / S.leg) % S.route.length]; if (place !== S.place && !(S.len && S.x > S.len - 200)) { S.old = S.place; S.place = place; S.fade = 0; Kit.float(W / 2, 70, PLACES[place].name, '#fff'); Sound.fx('good'); Sound.song = PLACES[place].song; }
    const R = S.r, roll = n => Math.floor(R() * n), room = !S.len || S.x < S.len - W - 220;     // no more logs right in front of the den
    if ((S.next -= dt) < 0 && room) {
      S.next = Math.max(.95, 1.45 - S.speed / 700) + R() * .8 + (S.stroll ? .4 : 0); const X = W + 30, k = S.x < 900 ? 0 : roll(10), p = S.place, extra = p === 3 ? 28 : p === 4 ? 16 : 0;
      if (k < 5) S.things.push({ k: 'log', p, v: extra, x: X, y: 0, w: 22, h: 15 }); else if (k < 8) S.things.push({ k: 'stump', p, x: X, y: 0, w: 17, h: 27 }); else S.things.push({ k: 'owl', p, x: X, y: 46, w: 20, h: 16 });
      const under = k >= 8; if (roll(4)) for (let i = 0; i < 4; i++) S.things.push({ k: 'moon', x: X - 36 + i * 26, y: under ? 6 : 42 + Math.sin((i + .5) / 4 * Math.PI) * 22, w: 16, h: 16 });
      if (S.x > 2500 && !roll(up('lucky') ? 4 : 9)) S.things.push({ k: 'gold', x: X + 90, y: 74, w: 20, h: 20 });
      if (S.trail == null && S.x > 1500 && !S.sneeze && !rand(70)) S.sneeze = .01;               // the rare surprise
    }
    if (S.x > S.pal && S.next > .55 && S.next < .8 && room) { S.pal = S.trail != null ? 1e9 : S.x + (S.stroll ? 2400 : 3600) + rand(1800); const a = S.place * 2, i = S.trail != null ? S.trail : met(a) === met(a + 1) ? a + rand(2) : rand(4) ? a + (met(a) ? 1 : 0) : a + rand(2); S.things.push({ k: 'pal', i, x: W + 30, y: 0, w: 26, h: 90 }); }
    if (S.sneeze) this.sneezing(dt);
    const me = { x: 64, y: S.y + 2, w: 34, h: 20 }, pull = [0, 62, 105][up('magnet')];
    for (const o of S.things) {
      o.x -= (v + (o.v || 0)) * dt;
      if (pull && o.k === 'moon' && !o.gone) { const dx = me.x + 12 - o.x, dy = me.y + 2 - o.y, d = Math.hypot(dx, dy); if (d < pull && d > 1) { o.x += dx / d * 230 * dt; o.y += dy / d * 230 * dt; } }
      if (S.help && o.x < 250 && o.x > 150) { if (o.k === 'log') this.tell('log', tall() ? 'Tap to jump!' : 'Tap or press Space to jump!'); if (o.k === 'stump') this.tell('stump', 'Tall one! Jump twice!'); if (o.k === 'owl') this.tell('owl', 'Owl! Stay on the ground.'); if (o.k === 'gold') this.tell('gold', 'Golden moon! Jump for it!'); }
      if (o.gone || !(me.x < o.x + o.w && me.x + me.w > o.x && me.y < o.y + o.h && me.y + me.h > o.y)) continue; const Y = this.ground() - o.y - 8, bad = o.k === 'log' || o.k === 'stump' || o.k === 'owl';
      if (o.k === 'pal') { if (!o.hi) this.hello(o); }
      else if (o.k === 'moon') { o.gone = true; S.moons++; D().coins = coins() + 1; Kit.put(); S.streak = Math.min(8, S.streak + 1); Kit.score += 10; Sound.fx('coin', S.streak); Kit.burst(o.x + 8, Y, 7, ['#ffe28a', '#fff6d0']); }
      else if (o.k === 'gold') { o.gone = true; S.shield = 7 + up('glow') * 3; Kit.score += 50; Sound.fx('gem'); Kit.float(o.x, Y, 'Moon shield!'); Kit.burst(o.x + 8, Y, 24, ['#ffd84f', '#fff'], { v: 110 }); }
      else if (bad && S.shield > 0) { o.gone = true; Kit.score += 20; Sound.fx('dig'); Kit.float(o.x, Y, S.trail != null || S.stroll ? 'Poof!' : '+20'); Kit.burst(o.x + 8, Y, 18, [...BITS[o.p], '#ffe28a'], { v: 120 }); }
      else if (bad && S.stroll) { o.gone = true; S.vy = -170; S.jumps = Math.max(1, S.jumps); Sound.fx('plop'); Kit.float(o.x, Y - 10, 'Boop!', '#fff'); Kit.burst(o.x + 8, Y, 14, BITS[o.p], { v: 90 }); }
      else if (bad && S.safe <= 0) { S.hearts--; S.bumps++; S.safe = 1.6; S.streak = 0; Kit.shake = 8; Sound.fx('bad'); Kit.burst(84, this.ground() - S.y - 14, 14, ['#ff6f96', '#ffd0dc']); if (!S.hearts) { Kit.score += Math.floor(S.x / 100); this.count(); return Kit.over(S.trail != null ? 'So close! Try again?' : 'What a run!'); } }
    }
    S.things = S.things.filter(o => !o.gone && o.x > -40); if (S.shield && Math.random() < .3) Kit.burst(70, this.ground() - S.y - 14, 1, ['#ffe28a'], { v: 20, g: 0 });
    const sp = worn('spark')[2]; if (sp && !S.y && Math.random() < dt * 14) Kit.burst(66, this.ground() - 2, 1, sp, { v: 26, up: 24, g: 40, s: 2 });
    if (S.len && S.x >= S.len - 46) this.arrive();
  },
  count() { D().runs = runs() + 1; D().far = num(D().far, 0, 1e12, 0) + Math.floor(S.x / 40); Kit.put(); },
  hello(o) {
    o.hi = 1; const i = o.i, first = !met(i), n = first ? 15 : 5; D().pals = PALS.map((q, j) => met(j) || j === i ? 1 : 0); D().coins = coins() + n; Kit.put(); Sound.fx('pick'); Sound.fx(i === 7 ? 'meow' : 'yip');
    S.say = { s: PALS[i][1], o, t: 2.2 }; Kit.float(150, this.ground() - 82, (first ? 'New friend! +' : '+') + n + ' moons'); Kit.burst(o.x + 13, this.ground() - 30, 12, ['#ff8fb8', '#ffd0e4'], { v: 60, up: 40 });
  },
  // Ah... ah... ACHOO! The moon sneezes out lots of little moons.
  sneezing(dt) {
    const was = S.sneeze; S.sneeze += dt; if (was < 1.7) S.next = Math.max(S.next, 1.2);
    if (was < 1.7 && S.sneeze >= 1.7) {
      D().sneezes = num(D().sneezes, 0, 1e9, 0) + 1; Kit.put(); noise('achoo'); Kit.shake = 6; const [x, y] = this.moonAt(S.place); Kit.burst(x, y + 6, 50, ['#ffe28a', '#fff6d0', '#ffd84f'], { v: 150, life: 1.2 }); S.next = 3.6;
      for (let i = 0; i < 18; i++) S.things.push({ k: 'moon', x: W + 60 + i * 22, y: 12 + Math.abs(Math.sin(i * .35)) * 46, w: 16, h: 16 });
    }
    if (S.sneeze > 4) S.sneeze = 0;
  },
  // Home at last! Works out the stars for a trail.
  arrive() {
    S.home = .01; S.tip = null; this.count(); S.got = 0; S.news = '';
    if (S.trail != null) {
      const i = S.trail, before = marks(i), news = 1 | (S.moons >= trailMoons(i) ? 2 : 0) | (S.bumps ? 0 : 4), was = trailOpen(Math.min(TRAILS - 1, i + 1)); S.got = news;
      const list = Array.from({ length: TRAILS }, (q, j) => marks(j)); list[i] = before | news; D().trails = list; const n = (starsOf(list[i]) - starsOf(before)) * 10; S.gift = n; D().coins = coins() + n;
      if (!was && i < TRAILS - 1) S.news = i % 2 && placeOf(i + 1) > 2 ? PLACES[placeOf(i + 1)].name + ' is open! It is in Play now, too.' : trailName(i + 1) + ' is open!'; Kit.put();
    }
    setTimeout(() => Sound.fx('howl'), 900); Kit.over('Home sweet den!', true);
  },
  after(dt) { if (!S.home) return; S.home += dt; S.y = Math.max(0, S.y - 160 * dt); if (S.x < S.len) S.x = Math.min(S.len, S.x + 70 * dt); else if (!S.in) { S.in = true; Kit.burst(80, this.ground() - 24, 16, ['#ff8fb8', '#ffe28a'], { v: 60, up: 50 }); } },
  overNote() {
    const far = Math.floor(S.x / 40);
    if (S.trail == null) return S.stroll ? wolfName() + ' is all cozy in ' + denName() + '.' : 'You ran ' + far + ' meters and caught ' + S.moons + ' moons.';
    if (!S.home) return 'You got ' + Math.floor(S.x / S.len * 100) + '% of the way home. You keep your ' + S.moons + ' moons.';
    const row = (bit, s) => el('span', { className: S.got & bit ? '' : 'dim' }, pic(icon('star'), 24), s);
    return el('span', { className: 'goals' }, row(1, 'Got home to ' + denName()), row(2, 'Moons: ' + S.moons + ' of ' + trailMoons(S.trail)), row(4, S.bumps ? 'Bumps: ' + S.bumps + '. Try for none!' : 'No bumps at all!'), S.gift ? el('span', {}, '+' + S.gift + ' moons for new stars') : '', S.news ? el('span', {}, S.news) : '');
  },

  /* ───────── Painting ───────── */
  moonAt(i) { return i === 2 ? [W * .72, this.ground() - 46, 30] : [W * .78, 52, 22]; },
  scene(i) {
    const P = PLACES[i], [mx, my, mr] = this.moonAt(i);
    G.drawImage(art('sky' + i, W, H, (p, r) => { sky(p, P.sky); if (i !== 2) stars(p, r, i === 5 ? 200 : 130, H * .7); if (i === 2) { p.ball(mx, my, mr, mr, '#ffd890', .8); } else bigMoon(p, mx, my, mr); if (i === 5) { p.ball(W * .2, 60, 10, 10, '#ff9c8c'); p.flat(W * .2, 60, 18, 2, '#ffd8a8'); p.ball(W * .48, 34, 5, 5, '#8fd0ff'); } }), 0, 0);
    if (i === 1) for (let k = 0; k < 3; k++) for (let x = 0; x < W; x += 3) { const y = 46 + k * 20 + Math.sin(x / 40 + T * .5 + k) * 14 + Math.sin(x / 17 - T * .3) * 5; G.globalAlpha *= .16; box(x, y, 3, 34 + Math.sin(x / 23 + T) * 12, ['#7dffc0', '#6fe0ff', '#c79bff'][k]); G.globalAlpha /= .16; }
    if (S.sneeze && i === S.place) {             // the moon's funny sneezing face
      const s = S.sneeze, up2 = s < 1.7 ? -Math.sin(s * 7) * 2 * (CALM ? 0 : 1) : 3, k = mr / 22, eye = '#6b4a5a';
      for (const d of [-1, 1]) { box(mx + d * 8 * k - 3, my - 3 + up2, 6, 2, eye); if (s < 1.7) box(mx + d * 8 * k - 3 + (d < 0 ? 4 : 0), my - 5 + up2, 2, 2, eye); }
      box(mx - 2, my + 2 + up2, 4, 3, '#f0a0a0'); const m = s < 1.7 ? 3 + s * 2 : 3; box(mx - m / 2 - 1, my + 8 + up2, m + 2, m, eye);
    }
  },
  // Faraway scenery, painted once for each place
  hills(i, hue) {
    if (i === 4) return layer('sea', 480, 120, (p, r) => { const q = ramp('#3f64b4'); p.rect(0, 52, 480, 68, q[2]).rect(0, 52, 480, 2, q[4]); for (let k = 0; k < 90; k++) { const y = 55 + r() * 62; p.rect(r() * 480, y, 4 + (y - 50) * .25, 1, q[r() < .5 ? 3 : 1]); } p.ball(110, 54, 44, 14, '#35508c'); p.rect(60, 54, 100, 14, q[2]); });
    if (i === 5) return layer('bank0', 480, 120, (p, r) => { for (let k = 0; k < 15; k++) p.ball(k * 32 + 10, 82 + r() * 16, 30, 24 + r() * 10, hue); p.rect(0, 92, 480, 28, ramp(hue)[1]); });
    return layer('hills' + i, 480, 120, p => { const r = ramp(hue); for (const [a, b, c] of [[60, 70, 90], [200, 95, 120], [340, 60, 100], [430, 80, 70]]) { p.poly([[a - c, 120], [a, 120 - b], [a + c, 120]], r[2]).poly([[a, 120 - b], [a + c, 120], [a + 12, 120]], r[1]); if (i === 3) p.poly([[a, 120 - b], [a + c * .34, 120 - b * .66], [a + c * .14, 120 - b * .72], [a, 120 - b * .6], [a - c * .16, 120 - b * .72], [a - c * .34, 120 - b * .66]], '#f4f9ff'); } });
  },
  trees(i, hue, near) {
    const w = near ? 640 : 480, h = near ? 180 : 130, n = near ? 9 : 17;
    return layer((near ? 'near' : 'far') + i, w, h, (p, r) => {
      if (i === 5) { for (let k = 0; k < (near ? 7 : 9); k++) { const x = k * w / (near ? 7 : 9) + r() * 20, y = h - (near ? 18 : 26) - r() * 20, s = near ? 1.25 : .8; for (const [a, b, c] of [[-22, 4, 14], [0, -6, 19], [22, 3, 15], [-8, 8, 20], [12, 9, 20]]) p.ball(x + a * s, y + b * s, c * s, c * .8 * s, hue, .1); } if (near) for (const x of [150, 470]) { p.ball(x, 46, 26, 8, '#7a5a8c'); p.ball(x, 40, 28, 6, '#8fd0b0', .2); pine(p, x + 4, 40, 34, '#4f8a88'); } return; }
      if (i === 4) { for (let k = 0; k < (near ? 5 : 8); k++) palm(p, r, k * w / (near ? 5 : 8) + 30 + r() * 24, h, (near ? 100 : 62) + r() * 34, hue, near ? 1 : .65); return; }
      for (let k = 0; k < n; k++) near ? pine(p, k * 71 + r() * 30, 180, 110 + r() * 60, hue, i === 3) : pine(p, k * 28 + r() * 14, 130, 62 + r() * 34, hue, i === 3);
    });
  },
  land(i) {
    const P = PLACES[i]; return layer('ground' + i, 480, 130, (p, r) => {
      const q = ramp(P.land); p.rect(0, 0, 480, 130, q[i === 3 || i === 5 ? 2 : 1]).rect(0, 0, 480, 5, q[i > 2 ? 4 : 3]).rect(0, 5, 480, 4, q[i > 2 ? 3 : 2]);
      for (let k = 0; k < 70; k++) p.rect(r() * 480, 12 + r() * 110, 3 + r() * 8, 2, q[r() < .5 ? i > 2 ? 1 : 0 : i > 2 ? 3 : 2]);
      if (i === 5) { for (let k = 0; k < 24; k++) p.ball(k * 20 + 5, 4 + r() * 3, 13, 7, '#f0e4ff', .3); for (let k = 0; k < 16; k++) p.ball(r() * 480, 30 + r() * 90, 16, 7, '#e4d4f8', .2); return; }
      if (i === 4) { for (let k = 0; k < 9; k++) { const x = k * 53 + r() * 24, y = 18 + r() * 14; if (k % 3) { p.ball(x, y, 4, 3.4, k % 2 ? '#ffb0b8' : '#fff0dc', .4); p.rect(x - 1, y - 2, 1, 5, '#d88a94'); } else petals(p, x, y, 5, 3, 2, '#ff9a5c', '#ffc88a'); } return; }
      if (i === 3) { for (let k = 0; k < 60; k++) p.dot(r() * 480, 10 + r() * 40, '#ffffff'); for (let k = 0; k < 6; k++) p.ball(k * 82 + r() * 30, 3, 15, 5, '#f6faff', .4); return; }
      grass(p, r, 3, 480, 130, P.grass); for (let k = 0; k < 5; k++) shroom(p, k * 97 + 20 + r() * 30, 26 + r() * 12, 8, ['#3fd8c2', '#e8504f'][k % 2]);
    });
  },
  draw() {
    const g = this.ground(), title = Kit.state === 'title' || Kit.state === 'popup', x = title ? T * 60 : S.x, i = S.place, hue = PLACES[i].hue;
    if (S.fade < 1 && S.old != null) { this.scene(S.old); G.globalAlpha = S.fade; } this.scene(i); G.globalAlpha = 1;
    scroll(this.hills(i, hue[0]), x * .1, g - 116);
    if (i === 4) for (let k = 0; k < 16; k++) { G.globalAlpha = .55; const w = 6 + (k * 7) % 22 + Math.sin(T * 2 + k) * 4; box(W * .78 - w / 2 + Math.sin(T + k * 2) * 3, g - 62 + k * 4, w, 1, '#ffedb8'); G.globalAlpha = 1; }   // moonlight on the sea
    scroll(this.trees(i, hue[1], false), x * .25, g - 128); scroll(this.trees(i, hue[2], true), x * .5, g - 178);
    if (i === 3) for (let k = 0; k < 40; k++) box((k * 73 - x * .4 + Math.sin(T + k) * 9 + T * 8 + 1e6) % W, (k * 47 + T * (18 + k % 3 * 9)) % g, 1 + k % 2, 1 + k % 2, '#ffffff');
    else for (let k = 0; k < 9; k++) { const fx = ((k * 97 - x * .7) % (W + 40) + W + 40) % (W + 40) - 20, fy = g - 24 - (k * 37) % 80 + Math.sin(T * 1.3 + k) * 8; glow(fx, fy, 9, i === 5 ? '#ffd0f0' : '#d8ff8a', .3 + Math.sin(T * 3 + k * 2) * .3); }
    scroll(this.land(i), x, g - 2);
    const dx = S.len ? S.len - S.x + 80 : 1e9; if (dx < W + 80) { glow(dx, g - 22, 70, '#ffb45e', .5); G.drawImage(denArt(), Math.round(dx - 58), g - 90); label(denName(), dx, g - 100, '#ffe28a'); }
    for (const o of S.things) {
      const Y = g - o.y; if (o.k === 'log') spr(LOW[o.p](), o.x + 11, Y - (o.p === 3 ? 9 : 7), { rot: o.p === 3 ? -(W - o.x) / 11 : 0 }); else if (o.k === 'stump') spr(TALL[o.p](), o.x + 9, Y - 14); else if (o.k === 'owl') { glow(o.x + 10, Y - 8, 26, '#c9a0ff', .4); spr(owlArt(Math.floor(T * 6) % 2), o.x + 10, Y - 8 + Math.sin(T * 5) * 2); }
      else if (o.k === 'pal') { glow(o.x + 13, Y - 14, 34, '#ffd890', .5); spr(PALS[o.i][2](), o.x + 13, Y - 15 - (o.hi ? Math.abs(Math.sin(T * 9)) * 6 : 0)); if (!o.hi) spr(icon('heart'), o.x + 13, Y - 44 + Math.sin(T * 4) * 2, { s: .7 }); }
      else { const b = Math.sin(T * 4 + o.x / 30) * 2, big = o.k === 'gold'; glow(o.x + 8, Y - 8 + b, big ? 34 : 18, '#ffe28a', big ? .9 : .6); spr(icon('moon'), o.x + 8, Y - 8 + b, { s: big ? 1.5 : 1 }); }
    }
    if (S.shield > 0 && (S.shield > 1.5 || Math.floor(T * 8) % 2)) glow(82, g - S.y - 15, 44, '#ffe28a', .8);
    if (!S.in) {
      G.globalAlpha = .35; box(62, g - 1, Math.max(12, 38 - S.y / 4), 3, '#0a1428'); G.globalAlpha = 1; const hurt = S.safe > 0 && Kit.state === 'play';
      if (!hurt || CALM || Math.floor(T * 12) % 2 === 0) spr(wolfRun(S.y > 0 ? 0 : Math.floor(x / 14) % 6, S.y > 0 ? 1 : 0, S.look), 80, g - S.y - 15, { rot: S.y > 0 ? clamp(S.vy / 1500, -.22, .22) : 0, a: hurt && CALM ? .6 : 1 });
    } else for (let k = 0; k < 3; k++) label('z', 92 + k * 9, g - 40 - k * 11 + Math.sin(T * 2 + k) * 2, '#fff', 8 + k * 2);
    if (Kit.state !== 'play') return;
    if (S.start < 2.4 && !S.y && !S.say) label(wolfName(), 80, g - 56, '#fff');
    if (S.start < 2.4 && S.trail != null) label(trailName(S.trail), W / 2, 70, '#ffe28a');
    if (S.say) label(S.say.s, clamp(S.say.o.x + 13, 90, W - 80), g - 60, '#fff');
    if (S.sneeze) { const [mx, my, mr] = this.moonAt(i), s = S.sneeze; label(s < .8 ? 'Ah...' : s < 1.7 ? 'Ah... ah...' : 'ACHOO!', clamp(mx, 60, W - 60), i === 2 ? my - mr - 12 : my + mr + 14, '#fff', s < 1.7 ? 8 : 14); }
    if (S.tip) { const w = S.tip.s.length * 8 + 20, y = tall() ? 118 : 92; G.globalAlpha = .8; box(W / 2 - w / 2, y - 11, w, 22, '#12123a'); G.globalAlpha = 1; label(S.tip.s, W / 2, y, '#ffe28a'); }
  },
};
function palm(p, r, x, y, h, color, s) {
  const q = ramp(color), lean = (r() - .5) * h * .3; for (let i = 0; i <= h; i++) { const k = i / h; p.rect(x + lean * k * k - 3 * s, y - i, 6 * s * (1.2 - k * .5), 1, i % 6 ? '#4a3f5c' : '#362e48'); }
  const X = x + lean, Y = y - h; for (const [a, b] of [[-1, .1], [-.8, -.5], [-.3, -.85], [.3, -.85], [.8, -.5], [1, .1]]) for (let i = 0; i < 34 * s; i++) { const t = i / (34 * s), w = Math.sin(t * Math.PI * .9 + .2) * 6 * s; p.rect(X + a * i, Y + b * i + t * t * 24 * s - w / 2, 2, w, q[a < 0 ? 3 : 1]).rect(X + a * i, Y + b * i + t * t * 24 * s, 1, 1, q[2]); }
  p.ball(X - 2 * s, Y + 3 * s, 3 * s, 3 * s, '#7a4f38'); p.ball(X + 4 * s, Y + 3 * s, 3 * s, 3 * s, '#7a4f38');
}
function noise(k) {                              // sounds that only this game has
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime;
  if (k === 'achoo') { Sound.tone('sound', 420, t, .16, .1, 'triangle', 620); Sound.hiss('sound', t + .14, .4, .22, 2600, .7); Sound.tone('sound', 700, t + .14, .3, .09, 'triangle', 220, true); }
}
// Throws away only the broken parts of a save, never good ones
function tidy() { if (Array.isArray(D().best)) D().best = {}; const b = D().best; for (const k of Object.keys(b)) if (!Number.isFinite(b[k])) delete b[k]; for (const k of ['up', 'wear']) if (D()[k] && typeof D()[k] !== 'object') delete D()[k]; }

/* ───────── Pages ───────── */
// Draws a page again without losing your spot on it
function again(page) { const m = $('menu'), y = m.scrollTop, i = [...m.querySelectorAll('button')].indexOf(document.activeElement); page(); m.scrollTop = y; const b = m.querySelectorAll('button')[i]; if (b && !b.disabled) b.focus({ preventScroll: true }); }
const spend = n => { if (coins() < n) return false; D().coins = coins() - n; Sound.fx('buy'); return true; };
const purse = () => el('p', {}, 'You have ' + coins() + ' moons. Catch more on any run!');
const starRow = m => el('span', { className: 'stars' }, ...[1, 2, 4].map(b => { const i = pic(icon('star'), 22); if (!(m & b)) i.className += ' dim'; return i; }));
const placePic = i => { const p = new Px(48, 48), P = PLACES[i]; sky(p, P.sky, 0, 48, 48); bigMoon(p, 34, 13, 7); p.g.imageSmoothingEnabled = false; const t = game.trees(i, P.hue[1], false); p.g.drawImage(t, 20, t.height - 92, 92, 92, 0, 0, 48, 48); p.rect(0, 40, 48, 8, P.land).rect(0, 40, 48, 2, P.grass); return p.c; };
function trailPage() {
  Kit.popup('Trail map', [el('p', {}, 'Run home to ' + denName() + '. Stars: get home, catch enough moons, no bumps. You have ' + allStars() + ' of ' + TRAILS * 3 + '.'),
    el('div', { className: 'list' }, ...Array.from({ length: TRAILS }, (q, i) => { const open = trailOpen(i);
      return el('div', { className: 'item' + (open ? '' : ' no') + (i === myTrail() ? ' on' : '') }, pic(open ? placePic(placeOf(i)) : icon('lock'), 48), el('div', {}, el('b', {}, trailName(i)), open ? starRow(marks(i)) : 'Finish ' + trailName(i - 1) + ' first.'),
        open ? el('button', { ariaLabel: 'Run ' + trailName(i), onclick: () => { D().trail = i; Kit.put(); Kit.play('trail'); } }, 'Run') : ''); }))]);
}
function wolfPage() {
  const L = myLook();
  const row = (k, title) => [el('h2', {}, title), el('div', { className: 'row' }, ...KINDS[k].map(o => {
    const have = !o[3] || owns(k + '-' + o[0]), on = worn(k)[0] === o[0], look = { ...L, [k]: k === 'hat' ? o[0] : o[2] };
    const im = k === 'spark' ? art('sp' + o[0], 44, 26, p => { const r = seeded(4); if (o[2]) for (let i = 0; i < 16; i++) p.rect(4 + r() * 36, 3 + r() * 20, 3, 3, o[2][i % o[2].length]); else p.g.drawImage(icon('pawprint'), 11, 2); }) : wolfRun(0, 1, look);
    return el('button', { className: 'swatch' + (on ? ' on' : ''), ariaPressed: String(on), disabled: !have && coins() < o[3], onclick: () => { if (!have) { if (!spend(o[3])) return; D().own = [...listOf('own'), k + '-' + o[0]]; } else Sound.fx('click'); D().wear = { ...(D().wear || {}), [k]: o[0] }; Kit.put(); S.look = myLook(); again(wolfPage); } }, pic(im, k === 'spark' ? 44 : 58), o[1], el('small', {}, on ? 'On' : have ? 'Yours' : o[3] + ' moons'));
  }))];
  const field = (title, k, or) => el('label', {}, title, el('input', { type: 'text', maxLength: 14, value: nameOf(k, ''), placeholder: or, autocomplete: 'off', spellcheck: false, onkeydown: e => e.stopPropagation(), oninput: e => { D()[k] = e.target.value.trim().slice(0, 14); Kit.put(); } }));
  Kit.popup('My wolf', [pic(wolfRun(2, 0, L), 145), purse(), el('div', { className: 'names' }, field('Wolf\'s name', 'wolf', 'Moonpaw'), field('Den\'s name', 'den', 'Moonbeam Den')), el('p', {}, 'Use a made-up name, not your real one.'), ...row('fur', 'Fur'), ...row('scarf', 'Scarf'), ...row('hat', 'Hats'), ...row('spark', 'Paw sparkles')]);
}
function shopPage() {
  Kit.popup('Den shop', [purse(), el('div', { className: 'list' }, ...HELPERS.map(o => { const n = Math.min(up(o.id), o.costs.length), full = n >= o.costs.length, cost = o.costs[n];
    return el('div', { className: 'item' + (n ? ' on' : '') }, pic(icon(o.icon), 44), el('div', {}, el('b', {}, o.name), o.note, o.costs.length > 1 && n ? el('div', {}, 'Level ' + n + ' of ' + o.costs.length) : ''),
      el('button', { disabled: full || coins() < cost, onclick: () => { if (!spend(cost)) return; D().up = { ...(D().up || {}), [o.id]: n + 1 }; Kit.put(); again(shopPage); } }, full ? 'Got it!' : cost + ' moons')); }))]);
}
function friendPage() {
  const n = PALS.filter((o, i) => met(i)).length, km = num(D().far, 0, 1e12, 0), a = num(D().sneezes, 0, 1e9, 0);
  Kit.popup('Night friends', [el('p', {}, 'You met ' + n + ' of ' + PALS.length + '. Run up to a friend with a heart to say hi!'),
    el('div', { className: 'list' }, ...PALS.map((o, i) => el('div', { className: 'item' + (met(i) ? '' : ' no') }, pic(o[2](), 56), el('div', {}, el('b', {}, met(i) ? o[0] : '???'), met(i) ? '"' + o[1] + '"' : placeOpen(placeOf(i)) ? 'Lives in: ' + PLACES[placeOf(i)].name : 'Lives somewhere new...')))),
    el('p', {}, wolfName() + ' has run ' + km + ' meters. ' + (a ? 'Moon sneezes seen: ' + a + '. Bless you!' : 'They say the moon can sneeze...'))]);
}
Kit.run(game);

// Coming back to the title after winning a trail lines up the next one
{ const toTitle = Kit.toTitle; Kit.toTitle = function () { if (S.home && S.trail != null && S.trail < TRAILS - 1) { D().trail = S.trail + 1; this.put(); } toTitle.call(this); }; }
