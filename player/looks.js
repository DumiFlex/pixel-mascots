/* What you keep of them: whole looks (outfit, colour and background as one), groups of who is out, and buttons you like. All of
   it is in the settings, and a reset leaves it alone. */
import { bought, sealed } from './rules.js';
import { SLOTS, pieces, putOn, slotOf } from './wear.js';

export const LOOKS = 24, // kept for each mascot
  GROUPS = 8,
  FAVS = 12;
const isId = x => typeof x === 'string' && /^[\w:.-]{1,60}$/.test(x),
  isWear = x => typeof x === 'string' && /^[\w:.+-]{1,200}$/.test(x),
  list = x => (Array.isArray(x) ? x : []),
  days = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
export const sameLook = (a, b) => a.wear === b.wear && a.colour === b.colour && a.back === b.back;

/* whatever is stored, what comes out is usable */
export function cleanKept(s) {
  const looks = {},
    daily = {};
  for (const [id, l] of Object.entries(s.looks && typeof s.looks === 'object' ? s.looks : {})) {
    const kept = [];
    for (const x of list(l))
      if (x && isWear(x.wear) && !kept.some(y => sameLook(x, y)))
        kept.push({ wear: x.wear, colour: isId(x.colour) ? x.colour : '', back: isId(x.back) ? x.back : '' });
    if (isId(id) && kept.length) looks[id] = kept.slice(0, LOOKS);
  }
  for (const [id, day] of Object.entries(s.daily && typeof s.daily === 'object' ? s.daily : {}))
    if (isId(id)) daily[id] = days(day) ? day : '';
  const groups = [];
  for (const g of list(s.groups)) {
    const name =
        typeof g?.name === 'string'
          ? g.name
              .replace(/[\u0000-\u001f\u007f]/g, '')
              .trim()
              .slice(0, 20)
          : '',
      pets = [...new Set(list(g?.pets))].filter(isId).slice(0, 40);
    if (name && pets.length && !groups.some(x => x.name === name)) groups.push({ name, pets });
  }
  return {
    looks,
    daily,
    groups: groups.slice(0, GROUPS),
    favs: [...new Set(list(s.favs))]
      .filter(x => typeof x === 'string' && /^(do|act|game|all):[\w:.-]{1,60}$/.test(x))
      .slice(0, FAVS),
  };
}

const any = (l, luck) => l[Math.floor(luck() * l.length)];
/* Something it could put on right now, out of what is already its own. backs: the places that are open to it */
export function dealt(pack, own, settings, backs, luck = Math.random) {
  const mine = (kind, x) => bought(kind, x, own, settings) && !sealed(kind, x, own),
    wear = pack.wear.filter(x => mine('wear', x)),
    whole = wear.filter(x => slotOf(pack, x.id) < 0),
    colours = pack.colours.filter(x => mine('colours', x));
  let now = pack.wear[0].id;
  if (whole.length > 1 && (!pack.slots || luck() < 0.3)) now = any(whole, luck).id;
  else
    SLOTS.forEach((_, n) => {
      const l = wear.filter(x => slotOf(pack, x.id) === n && x !== pack.wear[0]);
      if (l.length && luck() < 0.6) now = putOn(pack, now, any(l, luck).id);
    });
  return { wear: now, colour: any(colours, luck)?.id || '', back: any(backs, luck)?.id || '' };
}
/* can all of it still be worn? A season's clothes, or those of a plugin that is gone, can't */
export const wearable = (pack, own, settings, { wear }) =>
  pieces(wear).every(id => pack.wear.some(x => x.id === id && bought('wear', x, own, settings)));
/* What it wears on a new day: one of the looks you kept, as long as there are two of them, or else something out of the wardrobe.
   Not what it has on already */
export function nextLook(pack, own, settings, backs, luck = Math.random) {
  const kept = (settings.looks[pack.id] || []).filter(x => wearable(pack, own, settings, x)),
    now = { wear: own.wear, colour: own.colour, back: own.back },
    others = kept.filter(x => !sameLook(x, now));
  return kept.length > 1 && others.length ? any(others, luck) : dealt(pack, own, settings, backs, luck);
}

/* quiet for a while: until when, as a time in ms */
export function hushUntil(how, now = new Date()) {
  if (typeof how === 'number') return now.getTime() + how * 60000;
  const d = new Date(now);
  /* "until tomorrow" said after midnight is the same morning */
  if (d.getHours() >= 5) d.setDate(d.getDate() + 1);
  d.setHours(6, 0, 0, 0);
  return d.getTime();
}
