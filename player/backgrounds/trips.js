/* Where any of them can go for a while. */
import {
  B,
  HIGH,
  T,
  INK,
  L,
  R,
  across,
  along,
  bump,
  crown,
  disc,
  full,
  high,
  hash,
  mix,
  mod,
  puff,
  rough,
  shadow,
  sheet,
  sky,
  stars,
  stone,
  th,
  tones,
} from './brushes.js';
/* ---- a roof in the city, at night ---- */
export function city(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#12123a', '#1a1a4c', '#28245f', '#3d2f74', '#5b3a84', '#83488c', '#b45c8e', '#e07c88'], 84);
  stars(p, 40, 36, ['#ffffff', '#a8a4e6', '#6a66b0'], 12);
  p.ell(120, 34, 8.3, 8.3, '#fff0c0');
  disc(p, 119, 33, 6, '#fffbe2');
  p.rect(121, 36, 2, 2, '#ecd49a');
  p.rect(116, 31, 2, 1, '#ecd49a');
  const row = (seed, base, lo, hi, w0, c, lit, n) => {
    let x = -4,
      i = 0;
    while (x > L) x -= Math.round(w0 * (0.7 + hash(--i * 3 + seed) * 0.8));
    while (x < R) {
      const w = Math.round(w0 * (0.7 + hash(i * 3 + seed) * 0.8)),
        h = Math.round(lo + hash(i * 5 + seed) * (hi - lo)),
        top = base - h;
      p.rect(x, top, w, h, c);
      p.rect(x, top, w, 1, mix(c, '#ff9ab0', 0.3));
      p.rect(x + w - 1, top, 1, h, mix(c, INK, 0.35));
      p.rect(x, top, 1, h, mix(c, '#c0a0ff', 0.18));
      const k = hash(i * 11 + seed);
      if (k > 0.72) {
        p.rect(x + w / 2, top - 9, 1, 9, c);
        p.put(x + w / 2, top - 10, '#ff5a6e');
      } else if (k > 0.45) p.rect(x + 2, top - 3, w - 6, 3, c);
      else if (k > 0.25) for (let j = 0; j < 4; j++) p.rect(x + j * 2, top - 1 - j * 2, w - j * 4, 2, c);
      for (let y = top + 3; y < base; y += n)
        for (let q = x + 2; q < x + w - 2; q += 3) {
          const v = hash(q * 1.3 + y * 7.7 + seed);
          if (v > 0.55) p.rect(q, y, n > 4 ? 2 : 1, n > 4 ? 3 : 2, v > 0.93 ? '#7fe0ff' : v > 0.7 ? lit : mix(lit, c, 0.55));
        }
      x += w;
      i++;
    }
  };
  row(4, 84, 22, 50, 12, '#4b3878', '#d890a8', 4);
  row(17, 86, 12, 40, 17, '#33285e', '#ffc877', 5);
  row(29, 90, 6, 24, 22, '#221c46', '#ffd98a', 6);
  /* the roof: a low wall, then slabs */
  full(p, 79, 8, '#7a5468');
  for (let r = 0; r < 2; r++)
    for (let x = (r % 2) * 6 - Math.ceil(more / 12) * 12; x < R; x += 12) p.rect(x, 80 + r * 4, 1, 3, '#4f3450');
  full(p, 83, 1, '#4f3450');
  full(p, 87, 1, INK);
  full(p, 75, 4, '#a98a98');
  full(p, 75, 1, '#dcbcc0');
  full(p, 78, 1, '#6d5268');
  full(p, 74, 1, INK);
  full(p, 79, 1, '#4a304a');
  for (let y = 88; y < B; y++)
    for (let x = L; x < R; x++) {
      const r = y < 94 ? 0 : 1,
        f = mod(x + r * 9 + 200 + Math.round((x - 97) * (HIGH - y) * 0.004), 19);
      p.put(
        x,
        y,
        f === 0 || y === 94 ? '#342a4a' : f === 1 || y === 95 ? '#6e5f84' : hash(x * 3 + y * 17) > 0.94 ? '#4a3e60' : '#56496f',
      );
    }
  /* water tower */
  const tx = 32;
  for (const x of [tx - 9, tx - 1, tx + 8]) p.block(x, 60, 2, 26, '#5a3f50');
  p.line(
    [
      [tx - 8, 78],
      [tx + 8, 63],
    ],
    '#3a2838',
  );
  p.line(
    [
      [tx - 8, 63],
      [tx + 8, 78],
    ],
    '#3a2838',
  );
  p.wood(tx - 13, 58, 26, 3, '#7a5040');
  p.part(t => {
    for (let x = -11; x < 12; x++) {
      const v = x / 11;
      t.rect(tx + x, 38, 1, 20, x % 4 === 0 ? '#6b4034' : v < -0.5 ? '#c08458' : v < 0.3 ? '#a56a48' : '#7c4c3c');
    }
    for (const y of [42, 51]) {
      t.rect(tx - 11, y, 23, 1, '#4a3040');
      t.rect(tx - 11, y - 1, 23, 1, '#d8a070');
    }
    for (let j = 0; j < 8; j++) t.rect(tx - 2 - j * 1.5, 30 + j, 5 + j * 3, 1, j < 2 ? '#8a80a8' : j % 3 ? '#5c5480' : '#75709c');
  });
  /* neon noodles */
  const nx = 146;
  p.block(nx + 3, 66, 2, 20, '#4a4460');
  p.block(nx + 33, 66, 2, 20, '#4a4460');
  p.block(nx, 41, 38, 26, '#241d40');
  const bowl = [
    '....p...p...p.....',
    '...p...p...p......',
    '....p...p...p.....',
    '..................',
    'cccccccccccccccccc',
    '.cyyyyyyyyyyyyyyc.',
    '.c..............c.',
    '..c............c..',
    '...c..........c...',
    '....cccccccccc....',
    '.....c......c.....',
    '.....cccccccc.....',
  ];
  p.art(nx + 10, 47, bowl, { p: '#ff7ab8', c: '#6af0ff', y: '#ffe27a' });
  p.rect(nx + 2, 43, 34, 1, '#ff5aa0');
  p.rect(nx + 2, 64, 34, 1, '#ff5aa0');
  p.rect(nx + 2, 43, 1, 22, '#ff5aa0');
  p.rect(nx + 35, 43, 1, 22, '#ff5aa0');
  p.glow(nx + 19, 54, 46, 40, '#ff5aa8', 0.6);
  /* string of lights */
  let last;
  for (let x = 45; x <= 146; x++) {
    const u = (x - 45) / 101,
      y = 46 + Math.sin(u * Math.PI) * 15;
    if (last) p.line([last, [x, y]], '#17131c');
    last = [x, y];
  }
  for (let i = 1; i < 12; i++) {
    const u = i / 12,
      x = 45 + u * 101,
      y = 48 + Math.sin(u * Math.PI) * 15,
      c = ['#ffd45e', '#ff8a6a', '#8af0c0', '#ffd45e', '#7fc8ff'][i % 5];
    p.rect(x, y, 2, 3, c);
    p.put(x, y, '#ffffff');
    p.glow(x, y + 1, 6, 6, c, 0.55);
  }
  /* flower box and a fan */
  shadow(p, 60, 96, 30);
  p.wood(46, 88, 26, 8, '#8a5840');
  crown(p, 53, 84, 5, '#3f8a62', 3);
  crown(p, 65, 84, 5, '#3f8a62', 8);
  for (const [x, y, c] of [
    [50, 81, '#ff8fb0'],
    [55, 84, '#ffe27a'],
    [58, 80, '#ffffff'],
    [63, 83, '#ff8fb0'],
    [68, 81, '#ffe27a'],
  ]) {
    p.rect(x - 1, y, 3, 1, c);
    p.rect(x, y - 1, 1, 3, c);
    p.put(x, y, '#c8742f');
  }
  shadow(p, 134, 98, 24);
  p.block(123, 82, 22, 16, '#8f8ab0');
  p.part(t => t.ell(131, 90, 6, 6, '#3a3558'));
  for (const [a, b] of [
    [-3, -2],
    [2, -3],
    [3, 2],
    [-2, 3],
  ])
    p.rect(131 + a - 1, 90 + b - 1, 3, 2, '#6f6a98');
  p.rect(140, 85, 3, 1, '#4a4568');
  p.rect(140, 87, 3, 1, '#4a4568');
  p.rect(140, 89, 3, 1, '#4a4568');
  return p;
}

