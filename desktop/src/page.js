/* The page of the desktop app: the player on a layer over all screens, the panel, and what connects them to the desktop. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createMascots, createShelf, css, packs } from '../../player/all.js';
import { lookout } from '../../player/post.js';
import look from '../../plugin/src/style.css';
import bookLook from './book.css';
import font from '../../plugin/src/jersey-10.woff2';
import small from '../fonts/nunito-bold.woff2';
import { createTongue } from '../../plugin/src/lang.js';
import { createUi } from '../../plugin/src/ui.js';
import { WORDS, say } from '../../plugin/src/words.js';
import { createAlbum } from './album.js';
import { createThanks } from './thanks.js';
import { createAsk } from './ask.js';
import { createCards } from './cards.js';
import { createAsked } from './asked.js';
import { createAway } from './away.js';
import { createDesk } from './desk.js';
import { createDiary } from './diary.js';
import { createFocus } from './focus.js';
import { friendsPage } from './friends-page.js';
import { createFriendly } from './friends.js';
import { createHung } from './hung.js';
import { english, langs } from './lang.js';
import { createLife } from './life.js';
import { Moments, going } from './moments.js';
import { createMoving, wayOut } from './moving.js';
import * as movie from './movie.js';
import { Tape, begins } from './tape.js';
import { createNews } from './news.js';
import { frame as framed, hidden, pick } from './pick.js';
import * as pictures from './pictures/index.js';
import { LEAST, pace } from './pace.js';
import { Photographer } from './photographer.js';
import { print, sheet } from './print.js';
import { createPeek } from './peek.js';
import { createQuick } from './quick.js';
import { reach } from './reach.js';
import { extra } from './settings.js';
import { timePage } from './time.js';

const OURS = '.pxm-panel, .pxm-book, .pxm-menu', // what wants the keyboard
  CORNER = 8, // px: the panel is round there
  PEEKS = 108; // and the book looks out here, see .pxm-peek
const { desktop } = window,
  $ = id => document.getElementById(id);
/* nobody finishes answers here, they keep you company */
for (const p of packs)
  for (const a of p.achievements)
    if (a.id === 'answers-100')
      Object.assign(a, { name: 'By your side', how: 'Keep you company for 40 hours', steps: [25, 100, 500], per: 0.4 });

let world = null;
pace(() => world);

