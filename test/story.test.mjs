/* The story in small parts: when the next one comes, what is remembered of it, and where it lies in the book. What it looks like is
   not to be tested here */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { cleanMoment } from '../desktop/main/journal.js';
import { Photographer } from '../desktop/src/photographer.js';
import { newsOf } from '../desktop/src/shelves.js';
import { WORDS } from '../desktop/src/words.js';
import { cleanSave, mergeSaves } from '../player/rules.js';
import {
  FRIENDS,
  MAPS,
  PARTS,
  PATIENCE,
  REST,
  awardOf,
  cleanStory,
  far,
  latest,
  mapOf,
  maps,
  mergeStory,
  nextPart,
  tell,
  waitsFor,
} from '../player/story.js';
import { EARTHS, chart, heaps } from '../player/story-art.js';
import { FINDS, REACH } from '../player/treasure.js';
import { GIFTS, treasures } from '../player/treasures.js';

const day = n => `2026-12-${String(n).padStart(2, '0')}`,
  /* told on these days, by these */
  story = (days, by = ['gus', 'moby', 'rollo', 'bruno', 'gus', 'moby']) => {
    const s = cleanStory();
    days.forEach((d, i) => tell(s, { by: by[i], egg: 'x', day: day(d) }));
    return s;
  };

test('it begins once they are no strangers, and goes on one part a day until its end', () => {
  const s = cleanStory();
  assert.equal(nextPart(s, day(1), FRIENDS - 1), 0);
  assert.equal(nextPart(s, day(1), FRIENDS), 1);
  for (let n = 1; n <= PARTS + 1; n++) {
    assert.equal(nextPart(s, day(n * 2), 99), n);
    tell(s, { by: 'gus', egg: 'x', day: day(n * 2) });
    assert.equal(nextPart(s, day(n * 2), 99), 0, 'not twice on a day');
  }
  assert.ok(s.end);
  assert.equal(far(s), PARTS + 1);
  assert.equal(nextPart(s, day(PARTS * 2 + 5), 99), 0);
});
test('nothing runs out: weeks later it goes on where it was', () => assert.equal(nextPart(story([1, 2]), '2027-03-01', 99), 3));
test('a clock that was put back does not tell anything twice', () => assert.equal(nextPart(story([20]), day(3), 99), 0));

/* the first map told to its end, and so many parts of the next one */
const second = n => {
  const s = story([1, 2, 3, 4, 5, 6]);
  for (let i = 0; i < n; i++) tell(s, { by: 'gus', egg: 'x', day: day(20 + i) });
  return s;
};
test('two weeks after the chest a piece of the next map turns up, and after the last map there is none', () => {
  const s = story([1, 2, 3, 4, 5, 6]);
  assert.equal(nextPart(s, day(6 + REST - 1), 99), 0);
  assert.equal(nextPart(s, day(6 + REST), 99), 1);
  assert.ok(!waitsFor(s, 'moby', ['nook'], 0), 'whoever dug may find the first piece');
  const t = second(2);
  assert.deepEqual(
    maps(t).map(m => [m.id, m.parts.length, !!m.end]),
    [
      ['map', 5, true],
      [MAPS[1].id, 2, false],
    ],
  );
  assert.equal(awardOf(t), MAPS[1].award);
  assert.equal(nextPart(t, day(22), 99), 3);
  const all = cleanStory();
  for (let i = 0; i < MAPS.length * (PARTS + 1); i++) tell(all, { by: 'gus', egg: 'x', day: day(1) });
  assert.equal(maps(all).length, MAPS.length);
  assert.ok(latest(all).end);
  assert.equal(nextPart(all, '2030-01-01', 99), 0);
});
test('the maps after the first are kept with it, whatever is broken, and in both windows', () => {
  const s = second(3);
  assert.deepEqual(cleanStory(s), s);
  assert.deepEqual(cleanSave({ story: s }, packs).story, s);
  const { more, ...first } = s;
  assert.deepEqual(first, story([1, 2, 3, 4, 5, 6]), 'what an older version reads');
  assert.deepEqual(cleanStory({ ...first, more: 'x' }), first);
  assert.deepEqual(cleanStory({ ...first, more: [{ ...more[0], id: 'other' }] }), first);
  assert.ok(!cleanStory({ ...story([1, 2]), more }).more, 'none before the first is over');
  assert.deepEqual(mergeStory(s, first), s);
  assert.deepEqual(mergeStory(second(1), s), s);
});

test('somebody new is waited for, but not for long, and alone it goes on as well', () => {
  const s = story([1]);
  assert.ok(waitsFor(s, 'gus', ['moby'], 0));
  assert.ok(!waitsFor(s, 'moby', ['gus'], 0));
  assert.ok(!waitsFor(s, 'gus', ['moby'], PATIENCE));
  assert.ok(!waitsFor(s, 'gus', [], 0));
  assert.ok(!waitsFor(story([1, 2, 3, 4, 5]), 'gus', ['nook'], 0), 'anybody may dig');
});

