/* The rooms of the house on the front page, one for each mascot, 134 by 104 pixels. Whoever lives there stands on GROUND. */
import { INK, Picture, hash, mix, tones } from './pixels.mjs?v=138';

export const ROOM = { w: 134, h: 104, ground: 95 };
const { w: W, h: H } = ROOM,
  WALL = 80;

/* ---- what several of them have ---- */
function shell(p, { wall, skirt, floor, stone }) {
  p.rect(0, 0, W, WALL, wall[0]);
  wall[1]?.(p);
  const [a, b, c] = tones(floor);
  p.rect(0, WALL, W, H - WALL, b);
  /* boards that run towards you, wider in front; stone: slabs instead */
  for (let y = WALL; y < H; y++) {
    const near = (y - WALL) / (H - WALL),
      open = 1 + near * 0.55;
    if (stone && [3, 9, 17].includes(y - WALL)) p.rect(0, y, W, 1, a);
    for (let i = -9; i <= 9; i++) {
      const x = W / 2 + (i + (stone && near > 0.4 ? 0.5 : 0)) * (stone ? 19 : 12) * open;
      p.put(x, y, a);
      p.put(x + 1, y, c);
    }
  }
  for (let i = 0; i < 34; i++)
    p.rect(hash(i + 3) * W, WALL + 3 + hash(i + 50) * 20, 2 + hash(i + 9) * 5, 1, i % 2 ? mix(b, a, 0.45) : mix(b, c, 0.5));
  p.rect(0, WALL - 5, W, 5, tones(skirt)[1]);
  p.rect(0, WALL - 5, W, 1, tones(skirt)[2]);
  p.rect(0, WALL - 1, W, 1, tones(skirt)[0]);
  p.rect(0, WALL, W, 1, INK);
}
/* corners and the ceiling are darker, and so is the floor right at the front */
const dim = (p, strong = 0.5) =>
  p.shade((x, y) => strong * Math.max(1 - x / 26, 1 - (W - 1 - x) / 26, y < 16 ? 1 - y / 16 : 0) ** 1.4);
const beam = (p, c) => {
  p.wood(-2, -2, W + 4, 7, c);
};
/* a thing on the floor throws a shadow on it */
const under = (p, x, y, w) => {
  p.rect(x, y, w, 1, '#17131c80');
  p.rect(x + 1, y + 1, w - 2, 1, '#17131c50');
};
function frame(p, x, y, w, h, c, view) {
  p.block(x, y, w, h, c);
  const t = new Picture(w - 4, h - 4);
  view(t);
  p.part(q => q.rect(x + 2, y + 2, w - 4, h - 4, '#000000'), tones(c)[0]);
  for (let j = 0; j < t.h; j++)
    for (let i = 0; i < t.w; i++)
      p.data.set(t.data.subarray((j * t.w + i) * 4, (j * t.w + i) * 4 + 4), ((y + 2 + j) * W + x + 2 + i) * 4);
}
function pane(p, x, y, w, h, c, view) {
  frame(p, x, y, w, h, c, view);
  const [, b, d] = tones(c),
    mx = x + (w >> 1),
    my = y + Math.round(h * 0.45);
  p.rect(mx - 1, y + 2, 2, h - 4, b);
  p.rect(x + 2, my, w - 4, 2, b);
  p.rect(mx - 1, y + 2, 1, h - 4, d);
  p.rect(x + 2, my, w - 4, 1, d);
  p.block(x - 2, y + h, w + 4, 3, c);
}
const lamp = (p, x, y, c, light = '#ffd98a') => {
  p.rect(x, 5, 1, y - 5, INK);
  p.part(t => {
    const [a, b, d] = tones(c);
    for (let j = 0; j < 7; j++) {
      const half = 2 + j;
      t.rect(x - half, y + j, half * 2 + 1, 1, b);
      t.rect(x - half, y + j, 2, 1, d);
      t.rect(x + half - 1, y + j, 2, 1, a);
    }
  });
  p.rect(x - 4, y + 8, 9, 1, '#fff6d8');
  p.rect(x - 2, y + 9, 5, 1, '#fff6d8');
  p.glow(x, y + 12, 46, 52, light, 0.42);
};
const plant = (p, x, y, pot, leaf, tall = 16, seed = 1) => {
  under(p, x - 7, y, 14);
  const [a, b, c, d] = tones(leaf);
  for (let i = 0; i < 7; i++) {
    const lean = (i - 3) * 3.4 + (hash(i + seed) - 0.5) * 2,
      high = tall * (0.75 + hash(i + seed * 7) * 0.35) - Math.abs(i - 3) * 1.6;
    p.part(t => {
      for (let j = 0; j <= high; j++) {
        const u = j / high,
          fat = Math.sin(Math.min(1, u * 1.1) * Math.PI) * 2.6;
        for (let q = -fat; q <= fat; q++) t.put(x + lean * u * u * 1.5 + q, y - 9 - j, q < -1 ? c : q > 1 ? a : b);
        t.put(x + lean * u * u * 1.5, y - 9 - j, i % 2 ? c : d);
      }
    });
  }
  p.part(t => {
    const [e, f, g] = tones(pot);
    for (let j = 0; j < 9; j++) {
      const half = 6 - (j > 2 ? Math.floor((j - 1) / 3) : 0);
      t.rect(x - half, y - 9 + j, half * 2, 1, j === 3 ? e : f);
      t.rect(x - half, y - 9 + j, 2, 1, g);
      t.rect(x + half - 2, y - 9 + j, 2, 1, e);
    }
  });
};
const BOOKS = ['#b8402f', '#d79a35', '#3d6fa3', '#4f8a56', '#7b4f92', '#c96a3a', '#d8c9a0', '#2f7f86'];
const books = (p, x, y, w, seed) => {
  for (let i = 0; i < w;) {
    const c = BOOKS[Math.floor(hash(seed + i) * BOOKS.length)],
      wide = 2 + Math.round(hash(seed + i + 4) * 1.4),
      high = 7 + Math.round(hash(seed + i + 9) * 3);
    if (i + wide > w) break;
    if (hash(seed + i + 77) > 0.1) {
      const [a, b, d, e] = tones(c);
      p.rect(x + i, y - high, wide, high, b);
      p.rect(x + i, y - high, 1, high, d);
      p.rect(x + i + wide - 1, y - high, 1, high, a);
      p.rect(x + i, y - high + 2, wide, 1, e);
    }
    i += wide;
  }
};
/* shelves with an open front. rows: what stands on each, drawn by a function that gets x, y of the board and its width */
const shelves = (p, x, y, w, h, c, rows) => {
  under(p, x - 1, y + h + 1, w + 2);
  p.wood(x, y, w, h, c);
  const [a] = tones(c),
    step = (h - 3) / rows.length;
  rows.forEach((fill, i) => {
    const top = Math.round(y + 3 + i * step),
      low = Math.round(y + 3 + (i + 1) * step) - 3;
    p.rect(x + 3, top, w - 6, low - top, mix(a, INK, 0.45));
    p.rect(x + 3, top, w - 6, 2, INK);
    fill(x + 3, low, w - 6);
  });
};
const board = (p, x, y, w, c) => {
  p.rect(x + 3, y + 3, 1, 4, INK);
  p.rect(x + w - 4, y + 3, 1, 4, INK);
  p.wood(x, y, w, 3, c);
};
const rug = (p, cx, w, c, trim) => {
  const [a, b, d] = tones(c);
  for (let y = 0; y < 13; y++) {
    const half = w / 2 + y * 0.8,
      edge = y < 1 || y > 11;
    p.rect(cx - half, 88 + y, half * 2, 1, edge ? a : b);
    if (!edge) {
      p.rect(cx - half + 2, 88 + y, 2, 1, trim);
      p.rect(cx + half - 4, 88 + y, 2, 1, trim);
      if (y === 2 || y === 10) p.rect(cx - half + 2, 88 + y, half * 2 - 4, 1, trim);
      else
        for (let i = 0; i < half * 2 - 14; i += 8)
          p.rect(cx - half + 8 + i + (y % 2) * 1, 88 + y, y === 6 ? 4 : 2, 1, y === 6 ? trim : d);
    }
    if (y % 2) {
      p.put(cx - half - 1, 88 + y, trim);
      p.put(cx + half, 88 + y, trim);
    }
  }
};
const sky = (t, l) => l.forEach((c, i) => t.rect(0, Math.floor((i * t.h) / l.length), t.w, t.h, c));

/* ---- Salty: a wizard's study with a fire that is part of the rock ---- */
function cobble(p) {
  shell(p, {
    wall: [
      '#4a3a4a',
      q => {
        for (let r = 0; r < 9; r++)
          for (let i = -1; i < 8; i++) {
            const x = i * 20 + (r % 2) * 10,
              y = r * 9,
              c = mix('#4f3f50', '#5d4a5a', hash(r * 9 + i));
            q.rect(x, y, 19, 8, c);
            q.rect(x, y, 19, 1, mix(c, '#d8b0b0', 0.22));
            q.rect(x, y + 7, 19, 1, mix(c, INK, 0.3));
            q.rect(x + 19, y, 1, 9, '#33273a');
            q.rect(x, y + 8, 20, 1, '#33273a');
            if (hash(r * 5 + i * 3) > 0.7) q.rect(x + 4 + hash(i) * 8, y + 3, 3, 1, mix(c, INK, 0.25));
          }
      },
    ],
    skirt: '#3c2f3e',
    floor: '#4b4450',
    stone: true,
  });
  beam(p, '#5b3a2a');
  /* round window: it is always night where he looks out */
  p.part(t => t.ell(67, 27, 13, 13, '#8a6a4c'));
  p.ell(67, 27, 11, 11, INK);
  for (let y = -10; y <= 10; y++)
    for (let x = -10; x <= 10; x++)
      if (x * x + y * y <= 102) p.put(67 + x, 27 + y, y < -3 ? '#1d2350' : y < 4 ? '#2d3270' : '#4a4690');
  p.ell(71, 23, 4, 4, '#fff0c4');
  p.ell(69, 22, 3.4, 3.4, '#1d2350');
  for (const [x, y] of [
    [60, 22],
    [63, 31],
    [74, 31],
    [66, 19],
    [60, 29],
  ])
    p.put(x, y, '#fff6d8');
  p.rect(66, 16, 1, 22, '#8a6a4c');
  p.rect(56, 27, 22, 1, '#8a6a4c');
  shelves(p, 5, 18, 34, 59, '#6e4429', [
    (x, y, w) => {
      books(p, x + 1, y, w - 12, 11);
      p.part(t => t.ell(x + w - 6, y - 5, 4, 4, '#6fd0e8'));
      p.put(x + w - 8, y - 7, '#ffffff');
      p.block(x + w - 9, y - 2, 6, 2, '#c99b3e');
    },
    (x, y, w) => {
      for (const [i, c] of [
        [2, '#5fd06a'],
        [10, '#d85fc0'],
        [18, '#ffb23e'],
      ]) {
        p.part(t => {
          t.rect(x + i + 1, y - 9, 2, 3, '#cfe6ee');
          t.ell(x + i + 1.5, y - 4, 3, 3, c);
          t.rect(x + i, y - 5, 1, 2, '#ffffff');
        });
        p.rect(x + i + 1, y - 10, 2, 1, '#8a5a34');
      }
    },
    (x, y, w) => books(p, x + 1, y, w - 2, 31),
    (x, y) => {
      for (let i = 0; i < 4; i++)
        p.part(
          t => (
            t.rect(x + 2 + i * 6, y - 4, 4, 4, '#e8d6ac'),
            t.rect(x + 2 + i * 6, y - 4, 1, 4, '#fff6dc'),
            t.rect(x + 3 + i * 6, y - 3, 2, 2, '#b99a68')
          ),
        );
    },
  ]);
  /* the fireplace */
  under(p, 84, 81, 46);
  p.block(90, 6, 32, 36, '#5d5564');
  for (let i = 0; i < 4; i++) p.rect(90, 13 + i * 8, 32, 1, '#3f3946');
  p.block(86, 48, 40, 32, '#6b6272');
  for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) p.rect(86 + i * 9 + (r % 2) * 4, 49 + r * 8, 1, 7, '#474050');
  for (let r = 1; r < 4; r++) p.rect(86, 48 + r * 8, 40, 1, '#474050');
  p.part(t => {
    t.ell(106, 64, 13, 11, '#1a1014');
    t.rect(93, 64, 27, 16, '#1a1014');
  });
  p.glow(106, 78, 22, 22, '#ff6a20', 0.9);
  for (let i = 0; i < 9; i++) {
    const x = 97 + i * 2.3,
      high = 7 + hash(i + 5) * 9 - Math.abs(i - 4) * 1.3;
    for (let j = 0; j < high; j++)
      p.rect(
        x - (j < high / 2 ? 1 : 0) + Math.sin(j / 2 + i),
        78 - j,
        j < high / 2 ? 3 : 2,
        1,
        j < high * 0.3 ? '#fff0b0' : j < high * 0.6 ? '#ffb43a' : '#f0601c',
      );
  }
  p.wood(96, 76, 20, 4, '#5a3420');
  p.block(83, 42, 46, 5, '#7c7284');
  for (const [x, h] of [
    [88, 9],
    [93, 6],
  ]) {
    p.part(t => (t.rect(x, 42 - h, 3, h, '#f4e8cc'), t.rect(x + 2, 42 - h, 1, h, '#cdb890')));
    p.rect(x + 1, 39 - h, 1, 2, '#ffd45e');
    p.glow(x + 1, 39 - h, 12, 12, '#ffb84a', 0.6);
  }
  p.part(t =>
    t.art(111, 32, ['.ww.', 'wwww', 'wkwk', 'wwww', '.ww.', 'gggg', 'gggg'], { w: '#e9e2d2', k: '#3a2f3a', g: '#8a3428' }),
  );
  p.part(t => t.art(119, 34, ['..e..', '.eee.', 'eedde', '.eee.', 'ggggg'], { e: '#b48cff', d: '#e6d3ff', g: '#c99b3e' }));
  p.glow(106, 82, 60, 34, '#ff8a3a', 0.5);
  dim(p, 0.42);
}

