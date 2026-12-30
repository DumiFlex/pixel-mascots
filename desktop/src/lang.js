/* The languages of the app: what the plugin says, and on top of it what is only said here. lang/<id>.json has
     words     what is in words.js, and linux, mac, noWindows and noOver what has another name there
     texts     what isn't said by a key, as in the plugin's lang.js */
import { LANGS } from '../../plugin/src/lang.js';
import de from './lang/de.json';
import es from './lang/es.json';
import fr from './lang/fr.json';
import ja from './lang/ja.json';
import pt from './lang/pt.json';
import ru from './lang/ru.json';
import zh from './lang/zh.json';
import { LINUX, MAC, NO_OVER, NO_WINDOWS, WORDS } from './words.js';

const MINE = { de, es, fr, ja, pt, ru, zh };
/* what has another name on this computer */
const where = can => [
  can.linux && 'linux',
  can.mac && 'mac',
  !can.windows && 'noWindows',
  !(can.over && can.windows) && 'noOver',
];
export const english = can =>
  Object.assign({}, WORDS, ...where(can).map(k => ({ linux: LINUX, mac: MAC, noWindows: NO_WINDOWS, noOver: NO_OVER })[k]));
export const langs = (can = { windows: true, over: true }) =>
  Object.fromEntries(
    Object.entries(LANGS).map(([id, { words, texts }]) => [
      id,
      {
        words: Object.assign({}, words, MINE[id].words, ...where(can).map(k => MINE[id][k])),
        texts: { ...texts, ...MINE[id].texts },
      },
    ]),
  );
