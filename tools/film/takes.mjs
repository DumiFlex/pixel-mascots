/* What is filmed: real scenes, started the way the buttons on the pages start them.
   cast: who is there, from left to right. before: how long they just stand there first. */
const LINE = ['rollo', 'brick', 'nimbo', 'cobble', 'bruno', 'nook', 'moby', 'gus'],
  together = id => `film.world.together.play('${id}', null, true)`;
export const TAKES = {
  /* somebody cuts Rollo's wire (player/twists.js), and that somebody is Brick */
  wire: {
    cast: LINE,
    before: 3,
    seconds: 27,
    start: `film.pet('rollo').secret('wire', { id: 'wire', egg: film.pet('rollo').pack.secrets.find(x => x.id === 'wire'), by: film.pet('brick') })`,
  },
  /* Salty's easter egg: the boulder is loose */
  boulder: {
    cast: ['moby', 'rollo', 'brick', 'nimbo', 'cobble', 'gus', 'nook', 'bruno'],
    seconds: 10,
    start: `film.pet('cobble').secret('boulder')`,
  },
  /* everybody close together, with Brick on the outside: he sets up the camera, and they gather beside it */
  photo: {
    cast: ['rollo', 'cobble', 'nimbo', 'nook', 'moby', 'bruno', 'gus', 'brick'],
    seconds: 13,
    start: `film.world.together.play('photo', film.pet('brick'), true)`,
  },
  /* everybody in the costume that says thank you for a tip. Bruno is the king, so he has the longest way to go */
  court: {
    cast: ['bruno', 'brick', 'nook', 'moby', 'cobble', 'nimbo', 'rollo', 'gus'],
    wear: 'court',
    before: 1,
    seconds: 58,
    start: together('court'),
  },
  /* the knight and the dragon who thinks he is a dog */
  dragon: {
    cast: ['moby', 'cobble', 'bruno', 'gus'],
    at: { moby: 0.08, cobble: 0.2, bruno: 0.3, gus: 0.42 },
    wear: 'court',
    before: 1,
    seconds: 93.5,
    start: together('dragon'),
  },
  /* the same on a message box, which ends long before the screen does: --width 1200 --height 380 */
  'dragon-box': {
    cast: ['moby', 'cobble', 'bruno', 'gus'],
    at: { moby: 0.08, cobble: 0.2, bruno: 0.3, gus: 0.42 },
    wear: 'court',
    before: 1,
    seconds: 100,
    ledge: [215, 215, 40, 70],
    start: together('dragon'),
  },
  /* the knight's own secret, close up: --width 450 --height 123 */
  joust: { cast: ['gus'], wear: 'court', before: 1, seconds: 11, start: `film.pet('gus').secret('joust')` },
  /* everybody else's, the same way */
  ...Object.fromEntries(
    [
      ['brick', 'salute', 16],
      ['nimbo', 'ballad', 15.5],
      ['nook', 'decree', 14],
      ['bruno', 'fanfare', 13],
      ['moby', 'lookout', 12.5],
      ['cobble', 'foresee', 13],
      ['rollo', 'juggle', 10],
    ].map(([id, trick, seconds]) => [
      trick,
      { cast: [id], wear: 'court', before: 4, seconds, start: `film.pet('${id}').secret('${trick}')` },
    ]),
  ),
  /* what they do at court without being asked: the king goes for a walk past everybody, and each of them has manners of its own */
  bows: {
    cast: ['bruno', 'moby', 'cobble', 'gus'],
    wear: 'court',
    before: 1,
    seconds: 11,
    start: `void film.pet('bruno').go(() => film.pet('bruno').walk(720))`,
  },
  halt: {
    cast: ['gus', 'brick'],
    wear: 'court',
    before: 1,
    seconds: 13,
    start: `void film.pet('gus').go(() => film.pet('gus').walk(720))`,
  },
  mimic: {
    cast: ['rollo', 'bruno'],
    at: { rollo: 0.12, bruno: 0.3 },
    wear: 'court',
    before: 1,
    seconds: 13,
    start: `void film.pet('bruno').go(() => film.pet('bruno').walk(600))`,
  },
  dub: { cast: ['bruno'], wear: 'court', before: 6, seconds: 12, start: `film.stroke('bruno')` },
  late: {
    cast: ['bruno', 'moby', 'nook'],
    wear: { bruno: 'court', moby: 'pirate', nook: 'igloo' },
    before: 1,
    seconds: 13,
    start: `void film.pet('bruno').go(() => film.pet('bruno').walk(720))`,
  },
  rival: {
    cast: ['bruno', 'gus'],
    wear: { bruno: 'court', gus: 'crown' },
    before: 1,
    seconds: 14,
    start: `void film.pet('bruno').go(() => film.pet('bruno').walk(720))`,
  },
  ninja: {
    cast: ['rollo', 'brick'],
    wear: { rollo: 'ninja', brick: 'court' },
    before: 1,
    seconds: 18,
    start: `void film.pet('rollo').go(() => film.pet('rollo').walk(720))`,
  },
  same: {
    cast: ['nimbo', 'cobble'],
    wear: { nimbo: 'santa', cobble: 'santa' },
    before: 1,
    seconds: 12,
    start: `void film.pet('nimbo').go(() => film.pet('nimbo').walk(720))`,
  },
  tophats: {
    cast: ['gus', 'rollo'],
    wear: { gus: 'tophat', rollo: 'top' },
    before: 1,
    seconds: 12,
    start: `void film.pet('gus').go(() => film.pet('gus').walk(720))`,
  },
  listen: { cast: LINE, seconds: 34, start: together('listen') },
  band: { cast: LINE, seconds: 34, start: together('band') },
  /* little wishes: a cloud, the pointer on it, a click, and the coin at the end: --height 320. Before it there is the coin of the day */
  ...Object.fromEntries(
    [
      ['photo', 'bruno', 'photo', 33],
      ['wear', 'cobble', 'wear', 14],
      ['snack', 'moby', 'feed', 22],
      ['bath', 'bruno', 'bruno', 28],
    ].map(([id, who, wish, seconds]) => [
      `wish-${id}`,
      {
        cast: id === 'photo' ? ['bruno', 'gus'] : ['rollo', who, 'gus'],
        settings: { wishes: true, unlocked: false },
        words: true,
        before: 9,
        seconds,
        start: `film.wish('${who}', '${wish}')`,
      },
    ]),
  ),
  /* only this one was made for the film. It has nothing behind it, to be laid over the others */
  title: { page: 'title.html', clear: true, cast: [], before: 0.1, seconds: 1.2, start: `document.body.className = 'go'` },
};
