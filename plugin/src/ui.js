/* The panel and the settings card. Both read the same store, so they always agree.
     stage.js     the mascot at the top      pages.js     care, outfits and finds
     settings.js  the settings               own.js       mascots people add
     about.js     who made them, and tips
     pieces.js    the small parts of all of them */
import { logoPaths } from '../../player/logo.js';
import { speaker } from '../../player/speaker.js';
import { density } from '../../player/util.js';
import { MAX_LEVEL, MAX_VOLUME, coloured, levelOf, progress, putOn } from '../../player/rules.js';
import { createAbout } from './about.js';
import { createPages } from './pages.js';
import { CROSS, createPieces } from './pieces.js';
import { createSettings } from './settings.js';
import { createStage } from './stage.js';
import { say } from './words.js';

const MOON = 'M4 0h4v1H7v1H6v2H5v3h1v2h1v1h2v1h2v-1h1v1h-1v1h-1v1H4v-1H2v-1H1V9H0V4h1V2h1V1h2z';
const SUN =
  'M6 0h1v1h-1zM1 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM2 2h1v1h-1zM10 2h1v1h-1zM5 3h3v1h-3zM4 4h5v1h-5zM3 5h7v1h-7zM0 6h2v1h-2zM3 6h7v1h-7zM11 6h2v1h-2zM3 7h7v1h-7zM4 8h5v1h-5zM5 9h3v1h-3zM2 10h1v1h-1zM10 10h1v1h-1zM1 11h1v1h-1zM6 11h1v1h-1zM11 11h1v1h-1zM6 12h1v1h-1z';
/* a pointer with nothing in its way */
const THROUGH = 'M0 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H5v1h1v2h1v2H5v-2H4v-2H3v1H2v1H1v1H0z';
/* more(kit): what another host adds to the settings, { extra }: a component for each group that gets one, by its name in
   settings.js.
   `pages` are pages of its own, [{ id, View }], with their tabs after the first one. `alone` is for a host without a sidebar, chats or a text box: what is about those isn't there. acted(id) hears that you
   asked a mascot for something, or all of them: the host may want to get the panel out of the way.
   `helpers: false` where nothing works in the background, `tips: false` where the letter with the tips may not be in the panel:
   the host then shows `Letter` where it may */
