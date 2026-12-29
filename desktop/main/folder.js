/* The book of moments in a folder that is somewhere else: ComfyUI's one for user files, or that of Claude, which only the other half of
   the plugin can reach. moments.json is the list, days.json what is written about each day, and <id>.json one moment with its
   pictures. It gives the book what the desktop app's own window gives it there, see plugin/src/book.js. */
import { DAY, ID, MOST, changed, cleanDays, cleanFilm, cleanList, cleanMoment, over, withDay } from './moment.js';

const TRIES = 6;
/* files: get(name) gives an answer or null when there is none, put(name, text), del(name), names() of the book's folder. An error with
   `stale` says that somebody else wrote it since it was read: then all of it is done once more
   film: what makes sure that the pictures of a moment are pictures   locks: what keeps other windows of ours waiting, or false */
export function createAlbumKeep(files, { now = Date.now, film = cleanFilm, locks = globalThis.navigator?.locks } = {}) {
  const at = name => `book/${name}.json`;
  /* nothing when there is no such file, and `broken` when it isn't whole */
  const read = async (name, broken) => {
    const r = await files.get(at(name));
    return r ? r.json().catch(() => broken) : null;
  };
  const write = (name, value) => files.put(at(name), JSON.stringify(value));
  /* each moment stands in its own file as well, so half a list is no lost book */
  const list = async () => {
    const l = await read('moments', false);
    if (l !== false) return cleanList(l);
    const all = [];
    for (const n of await files.names()) if (ID.test(n)) all.push(await read(n));
    return cleanList(all).sort((a, b) => a.at - b.at);
  };
  /* One after the other, and never at the same time as another window of ours: each reads the list once more before it writes */
  let last = Promise.resolve();
  const turn = fn => {
    const again = async (n = 1) => {
        try {
          return await fn();
        } catch (e) {
          if (!e?.stale || n === TRIES) throw e;
          return again(n + 1);
        }
      },
      mine = last.then(() => (locks ? locks.request('pixel-mascots-book', () => again()) : again()));
    last = mine.catch(e => console.error('Pixel Mascots:', e));
    return mine;
  };
  const does = {
    async add(raw) {
      const m = cleanMoment(raw),
        f = film(raw),
        l = await list();
      if (!m || !f || l.length >= MOST || l.some(x => x.id === m.id)) return false;
      await write(m.id, { ...m, ...f }); // the pictures first: a moment in the list always has some
      await write('moments', [...l, m]);
      return true;
    },
    async change(id, x) {
      const l = await list();
      if (l.some(m => m.id === id))
        await write(
          'moments',
          l.map(m => (m.id === id ? changed(m, x) : m)),
        );
    },
    async remove(id) {
      const l = await list();
      if (!l.some(m => m.id === id)) return;
      await write(
        'moments',
        l.filter(m => m.id !== id),
      );
      await files.del(at(id));
    },
    async day(day, value) {
      if (DAY.test(day)) await write('days', withDay(cleanDays(await read('days')), day, value));
    },
  };
  let tidy = false;
  return {
    book: () =>
      turn(async () => {
        let moments = await list();
        const old = tidy ? [] : moments.filter(m => over(m, now()));
        tidy = true;
        if (old.length) {
          await write('moments', (moments = moments.filter(m => !old.includes(m))));
          for (const m of old) await files.del(at(m.id));
        }
        return { moments, days: cleanDays(await read('days')) };
      }),
    async film(id) {
      const f = ID.test(id) && film(await read(id));
      if (!f) throw new Error('not here');
      return f;
    },
    store: m =>
      turn(() => does.add(m)).then(
        ok => ok,
        () => false,
      ),
    say: (_, what, ...x) => void turn(() => does[what](...x)).catch(() => {}),
  };
}
