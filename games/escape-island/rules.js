'use strict';
/* Escape the Island, part 1: the rules.
   No pictures in here! This file knows where things hide, what fits together,
   what each puzzle needs, and what the parrot should say when you are stuck. */

const PLACES = [
  { id: 'hill', name: 'Lighthouse Hill', short: 'Hill' }, { id: 'beach', name: 'Sunny Beach', short: 'Beach' }, { id: 'jungle', name: 'Chatty Jungle', short: 'Jungle' },
  { id: 'lagoon', name: 'Lily Lagoon', short: 'Lagoon' }, { id: 'cave', name: 'Sparkle Cave', short: 'Cave' }];
const placeOf = id => PLACES.find(p => p.id === id);

/* ───────── Things you can carry ───────── */
const ITEMS = {
  shovel: ['shovel', 'Perfect for digging holes and feeling like a pirate.'], stick: ['long stick', 'Very long. It would reach higher with something on the end.'],
  hook: ['bent hook', 'Good for grabbing. Bad for tickling.'], jar: ['empty jar', 'Something tiny and glowy could ride in here.'],
  bucket: ['bucket', 'A bucket! It holds gloopy stuff.'], needle: ['big needle', 'For sewing. It needs some thread.'],
  grabber: ['grabber', 'A stick with a hook. It reaches things way up high!'], banana: ['bananas', 'A bunch of bananas. Somebody would love these.'],
  key: ['rusty key', 'It smells like seaweed. What does it open?'], lantern: ['empty lantern', 'It has no light inside. Poor lantern.'],
  saw: ['saw', 'Great for turning logs into planks.'], flies: ['firefly jar', 'The fireflies are having a party in there.'],
  lamp: ['firefly lantern', 'So bright! No dark place can scare us now.'], thread: ['silky thread', 'Made by a spider. Super strong.'],
  sewing: ['needle and thread', 'Ready to mend something with a big rip in it.'], rag: ['ripped sail', 'A sail with a big hole. It needs sewing.'],
  sail: ['mended sail', 'Good as new! Put it on the boat.'], wheel: ['ship wheel', 'For steering the boat. Whee!'],
  plank: ['plank', 'It fits the hole in the boat, but it needs something sticky.'], sap: ['bucket of sap', 'Stickier than jam. Good for gluing wood.'],
  patch: ['sticky plank', 'Slap this on the hole in the boat!'], lotus: ['lotus flower', 'It smells like candy. A hungry nose would love it.'],
  rope: ['rope', 'Strong rope for the boat. A bit chewed.'],
};
// What fits together with what
const RECIPES = [['stick', 'hook', 'grabber', 'Click! Stick plus hook makes a grabber!'], ['flies', 'lantern', 'lamp', 'The fireflies love their new house. It glows!'],
  ['needle', 'thread', 'sewing', 'You threaded the needle on the first try. Show off!'], ['sewing', 'rag', 'sail', 'Stitch, stitch, stitch! The sail is mended!'], ['plank', 'sap', 'patch', 'Splat! One very sticky plank.']];
const PARTS = [['patch', 'Fix the hole'], ['rope', 'Tie the mast'], ['sail', 'Hang the sail'], ['wheel', 'Add the wheel']];

