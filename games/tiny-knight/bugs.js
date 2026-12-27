'use strict';
/* Tiny Knight, part 3: how every bug and boss thinks.
   Each bug has a state (b.st) and a timer (b.t) that says how long it has been in that state.
   b.tell means "Watch out, here I come!" and shows a ! so you always get a warning. */
const go = (b, st) => { b.st = st; b.t = 0; b.tell = false; };
const toHero = b => Math.atan2(S.h.y - b.y, S.h.x - b.x), farHero = b => Math.hypot(S.h.x - b.x, S.h.y - b.y);
const step = (b, a, v, dt) => game.walk(b, Math.cos(a) * v * dt, Math.sin(a) * v * dt, b.fly ? 'fly' : 'walk');
const turn = (a, to, most) => { const d = Math.atan2(Math.sin(to - a), Math.cos(to - a)); return a + clamp(d, -most, most); };
const straight = a => Math.round(a / (Math.PI / 2)) * Math.PI / 2;      // snaps to up, down, left or right

const BUGS = {
  ant: { name: 'Crumb Ant', floor: 0, hp: 1, r: 9, note: 'Marches right at you, slowly.', think(b, dt) { if (b.t > .7) { b.t = 0; b.a = toHero(b) + (Math.random() - .5) * 1.4; } if (step(b, b.a, 36, dt)) b.a += 1.5; } },
  beetle: { name: 'Blue Beetle', floor: 0, hp: 2, r: 11, note: 'Runs in a straight line when it spots you.', think(b, dt) {
    if (b.st === 'rush') { if (step(b, b.a, 150, dt) || b.t > .9) go(b, 'rest'); }
    else if (b.st === 'tell') { b.tell = true; if (b.t > .45) go(b, 'rush'); }
    else if (b.st === 'rest') { if (b.t > .8) go(b, ''); }
    else { if (b.a == null || step(b, b.a, 34, dt)) b.a = straight(Math.random() * TAU); const dx = S.h.x - b.x, dy = S.h.y - b.y; if (b.t > .9 && (Math.abs(dx) < 11 || Math.abs(dy) < 11)) { b.a = straight(toHero(b)); go(b, 'tell'); } } } },
  fly: { name: 'Jam Fly', floor: 0, hp: 1, r: 9, fly: true, note: 'Zips about, then stops to look around.', think(b, dt) { if (b.st === 'zip') { step(b, b.a, 125, dt); if (b.t > .42) go(b, ''); } else if (b.t > .85) { b.a = toHero(b) + (Math.random() - .5) * 1.7; go(b, 'zip'); } } },
  pill: { name: 'Pill Bug', floor: 1, hp: 2, r: 10, note: 'Curls up and bounces. Bonk it when it is dizzy.', think(b, dt) {
    b.hard = b.st === 'ball'; b.look = b.hard ? 'ball' : '';
    if (b.st === 'ball') { b.spin = (b.spin || 0) + dt * 14; if (game.walk(b, b.vx * dt, 0, 'walk')) b.vx *= -1; if (game.walk(b, 0, b.vy * dt, 'walk')) b.vy *= -1; if (b.t > 2.3) go(b, 'dizzy'); }
    else if (b.st === 'tell') { b.tell = true; if (b.t > .5) { b.vx = (S.h.x < b.x ? -1 : 1) * 92; b.vy = (S.h.y < b.y ? -1 : 1) * 92; go(b, 'ball'); } }
    else if (b.st === 'dizzy') { b.look = 'dizzy'; if (b.t > 1.5) go(b, ''); }
    else { step(b, toHero(b) + Math.sin(T * 2 + b.id), 30, dt); if (b.t > 1.5) go(b, 'tell'); } } },
  bee: { name: 'Buzzy Bee', floor: 1, hp: 1, r: 9, fly: true, note: 'Circles you, then dives.', think(b, dt) {
    if (b.st === 'dive') { step(b, b.a, 205, dt); if (b.t > .55) go(b, 'rest'); } else if (b.st === 'tell') { b.tell = true; if (b.t > .55) go(b, 'dive'); else if (b.t < .3) b.a = toHero(b); }
    else if (b.st === 'rest') { if (b.t > .8) go(b, ''); } else { const a = toHero(b), d = farHero(b); step(b, a + (d > 95 ? .5 : d < 70 ? 2.6 : 1.57) * (b.id % 2 ? 1 : -1), 62, dt); if (b.t > 1.7) { b.a = a; go(b, 'tell'); } } } },
  pillar: { name: 'Caterpillar', floor: 1, hp: 4, r: 10, note: 'Long and hungry. Scoots in little pushes.', think(b, dt) {
    b.a = turn(b.a ?? toHero(b), toHero(b) + Math.sin(T * 1.3 + b.id) * .7, dt * 2.4); if (step(b, b.a, 26 + 44 * Math.max(0, Math.sin(b.t * 5)), dt)) b.a += dt * 6;
    b.seg = b.seg || Array.from({ length: 4 }, (_, i) => ({ x: b.x - (i + 1) * 3, y: b.y })); let p = b; for (const s of b.seg) { const d = Math.hypot(p.x - s.x, p.y - s.y); if (d > 11) { s.x = p.x + (s.x - p.x) / d * 11; s.y = p.y + (s.y - p.y) / d * 11; } p = s; } } },
  worm: { name: 'Bookworm', floor: 2, hp: 2, r: 10, note: 'Pops up, spits letters, then hides.', think(b, dt) {
    if (b.st === 'up') { b.under = false; if (b.t > .5 && !b.shot) { b.shot = 1; b.tell = false; game.shoot(b.x, b.y - 6, toHero(b), 88, 'letter'); } b.tell = b.t < .5; if (b.t > 2) { b.shot = 0; go(b, ''); } }
    else { b.under = true; if (b.t > 1 && !b.spot) { b.spot = 1; const f = game.freeSpot(62, 130); b.x = f[0]; b.y = f[1]; } if (b.t > 1.8) { b.spot = 0; go(b, 'up'); } } } },
  moth: { name: 'Dusty Moth', floor: 2, hp: 2, r: 11, fly: true, note: 'Flutters by and drops sneezy dust.', think(b, dt) { step(b, toHero(b) + Math.sin(T * 1.7 + b.id * 2) * 1.5, 48, dt); game.walk(b, 0, Math.cos(T * 6 + b.id) * 40 * dt, 'fly'); if (b.t > 2.3) { b.t = 0; game.shoot(b.x, b.y, 0, 0, 'dust'); } } },
  silver: { name: 'Silverfish', floor: 2, hp: 1, r: 9, note: 'Super speedy, but needs a rest after.', think(b, dt) { if (b.st === 'dash') { const bump = step(b, b.a, 215, dt); if (bump || b.t > 1) { b.lost = bump && b.t < .12; go(b, ''); } } else if (b.st === 'tell') { b.tell = true; if (b.t > .45) go(b, 'dash'); } else if (b.t > .9) { b.a = b.lost ? Math.random() * TAU : toHero(b) + (Math.random() - .5) * .3; go(b, 'tell'); } } },
  spider: { name: 'Hop Spider', floor: 3, hp: 2, r: 11, note: 'Leaps at you. Watch its shadow!', think(b, dt) {
    if (b.st === 'hop') { const u = b.t / .62; b.z = Math.sin(Math.min(1, u) * Math.PI) * 34; game.walk(b, b.vx * dt, b.vy * dt, 'fly'); if (u >= 1) { b.z = 0; go(b, ''); Sound.fx('land'); game.unstick(b); } }
    else if (b.st === 'tell') { b.tell = true; if (b.t > .4) { const a = toHero(b), v = Math.min(130, farHero(b) / .62); b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; go(b, 'hop'); } } else if (b.t > 1) go(b, 'tell'); } },
  flea: { name: 'Snow Flea', floor: 3, hp: 1, r: 8, note: 'Tiny hops, big attitude.', think(b, dt) { if (b.st === 'hop') { const u = b.t / .34; b.z = Math.sin(Math.min(1, u) * Math.PI) * 13; step(b, b.a, 92, dt); if (u >= 1) { b.z = 0; go(b, ''); } } else if (b.t > .45 + (b.id % 3) * .14) { b.a = toHero(b) + (Math.random() - .5) * 1.6; go(b, 'hop'); } } },
  windup: { name: 'Wind-up Bug', floor: 3, hp: 3, r: 10, note: 'Runs like mad until its spring runs out.', think(b, dt) {
    if (b.st === 'run') { b.a = turn(b.a, toHero(b), dt * 1.9); if (step(b, b.a, 112, dt)) b.a += Math.PI * .7; if (b.t > 2.1) go(b, 'done'); } else if (b.st === 'done') { b.look = 'dizzy'; if (b.t > 1.7) { b.look = ''; go(b, ''); } } else { b.tell = b.t > .3; if (b.t > .9) { b.a = toHero(b); go(b, 'run'); } } } },
  frost: { name: 'Frosty Bug', floor: 3, hp: 3, r: 11, note: 'Throws snowballs four ways. Stand between them!', think(b, dt) { if (b.st === 'tell') { b.tell = true; if (b.t > .55) { b.n = (b.n || 0) + 1; game.ring(b.x, b.y - 4, 4, 82, 'snow', b.n % 2 ? 0 : Math.PI / 4); go(b, ''); } } else { step(b, toHero(b), 24, dt); if (b.t > 1.9) go(b, 'tell'); } } },
  guard: { name: 'Shield Bug', floor: 4, hp: 3, r: 11, note: 'Blocks the front. Roll past and bonk its back!', think(b, dt) {
    b.a = b.a ?? toHero(b); b.front = b.st !== 'rest';
    if (b.st === 'lunge') { step(b, b.a, 190, dt); if (b.t > .28) go(b, 'rest'); } else if (b.st === 'tell') { b.tell = true; if (b.t > .55) go(b, 'lunge'); } else if (b.st === 'rest') { if (b.t > 1.25) go(b, ''); }
    else { b.a = turn(b.a, toHero(b), dt * 1.5); step(b, b.a, 30, dt); if (b.t > .7 && farHero(b) < 62) go(b, 'tell'); } } },
  firefly: { name: 'Hot-headed Firefly', floor: 4, hp: 2, r: 10, fly: true, note: 'Glows, then sends sparks all around.', think(b, dt) { if (b.st === 'tell') { b.tell = true; b.look = 'glow'; if (b.t > .7) { b.look = ''; game.ring(b.x, b.y - 6, 6, 70, 'spark', b.id + T); go(b, ''); } } else { const d = farHero(b); step(b, toHero(b) + (d < 85 ? Math.PI : 0) + Math.sin(T * 2 + b.id), 40, dt); if (b.t > 2.2) go(b, 'tell'); } } },
  stag: { name: 'Stag Beetle', floor: 4, hp: 4, r: 12, note: 'Charges hard, then sees stars.', think(b, dt) {
    if (b.st === 'rush') { if (step(b, b.a, 205, dt)) { Kit.shake = 3; Sound.fx('stone'); go(b, 'dizzy'); } else if (b.t > 1.3) go(b, 'dizzy'); } else if (b.st === 'dizzy') { b.look = 'dizzy'; if (b.t > 1.2) { b.look = ''; go(b, ''); } } else if (b.st === 'tell') { b.tell = true; if (b.t > .5) go(b, 'rush'); } else { step(b, toHero(b), 34, dt); if (b.t > 1.2) { b.a = toHero(b); go(b, 'tell'); } } } },
};

