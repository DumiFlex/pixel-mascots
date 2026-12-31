/* What a moment is called, and what is written on its picture. All of it from what is saved with it, so a picture can be made
   again later. */
import { backgrounds } from '../../../player/index.js';
import { say } from '../../../plugin/src/words.js';
import { both, low } from '../dates.js';
import { lookAt } from './backdrop.js';

const two = n => String(n).padStart(2, '0');
export const dayOf = d => `${two(d.getDate())}/${two(d.getMonth() + 1)}`;
export const dateOf = d => `${dayOf(d)}/${d.getFullYear()}`;
export const clockOf = d => `${two(d.getHours())}:${two(d.getMinutes())}`;

/* what they do together, as the name of a picture. The panel names the same scenes as things to ask for */
export const SCENES = {
  selfie: 'Selfie!',
  party: 'The party',
  heroes: 'Heroes',
  race: 'The race',
  snow: 'Snowball fight',
  chase: 'After you!',
  wake: 'Good morning!',
  fish: 'My fish!',
  ice: 'On the ice',
  lullaby: 'The lullaby',
  tower: 'The tower',
  campfire: 'Around the fire',
  birthday: 'Happy birthday!',
  newyear: 'Happy New Year!',
  cupcake: 'One month already!',
  fountain: 'The fountain',
  bath: 'The hot bath',
  ride: 'Hold on tight',
  hat: 'Nice hat!',
  tongue: 'Snack attack',
  revenge: 'Getting even',
  peck: 'Bird attack',
  nest: 'The new nest',
  spell: 'A bit of magic',
  setfree: 'Swim away!',
  morning: 'Good morning!',
  hatjet: 'Up it goes',
  hide: 'Hide and seek',
  goal: 'Goal!',
  copy: 'Copycat',
  band: 'The band',
  carol: 'The carol',
  story: 'A scary story',
  photo: 'Say cheese!',
  yawn: 'So sleepy',
  share: 'For you',
  sit: 'Side by side',
  huff: 'Not talking',
  block: 'No way past',
  unplug: 'Lights out',
  soak: 'A bit of rain',
  shock: 'Bzzt!',
  behind: 'It wasn’t me',
  shove: 'Move along',
  steal: 'Mine now',
  listen: 'Good music',
  housecall: 'Come on in',
  squatter: 'That is my nest!',
  court: 'At court',
  dragon: 'The knight and the dragon',
  sorry: 'Sorry about that',
  line: 'My side, your side',
  tellhim: 'Pass it on',
  rub: 'The line is gone',
  shake: 'The secret handshake',
  finish: 'Two voices, one sentence',
  keep: 'Half for a friend',
  door: 'Welcome back!',
  standup: 'Hands off!',
  sauna: 'In the sauna',
  siesta: 'A quiet hour',
  contest: 'Who sleeps longer',
  cycle: 'Round it goes',
  repairs: 'Fixing the house',
  hotel: 'A room for the night',
  weathercock: 'Where the wind blows',
  staff: 'A word of thanks',
  bed: 'The best bed',
  fence: 'A wall between them',
  tornmap: 'The torn map',
};
/* and what one of them does alone, by the name of the animation */
const ALONE = [
  [/^(honk|loud)/, 'Honk!'],
  [/^(flap|stretch|preen)/, 'A good stretch'],
  [/^(sleep|oneleg|bathnap|snore|nap|hang-sleep)/, 'Fast asleep'],
  [/^yawn|^hang-yawn/, 'So sleepy'],
  [/^(eat|drink|crumb|toast|sip|snack|hang-snack)/, 'Snack time'],
  [/^(run|flee|chase)/, 'In a hurry'],
  [/^(walk|sneak)/, 'Out for a walk'],
  [/^(fly|glide|takeoff|touchdown|hover)/, 'Up in the air'],
  [/^(dance|groove|party|rave)/, 'Dancing'],
  [/^(sing|croon|carols|song|trumpet|marimba|guitar|tuba|drums|keys|squeeze)/, 'Music!'],
  [/^(wave|hello|hey|wait-wave)/, 'Hello there'],
  [/^(hearts|nuzzle|tap-hearts|tap-nuzzle|hug)/, 'Friends'],
  [/^(giggle|tickle)/, 'That tickles!'],
  [/^(sneeze|hang-sneeze)/, 'Achoo!'],
  [/^(coin)/, 'A coin!'],
  [/^(ball|play-ball|hold)/, 'With the ball'],
  [/^(scared|wake-jump|fright)/, 'Oh no!'],
  [/^(sulk|grumpy|tantrum)/, 'In a mood'],
  [/^(jump|leap|roll)/, 'Hop!'],
  [/^(hang)/, 'Just hanging'],
  [/^(skate|slip|slide)/, 'On the ice'],
  [/^(fish)/, 'Gone fishing'],
  [/^(bath|soak|spa|puddle|shower|rainy|bubbles)/, 'Bath time'],
  [/^(read|story|recital)/, 'A good book'],
  [/^(cold|snowman|flake|boots)/, 'Brrr!'],
  [/^(campfire|marshmallow|tale)/, 'By the fire'],
];

