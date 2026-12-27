'use strict';
/* Cat Potion Café: money. What potions cost, what helpers earn, ingredients to stock, buying new locations, and coins from cafés you've finished.
   To open the next café you need two things: a full team of 5 helpers, and enough coins to buy its location. */

/* ───────── Prices. Easy to change! One number for each café, in travel order ───────── */
const PAY = [1, 2, 3, 5, 8, 13, 20, 30, 50, 80, 130, 200, 320, 500, 800, 1300, 2000, 3200, 5000, 8000];               // potions, wages and tips are worth this many times more in each café
const SHELF_PRICE = [6, 7, 8, 9];                      // what one ingredient adds to a potion's price: top shelf first, lower shelves cost more
const WAGE = { taker: 1, server: 2, gather: 3, mixer: 5, finisher: 6 };   // coins a helper earns for each drink they work on. All together must be less than the cheapest potion (3 top shelf ingredients)
const HIRE_AT = [5, 10, 15, 20, 25];                   // hiring is free! These are the orders you need for your 1st, 2nd, 3rd, 4th and 5th helper
const UPGRADE_COST = [200, 450];                       // the first and second upgrade for a helper (times PAY)
const STOCK_COST = [25, 60, 140, 240];                 // new ingredients in the first café
const LOCATION_COST = [0, 350, 1500, 2500, 4200, 8500, 25000, 28000, 55000, 100000, 170000, 300000, 480000, 800000, 1300000, 2200000, 3500000, 6000000, 9500000, 15000000];    // buying each location. The first one is already yours
const PRICE_UP = [1, 5, 9, 17, 30, 95, 85, 140, 225, 360, 570, 900, 1450, 2300, 3700, 6000, 9500, 15000, 24000, 38000];        // ingredients to stock cost this many times more in each café
const TOP_LEVEL = 3, FAST = [1, 1.3, 1.6];             // helper levels, and how fast each level is
const RATE_MINUTES = 10, RATE_LEAST = 3;               // a café's pay is your average over the last 10 minutes there (at least 3)
const OLD_RATE = 55;                                   // coins a minute (times PAY) for cafés finished before the game kept track
const STREAK_MOST = 6;                                 // the most extra coins a streak of perfect orders adds to each drink
const SPECIAL = { every: 8, first: 9, bonus: 20 };     // a special guest comes about every 8 orders, after order 9, and leaves a big tip

// Reads a price from a list. A café past the end of the list costs 1.6 times more than the one before it, so new cafés always work
const priceIn = (list, i) => i < list.length ? list[i] : Math.round(list[list.length - 1] * 1.6 ** (i - list.length + 1));
const spotOn = n => STOPS.indexOf(n), tidy = v => v < 100 ? Math.round(v / 5) * 5 : v < 1000 ? Math.round(v / 10) * 10 : Math.round(v / 50) * 50;
const teamIn = n => mode === 'free' ? save.freeTeam : save.team[n] = save.team[n] || {};
const teamSize = n => HELPERS.filter(h => (save.team[n] || {})[h.id]).length;
const hireAt = (n = cafe) => HIRE_AT[Math.min(HIRE_AT.length - 1, teamSize(n))];
const upgradeCost = (h, n = cafe) => tidy(UPGRADE_COST[(save.team[n][h.id] || 1) - 1] * priceIn(PAY, spotOn(n)));
const locationCost = n => tidy(priceIn(LOCATION_COST, spotOn(n)));      // the price to buy café n
const nextCafe = n => STOPS[spotOn(n) + 1];

