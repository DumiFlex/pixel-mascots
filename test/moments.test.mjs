/* The moments you keep: what goes into the book, what comes out of a backup, and how it is spread over the pages. How the
   pictures look is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import * as backups from '../desktop/main/backup.js';
import { cleanOwn, files } from '../desktop/main/files.js';
import { cleanMoment, journal } from '../desktop/main/journal.js';
import { fileName, kindOf } from '../desktop/main/pictures.js';
import { createDiary, dayKey, known, news } from '../desktop/src/diary.js';
import * as clothes from '../desktop/src/pictures/clothes.js';
import { lookOf, wornBy } from '../desktop/src/pictures/facts.js';
import { apart, hidden } from '../desktop/src/pick.js';
import { gif } from '../desktop/src/pictures/gif.js';
import { stageIn } from '../desktop/src/pictures/cut.js';
import { partsOf } from '../desktop/src/pictures/poses.js';
import { share } from '../desktop/src/pictures/share.js';
import { shortcutOf } from '../desktop/src/settings.js';
import { cardsOf, daysOf, fill } from '../desktop/src/shelves.js';
import { WORDS as OWN } from '../desktop/src/words.js';
import { WORDS as SHARED } from '../plugin/src/words.js';
import { backgrounds, packs } from '../dist/pixel-mascots.mjs';

const WORDS = { ...SHARED, ...OWN };

const PNG = 'data:image/png;base64,iVBORw0KGgo=',
  AT = +new Date(2026, 11, 26, 21, 5),
  id = n => n.toString(16).padStart(12, '0');
const moment = (n, more) => ({
  id: id(n),
  at: AT + n,
  kind: 'everyday',
  of: 'idle',
  by: 'gus',
  who: ['gus'],
  name: 'Hello there',
  names: ['Gus'],
  box: [100, 60, 150, 110],
  ground: 110,
  as: 'card',
  cuts: [PNG, PNG],
  ms: [60, 60],
  still: 1,
  ...more,
});
const folder = t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'moments-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};
const names = b => b.all().moments.map(m => m.id);

test('a moment is still there the next time, and gone with its pictures when you take it out', t => {
  const dir = folder(t),
    b = journal(dir);
  assert.equal(b.add(moment(1, { fresh: true })), true);
  assert.equal(b.add(moment(2)), true);
  assert.equal(b.add(moment(2)), false, 'the same one twice');
  b.change(id(1), { as: 'postcard', fresh: false });
  b.day('2026-12-26', { note: 'A good day' });
  const again = journal(dir);
  assert.deepEqual(names(again), [id(1), id(2)]);
  assert.deepEqual([again.all().moments[0].as, again.all().moments[0].fresh], ['postcard', false]);
  assert.equal(again.all().days['2026-12-26'].note, 'A good day');
  assert.deepEqual(again.film(id(1)), { cuts: [PNG, PNG], ms: [60, 60], still: 1 });
  assert.equal('cuts' in again.all().moments[0], false, 'the list has no pictures in it');
  again.remove(id(1));
  assert.deepEqual(names(journal(dir)), [id(2)]);
  assert.deepEqual(
    fs.readdirSync(path.join(dir, 'moments')).filter(f => f.startsWith(id(1))),
    [],
  );
});

test('only a real moment gets into the book', t => {
  const b = journal(folder(t));
  for (const bad of [
    null,
    { id: '../../x' },
    moment(1, { id: '../settings' }),
    moment(1, { kind: 'gold' }),
    moment(1, { at: 9e99 }),
    moment(1, { who: [] }),
    moment(1, { box: [1] }),
    moment(1, { cuts: [] }),
    moment(1, { cuts: ['https://example.com/a.png'] }),
    moment(1, { cuts: ['data:image/svg+xml;base64,AAAA'] }),
  ])
    assert.equal(b.add(bad), false, JSON.stringify(bad)?.slice(0, 90));
  assert.equal(b.film('../settings'), null);
  b.day('../settings', { note: 'x' });
  assert.deepEqual(b.all(), { moments: [], days: {} });
  assert.equal(cleanMoment(moment(1, { name: 'x'.repeat(500), more: 1 })).name.length, 80);
  assert.equal('more' in cleanMoment(moment(1, { more: 1 })), false);
});

test('a moment keeps the background you chose for it', t => {
  const dir = folder(t),
    b = journal(dir);
  b.add(moment(1, { back: 'pond' }));
  b.add(moment(2));
  b.change(id(1), { back: 'room:gus' });
  b.change(id(1), { as: 'photo' });
  assert.deepEqual(
    journal(dir)
      .all()
      .moments.map(m => m.back),
    ['room:gus', undefined],
  );
  for (const back of ['../x', 'Room', 'room:', 7, null])
    assert.equal('back' in cleanMoment(moment(3, { back })), false, String(back));
  /* what isn't drawn here is somewhere that is */
  assert.equal(lookOf(moment(1, { back: 'moon' })).scene, 'moon');
  assert.equal(lookOf(moment(1, { back: 'constructor' })).scene, 'pond');
  assert.equal(lookOf(moment(1, { by: 'somebody' })).scene, 'meadow');
});

