'use strict';
/* Space Mail, part 1: the flying rules and the 25 levels.
   Nothing here draws anything. That way a test robot can fly every level too.
   The space map is always 420 long and 240 across. Tall screens just turn it on its side. */
const FL = 420, FB = 240, START = { x: 26, y: 120 }, STEP = 1 / 60, SLEEPY = 14;   // SLEEPY: after this many seconds the rocket naps
const AIM = Math.PI / 360, LOW = 20, FULL = 100;                                   // aim moves in half degrees, fuel goes from 20 to 100

/* ───────── Things in space ─────────
   r = size, pull = how strongly it tugs, reach = how far away you can feel it (the glowing ring) */
const planet = (x, y, r, look, o) => ({ k: 'planet', x, y, r, look, pull: r * 13000, reach: Math.round(r * 2.6 + 35), ...o });
const goal = (x, y, look, o) => ({ k: 'goal', x, y, r: 16, look, pull: 380000, reach: 82, ...o });
const hole = (x, y, o) => ({ k: 'hole', x, y, r: 10, pull: 300000, reach: 95, ...o });
const moon = (x, y, far, secs, turn, o) => ({ k: 'moon', x, y, r: 8, pull: 90000, reach: 36, ring: far, secs, turn, ...o });  // circles around x, y
const rock = (x, y, x2, y2, secs, turn = 0, o) => ({ k: 'rock', x, y, x2, y2, secs, turn, r: 9, pull: 0, reach: 0, ...o });     // drifts there and back

// Where something is, t seconds after launch
function spot(b, t) {
  if (b.ring) { const a = (b.turn + t / b.secs) * Math.PI * 2; return [b.x + Math.cos(a) * b.ring, b.y + Math.sin(a) * b.ring]; }
  if (b.x2 != null) { const k = .5 - .5 * Math.cos((b.turn + t / b.secs) * Math.PI * 2); return [b.x + (b.x2 - b.x) * k, b.y + (b.y2 - b.y) * k]; }
  return [b.x, b.y];
}

/* ───────── Flying ───────── */
// A new flight. aim is counted in half degrees (0 = straight ahead) and fuel is 20 to 100.
function launch(aim, fuel) { const v = 30 + fuel, a = aim * AIM; return { x: START.x, y: START.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, n: 0, stamp: false, near: 0, end: '', hit: null }; }
// One tiny step, always exactly 1/60 of a second, so the same shot always flies the same way
function fly(o, lv) {
  if (o.end) return o; const t = o.n * STEP; let ax = 0, ay = 0;
  for (const b of lv.things) {
    const [bx, by] = spot(b, t), dx = bx - o.x, dy = by - o.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < b.r + 4) { o.end = b.k === 'goal' ? 'win' : b.k === 'hole' ? 'slurp' : 'bonk'; o.hit = b; return o; }
    if (d < b.reach) { const f = b.pull * (1 / (d * d) - 1 / (b.reach * b.reach)) / d; ax += dx * f; ay += dy * f; }
  }
  o.vx += ax * STEP; o.vy += ay * STEP; o.x += o.vx * STEP; o.y += o.vy * STEP; o.n++;
  if (lv.stamp && !o.stamp && Math.hypot(lv.stamp[0] - o.x, lv.stamp[1] - o.y) < 14) o.stamp = true;
  if (o.x < -34 || o.x > FL + 34 || o.y < -34 || o.y > FB + 34) o.end = 'lost'; else if (o.n * STEP > SLEEPY) o.end = 'sleepy';
  return o;
}
const starsFor = (lv, fuel) => fuel <= lv.par[0] ? 3 : fuel <= lv.par[1] ? 2 : 1;

