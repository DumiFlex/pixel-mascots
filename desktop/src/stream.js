/* What is in the stream window: the ones you chose, on nothing, on a colour or in one of their places */
import { createMascots, createShelf, css, packs } from '../../player/all.js';
import { FEET, HIGH, SPEED, WIDE, backdrop, moving } from '../../player/backgrounds/index.js';
import { seasonOf } from '../../player/rules.js';
import { unitOf } from '../../player/util.js';
import look from '../../plugin/src/style.css';
import font from '../../plugin/src/jersey-10.woff2';
import { createTongue } from '../../plugin/src/lang.js';
import { WORDS, say } from '../../plugin/src/words.js';
import { sizeIn } from '../main/streams.js';
import { newer } from './away.js';
import { createCheers } from './cheers/index.js';
import { letters } from './cheers/letters.js';
import { english, langs } from './lang.js';
import { LEAST, pace } from './pace.js';

const { stream } = window,
  $ = id => document.getElementById(id);
Object.assign(WORDS, english({ windows: true, over: true }));

/* Your settings, as they are in a stream: they walk about more, nobody hides at night or sends for parcels there, and who, where and how large is
   chosen for this window alone */
export const inStream = (settings, s, high = 0) => ({
  ...settings,
  on: true,
  pets: s.who,
  places: [s.shape === 'whole' && s.lines.length ? 'lines' : 'floor'],
  size: sizeIn(s, settings?.size, high),
  side: 'middle',
  wander: 'lots', // the whole window is theirs
  quiet: 'off',
  quietFrom: '',
  quietTo: '',
  snail: false,
  wishes: false, // nobody can click there
  updates: false,
  through: false,
  shake: false,
});