test('a picture somebody took waits a week for your answer, and what you choose for it stays', t => {
  const dir = folder(t),
    b = journal(dir, AT);
  assert.ok(b.add(moment(1, { waits: true, taker: 'rollo' })));
  assert.ok(b.add(moment(2, { waits: true, taker: 'nook' })));
  assert.ok(b.add(moment(3)));
  b.change(id(2), { waits: false, pic: 0, name: 'Our best one', by: 'nobody' });
  const [, two] = journal(dir, AT + 6 * 864e5).all().moments;
  assert.deepEqual([two.waits, two.pic, two.name, two.taker, two.by], [undefined, 0, 'Our best one', 'nook', 'gus']);
  b.change(id(2), { name: '' });
  assert.equal(b.all().moments[1].name, 'Our best one', 'it always has a name');
  assert.deepEqual(names(journal(dir, AT + 8 * 864e5)), [id(2), id(3)]);
  assert.ok(!fs.existsSync(path.join(dir, 'moments', `${id(1)}.json`)), 'its pictures are gone as well');
  assert.ok(b.add(moment(4, { waits: true, first: true })));
  assert.ok(names(journal(dir, AT + 60 * 864e5)).includes(id(4)), 'the first of an easter egg waits as long as it takes');
});
test('a card has a word for everything on it', () => {
  for (const x of ['when', 'where', 'wears', 'everyday', 'season', 'together', 'egg']) assert.ok(WORDS[`card_${x}`], x);
});

test('a backup brings everything back, and nothing of what was there stays', t => {
  const [from, to] = [folder(t), folder(t)],
    a = files(from),
    one = journal(from);
  a.write('settings', { on: true, size: 'large' });
  a.write('save', { pets: { gus: { xp: 5 } } });
  a.write('app', { pointer: true, keys: { away: 'Ctrl+Alt+M' } });
  one.add(moment(1));
  one.day('2026-12-26', { note: 'Snow' });
  const bytes = backups.packed(a, one, '0.1.0', AT);

  const b = files(to),
    two = journal(to);
  two.add(moment(7));
  two.day('2026-12-01', { note: 'Old' });
  const x = backups.unpacked(bytes);
  assert.equal(x.at, AT);
  backups.restore(x, b, two, AT);
  assert.deepEqual(b.read('settings'), { on: true, size: 'large' });
  assert.deepEqual(b.read('save'), { pets: { gus: { xp: 5 } } });
  assert.equal(cleanOwn(b.read('app')).keys.away, 'Ctrl+Alt+M');
  const again = journal(to);
  assert.deepEqual(names(again), [id(1)]);
  assert.deepEqual(Object.keys(again.all().days), ['2026-12-26']);
  assert.equal(again.film(id(1)).cuts.length, 2);
  assert.equal(fs.existsSync(path.join(to, 'moments', `${id(7)}.json`)), false);
});

test('a backup a week, the last three, and never less than there were when one fails', t => {
  const dir = path.join(folder(t), 'backups'),
    w = backups.weekly(dir),
    day = n => +new Date(2026, 11, n, 18);
  assert.deepEqual([w.list(), w.due(day(1))], [[], true]);
  for (const n of [1, 8, 15, 22]) w.keep(Buffer.from(`${n}`), day(n));
  assert.deepEqual(w.list(), ['2026-12-22', '2026-12-15', '2026-12-08']);
  assert.deepEqual([w.due(day(28)), w.due(day(29)), w.due(day(2))], [false, true, true]);
  fs.writeFileSync(path.join(dir, 'mine.mascots'), 'x');
  assert.equal(w.list().length, 3, 'a file somebody put there is none of them, and stays');
  assert.equal(fs.readFileSync(w.at('2026-12-15'), 'utf8'), '15');
  assert.equal(w.at('../save'), '');
  fs.mkdirSync(path.join(dir, '2026-12-29.mascots.new'));
  assert.throws(() => w.keep(Buffer.from('29'), day(29)));
  assert.equal(w.list().length, 3);
});

