import koffi from 'koffi';
import path from 'node:path';
import { begin, until, wait } from './kit.mjs';
const g = koffi.load('/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics'),
  count = g.func('uint32_t CGEventSourceCounterForEventType(int32_t source, uint32_t type)'),
  state = g.func('bool CGEventSourceButtonState(int32_t source, uint32_t button)');
const exe = path.resolve(process.argv[2]),
  { ps, tell, launch, connect } = begin({ exe, port: 9341, own: { music: false, move: true, photos: false }, more: ['-Quiet'] });
const now = () => JSON.stringify({ c0: count(0, 1), c1: count(1, 1), s0: state(0, 0), s1: state(1, 0) });
await tell('new near 300 200');
await wait(1500);
await tell('mouse 400 320');
await wait(300);
console.log('P plain before', now(), await tell('ask'));
await tell('down');
console.log('P plain down', now());
await wait(60);
await tell('up');
await wait(200);
console.log('P plain after', now(), await tell('ask'));
const app = launch(),
  page = await connect();
await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
await page.run(() => {
  const { store } = pixelMascots;
  store.choose('gus');
  store.set({ unlocked: true });
  store.set({ pets: ['bruno'], surprises: 'never', things: 0, wander: 'none' });
  store.show(null);
  window.heard = [];
  const say = desktop.say;
  for (const k of ['pointermove', 'pointerdown', 'pointerup'])
    addEventListener(k, e => heard.push([k, e.isTrusted, e.clientX, e.clientY, e.target.className || e.target.tagName]), true);
  desktop.on('pressed', p => heard.push(['pressed', p.x, p.y]));
});
await wait(8000);
const look = async w => console.log('P', w, now(), JSON.parse(await tell('ask')).clicks, JSON.stringify(await page.run(() => heard.splice(0).slice(-12))), await page.run(() => pixelMascots.quick.open));
await page.run(() => pixelMascots.store.pet('bruno').more.click());
const [l, t, r] = await page.run(() => { const r = document.querySelector('.pxm-quick').getBoundingClientRect(); return [r.left, r.top, r.right]; });
await tell(`at near ${Math.round(l - 310)} ${Math.round(t)}`);
await wait(500);
const at = async (x, y) => (await tell(`mouse ${Math.round(x)} ${Math.round(y)}`), await wait(250)),
  click = async () => (await tell('down'), await wait(60), await tell('up'), await wait(300));
console.log('P card', l, t, r, await page.run(() => [innerWidth, innerHeight, devicePixelRatio]));
for (const again of [1, 2]) {
  if (!(await page.run(() => pixelMascots.quick.open))) await page.run(() => pixelMascots.store.pet('bruno').more.click());
  await wait(300);
  if (again === 2) { await at((l + r) / 2, t + 8); await look('on card'); await click(); await look('card pressed'); }
  await at(l - 40, t + 90);
  await look('beside');
  await click();
  await look('beside pressed');
  if (again === 1) await tell(`shot ${process.argv[3]}/probe.png`);
}
app.kill();
await tell('quit').catch(() => {});
ps.kill();
process.exit();
