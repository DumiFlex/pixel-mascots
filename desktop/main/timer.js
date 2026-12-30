/* The focus timer and the reminders: what is set, what time it is, and what happens next. It knows nothing about mascots.
   It runs beside the page, so a reminder also comes while nobody is out. Everything is a plain object that can be written
   to a file, with moments as Date.now() gives them, so it goes on after a restart. */
const MINUTE = 60000,
  LATER = 10 * MINUTE, // "In 10 minutes"
  GONE = 5 * MINUTE, // the PC slept or was off for longer than this past the end of a part: the round is over, without a word
  MISSED = 60 * MINUTE, // a reminder that comes again and is later than this waits for its next day instead
  MOST = 50; // reminders
export const LENGTHS = [15, 25, 50, 90],
  RESTS = [5, 10, 15],
  ROUNDS = [1, 2, 3, 4],
  REPEATS = ['once', 'daily', 'weekdays', 'days'], // the last one with a list of days, 0 is Sunday
  LONGEST = 180; // minutes of focus: what the friends' server passes on, too
/* how long you may focus: one of the lengths above, or your own */
export const lasts = n => Number.isInteger(n) && n > 0 && n <= LONGEST;
const pick = (l, x, usual) => (l.includes(x) ? x : usual),
  time = x => Number.isFinite(x) && x > 0,
  CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;

/* The next time the clock shows this after t. Counted in days and hours of the calendar, so it is right when the clocks change */
export function nextAt(clock, repeat, t, days) {
  const [h, m] = clock.split(':').map(Number),
    d = new Date(t),
    on = { weekdays: [1, 2, 3, 4, 5], days }[repeat];
  for (let day = 0; ; day++) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + day, h, m);
    if (+x > t && (!on || on.includes(x.getDay()))) return +x;
  }
}

/* the days somebody picked, each once and in order. All of them, or Monday to Friday, have names of their own */
const daysOf = l => [...new Set(Array.isArray(l) ? l : [])].filter(d => Number.isInteger(d) && d >= 0 && d < 7).sort();
function repeatOf(x) {
  const usual = pick(REPEATS, x.repeat, 'once');
  if (usual !== 'days') return { repeat: usual };
  const days = daysOf(x.days);
  if (!days.length) return { repeat: 'once' };
  return days.length > 6 ? { repeat: 'daily' } : days.join('') === '12345' ? { repeat: 'weekdays' } : { repeat: 'days', days };
}
/* 2026-12-30, by the clock of this computer */
const dayOf = t => {
  const d = new Date(t);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
};
const count = (x, most) => (Number.isInteger(x) && x > 0 ? Math.min(x, most) : 0);
/* how often and how long you focused today. Another day begins at nothing */
export const todayOf = (state, t) => {
  const d = state?.done;
  return d?.day === dayOf(t) ? { times: d.times, minutes: d.minutes } : { times: 0, minutes: 0 };
};

/* what came from a file or from the page. A part of it that makes no sense is left out */
export function clean(raw, t) {
  const s = raw && typeof raw === 'object' ? raw : {},
    f = s.focus || {},
    r = s.run,
    seen = new Set();
  const focus = {
    minutes: lasts(f.minutes) ? f.minutes : 25,
    rest: pick(RESTS, f.rest, 5),
    rounds: pick(ROUNDS, f.rounds, 4),
  };
  const done = s.done || {};
  return {
    focus,
    done: {
      day: typeof done.day === 'string' ? done.day.slice(0, 10) : '',
      times: count(done.times, 999),
      minutes: count(done.minutes, 1440),
    },
    /* a run keeps the lengths it was started with */
    run:
      r &&
      ['focus', 'rest'].includes(r.part) &&
      time(r.long) &&
      (time(r.ends) || time(r.left)) &&
      lasts(r.minutes) &&
      RESTS.includes(r.rest) &&
      ROUNDS.includes(r.rounds) &&
      ROUNDS.includes(r.round) &&
      r.round <= r.rounds
        ? {
            part: r.part,
            round: r.round,
            minutes: r.minutes,
            rest: r.rest,
            rounds: r.rounds,
            long: r.long,
            ...(time(r.left) ? { left: Math.min(r.left, r.long) } : { ends: Math.min(r.ends, t + r.long) }),
          }
        : null,
    reminders: (Array.isArray(s.reminders) ? s.reminders : [])
      .map(x => {
        const text = typeof x?.text === 'string' ? x.text.trim().slice(0, 80) : '';
        if (!text || !CLOCK.test(x.clock) || !Number.isInteger(x.id) || seen.has(x.id)) return null;
        seen.add(x.id);
        const again = repeatOf(x);
        return {
          id: x.id,
          text,
          clock: x.clock,
          ...again,
          next: time(x.next) ? x.next : nextAt(x.clock, again.repeat, t, again.days),
          due: !!x.due,
        };
      })
      .filter(Boolean)
      .slice(0, MOST),
  };
}