/* ───────── What changes in every new game ───────── */
const HIDES = { sandcastle: 'beach', barrel: 'beach', bush: 'jungle', stump: 'jungle', reeds: 'lagoon', crates: 'hill' };
const HIDE_NAME = { sandcastle: 'sandcastle', barrel: 'barrel', bush: 'bush', stump: 'tree stump', reeds: 'tall reeds', crates: 'crates' };
const LOOSE = ['shovel', 'stick', 'hook', 'jar', 'bucket', 'needle'];
const MARKS = [['ball', 'beach ball'], ['starfish', 'starfish'], ['coral', 'pink coral'], ['driftwood', 'driftwood'], ['anchor', 'old anchor']];
const JUNK = ['You dug up an old boot. It is not your size.', 'A worm waves hello. You cover it back up.', 'You found... more sand! Wow!', 'A spoon! But there is no soup.'];
const BEASTS = ['fish', 'bird', 'turtle', 'snake', 'frog', 'butterfly'];
const GEMS = [['red', '#ff5f6e'], ['yellow', '#ffd23f'], ['green', '#4fd87a'], ['blue', '#4fa8ff'], ['purple', '#b878ff']];
const COUNTS = [['crab', 'crabs', 'beach'], ['mushroom', 'mushrooms', 'jungle'], ['duck', 'ducks', 'lagoon'], ['tulip', 'tulips', 'hill'], ['bat', 'bats', 'cave']];
const ROWS = ['top', 'middle', 'bottom'];
const mixUp = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };

function newIsland() {
  const hide = {}, spots = Object.keys(HIDES); mixUp(LOOSE).forEach((it, i) => hide[spots[i]] = it);
  const gems = [rand(5)]; while (gems.length < 4) { const g = rand(5); if (g !== gems[gems.length - 1]) gems.push(g); }   // never the same color twice in a row
  const s = {
    v: 1, place: 'beach', bag: [], done: {}, seen: {}, shells: {}, t: 0, hints: 0, tip: null, stuck: null, hide,
    dig: rand(5), dug: {}, junk: 0, beasts: mixUp([0, 1, 2, 3, 4, 5]).slice(0, 3), gems, path: Array.from({ length: 4 }, () => rand(3)),
    count: COUNTS.map(() => 2 + rand(5)), from: COUNTS.map(() => rand(6)), order: mixUp([0, 1, 2, 3, 4]).slice(0, 3),
    heads: [0, 0, 0], tune: 0, dial: [1, 1, 1], hop: 0,
  };
  if (s.path.every(p => p === s.path[0])) s.path[2] = (s.path[2] + 1) % 3;
  return s;
}
// Checks a saved game piece by piece. A broken save gives null, and then we make a new island.
function checkSave(o) {
  try {
    if (!o || o.v !== 1) return null; const f = newIsland(), num = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, list = (l, n, a, b) => Array.isArray(l) && l.length === n && l.every(v => num(v, a, b));
    const must = placeOf(o.place) && Array.isArray(o.bag) && o.bag.every(i => ITEMS[i]) && o.done && typeof o.done === 'object' && num(o.dig, 0, 4) && list(o.beasts, 3, 0, 5) && list(o.gems, 4, 0, 4) && list(o.path, 4, 0, 2) && list(o.count, 5, 2, 6) && list(o.order, 3, 0, 4) && o.hide && LOOSE.every(i => Object.keys(HIDES).some(h => o.hide[h] === i));
    if (!must) return null; const s = { ...f, ...JSON.parse(JSON.stringify(o)) };
    for (const k of ['seen', 'shells', 'dug']) if (!s[k] || typeof s[k] !== 'object') s[k] = {};
    if (!list(s.heads, 3, 0, 5)) s.heads = [0, 0, 0]; if (!list(s.dial, 3, 1, 9)) s.dial = [1, 1, 1]; if (!list(s.from, 5, 0, 5)) s.from = f.from;
    if (!num(s.tune, 0, 3)) s.tune = 0; if (!num(s.hop, 0, 3)) s.hop = 0; if (!num(s.junk, 0, 99)) s.junk = 0; for (const k of ['t', 'hints']) if (!(s[k] >= 0)) s[k] = 0;
    if (!s.tip || !STEPS[s.tip.id]) s.tip = null; if (!STEPS[s.stuck]) s.stuck = null; return s;
  } catch (e) { return null; }
}

/* ───────── Doing things ─────────
   Every action gives back { say, fx, got, open }: words for the parrot, a sound, a new item, and a close-up to show. */
