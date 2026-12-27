'use strict';
/* Pixel Pet extras: coins, the shop, the pet book, places, visitors, wishes, hide and seek and hints.
   The main game in index.html tells this file when something happens, like Extras.cared(pet, 'feed'). */

const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Places to unlock ──────────────────────────────────
// need = friendship levels. Every level any of your pets has ever gained counts.
const PLACES = {
  backyard: { name: 'Backyard',      need: 0,  note: 'Home sweet home', shift: 0, colors: ['#87CEEB', '#78C850'] },
  forest:   { name: 'Autumn Forest', need: 3,  note: 'Crunchy falling leaves', shift: -2, colors: ['#f3cf9a', '#a98a3c'] },
  pond:     { name: 'Duck Pond',     need: 8,  note: 'A park with a sparkly pond', shift: 2, colors: ['#8fdcf0', '#58b06a'] },
  ice:      { name: 'Snowy Land',    need: 16, note: 'Soft snow, all day long', shift: 5, colors: ['#bcd8ee', '#eef6fb'] },
  night:    { name: 'Firefly Night', need: 30, note: 'Stars and little lights', shift: -5, colors: ['#1d2550', '#2c5a3c'] },
};

// Ready-made pet names. None of these are people's names.
const PET_NAMES = ['Biscuit', 'Pebble', 'Acorn', 'Waffle', 'Button', 'Pancake', 'Nugget', 'Marble', 'Twig', 'Pumpkin', 'Muffin', 'Noodle', 'Toast', 'Puddle', 'Thimble', 'Marshmallow', 'Snowball', 'Dumpling', 'Pickle', 'Crumbs'].filter(n => n.length <= 12);

const $ = id => document.getElementById(id);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const whole = (v, d = 0) => Number.isFinite(v) && v >= 0 ? Math.floor(v) : d;

