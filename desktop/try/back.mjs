/* Stops the window the mascots live in, in three ways, and looks whether it comes back by itself with all of them:
     node desktop/try/back.mjs "…/Pixel Mascots.exe"
   Only processes of the app it has started are touched, found by the folder it keeps its things in. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const exe = path.resolve(process.argv[2]);
const { data, ps, tell, launch, connect } = begin({ exe, port: 9345, own: { music: false, photos: false }, more: ['-Quiet'] });
const app = launch();
let left = false;
app.on('exit', () => (left = true));
/* the numbers of its processes of this kind */
const those = kind => {
  const win = process.platform === 'win32',
    l = win
      ? JSON.parse(
          execFileSync(
            'powershell',
            [
              '-NoProfile',
              '-Command',
              'ConvertTo-Json @(Get-CimInstance Win32_Process | Where-Object CommandLine | Select-Object ProcessId, CommandLine)',
            ],
            { maxBuffer: 1e8 },
          ).toString(),
        ).map(p => [p.ProcessId, p.CommandLine])
      : execFileSync('ps', ['-axww', '-o', 'pid=,args='], { maxBuffer: 1e8 })
          .toString()
          .split('\n')
          .map(s => s.trim().split(/ (.*)/));
  return l
    .filter(([, s]) => s?.includes(`--type=${kind}`) && s.includes(path.basename(path.dirname(data))))
    .map(([id]) => Number(id));
};
/* under Wayland the first process only starts the one that stays, see `moves` in main.js */
const ended = () => left && !those('').length;
const pets = page =>
  page.run(() => window.pixelMascots?.store.world?.pets.filter(p => !p.gone && p.root.isConnected).map(p => p.id) || []);
let page = await connect();
try {
  await until(async () => (await pets(page)).length, 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    for (const id of ['bruno', 'rollo']) store.choose(id);
    store.set({ unlocked: true });
    store.set({ pets: ['bruno', 'rollo'] });
    store.show(null);
  });
  await wait(3000); // it is written down
  const back = async (what, stop, ms) => {
    await page.run(() => (window.before = true));
    const from = Date.now();
    await stop();
    const ok = await until(async () => {
      if (ended()) throw new Error('the app has ended');
      const next = await connect();
      if (!(await next.run(() => !window.before)) || (await pets(next)).length < 2) return next.close();
      page = next;
      return true;
    }, ms);
    check(what, !!ok && !ended(), Math.round((Date.now() - from) / 100) / 10);
    check('and it answers', (await pets(page)).join() === 'bruno,rollo');
    await wait(4000);
  };
  await back('its process ends, and it is back', () => those('renderer').forEach(id => process.kill(id, 'SIGKILL')), 30000);
  /* the graphics start again by themselves. Whether a new window is needed for that is up to the app */
  const gpu = those('gpu-process');
  gpu.forEach(id => process.kill(id, 'SIGKILL'));
  await wait(10000);
  page = await connect();
  check(
    'its graphics end, and they are drawn again',
    gpu.length && !ended() && (await pets(page)).length === 2 && those('gpu-process').length,
    gpu.length,
  );
  await back(
    'it hangs, and it is back',
    () =>
      void page
        .run(() => {
          for (;;);
        })
        .catch(() => {}),
    90000,
  );
  const log = fs.readFileSync(path.join(data, 'mascots/log.txt'), 'utf8');
  check('it is written down', log.split('\n').length > 3);
  console.log(log);
} catch (e) {
  check('to the end', false, String(e?.stack || e));
}
app.kill();
/* the one that stays there isn't ours to stop by name: it is known by the folder it was given */
if (left && process.platform === 'linux')
  for (const id of fs.readdirSync('/proc').filter(x => Number(x) && Number(x) !== process.pid))
    try {
      if (fs.readFileSync(`/proc/${id}/environ`, 'utf8').includes(`PIXEL_MASCOTS_DATA=${data}\0`)) process.kill(Number(id));
    } catch {
      // gone by now
    }
await tell('quit').catch(() => {});
ps.kill();
process.exit(failed.length ? 1 : 0);
