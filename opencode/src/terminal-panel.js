/* The panel in the terminal: a window of OpenCode's own with the mascot on its stage, and care, outfits, finds and settings.
   With real pictures (pixels.js) it looks like the one of the app: a wide stage, portraits, headings in pixel letters, and
   cards that show what is on them. In blocks, or in a small window, the stage stands beside words. For the mouse as well as for the keys: arrows or Tab, Enter, and 1 to 6 for the pages. */
import { BoxRenderable, ScrollBoxRenderable, TextRenderable } from '@opentui/core';
import { createSheet } from './blocks.js';
import { stamp } from './cut.js';
import { painter, rgba } from './paint.js';
import { createButtons } from './terminal-button.js';
import { LINKS, TIPS } from '../../plugin/src/tips.js';
import { say as t } from '../../plugin/src/words.js';
const AWAY = 'Nobody is out, and nothing runs. /mascots brings you back here.';

const PAGES = [
    ['care', 'Care'],
    ['looks', 'Outfits'],
    ['finds', 'Finds'],
    ['album', 'Album'], // where there is a book of moments
    ['settings', 'Settings'],
    ['about', t('about')],
  ],
  RACKS = ['head', 'neck', 'hand', 'full', 'colours', 'backs'],
  KINDS = [
    ['games', 'Games'],
    ['cosy', 'Cosy'],
    ['pranks', 'Pranks'],
    ['yours', 'Your own'],
  ],
  /* the same groups in the same order as everywhere (docs/panel.md) */
  GROUPS = ['who', 'where', 'does', 'sound', 'progress', 'app'],
  BLOCKS = [
    ['auto', 'Automatic'],
    ['fine', 'Fine blocks'],
    ['plain', 'Plain blocks'],
  ],
  WHAT = { pictures: 'real pictures', fine: 'fine blocks', plain: 'plain blocks' },
  CREW = 9, // how wide each of them is under the letter
  STAGE = 40, // how wide the stage is beside words
  LOW = 7, // so far from the bottom they stand, in drawn pixels
  WHITE = 0xffffffff,
  INK = 0xff2b1317,
  GOLD = 0xff4dc0ff,
  RED = 0xff4a4ae5;

