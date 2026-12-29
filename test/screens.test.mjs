/* A layer over several screens: what can be seen from where, which ends are a way out, and where a fall ends */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Pet } from '../player/pet.js';
import { Scene } from '../player/scene.js';
import { Water } from '../player/water.js';
import { World } from '../player/world.js';

/* a large screen, a small one beside it that hangs higher, and one that stands on its own */
const left = { x0: 0, y0: 200, x1: 1000, y1: 900 },
  right = { x0: 1000, y0: 0, x1: 1800, y1: 600 },
  far = { x0: 2200, y0: 0, x1: 3000, y1: 900 };
const world = (screens, more = {}) =>
  Object.assign(Object.create(World.prototype), {
    layer: {
      clientWidth: 3000,
      clientHeight: 900,
      getBoundingClientRect: () => ({ left: 0, top: 0, right: 3000, width: 3000, height: 900 }),
    },
    screens: screens && (() => screens),
    ids: new WeakMap(),
    count_: 0,
    places: [],
    ...more,
  });
const thing = (x0, x1, y) => ({
  isConnected: true,
  getBoundingClientRect: () => ({ left: x0, right: x1, top: y, bottom: y, width: x1 - x0, height: 0 }),
});

test('without screens it is one page, as it always was', () => {
  const w = world();
  assert.deepEqual(w.view(500, 500), { x0: 0, y0: 0, x1: 3000, y1: 900 });
  assert.equal(w.bottom(500), 900);
  assert.equal(w.ledge({ place: 'floor', x0: 0, x1: 3000, y: 900 }, 1), false);
  assert.equal(w.ledge({ place: 'box', x0: 200, x1: 900, y: 400 }, 1), true);
  assert.equal(w.ledge({ place: 'box', x0: 200, x1: 2995, y: 400 }, 1), false);
});

test('screens that touch at this height are one view, others are not', () => {
  const w = world([left, right, far]);
  assert.deepEqual(w.view(500, 400), { x0: 0, y0: 200, x1: 1800, y1: 900 });
  assert.deepEqual(w.view(500, 800), { x0: 0, y0: 200, x1: 1000, y1: 900 });
  assert.deepEqual(w.view(1500, 100), { x0: 1000, y0: 0, x1: 1800, y1: 600 });
  assert.deepEqual(w.view(2100, 300), { x0: 2200, y0: 0, x1: 3000, y1: 900 }, 'in the gap: the nearest one');
});

test('the end of a floor is a way out only where nothing goes on', () => {
  const w = world([left, right, far]);
  assert.equal(w.ledge({ place: 'floor', x0: 1000, x1: 1800, y: 600 }, -1), true, 'onto the larger screen it is a step');
  assert.equal(w.ledge({ place: 'floor', x0: 1000, x1: 1800, y: 600 }, 1), false);
  assert.equal(w.ledge({ place: 'floor', x0: 0, x1: 1000, y: 900 }, 1), false, 'the other screen is higher up');
});

test('a fall ends at the bottom of the screens under it', () => {
  const w = world([left, right]);
  assert.equal(w.bottom(500), 900);
  assert.equal(w.bottom(1500), 600);
  assert.equal(w.bottom(2500), 900, 'past all of them: the layer');
});

test('each screen has a floor of its own, and what is covered is cut out of a window', () => {
  const floors = [thing(0, 1000, 900), thing(1000, 1800, 600)],
    window_ = thing(300, 500, 400),
    w = world([left, right], {
      last: 1,
      shown: () => true,
      places: [
        { id: 'floor', elements: () => floors, apart: true },
        { id: 'windows', elements: () => [window_], apart: true, of: () => ({ x0: 100, x1: 700 }) },
      ],
    });
  assert.equal(w.surfaces().filter(s => s.place === 'floor').length, 2);
  assert.equal(w.surface('floor', 1500).y, 600);
  assert.equal(w.surface('floor', 200).y, 900);
  const s = w.surfaces().find(q => q.place === 'windows');
  assert.ok(s.cut);
  assert.deepEqual([s.x0, s.x1], [300, 500]);
  assert.deepEqual([s.parts[0].x0, s.parts[0].x1], [100, 700]);
  assert.equal(w.surfaces().filter(q => q.place === 'ceiling').length, 1);
});

test('two windows side by side stay two', () => {
  const l = [thing(0, 500, 300), thing(505, 900, 302)],
    names = apart => {
      const w = world(null, { last: 1, shown: () => true, places: [{ id: 'windows', elements: () => l, apart }] });
      return w.surfaces().filter(s => s.place === 'windows').length;
    };
  assert.equal(names(true), 2);
  assert.equal(names(false), 1);
});

