/* What the story of the torn map needs as pictures, { w, h, px } like everything they carry: the map and its five pieces, the spade,
   the chest, and the earth that is dug up. The large maps are in the book, these are the same islands very small. */
const INK = '#1d1420',
  W = 46,
  H = 27;

const plot = (w, h, fn) => ({ w, h, px: Array.from({ length: w * h }, (_, i) => fn(i % w, Math.floor(i / w)) || null) });
const rows = (l, ink) => plot(l[0].length, l.length, (x, y) => ink[l[y][x]]);

/* ---- the map ---- */
const wavy = (t, k) => Math.round(1.5 * Math.sin(t * 0.6 + k) + 0.8 * Math.sin(t * 1.4 + k * 2)),
  torn = (t, k) => Math.max(0, wavy(t, k) - 1),
  paper = (x, y) => x >= torn(y, 7) && x < W - torn(y, 9) && y >= torn(x, 3) && y < H - torn(x, 6);
/* which of the five it belongs to */
const partOf = (x, y) => {
  if (x < 15 + wavy(y, 1)) return y < 13 + wavy(x, 2) ? 0 : 1;
  if (x < 30 + wavy(y, 4)) return 2;
  return y < 14 + wavy(x, 5) ? 3 : 4;
};
const near = (x, y, a, b, rx, ry = rx) => ((x - a) / rx) ** 2 + ((y - b) / ry) ** 2 < 1,
  /* something with a slope on both sides, from its top down */
  slope = (x, y, a, b, high, steep = 1) => y >= b && y < b + high && Math.abs(x - a) <= (y - b) * steep + 0.6,
  coast = (x, y, k = 0) =>
    Math.hypot((x - 23) / 20, (y - 13.5) / 10.5) + 0.07 * Math.sin(x * 0.9 + k) + 0.05 * Math.sin(y * 1.3 + k);
