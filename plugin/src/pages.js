/* What is under the stage: looking after a mascot, dressing it, and what has been found. */
import { achievementsOf, medalDay, secretsOf } from '../../player/book.js';
import { PHOTO, boardOf, drawBoard } from '../../player/board.js';
import { icon } from '../../player/icons.js';
import { RARITY, bought, byRarity, coloured, dayOf, hungry, one, onShow, pieces, rarityOf, sealed } from '../../player/rules.js';
import { FAVS, sameLook, wearable } from '../../player/looks.js';
import { CROSS } from './pieces.js';
import { here, notesOf } from './board.js';
import { language } from './words.js';

/* what they can do together, by what kind of evening it is; anything else is a prank */
const GAMES = ['race', 'goal', 'hide', 'snow', 'ice', 'chase', 'tower', 'heroes', 'copy', 'fountain', 'ride'],
  COSY = [
    'party',
    'campfire',
    'carol',
    'band',
    'listen',
    'housecall',
    'lapcat',
    'bath',
    'story',
    'photo',
    'sit',
    'lullaby',
    'share',
    'yawn',
    'setfree',
    'court',
    'kings',
    'dragon',
    'sorry',
    'rub',
    'shake',
    'finish',
    'keep',
    'door',
    'standup',
    'sauna',
    'siesta',
    'contest',
    'cycle',
    'repairs',
    'hotel',
    'weathercock',
    'staff',
    'bed',
  ];

