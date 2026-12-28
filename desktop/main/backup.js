/* One file with everything in it: settings, progress, reminders and the book. To move to another computer, or just in case */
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
