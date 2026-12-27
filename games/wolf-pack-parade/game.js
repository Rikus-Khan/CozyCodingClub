'use strict';
/* Wolf Pack Parade: lead your pack through the snow. Every star brings another wolf.
   Cozy and Classic go on as long as you can. Parades are 12 short journeys that end at a cozy den. */
const D = () => Kit.data;
const num = (v, lo, hi, or) => Number.isFinite(v) ? clamp(Math.floor(v), lo, hi) : or;   // so an old or odd save can't break anything
const listOf = k => Array.isArray(D()[k]) ? D()[k] : [];
const owns = id => listOf('own').includes(id);
const coins = () => num(D().coins, 0, 1e9, 0), earn = n => { D().coins = coins() + n; Kit.put(); };
const up = id => num((D().up || {})[id], 0, 3, 0);                     // how far a shop helper has been upgraded
const runs = () => num(D().runs, 0, 1e9, D().best && (D().best.cozy || D().best.classic) ? 3 : 0);   // players from before this update already know how to play
const packName = () => typeof D().pack === 'string' && D().pack.trim() ? D().pack.trim().slice(0, 14) : 'Snowdrift Pack';

/* ───────── Wolves ───────── */
const Q = 30, FURS2 = ['#8f97b5', '#f4f0f6', '#a0694a', '#e8a0ac', '#7f9bd8', '#4b4561', '#8fcbb0', '#f0a050', '#c79bff', '#f5dfb8'], SCARF = ['#ff5f7e', '#4f9cff', '#ffcf5e', '#5fc87a', '#c77dff'];
const NAMES2 = ['Stone wolf', 'Snowy wolf', 'Cocoa wolf', 'Blushing wolf', 'Rainy wolf', 'Midnight wolf', 'Minty wolf', 'Pumpkin wolf', 'Plum wolf', 'Honeycomb wolf'];
const look = i => ({ animal: 'wolf', fur: FURS2[i % 10], scarf: SCARF[i % 5] });
// Special wolves follow a pink star. Two live in every place.
const SPECIAL = [['Snowball wolf', '#ffffff', '#4f9cff', 'beanie'], ['Party wolf', '#ff9cc4', '#ffcf5e', 'party'], ['Mushroom wolf', '#b87c58', '#f4f0f6', 'shroom'], ['Leafy wolf', '#8fcb8a', '#a0694a', 'leaf'], ['Icicle wolf', '#9fe4f6', '#ffffff', 'ice'], ['Fishing wolf', '#6f8fc8', '#ffcf5e', 'rain'], ['Baker wolf', '#f5dfb8', '#ff5f7e', 'chef'], ['Lantern wolf', '#f6c46a', '#c0444e', 'bow'], ['Flower wolf', '#f4b8dc', '#5fc87a', 'flowers'], ['Berry wolf', '#8a78e0', '#8fcbb0', 'berry'], ['Wizard wolf', '#7a6ac0', '#ffcf5e', 'witch'], ['Starry wolf', '#46488c', '#c77dff', 'stars']];
const RARE = [['Sheep in disguise', 'bear', '#fbf6ff', '#8f97b5', 'wool', 'Baa... I mean, awoo!'], ['Sneaky cat', 'cat', '#f0a050', '#4b4561', 'ears', 'Meow... I mean, awoo!']];
const BOOK = 10 + SPECIAL.length + RARE.length;                        // the wolf book: 10 colors, 12 specials, 2 very odd wolves
const bookLook = n => n < 10 ? look(n) : n < 22 ? { animal: 'wolf', fur: SPECIAL[n - 10][1], scarf: SPECIAL[n - 10][2], hat: SPECIAL[n - 10][3] } : { animal: RARE[n - 22][1], fur: RARE[n - 22][2], scarf: RARE[n - 22][3], hat: RARE[n - 22][4] };
const bookName = n => n < 10 ? NAMES2[n] : n < 22 ? SPECIAL[n - 10][0] : RARE[n - 22][0];
const met = n => !!num(listOf('book')[n], 0, 1, 0);
const meet = n => { if (met(n)) return false; D().book = Array.from({ length: BOOK }, (q, i) => met(i) || i === n ? 1 : 0); Kit.put(); return true; };

const crown = () => art('crown', 16, 10, p => { p.poly([[2, 8], [1, 1], [5, 4], [8, 0], [11, 4], [15, 1], [14, 8]], '#ffd84f'); p.rect(2, 7, 12, 2, '#e0a030').dot(8, 4, '#ff5f7e'); }, true);
// Hats sit so that the bottom of the hat touches the top of the head
const hatArt = k => k === 'crown' ? crown() : art('hat' + k, 28, 22, p => {
  const x = 14, y = 15;
  if (k === 'beanie') { p.ball(x, y - 3, 8, 5.5, '#4f9cff'); p.rect(x - 8, y - 1, 16, 3, '#f2f7ff'); p.ball(x, y - 9, 2.8, 2.8, '#ffffff', .4); }
  if (k === 'party') { p.poly([[x, y - 13], [x + 6, y + 1], [x - 6, y + 1]], '#7fc4ff'); p.rect(x - 2, y - 6, 4, 2, '#ffe066').rect(x - 4, y - 2, 8, 2, '#ff5f7e'); p.ball(x, y - 12, 2.2, 2.2, '#ffe066', .3); }
  if (k === 'shroom') { p.ball(x, y - 3, 10, 6, '#e25555'); for (const [a, b] of [[-5, -3], [0, -6], [5, -3], [-1, -1]]) p.flat(x + a, y + b, 1.6, 1.3, '#fff6e6'); }
  if (k === 'leaf') { leafShape(p, x, y, -.8, -.6, '#5cae58'); leafShape(p, x, y, .8, -.6, '#4f9f5a'); leafShape(p, x, y, 0, -1.2, '#78c96a'); p.ball(x, y, 2, 2, '#e2574f', .3); }
  if (k === 'ice') for (const [a, h] of [[-6, 6], [-3, 9], [0, 13], [3, 9], [6, 6]]) p.poly([[x + a - 2, y + 1], [x + a, y - h], [x + a + 2, y + 1]], a % 2 ? '#bff0ff' : '#e8fbff');
  if (k === 'rain') { p.ball(x, y - 3, 6.5, 5.5, '#ffd84f'); p.ball(x, y, 11, 2.6, '#ffc83a'); }
  if (k === 'chef') { p.rect(x - 6, y - 4, 12, 5, '#f4eefa'); p.ball(x - 5, y - 7, 4.5, 4, '#ffffff', .4); p.ball(x + 5, y - 7, 4.5, 4, '#ffffff', .4); p.ball(x, y - 9, 5, 4.5, '#ffffff', .4); }
  if (k === 'bow') { p.ball(x - 5, y - 2, 4.4, 3.4, '#ff5f7e', .2); p.ball(x + 5, y - 2, 4.4, 3.4, '#ff5f7e', .2); p.ball(x, y - 2, 2, 2.4, '#ffa3c2', .3); }
  if (k === 'flowers') for (let i = -2; i <= 2; i++) petals(p, x + i * 4.4, y - 2 + Math.abs(i), 5, 2, 1.5, ['#ff9cc4', '#fff0c8', '#b79cff', '#ffd06a', '#ff9cc4'][i + 2], '#ffe27a');
  if (k === 'berry') { p.ball(x - 3, y - 3, 4, 4, '#e2405a', .2); p.ball(x + 4, y - 2, 3.6, 3.6, '#d0344f', .2); leafShape(p, x, y - 6, .8, -.3, '#6fbf5c'); }
  if (k === 'witch') { p.ball(x, y, 11, 2.6, '#4a3078'); p.poly([[x - 6, y], [x + 6, y], [x + 2, y - 8], [x + 6, y - 13], [x - 3, y - 10]], '#5a3f98'); p.rect(x - 6, y - 3, 12, 2, '#ffcf5e'); }
  if (k === 'stars') for (const [a, b] of [[-7, -2], [0, -7], [7, -2]]) { p.poly([[x + a, y + b - 4], [x + a + 1.5, y + b - 1], [x + a + 4, y + b], [x + a + 1.5, y + b + 1], [x + a, y + b + 4], [x + a - 1.5, y + b + 1], [x + a - 4, y + b], [x + a - 1.5, y + b - 1]], '#ffe066'); }
  if (k === 'wool' || k === 'ears') { if (k === 'wool') for (let i = -2; i <= 2; i++) p.ball(x + i * 3.6, y - 1 + Math.abs(i) * .8, 3.4, 3.2, '#fffaff', .4); p.rect(x - 8, y + (k === 'wool' ? -2 : 0), 16, 2, '#5a5478'); for (const s of [-1, 1]) { p.poly([[x + s * 3, y - 1], [x + s * 6, y - 11], [x + s * 9, y - 1]], '#6f7898').poly([[x + s * 5, y - 1], [x + s * 6, y - 7], [x + s * 7, y - 1]], '#f7a8b4'); } }
}, true);

