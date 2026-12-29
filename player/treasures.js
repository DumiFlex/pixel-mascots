/* What can't be bought: things other plugins bring, for everybody who doesn't have those plugins. The snail post has one of them
   on certain bundles, always the same ones. They are rewards (rules.js), so until then nobody sees them, and then all of the
   mascots have theirs, each in his size. Where the plugin itself is there, its things are, and the snail doesn't bring them.
   A mascot somebody made has none: there is no drawing for it. */
import { album } from './animator.js';
import { fitted } from './guests.js';
import { serve } from './kitchen.js';
import { sewn } from './sewing.js';
import { drop } from './util.js';

/* at: the bundle it is in, counted from the very first one. With two bundles a day the last one takes five weeks */
export const TREASURES = [
  { at: 3, id: 'clean-paste:cookie', name: 'Fortune cookie', kind: 'foods', rarity: 'rare' },
  { at: 8, id: 'clean-paste:hat', name: 'Paper hat', on: 'head', rarity: 'rare' },
  { at: 15, id: 'comfy-chat:palette', name: 'Palette cookie', kind: 'foods', rarity: 'rare' },
  { at: 22, id: 'clean-paste:clip', name: 'Paper clip', on: 'neck', rarity: 'rare' },
  { at: 30, id: 'comfy-chat:beret', name: 'Beret', on: 'head', rarity: 'epic' },
  { at: 38, id: 'hwmon:ram', name: 'Memory stick', kind: 'foods', rarity: 'epic' },
  { at: 47, id: 'comfy-chat:camera', name: 'Camera', on: 'neck', rarity: 'epic' },
  { at: 58, id: 'hwmon:fan', name: 'Little fan', on: 'neck', rarity: 'epic' },
  { at: 70, id: 'hwmon:propeller', name: 'Propeller cap', on: 'head', rarity: 'legendary' },
].map(x => ({ kind: 'wear', ...x, reward: `snail-${x.id.replace(':', '-')}` }));

/* and what they are given for something else: the hat in the chest at the end of the story (story.js) */
export const GIFTS = [
  { id: 'story:pirate', name: 'Pirate hat', kind: 'wear', on: 'head', rarity: 'epic', reward: 'story-map' },
  { id: 'story:fur', name: 'Fur hat', kind: 'wear', on: 'head', rarity: 'epic', reward: 'story-ice' },
  { id: 'story:cloth', name: 'Pharaoh’s cloth', kind: 'wear', on: 'head', rarity: 'epic', reward: 'story-sand' },
  { id: 'story:octo', name: 'Little octopus', kind: 'wear', on: 'head', rarity: 'epic', reward: 'story-deep' },
  { id: 'story:flyer', name: 'Flying cap', kind: 'wear', on: 'head', rarity: 'epic', reward: 'story-sky' },
];

const given = new WeakMap(),
  things = new WeakMap(); // the same ones when they come back, with the names they have in another language
/* Puts with this pack what it doesn't have yet. Twice does no harm */
export function treasures(pack) {
  if (pack.custom || !pack.tailor) return;
  if (!given.has(pack)) {
    given.set(pack, new Map());
    things.set(pack, {});
  }
  const mine = given.get(pack),
    all = things.get(pack);
  for (const { id, name, kind, on, rarity, reward } of [...TREASURES, ...GIFTS]) {
    const pic = fitted(id, pack.id);
    if (!pic || pack[kind].some(x => x.id === id)) continue;
    const thing = (all[id] ||= { id, name, rarity, reward, auto: false });
    if (kind === 'foods') {
      mine.set(id, serve(pack, thing, pic));
      continue;
    }
    const cut = sewn(pic, pic.pin),
      slots = (pack.slots ||= {}),
      l = (slots[on] ||= []);
    if (pic.front) cut.front = sewn(pic.front, pic.front.pin);
    pack.tailor[on](id, cut);
    l.push(id);
    pack.wear.push(thing);
    mine.set(id, () => {
      drop(pack.wear, thing);
      drop(l, id);
      pack.tailor[on](id, null);
    });
  }
}
/* The plugin they are from has come, and brings its own */
export function letGo(pack, plugin) {
  const mine = given.get(pack);
  if (!mine) return;
  for (const [id, off] of [...mine])
    if (id.startsWith(plugin)) {
      off();
      mine.delete(id);
    }
  album.clear();
}
/* The one that is due with bundle number n, for one of those who are out: { award, find }, or null. Whoever had more bundles
   than that before there were any gets them one by one */
export function due(packs, save, n) {
  for (const x of TREASURES) {
    if (x.at > n) return null;
    if (save.awards.includes(x.reward)) continue;
    const l = packs.filter(p => p[x.kind].some(y => y.id === x.id && y.reward));
    if (l.length)
      return { award: x.reward, all: l.map(pack => ({ pack, kind: x.kind, thing: pack[x.kind].find(y => y.id === x.id) })) };
  }
  return null;
}
/* the bundle the next one is in, or 0 when they have them all */
export function nextAt(packs, save) {
  const x = TREASURES.find(
    y => !save.awards.includes(y.reward) && packs.some(p => p[y.kind].some(z => z.id === y.id && z.reward)),
  );
  return x ? Math.max(x.at, save.snail.all + 1) : 0;
}
