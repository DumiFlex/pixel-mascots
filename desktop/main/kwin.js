/* KDE under Wayland: nobody but KWin knows where windows are, so a small script of ours runs inside it (kwin-script.js) and
   says so over D-Bus. It goes when the app does, and when KWin starts again it is put back. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KWIN = 'org.kde.KWin',
  SCRIPT = 'pixel-mascots',
  FACE = 'io.github.dumiflex.PixelMascots';

/* What KWin says, in the pixels of the X server our window is on: that one counts larger when things are drawn larger */
export function translate(said, x, idOf) {
  const wide = Math.max(1, ...said.screens.map(s => s.box[2])),
    k = Math.max(...x.map(m => m.x1)) / wide,
    r = ([x0, y0, x1, y1]) => ({ x0: x0 * k, y0: y0 * k, x1: x1 * k, y1: y1 * k }),
    near = v => Object.fromEntries(Object.entries(v).map(([n, p]) => [n, Math.round(p)]));
  return {
    scale: k,
    front: idOf(said.windows.find(w => w.front)?.id),
    screens: said.screens
      .map(s => {
        const m = near(r(s.box));
        return { id: `${m.x0},${m.y0},${m.x1 - m.x0}x${m.y1 - m.y0}`, ...m, work: near(r(s.work)), main: s.name === said.first };
      })
      .sort((a, b) => a.x0 - b.x0 || a.y0 - b.y0),
    windows: said.windows
      .filter(w => w.app && w.box[2] - w.box[0] >= 120 && w.box[3] - w.box[1] >= 60)
      .reverse()
      .map(w => ({
        id: idOf(w.id),
        app: w.app.toLowerCase(),
        file: w.app,
        ...near(r(w.box)),
        maximised: w.whole,
        glass: w.glass && !w.front,
      })),
  };
}

export async function begin(line, x) {
  const ids = new Map(),
    idOf = id => id && (ids.get(id) || (ids.set(id, ids.size + 1), ids.size)),
    dir = fs.mkdtempSync(path.join(process.env.XDG_RUNTIME_DIR || os.tmpdir(), 'pixel-mascots-')),
    file = path.join(dir, 'kwin.js'),
    me = line.bus.name;
  let now = null,
    pointer = null,
    first = null;
  const start = new Promise(ok => (first = ok));
  line.bus.setMethodCallHandler('/desk', FACE, 'tell', [
    {
      tell(what, value) {
        if (what === 'desk') {
          now = translate(JSON.parse(value), x.screens(), idOf);
          first(true);
        } else if (what === 'pointer') {
          const [a, b] = value.split(',').map(Number),
            k = now?.scale || 1;
          pointer = { x: Math.round(a * k), y: Math.round(b * k) };
        }
      },
    }.tell,
    [''],
  ]);
  fs.writeFileSync(
    file,
    fs
      .readFileSync(fileURLToPath(new URL('kwin-script.js', import.meta.url)), 'utf8')
      .replace("'NAME'", JSON.stringify(me))
      .replace('OWN', String(process.pid)),
  );
  /* Only KWin gives the keyboard to a window, and only a script can ask it to. This one runs for that moment */
  const giver = path.join(dir, 'raise.js'),
    GIVE = `${SCRIPT}-raise`;
  async function raise(id) {
    const [uuid] = [...ids].find(([, n]) => n === id) || [];
    if (!uuid || !fs.existsSync(dir)) return; // the app is closing
    fs.writeFileSync(
      giver,
      `const w = workspace.windowList().find(w => String(w.internalId) === ${JSON.stringify(uuid)});\nif (w && !w.minimized) workspace.activeWindow = w;\n`,
    );
    await run(giver, GIVE);
    await scripting('unloadScript', 's', [GIVE]);
  }
  const scripting = (member, ...a) => line.ask(KWIN, '/Scripting', 'org.kde.kwin.Scripting', member, ...a);
  async function run(what, name) {
    await scripting('unloadScript', 's', [name]);
    const n = await scripting('loadScript', 'ss', [what, name]);
    if (!Number.isInteger(n) || n < 0) return;
    /* where a script can be started from has moved between versions */
    for (const at of [`/Scripting/Script${n}`, `/${n}`])
      if ((await line.call(KWIN, at, 'org.kde.kwin.Script', 'run').catch(() => null)) !== null) return;
  }
  const load = () => run(file, SCRIPT);
  await line.on(
    'org.freedesktop.DBus',
    'NameOwnerChanged',
    ([name, , owner]) => name === KWIN && owner && setTimeout(load, 2000),
  );
  await load();
  if (!(await Promise.race([start, new Promise(ok => setTimeout(ok, 4000, false))]))) return null;
  return {
    now: () => now,
    pointer: () => pointer,
    raise,
    end() {
      fs.rmSync(dir, { recursive: true, force: true });
      return scripting('unloadScript', 's', [SCRIPT]);
    },
  };
}