async function begin() {
  const kept = await desktop.begin(),
    layer = $('mascots'),
    desk = createDesk({ layer, marks: $('desk'), over: [$('shot'), $('quick'), $('hung')] }),
    { can } = kept.own;
  Object.assign(WORDS, english(can));
  const tongue = createTongue(langs(can));
  let own = kept.own,
    life = null,
    hung = null, // the picture frame
    time = null, // the focus timer and the reminders, see main/timer.js
    tools = [], // what the coding tools are at, see main/tools.js
    locked = false,
    focus = null, // see focus.js
    quick = null; // what the three dots open
  const style = document.createElement('style');
  style.textContent = `@font-face{font-family:'Pixel Mascots';src:url(${font}) format('woff2')}@font-face{font-family:'Pixel Mascots Small';font-weight:700;src:url(${small}) format('woff2')}${css}${look}${bookLook}`;
  document.head.prepend(style);

  const away = createAway({ stream: () => own.stream, desktop });
  const store = createMascots({
    packs,
    key: 'pixel-mascots-desktop',
    t: say,
    line: tongue.line,
    onMenu: (id, keys) => !open && !!quick?.show(id, keys),
    starter: true,
    points: !can.blind, // nobody says where the pointer is there, so no games that follow it
    invites: () => !open && !locked && !focus.on && !quick?.open && !desk.quiet,
    places: desk.places.filter(p => can.windows || p.id !== 'windows'),
    screens: desk.screens,
    emojis: true,
    elsewhere: away,
    snail: { runsOn: 30, hush: () => focus.on },
    stories: { hush: () => focus.on },
    hush: () => focus.on || locked || desk.quiet, // no birthday over a film either
    naps: () => !open && LEAST, // every edge they stand on comes with a message, see 'desk'
    /* nothing to be heard over a film, or while you are away */
    heard: () => !locked && !!desk.now?.at && !desk.quiet,
    /* the real window they came down on, and only when you want it: some scenes ask for it by themselves */
    quakes: ({ on, force }) => {
      const l = store.settings.shake && desk.lineOf(store.world.surface(on)?.el);
      if (l && l.kind !== 'things') desktop.say('shake', l.kind === 'windows' ? l.win : l.key.replace(/b$/, ''), force);
      return null;
    },
    /* and the picture frame rocks a little, whatever that says: it is ours */
    lands: ({ on, force }) => desk.lineOf(store.world.surface(on)?.el)?.key === 'frame' && hung?.rock(force),
    defaults: { places: ['floor', 'windows', 'things', 'ceiling'], sound: true, panel: 'window' },
  });
  /* the letters are chosen by the language of the page, see the plugin's style.css */
  const speaks = ({ tongue: id }) => {
    document.documentElement.lang = id;
    tongue.use(id, store);
  };
  speaks(kept.own);
  store.subscribe(() => tongue.fresh(store)); // mascots that came in since
  if (kept.settings) store.receive('settings', kept.settings);
  if (kept.save) store.receive('save', kept.save);
  away.start(store);
  away.turn();
  store.link({ write: (kind, value) => desktop.say('keep', kind, JSON.parse(JSON.stringify(value))) });
  const shelf = createShelf({ store, name: 'pixel-mascots-desktop' });

  let cards = null;
  const friends = createFriendly({
    store,
    ours: [...packs],
    say,
    desktop,
    called: () => own.called,
    focus: {
      get on() {
        return !!focus?.on;
      },
      get running() {
        return !!focus?.running;
      },
    },
    locked: () => locked,
    mailed: () => cards?.ids || [],
  });

  /* ---- the panel ---- */
  /* You asked for something: when whoever does it is behind the panel, the panel goes, so you can see it */
  const acted = id => {
    const e = document.querySelector('.pxm-panel'),
      r = e?.getBoundingClientRect(),
      b = layer.getBoundingClientRect();
    if (
      r &&
      store.world.pets.some(
        p =>
          (!id || p.id === id) &&
          p.x + b.left + p.half > r.left &&
          p.x + b.left - p.half < r.right &&
          p.y + b.top > r.top + 4 && // not who stands on it
          p.y + b.top - p.high < r.bottom,
      )
    )
      store.show(null);
  };
  /* ---- the moments that were kept ---- */
  const moments = new Moments(() => store.world, new Tape()),
    thanks = createThanks({ ask: () => desktop.gallery(), wanted: () => store.settings.updates, tell: () => album.thanked() }),
    album = createAlbum({
      React,
      store,
      desktop,
      moments,
      ours: packs,
      called: () => own.called,
      keeping: () => own.keeping,
      thanks,
      news: true,
      shares: !!can.share,
      t: say,
      changed: () => peek.say(),
      room: () => {
        if (!open) seat(true);
        const { offsetWidth: w, offsetHeight: h } = $('book');
        return { w: w - 16, h: h - 16 };
      },
    });
  /* what is asked for in the panel comes in its place */
  const openBook = (tab, from) => {
      menu.close();
      album.show(tab, from);
      store.show(null);
    },
    snap = only => {
      const ok = album.keep(only);
      if (ok) store.show(null);
      return ok;
    };
  /* the settings of the stream window, on a page of their own size */
  const menu = {
    page: '',
    open(page = 'window') {
      menu.page = page;
      album.close();
      store.show(null);
      store.tell();
    },
    close() {
      if (!menu.page) return;
      menu.page = '';
      store.tell();
    },
  };
  /* the book looks out from behind the panel, and comes up when you point at it */
  const peek = createPeek({ root: $('peek'), album, open: from => openBook('', from), t: say });
  /* how: 'paste' or 'open', or a picture itself. What came of it, for the page */
  const mail = async how => {
    const bytes = typeof how === 'string' ? await desktop.mail(how) : how;
    if (bytes === null) return '';
    const is = await cards.take(bytes);
    if (is === 'here') acted();
    else if (typeof how !== 'string') {
      const p = store.world.pets.find(q => !q.friend && !q.silent);
      p?.say(say(`mail_${is}`), null, 6000);
    }
    return is;
  };
  const ui = createUi(
    React,
    store,
    { box: new Set(), sidebar: new Set() },
    () => {},
    extra({
      own: () => own,
      life: () => life,
      desktop,
      acted,
      openBook,
      snap,
      menu,
      pages: {
        time: timePage({ time: () => time, say: (...x) => desktop.say('time', ...x) }),
        friends: friendsPage({ friends, acted, ours: packs, time: () => time, mail: how => mail(how), own: () => own, desktop }),
      },
    }),
  );
  createRoot($('panel')).render(React.createElement(ui.Panel));
  createRoot($('book')).render(React.createElement(album.View));
  createRoot($('menu')).render(React.createElement(menu.View));
  let open = false,
    spot = null; // the screen the panel is on
  /* whoever stands where the panel comes up runs out from behind it, and stays out while it is open */
  let clear = 0,
    climbs = 0; // somebody gets up on it
  const aside = () => {
    clearTimeout(clear);
    const e = document.querySelector('.pxm-panel');
    if (!e) return desk.aside(null); // the book lies over everything
    const b = layer.getBoundingClientRect(),
      r = e.getBoundingClientRect(),
      gap = 16,
      at = { x0: r.left - b.left - gap, x1: r.right - b.left + gap, y0: r.top - b.top, y1: r.bottom - b.top };
    const s = desk.screenAt((at.x0 + at.x1) / 2, (at.y0 + at.y1) / 2) || { x0: 0, x1: b.width };
    /* from the panel on, everybody makes room for the next one */
    const run = all => {
      const pets = (store.world?.pets || []).filter(p => !(p.held || p.air || p.roof || Math.abs(p.y - at.y1) > 40)),
        out = p => wayOut(p.x, at, s, 160);
      let x = at.x0;
      for (const p of [...pets].sort((a, b) => b.x - a.x)) {
        if (p.x - p.half > at.x1 || (p.x + p.half > at.x0 && out(p) !== -1)) continue;
        const to = Math.min(p.x, x - p.half);
        x = to - p.half * 0.9;
        if (to < p.x - 4 && (all || !p.busy)) p.go(() => p.walk(to, 'run'));
      }
      /* the same on the other side */
      x = at.x1;
      for (const p of [...pets].sort((a, b) => a.x - b.x)) {
        if (p.x + p.half < at.x0 || (p.x - p.half < at.x1 && out(p) !== 1)) continue;
        const to = Math.max(p.x, x + p.half);
        x = to + p.half * 0.9;
        if (to > p.x + 4 && (all || !p.busy)) p.go(() => p.walk(to, 'run'));
      }
    };
    run(false);
    /* and then whoever was still busy with something */
    clear = setTimeout(() => {
      run(true);
      const till = performance.now() + 6000,
        /* not before the last one is out: a floor that ends behind it would throw it off */
        shut = () => {
          const late = store.world?.pets.some(
            p => !p.roof && !p.gone && Math.abs(p.y - at.y1) < 40 && p.x + p.half > at.x0 + 8 && p.x - p.half < at.x1,
          );
          if (late && performance.now() < till) clear = setTimeout(shut, 200);
          else desk.aside(at);
        };
      clear = setTimeout(shut, 600);
    }, 1800);
  };
  /* its upper edge is a place to stand, beside the book that looks out there. When it closes, they fall */
  const ledge = () => {
    const e = document.querySelector('.pxm-panel:not(.pxm-first)'),
      [x, y] = desk.now?.at || [0, 0],
      x0 = e && $('panel').offsetLeft + e.offsetLeft + x,
      was = desk.stand(
        'panel',
        e && { x0: x0 + CORNER, x1: x0 + e.offsetWidth - PEEKS, y: $('panel').offsetTop + e.offsetTop + y },
      );
    if (was?.moved) store.world?.wake();
    if (e !== sized) {
      size.disconnect();
      if ((sized = e)) size.observe(e);
    }
  };
  let sized = null;
  const size = new ResizeObserver(ledge);
  /* it stays where it opened, until the screens themselves are others */
  const seat = fresh => {
    const p = store.pet(store.open),
      d = desk.now,
      [x, y] = d?.at || [0, 0],
      /* the book without the panel: where you clicked, or where they are when nobody says where the pointer is */
      q = p || (at && { x: at.x + x, y: at.y + y }) || store.world?.pets[0],
      s = q ? desk.screenAt(q.x, q.y) : desk.screens()[0],
      all = `${d?.w} ${d?.h}`;
    if (s && (fresh || !spot || spot.all !== all))
      spot = { ...((!fresh && desk.screens().find(q => q.id === spot?.id)) || s), all };
    if (spot)
      for (const id of ['panel', 'book', 'menu', 'peek'])
        Object.assign($(id).style, {
          left: `${spot.work.x0 - x}px`,
          top: `${spot.work.y0 - y}px`,
          width: `${spot.work.x1 - spot.work.x0}px`,
          height: `${spot.work.y1 - spot.work.y0}px`,
        });
  };
  const frame = () => {
    /* while the book comes in the place of the panel, or the other way round, neither is there for a moment */
    const is = !!document.querySelector(OURS) || album.open || !!menu.page || !!store.open;
    peek.behind(document.querySelector('.pxm-panel:not(.pxm-first)'));
    if (is) {
      const fresh = !open;
      if (fresh) desktop.say('panel', true);
      seat(fresh);
      open = true;
      ledge();
      if (fresh) {
        aside();
        clearTimeout(climbs);
        climbs = setTimeout(() => open && Math.random() < 0.5 && life?.look('panel'), 5000);
      }
    } else if (open) {
      open = false;
      spot = null;
      desktop.say('panel', false);
      ledge();
      aside();
      store.world?.wake();
    }
  };
  /* it goes where you drag it, also over to another screen, and opens there the next time */
  const moving = createMoving({
    root: $('panel'),
    to(x, y) {
      const [dx, dy] = desk.now?.at || [0, 0],
        s = desk.screenAt(x + dx, y + dy);
      if (!s || s.id === spot?.id) return;
      spot = { ...s, all: `${desk.now?.w} ${desk.now?.h}` };
      seat(false);
    },
    moves() {
      ledge();
      peek.place();
    },
    end(panelAt) {
      desktop.say('own', { panelAt });
      ledge();
      peek.place();
      aside();
    },
  });
  moving.show(own.panelAt);
  const watch = new MutationObserver(frame);
  for (const id of ['panel', 'book', 'menu']) watch.observe($(id), { childList: true });
  const show = tab => {
    if (!tab) {
      album.close();
      menu.close();
      return store.show(null);
    }
    if (tab === 'book') return openBook();
    if (tab === 'stream') return menu.open();
    album.close();
    menu.close();
    if (tab.pet) return store.show(tab.pet, tab.tab); // you clicked one in the stream window
    if (!store.met.length) {
      store.later = false;
      return store.tell();
    }
    return store.show(store.open || store.settings.pets[0] || store.met[0], tab === true ? undefined : tab);
  };

  addEventListener('keydown', e => e.key === 'Tab' && document.documentElement.classList.add('keys'), true);
  addEventListener('pointerdown', () => document.documentElement.classList.remove('keys'), true);

  /* ---- the pointer ---- */
  /* Clicks go through this window until the pointer is on something of ours. While it isn't, the page hears of the pointer
     from the app, and hands that on as if it had come by itself */
  let solid = false,
    at = null,
    down = false;
  /* In front of a program in full screen every click is for the program: only what you have opened yourself takes one */
  const found = ({ x, y }) => {
      const e = document.elementFromPoint(x, y),
        [a, b] = desk.now?.at || [0, 0];
      return e && desk.over(x + a, y + b) && !e.closest('#panel, #book, #menu') ? null : e;
    },
    touch = () => {
      if (down) return;
      if (can.boxes) {
        /* nobody says there when you press somewhere else. So while the small card is open every press is ours, as with any menu */
        const l = quick?.open ? [[0, 0, innerWidth, innerHeight]] : reach(),
          now = JSON.stringify(l);
        if (now !== solid) desktop.say('solid', ((solid = now), l));
        return;
      }
      if (!at) return;
      const e = found(at),
        on = !!e && e !== document.documentElement && e !== document.body;
      if (on !== solid) desktop.say('solid', (solid = on));
    };
  addEventListener(
    'pointermove',
    e => {
      if (store.world) store.world.moved = performance.now();
      if (!e.isTrusted) return;
      down = e.buttons > 0; // let go where the page didn't see it
      at = { x: e.clientX, y: e.clientY };
      touch();
    },
    { passive: true },
  );
  addEventListener(
    'pointerdown',
    e => {
      down = true;
      if (store.world) store.world.moved = performance.now(); // a click is no key, however long the pointer was at rest
      if (e.target.closest?.(OURS)) desktop.say('type');
    },
    true,
  );
  for (const x of ['pointerup', 'pointercancel'])
    addEventListener(
      x,
      () => {
        down = false;
        setTimeout(touch, 0);
      },
      true,
    );
  /* In a browser the pointer is gone when it leaves the page. Here it is still on the screen, only over something else, and
     nobody would hear of it again before it moves */
  for (const x of ['pointerout', 'blur'])
    addEventListener(x, e =>
      setTimeout(() => {
        if (at && !can.blind && !e.relatedTarget && store.world) store.world.pointer ||= { ...at, down: false, touch: false };
      }),
    );
  setInterval(touch, can.boxes ? 50 : 100); // somebody walked under a pointer that stands still
  desktop.on('pointer', p => {
    if (down) return;
    at = p;
    /* on what it is over, so that things say what they are */
    (found(p) || document.documentElement).dispatchEvent(
      new PointerEvent('pointermove', { clientX: p.x, clientY: p.y, pointerType: 'mouse', isPrimary: true, bubbles: true }),
    );
    touch();
  });

  desktop.on('pressed', p => quick?.beside(p));

  /* ---- a newer version ---- */
  store.version = own.version;
  store.asks = 'GitHub';
  const looks = lookout({
    key: 'pixel-mascots-desktop.newest',
    version: own.version,
    wanted: () => store.settings.updates,
    ask: () => desktop.newest(),
    tell: x =>
      store.offer(
        x && {
          version: x.version,
          notes: x.notes,
          word: 'download',
          update() {
            store.show(null);
            window.open(x.file);
          },
        },
      ),
  });
  let told = store.settings.updates;
  store.subscribe(() => {
    if (told !== store.settings.updates && (told = store.settings.updates)) {
      looks.look();
      thanks.look();
    }
  });

  /* ---- the desktop ---- */
  const ask = createAsk({ desk, store, own: () => own, desktop, say });
  setInterval(() => ask(open), 500);
  desktop.on('freed', () => life?.freed());
  desktop.on('tug', p => life?.tugged(p));
  let front = null, // where the window in front is
    fronted; // and the last one that wasn't ours, as text
  let playing = false; // it may have started before anybody was here
  const start = () => {
    store.mount(layer);
    world = store.world;
    shelf.start();
    life = createLife({ front: () => front, store, desk, own: () => own, say, desktop, hush: () => focus.on });
    life.music(playing);
    store.known = true;
    store.tell();
    let was = '';
    setInterval(() => {
      const l = [...new Set(store.world.pets.map(p => desk.under(p)?.win).filter(Boolean))];
      if (was !== (was = l.join())) desktop.say('riding', l);
      /* switched off, and the last one has left */
      if (store.world.empty && !store.world.raf && !open) {
        store.push(); // this page goes, so nothing may still wait to be written down
        desktop.say('rest');
      }
    }, 120);
  };
  desktop.on('desk', d => {
    life?.leaving(d);
    const { moved, fresh } = desk.take(d);
    if (!life) start();
    else {
      life.arrive();
      life.ride(moved);
      life.opened(fresh);
    }
    store.world?.wake();
    if (open) frame();
  });
  desktop.on('front', r => {
    front = r ?? undefined;
    const was = fronted;
    if (r) fronted = JSON.stringify(r);
    /* you went to another window: that is a click somewhere else, only that nobody tells us of those */
    const { on } = store.world?.games || {},
      at = r && fronted;
    if (!on || !at) return;
    /* the one you were in before it began: the first we hear of may be the one you have just gone to */
    on.front ??= was ?? at;
    if (on.front !== at) store.world.games.stop('another window');
  });
  desktop.on('idle', s => {
    life?.idle(s);
    friends.idle(s);
    diary.tick(s, store.world);
  });
  desktop.on('friends', friends.set);
  desktop.on('friend', friends.heard);
  desktop.on('music', on => {
    playing = on;
    life?.music(on);
  });
  desktop.on('locked', on => (locked = on));
  desktop.on('own', o => {
    own = o;
    away.turn();
    speaks(own);
    store.tell();
  });
  desktop.on('time', x => {
    time = x;
    store.tell();
  });
  focus = createFocus({ store, time: () => time, say, desktop });
  desktop.on('tools', l => (tools = l));
  const news = createNews({ store, list: () => tools, by: x => own.tools[x], focus, say, desktop });
  desktop.on('panel', show);
  desktop.on('stream', away.take);
  desktop.on('home', () => store.goHome());
  desktop.on('out', on => store.set({ on }));
  const diary = createDiary({ store, t: say, days: () => album.days, write: album.writeDay });
  addEventListener('pagehide', diary.keep);
  desktop.on('news', kind => {
    focus.news(kind);
    /* the time you worked is over: the break begins, or that was all of it */
    if (['rest', 'over'].includes(kind)) diary.worked(time?.focus.minutes || 0);
  });
  /* ---- cards by airmail ---- */
  cards = createCards({
    store,
    ours: packs,
    say,
    keep: m => album.put(m),
    back: p => album.keep(p.id, 'airmail'),
    named: () => friends.named(),
    busy: () => !!focus?.on || store.world.mode() !== 'off' || desk.quiet,
  });
  /* A picture can be dropped on a mascot or on the panel */
  const carries = e => !!e.dataTransfer?.types.includes('Files');
  for (const kind of ['dragenter', 'dragover'])
    addEventListener(kind, e => {
      if (!carries(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });
  addEventListener('drop', async e => {
    e.preventDefault();
    const file = [...(e.dataTransfer?.files || [])].find(f => f.size < 20e6);
    if (file) mail(new Uint8Array(await file.arrayBuffer()));
  });
  desktop.on('snap', () => album.open || snap());
  moments.start();
  const asked = createAsked({
    root: $('shot'),
    desk,
    store,
    album,
    closed: () => !open && !desk.now?.over?.length,
    asks: () => own.keeping === 'ask',
    keeps: () => own.keeping === 'keep',
    t: say,
  });
  quick = createQuick({
    friends,
    cards,
    root: $('quick'),
    desk,
    store,
    t: say,
    pointer: () => at,
    opened: on => desktop.say('presses', on),
    does: {
      photo: p => {
        store.world.sounds.effect('camera', { x: p.x, asked: true });
        quick.flash(p);
        asked.show({ by: p.id, shots: [...moments.list], on: { by: p.id }, last: true, asked: true });
      },
      book: () => openBook('days'),
      panel: (id, tab) => store.show(id, tab),
    },
  });
  hung = createHung({
    root: $('hung'),
    desk,
    store,
    album,
    own: () => own,
    put: frameAt => desktop.say('own', { frameAt }),
    open: () => openBook('days'),
    carried: l => {
      store.world?.wake();
      life?.ride([l]);
    },
    fresh: () => life?.look('frame'),
    t: say,
  });
  setInterval(hung.step, 500);
  const photographer = new Photographer({
    world: () => store.world,
    list: () => moments.list,
    on: () => own.photos,
    hush: () => focus.on || open,
    known: (id, egg) => !!store.save.pets?.[id]?.secrets?.includes(egg),
    pictured: on => album.pictured(on),
    part: (on, shots, story) => album.shoot({ shots, on, story }),
    taken: x => asked.show(x),
    asking: () => asked.busy,
    missed: () => asked.missed,
    top: (x, y) => desk.screenAt(x, y)?.y0 ?? 0,
  });
  photographer.start();
  window.pixelMascots = {
    say,
    store,
    own: () => own,
    moments: Object.assign(moments, { movie: { ...movie, begins }, framed, going, hidden, pick, pictures, print, sheet }),
    desk,
    focus,
    news,
    friends,
    cards,
    album,
    thanks,
    photographer,
    asked,
    hung,
    quick,
    diary,
    get life() {
      return life;
    },
  }; // to look inside
  desktop.say('ready');
  setInterval(() => desktop.say('alive'), 5000); // or the app takes this page for one that hangs
}
begin();
