/* A picture as a PNG file, without a browser. px: a number for each pixel, as in pen.js */
import { deflate } from './zip.js';

const SUMS = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let i = 0; i < 8; i++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1;
  return n;
});
const sum = l => {
  let n = -1;
  for (let i = 0; i < l.length; i++) n = (n >>> 8) ^ SUMS[(n ^ l[i]) & 255];
  return ~n;
};
export const chunk = (kind, data) => {
  const out = new Uint8Array(12 + data.length),
    v = new DataView(out.buffer);
  v.setUint32(0, data.length);
  out.set(
    [...kind].map(c => c.charCodeAt(0)),
    4,
  );
  out.set(data, 8);
  v.setUint32(8 + data.length, sum(out.subarray(4, 8 + data.length)));
  return out;
};
/* up to so many colours: a list of them, and a number for each pixel */
function counted(px) {
  const l = new Map(),
    out = new Uint8Array(px.length);
  let was = -1,
    k = 0;
  for (let i = 0; i < px.length; i++) {
    if (px[i] !== was) {
      was = px[i];
      k = l.get(was);
      if (k === undefined) {
        if (l.size === 256) return null;
        l.set(was, (k = l.size));
      }
    }
    out[i] = k;
  }
  return { colours: [...l.keys()], out };
}
export const joined = parts => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
};
/* how every such file begins. kind: 2 without anything see-through, 3 with a list of colours, 6 with all of it */
export const begin = (w, h, kind) => {
  const head = new DataView(new ArrayBuffer(13));
  head.setUint32(0, w);
  head.setUint32(4, h);
  head.setUint8(8, 8);
  head.setUint8(9, kind);
  return joined([Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10), chunk('IHDR', new Uint8Array(head.buffer))]);
};
/* rest: gives the others a turn */
export async function png({ width: w, height: h, px }, rest = async () => {}) {
  const few = counted(px),
    each = few ? 1 : 4,
    from = few ? few.out : new Uint8Array(px.buffer, px.byteOffset, px.length * 4),
    line = 1 + w * each,
    raw = new Uint8Array(line * h);
  for (let y = 0; y < h; y++) {
    const at = y * line,
      row = from.subarray(y * w * each, (y + 1) * w * each);
    /* a line that is the one above again is only noughts */
    const old = y && from.subarray((y - 1) * w * each, y * w * each);
    let same = !!old;
    for (let i = 0; same && i < row.length; i++) same = row[i] === old[i];
    if (same) raw[at] = 2;
    else raw.set(row, at + 1);
  }
  await rest();
  const parts = [begin(w, h, few ? 3 : 6)];
  if (few) {
    parts.push(chunk('PLTE', Uint8Array.from(few.colours.flatMap(c => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255]))));
    parts.push(
      chunk(
        'tRNS',
        Uint8Array.from(few.colours, c => c >>> 24),
      ),
    );
  }
  parts.push(chunk('IDAT', await deflate(raw, rest)), chunk('IEND', new Uint8Array()));
  return joined(parts);
}
