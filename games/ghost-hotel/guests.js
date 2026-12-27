'use strict';
/* Friendly Ghost Hotel, part 1: the guests. Who they are, what they say, and how they look. */

// Every kind of ghost. "foe" is the ghost they don't get along with. It always works both ways.
const KINDS = {
  sleepy: { n: 'sleepy', c: '#cfe0ff', foe: 'disco', from: 1, emo: 'Zzz...', bug: 'snores like a tractor', bio: 'Fell asleep while checking in. Twice.' },
  baby: { n: 'baby', c: '#fff0c4', foe: 'fancy', from: 1, emo: 'Goo goo!', bug: 'chews on my hat', bio: 'First word was boo. Second word was cookie.' },
  chef: { n: 'chef', c: '#fff3ea', foe: 'sneezy', from: 1, emo: 'Tasty!', bug: 'boils cabbage at midnight', bio: 'Can only cook see-through soup.' },
  pirate: { n: 'pirate', c: '#e4def6', foe: 'tidy', from: 1, emo: 'Yarr!', bug: 'leaves sand everywhere', bio: 'Lost the treasure map. It was a napkin.' },
  cat: { n: 'cat', c: '#ffd9b0', foe: 'pup', from: 1, emo: 'Purrr', bug: 'stares at me all night', bio: 'Walks through walls, but still wants the door opened.' },
  knight: { n: 'knight', c: '#d3deee', foe: 'wizard', from: 1, emo: 'Clank!', bug: 'clanks all night', bio: 'Very brave. Except about spiders.' },
  pup: { n: 'pup', c: '#dccdff', foe: 'cat', from: 2, emo: 'Woof!', bug: 'howls at the toaster', bio: 'Chases its own tail and goes right through it.' },
  sneezy: { n: 'sneezy', c: '#d2f4dc', foe: 'chef', from: 3, emo: 'Achoo!', bug: 'sneezed in my soup', bio: 'Blew the sheets off every bed in town.' },
  disco: { n: 'disco', c: '#ffc6ea', foe: 'sleepy', from: 3, emo: 'Boogie!', bug: 'dances on the ceiling', bio: 'Knows one dance move. Does it a lot.' },
  tidy: { n: 'tidy', c: '#c4f2ee', foe: 'pirate', from: 4, emo: 'Shiny!', bug: 'keeps dusting me by mistake', bio: 'Irons the bed sheet it is wearing.' },
  fancy: { n: 'fancy', c: '#dce8d4', foe: 'baby', from: 4, emo: 'Splendid!', bug: 'tells very long stories', bio: 'Drinks tea with one tiny finger up.' },
  wizard: { n: 'wizard', c: '#d2bcff', foe: 'knight', from: 5, emo: 'Poof!', bug: 'turned my helmet into a teapot', bio: 'Tried to vanish. Was already invisible.' },
};
const the = k => 'the ' + KINDS[k].n + ' ghost';

