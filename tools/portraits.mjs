/* The face of a mascot in n by n pixels, for tabs and small buttons. The whole mascot is 50 to 65 pixels wide, so at 16 or 32 it
   would lose every second row and look broken. This cuts out what is round its face instead: a pixel of the drawing is one pixel
   of the picture, or two, and only below 32 four of them are mixed into one. */
import { still } from '../dist/pixel-mascots.mjs';
import { rgba } from './png.mjs';

/* [pixels of the drawing, how many pixels of the picture each of them is] */
const CUT = { 16: [32, 0.5], 20: [40, 0.5], 24: [48, 0.5], 32: [32, 1], 40: [40, 1], 48: [48, 1], 64: [32, 2] };
export const SIZES = Object.keys(CUT).map(Number);

const middle = (from, to, n) => from - Math.floor((n - (to - from)) / 2);
export function portrait(pack, n) {
  const [c, k] = CUT[n],
    { W, H } = pack,
    px = still(pack, pack.wear[0].id, pack.colours[0]?.id, { shadow: false }),
    on = px.flatMap((v, i) => (v ? [i] : [])),
    [xs, ys] = [on.map(i => i % W), on.map(i => Math.floor(i / W))],
    [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs) + 1, Math.min(...ys), Math.max(...ys) + 1],
    [ahead, up] = pack.mouth || [pack.body.w * 0.4, pack.body.h * 0.5],
    /* whoever fits is in the middle, everybody else is cut round the mouth, but never so that there is room left at a side */
    left = x1 - x0 <= c ? middle(x0, x1, c) : Math.max(x0, Math.min(x1 - c, Math.round(pack.feet.x - ahead - c * 0.45))),
    top = y1 - y0 <= c ? middle(y0, y1, c) : Math.max(y0, Math.min(y1 - c, Math.round(pack.feet.y - up - c * 0.6))),
    at = (x, y) => (x < 0 || x >= W || y < 0 || y >= H ? null : px[y * W + x]);
  const one = (x, y) => {
    if (k >= 1) return at(left + Math.floor(x / k), top + Math.floor(y / k));
    const four = [0, 1, 2, 3].map(i => rgba(at(left + x * 2 + (i & 1), top + y * 2 + (i >> 1)))),
      a = four.reduce((s, q) => s + q[3], 0);
    if (!a) return null;
    const mix = [0, 1, 2].map(j => Math.round(four.reduce((s, q) => s + q[j] * q[3], 0) / a));
    return `#${Buffer.from([...mix, Math.round(a / 4)]).toString('hex')}`;
  };
  return { w: n, h: n, px: Array.from({ length: n * n }, (_, i) => one(i % n, Math.floor(i / n))) };
}