async function begin() {
  let { settings, save, stream: s, tongue: spoken } = await stream.begin(),
    draws = false,
    here = new Set(), // whose save has come along with them
    f = 0;
  const layer = $('mascots'),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    style = document.createElement('style');
  style.textContent = `@font-face{font-family:'Pixel Mascots';src:url(${font}) format('woff2')}${css}${look}`;
  document.head.prepend(style);
  const key = 'pixel-mascots-stream';
  /* nothing is remembered here: the page over the desktop has it all */
  for (const k of ['settings', 'save']) localStorage.removeItem(`${key}.${k}`);
  const floor = $('floor'),
    lines = $('lines'),
    tongue = createTongue(langs()),
    store = createMascots({
      packs,
      key,
      t: say,
      line: tongue.line,
      starter: true,
      places: [
        { id: 'floor', elements: () => [floor] },
        { id: 'lines', apart: true, elements: () => [...lines.children] },
      ],
      naps: () => LEAST,
      heard: () => true,
      onMenu: pet => (stream.say('menu', { pet }), true),
      onPanel: (pet, tab) => (stream.say('menu', { pet, tab }), true),
      defaults: { places: ['floor'], sound: true, panel: 'window' },
    });
  pace(() => store.world);
  const looks = l => {
      if (
        Object.keys(l).some(id =>
          Object.keys(l[id]).some(k => JSON.stringify(store.save.pets[id]?.[k]) !== JSON.stringify(l[id][k])),
        )
      )
        store.edit(v => {
          for (const id in l) if (v.pets[id]) Object.assign(v.pets[id], l[id]);
        });
    },
    tune = () => store.receive('settings', inStream(settings, s, innerHeight));
  document.documentElement.lang = spoken;
  tongue.use(spoken, store);
  store.subscribe(() => tongue.fresh(store));
  if (save) store.receive('save', save);
  store.link({ write: (kind, value) => kind === 'save' && stream.say('save', JSON.parse(JSON.stringify(value))) });
  const shelf = createShelf({ store, name: 'pixel-mascots-desktop' });

  /* ---- behind them ---- */
  /* One pixel of it is one of theirs. What stands still is drawn once, what moves is in front of it */
  let scene = '',
    how = null;
  const place = () => {
    const whole = s.shape === 'whole',
      behind = whole && s.behind === 'place' ? 'nothing' : s.behind,
      unit = unitOf(store.settings.size),
      first = s.who.find(id => store.pack(id)),
      at = behind === 'place' && (s.scene || (first ? store.backs(first)[0].scene : 'meadow'));
    document.body.style.background = behind === 'colour' ? s.colour : '';
    floor.style.bottom = at ? `${(HIGH - FEET) * unit}px` : '0';
    for (const id of ['back', 'front']) $(id).hidden = !at;
    scene = at;
    if (at) {
      const w = innerWidth / unit;
      how = {
        width: Math.max(WIDE, w),
        up: Math.max(0, Math.ceil(innerHeight / unit) - HIGH),
        season: seasonOf(new Date()),
        dark: night(),
      };
      const p = backdrop(at, how);
      p.onto($('back'));
      for (const id of ['back', 'front'])
        Object.assign($(id).style, {
          width: `${p.w * unit}px`,
          height: `${p.h * unit}px`,
          left: `${Math.round((innerWidth - p.w * unit) / 2)}px`,
        });
      moves();
    }
    lines.replaceChildren(
      ...(whole ? s.lines : []).map((l, i) => {
        const e = lines.children[i] || document.createElement('i'); // the same one, so whoever stands on it goes along
        Object.assign(e.style, {
          left: `${l.x0 * innerWidth}px`,
          width: `${(l.x1 - l.x0) * innerWidth}px`,
          top: `${l.y * innerHeight}px`,
        });
        return e;
      }),
    );
    lines.classList.toggle('drawn', draws);
    store.world?.wake();
  };
  const night = () => new Date().getHours() < 6 || new Date().getHours() > 20,
    moves = () => moving(scene, f, how).onto($('front'));
  if (!still)
    setInterval(() => {
      if (!scene) return;
      f++;
      moves();
    }, 1000 / SPEED);
  setInterval(place, 600000); // the day goes by
  addEventListener('resize', () => (tune(), place()));

  /* ---- from the app ---- */
  stream.on('stream', x => {
    s = x.stream;
    here = new Set(s.who.filter(id => here.has(id)));
    tune();
    place();
    cheers.turn();
  });
  stream.on('draws', on => {
    draws = on;
    place();
  });
  const HOW = {
    feed: (p, x) => p.feed(x),
    fetch: p => p.fetch(),
    trick: p => p.trick(),
    special: (p, x) => p.special(x),
    secret: (p, x) => p.secret(x),
    ball: p => store.world.ball(p),
  };
  stream.on('hear', x => {
    if (x.settings) {
      settings = x.settings;
      tune();
      place();
    }
    if (x.save) {
      store.receive('save', x.save);
      /* how they are when they come in is known over there; from then on we know better */
      const fresh = s.who.filter(id => !here.has(id) && store.save.pets[id] && newer(x.save.pets?.[id], store.save.pets[id]));
      if (fresh.length) store.edit(v => fresh.forEach(id => Object.assign(v.pets[id], x.save.pets[id])));
      here = new Set(s.who);
      looks(Object.fromEntries(s.who.filter(id => x.save.pets?.[id]).map(id => [id, pickLooks(x.save.pets[id])])));
    }
    if (x.looks) looks(x.looks);
    if (x.heard) cheers.hear(x.heard);
    const p = x.does && store.pet(x.does.id);
    if (p && Object.hasOwn(HOW, x.does.what)) {
      HOW[x.does.what](p, ...(x.does.with || []));
      setTimeout(() => store.push(), 300);
    }
  });
  const pickLooks = q => ({ wear: q.wear, colour: q.colour, name: q.name, back: q.back });

  /* ---- the pointer ---- */
  let near = false;
  const close = on => near !== on && stream.say('near', (near = on));
  addEventListener('pointermove', () => close(true), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => close(false));

  /* ---- what happens on the stream ---- */
  const cheers = createCheers({
    store,
    layer,
    canvas: $('cheers'),
    letters: letters("'Pixel Mascots', 'Segoe UI', 'Yu Gothic UI', 'Microsoft YaHei UI', 'Malgun Gothic', system-ui, sans-serif"),
    say,
    rules: () => s,
  });
  await document.fonts.load("20px 'Pixel Mascots'").catch(() => {});

  tune();
  place();
  store.mount(layer);
  shelf.start();
  /* the ones you added yourself come a moment later */
  let known = packs.length;
  store.subscribe(() => {
    if (known === store.packs.length) return;
    known = store.packs.length;
    tune();
  });
  setInterval(() => store.push(), 2000); // so that their level in the panel keeps up
  window.pixelStream = {
    store,
    cheers,
    get scene() {
      return scene;
    },
  }; // to look inside
  stream.say('ready');
}
begin();
