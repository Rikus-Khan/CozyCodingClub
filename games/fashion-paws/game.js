'use strict';
/* Fashion Paws, part 4: the game.
   Fashion Tour: 21 shows, each with a theme. Dress your model, walk the runway, hear the judges.
   Speed Show: four quick themes against the clock. Dress-up Time: just play. */
const D = () => Kit.data;
const has = o => !o.cost || (D().own || []).includes(o.id);
const hasModel = m => !m.cost || (D().own || []).includes('m:' + m.id);
const coins = n => { D().coins = Math.max(0, (D().coins || 0) + n); Kit.put(); };
const copy = l => JSON.parse(JSON.stringify(l));
const START = { animal: 'cat', fur: 0, wear: { top: { id: 'tee', c: 11, p: 'plain' }, bottom: { id: 'shorts', c: 2, p: 'plain' } } };
const SPEED_TIME = 50, SPEED_ROUNDS = 4, NEED = [16, 17, 18, 18, 18, 19, 19, 20, 20, 20, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 25];

/* ───────── Icons and sounds ───────── */
ICONS.dice = p => { p.rect(3, 3, 15, 15, '#fff6ee').rect(3, 15, 15, 3, '#d8c8dc').rect(15, 3, 3, 15, '#e8dcea'); for (const [x, y] of [[6, 6], [12, 6], [9, 9], [6, 12], [12, 12]]) p.rect(x, y, 2, 2, '#e0508c'); };
ICONS.camera = p => { p.rect(2, 6, 17, 12, '#7a6ab0').rect(2, 6, 17, 2, '#a898d8').rect(6, 3, 7, 3, '#a898d8').rect(15, 8, 2, 2, '#ffe07a'); p.ball(10, 12.5, 5, 5, '#e8e4f8', .3); p.flat(10, 12.5, 3, 3, '#3a2f68'); p.rect(8, 11, 2, 2, '#c0e4ff'); };
ICONS.hanger = p => { p.rect(9, 2, 4, 2, '#e8b078').rect(12, 3, 2, 4, '#e8b078').rect(9, 6, 3, 3, '#e8b078'); for (let i = 0; i < 9; i++) p.rect(10 + i, 9 + i * .7, 2, 2, '#e8b078').rect(9 - i, 9 + i * .7, 2, 2, '#e8b078'); p.rect(2, 15, 17, 2, '#c08850'); };
ICONS.pencil = p => { for (let i = 0; i < 11; i++) p.rect(5 + i, 14 - i, 4, 4, i > 8 ? '#ff8fb0' : i > 7 ? '#d8dce8' : '#ffc84a'); p.poly([[3, 19], [4, 13], [9, 18]], '#ffe6c0'); p.rect(3, 17, 2, 2, '#4a3458'); };
ICONS.hint = p => { p.ball(10, 8, 6.5, 6.5, '#ffe27a', .6); p.rect(7, 13, 7, 2, '#ffd04a').rect(7, 15, 7, 2, '#a8a4c0').rect(8, 17, 5, 2, '#8884a4'); p.rect(8, 6, 1, 5, '#e8a030').rect(12, 6, 1, 5, '#e8a030').rect(8, 6, 5, 1, '#e8a030'); };
ICONS.wash = p => { p.rect(3, 8, 15, 10, '#e8a0c4').rect(3, 8, 15, 2, '#ffc8e0').rect(5, 11, 2, 5, '#b86a94').rect(9, 11, 2, 5, '#b86a94').rect(13, 11, 2, 5, '#b86a94'); p.ball(8, 7, 5, 3, '#8fd0f8', .4); p.ball(14, 6, 4, 3, '#ffe07a', .4); };
ICONS.paint = p => { p.ball(10, 11, 8.5, 7.5, '#f0d0a8', .3); p.flat(13, 15, 2, 1.6, '#7a4a78'); [[6, 8, '#ff6f8f'], [11, 6.5, '#ffd84f'], [15, 9.5, '#5cc48a'], [6, 13, '#6f9cf0']].forEach(([x, y, c]) => p.flat(x, y, 2, 2, c)); };
ICONS.cloth = p => { p.rect(3, 3, 15, 15, '#ff9ac6'); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) if ((x + y) % 2 === 0) p.rect(3 + x * 5, 3 + y * 5, 5, 5, '#fff2f8'); };
const noise = fn => { if (Sound.ready() && Sound.on.sound) fn(Sound.ctx.currentTime, (f, t, len, v, ty, f2, e) => Sound.tone('sound', f, t, len, v, ty, f2, e), (t, len, v, f, q) => Sound.hiss('sound', t, len, v, f, q)); };
const snd = {
  cloth: () => noise((t, T, N) => { N(t, .09, .07, 2600 + Math.random() * 900); N(t + .06, .08, .05, 1700); T(560 + Math.random() * 160, t + .05, .09, .05, 'triangle', 760); }),
  zip: () => noise((t, T, N) => { for (let i = 0; i < 6; i++) N(t + i * .022, .02, .07, 2000 + i * 500, 3); }),
  dye: () => noise((t, T) => { T(420, t, .1, .06, 'sine', 760); T(900, t + .06, .12, .04, 'sine', 1300); }),
  snap: () => noise((t, T, N) => { N(t, .03, .16, 3600); N(t + .06, .06, .1, 2200); T(1500, t + .02, .1, .03, 'triangle', 2100); }),
  step: () => noise((t, T, N) => { N(t, .05, .09, 900); T(180, t, .05, .06, 'sine', 90); }),
  paddle: s => noise((t, T) => { T(300 + s * 50, t, .12, .09, 'triangle'); if (s > 6) { T(450 + s * 60, t + .1, .22, .08, 'triangle', undefined, true); T(680 + s * 80, t + .2, .3, .06, 'sine', undefined, true); } else if (s < 4) T(220, t + .1, .25, .08, 'triangle', 150); }),
  owl: () => noise((t, T) => { T(330, t, .16, .11, 'sine', 380); T(370, t + .2, .34, .11, 'sine', 310); }),
  flamingo: () => noise((t, T) => { T(620, t, .1, .05, 'sawtooth', 880); T(900, t + .11, .16, .05, 'sawtooth', 680); T(760, t + .3, .2, .04, 'sawtooth', 980); }),
  frog: () => noise((t, T) => { for (let i = 0; i < 5; i++) T(120 + i * 5, t + i * .035, .04, .11, 'square', 95); for (let i = 0; i < 7; i++) T(170 + i * 9, t + .24 + i * .03, .035, .11, 'square', 140); }),
  clap: () => noise((t, T, N) => { for (let i = 0; i < 26; i++) N(t + Math.random() * 1.3, .03, .05, 1100 + Math.random() * 1500, 1.5); }),
};
const SONG = { step: .2, busy: .46, chords: [[48, 55, 60, 64], [45, 57, 60, 64], [41, 53, 57, 60], [43, 55, 59, 62], [48, 55, 60, 64], [40, 55, 59, 64], [41, 53, 57, 60], [43, 53, 59, 62]], scale: [67, 69, 72, 74, 76, 79, 81, 84] };
const WALK_SONG = { step: .135, busy: .4, drum: true, lead: 'square', chords: [[45, 57, 60, 64], [45, 57, 60, 67], [41, 57, 60, 65], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81, 84] };
const calmBox = CALM ? 0 : 1;

/* ───────── Checking old saves, so nothing can break ───────── */
function fixLook(l) {
  const out = { animal: MODELS.some(m => m.id === (l && l.animal)) ? l.animal : 'cat', fur: clamp(Math.floor(+(l && l.fur)) || 0, 0, 3), wear: {} };
  for (const s of PARTS) { const w = l && l.wear && l.wear[s], o = w && itemOf(w.id); if (!o || o.slot !== s) continue; out.wear[s] = { id: o.id, c: COLORS[w.c] ? +w.c : o.c, p: PATTERNS.some(p => p.id === w.p) || isOwn(w.p) && /^my:[0-9a-g]{144}$/.test(w.p) ? w.p : 'plain' }; }
  if (out.wear.full) { delete out.wear.top; delete out.wear.bottom; } return out;
}
function cleanSave() {
  const d = D(), list = v => Array.isArray(v) ? v : []; if (!d.best || typeof d.best !== 'object') d.best = {};
  d.coins = Number.isFinite(d.coins) ? Math.max(0, Math.floor(d.coins)) : 30; d.own = list(d.own).filter(id => itemOf(id) || MODELS.some(m => 'm:' + m.id === id)); d.show = clamp(Math.floor(+d.show) || 0, 0, THEMES.length); d.stars = d.stars && typeof d.stars === 'object' && !Array.isArray(d.stars) ? d.stars : {};
  d.last = list(d.last); d.pats = [0, 1, 2].map(i => /^my:[0-9a-g]{144}$/.test(list(d.pats)[i]) ? d.pats[i] : null); d.book = list(d.book).filter(b => b && b.look).slice(0, 30).map(b => ({ look: fixLook(b.look), t: String(b.t || '').slice(0, 24), s: +b.s || 0 }));
  d.look = d.look ? fixLook(d.look) : copy(START); if (!hasModel(modelOf(d.look.animal))) d.look.animal = 'cat'; for (const s in d.look.wear) if (!has(itemOf(d.look.wear[s].id))) delete d.look.wear[s]; if (!dressed(d.look)) Object.assign(d.look.wear, copy(START.wear));
}

