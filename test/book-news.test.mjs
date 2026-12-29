/* what is new in the book, and where it lies */
import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanMoment } from '../desktop/main/journal.js';
import { newsOf } from '../desktop/src/shelves.js';

const box = [0, 0, 60, 60],
  one = (id, more) => ({ id, at: 1e12, kind: 'egg', of: 'crane', by: 'gus', who: ['gus'], name: 'x', names: [], box, ...more }),
  crew = [
    ['gus', [{ id: 'crane' }, ...Array.from({ length: 8 }, (_, i) => ({ id: `e${i}` })), { id: 'late' }]],
    ['bruno', [{ id: 'tower' }]],
  ],
  at = ({ tab, who, i, side, id }) => [tab, who, i, side, id].filter(x => x !== undefined).join(' ');

test('a new card is found with whoever it is of, on its page', () => {
  const l = newsOf({
    days: [],
    kept: [one('a', { fresh: true }), one('b', { of: 'late', fresh: true }), one('c', { of: 'e1' })],
    crew,
  });
  assert.deepEqual(l.map(at), ['cards gus 0 0 a', 'cards gus 1 0 b']);
});

test('one with several on it leads to one of them, and lies with the others as well', () => {
  const l = newsOf({ days: [], kept: [one('a', { kind: 'together', of: 'photo', who: ['gus', 'bruno'], fresh: true })], crew });
  assert.deepEqual(
    l.map(x => [at(x), x.guest]),
    [
      ['cards gus 0 1 a', false],
      ['cards bruno 0 1 a', true],
    ],
  );
});

test('on the days it is new, or it waits for an answer', () => {
  const days = [
    { day: '1', moments: [one('a')] },
    { day: '2', moments: [one('b'), one('c', { diary: true })] },
    { day: '3', moments: [one('d', { waits: true })] },
  ];
  assert.deepEqual(newsOf({ days, kept: [], crew }).map(at), ['days 1 1 c', 'days 2 0 d']);
});

test('both are written down apart from each other', () => {
  const m = more => cleanMoment(one('a'.repeat(12), more));
  assert.deepEqual([m({ diary: true }).diary, m({ diary: true }).fresh, m({ fresh: true }).diary], [true, false, undefined]);
});
