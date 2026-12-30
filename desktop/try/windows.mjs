/* Linux's windows.ps1: real windows to try the app with, moved about by lines in a file. Used by try.mjs under an X server. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const x11 = createRequire(import.meta.url)('x11'),
  dir = process.argv[2],
  file = f => path.join(dir, f);
const client = at => new Promise((ok, no) => x11.createClient({ display: at }, (e, d) => (e ? no(e) : ok(d))));
/* A desktop under Wayland runs in a window of another X server, TRY_HOST. The pointer and the keys are moved out there, as
   nothing in here may do that, and that is where the pictures are taken */
const HOST = process.env.TRY_HOST || process.env.DISPLAY,
  display = await client(process.env.DISPLAY),
  outside = await client(HOST),
  X = display.client,
  { root, pixel_width: wide, pixel_height: high } = display.screen[0],
  { ButtonPress, StructureNotify } = x11.eventMask;
X.on('error', e => console.log('windows.mjs:', e.message));
const ask = (what, ...a) => new Promise((ok, no) => X[what](...a, (e, x) => (e ? no(e) : ok(x)))),
  test = await new Promise((ok, no) => outside.client.require('xtest', (e, x) => (e ? no(e) : ok(x)))),
  atom = n => ask('InternAtom', false, n),
  longs = l => Buffer.from(new Uint32Array(l.map(v => v >>> 0)).buffer),
  set = async (id, name, type, l) => X.ChangeProperty(0, id, await atom(name), await atom(type), 32, longs(l)),
  get = async (id, name) => {
    const { data } = await ask('GetProperty', 0, id, await atom(name), 0, 0, 1024);
    return Array.from({ length: data.length >> 2 }, (_, i) => data.readUInt32LE(i * 4));
  },
  say = async (id, name, l) => X.SendClientMessage(root, id, await atom(name), 32, l);
const forms = new Map();
let clicks = 0,
  steps = [],
  pulls = [],
  watched = null;
X.on('event', async e => {
  if (e.name === 'ButtonPress' && e.keycode === 1) clicks++;
  const f = e.name === 'ConfigureNotify' && [...forms.values()].find(f => f.id === e.wid);
  if (f && watched) watched.push((await at(f)).y);
});
async function at({ id }) {
  const p = await ask('TranslateCoordinates', id, root, 0, 0),
    [l = 0, , t = 0] = await get(id, '_NET_FRAME_EXTENTS');
  return { x: p.destX - l, y: p.destY - t };
}
/* put where it asks to be, and not somewhere the desktop likes better */
const hint = (id, x, y, w, h) =>
  X.ChangeProperty(0, id, X.atoms.WM_NORMAL_HINTS, X.atoms.WM_SIZE_HINTS, 32, longs([1 | 4, x, y, w, h, ...Array(13).fill(0)]));
async function open(name, x, y, w, h, colour, klass = 'mascots-try') {
  const id = X.AllocID();
  X.CreateWindow(id, root, x, y, w, h, 0, 0, 0, 0, { backgroundPixel: colour, eventMask: ButtonPress | StructureNotify });
  X.ChangeProperty(0, id, X.atoms.WM_NAME, X.atoms.STRING, 8, name);
  X.ChangeProperty(0, id, X.atoms.WM_CLASS, X.atoms.STRING, 8, `${klass}\0${klass}\0`);
  hint(id, x, y, w, h);
  await set(id, '_NET_WM_ICON', 'CARDINAL', [32, 32, ...Array(1024).fill(0xff3366cc)]);
  X.MapWindow(id);
  forms.set(name, { id });
  return id;
}
const move = (id, x, y) => X.ConfigureWindow(id, { x: Math.round(x), y: Math.round(y) }),
  front = id => say(id, '_NET_ACTIVE_WINDOW', [2, 0, 0, 0, 0]),
  there = { env: { ...process.env, DISPLAY: HOST } },
  press = (what, n) => test.FakeInput(what, n, 0, outside.screen[0].root, 0, 0);
