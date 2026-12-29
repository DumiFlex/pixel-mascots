/* Pressing bytes together and unfolding them again (zlib, RFC 1950 and 1951), for the places where nobody does it for us: a mod of
   Claude has no CompressionStream, no Blob and no Response. What comes out is what every PNG reader and every zlib knows. */

/* how long a piece is that was there before, and how far back: what the numbers from 257 on stand for */
const LONG = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258],
  LONGER = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
  FAR = [
    1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193,
    12289, 16385, 24577,
  ],
  FARTHER = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
  ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
const longOf = new Uint8Array(259),
  farOf = d => {
    let a = 0,
      b = 29;
    while (a < b) {
      const m = (a + b + 1) >> 1;
      if (FAR[m] <= d) a = m;
      else b = m - 1;
    }
    return a;
  };
for (let i = 0, n = 3; n < 259; n++) {
  while (i < 28 && LONG[i + 1] <= n) i++;
  longOf[n] = i;
}
const sum = l => {
  let a = 1,
    b = 0;
  for (let i = 0; i < l.length;) {
    for (const end = Math.min(l.length, i + 3800); i < end; i++) b += a += l[i];
    a %= 65521;
    b %= 65521;
  }
  return ((b << 16) | a) >>> 0;
};

/* How many bits each gets: the more often it comes, the fewer. None gets more than `most` */
function lengths(many, most) {
  const out = new Uint8Array(many.length);
  let l = [...many.keys()].filter(i => many[i]).map(i => ({ n: many[i], all: [i] }));
  if (l.length < 2) {
    /* two at least, or some readers take it for a broken one */
    out[l[0]?.all[0] ?? 0] = 1;
    out[l[0]?.all[0] ? 0 : 1] = 1;
    return out;
  }
  /* packages and coins: `most` times the coins, paired up with what was paired before */
  const by = (a, b) => a.n - b.n,
    coins = l.sort(by);
  let pairs = [];
  for (let k = 0; k < most; k++) {
    l = [];
    let i = 0,
      j = 0;
    while (i < coins.length || j < pairs.length)
      l.push(j >= pairs.length || (i < coins.length && coins[i].n <= pairs[j].n) ? coins[i++] : pairs[j++]);
    if (k === most - 1) break;
    pairs = [];
    for (let q = 0; q + 1 < l.length; q += 2) pairs.push({ n: l[q].n + l[q + 1].n, two: [l[q], l[q + 1]] });
  }
  const count = x => (x.all ? out[x.all[0]]++ : x.two.forEach(count));
  l.slice(0, 2 * coins.length - 2).forEach(count);
  return out;
}
/* the bits themselves, the other way round, for they are written from the lowest on */
function codes(bits) {
  const next = new Uint16Array(17),
    out = new Uint16Array(bits.length);
  for (const n of bits) if (n) next[n + 1]++;
  for (let i = 1, c = 0; i < 17; i++) next[i] = c = (c + next[i]) << 1;
  for (let i = 0; i < bits.length; i++) {
    let c = bits[i] ? next[bits[i]]++ : 0;
    for (let k = 0; k < bits[i]; k++, c >>= 1) out[i] = (out[i] << 1) | (c & 1);
  }
  return out;
}

class Bits {
  constructor(room) {
    this.a = new Uint8Array(room);
    this.n = this.v = this.k = 0;
  }
  put(v, many) {
    this.v |= v << this.k;
    this.k += many;
    while (this.k > 7) {
      if (this.n === this.a.length) {
        const a = new Uint8Array(this.a.length * 2);
        a.set(this.a);
        this.a = a;
      }
      this.a[this.n++] = this.v & 255;
      this.v >>>= 8;
      this.k -= 8;
    }
  }
}
const PART = 40000, // so many pieces have the same bits for each
  TRIES = 24, // places where it looks for the same again
  WINDOW = 32768;