/* ---- Rollo: half jungle, half desk ---- */
function rollo(p) {
  shell(p, {
    wall: [
      '#2f7258',
      q => {
        for (let r = 0; r < 6; r++)
          for (let i = 0; i < 9; i++) {
            const x = i * 16 + (r % 2) * 8,
              y = r * 15 + 4;
            for (const [a, b] of [
              [0, 0],
              [1, -1],
              [2, -2],
              [3, -3],
              [1, 0],
              [2, -1],
            ])
              (q.put(x + a, y + b, '#3f8a68'), q.put(x - a, y + b, '#3f8a68'));
            q.rect(x, y - 1, 1, 5, '#276349');
          }
      },
    ],
    skirt: '#7a5236',
    floor: '#a3703f',
  });
  beam(p, '#7a5236');
  pane(p, 49, 14, 32, 30, '#e2d3ae', t => {
    sky(t, ['#8fd2e6', '#b4e4e2', '#d6f0d8']);
    t.ell(7, 24, 9, 8, '#5fa85a');
    t.ell(20, 25, 11, 7, '#4b9150');
    t.ell(5, 8, 3, 1.5, '#ffffff');
  });
  /* the desk: his graph is on the screen */
  under(p, 86, 81, 44);
  p.wood(88, 62, 4, 19, '#8a5c38');
  p.wood(124, 62, 4, 19, '#8a5c38');
  p.wood(108, 62, 16, 13, '#96653f');
  p.rect(108, 68, 16, 1, '#5b3a24');
  p.rect(115, 65, 3, 1, '#ffd45e');
  p.rect(115, 71, 3, 1, '#ffd45e');
  p.wood(84, 58, 48, 4, '#b07a4a');
  p.block(105, 54, 8, 4, '#4b5160');
  p.block(92, 31, 35, 23, '#4b5160');
  p.rect(94, 33, 31, 18, '#16202b');
  const node = (x, y, w, h, c) => (p.rect(x, y, w, h, '#33424f'), p.rect(x, y, w, 2, c));
  p.line(
    [
      [103, 38],
      [107, 38],
      [108, 43],
      [111, 43],
    ],
    '#ffd45e',
  );
  p.line(
    [
      [103, 46],
      [107, 46],
      [108, 44],
      [111, 44],
    ],
    '#7fd858',
  );
  p.line(
    [
      [119, 41],
      [121, 41],
      [121, 47],
    ],
    '#ff8fc0',
  );
  node(96, 35, 7, 6, '#7fd858');
  node(96, 43, 7, 6, '#5fc8e8');
  node(111, 39, 8, 8, '#d79aff');
  node(118, 47, 6, 3, '#ff8fc0');
  p.glow(109, 42, 34, 26, '#7ff0c0', 0.25);
  p.part(t => (t.rect(87, 53, 4, 5, '#e85f5f'), t.rect(87, 53, 1, 5, '#ff9a8a'), t.put(91, 55, '#e85f5f')));
  /* a big green corner */
  plant(p, 14, 82, '#c4643c', '#4f9f4a', 34, 3);
  plant(p, 31, 84, '#d8b26a', '#7fb84a', 15, 9);
  board(p, 5, 30, 26, '#8a5c38');
  p.part(t => (t.rect(9, 24, 6, 6, '#e8e0cc'), t.rect(9, 24, 1, 6, '#ffffff'), t.rect(14, 24, 1, 6, '#b8ab90')));
  for (const [x, y] of [
    [9, 21],
    [11, 19],
    [13, 21],
    [12, 22],
    [10, 22],
  ])
    p.part(t => t.rect(x, y, 2, 2, '#63b552'));
  p.part(
    t => (
      t.ell(23, 26, 3.5, 3.5, '#e0567a'),
      t.line(
        [
          [20, 25],
          [26, 28],
        ],
        '#ff9db4',
      ),
      t.line(
        [
          [21, 28],
          [25, 23],
        ],
        '#ff9db4',
      )
    ),
  );
  /* the branch across the room, and what hangs from it */
  p.part(t => {
    for (let x = 0; x < W; x++) {
      const y = 9 + Math.round(1.5 * Math.sin(x / 13));
      t.rect(x, y, 1, 4, '#6e4a30');
      t.put(x, y, '#9a6d48');
      t.put(x, y + 3, '#4a3022');
    }
  });
  for (let i = 0; i < 11; i++) {
    const x = 4 + i * 12.5 + hash(i) * 5,
      long = i % 3 === 1 ? 15 + hash(i + 3) * 10 : 5 + hash(i + 8) * 5;
    for (let j = 0; j < long; j++) {
      const at = x + Math.sin(j / 4 + i) * 1.4;
      p.put(at, 13 + j, '#2f6a35');
      if (j % 3 === 1) p.part(t => t.rect(at + (j % 2 ? 1 : -3), 13 + j, 2, 2, j % 2 ? '#7cc45a' : '#5aa848'), '#1d4527');
    }
  }
  p.glow(64, 26, 60, 60, '#f4ffc8', 0.3);
  dim(p, 0.38);
}

/* ---- Bruno: a bath house with all the time in the world ---- */
function bruno(p) {
  shell(p, {
    wall: [
      '#c08a58',
      q => {
        for (let x = 0; x < W; x += 12) {
          q.rect(x, 0, 11, WALL, mix('#bd8756', '#cc9a68', hash(x)));
          q.rect(x, 0, 1, WALL, '#dcb07c');
          q.rect(x + 11, 0, 1, WALL, '#8d5d38');
          for (let j = 0; j < 9; j++) q.rect(x + 2 + hash(x + j) * 6, hash(x + j * 3) * 76, 1, 3 + hash(j + x) * 6, '#a9764a');
        }
      },
    ],
    skirt: '#8a5736',
    floor: '#b8875a',
  });
  beam(p, '#7d4c30');
  /* the paper window, open on the mountain */
  frame(p, 44, 15, 56, 38, '#7d4c30', t => {
    sky(t, ['#f6b98a', '#f8cfa0', '#fbe3bd']);
    t.ell(38, 12, 6, 6, '#fff6dc');
    t.poly(
      [
        [4, 34],
        [22, 9],
        [27, 9],
        [46, 34],
      ],
      '#7f7bb0',
    );
    t.poly(
      [
        [17, 16],
        [22, 9],
        [27, 9],
        [32, 16],
        [29, 14],
        [26, 18],
        [23, 14],
        [20, 17],
      ],
      '#fdf6f0',
    );
    for (let i = 0; i < 9; i++) t.ell(i * 7, 34, 6, 5 + hash(i) * 4, i % 2 ? '#5d8a62' : '#4b7a58');
  });
  for (const x of [46, 83]) {
    p.rect(x, 17, 15, 34, '#fdf0d6');
    for (let i = 0; i <= 3; i++) p.rect(x + i * 5 - (i === 3 ? 1 : 0), 17, 1, 34, '#9a6844');
    for (let j = 0; j <= 4; j++) p.rect(x, 17 + j * 8.4, 15, 1, '#9a6844');
  }
  p.glow(72, 34, 52, 44, '#ffd9a0', 0.4);
  /* paper lantern */
  p.rect(21, 5, 1, 7, INK);
  p.part(t => {
    t.ell(21, 21, 8, 9, '#e8583c');
    t.ell(19, 19, 5, 6, '#ff8a5c');
    for (let j = 0; j < 5; j++) t.rect(13, 14 + j * 3.6, 17, 1, '#b83a2c');
    t.rect(18, 11, 7, 2, '#33242a');
    t.rect(18, 30, 7, 2, '#33242a');
  });
  p.rect(21, 33, 1, 4, '#ffd45e');
  p.glow(21, 22, 32, 32, '#ff9a5a', 0.55);
  /* towels on a rail, and the bird's own perch */
  p.wood(6, 46, 30, 2, '#6b3f28');
  for (const [x, c] of [
    [8, '#5f9fc4'],
    [18, '#f4ead8'],
    [27, '#e08a7a'],
  ]) {
    p.part(t => {
      const [a, b, d] = tones(c);
      t.rect(x, 46, 7, 17, b);
      t.rect(x, 46, 2, 17, d);
      t.rect(x + 6, 46, 1, 17, a);
      t.rect(x, 58, 7, 2, d);
    });
  }
  /* crate of yuzu, a stool with a bucket, bamboo */
  under(p, 8, 83, 28);
  p.wood(9, 69, 26, 14, '#a8713f', 5);
  for (let i = 0; i < 5; i++)
    p.part(t => (t.ell(12 + i * 5, 67 - (i % 2) * 2, 3, 3, '#f2b632'), t.put(11 + i * 5, 65 - (i % 2) * 2, '#fff0a8')));
  p.part(t => t.rect(19, 72, 6, 6, '#f7e6c4'));
  p.ell(21.5, 74.5, 2, 2, '#f2b632');
  for (let i = 0; i < 4; i++) {
    const x = 107 + i * 6,
      top = 14 + hash(i) * 14;
    p.part(t => {
      t.rect(x, top, 3, 68 - top, '#6fae58');
      t.rect(x, top, 1, 68 - top, '#a4d67a');
      for (let y = top + 6; y < 66; y += 10) t.rect(x, y, 3, 1, '#3f7a42');
    });
    for (let j = 0; j < 4; j++) {
      const y = top + 4 + j * 9,
        s = j % 2 ? 1 : -1;
      p.part(
        t =>
          t.poly(
            [
              [x + 1 + s * 2, y],
              [x + 1 + s * 7, y + 2],
              [x + 1 + s * 8, y + 5],
              [x + 1 + s * 3, y + 2],
            ],
            j % 2 ? '#8cc868' : '#5a9a4c',
          ),
        '#2a5230',
      );
    }
  }
  under(p, 104, 83, 27);
  p.block(105, 68, 25, 15, '#5a6f86');
  p.rect(105, 72, 25, 1, '#8fa8bd');
  p.ell(117, 77, 3, 3, '#8fa8bd');
  dim(p, 0.4);
}

