/* The window for streams: what is kept of it, where it goes, and that there is only one of each mascot */
import test from 'node:test';
import assert from 'node:assert/strict';
import { boundsOf, cleanStream, drawn, frameOf, gripsAt, pulled } from '../desktop/main/streams.js';
import { createAway } from '../desktop/src/away.js';

const AREA = { x: 0, y: 0, width: 1920, height: 1040 };
test('nonsense in the file makes a window as it is from the start, and that is off', () => {
  const usual = cleanStream();
  assert.equal(usual.on, false);
  assert.deepEqual(
    cleanStream({ on: 1, who: 'gus', shape: 'x', scene: '../a', colour: 'red', at: ['a', 2], sizes: [], lines: [{}, null] }),
    usual,
  );
  const s = cleanStream({ who: ['gus', 'gus', 5], sizes: { strip: [1, 99999] }, lines: [{ x0: 0.9, x1: -2, y: 0.5 }] });
  assert.deepEqual(s.who, ['gus']);
  assert.deepEqual(s.sizes.strip, [160, 3840]);
  assert.deepEqual(s.lines, [{ x0: 0, x1: 0.9, y: 0.5 }]);
  assert.deepEqual(cleanStream(JSON.parse(JSON.stringify(s))), s);
});
test('it is where it was, and in the middle when that screen is gone', () => {
  const s = cleanStream({ at: [-700, 100] });
  assert.deepEqual(boundsOf(s, [AREA, { x: -768, y: 0, width: 768, height: 1366 }]), {
    x: -700,
    y: 100,
    width: 640,
    height: 180,
  });
  assert.deepEqual(boundsOf(s, [AREA]), { x: 640, y: 430, width: 640, height: 180 });
});
test('the bar is above, below where there is no room, and inside when there is none at all', () => {
  const at = (y, height) => frameOf({ x: 100, y, width: 600, height }, AREA);
  assert.equal(at(300, 180).bar.y, 0);
  assert.equal(at(5, 180).bar.y, at(5, 180).inner.y + 190);
  assert.equal(at(0, 1040).bar.y, at(0, 1040).inner.y);
  for (const [y, h] of [
    [300, 180],
    [5, 180],
    [0, 1040],
  ]) {
    const f = at(y, h);
    assert.equal(f.outer.y + f.inner.y, y, 'what is inside lies exactly over the window');
    assert.equal(f.outer.x + f.inner.x, 100);
  }
});
test('the pointer goes through the inside of the frame, unless you draw', () => {
  const f = frameOf({ x: 100, y: 300, width: 600, height: 180 }, AREA);
  assert.ok(gripsAt(f, 50, 10), 'the bar');
  assert.ok(gripsAt(f, 4, f.inner.y + 50), 'the left edge');
  assert.ok(!gripsAt(f, 200, f.inner.y + 50));
  assert.ok(gripsAt(f, 200, f.inner.y + 50, true));
  assert.ok(!gripsAt(f, 4, 10), 'beside the bar is nothing');
});
test('pulled at an edge the other one stays, also when it can’t get smaller', () => {
  const b = { x: 100, y: 100, width: 400, height: 200 };
  assert.deepEqual(pulled(b, 'move', [5, -5]), { ...b, x: 105, y: 95 });
  assert.deepEqual(pulled(b, 'se', [10, 20]), { ...b, width: 410, height: 220 });
  assert.deepEqual(pulled(b, 'nw', [900, 900]), { x: 340, y: 200, width: 160, height: 100 });
});
test('a line can be drawn in both directions, and a slip of the hand is none', () => {
  assert.deepEqual(drawn(500, 100, 50, 1000, 100), { x0: 0.1, x1: 0.5, y: 0.5 });
  assert.equal(drawn(100, 130, 50, 1000, 100), null);
});
test('who is in the stream is only there, and wears what you choose at home', () => {
  const said = [],
    pet = wear => ({ wear, colour: '', name: '', back: '', bought: {}, xp: 5 }),
    ears = [],
    store = {
      met: ['gus', 'rollo'],
      settings: { on: true },
      save: { pets: { gus: pet('hat'), rollo: pet('none') } },
      subscribe: fn => ears.push(fn),
      retune: () => said.push('retune'),
      receive: (_, save) => (store.save = structuredClone(save)),
      edit: fn => (fn(store.save), ears.forEach(f => f())),
    };
  let s = { on: false, who: ['gus', 'nobody'] };
  const away = createAway({ stream: () => s, desktop: { say: (...x) => said.push(x) } });
  assert.deepEqual(away.ids(), [], 'before anything is there');
  away.start(store);
  away.turn();
  assert.deepEqual([away.ids(), said], [[], []]);
  s = { ...s, on: true };
  away.turn();
  assert.deepEqual(away.ids(), ['gus']);
  assert.deepEqual(
    said.splice(0).map(x => x[1]),
    ['e', 'save'],
    'the desktop changes, and the save goes along',
  );
  away.hand('gus').feed('fish', {});
  assert.deepEqual(said.splice(0), [['stream', 'does', { id: 'gus', what: 'feed', with: ['fish'] }]]);
  assert.equal(away.hand('rollo'), undefined);
  store.edit(v => (v.pets.gus.wear = 'scarf'));
  assert.equal(said.splice(0)[0][2].gus.wear, 'scarf');
  /* what comes back was written before the scarf got there */
  away.take({ save: { pets: { gus: { ...pet('hat'), xp: 9 }, rollo: pet('none') } } });
  assert.deepEqual([store.save.pets.gus.wear, store.save.pets.gus.xp], ['scarf', 9]);
  store.settings.on = false;
  assert.deepEqual(away.ids(), [], 'sent away, they are nowhere');
});
