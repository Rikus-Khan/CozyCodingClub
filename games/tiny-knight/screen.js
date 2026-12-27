'use strict';
/* Tiny Knight, part 5: painting the screen, and the bag, map, shop and bug book pages. */

/* ───────── Words that wrap onto new lines ───────── */
function wrap(s, most) { const out = ['']; for (const w of s.split(' ')) { const l = out[out.length - 1]; if (l && (l + ' ' + w).length > most) out.push(w); else out[out.length - 1] = l ? l + ' ' + w : w; } return out; }
function sayBox(s, x, y, w, up) { const ls = wrap(s, Math.floor((w - 14) / 8)), h = ls.length * 12 + 9, t = up ? y : y - h; G.globalAlpha = .9; box(x, t, w, h, '#241a3a'); G.globalAlpha = 1; box(x, t, w, 1, '#ffd46a'); box(x, t + h - 1, w, 1, '#ffd46a'); ls.forEach((l, i) => label(l, x + w / 2, t + 11 + i * 12, '#fff6dc')); }

/* ───────── The whole picture ───────── */
function paintGame() {
  if (Kit.state === 'title' && !S.posed) game.pose();
  const p = spot(), [vx, vy, vw, vh] = p.view, cam = Math.round(S.cam), F = S.f; G.fillStyle = '#1c1230'; G.fillRect(0, 0, W, H);
  G.save(); G.beginPath(); G.rect(vx, vy, vw, vh); G.clip();
  if (S.slide) {                                  // sliding from one room into the next
    const u = S.slide.t * S.slide.t * (3 - 2 * S.slide.t), dx = S.slide.dx, dy = S.slide.dy; G.save(); G.translate(Math.round(vx - lerp(S.slide.cam, S.cam, dx ? 0 : u) - dx * u * vw), Math.round(vy - dy * u * FULL_Y)); G.drawImage(roomArt(F, S.slide.from), 0, 0); G.restore();
    G.save(); G.translate(Math.round(vx - cam + dx * (1 - u) * vw), Math.round(vy + dy * (1 - u) * FULL_Y)); paintRoom(); G.restore();
  } else { G.save(); G.translate(vx - cam, vy); paintRoom(); G.restore(); }
  const lights = S.slide ? [] : [[S.h.x, S.h.y - 10, 120, 1], [108, 20, 90, .9], [252, 20, 90, .9], ...S.shots.slice(0, 14).filter(s => s.k === 'spark' || s.k === 'star').map(s => [s.x, s.y, 30, .8])]; if (S.slide) lights.push([180, 130, 260, 1]); S.grid.forEach((r, y) => r.forEach((c, x) => { if (c === 'L' && S.lit[x + ',' + y]) lights.push([(x + 1.5) * TL, (y + 1) * TL, 80, 1]); })); if (S.gift && !S.gift.got) lights.push([S.gift.x, S.gift.y, 50, .8]);
  G.globalAlpha = .34; darkness(LOOK[F].dim, lights.map(([x, y, r, a]) => [x + vx - cam, y + vy, r, a])); G.globalAlpha = 1; if (!S.slide) for (const [x, y, s] of warn) label('!', x + vx - cam, Math.max(vy + 10, y + vy), '#ffe66d', s);
  G.restore(); G.drawImage(frameArt(), 0, 0); if (Kit.state === 'title') return; paintButtons(p);
  const mid = vx + vw / 2, top = vy + 6;
  if (S.boss && !S.slide) { const b = S.boss, n = vw - 90, y = vy + vh - 11; label(BOSSES[b.k].name, mid, y - 10, '#ffd0dc'); box(mid - n / 2 - 1, y - 3, n + 2, 9, '#241a3a'); box(mid - n / 2, y - 2, n * clamp(b.hp / b.max, 0, 1), 7, b.open ? '#ffe66d' : '#ff5f86'); box(mid - n / 2, y - 2, n * clamp(b.hp / b.max, 0, 1), 2, '#ffffff66'); }
  if (S.get) { const g = S.get, w = Math.min(vw - 8, 330); sayBox(g.name + (g.name.endsWith('!') ? ' ' : '! ') + g.note, mid - w / 2, vy + vh - 14, w); }
  else { const s = S.tip || S.msg && S.msg.s; if (s) { const low = S.h.y < 178 && !S.boss; sayBox(s, vx + 4, low ? vy + vh - 6 : vy + 4, vw - 8, !low); } else if (S.title > 0) { const a = S.rush == null ? FLOORS[F].name : 'Boss ' + (S.rush + 1) + ' of 5'; label(a, mid, vy + 62, '#ffe66d', W < 300 ? 14 : 16); if (S.rush == null) label('Floor ' + (F + 1), mid, vy + 42, '#fff', 8); } }
}
// The dark castle wall around the room
const frameArt = () => art('frame', W, H, (p, r) => {
  const [x, y, w, h] = spot().view, c = ramp('#4a3c6c'); p.rect(0, 0, W, H, '#1f1836'); for (let j = 0; j * 12 < H; j++) for (let i = -1; i * 26 < W; i++) { const X = i * 26 + (j % 2) * 13, q = r(); p.rect(X + 1, j * 12 + 1, 24, 10, q < .2 ? '#352a56' : q < .5 ? '#2e2449' : '#31274f').rect(X + 1, j * 12 + 1, 24, 1, '#43356a'); }
  p.rect(x - 3, y - 3, w + 6, h + 6, '#ffd46a').rect(x - 2, y - 2, w + 4, h + 4, '#8a5a3c'); p.g.clearRect(x, y, w, h);
});
const roundArt = (r, c, k) => art('round' + r + c, r * 2 + 4, r * 2 + 6, p => { const q = ramp(c); p.flat(r + 2, r + 4, r, r, q[0]); p.flat(r + 2, r + 2, r, r, q[1]); p.flat(r + 2, r + 1, r - 2, r - 2.5, q[2]); p.flat(r + 2, r - r * .35, r * .62, r * .36, q[3]); });
function paintButtons(p) {
  const h = S.h, on = [...fingers.values()], btn = ([x, y, r], c, ic, name, down) => { const o = down ? 2 : 0; spr(roundArt(r, c), x, y + o); spr(icon(ic), x, y - (name ? 4 : 1) + o); if (name) label(name, x, y + r * .5 + o, '#fff', 8); };
  const key = device === 'keys' && !tall(); btn(p.swing, '#c8486a', 'sword', key ? 'Space' : 'Swing', h.swing > 0); btn(p.roll, '#4a7ac0', 'roll', key ? 'X' : 'Roll', h.roll > 0); btn(p.bag, '#a8703f', 'bag', '', false);
  if (h.charge > .15) { const n = clamp(h.charge / .75, 0, 1); for (let i = 0; i < 24 * n; i++) { const a = i / 24 * TAU - Math.PI / 2; box(p.swing[0] + Math.cos(a) * p.swing[2] - 1, p.swing[1] + Math.sin(a) * p.swing[2] - 1, 3, 3, n >= 1 ? '#ffe66d' : '#fff'); } }
  // hearts and shield
  const [hx, hy, cols] = p.hearts, most = maxHearts(); for (let i = 0; i < most; i++) { G.globalAlpha = i < S.hp ? 1 : .28; G.drawImage(icon('heart'), hx + i % cols * 22, hy + Math.floor(i / cols) * 21); } G.globalAlpha = 1;
  if (S.block > 0) for (let i = 0; i < S.block; i++) { const c = art('mini' + worn('shield').id, 16, 18, q => shieldPaint(q, worn('shield').id, 8, 9, 1), true); if (tall()) G.drawImage(c, most > 8 ? 5 + i * 17 : W - 19 - i * 17, most > 8 ? 299 : 6); else G.drawImage(c, 4 + i * 18, hy + Math.ceil(most / 2) * 21 + 5); }
  // where to drag on a touch screen
  if (tall() || device === 'touch') { const s = on.find(f => f.k === 'stick'), [x, y] = s ? [s.x0, s.y0] : p.stick, R = tall() ? 34 : 24; G.globalAlpha = s ? .8 : .45; spr(art('pad' + R, R * 2 + 2, R * 2 + 2, q => { q.flat(R + 1, R + 1, R, R, '#8a78b8').flat(R + 1, R + 1, R - 2, R - 2, '#2a2046'); for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { const X = R + 1 + a * (R - 8), Y = R + 1 + b * (R - 8); q.poly([[X + a * 5, Y + b * 5], [X + b * 5 - a * 2, Y + a * 5 - b * 2], [X - b * 5 - a * 2, Y - a * 5 - b * 2]], '#b8a8e0'); } }), x, y); const dx = s ? s.x - s.x0 : 0, dy = s ? s.y - s.y0 : 0; spr(roundArt(tall() ? 14 : 10, '#8a78b8'), x + dx, y + dy); G.globalAlpha = 1; }
  if (S.rush == null) tinyMap(p.map[0], p.map[1]);
}