/* ───────── Writing on the screen ───────── */
const wrap = (s, n) => { const out = ['']; for (const w of s.split(' ')) { const l = out[out.length - 1]; if ((l + ' ' + w).trim().length > n) out.push(w); else out[out.length - 1] = (l + ' ' + w).trim(); } return out; };
function plain(s, x, y, color = '#3a1f44', align = 'left', size = 8) { G.font = size + "px 'Press Start 2P', monospace"; G.textAlign = align; G.textBaseline = 'middle'; G.fillStyle = color; G.fillText(s, Math.round(x), Math.round(y)); }
function panel(x, y, w, h, fill = '#fff6ec', edge = '#a0527c') { box(x + 1, y, w - 2, h, edge); box(x, y + 1, w, h - 2, edge); box(x + 2, y + 2, w - 4, h - 4, fill); }
// Draws a picture inside a box, shrinking it softly if it is too big
function fitPic(c, x, y, w, h, a = 1) { const s = Math.min(1, w / c.width, h / c.height), W1 = Math.round(c.width * s), H1 = Math.round(c.height * s); G.save(); G.globalAlpha = a; G.imageSmoothingEnabled = s < 1; G.imageSmoothingQuality = 'high'; G.drawImage(c, Math.round(x + (w - W1) / 2), Math.round(y + (h - H1) / 2), W1, H1); G.restore(); }
function patternTile(c, p, w, h) { return art('pt' + c + p, w, h, q => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) q.dot(x, y, clothColor(c, p, x, y)); }); }
const model = (look, x, y, pose, mood, o = {}) => { if (!o.noShadow) new Px(G).flat(x, y + 1, 26, 4, '#1a0a2455'); G.drawImage(drawModel(look, pose, mood), Math.round(x - CX), Math.round(y - GROUND)); };

