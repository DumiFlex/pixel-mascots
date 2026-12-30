/* The rules that need no page: settings, levels, and what is saved. */
import { firstDay, isDay, mergeDays, tidyHat } from './birthday.js';
import { cleanMedals, mergeMedals } from './book.js';
import { cleanPace, mergePace } from './odds.js';
import { isEmojiKey } from './emojis.js';
import { cleanSnail, mergeSnail } from './parcels.js';
import { cleanBonds, cleanTies, sortOut } from './ties.js';
import { cleanStory, mergeStory } from './story.js';
import { SLOTS, fits, pieces } from './wear.js';

import { cleanKept } from './looks.js';
export { SLOTS, fits, has, isOn, pieces, putOn } from './wear.js';

export const MAX_THINGS = 8,
  MAX_HELPERS = 8,
  MAX_VOLUME = 10,
  MAX_LEVEL = 20,
  MAX_SNACKS = 99;

export const DEFAULTS = {
  on: true, // off: nobody is drawn or heard, and nothing runs
  pets: [],
  muted: [],
  places: [],
  size: 'medium',
  wander: 'some',
  side: 'auto',
  things: 3,
  tidy: 5,
  helpers: 4,
  surprises: 'sometimes',
  sleep: 5,
  quiet: 'off',
  panel: 'side',
  quietTyping: true,
  company: true, // while you type they sit with you, see company.js
  photos: true, // one of them may take a picture, where the host has the book of moments
  keeping: 'wait', // what becomes of it: they ask you at once, it stays by itself, or it waits in the book for your answer
  snail: true, // the snail post, where the host has it, see snailpost.js
  stories: true, // a story in small parts, where the host has it, see story.js
  quietFrom: '',
  quietTo: '',
  hushTill: 0, // quiet for a while, until this time
  looks: {}, // what you keep of them, see looks.js: { mascot: [{ wear, colour, back }] }
  daily: {}, // who puts on something else every day, and the day it last did
  groups: [], // [{ name, pets }]
  favs: [], // buttons of the panel, as `kind:id`
  bubbles: true,
  eyes: true,
  through: false,
  shake: false,
  snacks: true,
  hunger: true,
  wishes: true, // now and then one of them wishes for something, see wishes.js
  unlocked: false,
  season: true,
  sound: false,
  volume: 5,
  ears: 'single', // the same in both ears, or 'stereo': from the side they are on. With `ownEars` when you chose that yourself
  updates: true, // whether you hear of new versions, see post.js
  post: null, // which version that was about: { v, at when the parcel first came, done it was unpacked, hid the line in the panel }
  without: [], // the plugins whose things are left out, see addons.js
  rival: '', // another plugin's mascot: '' not asked yet, 'keep' both, else what it was before we switched it off
};
/* What another plugin brought is called `plugin:thing`. While that plugin isn't there it stays in what is saved, so everything is
   as it was when it comes back */
export const isForeign = x => typeof x === 'string' && /^[a-z][a-z0-9-]{0,30}:[a-z][a-z0-9-]{0,30}$/.test(x);
export const CHOICES = {
  size: ['small', 'compact', 'medium', 'large', 'huge'],
  wander: ['none', 'little', 'some', 'lots'],
  side: ['auto', 'left', 'middle', 'right'],
  tidy: [1, 5, 15, 0],
  surprises: ['never', 'rarely', 'sometimes', 'often'],
  sleep: [1, 5, 15, 0],
  quiet: ['off', 'calm', 'peek', 'hidden'],
  panel: ['side', 'window'],
  ears: ['stereo', 'single'],
  keeping: ['ask', 'keep', 'wait'],
};
const SWITCHES = [
  'on',
  'bubbles',
  'quietTyping',
  'snail',
  'photos',
  'stories',
  'company',
  'eyes',
  'through',
  'shake',
  'snacks',
  'hunger',
  'wishes',
  'season',
  'unlocked',
  'sound',
  'updates',
];

