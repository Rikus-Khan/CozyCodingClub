'use strict';
/* Howl Along: notes float down and your wolf howls the song. You can write your own songs too! */
const LANE = ['#ff6f9f', '#ffc04a', '#5fd88a', '#6fb4ff'], KEYS = ['ArrowLeft', 'ArrowDown', 'ArrowUp', 'ArrowRight'];
// Songs are lists of [piano key, how many beats]. The first three are old songs that everybody is allowed to use.
const many = (s, len = 1) => s.split(' ').map(n => { const [k, l] = n.split(':'); return [+k, +(l || len)]; });
const SONGS = {
  twinkle: { bpm: 104, bass: [48, 53, 48, 53, 48, 55, 48], notes: many('60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2 67 67 65 65 64 64 62:2 67 67 65 65 64 64 62:2 60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2') },
  joy: { bpm: 126, bass: [48, 55, 48, 55], notes: many('64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2 62 62 64 60 62 64:.5 65:.5 64 60 62 64:.5 65:.5 64 62 60 62 55:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2') },
  jacques: { bpm: 138, bass: [48, 48, 48, 48], notes: many('60 62 64 60 60 62 64 60 64 65 67:2 64 65 67:2 67:.5 69:.5 67:.5 65:.5 64 60 67:.5 69:.5 67:.5 65:.5 64 60 60 55 60:2 60 55 60:2 60 62 64 60 60 62 64 60 64 65 67:2 64 65 67:2') },
  moon: { bpm: 150, bass: [45, 41, 48, 43], notes: many('69 72 76 74 72 69 67:2 69 72 76 79 76 74 72:2 76:.5 77:.5 76 74 72 74:.5 76:.5 74 71 67 69 72 71 69 67 64 69:2 69:.5 71:.5 72 76 81 79 76 74:2 72:.5 74:.5 76 74 72 71 67 69:2 81 79 76 72 74 71 69:2 69 76 72 76 69 76 81:2') },
};
const MINE = [60, 64, 67, 72];
const mySong = () => Kit.data.mine || (Kit.data.mine = Array.from([0, , 1, , 2, , 3, , 2, , 1, , 0, , , , 1, , 2, , 3, , 2, 1, 0, , 2, , 0, , , ].concat(Array(32).fill(-1)).slice(0, 32), v => v == null ? -1 : v));
// The singing wolf. Its head tips back when it howls.
const singer = (howl, fur, scarf, blink) => art('singer' + howl + fur + scarf + blink, 74, 84, p => {
  const r = ramp(fur), pale = mix(fur, '#fff8ec', .75); for (let i = 0; i < 14; i++) p.ball(14 - i * .4 + Math.sin(i / 4) * 3, 74 - i * 2.2, 4.5 - i * .15, 4, i > 10 ? pale : fur); p.ball(28, 66, 16, 14, fur); p.ball(37, 54, 12, 18, fur); p.flat(41, 57, 7, 13, pale); p.ball(26, 78, 9, 4, fur); for (const x of [38, 45]) { p.ball(x, 70, 3.6, 10, x > 40 ? fur : r[1]); p.ball(x + 2, 79, 5, 3, pale); } p.ball(38, 42, 11, 4.5, scarf, .2); p.rect(29, 42, 5, 13, ramp(scarf)[2]).rect(29, 53, 5, 2, ramp(scarf)[4]);
  if (howl) { p.poly([[27, 27], [16, 18], [32, 19]], r[1]); p.poly([[29, 25], [20, 13], [36, 18]], r[2]); p.ball(38, 28, 12, 11, fur); for (let i = 0; i < 12; i++) p.ball(44 + i * .9, 24 - i * 1.35, 5.2 - i * .2, 4.6 - i * .16, i > 3 ? pale : fur, .3); p.ball(56, 8, 2.4, 2.2, '#2a1a30'); p.poly([[52, 17], [58, 11], [60, 14], [55, 21]], '#7a2f48'); p.rect(37, 24, 5, 1, '#2a1a30').rect(36, 25, 1, 1, '#2a1a30').rect(42, 23, 1, 1, '#2a1a30'); p.flat(37, 31, 2.6, 1.6, '#ff9ab0'); }
  else { p.poly([[27, 24], [25, 7], [37, 18]], r[1]); p.poly([[35, 20], [38, 5], [46, 19]], r[2]); p.poly([[37, 18], [39, 10], [43, 18]], '#f7a8b4'); p.ball(39, 28, 13, 11, fur); p.ball(51, 32, 7, 4.6, pale, .4); p.rect(55, 27, 4, 3, '#2a1a30'); p.rect(49, 34, 7, 1, '#6a4458'); if (blink) p.rect(42, 26, 5, 1, '#2a1a30'); else p.rect(42, 23, 4, 6, '#2a1a30').rect(42, 23, 2, 2, '#fff').rect(44, 27, 2, 1, '#ffc85a'); p.flat(43, 33, 2.6, 1.6, '#ff9ab0'); }
}, true);

