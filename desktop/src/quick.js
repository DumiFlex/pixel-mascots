/* The small card the three dots and a right-click open: what you do most, and the way to the whole panel. It stays where it came
   up, never takes the keyboard by itself, and goes when you click somewhere else or the pointer has been away for a moment. */
import { bought } from '../../player/rules.js';
import { DIE, paint, pictureOf } from '../../player/index.js';

const GAP = 8, // px that stay free at the edge of the screen
  FAR = 90, // px from the card and the mascot: that far the pointer is away
  AWAY = 900, // ms it may be
  BLIND = 20000; // and where nobody says where the pointer is, it goes after so long

/* 12 by 11: # is the colour of the words around it */
const INKS = { o: '#8fb7ff', O: '#dfeaff', p: '#8a62d6', w: '#fffdf7', y: '#ffc93f', r: '#c8563c', R: '#e8836a' };
export const ICONS = {
  emoji: [
    '....####....',
    '..##yyyy##..',
    '.#yyyyyyyy#.',
    '.#yy#yy#yy#.',
    '#yyy#yy#yyy#',
    '#yyyyyyyyyy#',
    '#yy#yyyy#yy#',
    '.#yy####yy#.',
    '.#yyyyyyyy#.',
    '..##yyyy##..',
    '....####....',
  ],
  /* two of them side by side */
  friends: [
    '............',
    '..##........',
    '.#yy#..##...',
    '.#yy#.#oo#..',
    '.#yy#.#oo#..',
    '..##..#oo#..',
    '.####..##...',
    '#yyyy#####..',
    '#yyyy#oooo#.',
    '#yyyy#oooo#.',
    '.##########.',
  ],
  wave: [
    '....#.#.....',
    '...#w#w#.#..',
    '...#w#w##w#.',
    '...#w#w##w#.',
    '.#.#w#w#w#..',
    '#w##wwwww#..',
    '#wwwwwwww#..',
    '.#wwwwwww#..',
    '..#wwwwww#..',
    '...#wwww#...',
    '....####....',
  ],
  dance: [
    '............',
    '....######..',
    '....#pppp#..',
    '....######..',
    '....#...#...',
    '....#...#...',
    '....#...#...',
    '..###.###...',
    '.#pp##pp#...',
    '.#pp##pp#...',
    '..##..##....',
  ],
  home: [
    '.....##.....',
    '....#rr#....',
    '...#rrrr#...',
    '..#rrrrrr#..',
    '.#rrrrrrrr#.',
    '############',
    '.#wwwwwwww#.',
    '.#www##www#.',
    '.#ww#oo#ww#.',
    '.#ww#oo#ww#.',
    '.##########.',
  ],
  photo: [
    '............',
    '....####....',
    '.##########.',
    '.#ww####ww#.',
    '.#w#oooo#w#.',
    '.#w#oOOo#w#.',
    '.#w#oOoo#w#.',
    '.#w#oooo#w#.',
    '.#ww####ww#.',
    '.##########.',
    '............',
  ],
  looks: [
    '............',
    '...######...',
    '...#pppp#...',
    '...#pppp#...',
    '...#pppp#...',
    '...#wwww#...',
    '...#pppp#...',
    '.##########.',
    '.#pppppppp#.',
    '..########..',
    '............',
  ],
  book: [
    '............',
    '..########..',
    '.#rrRrrrrr#.',
    '.#rrRwwwwr#.',
    '.#rrRwoowr#.',
    '.#rrRwwwwr#.',
    '.#rrRrrrrr#.',
    '.#rrRrrrrr#.',
    '.##########.',
    '.#wwwwwwww#.',
    '..########..',
  ],
  quiet: [
    '....###.....',
    '..##yy#.....',
    '.#yyy#......',
    '.#yy#.......',
    '#yyy#.......',
    '#yyy#.......',
    '#yyyy#....#.',
    '.#yyyy####y#',
    '.#yyyyyyyy#.',
    '..##yyyy##..',
    '....####....',
  ],
  loud: [
    '.....##.....',
    '.#...##...#.',
    '....####....',
    '...#yyyy#...',
    '..#yyyyyy#..',
    '###yyyyyy###',
    '..#yyyyyy#..',
    '...#yyyy#...',
    '....####....',
    '.#...##...#.',
    '.....##.....',
  ],
  away: [
    '............',
    '.#######....',
    '.#wwwww#....',
    '.#wwwww#.#..',
    '.#wwwww#.##.',
    '.#ww########',
    '.#wwwww#.##.',
    '.#wwwww#.#..',
    '.#wwwww#....',
    '.#######....',
    '............',
  ],
};
/* the light of the camera, small and only at who is in the picture: nothing flashes over the screen */
const LIGHT = ['...w...', '...w...', '.w.w.w.', 'wwwwwww', '.w.w.w.', '...w...', '...w...'].join('');
const drawn = (pic, k) => {
  const c = document.createElement('canvas');
  c.ariaHidden = 'true';
  paint(c, pic.w, pic.h, pic.px);
  c.style.width = `${pic.w * k}px`;
  return c;
};
/* ink: a computed colour, rgb(…). Light lines around white would be one white spot, so then white is grey */
export function iconOf(name, ink) {
  const l = ink
      .match(/[\d.]+/g)
      .slice(0, 3)
      .map(Number),
    line = `#${l.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`,
    inks = { ...INKS, '#': line, ...(l[1] > 128 && { w: '#6d6d7a' }) };
  return { w: ICONS[name][0].length, h: ICONS[name].length, px: [...ICONS[name].join('')].map(c => inks[c] || null) };
}
/* what it is given with one click: of what it has most of, or nothing */
export const snackFor = (pack, own, settings) =>
  pack.foods
    .filter(f => own.snacks[f.id] > 0 && bought('foods', f, own, settings))
    .sort((a, b) => own.snacks[b.id] - own.snacks[a.id])[0] || null;
