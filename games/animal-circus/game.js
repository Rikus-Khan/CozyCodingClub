'use strict';
/* Animal Circus, part 4: the show itself.
   A show is one act (or a finale with all four). Do every trick on the beat, then catch the flowers when you bow. */

/* ───────── Your saved progress ───────── */
const D = () => Kit.data, num = v => Math.max(0, Math.floor(Number(v)) || 0);
function tidySave() {                              // fill in anything missing, so old saves always work
  const d = Kit.data; for (const k of ['best', 'stars', 'kinds', 'seen', 'wear']) if (!d[k] || typeof d[k] !== 'object' || Array.isArray(d[k])) d[k] = {}; if (!Array.isArray(d.own)) d.own = []; d.flowers = num(d.flowers);
}
const STOPS = TOWNS.length * 5;                    // each town has four acts and a finale
const starsAt = i => Math.min(3, num(D().stars[i])), allStars = () => { let n = 0; for (let i = 0; i < STOPS; i++) n += starsAt(i); return n; };
const isOpen = i => i === 0 || starsAt(i - 1) > 0, nextStop = () => { for (let i = 0; i < STOPS; i++) if (!starsAt(i)) return i; return STOPS - 1; };
const actOf = i => i % 5 === 4 ? null : ACT_IDS[TOWNS[Math.floor(i / 5)].order[i % 5]], stopName = i => actOf(i) ? ACTS[actOf(i)].n : 'Grand Finale';
const has = o => o.stars ? allStars() >= o.stars : !o.cost || D().own.includes(o.id);
const wearing = () => { const w = D().wear, ok = (list, id) => { const o = list.find(x => x.id === id); return o && has(o) ? id : list[0].id; }; return { who: ok(WHO, w.who), outfit: ok(OUTFITS, w.outfit), hat: ok(HATS2, w.hat) }; };
let wanted = null;                                 // the stop picked on the tour map

/* ───────── Timing: how close to the beat is close enough (in seconds) ───────── */
const PERFECT = .075, GOOD = .14, OK = .2;
const roomy = () => D().relaxed ? 1.45 : 1;
// Two tricks close together get smaller windows, so one tap can never count for both
const windowOf = c => Math.min(OK * roomy(), c.room * .46) * (c.k === 'let' ? 1.15 : 1);

// Words that float up. They never go off the edge of the screen.
const say = (x, y, s, c) => { const half = s.length * 4 + 4; Kit.float(clamp(x, half, W - half), Math.max(y, 50), s, c); };
function makeSeg(act, tier, r, size = 1, faster = 1) {
  const A = ACTS[act], bpm = A.bpm[tier] * faster, spb = 60 / bpm, seg = { act, tier, spb, ...A.make(r, tier, Math.max(4, Math.round(A.count[tier] * size))) }, C = seg.cues;
  C.sort((a, b) => a.b - b.b); C.forEach((c, i) => c.room = Math.min(i ? c.b - C[i - 1].b : 9, i + 1 < C.length ? C[i + 1].b - c.b : 9) * spb);
  seg.last = C[C.length - 1].b; seg.end = seg.last + seg.tail; return seg;
}

const MODES = [
  { id: 'tour', label: 'Circus tour', get note() { const i = nextStop(); return 'Next: ' + stopName(i) + ' in ' + TOWNS[Math.floor(i / 5)].n; } },
  { id: 'encore', label: 'Endless encore', get note() { return 'Acts keep coming, faster and faster'; } },
];