const game = {
  id: 'howl-along', title: 'Howl Along', about: 'Notes float down from the moon. Hit them on the line and your wolf howls the song!',
  how: 'Press the matching arrow key when a note reaches the line, or tap its lane. Long combos bring more wolves to sing with you.',
  modes: [{ id: 'twinkle', label: 'Twinkle, Twinkle', note: 'Easy' }, { id: 'joy', label: 'Ode to Joy', note: 'Medium' }, { id: 'jacques', label: 'Frère Jacques', note: 'Medium' }, { id: 'moon', label: 'Moon Song', note: 'Hard' }, { id: 'mine', label: 'My song', note: 'You wrote it' }],
  colors: { deep: '#171038', panel: '#2a1d58', line: '#5f4aa0', accent: '#ffe28a' }, place: 'wind', menu: [{ label: 'Make my own song', go: () => editor() }],
  music: { step: .3, busy: .42, chords: [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81] },
  icon(p) { sky(p, ['#171038', '#5a3a8c'], 0, 42, 42); bigMoon(p, 28, 14, 12); p.g.drawImage(singer(1, '#8f97b5', '#ff6f96', 0), 0, 0, 74, 84, -2, 2, 37, 42); p.ball(34, 32, 3.4, 2.8, '#ffe28a', .4); p.rect(36, 21, 2, 11, '#ffe28a').rect(36, 21, 5, 3, '#ffe28a'); },
  init(mode) {
    let s = SONGS[mode]; if (mode === 'mine') { const a = mySong(), notes = []; for (let r = 0; r < 2; r++) a.forEach(v => notes.push([v < 0 ? 0 : MINE[v], .5])); s = { bpm: 116, bass: [48, 45, 53, 55], notes }; } s = s || SONGS.twinkle;
    const beat = 60 / s.bpm; let at = 4, lane = 1, old = null; const all = [...new Set(s.notes.map(n => n[0]).filter(Boolean))].sort((a, b) => a - b);
    const notes = []; for (const [k, l] of s.notes) { if (k) { if (mode === 'mine') lane = MINE.indexOf(k); else if (old != null && k !== old) { const go = Math.floor(all.indexOf(k) / all.length * 4); lane = go === lane ? clamp(lane + Math.sign(k - old), 0, 3) : go; } notes.push({ t: at * beat, k, lane }); old = k; } at += l; }
    const lw = tall() ? 56 : 48; S = { t: 0, beat, notes, bass: s.bass, end: at * beat + 1.2, last: -1, combo: 0, best: 0, hits: 0, sum: 0, howl: 0, flash: [0, 0, 0, 0], tell: null, lw, L: tall() ? Math.round((W - lw * 4) / 2) : W - lw * 4 - 34, line: tall() ? H - 138 : H - 44, speed: tall() ? 150 : 135 };
  },
  stats() { return [['music', Kit.score + ' points'], ['', S.combo > 1 ? 'Combo x' + S.combo : ''], ['', S.hits + ' of ' + S.notes.length + ' notes']]; },
  hit(l) {
    if (l < 0 || l > 3) return; S.flash[l] = 1; const n = S.notes.find(n => !n.done && n.lane === l && Math.abs(n.t - S.t) < .18), x = S.L + l * S.lw + S.lw / 2; if (!n) { Sound.fx('step'); return; }
    const off = Math.abs(n.t - S.t), good = off < .08; n.done = n.hit = true; S.combo++; S.best = Math.max(S.best, S.combo); S.hits++; S.sum += good ? 1 : .6; Kit.score += (good ? 100 : 60) + Math.min(50, S.combo * 2); S.howl = .34; S.tell = { s: good ? 'Perfect!' : 'Good!', c: good ? '#ffe28a' : '#a8f0c0', t: .7 };
    Sound.fx('howl', hz(n.k)); Kit.burst(x, S.line, good ? 18 : 9, [LANE[l], '#fff'], { v: 95 }); if ([10, 20, 30].includes(S.combo)) { Kit.float(W * (tall() ? .5 : .25), tall() ? 60 : 90, 'A friend joins in!'); Sound.fx('yip'); }
  },
  key(k) { this.hit(KEYS.indexOf(k)); }, tap(x) { const l = Math.floor((x - S.L) / S.lw); this.hit(clamp(l, 0, x > S.L - 30 ? 3 : -1)); },
  step(dt) {
    Sound.quiet = true; S.t += dt; S.howl = Math.max(0, S.howl - dt); S.flash = S.flash.map(f => Math.max(0, f - dt * 5)); if (S.tell && (S.tell.t -= dt) <= 0) S.tell = null;
    const b = Math.floor(S.t / S.beat); if (b !== S.last) { S.last = b; if (Sound.ready() && Sound.on.music) { const t = Sound.ctx.currentTime, k = S.bass[Math.floor(b / 4) % S.bass.length]; if (b < 4) Sound.tone('music', b === 3 ? 1320 : 880, t, .1, .06, 'triangle'); else if (S.t < S.end - 1) { Sound.tone('music', hz(b % 2 ? k + 12 : k), t, S.beat * .9, .09, 'triangle'); if (b % 2) Sound.hiss('music', t, .05, .04, 5000); else Sound.tone('music', 120, t, .12, .1, 'sine', 45); } } }
    for (const n of S.notes) if (!n.done && S.t - n.t > .18) { n.done = true; S.combo = 0; S.tell = { s: 'Oops!', c: '#ff9ab0', t: .5 }; } if (S.t > S.end) Kit.over(this.stars() > 1 ? 'Awoooo!' : 'Nice try!', true);
  },
  after(dt) { Sound.quiet = false; S.howl = Kit.state === 'over' && Math.floor(T * 1.5) % 2 ? .2 : 0; },
  stars() { const f = S.sum / Math.max(1, S.notes.length); return f > .85 ? 3 : f > .6 ? 2 : f > .3 ? 1 : 0; },
  overNote() { const n = this.stars(); return (n ? n + (n > 1 ? ' stars' : ' star') + ' out of 3. ' : '') + 'You hit ' + S.hits + ' of ' + S.notes.length + ' notes, with a best combo of ' + S.best + '.'; },
  draw() {
    const up = tall(), gy = H - (up ? 74 : 34);
    G.drawImage(art('bg', W, H, (p, r) => { sky(p, ['#120c30', '#241a5c', '#4a3288', '#8a5aa8']); stars(p, r, 170, H * .7); bigMoon(p, up ? W * .5 : W * .24, up ? 74 : 72, up ? 40 : 44); const m = ramp('#3a2f78'); for (const [a, h, w] of [[.1, 70, 110], [.45, 100, 150], [.85, 80, 130]]) p.poly([[W * a - w, H], [W * a, gy - h], [W * a + w, H]], m[1]).poly([[W * a - w, H], [W * a, gy - h], [W * a - 8, H]], m[2]); for (let i = 0; i < 18; i++) pine(p, i * W / 16 + r() * 14, gy + 8, 34 + r() * 40, '#2a3a68'); p.ball(up ? W / 2 : W * .24, H + 20, up ? W * .8 : 190, up ? 94 : 62, '#3f6a78'); p.rect(0, H - 14, W, 14, '#2f5468'); }), 0, 0);
    const mx = up ? W / 2 : W * .24, wy = up ? H - 58 : H - 72, open = S.howl > 0 ? 1 : 0, bl = T % 3.2 < .14 ? 1 : 0; glow(mx, up ? 74 : 72, 80 + Math.sin(T) * 4, '#ffe28a', .25 + S.howl * .5);
    const pals = [['#f4f0f6', '#4f9cff', -56], ['#a0694a', '#ffcf5e', 56], ['#e8a0ac', '#5fc87a', -92]]; pals.forEach(([f, s, x], i) => { if (S.combo >= (i + 1) * 10 || Kit.state === 'title' && i < 2) spr(singer(open, f, s, bl), mx + x, wy + 10, { s: .75, flip: x > 0 }); }); spr(singer(open, '#8f97b5', '#ff6f96', bl), mx, wy - (open ? 2 : 0)); if (open) for (let i = 0; i < 3; i++) { const q = (T * 2 + i / 3) % 1; G.globalAlpha = 1 - q; box(mx + 26 + q * 26, wy - 40 - q * 30 - i * 3, 3, 3, '#ffe28a'); G.globalAlpha = 1; }
    if (Kit.state === 'title') return; const { L, lw, line } = S;
    G.globalAlpha = .55; box(L - 4, 0, lw * 4 + 8, line + 22, '#120c30'); G.globalAlpha = 1; box(L - 4, 0, 2, line + 22, '#8a6fd0'); box(L + lw * 4 + 2, 0, 2, line + 22, '#8a6fd0');
    for (let l = 0; l < 4; l++) { const x = L + l * lw, c = LANE[l]; if (l) box(x, 0, 1, line + 22, '#4a3a88'); if (S.flash[l]) { G.globalAlpha = S.flash[l] * .3; box(x + 1, 0, lw - 1, line + 20, c); G.globalAlpha = 1; } const z = 13 + S.flash[l] * 2; spr(art('pad' + l, 34, 34, p => { p.ball(17, 17, 14, 14, mix(c, '#241a5c', .55)); p.flat(17, 17, 10.5, 10.5, '#241a5c'); p.g.translate(17, 17); p.g.rotate([Math.PI, Math.PI / 2, -Math.PI / 2, 0][l]); p.g.translate(-17, -17); p.g.fillStyle = c; p.g.beginPath(); p.g.moveTo(24, 17); p.g.lineTo(15, 10); p.g.lineTo(15, 15); p.g.lineTo(10, 15); p.g.lineTo(10, 19); p.g.lineTo(15, 19); p.g.lineTo(15, 24); p.g.fill(); p.g.setTransform(1, 0, 0, 1, 0, 0); }), x + lw / 2, line, { s: z / 13 }); }
    for (const n of S.notes) { const y = line - (n.t - S.t) * S.speed; if (n.hit || y < -20 || y > line + 34) continue; const x = L + n.lane * lw + lw / 2; glow(x, y, 20, LANE[n.lane], n.done ? .1 : .5); spr(art('note' + n.lane, 26, 26, p => { p.ball(13, 13, 10, 10, LANE[n.lane], .3); p.flat(10.5, 16, 3, 2.4, '#fff'); p.rect(12, 7, 2, 9, '#fff').rect(12, 7, 6, 2, '#fff').rect(17, 8, 2, 4, '#fff'); }, true), x, y, { a: n.done ? .35 : 1 }); }
    if (S.tell) label(S.tell.s, L + lw * 2, line - 44, S.tell.c); if (S.t < S.beat * 4 && Kit.state === 'play') label(S.last === 3 ? 'Howl!' : String(3 - Math.max(0, S.last)), L + lw * 2, H * .4, '#fff', 24);
  },
};
function editor() {
  const a = mySong(), wide = innerWidth > 640, cols = wide ? 32 : 16, grid = el('div', { className: 'grid' }), names = ['Low', 'Middle', 'High', 'Highest']; grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
  const cell = (l, i) => { const b = el('button', { ariaLabel: names[l] + ' note, step ' + (i + 1), title: names[l] + ', step ' + (i + 1), onclick: () => { a[i] = a[i] === l ? -1 : l; Kit.put(); Sound.start(); if (a[i] === l) Sound.fx('howl', hz(MINE[l])); grid.querySelectorAll('button').forEach(paint); } }); b.dataset.l = l; b.dataset.i = i; b.style.setProperty('--c', LANE[l]); if (i % 4 === 0) b.style.borderLeftColor = '#fff8'; paint(b); return b; }, paint = b => b.setAttribute('aria-pressed', a[+b.dataset.i] === +b.dataset.l);
  for (let part = 0; part < 32 / cols; part++) for (let l = 3; l >= 0; l--) for (let i = 0; i < cols; i++) grid.append(cell(l, part * cols + i));
  let playing = 0; const listen = () => { const me = ++playing; Sound.start(); Sound.quiet = true; let i = 0; const go = () => { if (me !== playing || Kit.state !== 'popup' || !grid.isConnected || i > 31) { if (me === playing) Sound.quiet = false; return; } if (a[i] >= 0) Sound.fx('howl', hz(MINE[a[i]])); grid.querySelectorAll('button').forEach(b => { b.style.filter = +b.dataset.i === i ? 'brightness(1.7)' : ''; }); i++; setTimeout(go, 259); }; go(); };
  Kit.popup('Make my own song', [el('p', {}, 'Tap squares to add howls. Higher rows are higher notes. ' + (wide ? '' : 'The bottom half plays second. ') + 'Your song saves by itself.'), grid, el('div', { className: 'row' }, el('button', { onclick: listen }, 'Listen'), el('button', { onclick: () => { a.fill(-1); Kit.put(); Sound.fx('click'); grid.querySelectorAll('button').forEach(paint); } }, 'Clear'), el('button', { onclick: () => { if (a.every(v => v < 0)) return Sound.fx('bad'); playing++; Kit.play('mine'); } }, 'Play my song'))]);
}
Kit.run(game);