/* ───────── Ingredients ───────── */
// Works out which shelf every jar is on, once for each café. A café without shelves, like Robot City's belt, gets dearer along the line instead
function shelves(n) {
  const c = CAFES[n]; if (c.shelf) return c.shelf; const rows = [...new Set(c.jars.map(j => j.y))].sort((a, b) => a - b).filter((y, i, all) => !i || y - all[i - 1] > 6), out = {};
  c.jars.forEach((j, i) => out[j.k] = rows.length < 2 ? (c.shop.includes(j.k) ? 2 : i < 3 ? 0 : 1) : rows.filter(y => j.y - y > -1).length - 1); return c.shelf = out;
}
const worth = (k, n = cafe) => priceIn(SHELF_PRICE, shelves(n)[k] || 0) * priceIn(PAY, spotOn(n));      // what one of these adds to a potion's price
const priceOf = (r, n = cafe) => r.items.reduce((a, k) => a + worth(k, n), 0);
// Mixing or serving the wrong potion costs the shop its ingredients. You never go below 0 coins. The tutorial and free play are for practice
function wasted(items) {
  if (mode !== 'challenge' || tutorial) return ''; const lost = Math.min(save.coins, items.reduce((a, k) => a + worth(k), 0)); if (!lost) return '';
  save.coins -= lost; showMoney(); return ' You lost ' + lost + (lost === 1 ? ' coin' : ' coins') + ' of ingredients.';
}
const toStock = (n = cafe) => CAFES[n].jars.map(j => j.k).filter(k => CAFES[n].shop.includes(k));
const stocked = k => mode !== 'challenge' || !here.shop.includes(k) || !!save.stock[k];
const stockCost = (k, n = cafe) => tidy(priceIn(STOCK_COST, CAFES[n].shop.indexOf(k)) * priceIn(PRICE_UP, spotOn(n)));
function buyStock(k) {
  if (stocked(k) || !yours(cafe) || save.coins < stockCost(k)) return false;
  save.coins -= stockCost(k); save.stock[k] = 1; bought('stock ' + k); const j = jar(k); Sound.fx('good'); sparkle(j.x, j.y - 14, '#ffe27a', 16); return true;
}
function askStock(k) {
  const cost = stockCost(k), b = button('Buy for ' + cost + ' coins', () => { if (buyStock(k)) { closePop(); toast('Now you have ' + NAMES[k] + '! Guests can order new potions.'); } }, 'main'); b.disabled = save.coins < cost;
  popup('A new ingredient', [row(img(icon(k), 88)), para('You can stock ' + NAMES[k] + ' for ' + cost + ' coins. You pay once and the jar stays full. Each one adds ' + worth(k) + ' coins to the price of a potion.'), para(b.disabled ? 'You have ' + save.coins + ' coins. Keep serving, you will get there!' : 'You have ' + save.coins + ' coins.'), row(b, button('Not now', closePop))], { escape: closePop });
}