/* ───────── Places. The snowy field is where Cozy and Classic always played. ───────── */
const SONG = { step: .21, busy: .5, drum: true, chords: [[50, 57, 62, 66], [47, 59, 62, 66], [43, 59, 62, 67], [45, 57, 61, 64]], scale: [74, 76, 78, 81, 83, 86] };
const PLACES = [
  { name: 'Snowy field', tiles: ['#c4d9f2', '#cfe2f7'], hi: '#e8f3ff', lo: '#aec8e8', print: '#8fb0d8', shade: '#1a3a6c', falling: '#ffffff', bump: 'A pine tree.', song: SONG },
  { name: 'Pine woods', tiles: ['#acd0c4', '#b9dacd'], hi: '#dcf2e8', lo: '#93bcae', print: '#7faa9c', shade: '#1a4a44', falling: '#ffffff', bump: 'A big tree.', song: { ...SONG, step: .2, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81] } },
  { name: 'Frozen lake', tiles: ['#b4dcee', '#c1e6f4'], hi: '#ecfbff', lo: '#98c8e0', print: '#84b8d6', shade: '#1a4a6c', falling: '#ffffff', bump: 'An icy rock.', song: { ...SONG, step: .22, busy: .6, drum: false, chords: [[41, 57, 60, 64], [43, 59, 62, 67], [40, 55, 59, 64], [45, 57, 60, 64]], scale: [72, 76, 77, 79, 83, 84, 88] } },
  { name: 'Lantern village', tiles: ['#8c92c6', '#979dd0'], hi: '#b4baea', lo: '#787eb4', print: '#6c72a8', shade: '#1c1a4c', falling: '#e8ecff', bump: 'A cottage.', song: { ...SONG, step: .19, chords: [[48, 55, 60, 64], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]], scale: [72, 74, 76, 79, 81, 84] } },
  { name: 'Flower meadow', tiles: ['#9ccf86', '#a8d991'], hi: '#c8ecae', lo: '#84ba72', print: '#78ac68', shade: '#1f4a34', falling: '#ffc4dc', bump: 'A flower bush.', song: { ...SONG, step: .18, busy: .6, chords: [[43, 59, 62, 67], [40, 55, 59, 64], [48, 55, 60, 64], [50, 57, 62, 66]], scale: [71, 74, 76, 79, 81, 83, 86] } },
  { name: 'Aurora peak', tiles: ['#5a68ac', '#6472b6'], hi: '#8c9ada', lo: '#4a5798', print: '#434f8c', shade: '#141240', falling: '#d0ffe8', bump: 'A crystal.', song: { ...SONG, step: .22, busy: .6, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67], [40, 55, 59, 64]], scale: [69, 72, 74, 76, 79, 81, 84] } },
];
const BUMPERS = [
  () => art('tree', 34, 44, p => pine(p, 17, 43, 42, '#3f8a78', true), true),
  () => art('tree1', 34, 46, p => pine(p, 17, 45, 45, '#2f7a5c'), true),
  () => art('rock2', 34, 44, p => { p.ball(17, 34, 14, 9, '#8fb8d8'); for (const [x, w, h] of [[9, 5, 20], [24, 5, 17], [16, 6, 29]]) p.poly([[x, 40 - h], [x + w, 40 - h * .6], [x + w, 40], [x - w, 40], [x - w, 40 - h * .6]], '#a8dcf0').poly([[x, 40 - h], [x + w, 40 - h * .6], [x + w, 40], [x, 40]], '#78b4d8').rect(x - w + 1, 40 - h * .5, 1, h * .4, '#eafaff'); }, true),
  () => art('house3', 34, 44, p => { p.rect(5, 24, 24, 18, '#b07a5c').rect(5, 24, 24, 2, '#8a5a48'); p.poly([[17, 6], [33, 25], [1, 25]], '#5a4a8c').poly([[17, 6], [26, 17], [20, 15], [14, 18], [8, 17]], '#f2f7ff'); p.rect(23, 7, 4, 9, '#8a5a48'); p.rect(8, 29, 7, 7, '#ffd070').rect(11, 29, 1, 7, '#8a5a48'); p.rect(19, 30, 7, 12, '#6b3f3a').dot(24, 36, '#ffd070'); }, true),
  () => art('bush4', 34, 44, p => { for (const [x, y, r] of [[10, 34, 8], [24, 34, 8], [17, 29, 10], [17, 37, 11]]) p.ball(x, y, r, r * .8, '#4f9f5a'); for (const [x, y, c] of [[9, 32, '#ff8fc0'], [17, 24, '#ffd45e'], [25, 31, '#c79bff'], [16, 36, '#fff0f6'], [25, 39, '#ff8fc0']]) petals(p, x, y, 5, 2.4, 1.8, c, '#ffe27a'); }, true),
  () => art('gem5', 34, 44, p => { for (const [x, w, h, c] of [[9, 5, 20, '#7fd8ff'], [25, 5, 17, '#8ff0c8'], [17, 7, 34, '#c79bff']]) { const r = ramp(c); p.poly([[x, 41 - h], [x + w, 48 - h], [x + w * .7, 41], [x - w * .7, 41], [x - w, 48 - h]], r[2]).poly([[x, 41 - h], [x + w, 48 - h], [x + w * .7, 41], [x, 41]], r[1]).rect(x - w * .6, 49 - h, 1, h - 12, r[4]); } }, true),
];
const denArt = () => art('den', 44, 40, p => { p.ball(22, 36, 20, 30, '#7a88ac', -.1); p.flat(22, 40, 12, 22, '#2a2848'); p.flat(22, 40, 10, 19, '#ffb45e'); p.flat(22, 40, 6.5, 13, '#ffe6a8'); p.ball(16, 9, 9, 3.4, '#ffffff', .4); p.ball(28, 11, 7, 3, '#ffffff', .4); }, true);
const caveArt = c => art('cave' + c, 34, 32, p => { p.ball(17, 28, 15, 22, '#6a6a9c'); p.flat(17, 31, 11, 19, c); p.flat(17, 31, 8, 14, '#1c1444'); p.dot(14, 24, '#fff').dot(20, 21, '#fff').dot(18, 27, c); }, true);
ICONS.bone = p => { p.poly([[5, 12], [12, 5], [15, 8], [8, 15]], '#f0c88c'); for (const [x, y] of [[4, 12.5], [7.5, 16], [12.5, 4], [16, 7.5]]) p.ball(x, y, 3, 3, '#f0c88c', .3); p.rect(8, 9, 2, 2, '#c08a50').rect(11, 8, 1, 2, '#c08a50'); };
ICONS.helmet = p => { p.ball(10, 11, 8.5, 8, '#ff6f7e'); p.rect(1, 12, 19, 3, '#f4f0f6').rect(4, 15, 3, 4, '#8a5a48').rect(14, 15, 3, 4, '#8a5a48'); p.poly([[10, 5], [12, 9], [8, 9]], '#ffe066'); };
ICONS.whistle = p => { p.ball(7, 12, 6, 6, '#ffd84f', .2); p.rect(8, 6, 11, 5, '#ffd84f').rect(8, 6, 11, 1, '#fff0a0'); p.flat(7, 12, 2.4, 2.4, '#8a5a34'); p.rect(12, 6, 2, 2, '#8a5a34'); };
ICONS.boots = p => { for (const x of [3, 11]) p.rect(x, 3, 5, 11, '#b07a5c').rect(x, 13, 8, 4, '#8a5a48').rect(x - 1, 3, 7, 3, '#f4f0f6'); };
ICONS.basket = p => { p.rect(5, 4, 11, 2, '#a87350').rect(4, 5, 2, 5, '#a87350').rect(15, 5, 2, 5, '#a87350'); p.ball(7, 9, 3, 3, '#f0c88c', .3); p.ball(13, 8.5, 3, 3, '#f0c88c', .3); p.poly([[2, 10], [19, 10], [16, 19], [5, 19]], '#c98a4a'); for (let i = 0; i < 4; i++) p.rect(4 + i * 4, 11, 1, 7, '#8a5a34'); p.rect(2, 10, 17, 2, '#e0a868'); };