const game = {
  id: 'fashion-paws', title: 'Fashion Paws', about: 'Dress up animal models, match the theme, and win over three very funny judges!',
  how: 'Tap clothes to put them on, then tap Show time. On a keyboard, use the arrow keys and Space, and 1 to 6 to change drawers.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Dress your model to match the theme and get enough points from three judges.'],
    ['Controls', 'Tap clothes to put them on, then tap Show time. Keys: arrows, Space, and 1 to 6 for the drawers.'],
    ['The judges', 'The owl likes the right theme. The flamingo likes the right colors. The frog likes a full look with patterns.'],
    ['Coins', 'Shows earn coins, and new clothes cost coins.'],
    ['Good to know', 'Speed Show is four quick themes against the clock. Dress-up Time has no judges at all.'],
  ],
  colors: { deep: '#2a1234', panel: '#43204e', line: '#8a4a84', accent: '#ffc4e0', text: '#fff2fa', soft: '#dcb8d8' },
  music: SONG,
  modes: [{ id: 'tour', label: 'Fashion Tour', get note() { const n = D().show || 0; return n >= THEMES.length ? 'Encore shows' : 'Show ' + (n + 1) + ' of ' + THEMES.length; } }, { id: 'speed', label: 'Speed Show', note: 'Be quick' }, { id: 'free', label: 'Dress-up Time', note: 'No judges' }],
  menu: [{ label: 'Show list', go: () => showList() }, { label: 'Models', go: () => modelsPage() }, { label: 'Lookbook', go: () => bookPage() }, { label: 'Pattern maker', go: () => patternPage() }],
  bestText: (b, id) => id === 'speed' ? b + ' points' : id === 'free' ? '' : b + ' shows won',
  icon(p) { sky(p, ['#ff9ac6', '#8a4ab8'], 0, 42, 42); for (const x of [6, 36]) p.poly([[x - 1, 0], [x + 2, 0], [x + 14 * (x < 20 ? 1 : -1) + 6, 42], [x + 14 * (x < 20 ? 1 : -1) - 10, 42]], '#ffffff28'); const c = drawModel({ animal: 'cat', fur: 0, wear: { hat: { id: 'crown', c: 15, p: 'plain' }, face: { id: 'shades', c: 1, p: 'plain' }, full: { id: 'suit', c: 13, p: 'plain' }, neck: { id: 'bowtie', c: 4, p: 'plain' } } }); p.g.imageSmoothingEnabled = true; p.g.imageSmoothingQuality = 'high'; p.g.drawImage(c, 33, 33, 58, 58, -1, 1, 44, 44); },

  /* ───────── Starting ───────── */
  init(mode) {
    if (!this.ready) { this.ready = true; cleanSave(); }
    Sound.song = SONG; const playing = this.pickShow != null; let n = playing ? this.pickShow : D().show; this.pickShow = null;
    S = { mode, ph: 'dress', look: copy(D().look), tab: 'hat', page: 0, sel: 'top', ink: 'color', focus: null, tint: {}, t: 0, hop: 0, n, bank: 0, tip: '', tipT: 0, order: [...THEMES].sort(() => Math.random() - .5), round: 0, points: 0 };
    if (mode === 'tour') { S.th = n < THEMES.length ? THEMES[n] : pick(THEMES); S.need = NEED[n] || 24; S.stars = n < 3; if (FINALS.includes(n)) { S.rival = rivalFor(S.th, S.need - 1, S.look.animal, seeded(n * 31 + 7)); S.need = S.rival.total + 1; } }
    else if (mode === 'speed') { S.th = S.order[0]; S.time = SPEED_TIME; S.stars = true; } else { S.th = pick(THEMES); S.stars = false; }
    S.intro = mode === 'tour'; S.guide = mode === 'tour' && !D().show && !Object.keys(D().stars || {}).length; S.sel = this.firstWorn(); S.cast = [0, 1, 2].map(i => { const th = S.order[i]; return rivalFor(th, 30, MODELS[(i * 3 + rand(3)) % 8].id, Math.random).look; });
  },
  firstWorn() { return PARTS.find(s => S.look.wear[s]) || 'hat'; },
  stats() { const c = ['coin', (D().coins || 0) + ' coins']; return S.mode === 'tour' ? [c, ['star', S.n < THEMES.length ? 'Show ' + (S.n + 1) + ' of ' + THEMES.length : 'Encore show']] : S.mode === 'speed' ? [c, ['clock', S.ph === 'dress' ? Math.ceil(S.time) + ' seconds' : 'Round ' + Math.min(SPEED_ROUNDS, S.round + 1)], ['star', S.points + ' points']] : [c, ['heart', 'Just for fun']]; },
  tell(s, t = 2.6) { S.tip = s; S.tipT = t; },

  /* ───────── Where everything is on the screen ───────── */
  at() {
    return tall() ? { room: [0, 0, 270, 197], model: [72, 191], card: [147, 3, 121, 84], tools: i => [148 + i % 3 * 41, 91 + (i / 3 | 0) * 33, 38, 31], show: [147, 158, 121, 36], tabs: i => [i * 45, 198, 45, 32], grid: i => [1 + i % 5 * 54, 232 + (i / 5 | 0) * 46, 52, 44], info: [135, 379, 266], ink: i => [0, 387 + i * 31, 30, 30], cell: i => [30 + i % 8 * 30, 387 + (i / 8 | 0) * 31, 30, 30], floor: 128 }
      : { room: [0, 0, 176, 270], model: [88, 230], card: [3, 3, 170, 58], tools: i => [i < 3 ? 3 : 141, 76 + i % 3 * 36, 32, 32], show: [26, 235, 124, 32], tabs: i => [178 + i * 50, 2, 49, 32], grid: i => [179 + i % 5 * 60, 37 + (i / 5 | 0) * 52, 58, 50], info: [329, 200, 298], ink: i => [178, 208 + i * 31, 44, 30], cell: i => [226 + i % 8 * 31, 208 + (i / 8 | 0) * 31, 30, 30], floor: 176 };
  },
  items() { return ITEMS.filter(o => tabOf(o.slot) === S.tab).sort((a, b) => a.cost - b.cost); },
  // Every button on the screen. Tapping and the arrow keys both use this list.
  zones() {
    if (S.zoneKey === [S.tab, S.page, S.ink, W].join()) return S.zones; const A = this.at(), z = [], put = (r, id, go, x = {}) => z.push({ x: r[0], y: r[1], w: r[2], h: r[3], id, go, ...x });
    Object.keys(SLOTS).forEach((k, i) => put(A.tabs(i), 'tab' + k, () => this.openTab(k), { say: SLOTS[k] }));
    const list = this.items(), per = list.length > 14 ? 13 : 14; S.pages = Math.ceil(list.length / per); put(A.grid(0), 'none', () => this.takeOff(), { say: 'Take off' });
    list.slice(S.page * per, S.page * per + per).forEach((o, i) => put(A.grid(i + 1), o.id, () => this.tapItem(o), { item: o })); if (S.pages > 1) put(A.grid(14), 'more', () => { S.page = (S.page + 1) % S.pages; Sound.fx('click'); }, { say: 'More clothes' });
    ['color', 'pattern'].forEach((k, i) => put(A.ink(i), 'ink' + k, () => { S.ink = k; Sound.fx('click'); }, { say: k === 'color' ? 'Colors' : 'Patterns' }));
    for (let i = 0; i < 16; i++) if (S.ink === 'color') put(A.cell(i), 'cell' + i, () => this.dye(i), { color: i, say: cap1(COLORS[i][0]) }); else if (i < 12) put(A.cell(i), 'cell' + i, () => this.print(PATTERNS[i].id), { pat: PATTERNS[i].id, say: PATTERNS[i].name }); else if (i < 15) put(A.cell(i), 'cell' + i, () => D().pats[i - 12] ? this.print(D().pats[i - 12]) : patternPage(i - 12), { own: i - 12, say: 'My pattern ' + (i - 11) }); else put(A.cell(i), 'cell' + i, () => patternPage(), { icon: 'pencil', say: 'Draw a pattern' });
    [['hint', 'Ask the owl', () => this.askOwl()], ['dice', 'Surprise me', () => this.surprise()], ['wash', 'Start over', () => { this.look(copy(START), true); this.tell('Fresh start!'); }], ['hanger', 'Models', () => modelsPage()], ['camera', 'Save this look', () => this.photo()], ['book', 'Lookbook', () => bookPage()]].forEach(([k, say, go], i) => put(A.tools(i), k, go, { icon: k, say, tool: 1 }));
    put(A.show, 'show', () => this.showTime(), { say: 'Show time' }); S.zoneKey = [S.tab, S.page, S.ink, W].join(); return S.zones = z;
  },

  /* ───────── Getting dressed ───────── */
  openTab(k) { S.tab = k; S.page = 0; Sound.fx('click'); const on = k === 'extra' ? SPOTS.find(s => S.look.wear[s]) : S.look.wear[k] && k; if (on) S.sel = on; },
  unpaid() { return piecesOf(S.look).filter(p => !has(p.o)); },
  save() { const l = copy(S.look); for (const s in l.wear) if (!has(itemOf(l.wear[s].id))) delete l.wear[s]; D().look = l; Kit.put(); },
  look(l, loud) { S.look = fixLook(l); S.sel = this.firstWorn(); S.hop = 1; if (loud) snd.cloth(); this.save(); },
  tapItem(o) {
    const w = S.look.wear, s = o.slot, old = w[s];
    if (old && old.id === o.id) { if (S.sel === s && SPOTS.includes(s)) { delete w[s]; snd.cloth(); S.sel = this.firstWorn(); this.save(); return; } S.sel = s; Sound.fx('click'); return; }
    const t = S.tint[o.id] || { c: o.c, p: 'plain' }; w[s] = { id: o.id, c: t.c, p: t.p }; S.sel = s; S.hop = 1; snd[s === 'top' || s === 'full' ? 'zip' : 'cloth']();
    if (s === 'full') { if (w.top) S.oldTop = w.top; if (w.bottom) S.oldBottom = w.bottom; delete w.top; delete w.bottom; }
    if ((s === 'top' || s === 'bottom') && w.full) { delete w.full; if (s === 'top' && !w.bottom) w.bottom = S.oldBottom || { id: 'shorts', c: 12, p: 'plain' }; if (s === 'bottom' && !w.top) w.top = S.oldTop || { id: 'tee', c: 0, p: 'plain' }; }
    if (!has(o)) this.tell(`Trying on: ${o.cost} coins`); this.save(); Kit.burst(this.at().model[0], this.at().model[1] - 90, 10, ['#ffe07a', '#ffb0d8', '#fff'], { v: 70, g: 60 });
  },
  takeOff() { const w = S.look.wear, list = S.tab === 'extra' ? SPOTS : [S.tab]; if (!list.some(s => w[s])) return Sound.fx('click'); for (const s of list) delete w[s]; snd.cloth(); S.sel = this.firstWorn(); this.save(); },
  dye(c) { const w = S.look.wear[S.sel]; if (!w) return this.tell('Put something on first'); w.c = c; this.keepTint(w); snd.dye(); this.save(); },
  print(p) { const w = S.look.wear[S.sel]; if (!w) return this.tell('Put something on first'); w.p = p; this.keepTint(w); snd.dye(); this.save(); },
  keepTint(w) { S.tint[w.id] = { c: w.c, p: w.p }; },
  askOwl() { if (S.mode === 'free') return this.tell('Wear anything you like!'); if (S.stars) return this.tell('Stars show what fits!'); if (D().coins < 5) return this.tell('A hint costs 5 coins'); coins(-5); S.stars = true; snd.owl(); this.tell('Stars show what fits!', 4); },
  surprise() {
    const w = {}, full = Math.random() < .45, mine = s => ITEMS.filter(o => o.slot === s && has(o)); for (const s of ['hat', ...(full ? ['full'] : ['top', 'bottom']), 'shoes', pick(SPOTS)]) { const o = pick(mine(s).length ? mine(s) : [itemOf('scarf')]); w[o.slot] = { id: o.id, c: Math.random() < .5 ? o.c : rand(16), p: Math.random() < .55 ? 'plain' : pick(PATTERNS).id }; }
    this.look({ ...S.look, wear: w }); Sound.fx('flip'); this.tell('Ta-da!');
  },
  photo() {
    if (this.unpaid().length) return this.tell('Buy those clothes first'); if (!saveLook(S.look, S.mode === 'free' ? 'My own style' : S.th.name, 0)) return; snd.snap(); if (!CALM) S.flash = .25; this.tell('Saved in your lookbook!');
  },
  showTime() {
    const buy = this.unpaid(), sum = buy.reduce((a, p) => a + p.o.cost, 0);
    if (buy.length) {
      if (D().coins < sum) { for (const p of buy) delete S.look.wear[p.slot]; Sound.fx('bad'); this.tell(`You need ${sum - D().coins} more coins`, 3.4); S.sel = this.firstWorn(); if (!S.look.wear.full) { S.look.wear.top = S.look.wear.top || { id: 'tee', c: 0, p: 'plain' }; S.look.wear.bottom = S.look.wear.bottom || { id: 'shorts', c: 12, p: 'plain' }; } this.save(); return; }
      D().own = [...(D().own || []), ...buy.map(p => p.o.id)]; coins(-sum); Sound.fx('buy'); Kit.burst(this.at().model[0], this.at().model[1] - 80, 24, ['#ffd84f', '#fff6c8', '#ff9ec0'], { v: 90 }); this.tell('It\'s yours!'); this.save(); return;
    }
    if (!dressed(S.look)) { Sound.fx('bad'); return this.tell('Put on an outfit first'); }
    this.walk();
  },
  walk() { Object.assign(S, { ph: 'walk', t: 0, p: 0, spot: 0, ring: null, posing: 0, bank: 0, poses: 0, tipT: 0, guide: S.guide }); Sound.song = WALK_SONG; Sound.fx('good'); snd.clap(); },

  /* ───────── Taps and keys ───────── */
  tap(x, y) { if (S.ph !== 'dress') return; const z = this.zones().find(z => x >= z.x && x < z.x + z.w && y >= z.y && y < z.y + z.h); if (z) { S.focus = null; z.go(); } else { const [mx, my] = this.at().model; if (Math.abs(x - mx) < 34 && y < my && y > my - 150) { S.hop = 1; S.mood = 1; Sound.fx(S.look.animal === 'cat' ? 'meow' : ['wolf', 'fox'].includes(S.look.animal) ? 'yip' : 'jump'); } } },
  act(finger) {
    if (S.ph === 'walk') return this.pose(); if (S.ph === 'judge') return this.skip(); if (finger || S.ph !== 'dress') return;
    const z = this.zones().find(z => z.id === S.focus); if (z) z.go(); else S.focus = 'tab' + S.tab;
  },
  key(k) {
    if (S.ph !== 'dress') return; if (k >= '1' && k <= '6') { this.openTab(Object.keys(SLOTS)[k - 1]); S.focus = 'tab' + S.tab; return; }
    if (!DIR[k]) return; const zs = this.zones(), now = zs.find(z => z.id === S.focus); if (!now) { S.focus = 'tab' + S.tab; return Sound.fx('click'); }
    const [dx, dy] = DIR[k], cx = now.x + now.w / 2, cy = now.y + now.h / 2; let best = null, bd = 1e9; for (const z of zs) { const a = z.x + z.w / 2 - cx, b = z.y + z.h / 2 - cy, f = a * dx + b * dy, side = Math.abs(a * dy) + Math.abs(b * dx); if (z === now || f < 5) continue; const d = f + side * 2.2; if (d < bd) { bd = d; best = z; } } if (best) { S.focus = best.id; Sound.fx('click'); }
  },

  /* ───────── The runway: tap when the ring meets the circle ───────── */
  pose() {
    if (!S.ring || S.ring.hit != null) return; const d = Math.abs(S.ring.t - .95); S.ring.hit = d < .13 ? 2 : d < .3 ? 1 : 0; S.posing = .75; S.poses += S.ring.hit; const [x, y] = this.walkAt(); S.pose = pick(['hip', 'cheer', 'wave', 'both']);
    const n = S.mode === 'free' ? 0 : [0, 1, 3][S.ring.hit]; S.bank += n; if (n) coins(n); Kit.float(x, y - 150, ['Too soon!', 'Nice pose!', 'Perfect pose!'][S.ring.hit] + (n ? ' +' + n : ''), S.ring.hit ? '#ffe66d' : '#ffc0d0');
    if (S.ring.hit) { snd.snap(); snd.clap(); Kit.burst(x, y - 90, 12 + S.ring.hit * 12, ['#ffe07a', '#fff', '#ff9ac6', '#8fe0f8'], { v: 110, up: 20 }); if (S.ring.hit === 2) Sound.fx('perfect', S.spot * 2); } else Sound.fx('bad'); S.ring.t = 9;
  },
  walkAt() { const u = 1 - (1 - S.p) ** 1.3, [a, b] = tall() ? [262, 408] : [184, 256]; return [W / 2 + Math.sin(S.p * 9) * 5, lerp(a, b, u)]; },
  stepWalk(dt) {
    const spots = S.mode === 'speed' ? [1] : [.34, .67, 1], fast = S.mode === 'speed' ? 1.9 : 1;
    if (S.posing > 0) { S.posing -= dt; if (S.posing <= 0) { S.ring = null; S.spot++; } return; }
    if (S.ring) { S.ring.t += dt; if (S.ring.t > 1.35) { S.ring.hit = S.ring.hit ?? 0; S.pose = 'hip'; S.posing = .5; snd.snap(); } return; }
    if (S.spot >= spots.length) { S.t += dt; if (S.t > .3) { if (S.mode === 'free') { S.ph = 'dress'; Sound.song = SONG; S.th = pick(THEMES); this.tell('What a star!'); } else this.startJudges(); } return; }
    const was = Math.floor(S.p * 14); S.p = Math.min(spots[S.spot], S.p + dt * .2 * fast); if (Math.floor(S.p * 14) !== was) snd.step(); S.t = 0; if (S.p >= spots[S.spot]) { S.ring = { t: 0 }; Sound.fx('click'); }
  },

  /* ───────── The judges talk, one at a time ───────── */
  startJudges() { S.marks = judge(S.look, S.th, D().last); S.total = totalOf(S.marks); S.ph = 'judge'; S.j = -1; S.jt = 0; Sound.song = SONG; Kit.parts = []; },
  nextJudge() { S.j++; S.jt = 0; S.shown = false; if (S.j < 3) snd[JUDGES[S.j].id](); else { const win = S.mode === 'speed' || S.total >= S.need; Sound.fx(win ? 'win' : 'lose'); if (win) { snd.clap(); for (let i = 0; i < 5; i++) Kit.burst(W * (i + .5) / 5, 20, 14, ['#ff6f96', '#ffd84f', '#7fd8f8', '#b48af0', '#8fe08a'], { v: 90, life: 2, g: 70 }); } } },
  skip() { if (S.j >= 3) { if (S.jt > .6) this.finishShow(); } else if (S.j >= 0) { if (S.shown) this.nextJudge(); else S.jt = Math.max(S.jt, 1.2); } },
  stepJudge(dt) { S.jt += dt; if (S.j < 0) { if (S.jt > .9) this.nextJudge(); } else if (S.j < 3) { if (!S.shown && S.jt > 1.2) { S.shown = true; snd.paddle(S.marks[S.j].s); } if (S.jt > 6.4) this.nextJudge(); } else if (S.jt > 3) this.finishShow(); },
  finishShow() {
    if (S.ph !== 'judge') return; S.ph = 'done'; D().last = piecesOf(S.look).map(p => p.o.id);
    if (S.mode === 'speed') { S.points += S.total; Kit.score = S.points; coins(Math.floor(S.total / 3)); S.bank += Math.floor(S.total / 3); S.earned = (S.earned || 0) + S.bank; if (++S.round >= SPEED_ROUNDS) { Kit.over('What a quick change!', S.points >= 80); return; } S.th = S.order[S.round]; S.time = SPEED_TIME; S.ph = 'dress'; S.focus = null; this.tell('Next theme!', 3); return; }
    const win = S.total >= S.need, st = !win ? 0 : S.total >= 27 ? 3 : S.total >= Math.min(26, S.need + 3) ? 2 : 1, old = +D().stars[S.th.id] || 0; let pay = Math.floor(S.total / 2); if (win && S.n === D().show) { pay += 12; if (S.n < THEMES.length) D().show = S.n + 1; } pay += Math.max(0, st - old) * 4; D().stars[S.th.id] = Math.max(old, st); D().best.tour = Math.max(D().best.tour || 0, D().show); coins(pay); resultPage(win, st, pay);
  },
  result: () => S.points, overNote: () => `You earned ${S.earned || 0} coins. Spend them on new clothes in the closet!`,

  step(dt) {
    if (S.intro) { S.intro = false; introPage(); return; }
    S.hop = Math.max(0, S.hop - dt * 3); S.mood = Math.max(0, (S.mood || 0) - dt); S.tipT = Math.max(0, S.tipT - dt); S.flash = Math.max(0, (S.flash || 0) - dt);
    if (S.ph === 'walk') this.stepWalk(dt); else if (S.ph === 'judge') this.stepJudge(dt);
    else if (S.ph === 'dress' && S.mode === 'speed') { const a = Math.ceil(S.time); S.time -= dt; if (S.time < 6 && Math.ceil(S.time) !== a) Sound.fx('key'); if (S.time <= 0) { for (const p of this.unpaid()) delete S.look.wear[p.slot]; if (!S.look.wear.full) { S.look.wear.top = S.look.wear.top || { id: 'tee', c: 0, p: 'plain' }; S.look.wear.bottom = S.look.wear.bottom || { id: 'shorts', c: 12, p: 'plain' }; } this.walk(); } }
  },

  /* ───────── Painting the screen ───────── */
  draw() {
    if (Kit.state === 'title') return this.drawTitle(); if (S.ph === 'walk') this.drawWalk(); else if (S.ph === 'judge' || S.ph === 'done') this.drawJudges(); else this.drawCloset();
    if (Kit.state === 'popup' || Kit.state === 'paused' || S.ph === 'done' && Kit.state === 'over') box(0, 0, W, H, '#2a1234c0');   // dim the game behind pages
    if (S.flash > 0) { G.globalAlpha = S.flash; box(0, 0, W, H, '#fff'); G.globalAlpha = 1; }
  },
  curtains(h, wide) {                            // red velvet on both sides and a gold trim on top
    G.drawImage(art('curtain' + h + wide, W, h, p => { const c = shades('#b03468'); for (const s of [0, 1]) for (let x = 0; x < wide; x++) { const X = s ? W - 1 - x : x, k = [2, 3, 2, 1, 1, 0, 1, 2][Math.floor(x / 2.2) % 8]; p.rect(X, 0, 1, h - (x > wide - 5 ? 4 : 0), c[k]); } for (const s of [0, 1]) p.rect(s ? W - wide : 0, h * .62, wide, 4, '#ffd87a'); for (let x = 0; x < W; x++) { const q = x % 34 / 34, d = Math.sin(q * Math.PI) * 9 + 9; p.rect(x, 0, 1, d, c[q < .15 || q > .85 ? 1 : q < .5 ? 3 : 2]); p.rect(x, d, 1, 2, '#ffd87a'); } }), 0, 0);
  },
  runway(th, floor, move = 0) {
    G.drawImage(setArt(th, W, floor), 0, 0); this.curtains(floor, tall() ? 16 : 40);
    G.drawImage(art('floor' + th.id + floor, W, H - floor, p => { const h = H - floor; p.rect(0, 0, W, h, '#3a1c48'); for (let y = 0; y < h; y += 1) if (y % 12 === 0) p.rect(0, y, W, 1, '#4c2a5c'); p.rect(0, 0, W, 3, '#ffd87a'); const a = tall() ? 58 : 64, b = tall() ? 112 : 128, q = shades(th.floor); p.poly([[W / 2 - a, 3], [W / 2 + a, 3], [W / 2 + b, h], [W / 2 - b, h]], q[1]); p.poly([[W / 2 - a + 6, 3], [W / 2 + a - 6, 3], [W / 2 + b - 12, h], [W / 2 - b + 12, h]], q[2]); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const u = i / 8, y = 6 + u * (h - 12); p.ball(W / 2 + s * (lerp(a, b, u) - 2), y, 2.5, 2.5, '#ffe9a0', 1); } }), 0, floor);
    for (let i = 0; i < 9; i++) { const u = i / 8, y = floor + 6 + u * (H - floor - 12), on = (i + Math.floor(T * 3 * calmBox)) % 3 === 0; if (on) for (const s of [-1, 1]) glow(W / 2 + s * (lerp(tall() ? 58 : 64, tall() ? 112 : 128, u) - 2), y, 9, '#ffe07a', .5); }
  },
  crowd() {                                      // the audience, seen from behind
    const L = [['cat', '#8f97b5'], ['bunny', '#f0e8e0'], ['fox', '#e8803c'], ['bear', '#a87350'], ['wolf', '#b8c4dc'], ['deer', '#c08a5a']], n = tall() ? 2 : 4; for (const s of [0, 1]) for (let i = 0; i < n; i++) { const [a, f] = L[(i + s * 3) % 6], x = tall() ? 14 + i * 26 : 18 + i * 28, y = H - 8 - i % 2 * 5 - Math.abs(Math.sin(T * 5 + i * 1.7 + s)) * 3 * calmBox; spr(mini({ animal: a, fur: f }, 'back'), s ? W - x : x, y); }
  },
  drawTitle() {
    const f = tall() ? 250 : 176; this.runway(S.order[3], f); const y = tall() ? 420 : 262, xs = tall() ? [48, 135, 222] : [70, 240, 410]; S.cast.forEach((l, i) => model(l, xs[i], y - (i === 1 ? 0 : 6), Math.floor(T / 1.6 + i) % 3 ? 'stand' : ['wave', 'cheer', 'hip'][i], Math.floor(T / 1.6 + i) % 3 ? '' : 'happy'));
  },
  drawWalk() {
    const f = tall() ? 236 : 168, [x, y] = this.walkAt(), mood = S.posing > 0 ? 'happy' : T % 3.5 < .15 ? 'blink' : ''; this.runway(S.th, f);
    const beam = CALM ? .1 : .13 + Math.sin(T * 2) * .02; G.save(); G.globalAlpha = beam; G.fillStyle = '#fff6d8'; for (const s of [-1, 1]) { G.beginPath(); G.moveTo(W / 2 + s * W * .36, 0); G.lineTo(x + 34, y); G.lineTo(x - 34, y); G.fill(); } G.restore();
    const still = S.ring || S.spot >= 3 || S.p <= 0, fr = Math.floor(S.p * 28) % 4; model(S.look, x, y - (still ? 0 : fr % 2), S.posing > 0 ? S.pose : still ? 'stand' : 'walk' + fr, mood); this.crowd();
    label(S.th.name, W / 2, 26, '#fff2c8');
    if (S.ring && S.ring.t < 2) { const cy = y - 58, u = clamp(S.ring.t / .95, 0, 1.4), r = Math.max(14, lerp(66, 26, u)), near = Math.abs(S.ring.t - .95) < .13, ring = (r, c, w) => { G.strokeStyle = c; G.lineWidth = w; G.beginPath(); G.arc(Math.round(x), Math.round(cy), r, 0, TAU); G.stroke(); }; ring(26, '#2a1234', 5); ring(26, near ? '#8fff9a' : '#ffffff', 3); ring(r, '#2a1234', 4); ring(r, '#ffe066', 2); label(near ? 'Now!' : 'Wait...', x, Math.min(H - 10, y + 14), near ? '#a8ffb0' : '#fff'); }
    if (S.spot === 0 && !S.posing) label(S.ring ? 'Tap when the rings meet!' : 'Here you come!', W / 2, 40, '#fff');
  },
  drawJudges() {
    const t = tall(), f = t ? 236 : 176; this.runway(S.th, f); const mx = t ? 135 : 92, my = t ? 238 : 240, sc = S.j >= 3 ? S.total >= S.need || S.mode === 'speed' : null; if (!t) this.crowd();
    model(S.look, mx, my - (sc ? Math.abs(Math.sin(T * 6)) * 5 * calmBox : 0), sc ? 'cheer' : sc === false ? 'stand' : 'stand', sc ? 'happy' : T % 4 < .15 ? 'blink' : '');
    const xs = t ? [45, 135, 225] : [228, 326, 424], by = t ? 400 : 204, wide = t ? W : 306, dx = t ? 0 : 174;
    JUDGES.forEach((j, i) => { const m = S.marks[i], shown = i < S.j || i === S.j && S.shown, mood = shown ? m.s >= 7 ? 'happy' : m.s <= 4 ? 'sad' : '' : '', hop = i === S.j ? Math.abs(Math.sin(S.jt * 9)) * (S.jt < 1.2 ? 4 : 0) * calmBox : 0; if (i === S.j) glow(xs[i], by - 40, 56, '#ffe9b0', .35); G.drawImage(judgeArt(j.id, mood), xs[i] - 48, by - 88 - hop); });
    G.drawImage(art('desk', wide, H - by, p => { p.rect(0, 0, wide, H, '#7a3a68').rect(0, 0, wide, 4, '#ffc4e0').rect(0, 4, wide, 2, '#4c2048'); for (let x = 10; x < wide; x += 24) p.rect(x, 10, 2, H, '#6a2f5a'); }), dx, by);
    JUDGES.forEach((j, i) => { const on = i < S.j || i === S.j && S.shown; if (!on) return; const m = S.marks[i], x = xs[i], y = by + 23 - (i === S.j ? Math.max(0, 1.5 - S.jt) * 20 : 0); box(x - 2, y + 12, 5, 12, '#c08850'); G.drawImage(art('paddle' + (m.s >= 7 ? 2 : m.s <= 4 ? 0 : 1), 38, 32, p => p.ball(19, 16, 17, 14, ['#ff9ab0', '#ffe28a', '#a0e8a8'][m.s >= 7 ? 2 : m.s <= 4 ? 0 : 1], .6), true), x - 19, y - 16); plain(String(m.s), x + 1, y + 2, '#3a1f44', 'center', 16); });
    if (S.j >= 0 && S.j < 3) { const m = S.marks[S.j], w = t ? 262 : 298, n = t ? 31 : 35, X = t ? 4 : 178, lines = wrap(m.say, n), more = S.shown && m.tip ? wrap('Tip: ' + m.tip, n) : [], h = 24 + (lines.length + more.length) * 11 + (more.length ? 5 : 0), Y = t ? by - 92 - h : Math.max(4, by - 92 - h); panel(X, Y, w, h); const tx = xs[S.j]; for (let i = 0; i < 7; i++) box(tx - 7 + i, Y + h - 2 + i, 14 - i * 2, 1, '#fff6ec'); plain(JUDGES[S.j].name, X + 7, Y + 11, '#c03878'); lines.forEach((l, i) => plain(l, X + 7, Y + 24 + i * 11)); more.forEach((l, i) => plain(l, X + 7, Y + 29 + (lines.length + i) * 11, '#6a58a8')); }
    if (S.j < 0) label('The judges are thinking...', t ? W / 2 : 326, t ? 262 : 60, '#fff');
    if (S.j >= 3) { const X = t ? 135 : 326, Y = t ? 276 : 76, ok = S.mode === 'speed' || S.total >= S.need; panel(X - 92, Y - 26, 184, 54); plain(S.total + ' of 30', X, Y - 8, '#c03878', 'center', 16); plain(S.mode === 'speed' ? 'Good work!' : ok ? 'You did it!' : `You needed ${S.need}`, X, Y + 14, ok ? '#2f8a50' : '#8a4a6a', 'center'); }
  },
  drawCloset() {
    const A = this.at(), t = tall(), [rx, ry, rw, rh] = A.room, [mx, my] = A.model, buy = this.unpaid(), sum = buy.reduce((a, p) => a + p.o.cost, 0); box(0, 0, W, H, '#35183f');
    // the dressing room, with a big mirror
    G.drawImage(art('room', rw, rh, p => { const F = A.floor; for (let x = 0; x < rw; x++) p.rect(x, 0, 1, F, x % 22 < 11 ? '#f6b8d0' : '#f2abc8'); for (let y = 12; y < F; y += 24) for (let x = 5 + (y / 24 | 0) % 2 * 22; x < rw; x += 44) heartAt(p, x, y, 3, '#fbd0e0'); p.rect(0, F - 8, rw, 8, '#fff0f4').rect(0, F - 8, rw, 1, '#d88aac'); for (let y = F; y < rh; y++) p.rect(0, y, rw, 1, (y - F) % 14 === 13 ? '#a8705c' : '#c08a6c'); p.flat(mx, my - 2, 56, 11, '#8a4a90'); p.flat(mx, my - 2, 52, 9.4, '#b878c8'); p.flat(mx, my - 2, 44, 7.4, '#cc94d8'); const mt = my - 158, mw = 47; p.rect(mx - mw - 5, mt + 20, mw * 2 + 10, 130, '#c88a4a').flat(mx, mt + 22, mw + 5, 28, '#c88a4a'); p.rect(mx - mw, mt + 22, mw * 2, 124, '#cfe8f4').flat(mx, mt + 24, mw, 24, '#cfe8f4'); p.atop(() => { for (const x of [0, 26]) p.poly([[mx - 30 + x, mt + 130], [mx + 2 + x, mt + 14], [mx + 14 + x, mt + 14], [mx - 18 + x, mt + 130]], '#e4f4fb'); }); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.ball(mx + s * (mw + 2.5), mt + 34 + i * 24, 3.4, 3.4, '#fff0b0', 1); }), rx, ry);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) glow(mx + s * 49.5, my - 124 + i * 24, 9, '#ffe9a0', .28 + Math.sin(T * 2 + i) * .08);
    model(S.look, mx, my - Math.sin(S.hop * Math.PI) * 7 * calmBox, S.hop > .2 || S.mood ? 'cheer' : Math.floor(T * 1.2) % 2 ? 'breathe' : 'stand', S.hop > .1 || S.mood ? 'happy' : T % 3.7 < .15 ? 'blink' : '');
    // the theme card
    { const [x, y, w, h] = A.card; panel(x, y, w, h); if (S.mode === 'free') { plain('Dress-up', x + 8, y + 13, '#c03878'); wrap('Wear anything you like!', t ? 13 : 19).forEach((l, i) => plain(l, x + 8, y + 28 + i * 11)); } else { plain(S.th.name, x + 8, y + 12, '#c03878'); const cs = S.th.colors; plain('Colors:', x + 8, y + 27, '#7a5a80'); cs.forEach((c, i) => { const X = t ? x + 9 + i * 21 : x + 68 + i * 19, Y = t ? y + 35 : y + 20; box(X, Y, 16, 14, '#3a1f44'); box(X + 1, Y + 1, 14, 12, hue(c)); }); if (S.mode === 'speed') { const v = clamp(S.time / SPEED_TIME, 0, 1); box(x + 8, y + h - 18, w - 16, 10, '#3a1f44'); box(x + 9, y + h - 17, (w - 18) * v, 8, v > .4 ? '#6fcf8c' : v > .15 ? '#ffc84a' : '#ff6f8f'); } else plain((S.rival ? 'Beat ' : 'Goal: ') + (S.rival ? S.need - 1 : S.need + (t ? '' : ' points')), x + 8, y + h - 13, '#3a1f44'); } }
    const zs = this.zones(), pulse = Math.sin(T * 6) * 2 * calmBox, F = zs.find(z => z.id === S.focus), cur = S.look.wear[S.sel];
    for (const z of zs) {
      const { x, y, w, h } = z;
      if (z.id.startsWith('tab')) { const k = z.id.slice(3), on = S.tab === k; box(x, y, w - 1, h, on ? '#ffd9ea' : '#6a3872'); box(x + 1, y + 1, w - 3, h - 2, on ? '#fff2f8' : '#552a60'); fitPic(thumb({ hat: 'cap', top: 'tee', bottom: 'jeans', full: 'sundress', shoes: 'sneakers', extra: 'shades' }[k], { hat: 4, top: 11, bottom: 12, full: 7, shoes: 4, extra: 1 }[k]), x + 4, y + 3, w - 9, h - 6, on ? 1 : .8); if ((k === 'extra' ? SPOTS : [k]).some(s => S.look.wear[s])) box(x + w - 8, y + 3, 4, 4, '#6fdc8c'); }
      else if (z.item || z.id === 'none' || z.id === 'more') {
        const o = z.item, worn = o ? S.look.wear[o.slot] && S.look.wear[o.slot].id === o.id : z.id === 'none' && !(S.tab === 'extra' ? SPOTS : [S.tab]).some(s => S.look.wear[s]); box(x, y, w, h, worn ? '#ff7ab4' : '#7a4a80'); box(x + 2, y + 2, w - 4, h - 4, worn ? '#fff6fa' : '#f0dcea');
        if (!o) { if (z.id === 'none') { for (let i = 0; i < 17; i++) box(x + w / 2 - 9 + i, y + h / 2 - 9 + i, 3, 3, '#d8a0bc'), box(x + w / 2 + 7 - i, y + h / 2 - 9 + i, 3, 3, '#d8a0bc'); } else { plain('More', x + w / 2 + 1, y + h / 2 - 7, '#8a4a84', 'center'); plain(S.page + 1 + '/' + S.pages, x + w / 2 + 1, y + h / 2 + 7, '#8a4a84', 'center'); } continue; }
        const tn = worn ? S.look.wear[o.slot] : S.tint[o.id] || { c: o.c, p: 'plain' }, mine = has(o); fitPic(thumb(o.id, tn.c, tn.p), x + 4, y + 4, w - 8, h - 8 - (mine ? 0 : 8), mine ? 1 : .72);
        if (!mine) { box(x + 2, y + h - 13, w - 4, 11, D().coins >= o.cost ? '#5a2c68' : '#8a7890'); box(x + w / 2 - 13, y + h - 11, 7, 7, '#ffcf4a'); box(x + w / 2 - 11, y + h - 9, 3, 3, '#d99527'); plain(String(o.cost), x + w / 2 - 3, y + h - 7, '#fff'); }
        if (S.stars && S.mode !== 'free') { const f = fits(o, S.th); if (f > .5) STAR(new Px(G), x + 9, y + 9, f === 1 ? 7 : 4.5, '#3a1f44'), STAR(new Px(G), x + 9, y + 9, f === 1 ? 5.4 : 3, f === 1 ? '#ffc82e' : '#f0e0a0'); }
      } else if (z.color != null || z.pat || z.own != null) {
        const on = cur && (z.color != null ? cur.c === z.color : z.pat ? cur.p === z.pat : D().pats[z.own] && cur.p === D().pats[z.own]); box(x, y, w - 1, h - 1, on ? '#ffffff' : '#241030'); const i = on ? 3 : 2;
        if (z.color != null) { box(x + i, y + i, w - 1 - i * 2, h - 1 - i * 2, hue(z.color)); box(x + i, y + i, w - 1 - i * 2, 3, shades(hue(z.color))[4]); if (S.mode !== 'free' && S.th.colors.includes(z.color)) STAR(new Px(G), x + w / 2 - .5, y + h / 2, 7, '#3a1f44'), STAR(new Px(G), x + w / 2 - .5, y + h / 2, 5, '#fff6d0'); }
        else { const p = z.pat || D().pats[z.own]; if (p) G.drawImage(patternTile(cur ? hue(cur.c) : '#ff9ac6', p, 24, 24), x + i, y + i, w - 1 - i * 2, h - 1 - i * 2); else { box(x + i, y + i, w - 1 - i * 2, h - 1 - i * 2, '#6a3872'); plain('+', x + w / 2 + 1, y + h / 2, '#ffc4e0', 'center', 16); } }
      } else if (z.id.startsWith('ink')) { const on = 'ink' + S.ink === z.id; box(x, y, w - 1, h - 1, on ? '#fff2f8' : '#6a3872'); box(x + 1, y + 1, w - 3, h - 3, on ? '#ffd9ea' : '#552a60'); spr(icon(z.id === 'inkcolor' ? 'paint' : 'cloth'), x + w / 2, y + h / 2); }
      else if (z.id === 'show') { const ready = !buy.length && dressed(S.look), c = buy.length ? D().coins >= sum ? '#ffd45e' : '#b8a0b8' : ready ? '#ff6fae' : '#b8a0b8'; box(x, y + 2, w, h - 1, '#3a1240'); box(x, y, w, h - 3, mix(c, '#3a1240', .3)); box(x + 2, y + 2, w - 4, h - 7, c); box(x + 2, y + 2, w - 4, 2, mix(c, '#ffffff', .5)); plain(buy.length ? 'Buy ' + sum : 'Show time!', x + w / 2 + (buy.length ? 8 : 1), y + h / 2 - 1, '#3a1240', 'center'); if (buy.length) G.drawImage(icon('coin'), x + w / 2 - 34, y + h / 2 - 13); }
      else { box(x, y + 1, w, h, '#3a124088'); box(x, y, w, h - 1, '#a0527c'); box(x + 2, y + 2, w - 4, h - 5, '#fff0f6'); spr(icon(z.icon), x + w / 2, y + h / 2 - 1); }
    }
    { const [x, y, w] = A.info, o = cur && itemOf(cur.id); let s = S.tipT > 0 ? S.tip : F && F.item ? '' : F && F.say ? F.say : ''; const q = F && F.item || o; if (!s && q) { let tags = q.tags.map(k => TAG[k]); do s = q.name + ': ' + tags.join(', '); while (s.length * 8 > w - 4 && tags.pop()); } label(s || 'Pick something to wear', x, y, S.tipT > 0 ? '#ffe66d' : '#ffe4f2'); }
    if (F) { G.strokeStyle = '#2a1234'; G.lineWidth = 4; G.strokeRect(F.x + .5, F.y + .5, F.w - 2, F.h - 2); G.strokeStyle = '#ffd93c'; G.lineWidth = 2; G.strokeRect(F.x + .5, F.y + .5, F.w - 2, F.h - 2); }
    if (S.guide && Kit.state === 'play') this.drawGuide(zs, pulse);
  },
  // The first show points at what to do next
  drawGuide(zs, pulse) {
    const w = S.look.wear, fit = s => w[s] && fits(itemOf(w[s].id), S.th) === 1; let id, say; if (this.unpaid().length) { id = 'show'; say = 'Buy it, or pick another'; } else if (!fit('hat')) { id = S.tab === 'hat' ? 'sunhat' : 'tabhat'; say = S.tab === 'hat' ? 'Tap a hat with a star' : 'Open the hats'; } else if (!w.full && !(fit('top') && fit('bottom'))) { id = S.tab === 'full' ? 'sundress' : 'tabfull'; say = S.tab === 'full' ? 'Stars fit the theme' : 'Now open whole outfits'; } else if (!w.shoes) { id = S.tab === 'shoes' ? 'sandals' : 'tabshoes'; say = S.tab === 'shoes' ? 'Pick some shoes' : 'Now open the shoes'; } else if (!SPOTS.some(s => w[s])) { id = S.tab === 'extra' ? zs.some(z => z.id === 'flowersbunch') ? 'flowersbunch' : 'more' : 'tabextra'; say = S.tab === 'extra' ? 'Pick something extra' : 'Now open the extras'; } else if (w[S.sel] && !S.th.colors.includes(w[S.sel].c)) { id = S.ink === 'color' ? 'cell' + S.th.colors[1] : 'inkcolor'; say = 'Pick a color with a star'; } else if (!piecesOf(S.look).some(p => p.p !== 'plain')) { id = S.ink === 'pattern' ? 'cell4' : 'inkpattern'; say = 'Add a pattern'; } else { id = 'show'; say = 'You look great! Go!'; }
    if (!S.tipT) { S.tip = say; } const z = zs.find(z => z.id === id); if (!z) return; const up = z.y < 40, x = z.x + z.w / 2, y = up ? z.y + z.h - 4 + pulse : z.y + 7 + pulse, d = up ? -1 : 1; for (const [r, c] of [[10, '#2a1234'], [7, '#ffe066']]) { G.fillStyle = c; G.beginPath(); G.moveTo(x, y + (r > 8 ? 3 * d : 0)); G.lineTo(x - r, y - d * (r + 5)); G.lineTo(x + r, y - d * (r + 5)); G.fill(); }
    const [ix, iy] = this.at().info; if (!S.tipT) { box(ix - this.at().info[2] / 2, iy - 7, this.at().info[2], 14, '#35183f'); label(say, ix, iy, '#ffe66d'); }
  },
};

