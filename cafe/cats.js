'use strict';
/* Cat Potion Café: the guests. Every guest in these cafés is a cat, dressed for the place they are in.
   COATS are kinds of cats, dress() paints clothes and WARDROBE paints hats. */

/* ───────── Kinds of cats ───────── */
const COATS = [
  { fur: 'orange', pattern: 'tabby' }, { fur: 'orange', pattern: 'bicolor', eyes: '#ffd76a' }, { fur: 'cream', pattern: 'tabby' },
  { fur: 'grey', pattern: '', eyes: '#9be86a' },                                // Russian blue
  { fur: 'silver', pattern: 'tabby', fluff: 1 },                                // Norwegian forest cat
  { fur: 'brown', pattern: 'tabby', fluff: 1, eyes: '#ffc85a' },                // Maine coon
  { fur: 'white', pattern: 'calico' }, { fur: 'white', pattern: 'calico', bob: 1, eyes: '#ffd76a' },   // Japanese bobtail
  { fur: 'black', pattern: '', eyes: '#ffd75a' }, { fur: 'black', pattern: 'tuxedo', eyes: '#9be86a' },
  { fur: 'cream', pattern: 'points', eyes: '#6fc4ff' },                         // Siamese
  { fur: 'cream', pattern: 'points', fluff: 1, eyes: '#6fc4ff' },               // Himalayan
  { fur: '#d9a45e', pattern: 'spots', eyes: '#8fe08a' },                        // Bengal
  { fur: '#5a4452', pattern: 'tortie', eyes: '#ffc85a' },                       // tortoiseshell
  { fur: 'grey', pattern: 'bicolor', fold: 1, eyes: '#ffb84a' },                // Scottish fold
  { fur: 'white', pattern: '', fluff: 1, eyes: '#6fc4ff' },                     // Persian
  { fur: '#b97f56', pattern: '', eyes: '#a8e07a' },                             // Abyssinian
];
let lastCoat = -1;
// A random cat wearing one of these outfits, and never the same kind of cat twice in a row
function catGuest(outfits) {
  let i; do i = Math.floor(Math.random() * COATS.length); while (i === lastCoat); lastCoat = i;
  const o = outfits[Math.floor(Math.random() * outfits.length)]; return { animal: 'cat', hat: 'none', ...COATS[i], ...(typeof o === 'function' ? o() : o) };
}
const any = (...a) => a[Math.floor(Math.random() * a.length)];