/* ---- Gus: everything in here belongs to somebody else ---- */
function gus(p) {
  shell(p, {
    wall: [
      '#7fa9b8',
      q => {
        for (let x = 0; x < W; x += 14) {
          q.rect(x, 0, 7, WALL, '#8db7c4');
          q.rect(x, 0, 1, WALL, '#a6cbd4');
        }
        for (let r = 0; r < 6; r++)
          for (let i = 0; i < 10; i++)
            q.art(i * 14 + 2, r * 14 + (i % 2) * 7 + 4, ['.w.', 'www', '.y.'], { w: '#dceef0', y: '#e8a24a' });
      },
    ],
    skirt: '#f0e6d2',
    floor: '#8d6a4c',
  });
  beam(p, '#e9dcc2');
  pane(p, 50, 14, 34, 32, '#f6eeda', t => {
    sky(t, ['#a8dcee', '#c6ecf2', '#e2f6ee']);
    t.ell(8, 26, 10, 8, '#7fbf6a');
    t.ell(24, 27, 11, 8, '#68ab5c');
    for (let i = 0; i < 6; i++) (t.rect(2 + i * 5, 20, 2, 9, '#e8dcc0'), t.rect(0, 23, 30, 1, '#e8dcc0'));
  });
  for (const [x, s] of [
    [46, 1],
    [78, -1],
  ])
    p.part(t => {
      for (let j = 0; j < 38; j++) {
        const w = 10 - Math.round(3 * Math.sin((j / 38) * Math.PI));
        const at = s > 0 ? x : x + 10 - w;
        t.rect(at, 12 + j, w, 1, '#d8655a');
        for (let i = 1; i < w; i += 3) t.put(at + i, 12 + j, '#ef8a78');
        t.put(at + w - 1, 12 + j, '#a8423f');
      }
    });
  p.wood(42, 9, 50, 3, '#c99b5a');
  /* a poster that is about him, and he is proud of it */
  p.part(t => t.rect(12, 14, 25, 33, '#efdcae'));
  p.rect(12, 14, 25, 1, '#fff2cc');
  p.rect(36, 14, 1, 33, '#c4a870');
  p.art(
    13,
    17,
    [
      'w.w.www.ww..www.www.ww.',
      'w.w.w.w.w.w..w..w...w.w',
      'w.w.www.w.w..w..ww..w.w',
      'www.w.w.w.w..w..w...w.w',
      'w.w.w.w.w.w..w..www.ww.',
    ],
    { w: '#7a4a30' },
  );
  p.rect(17, 24, 15, 14, '#c9e0de');
  p.part(
    t =>
      t.art(
        19,
        26,
        [
          '..www......',
          '.wwkw......',
          'oowww......',
          '..www......',
          '..www...w..',
          '..wwwwwwww.',
          '..wwwwwwww.',
          '...wwwwww..',
          '....o.o....',
        ],
        { w: '#ffffff', k: '#17131c', o: '#ff9d3c' },
      ),
    '#5a7a80',
  );
  p.rect(16, 41, 17, 1, '#7a4a30');
  p.rect(18, 43, 13, 1, '#a98a5c');
  p.rect(24, 15, 1, 1, '#d6453d');
  /* the heap: a sign, a cone, a bell, a boot, a gnome */
  under(p, 90, 82, 40);
  p.wood(120, 38, 3, 44, '#a87b4c');
  p.part(t => {
    t.poly(
      [
        [121, 24],
        [131, 34],
        [121, 44],
        [111, 34],
      ],
      '#ffcc3a',
    );
    t.poly(
      [
        [121, 27],
        [128, 34],
        [121, 41],
        [114, 34],
      ],
      '#ffdc6a',
    );
  });
  p.part(t => t.art(117, 30, ['.kk....', 'kkk....', '.kk..k.', '.kkkkk.', '..kkk..', '..k.k..'], { k: '#2b2233' }), '#ffdc6a');
  p.part(t => {
    for (let j = 0; j < 20; j++)
      t.rect(98 - j * 0.3, 60 + j, 3 + j * 0.6, 1, (j > 5 && j < 9) || (j > 13 && j < 17) ? '#ffffff' : '#f0702c');
    t.rect(90, 80, 19, 2, '#d85a1c');
  });
  p.part(t => {
    for (let j = 0; j < 9; j++) t.rect(113 - Math.min(5, j * 0.8), 66 + j, 2 + Math.min(10, j * 1.6), 1, '#e8b83a');
    t.rect(107, 75, 14, 2, '#c08c22');
    t.rect(110, 68, 1, 6, '#fff0a8');
    t.rect(113, 64, 2, 2, '#c08c22');
    t.rect(113, 77, 2, 2, '#7a5214');
  });
  p.part(t =>
    t.art(
      121,
      68,
      [
        '.rr...',
        '.rrr..',
        'rrrrr.',
        'fffff.',
        'fkfkf.',
        'wwwww.',
        'wwwww.',
        '.www..',
        'bbbbb.',
        'bbbbb.',
        'bbbbb.',
        'nn.nn.',
        'nn.nn.',
      ],
      { r: '#d6453d', f: '#f4c4a0', k: '#17131c', w: '#ffffff', b: '#3f6fb0', n: '#6b4228' },
    ),
  );
  /* his nest is a suitcase */
  under(p, 5, 84, 38);
  p.block(6, 67, 35, 16, '#9a5c3c');
  p.rect(12, 67, 3, 16, '#6a3c28');
  p.rect(32, 67, 3, 16, '#6a3c28');
  p.rect(12, 74, 3, 2, '#ffd45e');
  p.rect(32, 74, 3, 2, '#ffd45e');
  p.part(t => t.rect(19, 71, 8, 6, '#e9d8b0'));
  p.rect(20, 73, 6, 1, '#d6453d');
  p.part(t => {
    t.ell(23, 66, 19, 6, '#b8923f');
    for (let i = 0; i < 46; i++) {
      const x = 5 + hash(i) * 34,
        y = 66 - hash(i + 40) * 5.5 * Math.sin((Math.min(33, x - 4) / 35) * Math.PI);
      t.line(
        [
          [x, y],
          [x + 4 + hash(i + 9) * 3, y - 2 + hash(i + 2) * 4],
        ],
        ['#e2c069', '#f2da92', '#cfa550'][i % 3],
      );
    }
  });
  p.block(6, 67, 35, 3, '#b8714c');
  p.glow(67, 34, 60, 50, '#e8fbff', 0.32);
  dim(p, 0.34);
}

/* ---- Moby: below deck ---- */
function moby(p) {
  shell(p, {
    wall: [
      '#2f5f8c',
      q => {
        for (let y = 0; y < WALL; y += 20)
          for (let x = 0; x < W; x += 45) {
            q.rect(x, y, 44, 19, mix('#2d5b88', '#356a99', hash(x + y)));
            q.rect(x, y, 44, 1, '#5a90ba');
            q.rect(x, y, 1, 19, '#477ca8');
            q.rect(x, y + 19, 45, 1, '#1d3f63');
            q.rect(x + 44, y, 1, 20, '#1d3f63');
            for (const [a, b] of [
              [3, 3],
              [40, 3],
              [3, 15],
              [40, 15],
            ])
              (q.rect(x + a, y + b, 2, 2, '#1f4469'), q.put(x + a, y + b, '#7fb0d2'));
          }
      },
    ],
    skirt: '#8a6a3c',
    floor: '#7a5a42',
  });
  /* pipes along the ceiling */
  for (const [y, c] of [
    [3, '#b87a3a'],
    [10, '#4d7f8a'],
  ]) {
    const [a, b, d, e] = tones(c);
    p.rect(0, y - 1, W, 1, INK);
    p.rect(0, y, W, 5, b);
    p.rect(0, y + 1, W, 1, e);
    p.rect(0, y, W, 1, d);
    p.rect(0, y + 4, W, 1, a);
    p.rect(0, y + 5, W, 1, INK);
    for (let x = 20 + y * 2; x < W; x += 48) p.block(x, y - 1, 4, 7, c);
  }
  const hole = (cx, cy, r, seed) => {
    p.part(t => (t.ell(cx, cy, r, r, '#b88a3c'), t.ell(cx - 0.6, cy - 0.6, r - 1, r - 1, '#e0b65c')));
    p.ell(cx, cy, r - 3, r - 3, INK);
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++)
        if (x * x + y * y < (r - 4) ** 2) p.put(cx + x, cy + y, y < -r / 3 ? '#4fb0d0' : y < r / 4 ? '#3892bc' : '#2873a0');
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      p.put(cx + Math.cos(a) * (r - 1.5), cy + Math.sin(a) * (r - 1.5), '#6b4a18');
    }
    const fx = cx - 4 + (seed % 3) * 2,
      fy = cy + (seed % 2 ? 2 : -2);
    p.art(fx, fy, ['.ff.f', 'fkfff', '.ff.f'], { f: seed % 2 ? '#ffb23e' : '#ff8fa0', k: '#17131c' });
    p.line(
      [
        [cx - r / 2, cy - r / 3],
        [cx - r / 5, cy - r / 1.7],
      ],
      '#d8f6ff',
    );
    p.rect(cx + r / 3, cy - 3, 1, 1, '#d8f6ff');
    p.rect(cx + r / 3 - 1, cy + 2, 1, 1, '#d8f6ff');
    p.glow(cx, cy, r * 2.6, r * 2.6, '#6fd8ff', 0.3);
  };
  hole(38, 34, 14, 1);
  hole(74, 34, 14, 2);
  /* the wheel */
  p.wood(107, 54, 6, 28, '#6b4228');
  p.part(t => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      for (let q = 3; q < 19; q++)
        (t.put(110 + Math.cos(a) * q, 42 + Math.sin(a) * q, '#c08a4c'),
          t.put(111 + Math.cos(a) * q, 42 + Math.sin(a) * q, '#94622f'));
    }
    for (let a = 0; a < 6.3; a += 0.04)
      for (const [r, c] of [
        [11, '#dba868'],
        [12, '#b07a40'],
        [13, '#855328'],
      ])
        t.put(110 + Math.cos(a) * r, 42 + Math.sin(a) * r, c);
    t.ell(110.5, 42, 3, 3, '#e8c05a');
  });
  p.put(109, 41, '#fff6c8');
  /* a chest: what you lost is in it, or in him */
  under(p, 4, 84, 36);
  p.wood(5, 68, 34, 15, '#8a5230', 6);
  p.part(t => {
    t.rect(6, 60, 32, 7, '#33201a');
    t.ell(22, 60, 17, 7, '#9a6038');
    t.rect(5, 60, 34, 1, '#6b3d22');
    t.ell(20, 57, 10, 2, '#bd8050');
  });
  p.rect(6, 62, 32, 6, '#2a1a18');
  for (let i = 0; i < 15; i++) {
    const x = 8 + i * 2;
    p.part(t => t.rect(x, 65 - hash(i) * 4, 2, 2, i % 4 === 2 ? '#7fe0d0' : '#ffd45e'), '#8a5c14');
  }
  p.art(12, 58, ['..s', '.ss', 'sss', 'ss.'], { s: '#ff7f9a' });
  for (const x of [8, 33]) p.rect(x, 68, 3, 15, '#c99b3e');
  p.block(19, 68, 6, 6, '#e8c05a');
  p.rect(21, 70, 2, 3, INK);
  /* a tank for guests */
  board(p, 51, 62, 32, '#6b4228');
  p.part(
    t => (
      t.rect(58, 53, 16, 5, '#cfe8f0'),
      t.rect(60, 51, 10, 2, '#cfe8f0'),
      t.rect(74, 55, 4, 2, '#cfe8f0'),
      t.rect(78, 55, 2, 2, '#a8713f')
    ),
  );
  p.rect(61, 56, 10, 1, '#8a5230');
  p.rect(65, 51, 1, 5, '#5b3a24');
  p.poly(
    [
      [66, 52],
      [69, 55],
      [66, 55],
    ],
    '#fffbe6',
  );
  p.art(53, 56, ['.o.', 'ooo', 'ooo', 'ooo', 'ooo'], { o: '#e07a5a' });
  dim(p, 0.42);
  p.glow(56, 92, 60, 14, '#6fd8ff', 0.22);
}

