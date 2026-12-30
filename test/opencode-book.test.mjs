/* The book of moments in OpenCode: from the button in the panel to the file, with the app played by a few plain objects */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { put } from '../opencode/src/book.js';
import { folder } from '../opencode/src/folder.js';
import { createPanel } from '../opencode/src/panel.js';

const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs');
const signal = () => {
  const l = [];
  return { Connect: f => l.push(f), fire: v => l.forEach(f => f(v)) };
};
const editor = () => {
  let text = '';
  const e = {
    Changed: signal(),
    FocusChanged: signal(),
    Focused: () => false,
    Focus: () => e.times++,
    times: 0,
    Text: () => text,
  };
  e.SetText = v => {
    text = v;
    e.Changed.fire(v);
  };
  return e;
};
/* what the panel draws with: each piece says what it is */
const ui = new Proxy({}, { get: (_, t) => (a, b) => (t === 'text' ? { t, text: a, ...b } : { t, ...a, inside: b || [] }) });
const all = q => [q, ...(q.inside || []).flatMap(all)];

test('a moment is kept, looked at, written about and closed again', async () => {
  const at = mkdtempSync(join(tmpdir(), 'moments-')),
    dir = join(at, 'book'),
    pets = ['gus', 'bruno'],
    play = createPlay({ kept: { save: { met: pets }, settings: { pets } }, book: { dir, downloads: join(at, 'Downloads') } }),
    fields = { note: editor(), name: editor(), want: editor(), group: editor() },
    pictures = new Map(),
    shelf = {
      has: n => pictures.has(n),
      still: n => (pictures.has(n) ? n : null),
      take: l => Object.entries(l).forEach(([n, v]) => pictures.set(n, v)),
      show: (_, n, place) => (pictures.has(String(n)) ? [[n, place, 1]] : []),
    };
  let asks = [];
  const panel = createPanel({
    ui,
    shelf,
    ask: (...a) => asks.push(a),
    onChange() {},
    quick: { get: () => true, set() {} },
    menu: { close() {}, toggle() {}, isOpen: () => false },
    update() {},
    notes() {},
    open() {},
    fields,
    soon: () => {},
  });
  const screen = () => all(panel.render({ dark: true, window: { w: 1200, h: 800 } })),
    find = label => screen().find(q => q.label === label && q.onPress),
    beat = async (n = 1) => {
      for (let i = 0; i < n; i++) {
        const x = play.beat({
          w: 1000,
          h: 600,
          dpr: 2,
          land: { box: [200, 800, 560], beside: [] },
          state: { state: 'idle', helpers: [], waiting: null },
          asks: asks.splice(0),
          panel: panel.actor(),
          wants: panel.wants(),
        });
        assert.equal(x.error, undefined);
        if (x.pictures) shelf.take(x.pictures);
        panel.hear(x);
        await new Promise(r => setTimeout(r, 8));
      }
    },
    press = async label => {
      for (let i = 0; i < 900 && !find(label); i++) await beat();
      assert.ok(find(label), `${label} is not among ${screen().flatMap(q => (q.onPress && q.label) || [])}`);
      find(label).onPress({});
      await beat();
    };
  try {
    panel.toggle('care');
    await beat(60);
    await press('The book of moments');
    await press('Keep this moment');
    await press('Keep in the book');
    await press('Open the book');
    for (let i = 0; i < 300 && !find('One page on'); i++) await beat();
    const image = screen().find(q => q.t === 'image'),
      card = screen().find(q => q.role === 'dialog');
    assert.ok(image.w <= card.w - 32 && image.h <= card.h - 32, 'it fits into the panel');
    find(screen().find(q => q.key === 'book-on').label).onPress();
    for (let i = 0; i < 300 && !screen().some(q => q.t === 'field'); i++) await beat();
    screen()
      .find(q => q.key === 'lines')
      .onPress();
    assert.equal(fields.note.times, 1, 'a click on the lines of the page goes to the field');
    fields.note.SetText('A good day');
    find(screen().find(q => q.key === 'book-close').label).onPress();
    await beat(40);
    assert.ok(find('Keep this moment'), 'the panel is as it was before');
    assert.ok(readFileSync(join(dir, 'moments.json'), 'utf8').includes('gus'));
    assert.ok(readdirSync(dir).some(f => /json$/.test(f) && readFileSync(join(dir, f), 'utf8').includes('A good day')));
    assert.equal(existsSync(join(at, 'Downloads')), false, 'nothing is put anywhere else');
  } finally {
    play.stop();
    rmSync(at, { recursive: true, force: true });
  }
});
test('Escape closes the book first, and the panel after that', () => {
  const panel = createPanel({
    ui,
    shelf: { has: () => false, still: () => null, show: () => [], take() {} },
    ask() {},
    onChange() {},
    quick: {},
    menu: { close() {} },
    fields: { note: editor(), name: editor(), want: editor(), group: editor() },
    soon() {},
  });
  const frame = () => panel.render({ dark: false, window: { w: 900, h: 700 } });
  panel.toggle('care');
  panel.hear({ menu: { pets: [], others: [], settings: { on: true }, book: { news: 0 } } });
  panel.book();
  assert.equal(all(frame()).find(q => q.role === 'dialog').key, 'moments');
  frame().onKey();
  assert.equal(all(frame()).find(q => q.role === 'dialog').key, 'card');
  assert.equal(panel.open, true);
  frame().onKey();
  assert.equal(panel.open, false);
});
test('the book lies beside what OpenCode keeps, and a saved picture never over another', async () => {
  assert.equal(folder({}, '/me'), join('/me', '.local/share/opencode/pixel-mascots/book'));
  assert.equal(folder({ XDG_DATA_HOME: '/data' }, '/me'), join('/data', 'opencode/pixel-mascots/book'));
  const at = mkdtempSync(join(tmpdir(), 'moments-'));
  try {
    const l = [await put(Uint8Array.of(1), 'Gus.png', at), await put(Uint8Array.of(2), 'Gus.png', at)];
    assert.equal(new Set(l).size, 2);
    assert.deepEqual(
      readdirSync(at)
        .map(f => readFileSync(join(at, f))[0])
        .sort(),
      [1, 2],
    );
  } finally {
    rmSync(at, { recursive: true, force: true });
  }
});