/* ───────── Clothes. k = kind, c = main color, d = second color, e = third color ───────── */
const SLEEVELESS = ['vest', 'dress', 'overalls'];
function dress(p, w, cx, by, fx, back) {
  const q = ramp(w.c), d = ramp(w.d || '#fff4e0'), X = Math.round(cx + fx * .5), long = (wide, end = 11) => { p.poly([[X - 6, by - 8], [X + 6, by - 8], [X + wide, by + end], [X - wide, by + end]], q[2]); p.poly([[X - 6, by - 8], [X - 3, by - 8], [X - wide + 4, by + end], [X - wide, by + end]], q[3]); p.poly([[X + 4, by - 8], [X + 6, by - 8], [X + wide, by + end], [X + wide - 3, by + end]], q[1]); };
  const top = () => { p.ball(cx, by, 9.6, 9.8, w.c, .1); };
  if (w.k === 'sweater') {
    top(); p.atop(() => { for (let x = -9; x <= 9; x++) { p.dot(X + x, by - 1 + Math.abs(x % 4 - (x < 0 ? -2 : 2)) % 3, d[2]); if (x % 3 === 0) p.dot(X + x, by + 4, d[3]); } }); p.rect(cx - 8, by + 7, 16, 2, q[1]); p.ball(cx, by - 8, 6.5, 2.4, w.c, .5);
  }
  if (w.k === 'stripes') { top(); p.atop(() => { for (let y = -7; y < 9; y += 4) p.rect(cx - 10, by + y, 20, 2, d[2]); }); if (w.e) p.rect(cx - 8, by + 4, 16, 3, w.e).rect(X - 2, by + 4, 4, 3, '#ffd05a'); }
  if (w.k === 'plaid') { top(); p.atop(() => { for (let i = -8; i < 10; i += 5) p.rect(cx - 10, by + i, 20, 1, d[2]).rect(cx + i, by - 10, 1, 20, d[2]); }); if (!back) { p.rect(X - 1, by - 7, 2, 16, q[1]); for (let y = -4; y < 8; y += 4) p.dot(X, by + y, '#fff'); } }
  if (w.k === 'cardigan') { top(); if (!back) { p.poly([[X - 3, by - 8], [X + 3, by - 8], [X + 2, by + 2], [X - 2, by + 2]], d[2]); p.rect(X, by + 2, 1, 7, q[0]); for (const y of [3, 6]) p.rect(X + 2, by + y, 2, 1, w.e || '#ffe6a0'); p.rect(X - 7, by + 3, 4, 3, q[1]).rect(X - 7, by + 3, 4, 1, q[3]); } p.rect(cx - 8, by + 7, 16, 2, q[1]); }
  if (w.k === 'puffer') {                        // e = a climbing harness and rope
    top(); p.atop(() => { for (let y = -5; y < 10; y += 4) p.rect(cx - 10, by + y, 20, 1, q[0]).rect(cx - 10, by + y + 1, 20, 1, q[3]); }); if (!back) { p.rect(X, by - 8, 1, 17, d[2]); p.rect(X + 3, by - 4, 3, 2, d[3]); }
    if (w.e) { for (let i = 0; i < 16; i++) p.rect(cx - 8 + i, by - 7 + i * .8, 2, 2, i % 3 ? w.e : '#fff4e0'); p.rect(cx - 8, by + 4, 16, 2, '#4a4a6a').rect(X - 1, by + 4, 3, 3, '#dfe6f4'); } p.ball(cx, by - 8, 7.5, 2.8, w.c, .6);
  }
  if (w.k === 'vest') { top(); p.atop(() => { for (let y = -4; y < 10; y += 4) p.rect(cx - 10, by + y, 20, 1, q[1]); }); if (!back) { p.poly([[X - 3, by - 9], [X + 3, by - 9], [X, by - 2]], d[2]); p.rect(X, by - 2, 1, 11, q[0]); } }
  if (w.k === 'chuba') {                         // the long wrapped coat worn in the high Himalaya, with a woven sash
    long(9); if (!back) { p.poly([[X - 4, by - 8], [X + 4, by - 8], [X, by - 1]], w.e || '#fff0d0'); for (let i = 0; i < 9; i++) p.rect(X + 5 - i, by - 8 + i, 2, 1, d[2]); }
    p.rect(X - 8, by + 1, 16, 3, d[2]); for (let i = -7; i < 8; i += 3) p.rect(X + i, by + 1, 1, 3, d[4]); p.rect(X - 9, by + 9, 18, 2, d[2]).rect(X - 9, by + 9, 18, 1, d[3]);
  }
  if (w.k === 'apronskirt') {                    // a dress with a striped woven apron, called a pangden
    long(9); if (!back) { p.poly([[X - 4, by - 8], [X + 4, by - 8], [X, by - 2]], '#fff0d0'); ['#d9486f', '#ffd05a', '#4fa8a0', '#f58a4a', '#6f6fd0', '#8fce6a'].forEach((c, i) => p.rect(X - 5, by + 2 + i * 1.5, 10, 2, c)); for (const x of [-2, 2]) p.rect(X + x, by + 2, 1, 9, '#3a255055'); } p.rect(X - 7, by, 14, 2, d[2]);
  }
  if (w.k === 'kimono' || w.k === 'haori') {     // wrapped left side over right, tied with a wide obi
    const under = w.k === 'haori' ? d : q; long(8.5, 11);
    if (!back) {
      if (w.k === 'haori') p.poly([[X - 3, by - 8], [X + 3, by - 8], [X + 4, by + 11], [X - 4, by + 11]], under[2]);
      p.poly([[X - 3, by - 9], [X + 3, by - 9], [X, by - 3]], '#fffaf0'); for (let i = 0; i < 5; i++) p.rect(X - 4 + i * .8, by - 9 + i, 2, 1, w.e || '#fff4e4'); for (let i = 0; i < 8; i++) p.rect(X + 3 - i * .9, by - 9 + i, 2, 1, w.e || '#fff4e4');
    }
    if (w.k === 'kimono') { p.rect(X - 7, by - 1, 14, 5, d[2]).rect(X - 7, by - 1, 14, 1, d[3]).rect(X - 7, by + 1, 14, 1, w.e || '#ffe08a'); if (back) { p.ball(X - 4, by, 4, 3.4, w.d, .4); p.ball(X + 4, by, 4, 3.4, w.d, .4); p.rect(X - 1, by - 2, 3, 5, d[1]); } }
    else if (!back) p.rect(X - 3, by - 1, 6, 1, w.e || '#ffffff').rect(X - 1, by - 2, 2, 3, w.e || '#ffffff');
    if (w.dots) for (const [x, y] of [[-6, 8], [-2, 9], [4, 6], [6, 9], [-5, 5], [1, 6]]) { p.rect(X + x - 1, by + y, 3, 1, w.dots).rect(X + x, by + y - 1, 1, 3, w.dots); p.dot(X + x, by + y, '#ffe07a'); }
  }
  if (w.k === 'flight') {
    top(); p.rect(cx - 8, by + 3, 16, 2, q[0]); if (!back) { p.rect(X, by - 8, 1, 16, '#dfe8f8'); p.rect(X - 6, by - 4, 4, 1, '#f4e8b0'); p.ball(X + 4, by - 3, 2.2, 2.2, w.d || '#ff8a5a', .4); p.rect(X - 6, by + 5, 3, 3, q[1]).rect(X + 3, by + 5, 3, 3, q[1]); }
    else p.rect(cx - 5, by - 3, 10, 3, d[2]); p.ball(cx, by - 8, 6.5, 2, w.c, .5);
  }
  if (w.k === 'astro') {                         // a space suit, with the helmet left at the door
    p.ball(cx, by, 10.5, 10, w.c, .3); p.rect(cx - 9, by + 5, 18, 2, d[2]); if (!back) { p.rect(X - 5, by - 3, 10, 6, '#a9b8d4').rect(X - 5, by - 3, 10, 1, '#e8f0ff'); p.rect(X - 4, by - 1, 2, 2, '#ff7a6a').rect(X - 1, by - 1, 2, 2, '#7fe08a').rect(X + 2, by - 1, 2, 2, '#6fc4ff').rect(X - 4, by + 2, 8, 1, '#5f7098'); }
    else { p.rect(cx - 7, by - 6, 14, 11, '#d8e2f2').rect(cx - 7, by - 6, 14, 1, '#ffffff').rect(cx - 5, by - 3, 10, 2, d[2]); } p.ball(cx, by - 8, 9, 2.8, '#b8c6de', .4); p.rect(cx - 8, by - 8, 16, 1, '#f4f8ff');
  }
  if (w.k === 'diver') {                         // an old-fashioned diving suit with a brass collar
    p.ball(cx, by, 10.2, 10, w.c, .1); p.rect(cx - 9, by + 4, 18, 3, '#6b4438').rect(X - 2, by + 4, 4, 3, '#ffd05a'); if (!back) { p.rect(X - 5, by - 1, 4, 4, '#8a8298').rect(X + 2, by - 1, 4, 4, '#8a8298'); } else { p.ball(cx - 4, by - 1, 3.4, 6, '#d99a34'); p.ball(cx + 4, by - 1, 3.4, 6, '#d99a34'); }
    p.ball(cx, by - 7, 10, 3.6, '#d99a34', .4); for (const i of [-7, -3, 1, 5]) p.rect(cx + i, by - 6, 2, 2, '#fff0b0');
  }
  if (w.k === 'coat') { long(9, 10); if (!back) { p.rect(X, by - 7, 1, 17, q[0]); for (const y of [-3, 1, 5]) p.rect(X - 3, by + y, 2, 1, w.e || '#ffe6a0').rect(X + 2, by + y, 2, 1, w.e || '#ffe6a0'); p.poly([[X - 6, by - 9], [X, by - 9], [X - 3, by - 4]], q[3]); p.poly([[X, by - 9], [X + 6, by - 9], [X + 3, by - 4]], q[3]); } p.ball(cx, by - 8, 7, 2.4, w.c, .6); }
  if (w.k === 'dress') { long(10, 9); p.rect(X - 7, by, 14, 2, d[2]); for (const [x, y] of [[-6, 6], [-1, 4], [4, 7], [-3, 8], [7, 6], [1, 8]]) p.rect(X + x, by + y, 2, 2, d[2]); if (!back) p.poly([[X - 3, by - 8], [X + 3, by - 8], [X, by - 4]], w.e || '#fff4e4'); }
  if (w.k === 'overalls') { p.ball(cx, by - 1, 9.4, 9, w.d || '#fff4e0', .1); p.atop(() => p.rect(cx - 10, by + 1, 20, 12, q[2])); p.rect(X - 5, by - 5, 10, 8, q[2]).rect(X - 5, by - 5, 10, 1, q[3]).rect(X - 6, by - 9, 2, 6, q[1]).rect(X + 4, by - 9, 2, 6, q[1]); if (!back) p.rect(X - 2, by - 2, 5, 3, q[1]).dot(X - 5, by - 4, '#ffe07a').dot(X + 4, by - 4, '#ffe07a'); }
  if (w.k === 'floral') { top(); p.atop(() => { for (const [x, y] of [[-6, -4], [-2, 1], [4, -3], [6, 3], [-5, 5], [1, 6]]) { p.rect(cx + x - 1, by + y, 3, 1, d[2]).rect(cx + x, by + y - 1, 1, 3, d[2]); p.dot(cx + x, by + y, '#ffe07a'); } }); if (!back) { p.poly([[X - 3, by - 9], [X + 3, by - 9], [X, by - 3]], '#fff4e4'); p.rect(X, by - 3, 1, 12, q[1]); } }
}

