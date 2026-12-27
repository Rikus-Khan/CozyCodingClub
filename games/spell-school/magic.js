'use strict';
/* Spell School, part 2: the spells, the secret mixes, the animals, and how everything is painted. */

/* ───────── The eight spells, in the order you learn them ─────────
   keys: how to draw the shape with the arrow keys (U up, D down, L left, R right) */
const SPELLS = [
  { id: 'fire', name: 'Fire', shape: 'circle', c: '#ff9a4d', keys: 'LDRU', clue: 'hot', tip: 'Go all the way round, back to the start.', about: 'Lights candles and warms up soup.', jobs: ['Light the candles!', 'The soup is cold!', 'Toast a marshmallow!'] },
  { id: 'ice', name: 'Ice', shape: 'V', c: '#8fdcff', keys: 'DU', clue: 'cold', tip: 'Go down to a point, then up again.', about: 'Freezes ponds and saves snowmen.', jobs: ['The snowman is melting!', 'Make the pond slippery!', 'This drink is too warm!'] },
  { id: 'leaf', name: 'Leaf', shape: 'triangle', c: '#8ff07a', keys: 'DRU', clue: 'green', tip: 'Make three corners and end where you began.', about: 'Grows plants, hedges and salads.', jobs: ['The flower pot is empty!', 'The caterpillar is hungry!', 'Grow a new tree!'] },
  { id: 'bolt', name: 'Lightning', shape: 'zigzag', c: '#ffe66d', keys: 'RDR', clue: 'zappy', tip: 'Go across, slide down, go across again.', about: 'Wakes up robots and sleepy lamps.', jobs: ['The robot has no battery!', 'The lamp has no power!', 'Restart the toy train!'] },
  { id: 'water', name: 'Water', shape: 'wave', c: '#5fa8ff', keys: 'DUDU', clue: 'wet', tip: 'Down, up, down, up, like waves.', about: 'Fills fish ponds and washes socks.', jobs: ['The fish need a pond!', 'The flowers are thirsty!', 'Wash the muddy boots!'] },
  { id: 'wind', name: 'Wind', shape: 'spiral', c: '#c9f0e4', keys: 'LDRULD', clue: 'breezy', tip: 'Go round and round, smaller and smaller.', about: 'Lifts kites and dries wet fur.', jobs: ['The kite will not fly!', 'The sailboat is stuck!', 'Spin the windmill!'] },
  { id: 'heart', name: 'Heart', shape: 'heart', c: '#ff8fb8', keys: 'LDUL', clue: 'loving', tip: 'Start at the dip on top. Two bumps, one point.', about: 'Cheers up anyone, even grumpy cats.', jobs: ['The puppy feels sad!', 'Someone needs a hug!', 'Cheer up the grumpy cat!'] },
  { id: 'star', name: 'Star', shape: 'star', c: '#d9a8ff', keys: 'UDLRD', clue: 'sparkly', tip: 'Up, down, across, across, and home.', about: 'Grants wishes and paints the night sky.', jobs: ['The night sky is empty!', 'Someone made a wish!', 'Top the festive tree!'] },
];
const ID = SPELLS.map(s => s.id), spell = id => SPELLS[ID.indexOf(id)];

/* ───────── The 28 secret spells ─────────
   Every pair of shapes makes one. kind says what it does in duels and in the slime yard. */
const KINDS = { bonk: 'A big bonk', shield: 'Makes a shield', sleep: 'Makes them dance', heal: 'Gives a heart' };
const MIXES = [
  ['fire', 'ice', 'Hot Cocoa', 'heal', 'Snow, but cozy. Careful, it has marshmallows.'], ['fire', 'leaf', 'Campfire', 'bonk', 'Comes with a free spooky story.'],
  ['fire', 'bolt', 'Dragon Sneeze', 'bonk', 'Bless you, tiny dragon!'], ['fire', 'water', 'Bubble Bath', 'shield', 'Nobody can bonk you in the bath.'],
  ['fire', 'wind', 'Hot Air Balloon', 'bonk', 'Up, up and boing!'], ['fire', 'heart', 'Warm Hug', 'heal', 'The softest spell in the school.'],
  ['fire', 'star', 'Firework', 'bonk', 'Whee! Pop! Ooooh!'], ['ice', 'leaf', 'Snowflake Flower', 'shield', 'It blooms only on very cold days.'],
  ['ice', 'bolt', 'Ice Pop', 'bonk', 'A frozen treat with a tingle.'], ['ice', 'water', 'Penguin Splash', 'bonk', 'One penguin. One very big jump.'],
  ['ice', 'wind', 'Snow Globe', 'sleep', 'Shake it and everybody twirls.'], ['ice', 'heart', 'Ice Cream', 'heal', 'Two scoops of feeling better.'],
  ['ice', 'star', 'Northern Lights', 'sleep', 'So pretty that everyone stops to look.'], ['leaf', 'bolt', 'Popcorn Storm', 'bonk', 'Pop! Pop! Pop! Crunch.'],
  ['leaf', 'water', 'Giant Beanstalk', 'shield', 'Hide behind it. Giants not included.'], ['leaf', 'wind', 'Dandelion Wish', 'heal', 'Blow on it and think of cake.'],
  ['leaf', 'heart', 'Flower Bunch', 'heal', 'Smells like the first day of spring.'], ['leaf', 'star', 'Firefly Party', 'sleep', 'Tiny lamps that know how to dance.'],
  ['bolt', 'water', 'Tickle Eel', 'bonk', 'Zzzt! Hee hee! Zzzt!'], ['bolt', 'wind', 'Storm in a Teacup', 'bonk', 'Very small. Very loud.'],
  ['bolt', 'heart', 'Zoomies', 'shield', 'Run in circles. Nothing can catch you.'], ['bolt', 'star', 'Disco Ball', 'sleep', 'You have to dance. It is the law.'],
  ['water', 'wind', 'Bubble Storm', 'shield', 'A hundred bubbles, all on your side.'], ['water', 'heart', 'Happy Whale', 'heal', 'It sings you a splashy song.'],
  ['water', 'star', 'Moon Jelly', 'sleep', 'Wobbles gently until everyone yawns.'], ['wind', 'heart', 'Flying Letter', 'heal', 'It says: You are doing great!'],
  ['wind', 'star', 'Shooting Star', 'bonk', 'Zoom! Did you make a wish?'], ['heart', 'star', 'Rainbow', 'shield', 'The shiniest shield there is.'],
].map(([a, b, name, kind, about]) => ({ key: a + '+' + b, a, b, name, kind, about }));
const mixOf = (a, b) => MIXES.find(m => m.a === a && m.b === b || m.a === b && m.b === a);

