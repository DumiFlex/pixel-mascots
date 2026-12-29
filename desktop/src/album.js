/* The book on the screen, and the window that keeps a moment. Both are one picture each (pictures/book.js), with buttons over the
   places in it that can be pressed, so the keyboard and a screen reader find them too. */
import { bestOf, boxOf, pick } from './pick.js';
import * as pictures from './pictures/index.js';
import {
  BOOK,
  FACE,
  TAB,
  alone,
  asks,
  besides,
  blank,
  cardPages,
  cover,
  dayPages,
  doll,
  face,
  head,
  pose,
  printBook,
  whole,
  shelves,
  wardrobe,
} from './pictures/book.js';
import { ONE, onePage } from './pictures/one.js';
import { breaks } from './flat/breaks.js';
import { roomOf, swingOne, swingOpen, turnOne, turnPage } from './pictures/turn.js';
import { seasonAt } from './pictures/backdrop.js';
import { longDate } from './dates.js';
import { dayKey, spelled } from './diary.js';
import { BIRD } from './reporter.js';
import { cardsOf, daysOf, newsOf, wideAsPhoto } from './shelves.js';

const CACHED = 40, // moments whose pictures are at hand
  WAITING = 20, // pictures without an answer; the oldest makes room
  THUMBS = 10,
  TURNS = 560, // ms for a page to go over
  OPENS = 700,
  RISES = 260;
/* where a button lights up, see spot() in pictures/book.js */
const lights = ({ lit, w, h }, k) =>
  lit && {
    '--lit': `${lit[0] * k}px ${lit[1] * k}px / ${(w - lit[0] - lit[2]) * k}px ${(h - lit[1] - lit[3]) * k}px`,
  };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLOURS = {
  gus: '#f2a23c',
  rollo: '#6cc24a',
  bruno: '#a8683c',
  cobble: '#e0662f',
  moby: '#4a6cf0',
  brick: '#d9775a',
  nimbo: '#6f7fe8',
  nook: '#8d8f99',
};
const MORE = ['#d98aa8', '#5fae9a', '#b08ad9', '#c9a24a'];
const image = src =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });

/* room(): { w, h } of the screen it is on   moments: the last seconds (moments.js)   stills: only those can be copied here
   copies: whether there is a way to the clipboard at all
   Where there is no page there is no React either, and src/flat/book.js puts it on the screen: then a picture is only drawn when
   somebody looks at it (later), and only a few are at hand (cached) */