/* ---- Brick: he is still building it ---- */
function brick(p) {
  shell(p, {
    wall: [
      '#e2c69a',
      q => {
        for (let i = 0; i < 70; i++)
          q.rect(hash(i) * W, hash(i + 100) * WALL, 3 + hash(i + 7) * 8, 1, i % 2 ? '#d6b684' : '#eed6ae');
        /* the plaster only got this far */
        const c = ['#b4553a', '#c4633f', '#a84a34', '#cf7450'];
        for (let r = 0; r < 14; r++)
          for (let i = -1; i < 14; i++) {
            const x = i * 11 + (r % 2) * 5,
              y = r * 6,
              edge = 34 - r * 3.4 + hash(r) * 7;
            if (x > edge && x < 118 + r * 1.8 + hash(r + 9) * 5) continue;
            const k = c[Math.floor(hash(r * 7 + i * 3) * 4)];
            q.rect(x - 1, y - 1, 12, 7, '#8f7a68');
            q.rect(x, y, 10, 5, k);
            q.rect(x, y, 10, 1, mix(k, '#ffd9b0', 0.35));
            q.rect(x, y + 4, 10, 1, mix(k, INK, 0.3));
          }
      },
    ],
    skirt: '#9a6a48',
    floor: '#a8896a',
    stone: true,
  });
  beam(p, '#8a5a3a');
  /* the plan */
  p.part(t => t.rect(46, 15, 36, 25, '#2f63a0'));
  for (let i = 1; i < 6; i++) p.rect(46 + i * 6, 15, 1, 25, '#3f74b2');
  for (let j = 1; j < 4; j++) p.rect(46, 15 + j * 6, 36, 1, '#3f74b2');
  p.line(
    [
      [51, 36],
      [51, 25],
      [59, 19],
      [67, 25],
      [67, 36],
      [51, 36],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [57, 36],
      [57, 30],
      [61, 30],
      [61, 36],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [71, 22],
      [78, 22],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [71, 26],
      [76, 26],
    ],
    '#a8cbee',
  );
  p.line(
    [
      [71, 30],
      [78, 30],
    ],
    '#a8cbee',
  );
  for (const [x, y] of [
    [47, 16],
    [80, 16],
  ])
    p.rect(x, y, 1, 1, '#ff8a5a');
  /* the oven */
  under(p, 86, 82, 44);
  p.part(t => {
    t.ell(108, 62, 20, 23, '#b85c3e');
    t.rect(88, 62, 41, 20, '#b85c3e');
  });
  for (let y = 40; y < 82; y += 5)
    for (let x = 86; x < 130; x++) {
      const inside = ((x - 108) / 20) ** 2 + (Math.min(0, y - 62) / 23) ** 2 < 0.96;
      if (inside) {
        p.put(x, y, '#7c3828');
        p.put(x, y + 1, '#d88058');
        if ((x + ((y / 5) % 2) * 5) % 10 === 0) p.rect(x, y, 1, 5, '#7c3828');
      }
    }
  p.block(103, 27, 11, 13, '#9a4a34');
  p.part(t => {
    t.ell(108, 68, 11, 10, '#22100f');
    t.rect(97, 68, 23, 13, '#22100f');
  }, '#6a6070');
  p.glow(108, 80, 17, 20, '#ff7a2a', 1);
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 5 + hash(i) * 6 - Math.abs(i - 3); j++)
      p.rect(100 + i * 2.5, 79 - j, 2, 1, j < 3 ? '#fff0b0' : j < 5 ? '#ffb43a' : '#f0601c');
  p.block(94, 80, 29, 3, '#6a6070');
  p.glow(108, 84, 54, 34, '#ffa050', 0.42);
  /* pots, and bricks for later */
  board(p, 48, 56, 32, '#8a5a3a');
  for (const [x, c, s] of [
    [53, '#c4643c', 4],
    [63, '#e0a45a', 3],
    [73, '#7f9a90', 4],
  ])
    p.part(t => {
      const [a, b, d] = tones(c);
      t.ell(x, 51, s, 4, b);
      t.rect(x - s + 1, 49, 1, 4, d);
      t.rect(x + s - 1, 50, 1, 3, a);
      t.rect(x - 2, 45, 5, 2, b);
      t.rect(x - 2, 45, 5, 1, d);
      t.rect(x - s + 1, 52, s * 2 - 1, 1, d);
    });
  under(p, 5, 84, 32);
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 4 - (r > 2 ? r - 2 : 0); i++)
      p.block(6 + i * 8 + (r % 2) * 3 - (r % 2 ? 1 : 0), 79 - r * 5, 7, 4, ['#c4633f', '#b4553a', '#d57a55'][(r + i) % 3]);
  p.part(
    t => (
      t.poly(
        [
          [28, 57],
          [36, 60],
          [29, 62],
        ],
        '#b8c2cc',
      ),
      t.rect(24, 58, 4, 2, '#8a5a3a')
    ),
  );
  lamp(p, 64, 5, '#4d6a72');
  dim(p, 0.36);
}

/* ---- Nimbo: where the cloud really is ---- */
function nimbo(p) {
  shell(p, {
    wall: [
      '#574f96',
      q => {
        for (let r = 0; r < 6; r++)
          for (let i = 0; i < 6; i++) {
            const x = i * 26 + (r % 2) * 13,
              y = 5 + r * 14;
            q.art(x, y, ['...ww....', '.wwwwww..', 'wwwwwwwww', '.ddddddd.'], { w: '#665ea8', d: '#4c4486' });
          }
      },
    ],
    skirt: '#3f3a72',
    floor: '#6a5f8a',
    stone: true,
  });
  beam(p, '#3f3a72');
  pane(p, 48, 15, 38, 33, '#d8d4f0', t => {
    sky(t, ['#5a4a94', '#a8608c', '#e8886a', '#fbc27c']);
    t.ell(22, 21, 6, 6, '#fff0b8');
    for (let i = 0; i < 8; i++) {
      const h = 5 + hash(i + 2) * 9;
      t.rect(i * 5, t.h - h, 5, h, '#3f3266');
      for (let j = 0; j < h - 2; j += 3)
        if (hash(i * 5 + j) > 0.4) t.rect(i * 5 + 1 + (j % 2) * 2, t.h - h + 1 + j, 1, 1, '#ffd98a');
    }
    t.ell(8, 7, 5, 2, '#d69ab0');
    t.ell(12, 6, 4, 2, '#e8b0bc');
  });
  p.glow(67, 34, 48, 44, '#ffb088', 0.34);
  /* racks */
  under(p, 4, 82, 36);
  for (const [x, seed] of [
    [5, 1],
    [23, 40],
  ]) {
    p.block(x, 26, 16, 56, '#3a4058');
    for (let r = 0; r < 8; r++) {
      const y = 29 + r * 6.4;
      p.rect(x + 2, y, 12, 5, '#1c2032');
      p.rect(x + 2, y, 12, 1, '#59617e');
      for (let i = 0; i < 3; i++) p.rect(x + 3 + i * 2, y + 2, 1, 2, '#3c445f');
      for (let i = 0; i < 2; i++) {
        const c = ['#5df08a', '#5df08a', '#5bc8ff', '#ffc04d', '#ff6a7a'][Math.floor(hash(seed + r * 3 + i) * 5)];
        p.rect(x + 10 + i * 2, y + 2, 1, 1, c);
      }
    }
    p.glow(x + 11, 54, 18, 34, '#5de0c0', 0.22);
  }
  for (const [a, c] of [
    [0, '#ff8fb0'],
    [3, '#5bc8ff'],
    [6, '#ffd45e'],
  ])
    p.line(
      [
        [12 + a, 26],
        [12 + a, 18 - a / 3],
        [30 + a / 2, 15 + a / 2],
        [32 - a / 3, 26],
      ],
      c,
    );
  /* the old machine */
  under(p, 90, 81, 40);
  p.wood(93, 64, 4, 18, '#7a5f8a');
  p.wood(124, 64, 4, 18, '#7a5f8a');
  p.wood(89, 60, 42, 4, '#9a7cab');
  p.block(96, 34, 30, 26, '#d8cfb8');
  p.block(99, 37, 24, 17, '#8f866f');
  p.rect(100, 38, 22, 15, '#132a4a');
  p.art(104, 41, ['.w....w.', '.w....w.', '........', 'w......w', '.wwwwww.'], { w: '#9fe8ff' });
  p.rect(118, 56, 4, 2, '#6fe06a');
  p.rect(99, 56, 9, 2, '#a89d84');
  for (let j = 0; j < 15; j += 2) p.rect(100, 38 + j, 22, 1, '#ffffff14');
  p.glow(111, 46, 34, 30, '#6fc0ff', 0.36);
  /* umbrellas for guests: it does rain in here */
  under(p, 46, 83, 12);
  for (const [x, c, l] of [
    [48, '#e8586a', -2],
    [51, '#5fc0a0', 0],
    [55, '#f2b84a', 2],
  ]) {
    p.part(t => {
      for (let j = 0; j < 17; j++)
        t.rect(x + (l * (16 - j)) / 8 - (j < 12 ? 1 : 0), 57 + j, j < 12 ? 3 : 1, 1, j % 5 ? c : tones(c)[2]);
    });
    p.line(
      [
        [x + l * 2, 56],
        [x + l * 2, 53],
        [x + l * 2 + 2, 53],
      ],
      '#8a5a3a',
    );
  }
  p.part(
    t => (
      t.rect(45, 70, 13, 13, '#b8784a'),
      t.rect(45, 70, 2, 13, '#dca06a'),
      t.rect(56, 70, 2, 13, '#7a4a2c'),
      t.rect(45, 73, 13, 1, '#7a4a2c')
    ),
  );
  dim(p, 0.42);
}

