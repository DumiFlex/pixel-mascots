/* The mascots in ComfyUI: where they can stand, what they make of a run and what is kept. How it looks is to be seen in ComfyUI. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { build } from 'esbuild';
import { comfyui } from '../comfyui/build.mjs';

const at = p => fileURLToPath(new URL(`../${p}`, import.meta.url)),
  read = p => readFileSync(at(p), 'utf8'),
  load = async (contents, more) => {
    const { outputFiles } = await build({
      stdin: { contents, resolveDir: at('.') },
      bundle: true,
      write: false,
      format: 'esm',
      ...more,
    });
    return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);
  };
const { edges, beside, onScreen, pressed, seenAs, createSignals, createKeep, MINE, RUNS, LANGS } = await load(
  `export * from './comfyui/src/places.js'; export * from './comfyui/src/signals.js'; export * from './comfyui/src/keep.js';
   export * from './comfyui/src/words.js'; export { LANGS } from './plugin/src/lang.js';`,
);
const others = JSON.parse(read('comfyui/src/lang.json')),
  made = await comfyui(),
  screen = { x0: 0, y0: 0, x1: 1000, y1: 800 },
  node = (id, x0, y0, x1, y1) => ({ id, x0, y0, x1, y1 }),
  tick = () => new Promise(r => setTimeout(r, 0));

test('a node is a place where its upper edge shows', () => {
  assert.deepEqual(edges([node(1, 100, 200, 400, 300)], screen), [
    { id: 1, x0: 100, x1: 400, y: 200, all: [100, 400], pad: [0, 0] },
  ]);
  assert.deepEqual(edges([node(1, 100, 200, 150, 300)], screen), [], 'too narrow');
  assert.deepEqual(edges([node(1, 100, -50, 400, 300)], screen), [], 'above the canvas');
  assert.equal(edges([node(1, -100, 200, 400, 300)], screen)[0].x0, 0, 'only as far as the canvas goes');
});
test('a node behind another one keeps its widest free part', () => {
  const l = [node(1, 100, 200, 500, 300), node(2, 180, 150, 260, 250)];
  assert.deepEqual(
    edges(l, screen).map(e => [e.id, e.x0, e.x1]),
    [[1, 260, 500]],
  );
  assert.equal(edges([l[1], l[0]], screen).find(e => e.id === 1).x0, 100, 'in front it has all of it');
  assert.deepEqual(
    edges([l[0], node(3, 90, 100, 510, 260)], screen).map(e => e.id),
    [3],
  );
});
test('where the canvas cuts a node off, they keep room for a tail', () => {
  const area = { x0: 100, y0: 0, x1: 900, y1: 600 },
    [a, b] = edges(
      [
        { id: 1, x0: 0, y0: 100, x1: 400, y1: 200 },
        { id: 2, x0: 500, y0: 100, x1: 700, y1: 200 },
      ],
      area,
    );
  assert.ok(a.pad[0] > 0);
  assert.deepEqual([a.pad[1], ...b.pad], [0, 0, 0]);
});
test('in app mode nobody has a place in front of the finished pictures', () => {
  const area = { x0: 0, y0: 0, x1: 1200, y1: 800 },
    clear = (l, row) => l.every(([a, b]) => b <= row.x0 || a >= row.x1);
  const middle = { x0: 400, x1: 800, y0: 700, y1: 780 },
    left = { x0: 60, x1: 700, y0: 700, y1: 780 };
  assert.ok(beside(middle, area).every(Boolean));
  assert.ok(clear(beside(middle, area), middle));
  assert.equal(beside(left, area)[0], null);
  assert.ok(clear([beside(left, area)[1]], left));
  assert.equal(beside({ ...middle, x0: 50, x1: 1150 }, area), null);
});
test('the boxes of nodes follow the zoom', () => {
  const ds = { scale: 0.5, offset: [100, 0] },
    n = { id: 7, pos: [100, 200], size: [300, 100] };
  assert.deepEqual(onScreen(n, ds, 10, 20), node(7, 110, 105, 260, 170));
  assert.deepEqual(onScreen({ ...n, title_mode: 1 }, ds, 10, 20), node(7, 110, 120, 260, 170), 'without a title');
  const shut = onScreen({ ...n, flags: { collapsed: true }, _collapsed_width: 120 }, ds, 10, 20);
  assert.deepEqual([shut.y0, shut.y1, shut.x1], [105, 120, 170]);
});
test('they know where a painted node has something to press', () => {
  const n = {
      id: 1,
      size: [300, 200],
      widgets: [{ y: 40 }, { y: 80, computedHeight: 50 }, { y: 190, hidden: true }],
    },
    r = node(1, 0, 70, 300, 300);
  assert.deepEqual(pressed(n, r, 1), { x0: 0, y0: 140, x1: 300, y1: 230 });
  assert.equal(pressed({ ...n, widgets: [] }, r, 1), null);
  assert.equal(pressed({ ...n, flags: { collapsed: true } }, r, 1), null);
});
test('work inside a subgraph is seen at its node from outside', () => {
  const graph = l => ({ getNodeById: id => l.find(n => n.id === id) }),
    deep = { id: 9 },
    mid = { id: 5, subgraph: graph([deep]) },
    top = { id: 12, subgraph: graph([mid]) },
    root = graph([top]);
  assert.equal(seenAs('12:5:9', root, root), top);
  assert.equal(seenAs('12:5:9', root, top.subgraph), mid);
  assert.equal(seenAs('12:5:9', root, mid.subgraph), deep);
  assert.equal(seenAs('3', root, root), null);
  assert.equal(seenAs('12', root, graph([])), null, 'somewhere else is open');
});

function listen(t) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const api = new EventTarget(),
    said = [];
  let now = 100000;
  const s = createSignals({
    api,
    now: () => now,
    onState: x => said.push(x),
    onNode: id => said.push(`at ${id}`),
    onDone: cheer => said.push(cheer ? 'party' : 'done'),
    onFailed: id => said.push(`failed ${id}`),
  });
  return {
    s,
    send: (type, detail) => api.dispatchEvent(new CustomEvent(type, { detail })),
    pass: ms => ((now += ms), t.mock.timers.tick(ms)),
    said: () => said.splice(0),
  };
}
test('a run: they think, work where it counts its steps, and are happy at the end', t => {
  const { send, pass, said } = listen(t);
  send('execution_start', { prompt_id: 'a' });
  send('executing', { node: '4', prompt_id: 'a' });
  assert.deepEqual(said(), []);
  pass(800);
  assert.deepEqual(said(), ['thinking']);
  pass(800);
  assert.deepEqual(said(), ['at 4']);
  send('executing', '5'); // as it is told in ComfyUI's own page
  send('progress', { value: 1, max: 20, prompt_id: 'a' });
  assert.deepEqual(said(), ['tool']);
  pass(3000);
  send('execution_success', { prompt_id: 'a' });
  assert.deepEqual(said(), ['at 5', 'idle', 'party']);
});
test('a run that had nothing to compute is no news', t => {
  const { send, pass, said } = listen(t);
  send('execution_start', { prompt_id: 'a' });
  pass(200);
  send('execution_success', { prompt_id: 'a' });
  pass(5000);
  assert.deepEqual(said(), []);
});
test('with more in the queue there is one party, at the end', t => {
  const { send, pass, said } = listen(t);
  for (const left of [2, 1]) {
    send('status', { exec_info: { queue_remaining: left } });
    send('execution_start', { prompt_id: `${left}` });
    pass(4000);
    send('execution_success', { prompt_id: `${left}` });
  }
  assert.deepEqual(
    said().filter(x => /done|party/.test(x)),
    ['done', 'party'],
  );
});
test('a failed run says where, a stopped one nothing, and nobody works on after that', t => {
  const { s, send, pass, said } = listen(t);
  send('execution_start', { prompt_id: 'a' });
  pass(1000);
  send('execution_error', { node_id: '12:5' });
  assert.deepEqual(said(), ['thinking', 'idle', 'failed 12:5']);
  send('execution_start', { prompt_id: 'b' });
  pass(1000);
  send('execution_interrupted');
  assert.deepEqual(said(), ['thinking', 'idle']);
  send('execution_start', { prompt_id: 'c' });
  pass(1000);
  send('status', { exec_info: { queue_remaining: 0 } });
  assert.deepEqual(said(), ['thinking', 'idle'], 'the end got lost');
  s.stop();
  send('execution_start', { prompt_id: 'd' });
  pass(5000);
  assert.deepEqual(said(), []);
});

function server() {
  const files = new Map();
  return {
    files,
    async fetchApi(url, { method = 'GET', body } = {}) {
      if (url.startsWith('/userdata?dir=pixel-mascots'))
        return Response.json([...files.keys()].map(k => k.replace('pixel-mascots/', '')));
      const name = decodeURIComponent(url.replace('/userdata/', ''));
      assert.match(url, /^\/userdata\/pixel-mascots%2F[^/]+$/, 'the slash has to be written as %2F, or ComfyUI finds nothing');
      if (method === 'POST') return (files.set(name, body), Response.json(name));
      if (method === 'DELETE') return (files.delete(name), new Response(null, { status: 204 }));
      return files.has(name) ? new Response(files.get(name)) : new Response(null, { status: 404 });
    },
  };
}
function shop(save) {
  let link = null;
  return {
    save,
    settings: { size: 'small' },
    got: [],
    receive(kind, x) {
      this.got.push(kind);
      if (kind === 'save') this.save = { coins: Math.max(this.save.coins, x.coins) };
      else this.settings = x;
    },
    keep() {},
    link: l => (link = l),
    change(x) {
      this.save = x;
      link.write('save', x);
    },
  };
}
test('progress is kept in ComfyUI, and what another browser earned is not lost', async () => {
  globalThis.document = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const api = server(),
    a = shop({ coins: 5 }),
    b = shop({ coins: 0 }),
    now = () => JSON.parse(api.files.get('pixel-mascots/save.json')).coins;
  const off = await createKeep(api).link(a);
  await tick();
  assert.equal(now(), 5);
  await createKeep(api).link(b);
  assert.equal(b.save.coins, 5);
  b.change({ coins: 9 });
  await tick();
  a.change({ coins: 6 });
  await tick();
  assert.equal(now(), 9);
  assert.equal(a.save.coins, 9);
  off();
  delete globalThis.document;
});
test('a broken file does no harm, and only mascots are listed as mascots', async () => {
  globalThis.document = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const api = server(),
    a = shop({ coins: 5 });
  api.files.set('pixel-mascots/save.json', '{"coins":');
  const keep = createKeep(api);
  await keep.link(a);
  await tick();
  assert.deepEqual(JSON.parse(api.files.get('pixel-mascots/save.json')), { coins: 5 });
  await keep.files.put('morel.mascot', new Uint8Array([1, 2]));
  assert.deepEqual(await keep.files.names(), ['morel.mascot']);
  assert.deepEqual([...(await keep.files.get('morel.mascot'))], [1, 2]);
  await keep.files.del('morel.mascot');
  assert.deepEqual(await keep.files.names(), []);
  await assert.rejects(keep.files.get('morel.mascot'));
  delete globalThis.document;
});

test('everything that is said differently here is there in every language', () => {
  assert.deepEqual(Object.keys(others).sort(), Object.keys(LANGS).sort());
  for (const [id, l] of Object.entries(others)) {
    assert.deepEqual(Object.keys(l.words).sort(), Object.keys(MINE).sort(), id);
    assert.deepEqual(Object.keys(l.texts), [RUNS], id);
    for (const x of [...Object.values(l.words), l.texts[RUNS]]) assert.ok(x.trim(), id);
  }
});
test('ComfyUI has the names of every setting and command in its own languages', () => {
  const entry = read('comfyui/src/entry.js'),
    ids = [...entry.matchAll(/id: `\$\{NAME\}\.(\w+)`/g)].map(m => `PixelMascots_${m[1]}`).sort();
  assert.equal(ids.length, 6);
  for (const l of ['zh', 'ja', 'es', 'fr', 'ru', 'pt-BR']) {
    const [settings, commands] = ['settings', 'commands'].map(f => JSON.parse(read(`comfyui/locales/${l}/${f}.json`)));
    assert.deepEqual([...Object.keys(settings), ...Object.keys(commands)].sort(), ids, l);
  }
});
test('every place has a spot on the map in the settings', () => {
  const css = read('comfyui/src/style.css') + read('plugin/src/style.css'),
    list = [...read('comfyui/src/places.js').matchAll(/\{ id: '(\w+)'/g)].map(m => m[1]);
  assert.deepEqual(list, ['nodes', 'floor', 'minimap', 'ceiling']);
  for (const id of list) {
    assert.ok(MINE[`place_${id}`] && MINE[`map_${id}`], id);
    assert.ok(css.includes(`.pxm-at-${id}`), id);
  }
});
test('ComfyUI loads one small file, and the rest only when it is wanted', () => {
  assert.deepEqual(Object.keys(made), ['pixel-mascots.js', 'lib/mascots.mjs'], 'ComfyUI loads every .js by itself');
  const small = made['pixel-mascots.js'];
  assert.ok(small.length < 20000, `${small.length}`);
  assert.match(small, /from "\.\.\/\.\.\/scripts\/app\.js"/);
  assert.match(small, /import\("\.\/lib\/mascots\.mjs"\)/);
});
test('the Comfy Registry can read what it is given', () => {
  for (const [name, text] of Object.entries(made)) {
    assert.doesNotMatch(text, /\beval\(|new Function\(/, name);
    assert.ok(text.split('\n').length > text.length / 400, `${name} is not squeezed`);
  }
  const toml = read('comfyui/pyproject.toml');
  assert.match(toml, /^includes = \["web"\]$/m);
  assert.match(toml, /^Icon = .*comfyui\/art\/icon\.png"$/m);
  assert.match(toml, /^Banner = .*comfyui\/art\/banner\.png"$/m);
  const out = read('comfyui/.comfyignore').split('\n');
  for (const x of ['art/', 'build.mjs', 'mirror.sh', 'src/']) assert.ok(out.includes(x), `${x} stays out of the package`);
  assert.match(read('comfyui/__init__.py'), /WEB_DIRECTORY = "\.\/web"/);
});