export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
/* which way to look to see what is at x: 1 is right. What is right in front of you (near) turns nobody round */
export const towards = (x, from, was, near = 0) => (Math.abs(x - from) > near ? Math.sign(x - from) : was);
/* a number from 0 to 1 that is the same everywhere for the same seed and word */
export function luckOf(seed, word) {
  let n = (seed ^ 0x9e3779b9) >>> 0;
  for (const c of `${word}`) n = Math.imul(n ^ c.charCodeAt(0), 0x01000193) >>> 0;
  n = Math.imul(n ^ (n >>> 15), 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
  return ((n ^ (n >>> 16)) >>> 0) / 2 ** 32;
}
export const one = list => list[Math.floor(Math.random() * list.length)];
const isTime = t => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const text = (v, n) =>
  typeof v === 'string'
    ? v
        .replace(/[\u0000-\u001f\u007f]/g, '')
        .trim()
        .slice(0, n)
    : '';
export const isAward = x => typeof x === 'string' && /^[a-z][\w-]{0,40}$/i.test(x);
const isId = x => /^[a-z][\w-]{0,40}$/i.test(x);
const count = v => (Number.isFinite(v) ? clamp(Math.floor(v), 0, 1e7) : 0);
const only = (list, known) => known.filter(x => Array.isArray(list) && list.includes(x));

/* Whatever is stored, what comes out is usable: an odd value falls back to its default.
   fresh: places that came later, for settings from before those were kept track of.
   ids: the mascots there are. places: where they may stand here. defaults: what this host starts with. */
export function cleanSettings(raw, { ids, places, defaults = {}, fresh = [] }) {
  const s = raw && typeof raw === 'object' ? raw : {},
    out = { ...DEFAULTS, pets: ids.slice(0, 1), places: places.slice(0, 1), ...defaults };
  for (const k in CHOICES) if (CHOICES[k].includes(s[k])) out[k] = s[k];
  if (s.askMe === true && !CHOICES.keeping.includes(s.keeping)) out.keeping = 'ask'; // it was a switch before
  /* Stereo was what everybody had at first, and it is saved with the rest. So it only counts when somebody chose it */
  if (s.ears === 'stereo' && s.ownEars !== true) out.ears = defaults.ears || DEFAULTS.ears;
  else if (s.ears === 'stereo') out.ownEars = true;
  for (const k of SWITCHES) if (typeof s[k] === 'boolean') out[k] = s[k];
  if (Number.isFinite(s.things)) out.things = clamp(Math.round(s.things), 0, MAX_THINGS);
  if (Number.isFinite(s.helpers)) out.helpers = clamp(Math.round(s.helpers), 0, MAX_HELPERS);
  if (Number.isFinite(s.volume)) out.volume = clamp(Math.round(s.volume), 0, MAX_VOLUME);
  if (typeof s.rival === 'string' && /^[a-z]{0,20}$/.test(s.rival)) out.rival = s.rival;
  for (const k of ['quietFrom', 'quietTo']) if (isTime(s[k])) out[k] = s[k];
  if (Number.isFinite(s.hushTill) && s.hushTill > 0) out.hushTill = s.hushTill;
  Object.assign(out, cleanKept(s));
  if (s.post && typeof s.post === 'object' && /^[\w.+-]{1,40}$/.test(s.post.v))
    out.post = {
      v: s.post.v,
      at: s.post.at > 0 && Number.isFinite(s.post.at) ? s.post.at : 0,
      done: s.post.done === true,
      hid: s.post.hid === true,
    };
  /* In the order they moved in: the first one is who goes to work. Those that are not known are kept, at the end: a custom
     mascot is still being read when the page opens */
  if (Array.isArray(s.pets)) {
    const l = [...new Set(s.pets)].filter(x => typeof x === 'string' && isId(x));
    out.pets = [...l.filter(x => ids.includes(x)), ...l.filter(x => !ids.includes(x)).slice(0, 40)];
  }
  /* secrets that don't play by themselves any more, 'mascot:secret' */
  if (Array.isArray(s.muted))
    out.muted = [...new Set(s.muted)].filter(k => typeof k === 'string' && /^[\w-]{1,40}:[\w-]{1,40}$/.test(k)).slice(0, 2000);
  if (Array.isArray(s.without)) out.without = [...new Set(s.without)].filter(x => typeof x === 'string' && isId(x)).slice(0, 40);
  /* a place that is new since these were saved starts as this host has it, and one that isn't there right now keeps its place */
  const absent = l => (Array.isArray(l) ? [...new Set(l)].filter(x => isForeign(x) && !places.includes(x)).slice(0, 60) : []),
    saved = only(s.places, places),
    later = places.filter(
      p => (Array.isArray(s.knows) ? !s.knows.includes(p) : fresh.includes(p)) && defaults.places?.includes(p),
    );
  if (saved.length) out.places = only([...saved, ...later], places);
  out.places = [...only(out.places, places), ...absent(s.places)];
  out.knows = [...places, ...absent(s.knows)];
  return out;
}

/* What stands on something that moved sideways or got another width goes along: x keeps its place between the ends, half
   is how far it stays away from them. Past an end it keeps its distance to that end. */
export function along(x, was, is, half = 0) {
  const a = was.x0 + half,
    b = was.x1 - half,
    a2 = is.x0 + half,
    b2 = is.x1 - half;
  if (x <= a || b <= a) return x + is.x0 - was.x0;
  if (x >= b) return x + is.x1 - was.x1;
  return b2 > a2 ? a2 + ((x - a) / (b - a)) * (b2 - a2) : (a2 + b2) / 2;
}

/* The same on a ledge made of several cards: whoever stands on one goes where that card goes. What happens to the others
   doesn't move it, and when its own card is gone it only makes sure it isn't past the end */
export function carriedAlong(x, was, is, half = 0) {
  const off = p => Math.max(p.x0 - x, x - p.x1, 0),
    from = was.parts.reduce((p, q) => (off(q) < off(p) ? q : p)),
    to = is.parts.find(p => p.key === from.key);
  if (to) return along(x, from, to, half);
  const [a, b] = [is.x0 + half, is.x1 - half];
  return b > a ? Math.min(b, Math.max(a, x)) : (a + b) / 2;
}

/* ---- levels ---- */
/* the first TOOLS steps of an answer count, so hundreds of them don't make a grown-up overnight */
export const TOOLS = 4;
export const XP = { done: 6, tool: 1, helper: 2, fed: 3, play: 2, game: 6, secret: 5, thing: 2, badge: 8 };
export const levelXp = level => 15 * (level - 1) ** 2;
export const levelOf = xp => Math.min(MAX_LEVEL, 1 + Math.floor(Math.sqrt(Math.max(0, xp) / 15)));
export const progress = xp => {
  const l = levelOf(xp);
  return l >= MAX_LEVEL ? 1 : (xp - levelXp(l)) / (levelXp(l + 1) - levelXp(l));
};
/* ---- moving in ----
   With a starter you begin with one mascot of your choice. The others follow when the levels of those you have add up to
   this much; past the end of the list it is STEP more each time. */
export const ROOMS = [3, 7, 12, 18],
  STEP = 7;
export const roomAt = n => ROOMS[n - 1] ?? ROOMS[ROOMS.length - 1] + STEP * (n - ROOMS.length);
export const levelsOf = save => save.met.reduce((n, id) => n + levelOf(save.pets[id].xp), 0);
export function roomFor(save) {
  const sum = levelsOf(save);
  let n = 1;
  while (sum >= roomAt(n)) n++;
  return n;
}
export const allowed = (thing, level) => (thing.level || 1) <= level;

/* ---- coins ----
   Outfits, colours and snacks cost coins, once, for the mascot they are for. How many follows from how rare they are. One purse for everybody. Coins come
   from every new level of any mascot, from the first time you see each other on a day, and now and then one is found.
   What is in the purse is worked out from what was earned and what was paid, so two windows can't make it more or less. */
export const RARITY = {
  common: { price: 1, colour: '#667085', ink: '#ffffff', from: 2 },
  uncommon: { price: 2, colour: '#2e7d4f', ink: '#ffffff', from: 4 },
  rare: { price: 3, colour: '#2b6cb0', ink: '#ffffff', from: 6 },
  epic: { price: 5, dear: 6, colour: '#7c3fc4', ink: '#ffffff', from: 8 },
  legendary: { price: 8, dear: 10, colour: '#f2b632', ink: '#2a1c04', from: 9 },
};
const TIERS = Object.keys(RARITY),
  DEAREST = Math.max(...Object.values(RARITY).map(r => r.dear || r.price));
export const MASCOT_PRICE = 5,
  /* one more than this a day, at most, on top of the one that is there every day */
  LUCKY = 1;
export const KINDS = ['wear', 'colours', 'foods'];
/* a level brings one coin, every fifth one three */
export const levelCoins = level => level - 1 + 2 * Math.floor(level / 5);
/* what comes with the mascot has no rarity of its own: it is common, and costs nothing */
export const rarityOf = thing => (Object.hasOwn(RARITY, thing.rarity || '') ? thing.rarity : 'common');
/* dear: where the snail post comes, there is more to be had for nothing, and the rarest things cost more */
export const priceOf = (thing, dear = false) => {
  const r = RARITY[rarityOf(thing)];
  return thing.rarity && !thing.reward ? (dear && r.dear) || r.price : 0;
};
/* the way they hang in a shop: what is there from the start, then from common to legendary */
export const byRarity = list =>
  [...list].sort((a, b) => !!a.rarity - !!b.rarity || TIERS.indexOf(rarityOf(a)) - TIERS.indexOf(rarityOf(b)));
export const keyOf = (kind, id) => `${kind}:${id}`;
/* the snack it has most of, for when everybody is fed at once */
export const mostOf = (pack, own, settings) =>
  pack.foods
    .filter(f => bought('foods', f, own, settings) && own.snacks[f.id] > 0)
    .sort((x, y) => own.snacks[y.id] - own.snacks[x.id])[0];
export const bought = (kind, thing, own, settings) =>
  keyOf(kind, thing.id) in own.bought || (!thing.reward && (settings.unlocked || !priceOf(thing)));
/* A reward (`reward: '<award>'`) is given for something you did on the page they live on, and can't be had any other way.
   Until then it isn't shown, so nobody looks for a price */
export const onShow = (kind, thing, own) => !thing.reward || keyOf(kind, thing.id) in own.bought;
/* but what thanks for a tip can be shown under a seal, by who has a mark for it: tried on, and never bought */
export const sealed = (kind, thing, own) => thing.reward === 'tip' && !onShow(kind, thing, own);
/* What the awards in a save are worth to a mascot: theirs from now on. Gives back what is new. `gift`: something with a price
   that comes free with that award */
export function rewards(pack, own, awards) {
  const l = KINDS.flatMap(k =>
    pack[k]
      .filter(x => (awards.includes(x.reward) || awards.includes(x.gift)) && !(keyOf(k, x.id) in own.bought))
      .map(x => [k, x]),
  );
  for (const [k, x] of l) own.bought[keyOf(k, x.id)] = 0;
  return l.map(x => x[1]);
}
const sum = l => Object.values(l).reduce((a, b) => a + b, 0);
export const purse = save =>
  [...Object.values(save.pets), ...Object.values(save.away)].reduce(
    (n, p) => n + levelCoins(levelOf(p.xp)) - sum(p.bought || {}),
    save.purse.found + save.purse.made - sum(save.purse.rooms) - sum(save.purse.trips),
  );
export const coinsOf = save => Math.max(0, purse(save));

/* ---- the calendar ---- */
export const isChristmas = d => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
const minutes = t => +t.slice(0, 2) * 60 + +t.slice(3);
export function inQuietHours(s, d) {
  if (!s.quietFrom || !s.quietTo || s.quietFrom === s.quietTo) return false;
  const n = d.getHours() * 60 + d.getMinutes(),
    a = minutes(s.quietFrom),
    b = minutes(s.quietTo);
  return a < b ? n >= a && n < b : n >= a || n < b;
}
/* did you ask for quiet, for good or for a while? */
export const hushedNow = (s, d = new Date()) => s.quiet !== 'off' || s.hushTill > d;
/* how quiet they are right now, by hand or by the clock */
export const quietMode = (s, d = new Date()) =>
  s.quiet !== 'off' ? s.quiet : s.hushTill > d || inQuietHours(s, d) ? 'peek' : 'off';
export const isWinter = d => [11, 0, 1].includes(d.getMonth());
export const seasonOf = d => (isWinter(d) ? 'winter' : ['spring', 'summer', 'autumn'][Math.floor((d.getMonth() - 2) / 3)]);
/* the Sunday of Easter, by the usual sum */
export function easter(year) {
  const a = year % 19,
    b = Math.floor(year / 100),
    c = year % 100,
    h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30,
    l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    n = h + l - 7 * m + 114;
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}
/* The seasons, from the shortest to the longest: when two are on at once, the first one says what they put on. What
   belongs to one is theirs for good once it has begun. In those with `on` they put it on by themselves: the small things,
   another one every day, and the whole costume on the days with `big`. */
const day = d => (d.getMonth() + 1) * 100 + d.getDate();
const sinceEaster = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - easter(d.getFullYear())) / 864e5);
export const SEASONS = {
  newyear: { on: true, is: d => day(d) >= 1231 || day(d) <= 102, big: () => true },
  valentine: { on: true, is: d => day(d) >= 207 && day(d) <= 215, big: d => day(d) === 214 },
  easter: {
    on: true,
    is: d => {
      const n = sinceEaster(d);
      return n >= -14 && n <= 1;
    },
    big: d => sinceEaster(d) >= 0,
  },
  halloween: { on: true, is: d => day(d) >= 1015 && day(d) <= 1031, big: d => day(d) >= 1030 },
  christmas: { on: true, is: isChristmas, big: d => day(d) >= 1224 && day(d) <= 1226 },
  winter: { on: true, is: isWinter },
  spring: { is: d => [2, 3, 4].includes(d.getMonth()) },
  summer: { is: d => [5, 6, 7].includes(d.getMonth()) },
  autumn: { is: d => [8, 9, 10].includes(d.getMonth()) },
};
export const isNow = (x, now = new Date()) => !!SEASONS[x.season]?.is(now);
/* what the season brings: it is theirs from now on */
export function gifts(pack, own, now = new Date()) {
  const l = KINDS.flatMap(k =>
    pack[k].filter(x => priceOf(x) && isNow(x, now) && !(keyOf(k, x.id) in own.bought)).map(x => [k, x]),
  );
  for (const [k, x] of l) own.bought[keyOf(k, x.id)] = 0;
  return l.map(x => x[1]);
}
/* what it puts on by itself today */
export function festive(pack, settings, now = new Date()) {
  let other;
  for (const s of settings.season ? Object.keys(SEASONS) : []) {
    const { on, is, big } = SEASONS[s];
    if (!on || !is(now)) continue;
    const all = pack.wear.filter(x => x.season === s && x.auto !== false),
      l = all.filter(x => !!pack.slots?.full?.includes(x.id) === !!big?.(now));
    if (l.length) return l[now.getDate() % l.length];
    if (big) other ||= all[now.getDate() % all.length]; // a costume when there is nothing small, but never for a whole winter
  }
  return other;
}
/* the same for what is saved, where something of a plugin that isn't there right now may be among it */
const fitsLater = (pack, wear) => {
  const l = pieces(wear),
    here = l.filter(x => !isForeign(x) || pack.wear.some(w => w.id === x));
  return l.length <= SLOTS.length && (!here.length || fits(pack, here.join('+')));
};
/* what it wears: your pick, or something for the season while you have picked nothing. Right after it started over it wears
   nothing at all, and puts something on by itself again next season */