/* one part: which bits stand for what, and then all of it. what: a byte, or 256 + how long with how far in `far` */
function write(out, what, far, n, last) {
  const words = new Uint32Array(286),
    ways = new Uint32Array(30);
  words[256] = 1;
  for (let i = 0; i < n; i++)
    if (what[i] < 256) words[what[i]]++;
    else {
      words[257 + longOf[what[i] - 256]]++;
      ways[farOf(far[i])]++;
    }
  const a = lengths(words, 15),
    b = lengths(ways, 15);
  let na = 286,
    nb = 30;
  while (na > 257 && !a[na - 1]) na--;
  while (nb > 1 && !b[nb - 1]) nb--;
  /* the lengths, with the same ones after each other put together */
  const all = [...a.subarray(0, na), ...b.subarray(0, nb)],
    told = [];
  for (let i = 0; i < all.length;) {
    let k = i;
    while (k < all.length && all[k] === all[i]) k++;
    let many = k - i;
    if (all[i] === 0) {
      while (many > 2) {
        const q = Math.min(many, 138);
        told.push(q > 10 ? [18, q - 11, 7] : [17, q - 3, 3]);
        many -= q;
      }
    } else {
      told.push([all[i]]);
      many--;
      while (many > 2) {
        const q = Math.min(many, 6);
        told.push([16, q - 3, 2]);
        many -= q;
      }
    }
    while (many-- > 0) told.push([all[i]]);
    i = k;
  }
  const often = new Uint32Array(19);
  for (const [x] of told) often[x]++;
  const c = lengths(often, 7),
    [A, B, C] = [a, b, c].map(codes);
  let nc = 19;
  while (nc > 4 && !c[ORDER[nc - 1]]) nc--;
  out.put(last ? 5 : 4, 3);
  out.put(na - 257, 5);
  out.put(nb - 1, 5);
  out.put(nc - 4, 4);
  for (let i = 0; i < nc; i++) out.put(c[ORDER[i]], 3);
  for (const [x, more, bits] of told) {
    out.put(C[x], c[x]);
    if (bits) out.put(more, bits);
  }
  for (let i = 0; i < n; i++) {
    const v = what[i];
    if (v < 256) {
      out.put(A[v], a[v]);
      continue;
    }
    const l = longOf[v - 256],
      f = farOf(far[i]);
    out.put(A[257 + l], a[257 + l]);
    if (LONGER[l]) out.put(v - 256 - LONG[l], LONGER[l]);
    out.put(B[f], b[f]);
    if (FARTHER[f]) out.put(far[i] - FAR[f], FARTHER[f]);
  }
  out.put(A[256], a[256]);
}
/* Bytes and pieces that were there before, one after the other, and at the end all of it pressed. Whoever finds the pieces
   (deflate below, sheet.js) asks after each of them whether it is `full`, and then has it write that part down */
export class Pieces {
  constructor(room) {
    this.out = new Bits(room);
    this.what = new Uint16Array(PART + 300);
    this.far = new Uint16Array(PART + 300);
    this.n = 0;
    this.out.put(0x78, 8);
    this.out.put(0x9c, 8);
  }
  get full() {
    return this.n >= PART;
  }
  byte(v) {
    this.what[this.n++] = v;
  }
  /* long: 3 to 258 */
  again(long, far) {
    this.what[this.n] = 256 + long;
    this.far[this.n++] = far;
  }
  part(last = false) {
    write(this.out, this.what, this.far, this.n, last);
    this.n = 0;
  }
  /* sum: of all bytes, as in `sum` above */
  end(sum) {
    const { out } = this;
    this.part(true);
    if (out.k) out.put(0, 8 - out.k);
    for (const by of [24, 16, 8, 0]) out.put((sum >>> by) & 255, 8);
    return out.a.slice(0, out.n);
  }
}
/* rest: gives the others a turn */
export async function deflate(l, rest = async () => {}) {
  const out = new Pieces(1024 + (l.length >> 2)),
    heads = new Int32Array(1 << 15).fill(-1),
    before = new Int32Array(WINDOW),
    keep = i => {
      if (i + 2 >= l.length) return -1;
      const k = ((l[i] << 10) ^ (l[i + 1] << 5) ^ l[i + 2]) & 32767,
        was = heads[k];
      before[i & (WINDOW - 1)] = was;
      heads[k] = i;
      return was;
    };
  let n = 0;
  for (let i = 0; i < l.length;) {
    let at = keep(i),
      most = 2,
      from = 0;
    const end = Math.min(258, l.length - i);
    for (let k = 0; at >= 0 && i - at <= WINDOW && k < TRIES && most < end; k++) {
      if (l[at + most] === l[i + most]) {
        let q = 0;
        while (q < end && l[at + q] === l[i + q]) q++;
        if (q > most) {
          most = q;
          from = i - at;
        }
      }
      const next = before[at & (WINDOW - 1)];
      if (next >= at) break; // that one was written over since
      at = next;
    }
    if (from) {
      out.again(most, from);
      /* inside of a long piece of the same nobody looks for anything */
      for (let k = 1; k < most; k++) keep(i + k);
      i += most;
    } else out.byte(l[i++]);
    if (out.full) {
      out.part();
      await rest();
    } else if (!(++n & 1023)) await rest();
  }
  await rest();
  return out.end(sum(l));
}