const Extras = {
  // Everything here is saved next to the pets
  data: { coins: 0, owned: [], yard: {}, adopted: {}, visitors: {}, place: 'backyard', cares: 0, seekBest: 0, shopSeen: false, walked: false },
  visitor: null, nextVisitor: 60, nextWish: 25, idea: '', switcherKey: '', walkCoolTimer: 0,

  // ── Saving ──────────────────────────────────────────
  pack() { return { extras: this.data, music: PetSound.on.music, sound: PetSound.on.sound }; },
  // Reads a save of any age. Old saves have no extras, so they get safe starting values.
  unpack(save) {
    const x = save.extras && typeof save.extras === 'object' ? save.extras : {}, d = this.data;
    const known = (list, table) => (Array.isArray(list) ? list : []).filter((id, i, a) => Object.hasOwn(table, id) && a.indexOf(id) === i);
    d.coins = whole(x.coins); d.cares = whole(x.cares); d.seekBest = whole(x.seekBest); d.shopSeen = !!x.shopSeen; d.walked = !!x.walked;
    d.owned = known(x.owned, { ...THINGS, ...OUTFITS });
    d.place = Object.hasOwn(PLACES, x.place) ? x.place : 'backyard';
    d.yard = {}; d.adopted = {}; d.visitors = {};
    for (const id of d.owned) if (THINGS[id] && !THINGS[id].carried) {
      const y = x.yard && x.yard[id] || {};
      d.yard[id] = { x: Number.isFinite(y.x) ? y.x : THINGS[id].x, y: Number.isFinite(y.y) ? y.y : THINGS[id].y, away: !!y.away };
    }
    for (const t in ANIMALS) if (x.adopted && Array.isArray(x.adopted[t])) d.adopted[t] = ANIMALS[t].colors.map(c => c.name).filter(n => x.adopted[t].includes(n));
    for (const v in VISITORS) if (x.visitors && whole(x.visitors[v])) d.visitors[v] = whole(x.visitors[v]);
    gameState.pets.forEach(p => { this.remember(p); if (p.wear) p.wear = { head: this.wearable(p.wear.head, 'head'), face: this.wearable(p.wear.face, 'face'), neck: this.wearable(p.wear.neck, 'neck') }; });
    if (!save.extras && gameState.pets.length) {
      // A player from before coins: say thank you for all the care they already gave
      d.coins = Math.min(100, 10 + this.friendship() * 5); d.cares = 99; this.gift = d.coins;
    }
    if (this.friendship() < PLACES[d.place].need) d.place = 'backyard';
    PetSound.on.music = save.music !== false; PetSound.on.sound = save.sound !== false;
  },
  wearable(id, spot) { return OUTFITS[id] && OUTFITS[id].spot === spot && this.data.owned.includes(id) ? id : ''; },
  // Notes an animal and its color in the pet book. Says true if this kind of animal is new.
  remember(pet) {
    const a = this.data.adopted, isNew = !a[pet.type], list = a[pet.type] || (a[pet.type] = []);
    if (pet.color && ANIMALS[pet.type].colors.some(c => c.name === pet.color.name) && !list.includes(pet.color.name)) list.push(pet.color.name);
    return isNew;
  },
  has(id) { return this.data.owned.includes(id); },
  friendship() { return gameState.pets.reduce((n, p) => n + Math.max(0, p.level - 1), 0); },

  // ── Messages and coins ──────────────────────────────
  // If two things happen at once, the second message waits its turn so you can read both
  toast(text, ms = 3500) {
    if (this.toastLine.includes(text)) return;
    this.toastLine.push(text);
    if (this.toastLine.length > 1) { if (this.toastLine.length > 4) this.toastLine.splice(1, 1); this.toastTimes[text] = ms; return; }
    this.showToast(text, ms);
  },
  toastLine: [], toastTimes: {},
  showToast(text, ms) {
    const t = $('toast'); t.textContent = text; t.classList.add('show');
    const done = () => { t.classList.remove('show'); this.toastLine.shift(); const next = this.toastLine[0]; if (next) this.showToast(next, this.toastTimes[next]); };
    // Hurry along if something else is waiting
    const began = Date.now(), check = () => { const been = Date.now() - began; if (been >= ms || (this.toastLine.length > 1 && been >= 1600)) done(); else setTimeout(check, 200); };
    setTimeout(check, 200);
  },
  earn(n) { this.data.coins += n; this.showCoins(); },
  showCoins() { document.querySelectorAll('.coin-count').forEach(e => { e.textContent = this.data.coins; }); },
  // A little "+1" that floats up from a pet and fades
  floatUp(pet, text) {
    const f = make('div', 'float-up', text);
    f.style.left = pet.x + '%'; f.style.top = pet.y + '%';
    $('pet-area').appendChild(f); setTimeout(() => f.remove(), 1300);
  },

  // ── Things the main game tells us about ─────────────
  cared(pet, kind) {
    const d = this.data;
    let coins = kind === 'walk' ? 5 + (this.has('leash') ? 3 : 0) : 1;
    if (kind === 'feed' && this.has('bowl')) coins++;
    if (kind === 'play' && this.has('ball')) coins++;
    PetSound.fx(kind);
    if (pet._wish === kind) {
      pet._wish = ''; coins += 5 + (this.has('picnic') ? 3 : 0);
      this.toast(pet.name + ' got their wish! +' + coins + ' coins'); PetSound.fx(pet.type);
    }
    d.cares++; if (kind === 'walk') d.walked = true;
    this.earn(coins); this.floatUp(pet, '+' + coins); this.hint();
    saveGame();
  },
  levelUp(pet) {
    const coins = 5 + (this.has('fountain') ? 5 : 0), now = this.friendship(); this.earn(coins);
    const opened = Object.values(PLACES).find(p => p.need === now);
    this.toast(opened ? 'New place unlocked: ' + opened.name + '! Look in the SHOP.' : pet.name + ' is now level ' + pet.level + '! +' + coins + ' coins', opened ? 6000 : 3500);
    PetSound.fx('level');
  },
  adoptedPet(pet) {
    if (this.remember(pet)) { this.earn(10); this.toast('A new friend! +10 coins'); }
    PetSound.fx('adopt'); setTimeout(() => PetSound.fx(pet.type), 800);
    this.applyPlace(); this.hint(); saveGame();
  },
  petted(pet) { PetSound.fx(pet.type); },
  sleepSeconds() { return this.has('house') ? 40 : 60; },

  // Runs once a second while the game is not paused
  everySecond() {
    const pets = gameState.pets.filter(p => p.alive);
    // A pet makes a wish now and then. Nothing bad happens if you miss it.
    if (--this.nextWish <= 0) {
      this.nextWish = 35 + Math.random() * 40;
      const free = pets.filter(p => p._state !== 'sleeping');
      const pet = free[Math.floor(Math.random() * free.length)];
      gameState.pets.forEach(p => { p._wish = ''; });
      if (pet) { const can = ['feed', 'play', 'sleep']; if (!gameState.isWalking && Date.now() >= gameState.walkCooldownEnd) can.push('walk'); pet._wish = can[Math.floor(Math.random() * can.length)]; }
    }
    // A surprise visitor strolls through
    if (!this.visitor && --this.nextVisitor <= 0) this.sendVisitor();
  },

  // ── Visitors ────────────────────────────────────────
  sendVisitor(id) {
    this.nextVisitor = (100 + Math.random() * 80) / (this.has('bath') ? 2 : 1);
    const normal = Object.keys(VISITORS).filter(v => !VISITORS[v].rare);
    id = id || (Math.random() < (this.has('lantern') ? 0.25 : 0.1) ? 'capybara' : normal[Math.floor(Math.random() * normal.length)]);
    const v = VISITORS[id], el = make('button', 'visitor');
    el.title = v.name; el.setAttribute('aria-label', 'Say hello to the ' + v.name);
    el.appendChild(pictureCanvas(v.w, v.h, innerWidth < 600 ? 4 : 5, v.draw));
    el.addEventListener('click', ev => { ev.stopPropagation(); this.meetVisitor(); });
    $('pet-area').appendChild(el);
    this.visitor = { id, el, x: -14, y: 74 + Math.random() * 14, met: false };
    this.moveVisitor(0);
    if (v.rare) { PetSound.fx('wow'); this.toast('Is that... an animal with an orange on its head?!', 5000); } else PetSound.fx('rustle');
  },
  // Called every frame. They walk smoothly, with no bouncing.
  moveVisitor(dt) {
    const v = this.visitor; if (!v) return;
    v.x += dt * 5.5; v.el.style.left = v.x + '%'; v.el.style.top = v.y + '%'; v.el.style.zIndex = 150;   // always in front, so they are easy to tap
    if (v.x > 104) { v.el.remove(); this.visitor = null; }
  },
  meetVisitor() {
    const v = this.visitor; if (!v || v.met || gameState.paused) return;
    const kind = VISITORS[v.id], first = !this.data.visitors[v.id];
    v.met = true; v.el.classList.add('met'); this.data.visitors[v.id] = (this.data.visitors[v.id] || 0) + 1;
    this.earn(kind.coins); PetSound.fx(kind.rare ? 'wow' : 'visit');
    this.toast((first ? 'You met: ' : 'Hello again: ') + kind.name + '! +' + kind.coins + ' coins', 4500); saveGame();
  },

  // ── Places and yard decorations ─────────────────────
  applyPlace() {
    const area = $('pet-area'), id = this.data.place;
    Object.keys(PLACES).forEach(p => area.classList.toggle('place-' + p, p === id));
    PetSound.shift = PLACES[id].shift;
    const air = $('place-air'); air.innerHTML = '';
    // Falling leaves, snow or fireflies
    if (id === 'forest' || id === 'ice' || id === 'night') for (let i = 0; i < 16; i++) {
      const s = make('span'); s.style.left = (i * 37 + 5) % 100 + '%'; s.style.top = id === 'night' ? 42 + (i * 23) % 50 + '%' : '-4%';
      if (id === 'forest') s.style.background = ['#d8752c', '#c8453a', '#e8b04a'][i % 3];
      s.style.animationDelay = -(i * 1.3) + 's'; s.style.animationDuration = 8 + i % 5 * 2 + 's'; air.appendChild(s);
    }
    this.drawYard();
  },
  drawYard() {
    const area = $('pet-area'), small = innerWidth < 600 || innerHeight < 560, scale = small ? 2.5 : 4;
    area.querySelectorAll('.thing, .butterfly').forEach(e => e.remove());
    for (const id in this.data.yard) {
      const spot = this.data.yard[id], t = THINGS[id]; if (spot.away) continue;
      const el = make('div', 'thing'); el.tabIndex = 0; el.setAttribute('role', 'button');
      el.setAttribute('aria-label', t.name + '. Drag it, or use the arrow keys to move it'); el.title = 'Drag to move';
      el.appendChild(pictureCanvas(t.w, t.h, scale, t.draw));
      const place = () => {
        spot.x = Math.max(4, Math.min(96, spot.x)); spot.y = Math.max(FENCE_LINE + 5, Math.min(97, spot.y));
        // Keep the whole picture inside the yard
        const half = t.w * scale / 2 / innerWidth * 100;
        el.style.left = Math.max(half, Math.min(100 - half, spot.x)) + '%'; el.style.top = spot.y + '%'; el.style.zIndex = t.flat ? 6 : Math.floor(spot.y) + 10;
      };
      place();
      el.addEventListener('click', ev => ev.stopPropagation());
      el.addEventListener('pointerdown', ev => {
        ev.preventDefault(); el.setPointerCapture(ev.pointerId); el.classList.add('held');
        const r = area.getBoundingClientRect(), px = ev.clientX, py = ev.clientY, x0 = spot.x, y0 = spot.y;
        el.onpointermove = m => { spot.x = x0 + (m.clientX - px) / r.width * 100; spot.y = y0 + (m.clientY - py) / r.height * 100; place(); };
        el.onpointerup = el.onpointercancel = () => { el.onpointermove = el.onpointerup = el.onpointercancel = null; el.classList.remove('held'); PetSound.fx('click'); saveGame(); };
      });
      el.addEventListener('keydown', ev => {
        const move = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[ev.key]; if (!move) return;
        ev.preventDefault(); ev.stopPropagation(); spot.x += move[0]; spot.y += move[1]; place(); saveGame();
      });
      area.appendChild(el);
      if (id === 'flowerbed') for (let i = 0; i < 3; i++) { const b = make('div', 'butterfly b' + i); b.style.left = 20 + i * 27 + '%'; b.style.top = 50 + i * 9 + '%'; area.appendChild(b); }
    }
  },

  // ── Full-screen pages (shop, pet book, hide and seek) ──
  openPage(title) {
    this.closePage(); closeSidePanel();
    const page = make('div', 'page'), top = make('div', 'page-top'), body = make('div', 'page-body');
    page.id = 'page'; page.setAttribute('role', 'dialog'); page.setAttribute('aria-label', title);
    const coins = make('span', 'coin-chip'); coins.append(pictureCanvas(10, 9, 2, drawCoin), make('b', 'coin-count', this.data.coins));
    const back = make('button', 'action-btn page-back', 'BACK'); back.addEventListener('click', () => { PetSound.fx('click'); this.closePage(); });
    top.append(back, make('h1', '', title), coins); page.append(top, body); document.body.appendChild(page); back.focus();
    return body;
  },
  closePage() { const p = $('page'); if (p) p.remove(); if (this.seek) { this.seek.over = true; this.seek = null; } },

  // One card with a picture, a name, a line of text and a button
  card(picture, name, note, button, act, cls = '') {
    const c = make('div', 'shop-card ' + cls), pic = make('div', 'pic'); if (picture) pic.appendChild(picture);
    c.append(pic, make('h3', '', name), make('p', '', note));
    if (button) { const b = make('button', 'popup-btn', button); b.setAttribute('aria-label', name + ': ' + button); b.addEventListener('click', act); c.appendChild(b); }
    return c;
  },

  // ── The shop ────────────────────────────────────────
  openShop(tab = 'yard') {
    this.data.shopSeen = true; this.hint();
    const body = this.openPage('Pet Shop'), tabs = make('div', 'tabs'), grid = make('div', 'shop-grid');
    [['yard', 'YARD'], ['outfits', 'OUTFITS'], ['places', 'PLACES']].forEach(([id, text]) => {
      const b = make('button', 'popup-btn' + (id === tab ? ' pink' : ''), text); b.addEventListener('click', () => { PetSound.fx('click'); this.openShop(id); }); tabs.appendChild(b);
    });
    body.append(tabs);
    const buy = (id, cost, then) => {
      if (this.data.coins < cost) { PetSound.fx('no'); this.toast('You need ' + (cost - this.data.coins) + ' more coins. Take care of your pets to earn some!'); return; }
      this.earn(-cost); this.data.owned.push(id); PetSound.fx('buy'); then(); saveGame(); this.openShop(tab);
    };

    if (tab === 'yard') {
      body.append(make('p', 'page-note', 'Drag your things around the yard to put them where you like.'));
      Object.entries(THINGS).forEach(([id, t]) => {
        const pic = pictureCanvas(t.w, t.h, Math.min(3, 72 / t.w, 72 / t.h), t.draw), own = this.has(id), spot = this.data.yard[id];
        grid.append(this.card(pic, t.name, t.use, !own ? 'BUY ' + t.cost : t.carried ? '' : spot.away ? 'PUT OUT' : 'PUT AWAY', () => {
          if (!own) return buy(id, t.cost, () => { if (!t.carried) this.data.yard[id] = { x: t.x, y: t.y, away: false }; this.drawYard(); });
          spot.away = !spot.away; PetSound.fx('click'); this.drawYard(); saveGame(); this.openShop(tab);
        }, own ? 'owned' : ''));
      });
    }

    if (tab === 'outfits') {
      const pets = gameState.pets.filter(p => p.alive), pet = pets.find(p => p.id === gameState.selectedPetId) || pets[0];
      if (!pet) body.append(make('p', 'page-note', 'Adopt a pet first, then dress them up!'));
      else {
        const who = make('div', 'dress-row'), pic = make('div', 'pet-sprite'), names = make('div', 'tabs');
        paintPet(pic, pet.type, pet.color, pet.stage, false, pet.wear, pet.stage === 'baby' ? 8 : 6);
        pets.forEach(p => { const b = make('button', 'popup-btn' + (p === pet ? ' pink' : ''), p.name); b.addEventListener('click', () => { gameState.selectedPetId = p.id; PetSound.fx(p.type); renderPets(); updateButtonStates(); this.openShop(tab); }); names.appendChild(b); });
        who.append(pic, make('p', 'page-note', 'Who is dressing up?'), names); body.append(who);
      }
      Object.entries(OUTFITS).forEach(([id, o]) => {
        const own = this.has(id), on = pet && pet.wear && pet.wear[o.spot] === id, model = make('div', 'pet-sprite'), m = pet || { type: 'cat', color: ANIMALS.cat.colors[0], stage: 'adult' };
        paintPet(model, m.type, m.color, m.stage, false, { [o.spot]: id }, { baby: 7, teen: 5, adult: 4 }[m.stage]);
        const wear = () => { if (pet) pet.wear = { ...pet.wear, [o.spot]: on ? '' : id }; renderPets(); };
        grid.append(this.card(model, o.name, own ? 'Yours! Any pet can wear it.' : 'For your pet\'s ' + o.spot, !own ? 'BUY ' + o.cost : !pet ? '' : on ? 'TAKE OFF' : 'WEAR', () => {
          if (!own) return buy(id, o.cost, wear);
          wear(); PetSound.fx('wear'); saveGame(); this.openShop(tab);
        }, own ? 'owned' : ''));
      });
    }

    if (tab === 'places') {
      const have = this.friendship();
      body.append(make('p', 'page-note', 'Friendship levels: ' + have + '. Every level your pets gain opens up more places.'));
      Object.entries(PLACES).forEach(([id, p]) => {
        const open = have >= p.need, here = this.data.place === id;
        const pic = pictureCanvas(24, 16, 4, g => { box(g, 0, 0, 24, 8, open ? p.colors[0] : '#33333f'); box(g, 0, 8, 24, 8, open ? p.colors[1] : '#262630'); if (open) { for (let x = 0; x < 24; x += 3) box(g, x, 6, 2, 4, '#d4b070'); if (id === 'pond') blob(g, 12, 12, 7, 2, '#3a92c8'); if (id === 'night') blob(g, 19, 3, 2, 2, '#fff3c4'); if (id === 'ice') for (let i = 0; i < 9; i++) box(g, i * 5 % 24, i * 7 % 15, 1, 1, '#fff'); if (id === 'forest') blob(g, 5, 4, 4, 4, '#c8652c'); } });
        grid.append(this.card(pic, p.name, open ? p.note : have + ' of ' + p.need + ' friendship levels', here ? 'YOU ARE HERE' : open ? 'GO HERE' : '', () => { if (here) return; this.data.place = id; PetSound.fx('walk'); this.applyPlace(); saveGame(); this.closePage(); this.toast('Welcome to the ' + p.name + '!'); }, open ? 'owned' : 'locked'));
      });
    }
    body.append(grid);
  },

  // ── The pet book: what you have and don't have yet ──
  openBook() {
    const body = this.openPage('Pet Book'), a = this.data.adopted, types = Object.keys(ANIMALS);
    body.append(make('p', 'page-note', 'You have adopted ' + Object.keys(a).length + ' of ' + types.length + ' kinds of animals.'));
    const grid = make('div', 'shop-grid');
    types.forEach(type => {
      const got = a[type] || [], colors = ANIMALS[type].colors, met = !!a[type], pic = make('div', 'pet-sprite' + (met ? '' : ' unknown'));
      paintPet(pic, type, colors.find(c => c.name === got[0]) || colors[0], 'adult', false, null, 5);
      const card = this.card(pic, ANIMALS[type].name, met ? got.length + ' of ' + colors.length + ' colors' : 'Not adopted yet', 'ADOPT', () => { PetSound.fx('click'); this.closePage(); gameScreen.classList.add('hidden'); chosenAnimalType = type; showColorScreen(); }, met ? 'owned' : '');
      const dots = make('div', 'dots'); colors.forEach(c => { const s = make('span', got.includes(c.name) ? 'got' : ''); if (got.includes(c.name)) s.style.background = c.base; s.title = c.name + (got.includes(c.name) ? '' : ' (not yet)'); dots.appendChild(s); });
      card.insertBefore(dots, card.lastChild); grid.append(card);
    });
    body.append(grid, make('h2', '', 'Surprise visitors'), make('p', 'page-note', 'They walk through your yard sometimes. Tap one to say hello!'));
    const visitors = make('div', 'shop-grid');
    Object.entries(VISITORS).forEach(([id, v]) => {
      const n = this.data.visitors[id] || 0, pic = pictureCanvas(v.w, v.h, 3, v.draw); if (!n) pic.classList.add('unknown');
      visitors.append(this.card(pic, n ? v.name : '???', n ? 'Met ' + n + (n === 1 ? ' time' : ' times') : v.rare ? 'Very rare!' : 'Not met yet', '', null, n ? 'owned' : ''));
    });
    body.append(visitors);
  },

  // ── How to play, for new players ────────────────────
  openHelp() {
    const body = this.openPage('How to Play'), list = make('div', 'help-list');
    [
      ['Goal', 'Adopt pets, take care of them and help them grow from a baby to an adult.'],
      ['Care', 'FEED fills hunger, PLAY makes your pet happy, and SLEEP gives it energy. Tap a pet to see its bars.'],
      ['Walks', 'Tap WALK YOUR PET and your pet follows your mouse or finger. Tap the button again to stop.'],
      ['Wishes', 'A thought bubble is a wish. Do what your pet wishes for to get extra coins.'],
      ['Coins and levels', 'Caring for pets earns both. Spend coins in the SHOP. Higher levels open new places.'],
      ['Uh oh!', 'If a bar gets empty, your pet faints. Tap WAKE UP and it is fine again. Bars drop slowly while you are away, but your pet can not faint then.'],
      ['Good to know', 'Tap + to adopt another pet. After a long, happy life, a pet with a very high level says goodbye. Your game saves by itself.'],
    ].forEach(([name, text]) => { const card = make('div', 'help-card'); card.append(make('h2', '', name), make('p', '', text)); list.append(card); });
    body.append(list);
  },

  // ── Hide and seek: watch the bush your pet hides in ──
  openSeek() {
    const pets = gameState.pets.filter(p => p.alive), pet = pets.find(p => p.id === gameState.selectedPetId) || pets[0];
    if (!pet) return this.toast('Adopt a pet first!');
    const body = this.openPage('Hide and Seek'), say = make('p', 'seek-say'), info = make('p', 'page-note'), yard = make('div', 'seek-yard'), row = make('div', 'tabs');
    say.setAttribute('aria-live', 'polite'); body.append(say, info, yard, row);
    const s = this.seek = { found: 0, lives: 3, guessing: false, over: false, bushes: [], pet };
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const showInfo = () => { info.textContent = 'Found: ' + s.found + '   Best: ' + this.data.seekBest + '   Tries left: ' + s.lives; };
    // Where the hiding spots are. Phones get two rows.
    const spots = n => { const cols = innerWidth < 700 ? Math.min(3, Math.ceil(n / (n > 3 ? 2 : 1))) : n, rows = Math.ceil(n / cols); return Array.from({ length: n }, (_, i) => { const r = Math.floor(i / cols), inRow = r < rows - 1 ? cols : n - cols * (rows - 1); return { x: (i % cols + 0.5) / inRow * 100, y: rows === 1 ? 70 : 45 + r * 45 }; }); };
    const put = (b, where) => { b.spot = where; b.el.style.left = s.spots[where].x + '%'; b.el.style.top = s.spots[where].y + '%'; };
    const peek = (b, up) => b.el.classList.toggle('peek', up);

    const round = async () => {
      const n = Math.min(6, 3 + Math.floor(s.found / 3)); s.guessing = false; s.spots = spots(n); yard.innerHTML = ''; s.bushes = []; showInfo();
      for (let i = 0; i < n; i++) {
        const el = make('button', 'bush'), b = { el, spot: i }; el.setAttribute('aria-label', 'Bush ' + (i + 1));
        const friend = make('div', 'pet-sprite friend'); if (i === 0) paintPet(friend, pet.type, pet.color, 'adult', false, null, 5);
        el.append(friend, pictureCanvas(30, 23, innerWidth < 700 ? 3.5 : 4.5, drawBush)); el.addEventListener('click', () => guess(b)); yard.append(el); s.bushes.push(b);
      }
      const order = s.bushes.map((_, i) => i).sort(() => Math.random() - 0.5); s.bushes.forEach((b, i) => put(b, order[i]));
      s.home = s.bushes[0]; peek(s.home, true); say.textContent = 'Look! ' + pet.name + ' is hiding here.'; PetSound.fx(pet.type);
      await wait(1500); if (s.over) return; peek(s.home, false); PetSound.fx('rustle'); await wait(500);
      say.textContent = 'Watch the bushes...';
      const time = Math.max(CALM ? 600 : 260, 720 - s.found * 40), swaps = Math.min(12, 2 + s.found);
      yard.style.setProperty('--swap', time + 'ms');
      for (let i = 0; i < swaps; i++) {
        if (s.over) return;
        // Usually move the bush with the pet, so there is something to follow
        const a = i % 2 === 0 ? s.home : s.bushes[1 + Math.floor(Math.random() * (n - 1))], rest = s.bushes.filter(b => b !== a), c = rest[Math.floor(Math.random() * rest.length)], old = a.spot;
        put(a, c.spot); put(c, old); PetSound.fx('swish'); await wait(time + 90);
      }
      if (s.over) return;
      s.bushes.forEach(b => b.el.setAttribute('aria-label', 'Bush ' + (b.spot + 1)));
      s.guessing = true; say.textContent = 'Where is ' + pet.name + '? Tap a bush!';
    };
    const guess = async b => {
      if (!s.guessing || s.over) return; s.guessing = false; peek(s.home, true);
      if (b === s.home) {
        s.found++; if (s.found > this.data.seekBest) this.data.seekBest = s.found;
        this.earn(2); say.textContent = 'You found ' + pet.name + '! +2 coins'; PetSound.fx('coin'); PetSound.fx(pet.type); saveGame();
      } else { s.lives--; b.el.classList.add('wrong'); say.textContent = 'Not that one! ' + pet.name + ' was over here.'; PetSound.fx('no'); }
      showInfo(); await wait(1600); if (s.over) return;
      if (s.lives > 0) return round();
      s.over = true; say.textContent = 'Good game! You found ' + pet.name + ' ' + s.found + (s.found === 1 ? ' time.' : ' times.'); PetSound.fx('level');
      const again = make('button', 'popup-btn', 'PLAY AGAIN'); again.addEventListener('click', () => this.openSeek()); row.append(again); again.focus();
    };
    // The number keys pick a bush, counting from the left (and top)
    s.key = n => { const b = s.bushes.find(q => q.spot === n - 1); if (b) guess(b); };
    round();
  },

  // ── Help for the first few plays ────────────────────
  hint() {
    const d = this.data, h = $('hint'); let t = '';
    if (!gameState.pets.some(p => p.alive)) t = d.cares ? 'Tap + to adopt a new pet.' : '';
    else if (d.cares < 1) t = 'Tap FEED to give your pet a snack!';
    else if (d.cares < 2) t = 'Now tap PLAY. Caring for pets earns coins and levels.';
    else if (d.cares < 5) t = 'See a thought bubble? That is a wish. Wishes give extra coins!';
    else if (!d.shopSeen && d.coins >= 15) t = 'You have coins to spend. Tap SHOP!';
    else if (!d.walked && d.cares < 14) t = 'Try WALK YOUR PET. They will follow your mouse or finger.';
    h.textContent = t; h.classList.toggle('hidden', !t); this.placeMessages();
  },
  // Hints and messages sit just below the row of pet names, however many rows it takes
  placeMessages() {
    const bar = $('pet-switcher').getBoundingClientRect(), y = Math.max(52, bar.bottom) + 8, h = $('hint');
    h.style.top = y + 'px';
    $('toast').style.top = y + (h.classList.contains('hidden') ? 0 : h.offsetHeight + 8) + 'px';
  },

  // Buttons for music and sound show if they are on or off
  showSound() {
    $('btn-help').textContent = innerWidth < 600 ? '?' : 'HOW TO PLAY';
    [['music', 'MUSIC'], ['sound', 'SOUND']].forEach(([k, text]) => { const b = $('btn-' + k), on = PetSound.on[k]; b.textContent = innerWidth < 600 ? (k === 'music' ? '\u266B' : '\u266A') + (on ? '' : ' X') : text + (on ? ' ON' : ' OFF'); b.classList.toggle('off', !on); b.setAttribute('aria-pressed', on); b.title = b.ariaLabel = 'Turn ' + k + (on ? ' off' : ' on'); });
  },

  // Runs once, when the page opens
  begin() {
    document.querySelectorAll('.logo').forEach(c => { c.width = c.height = 32; drawLogo(c.getContext('2d')); });
    $('coin-pic').appendChild(pictureCanvas(10, 9, 2, drawCoin));
    ['music', 'sound'].forEach(k => $('btn-' + k).addEventListener('click', () => { PetSound.toggle(k); this.showSound(); PetSound.fx('click'); saveGame(); }));
    $('btn-help').addEventListener('click', () => { PetSound.fx('click'); this.openHelp(); });
    $('btn-shop').addEventListener('click', () => { PetSound.fx('click'); this.openShop(); });
    $('btn-book').addEventListener('click', () => { PetSound.fx('click'); this.openBook(); });
    $('btn-seek').addEventListener('click', () => { PetSound.fx('click'); this.openSeek(); });
    this.showSound(); this.showCoins(); this.applyPlace(); this.hint();
    addEventListener('resize', () => { this.showSound(); this.drawYard(); this.placeMessages(); });
    if (this.gift) setTimeout(() => this.toast('Welcome back! Your pets saved up ' + this.gift + ' coins for you. Try the new SHOP!', 8000), 600);

    // Keyboard: 1 feed, 2 play, 3 sleep, 4 walk, P pause, arrow keys on a walk, Escape closes a page
    document.addEventListener('keydown', ev => {
      if (ev.target.tagName === 'INPUT' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key === 'Escape' && $('page')) return this.closePage();
      if (gameScreen.classList.contains('hidden') || $('popup-container').lastChild) return;
      if ($('page')) { if (this.seek && ev.key >= '1' && ev.key <= '6') this.seek.key(+ev.key); return; }
      const button = { 1: 'btn-feed', 2: 'btn-play', 3: 'btn-sleep', 4: 'btn-walk', p: 'pause-btn' }[ev.key.toLowerCase()];
      if (button && !ev.repeat) return $(button).click();
      const move = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[ev.key];
      if (move && gameState.isWalking) { ev.preventDefault(); mouseX = Math.max(5, Math.min(95, mouseX + move[0])); mouseY = Math.max(5, Math.min(85, mouseY + move[1])); }
    });
  },
};
