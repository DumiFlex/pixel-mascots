/* The workshop on make.html: what is put together, cut out or drawn there has to open like any other mascot */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { open } from '../dist/pixel-mascots.mjs';
import { decode } from '../tools/starter.mjs';
import { cellOf, clearBack, backOf, enlarged, fewer, fit, lined, roomy, rowsOf, trim } from '../site/workshop-cut.mjs';
import { FIRST, WALKS, first, walk } from '../site/workshop-moves.mjs';
import { FIRST as BODY, PARTS, chance, look, parts } from '../site/workshop-parts.mjs';
import { ART, IDEAS } from '../site/workshop-ideas.mjs';
import { Work, blank, bounds, cut, isEmpty, lay } from '../site/workshop-sheet.mjs';

const morel = () => new Uint8Array(readFileSync(new URL('../site/morel.mascot', import.meta.url)));
const opened = async w => {
  const r = await open([{ name: 'x.mascot', bytes: await w.bytes() }], { decode });
  assert.deepEqual(
    r.problems.filter(p => p.level === 'error'),
    [],
  );
  return r;
};
const same = (a, b) => a.w === b.w && a.h === b.h && Buffer.compare(Buffer.from(a.data), Buffer.from(b.data)) === 0;
const put = p => {
  const { cell, drawn, raw } = parts(p);
  return Work.make(raw, cell, drawn);
};

test('whatever parts you choose, it can move in, and has no drawing missing', async () => {
  for (const [part, { of }] of Object.entries(PARTS))
    for (const id of Object.keys(of)) {
      const { pack, problems } = await opened(put({ ...BODY, [part]: id }));
      assert.deepEqual(problems, [], `${part} ${id}`);
      for (const s of ['happy', 'sad', 'sleep', 'work']) assert.ok(pack.anims[s], s);
    }
});

test('nothing of it is cut off at the edge, however it is dressed up by chance', () => {
  let n = 9;
  const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 40; i++) {
    const c = chance(rnd);
    for (const [name, a] of Object.entries(parts(c).drawn))
      a.pictures.forEach((p, k) => {
        const b = bounds(p);
        assert.ok(b[0] > 0 && b[1] > 0 && b[2] < p.w - 1, `${name} ${k} of ${JSON.stringify(c)}: ${b}`);
      });
  }
});

test('Morel comes out of the workshop as he went in', async () => {
  const before = await open([{ name: 'm.mascot', bytes: morel() }], { decode }),
    w = await Work.from(morel(), decode),
    { pack } = await opened(w);
  for (const n of Object.keys(before.mascot.animations)) assert.deepEqual(pack.draw(n, 1), before.pack.draw(n, 1), n);
  assert.deepEqual(pack.draw('idle', 0, { outfit: 'bee' }), before.pack.draw('idle', 0, { outfit: 'bee' }));
  assert.deepEqual(pack.draw('idle', 0, { outfit: 'leaf+scarf' }), before.pack.draw('idle', 0, { outfit: 'leaf+scarf' }));
});

test('pictures come and go, what is counted with them follows, and all of it can be undone', async () => {
  const w = await Work.from(morel(), decode),
    was = w.words,
    sheet = w.sheet,
    n = w.count('puff'),
    third = w.picture('puff', 3),
    hand = w.raw.animations.puff.hand[3];
  w.change(() => w.insert('puff', 1, blank(40, 40)));
  assert.equal(w.count('puff'), n + 1);
  assert.ok(isEmpty(w.picture('puff', 1)));
  assert.ok(same(w.picture('puff', 4), third));
  assert.deepEqual(w.raw.animations.puff.hand[4], hand);
  assert.equal(w.raw.animations.puff.sounds[4], 'pop');
  await opened(w);
  w.change(() => w.move('puff', 4, 0));
  assert.ok(same(w.picture('puff', 0), third));
  w.change(() => w.remove('puff', 0));
  assert.equal(w.count('puff'), n);
  w.change(() => w.drop('run'));
  assert.ok(!w.names.includes('run'));
  assert.ok(same(w.picture('sad', 0), (await Work.from(morel(), decode)).picture('sad', 0)));
  await opened(w);
  while (w.back());
  assert.equal(w.words, was);
  assert.equal(w.sheet, sheet);
  w.again();
  assert.equal(w.count('puff'), n + 1);
});

test('an animation that shares a row leaves the other one alone', async () => {
  const w = await Work.from(morel(), decode),
    carry = w.all('carry');
  w.change(() => w.remove('fall', 0));
  assert.equal(w.count('fall'), 1);
  assert.equal(w.count('carry'), carry.length);
  carry.forEach((p, i) => assert.ok(same(p, w.picture('carry', i))));
});

test('more room round the pictures moves every place along', async () => {
  const w = await Work.from(morel(), decode),
    before = (await opened(w)).pack;
  w.change(() => w.room(4, 6, 4, 2));
  assert.deepEqual(w.cell, [48, 48]);
  assert.deepEqual(w.raw.feet, [24, 43]);
  assert.deepEqual(w.raw.looks.eyes[0], [22, 30, 4, 5]);
  const { pack } = await opened(w),
    count = p => p.draw('wave', 1, { outfit: 'leaf+lantern', shadow: false }).filter(Boolean).length;
  assert.equal(count(pack), count(before));
});