/* ---- the beach at noon ---- */
export function beach(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#3f9ee8', '#56b0f0', '#74c2f5', '#98d5f8', '#bfe7fa', '#def4f8'], 60);
  disc(p, 150, 30, 7, '#fff2a8');
  disc(p, 149, 29, 5, '#fffbe0');
  const cl = ['#ffffff', '#ffffff', '#dff0fb', '#b9dcf2'];
  high(p, cl);
  puff(
    p,
    [
      [96, 32, 6],
      [105, 28, 8],
      [115, 31, 7],
      [87, 35, 4],
      [124, 34, 4],
    ],
    cl,
    37,
  );
  puff(
    p,
    [
      [172, 45, 4],
      [179, 42, 6],
      [187, 45, 5],
    ],
    cl,
    48,
  );
  puff(
    p,
    [
      [60, 47, 3],
      [66, 45, 4],
      [73, 47, 3],
    ],
    cl,
    49,
  );
  /* an island */
  for (let x = 98; x < 146; x++) {
    const y = 60 - Math.max(0, Math.sin(((x - 98) / 48) * Math.PI)) ** 0.8 * (9 + rough(x, 2, 9) * 7);
    for (let j = Math.round(y); j < 60; j++) p.put(x, j, j > 57 ? '#f0dca0' : th(x, j) < (x - 98) / 60 ? '#5cb87a' : '#3f9a72');
  }
  /* sea in bands, foam at the edge */
  for (let y = 60; y < 86; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 60) / 24 + (th(x, y) - 0.5) * 0.12,
        l = hash(Math.floor((x + y * 9) / 7) + y * 19);
      p.put(
        x,
        y,
        y === 60
          ? '#1f74b8'
          : l > 0.86
            ? v > 0.55
              ? '#c4f6ee'
              : '#7fd0ee'
            : v < 0.2
              ? '#2784c8'
              : v < 0.45
                ? '#2fa0d4'
                : v < 0.7
                  ? '#45bfd6'
                  : '#74dcd4',
      );
    }
  /* a sailing boat */
  p.ox += 36;
  p.part(t => {
    t.poly(
      [
        [75, 62],
        [90, 62],
        [87, 66],
        [78, 66],
      ],
      '#e8553f',
    );
    t.rect(82, 44, 1, 18, '#7a4a34');
    for (let j = 0; j < 15; j++) {
      t.rect(84, 45 + j, 1 + j * 0.6, 1, '#ffffff');
      if (j > 3) t.rect(81 - j * 0.42, 45 + j, j * 0.42, 1, '#ffd9b8');
    }
  });
  p.rect(76, 62, 14, 1, '#ffd0a8');
  p.rect(74, 67, 18, 1, '#e8fbff');
  p.ox -= 36;
  const shore = x => 81 + Math.sin(x / 21) * 2 + rough(x, 4, 13) * 3;
  for (let x = L; x < R; x++) {
    const s = Math.round(shore(x));
    p.rect(x, s - 2, 1, 1, '#d8fbf4');
    p.rect(x, s - 1, 1, 2, '#ffffff');
    p.rect(x, s + 1, 1, 3, '#d3a868');
    for (let y = s + 4; y < B; y++) {
      const v = (y - s) / 22 + (th(x, y) - 0.5) * 0.2;
      p.put(x, y, v < 0.42 ? '#ecc684' : v < 0.8 ? '#f6d898' : '#fbe3aa');
      if (hash(x * 5.1 + y * 3.7) > 0.965) p.put(x, y, '#d9ae6c');
    }
  }
  for (let i = 0; i < across(14); i++) {
    const x = along(hash(i + 60)),
      y = 92 + hash(i + 66) * 11,
      w = 6 + hash(i) * 10;
    p.rect(x, y, w, 1, '#e2bb78');
    p.rect(x + 1, y + 1, w - 2, 1, '#fff0c0');
  }
  /* palm */
  const trunk = j => 22 + 13 * (j / 56) ** 1.7;
  shadow(p, 22, 95, 26);
  p.part(t => {
    for (let j = 0; j < 58; j++) {
      const x = trunk(j),
        h = 3.4 - j * 0.026;
      for (let i = -h; i <= h; i++)
        t.put(x + i, 95 - j, j % 5 === 0 ? '#6e4630' : i < -h * 0.3 ? '#d8a468' : i < h * 0.5 ? '#b07c4a' : '#855637');
    }
  });
  const px = trunk(57),
    py = 38,
    leaf = (dx, dy, bend, c) =>
      p.part(t => {
        const [a, b, d, e] = tones(c);
        for (let k = 0; k <= 34; k++) {
          const u = k / 34,
            x = px + dx * u,
            y = py + dy * u + bend * u * u,
            h = Math.sin(Math.min(1, u * 1.05) * Math.PI) ** 0.7 * 5;
          t.rect(x, y - h * 0.35, 1, h * 0.35 + 1, d);
          t.rect(x, y + 1, 1, h * (k % 3 === 2 ? 0.35 : 0.9), k % 3 ? b : a);
          t.put(x, y, e);
        }
      }, '#1d4038');
  leaf(-30, -7, 24, '#3f9a58');
  leaf(31, -8, 26, '#3f9a58');
  leaf(-22, -14, 14, '#54b464');
  leaf(24, -15, 15, '#54b464');
  leaf(-15, 4, 20, '#358a50');
  leaf(17, 3, 22, '#4aa860');
  for (const [x, y] of [
    [-3, 3],
    [3, 4],
    [0, 6],
  ])
    p.part(t => {
      t.ell(px + x, py + y, 2.6, 2.6, '#8a5634');
      t.put(px + x - 1, py + y - 1, '#d8a070');
    });
  /* parasol with a towel */
  shadow(p, 160, 98, 44);
  p.part(t => {
    t.poly(
      [
        [136, 95],
        [172, 95],
        [178, 101],
        [138, 101],
      ],
      '#4fb0d8',
    );
    for (let i = 0; i < 5; i++)
      t.poly(
        [
          [139 + i * 7, 95],
          [142 + i * 7, 95],
          [145 + i * 7.4, 101],
          [142 + i * 7.4, 101],
        ],
        '#ffffff',
      );
  }, '#1c4a68');
  p.block(163, 58, 2, 38, '#f4ead8');
  p.part(t => {
    for (let j = 0; j < 17; j++) {
      const h = 27 * Math.sqrt(1 - (1 - (j + 1) / 17) ** 2);
      for (let i = -h; i <= h; i++) {
        const k = Math.floor((i / h + 1) * 3.5);
        t.put(
          164 + i,
          49 + j,
          k % 2 ? (i > h * 0.5 ? '#ecdcc8' : '#fffaf0') : i > h * 0.5 ? '#c8382f' : i < -h * 0.55 ? '#ff8a6a' : '#ec5342',
        );
      }
    }
    for (let i = -27; i < 27; i += 8) t.rect(164 + i, 66, 7, 2, '#d8453a');
  });
  p.block(163, 45, 3, 3, '#ffd45e');
  /* sandcastle */
  shadow(p, 57, 97, 30);
  const S = '#e2b468';
  p.block(45, 88, 24, 9, S);
  for (const x of [43, 65]) {
    p.block(x, 81, 7, 16, S);
    for (let i = 0; i < 3; i++) p.rect(x + i * 3, 79, 1, 2, INK);
    p.rect(x, 80, 2, 1, tones(S)[3]);
    p.rect(x + 5, 80, 2, 1, S);
  }
  p.block(53, 77, 9, 12, S);
  p.part(t => t.rect(55, 91, 5, 6, '#8a5c34'));
  p.rect(57, 80, 2, 3, '#8a5c34');
  p.rect(57, 66, 1, 10, INK);
  p.part(t =>
    t.poly(
      [
        [58, 66],
        [65, 68],
        [58, 71],
      ],
      '#ff6a5a',
    ),
  );
  for (const x of [49, 63]) p.put(x, 92, '#ff9ab8');
  p.part(
    t => t.art(119, 96, ['...r...', '...r...', 'rrryrrr', '.ryyyr.', '..rrr..', '.rr.rr.'], { r: '#ff7a5a', y: '#ffb48a' }),
    '#8a3a34',
  );
  return p;
}

