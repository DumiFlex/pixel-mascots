/* Who left a tip and wants to be named: the list behind the gallery on the website and in the book of the desktop app. It isn't part
   of either. It is one file on a branch of its own, so a new name needs no new version: docs/gallery.md says how one gets on it.
   No drawing in here: that is draw.js. */
import { fits, pieces, slotOf } from '../wear.js';

export const LIST = 'https://raw.githubusercontent.com/DumiFlex/pixel-mascots/gallery/gallery.json';
export const MOST = 1000, // names
  LONG = 24, // letters of one
  LARGE = 300000; // letters of the whole file
const DAY = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  USER = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i,
  WHO = /^[a-z][a-z0-9-]{0,30}$/,
  PLACE = /^(room:)?[a-z]{2,20}$/,
  WEAR = /^[a-z][a-z0-9-]{0,30}(\+[a-z][a-z0-9-]{0,30}){0,2}$/;
/* from any tip at all to a large one. Which is which is nobody's business but the donor's, so it is written down nowhere in here */
export const FRAMES = ['plain', 'carved', 'silver', 'gold'],
  /* a heart: gives every month, a star: also helped in another way */
  SIGNS = ['heart', 'star'],
  COURT = 'court'; // what only the very first is painted in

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
/* Tom and tom are the same one */
export const same = (a, b) => nameOf(a).toLowerCase() === nameOf(b).toLowerCase();
/* { name, on, mascot, colour, wear, place, frame, sign, link }, each of them '' when it isn't there or isn't right */
const cleanOne = x => ({
  name: nameOf(x.name),
  on: matching(x.on, DAY),
  mascot: matching(x.mascot, WHO),
  colour: matching(x.colour, WHO),
  wear: matching(x.wear, WEAR),
  place: matching(x.place, PLACE),
  frame: FRAMES.includes(x.frame) ? x.frame : '',
  sign: SIGNS.includes(x.sign) ? x.sign : '',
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
const seed = (d, what = '') =>
  [...`${what}${d.name}${d.on}`].reduce((n, c) => Math.imul(n ^ c.codePointAt(0), 16777619) >>> 0, 2166136261) >>> 3;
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
export const placeOf = (d, scenes) => (scenes.includes(d.place) ? d.place : PLACES[seed(d, 'place') % PLACES.length]);
/* not what other plugins and the snail bring (with a colon in the id): that comes later, or never, and everybody would change clothes */
export const ours = id => !id.includes(':');
/* everything it can put on, without what only the very first gets */
export const wearsOf = pack => pack.wear.map(w => w.id).filter(id => id !== COURT && ours(id));
/* sorted, because the wardrobe puts its things in another order once the player runs, and nobody should change clothes for that */
const pick = (l, n) => [...l].sort()[Math.floor(n * l.length)];
/* any colour and any outfit, sometimes a hat and something round the neck. dice(): from 0 to 1 */
export function anyLook(pack, dice = Math.random) {
  const { neck = [], head = [], hand = [] } = pack.slots || {},
    bare = pack.wear[0].id,
    two = [neck, dice() < 0.8 || !hand.length ? head : hand].map(l => l.filter(x => x !== bare && ours(x))),
    wear = dice() < 0.35 && two.every(l => l.length) ? two.map(l => pick(l, dice())).join('+') : pick(wearsOf(pack), dice());
  return {
    colour: pick(
      pack.colours.map(c => c.id),
      dice(),
    ),
    wear,
  };
}
/* What they wanted it to look like. What they left open is made up, and stays like that */
export function lookOf(d, pack) {
  let n = 0;
  const any = anyLook(pack, () => (seed(d, `look${n++}`) % 1000) / 1000),
    theirs = d.mascot === pack.id; // an older version has somebody else instead, and nothing of this fits
  return {
    colour: theirs && pack.colours.some(c => c.id === d.colour) ? d.colour : any.colour,
    wear: theirs && d.wear && fits(pack, d.wear) ? d.wear : any.wear,
  };
}
/* the very first is king, in their colour, and in something else only when they wanted that */
export const kingOf = (d, packs) => packs.find(p => p.id === d.mascot) || packs.find(p => p.id === 'bruno') || packs[0];
export const kingLook = (d, pack) => {
  const theirs = d.mascot === pack.id;
  return {
    colour: theirs && pack.colours.some(c => c.id === d.colour) ? d.colour : pack.colours[0].id,
    wear: theirs && d.wear && fits(pack, d.wear) ? d.wear : COURT,
  };
};

/* ---- a wish, as one line that fits into the message with a tip: mascot / colour / outfit / place ----
   `-` or nothing is: whatever you like */
export const wishOf = ({ mascot, colour, wear, place }) => [mascot, colour, wear, place].map(x => x || '-').join(' / ');
/* The other way round. By what they are called or by their short names, and with a message when something isn't there.
   packs: everybody there is, places: { id: what it is called } */
export function readWish(line, packs, places) {
  const [who, colour, wear, place, more] = String(line)
      .split('/')
      .map(x => x.trim().toLowerCase())
      .map(x => (['-', 'any'].includes(x) ? '' : x)),
    find = (x, l, what) => {
      if (!x) return '';
      const q = l.find(o => o.id === x) || l.find(o => o.name.toLowerCase() === x);
      if (!q) throw new Error(`there is no ${what} "${x}". There is: ${l.map(o => o.id).join(', ')}`);
      return q.id;
    };
  if (more !== undefined) throw new Error('a wish has four parts: mascot / colour / outfit / place');
  const mascot = find(who, packs, 'mascot'),
    pack = packs.find(p => p.id === mascot);
  if (!pack && (colour || wear)) throw new Error('a colour or an outfit needs a mascot');
  const on = wear ? pieces(wear).map(x => find(x.trim(), pack.wear, 'outfit')) : [],
    order = [...on].sort((a, b) => slotOf(pack, a) - slotOf(pack, b)).join('+');
  if (order && !fits(pack, order)) throw new Error(`${on.join(' and ')} can't be worn together`);
  return {
    mascot,
    colour: find(colour, pack?.colours || [], 'colour'),
    wear: order,
    place: find(place, Object.entries(places).map(([id, name]) => ({ id, name })), 'place'), // prettier-ignore
  };
}

/* ---- for the form on GitHub (tools/gallery.mjs): the file itself, before and after ---- */
export function add(raw, { name, github = '', on, ...wish }) {
  const l = Array.isArray(raw?.donors) ? raw.donors : [],
    d = { name: nameOf(name), on, ...Object.fromEntries(['mascot', 'colour', 'wear', 'place', 'frame', 'sign'].filter(k => wish[k]).map(k => [k, wish[k]])), ...(github && { github }) }; // prettier-ignore
  if (!d.name) throw new Error('there is no name');
  if ([...String(name).trim()].length > LONG) throw new Error(`the name is longer than ${LONG} letters`);
  if (!DAY.test(on)) throw new Error('the day has to look like 2026-12-29');
  if (github && !USER.test(github)) throw new Error('that is no name on GitHub (only the name, not the address)');
  const at = l.findIndex(x => same(x?.name, d.name));
  /* somebody who is on it already keeps their place, only what is new about them changes */
  if (at >= 0) {
    const { colour, wear, ...was } = l[at],
      old = d.mascot && d.mascot !== was.mascot ? was : l[at]; // what the one before wore stays with that one
    return { donors: l.map((x, i) => (i === at ? { ...old, ...d, on: x.on || on } : x)) };
  }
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