/* Where a card of w by h goes for somebody at x, whose feet and head are at y0 and y1: over its head, else beside it. work is
   the screen without its taskbar */
export function seatOf({ w, h }, { x, half, y0, y1 }, work) {
  const inside = (v, a, b) => Math.max(a, Math.min(b, v)),
    left = v => inside(v, work.x0 + GAP, Math.max(work.x0 + GAP, work.x1 - w - GAP)),
    over = y0 - 34 - h; // the dots stay free, a second click on them closes it
  if (over >= work.y0 + GAP) return [left(x - w / 2), over];
  const under = y1 + 34;
  if (under + h <= work.y1 - GAP) return [left(x - w / 2), under];
  const side = x + half + 16 + w <= work.x1 - GAP ? x + half + 16 : x - half - 16 - w;
  return [left(side), inside((y0 + y1) / 2 - h / 2, work.y0 + GAP, work.y1 - h - GAP)];
}

/* does: { photo(p), book(), panel(id, tab) }   pointer(): where it is on the page, or null
   opened(on): it is there, or gone. From then on beside(at) has to be told of a press on another window */
export function createQuick({
  root,
  desk,
  store,
  does,
  friends = null,
  cards = null,
  pointer,
  opened = () => {},
  t,
  clock = () => performance.now(),
}) {
  let now = null; // { p, card, seen, keys }
  const hide = back => {
    if (!now) return;
    const { card, keys, p } = now;
    now = null;
    opened(false);
    card.classList.add('pxm-going');
    card.inert = true;
    setTimeout(() => card.remove(), 160);
    if (back && keys && !p.dead) p.hit.focus();
  };
  const near = ({ x, y }) => {
    const { card, p } = now,
      b = root.getBoundingClientRect(),
      r = card.getBoundingClientRect(),
      gone = (x0, y0, x1, y1) => Math.max(x0 - x, x - x1, y0 - y, y - y1),
      [y0, y1] = p.roof ? [p.y, p.y + p.high] : [p.y - p.high, p.y];
    return (
      Math.min(
        gone(r.left, r.top, r.right, r.bottom),
        gone(p.x + b.left - p.half, y0 + b.top, p.x + b.left + p.half, y1 + b.top),
      ) < FAR
    );
  };
  const step = () => {
    if (!now) return;
    const at = pointer(),
      n = clock();
    if (now.keys ? now.card.contains(document.activeElement) : at ? near(at) : now.card.matches(':hover')) now.seen = n;
    if (n - now.seen > (at || now.keys ? AWAY : BLIND) || now.p.dead || now.p.held || store.open) return hide();
    setTimeout(step, 100);
  };
  /* the arrow keys go from one to the next */
  const steps = e => x => {
    const l = [...e.querySelectorAll('button')],
      i = l.indexOf(document.activeElement),
      wide = getComputedStyle(e.querySelector('.pxm-tiles, .pxm-faces')).gridTemplateColumns.split(' ').length,
      to = {
        ArrowRight: i + 1,
        ArrowLeft: i - 1,
        ArrowDown: Math.min(i + wide, l.length - 1),
        ArrowUp: i - wide,
        Home: 0,
        End: l.length - 1,
      }[x.key];
    if (x.key === 'Escape') hide(true);
    else if (to !== undefined) l[(to + l.length) % l.length].focus();
    else return;
    x.preventDefault();
    x.stopPropagation();
  };
  const make = p => {
    const { pack } = p,
      s = store.settings,
      food = snackFor(pack, p.own, s),
      left = pack.foods.reduce((n, f) => n + (p.own.snacks[f.id] || 0), 0),
      calm = s.quiet !== 'off',
      e = document.createElement('div'),
      add = (to, tag, name, text = '') =>
        to.appendChild(Object.assign(document.createElement(tag), { className: name, textContent: text }));
    e.className = 'pxm-ui pxm-quick';
    e.setAttribute('role', 'menu');
    e.setAttribute('aria-label', p.name);
    e.onkeydown = steps(e);
    root.append(e); // its colours are known from here on
    const head = add(e, 'header', '');
    add(head, 'h3', '', p.name);
    if (!p.friend)
      add(head, 'span', '', [t('atLevel', { n: p.level }), p.peckish && t('quick_hungry')].filter(Boolean).join(' · '));
    const grid = add(e, 'div', 'pxm-tiles'),
      ink = getComputedStyle(e).color,
      button = (to, fn, stays = false) => {
        const b = add(to, 'button', '');
        b.type = 'button';
        b.setAttribute('role', 'menuitem');
        b.onclick = () => {
          if (!stays) hide(true);
          fn();
        };
        return b;
      },
      tile = (word, pic, fn, n, stays) => {
        const b = button(grid, fn, stays);
        b.append(drawn(pic, pic.w > 14 ? 1.5 : 2.5));
        add(b, 'span', '', t(word));
        if (n) add(b, 'em', '', n);
        return b;
      };
    tile('quick_photo', iconOf('photo', ink), () => does.photo(p));
    if (p.friend) {
      /* somebody's visitor: it has everything it needs at home */
      if (cards?.has(p)) {
        add(head, 'span', '', t('quick_guest'));
        tile('quick_home', iconOf('home', ink), () => cards.home(p));
        tile('quick_friends', iconOf('friends', ink), () => does.panel(friends.mine()?.id, 'friends'));
        return e;
      }
      const { code, host, theirs } = friends.guest(p);
      add(head, 'span', '', t(host ? 'quick_guest' : theirs ? 'quick_host' : 'quick_room'));
      tile('quick_wave', iconOf('wave', ink), () => friends.act('wave'));
      tile('quick_dance', iconOf('dance', ink), () => friends.act('dance'));
      tile('quick_emoji', iconOf('emoji', ink), () => show(friends.mine()?.id, now?.keys, true));
      tile(host ? 'quick_home' : 'quick_leave', iconOf('home', ink), () =>
        host ? friends.ask('send', code) : friends.ask('leave'),
      );
      tile('quick_friends', iconOf('friends', ink), () => does.panel(friends.mine()?.id, 'friends'));
      return e;
    }
    tile(
      'quick_snack',
      pack.thing((food || pack.foods[0]).id),
      () => {
        /* its last one may be gone by now, and without any this is where you get some */
        if (food && p.feed(food.id)) store.tell();
        else does.panel(p.id, 'care');
      },
      left,
    );
    /* the games come in the place of all this, in a card of the same size */
    const { games } = store.world,
      list = games.list(p);
    if (list.length)
      tile(
        'quick_play',
        DIE,
        () => {
          e.style.height = `${e.offsetHeight}px`;
          e.classList.add('pxm-games');
          grid.replaceChildren();
          for (const id of list) {
            const b = button(grid, () => games.start(id, p)),
              pic = pictureOf(id, pack);
            add(b, 'i', '').append(drawn(pic, pic.w > 14 ? 1.5 : 2.5));
            const text = add(b, 'span', '');
            add(text, 'b', '', t(`game_${id}`));
            add(text, 'small', '', t(`quick_${id}`));
          }
          foot.className = 'pxm-whole pxm-back';
          foot.textContent = t('quick_back');
          foot.onclick = () => {
            const n = make(p);
            n.style.translate = e.style.translate;
            n.style.animation = 'none';
            e.replaceWith(n);
            now.card = n;
            n.querySelector(now.keys ? '.pxm-play' : 'button')?.focus({ preventScroll: true });
          };
          if (now.keys) grid.querySelector('button').focus();
        },
        0,
        true,
      ).className = 'pxm-play';
    tile('quick_looks', iconOf('looks', ink), () => does.panel(p.id, 'looks'));
    tile('quick_book', iconOf('book', ink), () => does.book());
    tile(calm ? 'quick_loud' : 'quick_quiet', iconOf(calm ? 'loud' : 'quiet', ink), () =>
      store.set({ quiet: calm ? 'off' : 'peek' }),
    );
    if (friends) grid.classList.add('pxm-four');
    if (friends && store.emojis(p.id).length) tile('quick_emoji', iconOf('emoji', ink), () => show(p.id, false, true));
    if (friends) tile('quick_friends', iconOf('friends', ink), () => does.panel(p.id, 'friends'));
    tile('quick_away', iconOf('away', ink), () => store.set({ pets: store.settings.pets.filter(x => x !== p.id) }));
    const foot = button(e, () => does.panel(p.id));
    foot.className = 'pxm-whole';
    foot.textContent = t('quick_panel');
    return e;
  };
  /* What it can hold up. One that isn't yours yet says how you get it, and those for coins can be bought right here */
  const faces = p => {
    const e = document.createElement('div'),
      add = (to, tag, name, text = '') =>
        to.appendChild(Object.assign(document.createElement(tag), { className: name, textContent: text })),
      all = store.emojis(p.id);
    e.className = 'pxm-ui pxm-quick pxm-hold';
    e.setAttribute('role', 'dialog');
    e.setAttribute('aria-label', t('emojisOf', { name: p.name }));
    root.append(e);
    const head = add(e, 'header', '');
    add(head, 'h3', '', t('quick_emojis'));
    add(head, 'span', '', t('emojisHad', { n: all.filter(x => x.open).length, all: all.length }));
    const grid = add(e, 'div', 'pxm-faces'),
      foot = add(e, 'p', 'pxm-how', t('emojisHelp')),
      how = x =>
        x.price ? t('emojiCoins', { n: x.price }) : x.level ? t('emojiLevel', { n: x.level }) : t('emojiEggs', { n: x.eggs });
    for (const x of [...all].sort((a, b) => b.open - a.open)) {
      const b = add(grid, 'button', x.open ? '' : 'pxm-shut'),
        name = store.world.line(x.name);
      b.type = 'button';
      b.title = b.ariaLabel = x.open ? name : `${name}, ${how(x)}`;
      b.append(Object.assign(document.createElement('img'), { src: `emojis/${p.pack.id}_${x.id}.png`, alt: '' }));
      if (!x.open) add(b, 'em', '', x.price ? x.price : x.level ? t('emojiAt', { n: x.level }) : '?');
      if (x.price && !x.open) b.lastChild.classList.add('pxm-cost');
      b.onclick = () => {
        if (x.open) {
          hide(true);
          return friends.emoji(p, x.id);
        }
        foot.textContent = `${name}: ${how(x)} `;
        if (!x.price) return;
        const buy = add(foot, 'button', 'pxm-go', t(x.price > store.coins ? 'emojiShort' : 'emojiBuy', { n: store.coins }));
        buy.type = 'button';
        buy.disabled = x.price > store.coins;
        buy.onclick = () => store.buyEmoji(p.id, x.id) && show(p.id, now?.keys, true);
      };
    }
    e.onkeydown = steps(e);
    return e;
  };
  addEventListener(
    'pointerdown',
    e => {
      if (!now || now.card.contains(e.target)) return;
      /* its dots and a right-click (on a Mac also one with Control) close it themselves, with the same press they open it with */
      const { more, root: its } = now.p;
      if (!more.contains(e.target) && !((e.button === 2 || e.ctrlKey) && its.contains(e.target))) hide();
    },
    true,
  );
  /* keys: asked with the keyboard, so that goes on in here. False when there is nobody to show it for */
  function show(id, keys = false, emojis = false) {
    const p = store.pet(id),
      same = now?.p === p && !emojis;
    hide();
    if (same) return true;
    const s = p && desk.screenAt(p.x, p.y);
    if (!s) return false;
    if (!p.asking) p.hush();
    const card = emojis ? faces(p) : make(p),
      [y0, y1] = p.roof ? [p.y, p.y + p.high] : [p.y - p.high, p.y],
      [x, y] = seatOf({ w: card.offsetWidth, h: card.offsetHeight }, { x: p.x, half: p.half, y0, y1 }, s.work);
    card.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
    now = { p, card, keys, seen: clock() };
    opened(true);
    if (keys) card.querySelector('button').focus();
    /* it was only strolling by: it stops for that, and doesn't walk away from under its menu */
    if (!p.scene && !p.cast && !p.air && (!p.busy || (p.busy === 'act' && p.way && !p.item && !p.food))) {
      const mine = now;
      p.go(async () => {
        p.loop(p.idle());
        while (now === mine) await p.wait(100);
        await p.back();
      });
    }
    step();
    return true;
  }
  return {
    hide,
    /* a press on a window behind this page, which no event tells of. It may have been a moment ago */
    beside({ x, y }) {
      const e = now && document.elementFromPoint(x, y);
      if (now && !now.card.contains(e) && !now.p.root.contains(e)) hide();
    },
    flash(p) {
      const u = store.world.unit,
        c = drawn({ w: 7, h: 7, px: [...LIGHT].map(x => (x === 'w' ? '#fffdf0' : null)) }, u * 2);
      c.className = 'pxm-light';
      c.style.translate = `${Math.round(p.x + p.dir * p.half * 0.8 - 7 * u)}px ${Math.round((p.roof ? p.y + p.high * 0.7 : p.y - p.high * 0.7) - 7 * u)}px`;
      root.append(c);
      setTimeout(() => c.remove(), 160);
    },
    get open() {
      return now?.p.id || null;
    },
    show,
  };
}
