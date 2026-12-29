/* Airmail: a postcard whose striped edge says who comes with it. Chats take away what is hidden in a file and make pictures
   smaller, so it is all in what one sees. Each stripe is red, cream or blue, two of them hold three bits, and more than half of
   the bytes only repair the others.
     visit   { pack, colour, wear, scene, of, nr }: the mascot, what it has on, where it stands on the card, who sent it, and
             a number of its own */
export const RED = [214, 64, 60],
  CREAM = [251, 241, 220],
  BLUE = [58, 98, 190];
const HUES = [RED, CREAM, BLUE],
  LONG = 3, // of a stripe, along the edge
  DEEP = 6,
  PIECES = 4, // things it can have on
  NAME = 12, // bytes of the sender's name
  ON = 8, // where what it has on begins
  DATA = ON + 2 * PIECES + NAME,
  VERSION = 1;
/* how large a postcard is, without the edge: see formats.js */
export const SIZES = [
  [242, 210],
  [316, 252],
];

/* ---- numbers for names ---- */
/* what a name is on the card. Lists change from version to version, so it isn't its place in one */
export const hash = text => {
  let h = 0x811c9dc5;
  for (const c of new TextEncoder().encode(text)) h = Math.imul(h ^ c, 0x01000193) >>> 0;
  return ((h >>> 16) ^ h) & 0xffff;
};
const two = n => [n >> 8, n & 255];
/* as many whole letters of it as there is room for */
export const short = name => {
  let out = '';
  for (const c of String(name || '').trim()) {
    if (new TextEncoder().encode(out + c).length > NAME) break;
    out += c;
  }
  return out.trim();
};

/* ---- repairs: Reed-Solomon over 256 numbers ---- */
const EXP = new Uint8Array(512),
  LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = EXP[i + 255] = x;
  LOG[x] = i;
  x = x & 128 ? ((x << 1) ^ 0x11d) & 255 : x << 1;
}
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0),
  over = (a, b) => (a ? EXP[LOG[a] + 255 - LOG[b]] : 0);
/* the highest power comes first in all of these */
const value = (p, x) => p.reduce((s, c) => mul(s, x) ^ c, 0),
  times = (a, b) => {
    const out = new Array(a.length + b.length - 1).fill(0);
    a.forEach((x, i) => b.forEach((y, j) => (out[i + j] ^= mul(x, y))));
    return out;
  };
export function guard(data, more) {
  let g = [1];
  for (let i = 0; i < more; i++) g = times(g, [1, EXP[i]]);
  const left = [...data, ...new Array(more).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const c = left[i];
    if (c) for (let j = 1; j < g.length; j++) left[i + j] ^= mul(g[j], c);
  }
  return [...data, ...left.slice(data.length)];
}
/* without the repairs, or null when too much of it is wrong */
export function mend(bytes, more) {
  const n = bytes.length,
    check = b => Array.from({ length: more }, (_, i) => value(b, EXP[i])),
    s = check(bytes);
  if (s.every(x => !x)) return bytes.slice(0, n - more);
  /* Berlekamp and Massey: which places are wrong. Here the lowest power comes first */
  let l = [1],
    old = [1],
    wrong = 0,
    since = 1,
    last = 1;
  for (let i = 0; i < more; i++) {
    let d = s[i];
    for (let j = 1; j <= wrong; j++) d ^= mul(l[j] || 0, s[i - j]);
    if (!d) {
      since++;
      continue;
    }
    const was = [...l],
      f = over(d, last);
    old.forEach((c, j) => (l[j + since] = (l[j + since] || 0) ^ mul(f, c)));
    l = Array.from(l, c => c || 0);
    if (2 * wrong <= i) {
      wrong = i + 1 - wrong;
      old = was;
      last = d;
      since = 1;
    } else since++;
  }
  if (2 * wrong > more) return null;
  const at = [];
  for (let i = 0; i < n; i++) if (!value([...l].reverse(), EXP[(255 - i) % 255])) at.push(i);
  if (at.length !== wrong) return null;
  /* Forney: by how much */
  const om = Array.from({ length: more }, (_, i) => l.reduce((t, c, j) => (j > i ? t : t ^ mul(c, s[i - j])), 0)),
    out = [...bytes];
  for (const i of at) {
    const inv = EXP[(255 - i) % 255],
      top = value([...om].reverse(), inv),
      low = l.reduce((t, c, j) => {
        if (j % 2 === 0) return t;
        let p = c;
        for (let q = 1; q < j; q++) p = mul(p, inv);
        return t ^ p;
      }, 0);
    if (!low) return null;
    out[n - 1 - i] ^= mul(EXP[i], over(top, low));
  }
  return check(out).every(x => !x) ? out.slice(0, n - more) : null;
}