test('a picture knows the poses it was drawn from, and goes without when something is wrong with them', t => {
  const [from, to] = [folder(t), folder(t)],
    m = [1, 0, 0, 1, 12, 40.5],
    gus = { pet: 'gus', shown: ['honk', 12, { hat: 'santa', dir: -1 }], wears: ['santa', 'white'], m },
    frame = [
      gus,
      { thing: 0, m, clip: [0, 0, 5, 9], fade: 0.5 },
      { text: '♪', colour: 'red', size: 9.5, m },
      { colour: 'red', wide: 2, tall: 2, m },
    ],
    poses = { things: [PNG], frames: [frame, [gus]] },
    one = journal(from);
  assert.equal(one.add(moment(1, { poses })), true);
  assert.deepEqual(journal(from).film(id(1)).poses, poses);
  assert.equal('poses' in one.all().moments[0], false, 'the list has none in it');
  files(from).write('settings', { on: true });
  files(from).write('save', { pets: {} });
  const two = journal(to);
  backups.restore(backups.unpacked(backups.packed(files(from), one, '0.1.0', AT)), files(to), two, AT);
  assert.deepEqual(two.film(id(1)).poses, poses, 'and they are in the backup');

  const wrong = [
    { things: [PNG], frames: [frame] }, // fewer than there are pictures
    { things: [], frames: [frame, []] }, // a thing that isn't there
    { things: ['data:text/html,x'], frames: [[], []] },
    { things: [], frames: [[{ ...gus, m: [1, 2] }], []] },
    { things: [], frames: [[{ ...gus, shown: ['honk'] }], []] },
  ];
  wrong.forEach((poses, i) => {
    assert.equal(one.add(moment(10 + i, { poses })), true, 'the picture itself is fine');
    assert.equal('poses' in one.film(id(10 + i)), false);
  });
});

test('what you put on somebody in a picture stays, and so does how it was', t => {
  const from = folder(t),
    one = journal(from),
    first = one.all().moments.length;
  assert.equal(first, 0);
  one.add(moment(1, { box: [40, 60, 120, 160], wears: '' }));
  const was = { box: [40, 60, 120, 160], wears: '' };
  one.change(id(1), { clothes: { gus: 'sailor+scarf' }, was, box: [40, 50, 120, 160], wears: 'sailor hat' });
  const [m] = journal(from).all().moments;
  assert.deepEqual([m.clothes, m.was, m.box, m.wears], [{ gus: 'sailor+scarf' }, was, [40, 50, 120, 160], 'sailor hat']);
  one.change(id(1), { clothes: {}, was: null, ...was });
  const [back] = journal(from).all().moments;
  assert.deepEqual([back.clothes, back.was, back.box, back.wears], [undefined, undefined, was.box, '']);
  for (const bad of [{ gus: '<b>' }, { gus: 7 }, 'sailor', [1], null])
    assert.equal('clothes' in cleanMoment({ ...m, clothes: bad }), false);
  assert.equal('clothes' in cleanMoment({ ...m, was: null }), false, 'without a way back it is as it was');
});

test('the wardrobe has only what is theirs, and what the picture shows', () => {
  const gus = packs.find(p => p.id === 'gus'),
    kinds = (...x) =>
      Object.fromEntries(clothes.racks(gus, id => ['sailor', 'santa'].includes(id), ...x).map(([k, l]) => [k, l.map(i => i.id)]));
  const bare = gus.wear[0].id;
  assert.deepEqual(Object.keys(kinds()), ['head']);
  assert.deepEqual(kinds().head.sort(), [bare, 'sailor', 'santa'].sort());
  assert.ok(kinds('tophat').head.includes('tophat'), 'what they wear in it is there too');

  const now = clothes.change(gus, bare, 'head', 'sailor');
  assert.equal(now, 'sailor');
  assert.ok(clothes.wearsIt(gus, now, 'head', 'sailor') && !clothes.wearsIt(gus, now, 'head', bare));
  assert.equal(clothes.change(gus, now, 'head', bare), bare, 'the first one takes it off');
  assert.equal(wornBy(gus, now), 'sailor hat');
  assert.equal(wornBy(gus, bare), '');
});

