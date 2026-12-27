'use strict';
/* Animal Circus, part 1: the performers, their costumes, the flowers and the towns. */

/* ───────── Who is in the circus, and what they can wear ───────── */
// cost is in flowers. stars means you unlock it by earning that many tour stars.
const WHO = [
  { id: 'bear', n: 'Brave bear', c: '#b07a50' }, { id: 'cat', n: 'Bouncy cat', c: '#f0a050' }, { id: 'bunny', n: 'Speedy bunny', c: '#f4eef4' },
  { id: 'fox', n: 'Clever fox', c: '#e8803c', cost: 50 }, { id: 'wolf', n: 'Gentle wolf', c: '#8f97b5', cost: 60 }, { id: 'mouse', n: 'Mighty mouse', c: '#c3b4c8', cost: 80 },
  { id: 'deer', n: 'Dancing deer', c: '#c08a5a', cost: 100 }, { id: 'panda', n: 'Rolling panda', c: '#f6f2f0', stars: 15 },
];
const OUTFITS = [
  { id: 'red', n: 'Red stripes', c: '#e8485f', c2: '#fff3e0', p: 'stripe' }, { id: 'star', n: 'Star suit', c: '#3f6fd8', c2: '#ffe066', p: 'star', cost: 25 },
  { id: 'dots', n: 'Polka dots', c: '#ffd05a', c2: '#e8607a', p: 'dot', cost: 40 }, { id: 'tutu', n: 'Pink tutu', c: '#ff8fc0', c2: '#ffffff', p: 'star', tutu: '#ffc4de', cost: 60 },
  { id: 'cape', n: 'Hero cape', c: '#4fae68', c2: '#ffe066', p: 'star', cape: '#e8485f', cost: 90 }, { id: 'jolly', n: 'Jolly diamonds', c: '#8a55d0', c2: '#5fe0b8', p: 'diamond', ruff: '#ffe9b0', cost: 120 },
  { id: 'fancy', n: 'Fancy suit', c: '#3a3560', c2: '#ffffff', p: 'fancy', cost: 150 }, { id: 'bee', n: 'Busy bee', c: '#ffcf3f', c2: '#3a2a3c', p: 'stripe', wings: 1, cost: 190 },
  { id: 'rainbow', n: 'Rainbow suit', c: '#ff6f7f', c2: '#fff', p: 'rainbow', ruff: '#ffffff', cost: 240 }, { id: 'night', n: 'Starlight cape', c: '#2c2f78', c2: '#fff6c8', p: 'star', cape: '#8f6ff0', stars: 30 },
];
const HATS2 = [
  { id: 'none', n: 'No hat' }, { id: 'top', n: 'Top hat', cost: 20 }, { id: 'bow', n: 'Big bow', cost: 25 }, { id: 'party', n: 'Party hat', cost: 35 }, { id: 'plume', n: 'Feather band', cost: 50 },
  { id: 'garland', n: 'Flower crown', cost: 65 }, { id: 'jingle', n: 'Jingle hat', cost: 90 }, { id: 'spin', n: 'Propeller cap', cost: 115 }, { id: 'crown', n: 'Golden crown', cost: 180 }, { id: 'superstar', n: 'Superstar', stars: 45 },
];
const FLOWERS = [
  { n: 'Snowpuff', c: '#fffaf0', m: '#ffd04f', k: 7, w: 30 }, { n: 'Red ruffle', c: '#f0506f', m: '#ffb0b8', k: 5, w: 24 }, { n: 'Blue bonnet', c: '#6f9cff', m: '#e4f0ff', k: 5, w: 18 }, { n: 'Sunburst', c: '#ff9a3c', m: '#fff0a0', k: 8, w: 14 },
  { n: 'Purple star', c: '#a86ff0', m: '#ffe27a', k: 5, w: 10 }, { n: 'Mint blossom', c: '#7fe8c0', m: '#ffffff', k: 6, w: 6 }, { n: 'Moonflower', c: '#c8d8ff', m: '#8f7fe0', k: 6, w: 4 }, { n: 'Golden bloom', c: '#ffd84f', m: '#fff8d0', k: 8, w: 2 },
];