const BARE_DAYS = 45;
export function wearing(pack, own, settings, now = new Date()) {
  const auto = festive(pack, settings, now),
    open = id => {
      const x = pack.wear.find(w => w.id === id);
      return !!x && (x === auto || bought('wear', x, own, settings));
    };
  /* something of a plugin that isn't there right now: the rest of it stays on */
  const here = own.wear && pieces(own.wear).filter(x => !isForeign(x) || pack.wear.some(w => w.id === x));
  if (here && !here.length) return pack.wear[0].id;
  if (here && fits(pack, here.join('+')) && here.every(open)) return here.join('+');
  const since = own.bare ? (now - new Date(`${own.bare}T00:00`)) / 864e5 : BARE_DAYS;
  return (since < BARE_DAYS ? pack.wear[0] : auto || pack.wear[0]).id;
}
export const coloured = (pack, own, settings) =>
  pack.colours.find(x => x.id === own.colour && bought('colours', x, own, settings))?.id || pack.colours[0]?.id || '';
export const dayOf = d =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/* days in a row: today counts once, a day missed starts over */
export function greet(own, now = new Date()) {
  const today = dayOf(now),
    y = new Date(now);
  y.setDate(y.getDate() - 1);
  if (own.day === today) return false;
  own.days = own.day === dayOf(y) ? own.days + 1 : 1;
  own.day = today;
  return true;
}