/* ───────── Hats, painted between the ears ───────── */
const WARDROBE = {
  beanie(p, x, y, fx, back, c) { p.ball(x, y, 9.5, 6, c, .1); for (let i = -8; i <= 8; i += 3) p.rect(x + i, y - 4 + Math.abs(i) * .3, 1, 6, c[1]); p.rect(x - 10, y + 2, 20, 3, c[3]).rect(x - 10, y + 4, 20, 1, c[1]); p.ball(x, y - 7, 3, 3, '#fff6e6', .4); },
  watch(p, x, y, fx, back, c) { p.ball(x, y + 1, 9.5, 5.5, c, .1); p.rect(x - 10, y + 2, 20, 4, c[3]); for (let i = -9; i < 10; i += 3) p.rect(x + i, y + 2, 1, 4, c[1]); },
  // knitted hat with ear flaps, with room for the cat's ears
  flaps(p, x, y, fx, back, c) { p.ball(x, y, 9.5, 6.5, c, .1); p.rect(x - 10, y + 2, 20, 3, '#fff0d0'); for (let i = -9; i < 10; i += 4) p.rect(x + i, y + 2, 2, 2, c[1]); for (let i = -6; i < 8; i += 4) p.dot(x + i, y - 1, '#ffd97a').dot(x + i + 1, y - 2, '#ffd97a'); p.ball(x, y - 7, 2.4, 2.4, '#ffd97a', .3); for (const s of [-1, 1]) { p.ball(x + s * 13, y + 11, 2.6, 5, c); p.rect(x + s * 13 - 1, y + 16, 2, 7, '#fff0d0'); p.ball(x + s * 13, y + 24, 1.8, 1.8, '#ffd97a'); } },
  // the patterned cloth cap many people wear in Nepal
  topi(p, x, y, fx, back, c) { p.poly([[x - 9, y + 4], [x - 8, y - 4], [x + 5, y - 7], [x + 9, y + 4]], c[2]); for (let j = -5; j < 4; j += 3) for (let i = -7; i < 8; i += 3) if (j > -4 || i > 0) p.dot(x + i + (j & 1), y + j, i % 2 ? '#fff4e0' : '#ffd05a'); p.rect(x - 9, y + 3, 18, 2, c[1]); },
  beret(p, x, y, fx, back, c) { p.ball(x + 2, y, 12, 4.6, c, .3); p.rect(x - 8, y + 3, 16, 2, c[1]); p.rect(x + 2, y - 6, 2, 3, c[1]); },
  blossom(p, x, y) { petals(p, x + 10, y + 3, 5, 3, 2.4, '#ff8fb4', '#ffe07a'); petals(p, x + 4, y, 5, 2, 1.6, '#fff0f4', '#ffd05a'); for (const i of [0, 1, 2]) p.rect(x + 13 + (i & 1), y + 6 + i * 2, 2, 1, i % 2 ? '#fff0f4' : '#ff8fb4'); },
  cap(p, x, y, fx, back, c) { p.ball(x, y, 9.5, 6, c, .2); if (!back) { p.ball(x + fx * 2, y + 4, 10, 2.4, c, .5); p.ball(x + fx, y - 1, 2.4, 2.2, '#fff4e0', .4); } else p.rect(x - 4, y + 3, 8, 2, c[1]); },
  headset(p, x, y, fx, back) { for (let i = 0; i < 22; i++) { const a = Math.PI + i / 21 * Math.PI; p.rect(x + Math.cos(a) * 14 - 1, y + 9 + Math.sin(a) * 12, 2, 2, i % 5 ? '#4a5878' : '#a8b8d8'); } p.ball(x - 14, y + 11, 3, 4, '#5f7098'); p.ball(x + 14, y + 11, 3, 4, '#5f7098'); if (!back) { for (let i = 0; i < 7; i++) p.dot(x - 14 + i, y + 15 + i * .5, '#4a5878'); p.ball(x - 7, y + 19, 1.6, 1.4, '#ff8a6a', .4); } },
  headlamp(p, x, y, fx, back, c) { p.rect(x - 12, y + 2, 24, 3, c[2]).rect(x - 12, y + 2, 24, 1, c[3]); if (!back) { p.ball(x + fx, y + 3, 4, 3.6, '#5a6888'); p.flat(x + fx, y + 3, 2.4, 2.2, '#fff8c0'); } },
  // goggles pushed up on the forehead, for the snow or the sea
  goggles(p, x, y, fx, back, c) { p.rect(x - 13, y + 1, 26, 3, c[1]); if (back) return; for (const s of [-1, 1]) { p.ball(x + fx + s * 5, y + 1, 5, 4, c[2], .3); p.flat(x + fx + s * 5, y + 1, 3.4, 2.6, '#8fe0f4'); p.rect(x + fx + s * 5 - 2, y - 1, 2, 1, '#ffffff'); } },
  // a brass diving helmet with its little front window open
  helmet(p, x, y, fx, back, c, look) {
    const X = x + fx, Y = y + 9, keep = p.g.getImageData(0, 0, 56, 68), q = ramp('#e0a240'); p.ball(x, Y - 1, 17.5, 15.5, '#e0a240', .3);
    for (const s of [-1, 1]) { p.ball(x + s * 16, Y - 1, 3, 4, '#c98a34', .3); p.flat(x + s * 16, Y - 1, 1.4, 2, '#8fe0f4'); } p.ball(x, Y - 16, 5, 2.6, '#c98a34', .4); p.rect(x - 14, Y + 11, 28, 3, q[1]).rect(x - 14, Y + 11, 28, 1, q[4]);
    if (back) return; const t = document.createElement('canvas'); t.width = 56; t.height = 68; t.getContext('2d').putImageData(keep, 0, 0);
    p.flat(X, Y + 1, 13, 10.6, q[0]); p.g.save(); p.g.beginPath(); p.g.ellipse(X, Y + 1, 11.4, 9.2, 0, 0, TAU); p.g.clip(); p.g.drawImage(t, 0, 0); p.g.restore(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .4; p.dot(X + Math.cos(a) * 12.4, Y + 1 + Math.sin(a) * 10, '#fff0b0'); }
  },
  pirate(p, x, y, fx, back, c) { p.poly([[x - 17, y + 4], [x - 11, y - 4], [x, y - 10], [x + 11, y - 4], [x + 17, y + 4], [x, y + 1]], '#3f3a5c'); p.poly([[x - 17, y + 4], [x - 11, y - 4], [x, y - 10], [x, y - 7], [x - 10, y - 2]], '#5f5a88'); for (let i = -16; i <= 16; i++) p.rect(x + i, y + 3 - (1 - Math.abs(i) / 16) * 3, 1, 1, '#ffd05a'); if (!back) { p.ball(x, y - 4, 2.4, 2, '#fff6e6', .5); for (const s of [-1, 0, 1]) p.ball(x + s * 2.6, y - 7 + Math.abs(s), 1.2, 1.2, '#fff6e6', .5); } },
  glasses(p, x, y, fx, back) { if (back) return; for (const s of [-1, 1]) { const X = x + fx + s * (fx ? 6 : 7), Y = y + 10; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; p.dot(X + Math.cos(a) * 4.6, Y + Math.sin(a) * 4.4, '#5a3f4c'); } } p.rect(x + fx - 2, y + 9, 4, 1, '#5a3f4c'); },
  sunnies(p, x, y, fx, back) { if (back) return; for (const s of [-1, 1]) { p.ball(x + fx + s * 6.5, y + 9.5, 5, 4, '#3f3a5c', .2); p.rect(x + fx + s * 6.5 - 3, y + 7, 2, 2, '#a8b8e8'); } p.rect(x + fx - 3, y + 8, 6, 1, '#3f3a5c'); },
};

