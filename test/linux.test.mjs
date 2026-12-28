/* The desktop app on Linux: panels, what KDE says, the menu's files, and what can be clicked. Without a desktop. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { nameOf, read } from '../desktop/main/apps.js';
import { translate } from '../desktop/main/kwin.js';
import { pick } from '../desktop/main/newest.js';
import { idler, pack, unpack } from '../desktop/main/wayland.js';
import { survey } from '../desktop/main/places.js';
import { listOf, workOf } from '../desktop/main/work.js';
import { boxesOf } from '../desktop/src/reach.js';

const big = { x0: 0, y0: 0, x1: 1920, y1: 1080 },
  side = { x0: 1920, y0: 280, x1: 3200, y1: 1080 },
  all = { w: 3200, h: 1080 },
  bar = (more = {}) => {
    const s = { l: 0, r: 0, t: 0, b: 0, x: [0, 0], ...more };
    return [s.l, s.r, s.t, s.b, 0, 1079, 0, 1079, ...s.x, ...s.x];
  };

test('a panel takes its strip from the screen it is on, and from no other', () => {
  const bottom = bar({ b: 40, x: [0, 1919] });
  assert.deepEqual(workOf(big, all, [bottom]), { ...big, y1: 1040 });
  assert.deepEqual(workOf(side, all, [bottom]), side);
  assert.deepEqual(workOf(side, all, [bar({ t: 310, x: [1920, 3199] })]), { ...side, y0: 310 });
  assert.deepEqual(workOf(big, all, [bar({ l: 60 }), bar({ r: 48 })]), { ...big, x0: 60 });
  assert.deepEqual(workOf(side, all, [bar({ r: 48 })]), { ...side, x1: 3152 });
});

const said = {
  first: 'A',
  screens: [
    { name: 'B', box: [1280, 0, 2560, 720], work: [1280, 0, 2560, 720] },
    { name: 'A', box: [0, 0, 1280, 720], work: [0, 0, 1280, 676] },
  ],
  windows: [
    { id: '{back}', app: 'Dolphin', box: [100, 100, 700, 500] },
    { id: '{front}', app: 'org.kde.kate', box: [300, 200, 900, 600], front: true, glass: true },
    { id: '{small}', app: 'x', box: [0, 0, 50, 50] },
    { id: '{none}', app: '', box: [0, 0, 500, 500] },
  ],
};
test('what KDE says is turned into the pixels our window counts in', () => {
  const ids = [],
    idOf = id => id && (ids.includes(id) || ids.push(id), ids.indexOf(id) + 1),
    d = translate(said, [{ x1: 1920 }, { x1: 3840 }], idOf);
  assert.equal(d.scale, 1.5);
  assert.deepEqual(d.screens[0], {
    id: '0,0,1920x1080',
    ...big,
    work: { ...big, y1: 1014 },
    main: true,
  });
  assert.deepEqual(
    d.windows.map(w => w.app),
    ['org.kde.kate', 'dolphin'],
  );
  assert.deepEqual([d.windows[0].x0, d.windows[0].y0], [450, 300]);
  assert.equal(d.front, d.windows[0].id);
  assert.ok(!d.windows[0].glass, 'the one in front is never only glass');
});

test('programs are called what the menu calls them', () => {
  assert.deepEqual(read('[Desktop Entry]\nName=Text Editor\nExec=x\n[Desktop Action new]\nName=New window\n'), {
    Name: 'Text Editor',
    Exec: 'x',
  });
  assert.equal(nameOf('org.example.nobodyHasThis'), 'NobodyHasThis');
});

test('a newer version comes as what you have, and only once it is there', () => {
  const file = name => ({ name, browser_download_url: `get/${name}` }),
    out = assets => [{ tag_name: 'desktop-v0.3.0', html_url: 'page', assets: assets.map(file) }];
  assert.equal(pick(out(['Pixel-Mascots-0.3.0-x86_64.AppImage']), 'appimage').file, 'get/Pixel-Mascots-0.3.0-x86_64.AppImage');
  assert.equal(pick(out(['Pixel-Mascots-0.3.0-amd64.deb']), 'deb').file, 'get/Pixel-Mascots-0.3.0-amd64.deb');
  assert.equal(pick(out(['Pixel-Mascots-Setup-0.3.0.exe']), 'deb'), null);
});

test('what can be clicked, with a little room, inside the page and each only once', () => {
  const r = (left, top, right, bottom) => ({ left, top, right, bottom }),
    page = { w: 800, h: 600 };
  assert.deepEqual(boxesOf([r(10.4, 20, 60, 70), r(10.4, 20, 60, 70)], page), [[7, 17, 56, 56]]);
  assert.deepEqual(boxesOf([r(-50, 560, 30, 640)], page), [[0, 557, 33, 43]]);
  assert.deepEqual(boxesOf([r(900, 10, 950, 60), r(5, 5, 5, 5)], page), []);
});

test("KDE says when you last did something, and only from a version that films don't hold up", async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-way-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const desktop = (name, version) => {
    const at = path.join(dir, name),
      heard = [];
    let line = null;
    const server = net.createServer(s => {
      line = s;
      let rest = Buffer.alloc(0);
      s.on('data', b => {
        const [l, left] = unpack(Buffer.concat([rest, b]));
        rest = left;
        for (const m of l) {
          heard.push([m.id, m.word]);
          if (m.id !== 1) continue;
          const all = Buffer.concat([
            pack(2, 0, 4, 'wl_compositor', 6),
            pack(2, 0, 7, 'wl_seat', 9),
            pack(2, 0, 9, 'ext_idle_notifier_v1', version),
          ]);
          s.write(all.subarray(0, 30)); // in pieces, as it can come
          setTimeout(() => s.write(all.subarray(30)), 20);
        }
      });
    });
    t.after(() => (line?.destroy(), server.close()));
    return new Promise(ok => server.listen(at, () => ok({ at, heard, say: b => line.write(b) })));
  };
  const soon = ms => new Promise(ok => setTimeout(ok, ms));
  const d = await desktop('two', 2),
    idle = await idler(d.at);
  assert.equal(idle(), 0);
  await soon(50);
  assert.deepEqual(d.heard, [[1, 1], [2, 0], [2, 0], [4, 2]]); // prettier-ignore
  d.say(pack(5, 0));
  await soon(50);
  assert.ok(idle() >= 1 && idle() < 2, `${idle()}`);
  d.say(pack(5, 1));
  await soon(50);
  assert.equal(idle(), 0);
  assert.equal(await idler((await desktop('one', 1)).at), null);
  assert.equal(await idler(path.join(dir, 'nobody')), null);
});

test('at login, before the desktop has listed its windows, there are none', () => {
  const windows = listOf({ type: 0, format: 0, data: Buffer.alloc(0) });
  assert.deepEqual(windows, []);
  const m = { id: 'a', ...big, work: big };
  assert.equal(survey({ windows, screens: [m] }).floors.length, 1);
  assert.deepEqual(listOf(null), []);
  assert.deepEqual(listOf({ format: 32, data: Buffer.from(Uint32Array.of(7, 9).buffer) }), [7, 9]);
  assert.equal(String(listOf({ format: 8, data: Buffer.from('xfwm4') })), 'xfwm4');
});
