/* One picture of an animation, cut to what is drawn in it: { x, y, w, h, dots }, dots as a canvas takes them. Runs in
   film-worker.mjs, or on the page itself where that can't be had (films.js). */
import { packOf } from '../dist/parts/player.mjs';

const inks = new Map();
/* the bytes of a colour, #rgb, #rrggbb or #rrggbbaa, in the order they lie in a picture */
const ink = c => {
  let v = inks.get(c);
  if (v === undefined) {
    const h = c.length < 6 ? [...c.slice(1)].map(x => x + x).join('') : c.slice(1),
      at = i => parseInt(h.slice(i, i + 2) || 'ff', 16);
    inks.set(c, (v = ((at(6) << 24) | (at(4) << 16) | (at(2) << 8) | at(0)) >>> 0));
  }
  return v;
};
const boxOf = (px, W, H, [x0, y0, x1, y1] = [W, H, -1, -1]) => {
  for (let y = 0, i = 0; y < H; y++)
    for (let x = 0; x < W; x++, i++) {
      if (!px[i]) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  return [x0, y0, x1, y1];
};
const draw = (pack, { k, f, wear, colour }) => pack.draw(k, f, pack.dress(wear || pack.wear[0].id, colour));

export async function drawn(of) {
  const pack = await packOf(of.id),
    { W, H } = pack;
  /* how much room it takes from its beginning to its end, from a dozen of its pictures */
  if (of.room) {
    const n = pack.total(of.k);
    let box;
    for (let f = 0; f < n; f += Math.max(1, Math.floor(n / 12))) box = boxOf(draw(pack, { ...of, f }), W, H, box);
    return box;
  }
  const px = draw(pack, of),
    [x, y, x1, y1] = boxOf(px, W, H);
  if (x1 < 0) return { x: 0, y: 0, w: 0, h: 0 };
  const w = x1 - x + 1,
    h = y1 - y + 1,
    dots = new Uint32Array(w * h);
  for (let j = 0, i = 0; j < h; j++)
    for (let a = 0; a < w; a++, i++) {
      const c = px[(y + j) * W + x + a];
      if (c) dots[i] = ink(c);
    }
  return { x, y, w, h, dots: new Uint8ClampedArray(dots.buffer) };
}
