/* Looks whether a running website answers as it should: node site/server/try.mjs https://mascots.dumiflex.dev */
import assert from 'node:assert/strict';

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