/* ───────── What they say ───────── */
// Each line must point to one kind of room only, so the clues are always fair.
const WISH = {
  dusty: ['I love old cobwebs!', 'Dust makes me giggle.', 'Never sweep my room, please!', 'I name all my dust bunnies.', 'I draw faces in the dust.', 'Hide the broom! I like it messy.'],
  freezing: ['I sleep best in snow.', 'Brrr is my best word.', 'I packed my ice skates!', 'My snowman needs a bed too.', 'I want icicles for breakfast.', 'Warm milk? No! Frozen milk!'],
  spooky: ['Creaky floors, please!', 'I want bats for friends.', 'Is it scary? I hope so!', 'I practice saying boo all night.', 'I need a pumpkin lamp!', 'I like rooms that go bump.'],
  sunny: ['I want a ghostly tan.', 'I packed my sunglasses.', 'Sand in my sheets? Yes, please!', 'I brought a bucket and spade.', 'Palm trees make me feel tall.', 'Can I build a sandcastle?'],
  musical: ['I play piano with my nose.', 'La la la! Join in!', 'Even my snores are in tune.', 'I need a room with a beat.', 'I brought my tiny trumpet.', 'Do re mi fa so sleepy!'],
  garden: ['I want to sniff every flower.', 'My best friend is a daisy.', 'I packed a watering can.', 'Butterflies tickle me. More!', 'I want a bed of petals.', 'I talk to tulips.'],
  bubbly: ['I blow bubbles in my sleep.', 'I want to wave at fish.', 'I packed my rubber duck.', 'Glub glub! That means hello.', 'I want an octopus to hug me.', 'Seaweed is a great blanket.'],
  starry: ['I count stars, not sheep.', 'I want to nap on the moon.', 'My spaceship is parked outside.', 'Do aliens bring breakfast?', 'I packed my telescope.', 'Comets are my night lights.'],
};
const TOO = { dusty: 'Achoo! Too dusty!', freezing: 'Brrr! My sheet froze stiff!', spooky: 'Eek! A bat waved at me!', sunny: 'Too bright! I\'m melting!', musical: 'The piano played by itself!', garden: 'A daisy tickled me. No!', bubbly: 'Glub! My sheet got soggy!', starry: 'An alien took my slippers!' };
const NOUN = { dusty: 'dust', freezing: 'snow', spooky: 'bats', sunny: 'sunshine', musical: 'music', garden: 'flowers', bubbly: 'bubbles', starry: 'stars' };
// The second hint some guests give. "no" is what they say when it goes wrong.
const EXTRA = {
  top: { say: () => 'Top floor, please! I wave at owls.', no: () => 'This isn\'t the top floor!' },
  low: { say: () => 'Bottom floor, please! I\'m scared of heights.', no: () => 'This isn\'t the bottom floor!' },
  mid: { say: () => 'A middle room, please! It feels like a hug.', no: () => 'This isn\'t a middle room!' },
  edge: { say: () => 'A side room, please! Not the middle.', no: () => 'This is a middle room!' },
  quiet: { say: () => 'No neighbors, please! I need hush.', no: () => 'I can hear a neighbor!' },
  lonely: { say: () => 'I want a neighbor! I get lonely.', no: () => 'Nobody is next door. Sniff!' },
  buddy: { say: k => 'Put me next to ' + the(k) + '! We\'re pals.', no: k => 'Where is ' + the(k) + '?' },
};
const cap = s => s[0].toUpperCase() + s.slice(1), two = (a, b) => cap(NOUN[a]) + ' or ' + NOUN[b] + '? I love both!', never = a => 'No ' + NOUN[a] + ', please! Any other room is fun.';

/* ───────── Room service ───────── */
const ITEMS = [
  { id: 'cocoa', n: 'Cocoa', tip: 3, ask: ['Something hot in a mug!', 'A warm drink, please!'] },
  { id: 'cookie', n: 'Cookie', tip: 3, ask: ['Something round with chips!', 'Something crunchy to munch!'] },
  { id: 'pillow', n: 'Pillow', tip: 3, ask: ['Something soft for my head!', 'Something for a pillow fight!'] },
  { id: 'icecream', n: 'Ice cream', tip: 5, cost: 45, ask: ['Something cold in a cone!', 'A treat that melts!'] },
  { id: 'story', n: 'Storybook', tip: 6, cost: 70, ask: ['Something with pages!', 'Once upon a time, please!'] },
  { id: 'teddy', n: 'Teddy', tip: 7, cost: 100, ask: ['Something furry to hug!', 'A pal with round ears!'] },
];
ICONS.cocoa = p => { p.ball(15, 11, 4, 4, '#e8607a'); p.flat(15, 11, 2, 2, '#3a2540'); p.rect(4, 7, 11, 10, '#e8607a').rect(4, 7, 2, 10, '#ff9aaa').rect(5, 17, 9, 1, '#a83a58').rect(4, 6, 11, 3, '#6b3f30').rect(6, 5, 3, 2, '#fff').rect(10, 6, 3, 2, '#fff'); p.rect(7, 1, 1, 3, '#fff8').rect(11, 0, 1, 3, '#fff8'); };
ICONS.cookie = p => { p.ball(10, 10, 8, 8, '#d99a56', .2); [[6, 7], [12, 5], [14, 11], [8, 13], [10, 9]].forEach(([x, y]) => p.rect(x, y, 2, 2, '#5a3024')); };
ICONS.pillow = p => { p.ball(10, 11, 8.5, 6, '#a8c8ff', .5); for (const [x, y] of [[2, 6], [18, 6], [2, 16], [18, 16]]) p.ball(x, y, 1.6, 1.6, '#a8c8ff', .6); p.rect(6, 9, 8, 1, '#fff').rect(6, 12, 8, 1, '#fff'); };
ICONS.icecream = p => { p.poly([[5, 10], [15, 10], [10, 20]], '#e0a058'); p.rect(7, 12, 6, 1, '#a86a38').rect(8, 15, 4, 1, '#a86a38'); p.ball(10, 7, 6, 5, '#ff9ec8', .5); p.ball(10, 3, 1.8, 1.8, '#e2405a', .4); p.rect(6, 6, 1, 2, '#fff').rect(12, 5, 1, 2, '#ffe66d').rect(9, 8, 1, 2, '#7fe0ff'); };
ICONS.story = p => { p.rect(2, 5, 17, 12, '#4f7fd0').rect(3, 4, 7, 11, '#fff6e0').rect(11, 4, 7, 11, '#fff6e0').rect(10, 4, 1, 12, '#c9b48a'); for (let i = 0; i < 3; i++) p.rect(4, 6 + i * 3, 5, 1, '#a89878'); p.ball(14.5, 9, 2.4, 2.4, '#ffd84f', .4); };
ICONS.teddy = p => { for (const s of [-1, 1]) { p.ball(10 + s * 5, 4, 2.8, 2.8, '#b87a48'); p.ball(10 + s * 5.5, 14, 2.4, 3, '#b87a48'); } p.ball(10, 15, 5, 4.6, '#b87a48'); p.ball(10, 8, 6, 5.4, '#b87a48', .2); p.flat(10, 10, 2.8, 2, '#f0d0a0'); p.rect(7, 6, 2, 2, '#2a1a30').rect(12, 6, 2, 2, '#2a1a30').rect(9, 9, 2, 1, '#2a1a30'); p.rect(7, 13, 3, 2, '#ff6f96').rect(11, 13, 3, 2, '#ff6f96'); };
ICONS.bell = p => { p.ball(10, 11, 7.5, 7, '#ffcf5e', .3); p.g.clearRect(0, 13, 22, 9); p.rect(2, 13, 17, 3, '#8a5a3c').rect(2, 13, 17, 1, '#c08a5e').rect(9, 2, 3, 3, '#fff0b0'); };
ICONS.ghost = p => p.g.drawImage(ghostArt('plain', .5), 0, -1);
ICONS.sofa = p => { p.ball(10, 9, 8, 6, '#c86a9a', .2); p.rect(3, 9, 14, 7, '#e08ab4').rect(3, 12, 14, 1, '#a84a7c'); p.ball(3, 12, 2.6, 4, '#c86a9a'); p.ball(17, 12, 2.6, 4, '#c86a9a'); p.rect(3, 16, 2, 3, '#6b4438').rect(16, 16, 2, 3, '#6b4438'); };

