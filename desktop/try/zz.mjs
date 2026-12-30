import path from 'node:path';
import { begin, until, wait } from './kit.mjs';
const { ps, tell, launch, connect } = begin({ exe: path.resolve(process.argv[2]), port: 9346, own: { music: false, move: true, photos: false }, more: ['-Quiet'] });
const app = launch(), page = await connect();
await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
await page.run(() => {
  const { store } = pixelMascots;
  store.set({ sound: false }); store.choose('gus'); store.set({ unlocked: true });
  store.set({ pets: ['gus', 'bruno'], surprises: 'never', things: 0, wander: 'none' }); store.show(null);
  window.L = [];
  for (const x of ['pointermove', 'pointerdown', 'pointerup', 'pointercancel']) addEventListener(x, e => L.push([Date.now(), x, e.isTrusted, e.clientX | 0, e.clientY | 0, e.buttons, e.target.className || e.target.nodeName]), true);
  desktop.on('pressed', p => L.push([Date.now(), 'PRESSED', p.x, p.y]));
}).catch(e => console.log(String(e)));
await wait(8000);
const dots = () => page.run(() => pixelMascots.store.pet('bruno').more.click()), is = q => page.run(q => !!document.querySelector(q), q),
  spot = q => page.run(q => { const { left, top, right } = document.querySelector(q).getBoundingClientRect(); return [left, top, right].map(Math.round); }, q),
  go = async (x, y) => { await tell(`mouse ${x} ${y}`); await wait(250); },
  click = async () => { await tell('down'); await wait(60); await tell('up'); },
  clicks = async () => JSON.parse(await tell('ask')).clicks,
  open = '.pxm-quick:not(.pxm-going)';
await go(5, 5); await dots();
const [x0, y0, x1] = await spot('.pxm-quick'), right = x1 + 320 < (await page.run(() => innerWidth)), beside = [right ? x1 + 40 : x0 - 40, y0 + 90];
await dots(); await tell(`new near ${right ? x1 + 10 : x0 - 310} ${y0}`);
let bad = 0;
for (let i = 0; i < 40; i++) {
  await go(5, 5); await wait(800);
  await page.run(() => (L.length = 0));
  await dots(); await go(...beside); await wait(i % 2 ? 1500 : 300);
  const [a, b, c] = await spot('.pxm-quick header').catch(() => [0, 0, 0]);
  await go(Math.round((a + c) / 2), b + 6); await click(); await wait(400);
  await go(...beside);
  const had = await clicks(), t = Date.now(); await click();
  const gone = !!(await until(async () => !(await is(open)), 2000)), got = (await clicks()) - had;
  console.log('ROUND', i, gone, got, 'press at', t, 'gone at', Date.now());
  if (!gone || got !== 1) { bad++; for (const l of await page.run(() => L)) console.log('   ', JSON.stringify(l)); }
  if (await is(open)) await dots();
}
console.log('BAD', bad);
app.kill(); await tell('quit').catch(() => {}); ps.kill(); process.exit(0);