/* ───────── What guests wear in the first two cafés ───────── */
const FOREST_CLOTHES = [
  () => ({ wear: { k: 'cardigan', c: any('#6f8f5a', '#a8604a', '#7a6a9a'), d: '#fff0d8' }, hat: any('none', 'flowers', 'glasses') }), () => ({ wear: { k: 'plaid', c: any('#b8504a', '#4f7f6a'), d: '#ffd9a0' }, hat: any('none', 'watch', 'none'), hatColor: '#6f8f5a' }),
  () => ({ wear: { k: 'sweater', c: any('#d98a4a', '#8a6fb0', '#4f8f8a'), d: '#fff0d0' }, hat: any('none', 'beret', 'bow'), hatColor: '#a8504a' }), () => ({ wear: { k: 'overalls', c: '#5f7fa8', d: '#ffe4b8' }, hat: any('none', 'flowers') }),
  () => ({ scarf: any('#e2574f', '#5fa8d8', '#e8b84a', '#8f6fd0') }), () => ({ wear: { k: 'dress', c: any('#c96f8a', '#6fa07a'), d: '#fff0d8' }, hat: any('flowers', 'bow') }),
];
const OCEAN_CLOTHES = [
  () => ({ wear: { k: 'stripes', c: '#fff8ee', d: any('#4f7fc0', '#e0605a') }, hat: any('none', 'straw', 'beret'), hatColor: '#4f7fc0' }), () => ({ wear: { k: 'floral', c: any('#3fa8b0', '#f08a5a', '#5f8fd8'), d: '#fff4e4' }, hat: any('sunnies', 'none', 'straw') }),
  () => ({ wear: { k: 'dress', c: any('#ff9a8a', '#ffd06a', '#7fc8d8'), d: '#fffaf0' }, hat: any('straw', 'bow', 'flowers') }), () => ({ wear: { k: 'overalls', c: '#4f7fa8', d: '#fff4e0' }, hat: any('none', 'cap'), hatColor: '#ef6a62' }), () => ({ hat: any('straw', 'sunnies') }),
  () => ({ wear: { k: 'stripes', c: '#fff4e4', d: '#c8484f', e: '#4a3a58' }, hat: 'pirate' }),
];
const CAT_LINES = ['Purrr...', 'Mew!', 'Mrrp?', 'So cozy!'];

