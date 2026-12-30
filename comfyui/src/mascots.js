/* The mascots in ComfyUI: the layer over the canvas, the panel, and what connects them to the graph and its runs. It is loaded
   by entry.js, and only when somebody wants them. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createMascots, createShelf, css, packs } from '../../player/all.js';
import look from '../../plugin/src/style.css';
import font from '../../plugin/src/jersey-10.woff2';
import small from '../../desktop/fonts/nunito-bold.woff2';
import bookCss from '../../desktop/src/book.css';
import { createBook, ways } from '../../plugin/src/book.js';
import { createUi } from '../../plugin/src/ui.js';
import { LANGS, createTongue } from '../../plugin/src/lang.js';
import { WORDS, say } from '../../plugin/src/words.js';
import own from './style.css';
import others from './lang.json';
import { createAlbumKeep } from '../../desktop/main/folder.js';
import { createKeep } from './keep.js';
import { createPlaces } from './places.js';
import { createSignals } from './signals.js';
import { MINE, RUNS } from './words.js';

const KEY = 'comfyui-pixel-mascots',
  APART = 6000; // ms between two walks to a node

Object.assign(WORDS, MINE);
for (const p of packs) for (const a of p.achievements) if (a.id === 'answers-100') a.how = RUNS;
const langs = Object.fromEntries(
  Object.entries(LANGS).map(([id, l]) => [
    id,
    { words: { ...l.words, ...others[id].words }, texts: { ...l.texts, ...others[id].texts } },
  ]),
);

/* host: what entry.js knows about ComfyUI
     version, app, api
     locale()             the language, as ComfyUI calls it
     sidebar(on)          opens our page of the sidebar, false when there is none
     get(name), set(name, value)   ComfyUI's own settings of ours: Show, Button, Follow */
