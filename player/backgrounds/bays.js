/* The rooms in wide and in tall pictures: more of the same room to both sides, and what hangs up high on the wall.
   Everything is drawn around x = 0 and moved to where it belongs. */
import { INK, T, mix, tones } from './brushes.js';
import { barrel, board, books, frame, hole, lantern, night, pane, plant, rack, shelves, under, view } from './furniture.js';

const MIDDLE = 67,
  FIRST = 153,
  NEXT = 108;
const moved = (p, x, draw) => {
  p.ox += x;
  draw();
  p.ox -= x;
};
/* called once the walls stand: [left, right] take turns, the further out the wall goes */
export const further = (p, id) => {
  const spots = [];
  for (let k = 0; ; k++) {
    const far = FIRST + k * NEXT,
      left = MIDDLE - far + 56 > -p.ox,
      right = MIDDLE + far - 56 < p.w - p.ox;
    if (!left && !right) break;
    if (left) spots.push([MIDDLE - far, k % 2]);
    if (right) spots.push([MIDDLE + far, 1 - (k % 2)]);
  }
  const tall = T < -34;
  if (tall) moved(p, MIDDLE, () => UP[id](p, true));
  for (const [x, which] of spots)
    moved(p, x, () => {
      BAYS[id][which](p);
      if (tall) UP[id](p, false);
    });
};

/* ---- small things ---- */
const cord = (p, x, y, c = INK) => p.rect(x, T + 5, 1, y - T - 5, c);
const candle = (p, x, y, h = 6) => {
  p.part(t => (t.rect(x, y - h, 3, h, '#f4e8cc'), t.rect(x + 2, y - h, 1, h, '#cdb890')));
  p.rect(x + 1, y - h - 3, 1, 2, '#ffd45e');
  p.glow(x + 1, y - h - 3, 12, 12, '#ffb84a', 0.6);
};
const banner = (p, x, y, c, mark) => {
  p.wood(x - 9, y - 2, 19, 2, '#6b4228');
  p.part(t => {
    const [a, b, d] = tones(c);
    for (let j = 0; j < 32; j++) {
      const notch = j > 26 ? j - 26 : 0;
      for (let i = -7; i <= 7; i++) if (Math.abs(i) >= notch) t.put(x + i, y + j, i < -5 ? d : i > 5 ? a : b);
    }
  });
  p.rect(x - 5, y + 2, 11, 1, '#e8c05a');
  p.art(x - 3, y + 8, mark, { y: '#ffd86a', d: '#d8983a' });
};
/* a plant in a basket that hangs from the ceiling */
const basket = (p, x, y, leaf, c = '#c98a52') => {
  cord(p, x, y - 8, '#d8c9a0');
  for (let j = 0; j < 9; j++) for (const s of [-1, 1]) p.put(x + s * j * 0.7, y - 8 + j, '#d8c9a0');
  const [a, b, d] = tones(leaf);
  p.part(t => {
    for (let i = -7; i <= 7; i++) for (let j = 0; j < 5 - Math.abs(i) / 3; j++) t.put(x + i, y - 1 - j, (i + j) % 3 ? b : d);
    for (const [i, long] of [
      [-8, 13],
      [-5, 7],
      [5, 10],
      [8, 16],
    ])
      for (let j = 0; j < long; j++) t.rect(x + i + (j % 4 < 2 ? 0 : 1), y - 1 + j, 2, 1, j % 3 === 0 ? d : j % 3 === 1 ? b : a);
  });
  p.part(t => {
    const [e, f, g] = tones(c);
    for (let j = 0; j < 7; j++) {
      const half = 6 - Math.max(0, j - 3);
      t.rect(x - half, y + j, half * 2 + 1, 1, j % 3 === 2 ? e : f);
      t.rect(x - half, y + j, 2, 1, g);
    }
  });
};
const table = (p, x, y, w, h, c) => {
  under(p, x - 1, y + h, w + 2);
  p.wood(x + 2, y + 3, 4, h - 3, c);
  p.wood(x + w - 6, y + 3, 4, h - 3, c);
  p.wood(x, y, w, 4, c);
};
const curtains = (p, x, y, w, h, c) => {
  for (const s of [1, -1])
    p.part(t => {
      const [a, b, d] = tones(c);
      for (let j = 0; j < h; j++) {
        const wide = 9 - Math.round(3 * Math.sin((j / h) * Math.PI)),
          at = s > 0 ? x : x + w - wide;
        t.rect(at, y + j, wide, 1, b);
        for (let i = 1; i < wide; i += 3) t.put(at + i, y + j, d);
        t.put(at + wide - 1, y + j, a);
      }
    });
  p.wood(x - 4, y - 3, w + 8, 3, '#c99b5a');
};
const hills = t => {
  view(t, ['#8fd2e6', '#b4e4e2', '#d6f0d8']);
  t.ell(5, t.h - 1, 11, 8, '#5fa85a');
  t.ell(t.w - 6, t.h, 12, 7, '#4b9150');
  t.ell(t.w - 9, 7, 4, 1.5, '#ffffff');
  t.ell(t.w - 6, 6, 2, 1.5, '#ffffff');
};
const evening = t => {
  view(t, ['#5a4a94', '#a8608c', '#e8886a', '#fbc27c']);
  for (let i = 0; i * 5 < t.w; i++) {
    const h = 6 + ((i * 7) % 5) * 2;
    t.rect(i * 5, t.h - h, 5, h, '#3f3266');
    for (let j = 1; j < h - 1; j += 3) if ((i + j) % 4) t.rect(i * 5 + 1 + (j % 2) * 2, t.h - h + j, 1, 1, '#ffd98a');
  }
};
/* a plate on the wall that looks like a duck in flight */
const duck = (p, x, y) =>
  p.part(t =>
    t.art(
      x,
      y,
      [
        '.....ww......',
        '.....bww.....',
        '......bww.gg.',
        'bwwwwwwwwwggk',
        '.bwwwwwwwwggoo',
        '...bbwwwww...',
        '.....bww.....',
        '....bww......',
      ],
      { w: '#f4ecdc', b: '#b8a88e', g: '#3f8a68', k: '#1c2a28', o: '#f0a030' },
    ),
  );
