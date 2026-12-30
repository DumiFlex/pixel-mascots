/* The panel of OpenCode's app, its terminal and Pi: every page of it is drawn with stand-ins for what those draw with */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { createPanel as inApp } from '../opencode/src/panel.js';

const at = p => fileURLToPath(new URL(p, import.meta.url)),
  player = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
  wait = ms => new Promise(r => setTimeout(r, ms));
const IDS = ['bruno', 'gus', 'rollo'],
  GROUPS = ['who', 'where', 'does', 'sound', 'progress', 'app', 'about'];

async function living() {
  const stage = player.createStage({
    packs: player.packs,
    key: `t${Math.random()}`,
    kept: {
      save: { met: IDS, pets: { bruno: { snacks: { melon: 2 } }, gus: {}, rollo: {} } },
      settings: { pets: IDS, unlocked: true, places: ['box'] },
    },
    letters: { w: 8, h: 16, most: 30 },
    density: 1,
    still: () => true,
    clouds: false,
    screens: () => [{ x0: 0, y0: 0, x1: 800, y1: 400 }],
    places: [{ id: 'box', elements: () => [] }],
    defaults: { sound: false, size: 'small', places: ['box'] },
    onKeep() {},
    onOpen() {},
    onPanel: () => true,
  });
  for (let i = 0; i < 100 && !(stage.store?.world && stage.store.settings.pets.length === 3); i++) {
    stage.beat({ width: 800, height: 400, focused: true });
    await wait(10);
  }
  return stage;
}
const stage = await living(),
  s = stage.store,
  ask = (...a) => player.ask(s, ...a),
  menu = () => player.menuOf(s, 'bruno');
test.after(() => stage.stop());

test('what is taken away can be brought back for a moment', () => {
  ask('keepLook', 'bruno');
  assert.equal(menu().pets[0].mine.length, 1);
  assert.ok(menu().pets[0].mine[0].on);
  ask('dropLook', 'bruno', 0, 'This one');
  assert.equal(menu().pets[0].mine.length, 0);
  assert.match(menu().undo, /This one/);
  ask('undo');
  assert.equal(menu().pets[0].mine.length, 1);
  assert.equal(menu().undo, undefined);
  ask('group', 'Work');
  ask('dropGroup', 'Work');
  ask('undo');
  assert.deepEqual(menu().settings.groups, [{ name: 'Work', pets: IDS }]);
  ask('set', { bubbles: false });
  ask('reset');
  assert.equal(s.settings.bubbles, true);
  ask('undo');
  assert.equal(s.settings.bubbles, false);
});
test('quiet for a while says until when', () => {
  ask('hush', 30);
  assert.ok(menu().hushed && /\d\d:\d\d/.test(menu().hushTill));
  ask('hush', 0);
  assert.ok(!menu().hushed && !menu().hushTill);
});