/* Each island: what is there, the way to the X and the X, land and its specks, the shore and the sea */
// prettier-ignore
const ISLANDS = {
  map: {
    trail: [[8, 13], [7, 16], [9, 19], [13, 20], [17, 18], [20, 16], [24, 13], [28, 10], [33, 9], [37, 12], [38, 15]],
    cross: [36, 19],
    colours: ['#ecd6a0', '#cfcb86', '#8a6a42', '#a5cfc9'],
    has(x, y) {
      if (slope(x, y, 9, 4, 8, 0.7)) return y < 6 ? '#ff8a3c' : x < 9 ? '#8f7f8a' : '#5e5068'; // the volcano
      if (near(x, y, 23, 13, 4, 2)) return '#79b9dc';
      if (near(x, y, 11, 21, 3, 1.6)) return '#8ed2cd';
      if (x > 35 && x < 38 && y > 3 && y < 9) return y % 2 ? '#dc5240' : '#fff6e4'; // the lighthouse
      for (const [a, b] of [[31, 18], [32, 21], [41, 17], [17, 8], [28, 17]]) if (near(x, y, a, b, 1.9)) return x < a ? '#7fb05a' : '#3f7a50';
    },
  },
  ice: {
    trail: [[7, 12], [8, 15], [10, 18], [14, 20], [18, 19], [21, 16], [23, 13], [27, 14], [30, 17], [34, 16], [36, 13]],
    cross: [39, 17],
    colours: ['#edf5fb', '#cfe2f0', '#5f93ba', '#3f76a4'],
    has(x, y) {
      for (const [a, b] of [[10, 5], [14, 7], [34, 5]]) if (slope(x, y, a, b, 11 - b)) return y < b + 2 ? '#ffffff' : x < a ? '#b9cbe0' : '#7d95b8';
      if (near(x, y, 22, 8, 4.4, 1.9)) return '#8fc9e6'; // the lake
      if (near(x, y, 14, 16, 2.6, 2) && y < 17) return y === 16 && x === 14 ? '#3f6f9c' : '#d3e8f6'; // an igloo
      if (x > 27 && x < 32 && y > 8 && y < 12) return x === 28 || y === 9 ? '#ffffff' : '#7fbfe2'; // what is frozen in
      for (const [a, b] of [[7, 20], [18, 12], [40, 9], [30, 20]]) if (slope(x, y, a, b, 3, 0.6)) return x < a ? '#4f9a86' : '#2f6a63';
    },
  },
  sand: {
    trail: [[9, 8], [7, 11], [7, 14], [9, 17], [13, 18], [18, 18], [22, 17], [26, 14], [27, 10], [31, 8], [36, 9], [38, 12]],
    cross: [38, 17],
    colours: ['#eec67c', '#dba655', '#9a5f36', '#6fc0bd'],
    has(x, y) {
      if (y > 2 && y < H - 3 && Math.abs(x - 17 - Math.round(1.6 * Math.sin(y * 0.4))) < 2) return x % 2 ? '#8fd6cc' : '#6fbfae'; // the river
      for (const [a, b] of [[30, 4], [35, 6], [26, 7]]) if (slope(x, y, a, b, 5)) return x < a ? '#ffe7a8' : '#b9813f';
      if (x > 6 && x < 13 && y > 3 && y < 8 && (x !== 9 || y > 5)) return x % 3 === 1 ? '#e08a5e' : '#b5553a'; // red rocks
      if (near(x, y, 23, 13, 2.8, 1.5)) return '#4fa9d8';
      if (near(x, y, 20, 12, 1.4) || near(x, y, 26, 12, 1.4)) return '#4f9a50';
    },
  },
  deep: {
    trail: [[9, 18], [11, 15], [12, 11], [14, 8], [18, 9], [21, 13], [24, 17], [28, 17], [30, 13], [32, 9], [37, 9], [38, 13]],
    cross: [37, 18],
    colours: ['#cfd6a4', '#9cc3a2', '#4c6b5e', '#1f5f94'],
    has(x, y) {
      if (y > 3 && y < 9 && x > 6 && x < 13) return y === 4 || y === 8 || x % 2 ? '#e6f0f2' : '#6f9ab4'; // the temple
      if (near(x, y, 29, 5, 2.6, 2.2) || (y === 7 && x > 25 && x < 33 && x % 2)) return y === 5 && (x === 28 || x === 30) ? '#3a1f2e' : '#f0785e'; // who lives there
      for (const [a, b] of [[6, 12], [8, 14]]) if (slope(x, y, a, b, 18 - b, 0.5)) return x < a ? '#8a7a96' : '#574b68';
      for (const [a, b] of [[20, 6], [36, 6], [41, 12], [16, 17]]) if (Math.abs(y - b) < 3 && x === a + (y & 1)) return '#2f8a5a';
      if (near(x, y, 24, 14, 1.8) || near(x, y, 27, 20, 1.6)) return (x + y) % 2 ? '#e0609a' : '#b4487e';
    },
  },
  sky: {
    trail: [[8, 13], [7, 16], [10, 18], [14, 17], [18, 14], [21, 11], [25, 8], [28, 11], [29, 15], [32, 18]],
    cross: [37, 17],
    colours: ['#f4edfc', '#dccff2', '#f7a8b8', '#8a78c8'],
    /* it has no shore, it is made of clouds */
    is: (x, y) => [[10, 9, 7.5, 5], [13, 17, 9.5, 5], [25, 9, 6, 5.5], [36, 9, 7, 5], [32, 18, 9, 4.6], [21, 14, 7, 4]].some(l => near(x, y, ...l)),
    has(x, y) {
      if (near(x, y, 7, 4, 2) && !near(x, y, 8, 3.4, 1.7)) return '#ffe08a'; // the moon
      const d = Math.hypot(x - 20, y - 15);
      if (y < 13 && d > 5 && d < 9) return ['#e2495b', '#ffc93f', '#6cc06a', '#5aa9e6'][Math.floor(8.99 - d)];
      if (y > 5 && y < 10 && x > 7 && x < 13) return x % 2 || y > 7 ? '#fff6fb' : null; // the castle
      if (y > 3 && y < 6 && (x === 8 || x === 10 || x === 12)) return '#e2495b';
      if (near(x, y, 38, 7, 1.9, 2.2)) return x < 38 ? '#5aa9e6' : '#3a78b8';
      if (x === 38 && y > 8 && y < 12) return y < 11 ? '#6b4a3a' : '#a8653a';
    },
  },
};
function land(x, y, { trail, cross, colours, has, is }) {
  const [a, b] = cross;
  if (Math.abs(Math.abs(x - a) - Math.abs(y - b)) < 1 && Math.abs(y - b) < 3) return '#d8432f';
  if (trail.some(([u, v]) => (u === x || u + 1 === x) && v === y)) return '#c3392c';
  const there = has(x, y);
  if (there) return there;
  if (Math.min(x, y, W - 1 - x, H - 1 - y) < 3) return '#e2c48a';
  const far = is ? (is(x, y) ? 0 : AROUND.some(([p, q]) => is(x + p, y + q)) ? 1 : 2) : coast(x, y);
  if (far > 1.03) return colours[3];
  if (far > 0.95) return colours[2];
  return (x * 7 + y * 13) % 23 ? colours[0] : colours[1];
}
const AROUND = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];
/* some of the pieces, side by side, with an outline round all of them. at: where its bottom middle is, from the bottom middle of
   the whole map */
