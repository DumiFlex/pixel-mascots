/* The gallery: who is on the list, in which order, and where their pictures hang */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gallery } from '../desktop/main/gallery.js';
import { spreadsOf, thanksPages } from '../desktop/src/pictures/thanks.js';
import { createThanks } from '../desktop/src/thanks.js';
import { packs } from '../dist/pixel-mascots.mjs';
import { SCENES } from '../player/backgrounds/index.js';
import { framed, painting, plan, room } from '../player/gallery/draw.js';
import { LIST, LONG, PLACES, add, clean, dayOf, mascotOf, placeOf, remove } from '../player/gallery/list.js';
import { fill } from '../tools/gallery.mjs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'),
  names = raw => clean(raw).map(d => d.name),
  some = n => Array.from({ length: n }, (_, i) => ({ name: `n${i}`, on: '2027-01-01' }));

test('everybody is there in the order they came, however the file is sorted', () => {
  const donors = [
    { name: 'third', on: '2027-02-01' },
    { name: 'first', on: '2026-12-29' },
    { name: 'second', on: '2027-01-05' },
    { name: 'same day, later', on: '2027-01-05' },
    { name: 'no day' },
  ];
  assert.deepEqual(names({ donors }), ['first', 'second', 'same day, later', 'no day', 'third']);
  assert.equal(dayOf('2026-12-29'), '29/12/2026');
});

test('only what a page can show gets through, whatever is in the file', () => {
  for (const raw of [null, 5, [], {}, { donors: 'x' }, { donors: [null, 3, 'a'] }]) assert.deepEqual(clean(raw), []);
  const one = x => clean({ donors: [x] })[0];
  assert.deepEqual(one({ name: { a: 1 }, on: 'today', mascot: '../x', place: '<b>', github: 'a/b' }), {
    name: '',
    on: '',
    mascot: '',
    place: '',
    link: '',
  });
  assert.equal(one({ name: ' a\u202e\u0000\n  b\u200b ' }).name, 'a b');
  assert.equal(one({ name: `e${'\u0301'.repeat(40)}` }).name.length <= 3, true);
  assert.equal([...one({ name: '🦆'.repeat(90) }).name].length, LONG);
  assert.equal(one({ name: '<i>x|y' }).name, '<i>x|y', 'a page writes it as text');
  assert.equal(one({ github: 'Mira-7' }).link, 'https://github.com/Mira-7');
  for (const github of ['-a', 'a--b', 'a b', 'javascript:1', '//x.y', 'a'.repeat(40)]) assert.equal(one({ github }).link, '');
});

test('nobody’s picture changes when somebody else comes or goes', () => {
  const l = clean({ donors: some(30) }),
    less = clean({ donors: some(30).filter((_, i) => i !== 4) }),
    look = d => [mascotOf(d, packs).id, placeOf(d, SCENES)].join();
  for (const d of less) assert.equal(look(d), look(l.find(x => x.name === d.name)));
  assert.equal(mascotOf({ name: 'x', on: '', mascot: 'nook' }, packs).id, 'nook');
  assert.ok(mascotOf({ name: 'x', on: '', mascot: 'somebody-new' }, packs), 'an older app has somebody else instead');
  assert.ok(PLACES.every(x => SCENES.includes(x)));
});

test('the form puts a new name after everybody who came before', () => {
  const at = (raw, name, on, more) => fill(raw, { what: 'add', name, on, mascot: 'any', place: 'any', ...more }, '2027-03-01');
  let raw = at({ donors: [] }, 'Mira', '29/12/2026', { mascot: 'bruno' });
  raw = at(raw, 'Late', '');
  raw = at(raw, 'Early', '1.1.2027', { github: 'https://github.com/early/' });
  assert.deepEqual(names(raw), ['Mira', 'Early', 'Late']);
  assert.deepEqual(
    raw.donors.map(d => d.on),
    ['2026-12-29', '2027-01-01', '2027-03-01'],
  );
  assert.equal(clean(raw)[1].link, 'https://github.com/early');
  /* who doesn't mind isn't given what the others have */
  assert.equal(new Set(raw.donors.map(d => d.mascot)).size, 3);
  assert.equal(new Set(raw.donors.map(d => d.place)).size, 3);
  /* once more with the same name changes only what was filled in, and nobody moves */
  const again = at(raw, 'Early', '', { place: 'moon' });
  assert.deepEqual(again.donors[1], { ...raw.donors[1], place: 'moon' });
  assert.deepEqual(names(again), names(raw));
  for (const [name, more] of [
    ['', {}],
    ['x'.repeat(LONG + 1), {}],
    ['x', { github: 'a b' }],
    ['x', { on: '31.31.2027' }],
  ])
    assert.throws(() => fill(raw, { what: 'add', name, ...more }, '2027-03-01'));
});

