/* The logo and the faces for tabs and buttons: whole pixels at every size, and the files are those of today's drawings */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { packs, still } from '../dist/pixel-mascots.mjs';
import { logo, logoPaths } from '../player/logo.js';
import { rgba } from '../tools/png.mjs';
import { SIZES, portrait } from '../tools/portraits.mjs';

const file = f => new URL(`../${f}`, import.meta.url),
  ALL = [16, 18, 20, 22, 24, 28, 30, 32, 36, 40, 48, 60, 64, 72, 96, 128, 256];
/* the pictures in an .ico, each { w, px } with the bytes of its pixels */
function pictures(data) {
  return Array.from({ length: data.readUInt16LE(4) }, (_, i) => {
    const at = data.readUInt32LE(6 + 16 * i + 12),
      f = data.subarray(at, at + data.readUInt32LE(6 + 16 * i + 8)),
      w = f.readUInt32BE(16),
      raw = inflateSync(f.subarray(41, 41 + f.readUInt32BE(33))),
      rows = Array.from({ length: w }, (_, y) => raw.subarray(y * (1 + w * 4) + 1, (y + 1) * (1 + w * 4)));
    return { w, px: Buffer.concat(rows) };
  });
}
const bytes = p => Buffer.from(p.px.flatMap(rgba));

test('both eyes of the logo are the same, every square is as large as the others, and it is in the middle', () => {
  for (const n of ALL) {
    const { px } = logo(n),
      row = y => px.slice(y * n, (y + 1) * n),
      runs = l => l.join().match(/(#\w+|(?<=^|,)(?=,|$))(,\1(?=,|$))*/g).map(r => [r.split(',')[0], r.split(',').length]), // prettier-ignore
      full = runs(px.slice(0).filter((_, i) => row(Math.floor(i / n)).includes('#23241f')).slice(0, n)), // prettier-ignore
      white = full.filter(([c]) => c === '#ffffff').map(r => r[1]),
      dark = full.filter(([c]) => c === '#23241f').map(r => r[1]);
    assert.equal(white.length, 2, `${n}`);
    assert.equal(white[0], white[1], `the white of the eyes at ${n}`);
    assert.equal(dark[0], dark[1], `the pupils at ${n}`);
    const xs = px.flatMap((c, i) => (c ? [i % n] : [])),
      [a, b] = [Math.min(...xs), n - 1 - Math.max(...xs)];
    assert.ok(Math.abs(a - b) <= 1, `room at both sides at ${n}: ${a} and ${b}`);
    assert.ok(a <= n * 0.13, `it fills the picture at ${n}`);
    /* the paths say the same */
    const drawn = Array(n * n).fill(null);
    for (const [ink, d] of logoPaths(n))
      for (const [, x, y, w, h] of d.matchAll(/M(\d+) (\d+)h(\d+)v(\d+)/g))
        for (let j = 0; j < +h; j++) for (let i = 0; i < +w; i++) drawn[(+y + j) * n + +x + i] = ink;
    assert.deepEqual(drawn, px, `as paths at ${n}`);
  }
});

test('the files for tabs are up to date and have every size (else: npm run build)', () => {
  for (const [id, draw] of [['logo', logo], ...packs.map(p => [p.id, n => portrait(p, n)])]) {
    const l = pictures(readFileSync(file(`site/icons/${id}.ico`)));
    assert.deepEqual(
      l.map(p => p.w),
      SIZES,
    );
    for (const p of l) assert.ok(p.px.equals(bytes(draw(p.w))), `${id} at ${p.w}`);
  }
});

test('every mascot has its face in the tab of its page', () => {
  for (const p of packs) {
    const page = `site/pages/${p.name.toLowerCase()}.html`;
    assert.ok(existsSync(file(page)), page);
    assert.match(readFileSync(file(page), 'utf8'), new RegExp(`rel="icon" href="site/icons/${p.id}\\.ico`));
  }
});

test('no smoke in a small picture, also where it touches a hat', () => {
  const nook = packs.find(p => p.id === 'nook'),
    top = px => Math.floor(px.findIndex(Boolean) / nook.W);
  for (const w of ['plain', 'aerial', 'horseshoe', 'stork']) {
    const smoky = nook.draw(nook.states.idle[0], 0, nook.dress(w));
    assert.ok(top(still(nook, w)) > top(smoky), w);
    assert.ok(
      smoky.includes('#f6f2ff') &&
        !still(nook, w)
          .slice(0, (top(smoky) + 6) * nook.W)
          .includes('#f6f2ff'),
      w,
    );
  }
});