/* ───────── Parades: gather enough wolves, then lead them all home ───────── */
const PARADES = 12, NEED = [7, 8, 9, 10, 10, 11, 12, 12, 13, 14, 15, 16], placeOf = i => i >> 1, paradeName = i => PLACES[placeOf(i)].name + ' ' + (i % 2 + 1);
const marks = i => num(listOf('parades')[i], 0, 7, 0);                 // 1 = got home, 2 = found 3 big biscuits, 4 = brought 4 extra wolves
const starsOf = m => (m & 1) + (m >> 1 & 1) + (m >> 2 & 1);
const allStars = () => { let n = 0; for (let i = 0; i < PARADES; i++) n += starsOf(marks(i)); return n; };
const paradeOpen = i => i === 0 || !!(marks(i - 1) & 1);
const myParade = () => { const i = num(D().parade, 0, PARADES - 1, 0); return paradeOpen(i) ? i : 0; };
const placeOpen = p => p === 0 || paradeOpen(p * 2), myPlace = () => { const p = num(D().place, 0, 5, 0); return placeOpen(p) ? p : 0; };
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
// Is this map fair? Every open square needs two ways out, and all of them must connect.
function fair(trees, c, r, wrap) {
  const solid = new Set(trees.map(t => t.join())), open = []; for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) if (!solid.has(x + ',' + y)) open.push([x, y]);
  const free = q => Object.values(DIR).map(d => [q[0] + d[0], q[1] + d[1]]).map(n => wrap ? [(n[0] + c) % c, (n[1] + r) % r] : n).filter(n => n[0] >= 0 && n[1] >= 0 && n[0] < c && n[1] < r && !solid.has(n.join())); if (open.some(q => free(q).length < 2)) return false;
  const seen = new Set([open[0].join()]), go = [open[0]]; while (go.length) for (const n of free(go.pop())) if (!seen.has(n.join())) { seen.add(n.join()); go.push(n); } return seen.size === open.length;
}
// Puts trees, ice and caves on the map. It is the same every time, and there is always a way around.
function layout(i, c, r, wrap) {
  const R = seeded(i * 31 + 7), y0 = r >> 1, place = placeOf(i), trees = [], ice = [], caves = [], cell = () => [Math.floor(R() * c), Math.floor(R() * r)];
  const nearStart = q => q[1] === y0 || Math.abs(q[1] - y0) === 1 && q[0] < 7;
  if (place === 5) for (let n = 0; caves.length < 2 && n < 500; n++) { const q = cell(); if (q[0] < 2 || q[1] < 2 || q[0] > c - 3 || q[1] > r - 3 || nearStart(q) || caves.some(o => Math.abs(o[0] - q[0]) + Math.abs(o[1] - q[1]) < 4)) continue; caves.push(q); }
  const want = [2, 4, 9, 13, 5, 8, 8, 11, 7, 10, 7, 10][i];
  for (let n = 0; trees.length < want && n < 600; n++) { const q = cell(); if (nearStart(q) || trees.some(t => same(t, q)) || caves.some(o => Math.abs(o[0] - q[0]) + Math.abs(o[1] - q[1]) < 3)) continue; trees.push(q); if (!fair(trees, c, r, wrap)) trees.pop(); }
  if (place === 2) for (let k = 0; k < (i % 2 ? 4 : 3); k++) { const [x, y] = cell(); for (const [a, b] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, 2]]) { const q = [x + a, y + b]; if (q[0] < c && q[1] < r && !trees.some(t => same(t, q)) && !ice.some(t => same(t, q))) ice.push(q); } }
  return { trees, ice, caves };
}

