/* Secrets and achievements: what there is, what has been found, how far along the rest is.

   An achievement's `when` is one of
     { count: 'tap', of: 100 }       a counter has reached a number (see COUNTERS in README.md)
     { each: ['item:mug', ...] }     every one of these counters is above zero
     { secrets: 3 | 'half' | 'all' } that many secrets found
     { secretsOf: ['a', 'b'] }       these secrets found
     { level: 5 | 'max' }  { days: 7 }  { wear: 'all' }

   Each is a medal, and the metal says how hard it is. Whatever counts has three steps, bronze, silver and gold, and the
   number in `when` is one of them: that one gives the experience and is what `badges` in the save stands for. The other steps
   are only for the medal, and so is all of an achievement with `extra`. */
import { called, dayOf, MAX_LEVEL, levelOf } from './rules.js';

export const METALS = ['bronze', 'silver', 'gold'];
/* by the number an achievement asks for */
const STEPS = {
  3: [3, 10, 25],
  5: [5, 15, 50],
  7: [7, 14, 30],
  10: [5, 10, 50],
  25: [5, 25, 100],
  50: [10, 50, 250],
  100: [25, 100, 500],
};
const ONCE = [1, 5, 25];

/* Every mascot has these; a pack adds its own. */
const common = pack => [
  { id: 'first-secret', name: 'First secret', how: 'Find one secret', when: { secrets: 1 } },
  { id: 'half-secrets', name: 'Halfway there', how: 'Find half of the secrets', metal: 'silver', when: { secrets: 'half' } },
  { id: 'all-secrets', name: 'Nothing left to hide', how: 'Find every secret', metal: 'gold', when: { secrets: 'all' } },
  { id: 'fed-1', name: 'First meal', how: 'Give one snack', when: { count: 'feed', of: 1 } },
  { id: 'fed-50', name: 'Good cook', how: 'Give 50 snacks', when: { count: 'feed', of: 50 } },
  {
    id: 'menu',
    name: 'Tried everything',
    how: 'Give every kind of snack',
    when: { each: pack.foods.filter(f => !f.reward).map(f => 'feed:' + f.id) },
  },
  {
    id: 'things',
    name: 'Show and tell',
    how: 'Use every kind of thing you are given',
    when: { each: pack.things.map(t => 'item:' + t.id) },
  },
  { id: 'tap-100', name: 'Tickle fight', how: 'Click 100 times', when: { count: 'tap', of: 100 } },
  { id: 'play-10', name: 'Good throw', how: 'Pass the ball 10 times', when: { count: 'play', of: 10 } },
  { id: 'wake-10', name: 'Rude awakening', how: 'Break off 10 naps', when: { count: 'wake', of: 10 } },
  { id: 'crew-5', name: 'Full house', how: 'See five little helpers at once', metal: 'silver', when: { count: 'crew', of: 5 } },
  { id: 'answers-100', name: 'Team work', how: 'Finish 100 answers together', when: { count: 'done', of: 100 } },
  { id: 'party-5', name: 'Party animal', how: 'Be at 5 parties with the others', when: { count: 'party', of: 5 } },
  {
    id: 'friend',
    name: 'Best friends',
    how: 'Become friends with one of the others',
    metal: 'silver',
    when: { count: 'friend', of: 1 },
  },
  {
    id: 'stage',
    name: 'Thank you, thank you',
    how: "Steal the show in somebody else's secret",
    steps: ONCE,
    when: { count: 'stage', of: 1 },
  },
  { id: 'photo', name: 'Everybody say cheese', how: 'Be in 3 group photos', when: { count: 'photo', of: 3 } },
  {
    id: 'hidden',
    name: 'Ready or not',
    how: 'Be the last one found at hide and seek',
    steps: ONCE,
    when: { count: 'hidden', of: 1 },
  },
  { id: 'goals', name: 'Top scorer', how: 'Score 5 goals', when: { count: 'goals', of: 5 } },
  {
    id: 'bowled',
    name: 'Did not see it coming',
    how: 'Get bowled over by something big',
    steps: ONCE,
    when: { count: 'bowled', of: 1 },
  },
  { id: 'days-7', name: 'Good company', how: 'Meet on 7 days in a row', when: { days: 7 } },
  {
    id: 'wardrobe',
    name: 'Dressed for everything',
    how: 'Try on every outfit that is there all year',
    metal: 'gold',
    when: { each: pack.wear.map(w => 'wear:' + w.id) },
  },
  {
    id: 'coins',
    name: 'Finders keepers',
    how: 'Bring you 10 coins',
    metal: 'silver',
    steps: [10],
    when: { count: 'coin', of: 10 },
  },
  { id: 'grown', name: 'All grown up', how: `Reach level ${MAX_LEVEL}`, metal: 'gold', when: { level: 'max' } },
  { id: 'won', name: 'Photo finish', how: 'Win a race', extra: true, steps: ONCE, when: { count: 'won', of: 1 } },
  { id: 'saves', name: 'Safe hands', how: 'Save a shot at the goal', extra: true, steps: ONCE, when: { count: 'saves', of: 1 } },
  { id: 'band', name: 'Encore', how: 'Play in the band', extra: true, steps: ONCE, when: { count: 'band', of: 1 } },
  { id: 'tower', name: 'Top heavy', how: 'Be part of a tower', extra: true, steps: ONCE, when: { count: 'tower', of: 1 } },
  { id: 'heroes', name: 'To the rescue', how: 'Be heroes together', extra: true, steps: ONCE, when: { count: 'heroes', of: 1 } },
  {
    id: 'story',
    name: 'One more page',
    how: 'Listen to a story together',
    extra: true,
    steps: ONCE,
    when: { count: 'story', of: 1 },
  },
  {
    id: 'campfire',
    name: 'Round the fire',
    how: 'Sit at the campfire with the others',
    extra: true,
    steps: ONCE,
    when: { count: 'campfire', of: 1 },
  },
];