/* ───────── Pages: they open on top of the game ───────── */
const crop = (look, pose = 'stand', mood = 'happy') => { const p = new Px(MW, MH - 4); p.g.drawImage(drawModel(look, pose, mood), 0, 0); return p.c; };
const btn = (text, go, cls = '', off = false) => el('button', { className: cls, disabled: off, onclick: () => { Sound.start(); go(); } }, text);
const starText = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const dots = cs => el('div', { className: 'row fp-dots' }, ...cs.map(c => { const s = el('span', {}, COLORS[c][0]); s.style.setProperty('--c', hue(c)); return s; }));
function saveLook(look, t, s) { const d = D(), k = JSON.stringify(look); d.book = d.book || []; if (d.book.some(b => JSON.stringify(b.look) === k)) { game.tell('Already in your lookbook'); return false; } if (d.book.length >= 30) { game.tell('Your lookbook is full'); return false; } d.book.unshift({ look: copy(look), t, s }); Kit.put(); return true; }
function introPage() {                           // the invitation before each show
  const th = S.th, r = S.rival; Kit.state = 'popup'; Kit.from = 'play'; const set = new Px(300, 96); set.g.drawImage(setArt(th, 300, 120), 0, -24); if (r) set.g.drawImage(drawModel(r.look, 'hip', 'happy'), 150 - CX, -20);
  Kit.menu(el('h1', {}, th.name), pic(set.c, 300), el('p', {}, th.text), dots(th.colors), el('p', {}, r ? `${r.name} is here too, and scored ${r.total} out of 30. Can you beat that?` : `Get ${S.need} out of 30 points from the judges.`),
    S.n === 0 ? el('p', { className: 'how' }, 'Professor Owl likes the right theme. The Fancy Flamingo likes the right colors. The Grumpy Frog likes a full look with patterns.') : null, btn('Let\'s get dressed!', () => { Sound.fx('click'); Kit.resume(); }, 'main'));
}
function resultPage(win, st, pay) {              // what each judge said, so you know what to change
  Kit.state = 'popup'; Kit.from = 'title'; const r = S.rival, mood = m => m.s >= 7 ? 'happy' : m.s <= 4 ? 'sad' : '', last = S.n >= THEMES.length - 1, saved = btn('Save to lookbook', () => { const ok = saveLook(S.look, S.th.name, S.total); snd.snap(); saved.textContent = ok ? 'Saved!' : S.tip; saved.disabled = true; });
  const next = win ? btn(S.n + 1 < THEMES.length ? 'Next show' : 'Encore show', () => { game.pickShow = Math.min(S.n + 1, THEMES.length); Kit.play('tour'); }, 'main') : btn('Try again', () => { game.pickShow = S.n; Kit.play('tour'); }, 'main');
  Kit.menu(el('h1', {}, win ? r ? `You beat ${r.name}!`.replace('The', 'the') : S.n === THEMES.length - 1 ? 'Star of the Royal Ball!' : 'The judges love it!' : 'So close!'),
    el('div', { className: 'fp-result' }, el('div', {}, pic(crop(S.look, win ? 'cheer' : 'stand', win ? 'happy' : ''), 186), el('p', { className: 'big' }, S.total + ' of 30'), el('p', { className: 'fp-stars' }, win ? starText(st) : 'You need ' + S.need), el('p', {}, `+${pay + S.bank} coins`)),
      el('div', { className: 'fp-marks' }, ...JUDGES.map((j, i) => el('div', { className: 'item' }, pic(judgeArt(j.id, mood(S.marks[i])), 72), el('div', {}, el('b', {}, `${j.name}: ${S.marks[i].s}`), S.marks[i].say, S.marks[i].tip ? el('i', {}, 'Tip: ' + S.marks[i].tip) : ''))))),
    el('div', { className: 'row' }, next, win ? btn('Do it again', () => { game.pickShow = S.n; Kit.play('tour'); }) : null, saved, btn('Back to title', () => Kit.toTitle())));
  if (win && last && D().show >= THEMES.length) Sound.fx('win');
}
function showList() {
  const n = D().show, back = () => { Sound.fx('click'); }; back();
  Kit.popup('Show list', [el('p', {}, 'Play any show you have reached. Can you get 3 stars on all of them?'), el('div', { className: 'list fp-list' }, ...THEMES.map((t, i) => { const open = i <= n, c = new Px(72, 54); c.g.drawImage(setArt(t, 300, 130), -114, -72); return el('div', { className: 'item' + (open ? '' : ' no') }, pic(open ? c.c : icon('lock'), open ? 72 : 44), el('div', {}, el('b', {}, open ? t.name : '???'), open ? starText(+D().stars[t.id] || 0) + (FINALS.includes(i) ? ' Rival!' : '') : 'Win show ' + i + ' first'), btn('Play', () => { game.pickShow = i; Kit.play('tour'); }, '', !open)); }))]);
}
function modelsPage() {
  const from = Kit.state === 'play' || Kit.state === 'popup' && Kit.from === 'play', now = from ? S.look : D().look, m = $('menu'), y = Kit.state === 'popup' ? m.scrollTop : 0; Sound.fx('click');
  const use = (id, fur) => { now.animal = id; now.fur = fur; if (from) game.save(); else { D().look = now; Kit.put(); } snd.cloth(); modelsPage(); };
  Kit.popup('Models', [el('p', {}, `You have ${D().coins} coins. Tap a fur color to pick it.`), el('div', { className: 'list' }, ...MODELS.map(o => {
    const own = hasModel(o), on = now.animal === o.id, fur = on ? now.fur : 0;
    return el('div', { className: 'item' }, pic(crop({ animal: o.id, fur, wear: on ? now.wear : {} }, on ? 'wave' : 'stand', on ? 'happy' : ''), 93), el('div', {}, el('b', {}, o.name), own ? el('div', { className: 'fp-furs' }, ...o.furs.map((f, i) => { const b = el('button', { ariaLabel: `${o.name}, fur ${i + 1}`, title: 'Fur ' + (i + 1), onclick: () => use(o.id, i) }); b.style.background = f; b.setAttribute('aria-pressed', on && fur === i); return b; })) : btn(o.cost + ' coins', () => { coins(-o.cost); D().own = [...(D().own || []), 'm:' + o.id]; Sound.fx('buy'); use(o.id, 0); }, '', D().coins < o.cost), el('div', {}, own && on ? 'On the runway!' : own ? '' : D().coins < o.cost ? 'Save up a bit more' : 'Join the show!')));
  }))]); m.scrollTop = y;
}
function bookPage() {
  const from = Kit.state === 'play' || Kit.state === 'popup' && Kit.from === 'play', list = D().book || [], m = $('menu'), y = Kit.state === 'popup' ? m.scrollTop : 0; Sound.fx('click');
  Kit.popup('My lookbook', [el('p', {}, list.length ? `${list.length} of 30 looks saved.` : 'No looks yet. Tap the camera in the closet to save one!'), el('div', { className: 'fp-book' }, ...list.map((b, i) => el('div', { className: 'fp-card' }, pic(crop(b.look), 124), el('b', {}, b.t || 'My look'), el('span', {}, b.s ? b.s + ' of 30' : 'Closet photo'), el('div', { className: 'row' }, btn('Wear', () => { const l = fixLook(b.look); if (from) { game.look(l, true); Kit.resume(); } else { D().look = l; Kit.put(); snd.cloth(); game.init(Kit.mode); Kit.toTitle(); } }), el('button', { ariaLabel: 'Remove this look', title: 'Remove', onclick: e => { if (e.target.dataset.sure) { list.splice(i, 1); Kit.put(); bookPage(); } else { e.target.dataset.sure = 1; e.target.textContent = 'Sure?'; } } }, '✕')))))]); m.scrollTop = y;
}

