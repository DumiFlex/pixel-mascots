/* Who works for which coding tool on the screen, who calls you and who is told what. With mascots that only remember what they
   were told; how it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createNews } from '../desktop/src/news.js';
import { LINUX, NO_WINDOWS, WORDS } from '../desktop/src/words.js';
import { WORDS as PLUGIN } from '../plugin/src/words.js';

const tick = () => new Promise(r => setImmediate(r)),
  say = (k, x = {}) => WORDS[k].replace(/\{(\w+)\}/g, (_, q) => x[q]);

function stage(t, ids = ['brick', 'nimbo', 'rollo']) {
  let clock = 1e6;
  t.mock.timers.enable({ apis: ['setInterval'] });
  t.mock.method(performance, 'now', () => clock);
  const w = {
    gone: false,
    still: false,
    quiet: 'off',
    touched: clock,
    mode: () => w.quiet,
    surface: () => ({}),
    free: p => p.status !== 'waiting' && !p.asking && !p.held,
  };
  Object.defineProperty(w, 'family', { get: () => w.pets });
  w.pets = ids.map((id, i) => {
    const p = {
      id,
      x: i * 100,
      half: 30,
      key: 'floor',
      on: 'floor',
      status: 'idle',
      busy: '',
      asking: null,
      silent: false,
      said: [],
      did: [],
      pack: { states: { party: [] } },
      react: s => (p.status = s),
      say(text, answers, ms, about) {
        p.said.push(text);
        p.asking = about || null;
        p.answers = answers;
      },
      hush: () => (p.asking = null),
      go: fn => void fn(),
      act: async x => void p.did.push(x),
      down: async () => {},
      back: async () => {},
    };
    return p;
  });
  const s = {
    w,
    list: [],
    chosen: {},
    focus: { on: false, who: null },
    told: [],
    pet: id => w.pets.find(p => p.id === id),
    is: () => Object.fromEntries(w.pets.map(p => [p.id, p.status])),
    async on(ms = 500) {
      clock += ms;
      s.news.look();
      await tick();
      await tick();
    },
  };
  s.news = createNews({
    store: { world: w },
    list: () => s.list,
    by: x => s.chosen[x],
    focus: s.focus,
    say,
    desktop: { say: (...x) => s.told.push(x) },
  });
  return s;
}
const chat = (tool, state, more) => ({ key: `${tool} 1`, tool, folder: 'site', state, at: 5, took: 720000, ...more });

test('each tool has its mascot, and it stops when the tool does', async t => {
  const s = stage(t);
  s.list = [chat('claude', 'work'), chat('codex', 'work')];
  await s.on();
  assert.deepEqual(s.is(), { brick: 'writing', nimbo: 'writing', rollo: 'idle' });
  await s.on(95000);
  assert.equal(s.is().brick, 'thinking', 'now and then it thinks');
  s.list = [];
  await s.on();
  assert.deepEqual(s.is(), { brick: 'idle', nimbo: 'idle', rollo: 'idle' });
});

test('somebody you chose, and somebody else while they aren’t out', async t => {
  const s = stage(t);
  s.chosen.claude = 'rollo';
  s.list = [chat('claude', 'work'), chat('opencode', 'work')];
  await s.on();
  assert.equal(s.is().rollo, 'writing');
  assert.equal(Object.values(s.is()).filter(x => x === 'writing').length, 2, 'Nook isn’t here, and it isn’t Rollo who has to');
  const who = s.news.who('opencode');
  await s.on();
  assert.equal(s.news.who('opencode'), who, 'and it stays the same one');
});

test('it calls until you have seen it or answered', async t => {
  const s = stage(t),
    p = s.pet('brick');
  s.list = [chat('claude', 'asks')];
  await s.on();
  assert.deepEqual([p.status, p.said], ['waiting', ['Claude needs you']]);
  await s.on();
  assert.equal(p.said.length, 1, 'once');
  p.hush(); // carried about: the words are gone
  await s.on();
  assert.equal(p.said.length, 2);
  p.answers[0][1]();
  p.hush();
  assert.deepEqual(s.told, [['tools', 'claude 1', 5]]);
  await s.on();
  assert.deepEqual([p.status, p.asking, p.said.length], ['writing', null, 2], 'at once, whenever the app hears of it');
  s.list = [chat('claude', 'asks', { at: 9 })];
  await s.on();
  assert.equal(p.status, 'waiting', 'the next question');
  s.list = [chat('claude', 'work')];
  await s.on();
  assert.deepEqual([p.status, p.asking], ['writing', null], 'answered in Claude itself');
});

test('what is done is told once, when somebody is there to hear it', async t => {
  const s = stage(t),
    p = s.pet('nimbo');
  s.w.touched -= 120000;
  s.list = [chat('codex', 'done')];
  await s.on();
  assert.deepEqual(p.said, []);
  s.w.touched = 1e6;
  await s.on();
  await s.on();
  assert.deepEqual([p.said, p.did, s.told], [['Codex is done'], ['done'], [['tools', 'codex 1', 5]]]);
  assert.deepEqual(s.pet('brick').did, ['party']);
  s.list = [chat('codex', 'failed', { at: 8 })];
  await s.on();
  assert.deepEqual([p.said[1], p.did[1], s.pet('brick').did.length], ['Codex stopped with an error', 'failed', 1]);
});

test('while you focus only a question gets through', async t => {
  const s = stage(t);
  s.focus.on = true;
  s.focus.who = s.pet('brick');
  s.pet('brick').status = 'writing';
  s.list = [chat('claude', 'done'), chat('codex', 'work')];
  await s.on();
  assert.deepEqual(s.is(), { brick: 'writing', nimbo: 'idle', rollo: 'idle' }, 'the one at the hourglass is left alone');
  assert.deepEqual(s.told, []);
  s.list.push(chat('claude', 'asks', { key: 'claude 2' }));
  await s.on();
  assert.equal(s.is().brick, 'waiting');
  s.list = [chat('claude', 'done')];
  await s.on();
  assert.equal(s.is().brick, 'idle', 'and the timer gives it its work again');
  s.focus.on = false;
  await s.on();
  assert.deepEqual(s.pet('brick').did, ['done']);
});

test('nobody comes in quiet hours or when they can’t be seen', async t => {
  const s = stage(t);
  s.list = [chat('claude', 'asks')];
  await s.on();
  s.w.quiet = 'hide';
  await s.on();
  assert.deepEqual([s.is().brick, s.pet('brick').asking], ['idle', null]);
  s.w.quiet = 'off';
  await s.on();
  assert.equal(s.is().brick, 'waiting');
});

test('one for two tools: a question comes first', async t => {
  const s = stage(t, ['rollo']),
    p = s.pet('rollo');
  s.list = [chat('claude', 'work'), chat('codex', 'asks')];
  await s.on();
  assert.deepEqual([p.status, p.said], ['waiting', ['Codex needs you']]);
});

/* A key both have is one word for one thing. "Remove “{text}”" once took the place of "Everybody back home" */
test('what the app words differently is only what it means to', () => {
  const both = Object.keys(WORDS).filter(k => Object.hasOwn(PLUGIN, k)),
    slots = s => String((s.match(/\{\w+\}/g) || []).sort());
  assert.deepEqual(both.sort(), [
    'away',
    'earn',
    'group_app',
    'map_ceiling',
    'map_floor',
    'more_does',
    'more_where',
    'ownHere',
    'place_ceiling',
    'place_floor',
    'placesHelp',
    'shakeHelp',
    'snackNew',
    'snacksHelp',
    'soundHelp',
    'sub_app',
    'sub_where',
    'throughHelp',
    'updatesHelp',
  ]);
  for (const k of both) assert.equal(slots(WORDS[k]), slots(PLUGIN[k]), k);
  const all = { ...PLUGIN, ...WORDS };
  for (const more of [LINUX, NO_WINDOWS])
    for (const k of Object.keys(more)) assert.equal(slots(more[k]), slots(all[k] ?? ''), `${k} stands for something else`);
});
