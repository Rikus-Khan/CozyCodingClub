'use strict';
/* Tiny Knight, part 1: the castle. Rooms, doors, treasure and gear are all just lists here,
   so it is easy to add a new room or a new hat. */

/* ───────── Gear ───────── */
const SWORDS = [
  { id: 'toothpick', name: 'Toothpick', note: 'Your trusty first sword.', hit: 1, reach: 27 },
  { id: 'needle', name: 'Sewing Needle', note: 'Long! It reaches far.', hit: 1, reach: 37 },
  { id: 'candy', name: 'Candy Cane', note: 'Sweet and strong. Double bonk!', hit: 2, reach: 30 },
  { id: 'pencil', name: 'Magic Pencil', note: 'Double bonk. Shoots stars when your hearts are full.', hit: 2, reach: 30, star: true },
  { id: 'icicle', name: 'Icicle', note: 'Double bonk. Makes bugs chilly and slow.', hit: 2, reach: 32, ice: true },
  { id: 'fork', name: 'Golden Fork', note: 'Long reach and a triple bonk!', hit: 3, reach: 36 },
];
const SHIELDS = [
  { id: '', name: 'No shield', note: 'Both paws free.', block: 0 },
  { id: 'button', name: 'Coat Button', note: 'Blocks 1 bonk in every room.', block: 1 },
  { id: 'cap', name: 'Bottle Cap', note: 'Blocks 1 bonk. Shots bounce off it for free.', block: 1, bounce: true },
  { id: 'cookie', name: 'Cookie Shield', note: 'Blocks 2 bonks in every room.', block: 2 },
  { id: 'walnut', name: 'Walnut Shell', note: 'Blocks 2 bonks. Shots bounce off it for free.', block: 2, bounce: true, cost: 140 },
  { id: 'watch', name: 'Pocket Watch', note: 'Blocks 3 bonks in every room.', block: 3 },
];
const HATS2 = [
  { id: '', name: 'No hat', note: 'Show off those ears!' },
  { id: 'acorn', name: 'Acorn Cap', note: 'Bugs drop hearts more often.', luck: true },
  { id: 'leaf', name: 'Leaf Hat', note: 'Walk a bit faster.', fast: true },
  { id: 'wizard', name: 'Star Hat', note: 'Your spin gets ready twice as fast.', spin: true },
  { id: 'beanie', name: 'Snow Beanie', note: 'No more slipping on ice.', grip: true },
  { id: 'party', name: 'Party Hat', note: 'Bugs drop more coins.', rich: true, cost: 60 },
  { id: 'helmet', name: 'Plume Helmet', note: 'One extra heart.', heart: true, cost: 120 },
  { id: 'spinner', name: 'Spinner Cap', note: 'Roll farther.', roll: true },
  { id: 'crown', name: 'Cheese Crown', note: 'For the hero of the castle!', heart: true },
];
const COATS = [{ id: 'grey', c: '#a3abc4', name: 'Grey' }, { id: 'brown', c: '#b98560', name: 'Brown' }, { id: 'white', c: '#f3eef4', name: 'White' }, { id: 'night', c: '#6a648a', name: 'Dark' }, { id: 'honey', c: '#ecb765', name: 'Honey' }];
const GEAR = { sword: SWORDS, shield: SHIELDS, hat: HATS2 };
const find = (list, id) => list.find(o => o.id === id) || list[0];

/* ───────── Room shapes. Each one is 13 squares wide and 9 tall ─────────
   O big thing in the way   o pot to bonk   ~ water (roll over it)   ^ tacks that pop up
   s slippery ice   h sticky honey   P star tile   L lantern   C treasure spot   S sign   N shopkeeper */
