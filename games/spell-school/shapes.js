'use strict';
/* Spell School, part 1: reading shapes.
   Reader.read(points) looks at a wobbly line and says which magic shape it is, or that it is only a scribble.
   How it works: tidy the line into 64 evenly spaced dots, stretch it to a standard size,
   then lay it over perfect examples of every shape and see which one fits best. */
const Reader = (() => {
  const N = 64, hyp = Math.hypot, TURN = Math.PI * 2;

  /* ───────── Tidying a line ───────── */
  const lengthOf = p => { let L = 0; for (let i = 1; i < p.length; i++) L += hyp(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
  function even(p, n = N) {                      // n dots, all the same distance apart along the line
    const L = lengthOf(p), out = [p[0].slice(0, 2)]; let i = 1, at = 0;
    for (let k = 1; k < n - 1; k++) {
      const want = L * k / (n - 1); let d;
      while (i < p.length - 1 && at + (d = hyp(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])) < want) { at += d; i++; }
      d = hyp(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) || 1; const t = Math.max(0, Math.min(1, (want - at) / d));
      out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]);
    }
    out.push(p[p.length - 1].slice(0, 2)); return out;
  }
  function smooth(p) { return p.map((q, i) => i && i < p.length - 1 ? [(p[i - 1][0] + q[0] * 2 + p[i + 1][0]) / 4, (p[i - 1][1] + q[1] * 2 + p[i + 1][1]) / 4] : q); }
  function bounds(p) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of p) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return { x: a, y: b, w: c - a, h: d - b }; }
  // Fits the dots in a box from -1 to 1. Very long, thin drawings stay a bit thin, so a line never turns into a circle.
  function fit(p, thin = 2) {
    const b = bounds(p), big = Math.max(b.w, b.h, 1e-6), w = Math.max(b.w, big / thin), h = Math.max(b.h, big / thin), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    return p.map(([x, y]) => [(x - cx) / w * 2, (y - cy) / h * 2]);
  }
  // Which way the line is heading at every dot
  function heading(p, loop) { const n = p.length; return p.map((q, i) => { const a = loop ? p[(i + n - 1) % n] : p[Math.max(0, i - 1)], b = loop ? p[(i + 1) % n] : p[Math.min(n - 1, i + 1)], d = hyp(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }); }

  /* ───────── Perfect examples ───────── */
  const spin = (p, a) => p.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
  const flip = p => p.map(([x, y]) => [-x, y]);
  const around = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n * TURN));
  const circle = around(48, a => [Math.sin(a), -Math.cos(a)]);
  const heart = around(48, a => [Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]);
  const point = (i, r = 1) => [Math.sin(i * TURN / 5) * r, -Math.cos(i * TURN / 5) * r];
  const star = [3, 0, 2, 4, 1, 3].map(i => point(i));                                    // the star you draw without lifting
  const starEdge = [...Array(11)].map((_, i) => point(i / 2, i % 2 ? .45 : 1));          // the star that only goes around the edge
  const coil = (turns, from, in0) => Array.from({ length: 90 }, (_, i) => { const t = i / 89, a = from + t * turns * TURN, r = 1 - t * (1 - in0); return [Math.sin(a) * r, -Math.cos(a) * r]; });
  const wave = (n, round, up) => { const out = []; if (!round) for (let i = 0; i <= n; i++) out.push([i, (i % 2 ? 1.6 : 0) * up]); else for (let i = 0; i <= n * 12; i++) out.push([i / 12, -Math.cos(i / 12 * Math.PI) * .8 * up]); return out; };
  // SHOW is how each shape looks in the game
  const SHOW = { fire: circle, ice: [[-1, -1], [0, 1], [1, -1]], leaf: [[0, -1], [-1, .85], [1, .85], [0, -1]], bolt: [[-1, -1], [1, -1], [-1, 1], [1, 1]], water: [[-1.2, -.8], [-.6, .8], [0, -.8], [.6, .8], [1.2, -.8]], wind: coil(2.4, 0, .05), heart, star };

  const list = [];
  function add(id, p, o = {}) {
    const loop = !!o.loop;
    for (const a of o.spin || [0]) for (const m of o.mirror ? [0, 1] : [0]) {
      const q = spin(m ? flip(p) : p, a * Math.PI / 180), e = fit(loop ? even(q, N + 1).slice(0, N) : even(q), o.thin); list.push({ id, loop, p: e, h: heading(e, loop), len: lengthOf(e), hard: o.hard || 1, thin: o.thin });
    }
  }
  const tilt = [-24, -12, 0, 12, 24];
  add('fire', circle, { loop: 1 });
  for (const s of [-.75, -.4, 0, .4, .75]) add('leaf', [[s, -1], [-1, 1], [1, 1], [s, -1]], { loop: 1, spin: [-14, 0, 14] });
  add('leaf', [[0, 1], [-1, -1], [1, -1], [0, 1]], { loop: 1, spin: [-14, 0, 14] });
  for (const k of [0, .3]) add('heart', heart.map(([x, y]) => [x, y - (1 - Math.abs(x)) * k * (y < 0 ? -1 : 0)]), { loop: 1, spin: [-18, 0, 18] });
  for (const [dip, top] of [[-.7, -1], [-.6, -.95], [-.5, -1]]) add('heart', [[0, dip], [-.35, top], [-.8, top * .92], [-1, -.45], [-.62, .3], [0, 1], [.62, .3], [1, -.45], [.8, top * .92], [.35, top], [0, dip]], { loop: 1, spin: [-18, 0, 18] });
  add('heart', [[0, -.45], [-.45, -1], [-1, -.55], [-.75, .1], [0, 1], [.75, .1], [1, -.55], [.45, -1], [0, -.45]], { loop: 1, spin: [-18, 0, 18] });
  add('star', star, { loop: 1, spin: [-24, -12, 0, 12, 24, 36] });
  add('star', starEdge, { loop: 1, spin: [-24, -12, 0, 12, 24, 36] });
  for (const s of [-.35, 0, .35]) add('ice', [[-1, -1], [s, 1], [1, -1]], { spin: [-20, 0, 20] });
  for (const e of [-.3, .3]) add('ice', [[-1, e < 0 ? -.3 : -1], [e, 1], [1, e < 0 ? -1 : -.3]], { spin: [-10, 0, 10] });
  add('ice', around(24, a => a).map((_, i) => [Math.cos(Math.PI - i / 24 * Math.PI), Math.sin(i / 24 * Math.PI) * 2]), { spin: [-15, 0, 15], hard: 1.1 });
  add('bolt', SHOW.bolt, { spin: tilt, mirror: 1 });
  add('bolt', [[-1, -1], [1, -.75], [-1, .75], [1, 1]], { spin: tilt, mirror: 1 });
  for (const n of [4, 5, 6]) for (const round of [0, 1]) for (const up of [1, -1]) if (n % 2 === 0 || up > 0) add('water', wave(n, round, up), { spin: [-15, 0, 15], mirror: n % 2, thin: 3 });
  for (const t of [1.75, 2, 2.4, 2.8, 3.3, 4]) for (const r of [.03, .25]) add('wind', coil(t, 0, r), { spin: [0, 45, 90, 135, 180, 225, 270, 315], mirror: 1 });
  // Things that are NOT spells. If a drawing looks more like one of these, it fizzles.
  add('', [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]], { loop: 1, spin: [-10, 0, 10], hard: 1.25 });
  add('', around(48, a => [Math.sin(a), Math.sin(2 * a) * .6]), { loop: 1, spin: [0, 90, 20, 70, 110, 160] });
  add('', [[-1, 1], [-1, -1], [1, 1], [1, -1]], { spin: [-12, 0, 12], mirror: 1 });
  add('', [[-1, 1], [0, -1], [1, 1]], { spin: tilt }); add('', [[-1, -1], [1, -1], [-.4, 1]], { spin: tilt, mirror: 1 }); add('', [[-1, -1], [-1, 1], [1, 1]], { spin: [-12, 0, 12], mirror: 1 });
  add('', Array.from({ length: 30 }, (_, i) => { const a = .9 + i / 29 * (TURN - 1.8); return [Math.cos(a), Math.sin(a)]; }), { spin: [0, 90, 180, 270], hard: 1.3 });

  /* ───────── Comparing ───────── */
  // How badly two shapes match: how far apart the dots are, plus how differently the lines are heading
  function compare(a, ah, t, limit) {
    let best = limit, how = null; const shifts = t.loop ? N : 1;
    for (const back of [0, 1]) for (let o = 0; o < shifts; o += 1) {
      let e = 0;
      for (let i = 0; i < N; i++) {
        const j = back ? (o + N - 1 - i) % N : (o + i) % N, q = t.p[j], g = t.h[j], s = back ? -1 : 1;
        e += hyp(a[i][0] - q[0], a[i][1] - q[1]) + .28 * (1 - s * (ah[i][0] * g[0] + ah[i][1] * g[1])); if (e > best * N) break;
      }
      if (e / N < best) { best = e / N; how = { back, o }; }
    }
    return how && { e: best, ...how };
  }
  // Ways to trim a drawing: little hooks at the ends, or a loop that goes past its own start
  function trims(p) {
    const n = p.length, open = [p], loops = [p], cut = (a, b) => p.slice(a, n - b), k = Math.round(n * .06); open.push(cut(k, 0), cut(0, k), cut(k, k));
    let best = 1e9, at = null; const b = bounds(p), size = Math.max(b.w, b.h);
    for (let i = 0; i < n * .3; i++) for (let j = 0; j < n * .3 && i + j < n * .4; j++) { const d = hyp(p[i][0] - p[n - 1 - j][0], p[i][1] - p[n - 1 - j][1]) / size + (i + j) / n * .5; if (d < best) { best = d; at = [i, j]; } }
    if (at && at[0] + at[1] > 0) loops.push(cut(...at)); return { open, loops, size, n };
  }
  // How many times a line crosses over itself. Circles, triangles and hearts should not do that much.
  function crossings(p) {
    let c = 0; const side = (a, b, q) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
    for (let i = 0; i < p.length - 1; i++) for (let j = i + 2; j < p.length - 1; j++) if (side(p[i], p[i + 1], p[j]) * side(p[i], p[i + 1], p[j + 1]) < 0 && side(p[j], p[j + 1], p[i]) * side(p[j], p[j + 1], p[i + 1]) < 0) c++;
    return c;
  }
  // How wobbly each shape may be. Easy shapes are strict, so scribbles don't sneak in. The star is hard, so it is kind.
  const LIMITS = { fire: .235, ice: .25, leaf: .26, bolt: .33, water: .35, wind: .29, heart: .27, star: .43 };
  function read(raw, want) {
    const p0 = raw.filter((q, i) => !i || hyp(q[0] - raw[i - 1][0], q[1] - raw[i - 1][1]) > .3), b = p0.length > 1 ? bounds(p0) : { w: 0, h: 0 };
    if (p0.length < 3 || Math.max(b.w, b.h) < 15) return { id: '', why: 'small' };
    if (hyp(p0[0][0] - p0[p0.length - 1][0], p0[0][1] - p0[p0.length - 1][1]) > .88 * lengthOf(even(p0, 24))) return { id: '', why: 'line' };
    const p = smooth(smooth(even(p0, 80))), T = trims(p), over = crossings(p), seen = {};
    const test = (q, loop) => {
      const gap = hyp(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) / T.size; if (loop && gap > .55) return; const lost = (T.n - q.length) / T.n;
      const e = loop ? even([...q, q[0]], N + 1).slice(0, N) : even(q), forms = {};
      for (const t of list) {
        if (t.loop !== loop) continue; const th = t.thin || 2, f = forms[th] || (forms[th] = (() => { const a = fit(e, th); return { a, h: heading(a, loop), len: lengthOf(a) }; })()), r = f.len / t.len; if (r > 1.5 || r < .6) continue;
        const plain = loop && 'fire leaf heart'.includes(t.id), add = (loop ? Math.max(0, gap - .15) * (plain ? .45 : .2) : 0) + (plain ? Math.max(0, over - 1) * .06 : 0) + Math.max(0, lost - .13) * .9 + Math.abs(Math.log(r)) * .22, was = seen[t.id], cap = Math.min(1, was ? was.e : 1), m = compare(f.a, f.h, t, (cap - add) / t.hard); if (!m) continue;
        const err = m.e * t.hard + add; if (!was || err < was.e) seen[t.id] = { e: err, t, m, dots: e };
      }
    };
    T.loops.forEach(q => test(q, true)); T.open.forEach(q => test(q, false));
    const order = Object.entries(seen).sort((a, b) => a[1].e - b[1].e); if (!order.length) return { id: '', why: 'scribble' };
    const [id, r] = order[0], next = order[1] ? order[1][1].e : 9, near = order.find(o => o[0]);
    // In class the teacher knows which shape you are trying, so that one may be a little wobblier
    const limit = (LIMITS[id] || 1) * (want && id === want ? 1.18 : 1);
    if (!id || r.e > limit || next - r.e < .012 && order[1][0] !== want) return { id: '', why: near && near[1].e < LIMITS[near[0]] * 1.35 ? 'close' : 'scribble', near: near && near[0], e: near && near[1].e };
    // The tidy version of the drawing, so the game can turn wobbles into perfect magic
    const bb = bounds(r.dots), to = r.dots.map((_, i) => { const j = r.m.back ? (r.m.o + N - 1 - i) % N : (r.m.o + i) % N, q = r.t.p[j]; return [bb.x + bb.w / 2 + q[0] * Math.max(bb.w, bb.h / 2) / 2, bb.y + bb.h / 2 + q[1] * Math.max(bb.h, bb.w / 2) / 2]; });
    return { id, e: r.e, neat: Math.round(Math.max(5, Math.min(100, 118 - r.e * 235))), from: r.dots, to, loop: r.t.loop };
  }
  // Two or three separate lines (like the two halves of a heart) joined end to end in the best order
  function join(strokes) {
    let all = [strokes[0]];
    for (const s of strokes.slice(1)) { const r = [...s].reverse(), gap = (a, b) => hyp(a[a.length - 1][0] - b[0][0], a[a.length - 1][1] - b[0][1]), a = all[0], ra = [...a].reverse(); all = [[a, s], [a, r], [ra, s], [ra, r]].sort((x, y) => gap(...x) - gap(...y)).map(x => [...x[0], ...x[1]]).slice(0, 1); }
    return all[0];
  }
  return { read, join, SHOW, TINY: { ...SHOW, wind: coil(1.55, 0, .08) }, even, bounds, lengthOf };
})();
if (typeof module !== 'undefined') module.exports = Reader;
