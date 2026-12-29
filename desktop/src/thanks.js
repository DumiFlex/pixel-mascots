/* Who left a tip: asked for once a day, together with the newest version and with the same switch, and remembered on this computer in
   between. So a new name needs no new version, and the gallery is there without a connection too. */
import { clean } from '../../player/gallery/list.js';

const KEY = 'pixel-mascots-desktop.gallery',
  HOUR = 36e5;
/* ask(): the file with the list   wanted(): whether anything may be asked   tell(): there is something new */
export function createThanks({ ask, wanted, tell, wait = 20000, now = Date.now, kept = localStorage }) {
  let have = {},
    donors = [],
    busy = false;
  const take = x => {
    have = x;
    donors = clean(x.list);
  };
  try {
    take(JSON.parse(kept.getItem(KEY)) || {});
  } catch {
    /* not there, or broken: it is asked for again */
  }
  async function look() {
    const age = now() - have.at;
    if (busy || !wanted() || (age >= 0 && age < (have.failed ? HOUR : 24 * HOUR))) return;
    busy = true;
    try {
      take({ at: now(), list: await ask() });
    } catch {
      take({ at: now(), list: have.list, failed: true }); // no connection: who was known before still is
    }
    busy = false;
    try {
      kept.setItem(KEY, JSON.stringify(have));
    } catch {
      /* full: then it is asked for again next time */
    }
    tell();
  }
  const timers = [setTimeout(look, wait), setInterval(look, HOUR)];
  return {
    look,
    /* for trying it out: with these names */
    put(list) {
      take({ at: now(), list });
      tell();
    },
    get donors() {
      return donors;
    },
    /* has anybody ever told us? */
    get known() {
      return !!have.list;
    },
    stop() {
      clearTimeout(timers[0]);
      clearInterval(timers[1]);
    },
  };
}
