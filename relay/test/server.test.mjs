/* The line itself, with real connections. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import WebSocket from 'ws';
import { addressOf, createRelay } from '../src/server.js';

async function relay(t, o) {
  const r = createRelay(o),
    port = await r.listen(0, '127.0.0.1');
  t.after(() => r.stop());
  return { r, port, dial: (path = '/v1', how) => new WebSocket(`ws://127.0.0.1:${port}${path}`, how) };
}
async function hello(ws, friends = []) {
  if (ws.readyState !== ws.OPEN) await once(ws, 'open');
  ws.send(JSON.stringify({ is: 'hello', secret: randomBytes(32).toString('base64url'), me: { pack: 'gus' }, friends }));
  return JSON.parse((await once(ws, 'message'))[0]);
}
const closed = async ws => (await once(ws, 'close'))[0];

test('says hello, hears of a friend, and notices when one is gone', async t => {
  const { r, port, dial } = await relay(t),
    a = dial(),
    b = dial(),
    A = await hello(a),
    B = await hello(b, [A.code]);
  assert.equal(await (await fetch(`http://127.0.0.1:${port}/health`)).text(), 'ok');
  assert.equal((await fetch(`http://127.0.0.1:${port}/`)).status, 404);
  const there = once(a, 'message');
  a.send('{"is":"there"}');
  assert.deepEqual(JSON.parse((await there)[0]), { is: 'there' });
  const here = once(b, 'message');
  a.send(JSON.stringify({ is: 'friends', friends: [B.code] }));
  assert.equal(JSON.parse((await here)[0]).code, A.code);
  const gone = once(b, 'message');
  a.terminate();
  assert.deepEqual(JSON.parse((await gone)[0]), { is: 'gone', code: A.code });
  assert.equal(r.rooms.count.people, 1);
});

test('whoever says nothing, nonsense, too much or something too long is hung up on', async t => {
  const { dial } = await relay(t, { limits: { hello: 80, burst: 5, rate: 0, much: 2, size: 300 } });
  assert.equal(await closed(dial()), 4001);
  const x = dial();
  await once(x, 'open');
  x.send('{');
  assert.equal(await closed(x), 4003);
  const y = dial();
  await hello(y);
  for (let i = 0; i < 9; i++) y.send('{"is":"leave"}');
  assert.equal(await closed(y), 4002);
  const z = dial();
  await hello(z);
  z.send('x'.repeat(400));
  assert.equal(await closed(z), 1009);
});

test('a little too much is only dropped', async t => {
  const { dial } = await relay(t, { limits: { burst: 5, rate: 100 } }),
    a = dial();
  await hello(a);
  for (let i = 0; i < 12; i++) a.send('{"is":"leave"}');
  await new Promise(ok => setTimeout(ok, 200));
  const there = once(a, 'message');
  a.send('{"is":"there"}');
  assert.deepEqual(JSON.parse((await there)[0]), { is: 'there' });
});

test('only so many from one address, and nobody can make theirs up', async t => {
  const { dial } = await relay(t, { proxies: 1, limits: { address: 1 } }),
    from = s => ({ headers: { 'x-forwarded-for': s } });
  const a = dial('/v1', from('1.1.1.1'));
  await hello(a);
  const b = dial('/v1', from('9.9.9.9, 1.1.1.1')),
    [e] = await once(b, 'error');
  assert.match(e.message, /429/);
  await hello(dial('/v1', from('2.2.2.2')));
  const [w] = await once(dial('/else'), 'error');
  assert.match(w.message, /404/);
  const req = { headers: { 'x-forwarded-for': '9.9.9.9' }, socket: { remoteAddress: '3.3.3.3' } };
  assert.equal(addressOf(req, 0), '3.3.3.3');
});

test('a line that no longer answers is cut', async t => {
  const { r, dial } = await relay(t, { limits: { beat: 60 } }),
    a = dial('/v1', { autoPong: false });
  await hello(a);
  await closed(a);
  for (let i = 0; i < 50 && r.rooms.count.people; i++) await new Promise(ok => setTimeout(ok, 10));
  assert.equal(r.rooms.count.people, 0);
});
