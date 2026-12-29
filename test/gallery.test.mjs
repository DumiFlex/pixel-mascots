/* The gallery: who is on the list, in which order, and where their pictures hang */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gallery } from '../desktop/main/gallery.js';
import { whole } from '../desktop/src/pictures/book.js';
import { spreadsOf, thanksPages } from '../desktop/src/pictures/thanks.js';
import { createThanks } from '../desktop/src/thanks.js';
import { packs } from '../dist/pixel-mascots.mjs';
import { SCENES } from '../player/backgrounds/index.js';
import { TALL, WIDE, framed, painting, plan, room } from '../player/gallery/draw.js';
import { FRAMES, LIST, LONG, PLACES, SIGNS, add, anyLook, clean, dayOf, kingLook, lookOf, mascotOf, placeOf, readWish, remove, wishOf } from '../player/gallery/list.js'; // prettier-ignore
import { LIKES, Visit, reach, company, likesOf } from '../player/gallery/visit.js';
import { fits } from '../player/wear.js';
import { fill } from '../tools/gallery.mjs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'),
  names = raw => clean(raw).map(d => d.name),
  some = n => Array.from({ length: n }, (_, i) => ({ name: `n${i}`, on: '2027-01-01' }));

test('everybody is there in the order they came, however the file is sorted', () => {
  const donors = [
    { name: 'third', on: '2027-02-01' },
    { name: 'first', on: '2026-12-29' },
    { name: 'second', on: '2027-01-05' },
    { name: 'same day, later', on: '2027-01-05' },
    { name: 'no day' },
  ];
  assert.deepEqual(names({ donors }), ['first', 'second', 'same day, later', 'no day', 'third']);
  assert.equal(dayOf('2026-12-29'), '29/12/2026');
});

test('only what a page can show gets through, whatever is in the file', () => {
  for (const raw of [null, 5, [], {}, { donors: 'x' }, { donors: [null, 3, 'a'] }]) assert.deepEqual(clean(raw), []);
  const one = x => clean({ donors: [x] })[0];
  assert.deepEqual(
    one({
      name: { a: 1 },
      on: 'today',
      mascot: '../x',
      colour: 'a b',
      wear: 'a+b+c+d',
      place: '<b>',
      frame: '40 euros',
      sign: 'x',
      github: 'a/b',
    }),
    {
      // prettier-ignore
      name: '',
      on: '',
      mascot: '',
      colour: '',
      wear: '',
      place: '',
      frame: '',
      sign: '',
      link: '',
    },
  );
  assert.equal(one({ name: ' a\u202e\u0000\n  b\u200b ' }).name, 'a b');
  assert.equal(one({ name: `e${'\u0301'.repeat(40)}` }).name.length <= 3, true);
  assert.equal([...one({ name: '🦆'.repeat(90) }).name].length, LONG);
  assert.equal(one({ name: '<i>x|y' }).name, '<i>x|y', 'a page writes it as text');
  assert.equal(one({ github: 'Mira-7' }).link, 'https://github.com/Mira-7');
  for (const github of ['-a', 'a--b', 'a b', 'javascript:1', '//x.y', 'a'.repeat(40)]) assert.equal(one({ github }).link, '');
});

test('nobody’s picture changes when somebody else comes or goes', () => {
  const l = clean({ donors: some(30) }),
    less = clean({ donors: some(30).filter((_, i) => i !== 4) }),
    look = d => [mascotOf(d, packs).id, placeOf(d, SCENES)].join();
  for (const d of less) assert.equal(look(d), look(l.find(x => x.name === d.name)));
  assert.equal(mascotOf({ name: 'x', on: '', mascot: 'nook' }, packs).id, 'nook');
  assert.ok(mascotOf({ name: 'x', on: '', mascot: 'somebody-new' }, packs), 'an older app has somebody else instead');
  assert.ok(PLACES.every(x => SCENES.includes(x)));
});