/* ───────── Hiring ───────── */
const lookOf = h => (here.crew && here.crew[h.id]) || h.look;
const levelOf = id => teamIn(cafe)[id] || 1;
const cannotHire = () => count() < hireAt() ? 'At ' + hireAt() + ' orders' : '';
const wageOf = (h, n = cafe) => WAGE[h.id] * priceIn(PAY, spotOn(n));
// Helpers on a break stay on your team, but they don't work or earn a wage until you call them back
const restIn = n => mode === 'free' ? {} : save.rest[n] = save.rest[n] || {};
function hire(h) {
  const team = teamIn(cafe); if (team[h.id] || !yours(cafe) || (mode === 'challenge' && cannotHire())) return;
  team[h.id] = 1; bought('hire ' + h.id); addStaff(h); Sound.fx('good'); sparkle(homeOf(h).x, homeOf(h).y - 30, '#ffe27a', 16);
  if (mode === 'challenge' && !finished() && teamSize(cafe) === HELPERS.length) { closePop(); checkFinished(); } else showShop();
}
function takeBreak(h) {
  const rest = restIn(cafe); if (rest[h.id]) { delete rest[h.id]; addStaff(h); } else { rest[h.id] = 1; stopWork(h); }
  Sound.fx('pop'); bought('break'); showShop();
}
// A helper leaves the room. Anything they were in the middle of goes back on the to-do list, and finished drinks stay on the counter
function stopWork(h) {
  const s = helper(h.id); if (!s) return; if (h.id === 'server' && s.job) tray.unshift({ ...s.job.drink, by: s.job.drink.by.filter(k => k !== 'server') }); if (h.id === 'mixer') pot = null; staff = staff.filter(o => o !== s);
}
function upgrade(h) {
  const team = teamIn(cafe), cost = upgradeCost(h); if (!team[h.id] || !yours(cafe) || team[h.id] >= TOP_LEVEL || save.coins < cost) return;
  save.coins -= cost; team[h.id]++; bought('upgrade ' + h.id); Sound.fx('good'); showShop();
}
function sendHome(h) { delete save.freeTeam[h.id]; stopWork(h); store(); showShop(); }
function bought() { store(); refresh(); }
function showShop() {
  if (!yours(cafe)) return;
  const free = mode === 'free', team = teamIn(cafe), rest = restIn(cafe), full = HELPERS.every(h => team[h.id]), all = HELPERS.reduce((a, h) => a + wageOf(h), 0);
  popup('Helper shop', [
    ...(free ? [para('Free play: call in any helper you like, for free!')] : [checklist(cafe), para(full ? 'Your whole team is here! Together they earn ' + all + ' coins a drink.' : cannotHire() ? 'Your next helper can join at ' + hireAt() + ' orders. You have ' + count() + '.' : 'A new helper can join right now, for free!'), para('Helpers get a wage for each drink they work on. Your own work is free, and guests only tip when you help. So you keep more coins!'), para('You have ' + save.coins + ' coins.')]),
    ...HELPERS.map(h => {
      const have = team[h.id], top = have >= TOP_LEVEL, cost = have && !free && !top ? upgradeCost(h) : 0, why = free ? '' : have ? (top ? 'Top level!' : '') : cannotHire(), buttons = el('div', { className: 'deal' });
      const b = button(free ? (have ? 'Send home' : 'Call in') : why || (have ? 'Upgrade: ' + cost : 'Hire for free'), () => free && have ? sendHome(h) : have ? upgrade(h) : hire(h), have && !free ? '' : 'main'); b.disabled = !!why || (!!cost && save.coins < cost); b.setAttribute('aria-label', b.textContent + ' ' + h.name); buttons.append(b);
      if (have && !free) { const z = button(rest[h.id] ? 'Back to work' : 'Take a break', () => takeBreak(h), rest[h.id] ? 'main' : ''); z.setAttribute('aria-label', z.textContent + ': ' + h.name); buttons.append(z); }
      const face = img(drawChar(lookOf(h)), 84); face.style.width = '70px'; if (rest[h.id]) face.style.opacity = '.45';
      return el('div', { className: 'recipe helper' }, face, el('div', {}, el('h3', { textContent: h.name + (have > 1 ? ' ' + '★'.repeat(have - 1) : '') }), el('span', { textContent: h.about }), free ? '' : el('span', { className: 'wage' }, img(icon('coin'), 20), rest[h.id] ? 'On a break, no wage' : 'Wage: ' + wageOf(h) + (wageOf(h) === 1 ? ' coin' : ' coins') + ' a drink')), buttons);
    }),
    ...(free ? [] : toStock().filter(k => !stocked(k)).map(k => { const cost = stockCost(k), b = button(save.coins < cost ? 'Need ' + (cost - save.coins) + ' more' : 'Buy: ' + cost, () => { if (buyStock(k)) showShop(); }, 'main'); b.disabled = save.coins < cost; b.setAttribute('aria-label', b.textContent + ' ' + NAMES[k]); return el('div', { className: 'recipe helper' }, el('span', { className: 'goods' }, img(icon(k), 56)), el('div', {}, el('h3', { textContent: NAMES[k][0].toUpperCase() + NAMES[k].slice(1) }), el('span', { textContent: 'New ingredient, ' + cost + ' coins. Opens up new potions.' })), b); })),
    row(button('Close shop', closePop))], { escape: closePop });
}

/* ───────── Coins from cafés you've finished ───────── */
// Every 10 seconds of real playing goes in its own little box, and we keep the newest 10 minutes of boxes
const logIn = n => save.earn[n] = save.earn[n] || { box: [], t: 0, c: 0 };
function rateFrom(n) { const e = logIn(n), coins = e.box.reduce((a, v) => a + v, e.c), minutes = (e.box.length * 10 + e.t) / 60; return Math.round(coins / Math.max(RATE_LEAST, minutes)); }
const updateRate = n => { if (save.done[n]) save.rate[n] = Math.max(save.rate[n] || 0, rateFrom(n)); };      // it can go up, never down
const passive = () => STOPS.reduce((a, n) => a + (save.done[n] && n !== cafe ? save.rate[n] || 0 : 0), 0);      // the café you're in earns through you instead
let tillPay = 0, tillSave = 0;
function updateMoney(dt) {
  if (mode !== 'challenge') return; const e = logIn(cafe);
  if ((e.t += dt) >= 10) { e.box.push(e.c); e.t -= 10; e.c = 0; if (e.box.length > RATE_MINUTES * 6) e.box.shift(); updateRate(cafe); }
  tillPay += passive() / 60 * dt; if (tillPay >= 1) { const n = Math.floor(tillPay); tillPay -= n; save.coins += n; showMoney(); }
  if ((tillSave += dt) > 10) { tillSave = 0; store(); }
}