/* ───────── The pattern maker ───────── */
function patternPage(slot) {
  Sound.fx('click'); const from = Kit.state === 'play' || Kit.state === 'popup' && Kit.from === 'play', worn = from ? S.look : D().look; let n = slot ?? Math.max(0, D().pats.findIndex(p => !p)), ink = 8, mirror = false, cur = [0, 0], drawing = false;
  const CELL = 22, c = el('canvas', { width: OWN * CELL, height: OWN * CELL, className: 'fp-draw', tabIndex: 0, ariaLabel: 'Drawing grid. Use the arrow keys to move and Space to paint.' }), g = c.getContext('2d'), show = el('div', { className: 'fp-show' }), cells = () => (D().pats[n] || 'my:' + '0'.repeat(OWN * OWN)).slice(3).split('');
  const store = a => { const old = D().pats[n], now = a.every(v => v === '0') ? null : 'my:' + a.join(''); D().pats[n] = now; if (old) for (const w of Object.values(worn.wear)) if (w.p === old) w.p = now || 'plain'; Kit.put(); };
  const paint = () => {
    const a = cells(); a.forEach((v, i) => { const x = i % OWN, y = Math.floor(i / OWN), k = parseInt(v, 36); g.fillStyle = k ? hue(k - 1) : (x + y) % 2 ? '#f6dfea' : '#ecd0de'; g.fillRect(x * CELL, y * CELL, CELL, CELL); g.fillStyle = '#00000014'; g.fillRect(x * CELL, y * CELL, CELL, 1); g.fillRect(x * CELL, y * CELL, 1, CELL); });
    g.strokeStyle = '#3a1f44'; g.lineWidth = 2; if (document.activeElement === c) g.strokeRect(cur[0] * CELL + 1, cur[1] * CELL + 1, CELL - 2, CELL - 2);
    const p = D().pats[n] || 'plain'; show.replaceChildren(pic(crop({ animal: worn.animal, fur: worn.fur, wear: { full: { id: 'sundress', c: 0, p }, hat: { id: 'cap', c: 0, p } } }), 124), pic(crop({ animal: worn.animal, fur: worn.fur, wear: { top: { id: 'jumper', c: 12, p }, bottom: { id: 'jeans', c: 1, p: 'plain' } } }), 124));
  };
  const dab = (x, y) => { if (x < 0 || y < 0 || x >= OWN || y >= OWN) return; const a = cells(), v = ink.toString(36), old = a.join(''); a[y * OWN + x] = v; if (mirror) a[y * OWN + OWN - 1 - x] = v; if (a.join('') === old) return; store(a); snd.dye(); paint(); };
  const at = e => { const r = c.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * OWN), Math.floor((e.clientY - r.top) / r.height * OWN)]; };
  c.addEventListener('pointerdown', e => { e.preventDefault(); c.focus({ preventScroll: true }); drawing = true; try { c.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } cur = at(e).map(v => clamp(v, 0, OWN - 1)); dab(...at(e)); paint(); }); c.addEventListener('pointermove', e => { if (drawing) dab(...at(e)); }); for (const k of ['pointerup', 'pointercancel']) c.addEventListener(k, () => { drawing = false; });
  c.addEventListener('keydown', e => { const d = DIR[e.key]; if (d) { e.preventDefault(); cur = [(cur[0] + d[0] + OWN) % OWN, (cur[1] + d[1] + OWN) % OWN]; paint(); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); dab(...cur); } }); c.addEventListener('focus', paint); c.addEventListener('blur', paint);
  const inks = el('div', { className: 'fp-inks' }), pads = el('div', { className: 'row' }), press = (b, on) => { b.setAttribute('aria-pressed', on); return b; };
  const bar = () => {
    inks.replaceChildren(...[0, ...COLORS.map((x, i) => i + 1)].map(i => { const b = el('button', { title: i ? cap1(COLORS[i - 1][0]) : 'Eraser', ariaLabel: i ? COLORS[i - 1][0] : 'Eraser', onclick: () => { ink = i; Sound.fx('click'); bar(); } }, i ? '' : '✕'); if (i) b.style.background = hue(i - 1); return press(b, ink === i); }));
    pads.replaceChildren(...[0, 1, 2].map(i => press(btn(['First', 'Second', 'Third'][i], () => { n = i; Sound.fx('click'); bar(); paint(); }), n === i)));
  };
  const surprise = () => { const a = Array(OWN * OWN).fill('0'), ks = [1 + rand(16), 1 + rand(16)], kind = rand(3); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if (Math.random() < [.3, .42, .25][kind]) { const v = pick(ks).toString(36); for (const [X, Y] of [[x, y], [11 - x, y], [x, 11 - y], [11 - x, 11 - y]]) a[Y * OWN + X] = v; } store(a); Sound.fx('gem', 1); paint(); };
  const mir = press(btn('Mirror', () => { mirror = !mirror; press(mir, mirror); Sound.fx('click'); }), false);
  Kit.popup('Pattern maker', [pads, el('div', { className: 'fp-maker' }, el('div', {}, c), el('div', {}, inks, el('div', { className: 'row' }, mir, btn('Surprise', surprise), btn('Clear', () => { store(Array(OWN * OWN).fill('0')); Sound.fx('plop'); paint(); })), show)), el('p', {}, 'Your patterns are in the closet, next to the pencil.')]); bar(); paint();
}

