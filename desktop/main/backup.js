/* One file with everything in it: settings, progress, reminders and the book. To move to another computer, or just in case */
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { cleanOwn } from './files.js';
import * as clocks from './timer.js';

const WHAT = 'pixel-mascots-backup',
  LARGEST = 1024 ** 3; // unpacked: more than a full book
const thing = x => !!x && typeof x === 'object' && !Array.isArray(x);

export const packed = (store, book, version, now) =>
  gzipSync(
    JSON.stringify({
      what: WHAT,
      form: 1,
      version,
      at: now,
      settings: store.read('settings'),
      save: store.read('save'),
      app: store.read('app'),
      time: store.read('time'),
      book: book.pack(),
    }),
  );
/* One a week by itself, in a folder of the app, and the last three of them. A name is the day it was made: 2026-12-30 */
const WEEK = 7 * 864e5,
  KEPT = 3,
  NAME = /^\d{4}-\d\d-\d\d$/;
export function weekly(dir) {
  const file = name => path.join(dir, `${name}.mascots`),
    /* newest first */
    list = () => {
      try {
        return fs
          .readdirSync(dir)
          .filter(f => f.endsWith('.mascots') && NAME.test(f.slice(0, -8)))
          .map(f => f.slice(0, -8))
          .sort()
          .reverse();
      } catch {
        return []; // none yet
      }
    };
  return {
    list,
    /* a day in the future: the clock was wrong when it was made, so it says nothing */
    due(now) {
      const [last] = list(),
        age = last ? now - Date.parse(`${last}T00:00`) : WEEK;
      return age >= WEEK || age < -864e5;
    },
    keep(bytes, now) {
      const d = new Date(now),
        name = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
      fs.mkdirSync(dir, { recursive: true });
      /* whole or not at all, and an old one goes only once the new one is there */
      fs.writeFileSync(`${file(name)}.new`, bytes);
      fs.renameSync(`${file(name)}.new`, file(name));
      for (const x of list()
        .filter(x => x !== name)
        .slice(KEPT - 1))
        fs.rmSync(file(x), { force: true });
    },
    /* where it is, or '' when there is none of that name */
    at: name => (list().includes(name) ? file(name) : ''),
  };
}
/* what is in it, or null when it is something else or broken */
export function unpacked(bytes) {
  try {
    const x = JSON.parse(gunzipSync(bytes, { maxOutputLength: LARGEST }).toString('utf8'));
    return x?.what === WHAT && x.form === 1 && thing(x.save) && thing(x.settings) ? x : null;
  } catch {
    return null;
  }
}
/* in place of everything that is there. Which programs they stay away from comes along, starting with Windows doesn't */
export function restore(x, store, book, now) {
  store.write('settings', x.settings);
  store.write('save', x.save);
  store.write('app', cleanOwn(x.app));
  store.write('time', clocks.clean(x.time, now));
  book.unpack(x.book);
}