/* ───────── Moving on ───────── */
// What you need, with little pictures. Green means done
function checklist(n) {
  const next = nextCafe(n), line = (ic, text, ok) => el('span', { className: 'need' + (ok ? ' ok' : '') }, img(icon(ic), 24), text + (ok ? ' ✓' : ''));
  return el('div', { className: 'needs' }, line('shop', 'Team ' + teamSize(n) + ' / ' + HELPERS.length, teamSize(n) === HELPERS.length), next ? (save.open[next] ? line('map', 'Location bought', true) : line('coin', 'Location ' + Math.min(save.coins, locationCost(next)) + ' / ' + locationCost(next), save.coins >= locationCost(next))) : '', save.done[n] || teamSize(n) === HELPERS.length ? '' : line('heart', save.count[n] >= hireAt(n) ? 'A new helper is ready!' : 'Next helper at ' + hireAt(n) + ' orders. You have ' + save.count[n], false));
}
// Says kindly what's still missing before you can move on
function stillNeed(n) {
  const next = nextCafe(n), out = []; if (!save.done[n]) { const more = HELPERS.length - teamSize(n); if (more) out.push(more + ' more ' + (more === 1 ? 'helper' : 'helpers')); }
  if (next && save.coins < locationCost(next)) out.push((locationCost(next) - save.coins) + ' more coins'); return out.join(' and ');
}
const canBuyLocation = n => !!nextCafe(n) && !save.open[nextCafe(n)] && !!save.done[n] && save.coins >= locationCost(nextCafe(n));
// You can only work in a café that's yours. Free play lets you visit them all
const yours = n => mode === 'free' || !!save.open[n];
// Asks once, so nobody buys a café by accident. n is the café you've finished, and the next one on the map is for sale
function askLocation(n) {
  const next = nextCafe(n), cost = locationCost(next); if (!canBuyLocation(n)) return;
  popup('Buy this location?', [row(forSale(next)), el('h3', { textContent: CAFES[next].name }), para('It costs ' + cost + ' coins, and then it is yours for good. You will have ' + (save.coins - cost) + ' coins left.'), row(button('Yes, buy it!', () => buyLocation(n), 'main'), button('Not yet', closePop))], { escape: closePop });
}
// Takes the coins and saves right away. Once it's yours you can't buy it again, so a double click never pays twice
function buyLocation(n) {
  const next = nextCafe(n); if (!canBuyLocation(n)) return false;
  save.coins -= locationCost(next); save.open[next] = true; updateRate(n); bought('location'); later = []; Sound.fx('win'); showSold(n, next); return true;
}
// The café's picture with a wooden sign on it
const forSale = n => { const v = el('div', { className: 'view lot' }, picture(n)); v.append(saleSign(n)); return v; };
const saleSign = n => el('span', { className: 'sale' }, 'For sale', el('b', {}, img(icon('coin'), 20), String(locationCost(n))));
// A happy moment: the sign says SOLD, you get the keys, and the ribbon is cut
function showSold(n, next) {
  const c = el('canvas', { width: 240, height: 108, className: 'sold' }), x = c.getContext('2d'), p = new Px(x), still = matchMedia('(prefers-reduced-motion: reduce)').matches, from = time; picture(next);
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'The ' + CAFES[next].name + ' with a sold sign, a set of keys and a ribbon');
  const open = () => { closePop(); begin('challenge', next); };
  popup('It\'s yours!', [c, el('h3', { textContent: 'You bought the ' + CAFES[next].name + '!' }), para('Your team is running the ' + CAFES[n].name + ' for you. It earns ' + save.rate[n] + ' coins a minute while you are away.'), para('A new café needs a new team, and drinks are worth more here.'), row(button('Open the doors!', open, 'main'))], { escape: open });
  panel = { draw() {
    const t = still ? 9 : time - from, cutAt = 1.1, gone = clamp((t - cutAt) * 1.6, 0, 1); x.imageSmoothingEnabled = false; x.drawImage(pictures[next], 0, 0, 240, 108);
    for (const s of [-1, 1]) { const edge = 120 + s * 120, end = 120 + s * gone * 62; for (let i = 0; i <= 20; i++) { const u = i / 20, X = edge + (end - edge) * u; p.rect(X - 4, 70 + Math.sin(u * 3.1) * 5 + gone * u * 22, 8, 9, '#d9486a').rect(X - 4, 71 + Math.sin(u * 3.1) * 5 + gone * u * 22, 8, 2, '#ff8fa8'); } }
    if (!gone) { p.ball(108, 78, 11, 8, '#e8587a').ball(132, 78, 11, 8, '#e8587a'); p.ball(120, 78, 5, 5, '#ff9cb4'); }
    p.rect(58, 8, 3, 9, '#6b4334').rect(179, 8, 3, 9, '#6b4334').rect(46, 15, 148, 34, '#5a3428').rect(48, 17, 144, 30, '#c8413f').rect(48, 17, 144, 2, '#f08078'); x.font = "24px 'Press Start 2P', monospace"; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff6df'; x.fillText('SOLD', 121, 34);
    const ky = 86 + (still ? 0 : Math.sin(time * 3) * 2); for (const [X, col] of [[196, '#ffd05a'], [212, '#e8b03a']]) { p.ball(X, ky - 8, 7, 7, col); p.flat(X, ky - 8, 3, 3, '#4a3040'); p.rect(X - 1, ky - 2, 3, 17, col).rect(X + 2, ky + 8, 4, 2, col).rect(X + 2, ky + 12, 5, 2, col); }
    if (!still && t > cutAt && t < 4.5) for (let i = 0; i < 36; i++) { const u = t - cutAt; p.rect((i * 53) % 240 + Math.sin(u * 3 + i) * 5, -8 + u * (34 + i % 5 * 9) - i % 4 * 12, 3, 3, ['#ffe27a', '#ff9cc4', '#8fd8ff', '#a9e394'][i % 4]); }
  } };
}
// A full team can run the café without you, so that finishes it
function checkFinished() {
  if (mode !== 'challenge' || save.done[cafe] || teamSize(cafe) < HELPERS.length) return;
  save.done[cafe] = true; save.miss[cafe] = 0; updateRate(cafe); store(); refresh(); const n = cafe; whenFree(() => winCafe(n));
}
// Lights up the shop or map button when there's something new you can buy
function canBuy() { return mode === 'challenge' && ((teamSize(cafe) < HELPERS.length && !cannotHire()) || toStock().some(k => !stocked(k) && save.coins >= stockCost(k))); }

