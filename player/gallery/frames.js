/* The frames and name tags of the gallery. How rich a frame is says a little about how large a tip was, never how much. */
import { INK, mix, tones } from '../backgrounds/brushes.js';

/* what it is made of, how wide it is, and the tag that goes with it */
export const LOOKS = {
  plain: { colour: '#8d5a34', b: 4, tag: '#b99a6c' },
  carved: { colour: '#c0713c', b: 5, tag: '#cb8450' },
  silver: { colour: '#b4b8c8', b: 6, tag: '#c3c7d6' },
  gold: { colour: '#dca33a', b: 7, tag: '#e2b041' },
};
const CORNER = [
    '.ooooo...',
    'ohhhmoo..',
    'ohdddmmoo',
    'ohdmddooo',
    'omddo....',
    'omdo.....',
    'oomo.....',
    '.ooo.....',
    '..o......',
  ],
  SHELL = [
    '.......mmm.......',
    '.....mmhhhmm.....',
    '....mhohohohm....',
    '..m.mhohohohm.m..',
    '.mdmmdhohohdmmdm.',
    'mdhdmmdhohdmmdhdm',
    '.mddddmmmmmddddm.',
  ],
  CROWN = [
    '.........h.........',
    '....h...hoh...h....',
    '....oh..ogo..ho....',
    '.....oohhGhhoo.....',
    '..mm..oggogggo..mm.',
    '.mddm.oooooooo.mddm',
    'mdhhdmdddddddmdhhdm',
    '.mdddmmmmmmmmmdddm.',
    '...mmoooooooomm....',
  ];
const RUBY = '#d8344a',
  SAPPHIRE = '#3a8fe0';

const paletteOf = (c, gem) => {
  const [d, , m, h] = tones(c);
  return { o: c, d, m, h, g: gem, G: gem && mix(gem, '#ffffff', 0.5) };
};
const drawn = (p, rows, x, y, pal, flipX, flipY) =>
  p.part(t =>
    rows.forEach((r, j) =>
      [...r].forEach(
        (q, i) => pal[q] && t.put(x + (flipX ? r.length - 1 - i : i), y + (flipY ? rows.length - 1 - j : j), pal[q]),
      ),
    ),
  );
/* light from the top left, the wood goes down towards the picture */
function bars(p, x, y, w, h, b, colour, { grain, line }) {
  const [a, , d, e] = tones(colour),
    W = w + 2 * b,
    H = h + 2 * b;
  p.part(t => {
    t.rect(x - b, y - b, W, H, colour);
    for (let i = 0; i < b; i++) {
      const k = i / (b - 1),
        far = 2 * (b - i);
      t.rect(x - b + i, y - b + i, w + far, 1, k < 0.34 ? e : k < 0.67 ? d : colour);
      t.rect(x - b + i, y - b + i, 1, h + far, k < 0.34 ? d : colour);
      t.rect(x - b + i, y + h + b - 1 - i, w + far, 1, k < 0.34 ? a : k < 0.67 ? colour : d);
      t.rect(x + w + b - 1 - i, y - b + i, 1, h + far, k < 0.34 ? a : colour);
    }
    if (grain)
      for (let i = 0; i < W; i++)
        if ((i * 37) % 23 < 5) {
          t.put(x - b + i, y - b + 2, a);
          t.put(x - b + ((i * 5) % W), y + h + 2, a);
        }
    if (line) {
      t.rect(x - 2, y - 2, w + 4, 1, line);
      t.rect(x - 2, y + h + 1, w + 4, 1, line);
      t.rect(x - 2, y - 2, 1, h + 4, line);
      t.rect(x + w + 1, y - 2, 1, h + 4, line);
    }
  });
}
function beads(p, x, y, w, h, b, colour) {
  const [a, , , e] = tones(colour),
    m = Math.floor(b / 2),
    bead = (u, v) => {
      p.rect(u, v, 2, 2, e);
      p.put(u + 1, v + 1, a);
    };
  for (let i = 2; i < w - 3; i += 5) for (const v of [y - m - 1, y + h + m - 1]) bead(x + i, v);
  for (let i = 2; i < h - 3; i += 5) for (const u of [x - m - 1, x + w + m - 1]) bead(u, y + i);
}
/* x, y, w, h: the picture in it */
export function frame(p, x, y, w, h, name = 'plain', b = LOOKS[name].b) {
  const { colour } = LOOKS[name],
    rich = Object.keys(LOOKS).indexOf(name),
    pal = paletteOf(colour);
  for (let i = 0; i < 4; i++) p.rect(x - b + 3 + i, y - b + 4 + i, w + 2 * b, h + 2 * b, '#14081a28');
  bars(p, x, y, w, h, b, colour, { grain: !rich, line: rich > 2 && '#8a1f33' });
  if (rich) for (const u of [0, 1]) for (const v of [0, 1]) drawn(p, CORNER, u ? x + w + b - 8 : x - b - 1, v ? y + h + b - 8 : y - b - 1, pal, u, v); // prettier-ignore
  if (rich > 1) beads(p, x, y, w, h, b, colour);
  if (rich > 2) {
    const m = Math.ceil(b / 2) + 1;
    for (const [u, v, c] of [
      [x + w / 2 - 1, y + h + m - 3, RUBY],
      [x - m + 1, y + h / 2 - 1, SAPPHIRE],
      [x + w + m - 3, y + h / 2 - 1, SAPPHIRE],
    ]) {
      p.rect(u - 1, v - 1, 4, 4, '#6b4310');
      p.rect(u, v, 2, 2, c);
      p.put(u, v, mix(c, '#ffffff', 0.65));
    }
  }
  const top = rich > 2 ? CROWN : rich > 1 && SHELL;
  if (top) drawn(p, top, Math.round(x + w / 2) - (top[0].length >> 1), y - b - top.length + 2, paletteOf(colour, RUBY));
  p.rect(x - 1, y - 1, w + 2, h + 2, INK);
}

/* ---- what is on a tag beside the name ---- */
const SIGNS = {
  heart: ['.oo.oo.', 'ohooooo', 'ohooooo', '.ooooo.', '..ooo..', '...o...'],
  star: ['...o...', '..hoo..', 'ohhoooo', '.ohooo.', '.oo.oo.', '.o...o.'],
};
/* its middle is at x, y */
export const sign = (p, x, y, what) =>
  SIGNS[what] &&
  drawn(p, SIGNS[what], x - 3, y - 3, what === 'heart' ? { o: '#d8344a', h: '#ff9aa6' } : { o: '#f7d35a', h: '#fff6c8' });