/* what is different from terminal to terminal: this is OpenCode's, and pi/src/pi.js has its own */
const HOST = {
  places: [
    ['box', 'Message box'],
    ['sidebar', 'Sidebar'],
    ['chat', 'Your messages'],
    ['ceiling', 'Under the tabs'],
  ],
  placesHelp: 'Those who fly go to your messages, and those who can hang go under the tabs. The others stay where you put them.',
  updates: 'OpenCode looks once a day by itself. This is only about whether they tell you.',
  newest: 'There is no newer one that OpenCode knows of.',
  cross: false, // the window it is in has one
  quick: 'Snacks in the sidebar', // the setting for that, or nothing
};
const MARKS = { best: '♥', friends: '+', rivals: '×' };
const PUTS = { wear: 'put', colours: 'colour', backs: 'back' }; // what is asked for once it is theirs
const STOPS = { foods: 'Not now', backs: t('backStop') };
export function createPanel({
  ctx,
  player,
  stage,
  pixels,
  look: drawnAs,
  own,
  setOwn,
  update,
  notes,
  open: visit,
  slides = () => null,
  host = HOST,
}) {
  const { renderer } = ctx,
    sheet = createSheet(player),
    actor = player.createActor(player.packs.map(player.reuse)),
    see = { tab: 'care', pet: '', rack: 'head', kind: '', finds: 'secrets', group: 'who', trying: null, cue: null, sure: '' };
  let open = false,
    root = null,
    crowd = null, // everybody, where they stand under the stage
    top = null, // who is here, and the pages
    over = null, // the pages, over everything where the stage stands on the left: beside it the six of them have no room
    body = null, // what scrolls
    foot = null, // what something costs
    frame = '', // how these stand. They stay while only what is in them changes
    canvas = null,
    menu = null,
    menuAt = 0,
    drawn = '',
    shown = null, // the picture on the stage
    items = [], // what can be pressed, from the top to the bottom
    land = null,
    p = null,
    rich = false; // whether this window has pictures
  const made = new Map(); // the pictures in it, cut for the screen
  /* which picture of the album is looked at, and which were new when they came up: they still say so */
  let shot = '';
  const unseen = new Set(),
    pagesNow = () => PAGES.filter(([id]) => id !== 'album' || slides());

  const ask = (...a) => {
      player.ask(stage.store, ...a);
      menuAt = 0;
    },
    look = change => Object.assign(see, change),
    act = (what, opts) => look({ cue: [(see.cue?.[0] || 0) + 1, what, opts || {}] }),
    theme = () => ctx.theme.surface?.('dialog') || ctx.theme,
    buttons = createButtons(ctx, theme);

  /* ---- pieces ---- */
  const box = (children, more) => {
      const b = new BoxRenderable(renderer, { flexShrink: 0, ...more });
      for (const c of children) if (c) b.add(c);
      return b;
    },
    col = (children, more) => box(children, { flexDirection: 'column', ...more }),
    row = (children, more) => box(children, { flexDirection: 'row', flexWrap: 'wrap', columnGap: 1, rowGap: 1, ...more }),
    say = (content, { bold, dim, fg, ...more } = {}) =>
      new TextRenderable(renderer, {
        content: String(content),
        fg: fg || (dim ? theme().text.muted : theme().text.base),
        attributes: bold ? 1 : 0,
        wrapMode: 'word',
        flexShrink: 0,
        ...more,
      }),
    head = text => (rich ? pixelWords(text) : say(text, { bold: true })),
    section = (...children) => col(children, { marginBottom: 1 }),
    /* words under buttons */
    note = text => say(text, { dim: true, marginTop: 1 });
  /* ---- pictures ---- */
  const dark = () => ctx.themeMode !== 'light',
    int = c => {
      const [r, g, b] = c.toInts();
      return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
    },
    /* one drawn pixel of the design, which was made for cells 20 high */
    unit = () => pixels.cell()[1] / 20,
    half = n => Math.max(1, Math.round(n * 2) / 2),
    /* the colour something lies on */
    ground = b => {
      for (let up = b.parent; up; up = up.parent) if (up.backgroundColor?.toInts?.()[3] > 250) return int(up.backgroundColor);
      return int(theme().background.base);
    };
  const sheetOf = (w, h, colour) => {
    const [cw, ch] = pixels.cell(),
      on = { w: Math.round(w * cw), h: Math.round(h * ch) };
    on.px = new Uint32Array(on.w * on.h).fill(colour);
    return on;
  };
  const fill = (on, colour, x, y, w, h) => {
    [x, y, w, h] = [x, y, w, h].map(Math.round);
    for (let j = Math.max(0, y); j < Math.min(on.h, y + h); j++)
      on.px.fill(colour, j * on.w + x, j * on.w + Math.min(on.w, x + w));
  };
  /* w by h cells that show what paint(sheet) paints; key: what it is */
  const shows = (key, w, h, paint, more) => {
    const b = new BoxRenderable(renderer, {
      width: w,
      height: h,
      flexShrink: 0,
      renderAfter(buf) {
        const under = ground(b),
          id = `${key} ${w} ${h} ${under} ${pixels.cell()}`;
        if (!made.has(id)) {
          if (made.size > 300) made.clear();
          /* these are large */
          if (key.startsWith('shot')) for (const k of made.keys()) if (k.startsWith('shot')) made.delete(k);
          const on = sheetOf(w, h, under);
          paint(on);
          made.set(id, pixels.tiles(on.px, w, h));
        }
        pixels.show(buf, made.get(id), b.x, b.y);
      },
      ...more,
    });
    return b;
  };
  /* a still picture (pictures.js) in the middle of w by h cells; feet: it stands on their lower edge */
  const pic = (name, w, h, feet = true) =>
    shows(name, w, h, on => {
      const q = player.picture(player.packs, name);
      if (!q) return;
      const fit = Math.min(on.w / q.w, on.h / q.h, 3 * unit()),
        k = fit < 1 ? fit : Math.floor(fit * 2) / 2;
      stamp(on, q, (on.w - q.w * k) / 2, (on.h - q.h * k) / (feet ? 1 : 2), k, player.ink);
    });
  /* words in pixel letters, two rows high */
  /* more: something in red behind them */
  const pixelWords = (text, colour = dark() ? '#f2f2f2' : '#1c1c1c', line = 0, more = '') => {
    const q = player.picture(player.packs, `text ${colour} - ${text}`),
      red = more && player.picture(player.packs, `text #e54a4a - ${more}`),
      k = half(2 * unit()),
      from = (q.w + 3) * k;
    return shows(
      `words ${text} ${colour} ${line} ${more}`,
      Math.ceil((red ? from + red.w * k : q.w * k) / pixels.cell()[0]),
      2,
      on => {
        stamp(on, q, 0, 0, k, player.ink);
        if (red) stamp(on, red, from, 0, k, player.ink);
        if (line) fill(on, line, 0, on.h - 4 * unit(), q.w * k, 3 * unit());
      },
    );
  };
  const looksOf = x => `wear ${x.id} ${x.looks[0]} ${x.looks[1]}`;
  /* as many cards beside each other as there is room for, none smaller than that, and how wide each is */
  const across = least => {
    const room = Math.min(88, renderer.width - 2) - 4 - (beside() ? left() + 2 : 0);
    return Math.floor(room / Math.max(1, Math.floor(room / (least + 1)))) - 1;
  };
  /* a background as large as its place on a card, eight cells wide and four high */
  const viewOf = scene => {
    const [w, h] = pixels.cell(),
      k = half(unit());
    return `land ${scene} ${Math.floor((8 * w) / k)} ${Math.floor((4 * h) / k)} light`;
  };
  /* a card: a picture, and beside it what it is */
  const card = (key, name, run, { image, w = across(19), h = 4, wide = 9, gap = 0, feet, note, ...more }) =>
    press(key, name, run, {
      ...more,
      w,
      h,
      children: word => [
        pic(image, wide, h, feet),
        col([word, note && say(note, { dim: true })], {
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          justifyContent: 'center',
          paddingLeft: gap,
        }),
      ],
    });
  const press = (key, label, run, more) => {
    const b = buttons.press(key, label, run, more);
    items.push({ key, run, b });
    return b;
  };
  /* they are behind this window, so it goes away when there is something to see */
  const close = () => ctx.ui.dialog.clear(),
    show = (...a) => {
      ask(...a);
      close();
    },
    /* small tabs, which show something else: words with a line under the chosen one */
    kinds = (id, list, now, pick, more) =>
      row(
        list.map(([k, name]) =>
          press(`${id}-${k}`, name, () => pick(k), {
            on: k === now,
            dim: k !== now,
            plain: true,
            h: 2,
            children: word => [
              col([word, say((k === now ? '━' : ' ').repeat(name.length), { fg: theme().text.action.primary.selected })]),
            ],
          }),
        ),
        { columnGap: 2, rowGap: 0, ...more },
      ),
    /* one of a few answers: they are one bar */
    answers = (id, list, now, pick) =>
      row(
        list.map(([k, name]) => press(`${id}-${k}`, name, () => pick(k), { on: k === now })),
        { columnGap: 0, rowGap: 0 },
      ),
    bar = (part, wide) => {
      const n = Math.round(Math.min(1, part) * wide);
      return row(
        [say('━'.repeat(n), { fg: theme().text.action.secondary.base }), say('━'.repeat(wide - n), { fg: theme().text.faint })],
        { columnGap: 0, flexWrap: 'no-wrap' },
      );
    },
    coins = n => `${n} ${n === 1 ? 'coin' : 'coins'}`;

  /* ---- the pages ---- */
  const trying = () =>
      p?.foods && see.trying?.pet === p.id ? p[see.trying.type].find(x => x.id === see.trying.id && (x.price || x.sealed)) : null,
    tryOn = (type, x) => look({ trying: see.trying?.id === x.id ? null : { pet: p.id, type, id: x.id } });
  /* lines beside a picture, if there are pictures */
  const withPic = (image, ...lines) =>
    rich
      ? row([pic(image, 7, 3, false), col(lines, { flexGrow: 1, flexShrink: 1, flexBasis: 0, justifyContent: 'center' })], {
          flexWrap: 'no-wrap',
          columnGap: 2,
          marginBottom: 1,
        })
      : section(...lines);
  /* what it is on the left, and what can be picked on the right */
  const line = (name, ...more) =>
    row([say(name, { width: beside() ? 14 : 22 }), col(more, { flexGrow: 1, flexShrink: 1, flexBasis: 0 })], {
      flexWrap: 'no-wrap',
      marginBottom: 1,
    });
  /* the pinboard: a photo of everybody, and why whoever is chosen likes whom */
  const friends = () => {
    const { board } = menu,
      who =
        board.who.find(x => x.id === (see.friend?.[0] === p.id && see.friend[1])) ||
        board.who.find(x => x.id === p.id) ||
        board.who[0],
      [cw, ch] = pixels.cell(),
      room = Math.min(88, renderer.width - 2) - 4 - (beside() ? left() + 2 : 0),
      k = Math.max(1, Math.min(half(1.5 * unit()), Math.floor(((room * cw) / board.size[0]) * 2) / 2)),
      [w, h] = [Math.ceil((board.size[0] * k) / cw), Math.ceil((board.size[1] * k) / ch)],
      notes = section(
        say(who.name, { bold: true }),
        ...(who.notes.length ? [] : [say(who.alone, { dim: true })]),
        ...who.notes.map(n =>
          col([
            say(`${MARKS[n.tie]} ${n.name}: ${n.word}`, { fg: theme().text.action.secondary.base, marginTop: 1 }),
            col(
              n.why.map(x => say(x, { dim: true })),
              { paddingLeft: 2 },
            ),
          ]),
        ),
      );
    return [
      section(say(board.help, { dim: true })),
      section(
        row(
          board.who.map(x => press(`friend-${x.id}`, x.name, () => look({ friend: [p.id, x.id] }), { on: x === who })),
          { columnGap: 1, rowGap: 0 },
        ),
      ),
      ...(!rich
        ? [notes]
        : room >= w + 26
          ? [
              row([pic(board.name + who.id, w, h, false), col([notes], { flexGrow: 1, flexShrink: 1, flexBasis: 0 })], {
                flexWrap: 'no-wrap',
                columnGap: 2,
              }),
            ]
          : [pic(board.name + who.id, w, h, false), notes]),
    ];
  };
  const pages = {
    care() {
      const list = KINDS.filter(([k]) => menu.scenes.some(s => s[2] === k)),
        kind = list.some(([k]) => k === see.kind) ? see.kind : list[0]?.[0];
      return [
        section(
          head('Snacks'),
          row(
            p.foods.map(f => {
              const run = () => {
                  if (f.price) return tryOn('foods', f);
                  if (!f.left) return;
                  show('feed', p.id, f.id);
                },
                more = { dim: f.price || !f.left, on: see.trying?.id === f.id },
                note = f.price ? coins(f.price) : `×${f.left}`;
              return rich
                ? card(`food-${f.id}`, f.name, run, { ...more, image: `thing ${p.id} ${f.id}`, wide: 5, feet: false, note })
                : press(`food-${f.id}`, f.price ? `${f.name}, ${note}` : `${f.name} ${note}`, run, more);
            }),
          ),
          note('Finished answers earn more.'),
        ),
        section(
          head(`With ${p.name}`),
          row([
            press('fetch', 'Bring me something', () => show('fetch', p.id)),
            press('trick', 'Show a trick', () => show('trick', p.id)),
            ...p.acts.map(([id, name]) => press(`act-${id}`, name, () => show('act', p.id, id))),
            /* last, so nothing moves when it says something else */
            press('ball', t(menu.ball ? 'ballAway' : 'playBall'), () => show('ball', p.id)),
          ]),
          note(p.mood),
        ),
        list.length > 0 &&
          section(
            head('All together'),
            kinds('kind', list, kind, k => look({ kind: k })),
            row([], { height: 1 }),
            row(
              menu.scenes
                .filter(s => s[2] === kind)
                .map(([id, name]) => press(`scene-${id}`, name, () => show('scene', id, p.id))),
            ),
          ),
        slides() && keepNow(),
      ];
    },
    looks() {
      const racks = RACKS.filter(k => p[k]?.length || p.wear.some(x => x.rack === k)),
        rack = racks.includes(see.rack) ? see.rack : racks[0],
        type = p[rack] ? rack : 'wear',
        list = p[rack] || p.wear.filter(x => x.rack === rack);
      return [
        section(
          kinds(
            'rack',
            racks.map(k => [k, p.racks[k] || t(k)]),
            rack,
            k => look({ rack: k, trying: null }),
          ),
        ),
        section(
          row(
            list.map(x => {
              const run = () => {
                  if (x.price || x.sealed) return tryOn(type, x);
                  ask(PUTS[type], p.id, x.id);
                  look({ trying: null });
                },
                more = { dim: x.price || x.sealed, on: see.trying ? see.trying.id === x.id : x.on };
              return rich
                ? card(`${type}-${x.id}`, x.name, run, {
                    ...more,
                    image:
                      type === 'backs'
                        ? viewOf(x.scene)
                        : type === 'wear'
                          ? `wear ${p.id} ${x.alone} ${p.looks[1]}`
                          : `wear ${p.id} ${p.plain} ${x.id}`,
                    ...(type === 'backs' && { wide: 8, gap: 1 }),
                    w: across(22), // so a name fits on one line
                    note: x.sealed
                      ? t('sealedTip')
                      : x.price
                        ? coins(x.price)
                        : x.on
                          ? type === 'backs'
                            ? 'Here'
                            : 'Wears it'
                          : type === 'backs'
                            ? ''
                            : 'Yours',
                  })
                : press(
                    `${type}-${x.id}`,
                    x.price || x.sealed ? `${x.name}, ${x.sealed ? t('sealed') : coins(x.price)}` : x.name,
                    run,
                    more,
                  );
            }),
          ),
        ),
        say(rack === 'backs' ? t('backHelp') : 'Pick something to try it on. You pay only to keep it.', { dim: true }),
      ];
    },
    finds() {
      const found = p.secrets.filter(x => x.found).length,
        got = p.badges.filter(x => x.got).length,
        kind = see.finds === 'board' && !menu.board ? 'secrets' : see.finds;
      return [
        section(
          kinds(
            'finds',
            [
              ['secrets', `Secrets ${found}/${p.secrets.length}`],
              ['badges', `Achievements ${got}/${p.badges.length}`],
              ...(menu.board ? [['board', menu.board.title]] : []),
            ],
            kind,
            k => look({ finds: k }),
          ),
        ),
        ...(kind === 'board'
          ? friends()
          : kind === 'secrets'
            ? [...p.secrets]
                .sort((a, b) => !!b.found - !!a.found || (a.level || 0) - (b.level || 0))
                .map(x =>
                  x.found
                    ? withPic(
                        x.drawn ? `play ${p.id} ${x.id} ${x.wear}` : `wear ${p.id} ${x.wear} ${p.looks[1]}`,
                        row([
                          say(x.name, { bold: true }),
                          !x.always && press(`secret-${x.id}`, 'Play', () => show('secret', p.id, x.id)),
                          press(
                            `mute-${x.id}`,
                            x.off ? 'By itself: off' : 'By itself: on ',
                            () => ask('mute', p.id, x.id, !x.off),
                            {
                              dim: true,
                              plain: true,
                            },
                          ),
                        ]),
                        say(x.hint, { dim: true }),
                      )
                    : say(`?  ${x.hint}${x.level ? `, from level ${x.level}` : ''}`, { dim: true }),
                )
            : [...p.badges]
                .sort((a, b) => !!b.got - !!a.got || b.n / b.of - a.n / a.of)
                .map(a => {
                  const far = a.done || a.of < 2 ? '' : ` (${a.n} of ${a.of})`;
                  return rich
                    ? withPic(
                        `badge ${p.id} ${a.id} ${a.metal || 'none'}`,
                        say(a.name, { bold: a.got }),
                        say(a.how + far, { dim: true }),
                      )
                    : say(`${a.got ? '✓' : '·'}  ${a.name}: ${a.how}${far}`, { dim: !a.got });
                })),
      ];
    },
    /* one picture after the other, the newest first. Everything keeps its place from one to the next */
    album() {
      const s = slides(),
        l = s.list,
        at = Math.max(
          0,
          l.findIndex(x => x.id === shot),
        ),
        m = l[at];
      if (!m)
        return [
          section(head(t('book')), say(t('book_empty')), say('Now and then one of them takes a picture.', { dim: true })),
          keepNow(),
          s.says && say(s.says),
        ];
      const go = to => {
          shot = l[to].id;
          look({ sure: '' });
        },
        room = Math.min(88, renderer.width - 2) - 5 - (beside() ? left() + 2 : 0),
        side = room >= 60 || !rich, // the words stand beside it
        w = side ? Math.min(room - 28, Math.max(45, Math.round(room * 0.56))) : room,
        h = Math.max(8, Math.min(22, high() - (rich && !beside() ? tall() + 7 : 4) - (side ? 0 : 7))),
        q = s.picture(m.id),
        others = l.filter(x => x.news && x.id !== m.id).length;
      shot = m.id;
      if (q && m.news) {
        unseen.add(m.id);
        s.seen(m.id);
      }
      const day = new Date(m.at),
        two = n => String(n).padStart(2, '0'),
        away = (key, name, to) => press(key, name, () => l[to] && go(to), { dim: !l[to] });
      const about = [
          say(m.name, { bold: true }),
          say(
            `${day.toLocaleDateString('en-GB', { weekday: 'long' })}, ${two(day.getDate())}/${two(day.getMonth() + 1)}/${day.getFullYear()}`,
            { dim: true },
          ),
          say(unseen.has(m.id) ? t('book_new') : ' ', { fg: rgba(RED), bold: true }),
        ],
        way = [away('older', '‹ Older', at + 1), away('newer', 'Newer ›', at - 1)],
        does = [
          m.waits && press('yes', t('keepIn'), () => s.settle(m.id, true), { main: true }),
          press('save', 'Save', () => s.save(m.id, false)),
          press('film', 'Save film', () => s.save(m.id, true)),
          press(
            'toss',
            see.sure === 'toss' ? 'Really?' : 'Discard', // as long as each other, so it stays under the pointer
            () => {
              if (see.sure !== 'toss') return look({ sure: 'toss' });
              s.settle(m.id, false);
              shot = (l[at + 1] || l[at - 1])?.id || '';
              return look({ sure: '' });
            },
            { main: see.sure === 'toss' },
          ),
        ],
        end = [
          say(`${at + 1} of ${l.length}${others ? `, ${others} ${others < 2 ? 'other is' : 'others are'} new` : ''}`, {
            dim: true,
            marginTop: 1,
          }),
          s.says && (!s.about || s.about === m.id) && say(s.says, { marginTop: side ? 1 : 0 }),
        ];
      /* nothing below or beside it moves when another one is larger or smaller */
      const frame = box([q ? printOf(q, m.id, w, h) : say(q === null ? t('makes') : t('book_none'), { dim: true })], {
        width: w,
        height: h,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      });
      return [
        side
          ? row(
              [
                frame,
                col([...about, row(way, { marginTop: 1, marginBottom: 1 }), row(does), ...end], {
                  flexGrow: 1,
                  flexShrink: 1,
                  flexBasis: 0,
                }),
              ],
              { flexWrap: 'no-wrap', columnGap: 2 },
            )
          : col([
              frame,
              row(about, { columnGap: 2, rowGap: 0, marginTop: 1, marginBottom: 1 }),
              row([...way, ...does], { rowGap: 0 }),
              ...end,
            ]),
      ];
    },
    settings() {
      const v = menu.settings,
        set = (k, x) => ask('set', { [k]: x }),
        pick = (k, name, wordOf = x => t(`${k}_${x}`), help) =>
          line(
            name,
            answers(
              k,
              menu.choices[k].map(x => [x, wordOf(x)]),
              v[k],
              x => set(k, x),
            ),
            help && say(help, { dim: true }),
          ),
        minutes = x => (x ? t('min', { n: x }) : t('never')),
        many = (k, name, help) =>
          line(
            name,
            answers(
              k,
              Array.from({ length: menu.most[k] + 1 }, (_, i) => [i, String(i)]),
              v[k],
              x => set(k, x),
            ),
            help && say(help, { dim: true }),
          ),
        box = (key, on, name, run, more) => press(key, `${on ? '[x]' : '[ ]'} ${name}`, run, { plain: true, ...more }),
        /* begins where the names of the others do */
        first = { children: word => [word] },
        tick = (k, name) => box(k, v[k], name, () => set(k, !v[k]), first),
        met = menu.all.map(id => menu.pets.find(x => x.id === id) || menu.others.find(x => x.id === id && x.met)).filter(Boolean),
        sure = met.find(x => x.id === see.sure);
      if (!v.on) return [section(tick('on', t('on')), say(AWAY, { dim: true }))];
      const groups = {
        who: () => [
          section(tick('on', t('on')), say(t('onHelp'), { dim: true })),
          section(
            head(t('sWho')),
            say(t('whoHelp'), { dim: true, marginBottom: 1 }),
            row([
              ...menu.all.map(id => {
                const here = menu.pets.find(x => x.id === id),
                  x = here || menu.others.find(q => q.id === id),
                  free = here || x.met || v.unlocked,
                  cost = menu.roomPrice ? coins(menu.roomPrice) : 'can move in';
                const run = () => {
                  if (!free) ask('choose', id);
                  else if (!here) set('pets', [...v.pets, id]);
                  else if (menu.pets.length < 2)
                    set('on', false); // the last one out switches the light off
                  else
                    set(
                      'pets',
                      v.pets.filter(y => y !== id),
                    );
                };
                const more = here ? { on: true } : { dim: true };
                return rich
                  ? card(`who-${id}`, x.name, run, { ...more, image: looksOf(x), note: here ? 'Here' : free ? 'Out' : cost })
                  : press(`who-${id}`, free ? x.name : `${x.name}, ${cost}`, run, more);
              }),
            ]),
          ),
          line(
            t('size'),
            answers(
              'size',
              [drawnAs() === 'pictures' && ['tiny', 'Tiny'], ['small', 'Small'], ['large', 'Large']].filter(Boolean),
              own().size,
              k => setOwn({ size: k, large: k === 'large' }),
            ),
          ),
          section(tick('season', t('season'))),
        ],
        where: () => [
          line(
            t('places'),
            col(
              host.places.map(([id, name]) =>
                box(`at-${id}`, v.places.includes(id), name, () => {
                  const l = v.places.includes(id) ? v.places.filter(x => x !== id) : [...v.places, id];
                  if (l.length) set('places', l); // they need one
                }),
              ),
            ),
            note(host.placesHelp),
          ),
          pick('wander', t('wander')),
          pick('side', t('side'), undefined, t('sideHelp')),
          line(t('forget'), row([press('home', t('forgetDo'), () => ask('home'))]), say(t('forgetHelp'), { dim: true })),
        ],
        does: () => [
          pick('surprises', t('surprisesOften')),
          many('things', t('things'), t('thingsHelp')),
          pick('tidy', t('tidy'), minutes),
          pick('sleep', t('sleep'), minutes),
          section(
            tick('hunger', t('hunger')),
            tick('wishes', t('wishes')),
            tick('bubbles', t('bubbles')),
            tick('eyes', t('eyes')),
            tick('company', t('company')),
            slides() && tick('photos', t('photos')),
          ),
          slides() && v.photos && pick('keeping', t('keeping')),
          many('helpers', t('helpers')),
        ],
        sound: () => [pick('quiet', t('quiet')), say('There is no sound in the terminal.', { dim: true })],
        progress: () => [
          tick('snail', t('snail')),
          say(menu.snail, { dim: true }),
          section(tick('unlocked', t('unlocked')), tick('snacks', t('earn'))),
          line(
            t('sAgain'),
            ...(see.sure
              ? [
                  say(sure ? t('againSure', { name: sure.name }) : t('againSureAll'), { marginBottom: 1 }),
                  row([
                    press('no', t('againNo'), () => look({ sure: '' })),
                    press(
                      'yes',
                      t('againYes'),
                      () => (ask('restart', sure ? sure.id : undefined), look({ sure: '', tab: 'care' })),
                      { main: true },
                    ),
                  ]),
                ]
              : [
                  row([
                    ...met.map(x => press(`over-${x.id}`, x.name, () => look({ sure: x.id }))),
                    press('over-all', t('againAll'), () => look({ sure: 'all' })),
                  ]),
                  note(t('againHelp')),
                ]),
          ),
        ],
        app: () => [
          menu.looks && section(tick('updates', t('updates')), say(host.updates, { dim: true })),
          line(
            'Drawn as',
            answers('blocks', BLOCKS, own().blocks, k => setOwn({ blocks: k })),
            say(
              own().blocks === 'auto'
                ? `In this terminal that is ${WHAT[drawnAs()]}.`
                : own().blocks === 'fine'
                  ? 'Do you see empty boxes instead of a mascot? Then the font has no fine blocks yet.'
                  : 'They look the same in every font.',
              { dim: true },
            ),
          ),
          host.quick && section(box('quick', own().quick, host.quick, () => setOwn({ quick: !own().quick }), first)),
          line(t('reset'), row([press('reset', t('resetDo'), () => ask('reset'))]), say(t('resetHelp'), { dim: true })),
        ],
      };
      return groups[see.group]();
    },
    /* a letter from everybody with the ways to leave a tip, which version runs, whose they are, and where to read more */
    about() {
      return [
        section(
          head(t('letterTo')),
          say(t('letter'), { marginTop: rich ? 0 : 1 }),
          rich
            ? row(
                menu.crew.map(x => col([pic(looksOf(x), CREW, 3), say(x.name)], { width: CREW, alignItems: 'center' })),
                { marginTop: 1, columnGap: 1 },
              )
            : say(menu.crew.map(x => x.name).join(', '), { bold: true, marginTop: 1 }),
          row(
            TIPS.map(x => press(`tip-${x.id}`, x.name, () => visit(x.url), { main: true })),
            { marginTop: 1 },
          ),
          say(t(menu.tipped ? 'tipThanks' : 'tipAsk'), { marginTop: 1 }),
          !menu.tipped && press('left-a-tip', t('tipped'), () => show('thank')),
        ),
        menu.version &&
          line(
            t('version', { v: menu.version }),
            menu.newer ? row([say(t('newerNew')), again('app-update')]) : !panel.told && say(host.newest, { dim: true }),
            panel.told && say(panel.told, { dim: true }),
          ),
        line(
          t('sCredits'),
          say(
            'Salty is a fan-made mascot based on Basalt, Moby on the DeepSeek whale, Brick on Claude, Nimbo on ChatGPT, Nook on the OpenCode logo, Mop on Llama and Ollama, and Noodle on ComfyUI. Not affiliated with any of them.',
            { dim: true },
          ),
        ),
        row(LINKS.map(([k, url]) => press(`link-${k}`, t(k), () => visit(url)))),
      ];
    },
  };
  /* the last ten seconds, and there it is in the album */
  const keepNow = () =>
    section(
      row([
        press('keep-now', t('keepNow'), () => {
          look({ tab: 'album', sure: '' });
          slides()
            .take()
            .then(id => {
              if (id) shot = id;
            });
        }),
      ]),
      note(t('keepNowHelp')),
    );
  /* a picture of the album: with its paper round it, or, in blocks, only who is on it */
  const printOf = (q, id, w, h) => {
    if (rich) {
      const [cw, ch] = pixels.cell(),
        fit = Math.min(((w - 2) * cw) / q.w, (h * ch) / q.h),
        k = Math.max(1, Math.floor(fit)),
        size = Math.min(1, fit); // of the smallest one, where not even that has room
      return shows(`shot ${id} ${k}`, w, h, on => {
        const print = q.print(k);
        stamp(on, print, (on.w - print.w * size) / 2, (on.h - print.h * size) / 2, size, player.ink);
      });
    }
    const pic = q.scene(w * 2, h * 4),
      wide = Math.ceil(pic.w / 2),
      high = Math.ceil(pic.h / 4),
      b = new BoxRenderable(renderer, {
        width: wide,
        height: high,
        flexShrink: 0,
        renderAfter(buf) {
          sheet.clear(wide, high, [2, 4]);
          sheet.stamp(pic, 0, 0);
          sheet.show(painter(buf, b.x, b.y)[0], () => {}, INK, drawnAs() === 'fine');
        },
      });
    return b;
  };
  const first = () => [
    section(
      (!rich || beside()) && head('Who moves in first?'),
      say('The others follow later, once you know each other better.', { dim: true, marginTop: rich ? 1 : 0 }),
    ),
    rich &&
      row(
        menu.others.map(x =>
          card(`in-${x.id}`, x.name, () => ask('choose', x.id), { image: looksOf(x), w: across(38), h: 4, note: x.about }),
        ),
      ),
    ...(rich ? [] : menu.others).map(x =>
      row(
        [
          press(`in-${x.id}`, x.name.padEnd(7), () => ask('choose', x.id), { on: see.pet === x.id }),
          say(x.about, { dim: true, flexGrow: 1, flexShrink: 1, flexBasis: 0 }),
        ],
        { flexWrap: 'no-wrap', marginBottom: 1 },
      ),
    ),
  ];
  const offer = x =>
    row(
      [
        say(`${x.name}. ${x.about}`, { bold: true, flexShrink: 1 }),
        row(
          [
            press('not-now', STOPS[see.trying.type] || 'Take off', () => look({ trying: null })),
            x.sealed
              ? press('letter', t('sealedGo'), () => look({ tab: 'about', trying: null, sure: '' }), { main: true })
              : x.price > menu.coins
                ? say(`${coins(x.price - menu.coins)} short`, { dim: true })
                : press(
                    'buy',
                    `Buy for ${coins(x.price)}`,
                    () => {
                      const { type } = see.trying;
                      ask('buy', p.id, type, x.id);
                      if (type !== 'foods') ask(PUTS[type], p.id, x.id);
                      look({ trying: null });
                      if (type !== 'foods') act('party');
                    },
                    { main: true },
                  ),
          ],
          { flexShrink: 0 },
        ),
      ],
      { marginTop: 1 },
    );

  /* ---- the window ---- */
  /* in a low window with pictures the stage stands on the left, with everybody under it, so the list has all of the height */
  const beside = () => rich && renderer.width >= 76 && renderer.height < 40,
    left = () => (renderer.width < 90 ? 26 : 28),
    big = () => rich && renderer.width >= 70, // the names of the pages in pixels: six of them need that much
    face = () => Math.floor(left() / 4), // four portraits beside each other
    faces = () => Math.ceil(((menu?.pets.length || 0) + (menu?.others.length && p ? 1 : 0)) / 4);
  const high = () => Math.max(12, Math.min(rich ? 38 : 26, renderer.height - 6)),
    tall = () => (high() > 24 ? 10 : 7), // the wide stage
    wide = () => renderer.width >= 84;
  const empty = b => {
    for (const c of b.getChildren()) c.destroyRecursively();
  };
  const build = () => {
    const now = `${rich} ${wide()} ${!rich && see.tab === 'album'} ${high()} ${renderer.width} ${beside() && faces()}`,
      page = `${see.tab} ${see.tab === 'settings' && see.group} ${see.pet}`;
    if (now !== frame) {
      frame = now;
      empty(root);
      setUp();
    } else [crowd, over, top, body.content, foot].forEach(b => b && empty(b));
    /* a list stays where it was when something in it was clicked, and another page starts at its top */
    if (see.page !== page) body.scrollTop = 0;
    see.page = page;
    items = [];
    const x = trying();
    /* everybody beside each other, and what brings in more */
    const room = Math.min(10, Math.floor((Math.min(88, renderer.width - 2) - 8) / (menu?.pets.length || 1)) - 1);
    const portraits = w => [
      ...menu.pets.map(q =>
        press(`pet-${q.id}`, q.name, () => look({ pet: q.id, trying: null }), {
          on: q.id === p.id,
          plain: q.id !== p.id,
          w,
          h: 3,
          children: () => [pic(looksOf(q), w, 3)],
        }),
      ),
      menu.others.length > 0 &&
        menu.settings.on &&
        press('more', '+', () => look({ tab: 'settings', group: 'who', trying: null }), { plain: true, w, h: 3 }),
    ];
    if (crowd && p) for (const c of portraits(face())) if (c) crowd.add(c);
    const names = () =>
      row(
        (menu.settings.on ? pagesNow() : [])
          .map(([id, name], i) => {
            const on = see.tab === id,
              news = id === 'album' && slides().news,
              red = news && say(news, { fg: rgba(RED), bold: true }),
              colour = on ? (dark() ? '#ffffff' : '#111111') : dark() ? '#a0a0a0' : '#6a6a6a';
            return press(`tab-${id}`, rich ? name : `${i + 1} ${name}`, () => look({ tab: id, trying: null, sure: '' }), {
              on,
              plain: true,
              ...(big()
                ? {
                    h: 2,
                    children: () => [pixelWords(name, colour, on && int(theme().text.action.primary.selected), news || '')],
                  }
                : red
                  ? { children: word => [say(' '), word, red, say(' ')] }
                  : {}),
            });
          })
          .concat(crowd && renderer.width >= 90 && !host.cross ? [col([], { flexGrow: 1 }), press('close', '×', close)] : []),
        big()
          ? { marginBottom: 1, columnGap: renderer.width < 80 ? 1 : 2, marginTop: crowd ? 0 : 1, flexWrap: 'no-wrap' }
          : { marginTop: 1, marginBottom: 1 },
      );
    if (over && p) over.add(names());
    const pagesBar = p && [
      rich &&
        !crowd &&
        row([...portraits(room), col([], { flexGrow: 1 }), press('close', 'Close', close)], { alignItems: 'center' }),
      !rich &&
        menu.pets.length > 1 &&
        answers(
          'pet',
          menu.pets.map(q => [q.id, q.name]),
          p.id,
          id => look({ pet: id, trying: null }),
        ),
      !crowd && names(),
      /* stays in reach while a long group scrolls under it */
      p.foods &&
        menu.settings.on &&
        see.tab === 'settings' &&
        kinds(
          'group',
          GROUPS.map(k => [k, t(`group_${k}`)]),
          see.group,
          k => look({ group: k, sure: '' }),
          { marginBottom: 1 },
        ),
    ];
    for (const c of !menu ? [say('One moment')] : !p ? first() : p.foods ? pages[menu.settings.on ? see.tab : 'settings']() : [])
      if (c) body.add(c);
    for (const c of [
      p && menu.newer && !menu.newer.hid && fresh(),
      p && panel.told && see.tab !== 'about' && say(panel.told, { marginBottom: 1 }),
      !canvas && p && say(`${p.name}, level ${p.level || 1}, ${coins(menu.coins)}`, { bold: true }),
      ...(pagesBar || []),
    ])
      if (c) top.add(c);
    if (x) foot.add(offer(x));
  };
  const again = key =>
    press(key, panel.updating ? 'One moment' : t('update'), () => update(), { main: !panel.updating, dim: panel.updating });
  /* there is a newer version. On every page until you close it, and then still under About */
  const fresh = () =>
    row(
      [
        say(t('newerNew'), { bold: true }),
        again('update'),
        press('notes', t('whatsNew'), notes),
        press('hide', '×', () => ask('dismiss')),
      ],
      { marginBottom: 1, marginTop: rich && !crowd ? 1 : 0 },
    );
  const setUp = () => {
    const by = beside();
    canvas =
      rich || (wide() && see.tab !== 'album') // a picture in blocks needs all of the room
        ? new BoxRenderable(renderer, {
            width: by ? left() : rich ? '100%' : STAGE,
            height: by ? high() - 3 - 3 * faces() : rich ? tall() : high(),
            flexShrink: 0,
            renderAfter: buf => (rich ? paintWide(buf) : paint(buf)),
            onMouseUp(e) {
              e.stopPropagation();
              if (p) (actor.tap(), ask('hello', p.id));
            },
          })
        : null;
    crowd = by ? row([], { rowGap: 0, columnGap: 0, alignItems: 'center', width: left() }) : null;
    over = by ? col([], { height: 3, flexShrink: 0 }) : null;
    top = col([]);
    foot = col([]);
    body = new ScrollBoxRenderable(renderer, {
      flexGrow: 1,
      flexShrink: 1,
      scrollY: true,
      contentOptions: { flexDirection: 'column', paddingRight: 1 },
    });
    const h = high() - (by ? 3 : 0);
    if (over) root.add(over);
    root.add(
      rich && !by
        ? col([canvas, top, body, foot], { height: h })
        : row([by ? col([canvas, crowd]) : canvas, col([top, body, foot], { flexGrow: 1, flexShrink: 1, height: h })], {
            flexWrap: 'no-wrap',
            columnGap: 2,
            height: h,
          }),
    );
  };
  const sceneNow = () => trying()?.scene || p?.scene || 'meadow';
  const landOf = (w, h) => {
    const way = `${sceneNow()} ${w} ${h} ${dark()} ${new Date().getMonth()}`;
    if (land?.way !== way) land = { way, pic: player.landscape(sceneNow(), w, h, dark(), new Date()) };
    return land.pic;
  };
  /* the stage beside words, in blocks */
  const paint = buf => {
    const w = STAGE,
      h = high();
    sheet.clear(w, h, [2, 4]);
    sheet.stamp(landOf(w * 2, h * 4), 0, 0);
    if (shown) {
      const { pack, px } = shown;
      sheet.stamp({ w: pack.W, px }, w - pack.feet.x, h * 4 - LOW - pack.feet.y);
    }
    const [cell, text] = painter(buf, canvas.x, canvas.y);
    sheet.show(cell, text, INK, drawnAs() === 'fine');
    if (p) {
      text(1, 1, ` ${p.name} `, WHITE, INK, true);
      text(1, 2, ` Level ${p.level || 1} ${'▰'.repeat(Math.round((p.part || 0) * 6)).padEnd(6, '▱')} `, WHITE, INK);
      const c = ` ${coins(menu.coins)} `;
      text(w - c.length - 1, 1, c, GOLD, INK, true);
    }
  };
  /* the wide one, as a picture: the landscape and the words on it stay, and the mascot moves in front */
  let scenery = null;
  const paintWide = buf => {
    const [w, h] = [canvas.width, canvas.height],
      u = unit(),
      k = Math.max(1, Math.min(Math.round(3.4 * u), Math.floor((h * pixels.cell()[1]) / 55))), // a tall hat has to fit
      key = `${sceneNow()} ${w} ${h} ${pixels.cell()} ${dark()} ${p && [p.name, p.level, p.part, menu.coins]}`;
    if (scenery?.key !== key) {
      const on = sheetOf(w, h, INK),
        [a, b] = [Math.ceil(on.w / k), Math.ceil(on.h / k)],
        words = (text, colour, x, y, size) => {
          const q = player.picture(player.packs, `text ${colour} #14122b ${text}`);
          if (x < 0) x += on.w - q.w * size;
          stamp(on, q, x, y, size, player.ink);
          return q.w * size;
        };
      stamp(on, landOf(a, b), 0, on.h - b * k, k, player.ink);
      if (p) {
        const wide = 108 * u;
        words(p.name, '#ffffff', 12 * u, 4 * u, half(2.5 * u));
        fill(on, INK, 12 * u, 48 * u, wide, 8 * u);
        fill(on, GOLD, 12 * u, 48 * u, wide * Math.min(1, p.part || 0), 6 * u);
        /* on a dark plate, for a background can be busy right here */
        const level = `Level ${p.level || 1}`,
          q = player.picture(player.packs, `text #ffffff #14122b ${level}`),
          size = half(1.5 * u);
        fill(on, INK, 12 * u, 60 * u, q.w * size + 8 * u, q.h * size + 4 * u);
        words(level, '#ffffff', 16 * u, 62 * u, size);
        const s = half(2 * u),
          c = player.picture(player.packs, 'coin'),
          m = player.picture(player.packs, `text #ffd34d #14122b ${menu.coins}`),
          [mw, mh] = [m.w * s, Math.max(m.h, c.h) * s],
          left = on.w - 18 * u - mw - c.w * s;
        fill(on, INK, left - 4 * u, 7 * u, on.w - 4 * u - left, mh + 6 * u);
        words(String(menu.coins), '#ffd34d', -12 * u, 8 * u, s);
        stamp(on, c, left, 12 * u, s, player.ink);
      } else if (!beside()) words('Who moves in first?', '#ffffff', 12 * u, 4 * u, half(2.5 * u));
      scenery = { key, on };
    }
    const { on } = scenery,
      now = { ...on, px: on.px.slice() };
    if (shown) {
      const { pack, px } = shown;
      stamp(now, { w: pack.W, h: pack.H, px }, on.w / 2 - pack.feet.x * k, on.h - (LOW + pack.feet.y) * k, k, player.ink);
    }
    /* parts would leave a thin line between them where a cell is not whole pixels wide */
    const part = Number.isInteger(pixels.cell()[0]) ? 12 : w;
    pixels.show(buf, pixels.tiles(now.px, w, h, part), canvas.x, canvas.y);
  };
  const keys = k => {
    if (!open || k.eventType === 'release') return;
    const at = items.findIndex(x => x.key === buttons.at),
      page = pagesNow()[+k.name - 1];
    if (page && p) ((buttons.at = ''), look({ tab: page[0], trying: null, sure: '' }));
    else if (['down', 'right', 'tab', 'up', 'left'].includes(k.name) && items.length) {
      const back = k.name === 'up' || k.name === 'left' || (k.name === 'tab' && k.shift),
        next = items[at < 0 ? (back ? items.length - 1 : 0) : (at + (back ? -1 : 1) + items.length) % items.length];
      buttons.at = next.key;
      drawn = '';
      const { b } = next;
      /* it comes into view */
      if (b.y < body.y && b.parent && inside(b)) body.scrollTop -= body.y - b.y;
      else if (b.y >= body.y + body.height && inside(b)) body.scrollTop += b.y - body.y - body.height + 1;
    } else if ((k.name === 'return' || k.name === 'space') && at >= 0) items[at].run();
    else return;
    k.preventDefault();
  };
  const inside = b => {
    for (let up = b.parent; up; up = up.parent) if (up === body) return true;
    return false;
  };

  const panel = {
    get open() {
      return open;
    },
    updating: false, // while OpenCode installs a newer version
    told: '', // how that went: a message of OpenCode lies behind the panel
    show(tab, pet) {
      if (tab) look({ tab: pagesNow().some(([id]) => id === tab) ? tab : 'care' });
      if (pet) look({ pet });
      buttons.at = '';
      look({ trying: null, sure: '' });
      menuAt = 0;
      drawn = '';
      if (open) return;
      open = true;
      frame = '';
      buttons.forget();
      ctx.ui.dialog.show(
        () =>
          (root = new BoxRenderable(renderer, {
            flexDirection: 'column',
            paddingLeft: 2,
            paddingRight: 1,
            paddingBottom: 1,
            height: high() + 1,
          })),
        () => {
          open = false;
          root = null;
          renderer.keyInput.off('keypress', keys);
        },
      );
      ctx.ui.dialog.set({ size: 'large', centered: true });
      renderer.keyInput.on('keypress', keys);
    },
    /* whether something moves */
    beat() {
      if (!open || !root || root.isDestroyed || !stage.store?.world) return false;
      const t = performance.now();
      if (t - menuAt > 400) {
        menuAt = t;
        menu = player.menuOf(stage.store, see.pet);
        p = menu.pets.find(x => x.id === see.pet) || menu.pets[0] || null;
        if (p) see.pet = p.id;
      }
      const { cue, page, ...rest } = see,
        looks = JSON.stringify([
          menu,
          own(),
          drawnAs(),
          rest,
          panel.updating,
          panel.told,
          slides()?.mark,
          shot,
          renderer.width,
          renderer.height,
          ctx.themeMode,
        ]);
      /* not between pressing and letting go, or the click would go to a button that is no more */
      if (looks !== drawn && t - buttons.down > 600) {
        rich = drawnAs() === 'pictures' && renderer.width >= 60 && renderer.height >= (renderer.width < 76 ? 26 : 20);
        root.height = high() + 1;
        build();
        drawn = looks;
      }
      if (!canvas) return false;
      const x = trying(),
        who = p || menu.others[0];
      actor.set({
        pet: who.id,
        wear: x && see.trying.type === 'wear' ? x.worn : who.looks[0],
        colour: x && see.trying.type === 'colours' ? x.id : who.looks[1],
        ...(cue ? { cue } : {}),
      });
      const a = actor.step(t);
      if (a && a.px !== shown?.px) {
        shown = a;
        canvas.requestRender();
      }
      return true;
    },
  };
  return panel;
}
