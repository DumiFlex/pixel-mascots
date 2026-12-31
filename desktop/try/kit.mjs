/* What the try-outs share: windows of their own to move about (windows.ps1, on Linux windows.mjs, on a Mac windows.m), the app with an empty memory, and its page */
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { inflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const linux = process.platform === 'linux',
  mac = process.platform === 'darwin';
export const wait = ms => new Promise(ok => setTimeout(ok, ms));
export const until = async (fn, ms = 15000) => {
  for (const t = Date.now(); Date.now() - t < ms; await wait(100)) {
    const x = await fn().catch(() => null);
    if (x) return x;
  }
  return null;
};
/* What of ours is at a place on the screen, '' for nothing: there a press goes to the window behind */
export const ours = (page, spot) =>
  page.run(([x, y]) => {
    const e = document.elementFromPoint(x / devicePixelRatio, y / devicePixelRatio);
    return !e || e === document.documentElement || e === document.body ? '' : String(e.className) || e.tagName;
  }, spot);
/* The first of these places where nobody of ours is, with the pointer on it. Waiting at one of them is no good: whoever comes by stays
   with a pointer that rests beside them, and shows the dots under it */
export const free = async (page, spots, go) => {
  let at = spots[0];
  const found = async () => {
    for (const spot of spots) {
      if (await ours(page, spot)) continue;
      await go(...(at = spot));
      await wait(300);
      const who = await ours(page, spot);
      if (!who) return true;
      console.log('in the way of the press:', who, spot);
    }
    return false;
  };
  await until(found, 20000);
  return at;
};
/* Until nobody listens there any more: an app that was stopped may still hold its port for a while, and the next one would start
   without. In a process of its own, so whoever starts the app needn't wait for it by itself */
const freed = (port, ms = 15000) =>
  execFileSync(process.execPath, [
    '-e',
    `const end = Date.now() + ${ms}, look = () => {
      const s = require('node:net').createServer();
      s.once('error', () => Date.now() < end && setTimeout(look, 200));
      s.listen(${port}, '127.0.0.1', () => s.close());
    };
    look();`,
  ]);
/* the apps started for that port, without the helpers each of them has */
const holding = port =>
  fs.readdirSync('/proc').flatMap(pid => {
    try {
      const said = +pid ? fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8') : '';
      return said.split(/[\0 ]/).includes(`--remote-debugging-port=${port}`) && !said.includes('--type=') ? [+pid] : [];
    } catch {
      return []; // gone by now
    }
  });
export const failed = [];
export const check = (what, ok, more = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${more === '' ? '' : `  ${JSON.stringify(more)}`}`);
  if (!ok) failed.push(what);
};
/* the Mac's helper is put together where it runs */
function built(dir) {
  const to = path.join(dir, 'mascots-try');
  execFileSync('clang', [
    '-fobjc-arc',
    '-w',
    '-framework',
    'Cocoa',
    fileURLToPath(new URL('windows.m', import.meta.url)),
    '-o',
    to,
  ]);
  return to;
}
/* own: what the app is to know when it starts. MASCOTS_CLOSED="0,0,1920x1080": screens it stays away from, for a computer
   where somebody has something else on them (more than one: separated by a space). It never takes the keyboard then either */
export function begin({ exe, port, own, more = [], env = {} }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-')),
    data = path.join(dir, 'data');
  fs.mkdirSync(path.join(data, 'mascots'), { recursive: true });
  const closed = process.env.MASCOTS_CLOSED?.split(' ') || [];
  if (closed.length) env = { ...env, PIXEL_MASCOTS_NO_KEYS: '1' };
  fs.writeFileSync(path.join(data, 'mascots/app.json'), JSON.stringify({ language: 'en', closed, ...own }));
  const ps = linux
    ? spawn('node', [fileURLToPath(new URL('windows.mjs', import.meta.url)), dir], { stdio: 'inherit' })
    : mac
      ? spawn(built(dir), [dir, ...more], { stdio: 'inherit' })
      : spawn(
          'powershell',
          [
            '-NoProfile',
            '-ExecutionPolicy',
            'Bypass',
            '-File',
            fileURLToPath(new URL('windows.ps1', import.meta.url)),
            '-Dir',
            dir,
            ...more,
          ],
          { stdio: 'inherit', windowsHide: closed.length > 0 },
        );
  const tell = async line => {
    fs.writeFileSync(path.join(dir, 'do.tmp'), line);
    fs.renameSync(path.join(dir, 'do.tmp'), path.join(dir, 'do.txt'));
    const f = path.join(dir, 'done.txt');
    if (!(await until(async () => fs.existsSync(f), 30000))) throw new Error(`no answer to: ${line}`);
    const x = fs.readFileSync(f, 'utf8');
    fs.rmSync(f);
    if (x.startsWith('failed')) throw new Error(`${line}: ${x}`);
    return x;
  };
  /* second: beside the one that runs, which it finds there */
  const launch = ({ second } = {}) => {
    if (!second) freed(port);
    const app = spawn(
      exe,
      [...(linux && !process.getuid() ? ['--no-sandbox'] : []), `--remote-debugging-port=${port}`, '--mute-audio'],
      {
        env: {
          ...process.env,
          ...env,
          PIXEL_MASCOTS_DATA: data,
          PIXEL_MASCOTS_LOG: '1',
          PIXEL_MASCOTS_NO_MOUSE: '1',
          ELECTRON_ENABLE_LOGGING: '1',
        },
        stdio: 'inherit',
      },
    );
    /* under Wayland the app starts itself once more and the first one ends, so stopping only that one would leave the other behind */
    const stop = app.kill.bind(app);
    app.kill = signal => {
      if (linux && !second) holding(port).forEach(pid => pid !== app.pid && process.kill(pid, signal));
      return stop(signal);
    };
    return app;
  };
  /* Taken hold of too early, before the app has loaded its page, the line can stay silent for good. A new one answers */
  /* which: 'index' is the page over the desktop, 'stream' and 'frame' are the window for streams */
  async function connect(which = 'index') {
    for (let i = 0; i < 4; i++) {
      const page = await attach(which);
      if (page) return page;
      console.log('the page doesn’t answer, once more');
    }
    throw new Error('the page never came');
  }
  async function attach(which) {
    const target = await until(
      /* one question can stay unanswered for good, and fetch would wait five minutes for it */
      async () =>
        (await (await fetch(`http://127.0.0.1:${port}/json`, { signal: AbortSignal.timeout(5000) })).json()).find(
          t => t.type === 'page' && t.url.endsWith(`/${which}.html`),
        ),
      60000,
    );
    if (!target) throw new Error('the app has no page');
    const ws = new WebSocket(target.webSocketDebuggerUrl),
      waits = new Map();
    let n = 0;
    const open = await Promise.race([
      new Promise(ok => ((ws.onopen = () => ok(true)), (ws.onerror = () => ok(false)))),
      wait(10000),
    ]);
    if (!open) {
      ws.close();
      return null;
    }
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.method === 'Runtime.exceptionThrown') {
        const { text, exception } = m.params.exceptionDetails;
        check('nothing goes wrong on the page', false, exception?.description || text);
      }
      waits.get(m.id)?.(m);
    };
    /* an answer that never comes is a mistake, not a reason to wait for hours */
    const lose = why => {
      for (const ok of waits.values()) ok({ lost: why });
      waits.clear();
    };
    ws.onclose = () => lose('the app closed its page');
    const send = (method, params, ms = 90000) =>
      new Promise((ok, no) => {
        const id = ++n,
          late = setTimeout(() => waits.get(id)?.({ lost: `no answer to ${method}` }), ms);
        waits.set(id, m => {
          clearTimeout(late);
          waits.delete(id);
          if (m.lost) no(new Error(m.lost));
          else ok(m);
        });
        if (ws.readyState !== WebSocket.OPEN) return waits.get(id)({ lost: 'the app closed its page' });
        ws.send(JSON.stringify({ id: n, method, params }));
      });
    /* a question from before the page was there can get lost */
    const there = () => send('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true }, 2000);
    if (!(await until(async () => (await there()).result?.result?.value === 'complete', 10000))) {
      ws.close();
      return null;
    }
    await send('Runtime.enable'); // from here on it says what goes wrong there by itself
    return {
      close: () => ws.close(),
      send,
      run: async (fn, ...args) => {
        const m = await send('Runtime.evaluate', {
          expression: `(${fn})(...${JSON.stringify(args)})`,
          awaitPromise: true,
          returnByValue: true,
        });
        if (m.result?.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails));
        return m.result?.result?.value;
      },
    };
  }
  return { dir, data, ps, tell, launch, connect };
}
/* onto one of the windows, whatever they are doing */
export const climb = (page, id, win) =>
  page.run(
    async (id, win) => {
      const { store, desk } = pixelMascots,
        p = store.pet(id),
        s = store.world.surfaces().find(q => desk.lineOf(q.el)?.win === win);
      if (!s) return false;
      p.go(() => p.jump(s, (s.x0 + s.x1) / 2));
      for (let i = 0; i < 500 && p.key !== s.key; i++) await new Promise(ok => setTimeout(ok, 50));
      await new Promise(ok => setTimeout(ok, 1300));
      return desk.under(p)?.win === win;
    },
    id,
    win,
  );
