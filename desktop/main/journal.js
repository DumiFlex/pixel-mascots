/* The book on the disk: every moment that was kept, one file each, and a list of them. A broken file never stops the app, see
   moment.js. No Electron in here. */
import fs from 'node:fs';
import path from 'node:path';
import { files } from './files.js';
import { DAY, ID, MOST, changed, cleanDays, cleanFilm, cleanList, cleanMoment, over, unique, withDay } from './moment.js';

export { cleanMoment };
export function journal(dir, now = Date.now()) {
  const own = files(dir),
    film = files(path.join(dir, 'moments'));
  let moments = cleanList(own.read('moments')),
    days = cleanDays(own.read('days'));
  /* another window of the same program may have written since */
  const list0 = path.join(dir, 'moments.json'),
    stamp = () => {
      const s = fs.statSync(list0, { throwIfNoEntry: false });
      return s ? `${s.mtimeMs} ${s.size} ${s.ino}` : '';
    };
  let seen = stamp();
  const write = () => {
      own.write('moments', moments);
      seen = stamp();
    },
    fresh = () => {
      if (seen === stamp()) return;
      seen = stamp();
      moments = cleanList(own.read('moments'));
    };
  const drop = id => {
    for (const end of ['.json', '.json.old']) fs.rmSync(path.join(dir, 'moments', id + end), { force: true });
  };
  const old = moments.filter(m => over(m, now));
  if (old.length) {
    moments = moments.filter(m => !old.includes(m));
    write();
    for (const m of old) drop(m.id);
  }
  return {
    all() {
      fresh();
      days = cleanDays(own.read('days'));
      return { moments, days };
    },
    film: id => (ID.test(id) ? cleanFilm(film.read(id)) : null),
    /* false when it can't be kept: there is no room, or something is wrong with it */
    add(raw) {
      const m = cleanMoment(raw),
        f = cleanFilm(raw);
      fresh();
      if (!m || !f || moments.length >= MOST || moments.some(x => x.id === m.id)) return false;
      film.write(m.id, f); // the pictures first: a moment in the list always has some
      moments = [...moments, m];
      write();
      return true;
    },
    /* what you chose for it, or that you have seen it */
    change(id, x) {
      fresh();
      moments = moments.map(m => (m.id === id ? changed(m, x) : m));
      write();
    },
    remove(id) {
      fresh();
      if (!moments.some(m => m.id === id)) return;
      moments = moments.filter(m => m.id !== id);
      write();
      drop(id);
    },
    day(day, value) {
      if (!DAY.test(day)) return;
      days = withDay(cleanDays(own.read('days')), day, value);
      own.write('days', days);
    },
    /* everything, for the backup, and everything from one */
    pack: () => ({ moments: moments.map(m => ({ ...m, ...cleanFilm(film.read(m.id)) })).filter(m => m.cuts), days }),
    unpack(raw) {
      const l = unique(
          (Array.isArray(raw?.moments) ? raw.moments.slice(0, MOST) : []).filter(x => cleanMoment(x) && cleanFilm(x)),
        ),
        old = moments;
      for (const m of l) film.write(m.id, cleanFilm(m));
      moments = l.map(cleanMoment);
      days = cleanDays(raw?.days);
      write();
      own.write('days', days);
      for (const m of old) if (!moments.some(x => x.id === m.id)) drop(m.id);
    },
  };
}
