import test from 'node:test';
import assert from 'node:assert/strict';
import { backgrounds, cleanSave, createMascots, mergeSaves, packs } from '../dist/pixel-mascots.mjs';
import { coinsOf, priceOf } from '../player/rules.js';
import { SCENES, nameOf } from '../player/backgrounds/index.js';
import { WORDS } from '../plugin/src/words.js';

const { FEET, HIGH, OWN, TRIPS, WIDE, backdrop, cut, moving } = backgrounds;
/* the store saves a while later, and nobody has to wait for that here */
const store = t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const kept = {};
  globalThis.localStorage = { getItem: k => kept[k] ?? null, setItem: (k, v) => (kept[k] = v) };
  return createMascots({ packs, key: 't', places: [{ id: 'floor' }], t: k => k });
};
const sum = p => new Uint32Array(p.data.buffer).reduce((n, v, i) => (v ? Math.imul(n ^ v ^ i, 16777619) : n), 0);
const clear = p => p.data.filter((v, i) => i % 4 === 3 && v < 255).length;

test('everybody has a place and a room, and all of it is drawn', () => {
  for (const { id } of packs) assert.ok(SCENES.includes(OWN[id]) && SCENES.includes(`room:${id}`), id);
  for (const { id } of TRIPS) assert.ok(SCENES.includes(id), id);
  assert.equal(new Set(Object.values(OWN)).size, packs.length, 'no two share a place');
  for (const x of SCENES) assert.ok(nameOf(x) && WORDS[`back_${x.split(':')[0]}`], x);
});
test('a background leaves no gap, at any width', () => {
  for (const x of SCENES)
    for (const width of [WIDE, 330]) {
      const p = backdrop(x, { width });
      assert.ok(p.w >= width && p.w % 2 === 0 && p.h === HIGH && FEET < HIGH, x);
      assert.equal(clear(p), 0, `${x} at ${width}`);
    }
});
test('something moves in each, over what stands still and never instead of it', () => {
  for (const x of SCENES) {
    const before = sum(backdrop(x)),
      seen = new Set(Array.from({ length: 40 }, (_, i) => sum(moving(x, i * 3))));
    assert.ok(seen.size > 2, x);
    assert.equal(sum(backdrop(x)), before, x);
  }
});
test('a piece is cut around where they stand, with their ground', () => {
  const all = backdrop('beach'),
    p = cut('beach', 60, 40);
  assert.deepEqual([p.w, p.h, clear(p)], [60, 40, 0]);
  const row = (q, y, from) => [...q.data.slice((y * q.w + from) * 4, (y * q.w + from + 60) * 4)];
  assert.deepEqual(row(p, 39, 0), row(all, HIGH - 1, (WIDE - 60) / 2));
});
test('own place and room are free, a trip is paid for once and then open to all', t => {
  const s = store(t),
    moon = TRIPS.find(x => x.id === 'moon');
  assert.equal(s.scene('gus').scene, OWN.gus);
  s.back('gus', 'room');
  assert.equal(s.scene('gus').scene, 'room:gus');
  s.back('gus', 'moon');
  assert.equal(s.scene('gus').scene, 'room:gus', 'not paid for yet');
  assert.equal(s.travel('moon'), false);
  s.save.purse.found = priceOf(moon) + 1;
  assert.equal(s.travel('moon'), true);
  assert.equal(s.coins, 1);
  assert.equal(s.travel('moon'), false);
  s.back('gus', 'moon');
  s.back('rollo', 'moon');
  assert.deepEqual([s.scene('gus').scene, s.scene('rollo').scene, s.scene('moby').scene], ['moon', 'moon', OWN.moby]);
  const again = cleanSave(JSON.parse(JSON.stringify(s.save)), packs);
  assert.deepEqual([again.pets.gus.back, coinsOf(again)], ['moon', 1]);
  /* two windows: what one of them paid for is not lost, nor paid twice */
  const other = cleanSave({ ...again, purse: { ...again.purse, trips: {} } }, packs);
  assert.equal(mergeSaves(other, again, packs).purse.trips.moon, priceOf(moon));
});
test('with everything open the trips are too, and a background that is no more is the own one again', t => {
  const s = store(t);
  s.set({ unlocked: true });
  s.back('gus', 'moon');
  assert.equal(s.scene('gus').scene, 'moon');
  s.save.pets.gus.back = 'nowhere';
  assert.equal(s.scene('gus').scene, OWN.gus);
});