test('somebody who loses the hat in the middle of a picture loses the new one too', () => {
  const gus = packs.find(p => p.id === 'gus'),
    bare = gus.wear[0].id;
  assert.equal(clothes.instead(gus, 'santa', 'sailor', 'santa'), 'sailor');
  assert.equal(clothes.instead(gus, 'santa', 'sailor', bare), bare);
  assert.equal(clothes.instead(gus, 'santa', 'sailor', 'tophat'), 'tophat', 'one of a friend stays');
});

test('a picture is drawn again in other clothes, and nobody is cut off at the side', () => {
  const gus = packs.find(p => p.id === 'gus'),
    bare = gus.wear[0].id,
    of = () => gus,
    colour = gus.colours[0].id,
    film = (x, own = {}) => ({
      still: 0,
      cuts: [0],
      poses: {
        things: [],
        frames: [
          [
            {
              pet: 'gus',
              shown: ['idle', 0, { ...gus.dress(bare, colour), dir: -1, ...own }],
              wears: [bare, colour],
              m: [1, 0, 0, 1, x, 90],
            },
          ],
        ],
      },
    });
  const [plain] = clothes.parts(film(100), 0, {}, [], of),
    [hat] = clothes.parts(film(100), 0, { gus: 'tophat' }, [], of);
  assert.equal(hat.wears[0], 'tophat');
  assert.equal(hat.shown[2].dir, -1, 'the pose stays');
  assert.equal(hat.m[4], 100);
  const top = p => clothes.places([p])[0][1][1];
  assert.ok(top(hat) < top(plain), 'a hat makes them taller');
  assert.deepEqual(clothes.boxWith([90, 150, 150, 160], [hat])[1], Math.round(top(hat)));

  /* right at the edge, where something wider would be cut */
  const right = x => clothes.places(clothes.parts(film(100), 0, x, [], of))[0][1][2],
    edge = 100 + 264 - right({}),
    wide = gus.wear.find(w => right({ gus: w.id }) > right({})),
    [moved] = clothes.parts(film(edge), 0, { gus: wide.id }, [], of);
  assert.ok(moved.m[4] < edge);
  assert.equal(clothes.places([moved])[0][1][2], 264);

  /* a scene that dresses them itself */
  const list = clothes.racks(gus, () => true).find(([k]) => k === 'full')[1],
    [hero] = clothes.parts(film(100, { outfit: 'caped' }), 0, {}, [], of);
  assert.equal(clothes.shows(plain, bare, 'full', list), true);
  assert.equal(clothes.shows(hero, bare, 'full', list), false);
});

test('another file is no backup', () => {
  const zip = x => gzipSync(JSON.stringify(x));
  for (const bad of [
    Buffer.from('hello'),
    gzipSync('hello'),
    zip(null),
    zip({ what: 'something else' }),
    zip({ what: 'pixel-mascots-backup', form: 1 }),
    zip({ what: 'pixel-mascots-backup', form: 2, save: {}, settings: {} }),
  ])
    assert.equal(backups.unpacked(bad), null);
});

test('only pictures are saved, under a name Windows takes', () => {
  assert.equal(kindOf(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1])), 'png');
  assert.equal(kindOf(new TextEncoder().encode('GIF89a…')), 'gif');
  assert.equal(kindOf(new TextEncoder().encode('MZ')), null);
  assert.equal(kindOf('GIF89a'), null);
  assert.equal(fileName('Gus, “What?” 26/12'), 'Gus, “What” 2612');
  assert.equal(fileName('..\\..\\Startup\\x'), 'Startupx');
  for (const x of ['', '...', null, '\n']) assert.equal(fileName(x), 'Pixel Mascots');
});

test('a shortcut has Ctrl or Alt in it, and there is none from the start', () => {
  assert.deepEqual(cleanOwn({}).keys, { away: '', keep: '' });
  const key = (code, more) => shortcutOf({ code, ...more });
  assert.equal(key('KeyM', { ctrlKey: true, altKey: true }), 'Ctrl+Alt+M');
  assert.equal(key('F9', { altKey: true, shiftKey: true }), 'Alt+Shift+F9');
  assert.equal(key('Digit3', { ctrlKey: true }), 'Ctrl+3');
  for (const x of [
    key('KeyM', {}),
    key('KeyM', { shiftKey: true }),
    key('ControlLeft', { ctrlKey: true }),
    key('F13', { altKey: true }),
  ])
    assert.equal(x, '');
  const kept = away => cleanOwn({ keys: { away } }).keys.away;
  for (const x of ['Ctrl+Alt+M', 'Alt+Shift+F9', 'Ctrl+3']) assert.equal(kept(x), x);
  for (const x of ['M', 'Shift+M', 'F5', 'Ctrl+', 'Ctrl+F13', 'Super+L', 5]) assert.equal(kept(x), '');
});

