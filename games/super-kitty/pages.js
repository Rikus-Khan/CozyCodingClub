'use strict';
/* Super Kitty, part 4: the pages. The cape designer, map, upgrades, pet album and "you did it" page. */
const UPS = [
  { k: 'star', n: 'Star power', t: ['Throw 2 stars at once', 'Throw 3 stars at once', 'Throw stars faster'], icon: 'star', cost: [60, 150, 300] },
  { k: 'heart', n: 'Brave heart', t: ['One more heart', 'One more heart', 'One more heart'], icon: 'heart', cost: [50, 130, 260] },
  { k: 'snack', n: 'Power snacks', t: ['Powers come back sooner', 'Even sooner', 'Super soon'], icon: 'snack', cost: [60, 140, 260] },
  { k: 'magnet', n: 'Coin magnet', t: ['Coins fly to you', 'From farther away', 'From very far away'], icon: 'magnet', cost: [40, 100, 200] },
];
const thumb = (w, h, paint) => { const c = document.createElement('canvas'), old = G; c.width = w; c.height = h; G = c.getContext('2d'); G.imageSmoothingEnabled = false; try { paint(); } finally { G = old; } return c; };
// Shows a page over the game. "again" pages keep their scroll place, so the page doesn't jump around.
function page(title, nodes, back, again) { const m = $('menu'), y = m.scrollTop; Kit.state = 'popup'; Kit.menu(el('h1', {}, title), ...nodes, el('button', { className: again ? '' : 'main', onclick: () => { Sound.fx('click'); (back || (() => Kit.toTitle()))(); } }, 'Done')); if (again) m.scrollTop = y; }