/* ---- on the moon ---- */
export function moon(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#07071c', '#0a0a26', '#0f0e31', '#16143e'], 84);
  stars(p, 130, 80, ['#ffffff', '#a8b0ee', '#565aa0'], 20);
  for (let i = 0; i < across(420); i++) {
    const x = along(hash(i + 5)),
      y = 60 - x * 0.24 + (hash(i + 9) + hash(i + 29) - 1) * 26;
    if (y < 80) p.put(x, y, i % 5 ? '#2b2560' : '#5a4a9a');
  }
  /* the earth */
  const ex = 66,
    ey = 43,
    er = 18;
  p.ell(ex, ey, er + 5, er + 5, '#3f78e022');
  p.ell(ex, ey, er + 2, er + 2, '#5fa0ff40');
  for (let y = -er; y <= er; y++)
    for (let x = -er; x <= er; x++)
      if (x * x + y * y <= er * er + 6) {
        const n = rough(x + 40 + y * 0.5, 4, 13) + rough(y + 60 - x * 0.35, 8, 11),
          cl = rough(x * 0.8 + 90 + y * 1.5, 14, 9) + rough(y * 2.3 + 50, 6, 7),
          v = (x * 0.75 - y * 0.6) / er + (th(ex + x, ey + y) - 0.5) * 0.14;
        let c = n > 1.08 ? (n > 1.25 ? '#c8b070' : '#5db36a') : '#2f7fd8';
        if (cl > 1.2 || Math.abs(y) > er - 3) c = '#ffffff';
        p.put(
          ex + x,
          ey + y,
          v < -0.62 ? mix(c, '#0a0a30', 0.78) : v < -0.25 ? mix(c, '#0a0a40', 0.45) : v > 0.62 ? mix(c, '#d8f4ff', 0.35) : c,
        );
      }
  /* hills and ground */
  const hill = (base, up, seed, long, c) => {
    for (let x = L; x < R; x++) {
      const y0 = Math.round(base - rough(x, seed, long) * up),
        s = rough(x + 1, seed, long) - rough(x - 1, seed, long);
      for (let y = y0; y < B; y++)
        p.put(x, y, y === y0 ? mix(c, '#ffffff', 0.45) : y - y0 < 3 + rough(x, 2, 7) * 9 ? mix(c, '#ffffff', 0.16) : c);
    }
  };
  hill(82, 24, 5, 44, '#5a5a86');
  hill(88, 13, 11, 34, '#7c7ca6');
  for (let y = 86; y < B; y++)
    for (let x = L; x < R; x++) {
      const v = (y - 86) / 18 + (th(x, y) - 0.5) * 0.16 + (rough(x, 6, 40) - 0.5) * 0.3;
      if (y > 86 + rough(x, 9, 20) * 3) p.put(x, y, v < 0.32 ? '#c2c2de' : v < 0.72 ? '#adadcd' : '#9797bc');
      if (y > 90 && hash(x * 2.3 + y * 11) > 0.975) p.put(x, y, '#8080a8');
    }
  const crater = (x, y, w, h) => {
    p.ell(x, y, w, h, '#dedef0');
    p.ell(x, y - 0.6, w - 1.4, h - 0.8, '#74749e');
    p.ell(x + 1, y + 0.7, w - 3, h - 1.3, '#9090b6');
  };
  crater(74, 98, 11, 3);
  crater(132, 93, 7, 2);
  crater(20, 97, 10, 3);
  crater(116, 101, 6, 1.6);
  crater(182, 101, 9, 2.4);
  /* the lander */
  const x = 154;
  shadow(p, x, 96, 42);
  for (const s of [-1, 1]) {
    p.line(
      [
        [x + s * 9, 77],
        [x + s * 18, 94],
      ],
      '#e8b64a',
    );
    p.line(
      [
        [x + s * 9 + 1, 77],
        [x + s * 18 + 1, 94],
      ],
      '#8a5a24',
    );
    p.line(
      [
        [x + s * 8, 85],
        [x + s * 15, 88],
      ],
      '#8a5a24',
    );
    p.block(x + s * 18 - 3, 94, 7, 2, '#c8c8de');
  }
  p.block(x - 13, 74, 27, 11, '#e8b23e');
  for (let i = 0; i < 27; i++)
    for (let j = 1; j < 10; j++) if (hash(i * 3 + j * 9) > 0.72) p.put(x - 13 + i, 74 + j, i % 2 ? '#fff0a0' : '#b87a24');
  p.block(x - 4, 85, 9, 4, '#5a5a78');
  p.block(x - 1, 75, 3, 19, '#c8c8de');
  for (let y = 77; y < 94; y += 3) p.rect(x - 1, y, 3, 1, '#5a5a78');
  p.part(t => {
    t.poly(
      [
        [x - 9, 73],
        [x - 12, 65],
        [x - 8, 56],
        [x + 8, 56],
        [x + 12, 65],
        [x + 9, 73],
      ],
      '#d4d4e8',
    );
    t.poly(
      [
        [x - 9, 73],
        [x - 12, 65],
        [x - 8, 56],
        [x - 4, 56],
        [x - 6, 73],
      ],
      '#f6f6ff',
    );
    t.poly(
      [
        [x + 9, 73],
        [x + 12, 65],
        [x + 8, 56],
        [x + 6, 56],
        [x + 6, 73],
      ],
      '#9a9abc',
    );
  });
  p.part(t => t.ell(x, 64, 5, 5, '#ffd45e'));
  p.ell(x, 64, 3.4, 3.4, '#4a9ad8');
  p.rect(x - 2, 62, 2, 2, '#d8f4ff');
  p.rect(x + 5, 45, 1, 11, '#c8c8de');
  disc(p, x + 5, 44, 1, '#ff5a6e');
  p.rect(x - 6, 53, 1, 3, '#c8c8de');
  p.part(t => {
    t.rect(x - 10, 49, 9, 1, '#9a9abc');
    t.rect(x - 10, 50, 9, 1, '#f0f0ff');
    t.rect(x - 8, 51, 5, 1, '#c8c8de');
  });
  p.glow(x + 5, 44, 12, 12, '#ff5a6e', 0.8);
  /* flag with a paw */
  p.ox -= 23;
  shadow(p, 44, 97, 10);
  p.block(43, 66, 1, 31, '#e8e8f6');
  p.part(t => {
    for (let i = 0; i < 22; i++) {
      const y = 66 + Math.round(Math.sin(i / 3.4));
      t.rect(45 + i, y, 1, 14, i % 7 === 5 ? '#c8443c' : '#ec5f4e');
    }
  });
  p.art(51, 69, ['..w..w..', '..w..w..', 'w......w', 'w.wwww.w', '..wwww..', '..wwww..'], { w: '#ffffff' });
  p.ox += 23;
  for (let i = 0; i < 6; i++) {
    p.rect(80 + i * 8, 96 + (i % 2) * 2 + i * 0.4, 3, 1, '#7a7aa4');
  }
  return p;
}

