/* What is filmed: real scenes, started the way the buttons on the pages start them.
   cast: who is there, from left to right. before: how long they just stand there first. */
const LINE = ['rollo', 'brick', 'nimbo', 'cobble', 'bruno', 'nook', 'lump', 'dunk', 'mop', 'noodle', 'moby', 'gus'],
  together = id => `film.world.together.play('${id}', null, true)`;
const since = '2026-03-01',
  /* two of them who are friends, or have fallen out */
  bonds = l =>
    `Object.assign(film.mascots.save.bonds, ${JSON.stringify(Object.fromEntries(l.map(([a, b, n]) => [[a, b].sort().join('|'), n])))});`,
  scene = (id, who, l = [], first = '') => `${bonds(l)} ${first} film.world.together.play('${id}', film.pet('${who}'), true);`,
  sorry = (n, day) =>
    `film.mascots.save.ties['gus|rollo'] = { l: [['rob', 'gus', '${since}']], f: { by: 'gus', day: '${since}', tries: ${n}, last: '${day}' } };`;
/* several of a kind: the first lives here, and the others visit, each in a colour of its own */
const several = (pack, colours, at, seconds, id, more) => ({
  cast: [pack],
  at: { [pack]: at[0] },
  friends: colours.map((colour, i) => ({ id: `${pack}@${i + 1}`, pack, colour, at: at[i + 1] })),
  before: 1,
  seconds,
  start: `film.world.together.play('${id}', film.pet('${pack}'), true)`,
  ...more,
});
export const TAKES = {
  np_floor: { page: 'notepad.html', way: 'floor', cap: 'A  ·  Sits at the bottom of the window', seconds: 24, start: 'void film.play()' },
  np_line: { page: 'notepad.html', way: 'line', who: 'rollo', cap: 'B  ·  Walks along the line you write', seconds: 24, start: 'void film.play()' },
  np_edge: { page: 'notepad.html', way: 'edge', who: 'bruno', cap: 'C  ·  Looks over the bottom edge', seconds: 24, start: 'void film.play()' },
  tilt: several('gus', ['grey'], [0.25, 0.75], 26, 'tilt'),
  vee: several('gus', ['grey', 'night'], [0.5, 0.3, 0.7], 27, 'vee'),
  heist: several('gus', ['grey', 'night', 'gold'], [0.2, 0.4, 0.6, 0.8], 34, 'heist'),
  wall: several('brick', ['sand', 'moss', 'berry', 'slate', 'china'], [0.5, 0.2, 0.32, 0.65, 0.8, 0.9], 23, 'wall'),
  shimmer: several('rollo', ['teal', 'pink', 'coral'], [0.4, 0.15, 0.65, 0.88], 20, 'shimmer'),
  street: several('nook', ['oak', 'barn', 'harbour', 'plum'], [0.5, 0.2, 0.35, 0.65, 0.8], 24, 'street'),
  tempest: several('nimbo', ['dusk', 'mint'], [0.5, 0.25, 0.75], 20, 'tempest'),
  fountains: several('moby', ['orca', 'coral', 'mint'], [0.4, 0.15, 0.65, 0.9], 30, 'fountains'),
  taller: several('cobble', ['blue', 'green'], [0.5, 0.25, 0.75], 24, 'taller'),
  yawns: several('noodle', ['snow', 'red', 'ash'], [0.2, 0.4, 0.6, 0.8], 34, 'yawns'),
  standoff: several('bruno', ['cocoa'], [0.3, 0.7], 27, 'standoff'),
  bathhouse: several('bruno', ['sand', 'rose'], [0.2, 0.5, 0.8], 27, 'bathhouse'),
  pile: several('bruno', ['cocoa', 'slate', 'sand'], [0.4, 0.15, 0.65, 0.88], 40, 'pile'),
  /* friends and feuds (player/friends.js, player/pairs.js) */
  sorry1: {
    cast: ['gus', 'rollo', 'brick'],
    before: 1,
    seconds: 37,
    start: scene('sorry', 'gus', [['gus', 'rollo', -6]], sorry(0, '')),
  },
  sorry2: {
    cast: ['gus', 'rollo', 'brick'],
    before: 1,
    seconds: 37,
    start: scene('sorry', 'gus', [['gus', 'rollo', -6]], sorry(1, since)),
  },
  sorry3: {
    cast: ['gus', 'rollo', 'brick'],
    before: 1,
    seconds: 38,
    start: scene('sorry', 'gus', [['gus', 'rollo', -6]], sorry(2, since)),
  },
  shake: { cast: ['brick', 'nook', 'bruno'], before: 1, seconds: 18, start: scene('shake', 'brick', [['brick', 'nook', 8]]) },
  finish: {
    cast: ['cobble', 'moby', 'rollo'],
    before: 1,
    seconds: 18,
    start: scene('finish', 'cobble', [['cobble', 'moby', 8]]),
  },
  keep: { cast: ['bruno', 'gus'], before: 1, seconds: 42, start: scene('keep', 'bruno', [['bruno', 'moby', 8]]) },
  door: {
    cast: ['nook', 'gus', 'bruno'],
    before: 1,
    seconds: 36,
    start: `film.world.together.kept.set('bruno', { id: 'nook', picture: film.pet('bruno').pack.thing('melon') }); ${bonds([['bruno', 'nook', 8]])} film.world.together.play('door', film.pet('bruno'), false, film.pet('nook'))`,
  },
  standup: { cast: ['rollo', 'gus', 'brick'], before: 1, seconds: 42, start: scene('standup', 'gus', [['brick', 'rollo', 8]]) },
  line: { cast: ['brick', 'nimbo', 'bruno'], before: 1, seconds: 34, start: scene('line', 'brick') },
  tellhim: { cast: ['brick', 'bruno', 'nimbo'], before: 1, seconds: 19, start: scene('tellhim', 'brick') },
  rub: { cast: ['brick', 'nimbo'], before: 1, seconds: 26, start: scene('rub', 'brick') },
  sauna: { cast: ['cobble', 'moby', 'nook'], before: 1, seconds: 24, start: scene('sauna', 'cobble', [['cobble', 'moby', 8]]) },
  siesta: { cast: ['bruno', 'gus', 'rollo'], before: 1, seconds: 28, start: scene('siesta', 'bruno', [['bruno', 'gus', 8]]) },
  cycle: { cast: ['moby', 'nimbo', 'cobble'], before: 1, seconds: 22, start: scene('cycle', 'moby', [['moby', 'nimbo', 8]]) },
  repairs: { cast: ['brick', 'nook'], before: 1, seconds: 28, start: scene('repairs', 'brick', [['brick', 'nook', 8]]) },
  weathercock: { cast: ['rollo', 'nook'], before: 1, seconds: 30, start: scene('weathercock', 'rollo', [['nook', 'rollo', 8]]) },
  staff: { cast: ['dunk', 'lump'], before: 1, seconds: 26, start: scene('staff', 'dunk', [['dunk', 'lump', 8]]) },
  bed: { cast: ['mop', 'lump'], before: 1, seconds: 30, start: scene('bed', 'lump', [['lump', 'mop', 8]]) },
  fence: { cast: ['brick', 'nimbo', 'gus'], before: 1, seconds: 46, start: scene('fence', 'brick') },
  hotel: { cast: ['mop', 'nook'], before: 1, seconds: 46, start: scene('hotel', 'mop') },
  /* somebody cuts Rollo's wire (player/twists.js), and that somebody is Brick */
  wire: {
    cast: LINE,
    before: 3,
    seconds: 27,
    start: `film.pet('rollo').secret('wire', { id: 'wire', egg: film.pet('rollo').pack.secrets.find(x => x.id === 'wire'), by: film.pet('brick') })`,
  },
  /* Salty's easter egg: the boulder is loose */
  boulder: {
    cast: ['moby', 'rollo', 'brick', 'nimbo', 'cobble', 'gus', 'dunk', 'mop', 'lump', 'noodle', 'nook', 'bruno'],
    seconds: 10,
    start: `film.pet('cobble').secret('boulder')`,
  },
  /* everybody close together, with Brick on the outside: he sets up the camera, and they gather beside it */
  photo: {
    cast: ['rollo', 'cobble', 'nimbo', 'nook', 'moby', 'bruno', 'mop', 'lump', 'dunk', 'noodle', 'gus', 'brick'],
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
  /* things of their own that stay (player/spot.js). Bruno's bird brings the tub, he gets in, Gus joins him, and it is packed up */
  tub: {
    cast: ['bruno', 'gus', 'rollo'],
    at: { bruno: 0.3, gus: 0.7, rollo: 0.88 },
    before: 1,
    seconds: 44,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), b = film.pet('bruno'), g = film.pet('gus'), n = w.spots.of(b);
      b.go(() => b.play('bath'), 'act');
      await wait(15000);
      g.go(() => n.enter(g), 'nest');
      await wait(12000);
      n.press();
      await wait(4000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Salty unpacks his camp, and the others sit down around the fire */
  camp: {
    cast: ['nook', 'cobble', 'moby', 'rollo'],
    at: { cobble: 0.4, moby: 0.62, nook: 0.08, rollo: 0.92 },
    before: 1,
    seconds: 58,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), c = film.pet('cobble'), n = w.spots.of(c);
      c.go(() => c.play('marshmallow'), 'act');
      await wait(13000);
      for (const id of ['moby', 'rollo', 'nook']) {
        const p = film.pet(id);
        p.go(() => n.enter(p), 'nest');
        await wait(5000);
      }
      await wait(18000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Rollo gets his lamp out, goes to sleep, and Gus is at the switch */
  lamp: {
    cast: ['rollo', 'gus'],
    at: { rollo: 0.35, gus: 0.8 },
    before: 1,
    seconds: 46,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('rollo'), n = w.spots.of(o);
      o.go(() => o.play('yawn'), 'act');
      await wait(12000);
      const g = film.pet('gus');
      o.go(async () => { await n.flicks(o); o.sleep(); }, 'nest');
      await wait(5000);
      n.teases(g);
      await wait(14000);
      o.stay();
      await wait(1000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Lump has a box brought and lies down in it, Rollo comes to look, and it goes again */
  box: {
    cast: ['lump', 'rollo'],
    at: { lump: 0.62, rollo: 0.93 },
    before: 1,
    seconds: 44,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), l = film.pet('lump'), n = w.spots.of(l), r = film.pet('rollo');
      l.go(() => l.play('knead'), 'act');
      await wait(17000);
      r.go(() => n.enter(r), 'nest');
      await wait(7000);
      n.press();
      await wait(4500);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Moby blows up his pool, and Rollo jumps in */
  pool: {
    cast: ['moby', 'rollo'],
    at: { moby: 0.3, rollo: 0.85 },
    before: 1,
    seconds: 34,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('moby'), n = w.spots.of(o);
      o.go(() => o.play('shower'), 'act');
      await wait(12000);
      const g = film.pet('rollo');
      g.go(() => n.enter(g), 'nest');
      await wait(11000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Brick builds his wall, and is gone */
  wall: {
    cast: ['brick', 'rollo'],
    at: { brick: 0.3, rollo: 0.85 },
    before: 1,
    seconds: 34,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('brick'), n = w.spots.of(o);
      o.go(() => o.play('bricks'), 'act');
      await wait(12000);
      const g = film.pet('rollo');
      g.go(() => n.enter(g), 'nest');
      await wait(11000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Nimbo blows a cloud, and Gus bounces on it */
  cloud: {
    cast: ['nimbo', 'gus'],
    at: { nimbo: 0.3, gus: 0.85 },
    before: 1,
    seconds: 36,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('nimbo'), n = w.spots.of(o);
      o.go(() => o.play('fluff'), 'act');
      await wait(12000);
      const g = film.pet('gus');
      g.go(() => n.enter(g), 'nest');
      await wait(14000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Nook rolls out his garden, and Gus has the flowers */
  garden: {
    cast: ['nook', 'gus'],
    at: { nook: 0.3, gus: 0.85 },
    before: 1,
    seconds: 50,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('nook'), n = w.spots.of(o);
      o.go(() => o.play('garden'), 'act');
      await wait(12000);
      const g = film.pet('gus');
      n.teases(g);
      await wait(26000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  contest: { cast: ['lump', 'noodle'], before: 1, seconds: 30, start: scene('contest', 'lump', [['lump', 'noodle', 8]]) },
  /* Dunk makes a pond, Gus drinks from it, and he fills it again */
  pond: {
    cast: ['dunk', 'gus'],
    at: { dunk: 0.45, gus: 0.97 },
    before: 1,
    seconds: 64,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('dunk'), n = w.spots.of(o);
      o.go(() => o.play('puddle'), 'act');
      await wait(15000);
      n.teases(film.pet('gus'));
      await wait(28000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Mop rolls out his rug, and tells his best friend everything. Gus isn't impressed */
  coats: {
    cast: ['gus', 'mop'],
    at: { gus: 0.06, mop: 0.9 },
    before: 1,
    seconds: 68,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('mop'), n = w.spots.of(o);
      o.go(() => o.play('confide'), 'act');
      await wait(21000);
      n.teases(film.pet('gus'));
      await wait(24000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* Noodle makes himself a nest of wires, sleeps in it, Gus joins him, and he winds it up again */
  wires: {
    cast: ['noodle', 'gus'],
    at: { noodle: 0.5, gus: 0.9 },
    before: 1,
    seconds: 40,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), o = film.pet('noodle'), n = w.spots.of(o);
      o.go(() => n.build(o), 'act');
      await wait(17000);
      const g = film.pet('gus');
      g.go(() => n.enter(g), 'act');
      await wait(9000);
      n.call(q => n.takeApart(q), true);
    })()`,
  },
  /* both on one page, and your hand moves them, with whoever sits in them */
  carried: {
    cast: ['cobble', 'bruno', 'gus'],
    at: { cobble: 0.35, bruno: 0.7, gus: 0.95 },
    before: 1,
    seconds: 40,
    start: `void (async () => {
      const w = film.world, wait = ms => new Promise(ok => setTimeout(ok, ms)), c = film.pet('cobble'), b = film.pet('bruno'), n = w.spots.of(c), m = w.spots.of(b);
      c.go(() => c.play('marshmallow'), 'act');
      await wait(10000);
      b.go(() => b.play('soak'), 'act');
      await wait(12000);
      for (const [q, dx] of [[n, -60], [m, 50]]) {
        const { x, y } = q;
        q.lifted();
        for (let i = 0; i <= 30; i++) { q.moved(x + (dx * i) / 30, y - 70 * Math.sin((i / 30) * 1.8)); await wait(50); }
        q.letGo();
        await wait(2500);
      }
    })()`,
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