/* ───────── The room and everything in it ───────── */
let warn = [];                                   // where to draw the ! signs, on top of everything
function paintRoom() {
  warn = [];
  const h = S.h, F = S.f, L = LOOK[F], things = []; G.drawImage(roomArt(F, S.id2), 0, 0); const tk = game.tacks();
  for (const s in S.doors) { const d = S.doors[s], [x, y] = SIDES[s], open = S.st.open[d.id], kind = d.type === '~' && !open ? 'crack' : d.type === '=' && !open ? 'lock' : d.type === '#' && !open ? 'big' : S.shut ? 'shut' : 'open'; G.drawImage(doorArt(F, s, kind), x * TL - 5, y * TL - 5); }
  S.grid.forEach((r, y) => r.forEach((c, x) => {
    const X = (x + 1) * TL, Y = (y + 1) * TL, k = x + ',' + y;
    if (c === '~' && !CALM) { const u = (T * 5 + x * 7 + y * 11) % 20; box(X + 2 + u * .6, Y + 11 + (x * 5 + y * 3) % 9, 6, 1, L.water[1]); }
    if (c === '^') G.drawImage(tackArt(tk), X, Y); if (c === 'P') { G.globalAlpha = S.lit[k] ? 1 : .32; G.drawImage(icon('star'), X + 1, Y + 1); G.globalAlpha = 1; if (S.lit[k]) glow(X + 12, Y + 12, 18, '#ffe28a', .5); }
    if (c === 'O') things.push([Y + 22, () => G.drawImage(propArt(F, (x + y) % 2), X, Y - 12)]); if (c === 'o') things.push([Y + 18, () => G.drawImage(potArt(F), X + 2, Y)]); if (c === 'S') things.push([Y + 20, () => G.drawImage(signArt(), X, Y - 6)]); if (c === 'N') things.push([Y + 22, () => { G.drawImage(snailArt(T % 4 < .15 ? 1 : 0), X - 10, Y - 12 + Math.round(Math.sin(T * 2))); label('Shop', X + 12, Y - 20, '#ffe66d'); }]);
    if (c === 'L') things.push([Y + 20, () => { const on = S.lit[k] ? 1 : 0; G.drawImage(lampArt(on), X + 2, Y - 8); if (on) glow(X + 12, Y + 3, 30 + Math.sin(T * 8 + x) * 2, '#ffb84a', .55); }]);
  }));
  for (const x of [84, 276]) { if (F === 1) continue; box(x - 1, 12, 3, 8, '#5a3a3c'); const f = CALM ? 0 : Math.sin(T * 11 + x) * 1.5; box(x - 3, 6 - f, 7, 7 + f, F === 3 ? '#7fc8ff' : '#ff9a3c'); box(x - 1, 8 - f, 3, 5 + f, '#fff2b0'); glow(x, 10, 30, L.glow, .4); }
  if (S.stairs) { const s = S.stairs; G.drawImage(stairsArt(), s.x - 20, s.y - 18); if (s.t > 1) { label('Up!', s.x, s.y - 28 + Math.sin(T * 5) * 2, '#ffe66d'); glow(s.x, s.y, 40, '#ffe28a', .3); } }
  for (const w of S.waves) for (let i = 0; i < 60; i++) { const a = i * TAU / 60; box(w.x + Math.cos(a) * w.r - 2, w.y + Math.sin(a) * w.r - 1, 4, 3, i % 2 ? '#ffffff' : '#8fd8ff'); }
  for (const b of S.bugs) { if (b.mark) { const R = b.r + 6; for (let i = 0; i < 32; i++) if ((i + Math.floor(T * 8)) % 4 < 2) { const a = i * TAU / 32; box(b.tx + Math.cos(a) * R - 1, b.ty + Math.sin(a) * R * .8 - 1, 3, 3, '#ff5f7f'); } G.globalAlpha = .25; new Px(G).flat(b.tx, b.ty, R - 3, (R - 3) * .8, '#ff5f7f'); G.globalAlpha = 1; } if (b.line) for (let i = 0; i < 40; i++) { const o = 14 + i * 9, x = b.x + Math.cos(b.a) * o, y = b.y + Math.sin(b.a) * o; if (x < 28 || y < 28 || x > FULL_X - 28 || y > FULL_Y - 28) break; const on = (i + 40 - Math.floor(T * 10) % 4) % 4 < 2; G.globalAlpha = on ? .6 : .28; new Px(G).flat(x, y, 11, 8, on ? '#ff5f7f' : '#ffb0a0'); G.globalAlpha = 1; } }
  if (S.gift) { const g = S.gift, key = ['key', 'big'].includes(g.what), bob = Math.round(Math.sin(T * 4) * 2); things.push([g.y + 4, () => { if (key) { glow(g.x, g.y - 8, 24, '#ffe28a', .6); new Px(G).flat(g.x, g.y + 3, 7, 2, '#1c123066'); spr(icon(g.what === 'key' ? 'key' : 'bigkey'), g.x, g.y - 9 - g.z + bob); } else { if (!g.got) glow(g.x, g.y - 4, 26, '#ffe28a', .35); G.drawImage(chestArt(g.got ? 1 : 0), g.x - 13, g.y - 17 - g.z); } }]); }
  for (const i of S.items) things.push([i.y, () => { new Px(G).flat(i.x, i.y + 2, 4, 1.5, '#1c123066'); spr(icon(i.k), i.x, i.y - 6 - i.z, { s: i.k === 'coin' ? .7 : .85 }); }]);
  for (const b of S.bugs) things.push([b.y + (b.under ? -20 : 0), () => paintBug(b)]);
  for (const r of S.runs) things.push([r.y, () => { const f = Math.floor(T * 16) % 2; G.globalAlpha = clamp((1.7 - r.t) * 2, 0, 1); (r.seg || []).forEach((s, i) => spr(segArt(i), r.x - Math.sign(r.vx || 1) * (i + 1) * 10, r.y - 7 + f)); spr(r.boss ? bossArt(r.k, f, 'dizzy') : bugArt(r.k, f, 'dizzy'), r.x, r.y - (r.boss ? 22 : 11) - Math.abs(Math.sin(r.t * 14)) * 5, { flip: r.vx < 0 }); G.globalAlpha = 1; stars3(r.x, r.y - (r.boss ? 56 : 30)); }]);
  things.push([h.y, paintKnight]); if (S.feast) paintFeast(things);
  things.sort((a, b) => a[0] - b[0]).forEach(t => t[1]());
  for (const s of S.shots) paintShot(s);
}
const stars3 = (x, y, w = 10) => { for (let i = 0; i < 3; i++) { const a = T * 5 + i * TAU / 3; box(x + Math.cos(a) * w - 1, y + Math.sin(a) * 3 - 1, 3, 3, '#ffe66d'); box(x + Math.cos(a) * w, y + Math.sin(a) * 3 - 2, 1, 5, '#fff6c0'); } };
function paintBug(b) {
  const P = new Px(G), f = Math.floor((T + b.id * .13) * (b.fly ? 14 : b.st === 'rush' || b.st === 'run' ? 16 : 6)) % 2, z = b.z || 0, pop = b.wake > 0 && b.boss ? 0 : 0;
  if (b.under) { const w = b.boss ? 20 : 11, x = b.x + (b.boss && b.mark && !CALM ? rand(3) - 1 : 0); if (!b.boss && !b.spot) return; P.flat(x, b.y + 2, w, w * .4, ramp(LOOK[S.f].floor[0])[1]); P.ball(x, b.y - 1, w * .85, w * .42, LOOK[S.f].floor[0], .3); P.rect(x - w * .4, b.y - 2, 3, 2, '#3a2438').rect(x + w * .3, b.y - 1, 4, 2, '#3a2438'); if (b.tell || !b.boss) warn.push([b.x, b.y - 18, 8]); return; }
  P.flat(b.x, b.y + 3, Math.max(4, (b.boss ? 24 : b.r + 1) - z * .12), b.boss ? 7 : 3, '#1c123055');
  if (b.seg) [...b.seg].reverse().forEach((s, i) => spr(segArt(i), s.x, s.y - 7));
  const mood = b.hurt > 0 ? 'dizzy' : b.look, c = b.boss ? bossArt(b.k, f, mood) : bugArt(b.k, b.look === 'ball' ? Math.floor(b.spin || 0) % 10 : f, mood), up = b.boss ? 25 : b.fly ? 17 + Math.sin(T * 5 + b.id) * 2 : 11, shake = b.tell && !CALM && !b.boss ? rand(3) - 1 : 0, squash = b.sq || 0;
  spr(c, b.x + shake, b.y - up - z + squash * 7, { flip: b.flip, sy: 1 - squash * .22, sx: 1 + squash * .12 }); if (b.ice > 0) { box(b.x - 7, b.y - 22, 2, 5, '#e8fbff'); box(b.x + 5, b.y - 19, 2, 5, '#bfe8ff'); box(b.x - 1, b.y - 27, 2, 4, '#e8fbff'); }
  if (b.k === 'guard') { const a = b.a, low = b.st === 'rest', x = b.x + Math.cos(a) * 14, y = b.y - 9 + Math.sin(a) * 9 + (low ? 6 : 0); G.globalAlpha = low ? .6 : 1; spr(art('bugshield', 18, 20, p => { p.poly([[2, 3], [16, 3], [15, 12], [9, 18], [3, 12]], '#c9d2e6'); p.poly([[5, 5], [13, 5], [12, 11], [9, 15], [6, 11]], '#e8607a'); p.rect(8, 6, 2, 7, '#ffe28a'); }, true), x, y); G.globalAlpha = 1; }
  if (b.look === 'dizzy' || b.open) stars3(b.x, b.y - (b.boss ? 58 : 28) - z, b.boss ? 20 : 10); if (b.tell) warn.push([b.x, b.y - (b.boss ? 66 : 34) - z, b.boss ? 16 : 10]);
  if (!b.boss && b.hp < b.max) { box(b.x - 9, b.y + 6, 18, 3, '#241a3a'); box(b.x - 8, b.y + 7, 16 * b.hp / b.max, 1, '#ffe66d'); }
}
function paintShot(s) {
  const P = new Px(G); if (s.k === 'dust') { G.globalAlpha = Math.min(.75, s.t); for (let i = 0; i < 5; i++) P.flat(s.x + Math.cos(i * 1.3 + T) * 8, s.y + Math.sin(i * 1.3 + T) * 5, 6, 5, i % 2 ? '#e8d0a8' : '#c9a878'); G.globalAlpha = 1; return; }
  if (s.k === 'star') { spr(icon('star'), s.x, s.y, { s: .7, rot: T * 8 }); return; } if (s.k === 'letter') { box(s.x - 6, s.y - 6, 12, 12, '#fff4dc'); box(s.x - 6, s.y + 5, 12, 1, '#c9a878'); G.font = "8px 'Press Start 2P', monospace"; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillStyle = '#5a3a6a'; G.fillText('ABCXYZ'[s.c % 6], Math.round(s.x), Math.round(s.y) + 1); return; }
  const c = { honey: '#ffb52e', snow: '#f4faff', spark: '#ff8a4a' }[s.k]; if (s.k === 'spark') glow(s.x, s.y, 14, '#ffb84a', .6); P.flat(s.x, s.y, 5.5, 5.5, '#3a2438'); P.ball(s.x, s.y, 4.6, 4.6, c, .4);
}
function paintKnight() {
  const h = S.h, L = lookNow(), P = new Px(G), c = Math.cos(h.a), s = Math.sin(h.a), dir = Math.abs(c) > Math.abs(s) * .9 ? c > 0 ? 'right' : 'left' : s > 0 ? 'front' : 'back', y = h.y - 21; P.flat(h.x, h.y + 3, 9, 3, '#1c123066');
  if (S.nap) { spr(knightArt(L, 'right', 0, 'blink'), h.x, h.y - 6, { rot: -Math.PI / 2 }); label('z Z z', h.x + 6, h.y - 30 + Math.sin(T * 2) * 3, '#bfe6ff'); return; }
  if (S.get) { const g = S.get; spr(knightArt(L, 'front', 0, 'happy'), h.x, y); glow(h.x, h.y - 58, 34, '#ffe28a', .6); spr(g.pic, h.x, h.y - 60 + Math.sin(T * 4) * 2); return; }
  if (S.feast) { spr(knightArt(L, 'front', Math.floor(T * 6) % 4, 'happy'), h.x, y - (S.feast > 10 ? Math.abs(Math.sin(T * 8)) * 8 : 0)); return; }
  if (h.roll > 0) { const u = 1 - h.roll / .34; spr(knightArt(L, dir, 0, 'blink'), h.x, h.y - 13, { rot: (c < 0 ? -1 : 1) * u * TAU, s: .86 }); return; }
  const dim = h.safe > 0 && !S.slide, frame = h.walk ? Math.floor(h.walk) % 4 : 0, mood = h.ouch > 0 ? 'ouch' : T % 4 < .13 ? 'blink' : ''; h.ouch = Math.max(0, (h.ouch || 0) - 1 / 60); if (dim) G.globalAlpha = CALM ? .6 : Math.floor(T * 14) % 2 ? .4 : 1;
  const swing = h.swing > 0, spin = h.spin > 0, u = spin ? 1 - h.spin / .32 : 1 - h.swing / .17, flip = h.n % 2 ? 1 : -1, sa = swing ? spin ? h.a + u * TAU : h.a + flip * (u * 2.5 - 1.25) : dir === 'right' ? -.95 : dir === 'left' ? Math.PI + .95 : dir === 'front' ? Math.PI + .9 : -.9, hx = h.x + (swing ? Math.cos(sa) * 7 : dir === 'right' ? 7 : dir === 'left' ? -7 : dir === 'front' ? -9 : 9), hy = h.y - 9 + (swing ? Math.sin(sa) * 6 : 0);
  const blade = () => { G.save(); G.translate(Math.round(hx), Math.round(hy)); G.rotate(sa); if (Math.cos(sa) < 0) G.scale(1, -1); G.drawImage(swordArt(worn('sword').id), -5, -8); G.restore(); if (h.charge >= .75) glow(hx + Math.cos(sa) * 18, hy + Math.sin(sa) * 18, 18 + Math.sin(T * 12) * 3, '#ffe66d', .9); };
  const behind = Math.sin(sa) < -.2 && swing || !swing && dir === 'back'; if (behind) blade();
  spr(knightArt(L, dir, frame, mood), h.x, y); if (!behind) blade(); G.globalAlpha = 1;
  if (swing) { const R = worn('sword').reach + (spin ? 6 : 0), n = spin ? 26 : 13; for (let i = 0; i < n; i++) { const a = sa - (spin ? 1 : flip) * i * .09; if (!spin && i * .09 > u * 2.5) break; G.globalAlpha = (1 - i / n) * .8; const e = 4 - i * 3 / n; box(h.x + Math.cos(a) * (R + 4) - e / 2, h.y - 9 + Math.sin(a) * (R + 1) - e / 2, e, e, worn('sword').ice ? '#bff0ff' : '#fff8d8'); } G.globalAlpha = 1; }
}
/* The party at the end: a table full of cheese, and every bug dances */
function paintFeast(things) {
  things.push([150, () => { G.drawImage(art('table', 150, 60, p => { p.rect(4, 18, 142, 22, '#fff6ee').rect(4, 18, 142, 2, '#ffffff').rect(4, 38, 142, 14, '#ff8fb0'); for (let i = 0; i < 18; i++) p.rect(4 + i * 8, 38, 4, 14, '#ffd0dc'); p.poly([[52, 24], [84, 8], [100, 24]], '#ffe07a'); p.rect(52, 22, 48, 12, '#ffc83a'); [[62, 27], [78, 29], [90, 26]].forEach(([x, y]) => p.flat(x, y, 3, 2.4, '#e09a2c')); for (const x of [18, 34, 112, 128]) { p.ball(x, 26, 7, 4, '#e8e0f4', .4); p.ball(x, 21, 4, 4, ['#ff6f7f', '#8fd05a', '#c08a5a', '#7fb8ff'][x % 4], .3); } }, true), 105, 98); }]);
  Object.keys(BUGS).forEach((k, i, a) => { const left = i % 2, col = Math.floor(i / 2), edge = spot().view[2] / 2 - 22, x = left ? 180 - edge + col % 4 * 19 : 180 + edge - col % 4 * 19, y = 76 + (col >> 2) * 44 + (col % 2) * 14; things.push([y, () => { new Px(G).flat(x, y + 3, 9, 3, '#1c123055'); spr(bugArt(k, Math.floor(T * 6 + i) % 2, 'happy'), x, y - 11 - (S.feast > 10 ? Math.abs(Math.sin(T * 7 + i)) * 9 : 0), { flip: !left }); }]); });
  things.push([95, () => spr(bossArt('bugking', Math.floor(T * 5) % 2, 'happy'), 180, 74 - (S.feast > 10 ? Math.abs(Math.sin(T * 6)) * 10 : 0))]);
}

