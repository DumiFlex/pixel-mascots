/* A story in small parts, over a week or so. Each part comes at the end of an easter egg somebody played by himself, never more
   than one on a day, and there is no hurry: whatever day the next one comes, it goes on where it was. What happens in them is in
   storytelling.js, and the pictures are in story-art.js.

   Every story is a map: five pieces turn up, the fifth makes it whole, and another day they dig where the X is. A while after that
   a piece of the next map turns up. */
export const PARTS = 5, // pieces, and after them comes the end
  /* easter eggs that have to be found first, so they are no strangers by then */
  FRIENDS = 5,
  /* so many easter eggs of a day are let go by for somebody who hasn't found a piece yet */
  PATIENCE = 3,
  COINS = 20, // in the chest
  REST = 14, // days from one chest to the next map
  /* one after the other, and what is in the chest of each. A new one goes to the end */
  MAPS = [
    { id: 'map', award: 'story-map' },
    { id: 'ice', award: 'story-ice' },
    { id: 'sand', award: 'story-sand' },
    { id: 'deep', award: 'story-deep' },
    { id: 'sky', award: 'story-sky' },
  ];

const isId = x => typeof x === 'string' && x.length > 0 && x.length < 60,
  isDay = d => /^\d{4}-\d\d-\d\d$/.test(d),
  part = p => ({ by: p.by, day: p.day, ...(isId(p.egg) && { egg: p.egg }) }),
  ok = p => !!p && isId(p.by) && isDay(p.day);

/* What is saved, of each map: { id, parts: [{ by: who found it, day, egg: after which easter egg }], end: the same for the last day,
   seen: how much of it you have looked at in the book, where there is one }. The first map has the ones after it in `more`: a
   version that knows only that one reads it as it always did */
function clean(raw, id) {
  const s = raw && typeof raw === 'object' ? raw : {},
    out = { id, parts: [] };
  if (s.id !== id || !Array.isArray(s.parts)) return out;
  for (const p of s.parts.slice(0, PARTS)) {
    if (!ok(p)) break;
    out.parts.push(part(p));
  }
  if (out.parts.length === PARTS && ok(s.end)) out.end = part(s.end);
  const seen = Math.min(far(out), Math.floor(s.seen));
  if (seen > 0) out.seen = seen;
  return out;
}
/* a map only counts when the one before it has come to its end */
const joined = l => {
  const n = l.findIndex(s => !s.end),
    more = l.slice(1, n < 0 ? l.length : n + 1).filter(s => s.parts.length);
  return more.length ? { ...l[0], more } : l[0];
};
export function cleanStory(raw) {
  const more = Array.isArray(raw?.more) ? raw.more : [];
  return joined(MAPS.slice(0, more.length + 1).map(({ id }, i) => clean(i ? more[i - 1] : raw, id)));
}
/* all maps there have been so far, and the one they are at */
export const maps = s => [s, ...(s.more || [])];
export const latest = s => maps(s).at(-1);
/* the one the next part belongs to */
export const mapOf = s => (latest(s).end && after(s) ? after(s).id : latest(s).id);
export const awardOf = s => MAPS.find(m => m.id === latest(s).id).award;
/* how many parts of a map have been told, with the end */
export const far = s => s.parts.length + (s.end ? 1 : 0);
/* two windows: the one that knows more of it is further on, and of two the same length the one that was first */
function merged(a, b) {
  if (!a || !b) return a || b;
  const last = s => (s.end || s.parts.at(-1))?.day || '',
    { more: _, ...most } = far(a) !== far(b) ? (far(a) > far(b) ? a : b) : last(b) < last(a) ? b : a,
    seen = Math.max(a.seen || 0, b.seen || 0);
  return seen ? { ...most, seen } : most;
}
export function mergeStory(a, b) {
  const [l, k] = [maps(a), maps(b)];
  return joined(Array.from({ length: Math.max(l.length, k.length) }, (_, i) => merged(l[i], k[i])));
}
const DAY = 864e5,
  between = (a, b) => (Date.parse(b) - Date.parse(a)) / DAY,
  after = s => MAPS[maps(s).length];
/* The part that comes next, 1 to PARTS + 1 for the end, or 0 when there is none today. found: how many easter eggs they know */
export function nextPart(s, today, found) {
  const at = latest(s),
    n = at.parts.length;
  if (at.end) return after(s) && between(at.end.day, today) >= REST ? 1 : 0;
  if (!n) return found >= FRIENDS ? 1 : 0;
  return at.parts[n - 1].day < today ? n + 1 : 0;
}
export function tell(s, { by, egg, day }) {
  const p = part({ by, egg, day }),
    at = latest(s);
  if (at.end) after(s) && (s.more ||= []).push({ id: after(s).id, parts: [p] });
  else if (at.parts.length < PARTS) at.parts.push(p);
  else at.end = p;
}
/* has somebody else to be waited for? passed: how many were let go by today */
export function waitsFor(s, id, others, passed) {
  const { parts, end } = latest(s);
  return (
    !end &&
    parts.length < PARTS &&
    passed < PATIENCE &&
    parts.some(p => p.by === id) &&
    others.some(o => !parts.some(p => p.by === o))
  );
}
