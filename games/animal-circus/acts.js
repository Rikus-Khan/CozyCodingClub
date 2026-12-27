'use strict';
/* Animal Circus, part 3: the four acts.
   Each act has: make (writes the list of tricks), spot (where the performer is at any beat), draw, and back (when to return after a fall).
   A trick is called a cue. b is the beat it belongs to, and k says what kind it is. */

// Where things go on a wide screen and on a tall phone
const place = () => tall() ? { roof: 62, rig: 46, rope: 116, amp: .56, gap: 166, high: 40, stand: 236, floor: 366, net: 392, tr: 334, trGap: 84, air: [0, 56, 122, 0, 215], beam: 318, wire: 292, bx: 78, speed: 58, mid: .44, walk: 190 }
  : { roof: 50, rig: 34, rope: 80, amp: .8, gap: 196, high: 30, stand: 112, floor: 206, net: 230, tr: 194, trGap: 112, air: [0, 34, 74, 0, 104], beam: 198, wire: 178, bx: 150, speed: 88, mid: .4, walk: 320 };

// What each cue looks like on the beat line, and the word that helps you
const CUES = {
  go: { c: '#ffb84f', w: 'Let go!' }, spin: { c: '#ff8fd0', w: 'Twirl!' }, grab: { c: '#7fe08f', w: 'Grab!' },
  L: { c: '#6fc4ff', w: 'Left!' }, M: { c: '#ffe066', w: 'Up!' }, R: { c: '#ff9ac0', w: 'Right!' },
  hold: { c: '#ff8f6f', w: 'Hold...' }, let: { c: '#7fe08f', w: 'Let go!' }, tap: { c: '#ffe066', w: 'Hop!' },
  up: { c: '#7fe08f', w: 'Hop!' }, down: { c: '#c79bff', w: 'Duck!' },
};
const cueArt = k => art('cue' + k, 20, 20, p => {
  const c = CUES[k].c, w = '#2a1a3e'; if (k === 'let') { p.flat(10, 10, 8.5, 8.5, c); p.flat(10, 10, 5, 5, '#1c1436'); return; } p.ball(10, 10, 8.5, 8.5, c, .4);
  const arrow = { go: 1, R: 1, L: 3, M: 0, up: 0, down: 2 }[k];
  if (arrow != null) { const pts = [[0, -6], [5, 0], [2, 0], [2, 5], [-2, 5], [-2, 0], [-5, 0]].map(([x, y]) => { for (let i = 0; i < arrow; i++) [x, y] = [-y, x]; return [10 + x, 10 + y]; }); p.poly(pts, w); }
  if (k === 'spin') { const s = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 2.6 : 6; s.push([10 + Math.cos(a) * r, 10 + Math.sin(a) * r]); } p.poly(s, w); }
  if (k === 'grab') { p.rect(6, 9, 8, 5, w); for (const x of [6, 9, 12]) p.rect(x, 5, 2, 5, w); p.rect(4, 8, 2, 4, w); }
  if (k === 'hold') p.rect(6, 6, 3, 8, w).rect(11, 6, 3, 8, w); if (k === 'tap') p.flat(10, 10, 3.5, 3.5, w);
}, true);

const beat = () => Band.pos / S.seg.spb;
const started = c => c.hb ?? (S.auto && beat() >= c.b ? c.b : null);          // the beat when this trick really began, if it did
const arc = (u, h) => Math.sin(clamp(u, 0, 1) * Math.PI) * h;
const me = (pose, mood) => performer(S.look, pose, mood);
const later = (list, b) => list.find(c => c.b >= b);
const soon = (seg, b, secs = 1.9) => b + secs / seg.spb;