/* ───────── Kinds of guests ─────────
   Each café has a list of these. odds = how often this kind comes, look() picks an outfit, lines = little things it says.
   Now and then someone who is NOT a cat tries hard to blend in. That kind adds blend: true and its own art(look, dir, frame, mood),
   which gives back a 56 x 68 picture. It should always look like its own silly self, with clip-on ears that fool nobody. */
const cats = (outfits, odds = 5, lines = CAT_LINES) => ({ odds, look: () => catGuest(outfits), lines });
const blendArt = {};         // finished pictures, so each one is only painted once
function blender(name, paint, lines, hello, odds = 1.5) {
  return { odds, blend: true, lines, hello, look: () => ({ kind: name }), art(look, dir, frame, mood) {
    const k = [name, dir, frame, mood].join(); if (blendArt[k]) return blendArt[k];
    const p = new Px(56, 68), side = dir === 'right' ? 4 : dir === 'left' ? -4 : 0; paint(p, { x: 28, side, back: dir === 'back', step: [0, 1, 0, -1][frame], bob: frame % 2 ? -1 : 0, blink: mood === 'blink', happy: mood === 'happy' }); return blendArt[k] = p.outline().c;
  } };
}
// A plastic headband with clip-on ears. y is where the band sits, w is how far apart the ears are
function clipEars(p, x, y, w, color = '#4a3a58') {
  for (let i = 0; i < 24; i++) { const a = Math.PI + i / 23 * Math.PI; p.rect(x + Math.cos(a) * w, y + Math.sin(a) * 4, 2, 2, color); }
  for (const s of [-1, 1]) { const X = x + s * w * .62; p.poly([[X - 5, y - 2], [X + 5, y - 2], [X + s * 2, y - 11]], color); p.poly([[X - 2, y - 3], [X + 3, y - 3], [X + s, y - 8]], '#ff9cb8'); p.rect(X - 2, y - 2, 4, 2, '#ffd05a'); }
}
const penWhiskers = (p, x, y, w, c = '#3a2538') => { for (const s of [-1, 1]) for (const d of [-2, 1]) for (let i = 0; i < 5; i++) p.dot(x + s * (w + i), y + d + (i > 2 ? Math.sign(d) : 0), c); };

const MORE_CAFES = {}, MORE_NAMES = {};      // each new café file adds itself to these