/* what they wear, in words. Nothing where they wear nothing */
const clothesOf = (pack, wear) => pack?.wear.filter(x => wear.split('+').includes(x.id) && x !== pack.wear[0]) || [];
export const wornBy = (pack, wear) =>
  clothesOf(pack, wear)
    .map(x => low(x.name))
    .join(', ');

/* a friend's mascot */
export const theirs = id => !!id?.includes('@');
/* what is saved with a moment besides its pictures. k: what pick() and aim() found */
export function recordOf({ m, at, store, now = new Date() }) {
  const { on } = m,
    line = store.line || (x => x), // these names are English in here
    /* everybody who took part, also those there was no room for in the picture */
    who = [...new Set([...at.who, on?.by, ...(on?.with || [])])].filter(id => at.who.includes(id) || store.pack(id)),
    first = on?.by || at.who[0],
    /* with friends there it is about yours: theirs has no page in your book, and its easter eggs aren't your finds */
    lead = theirs(first) ? who.find(id => !theirs(id)) || first : first,
    of = m.crew.find(c => c.id === lead),
    pack = store.pack(lead),
    egg = on?.kind === 'egg' && lead === first && !theirs(first) && pack?.secrets.find(s => s.id === on.id),
    wear = of?.wear || '',
    dressed = clothesOf(pack, wear),
    kind = egg ? 'egg' : who.length > 1 ? 'together' : dressed.length ? 'season' : 'everyday';
  return {
    at: now.getTime(),
    kind,
    of: on?.id || of?.anim || '',
    by: lead,
    who,
    name: egg
      ? egg.name
      : on?.kind === 'group'
        ? line(SCENES[on.id]) || store.world.together.nameOf(on.id) || line('All together')
        : who.length > 1
          ? line('Side by side')
          : line(ALONE.find(([r]) => r.test(of?.anim || ''))?.[1]) || say('justOne', { name: store.nameOf(lead) }),
    names: who.map(id => store.nameOf(id)),
    wears: wornBy(pack, wear),
    said: m.said || '',
    back: store.scene(lead).scene,
    ...(egg && { nr: [pack.secrets.indexOf(egg) + 1, pack.secrets.length] }), // the pocket it has in the book
  };
}
/* the words for a picture of it. t: words.js */
export function factsOf(r, t) {
  const d = new Date(r.at);
  return {
    kind: r.kind,
    name: r.name,
    who: both(r.names),
    date: dateOf(d),
    day: dayOf(d),
    clock: clockOf(d),
    wears: r.wears || t('nothing'),
    where: stageOf(r) ? placeIn(`stage_${r.stage.scene}`, t) : t(`back_${lookOf(r).scene.split(':')[0]}`),
    nr: r.nr ? t('nrOf', { n: r.nr[0], all: r.nr[1] }) : r.who.length > 1 ? t('friendsN', { n: r.who.length }) : '',
  };
}
/* the plugins have no name for the scenes of easter eggs */
const placeIn = (k, t) => (t(k) === k ? t('stage_any') : t(k));
const stageOf = r => (backgrounds.STAGES.includes(r.stage?.scene) ? r.stage : null);
/* where it is. A moment from before there was a choice is at home with the one it is about */
export const lookOf = r => ({
  ...lookAt([r.back, backgrounds.OWN[r.by]].find(x => backgrounds.SCENES.includes(x)) || 'meadow', new Date(r.at)),
  ...(stageOf(r) && { stage: r.stage }),
});