/* ---- Nook: a house in a house, and very tidy ---- */
function nook(p) {
  shell(p, {
    wall: [
      '#c9c0aa',
      q => {
        for (let x = 4; x < W; x += 11) {
          q.rect(x, 0, 1, 52, '#b3a88f');
          q.rect(x + 1, 0, 1, 52, '#ddd5c0');
        }
        for (let r = 0; r < 4; r++)
          for (let i = 0; i < 12; i++)
            q.art(i * 11 + 7, r * 13 + 6 + (i % 2) * 6, ['.r.', 'rrr', 'w.w', 'www'], { r: '#b0a084', w: '#d9d0ba' });
        q.rect(0, 52, W, 30, '#6d7f7a');
        q.rect(0, 52, W, 2, '#93a69c');
        q.rect(0, 54, W, 1, '#4b5b58');
        for (let x = 2; x < W; x += 22) {
          q.rect(x, 58, 18, 14, '#64756f');
          q.rect(x, 58, 18, 1, '#4b5b58');
          q.rect(x, 71, 18, 1, '#8b9d94');
        }
      },
    ],
    skirt: '#8b9d94',
    floor: '#9a7a5a',
  });
  beam(p, '#6d5a48');
  /* family */
  const kin = [
    [47, 13, '#d9785a', '#f2e2be'],
    [63, 13, '#5f8fb0', '#e8d0a8'],
    [79, 13, '#6f9a5c', '#f0dcc0'],
    [55, 30, '#8a6aa0', '#dfe6d0'],
    [71, 30, '#d0a040', '#f4e6d8'],
  ];
  for (const [x, y, roof, wall] of kin)
    frame(p, x, y, 14, 14, '#a8804e', t => {
      t.rect(0, 0, 10, 10, '#a9cbd0');
      t.rect(0, 8, 10, 2, '#7fae72');
      t.poly(
        [
          [1, 4],
          [5, 1],
          [8, 4],
        ],
        roof,
      );
      t.rect(2, 4, 6, 5, wall);
      t.rect(4, 6, 2, 3, '#5b4030');
    });
  /* grandfather clock */
  under(p, 9, 82, 20);
  p.wood(12, 24, 14, 58, '#7a4a2e');
  p.wood(9, 20, 20, 5, '#8f5a38');
  p.wood(9, 76, 20, 6, '#8f5a38');
  p.part(t => t.ell(18.5, 33, 5.5, 5.5, '#f8efd8'));
  p.line(
    [
      [18, 33],
      [18, 30],
    ],
    INK,
  );
  p.line(
    [
      [18, 33],
      [21, 34],
    ],
    INK,
  );
  p.rect(15, 43, 8, 28, '#2a1a18');
  p.rect(18, 43, 1, 18, '#c99b3e');
  p.part(t => t.ell(18.5, 63, 2.5, 2.5, '#ffd45e'), '#6b4a18');
  p.rect(15, 43, 1, 28, '#6a5148');
  /* armchair */
  under(p, 32, 84, 28);
  p.part(t => {
    const [a, b, c] = tones('#b85a4a');
    t.rect(36, 56, 20, 24, b);
    t.ell(46, 57, 10, 5, b);
    t.rect(37, 54, 3, 18, c);
    t.rect(53, 57, 3, 22, a);
  });
  p.part(
    t => (
      t.rect(32, 68, 6, 14, '#c86a56'),
      t.rect(32, 68, 6, 2, '#e08a70'),
      t.rect(54, 68, 6, 14, '#a84f42'),
      t.rect(54, 68, 6, 2, '#d07a64')
    ),
  );
  p.part(t => (t.rect(38, 71, 16, 5, '#d67a64'), t.rect(38, 71, 16, 1, '#f0a088'), t.rect(38, 76, 16, 6, '#94443a')));
  p.part(t =>
    t.art(42, 63, ['yyyyyyy', 'yowowoy', 'ywowowy', 'yowowoy', 'yyyyyyy'], { y: '#e8c05a', o: '#c9902f', w: '#fff0c0' }),
  );
  /* the terminal on its table, and a floor lamp */
  under(p, 88, 82, 28);
  p.wood(90, 66, 3, 16, '#8a5c38');
  p.wood(110, 66, 3, 16, '#8a5c38');
  p.wood(87, 62, 29, 4, '#a87148');
  p.block(90, 41, 23, 21, '#53565e');
  p.rect(92, 43, 19, 14, '#0d1a14');
  for (const [y, w, c] of [
    [45, 9, '#6fe08a'],
    [47, 13, '#4aa868'],
    [49, 6, '#6fe08a'],
    [51, 11, '#4aa868'],
    [53, 4, '#6fe08a'],
  ])
    p.rect(94, y, w, 1, c);
  p.rect(99, 53, 2, 1, '#d8ffe0');
  p.rect(108, 59, 2, 1, '#6fe08a');
  p.glow(101, 50, 28, 24, '#6fe08a', 0.32);
  p.rect(125, 38, 2, 42, '#3a3038');
  p.rect(125, 38, 1, 42, '#7a6a68');
  p.block(120, 80, 12, 3, '#4a3f46');
  p.part(t => {
    for (let j = 0; j < 12; j++) {
      const half = 4 + j * 0.45;
      t.rect(126 - half, 26 + j, half * 2, 1, '#f6dca0');
      t.rect(126 - half, 26 + j, 2, 1, '#fff6d8');
      t.rect(126 + half - 2, 26 + j, 2, 1, '#cfa765');
    }
  });
  p.glow(126, 40, 46, 46, '#ffd68a', 0.55);
  rug(p, 72, 56, '#5a7a86', '#e8d6a8');
  dim(p, 0.36);
}

/* ---- Dunk: a parlour, and on the shelf what has to go back to its owners ---- */
const portrait = (p, x, y) => {
  p.part(t => (t.ell(x, y, 9, 11.4, '#c8963c'), t.ell(x - 0.6, y - 0.6, 8, 10.4, '#f0cc70')));
  p.ell(x, y, 6.8, 9.2, INK);
  p.ell(x, y, 6, 8.4, '#d8c49c');
  p.art(
    x - 5,
    y - 7,
    [
      '...hhhh....',
      '...hhhh....',
      '...rrrr....',
      '..hhhhhh...',
      '...gggg....',
      '..ogkgg....',
      '.oogggg....',
      '....ggg....',
      '...wwwww...',
      '..cccccccc.',
      '..cycccccc.',
      '..cccccccc.',
    ],
    { h: '#2b2838', r: '#b8564a', g: '#2f8a5c', k: INK, o: '#f0b43c', w: '#ffffff', c: '#5a4a72', y: '#ffd45e' },
  );
};
function dunk(p) {
  shell(p, {
    wall: [
      '#4f7a6c',
      q => {
        for (let x = 0; x < W; x += 16) {
          q.rect(x, 0, 1, WALL, '#5f8c7c');
          q.rect(x + 8, 0, 1, WALL, '#456c60');
        }
        for (let r = 0; r < 5; r++)
          for (let i = 0; i < W / 16; i++)
            q.art(i * 16 + 2, r * 16 + (i % 2) * 8 + 3, ['..l..', '.lgl.', 'lgggl', '.lgl.', '..l..'], {
              l: '#6b9a88',
              g: '#5a8676',
            });
        /* panels along the foot of it */
        q.rect(0, 58, W, 18, '#e6dcc4');
        q.rect(0, 57, W, 1, INK);
        q.rect(0, 58, W, 1, '#fffaf0');
        q.rect(0, 60, W, 1, '#c4b698');
        for (let x = 3; x < W; x += 20) {
          q.rect(x, 63, 15, 10, '#cdbf9f');
          q.rect(x + 1, 64, 14, 9, '#f4ecd8');
          q.rect(x + 1, 64, 13, 8, '#e0d5ba');
        }
      },
    ],
    skirt: '#f0e8d4',
    floor: '#8a5f44',
  });
  beam(p, '#f0e8d4');
  /* the window, with his river in it */
  pane(p, 50, 14, 34, 34, '#f6eeda', t => {
    sky(t, ['#9ab8dc', '#c4d2dc', '#f4e2c0', '#5b95b4', '#4a86ae']);
    t.ell(5, 18, 9, 4, '#7ba064');
    t.ell(24, 18, 9, 5, '#b89850');
    t.rect(0, 18, 30, 1, '#4f7a66');
    for (let i = 0; i < 9; i++) t.rect(hash(i) * 28, 20 + hash(i + 5) * 9, 4, 1, '#a8cbd8');
  });
  for (const [x, s] of [
    [45, 1],
    [79, -1],
  ])
    p.part(t => {
      for (let j = 0; j < 40; j++) {
        const w = 10 - Math.round(4 * Math.sin(Math.min(1, j / 26) * Math.PI * 0.5)) + (j > 27 ? 2 : 0),
          at = s > 0 ? x : x + 10 - w;
        t.rect(at, 12 + j, w, 1, '#7a2f45');
        for (let i = 1; i < w; i += 3) t.put(at + i, 12 + j, '#a34a60');
        t.put(at + w - 1, 12 + j, '#561f35');
        if (j === 26 || j === 27) t.rect(at, 12 + j, w, 1, '#e8c05a');
      }
    });
  p.wood(41, 9, 52, 3, '#c99b5a');
  /* what Gus took this week, with a label on each */
  under(p, 5, 83, 34);
  shelves(p, 6, 26, 32, 55, '#7a4a2e', [
    (x, y) => {
      p.part(t => {
        for (let j = 0; j < 8; j++) t.rect(x + 6 - Math.min(4, j * 0.8), y - 9 + j, 2 + Math.min(8, j * 1.6), 1, '#e8b83a');
        t.rect(x + 1, y - 1, 12, 1, '#c08c22');
      });
      p.part(t => {
        t.rect(x + 17, y - 5, 5, 5, '#4a86ae');
        t.rect(x + 17, y - 5, 1, 5, '#7cb4d0');
        t.rect(x + 22, y - 4, 2, 3, '#4a86ae');
      });
    },
    (x, y) => {
      p.part(t => {
        t.rect(x + 3, y - 10, 4, 8, '#5a7a4c');
        t.rect(x + 3, y - 4, 9, 4, '#5a7a4c');
        t.rect(x + 3, y - 10, 1, 9, '#86a86c');
        t.rect(x + 2, y - 1, 11, 1, '#33402c');
      });
      p.part(t => {
        for (let j = 0; j < 5; j++) t.rect(x + 19 - j / 2, y - 11 + j, 1 + j, 1, '#d6453d');
        t.rect(x + 17, y - 6, 5, 3, '#f2c9a4');
        t.rect(x + 17, y - 4, 5, 4, '#f4f0e8');
        t.rect(x + 16, y - 2, 7, 2, '#4a7ab0');
      });
    },
    (x, y) => {
      p.part(t => {
        t.ell(x + 7, y - 5, 5, 5, '#f4ecdc');
        t.ell(x + 7, y - 5, 3.6, 3.6, '#ffffff');
        t.rect(x + 3, y - 11, 3, 2, '#d0453c');
        t.rect(x + 9, y - 11, 3, 2, '#d0453c');
      });
      p.rect(x + 7, y - 8, 1, 4, INK);
      p.rect(x + 7, y - 5, 3, 1, INK);
      p.part(t => {
        t.rect(x + 16, y - 6, 8, 2, '#c8d0dc');
        t.rect(x + 18, y - 3, 6, 3, '#d8a04a');
        t.ell(x + 17, y - 4, 2, 2, '#c8d0dc');
      });
    },
  ]);
  for (const [x, y] of [
    [20, 40],
    [33, 40],
    [21, 57],
    [32, 57],
    [21, 75],
    [33, 75],
  ]) {
    p.rect(x - 2, y - 1, 4, 3, '#fff8e4');
    p.rect(x - 1, y, 2, 1, '#b8564a');
  }
  p.block(11, 17, 22, 8, '#fff8ea');
  /* an arrow that means: back to where it came from */
  p.art(15, 19, ['..r..........', '.rr..........', 'rrrrrrrrrrrrr', '.rr..........', '..r..........'], { r: '#b8564a' });
  /* the desk: a letter, a pen, tea and a green lamp */
  under(p, 90, 84, 44);
  p.wood(92, 66, 3, 18, '#6e4429');
  p.wood(129, 66, 3, 18, '#6e4429');
  p.wood(115, 66, 14, 13, '#8a5736');
  p.rect(119, 69, 6, 1, '#e8c05a');
  p.rect(116, 72, 12, 1, '#54301e');
  p.rect(119, 75, 6, 1, '#e8c05a');
  p.wood(89, 62, 46, 4, '#8a5736');
  p.part(t => {
    t.rect(96, 58, 6, 4, '#f8f2e4');
    t.rect(102, 59, 1, 2, '#f8f2e4');
    t.rect(94, 61, 10, 1, '#c8dce4');
  });
  p.rect(97, 58, 4, 1, '#a8683c');
  p.part(t => t.rect(106, 60, 10, 2, '#fff8e8'), '#8a7a64');
  p.rect(108, 60, 5, 1, '#8a9ab0');
  p.part(t => {
    t.rect(118, 59, 3, 3, '#34405c');
    for (let j = 0; j < 9; j++) t.rect(119 + j / 2, 58 - j, j > 2 ? 2 : 1, 1, '#ffffff');
  });
  p.part(t => {
    t.rect(127, 52, 1, 9, '#d8a83c');
    t.rect(124, 60, 7, 2, '#d8a83c');
    for (let j = 0; j < 5; j++) t.rect(123 - j * 0.5, 47 + j, 9 + j, 1, j < 1 ? '#7fd09c' : j < 4 ? '#3f9a66' : '#2c7a50');
  });
  p.rect(122, 52, 11, 1, '#fff2c0');
  p.glow(127, 56, 24, 18, '#ffe2a0', 0.5);
  /* great-grandfather, who had the hat first */
  portrait(p, 111, 32);
  rug(p, 67, 66, '#34506e', '#e8c878');
  dim(p, 0.4);
}