test('what is saved can be broken, and then as much of it stays as makes sense', () => {
  const none = { id: 'map', parts: [] };
  for (const x of [null, 7, 'x', [], { id: 'other', parts: story([1]).parts }, { id: 'map', parts: 'x' }])
    assert.deepEqual(cleanStory(x), none);
  const s = story([1, 2, 3]);
  assert.deepEqual(cleanStory({ ...s, parts: [s.parts[0], { by: 3 }, s.parts[2]] }).parts, [s.parts[0]]);
  assert.equal(cleanStory({ ...s, end: s.parts[0] }).end, undefined, 'no end before all pieces are there');
  assert.equal(cleanStory({ ...s, seen: 99 }).seen, 3);
  assert.equal(cleanStory({ ...s, seen: 'x' }).seen, undefined);
  assert.deepEqual(cleanSave({ story: s }, packs).story, s);
});
test('of two windows the one that is further on counts, and what was looked at stays looked at', () => {
  const [a, b] = [story([1, 2]), story([1, 2, 3])];
  assert.deepEqual(mergeStory({ ...a, seen: 2 }, b), { ...b, seen: 2 });
  assert.deepEqual(mergeStory(b, a), b);
  assert.deepEqual(mergeStory(story([3]), story([2])), story([2]));
  const save = s => cleanSave({ story: s }, packs);
  assert.deepEqual(mergeSaves(save(a), save(b), packs).story, b);
});

test('everybody gets the hat of it, and nobody can buy it', () => {
  for (const p of packs) treasures(p);
  assert.deepEqual(
    GIFTS.map(g => g.reward),
    MAPS.map(m => m.award),
  );
  for (const { award } of MAPS)
    for (const p of packs)
      assert.ok(
        p.wear.some(q => q.reward === award || q.gift === award),
        `${p.id} ${award}`,
      );
});

test('the bird leaves it alone, and it goes into the book when it was told', () => {
  let clock = 0;
  const got = [],
    pet = { id: 'gus', x: 10, key: 'f' },
    run = told => ({ pet, open: true, name: 'tornmap', part: 2, told, guests: [] }),
    world = { pets: [pet], packs: [{ id: 'bruno' }], layer: {} },
    list = [],
    p = new Photographer({
      world: () => world,
      list: () => list,
      on: () => true,
      known: () => true,
      pictured: () => false,
      part: (on, shots, n) => got.push([on.id, shots.length, n]),
      taken: () => assert.fail('nobody takes one'),
      dice: () => 0,
      clock: () => clock,
    });
  p.send = p.fly = () => assert.fail('nobody comes');
  for (const told of [true, false]) {
    pet.scene = run(told);
    for (let i = 0; i < 30; i++) {
      list.push({ t: (clock += 250), on: { kind: 'group', id: 'tornmap', by: 'gus', run: pet.scene } });
      p.step();
    }
    pet.scene = null;
    clock += 250;
    p.step();
  }
  assert.deepEqual(got, [['tornmap', 30, 2]]);
  assert.equal(p.owed.length, 0);
});

test('in the book it is new until you have looked, on the page it lies on', () => {
  const l = newsOf({
    days: [],
    kept: [],
    crew: [],
    stories: [
      { sides: [0, 0], seen: 2 },
      { sides: [0, 0, 1], seen: 1 },
    ],
  });
  assert.deepEqual(
    l.map(x => [x.tab, x.side, x.id]),
    [
      ['stories', 0, 'story 1 2'],
      ['stories', 1, 'story 1 3'],
    ],
  );
  const m = { id: 'a'.repeat(12), at: 1e12, kind: 'together', by: 'gus', who: ['gus'], box: [0, 0, 9, 9] };
  assert.equal(cleanMoment({ ...m, story: 3 }).story, 3);
  assert.ok(!('story' in cleanMoment({ ...m, story: 'x' })));
});
test('the next part knows which map it belongs to', () => {
  const s = { id: 'map', parts: [] };
  assert.equal(mapOf(s), 'map');
  for (let n = 1; n <= PARTS + 1; n++) {
    assert.equal(mapOf(s), 'map');
    tell(s, { by: 'gus', day: day(n) });
  }
  assert.equal(mapOf(s), 'ice');
  tell(s, { by: 'gus', day: day(25) });
  assert.equal(mapOf(s), 'ice');
});
test('every map has its pieces, its treasure and its words', () => {
  for (const { id } of MAPS) {
    const { pieces, all } = chart(id);
    assert.equal(pieces.length, PARTS, id);
    /* the pieces fill the whole map, only their outlines lie over each other */
    const dots = q => q.px.filter(Boolean).length;
    assert.ok(pieces.reduce((n, q) => n + dots(q), 0) >= dots(all), id);
    assert.equal(heaps(EARTHS[id]).length, 7, id);
    const find = FINDS[id]({ u: 1 });
    for (const k of ['come', 'open', 'close']) assert.equal(typeof find[k], 'function', `${id} ${k}`);
    for (const k of ['high', 'from']) assert.ok(find[k] > 0, `${id} ${k}`);
    assert.ok(REACH[id] > 0 && find.says, id);
    assert.ok(WORDS[`story_${id}`], id);
    if (id === 'map') continue;
    for (const n of [1, PARTS + 1]) assert.ok(WORDS[`story_${id}_${n}`], `${id} ${n}`);
    for (let n = 1; n <= PARTS + 1; n++) assert.ok(WORDS[`story_text_${id}_${n}`]?.split('|').length <= 2, `${id} ${n}`);
  }
});
test('every part has its words', () => {
  for (let n = 1; n <= PARTS + 1; n++) for (const k of [`story_${n}`, `story_text_${n}`]) assert.ok(WORDS[k], k);
});