/* ---- what is written on it ---- */
export function written({ pack, colour, wear, scene, of, nr }) {
  const name = new TextEncoder().encode(short(of)),
    on = (wear || '').split('+').filter(Boolean).slice(0, PIECES);
  return [
    VERSION,
    ...two(hash(pack)),
    colour ? hash(colour) & 255 || 1 : 0,
    ...two(nr & 0xffff),
    ...two(hash(scene || '')),
    ...Array.from({ length: PIECES }, (_, i) => two(on[i] ? hash(on[i]) || 1 : 0)).flat(),
    ...Array.from({ length: NAME }, (_, i) => name[i] || 0),
  ];
}
/* what a card may name is only what this app knows: packs with their colours and what they can put on, and scenes */
export function meant(b, packs, scenes) {
  if (!b || b[0] !== VERSION) return null;
  const n = i => (b[i] << 8) | b[i + 1],
    pack = packs.find(p => hash(p.id) === n(1));
  if (!pack) return null;
  const on = Array.from({ length: PIECES }, (_, i) => n(ON + 2 * i))
      .filter(Boolean)
      .map(h => pack.wear.find(x => (hash(x.id) || 1) === h)?.id)
      .filter(Boolean),
    name = b.slice(ON + 2 * PIECES),
    end = name.indexOf(0),
    of = new TextDecoder().decode(new Uint8Array(end < 0 ? name : name.slice(0, end)));
  return {
    pack: pack.id,
    colour: (b[3] && pack.colours?.find(c => (hash(c.id) & 255 || 1) === b[3])?.id) || '',
    wear: on.join('+'),
    scene: scenes.find(s => hash(s) === n(6)) || '',
    of: of.replace(/[^\p{L}\p{M}\p{N} .'’-]/gu, '').trim(),
    nr: n(4),
  };
}

/* ---- the stripes ---- */
/* w, h: the card without its edge. How large it is with it, and where each stripe is: the top, then down the right side, back
   along the bottom, and up */
export function around(w, h) {
  const nx = Math.ceil((w + 2) / LONG),
    ny = Math.ceil((h + 2) / LONG),
    W = nx * LONG + 2 * DEEP,
    H = ny * LONG + 2 * DEEP,
    along = n => Array.from({ length: n }, (_, i) => DEEP + i * LONG),
    cells = [
      ...along(nx).map(x => [x, 0, LONG, DEEP]),
      ...along(ny).map(y => [W - DEEP, y, DEEP, LONG]),
      ...along(nx)
        .reverse()
        .map(x => [x, H - DEEP, LONG, DEEP]),
      ...along(ny)
        .reverse()
        .map(y => [0, y, DEEP, LONG]),
    ];
  return { w: W, h: H, x: Math.floor((W - w) / 2), y: Math.floor((H - h) / 2), cells };
}
/* A name is short and few have four things on, so there would be long rows of the same. This mixes them, for the look of it */
const mixed = bytes => {
  let r = 0x5a;
  return bytes.map(b => b ^ (r = (r * 73 + 41) & 255) ^ (r >> 4));
};
const room = cells => Math.floor((Math.floor(cells.length / 2) * 3) / 8);
/* which of the three each stripe is */
export function stripes(visit, cells) {
  const n = room(cells),
    bytes = mixed(guard(written(visit), n - DATA)),
    bit = i => ((bytes[i >> 3] || 0) >> (i & 7)) & 1;
  return cells.map((_, i) => {
    const q = (i >> 1) * 3,
      v = bit(q) | (bit(q + 1) << 1) | (bit(q + 2) << 2);
    return i % 2 ? v % 3 : Math.floor(v / 3);
  });
}
/* data, w, h: a picture as a canvas gives it, of any size. The bytes on it,
   or null when it is no such card */
export function found({ data, width, height }) {
  for (const [w, h] of SIZES) {
    const a = around(w, h);
    if (Math.abs(width / height / (a.w / a.h) - 1) > 0.02) continue;
    const hue = ([x, y, cw, ch]) => {
      const px = Math.min(width - 1, Math.floor(((x + cw / 2) * width) / a.w)),
        py = Math.min(height - 1, Math.floor(((y + ch / 2) * height) / a.h)),
        i = 4 * (py * width + px),
        far = HUES.map(c => c.reduce((s, v, k) => s + (v - data[i + k]) ** 2, 0));
      return far.indexOf(Math.min(...far));
    };
    const all = a.cells.map(hue),
      n = room(a.cells),
      bytes = new Array(n).fill(0);
    for (let i = 0; i + 1 < all.length; i += 2) {
      const v = all[i] * 3 + all[i + 1];
      for (let k = 0; k < 3; k++) {
        const b = (i / 2) * 3 + k;
        if (b >> 3 < n) bytes[b >> 3] |= ((v >> k) & 1) << (b & 7);
      }
    }
    const good = mend(mixed(bytes), n - DATA);
    if (good) return good;
  }
  return null;
}