/* ---- Mop: a hut from the mountains, and a computer that answers from down there on the floor ---- */
const WOVEN = ['r..r..r.', 'rr.r.rr.', '.y.w.y..', 'y.www.y.', '.y.w.y..', 'rr.r.rr.', 'r..r..r.'];
function mop(p) {
  shell(p, {
    wall: [
      '#e2bd92',
      q => {
        for (let i = 0; i < W * 0.8; i++) {
          const x = hash(i * 3 + 1) * W,
            y = hash(i * 7 + 5) * WALL;
          q.rect(x, y, 2 + hash(i) * 4, 1, i % 3 ? '#d6ae82' : '#eecda6');
        }
        q.rect(0, 53, W, 27, '#b8623e');
        q.rect(0, 53, W, 1, '#d8845a');
        q.rect(0, 41, W, 11, '#f0dcb8');
        q.rect(0, 41, W, 1, '#a04a34');
        q.rect(0, 51, W, 1, '#a04a34');
        for (let x = 0; x < W; x += 8) q.art(x, 43, WOVEN, { r: '#b84a3a', y: '#d8983a', w: '#4a7a8c' });
        for (let i = 0; i < W * 0.4; i++)
          q.rect(hash(i * 5 + 2) * W, 55 + hash(i * 9) * 20, 2 + hash(i + 3) * 4, 1, i % 2 ? '#a85634' : '#c8724c');
      },
    ],
    skirt: '#7a4630',
    floor: '#b08258',
  });
  beam(p, '#6a4630');
  /* the loom, with a blanket half done. The pattern goes wrong further up */
  under(p, 4, 83, 36);
  p.wood(6, 20, 4, 63, '#8f5f3c');
  p.wood(33, 20, 4, 63, '#8f5f3c');
  p.part(t => {
    t.rect(10, 28, 23, 44, '#e8d8b8');
    for (let x = 11; x < 33; x += 2) t.rect(x, 28, 1, 22, '#a8906c');
    for (let y = 50; y < 72; y++)
      for (let x = 10; x < 33; x++) {
        const off = y < 57 ? Math.floor((57 - y) / 2) * 2 : 0,
          k = (Math.abs(((x + off) % 12) - 6) + (y % 8 < 4 ? y % 4 : 3 - (y % 4))) % 6;
        t.put(x, y, y % 8 === 0 ? '#8a3a2c' : k < 2 ? '#e0a040' : k < 4 ? '#c8583c' : '#4a7a8c');
      }
  });
  p.wood(3, 23, 37, 5, '#a87148');
  p.wood(3, 72, 37, 5, '#a87148');
  p.wood(12, 47, 19, 2, '#d8b078');
  /* a window onto the mountains */
  pane(p, 53, 12, 30, 25, '#8f5f3c', t => {
    sky(t, ['#7cbbe6', '#a0d0ec', '#c4e2ee', '#d8e8d8']);
    for (let x = 0; x < t.w; x++) {
      const y = 6 + Math.abs(x - 9) * 0.9,
        z = 8 + Math.abs(x - 21) * 0.8,
        top = Math.min(y, z);
      t.rect(x, top, 1, t.h - top, '#7d86a8');
      t.rect(x, top, 1, Math.max(1, 5 - Math.abs((y < z ? x - 9 : x - 21) * 0.6)), '#ffffff');
      t.rect(x, 17 + Math.sin(x / 5), 1, 6, '#96a04a');
    }
  });
  /* a portrait, upside down, and the mirror with its face to the wall. Nobody has told him */
  frame(p, 41, 14, 10, 13, '#c89a4c', t => {
    t.rect(0, 0, t.w, t.h, '#8fb8b0');
    t.rect(1, 0, 4, 3, '#d8743c');
    t.rect(2, 3, 2, 3, '#d8743c');
    t.rect(1, 5, 4, 3, '#b8522c');
    t.rect(1, 5, 3, 1, '#fff0dc');
    t.put(1, 8, '#d8743c');
    t.put(4, 8, '#d8743c');
  });
  p.line(
    [
      [87, 16],
      [92, 11],
      [97, 16],
    ],
    '#6a5040',
  );
  p.part(
    t => (
      t.ell(92, 22, 6, 7, '#a87a50'),
      t.ell(92, 22, 4.4, 5.4, '#8a6040'),
      t.rect(88, 22, 9, 1, '#a87a50'),
      t.rect(92, 17, 1, 11, '#a87a50')
    ),
  );
  /* a bed of straw with a blanket */
  under(p, 42, 84, 38);
  p.part(t => {
    for (let y = 72; y < 84; y++)
      for (let x = 42; x < 79; x++) {
        if (y < 74 + (hash(x * 3) > 0.5 ? 1 : 0) - (x < 48 ? 2 : 0)) continue;
        const k = hash(Math.floor((x + y * 2) / 3) * 5 + y);
        t.put(x, y, k > 0.7 ? '#f0d078' : k > 0.3 ? '#dcb458' : '#b88a3c');
      }
  });
  p.part(t => {
    for (let y = 71; y < 83; y++)
      for (let x = 55; x < 74; x++)
        t.put(x, y, x < 57 ? '#e8785a' : x % 5 === 0 ? '#e8b84a' : y > 80 ? '#983a30' : y % 4 === 3 ? '#4a7a8c' : '#c04e3c');
    for (let x = 55; x < 74; x += 2) t.put(x, 83, '#f0dcb8');
  });
  p.part(t => (t.ell(48, 71, 6, 3.4, '#f6ead2'), t.ell(47, 70, 4, 1.6, '#ffffff')));
  /* the shelf with everything that is no use against a fringe */
  board(p, 84, 37, 46, '#8f5f3c');
  p.part(t => {
    t.rect(87, 30, 7, 7, '#8fc0c8');
    t.rect(87, 30, 1, 7, '#d8f0f0');
  });
  for (const [x, c, h] of [
    [88, '#e0584a', 6],
    [90, '#f0c050', 8],
    [92, '#4a9a6a', 5],
  ])
    p.rect(x, 30 - h, 1, h, c);
  p.part(t => {
    /* a hair dryer */
    t.rect(99, 28, 9, 5, '#d86a9a');
    t.rect(99, 28, 9, 1, '#ffa8c8');
    t.rect(97, 29, 2, 3, '#5a4a58');
    t.rect(104, 33, 3, 4, '#a84a78');
  });
  p.part(t => {
    /* and glasses, on a stand */
    t.rect(118, 33, 2, 4, '#a87148');
    t.rect(116, 36, 6, 1, '#a87148');
  });
  p.part(t => (t.ell(115, 31, 3, 2.6, '#c8ecf4'), t.ell(122, 31, 3, 2.6, '#c8ecf4'), t.rect(117, 30, 3, 1, '#3a3440')));
  p.put(114, 30, '#ffffff');
  p.put(121, 30, '#ffffff');
  /* the computer: it answers from down there, not from far away */
  under(p, 81, 84, 32);
  p.wood(83, 65, 3, 19, '#8a5c38');
  p.wood(107, 65, 3, 19, '#8a5c38');
  p.wood(80, 62, 32, 4, '#b8804e');
  p.block(94, 59, 6, 3, '#4a4650');
  p.block(86, 43, 22, 16, '#5a5560');
  p.rect(88, 45, 18, 12, '#2a1820');
  for (const [y, w, c] of [
    [47, 11, '#ffb070'],
    [49, 7, '#e07a4a'],
    [51, 13, '#ffb070'],
    [53, 9, '#e07a4a'],
  ])
    p.rect(90, y, w, 1, c);
  p.glow(97, 51, 24, 20, '#ff9a5a', 0.3);
  under(p, 112, 84, 20);
  p.block(113, 53, 17, 31, '#3c3a48');
  p.rect(115, 56, 13, 21, '#1a1a26');
  for (const [x, y] of [
    [121, 63],
    [121, 72],
  ]) {
    p.ell(x, y, 4, 4, '#4a5a70');
    p.ell(x, y, 3, 3, '#22283a');
    p.put(x, y, '#c8f4ff');
  }
  p.rect(115, 79, 8, 1, '#1a1a26');
  p.glow(121, 67, 20, 24, '#5ac8ff', 0.4);
  /* socks dry on it */
  for (const [x, c] of [
    [114, '#e8c04a'],
    [119, '#5a9ab0'],
    [124, '#d8604a'],
  ])
    p.part(t => {
      t.rect(x, 51, 3, 6, c);
      t.rect(x, 56, 4, 2, c);
      t.rect(x, 52, 3, 1, '#f8ecd4');
    });
  rug(p, 68, 54, '#a83e34', '#f0c868');
  dim(p, 0.36);
}