const SHAPES = {
  start: ['.............', '.o.........o.', 'oo.........oo', '.............', '.............', '.........S...', '.............', '.o.........o.', '.............'],
  open: ['.............', '.o.........o.', '.............', '.............', '......C......', '.............', '.............', '.o.........o.', '.............'],
  pots: ['oo.........oo', 'o...........o', '.............', '....O...O....', '......C......', '....O...O....', '.............', 'o...........o', 'oo.........oo'],
  pillars: ['.............', '..O.......O..', '.............', '.....o.o.....', '......C......', '.....o.o.....', '.............', '..O.......O..', '.............'],
  stream: ['.....~.....o.', '..o..~.......', '.....~..S....', '.....~.......', '..C..~.......', '.....~.......', '.....~.......', '..o..~......o', '.....~.....oo'],
  cross: ['o...........o', '.OO.......OO.', '.O.........O.', '.............', '......C......', '.............', '.O.........O.', '.OO.......OO.', 'o...........o'],
  diamond: ['.............', '...O.....O...', '..O.......O..', '.O....o....O.', '......C......', '.O....o....O.', '..O.......O..', '...O.....O...', '.............'],
  rows: ['.............', '.OOO.....OOO.', '.............', '....o...o....', '......C......', '....o...o....', '.............', '.OOO.....OOO.', '.............'],
  maze: ['.............', '.OOOO...OOOO.', '.O.........O.', '...OO.o.OO...', '......C......', '...OO.o.OO...', '.O.........O.', '.OOOO...OOOO.', '.............'],
  lamps: ['.............', '..L.......L..', '.............', '....O...O....', '......C......', '....O...O....', '.............', '..L.......L..', '.............'],
  lampmoat: ['.............', '.L..~...~..L.', '....~...~....', '~~~~~...~~~~~', '......C......', '~~~~~...~~~~~', '....~...~....', '.L..~...~..L.', '.............'],
  plates: ['.............', '.P...o.o...P.', '..O.......O..', '.............', '......C......', '.............', '..O.......O..', '.P...o.o...P.', '.............'],
  platetacks: ['.............', '.P..^...^..P.', '.^^.^...^.^^.', '....O...O....', '......C......', '....O...O....', '.^^.^...^.^^.', '.P..^...^..P.', '.............'],
  tacks: ['.............', '.o.^.....^.o.', '...^.....^...', '.^^^.....^^^.', '......C......', '.^^^.....^^^.', '...^.....^...', '.o.^.....^.o.', '.............'],
  hall: ['.............', '..^^.....^^..', '.O.........O.', '....^...^....', '......C......', '....^...^....', '.O.........O.', '..^^.....^^..', '.............'],
  pond: ['.............', '.o.........o.', '...~~...~~...', '...~~...~~...', '......C......', '...~~...~~...', '...~~...~~...', '.o.........o.', '.............'],
  isle: ['.............', '.~~~~~~~~~~~.', '.~.........~.', '.~.o.....o.~.', '.~....C....~.', '.~.o.....o.~.', '.~.........~.', '.~~~~~~~~~~~.', '.............'],
  lilies: ['..~.......~..', '..~..O.O..~..', '~~~.......~~~', '....~~.~~....', '....~.C.~....', '....~~.~~....', '~~~.......~~~', '..~..O.O..~..', '..~.......~..'],
  honey: ['.............', '.o..hhhhh..o.', '...hhhhhhh...', '..hh.....hh..', '......C......', '..hh.....hh..', '...hhhhhhh...', '.o..hhhhh..o.', '.............'],
  ice: ['.............', '.o.sssssss.o.', '..sssssssss..', '.ssssOOOssss.', '..ssss.ssss..', '.ssssOOOssss.', '..sssssssss..', '.o.sssssCs.o.', '.............'],
  rink: ['.............', '.ssssssssssss', '.ss~~sss~~ss.', '.ss~sssss~ss.', '.sssssCsssss.', '.ss~sssss~ss.', '.ss~~sss~~ss.', '.ssssssssssss', '.............'],
  icetacks: ['.............', '.ssss^.^ssss.', '.sOss^.^ssOs.', '.ssss...ssss.', '......C......', '.ssss...ssss.', '.sOss^.^ssOs.', '.ssss^.^ssss.', '.............'],
  secret: ['oo.........oo', 'o...........o', '....O...O....', '.............', '......C......', '.............', '....O...O....', 'o...........o', 'oo.........oo'],
  shop: ['.............', '.O.........O.', '....OONOO....', '.............', '.............', '.............', '.............', '.O.........O.', '.............'],
  boss: ['.............', '.o.........o.', '.............', '.............', '......C......', '.............', '.............', '.o.........o.', '.............'],
};

/* ───────── The five floors ─────────
   A room is [across, down, shape, bugs, extras].
   Doors join two rooms:  a-b is open   a=b needs a key   a#b needs the big key   a~b is a secret crack */
