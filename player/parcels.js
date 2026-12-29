/* The snail post in numbers. While you work a snail is on its way with a bundle, and how far it has come is how long you have
   been active. Every number is in here, and test/parcels.test.mjs plays through what comes out of them. */
import { KINDS, bought, keyOf, priceOf, rarityOf } from './rules.js';
import { emojisOf, hasEmoji } from './emojis.js';
import { due as treasure } from './treasures.js';

const MINUTE = 60;
export const PARCELS = {
  /* active seconds until each parcel of a day: there are as many as there are numbers */
  each: [15 * MINUTE, 90 * MINUTE],
  /* you are active for this long after you last did something. A host that only notices when you type says it is longer */
  runsOn: 30,
  /* while something is being done for you it goes on, but no longer than this after you last did something yourself */
  working: 5 * MINUTE,
  /* nobody has clicked on the bundle for so many active seconds: somebody opens it by himself */
  alone: 5 * MINUTE,
  snacks: [1, 3],
  /* what else is in it, in percent. The rest of the time it is only the snacks */
  odds: { coin: 15, coins: 2.5, common: 6, uncommon: 3.6, rare: 2, epic: 0.9, legendary: 0.5 },
  coins: 3, // so many are "coins"
  sure: 15, // after 14 without something to keep there always is something in the next
  topUp: 0.25, // what was saved before there was a snail is worth this much more, once: the dearest things cost more since
};
const TIERS = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

/* What there is to find: all that costs coins and isn't theirs yet, for the mascots that are out. Nothing of a season, which
   comes by itself, no rewards, and nothing another plugin brings. emojis: whether there are any here. { common: [{ pack, kind, thing }], ... } */
export function finds(packs, save, settings, emojis = false) {
  const out = Object.fromEntries(TIERS.map(r => [r, []]));
  for (const pack of packs) {
    if (emojis)
      for (const thing of emojisOf(pack.id))
        if (thing.price && !hasEmoji(thing, save.pets[pack.id], settings))
          out[thing.rarity].push({ pack, kind: 'emojis', thing });
    for (const kind of KINDS)
      for (const thing of pack[kind])
        if (priceOf(thing) && !thing.season && !thing.from && !bought(kind, thing, save.pets[pack.id], settings))
          out[rarityOf(thing)].push({ pack, kind, thing });
  }
  return out;
}
/* What is in the next one: { snacks: how many, coins, find: { pack, kind, thing } or null, award }. award: the find
   is a treasure (treasures.js), which takes the place of what else would have been in it. dry: how many in a row had nothing to
   keep. Never a second one of anything: when there is nothing left of a rarity it is a coin instead */
export function pick(packs, save, settings, rnd = Math.random, emojis = false) {
  const [a, b] = PARCELS.snacks,
    out = { snacks: a + Math.floor(rnd() * (b - a + 1)), coins: 0, find: null },
    special = treasure(packs, save, save.snail.all + 1);
  if (special) return { ...out, award: special.award, find: special.all[Math.floor(rnd() * special.all.length)] };
  if (settings.unlocked) return out; // there is nothing left to give
  const all = finds(packs, save, settings, emojis),
    { odds } = PARCELS,
    draw = (names, r) => names.find(k => (r -= odds[k]) < 0),
    due = save.snail.dry + 1 >= PARCELS.sure,
    left = TIERS.filter(k => all[k].length),
    what =
      due && left.length
        ? draw(left, rnd() * left.reduce((n, k) => n + odds[k], 0)) || left[0]
        : draw(Object.keys(odds), rnd() * 100);
  if (what === 'coin' || (what && !all[what]?.length && what !== 'coins')) out.coins = 1;
  else if (what === 'coins') out.coins = PARCELS.coins;
  else if (what) out.find = all[what][Math.floor(rnd() * all[what].length)];
  return out;
}

/* ---- what is saved ----
   { sec: active seconds since the last one, day, n: how many were opened that day, all: how many ever, dry: how many in a row had
     nothing to keep, since: the day the one that is here now came, topped: the coins from before were made worth more } */
const count = v => (Number.isFinite(v) && v > 0 ? Math.min(1e7, Math.floor(v)) : 0),
  isDay = d => /^\d{4}-\d\d-\d\d$/.test(d);
export function cleanSnail(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  return {
    sec: count(s.sec),
    day: isDay(s.day) ? s.day : '',
    n: count(s.n),
    all: count(s.all),
    dry: count(s.dry),
    since: isDay(s.since) ? s.since : '',
    topped: s.topped === true,
  };
}
/* two windows: the one that has opened more of them is further on, else the one that has gathered more */
export function mergeSnail(a, b) {
  const far = a.all !== b.all ? (a.all > b.all ? a : b) : a.day !== b.day ? (a.day > b.day ? a : b) : a.sec >= b.sec ? a : b;
  return { ...far, topped: a.topped || b.topped };
}
/* what the snail is doing: { k: how far it has come, 0 to 1, ready, left: active seconds to go }, or null when it doesn't come
   any more today */
export function wayTo(s, today) {
  const n = s.day === today ? s.n : 0,
    need = PARCELS.each[n];
  if (s.since) return { k: 1, ready: true, left: 0 };
  if (need === undefined) return null;
  return { k: Math.min(1, s.sec / need), ready: s.sec >= need, left: Math.max(0, need - s.sec) };
}
/* so many active seconds more. Gives whether it has just arrived */
export function gather(s, sec, today) {
  const way = wayTo(s, today);
  if (!way || s.since) return false;
  s.sec += sec;
  if (!wayTo(s, today).ready) return false;
  s.since = today;
  return true;
}
/* It is opened. found: there was something in it to keep, or null when that doesn't count. Gives whether it was the first of its day, the one with the coin of the day. One that has waited since yesterday
   still is yesterday's */
export function used(s, today, found) {
  const day = s.since || today,
    n = s.day === day ? s.n : 0;
  Object.assign(s, {
    sec: 0,
    since: '',
    day: s.day > day ? s.day : day,
    all: s.all + 1,
    dry: found === null ? s.dry : found ? 0 : s.dry + 1,
  });
  if (s.day === day) s.n = n + 1;
  return !n;
}
export const owned = (save, { pack, kind, thing }) => {
  save.pets[pack.id].bought[keyOf(kind, thing.id)] = 0;
};
/* once: what somebody has saved buys at least what it did before */
export function topUp(save, coins) {
  if (save.snail.topped) return 0;
  const more = Math.ceil(coins * PARCELS.topUp);
  save.snail.topped = true;
  save.purse.made += more;
  return more;
}