export async function start(host) {
  const { app, api } = host,
    tongue = createTongue(langs),
    keep = createKeep(api);
  const style = document.createElement('style');
  style.dataset.plugin = KEY;
  style.textContent = `@font-face{font-family:'Pixel Mascots';src:url(${font}) format('woff2')}@font-face{font-family:'Pixel Mascots Small';font-weight:700;src:url(${small}) format('woff2')}${css}${look}${bookCss}${own}`;
  document.head.append(style);
  const layer = document.body.appendChild(document.createElement('div')),
    window_ = document.body.appendChild(document.createElement('div'));
  layer.className = 'pxc-layer';
  layer.dataset.pixelMascots = '';
  window_.className = 'pxc-window';

  let store = null;
  const places = createPlaces({
    app,
    layer,
    near: () => {
      const b = layer.getBoundingClientRect();
      return (store.world?.pets || []).map(p => ({ x: p.x + b.left, y: p.y + b.top }));
    },
  });
  store = createMascots({
    packs,
    key: KEY,
    t: say,
    line: tongue.line,
    starter: true,
    snail: { runsOn: 30 },
    places: places.list,
    avoid: places.avoid,
    taken: places.taken,
    onPanel: (id, tab) => {
      if (store.settings.panel !== 'side' || places.mode === 'app' || !host.sidebar()) return false;
      store.docked = id;
      if (tab) store.tab = tab;
      store.open = null;
      store.tell();
      return true;
    },
    quakes: () => document.getElementById('graph-canvas-container'),
    defaults: { places: ['nodes', 'floor', 'minimap', 'ceiling'], sound: true },
  });
  store.version = host.version;
  tongue.use(host.locale(), store);
  store.subscribe(() => tongue.fresh(store)); // mascots that came in since
  const book = createBook({ React, store, desktop: { ...createAlbumKeep(keep.pages), ...ways }, t: say });
  const shelf = createShelf({ store, name: KEY, host: keep.files });

  /* ---- the panel ---- */
  const Extra = ({ name, label, help, off }) => {
    const [on, set] = React.useState(host.get(name));
    return React.createElement(kit.Switch, {
      label: say(label),
      help: say(help),
      off,
      on,
      set: x => {
        set(x);
        host.set(name, x);
      },
    });
  };
  let kit = null;
  /* what you asked for happens behind the small window: then that goes, so you can see it */
  const acted = id => {
    const r = window_.querySelector('.pxm-panel')?.getBoundingClientRect(),
      b = layer.getBoundingClientRect();
    const hidden = p =>
      p.x + b.left + p.half > r.left && p.x + b.left - p.half < r.right && p.y + b.top > r.top && p.y + b.top - p.high < r.bottom;
    if (r && store.world?.pets.some(p => (!id || p.id === id) && hidden(p))) store.show(null);
  };
  const ui = createUi(
    React,
    store,
    { box: new Set(), sidebar: new Set() },
    () => {},
    k => {
      kit = k;
      const { hud, extra } = book.extra(k);
      return {
        hud,
        acted,
        helpers: false,
        tips: false, // ComfyUI's rules for extensions: those only stand in the settings
        extra: {
          ...extra,
          does: ({ off }) =>
            React.createElement(
              React.Fragment,
              null,
              React.createElement(
                k.Rare,
                null,
                React.createElement(Extra, { name: 'Follow', label: 'toNode', help: 'toNodeHelp', off }),
              ),
              React.createElement(extra.does, { off }),
            ),
          app: ({ off }) => React.createElement(Extra, { name: 'Button', label: 'sideButton', help: 'sideButtonHelp', off }),
        },
      };
    },
  );
  /* ComfyUI listens to every key and to everything dropped on the page. What happens in here is meant for here */
  const inside = e => {
    for (const k of ['keydown', 'keyup', 'keypress', 'paste', 'copy', 'cut', 'drop'])
      e.addEventListener(k, x => {
        if (k !== 'keydown' || !(x.ctrlKey || x.metaKey)) x.stopPropagation();
      });
    return e;
  };
  createRoot(inside(window_)).render(
    React.createElement(
      React.Fragment,
      null,
      ...[book.Places.shot, book.Places.peek, ui.Panel, book.Places.book].map(View => React.createElement(View)),
    ),
  );
  /* the same view in an element of ComfyUI's; gives a function that takes it out again */
  const into = (e, View, name) => {
    const at = inside(e.appendChild(document.createElement('div'))),
      root = createRoot(at);
    at.className = name;
    root.render(React.createElement(View));
    return () => {
      root.unmount();
      at.remove();
    };
  };

  /* ---- the canvas ---- */
  const stirred = () => {
      const w = store.world;
      if (!w) return;
      w.stirred = performance.now();
      w.wake();
    },
    ours = e => layer.contains(e.target);
  addEventListener(
    'pointerdown',
    e => {
      if (!ours(e)) layer.classList.add('pxc-busy');
    },
    { capture: true, passive: true },
  );
  for (const k of ['pointerup', 'pointercancel', 'blur'])
    addEventListener(k, () => layer.classList.remove('pxc-busy'), { capture: true, passive: true });
  /* turning the wheel over one of them zooms the canvas behind it, as if nobody stood there */
  layer.addEventListener(
    'wheel',
    e => {
      const under = document.elementsFromPoint(e.clientX, e.clientY).find(x => !layer.contains(x));
      if (!under) return;
      e.preventDefault();
      e.stopPropagation();
      under.dispatchEvent(new WheelEvent('wheel', e));
    },
    { passive: false },
  );
  addEventListener('wheel', stirred, { capture: true, passive: true });

  /* ---- runs ---- */
  const calm = w => !w || w.empty || w.still || w.mode() !== 'off';
  let went = -APART;
  /* the ledge of a node, when p may go there, can and has room */
  const ledge = (p, id) => {
    const m = places.of(id),
      s = m && store.world.surfaces().find(x => x.el === m);
    return s && store.settings.places.includes('nodes') && store.world.reach(p).includes(s) && store.world.roomy(p, s) ? s : null;
  };
  const toward = (p, s) => p.jump(s, store.world.clear(p, s, (s.x0 + s.x1) / 2) ?? p.free((s.x0 + s.x1) / 2, s));
  const signals = createSignals({
    api,
    /* one of them works, and the others go on with what they do: a run can take very long */
    onState: state => store.world?.onState({ state, helpers: [], waiting: null, crew: 1 }),
    onNode: id => {
      const w = store.world,
        p = w?.pets[0];
      if (calm(w) || !p || !host.get('Follow') || performance.now() - went < APART || !w.free(p, true)) return;
      const s = ledge(p, id);
      if (!s || p.key === s.key) return;
      went = performance.now();
      p.go(() => toward(p, s));
    },
    onDone: cheer => {
      const w = store.world;
      if (!w || w.empty) return;
      if (cheer) w.onMoment('done');
      else
        for (const p of w.pets) {
          w.count(p, 'done');
          w.earn(p, 'done');
        }
    },
    onFailed: id => {
      const w = store.world;
      if (!w || w.empty) return;
      const [p, ...rest] = w.pets,
        s = p && id && !calm(w) && w.free(p, true) && ledge(p, id);
      if (!s) return w.onMoment('failed');
      for (const q of rest) q.moment('failed');
      p.go(async () => {
        if (p.key !== s.key) await toward(p, s);
        await p.act('failed');
      }, 'moment');
    },
  });

  /* ---- begin ---- */
  await keep.link(store);
  if (store.settings.on !== host.get('Show')) store.set({ on: host.get('Show') });
  store.subscribe(() => {
    if (store.settings.on !== host.get('Show')) host.set('Show', store.settings.on);
  });
  store.mount(layer);
  shelf.start();
  book.start();
  store.known = true;
  store.tell();
  if (localStorage.getItem(`${KEY}.debug`)) window.pixelMascots = { store, places, signals }; // to look inside from the console
  return {
    dock: e => into(e, ui.Dock, 'pxc-side'),
    letter: e => into(e, () => React.createElement('div', { className: 'pxm-ui' }, React.createElement(ui.Letter)), 'pxc-letter'),
    show: on => store.settings.on !== on && store.set({ on }),
    speak: () => tongue.use(host.locale(), store),
    open: () => {
      const id = store.settings.pets[0] || store.met[0];
      if (!id) {
        store.later = false;
        store.tell();
      } else store.world.onPanel(id);
    },
  };
}