/* ───────── Dressing up the pack ───────── */
const LEADS = [['stone', 'Stone', FURS2[0]], ['snow', 'Snow', FURS2[1]], ['cocoa', 'Cocoa', FURS2[2]], ['ink', 'Midnight', '#5a5480'], ['rain', 'Rainy', FURS2[4], 25], ['mint', 'Minty', FURS2[6], 25], ['plum', 'Plum', FURS2[8], 25], ['sun', 'Sunset', '#ff9a6a', 40], ['gold', 'Golden', '#f4c850', 80]];
const HATS2 = [['crown', 'Crown'], ['none', 'No hat'], ['bow', 'Bow', 0, 20], ['beanie', 'Bobble hat', 0, 20], ['leaf', 'Leaves', 0, 30], ['flowers', 'Flowers', 0, 40], ['chef', 'Baker', 0, 40], ['witch', 'Wizard', 0, 60], ['ice', 'Ice crown', 0, 80]];
const COATS = [['mix', 'All sorts', FURS2], ['snow', 'Snowy', ['#f4f0f6', '#d8e2f4', '#b8c8e4', '#ffffff', '#a4b4d4'], 40], ['forest', 'Woodland', ['#a0694a', '#c98a5a', '#7a5a4c', '#e0b080', '#8a9a68'], 40], ['candy', 'Candy', ['#ff9cc4', '#a8e8d8', '#ffe28a', '#c79bff', '#8fd0ff'], 70]];
const SCARVES = [['mix', 'Rainbow', SCARF], ['pink', 'Pink', ['#ff5f7e']], ['blue', 'Blue', ['#4f9cff']], ['yellow', 'Yellow', ['#ffcf5e']], ['green', 'Green', ['#5fc87a']], ['stripe', 'Red, white', ['#e8455c', '#ffffff'], 30]];
const KINDS = { lead: LEADS, hat: HATS2, coat: COATS, scarf: SCARVES };
const worn = k => { const o = KINDS[k].find(o => o[0] === (D().wear || {})[k]); return o && (!o[3] || owns(k + '-' + o[0])) ? o : KINDS[k][0]; };
const packLook = i => { const s = worn('scarf')[2], c = worn('coat')[2], scarf = s[i % s.length]; return i ? { animal: 'wolf', fur: c[i % c.length], scarf } : { animal: 'wolf', fur: worn('lead')[2], scarf, hat: worn('hat')[0] }; };

const HELPERS = [
  { id: 'helmet', icon: 'helmet', name: 'Bump helmet', costs: [40, 100], note: 'One bump is forgiven each time you play.' },
  { id: 'whistle', icon: 'whistle', name: 'Howl whistle', costs: [40, 90], note: 'Send your last 5 wolves home when it gets crowded. Tap the button or press Space.' },
  { id: 'boots', icon: 'boots', name: 'Steady boots', costs: [60], note: 'The pack speeds up more slowly.' },
  { id: 'basket', icon: 'basket', name: 'Biscuit basket', costs: [50, 110], note: 'Every biscuit you find on the ground is worth 2 more.' },
  { id: 'clover', icon: 'nature', name: 'Lucky clover', costs: [80], note: 'Gold stars come more often.' },
];