/* ───────── Painting a ghost ─────────
   u is the size: 1 is about 40 pixels tall. mood: '', 'blink', 'happy', 'pout' or 'sleep' */
const ghostRamp = c => [mix(c, '#5a4a96', .5), mix(c, '#6a5cae', .24), c, mix(c, '#ffffff', .55), '#ffffff'];
function ghostArt(kind, u = 1, mood = '', gold = false) {
  return art('ghost' + [kind, u, mood, gold], 44 * u + 2, 50 * u + 2, p => {
    const K = KINDS[kind] || { c: '#eef2ff' }, col = gold ? '#ffe27a' : K.c, q = ghostRamp(col), dark = '#2c2044', cx = 22, o = 8;
    const R = (x, y, w, h, c) => p.g && (p.g.fillStyle = c, p.g.fillRect(Math.round((x) * u) + 1, Math.round((y + o) * u) + 1, Math.max(1, Math.round(w * u)), Math.max(1, Math.round(h * u))));
    const B = (x, y, a, b, c, l) => p.ball(x * u + 1, (y + o) * u + 1, a * u, b * u, c, l), F = (x, y, a, b, c) => p.flat(x * u + 1, (y + o) * u + 1, a * u, b * u, c), P = (pts, c) => p.poly(pts.map(([x, y]) => [x * u + 1, (y + o) * u + 1]), c);
    // things behind the body
    if (kind === 'cat') { for (const s of [-1, 1]) { P([[cx + s * 12, 10], [cx + s * 11, -4], [cx + s * 2, 4]], q[2]); P([[cx + s * 10, 8], [cx + s * 9.5, 0], [cx + s * 4, 5]], '#ff9fb4'); } for (let i = 0; i < 6; i++) B(36 + Math.sin(i / 2) * 2, 34 - i * 2.4, 2, 2, q); }
    if (kind === 'pup') { for (let i = 0; i < 4; i++) B(35 + i * 1.6, 31 - i * 2.4, 2.2, 2.2, q); }
    // body, wavy bottom and arms
    P([[10, 14], [34, 14], [35.5, 34], [8.5, 34]], q[2]); P([[10, 14], [14, 14], [12.5, 34], [8.5, 34]], q[3]); P([[31, 14], [34, 14], [35.5, 34], [31.5, 34]], q[1]);
    [[11.5, 0], [18.5, 0], [25.5, 0], [32, 1]].forEach(([x, k]) => F(x, 34.5, 3.6, 4.4, q[k ? 1 : 2])); R(9, 32.5, 26, 1, q[2]);
    B(cx, 14, 12.4, 12, q, .55); B(7.5, 23, 3, 3.6, q, .4); B(36.5, 23, 3, 3.6, q, -.1);
    // face
    const pup = kind === 'pup', cat = kind === 'cat', E = 5.5;
    F(cx - 9, 19.5, 2.4, 1.4, '#ffa0b8'); F(cx + 9, 19.5, 2.4, 1.4, '#ffa0b8');
    for (const s of [-1, 1]) {
      const x = cx + s * E;
      if (kind === 'pirate' && s < 0) { F(x, 14, 3.4, 3.6, '#3a2c50'); P([[10, 6], [12, 6], [34, 12], [34, 13.4]], '#3a2c50'); continue; }
      if (mood === 'happy') { R(x - 2.5, 14, 1.2, 2, dark); R(x - 1.5, 12.8, 3, 1.2, dark); R(x + 1.3, 14, 1.2, 2, dark); }
      else if (mood === 'blink' || mood === 'sleep') R(x - 2.5, 15.4, 5, 1.2, dark);
      else { F(x, 14.5, 2.5, 3.4, dark); R(x - 1.6, 12, 1.8, 1.8, '#fff'); R(x + .4, 15.8, 1, 1, '#b8a8ff'); if (mood === 'pout') P([[x - 3 * s, 10.4], [x + 3 * s, 9], [x + 3 * s, 10.2], [x - 3 * s, 11.6]], dark); if (kind === 'sleepy') { R(x - 3, 10.6, 6, 3.4, q[1]); R(x - 3, 13.6, 6, 1, dark); } }
    }
    if (mood === 'pout') { R(cx - 2, 20.4, 4, 1.2, dark); R(cx - 3, 21.4, 1.2, 1.2, dark); R(cx + 1.8, 21.4, 1.2, 1.2, dark); }
    else if (mood === 'happy') { F(cx, 21.2, 3, 2.6, dark); R(cx - 3, 18, 6, 1.6, q[2]); F(cx, 22.6, 1.6, 1, '#ff7f98'); }
    else if (kind !== 'baby') { R(cx - 2.6, 19.6, 1.2, 1.2, dark); R(cx + 1.4, 19.6, 1.2, 1.2, dark); R(cx - 1.6, 20.6, 3.2, 1.2, dark); }
    // what each guest wears
    const star = (x, y, r, c) => P(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * .45 : r; return [x + Math.cos(a) * d, y + Math.sin(a) * d]; }), c);
    if (kind === 'sleepy') { P([[10, 8], [33, 8], [28, -2], [38, 4], [40, 10], [36, 9], [30, -5], [17, -3]], '#6a86e0'); R(15, 0, 13, 1.6, '#9db4ff'); R(12, 4, 20, 1.6, '#9db4ff'); R(9.5, 6.6, 25, 3.4, '#fff'); B(38.5, 11, 2.6, 2.6, '#ffffff', .4); }
    if (kind === 'baby') { B(cx, 21.5, 3.4, 2.6, '#7fd0ff', .3); F(cx, 21.5, 1.3, 1.2, '#fff'); R(cx - 1, 0, 2, 3, '#e8b860'); R(cx, -1.6, 3, 1.6, '#e8b860'); B(cx - 6, 4, 3.2, 2.4, '#ff8fb8', .2); B(cx - 12, 5.5, 3.2, 2.4, '#ff8fb8', .2); B(cx - 9, 4.6, 1.5, 1.5, '#ffd0e0', .2); P([[13, 27], [31, 27], [22, 33]], '#fff'); R(20, 28, 4, 2, '#ff9fc0'); }
    if (kind === 'chef') { B(cx - 6, -2, 5, 4.6, '#fffaf4', .7); B(cx + 6, -2, 5, 4.6, '#fffaf4', .7); B(cx, -3.4, 6, 5, '#fffaf4', .8); R(cx - 8, 0, 16, 5, '#f2e6e0'); R(cx - 8, 4, 16, 1.4, '#d9b8c0'); B(cx - 3, 19, 3.4, 1.7, '#8a5a3c', .1); B(cx + 3, 19, 3.4, 1.7, '#8a5a3c', .1); P([[14, 26], [30, 26], [22, 31]], '#e8506a'); }
    if (kind === 'pirate') { P([[5, 7], [39, 7], [33, -2], [27, 0], [22, -6], [17, 0], [11, -2]], '#4a3868'); R(6, 6, 32, 2, '#ffcf5e'); star(22, 1.6, 3.8, '#fff'); }
    if (cat) { R(cx - 1.2, 18, 2.4, 1.4, '#ea7a90'); for (const s of [-1, 1]) { R(s > 0 ? 32 : 7, 17, 5, .8, '#8a6a7a'); R(s > 0 ? 32 : 7, 20.4, 5, .8, '#8a6a7a'); } R(11, 25.4, 22, 2, '#e8506a'); B(22, 28.4, 2.2, 2.2, '#ffcf5e', .4); }
    if (pup) { for (const s of [-1, 1]) B(cx + s * 12.4, 10, 3.6, 7.6, '#9a86d8'); F(cx, 18.2, 2.4, 1.6, dark); if (mood !== 'pout') R(cx, 21.6, 2.4, 3, '#ff7f98'); P([[11, 25], [33, 25], [22, 32]], '#4fb0d8'); R(20, 27, 1.6, 1.6, '#fff'); R(24, 26.4, 1.6, 1.6, '#fff'); }
    if (kind === 'sneezy') { F(cx, 17.8, 2.2, 1.8, '#ff6f7f'); R(9.6, 25, 25, 3.4, '#e8904a'); for (let i = 0; i < 4; i++) R(11 + i * 6, 25, 2.4, 3.4, '#ffd08a'); R(27, 28, 5, 6, '#e8904a'); R(27, 31, 5, 1.4, '#ffd08a'); B(6.4, 20.6, 3, 2.6, '#ffffff', .8); }
    if (kind === 'disco') { for (let i = 0; i <= 14; i++) { const a = Math.PI * (1 + i / 14); F(cx + Math.cos(a) * 12.6, 12 + Math.sin(a) * 13.4, 1.6, 1.6, '#7a4fd8'); } for (const s of [-1, 1]) { B(cx + s * 13, 14, 3, 4.6, '#ff5fa8', .2); } star(22, 29, 4, '#ffd84f'); }
    if (kind === 'tidy') { P([[9.6, 8], [34.4, 8], [30, 0], [22, -2.6], [14, 0]], '#ff7f98'); for (const [x, y] of [[15, 3], [21, 0], [27, 3], [20, 5]]) R(x, y, 1.8, 1.8, '#fff'); B(35, 6, 2.6, 2, '#ff7f98'); R(38, 14, 1.6, 10, '#a87350'); B(38.6, 11, 3, 4.6, '#ffe28a', .4); }
    if (kind === 'fancy') { R(13, -7, 18, 11, '#4a3f6a'); R(13, 0, 18, 2.6, '#c8506a'); R(9, 3, 26, 2.4, '#4a3f6a'); R(14.6, -6, 2, 6, '#7a6ea8'); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; R(cx + E + Math.cos(a) * 4 - .5, 14.5 + Math.sin(a) * 4.4 - .5, 1.1, 1.1, '#ffcf5e'); } P([[17, 25], [22, 27.4], [17, 30]], '#c8506a'); P([[27, 25], [22, 27.4], [27, 30]], '#c8506a'); }
    if (kind === 'knight') { B(cx, 4, 13, 8, '#9fb0cc', .1); R(9, 5, 26, 4, '#c8d4e8'); R(9, 8, 26, 1, '#6a7898'); R(21, -2, 2, 10, '#e4ecf8'); R(12, 6, 1.4, 1.4, '#6a7898'); R(31, 6, 1.4, 1.4, '#6a7898'); B(24, -5, 3.4, 2.8, '#ff5f6f', .2); B(29, -4, 3.4, 3, '#ff5f6f', .2); B(33, -.6, 2.6, 3, '#ff5f6f'); }
    if (kind === 'wizard') { P([[11, 7], [33, 7], [27, -2], [31, -8], [20, -5]], '#5a48b8'); F(22, 6.6, 15, 2.4, '#7a64d8'); star(21, 1, 2.8, '#ffe66d'); R(27, 2, 1.4, 1.4, '#ffe66d'); B(cx, 25.4, 4, 4.6, '#ffffff', .6); R(37, 14, 1.6, 9, '#a87350'); star(37.8, 12, 3.6, '#ffe66d'); }
    if (mood === 'pout') { F(cx - 9, 20, 3, 2.2, '#ff8aa4'); F(cx + 9, 20, 3, 2.2, '#ff8aa4'); }
  }, true);
}
