/* A video with the sound of the mascots: what they make is written down, and the file around it is one that plays. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Dial, RATE, Tape, begins, level } from '../desktop/src/tape.js';
import { keepSound, lead, mp4, openSound } from '../desktop/src/movie.js';
import { cleanFilm } from '../desktop/main/journal.js';
import { kindOf } from '../desktop/main/pictures.js';

test('a volume that fades is where it should be at any moment, and goes on from there', () => {
  const d = new Dial(1);
  d.setTargetAtTime(0, 10, 0.1);
  d.setTargetAtTime(0, 10.2, 0.1); // the same again is not another one
  assert.equal(d.goes.length, 1);
  assert.equal(d.at(9), 1);
  assert.ok(Math.abs(d.at(10.1) - Math.exp(-1)) < 1e-9);
  assert.ok(d.at(12) < 1e-6);
  d.setTargetAtTime(1, 10.1, 0.1);
  assert.ok(d.at(11) > 0.99);
  const real = { value: 0, l: [], setTargetAtTime: (...a) => real.l.push(a) };
  d.onto(real, 10.05);
  assert.ok(real.value > 0.6 && real.value < 0.61);
  assert.deepEqual(
    real.l.map(([to, at]) => [to, Math.round(at * 100) / 100]),
    [
      [0, 0],
      [1, 0.05],
    ],
  );
});
test('what a video sounds like is as loud as others are, and never cracks', () => {
  for (const loud of [0.001, 0.05, 3]) {
    const x = Float32Array.from({ length: RATE * 4 }, (_, i) => Math.sin(i / 20) * loud);
    x[RATE] = loud * 6; // one thump doesn't make all of it soft
    level([x]);
    const top = x.reduce((a, b) => Math.max(a, Math.abs(b)), 0),
      strong = Math.sqrt(x.reduce((a, b) => a + b * b, 0) / x.length);
    assert.ok(top < 0.98, `${top}`);
    assert.ok(strong > 0.08 && strong < 0.3, `${strong}`);
    assert.ok(Math.abs(x[0]) < 0.01 && Math.abs(x.at(-1)) < 0.01);
  }
  level([new Float32Array(1000)]); // silence stays silence
});
test('there is a video of a moment with music in it, and only of that', () => {
  const tape = new Tape();
  tape.songs = [20];
  assert.ok(tape.music(15000, 40000));
  assert.ok(!tape.music(21000, 40000) && !tape.music(5000, 20500));
});

/* [name, what is in it] of the boxes of a file */
const boxes = x => {
  const v = new DataView(x.buffer, x.byteOffset, x.length),
    out = [];
  for (let at = 0; at < x.length;) {
    const n = v.getUint32(at);
    assert.ok(n >= 8 && at + n <= x.length, 'a box ends where the next begins');
    out.push([String.fromCharCode(...x.subarray(at + 4, at + 8)), x.subarray(at + 8, at + n), at]);
    at += n;
  }
  return out;
};
const inside = (x, ...way) => way.reduce((q, name) => boxes(q).find(([n]) => n === name)[1], x);
test('the file is an MP4 whose pictures and sounds are where it says', () => {
  const sound = keepSound({ kind: 'aac', rate: 48000, channels: 2, step: 1024, description: Uint8Array.of(17, 144), l: [Uint8Array.of(7, 7), Uint8Array.of(8)] }), // prettier-ignore
    s = openSound(sound),
    pictures = [Uint8Array.of(1, 2, 3), Uint8Array.of(4), Uint8Array.of(5, 6)],
    file = mp4({
      picture: {
        w: 640,
        h: 360,
        description: Uint8Array.of(1, 100, 0, 40),
        l: pictures.map((data, i) => ({ data, key: !i, long: 9000 })),
      },
      sound: { ...s, skip: 1024, l: s.l.map(data => ({ data, long: 1024 })) },
    });
  assert.equal(kindOf(file), 'mp4');
  assert.deepEqual(
    boxes(file).map(b => b[0]),
    ['ftyp', 'moov', 'mdat'],
  );
  const traks = boxes(inside(file, 'moov')).filter(b => b[0] === 'trak');
  assert.equal(traks.length, 2);
  for (const [i, all] of [pictures, s.l].entries()) {
    const table = inside(traks[i][1], 'mdia', 'minf', 'stbl'),
      at = inside(table, 'stco'),
      v = new DataView(at.buffer, at.byteOffset);
    assert.equal(v.getUint32(4), all.length);
    for (const [k, data] of all.entries()) {
      const from = v.getUint32(8 + 4 * k);
      assert.deepEqual([...file.subarray(from, from + data.length)], [...data]);
    }
  }
});
test('a video begins shortly before the music, and pictures and sound still go together', () => {
  const x = Float32Array.from({ length: RATE * 20 }, (_, i) => (i > RATE * 12 || (i > RATE * 3 && i < RATE * 3.4) ? 0.1 : 0));
  assert.ok(Math.abs(begins([x]) - 12) <= 0.5);
  const ms = Array(100).fill(150);
  assert.equal(lead(ms, 12), 9);
  assert.equal(lead(ms, 4), 0);
});
test('the book keeps the sound with a moment, and nothing that only pretends to be one', () => {
  const PNG = 'data:image/png;base64,iVBORw0KGgo=',
    sound = keepSound({ kind: 'opus', rate: 48000, channels: 2, step: 960, description: new Uint8Array(), l: [Uint8Array.of(1, 2, 3)] }), // prettier-ignore
    film = more => cleanFilm({ cuts: [PNG], ms: [100], still: 0, sound: { ...sound, ...more } });
  assert.deepEqual(film().sound, sound);
  for (const bad of [{ kind: 'mp3' }, { sizes: [99999] }, { sizes: [] }, { data: '<b>' }, { channels: 9 }, { more: 1 }])
    assert.equal(film(bad).sound, undefined);
  assert.ok(film({ kind: 'x' }).cuts.length);
});
