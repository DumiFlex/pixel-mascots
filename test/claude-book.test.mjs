/* The book of moments in Claude: how pieces travel between the stage and the hooks, what is written where, and the films */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { deflateSync, inflateSync } from 'node:zlib';
import { inbox, outbox, unwrap, wrap } from '../claude/src/mail.js';
import { shelf } from '../claude/src/shelf.js';
import { cleanFlat, pack, unpack } from '../desktop/src/flat/film.js';
import { png } from '../desktop/src/flat/png.js';
import { sheet } from '../desktop/src/flat/sheet.js';
import { Pen } from '../desktop/src/flat/pen.js';
import { deflate, inflate } from '../desktop/src/flat/zip.js';

test('whoever is given $ outside register.js is a function declaration: Claude Code refuses the mod otherwise', () => {
  const s = readFileSync(new URL('../claude/src/shelf.js', import.meta.url), 'utf8');
  for (const [, name] of s.matchAll(/(\w+)\(\$[,)]/g)) assert.ok(s.includes(`function ${name}($`), name);
});

test('a long text arrives whole, in pieces that are short enough, also when some get lost', () => {
  const text = wrap({ do: 'put', name: 'days' }, '"quoted" and Привет '.repeat(900)),
    out = outbox(2000, 'a-'),
    back = inbox();
  out.send(text);
  let got = null,
    lost = 0;
  for (let t = 0, k = 0; out.length && t < 1e6; t += 100) {
    const piece = out.next(t);
    if (!piece) continue;
    assert.ok(JSON.stringify(piece[4]).length <= 2000);
    if (++k % 3 === 0) {
      lost++;
      continue;
    }
    got = back.take(piece) ?? got;
    assert.equal(back.take(piece), null, 'the same piece twice counts once');
    out.got(back.seen);
  }
  assert.ok(lost > 2);
  assert.equal(got, text);
  assert.equal(out.first ?? null, null);
  assert.deepEqual(unwrap(got)[0], { do: 'put', name: 'days' });
});

function disk(more = {}) {
  const m = new Map();
  let v = 0;
  const $ = {
    env: { get: async k => (k === 'HOME' ? '/me/' : undefined) },
    fs: {
      stat: async p => {
        if (!m.has(p)) throw new Error(`fs.stat ${p} failed: ENOENT`);
        return { version: m.get(p).v };
      },
      read: async p => m.get(p).data,
      write: async (p, data, o) => {
        const is = m.get(p)?.v || 0;
        if (o && o.ifVersion !== is) return { isSet: false, version: is };
        m.set(p, { data, v: ++v });
        return { isSet: true, version: v };
      },
      remove: async p => void m.delete(p),
      list: async () => [...m.keys()].map(p => ({ name: p.split('/').at(-1) })),
      ...more,
    },
  };
  return { m, $ };
}
test('the book is one folder, and nothing else is ever written or read', async () => {
  const { m, $ } = disk();
  await shelf($, 'put', 'days', '{}', 0);
  await shelf($, 'put', '0123456789ab', '{"film":""}');
  assert.deepEqual(
    [...m.keys()],
    ['/me/.claude/pixel-mascots/book/days.json', '/me/.claude/pixel-mascots/book/0123456789ab.json'],
  );
  assert.deepEqual((await shelf($, 'names'))[0].names, ['days', '0123456789ab']);
  for (const name of ['../settings', 'settings', '', 'days/../../x', '0123456789AB'])
    for (const what of ['get', 'put', 'del']) await assert.rejects(shelf($, what, name, 'x'), /not a name/);
  assert.equal(m.size, 2);
});
test('two sessions with the same book: whoever comes second hears it', async () => {
  const { $ } = disk(),
    [one] = await shelf($, 'get', 'moments');
  assert.deepEqual([one.none, one.version], [true, 0]);
  const [first] = await shelf($, 'put', 'moments', '[1]', 0);
  assert.ok(first.version > 0);
  assert.deepEqual((await shelf($, 'put', 'moments', '[2]', 0))[0], { stale: true });
  assert.equal((await shelf($, 'get', 'moments'))[1], '[1]');
});
test('a list that can’t be read is no empty one', async () => {
  const { $ } = disk({
    stat: async () => {
      throw new Error('fs.stat failed: EACCES');
    },
  });
  await assert.rejects(shelf($, 'get', 'moments'), /EACCES/);
});
test('a saved picture goes to Downloads, never over another one, and its name can’t lead elsewhere', async () => {
  const { m, $ } = disk();
  assert.equal((await shelf($, 'save', 'Gus The race.png', 'AAAA'))[0].called, 'Gus The race.png');
  assert.equal((await shelf($, 'save', 'Gus The race.png', 'BBBB'))[0].called, 'Gus The race (2).png');
  assert.equal((await shelf($, 'save', '../../.bash/rc:x.gif', 'CCCC'))[0].called, 'bashrcx.gif');
  assert.deepEqual(m.get('/me/Downloads/Gus The race.png').data, { base64: 'AAAA' });
  assert.ok([...m.keys()].every(p => /^\/me\/Downloads\/[^/]+$/.test(p)));
  await assert.rejects(shelf($, 'save', 'x.exe', 'AAAA'), /not a picture/);
});