const game = {
  id: 'animal-circus', title: 'Animal Circus', about: 'The best little circus in the woods! Do every trick right on the beat, and the crowd will throw flowers.',
  how: 'Tap or press Space on the beat. Some tricks need left and right, or up and down: tap that side, or use the arrow keys.',
  // The How to play page: a short title and what it means
  help: [
    ['Goal', 'Do every trick right on the beat, so the crowd throws flowers.'],
    ['Controls', 'Tap, or press Space. When a trick has sides, tap that side or use the arrow keys.'],
    ['Timing', 'A ring shrinks around your performer. Tap when it is smallest. For the balancing ball, press and hold, then let go at the flag.'],
    ['Hearts', 'A missed trick can cost a heart. The show ends when they run out.'],
    ['Good to know', 'Win a star to open the next show. If the timing feels tricky, turn on Relaxed timing.'],
  ],
  bestText: (b, id) => id === 'tour' ? b + ' of ' + STOPS * 3 + ' stars' : b + ' points',
  colors: { deep: '#2a1030', panel: '#431c46', line: '#8a4470', accent: '#ffd35a' }, modes: MODES,
  music: { step: .22, busy: .5, drum: true, per: 6, chords: [[48, 60, 64, 67], [43, 59, 62, 67], [53, 60, 65, 69], [43, 59, 62, 65]], scale: [72, 74, 76, 79, 81, 84, 86] },
  get menu() { return [{ label: 'Tour map', go: () => tourMap() }, { label: 'Costumes', go: () => wardrobe('who') }, { label: 'Flower book', go: () => flowerBook() }, { label: 'Relaxed timing: ' + (D().relaxed ? 'on' : 'off'), go: () => { D().relaxed = !D().relaxed; Kit.put(); if (S.report) S.report(); else Kit.toTitle(); } }]; },
  icon(p) {
    p.rect(0, 0, 42, 42, '#5a2a6c'); for (let i = 0; i < 9; i++) p.poly([[21, -14], [i * 9 - 18, 44], [i * 9 - 10, 44]], i % 2 ? '#e8485f' : '#ffe9c0');
    p.ball(21, 40, 15, 13, '#3fa8d8', .3); p.atop(() => p.poly([[21, 26], [27, 42], [15, 42]], '#ffd84f')); p.g.drawImage(performer({ who: 'bear', outfit: 'star', hat: 'party' }, 'cheer', 'happy'), 2, 4, 60, 48, -8, -2, 58, 46);
  },
  init(mode) {
    tidySave(); const stop = wanted != null && isOpen(wanted) ? wanted : nextStop(), tier = Math.floor(stop / 5), r = seeded(100 + stop * 7);
    S = { mode, stop, look: wearing(), v: place(), town: mode === 'encore' ? rand(4) : tier, segs: [], si: 0, max: D().relaxed ? 7 : 5, combo: 0, top: 0, hits: 0, perfect: 0, got: 0, hop: 0, wob: 0, cam: 0, flowers: [], phase: 'card', t: 0, acc: 0, total: 0, off: 0 };
    S.hearts = S.max;
    if (mode === 'encore') { S.pool = ACT_IDS.filter(a => D().seen[a]); if (!S.pool.length) S.pool = ['trapeze']; S.segs.push(this.encoreSeg(0)); }
    else if (actOf(stop)) S.segs.push(makeSeg(actOf(stop), tier, r)); else for (const a of TOWNS[tier].order) S.segs.push(makeSeg(ACT_IDS[a], tier, r, .5));
    S.total = S.segs.reduce((n, s) => n + s.cues.length, 0); this.open();
    S.auto = true; S.phase = 'go';                  // behind the title, the show plays by itself until step() starts the real one
  },
  encoreSeg(i) { let a; do a = pick(S.pool); while (S.pool.length > 1 && S.seg && a === S.seg.act); return makeSeg(a, Math.min(3, Math.floor(i / 2)), Math.random, .42, 1 + Math.min(1, Math.max(0, i - 4) * .05)); },
  // Get the next act ready behind the curtain
  open() {
    S.seg = S.segs[S.si]; S.phase = 'card'; S.t = 0; S.fall = null; S.hold = null; S.skip = -99; S.cam = null; S.fresh = !D().seen[S.seg.act] && S.mode === 'tour'; S.free = S.fresh ? 4 : 0; S.wait = S.fresh || S.si === 0; S.wob = 0; S.lastHit = -9;
    const per = TUNES[S.seg.act].per; Band.begin(S.seg, TOWNS[S.town], per * 2 * S.seg.spb + .5); 
  },
  stats() { return [['heart', S.hearts], ['star', Kit.score], ['bouquet', D().flowers]]; },
  result: () => S.mode === 'tour' ? allStars() : Kit.score,

  /* ───────── Controls ───────── */
  act(byTouch) { if (!byTouch) this.input(S.seg.act === 'trampoline' ? 'M' : 'up'); },
  key(k) { if (!DIR[k]) return; const a = S.seg.act; this.input(a === 'trampoline' ? { ArrowLeft: 'L', ArrowRight: 'R' }[k] || 'M' : k === 'ArrowDown' || k === 'ArrowLeft' ? 'down' : 'up'); },
  tap(x) { const a = S.seg.act; this.input(a === 'trampoline' ? (Math.abs(x - W / 2) < S.v.trGap / 2 ? 'M' : x < W / 2 ? 'L' : 'R') : a === 'bike' && S.seg.ducks && x < W / 2 ? 'down' : 'up'); },
  input(way) {
    if (S.auto) return;
    if (S.phase === 'card') { if (S.t > .4) { S.wait = false; S.t = Math.max(S.t, 1.7); Sound.fx('click'); } return; }
    if (S.phase !== 'go' || S.fall) return; const now = Band.now(), spb = S.seg.spb, a = S.seg.act;
    let c = null, gap = 9; for (const q of S.seg.cues) { if (q.done || q.hb != null || q.k === 'let') continue; const d = Math.abs(q.b * spb - now); if (d < gap && d <= windowOf(q)) { c = q; gap = d; } }
    const right = c && (a === 'trampoline' ? c.k === way : a === 'bike' && S.seg.ducks ? c.k === way : true);
    if (c && right) return this.hit(c, now - c.b * spb);
    if (now - S.lastHit < .13 || S.hold || now < -spb) return;          // a quick double tap by accident is fine
    // Too early, or the wrong side: you wobble. Too much wobbling makes you fall.
    S.wob += c ? .5 : .4; honk('wobble'); say(S.sx, S.sy - 34, c ? 'Other way!' : 'Wait for it!', '#ffc0c8'); if (S.wob >= 1) { const n = S.seg.cues.find(q => !q.done && q.hb == null && q.k !== 'let'); if (n) this.miss(n, 'Wobble wobble!'); }
  },
  hit(c, off) {
    const d = Math.abs(off), k = roomy(), res = c.res = d <= PERFECT * k ? 'perfect' : d <= GOOD * k ? 'good' : 'ok', act = S.seg.act; c.off = off; c.hb = Band.now() / S.seg.spb; c.done = 'hit'; S.lastHit = Band.now(); S.off += off; S.wob = Math.max(0, S.wob - .3);
    S.combo++; S.top = Math.max(S.top, S.combo); S.hits++; if (res === 'perfect') S.perfect++; S.acc += { perfect: 1, good: .85, ok: .6 }[res]; Kit.score += { perfect: 100, good: 70, ok: 40 }[res] + Math.min(50, S.combo * 2);
    honk({ go: 'go', spin: 'spin', grab: 'grab', L: 'boing', M: 'boing', R: 'boing', hold: 'hold', let: 'let', tap: 'hop', up: 'hop', down: 'duck' }[c.k], c.air > 2 ? 1 : 0); if (res === 'perfect') honk('perfect');
    S.hop = res === 'perfect' ? 1 : .6; if (c.k === 'hold') S.hold = c;
    say(S.sx, S.sy - 36, res === 'perfect' ? 'Perfect!' : res === 'good' ? 'Great!' : off < 0 ? 'A bit early' : 'A bit late', { perfect: '#ffe66d', good: '#a8ffb0', ok: '#cfe0ff' }[res]);
    if (res === 'perfect') Kit.burst(S.sx, S.sy, 10, ['#ffe066', '#fff', CUES[c.k].c], { v: 70, g: 40 });
    if (S.combo % 5 === 0) { this.toss(1 + Math.min(3, Math.floor(S.combo / 10))); honk('clap', Math.min(3, S.combo / 10)); }
    if (S.combo % (S.mode === 'encore' ? 40 : 15) === 0 && S.hearts < S.max) { S.hearts++; say(S.sx, S.sy - 52, '+1 heart', '#ff9ab8'); Sound.fx('good'); }
  },
  // Oops! The performer falls into the soft net, giggles, and hops back up for the next trick.
  miss(c, why) {
    const b = beat(), p = ACTS[S.seg.act].spot(b); c.done = 'miss'; S.combo = 0; S.hold = null; S.wob = 0; S.hop = 0;
    const back = S.free > 0 || S.hearts > 1 ? ACTS[S.seg.act].back(b) : 1e9; S.fall = { t: 0, x: p.x, y: p.y, rot: p.rot || 0, bx: p.bx, i: p.i, back, len: (back - b) * S.seg.spb };
    // Tricks that happen while you are in the net don't count as mistakes. On the ball and bike you also get one free beat to settle.
    const calm = S.seg.act === 'ball' || S.seg.act === 'bike' ? back + .99 : back; for (const q of S.seg.cues) if (!q.done && (q.b < calm || (q.k === 'grab' && q.b === back))) q.done = 'skip';
    if (S.free > 0) say(S.sx, S.sy - 48, 'Just practice!', '#a8ffb0'); else S.hearts--; say(S.sx, S.sy - 34, why, '#ffc0c8'); honk('whee'); honk('ooh');
  },
  toss(n) { for (let i = 0; i < n; i++) { const x = 20 + Math.random() * (W - 40), k = this.flowerKind(); S.flowers.push({ k, x, y: S.v.floor - 20, vx: (W / 2 + (Math.random() - .5) * W * .6 - x) / 1.1, vy: -150 - Math.random() * 60, t: 0, rot: 0 }); this.collect(k, 1); } },
  flowerKind() { const boost = Math.min(3, S.top / 12), w = FLOWERS.map((f, i) => f.w * (i > 3 ? 1 + boost : 1)); let r = Math.random() * w.reduce((a, b) => a + b); for (let i = 0; i < w.length; i++) if ((r -= w[i]) <= 0) return i; return 0; },
  collect(k, n) { const d = D(); d.flowers = num(d.flowers) + n; d.kinds[k] = num(d.kinds[k]) + n; S.got += n; },

  /* ───────── Every moment of the show ───────── */
  step(dt) {
    if (S.auto) { S.auto = false; this.open(); }
    Sound.quiet = S.phase !== 'bow' && S.phase !== 'end'; S.t += dt; S.hop = Math.max(0, S.hop - dt * .7); S.wob = Math.max(0, S.wob - dt * .22);
    for (const f of S.flowers) { f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt; if (S.phase !== 'bow') { f.vy += 260 * dt; f.rot += dt * 5; if (f.vy > 0 && f.y > S.v.net + 10) { f.vx = f.vy = 0; f.y = S.v.net + 10; f.land = (f.land || 0) + dt; } } }
    S.flowers = S.flowers.filter(f => !(f.land > 2) && !f.gone);
    if (S.phase === 'card') { if (S.t > (S.wait ? 1e9 : 2)) { S.phase = 'go'; S.t = 0; honk('clap', 1); } return; }
    if (S.phase === 'bow') return this.bow(dt); if (S.phase === 'end') return;
    Band.step(dt); const b = beat(), now = Band.pos, spb = S.seg.spb, A = ACTS[S.seg.act];
    // holding a pose on the ball: letting go is a trick too
    if (S.hold) { const e = S.hold.end, off = now - e.b * spb, w = windowOf(e), held = Kit.mouse.down || Object.keys(Kit.held).length > 0; if (!held) { S.hold = null; if (Math.abs(off) <= w) this.hit(e, off); else this.miss(e, 'Too soon!'); } else if (off > w) this.miss(e, 'Let go sooner!'); }
    if (!S.fall) for (const c of S.seg.cues) { if (c.done || c.hb != null || (c.k === 'let' && c.of.hb != null)) continue; if (now > c.b * spb + windowOf(c)) { this.miss(c, 'Missed it!'); break; } if (c.b > b) break; }
    if (S.fall) {
      const f = S.fall, was = f.t; f.t += dt; if (was < .6 && f.t >= .6) { honk('net'); if (!CALM) Kit.shake = 2; }
      if (f.back > 1e8 && f.t > 1.9) { S.phase = 'end'; return this.finish(false); }
      if (f.back < 1e8 && b >= f.back) { S.fall = null; if (S.free > 0) S.free--; honk('grab'); }
    }
    if (A.cam) { const p = S.fall ? { i: S.fall.t < 1 || S.fall.back > 1e8 ? S.fall.i : A.spot(S.fall.back + .01).i } : A.spot(b); const to = A.cam(p); S.cam = S.cam == null ? to : lerp(S.cam, to, 1 - Math.exp(-dt * (S.fall ? 5 : 14))); } else S.cam = 0;
    if (b >= S.seg.end && !S.fall) this.next();
  },
  next() {
    if (S.mode === 'tour' && this.passed(S.seg)) { D().seen[S.seg.act] = true; Kit.put(); }
    if (S.mode === 'encore') { S.segs.push(this.encoreSeg(S.si + 1)); S.town = (S.town + 1) % 4; if (S.si % 4 === 3 && S.hearts < S.max) S.hearts++; this.toss(4); }
    if (S.si + 1 < S.segs.length) { S.si++; honk('cheer'); S.shut = 1; this.open(); return; }
    if (S.acc / S.total < .4) { S.phase = 'end'; return this.finish(false); }
    // The last trick is done. Take a bow, and catch the flowers!
    S.phase = 'bow'; S.t = 0; S.bx = W / 2; S.to = W / 2; S.face = 1; S.caught = 0; const q = S.acc / S.total; S.drops = Array.from({ length: 8 + Math.round(q * 14) }, (_, i) => .9 + i * (5.4 / (8 + Math.round(q * 14)))); S.flowers = []; honk('fanfare'); honk('cheer'); S.hop = 1;
  },
  passed: seg => seg.cues.filter(c => c.done === 'hit').length >= seg.cues.length * .4,
  bow(dt) {
    const v = S.v, dir = (Kit.held.ArrowRight ? 1 : 0) - (Kit.held.ArrowLeft ? 1 : 0); S.hop = Math.max(S.hop, .35);
    if (dir) { S.to = null; S.bx += dir * 230 * dt; S.face = dir; } else { if (Kit.mouse.x !== S.mx && S.t > .1) S.to = Kit.mouse.x; if (S.to != null) { const d = S.to - S.bx; if (Math.abs(d) > 2) S.face = Math.sign(d); S.bx += clamp(d, -260 * dt, 260 * dt); } } S.mx = Kit.mouse.x; S.bx = clamp(S.bx, 24, W - 24);
    while (S.drops.length && S.t > S.drops[0]) { S.drops.shift(); S.flowers.push({ k: this.flowerKind(), x: 24 + Math.random() * (W - 48), y: v.roof, vx: 0, vy: tall() ? 105 : 78, t: 0, rot: Math.random() * 6, sway: Math.random() * 6 }); }
    for (const f of S.flowers) { f.rot = Math.sin(f.t * 3 + f.sway) * .5; if (Math.abs(f.x - S.bx) < 30 && f.y > v.net - 60 && f.y < v.net + 4) { f.gone = true; this.collect(f.k, 1); S.caught++; honk('flower', S.caught % 6); say(f.x, f.y - 10, '+1', FLOWERS[f.k].c); Kit.burst(f.x, f.y, 6, [FLOWERS[f.k].c, FLOWERS[f.k].m], { v: 50 }); } else if (f.y > v.net + 14) { f.vy = 0; f.land = (f.land || 0) + dt; } }
    if (S.t > 9) { S.phase = 'end'; this.finish(true); }
  },

  /* ───────── The end of a show ───────── */
  finish(done) {
    const q = S.acc / S.total, stop = S.stop, before = starsAt(stop), sum = allStars(), wasTown = Math.floor(nextStop() / 5), n = done && S.mode === 'tour' ? (q >= .85 ? 3 : q >= .65 ? 2 : q >= .4 ? 1 : 0) : 0, d = D();
    if (n > before) d.stars[stop] = n; const gift = Math.max(0, n - before) * 5 + n * 3; if (gift) { d.flowers += gift; S.got += gift; } Kit.put(); wanted = null;
    const news = []; for (const o of [...WHO, ...OUTFITS, ...HATS2]) if (o.stars && sum < o.stars && allStars() >= o.stars) news.push('New: ' + o.n + '!');
    if (n && !before && stop % 5 === 4 && stop + 1 < STOPS) news.push('The circus rolls on to ' + TOWNS[Math.floor(stop / 5) + 1].n + '!'); if (n && !before && stop === STOPS - 1) news.push('You finished the whole tour! The crowd loves you.');
    const win = n > 0 || S.mode === 'encore' && Kit.score > num(d.best.encore), msg = S.mode === 'encore' ? 'What an encore!' : n === 3 ? 'Amazing show!' : n === 2 ? 'Great show!' : n ? 'Nice show!' : S.hearts > 0 ? 'Almost!' : 'Soft landing!';
    Kit.over(msg, win); const page = S.report = () => {
      if (Kit.state !== 'over') return; Sound.quiet = false; const stars = el('div', { className: 'row' }, ...[1, 2, 3].map(i => pic(icon(i <= n ? 'star' : 'dullstar'), i === 2 ? 62 : 48))), go = (w, i) => () => { wanted = i; Kit.play(w); };
      const more = S.mode === 'tour' && n && stop + 1 < STOPS, avg = S.hits ? S.off / S.hits : 0, tip = !S.hits ? 'Watch the ring shrink around your performer. Tap when it is smallest!' : avg > .05 ? 'Tip: try tapping a tiny bit sooner.' : avg < -.05 ? 'Tip: try waiting a tiny bit longer.' : 'Your timing is right on the beat!';
      Kit.menu(el('h1', {}, msg), S.mode === 'tour' ? stars : el('p', { className: 'big' }, Kit.score + ' points'), n || S.mode === 'encore' ? null : el('p', {}, S.hearts > 0 ? 'You need a few more tricks for a star. Let\'s try again!' : 'Everyone is fine! The net is very bouncy. Let\'s try again!'),
        el('p', {}, S.hits + ' tricks, ' + S.perfect + ' perfect. ' + (S.got ? S.got + (S.got === 1 ? ' flower' : ' flowers') + ' for you!' : '')), ...news.map(t => el('p', { style: 'color:var(--accent)' }, t)), el('p', {}, tip),
        el('div', { className: 'row' }, more ? el('button', { className: 'main', onclick: go('tour', stop + 1) }, 'Next: ' + stopName(stop + 1)) : null, el('button', { className: more ? '' : 'main', onclick: go(S.mode, stop) }, 'Play again'), el('button', { onclick: () => Kit.toTitle() }, 'Back to title')),
        el('div', { className: 'row' }, ...Kit.extras()));
    }; setTimeout(page, 900);
  },
  after() { S.t += 1 / 60; },

  /* ───────── Drawing ───────── */
  draw() {
    const v = S.v, town = TOWNS[S.town], A = ACTS[S.seg.act]; if (S.auto) { const e = S.seg.end; Band.pos = (T * .8 % (e * S.seg.spb)); if (A.cam) S.cam = A.cam(A.spot(beat())); }
    const b = beat(), moving = S.phase === 'go', drift = S.seg.act === 'bike' ? Math.max(0, b) * v.speed * .3 : (S.cam || 0) * .3;
    G.drawImage(townArt(S.town, v), 0, 0); this.crowd(b, S.seg.act === 'bike' || A.cam ? drift : 0, v);
    G.drawImage(tentArt(S.town, v), 0, 0);   // the tent hangs in front of the audience
    // little lights that blink with the beat
    for (let i = 0, n = tall() ? 12 : 20; i <= n; i++) { const x = i / n * W, y = v.roof + 9 + Math.sin(i / n * Math.PI * 4) ** 2 * 5, on = CALM || (i + Math.floor(b)) & 1; box(x - 1, y, 3, 4, on ? '#fff3b0' : '#c98a4a'); if (on) glow(x, y + 2, 9, '#ffd070', .5); }
    if (S.bx != null) this.drawBow(v); else {
      const p = this.where(b, A); S.sx = p.x - (S.cam || 0); S.sy = p.y;
      G.save(); G.globalAlpha = .13; G.fillStyle = '#fff6d0'; for (const s of [0, 1]) { G.beginPath(); G.moveTo(s ? W : 0, v.roof - 12); G.lineTo(S.sx - 30, S.sy + 22); G.lineTo(S.sx + 30, S.sy + 22); G.fill(); } G.restore(); glow(S.sx, S.sy, 52, '#ffe9b0', .3);
      A.draw(b, p); this.drawNet(v, S.fall && S.fall.t > .55 ? S.sx : null); this.drawMe(p, b); this.drawFlowers();
      if (S.seg.act === 'bike' && S.seg.ducks && moving && !S.auto) this.pads(v);
      if (moving && !S.auto) { this.ring(b); this.lane(b); this.hints(b, v); }
    }
    if (S.phase === 'card') this.card(v, 0); else if (S.phase === 'go' && S.t < .5 && !S.auto) this.card(v, S.t / .5);
    if (Kit.state === 'popup') box(0, 0, W, H, '#2a1030b0');   // darker behind the shop pages, so they are easy to read
    if (S.hearts <= 1 && S.phase === 'go' && !S.auto && S.t % 8 < 2) label('Last heart!', W / 2, v.roof + 22, '#ffc0c8');
  },
  // The audience bobs on every beat, and jumps up when a trick goes well
  crowd(b, drift, v) {
    const rows = Math.floor((v.floor - v.stand - 4) / 20), gap = 25; for (let r = 0; r < rows; r++) { const y = v.stand + 14 + r * 20, off = drift + r % 2 * 12, first = Math.floor(off / gap); for (let k = first - 1; k * gap - off < W + 20; k++) { const id = ((k * 7 + r * 13) % 30 + 30) % 30, x = k * gap - off, up = CALM ? 0 : Math.abs(Math.sin((b + (id % 2) * .5) * Math.PI)) * (1.5 + S.hop * 7 * (id % 3 ? 1 : .5)); G.drawImage(fanArt(id, ['#2a144090', '#2a144080', '#2a144070'][Math.min(2, r)]), Math.round(x - 14), Math.round(y - 15 - up)); } }
  },
  where(b, A) {
    const f = S.fall; if (!f) { const p = A.spot(b); if (S.wob > 0) p.rot = (p.rot || 0) + Math.sin(T * 22) * S.wob * .16; return p; }
    const floor = S.v.net - 14, d = clamp(f.x - (S.cam || 0), 40, W - 40) + (S.cam || 0), u = f.t / .6; if (u < 1) return { x: lerp(f.x, d, u), y: lerp(f.y, floor, u * u) - arc(u, 14), rot: f.rot + u * TAU, pose: 'star', mood: 'dizzy' };
    const left = f.len - f.t; if (left < .6 && f.back < 1e8) { const to = A.spot(f.back + .001), k = clamp(1 - left / .6, 0, 1); return { x: lerp(d, to.x, k), y: lerp(floor, to.y, k) - arc(k, 26), rot: k * TAU, pose: 'tuck', mood: 'happy', i: f.i }; }
    return { x: d, y: floor - Math.abs(Math.cos((f.t - .6) * 6 + Math.PI / 2)) * 22 * Math.exp(-(f.t - .6) * 2.6), rot: 0, pose: 'sit', mood: f.t < 1.25 ? 'dizzy' : 'happy', dizzy: f.t < 1.4, i: f.i };
  },
  drawMe(p, b) {
    const x = p.x - (S.cam || 0), f = S.fall; if (S.seg.act === 'bike' && f) { spr(tinyBike(Math.floor(b * 8) & 3), S.v.bx, S.v.wire - 11, { a: f.back > 1e8 ? clamp(1.6 - f.t, 0, 1) : 1 }); }
    if (p.bike) { const c = Math.floor((p.wheel * 6 % 4 + 4) % 4); G.save(); G.translate(Math.round(x), Math.round(p.y + 6)); G.rotate(p.rot || 0); G.drawImage(tinyBike(c), -23, -2); const m = performer(S.look, p.pose, p.mood, c); G.drawImage(m, -35, -42); G.restore(); return; }
    spr(me(p.pose, p.mood || ''), x, p.y, { rot: p.rot || 0, flip: p.flip }); if (p.dizzy) for (let i = 0; i < 3; i++) { const a = T * 5 + i * TAU / 3; box(x + Math.cos(a) * 15 - 1, p.y - 24 + Math.sin(a) * 4, 3, 3, '#ffe066'); }
  },
  drawNet(v, dip) {
    const net = art('net', W + 12, 20, p => { for (let x = -20; x < W + 30; x += 8) for (let k = 0; k < 16; k++) p.dot(x + k * .5, 2 + k, '#ffffffb0').dot(x + 8 - k * .5, 2 + k, '#ffffffb0'); p.rect(0, 0, W + 12, 3, '#ff8fb0').rect(0, 0, W + 12, 1, '#ffd0e0').rect(0, 17, W + 12, 2, '#ff8fb0'); });
    const deep = dip == null ? 0 : 9 * Math.abs(Math.cos((S.fall.t - .6) * 6)) * Math.exp(-(S.fall.t - .6) * 2) + 4; for (let x = 0; x < W; x += 6) { const s = Math.sin(x / W * Math.PI) * 4 + (dip == null ? 0 : Math.exp(-(((x - dip) / 34) ** 2)) * deep); G.drawImage(net, x, 0, 6, 20, x, Math.round(v.net - 2 + s), 6, 20); }
  },
  drawFlowers() { for (const f of S.flowers) spr(flowerArt(f.k), f.x, f.y, { rot: f.rot, a: f.land ? clamp(2 - f.land, 0, 1) : 1 }); },
  // A ring shrinks around the performer. Tap when it is smallest!
  ring(b) {
    if (S.fall) return; const c = S.hold ? S.hold.end : S.seg.cues.find(q => !q.done && q.hb == null); if (!c) return; const d = (c.b - b) * S.seg.spb; if (d > .95 || d < -.2) return;
    const k = Math.max(0, d) / .95, r = 27 + k * 34, col = CUES[c.k].c; G.lineWidth = 2; G.globalAlpha = 1 - k * .7; G.strokeStyle = '#2a1a3e'; G.beginPath(); G.arc(S.sx, S.sy, r + 1, 0, TAU); G.stroke(); G.strokeStyle = Math.abs(d) < PERFECT ? '#fff' : col; G.beginPath(); G.arc(S.sx, S.sy, r, 0, TAU); G.stroke(); G.globalAlpha = 1;
    if ((S.seg.tier === 0 || S.fresh || c.k === 'down' || c.k === 'spin') && d < .4) label(CUES[c.k].w, clamp(S.sx, 40, W - 40), S.sy > S.v.floor - 80 ? S.sy - 66 : S.sy + 38, col);
  },
  // The beat line: tricks slide along and reach the circle right on the beat
  lane(b) {
    const x0 = tall() ? 26 : 40, y = 16, L = S.seg.spb, sp = tall() ? 92 : 128, per = TUNES[S.seg.act].per; box(0, 3, W, 26, '#2a1030f0'); box(0, 3, W, 1, '#8a4470'); box(0, 28, W, 1, '#8a4470'); const X = q => x0 + (q - b) * L * sp;
    for (let q = Math.ceil(b - 1); X(q) < W + 5; q++) box(X(q), q % per ? 14 : 9, 1, q % per ? 5 : 14, q % per ? '#8a5a88' : '#c98ab8');
    for (const c of S.seg.cues) if (c.k === 'hold' && c.end.done == null && X(c.b) < W && !(c.done && c.done !== 'hit')) { const a = Math.max(X(c.b), c.hb != null ? x0 : -9), z = X(c.end.b); if (z > a) { box(a, y - 4, z - a, 8, '#c95f4f'); box(a, y - 4, z - a, 3, '#ff9f7f'); } }
    const pulse = 1 - (((b % 1) + 1) % 1), big = CALM ? 0 : Math.round(pulse * 3); G.strokeStyle = '#fff'; G.lineWidth = 2; G.beginPath(); G.arc(x0, y, 10 + big, 0, TAU); G.stroke(); glow(x0, y, 16, '#ffe9b0', .25 + pulse * .4);
    for (let i = S.seg.cues.length - 1; i >= 0; i--) { const c = S.seg.cues[i], x = X(c.b); if (x > W + 12 || x < -14) continue; if (c.done === 'hit') continue; spr(cueArt(c.k), x, y, { a: c.done ? .25 : 1 }); }
  },
  pads(v) { const y = tall() ? H - 50 : H - 38, h = tall() ? 40 : 34, w = tall() ? 112 : 92; for (const [x, k, t] of [[6, 'down', 'Duck'], [W - w - 6, 'up', 'Hop']]) { box(x, y, w, h, '#2a1030c0'); box(x, y, w, 2, CUES[k].c); box(x, y + h - 2, w, 2, CUES[k].c); spr(cueArt(k), x + 18, y + h / 2); label(t, x + w / 2 + 12, y + h / 2, '#fff'); } },
  hints(b, v) {
    const y = tall() ? H - 26 : H - 12; if (b < 0) { const n = Math.ceil(-b), per = TUNES[S.seg.act].per; if (n <= per) label(String(n), W / 2, v.roof + 44, '#ffe66d', 24); else label('Get ready!', W / 2, v.roof + 44, '#ffe66d', 16); return; }
    if (S.fall && S.fall.back < 1e8) return label('Boing! Get ready to go again.', W / 2, y, '#ffd0e0'); if (S.seg.act === 'bike' && S.seg.ducks) return;
    if (S.free > 0 || S.fresh) label({ trapeze: 'Tap when the ring is smallest!', trampoline: 'Tap the glow as you land!', ball: S.hold ? 'Keep holding... let go at the flag!' : 'Press and hold on the beat!', bike: 'Tap when you reach the spring!' }[S.seg.act], W / 2, y, '#fff'); else if (S.combo >= 5) label(S.combo + ' in a row!', W / 2, y, '#ffe66d');
  },
  // The curtain, with the name of the act on it
  card(v, open) {
    const w = W / 2 + 6, cur = art('curtain' + S.town, w, H, p => { const c = ramp(mix(TOWNS[S.town].tent[0], '#a02040', .35)); for (let x = 0; x < w; x++) { const k = Math.sin(x / 5.5) + Math.sin(x / 13) * .5; p.rect(x, 0, 1, H, c[k > .7 ? 3 : k > -.3 ? 2 : 1]); } for (let x = 0; x < w; x += 8) p.ball(x + 4, H - 6, 4.5, 6, '#ffd05a'); p.rect(0, H - 14, w, 4, '#ffd05a'); }), k = open * open * w;
    G.drawImage(cur, Math.round(-k), 0); G.save(); G.translate(W + Math.round(k), 0); G.scale(-1, 1); G.drawImage(cur, 0, 0); G.restore(); if (open) return;
    const A = ACTS[S.seg.act], y = H * (tall() ? .16 : .14), lines = [A.how[0], A.how[1], A.more[S.seg.tier]].filter(Boolean), long = Math.floor((W - 24) / 8), out = []; for (const l of lines) { let s = ''; for (const word of l.split(' ')) { if ((s + ' ' + word).length > long) { out.push(s); s = word; } else s = s ? s + ' ' + word : word; } out.push(s); }
    label(S.mode === 'encore' ? 'Encore, act ' + (S.si + 1) : S.segs.length > 1 ? 'Grand Finale, act ' + (S.si + 1) + ' of 4' : TOWNS[S.town].n, W / 2, y, '#ffd0a0'); label(A.n, W / 2, y + 22, '#ffe66d', 16);
    const py = H * (tall() ? .4 : .47), hop = CALM ? 0 : Math.abs(Math.sin(S.t * 5)) * 5; glow(W / 2, py, 70, '#ffe9b0', .45); G.globalAlpha = .4; box(W / 2 - 16, py + 23, 32, 3, '#1a0a20'); G.globalAlpha = 1; spr(me(S.t % 2 < 1 ? 'cheer' : 'pose', 'happy'), W / 2, py - hop); spr(icon(A.icon), W / 2 - 58, py, { s: 2 }); spr(icon(A.icon), W / 2 + 58, py, { s: 2 });
    const ty = py + 46; box(8, ty - 10, W - 16, out.length * 15 + 8, '#2a1030d0'); out.forEach((l, i) => label(l, W / 2, ty + i * 15, '#fff')); if (S.wait) label(S.t % 1.2 < .85 || CALM ? 'Tap to start!' : '', W / 2, H - (tall() ? 70 : 24), '#a8ffb0', tall() ? 8 : 12);
  },
  drawBow(v) {
    const walk = Math.abs((S.to ?? S.bx) - S.bx) > 3 || Kit.held.ArrowLeft || Kit.held.ArrowRight, y = v.net - 14; S.sx = S.bx; S.sy = y; G.save(); G.globalAlpha = .14; G.fillStyle = '#fff6d0'; for (const s of [0, 1]) { G.beginPath(); G.moveTo(s ? W : 0, v.roof - 12); G.lineTo(S.bx - 34, y + 24); G.lineTo(S.bx + 34, y + 24); G.fill(); } G.restore(); glow(S.bx, y, 60, '#ffe9b0', .4);
    G.globalAlpha = .3; box(S.bx - 15, y + 23, 30, 3, '#1a0a20'); G.globalAlpha = 1; spr(me(S.t < .8 || S.t > 8 ? 'bow' : 'cheer', 'happy'), S.bx, y - (CALM ? 0 : Math.abs(Math.sin(S.t * (walk ? 14 : 6))) * 4), { flip: S.face < 0 }); this.drawFlowers();
    if (!CALM && Math.random() < .5) Kit.parts.push({ x: Math.random() * W, y: v.roof, vx: (Math.random() - .5) * 20, vy: 30, g: 30, t: 3, life: 3, s: 2, c: pick(['#ff7fa8', '#ffe066', '#6fd0ff', '#a8e08f', '#c79bff']) });
    if (S.phase !== 'bow') return; label('Catch the flowers!', W / 2, 16, '#ffe66d', tall() ? 8 : 12); if (S.t < 3.5) label(tall() ? 'Slide your finger to move' : 'Move with the mouse or arrow keys', W / 2, tall() ? H - 26 : H - 12, '#fff');
  },
};