/* ---- the sea floor ---- */
export function seafloor(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#5fd0e0', '#45b8d8', '#339dcc', '#2a82bc', '#256aa8', '#205694', '#1c4680'], 92, T);
  /* light from above */
  for (let y = T; y < 86; y++)
    for (const [x, w] of [
      [24, 6],
      [62, 10],
      [104, 5],
      [138, 12],
      [184, 7],
    ])
      for (let i = 0; i < w + Math.max(0, y) * 0.08; i++)
        p.put(x + i - y * 0.22, y, y < 36 ? '#d8fff440' : y < 62 ? '#d8fff42a' : '#d8fff414');
  /* rocks far away */
  const reef = (seed, base, up, long, c) => {
    for (let x = L; x < R; x++) {
      const top = Math.round(base - rough(x, seed, long) * up);
      for (let y = top; y < B; y++) p.put(x, y, y === top ? mix(c, '#9fe8f0', 0.3) : c);
    }
  };
  reef(5, 84, 34, 24, '#24629e');
  reef(12, 90, 26, 17, '#1f528c');
  /* sand in ripples */
  for (let x = L; x < R; x++) {
    const top = Math.round(87 + rough(x, 8, 26) * 4);
    for (let y = top; y < B; y++) {
      const w = Math.sin(x / 7 + (y - top) * 1.7 + rough(x, 3, 20) * 5),
        v = (y - top) / 17;
      p.put(x, y, y === top ? '#f4ecc0' : w > 0.72 ? '#ecdca8' : w < -0.8 ? '#a89c88' : v < 0.4 ? '#d2c498' : '#c0b48e');
      if (hash(x * 4.1 + y * 5.3) > 0.985) p.put(x, y, '#fff8dc');
    }
  }
  /* a ship that did not make it */
  p.part(t => {
    for (let i = 0; i < 52; i++) {
      const x = 142 + i,
        top = 66 - i * 0.12 - Math.max(0, 9 - i) * 0.9,
        end = 94 - Math.max(0, 14 - i) * 1.5;
      for (let y = Math.round(top); y < end; y++) {
        const j = Math.floor((y - top) / 4),
          f = (y - top) % 4 < 1;
        if (i > 21 && i < 33 && y > 75 && y < 86 && hash(i * 0.5 + Math.floor(y / 3)) > 0.12) t.put(x, y, '#1a2c48');
        else
          t.put(
            x,
            y,
            y - top < 1.5 ? '#c8a878' : f ? '#4c4a54' : hash(j * 7 + Math.floor((i + j * 5) / 13)) > 0.5 ? '#86705e' : '#756458',
          );
      }
    }
    t.rect(168, 40, 3, 22, '#86705e');
    t.rect(168, 40, 1, 22, '#b09878');
    t.rect(159, 48, 21, 2, '#86705e');
  });
  for (const x of [150, 184]) p.part(t => t.ell(x, 74, 2.4, 2.4, '#e8c46a'));
  for (const x of [150, 184]) p.ell(x, 74, 1, 1, '#1a2c48');
  p.poly(
    [
      [161, 51],
      [167, 51],
      [167, 60],
      [164, 57],
      [162, 61],
    ],
    '#b8ccd4',
  );
  /* the chest */
  shadow(p, 158, 100, 30);
  p.part(t => {
    t.rect(147, 82, 21, 7, '#8a5434');
    t.rect(147, 82, 21, 1, '#c88a54');
    t.rect(148, 83, 19, 5, '#3a2430');
    for (const x of [147, 157, 167]) t.rect(x, 82, 1, 7, '#e8c46a');
  });
  p.part(t => {
    for (let i = 0; i < 17; i++)
      for (let j = 0; j < 3 + Math.sin((i / 16) * Math.PI) * 3; j++)
        t.put(149 + i, 91 - j, hash(i * 3 + j * 5) > 0.6 ? '#fff0a8' : hash(i + j * 7) > 0.4 ? '#ffc93c' : '#d8922a');
  });
  p.wood(147, 91, 21, 9, '#a5683f', 4);
  for (const x of [148, 166]) p.rect(x, 91, 2, 9, '#e8c46a');
  p.block(156, 92, 3, 4, '#ffe27a');
  p.put(157, 94, INK);
  /* corals */
  const coral = (x, y, h, c, seed) => {
    const [a, b, d] = tones(c),
      grow = (t, x0, y0, long, lean, w) => {
        for (let j = 0; j < long; j++) {
          const m = x0 + lean * j;
          t.rect(m - w / 2, y0 - j, w, 1, b);
          t.rect(m - w / 2, y0 - j, 1, 1, d);
          if (w > 2) t.rect(m + w / 2 - 1, y0 - j, 1, 1, a);
        }
        t.rect(x0 + lean * long - w / 2, y0 - long, w, 1, d);
      };
    p.part(t => {
      grow(t, x, y, h, 0, 4);
      grow(t, x - 2, y - h * 0.3, h * 0.45, -0.7, 3);
      grow(t, x + 2, y - h * 0.45, h * 0.4, 0.75, 3);
      grow(t, x - 2 - h * 0.3, y - h * 0.72, h * 0.3, -0.05, 3);
      grow(t, x + 2 + h * 0.29, y - h * 0.82, h * 0.22 + (seed % 3), 0.05, 3);
    });
  };
  shadow(p, 26, 98, 46);
  coral(16, 97, 32, '#f0648c', 1);
  coral(40, 97, 21, '#ff9a4a', 2);
  p.part(t => {
    const [a, b, d, e] = tones('#b45ae0');
    for (let j = 0; j < 12; j++) {
      const h = Math.sqrt(1 - (1 - (j + 1) / 12) ** 2) * 10;
      for (let i = -h; i <= h; i++)
        t.put(29 + i, 86 + j, (Math.round(i) + (j % 3)) % 4 === 0 ? a : i < -h * 0.5 ? e : i < 0 ? d : b);
    }
  });
  /* anemone with somebody living in it */
  shadow(p, 59, 98, 18);
  p.part(t => {
    for (let k = 0; k < 8; k++)
      for (let j = 0; j < 10 - Math.abs(k - 3.5); j++)
        t.rect(
          51 + k * 2.2 + Math.sin(j / 2 + k) * 0.8,
          96 - j,
          2,
          1,
          j > 6 - Math.abs(k - 3.5) ? '#ffe0f0' : k % 2 ? '#f07ab8' : '#c8509c',
        );
  }, '#4a1c48');
  p.part(
    t => t.art(118, 98, ['...r...', '...r...', 'rrryrrr', '.ryyyr.', '..rrr..', '.rr.rr.'], { r: '#ff7a5a', y: '#ffb48a' }),
    '#8a3a34',
  );
  return p;
}