/* ───────── The cape designer ───────── */
function capePage(back) {
  const L = look(), save = () => { D().look = { ...L }; Kit.put(); }, view = el('canvas', { className: 'preview', width: 230, height: 104 }), refresh = [];
  view.setAttribute('role', 'img'); view.setAttribute('aria-label', 'Your hero, flying in the cape you made');
  // The little preview is a real flying hero, painted live
  const show = () => { if (!view.isConnected) return; const old = G; G = view.getContext('2d'); G.imageSmoothingEnabled = false; try { G.drawImage(art('capeSky', 230, 104, (p, r) => { sky(p, ['#1c1748', '#4a3488', '#b0608c'], 0, 104, 230); stars(p, r, 40, 60, 230); }), 0, 0); const c = find(TRAILS, L.trail).c; for (let i = 0; c.length && i < 16; i++) { const u = (T * .9 + i / 16) % 1; box(70 - u * 70, 40 + (i * 29 % 44) + Math.sin(i + T) * 3, 3, 3, c[i % c.length]); } hero(120, 59 + Math.sin(T * 2) * 3, T, L, { s: 2, vy: Math.cos(T * 2) * 16, mood: T % 5 > 4.4 ? 'happy' : '' }); } finally { G = old; } requestAnimationFrame(show); };
  const change = o => { Object.assign(L, o); save(); refresh.forEach(f => f()); };
  const choice = (name, on, inside, go, cls = '') => { const b = el('button', { className: cls, title: name, onclick: () => { go(); Sound.fx('pick'); } }, ...inside); b.setAttribute('aria-label', name); const f = () => b.setAttribute('aria-pressed', !!on()); refresh.push(f); f(); return b; };
  const panel = (title, ...kids) => el('div', { className: 'panel' }, el('h2', {}, title), ...kids), row = (...k) => el('div', { className: 'swatches' }, ...k);
  const colors = k => row(...COLORS.map(([n, c]) => { const b = choice(n, () => L[k] === c, [], () => change({ [k]: c })); b.style.background = c; return b; }));
  const cape = o => { const img = pic(cloth({ ...L, ...o }).c, 72), f = () => { img.src = cloth({ ...L, ...o }).c.toDataURL(); }; refresh.push(f); return img; };
  // The paint-your-own grid: tap or drag to color little squares
  const grid = el('div', { className: 'paint' }), cells = Array.from({ length: 96 }, (_, i) => { const b = el('button', { type: 'button' }); b.setAttribute('aria-label', 'Square, row ' + (Math.floor(i / 12) + 1) + ', column ' + (i % 12 + 1)); return b; }); grid.append(...cells);
  const paintCells = () => cells.forEach((b, i) => { const on = L.own[i] === '1'; b.style.background = on ? L.c2 : L.c1; b.setAttribute('aria-pressed', on); }), put = (i, v) => { if (i < 0 || L.own[i] === v) return; change({ own: L.own.slice(0, i) + v + L.own.slice(i + 1), pattern: 'mine' }); Sound.fx('click'); }; refresh.push(paintCells); paintCells();
  let brush = null; grid.addEventListener('pointerdown', e => { const i = cells.indexOf(e.target); if (i < 0) return; e.preventDefault(); brush = L.own[i] === '1' ? '0' : '1'; put(i, brush); }); grid.addEventListener('pointermove', e => { if (brush == null) return; if (!e.buttons) { brush = null; return; } put(cells.indexOf(document.elementFromPoint(e.clientX, e.clientY)), brush); }); grid.addEventListener('pointerup', () => { brush = null; });
  grid.addEventListener('click', e => { if (e.detail === 0) { const i = cells.indexOf(e.target); if (i >= 0) put(i, L.own[i] === '1' ? '0' : '1'); } });   // for the keyboard
  const trailRow = row(), trails = () => trailRow.replaceChildren(...TRAILS.map(o => { const own = !o.cost || (Array.isArray(D().trails) ? D().trails : []).includes(o.id), money = num(D().coins), b = el('button', { className: 'wide', disabled: !own && money < o.cost, onclick: () => { if (!own) { D().trails = [...(Array.isArray(D().trails) ? D().trails : []), o.id]; D().coins = money - o.cost; Sound.fx('buy'); } else Sound.fx('pick'); change({ trail: o.id }); trails(); } }, thumb(44, 16, () => { for (let i = 0; o.c.length && i < 12; i++) box(i * 4 - 1, 3 + i * 7 % 10, 3, 3, o.c[i % o.c.length]); }), o.name, el('small', {}, own ? L.trail === o.id ? 'Using' : 'Yours' : o.cost + ' coins')); b.setAttribute('aria-pressed', L.trail === o.id); return b; })); trails();
  page('Design my cape', [view,
    panel('Cape color', colors('c1')), panel('Pattern color and mask', colors('c2')), panel('Edge color', colors('c3')),
    panel('Pattern', row(...PATTERNS.map(o => { const open = !o.need || beaten() >= o.need, b = choice(o.name, () => L.pattern === o.id, [cape({ pattern: o.id }), open ? o.name : 'Locked', open ? '' : el('small', {}, 'Beat boss ' + o.need)], () => change({ pattern: o.id }), 'wide'); b.disabled = !open; return b; }))),
    panel('Paint my own: tap or drag on the squares', grid, row(el('button', { className: 'wide', onclick: () => { Sound.fx('plop'); change({ own: '0'.repeat(96), pattern: 'mine' }); } }, 'Clear'), el('button', { className: 'wide', onclick: () => { Sound.fx('perfect', 3); change({ own: Array.from({ length: 96 }, (_, i) => { const x = i % 12, y = Math.floor(i / 12), k = Math.min(x, 11 - x) * 3 + Math.min(y, 7 - y) * 7; return (Math.sin(k * 12.9 + capePage.n) * 43758.5 % 1 + 1) % 1 < .45 ? '1' : '0'; }).join(''), pattern: 'mine' }); capePage.n = Math.random() * 99; } }, 'Surprise me'))),
    panel('Cape shape', row(...SHAPES.map(o => choice(o.name, () => L.shape === o.id, [cape({ shape: o.id }), o.name], () => change({ shape: o.id }), 'wide')))),
    panel('Kitty', row(...KITTIES.map(o => choice(o.name, () => L.kitty === o.id, [pic(thumb(34, 34, () => G.drawImage(heroHead(o.id, '', '#e8455a', '#4664e0'), -26, 0)), 51), o.name], () => change({ kitty: o.id }), 'wide')))),
    panel('Sparkle trail. You have ' + num(D().coins) + ' coins', trailRow)], back);
  show();
}
capePage.n = 4;