/* ───────── Painting a performer ─────────
   Every pose says where the hands and feet go. The picture is 64 by 72, with the body in the middle. */
const POSES = {                                   // elbow, hand, foot for the right side; l.. is a different left side
  stand: { e: [11, 41], h: [13, 47], f: [5, 57] }, hang: { e: [15, 24], h: [8, 7], f: [4, 58] }, star: { e: [13, 35], h: [19, 28], f: [11, 56] },
  tuck: { e: [11, 45], h: [6, 50], f: [6, 51] }, cheer: { e: [14, 34], h: [17, 21], f: [5, 57] }, pose: { e: [13, 37], h: [20, 33], f: [14, 51], lf: [-2, 58] },
  ride: { e: [9, 43], h: [15, 45], f: [6, 56], lh: [13, 46], le: [7, 45], lf: [0, 54], fx: 3 }, duck: { e: [10, 48], h: [15, 48], f: [6, 56], lh: [13, 49], le: [7, 49], lf: [0, 54], fx: 3, low: 12 },
  sit: { e: [12, 45], h: [14, 53], f: [10, 56] }, bow: { e: [12, 46], h: [5, 50], f: [5, 57], low: 6, le: [-14, 42], lh: [-20, 38] },
};
const HANDS = -29, FEET = 23;                     // how far the hands (when hanging) and feet are from the middle
function performer(look, pose = 'stand', mood = '', frame = 0) {
  return art(['perf', look.who, look.outfit, look.hat, pose, mood, frame].join(), 64, 72, p => {
    const w = WHO.find(o => o.id === look.who) || WHO[0], o = OUTFITS.find(x => x.id === look.outfit) || OUTFITS[0], a = w.id === 'panda' ? 'bear' : w.id, q = POSES[pose] || POSES.stand;
    const fur = w.c, f = ramp(fur), pale = mix(fur, '#fff8ec', .72), limbC = w.id === 'panda' ? '#4b4561' : fur, cx = 32, low = q.low || 0, hy = 26 + low, by = 44 + low * .35, fx = q.fx || 0, X = cx + fx;
    const limb = (pts, r, c) => { for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let k = 0; k <= n; k++) p.ball(cx + lerp(x0, x1, k / n), lerp(y0, y1, k / n), r, r, c, .1); } };
    // things behind the body: wings, cape and tail
    if (o.wings) for (const s of [-1, 1]) { p.flat(cx + s * 11, by - 6, 7, 4.5, '#cfeaff'); p.flat(cx + s * 9, by + 1, 5, 3.4, '#e8f6ff'); }
    if (o.cape) { p.poly([[cx - 6, by - 7], [cx + 6, by - 7], [cx + 15, by + 11], [cx + 5, by + 9], [cx, by + 12], [cx - 6, by + 9], [cx - 15, by + 11]], ramp(o.cape)[2]); p.poly([[cx - 6, by - 7], [cx - 3, by - 7], [cx - 8, by + 9], [cx - 15, by + 11]], ramp(o.cape)[3]); }
    const tx = cx + (fx ? -9 : 9), ts = fx ? -1 : 1;
    if (a === 'cat') for (let i = 0; i < 12; i++) p.ball(tx + ts * (Math.sin(i / 3.5) * 4), by + 5 - i * 1.2, 1.8, 1.8, fur);
    else if (a === 'mouse') for (let i = 0; i < 14; i++) p.flat(tx + ts * i * .8, by + 7 - Math.sin(i / 3) * 3 - i * .4, 1, 1, '#e8a0b0');
    else if (a === 'fox' || a === 'wolf') { p.ball(tx + ts * 2, by + 3, 4.5, 4, fur); p.ball(tx + ts * 6, by - 2, 4, 5, fur); p.ball(tx + ts * 7, by - 6, 2.6, 3, a === 'fox' ? '#fff3e4' : pale); }
    else p.ball(tx, by + 4, 3, 3, a === 'bear' ? limbC : '#fff6ee');
    // legs, then the body with its outfit
    const foot = [q.f, q.lf || [-q.f[0], q.f[1]]]; if (pose === 'ride' || pose === 'duck') { const t = frame / 4 * TAU; foot[0] = [5 + Math.cos(t) * 3, 55.5 + Math.sin(t) * 2.5]; foot[1] = [5 - Math.cos(t) * 3, 55.5 - Math.sin(t) * 2.5]; }
    foot.forEach(([x, y], i) => { limb([[i ? -3.5 : 3.5, by + 5], [x, y - 1]], 2.7, limbC); p.ball(cx + x + (fx ? 1 : i ? -.6 : .6), y, 3.6, 2.5, a === 'fox' ? '#5a3a48' : limbC, .2); });
    const b = new Px(64, 72), O = ramp(o.c); b.ball(cx, by, 8.5, 9.5, o.c);
    b.atop(() => {
      const c2 = o.c2;
      if (o.p === 'stripe') for (let i = -2; i < 3; i++) b.rect(cx - 10, by + i * 5 - 1, 20, 2, c2);
      if (o.p === 'dot') [[-5, -5], [2, -3], [-2, 1], [5, 2], [-6, 5], [1, 6]].forEach(([x, y]) => b.flat(cx + x, by + y, 1.6, 1.6, c2));
      if (o.p === 'star') { const s = [[0, -5], [1.4, -1.5], [5, -1], [2.2, 1.2], [3, 5], [0, 2.8], [-3, 5], [-2.2, 1.2], [-5, -1], [-1.4, -1.5]]; b.poly(s.map(([x, y]) => [cx + fx * .7 + x, by + y]), c2); }
      if (o.p === 'diamond') for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) if (!(x & 1) && !(y & 1)) b.poly([[cx + x * 4, by + y * 5 - 5], [cx + x * 4 + 4, by + y * 5], [cx + x * 4, by + y * 5 + 5], [cx + x * 4 - 4, by + y * 5]], c2);
      if (o.p === 'fancy') { b.poly([[cx + fx - 5, by - 10], [cx + fx + 5, by - 10], [cx + fx, by + 5]], c2); b.rect(cx + fx - 1, by + 5, 2, 2, '#ffd84f'); b.rect(cx + fx - 3, by - 6, 6, 3, '#e8485f').rect(cx + fx - 1, by - 6, 2, 3, '#ffb0b8'); }
      if (o.p === 'rainbow') ['#ff6f7f', '#ffa94f', '#ffe066', '#6fd87f', '#6fb0ff', '#b07ff0'].forEach((c, i) => b.rect(cx - 10, by - 9 + i * 3.2, 20, 4, c));
      b.rect(cx - 10, by + 8, 20, 3, O[1]);
    });
    p.g.drawImage(b.c, 0, 0);
    if (o.tutu) { const t = ramp(o.tutu); for (let i = -6; i <= 6; i++) p.ball(cx + i * 2, by + 5 + Math.abs(i) * -.15 + (i & 1), 2.4, 3, o.tutu, .4); p.rect(cx - 8, by + 1, 16, 2, t[1]); }
    // arms
    const arms = [[q.e, q.h], [q.le || [-q.e[0], q.e[1]], q.lh || [-q.h[0], q.h[1]]]];
    const drawArm = i => { const [e, h] = arms[i]; limb([[i ? -6 : 6, by - 5], e, h], 2.3, limbC); p.ball(cx + h[0], h[1], 2.9, 2.9, limbC, .4); p.rect(cx + lerp(e[0], h[0], .72) - 2, lerp(e[1], h[1], .72) - 1, 5, 2, o.c2); };
    if (!fx && pose !== 'bow' && pose !== 'tuck') { drawArm(0); drawArm(1); }
    if (o.ruff) for (let i = -4; i <= 4; i++) p.ball(cx + i * 2.4, by - 7 + (i & 1), 2.2, 2.2, o.ruff, .5);
    // ears and head
    for (const s of [-1, 1]) {
      const x = cx + s * 7 + fx * .4, pink = '#f7a8b4';
      if (a === 'bunny') { p.ball(cx + s * 5 + fx * .3, hy - 13, 3.2, 8.5, fur); p.flat(cx + s * 5 + fx * .3, hy - 12, 1.5, 6, pink); }
      else if (a === 'mouse') { p.ball(x + s * 4, hy - 8, 6, 6, fur); p.flat(x + s * 4, hy - 7.5, 3.8, 3.8, pink); }
      else if (a === 'bear') { p.ball(x + s * 1.6, hy - 7, 4, 4, limbC); p.flat(x + s * 1.6, hy - 6.6, 2, 2, w.id === 'panda' ? '#6b6485' : pale); }
      else if (a === 'deer') { p.ball(x + s * 5, hy - 4, 4.4, 2.4, fur); p.flat(x + s * 5, hy - 4, 2.4, 1.1, '#f7c0b4'); p.rect(x - 1, hy - 16, 2, 9, '#d8b088').rect(x + (s > 0 ? 0 : -3), hy - 13, 5, 2, '#d8b088'); }
      else { const h = a === 'cat' ? 13 : 16; p.poly([[x - 5, hy - 4], [x + s * 2, hy - h], [x + 5, hy - 3]], f[a === 'wolf' ? 1 : 2]); p.poly([[x - 2, hy - 5], [x + s * 1.5, hy - h + 4], [x + 3, hy - 4]], a === 'fox' ? '#4a3040' : pink); }
    }
    p.ball(cx, hy, 12.5, 9.8, fur);
    p.atop(() => {});
    if (a === 'fox' || a === 'wolf') for (const s of [-1, 1]) p.flat(cx + s * 6.5 + fx, hy + 5.5, 5, 3.4, a === 'fox' ? '#fff3e4' : pale);
    if (a === 'deer') [[-5, -6], [0, -7], [5, -6]].forEach(([x, y]) => p.rect(cx + x, hy + y, 2, 2, '#fff3e0'));
    if (w.id === 'panda') for (const s of [-1, 1]) p.flat(X + s * 5.5, hy - .5, 3.8, 4, '#4b4561');
    p.ball(X, hy + 4, 4.6, 3.3, w.id === 'panda' ? '#ffffff' : pale, 1); p.rect(X - 1, hy + 1, 3, 2, a === 'cat' || a === 'bunny' || a === 'mouse' ? '#ea7a90' : '#3a2a3c');
    p.rect(X - 2, hy + 5, 1, 1, '#6a4458').rect(X + 2, hy + 5, 1, 1, '#6a4458').rect(X - 1, hy + 6, 3, 1, '#6a4458'); if (mood === 'happy') p.rect(X - 1, hy + 6, 3, 2, '#d8506a');
    for (const s of [-1, 1]) {
      const ex = X + s * 5.5 - 1, ey = hy - 2, ink = w.id === 'panda' ? '#ffffff' : '#241628';
      if (mood === 'happy') p.rect(ex - 1, ey + 1, 1, 2, ink).rect(ex, ey, 2, 1, ink).rect(ex + 2, ey + 1, 1, 2, ink);
      else if (mood === 'dizzy') p.rect(ex - 1, ey - 1, 4, 4, '#fff').rect(ex, ey, 2, 2, '#241628').rect(ex - 1, ey - 1, 1, 1, '#241628').rect(ex + 2, ey + 2, 1, 1, '#241628');
      else p.rect(ex, ey, 3, 4, w.id === 'panda' ? '#1c1430' : '#241628').rect(ex, ey, 1, 2, '#fff');
      p.rect(X + s * 9 - 1, hy + 2, 3, 2, mix(fur, '#ff7a94', .6));
    }
    if (fx) { drawArm(1); drawArm(0); } else if (pose === 'bow' || pose === 'tuck') { drawArm(0); drawArm(1); }
    hatOn(p, look.hat, cx + fx * .5, hy - 8);
  }, true);
}
function hatOn(p, hat, x, y) {
  if (hat === 'top') { p.flat(x, y + 1, 10, 2.2, '#2f2a4a'); p.rect(x - 6, y - 11, 12, 12, '#3f3868').rect(x - 6, y - 3, 12, 3, '#e8485f').rect(x - 5, y - 10, 2, 7, '#6a61a0'); p.flat(x, y - 11, 6, 1.5, '#574e88'); }
  if (hat === 'bow') { p.ball(x - 5, y, 5, 4, '#ff5f9a', .2); p.ball(x + 5, y, 5, 4, '#ff5f9a', .2); p.ball(x, y, 2.4, 2.8, '#ffb0d0', .3); }
  if (hat === 'party') { p.poly([[x, y - 14], [x + 7, y + 2], [x - 7, y + 2]], '#4fb8f0'); p.poly([[x - 3, y - 6], [x + 4, y - 4], [x + 5, y - 1], [x - 4, y - 3]], '#ffe066'); p.ball(x, y - 14, 2.8, 2.8, '#ff7fb0', .4); }
  if (hat === 'plume') { p.rect(x - 10, y + 1, 20, 3, '#ffd84f'); [[0, '#ff6f96'], [-5, '#b07ff0'], [5, '#4fd0c0']].forEach(([d, c]) => { for (let i = 0; i < 8; i++) p.flat(x + d * (1 + i * .06), y - i * 1.4, 2.6 - i * .15, 1.6, i % 3 ? c : ramp(c)[3]); }); p.ball(x, y + 2, 2.2, 2.2, '#fff', .3); }
  if (hat === 'garland') for (let i = -2; i <= 2; i++) { const Y = y + 1 + Math.abs(i) * 1.5; petals(p, x + i * 4.8, Y, 5, 2, 1.5, i % 2 ? '#ffc0dc' : '#fffaf0', '#ffd04f'); }
  if (hat === 'jingle') { p.poly([[x - 9, y + 3], [x, y - 7], [x - 14, y - 6]], '#e8485f'); p.poly([[x + 9, y + 3], [x, y - 7], [x + 14, y - 6]], '#5fc87f'); p.poly([[x - 8, y + 3], [x, y - 9], [x + 8, y + 3]], '#ffd05a'); for (const [a, b] of [[-14, -5], [14, -5], [0, -10]]) p.ball(x + a, y + b, 2.4, 2.4, '#ffe89a', .3); }
  if (hat === 'spin') { p.ball(x, y + 1, 9, 6, '#4f9cff', .2); p.poly([[x - 3, y - 5], [x + 3, y - 5], [x + 4, y + 4], [x - 4, y + 4]], '#ffe066'); p.rect(x - 10, y + 3, 20, 2, '#e8485f').rect(x, y - 9, 1, 4, '#fff'); p.flat(x - 5, y - 9, 5, 1.4, '#ff7f8f'); p.flat(x + 6, y - 9, 5, 1.4, '#6fe08f'); }
  if (hat === 'crown') { p.poly([[x - 8, y + 3], [x - 9, y - 8], [x - 4, y - 2], [x, y - 10], [x + 4, y - 2], [x + 9, y - 8], [x + 8, y + 3]], '#ffd23f'); p.rect(x - 8, y + 1, 16, 3, '#f0a92f').rect(x - 1, y - 2, 3, 3, '#ff5f7f').rect(x - 6, y - 1, 2, 2, '#4fc0ff').rect(x + 5, y - 1, 2, 2, '#4fc0ff'); }
  if (hat === 'superstar') { const s = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 4 : 9; s.push([x + Math.cos(a) * r, y - 6 + Math.sin(a) * r]); } p.poly(s, '#ffe24f'); p.rect(x - 2, y - 9, 2, 3, '#fffbe0'); }
}

