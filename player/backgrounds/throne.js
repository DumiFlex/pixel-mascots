/* The throne room: a thank-you to everybody who left a tip, and where the royal court (`court` in their art.js) is at home.
   The hall is built from bays, BAY wide each, with a column between two of them. The middle one has the great window, the throne
   is in the one to its right, so whoever stands in the middle doesn't hide it, and a wider picture has more bays */
import { B, INK, L, R, T, hash, mix, mod, shadow, sheet, th, tones } from './brushes.js';

export const BAY = 66,
  THRONE = 97 + BAY,
  FLOOR = 84; // the row where the wall ends
const GOLD = '#e0a030',
  RED = '#c02c40',
  STONE = '#a8958e',
  MARBLE = '#e4d8cc',
  BLUE = '#3f4aa8';
/* where the candles are, so that live.js can light them: [x, y] of each wick */
export const candles = () => {
  const l = [];
  for (let x = 97 - BAY / 2 - BAY * 8; x < R + 8; x += BAY)
    if (x > L - 8) for (const i of [-5, 0, 5]) l.push([x + i, i ? 40 : 37]);
  for (const [cx, cy] of lustres()) for (const i of [-15, -9, 0, 9, 15]) l.push([cx + i, cy - 6 + (Math.abs(i) === 9 ? 2 : 0)]);
  return l;
};
/* chandeliers, when there is height for them: they hang where no window is */
const lustres = () =>
  T > -44
    ? []
    : [97 - BAY, 97 + BAY, 97 - BAY * 3, 97 + BAY * 3].map(x => [
        x,
        T < -100 ? T + 36 + Math.min(44, Math.round(-T * 0.32)) : Math.round(T * 0.5) - 6,
      ]);

const CROWN = ['g..g..g', 'gg.g.gg', 'ggggggg', 'grgbgrg', 'ggggggg'],
  GEMS = { g: '#ffd45e', r: '#ff5a6e', b: '#6ac8ff', d: '#c88a28' };