/* ───────── Little pictures ───────── */
const eyes = (p, x, y, d = 4, c = '#2a1a30') => p.rect(x - d / 2 - 1, y, 2, 2, c).rect(x + d / 2 - 1, y, 2, 2, c);
Object.assign(ICONS, {
  fire(p) { p.poly([[10, 0], [15, 7], [17, 13], [13, 19], [7, 19], [3, 14], [5, 8], [7, 10]], '#ff7a3c'); p.poly([[10, 6], [14, 13], [12, 18], [8, 18], [6, 13]], '#ffb84a'); p.poly([[10, 11], [12, 15], [10, 18], [8, 15]], '#fff0a0'); },
  ice(p) { for (const [a, b] of [[0, 1], [.87, .5], [.87, -.5]]) for (let i = -9; i <= 9; i++) p.rect(10 + a * i - .5, 10 + b * i - .5, 2, 2, '#bfeaff'); for (const [x, y] of [[10, 3], [10, 17], [4, 6], [16, 14], [4, 14], [16, 6]]) p.flat(x + .5, y + .5, 2, 2, '#ffffff'); p.flat(10.5, 10.5, 2.5, 2.5, '#7fc8f8'); },
  leaf(p) { leafShape(p, 4, 17, 1.5, -1.5, '#6fd06a'); leafShape(p, 6, 15, 1.4, -.6, '#4fae5a'); },
  water(p) { drop(p, 10, 12, '#4f9cff'); },
  wind(p) { for (const [y, w, r] of [[6, 12, 3], [11, 14, 3], [16, 9, 2]]) { p.rect(2, y, w, 2, '#d8fff2'); p.rect(2 + w, y - r, 2, r + 1, '#a8e8d8').rect(w, y - r - 1, 3, 2, '#d8fff2'); } },
  mixer(p) { p.ball(10, 12, 8, 6.5, '#4a4668', .2); p.flat(10, 7, 7.5, 2.4, '#2a2444'); p.flat(10, 7, 6, 1.6, '#8fe07a'); p.ball(7, 4, 1.6, 1.6, '#b8f5a0', .5).ball(12, 2, 2, 2, '#b8f5a0', .5); p.rect(5, 18, 2, 2, '#2a2444').rect(14, 18, 2, 2, '#2a2444'); },
  board(p) { p.rect(1, 3, 18, 13, '#a87350').rect(3, 5, 14, 9, '#2f5a4c'); p.rect(5, 7, 5, 1, '#e8fff0').rect(5, 9, 8, 1, '#e8fff0').rect(5, 11, 6, 1, '#e8fff0'); p.rect(4, 16, 2, 4, '#7d5038').rect(14, 16, 2, 4, '#7d5038'); },
  scroll(p) { p.rect(4, 3, 12, 14, '#fff0cc').rect(2, 2, 16, 3, '#e8c98a').rect(2, 15, 16, 3, '#e8c98a'); p.rect(6, 7, 8, 1, '#a87350').rect(6, 9, 6, 1, '#a87350'); p.poly([[8, 12], [10, 14], [15, 7], [10, 16]], '#4fae5a'); },
  swords(p) { for (let i = 0; i < 13; i++) p.rect(3 + i, 3 + i, 2, 2, i < 9 ? '#e8c080' : '#8a5a3c').rect(16 - i, 3 + i, 2, 2, i < 9 ? '#c9a8ff' : '#6a4aa3'); p.flat(4, 4, 2.6, 2.6, '#ffe66d').flat(17, 4, 2.6, 2.6, '#ff9ec8'); },
  slime(p) { p.ball(10, 13, 8.5, 7, '#7fd86a', .3); p.rect(1, 17, 18, 4, '#0000'); eyes(p, 10, 11, 7); p.rect(9, 14, 3, 1, '#2a1a30'); },
  chalk(p) { for (let i = 0; i < 12; i++) p.rect(4 + i, 15 - i, 3, 3, i > 8 ? '#ff9ec8' : '#fff6e0'); p.rect(2, 18, 12, 1, '#e8fff0'); },
  hat(p) { p.flat(10, 16, 9.5, 2.6, '#6a4aa3'); p.poly([[5, 16], [15, 16], [13, 8], [15, 1], [8, 6]], '#7f5cc0'); p.rect(5, 13, 10, 2, '#ffcf5e'); },
  cup(p) { p.poly([[4, 2], [16, 2], [13, 11], [7, 11]], '#ffcf5e'); p.rect(2, 3, 2, 5, '#e0a030').rect(16, 3, 2, 5, '#e0a030').rect(9, 11, 3, 4, '#e0a030').rect(5, 15, 10, 3, '#b87a28').rect(6, 3, 2, 5, '#fff3b8'); },
  sand(p) { p.rect(4, 1, 12, 2, '#a87350').rect(4, 17, 12, 2, '#a87350'); p.poly([[5, 3], [15, 3], [10.5, 10], [15, 17], [5, 17], [9.5, 10]], '#d8f0ff'); p.poly([[7, 6], [13, 6], [10, 10]], '#ffcf5e').poly([[10, 12], [14, 17], [6, 17]], '#ffcf5e'); },
  // The secret spells, in the same order as the list above
  m0(p) { p.rect(3, 7, 11, 11, '#e86f7f').rect(3, 7, 11, 2, '#7a4a3c').rect(14, 9, 4, 2, '#e86f7f').rect(16, 11, 2, 3, '#e86f7f').rect(14, 14, 4, 2, '#e86f7f'); p.rect(5, 5, 4, 3, '#fff').rect(9, 6, 3, 3, '#ffe8f0'); p.rect(6, 1, 1, 3, '#fff').rect(10, 0, 1, 4, '#fff'); },
  m1(p) { for (let i = 0; i < 14; i++) p.rect(3 + i, 14 + i / 3, 2, 2, '#8a5a3c').rect(16 - i, 14 + i / 3, 2, 2, '#a87350'); p.poly([[10, 0], [16, 10], [13, 15], [7, 15], [4, 10]], '#ff7a3c').poly([[10, 6], [13, 12], [10, 15], [7, 12]], '#ffe07a'); },
  m2(p) { p.ball(8, 13, 6, 5, '#5fc070', .2); p.ball(7, 7, 5, 4.5, '#6fd080', .2); p.poly([[3, 4], [4, 0], [6, 4]], '#ffcf5e').poly([[8, 3], [10, 0], [11, 5]], '#ffcf5e'); eyes(p, 7, 6, 4); p.poly([[12, 8], [20, 4], [18, 8], [20, 12]], '#ff8a3c').rect(13, 7, 4, 2, '#ffe07a'); },
  m3(p) { p.rect(1, 11, 18, 6, '#fff3f6').rect(1, 11, 18, 1, '#c8b8e0').rect(3, 17, 3, 2, '#ffcf5e').rect(14, 17, 3, 2, '#ffcf5e'); for (const [x, y, r] of [[5, 9, 3], [10, 7, 4], [15, 9, 3], [8, 2, 2], [15, 3, 1.6]]) p.ball(x, y, r, r, '#bfe4ff', .9); },
  m4(p) { p.ball(10, 7, 7.5, 7, '#ff7f7f', .2); p.rect(6, 1, 2, 12, '#ffe07a').rect(12, 1, 2, 12, '#ffe07a'); p.rect(6, 14, 1, 3, '#fff').rect(13, 14, 1, 3, '#fff').rect(6, 16, 8, 4, '#a87350'); },
  m5(p) { p.ball(6, 7, 4, 4, '#a0694a', .2).ball(14, 7, 4, 4, '#f0d0a0', .2).ball(6, 15, 5, 5, '#a0694a').ball(14, 15, 5, 5, '#f0d0a0'); eyes(p, 6, 6, 3); eyes(p, 14, 6, 3); p.rect(4, 12, 12, 3, '#ff8fb8'); },
  m6(p) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; for (let r = 4; r < 10; r += 3) p.rect(10 + Math.cos(a) * r, 8 + Math.sin(a) * r * .85, 2, 2, ['#ff8fb8', '#ffe66d', '#8fdcff'][i % 3]); } p.rect(10, 9, 1, 11, '#ffb84a'); },
  m7(p) { petals(p, 10, 9, 6, 5.5, 3, '#bfeaff', '#ffffff'); p.rect(10, 15, 2, 6, '#5fae5e'); },
  m8(p) { p.rect(5, 1, 10, 13, '#8fdcff').rect(6, 0, 8, 2, '#8fdcff').rect(7, 3, 2, 9, '#dff6ff').rect(9, 14, 3, 6, '#e8c98a'); p.poly([[12, 3], [9, 8], [11, 8], [10, 12], [14, 7], [12, 7]], '#ffe66d'); },
  m9(p) { p.ball(10, 9, 6, 7.5, '#3c4468', .1); p.flat(10, 11, 4, 5, '#ffffff'); eyes(p, 10, 6, 4, '#fff'); p.dot(8, 6, '#111').dot(12, 6, '#111').rect(9, 8, 3, 2, '#ffb03a'); for (let i = 0; i < 5; i++) p.ball(2 + i * 4, 18 - i % 2, 2.4, 2, '#5fa8ff', .5); },
  m10(p) { p.ball(10, 9, 8, 8, '#a8dcff', .8); p.poly([[10, 3], [14, 13], [6, 13]], '#4fae7a').flat(10, 14, 6, 2, '#fff'); p.dot(5, 6, '#fff').dot(14, 5, '#fff').dot(15, 10, '#fff').dot(6, 10, '#fff'); p.rect(4, 16, 12, 4, '#a8623c'); },
  m11(p) { p.poly([[5, 11], [15, 11], [10, 20]], '#e8b070'); p.ball(7, 8, 4, 4, '#ff9ec8', .3).ball(13, 8, 4, 4, '#c8f0e0', .3).ball(10, 4, 4, 4, '#fff3dc', .3); p.flat(10, 0, 1.6, 1.6, '#e2405a'); },
  m12(p) { p.rect(0, 0, 20, 20, '#1c1f4c'); for (let x = 0; x < 20; x += 2) { const y = 5 + Math.sin(x * .5) * 3; p.rect(x, y, 2, 8, '#6fe0a0').rect(x, y - 3, 2, 3, '#b08fff').rect(x, y + 7, 2, 3, '#3f9f9a'); } p.rect(0, 17, 20, 3, '#e8f4ff'); },
  m13(p) { p.poly([[4, 9], [16, 9], [14, 20], [6, 20]], '#fff3e0'); for (const x of [6, 10, 14]) p.rect(x - 1, 9, 2, 11, '#ff6f7f'); for (const [x, y] of [[5, 7], [9, 5], [13, 7], [16, 3], [4, 2], [10, 0]]) p.ball(x, y + 1, 2.6, 2.4, '#fff0b8', .6); },
  m14(p) { for (let i = 0; i < 20; i++) p.rect(9 + Math.sin(i * .6) * 4, 20 - i, 3, 2, '#5fb85a'); for (const [x, y] of [[3, 14], [15, 11], [4, 6], [15, 3]]) p.ball(x, y, 3.4, 2.4, '#7fdc6a', .3); },
  m15(p) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p.rect(9 + Math.cos(a) * 3, 6 + Math.sin(a) * 3, 1, 1, '#c8d8d0').flat(10 + Math.cos(a) * 6, 7 + Math.sin(a) * 6, 1.6, 1.6, '#ffffff'); } p.flat(10, 7, 2, 2, '#c8a070'); p.rect(10, 13, 1, 8, '#5fae5e'); },
  m16(p) { petals(p, 5, 6, 5, 3, 2.2, '#ff8fb8', '#ffe07a'); petals(p, 14, 6, 5, 3, 2.2, '#ffd45e', '#ff9a4d'); petals(p, 10, 4, 5, 3, 2.2, '#c99bff', '#fff'); p.poly([[4, 10], [16, 10], [11, 20], [9, 20]], '#8fdcff').rect(7, 14, 6, 2, '#ff6f96'); },
  m17(p) { for (const [x, y] of [[5, 6], [14, 4], [10, 14]]) { p.flat(x, y + 1, 4.5, 4.5, '#ffe66d66'); p.ball(x, y, 1.8, 2.6, '#5a4060'); p.rect(x - 1, y + 2, 3, 3, '#fff08a').rect(x - 3, y - 1, 2, 2, '#e8f4ff').rect(x + 2, y - 1, 2, 2, '#e8f4ff'); } },
  m18(p) { for (let i = 0; i < 18; i++) p.ball(2 + i * .85, 11 + Math.sin(i * .7) * 5, 2.4, 2.4, '#4fc0b0', .3); p.ball(17, 7, 3.4, 3.4, '#5fd8c4', .3); eyes(p, 17, 6, 3); p.poly([[8, 0], [5, 4], [7, 4], [6, 8], [10, 3], [8, 3]], '#ffe66d'); },
  m19(p) { p.poly([[2, 10], [15, 10], [12, 18], [5, 18]], '#fff3f6').rect(15, 11, 3, 1, '#fff3f6').rect(17, 12, 1, 3, '#fff3f6').rect(14, 15, 4, 1, '#fff3f6').rect(1, 19, 15, 1, '#c8b8e0'); p.ball(6, 6, 3.6, 3, '#7a80a8', .4).ball(11, 5, 4, 3.6, '#8a90b8', .4); p.poly([[9, 7], [6, 12], [8, 12], [7, 15], [11, 10], [9, 10]], '#ffe66d'); },
  m20(p) { ICONS.pawprint(p); p.rect(0, 3, 4, 1, '#ffe66d').rect(0, 9, 3, 1, '#ffe66d').rect(0, 15, 4, 1, '#ffe66d'); },
  m21(p) { p.rect(10, 0, 1, 4, '#c9d2e6'); p.ball(10, 11, 7.5, 7.5, '#c9a8ff', .2); for (let y = 5; y < 18; y += 3) for (let x = 4; x < 17; x += 3) if ((x + y) % 2) p.rect(x, y, 2, 2, ['#ff8fb8', '#8fdcff', '#ffe66d', '#fff'][(x * y) % 4]); },
  m22(p) { for (const [x, y, r] of [[6, 6, 5], [15, 4, 3], [14, 13, 5], [5, 15, 3]]) { p.flat(x, y, r, r, '#8fd8ff').flat(x, y, r - 1, r - 1, '#cfeeff').rect(x - r / 2, y - r / 2, 2, 2, '#fff'); } },
  m23(p) { p.ball(9, 13, 8, 5.5, '#6f9cf0', .2); p.flat(8, 16, 6, 2, '#e8f4ff'); p.poly([[15, 12], [20, 6], [18, 13]], '#6f9cf0'); p.rect(4, 11, 2, 2, '#2a1a30'); p.rect(8, 3, 1, 4, '#bfeaff').rect(5, 2, 3, 2, '#bfeaff').rect(9, 2, 3, 2, '#bfeaff'); },
  m24(p) { p.ball(10, 7, 7, 6, '#c9a8ff', .5); for (let i = 0; i < 4; i++) for (let y = 0; y < 8; y++) p.rect(4 + i * 4 + Math.sin(y + i) * 1.2, 12 + y, 1, 1, '#e8d4ff'); eyes(p, 10, 7, 5); },
  m25(p) { p.rect(4, 6, 13, 10, '#fff8e8').poly([[4, 6], [17, 6], [10.5, 12]], '#e8d8c0'); p.ball(9, 11, 1.8, 1.8, '#ff5f8f').ball(12, 11, 1.8, 1.8, '#ff5f8f').poly([[8, 12], [13, 12], [10.5, 15]], '#ff5f8f'); p.poly([[4, 8], [0, 3], [0, 9]], '#dff4ff').poly([[17, 8], [20, 3], [20, 9]], '#dff4ff'); },
  m26(p) { for (let i = 0; i < 10; i++) p.rect(i, 18 - i, 3, 2, ['#8fdcff', '#ff8fb8', '#ffe66d'][i % 3]); p.g.save(); p.g.translate(3, -3); ICONS.star(p); p.g.restore(); },
  m27(p) { ['#ff7a7a', '#ffb84a', '#ffe66d', '#7fdc7a', '#6fb0ff', '#b58fff'].forEach((c, i) => p.flat(10, 17, 10 - i * 1.3, 14 - i * 1.7, c)); p.flat(10, 17, 2.6, 4, '#2c2350'); p.rect(0, 17, 21, 5, '#2c2350'); p.ball(3, 17, 3, 2.4, '#fff', .8).ball(17, 17, 3, 2.4, '#fff', .8); },
});
const mixIcon = m => icon('m' + MIXES.indexOf(m));
const spellIcon = id => icon(id);