test('two pages have one large photo and up to three small ones, or a wide one', () => {
  const wide = x => x === 'W',
    of = s => share([...s], wide).map(l => l.join(''));
  assert.deepEqual(of(''), ['']);
  assert.deepEqual(of('aaaaa'), ['aaaa', 'a']);
  assert.deepEqual(of('WaWa'), ['Wa', 'Wa']);
  assert.deepEqual(of('aWaa'), ['aWa', 'a']);
  assert.deepEqual(of('WWW'), ['WW', 'W']);
});

test('the days are in order, also those without a photo', () => {
  const l = daysOf(
    {
      moments: [moment(5), moment(1), moment(2, { at: +new Date(2026, 11, 24, 9) })],
      days: { '2026-12-25': { note: 'x' } },
    },
    dayKey,
  );
  assert.deepEqual(
    l.map(x => [x.day, x.moments.map(m => m.id)]),
    [
      ['2026-12-24', [id(2)]],
      ['2026-12-25', []],
      ['2026-12-26', [id(1), id(5)]],
    ],
  );
});

test('an easter egg has a pocket of its own, and a wide card takes two', () => {
  const eggs = Array.from({ length: 8 }, (_, i) => ({ id: `e${i}` })),
    egg = (n, of, by = 'gus') => moment(n, { kind: 'egg', of, by, who: [by] }),
    l = cardsOf([egg(1, 'e6'), egg(2, 'e6'), egg(3, 'e1', 'rollo'), moment(4, { who: ['rollo', 'gus'] })], 'gus', eggs);
  assert.equal(l.length, 2);
  assert.equal(l[0].got, 1);
  assert.deepEqual([l[1].eggs[0].nr, l[1].eggs[0].m.id], [7, id(1)]);
  assert.deepEqual(l[1].eggs.slice(2), [null, null, null, null]);
  assert.deepEqual(
    l[0].rest.filter(Boolean).map(m => m.id),
    [id(4), id(2)],
    'the newest first, and the second time is one more card',
  );
  const w = moment(9, { box: [0, 0, 200, 90] }),
    s = moment(8);
  assert.deepEqual(fill([s, s, w]), [[s, s, null, w, null]]);
  assert.deepEqual(fill([s, s, w, s]), [[s, s, s, w, null]], 'a small one goes where a wide one has no room');
  assert.deepEqual(fill([]), [Array(6).fill(null)]);
  /* whatever is caught, no page has more on it than it has pockets, and nobody is left out */
  for (let bits = 0; bits < 256; bits++) {
    const got = eggs.flatMap((e, i) => (bits & (1 << i) ? [{ ...egg(20 + i, e.id), box: [0, 0, 200, 90] }] : [])),
      pages = cardsOf(got, 'gus', eggs).map(p => p.eggs),
      size = x => (x?.m ? 2 : 1);
    for (const p of pages)
      assert.equal(
        p.reduce((n, x) => n + size(x), 0),
        6,
        bits,
      );
    assert.deepEqual(
      new Set(
        pages
          .flat()
          .filter(Boolean)
          .map(x => x.nr),
      ).size,
      8,
    );
  }
});

