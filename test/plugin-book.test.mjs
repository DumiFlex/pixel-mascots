/* The book of moments in DeepSeek Harness: what its server keeps, for whom, and what the page asks of it */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { journal } from '../desktop/main/journal.js';
import { cleanSettings } from '../player/rules.js';
import { ROUTE, handler, serve } from '../plugin/book.js';
import { bridge } from '../plugin/src/book.js';

const PNG = 'data:image/png;base64,iVBORw0KGgo=',
  id = n => n.toString(16).padStart(12, '0');
const moment = n => ({
  id: id(n),
  at: Date.now() - 1000 + n,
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
const folder = t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'plugin-book-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};
/* a server with the book, and a page on it */
async function host(t, dir = folder(t)) {
  const h = handler(() => dir),
    server = http.createServer((req, res) => h(req, res));
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;
  globalThis.document = { baseURI: `${base}/` };
  t.after(() => delete globalThis.document);
  const ask = (to = '', init = {}) => fetch(base + ROUTE + to, { ...init, headers: { 'x-pixel-mascots': '1', ...init.headers } });
  return { dir, ask, page: bridge(ROUTE.slice(1)), post: x => ask('', { method: 'POST', body: JSON.stringify(x) }) };
}

test('what the page keeps is there the next time, with its pictures', async t => {
  const { dir, page } = await host(t);
  assert.deepEqual(await page.book(), { moments: [], days: {} });
  assert.equal(await page.store(moment(1)), true);
  assert.equal(await page.store(moment(1)), false, 'the same one twice');
  assert.equal(await page.store({ ...moment(2), cuts: ['https://example.com/a.png'] }), false);
  await page.store(moment(3));
  /* nobody waits for these, and the book that is asked for next has them all */
  page.say('book', 'change', id(1), { as: 'postcard' });
  page.say('book', 'day', '2026-12-26', { note: 'A good day' });
  page.say('book', 'remove', id(3));
  const { moments, days } = await page.book();
  assert.deepEqual(
    moments.map(m => [m.id, m.as]),
    [[id(1), 'postcard']],
  );
  assert.equal(days['2026-12-26'].note, 'A good day');
  assert.deepEqual((await page.film(id(1))).cuts, [PNG]);
  await assert.rejects(page.film(id(3)));
  assert.equal(journal(dir).all().moments.length, 1);
});

test('nobody but our own page gets at the book, and only with what it knows', async t => {
  const { ask, post } = await host(t);
  assert.equal((await ask('', { headers: { 'x-pixel-mascots': '0' } })).status, 403);
  assert.equal((await ask('', { method: 'PUT', body: '[]' })).status, 405);
  assert.equal((await ask(`/${id(1)}`, { method: 'POST', body: '[]' })).status, 405);
  assert.equal((await ask('', { method: 'POST', body: 'no' })).status, 400);
  for (const x of [
    null,
    7,
    [],
    {},
    ['all'],
    ['film', id(1)],
    ['constructor', id(1)],
    ['add'],
    ['add', []],
    ['change', id(1)],
    ['remove', {}],
  ])
    assert.equal((await post(x)).status, 400, JSON.stringify(x));
  for (const p of ['/..%2f..%2fsettings', '/x']) assert.equal((await ask(p)).status, 404, p);
  assert.deepEqual(await (await ask()).json(), { moments: [], days: {} });
});

test('its place is only for who is signed in to DSH', async () => {
  const routes = [];
  serve({ effect: f => f(), get: () => undefined, webServer: { register: r => routes.push(r) } });
  assert.deepEqual(
    routes.map(r => [r.kind, r.path, r.auth]),
    [
      ['exact', ROUTE, 'required'],
      ['prefix', ROUTE, 'required'],
    ],
  );
  let status = 0;
  const res = { writeHead: s => (status = s), end() {} };
  await routes[0].handler({ method: 'GET', url: ROUTE, headers: { 'x-pixel-mascots': '1' } }, res);
  assert.equal(status, 503, 'nobody to ask');
  await routes[0].handler({ method: 'GET', url: ROUTE, headers: { 'x-pixel-mascots': '1' } }, res, {
    principal: { kind: 'guest' },
  });
  assert.equal(status, 403);
});

test('two programs on one book see what the other one did', t => {
  const dir = folder(t),
    a = journal(dir),
    b = journal(dir);
  a.add(moment(1));
  assert.equal(b.all().moments.length, 1);
  b.add(moment(2));
  a.add(moment(3));
  a.day('2026-12-26', { note: 'one' });
  b.day('2026-12-27', { note: 'two' });
  for (const x of [a, b]) {
    assert.deepEqual(
      x.all().moments.map(m => m.id),
      [id(1), id(2), id(3)],
    );
    assert.deepEqual(Object.keys(x.all().days).sort(), ['2026-12-26', '2026-12-27']);
  }
});

test('they take pictures from the start, and ask about them only when you want that', () => {
  const rules = { ids: ['a'], places: ['box'] },
    s = cleanSettings({}, rules);
  assert.deepEqual([s.photos, s.keeping], [true, 'wait']);
  assert.deepEqual(
    [cleanSettings({ photos: false }, rules).photos, cleanSettings({ askMe: true }, rules).keeping],
    [false, 'ask'],
  );
  assert.equal(cleanSettings({ askMe: true, keeping: 'keep' }, rules).keeping, 'keep');
});