/* ───────── Shapes as glowing magic lines ───────── */
const pathOf = (id, r) => { const s = Reader[r < 16 ? 'TINY' : 'SHOW'][id]; return Reader.even(s.map(([x, y]) => [x * r, y * r]), Math.max(24, Math.round(Reader.lengthOf(s) * r))); };
function rune(id, r, w = 3, color) {
  if (id === 'wind' && r < 16) { r += 1; w = Math.min(w, r < 12 ? 2 : 3); } const c = color || spell(id).c, s = r * 2.5 + 10;
  return art(['rune', id, r, w, c].join(), s, s, p => { const dots = pathOf(id, r), m = s / 2; for (const [x, y] of dots) p.rect(m + x - w / 2, m + y - w / 2, w, w, c); if (w > 2) for (const [x, y] of dots) p.rect(m + x - w / 2, m + y - w / 2, w - 2, w - 2, mix(c, '#ffffff', .5)); }, true);
}
// The round badge that floats over slimes and spells
function badge(x, y, id, o = {}) {
  const c = id ? spell(id).c : '#c3b8e0'; spr(art('badge' + c, 38, 38, p => { p.flat(19, 19, 17, 17, c).flat(19, 19, 15, 15, '#1d1640').flat(19, 19, 15, 13, '#251c4e'); }, true), x, y, o);
  if (!id) label('?', x, y, '#fff', 16); else spr(o.pic ? spellIcon(id) : rune(id, 9, 3), x, y);
}
function arrow(x, y, d, c = '#fff') { const p = new Px(G), k = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] }[d]; for (let i = -4; i <= 4; i++) p.rect(x + k[0] * i - 1, y + k[1] * i - 1, 2, 2, c); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.rect(x + k[0] * (4 - i) + (k[0] ? 0 : s * i) - 1, y + k[1] * (4 - i) + (k[1] ? 0 : s * i) - 1, 2, 2, c); }

