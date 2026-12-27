'use strict';
/* Howl Along: notes float down and your wolf howls the song. You can write your own songs too!
   The songs and voices live in songs.js. The wolves and places live in stage.js. */
const LANE = ['#ff6f9f', '#ffc04a', '#5fd88a', '#6fb4ff'], KEYS = ['ArrowLeft', 'ArrowDown', 'ArrowUp', 'ArrowRight'], BAND = 'Moonbeam Pack';
const FURCOL = ['#8f97b5', '#f4f0f6', '#4b4561', '#a0694a', '#ee8a4a', '#e8a0ac', '#8fcbb0'], SCARFS = ['#ff6f96', '#6fb4ff', '#5fc87a', '#ffcf5e', '#b88fff', '#ffffff'];
const TOOLS = [
  { id: 'shield', icon: 'shield', name: 'Moon shield', note: 'An Oops does not break your combo. One save per song for each shield.', cost: [40, 80, 130] },
  { id: 'paws', icon: 'bigpaw', name: 'Big paws', note: 'Notes are a little easier to catch.', cost: [60, 120] },
  { id: 'jar', icon: 'jar', name: 'Coin jar', note: 'Earn more coins after every song.', cost: [70, 140] },
];
const plural = (n, s) => n + ' ' + s + (n === 1 ? '' : 's');

/* ───────── The save. Old saves only had best scores and one song ("mine"), so the rest gets a safe start here ───────── */
let tidied = false;
function D() {
  const d = Kit.data; if (tidied) return d; tidied = true;
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, num = v => Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0, hex = (v, or) => /^#[0-9a-f]{6}$/i.test(v) ? v : or;
  if (Array.isArray(d.best)) d.best = {}; for (const k in d.best) if (!Number.isFinite(d.best[k])) delete d.best[k];
  for (const k of ['own', 'tools', 'names', 'speed', 'stars']) d[k] = obj(d[k]); for (const k of ['coins', 'plays', 'cows', 'gold']) d[k] = num(d[k]);
  // Best scores from before stars were saved still count: this works out the stars from the score
  for (const id in SONGS) { const n = SONGS[id].notes.length; let top = 0; for (let i = 1; i <= n; i++) top += 100 + Math.min(50, i * 2); const f = num(d.best[id]) / top, old = f > .8 ? 3 : f > .45 ? 2 : f > 0 ? 1 : 0; d.stars[id] = Math.min(3, Math.max(num(d.stars[id]), old)); }
  if (Object.keys(d.best).length) d.plays = Math.max(3, d.plays);
  for (const t of TOOLS) d.tools[t.id] = Math.min(t.cost.length, num(d.tools[t.id]));
  // Your own songs: fix broken squares, but never throw a song away
  for (const k of OWNSONGS) if (Array.isArray(d[k]) && d[k].length) { while (d[k].length < 32) d[k].push(-1); for (let i = 0; i < d[k].length; i++) if (![0, 1, 2, 3].includes(d[k][i])) d[k][i] = -1; } else delete d[k];
  for (const k of OWNSONGS) { d.names[k] = typeof d.names[k] === 'string' ? d.names[k].slice(0, 14) : ''; if (!TEMPO[d.speed[k]]) d.speed[k] = 1; }
  const l = obj(d.look), has = (list, id, kind) => list.some(x => x.id === id && (!x.cost || d.own[kind + id])) ? id : list[0].id;
  d.look = { fur: hex(l.fur, '#8f97b5'), scarf: hex(l.scarf, '#ff6f96'), hat: has(CAPS, l.hat, 'hat'), voice: has(VOICES, l.voice, 'voice'), stage: has(STAGES, l.stage, 'stage') };
  d.band = typeof d.band === 'string' ? d.band.slice(0, 14) : ''; d.pack = Array.isArray(d.pack) ? d.pack.filter((id, i, a) => PACK.some(p => p.id === id && joined(p)) && a.indexOf(id) === i).slice(0, 3) : PACK.slice(0, 3).map(p => p.id);
  if (!(SONGS[d.last] && isOpen(d.last)) && !OWNSONGS.includes(d.last)) d.last = 'twinkle';
  return d;
}
const total = () => Object.keys(SONGS).reduce((n, k) => n + (Kit.data.stars[k] || 0), 0), isOpen = id => total() >= SONGS[id].need, band = () => D().band.trim() || BAND;
const joined = p => p.song ? Kit.data.stars[p.song] >= 2 : p.echo ? (Kit.data.best.echo || 0) >= p.echo : p.gold ? Kit.data.gold > 0 : true;
const songName = k => SONGS[k] ? SONGS[k].title : D().names[k].trim() || 'My song' + (k === 'mine' ? '' : ' ' + k.slice(4));
// The squares of one of your own songs. The first one starts with a little tune to change.
const mySong = (k = 'mine') => D()[k] || (Kit.data[k] = k === 'mine' ? Array.from([0, , 1, , 2, , 3, , 2, , 1, , 0, , , , 1, , 2, , 3, , 2, 1, 0, , 2, , 0, , , ].concat(Array(32).fill(-1)).slice(0, 32), v => v == null ? -1 : v) : Array(32).fill(-1));