export function createAlbum({
  React,
  store,
  desktop,
  moments,
  shares,
  stills,
  copies = true,
  later,
  cached = CACHED,
  t,
  room,
  changed = () => {},
}) {
  const h = React?.createElement;
  const takerOf = (id, first) => (id === BIRD ? t(first ? 'shot_Bird' : 'shot_bird') : store.nameOf(id));
  let book = { moments: [], days: {} },
    view = null, // what is open: { tab, i, who, take, sure, note } or { shots, … }
    says = '',
    place = null, // where the book stood before it was opened
    tell = () => {};
  const films = new Map();
  let edits = 0; // how often it was changed in here
  const refresh = async () => {
      const n = edits,
        b = await desktop.book();
      if (!b || n !== edits) return; // what is in here is newer
      book = b;
      changed();
    },
    loaded = refresh();

  /* ---- what is in the book ---- */
  async function drawn(id) {
    if (!films.has(id)) {
      const f = desktop.film(id).then(async x => {
        if (!x) return x;
        const cuts = await Promise.all(x.cuts.map(image));
        x.dark?.forEach((k, i) => k && (cuts[i].dark = k));
        return { ...x, cuts };
      });
      f.catch(() => films.delete(id));
      films.set(id, f);
      if (films.size > cached) films.delete(films.keys().next().value);
    }
    return films.get(id).catch(() => null);
  }
  const loadedThings = f => (f.things ||= Promise.all(f.poses.things.map(image)));
  /* as they are dressed in it now */
  async function film(id) {
    const f = await drawn(id),
      { clothes } = book.moments.find(m => m.id === id) || {};
    if (!clothes || !canDress(f)) return f;
    const key = JSON.stringify(clothes);
    if (f.worn?.key !== key) f.worn = { key, film: pictures.clothes.dressed(f, clothes, await loadedThings(f), store.pack) };
    return f.worn.film;
  }
  /* everybody in it has to be here, and the picture has to know how they stood */
  const canDress = f => !!f?.poses && f.poses.frames.flat().every(p => !p.pet || store.pack(p.pet));
  /* what you said yes to. A picture somebody took is in the book as well, but waits for that */
  const kept = () => book.moments.filter(m => !m.waits),
    stillOf = (m, f) => Math.min(f.cuts.length - 1, m.pic ?? f.still);
  const writeDay = (day, value) => {
    edits++;
    book = { ...book, days: { ...book.days, [day]: { note: '', lines: [], minutes: 0, ...book.days[day], ...value } } };
    desktop.say('book', 'day', day, value);
  };
  const change = (id, value) => {
    edits++;
    book = { ...book, moments: book.moments.map(m => (m.id === id ? { ...m, ...value } : m)) };
    desktop.say('book', 'change', id, value);
  };
  /* whoever is on a stamp is on it whole; only the feet of a very tall one are below its edge */
  const stamped = id => {
    const p = store.pack(id);
    return p && pose(p, 'idle', 0, undefined, [0, 80, 48]);
  };
  /* whether one page at a time is larger than both, or both don't fit at all */
  const narrow = () => {
    const both = sizeOf(BOOK.w, BOOK.h);
    return sizeOf(ONE, BOOK.h) > both || room().w < BOOK.w * both;
  };
  const placeOf = scene => {
    const [what, id] = scene.split(':');
    return id ? t('book_room', { name: store.nameOf(id) }) : t(`back_${what}`);
  };
  const lay = (r, as, low) => pictures.layOut(r, as, { t, face: as === 'postcard' ? stamped(r.by) : null, low });
  const whenOf = r => `${longDate(r.at)}, ${new Date(r.at).toTimeString().slice(0, 5)}`;

  /* ---- the pages ---- */
  function drawCover() {
    const l = kept(),
      asks = book.moments.length, // with nothing kept yet these all wait for an answer
      eggs = l.filter(m => m.kind === 'egg').length;
    const none = !asks ? t('book_empty') : t(asks > 1 ? 'book_new_n' : 'book_new_1', { n: asks });
    const all = store.met.map(id => store.pack(id)).filter(Boolean);
    return cover(
      {
        name: t('book_name'),
        count: !l.length ? none : l.length === 1 ? t('book_count_1') : t('book_count', { n: l.length, eggs }),
        since: l.length ? t('book_since', { day: longDate(Math.min(...l.map(m => m.at))) }) : t('book_hint'),
        crew: {
          view(w, hi) {
            /* in rows, the large ones behind, and nobody in front of a face */
            const l2 = all.map(p => pose(p, 'idle', 0, store.wears(p))).sort((a, b) => b.height - a.height),
              rows = Math.max(l2.length > 2 ? 2 : 1, Math.ceil(l2.length / 5)),
              each = Math.ceil(l2.length / rows),
              deep = rows > 1 ? Math.min(42, 42 / (rows - 1)) : 0,
              feet = hi - (rows > 1 ? 20 + 28 : 28), // the last row stands well below where the meadow begins
              c = pictures.backdrop({ w, h: hi, feet, scene: 'meadow', season: seasonAt(new Date()) }),
              x = c.getContext('2d');
            for (let r = 0; r < rows; r++) {
              const row = l2.slice(r * each, (r + 1) * each),
                y = hi - 14 - Math.round((rows - 1 - r) * deep) - (rows > 1 ? 0 : 14),
                gap = (w - row.reduce((n, q) => n + q.width, 0)) / (row.length + 1);
              let a = gap + (rows > 1 ? (r % 2 ? 6 : -6) : 0);
              for (const q of row) {
                const left = Math.round(a);
                x.fillStyle = '#2b243333';
                x.fillRect(left + Math.round(q.width * 0.14), y - 1, Math.round(q.width * 0.72), 2);
                x.drawImage(q, left, y - q.height);
                a += q.width + gap;
              }
            }
            return c;
          },
        },
      },
      t,
    );
  }
  const spreads = () => {
    const l = daysOf(book, dayKey);
    return l.length ? l : [{ day: dayKey(Date.now()), moments: [] }];
  };
  /* What is new, apart from what is on the page you look at. at: that page */
  const newIn = at => {
    const l = newsOf({
      days: spreads(),
      kept: kept(),
      crew: store.met
        .map(id => store.pack(id))
        .filter(Boolean)
        .map(p => [p.id, p.secrets]),
    });
    const here = x => at && x.tab === at.tab && x.i === at.i && (x.tab === 'days' || x.who === at.who),
      far = l.filter(x => !here(x) && !x.guest),
      mine = far.filter(x => at && x.tab === at.tab && (x.tab === 'days' || x.who === at.who));
    return {
      all: l,
      here: l.filter(here),
      days: far.filter(x => x.tab === 'days').length,
      cards: far.filter(x => x.tab === 'cards').length,
      of: id => far.filter(x => x.who === id).length,
      back: mine.filter(x => x.i < at.i).length,
      on: mine.filter(x => x.i > at.i).length,
    };
  };
  /* what was new when this page was opened still says so while you look at it */
  const seenOn = (v, key) => {
    if (v.page0 !== key) Object.assign(v, { page0: key, shown: new Set() });
    return v.shown;
  };
  /* what lies on the page that is open has been seen now. side: only that one of both */
  const see = (v, { here }, side) => {
    const now = here.filter(x => side === undefined || x.side === side);
    let any = false;
    for (const x of now) {
      here.splice(here.indexOf(x), 1);
      const m = book.moments.find(q => q.id === x.id),
        what = x.tab === 'days' ? 'diary' : 'fresh';
      v.shown.add(x.id);
      if (m?.[what]) change(x.id, { [what]: false });
      any = true;
    }
    if (any) changed();
  };
  async function drawDays(v) {
    const all = spreads(),
      i = Math.max(0, Math.min(all.length - 1, v.i ?? all.findIndex(x => x.day === all.at(-1).day))),
      { day, moments: l } = all[i],
      at = new Date(`${day}T12:00`),
      kept = book.days[day],
      first = !all[i - 1] || all[i - 1].day !== day,
      shown = seenOn(v, `days ${i}`),
      stuck = [];
    for (const [n, m] of l.entries()) {
      const f = await film(m.id);
      if (!f) continue;
      await pause?.();
      const cut = f.cuts[stillOf(m, f)];
      stuck.push({
        id: m.id,
        name: m.name,
        waits: m.waits,
        fresh: m.diary || shown.has(m.id),
        wide: wideAsPhoto(m),
        laid: lay(m, 'photo', true),
        cut,
        card: n === 2 && { laid: lay(m, 'card'), cut },
      });
    }
    await pause?.();
    const often = l.map(m => m.by).sort((a, b) => l.filter(m => m.by === b).length - l.filter(m => m.by === a).length)[0],
      pack = store.pack(often || store.met[0]);
    v.i = i;
    v.day = day;
    v.note = kept?.note || '';
    v.first = first;
    return drawnBy(
      dayPages(
        {
          at,
          under: `${longDate(at)}, ${t(`in_${seasonAt(at)}`)}`,
          page: i * 2 + 1,
          half: narrow(),
          season: seasonAt(at),
          feet: often,
          moments: stuck,
          lines: first
            ? [...(kept?.lines || []), ...(kept?.minutes ? [['time', t('book_worked', { time: spelled(kept.minutes, t) })]] : [])]
            : [],
          sits: pack && pose(pack, 'idle', 4, store.wears(pack)),
          first,
          turns: [i > 0, i < all.length - 1],
          news: newIn({ tab: 'days', i }),
        },
        t,
      ),
    );
  }
  async function drawCards(v) {
    const crew = store.met
        .map(id => store.pack(id))
        .filter(Boolean)
        .map((p, i) => ({
          id: p.id,
          name: store.nameOf(p.id),
          colour: COLOURS[p.id] || MORE[i % MORE.length],
          head: head(p, TAB.w - 2, TAB.h),
        })),
      mine = kept(),
      who = crew.find(c => c.id === (v.who || mine.at(-1)?.by)) || crew[0],
      pack = store.pack(who.id),
      all = cardsOf(mine, who.id, pack.secrets),
      i = Math.max(0, Math.min(all.length - 1, v.i || 0)),
      { eggs, rest, got, more } = all[i];
    v.who = who.id;
    v.i = i;
    const shown = seenOn(v, `cards ${who.id} ${i}`);
    const card = async m => {
      const f = await film(m.id);
      return (
        f && { id: m.id, name: m.name, fresh: m.fresh || shown.has(m.id), laid: lay(m, 'little'), cut: f.cuts[stillOf(m, f)] }
      );
    };
    const shape = ({ egg, nr }) => {
      const [a, f] = bestOf(who.id, egg.id) || [],
        id = a || (pack.anims[egg.id] ? egg.id : [pack.states.idle].flat(2).find(x => pack.anims[x])),
        /* somebody who is away in the middle of it is there before or after */
        there = [0.5, 0.35, 0.65, 0.2, 0.8].map(x => Math.round(pack.total(id) * x)),
        full = x => boxOf(pack.draw(id, x, {}), pack.W, pack.H),
        /* the first picture whose outline looks like something */
        look = [f, ...there.filter(full), 0].filter(x => x != null);
      let shape;
      for (const x of look) if (!blank((shape = pose(pack, id, x)))) break;
      return { shape: blank(shape) ? pose(pack, 'idle', 0) : shape, hint: '?', nr: `${nr}/${pack.secrets.length}` };
    };
    const slots = await Promise.all(eggs.map(s => s && (s.m ? card(s.m) : shape(s)))),
      others = await Promise.all(rest.map(m => m && card(m)));
    return drawnBy(
      cardPages(
        {
          who: {
            ...who,
            got,
            all: pack.secrets.length,
            count: t('book_eggs', { n: got, all: pack.secrets.length }),
            rest: t(more > 1 ? 'book_more' : `book_more_${more}`, { n: more, name: who.name }),
          },
          crew,
          slots,
          kept: others,
          page: i * 2 + 1,
          turns: [i > 0, i < all.length - 1],
          half: narrow(),
          news: newIn({ tab: 'cards', who: who.id, i }),
        },
        t,
      ),
    );
  }
  let pause = null; // see drawnBy
  const AS = ['postcard', 'photo', 'card'];
  /* only what is yours. Where it can have been: at home with anybody who is in it, on the meadow, and wherever a trip was paid for */
  const small = new Map();
  const placesOf = async r => {
    const all = r.who.filter(id => store.pack(id)).flatMap(id => store.backs(id).filter(x => x.open)),
      order = ['place', 'room', 'meadow', 'trip', 'reward'],
      scenes = [...all].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind)).map(x => x.scene),
      { season, dark } = pictures.lookOf(r);
    const out = [];
    for (const scene of new Set(scenes)) {
      const key = [scene, season, dark].join();
      if (!small.has(key)) small.set(key, pictures.backdrop({ w: 80, h: 46, feet: 41, scene, season, dark }));
      out.push([scene, placeOf(scene), small.get(key)]);
      await pause?.();
    }
    return out;
  };
  const choices = async (v, r) => [
    [t('book_as'), AS.map(a => [a, t(`as_${a}`)]), v.as, as => ({ as })],
    [
      t('book_picture'),
      [
        [false, t('still')],
        [true, t('moving')],
      ],
      v.moving,
      moving => ({ moving }),
    ],
    [t('book_where'), await placesOf(r), pictures.lookOf(r).scene, place => ({ place })],
  ];
  const wrap = text => {
    const out = [''];
    for (const w of text.split(' ')) {
      if ((out.at(-1) + w).length > 46) out.push('');
      out[out.length - 1] += `${out.at(-1) ? ' ' : ''}${w}`;
    }
    return out;
  };
  /* how many lines anything a press may have to say needs. They are kept free, so nothing below or beside them moves */
  const linesOf = (v, quiet) => {
    const ext = v.moving ? '.gif' : '.png',
      all = [
        'makes',
        'copied',
        'copiedFile',
        'copiedNot',
        'shareNot',
        'savedNot',
        'dragNow',
        ...(v.shots ? ['keptIn', 'keptNot'] : []),
      ];
    return Math.max(...[quiet, t('savedAs', { file: calledOf(v) + ext }), ...all.map(k => t(k))].map(x => wrap(x || '').length));
  };
  /* who can be dressed in it, and what they wear: [id, name, where they are, wear, colour, what there is to choose from] */
  async function peopleOf(m, f, at) {
    if (!canDress(f)) return [];
    const { clothes } = pictures,
      was = clothes.worn(f),
      l = clothes.parts(f, at, m.clothes || {}, await loadedThings(f), store.pack);
    return clothes
      .places(l)
      .map(([id, b]) => {
        const pack = store.pack(id),
          [first, colour] = was.get(id),
          wear = m.clothes?.[id] || first,
          part = l.findLast(p => p.pet === id),
          all = clothes
            .racks(pack, x => store.owns(id, 'wear', x), `${wear}+${first}`)
            .filter(([kind, list]) => clothes.shows(part, wear, kind, list));
        return [id, store.nameOf(id), b, wear, colour ?? undefined, all];
      })
      .filter(p => p[5].length);
  }
  const seen = new Map(); // small pictures of them
  const smallOf = (make, id, wear, colour, ...size) => {
    const key = [make.name, id, wear, colour, ...size].join();
    if (!seen.has(key)) seen.set(key, make(store.pack(id), wear, colour, ...size));
    return seen.get(key);
  };
  /* the ways out of here, on so much of the row. first: they are what the window is for */
  const keep = shares ? 0.4 : 0.52;
  const sends = (room, first, moving) => {
    const l = [...(shares ? ['share'] : []), ...(!copies || (stills && moving) ? [] : ['copy']), 'save'];
    return l.map((k, i) => [t(k), { [k]: true }, room / l.length, !!first && !i]);
  };
  /* somebody chooses what one of them wears in it */
  function drawWardrobe(v, m, f, people) {
    const [id, name, , wear, colour, all] = people.find(p => p[0] === v.dress),
      pack = store.pack(id),
      { wearsIt } = pictures.clothes,
      [kind, list] = all.find(([k]) => k === v.kind) || all.find(([k]) => k === 'full') || all[0],
      items = list.map(x => {
        const on = wearsIt(pack, wear, kind, x.id),
          next = on ? wear : pictures.clothes.change(pack, wear, kind, x.id);
        return [x.id, x.name, smallOf(doll, id, next, colour), on];
      }),
      rows = shelves(items.map(([, , d]) => d)),
      many = Math.max(1, Math.ceil(items.length / (3 * rows))),
      page = Math.min(many - 1, Math.max(0, v.page || 0));
    Object.assign(v, { from: 0, to: 0, kind, page });
    const it = {
      laid: (v.laid = lay(m, v.as)),
      cut: f.cuts[v.at],
      name: t('dress_who', { name }),
      under: t('dress_now', { what: pictures.wornBy(pack, wear) || t('nothing') }),
      people,
      who: id,
      kinds: all.map(([k]) => [k, pack.slotNames?.[k] || t(`wear_${k}`)]),
      kind,
      items: items.slice(page * 3 * rows, (page + 1) * 3 * rows),
      rows,
      pages: [page, many],
      hint: people.length > 1 && t('dress_other'),
      keys: [
        [t('dress_done'), { dressed: true }, 0.6, true],
        [t('dress_was'), { undress: id }, 0.4],
      ],
      close: { close: true },
    };
    return fits(wardrobe, it);
  }
  /* wear: what they have on from now on, or null for what they had on when the picture was taken */
  async function putOnIn(v, id, wear) {
    const m = book.moments.find(x => x.id === v.take),
      f = await drawn(m.id),
      old = pictures.clothes.worn(f),
      { [id]: _, ...others } = m.clothes || {},
      clothes = wear && wear !== old.get(id)[0] ? { ...others, [id]: wear } : others,
      was = m.was || { box: m.box, wears: m.wears };
    if (!Object.keys(clothes).length) return change(m.id, { clothes: {}, was: null, ...was });
    const l = pictures.clothes.parts(f, stillOf(m, f), clothes, await loadedThings(f), store.pack),
      now = [m.by, ...m.who.filter(x => x !== m.by)].map(x => {
        const pack = store.pack(x);
        return pack ? pictures.wornBy(pack, clothes[x] || old.get(x)?.[0] || '') : '';
      }),
      words = now.filter(Boolean).join(', ').split(', ');
    return change(m.id, {
      clothes,
      was,
      box: pictures.clothes.boxWith(was.box, l),
      wears: words.length > 3 ? `${words.slice(0, 3).join(', ')} …` : words.join(', '), // of all of them, as far as there is room
    });
  }
  async function drawTaken(v) {
    const m = book.moments.find(x => x.id === v.take),
      f = m && (await film(m.id));
    if (!f) return null;
    /* what came right before and after it is there as well, so it can be another picture of it */
    const last = f.cuts.length - 1;
    Object.assign(v, { from: 0, to: last, at: Math.min(last, v.at ?? stillOf(m, f)) });
    v.rec = { ...m, ...f, still: v.at };
    const people = await peopleOf(m, await drawn(m.id), v.at);
    if (v.dress && people.some(p => p[0] === v.dress)) return drawWardrobe(v, m, f, people);
    v.dress = null;
    if (!v.thumbs || v.where !== m.back || v.wore !== m.clothes) {
      v.where = m.back;
      v.wore = m.clothes;
      v.thumbs = pictures.strip(m, f.cuts, THUMBS);
    }
    const by = m.taker && !m.who.includes(m.taker) ? t('shot_by', { name: takerOf(m.taker) }) : '',
      quiet = [by, m.waits && t(m.first ? 'shot_first' : 'shot_waits')].filter(Boolean).join(' '),
      word = says || quiet;
    return fits(alone, {
      laid: (v.laid = lay(m, v.as)),
      cut: f.cuts[v.at],
      renames: true,
      name: m.name,
      under: `${m.names[0]}${m.names.length > 1 ? ` +${m.names.length - 1}` : ''}, ${whenOf(m)}`,
      rows: [
        ...(await choices(v, m)),
        ...(people.length
          ? [
              [
                t('dress_them'),
                people.map(([id, name, , wear, colour]) => [
                  id,
                  name,
                  smallOf(face, id, wear, colour, besides(people.length) - 5, FACE),
                ]),
                null,
                id => ({ dress: id }),
                true,
              ],
            ]
          : []),
      ],
      people,
      keys: m.waits ? [[t('keepIn'), { yes: true }, keep, true], ...sends(1 - keep, false, v.moving)] : sends(1, true, v.moving),
      more: [t(v.sure ? 'book_sure' : 'book_toss'), { remove: true }],
      says: word ? wrap(word) : null,
      lines: linesOf(v, quiet),
      close: { close: true },
      strip: last > 1 && {
        ...v.thumbs,
        now: f.cuts[v.at],
        at: (v.at / last) * (THUMBS - 1),
        words: [t('before'), t('dragIt'), t('after')],
      },
    });
  }
  /* the window that keeps one: v.shots are the last seconds as they were when you pressed */
  async function drawKeep(v) {
    const r = (v.rec = v.recs[v.at] ||= pictures.take({ list: v.shots, i: v.at, only: v.only, store, now: v.now, film: false }));
    if (!r) return null;
    if (v.place) r.back = v.place;
    await pause?.();
    v.laid = lay(r, v.as);
    await pause?.();
    if (!v.thumbs || v.where !== r.back) {
      v.where = r.back;
      v.thumbs = pictures.thumbs({ list: v.shots, at: v.at, only: v.only, from: v.from, to: v.to, n: THUMBS, look: r });
      await pause?.();
    }
    const quiet = v.as === 'card' ? t(`keep_${r.kind}`) : '',
      word = says || quiet;
    const ago = Math.round((v.shots.at(-1).t - v.shots[v.from].t) / 1000);
    return fits(alone, {
      laid: v.laid,
      cut: r.cuts[r.still],
      name: t('keepNow'),
      under: `${r.names[0]}${r.names.length > 1 ? ` +${r.names.length - 1}` : ''}, ${whenOf(r)}`,
      rows: await choices(v, r),
      keys: [
        v.kept ? [t('book_open'), { open: true }, keep, true] : [t('keepIn'), { keep: true }, keep, true],
        ...sends(1 - keep, false, v.moving),
      ],
      more: v.kept ? null : [t('book_toss'), { close: true }],
      says: word ? wrap(word) : null,
      lines: linesOf(v, quiet),
      close: { close: true },
      strip: {
        ...v.thumbs,
        now: v.thumbs.one(v.at),
        at: ((v.at - v.from) / Math.max(1, v.to - v.from)) * (THUMBS - 1),
        words: [t(ago > 1 ? 'ago' : 'ago_1', { n: ago }), t('dragIt'), t('pressed')],
      },
    });
  }

  /* steps: how a page is drawn, bit by bit. Only a place without a browser takes a break in between */
  const drawnBy = async steps => {
    if (!pause) return whole(steps);
    for (;;) {
      const { done, value } = steps.next();
      if (done) return value;
      await pause();
    }
  };
  const drawAny = v =>
    v.shots
      ? drawKeep(v)
      : v.take
        ? drawTaken(v)
        : v.tab === 'cards'
          ? drawCards(v)
          : v.tab === 'days'
            ? drawDays(v)
            : drawCover();

  /* ---- what the buttons do ---- */
  let leaves = null; // moves it off the screen
  const go = (next, word = '') => {
    says = word;
    view = next;
    tell();
  };
  const full = v => {
    if (!v.shots) return v.rec;
    const r = pictures.take({ list: v.shots, i: v.at, only: v.only, store, now: v.now, film: true, later });
    return r && { ...r, back: v.place || r.back };
  };
  const made = (v, as) => {
    const r = full(v),
      o = { t, face: as === 'postcard' ? stamped(r.by) : null };
    return v.moving ? pictures.moving(r, as, o) : pictures.png(r, as, o);
  };
  /* dragging goes over many of them: only where it stops is written down */
  let writes = 0;
  const choose = (id, pic) => {
    book = { ...book, moments: book.moments.map(m => (m.id === id ? { ...m, pic } : m)) };
    clearTimeout(writes);
    writes = setTimeout(() => change(id, { pic }), 300);
  };
  const calledOf = v => `${v.rec.names[0]}, ${v.rec.name} ${dayKey(v.rec.at)}`;
  const newId = () => [...crypto.getRandomValues(new Uint8Array(6))].map(b => b.toString(16).padStart(2, '0')).join('');
  async function does(what) {
    const v = view;
    if (!v) return;
    if ('tab' in what) return go({ tab: what.tab });
    if ('who' in what) return go({ tab: 'cards', who: what.who });
    if (v.dress) {
      if (what.close || what.dressed) return go({ ...v, dress: null, page: 0, moving: v.moved });
      if (what.turn) return go({ ...v, page: v.page + what.turn });
      if (what.kind) return go({ ...v, kind: what.kind, page: 0 });
      if (what.piece || what.undress) {
        const m = book.moments.find(x => x.id === v.take),
          f = await drawn(m.id),
          now = m.clothes?.[v.dress] || pictures.clothes.worn(f).get(v.dress)[0];
        await putOnIn(v, v.dress, what.piece ? pictures.clothes.change(store.pack(v.dress), now, v.kind, what.piece) : null);
        return view === v && go({ ...v });
      }
    }
    if (what.dress)
      return go({ ...v, dress: what.dress, page: 0, moving: false, moved: v.dress ? v.moved : v.moving, sure: false });
    if ('turn' in what) return go({ ...v, i: v.i + what.turn });
    if ('as' in what || 'moving' in what || 'place' in what) {
      if (!('moving' in what) && (v.take || v.kept)) change(v.take || v.kept, what.place ? { back: what.place } : what);
      return go({ ...v, ...what, sure: false });
    }
    if (what.take) {
      const m = book.moments.find(x => x.id === what.take);
      if (m.fresh || m.diary) change(m.id, { fresh: false, diary: false });
      return go({ take: m.id, as: m.as, moving: !m.waits, back: v });
    }
    if (what.close) return v.back ? go(v.back) : leaves ? leaves() : close();
    if (what.open) return go({ tab: 'days' });
    if (what.yes) {
      settle(v.take, true);
      return go({ ...v, sure: false }, t('keptIn'));
    }
    if (what.name) {
      change(v.take, { name: what.name });
      return go({ ...v });
    }
    if (what.remove) {
      if (!v.sure) return go({ ...v, sure: true });
      settle(v.take, false);
      return go(v.back || { tab: 'days' });
    }
    if (v.busy) return undefined;
    v.busy = true;
    const word = (next, more) => {
      v.busy = false;
      if (view && (view === v || view.busy)) go({ ...view, busy: false, ...more }, next);
    };
    if (says) go({ ...v });
    else go({ ...v }, t('makes'));
    /* the picture says it is being made before it is */
    await new Promise(r => setTimeout(r, 40));
    try {
      if (what.keep) {
        const r = full(v),
          { cuts, ...rest } = r,
          m = { ...rest, id: newId(), as: v.as, fresh: true, diary: true },
          ok = await desktop.store({ ...m, cuts: cuts.map(c => c.toDataURL()) });
        if (ok) {
          const { ms, still, poses, dark, ...plain } = m;
          edits++;
          book = { ...book, moments: [...book.moments, plain] };
          changed();
        }
        return word(t(ok ? 'keptIn' : 'keptNot'), { kept: ok && m.id });
      }
      const bytes = await made(v, v.as);
      const called = calledOf(v);
      if (what.copy) return word(t(!(await desktop.copy(bytes, called)) ? 'copiedNot' : v.moving ? 'copiedFile' : 'copied'));
      if (what.share) {
        const b = document.querySelector('.pxm-out')?.getBoundingClientRect(),
          ok = b && (await desktop.share(bytes, called, b.left + b.width / 2, b.top + b.height / 2));
        return word(ok ? '' : t('shareNot'));
      }
      const name = await desktop.save(bytes, called);
      return word(name ? t('savedAs', { file: name }) : name === false ? t('savedNot') : '');
    } catch (e) {
      console.error(e);
      return word(t('savedNot'));
    }
  }
  /* The picture can be dragged out of the window. It is made when the pointer comes to it, as a moving one takes a moment */
  let held = null,
    pulled = false;
  const hold = v => {
    const m = v.rec,
      key = JSON.stringify([v.take, m.at, v.at, v.as, v.moving, v.place, m.back, m.name, m.clothes]);
    if (held?.key === key) return held;
    const it = (held = { key, ready: false });
    it.done = (async () => {
      const bytes = await made(v, v.as);
      if (held !== it) return false;
      const [c] = pictures.show(v.laid, v.rec.cuts[v.shots ? 0 : v.at], 1),
        small = new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/png'))).arrayBuffer());
      return held === it && (it.ready = await desktop.hold(bytes, calledOf(v), small));
    })().catch(e => {
      console.error(e);
      if (held === it) held = null;
      return false;
    });
    return it;
  };
  const close = () => go(null);
  /* yes: it stays in the book. no: it is gone */
  function settle(id, yes) {
    if (yes) change(id, { waits: false });
    else {
      edits++;
      book = { ...book, moments: book.moments.filter(m => m.id !== id) };
      films.delete(id);
      desktop.say('book', 'remove', id);
    }
    changed();
  }

  /* ---- on the screen ---- */
  /* It is as large as fits, in whole pixels of the screen, or halves where a whole one would be too small */
  const sizeOf = (w, hi) => {
    const { w: W, h: H } = room(),
      d = window.devicePixelRatio || 1,
      fit = Math.min((W * d) / w, (H * d) / hi),
      k = fit < 2 ? Math.floor(fit * 2) / 2 : Math.floor(fit);
    return Math.max(1, Math.min(k, Math.round(2 * d))) / d;
  };
  /* a tab that lies under another one: all of it is seen while you point at it */
  function Rises({ of, k, fine }) {
    const ref = React.useRef(null);
    React.useLayoutEffect(() => {
      const from = of(fine),
        c = ref.current;
      c.width = from.width;
      c.height = from.height;
      Object.assign(c.style, { width: `${(from.width / fine) * k}px`, height: `${(from.height / fine) * k}px` });
      c.getContext('2d').drawImage(from, 0, 0);
    }, [of, k, fine]);
    return h('canvas', { ref, 'aria-hidden': true });
  }
  function Moving({ v, k }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const r = v.shots ? full(v) : v.rec,
        d = window.devicePixelRatio || 1,
        c = ref.current;
      if (!r || !c) return undefined;
      let i = r.still,
        ms = 0,
        timer = 0;
      const to = pictures.show(v.laid, r.cuts[i], Math.max(1, Math.round(k * d))),
        x = c.getContext('2d');
      c.width = to[0].width;
      c.height = to[0].height;
      const next = () => {
        pictures.show(v.laid, r.cuts[i], Math.max(1, Math.round(k * d)), to, ms);
        x.drawImage(to[0], 0, 0);
        ms += r.ms[i];
        timer = setTimeout(next, r.ms[i]);
        i = (i + 1) % r.cuts.length;
      };
      next();
      return () => clearTimeout(timer);
    }, [v.laid, v.at, k]);
    const { x, y } = v.print.lies[0],
      { w, h: hi } = v.laid.print;
    return h('canvas', {
      ref,
      'aria-hidden': true,
      style: { left: x * k, top: y * k, width: w * k, height: hi * k },
    });
  }
  /* one of the two pages by itself */
  const turned = (all, side) => ({ ...all, side, ...onePage(all.both, all.whole, all.fine, side, t) });
  /* one picture and what can be done with it: side by side, or one below the other where that comes out larger */
  /* what can be done comes beside the picture, or below it where it is larger that way or would hang over the side */
  const fits = async (draw, it) => {
    await pause?.();
    const beside = draw(it);
    await pause?.();
    const below = draw({ ...it, below: true }),
      [a, b] = [beside, below].map(p => sizeOf(p.w, p.h));
    return b > a || (b === a && beside.w * a > room().w) ? below : beside;
  };
  /* what comes on the screen. b: what is there now   first: which page comes first where both don't fit: 0 left, 1 right */
  const printed = function* (v, p, b, first) {
    const half = p.w === BOOK.w && narrow(),
      k = sizeOf(half ? ONE : p.w, p.h),
      fine = Math.ceil(k * (window.devicePixelRatio || 1)),
      all = { v, p, k, half, fine, book: p.w === BOOK.w, both: p, picture: yield* printBook(p, fine) };
    yield;
    if (!half) return all;
    /* a day begins on the left one and so do the easter eggs. What was only changed stays where it is */
    const same = b?.half && b.v.tab === v.tab && b.v.who === v.who && b.v.i === v.i;
    return turned({ ...all, whole: all.picture }, same ? b.side : first);
  };
  function View() {
    const [, again] = React.useReducer(n => n + 1, 0),
      [done, set] = React.useState(null),
      root = React.useRef(null),
      sheet = React.useRef(null),
      over = React.useRef(null),
      was = React.useRef(null), // what was open before
      first = React.useRef(0), // which page comes first where both don't fit: 0 left, 1 right
      run = React.useRef(0);
    tell = again;
    const v = view;
    leaves = async () => {
      const at = view,
        e = calm()
          ? null
          : root.current?.animate([{}, { opacity: 0, transform: 'translateY(24px)' }], { duration: 130, fill: 'forwards' });
      await e?.finished.catch(() => {});
      if (view === at) close();
      else e?.cancel();
    };
    React.useEffect(() => {
      const n = ++run.current;
      if (!v) {
        set(null);
        return;
      }
      (async () => {
        await Promise.all([loaded, pictures.ready()]);
        const p = await drawAny(v);
        if (n !== run.current) return;
        if (!p) return go(v.back || null);
        v.print = p;
        const all = whole(printed(v, p, was.current, first.current));
        set(all);
        if (all.half) first.current = 0;
      })().catch(e => {
        console.error(e);
        go(null);
      });
    }, [v]);
    React.useLayoutEffect(() => {
      const c = sheet.current;
      if (!c || !done) return;
      c.width = done.picture.width;
      c.height = done.picture.height;
      c.getContext('2d').drawImage(done.picture, 0, 0);
      const a = was.current;
      was.current = done;
      return a ? moves(a, done) : rises();
    }, [done]);
    /* it comes from where it stood */
    const rises = () => {
      const e = root.current,
        from = place;
      place = null;
      if (!from || calm()) return;
      e.style.animation = 'none';
      const b = e.getBoundingClientRect(),
        dx = from.left + from.width / 2 - b.left - b.width / 2,
        dy = from.top + from.height / 2 - b.top - b.height / 2;
      e.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${from.height / b.height})` }, { transform: 'none' }], {
        duration: RISES,
        easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)',
      });
    };
    /* a page goes over, or the cover does */
    const moves = (a, b) => {
      const c = over.current,
        page = x => x.v.tab && x.v.tab !== 'cover',
        opens = a.v.tab === 'cover' && page(b),
        turns = page(a) && page(b) && (a.v.tab !== b.v.tab || a.v.who !== b.v.who || a.v.i !== b.v.i || a.side !== b.side);
      if (!c || (!opens && (!b.half !== !a.half || a.fine !== b.fine)) || calm() || !(opens || turns)) return undefined;
      const fine = b.picture.width / b.p.w,
        x = c.getContext('2d'),
        room = roomOf(b.half),
        shut = { im: a.picture, h: a.p.h, k: a.fine },
        dir =
          a.v.tab === b.v.tab && a.v.who === b.v.who ? Math.sign(b.v.i - a.v.i || b.side - a.side) : b.v.tab === 'days' ? -1 : 1,
        ms = opens ? OPENS : TURNS,
        start = performance.now();
      let id = 0;
      c.width = b.picture.width + 2 * room.x * fine;
      c.height = b.picture.height + 2 * room.y * fine;
      Object.assign(c.style, {
        left: `${-room.x * b.k}px`,
        top: `${-room.y * b.k}px`,
        width: `${(b.p.w + 2 * room.x) * b.k}px`,
        height: `${(b.p.h + 2 * room.y) * b.k}px`,
      });
      root.current.classList.add('pxm-turns');
      root.current.classList.toggle('pxm-opens', opens);
      const end = () => {
        cancelAnimationFrame(id);
        c.width = c.height = 0;
        root.current?.classList.remove('pxm-opens', 'pxm-turns');
      };
      const step = () => {
        const q = (performance.now() - start) / ms;
        if (q >= 1) return end();
        x.imageSmoothingEnabled = false;
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.clearRect(0, 0, c.width, c.height);
        x.translate(room.x * fine, room.y * fine);
        if (opens) (b.half ? swingOne : swingOpen)(x, fine, shut, b.picture, q * q * (3 - 2 * q));
        else (b.half ? turnOne : turnPage)(x, fine, a.picture, b.picture, q, dir);
        id = requestAnimationFrame(step);
        return undefined;
      };
      step();
      return end;
    };
    React.useEffect(() => {
      if (done?.both.news) see(done.v, done.both.news, done.half ? done.side : undefined);
    }, [done]);
    React.useEffect(() => {
      if (!done) was.current = null;
      if (done) root.current?.focus({ preventScroll: true });
    }, [!!done]);
    /* what you pressed may be gone, and the keys are still for the book */
    React.useEffect(() => {
      if (done && document.activeElement === document.body) root.current?.focus({ preventScroll: true });
    }, [done]);
    if (!v || !done) return null;
    const { p, k, half, side, book } = done,
      { w } = p;
    /* one page on or back: the other one of these two, or another day */
    const step = by => {
      if (half && side !== (by > 0 ? 1 : 0)) return set(turned(done, by > 0 ? 1 : 0));
      if (!done.both.spots.some(s => s.does.turn === by)) return undefined;
      first.current = by > 0 ? 0 : 1;
      return does({ turn: by });
    };
    const key = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        return does({ close: true });
      }
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!by || /TEXTAREA|INPUT/.test(e.target.tagName)) return undefined;
      if (v.to > v.from) return move(v, v.at + by);
      return step(by);
    };
    const drag = e => {
      if (!(e.buttons & 1) && e.type !== 'pointerdown') return;
      if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId);
      const b = e.currentTarget.getBoundingClientRect(),
        each = 1 / THUMBS,
        f = ((e.clientX - b.left) / b.width - each / 2) / (1 - each);
      move(v, v.from + f * (v.to - v.from));
    };
    /* the picture itself, to drag out of here. Whoever can be dressed lies on top of it and takes it along */
    const lie = desktop.hold && v.laid && !v.dress && p.lies[0],
      out = lie && { x: lie.x, y: lie.y, w: v.laid.print.w, h: v.laid.print.h };
    const pulls = async e => {
      e.preventDefault();
      if (pulled || v.busy) return;
      const it = hold(v);
      pulled = true;
      if (!it.ready) {
        go({ ...v }, t('makes'));
        let up = false;
        const lets = () => (up = true);
        addEventListener('pointerup', lets, { once: true });
        const ok = await it.done;
        removeEventListener('pointerup', lets);
        pulled = false;
        if (!view || held !== it) return;
        go({ ...view }, ok ? (up ? t('dragNow') : '') : t('copiedNot'));
        if (!ok || up) return;
        pulled = true;
      }
      const box = root.current;
      box?.classList.add('pxm-aside');
      await new Promise(r => setTimeout(r, 30));
      await desktop.drag();
      pulled = false;
      box?.classList.remove('pxm-aside');
    };
    const inside = s => out && s.does.dress && s.x >= out.x && s.x < out.x + out.w && s.y >= out.y && s.y < out.y + out.h;
    /* the buttons stay under the pointer when another kind of picture makes the window wider or taller */
    const { w: W, h: H } = room(),
      tall = p.h * k;
    if (!book && !v.tab) v.seat ||= [(W + w * k) / 2, (H - tall) / 2];
    const [right, top] = v.seat || [],
      shift = v.seat && {
        left: Math.round(Math.max(0, right - w * k) - (W - w * k) / 2),
        top: Math.round(Math.min(H - tall, top) - (H - tall) / 2),
      };
    const shut = style =>
      h('button', {
        type: 'button',
        className: 'pxm-shut',
        'aria-label': t('book_close'),
        style,
        onClick: () => does({ close: true }),
      });
    const at = s => ({ left: s.x * k, top: s.y * k, width: s.w * k, height: s.h * k, ...lights(s, k) });
    return h(
      'div',
      {
        ref: root,
        className: `pxm-book${book ? '' : ' pxm-one'}`,
        role: 'dialog',
        'aria-label': t(v.shots ? 'keepNow' : 'book'),
        tabIndex: -1,
        onKeyDown: key,
        style: { width: w * k, height: tall, ...shift },
      },
      h(
        'div',
        { className: 'pxm-leaf', style: { width: w * k, height: tall } },
        h('p', { className: 'pxm-said', role: 'status' }, says), // the page is a picture, so this is for who listens to it
        h('canvas', { ref: sheet, 'aria-hidden': true, style: { left: 0, top: 0, width: p.w * k, height: p.h * k } }),
        v.moving && done.v === v && v.laid && h(Moving, { v, k }),
        out &&
          h('div', {
            className: 'pxm-out',
            title: t('dragOut'),
            draggable: true,
            style: { left: out.x * k, top: out.y * k, width: out.w * k, height: out.h * k },
            onPointerEnter: () => hold(v),
            onDragStart: pulls,
          }),
        h('canvas', {
          ref: over,
          className: 'pxm-over',
          'aria-hidden': true,
          width: 0,
          height: 0,
        }),
        p.spots.map((s, i) =>
          h(
            'button',
            {
              key: `${JSON.stringify(s.does)}${i}`,
              type: 'button',
              'aria-label': s.label === 'close' ? t('book_close') : s.label,
              'data-fold': s.fold,
              'aria-pressed': 'on' in s ? !!s.on : undefined,
              title: s.does.take || s.does.who || s.does.piece || s.does.dress ? s.label : undefined,
              style: at(s),
              className: s.rise ? 'pxm-rises' : undefined,
              ...(inside(s) && { draggable: true, onPointerEnter: () => hold(v), onDragStart: pulls }),
              onClick: () => (s.does.turn ? step(s.does.turn) : does(s.does)),
            },
            s.rise && h(Rises, { of: s.rise, k, fine: done.fine }),
          ),
        ),
        p.strip &&
          h('div', {
            className: 'pxm-strip',
            role: 'slider',
            tabIndex: 0,
            'aria-label': t('dragIt'),
            'aria-valuemin': 0,
            'aria-valuemax': v.to - v.from,
            'aria-valuenow': v.at - v.from,
            style: at(p.strip),
            onPointerDown: drag,
            onPointerMove: drag,
          }),
        p.name &&
          h('input', {
            key: `${v.take} ${v.rec?.name}`,
            className: 'pxm-name',
            defaultValue: v.rec?.name,
            maxLength: 40,
            'aria-label': t('book_name_edit'),
            title: t('book_name_edit'),
            spellCheck: false,
            style: { ...at(p.name), fontSize: 18.7 * k },
            onKeyDown: e => {
              if (e.key === 'Escape') e.target.value = v.rec.name;
              else e.stopPropagation();
              if (e.key === 'Escape' || e.key === 'Enter') {
                e.stopPropagation();
                e.target.blur();
                root.current?.focus({ preventScroll: true });
              }
            },
            onBlur: e => {
              const name = e.target.value.trim();
              if (name && name !== v.rec.name) does({ name });
            },
          }),
        p.note &&
          h('textarea', {
            key: v.day,
            defaultValue: v.note,
            maxLength: 400,
            placeholder: t('book_note'),
            'aria-label': t('book_note'),
            spellCheck: false,
            style: { ...at(p.note), fontSize: p.note.size * k, lineHeight: `${p.note.step * k}px` },
            onKeyDown: e => e.key !== 'Escape' && e.stopPropagation(),
            onChange: e => writeDay(v.day, { note: e.target.value }),
          }),
      ),
      book && shut({ top: 44 * k - 40, right: half ? 0 : (BOOK.w - 700) * k }),
    );
  }
  /* another one of the pictures it is made of */
  const move = (v, at) => {
    const to = Math.max(v.from, Math.min(v.to, Math.round(at)));
    if (to === v.at) return;
    if (v.take) choose(v.take, to);
    go({ ...v, at: to, kept: false });
  };
  return {
    View,
    /* for src/flat/book.js, which shows it without a page */
    flat: {
      /* b: what is on the screen now. Gives null when there is nothing to draw */
      async draw(v, b, first) {
        await Promise.all([loaded, pictures.ready()]);
        pause = breaks(r => setTimeout(r));
        const p = await drawAny(v);
        await pause();
        return p && drawnBy(printed(v, (v.print = p), b, first));
      },
      does,
      move,
      see,
      turned,
      writeDay,
      get view() {
        return view;
      },
      get says() {
        return says;
      },
      hear: fn => (tell = fn),
      /* gone from the screen without a word: there was nothing to draw */
      lost: v => go(v.back || null),
    },
    close,
    get open() {
      return !!view;
    },
    get days() {
      return book.days;
    },
    get kept() {
      return kept();
    },
    /* is there one of this easter egg, or of what they do together? */
    pictured: ({ kind, by, id }) =>
      book.moments.some(m => m.of === id && (kind === 'egg') === (m.kind === 'egg') && (kind !== 'egg' || m.by === by)),
    /* how many lie in it that you haven't seen */
    get news() {
      return new Set(newIn().all.map(x => x.id)).size;
    },
    writeDay,
    fit: () => view && go({ ...view }), // the window has another size
    loaded,
    refresh, // another window may have changed it
    /* Somebody took a picture: the best of the last seconds, or the last one. It is written down at once, so nothing is lost when you
       aren't looking */
    async shoot({ by, shots, on, last, first }) {
      await Promise.all([loaded, pictures.ready()]);
      const k = pick(shots, on?.by);
      if (!k) return null;
      const r = pictures.take({ list: shots, i: last ? shots.length - 1 : k.at, only: on?.by, store, now: new Date(), later });
      if (!r) return null;
      const { cuts, ms, still, poses, dark, ...plain } = {
          ...r,
          id: newId(),
          as: 'photo',
          fresh: true,
          diary: true,
          waits: true,
          ...(first && { first }),
          taker: by,
        },
        ok = await desktop.store({ ...plain, ms, still, poses, dark, cuts: cuts.map(c => c.toDataURL()) });
      if (!ok) return null;
      edits++;
      book = { ...book, moments: [...book.moments, plain] };
      if (!later) films.set(plain.id, Promise.resolve({ cuts, ms, still, poses, dark }));
      const waits = book.moments.filter(m => m.waits && !m.first);
      if (waits.length > WAITING) settle(waits[0].id, false);
      changed();
      return plain;
    },
    /* the question that goes with it, as something to put on the screen. k: how large a pixel is */
    /* asked: you wanted this picture yourself, so it can go out right from here */
    async card(m, by, k, does, asked) {
      const f = await film(m.id),
        d = window.devicePixelRatio || 1,
        name = takerOf(by, true),
        word = asked
          ? t('shot_now', { name })
          : t(m.who.includes(by) ? (m.of === 'selfie' ? 'shot_self' : 'shot_us') : 'shot_took', { name }),
        p = asks({
          laid: lay(m, 'photo'),
          cut: f.cuts[stillOf(m, f)],
          word,
          keys: asked
            ? [
                ...(shares ? [[t('shot_share'), 'send', 0.4, true]] : []),
                [t('copy'), 'copy', shares ? 0.3 : 0.5, !shares],
                [t('shot_keep'), 'yes', shares ? 0.3 : 0.5],
              ]
            : [
                [t('shot_share'), 'share', 0.42, true],
                [t('shot_keep'), 'yes', 0.3],
                [t('shot_no'), 'no', 0.28],
              ],
        }),
        e = document.createElement('div'),
        c = whole(printBook(p, Math.max(1, Math.round(k * d))));
      e.className = 'pxm-asked';
      e.setAttribute('role', 'dialog');
      e.setAttribute('aria-label', word);
      Object.assign(e.style, { width: `${p.w * k}px`, height: `${p.h * k}px` });
      Object.assign(c.style, { width: '100%', height: '100%' });
      e.append(
        c,
        ...p.spots.map(s => {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', s.label);
          Object.assign(b.style, { left: `${s.x * k}px`, top: `${s.y * k}px`, width: `${s.w * k}px`, height: `${s.h * k}px` });
          b.style.setProperty('--lit', lights(s, k)?.['--lit'] || '');
          b.onclick = () => does(s.does);
          return b;
        }),
      );
      return e;
    },
    /* Out of the app with it: into the clipboard, or to Windows' share window over x, y. Gives whether that worked */
    async out(id, what, x, y) {
      const m = book.moments.find(q => q.id === id),
        f = m && (await drawn(id));
      if (!f) return false;
      const rec = { ...m, ...f, still: stillOf(m, f) },
        bytes = await made({ rec, moving: false }, m.as),
        called = calledOf({ rec });
      return what === 'copy' ? desktop.copy(bytes, called) : desktop.share(bytes, called, x, y);
    },
    answer(id, what) {
      if (what === 'share') go({ take: id, as: 'photo', moving: false });
      else settle(id, what === 'yes');
    },
    /* a moment in a wooden frame, or an empty one */
    async inFrame(m, k, most) {
      const f = m && (await film(m.id)),
        c = f && pictures.little.framed(m, f.cuts[stillOf(m, f)], most);
      if (!c) return null;
      Object.assign(c.style, { width: `${c.width * k}px`, height: `${c.height * k}px` });
      return c;
    },
    /* the closed book first, unless you ask for a page */
    show: (tab, from) => {
      place = from;
      go({ tab: tab || 'cover' });
    },
    /* false when nobody is there */
    keep(only) {
      const shots = [...moments.list],
        k = pick(shots, only);
      if (!k) return false;
      go({
        shots,
        only: only || k.on?.by,
        at: k.at,
        from: k.from,
        to: k.to,
        recs: {},
        now: new Date(),
        as: 'card',
        moving: false,
      });
      return true;
    },
  };
}
