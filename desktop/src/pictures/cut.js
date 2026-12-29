/* Cuts the mascots out of a moment: what belongs to it, on a see-through sheet of its own. From then on nothing else is needed
   to make a picture of it, today or in a year. */
import { frame } from '../pick.js';
import { print } from '../print.js';
import { make } from './grid.js';

export const SHEET = { w: 264, h: 184, most: 300 }; // most: how tall one gets for a tower of them
const FLOOR = 160, // the row they stand on
  SIDE = 2500, // ms before and after the moment itself that a moving picture shows, when nothing special goes on
  MOST = 240; // pictures in one of them: a long scene has fewer in a second

/* The row their feet belong on. Those who stand say where it is, also when somebody else is falling off a window or up in the air
   over another screen */
export function ground(who) {
  if (!who.length) return null;
  const l = who.filter(p => Math.abs(p.y - p.floor) < 3);
  return l.length ? Math.max(...l.map(p => p.floor)) : Math.min(...who.map(p => p.floor));
}
/* where the sheet lies on the desktop for this moment, and what is on it */
export function aim(m, only) {
  const x = frame(m, only);
  if (!x) return null;
  const [a, b, c, d] = x.box,
    stands = ground(x.who) ?? d,
    floor = Math.round(Math.max(stands, d - 6)),
    left = Math.round((a + c) / 2 - SHEET.w / 2),
    up = Math.round(Math.min(floor - FLOOR, b - 10)),
    tall = Math.min(SHEET.most, Math.max(SHEET.h, floor - up + SHEET.h - FLOOR));
  return {
    left,
    up,
    tall,
    who: x.who.map(p => p.id),
    ground: floor - up,
    box: [Math.max(0, a - left), Math.max(0, b - up), Math.min(SHEET.w, c - left), Math.min(tall, d - up)].map(Math.round),
  };
}
export function cutOut(m, at, only) {
  const [c, x] = make(SHEET.w, at.tall),
    seen = frame(m, only);
  /* whoever isn't part of it stays out, also when they walk through */
  const parts = seen?.parts.filter(p => !p.pet || at.who.includes(p.pet));
  if (parts) print(x, parts, -at.left, -at.up);
  if (m.dark) c.dark = m.dark;
  return c;
}
/* n of them, evenly, and `here` in any case */
const some = (l, n, here) => {
  const k = l.length / Math.max(1, n);
  return k <= 1 ? l : l.filter((x, q) => x === here || !q || Math.floor(q / k) !== Math.floor((q - 1) / k)).slice(0, n);
};
/* What a moving picture of one of them shows, and which of them it is: all of a scene, from its beginning to its end.
   from: when the music begins. What comes before it gets only a few pictures, because a video leaves it out */
export function round(list, i, from = 0) {
  const { t, on } = list[i],
    all = list.filter(m => (on ? m.on?.run === on.run : Math.abs(m.t - t) <= SIDE)),
    before = all.filter(m => m.t < from),
    few = Math.min(before.length, MOST / 6),
    l = all.length <= MOST ? all : [...some(before, few, list[i]), ...some(all.slice(before.length), MOST - few, list[i])];
  return { l, still: Math.max(0, l.indexOf(list[i])) };
}