const game = {
  id: 'howl-along', title: 'Howl Along', about: 'Notes float down from the moon. Hit them on the line and your wolf howls the song!', bestText: (b, id) => id === 'echo' ? plural(b, 'round') : b + ' points',
  how: 'Press the matching arrow key when a note reaches the line, or tap its lane. Long combos bring more wolves to sing with you.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Hit the notes in time and your wolf howls the song.'],
    ['Controls', 'When a note reaches the line, press its arrow key or tap its lane.'],
    ['Combos', 'Keep hitting notes without a miss and more wolves sing with you.'],
    ['Copy the Owl', 'Listen to the owl, then play the same notes. You have 3 hearts.'],
    ['Good to know', 'Stars open new songs in the Songbook. You can also write your own songs!'],
  ],
  // The first button is always the song you played last, so you are one tap from singing
  modes: [{ id: 'twinkle', label: 'Twinkle, Twinkle', note: 'Easy' }, { id: 'echo', label: 'Copy the Owl', note: 'Listen, then sing it back' }, { id: 'free', label: 'Free howl', note: 'No points, just sing' }],
  colors: { deep: '#171038', panel: '#2a1d58', line: '#5f4aa0', accent: '#ffe28a' }, place: 'wind',
  menu: [{ label: 'Songbook', go: () => songsPage() }, { label: 'Make my own song', go: () => editor() }, { label: 'Shop', go: () => shopPage() }, { label: 'My wolf', go: () => wolfPage() }, { label: 'My pack', go: () => packPage() }],
  music: { step: .3, busy: .42, chords: [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81] },
  icon(p) { sky(p, ['#171038', '#5a3a8c'], 0, 42, 42); bigMoon(p, 28, 14, 12); p.g.drawImage(singer(1, '#8f97b5', '#ff6f96', 0), 0, 10, 74, 84, -2, 2, 37, 42); p.ball(34, 32, 3.4, 2.8, '#ffe28a', .4); p.rect(36, 21, 2, 11, '#ffe28a').rect(36, 21, 5, 3, '#ffe28a'); },
  init(mode) {
    const d = D(), first = this.modes[0]; if (OWNSONGS.includes(d.last) && mySong(d.last).every(v => v < 0)) d.last = 'twinkle'; first.id = d.last; first.label = songName(d.last); first.note = SONGS[d.last] ? SONGS[d.last].level : 'You wrote it';
    let s = SONGS[mode]; const own = OWNSONGS.includes(mode), kind = mode === 'echo' || mode === 'free' ? mode : 'song';
    if (own) { const a = mySong(mode), notes = []; for (let r = 0; r < 2; r++) a.forEach(v => notes.push([v < 0 ? 0 : MINE[v], .5])); s = { bpm: TEMPO[d.speed[mode]].bpm, bass: [48, 45, 53, 55], notes }; } s = s || SONGS.twinkle;
    const beat = 60 / s.bpm; let at = 4, lane = 1, old = null; const all = [...new Set(s.notes.map(n => n[0]).filter(Boolean))].sort((a, b) => a - b);
    const notes = []; for (const [k, l] of s.notes) { if (k) { if (own) lane = MINE.indexOf(k); else if (old != null && k !== old) { const go = Math.floor(all.indexOf(k) / all.length * 4); lane = go === lane ? clamp(lane + Math.sign(k - old), 0, 3) : go; } notes.push({ t: at * beat, k, lane }); old = k; } at += l; }
    const lw = tall() ? 56 : 48; S = { kind, own, t: 0, beat, notes: kind === 'song' ? notes : [], bass: s.bass, chords: s.chords, per: s.per || 4, pick: s.pick || 0, end: at * beat + 1.2, last: -1, combo: 0, best: 0, hits: 0, sum: 0, stray: 0, howl: 0, flash: [0, 0, 0, 0], tell: null, saves: d.tools.shield, near: .18 + d.tools.paws * .02, lw, L: tall() ? Math.round((W - lw * 4) / 2) : W - lw * 4 - 34, line: tall() ? H - 138 : H - 44, speed: tall() ? 150 : 135 };
    S.help = kind === 'song' && d.plays < 2; S.pals = d.pack.map(id => PACK.find(p => p.id === id));
    // The rare surprise: a golden note, but only once you know how to play
    if (kind === 'song' && !own && d.plays > 2 && rand(5) === 0) notes[Math.floor(notes.length * (.3 + Math.random() * .5))].gold = true;
    if (kind === 'echo') Object.assign(S, { seq: [], i: 0, phase: 'rest', wait: 1.2, hearts: 3, round: 0, owl: 0 });
  },
  stats() {
    if (Kit.state === 'popup') return [['coin', plural(D().coins, 'coin')], ['star', plural(total(), 'star')]];
    if (S.kind === 'free') return [['music', plural(S.hits, 'howl')]]; if (S.kind === 'echo') return [['music', 'Round ' + (S.round + 1)], ['heart', S.hearts]];
    return [['music', Kit.score + ' points'], S.combo > 1 ? ['', 'Combo x' + S.combo] : null, ['', S.hits + ' of ' + S.notes.length + ' notes'], S.saves ? ['shield', S.saves] : null].filter(Boolean);
  },
  result: () => S.kind === 'echo' ? S.round : Kit.score,

  /* ───────── Pressing a note ───────── */
  hit(l) {
    if (l < 0 || l > 3) return; const x = S.L + l * S.lw + S.lw / 2; if (S.kind === 'echo') return this.copy(l, x); S.flash[l] = 1; if (S.kind === 'free') return this.jam(l, x);
    const n = S.notes.find(n => !n.done && n.lane === l && Math.abs(n.t - S.t) < S.near); if (!n) { if (S.t > S.beat * 4) S.stray++; Sound.fx('step'); return; }
    const off = Math.abs(n.t - S.t), good = off < .08; n.done = n.hit = true; S.combo++; S.best = Math.max(S.best, S.combo); S.hits++; S.sum += good ? 1 : .6; Kit.score += (good ? 100 : 60) + Math.min(50, S.combo * 2); S.howl = .34; S.tell = { s: good ? 'Perfect!' : 'Good!', c: good ? '#ffe28a' : '#a8f0c0', t: .7 };
    sing(D().look.voice, hz(n.k)); Kit.burst(x, S.line, good ? 18 : 9, [LANE[l], '#fff'], { v: 95 }); if (n.gold) this.golden(x); this.friends();
  },
  friends() { const i = S.combo / 10 - 1; if (S.pals[i]) { Kit.float(W * (tall() ? .5 : .25), tall() ? 60 : 90, S.pals[i].name + ' joins!'); Sound.fx('yip'); } },
  golden(x) { S.gold = true; S.cow = 3.4; S.tell = { s: 'Golden note!', c: '#ffe66d', t: 1.6 }; Kit.burst(x, S.line, 50, ['#ffe66d', '#fff', '#ffb03a'], { v: 150, up: 40 }); moo(); D().cows++; D().gold++; Kit.put(); },
  // Free howl: every press is a howl, over soft music
  jam(l, x) { S.hits++; S.combo++; S.howl = .34; sing(D().look.voice, hz(MINE[l])); Kit.burst(x, S.line, 12, [LANE[l], '#fff'], { v: 95, up: 60 }); this.friends(); if (S.hits % 60 === 0) { S.cow = 3.4; moo(); } },
  // Copy the Owl: sing back what the owl sang
  copy(l, x) {
    if (S.phase !== 'you') return; S.flash[l] = 1; const right = S.seq[S.i] === l;
    if (right) { S.howl = .34; sing(D().look.voice, hz(MINE[l])); Kit.burst(x, S.line, 12, [LANE[l], '#fff'], { v: 95 }); Kit.score += 10; if (++S.i === S.seq.length) { S.round++; S.combo += 10; S.phase = 'rest'; S.wait = 1.1; S.tell = { s: pick(['Hoo-ray!', 'Just right!', 'Good ears!']), c: '#ffe28a', t: 1 }; Sound.fx('good'); this.friends(); } }
    else { S.hearts--; Sound.fx('bad'); S.tell = { s: S.hearts ? 'Listen again!' : 'Oops!', c: '#ff9ab0', t: 1.1 }; if (!S.hearts) { this.reward(S.round * 2); return Kit.over(S.round > 2 ? 'Hoo-hoo! Good ears!' : 'Nice try!', S.round > 2); } S.i = 0; S.phase = 'owl'; S.wait = 1.3; }
  },
  key(k) { this.hit(KEYS.indexOf(k)); }, tap(x) { const l = Math.floor((x - S.L) / S.lw); this.hit(clamp(l, 0, x > S.L - 30 ? 3 : -1)); },

  /* ───────── Time passes ───────── */
  step(dt) {
    Sound.quiet = S.kind !== 'free'; S.t += dt; S.howl = Math.max(0, S.howl - dt); S.flash = S.flash.map(f => Math.max(0, f - dt * 5)); if (S.tell && (S.tell.t -= dt) <= 0) S.tell = null; if (S.cow) S.cow = Math.max(0, S.cow - dt);
    if (S.kind === 'free') return; if (S.kind === 'echo') return this.owl(dt);
    // The drum and bass follow the same clock as the falling notes, so they always stay together
    const b = Math.floor(S.t / S.beat); if (b !== S.last) { S.last = b; this.backing(b); }
    for (const n of S.notes) if (!n.done && S.t - n.t > S.near) { n.done = true; if (S.saves && S.combo > 1) { S.saves--; S.tell = { s: 'Shield saved you!', c: '#a8c8ff', t: .9 }; Sound.fx('stone'); } else { S.combo = 0; S.tell = { s: 'Oops!', c: '#ff9ab0', t: .5 }; } }
    if (S.t > S.end) { this.finish(); Kit.over(this.stars() > 1 ? 'Awoooo!' : 'Nice try!', true); }
  },
  backing(b) {
    if (!Sound.ready() || !Sound.on.music) return; const t = Sound.ctx.currentTime; if (b < 4) return Sound.tone('music', b === 3 ? 1320 : 880, t, .1, .06, 'triangle'); if (S.t >= S.end - 1) return;
    let k, up = b % 2; if (S.chords) { const c = b - 4 - S.pick; if (c < 0) return; k = S.chords[Math.floor(c / S.per) % S.chords.length]; up = S.per === 3 ? c % 3 : c % 2; } else k = S.bass[Math.floor(b / 4) % S.bass.length];
    Sound.tone('music', hz(up ? k + 12 : k), t, S.beat * .9, .09, 'triangle'); if (up) Sound.hiss('music', t, .05, .04, 5000); else Sound.tone('music', 120, t, .12, .1, 'sine', 45);
  },
  owl(dt) {
    S.owl = Math.max(0, S.owl - dt); if (S.phase === 'you' || (S.wait -= dt) > 0) return;
    if (S.phase === 'rest') { let l = rand(4); const n = S.seq.length; if (n > 1 && S.seq[n - 1] === l && S.seq[n - 2] === l) l = (l + 1 + rand(3)) % 4; S.seq.push(l); S.i = 0; S.phase = 'owl'; }
    if (S.i < S.seq.length) { const l = S.seq[S.i++], gap = Math.max(.36, .64 - S.seq.length * .02); S.flash[l] = 1.6; S.owl = .3; S.wait = gap; hoot(hz(MINE[l])); } else { S.phase = 'you'; S.i = 0; }
  },
  after(dt) { Sound.quiet = false; S.howl = Kit.state === 'over' && Math.floor(T * 1.5) % 2 ? .2 : 0; },
  // A few extra presses are fine. Pressing everything all the time does not earn stars.
  stars() { const n = Math.max(1, S.notes.length), f = S.sum / n - Math.max(0, S.stray - n * .5) / n * .5; return f > .85 ? 3 : f > .6 ? 2 : f > .3 ? 1 : 0; },
  reward(n) { S.coins = Math.round(n * (1 + D().tools.jar * .25)) + (S.gold ? 15 : 0); D().coins += S.coins; S.was = PACK.filter(joined).map(p => p.id); Kit.put(); },
  finish() {
    const d = D(), n = this.stars(), songs = Object.keys(SONGS).filter(isOpen); this.reward(S.own ? Math.min(8, Math.floor(S.hits / 4)) : n ? Math.floor(S.hits / 3) + n * 5 : Math.min(3, S.hits));
    d.plays++; d.last = Kit.mode; if (!S.own) d.stars[Kit.mode] = Math.max(d.stars[Kit.mode] || 0, n); S.news = Object.keys(SONGS).filter(k => isOpen(k) && !songs.includes(k)).map(k => 'New song: ' + SONGS[k].title + '!').concat(PACK.filter(p => joined(p) && !S.was.includes(p.id)).map(p => p.name + ' joined your pack!')).join(' ');
  },
  overNote() {
    const plus = '+' + plural(S.coins || 0, 'coin') + '. '; if (S.kind === 'echo') return plus + 'You copied ' + plural(S.round, 'owl song') + '.' + (S.round >= 6 && !S.was.includes('night') ? ' Midnight wolf joined your pack!' : '');
    const n = this.stars(); return (n ? band() + ' got ' + n + (n > 1 ? ' stars' : ' star') + ' out of 3. ' : '') + 'You hit ' + S.hits + ' of ' + S.notes.length + ' notes, with a best combo of ' + S.best + '. ' + plus + (S.gold ? 'You found a golden note! ' : '') + S.news;
  },

  /* ───────── Painting ───────── */
  draw() {
    const d = D(), up = tall(), gy = H - (up ? 74 : 34), st = STAGES.find(s => s.id === d.look.stage), my = up ? 74 : 72; G.drawImage(art('bg' + st.id, W, H, (p, r) => st.paint(p, r, up, gy)), 0, 0);
    const mx = up ? W / 2 : W * .24, wy = (up ? H - 58 : H - 72) - 5, open = S.howl > 0 ? 1 : 0, bl = T % 3.2 < .14 ? 1 : 0; glow(mx, my, 80 + Math.sin(T) * 4, '#ffe28a', .25 + S.howl * .5);
    if (S.cow) { const q = 1 - S.cow / 3.4; spr(cow(Math.floor(T * 5) % 2), mx - 110 + q * 220, my + 22 - Math.sin(q * Math.PI) * 74, { rot: CALM ? 0 : (q - .5) * .8 }); }
    [-56, 56, -92].forEach((x, i) => { const w = S.pals[i]; if (w && (S.combo >= (i + 1) * 10 || Kit.state === 'title' && i < 2)) spr(singer(open, w.fur, w.scarf, bl, w.hat), mx + x, wy + 10, { s: .75, flip: x > 0 }); });
    spr(singer(open, d.look.fur, d.look.scarf, bl, d.look.hat), mx, wy - (open ? 2 : 0)); if (open) for (let i = 0; i < 3; i++) { const q = (T * 2 + i / 3) % 1; G.globalAlpha = 1 - q; box(mx + 26 + q * 26, wy - 35 - q * 30 - i * 3, 3, 3, '#ffe28a'); G.globalAlpha = 1; }
    if (Kit.state === 'title' || Kit.state === 'popup') return; label(band(), mx, H - 9, '#ffe9b0'); const { L, lw, line } = S;
    G.globalAlpha = .55; box(L - 4, 0, lw * 4 + 8, line + 22, '#120c30'); G.globalAlpha = 1; box(L - 4, 0, 2, line + 22, '#8a6fd0'); box(L + lw * 4 + 2, 0, 2, line + 22, '#8a6fd0');
    for (let l = 0; l < 4; l++) { const x = L + l * lw, c = LANE[l]; if (l) box(x, 0, 1, line + 22, '#4a3a88'); if (S.flash[l]) { G.globalAlpha = Math.min(1, S.flash[l]) * .3; box(x + 1, 0, lw - 1, line + 20, c); G.globalAlpha = 1; } const z = 13 + S.flash[l] * 2; spr(art('pad' + l, 34, 34, p => { p.ball(17, 17, 14, 14, mix(c, '#241a5c', .55)); p.flat(17, 17, 10.5, 10.5, '#241a5c'); p.g.translate(17, 17); p.g.rotate([Math.PI, Math.PI / 2, -Math.PI / 2, 0][l]); p.g.translate(-17, -17); p.g.fillStyle = c; p.g.beginPath(); p.g.moveTo(24, 17); p.g.lineTo(15, 10); p.g.lineTo(15, 15); p.g.lineTo(10, 15); p.g.lineTo(10, 19); p.g.lineTo(15, 19); p.g.lineTo(15, 24); p.g.fill(); p.g.setTransform(1, 0, 0, 1, 0, 0); }), x + lw / 2, line, { s: z / 13 }); if (S.flash[l] > 1) glow(x + lw / 2, line, 34, c, .8); }
    const note = (c, k) => art('note' + k, 26, 26, p => { p.ball(13, 13, 10, 10, c, .3); p.flat(10.5, 16, 3, 2.4, '#fff'); p.rect(12, 7, 2, 9, '#fff').rect(12, 7, 6, 2, '#fff').rect(17, 8, 2, 4, '#fff'); }, true);
    for (const n of S.notes) { const y = line - (n.t - S.t) * S.speed; if (n.hit || y < -20 || y > line + 34) continue; const x = L + n.lane * lw + lw / 2; glow(x, y, n.gold ? 30 : 20, n.gold ? '#ffe66d' : LANE[n.lane], n.done ? .1 : n.gold ? .9 : .5); spr(n.gold ? icon('star') : note(LANE[n.lane], n.lane), x, y, { a: n.done ? .35 : 1, s: n.gold ? 1.4 : 1 }); }
    const mid = L + lw * 2; if (S.kind === 'echo') { spr(owl(S.owl > 0 ? 1 : 0), mid, H * .3 - (S.owl > 0 ? 3 : 0)); box(mid - 34, H * .3 + 18, 68, 4, '#7a5040'); box(mid - 34, H * .3 + 21, 68, 1, '#4a3040'); if (Kit.state === 'play' && !S.tell) label(S.phase === 'you' ? 'Your turn!' : S.phase === 'owl' ? 'Listen...' : 'Ready?', mid, H * .3 + 40, S.phase === 'you' ? '#ffe28a' : '#fff'); if (S.phase === 'you') S.seq.forEach((_, i) => { const n = Math.min(10, S.seq.length), a = i % 10, b = Math.floor(i / 10); box(mid - n * 7 + a * 14 + 3, H * .3 + 54 + b * 12, 8, 8, i < S.i ? '#ffe28a' : '#4a3a88'); }); }
    if (S.kind === 'free' && S.hits < 3 && Kit.state === 'play') { label('Howl any way', mid, H * .4 - 8); label('you like!', mid, H * .4 + 6); }
    if (S.tell) label(S.tell.s, mid, line - 44, S.tell.c); if (S.kind === 'song' && S.t < S.beat * 4 && Kit.state === 'play') label(S.last === 3 ? 'Howl!' : String(3 - Math.max(0, S.last)), mid, H * .4, '#fff', 24);
    // Help for your first two songs. It stops once you hit a few notes.
    if (S.help && Kit.state === 'play' && S.hits < 12) { if (S.t < S.beat * 4) { label(up ? 'Tap a circle when' : 'Press the arrow key', mid, H * .4 + 30); label(up ? 'a note lands on it' : 'when a note lands', mid, H * .4 + 44); } const n = S.notes.find(n => !n.done); if (n && n.t - S.t < .22) { const x = L + n.lane * lw + lw / 2; label('Now!', x, line - 26, '#fff'); glow(x, line, 30, '#ffffff', .6); } }
  },
};