function some(list, island) {
  const seen = (x, y) => x >= 0 && y >= 0 && x < W && y < H && paper(x, y) && list.includes(partOf(x, y));
  let [a, b, c, d] = [W, 0, H, 0];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) if (seen(x, y)) [a, b, c, d] = [Math.min(a, x), Math.max(b, x), Math.min(c, y), Math.max(d, y)];
  const pic = plot(b - a + 3, d - c + 3, (i, j) => {
    const [x, y] = [a - 1 + i, c - 1 + j];
    if (!seen(x, y)) return AROUND.some(([p, q]) => seen(x + p, y + q)) && INK;
    const joint = [
      [1, 0],
      [0, 1],
    ].some(([p, q]) => seen(x + p, y + q) && partOf(x + p, y + q) !== partOf(x, y));
    return joint ? '#b98f58' : land(x, y, island);
  });
  return { ...pic, at: [a + (b - a + 1) / 2 - W / 2, H - 1 - d] };
}
/* the five pieces of a map and the whole of it, drawn when somebody finds the first one */
const drawn = {};
export const chart = id =>
  (drawn[id] ||= {
    pieces: Array.from({ length: 5 }, (_, i) => some([i], ISLANDS[id])),
    all: some([0, 1, 2, 3, 4], ISLANDS[id]),
  });

/* it is folded twice before it is put away: the right half over the left one, and then the top over the bottom. What you see is its back */
const back = (w, h, creases) =>
  plot(w, h, (x, y) => {
    if (!x || !y || x === w - 1 || y === h - 1) return INK;
    if (creases.some(([p, q]) => p === x || q === y)) return '#c9a66c';
    return x < 3 || y < 3 ? '#fbeac0' : (x * x * 3 + y * y * 7 + x * y) % 37 ? '#ecd6a0' : '#d3b67c';
  });
export const HALF = back(25, 28, [[-1, 14]]),
  FOLDED = back(17, 15, [[8, -1]]);