test('the diary has what is new, once, and leaves out who has only just moved in', () => {
  const pack = i => packs.find(p => p.id === i),
    gus = pack('gus'),
    t = (k, v) => Object.entries(v || {}).reduce((s, [a, b]) => s.replace(`{${a}}`, b), WORDS[k]),
    has = more => ({ pets: { gus: { secrets: [], xp: 0, n: {}, ...more } } }),
    food = gus.foods[0],
    say = { pack, nameOf: i => pack(i).name, t };
  const l = news(
    known(has()),
    known({
      pets: { ...has({ secrets: [gus.secrets[0].id], xp: 1e4, n: { [`feed:${food.id}`]: 1 } }).pets, rollo: { secrets: ['x'] } },
    }),
    say,
  );
  assert.deepEqual(
    l.map(x => x[0]),
    ['egg', 'star', 'heart'],
  );
  assert.ok(l[0][1].includes(gus.secrets[0].name));

  const days = {},
    store = { save: has(), subscribe() {}, pack, nameOf: say.nameOf },
    diary = createDiary({ store, t, days: () => days, write: (d, v) => (days[d] = { ...days[d], ...v }), now: () => AT });
  store.save = has({ secrets: gus.secrets.slice(0, 7).map(s => s.id), xp: 1e4 });
  diary.look();
  diary.look();
  assert.equal(days['2026-12-26'].lines.length, 5);
  assert.ok(days['2026-12-26'].lines.every(x => x[0] === 'egg'));
  diary.worked(25);
  diary.worked(50);
  assert.equal(days['2026-12-26'].minutes, 75);
});

/* the pictures of a GIF as another program would see them: [[red, green, blue] of every pixel, how long] */
function played(b) {
  const word = i => b[i] | (b[i + 1] << 8),
    [w, h, most] = [word(6), word(8), 2 << (b[10] & 7)],
    colour = i => b.subarray(13 + i * 3, 16 + i * 3).join(),
    all = Array(w * h).fill(''),
    out = [];
  let i = 13 + most * 3,
    [wait, clear] = [0, -1];
  while (b[i] !== 0x3b) {
    if (b[i] === 0x21) {
      if (b[i + 1] === 0xf9) [wait, clear] = [word(i + 4), b[i + 3] & 1 ? b[i + 6] : -1];
      for (i += 2; b[i]; i += b[i] + 1);
      i++;
      continue;
    }
    const [x, y, wide] = [word(i + 1), word(i + 3), word(i + 5)],
      least = b[i + 10],
      data = [];
    for (i += 11; b[i]; i += b[i] + 1) data.push(...b.subarray(i + 1, i + 1 + b[i]));
    i++;
    const [CLEAR, END] = [1 << least, (1 << least) + 1];
    let [size, codes, was, at, n] = [least + 1, [], null, 0, 0];
    for (;;) {
      let c = 0;
      for (let k = 0; k < size; k++, at++) c |= ((data[at >> 3] >> (at & 7)) & 1) << k;
      if (c === END) break;
      if (c === CLEAR) {
        codes = Array.from({ length: CLEAR + 2 }, (_, k) => [k]);
        [size, was] = [least + 1, null];
        continue;
      }
      const l = codes[c] || [...was, was[0]];
      if (was && codes.length < 4096) codes.push([...was, l[0]]);
      if (codes.length === 1 << size && size < 12) size++;
      was = l;
      for (const v of l) {
        if (v !== clear) all[(y + Math.floor(n / wide)) * w + x + (n % wide)] = colour(v);
        n++;
      }
    }
    out.push([[...all], wait]);
  }
  return out;
}
test('a GIF shows every picture as it was, for as long as it should', async () => {
  const [w, h] = [97, 61],
    ms = [100, 40, 250],
    at = f => {
      if (f >= ms.length) return null;
      const px = new Uint8ClampedArray(w * h * 4);
      for (let i = 0; i < w * h; i++)
        px.set([((i * 7919) % 11) * 20, i % w > 30 + f * 20 ? 90 : 10, (i >> 6) % 3 ? 200 : 0, 255], i * 4);
      return px;
    },
    b = await gif(w, h, at, ms),
    seen = played(b);
  assert.equal(kindOf(b), 'gif');
  assert.deepEqual(
    seen.map(x => x[1]),
    [10, 4, 25],
  );
  for (const [f, [l]] of seen.entries()) {
    const px = at(f);
    assert.ok(
      l.every((c, i) => c === px.subarray(i * 4, i * 4 + 3).join()),
      `picture ${f}`,
    );
  }
});

