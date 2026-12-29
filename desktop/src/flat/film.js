/* The pictures of a moment as one piece of text, for the places without a browser: there is nothing there that makes a PNG quickly, and
   what they keep has to go through a narrow door. Every sheet only says what is different from the one before, in numbers of a
   list of colours, and all of it is packed. Read again a sheet is only drawn when somebody looks at it. */
const VERSION = 1,
  MOST = 3.6e6; // letters of one moment: Claude writes no file over 4 MiB

const bytesOf = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
export const textOf = bytes => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s);
};
const through = async (bytes, way) =>
  new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(way)).arrayBuffer());

/* bytes that go on for as long as there are some */
class Bytes {
  constructor() {
    this.a = new Uint8Array(1 << 16);
    this.n = 0;
  }
  put(v) {
    if (this.n + 5 > this.a.length) {
      const a = new Uint8Array(this.a.length * 2);
      a.set(this.a);
      this.a = a;
    }
    while (v > 127) {
      this.a[this.n++] = (v & 127) | 128;
      v >>>= 7;
    }
    this.a[this.n++] = v;
  }
}
/* where it is the same as in `was` that many pixels are passed over; then comes how many are new, and those */
function put(out, px, was, colours) {
  let i = 0;
  const n = px.length,
    old = was ? k => was[k] : () => 0;
  while (i < n) {
    const from = i;
    while (i < n && px[i] === old(i)) i++;
    const a = i;
    while (i < n && px[i] !== old(i)) i++;
    out.put(a - from);
    out.put(i - a);
    for (let k = a; k < i; k++) {
      let c = colours.get(px[k]);
      if (c === undefined) colours.set(px[k], (c = colours.size));
      out.put(c);
    }
  }
}
/* f: { cuts, ms, still, dark, poses: { things, frames } }, the pictures as { width, height, px }. rest: gives the others a turn */
export async function pack({ cuts, poses, ...plain }, rest = async () => {}) {
  const out = new Bytes(),
    colours = new Map(),
    w = cuts[0].width,
    h = cuts[0].height;
  let was = null;
  for (const c of cuts) {
    const { px } = c;
    put(out, px, was, colours);
    was = px;
    await rest();
  }
  const things = (poses?.things || []).map(c => {
    put(out, c.px, null, colours);
    return [c.width, c.height];
  });
  const head = new TextEncoder().encode(
      JSON.stringify({ ...plain, v: VERSION, n: cuts.length, w, h, things, frames: poses?.frames, colours: [...colours.keys()] }),
    ),
    all = new Uint8Array(4 + head.length + out.n);
  new DataView(all.buffer).setUint32(0, head.length);
  all.set(head, 4);
  all.set(out.a.subarray(0, out.n), 4 + head.length);
  return textOf(await through(all, new CompressionStream('deflate')));
}

export async function unpack(text) {
  const all = await through(bytesOf(text), new DecompressionStream('deflate')),
    size = new DataView(all.buffer).getUint32(0),
    { v, n, w, h, things, frames, colours, ...plain } = JSON.parse(new TextDecoder().decode(all.subarray(4, 4 + size)));
  if (v !== VERSION || !(n > 0) || !(w * h > 0) || w * h > 1e6) throw new Error('not one of our pictures');
  const starts = [4 + size];
  let i = 0;
  const get = () => {
    let x = 0,
      by = 0,
      b;
    do {
      b = all[i++];
      x |= (b & 127) << by;
      by += 7;
    } while (b > 127);
    return x;
  };
  /* what is new, onto px. Without px it is only passed over */
  const read = (from, long, px) => {
    i = from;
    for (let k = 0; k < long;) {
      k += get();
      for (let q = get(); q > 0; q--, k++) {
        const c = get();
        if (px) px[k] = colours[c];
      }
      if (i > all.length) throw new Error('not all of it is here');
    }
    return i;
  };
  for (let k = 0; k < n; k++) starts.push(read(starts[k], w * h));
  let at = -1,
    px = null; // the sheet that was looked at last, for the next one goes on from there
  const sheet = k => {
    if (k === at) return px;
    px = k > at && px ? px.slice() : new Uint32Array(w * h);
    for (let q = k > at ? at + 1 : 0; q <= k; q++) read(starts[q], w * h, px);
    at = k;
    return px;
  };
  const made = [];
  let from = starts[n];
  for (const [a, b] of things || []) {
    const p = new Uint32Array(a * b);
    from = read(from, a * b, p);
    made.push({ width: a, height: b, px: p });
  }
  return {
    ...plain,
    cuts: Array.from({ length: n }, (_, k) => ({
      width: w,
      height: h,
      get px() {
        return sheet(k);
      },
    })),
    ...(frames && { poses: { things: made, frames } }),
  };
}
/* in the file of a moment is only this */
export const cleanFlat = raw =>
  typeof raw?.film === 'string' && raw.film.length < MOST && /^[A-Za-z0-9+/]+=*$/.test(raw.film) ? { film: raw.film } : null;