export function createUi(React, store, marks, start, more) {
  const h = React.createElement,
    t = say;
  const useStore = () => {
    const [, set] = React.useState(0);
    React.useEffect(() => store.subscribe(() => set(n => n + 1)), []);
    return store;
  };
  /* What the pages share while this window is open: what the mascot on the stage is asked to play, what it is trying on,
     and the small tabs you looked at last */
  const cue = { pet: '', id: '', opts: {}, n: 0 },
    trying = { now: null },
    picked = { looks: '', finds: 'secrets', together: 'games', settings: '', from: 'care', folds: {}, foods: false, left: '' };
  /* What you just took away, or put back to how it was. For a while the panel says so, with a way back. `go` is done only when that
     while is over: so nothing is really gone before */
  const LINGERS = 8000;
  let gone = null;
  const undo = {
    get now() {
      return gone;
    },
    /* back() makes it as it was; go() does what was asked for, later. key: what is on its way out, for leaving(key) */
    offer({ text, back, go, key }) {
      undo.done();
      const x = (gone = { text, back, go, key });
      x.timer = setTimeout(() => gone === x && undo.done(), LINGERS);
      store.tell();
    },
    done() {
      const x = gone;
      if (!x) return;
      gone = null;
      clearTimeout(x.timer);
      x.go?.();
      store.tell();
    },
    take() {
      const x = gone;
      gone = null;
      clearTimeout(x?.timer);
      x?.back?.();
      store.tell();
    },
    leaving: key => gone?.key === key,
  };
  const act = (pack, id, opts = {}) => {
    const l = pack.anims[id] ? [id] : pack.states[id] || [];
    if (l.length) Object.assign(cue, { pet: pack.id, id: l[Math.floor(Math.random() * l.length)], opts, n: cue.n + 1 });
  };
  const turn = x => {
    trying.now = null;
    if (!inSettings()) picked.from = store.tab;
    store.tab = x;
    store.tell();
  };
  /* The settings are a page of their own, without the stage: first a list of what there is, then one of them. 'about' is one
     of them too, and the hosts can still ask for it by that name */
  const inSettings = () => ['settings', 'about'].includes(store.tab);
  const settings = (id = '') => {
    picked.settings = id;
    turn('settings');
  };
  const invite = () => settings('who');

  /* How loud they are. It works while the sound is off too: moving it turns the sound on, and all the way down turns it off.
     The level from before that is kept for the next time */
  const Level = ({ off }) => {
    const s = useStore(),
      { sound, volume } = s.settings,
      before = React.useRef(volume);
    return h('input', {
      type: 'range',
      'aria-label': t('volume'),
      disabled: off,
      min: 0,
      max: MAX_VOLUME,
      value: sound ? volume : 0,
      onPointerDown: () => (before.current = volume || 5),
      onKeyDown: e => e.repeat || (before.current = volume || 5),
      onChange: e => {
        const n = Number(e.target.value);
        s.set(n ? { sound: true, volume: n } : { sound: false, volume: before.current });
      },
    });
  };

  /* the loudspeaker on the stage, with the level under it */
  function Loud() {
    const s = useStore(),
      { sound, volume } = s.settings;
    return h(
      'span',
      { className: 'pxm-sound' },
      h(
        'button',
        {
          type: 'button',
          className: 'pxm-key',
          disabled: !s.writable,
          'aria-pressed': sound,
          'aria-label': t('sSound'),
          title: t(sound ? 'soundOff' : 'soundOn'),
          onClick: () => s.set({ sound: !sound, volume: volume || 5 }),
        },
        h(
          'svg',
          {
            viewBox: sound ? '-0.5 0 14 11' : '0 0 14 11',
            width: 21,
            height: 16.5,
            shapeRendering: 'crispEdges',
            'aria-hidden': true,
          },
          h('path', { fill: 'currentColor', d: speaker(sound) }),
        ),
      ),
      h('span', { className: 'pxm-level' }, h('span', null, h(Level, { off: !s.writable }))),
    );
  }
  const kit = { React, h, t, useStore, cue, act, trying, picked, invite, settings, undo, Level };
  Object.assign(kit, createPieces(kit));
  Object.assign(kit, more?.(kit));
  const pages = kit.pages || [],
    brought = Object.fromEntries(pages.map(p => [p.id, p.View]));
  const TABS = ['care', ...pages.map(p => p.id), 'looks', 'finds'];
  const { Portrait, Coins, Bar, From, Offer, Buy, News, Glyph, Opens } = kit,
    Stage = createStage(kit);

  /* everybody there is: those who live here go in and out, and somebody new can move in */
  function Faces({ sel, setSel, off, first }) {
    const s = useStore();
    return h(
      'div',
      { className: 'pxm-grid', role: 'group', 'aria-label': t('sWho') },
      s.packs.map(p => {
        const met = s.met.includes(p.id),
          here = s.settings.pets.includes(p.id);
        return h(
          'button',
          {
            key: p.id,
            type: 'button',
            className: `pxm-item${met || first ? '' : ' pxm-shop'}`,
            disabled: off,
            'aria-pressed': met ? here : sel === p.id,
            onClick: () => {
              const out = met ? here : sel === p.id && !first;
              /* the last one out switches the light off */
              if (met && here && s.settings.pets.length < 2) s.set({ on: false });
              else if (met) s.set({ pets: here ? s.settings.pets.filter(x => x !== p.id) : [...s.settings.pets, p.id] });
              else setSel(out ? null : p.id);
              if (!out) s.hello(p.id);
            },
          },
          h(From, { x: p }),
          h(Portrait, {
            pack: p,
            wear: met ? s.wears(p) : p.wear[0].id,
            colour: met ? coloured(p, s.save.pets[p.id], s.settings) : p.colours[0]?.id,
            pad: 14,
            size: 72,
            k: p.body.w > 60 || p.body.h > 60 ? undefined : 1,
          }),
          h('span', null, s.nameOf(p.id)),
          !met && s.roomPrice > 0 && h(Coins, { n: s.roomPrice }),
          !met && !first && s.roomPrice === 0 && h('em', null, t('free')),
        );
      }),
    );
  }
  /* who is out together: everybody, or a group you made of those who were */
  function Groups({ off }) {
    const s = useStore(),
      [name, set] = React.useState(null),
      { groups, pets } = s.settings,
      same = l => l.length === pets.length && l.every(id => pets.includes(id)),
      all = groups.map(g => ({ ...g, pets: g.pets.filter(id => s.met.includes(id)) })),
      now = all.find(g => same(g.pets));
    const chip = (word, l) =>
      h(
        'button',
        {
          key: word,
          type: 'button',
          disabled: off || !l.length,
          'aria-pressed': same(l),
          onClick: () => s.set({ pets: [...pets.filter(id => l.includes(id)), ...l.filter(id => !pets.includes(id))] }),
        },
        word,
      );
    const keep = e => {
      e.preventDefault();
      const word = name.trim();
      if (word) s.set({ groups: [...groups.filter(g => g.name !== word), { name: word, pets: [...pets] }] });
      set(null);
    };
    return h(
      'div',
      { className: 'pxm-groups' },
      h(
        'div',
        { className: 'pxm-row', role: 'group', 'aria-label': t('groups') },
        chip(t('groupAll'), s.met),
        all.map(g => chip(g.name, g.pets)),
        name === null &&
          !now &&
          !same(s.met) &&
          groups.length < 8 &&
          h('button', { type: 'button', className: 'pxm-link', disabled: off, onClick: () => set('') }, t('groupKeep')),
        now &&
          h(
            'button',
            {
              type: 'button',
              className: 'pxm-link',
              disabled: off,
              onClick: () => {
                s.set({ groups: groups.filter(g => g.name !== now.name) });
                undo.offer({ text: t('gone', { name: now.name }), back: () => s.set({ groups }) });
              },
            },
            t('groupDrop', { name: now.name }),
          ),
      ),
      name !== null &&
        h(
          'form',
          { className: 'pxm-row', onSubmit: keep },
          h('input', {
            type: 'text',
            className: 'pxm-text',
            autoFocus: true,
            maxLength: 20,
            value: name,
            placeholder: t('groupName'),
            'aria-label': t('groupName'),
            onChange: e => set(e.target.value),
            onKeyDown: e => {
              if (e.key !== 'Escape') return;
              e.stopPropagation();
              set(null);
            },
          }),
          h('button', { type: 'submit', className: 'pxm-go', disabled: !name.trim() }, t('keep')),
        ),
    );
  }
  kit.Arrivals = function Arrivals({ off }) {
    const s = useStore(),
      [sel, setSel] = React.useState(null),
      p = s.pack(sel),
      open = p && !s.met.includes(sel),
      price = s.roomPrice;
    return h(
      'div',
      { className: 'pxm-arrivals' },
      h('p', null, price === null ? t('whoHelp') : price ? t('soonerHelp', s.next) : t('moreHelp')),
      s.met.length > 1 && h(Groups, { off }),
      h(Faces, { sel, setSel, off }),
      open &&
        h(
          Offer,
          { title: p.name, sub: p.about },
          h(Buy, { n: price, name: p.name, word: t('take', { name: p.name }), onBuy: () => s.choose(sel) }),
        ),
    );
  };
  /* nobody lives here yet: they introduce themselves on the stage */
  function First({ later }) {
    const s = useStore(),
      [sel, setSel] = React.useState(s.packs[0].id),
      p = s.pack(sel) || s.packs[0],
      choose = id => {
        setSel(id);
        act(s.pack(id), 'party');
        s.tell();
      };
    return h(
      'div',
      { className: 'pxm-inside' },
      h(
        Stage,
        {
          pack: p,
          scene: s.backs(p.id)[0].scene,
          wear: p.wear[0].id,
          colour: p.colours[0]?.id,
          name: p.name,
          onPoke: () => (act(p, 'tickle'), s.tell()),
        },
        h('div', { className: 'pxm-hud' }, h('div', { className: 'pxm-id' }, h('b', { className: 'pxm-name' }, p.name)), h(Loud)),
      ),
      h(
        'div',
        { className: 'pxm-body' },
        h('section', null, h('h3', null, t('first')), h('p', null, t('firstHelp'))),
        h(Faces, { sel: p.id, setSel: choose, off: !s.writable, first: true }),
      ),
      h(
        Offer,
        { foot: true, title: p.name, sub: p.about },
        later && h('button', { type: 'button', onClick: later }, t('later')),
        h(Buy, { n: 0, name: p.name, word: t('take', { name: p.name }), onBuy: () => s.choose(p.id) }),
      ),
    );
  }

  const { Care, Finds, Looks, Till } = createPages(kit),
    { Settings, Card: Wide, titleOf } = createSettings(Object.assign(kit, { About: createAbout(kit) }));

  const Cross = () =>
    h(
      'svg',
      { viewBox: '0 0 7 7', width: 14, height: 14, shapeRendering: 'crispEdges', 'aria-hidden': true },
      h('path', { fill: 'currentColor', d: CROSS }),
    );
  /* the line over the settings: back, where you are, and out */
  function Head({ close }) {
    const s = useStore(),
      at = s.tab === 'about' ? 'about' : picked.settings,
      on = s.settings.on && s.settings.pets.length > 0,
      word = t(at ? 'settings' : picked.from);
    return h(
      'header',
      { className: 'pxm-head' },
      (at || on) &&
        s.settings.on &&
        h(
          'button',
          {
            type: 'button',
            className: 'pxm-x',
            'aria-label': t('backTo', { name: word }),
            title: t('backTo', { name: word }),
            onClick: () => (at ? ((picked.left = at), settings()) : turn(picked.from)),
          },
          h(Glyph, { id: 'back' }),
        ),
      h('h3', null, at && s.settings.on ? titleOf(at) : t('settings')),
      close &&
        h(
          'button',
          { type: 'button', className: 'pxm-x', 'aria-label': t('close'), title: t('close'), onClick: close },
          h(Cross),
        ),
    );
  }
  /* what just went, and the way back */
  const Undo = () => {
    useStore();
    return (
      undo.now &&
      h(
        'div',
        { className: 'pxm-undo', role: 'status' },
        h('span', null, undo.now.text),
        h('button', { type: 'button', className: 'pxm-link', onClick: undo.take }, t('undo')),
      )
    );
  };
  /* quiet for a while, or until you say so. While it is quiet the same button ends it */
  function Quiet() {
    const s = useStore(),
      { hushTill, quiet } = s.settings,
      on = s.hushed,
      [, again] = React.useState(0);
    React.useEffect(() => {
      const left = hushTill - Date.now();
      if (left <= 0) return undefined;
      const wait = setTimeout(() => again(n => n + 1), Math.min(left + 50, 2 ** 31 - 1));
      return () => clearTimeout(wait);
    }, [hushTill]);
    const sun = h(
        'svg',
        {
          viewBox: on ? '0 0 12 13' : '0 0 13 13',
          width: on ? 15 : 16.25,
          height: 16.25,
          shapeRendering: 'crispEdges',
          'aria-hidden': true,
        },
        h('path', { fill: 'currentColor', d: on ? MOON : SUN }),
      ),
      till = quiet === 'off' && new Date(hushTill),
      common = { type: 'button', className: 'pxm-key', disabled: !s.writable };
    if (on)
      return h(
        'button',
        {
          ...common,
          'aria-pressed': true,
          'aria-label': t('unhush'),
          title: till ? `${t('hushTill', { at: clock(till) })}\n${t('unhush')}` : t('unhush'),
          onClick: () => s.hush(0),
        },
        sun,
      );
    return h(Opens, {
      className: 'pxm-key',
      off: !s.writable,
      label: t('hush'),
      'aria-label': t('hush'),
      title: t('hush'),
      face: sun,
      list: [
        [30, t('hush_30')],
        [60, t('hush_60')],
        ['tomorrow', t('hush_tomorrow')],
        [true, t('hush_on')],
      ],
      pick: how => s.hush(how),
    });
  }
  const clock = d => d.toTimeString().slice(0, 5);

  /* what lies over the stage: who this is, and the switches you want at hand on every page */
  function Hud({ pack, close }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      level = levelOf(own.xp),
      pct = Math.floor(progress(own.xp) * 100),
      { through } = s.settings;
    return h(
      'div',
      { className: 'pxm-hud' },
      h(
        'div',
        { className: 'pxm-id' },
        h('input', {
          type: 'text',
          className: 'pxm-name',
          'aria-label': t('name'),
          title: t('rename'),
          maxLength: 24,
          spellCheck: false,
          value: own.name,
          placeholder: pack.name,
          onChange: e => {
            const v = e.target.value;
            s.edit(() => {
              own.name = v;
            });
          },
          onKeyDown: e => e.key === 'Enter' && e.target.blur(),
        }),
        h(Bar, { part: progress(own.xp) }),
        h(
          'span',
          { title: level >= MAX_LEVEL ? t('topLevel', { n: level }) : t('levelLine', { n: level, pct }) },
          t('atLevel', { n: level }),
        ),
      ),
      !s.settings.unlocked &&
        h(
          'span',
          { className: 'pxm-purse', title: t('coinsHelp'), role: 'img', 'aria-label': t('coins', { n: s.coins }) },
          h(Coins, { n: s.coins }),
        ),
      !close && kit.hud && h(kit.hud),
      h(Quiet),
      h(
        'button',
        {
          type: 'button',
          className: 'pxm-key',
          disabled: !s.writable,
          'aria-pressed': through,
          'aria-label': t('through'),
          title: `${t('through')}\n${t('throughHelp')}`,
          onClick: () => s.set({ through: !through }),
        },
        h(
          'svg',
          { viewBox: '0 0 8 13', width: 10, height: 16.25, shapeRendering: 'crispEdges', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: THROUGH }),
        ),
      ),
      h(Loud),
      h(
        'button',
        {
          type: 'button',
          className: 'pxm-key',
          'aria-label': t('settings'),
          title: t('settings'),
          onClick: () => settings(),
        },
        h(Glyph, { id: 'settings' }),
      ),
      close &&
        h(
          'button',
          { type: 'button', className: 'pxm-key', 'aria-label': t('close'), title: t('close'), onClick: close },
          h(Cross),
        ),
    );
  }

  /* everything about one mascot: itself on the stage, the others, the tabs, and the page. The window and the sidebar both
     show it. */
  function Inside({ id, choose, close }) {
    const s = useStore(),
      tab = s.tab,
      ref = React.useRef(null),
      pack = s.pack(id);
    const keys = e => {
      if (!e.target.dataset.tab || !/^(Arrow(Left|Right)|Home|End)$/.test(e.key)) return;
      e.preventDefault();
      const i = TABS.indexOf(tab),
        at = n => TABS[(n + TABS.length) % TABS.length],
        next = { ArrowRight: at(i + 1), ArrowLeft: at(i - 1), Home: at(0), End: at(-1) }[e.key];
      turn(next);
      ref.current.querySelector(`[data-tab=${next}]`).focus();
    };
    /* all of them are out: the settings are where they come back in */
    if (!pack || !s.settings.on || inSettings())
      return h(
        'div',
        { className: 'pxm-inside' },
        h(Head, { close }),
        h(News),
        h(
          'div',
          { key: `${tab} ${picked.settings}`, className: 'pxm-body pxm-only' },
          h(Settings, { pack, at: tab === 'about' ? 'about' : picked.settings }),
        ),
        h(Undo),
      );
    const own = s.save.pets[id],
      now = trying.now?.pet === id && tab === 'looks' ? trying.now : null,
      wear = now?.type === 'wear' ? putOn(pack, s.wears(pack), now.x.id) : s.wears(pack),
      colour = now?.type === 'colours' ? now.x.id : coloured(pack, own, s.settings),
      scene = now?.type === 'backs' ? now.x.scene : s.scene(id).scene,
      View = { care: Care, finds: Finds, looks: Looks, ...brought }[tab] || Care;
    return h(
      'div',
      { ref, className: 'pxm-inside', onKeyDown: keys },
      h(
        Stage,
        { pack, scene, wear, colour, name: s.nameOf(id), onPoke: () => (act(pack, 'tickle'), s.tell()) },
        h(Hud, { pack, close }),
      ),
      h(News),
      h(
        'div',
        { className: 'pxm-crew', role: 'group', 'aria-label': t('sWho') },
        s.settings.pets.map(x => {
          const p = s.pack(x);
          return h(
            'button',
            {
              key: x,
              type: 'button',
              className: 'pxm-face',
              'aria-pressed': x === id,
              'aria-label': s.nameOf(x),
              title: s.nameOf(x),
              onClick: () => {
                trying.now = null;
                if (x !== id) {
                  act(p, 'hello');
                  s.hello(x);
                }
                choose(x);
              },
            },
            h(Portrait, {
              pack: p,
              wear: s.wears(p),
              colour: coloured(p, s.save.pets[x], s.settings),
              pad: 6,
              k: Math.min(1, Math.floor((40 / Math.max(p.body.w, p.body.h)) * 4) / 4) || 0.25,
              tall: 48,
            }),
          );
        }),
        s.packs.length > 1 &&
          h(
            'button',
            {
              type: 'button',
              className: `pxm-face pxm-new${s.room ? ' pxm-room' : ''}`,
              'aria-label': t(s.room ? 'more' : s.roomPrice === null ? 'sWho' : 'sooner'),
              title: t(s.room ? 'more' : s.roomPrice === null ? 'sWho' : 'sooner'),
              onClick: invite,
            },
            '+',
          ),
      ),
      h(
        'div',
        { role: 'tablist', className: 'pxm-tabs' },
        TABS.map(x =>
          h(
            'button',
            {
              key: x,
              type: 'button',
              role: 'tab',
              'data-tab': x,
              tabIndex: x === tab ? 0 : -1,
              'aria-selected': x === tab,
              onClick: () => turn(x),
            },
            t(x),
          ),
        ),
      ),
      /* another page begins at its top */
      h(
        'div',
        {
          key: tab + (pages.some(p => p.id === tab) ? '' : id),
          className: 'pxm-body',
          role: 'tabpanel',
          'aria-label': t(tab),
        },
        h(View, { pack }),
      ),
      tab === 'looks' && h(Till, { pack }),
      h(Undo),
    );
  }

  /* Another plugin has a mascot in the same spot. Asked once, and it takes nothing away from what you are doing */
  function Rival() {
    const s = useStore(),
      ref = React.useRef(null);
    /* above the message box, and above who stands on it */
    React.useEffect(() => {
      const put = () => {
        const box = document.querySelector('[data-composer-card]')?.getBoundingClientRect(),
          e = ref.current.style;
        e.bottom =
          box && box.top > innerHeight / 2
            ? `${Math.round(innerHeight - box.top + 12 + Math.max(0, ...s.world.pets.map(p => p.high)))}px`
            : '';
        e.right = box ? `${Math.round(Math.max(16, innerWidth - box.right))}px` : '';
      };
      put();
      const timer = setInterval(put, 500);
      return () => clearInterval(timer);
    }, []);
    return h(
      'div',
      { ref, className: 'pxm-panel pxm-ui pxm-ask', role: 'region', 'aria-label': t('rivalAsk') },
      h('h3', null, t('rivalAsk')),
      h('p', null, t('rivalWhy')),
      h(
        'div',
        { className: 'pxm-row' },
        h('button', { type: 'button', onClick: () => s.set({ rival: 'keep' }) }, t('rivalKeep')),
        h('button', { type: 'button', className: 'pxm-go', onClick: () => s.rival.turn(false) }, t('rivalOff')),
      ),
    );
  }

  /* the small window */
  function Panel() {
    const s = useStore(),
      ref = React.useRef(null),
      id = s.open;
    React.useEffect(() => {
      if (!id) return undefined;
      const back = document.activeElement;
      ref.current?.querySelector('.pxm-tabs [aria-selected=true], .pxm-head button')?.focus();
      return () => {
        trying.now = null;
        if (back?.isConnected) back.focus?.();
      };
    }, [id !== null]);
    const pack = s.pack(id),
      escape = fn => e => {
        if (e.key !== 'Escape') return;
        e.stopPropagation();
        fn();
      };
    /* nobody lives here yet */
    const later = () => {
      s.later = true;
      s.tell();
    };
    if (s.known && !s.docks && !s.met.length && !s.later && s.shelf?.ready !== false && s.room)
      return h(
        'div',
        { className: 'pxm-panel pxm-ui pxm-first', role: 'dialog', 'aria-label': t('first'), onKeyDown: escape(later) },
        h(First, { later }),
      );
    if (!pack) return s.known && s.met.length && s.rival?.ask ? h(Rival) : null;
    return h(
      'div',
      {
        ref,
        className: 'pxm-panel pxm-ui',
        role: 'dialog',
        'aria-label': s.nameOf(id),
        onKeyDown: escape(() => s.show(null)),
      },
      h(Inside, { id, choose: x => s.show(x), close: () => s.show(null) }),
    );
  }

  /* the same as a page of the sidebar */
  function Dock() {
    const s = useStore(),
      list = s.settings.pets,
      choose = x => {
        s.docked = x;
        s.tell();
      };
    /* while this page is open it asks who moves in, and the window doesn't */
    React.useEffect(() => {
      s.docks = (s.docks || 0) + 1;
      s.tell();
      return () => {
        s.docks--;
        s.tell();
      };
    }, []);
    return h(
      'div',
      { className: 'pxm-dock pxm-ui' },
      s.known && !s.met.length ? h(First) : h(Inside, { id: list.includes(s.docked) ? s.docked : list[0], choose }),
    );
  }

  const Card = () => h('div', { className: 'pxm-card pxm-ui' }, h(Wide), h(Undo));
  const Layer = () => {
    const ref = React.useRef(null);
    React.useEffect(() => start(ref.current), []);
    return h('div', { ref, 'data-pixel-mascots': '' });
  };
  const Mark = ({ id }) => {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const m = ref.current;
      marks[id].add(m);
      return () => {
        marks[id].delete(m);
      };
    }, []);
    return h('div', { ref, className: `pxm-mark${id === 'box' ? ' pxm-block' : ''}`, 'aria-hidden': true });
  };
  /* our logo for the sidebar's list of pages, drawn in pixels of the screen, so it is even at every zoom */
  const Icon = ({ size = 24 }) => {
    const [n, set] = React.useState(() => Math.round(size * density()));
    React.useEffect(() => {
      const look = () => set(Math.round(size * density()));
      look();
      addEventListener('resize', look);
      return () => removeEventListener('resize', look);
    }, [size]);
    return h(
      'svg',
      { width: size, height: size, viewBox: `0 0 ${n} ${n}`, shapeRendering: 'crispEdges', 'aria-hidden': true },
      logoPaths(n).map(([fill, d]) => h('path', { key: fill, fill, d })),
    );
  };
  return { Layer, Mark, Panel, Dock, Icon, Card, Letter: kit.Letter };
}