/* all of them. Trying on every hat leaves out what belongs to a season (that would take a year) and what is a reward */
export const achievementsFor = pack => {
  const later = pack.wear.filter(w => w.season || w.reward).map(w => 'wear:' + w.id);
  return [...common(pack), ...(pack.achievements || [])].map(a =>
    a.when.each ? { ...a, when: { ...a.when, each: a.when.each.filter(k => !later.includes(k)) } } : a,
  );
};

/* What a thank-you brings along (`reward`) never counts and never shows as missing: only who has the costume knows about it */
const counts = pack => pack.secrets.filter(s => !s.reward);
const owns = (pack, own, s) => !s.reward || pack.wear.some(w => w.reward === s.reward && `wear:${w.id}` in own.bought);

/* [how far, how far it goes] */
export function reach(pack, own, when) {
  const all = counts(pack).length;
  if (when.count) return [Math.min(own.n[when.count] || 0, when.of), when.of];
  if (when.each) return [when.each.filter(k => own.n[k] > 0).length, when.each.length];
  if (when.secretsOf) return [when.secretsOf.filter(k => own.secrets.includes(k)).length, when.secretsOf.length];
  if (when.secrets) {
    const of = when.secrets === 'all' ? all : when.secrets === 'half' ? Math.ceil(all / 2) : when.secrets;
    return [Math.min(own.secrets.filter(id => !pack.secrets.find(s => s.id === id)?.reward).length, of), of];
  }
  if (when.level) {
    const of = when.level === 'max' ? MAX_LEVEL : when.level;
    return [Math.min(levelOf(own.xp), of), of];
  }
  if (when.days) return [Math.min(own.days, when.days), when.days];
  return [0, 1];
}
/* The numbers of an achievement, easiest first. One without a number in its text has none but its own: the text says which
   number is next */
export function stepsOf(a) {
  const of = a.when.count ? a.when.of : a.when.days;
  if (a.steps) return a.steps;
  return (STEPS[of] && !a.metal && new RegExp(`(^|\\D)${of}(\\D|$)`).test(a.how) && STEPS[of]) || (of ? [of] : [1]);
}
/* which of them is the one in `when` */
const mainOf = a => Math.max(0, stepsOf(a).indexOf(a.when.count ? a.when.of : a.when.days));
const metalOf = (a, step) =>
  stepsOf(a).length > 1
    ? METALS[step - 1]
    : a.metal ||
      (a.when.level === 'max' || a.when.secrets === 'all' ? 'gold' : a.when.each || a.when.secretsOf ? 'silver' : 'bronze');
