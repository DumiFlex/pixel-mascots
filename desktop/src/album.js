/* The book on the screen, and the window that keeps a moment. Both are one picture each (pictures/book.js), with buttons over the
   places in it that can be pressed, so the keyboard and a screen reader find them too. */
import { bestOf, boxOf, pick } from './pick.js';
import * as pictures from './pictures/index.js';
import { BOOK, alone, cardPages, cover, dayPages, pose, printBook } from './pictures/book.js';
import { seasonAt } from './pictures/backdrop.js';
import { dayKey, spelled } from './diary.js';
import { cardsOf, daysOf, wideAsPhoto } from './shelves.js';

const CACHED = 40, // moments whose pictures are at hand
  THUMBS = 10;
/* how much of each one is its head: [from the left, width, height, from the top] */
const HEADS = {
  gus: [0, 28, 30],
  rollo: [0, 34, 30],
  bruno: [0, 34, 31, 3],
  cobble: [0.1, 36, 32, 12],
  moby: [0, 34, 30],
  brick: [0.05, 34, 27],
  nimbo: [0.06, 34, 32],
  nook: [0, 34, 31],
};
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

/* room(): { w, h } of the screen it is on   moments: the last seconds (moments.js) */
export function createAlbum({ React, store, desktop, moments, t, room, changed = () => {} }) {
  const h = React.createElement;
  let book = { moments: [], days: {} },
    view = null, // what is open: { tab, i, who, take, sure, note } or { shots, … }
    says = '',
    tell = () => {};
  const films = new Map();
  const loaded = desktop.book().then(b => {
    if (b) book = b;
  });

  /* ---- what is in the book ---- */
  async function film(id) {
    if (!films.has(id)) {
      const f = desktop.film(id).then(async x => x && { ...x, cuts: await Promise.all(x.cuts.map(image)) });
      f.catch(() => films.delete(id));
      films.set(id, f);
      if (films.size > CACHED) films.delete(films.keys().next().value);
    }
    return films.get(id).catch(() => null);
  }
  const writeDay = (day, value) => {
    book = { ...book, days: { ...book.days, [day]: { note: '', lines: [], minutes: 0, ...book.days[day], ...value } } };
    desktop.say('book', 'day', day, value);
  };
  const change = (id, value) => {
    book = { ...book, moments: book.moments.map(m => (m.id === id ? { ...m, ...value } : m)) };
    desktop.say('book', 'change', id, value);
  };
  /* how often this easter egg was in the book before */
  const before = r =>
    r.kind === 'egg' ? book.moments.filter(m => m.kind === 'egg' && m.of === r.of && m.by === r.by && m.at < r.at).length : 0;
  const face = id => {
    const p = store.pack(id);
    return p && pose(p, 'idle', 0, undefined, HEADS[id] || [0, 34, 30]);
  };
  const placeOf = scene => {
    const [what, id] = scene.split(':');
    return id ? t('book_room', { name: store.nameOf(id) }) : t(`back_${what}`);
  };
  const lay = (r, as) => pictures.layOut(r, as, { t, seen: before(r), face: as === 'postcard' ? face(r.by) : null });
  const dateOf = at => {
    const d = new Date(at);
    return `${d.getDate()} ${t(`mon_${d.getMonth()}`)} ${d.getFullYear()}`;
  };
  const whenOf = r => `${dateOf(r.at)}, ${new Date(r.at).toTimeString().slice(0, 5)}`;

  /* ---- the pages ---- */
  function drawCover() {
    const l = book.moments,
      eggs = l.filter(m => m.kind === 'egg').length;
    const all = store.met.map(id => store.pack(id)).filter(Boolean);
    return cover(
      {
        name: t('book_name'),
        count: !l.length ? t('book_empty') : l.length === 1 ? t('book_count_1') : t('book_count', { n: l.length, eggs }),
        since: l.length ? t('book_since', { day: dateOf(Math.min(...l.map(m => m.at))) }) : t('book_hint'),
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
  async function drawDays(v) {
    const all = spreads(),
      i = Math.max(0, Math.min(all.length - 1, v.i ?? all.findIndex(x => x.day === all.at(-1).day))),
      { day, moments: l } = all[i],
      at = new Date(`${day}T12:00`),
      kept = book.days[day],
      first = !all[i - 1] || all[i - 1].day !== day,
      stuck = [];
    for (const [n, m] of l.entries()) {
      const f = await film(m.id);
      if (!f) continue;
      const cut = f.cuts[f.still];
      stuck.push({
        id: m.id,
        name: m.name,
        wide: wideAsPhoto(m),
        laid: lay(m, 'photo'),
        cut,
        card: n === 2 && { laid: lay(m, 'card'), cut },
      });
    }
    const often = l.map(m => m.by).sort((a, b) => l.filter(m => m.by === b).length - l.filter(m => m.by === a).length)[0],
      pack = store.pack(often || store.met[0]);
    v.i = i;
    v.day = day;
    v.note = kept?.note || '';
    v.first = first;
    return dayPages(
      {
        at,
        under: `${dateOf(at)}, ${t(`in_${seasonAt(at)}`)}`,
        page: i * 2 + 1,
        season: seasonAt(at),
        feet: often,
        moments: stuck,
        lines: first
          ? [...(kept?.lines || []), ...(kept?.minutes ? [['time', t('book_worked', { time: spelled(kept.minutes, t) })]] : [])]
          : [],
        sits: pack && pose(pack, 'idle', 4, store.wears(pack)),
        first,
        turns: [i > 0, i < all.length - 1],
      },
      t,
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
          head: face(p.id),
        })),
      who = crew.find(c => c.id === (v.who || book.moments.at(-1)?.by)) || crew[0],
      pack = store.pack(who.id),
      all = cardsOf(book.moments, who.id, pack.secrets),
      i = Math.max(0, Math.min(all.length - 1, v.i || 0)),
      { eggs, rest, got, more } = all[i];
    v.who = who.id;
    v.i = i;
    const card = async m => {
      const f = await film(m.id);
      return f && { id: m.id, name: m.name, fresh: m.fresh, laid: lay(m, 'little'), cut: f.cuts[f.still] };
    };
    const shape = ({ egg, nr }) => {
      const [a, f] = bestOf(who.id, egg.id) || [],
        id = a || (pack.anims[egg.id] ? egg.id : [pack.states.idle].flat(2).find(x => pack.anims[x])),
        /* somebody who is away in the middle of it is there before or after */
        there = [0.5, 0.35, 0.65, 0.2, 0.8].map(x => Math.round(pack.total(id) * x)),
        full = x => boxOf(pack.draw(id, x, {}), pack.W, pack.H);
      return { shape: pose(pack, id, f ?? there.find(full) ?? 0), hint: '?', nr: `${nr}/${pack.secrets.length}` };
    };
    const slots = await Promise.all(eggs.map(s => s && (s.m ? card(s.m) : shape(s)))),
      others = await Promise.all(rest.map(m => m && card(m)));
    return cardPages(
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
      },
      t,
    );
  }
  const AS = ['postcard', 'photo', 'card'];
  /* where it can have been: at home with anybody who is in it, on the meadow, and wherever a trip was paid for */
  const small = new Map();
  const placesOf = r => {
    const all = r.who.filter(id => store.pack(id)).flatMap(id => store.backs(id).filter(x => x.open)),
      order = ['place', 'room', 'meadow', 'trip'],
      scenes = [...all].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind)).map(x => x.scene),
      { season, dark, scene: now } = pictures.lookOf(r);
    return [...new Set([...scenes, now])].map(scene => {
      const key = [scene, season, dark].join();
      if (!small.has(key)) small.set(key, pictures.backdrop({ w: 80, h: 46, feet: 41, scene, season, dark }));
      return [scene, placeOf(scene), small.get(key)];
    });
  };
  const choices = (v, r) => [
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
    [t('book_where'), placesOf(r), pictures.lookOf(r).scene, place => ({ place })],
  ];
  const wrap = text => {
    const out = [''];
    for (const w of text.split(' ')) {
      if ((out.at(-1) + w).length > 46) out.push('');
      out[out.length - 1] += `${out.at(-1) ? ' ' : ''}${w}`;
    }
    return out;
  };
  async function drawTaken(v) {
    const m = book.moments.find(x => x.id === v.take),
      f = m && (await film(m.id));
    if (!f) return null;
    v.rec = { ...m, ...f };
    return alone({
      laid: (v.laid = lay(m, v.as)),
      cut: f.cuts[f.still],
      name: m.name,
      under: `${m.names[0]}${m.names.length > 1 ? ` +${m.names.length - 1}` : ''}, ${whenOf(m)}`,
      rows: choices(v, m),
      keys: v.moving
        ? [[t('save'), { save: true }, 1, true]]
        : [
            [t('save'), { save: true }, 0.66, true],
            [t('copy'), { copy: true }, 0.34],
          ],
      more: says ? null : [t(v.sure ? 'book_sure' : 'book_out'), { remove: true }],
      says: says ? wrap(says) : null,
      close: { close: true },
    });
  }
  /* the window that keeps one: v.shots are the last seconds as they were when you pressed */
  function drawKeep(v) {
    const r = (v.rec = v.recs[v.at] ||= pictures.take({ list: v.shots, i: v.at, only: v.only, store, now: v.now, film: false }));
    if (!r) return null;
    if (v.place) r.back = v.place;
    v.laid = lay(r, v.as);
    if (!v.thumbs || v.where !== r.back) {
      v.where = r.back;
      v.thumbs = pictures.thumbs({ list: v.shots, at: v.at, only: v.only, from: v.from, to: v.to, n: THUMBS, look: r });
    }
    const ago = Math.round((v.shots.at(-1).t - v.shots[v.from].t) / 1000);
    return alone({
      laid: v.laid,
      cut: r.cuts[r.still],
      name: t('keepNow'),
      under: `${r.names[0]}${r.names.length > 1 ? ` +${r.names.length - 1}` : ''}, ${whenOf(r)}`,
      rows: choices(v, r),
      keys: [
        v.kept ? [t('book_open'), { open: true }, 0.52, true] : [t('keepIn'), { keep: true }, 0.52, true],
        [t('save'), { save: true }, 0.24],
        [t('copy'), { copy: true }, 0.24],
      ].filter(k => !v.moving || !k[1].copy),
      says: says || v.as === 'card' ? wrap(says || t(`keep_${r.kind}`)) : null,
      close: { close: true },
      strip: {
        ...v.thumbs,
        now: v.thumbs.one(v.at),
        at: ((v.at - v.from) / Math.max(1, v.to - v.from)) * (THUMBS - 1),
        words: [t(ago > 1 ? 'ago' : 'ago_1', { n: ago }), t('dragIt'), t('pressed')],
      },
    });
  }

  /* ---- what the buttons do ---- */
  const go = (next, word = '') => {
    says = word;
    view = next;
    tell();
  };
  const full = v => {
    if (!v.shots) return v.rec;
    const r = pictures.take({ list: v.shots, i: v.at, only: v.only, store, now: v.now, film: true });
    return r && { ...r, back: v.place || r.back };
  };
  const made = (v, as) => {
    const r = full(v),
      o = { t, seen: before(r), face: as === 'postcard' ? face(r.by) : null };
    return v.moving ? pictures.moving(r, as, o) : pictures.png(r, as, o);
  };
  const newId = () => [...crypto.getRandomValues(new Uint8Array(6))].map(b => b.toString(16).padStart(2, '0')).join('');
  async function does(what) {
    const v = view;
    if (!v) return;
    if ('tab' in what) return go({ tab: what.tab });
    if ('who' in what) return go({ tab: 'cards', who: what.who });
    if ('turn' in what) return go({ ...v, i: v.i + what.turn });
    if ('as' in what || 'moving' in what || 'place' in what) {
      if (!('moving' in what) && (v.take || v.kept)) change(v.take || v.kept, what.place ? { back: what.place } : what);
      return go({ ...v, ...what, sure: false });
    }
    if (what.take) {
      const m = book.moments.find(x => x.id === what.take);
      if (m.fresh) change(m.id, { fresh: false });
      return go({ take: m.id, as: m.as, moving: true, back: v });
    }
    if (what.close) return v.back ? go(v.back) : close();
    if (what.open) return go({ tab: 'days' });
    if (what.remove) {
      if (!v.sure) return go({ ...v, sure: true });
      book = { ...book, moments: book.moments.filter(m => m.id !== v.take) };
      films.delete(v.take);
      desktop.say('book', 'remove', v.take);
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
          m = { ...rest, id: newId(), as: v.as, fresh: true },
          ok = await desktop.store({ ...m, cuts: cuts.map(c => c.toDataURL()) });
        if (ok) {
          const { ms, still, ...plain } = m;
          book = { ...book, moments: [...book.moments, plain] };
          changed();
        }
        return word(t(ok ? 'keptIn' : 'keptNot'), { kept: ok && m.id });
      }
      const bytes = await made(v, v.as);
      if (what.copy) return word(t((await desktop.copy(bytes)) ? 'copied' : 'savedNot'));
      const name = await desktop.save(bytes, `${v.rec.names[0]}, ${v.rec.name} ${dayKey(v.rec.at)}`);
      return word(name ? t('savedAs', { file: name }) : name === false ? t('savedNot') : '');
    } catch (e) {
      console.error(e);
      return word(t('savedNot'));
    }
  }
  const close = () => go(null);

  /* ---- on the screen ---- */
  /* It is as large as fits, in whole pixels of the screen, or halves where a whole one would be too small */
  const sizeOf = (w, hi) => {
    const { w: W, h: H } = room(),
      d = window.devicePixelRatio || 1,
      fit = Math.min((W * d) / w, (H * d) / hi),
      k = fit < 2 ? Math.floor(fit * 2) / 2 : Math.floor(fit);
    return Math.max(1, Math.min(k, Math.round(2 * d))) / d;
  };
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
  function View() {
    const [, again] = React.useReducer(n => n + 1, 0),
      [done, set] = React.useState(null),
      [side, turn] = React.useState(1), // which half shows where both don't fit
      root = React.useRef(null),
      sheet = React.useRef(null),
      run = React.useRef(0);
    tell = again;
    const v = view;
    React.useEffect(() => {
      const n = ++run.current;
      if (!v) {
        set(null);
        return;
      }
      (async () => {
        await Promise.all([loaded, pictures.ready()]);
        const p = v.shots
          ? drawKeep(v)
          : v.take
            ? await drawTaken(v)
            : v.tab === 'cards'
              ? await drawCards(v)
              : v.tab === 'days'
                ? await drawDays(v)
                : drawCover();
        if (n !== run.current) return;
        if (!p) return go(v.back || null);
        v.print = p;
        const { w: W } = room(),
          open = p.w === BOOK.w,
          half = open && W < BOOK.w * 1.5,
          k = sizeOf(half ? p.w / 2 + 16 : p.w, p.h),
          d = window.devicePixelRatio || 1,
          fine = Math.ceil(k * d);
        set({ v, p, k, half, picture: printBook(p, fine) });
      })().catch(e => {
        console.error(e);
        go(null);
      });
    }, [v]);
    /* where only one page fits: the left one first, for a day begins there and so do the easter eggs */
    React.useEffect(() => turn(0), [v?.tab, v?.who]);
    React.useLayoutEffect(() => {
      const c = sheet.current;
      if (!c || !done) return;
      c.width = done.picture.width;
      c.height = done.picture.height;
      c.getContext('2d').drawImage(done.picture, 0, 0);
    }, [done]);
    React.useEffect(() => {
      if (done) root.current?.focus({ preventScroll: true });
    }, [!!done]);
    if (!v || !done) return null;
    const { p, k, half } = done,
      from = half && side ? p.w / 2 - 8 : 0,
      w = half ? p.w / 2 + 8 : p.w;
    const key = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        return does({ close: true });
      }
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!by || e.target.tagName === 'TEXTAREA') return undefined;
      if (v.shots) return move(v.at + by);
      if (half && side !== (by > 0 ? 1 : 0)) return turn(by > 0 ? 1 : 0);
      if (p.spots.some(s => s.does.turn === by)) {
        turn(by > 0 ? 0 : 1);
        return does({ turn: by });
      }
      return undefined;
    };
    const move = at => {
      const to = Math.max(v.from, Math.min(v.to, Math.round(at)));
      if (to !== v.at) go({ ...v, at: to, kept: false });
    };
    const drag = e => {
      if (!(e.buttons & 1) && e.type !== 'pointerdown') return;
      if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId);
      const b = e.currentTarget.getBoundingClientRect(),
        each = 1 / THUMBS,
        f = ((e.clientX - b.left) / b.width - each / 2) / (1 - each);
      move(v.from + f * (v.to - v.from));
    };
    /* the buttons stay under the pointer when another kind of picture makes the window wider or taller */
    const { w: W, h: H } = room(),
      tall = p.h * k;
    if (p.w !== BOOK.w && !v.tab) v.seat ||= [(W + w * k) / 2, (H - tall) / 2];
    const [right, top] = v.seat || [],
      shift = v.seat && {
        left: Math.round(Math.max(0, right - w * k) - (W - w * k) / 2),
        top: Math.round(Math.min(H - tall, top) - (H - tall) / 2),
      };
    const at = s => ({ left: s.x * k, top: s.y * k, width: s.w * k, height: s.h * k });
    return h(
      'div',
      {
        ref: root,
        className: `pxm-book${p.w === BOOK.w ? '' : ' pxm-one'}`,
        role: 'dialog',
        'aria-label': t(v.shots ? 'keepNow' : 'book'),
        tabIndex: -1,
        onKeyDown: key,
        style: { width: w * k, height: tall, ...shift },
      },
      h(
        'div',
        { className: 'pxm-leaf', style: { width: p.w * k, height: p.h * k, left: -from * k } },
        h('canvas', { ref: sheet, 'aria-hidden': true, style: { left: 0, top: 0, width: p.w * k, height: p.h * k } }),
        v.moving && done.v === v && v.laid && h(Moving, { v, k }),
        p.spots.map((s, i) =>
          h('button', {
            key: `${JSON.stringify(s.does)}${i}`,
            type: 'button',
            'aria-label': s.label === 'close' ? t('book_close') : s.label,
            'aria-pressed': 'on' in s ? !!s.on : undefined,
            title: s.does.take || s.does.who ? s.label : undefined,
            style: at(s),
            onClick: () => does(s.does),
          }),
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
      p.w === BOOK.w &&
        h('button', {
          type: 'button',
          className: 'pxm-shut',
          'aria-label': t('book_close'),
          style: half ? undefined : { top: 44 * k - 40, right: (BOOK.w - 700) * k },
          onClick: () => does({ close: true }),
        }),
      /* the ribbons are on the right page, so the left one has them down here */
      half &&
        h(
          'div',
          { className: 'pxm-half' },
          !side && v.tab !== 'days' && h('button', { type: 'button', onClick: () => does({ tab: 'days' }) }, t('book_days')),
          h('button', { type: 'button', 'aria-label': t('book_other'), onClick: () => turn(side ? 0 : 1) }, side ? '‹' : '›'),
          !side && v.tab !== 'cards' && h('button', { type: 'button', onClick: () => does({ tab: 'cards' }) }, t('book_cards')),
        ),
    );
  }
  return {
    View,
    close,
    get open() {
      return !!view;
    },
    get days() {
      return book.days;
    },
    writeDay,
    loaded,
    /* the closed book first, unless you ask for a page */
    show: tab => go({ tab: tab || 'cover' }),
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