/* ───────── The map ───────── */
function roomKind(f, st, id) { const R = FLOORS[f].rooms[id]; return R[3] === 'BOSS' ? 'crown' : R[2] === 'shop' ? 'shop' : ''; }
const isSecret = (f, id) => FLOORS[f].links.some(l => l.type === '~' && l.b === id);
function knows(f, st, id) { if (st.seen[id]) return 2; const F = FLOORS[f]; for (const l of F.links) if (l.a === id || l.b === id) { const o = l.a === id ? l.b : l.a; if (l.type === '~' && !st.open[l.id]) { if (st.hint) return 1; continue; } if (st.seen[o]) return 1; } return st.hint && isSecret(f, id) ? 1 : 0; }
function tinyMap(cx, cy) {
  const F = FLOORS[S.f], st = S.st, R = F.rooms[S.id2], w = 10, h = 9; box(cx - 27, cy - 26, 54, 52, '#ffd46a'); box(cx - 26, cy - 25, 52, 50, '#231a3c');
  for (const l of F.links) if (st.seen[l.a] || st.seen[l.b]) { if (l.type === '~' && !st.open[l.id]) continue; const a = F.rooms[l.a], b = F.rooms[l.b]; box(cx - 25 + (a[0] + b[0]) / 2 * w + 3, cy - 23 + (a[1] + b[1]) / 2 * h + 3, 4, 3, l.type === '-' || st.open[l.id] ? '#8a78b8' : l.type === '#' ? '#ff6f96' : '#ffcf5e'); }
  for (const id in F.rooms) { const k = knows(S.f, st, id); if (!k) continue; const r = F.rooms[id], x = cx - 25 + r[0] * w, y = cy - 23 + r[1] * h, here = id === S.id2; box(x + 1, y + 1, 8, 7, here ? Math.sin(T * 6) > -.3 || CALM ? '#ffe66d' : '#fff' : k === 2 ? roomKind(S.f, st, id) === 'crown' ? '#ff6f96' : '#a894dc' : '#4f4278'); }
}
function mapPic(f, st) {
  const F = FLOORS[f], cw = 46, ch = 36, p = new Px(5 * cw + 8, 5 * ch + 8), at = id => [4 + F.rooms[id][0] * cw, 4 + F.rooms[id][1] * ch]; p.rect(0, 0, p.c.width, p.c.height, '#fbe6b4').rect(2, 2, p.c.width - 4, p.c.height - 4, '#f2d598');
  for (const l of F.links) { if (!(st.seen[l.a] || st.seen[l.b]) || l.type === '~' && !st.open[l.id]) continue; const [a, b] = [at(l.a), at(l.b)], x = (a[0] + b[0]) / 2 + cw / 2, y = (a[1] + b[1]) / 2 + ch / 2, open = l.type === '-' || st.open[l.id]; p.rect(x - 6, y - 5, 12, 10, open ? '#c9945c' : l.type === '#' ? '#e8405a' : '#e0a020'); }
  for (const id in F.rooms) { const k = knows(f, st, id); if (!k) continue; const [x, y] = at(id), R = F.rooms[id], e = R[4] || {}, kind = roomKind(f, st, id); p.rect(x + 3, y + 3, cw - 6, ch - 6, '#8a5a3c').rect(x + 5, y + 5, cw - 10, ch - 10, k === 2 ? LOOK[f].floor[0] : '#d9b878'); const put = c => p.g.drawImage(c, x + cw / 2 - 11, y + ch / 2 - 11), here = S && S.f === f && S.rush == null && S.id2 === id && Kit.from !== 'title'; if (here) p.g.drawImage(mini3(), x + cw / 2 - 14, y + ch / 2 - 18, 28, 35); else if (kind) put(icon(kind)); else if (k === 1) { p.g.font = '14px monospace'; p.g.fillStyle = '#6b4438'; p.g.fillText('?', x + cw / 2 - 4, y + ch / 2 + 5); } else if (e.gift && !st.got[id]) p.g.drawImage(chestArt(0), x + cw / 2 - 13, y + ch / 2 - 14); }
  return p.c;
}
const mini3 = () => knightArt(lookNow(), 'front', 0, '');

