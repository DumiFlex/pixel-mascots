/* The small parts every page of the panel is made of. */
import { paint, sharp } from '../../player/animator.js';
import { cut as cutout } from '../../player/backgrounds/index.js';
import { coinIcon } from '../../player/coin.js';
import { still } from '../../player/tidy.js';
import { CHOICES, rarityOf, seasonOf } from '../../player/rules.js';
import { markOf, shortened } from './badges.js';
import { drawnOf } from './glyphs.js';
import { partsOf, sizeOf } from './tips.js';

export const CROSS =
  'M0 0h1v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM4 4h1v1H4zM5 5h1v1H5zM6 6h1v1H6zM6 0h1v1H6zM5 1h1v1H5zM4 2h1v1H4zM2 4h1v1H2zM1 5h1v1H1zM0 6h1v1H0z';
export function createPieces({ React, h, t, useStore, picked }) {
  /* k: how large a drawn pixel is; without it, as large as fits into max */
  function Pic({ data, max, k }) {
    const ref = React.useRef(null);
    k ||= Math.max(1, Math.floor((max / Math.max(data.w, data.h)) * 2) / 2);
    React.useEffect(() => {
      paint(ref.current, data.w, data.h, data.px);
      sharp(ref.current, k);
    }, [data, k]);
    return h('canvas', { ref, className: 'pxm-pic', 'aria-hidden': true, style: { width: data.w * k, height: data.h * k } });
  }
  /* a part of one frame, round where the mascot stands (or hangs) */
  const cut = (pack, px, wide, tall, hangs, whole) => {
    let w = Math.min(pack.W, wide),
      hi = Math.min(pack.H, tall),
      feet = hangs ? pack.hang.feet : pack.feet,
      x0 = Math.max(0, Math.min(pack.W - w, Math.round(feet.x - w / 2))),
      y0 = hangs ? feet.y : Math.max(0, feet.y + 2 - hi);
    const out = [];
    /* a tail or a tall hat that sticks out: the picture grows with it */
    if (whole) {
      let [x1, y1] = [x0 + w, y0 + hi];
      px.forEach((on, i) => {
        if (!on) return;
        const x = i % pack.W,
          y = Math.floor(i / pack.W);
        [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
      });
      [w, hi] = [x1 - x0, y1 - y0];
    }
    for (let y = 0; y < hi; y++) for (let x = 0; x < w; x++) out.push(px[(y + y0) * pack.W + x + x0]);
    return { w, h: hi, px: out };
  };
  /* a still of a mascot. pad: how much room there is round its body for hats and wings. tall: how high it may be at size k, or it
     is drawn smaller */
  function Portrait({ pack, anim, wear, colour, size = 64, pad = 22, k, tall, hangs }) {
    const data = React.useMemo(() => {
      const id = anim || (hangs ? pack.hang.states.idle[0] : pack.states.idle[0]),
        f = anim ? Math.floor(pack.total(id) * 0.55) : 0;
      const px = anim ? pack.draw(id, f, { ...pack.dress(wear, colour), solo: 1 }) : still(pack, wear, colour, { id });
      return cut(pack, px, pack.body.w + pad, pack.body.h + pad, hangs, !anim);
    }, [pack, anim, wear, colour, pad, hangs]);
    return h(Pic, { data, max: size, k: tall && k * data.h > tall ? Math.floor((tall / data.h) * 4) / 4 || 0.25 : k });
  }
  /* moving, so you see who they are before you choose */
  function Alive({ pack, anim, size }) {
    const [f, set] = React.useState(0),
      id = pack.states[anim]?.[0] || (pack.anims[anim] ? anim : pack.states.idle[0]),
      still = React.useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
    React.useEffect(() => {
      if (still) return undefined;
      const go = setInterval(() => set(n => n + 1), 1000 / pack.fps(id));
      return () => clearInterval(go);
    }, [pack, id]);
    const data = React.useMemo(() => {
      const dress = pack.dress(pack.wear[0].id, pack.colours[0]?.id);
      return cut(pack, pack.draw(id, f % pack.total(id), { ...dress, cycles: 1e6, solo: 1 }), pack.body.w + 34, pack.body.h + 27);
    }, [pack, id, f]);
    return h(Pic, { data, max: size });
  }
  function Thing({ pack, id, max = 36 }) {
    const data = React.useMemo(() => pack.thing(id, 0), [pack, id]);
    return h(Pic, { data, max });
  }

  /* A background, small. They are drawn one after the other, so a page of them is there at once */
  const views = new Map(),
    queue = [];
  let busy = 0;
  const next = () => {
    queue.shift()?.();
    busy = queue.length ? setTimeout(next, 8) : 0;
  };
  function View({ scene }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const draw = () => {
        const key = `${scene} ${seasonOf(new Date())}`;
        if (!views.has(key)) views.set(key, cutout(scene, 300, 76, { season: seasonOf(new Date()) }));
        if (ref.current) views.get(key).onto(ref.current);
      };
      queue.push(draw);
      busy ||= setTimeout(next, 8);
      return () => queue.includes(draw) && queue.splice(queue.indexOf(draw), 1);
    }, [scene]);
    return h('canvas', { ref, className: 'pxm-view', width: 300, height: 76, 'aria-hidden': true });
  }

  const Coins = ({ n }) => h('span', { className: 'pxm-price' }, h('img', { src: coinIcon, alt: '', width: 16, height: 16 }), n);
  /* one of the small pictures in tips.js */
  const Stamp = ({ id, k }) => {
    const [w, high] = sizeOf(id);
    return h(
      'svg',
      { viewBox: `0 0 ${w} ${high}`, width: w * k, height: high * k, shapeRendering: 'crispEdges', 'aria-hidden': true },
      partsOf(id).map(([x, y, n, fill]) => h('path', { key: `${x} ${y}`, fill, d: `M${x} ${y}h${n}v1h-${n}z` })),
    );
  };
  const Bar = ({ part }) => h('div', { className: 'pxm-bar' }, h('i', { style: { width: `${part * 100}%` } }));
  const rarity = thing => t(`rarity_${rarityOf(thing)}`);

  /* the ribbon on what another plugin brought: across the top of a card, or a short one in a line of text */
  /* another plugin, or somebody who made it */
  const source = from =>
    from.made ? (from.made.by ? t('madeBy', { name: from.made.by }) : t('handmade')) : t('fromPlugin', from);
  const From = ({ x: { from }, small }) => {
    if (!from) return null;
    const { icon, colour } = markOf(from),
      name = from.made ? from.made.by || t('handmade') : from.name;
    return h(
      'small',
      { className: `pxm-from${small ? ' pxm-small' : ''}`, style: { '--ribbon': colour }, title: source(from) },
      h(Pic, { data: icon, k: 1 }),
      h('span', null, small ? name : shortened(name)),
    );
  };

  /* what you picked, and what you can do with it: at the bottom of the page, or right under where you picked it */
  const Offer = ({ title, sub, foot, children }) =>
    h(
      'div',
      { className: `pxm-offer${foot ? ' pxm-foot' : ''}` },
      h('span', { role: 'status' }, title && h('b', null, title), sub && h('small', null, sub)),
      children && h('div', { className: 'pxm-do' }, children),
    );
  /* buying: says what it costs, or how much is missing */
  function Buy({ n, name, onBuy, word }) {
    const s = useStore(),
      poor = n > s.coins;
    return h(
      'button',
      {
        type: 'button',
        className: 'pxm-go',
        disabled: poor || !s.writable,
        'aria-label': n ? t('buyFor', { name, n }) : undefined,
        onClick: onBuy,
      },
      n
        ? poor
          ? t(n - s.coins === 1 ? 'shortOne' : 'short', { n: n - s.coins })
          : h(React.Fragment, null, word || t('buy'), h(Coins, { n }))
        : word,
    );
  }

  /* Small tabs: they change what you look at, and never what a mascot does. The arrow keys go from one to the next */
  const Kinds = ({ label, list, now, pick, className = '' }) => {
    const ref = React.useRef(null),
      ids = list.map(([id]) => id);
    const keys = e => {
      const i = ids.indexOf(now),
        next = { ArrowRight: ids[i + 1] ?? ids[0], ArrowLeft: ids[i - 1] ?? ids.at(-1), Home: ids[0], End: ids.at(-1) }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      pick(next);
      ref.current.children[ids.indexOf(next)].focus();
    };
    return h(
      'div',
      { ref, className: `pxm-kinds ${className}`, role: 'tablist', 'aria-label': label, onKeyDown: keys },
      list.map(([id, name]) =>
        h(
          'button',
          {
            key: id,
            type: 'button',
            role: 'tab',
            tabIndex: now === id ? 0 : -1,
            'aria-selected': now === id,
            onClick: () => pick(id),
          },
          name,
        ),
      ),
    );
  };

  const Glyph = ({ id, k = 2 }) => {
    const { w, h: high, d } = drawnOf(id);
    return h(
      'svg',
      {
        className: 'pxm-glyph',
        viewBox: `0 0 ${w} ${high}`,
        width: w * k,
        height: high * k,
        shapeRendering: 'crispEdges',
        'aria-hidden': true,
      },
      h('path', { fill: 'currentColor', d }),
    );
  };
  /* a row that leads somewhere, or opens what is under it: what it is, and in small what is in there */
  const Row = ({ glyph, title, sub, open, ...more }) =>
    h(
      'button',
      { type: 'button', className: 'pxm-way', 'aria-expanded': open, ...more },
      glyph && h('i', null, h(Glyph, { id: glyph })),
      h('span', null, h('b', null, title), sub && !open && h('small', null, sub)),
      h(Glyph, { id: open ? 'down' : 'go', k: 1.5 }),
    );
  /* what you rarely need is folded away. It stays as you left it while this window is open */
  function Fold({ id, children, ...row }) {
    const [open, set] = React.useState(!!picked.folds[id]),
      ref = React.useRef(null);
    const turn = () => {
      picked.folds[id] = !open;
      set(!open);
      if (!open) requestAnimationFrame(() => ref.current?.scrollIntoView({ block: 'nearest' }));
    };
    return h(
      'div',
      { ref, className: 'pxm-fold' },
      h(Row, { ...row, open, onClick: turn }),
      open && h('div', { className: 'pxm-folded' }, children),
    );
  }

  /* A short list that opens under a button. [id, name, sub?]. The arrow keys go through it, Escape or a click elsewhere closes it */
  function Menu({ label, list, now, pick, close }) {
    const ref = React.useRef(null),
      [up, setUp] = React.useState(false);
    React.useLayoutEffect(() => {
      const e = ref.current,
        page = e.closest('.pxm-body')?.getBoundingClientRect(),
        r = e.getBoundingClientRect();
      if (page && r.bottom > page.bottom && r.top - page.top > r.height + 40) setUp(true);
      (e.querySelector('[aria-checked=true]') || e.firstChild).focus({ preventScroll: true });
    }, []);
    const keys = e => {
      const l = [...ref.current.children],
        i = l.indexOf(document.activeElement),
        next = { ArrowDown: l[i + 1] || l[0], ArrowUp: l[i - 1] || l.at(-1), Home: l[0], End: l.at(-1) }[e.key];
      if (e.key === 'Escape') {
        e.stopPropagation();
        close(true);
      }
      if (!next) return;
      e.preventDefault();
      next.focus();
    };
    return h(
      'div',
      {
        ref,
        role: 'menu',
        'aria-label': label,
        className: `pxm-answers${up ? ' pxm-up' : ''}`,
        onKeyDown: keys,
        onBlur: e => !ref.current.parentNode.contains(e.relatedTarget) && close(false),
      },
      list.map(([id, name]) =>
        h(
          'button',
          {
            key: id,
            type: 'button',
            role: now === undefined ? 'menuitem' : 'menuitemradio',
            'aria-checked': now === undefined ? undefined : now === id,
            onClick: () => {
              close(true);
              pick(id);
            },
          },
          name,
        ),
      ),
    );
  }
  /* a button with such a list. The button gets the keyboard back */
  function Opens({ label, list, now, off, pick, face, className, ...more }) {
    const [open, set] = React.useState(false),
      ref = React.useRef(null);
    return h(
      'span',
      { className: 'pxm-opens' },
      h(
        'button',
        {
          ref,
          type: 'button',
          className,
          disabled: off,
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          ...more,
          onClick: () => set(!open),
        },
        face,
      ),
      open &&
        h(Menu, {
          label,
          list,
          now,
          pick,
          close: back => {
            set(false);
            if (back) ref.current.focus();
          },
        }),
    );
  }

  /* ---- settings ----
     On the pages of the settings the rows are short: what helps is behind a question mark, and `note` is what you have to see at
     once. There `part` says which rows are there, 'main', 'more' or 'all', and `q` what is being looked for */
  const Shelf = React.createContext(null);
  const plain = x => (typeof x === 'string' ? x : '');
  const finds = (q, ...words) => {
    const all = words.map(plain).join(' ').toLowerCase();
    return q
      .toLowerCase()
      .split(/\s+/)
      .every(w => all.includes(w));
  };
  const useShown = (...words) => {
    const on = React.useContext(Shelf);
    return { on, shown: !on || (on.part !== 'more' && (!on.q || finds(on.q, ...words))) };
  };
  /* what stands behind "More about ..." */
  const Rare = ({ children }) => {
    const on = React.useContext(Shelf);
    if (on?.part === 'main') return null;
    return h(Shelf.Provider, { value: on && { ...on, part: 'all' } }, children);
  };
  /* and what doesn't, for a row that is no Field itself */
  const Common = ({ children }) => (React.useContext(Shelf)?.part === 'more' ? null : children);
  function Name({ label, help, note, on }) {
    const [open, set] = React.useState(false);
    if (!on) return h('span', null, label, (note || help) && h('small', null, note || help));
    return h(
      'span',
      null,
      label,
      help &&
        h(
          'button',
          {
            type: 'button',
            className: 'pxm-help',
            'aria-expanded': open,
            'aria-label': t('helpOf', { name: plain(label) }),
            onClick: e => {
              e.preventDefault();
              set(!open);
            },
          },
          '?',
        ),
      note && h('small', null, note),
      help && open && h('small', null, help),
    );
  }
  const Field = ({ label, name, help, note, tall, children }) => {
    const { on, shown } = useShown(label, name, help);
    if (!shown) return null;
    return h(
      'div',
      { className: `pxm-field${tall ? ' pxm-tall' : ''}` },
      label && h(Name, { label, help, note, on }),
      on ? h(Shelf.Provider, { value: { part: 'all', q: '' } }, children) : children,
    );
  };
  const Switch = ({ label, name = label, help, note, on: is, off, set }) => {
    const { on, shown } = useShown(label, name, help);
    if (!shown) return null;
    return h(
      'label',
      { className: 'pxm-field' },
      h(Name, { label, help, note, on }),
      h('input', {
        type: 'checkbox',
        role: 'switch',
        className: 'pxm-switch',
        'aria-label': name,
        disabled: off,
        checked: is,
        onChange: e => set(e.target.checked),
      }),
    );
  };
  /* one of a few answers: the chosen one is on the button, the others come out under it */
  const Answer = ({ label, help, note, list, now, off, set }) => {
    const name = list.find(x => x[0] === now)?.[1];
    return h(
      Field,
      { label, help, note },
      h(Opens, {
        className: 'pxm-pick',
        label,
        'aria-label': `${label}: ${name}`,
        list,
        now,
        off,
        pick: set,
        face: h(React.Fragment, null, name, h(Glyph, { id: 'down', k: 1.5 })),
      }),
    );
  };
  /* a few answers side by side, so you see them all */
  const OneOf = ({ label, help, list, now, off, set }) =>
    h(
      Field,
      { label, help, tall: true },
      h(
        'div',
        { className: 'pxm-seg', role: 'group', 'aria-label': label },
        list.map(([id, name]) =>
          h('button', { key: id, type: 'button', disabled: off, 'aria-pressed': now === id, onClick: () => set(id) }, name),
        ),
      ),
    );
  /* what becomes of a picture one of them took */
  const Keeping = p =>
    h(OneOf, {
      label: t('keeping'),
      help: t(`keepingHelp_${p.now}`),
      list: CHOICES.keeping.map(x => [x, t(`keeping_${x}`)]),
      ...p,
    });
  /* what a newer version is called, and the buttons that go with it (store.offer) */
  const newer = x => (x.version ? t('newer', { v: x.version }) : t('newerNew'));
  const Notes = ({ x }) =>
    x.notes && h('a', { className: 'pxm-notes', href: x.notes, target: '_blank', rel: 'noreferrer' }, t('whatsNew'));
  const Update = ({ x }) =>
    x.update && h('button', { type: 'button', className: 'pxm-go', onClick: () => x.update() }, t(x.word || 'update'));
  /* the line under the stage, on every page of the panel until you close it */
  function News() {
    const s = useStore(),
      x = s.newer;
    if (!x || x.hid) return null;
    return h(
      'div',
      { className: 'pxm-news', role: 'status' },
      h('span', null, h('b', null, newer(x)), ' ', h(Notes, { x })),
      h(Update, { x }),
      h(
        'button',
        { type: 'button', className: 'pxm-x', 'aria-label': t('dismiss'), title: t('dismiss'), onClick: () => s.dismiss() },
        h(
          'svg',
          { viewBox: '0 0 7 7', width: 10.5, height: 10.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: CROSS }),
        ),
      ),
    );
  }
  return {
    newer,
    Notes,
    Update,
    News,
    Pic,
    cut,
    Portrait,
    Alive,
    Thing,
    View,
    Coins,
    Stamp,
    Bar,
    rarity,
    From,
    source,
    Offer,
    Buy,
    Kinds,
    Glyph,
    Row,
    Fold,
    Opens,
    Shelf,
    Rare,
    Common,
    Field,
    Switch,
    Answer,
    OneOf,
    Keeping,
  };
}
