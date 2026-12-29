import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { Crew, Little } from '../player/little.js';
import { referee } from '../player/referee.js';

/* a mascot 40 wide on a ground of 600, and little ones without a page to be drawn on */
const setup = n => {
  const pet = { x: 300, half: 20, key: 'box', on: 'box', ground: { x0: 0, x1: 600 } },
    crew = new Crew({ unit: 1, still: false }),
    kids = [...Array(n)].map((_, i) => ({
      pet,
      on: i % 2 ? -1 : 1,
      x: 300 + (i % 2 ? -1 : 1) * (35 + 22 * (i >> 1)),
      surface: 'box',
      state: 'resting',
      moves: [],
      pack: { gap: 22, speed: 24 },
      cell: 1,
      canvas: { classList: { toggle() {}, remove() {} } },
      tempo() {},
      set(state) {
        this.state = state;
      },
    }));
  kids.forEach((l, i) => crew.jobs.set(`h${i}`, l));
  let t = 1000;
  return {
    pet,
    kids,
    walk(v, seconds) {
      for (let i = 0; i < seconds * 60; i++) {
        pet.x = Math.max(20, Math.min(580, pet.x + v / 60));
        crew.step((t += 1000 / 60));
      }
    },
  };
};
const behind = (pet, l, dir) => (pet.x - l.x) * dir;

test('the little ones walk behind their mascot, and go round it when it turns', () => {
  const { pet, kids, walk } = setup(3);
  for (const dir of [1, -1, 1]) {
    walk(dir * 50, 4);
    for (const l of kids) assert.ok(behind(pet, l, dir) > pet.half, `${dir}: ${l.x} with the mascot at ${pet.x}`);
  }
  const at = kids.map(l => l.x);
  assert.ok(new Set(at.map(Math.round)).size === 3, 'one behind the other');
  walk(0, 2);
  const stood = kids.map(l => l.x);
  walk(0, 2);
  assert.deepEqual(
    kids.map(l => l.x),
    stood,
  ); // it stands, and so do they
  assert.ok(kids.every(l => l.state === 'working'));
});

test('at the end of the page nobody stands in anybody or outside', () => {
  const { pet, kids, walk } = setup(4);
  for (const dir of [1, -1]) {
    walk(dir * 80, 9);
    walk(0, 3);
    for (const l of kids) {
      assert.ok(l.x >= 0 && l.x <= 600);
      assert.ok(Math.abs(l.x - pet.x) > pet.half, `${l.x} with the mascot at ${pet.x}`);
    }
  }
});

/* a page that takes everything and shows nothing */
const page = t => {
  const had = globalThis.document,
    ctx = {
      putImageData() {},
      clearRect() {},
      fillRect() {},
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    };
  globalThis.document = {
    createElement: () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} }, getContext: () => ctx, remove() {} }),
  };
  t.after(() => (had ? (globalThis.document = had) : delete globalThis.document));
};
const drawn = [],
  pic = { w: 2, h: 2, px: Array(4).fill('#ffffff') },
  layer = { append() {}, appendChild: e => e };

test('a little one that watches something turns when it goes past, and is drawn that way at once', t => {
  page(t);
  const pack = {
      w: 2,
      h: 2,
      feet: { x: 1, y: 2 },
      scale: 1,
      speed: 20,
      fps: 1,
      total: () => 48,
      draw: (i, state, f, { dir }) => (drawn.push(dir), { ...pic, flip: dir > 0 }),
    },
    world = {
      unit: 1,
      still: false,
      layer,
      littles: new Set(),
      surface: () => ({ x0: 0, x1: 600, y: 100 }),
      sounds: { small() {} },
    };
  let ball = 100;
  const l = new Little(world, { x: 300, key: 'box', pack: { little: pack } }, { x: 300, sink: 0, watch: () => ball }),
    looks = x => ((ball = x), l.step(performance.now()), l.dir);
  assert.equal(looks(100), -1);
  assert.equal(looks(500), 1);
  assert.equal(drawn.at(-1), 1);
  assert.equal(looks(297), 1, 'right in front of it, it keeps looking the way it did');
  assert.equal(looks(100), -1);
  l.state = 'walking';
  assert.equal(looks(500), -1, 'on its way it looks where it goes');
});

test('the referee looks at the game from its post, wherever it came from', async t => {
  page(t);
  const steps = new Set(),
    bird = { id: 'bruno', W: 2, H: 2, draw: () => pic.px },
    s = {
      u: 1,
      w: 1200,
      sky: () => ({ x0: 0, x1: 1200 }),
      pet: { key: 'box' },
      world: { layer, pets: [], packs: [bird], together: { book: new Map() }, sounds: { effect() {} } },
      parts: new Set(),
      risks: [],
      steps,
      carry: async (ms, fn) => (fn(0.5), fn(1)),
      wait: async () => {},
    };
  let ball = 700;
  const r = referee(s, () => ball),
    look = () => (steps.forEach(f => f(0)), r.dir);
  for (const [post, side] of [
    [1100, -1],
    [100, 1],
  ]) {
    await r.come(post, 50);
    assert.equal(look(), side, `on the goal at ${post}`);
  }
  ball = 20;
  assert.equal(look(), -1, 'it follows the ball');
  const rude = { id: 'gus', x: 600, y: 90, half: 20, high: 40, pack: {}, view: { x0: 0, x1: 1200 } };
  let shown;
  await r.foul(rude, async () => (shown ??= look()));
  assert.equal(look(), -1, 'and again after a card');
});

test('a little one turns on the spot, not beside it', () => {
  for (const id of ['brick', 'bruno', 'cobble', 'gus', 'moby', 'nimbo', 'nook']) {
    const p = packs.find(q => q.id === id).little;
    let a = p.w,
      b = 0;
    /* all five of them, they aren't all the same shape */
    for (let n = 0; n < 60; n++) {
      const q = p.draw(n % 5, 'resting', Math.floor(n / 5) * 4, { dir: -1 });
      q.px.forEach((c, i) => {
        if (!c || i < (q.w * q.h) / 2) return;
        a = Math.min(a, i % q.w);
        b = Math.max(b, i % q.w);
      });
    }
    assert.ok(Math.abs((a + b + 1) / 2 - p.feet.x) <= 1.5, `${id} stands ${(a + b + 1) / 2 - p.feet.x} beside its feet`);
  }
});