test('whoever goes down at the taskbar goes behind it, and walks out where the screens end', () => {
  const bar = s => ({ ...s, work: { ...s, y1: s.y1 - 40 } }),
    w = world([bar(left), bar(right)]),
    floor = { place: 'floor', x0: 1000, x1: 1800, y: 560 };
  assert.equal(w.bottom(1500), 560, 'a fall ends on the taskbar and not in front of it');
  assert.equal(w.behind(1500, 590), 30);
  assert.equal(w.behind(1500, 500), 0);
  assert.equal(world().behind(1500, 990), 0, 'a page has no taskbar');
  assert.equal(w.ledge(floor, -1), true);
  assert.equal(w.nearer(floor, 1010), 1, 'not off the taskbar onto the other screen');
  assert.equal(w.nearer({ ...floor, x0: 0, x1: 1000, y: 860 }, 10), -1);
});

/* Dumi's two: a narrow one that hangs a little higher, and the main one */
const tall = { x0: 0, y0: 0, x1: 768, y1: 1366 },
  main = { x0: 768, y0: 129, x1: 2688, y1: 1209 },
  two = () =>
    world([tall, main], {
      layer: {
        clientWidth: 2688,
        clientHeight: 1366,
        getBoundingClientRect: () => ({ left: 0, top: 0, right: 2688, width: 2688, height: 1366 }),
      },
      last: 1,
      shown: () => true,
      places: [{ id: 'floor', elements: () => [thing(0, 768, 1366), thing(768, 2688, 1209)], apart: true }],
    }),
  scene = (w, x, ground) =>
    Object.assign(Object.create(Scene.prototype), { world: w, pet: { x, y: ground.y, ground, view: w.view(x, ground.y - 1) } });

test('a scene keeps to the screen it plays on', () => {
  const w = two(),
    on = scene(w, 2000, w.surface('floor', 2000)),
    beside = scene(w, 300, w.surface('floor', 300));
  assert.deepEqual(on.screen, main);
  assert.deepEqual(beside.screen, tall);
  assert.equal(on.down(0), 129, 'the top of its own screen, not of the highest one');
  assert.equal(on.down(1), 1209);
  assert.equal(beside.down(0), 0);
  assert.equal(on.wall, 1);
  assert.equal(beside.wall, -1);
});
test('what flies past goes over both screens only where both show it', () => {
  const w = two(),
    on = scene(w, 2000, w.surface('floor', 2000));
  assert.deepEqual([on.sky(600).x0, on.sky(600).x1], [0, 2688]);
  assert.deepEqual([on.sky(200).x0, on.sky(200).x1], [0, 2688]);
  assert.deepEqual([on.sky(-50).x0, on.sky(-50).x1], [0, 2688], 'above its screen counts as its upper edge');
  const low = scene(w, 300, w.surface('floor', 300));
  assert.deepEqual([low.sky(1300).x0, low.sky(1300).x1], [0, 768], 'the main screen ends above that');
  assert.deepEqual([low.sky(1100, 200).x0, low.sky(1100, 200).x1], [0, 768], 'half a whale would be cut off');
});
test('a crowd stands on the floor of every screen, or on the one edge up there', () => {
  const w = two(),
    on = scene(w, 2000, w.surface('floor', 2000));
  assert.deepEqual(
    on.grounds.map(g => [g.x0, g.x1, g.y]),
    [
      [0, 768, 1366],
      [768, 2688, 1209],
    ],
  );
  const edge = { place: 'windows', x0: 900, x1: 1500, y: 500 };
  assert.deepEqual(scene(w, 1000, edge).grounds, [edge]);
  assert.deepEqual(scene(world(), 1000, { place: 'floor', x0: 0, x1: 3000, y: 900 }).grounds, [{ x0: 0, x1: 3000, y: 900 }]);
});
test('what drops from above starts at the top of the screen it falls on', () => {
  const w = two(),
    on = scene(w, 2000, w.surface('floor', 2000));
  for (let i = 0; i < 200; i++) {
    const { x, y } = on.above();
    assert.equal(y, x < 768 ? 0 : 129, `at ${x}`);
  }
});
test('water stands on the floor of each screen', () => {
  const w = two(),
    sea = Object.assign(Object.create(Water.prototype), { world: w, up: 100 });
  sea.pools = sea.basins();
  assert.equal(sea.pools.length, 2);
  assert.equal(sea.line(300, 1366), 1266);
  assert.equal(sea.line(2000, 1209), 1109);
  const page = Object.assign(Object.create(Water.prototype), { world: world(), up: 100 });
  page.pools = page.basins();
  assert.deepEqual(page.pools, [{ x0: 0, x1: 3000, y: 900 }]);
});