/* ───────── Pages ───────── */
const openPage = (title, nodes) => { const m = $('menu'), y = Kit.state === 'popup' ? m.scrollTop : 0; fingers.clear(); Kit.held = {}; Kit.popup(title, nodes); m.scrollTop = y; };
const tapFx = () => { Sound.start(); Sound.fx('click'); };
const tabs = now => el('div', { className: 'row' }, ...[['Your knight', gearPage], ['Castle map', mapPage], ['Bug book', bugPage]].filter(t => t[0] !== now).map(t => el('button', { onclick: () => { tapFx(); t[1](); $('menu').scrollTop = 0; } }, t[0])));
const bigArt = (c, s = 2) => { const p = new Px(c.width, c.height); p.g.drawImage(c, 0, 0); return pic(p.c, c.width * s); };
function gearPage() {
  mend(); const d = D(), L = lookNow(), me = new Px(76, 50); me.g.save(); me.g.translate(29, 38); me.g.rotate(-Math.PI + .9); me.g.scale(1, -1); me.g.drawImage(swordArt(worn('sword').id), -5, -8); me.g.restore(); me.g.drawImage(knightArt(L, 'front', 0, 'happy'), 18, 0);
  const wear = (slot, o) => { d.wear[slot] = o.id; Kit.put(); Sound.fx('pick'); if (S.block != null) S.block = Math.min(S.block, worn('shield').block); S.hp = Math.min(S.hp, maxHearts()); gearPage(); };
  const list = (slot, title) => [el('p', { className: 'sub' }, title), el('div', { className: 'list' }, ...GEAR[slot].map(o => { const has = own(slot, o.id), on = worn(slot).id === o.id; return el('div', { className: 'item' + (has ? '' : ' no') }, has || o.cost ? bigArt(gearArt(slot, o.id), slot === 'sword' ? 1.6 : 2) : pic(icon('lock'), 44), el('div', {}, el('b', {}, has || o.cost ? o.name : '???'), has ? o.note : o.cost ? 'The snail shop sells this.' : o.id === 'crown' ? 'Save the castle to get this.' : 'Hidden in the castle.'), has ? el('button', { disabled: on, onclick: () => wear(slot, o) }, on ? 'Using' : 'Use') : ''); }))];
  openPage('Your knight', [tabs('Your knight'), bigArt(me.c, 3), el('p', {}, maxHearts() + ' hearts and ' + d.coins + (d.coins === 1 ? ' coin' : ' coins')), ...list('sword', 'Swords'), ...list('shield', 'Shields'), ...list('hat', 'Hats'), el('p', { className: 'sub' }, 'Fur color'), el('div', { className: 'row' }, ...COATS.map(c => el('button', { disabled: (d.wear.coat || 'grey') === c.id, onclick: () => { d.wear.coat = c.id; Kit.put(); Sound.fx('pick'); gearPage(); } }, bigArt(knightArt({ ...L, coat: c.id, hat: '' }), 1), el('small', {}, c.name))))]);
}
function mapPage(f) {
  mend(); const d = D(); if (typeof f !== 'number') f = Kit.state === 'title' || Kit.state === 'over' || S.rush != null ? d.floor : S.f; const st = floorSave(f), F = FLOORS[f], sec = Object.keys(F.rooms).filter(id => isSecret(f, id)), foundN = sec.filter(id => st.seen[id]).length, gifts = Object.keys(F.rooms).filter(id => (F.rooms[id][4] || {}).gift), got = gifts.filter(id => st.got[id]).length;
  const playing = Kit.state === 'play' || Kit.state === 'popup' && Kit.from === 'play', here = playing && S.rush == null && S.f === f;
  const goTo = () => { Sound.start(); if (st.boss) delete d.fl[f]; if (d.floor !== f || st.boss) { d.floor = f; d.room = 'start'; d.side = null; } Kit.put(); Kit.play('quest'); }; const big = mapPic(f, st), img = pic(big, Math.min(480, innerWidth - 70));
  openPage('Castle map', [tabs('Castle map'), el('div', { className: 'row' }, ...FLOORS.map((q, i) => el('button', { disabled: i === f || i > d.top, onclick: () => { tapFx(); mapPage(i); } }, i > d.top ? pic(icon('lock'), 22) : '', 'Floor ' + (i + 1)))), el('p', { className: 'sub' }, F.name + (st.boss ? ' (saved!)' : '')), img, el('p', {}, 'Treasures: ' + got + ' of ' + gifts.length + '. Secret rooms: ' + foundN + ' of ' + sec.length + '.'), here ? '' : el('button', { onclick: goTo }, st.boss ? 'Play this floor again' : 'Go to this floor')]);
}
function bugPage() {
  mend(); const n = D().bugs, card = (k, B, c) => { const m = n[k] || 0; return el('div', { className: 'item' + (m ? '' : ' no') }, m ? pic(c, 76) : pic(icon('oops'), 44), el('div', {}, el('b', {}, m ? B.name : '???'), m ? B.note + ' Bonked: ' + m : 'Lives in ' + FLOORS[B.floor].name.replace('The', 'the') + '.')); };
  openPage('Bug book', [tabs('Bug book'), el('p', {}, 'Every bug you bonk is written down here.'), el('div', { className: 'list' }, ...Object.entries(BUGS).map(([k, B]) => card(k, B, bugArt(k)))), el('p', { className: 'sub' }, 'Bosses'), el('div', { className: 'list' }, ...Object.entries(BOSSES).map(([k, B]) => card(k, B, bossArt(k))))]);
}
function shopPage() {
  mend(); const d = D(), st = S.st, buy = (cost, fn) => { if (d.coins < cost) return; d.coins -= cost; fn(); Kit.put(); Sound.fx('buy'); shopPage(); };
  const row = (c, name, note, cost, off, fn, word) => el('div', { className: 'item' }, c, el('div', {}, el('b', {}, name), note), el('button', { disabled: off || d.coins < cost, onclick: () => buy(cost, fn) }, off ? word : cost + ' coins'));
  const gear = [...SHIELDS.map(o => ['shield', o]), ...HATS2.map(o => ['hat', o])].filter(([, o]) => o.cost).map(([slot, o]) => row(bigArt(gearArt(slot, o.id), 2), o.name, o.note, o.cost, own(slot, o.id), () => { d.own.push(slot + ':' + o.id); d.wear[slot] = o.id; if (o.heart) S.hp++; if (slot === 'shield') S.block = o.block; }, 'Yours'));
  openPage('The snail shop', [el('p', {}, 'Hello, small knight! Take your time. I always do.'), el('p', { className: 'sub' }, 'You have ' + d.coins + (d.coins === 1 ? ' coin.' : ' coins.')), el('div', { className: 'list' }, row(pic(icon('heart'), 44), 'Cheese snack', 'Fills up all your hearts.', 8, S.hp >= maxHearts(), () => { S.hp = maxHearts(); }, 'Full!'), row(pic(icon('map'), 44), 'Secret map', 'Shows the hidden rooms on this floor.', 20, !!st.hint, () => { st.hint = 1; }, 'Yours'), ...gear)]);
}
// Shown when a floor is finished
function floorPage(f) {
  Kit.state = 'popup'; Kit.from = 'title'; fingers.clear(); const st = S.st, F = FLOORS[f], sec = Object.keys(F.rooms).filter(id => isSecret(f, id)), n = sec.filter(id => st.seen[id]).length, N = FLOORS[f + 1];
  Kit.menu(bigArt(mini3(), 2), el('h1', {}, F.name + ' is saved!'), el('p', {}, 'Secret rooms found: ' + n + ' of ' + sec.length + '.' + (n < sec.length ? ' You can come back with the castle map.' : ' You found them all!')), el('p', { className: 'how sub' }, 'Next: ' + N.name + '. ' + N.tip), el('div', { className: 'row' }, el('button', { className: 'main', onclick: () => Kit.play('quest') }, 'Next floor'), el('button', { onclick: () => { tapFx(); gearPage(); } }, 'Your knight'), el('button', { onclick: () => Kit.toTitle() }, 'Back to title')));
}

/* ───────── Start! The game listens to every finger by itself, so you can walk and swing together ───────── */
Kit.run(game);
{
  const c = $('world'), at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  c.addEventListener('pointerdown', e => game.down(e, ...at(e))); c.addEventListener('pointermove', e => game.drag(e, ...at(e))); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => game.up(e));
  c.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('blur', () => fingers.clear());
}
