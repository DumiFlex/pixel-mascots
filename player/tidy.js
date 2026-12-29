/* For small pictures of a mascot: what floats beside or above it (smoke, a spark, a note) goes, or it is made small, or cut off,
   to leave room for that. px: a drawn frame of the pack, a colour for each pixel. What lies under it, its shadow, stays, and so does
   anything large enough to be a thing of its own. */
const SMALL = 0.05;
export function tidy(pack, px) {
  const { W } = pack,
    of = new Int32Array(px.length),
    pieces = [];
  px.forEach((on, i) => {
    if (!on || of[i]) return;
    const p = { l: [i], x0: W, x1: 0, y0: pack.H, y1: 0 };
    of[i] = pieces.push(p);
    for (const q of p.l) {
      const x = q % W,
        y = (q - x) / W;
      [p.x0, p.x1, p.y0, p.y1] = [Math.min(p.x0, x), Math.max(p.x1, x), Math.min(p.y0, y), Math.max(p.y1, y)];
      for (let b = -1; b < 2; b++)
        for (let a = -1; a < 2; a++) {
          const k = q + b * W + a;
          if (x + a < 0 || x + a >= W || !px[k] || of[k]) continue;
          of[k] = of[i];
          p.l.push(k);
        }
    }
  });
  if (pieces.length < 2) return px;
  const body = pieces.reduce((a, b) => (b.l.length > a.l.length ? b : a)),
    out = [...px];
  for (const p of pieces)
    if (p.l.length < body.l.length * SMALL && (p.y1 < body.y0 || p.x1 < body.x0 || p.x0 > body.x1))
      for (const i of p.l) out[i] = null;
  return out;
}
/* A mascot as it stands there, for a small picture. `clean` tells the drawing to leave its smoke out, also where that touches a hat;
   whatever else floats about goes here. id, f and the rest: another moment, and what draw() takes */
export function still(pack, wear, colour, { id = pack.states.idle[0], f = 0, ...o } = {}) {
  return tidy(pack, pack.draw(id, f, { ...pack.dress?.(wear, colour), clean: true, ...o }));
}