test('every page of the panel in the app can be opened, and the settings can be searched', () => {
  const editor = () => {
    let text = '';
    const told = [];
    return {
      Text: () => text,
      SetText: x => ((text = x), told.forEach(f => f(x))),
      Changed: { Connect: f => told.push(f) },
      FocusChanged: { Connect() {} },
      Focused: () => false,
    };
  };
  const el =
      kind =>
      (o, kids = []) => {
        assert.ok(kids.every(Boolean), `nothing in ${o.key}`);
        return { kind, ...o, kids };
      },
    ui = {
      ...Object.fromEntries(['box', 'row', 'col', 'frame'].map(k => [k, el(k)])),
      ...Object.fromEntries(['image', 'switch', 'slider', 'field'].map(k => [k, o => ({ kind: k, ...o, kids: [] })])),
      text: (text, o) => ({ kind: 'text', text, ...o, kids: [] }),
    };
  const fields = Object.fromEntries(['note', 'name', 'want', 'group'].map(k => [k, editor()])),
    panel = inApp({
      ui,
      shelf: { has: () => true, still: () => 1, show: () => [], take() {} },
      ask,
      onChange() {},
      quick: { get: () => true, set() {} },
      menu: { close() {} },
      fields,
      soon() {},
    });
  const flat = q => [q, ...q.kids.flatMap(flat)];
  const draw = () => {
    panel.hear({ menu: menu() });
    return flat(panel.render({ dark: true, window: { w: 1600, h: 900 } }));
  };
  const has = key => draw().some(q => q.key === key),
    press = key => {
      const q = draw().find(x => x.key === key);
      assert.ok(q, key);
      q.onPress();
    };
  panel.toggle('care');
  for (const k of ['every', 'fold-with', 'fold-all', 'looks', 'rack-mine', 'rack-colours', 'finds', 'moon']) press(k);
  press('hush-60');
  assert.ok(menu().hushed && has('till'));
  press('moon');
  assert.ok(!menu().hushed);
  press('gear');
  assert.ok(!has('stage') && has('search'));
  for (const k of GROUPS) {
    press(`row-${k}`);
    if (['where', 'does'].includes(k)) press('more-about');
    press('settings-back');
  }
  fields.want.SetText('snail');
  assert.ok(has('snail') && !has('row-who'));
  fields.want.SetText('zzz');
  assert.ok(!has('snail'));
  press('settings-back');
  assert.ok(has('stage'));
});

test('and every page of the one in the terminal, by its keys too', async () => {
  const made = await build({
    stdin: {
      contents: `export { createPanel } from './opencode/src/terminal-panel.js'; export * from './pi/src/boxes.js'`,
      resolveDir: at('..'),
    },
    alias: { '@opentui/core': at('../pi/src/boxes.js') },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    logLevel: 'error',
  });
  const module = { exports: {} };
  new Function('module', 'exports', 'require', made.outputFiles[0].text)(module, module.exports, createRequire(import.meta.url));
  const { createPanel, RGBA, BoxRenderable, createGrid } = module.exports,
    c = RGBA.fromInts(90, 90, 90);
  const theme = {
    text: { base: c, muted: c, faint: c, action: { primary: { selected: c, focused: c }, secondary: { base: c } } },
    background: { base: c, raised: { high: c, max: c }, action: { primary: { focused: c } } },
  };
  for (const [width, height, look] of [
    [120, 44, 'pictures'],
    [80, 30, 'pictures'],
    [60, 24, 'plain'],
  ]) {
    // prettier-ignore
    let root, hear;
    const panel = createPanel({
      ctx: {
        theme,
        themeMode: 'dark',
        renderer: { width, height, requestRender() {}, keyInput: { on: (_, f) => (hear = f), off() {} } },
        ui: { dialog: { show: f => (root = f()), set() {}, clear() {} } },
      },
      player,
      stage,
      pixels: { cell: () => [10, 20], tiles: () => [], show() {} },
      look: () => look,
      own: () => ({ size: 'small', blocks: 'auto', quick: true }),
      setOwn() {},
      open() {},
    });
    const all = b => [b, ...(b.content instanceof BoxRenderable ? [b.content] : b.getChildren()).flatMap(all)],
      words = () => all(root).map(b => (typeof b.content === 'string' ? b.content : '')).join('\n'); // prettier-ignore
    const draw = async () => {
      await wait(410); // it looks that often at what they have
      panel.beat();
      const w = Math.min(88, width - 2),
        h = root.arrange(w),
        grid = createGrid(w, h);
      root.settle(0, 0);
      root.paint(grid);
    };
    const type = (...l) => l.forEach(name => hear({ name, eventType: 'press', preventDefault() {} }));
    panel.show('care');
    await draw();
    assert.match(words(), /All together/);
    type('4'); // there is no album here
    await draw();
    assert.match(words(), /Who is here, how large/);
    type(...'snail');
    await draw();
    assert.match(words(), /snail▏[^]*Snail post/);
    type('backspace', ...'zz');
    await draw();
    assert.match(words(), /snaizz▏[^]*Nothing has that/);
    type('2');
    panel.show('about');
    await draw();
    assert.match(words(), /Dear you|I left a tip/);
  }
});
