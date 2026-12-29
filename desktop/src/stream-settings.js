/* The stream window has a window of its own for its settings, like the book: the panel is too narrow for all of it. On the left
   what there is, on the right one page of it. In the panel only the switch and the way there are left */
import { CROSS } from '../../plugin/src/pieces.js';
import { WHAT } from '../main/heard.js';
import { nameOf } from '../../player/backgrounds/list.js';
import { SHAPES, SIZES, sizeIn } from '../main/streams.js';
import { unitOf } from '../../player/util.js';
import { CLOSE, onAir } from './on-air.js';
import { MARK, cheerPages } from './cheer-settings.js';

export const COLOURS = [
  ['#00ff00', 'green'],
  ['#0000ff', 'blue'],
  ['#ff00ff', 'pink'],
  ['#000000', 'black'],
  ['#ffffff', 'white'],
];
/* every place that is open to one of them, each of them once */
export const placesOf = (store, who) => {
  const l = new Map();
  for (const id of who.filter(x => store.pack(x)))
    for (const x of store.backs(id)) if (x.open && !l.has(x.scene)) l.set(x.scene, x);
  return [...l.keys()];
};
/* a strip has nothing behind it and a small picture a place, until you choose something else */
export const shaped = shape => ({ shape, behind: shape === 'picture' ? 'place' : 'nothing' });

