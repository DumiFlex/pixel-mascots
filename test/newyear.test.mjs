/* New Year: when it is midnight, here and for friends elsewhere, and what the fireworks are drawn with */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { LEAD, ROCKETS, gala, midnight, passed, somewhere, yearOf } from '../player/newyear.js';
import { CLOCK, KINDS, clock, firework, yearInSky } from '../player/fireworks.js';

const here = (...x) => new Date(...x).getTime();

test('midnight by the clock of this computer', () => {
  const at = here(2027, 0, 1);
  assert.equal(midnight(at - LEAD), at);
  assert.equal(midnight(here(2026, 11, 31, 9)), at);
  assert.equal(midnight(here(2026, 11, 30, 23, 59, 50)), 0);
  assert.equal(midnight(at + 1000), 0);
  assert.equal(passed(at), at);
  assert.equal(passed(here(2027, 0, 1, 23, 59)), at);
  assert.equal(passed(here(2027, 0, 2)), 0);
  assert.equal(passed(at - 1), 0);
});
test('midnight where a friend is: from the first place in the world to the last, and at no other time', () => {
  const zones = [14, 13, 12.75, 9, 8, 5.75, 5.5, 1, 0, -3.5, -5, -8, -11, -12];
  for (const z of zones) {
    const at = Date.UTC(2027, 0, 1) - z * 3600_000;
    assert.equal(somewhere(at - LEAD), at, `UTC ${z}`);
    assert.equal(yearOf(at), 2027, `UTC ${z}`);
    assert.equal(somewhere(at - 5 * 60_000), 0, 'not five minutes before');
  }
  assert.equal(somewhere(Date.UTC(2026, 11, 31, 9) - 5000), 0);
  assert.equal(somewhere(Date.UTC(2027, 0, 1, 13) - 5000), 0);
  assert.equal(somewhere(Date.UTC(2027, 5, 1) - 5000), 0);
});
test('the clock shows the seconds that are left, and every picture keeps its size', () => {
  for (const [n, text] of [
    [30, 2026],
    [10, 10],
    [1, 1],
    [0, 2027],
  ]) {
    const { px } = clock(n, text, n ? null : 3);
    assert.equal(px.length, CLOCK.w * CLOCK.h);
  }
});
test('every firework opens and is gone in the end', () => {
  const all = [...KINDS.map(k => firework(k, 60, ['gold', 'rose'], 3)), yearInSky(2027, 5)],
    lit = px => px.filter(Boolean).length;
  for (const f of all) {
    const l = [0.1, 0.4, 1].map(t => f.at(t));
    for (const px of l) assert.equal(px.length, f.w * f.h);
    assert.ok(lit(l[1]) > 20);
    assert.equal(lit(l[2]), 0);
  }
});

test('everybody has something to wear tonight, and the rockets go up from those who wear some', () => {
  const night = new Date(2026, 11, 31, 23, 59),
    worn = packs.map(p => [p.id, gala(p, night)]);
  for (const [id, wear] of worn) assert.ok(wear, id);
  for (const k of Object.keys(ROCKETS))
    assert.ok(
      worn.some(w => w.join(' ') === k),
      k,
    );
});
