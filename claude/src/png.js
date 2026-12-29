/* A picture with many colours as a PNG, every pixel k by k: written as shapes it would be longer than a panel may be */
import { chunk, joined } from '../../desktop/src/flat/png.js';
import { textOf } from '../../desktop/src/flat/film.js';
import { deflate } from '../../desktop/src/flat/zip.js';

/* p: { w, h, data } of player/backgrounds, without a clear pixel in it. Gives the file as base64 */
export async function png({ w, h, data }, k) {
  const line = 1 + w * k * 3,
    raw = new Uint8Array(line * h * k),
    head = new DataView(new ArrayBuffer(13));
  for (let y = 0; y < h; y++) {
    const top = y * k * line;
    for (let x = 0; x < w * k; x++) {
      const i = (y * w + ((x / k) | 0)) * 4;
      raw.set(data.subarray(i, i + 3), top + 1 + x * 3);
    }
    /* the same line again: nothing but noughts, told as "like the one above" */
    for (let i = 1; i < k; i++) raw[top + i * line] = 2;
  }
  head.setUint32(0, w * k);
  head.setUint32(4, h * k);
  head.setUint8(8, 8);
  head.setUint8(9, 2);
  const parts = [
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', new Uint8Array(head.buffer)),
    chunk('IDAT', await deflate(raw)),
    chunk('IEND', new Uint8Array()),
  ];
  return textOf(joined(parts));
}