/* ───────── A little extra page style ───────── */
document.head.append(el('style', { textContent: `
.fp-dots span { background: var(--c); color: #2a1234; border: 2px solid #fff8; padding: 2px 10px; font-size: 20px; }
.fp-result { display: flex; gap: 14px; align-items: center; justify-content: center; width: min(820px, 100%); } .fp-result > div:first-child { flex: none; display: grid; justify-items: center; gap: 4px; } .fp-marks { display: grid; gap: 8px; flex: 1; } .fp-marks i { display: block; font-style: normal; color: #ffe08a; } .fp-marks .item { padding: 6px 10px; line-height: 1.1; }
.fp-list { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); width: min(960px, 100%); } .fp-stars { color: #ffd84f; font-size: 30px !important; }
.item .fp-furs { display: flex; gap: 6px; flex-wrap: wrap; margin: 4px 0; } .fp-furs button { width: 40px; height: 40px; min-height: 40px; padding: 0; } .fp-furs button[aria-pressed="true"] { border-color: #fff; outline: 3px solid var(--accent); }
.fp-book { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 10px; width: min(760px, 100%); } .fp-card { background: var(--panel); border: 3px solid var(--line); padding: 8px; display: grid; justify-items: center; gap: 2px; } .fp-card b { font-weight: normal; color: var(--accent); font-size: 23px; } .fp-card .row { gap: 6px; margin-top: 4px; } .fp-card button { padding: 6px 12px; }
.fp-maker { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; align-items: flex-start; } .fp-maker > div { display: grid; gap: 10px; justify-items: center; } .fp-draw { touch-action: none; border: 3px solid #fff; image-rendering: pixelated; cursor: crosshair; max-width: 100%; }
.fp-inks { display: grid; grid-template-columns: repeat(9, 34px); gap: 3px; } .fp-inks button { width: 34px; height: 34px; min-height: 34px; padding: 0; border-width: 2px; box-shadow: none; } .fp-inks button[aria-pressed="true"] { border-color: #fff; outline: 3px solid var(--accent); z-index: 1; }
#menu button[aria-pressed="true"]:not(.fp-inks button):not(.fp-furs button) { background: var(--accent); color: #221838; } .fp-show { display: flex; }
@media (max-width: 640px) { .fp-result { flex-direction: column; } .fp-result > div:first-child { grid-template-columns: auto auto; column-gap: 14px; align-items: center; } .fp-result > div:first-child .pic { grid-row: 1 / 4; width: 110px; height: auto; } }
` }));
Kit.run(game);
