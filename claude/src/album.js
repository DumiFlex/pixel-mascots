/* The book of moments in Claude: the same book, camera and bird as everywhere (desktop/src). There is no page here, so each page
   of the book is drawn as one picture (desktop/src/flat) that the panel shows, and the hooks keep what is in it (shelf.js). It is
   a file of its own, because a mod may not load one over 1 MB. */
import { createAlbumKeep } from '../../desktop/main/folder.js';
import { createAlbum } from '../../desktop/src/album.js';
import { createDiary } from '../../desktop/src/diary.js';
import { breaks } from '../../desktop/src/flat/breaks.js';
import { createFlat } from '../../desktop/src/flat/book.js';
import { cleanFlat, pack, textOf, unpack } from '../../desktop/src/flat/film.js';
import { later } from '../../desktop/src/flat/later.js';
import { sheet } from '../../desktop/src/flat/sheet.js';
import { Moments } from '../../desktop/src/moments.js';
import { Photographer } from '../../desktop/src/photographer.js';
import { inbox, outbox, unwrap, wrap } from './mail.js';

const PIECE = 80000; // characters in one post, of the 100000 it may have

/* store: the mascots   t: words   changed(): the panel shows something old   wake(): there is something to send */
export function createBook({ store, t, changed, wake }) {
  const run = Math.random().toString(36).slice(2, 8), // who asks: after a fault there is a new stage, and old answers are not for it
    out = outbox(PIECE, `${run}-`),
    came = inbox(),
    asked = new Map(); // what the hooks haven't answered yet
  let calls = 0,
    told = [], // the pieces of theirs that are here
    said = told, // and which of them they know about
    saidAt = 0,
    here = false, // they can keep pictures
    room = { w: 700, h: 560, cw: 8, ch: 20 };
  const send = (head, body) => {
    out.send(wrap({ run, ...head }, body));
    wake();
  };
  const call = (head, body) =>
    new Promise((ok, no) => {
      asked.set(++calls, [ok, no]);
      send({ re: calls, ...head }, body);
    });

  /* ---- the folder ---- */
  const lists = new Map(); // which version of a list was read last. The pictures of a moment are written once and never again
  const files = {
    async get(at) {
      const name = nameOf(at),
        [{ none, version }, text] = await call({ do: 'get', name });
      if (!ID.test(name)) lists.set(name, version);
      return none ? null : { json: async () => JSON.parse(text) };
    },
    async put(at, text) {
      const name = nameOf(at),
        [{ stale, version }] = await call({ do: 'put', name, version: ID.test(name) ? undefined : lists.get(name) }, text);
      if (stale) throw Object.assign(new Error('somebody else wrote it'), { stale });
      if (!ID.test(name)) lists.set(name, version);
    },
    del: at => call({ do: 'del', name: nameOf(at) }),
    names: async () => (await call({ do: 'names' }))[0].names,
  };
  const keep = createAlbumKeep(files, { film: cleanFlat, locks: null });
  const desktop = {
    ...keep,
    book: () =>
      keep.book().then(
        b => {
          here = true;
          changed();
          return b;
        },
        () => null,
      ),
    async store({ cuts, ms, still, poses, dark, ...plain }) {
      const rest = () => new Promise(r => setTimeout(r));
      return here && keep.store({ ...plain, film: await pack({ cuts, ms, still, poses, dark }, rest) });
    },
    film: async id => unpack((await keep.film(id)).film),
    async save(bytes, called) {
      const end = bytes[0] === 0x47 ? '.gif' : '.png',
        [{ called: as }] = await call({ do: 'save', name: called.endsWith(end) ? called : called + end }, textOf(bytes));
      return `Downloads/${as}`;
    },
  };

  /* ---- the book ---- */
  const moments = new Moments(() => store.world);
  const album = createAlbum({
    React: null,
    store,
    desktop,
    moments,
    shares: false,
    stills: true,
    copies: false, // a mod has no way to the clipboard for a picture
    later,
    cached: 3,
    t,
    room: () => ({ w: room.w, h: room.h }),
    changed,
  });
  let pages = 0,
    last = ''; // the picture that is there already
  const flat = createFlat({
    album,
    words: t,
    async show(x) {
      const n = ++pages;
      if (!x) {
        last = '';
        return send({ page: null });
      }
      const { picture, w, h, spots, name, note, says, turns } = x,
        columns = Math.max(1, Math.min(255, Math.ceil(w / room.cw))),
        rows = Math.max(1, Math.min(255, Math.ceil(h / room.ch)));
      /* The panel counts in cells and puts a picture in the middle of them. So this one ends where a cell ends */
      const rest = breaks(r => setTimeout(r)),
        fine = picture.width / w,
        width = Math.max(picture.width, Math.round(columns * room.cw * fine)),
        height = Math.max(picture.height, Math.round(rows * room.ch * fine)),
        px = new Uint32Array(width * height);
      for (let y = 0; y < picture.height; y++) px.set(picture.px.subarray(y * picture.width, (y + 1) * picture.width), y * width);
      await rest();
      const text = textOf(await sheet({ width, height, px }, rest));
      if (n !== pages) return undefined;
      const same = text === last;
      last = text;
      const near = ({ x: a, y: b, w: wide, h: high, ...rest }) => ({
        ...rest,
        x: Math.round(a),
        y: Math.round(b),
        w: Math.round(wide),
        h: Math.round(high),
      });
      return send(
        {
          page: {
            columns,
            rows,
            w,
            h,
            spots: spots.map(near),
            name: name?.text,
            note: note && [note.day, note.text],
            says,
            turns,
          },
          same,
        },
        same ? '' : text,
      );
    },
  });

  const photographer = new Photographer({
    world: () => (here ? store.world : null),
    list: () => moments.list,
    on: () => store.settings.photos,
    hush: () => album.open,
    known: (id, egg) => !!store.save.pets?.[id]?.secrets?.includes(egg),
    pictured: on => album.pictured(on),
    /* there is no question here, only the number on the book */
    taken: x => album.shoot(x).catch(e => (console.error(e), null)),
    asking: () => false,
    missed: () => 0,
  });
  moments.start();
  photographer.start();
  const diary = createDiary({ store, t, days: () => album.days, write: album.writeDay });

  /* ---- what the panel asks for ---- */
  const does = {
    open(size) {
      room = { ...room, ...size };
      last = '';
      album.refresh().catch(() => {});
      album.show();
    },
    room(size) {
      room = { ...room, ...size };
      album.fit();
    },
    close: () => album.close(),
    press: n => flat.press(n),
    step: by => flat.step(by),
    rename: text => flat.rename(text),
    write(day, text, draw) {
      flat.write(day, text);
      if (draw) flat.draw();
    },
    keep() {
      if (album.keep()) return;
      send({ page: null, nobody: true });
    },
  };
  return {
    /* what the panel shows of it: nothing while there is no place for pictures */
    get menu() {
      return here ? { news: album.news } : undefined;
    },
    ask: (what, ...x) => does[what]?.(...x),
    /* mail: { got: the pieces of ours that arrived, down: one of theirs } */
    hear({ got, down }, now) {
      if (got) out.got(got);
      if (!down) return;
      if (told.includes(down[0])) {
        if (now - saidAt > 1000) said = null; // they haven't heard that it is here
        return;
      }
      told = [...told, down[0]].slice(-8);
      wake();
      const text = came.take(down);
      if (text === null) return;
      const [head, body] = unwrap(text);
      if (head.run !== run) return;
      const [ok, no] = asked.get(head.re) || [];
      asked.delete(head.re);
      if (head.error) no?.(new Error(head.error));
      else ok?.([head, body]);
    },
    /* what goes with the next post, if anything does */
    next(now) {
      const piece = out.next(now),
        fresh = said !== told;
      if (!piece && !fresh) return null;
      said = told;
      saidAt = now;
      return { piece, got: told };
    },
    refresh: () => album.refresh().catch(() => {}),
    album,
    photographer,
    moments,
    diary,
  };
}
const ID = /^[0-9a-f]{12}$/,
  nameOf = at => at.replace(/^book\/|\.json$/g, '');