const house = (t, roof, wall) => {
  t.rect(0, 0, t.w, t.h, '#a9cbd0');
  t.rect(0, t.h - 2, t.w, 2, '#7fae72');
  const m = t.w / 2;
  t.poly(
    [
      [m - 5, t.h - 7],
      [m, t.h - 12],
      [m + 5, t.h - 7],
    ],
    roof,
  );
  t.rect(m - 4, t.h - 7, 8, 6, wall);
  t.rect(m - 1, t.h - 4, 2, 3, '#5b4030');
};
/* a window with a round top */
const arch = (p, x, y, w, h) => {
  const r = w / 2;
  p.part(t => {
    t.ell(x + r - 0.5, y + r, r, r, '#8a8f98');
    t.rect(x, y + r, w, h - r, '#8a8f98');
  });
  p.part(t => {
    t.ell(x + r - 0.5, y + r, r - 3, r - 3, '#9fdaf0');
    t.rect(x + 3, y + r, w - 6, h - r - 3, '#c4ecf4');
  });
  p.ell(x + r - 4, y + r + 4, 5, 2, '#ffffff');
  p.ell(x + r - 1, y + r + 2, 3, 2, '#ffffff');
  p.rect(x + r - 1, y + 2, 2, h - 4, '#6a7080');
  p.rect(x + 3, y + r + 6, w - 6, 2, '#6a7080');
  p.block(x - 2, y + h, w + 4, 3, '#a4a8b0');
};
const jars = (p, l) => {
  for (const [x, y, c, s] of l)
    p.part(t => {
      const [a, b, d] = tones(c);
      t.ell(x, y - 5, s, 4, b);
      t.rect(x - s + 1, y - 7, 1, 4, d);
      t.rect(x + s - 1, y - 6, 1, 3, a);
      t.rect(x - 2, y - 11, 5, 2, b);
      t.rect(x - 2, y - 11, 5, 1, d);
    });
};
const pile = (p, x, y, rows, wide) => {
  under(p, x - 1, y + 1, wide * 8 + 2);
  for (let r = 0; r < rows; r++)
    for (let i = 0; i < wide - (r % 2); i++)
      p.block(x + i * 8 + (r % 2) * 4, y - 4 - r * 5, 7, 4, ['#c4633f', '#b4553a', '#d57a55'][(r * 2 + i) % 3]);
};

/* ---- up on the wall, 34 rows and more above the usual ceiling. main: in the middle of the room itself ---- */
const MOON = ['..yyy..', '.yyd...', 'yyd....', 'yyd....', 'yyd....', '.yyd...', '..yyy..'],
  STAR = ['...y...', '...y...', '..yyy..', 'yyyyyyy', '..yyy..', '.yy.yy.', '.y...y.'];