/* ───────── Tour map, costumes and flower book ───────── */
function tourMap() {
  Kit.popup('Tour map', [el('p', {}, allStars() + ' of ' + STOPS * 3 + ' stars. Pick an act!'), ...TOWNS.map((t, ti) => el('div', { style: 'width:min(860px,100%)' }, el('p', { style: 'color:var(--accent);margin:6px auto' }, t.n), el('div', { className: 'row' }, ...[0, 1, 2, 3, 4].map(k => {
    const i = ti * 5 + k, on = isOpen(i), n = starsAt(i); return el('button', { disabled: !on, className: i === nextStop() ? 'main' : '', style: 'width:164px', onclick: () => { wanted = i; Kit.play('tour'); } }, pic(icon(on ? actOf(i) ? ACTS[actOf(i)].icon : 'tent' : 'lock'), 34), el('div', {}, stopName(i)), el('div', { ariaLabel: n + ' stars' }, ...[1, 2, 3].map(q => pic(icon(q <= n ? 'star' : 'dullstar'), 20))));
  }))))]);
}
function wardrobe(tab) {
  const d = D(), lists = { who: ['Performers', WHO], outfit: ['Outfits', OUTFITS], hat: ['Hats', HATS2] }, now = wearing(), face = o => performer({ ...now, [tab]: o.id }, 'cheer', 'happy');
  Kit.popup('Costumes', [pic(performer(now, 'pose', 'happy'), 128), el('p', {}, 'You have ' + d.flowers + ' flowers to spend.'), el('div', { className: 'row' }, ...Object.entries(lists).map(([k, [n]]) => el('button', { ariaPressed: String(k === tab), style: k === tab ? 'border-color:var(--accent);color:var(--accent)' : '', onclick: () => { Sound.fx('click'); wardrobe(k); } }, n))),
    el('div', { className: 'list', style: 'width:min(960px,100%);grid-template-columns:repeat(auto-fit,minmax(290px,1fr))' }, ...lists[tab][1].map(o => {
      const mine = has(o), on = now[tab] === o.id; return el('div', { className: 'item' }, pic(face(o), 64), el('div', {}, el('b', {}, o.n), mine ? '' : o.stars ? 'Earn ' + o.stars + ' stars on tour' : o.cost + ' flowers'), el('button', { disabled: on || !mine && (o.stars || d.flowers < o.cost), onclick: () => { if (!mine) { d.flowers -= o.cost; d.own.push(o.id); Sound.fx('buy'); } else Sound.fx('click'); d.wear[tab] = o.id; Kit.put(); wardrobe(tab); } }, on ? 'Wearing' : mine ? 'Wear' : o.stars ? 'Locked' : 'Buy'));
    }))]);
}
function flowerBook() {
  const k = D().kinds; Kit.popup('Flower book', [el('p', {}, 'The crowd throws these when you do well. Long streaks bring rare ones!'), el('div', { className: 'list' }, ...FLOWERS.map((f, i) => { const n = num(k[i]), im = pic(flowerArt(i), 40); if (!n) im.style.filter = 'brightness(0) opacity(.5)'; return el('div', { className: 'item' + (n ? '' : ' no') }, im, el('div', {}, el('b', {}, n ? f.n : '???'), n ? 'Caught ' + n : f.w < 11 ? 'Rare' : 'Not caught yet')); }))]);
}
const goHome = Kit.toTitle; Kit.toTitle = function () { wanted = null; goHome.call(this); };   // the title always offers the next act
Kit.run(game);
