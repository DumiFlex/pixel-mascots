/* Looks whether a running website answers as it should: node site/server/try.mjs https://mascots.dumiflex.dev */
import assert from 'node:assert/strict';
import { get } from 'node:http';
import { get as gets } from 'node:https';
import { brotliDecompressSync } from 'node:zlib';

const at = process.argv[2].replace(/\/$/, ''),
  ask = path => fetch(at + path),
  head = async (path, name) => (await ask(path)).headers.get(name) || '';

assert.match(await (await ask('/')).text(), /Pixel mascots/);
assert.equal(await (await ask('/health')).text(), 'ok', 'the relay');
assert.match(await head('/salty.html', 'content-type'), /text\/html/);
assert.equal(await head('/salty.html', 'cache-control'), 'no-cache');
assert.match(await head('/dist/pixel-mascots.mjs', 'content-type'), /javascript/);
assert.equal(await head('/dist/pixel-mascots.mjs', 'access-control-allow-origin'), '*');
assert.match(await head('/site/fonts/jersey-10.woff2', 'content-type'), /woff2/);
assert.match(await head('/site/top.css?v=1', 'cache-control'), /max-age/);
assert.equal((await ask('/nobody.html')).status, 404);

/* The squeezed files, for those who can read them. fetch() says what it reads by itself, so this asks plainly */
const plain = (path, headers) =>
    new Promise((ok, no) =>
      (at.startsWith('https') ? gets : get)(at + path, { headers }, r => {
        const parts = [];
        r.on('data', b => parts.push(b)).on('end', () => ok({ type: r.headers, body: Buffer.concat(parts) }));
      }).on('error', no),
    ),
  player = '/dist/pixel-mascots.mjs';
const whole = await plain(player, { 'accept-encoding': 'identity' });
assert.ok(!whole.type['content-encoding'], 'whoever wants it as it is gets it like that');
for (const headers of [{ 'accept-encoding': 'gzip, deflate, br, zstd', 'sec-fetch-dest': 'script' }, ...(at.startsWith('https') ? [] : [{ 'sec-fetch-dest': 'script' }])]) {
  const { type, body } = await plain(player, headers);
  assert.equal(type['content-encoding'], 'br', JSON.stringify(headers));
  assert.match(type['content-type'], /javascript/);
  assert.equal(type['cache-control'], 'no-cache');
  assert.equal(type['access-control-allow-origin'], '*');
  assert.ok(body.length < whole.body.length * 0.32, `${body.length} bytes: something on the way squeezed it again, and worse`);
  assert.ok(brotliDecompressSync(body).equals(whole.body));
}
assert.ok(!(await plain(player, {})).type['content-encoding'], 'who says nothing gets it as it is');
assert.equal((await ask('/dist/pixel-mascots.mjs.br')).status, 404);

/* the relay takes a line, and hangs up on somebody who says nonsense */
const code = await new Promise((ok, no) => {
  const ws = new WebSocket(at.replace(/^http/, 'ws') + '/v1');
  ws.onopen = () => ws.send('nonsense');
  ws.onclose = e => ok(e.code);
  setTimeout(() => no(new Error('no answer from the relay')), 8000).unref();
});
assert.equal(code, 4003);
console.log('The website and the relay answer.');
process.exit(0);