const UP = {
  cobble(p, main) {
    /* a wheel full of candles */
    const x = main ? -8 : 0,
      y = -14;
    cord(p, x, y - 9, '#8a8494');
    for (let j = 0; j < 9; j++) for (const s of [-1, 1]) p.put(x + s * j * 1.8, y - 9 + j, '#8a8494');
    p.wood(x - 18, y, 37, 4, '#7a4a2e');
    for (const i of [-17, -6, 4, 15]) candle(p, x + i, y, 5);
    p.glow(x, y - 4, 44, 30, '#ffb84a', 0.3);
    banner(p, -47, -42, '#6a4a9a', MOON);
    banner(p, main ? 72 : 46, -42, '#3f6a8a', STAR);
  },
  rollo(p, main) {
    basket(p, -40, -16, '#5aa848');
    basket(p, 2, main ? -34 : -26, '#7cc45a', '#8fb0c4');
    basket(p, 43, -14, '#4f9f6a', '#d8a45a');
  },
  bruno(p, main) {
    /* paper windows, up where the steam goes */
    for (const x of main ? [-39, -7, 25] : [-46, -14, 18]) {
      frame(p, x, -44, 28, 24, '#7d4c30', t => {
        t.rect(0, 0, 24, 20, '#fdf0d6');
        for (let i = 6; i < 24; i += 6) t.rect(i - 1, 0, 1, 20, '#b98a60');
        for (let j = 6; j < 20; j += 7) t.rect(0, j, 24, 1, '#b98a60');
      });
    }
    p.glow(0, -30, 62, 34, '#ffd9a0', 0.35);
  },
  gus(p, main) {
    for (const [x, y] of [
      [-38, -20],
      [-20, -31],
      [-2, -42],
    ])
      duck(p, x, y);
    /* and a sign from some street */
    p.part(t => {
      for (let j = 0; j < 21; j++) {
        const half = 10 - Math.max(0, 6 - j, j - 14);
        t.rect(38 - half, -44 + j, half * 2 + 1, 1, '#f4ecdc');
      }
    });
    for (let j = 0; j < 19; j++) {
      const half = 9 - Math.max(0, 5 - j, j - 13);
      p.rect(38 - half, -43 + j, half * 2 + 1, 1, '#d0453c');
    }
    p.art(31, -36, ['ww.www.w.ww', 'w...w.w.www', '.w..w.w.ww.', 'ww..w.w.w..'], { w: '#ffffff' });
    if (main) {
      p.block(-66, -40, 22, 8, '#3f7a9a');
      p.rect(-63, -37, 16, 1, '#e8f4f8');
      p.rect(-63, -35, 11, 1, '#e8f4f8');
    }
  },
  moby(p) {
    hole(p, -34, -24, 15);
    hole(p, 34, -24, 15);
    /* a net with corks between them */
    p.part(t => {
      for (let x = -17; x <= 17; x++) {
        const top = -42 + Math.round((1 - (x / 17) ** 2) * 5),
          low = top + 20 + Math.round((1 - (x / 17) ** 2) * 6);
        for (let y = top; y <= low; y++)
          if ((x + y + 100) % 6 === 0 || (x - y + 102) % 6 === 0 || y === top) t.put(x, y, '#d8c49a');
      }
    }, '#1d3f6380');
    for (const [x, y] of [
      [-13, -39],
      [-4, -37],
      [5, -37],
      [14, -40],
    ])
      p.part(t => (t.ell(x, y, 2, 2, '#e0763c'), t.put(x - 1, y - 1, '#ffb884')));
    p.part(t => t.art(-5, -26, ['....o...', '.o.ooo.o', '.ooohooo', '..ooooo.', '..oo.oo.'], { o: '#f0885c', h: '#ffc4a0' }));
  },
  brick(p, main) {
    if (!main) {
      arch(p, -14, -46, 28, 36);
      return;
    }
    arch(p, 4, -48, 28, 36);
    /* a pulley with a bucket */
    p.wood(-46, T + 7, 4, 9, '#8a5a3a');
    p.part(t => (t.ell(-44, T + 19, 4, 4, '#8a93a0'), t.ell(-44, T + 19, 1.4, 1.4, '#3a3f4a')));
    p.rect(-48, T + 19, 1, -26 - T, '#d8b878');
    p.part(t => {
      for (let j = 0; j < 10; j++) t.rect(-54 + j * 0.3, -6 + j, 13 - j * 0.6, 1, j === 3 ? '#5a6472' : '#98a4b0');
      t.rect(-53, -5, 2, 8, '#d0d8e0');
      t.rect(-53, -8, 11, 2, '#d8ccb4');
    });
  },
  nimbo(p) {
    /* a mobile: clouds, a moon and stars on threads */
    const thread = (x, y) => cord(p, x, y, '#8a80c4');
    for (const [x, y, s] of [
      [-44, -20, 1],
      [6, -30, 1.3],
      [48, -16, 1],
    ]) {
      thread(x, y);
      p.part(t => {
        t.ell(x, y, 6 * s, 4 * s, '#e8ecff');
        t.ell(x - 6 * s, y + 2, 4 * s, 3 * s, '#e8ecff');
        t.ell(x + 6 * s, y + 2, 5 * s, 3 * s, '#e8ecff');
        t.rect(x - 9 * s, y + 3 * s, 19 * s, 2, '#b0b4e4');
        t.ell(x - 2, y - 2, 3 * s, 1.6, '#ffffff');
      }, '#2c2858');
    }
    thread(-20, -36);
    p.part(t => t.art(-24, -36, MOON, { y: '#fff0b4', d: '#e8c46a' }), '#2c2858');
    p.glow(-21, -33, 16, 16, '#ffe8a0', 0.4);
    for (const [x, y] of [
      [-32, -42],
      [-7, -18],
      [26, -44],
      [31, -22],
    ]) {
      thread(x, y);
      p.part(t => t.art(x - 2, y, ['..y..', '.yyy.', 'yyyyy', '.yyy.', '.y.y.'], { y: '#ffe27a' }), '#2c2858');
    }
  },
  nook(p) {
    /* a long shelf with tiny houses, and a cuckoo clock */
    const l = [
      [-46, '#d9785a', '#f2e2be', 9],
      [-33, '#5f8fb0', '#e8d0a8', 12],
      [-19, '#6f9a5c', '#f0dcc0', 8],
      [-6, '#d0a040', '#f4e6d8', 11],
    ];
    board(p, -52, -14, 58, '#8a5a38');
    for (const [x, roof, wall, h] of l)
      p.part(t => {
        const [a, b, d] = tones(roof);
        t.rect(x + 1, -14 - h, 9, h, wall);
        for (let j = 0; j < 6; j++) t.rect(x + 5 - j, -20 - h + j, 1 + j * 2, 1, j === 5 ? a : j < 2 ? d : b);
        t.rect(x + 4, -18, 3, 4, '#5b4030');
        t.rect(x + 2, -13 - h, 2, 2, '#ffe08a');
        t.rect(x + 7, -13 - h, 2, 2, '#ffe08a');
      });
    p.part(t => {
      for (let j = 0; j < 9; j++) t.rect(34 - j, -46 + j, 1 + j * 2, 1, j > 6 ? '#5a3220' : '#8a5232');
      t.rect(27, -37, 15, 15, '#a86a3e');
      t.rect(27, -37, 2, 15, '#c88a58');
      t.ell(34, -29, 5, 5, '#f8efd8');
      t.rect(32, -41, 5, 4, '#3a2018');
    });
    p.rect(34, -32, 1, 4, INK);
    p.rect(34, -29, 3, 1, INK);
    for (const [x, long] of [
      [30, 11],
      [38, 7],
    ]) {
      p.rect(x, -21, 1, long, '#6a5a48');
      p.part(t => t.rect(x - 1, -21 + long, 3, 6, '#7a5a34'));
    }
  },
};