const game = {
  id: 'wolf-pack-parade', title: 'Wolf Pack Parade', about: 'Lead your pack through the snow. Every star you find brings another wolf into the line!',
  how: 'Steer with the arrow keys, or swipe the way you want to go. Don\'t bump into your own pack!',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Walk to the stars. Every star brings another wolf into your line.'],
    ['Controls', 'Steer with the arrow keys, or swipe the way you want to go.'],
    ['Watch out', 'Bumping into your own pack ends the game. In Classic, the edges and trees do too.'],
    ['Cozy', 'Walk off one edge and you come back on the other side.'],
    ['Good to know', 'In Parades, find enough wolves and then lead them home to the den. Biscuits buy things in the Pack shop.'],
  ],
  modes: [{ id: 'cozy', label: 'Cozy', note: 'Edges wrap around' }, { id: 'classic', label: 'Classic', note: 'Watch out for the edges and trees' }, { id: 'parade', label: 'Parades', get note() { return paradeName(myParade()); } }],
  get menu() {
    const next = Kit.state === 'over' && S.won && S.n < PARADES - 1 ? [{ label: 'Next parade', go: () => { D().parade = S.n + 1; Kit.put(); Kit.play('parade'); } }] : [];
    return [...next, { label: 'Parade map', go: mapPage }, { label: 'My pack', go: packPage }, { label: 'Pack shop', go: shopPage }, { label: 'Wolf book', go: bookPage }];
  },
  bestText: (b, id) => id === 'parade' ? b + ' of ' + PARADES * 3 + ' stars' : b + (id === Kit.mode && Kit.state === 'over' ? ' points' : ''),
  result: () => S.n != null ? allStars() : Kit.score,
  colors: { deep: '#16284a', panel: '#22406e', line: '#5a86bc', accent: '#ffe066' }, place: 'wind', music: SONG,
  icon(p) { p.rect(0, 0, 42, 42, '#bcd4f0'); for (const [x, y] of [[4, 6], [34, 9], [8, 34], [30, 36], [22, 3]]) p.rect(x, y, 2, 2, '#fff'); p.g.drawImage(mini(look(4), 'right'), -3, 12); p.g.drawImage(mini(look(0), 'right'), 13, 10); p.g.drawImage(crown(), 21, 2); },

  /* ───────── Getting ready ───────── */
  init(mode) {
    tidy(); const c = W / Q, r = H / Q, y = r >> 1, n = mode === 'parade' ? myParade() : null, wrap = n != null ? !(n % 2 && n > 2) : mode !== 'classic', map = n != null ? layout(n, c, r, wrap) : { trees: [], ice: [], caves: [] };
    S = { c, r, wrap, pack: [[4, y], [3, y], [2, y]], d: [1, 0], q: [], t: 0, k: 1, got: 0, ...map, prints: [], go: false, n, need: n != null ? NEED[n] : 0, place: n != null ? placeOf(n) : myPlace(), looks: [0, 1, 2].map(packLook), dirs: [[1, 0], [1, 0], [1, 0]], sent: 0, big: 0, dropped: 0, den: null, home: 0, treats: 0, helmets: up('helmet'), whistles: up('whistle'), help: runs() < 3, told: {}, msg: null, flee: 0, clock: 0 };
    S.prev = S.pack.map(p => [...p]); this.star(); Sound.song = PLACES[S.place].song;
  },
  total: () => S.pack.length + S.sent,           // wolves in line, plus wolves that already went home
  free() { const full = new Set([...S.pack, ...S.trees, ...S.caves, S.star, S.bis, S.den].filter(Boolean).map(q => q.join())), open = []; for (let y = 0; y < S.r; y++) for (let x = 0; x < S.c; x++) if (!full.has(x + ',' + y)) open.push([x, y]); return open.length ? pick(open) : [...S.star]; },
  star() {
    S.star = this.free(); S.from = null; const every = up('clover') ? 4 : 5; S.gold = S.got % every === every - 1; S.pink = null; if (S.gold) return;
    if (S.n != null ? S.got === 2 : S.got > 2 && !rand(8)) { const can = SPECIAL.map((o, i) => i).filter(i => paradeOpen(i)), fresh = can.filter(i => !met(10 + i)); S.pink = S.n != null ? S.n : pick(fresh.length && rand(3) ? fresh : can); }
  },
  stats() {
    if (S.n != null) return [['pawprint', S.won ? S.all + ' wolves' : this.total() + ' of ' + S.need + ' wolves'], ['bone', S.big + ' of 3'], ['star', Kit.score]];
    return [['star', Kit.score + ' points'], ['pawprint', S.pack.length + ' wolves'], ['bone', coins()]];
  },
  say(s, t = 2.6, c = '#ffe066') { S.msg = { s, t, c }; },
  tell(k, s) { if (!S.help || S.told[k]) return; S.told[k] = true; this.say(s); },            // hints for the first three games only

  /* ───────── Controls ───────── */
  // Which square is next in this direction? Nothing means the edge of the map.
  ahead(d) { let h = [S.pack[0][0] + d[0], S.pack[0][1] + d[1]]; if (S.wrap) h = [(h[0] + S.c) % S.c, (h[1] + S.r) % S.r]; if (h[0] < 0 || h[1] < 0 || h[0] >= S.c || h[1] >= S.r) return null; const k = S.caves.findIndex(q => same(q, h)); return k < 0 ? h : [...S.caves[1 - k]]; },
  clear(d) { const h = this.ahead(d); return h && !S.trees.some(q => same(q, h)) && !S.pack.slice(0, -1).some(q => same(q, h)); },
  turn(d) {
    if (S.home) return; if (S.stuck) { if (d[0] * S.d[0] + d[1] * S.d[1] !== 0 || !this.clear(d)) return; S.stuck = false; S.go = true; S.d = d; S.t = 0; S.msg = null; return; }
    const l = S.q[S.q.length - 1] || S.d; S.go = true; if (d[0] * l[0] + d[1] * l[1] === 0 && S.q.length < 2) S.q.push(d);
  },
  button: () => [W - 21, H - 21],
  key(k) { if (DIR[k]) this.turn(DIR[k]); },
  act(finger) { if (S.home || S.stuck) return; if (!S.go) S.go = true; else if (!finger) this.whistle(); },
  tap(x, y) { const b = this.button(); S.press = S.go && S.whistles > 0 && Math.hypot(x - b[0], y - b[1]) < 22; },
  swipe(d) { S.press = false; this.turn(d); },
  whistle() {
    if (!S.whistles || S.home || S.pack.length < 5) return; const n = Math.min(5, S.pack.length - 3); S.whistles--; S.sent += n; Sound.fx('howl'); this.say(n + ' wolves ran home for a nap', 2);
    for (const p of S.pack.splice(-n)) Kit.burst(p[0] * Q + 15, p[1] * Q + 15, 8, ['#fff', '#cfe4ff'], { v: 50 }); for (const l of [S.prev, S.looks, S.dirs]) l.length = S.pack.length;
  },
  pace() { const a = S.n != null ? .24 - S.n * .004 : .235, t = up('boots') ? Math.max(.14, a - S.got * .0018) : Math.max(.115, a - S.got * .0028); return S.ice.some(q => same(q, S.pack[0])) ? t * .6 : t; },

  /* ───────── One tiny moment of marching ───────── */
  step(dt) {
    for (const f of S.prints) f.t -= dt; S.prints = S.prints.filter(f => f.t > 0); if (S.msg && (S.msg.t -= dt) <= 0) S.msg = null; if (S.press && !Kit.mouse.down) { S.press = false; this.whistle(); }
    S.clock += dt; if (S.clock > .8) this.tell('star', 'Lead your pack to the star!'); if (S.home) return this.march(dt); if (!S.go) return;
    if (S.place === 4 && S.n != null) this.flutter(dt);
    S.t += dt; const pace = this.pace(); S.k = Math.min(1, S.t / pace); if (S.t < pace) return; S.t = 0; S.k = 0; S.d = S.q.shift() || S.d;
    const o = S.pack, h = this.ahead(S.d), at = p => !!h && same(p, h), ate = at(S.star);
    const crash = msg => {
      S.k = 1; S.prev = S.pack.map(p => [...p]); Kit.shake = 8; Sound.fx('bad'); Kit.burst(o[0][0] * Q + 15, o[0][1] * Q + 10, 24, ['#fff', '#ffe066', '#cfe4ff'], { v: 110 });
      if (S.helmets > 0 && Object.values(DIR).some(d => d[0] * S.d[0] + d[1] * S.d[1] === 0 && this.clear(d))) { S.helmets--; S.stuck = true; S.go = false; S.q = []; this.say('Bonk! Your helmet saved you!', 3); return; }
      S.all = this.total(); D().runs = runs() + 1; Kit.over(msg);
    };
    if (!h) return crash('Into the snowbank!'); if (S.trees.some(at)) return crash('Bonk! ' + PLACES[S.place].bump); if ((ate ? o : o.slice(0, -1)).some(at)) return crash('Pack pile-up!');
    const X = h[0] * Q + 15, Y = h[1] * Q + 15, t = o[o.length - 1]; S.prints.push({ x: t[0] * Q + 15, y: t[1] * Q + 24, t: 6 }); S.pack = [h, ...(ate ? o : o.slice(0, -1))]; S.prev = ate ? [...o, t] : o; const ld = S.dirs[S.dirs.length - 1]; S.dirs = [S.d, ...(ate ? S.dirs : S.dirs.slice(0, -1))]; if (ate) S.dirs[S.dirs.length - 1] = ld; Sound.fx('crunch');
    if (S.caves.some(at)) { Sound.fx('door'); Kit.burst(X, Y, 16, ['#8ff0c8', '#c79bff', '#fff'], { v: 80 }); }
    if (S.bis && at(S.bis)) this.biscuit(X, Y);
    if (S.den && at(S.den)) return this.goHome();
    if (ate) {
      const v = S.gold ? 50 : 10; S.got++; Kit.score += v; Sound.fx(S.gold ? 'gem' : 'coin', Math.min(8, S.got)); Sound.fx('yip'); Kit.float(X, Y - 14, '+' + v); Kit.burst(X, Y, 18, S.pink != null ? ['#ff8fc4', '#fff', '#ffc4e0'] : ['#ffe066', '#fff', '#ffb52e'], { v: 90 }); this.join(); this.reward(S.gold ? 5 : 1);
      if (S.n == null && !S.wrap && S.got % 4 === 0 && S.trees.length < 10) { let p; let n = 0; do p = this.free(); while (n++ < 60 && (Math.abs(p[0] - h[0]) + Math.abs(p[1] - h[1]) < 5 || !fair([...S.trees, p], S.c, S.r, false))); if (n <= 60) S.trees.push(p); }
      if (S.pack.length >= S.c * S.r - S.trees.length - 1) { S.all = this.total(); D().runs = runs() + 1; return Kit.over('The biggest pack ever!', true); }
      this.star(); if (!S.bis && S.pack.length < 90 && (S.n != null ? S.dropped < 3 && S.got % 2 : S.got % 4 === 2)) { S.bis = this.free(); S.dropped++; }
      if (S.n != null && !S.den && this.total() >= S.need) { let n = 0; do S.den = this.free(); while (n++ < 60 && Math.abs(S.den[0] - h[0]) + Math.abs(S.den[1] - h[1]) < 4); Sound.fx('door'); Sound.fx('howl'); this.say(tall() ? 'The den is open! Go home!' : 'The den is open! Go home, or find 4 more.', 4); }
      if (S.got === 1) this.tell('join', 'A new wolf joined you!'); if (S.gold) this.tell('gold', 'Gold star: 50 points!'); if (S.pink != null) this.tell('pink', 'Pink star: a special wolf!'); if (S.bis) this.tell('bis', 'Biscuits are for the shop!');
    }
  },
  reward(n) { S.treats += n; earn(n); },
  biscuit(X, Y) { const n = (S.n != null ? 5 : 3) + up('basket') * 2; S.bis = null; S.big++; this.reward(n); Sound.fx('pick'); Kit.float(X, Y - 12, '+' + n + ' biscuits', '#ffd9a0'); Kit.burst(X, Y, 14, ['#f0c88c', '#fff0d0'], { v: 70 }); },
  // Someone new joins the end of the line. Once in a long while it is not really a wolf...
  join() {
    const i = S.looks.length + S.sent; let n = i % 10, l = packLook(i);
    if (S.pink != null) { n = 10 + S.pink; l = bookLook(n); this.say(bookName(n) + (met(n) ? ' is back!' : ' joined!'), 2.4, '#ffc4e0'); }
    else if (S.got > 3 && !rand(36)) { const k = rand(RARE.length); n = 22 + k; l = bookLook(n); this.say(RARE[k][5], 3.4, '#fff'); Sound.fx(k ? 'meow' : 'plop'); if (!k) noise('baa'); }
    for (const j of [0, 1, 2]) meet(j);          // the wolves you started with count, too
    S.looks.push(l); if (meet(n) && n >= 10) this.reward(10);
  },
  // In the meadow the star has wings and flutters to the next square
  flutter(dt) {
    if ((S.flee += dt) < 1.7) return; S.flee = 0; const h = S.pack[0]; if (Math.abs(h[0] - S.star[0]) + Math.abs(h[1] - S.star[1]) < 3) return;
    const go = Object.values(DIR).map(d => [S.star[0] + d[0], S.star[1] + d[1]]).filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < S.c && p[1] < S.r && ![...S.pack, ...S.trees, S.bis || [-1, -1], S.den || [-1, -1]].some(q => same(q, p))); if (go.length) { S.from = { p: S.star, t: T }; S.star = pick(go); }
  },
  // Home! The wolves walk into the den one by one.
  goHome() {
    S.home = 1; S.ht = 0; S.all = this.total(); S.msg = null; S.q = []; const i = S.n, before = marks(i), news = 1 | (S.big >= 3 ? 2 : 0) | (S.all >= S.need + 4 ? 4 : 0), was = paradeOpen(Math.min(PARADES - 1, i + 1)); S.earned = news; S.won = true;
    const list = Array.from({ length: PARADES }, (q, j) => marks(j)); list[i] = before | news; D().parades = list; S.gift = (starsOf(list[i]) - starsOf(before)) * 10; D().runs = runs() + 1; earn(S.gift);
    S.news = !was && i < PARADES - 1 ? i % 2 ? PLACES[placeOf(i + 1)].name + ' is open! You can play Cozy and Classic there, too.' : paradeName(i + 1) + ' is open!' : ''; Sound.fx('good');
  },
  march(dt) {
    const pace = .13; S.ht += dt; S.k = Math.min(1, S.ht / pace); if (S.ht < pace) return; S.ht = 0;
    if (!S.pack.length) { Sound.fx('howl'); return Kit.over('Welcome home!', true); }
    const old = S.pack; S.pack = old.slice(0, -1); S.prev = old.slice(1); S.looks.shift(); S.dirs = S.dirs.slice(0, -1); S.k = 0; Sound.fx('coin', Math.min(8, S.home++)); const [x, y] = S.den; Kit.burst(x * Q + 15, y * Q + 10, 5, ['#ff8fb8', '#ffe066'], { v: 50, up: 30 });
  },
  overNote() {
    if (S.n == null) return 'Your pack had ' + S.all + ' wolves. You found ' + S.treats + ' biscuits.';
    if (!S.won) return 'You had ' + S.all + ' of ' + S.need + ' wolves. You keep your ' + S.treats + ' biscuits.';
    const row = (bit, s) => el('span', { className: S.earned & bit ? '' : 'dim' }, pic(icon('star'), 24), s);
    return el('span', { className: 'goals' }, el('span', {}, packName() + ' is all cozy now.'), row(1, 'Everyone got home'), row(2, 'Big biscuits: ' + Math.min(3, S.big) + ' of 3'), row(4, 'Wolves: ' + S.all + ' of ' + (S.need + 4)), S.gift ? el('span', {}, '+' + S.gift + ' biscuits for new stars') : '', S.news ? el('span', {}, S.news) : '');
  },

  /* ───────── Painting ───────── */
  draw() {
    const P = PLACES[S.place], pl = S.place;
    G.drawImage(art('snow' + pl, W, H, (p, r) => { for (let y = 0; y < H; y += Q) for (let x = 0; x < W; x += Q) p.rect(x, y, Q, Q, P.tiles[(x + y) / Q % 2 ? 0 : 1]); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H; p.rect(x, y, 4 + r() * 6, 1, P.hi).rect(x + 1, y + 1, 4, 1, P.lo); } for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H; if (pl === 4) petals(p, x, y, 5, 1.6, 1.1, ['#fff', '#ffc4dc', '#ffe28a'][i % 3], '#ffd45e'); else p.rect(x, y, 1, 1, '#ffffff'); } }), 0, 0);
    if (pl === 5) for (let k = 0; k < 3; k++) for (let x = 0; x < W; x += 6) { G.globalAlpha = .1; box(x, H * (.12 + k * .3) + Math.sin(x / 38 + T * .5 + k * 2) * 16, 6, 40, ['#7dffc0', '#6fe0ff', '#c79bff'][k]); } G.globalAlpha = 1;
    for (const [x, y] of S.ice) { G.drawImage(art('ice', Q, Q, p => { p.rect(0, 0, Q, Q, '#8fd0f0').rect(0, 0, Q, 1, '#c8f0ff').rect(0, 0, 1, Q, '#c8f0ff'); for (const [a, b, n] of [[5, 20, 9], [14, 24, 7], [16, 11, 6]]) for (let i = 0; i < n; i++) p.dot(a + i, b - i, '#eafaff').dot(a + i + 1, b - i, '#c0eaff'); }), x * Q, y * Q); }
    for (const f of S.prints) { G.globalAlpha = Math.min(.5, f.t / 6); box(f.x - 5, f.y - 4, 3, 3, P.print); box(f.x + 2, f.y - 1, 3, 3, P.print); } G.globalAlpha = 1;
    if (!S.wrap) { const e = pl === 4 ? '#5fae5c' : pl === 5 ? '#a8b4ec' : pl === 3 ? '#d4d8f8' : '#eaf4ff'; G.drawImage(art('edge' + e, W, H, p => { for (let x = 0; x < W; x += 10) { p.ball(x + 5, 0, 7, 4, e, .3); p.ball(x + 5, H, 7, 4, e, .3); } for (let y = 0; y < H; y += 10) { p.ball(0, y + 5, 4, 7, e, .3); p.ball(W, y + 5, 4, 7, e, .3); } }), 0, 0); }
    if (!S.home) {
      let sx = S.star[0], sy = S.star[1]; const wings = pl === 4 && S.n != null; if (S.from && T - S.from.t < .4) { const k = (T - S.from.t) / .4; sx = lerp(S.from.p[0], sx, k); sy = lerp(S.from.p[1], sy, k); }
      const X = sx * Q + 15, Y = sy * Q + 14 + Math.sin(T * 4) * 2; G.globalAlpha = .25; box(X - 7, sy * Q + 25, 14, 3, '#2a4a7c'); G.globalAlpha = 1; glow(X, Y, S.gold ? 30 : S.pink != null ? 28 : 20, S.gold ? '#ffb52e' : S.pink != null ? '#ff5fa8' : '#8a7a30', .8);
      if (wings) for (const s of [-1, 1]) spr(art('wing', 14, 16, p => { p.ball(7, 5, 5.5, 4.5, '#ffffff', .4); p.ball(6, 11, 4, 3.5, '#e4f0ff', .4); }, true), X + s * 13, Y, { flip: s < 0, sx: .6 + Math.abs(Math.sin(T * 9)) * .4 });
      spr(S.pink != null ? art('pinkstar', 22, 22, p => { p.g.drawImage(icon('star'), 0, 0); p.atop(() => { p.g.globalAlpha = .62; p.rect(0, 0, 22, 22, '#ff5fa8'); p.g.globalAlpha = 1; }); p.rect(8, 7, 2, 3, '#fff'); }) : icon('star'), X, Y, { s: S.gold ? 1.6 : S.pink != null ? 1.4 : 1.1 });
    }
    if (S.bis && !S.home) { const X = S.bis[0] * Q + 15, Y = S.bis[1] * Q + 15; G.globalAlpha = .25; box(X - 8, Y + 9, 16, 3, P.shade); G.globalAlpha = 1; spr(icon('bone'), X, Y + Math.sin(T * 3) * 1.5, { s: S.n != null ? 1.4 : 1 }); }
    const list = S.trees.map(([x, y]) => ({ y: y * Q, f: () => { if (pl === 3) glow(x * Q + 8, y * Q + 20, 26, '#ffb45e', .5); spr(BUMPERS[pl](), x * Q + 15, y * Q + 8); } }));
    S.caves.forEach(([x, y], i) => list.push({ y: y * Q - 1, f: () => { glow(x * Q + 15, y * Q + 14, 26, '#8ff0c8', .35 + Math.sin(T * 3 + i) * .15); spr(caveArt('#8ff0c8'), x * Q + 15, y * Q + 11); } }));
    if (S.den) { const [x, y] = S.den; list.push({ y: y * Q - 1, f: () => { glow(x * Q + 15, y * Q + 14, 40, '#ffb45e', .6 + Math.sin(T * 4) * .2); spr(denArt(), x * Q + 15, y * Q + 8); } }); }
    S.pack.forEach((p, i) => {
      const o = S.prev[i] || p, far = Math.abs(o[0] - p[0]) + Math.abs(o[1] - p[1]) > 1, k = far ? 1 : S.k, x = lerp(o[0], p[0], k) * Q + 15, y = lerp(o[1], p[1], k) * Q + 13, d = S.dirs[i] || S.d, l = S.looks[i];
      const face = Kit.state === 'over' ? 'front' : d[0] > 0 ? 'right' : d[0] < 0 ? 'left' : d[1] < 0 ? 'back' : 'front';
      list.push({ y, f: () => { G.globalAlpha = .2; box(x - 9, y + 12, 18, 4, P.shade); G.globalAlpha = 1; const moving = S.go && Kit.state === 'play', hop = moving ? Math.abs(Math.sin(T * 9 + i)) * 2 : 0; spr(mini(l, face, moving ? Math.floor(T * 8 + i) % 4 : 0), x, y - hop); if (l.hat && l.hat !== 'none') spr(hatArt(l.hat), x + (face === 'right' ? 2 : face === 'left' ? -2 : 0), y - (l.hat === 'crown' ? 15 : 14) - hop); if (!i && S.helmets && !S.home) spr(icon('helmet'), x + 13, y + 9 - hop, { s: .6 }); } });
    });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    if (pl === 3) { G.globalAlpha = .16; box(0, 0, W, H, '#1c1a5c'); G.globalAlpha = 1; for (const [x, y] of S.trees) glow(x * Q + 12, y * Q + 20, 34, '#ff9a3e', .45); }
    for (let i = 0; i < 46; i++) { const s = 1 + i % 3; box((i * 73 + Math.sin(T * .7 + i) * 14 + T * 7 * s) % W, (i * 47 + T * 17 * s) % H, s > 2 ? 2 : 1, s > 2 ? 2 : 1, P.falling); }
    if (Kit.state !== 'play') return;
    if (S.whistles && S.go && !S.home) { const [x, y] = this.button(), can = S.pack.length > 4, hides = [S.star, S.bis, S.den, S.pack[0]].some(q => q && q[0] > S.c - 3 && q[1] > S.r - 3); G.globalAlpha = hides ? .35 : can ? .92 : .5; G.drawImage(art('wbtn', 40, 40, p => { p.ball(20, 20, 17, 17, '#5a86bc', .1); p.flat(20, 20, 13, 13, '#22406e'); }, true), x - 20, y - 20); spr(icon('whistle'), x, y, { s: 1 }); label(String(S.whistles), x + 12, y + 11, '#fff'); G.globalAlpha = 1; }
    if (!S.go && !S.stuck) {
      label(tall() ? 'Swipe to start!' : 'Pick a way to go!', W / 2, H / 2 - 50, '#fff'); if (S.n == null) label(packName(), W / 2, 24, '#fff');
      else { const y = tall() ? 44 : 18, tip = !S.wrap ? 'Watch out for the edges!' : S.ice.length ? 'Ice makes you zoom!' : pl === 4 ? 'The star has wings!' : S.caves.length ? 'In one cave, out the other!' : packName(); G.globalAlpha = .78; box(W / 2 - 130, y - 14, 260, 62, '#16284a'); G.globalAlpha = 1; label(paradeName(S.n), W / 2, y, '#ffe066', tall() ? 10 : 12); label('Find ' + (S.need - 3) + ' wolves, then go home', W / 2, y + 19, '#fff'); label(tip, W / 2, y + 35, '#cfe4ff'); }
    }
    if (S.stuck) label(tall() ? 'Swipe a new way!' : 'Pick a new way to go!', W / 2, 44, '#fff');
    if (S.msg) { const w = Math.min(W, S.msg.s.length * 8 + 18); G.globalAlpha = .8; box(W / 2 - w / 2, 9, w, 20, '#16284a'); G.globalAlpha = 1; label(S.msg.s, W / 2, 19, S.msg.c); }
  },
};
function noise(k) {                              // a sound that only this game has
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime;
  if (k === 'baa') for (let i = 0; i < 6; i++) Sound.tone('sound', i % 2 ? 330 : 300, t + .15 + i * .07, .08, .06, 'sawtooth', i % 2 ? 300 : 330);
}
// Throws away only the broken parts of a save, never good ones
function tidy() { if (Array.isArray(D().best)) D().best = {}; const b = D().best; for (const k of Object.keys(b)) if (!Number.isFinite(b[k])) delete b[k]; for (const k of ['up', 'wear']) if (D()[k] && typeof D()[k] !== 'object') delete D()[k]; }