/* ---- and back ---- */
/* how many there are of each length, and which, in order */
const tree = bits => {
  const many = new Uint16Array(16),
    from = new Uint16Array(16),
    list = new Uint16Array(bits.length);
  for (const n of bits) many[n]++;
  many[0] = 0;
  for (let i = 1; i < 16; i++) from[i] = from[i - 1] + many[i - 1];
  bits.forEach((n, i) => {
    if (n) list[from[n]++] = i;
  });
  return { many, list };
};
const PLAIN = [
  tree(Uint8Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8))),
  tree(new Uint8Array(30).fill(5)),
];
const broken = () => new Error('not all of it is here');
export async function inflate(l) {
  let out = new Uint8Array(Math.max(1024, l.length * 8)),
    n = 0,
    i = 2,
    v = 0,
    k = 0;
  if (l.length < 6 || (l[0] & 15) !== 8 || ((l[0] << 8) | l[1]) % 31 || l[1] & 32) throw new Error('not pressed by us');
  const bits = many => {
    while (k < many) {
      if (i >= l.length) throw broken();
      v |= l[i++] << k;
      k += 8;
    }
    const x = v & ((1 << many) - 1);
    v >>>= many;
    k -= many;
    return x;
  };
  const read = ({ many, list }) => {
    let code = 0,
      first = 0,
      at = 0;
    for (let q = 1; q < 16; q++) {
      code |= bits(1);
      const c = many[q];
      if (code - first < c) return list[at + code - first];
      at += c;
      first = (first + c) << 1;
      code <<= 1;
    }
    throw broken();
  };
  const room = more => {
    if (n + more <= out.length) return;
    const a = new Uint8Array(Math.max(out.length * 2, n + more));
    a.set(out);
    out = a;
  };
  const trees = () => {
    const na = bits(5) + 257,
      nb = bits(5) + 1,
      nc = bits(4) + 4,
      c = new Uint8Array(19);
    for (let q = 0; q < nc; q++) c[ORDER[q]] = bits(3);
    const C = tree(c),
      all = new Uint8Array(na + nb);
    for (let q = 0; q < all.length;) {
      const x = read(C);
      if (x < 16) all[q++] = x;
      else {
        const was = x === 16 ? all[q - 1] : 0,
          many = x === 16 ? 3 + bits(2) : x === 17 ? 3 + bits(3) : 11 + bits(7);
        if (q + many > all.length || (x === 16 && !q)) throw broken();
        all.fill(was, q, (q += many));
      }
    }
    return [tree(all.subarray(0, na)), tree(all.subarray(na))];
  };
  for (let last = 0; !last;) {
    last = bits(1);
    const kind = bits(2);
    if (kind === 3) throw broken();
    if (!kind) {
      v = k = 0;
      const many = l[i] | (l[i + 1] << 8);
      i += 4;
      if (i + many > l.length) throw broken();
      room(many);
      out.set(l.subarray(i, i + many), n);
      n += many;
      i += many;
      continue;
    }
    const [A, B] = kind === 1 ? PLAIN : trees();
    for (;;) {
      const x = read(A);
      if (x === 256) break;
      if (x < 256) {
        room(1);
        out[n++] = x;
        continue;
      }
      if (x > 285) throw broken();
      const many = LONG[x - 257] + bits(LONGER[x - 257]),
        f = read(B),
        far = f < 30 ? FAR[f] + bits(FARTHER[f]) : 0;
      if (!far || far > n) throw broken();
      room(many);
      for (let q = 0; q < many; q++, n++) out[n] = out[n - far];
    }
  }
  const s = sum(out.subarray(0, n)),
    end = i - (k >> 3);
  if (end + 4 > l.length || ((l[end] << 24) | (l[end + 1] << 16) | (l[end + 2] << 8) | l[end + 3]) >>> 0 !== s) throw broken();
  return out.slice(0, n);
}
