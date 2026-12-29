/* The emojis a mascot can hold up over its head: which there are, and how you come by them. The pictures are the ones in
   mascots/<id>/emojis, and only a host that has them offers any. Six are there from the start. The others come with levels,
   with its easter eggs, for coins, or in the snail's bundle. */
import { keyOf, levelOf } from './rules.js';

const COSTS = { uncommon: 2, rare: 3, epic: 4 };
const MOODS = [
  ['ok', 'Thumbs up'],
  ['lul', 'Laughing'],
  ['love', 'In love'],
  ['salute', 'Salute'],
  ['sad', 'Sad'],
  ['sleep', 'Asleep'],
  ['pog', 'Wow', { rarity: 'uncommon' }],
  ['cool', 'Deal with it', { rarity: 'uncommon' }],
  ['sip', 'Sipping tea', { rarity: 'uncommon' }],
  ['think', 'Thinking', { rarity: 'uncommon' }],
  ['sus', 'Suspicious', { rarity: 'uncommon' }],
  ['popcorn', 'Popcorn', { rarity: 'rare' }],
  ['cry', 'Crying', { rarity: 'rare' }],
  ['rage', 'Rage', { rarity: 'rare' }],
  ['stonks', 'Stonks', { rarity: 'epic' }],
  ['fine', 'This is fine', { rarity: 'epic' }],
  ['facepalm', 'Facepalm', { rarity: 'epic' }],
  ['comfy', 'Comfy', { level: 5 }],
  ['clown', 'Clown', { level: 8 }],
  ['bigbrain', 'Big brain', { level: 10 }],
];
/* two only this one has: for so many of its easter eggs */
const OWN = {
  cobble: { moai: 'Stone face', nope: 'You shall not pass' },
  rollo: { hide: 'Not here', vibe: 'Vibing' },
  bruno: { yuzu: 'Unbothered', spa: 'Hot spring' },
  gus: { honk: 'Honk', knife: 'Knife' },
  moby: { spout: 'Fountain', gulp: 'Gulp' },
  brick: { snap: 'Snap', wall: 'Talking to a wall' },
  nimbo: { rain: 'Raining', crash: 'Crashed' },
  nook: { home: 'Nobody home', move: 'Moving out' },
};
const EGGS = [3, 8];
const made = (id, name, how = {}) => ({ id, name, ...how, price: COSTS[how.rarity] || 0 });
/* those of this mascot: { id, name, price, rarity, level, eggs }. None for one that somebody made */
export const emojisOf = id =>
  Object.hasOwn(OWN, id)
    ? [...MOODS.map(x => made(...x)), ...Object.entries(OWN[id]).map(([k, name], i) => made(k, name, { eggs: EGGS[i] }))]
    : [];
export const hasEmoji = (x, own, settings) =>
  settings.unlocked ||
  keyOf('emojis', x.id) in own.bought ||
  (x.level ? levelOf(own.xp) >= x.level : x.eggs ? own.secrets.length >= x.eggs : !x.price);
/* the save knows all of them, whichever host it comes from */
const KEYS = new Set([...MOODS.map(x => x[0]), ...Object.values(OWN).flatMap(o => Object.keys(o))].map(id => `emojis:${id}`));
export const isEmojiKey = k => KEYS.has(k);