/* ───────── Pages: songbook, shop, wolf and pack ───────── */
// Shows a page. When a button redraws the same page, you stay at the same spot.
let onPage = '', playing = 0;
function page(title, nodes) {
  const m = $('menu'), same = onPage === title && Kit.state === 'popup', y = m.scrollTop, i = same ? [...m.querySelectorAll('button')].indexOf(document.activeElement) : -1; playing++; Sound.quiet = false;
  onPage = title; Kit.popup(title, nodes); if (same) { m.scrollTop = y; const b = m.querySelectorAll('button')[i]; if (b && !b.disabled) b.focus({ preventScroll: true }); }
}
const item = (img, name, note, ...b) => el('div', { className: 'item' }, img, el('div', {}, el('b', {}, name), note), ...b), ON = 'border-color:#fff;outline:3px solid var(--accent);', stage1 = s => art('mini' + s.id, W, H, (p, r) => s.paint(p, r, tall(), H - (tall() ? 74 : 34)));
const stagePic = s => { const c = document.createElement('canvas'), up = tall(); c.width = 128; c.height = 80; const g = c.getContext('2d'); g.drawImage(stage1(s), up ? 39 : 250, H - (up ? 160 : 122), 192, 120, 0, 0, 128, 80); return pic(c, 80); };
const starRow = n => { const s = el('span', { ariaLabel: n + ' of 3 stars', role: 'img', style: 'display:inline-flex;gap:2px' }); for (let i = 0; i < 3; i++) { const p = pic(icon('star'), 22); if (i >= n) p.style.filter = 'brightness(.3)'; s.append(p); } return s; };
function songsPage() {
  const d = D(), play = k => el('button', { onclick: () => Kit.play(k) }, 'Play'), best = k => Kit.say(k), one = { className: 'list', style: 'grid-template-columns:1fr;width:min(600px,100%)' };
  page('Songbook', [el('p', {}, 'Stars open new songs. Get 2 stars on a song and a new wolf may join your pack!'), el('div', one, ...Object.keys(SONGS).map(k => { const s = SONGS[k], open = isOpen(k); return item(starRow(open ? d.stars[k] : 0), s.title, open ? s.level + '. ' + best(k) : 'Opens at ' + s.need + ' stars. You have ' + total() + '.', open ? play(k) : el('button', { disabled: true }, 'Locked')); })),
    el('p', {}, 'Songs you wrote'), el('div', one, ...OWNSONGS.map(k => { const empty = mySong(k).every(v => v < 0); return item(pic(icon('music'), 40), songName(k), empty ? 'Empty. Write something!' : best(k) || 'Ready to sing.', el('button', { onclick: () => editor(k) }, 'Edit'), empty ? null : play(k)); }))]);
}
function buy(cost, fn) { const d = D(); if (d.coins < cost) return Sound.fx('bad'); d.coins -= cost; fn(d); Kit.put(); Sound.fx('buy'); shopPage(); }
function shopPage() {
  const d = D(), got = (kind, x, name, img, note) => item(img, name, note, el('button', { disabled: !!d.own[kind + x.id] || d.coins < x.cost, onclick: () => buy(x.cost, d => { d.own[kind + x.id] = 1; d.look[kind] = x.id; if (kind === 'voice') sing(x.id, 392); }) }, d.own[kind + x.id] ? 'Yours' : x.cost + ' coins')), list = kids => el('div', { className: 'list' }, ...kids), k = d.look;
  page('Howl Shop', [list(TOOLS.map(t => { const n = d.tools[t.id], c = t.cost[n]; return item(pic(icon(t.icon), 44), t.name, t.note + ' You have ' + n + ' of ' + t.cost.length + '.', el('button', { disabled: !c || d.coins < c, onclick: () => buy(c, d => d.tools[t.id]++) }, c ? c + ' coins' : 'All yours')); })),
    el('p', {}, 'New voices for your wolf'), list(VOICES.filter(v => v.cost).map(v => got('voice', v, v.name, el('button', { ariaLabel: 'Hear the ' + v.name, title: 'Listen', style: 'padding:6px;min-width:46px', onclick: () => { Sound.start(); [392, 523, 659].forEach((f, i) => setTimeout(() => sing(v.id, f), i * 260)); } }, pic(icon('sound'), 28)), v.note))),
    el('p', {}, 'New places to sing'), list(STAGES.filter(s => s.cost).map(s => got('stage', s, s.name, stagePic(s), ''))), el('p', {}, 'Hats'), list(CAPS.filter(h => h.cost).map(h => got('hat', h, h.name, pic(singer(0, k.fur, k.scarf, 0, h.id), 56), '')))]);
}
const textBox = (value, holder, name, save) => { const i = el('input', { type: 'text', maxLength: 14, value, placeholder: holder, ariaLabel: name, autocomplete: 'off', spellcheck: false, style: 'font:24px var(--body);width:240px;max-width:100%;min-height:46px;padding:6px 12px;color:var(--text);background:var(--deep);border:3px solid var(--line);text-align:center', oninput: () => { save(i.value.slice(0, 14)); Kit.put(); }, onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); } }); return i; };
const nameNote = () => el('p', { style: 'font-size:20px' }, 'Use a made-up name, not your real one.');
function wolfPage() {
  const d = D(), k = d.look, set = (key, v) => { k[key] = v; Kit.put(); Sound.fx('click'); if (key === 'voice') { Sound.start(); sing(v, 392); } wolfPage(); };
  const colors = (key, name, list) => el('div', { className: 'row' }, ...list.map((c, i) => el('button', { ariaLabel: name + ' color ' + (i + 1), title: name + ' ' + (i + 1), ariaPressed: k[key] === c, style: 'width:40px;padding:0;background:' + c + ';' + (k[key] === c ? ON : ''), onclick: () => set(key, c) })));
  const picks = (key, list) => el('div', { className: 'row' }, ...list.filter(x => !x.cost || d.own[key + x.id]).map(x => el('button', { ariaPressed: k[key] === x.id, style: k[key] === x.id ? ON : '', onclick: () => set(key, x.id) }, x.name)));
  page('My wolf', [el('div', { className: 'row' }, pic(singer(0, k.fur, k.scarf, 0, k.hat), 111), pic(singer(1, k.fur, k.scarf, 0, k.hat), 111)), el('p', {}, 'Fur'), colors('fur', 'Fur', FURCOL), el('p', {}, 'Scarf'), colors('scarf', 'Scarf', SCARFS), el('p', {}, 'Hat'), picks('hat', CAPS), el('p', {}, 'Voice'), picks('voice', VOICES), el('p', {}, 'Where you sing'), picks('stage', STAGES),
    el('p', { style: 'font-size:20px' }, 'The shop has more hats, voices and places.'), el('p', {}, 'Name your band'), textBox(d.band, BAND, 'Band name', v => d.band = v), nameNote()]);
}
function packPage() {
  const d = D(), have = PACK.filter(joined).length, toggle = id => { const i = d.pack.indexOf(id); if (i >= 0) d.pack.splice(i, 1); else { if (d.pack.length > 2) d.pack.shift(); d.pack.push(id); } Kit.put(); Sound.fx('yip'); packPage(); };
  page('My pack', [el('p', {}, have + ' of ' + PACK.length + ' wolves. Pick up to 3 to sing with you. They join in when your combo reaches 10, 20 and 30.'), el('div', { className: 'list' }, ...PACK.map(p => {
    const open = joined(p), on = d.pack.includes(p.id), img = pic(singer(0, p.fur, p.scarf, 0, p.hat), 56); if (!open) { img.style.filter = 'brightness(0)'; img.style.opacity = .55; }
    const how = p.song ? isOpen(p.song) ? 'Get 2 stars on ' + SONGS[p.song].title + '.' : 'Sings a song you haven\'t opened yet.' : p.echo ? 'Copy ' + p.echo + ' owl songs in one game.' : 'Hit a rare golden note.'; return item(img, open ? p.name : '???', open ? on ? 'Number ' + (d.pack.indexOf(p.id) + 1) + ' to join in' : 'Resting' : how, open ? el('button', { ariaPressed: on, style: on ? ON : '', onclick: () => toggle(p.id) }, on ? 'Singing' : 'Pick') : null);
  })), d.cows ? el('p', {}, 'Cows that jumped over the moon: ' + d.cows) : null].filter(Boolean));
}