const ACTS = {
  /* ───────── Trapeze: let go on the ONE, fly, and grab on the next ONE ───────── */
  trapeze: {
    n: 'Trapeze', icon: 'trapeze', bpm: [124, 134, 146, 156], how: ['Tap to let go when you swing up high.', 'Tap again to grab the next bar!'], more: ['', 'A red light means wait for one more swing.', 'Tap on the star in the air to twirl!', 'Big leaps are longer. Listen for the beat!'],
    count: [8, 9, 10, 12],
    make(r, tier, n) {
      const cues = [], sw = []; let b = 0;
      for (let i = 0; i < n; i++) {
        const wait = tier > 0 && i > 1 && r() < .24, far = tier > 2 && i > 2 && r() < .3, H = wait ? 9 : 3, F = far ? 6 : 3, go = b + H; sw.push({ b, H, F, go: { b: go, k: 'go' }, wait });
        const s = sw[i]; cues.push(s.go); if (far) cues.push({ b: go + 3, k: 'spin' }); else if (tier > 1 && i > 1 && r() < .5) cues.push({ b: go + 1, k: 'spin' }); s.grab = { b: go + F, k: 'grab' }; cues.push(s.grab); b = go + F;
      }
      sw.push({ b, H: 99, F: 3, go: { b: b + 99 } }); return { cues, sw, tail: 4 };
    },
    at(b) { const sw = S.seg.sw; let i = 0; while (i + 1 < sw.length && sw[i + 1].b <= b) i++; return i; },
    // Where bar i is at beat b. Every bar swings in time with the waltz.
    bar(i, b) { const v = S.v, s = S.seg.sw[i], a = -v.amp * Math.cos((b - s.b) / 3 * Math.PI) * (s.H > 50 && b > s.b + 3 ? Math.exp(-(b - s.b - 3) / 5) : 1); return { x: i * v.gap + Math.sin(a) * v.rope, y: v.rig + Math.cos(a) * v.rope, a }; },
    hang(i, b) { const q = this.bar(i, b), t = -q.a * .55; return { x: q.x - Math.sin(t) * -HANDS, y: q.y + Math.cos(t) * -HANDS, rot: t, pose: 'hang', i }; },
    spot(b) {
      const i = this.at(b), sw = S.seg.sw;
      const s = sw[i], hb = started(s.go); if (hb == null || b < hb) return this.hang(i, b);
      const p0 = this.hang(i, hb), end = s.go.b + s.F, p1 = this.hang(i + 1, end), u = clamp((b - hb) / (end - hb), 0, 1), k = u * u * (3 - 2 * u), spin = S.seg.cues.some(c => c.k === 'spin' && c.b > s.go.b && c.b < end && started(c) != null), turns = (s.go.res === 'ok' ? 1 : s.F > 3 ? 2 : 1) + (spin ? 1 : 0);
      return { x: lerp(p0.x, p1.x, u), y: lerp(p0.y, p1.y, u) - arc(u, s.F > 3 ? v2(S.v.high * 1.5) : S.v.high), rot: lerp(p0.rot, p1.rot + turns * TAU, k), pose: u < .1 || u > .86 ? 'hang' : spin && u > .3 && u < .75 ? 'star' : 'tuck', mood: 'happy', i: i + u, air: true };
    },
    cam(p) { return p.i * S.v.gap - W * S.v.mid; },
    back(b) { const s = later(S.seg.sw, soon(S.seg, b)); return s ? s.b : S.seg.end; },
    draw(b, p) {
      const v = S.v, cam = S.cam, near = Math.floor(p.i); box(0, v.rig - 4, W, 3, '#6b4a7c'); box(0, v.rig - 4, W, 1, '#a884b8');
      for (let i = Math.max(0, near - 1); i < S.seg.sw.length && i <= near + 2; i++) {
        const q = this.bar(i, b), X = q.x - cam, px = i * v.gap - cam; if (X < -60 && px < -60 || px > W + 60) continue; G.strokeStyle = '#fff3d0'; G.lineWidth = 1; G.beginPath(); for (const s of [-1, 1]) { G.moveTo(px + s * 9, v.rig); G.lineTo(X + s * 9, q.y); } G.stroke();
        const s = S.seg.sw[i], live = !S.fall && i === near && s.go.hb == null && Math.abs(s.go.b - b) < .5; box(X - 13, q.y - 2, 26, 4, '#5a3050'); box(X - 12, q.y - 1, 24, 2, live ? '#a8ffb0' : '#ffb84f'); box(px - 12, v.rig - 5, 24, 5, '#ffd84f');
        if (s.H < 50 && S.seg.tier > 0) { const wait = s.wait && s.go.b - b > 3.2; box(px - 4, v.rig + 2, 8, 9, '#2a1a3e'); box(px - 2, v.rig + 4, 4, 5, wait ? '#ff5f6f' : '#7fff9a'); glow(px, v.rig + 6, 14, wait ? '#ff5f6f' : '#7fff9a', .5); if (wait && i === near && s.go.b - b < 7.5) label('Wait...', px, v.rig + 22, '#ffc0c8'); }
      }
    },
  },
  /* ───────── Trampoline: as you land, tap the trampoline you want to jump to ───────── */
  trampoline: {
    n: 'Trampoline', icon: 'trampoline', bpm: [92, 100, 108, 116], how: ['Look for the glowing trampoline.', 'Tap it just as you land! Arrow keys work too.'], more: ['', 'Giant jumps take longer. Wait for the landing!', 'Watch out for quick little hops.', 'Quick hops and giant jumps, all mixed up!'],
    count: [18, 21, 25, 29],
    make(r, tier, n) {
      const cues = [], L = []; let b = 0, p = 1;
      for (let i = 0; i < n; i++) {
        const q = r(), prev = L[i - 1]; let air = tier === 0 ? 2 : tier === 1 ? (q < .25 && i > 2 ? 4 : 2) : q < .3 + tier * .05 && i > 2 ? 1 : q < .55 ? 4 : 2; if (prev && prev.air === 4 && air === 4) air = 2; if (i === n - 1) air = 4;
        let to = i < 3 && tier === 0 || i === n - 1 ? 1 : air === 1 ? clamp(p + Math.floor(r() * 3) - 1, 0, 2) : Math.floor(r() * 3); if (i > 3 && to === p && r() < .5) to = p === 1 ? (r() < .5 ? 0 : 2) : 1;
        const c = { b, k: 'LMR'[to], p, to, air }; L.push(c); cues.push(c); p = to; b += air;
      }
      return { cues, L, end0: b, tail: 5 };
    },
    x: p => W / 2 + (p - 1) * S.v.trGap,
    spot(b) {
      const L = S.seg.L, v = S.v, feet = v.tr - FEET + 2; let i = -1; while (i + 1 < L.length && L[i + 1].b <= b) i++;
      if (i < 0) { const u = clamp(1 + b / 2, 0, 1); return { x: this.x(L[0].p), y: feet - (1 - u * u) * v.air[4], rot: 0, pose: 'cheer', mood: 'happy', air: true }; }
      const c = L[i], hb = started(c), dip = Math.max(0, 1 - Math.abs(b - c.b - .1) * 4) * 7;
      if (hb == null || b < hb) return { x: this.x(c.p), y: feet + dip, rot: 0, pose: 'stand', dip: [c.p, dip] };
      const end = c.b + c.air, u = (b - Math.max(hb, c.b)) / (end - Math.max(hb, c.b)); if (u >= 1) return { x: this.x(c.to), y: feet, rot: 0, pose: 'cheer', mood: 'happy' };
      const turns = c.air > 3 ? 2 : c.air > 1 && c.res !== 'ok' ? 1 : 0, k = clamp((u - .18) / .64, 0, 1); return { x: lerp(this.x(c.p), this.x(c.to), u), y: feet - 4 * u * (1 - u) * v.air[c.air], rot: k * k * (3 - 2 * k) * TAU * turns * (c.to < c.p ? -1 : 1), pose: u < .16 ? 'cheer' : u > .84 ? 'stand' : turns ? (c.air > 3 ? 'star' : 'tuck') : 'star', mood: 'happy', air: true, dip: [c.p, dip] };
    },
    back(b) { const c = later(S.seg.L, soon(S.seg, b)); return c ? c.b : S.seg.end; },
    draw(b, p) {
      const v = S.v, L = S.seg.L, n = L.find(c => c.hb == null && !c.done && c.b > b - .6);
      for (let i = 0; i < 3; i++) {
        const x = this.x(i), on = n && n.to === i && !S.fall && n.b - b < 2.2, dip = p.dip && p.dip[0] === i ? p.dip[1] : 0, w = tall() ? 34 : 42;
        if (on) { glow(x, v.tr, 44, CUES[n.k].c, .75); }
        for (const s of [-1, 1]) { box(x + s * (w - 4) - 1, v.tr + 2, 3, v.floor + 6 - v.tr, '#5a5480'); box(x + s * (w - 4) - 1, v.tr + 2, 1, v.floor + 6 - v.tr, '#a8a4d0'); }
        for (let k = -w + 6; k < w - 5; k += 2) box(x + k, v.tr + dip * Math.cos(k / w * 1.5), 2, 3, on ? '#fff' : '#3f8fd8'); box(x - w, v.tr - 2, 8, 6, on ? CUES[n.k].c : '#e8607a'); box(x + w - 8, v.tr - 2, 8, 6, on ? CUES[n.k].c : '#e8607a');
        if (on) spr(cueArt(n.k), x, v.tr + 14 + Math.sin(b * Math.PI) * 2);
      }
      // a balloon waits at the top of every jump
      for (const c of L) { if (c.air < 2 || c.b + c.air < b || c.b - b > 1.5 || c.done === 'skip' || c.done === 'miss') continue; const top = c.b + c.air / 2, x = (this.x(c.p) + this.x(c.to)) / 2, y = v.tr - FEET - v.air[c.air] - 26; if (b < top) spr(balloon(c.b % 5), x + Math.sin(b) * 2, Math.max(y, 44)); else if (!c.pop && c.hb != null) { c.pop = true; Kit.burst(x, Math.max(y, 44), 16, ['#ff7fa8', '#ffe066', '#6fd0ff', '#fff'], { v: 80 }); honk('pop'); } }
    },
  },
  /* ───────── Balancing ball: press and hold while it rolls, let go at the flag ───────── */
  ball: {
    n: 'Balancing Ball', icon: 'ball', bpm: [88, 96, 104, 112], how: ['Press and HOLD to strike a pose.', 'Let go when the ball reaches the flag!'], more: ['', 'Some rolls are long. Keep holding!', 'A yellow dot means just one quick tap.', 'Short rolls, long rolls and quick taps!'],
    count: [10, 11, 13, 15],
    make(r, tier, n) {
      const cues = [], rolls = []; let b = 0, x = .5, dir = 1;
      for (let i = 0; i < n; i++) {
        const q = r(), len = tier === 0 ? (i > 3 && q < .35 ? 4 : 2) : tier === 1 ? (q < .4 ? 4 : q < .6 ? 3 : 2) : tier === 2 ? (q < .3 ? 4 : q < .5 ? 3 : 2) : q < .25 && i > 1 ? 1 : q < .5 ? 3 : q < .7 ? 4 : 2, far = len * .13 + .06;
        if (x + dir * far > .92 || x + dir * far < .08) dir = -dir; const to = clamp(x + dir * far, .06, .94), h = { b, k: 'hold', len }, e = { b: b + len, k: 'let', of: h }; h.end = e; cues.push(h, e); rolls.push({ b, len, x, to, h, e }); x = to; dir = -dir; b += len;
        let gap = len % 2 ? 1 : 2; if (tier > 1 && gap === 2 && r() < .55) cues.push({ b: b + 1, k: 'tap' }); b += gap;
      }
      return { cues, rolls, tail: 3 };
    },
    px: u => W / 2 + (u - .5) * S.v.walk * (tall() ? 1.1 : 1.2),
    spot(b) {
      const R = S.seg.rolls, v = S.v, y = v.beam - 40 - FEET + 1; let i = 0; while (i + 1 < R.length && R[i + 1].b <= b) i++; const q = R[i], hb = started(q.h);
      const sway = Math.sin(b * Math.PI) * .07, hop = S.seg.cues.find(c => c.k === 'tap' && started(c) != null && b >= c.hb && b < c.hb + .8), lift = hop ? arc((b - hop.hb) / .8, 24) : 0;
      if (b < q.b || hb == null || b < hb) return { x: this.px(q.x), y: y - lift, rot: hop ? 0 : sway, pose: hop ? 'cheer' : 'stand', roll: this.px(q.x) / 20, bx: this.px(q.x) };
      const u = clamp((b - hb) / (q.e.b - hb), 0, 1), x = this.px(lerp(q.x, q.to, u)), done = q.e.hb != null || S.auto && u >= 1; return { x, y: y - lift, rot: done ? sway : (q.to > q.x ? 1 : -1) * .16 * Math.min(1, u * 5), pose: hop ? 'cheer' : done ? 'stand' : 'pose', mood: 'happy', roll: x / 20, bx: x, flip: q.to < q.x };
    },
    back(b) { const c = S.seg.rolls.find(q => q.b - 1 >= soon(S.seg, b)); return c ? c.b - 1 : S.seg.end; },
    draw(b, p) {
      const v = S.v, x0 = this.px(0) - 14, x1 = this.px(1) + 14; for (let x = x0 + 14; x < x1; x += (x1 - x0 - 28) / 3) { box(x - 3, v.beam + 6, 6, v.floor + 6 - v.beam, '#6b3f5c'); box(x - 3, v.beam + 6, 2, v.floor + 6 - v.beam, '#a4687f'); }
      box(x0, v.beam, x1 - x0, 8, '#5a2a4c'); box(x0, v.beam, x1 - x0, 5, '#e8b05f'); box(x0, v.beam, x1 - x0, 2, '#ffe0a0'); for (let x = x0 + 6, k = 0; x < x1 - 4; x += 14, k++) box(x, v.beam + 5, 5, 3, k + Math.floor(b) & 1 ? '#ffe066' : '#fff');
      const q = S.seg.rolls.find(q => q.e.hb == null && !q.e.done && q.e.b > b - .6), back = S.fall && S.fall.bx; if (q && q.b - b < 2.5 && !S.auto) {
        const a = this.px(q.x), z = this.px(q.to), y = v.beam; for (let k = 0; k <= 10; k++) box(lerp(a, z, k / 10) - 1, y - 3, 3, 2, '#ffffffaa'); box(z, y - 34, 2, 34, '#fff'); const wave = Math.round(Math.sin(b * 3) * 2); G.fillStyle = CUES.let.c; G.beginPath(); G.moveTo(z + 2, y - 34); G.lineTo(z + 18, y - 28 + wave); G.lineTo(z + 2, y - 21); G.fill(); }
      const bx = back != null ? back : p.bx, roll = bx / 20; spr(bigBall(), bx, v.beam - 20, { rot: roll });
      if (S.hold) glow(bx, v.beam - 24, 46, '#ffd080', .35);
    },
  },
  /* ───────── Tiny bike: ride the wire. Hop off the springs and duck under the flags ───────── */
  bike: {
    n: 'Tiny Bike', icon: 'bike', bpm: [92, 100, 108, 116], how: ['Tap when your bike reaches a spring.', 'Boing! You hop over the bumpy things.'], more: ['', 'Now you can duck too! Up hops, down ducks.', 'More bumps, closer together. Feel the beat!', 'Some tricks are between the beats. Listen!'],
    count: [13, 15, 17, 19],
    make(r, tier, n) {
      const cues = [], cells = [[[0], [0, 2]], [[0, 2], [0, 2], [0, 2, 3]], [[0, 2, 3], [0, 1, 2], [0, 2]], [[0, 1.5, 3], [0, 1, 2], [0, 2, 3], [0, 1.5, 3]]][tier]; let last = 'down';
      for (let i = 0; i < n; i++) for (const o of i < 2 ? [0] : i === n - 1 ? [0] : cells[Math.floor(r() * cells.length)]) { const k = tier === 0 || i < 1 ? 'up' : i === 2 && last === 'up' ? 'down' : r() < .55 ? 'up' : 'down'; last = k; cues.push({ b: i * 4 + o, k, v: Math.floor(r() * 3) }); }
      cues.forEach((c, i) => c.gap = i + 1 < cues.length ? cues[i + 1].b - c.b : 2); return { cues, ducks: tier > 0, tail: 3 };
    },
    spot(b) {
      const v = S.v, C = S.seg.cues; let c = null; for (const q of C) { const h = started(q); if (h != null && b >= h) c = q; } const dur = c ? Math.min(1.05, c.gap * .92) : 1, u = c ? (b - started(c)) / dur : 2, y = v.wire - FEET - 5;
      const hop = u < 1 && c.k === 'up', low = u < 1 && c.k === 'down'; return { x: v.bx, y: y - (hop ? arc(u, 36) : 0) - Math.abs(Math.sin(b * Math.PI)) * (hop || low ? 0 : 2), rot: hop ? (c.res === 'perfect' && c.gap >= 1.5 ? -TAU * u : Math.sin(u * TAU) * -.3) : 0, pose: low ? 'duck' : 'ride', mood: hop || low ? 'happy' : '', wheel: b, bike: true, air: hop };
    },
    back(b) { const c = S.seg.cues.find(q => q.b - 1 >= soon(S.seg, b)); return c ? c.b - 1 : S.seg.end; },
    draw(b, p) {
      const v = S.v, sx = c => v.bx + (c.b - b) * v.speed; for (let x = -((b * v.speed) % 240 + 240) % 240; x < W + 10; x += 240) { box(x, v.wire - 6, 5, v.floor + 12 - v.wire, '#6b3f7c'); box(x, v.wire - 6, 2, v.floor + 12 - v.wire, '#b07fc0'); box(x - 3, v.wire - 9, 11, 5, '#ffd84f'); }
      box(0, v.wire, W, 3, '#3a2050'); box(0, v.wire, W, 1, '#fff3d0');
      for (const c of S.seg.cues) {
        const x = sx(c); if (x < -60 || x > W + 60) continue; const near = !S.fall && c.hb == null && !c.done && Math.abs(c.b - b) < .3;
        if (c.k === 'up') { const h = c.hb != null ? 11 : near ? 4 : 7; for (let k = 0; k < h; k += 3) box(x - 6 + (k % 2), v.wire - 2 - k, 12, 1, '#c9d2e6'); box(x - 9, v.wire - h - 3, 18, 3, near ? '#fff' : CUES.up.c); spr(bump(c.v), x + v.speed * .5 * Math.min(1, c.gap), v.wire - 8); }
        else { box(x - 1, v.wire - 9, 3, 9, '#c79bff'); spr(cueArt('down'), x, v.wire - 14, { s: near ? 1.1 : .8 }); const X = x + v.speed * .45 * Math.min(1, c.gap), w = 26, y = v.wire - 48; box(X - w / 2, y - 16, w, 3, '#fff3d0'); for (const s of [-1, 1]) { G.strokeStyle = '#fff3d066'; G.lineWidth = 1; G.beginPath(); G.moveTo(X + s * w / 2, y - 16); G.lineTo(X + s * w / 2, S.v.roof); G.stroke(); } for (let k = 0; k < 4; k++) { box(X - w / 2 + k * 7, y - 13, 6, 14 + Math.sin(b * 3 + k) * 2, ['#ff7f9a', '#ffe066', '#7fd0ff', '#a8f0a0'][k]); } }
      }
    },
  },
};
const v2 = h => Math.min(h, tall() ? 90 : 42);
const ACT_IDS = ['trapeze', 'trampoline', 'ball', 'bike'];