test('the page may only ask for what the app answers', () => {
  const read = f => fs.readFileSync(new URL(`../desktop/${f}`, import.meta.url), 'utf8'),
    main = read('main/main.js'),
    pre = read('main/preload.cjs');
  for (const [, what] of pre.matchAll(/invoke\('(\w+)'/g))
    assert.match(main, new RegExp(`(handle|answer)\\(\\s*'${what}'`), what);
});

/* somebody of 20 by 20, all of it drawn, that looks to the left */
const block = {
  W: 20,
  H: 20,
  feet: { x: 10, y: 20 },
  body: { w: 20, h: 20 },
  mouth: [6, 8],
  draw: () => new Uint32Array(400).fill(9),
};
const crowd = (...at) => ({
  on: { kind: 'group', id: 'x', by: 'p0', with: at.slice(1).map((_, i) => `p${i + 1}`) },
  crew: at.map((x, i) => ({ id: `p${i}`, x: x + 10, y: 100, half: 10, high: 20 })),
  parts: at.map((x, i) => ({ pet: `p${i}`, pack: block, shown: ['idle', 0, { dir: -1 }], m: [1, 0, 0, 1, x, 80] })),
});
test('nobody hides anybody else in a picture', () => {
  const m = crowd(0, 6, 60),
    all = l => Object.values(hidden(l[0].parts)).flat();
  assert.ok(hidden(m.parts).p0[0] > 0.6, 'the second one stands in front of the first');
  assert.deepEqual(hidden(m.parts).p2, [0, 0]);
  const l = apart([m, m], 0);
  assert.ok(all(l).every(v => v <= 0.06));
  assert.ok(
    l.every(q => q.parts[1].m[4] === l[0].parts[1].m[4]),
    'as far in all pictures of it, so nobody jumps',
  );
  assert.ok(
    l[0].parts.every((p, i) => !i || p.m[4] > l[0].parts[i - 1].m[4]),
    'and in the same order',
  );
  assert.equal(l[0].crew[1].x - l[0].parts[1].m[4], 10);
});
test('who can be seen stays where they are, and so do they with no room for more', () => {
  const free = [crowd(0, 30, 60)];
  assert.equal(apart(free, 0), free);
  const full = apart([crowd(...Array.from({ length: 12 }, (_, i) => i * 14))], 0)[0],
    xs = full.parts.map(p => p.m[4]);
  assert.ok(Math.max(...xs) + 20 - Math.min(...xs) <= 254);
  assert.ok(
    Object.values(hidden(full.parts)).every(([, face]) => face <= 0.12),
    'every face is seen',
  );
});
test('what lies between them goes along', () => {
  const m = crowd(0, 6),
    ball = { px: new Uint32Array(4).fill(1), w: 2, h: 2, m: [1, 0, 0, 1, 24, 98] },
    q = apart([{ ...m, parts: [...m.parts, ball] }], 0)[0];
  assert.equal(q.parts[2].m[4] - 24, q.parts[1].m[4] - 6);
});

test('an easter egg with a scene is kept with that scene, and one that knows none is where it always was', () => {
  const stage = { scene: 'savanna', x: 132, flip: false },
    kept = cleanMoment(moment(1, { back: 'beach', stage: { ...stage, more: 1 } }));
  assert.deepEqual(kept.stage, stage);
  assert.deepEqual(lookOf(kept).stage, stage);
  assert.equal(lookOf({ ...kept, stage: { ...stage, scene: 'nowhere' } }).stage, undefined);
  assert.equal(lookOf(cleanMoment(moment(1, { back: 'beach' }))).scene, 'beach');
  assert.equal('stage' in cleanMoment(moment(1, { stage: { scene: '../x', x: 1 } })), false);
  const { STAGES } = backgrounds;
  for (const s of STAGES) assert.ok(WORDS[`stage_${s}`], `${s} has no name for the back of a card`);
});
test('what is cut out of an easter egg is the mascot and not the frame around it', () => {
  const bruno = packs.find(p => p.id === 'bruno'),
    on = { run: {}, by: 'bruno', kind: 'egg', id: 'cub', with: [] },
    f = bruno.intro('cub') + 40,
    who = { id: 'bruno', x: 200, y: 200, floor: 200, half: 20, high: 30 },
    m = { on, crew: [who], parts: [], stages: [{ by: 'bruno', x: 200, scene: 'savanna', on: 0.5, flip: false }] },
    at = { who: ['bruno'], left: 60 };
  assert.equal(stageIn([m], at, 'bruno').on, 0.5);
  assert.equal(stageIn([m], { who: ['gus'] }, 'gus'), undefined, 'somebody else stands in front of their own background');
  const [part] = partsOf([{ pet: 'bruno', shown: ['cub', f, {}], wears: ['plain'], m: [1, 0, 0, 1, 0, 0] }], [], () => bruno);
  assert.equal(part.shown[2].solo, true, 'an old one gets no scene when somebody in it changes clothes');
});
