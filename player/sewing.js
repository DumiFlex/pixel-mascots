/* What a hat, a scarf or something of an outside hand has to look like before a mascot can wear it. */
import { mirrored } from './pictures.js';

/* the same picture as rows of letters, the way the mascots draw their own hats. pin: the spot that sits on the head or neck */
export function sewn(pic, pin, flip) {
  const p = flip ? mirrored(pic) : pic,
    pal = {},
    names = new Map(),
    rows = [];
  for (let y = 0; y < p.h; y++)
    rows.push(
      p.px
        .slice(y * p.w, (y + 1) * p.w)
        .map(c => {
          if (!c) return '.';
          if (!names.has(c)) {
            const k = String.fromCharCode(0xe000 + names.size);
            names.set(c, k);
            pal[k] = c.slice(0, 7);
          }
          return names.get(c);
        })
        .join(''),
    );
  const x = Math.round(pin[0]);
  return { ...p, rows, pal, x: flip ? p.w - 1 - x : x, y: Math.round(pin[1]) };
}
