/* What the sheets of a moment were drawn from: who stood where in which pose and in what clothes, and the things around them.
   It is kept with the sheets, so that somebody can be dressed in something else in a picture later. The sheets stay what is shown. */
import { print } from '../print.js';
import { frame } from '../pick.js';
import { make } from './grid.js';

/* only what can be written down and read again: some poses have a function in them that draws something */
const plain = v =>
  v === null ||
  Number.isFinite(v) ||
  ['string', 'boolean', 'undefined'].includes(typeof v) ||
  (typeof v === 'object' && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype) && Object.values(v).every(plain));
const short = l => l.map(v => Math.round(v * 1e5) / 1e5);

/* l: the moments the sheets are made of   at: what aim() found. Gives { things: [picture], frames: [[part]] }. A part is
   somebody { pet, shown, wears }, a thing { thing }, words { text } or a spot of one colour { colour } */
export function posesOf(l, at, only) {
  const things = [],
    known = new Map(); // the same thing is in many of them
  const same = new WeakMap(); // most of them are even the same pixels
  const thing = (p, w, h) => {
    if (same.has(p.px)) return same.get(p.px);
    const [c] = make(w, h);
    print(c.getContext('2d'), [{ ...p, m: [1, 0, 0, 1, 0, 0], clip: null, fade: 1 }], 0, 0);
    const url = c.toDataURL();
    /* where a canvas is its own address it says itself what is on it (src/flat) */
    const key = url.mark?.() ?? url;
    if (!known.has(key)) known.set(key, things.push(url) - 1);
    same.set(p.px, known.get(key)); // print() has drawn it now, if nobody had
    return known.get(key);
  };
  const frames = l.map(m =>
    (frame(m, only)?.parts || [])
      .filter(p => !p.pet || at.who.includes(p.pet))
      .map(p => {
        const [a, b, c, d, e, f] = p.m,
          where = {
            m: short([a, b, c, d, e - at.left, f - at.up]),
            ...(p.clip && { clip: short(p.clip) }),
            ...(p.within && { within: short(p.within.map((v, i) => v - (i % 2 ? at.up : at.left))) }),
            ...((p.fade ?? 1) < 1 && { fade: Math.round(p.fade * 100) / 100 }),
          };
        if (p.pack && p.pet && plain(p.shown)) return { pet: p.pet, shown: p.shown, wears: p.wears, ...where };
        if (p.pack) return { thing: thing(p, p.pack.W, p.pack.H), ...where };
        if (p.px) return { thing: thing(p, p.w, p.h), ...where };
        if (p.text) return { text: p.text, colour: p.colour, size: p.size, ...(p.mid && { mid: [p.wide, p.tall] }), ...where };
        if (p.look) return { look: p.look, wide: p.wide, tall: p.tall, ...where };
        return { colour: p.colour, wide: p.wide, tall: p.tall, ...where };
      }),
  );
  return { things, frames };
}
/* and the parts of one of them again, as print() takes them. things: the pictures, loaded   packOf: a mascot by its id */
export const partsOf = (parts, things, packOf) =>
  parts.map(p =>
    p.pet
      ? { ...p, pack: packOf(p.pet) }
      : 'thing' in p
        ? { ...p, sheet: things[p.thing] }
        : p.mid
          ? { ...p, wide: p.mid[0], tall: p.mid[1] }
          : p,
  );
