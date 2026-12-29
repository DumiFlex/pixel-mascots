import test from 'node:test';
import assert from 'node:assert/strict';
import { backgrounds, cleanSave, createMascots, mergeSaves, packs } from '../dist/pixel-mascots.mjs';
import { coinsOf, priceOf } from '../player/rules.js';
import { Picture } from '../player/backgrounds/brushes.js';
import { frame } from '../player/backgrounds/furniture.js';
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
test('with one mascot or with eight of them: narrow, wide and tall pictures are filled too', () => {
  for (const x of SCENES)
    for (const [w, h] of [
      [84, 200],
      [640, 104],
      [420, 260],
    ])
      assert.equal(clear(cut(x, w, h, { f: 6 })), 0, `${x} at ${w} x ${h}`);
});
test('a window that is half outside a picture does not come in again on the other side', () => {
  for (const [x, left] of [
    [-12, true],
    [48, false],
  ]) {
    const p = new Picture(60, 30);
    frame(p, x, 4, 24, 20, '#7d4c30', t => t.rect(0, 0, t.w, t.h, '#ffffff'));
    for (let i = 0; i < 60 * 30; i++)
      if (p.data[i * 4 + 3]) assert.ok(left ? i % 60 < 14 : i % 60 > 45, `${x}: drawn at ${i % 60}`);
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
test('there is as much sky and ground as a picture needs, and nothing else about it changes', () => {
  const p = WIDE,
    row = (q, y) => sum({ data: q.data.slice(y * q.w * 4, (y + 1) * q.w * 4) });
  for (const x of SCENES) {
    const plain = cut(x, p, HIGH),
      large = cut(x, p, 190, { feet: 150 });
    assert.deepEqual([large.w, large.h, clear(large)], [p, 190, 0], x);
    assert.ok(new Set(Array.from({ length: 60 }, (_, y) => row(large, y))).size > 3, `${x}: more than one row again and again`);
    /* the row their feet are on is the same one */
    const same = [...plain.data.slice(FEET * p * 4, (FEET + 1) * p * 4)].filter(
      (v, i) => v === large.data[150 * p * 4 + i],
    ).length;
    assert.ok(same > p * 4 * 0.8, `${x}: ${same}`);
    assert.equal(clear(cut(x, 60, 60, { feet: 90 })), 0, `${x}, high up in the air`);
  }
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
test('the throne room comes with the thank-you for a tip, for everybody and only then', t => {
  const s = store(t);
  const throne = () => s.backs('gus').find(x => x.id === 'throne');
  assert.deepEqual([throne().open, throne().reward, priceOf(throne())], [false, 'tip', 0]);
  s.set({ unlocked: true });
  assert.equal(throne().open, false, 'not with everything unlocked either');
  s.save.purse.found = 99;
  assert.equal(s.back('gus', 'throne'), false);
  assert.equal(s.travel('throne'), false, 'not for coins');
  s.edit(v => {
    v.awards.push('tip');
  });
  for (const id of ['gus', 'rollo']) {
    assert.equal(s.back(id, 'throne'), true);
    assert.equal(s.scene(id).scene, 'throne');
  }
});