/* The day somebody moved in, for good: as far back as its save remembers, or today. False when it was known */
export function moveIn(own, now = new Date()) {
  if (own.since) return false;
  const today = dayOf(now),
    first = firstDay(own, dayOf);
  own.since = first && first < today ? first : today;
  return true;
}

/* ---- peckish ----
   Counts the minutes it was awake in an open window since its last meal, so nobody comes back from a weekend to a hungry
   mascot. All it changes is which small moments it plays; nothing is ever lost. */
export const HUNGRY = 90;
export const hungry = (own, settings) => settings.hunger && own.empty >= HUNGRY;

/* ---- what is saved ----
   { v, awards: [what was earned on the page they live on, for good], met: [ids of those who moved in], anew: how often everything was started over,
     pace: { t: seconds on screen, due, rare, past }, from odds.js, once something happened by itself,
     snail: how far the snail post is, from parcels.js, where there is one,
     story: how far the story is, from story.js, once there is one,
     purse: { found: coins found, made: coins to make up for a mascot that started over, rooms: { <id>: paid }, trips: { <background>: paid }, day, lucky: found by luck that day, won: the last day a small game brought a snack },
     wish: { day, had: whether somebody has wished for something that day }, from wishes.js,
     bonds, ties: how each pair gets along and what that comes from, from ties.js,
     away: the same as pets, for mascots that are not here right now,
     pets: { <id>: { name, xp, bought: { 'wear:<id>': paid }, wear, colour, back: '' for its own place or another background, snacks: { <food>: n }, empty, place, at, secrets: [ids], badges: [ids], medals: { <achievement>: { step, at } }, n: { <counter>: n }, day, days,
       since: the day it moved in, feted: how many of its birthdays were held, see birthday.js } } } */
