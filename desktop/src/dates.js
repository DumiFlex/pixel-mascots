/* Days, months and lists in the language the words are in */
import { language } from '../../plugin/src/words.js';

const made = new Map();
/* English is the one with the day first, as everywhere in here */
const form = (kind, o) => {
  const lang = language(),
    key = `${lang} ${JSON.stringify(o)}`;
  if (!made.has(key)) made.set(key, new Intl[kind](lang === 'en' ? 'en-GB' : lang, o));
  return made.get(key);
};
const day = o => form('DateTimeFormat', o);
/* 29 December 2026 */
export const longDate = at => day({ day: 'numeric', month: 'long', year: 'numeric' }).format(at);
export const weekday = at => {
  const s = day({ weekday: 'long' }).format(at);
  return s[0].toUpperCase() + s.slice(1);
};
/* DEC, for the leaf of a calendar */
export const month = at => {
  const s = day({ month: 'short' }).format(at).replace('.', '').toUpperCase();
  return /^\d/.test(s) ? s : s.slice(0, 3);
};
export const both = list => form('ListFormat', { type: 'conjunction' }).format(list);
/* what a thing is called in the middle of a sentence. German writes it with a capital there too */
export const low = s => (language() === 'de' ? s : s.toLowerCase());