const part = (run, name, round, from) => {
  const long = (name === 'focus' ? run.minutes : run.rest) * MINUTE;
  return { part: name, round, minutes: run.minutes, rest: run.rest, rounds: run.rounds, long, ends: from + long };
};
export const leftOf = (run, t) => (run ? Math.max(0, run.left ?? run.ends - t) : 0);

/* Time has passed. Gives [state, what happened]: { kind: 'rest' | 'focus' | 'over' } or { kind: 'due', id }. The state is the
   same object when nothing did */
export function step(state, t) {
  const news = [];
  let { run, reminders, done } = state;
  if (run?.ends <= t) {
    if (run.part === 'focus' && t - run.ends <= GONE) {
      const had = todayOf(state, t);
      done = { day: dayOf(t), times: had.times + 1, minutes: had.minutes + run.minutes };
    }
    if (t - run.ends > GONE) run = null;
    else if (run.part === 'rest') run = part(run, 'focus', run.round + 1, t);
    else if (run.round < run.rounds) run = part(run, 'rest', run.round, t);
    else run = null;
    news.push({ kind: run?.part || (t - state.run.ends > GONE ? 'lost' : 'over') });
  }
  if (reminders.some(x => !x.due && x.next <= t))
    reminders = reminders.map(x => {
      if (x.due || x.next > t) return x;
      if (x.repeat !== 'once' && t - x.next > MISSED) return { ...x, next: nextAt(x.clock, x.repeat, t, x.days) };
      news.push({ kind: 'due', id: x.id });
      return { ...x, due: true };
    });
  return run === state.run && reminders === state.reminders ? [state, news] : [{ ...state, run, reminders, done }, news];
}

/* what you typed for a reminder: at a time of day, or so many minutes from now */
const typed = (x, t) => {
  const soon = count(x?.in, 1440) * MINUTE;
  if (!soon) return { text: x?.text, clock: x?.clock, repeat: x?.repeat, days: x?.days };
  const d = new Date(t + soon);
  return {
    text: x?.text,
    clock: [d.getHours(), d.getMinutes()].map(n => String(n).padStart(2, '0')).join(':'),
    repeat: 'once',
    next: t + soon,
  };
};

/* What you can ask for. Anything else changes nothing */
const ASKS = {
  focus: (s, x) => ({ ...s, focus: { ...s.focus, ...x } }),
  start: (s, _, t) => ({ ...s, run: part(s.focus, 'focus', 1, t) }),
  /* once, for as long as a friend said. late: ms since they began. What you usually do stays as it is */
  along: (s, x, t) => {
    const run = part({ minutes: x?.minutes, rest: s.focus.rest, rounds: 1 }, 'focus', 1, t);
    return { ...s, run: { ...run, ends: run.ends - Math.min(MINUTE, Math.max(0, Number(x?.late) || 0)) } };
  },
  stop: s => ({ ...s, run: null }),
  pause: (s, _, t) => (s.run?.ends > t ? { ...s, run: { ...s.run, ends: undefined, left: s.run.ends - t } } : s),
  go: (s, _, t) => (s.run?.left ? { ...s, run: { ...s.run, left: undefined, ends: t + s.run.left } } : s),
  /* on to the next part, without waiting for the end of this one */
  skip: (s, _, t) => (s.run ? step({ ...s, reminders: [], run: { ...s.run, left: undefined, ends: t } }, t)[0].run : null),
  add: (s, x, t) => ({
    ...s,
    reminders: [...s.reminders, { ...typed(x, t), id: 1 + Math.max(0, ...s.reminders.map(r => r.id)) }],
  }),
  /* the same one with other words, at another time. Nonsense leaves it as it was */
  change: (s, x, t) => ({
    ...s,
    reminders: s.reminders.map(r =>
      r.id === x?.id && clean({ reminders: [{ ...x }] }, t).reminders.length ? { ...typed(x, t), id: r.id } : r,
    ),
  }),
  remove: (s, id) => ({ ...s, reminders: s.reminders.filter(x => x.id !== id) }),
  done: (s, id, t) => ({
    ...s,
    reminders: s.reminders.flatMap(x =>
      x.id !== id ? [x] : x.repeat === 'once' ? [] : [{ ...x, due: false, next: nextAt(x.clock, x.repeat, t, x.days) }],
    ),
  }),
  later: (s, id, t) => ({
    ...s,
    reminders: s.reminders.map(x => (x.id === id && x.due ? { ...x, due: false, next: t + LATER } : x)),
  }),
};
export function ask(state, what, value, t) {
  if (!Object.hasOwn(ASKS, what)) return state;
  const next = ASKS[what](state, value, t);
  return clean(what === 'skip' ? { ...state, run: next } : next, t);
}