const orders = {
  async slide(name, dx, dy, n) {
    const f = forms.get(name),
      p = await at(f);
    for (let i = 1; i <= n; i++) steps.push([f.id, p.x + (dx * i) / n, p.y + (dy * i) / n]);
  },
  min: name => say(forms.get(name).id, 'WM_CHANGE_STATE', [3, 0, 0, 0, 0]),
  async normal(name) {
    const { id } = forms.get(name);
    X.MapWindow(id);
    await say(id, '_NET_WM_STATE', [0, await atom('_NET_WM_STATE_FULLSCREEN'), 0, 1, 0]);
    await front(id);
  },
  async full(name) {
    const { id } = forms.get(name);
    await say(id, '_NET_WM_STATE', [1, await atom('_NET_WM_STATE_FULLSCREEN'), 0, 1, 0]);
    await front(id);
  },
  front: name => front(forms.get(name).id),
  new: async (name, x, y) => void (await open(name, Number(x), Number(y), 300, 200, 0xffb6c1)),
  /* a program that keeps the pointer to itself */
  fence: () => ask('GrabPointer', root, 1, 0, 1, 1, 0, 0),
  unfence: () => X.UngrabPointer(0),
  /* one of Steam's games for Windows, in a window */
  async game(on) {
    if (on === 'on') return void front(await open('game', 300, 120, 400, 300, 0x223322, 'steam_app_1'));
    X.DestroyWindow(forms.get('game').id);
    forms.delete('game');
  },
  watch: () => void (watched = []),
  watched() {
    const l = watched;
    watched = null;
    return String(l.length ? Math.max(...l) - Math.min(...l) : 0);
  },
  mouse: (x, y) => void test.FakeInput(test.MotionNotify, 0, 0, outside.screen[0].root, Number(x), Number(y)),
  pull: (x, y, n) => void (pulls = Array(Number(n)).fill([Number(x), Number(y)])),
  down: () => void press(test.ButtonPress, 1),
  up: () => void press(test.ButtonRelease, 1),
  wheel(n) {
    const b = n < 0 ? 5 : 4;
    press(test.ButtonPress, b);
    press(test.ButtonRelease, b);
  },
  /* letters, or a key with Ctrl and Alt the way Windows' helper wants it: ^%{F12} */
  keys(s) {
    const key = s.match(/^\^%\{(\w+)\}$/)?.[1];
    execFileSync(
      'xdotool',
      key ? ['key', `ctrl+alt+${key.length > 1 ? key : key.toLowerCase()}`] : ['type', '--delay', '30', s],
      there,
    );
  },
  idle: () => '0',
  shot: f => void execFileSync('import', ['-window', 'root', '-depth', '8', `png32:${f}`], there),
  /* would a list of windows show the app? A panel is left out, everything else is offered */
  async picked() {
    const dock = await atom('_NET_WM_WINDOW_TYPE_DOCK');
    for (const id of await get(root, '_NET_CLIENT_LIST'))
      if (/pixel.mascots/i.test((await ask('GetProperty', 0, id, X.atoms.WM_CLASS, 0, 0, 99)).data))
        return (await get(id, '_NET_WM_WINDOW_TYPE'))[0] === dock ? 'no' : 'yes';
    return 'no';
  },
  async ask() {
    const l = await Promise.all([...forms].map(async ([name, f]) => ({ name, id: f.id, ...(await at(f)) })));
    return JSON.stringify({ clicks, front: (await get(root, '_NET_ACTIVE_WINDOW'))[0] || 0, forms: l });
  },
  quit: () => void setTimeout(() => process.exit(), 200),
};
/* a taskbar, unless the desktop has one */
if (!process.env.TRY_BAR) {
  const bar = X.AllocID();
  X.CreateWindow(bar, root, 0, high - 40, wide, 40, 0, 0, 0, 0, { backgroundPixel: 0x2b303b });
  hint(bar, 0, high - 40, wide, 40);
  await set(bar, '_NET_WM_WINDOW_TYPE', 'ATOM', [await atom('_NET_WM_WINDOW_TYPE_DOCK')]);
  await set(bar, '_NET_WM_STRUT_PARTIAL', 'CARDINAL', [0, 0, 0, 40, 0, 0, 0, 0, 0, 0, 0, wide - 1]);
  X.MapWindow(bar);
}
await open('one', 80, 330, 420, 270, 0xb0c4de);
await open('two', 580, 260, 380, 230, 0xf0e68c);

let busy = false;
setInterval(async () => {
  const p = pulls.pop(),
    s = steps.shift();
  if (p) test.FakeInput(test.MotionNotify, 1, 0, 0, ...p);
  if (s) return move(...s);
  if (busy || !fs.existsSync(file('do.txt'))) return;
  busy = true;
  const [what, ...a] = fs.readFileSync(file('do.txt'), 'utf8').trim().split(' ');
  fs.rmSync(file('do.txt'));
  const out = await Promise.resolve()
    .then(() => orders[what](...a))
    .catch(e => `failed: ${e.message}`);
  fs.writeFileSync(file('done.tmp'), typeof out === 'string' ? out : 'ok');
  fs.renameSync(file('done.tmp'), file('done.txt'));
  busy = false;
}, 16);
