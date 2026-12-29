/* Pictures as files, straight from their pixels: nothing is drawn to scale here, so nothing gets uneven.
   A picture is { w, h, px } with '#rgb', '#rrggbb' or '#rrggbbaa' for each pixel, or null where one sees through it. */
import { crc32, deflateSync } from 'node:zlib';

export const rgba = c => {
  if (!c) return [0, 0, 0, 0];
  if (c.length === 4) c = c.replace(/\w/g, '$&$&');
  if (!/^#[\da-f]{6}([\da-f]{2})?$/i.test(c)) throw new Error(`no colour for a file: ${c}`);
  return [...Buffer.from(c.slice(1).padEnd(8, 'f'), 'hex')];
};
const chunk = (kind, data) => {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length);
  out.write(kind, 4);
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
};
export function png({ w, h, px }) {
  const raw = Buffer.alloc(h * (1 + w * 4)),
    head = Buffer.alloc(13);
  px.forEach((c, i) => raw.set(rgba(c), Math.floor(i / w) * (1 + w * 4) + 1 + (i % w) * 4));
  head.writeUInt32BE(w);
  head.writeUInt32BE(h, 4);
  head.set([8, 6], 8);
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', head),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
/* an .ico is a list of pictures, and everything since Windows Vista takes them as PNG */
export function ico(pictures) {
  const files = pictures.map(png),
    head = Buffer.alloc(6 + 16 * files.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(files.length, 4);
  let from = head.length;
  files.forEach((f, i) => {
    const o = 6 + 16 * i;
    head[o] = pictures[i].w % 256;
    head[o + 1] = pictures[i].h % 256;
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(f.length, o + 8);
    head.writeUInt32LE(from, o + 12);
    from += f.length;
  });
  return Buffer.concat([head, ...files]);
}