test('both files of the mod can be loaded, whichever comes first', async () => {
  for (const f of ['stage', 'album']) {
    const { spawnSync } = await import('node:child_process'),
      url = new URL(`../claude/hooks/${f}.js`, import.meta.url).href,
      r = spawnSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(url)})`], {
        encoding: 'utf8',
      });
    assert.equal(r.status, 0, r.stderr);
  }
});
/* A mod has only what Claude Code gives it, and node has more, so nothing else here would notice */
test('the mod asks for nothing that Claude Code doesn’t have', () => {
  for (const f of ['album', 'shared', 'stage'])
    assert.doesNotMatch(
      readFileSync(new URL(`../claude/hooks/${f}.js`, import.meta.url), 'utf8'),
      /new (Response|Blob|CompressionStream|DecompressionStream)\b/,
      f,
    );
});
test('what is pressed together unfolds again, here and everywhere', async () => {
  let n = 7;
  const dice = () => (n = (n * 48271) % 2147483647),
    texts = [0, 1, 3, 200, 70000, 300000].flatMap(long =>
      [1, 4, 256].map(kinds => Uint8Array.from({ length: long }, () => dice() % kinds)),
    );
  texts.push(new Uint8Array(readFileSync(new URL(import.meta.url))));
  for (const x of texts) {
    const small = await deflate(x);
    assert.ok(small.length <= x.length * 1.01 + 64);
    assert.deepEqual(new Uint8Array(inflateSync(small)), x);
    assert.deepEqual(await inflate(small), x);
    for (const level of [0, 1, 9]) assert.deepEqual(await inflate(new Uint8Array(deflateSync(x, { level }))), x);
    if (small.length > 40) await assert.rejects(inflate(small.slice(0, small.length >> 1)));
  }
});

test('a film comes back as it was, in any order', async () => {
  const w = 20,
    h = 12,
    cut = k => ({ width: w, height: h, px: Uint32Array.from({ length: w * h }, (_, i) => (i % 7 === k ? 0xff0000ff + k : 0)) }),
    cuts = [0, 1, 2, 3].map(cut),
    text = await pack({ cuts, ms: [60, 60, 60, 60], still: 2, poses: { things: [cut(5)], frames: [[], [], [], []] } }),
    f = await unpack(text);
  assert.deepEqual([f.still, f.ms.length, f.cuts.length], [2, 4, 4]);
  for (const k of [3, 0, 2, 1]) assert.deepEqual(f.cuts[k].px, cuts[k].px);
  assert.deepEqual(f.poses.things[0].px, cut(5).px);
  assert.equal(cleanFlat({ film: '<svg>' }), null);
  assert.deepEqual(cleanFlat({ film: text, more: 1 }), { film: text });
  await assert.rejects(unpack(text.slice(0, 40)));
});
test('a picture is a PNG of its size', async () => {
  const b = await png({ width: 3, height: 2, px: Uint32Array.of(1, 2, 3, 4, 5, 6) }),
    v = new DataView(b.buffer);
  assert.deepEqual([...b.subarray(1, 4)], [80, 78, 71]);
  assert.deepEqual([v.getUint32(16), v.getUint32(20)], [3, 2]);
});

/* the pixels of a file whose rows are all told as they are */
const plain = b => {
  const v = new DataView(b.buffer),
    [w, h] = [v.getUint32(16), v.getUint32(20)],
    raw = inflateSync(b.subarray(41, 41 + v.getUint32(33))),
    px = new Uint32Array(w * h),
    all = new Uint8Array(px.buffer);
  for (let y = 0; y < h; y++) {
    assert.equal(raw[y * (w * 4 + 1)], 0);
    all.set(raw.subarray(y * (w * 4 + 1) + 1, (y + 1) * (w * 4 + 1)), y * w * 4);
  }
  return px;
};
test('a page drawn for Claude is the same PNG, however it repeats itself', async () => {
  let n = 11;
  const dice = k => (n = (n * 48271) % 2147483647) % k;
  for (const [w, h, kinds] of [
    [1, 1, 1],
    [90, 40, 3],
    [66, 30, 900],
    [9000, 5, 4], // rows so long that the one above is out of reach
  ]) {
    const px = new Uint32Array(w * h);
    for (let y = 0; y < h; y++)
      if (y % 3 && dice(5)) px.copyWithin(y * w, (y - 1) * w, y * w);
      else
        for (let x = 0; x < w;)
          for (let v = (dice(kinds) * 0x01234567) >>> 0, k = 1 + dice(70); k-- && x < w;) px[y * w + x++] = v;
    assert.deepEqual(plain(await sheet({ width: w, height: h, px })), px, `${w} by ${h}`);
  }
});
test('the quick ways to draw give what the slow one gives', () => {
  let n = 5;
  const dice = k => (n = (n * 48271) % 2147483647) % k,
    canvas = (w, h) => ({
      width: w,
      height: h,
      turn: 0,
      px: Uint32Array.from({ length: w * h }, () => [0, 0xff102030, 0x80405060][dice(3)]),
    });
  for (let i = 0; i < 60; i++) {
    const from = canvas(9, 7),
      a = canvas(40, 30),
      b = { ...a, px: a.px.slice() },
      size = [9, 18, 13, 27][dice(4)],
      at = [dice(30) - 8, dice(24) - 6],
      pens = [a, b].map(c => new Pen(c));
    pens[1].lay = function (room, px, cols, line) {
      this.put(room, (p, q) => px[line(q) + cols[p - room[0]]]);
    };
    pens[1].tint = function (room, v) {
      this.put(room, () => v);
    };
    for (const p of pens) {
      p.imageSmoothingEnabled = false;
      p.drawImage(from, ...at, size, size);
      p.fillStyle = '#ff000080';
      p.fillRect(at[1], at[0], 11, 9);
      p.fillStyle = '#00ff00';
      p.fillRect(at[1] + 3, at[0] + 3, 4, 3);
    }
    assert.deepEqual(a.px, b.px);
  }
});

test('no file of the mod is over 1 MB: Claude Code would not load it', () => {
  const at = new URL('../claude/hooks/', import.meta.url);
  for (const f of readdirSync(at)) assert.ok(statSync(new URL(f, at)).size < 1e6, f);
});
