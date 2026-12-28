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

test('a picture that is due while somebody else comes on stage is left out', t => {
  const old = {},
    timers = [];
  for (const [k, v] of Object.entries({
    matchMedia: () => ({ matches: false }),
    setTimeout: fn => timers.push(fn),
    document: { hidden: true },
    ImageData: class {},
  })) {
    old[k] = globalThis[k];
    globalThis[k] = v;
  }
  t.after(() => Object.assign(globalThis, old));
  const refs = [],
    effects = [];
  let at = 0;
  const React = {
      Fragment: 'fragment',
      useRef: v => (refs[at] ||= { current: v }) && refs[at++],
      useEffect: fn => effects.push(fn),
      useMemo: fn => fn(),
    },
    h = (type, props, ...inner) => ({ type, props, inner }),
    ctx = new Proxy(
      {},
      { get: (_, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : () => {}) },
    ),
    pack = id => ({
      id,
      W: 1,
      H: 1,
      feet: { x: 0, y: 1 },
      states: { idle: [`${id}-idle`] },
      anims: { [`${id}-idle`]: {} },
      dress: () => ({}),
      fps: () => 8,
      draw: () => [null],
      total(x) {
        assert.equal(x, `${id}-idle`, 'only what it can do itself');
        return 4;
      },
    }),
    Stage = createStage({ React, h, t: k => k, cue: { n: 0 } });
  const find = (x, name) =>
      x?.type?.name === name
        ? x
        : x?.inner
            ?.flat()
            .map(y => find(y, name))
            .find(Boolean),
    actor = p => find(Stage({ pack: p, scene: 'meadow', wear: 'plain', colour: '' }), 'Actor'),
    put = p => {
      at = 0;
      const a = actor(p);
      at = 0;
      a.type(a.props);
    };
  put(pack('one'));
  refs[0].current = { style: {}, getContext: () => ctx, width: 0, height: 0 };
  effects.at(-1)();
  const due = timers.at(-1),
    n = timers.length;
  /* drawn anew with the next one, and the timer of the first is quicker than React's tidying up */
  put(pack('two'));
  due();
  assert.equal(timers.length, n, 'and it ends there');
});