test('taking somebody off leaves the others where they are, and nobody else becomes the very first', () => {
  const raw = { donors: some(3) };
  assert.deepEqual(names(remove(raw, 'n1')), ['n0', 'n2']);
  assert.deepEqual(names(fill(raw, { what: 'take off', name: ' n0 ' })), ['', 'n1', 'n2']);
  assert.equal(JSON.stringify(remove(raw, 'n0')).includes('n0'), false);
  assert.throws(() => remove(raw, 'n9'));
  assert.throws(() => remove({ donors: [{ on: '2027-01-01' }] }, ''));
  assert.throws(() => add(raw, { name: 'x', on: '' }));
});

test('the form offers every mascot and every place, and says no names', () => {
  const form = read('.github/workflows/gallery.yml'),
    offers = [...form.matchAll(/options: \[any, (.+)\]/g)].map(m => m[1].split(', ').sort());
  assert.deepEqual(offers, [packs.map(p => p.id).sort(), SCENES.filter(s => !/^room:|^throne$/.test(s)).sort()]);
  assert.ok(!/\$\{\{[^}]*inputs/.test(form), 'what is filled in would be written into the log');
});

test('a name is found however it is written, and the first is who came first, not who is first in the file', () => {
  const l = {
    donors: [
      { name: 'Tom', on: '2027-01-03' },
      { name: 'Mira', on: '2026-12-29' },
    ],
  };
  assert.deepEqual(names(remove(l, 'mira')), ['', 'Tom']);
  assert.deepEqual(names(remove(l, ' TOM ')), ['Mira']);
  assert.deepEqual(names(add(l, { name: 'MIRA', on: '2027-05-05' })), ['MIRA', 'Tom']);
});

test('every picture hangs in a room of its own size, beside the others, as you read', () => {
  for (const w of [214, 240, 260, 384, 512, 640, 960, 1280])
    for (const n of [1, 2, 3, 6, 13, 14, 40]) {
      const rooms = plan(w, n);
      assert.equal(rooms.flat().length, n, `${n} at ${w}`);
      for (const l of rooms)
        l.forEach((a, i) => {
          for (const q of [a, a.plate]) assert.ok(q.x >= 1 && q.x + q.w <= w - 1, `${n} at ${w}: over the edge`);
          for (const b of l.slice(0, i)) {
            const [p, q] = [a, b].map(s => ({ l: s.x - 4, r: s.x + s.w + 4, t: s.y - 4, b: s.plate.y + s.plate.h }));
            assert.ok(p.l >= q.r || p.r <= q.l || p.t >= q.b || p.b <= q.t, `${n} at ${w}: one on the other`);
            if (!b.large) assert.ok(a.y > b.y || (a.y === b.y && a.x > b.x), 'in order');
          }
        });
    }
});

test('it can be drawn before the mascots are there, with nobody on the list, and with everybody', () => {
  const donors = clean({ donors: [{ name: 'Mira', on: '2026-12-29' }, ...some(9)] });
  for (const l of [[], donors])
    for (const who of [null, packs]) {
      const [spots] = plan(640, l.length + 1),
        p = room(640, 0, spots, l, who);
      assert.ok(p.data.every((v, i) => i % 4 !== 3 || v === 255), 'no hole in it'); // prettier-ignore
    }
  /* Bruno is king unless the first one wanted somebody else */
  const drawn = [];
  const spy = packs.map(p => ({ ...p, draw: (...a) => (drawn.push(p.id), p.draw(...a)) })),
    p = room(320, 0, plan(320, 1)[0], donors, null);
  painting(p, 20, 20, 176, 104, donors[0], spy);
  painting(p, 20, 20, 176, 104, { ...donors[0], mascot: 'moby' }, spy);
  assert.deepEqual(drawn, ['bruno', 'gus', 'rollo', 'moby', 'gus', 'rollo']);
  drawn.length = 0;
  framed(p, 20, 20, 54, 50, { ...donors[1], mascot: 'nimbo' }, spy);
  assert.deepEqual(drawn, ['nimbo']);
});

/* ---- in the book ---- */
const kept = () => {
    const m = new Map();
    return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  },
  asker = (over = {}) => {
    const x = { at: 1e12, asked: 0, told: 0, on: true, kept: kept(), list: { donors: some(2) }, ...over };
    x.make = () => {
      const t = createThanks({
        wait: 1e6,
        now: () => x.at,
        kept: x.kept,
        wanted: () => x.on,
        tell: () => x.told++,
        async ask() {
          x.asked++;
          if (!x.list) throw new Error('no connection');
          return x.list;
        },
      });
      t.stop();
      return t;
    };
    return x;
  };
test('the app asks once a day, only when it may, and remembers who was there', async () => {
  const x = asker({ on: false }),
    a = x.make();
  await a.look();
  assert.deepEqual([x.asked, a.known], [0, false], 'switched off');
  x.on = true;
  await Promise.all([a.look(), a.look()]);
  assert.deepEqual([x.asked, x.told, a.known, a.donors.length], [1, 1, true, 2]);
  x.at += 23 * 36e5;
  const b = x.make();
  await b.look();
  assert.deepEqual([x.asked, b.donors.length], [1, 2], 'not again on the same day, also after a new start');
  x.at += 2 * 36e5;
  x.list = null;
  await b.look();
  assert.deepEqual([x.asked, b.donors.length], [2, 2], 'without a connection they stay');
  await b.look();
  assert.equal(x.asked, 2);
  x.at += 36e5;
  x.list = { donors: [] };
  await b.look();
  assert.deepEqual([x.asked, b.donors.length, b.known], [3, 0, true], 'an hour later once more, and who was taken off is gone');
});
test('something broken that was kept does no harm', () => {
  for (const s of ['', '{', 'null', '3', '{"list":7}']) assert.deepEqual(asker({ kept: { getItem: () => s } }).make().donors, []);
});
test('the app only takes a list from GitHub that can be one', async () => {
  const says = (status, text) => async url => {
    assert.equal(url, LIST);
    return { status, ok: status === 200, text: async () => text };
  };
  assert.deepEqual(await gallery(says(200, '{"donors":[]}')), { donors: [] });
  assert.deepEqual(await gallery(says(404, 'not found')), { donors: [] }, 'nobody yet');
  await assert.rejects(gallery(says(500, '')));
  await assert.rejects(gallery(says(200, 'x'.repeat(300001))));
  await assert.rejects(gallery(says(200, '<html>')));
});
test('in the book everybody has one frame, in order, and the last one is free', () => {
  const does = {
      measureText: x => ({ width: x.length * 5 }),
      getImageData: (_x, _y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    },
    c = new Proxy(does, { get: (o, k) => o[k] || (() => {}), set: () => true });
  globalThis.document ??= { createElement: () => ({ getContext: () => c }) };
  globalThis.ImageData ??= class {};
  const t = (k, x) => (x ? `${k} ${x.name}` : k),
    pages = (donors, i, says = []) => thanksPages({ donors, packs, i, says, half: false }, t);
  for (const n of [0, 1, 9, 10, 27, 28, 60]) {
    const donors = clean({ donors: some(n) }),
      all = Array.from({ length: spreadsOf(n) }, (_, i) => pages(donors, i).names);
    assert.deepEqual(all.flat(), [...donors.map(d => d.name), n ? 'thanks_you' : 'thanks_free'], `${n}`);
    assert.ok(
      all.every(l => l.length),
      `${n}: no empty pages`,
    );
  }
  const linked = pages(clean({ donors: [{ name: 'a', github: 'a' }, { name: 'b' }] }), 0).spots.map(s => s.does);
  assert.deepEqual(
    linked.filter(d => d.visit || d.tip),
    [{ visit: 'https://github.com/a' }, { tip: true }],
  );
  const none = pages([], 0, ['not here yet']);
  assert.ok(!none.spots.some(s => s.does.tip), 'nobody is told that the first place is free before we know');
});