export function createPages(kit) {
  const {
    React,
    h,
    t,
    useStore,
    Portrait,
    Thing,
    Pic,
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
    trying,
    act,
    invite,
    picked,
    undo,
    Fold,
    Switch,
  } = kit;
  const free = (s, pack) => !!s.hand(pack.id) && s.world.mode() !== 'hidden';
  const about = x => [x.from && source(x.from), rarity(x), x.season && t(`free_${x.season}`)].filter(Boolean).join('. ');

  /* somebody can move in, or everybody is hiding: said once, on top */
  function Notes() {
    const s = useStore();
    return h(
      React.Fragment,
      null,
      s.room &&
        h(
          'button',
          { type: 'button', className: 'pxm-note', onClick: invite },
          h('span', null, h('b', null, t('more')), h('small', null, t('moreHelp'))),
          h('span', { className: 'pxm-link' }, t('moreDo')),
        ),
      s.world?.mode() === 'hidden' &&
        h(
          'div',
          { className: 'pxm-note' },
          h('span', null, t('hiddenNow')),
          s.settings.quiet === 'hidden' &&
            h('button', { type: 'button', className: 'pxm-link', onClick: () => s.set({ quiet: 'off' }) }, t('unhush')),
        ),
    );
  }

  /* What there is to eat right now. The rest is one click away: what it has none of, and what can be bought */
  function Snacks({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      pet = s.hand(pack.id),
      [sel, setSel] = React.useState(null),
      [every, setEvery] = React.useState(picked.foods),
      has = f => bought('foods', f, own, s.settings),
      foods = byRarity(pack.foods.filter(f => onShow('foods', f, own))),
      there = foods.filter(f => has(f) && own.snacks[f.id] > 0),
      want = every && foods.find(f => f.id === sel && !has(f));
    /* everybody who is out gets what they have most of */
    const most = p =>
        p.foods
          .filter(f => bought('foods', f, s.save.pets[p.id], s.settings) && s.save.pets[p.id].snacks[f.id] > 0)
          .sort((x, y) => s.save.pets[p.id].snacks[y.id] - s.save.pets[p.id].snacks[x.id])[0],
      hungryOnes = s.settings.pets.map(id => s.pack(id)).filter(p => p && free(s, p) && most(p));
    const eat = (p, f) => {
      s.hand(p.id).feed(f.id);
      if (p === pack) act(pack, f.after || f.eat, { item: f.id, skip: f.skip });
    };
    return h(
      'section',
      null,
      h(
        'div',
        { className: 'pxm-title' },
        h('h3', null, t('snacks')),
        s.settings.pets.length > 1 &&
          h(
            'button',
            {
              type: 'button',
              className: 'pxm-link',
              disabled: !hungryOnes.length,
              onClick: () => {
                for (const p of hungryOnes) eat(p, most(p));
                s.tell();
                kit.acted?.();
              },
            },
            t('feedAll'),
          ),
      ),
      (every || there.length > 0) &&
        h(
          'div',
          { className: 'pxm-grid' },
          (every ? foods : there).map(f => {
            const open = has(f),
              n = own.snacks[f.id] || 0;
            return h(
              'button',
              {
                key: f.id,
                type: 'button',
                className: `pxm-item${open ? '' : ' pxm-shop'}`,
                style: { '--rare': RARITY[rarityOf(f)].colour },
                title: [f.name, rarity(f), f.from && source(f.from)].filter(Boolean).join(', '),
                'aria-label': open ? `${f.name}, ${t('left', { n })}` : t('buyFor', { name: f.name, n: s.priceOf(f) }),
                'aria-pressed': open ? undefined : want === f,
                disabled: open && (!n || !free(s, pack)),
                onClick: () => {
                  if (!open) return setSel(sel === f.id ? null : f.id);
                  eat(pack, f);
                  s.tell();
                  kit.acted?.(pack.id);
                },
              },
              h(From, { x: f }),
              h(Thing, { pack, id: f.id }),
              h('span', null, f.name),
              open ? h('em', null, n) : h(Coins, { n: s.priceOf(f) }),
            );
          }),
        ),
      want &&
        h(
          Offer,
          { title: want.name, sub: `${about(want)}. ${t('snackNew')}` },
          h(Buy, { n: s.priceOf(want), name: want.name, onBuy: () => s.buy(pack.id, 'foods', want.id) && setSel(null) }),
        ),
      h(
        'div',
        { className: 'pxm-title' },
        h('small', null, every || !there.length ? t(there.length ? 'snacksHelp' : 'snacksOut') : ''),
        foods.length > there.length &&
          h(
            'button',
            {
              type: 'button',
              className: 'pxm-link',
              'aria-expanded': every,
              onClick: () => setEvery((picked.foods = !every)),
            },
            t(every ? 'snacksFew' : 'snacksAll', { n: foods.length }),
          ),
      ),
    );
  }

  /* who it gets along with, and who not */
  function Ties({ pack }) {
    const s = useStore(),
      l = s.settings.pets.filter(id => id !== pack.id).map(id => [id, s.world.together.tie(pack.id, id)]),
      names = kind =>
        l
          .filter(x => x[1] === kind)
          .map(([id]) => s.nameOf(id))
          .join(', ');
    return h(
      'p',
      null,
      [
        names('friends') && t('friendsWith', { names: names('friends') }),
        names('rivals') && t('rivalsWith', { names: names('rivals') }),
        !l.some(x => x[1]) && t('noTies'),
      ]
        .filter(Boolean)
        .join(' '),
    );
  }

  /* Everything they can be asked for, each with a name of its own, so any of it can be a favourite: { key, name, go, off, x } */
  function deeds(s, pack) {
    const pet = s.hand(pack.id),
      here = s.pet(pack.id),
      ok = free(s, pack),
      w = s.world?.together,
      many = w && s.settings.pets.length > 1,
      own = (key, name, fn, more) => ({ key, name, off: !ok, go: () => (fn(), kit.acted?.(pack.id)), ...more });
    return {
      with: [
        own('do:bring', t('bring'), () => pet.fetch(), { off: !ok || !s.settings.things }),
        own('do:trick', t('trick'), () => {
          pet.trick();
          act(pack, 'moment');
        }),
        ...(pack.acts || []).map(a =>
          own(
            `act:${a.id}`,
            a.name,
            () => {
              pet.special(a.id);
              act(pack, typeof a.play === 'string' ? a.play : pack.anims[a.id] ? a.id : 'moment');
            },
            { x: a },
          ),
        ),
        /* last, so nothing moves when it says something else */
        own('do:ball', t(s.world?.toy ? 'ballAway' : 'playBall'), () => {
          if (!s.world.toy) act(pack, 'kick');
          if (pet.far) pet.ball();
          else s.world.ball(pet);
          s.tell();
        }),
      ],
      games: ((here && s.world?.games.list(here)) || []).map(id =>
        own(`game:${id}`, t(`game_${id}`), () => s.world.games.start(id, here)),
      ),
      all: many
        ? w.scenes(s.settings.pets).map(k => ({
            key: `all:${k}`,
            id: k,
            name: w.nameOf(k) || t(`all_${k}`),
            off: !here || !ok,
            go() {
              w.start(k, here);
              act(pack, 'party');
              kit.acted?.();
            },
          }))
        : [],
    };
  }
  /* One of them as a button. A right-click, or the menu key, puts it into your favourites and takes it out again */
  function Deed({ d }) {
    const s = useStore(),
      on = s.settings.favs.includes(d.key);
    return h(
      'button',
      {
        type: 'button',
        disabled: d.off,
        onClick: d.go,
        title: t(on ? 'favOut' : 'favIn'),
        onContextMenu: e => {
          e.preventDefault();
          e.stopPropagation();
          if (!s.writable) return;
          const was = s.settings.favs;
          s.set({ favs: on ? was.filter(x => x !== d.key) : [...was, d.key].slice(-FAVS) });
          undo.offer({ text: t(on ? 'favGone' : 'favNew', { name: d.name }), back: () => s.set({ favs: was }) });
        },
      },
      d.name,
      d.x && h(From, { x: d.x, small: true }),
    );
  }
  const Deeds = ({ list }) =>
    h(
      'div',
      { className: 'pxm-row' },
      list.map(d => h(Deed, { key: d.key, d })),
    );
  /* the first few by name, and how many more there are */
  const some = (list, n = 2) =>
    [...list.slice(0, n), list.length > n && t('andMore', { n: list.length - n })].filter(Boolean).join(', ');

  function Favourites({ all }) {
    const s = useStore(),
      list = s.settings.favs.map(k => all.find(d => d.key === k)).filter(Boolean);
    return h('section', null, h('h3', null, t('favs')), list.length ? h(Deeds, { list }) : h('p', null, t('favsNone')));
  }

  function Together({ pack, all }) {
    const s = useStore(),
      [now, setNow] = React.useState(picked.together),
      w = s.world?.together;
    if (!all.length) return null;
    const kindOf = k => (w.nameOf(k) ? 'yours' : GAMES.includes(k) ? 'games' : COSY.includes(k) ? 'cosy' : 'pranks'),
      kinds = ['games', 'cosy', 'pranks', 'yours'].filter(x => all.some(d => kindOf(d.id) === x)),
      kind = kinds.includes(now) ? now : kinds[0];
    return h(
      Fold,
      { id: 'all', glyph: 'friends', title: t('everybody'), sub: kinds.map(x => t(`kind_${x}`)).join(', ') },
      h(
        'div',
        { className: 'pxm-title' },
        h(Kinds, {
          label: t('everybody'),
          list: kinds.map(x => [x, t(`kind_${x}`)]),
          now: kind,
          pick: x => setNow((picked.together = x)),
        }),
        h('button', { type: 'button', className: 'pxm-link', disabled: all[0].off, onClick: () => one(all).go() }, t('surprise')),
      ),
      h(Deeds, { list: all.filter(d => kindOf(d.id) === kind) }),
      h(Ties, { pack }),
    );
  }

  function Care({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      l = deeds(s, pack),
      count = k => own.n[k] || 0;
    return h(
      React.Fragment,
      null,
      h(Notes),
      h(Snacks, { pack }),
      h(Favourites, { all: [...l.with, ...l.games, ...l.all] }),
      h(
        'div',
        { className: 'pxm-ways' },
        h(
          Fold,
          {
            id: 'with',
            glyph: 'care',
            title: t('with', { name: s.nameOf(pack.id) }),
            sub: some(l.with.map(d => d.name)),
          },
          h(Deeds, { list: l.with }),
          h(
            'p',
            null,
            s.settings.hunger && `${t(hungry(own, s.settings) ? 'peckish' : 'content')} `,
            t('stats', { fed: count('feed'), played: count('play'), days: own.days || 1 }),
            own.since && ` ${t('since', { day: medalDay(own.since, language()) })}`,
          ),
        ),
        l.games.length > 0 &&
          h(
            Fold,
            { id: 'games', glyph: 'play', title: t('game'), sub: some(l.games.map(d => d.name)) },
            h(Deeds, { list: l.games }),
            h('p', null, t('gameHelp')),
          ),
        h(Together, { pack, all: l.all }),
        kit.extra?.care && h(kit.extra.care, { off: !s.writable }),
      ),
    );
  }

  /* The pinboard: a photo of everybody, and strings between those who are friends or have fallen out. Whoever is tapped says
     why, underneath */
  function Board({ pack }) {
    const s = useStore(),
      [now, setNow] = React.useState(pack.id),
      [k, setK] = React.useState(2),
      ref = React.useRef(null),
      why = React.useRef(null),
      ids = here(s),
      who = ids.includes(now) ? now : ids[0],
      board = boardOf(s.save, ids),
      looks = ids.map(id => `${id} ${s.wears(s.pack(id))} ${coloured(s.pack(id), s.save.pets[id], s.settings)}`).join(),
      data = React.useMemo(
        () => drawBoard(s.packs, board, p => p.dress(s.wears(p), coloured(p, s.save.pets[p.id], s.settings)), who),
        [JSON.stringify(board), looks, who],
      );
    React.useEffect(() => setNow(pack.id), [pack.id]);
    /* as large as fits, in whole or half dots */
    React.useLayoutEffect(() => {
      const room = ref.current?.clientWidth;
      if (room) setK(Math.max(1, Math.min(3, Math.floor((room / board.w) * 2) / 2)));
    });
    const notes = notesOf(s, who);
    return h(
      'section',
      { ref },
      h('p', null, t('boardHelp')),
      h(
        'div',
        { className: 'pxm-board', style: { width: board.w * k } },
        h(Pic, { data, k }),
        board.photos.map(p =>
          h(
            'button',
            {
              key: p.id,
              type: 'button',
              'aria-pressed': p.id === who,
              style: { left: p.x * k, top: p.y * k, width: PHOTO.w * k, height: PHOTO.h * k },
              onClick: () => {
                setNow(p.id);
                /* the first thing the board says about it may be further down */
                const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
                requestAnimationFrame(() => why.current?.firstChild.scrollIntoView({ block: 'nearest', behavior }));
              },
            },
            s.nameOf(p.id),
          ),
        ),
      ),
      h(
        'div',
        { ref: why, className: 'pxm-notes', 'aria-live': 'polite' },
        notes.length
          ? notes.map(x =>
              h(
                'div',
                { key: x.id, className: `pxm-paper pxm-${x.tie}` },
                h('b', null, x.name),
                h('em', null, x.word),
                x.why.map((line, i) => h('small', { key: i }, line)),
              ),
            )
          : h('p', null, t('boardAlone', { name: s.nameOf(who) })),
      ),
    );
  }

  /* what has been found: the secrets, and the achievements with how far along they are */
  function Finds({ pack }) {
    const s = useStore(),
      [part, setPart] = React.useState(picked.finds),
      own = s.save.pets[pack.id],
      secrets = secretsOf(pack, own),
      badges = achievementsOf(pack, own),
      ok = free(s, pack),
      n = secrets.filter(x => x.found).length,
      got = badges.filter(x => x.got).length,
      pals = s.settings.pets.length > 1,
      [have, all] = part === 'secrets' ? [n, secrets.length] : [got, badges.length];
    const secret = x => {
      const off = s.settings.muted.includes(`${pack.id}:${x.id}`);
      if (!x.found)
        return h(
          'div',
          { key: x.id, role: 'listitem', className: 'pxm-find' },
          h('i', { className: 'pxm-q', 'aria-hidden': true }, '?'),
          h('span', null, h('b', null, x.hint), h('small', null, t(x.locked ? 'fromLevel' : 'notYet', { n: x.level }))),
        );
      return h(
        'div',
        { key: x.id, role: 'listitem', className: 'pxm-find' },
        h(Portrait, { pack, anim: pack.anims[x.id] ? x.id : undefined, wear: x.wear?.[0] || pack.wear[0].id, size: 48, pad: 14 }),
        h('span', null, h('b', null, x.name), h('small', null, x.hint)),
        h(
          'span',
          { className: 'pxm-find-do' },
          !x.on &&
            h(
              'button',
              {
                type: 'button',
                className: 'pxm-link',
                disabled: !ok,
                'aria-label': t('replay', { name: x.name }),
                onClick: () => {
                  s.hand(pack.id).secret(x.id);
                  act(pack, typeof x.play === 'string' ? x.play : x.id, { wear: x.wear?.[0] });
                },
              },
              t('play'),
            ),
          h(
            'label',
            { title: t('byItselfOf', { name: x.name }) },
            h('small', null, t('byItself')),
            h('input', {
              type: 'checkbox',
              role: 'switch',
              className: 'pxm-switch pxm-small',
              checked: !off,
              disabled: !s.writable,
              'aria-label': t('byItselfOf', { name: x.name }),
              onChange: e => s.mute(pack.id, x.id, !e.target.checked),
            }),
          ),
        ),
      );
    };
    const badge = a =>
      h(
        'div',
        { key: a.id, role: 'listitem', className: `pxm-find${a.got ? '' : ' pxm-later'}` },
        h('img', { src: icon(pack.id, a.id, a.metal), alt: t(`medal_${a.metal || 'none'}`), width: 60, height: 60 }),
        h('span', null, h('b', null, a.name), h('small', null, a.how), !a.done && a.of > 1 && h(Bar, { part: a.n / a.of })),
        h(
          'small',
          { className: 'pxm-find-do' },
          a.done ? medalDay(a.at, language()) || t('reached') : a.of > 1 ? t('progressOf', { n: a.n, all: a.of }) : '',
        ),
      );
    return h(
      React.Fragment,
      null,
      h(Kinds, {
        label: t('finds'),
        list: [
          ['secrets', `${t('secrets')} ${n}/${secrets.length}`],
          ['achievements', `${t('achievements')} ${got}/${badges.length}`],
          ...(pals ? [['board', t('board')]] : []),
        ],
        now: part === 'board' && !pals ? 'achievements' : part,
        pick: x => setPart((picked.finds = x)),
      }),
      part === 'board' && pals
        ? h(Board, { pack })
        : h(
            'section',
            null,
            h(
              'div',
              { className: 'pxm-count' },
              h(Bar, { part: have / all }),
              h('small', null, have < all ? t('toGo', { n: all - have }) : t('allFound')),
            ),
            h('p', null, t(part === 'achievements' ? 'achievementsHelp' : n ? 'secretsHelp' : 'secretsNone')),
            h(
              'div',
              { className: 'pxm-list', role: 'list' },
              part === 'secrets'
                ? [...secrets].sort((a, b) => b.found - a.found || a.locked - b.locked).map(secret)
                : [...badges].sort((a, b) => b.got - a.got || b.n / b.of - a.n / a.of).map(badge),
            ),
          ),
    );
  }

  /* the wardrobe, one kind at a time. A hat, something round the neck and a staff go together, so each is a kind */
  const racksOf = (pack, own) => {
    const placed = Object.values(pack.slots || {}).flat(),
      l = pack.slots
        ? ['head', 'neck', 'hand', 'full']
            .filter(k => pack.slots[k])
            .map(k => [
              k,
              pack.slotNames?.[k] || t(`wear_${k}`),
              pack.wear.filter((w, i) => pack.slots[k].includes(w.id) || (k === 'full' && !i && !placed.includes(w.id))),
            ])
        : [['all', t('wardrobe'), pack.wear]];
    return [...l, ['colours', t('colours'), pack.colours]]
      .map(([k, name, list]) => [
        k,
        name,
        byRarity(list.filter(x => [onShow, sealed].some(is => is(k === 'colours' ? k : 'wear', x, own)))),
      ])
      .filter(([, , list]) => list.length)
      .concat([['backs', t('backs'), []]]);
  };
  /* Under a seal: it comes with a tip. A heart is where others have their price */
  const costs = (s, x) => (x.reward ? t('sealed') : t('coins', { n: s.priceOf(x) }));
  const Price = ({ x }) => {
    const s = useStore();
    if (!x.reward) return h(Coins, { n: s.priceOf(x) });
    return h('span', { className: 'pxm-price' }, h(Stamp, { id: 'heart', k: 2 }), t('sealedTip'));
  };
  const Seal = () => h('i', { className: 'pxm-seal' }, h(Stamp, { id: 'seal', k: 2 }));
  function Looks({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      racks = [['mine', t('looksMine'), []], ...racksOf(pack, own)],
      [now, setNow] = React.useState(picked.looks),
      [kind, , list] = racks.find(r => r[0] === now) || racks[s.settings.looks[pack.id] ? 0 : 1],
      type = kind === 'colours' ? 'colours' : 'wear',
      colour = coloured(pack, own, s.settings);
    const click = x => {
      if (!bought(type, x, own, s.settings)) trying.now = trying.now?.x === x ? null : { pet: pack.id, type, x };
      else {
        trying.now = null;
        if (type === 'colours') s.colour(pack.id, x.id);
        else {
          s.putOn(pack.id, x.id);
          act(pack, 'tap');
        }
      }
      s.tell();
    };
    return h(
      React.Fragment,
      null,
      h(Kinds, {
        label: t('looks'),
        list: racks.map(([k, name]) => [k, name]),
        now: kind,
        pick: k => {
          trying.now = null;
          setNow((picked.looks = k));
          s.tell();
        },
      }),
      kind === 'mine' && h(Mine, { pack }),
      kind === 'backs' && h(Views, { pack }),
      !['mine', 'backs'].includes(kind) &&
        h(
          'div',
          { className: 'pxm-grid' },
          list.map(x => {
            const open = bought(type, x, own, s.settings),
              tried = trying.now?.x === x,
              on = type === 'colours' ? colour === x.id : s.isOn(pack.id, x.id);
            return h(
              'button',
              {
                key: x.id,
                type: 'button',
                className: `pxm-item${open ? '' : ' pxm-shop'}`,
                style: { '--rare': RARITY[rarityOf(x)].colour },
                title: [x.name, rarity(x), x.from && source(x.from)].filter(Boolean).join(', '),
                'aria-label': open ? x.name : `${t('tryOn', { name: x.name })}, ${costs(s, x)}`,
                'aria-pressed': tried || (open && on && !trying.now),
                disabled: open && !s.writable,
                onClick: () => click(x),
              },
              h(From, { x }),
              type === 'colours'
                ? h('i', { className: 'pxm-paint', style: { background: x.swatch } })
                : h(Portrait, {
                    pack,
                    wear: x.id,
                    colour,
                    size: 72,
                    pad: 20,
                    k: pack.body.w > 60 || pack.body.h > 60 ? undefined : 1,
                  }),
              h('span', null, x.name),
              !open && h(Price, { x }),
              !open && x.reward && h(Seal),
            );
          }),
        ),
    );
  }
  /* whole looks: outfit, colour and background as one */
  function Mine({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      { looks, daily } = s.settings,
      list = looks[pack.id] || [],
      now = s.look(pack.id),
      known = list.some(x => sameLook(x, now)),
      nameOf = x =>
        pack.wear
          .filter(w => pieces(x.wear).includes(w.id))
          .map(w => w.name)
          .join(', ');
    return h(
      'section',
      { className: 'pxm-looks' },
      h('p', null, t('looksHelp')),
      h(
        'div',
        { className: 'pxm-row' },
        h(
          'button',
          { type: 'button', className: 'pxm-go', disabled: known || !s.writable, onClick: () => s.keepLook(pack.id) },
          t(known ? 'looksKept' : 'looksKeep'),
        ),
        h(
          'button',
          {
            type: 'button',
            disabled: !s.writable,
            onClick: () => {
              s.dealLook(pack.id);
              act(pack, 'tap');
              s.tell();
            },
          },
          t('surprise'),
        ),
      ),
      list.length > 0 &&
        h(
          'div',
          { className: 'pxm-grid pxm-views' },
          list.map(x => {
            const back = s.backs(pack.id).find(b => b.id === x.back),
              name = nameOf(x);
            return h(
              'div',
              { key: `${x.wear} ${x.colour} ${x.back}`, className: 'pxm-look' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'pxm-item',
                  'aria-pressed': sameLook(x, now),
                  disabled: !s.writable || !wearable(pack, own, s.settings, x),
                  onClick: () => {
                    s.putLook(pack.id, x);
                    act(pack, 'tap');
                    s.tell();
                  },
                },
                back && h(View, { scene: back.scene }),
                h(Portrait, { pack, wear: x.wear, colour: x.colour, size: 72, pad: 20, k: 1, tall: 72 }),
                h('span', null, name),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'pxm-x',
                  'aria-label': t('looksDrop', { name }),
                  title: t('looksDrop', { name }),
                  disabled: !s.writable,
                  onClick: () => {
                    s.dropLook(pack.id, x);
                    undo.offer({ text: t('gone', { name }), back: () => s.set({ looks }) });
                  },
                },
                h(
                  'svg',
                  { viewBox: '0 0 7 7', width: 10.5, height: 10.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
                  h('path', { fill: 'currentColor', d: CROSS }),
                ),
              ),
            );
          }),
        ),
      h(Switch, {
        label: t('looksDaily'),
        help: t('looksDailyHelp'),
        off: !s.writable,
        on: pack.id in daily,
        set: on => {
          const { [pack.id]: _, ...rest } = daily;
          s.set({ daily: on ? { ...rest, [pack.id]: dayOf(new Date()) } : rest });
        },
      }),
    );
  }
  /* what is behind it. A trip is tried on like an outfit */
  const backName = x => t(`back_${x.scene.split(':')[0]}`);
  function Views({ pack }) {
    const s = useStore(),
      scene = s.scene(pack.id);
    return h(
      'div',
      { className: 'pxm-grid pxm-views' },
      s.backs(pack.id).map(x => {
        const tried = trying.now?.type === 'backs' && trying.now.x.id === x.id;
        return h(
          'button',
          {
            key: x.id,
            type: 'button',
            className: `pxm-item${x.open ? '' : ' pxm-shop'}`,
            style: x.kind === 'trip' ? { '--rare': RARITY[rarityOf(x)].colour } : undefined,
            title: x.kind === 'trip' ? `${backName(x)}, ${rarity(x)}` : backName(x),
            'aria-label': x.open ? backName(x) : `${t('backLook', { name: backName(x) })}, ${costs(s, x)}`,
            'aria-pressed': tried || (scene.id === x.id && !trying.now),
            disabled: x.open && !s.writable,
            onClick: () => {
              trying.now = x.open || tried ? null : { pet: pack.id, type: 'backs', x };
              if (x.open) s.back(pack.id, x.id);
              s.tell();
            },
          },
          h(View, { scene: x.scene }),
          h('span', { className: 'pxm-line' }, backName(x), !x.open && h(Price, { x })),
          !x.open && x.reward && h(Seal),
        );
      }),
    );
  }
  /* the line at the bottom of the wardrobe: what you are trying on, or what it wears */
  function Till({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      now = trying.now?.pet === pack.id ? trying.now : null;
    if (!now && picked.looks === 'backs')
      return h(Offer, { foot: true, title: t('backNow', { what: backName(s.scene(pack.id)) }), sub: t('backHelp') });
    if (!now) {
      const wears = s.wears(pack).split('+'),
        names = pack.wear.filter(w => wears.includes(w.id)).map(w => w.name);
      return h(Offer, {
        foot: true,
        title: t('wearsNow', { what: names.join(', ') }),
        sub: t(s.settings.unlocked ? 'pickHelp' : 'tryHelp'),
      });
    }
    const { x, type } = now,
      trip = type === 'backs',
      name = trip ? backName(x) : x.name;
    return h(
      Offer,
      { foot: true, title: name, sub: x.reward ? t('sealed') : trip ? `${rarity(x)}. ${t('backTrip')}` : about(x) },
      h(
        'button',
        {
          type: 'button',
          onClick: () => {
            trying.now = null;
            s.tell();
          },
        },
        t(trip ? 'backStop' : 'tryStop'),
      ),
      x.reward
        ? h(
            'button',
            {
              type: 'button',
              className: 'pxm-go',
              onClick: () => {
                trying.now = null;
                s.show(pack.id, 'about');
              },
            },
            t('sealedGo'),
          )
        : h(Buy, {
            n: s.priceOf(x),
            name,
            onBuy: () => {
              if (!(trip ? s.travel(x.id) : s.buy(pack.id, type, x.id))) return;
              trying.now = null;
              if (trip) s.back(pack.id, x.id);
              else if (type === 'colours') s.colour(pack.id, x.id);
              else s.putOn(pack.id, x.id);
              act(pack, 'party');
              s.tell();
            },
          }),
    );
  }
  return { Care, Finds, Looks, Till };
}
