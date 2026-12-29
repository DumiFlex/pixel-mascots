/* Who left a tip and wants to be named: the list behind the gallery on the website and in the book of the desktop app. It isn't part
   of either. It is one file on a branch of its own, so a new name needs no new version: docs/gallery.md says how one gets on it.
   No drawing in here: that is draw.js. */
export const LIST = 'https://raw.githubusercontent.com/DumiFlex/pixel-mascots/gallery/gallery.json';
export const MOST = 1000, // names
  LONG = 24, // letters of one
  LARGE = 300000; // letters of the whole file
const DAY = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  USER = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i,
  WHO = /^[a-z][a-z0-9-]{0,30}$/,
  PLACE = /^(room:)?[a-z]{2,20}$/;

/* one line of plain letters: nothing that can't be seen or turns the line round, and no towers of accents */
export const nameOf = x =>
  typeof x === 'string'
    ? [
        ...x
          .normalize('NFC')
          .replace(/\s+/g, ' ')
          .replace(/[\p{C}\u2028\u2029]/gu, '')
          .replace(/(\p{M}{2})\p{M}+/gu, '$1')
          .trim(),
      ]
        .slice(0, LONG)
        .join('')
        .trim()
    : '';
/* what the fewest of them have, so that not everybody gets the same. all: in which order it goes round */
export const rarest = (donors, key, all) =>
  all.reduce((best, x) => {
    const [n, m] = [x, best].map(v => donors.filter(d => d?.[key] === v).length);
    return n < m ? x : best;
  });
const matching = (x, like) => (typeof x === 'string' && like.test(x) ? x : '');
/* { name, on, mascot, place, link }, each of them '' when it isn't there or isn't right */
/* Tom and tom are the same one */
export const same = (a, b) => nameOf(a).toLowerCase() === nameOf(b).toLowerCase();
const cleanOne = x => ({
  name: nameOf(x.name),
  on: matching(x.on, DAY),
  mascot: matching(x.mascot, WHO),
  place: matching(x.place, PLACE),
  link: matching(x.github, USER) && `https://github.com/${x.github}`,
});
/* Whatever is in the file, as a list of donors in the order they came. One without a day came with the one before it, and several of
   one day stay as they are in the file */
export function clean(raw) {
  const l = Array.isArray(raw?.donors) ? raw.donors : [];
  let day = '';
  return l
    .filter(x => x && typeof x === 'object')
    .slice(0, MOST)
    .map(x => {
      const d = cleanOne(x);
      return [(day = d.on || day), d];
    })
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([, d]) => d);
}
/* '2026-12-29' as 29/12/2026 */
export const dayOf = on => on.split('-').reverse().join('/');

/* Always the same for the same donor, so nobody's picture changes when somebody else comes or goes */
const seed = d => [...`${d.name}${d.on}`].reduce((n, c) => (Math.imul(n, 31) + c.codePointAt(0)) >>> 0, 7);
export const PLACES = [
  'harbour',
  'beach',
  'street',
  'pond',
  'woods',
  'clouds',
  'site',
  'spring',
  'rainforest',
  'moon',
  'cabin',
  'city',
  'cave',
  'desert',
  'meadow',
];
/* who is in the picture: the one they wanted, as long as this version knows it. packs: everybody there is */
export const mascotOf = (d, packs) => packs.find(p => p.id === d.mascot) || packs[seed(d) % packs.length];
export const placeOf = (d, scenes) => (scenes.includes(d.place) ? d.place : PLACES[(seed(d) >>> 4) % PLACES.length]);
export const frameOf = d => (seed(d) >>> 9) % 4;

/* ---- for the form on GitHub (tools/gallery.mjs): the file itself, before and after ---- */
export function add(raw, { name, github = '', mascot = '', place = '', on }) {
  const l = Array.isArray(raw?.donors) ? raw.donors : [],
    d = { name: nameOf(name), on, ...(mascot && { mascot }), ...(place && { place }), ...(github && { github }) };
  if (!d.name) throw new Error('there is no name');
  if ([...String(name).trim()].length > LONG) throw new Error(`the name is longer than ${LONG} letters`);
  if (!DAY.test(on)) throw new Error('the day has to look like 2026-12-29');
  if (github && !USER.test(github)) throw new Error('that is no name on GitHub (only the name, not the address)');
  const at = l.findIndex(x => same(x?.name, d.name));
  /* somebody who is on it already keeps their place, only what is new about them changes */
  if (at >= 0) return { donors: l.map((x, i) => (i === at ? { ...x, ...d, on: x.on || on } : x)) };
  const after = l.findLastIndex(x => !(x?.on > on)) + 1;
  return { donors: [...l.slice(0, after), d, ...l.slice(after)] };
}
/* The very first keeps the place in the middle without a name, or the second one would hang there as the very first */
export function remove(raw, name) {
  const l = Array.isArray(raw?.donors) ? raw.donors : [],
    at = l.findIndex(x => same(x?.name, name));
  if (!nameOf(name) || at < 0) throw new Error('nobody on the list is called that');
  const first = same(clean(raw)[0].name, name);
  return { donors: first ? l.map((x, i) => (i === at ? { on: x.on } : x)) : l.filter((_, i) => i !== at) };
}