test('the form puts a new name after everybody who came before', () => {
  const at = (raw, name, day, more) => fill(raw, { what: 'add', name, day, ...more }, '2027-03-01');
  let raw = at({ donors: [] }, 'Mira', '29/12/2026', { wish: 'bruno / - / - / -' });
  raw = at(raw, 'Late', '');
  raw = at(raw, 'Early', '1.1.2027', { github: 'https://github.com/early/' });
  assert.deepEqual(names(raw), ['Mira', 'Early', 'Late']);
  assert.deepEqual(
    raw.donors.map(d => d.on),
    ['2026-12-29', '2027-01-01', '2027-03-01'],
  );
  assert.equal(clean(raw)[1].link, 'https://github.com/early');
  /* who doesn't mind isn't given what the others have */
  assert.equal(new Set(raw.donors.map(d => d.mascot)).size, 3);
  assert.equal(new Set(raw.donors.map(d => d.place)).size, 3);
  /* once more with the same name changes only what was filled in, and nobody moves */
  const again = at(raw, 'Early', '', { wish: '- / - / - / moon' });
  assert.deepEqual(again.donors[1], { ...raw.donors[1], place: 'moon' });
  assert.deepEqual(names(again), names(raw));
  for (const [name, more] of [
    ['', {}],
    ['x'.repeat(LONG + 1), {}],
    ['x', { github: 'a b' }],
    ['x', { day: '31.31.2027' }],
  ])
    assert.throws(() => fill(raw, { what: 'add', name, ...more }, '2027-03-01'));
});

test('taking somebody off leaves the others where they are, and nobody else becomes the very first', () => {
  const raw = { donors: some(3) };
  assert.deepEqual(names(remove(raw, 'n1')), ['n0', 'n2']);
  assert.deepEqual(names(fill(raw, { what: 'take off', name: ' n0 ' })), ['', 'n1', 'n2']);
  assert.equal(JSON.stringify(remove(raw, 'n0')).includes('n0'), false);
  assert.throws(() => remove(raw, 'n9'));
  assert.throws(() => remove({ donors: [{ on: '2027-01-01' }] }, ''));
  assert.throws(() => add(raw, { name: 'x', on: '' }));
});