/* ───────── Helper teams, dressed for the place. The forest team lives in game.js ─────────
   A new café can put its own crew: { taker, gather, mixer, finisher, server } and shop: ['ingredient', ...] in its own file instead. */
const catLook = (fur, pattern, wear, hat = 'none', more = {}) => ({ animal: 'cat', fur, pattern, wear, hat, ...more });
const CREWS = {
  2: { taker: catLook('cream', 'points', { k: 'stripes', c: '#fff8ee', d: '#4f7fc0' }, 'straw', { eyes: '#6fc4ff' }), gather: catLook('orange', 'tabby', { k: 'overalls', c: '#4f7fa8', d: '#fff4e0' }, 'cap', { hatColor: '#ef6a62' }), mixer: catLook('black', 'tuxedo', { k: 'stripes', c: '#fff4e4', d: '#c8484f', e: '#4a3a58' }, 'pirate', { eyes: '#9be86a' }), server: catLook('white', 'calico', { k: 'floral', c: '#3fa8b0', d: '#fff4e4' }, 'flowers'), finisher: catLook('grey', 'tabby', { k: 'floral', c: '#ff8a5a', d: '#fff0b0' }, 'sunnies', { eyes: '#6fc4ff' }) },
  3: { taker: catLook('white', 'calico', { k: 'apronskirt', c: '#3f4a78', d: '#e8a03a' }, 'flowers', { bob: 1 }), gather: catLook('#d9a45e', 'spots', { k: 'puffer', c: '#ff7a3a', d: '#fff4e0', e: '#5fe0a0' }, 'goggles', { hatColor: '#3f6fc0' }), mixer: catLook('cream', 'points', { k: 'chuba', c: '#7a3f4a', d: '#e8a03a' }, 'flaps', { fluff: 1, eyes: '#6fc4ff', hatColor: '#b8443f' }), server: catLook('grey', '', { k: 'vest', c: '#5a4a4a', d: '#fff0d8', sleeve: '#f0e0c8' }, 'topi', { eyes: '#9be86a', hatColor: '#c8484f' }), finisher: catLook('orange', 'bicolor', { k: 'cardigan', c: '#3f8a78', d: '#ffe0a0', e: '#e8a03a' }, 'beanie', { fluff: 1, hatColor: '#e8a03a' }) },
  4: { taker: catLook('white', 'calico', { k: 'kimono', c: '#e8789c', d: '#ffd05a', e: '#ffffff', dots: '#fff0f4' }, 'blossom', { bob: 1, eyes: '#ffd76a' }), gather: catLook('brown', 'tabby', { k: 'haori', c: '#4f6f5a', d: '#e8dcc8' }, 'straw'), mixer: catLook('black', '', { k: 'kimono', c: '#4a5a88', d: '#8a5a40', e: '#e8dcc8' }, 'glasses', { eyes: '#ffd75a' }), server: catLook('silver', 'tabby', { k: 'haori', c: '#8f3a4a', d: '#b8c8d8' }, 'none', { fluff: 1 }), finisher: catLook('orange', 'tabby', { k: 'kimono', c: '#7fae7a', d: '#c8484f', e: '#fff4e0', dots: '#e8f4d8' }, 'none', { bob: 1, fold: 1 }) },
  5: { taker: catLook('grey', 'bicolor', { k: 'flight', c: '#3f6fa8', d: '#4fe0d0' }, 'cap', { fold: 1, eyes: '#ffb84a', hatColor: '#3f5a90' }), gather: catLook('orange', 'tabby', { k: 'diver', c: '#3f8a90' }, 'helmet'), mixer: catLook('#5a4452', 'tortie', { k: 'coat', c: '#ffcf3f', e: '#fff8e0' }, 'goggles', { eyes: '#ffc85a', hatColor: '#ffb04a' }), server: catLook('white', '', { k: 'sweater', c: '#3f6a98', d: '#ffffff' }, 'watch', { fluff: 1, eyes: '#6fc4ff', hatColor: '#c8484f' }), finisher: catLook('black', '', { k: 'overalls', c: '#3f9a98', d: '#ffe27a' }, 'headlamp', { eyes: '#ffd75a', hatColor: '#ffb04a' }) },
  6: { taker: catLook('silver', 'tabby', { k: 'flight', c: '#3f6fd0', d: '#ffd05a' }, 'headset'), gather: catLook('#b97f56', '', { k: 'astro', c: '#ff9a4a', d: '#4f8fe8' }, 'headset', { eyes: '#a8e07a' }), mixer: catLook('black', 'tuxedo', { k: 'cardigan', c: '#e8eefa', d: '#6fc4ff', e: '#ff9a6a' }, 'glasses', { eyes: '#9be86a' }), server: catLook('orange', 'bicolor', { k: 'astro', c: '#f4f8ff', d: '#ff7a4a' }), finisher: catLook('cream', 'points', { k: 'flight', c: '#8a5fc0', d: '#5fe0d0' }, 'cap', { eyes: '#6fc4ff', hatColor: '#5a3f90' }) },
};
// Ingredients you buy in each café. Everything else is there from the start, enough for at least two potions
const TO_BUY = { 1: ['glow', 'acorn', 'cherry', 'feather'], 2: ['coral', 'coconut'], 3: ['apricot', 'ginger', 'barley', 'buckthorn'], 4: ['yuzu', 'kinako', 'redbean', 'sesame'], 5: ['plankton', 'inkberry', 'ventspice', 'sunstone'], 6: ['freezeberry', 'nebula'] };