/* menu: { page, open(page), close() }, what page.js does with it */
export const streamSettings = (kit, { own, desktop, menu }) => {
  const { React, h, t, useStore, Field, Switch, OneOf, Portrait, View } = kit,
    { Ears, Event, Mixes } = cheerPages(kit, { own, desktop }),
    set = x => desktop.say('stream', 'set', x),
    /* who lives here, and which of them are in the window */
    crew = s => {
      const here = s.packs.filter(p => s.met.includes(p.id));
      return { here, who: own().stream.who.filter(id => here.some(p => p.id === id)) };
    };
  const OnOff = ({ off }) => {
    const s = useStore(),
      { here, who } = crew(s),
      now = own().stream;
    return h(Switch, {
      label: t('stream'),
      help: t(now.on ? 'streamOn' : 'streamHelp'),
      off: off || !here.length,
      on: now.on,
      set: on => set({ on, ...(!who.length && { who: [s.settings.pets[0] || here[0]?.id].filter(Boolean) }) }),
    });
  };
  /* in the panel */
  const Row = ({ off }) =>
    h(
      React.Fragment,
      null,
      h(OnOff, { off }),
      h(
        Field,
        { label: t('streamSet'), help: t('streamSetHelp') },
        h('button', { type: 'button', disabled: off, onClick: () => menu.open() }, t('streamOpen')),
      ),
    );
  /* a stream with the window in it, as it is set right now */
  const Air = ({ now, cast, scene }) => {
    const s = useStore(),
      ref = React.useRef(),
      since = React.useRef({}),
      size = sizeIn(now, s.settings.size, now.sizes[now.shape][1]);
    React.useEffect(() => {
      const c = ref.current;
      if (!c || !cast.length) return undefined;
      const k = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(c.clientWidth * k);
      c.height = Math.round((c.width * 9) / 16);
      const draw = onAir(now, { cast, scene, unit: unitOf(size) }),
        ctx = c.getContext('2d');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void draw(ctx, CLOSE);
      /* another shape is seen from afar first, everything else goes on where it was */
      if (since.current.shape !== now.shape) since.current = { shape: now.shape, at: performance.now() };
      let raf = 0,
        last = 0;
      const step = at => {
        raf = requestAnimationFrame(step);
        if (at - last < 29) return;
        last = at;
        draw(ctx, Math.max(0, at - since.current.at) / 1000);
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [
      size,
      scene,
      JSON.stringify([now.shape, now.behind, now.colour, now.sizes, now.lines]),
      cast.map(x => x.pack.id + JSON.stringify(x.dress)).join(),
    ]);
    return h(
      'div',
      { className: 'pxm-shows pxm-stays' },
      h('div', { className: 'pxm-preview' }, h('canvas', { ref, 'aria-hidden': true })),
      h(
        'div',
        null,
        h('b', null, t(`shape_${now.shape}`)),
        h('small', null, t(now.shape !== 'whole' ? 'airExample' : now.lines.length ? 'airOwn' : 'airLines')),
        now.behind === 'colour' && h('small', null, t('airColour')),
      ),
    );
  };
  const Window = ({ off, cast }) => {
    const s = useStore(),
      now = own().stream,
      { here, who } = crew(s),
      whole = now.shape === 'whole',
      scenes = placesOf(s, who),
      scene = scenes.includes(now.scene) ? now.scene : scenes[0];
    return h(
      React.Fragment,
      null,
      h(OnOff, { off }),
      now.on &&
        h(
          'div',
          { className: 'pxm-stream' },
          h(Air, { now, cast, scene }),
          h(
            Field,
            { label: t('streamWho'), help: t('streamWhoHelp'), tall: true },
            h(
              'div',
              { className: 'pxm-who', role: 'group', 'aria-label': t('streamWho') },
              here.map(p => {
                const on = who.includes(p.id),
                  last = on && who.length === 1;
                return h(
                  'button',
                  {
                    key: p.id,
                    type: 'button',
                    disabled: off,
                    title: last ? t('streamLast') : s.nameOf(p.id),
                    'aria-label': s.nameOf(p.id),
                    'aria-pressed': on,
                    'aria-disabled': last || undefined,
                    onClick: () => !last && set({ who: on ? who.filter(x => x !== p.id) : [...who, p.id] }),
                  },
                  h(Portrait, { pack: p, colour: s.save.pets[p.id].colour, wear: s.wears(p), size: 38, pad: 4, k: 0.75 }),
                );
              }),
            ),
          ),
          h(OneOf, {
            label: t('streamShape'),
            help: t(`shape_${now.shape}Help`),
            off,
            now: now.shape,
            list: Object.keys(SHAPES).map(x => [x, t(`shape_${x}`)]),
            set: x => x !== now.shape && set(shaped(x)),
          }),
          h(
            Field,
            { label: t(whole ? 'streamLinesNow' : 'streamWhere'), help: t(whole ? 'streamLinesHelp' : 'streamWhereHelp') },
            h(
              'button',
              {
                type: 'button',
                disabled: off,
                onClick: () => (s.show(null), desktop.say('stream', 'find', whole ? 'lines' : '')),
              },
              t(whole ? 'streamLines' : 'streamFind'),
            ),
          ),
          h(OneOf, {
            label: t('size'),
            off,
            now: now.size,
            list: SIZES.map(x => [x, x ? t(`size_${x}`) : t(whole ? 'streamFits' : 'streamSize')]),
            set: size => set({ size }),
          }),
          h(OneOf, {
            label: t('streamBehind'),
            help: t('streamBehindHelp'),
            off,
            now: whole && now.behind === 'place' ? 'nothing' : now.behind,
            list: ['nothing', ...(whole ? [] : ['place']), 'colour'].map(x => [x, t(`behind_${x}`)]),
            set: behind => set({ behind }),
          }),
          now.behind === 'place' &&
            !whole &&
            h(
              'div',
              { className: 'pxm-grid pxm-views', role: 'group', 'aria-label': t('behind_place') },
              scenes.map(x =>
                h(
                  'button',
                  {
                    key: x,
                    type: 'button',
                    className: 'pxm-item',
                    disabled: off,
                    'aria-pressed': scene === x,
                    onClick: () => set({ scene: x }),
                  },
                  h(View, { scene: x }),
                  h('span', { className: 'pxm-line' }, nameOf(x)),
                ),
              ),
            ),
          now.behind === 'colour' &&
            h(
              'div',
              { className: 'pxm-swatches', role: 'group', 'aria-label': t('behind_colour') },
              COLOURS.map(([c, name]) =>
                h('button', {
                  key: c,
                  type: 'button',
                  disabled: off,
                  style: { '--swatch': c },
                  title: t(`colour_${name}`),
                  'aria-label': t(`colour_${name}`),
                  'aria-pressed': now.colour === c,
                  onClick: () => set({ colour: c }),
                }),
              ),
            ),
        ),
    );
  };

  const PAGES = ['window', 'cheers', 'ears', ...WHAT];
  function Menu() {
    const s = useStore(),
      ref = React.useRef(),
      page = menu.page;
    React.useEffect(() => {
      if (!page) return undefined;
      const back = document.activeElement;
      ref.current?.querySelector('[aria-selected=true]')?.focus();
      return () => back?.isConnected && back.focus?.();
    }, [!page]);
    if (!page) return null;
    const off = !s.settings.on,
      { cheers } = own().stream,
      l = PAGES.slice(0, !own().stream.on ? 1 : cheers.on ? PAGES.length : 2),
      at = l.includes(page) ? page : l.at(-1),
      cast = crew(s)
        .who.map(id => s.pack(id))
        .map(p => ({ pack: p, dress: p.dress(s.wears(p), s.save.pets[p.id].colour) })),
      name = x => t(WHAT.includes(x) ? `what_${x}` : `menu_${x}`),
      go = x => {
        menu.open(x);
        requestAnimationFrame(() => ref.current?.querySelector('[aria-selected=true]')?.focus());
      };
    return h(
      'div',
      {
        ref,
        className: 'pxm-menu pxm-ui',
        role: 'dialog',
        'aria-label': t('streamSet'),
        onKeyDown: e => {
          if (e.key === 'Escape') menu.close();
          e.stopPropagation();
        },
      },
      h(
        'nav',
        {
          role: 'tablist',
          'aria-orientation': 'vertical',
          'aria-label': t('streamSet'),
          onKeyDown: e => {
            const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (d) (e.preventDefault(), go(l[(l.indexOf(at) + d + l.length) % l.length]));
          },
        },
        h('h3', null, t('stream')),
        l.map(x =>
          h(
            'button',
            {
              key: x,
              type: 'button',
              role: 'tab',
              id: `pxm-menu-${x}`,
              'aria-selected': x === at,
              'aria-controls': 'pxm-menu-page',
              tabIndex: x === at ? 0 : -1,
              className: MARK[x] && cheers.off.includes(x) ? 'pxm-not' : '',
              style: MARK[x] && { '--mark': MARK[x] },
              onClick: () => go(x),
            },
            MARK[x] && h('i', { 'aria-hidden': true }),
            name(x),
          ),
        ),
      ),
      h(
        'div',
        { className: 'pxm-page', role: 'tabpanel', id: 'pxm-menu-page', 'aria-labelledby': `pxm-menu-${at}` },
        h(
          'header',
          null,
          h('h3', null, name(at)),
          h(
            'button',
            { type: 'button', className: 'pxm-key', 'aria-label': t('close'), title: t('close'), onClick: () => menu.close() },
            h(
              'svg',
              { viewBox: '0 0 7 7', width: 14, height: 14, shapeRendering: 'crispEdges', 'aria-hidden': true },
              h('path', { fill: 'currentColor', d: CROSS }),
            ),
          ),
        ),
        h(
          'div',
          { key: at, className: 'pxm-body' },
          h(
            'div',
            null,
            at === 'window'
              ? h(Window, { off, cast })
              : at === 'cheers'
                ? h(Mixes, { off, one: cast[0], cast })
                : at === 'ears'
                  ? h(Ears, { off })
                  : h(Event, { what: at, off, one: cast[0], cast }),
          ),
        ),
      ),
    );
  }
  return { Row, Menu };
};