/* ───────── Who is who ───────── */
const STUDENTS = [
  { id: 'cat', name: 'Cat', look: { animal: 'cat', fur: 'orange', pattern: 'tabby' } }, { id: 'wolf', name: 'Wolf', look: { animal: 'wolf', fur: 'silver' } },
  { id: 'bunny', name: 'Bunny', cost: 20, look: { animal: 'bunny', fur: 'white' } }, { id: 'fox', name: 'Fox', cost: 20, look: { animal: 'fox', fur: '#e8803c' } },
  { id: 'bear', name: 'Bear', cost: 35, look: { animal: 'bear', fur: 'brown' } }, { id: 'deer', name: 'Deer', cost: 35, look: { animal: 'deer', fur: '#c08a5a' } },
  { id: 'night', name: 'Midnight cat', cost: 60, look: { animal: 'cat', fur: 'black' } }, { id: 'mint', name: 'Minty wolf', cost: 90, look: { animal: 'wolf', fur: 'mint' } },
];
const CAPS = [{ id: 'witch', name: 'Wizard hat' }, { id: 'none', name: 'No hat' }, { id: 'leaf', name: 'Leaf hat', cost: 15 }, { id: 'bow', name: 'Big bow', cost: 15 }, { id: 'flowers', name: 'Flower crown', cost: 30 }, { id: 'mushroom', name: 'Mushroom hat', cost: 45 }];
const INKS = [{ id: 'gold', name: 'Gold ink', c: ['#ffe66d'] }, { id: 'pink', name: 'Candy ink', cost: 15, c: ['#ff9ec8'] }, { id: 'sea', name: 'Sea ink', cost: 15, c: ['#6fe0f0', '#6fb0ff'] }, { id: 'lava', name: 'Lava ink', cost: 30, c: ['#ff7a3c', '#ffb84a', '#ffe07a'] }, { id: 'galaxy', name: 'Galaxy ink', cost: 60, c: ['#b58fff', '#6f7cff', '#ff8fd8', '#ffffff'] }, { id: 'rainbow', name: 'Rainbow ink', cost: 100, c: ['#ff7a7a', '#ffb84a', '#ffe66d', '#7fdc7a', '#6fb0ff', '#b58fff'] }];
const CHARMS = [{ id: 'heart', name: 'Lucky heart', cost: 60, icon: 'heart', about: 'One more heart in duels and the slime yard.' }, { id: 'sand', name: 'Slow sand', cost: 90, icon: 'sand', about: 'Magic flies a little slower at you.' }, { id: 'spoon', name: 'Silver spoon', cost: 120, icon: 'mixer', about: 'Your mix button fills up faster.' }];
/* trick: what makes each student special in a duel */
const RIVALS = [
  { name: 'Sleepy Bear', look: { animal: 'bear', fur: 'brown', hat: 'none', scarf: '#6fa8e8' }, hp: 5, fly: 8.5, gap: 1.5, trick: '', about: 'Yawns a lot. Good for a first duel.', hi: 'Yaaawn. Let\'s go...', bye: 'Nap time! Well done.' },
  { name: 'Bouncy Bunny', look: { animal: 'bunny', fur: 'cream', hat: 'bow' }, hp: 5, fly: 7, gap: .9, trick: '', about: 'Quick feet and quick spells.', hi: 'Boing! Catch this!', bye: 'You are bouncy too!' },
  { name: 'Sneaky Fox', look: { animal: 'fox', fur: '#e8803c', hat: 'leaf' }, hp: 6, fly: 6, gap: 1.1, trick: 'hide', about: 'Hides the shape at first.', hi: 'Guess what this is!', bye: 'You saw through me!' },
  { name: 'Grumpy Cat', look: { animal: 'cat', fur: 'grey', hat: 'witch' }, hp: 7, fly: 6, gap: 1.1, trick: 'pic', about: 'Shows a picture, not the shape.', hi: 'Hmph. Know your spells?', bye: 'Hmph. Not bad.' },
  { name: 'Forest Deer', look: { animal: 'deer', fur: '#c08a5a', hat: 'flowers' }, hp: 8, fly: 7, gap: 1.2, trick: 'two', about: 'Casts two spells at once.', hi: 'One for each antler!', bye: 'What lovely magic!' },
  { name: 'Howling Wolf', look: { animal: 'wolf', fur: 'silver', hat: 'witch', scarf: '#e8607a' }, hp: 8, fly: 4.3, gap: .8, trick: '', about: 'Very fast. Stay calm!', hi: 'Awooo! Zoom!', bye: 'Awooo! You win!' },
  { name: 'Copycat', look: { animal: 'cat', fur: 'white', pattern: 'calico', hat: 'bow' }, hp: 9, fly: 6.6, gap: 1, trick: 'swap', about: 'The shape changes on the way.', hi: 'Now you see it...', bye: 'I will copy that move!' },
  { name: 'Moon Wolf', look: { animal: 'wolf', fur: '#6f78a8', hat: 'mushroom' }, hp: 9, fly: 7, gap: 1, trick: 'pair', about: 'Each spell needs two shapes.', hi: 'Double trouble!', bye: 'You shine like the moon!' },
  { name: 'Professor Owl', owl: true, look: {}, hp: 11, fly: 6.8, gap: 1, trick: 'all', about: 'The last test. Knows every trick!', hi: 'Show me everything!', bye: 'Hoo hoo! You are ready!' },
];
function owl(mood = '') {
  return art('owl' + mood, 56, 68, p => {
    const f = '#a87858'; for (const s of [-1, 1]) p.ball(28 + s * 5, 63, 4, 2.6, '#ffb84a', .2);
    p.ball(28, 46, 15, 17, f); p.flat(28, 49, 9, 12, '#f4e0c0'); for (let y = 0; y < 4; y++) for (let x = -1; x <= 1; x++) p.rect(27 + x * 6 + (y % 2) * 2 - 1, 43 + y * 5, 3, 1, '#c89a70');
    for (const s of [-1, 1]) p.ball(28 + s * 14, 47 - (mood === 'happy' ? 6 : 0), 4, mood === 'happy' ? 10 : 12, '#8a5c48');
    for (const s of [-1, 1]) p.poly([[28 + s * 8, 20], [28 + s * 17, 12], [28 + s * 15, 26]], '#8a5c48'); p.ball(28, 28, 16, 12, f);
    for (const s of [-1, 1]) { const x = 28 + s * 7; p.flat(x, 28, 7.5, 7.5, '#6a4aa3').flat(x, 28, 6.4, 6.4, '#fff6e0'); if (mood === 'blink') p.rect(x - 4, 28, 8, 1, '#2a1a30'); else if (mood === 'happy') p.rect(x - 4, 28, 2, 2, '#2a1a30').rect(x - 2, 26, 4, 2, '#2a1a30').rect(x + 2, 28, 2, 2, '#2a1a30'); else p.flat(x, 28, 3.6, 3.8, '#2a1a30').rect(x - 2, 26, 2, 2, '#fff'); }
    p.poly([[25, 31], [31, 31], [28, 37]], '#ffb03a');
    p.flat(28, 18, 14, 2.6, '#4a3688').poly([[19, 18], [37, 18], [33, 8], [36, 1], [27, 6]], '#6a4aa3'); p.rect(20, 15, 16, 2, '#ffcf5e'); p.flat(29, 11, 1.8, 1.8, '#ffe66d');
  }, true);
}
const whoArt = (r, dir, frame, mood) => r.owl ? owl(mood) : drawChar(r.look, dir, frame, mood);
function slimeArt(c, king) { return art('slime' + c + king, king ? 62 : 40, king ? 58 : 34, p => { const [x, y, a, b] = king ? [31, 40, 27, 22] : [20, 20, 17, 14]; p.ball(x, y, a, b, c, .3); p.g.clearRect(0, y + b * .62, 80, 40); p.flat(x, y + b * .55, a * .98, b * .2, ramp(c)[1]); p.flat(x - a * .4, y - b * .5, a * .2, b * .14, '#ffffff'); for (const s of [-1, 1]) p.flat(x + s * a * .35, y, king ? 4 : 2.6, king ? 5 : 3.4, '#241628').rect(x + s * a * .35 - 2, y - 2, 2, 2, '#fff').flat(x + s * a * .6, y + b * .25, 2.4, 1.4, mix(c, '#ff7a94', .6)); p.rect(x - 2, y + b * .22, 5, 2, '#241628'); if (king) p.poly([[17, 21], [15, 7], [23, 13], [31, 3], [39, 13], [47, 7], [45, 21]], '#ffcf5e').rect(17, 18, 28, 3, '#e0a030').flat(31, 14, 2.4, 2.4, '#ff6f96'); }, true); }