const counters = raw =>
  Object.fromEntries(
    Object.entries(raw && typeof raw === 'object' ? raw : {})
      .filter(([k, v]) => /^[a-z][\w:-]{0,40}$/.test(k) && count(v) > 0)
      .slice(0, 200)
      .map(([k, v]) => [k, count(v)]),
  );
/* how two of them get along, and why: ties.js */
export { BOND, BORN, FRIENDS, RIVALS, bondOf, pair } from './ties.js';
/* The record of a mascot that is only visiting: like everybody else's, but never saved. What it wears was paid for at home */
export function visiting(pack, { name, xp, wear, colour, place, at } = {}) {
  const own = cleanSave({ pets: { [pack.id]: { name, xp, wear, colour, place, at } } }, [pack]).pets[pack.id];
  for (const [kind, l] of [
    ['wear', pieces(own.wear)],
    ['colours', [own.colour]],
  ])
    for (const id of l) if (pack[kind].some(x => x.id === id)) own.bought[keyOf(kind, id)] = 0;
  return own;
}
/* a price for each of these; free ones count as 0 */
const paid = (raw, ok) =>
  Object.fromEntries(
    Object.entries(raw && typeof raw === 'object' ? raw : {})
      .filter(([k]) => ok(k))
      .map(([k, v]) => [k, Math.min(DEAREST, count(v))]),
  );