/* how many steps it has got to. A step once reached stays, also when the count starts over like the days in a row do */
export const stepOf = (a, own) => Math.max(own.medals?.[a.id]?.step || 0, own.badges.includes(a.id) ? mainOf(a) + 1 : 0);
function stepNow(pack, own, a) {
  const steps = stepsOf(a);
  if (steps.length > 1) {
    const n = a.when.count ? own.n[a.when.count] || 0 : own.days;
    return steps.filter(of => n >= of).length;
  }
  const [n, of] = reach(pack, own, a.when);
  return n >= of ? 1 : 0;
}
/* What is reached but not written down yet; writes it down. `earns` is on those that give experience */
export function collect(pack, own, now = new Date()) {
  const fresh = [];
  own.medals ||= {};
  for (const a of pack.achievements) {
    const was = stepOf(a, own),
      step = Math.max(was, stepNow(pack, own, a)),
      earns = step > mainOf(a) && !own.badges.includes(a.id);
    if (earns) own.badges.push(a.id);
    if (step > was) own.medals[a.id] = { step, at: dayOf(now) };
    if (step > was || earns) fresh.push({ ...a, step, metal: metalOf(a, step), earns: earns && !a.extra });
  }
  return fresh;
}
/* what the save has of the medals. One from before there were any gets what its counts are good for, without news or a date */
export function cleanMedals(raw, pack, own) {
  const out = {};
  for (const a of pack.achievements) {
    const m = raw?.[a.id],
      most = stepsOf(a).length;
    if (m && Number.isInteger(m.step) && m.step > 0)
      out[a.id] = { step: Math.min(m.step, most), at: /^\d{4}-\d\d-\d\d$/.test(m.at) ? m.at : '' };
    else if (!raw && most > 1) {
      const step = Math.max(stepNow(pack, own, a), stepOf(a, own));
      if (step) out[a.id] = { step, at: '' };
      if (step > mainOf(a) && a.extra && !own.badges.includes(a.id)) own.badges.push(a.id);
    }
  }
  return out;
}
/* of two copies: the higher step, and for the same one the day it was first there */
export const mergeMedals = (x = {}, y = {}) =>
  Object.fromEntries(
    [...new Set([...Object.keys(x), ...Object.keys(y)])].map(k => {
      const [a, b] = [x[k], y[k]];
      if (!a || !b) return [k, a || b];
      if (a.step !== b.step) return [k, a.step > b.step ? a : b];
      return [k, !b.at || (a.at && a.at <= b.at) ? a : b];
    }),
  );
/* for a list on screen */
const named = (pack, own, x) =>
  Object.fromEntries(['name', 'hint', 'how'].filter(k => x[k]).map(k => [k, called(x[k], pack.name, own.name || pack.name)]));
export const secretsOf = (pack, own) =>
  pack.secrets
    .filter(s => owns(pack, own, s))
    .map(s => ({
      ...s,
      ...named(pack, own, s),
      found: own.secrets.includes(s.id),
      locked: (s.level || 1) > levelOf(own.xp),
    }));
/* got: has a medal. metal: which, or '' for none yet. at: the day, when it is known. n and of: how far the next step is, and
   both the same once there is none left. `how` says the number of that step */
export const achievementsOf = (pack, own) =>
  pack.achievements.map(a => {
    const steps = stepsOf(a),
      step = stepOf(a, own),
      done = step >= steps.length,
      goal = steps[Math.min(step, steps.length - 1)],
      [n, all] = steps.length > 1 ? [(a.when.count ? own.n[a.when.count] : own.days) || 0, goal] : reach(pack, own, a.when),
      /* a host may count in something else, such as hours */
      as = x => String(Math.floor(x * (a.per || 1))),
      said = named(pack, own, a);
    if (steps.length > 1) said.how = said.how.replace(as(steps[mainOf(a)]), as(goal));
    return {
      ...a,
      ...said,
      got: step > 0,
      done,
      step,
      steps: steps.length,
      metal: step ? metalOf(a, step) : '',
      at: own.medals?.[a.id]?.at || '',
      n: +as(done ? all : Math.min(n, all)),
      of: +as(all),
    };
  });
/* the day of a medal in words, with the year when it was another one. Empty when nobody knows it */
export function medalDay(at, lang = 'en-GB', now = new Date()) {
  if (!at) return '';
  const day = new Date(`${at}T12:00`);
  return day.toLocaleDateString(lang === 'en' ? 'en-GB' : lang, {
    day: 'numeric',
    month: 'long',
    ...(day.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }),
  });
}
/* the animations an achievement counts, so nothing else has to be written down */
export const watched = pack =>
  new Set(
    pack.achievements
      .flatMap(a => [a.when.count, ...(a.when.each || [])])
      .filter(k => k?.startsWith('anim:'))
      .map(k => k.slice(5)),
  );
