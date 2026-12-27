'use strict';
/* Deep Sea Explorer, part 4: painting the picture, from the far water to the buttons on top. */
const WATER = ['#6fe0e8', '#3fb4dc', '#2a8ac4', '#1f6cac', '#1c5494', '#1d4488', '#24387e', '#2c3280', '#30307c', '#342a78', '#3a2674', '#341f66', '#241c5c', '#181850', '#121644', '#10183e', '#101e46', '#122a54', '#143458'];
const waterArt = () => { if (!seaBox.water) { const p = new Px(32, BOTTOM + 40); sky(p, WATER, 0, BOTTOM + 40, 32); seaBox.water = p.c; } return seaBox.water; };
const surfaceArt = () => art('surface', W, 96, (p, r) => { sky(p, ['#8a7fe0', '#ff9ab8', '#ffd0a0', '#fff0c8'], 0, 96); p.ball(W * .76, 78, 20, 20, '#ffe9a0', .8); for (const [x, y, s] of [[.14, 26, 14], [.2, 30, 18], [.27, 28, 12], [.62, 16, 10], [.67, 19, 14]]) p.ball(x * W, y, s, s * .5, '#ffe4ec', .8); });

function paint() {
  const show = demo(), x0 = S.x, y0 = S.y, a0 = S.aim; if (show) { S.aim = Math.sin(T * .4) * .3; S.t = T; S.camX = clamp(480 - W / 2 + Math.sin(T * .1) * 40, 0, WIDE - W); S.camY = 1560; S.x = S.camX + W * (tall() ? .3 : .14); S.y = S.camY + H * (tall() ? .87 : .62); }
  const cx = Math.round(S.camX), cy = Math.round(S.camY), sx = S.x - cx, sy = S.y - cy, on = (x, y, m = 40) => x > cx - m && x < cx + W + m && y > cy - m && y < cy + H + m;
  // Water, with soft shapes of far away rocks
  for (let x = 0; x < W; x += 32) G.drawImage(waterArt(), 0, clamp(cy, 0, BOTTOM + 40 - H), 32, H, x, 0, 32, H);
  const fx = cx * .5, fy = cy * .5; if (cy > -20) for (let j = Math.floor(fy / CH); j * CH < fy + H; j++) for (let i = Math.floor(fx / CH); i * CH < fx + W; i++) G.drawImage(farSquare(i, Math.max(0, j)), Math.round(i * CH - fx), Math.round(j * CH - fy));
  if (cy < 560) { G.save(); G.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const x = i * 190 - cx * .8 + Math.sin(S.t * .25 + i) * 22, w = 26 + i % 3 * 16, g = G.createLinearGradient(0, -cy, 0, 520 - cy); g.addColorStop(0, '#c8fff030'); g.addColorStop(1, '#c8fff000'); G.fillStyle = g; G.beginPath(); G.moveTo(x, -cy); G.lineTo(x + w, -cy); G.lineTo(x + w * 2.2 - 110, 520 - cy); G.lineTo(x - 150, 520 - cy); G.fill(); } G.restore(); }
  if (cy + H > WALL2) G.drawImage(cityArt(D().solved ? 1 : 0), -cx, SAND - 372 - cy);
  if (cy < 4) drawSurface(cx, cy);
  for (const s of streams) if (on(s.x + s.w / 2, s.y, 200)) for (let i = 0; i < 16; i++) { const u = ((i * 47 + S.t * 70) % s.w + s.w) % s.w, x = s.d > 0 ? s.x + u : s.x + s.w - u, y = s.y + (i * 29) % s.h; if (!solid(x, y)) box(x - cx, y - cy, 12, 1, `rgba(190,240,255,${.3 * Math.sin(u / s.w * Math.PI)})`); }
  // Rocks and the plants on them
  const lights = [], shine = [];
  for (const o of decor) if (o.kelp && on(o.x, o.y - 50, 80)) kelp(o, cx, cy);
  for (let j = Math.floor(cy / CH); j * CH < cy + H; j++) for (let i = Math.floor(cx / CH); i * CH < cx + W; i++) if (j >= 0) { const c = square(i, j); if (c !== 'empty') G.drawImage(c, i * CH - cx, j * CH - cy); }
  for (const o of decor) if (!o.kelp && on(o.x, o.y)) { G.drawImage(decorArt(o.z, o.c, o.v), Math.round(o.x - 17 - cx), Math.round(o.y - 30 - cy)); if (ZONES[o.z].glow && o.z < 5) shine.push([o.x - cx, o.y - 16 - cy, 24, o.c, .3 + Math.sin(S.t * 1.5 + o.t) * .08]); if (o.z === 4 && o.v === 0) for (let k = 0; k < 4; k++) { const u = (S.t * .5 + k / 4 + o.t) % 1; G.globalAlpha = .4 * (1 - u); box(o.x - cx - 3 + Math.sin(u * 9 + k) * 4, o.y - 24 - u * 46 - cy, 4 + u * 5, 4 + u * 5, '#a89ab8'); G.globalAlpha = 1; } }
  drawPlaces(cx, cy, on, lights, shine);
  for (const o of S.items) if (on(o.x, o.y)) drawItem(o, o.x - cx, o.y - cy, lights, shine);
  // Creatures and grumpy urchins
  for (const c of S.creatures) if (on(c.x, c.y, 70)) {
    const o = c.o, X = c.x - cx, Y = c.y - cy + (show && !o.floor ? Math.sin(T + c.hx) * 4 : 0), f = Math.floor((c.t + (show ? T : 0)) * (c.run ? 9 : 3)) % 2; spr(seaArt(o, f), X, Y, { flip: c.d < 0 });
    if (o.glow) { shine.push([X, Y, o.w * .8, o.glow, .38 + Math.sin(c.t * 2) * .08]); lights.push([X, Y, o.w * .75, .75]); } else lights.push([X, Y, o.w * .5, .35]);
    if (game.posing(c) && !show) for (let i = 0; i < 3; i++) { const a = S.t * 2 + i * TAU / 3, q = Math.sin(S.t * 6 + i) > 0 ? 3 : 1, u = X + Math.cos(a) * o.w * .55, v = Y + Math.sin(a) * o.h * .55; shine.push([u, v, 5, '#fff6c0', .9, q]); }
  }
  for (const u of S.urchins) if (on(u.x, u.y)) { spr(urchinArt(Math.floor(u.t * 2) % 2), u.x - cx, u.y - cy, { rot: Math.sin(u.t) * .15 }); lights.push([u.x - cx, u.y - cy, 26, .5]); }
  // Tiny floating specks
  for (const [a, b, k] of S.snow) { const x = ((a - cx * k + Math.sin(S.t * .3 + b) * 8) % (W + 20) + W + 20) % (W + 20) - 10, y = ((b - cy * k - S.t * 5) % (H + 20) + H + 20) % (H + 20) - 10; if (y + cy > 4) box(x, y, k > 1.1 ? 2 : 1, k > 1.1 ? 2 : 1, '#d8f4ff55'); }
  for (const b of S.bubbles) { G.globalAlpha = clamp(b[2], 0, .8); box(b[0] - cx, b[1] - cy, b[3], b[3], '#dff8ff'); G.globalAlpha = 1; }
  const paintColor = PAINTS.find(p => p.id === D().paint) || PAINTS[0];
  if (S.up && !show) spr(art('bigbubble', 78, 78, p => { p.flat(39, 39, 38, 38, '#a8ecff66'); p.g.globalCompositeOperation = 'destination-out'; p.flat(39, 39, 36, 36, '#0009'); p.g.globalCompositeOperation = 'source-over'; p.rect(16, 16, 12, 4, '#ffffffcc').rect(12, 20, 5, 10, '#ffffffcc').rect(58, 56, 7, 3, '#ffffff88'); }), sx, sy + 1, { sx: 1 + Math.sin(S.t * 5) * .03 });
  spr(subArt(paintColor.c, S.go > .1 || S.up ? Math.floor(S.t * 12) % 2 : 0, own('tank')), sx, sy + Math.sin(S.t * 2) * 1.5, { flip: S.face < 0, rot: S.stun > 0 && !CALM ? Math.sin(S.t * 26) * .25 : S.tilt * S.face });
  // The dark, with holes cut out by every light
  let deep = clamp((S.y - 380) / 1500, 0, 1) ** .7 * .93; if (D().solved && S.y > WALL2) deep = .25; if (show) deep = .62; if (deep > .02) night2(deep, sx, sy, lights);
  if (deep > .15 || S.y > 500) beam(sx, sy, .16);
  for (const [x, y, r, c, a, q] of shine) { glow(x, y, r, c, a); if (q) box(x - q / 2, y - q / 2, q, q, '#fff'); }
  if (D().solved && S.y > WALL2 - 60) { glow(GATE - cx, 4194 - cy, 110, '#dfe8ff', .55); G.drawImage(icon('pearl'), GATE - 11 - cx, 4190 - cy); }
  // Ink cloud where it is still too dark to go
  const z = ZONES.findIndex(o => o.need > lamp()); if (z > 0 && cy + H > z * ZH - 20 && !show) { const y = z * ZH - cy; for (let i = -1; i < W / 26 + 1; i++) { const X = i * 26 + 13 + Math.sin(S.t * .7 + i) * 7; G.fillStyle = '#04061cdd'; G.beginPath(); G.arc(X, y + 20 + Math.sin(S.t + i * 1.7) * 5, 24, 0, TAU); G.fill(); } box(0, y + 24, W, H, '#04061cee'); }
  if (S.target && Kit.state === 'play') finder(S.target, cx, cy);
  if (S.flash > 0 && !CALM) { G.globalAlpha = S.flash * .3; box(0, 0, W, H, '#fff'); G.globalAlpha = 1; }
  if (Kit.state === 'play' || (Kit.state !== 'title' && !show)) hud(cx, cy); if (show) { S.x = x0; S.y = y0; S.aim = a0; }
}
function drawSurface(cx, cy) {
  G.drawImage(surfaceArt(), 0, -96 - cy); const bob = Math.sin(S.t * 1.4) * 2, X = 366 - cx, Y = -50 - cy + bob;
  spr(mini({ animal: 'bunny', fur: '#f4f0f6', scarf: '#5fb8d8' }, 'right'), X + 36, Y + 28); G.drawImage(boatArt(), Math.round(X), Math.round(Y));
  for (let x = 0; x < W; x += 4) { const y = Math.sin((x + cx) / 15 + S.t * 1.6) * 2 + Math.sin((x + cx) / 41 - S.t) * 2; box(x, y - 2 - cy, 4, 5, '#4fc4dc'); box(x, y - 3 - cy, 4, 2, '#e8fffa'); }
}
function kelp(o, cx, cy) {                       // long leaves that sway in the water
  const n = Math.floor(o.kelp / 5), r = ramp(o.c); for (let i = 0; i < n; i++) { const x = o.x + Math.sin(S.t * .9 + o.t + i * .28) * i * .35 - cx, y = o.y - i * 5 - cy; box(x - 1, y - 5, 3, 6, r[1]); const s = i % 2 ? 1 : -1, w = 7 * Math.min(1, (n - i) / 5 + .3); box(s > 0 ? x + 2 : x - 1 - w, y - 4, w, 3, r[2]); box(s > 0 ? x + 2 : x - 1 - w, y - 5, w - 1, 1, r[3]); }
}
function drawItem(o, x, y, lights, shine) {
  if (o.k === 'coin') { const s = Math.abs(Math.cos(S.t * 2.4 + o.t)); spr(icon('coin'), x, y + Math.sin(S.t * 2 + o.x) * 2, { sx: .3 + s * .7, s: .8 }); lights.push([x, y, 16, .7]); shine.push([x, y, 12, '#ffd84f', .25]); }
  else if (o.k === 'air') { const yy = y + Math.sin(S.t * 1.5 + o.t) * 5; G.drawImage(art('airbub', 26, 26, p => { p.flat(13, 13, 12, 12, '#a8ecffaa'); p.g.globalCompositeOperation = 'destination-out'; p.flat(13, 13, 10.5, 10.5, '#000a'); p.g.globalCompositeOperation = 'source-over'; p.flat(13, 13, 10.5, 10.5, '#6fd0f040'); p.rect(7, 6, 5, 2, '#fff').rect(5, 8, 2, 4, '#fff').rect(17, 18, 3, 1, '#ffffffaa'); }), Math.round(x - 13), Math.round(yy - 13)); lights.push([x, yy, 24, .8]); shine.push([x, yy, 18, '#7fe0ff', .3]); }
  else if (o.k === 'chest') { G.drawImage(chestArt(o.open ? 1 : 0), Math.round(x - 16), Math.round(y - 25)); if (!o.open) { shine.push([x, y - 12, 26, '#ffcf5e', .28 + Math.sin(S.t * 2) * .08]); lights.push([x, y - 12, 26, .7]); } }
  else if (o.k === 'clam') { const p = game.clamOpen(o); G.drawImage(clamArt(p ? 1 : 0), Math.round(x - 17), Math.round(y - 25)); if (p && !o.empty) { G.drawImage(icon('pearl'), Math.round(x - 7), Math.round(y - 19), 14, 14); shine.push([x, y - 12, 22, '#ffe0ff', .4]); } lights.push([x, y - 12, 22, .6]); }
  else if (o.k === 'tablet') { const yy = y - 17 + Math.sin(S.t * 1.6) * 3; G.drawImage(icon('tablet'), Math.round(x - 14), Math.round(yy - 14), 28, 28); lights.push([x, yy, 40, .9]); shine.push([x, yy, 34, '#ffe08a', .4 + Math.sin(S.t * 3) * .12]); for (let i = 0; i < 3; i++) { const u = (S.t * .4 + i / 3) % 1; shine.push([x + Math.sin(u * 7 + i * 2) * 12, yy - u * 40, 4, '#ffe08a', 1 - u, 2]); } }
}
function drawPlaces(cx, cy, on, lights, shine) {
  BELLS.forEach((b, z) => { if (!z || !on(b.x, b.y, 60)) return; const lit = D().bells.includes(z), x = b.x - cx, y = b.y - cy + Math.sin(S.t + z) * 2; spr(bellArt(lit ? 1 : 0), x, y); lights.push([x, y, 60, .95]); shine.push([x, y, 58, lit ? '#8affe8' : '#6f9fe0', lit ? .4 : .22 + Math.sin(S.t * 3) * .1]); if (!S.used[z]) for (let i = 0; i < 4; i++) { const u = (S.t * .5 + i / 4) % 1; G.globalAlpha = 1 - u; box(x - 14 + i * 9, y - 24 - u * 30, 3, 3, '#dff8ff'); G.globalAlpha = 1; } });
  if (on(GATE, WALL + 30, 90) && Math.abs(WALL - cy - H / 2) < H) {
    const x = GATE - cx, y = WALL - cy; if (!gateOpen) { G.drawImage(art('gate', 96, 66, p => { const r = ramp('#7a8fb0'); for (const s of [0, 48]) { p.rect(s, 0, 48, 66, r[2]).rect(s, 0, 48, 3, r[4]).rect(s, 0, 3, 66, r[3]).rect(s + 45, 0, 3, 66, r[1]).rect(s + 8, 10, 32, 46, r[1]).rect(s + 10, 12, 28, 42, r[2]); } p.flat(48, 33, 17, 17, '#d8a84a').flat(48, 33, 13, 13, r[1]); p.g.drawImage(icon('sign2'), 37, 22); p.rect(47, 0, 2, 66, r[0]); }), Math.round(x - 48), Math.round(y)); }
    for (let i = 0; i < 5; i++) { const X = x + (i - 2) * 24, Y = y - 12 + Math.abs(i - 2) * 3, on1 = gateOpen || D().tablets.includes(i); box(X - 1, Y - 14, 2, 8, '#8a94b0'); G.drawImage(art('ring' + (on1 ? 1 : 0), 18, 18, p => { p.ball(8, 7, 5, 6, on1 ? '#ffcf5e' : '#5a6a8c'); p.rect(2, 11, 13, 3, on1 ? '#ffe69a' : '#7a8aac'); p.ball(8, 15, 2, 2, '#8a5a3c'); }, true), Math.round(X - 9), Math.round(Y - 8)); if (on1) shine.push([X, Y, 14, '#ffcf5e', .3]); }
    lights.push([x, y + 10, 100, .8]);
  }
  if (D().gate && !D().solved && cy + H > 3950) {
    CLUES.forEach((c, i) => { const x = c.x - cx, y = c.y - cy; if (i === 1) for (let k = 0; k < 16; k++) box(x - 60 + k * 8, SAND - 1 - cy - k % 2 * 2, 4, 2, '#ff9ad0'); if (i === 0) for (const [a, b] of [[-8, 4], [6, 8], [2, 0], [-14, 14]]) G.drawImage(icon('ink'), Math.round(x + a - 8), Math.round(y + b), 14, 14); if (i === 2) { glow(x, y, 34, '#ffe0a0', .5 + Math.sin(S.t * 1.2) * .2); lights.push([x, y, 50, .9]); const u = S.t * .5 % 1; shine.push([x, y, 26, '#c79bff', .5]); label('Z', x + 14 + u * 16, y - 20 - u * 26, '#e0d0ff', 8); if (u > .4) label('z', x + 8 + u * 12, y - 6 - u * 24, '#e0d0ff', 8); } lights.push([x, y, 34, .8]); if (!D().clues.includes(i)) shine.push([x, y, 32, '#ffe66d', .35 + Math.sin(S.t * 4) * .15]); });
  }
}
/* ───────── Light and dark ───────── */
let shadow;
const cone = (g, x, y, len, wide) => { const a = S.aim; g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); g.arc(x, y, len, a - wide, a + wide); g.closePath(); };
const beamLen = () => 130 + lamp() * 32;
function night2(deep, sx, sy, lights) {
  shadow = shadow || document.createElement('canvas'); if (shadow.width !== W || shadow.height !== H) { shadow.width = W; shadow.height = H; } const g = shadow.getContext('2d');
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.fillStyle = '#04061c'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r, a) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(0,0,0,${a})`); d.addColorStop(.5, `rgba(0,0,0,${a * .8})`); d.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); };
  hole(sx, sy, 78 + lamp() * 13, .92); for (const [x, y, r, a] of lights) hole(x, y, r, a);
  const L = beamLen(), d = g.createRadialGradient(sx, sy, 10, sx, sy, L); d.addColorStop(0, 'rgba(0,0,0,.3)'); d.addColorStop(.65, 'rgba(0,0,0,.22)'); d.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = d; for (const w of [.55, .52, .49, .46, .43, .4, .37, .34]) { cone(g, sx, sy, L, w); g.fill(); }
  G.globalAlpha = deep; G.drawImage(shadow, 0, 0); G.globalAlpha = 1;
}
function beam(sx, sy, a) { const L = beamLen(), d = G.createRadialGradient(sx, sy, 8, sx, sy, L); d.addColorStop(0, `rgba(255,240,170,${a * 1.6})`); d.addColorStop(1, 'rgba(255,240,170,0)'); G.save(); G.globalCompositeOperation = 'lighter'; G.fillStyle = d; G.globalAlpha = .3; for (const w of [.46, .42, .38, .34]) { cone(G, sx, sy, L, w); G.fill(); } G.restore(); }

/* ───────── Things on top: camera frame, air, buttons, hints ───────── */
function finder(c, cx, cy) {
  const w = c.o.w / 2 + 7, h = c.o.h / 2 + 7, x = c.x - cx, y = c.y - cy, k = D().photos[c.o.id] ? '#ffffff' : '#ffe66d'; for (const a of [-1, 1]) for (const b of [-1, 1]) { box(x + a * w - (a > 0 ? 6 : 0), y + b * h, 7, 1, k); box(x + a * w, y + b * h - (b > 0 ? 6 : 0), 1, 7, k); }
  if (!D().photos[c.o.id]) label('New!', x, y - h - 8, '#ffe66d');
}
function arrow(wx, wy, cx, cy, name, color) {     // points at something important that is off the screen
  const x = wx - cx, y = wy - cy; if (x > 10 && x < W - 10 && y > 30 && y < H - 20) return; const X = clamp(x, 24, W - 24), Y = clamp(y, 58, H - 66), a = Math.atan2(y - Y, x - X), k = Math.sin(S.t * 4) * 2;
  spr(icon(name), X, Y, { s: .8 }); G.fillStyle = color; G.beginPath(); for (const [r, b] of [[17 + k, 0], [11 + k, .5], [11 + k, -.5]]) G.lineTo(X + Math.cos(a + b) * r, Y + Math.sin(a + b) * r); G.fill();
}
function wrap(s, w) { const n = Math.floor(w / 8), out = ['']; for (const k of s.split(' ')) { const l = out[out.length - 1]; if (l && (l + ' ' + k).length > n) out.push(k); else out[out.length - 1] = l ? l + ' ' + k : k; } return out; }
function hud(cx, cy) {
  const mid = W / 2;
  if (Kit.state === 'play' && !S.up) {
    const t = S.items.find(o => o.k === 'tablet' && Math.hypot(o.x - S.x, o.y - S.y) < 420); if (t) arrow(t.x, t.y - 16, cx, cy, 'tablet', '#ffe08a');
    const z = [S.zone, S.zone + 1].find(z => z > 0 && z < 6 && !D().bells.includes(z) && ZONES[z].need <= lamp()); if (z && S.y < WALL2) arrow(BELLS[z].x, BELLS[z].y, cx, cy, 'bubble', '#8affe8');
    else if (S.zone === 5 && !D().solved) { if (!D().gate) arrow(GATE, WALL - 20, cx, cy, 'key', '#ffcf5e'); else { const c = CLUES.find((c, i) => !D().clues.includes(i)) || CLUES[0]; if (S.y < WALL2) arrow(GATE, WALL2 + 40, cx, cy, 'star', '#ffe66d'); else arrow(c.x, c.y, cx, cy, 'star', '#ffe66d'); } }
  }
  // The air tank
  const w = 128, x = mid - w / 2, u = clamp(S.air / S.max, 0, 1), low = u < .25; box(x - 3, 6, w + 6, 16, '#071430'); box(x - 2, 7, w + 4, 14, low ? '#ff9ab0' : '#c8f0ff'); box(x, 9, w, 10, '#16305c'); box(x, 9, w * u, 10, low ? '#ff7a94' : '#4fc4e8'); box(x, 9, w * u, 3, low ? '#ffb0c0' : '#a8f0ff'); G.drawImage(icon('bubble'), Math.round(x - 14), 3); label('Air ' + Math.ceil(S.air), mid + 4, 15, '#fff');
  if (S.zoneT > 0 && !S.card && Kit.state === 'play') { G.globalAlpha = Math.min(1, S.zoneT); label(ZONES[S.zone].n, mid, tall() ? 92 : 66, '#fff', 16); label(S.zone ? S.zone * ZH + ' meters down' : 'Warm and bright', mid, tall() ? 110 : 84, '#a8f0ff'); G.globalAlpha = 1; }
  if (Kit.state === 'play' && !S.up) { const b = game.buttons(); for (const [k, icn] of [['cam', 'camera'], ['home', 'up']]) { const [X, Y, r] = b[k]; spr(art('round' + k, r * 2 + 4, r * 2 + 4, p => { p.flat(r + 2, r + 2, r + 1, r + 1, '#071430'); p.flat(r + 2, r + 2, r, r, k === 'cam' ? '#7ff0e0' : '#5f8fc0'); p.flat(r + 2, r + 2, r - 2, r - 2, '#1a3a6c'); }), X, Y, { s: k === 'cam' && S.cool > 0 ? .92 : 1 }); spr(icon(icn), X, Y, { s: k === 'cam' ? 1.2 : 1 }); } if (S.target) glow(b.cam[0], b.cam[1], 34, '#7ff0e0', .3 + Math.sin(S.t * 6) * .15); }
  // The photo you just took slides in like a little card
  if (S.card) { const c = S.card, k = Math.min(1, c.t * 4), X = W - 82, Y = 32 - (1 - k) * 130, o = c.o; box(X - 1, Y - 1, 76, 80, '#071430'); box(X, Y, 74, 78, '#fff8ec'); G.drawImage(waterArt(), 0, (o || c.relic).z * ZH + 200, 32, 48, X + 4, Y + 4, 66, 50); G.save(); G.beginPath(); G.rect(X + 4, Y + 4, 66, 50); G.clip(); if (o) spr(seaArt(o), X + 37, Y + 29, { s: Math.min(1, 62 / o.w, 46 / o.h) }); else spr(relicArt(c.relic), X + 37, Y + 29, { s: 1.6 }); G.restore();
    if (o) for (let i = 0; i < 3; i++) { G.globalAlpha = i < c.stars ? 1 : .18; G.drawImage(icon('star'), X + 11 + i * 18, Y + 55, 18, 18); } G.globalAlpha = 1; if (c.isNew || !o) label('New!', X + 58, Y + 10, '#ffe66d'); wrap(o ? o.n : c.relic.n, 96).forEach((s, i) => label(s, W - 6, Y + 90 + i * 11, '#fff', 8, 'right')); }
  const tip = game.tip(); if (tip) { const l = wrap(tip, tall() ? W - 20 : W - 150), y = (tall() ? H - 62 : H - 14) - l.length * 12; box(mid - Math.max(...l.map(s => s.length)) * 4 - 7, y - 4, Math.max(...l.map(s => s.length)) * 8 + 14, l.length * 12 + 7, '#071430cc'); l.forEach((s, i) => label(s, mid, y + 6 + i * 12, '#fff')); }
}
Kit.run(game);