/* How steady the panel scrolls while `roll` turns the wheel */
export async function scrolling(page, roll) {
  await page.run(() => {
    document.querySelector('.pxm-body').scrollTop = 0;
    window.wheel = [];
    window.wheeling = true;
    let last = performance.now();
    const look = t => {
      wheel.push([t - last, document.querySelector('.pxm-body').scrollTop]);
      last = t;
      if (wheeling) requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  await roll();
  await wait(700);
  return page.run(() => {
    wheeling = false;
    const l = wheel.slice(1),
      ms = l.map(x => x[0]).sort((a, b) => a - b);
    return {
      to: l.at(-1)[1],
      back: l.filter((x, i) => i && x[1] < l[i - 1][1]).length,
      half: Math.round(ms[ms.length >> 1]),
      most: Math.round(ms.at(-1)),
    };
  });
}
/* processor in % of one core, memory in MB */
export async function cost(seconds) {
  /* on Linux in ticks, a hundred of them a second */
  const ours = () =>
    fs
      .readdirSync('/proc')
      .filter(n => /^\d+$/.test(n))
      .flatMap(n => {
        try {
          if (!/pixel-mascots|electron/.test(fs.readlinkSync(`/proc/${n}/exe`))) return [];
          const l = fs.readFileSync(`/proc/${n}/stat`, 'utf8').split(') ')[1].split(' ');
          return [[(Number(l[11]) + Number(l[12])) / 100, Number(l[21]) * 4096]];
        } catch {
          return []; // gone meanwhile
        }
      })
      .reduce((a, [c, m]) => [a[0] + c, a[1] + m], [0, 0]);
  /* "1:02.35 80144 /Applications/…" */
  const macs = () =>
    execFileSync('ps', ['-axo', 'time=,rss=,comm='])
      .toString()
      .split('\n')
      .filter(l => /Pixel Mascots\.app/.test(l))
      .map(l => l.trim().split(/\s+/))
      .reduce((a, [t, m]) => [a[0] + t.split(':').reduce((s, x) => s * 60 + Number(x), 0), a[1] + m * 1024], [0, 0]);
  const ask = async () => (linux ? ours() : mac ? macs() : theirs());
  const theirs = () =>
    new Promise(ok => {
      let s = '';
      const p = spawn('powershell', [
        '-NoProfile',
        '-Command',
        `Get-Process 'Pixel Mascots' | ForEach-Object { "$($_.CPU) $($_.WorkingSet64)" }`,
      ]);
      p.stdout.on('data', d => (s += d));
      p.on('close', () =>
        ok(
          s
            .trim()
            .split(/\r?\n/)
            .map(l => l.split(' ').map(x => Number(x.replace(',', '.'))))
            .reduce((a, [c, m]) => [a[0] + c, a[1] + m], [0, 0]),
        ),
      );
    });
  const [c0] = await ask(),
    t = Date.now();
  await wait(seconds * 1000);
  const [c1, m] = await ask();
  return { processor: Math.round(((c1 - c0) / ((Date.now() - t) / 1000)) * 100), memory: Math.round(m / 1048576) };
}

/* opens a page of the settings as you do it, with everything on it */
export async function settings(page, who, id) {
  const click = q => page.run(q => !!document.querySelector(q)?.click() || !!document.querySelector(q), q);
  await page.run(who => pixelMascots.store.show(who, 'settings'), who);
  await wait(300);
  /* a page of them may still be open: then back to the list */
  const list = () => page.run(q => !!document.querySelector(q), `.pxm-panel [data-group=${id}]`);
  if (!(await list())) await click('.pxm-panel .pxm-head > .pxm-x:first-child');
  await until(list, 5000);
  await click(`.pxm-panel [data-group=${id}]`);
  await wait(300);
  await click('.pxm-settings .pxm-way[aria-expanded=false]');
  await wait(300);
}
/* How many colours a picture of the screen has in this box: one in front of a plain window, more where somebody stands */
export function colours(file, { x0, y0, x1, y1 }) {
  const b = fs.readFileSync(file),
    w = b.readUInt32BE(16),
    h = b.readUInt32BE(20),
    n = { 2: 3, 6: 4 }[b[25]],
    data = [];
  if (b[24] !== 8 || !n || b[28]) throw new Error(`not a picture this can read: ${b[24]} bits, kind ${b[25]}`);
  for (let i = 8; i < b.length; i += 12 + b.readUInt32BE(i))
    if (b.toString('latin1', i + 4, i + 8) === 'IDAT') data.push(b.subarray(i + 8, i + 8 + b.readUInt32BE(i)));
  const raw = inflateSync(Buffer.concat(data)),
    wide = w * n,
    px = Buffer.alloc(wide * h),
    out = new Map();
  for (let y = 0; y < h; y++)
    for (let i = 0, kind = raw[y * (wide + 1)]; i < wide; i++) {
      const at = y * wide + i,
        left = i < n ? 0 : px[at - n],
        up = y ? px[at - wide] : 0,
        both = y && i >= n ? px[at - wide - n] : 0,
        p = left + up - both,
        near = [left, up, both].reduce((a, v) => (Math.abs(p - v) < Math.abs(p - a) ? v : a), left);
      px[at] = raw[y * (wide + 1) + 1 + i] + [0, left, up, (left + up) >> 1, near][kind];
    }
  for (let y = Math.max(0, Math.round(y0)); y < Math.min(h, y1); y++)
    for (let x = Math.max(0, Math.round(x0)); x < Math.min(w, x1); x++) {
      const c = px.toString('hex', (y * w + x) * n, (y * w + x) * n + 3);
      out.set(c, (out.get(c) || 0) + 1);
    }
  return out;
}