/* ---- the desert before the sun is gone ---- */
export function desert(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#4a5cb0', '#7a6cba', '#ae7cb8', '#de8ea0', '#f8a884', '#ffc884', '#ffe29c'], 80);
  if (T) {
    sky(p, ['#28316f', '#323e84', '#3e4d9a', '#4a5cb0'], 6, T);
    stars(p, 1, 1, ['#dfe4ff', '#8f9ce0', '#5f6dba'], 5);
  }
  disc(p, 118, 58, 15, '#ffeaa8');
  disc(p, 118, 58, 12, '#fff8d8');
  for (const [x, y, w] of [
    [74, 40, 34],
    [30, 32, 26],
    [130, 34, 38],
    [104, 60, 40],
  ]) {
    p.rect(x, y, w, 1, '#ffd8b0');
    p.rect(x + 5, y + 1, w * 0.7, 1, '#f0a0a0');
  }
  /* table mountains */
  const mesa = (x, w, top, c, seed) => {
    for (let y = top; y < 82; y++) {
      const half = w / 2 + (y < top + 11 ? (y - top) * 0.12 : 1.3 + (y - top - 11) * 0.85) + rough(y, seed, 5) * 2;
      for (let i = Math.round(-half); i <= half; i++) {
        const k = Math.floor((y + rough(x + i, seed, 18) * 5) / 4);
        let q = mix(c, hash(k + seed) > 0.5 ? '#ffb088' : '#8a3a5a', 0.16);
        if (y === top) q = mix(c, '#ffe0b0', 0.55);
        else if (i > half * 0.35) q = mix(q, '#4a2a5c', 0.3);
        else if (i < -half * 0.72) q = mix(q, '#ffd8a0', 0.25);
        p.put(x + i, y, q);
      }
    }
  };
  mesa(74, 30, 52, '#b8688a', 3);
  mesa(166, 38, 42, '#c06a78', 6);
  mesa(12, 34, 47, '#c06a78', 9);
  mesa(140, 9, 50, '#cc7468', 5);
  if (more > 20) {
    mesa(R - 12, 30, 50, '#b8688a', 11);
    mesa(L + 14, 26, 53, '#b8688a', 13);
  }
  /* dunes: lit from the right, dark on the left of each crest */
  const dune = (seed, base, up, long, c) => {
    const [a, b, d, e] = tones(c);
    for (let x = L; x < R; x++) {
      const y0 = Math.round(base - bump(x, seed, long) * up),
        s = bump(x + 2, seed, long) - bump(x - 2, seed, long);
      for (let y = y0; y < B; y++) {
        const w = mod(y + Math.sin(x / 8 + y / 3) * 1.6, 5) < 1;
        p.put(
          x,
          y,
          y === y0
            ? e
            : s > 0.015 && y - y0 < 16 - (y - y0) * 0.2
              ? w
                ? b
                : mix(a, b, 0.55)
              : w
                ? mix(b, a, 0.25)
                : y - y0 < 4
                  ? d
                  : b,
        );
      }
    }
  };
  dune(4, 82, 13, 40, '#e0935c');
  dune(9, 90, 10, 52, '#eca864');
  for (let y = 90; y < B; y++)
    for (let x = L; x < R; x++) {
      const w = mod(y * 1.0 + Math.sin(x / 9 + y / 4) * 1.8, 4.5) < 1;
      if (y > 91 + rough(x, 2, 30) * 2) p.put(x, y, w ? '#e0a060' : y < 97 ? '#f6c47c' : '#eeb46c');
      if (y > 93 && hash(x * 3.7 + y * 9) > 0.985) p.put(x, y, '#fff0c0');
    }
  /* cacti */
  const cactus = (x, y, h, arms) => {
    shadow(p, x + 2, y + 1, 20);
    p.part(t => {
      const [a, b, d, e] = tones('#4f9a5a'),
        tube = (cx, y0, y1, w) => {
          for (let j = y1; j <= y0; j++) {
            const r = j < y1 + 2 ? w - 2 + (j - y1) : w;
            for (let i = -r; i <= r; i++) t.put(cx + i, j, i === r ? e : i === r - 1 ? d : (i + w) % 2 === 0 ? a : b);
          }
        };
      for (const [side, at, up] of arms) {
        const ax = x + side * 10;
        for (let i = 0; i <= 10; i++) t.rect(x + side * i, y - at, 1, 4, i % 2 ? b : a);
        tube(ax, y - at + 3, y - at - up, 2);
      }
      tube(x, y, y - h, 4);
    });
    p.part(t => {
      t.rect(x - 1, y - h - 2, 3, 2, '#ff7ab0');
      t.put(x, y - h - 2, '#ffe27a');
    });
  };
  cactus(28, 97, 46, [
    [-1, 22, 12],
    [1, 28, 9],
  ]);
  cactus(174, 98, 30, [[1, 14, 8]]);
  /* small round ones, a skull, a tumbleweed */
  for (const [x, y, r] of [
    [50, 97, 6],
    [152, 96, 5],
  ]) {
    shadow(p, x, y + 1, r * 2 + 4);
    p.part(t => {
      const [a, b, d, e] = tones('#6aa85a');
      for (let j = 0; j < r * 1.7; j++) {
        const h = Math.sqrt(Math.max(0, 1 - ((j - r * 0.85) / (r * 0.95)) ** 2)) * r;
        for (let i = -h; i <= h; i++) t.put(x + i, y - j, Math.round(i) % 3 === 0 ? a : i > h * 0.5 ? e : i > 0 ? d : b);
      }
    });
    p.rect(x - 1, y - r * 1.7, 3, 1, '#ffd45e');
  }
  stone(p, 7, 99, 18, 10, '#c0745c');
  stone(p, 188, 100, 18, 9, '#b86c5c');
  shadow(p, 136, 99, 18);
  p.part(t =>
    t.art(
      128,
      89,
      [
        'h............h',
        'hh..........hh',
        '.hhwwwwwwwwhh.',
        '...wwwwwwww...',
        '...wkkwwkkw...',
        '...wkkwwkkw...',
        '....wwwwwws...',
        '....wwwwss....',
        '.....wkkw.....',
        '.....wwss.....',
      ],
      { h: '#fff0d8', w: '#fff8e8', s: '#dcc4a8', k: '#4a3040' },
    ),
  );
  return p;
}

