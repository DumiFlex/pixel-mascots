/* The app's own slower clock for pictures (desktop/src/pace.js) */
import assert from 'node:assert/strict';
import test from 'node:test';
import { LEAST, pace } from '../desktop/src/pace.js';

test('a picture can be called off at any time before it comes', async () => {
  const asked = new Map();
  let n = 0;
  globalThis.window = {
    requestAnimationFrame: fn => (asked.set(++n, fn), n),
    cancelAnimationFrame: id => asked.delete(id),
  };
  const world = { pace: 0 },
    shows = () => [...asked].forEach(([id, fn]) => (asked.delete(id), fn(0))),
    wait = () => new Promise(ok => setTimeout(ok, LEAST * 3));
  pace(() => world);
  let seen = [];
  const { requestAnimationFrame: ask, cancelAnimationFrame: off } = window;
  ask(() => seen.push('a'));
  off(ask(() => seen.push('b'))); // before the pause is over
  const c = ask(() => seen.push('c'));
  await wait();
  off(c); // after it, just before the screen shows the next one
  world.pace = 100;
  off(ask(() => seen.push('d')));
  ask(() => seen.push('e'));
  shows();
  assert.deepEqual(seen, ['a', 'e']);
  delete globalThis.window;
});
