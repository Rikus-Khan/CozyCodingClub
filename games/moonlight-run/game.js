'use strict';
/* Moonlight Run: a wolf races through the night, jumping logs and grabbing moons. */
const FUR = '#aab4d6';
// The running wolf. leg says where the legs are in their stride, and air is the jumping pose.
const wolfRun = (leg, air) => art('run' + leg + air, 58, 40, p => {
  const r = ramp(FUR), limb = (x, y, a, c) => { for (let i = 0; i < 12; i++) p.ball(x + Math.sin(a) * i, y + Math.cos(a) * i * .95, 2.3 - i * .08, 1.8, c); }, ph = leg / 6 * TAU, sw = air ? 0 : 1;
  const A = [air ? -1 : Math.sin(ph) * .9, air ? -.8 : Math.sin(ph + .7) * .9, air ? 1 : Math.sin(ph + 3) * .9, air ? 1.2 : Math.sin(ph + 3.7) * .9], bob = sw * Math.sin(ph * 2) * .8, dark = mix(FUR, '#2a1a4a', .4);
  limb(18, 24 + bob, A[1], dark); limb(38, 24 + bob, A[3], dark);
  for (let i = 0; i < 12; i++) p.ball(14 - i, 18 + bob + Math.sin(ph + i * .4) * 1.6 - i * .25, 2.2 + Math.sin(i / 11 * Math.PI) * 2.4, 2 + Math.sin(i / 11 * Math.PI) * 2, i > 8 ? '#f0f3ff' : FUR);
  p.ball(26, 20 + bob, 13, 6.6, FUR); p.ball(36, 19 + bob, 8, 7.6, FUR); p.flat(35, 23 + bob, 6, 3, '#eef1ff');
  limb(16, 23 + bob, A[0], FUR); limb(35, 24 + bob, A[2], FUR);
  p.poly([[37, 10 + bob], [38, 1 + bob], [43, 8 + bob]], r[1]); p.poly([[42, 9 + bob], [44, 0 + bob], [48, 8 + bob]], r[2]);
  p.ball(39, 15 + bob, 5.5, 6, FUR); p.ball(44, 12 + bob, 7, 6, FUR); p.ball(50, 14.5 + bob, 4.6, 2.8, '#f0f3ff', .4); p.rect(53, 12 + bob, 3, 2, '#2a1a30'); p.rect(45, 9 + bob, 3, 4, '#2a1a30').rect(45, 9 + bob, 1, 2, '#fff');
  p.ball(39, 20 + bob, 5, 2.4, '#ff6f96', .3); p.poly([[36, 19 + bob], [28, 15 + bob + Math.sin(ph) * 2], [30, 22 + bob]], '#e0557c');
}, true);
const logArt = () => art('log', 30, 20, p => { p.rect(4, 3, 20, 14, '#8a5a3c').rect(4, 3, 20, 4, '#a97650').rect(4, 13, 20, 4, '#66402f'); p.ball(24, 10, 4.5, 7, '#d8a878', .2); p.flat(24, 10, 2.2, 3.6, '#b07c54'); p.ball(9, 3, 4, 2, '#6fbf5c'); }, true);
const stumpArt = () => art('stump', 28, 34, p => { p.poly([[6, 4], [21, 4], [25, 32], [2, 32]], '#7a4f38'); p.poly([[6, 4], [12, 4], [9, 32], [2, 32]], '#96684a'); p.flat(13.5, 5, 8, 3, '#e0b588'); p.flat(13.5, 5, 4, 1.5, '#b98a5e'); shroom(p, 22, 32, 9, '#e8504f'); }, true);
const owlArt = f => art('owl' + f, 36, 26, p => { for (const s of [-1, 1]) p.poly([[18 + s * 5, 11], [18 + s * 16, f ? 3 : 19], [18 + s * 6, 18]], '#7a5a78'); p.ball(18, 14, 7.5, 8.5, '#a17c98'); p.poly([[11, 8], [12, 2], [16, 6]], '#7a5a78'); p.poly([[25, 8], [24, 2], [20, 6]], '#7a5a78'); p.ball(14.6, 11, 3.2, 3.2, '#ffe28a', .6); p.ball(21.4, 11, 3.2, 3.2, '#ffe28a', .6); p.rect(14, 10, 2, 3, '#241628').rect(21, 10, 2, 3, '#241628').rect(17, 13, 2, 2, '#ffa94d'); p.flat(18, 18, 4, 3, '#dcc3d2'); }, true);
const SKIES = [['#0d0e33', '#1d1c55', '#3a2f78', '#6a4a92'], ['#07203a', '#0d4a5c', '#1f8a7c', '#6fd0a0'], ['#1c1746', '#5a2f78', '#c2557e', '#ffb27a']];
const PLACES = ['Moonlit forest', 'Northern lights', 'Sunrise hills'];