const cleanPurse = raw => {
  const p = raw && typeof raw === 'object' ? raw : {};
  return {
    found: count(p.found),
    made: count(p.made),
    rooms: paid(p.rooms, isId),
    trips: paid(p.trips, isId),
    day: isDay(p.day) ? p.day : '',
    lucky: count(p.lucky),
    won: isDay(p.won) ? p.won : '',
  };
};
export function cleanSave(raw, packs) {
  const s = raw && typeof raw === 'object' ? raw : {},
    out = {
      v: 1,
      met: [],
      anew: count(s.anew),
      pets: {},
      away: {},
      purse: cleanPurse(s.purse),
      bonds: cleanBonds(s.bonds),
      ties: cleanTies(s.ties),
    };
  if (!s.ties) out.bonds = sortOut(out.bonds);
  if (s.pace) out.pace = cleanPace(s.pace);
  if (s.snail) out.snail = cleanSnail(s.snail);
  if (isDay(s.wish?.day)) out.wish = { day: s.wish.day, had: s.wish.had === true };
  if (s.story) out.story = cleanStory(s.story);
  out.awards = Array.isArray(s.awards) ? [...new Set(s.awards.filter(isAward))].slice(0, 40) : [];

  for (const p of packs) {
    const q = s.pets?.[p.id] || s.away?.[p.id] || {};
    out.pets[p.id] = {
      name: text(q.name, 24),
      xp: count(q.xp),
      wear: q.wear && fitsLater(p, q.wear) ? q.wear : '',
      colour: p.colours.some(c => c.id === q.colour) || isForeign(q.colour) ? q.colour : '',
      back: typeof q.back === 'string' && isId(q.back) ? q.back : '',
      snacks: {
        ...Object.fromEntries(
          Object.entries(q.snacks || {})
            .filter(([k, v]) => isForeign(k) && count(v) > 0)
            .slice(0, 100)
            .map(([k, v]) => [k, Math.min(MAX_SNACKS, count(v))]),
        ),
        ...Object.fromEntries(
          p.foods.map((f, i) => [f.id, q.snacks ? Math.min(MAX_SNACKS, count(q.snacks[f.id])) : i === 0 ? 3 : 0]),
        ),
      },
      empty: Math.min(HUNGRY, count(q.empty)),
      place: text(q.place, 24),
      at: Number.isFinite(q.at) ? clamp(q.at, 0, 1) : null,
      secrets: only(
        q.secrets,
        p.secrets.map(x => x.id),
      ),
      badges: only(
        q.badges,
        p.achievements.map(x => x.id),
      ),
      n: counters(q.n),
      /* how often it was started over: the later start always wins over an older copy */
      again: count(q.again),
      bare: isDay(q.bare) ? q.bare : '',
      day: isDay(q.day) ? q.day : '',
      days: count(q.days),
      since: isDay(q.since) ? q.since : '',
      feted: count(q.feted),
    };
    out.pets[p.id].medals = cleanMedals(q.medals, p, out.pets[p.id]);
    /* from before the coins: what its level had opened stays its own */
    const own = out.pets[p.id],
      all = Object.fromEntries(KINDS.flatMap(k => p[k].map(x => [keyOf(k, x.id), x])));
    own.bought = q.bought
      ? paid(q.bought, k => k in all || isEmojiKey(k) || isForeign(k.slice(k.indexOf(':') + 1)))
      : Object.fromEntries(
          Object.entries(all)
            .filter(([, x]) => priceOf(x) && levelOf(own.xp) >= (x.level || RARITY[rarityOf(x)].from))
            .map(([k]) => [k, 0]),
        );
    rewards(p, own, out.awards);
    tidyHat(own);
  }
  /* Mascots that are not here right now, such as one somebody added and took out again: kept as they are for when they
     come back */
  for (const [id, q] of Object.entries({ ...s.away, ...s.pets }).slice(0, 60))
    if (!out.pets[id] && isId(id) && q && typeof q === 'object')
      out.away[id] = {
        ...q,
        xp: count(q.xp),
        bought: q.bought && paid(q.bought, () => true),
        here: q.here ?? !!s.met?.includes?.(id),
      };
  /* from before you had to choose: whoever used them keeps them all */
  const ids = packs.filter(p => !p.custom).map(p => p.id);
  out.met = Array.isArray(s.met)
    ? [...new Set([...s.met, ...ids.filter(id => s.away?.[id]?.here)])].filter(x => ids.includes(x))
    : ids.some(id => out.pets[id].xp > 0)
      ? ids
      : [];
  return out;
}
/* Two windows, or this browser and a saved copy: the one further along wins, and nothing found is lost. */
export function mergeSaves(a, b, packs) {
  const out = cleanSave(a, packs),
    other = cleanSave(b, packs);
  out.met = out.anew === other.anew ? [...new Set([...out.met, ...other.met])] : out.anew > other.anew ? out.met : other.met;
  /* friends and rivals come from the one that knows more, what the other one has besides is kept */
  const known = s => Object.values(s.pets).reduce((n, p) => n + p.xp, 0),
    again = (s, k) => k.split('|').reduce((n, id) => n + (s.pets[id]?.again || s.away[id]?.again || 0), s.anew * 1e6),
    ahead = known(other) > known(out),
    [mine, theirs] = [out.bonds, other.bonds];
  const [ours, others] = [out.ties, other.ties];
  out.bonds = {};
  out.ties = {};
  for (const k of new Set([mine, theirs, ours, others].flatMap(Object.keys))) {
    const later = again(other, k) - again(out, k),
      take = later ? later > 0 : ahead ? k in theirs || k in others : !(k in mine || k in ours),
      [n, tie] = take ? [theirs[k], others[k]] : [mine[k], ours[k]];
    if (n) out.bonds[k] = n;
    if (tie) out.ties[k] = tie;
  }
  if (other.anew > out.anew) out.away = other.away;
  else if (other.anew === out.anew)
    for (const [id, q] of Object.entries(other.away)) if (!(out.away[id]?.xp >= q.xp)) out.away[id] = q;
  const [c, d] = [out.purse, other.purse];
  if (other.anew > out.anew) out.purse = d;
  else if (other.anew === out.anew) {
    const late = c.day >= d.day ? c : d;
    out.purse = {
      found: Math.max(c.found, d.found),
      made: Math.max(c.made, d.made),
      rooms: { ...d.rooms, ...c.rooms },
      trips: { ...d.trips, ...c.trips },
      day: late.day,
      lucky: c.day === d.day ? Math.max(c.lucky, d.lucky) : late.lucky,
      won: c.won >= d.won ? c.won : d.won,
    };
  }
  if (other.snail && (!out.snail || other.anew > out.anew))
    out.snail = { ...other.snail, topped: other.snail.topped || !!out.snail?.topped };
  else if (other.snail && other.anew === out.anew) out.snail = mergeSnail(out.snail, other.snail);
  if (other.wish && !(out.wish?.day > other.wish.day))
    out.wish = { day: other.wish.day, had: other.wish.had || (out.wish?.day === other.wish.day && out.wish.had) };
  if (other.story && (!out.story || other.anew > out.anew)) out.story = other.story;
  else if (other.story && other.anew === out.anew) out.story = mergeStory(out.story, other.story);
  if (out.pace && other.pace) out.pace = mergePace(out.pace, other.pace);
  else if (other.pace) out.pace = other.pace;
  out.anew = Math.max(out.anew, other.anew);
  for (const p of packs) {
    const x = out.pets[p.id],
      y = other.pets[p.id],
      z = (out.pets[p.id] = y.xp > x.xp ? y : x);
    if (x.again !== y.again) {
      out.pets[p.id] = x.again > y.again ? x : y;
      continue;
    }
    z.n = Object.fromEntries(
      [...new Set([...Object.keys(x.n), ...Object.keys(y.n)])].map(k => [k, Math.max(x.n[k] || 0, y.n[k] || 0)]),
    );
    for (const k of ['secrets', 'badges'])
      z[k] = p[k === 'badges' ? 'achievements' : k].map(s => s.id).filter(s => x[k].includes(s) || y[k].includes(s));
    z.medals = mergeMedals(x.medals, y.medals);
    z.bought = { ...y.bought, ...x.bought };
    const late = x.day > y.day ? x : x.day < y.day ? y : x.days > y.days ? x : y;
    [z.day, z.days] = [late.day, late.days];
    Object.assign(z, mergeDays(x, y));
    tidyHat(z);
  }
  /* an award is for something you did: starting over doesn't take it back */
  out.awards = [...new Set([...out.awards, ...other.awards])];
  for (const p of packs) rewards(p, out.pets[p.id], out.awards);
  return out;
}

/* words with a mascot's own name in them, with the name somebody gave it */
export const called = (text, was, name) =>
  !text || !was || name === was || (name.includes(was) && text.includes(name))
    ? text
    : text.replaceAll(was, () => name).replaceAll(was.toUpperCase(), () => name.toUpperCase());
