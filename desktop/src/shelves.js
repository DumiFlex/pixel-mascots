/* How the moments are spread over the pages of the book: which days there are, and which card goes into which pocket */
import { monthsOf } from './issue.js';
import { share } from './pictures/share.js';

const POCKETS = 6;
const widthOf = m => m.box[2] - m.box[0];
export const wideAsPhoto = m => widthOf(m) > 94;
const wideAsCard = m => widthOf(m) > 112;

/* Every two pages of the days, from the first day to the last: { day, moments }. After the last day of a month that is over comes its
   newspaper: { day: '2026-12', paper: true, fresh, moments: [] } */
export function daysOf({ moments, days }, dayKey, now = 0) {
  const all = new Map();
  for (const [k, v] of Object.entries(days)) if (v.note || v.minutes || v.lines?.length) all.set(k, []);
  for (const m of moments) {
    const k = dayKey(m.at);
    all.set(k, [...(all.get(k) || []), m]);
  }
  const out = [...all]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .flatMap(([day, l]) =>
      share(
        l.sort((a, b) => a.at - b.at),
        wideAsPhoto,
      ).map(m => ({ day, moments: m })),
    );
  const papers = monthsOf(moments, dayKey, now);
  papers.forEach((day, n) => {
    const at = out.findLastIndex(x => x.day.slice(0, 7) <= day),
      fresh = n === papers.length - 1 && !days[`${day}-01`]?.read; // an old one isn't news
    out.splice(at + 1, 0, { day, paper: true, fresh, moments: [] });
  });
  return out;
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
   stories: one map after another, { sides: on which page each part that has been told lies, seen: how many of them you have looked at }
   Gives back { tab, who, i, side, id }: which two pages, and which of both */
export function newsOf({ days, kept, crew, stories = [] }) {
  const l = stories.flatMap(({ sides, seen }, i) =>
    sides.flatMap((side, n) => (n < seen ? [] : [{ tab: 'stories', i, side, id: `story ${i} ${n + 1}` }])),
  );
  days.forEach(({ moments, day, fresh }, i) => {
    if (fresh) l.push({ tab: 'days', i, side: 0, id: day, paper: day });
    moments.forEach((m, n) => (m.diary || m.waits) && l.push({ tab: 'days', i, side: n ? 1 : 0, id: m.id }));
  });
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

export const ALIKE = 3; // pictures of the same thing that stay by themselves
/* What came in by itself has to leave by itself as well, or the book would be full one day and take nothing anymore. Of the same thing
   the newest few stay, and when there is no room the oldest go. Never one you chose, changed or sent to somebody, nor the first one of
   anything. most: how many there may be   not: the one that has just come in. Gives those that go */
export function leaving(moments, most, not) {
  const mine = moments.filter(m => m.auto && !m.waits && !m.first && !m.story),
    alike = new Map(),
    out = new Set();
  for (const m of mine) {
    if (!m.of) continue;
    const key = JSON.stringify(m.kind === 'egg' ? [m.by, m.of] : [m.of, ...[...m.who].sort()]);
    alike.set(key, [...(alike.get(key) || []), m]);
  }
  for (const l of alike.values()) for (const m of l.slice(0, -ALIKE)) out.add(m);
  for (const m of mine) {
    if (moments.length - out.size < most) break;
    if (m.id !== not) out.add(m);
  }
  return [...out];
}