/* ───────── Small pictures ───────── */
const flowerArt = i => art('flower' + i, 16, 22, p => { const f = FLOWERS[i]; p.rect(8, 9, 1, 11, '#4f9f5a'); p.flat(10.5, 16, 2.5, 1.4, '#6fcf7c'); petals(p, 8, 7, f.k, 3.6, 2.2, f.c, f.m); }, true);
ICONS.bouquet = p => { p.poly([[4, 11], [17, 11], [10.5, 20]], '#fff0d0'); [[6, 8, '#f0506f'], [14, 8, '#6f9cff'], [10, 5, '#fffaf0']].forEach(([x, y, c]) => petals(p, x, y, 5, 2.6, 2, c, '#ffd04f')); };
ICONS.dullstar = p => { ICONS.star(p); p.atop(() => p.rect(0, 0, 22, 22, '#4b4280')); };
ICONS.trapeze = p => { p.rect(5, 1, 1, 14, '#fff3d0').rect(15, 1, 1, 14, '#fff3d0').rect(3, 14, 15, 3, '#ffb84f'); };
ICONS.trampoline = p => { p.rect(2, 11, 17, 3, '#5fc0ff').rect(1, 10, 2, 4, '#ff7f9a').rect(18, 10, 2, 4, '#ff7f9a').rect(4, 14, 2, 5, '#c9d2e6').rect(15, 14, 2, 5, '#c9d2e6'); p.poly([[10, 1], [14, 6], [6, 6]], '#ffe066'); p.rect(9, 6, 3, 3, '#ffe066'); };
ICONS.ball = p => { p.ball(10, 10, 8, 8, '#ff6f7f', .2); p.atop(() => { p.poly([[10, 10], [2, 1], [10, 0]], '#ffe9b0').poly([[10, 10], [20, 8], [18, 18]], '#ffe9b0').poly([[10, 10], [6, 20], [0, 12]], '#ffe9b0'); }); };
ICONS.bike = p => { for (const x of [5, 15]) { p.flat(x, 14, 4.6, 4.6, '#ffe9b0'); p.flat(x, 14, 3, 3, '#3a2a5c'); p.rect(x - 1, 13, 2, 2, '#ffe9b0'); } p.poly([[5, 13], [8, 7], [13, 7], [15, 13], [10, 14]], '#ff6f7f'); p.rect(12, 3, 2, 5, '#c9d2e6').rect(12, 3, 5, 2, '#c9d2e6').rect(5, 5, 5, 2, '#5fc0ff'); };
ICONS.tent = p => { p.poly([[10.5, 3], [19, 10], [2, 10]], '#e8485f'); p.poly([[10.5, 3], [13, 10], [8, 10]], '#fff0d0'); p.rect(3, 10, 15, 9, '#e8485f').rect(6, 10, 3, 9, '#fff0d0').rect(12, 10, 3, 9, '#fff0d0').rect(9, 13, 3, 6, '#5a2040').rect(10, 0, 1, 4, '#c9d2e6').rect(11, 0, 4, 2, '#ffe066'); };