/* ---- digging ---- */
export const SPADE = rows(
  [
    '..kkkkk..',
    '.kwwwwwk.',
    '.kwkkkwk.',
    '..kkwkk..',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '...kwk...',
    '.kkkwkkk.',
    'klllwlmmk',
    'kllllmmmk',
    'kllllmmdk',
    'kllllmmdk',
    'klllmmmdk',
    '.kllmmdk.',
    '..klmdk..',
    '...kkk...',
  ],
  { k: INK, w: '#b9783f', l: '#dfe7ee', m: '#a9b6c4', d: '#7d8a9b' },
);
/* what is dug up there: itself, lighter, darker, and where the light falls on it */
export const EARTHS = {
  map: ['#7a5232', '#94663f', '#5f3f27', '#b98452'],
  ice: ['#d3e8f6', '#eaf6fd', '#a3c8e2', '#ffffff'],
  sand: ['#dfae5e', '#ecc67e', '#bd8a40', '#f8dfa0'],
  deep: ['#bfb088', '#d6c99e', '#948460', '#eee2ba'],
  sky: ['#e8def8', '#f6f0ff', '#c4b0e6', '#ffffff'],
};
/* the heap it makes, so many of 6 */
export const heaps = earth =>
  Array.from({ length: 7 }, (_, n) =>
    plot(74, 13, (x, y) => {
      const u = (x - 36.5) / 37,
        up = 12.5 - y,
        high = (n / 6) * 11 * (1 - u * u) + (x % 3 ? 0 : 0.8) - 0.4;
      if (!n || up > high) return null;
      return up > high - 1.4 ? earth[3] : (x * 5 + y * 3) % 7 ? earth[0] : earth[2];
    }),
  );

/* ---- the chest ---- */
const WOOD = ['#74402a', '#a8653a', '#c98550'],
  GOLD = ['#d9952a', '#ffc93f', '#fff0ab'];
const band = x => (x > 4 && x < 8) || (x > 25 && x < 29);
const gilt = x => (x === 7 || x === 28 ? GOLD[0] : GOLD[1]);
/* the box, without its lid */
export const BOX = plot(34, 15, (x, y) => {
  if (!x || !y || x === 33 || y === 14) return INK;
  if (x > 13 && x < 20 && y < 8)
    return x === 14 || x === 19 || y === 7 ? INK : x > 15 && x < 18 && y > 2 && y < 5 ? INK : GOLD[1];
  if (band(x)) return gilt(x);
  return y < 3 ? WOOD[2] : y === 8 || y === 12 ? WOOD[0] : WOOD[1];
});
/* the lid, shut, and leaning back with its inside to the front */
export const LID = plot(34, 11, (x, y) => {
  const round = [4, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0][y];
  if (x < round || x > 33 - round) return null;
  if (x === round || x === 33 - round || !y || y === 10) return INK;
  if (band(x)) return gilt(x);
  return y < 3 ? WOOD[2] : y === 6 ? WOOD[0] : WOOD[1];
});
export const OPEN = plot(34, 15, (x, y) => {
  if ((y < 2 && (x < 2 - y || x > 31 + y)) || y > 14) return null;
  if (!x || !y || x === 33 || (y === 1 && (x === 1 || x === 32))) return INK;
  if (x > 2 && x < 31 && y > 3) return '#3a2230';
  return band(x) ? gilt(x) : y < 3 ? WOOD[2] : WOOD[0];
});
/* what is in it, over the edge of the box */
export const HOARD = plot(28, 7, (x, y) => {
  const u = x - 13.5,
    high = 5.2 * Math.cos(u / 10.5) + (x % 4 === 1 ? 1 : 0),
    up = 6.5 - y,
    gem = (a, b) => Math.abs(x - a) < 2 && Math.abs(y - b) < 2;
  if (gem(8, 2)) return x === 7 && y === 1 ? '#ffb3a6' : '#e8503e';
  if (gem(19, 3)) return x === 18 && y === 2 ? '#d8f6ff' : '#4fc3e8';
  if (up > high) return null;
  return up > high - 1 ? GOLD[2] : (x + y) % 3 ? GOLD[1] : GOLD[0];
});
