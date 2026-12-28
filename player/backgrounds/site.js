/* Brick's place: a building site. A house of bricks on the left, half done, a crane over it, and what is needed on the right */
import { pebbles } from './nature.js';
import { B, INK, L, R, T, full, hash, high, mix, mod, puff, rough, shadow, sheet, sky, th, tones } from './brushes.js';

export const bricks = (p, x, y, w, h, c, seed = 0) => {
  const [a, b, d] = tones(c);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const row = Math.floor(j / 4),
        f = mod(x + i + (row % 2) * 4, 8),
        k = hash(Math.floor((x + i + (row % 2) * 4) / 8) * 3 + row * 7 + seed);
      p.put(
        x + i,
        y + j,
        j % 4 === 3 || f === 7
          ? mix(a, '#c8a894', 0.42)
          : j % 4 === 0
            ? mix(b, d, 0.75)
            : k > 0.7
              ? mix(b, d, 0.42)
              : k < 0.25
                ? mix(b, a, 0.4)
                : b,
      );
    }
};
const STEEL = '#aeb8ca',
  PLANK = '#d8a868',
  CRANE = '#f4b730';
/* the arm of the crane, higher up when there is more sky */
export const jib = () => 27 + Math.round(T * 0.55);
/* lattice: two rails, and between them a zigzag */
const lattice = (p, x, y, long, w, up) =>
  p.part(t => {
    const [a, b, , e] = tones(CRANE);
    for (let k = 0; k < long; k++) {
      const z = mod(k, w * 2) < w ? mod(k, w * 2) : w * 2 - mod(k, w * 2),
        put = (i, c) => (up ? t.put(x + i, y + k, c) : t.put(x + k, y + i, c));
      put(z, mix(a, b, 0.5));
      put(0, e);
      put(w, a);
      if (k % (w * 2) === 0) for (let i = 1; i < w; i++) put(i, b);
    }
  }, '#5a4030');