/* ───────── Make my own song: three songs, each with a name and a speed ───────── */
function editor(slot = 'mine') {
  const d = D(), a = mySong(slot), wide = innerWidth > 640, cols = wide ? 32 : 16, grid = el('div', { className: 'grid' }), names = ['Low', 'Middle', 'High', 'Highest']; grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
  const cell = (l, i) => { const b = el('button', { ariaLabel: names[l] + ' note, step ' + (i + 1), title: names[l] + ', step ' + (i + 1), onclick: () => { a[i] = a[i] === l ? -1 : l; Kit.put(); Sound.start(); if (a[i] === l) sing(d.look.voice, hz(MINE[l])); grid.querySelectorAll('button').forEach(paint); } }); b.dataset.l = l; b.dataset.i = i; b.style.setProperty('--c', LANE[l]); if (i % 4 === 0) b.style.borderLeftColor = '#fff8'; paint(b); return b; }, paint = b => b.setAttribute('aria-pressed', a[+b.dataset.i] === +b.dataset.l);
  for (let part = 0; part < 32 / cols; part++) for (let l = 3; l >= 0; l--) for (let i = 0; i < cols; i++) { const b = cell(l, part * cols + i); if (part && l === 3) b.style.marginTop = '10px'; grid.append(b); }
  // Plays the squares at the song's own speed. Each step is timed from the start, so it can't drift.
  const listen = () => { const me = ++playing, from = performance.now(), gap = 30000 / TEMPO[d.speed[slot]].bpm; Sound.start(); Sound.quiet = true; let i = 0; const go = () => { if (me !== playing || Kit.state !== 'popup' || !grid.isConnected || i > 31) { if (me === playing) Sound.quiet = false; grid.querySelectorAll('button').forEach(b => { b.style.filter = ''; }); return; } if (a[i] >= 0) sing(d.look.voice, hz(MINE[a[i]])); grid.querySelectorAll('button').forEach(b => { b.style.filter = +b.dataset.i === i ? 'brightness(1.7)' : ''; }); i++; setTimeout(go, Math.max(0, from + i * gap - performance.now())); }; go(); };
  const swap = fn => { fn(); Kit.put(); Sound.fx('click'); };
  page('Make my own song', [el('div', { className: 'row' }, ...OWNSONGS.map(k => el('button', { ariaPressed: k === slot, style: k === slot ? ON : '', onclick: () => swap(() => editor(k)) }, songName(k)))),
    el('p', {}, 'Tap squares to add howls. Higher rows are higher notes. ' + (wide ? '' : 'The bottom half plays second. ') + 'Your song saves by itself.'), grid,
    el('div', { className: 'row' }, el('button', { onclick: listen }, 'Listen'), el('button', { onclick: () => { a.fill(-1); Kit.put(); Sound.fx('click'); grid.querySelectorAll('button').forEach(paint); } }, 'Clear'), el('button', { onclick: () => { if (a.every(v => v < 0)) return Sound.fx('bad'); playing++; Kit.play(slot); } }, 'Play my song')),
    el('div', { className: 'row' }, ...TEMPO.map((t, i) => el('button', { ariaPressed: d.speed[slot] === i, style: d.speed[slot] === i ? ON : '', onclick: () => swap(() => { d.speed[slot] = i; editor(slot); }) }, t.name))),
    el('p', {}, 'Name your song'), textBox(d.names[slot], songName(slot) === d.names[slot].trim() ? 'My song' : songName(slot), 'Song name', v => d.names[slot] = v), nameNote()]);
}
Kit.run(game);