/* ───────── The four towns ───────── */
const TOWNS = [
  { n: 'Sunny Meadow', tent: ['#e8485f', '#fff0d6'], sky: ['#6fc4f0', '#a8e0f4', '#eaf8e0'], seat: '#7a3f5c', floor: '#d9a566', curb: '#e8485f', order: [0, 1, 2, 3], root: 60, scale: [0, 2, 4, 5, 7, 9, 11], lead: 'triangle' },
  { n: 'Seashell Bay', tent: ['#2fa8b8', '#fff4d8'], sky: ['#ff9a7a', '#ffc48a', '#ffe9b8'], seat: '#2f5a7a', floor: '#e8c98a', curb: '#ff8f6a', order: [2, 0, 3, 1], root: 65, scale: [0, 2, 4, 5, 7, 9, 11], lead: 'square' },
  { n: 'Frosty Peak', tent: ['#5a6fd8', '#eef4ff'], sky: ['#3f4a9c', '#7a8fd8', '#d8c4ec'], seat: '#3a3f74', floor: '#b8c8e8', curb: '#8fb0ff', order: [1, 3, 0, 2], root: 57, scale: [0, 2, 3, 5, 7, 8, 11], lead: 'triangle' },
  { n: 'Starlight City', tent: ['#7a3fa8', '#ffd35a'], sky: ['#12103a', '#33246c', '#8a3f8a'], seat: '#33205c', floor: '#8a5a8c', curb: '#ffd35a', order: [3, 2, 1, 0], root: 63, scale: [0, 2, 4, 5, 7, 9, 11], lead: 'square' },
];
// The view behind the audience, the tent roof, the seats and the ring, all painted once for each town
function townArt(i, v) {
  const t = TOWNS[i];
  return art('town' + i, W, H, (p, r) => {
    const base = v.stand + 8; sky(p, t.sky, 0, base);
    if (i === 0) { [[.18, 70], [.62, 56], [.86, 84]].forEach(([x, y]) => { for (const [a, b, s] of [[0, 0, 11], [-11, 3, 8], [12, 3, 9]]) p.flat(x * W + a, y + b, s * 1.3, s * .7, '#ffffff'); }); p.ball(W * .1, base + 26, W * .35, 60, '#8fcf7a'); p.ball(W * .75, base + 34, W * .5, 76, '#6fbf6a'); for (let k = 0; k < 6; k++) pine(p, W * (.12 + k * .16) + r() * 14, base - 6 + r() * 8, 24 + r() * 14, '#4f9f62'); }
    if (i === 1) { p.ball(W * .5, base - 34, 20, 20, '#fff4c0', .8); p.rect(0, base - 30, W, 40, '#3f8fb8'); for (let k = 0; k < 60; k++) { const y = r() * 30; p.rect(r() * W, base - 30 + y, 4 + r() * 10, 1, r() < .5 ? '#7fc8d8' : '#ffd8a0'); } for (let k = 0; k < 12; k++) p.rect(W * .5 - 12 + r() * 20, base - 29 + k * 2.4, 8 + r() * 10, 1, '#fff4c0'); for (const [x, s] of [[.2, 1], [.82, .8]]) { const X = W * x, Y = base - 20; p.poly([[X, Y - 26 * s], [X + 13 * s, Y - 4], [X, Y - 4]], '#fffaf0'); p.poly([[X - 2, Y - 20 * s], [X - 2, Y - 4], [X - 10 * s, Y - 4]], '#ff8f7a'); p.poly([[X - 13 * s, Y - 3], [X + 14 * s, Y - 3], [X + 9 * s, Y + 3], [X - 9 * s, Y + 3]], '#8a4a4a'); } }
    if (i === 2) { stars(p, r, 26, base * .55); [[.15, 64], [.45, 88], [.8, 72]].forEach(([x, h]) => { p.poly([[W * x, base - h], [W * x + h * .95, base + 4], [W * x - h * .95, base + 4]], '#6a78b8'); p.poly([[W * x, base - h], [W * x + h * .3, base - h * .62], [W * x + 4, base - h * .52], [W * x - h * .12, base - h * .66], [W * x - h * .32, base - h * .6]], '#f4f8ff'); }); p.ball(W * .5, base + 24, W * .7, 36, '#dfe8fa'); for (let k = 0; k < 9; k++) pine(p, W * (.04 + k * .12) + r() * 12, base - 2 + r() * 6, 22 + r() * 18, '#4a6a8c', true); }
    if (i === 3) { stars(p, r, 90, base * .9); bigMoon(p, W * .8, base * .55, 15); for (let k = 0; k < 16; k++) { const x = k * W / 15 - 12, h = 24 + r() * 52, w = 16 + r() * 14; p.rect(x, base - h, w, h + 8, k % 2 ? '#241c58' : '#2f2468'); for (let y = base - h + 4; y < base; y += 6) for (let a = x + 3; a < x + w - 3; a += 5) if (r() < .5) p.rect(a, y, 2, 3, r() < .6 ? '#ffd87a' : '#ff9ac0'); } }
    // seats
    p.rect(0, base, W, v.floor - base + 6, ramp(t.seat)[0]);
    for (let y = base; y < v.floor; y += 20) p.rect(0, y, W, 3, ramp(t.seat)[2]).rect(0, y + 3, W, 2, ramp(t.seat)[1]);
    // ring floor and its painted curb
    p.rect(0, v.floor, W, H - v.floor, t.floor); for (let k = 0; k < W * .9; k++) p.rect(r() * W, v.floor + 12 + r() * (H - v.floor - 12), 2 + r() * 3, 1, ramp(t.floor)[r() < .5 ? 1 : 3]);
    for (let x = 0, k = 0; x < W; x += 20, k++) p.rect(x, v.floor, 20, 10, k % 2 ? '#fff4dc' : t.curb).rect(x, v.floor + 8, 20, 3, ramp(k % 2 ? '#fff4dc' : t.curb)[1]);
  });
}
// The tent roof and the drapes on both sides
function tentArt(i, v) {
  const t = TOWNS[i];
  return art('tent' + i, W, H, p => {
    const n = tall() ? 9 : 13, sw = W / n, y1 = v.roof;
    for (let k = 0; k < n; k++) { const c = ramp(t.tent[k % 2]), x0 = k * sw, x1 = x0 + sw, m = x => W / 2 + (x - W / 2) * .3; p.poly([[m(x0), -2], [m(x1), -2], [x1, y1], [x0, y1]], c[2]); p.flat(x0 + sw / 2, y1, sw / 2, 7, c[2]); p.rect(x0 + 1, y1 - 3, sw - 1, 2, c[1]); }
    for (const s of [0, 1]) for (let y = y1; y < v.floor; y++) { const u = (y - y1) / (v.floor - y1), w = 9 + 12 * (1 - Math.sin(Math.min(1, u * 1.25) * Math.PI) * .85) - u * 3; for (let x = 0; x < w; x++) { const c = ramp(t.tent[Math.floor(x / 5) % 2]); p.dot(s ? W - 1 - x : x, y, c[x > w - 2 ? 1 : 2]); } }
  });
}
// People love the show! (The audience is all animals.)
const FANS = [['cat', '#f0a050'], ['bunny', '#f4eef4'], ['bear', '#a0694a'], ['fox', '#e8803c'], ['wolf', '#8f97b5'], ['deer', '#c08a5a'], ['cat', '#6b6485'], ['bunny', '#c9a88a'], ['bear', '#e8dcc8'], ['wolf', '#c3cbe0']];
const SCARVES = ['#e8607a', '#5fa8e8', '#5fb870', '#ffc85a', '#b07ff0', null];
const fanArt = (k, dim) => { const a = FANS[k % FANS.length], look = { animal: a[0], fur: a[1], scarf: SCARVES[k % 6] || undefined }; return art('fan' + k % 30 + dim, 28, 30, p => { p.g.drawImage(mini(look), 0, 0); p.atop(() => p.rect(0, 0, 28, 30, dim)); }); };