/* somebody who can't fly, and what it does on the way: ['walk', x], ['air', from, to] */
const walker = (w, x, key) => {
  const did = [],
    p = Object.create(Pet.prototype);
  for (const k of ['half', 'flies', 'pack', 'ground', 'roof', 'key'])
    Object.defineProperty(p, k, { writable: true, configurable: true, value: undefined });
  Object.defineProperty(p, 'ground', { get: () => w.surface(p.on) });
  Object.defineProperty(p, 'key', { get: () => p.on });
  Object.defineProperty(p, 'roof', { get: () => !!w.surface(p.on)?.hang });
  Object.assign(p, {
    world: Object.assign(w, { holds: () => false, sounds: { cue() {} } }),
    half: 40,
    flies: false,
    pack: { body: { h: 40 } },
    x,
    on: key,
    walk: async to => {
      const [a, b] = p.range();
      p.x = Math.max(a, Math.min(b, to));
      did.push(['walk', Math.round(p.x)]);
    },
    away: async () => {},
    pick: () => 'air',
    loop() {},
    touch: async () => {},
    over: async (ms, fn) => {
      const from = p.x;
      fn(1);
      did.push(['air', Math.round(from), Math.round(p.x)]);
    },
    land: (s, at) => Object.assign(p, { on: s.key, x: at, y: s.y }),
  });
  p.y = w.surface(key).y;
  return { p, did };
};
const longest = did => Math.max(...did.filter(d => d[0] === 'air').map(([, a, b]) => Math.abs(a - b)));

test('onto the other screen they walk to where the two meet, and cross there', async () => {
  const w = two(),
    here = w.surface('floor', 2300),
    there = w.surface('floor', 200),
    { p, did } = walker(w, 2300, here.key);
  await p.jump(there, 200);
  assert.deepEqual(did, [
    ['walk', 808],
    ['air', 808, 728],
    ['walk', 200],
  ]);
  assert.equal(p.on, there.key);
  did.length = 0;
  await p.jump(here, 830);
  assert.deepEqual(did, [
    ['walk', 728],
    ['air', 728, 808],
    ['walk', 830],
  ]);
});
test('from a window to the other screen they go over the floor, and up onto a window from under it', async () => {
  const w = two(),
    up = thing(2000, 2500, 700);
  w.places.push({ id: 'windows', elements: () => [up], apart: true });
  w.last = 0;
  const top = w.surfaces().find(s => s.place === 'windows'),
    there = w.surface('floor', 200),
    { p, did } = walker(w, 2300, top.key);
  await p.jump(there, 700);
  assert.equal(p.on, there.key);
  assert.ok(longest(did) <= 160, JSON.stringify(did));
  did.length = 0;
  await p.jump(top, 2300);
  assert.equal(p.on, top.key);
  assert.equal(p.x, 2300);
  assert.ok(longest(did) <= 160, JSON.stringify(did));
});
test('who is stopped on the way for a chat goes on to the other screen afterwards, not only to the edge', async () => {
  const w = two(),
    here = w.surface('floor', 2300),
    there = w.surface('floor', 200),
    { p } = walker(w, 2300, here.key),
    walk = p.walk;
  let on;
  /* the first walk never ends: somebody it meets has it do something else, as go() does */
  p.walk = to => {
    p.way = { key: here.key, x: to };
    p.x = 1500;
    on = p.onward();
    p.way = p.errand = null;
    p.walk = walk;
    return new Promise(() => {});
  };
  p.jump(there, 200);
  await on();
  assert.equal(p.on, there.key);
  assert.equal(p.x, 200);
  assert.equal(p.errand, null);
});
test('over three screens they cross the one in the middle on foot', async () => {
  const l = [
      [0, 1000, 900],
      [1000, 2000, 800],
      [2000, 3000, 900],
    ],
    w = world(
      l.map(([x0, x1, y1]) => ({ x0, y0: 0, x1, y1 })),
      { last: 1, shown: () => true, places: [{ id: 'floor', elements: () => floors, apart: true }] },
    ),
    floors = l.map(a => thing(...a)),
    { p, did } = walker(w, 200, w.surface('floor', 200).key);
  await p.jump(w.surface('floor', 2800), 2800);
  assert.equal(p.x, 2800);
  assert.equal(did.filter(d => d[0] === 'air').length, 2);
  assert.ok(longest(did) <= 160, JSON.stringify(did));
});
