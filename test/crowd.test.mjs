/* What those do who only watch: player/crowd.js */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';
import { clearOf, makeRoom, Onlooker } from '../player/crowd.js';
import { middle } from '../player/order.js';

const at = x => ({ x, half: 20 }),
  page = () => [20, 980];

test('whoever stands clear of a scene stays where it is', () => {
  const near = at(400),
    far = at(900),
    to = makeRoom([near, far], [350, 600], page);
  assert.equal(to.has(far), false);
  assert.equal(to.get(near), 326);
});
test('they go to their own side, and not onto somebody who stands there', () => {
  const l = [at(440), at(560), at(320)],
    to = makeRoom(l, [350, 650], page);
  assert.ok(to.get(l[0]) < 350 && to.get(l[1]) > 650);
  assert.ok(Math.abs(to.get(l[0]) - 320) > 40, 'beside the one who is there already');
});
test('nobody finds a spot where there is none', () => {
  assert.equal(makeRoom([at(100)], [30, 960], page), null);
  assert.equal(clearOf(at(0), 300, 1, [[320, 400]], [0, 500]), undefined);
});
test('nobody climbs over a neighbour for being a few pixels in the way', () => {
  /* the one who plays takes up 480 to 520, and the next free spot is at `free` */
  const out = (x, free) => {
    const world = { unit: 1, pets: [], together: { inMiddle: () => free } },
      scene = { world, open: true },
      actor = { x: 500, half: 20, key: 'a', busy: 'group', part: scene, cell: 1, pack: { body: {} } },
      p = { ...at(x), key: 'a', world, pack: {}, range: page };
    scene.pet = actor;
    world.pets.push(actor, p);
    return new Onlooker(p, scene, { eyes: () => 500 }).out;
  };
  assert.equal(out(465, 300), undefined, 'only just in the way');
  assert.equal(out(490, 300), 300, 'right in the middle of it');
  assert.equal(out(465, 450), 450, 'a small step costs nothing');
  assert.equal(out(465, undefined), undefined);
});
test('it takes a while until somebody walks past the others to get out of the way', async () => {
  const { Together } = await import('../player/together.js'),
    p = { ...at(700), key: 'a' },
    waits = (x, ...others) =>
      Together.prototype.patience.call(
        { world: { pets: [p, ...others.map(o => ({ ...at(o), key: 'a' }))] }, passing: () => false },
        p,
        x,
      );
  assert.ok(waits(300, 500) >= 4000, 'right past somebody');
  assert.equal(waits(300), 0, 'nobody on the way');
  assert.equal(waits(300, 200, 800), 0, 'they stand somewhere else');
  assert.equal(waits(650, 660), 0, 'a few steps');
});
test('everybody has a way of watching, and what they do meanwhile is short and can be drawn', () => {
  const seen = new Set();
  for (const p of packs) {
    const { wakes, nosy, shy, own } = p.onlooker;
    assert.ok(wakes > 0 && wakes <= 2 && nosy >= 0 && nosy <= 1 && shy >= 0 && shy <= 1, p.id);
    for (const id of own) {
      assert.ok(p.anims[id], `${p.id}: ${id}`);
      assert.ok(!p.quakes?.[id], `${p.id}: ${id} shakes the ground`);
      assert.ok(p.total(id) / p.fps(id) <= 10, `${p.id}: ${id} takes too long`);
    }
    seen.add([wakes, nosy, shy].join());
  }
  assert.equal(seen.size, packs.length, 'no two of them alike');
});
test("whoever is up in the air is in nobody's way", () => {
  const scene = { open: true, world: { unit: 1 } },
    p = {
      x: 500,
      y: 300,
      high: 40,
      half: 20,
      key: 'a',
      busy: 'group',
      part: scene,
      cell: 1,
      pack: { body: {} },
      world: { surface: () => ({ y: 300 }) },
    };
  scene.pet = p;
  assert.ok(middle(scene, [p])[0] < 500);
  p.y = 200;
  assert.equal(middle(scene, [p])[0], Infinity);
});
test('Gus stays down with what he has just put there, instead of coming up and going down again', () => {
  const p = packs.find(q => q.id === 'gus'),
    top = (id, f) => {
      const i = p.draw(id, f, { shadow: false }).findIndex(Boolean);
      return Math.floor(i / p.W);
    };
  for (const [id, from, to] of [
    ['boots', 26, 40],
    ['story', 26, 44],
    ['story', 110, 129],
    ['letter', 26, 42],
    ['bucket', 26, 40],
    ['bucket', 140, 157],
    ['dig', 20, 34],
  ]) {
    const high = Math.min(top(id, from), top(id, to));
    for (let f = from; f <= to; f++) assert.ok(top(id, f) >= high - 2, `${id}: up again in picture ${f}`);
  }
});
test('nothing a mascot remembers has the name of something it can do', async () => {
  const { Pet } = await import('../player/pet.js'),
    kept = new Set(
      [...readFileSync(new URL('../player/pet.js', import.meta.url), 'utf8').matchAll(/\bthis\.(\w+) (?:\?\?|\|\|)?= /g)].map(
        m => m[1],
      ),
    ),
    can = Object.entries(Object.getOwnPropertyDescriptors(Pet.prototype)).filter(([, d]) => typeof d.value === 'function');
  assert.deepEqual(
    can.map(([k]) => k).filter(k => kept.has(k)),
    [],
  );
});