test('the form knows the frames and the signs, and says no names', () => {
  const form = read('.github/workflows/gallery.yml'),
    offers = [...form.matchAll(/options: \[as it is, (.+)\]/g)].map(m => m[1].split(', '));
  assert.deepEqual(offers, [FRAMES, SIGNS]);
  /* a plain on, off, yes or no isn't a name in YAML, and GitHub drops such a field without a word */
  const fields = [...form.split('permissions:')[0].matchAll(/^ {6}(\w+):/gm)].map(m => m[1]);
  assert.deepEqual(fields, ['what', 'name', 'wish', 'github', 'frame', 'sign', 'day']);
  assert.ok(!/\$\{\{[^}]*inputs/.test(form), 'what is filled in would be written into the log');
});

test('a wish from the website goes through the form and comes out as the same picture', () => {
  const said = 'nook / harbour / scarf+tophat / pond',
    make = (raw, wish, more) =>
      fill(raw, { what: 'add', name: 'Mira', wish, frame: 'as it is', sign: 'as it is', ...more }, '2027-01-01'),
    raw = make({ donors: [] }, said, { frame: 'silver', sign: 'heart' }),
    [d] = clean(raw),
    nook = packs.find(p => p.id === 'nook');
  assert.equal(wishOf(d), said);
  assert.deepEqual([lookOf(d, nook), d.frame, d.sign], [{ colour: 'harbour', wear: 'scarf+tophat' }, 'silver', 'heart']);
  /* as somebody would write it by hand, in any order, and by what things are called */
  assert.equal(wishOf(clean(make({ donors: [] }, 'Nook/Harbour/Top hat + Scarf/Village pond'))[0]), said);
  /* a larger tip later changes the frame and nothing else */
  assert.deepEqual(make(raw, '', { frame: 'gold' }).donors, [{ ...raw.donors[0], frame: 'gold' }]);
  /* another mascot doesn't keep the clothes of the one before */
  const other = make(raw, 'gus').donors[0];
  assert.deepEqual([other.mascot, other.wear, other.colour, other.place], ['gus', undefined, undefined, 'pond']);
  for (const wrong of [
    'nobody',
    'nook / pink',
    'nook / - / fez',
    'nook / - / tophat+crown',
    'nook / - / - / throne',
    '- / blue',
    'a / b / c / d / e',
  ])
    assert.throws(() => make(raw, wrong), Error, wrong);
});

test('whatever is made up can be worn, is not for the king, and stays the same for the same donor', () => {
  for (const d of clean({ donors: some(60) })) {
    const pack = mascotOf(d, packs),
      look = lookOf(d, pack);
    /* the wardrobe is in another order once the player runs, and has the things from the snail post */
    const { slots } = pack,
      turned = {
        ...pack,
        wear: [pack.wear[0], ...pack.wear.slice(1).reverse(), { id: 'some-plugin:hat', name: 'Hat' }],
        colours: [...pack.colours].reverse(),
        slots: Object.fromEntries(Object.entries(slots).map(([k, l]) => [k, [...l].reverse().concat('some-plugin:hat')])),
      };
    assert.deepEqual(look, lookOf(d, turned));
    assert.ok(
      fits(pack, look.wear) && look.wear !== 'court' && pack.colours.some(c => c.id === look.colour),
      JSON.stringify(look),
    );
  }
  const looks = clean({ donors: some(60) }).map(d => Object.values(lookOf(d, packs[0])).join());
  assert.ok(new Set(looks).size > 20, 'not everybody looks the same');
  const moby = packs.find(p => p.id === 'moby');
  /* an app that doesn't know the mascot they wanted has somebody else, who can't wear the same */
  assert.ok(fits(moby, lookOf({ name: 'x', on: '', mascot: 'later', colour: 'zz', wear: 'zz' }, moby).wear));
  assert.deepEqual(kingLook({ mascot: 'moby', colour: 'orca', wear: '' }, moby), { colour: 'orca', wear: 'court' });
  assert.equal(kingLook({ mascot: 'moby', colour: '', wear: 'viking' }, moby).wear, 'viking');
});

test('everybody fits into a picture, in everything they can put on', () => {
  for (const pack of packs) {
    const pose = [pack.states.idle].flat(2).find(q => pack.anims[q]),
      size = wear => {
        const px = pack.draw(pose, 0, { dir: -1, ...pack.dress(wear, pack.colours[0].id) }),
          x = [],
          y = [];
        px.forEach((c, i) => c && (x.push(i % pack.W), y.push(Math.floor(i / pack.W))));
        return [Math.min(...x), Math.max(...x), Math.min(...y)];
      },
      all = Object.fromEntries(pack.wear.map(w => [w.id, size(w.id)])),
      together = l => [Math.min(...l.map(q => q[0])), Math.max(...l.map(q => q[1])), Math.min(...l.map(q => q[2]))],
      { neck = [], head = [], hand = [] } = pack.slots || {},
      most = [neck, head, hand].map(l => (l.length ? together(l.map(x => all[x])) : all[pack.wear[0].id]));
    for (const [name, [a, b, top]] of [...Object.entries(all), ['a bit of everything', together(most)]]) {
      assert.ok(b - a + 1 <= WIDE - 2, `${pack.id} in ${name} is ${b - a + 1} wide`);
      assert.ok(pack.feet.y - top + 1 <= TALL - 4, `${pack.id} in ${name} is ${pack.feet.y - top + 1} high`);
    }
  }
});

/* ---- who walks about in it ---- */
test('the visitors are those from the pictures, and others only as long as there are too few', () => {
  const donors = clean({ donors: [{ name: 'Mira', on: '2026-12-29', mascot: 'bruno' }, ...some(20)] }),
    ids = l => l.map(g => g.id);
  const l = company({ here: donors.slice(0, 3), all: donors, packs, most: 6 });
  assert.equal(l.length, 6);
  assert.deepEqual(
    l
      .slice(0, 3)
      .map(g => g.of)
      .sort(),
    ['Mira', 'n0', 'n1'],
    'first those who hang in this room',
  );
  for (const g of l) {
    const d = donors.find(x => x.name === g.of);
    assert.equal(g.pack, mascotOf(d, packs).id);
    if (g.of !== 'Mira') assert.deepEqual({ colour: g.colour, wear: g.wear }, lookOf(d, mascotOf(d, packs)));
  }
  assert.equal(l.find(g => g.of === 'Mira').wear, 'court');
  const next = company({ here: donors.slice(0, 3), all: donors, packs, most: 6, out: new Set(ids(l)) });
  assert.ok(!ids(next).some(id => ids(l).includes(id)), 'nobody is in two rooms at once');
  for (const few of [[], donors.slice(0, 1)]) {
    const all = company({ here: few, all: few, packs, most: 6 });
    assert.equal(all.length, 6);
    assert.equal(new Set(ids(all)).size, 6);
    for (const g of all) assert.ok(/^[a-z]+@[\w-]+$/.test(g.id) && fits(packs.find(p => p.id === g.pack), g.wear), g.id); // prettier-ignore
  }
  for (let i = 0; i < 200; i++) for (const p of packs) assert.ok(fits(p, anyLook(p).wear));
});
test('what they may do in the gallery is there, and nothing in it digs, fishes or makes anything wet', () => {
  assert.deepEqual(Object.keys(LIKES).sort(), packs.map(p => p.id).sort());
  for (const p of packs) {
    assert.deepEqual(likesOf(p), LIKES[p.id], p.id);
    assert.ok(p.anims[p.states.quiet[0]] && p.states.homage && p.states.thanks);
  }
  assert.ok(!Object.values(LIKES).flat().some(id => /dig|fish|bath|puddle|fire|marsh|shower|soak|nest|ball/.test(id))); // prettier-ignore
  const own = { ...packs[1], id: 'somebodys-own' };
  assert.ok(likesOf(own).length > 1, 'a new one has something to do as well');
});
test('they go from picture to picture, never two to the same, and nobody does what it does at home', async () => {
  const went = [],
    pet = (id, x) => ({ id, x, bound: x, half: 20, key: 'a', busy: '', pack: packs[0], ground: { place: 'room0' }, nextAt: 0, cell: 1, player: { dress: packs[0].dress('none', '') }, range: () => [0, 600], go: (f, why) => went.push([id, why]) }), // prettier-ignore
    world = { pets: [pet('a', 0), pet('b', 300)], free: () => true, together: {}, still: false, unit: 1 },
    v = new Visit(world, () => ({ room0: [0, 300, 600].map(x => ({ x, y: 0 })) }), {});
  v.stop();
  v.tick();
  assert.deepEqual(went, [['a', 'gallery'], ['b', 'gallery']]); // prettier-ignore
  assert.ok(world.pets.every(p => p.nextAt === Infinity));
  assert.ok(world.pets[0].sees.x !== 300, 'somebody stands there');
  assert.notEqual(world.pets[0].sees, world.pets[1].sees);
  assert.equal(world.together.attend(), false);
  /* and nobody stands where somebody else does or is about to */
  const [a, b] = world.pets.map(p => v.aims.get(p));
  assert.ok(Math.abs(a - b) >= 2 * Math.max(...reach(world.pets[0])), `${a} and ${b}`);
  assert.equal(v.clear(world.pets[0], b), false);
  /* a floor that is too short for both: it is over at some time, as far apart as it goes */
  for (const p of world.pets) p.range = () => [0, 30];
  v.aims.set(world.pets[1], 0);
  v.look(world.pets[0], [{ x: 0, y: 0 }]);
  assert.ok(v.aims.get(world.pets[0]) > 20);
  went.length = 0;
  world.still = true;
  v.tick();
  assert.deepEqual(went, [], 'with less movement asked for they stay where they are');
});

test('a name is found however it is written, and the first is who came first, not who is first in the file', () => {
  const l = {
    donors: [
      { name: 'Tom', on: '2027-01-03' },
      { name: 'Mira', on: '2026-12-29' },
    ],
  };
  assert.deepEqual(names(remove(l, 'mira')), ['', 'Tom']);
  assert.deepEqual(names(remove(l, ' TOM ')), ['Mira']);
  assert.deepEqual(names(add(l, { name: 'MIRA', on: '2027-05-05' })), ['MIRA', 'Tom']);
});

test('every picture hangs in a room of its own size, beside the others, as you read', () => {
  for (const w of [214, 240, 260, 384, 512, 640, 960, 1280])
    for (const n of [1, 2, 3, 6, 13, 14, 40]) {
      const rooms = plan(w, n);
      assert.equal(rooms.flat().length, n, `${n} at ${w}`);
      for (const l of rooms)
        l.forEach((a, i) => {
          for (const q of [a, a.plate]) assert.ok(q.x >= 1 && q.x + q.w <= w - 1, `${n} at ${w}: over the edge`);
          for (const b of l.slice(0, i)) {
            const [p, q] = [a, b].map(s => ({ l: s.x - 4, r: s.x + s.w + 4, t: s.y - 4, b: s.plate.y + s.plate.h }));
            assert.ok(p.l >= q.r || p.r <= q.l || p.t >= q.b || p.b <= q.t, `${n} at ${w}: one on the other`);
            if (!b.large) assert.ok(a.y > b.y || (a.y === b.y && a.x > b.x), 'in order');
          }
        });
    }
});

test('it can be drawn before the mascots are there, with nobody on the list, and with everybody', () => {
  const donors = clean({ donors: [{ name: 'Mira', on: '2026-12-29' }, ...some(9)] });
  for (const l of [[], donors])
    for (const who of [null, packs]) {
      const [spots] = plan(640, l.length + 1),
        p = room(640, 0, spots, l, who);
      assert.ok(p.data.every((v, i) => i % 4 !== 3 || v === 255), 'no hole in it'); // prettier-ignore
    }
  /* Bruno is king unless the first one wanted somebody else */
  const drawn = [];
  const spy = packs.map(p => ({ ...p, draw: (...a) => (drawn.push(p.id), p.draw(...a)) })),
    p = room(320, 0, plan(320, 1)[0], donors, null);
  painting(p, 20, 20, 176, 104, donors[0], spy);
  painting(p, 20, 20, 176, 104, { ...donors[0], mascot: 'moby' }, spy);
  assert.deepEqual(drawn, ['bruno', 'gus', 'rollo', 'moby', 'gus', 'rollo']);
  drawn.length = 0;
  framed(p, 20, 20, 54, 50, { ...donors[1], mascot: 'nimbo' }, spy);
  assert.deepEqual(drawn, ['nimbo']);
});

/* ---- in the book ---- */
const kept = () => {
    const m = new Map();
    return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  },
  asker = (over = {}) => {
    const x = { at: 1e12, asked: 0, told: 0, on: true, kept: kept(), list: { donors: some(2) }, ...over };
    x.make = () => {
      const t = createThanks({
        wait: 1e6,
        now: () => x.at,
        kept: x.kept,
        wanted: () => x.on,
        tell: () => x.told++,
        async ask() {
          x.asked++;
          if (!x.list) throw new Error('no connection');
          return x.list;
        },
      });
      t.stop();
      return t;
    };
    return x;
  };
test('the app asks once a day, only when it may, and remembers who was there', async () => {
  const x = asker({ on: false }),
    a = x.make();
  await a.look();
  assert.deepEqual([x.asked, a.known], [0, false], 'switched off');
  x.on = true;
  await Promise.all([a.look(), a.look()]);
  assert.deepEqual([x.asked, x.told, a.known, a.donors.length], [1, 1, true, 2]);
  x.at += 23 * 36e5;
  const b = x.make();
  await b.look();
  assert.deepEqual([x.asked, b.donors.length], [1, 2], 'not again on the same day, also after a new start');
  x.at += 2 * 36e5;
  x.list = null;
  await b.look();
  assert.deepEqual([x.asked, b.donors.length], [2, 2], 'without a connection they stay');
  await b.look();
  assert.equal(x.asked, 2);
  x.at += 36e5;
  x.list = { donors: [] };
  await b.look();
  assert.deepEqual([x.asked, b.donors.length, b.known], [3, 0, true], 'an hour later once more, and who was taken off is gone');
});
test('something broken that was kept does no harm', () => {
  for (const s of ['', '{', 'null', '3', '{"list":7}']) assert.deepEqual(asker({ kept: { getItem: () => s } }).make().donors, []);
});
test('the app only takes a list from GitHub that can be one', async () => {
  const says = (status, text) => async url => {
    assert.equal(url, LIST);
    return { status, ok: status === 200, text: async () => text };
  };
  assert.deepEqual(await gallery(says(200, '{"donors":[]}')), { donors: [] });
  assert.deepEqual(await gallery(says(404, 'not found')), { donors: [] }, 'nobody yet');
  await assert.rejects(gallery(says(500, '')));
  await assert.rejects(gallery(says(200, 'x'.repeat(300001))));
  await assert.rejects(gallery(says(200, '<html>')));
});
test('in the book everybody has one frame, in order, and the last one is free', () => {
  const does = {
      measureText: x => ({ width: x.length * 5 }),
      getImageData: (_x, _y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    },
    c = new Proxy(does, { get: (o, k) => o[k] || (() => {}), set: () => true });
  globalThis.document ??= { createElement: () => ({ getContext: () => c }) };
  globalThis.ImageData ??= class {};
  const t = (k, x) => (x ? `${k} ${x.name}` : k),
    pages = (donors, i, says = []) => whole(thanksPages({ donors, packs, i, says, half: false }, t));
  for (const n of [0, 1, 9, 10, 27, 28, 60]) {
    const donors = clean({ donors: some(n) }),
      all = Array.from({ length: spreadsOf(n) }, (_, i) => pages(donors, i).names);
    assert.deepEqual(all.flat(), [...donors.map(d => d.name), n ? 'thanks_you' : 'thanks_free'], `${n}`);
    assert.ok(
      all.every(l => l.length),
      `${n}: no empty pages`,
    );
  }
  const linked = pages(clean({ donors: [{ name: 'a', github: 'a' }, { name: 'b' }] }), 0).spots.map(s => s.does);
  assert.deepEqual(
    linked.filter(d => d.visit || d.tip),
    [{ visit: 'https://github.com/a' }, { tip: true }],
  );
  const none = pages([], 0, ['not here yet']);
  assert.ok(!none.spots.some(s => s.does.tip), 'nobody is told that the first place is free before we know');
});
