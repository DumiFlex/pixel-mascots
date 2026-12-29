/* Tries what they do when something happens on a stream, in the built app. It plays Streamer.bot itself, on a port of its own:
     node desktop/try/cheers.mjs "…/Pixel Mascots.exe" pictures
   It opens no windows but its own, makes no sound and never touches the real pointer. */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p)),
  PASSWORD = 'only for this try';
fs.mkdirSync(out, { recursive: true });

/* ---- a small Streamer.bot: says hello, wants the password, and then tells what we want ---- */
const lines = new Set();
let asked = null;
const sha = x => createHash('sha256').update(x).digest('base64'),
  salt = 'c2FsdA==',
  challenge = 'Y2hhbGxlbmdl';
const packed = x => {
  const b = Buffer.from(JSON.stringify(x)),
    head = b.length < 126 ? [0x81, b.length] : [0x81, 126, b.length >> 8, b.length & 255];
  return Buffer.concat([Buffer.from(head), b]);
};
const server = http.createServer();
server.on('upgrade', (q, s) => {
  s.write(
    `HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash('sha1')
      .update(`${q.headers['sec-websocket-key']}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
      .digest('base64')}\r\n\r\n`,
  );
  s.write(packed({ request: 'Hello', authentication: { salt, challenge } }));
  let left = Buffer.alloc(0);
  s.on('data', d => {
    left = Buffer.concat([left, d]);
    while (left.length > 5) {
      let n = left[1] & 127,
        at = 2;
      if (n === 126) {
        n = left.readUInt16BE(2);
        at = 4;
      }
      if (left.length < at + 4 + n) return;
      const mask = left.subarray(at, at + 4),
        text = Buffer.from(left.subarray(at + 4, at + 4 + n).map((c, i) => c ^ mask[i % 4])),
        op = left[0] & 15;
      left = left.subarray(at + 4 + n);
      if (op === 8) return s.end(Buffer.from([0x88, 0])); // goodbye, as every server answers it
      if (op !== 1) continue;
      const m = JSON.parse(text.toString());
      if (m.request === 'Authenticate') {
        const ok = m.authentication === sha(sha(PASSWORD + salt) + challenge);
        s.write(packed({ id: m.id, status: ok ? 'ok' : 'error' }));
      } else if (m.request === 'Subscribe') {
        asked = m.events;
        lines.add(s);
        s.write(packed({ id: m.id, status: 'ok' }));
      }
    }
  });
  s.on('close', () => lines.delete(s));
  s.on('error', () => lines.delete(s));
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const { port } = server.address(),
  happens = (source, type, data) => lines.forEach(s => s.write(packed({ event: { source, type }, data })));

const { data, ps, tell, launch, connect } = begin({
  exe,
  port: 9343,
  own: { music: false, move: true, photos: false },
  more: ['-Quiet'],
});
const app = launch(),
  file = f => path.join(data, 'mascots', f);
try {
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('gus');
    store.set({ unlocked: true });
    store.set({ pets: ['bruno', 'gus', 'moby'], surprises: 'never', things: 0, wander: 'little' });
  });
  const say = (what, x) => page.run((what, x) => desktop.say('stream', what, x), what, x),
    ears = () => page.run(() => window.pixelMascots.own?.().ears),
    shot = async (p, n) => {
      if (p !== page) await p.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 40, g: 70, b: 60, a: 255 } });
      const x = await p.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(out, `cheers-${n}.png`), x.result.data, 'base64');
    };
  const cheers = JSON.parse(fs.readFileSync(file('app.json'), 'utf8')).stream?.cheers;
  check('nobody listens from the start', !cheers?.on && !lines.size);
  await say('password', PASSWORD);
  await say('set', {
    on: true,
    who: ['bruno', 'moby'],
    shape: 'whole',
    sizes: { whole: [960, 540] },
    cheers: { ...cheers, on: true, bot: true, port },
  });
  const live = await connect('stream');
  await until(() => live.run(() => window.pixelStream?.store.world?.pets.length === 2), 20000);
  check('Streamer.bot is found, and the password is right', !!(await until(async () => lines.size === 1, 15000)));
  check('it is asked for what we know', !!asked?.Twitch?.includes('Raid') && !!asked?.YouTube);
  check('the settings know it', !!(await until(async () => (await ears())?.bot === 'on', 5000)), await ears());
  const kept = fs.existsSync(file('stream-keys.json')) ? fs.readFileSync(file('stream-keys.json'), 'utf8') : '';
  check(
    'the password is not in a file',
    !kept.includes(PASSWORD) && !fs.readFileSync(file('app.json'), 'utf8').includes(PASSWORD),
  );

  const busy = () => live.run(() => pixelStream.cheers.busy?.what || ''),
    free = async () => until(async () => !(await busy()), 25000),
    seen = () => live.run(() => !document.querySelector('#cheers').hidden);
  await wait(2500);
  happens('Twitch', 'Follow', { user: { name: 'Ann' } });
  check('somebody follows: a small one', !!(await until(seen, 4000)), await busy());
  await wait(1500);
  await shot(live, '1-follow');
  await free();
  happens('Twitch', 'ReSub', { user: { name: 'NightOwl_77' }, cumulativeMonths: 14, sub_tier: '1000' });
  check('14 months: a big act', !!(await until(async () => (await busy()) === 'sub' && (await seen()), 4000)));
  check('the one in it isn’t there twice', !!(await until(() => live.run(() => !!document.querySelector('.elsewhere')), 2000)));
  await wait(3500);
  await shot(live, '2-act');
  await free();
  check('and is back afterwards', await live.run(() => !document.querySelector('.elsewhere') && document.querySelector('#cheers').hidden)); // prettier-ignore
  happens('Twitch', 'ReSub', { user: { name: 'PixelPia' }, cumulativeMonths: 4 });
  check('4 months: a viewer moves in', !!(await until(() => live.run(() => pixelStream.cheers.guests.names.join() === 'PixelPia'), 5000))); // prettier-ignore
  await free();
  await wait(1500);
  await shot(live, '3-moved-in');
  const hops = await live.run(
    () =>
      new Promise(ok => {
        const up = () => [...pixelStream.store.world.littles].some(l => l.lift > 6);
        setTimeout(() => ok(false), 5000);
        const look = () => (up() ? ok(true) : requestAnimationFrame(look));
        look();
      }),
    happens('Twitch', 'ChatMessage', { user: { name: 'PixelPia' }, message: { message: '!jump' } }),
  );
  check('!jump, and it jumps', hops);
  await say('try', { what: 'gift', n: 20, play: 'show' });
  check('Try it plays the show', !!(await until(async () => (await busy()) === 'gift', 4000)));
  await wait(5500);
  await shot(live, '4-show');
  await free();
  happens('Twitch', 'Raid', { from_broadcaster_user_name: 'Kestrel', viewers: 40 });
  check('a raid comes with an airship', !!(await until(() => live.run(() => !!document.querySelector('.ship')), 5000)));
  await wait(4200);
  await shot(live, '5-raid');
  await free();
  check('and leaves a crowd', (await live.run(() => pixelStream.cheers.guests.size)) > 5);

  /* the settings */
  await page.run(() => pixelMascots.store.show('bruno', 'settings'));
  await wait(400);
  await page.run(() => [...document.querySelectorAll('.pxm-top [role=tab]')].at(-1).click());
  await wait(400);
  await page.run(() =>
    [...document.querySelectorAll('.pxm-panel .pxm-field button')].find(b => b.innerText === 'Open …').click(),
  );
  await wait(400);
  await page.run(() => document.querySelector('#pxm-menu-sub').click());
  await wait(1500);
  check('the preview moves', await page.run(async () => {
    const c = document.querySelector('.pxm-preview canvas'), a = c.toDataURL();
    await new Promise(ok => setTimeout(ok, 700));
    return c.toDataURL() !== a;
  })); // prettier-ignore
  await wait(600);
  await shot(page, '6-settings');
  await page.run(() => document.querySelector('#pxm-menu-cheers').click());
  await wait(400);
  const plays = await page.run(async () => {
    const b = [...document.querySelectorAll('.pxm-plays button')].find(b => b.innerText === 'Disco ball');
    b.click();
    await new Promise(ok => setTimeout(ok, 1800));
    return b.getAttribute('aria-pressed') === 'true' && document.querySelector('.pxm-shows b').innerText;
  });
  check('a celebration plays right there when you press it', plays === 'Disco ball', plays);
  await shot(page, '7-celebrations');
  await say('set', { cheers: { ...cheers, on: false, bot: true, port } });
  check('switched off, nobody listens any more', !!(await until(async () => !lines.size, 4000)));
  check('and the viewers go home', !!(await until(() => live.run(() => !pixelStream.cheers.guests.size), 6000)));
  live.close();
  page.close();
} catch (e) {
  console.error(e);
  failed.push(String(e));
}
app.kill();
server.close();
lines.forEach(s => s.destroy());
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