test('a colour changes everywhere, in the other colours too', async () => {
  const w = await Work.from(morel(), decode);
  assert.ok(w.colours().includes('#e24848'));
  w.change(() => w.recolour('#e24848', '#112233'));
  assert.ok(!w.colours().includes('#e24848'));
  assert.equal(w.raw.colours[0].swap['#112233'], '#4a86e0');
});

test('a small picture of its own can be worn', async () => {
  const w = put(BODY);
  w.change(raw => {
    w.small('cap', cut(look(BODY), 20, 20, 12, 8));
    raw.outfits = [{ id: 'cap', name: 'Cap', on: 'head', picture: 'cap' }];
  });
  const { pack } = await opened(w);
  assert.ok(pack.wear.some(x => x.id === 'cap'));
});

test('every animation can be begun from the standing drawing', async () => {
  const p = look(BODY);
  for (const n of Object.keys(FIRST)) {
    const { pictures } = first(n, p);
    assert.ok(pictures.length > 1, n);
    assert.ok(
      pictures.some((x, i) => i && !same(x, pictures[0])),
      `${n} doesn’t move`,
    );
    for (const x of pictures) assert.ok(!isEmpty(x) && x.w === p.w && x.h === p.h, n);
  }
  for (const n of Object.keys(WALKS)) {
    const w = Work.make({ id: 'one', name: 'One' }, [p.w, p.h], {
      idle: { pictures: [p] },
      walk: { fps: 9, pictures: walk(p, n) },
    });
    await opened(w);
  }
});

test('one large drawing on paper becomes a small mascot', async () => {
  /* a photo: Pip five times as large, on light ground that isn't quite even */
  const k = 5,
    from = look(BODY),
    big = blank(from.w * k, from.h * k);
  for (let y = 0; y < big.h; y++)
    for (let x = 0; x < big.w; x++) {
      const i = (Math.floor(y / k) * from.w + Math.floor(x / k)) * 4;
      big.data.set(
        from.data[i + 3] ? from.data.subarray(i, i + 4) : [244, 240 + ((x * 7 + y) % 5), 236, 255],
        (y * big.w + x) * 4,
      );
    }
  const back = backOf(big);
  assert.ok(back);
  assert.equal(backOf(from), null);
  const alone = trim(clearBack(big, back)),
    b = bounds(from);
  assert.equal(alone.w, (b[2] - b[0] + 1) * k);
  assert.equal(enlarged(alone), k);
  const small = fit(alone, b[3] - b[1] + 1);
  assert.ok(same(small, trim(from)), 'its own pixels again');
  assert.ok(
    new Set(Array.from({ length: small.w * small.h }, (_, i) => String(fewer(small, 6).data.subarray(i * 4, i * 4 + 4)))).size <=
      7,
  );
  const p = roomy(lined(small));
  await opened(
    Work.make({ id: 'one', name: 'One' }, [p.w, p.h], { idle: { pictures: [p] }, walk: { fps: 9, pictures: walk(p) } }),
  );
});

test('it finds the pictures on a sheet, and knows a single drawing when it sees one', async () => {
  const w = await Work.from(morel(), decode);
  assert.deepEqual(cellOf(w.sheet), [40, 40]);
  assert.deepEqual(
    rowsOf(w.sheet, [40, 40])
      .slice(0, 3)
      .map(r => r.count),
    [4, 6, 6].map((n, i) => w.count(['idle', 'walk', 'run'][i]) || n),
  );
  const mine = put(BODY);
  assert.deepEqual(cellOf(mine.sheet), [72, 72]);
  assert.equal(cellOf(look(BODY)), null);
});

test('a Codex pet turns into a plain sheet', async () => {
  const s = blank(1536, 1872),
    p = look(BODY);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 8; x++) lay(s, p, x * 192 + 60, y * 208 + 120);
  const { png } = await import('../site/workshop-sheet.mjs'),
    r = await open([{ name: 'spritesheet.png', bytes: await png(s) }], { decode }),
    w = await Work.from(r.file, decode);
  assert.deepEqual(w.cell, [64, 70]);
  assert.equal(w.raw.sheet.shrink, undefined);
  assert.equal(w.count('idle'), 6);
  await opened(w);
});

test('every idea works as it is, one after another on the same mascot', async () => {
  const w = put(BODY),
    { pack: before } = await opened(w);
  for (const [kind, list] of Object.entries(IDEAS))
    for (const { art = [], it } of list) {
      w.change(raw => {
        for (const a of art) w.small(a, ART[a]);
        (raw[kind] ||= []).push(structuredClone(it));
      });
      const { problems } = await opened(w);
      assert.deepEqual(problems, [], `${kind}: ${it.name || it.on}`);
    }
  const { pack } = await opened(w);
  assert.equal(pack.wear.length, before.wear.length + IDEAS.outfits.length);
  assert.equal(pack.acts.length, IDEAS.tricks.length);
  assert.equal(pack.reacts.length, IDEAS.when.length);
});
