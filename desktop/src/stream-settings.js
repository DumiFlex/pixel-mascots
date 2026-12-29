/* The stream window in the settings: who is in it, what shape it has and what is behind them */
import { nameOf } from '../../player/backgrounds/list.js';
import { SHAPES, SIZES } from '../main/streams.js';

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

export const streamSettings = (kit, { own, desktop }) => {
  const { React, h, t, useStore, Field, Switch, OneOf, Portrait, View } = kit;
  return function Stream({ off }) {
    const s = useStore(),
      now = own().stream,
      set = x => desktop.say('stream', 'set', x),
      here = s.packs.filter(p => s.met.includes(p.id)),
      who = now.who.filter(id => here.some(p => p.id === id)),
      whole = now.shape === 'whole',
      scenes = placesOf(s, who),
      scene = scenes.includes(now.scene) ? now.scene : scenes[0];
    const turn = on => set({ on, ...(!who.length && { who: [s.settings.pets[0] || here[0]?.id].filter(Boolean) }) });
    return h(
      React.Fragment,
      null,
      h(Switch, {
        label: t('stream'),
        help: t(now.on ? 'streamOn' : 'streamHelp'),
        off: off || !here.length,
        on: now.on,
        set: turn,
      }),
      now.on &&
        h(
          'div',
          { className: 'pxm-stream' },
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
            list: SIZES.map(x => [x, x ? t(`size_${x}`) : t('streamSize')]),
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
};