const holds = (s, i) => s.bag.includes(i);
const drops = (s, i) => { s.bag = s.bag.filter(b => b !== i); };
const gets = (s, i, say, more = {}) => { s.bag.push(i); return { say, got: i, fx: 'pick', ...more }; };
const parts = s => PARTS.filter(([p]) => s.done['fix_' + p]).length;
const NOPE = ['Nice try, but that does nothing.', 'Hmm, nope! I would try something else.', 'Those two are not friends.', 'Squawk! That is silly. I like it, but no.'];

function combine(s, a, b) {
  const r = RECIPES.find(r => r.includes(a) && r.includes(b) && a !== b && r.indexOf(a) < 2 && r.indexOf(b) < 2); if (!r) return null;
  drops(s, a); drops(s, b); s.done[r[2]] = true; return gets(s, r[2], r[3], { fx: 'good' });
}
function use(s, id, item = null) {
  const D = s.done, no = say => ({ say, fx: 'click' }), wrong = () => ({ say: pick(NOPE), fx: 'bad' });
  if (HIDES[id]) {
    if (D['search_' + id]) return no('We already looked in the ' + HIDE_NAME[id] + '. Only a sleepy bug in there.');
    D['search_' + id] = true; const it = s.hide[id]; D[it] = true; return gets(s, it, 'You found ' + (it === 'jar' ? 'an ' : 'a ') + ITEMS[it][0] + '! ' + ITEMS[it][1]);
  }
  const mark = MARKS.findIndex(m => m[0] === id);
  if (mark >= 0) {
    if (s.dug[mark]) return no('We already dug a hole here. It is a very nice hole.');
    if (item !== 'shovel') { if (item) return wrong(); if (!D.dig) s.stuck = 'dig'; return no(D.dig ? 'Just a nice ' + MARKS[mark][1] + ' now.' : 'The sand by the ' + MARKS[mark][1] + ' is soft. Something could be buried here!'); }
    s.dug[mark] = true; if (mark === s.dig) { D.dig = true; drops(s, 'shovel'); return gets(s, 'key', 'Clonk! A rusty key! The shovel broke, but who cares!', { fx: 'dig' }); }
    s.stuck = 'dig'; return { say: JUNK[s.junk++ % JUNK.length], fx: 'dig' };
  }
  const count = COUNTS.find(c => c[0] === id); if (count) return no({ crab: 'Snip snip! Count all the crabs, but watch your toes.', mushroom: 'Red spotty mushrooms. Count them, but do not lick them.', duck: 'Quack! These ducks sit still so nicely. Easy to count!', tulip: 'Pretty red tulips. How many can you count?', bat: 'Sleepy bats. Shh! Count them quietly.' }[id]);
  switch (id) {
    case 'bottle': D.map = true; return { say: 'A map of the island in a bottle! Tap the map or the arrows to explore.', fx: 'good' };
    case 'palm': return no(['Bonk! A coconut fell on my head. Rude.', 'This palm tree is great for naps.', 'No more coconuts. I ate them. Sorry!'][rand(3)]);
    case 'boat': {
      if (item) {
        if (!PARTS.some(p => p[0] === item)) { if (item === 'plank') { s.stuck = 'patch'; return { say: 'It fits the hole, but it falls right off. We need something sticky!', fx: 'bad' }; } if (item === 'rag') { s.stuck = 'sail'; return { say: 'The wind would blow right through that rip. Can we mend it?', fx: 'bad' }; } return wrong(); }
        drops(s, item); D['fix_' + item] = true; const n = 4 - parts(s);
        return { say: { patch: 'Slap! No more hole!', rope: 'Tied up tight!', sail: 'What a beautiful sail!', wheel: 'Now we can steer!' }[item] + (n ? ' ' + n + ' more to go!' : ' The boat is ready! Tap it to sail home!'), fx: 'win', fixed: item };
      }
      if (parts(s) === 4) { D.launch = true; return { say: 'Anchors away! Home, here we come!', fx: 'win', sail: true }; }
      return { say: 'Our poor boat! It needs ' + (4 - parts(s)) + ' more thing' + (parts(s) === 3 ? '' : 's') + ' before we can sail home.', fx: 'click', open: 'boat' };
    }
    case 'bananas': if (D.banana) return no('One banana is left. That one is mine.'); if (item === 'grabber') { D.banana = true; drops(s, 'grabber'); return gets(s, 'banana', 'Got them! The grabber snapped, but look, bananas!'); } if (item) return item === 'stick' || item === 'hook' ? (s.stuck = 'banana', { say: 'So close! A stick AND a hook together might do it.', fx: 'bad' }) : wrong(); s.stuck = 'banana'; return no('Bananas! But they are way too high to reach.');
    case 'monkey': if (D.monkey) return { say: 'The monkey is full and happy. Here is that picture again!', fx: 'click', open: 'note' }; if (item === 'banana') { D.monkey = s.seen.note = true; drops(s, 'banana'); return { say: 'Yum! The monkey gives you a drawing. X marks the spot!', fx: 'good', open: 'note' }; } if (item) return { say: 'The monkey sniffs it and gives it back. It only wants fruit.', fx: 'bad' }; s.stuck = 'monkey'; return no('The monkey rubs its tummy. It is holding a drawing!');
    case 'totem': s.seen.totem = true; return { say: 'A wooden pole with three animals. Look from top to bottom!', fx: 'click', open: 'totem' };
    case 'fireflies': if (D.flies) return no('The other fireflies are dancing. Do not disturb the disco.'); if (item === 'jar') { D.flies = true; drops(s, 'jar'); return gets(s, 'flies', 'Come in, little lights! The jar is glowing.', { fx: 'gem' }); } if (item) return wrong(); s.stuck = 'flies'; return no('Fireflies! They tickle when you grab them. We need something to put them in.');
    case 'log': if (D.plank) return no('We only need one plank. The ants need the rest.'); if (item === 'saw') { D.plank = true; drops(s, 'saw'); return gets(s, 'plank', 'Zzzip, zzzip! One plank! The saw is all worn out now.', { fx: 'stone' }); } if (item) return wrong(); s.stuck = 'plank'; return no('A fallen log. It could be a plank, but my beak is too small to cut it.');
    case 'saptree': if (D.sap) return no('Drip, drop. Enough sticky stuff for today.'); if (item === 'bucket') { D.sap = true; drops(s, 'bucket'); return gets(s, 'sap', 'Glug, glug! A bucket full of sticky sap.', { fx: 'water' }); } if (item) return { say: 'Now it is a little bit sticky. That did not help.', fx: 'bad' }; s.stuck = 'sap'; return no('Sticky sap drips from this tree. My foot got stuck once. We need a bucket.');
    case 'heads': if (D.heads) return no('The stone animals look very proud of you.'); if (item) return wrong(); return { say: 'Three stone blocks that turn! Which animal goes where?', fx: 'click', open: 'heads' };
    case 'waterfall': if (D.heads) return { go: 'cave', fx: 'step' }; if (item === 'bucket') return { say: 'The bucket is full. Now it is empty again. Fun!', fx: 'water' }; s.stuck = 'heads'; return { say: 'There is something dark behind the waterfall. Can we stop the water?', fx: 'water' };
    case 'pads': if (D.lotus) return no('The frog is practicing its big jumps.'); if (item) return wrong(); return { say: 'A sweet lotus flower! Watch where the frog hops, then hop the same way.', fx: 'click', open: 'pads' };
    case 'telescope': s.seen.scope = true; return { say: 'I see a tiny ship with four flags! Remember the colors from left to right.', fx: 'click', open: 'scope' };
    case 'door': if (D.door) return { say: 'It is dusty and cozy in here.', fx: 'click', open: 'room' }; if (item === 'key') { D.door = true; drops(s, 'key'); return { say: 'Creeeak! The lighthouse is open!', fx: 'door', open: 'room' }; } if (item) return { say: 'That is not a key. I am a bird and even I know that.', fx: 'bad' }; s.stuck = 'door'; return no('Locked! The keyhole is rusty. We need a rusty key.');
    case 'lantern': if (D.lantern) return no('Nothing here.'); D.lantern = true; return gets(s, 'lantern', 'You took the lantern. There is no light in it yet.');
    case 'saw': if (D.saw) return no('Nothing here.'); D.saw = true; return gets(s, 'saw', 'You took the saw. Careful, it is toothy!');
    case 'poster': s.seen.poster = true; return { say: 'A poster with a chest on it! Count these three things for the secret numbers.', fx: 'click', open: 'poster' };
    case 'goat': if (D.rope) return no('The goat is wearing petals on its nose. Very fancy.'); if (item === 'lotus') { D.rope = true; drops(s, 'lotus'); return gets(s, 'rope', 'Munch! The goat loves the lotus. It gets up, and you grab the rope!'); } if (item === 'banana') return { say: 'The goat shakes its head. Only sweet flowers for this goat!', fx: 'bad' }; if (item) return { say: 'The goat tries to eat it. Quick, take it back!', fx: 'bad' }; s.stuck = 'rope'; return no('This goat is sitting on our rope! It says it will only move for a sweet flower.');
    case 'dark': if (item === 'lamp') { D.light = true; drops(s, 'lamp'); return { say: 'Wow! The whole cave sparkles! I was not scared at all.', fx: 'gem' }; } if (item === 'flies') { s.stuck = 'light'; return { say: 'Their light is too small in the jar. A real lantern would help.', fx: 'bad' }; } if (item === 'lantern') { s.stuck = 'light'; return { say: 'The lantern is empty. It needs something glowy inside.', fx: 'bad' }; } if (item) return wrong(); s.stuck = 'light'; return no('It is so dark! Something is sparkling in there. We need a light.');
    case 'crystals': if (D.rag) return no('The crystals hum a happy tune.'); if (item) return wrong(); return { say: 'Singing crystals! They want to be tapped in the right order.', fx: 'click', open: 'crystals' };
    case 'painting': return no('A cave drawing: a telescope, then flags, then crystals. I think it is a clue!');
    case 'spider': if (D.thread) return no('The spider is knitting eight tiny socks.'); D.thread = true; return gets(s, 'thread', 'The friendly spider gives you some silky thread. Thank you!');
    case 'chest': if (D.wheel) return no('The chest is empty. I checked twice.'); if (item) return { say: 'This chest opens with numbers, not with things.', fx: 'bad' }; return { say: 'A chest with three numbers. Somebody must have left a clue!', fx: 'click', open: 'chest' };
  }
  return no('Hmm, nothing here.');
}
/* The four code puzzles. Each one gives back what happened. */
function turnHead(s, i, d) { if (s.done.heads) return {}; s.heads[i] = (s.heads[i] + d + 6) % 6; if (s.heads.every((h, j) => h === s.beasts[j])) { s.done.heads = true; return { say: 'Rumble! The waterfall opens like a curtain. There is a cave!', fx: 'win', solved: true }; } return { fx: 'stone' }; }
function tapGem(s, g) {
  if (s.done.rag) return {};
  if (g !== s.gems[s.tune]) { const again = g === s.gems[0]; s.tune = again ? 1 : 0; s.stuck = 'rag'; return { say: 'Oops, wrong order! The crystals start their song again.', note: g, miss: true }; }
  if (++s.tune === 4) { s.tune = 0; s.done.rag = true; return gets(s, 'rag', 'What a song! A secret drawer slides open with an old sail inside!', { note: g, fx: 'win', solved: true }); } return { note: g };
}
function turnDial(s, i, d) { if (s.done.wheel) return {}; s.dial[i] = (s.dial[i] - 1 + d + 9) % 9 + 1; if (s.dial.every((v, j) => v === s.count[s.order[j]])) { s.done.wheel = true; return gets(s, 'wheel', 'Click, clack, open! There is a ship wheel in the chest!', { fx: 'win', solved: true }); } return { fx: 'flip' }; }
function hopPad(s, row) { if (s.done.lotus) return {}; if (row !== s.path[s.hop]) { s.hop = 0; s.stuck = 'lotus'; return { say: 'Splash! That one sank. Back to the start, soggy paws.', fx: 'water', miss: true }; } if (++s.hop === 4) { s.hop = 0; s.done.lotus = true; return gets(s, 'lotus', 'You made it across and picked the lotus flower!', { fx: 'win', solved: true }); } return { fx: 'jump', hop: true }; }