/* ---- to the sides. Each stands between -52 and 52 ---- */
const BAYS = {
  cobble: [
    p => {
      night(p, 6, 27);
      /* a table for looking into the future */
      table(p, 16, 60, 32, 23, '#6e4429');
      p.part(t => {
        for (let j = 0; j < 9; j++)
          t.rect(20 + (j % 3 === 2 ? 1 : 0), 60 + j, 24 - (j % 3 === 2 ? 2 : 0), 1, j === 7 ? '#e8c05a' : '#7a4a9a');
      });
      p.block(27, 56, 10, 3, '#c99b3e');
      p.part(t => {
        t.ell(31.5, 49, 7, 7, '#7a6ad0');
        t.ell(30, 47, 4.5, 4.5, '#a89af0');
        t.rect(28, 45, 2, 2, '#ffffff');
      });
      p.glow(32, 49, 20, 20, '#a08aff', 0.5);
      candle(p, 42, 60, 8);
      barrel(p, -36, 86, 22, 24, '#7a4a30');
    },
    p => {
      shelves(p, -44, 18, 34, 61, '#6e4429', [
        (x, y, w) => books(p, x + 1, y, w - 2, 61),
        (x, y) =>
          jars(p, [
            [x + 5, y, '#5f8a6a', 4],
            [x + 14, y, '#a85a6a', 3],
            [x + 23, y, '#6a7ab0', 4],
          ]),
        (x, y, w) => books(p, x + 1, y, w - 8, 87),
        (x, y, w) => books(p, x + 1, y, w - 2, 17),
      ]);
      night(p, 22, 27);
      /* a broom, and his spare staff */
      p.part(t => {
        t.rect(6, 36, 2, 34, '#a8713f');
        for (let j = 0; j < 14; j++) t.rect(4 - j / 4, 70 + j, 6 + j / 2, 1, j < 2 ? '#d6453d' : j % 3 ? '#e0b45e' : '#b8883c');
      });
      barrel(p, 34, 86, 22, 19, '#7a4a30');
    },
  ],
  rollo: [
    p => {
      pane(p, -8, 14, 32, 30, '#e2d3ae', hills);
      plant(p, 36, 86, '#7a6ab0', '#4f9f4a', 30, 11);
      p.oy += 5;
      /* a glass box with a small wood in it */
      table(p, -14, 64, 40, 15, '#96653f');
      p.part(t => t.rect(-9, 48, 30, 16, '#b8dcd4'));
      p.rect(-9, 59, 30, 5, '#7a5236');
      p.rect(-9, 58, 30, 1, '#5aa848');
      for (const [x, h] of [
        [-5, 6],
        [0, 9],
        [6, 5],
        [12, 8],
        [17, 5],
      ]) {
        p.rect(x, 58 - h, 1, h, '#2f7a42');
        p.ell(x, 58 - h, 2, 2, '#63b552');
      }
      p.rect(-7, 50, 1, 6, '#ffffff');
      p.rect(-9, 48, 30, 1, '#e8fff8');
      p.oy -= 5;
      plant(p, -38, 86, '#c4643c', '#7fb84a', 36, 4);
    },
    p => {
      plant(p, -38, 87, '#d8b26a', '#4f9f4a', 24, 8);
      pane(p, -20, 14, 32, 30, '#e2d3ae', hills);
      shelves(p, 22, 34, 28, 47, '#7a5236', [
        (x, y, w) => books(p, x + 1, y, w - 2, 23),
        (x, y) =>
          jars(p, [
            [x + 5, y, '#e0a45a', 4],
            [x + 16, y, '#5fb0c4', 4],
          ]),
        (x, y, w) => books(p, x + 1, y, w - 6, 48),
      ]);
      /* a soft seat */
      under(p, -20, 86, 32);
      p.part(t => {
        t.ell(-4, 78, 16, 9, '#e0763c');
        t.ell(-7, 73, 10, 5, '#ff9a5c');
        t.ell(-9, 72, 5, 2, '#ffc08a');
        t.rect(-19, 84, 31, 2, '#b8542a');
      });
    },
  ],
  bruno: [
    p => {
      /* sliding doors to the next bath */
      frame(p, -26, 16, 60, 64, '#7d4c30', t => {
        t.rect(0, 0, 56, 60, '#fdf0d6');
        for (let i = 7; i < 56; i += 7) t.rect(i, 0, 1, 44, '#b98a60');
        for (let j = 8; j < 44; j += 9) t.rect(0, j, 56, 1, '#b98a60');
        t.rect(0, 44, 56, 16, '#a8713f');
        t.rect(0, 44, 56, 1, '#7d4c30');
        t.rect(27, 0, 3, 60, '#7d4c30');
        t.rect(23, 28, 2, 6, '#5a3424');
        t.rect(32, 28, 2, 6, '#5a3424');
      });
      p.glow(4, 36, 44, 38, '#ffd9a0', 0.3);
      plant(p, 44, 88, '#5a6f86', '#5a9a4c', 22, 5);
      plant(p, -40, 87, '#8a5736', '#6fae58', 30, 2);
    },
    p => {
      lantern(p, 40, 12);
      /* a tub of cedar, with a duck */
      under(p, -42, 86, 44);
      p.part(t => {
        const [a, b, d] = tones('#c08a50');
        for (let j = 0; j < 26; j++)
          for (let i = 0; i < 42; i++) t.put(-41 + i, 60 + j, i % 7 === 0 ? a : i < 7 ? d : i > 35 ? a : b);
        t.rect(-41, 66, 42, 2, '#e0b45e');
        t.rect(-41, 79, 42, 2, '#e0b45e');
        t.rect(-39, 60, 38, 2, '#8fd8e0');
      });
      p.part(t =>
        t.art(-24, 52, ['..yyy..', '..yky..', 'o.yyy..', '.yyyyyy', '.yyyyy.'], { y: '#ffd84a', k: '#33242a', o: '#f08a3c' }),
      );
      /* a scroll */
      p.wood(-30, 14, 20, 2, '#5a3424');
      p.part(t => t.rect(-28, 16, 16, 34, '#f8efd8'));
      p.wood(-30, 50, 20, 2, '#5a3424');
      p.ell(-20, 24, 4, 4, '#e0604a');
      p.poly(
        [
          [-27, 44],
          [-21, 33],
          [-14, 44],
        ],
        '#7a86a8',
      );
      shelves(p, 12, 48, 24, 33, '#8a5736', [
        (x, y, w) => p.part(t => (t.rect(x + 2, y - 4, w - 5, 4, '#f4ead8'), t.rect(x + 2, y - 8, w - 5, 4, '#7fb4d0'))),
        (x, y, w) => p.part(t => (t.rect(x + 2, y - 4, w - 5, 4, '#e08a7a'), t.rect(x + 2, y - 8, w - 5, 4, '#f4ead8'))),
      ]);
    },
  ],
  gus: [
    p => {
      pane(p, -12, 14, 34, 32, '#f6eeda', hills);
      curtains(p, -17, 12, 44, 38, '#e0a84a');
      /* a shop's trolley, a long way from the shop */
      under(p, 24, 87, 26);
      p.part(t => {
        t.rect(20, 58, 6, 2, '#d0453c');
        for (let j = 0; j < 14; j++)
          for (let i = j / 3; i < 26 - j / 4; i++)
            if (j % 4 === 0 || Math.round(i) % 4 === 0 || j === 13) t.put(25 + i, 60 + j, '#c8d0dc');
        t.rect(28, 78, 21, 2, '#8a93a4');
        t.rect(28, 73, 2, 6, '#8a93a4');
        t.ell(31, 84, 2.4, 2.4, '#3a3f4a');
        t.ell(46, 84, 2.4, 2.4, '#3a3f4a');
      });
      for (const [x, c] of [
        [30, '#e8a24a'],
        [36, '#6fae58'],
        [42, '#d8655a'],
      ])
        p.part(t => t.ell(x, 58, 3.4, 4, c));
      /* a post box */
      under(p, -42, 86, 20);
      p.part(t => {
        t.ell(-33, 50, 8, 5, '#e05a4a');
        t.rect(-41, 50, 17, 35, '#d0453c');
        t.rect(-41, 50, 3, 35, '#f08070');
        t.rect(-27, 50, 3, 35, '#9a2f2c');
        t.rect(-42, 83, 19, 3, '#5a2024');
      });
      p.rect(-38, 55, 11, 2, '#33141a');
      p.rect(-37, 62, 9, 7, '#f4ecdc');
    },
    p => {
      /* chairs from a cafe, stacked, and a parasol */
      under(p, -42, 86, 24);
      for (let k = 0; k < 4; k++)
        p.part(t => {
          t.rect(-40, 72 - k * 7, 18, 3, k % 2 ? '#f0ece0' : '#5fae9a');
          t.rect(-40, 60 - k * 7, 3, 14, k % 2 ? '#f0ece0' : '#5fae9a');
          if (!k) for (const x of [-39, -25]) t.rect(x, 75, 2, 11, '#c8ccd8');
        });
      pane(p, -8, 14, 34, 32, '#f6eeda', hills);
      curtains(p, -13, 12, 44, 38, '#d8655a');
      under(p, -10, 84, 40);
      p.wood(-8, 58, 36, 25, '#b07a4a', 8);
      for (const y of [62, 70, 78]) p.block(6, y - 1, 8, 2, '#e8c05a');
      /* a row of ducks that are all yellow */
      for (const x of [-6, 4, 14])
        p.part(t =>
          t.art(x, 51, ['..yyy.', 'o.yky.', '..yyy.', 'yyyyyy', '.yyyyy', '.yyyy.'], {
            y: '#ffd84a',
            k: '#33242a',
            o: '#f08a3c',
          }),
        );
      p.part(t => {
        t.rect(42, 40, 2, 44, '#e8e0d0');
        for (let j = 0; j < 26; j++)
          t.rect(
            43 - (3 + Math.sin((j / 26) * 3) * 2),
            22 + j,
            7 + Math.sin((j / 26) * 3) * 4,
            1,
            (j >> 2) % 2 ? '#e8583c' : '#fff0dc',
          );
        t.rect(36, 84, 14, 3, '#7a8090');
      });
    },
  ],
  moby: [
    p => {
      hole(p, 4, 36, 14);
      /* an anchor against the wall */
      under(p, 16, 86, 34);
      p.part(t => {
        const c = '#8a98a8';
        t.ell(33, 42, 5, 5, c);
        t.rect(31, 46, 5, 36, c);
        t.rect(24, 51, 19, 4, c);
        for (let i = -15; i <= 15; i++) t.rect(33 + i, 82 - (i * i) / 14, 2, 5, c);
        for (const s of [-1, 1])
          t.poly(
            [
              [33 + s * 11, 66],
              [33 + s * 19, 66],
              [33 + s * 17, 74],
            ],
            c,
          );
        t.rect(31, 46, 1, 36, '#c4d0dc');
        t.rect(24, 51, 19, 1, '#c4d0dc');
      });
      p.ell(33, 42, 2.4, 2.4, '#2f5f8c');
      barrel(p, -20, 86, 24, 27, '#a06c42');
      barrel(p, -42, 87, 18, 18, '#8a5a38');
      /* rope over a hook */
      p.part(t => {
        for (let k = 0; k < 3; k++)
          for (let a = 0; a < 6.3; a += 0.05)
            t.put(-30 + Math.cos(a) * (6 - k), 34 + Math.sin(a) * (10 - k), k % 2 ? '#a88248' : '#e0c080');
      });
      p.block(-32, 21, 4, 4, '#c99b3e');
    },
    p => {
      hole(p, -6, 36, 14);
      /* somewhere to sleep */
      p.part(t => {
        for (let x = 12; x < 56; x++) {
          const u = (x - 12) / 43,
            y = 48 + Math.sin(u * Math.PI) * 17;
          t.rect(x, y, 1, 4 + Math.sin(u * Math.PI) * 6, x % 6 < 3 ? '#e8d8b4' : '#d8655a');
          if (x > 20 && x < 48) t.rect(x, y - 1, 1, 2, '#fff4dc');
        }
      });
      for (const x of [11, 55]) p.block(x - 1, 45, 4, 4, '#c99b3e');
      /* crates of fish */
      under(p, -43, 86, 30);
      p.wood(-42, 71, 28, 15, '#a8713f', 5);
      p.part(t => {
        for (let i = 0; i < 4; i++)
          t.art(-40 + i * 6, 65 + (i % 2), ['.bbb.b', 'bwwwbb', '.www.b'], { b: '#7aa8cc', w: '#dcecf4' });
      });
      barrel(p, 0, 87, 18, 16, '#8a5a38');
    },
  ],
  brick: [
    p => {
      arch(p, -12, 14, 28, 36);
      pile(p, 20, 86, 6, 4);
      /* a barrow */
      under(p, -34, 87, 44);
      p.part(t => {
        for (let j = 0; j < 14; j++) t.rect(-22 + j * 0.7, 64 + j, 28 - j * 1.3, 1, j < 2 ? '#7fd0a4' : '#4f9f78');
        t.rect(-42, 72, 24, 2, '#a8713f');
        t.rect(-20, 77, 2, 9, '#5a6472');
        t.ell(4, 82, 5, 5, '#3a3f4a');
        t.ell(4, 82, 2, 2, '#c8ccd8');
      });
      p.part(t => (t.ell(-8, 63, 11, 4, '#d8ccb4'), t.ell(-10, 61, 6, 2, '#f4ecd8')));
    },
    p => {
      pile(p, -48, 87, 4, 3);
      arch(p, -14, 14, 28, 36);
      board(p, 22, 34, 28, '#8a5a3a');
      jars(p, [
        [27, 34, '#7f9a90', 4],
        [36, 34, '#c4643c', 3],
        [45, 34, '#e0a45a', 4],
      ]);
      /* a bench with a vice, and a saw */
      table(p, -14, 62, 58, 24, '#a8713f');
      p.block(-6, 54, 14, 5, '#6a7486');
      p.block(-2, 59, 6, 3, '#4a5262');
      p.part(t => {
        t.rect(20, 58, 18, 3, '#d0d8e0');
        t.rect(36, 55, 6, 6, '#d0603c');
        for (let i = 20; i < 36; i += 2) t.put(i, 61, '#98a4b0');
      });
      p.part(t => (t.rect(8, 76, 20, 9, '#e8b84a'), t.rect(8, 76, 20, 2, '#ffe08a'), t.rect(15, 73, 6, 3, '#4a5262')));
    },
  ],
  nimbo: [
    p => {
      under(p, 12, 82, 36);
      rack(p, 14, 12);
      rack(p, 31, 25);
      pane(p, -32, 15, 38, 33, '#d8d4f0', evening);
      p.glow(-13, 34, 44, 40, '#ffb088', 0.3);
      /* boxes nobody has opened yet */
      under(p, -36, 86, 40);
      p.block(-34, 68, 22, 17, '#c89a68');
      p.rect(-25, 69, 4, 15, '#e8c898');
      p.block(-12, 73, 16, 12, '#b88858');
      p.rect(-6, 74, 3, 10, '#e8c898');
      p.block(-30, 57, 14, 11, '#d8aa78');
      p.rect(-25, 58, 3, 9, '#f0d4a8');
      plant(p, -44, 87, '#5a6ab0', '#6fc4a0', 24, 6);
    },
    p => {
      pane(p, -40, 15, 38, 33, '#d8d4f0', evening);
      p.glow(-21, 34, 44, 40, '#ffb088', 0.3);
      /* a bed that floats a little */
      p.rect(-42, 86, 42, 1, '#2c285880');
      p.part(t => {
        for (const [x, y, r] of [
          [-34, 76, 8],
          [-22, 74, 9],
          [-10, 76, 8],
        ])
          t.ell(x, y, r, r * 0.7, '#e8ecff');
        t.rect(-42, 77, 41, 5, '#e8ecff');
        t.rect(-40, 80, 37, 2, '#b0b4e4');
        t.ell(-24, 70, 5, 2, '#ffffff');
      }, '#2c2858');
      p.part(t => (t.rect(-39, 65, 13, 6, '#ff9ab8'), t.rect(-38, 65, 11, 2, '#ffc4d4')));
      under(p, 8, 82, 36);
      rack(p, 10, 33);
      rack(p, 27, 52);
    },
  ],
  nook: [
    p => {
      pane(p, -14, 14, 34, 32, '#a8804e', hills);
      curtains(p, -19, 12, 44, 38, '#8a9ab0');
      /* tea for two */
      table(p, -14, 64, 34, 20, '#8a5a38');
      p.part(t => {
        t.ell(3, 58, 7, 5, '#5f8fb0');
        t.rect(1, 51, 5, 2, '#5f8fb0');
        t.rect(10, 55, 4, 2, '#5f8fb0');
        t.rect(-1, 56, 2, 3, '#b4dcec');
      });
      for (const x of [-10, 13]) p.part(t => (t.rect(x, 60, 5, 4, '#f4ecdc'), t.rect(x, 60, 1, 4, '#ffffff')));
      plant(p, 38, 86, '#5a7a86', '#6f9a5c', 34, 7);
      shelves(p, -50, 30, 24, 53, '#7a4a2e', [
        (x, y, w) => books(p, x + 1, y, w - 1, 9),
        (x, y, w) => books(p, x + 1, y, w - 1, 27),
        (x, y, w) => books(p, x + 1, y, w - 1, 55),
        (x, y, w) => books(p, x + 1, y, w - 1, 83),
      ]);
    },
    p => {
      plant(p, -40, 87, '#a85a4a', '#6f9a5c', 26, 9);
      pane(p, -24, 14, 34, 32, '#a8804e', hills);
      curtains(p, -29, 12, 44, 38, '#8a9ab0');
      frame(p, 22, 20, 24, 20, '#a8804e', t => house(t, '#8a6aa0', '#f4e6d8'));
      /* a chest of drawers with a radio */
      under(p, 14, 85, 38);
      p.wood(16, 58, 34, 26, '#8f5a38', 9);
      for (const y of [62, 71, 80]) p.rect(30, y, 6, 1, '#e8c05a');
      p.block(22, 47, 20, 11, '#c98a52');
      p.ell(28, 52, 3, 3, mix('#c98a52', INK, 0.6));
      p.rect(34, 50, 6, 2, '#ffe8a0');
      p.rect(35, 54, 2, 2, '#f4ecdc');
      p.rect(39, 36 + 6, 1, 5, '#8a93a0');
      /* a footstool */
      under(p, -22, 86, 26);
      p.wood(-19, 80, 3, 6, '#7a4a2e');
      p.wood(-2, 80, 3, 6, '#7a4a2e');
      p.part(t => (t.rect(-21, 72, 24, 8, '#b8564a'), t.rect(-21, 72, 24, 2, '#dc8070')));
    },
  ],
};
