/* The picture at the top of the panel, without a browser: React takes it away a moment before it says so. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStage } from '../plugin/src/stage.js';

test('a picture that is due after the panel closed is left out', t => {
  const refs = [],
    effects = [],
    timers = [],
    old = {};
  const canvas = () => {
    const c = { style: {}, drawn: 0, parentNode: { clientWidth: 400 } };
    const x = {
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      getImageData: () => ({ data: [0, 0, 0, 255] }),
      putImageData: () => c.drawn++,
      drawImage: () => c.drawn++,
      fillRect() {},
      clearRect() {},
    };
    c.getContext = () => x;
    return c;
  };
  const watcher = class {
    observe() {}
    disconnect() {}
  };
  const world = {
    document: { hidden: false, documentElement: {}, body: {}, createElement: canvas },
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    getComputedStyle: () => ({ color: '#000' }),
    ImageData: class {
      constructor(data, width, height) {
        Object.assign(this, { data, width, height });
      }
    },
    MutationObserver: watcher,
    ResizeObserver: watcher,
    setInterval: fn => timers.push(fn),
  };
  for (const k in world) {
    old[k] = globalThis[k];
    globalThis[k] = world[k];
  }
  t.after(() => Object.assign(globalThis, old));
  const React = {
    Fragment: 'fragment',
    useState: v => [v, () => {}],
    useRef: () => refs[refs.push({ current: canvas() }) - 1],
    useEffect: fn => effects.push(fn),
    useMemo: fn => fn(),
  };
  const h = (type, props, ...inner) => ({ type, props, inner }),
    Stage = createStage({ React, h, t: k => k, cue: { n: 0 } }),
    behind = Stage({ scene: 'meadow' }).inner[0].inner[0];
  behind.type(behind.props);
  for (const fn of effects) fn();
  const [, front] = refs,
    { current } = front;
  assert.equal(timers.length, 1);
  const before = current.drawn;
  timers[0]();
  assert.ok(current.drawn > before);
  front.current = null;
  timers[0]();
});