/* ───────── The map, upgrades and album ───────── */
const GOALS = ['Beat the boss', 'Save almost every pet', 'Get bonked only once, or never'];
const medals = i => { const m = (D().medals || {})[i]; return Array.isArray(m) ? m : []; };
const medalRow = m => el('div', { className: 'medals' }, ...GOALS.map((g, k) => { const p = pic(icon('medal'), 26); if (!m[k]) p.classList.add('none'); p.alt = g + (m[k] ? ': done' : ': not yet'); return p; }));
function mapPage(back) {
  page('Neighborhoods', [el('p', {}, 'Three medals: beat the boss, save almost every pet, and get bonked once or less.'), el('div', { className: 'list' }, ...PLACES.map((o, i) => {
    const open = i <= beaten(), scene = thumb(W, H, () => drawPlace(i, 60, true)), img = pic(scene, 120); img.className = 'scene';
    return el('div', { className: 'item' + (open ? '' : ' no') }, img, el('div', {}, el('b', {}, open ? o.name : '???'), open ? medalRow(medals(i)) : 'Beat boss ' + i + ' first'), el('button', { disabled: !open, onclick: () => { D().level = i; D().atBoss = null; D().tries = 0; Kit.put(); Kit.play('story'); } }, open ? 'Fly!' : 'Locked'));
  }))], back);
}
function shopPage(back, again) {
  const money = num(D().coins); page('Upgrades', [el('p', {}, 'You have ' + money + ' coins.'), el('div', { className: 'list' }, ...UPS.map(o => {
    const n = up(o.k), c = o.cost[n]; return el('div', { className: 'item' }, pic(icon(o.icon), 44), el('div', {}, el('b', {}, o.n + (n ? ' ' + n : '')), c == null ? 'All done!' : o.t[n]), el('button', { disabled: c == null || money < c, onclick: () => { D().coins = money - c; D().ups = { ...(D().ups || {}), [o.k]: n + 1 }; Kit.put(); Sound.fx('buy'); shopPage(back, true); } }, c == null ? 'Best!' : c + ' coins'));
  })), el('p', {}, 'Your powers'), el('div', { className: 'list' }, ...POWERS.map((o, i) => { const own = i < powers(); return el('div', { className: 'item' + (own ? '' : ' no') }, pic(icon(own ? o.id : 'lock'), 44), el('div', {}, el('b', {}, own ? o.name : '???'), own ? o.about + ' Key ' + (i + 1) + '.' : 'Hidden in ' + (i <= beaten() ? PLACES[i].name : 'a later neighborhood'))); }))], back, again);
}
function albumPage(back) {
  const P = D().pets && typeof D().pets === 'object' ? D().pets : {}, n = PETS.filter(o => P[o.id]).length;
  page('Pet album', [el('p', {}, 'You have met ' + n + ' of ' + PETS.length + ' pets, and bonked ' + num(D().bonks) + (num(D().bonks) === 1 ? ' time.' : ' times.')), el('div', { className: 'list' }, ...PETS.map(o => { const k = num(P[o.id]), img = pic(petArt(o.id), 56); if (!k) img.style.filter = 'brightness(0) opacity(.6)'; return el('div', { className: 'item' + (k ? '' : ' no') }, img, el('div', {}, el('b', {}, k ? o.name : '???'), k ? 'Saved ' + k + (k === 1 ? ' time' : ' times') : 'Lives near ' + (o.lv <= beaten() ? PLACES[o.lv].name : 'a later place'))); }))], back);
}