/* ───────── Scenery ───────── */
const candle = (p, x, y) => { p.rect(x, y, 4, 9, '#fff3dc').rect(x + 3, y, 1, 9, '#d8c0a8').rect(x + 1, y - 2, 1, 2, '#3a2a3c'); p.poly([[x + 1.5, y - 7], [x + 4, y - 3], [x + 1.5, y - 1], [x - .5, y - 3]], '#ffb84a').rect(x + 1, y - 4, 1, 2, '#fff6c0'); };
function stones(p, r, x0, y0, w, h, c) { const q = ramp(c); p.rect(x0, y0, w, h, q[1]); for (let y = 0, i = 0; y < h; y += 12, i++) for (let x = -(i % 2) * 13; x < w; x += 26) { const v = r(), a = Math.max(0, x), b = Math.min(w, x + 25); p.rect(x0 + a, y0 + y, b - a, Math.min(11, h - y), mix(c, v < .5 ? '#1c1236' : '#fff0c0', v < .5 ? v * .18 : (v - .5) * .16)); p.rect(x0 + a, y0 + y, b - a, 1, mix(c, '#fff0c0', .14)); } }
function windowArt(p, x, y, w, h) { p.flat(x + w / 2, y, w / 2 + 3, w / 2 + 3, '#7a6aa8').rect(x - 3, y, w + 6, h + 3, '#7a6aa8'); p.flat(x + w / 2, y, w / 2, w / 2, '#2a2f6c').rect(x, y, w, h, '#2a2f6c').rect(x, y + h * .5, w, h * .5, '#3d3f8a'); for (const [a, b] of [[.2, .1], [.7, .3], [.4, .6], [.8, .8]]) p.dot(x + a * w, y + b * h - 3, '#fff6c0'); p.rect(x + w / 2 - 1, y - w / 2, 2, h + w / 2, '#7a6aa8').rect(x, y + h * .4, w, 2, '#7a6aa8'); }
function shelf(p, r, x, y, w) { for (let i = 0; i < w;) { const b = 3 + Math.floor(r() * 4), h = 11 + r() * 8; if (i + b > w) break; if (r() < .12) { p.ball(x + i + 4, y - 5, 4, 5, '#8fe0c0', .4).rect(x + i + 3, y - 12, 3, 4, '#c8a070'); i += 9; continue; } const c = ['#d9607f', '#5fa8c8', '#e0a04c', '#7f6cc8', '#5fae7a'][Math.floor(r() * 5)]; p.rect(x + i, y - h, b, h, c).rect(x + i, y - h, 1, h, mix(c, '#ffffff', .35)).rect(x + i, y - h + 3, b, 1, '#ffe8b0'); i += b + 1; } p.rect(x - 2, y, w + 4, 4, '#a87350').rect(x - 2, y + 3, w + 4, 2, '#6b4438'); }
function woodFloor(p, y, c = '#7d5048') { const q = ramp(c); p.rect(0, y, W, H - y, q[2]); for (let i = 0; y + i < H; i += 11) { p.rect(0, y + i, W, 1, q[1]); for (let x = (i * 7) % 60; x < W; x += 74) p.rect(x, y + i, 1, 11, q[1]); p.rect(0, y + i + 1, W, 1, mix(c, '#fff0c0', .1)); } p.rect(0, y, W, 2, q[0]); }
function tower(p, x, y, w, h, c = '#5a4a8c', roof = '#8a4a8c') { const q = ramp(c); p.rect(x, y - h, w, h, q[2]).rect(x, y - h, 3, h, q[3]).rect(x + w - 5, y - h, 5, h, q[1]); for (let i = 0; i < h; i += 9) p.rect(x + (i * 5) % Math.max(1, w - 8), y - h + i, 6, 1, q[1]); const R = ramp(roof), t = w * 1.15; p.poly([[x + w / 2, y - h - t], [x + w + 5, y - h + 1], [x - 5, y - h + 1]], R[2]).poly([[x + w / 2, y - h - t], [x + w / 2 - 2, y - h + 1], [x - 5, y - h + 1]], R[3]).rect(x - 5, y - h, w + 10, 2, R[0]); for (let j = y - h + 12, k = 0; j < y - 12; j += 24, k++) { const wx = x + w / 2 - 3 + (k % 2 ? 4 : -4) * (w > 26); p.flat(wx + 3, j, 4, 4, '#ffdf8a').rect(wx - 1, j, 8, 7, '#ffcf6a').rect(wx + 2, j - 4, 1, 11, '#a87350'); } }
const SCENES = {
  castle(p, r) {
    sky(p, ['#141440', '#2f2a6c', '#6a4a9c', '#c87aa8']); stars(p, r, 110, H * .6); bigMoon(p, W * .78, H * .2, tall() ? 24 : 28); const g = H * .8, m = W / 2;
    for (let i = 0; i < 6; i++) p.ball(i * W / 5, g + 10, W / 6, 34, '#3a2f6c'); tower(p, m - 104, g + 6, 26, 78); tower(p, m + 78, g + 6, 26, 92); tower(p, m - 66, g + 6, 32, 116); tower(p, m + 36, g + 6, 30, 104, '#5a4a8c', '#5a6ab0'); tower(p, m - 24, g + 6, 48, 142);
    p.rect(m - 110, g - 34, 220, 42, '#5a4a8c').rect(m - 110, g - 34, 220, 2, '#8a78c0'); for (let x = m - 110; x < m + 108; x += 12) p.rect(x, g - 40, 7, 7, '#5a4a8c').rect(x, g - 40, 7, 1, '#8a78c0'); p.flat(m, g - 8, 13, 15, '#3a2438').rect(m - 13, g - 8, 26, 18, '#3a2438').flat(m, g - 8, 10, 12, '#ffcf6a').rect(m - 10, g - 8, 20, 18, '#ffb85a');
    p.rect(0, g + 5, W, H, '#3f6a5a'); p.poly([[m - 8, g + 5], [m + 8, g + 5], [m + 44, H], [m - 44, H]], '#c89a78'); grass(p, r, g + 6, W, 160, '#5fae7a'); for (let i = 0; i < 5; i++) { pine(p, i * 22, g + 14 + i * 3, 52 - i * 6, '#2f5a5c'); pine(p, W - i * 22, g + 14 + i * 3, 56 - i * 6, '#2f5a5c'); }
  },
  hall(p, r) { stones(p, r, 0, 0, W, H, '#5c4c84'); for (let x = 30; x < W; x += tall() ? 105 : 140) windowArt(p, x, 18, 22, 30); p.rect(0, H - 62, W, 62, '#8a4460').rect(0, H - 62, W, 3, '#ffcf5e'); for (let x = 0; x < W; x += 16) p.poly([[x + 8, H - 56], [x + 14, H - 50], [x + 8, H - 44], [x + 2, H - 50]], '#a85a74'); },
  room(p, r) { stones(p, r, 0, 0, W, H, '#6a5490'); const f = H - (tall() ? 126 : 82); if (tall()) { shelf(p, r, 14, 30, 100); shelf(p, r, 156, 30, 100); } else { windowArt(p, 28, 32, 26, 38); windowArt(p, 426, 32, 26, 38); shelf(p, r, 12, 104, 74); shelf(p, r, 394, 104, 74); } woodFloor(p, f); p.rect(0, f - 6, W, 6, '#a87350').rect(0, f - 6, W, 1, '#d8a878'); },
  exam(p, r) { stones(p, r, 0, 0, W, H, '#4c4a80'); const f = H - (tall() ? 126 : 82); for (let x = tall() ? 6 : 12, i = 0; x < W; x += tall() ? 222 : 66, i++) if (tall() || x < 90 || x > 370) { const c = i % 2 ? '#8a3f6c' : '#3f6a9c'; p.rect(x, 0, 38, 62, c).poly([[x, 62], [x + 38, 62], [x + 19, 78]], c).rect(x, 0, 38, 4, '#ffcf5e'); p.flat(x + 19, 32, 10, 10, '#ffcf5e').flat(x + 19, 32, 7, 7, c); } woodFloor(p, f, '#5c4668'); },
  lab(p, r) { stones(p, r, 0, 0, W, H, '#3f5a68'); const f = H - (tall() ? 126 : 82); if (tall()) { shelf(p, r, 14, 34, 100); shelf(p, r, 156, 34, 100); shelf(p, r, 10, 74, 60); shelf(p, r, 200, 74, 60); } else for (const x of [14, 360]) { shelf(p, r, x, 48, 104); shelf(p, r, x, 92, 104); shelf(p, r, x, 136, 104); } for (let x = 0; x < W; x += 9) { const l = 4 + r() * 14; p.rect(x, 0, 2, l, '#5fae7a').ball(x + 1, l, 2.6, 2, '#6fc88a'); } woodFloor(p, f, '#54506c'); },
  duel(p, r, k = 0) {
    const f = tall() ? 190 : 176;
    if (k === 0) { sky(p, ['#5fb0e8', '#a8dcf0', '#ffe8c0'], 0, f); for (let i = 0; i < 9; i++) p.ball(i * W / 8, f - 4, 34, 22 + r() * 12, '#6fb86a'); tower(p, W * .5 - 14, f - 14, 28, 60, '#a89ac8', '#d86f7f'); p.rect(0, f - 6, W, H, '#6fbf5c'); grass(p, r, f, W, 90, '#8fd86a'); }
    if (k === 1) { stones(p, r, 0, 0, W, f + 4, '#7a4c6c'); for (let x = 24; x < W; x += 100) { p.rect(x, 0, 30, 70, '#3f6a9c').poly([[x, 70], [x + 30, 70], [x + 15, 84]], '#3f6a9c').rect(x + 6, 20, 18, 3, '#ffcf5e').rect(x + 6, 28, 18, 3, '#ffcf5e'); if (x + 66 < W) windowArt(p, x + 48, 30, 20, 34); } }
    if (k === 2) { sky(p, ['#3a2a6c', '#a8508c', '#ffa07a', '#ffd8a0'], 0, f); for (let i = 0; i < 7; i++) p.ball(i * W / 6, f + 4, 44, 16 + r() * 12, '#ffd8e8', .4); for (const x of [8, W - 38]) tower(p, x, f + 8, 28, 84, '#7a5a9c', '#c85a7c'); }
    if (k >= 3) { sky(p, ['#0c0c30', '#241c5c', '#4a3080'], 0, f + 4); stars(p, r, 130, f); bigMoon(p, W * .5, 58, 26); for (let i = 0; i < 6; i++) p.ball(i * W / 5, f + 8, 50, 14, '#4c3f88'); }
    if (k !== 0) stones(p, r, 0, f, W, H - f, ['', '#6c4a5c', '#8a6078', '#4c4278'][Math.min(3, k)]); else for (let y = f + 8; y < H; y += 20) for (let x = (y % 40); x < W; x += 46) p.flat(x, y, 15, 5, '#7fcc6a');
    if (tall()) { p.ball(206, 192, 48, 15, '#8a6ab8', .2).flat(206, 189, 43, 11, '#a88ad0'); p.ball(60, 366, 48, 15, '#8a6ab8', .2).flat(60, 363, 43, 11, '#a88ad0'); } else for (const x of [66, 414]) p.ball(x, 220, 52, 14, '#8a6ab8', .2).flat(x, 217, 47, 10, '#a88ad0');
  },
  yard(p, r) {
    if (tall()) { sky(p, ['#2c2a66', '#8a4f8c', '#ff9a7a'], 0, 60); for (const x of [12, 100, 200]) tower(p, x, 66, 30, 26, '#6a5490', '#a8508c'); p.rect(0, 58, W, H, '#4f8a5c'); grass(p, r, 60, W, 60, '#6fb86a'); for (const x of [52, 135, 218]) { p.rect(x - 24, 60, 48, 300, '#5c9a64'); for (let y = 64; y < 350; y += 22) p.flat(x + (y % 5) * 5 - 10, y, 7, 3, '#69a86e'); } for (let i = 0; i < 40; i++) petals(p, r() * W, 70 + r() * 280, 5, 1.6, 1.2, ['#ff9ec8', '#ffe07a', '#c9a8ff'][i % 3], '#fff'); p.rect(0, 346, W, 6, '#a87350'); for (let x = 2; x < W; x += 18) p.rect(x, 338, 7, 24, '#c98a56').rect(x, 338, 2, 24, '#e8b078'); p.rect(0, 362, W, H, '#5c4668'); }
    else { sky(p, ['#2c2a66', '#8a4f8c', '#ff9a7a'], 0, 66); for (const x of [90, 190, 300, 420]) tower(p, x, 72, 32, 30, '#6a5490', '#a8508c'); p.rect(0, 64, W, H, '#4f8a5c'); grass(p, r, 66, W, 90, '#6fb86a'); for (const y of [104, 154, 204]) { p.rect(60, y - 13, W, 34, '#5c9a64'); for (let x = 74; x < W; x += 24) p.flat(x, y + (x % 7) - 2, 8, 3, '#69a86e'); } for (let i = 0; i < 44; i++) petals(p, 90 + r() * 390, 76 + r() * 150, 5, 1.6, 1.2, ['#ff9ec8', '#ffe07a', '#c9a8ff'][i % 3], '#fff'); p.rect(0, 64, 62, H, '#5c4668'); for (let y = 70; y < H; y += 18) p.rect(58, y, 22, 7, '#c98a56').rect(58, y, 22, 2, '#e8b078'); p.rect(66, 64, 6, H, '#a87350'); }
  },
};
const scenery = (k, n) => art('scene' + k + (n ?? ''), W, H, (p, r) => SCENES[k](p, r, n));
const halo = (w, h) => art('halo' + w + h, w, h, p => { p.flat(w / 2, w / 2, w / 2, w / 2, '#ffe07a').rect(0, w / 2, w, h, '#ffe07a'); });
const doorArt = (c, w, h) => art('door' + c + w, w, h, p => { const q = ramp(c), m = w / 2; p.flat(m, m, m, m, '#8a7ab8').rect(0, m, w, h, '#8a7ab8'); for (let i = 0; i < 9; i++) p.rect(i % 2 ? 0 : w - 4, m + i * 9, 4, 1, '#5c4c84'); p.flat(m, m, m - 5, m - 5, q[1]).rect(5, m, w - 10, h, q[1]).flat(m, m + 1, m - 7, m - 7, q[2]).rect(7, m + 1, w - 14, h, q[2]); for (let x = 14; x < w - 8; x += 9) p.rect(x, 9, 1, h, q[1]); p.rect(7, h * .5, w - 14, 3, '#4a4060').rect(7, h - 9, w - 14, 3, '#4a4060'); p.flat(w - 15, h * .72, 2.6, 2.6, '#ffcf5e'); }, true);