/* ───────── Props ───────── */
const balloon = i => art('balloon' + i, 20, 30, p => { const c = ['#ff7fa8', '#ffd84f', '#6fd0ff', '#a8e08f', '#c79bff'][Math.floor(i) % 5]; p.rect(10, 18, 1, 11, '#ffffff99'); p.poly([[10, 16], [13, 20], [7, 20]], ramp(c)[1]); p.ball(10, 9, 7.5, 8.5, c, .3); p.rect(6, 5, 2, 3, '#fff'); }, true);
const bigBall = () => art('bigball', 42, 42, p => { const c = ['#e8485f', '#fff0d0', '#3fa8d8', '#ffd84f', '#e8485f', '#fff0d0', '#3fa8d8', '#ffd84f']; for (let i = 0; i < 8; i++) { const pts = [[21, 21]]; for (let k = 0; k <= 4; k++) { const a = (i + k / 4) * TAU / 8; pts.push([21 + Math.cos(a) * 19.5, 21 + Math.sin(a) * 19.5]); } p.poly(pts, c[i]); } p.flat(21, 21, 5, 5, '#ffffff'); p.flat(21, 21, 3, 3, '#e8485f'); }, true);
// Bumpy things on the wire: a sleepy snail, a cushion and a rubber duck
const bump = i => art('bump' + i, 26, 20, p => {
  if (i === 0) { p.ball(10, 16, 9, 3, '#e8d08a', .3); p.ball(12, 10, 7, 7, '#c77fd8', .2); p.flat(12, 10, 3.6, 3.6, '#a05fb8'); p.flat(12, 10, 1.6, 1.6, '#e8b0f0'); p.ball(21, 12, 3, 4, '#e8d08a', .4); p.rect(21, 11, 2, 1, '#3a2a3c').rect(20, 5, 1, 4, '#e8d08a').rect(23, 5, 1, 4, '#e8d08a'); }
  if (i === 1) { p.ball(13, 12, 11, 6.5, '#ff8fb0', .3); p.rect(12, 11, 3, 3, '#ffe066'); for (const x of [2, 24]) for (const y of [7, 17]) p.ball(x, y, 2, 2, '#ffe066', .3); }
  if (i === 2) { p.ball(12, 14, 9, 5, '#ffd84f', .3); p.ball(18, 7, 5, 5, '#ffd84f', .4); p.rect(22, 7, 4, 2, '#ff8f3c').rect(18, 5, 2, 2, '#2a1a30'); p.poly([[2, 8], [8, 12], [4, 15]], '#ffc83c'); }
}, true);
const tinyBike = f => art('tinybike' + f, 48, 26, p => {
  for (const x of [11, 36]) { p.flat(x, 15, 9.5, 9.5, '#ffe9b0'); p.flat(x, 15, 7.4, 7.4, '#4a3a6c'); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + f * TAU / 16; for (let k = 2; k < 7; k++) p.dot(x + Math.cos(a) * k, 15 + Math.sin(a) * k, '#ffe9b0'); } p.flat(x, 15, 2, 2, '#ff7f9a'); }
  const bar = (a, b, c, d) => { for (let k = 0; k <= 24; k++) p.rect(lerp(a, c, k / 24), lerp(b, d, k / 24), 3, 3, '#ff5f7f'); }; bar(11, 13, 17, 5); bar(17, 5, 32, 5); bar(17, 5, 23, 15); bar(23, 15, 32, 5); bar(11, 14, 23, 15); bar(32, 1, 35, 13);
  p.rect(30, 0, 8, 2, '#c9d2e6').rect(12, 3, 10, 3, '#5fc0ff'); p.rect(5, 1, 1, 9, '#fff').poly([[5, 1], [0, 3], [5, 6]], '#ffe066');
}, true);