/* ───────── You did it! ───────── */
function winPage() {
  const lv = S.lv, first = beaten() <= lv, bonus = first ? 40 + lv * 10 : 20, m = medals(lv), now = [true, S.saved >= S.seen * .8, S.hits <= 1], got = { lv, first, bonus, now, saved: S.saved, seen: S.seen, coins: S.got + bonus, score: Kit.score };
  coins(bonus); D().beaten = Math.max(beaten(), lv + 1); D().medals = { ...(D().medals || {}), [lv]: now.map((v, i) => v || !!m[i]) }; D().level = Math.min(5, lv + 1); D().atBoss = null; D().tries = 0; D().best.story = Math.max(num(D().best.story), Kit.score); Kit.put(); Sound.song = PLACES[lv].music; Sound.fx('win'); donePage(got);
}
function donePage(r) {
  const again = () => donePage(r), last = r.lv === 5, gift = r.first && PATTERNS.find(o => o.need === r.lv + 1), go = (n, f, cls = '') => el('button', { className: cls, onclick: () => { Sound.fx('click'); f(); } }, n); Kit.state = 'popup';
  Kit.menu(pic(thumb(116, 64, () => hero(62, 34, 1, look(), { mood: 'happy' })), 174), el('h1', {}, last ? 'The moon is back!' : PLACES[r.lv].name + ' is safe!'),
    el('p', {}, last ? 'The raccoons said sorry. Now they help you look after the pets, and they get snacks every night.' : 'The boss ran away, and the pets are going home.'),
    el('div', { className: 'list' }, ...GOALS.map((g, i) => { const p = pic(icon('medal'), 40); if (!r.now[i]) p.style.opacity = .25; return el('div', { className: 'item' + (r.now[i] ? '' : ' no') }, p, el('div', {}, el('b', {}, r.now[i] ? 'Medal!' : 'Not yet'), i === 1 ? g + ' (' + r.saved + ' of ' + r.seen + ')' : g)); })),
    el('p', { className: 'big' }, '+' + r.coins + ' coins'), el('p', {}, r.score + ' points.' + (gift ? ' New cape pattern: ' + gift.name + '!' : '')),
    el('div', { className: 'row' }, last ? go('See the map', () => mapPage(again), 'main') : go('Next: ' + PLACES[r.lv + 1].name, () => Kit.play('story'), 'main'), go('Upgrades', () => shopPage(again)), go('Design my cape', () => capePage(again)), go('Back to title', () => Kit.toTitle())));
}

/* ───────── Start! ───────── */
// If an old save got mixed up, throw away just the broken part so the game still opens
try { const k = 'cozy-game-' + game.id, d = JSON.parse(localStorage.getItem(k) || '{}'); if (!d || typeof d !== 'object' || Array.isArray(d)) localStorage.removeItem(k); else if (!d.best || typeof d.best !== 'object') { d.best = {}; localStorage.setItem(k, JSON.stringify(d)); } } catch (e) { /* the kit starts fresh */ }
Kit.run(game);
// Steering with a finger or mouse. A second finger can tap a power while the first one keeps flying.
{
  const c = $('world'), at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  c.addEventListener('pointerdown', e => { if (Kit.state !== 'play') return; const [x, y] = at(e), b = game.buttons().find(b => x >= b.x - 2 && x < b.x + b.w + 3 && y > b.y - 4); if (b) return game.power(b.i); fly = { id: e.pointerId, x, y, touch: e.pointerType === 'touch' }; });
  c.addEventListener('pointermove', e => { if (fly && fly.id === e.pointerId) [fly.x, fly.y] = at(e); });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (fly && fly.id === e.pointerId) fly = null; });
  addEventListener('blur', () => { fly = null; });
}
