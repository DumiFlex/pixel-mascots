/* How the moments are spread over the pages of the book: which days there are, and which card goes into which pocket */
import { share } from './pictures/share.js';

const POCKETS = 6;
const widthOf = m => m.box[2] - m.box[0];
export const wideAsPhoto = m => widthOf(m) > 94;
const wideAsCard = m => widthOf(m) > 112;

/* every two pages of the days, from the first day to the last: { day, moments } */
export function daysOf({ moments, days }, dayKey) {
  const all = new Map();
  for (const k of Object.keys(days)) all.set(k, []);
  for (const m of moments) {
    const k = dayKey(m.at);
    all.set(k, [...(all.get(k) || []), m]);
  }
  return [...all]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .flatMap(([day, l]) =>
      share(
        l.sort((a, b) => a.at - b.at),
        wideAsPhoto,
      ).map(m => ({ day, moments: m })),
    );
}
/* A wide card needs two pockets beside each other. Where only one is left in a row, the next small one goes there first, so there is
   no gap as long as there are small ones */
export function fill(cards, wide = wideAsCard) {
  const left = [...cards],
    pages = [[]];
  let at = 0; // pockets that are taken on this page
  while (left.length) {
    if (at === POCKETS) {
      pages.push([]);
      at = 0;
    }
    const i = at % 3 === 2 ? left.findIndex(m => !wide(m)) : 0,
      [m = null] = i < 0 ? [] : left.splice(i, 1);
    pages.at(-1).push(m);
    at += m && wide(m) ? 2 : 1;
  }
  while (at++ < POCKETS) pages.at(-1).push(null);
  return pages;
}
/* the cards of one mascot, two pages at a time: { eggs: [{ egg, nr, m }], rest: [m or null], got } */
export function cardsOf(moments, id, eggs) {
  const first = new Map();
  for (const m of moments) if (m.kind === 'egg' && m.by === id && !first.has(m.of)) first.set(m.of, m);
  const slots = eggs.map((egg, i) => ({ egg, nr: i + 1, m: first.get(egg.id) })),
    got = slots.filter(s => s.m).length,
    others = moments.filter(m => m.who.includes(id) && !(m.kind === 'egg' && m.by === id && first.get(m.of) === m)),
    /* an easter egg that isn't one of its own any more is still a card */
    rest = fill(others.reverse()),
    own = fill(slots, s => !!s.m && wideAsCard(s.m)),
    none = Array(POCKETS).fill(null),
    out = [];
  for (let i = 0; i < Math.max(own.length, rest.length); i++)
    out.push({ eggs: own[i] || none, rest: rest[i] || none, got, more: others.length });
  return out;
}
/* Where something lies that you haven't seen yet. A card lies with everybody who is on it, but only whoever it is of leads there: the
   others only have it as well (guest).
   days: every two pages, where a picture is new (diary) or waits for your answer   kept: the moments   crew: [who, its easter eggs]
   Gives back { tab, who, i, side, id }: which two pages, and which of both */
export function newsOf({ days, kept, crew }) {
  const l = [];
  days.forEach(({ moments }, i) =>
    moments.forEach((m, n) => (m.diary || m.waits) && l.push({ tab: 'days', i, side: n ? 1 : 0, id: m.id })),
  );
  for (const [who, eggs] of crew) {
    if (!kept.some(m => m.fresh && m.who.includes(who))) continue;
    cardsOf(kept, who, eggs).forEach((page, i) =>
      [page.eggs.map(s => s?.m), page.rest].forEach((cards, side) => {
        for (const m of cards) if (m?.fresh) l.push({ tab: 'cards', who, i, side, id: m.id, guest: m.by !== who });
      }),
    );
  }
  return l;
}
