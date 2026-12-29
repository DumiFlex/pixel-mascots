/* What happens on a day, for its page in the book: an easter egg nobody had seen before, a first taste, a new level, and how long
   you worked together. */
import { levelOf } from '../../player/rules.js';
import { low } from './dates.js';

const two = n => String(n).padStart(2, '0');
export const dayKey = t => {
  const d = new Date(t);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};
export const MOST = 5; // lines a day, the time you worked not counted
/* 1 h 40, 25 min */
export const spelled = (m, t) => (m < 60 ? t('minutes', { n: m }) : t('book_hours', { h: Math.floor(m / 60), m: two(m % 60) }));

/* what is in the save now, and wasn't before. was: id → { eggs, level, foods } */
export const known = save =>
  Object.fromEntries(
    Object.entries(save.pets || {}).map(([id, p]) => [
      id,
      {
        eggs: [...(p.secrets || [])],
        level: levelOf(p.xp || 0),
        foods: Object.keys(p.n || {}).filter(k => k.startsWith('feed:') && p.n[k] > 0),
      },
    ]),
  );
export function news(was, now, { pack, nameOf, t }) {
  const out = [];
  for (const [id, q] of Object.entries(now)) {
    const old = was[id],
      p = pack(id);
    if (!old || !p) continue; // it has only just moved in
    const name = nameOf(id);
    for (const e of q.eggs) {
      const s = !old.eggs.includes(e) && p.secrets.find(x => x.id === e);
      if (s) out.push(['egg', t('book_found', { name, egg: s.name })]);
    }
    if (q.level > old.level) out.push(['star', t('book_level', { name, n: q.level })]);
    for (const f of q.foods) {
      const x = !old.foods.includes(f) && p.foods.find(y => `feed:${y.id}` === f);
      if (x) out.push(['heart', t('book_tried', { name, food: low(x.name) })]);
    }
  }
  return out;
}

/* write(day, { lines } or { minutes }) keeps it */
export function createDiary({ store, t, days, write, now = Date.now }) {
  let was = known(store.save),
    timer = 0;
  const look = () => {
    timer = 0;
    const is = known(store.save),
      l = news(was, is, { pack: id => store.pack(id), nameOf: id => store.nameOf(id), t });
    was = is;
    if (!l.length) return;
    const day = dayKey(now()),
      before = days()[day]?.lines || [],
      fresh = l.filter(([, x]) => !before.some(([, y]) => y === x));
    /* an easter egg is worth more than another level */
    const all = [...before, ...fresh],
      few = all.length > MOST ? [...all.filter(x => x[0] === 'egg'), ...all.filter(x => x[0] !== 'egg')].slice(0, MOST) : all;
    if (fresh.length) write(day, { lines: all.filter(x => few.includes(x)) });
  };
  const away = store.subscribe(() => {
    timer ||= setTimeout(look, 500);
  });
  return {
    look,
    stop() {
      away();
      clearTimeout(timer);
    },
    /* so many minutes of focus are over */
    worked(minutes) {
      const day = dayKey(now());
      write(day, { minutes: (days()[day]?.minutes || 0) + minutes });
    },
  };
}