/* ───────── Bosses ─────────
   A boss follows a list of moves. When the list is empty, plan() makes the next list.
   Bosses can only be bonked during the moves marked open: that is your chance!
   Moves marked soft do not hurt if you bump into the boss. */
const MOVES = {
  stroll: { len: 1.2, go(b, dt) { step(b, toHero(b), 38, dt); } },
  // Paw the ground and point, then run in a straight line until there is a wall
  aim: { soft: true, len: .95, start(b) { b.a = toHero(b); Sound.fx('dig'); }, go(b) { b.tell = true; if (b.t < .5) b.a = toHero(b); b.line = true; }, end(b) { b.line = false; } },
  charge: { len: 2, go(b, dt) { if (step(b, b.a, b.angry ? 250 : 215, dt)) { Kit.shake = CALM ? 0 : 7; Sound.fx('stone'); Sound.fx('land'); game.puff(b.x, b.y, 16, ['#fff', '#e8d8b0']); return true; } } },
  dizzy: { len: 2.6, open: true, look: 'dizzy' },
  // Fly about while dropping honey
  buzz: { len: 2.6, start(b) { b.n = 0; }, go(b, dt) { const tx = 180 + Math.sin(T * 1.5) * 100, ty = 82 + Math.sin(T * 3) * 26; game.walk(b, clamp(tx - b.x, -120 * dt, 120 * dt), clamp(ty - b.y, -120 * dt, 120 * dt), 'fly'); b.z = lerp(b.z || 0, 22, .1); const at = b.angry ? [.7, 1.4, 2.1] : [1, 2.1]; b.tell = b.n < at.length && b.t > at[b.n] - .4; if (b.n < at.length && b.t > at[b.n]) { game.ring(b.x, b.y - 8, b.angry ? 9 : 7, 72, 'honey', b.n * .4); b.n++; } } },
  target: { len: 1.05, start(b) { b.tx = S.h.x; b.ty = S.h.y; }, go(b, dt) { b.tell = true; b.mark = true; b.z = lerp(b.z, 40, .1); if (b.t < .6) { b.tx = S.h.x; b.ty = S.h.y; } b.x = lerp(b.x, b.tx, dt * 7); b.y = lerp(b.y, b.ty, dt * 7); } },
  dive: { len: .2, go(b) { b.x = lerp(b.x, b.tx, .4); b.y = lerp(b.y, b.ty, .4); b.z = 40 * (1 - Math.min(1, b.t / .2)); }, end(b) { b.z = 0; b.mark = false; Kit.shake = CALM ? 0 : 6; Sound.fx('land'); Sound.fx('stone'); game.unstick(b); game.puff(b.x, b.y, 14, ['#ffcf3e', '#fff']); } },
  stuck: { len: 2.4, open: true, look: 'dizzy' },
  // Tunnel under the rug, rumble, and pop up
  dig: { len: 1.9, start(b) { b.under = true; Sound.fx('dig'); }, go(b, dt) { b.trail = 1; if (farHero(b) > 6) game.walk(b, Math.cos(toHero(b)) * (b.angry ? 95 : 78) * dt, Math.sin(toHero(b)) * (b.angry ? 95 : 78) * dt, 'fly'); if (Math.random() < dt * 16) game.puff(b.x + rand(20) - 10, b.y, 1, ['#b07a94', '#6a4a6a']); } },
  rumble: { len: .75, start(b) { b.tx = b.x; b.ty = b.y; Sound.fx('stone'); }, go(b) { b.mark = true; b.tell = true; } },
  rise: { len: .3, start(b) { b.under = false; b.mark = false; b.z = 0; Sound.fx('dig'); game.puff(b.x, b.y, 16, ['#b07a94', '#fff0d0']); } },
  spit: { len: 1, open: true, start(b) { b.n = 0; }, go(b) { b.tell = b.t < .4; if (b.t > .45 && !b.n) { b.n = 1; const k = b.angry ? 7 : 5, a = toHero(b); for (let i = 0; i < k; i++) game.shoot(b.x, b.y - 14, a + (i - (k - 1) / 2) * .34, 86, 'letter'); } } },
  yawn: { len: 1.7, open: true, look: 'dizzy' },
  // Crouch, leap at your shadow, and land with a ring that spreads out
  crouch: { soft: true, len: .55, start(b) { b.tx = S.h.x; b.ty = S.h.y; Sound.fx('click'); }, go(b) { b.tell = true; b.sq = Math.min(1, b.t * 3); b.mark = true; b.tx = S.h.x; b.ty = S.h.y; } },
  leap: { len: .8, start(b) { b.sx = b.x; b.sy = b.y; b.sq = 0; Sound.fx('jump'); }, go(b) { const u = Math.min(1, b.t / .8); b.soft = u < .75; b.x = lerp(b.sx, b.tx, u); b.y = lerp(b.sy, b.ty, u); b.z = Math.sin(u * Math.PI) * 74; b.mark = true; }, end(b) { b.z = 0; b.mark = false; game.unstick(b); S.waves.push({ x: b.x, y: b.y, r: 14, most: b.angry ? 125 : 105 }); Kit.shake = CALM ? 0 : 6; Sound.fx('land'); Sound.fx('dig'); game.puff(b.x, b.y, 12, ['#fff', '#c9d6ee']); } },
  land: { soft: true, len: .55 },
  unwound: { len: 2.8, open: true, look: 'dizzy' },
  // The king throws a royal ring of crumbs
  royal: { soft: true, len: 1.5, start(b) { b.n = 0; }, go(b) { b.tell = b.t < .6; if (b.t > .6 && !b.n) { b.n = 1; game.ring(b.x, b.y - 10, 10, 78, 'spark', 0); } if (b.angry && b.t > 1.05 && b.n === 1) { b.n = 2; game.ring(b.x, b.y - 10, 10, 78, 'spark', .31); } } },
  call: { soft: true, len: 1, start(b) { Sound.fx('door'); Kit.float(...game.scr(b.x, b.y - 60), 'Helpers!'); for (let i = 0; i < 2; i++) { const f = game.freeSpot(80, 200); game.addBug(b.helper, f[0], f[1]); } }, go(b) { b.tell = true; } },
};
const BOSSES = {
  bigbeetle: { name: 'Big Jam Beetle', floor: 0, hp: 12, r: 22, note: 'Hide behind nothing! Roll aside so it bumps the wall.', hint: 'Roll away when it charges. Bonk it when it is dizzy!', plan: b => b.angry ? ['stroll', 'aim', 'charge', 'aim', 'charge', 'dizzy'] : ['stroll', 'aim', 'charge', 'dizzy'] },
  queenbee: { name: 'Grumpy Queen Bee', floor: 1, hp: 20, r: 21, helper: 'bee', note: 'Her sting gets stuck in the floor when she misses.', hint: 'Leave the circle before she dives. Then bonk her!', plan: b => [...(b.once ? ['call'] : []), 'buzz', 'target', 'dive', 'stuck'] },
  bookworm: { name: 'Giant Bookworm', floor: 2, hp: 26, r: 20, note: 'Digs under the rug. Step off the rumbling spot.', hint: 'Step off the rumbling spot. Then bonk the worm!', plan: b => ['dig', 'rumble', 'rise', 'spit', ...(b.angry ? ['spit'] : []), 'yawn'] },
  clockspider: { name: 'Clockwork Spider', floor: 3, hp: 30, r: 22, note: 'Jumps until its spring runs out.', hint: 'Roll through the ring! Bonk it when the spring runs out.', plan: b => [...Array(b.angry ? 4 : 3).fill(['crouch', 'leap', 'land']).flat(), 'unwound'] },
  bugking: { name: 'The Bug King', floor: 4, hp: 44, r: 22, helper: 'ant', note: 'Only wanted to be asked to the party.', hint: 'He knows every trick! Wait until his crown slips.', plan: b => { b.turns = (b.turns || 0) + 1; return [...(b.once ? ['call'] : []), ...[['stroll', 'aim', 'charge', 'dizzy'], ['crouch', 'leap', 'land', 'crouch', 'leap', 'royal', 'unwound'], ['royal', 'aim', 'charge', 'crouch', 'leap', 'dizzy']][(b.turns - 1) % 3]]; } },
};
function bossThink(b, dt) {
  const angry = b.hp <= b.max / 2; if (angry && !b.angry) { b.angry = true; b.once = true; }
  if (!b.moves || !b.moves.length) { b.moves = BOSSES[b.k].plan(b); b.once = false; b.fresh = true; }
  const m = MOVES[b.moves[0]]; if (b.fresh) { b.fresh = false; b.t = 0; b.tell = false; b.look = m.look || ''; b.open = !!m.open; b.soft = !!m.soft; if (m.start) m.start(b, dt); }
  const done = m.go && m.go(b, dt); if (done || b.t >= m.len) { if (m.end) m.end(b); b.moves.shift(); b.fresh = true; b.tell = false; b.line = false; }
}