/* ---- the magic forest ---- */
export function woods(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#141a4a', '#1a2660', '#223a78', '#2a568c', '#34789a', '#4a9ca4'], 88, T);
  stars(p, 40, 40, ['#ffffff', '#b0d4f4', '#5a80b8'], 44);
  p.ell(104, 40, 15, 15, '#c8f4ff30');
  disc(p, 104, 40, 11, '#dffaff');
  disc(p, 103, 39, 9, '#f8ffff');
  for (const [x, y, r] of [
    [100, 36, 2],
    [108, 43, 2],
    [105, 35, 1],
    [99, 44, 1],
  ])
    disc(p, x, y, r, '#c4e8f0');
  const wood = (seed, gap, w, c, low) => {
    for (let x = L - 10 - mod(L, gap); x < R + 10; x += gap * (0.6 + hash(x + seed) * 0.8)) {
      if (Math.abs(x - 104) < low) continue;
      const k = w * (0.7 + hash(x * 2 + seed) * 0.6),
        lean = (hash(x * 3 + seed) - 0.5) * 9;
      for (let y = T; y < 92; y++) {
        const m = x + Math.sin(y / 17 + x) * 1.8 + lean * (1 - y / 92),
          h = k + Math.max(0, y - 72) ** 1.6 * 0.05;
        p.rect(m - h, y, h * 2, 1, c);
        p.put(m + (x < 104 ? h : -h), y, mix(c, '#a8f4f0', 0.35));
      }
      for (const [at, side] of [
        [22 + hash(x) * 12, 1],
        [34 + hash(x + 1) * 12, -1],
      ])
        for (let i = 0; i < 13; i++)
          p.rect(x + lean * (1 - at / 92) + side * (k + i), at - i * 0.7, 1, Math.max(1, 3 - i * 0.2), c);
    }
  };
  wood(3, 16, 1.5, '#2c6088', 10);
  wood(7, 25, 2.8, '#1f4470', 21);
  /* leaves overhead */
  full(p, T, 14, '#1c4c74');
  for (let x = L - 4; x < R + 8; x += 9) crown(p, x, T + 5, 8, '#1c4c74', x + 9);
  for (let x = L - 4; x < R + 8; x += 8) crown(p, x, T + 14 + rough(x, 5, 20) * 9 + Math.abs(x - 104) * -0.02, 8, '#24608a', x);
  for (let x = L - 4; x < R + 8; x += 10)
    if (Math.abs(x - 104) > 24) crown(p, x, T + 19 + rough(x, 9, 20) * 14, 8, '#2f8088', x + 5);
  /* ground of moss, a path that shines */
  for (let x = L; x < R; x++) {
    const top = Math.round(86 + rough(x, 7, 18) * 3);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 17 + (th(x, y) - 0.5) * 0.3;
      p.put(x, y, y === top ? '#84ecc0' : v < 0.3 ? '#38967e' : v < 0.65 ? '#2c7870' : '#225c64');
      if (hash(x * 2.7 + y * 11) > 0.975) p.rect(x, y - 1, 1, 2, '#58c49c');
    }
  }
  for (const [x, y, w] of [
    [98, 89, 10],
    [86, 92, 13],
    [106, 95, 15],
    [84, 100, 18],
    [118, 101, 14],
  ]) {
    p.ell(x, y, w / 2, 1.6, '#6f8ab4');
    p.rect(x - w / 2 + 2, y - 1, w - 5, 1, '#b4d4ec');
  }
  /* mushrooms as big as houses, and one that is a house */
  const shroom = (x, y, h, w, c, home) => {
    const [a, b, d, e] = tones(c);
    shadow(p, x, y + 1, w * 1.1);
    p.part(t => {
      for (let j = 0; j < h; j++) {
        const k = (home ? 9 : w * 0.13) + Math.max(0, 5 - j) * 0.6;
        for (let i = -k; i <= k; i++) t.put(x + i, y - j, i < -k * 0.4 ? '#fff6ea' : i < k * 0.45 ? '#eedcd4' : '#b8a4b8');
      }
    });
    p.part(t => {
      const n = Math.round(w * 0.42);
      for (let j = 0; j < n; j++) {
        const k = (w / 2) * Math.sqrt(1 - (1 - (j + 1) / n) ** 2);
        for (let i = -k; i <= k; i++)
          t.put(
            x + i,
            y - h - n + j + 3,
            j > n - 3 ? a : i < -k * 0.5 && j < n * 0.6 ? e : i < -k * 0.1 ? d : i < k * 0.6 ? b : a,
          );
      }
      for (let i = 0; i < w / 4; i++) {
        const u = (hash(i + x) - 0.5) * w * 0.78,
          v = hash(i * 3 + x) * n * 0.62 + (Math.abs(u) / w) * n * 0.9 + 1;
        if (v < n - 5) t.rect(x + u, y - h - n + v + 3, 3, 2, '#fff6ea');
      }
    });
    p.glow(x, y - h + 6, w * 0.7, 18, mix(c, '#ffffff', 0.3), 0.4);
  };
  shroom(166, 97, 20, 46, '#e0508a', true);
  p.part(t => {
    t.rect(161, 85, 7, 13, '#8a5438');
    t.rect(162, 84, 5, 1, '#8a5438');
    t.rect(161, 85, 2, 13, '#c08050');
  });
  p.put(166, 91, '#ffe27a');
  p.block(170, 82, 4, 5, '#ffd874');
  p.rect(170, 82, 4, 2, '#fff4c0');
  p.glow(171, 85, 20, 16, '#ffc060', 0.55);
  shroom(24, 97, 24, 34, '#4ac0e8', false);
  shroom(44, 98, 12, 20, '#8a6af0', false);
  shroom(8, 99, 10, 16, '#b05ae8', false);
  for (const [x, y] of [
    [140, 97],
    [146, 99],
    [57, 100],
    [188, 99],
  ])
    p.part(t => {
      t.rect(x, y - 4, 1, 4, '#eedcd4');
      t.rect(x - 1, y - 6, 3, 2, '#7af0d0');
    });
  return p;
}

