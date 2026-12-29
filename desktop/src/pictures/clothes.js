/* Somebody in a picture of the book wears something else: drawn again from the poses the picture remembers (poses.js). What was
   drawn first stays as it is, so they can always go back to it. */
import { byRarity, putOn } from '../../../player/index.js';
import { around, spot } from '../pick.js';
import { print } from '../print.js';
import { SHEET } from './cut.js';
import { make } from './grid.js';
import { partsOf } from './poses.js';

const pieces = wear => String(wear).split('+'),
  KINDS = ['head', 'neck', 'hand'];
const kindOf = (pack, id) => KINDS.find(k => pack.slots?.[k]?.includes(id));
const bare = pack => pack.wear[0].id;

/* what there is to choose from, one kind at a time: [kind, pieces]. mine(id): is it theirs   on: what they wear in the picture
   anyway, which is there too */
export function racks(pack, mine, on = '') {
  const has = x => x.id === bare(pack) || mine(x.id) || pieces(on).includes(x.id);
  return [...KINDS, 'full']
    .map(k => {
      const l = pack.wear.filter(x => (kindOf(pack, x.id) || 'full') === k && x.id !== bare(pack) && has(x));
      return [k, l.length ? [pack.wear[0], ...byRarity(l)] : []];
    })
    .filter(([, l]) => l.length);
}
/* what they have on after a click on it. The first one of every kind takes off what is there of that kind */
export function change(pack, now, kind, id) {
  if (id !== bare(pack)) return putOn(pack, now, id);
  const left = kind === 'full' ? [] : pieces(now).filter(x => x !== bare(pack) && kindOf(pack, x) !== kind);
  return left.join('+') || bare(pack);
}
export const wearsIt = (pack, now, kind, id) =>
  id === bare(pack) ? !pieces(now).some(x => x !== id && (kindOf(pack, x) || 'full') === kind) : pieces(now).includes(id);

/* Somebody may lose the hat in the middle of it, or put on one of a friend. was: what they wore in the picture that is shown,
   to: what you chose instead   now: what they wear in this one */
export function instead(pack, was, to, now) {
  if (now === was) return to;
  const whole = w => pieces(w).some(x => x !== bare(pack) && !kindOf(pack, x));
  if ([was, to, now].some(whole)) return now;
  const of = (w, k) => pieces(w).find(x => kindOf(pack, x) === k);
  return (
    KINDS.map(k => (of(now, k) === of(was, k) ? of(to, k) : of(now, k)))
      .filter(Boolean)
      .join('+') || bare(pack)
  );
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/* a pose in other clothes. What the scene itself puts on them stays */
export function wearing(part, wear) {
  const { pack, shown, wears } = part,
    [id, f, o] = shown,
    old = pack.dress(...wears),
    own = Object.fromEntries(Object.entries(o).filter(([k, v]) => !(k in old && same(v, old[k]))));
  return { ...part, px: null, shown: [id, f, { ...pack.dress(wear, wears[1]), ...own }], wears: [wear, wears[1]] };
}
/* what each of them wears in the picture that is shown, before you chose anything, and in which colour: Map of id to [wear, colour] */
export function worn({ poses, still }) {
  const all = new Map();
  for (const l of [poses.frames[still], ...poses.frames])
    for (const p of l) if (p.pet && !all.has(p.pet)) all.set(p.pet, p.wears);
  return all;
}
const fits = (p, was, clothes) =>
  p.pet && clothes[p.pet] ? wearing(p, instead(p.pack, was.get(p.pet)[0], clothes[p.pet], p.wears[0])) : p;

const inThem = (film, i, clothes, things, packOf) => {
  const was = worn(film);
  return partsOf(film.poses.frames[i], things, packOf).map(p => fits(p, was, clothes));
};
/* A wide costume may hang over the side of the sheet. Then all of it moves over, as far as there is room on the other side.
   It is the same for all pictures of a film, or everybody would jump */
function aside(film, clothes, things, packOf) {
  const b = places(inThem(film, film.still, clothes, things, packOf)).reduce((n, [, q]) => around(n, q), null);
  if (!b) return 0;
  const [left, right] = [Math.floor(b[0]), Math.floor(SHEET.w - b[2])]; // the room there is
  return left < 0 && right > 0 ? Math.min(-left, right) : right < 0 && left > 0 ? -Math.min(-right, left) : 0;
}
/* The parts of picture i with everybody in these clothes. film: from the book, with poses   things: its things, loaded */
export function parts(film, i, clothes, things, packOf) {
  const l = inThem(film, i, clothes, things, packOf),
    by = Object.keys(clothes).length ? aside(film, clothes, things, packOf) : 0;
  if (!by) return l;
  return l.map(p => ({ ...p, m: p.m.map((v, k) => (k === 4 ? v + by : v)) }));
}
/* Some scenes dress them: a superhero stays one. Is there a piece among these that would be seen on them in this picture? */
export function shows(part, wear, kind, list) {
  const { pack } = part,
    drawn = w => {
      const [id, f, o] = wearing(part, w).shown;
      return pack.draw(id, f, o);
    },
    now = drawn(wear);
  return list.slice(0, 4).some(x => {
    if (wearsIt(pack, wear, kind, x.id)) return false;
    const next = drawn(change(pack, wear, kind, x.id));
    return next.some((v, i) => v !== now[i]);
  });
}
/* the same film, drawn when a picture of it is asked for: there may be fifty, and mostly one is enough */
export function dressed(film, clothes, things, packOf) {
  const cuts = [];
  film.cuts.forEach((_, i) =>
    Object.defineProperty(cuts, i, {
      enumerable: true,
      configurable: true,
      get() {
        const [c, x] = make(SHEET.w, film.cuts[0].height);
        print(x, parts(film, i, clothes, things, packOf), 0, 0);
        if (film.dark?.[i]) c.dark = film.dark[i];
        Object.defineProperty(cuts, i, { value: c, enumerable: true });
        return c;
      },
    }),
  );
  return { ...film, cuts };
}
/* where each of them is on the sheet, those in front last: [id, [left, top, right, bottom]] */
export function places(l) {
  const at = new Map();
  for (const p of l) if (p.pet) at.set(p.pet, around(at.get(p.pet), spot(p)));
  return [...at].filter(([, b]) => b);
}
/* the box around what was there before and everybody as they are now */
export const boxWith = (box, l) =>
  places(l)
    .reduce((b, [, q]) => around(b, q), box)
    .map((v, i) => Math.round(Math.min(i % 2 ? SHEET.most : SHEET.w, Math.max(0, v))));