/* ───────── The levels ───────── */
const LEVELS = [
  /* Cozy Corner: planets */
  { things: [goal(250, 120, 'leaf')], stamp: [210,90], par: [35, 60] },
  { things: [goal(330, 52, 'cheese')], stamp: [298,90], par: [35, 60] },
  { things: [planet(146, 170, 18, 'peach'), goal(345, 166, 'yarn')], stamp: [266,146], par: [35, 60] },
  { things: [planet(164, 100, 24, 'ocean'), goal(344, 119, 'cookie')], stamp: [258,138], par: [35, 60] },
  { things: [planet(185, 115, 22, 'peach'), planet(242, 164, 22, 'stripe'), goal(354, 81, 'ice')], stamp: [250,66], par: [35, 60] },
  /* Moon Meadow: moons that circle around */
  { things: [planet(183, 117, 20, 'ocean'), moon(183, 117, 50, 6, 0.5), goal(365, 141, 'melon')], stamp: [258,154], par: [40, 65] },
  { things: [planet(149, 158, 22, 'stripe'), moon(290, 90, 34, 5, 0.3), goal(357, 168, 'leaf')], stamp: [250,138], par: [45, 70] },
  { things: [planet(183, 106, 24, 'berry'), moon(183, 106, 56, 7, 0.05), moon(183, 106, 56, 7, 0.8), goal(370, 54, 'cookie')], stamp: [290,50], par: [40, 65] },
  { things: [planet(156, 139, 22, 'peach'), planet(302, 127, 18, 'ocean'), goal(302, 127, 'cheese', { ring: 62, secs: 9, turn: 0.3 })], stamp: [194,82], par: [35, 60] },
  { things: [planet(154, 126, 20, 'stripe'), planet(249, 61, 22, 'berry'), moon(249, 61, 42, 6, 0.7), goal(352, 186, 'yarn')], stamp: [242,178], par: [35, 60] },
  /* Swirly Deep: black holes */
  { things: [hole(214, 112), goal(332, 111, 'donut')], stamp: [266,138], par: [35, 60] },
  { things: [hole(146, 164), planet(307, 48, 18, 'ocean'), goal(365, 162, 'ice')], stamp: [250,138], par: [40, 65] },
  { things: [hole(196, 115), hole(303, 214), goal(370, 84, 'melon')], stamp: [258,66], par: [40, 65] },
  { things: [planet(152, 123, 22, 'peach'), hole(300, 192), goal(363, 68, 'leaf')], stamp: [250,66], par: [35, 60] },
  { things: [hole(165, 116), moon(165, 116, 74, 7, 0.5), planet(345, 59, 18, 'stripe'), goal(344, 159, 'cheese')], stamp: [258,162], par: [35, 60] },
  /* Tumble Belt: drifting asteroids */
  { things: [planet(115, 161, 22, 'berry'), rock(279, 27, 283, 217, 6, 0.25), goal(356, 144, 'cookie')], stamp: [258,130], par: [35, 60] },
  { things: [planet(152, 91, 22, 'ocean'), rock(140, 179, 274, 184, 7, 0.2), rock(256, 42, 257, 147, 5, 0.5), goal(352, 101, 'donut')], stamp: [306,122], par: [35, 60] },
  { things: [planet(208, 110, 26, 'stripe'), rock(243, 20, 278, 107, 4, 0.9), rock(279, 206, 278, 147, 4, 0.3), goal(338, 120, 'yarn')], stamp: [210,178], par: [45, 70] },
  { things: [hole(199, 89), rock(115, 160, 233, 197, 6, 0.95), rock(317, 33, 305, 173, 5, 0.25), goal(364, 79, 'ice')], stamp: [250,130], par: [40, 65] },
  { things: [planet(138, 135, 20, 'peach'), planet(300, 217, 18, 'ocean'), rock(254, 36, 247, 132, 6, 0.05), rock(105, 221, 235, 208, 5, 0.2), goal(370, 90, 'melon')], stamp: [306,82], par: [35, 60] },
  /* Far Far Post: a bit of everything */
  { things: [planet(161, 126, 22, 'berry'), moon(161, 126, 54, 6, 0.2), hole(279, 218), goal(358, 87, 'cheese')], stamp: [250,82], par: [35, 60] },
  { things: [hole(127, 145), rock(302, 40, 293, 194, 6, 0.2), planet(232, 201, 18, 'stripe'), goal(347, 79, 'donut')], stamp: [266,74], par: [35, 60] },
  { things: [planet(172, 113, 20, 'ocean'), planet(238, 56, 18, 'peach'), moon(238, 56, 40, 5, 0.8), rock(319, 129, 331, 205, 6, 0.9), goal(368, 132, 'leaf')], stamp: [258,146], par: [40, 65] },
  { things: [hole(148, 147), hole(285, 14), rock(232, 226, 228, 139, 6, 0.1), moon(330, 200, 24, 5, 0.85), goal(363, 130, 'yarn')], stamp: [242,114], par: [45, 70] },
  { things: [planet(140, 146, 20, 'stripe'), hole(226, 16), planet(221, 218, 16, 'berry'), rock(296, 112, 264, 205, 6, 0.15), goal(328, 133, 'cake', { ring: 20, secs: 6, turn: 0.15 })], stamp: [234,106], par: [45, 70] },
];