const tube = (p, x, y, w, h) => {
  p.block(x, y, w, h, STEEL, '#3a4054');
};
/* a stack on a pallet */
const pallet = (p, x, y, w, rows, seed) => {
  shadow(p, x + w / 2, y, w + 6);
  p.part(t => {
    t.rect(x, y - 4, w, 1, '#e0b47c');
    for (let i = 0; i < 3; i++) t.rect(x + 1 + (i * (w - 4)) / 2, y - 3, 3, 2, '#a87a4c');
    t.rect(x, y - 1, w, 1, '#c89860');
  });
  p.part(t => bricks(t, x + 1, y - 5 - rows * 4 + 1, w - 2, rows * 4, '#cc5c3c', seed));
  for (const i of [0.28, 0.7]) p.rect(x + w * i, y - 4 - rows * 4, 1, rows * 4, '#f0ead8');
};
/* the concrete mixer: a drum that leans back in a frame on two wheels. s runs along the drum, t across it */
export const MIXER = { x: 160, y: 74, lean: 0.62 };
export const drum = (p, fn) => {
  const { x, y, lean } = MIXER,
    [c, n] = [Math.cos(lean), Math.sin(lean)];
  for (let j = -19; j <= 19; j++)
    for (let i = -19; i <= 19; i++) {
      const s = -i * n * 1 - j * c,
        t = i * c - j * n,
        r = s < -4 ? 11.6 * Math.sqrt(Math.max(0, 1 - ((s + 4) / 9.5) ** 2) * 0.72 + 0.28) : s < 3 ? 11.6 : 11.6 - (s - 3) * 0.52;
      if (s < -12 || s > 14 || Math.abs(t) > r) continue;
      const colour = fn(s, t / r);
      if (colour) p.put(x + i, y + j, colour);
    }
};
const mixer = p => {
  const { x, y } = MIXER,
    [a, b, d, e] = tones('#f0842a'),
    F = '#4c5a78';
  shadow(p, x + 1, 98, 44);
  /* the legs behind */
  p.line(
    [
      [x + 3, y + 4],
      [x + 9, 96],
    ],
    INK,
  );
  p.part(t => {
    for (let j = 0; j < 20; j++) t.rect(x + 6 + j * 0.42, y + 4 + j, 3, 1, tones(F)[0]);
  });
  p.part(t =>
    drum(t, (s, u) => {
      if (s > 12.4) return '#fbb060';
      if (s > -3.4 && s < 0.6) return Math.abs(s + 1.4) < 1 ? '#54505e' : mod(Math.floor(u * 9), 2) ? '#8a8894' : '#34303e';
      return u < -0.72 ? d : u < -0.38 ? e : u < 0.02 ? d : u < 0.55 ? b : a;
    }),
  );
  /* its mouth, with what is being mixed */
  const { lean } = MIXER,
    mx = x - Math.sin(lean) * 14,
    my = y - Math.cos(lean) * 14;
  p.part(t => {
    for (let j = -6; j <= 6; j++)
      for (let i = -7; i <= 7; i++) {
        const s = -i * Math.sin(lean) - j * Math.cos(lean),
          v = i * Math.cos(lean) - j * Math.sin(lean),
          far = (v / 6.2) ** 2 + (s / 2.6) ** 2;
        if (far <= 1) t.put(mx + i, my + j, far > 0.62 ? '#ffc888' : s < -0.4 ? '#b4aca6' : '#3a3240');
      }
  });
  /* the frame in front: a triangle that holds the drum in its middle, and a foot along the ground */
  p.part(t => {
    const [f, g, h] = tones(F);
    for (let j = 0; j < 20; j++) {
      t.rect(x - 1 - j * 0.55, y + 2 + j, 3, 1, g);
      t.rect(x - 1 - j * 0.55, y + 2 + j, 1, 1, h);
      t.rect(x + j * 0.36, y + 2 + j, 3, 1, f);
    }
    t.rect(x - 15, 93, 34, 2, g);
    t.rect(x - 15, 93, 34, 1, h);
    t.rect(x + 15, 95, 3, 3, f);
    t.ell(x + 0.5, y + 1, 3, 3, g);
    t.ell(x + 0.5, y + 1, 1.2, 1.2, '#d8dcea');
  });
  /* the motor */
  p.block(x + 12, y + 9, 9, 8, '#3f8a78');
  for (const i of [11, 13]) p.rect(x + 14, y + i, 5, 1, '#1f4a48');
  /* a wheel */
  p.part(t => {
    t.ell(x - 11, 93, 5, 5, '#3a3444');
    t.ell(x - 11, 93, 3, 3, '#c4ccd8');
    t.ell(x - 11, 93, 1, 1, '#54586c');
  });
  p.put(x - 13, 89, '#6a6478');
};
export function site(more, { up, down } = {}) {
  const p = sheet(more, up, down),
    J = jib();
  sky(p, ['#6cb8ec', '#8ac8f0', '#a8d8f4', '#c8e6f4', '#e8f0ea', '#fbeccc'], 74);
  const cl = ['#ffffff', '#ffffff', '#e6f0f8', '#c8deee'];
  high(p, cl);
  puff(
    p,
    [
      [72, 40, 4],
      [80, 37, 6],
      [89, 39, 5],
      [96, 41, 3],
    ],
    cl,
    43,
  );
  /* the town behind: two rows of houses, with roofs of all kinds */
  for (const [seed, c, light, tall] of [
    [3, '#b4d0e6', '#c8deee', 20],
    [8, '#98b8d6', '#b8d2e8', 12],
  ])
    for (let x = L - mod(L, 15) - 15, i = Math.floor(x / 15); x < R; i++, x += 15) {
      const h = Math.round(9 + hash(i + seed) * tall),
        w = 12 + Math.round(hash(i * 3 + seed) * 5),
        roof = Math.floor(hash(i * 7 + seed) * 3);
      p.rect(x, 78 - h, w, h, c);
      p.rect(x, 78 - h, 1, h, light);
      if (roof)
        for (let j = 0; j < (roof > 1 ? 5 : 2); j++)
          p.rect(x + j * (roof > 1 ? 1.3 : 2), 77 - h - j, w - j * (roof > 1 ? 2.6 : 4), 1, c);
      for (let y = 81 - h; y < 74; y += 4)
        for (let q = 2; q < w - 2; q += 3) if (hash(i * 5 + y + q) > 0.25) p.rect(x + q, y, 1, 2, light);
    }
  /* a tall one that is all floors and pillars so far, with one more floor for every bit of sky */
  const top = 46 - Math.max(0, Math.floor(-T / 22)) * 13;
  for (let y = 72; y >= top; y -= 13) {
    for (const x of [44, 57, 70]) {
      p.rect(x, y - 10, 3, 12, '#a4aec2');
      p.rect(x, y - 10, 1, 12, '#ccd4e2');
    }
    p.rect(42, y - 13, 33, 3, '#b4bdce');
    p.rect(42, y - 13, 33, 1, '#dce2ec');
    p.rect(42, y - 11, 33, 1, '#8690a8');
    /* the marks of the boards it was poured in, props under the next floor, and a net along the edge */
    for (let x = 46; x < 74; x += 5) p.put(x, y - 12, '#8f99b0');
    for (const x of [44, 57, 70]) for (const j of [7, 3]) p.rect(x + 1, y - j, 2, 1, '#8690a8');
    for (const x of [50, 53, 63, 66]) {
      p.rect(x, y - 10, 1, 10, '#a8a0a4');
      p.rect(x - 1, y - 10, 3, 1, '#c8c4c8');
    }
    if (y > top)
      for (let x = 47; x < 70; x++)
        for (let j = 0; j < 4; j++) if ((x + j) % 2 && (x < 57 || x > 59)) p.put(x, y - 4 + j, '#d8b8a8');
  }
  for (const x of [44, 46, 57, 59, 70, 72]) p.rect(x, top - 17, 1, 4, '#8a7468');
  /* the crane: a mast on blocks of concrete, the arm, a counterweight, and the cabin below it */
  const cx = 126;
  lattice(p, cx, J + 5, 84 - J, 6, true);
  p.block(cx - 5, 76, 17, 5, '#c4c0bc');
  for (const [a, b] of [
    [cx - 44, 0],
    [cx + 40, 1],
  ])
    p.line(
      [
        [cx + 3 + (b ? 1 : -1), J - 13],
        [a, J],
      ],
      '#5a4030',
    );
  p.part(t => {
    const [a, b, d] = tones(CRANE);
    for (let j = 0; j < 14; j++) {
      const h = 0.6 + j * 0.2;
      t.rect(cx + 3 - h, J - 14 + j, 1.4, 1, d);
      t.rect(cx + 3 + h, J - 14 + j, 1.4, 1, a);
      if (j % 4 === 3) t.rect(cx + 3 - h, J - 14 + j, h * 2 + 1, 1, b);
    }
  }, '#5a4030');
  lattice(p, cx - 62, J, 118, 4, false);
  p.block(cx + 38, J + 5, 15, 9, '#a8a4a8');
  p.rect(cx + 45, J + 6, 1, 7, '#6a6670');
  p.block(cx - 10, J + 5, 10, 10, '#f6efe0');
  p.rect(cx - 9, J + 7, 6, 5, '#5aa8d4');
  p.rect(cx - 9, J + 7, 2, 2, '#c4ecff');
  /* a fence of boards with a rail, and a sign on it */
  for (let x = L - mod(L, 7) - 7, i = Math.floor(x / 7); x < R; i++, x += 7)
    p.wood(x, 73 + (hash(i) > 0.8 ? 1 : 0), 6, 15, mix('#c49a68', '#a87c50', hash(i + 5)));
  full(p, 77, 2, '#e0b880');
  full(p, 79, 1, '#7a5638');
  p.block(74, 74, 12, 9, '#3f7ac8');
  p.art(76, 75, ['..www...', '.wwwww..', 'wwwwwww.', '........', '.wwwwww.', '..wwww..'], { w: '#ffffff' });
  /* the ground: earth, with the tracks of something heavy */
  for (let x = L; x < R; x++) {
    const top = Math.round(86 + rough(x, 14, 16) * 2);
    for (let y = top; y < B; y++) {
      const v = (y - top) / 17 + (th(x, y) - 0.5) * 0.3,
        k = hash(x * 3.3 + y * 7);
      p.put(x, y, y === top ? '#e8c08c' : v < 0.3 ? '#cc9c68' : v < 0.7 ? '#b98858' : '#a0724a');
      if (k > 0.975) p.rect(x, y, 2, 1, k > 0.987 ? '#e4be90' : '#8a6042');
      for (const r of [91, 100])
        if (y >= r && y < r + 3) p.put(x, y, mod(x + (y - r) * 2, 6) < 3 ? '#8a6040' : y === r ? '#93683f' : '#ab7c50');
    }
  }
  pebbles(p, 26, 88, B - 2, '#b09078', { seed: 6 });
  /* the house so far: a wall on its foundation, with a way in, that ends in steps where they go on tomorrow */
  const E = 46, // where the wall ends
    start = Math.max(L - 9, -86),
    c = '#cc5c3c',
    wall = (t, y, h, end) => {
      for (let j = 0; j < h; j += 4) bricks(t, start, y + j, end(j) - start, 4, c, ((y + j) / 4) % 2 ? 3 : 0);
    };
  p.part(t => {
    wall(t, 58, 36, j => (j < 8 ? 22 + (j / 4) * 4 : j < 24 ? 30 : E + 4 + (j > 27 ? 4 : 0)));
    wall(t, 34, 24, j => 6 + Math.floor(j / 4) * 2.7 - (j % 8 ? 0 : 4));
  });
  /* windows, all the way along */
  for (let x = 2; x > start + 6; x -= 38) {
    for (const y of [66, 40]) {
      if (y < 50 && x > 0) continue;
      p.block(x - 2, y - 4, 20, 3, '#d8d0c4');
      p.part(t => t.rect(x, y, 16, 15, '#e8c890'));
      p.rect(x + 2, y + 2, 12, 13, '#8ac0e4');
      p.rect(x + 2, y + 2, 12, 5, '#b4dcf2');
      p.rect(x + 7, y + 2, 2, 13, '#e8c890');
      p.rect(x + 2, y + 2, 12, 1, '#5a4a4c');
      p.block(x - 2, y + 15, 20, 2, '#c4bcb0');
    }
  }
  p.block(start, 94, E + 14 - start, 4, '#bdb6b0');
  /* the way in, with a frame that is held up by a lath until the wall is there */
  p.wood(31, 60, 2, 34, '#e8c890');
  p.wood(47, 60, 2, 34, '#e8c890');
  p.wood(29, 57, 22, 3, '#e8c890');
  /* scaffold: tubes, boards to walk on, a rail, and a ladder */
  for (let x = 26; x > start - 8; x -= 34) {
    tube(p, x, 22, 1, 76);
    p.block(x - 1, 97, 3, 1, '#6a7084');
  }
  tube(p, start - 4, 27, 30 - start + 4, 1);
  tube(p, start - 4, 34, 30 - start + 4, 1);
  p.wood(start - 5, 54, 34 - start + 5, 2, PLANK);
  for (let x = 26; x > start; x -= 34) for (const y of [27, 34, 53]) p.block(x - 1, y - 1, 3, 3, '#e8a13c');
  p.part(t => {
    for (let y = 40; y < 97; y++) {
      t.put(16, y, '#ffd45e');
      t.put(22, y, '#c8922a');
      if (y % 5 === 2) t.rect(17, y, 5, 1, '#e8b040');
    }
  });
  /* up there: bricks for the next row, and a bucket */
  p.part(t => bricks(t, 0, 48, 12, 5, '#d86a44', 1));
  p.part(t => {
    t.rect(26, 47, 7, 6, '#5a88b8');
    t.rect(26, 47, 1, 6, '#8ab4dc');
    t.rect(26, 47, 7, 1, '#e8e4dc');
  });
  /* a cone, the mixer, and bricks on a pallet */
  shadow(p, 134, 98, 16);
  p.block(128, 95, 13, 2, '#e8602c');
  p.part(t => {
    for (let j = 0; j < 15; j++)
      t.rect(134 - j * 0.3, 80 + j, 1 + j * 0.6, 1, (j > 3 && j < 7) || (j > 9 && j < 13) ? '#ffffff' : '#ff7a34');
  });
  for (let j = 2; j < 15; j++) p.put(134 + j * 0.3, 80 + j, '#c04a2a');
  mixer(p);
  pallet(p, 186, 99, 26, 4, 4);
  /* further on: a heap of sand with a shovel in it, and the hut where they have their tea */
  if (more > 24) {
    p.block(252, 62, 46, 32, '#e8c04a');
    for (let x = 255; x < 297; x += 4) p.rect(x, 64, 1, 28, '#c49a34');
    p.block(249, 59, 52, 4, '#f4f0e4');
    p.block(258, 68, 14, 10, '#8ac0e4');
    p.rect(259, 69, 12, 3, '#c4e6f8');
    p.block(280, 68, 11, 26, '#7a5a44');
    p.rect(288, 81, 1, 2, '#ffd45e');
    shadow(p, 230, 98, 40);
    p.part(t => {
      const [a, b, d, e] = tones('#e8c078');
      for (let j = 0; j < 15; j++) {
        const h = 2 + j * 1.2 + rough(j, 4, 4) * 2;
        for (let i = -h; i <= h; i++)
          t.put(230 + i, 83 + j, i / h + th(i & 15, j) * 0.3 < -0.5 ? e : i / h < 0.05 ? d : i / h < 0.6 ? b : mix(a, b, 0.5));
      }
    });
    p.block(238, 66, 1, 22, '#b07a48');
    p.block(236, 64, 5, 1, '#b07a48');
  }
  return p;
}