/* walls of cut stone, each with its light above and its joint below */
const wall = p => {
  for (let y = T; y < FLOOR; y++) {
    const row = Math.floor((y + 400) / 9),
      j = mod(y + 400, 9);
    for (let x = L; x < R; x++) {
      const at = x + 4000 + (row % 2) * 11,
        i = mod(at, 22),
        k = hash(Math.floor(at / 22) * 3.1 + row * 7.7),
        c = mix(STONE, k > 0.6 ? '#c8b4a4' : '#7f6f80', Math.abs(k - 0.6) * 0.42),
        grain = hash(x * 3.3 + y * 17.1);
      p.put(
        x,
        y,
        j === 8 || i === 21
          ? mix(STONE, '#4a3c54', 0.42)
          : j === 0 || i === 0
            ? mix(c, '#f4e4cc', 0.3)
            : j === 7
              ? mix(c, '#5a4a60', 0.2)
              : grain > 0.965
                ? mix(c, '#5a4a60', 0.26)
                : grain < 0.03
                  ? mix(c, '#f4e4cc', 0.24)
                  : c,
      );
    }
  }
};
/* half as wide as a pointed arch is at a row; top: where its point is, w: half its width further down */
const arch = (y, top, w) => {
  const up = top + w * 1.732 - y;
  return up <= 0 ? w : Math.sqrt(Math.max(0, 4 * w * w - up * up)) - w;
};
/* a window of coloured glass: panes in lead, a wreath of small ones round each light, and a crown in the round one on top */
const glass = (p, cx, top, foot, w, lights) => {
  const spring = top + w * 1.732,
    ry = Math.round(top + w * 0.98),
    round = w * 0.38,
    PALE = ['#fff0b0', '#ffe48a', '#cfeefc', '#a8dcf4', '#ffd8c0'],
    RIM = ['#d83a50', '#3f62d8', '#e8a83a', '#2f9a7a'];
  p.part(t => {
    for (let y = Math.floor(top) - 3; y < foot + 3; y++) {
      const h = arch(y, top - 3, w + 3);
      for (let x = Math.ceil(-h); x <= h; x++)
        t.put(cx + x, y, x < -h + 1.2 ? '#fff4e2' : x < 0 ? MARBLE : x > h - 1.2 ? '#a08c90' : '#ccbcb4');
    }
  });
  const wide = (w * 2 - 2 * (lights - 1)) / lights;
  for (let y = Math.floor(top); y < foot; y++) {
    const h = arch(y, top, w);
    for (let x = Math.ceil(-h); x <= h; x++) {
      const X = cx + x,
        far = Math.hypot(x, y - ry);
      if (y > foot - 1 || x <= -h + 0.6) {
        p.put(X, y, '#6a5868');
        continue;
      }
      if (far < round + 1.4) {
        /* the round one */
        const a = Math.floor(((Math.atan2(y - ry, x) + Math.PI) / 6.283) * 12);
        p.put(
          X,
          y,
          far > round ? '#8a7880' : far > round - 2.6 ? (far > round - 0.7 ? '#3a2c48' : RIM[a % 2 ? 1 : 0]) : '#4a3aa8',
        );
        continue;
      }
      const u = x + w,
        n = Math.min(lights - 1, Math.floor(u / (wide + 2))),
        i = u - n * (wide + 2),
        head = ry + round + 1 + Math.abs(n - (lights - 1) / 2) * -3,
        mid = wide / 2,
        side = arch(y, head, mid),
        off = Math.abs(i - mid + 0.5);
      if (i >= wide || (y < head + 1 && far < w * 1.1) || off > side) {
        /* stone between the lights, with small panes where there is room for them */
        const small = y < spring + 2 && i < wide && off > side + 1.5 && far > round + 3 && Math.abs(x) < h - 2;
        const lead = mod(X + y * 2, 9) === 0 || mod(X - y * 2, 9) === 0,
          cell = Math.floor((X + y * 2) / 9) * 3 + Math.floor((X - y * 2) / 9),
          tint = RIM[mod(n + (x > 0 ? 2 : 1) + (hash(cell) > 0.6 ? 1 : 0), 4)];
        p.put(
          X,
          y,
          small
            ? lead
              ? '#3a2c48'
              : mix(tint, '#fff4d0', hash(cell * 5) * 0.35)
            : i >= wide && mod(Math.round(i), 2)
              ? '#8a7880'
              : '#cabab2',
        );
        continue;
      }
      const edge = side - off,
        q = mod(X + y, 8) === 0 || mod(X - y, 8) === 0,
        pane = Math.floor((X + y) / 8) * 5 + Math.floor((X - y) / 8) * 11,
        sun = 1 - (y - top) / (foot - top);
      let c;
      if (edge < 0.8) c = '#3a2c48';
      else if (edge < 2.4) c = mod(y, 6) === 0 ? '#3a2c48' : RIM[mod(Math.floor(y / 6) + n, 4)];
      else if (edge < 3.2) c = '#5a4a68';
      else if (q) c = '#a88c78';
      else c = mix(PALE[Math.floor(hash(pane + n) * PALE.length)], '#ffffff', sun * 0.3 + (hash(pane * 3) > 0.7 ? 0.25 : 0));
      p.put(X, y, c);
    }
  }
  if (w > 16) p.art(cx - 3, ry - 2, CROWN, GEMS);
  else p.rect(cx - 1, ry - 1, 2, 3, '#ffd45e');
  /* the sill */
  p.block(cx - w - 6, foot + 1, w * 2 + 12, 4, MARBLE);
};
/* a shield and flowers in the lights of the great window */
const arms = (p, x, y) => {
  p.part(t => {
    for (let j = 0; j < 13; j++) {
      const h = j < 7 ? 5 : 5 - (j - 6) * 0.8;
      t.rect(x - h, y + j, h, 1, j < 6 ? '#d83a50' : '#ffd45e');
      t.rect(x, y + j, h + 1, 1, j < 6 ? '#ffd45e' : '#3f62d8');
    }
  }, '#4a3448');
};
const column = (p, x, top) => {
  const [a, b, d, e] = tones(MARBLE);
  p.part(t => {
    for (let y = top; y < 80; y++)
      for (let i = -5; i <= 5; i++) {
        const flute = mod(i + 5, 3) === 2;
        t.put(
          x + i,
          y,
          flute
            ? mix(a, b, i < 0 ? 0.55 : 0.3)
            : i < -3
              ? d
              : i < -1
                ? '#ffffff'
                : i < 2
                  ? b
                  : i < 4
                    ? mix(b, a, 0.35)
                    : mix(b, a, 0.62),
        );
        /* a vein in the marble */
        if (Math.abs(i - Math.sin(y / 7 + x) * 4 - Math.sin(y / 2.7) * 0.8) < 0.5 && hash(y + x) > 0.35)
          t.put(x + i, y, mix(b, '#9a7f96', 0.5));
      }
  });
  /* its head: leaves of gold below a slab */
  p.block(x - 6, top + 5, 13, 2, GOLD);
  p.part(t => {
    for (let j = 0; j < 6; j++) {
      const h = 6 + j * 0 + (5 - j) * 0.6;
      for (let i = -h; i <= h; i++)
        t.put(
          x + i,
          top - 1 + j,
          mod(Math.round(i) + 20, 4) === 0 ? '#9a6420' : j < 2 ? '#ffe08a' : i < 0 ? '#f0b840' : '#c88a28',
        );
    }
    for (const s of [-1, 1]) t.ell(x + s * 8, top, 2, 2, s < 0 ? '#ffe08a' : GOLD);
  });
  p.block(x - 10, top - 5, 21, 4, MARBLE);
  /* and its foot */
  p.block(x - 6, 78, 13, 2, GOLD);
  p.block(x - 7, 80, 15, 3, MARBLE);
  p.block(x - 9, 83, 19, 4, mix(MARBLE, '#a08c90', 0.25));
};
/* three candles on an arm that sticks out of the column */
const sconce = (p, x) => {
  p.part(t => {
    t.rect(x - 1, 47, 3, 8, GOLD);
    t.rect(x - 1, 47, 1, 8, '#ffe08a');
    t.ell(x, 55, 2, 1.6, '#c88a28');
    for (let i = -5; i <= 5; i++)
      t.rect(x + i, 48 - (Math.abs(i) > 3 ? 1 : 0) + (Math.abs(i) < 2 ? 1 : 0), 1, 1, i < 0 ? '#ffe08a' : GOLD);
    for (const i of [-5, 0, 5]) t.rect(x + i - 1, i ? 46 : 43, 3, 1, '#ffd45e');
    t.rect(x, 44, 1, 5, GOLD);
    for (const i of [-5, 0, 5]) {
      t.rect(x + i, i ? 42 : 39, 1, 4, '#fff8e8');
      t.rect(x + i + 1, i ? 42 : 39, 1, 4, '#dccdb8');
    }
  });
};
/* a banner on a pole, w wide, with a crown on it */
const banner = (p, cx, y, long, c) => {
  const [a, b, d] = tones(c);
  p.part(t => {
    for (let i = -11; i <= 11; i++) {
      const end =
          long - (11 - Math.abs(i)) * -0.1 - Math.max(0, 9 - Math.abs(Math.abs(i) - 11) * 1) * 0 + (Math.abs(i) / 11) * 7 - 7,
        fold = Math.sin(i * 0.62 + 0.6);
      for (let j = 0; j < end; j++) {
        const rim = Math.abs(i) > 9 || j > end - 3;
        t.put(
          cx + i,
          y + j,
          rim
            ? fold > 0.3
              ? '#ffe08a'
              : fold > -0.5
                ? '#e8ac3a'
                : '#b47820'
            : fold > 0.45
              ? d
              : fold > -0.45
                ? b
                : mix(b, a, 0.6),
        );
      }
    }
  });
  p.art(
    cx - 6,
    y + Math.round(long * 0.1) + 1,
    [
      'g.....g.....g',
      'gg...ggg...gg',
      'ggg.ggggg.ggg',
      'ggggggggggggg',
      'gwggggwggggwg',
      'ggggggggggggg',
      '.ddddddddddd.',
      '.............',
      '.ggggggggggg.',
    ],
    { g: '#ffd45e', w: '#fff8dc', d: '#c88a28' },
  );
  for (const j of [0.5, 0.72])
    for (const i of [-5, 0, 5])
      p.art(cx + i - 1, y + Math.round(long * j), ['.g.', 'ggg', '.g.'], { g: mix('#ffd45e', c, 0.25) });
  p.part(t => {
    t.rect(cx - 14, y - 2, 29, 2, GOLD);
    t.rect(cx - 14, y - 2, 29, 1, '#ffe08a');
    for (const s of [-15, 15]) t.ell(cx + s, y - 1, 1.6, 1.6, '#ffd45e');
  });
};
/* a suit of armour on its plinth, with a halberd. Is it empty? */
const armour = (p, x) => {
  const S = '#a4b0c8',
    [a, b, d, e] = tones(S);
  shadow(p, x, 92, 26);
  p.block(x - 11, 86, 22, 6, mix(MARBLE, '#a08c90', 0.3));
  p.block(x + 11, 34, 1, 52, '#8a5a38');
  p.part(t =>
    t.art(
      x + 6,
      24,
      [
        '.....e....',
        '.....e....',
        '.....e....',
        '.....ed...',
        '....eedb..',
        'e...ee.dbb',
        'dd..ee.ddb',
        '.dddeedddb',
        '..d.ee.ddb',
        '....ee.dbb',
        '.....e.bb.',
        '.....e....',
      ],
      { a, b, d, e },
    ),
  );
  /* legs */
  for (const s of [-1, 1])
    p.part(t => {
      const X = x + s * 4 - 2;
      t.rect(X, 74, 5, 10, b);
      t.rect(X, 74, 1, 10, e);
      t.rect(X + 4, 74, 1, 10, a);
      t.rect(X - 1, 76, 6, 3, d);
      t.rect(X, 79, 5, 1, a);
      t.rect(X - (s < 0 ? 2 : 0), 83, 7, 3, d);
      t.rect(X - (s < 0 ? 2 : 0), 85, 7, 1, a);
    });
  p.oy += 9;
  /* the skirt and the body */
  p.part(t => {
    for (let j = 0; j < 7; j++) {
      const h = 6 + j * 0.45;
      t.rect(x - h, 61 + j, h * 2 + 1, 1, j % 3 === 2 ? a : b);
      t.rect(x - h, 61 + j, 2, 1, d);
    }
    for (let j = 0; j < 16; j++) {
      const h = j < 9 ? 8 : 8 - (j - 8) * 0.35;
      for (let i = -h; i <= h; i++)
        t.put(x + i, 45 + j, i < -h + 2 ? d : Math.abs(i) < 0.6 ? e : i < 0 ? mix(b, d, 0.4) : i > h - 2 ? a : b);
    }
    t.rect(x - 6, 59, 13, 2, '#8a4a30');
    t.rect(x - 1, 59, 3, 2, '#ffd45e');
    for (const i of [-5, 5]) t.put(x + i, 48, '#ffd45e');
  });
  /* arms: one at the side, one round the pole */
  p.part(t => {
    t.ell(x - 10, 48, 3.6, 3.6, d);
    t.ell(x - 9, 49.5, 2.6, 2.2, b);
    t.rect(x - 12, 52, 4, 12, b);
    t.rect(x - 12, 52, 1, 12, e);
    t.rect(x - 12, 57, 4, 1, a);
    t.rect(x - 12, 63, 5, 3, d);
  });
  p.part(t => {
    t.ell(x + 10, 48, 3.6, 3.6, b);
    t.ell(x + 9, 47, 2, 1.6, d);
    t.rect(x + 9, 52, 4, 7, b);
    t.rect(x + 12, 52, 1, 7, a);
    t.rect(x + 8, 58, 5, 4, d);
    t.rect(x + 8, 61, 5, 1, a);
  });
  /* the helmet, with a feather */
  p.part(t => {
    for (let i = 0; i < 11; i++) {
      const y = 28 - Math.sin((i / 10) * Math.PI * 0.8) * 5 + i * 0.5;
      t.rect(x - 1 - i, y, 2, 4 - Math.abs(i - 6) * 0.25, i % 3 === 2 ? '#e8566a' : '#c8283e');
    }
  });
  p.part(t => {
    t.ell(x, 37, 6, 7, b);
    t.ell(x - 1.6, 35, 3.6, 4.4, d);
    t.rect(x - 3, 31, 2, 2, e);
    t.rect(x - 6, 36, 13, 3, a);
    t.rect(x - 5, 37, 11, 1, '#20182c');
    t.rect(x - 6, 35, 13, 1, e);
    for (const i of [-3, 0, 3]) for (const j of [40, 42]) t.put(x + i, j, '#3a3450');
    t.rect(x - 5, 44, 11, 2, d);
    t.rect(x, 30, 1, 5, '#ffd45e');
  });
  p.oy -= 9;
};
/* the throne below its canopy, on two steps */
const throne = (p, x, top) => {
  const [a, b, d] = tones(RED);
  /* cloth behind it, with small crowns woven in */
  p.part(t => {
    for (let y = top + 8; y < 80; y++)
      for (let i = -21; i <= 21; i++) {
        const f = Math.sin(i * 0.72);
        t.put(x + i, y, mix(BLUE, '#141638', f > 0.4 ? 0.2 : f > -0.4 ? 0.36 : 0.52));
      }
  });
  for (let y = top + 14; y < 78; y += 9) for (const i of [-15, 15]) p.art(x + i - 1, y, ['c.c', 'ccc'], { c: '#8a7ac0' });
  /* curtains to both sides, held by a cord */
  for (const s of [-1, 1])
    p.part(t => {
      for (let y = top + 6; y < 80; y++) {
        const v = y < 56 ? (y - top) / (56 - top) : 1 - (y - 56) / 40,
          wide = 12 - v * v * 6;
        for (let i = 0; i < wide; i++) {
          const f = Math.sin((i / wide) * 9 + 0.6);
          t.put(x + s * (23 - i), y, f > 0.4 ? d : f > -0.3 ? b : mix(b, a, 0.7));
        }
      }
      t.rect(x + s * 20 - 3, 55, 6, 2, '#ffd45e');
      t.rect(x + s * 17 - 1, 57, 2, 5, GOLD);
    });
  /* the valance, in scallops with tassels, and a crown on top */
  p.part(t => {
    for (let i = -25; i <= 25; i++) {
      const u = mod(i + 25, 10),
        deep = 5 + Math.sqrt(Math.max(0, 25 - (u - 5) ** 2)) * 0.6;
      for (let j = 0; j < deep; j++) t.put(x + i, top + 3 + j, j > deep - 2 ? '#ffd45e' : u < 3 ? d : u < 7 ? b : mix(b, a, 0.6));
    }
    t.rect(x - 26, top, 53, 4, GOLD);
    t.rect(x - 26, top, 53, 1, '#ffe08a');
    t.rect(x - 26, top + 3, 53, 1, '#9a6420');
    for (let i = -22; i <= 22; i += 4) t.rect(x + i, top + 1, 2, 1, '#fff0b8');
  });
  for (let i = -20; i <= 20; i += 10)
    p.art(
      x + i - 1,
      top + 12,
      ['g', 'y', 'g'].map(k => k + k),
      { g: GOLD, y: '#ffe08a' },
    );
  /* two steps of marble */
  for (const [y, h, half] of [
    [86, 7, 28],
    [80, 6, 23],
  ]) {
    p.block(x - half, y, half * 2 + 1, h, MARBLE);
    p.rect(x - half + 1, y + 1, half * 2 - 1, 1, '#fff8ec');
    p.rect(x - half, y + 2, half * 2 + 1, 1, '#b8a4a4');
    for (let i = -half + 6; i < half; i += 11) p.rect(x + i, y + 3, 1, h - 4, '#c4b2ae');
  }
  /* the carpet comes up over them */
  for (const [y, h] of [
    [80, 6],
    [86, 7],
  ])
    for (let i = -12; i <= 12; i++)
      for (let j = 0; j < h; j++)
        p.put(x + i, y + j, Math.abs(i) > 10 ? (j < 2 ? '#ffe08a' : GOLD) : j < 2 ? d : j === 2 ? a : b);
  /* the chair: a high back of gold and velvet, buttons in it, arms that end in balls */
  p.part(t => {
    for (let y = 33; y < 70; y++) {
      const h = arch(y, 26, 11);
      for (let i = Math.ceil(-h); i <= h; i++) {
        const e = h - Math.abs(i);
        t.put(
          x + i,
          y,
          e < 1
            ? i < 0
              ? '#ffe08a'
              : '#b47820'
            : e < 2.6
              ? i < 0
                ? '#f0b840'
                : GOLD
              : e < 3.4
                ? '#8a4a20'
                : i < -3
                  ? d
                  : i < 4
                    ? b
                    : mix(b, a, 0.5),
        );
      }
    }
  });
  for (let r = 0; r < 4; r++)
    for (let i = -1; i <= 1; i++) {
      const X = x + i * 5 + (r % 2 ? 2.5 : 0),
        Y = 42 + r * 5;
      if (Math.abs(X - x) > 6) continue;
      p.put(X, Y, '#ffd45e');
      p.put(X - 1, Y + 1, a);
      p.put(X + 1, Y + 1, a);
      p.put(X, Y - 1, mix(b, a, 0.5));
    }
  p.part(t => {
    t.art(x - 5, 22, ['g....g....g', 'gg..ggg..gg', 'ggg.ggg.ggg', 'ggggggggggg', 'gbggrrrggbg', 'ggggrrrgggg', '.ddddddddd.'], {
      g: '#ffd45e',
      r: '#ff5a6e',
      b: '#6ac8ff',
      d: '#b47820',
    });
    for (const s of [-1, 1]) t.ell(x + s * 11, 37, 1.6, 1.6, '#ffe08a');
  });
  /* the seat, its fringe, legs */
  p.part(t => {
    t.rect(x - 11, 62, 23, 5, b);
    t.rect(x - 11, 62, 23, 1, '#f08a90');
    t.rect(x - 10, 63, 21, 1, d);
    t.rect(x - 12, 67, 25, 3, GOLD);
    t.rect(x - 12, 67, 25, 1, '#ffe08a');
    for (let i = -10; i <= 10; i += 5) t.rect(x + i, 68, 1, 1, '#ff5a6e');
    for (const s of [-1, 1]) {
      t.rect(x + s * 10 - 1, 70, 3, 9, s < 0 ? '#f0b840' : '#b47820');
      t.rect(x + s * 10 - 2, 77, 5, 2, '#ffd45e');
    }
  });
  for (const s of [-1, 1])
    p.part(t => {
      t.rect(x + s * 12 - 1, 55, 3, 12, s < 0 ? '#f0b840' : '#b47820');
      t.rect(x + s * 12 - 2, 53, 5, 2, '#ffe08a');
      t.ell(x + s * 12, 51.5, 2, 2, s < 0 ? '#ffe08a' : '#e8ac3a');
    });
};
/* the king himself, in oils */
const portrait = (p, x, y) => {
  p.part(t => {
    t.rect(x - 17, y, 35, 32, GOLD);
    t.rect(x - 17, y, 35, 1, '#ffe08a');
    t.rect(x - 17, y, 1, 32, '#ffe08a');
    t.rect(x - 17, y + 31, 35, 1, '#8a5a1c');
    t.rect(x + 17, y, 1, 32, '#8a5a1c');
    for (let i = -15; i < 17; i += 4) for (const j of [1, 29]) t.rect(x + i, y + j, 2, 1, '#fff0b8');
    for (let j = 3; j < 29; j += 4) for (const i of [-16, 16]) t.rect(x + i, y + j, 1, 2, '#fff0b8');
    t.rect(x - 14, y + 3, 29, 26, '#7a4a20');
    for (let j = 0; j < 24; j++)
      for (let i = -13; i <= 13; i++)
        t.put(x + i, y + 4 + j, Math.hypot(i + 2, j - 10) + th(x + i, y + j) * 3 < 12 ? '#6a7a68' : '#46564e');
  });
  for (let j = 0; j < 9; j++) {
    const h = 7 + j * 0.6;
    p.rect(x - h, y + 19 + j, h * 2 + 1, 1, j < 3 ? '#fff4ec' : RED);
    if (j < 3) p.put(x - 4 + j * 4, y + 20 + (j % 2), INK);
  }
  p.rect(x - 7, y + 11, 13, 9, '#b07840');
  p.rect(x - 6, y + 10, 11, 1, '#c89058');
  p.rect(x - 9, y + 14, 6, 6, '#8a5a38');
  p.rect(x - 9, y + 14, 6, 1, '#a87048');
  p.put(x - 8, y + 15, INK);
  p.rect(x - 2, y + 13, 3, 1, INK);
  p.put(x - 1, y + 14, INK);
  p.rect(x + 4, y + 9, 2, 3, '#8a5a38');
  p.art(x - 5, y + 5, ['g..g..g..', 'gg.g.gg..', 'ggggggg..', 'wwwwwwww.'], { g: '#ffd45e', w: '#fff4ec' });
};
/* a harp for the evenings */
const harp = (p, x) => {
  shadow(p, x, 92, 30);
  for (let i = 0; i < 9; i++) p.line([[x - 9 + i * 2, 50 + Math.abs(i - 3) * 0.8], [x - 7 + i * 2, 86 - i * 3.6]], '#fff4d8'); // prettier-ignore
  p.part(t => {
    for (let j = 0; j < 42; j++) t.rect(x - 13 + (j > 36 ? 0 : 0), 47 + j, 3, 1, mod(j, 7) === 0 ? '#9a6420' : '#f0b840');
    for (let j = 0; j < 42; j++) t.rect(x - 13, 47 + j, 1, 1, '#ffe08a');
    for (let i = 0; i < 24; i++) t.rect(x - 11 + i, 46 + Math.sin(i / 5.4) * 4 - i * 0.1, 1, 3, i < 12 ? '#ffd45e' : GOLD);
    for (let j = 0; j < 36; j++) t.rect(x + 12 - j * 0.56, 50 + j, 4, 1, j % 9 === 0 ? '#ffe08a' : '#c88a28');
    t.ell(x - 12, 45, 3, 3, '#ffe08a');
    t.ell(x - 12, 45, 1.2, 1.2, '#c88a28');
    t.rect(x - 15, 87, 18, 4, '#c88a28');
    t.rect(x - 15, 87, 18, 1, '#ffe08a');
  });
};
const lustre = (p, x, y) => {
  for (let j = T; j < y - 14; j++) p.put(x + (j % 3 === 0 ? 1 : 0), j, j % 3 ? '#8a5a1c' : '#ffd45e');
  p.part(t => {
    t.ell(x, y - 13, 2, 2, '#ffe08a');
    t.rect(x - 1, y - 12, 3, 14, GOLD);
    t.rect(x - 1, y - 12, 1, 14, '#ffe08a');
    for (let i = -16; i <= 16; i++) t.rect(x + i, y + 3 - (i / 16) ** 2 * 3, 1, 2, i < 0 ? '#ffd45e' : '#c88a28');
    t.ell(x, y + 6, 3, 2.4, GOLD);
    for (const i of [-15, -9, 0, 9, 15]) {
      const b = y + (Math.abs(i) === 9 ? 2 : 0);
      t.rect(x + i - 1, b, 3, 1, '#ffe08a');
      t.rect(x + i, b - 4, 1, 4, '#fff8e8');
      t.rect(x + i + 1, b - 4, 1, 4, '#dccdb8');
    }
  });
  for (const i of [-12, -6, 0, 6, 12])
    p.art(x + i, y + 7 - Math.round((i / 12) ** 2 * 2) + (i ? 0 : 3), ['w', 'b', 'w'], { w: '#ffffff', b: '#a8dcf4' });
};
export function throneRoom(more, { up, down } = {}) {
  const p = sheet(more, up, down),
    top = Math.round(T * 0.62);
  wall(p);
  const far = Math.ceil((R - 97) / BAY) + 1;
  /* what each bay has: the window, the throne, and further out windows and banners in turns */
  for (let k = -far; k <= far; k++) {
    const x = 97 + k * BAY;
    if (x < L - 50 || x > R + 50) continue;
    if (!k) {
      glass(p, x, 8 + top, 71, 21, 3);
      for (const [i, y] of [
        [-15, 51],
        [15, 51],
      ])
        arms(p, x + i, y);
      p.art(x - 4, 50, ['..r...r..', '.rrr.rrr.', 'rrrrrrrrr', 'rwrrrrrrr', '.rrrrrrr.', '..rrrrr..', '...rrr...', '....r....'], {
        r: '#e8384e',
        w: '#ffc0c8',
      });
    } else if (k % 2 && k !== 1)
      banner(p, x, 18 + Math.round(T * 0.4), 40 - Math.round(T * 0.22), k % 4 === 3 || k % 4 === -1 ? RED : BLUE);
    else if (k === -2) portrait(p, x, 26 + Math.round(T * 0.1));
    else if (k !== 1) glass(p, x, 16 + top, 62, 13, 2);
    /* above a banner, the throne and the king there is a small window, once there is a wall for it */
    if (T < -100 && k && (k % 2 || k === -2)) glass(p, x, T + 18, T + 18 + Math.min(44, -T * 0.32), 11, 1);
  }
  for (let k = -far; k <= far; k++) {
    column(p, 97 + BAY / 2 + k * BAY, T + 11);
    sconce(p, 97 + BAY / 2 + k * BAY);
  }
  /* the cornice: a red band between two of gold */
  p.rect(L, T, R - L, 6, '#8a2438');
  p.rect(L, T, R - L, 1, '#5a1830');
  p.rect(L, T + 5, R - L, 1, '#ffe08a');
  p.rect(L, T + 6, R - L, 1, INK);
  for (let x = L - mod(L, 8); x < R; x += 8) p.art(x, T + 1, ['.g..', 'ggg.', '.g..'], { g: '#e8ac3a' });
  for (const [x, y] of lustres()) lustre(p, x, y);
  /* the floor: marble in two colours, polished */
  for (let y = FLOOR; y < B; y++) {
    const d = y - 58,
      v = 1500 / d;
    for (let x = L; x < R; x++) {
      const u = ((x - 97) * 30) / d / 17 + 500.5,
        odd = (Math.floor(u) + Math.floor(v / 9)) % 2,
        rim = u - Math.floor(u) < 0.045,
        vein = hash(Math.floor(x / 3 + y * 2.3) * 1.7 + y) > 0.93;
      const c = odd ? '#e8dac8' : '#9c8494';
      p.put(x, y, rim ? mix(c, '#5a4860', 0.3) : vein ? mix(c, odd ? '#b8a0a0' : '#b8a0b0', 0.55) : c);
    }
  }
  p.rect(L, FLOOR, R - L, 1, '#4a3c50');
  p.rect(L, FLOOR + 1, R - L, 1, '#c8b4a8');
  /* the coloured light of the great window lies on it */
  for (let y = FLOOR + 2; y < B; y++)
    for (let x = 58; x < 124; x++) {
      const i = x + (y - FLOOR) * 1.1 - 70,
        n = Math.floor(i / 7);
      if (i >= 0 && i < 49 && mod(i, 7) > 1 && th(x, y) > 0.2) p.put(x, y, ['#ff8a8a50', '#ffe48a60', '#8ac8ff50'][n % 3]);
    }
  throne(p, THRONE, 9 + Math.round(T * 0.3));
  /* things that stand in the bays */
  for (let k = -far; k <= far; k++) {
    const x = 97 + k * BAY;
    if (k % 2 && k !== 1) armour(p, x);
    else if (k && k !== 1 && k !== -2) harp(p, x);
    else if (k === -2) {
      /* a bench below the king */
      shadow(p, x, 92, 44);
      for (const s of [-1, 1]) p.block(x + s * 16 - 1, 80, 3, 11, GOLD);
      p.block(x - 20, 76, 41, 5, RED);
      p.rect(x - 19, 76, 39, 1, '#f08a90');
      p.rect(x - 20, 81, 41, 1, '#ffd45e');
      for (let i = -14; i <= 14; i += 7) p.put(x + i, 78, '#ffd45e');
    }
  }
  /* the red carpet, along the whole hall */
  const [a, b, d] = tones(RED);
  for (let y = 93; y < 102; y++)
    for (let x = L; x < R; x++) {
      const j = y - 93,
        q = mod(x, 12),
        rug = hash(x * 2.1 + y * 9.7);
      p.put(
        x,
        y,
        j === 0 || j === 8
          ? '#6a1428'
          : j === 1 || j === 7
            ? q % 3 === 0
              ? '#b47820'
              : j === 1
                ? '#ffd870'
                : '#e0a030'
            : Math.abs(q - 6) + Math.abs(j - 4) === 2 || (q === 6 && j === 4)
              ? mix('#ffd45e', RED, 0.3)
              : rug > 0.86
                ? mix(b, d, 0.6)
                : rug < 0.14
                  ? mix(b, a, 0.35)
                  : b,
      );
    }
  /* sun from the window, warm light round every candle */
  for (const [x, y] of candles()) if (mod(x - 97 - BAY / 2, BAY) === 0) p.glow(x, y - 2, 26, 26, '#ffb85a', 0.34);
  for (const [x, y] of lustres()) p.glow(x, y - 4, 42, 34, '#ffb85a', 0.36);
  p.shade((x, y) => Math.max(0, (Math.abs(x - p.w / 2) - p.w / 2 + 26) / 26) * 0.24 + Math.max(0, 1 - (y - T) / 26) * 0.22);
  return p;
}