/* ---- a cabin in the snow under northern lights ---- */
export function cabin(more, { up, down } = {}) {
  const p = sheet(more, up, down);
  sky(p, ['#0c1238', '#101a48', '#162658', '#1e3668', '#2a4c7c', '#3c688e'], 78);
  stars(p, 90, 60, ['#ffffff', '#b4c4f0', '#5a70b0'], 52);
  /* the lights: curtains that hang from a line that winds */
  for (const [seed, base, tall, a, b] of [
    [3, 27, 30, '#4af0a0', '#3a90d0'],
    [8, 38, 22, '#7af0c0', '#8a6ae8'],
  ])
    for (let x = L; x < R; x++) {
      const y0 = base + Math.sin(x / 26 + seed) * 7 + rough(x, seed, 20) * 7,
        k = tall * (0.55 + rough(x, seed + 4, 9) * 0.7);
      for (let j = 0; j < k; j++) {
        const u = j / k;
        p.put(x, y0 - j, mix(a, b, u) + (u < 0.12 ? 'b0' : u < 0.35 ? '84' : u < 0.65 ? '52' : '28'));
      }
    }
  /* mountains */
  const peaks = (seed, base, up, long, c, snow) => {
    for (let x = L; x < R; x++) {
      const at = q => Math.abs(mod(q / long + hash(seed), 1) - 0.5) * 2,
        top = Math.round(
          base - (1 - at(x)) * up * (0.55 + hash(Math.floor(x / long + hash(seed)) + seed) * 0.5) - rough(x, seed, 6) * 3,
        ),
        lit = mod(x / long + hash(seed), 1) > 0.5;
      for (let y = top; y < 86; y++) {
        const s = y - top < 7 + bump(x, seed + 2, 3) * 6;
        p.put(x, y, s ? (lit ? mix(snow, '#101a48', 0.35) : snow) : lit ? mix(c, '#0c1238', 0.3) : c);
      }
    }
  };
  peaks(4, 80, 34, 46, '#3c5a88', '#b4d4ec');
  peaks(9, 84, 20, 31, '#4c6c98', '#d4e8f6');
  /* firs with snow on them */
  const fir = (x, y, h) => {
    p.rect(x - 1, y - 3, 3, 4, '#4a3440');
    p.part(t => {
      for (let j = 0; j < h; j++) {
        const u = j / h,
          v = (j % 6) * 0.55 + u * h * 0.26;
        for (let i = -v; i <= v; i++)
          t.put(
            x + i,
            y - 3 - h + j,
            j % 6 < 2 || (i < 0 && j % 6 < 3)
              ? i < v * 0.4
                ? '#f4fbff'
                : '#b0cce4'
              : i < -v * 0.3
                ? '#3a7a74'
                : i < v * 0.4
                  ? '#2c6068'
                  : '#204858',
          );
      }
    });
  };
  for (let x = L - mod(L, 9); x < R; x += 7 + hash(x + 3) * 6) if (x < 70 || x > 112) fir(x, 85, 13 + hash(x) * 9);
  /* snow */
  for (let x = L; x < R; x++) {
    const top = Math.round(86 - rough(x, 7, 40) * 5);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 20 + (th(x, y) - 0.5) * 0.2 + (rough(x, 11, 26) - 0.5) * 0.3;
      p.put(x, y, y === top ? '#ffffff' : v < 0.3 ? '#dceefa' : v < 0.7 ? '#c4dcf0' : '#accae4');
      if (hash(x * 3.9 + y * 7) > 0.985) p.put(x, y, '#ffffff');
    }
  }
  fir(12, 97, 38);
  fir(32, 95, 26);
  /* the cabin */
  shadow(p, 164, 97, 58);
  p.block(176, 46, 7, 16, '#7a6a78');
  p.part(t => t.rect(175, 43, 9, 3, '#f4fbff'));
  for (let j = 0; j < 6; j++) {
    p.part(t => {
      t.rect(140, 68 + j * 5, 50, 4, '#9a6440');
      t.rect(140, 68 + j * 5, 50, 1, '#cc925c');
      t.rect(140, 71 + j * 5, 50, 1, '#6c4434');
    });
    for (const x of [138, 187])
      p.part(t => {
        t.rect(x, 68 + j * 5, 5, 4, '#e0ac74');
        t.rect(x + 1, 69 + j * 5, 3, 2, '#b87c4c');
      });
  }
  p.part(t => {
    for (let j = 0; j < 17; j++)
      t.rect(156 - j * 1.35, 52 + j, 17 + j * 2.7, 1, j < 13 ? (j < 2 ? '#ffffff' : '#ecf6fd') : '#b8d2e8');
    for (let i = 0; i < 60; i++) if (hash(i + 4) > 0.45) t.rect(134 + i, 69, 1, 1 + hash(i) * 3, '#d8eaf8');
  });
  p.block(147, 78, 11, 19, '#7a3c3c');
  p.rect(148, 79, 1, 17, '#b0605a');
  p.rect(152, 79, 1, 17, '#5c2c34');
  p.put(156, 88, '#ffe27a');
  p.part(t => t.ell(152, 82, 3, 3, '#3f8a5a'));
  p.ell(152, 82, 1, 1, '#7a3c3c');
  p.rect(151, 84, 3, 1, '#f04a4a');
  p.block(166, 77, 14, 10, '#ffcc6a');
  p.rect(166, 77, 14, 3, '#fff0b4');
  p.rect(172, 77, 2, 10, '#7a4a34');
  p.rect(166, 81, 14, 1, '#7a4a34');
  p.rect(165, 88, 16, 2, '#ffffff');
  p.glow(173, 82, 32, 24, '#ffb450', 0.6);
  p.glow(170, 98, 34, 6, '#ffb450', 0.5);
  /* a snowman and a sledge */
  shadow(p, 54, 98, 24);
  p.part(t => {
    for (const [y, r] of [
      [91, 7],
      [80, 5.4],
      [71, 4.4],
    ])
      for (let j = -r; j <= r; j++)
        for (let i = -r; i <= r; i++)
          if (i * i + j * j <= r * r + 2)
            t.put(54 + i, y + j, i + j < -r * 0.3 ? '#ffffff' : i + j < r * 0.6 ? '#e4f0fa' : '#b4cce4');
    t.rect(49, 66, 11, 1, '#3a3450');
    t.rect(51, 60, 7, 6, '#3a3450');
    t.rect(51, 64, 7, 1, '#e0483f');
    t.rect(49, 75, 11, 2, '#e0483f');
    t.rect(57, 77, 2, 5, '#e0483f');
  });
  p.put(52, 70, INK);
  p.put(56, 70, INK);
  p.rect(54, 72, 4, 1, '#ff8a34');
  for (const y of [81, 84, 90]) p.put(54, y, INK);
  p.line(
    [
      [49, 80],
      [42, 75],
    ],
    '#6a4a40',
  );
  p.line(
    [
      [59, 80],
      [65, 77],
    ],
    '#6a4a40',
  );
  shadow(p, 134, 99, 26);
  p.part(t => {
    t.rect(122, 91, 22, 2, '#d8503f');
    t.rect(122, 91, 22, 1, '#ff8a70');
    for (const x of [126, 138]) t.rect(x, 93, 2, 4, '#a86a44');
    t.rect(120, 97, 26, 1, '#c8d4e4');
    t.rect(119, 94, 1, 3, '#c8d4e4');
    t.rect(120, 93, 1, 1, '#c8d4e4');
  });
  return p;
}