const game = {
  id: 'moonlight-run', title: 'Moonlight Run', about: 'Race through the forest at night. Jump the logs and grab the moons!',
  how: 'Tap or press Space to jump. Do it again in the air for a double jump. A glowing golden moon gives you a shield.',
  colors: { deep: '#12123a', panel: '#1e1c50', line: '#4a479a', accent: '#ffe28a' }, place: 'forest',
  music: { step: .17, busy: .5, drum: true, chords: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]], scale: [69, 72, 74, 76, 79, 81, 84] },
  icon(p) { sky(p, ['#1d1c55', '#6a4a92'], 0, 42, 42); bigMoon(p, 21, 17, 13); pine(p, 5, 40, 26, '#2c4a5e'); pine(p, 38, 40, 22, '#2c4a5e'); p.rect(0, 36, 42, 6, '#2f6a58'); p.g.drawImage(wolfRun(0, 1), 0, 9, 42, 29); },
  init() { S = { x: 0, y: 0, vy: 0, jumps: 0, things: [], next: 1.4, speed: 150, hearts: 3, safe: 0, shield: 0, moons: 0, streak: 0, place: 0, fade: 1 }; },
  stats() { return [['flag', Kit.score + ' points'], ['moon', S.moons], ['heart', S.hearts]]; },
  ground: () => H - (tall() ? 120 : 48),
  act() { if (S.jumps < 2) { S.vy = S.jumps ? -265 : -310; Sound.fx('jump', S.jumps); Kit.burst(80, this.ground() - S.y, 6, ['#cfd6ff', '#8f9bd0'], { v: 30, g: 60 }); S.jumps++; } },
  step(dt) {
    S.speed = Math.min(330, S.speed + dt * 2.6); const v = S.speed * (tall() ? .8 : 1); S.x += v * dt; S.safe -= dt; S.shield = Math.max(0, S.shield - dt); S.fade = Math.min(1, S.fade + dt / 3);
    S.vy += 820 * dt; S.y -= S.vy * dt; if (S.y <= 0) { if (S.jumps) Sound.fx('land'); S.y = 0; S.vy = 0; S.jumps = 0; }
    const place = Math.floor(S.x / 5000) % 3; if (place !== S.place) { S.old = S.place; S.place = place; S.fade = 0; Kit.float(W / 2, 70, PLACES[place], '#fff'); Sound.fx('good'); }
    if ((S.next -= dt) < 0) {
      S.next = Math.max(.95, 1.45 - S.speed / 700) + Math.random() * .8; const X = W + 30, k = S.x < 900 ? 0 : rand(10);
      if (k < 5) S.things.push({ k: 'log', x: X, y: 0, w: 22, h: 15 }); else if (k < 8) S.things.push({ k: 'stump', x: X, y: 0, w: 17, h: 27 }); else S.things.push({ k: 'owl', x: X, y: 46, w: 20, h: 16 });
      const under = k >= 8; if (rand(4)) for (let i = 0; i < 4; i++) S.things.push({ k: 'moon', x: X - 36 + i * 26, y: under ? 6 : 42 + Math.sin((i + .5) / 4 * Math.PI) * 22, w: 16, h: 16 });
      if (S.x > 2500 && !rand(9)) S.things.push({ k: 'gold', x: X + 90, y: 74, w: 20, h: 20 });
    }
    const me = { x: 64, y: S.y + 2, w: 34, h: 20 };
    for (const o of S.things) {
      o.x -= v * dt; if (o.gone || !(me.x < o.x + o.w && me.x + me.w > o.x && me.y < o.y + o.h && me.y + me.h > o.y)) continue; const Y = this.ground() - o.y - 8;
      if (o.k === 'moon') { o.gone = true; S.moons++; S.streak = Math.min(8, S.streak + 1); Kit.score += 10; Sound.fx('coin', S.streak); Kit.burst(o.x + 8, Y, 7, ['#ffe28a', '#fff6d0']); }
      else if (o.k === 'gold') { o.gone = true; S.shield = 7; Kit.score += 50; Sound.fx('gem'); Kit.float(o.x, Y, 'Moon shield!'); Kit.burst(o.x + 8, Y, 24, ['#ffd84f', '#fff'], { v: 110 }); }
      else if (S.shield > 0) { o.gone = true; Kit.score += 20; Sound.fx('dig'); Kit.float(o.x, Y, '+20'); Kit.burst(o.x + 8, Y, 18, ['#8a5a3c', '#d8a878', '#ffe28a'], { v: 120 }); }
      else if (S.safe <= 0) { S.hearts--; S.safe = 1.6; S.streak = 0; Kit.shake = 8; Sound.fx('bad'); Kit.burst(84, this.ground() - S.y - 14, 14, ['#ff6f96', '#ffd0dc']); if (!S.hearts) { Kit.score += Math.floor(S.x / 100); return Kit.over('What a run!'); } }
    }
    S.things = S.things.filter(o => !o.gone && o.x > -40); if (S.shield && Math.random() < .3) Kit.burst(70, this.ground() - S.y - 14, 1, ['#ffe28a'], { v: 20, g: 0 });
  },
  overNote: () => 'You ran ' + Math.floor(S.x / 40) + ' meters and caught ' + S.moons + ' moons.',
  scene(i) {
    G.drawImage(art('sky' + i, W, H, (p, r) => { sky(p, SKIES[i]); if (i < 2) stars(p, r, 130, H * .7); if (i === 2) { p.ball(W * .72, this.ground() - 46, 30, 30, '#ffd890', .8); } else bigMoon(p, W * .78, 52, 22); }), 0, 0);
    if (i === 1) for (let k = 0; k < 3; k++) for (let x = 0; x < W; x += 3) { const y = 46 + k * 20 + Math.sin(x / 40 + T * .5 + k) * 14 + Math.sin(x / 17 - T * .3) * 5; G.globalAlpha *= .16; box(x, y, 3, 34 + Math.sin(x / 23 + T) * 12, ['#7dffc0', '#6fe0ff', '#c79bff'][k]); G.globalAlpha /= .16; }
  },
  draw() {
    const g = this.ground(), x = Kit.state === 'title' ? T * 60 : S.x, i = S.place;
    if (S.fade < 1 && S.old != null) { this.scene(S.old); G.globalAlpha = S.fade; } this.scene(i); G.globalAlpha = 1;
    const hue = [['#3c3a78', '#2f3f66', '#24465a'], ['#1d5468', '#1c5a5c', '#1a5648'], ['#6b3f7c', '#6a4470', '#4c4a5e']][i];
    scroll(layer('hills' + i, 480, 120, p => { const r = ramp(hue[0]); for (const [a, b, c] of [[60, 70, 90], [200, 95, 120], [340, 60, 100], [430, 80, 70]]) p.poly([[a - c, 120], [a, 120 - b], [a + c, 120]], r[2]).poly([[a, 120 - b], [a + c, 120], [a + 12, 120]], r[1]); }), x * .1, g - 116);
    scroll(layer('far' + i, 480, 130, (p, r) => { for (let k = 0; k < 17; k++) pine(p, k * 28 + r() * 14, 130, 62 + r() * 34, hue[1]); }), x * .25, g - 128);
    scroll(layer('near' + i, 640, 180, (p, r) => { for (let k = 0; k < 9; k++) pine(p, k * 71 + r() * 30, 180, 110 + r() * 60, hue[2]); }), x * .5, g - 178);
    for (let k = 0; k < 9; k++) { const fx = ((k * 97 - x * .7) % (W + 40) + W + 40) % (W + 40) - 20, fy = g - 24 - (k * 37) % 80 + Math.sin(T * 1.3 + k) * 8; glow(fx, fy, 9, '#d8ff8a', .3 + Math.sin(T * 3 + k * 2) * .3); }
    scroll(layer('ground' + i, 480, 130, (p, r) => { const q = ramp(['#3f7a5c', '#2f8068', '#8a7a52'][i]); p.rect(0, 0, 480, 130, q[1]).rect(0, 0, 480, 5, q[3]).rect(0, 5, 480, 4, q[2]); for (let k = 0; k < 70; k++) p.rect(r() * 480, 12 + r() * 110, 3 + r() * 8, 2, q[r() < .5 ? 0 : 2]); grass(p, r, 3, 480, 130, ['#4f9a68', '#3fa07c', '#b89a5c'][i]); for (let k = 0; k < 5; k++) shroom(p, k * 97 + 20 + r() * 30, 26 + r() * 12, 8, ['#3fd8c2', '#e8504f'][k % 2]); }), x, g - 2);
    for (const o of S.things) {
      const Y = g - o.y; if (o.k === 'log') spr(logArt(), o.x + 11, Y - 7); else if (o.k === 'stump') spr(stumpArt(), o.x + 9, Y - 14); else if (o.k === 'owl') { glow(o.x + 10, Y - 8, 26, '#c9a0ff', .4); spr(owlArt(Math.floor(T * 6) % 2), o.x + 10, Y - 8 + Math.sin(T * 5) * 2); }
      else { const b = Math.sin(T * 4 + o.x / 30) * 2, big = o.k === 'gold'; glow(o.x + 8, Y - 8 + b, big ? 34 : 18, '#ffe28a', big ? .9 : .6); spr(icon('moon'), o.x + 8, Y - 8 + b, { s: big ? 1.5 : 1 }); }
    }
    if (S.shield > 0 && (S.shield > 1.5 || Math.floor(T * 8) % 2)) glow(82, g - S.y - 15, 44, '#ffe28a', .8);
    G.globalAlpha = .35; box(62, g - 1, Math.max(12, 38 - S.y / 4), 3, '#0a1428'); G.globalAlpha = 1;
    if (!(S.safe > 0 && Kit.state === 'play' && Math.floor(T * 12) % 2)) spr(wolfRun(S.y > 0 ? 0 : Math.floor(x / 14) % 6, S.y > 0 ? 1 : 0), 80, g - S.y - 15, { rot: S.y > 0 ? clamp(S.vy / 1500, -.22, .22) : 0 });
  },
};
Kit.run(game);