/* ---- Lump: the cellar, with a warm boiler, a patch of sun, and three small doors in the wall ---- */
function lump(p) {
  shell(p, {
    stone: true,
    wall: [
      '#6a5a60',
      q => {
        for (let r = 0; r < 9; r++)
          for (let i = -1; i < 9; i++) {
            const wide = 13 + Math.round(hash(r * 7 + i + 4) * 4),
              x = i * 17 + (r % 2) * 8,
              c = mix('#75646a', '#8c7a7c', hash(r * 11 + i * 5 + 2));
            q.rect(x, r * 9, 17, 9, '#4a3c44');
            q.rect(x, r * 9, wide, 8, c);
            q.rect(x + 1, r * 9, wide - 2, 1, mix(c, '#ffe6c8', 0.28));
            q.rect(x, r * 9 + 7, wide, 1, mix(c, INK, 0.24));
          }
      },
    ],
    skirt: '#8a5a3c',
    floor: '#94786a',
  });
  beam(p, '#8a5a3c');
  /* pipes along the ceiling, down to the boiler */
  for (const [x, y, w, h] of [
    [17, 9, 100, 3],
    [17, 9, 3, 24],
    [114, 9, 3, 9],
  ])
    p.part(t => {
      t.rect(x, y, w, h, '#b8764a');
      t.rect(x, y, w > h ? w : 1, w > h ? 1 : h, '#e8a878');
    });
  for (const x of [36, 98]) p.block(x, 8, 4, 5, '#c98a58');
  /* a window at the height of the street: grass, and somebody's boots */
  frame(p, 48, 15, 40, 17, '#8f7a5c', t => {
    sky(t, ['#8fd0f0', '#b4e2f4', '#d8f0f4']);
    t.rect(0, 10, 36, 3, '#b8a898');
    for (let i = 0; i < 18; i++) t.rect(i * 2 + (i % 3), 9 - Math.round(hash(i + 8) * 3), 1, 5, i % 2 ? '#5f9a4a' : '#7fb85c');
    t.part(q => (q.rect(22, 0, 4, 9, '#7a4a34'), q.rect(20, 8, 6, 3, '#7a4a34')));
    t.part(q => (q.rect(28, 0, 4, 8, '#8f5a3e'), q.rect(26, 7, 6, 3, '#8f5a3e')));
    t.rect(23, 1, 1, 6, '#a8704c');
    t.rect(29, 1, 1, 5, '#b8805a');
  });
  for (const x of [57, 67, 77]) p.rect(x, 17, 1, 13, '#4a3c44');
  p.block(46, 32, 44, 3, '#a8968c');
  /* the sun comes in at an angle and has a warm place on the floor */
  for (let y = 35; y < 100; y++) {
    const at = (y - 35) * 0.16,
      open = 34 + (y - 35) * 0.24;
    for (let i = 0; i < open; i++)
      if (y < WALL || (i > 1 && i < open - 2)) p.put(51 - at + i, y, y < WALL ? '#ffe6a020' : '#ffe6a070');
  }
  for (let i = 0; i < 12; i++) p.rect(50 + hash(i + 31) * 34, 38 + hash(i + 71) * 40, 1, 1, '#fff2c8a0');
  /* the boiler: the best thing in the whole house */
  under(p, 4, 84, 34);
  p.part(t => {
    const [a, b, c] = tones('#4f7a78');
    t.rect(6, 36, 28, 46, b);
    for (let j = 0; j < 4; j++) t.rect(8 + 0 - (j > 1 ? 1 : 0), 32 + j, 24 + (j > 1 ? 2 : 0), 1, c);
    t.rect(6, 36, 3, 46, c);
    t.rect(29, 36, 5, 46, a);
    t.rect(8, 82, 4, 3, a);
    t.rect(28, 82, 4, 3, a);
  });
  for (const y of [42, 60, 78]) {
    p.rect(6, y, 28, 1, '#2f4e50');
    for (let x = 8; x < 33; x += 5) p.rect(x, y - 1, 1, 1, '#a8d0c8');
  }
  p.part(t => (t.ell(14, 51, 4.6, 4.6, '#e8c05a'), t.ell(14, 51, 3.2, 3.2, '#fff8e4')));
  p.line(
    [
      [14, 51],
      [16, 49],
    ],
    '#c0392f',
  );
  p.block(22, 47, 8, 3, '#c0392f');
  p.block(24, 50, 3, 4, '#c0392f');
  p.part(t => t.rect(11, 63, 17, 12, '#33262c'));
  p.rect(12, 64, 15, 10, '#7a2a1c');
  for (const [x, h, c] of [
    [13, 5, '#ff8a3c'],
    [16, 8, '#ffb347'],
    [19, 6, '#ff8a3c'],
    [22, 8, '#ffb347'],
    [25, 4, '#ff8a3c'],
  ])
    p.rect(x, 74 - h, 2, h, c);
  for (const x of [16, 20, 23]) p.rect(x, 71, 1, 3, '#fff0a8');
  for (const x of [15, 19, 23]) p.rect(x, 63, 1, 12, '#33262c');
  p.glow(19, 70, 34, 24, '#ff9a4a', 0.42);
  /* His Majesty, in oil, a little too wide for the frame */
  frame(p, 95, 22, 32, 25, '#d8a83c', t => {
    t.rect(0, 0, 28, 21, '#5a2f40');
    t.rect(0, 14, 28, 7, '#8a3a34');
    t.part(q => {
      q.ell(17, 13, 11, 6.6, '#f0c987');
      q.ell(9, 11, 6.4, 5.6, '#f0c987');
      q.poly(
        [
          [3, 8],
          [4, 3],
          [7, 6],
        ],
        '#f0c987',
      );
      q.poly(
        [
          [11, 6],
          [14, 3],
          [15, 8],
        ],
        '#f0c987',
      );
    });
    for (const x of [15, 19, 23]) t.rect(x, 7, 2, 3, '#d39a58');
    t.rect(5, 10, 3, 1, INK);
    t.rect(11, 10, 3, 1, INK);
    t.rect(5, 11, 2, 1, '#7fc04a');
    t.rect(11, 11, 2, 1, '#7fc04a');
    t.rect(8, 14, 4, 1, INK);
    t.rect(9, 12, 1, 1, '#f08a9a');
    t.part(q => q.art(6, 1, ['y..y..y', 'yy.y.yy', 'yyryryy'], { y: '#ffd45e', r: '#e2495b' }));
  });
  p.block(104, 48, 14, 5, '#e8c05a');
  p.rect(107, 50, 8, 1, '#8a5a24');
  /* the staff lives in the wall: one door each, and somebody is looking */
  for (const [x, c, n] of [
    [93, '#c0392f', 1],
    [106, '#4a7ab0', 2],
    [119, '#5f9a4a', 3],
  ]) {
    p.part(t => (t.ell(x + 4.5, 71, 5, 5, '#c9a878'), t.rect(x, 70, 10, 10, '#c9a878')));
    p.part(t => (t.ell(x + 4.5, 71.6, 3.4, 3.4, n === 2 ? '#2a1f26' : c), t.rect(x + 1, 71, 7, 9, n === 2 ? '#2a1f26' : c)));
    for (let i = 0; i < n; i++) p.rect(x + 5 - n + i * 2, 63, 1, 2, '#fff2c8');
    if (n !== 2) {
      p.rect(x + 2, 71, 1, 8, mix(c, '#ffffff', 0.35));
      p.rect(x + 7, 75, 1, 1, '#ffd45e');
    }
  }
  p.part(t =>
    t.art(108, 71, ['p...p', 'gg.gg', 'ggggg', 'gkgkg', '.ggg.', '..p..', '.ggg.', '.ggg.'], {
      g: '#a9a3b8',
      p: '#f0a0b0',
      k: INK,
    }),
  );
  /* what is left of dinner */
  under(p, 117, 92, 14);
  p.part(t => {
    for (let j = 0; j < 7; j++) t.rect(130 - j * 2, 85 + j, 1 + j * 2 - (j > 5 ? 1 : 0), 1, j < 1 ? '#fff0a8' : '#ffd45e');
  });
  p.rect(121, 90, 2, 1, '#d99526');
  p.rect(126, 88, 2, 2, '#d99526');
  /* what was lost in the house this year */
  under(p, 36, 85, 13);
  p.part(t => t.art(37, 79, ['.rrr...', 'rwrrr..', 'rrrrr..', 'rrrrrrr', '.rrr..r'], { r: '#e2607a', w: '#ffc0cc' }));
  rug(p, 67, 62, '#8a2f42', '#e8c05a');
  dim(p, 0.42);
}