/* ───────── The parrot's brain ─────────
   Every step of the adventure: what must happen first, where it is, and three hints that get clearer. */
const found = (s, it) => Object.keys(HIDES).find(h => s.hide[h] === it);
const STEPS = {
  map: { at: 'beach', spot: () => 'bottle', tips: ['Something washed up on the sand. It looks like glass!', 'There is a bottle on the beach. Tap it!', 'Tap the bottle right there in the sand!'] },
  totem: { ok: s => s.seen.totem || s.done.heads, needs: ['map'], at: 'jungle', spot: () => 'totem', tips: ['Somebody carved animals on something tall.', 'Look at the tall wooden pole in the jungle.', 'Go to the jungle and tap the animal pole on the left.'] },
  heads: { needs: ['map', 'totem'], at: 'lagoon', spot: () => 'heads', tips: ['The stone blocks at the lagoon turn. Remember the animal pole?', 'Make the stone blocks match the pole in the jungle, from top to bottom.', s => 'Turn the stones to ' + s.beasts.map(b => BEASTS[b]).join(', then ') + '. Top to bottom!'] },
  lotus: { needs: ['map'], at: 'lagoon', spot: () => 'pads', tips: ['That frog at the lagoon knows which lily pads are safe.', 'Tap the lily pads at the lagoon and copy the hopping frog.', s => 'Hop on these lily pads: ' + s.path.map(p => ROWS[p]).join(', ') + '.'] },
  rope: { needs: ['lotus'], at: 'hill', spot: () => 'goat', item: 'lotus', tips: ['Who likes sweet flowers? Somebody with horns!', 'The goat on the hill wants your lotus flower.', 'Tap the lotus flower in your bag, then tap the goat on the hill.'] },
  grabber: { needs: ['stick', 'hook'], mix: true, tips: ['Your stick is long. Your hook is grabby. Hmm!', 'You can put two things in your bag together.', 'Tap the stick in your bag, then tap the hook.'] },
  banana: { needs: ['grabber'], at: 'jungle', spot: () => 'bananas', item: 'grabber', tips: ['Your grabber can reach very high things. Yummy things!', 'Use the grabber on the bananas in the jungle.', 'Tap the grabber in your bag, then tap the bananas in the jungle.'] },
  monkey: { needs: ['banana'], at: 'jungle', spot: () => 'monkey', item: 'banana', tips: ['Somebody furry loves bananas.', 'The monkey in the jungle wants your bananas.', 'Tap the bananas in your bag, then tap the monkey.'] },
  dig: { needs: ['shovel', 'monkey'], at: 'beach', spot: s => MARKS[s.dig][0], item: 'shovel', tips: ['The monkey\'s drawing shows where to dig. Look in your clue book.', s => 'X marks the spot next to the ' + MARKS[s.dig][1] + ' on the beach.', s => 'Tap the shovel in your bag, then tap the ' + MARKS[s.dig][1] + ' on the beach.'] },
  door: { needs: ['dig'], at: 'hill', spot: () => 'door', item: 'key', tips: ['A rusty key! Now where is a rusty lock?', 'The key fits the lighthouse door on the hill.', 'Tap the key in your bag, then tap the lighthouse door.'] },
  lantern: { needs: ['door'], at: 'hill', spot: () => 'door', view: 'room', tips: ['Did you take everything from the lighthouse?', 'There is a lantern on the lighthouse shelf.', 'Tap the lighthouse door, then tap the lantern.'] },
  saw: { needs: ['door'], at: 'hill', spot: () => 'door', view: 'room', tips: ['Did you take everything from the lighthouse?', 'There is a saw on the lighthouse wall.', 'Tap the lighthouse door, then tap the saw.'] },
  poster: { ok: s => s.seen.poster || s.done.wheel, needs: ['door'], at: 'hill', spot: () => 'door', view: 'room', tips: ['The lighthouse has something to read on the wall.', 'Take a good look at the poster inside the lighthouse.', 'Tap the lighthouse door, then tap the poster.'] },
  flies: { needs: ['jar'], at: 'jungle', spot: () => 'fireflies', item: 'jar', tips: ['What could we put in the empty jar? Something glowy!', 'Catch the fireflies in the jungle with your jar.', 'Tap the jar in your bag, then tap the fireflies in the jungle.'] },
  lamp: { needs: ['flies', 'lantern'], mix: true, tips: ['A lantern with no light, and lights with no lantern!', 'Put the fireflies into the lantern.', 'Tap the firefly jar in your bag, then tap the lantern.'] },
  light: { needs: ['heads', 'lamp'], at: 'cave', spot: () => 'dark', item: 'lamp', tips: ['Now we have a light. Who needs one? The dark place!', 'Use the firefly lantern in the dark cave.', 'Tap the firefly lantern in your bag, then tap the dark cave.'] },
  scope: { ok: s => s.seen.scope || s.done.rag, needs: ['map'], at: 'hill', spot: () => 'telescope', tips: ['From the hill you can see very, very far.', 'Look through the telescope on the hill.', 'Go to the hill and tap the telescope.'] },
  rag: { needs: ['light', 'scope'], at: 'cave', spot: () => 'crystals', tips: ['The crystals have the same colors as the flags on that tiny ship.', 'Tap the crystals in the order of the ship\'s flags, from left to right.', s => 'Tap the crystals: ' + s.gems.map(g => GEMS[g][0]).join(', ') + '.'] },
  thread: { needs: ['light'], at: 'cave', spot: () => 'spider', tips: ['Somebody in the cave makes lovely thread.', 'Say hello to the friendly spider in the cave.', 'Tap the little spider in the cave.'] },
  sewing: { needs: ['needle', 'thread'], mix: true, tips: ['You have a needle and you have thread. Hmm!', 'Put the thread through the needle.', 'Tap the needle in your bag, then tap the thread.'] },
  sail: { needs: ['sewing', 'rag'], mix: true, tips: ['That sail has a big rip. Can you sew?', 'Use your needle and thread on the ripped sail.', 'Tap the needle and thread in your bag, then tap the ripped sail.'] },
  wheel: { needs: ['light', 'poster'], at: 'cave', spot: () => 'chest', tips: ['The chest needs three numbers. The lighthouse poster shows what to count.', s => 'Count the ' + s.order.map(o => COUNTS[o][1] + ' (' + COUNTS[o][2] + ')').join(', ') + '. That is your code!', s => 'I counted! The chest code is ' + s.order.map(o => s.count[o]).join(', ') + '. Squawk!'] },
  plank: { needs: ['saw'], at: 'jungle', spot: () => 'log', item: 'saw', tips: ['We need wood, and you have a saw.', 'Saw the fallen log in the jungle.', 'Tap the saw in your bag, then tap the log in the jungle.'] },
  sap: { needs: ['bucket'], at: 'jungle', spot: () => 'saptree', item: 'bucket', tips: ['An empty bucket is a sad bucket. Fill it with something sticky!', 'A tree in the jungle drips sticky sap.', 'Tap the bucket in your bag, then tap the dripping tree in the jungle.'] },
  patch: { needs: ['plank', 'sap'], mix: true, tips: ['Wood does not stick by itself.', 'Put the sticky sap on the plank.', 'Tap the plank in your bag, then tap the bucket of sap.'] },
  launch: { needs: ['fix_patch', 'fix_rope', 'fix_sail', 'fix_wheel'], at: 'beach', spot: () => 'boat', tips: ['The boat looks ready to me!', 'Tap the boat on the beach to sail home.', 'Tap the boat! Tap it, tap it, tap it!'] },
};
for (const it of LOOSE) STEPS[it] = { needs: ['map'], at: s => HIDES[found(s, it)], spot: s => found(s, it), tips: ['We have not looked everywhere yet. Peek inside things!', s => 'I think I saw a ' + ITEMS[it][0].replace('empty ', '') + ' at the ' + placeOf(HIDES[found(s, it)]).short.toLowerCase() + '.', s => 'Look in the ' + HIDE_NAME[found(s, it)] + ' at the ' + placeOf(HIDES[found(s, it)]).short.toLowerCase() + '.'] };
for (const [p] of PARTS) STEPS['fix_' + p] = { needs: [p], at: 'beach', spot: () => 'boat', item: p, tips: ['You have something the boat needs!', 'Put the ' + ITEMS[p][0] + ' on the boat.', 'Tap the ' + ITEMS[p][0] + ' in your bag, then tap the boat on the beach.'] };
const ORDER = ['map', 'bucket', 'stick', 'hook', 'shovel', 'jar', 'needle', 'grabber', 'banana', 'monkey', 'dig', 'door', 'poster', 'lantern', 'saw', 'totem', 'heads', 'lotus', 'rope', 'fix_rope', 'flies', 'lamp', 'light', 'plank', 'sap', 'patch', 'fix_patch', 'thread', 'scope', 'rag', 'sewing', 'sail', 'fix_sail', 'wheel', 'fix_wheel', 'launch'];
const isDone = (s, id) => STEPS[id].ok ? !!STEPS[id].ok(s) : !!s.done[id];
const canDo = (s, id) => !isDone(s, id) && (STEPS[id].needs || []).every(n => isDone(s, n));
const stepAt = (s, id) => typeof STEPS[id].at === 'function' ? STEPS[id].at(s) : STEPS[id].at;
// Walk back from what you want to the first thing you can do about it
function firstStep(s, id) { for (const n of STEPS[id].needs || []) if (!isDone(s, n)) return firstStep(s, n); return id; }
// Once the treasure is dug up, nobody needs the monkey's drawing any more
const wanted = (s, id) => !(s.done.dig && ['stick', 'hook', 'grabber', 'banana', 'monkey'].includes(id));
const VIEW_STEP = { heads: 'heads', pads: 'lotus', crystals: 'rag', chest: 'wheel' };
function nextStep(s, view) {
  const v = VIEW_STEP[view]; if (v && !isDone(s, v)) return firstStep(s, v);
  if (s.stuck && !isDone(s, s.stuck)) return firstStep(s, s.stuck);
  if (s.tip && canDo(s, s.tip.id) && wanted(s, s.tip.id)) return s.tip.id;
  const can = ORDER.filter(id => canDo(s, id) && wanted(s, id)); return can.find(id => STEPS[id].mix) || can.find(id => STEPS[id].item && stepAt(s, id) === s.place) || can.find(id => stepAt(s, id) === s.place) || can.find(id => STEPS[id].item) || can[0];
}
function hint(s, view) {
  const id = nextStep(s, view); if (!id) return { say: 'We did it all! Squawk!' }; const lvl = s.tip && s.tip.id === id ? Math.min(2, s.tip.lvl + 1) : 0; s.tip = { id, lvl }; s.hints++;
  const t = STEPS[id].tips[lvl]; return { say: typeof t === 'function' ? t(s) : t, id, lvl };
}
