/* The book of moments in ComfyUI: what is kept in its folder for user files, and what a broken or a second window does to it */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

/* put together as in ComfyUI: the book brings its drawings along */
const { outputFiles } = await build({
  entryPoints: [fileURLToPath(new URL('../comfyui/src/album.js', import.meta.url))],
  bundle: true,
  write: false,
  format: 'esm',
});
const { createAlbumKeep } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);

const PNG = 'data:image/png;base64,iVBORw0KGgo=',
  DAY = 864e5,
  start = Date.now() - 1000,
  id = n => n.toString(16).padStart(12, '0');
const moment = (n, at = start + n) => ({
  id: id(n),
  at,
  kind: 'everyday',
  of: 'idle',
  by: 'gus',
  who: ['gus'],
  name: 'Hello there',
  names: ['Gus'],
  box: [100, 60, 150, 110],
  ground: 110,
  as: 'card',
  cuts: [PNG],
  ms: [60],
  still: 0,
});
/* ComfyUI's folder: every answer takes a moment, as it does there */
function folder() {
  const m = new Map(),
    slow = () => new Promise(r => setTimeout(r, 1));
  return {
    m,
    get: async n => (await slow(), m.has(n) ? new Response(m.get(n)) : null),
    put: async (n, x) => (await slow(), void m.set(n, x)),
    del: async n => void m.delete(n),
    names: async () => [...m.keys()].map(n => n.replace(/^book\/|\.json$/g, '')),
  };
}

test('a picture is kept, changed and thrown away, and a day has its page', async () => {
  const f = folder(),
    keep = createAlbumKeep(f);
  assert.deepEqual((await keep.book()).moments, []);
  assert.equal(await keep.store(moment(1)), true);
  assert.equal(await keep.store(moment(1)), false, 'not twice');
  assert.equal(await keep.store({ ...moment(2), cuts: ['javascript:1'] }), false, 'only pictures');
  assert.deepEqual((await keep.film(id(1))).cuts, [PNG]);
  keep.say('moment', 'change', id(1), { name: 'Another name' });
  keep.say('moment', 'day', '2026-12-29', { note: 'Snow.' });
  await keep.book(); // everything before it is written now
  const { moments, days } = await createAlbumKeep(f).book();
  assert.equal(moments[0].name, 'Another name');
  assert.equal(moments[0].cuts, undefined, 'the list stays small');
  assert.equal(days['2026-12-29'].note, 'Snow.');
  keep.say('moment', 'remove', id(1));
  assert.deepEqual((await keep.book()).moments, []);
  assert.equal(f.m.has(`book/${id(1)}.json`), false);
  await assert.rejects(keep.film(id(1)));
  await assert.rejects(keep.film('../save'));
});
test('half a list is no lost book', async () => {
  const f = folder(),
    keep = createAlbumKeep(f);
  await keep.store(moment(2));
  await keep.store(moment(1));
  f.m.set('book/moments.json', '[{"id":');
  assert.deepEqual(
    (await createAlbumKeep(f).book()).moments.map(m => m.id),
    [id(1), id(2)],
  );
  await keep.store(moment(3));
  assert.equal(JSON.parse(f.m.get('book/moments.json')).length, 3);
});
test('many at once all arrive', async () => {
  const f = folder(),
    keep = createAlbumKeep(f);
  await Promise.all([1, 2, 3, 4, 5].map(n => keep.store(moment(n))));
  assert.equal((await keep.book()).moments.length, 5);
});
test('a picture nobody answered to goes after a week, and what was kept stays', async () => {
  const f = folder(),
    at = Date.now();
  const keep = createAlbumKeep(f, () => at);
  await keep.store({ ...moment(1, at - 8 * DAY), waits: true });
  await keep.store(moment(2, at - 8 * DAY));
  const { moments } = await keep.book();
  assert.deepEqual(
    moments.map(m => m.id),
    [id(2)],
  );
  assert.equal(f.m.has(`book/${id(1)}.json`), false);
});
test('the book layer lets clicks through to ComfyUI', () => {
  const css = readFileSync(new URL('../comfyui/src/style.css', import.meta.url), 'utf8');
  assert.match(css, /\.pxc-window > :not\(\.pxm-over-page\)/);
});