/* ---- Noodle: a bed, a clock he doesn't look at, and wires that go somewhere ---- */
const lead = (p, pts, [ink, c, light]) => {
  /* a wire that hangs through these points, with its outline */
  const l = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x0, y0] = pts[i],
      [x1, y1, sag = 0] = pts[i + 1],
      n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) + sag) * 2;
    for (let j = 0; j <= n; j++) {
      const t = j / n;
      l.push([Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t))]);
    }
  }
  for (const [x, y] of l) p.rect(x - 1, y - 1, 4, 4, ink);
  for (const [x, y] of l) p.rect(x, y, 2, 2, c);
  for (const [x, y] of l) p.rect(x, y, 1, 1, light);
};
function noodle(p) {
  shell(p, {
    wall: [
      '#b87660',
      q => {
        /* clay, in layers, as in a den */
        for (let r = 0; r < 7; r++)
          for (let x = 0; x < W; x++) {
            const y = Math.round(r * 13 + 5 + 2.4 * Math.sin(x / 13 + r * 1.9) + 1.2 * Math.sin(x / 5.5 + r));
            q.rect(x, y, 1, 1, '#a5654f');
            q.rect(x, y + 1, 1, 1, '#cd8d74');
          }
        for (let i = 0; i < 40; i++)
          q.rect(hash(i + 21) * W, hash(i + 63) * WALL, 2 + hash(i) * 4, 1, i % 2 ? '#a5654f' : '#cd8d74');
      },
    ],
    skirt: '#d8a487',
    floor: '#9c6a4c',
  });
  beam(p, '#6a4a3a');
  /* where he comes from, at night. It is quiet there */
  pane(p, 40, 13, 44, 38, '#e0cfa8', t => {
    sky(t, ['#1c2450', '#2c3a72', '#4a5492', '#7a6a9c', '#b8848c']);
    for (const [x, y] of [[4, 4], [11, 9], [17, 3], [24, 12], [36, 6], [8, 15], [30, 3]]) t.rect(x, y, 1, 1, '#fff6d8'); // prettier-ignore
    t.ell(31, 9, 4.4, 4.4, '#fff2c4');
    t.ell(29.4, 8, 3.8, 3.8, '#ffffff');
    for (let x = 0; x < 40; x++) {
      const a = Math.round(21 + 3 * Math.sin(x / 7 + 1)),
        b = Math.round(26 + 3 * Math.sin(x / 9 + 4));
      t.rect(x, a, 1, 34 - a, '#a86a58');
      t.rect(x, a, 1, 1, '#e09a70');
      t.rect(x, b, 1, 34 - b, '#d8935c');
      t.rect(x, b, 1, 1, '#ffd08a');
    }
    t.rect(9, 23, 2, 6, '#3f6a58');
    t.rect(7, 25, 2, 1, '#3f6a58');
    t.rect(7, 23, 1, 2, '#3f6a58');
    t.rect(11, 26, 2, 1, '#3f6a58');
    t.rect(12, 24, 1, 2, '#3f6a58');
  });
  /* the harp. Forty-seven strings, and there is room for nine */
  under(p, 7, 83, 27);
  p.part(t => {
    const [a, b, c] = tones('#e0a63a');
    for (let j = 0; j < 46; j++) (t.rect(9 + j * 0.03, 36 + j, 3, 1, b), t.rect(9 + j * 0.03, 36 + j, 1, 1, c));
    for (let j = 0; j < 40; j++) {
      const x = 32 - j * 0.42 + Math.sin((j / 40) * Math.PI) * 3;
      t.rect(x, 42 + j, 4, 1, b);
      t.rect(x + 3, 42 + j, 1, 1, a);
    }
    for (let i = 0; i < 27; i++) {
      const y = 34 + Math.sin((i / 26) * Math.PI * 1.4) * 5 + i * 0.32;
      t.rect(8 + i, y, 1, 4, b);
      t.rect(8 + i, y, 1, 1, c);
    }
    t.rect(8, 79, 18, 4, b);
    t.rect(8, 79, 18, 1, c);
    t.rect(8, 82, 18, 1, a);
    t.ell(10, 34, 3, 3, c);
  });
  for (let i = 0; i < 7; i++) {
    const x = 14 + i * 2.6,
      top = Math.round(41 + Math.sin(((x - 8) / 26) * Math.PI * 1.4) * 5 + (x - 8) * 0.32) - 3,
      low = Math.round(78 - i * 5.2);
    p.rect(x, top, 1, low - top, i % 3 === 0 ? '#ff8f8f' : '#f4ecd0');
  }
  /* a shelf with what he brought along */
  p.wood(93, 34, 36, 3, '#a87148');
  p.rect(97, 37, 2, 3, INK);
  p.rect(123, 37, 2, 3, INK);
  p.part(t => {
    for (let j = 0; j < 8; j++) t.rect(96 + j * 0.25, 26 + j, 10 - j * 0.5, 1, '#e0574f');
    t.rect(96, 26, 10, 1, '#ff8a7c');
    t.ell(101, 26, 4, 2.4, '#ffd98a');
  });
  p.part(t => {
    t.rect(109, 28, 8, 6, '#8b62e0');
    t.rect(109, 28, 8, 1, '#c9b2ff');
    t.rect(117, 30, 2, 1, '#e0a63a');
    t.rect(119, 28, 1, 3, '#e0a63a');
    t.rect(112, 25, 2, 3, '#ffd45e');
  });
  p.part(t => {
    t.art(122, 28, ['.gg...', '.gggg.', 'gggg..', 'gggggg', 'ggggg.', '.g.gg.'], { g: '#5cc0a8' });
  });
  /* the bed. It is made whenever he is in it */
  under(p, 78, 85, 54);
  p.wood(125, 50, 6, 34, '#7a4a34');
  p.wood(79, 64, 5, 20, '#7a4a34');
  p.wood(82, 76, 45, 6, '#8f5a3c');
  p.part(t => {
    t.rect(84, 69, 42, 8, '#f4ead6');
    t.rect(84, 69, 42, 1, '#ffffff');
    t.rect(84, 76, 42, 1, '#cdbfa4');
  });
  p.part(t => {
    t.ell(116, 64, 9, 6, '#ffffff');
    t.rect(110, 67, 14, 3, '#d8d4e6');
  });
  p.part(t => {
    const SQUARES = ['#5b8cff', '#ff9fb6', '#ffd45e', '#6fd0b8', '#a07cf4', '#ff9a5c'];
    for (let x = 81; x < 112; x++) {
      const top = Math.round(63 - 4 * Math.sin(((x - 81) / 31) * Math.PI)),
        low = 79 + Math.round(Math.sin(x / 3.2));
      for (let y = top; y < low; y++) {
        const i = Math.floor((x - 81) / 8),
          r = Math.floor((y - 56) / 7),
          c = SQUARES[(i + r * 2 + 6) % 6];
        t.put(x, y, y === top ? mix(c, '#ffffff', 0.55) : (x - 81) % 8 === 0 || (y - 56) % 7 === 0 ? mix(c, '#17131c', 0.32) : c);
      }
    }
  });
  /* the clock, turned to the wall. It still knows */
  p.part(t => {
    t.ell(92, 53, 5, 5, '#e0574f');
    t.ell(92, 53, 3.6, 3.6, '#b83c44');
    t.rect(87, 47, 3, 2, '#ffd45e');
    t.rect(94, 47, 3, 2, '#ffd45e');
  });
  /* wires: out of the wall, over the floor, and into nothing much */
  p.block(45, 62, 11, 9, '#f0ead8');
  for (const x of [47, 51]) p.rect(x, 65, 2, 3, INK);
  lead(p, [[48, 68], [44, 84, 3], [30, 88, 2], [20, 92, 3]], ['#2a1a4a', '#8b62e0', '#c9b2ff']); // prettier-ignore
  lead(p, [[52, 68], [60, 86, 4], [84, 90, 3], [104, 91, -2]], ['#0f3a3a', '#3fa7a0', '#9be8dc']); // prettier-ignore
  p.block(14, 89, 8, 7, '#8b62e0');
  p.block(104, 88, 8, 7, '#3fa7a0');
  /* a string of small lights, for reading. He has never got past page two */
  for (let x = 6; x < W - 4; x++) {
    const y = Math.round(7 + 4 * Math.abs(Math.sin((x - 6) / 14)));
    p.rect(x, y, 1, 1, '#2a2c4a');
    if ((x - 6) % 11 === 5) {
      p.rect(x - 1, y + 1, 3, 3, ['#ffe08a', '#ffb0c8', '#a8ecd8'][Math.floor(x / 11) % 3]);
      p.glow(x, y + 3, 10, 10, '#ffe2a0', 0.3);
    }
  }
  dim(p, 0.4);
}

export const ROOMS = { cobble, rollo, bruno, gus, moby, brick, nimbo, nook, dunk, mop, lump, noodle };
export function room(id) {
  const p = new Picture(W, H);
  ROOMS[id](p);
  return p;
}

/* ---- in the cellar: a workshop, with somebody half finished on the easel ---- */
export function workshop() {
  const p = new Picture(W, H);
  shell(p, {
    wall: [
      '#5d4a48',
      q => {
        for (let r = 0; r < 9; r++)
          for (let i = -1; i < 9; i++) {
            const wide = 13 + Math.round(hash(r * 5 + i) * 5),
              x = i * 17 + (r % 2) * 8,
              c = mix('#66514e', '#7a6460', hash(r * 13 + i * 5));
            q.rect(x, r * 9, 17, 9, '#3f3034');
            q.rect(x, r * 9, wide, 8, c);
            q.rect(x + 1, r * 9, wide - 2, 1, mix(c, '#ffe0c0', 0.25));
            q.rect(x, r * 9 + 7, wide, 1, mix(c, INK, 0.25));
          }
      },
    ],
    skirt: '#4a3a3a',
    floor: '#8a6a50',
  });
  beam(p, '#6b4630');
  /* tools on a board */
  p.wood(7, 17, 40, 24, '#a87b4c', 8);
  for (const [x, c, w] of [
    [12, '#d6453d', 3],
    [19, '#5b9dff', 2],
    [26, '#7fd858', 3],
    [33, '#ffd45e', 2],
  ]) {
    p.part(
      t => (
        t.rect(x, 26, w, 10, '#e2c69a'),
        t.rect(x, 26, 1, 10, '#fff0cf'),
        t.rect(x, 21, w, 5, '#b8c2cc'),
        t.rect(x, 19, w, 3, c)
      ),
    );
  }
  p.part(
    t => (
      t.line(
        [
          [39, 21],
          [39, 35],
          [44, 35],
          [39, 21],
        ],
        '#ffd45e',
      ),
      t.line(
        [
          [40, 26],
          [40, 34],
        ],
        '#ffd45e',
      )
    ),
  );
  /* pots of paint */
  board(p, 7, 52, 40, '#7a5236');
  ['#7fd858', '#ff8fb0', '#5b9dff', '#ffc04d', '#d79aff'].forEach((c, i) => {
    p.block(9 + i * 8, 45, 5, 7, '#b8c2cc');
    p.rect(9 + i * 8, 47, 5, 3, c);
    p.rect(9 + i * 8, 44, 5, 1, c);
    if (i % 2) p.rect(10 + i * 8, 48, 1, 4, c);
  });
  /* the desk with the plans */
  under(p, 5, 82, 46);
  p.wood(8, 66, 4, 16, '#8a5c38');
  p.wood(43, 66, 4, 16, '#8a5c38');
  p.wood(4, 62, 47, 4, '#b07a4a');
  p.part(t => (t.rect(10, 60, 20, 2, '#fff6dc'), t.rect(32, 57, 3, 5, '#5b9dff'), t.rect(36, 59, 8, 3, '#e8586a')));
  /* the easel */
  under(p, 84, 84, 44);
  p.part(
    t => (
      t.line(
        [
          [94, 28],
          [86, 84],
        ],
        '#a8713f',
      ),
      t.line(
        [
          [95, 28],
          [87, 84],
        ],
        '#8a5630',
      ),
      t.line(
        [
          [119, 28],
          [127, 84],
        ],
        '#a8713f',
      ),
      t.line(
        [
          [118, 28],
          [126, 84],
        ],
        '#8a5630',
      ),
      t.rect(105, 14, 3, 12, '#a8713f')
    ),
  );
  p.block(84, 20, 45, 44, '#fbf4e2');
  for (let i = 1; i < 9; i++) (p.rect(84 + i * 5, 21, 1, 42, '#e2d6bc'), p.rect(85, 20 + i * 5, 43, 1, '#e2d6bc'));
  const art = ['..kkkk..', '.krrrrk.', 'krwrrwrk', 'krrrrrrk', '.kkkkkk.', '..kcck..', '..k..k..'],
    pal = { k: '#3a2630', r: '#e8586a', w: '#ffffff', c: '#ffe2c0' };
  art.forEach((r, j) =>
    [...r].forEach((k, i) => pal[k] && (j < 5 || i < 4) && p.rect(85 + i * 5 + (i ? 0 : 0), 26 + j * 5, 4, 4, pal[k])),
  );
  p.wood(80, 64, 53, 4, '#8a5c38');
  p.part(t => (t.rect(90, 61, 9, 2, '#e2c69a'), t.rect(99, 61, 3, 2, '#e8586a')));
  lamp(p, 66, 12, '#c0563a');
  dim(p, 0.5);
  return p;
}