/* ───────── Music and sounds ───────── */
const MUSIC = {
  main: { step: .2, per: 12, busy: .5, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [40, 56, 59, 64]], scale: [69, 71, 72, 74, 76, 77, 80, 81, 84] },
  duel: { step: .16, busy: .5, drum: true, lead: 'square', chords: [[38, 53, 57, 62], [46, 53, 58, 62], [36, 55, 60, 64], [45, 52, 57, 61]], scale: [62, 65, 67, 69, 70, 73, 74, 77] },
  exam: { step: .27, busy: .3, chords: [[40, 52, 55, 59], [45, 52, 57, 60], [43, 50, 55, 59], [47, 51, 54, 59]], scale: [64, 66, 67, 71, 74, 76, 78] },
  lab: { step: .24, per: 6, busy: .55, chords: [[43, 55, 59, 62], [45, 57, 61, 64], [43, 55, 59, 66], [42, 54, 57, 61]], scale: [67, 69, 71, 73, 74, 78, 79, 83] },
};
// Every spell has its own sound
function hum(id) {
  if (!Sound.ready() || !Sound.on.sound) return; const t = Sound.ctx.currentTime, n = (f, d, l, v, ty, f2, e) => Sound.tone('sound', f, t + d, l, v, ty, f2, e), h = (d, l, v, f, q) => Sound.hiss('sound', t + d, l, v, f, q);
  ({
    fire: () => { h(0, .45, .16, 700); h(.05, .3, .1, 1800); n(180, 0, .35, .08, 'sawtooth', 420); }, ice: () => [2093, 2637, 3136, 2349].forEach((f, i) => n(f, i * .05, .3, .04, 'sine', undefined, true)),
    leaf: () => { h(0, .2, .1, 3200, 2); [392, 494, 587].forEach((f, i) => n(f, i * .07, .2, .08, 'triangle', f * 1.1)); }, bolt: () => { for (let i = 0; i < 5; i++) n(1400 - i * 210, i * .035, .05, .06, 'square', 500); h(0, .2, .16, 3500); },
    water: () => { for (let i = 0; i < 6; i++) n(380 + Math.random() * 500, i * .05, .1, .06, 'sine', 900 + Math.random() * 400); h(0, .3, .07, 1300); }, wind: () => { h(0, .6, .16, 900, 3); h(.12, .5, .12, 1500, 4); n(520, 0, .5, .03, 'sine', 900); },
    heart: () => [523, 659, 784, 1047].forEach((f, i) => n(f, i * .08, .4, .06, 'sine', undefined, true)), star: () => [1047, 1319, 1760, 2093, 2637].forEach((f, i) => n(f, i * .055, .35, .045, 'triangle', undefined, true)),
    scratch: () => h(0, .05, .035, 2600, 3), fizz: () => { h(0, .3, .1, 1100); n(330, 0, .3, .06, 'triangle', 170); }, brew: () => { for (let i = 0; i < 9; i++) n(160 + i * 45, i * .09, .12, .08, 'sine', 300 + i * 60); }, throw: () => { h(0, .2, .1, 1200, 2); n(300, 0, .22, .07, 'triangle', 620); },
    arrow: () => n(620, 0, .08, .06, 'triangle', 760), secret: () => [523, 784, 659, 1047, 1319, 1568].forEach((f, i) => n(f, i * .09, .5, .07, 'triangle', undefined, true)), shield: () => { n(880, 0, .3, .08, 'sine', 440); n(1320, .03, .3, .05, 'sine', 700, true); },
  })[id]?.();
}
