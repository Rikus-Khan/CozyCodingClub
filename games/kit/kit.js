'use strict';
/* Cozy game kit: the screen, menus, scores, controls and shared scenery.
   Each game only has to say what is special about it, then call Kit.run(). */
const $ = id => document.getElementById(id);
const rand = n => Math.floor(Math.random() * n), pick = a => a[rand(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const DIR = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 480, H = 270, G, T = 0, S = {};         // screen size, paintbrush, clock, and the game's own state
const tall = () => H > W;

function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null && k !== '')); return e; }
function pic(c, w) { const i = el('img', { src: c.toDataURL(), alt: '', className: 'pic' }); i.width = w; i.height = Math.round(w * c.height / c.width); return i; }

/* ───────── Pictures that are painted once and then reused ───────── */
const artBox = {};
function art(key, w, h, paint, line = false) {
  key += '|' + W + 'x' + H; if (artBox[key]) return artBox[key];
  const p = new Px(Math.ceil(w), Math.ceil(h)); paint(p, seeded(11)); if (line) p.outline(); return artBox[key] = p.c;
}
// Scenery that repeats forever: things near one edge also show up at the other
const layer = (key, w, h, paint) => art(key, w, h, p => { for (const o of [-w, 0, w]) { p.g.save(); p.g.translate(o, 0); paint(p, seeded(23)); p.g.restore(); } });
function scroll(c, off, y) { for (let x = -(((off % c.width) + c.width) % c.width); x < W; x += c.width) G.drawImage(c, Math.round(x), Math.round(y)); }
// Draws a picture by its middle, with optional turning, squashing and fading
function spr(c, x, y, o = {}) {
  G.save(); G.translate(Math.round(x), Math.round(y)); if (o.rot) G.rotate(o.rot); const s = o.s || 1; G.scale((o.flip ? -1 : 1) * s * (o.sx ?? 1), s * (o.sy ?? 1)); if (o.a != null) G.globalAlpha = o.a;
  G.drawImage(c, -Math.round(c.width / 2), -Math.round(c.height / 2)); G.restore();
}
const box = (x, y, w, h, c) => { G.fillStyle = c; G.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
function label(str, x, y, color = '#fff', size = 8, align = 'center') {
  G.font = size + "px 'Press Start 2P', monospace"; G.textAlign = align; G.textBaseline = 'middle'; x = Math.round(x); y = Math.round(y);
  G.fillStyle = '#1a1030'; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 2]]) G.fillText(str, x + a, y + b); G.fillStyle = color; G.fillText(str, x, y);
}
const glows = {};
function glow(x, y, r, color, a = 1) {            // a soft light
  r = Math.max(2, Math.round(r)); const k = r + color;
  if (!glows[k]) { const c = document.createElement('canvas'), g = (c.width = c.height = r * 2, c.getContext('2d')), d = g.createRadialGradient(r, r, 0, r, r, r); d.addColorStop(0, color); d.addColorStop(.4, color + '66'); d.addColorStop(1, color + '00'); g.fillStyle = d; g.fillRect(0, 0, r * 2, r * 2); glows[k] = c; }
  G.save(); G.globalCompositeOperation = 'lighter'; G.globalAlpha = clamp(a, 0, 1); G.drawImage(glows[k], Math.round(x - r), Math.round(y - r)); G.restore();
}
let night;
function darkness(color, lights) {               // covers the screen in dark, with holes where lights are
  night = night || document.createElement('canvas'); if (night.width !== W || night.height !== H) { night.width = W; night.height = H; }
  const g = night.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.fillStyle = color; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'destination-out';
  for (const [x, y, r, a = 1] of lights) { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(0,0,0,${a})`); d.addColorStop(.55, `rgba(0,0,0,${a * .85})`); d.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); }
  G.drawImage(night, 0, 0);
}

/* ───────── Shared scenery ───────── */
// A sky that fades between colors using a dotted pixel pattern
function sky(p, stops, y0 = 0, h = H, w = W) {
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], cols = []; stops.forEach((c, i) => { if (i < stops.length - 1) for (let k = 0; k < 4; k++) cols.push(rgb(mix(c, stops[i + 1], k / 4))); else cols.push(rgb(c)); });
  const im = p.g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h * (cols.length - 1), n = Math.floor(v), c = cols[Math.min(cols.length - 1, n + (v - n > (B[(y & 3) * 4 + (x & 3)] + .5) / 16 ? 1 : 0))], i = (y * w + x) * 4; im.data[i] = c[0]; im.data[i + 1] = c[1]; im.data[i + 2] = c[2]; im.data[i + 3] = 255; }
  p.g.putImageData(im, 0, y0); return p;
}
function stars(p, r, n, h, w = W) { for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, c = r(); p.dot(x, y, c < .5 ? '#8f8fd0' : '#fffbe6'); if (c > .92) p.rect(x - 1, y, 3, 1, '#d8d4ff').rect(x, y - 1, 1, 3, '#d8d4ff'); } }
function bigMoon(p, x, y, r) { p.ball(x, y, r, r, '#ffedb8', .6); [[-.35, -.2, .2], [.3, .25, .26], [.1, -.5, .13], [-.3, .45, .14]].forEach(([a, b, s]) => p.flat(x + a * r, y + b * r, s * r, s * r * .9, '#efd592')); }
function pine(p, x, y, h, color, snow = false) {
  const r = ramp(color); p.rect(x - h * .04, y - h * .16, Math.max(2, h * .09), h * .16, '#4a3040');
  for (let i = 0; i < 4; i++) { const b = y - h * (.12 + i * .2), w = h * (.3 - i * .055), t = b - h * .34; p.poly([[x, t], [x + w, b], [x - w, b]], r[1]); p.poly([[x, t], [x + w * .1, b], [x - w, b]], r[2]); p.rect(x - w, b - 1, w * 2, 1, r[0]); if (snow) { p.poly([[x, t], [x + w * .5, b - h * .14], [x, b - h * .1], [x - w * .55, b - h * .13]], '#f2f7ff'); } }
}
function grass(p, r, y, w, n, color) { const q = ramp(color); for (let i = 0; i < n; i++) { const x = r() * w, h = 2 + r() * 4; p.rect(x, y - h + 1, 1, h, q[2 + Math.floor(r() * 2)]).rect(x + 1, y - h + 2, 1, h - 1, q[1]); } }

/* ───────── Tiny animals (28 by 30 pixels) ───────── */
function mini(look, dir = 'front', frame = 0) {
  return art('mini' + [look.animal, look.fur, look.scarf, dir, frame], 28, 30, p => {
    if (dir === 'left') { p.g.translate(28, 0); p.g.scale(-1, 1); }
    const a = look.animal, f = look.fur, r = ramp(f), pale = mix(f, '#fff8ec', .75), back = dir === 'back', fx = dir === 'right' || dir === 'left' ? 3 : 0, X = 14 + fx, st = [0, 1.4, 0, -1.4][frame], hy = 12 - (frame % 2);
    const tail = () => { const tx = fx ? 5 : back ? 14 : 21; if (a === 'cat') for (let i = 0; i < 7; i++) p.ball(tx - (fx ? i * .3 : -i * .3), 24 - i * 1.4, 1.4, 1.4, f); else if (a === 'bunny' || a === 'deer' || a === 'bear') p.ball(tx + (fx ? 2 : 0), 24, 2.2, 2.2, a === 'bear' ? f : '#fff6ee'); else { p.ball(tx, 23, 3.4, 2.8, f); p.ball(tx + (fx ? -2 : back ? 0 : 2), 20, 2.3, 2.8, a === 'fox' ? '#fff3e4' : pale); } };
    if (!back) tail();
    p.ball(11 + (fx ? st : 0), 27 - Math.max(0, st), 2.6, 2, r[1]); p.ball(17 - (fx ? st : 0), 27 - Math.max(0, -st), 2.6, 2, r[1]); p.ball(14, 22, 6, 5.6, f); if (!back) p.flat(14 + fx * .5, 23, 3.2, 3.6, pale);
    if (look.scarf) p.ball(14, 18, 6, 2.2, look.scarf, .2);
    for (const s of [-1, 1]) {
      const x = 14 + s * 5.5, inn = back ? r[1] : '#f7a8b4';
      if (a === 'bunny') { p.ball(14 + s * 3.5, hy - 6.5, 2.4, 5.5, f); if (!back) p.flat(14 + s * 3.5, hy - 6, 1.1, 3.8, inn); }
      else if (a === 'bear') { p.ball(x + s * .8, hy - 5.5, 3, 3, f); if (!back) p.flat(x + s * .8, hy - 5.3, 1.5, 1.5, pale); }
      else if (a === 'deer') { p.ball(x + s * 3, hy - 3, 3, 1.8, f); p.rect(x - 1, hy - 11, 1, 6, '#d8b088').rect(x + (s > 0 ? 0 : -3), hy - 9, 3, 1, '#d8b088'); }
      else { const h = a === 'cat' ? 9 : 11; p.poly([[x - 3.5, hy - 3], [x + s * 1.5, hy - h], [x + 3.5, hy - 2]], r[a === 'wolf' ? 1 : 2]); p.poly([[x - 1.5, hy - 4], [x + s, hy - h + 3], [x + 2, hy - 3]], a === 'fox' && !back ? '#4a3040' : inn); }
    }
    p.ball(14, hy, 9, 7.2, f);
    if (back) tail(); else {
      if (a === 'fox' || a === 'wolf') p.atop(() => { for (const s of [-1, 1]) p.flat(14 + s * 6 + fx, hy + 4.5, 5, 3, a === 'fox' ? '#fff3e4' : pale); });
      p.ball(X, hy + 3, 3.6, 2.6, pale, 1); p.rect(X - 1, hy + 1, 2, 2, a === 'cat' || a === 'bunny' ? '#ea7a90' : '#3a2a3c');
      for (const s of [-1, 1]) { const ex = X + s * 4 - 1; p.rect(ex, hy - 2, 2, 3, '#241628').dot(ex, hy - 2, '#fff'); p.rect(X + s * 6 - 1, hy + 2, 2, 1, mix(f, '#ff7a94', .6)); }
    }
    p.g.setTransform(1, 0, 0, 1, 0, 0);
  }, true);
}

/* ───────── The kit itself ───────── */
const Kit = {
  state: 'title', score: 0, mode: '', held: {}, mouse: { x: 0, y: 0, down: false }, parts: [], floats: [], shake: 0, data: { best: {} },
  run(game) {
    this.game = game; this.modes = game.modes || [{ id: 'play', label: 'Play' }]; this.key = 'cozy-game-' + game.id; this.mode = this.modes[0].id;
    try { this.data = { best: {}, ...JSON.parse(localStorage.getItem(this.key) || '{}') }; Sound.on = { ...Sound.on, ...JSON.parse(localStorage.getItem('cozy-game-sound') || '{}') }; } catch (e) { /* start fresh */ }
    if (!this.data.best || typeof this.data.best !== 'object') this.data.best = {};   // a broken save must not stop the game
    for (const [k, v] of Object.entries(game.colors || {})) document.documentElement.style.setProperty('--' + k, v);
    Sound.song = game.music; Sound.place = game.place || '';
    const tool = (name, k, fn) => { const b = el('button', { title: name, ariaLabel: name, onclick: () => { Sound.start(); fn(b); } }, pic(icon(k), 28)); return b; };
    const sw = (name, icn, k) => { const b = tool(name, icn, b => { Sound.toggle(k); b.setAttribute('aria-pressed', Sound.on[k]); try { localStorage.setItem('cozy-game-sound', JSON.stringify(Sound.on)); } catch (e) { /* fine */ } this.focus(); }); b.setAttribute('aria-pressed', Sound.on[k]); return b; };
    document.body.append(el('div', { id: 'app' },
      el('div', { id: 'hud' }, el('a', { id: 'home', href: '../../index.html', title: 'Back to Cozy Coding Club' }, '‹ Home'), el('div', { id: 'stats' }),
        el('div', { id: 'tools' }, this.pauseBtn = tool('Pause', 'pause', () => this.pause()), sw('Music', 'music', 'music'), sw('Sounds', 'sound', 'sound'))),
      el('div', { id: 'stage' }, el('canvas', { id: 'world', tabIndex: 0, ariaLabel: game.title + ' game screen' }), el('div', { id: 'menu' }))));
    G = $('world').getContext('2d'); this.controls(); new ResizeObserver(() => this.fit()).observe($('stage')); this.toTitle();
    let last = performance.now();
    const loop = now => {
      const dt = clamp((now - last) / 1000, 0, .1); last = now; T += dt; this.frame(dt); requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.pause(); });
  },
  frame(dt) {
    for (let left = dt; left > .0001;) { const d = Math.min(1 / 60, left); left -= d; if (this.state === 'play') this.game.step(d); else if (this.state === 'over' && this.game.after) this.game.after(d); }
    if (this.state === 'play' || this.state === 'over') {
      this.parts = this.parts.filter(p => (p.t -= dt) > 0); for (const p of this.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; }
      this.floats = this.floats.filter(f => (f.t -= dt) > 0); this.shake = Math.max(0, this.shake - dt * 14);
    }
    G.imageSmoothingEnabled = false; G.save(); if (this.shake > .3 && !CALM) G.translate(Math.round((Math.random() - .5) * this.shake), Math.round((Math.random() - .5) * this.shake));
    this.game.draw(); for (const p of this.parts) { G.globalAlpha = clamp(p.t / p.life * 1.6, 0, 1); box(p.x, p.y, p.s, p.s, p.c); } G.globalAlpha = 1;
    for (const f of this.floats) label(f.s, clamp(f.x, 20, W - 20), f.y - (1 - f.t) * 18, f.c); G.restore();
    this.stats();
  },
  stats() {
    const list = this.state === 'title' ? [] : this.game.stats(), k = JSON.stringify(list); if (k === this.lastStats) return; this.lastStats = k;
    $('stats').replaceChildren(...list.map(([i, s]) => el('span', {}, i ? pic(icon(i), 24) : '', s)));
  },
  fit() {
    const st = $('stage').getBoundingClientRect(), c = $('world'), up = st.width / st.height < .85;
    if (!['play', 'paused', 'over', 'popup'].includes(this.state) || !G.canvas.dataset.on) { const w = up ? 270 : 480, h = up ? 450 : 270; if (w !== W || h !== H || !c.dataset.on) { W = w; H = h; c.width = W; c.height = H; c.dataset.on = 1; this.game.init(this.mode); } }
    const s = Math.min(st.width / W, st.height / H); c.style.width = Math.floor(W * s) + 'px'; c.style.height = Math.floor(H * s) + 'px';
  },
  focus() { if (this.state === 'play') $('world').focus({ preventScroll: true }); },
  put() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* playing without saving is fine */ } },
  say(id) { const b = this.data.best[id]; return b == null ? '' : 'Best: ' + (this.game.bestText ? this.game.bestText(b, id) : b); },
  menu(...nodes) {
    const m = $('menu'); m.hidden = !nodes.length; m.replaceChildren(...nodes.filter(Boolean)); this.pauseBtn.disabled = this.state !== 'play'; m.scrollTop = 0;
    const b = m.querySelector('button.main'); if (b) b.focus({ preventScroll: true });
  },
  extras() { return (this.game.menu || []).map(o => el('button', { onclick: () => { Sound.start(); Sound.fx('click'); o.go(); } }, o.label)); },
  // How to play: every game lists its own short rules in game.help
  helpPage() { Sound.start(); Sound.fx('click'); this.popup('How to play', [el('div', { className: 'help' }, ...this.game.help.map(([name, text]) => el('div', {}, el('h2', {}, name), el('p', {}, text))))]); },
  playButtons() { return el('div', { className: 'row' }, ...this.modes.map((m, i) => el('button', { className: i ? '' : 'main', onclick: () => this.play(m.id) }, m.label, el('small', {}, [m.note, this.say(m.id)].filter(Boolean).join('. ') || 'Good luck!')))); },
  toTitle() {
    this.state = 'title'; this.score = 0; this.parts = []; this.floats = []; Sound.quiet = false; const g = this.game;
    this.fit(); g.init(this.mode); const x = this.extras(); if (g.help) x.unshift(el('button', { onclick: () => this.helpPage() }, 'How to play'));
    this.menu(pic(art('icon', 42, 42, g.icon), 84), el('h1', {}, g.title), el('p', {}, g.about), this.playButtons(), x.length ? el('div', { className: 'row' }, ...x) : null, el('p', { className: 'how' }, g.how));
  },
  play(mode) {
    Sound.start(); this.state = 'title'; this.fit(); this.mode = mode || this.mode; this.score = 0; this.parts = []; this.floats = []; this.shake = 0; this.held = {}; this.mouse.down = false;
    this.game.init(this.mode); this.state = 'play'; Sound.fx('good'); this.menu(); this.focus();
  },
  pause() { if (this.state !== 'play') return; this.state = 'paused'; this.held = {}; this.mouse.down = false; this.menu(el('h1', {}, 'Paused'), el('div', { className: 'row' }, el('button', { className: 'main', onclick: () => this.resume() }, 'Keep playing'), el('button', { onclick: () => this.toTitle() }, 'Back to title'))); },
  resume() { this.state = 'play'; Sound.start(); this.menu(); this.focus(); },
  // A full screen page, like a shop or a collection. It goes back to wherever you were.
  popup(title, nodes) {
    if (this.state !== 'popup') this.from = this.state; this.state = 'popup';
    this.menu(el('h1', {}, title), ...nodes, el('button', { className: 'main', onclick: () => { Sound.fx('click'); const f = this.from; if (f === 'play') this.resume(); else this.toTitle(); } }, 'Done'));
  },
  over(msg, win = false) {
    if (this.state !== 'play') return; this.state = 'over'; Sound.fx(win ? 'win' : 'lose'); const g = this.game, v = g.result ? g.result() : this.score, old = this.data.best[this.mode], isBest = v != null && (old == null ? v > 0 : g.low ? v < old : v > old);
    if (isBest) this.data.best[this.mode] = v; this.put(); this.pauseBtn.disabled = true;
    setTimeout(() => {
      if (this.state !== 'over') return; const b = el('button', { className: 'main', disabled: true, onclick: () => this.play() }, 'Play again');
      this.menu(el('h1', {}, msg), el('p', { className: 'big' }, g.bestText && v != null ? g.bestText(v, this.mode) : this.score + ' points'), el('p', {}, isBest ? 'That\'s a new best!' : this.say(this.mode)), g.overNote ? el('p', {}, g.overNote()) : null, el('div', { className: 'row' }, b, ...this.extras(), el('button', { onclick: () => this.toTitle() }, 'Back to title')));
      setTimeout(() => { b.disabled = false; b.focus({ preventScroll: true }); }, 350);
    }, 900);
  },
  burst(x, y, n, colors, o = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (o.v || 60) * (.3 + Math.random()), l = (o.life || .7) * (.6 + Math.random() * .6); this.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g ?? 120, t: l, life: l, s: o.s || 1 + rand(2), c: pick(colors) }); } if (this.parts.length > 260) this.parts.splice(0, this.parts.length - 260); },
  float(x, y, s, c = '#ffe66d') { this.floats.push({ x, y, s, c, t: 1 }); },
  controls() {
    const c = $('world'), m = this.mouse, at = e => { const r = c.getBoundingClientRect(); m.x = (e.clientX - r.left) / r.width * W; m.y = (e.clientY - r.top) / r.height * H; };
    let from = null;
    c.addEventListener('pointerdown', e => { e.preventDefault(); Sound.start(); at(e); m.down = true; from = [m.x, m.y]; try { c.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } if (this.state === 'play') { this.focus(); const g = this.game; if (g.tap) g.tap(m.x, m.y); if (g.act) g.act(true); } });
    c.addEventListener('pointermove', e => {
      at(e); const g = this.game; if (this.state !== 'play') return; if (g.move) g.move(m.x, m.y);
      if (m.down && from && g.swipe) { const dx = m.x - from[0], dy = m.y - from[1]; if (Math.max(Math.abs(dx), Math.abs(dy)) > 16) { g.swipe(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]); from = [m.x, m.y]; } }
    });
    for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { m.down = false; from = null; });
    const name = e => ({ KeyA: 'ArrowLeft', KeyD: 'ArrowRight', KeyW: 'ArrowUp', KeyS: 'ArrowDown' })[e.code] || e.key;
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return; const k = name(e), g = this.game;
      if (k === 'Escape' || k === 'p') { if (this.state === 'play') this.pause(); else if (this.state === 'paused') this.resume(); return; }
      if (this.state !== 'play' || (e.target.closest && e.target.closest('button, a'))) return; Sound.start(); if (DIR[k] || k === ' ') e.preventDefault(); if (e.repeat && !g.repeat) return;
      this.held[k] = true; if ((k === ' ' || k === 'Enter') && g.act) g.act(false); else if (g.key) g.key(k);
    });
    addEventListener('keyup', e => { delete this.held[name(e)]; });
    addEventListener('blur', () => { this.held = {}; });
  },
  dir() { return Object.keys(DIR).find(k => this.held[k]); },
};
ICONS.star = p => { const pts = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 4.4 : 9.6; pts.push([10.5 + Math.cos(a) * r, 11 + Math.sin(a) * r]); } p.poly(pts, '#ffd84f'); p.atop(() => p.ball(10, 10, 11, 11, '#ffd84f', .35)); p.rect(8, 6, 2, 3, '#fffbe0'); };
ICONS.pause = p => { p.rect(5, 4, 4, 13, '#ffe9a0').rect(12, 4, 4, 13, '#ffe9a0'); };
ICONS.moon = p => { p.ball(10, 10, 7.5, 7.5, '#ffe28a', .4); p.flat(12, 8, 2, 2, '#efc968'); p.flat(7, 12, 1.6, 1.4, '#efc968'); };
ICONS.clock = p => { p.ball(10, 10, 8, 8, '#7fb8e8', .3); p.flat(10, 10, 5.6, 5.6, '#fff8e6'); p.rect(9, 6, 2, 5, '#3a2a4c').rect(10, 10, 4, 2, '#3a2a4c'); };
ICONS.bolt = p => { p.poly([[12, 1], [4, 11], [9, 11], [7, 19], [16, 8], [11, 8]], '#ffd84f'); };
ICONS.flag = p => { p.rect(5, 2, 2, 17, '#a87350').poly([[7, 3], [17, 6], [7, 10]], '#ff6f96'); };
ICONS.key = p => { p.ball(6, 7, 4.5, 4.5, '#ffcf5e', .3); p.flat(6, 7, 1.8, 1.8, '#6b4438'); p.rect(9, 6, 10, 3, '#ffcf5e').rect(14, 9, 2, 3, '#d99a34').rect(17, 9, 2, 3, '#d99a34'); };
ICONS.pawprint = p => { p.ball(10, 13, 5.5, 4.5, '#ffb0cb', .3); [[4, 7], [8, 4], [13, 4], [17, 7]].forEach(([x, y]) => p.ball(x, y, 2.2, 2.6, '#ffb0cb', .3)); };