/* ───────── Pages ───────── */
// Draws a page again without losing your spot on it
function again(page) { const m = $('menu'), y = m.scrollTop, i = [...m.querySelectorAll('button')].indexOf(document.activeElement); page(); m.scrollTop = y; const b = m.querySelectorAll('button')[i]; if (b && !b.disabled) b.focus({ preventScroll: true }); }
const spend = n => { if (coins() < n) return false; D().coins = coins() - n; Sound.fx('buy'); return true; };
const purse = () => el('p', {}, 'You have ' + coins() + ' biscuits. Every star gives you more!');
const starRow = m => el('span', { className: 'stars' }, ...[1, 2, 4].map(b => { const i = pic(icon('star'), 22); if (!(m & b)) i.className += ' dim'; return i; }));
const wolfPic = l => art('wp' + [l.animal, l.fur, l.scarf, l.hat], 32, 42, p => { p.g.drawImage(mini(l), 2, 12); if (l.hat && l.hat !== 'none') { const h = hatArt(l.hat); p.g.drawImage(h, Math.round(16 - h.width / 2), Math.round(l.hat === 'crown' ? 7 : 2)); } });
const placePic = i => art('pp' + i, 46, 46, p => { const P = PLACES[i]; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) p.rect(x * 12, y * 12, 12, 12, P.tiles[(x + y) % 2]); p.g.drawImage(BUMPERS[i](), 6, 0); });
function mapPage() {
  Kit.popup('Parade map', [el('p', {}, 'Find enough wolves, then lead them home. Stars: get home, find 3 big biscuits, bring 4 extra wolves. You have ' + allStars() + ' of ' + PARADES * 3 + '.'),
    el('div', { className: 'list' }, ...Array.from({ length: PARADES }, (q, i) => { const open = paradeOpen(i);
      return el('div', { className: 'item' + (open ? '' : ' no') + (i === myParade() ? ' on' : '') }, pic(open ? placePic(placeOf(i)) : icon('lock'), 48), el('div', {}, el('b', {}, paradeName(i)), open ? starRow(marks(i)) : 'Finish ' + paradeName(i - 1) + ' first.'),
        open ? el('button', { ariaLabel: 'Start ' + paradeName(i), onclick: () => { D().parade = i; Kit.put(); Kit.play('parade'); } }, 'Go') : ''); }))]);
}
function packPage() {
  const swatch = (k, o, im) => { const have = !o[3] || owns(k + '-' + o[0]), on = worn(k)[0] === o[0];
    return el('button', { className: 'swatch' + (on ? ' on' : ''), ariaPressed: String(on), disabled: !have && coins() < o[3], onclick: () => { if (!have) { if (!spend(o[3])) return; D().own = [...listOf('own'), k + '-' + o[0]]; } else Sound.fx('click'); D().wear = { ...(D().wear || {}), [k]: o[0] }; Kit.put(); S.looks = S.looks.map((l, i) => packLook(i)); again(packPage); } }, ...im, o[1], el('small', {}, on ? 'On' : have ? 'Yours' : o[3] + ' biscuits')); };
  const row = (k, title, im) => [el('h2', {}, title), el('div', { className: 'row' }, ...KINDS[k].map(o => swatch(k, o, im(o))))], L = packLook(0), trio = f => [art('trio' + JSON.stringify(f), 66, 32, p => f.slice(0, 3).forEach((l, i) => p.g.drawImage(mini(l, 'right'), i * 19, 1)))].map(c => pic(c, 66));
  const many = (o, k) => trio([1, 2, 3].map(i => { const l = packLook(i); return { ...l, [k]: o[2][i % o[2].length] }; }));
  const p = myPlace();
  Kit.popup('My pack', [el('div', { className: 'row' }, ...[3, 2, 1, 0].map(i => pic(wolfPic(packLook(i)), 64))), purse(),
    el('div', { className: 'names' }, el('label', {}, 'Name your pack, if you want to', el('input', { type: 'text', maxLength: 14, value: typeof D().pack === 'string' ? D().pack : '', placeholder: 'Snowdrift Pack', autocomplete: 'off', spellcheck: false, onkeydown: e => e.stopPropagation(), oninput: e => { D().pack = e.target.value.trim().slice(0, 14); Kit.put(); } }))), el('p', {}, 'Use a made-up name, not your real one.'),
    ...row('lead', 'Leader', o => [pic(wolfPic({ ...L, fur: o[2] }), 44)]), ...row('hat', 'Leader\'s hat', o => [pic(wolfPic({ ...L, hat: o[0] }), 44)]), ...row('coat', 'Pack colors', o => many(o, 'fur')), ...row('scarf', 'Scarves', o => many(o, 'scarf')),
    el('h2', {}, 'Where Cozy and Classic play'), el('div', { className: 'row' }, ...PLACES.map((P, i) => el('button', { className: 'swatch' + (i === p ? ' on' : ''), ariaPressed: String(i === p), disabled: !placeOpen(i), onclick: () => { D().place = i; Kit.put(); Sound.fx('click'); again(packPage); } }, pic(placeOpen(i) ? placePic(i) : icon('lock'), 46), placeOpen(i) ? P.name : '???', el('small', {}, i === p ? 'On' : placeOpen(i) ? 'Yours' : 'In Parades'))))]);
}
function shopPage() {
  Kit.popup('Pack shop', [purse(), el('div', { className: 'list' }, ...HELPERS.map(o => { const n = Math.min(up(o.id), o.costs.length), full = n >= o.costs.length, cost = o.costs[n];
    return el('div', { className: 'item' + (n ? ' on' : '') }, pic(icon(o.icon), 44), el('div', {}, el('b', {}, o.name), o.note, o.costs.length > 1 && n ? el('div', {}, 'Level ' + n + ' of ' + o.costs.length) : ''),
      el('button', { disabled: full || coins() < cost, onclick: () => { if (!spend(cost)) return; D().up = { ...(D().up || {}), [o.id]: n + 1 }; Kit.put(); again(shopPage); } }, full ? 'Got it!' : cost + ' biscuits')); }))]);
}
function bookPage() {
  const n = Array.from({ length: BOOK }, (q, i) => met(i)).filter(Boolean).length;
  const hint = i => i < 10 ? 'Grow a longer pack' : i < 22 ? paradeOpen(i - 10) ? 'Pink star, ' + PLACES[placeOf(i - 10)].name : 'Lives somewhere new' : 'Something is odd...';
  Kit.popup('Wolf book', [el('p', {}, 'You have met ' + n + ' of ' + BOOK + '. Special wolves follow a pink star.'), el('div', { className: 'row' }, ...Array.from({ length: BOOK }, (q, i) => el('div', { className: 'item swatch book' + (met(i) ? '' : ' no') }, pic(wolfPic(bookLook(i)), 48), met(i) ? bookName(i) : '???', el('small', {}, met(i) ? i > 21 ? 'Very rare!' : i > 9 ? 'Special' : 'In your pack' : hint(i)))))]);
}
Kit.run(game);

// Coming back to the title after winning a parade lines up the next one
{ const toTitle = Kit.toTitle; Kit.toTitle = function () { if (S.won && S.n < PARADES - 1) { D().parade = S.n + 1; this.put(); } toTitle.call(this); }; }
