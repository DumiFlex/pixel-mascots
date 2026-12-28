/* Cuts the mascots out of a moment: what belongs to it, on a see-through sheet of its own. From then on nothing else is needed
   to make a picture of it, today or in a year. */
import { frame } from '../pick.js';
import { print } from '../print.js';
import { make } from './grid.js';

export const SHEET = { w: 264, h: 184 };
const FLOOR = 160, // the row they stand on
  SIDE = 2500; // ms before and after the moment itself that a moving picture shows

/* where the sheet lies on the desktop for this moment, and what is on it */
export function aim(m, only) {
  const x = frame(m, only);
  if (!x) return null;
  const [a, b, c, d] = x.box,
    stands = x.who.length ? Math.max(...x.who.map(p => p.floor)) : d,
    floor = Math.round(Math.max(stands, d - 6)),
    left = Math.round((a + c) / 2 - SHEET.w / 2),
    up = Math.round(Math.min(floor - FLOOR, b - 10));
  return {
    left,
    up,
    who: x.who.map(p => p.id),
    ground: floor - up,
    box: [Math.max(0, a - left), Math.max(0, b - up), Math.min(SHEET.w, c - left), Math.min(SHEET.h, d - up)].map(Math.round),
  };
}
export function cutOut(m, at, only) {
  const [c, x] = make(SHEET.w, SHEET.h),
    seen = frame(m, only);
  /* whoever isn't part of it stays out, also when they walk through */
  const parts = seen?.parts.filter(p => !p.pet || at.who.includes(p.pet));
  if (parts) print(x, parts, -at.left, -at.up);
  return c;
}
/* the pictures round one of them that belong to the same thing, and which of them it is */
export function round(list, i) {
  const { t, on } = list[i],
    l = list.filter(m => Math.abs(m.t - t) <= SIDE && (!on || m.on?.run === on.run));
  return { l, still: l.indexOf(list[i]) };
}
