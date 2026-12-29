/* A drawn page as a PNG file, for a place where every step takes long: Claude's drawings may be busy for a second at most, and
   looking at each byte of a page takes several. So this one knows what is in there: rows that come again, and long pieces of
   one colour. The file is a little larger than that of png.js, and nothing is lost either */
import { begin, chunk, joined } from './png.js';
import { Pieces } from './zip.js';

const BASE = 65521,
  NEAR = 32768; // how far back a piece may lie, in bytes

/* rest(): asked after a few rows, it gives the others a turn */
export async function sheet({ width: w, height: h, px }, rest = async () => {}) {
  const out = new Pieces(1 << 16),
    line = 1 + w * 4, // the same place one row above, in bytes
    last = new Map(); // where each colour was seen last, in bytes
  let a = 1, // both halves of the sum at the end of the file
    b = 0;
  /* long bytes from `far` back, in pieces of what one may be */
  const again = (long, far) => {
    while (long > 0) {
      let n = Math.min(258, long);
      if (long - n && long - n < 3) n -= 3; // the one after it may not be too short
      out.again(n, far);
      long -= n;
      if (out.full) out.part();
    }
  };
  /* the sum of the row that was written last, begun at nought */
  let rowA = 0,
    rowB = 0;
  const near = line <= NEAR;
  for (let y = 0; y < h; y++) {
    const from = y * w,
      to = from + w;
    let same = near && y > 0;
    for (let i = from; same && i < to; i++) same = px[i] === px[i - w];
    if (same) again(line, line);
    else {
      out.byte(0);
      rowA = rowB = 0;
      for (let i = from; i < to;) {
        const v = px[i];
        let run = 1;
        while (i + run < to && px[i + run] === v) run++;
        const [p, q, r, s] = [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, v >>> 24],
          all = p + q + r + s;
        rowB += 4 * run * rowA + 2 * run * (run - 1) * all + run * (4 * p + 3 * q + 2 * r + s);
        rowA += run * all;
        i += run;
      }
      rowA %= BASE;
      rowB %= BASE;
      for (let i = from; i < to;) {
        const v = px[i],
          at = y * line + 1 + (i - from) * 4;
        /* as above, for as long as that goes */
        let n = 0;
        if (y && near) while (i + n < to && px[i + n] === px[i + n - w]) n++;
        if (n) {
          again(n * 4, line);
          last.set(px[i + n - 1], at + (n - 1) * 4);
        } else {
          /* or as the last one of this colour, and then the same for as long as that goes */
          const was = last.get(v);
          if (was !== undefined && at - was <= NEAR) out.again(4, at - was);
          else for (const by of [0, 8, 16, 24]) out.byte((v >>> by) & 255);
          for (n = 1; i + n < to && px[i + n] === v;) n++;
          if (n > 1) again((n - 1) * 4, 4);
          last.set(v, at + (n - 1) * 4);
        }
        i += n;
        if (out.full) out.part();
      }
    }
    b = (b + line * a + rowB) % BASE;
    a = (a + rowA) % BASE;
    if (!(y & 15)) await rest();
  }
  const data = out.end(((b << 16) | a) >>> 0);
  await rest();
  return joined([begin(w, h, 6), chunk('IDAT', data), chunk('IEND', new Uint8Array())]);
}