const FLOORS = [
  { name: 'The Pantry', boss: 'bigbeetle', tip: 'Something is munching the crumbs down here.',
    rooms: {
      start: [2, 3, 'start', '', { sign: 'The bugs took over the castle! They are so grumpy. Go up, brave mouse!' }],
      crumbs: [2, 2, 'open', 'ant ant', { gift: 'shield:button', shut: 1 }],
      stream: [1, 2, 'stream', '', { gift: 'key', sign: 'Roll over the water! And bonk any wall with a crack in it.' }],
      hub: [2, 1, 'pillars', 'ant beetle', {}],
      shop: [1, 1, 'shop', ''],
      jam: [3, 1, 'pots', 'fly fly', { gift: 'key', shut: 1 }],
      flour: [2, 0, 'cross', 'beetle beetle', { gift: 'sword:needle', shut: 1 }],
      lamps: [3, 0, 'lamps', 'ant', { gift: 'big', win: 'lamps' }],
      boss: [4, 0, 'boss', 'BOSS'],
      nook: [0, 2, 'secret', '', { gift: 'heart' }],
      nest: [4, 1, 'secret', '', { gift: 'hat:acorn' }],
    },
    doors: 'start-crumbs crumbs-stream crumbs=hub hub-shop hub-jam hub=flour flour-lamps lamps#boss stream~nook jam~nest' },
  { name: 'The Greenhouse', boss: 'queenbee', tip: 'Watch out for curled up pill bugs. Wait until they stop!',
    rooms: {
      start: [0, 2, 'start', '', { sign: 'Pill bugs curl up and bounce. Bonk them when they are dizzy.' }],
      pond: [1, 2, 'pond', 'ant fly', {}],
      pill: [1, 1, 'pillars', 'pill pill', { gift: 'key', shut: 1 }],
      hive: [1, 3, 'honey', 'bee bee', { gift: 'coins', shut: 1 }],
      hedge: [2, 2, 'maze', 'beetle bee', {}],
      stars: [2, 1, 'plates', 'pill', { gift: 'key', win: 'plates', sign: '' }],
      leaves: [2, 3, 'diamond', 'pillar ant ant', { gift: 'shield:cap', shut: 1 }],
      glass: [3, 2, 'cross', 'pillar pill', { gift: 'sword:candy', shut: 1 }],
      lilies: [3, 1, 'lilies', 'bee fly fly', { gift: 'big' }],
      shop: [3, 3, 'shop', ''],
      boss: [4, 2, 'boss', 'BOSS'],
      moss: [4, 1, 'secret', '', { gift: 'heart' }],
      root: [0, 3, 'secret', '', { gift: 'hat:leaf' }],
    },
    doors: 'start-pond pond-pill pond-hive pond=hedge hedge-stars hedge-leaves hedge=glass glass-lilies glass-shop glass#boss lilies~moss hive~root' },
  { name: 'The Library', boss: 'bookworm', tip: 'Shhh! The bookworms are hiding under the floor.',
    rooms: {
      start: [2, 4, 'start', '', { sign: 'Bookworms pop up, spit letters, then hide. Bonk the letters too!' }],
      desk: [2, 3, 'rows', 'worm ant', {}],
      moths: [1, 3, 'pillars', 'moth moth', { gift: 'key', shut: 1 }],
      tales: [3, 3, 'maze', 'worm worm', { gift: 'key', shut: 1 }],
      stacks: [2, 2, 'rows', 'silver beetle', {}],
      ink: [1, 2, 'pond', 'moth silver', { gift: 'shield:cookie', shut: 1 }],
      quiet: [0, 2, 'lampmoat', 'worm', { gift: 'coins', win: 'lamps' }],
      dusty: [3, 2, 'diamond', 'silver silver silver', { gift: 'hat:wizard', shut: 1 }],
      riddle: [2, 1, 'platetacks', 'moth', { gift: 'key', win: 'plates' }],
      scroll: [1, 1, 'hall', 'worm silver pill', { gift: 'big', shut: 1 }],
      shop: [3, 1, 'shop', ''],
      boss: [2, 0, 'boss', 'BOSS'],
      attic: [4, 2, 'secret', '', { gift: 'heart' }],
      den: [0, 3, 'secret', '', { gift: 'sword:pencil' }],
    },
    doors: 'start-desk desk-moths desk-tales desk=stacks stacks-ink stacks=dusty stacks-riddle ink-quiet riddle=scroll riddle-shop riddle#boss dusty~attic moths~den' },
  { name: 'The Clock Tower', boss: 'clockspider', tip: 'Brrr! The floor is icy, so slow down before a corner.',
    rooms: {
      start: [2, 4, 'start', '', { sign: 'Ice is slippery! When a hopping bug lands, roll away from the ring.' }],
      gears: [2, 3, 'icetacks', 'flea flea windup', {}],
      skate: [3, 3, 'ice', 'spider flea', { gift: 'key', shut: 1 }],
      hall: [1, 3, 'cross', 'windup moth', {}],
      wind: [1, 2, 'rink', 'frost flea flea', { gift: 'key', shut: 1 }],
      shop: [0, 3, 'shop', ''],
      frost: [0, 2, 'pots', 'frost spider', { gift: 'sword:icicle', shut: 1 }],
      clock: [1, 1, 'tacks', 'windup windup', {}],
      hoppers: [2, 1, 'diamond', 'spider spider flea', { gift: 'key', shut: 1 }],
      bells: [0, 1, 'lampmoat', 'frost', { gift: 'big', win: 'lamps' }],
      vault: [2, 2, 'isle', 'silver silver', { gift: 'shield:watch' }],
      peak: [3, 1, 'platetacks', 'flea flea', { gift: 'hat:beanie', win: 'plates' }],
      boss: [1, 0, 'boss', 'BOSS'],
      roost: [2, 0, 'secret', '', { gift: 'heart' }],
      hatch: [4, 3, 'secret', '', { gift: 'coins' }],
    },
    doors: 'start-gears gears-skate gears=hall hall-shop hall-wind wind-frost wind=clock clock-hoppers clock-bells hoppers=vault hoppers-peak clock#boss hoppers~roost skate~hatch' },
  { name: 'The Royal Hall', boss: 'bugking', tip: 'The Bug King is up here. So is the good cheese.',
    rooms: {
      start: [2, 4, 'start', '', { sign: 'Shield bugs block the front. Roll past them and bonk the back!' }],
      guard: [2, 3, 'hall', 'guard ant ant', {}],
      left: [1, 3, 'cross', 'stag fly', { gift: 'key', shut: 1 }],
      right: [3, 3, 'pond', 'firefly bee', { gift: 'key', shut: 1 }],
      armory: [0, 3, 'pots', 'guard guard', { gift: 'coins', shut: 1 }],
      cross: [2, 2, 'pillars', 'firefly windup', {}],
      feast: [1, 2, 'honey', 'stag pillar', { gift: 'key', shut: 1 }],
      gallery: [3, 2, 'icetacks', 'guard spider', { gift: 'key', shut: 1 }],
      jewels: [4, 2, 'isle', 'moth moth', { gift: 'coins' }],
      stair: [2, 1, 'tacks', 'stag firefly', {}],
      crown: [1, 1, 'platetacks', 'guard worm', { gift: 'big', win: 'plates' }],
      shop: [3, 1, 'shop', ''],
      boss: [2, 0, 'boss', 'BOSS'],
      silver: [4, 3, 'secret', '', { gift: 'sword:fork' }],
      cheese: [0, 2, 'secret', '', { gift: 'heart' }],
      toys: [0, 1, 'secret', '', { gift: 'hat:spinner' }],
    },
    doors: 'start-guard guard-left guard-right guard=cross left=armory cross-feast cross-gallery cross=stair gallery=jewels stair-crown stair-shop stair#boss right~silver feast~cheese crown~toys' },
];
// Turns 'a=b' into { a, b, type } so the game can use it
for (const f of FLOORS) f.links = f.doors.split(' ').map(s => { const m = s.match(/^(\w+)([-=#~])(\w+)$/); return { id: s, a: m[1], type: m[2], b: m[3] }; });

/* ───────── Music: one tune for each floor, and one for bosses ───────── */
const SONGS = [
  { step: .2, busy: .5, drum: true, chords: [[48, 60, 64, 67], [45, 57, 60, 64], [53, 60, 65, 69], [43, 59, 62, 67]], scale: [67, 69, 72, 74, 76, 79, 81] },
  { step: .22, busy: .5, chords: [[50, 62, 66, 69], [47, 59, 62, 66], [43, 59, 62, 67], [45, 57, 61, 64]], scale: [69, 71, 74, 76, 78, 81, 83] },
  { step: .27, busy: .38, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [50, 57, 62, 65], [40, 56, 59, 64]], scale: [69, 71, 72, 76, 77, 81, 83] },
  { step: .21, busy: .45, drum: true, chords: [[52, 59, 64, 67], [48, 60, 64, 67], [43, 59, 62, 67], [50, 57, 62, 66]], scale: [76, 78, 79, 83, 86, 88, 90] },
  { step: .18, busy: .55, drum: true, chords: [[46, 58, 62, 65], [43, 58, 62, 67], [51, 58, 63, 67], [41, 57, 60, 65]], scale: [70, 72, 74, 77, 79, 82, 84] },
];
const BOSS_SONG = { step: .14, busy: .5, drum: true, lead: 'square', chords: [[45, 57, 60, 64], [45, 57, 60, 65], [43, 55, 59, 62], [40, 56, 59, 64]], scale: [69, 71, 72, 74, 76, 80, 81] };
