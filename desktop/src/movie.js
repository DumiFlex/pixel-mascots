/* A video with sound, as an MP4: that is what plays right inside a message in Discord and most other chats. The browser the app
   is made of packs the pictures and the sound, and what is in here only writes the file around them, so nothing has to be
   downloaded for it. */

const TIME = 1000; // units of time in a second, for the film as a whole
const bytes = (...l) => {
  const all = l
      .flat(Infinity)
      .map(x => (typeof x === 'number' ? [x] : typeof x === 'string' ? [...x].map(c => c.charCodeAt(0)) : x)),
    out = new Uint8Array(all.reduce((n, x) => n + x.length, 0));
  let at = 0;
  for (const x of all) {
    out.set(x, at);
    at += x.length;
  }
  return out;
};
const u16 = n => Uint8Array.of(n >> 8, n),
  u32 = n => Uint8Array.of(n >>> 24, n >> 16, n >> 8, n),
  list = l => {
    const out = new Uint8Array(l.length * 4),
      v = new DataView(out.buffer);
    l.forEach((n, i) => v.setUint32(i * 4, n));
    return out;
  };
const box = (name, ...l) => {
    const x = bytes(...l);
    return bytes(u32(x.length + 8), name, x);
  },
  full = (name, flags, ...l) => box(name, u32(flags), ...l),
  none = n => new Uint8Array(n),
  STILL = bytes(u32(0x10000), none(12), u32(0x10000), none(12), u32(0x40000000)); // nothing is turned or stretched

/* [how many in a row, how long each] */
const runs = l =>
  l.reduce((all, d) => {
    if (all.at(-1)?.[1] === d) all.at(-1)[0]++;
    else all.push([1, d]);
    return all;
  }, []);

/* the box that says how the sound is packed */
const small = (tag, x) =>
  bytes(tag, 0x80 | (x.length >>> 21), 0x80 | (x.length >>> 14), 0x80 | (x.length >>> 7), x.length & 127, x);
function heard({ kind, description, channels, rate, skip }) {
  const plain = [none(6), u16(1), none(8), u16(channels), u16(16), none(4), u32(rate * 65536)];
  if (kind === 'opus') return box('Opus', plain, box('dOps', 0, channels, u16(skip), u32(rate), none(3)));
  const how = small(
    3,
    bytes(u16(2), 0, small(4, bytes(0x40, 0x15, none(3), u32(0), u32(0), small(5, description))), small(6, bytes(2))),
  );
  return box('mp4a', plain, full('esds', 0, how));
}
/* One of the two lines of it. l: [{ data, long, key }], long in units of `rate`; at: where its data begins in the file */
function track(id, { rate, l, how, w = 0, h = 0, skip = 0 }, at) {
  const long = l.reduce((n, x) => n + x.long, 0),
    ms = Math.round(((long - skip) / rate) * TIME),
    keys = l.flatMap((x, i) => (x.key ? [i + 1] : [])),
    steps = runs(l.map(x => x.long));
  return box(
    'trak',
    full(
      'tkhd',
      3,
      none(8),
      u32(id),
      none(4),
      u32(ms),
      none(12),
      u16(w ? 0 : 0x100),
      none(2),
      STILL,
      u32(w * 65536),
      u32(h * 65536),
    ),
    skip ? box('edts', full('elst', 0, u32(1), u32(ms), u32(skip), u32(0x10000))) : [],
    box(
      'mdia',
      full('mdhd', 0, none(8), u32(rate), u32(long), u16(0x55c4), none(2)),
      full('hdlr', 0, none(4), w ? 'vide' : 'soun', none(12), 'Mascots', 0),
      box(
        'minf',
        w ? full('vmhd', 1, none(8)) : full('smhd', 0, none(4)),
        box('dinf', full('dref', 0, u32(1), full('url ', 1))),
        box(
          'stbl',
          full('stsd', 0, u32(1), how),
          full('stts', 0, u32(steps.length), list(steps.flat())),
          w ? full('stss', 0, u32(keys.length), list(keys)) : [],
          full('stsc', 0, u32(1), u32(1), u32(1), u32(1)),
          full('stsz', 0, u32(0), u32(l.length), list(l.map(x => x.data.length))),
          full('stco', 0, u32(at.length), list(at)),
        ),
      ),
    ),
  );
}
/* The file. picture: { w, h, description, l }, sound: { kind, description, channels, rate, skip, l }. What it is about comes
   first and the pictures after it, so it can begin to play before all of it is there */
export function mp4({ picture, sound }) {
  const see = {
      ...picture,
      rate: 90000,
      how: box('avc1', none(6), u16(1), none(16), u16(picture.w), u16(picture.h), u32(0x480000), u32(0x480000), none(4), u16(1), none(32), u16(24), u16(0xffff), box('avcC', picture.description)), // prettier-ignore
    },
    hear = sound && { ...sound, how: heard(sound) },
    all = [see, hear].filter(Boolean);
  /* both lie in each other's midst, so whoever plays it never has to look far */
  let order = all.flatMap(t => {
    let when = 0;
    return t.l.map((x, i) => {
      const it = { t, i, when, data: x.data };
      when += x.long / t.rate;
      return it;
    });
  });
  order = order.sort((a, b) => a.when - b.when);
  const head = box('ftyp', 'isom', u32(512), 'isom', 'iso2', 'avc1', 'mp41'),
    long = Math.max(...all.map(t => (t.l.reduce((n, x) => n + x.long, 0) / t.rate) * TIME)),
    about = from => {
      const at = new Map(all.map(t => [t, []]));
      let here = from;
      for (const { t, i, data } of order) {
        at.get(t)[i] = here;
        here += data.length;
      }
      return box(
        'moov',
        full(
          'mvhd',
          0,
          none(8),
          u32(TIME),
          u32(Math.round(long)),
          u32(0x10000),
          u16(0x100),
          none(10),
          STILL,
          none(24),
          u32(all.length + 1),
        ),
        all.map((t, i) => track(i + 1, t, at.get(t))),
      );
    },
    start = head.length + about(0).length + 8;
  return bytes(
    head,
    about(start),
    box(
      'mdat',
      order.map(x => x.data),
    ),
  );
}

const copied = chunk => {
  const x = new Uint8Array(chunk.byteLength);
  chunk.copyTo(x);
  return x;
};
/* Something that packs, as a promise. feed(coder) gives it all it has to pack */
async function packed(Coder, config, feed) {
  const l = [];
  let no,
    about = null;
  const coder = new Coder({
    output(chunk, more) {
      about ||= more?.decoderConfig;
      l.push({ data: copied(chunk), at: chunk.timestamp, key: chunk.type === 'key', us: chunk.duration });
    },
    error: e => (no = e),
  });
  try {
    coder.configure(config);
    await feed(coder);
    await coder.flush();
  } finally {
    if (coder.state !== 'closed') coder.close();
  }
  if (no) throw no;
  const d = about?.description,
    description = d && (ArrayBuffer.isView(d) ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength) : new Uint8Array(d)).slice();
  return { l, description };
}

/* ---- the sound ---- */
const LOUD = 128000; // bits a second
/* AAC plays everywhere, but not every system can make it. The other one plays in Discord on a computer and in every browser */
const KINDS = [
  ['aac', 'mp4a.40.2', 1024],
  ['opus', 'opus', 960],
];
/* from: in seconds, what comes before it is left out */
export async function packSound(buffer, from = 0) {
  const { sampleRate: rate, numberOfChannels: channels } = buffer,
    first = Math.round(from * rate),
    length = buffer.length - first;
  for (const [kind, codec, step] of KINDS) {
    const config = { codec, sampleRate: rate, numberOfChannels: channels, bitrate: LOUD };
    try {
      if (!(await AudioEncoder.isConfigSupported(config)).supported) continue;
      const { l, description } = await packed(AudioEncoder, config, async coder => {
        for (let at = 0; at < length; at += rate) {
          const n = Math.min(rate, length - at),
            data = new Float32Array(n * channels);
          for (let i = 0; i < channels; i++) data.set(buffer.getChannelData(i).subarray(first + at, first + at + n), i * n);
          const x = new AudioData({ format: 'f32-planar', sampleRate: rate, numberOfFrames: n, numberOfChannels: channels, timestamp: (at / rate) * 1e6, data }); // prettier-ignore
          coder.encode(x);
          x.close();
        }
      });
      if (!l.length || (kind === 'aac' && !description)) continue;
      return {
        from: Math.round(from * 1000),
        kind,
        rate,
        channels,
        step,
        description: description || new Uint8Array(),
        l: l.map(x => x.data),
      };
    } catch (e) {
      console.error(e);
    }
  }
  return null;
}
/* the way it lies in the book: as text */
const written = x => {
    let s = '';
    for (let i = 0; i < x.length; i += 8192) s += String.fromCharCode(...x.subarray(i, i + 8192));
    return btoa(s);
  },
  readBack = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const keepSound = s =>
  s && { from: s.from || 0, kind: s.kind, rate: s.rate, channels: s.channels, step: s.step, about: written(s.description), sizes: s.l.map(x => x.length), data: written(bytes(s.l)) }; // prettier-ignore
export function openSound(s) {
  const all = readBack(s.data);
  let at = 0;
  return { ...s, description: readBack(s.about), l: s.sizes.map(n => all.subarray(at, (at += n))) };
}

/* ---- all of it ---- */
const CODECS = ['avc1.640028', 'avc1.4d0028', 'avc1.42e028'];
export const canFilm = () => typeof VideoEncoder === 'function' && typeof AudioEncoder === 'function';
/* A video begins shortly before the music does. Gives how much is left out, in seconds, so that it ends where a picture ends */
export function lead(ms, begins) {
  let at = 0;
  if (begins > 6) for (const n of ms) if ((at + n) / 1000 <= begins - 3) at += n; else break; // prettier-ignore
  return at / 1000;
}
/* draw(i) gives the canvas with picture i on it, ms: how long each is there, sound: what keepSound() made. Gives the file */
export async function movie({ w, h, draw, ms, sound }) {
  /* the size has to be even */
  const [W, H] = [w + (w % 2), h + (h % 2)],
    base = { width: W, height: H, bitrate: 6e6, framerate: 12, avc: { format: 'avc' }, latencyMode: 'quality' },
    c = new OffscreenCanvas(W, H),
    x = c.getContext('2d');
  let config = null;
  for (const hardwareAcceleration of ['prefer-software', 'no-preference'])
    for (const codec of CODECS) {
      const o = { ...base, codec, hardwareAcceleration };
      if (!config && (await VideoEncoder.isConfigSupported(o)).supported) config = o;
    }
  if (!config) throw new Error('no way to make a video here');
  const { l, description } = await packed(VideoEncoder, config, async coder => {
    let at = 0;
    for (const [i, long] of ms.entries()) {
      x.fillStyle = '#2b2638'; // a video can't be see-through
      x.fillRect(0, 0, W, H);
      x.drawImage(draw(i), 0, 0);
      const frame = new VideoFrame(c, { timestamp: at * 1000, duration: long * 1000 });
      coder.encode(frame, { keyFrame: i % 48 === 0 });
      frame.close();
      at += long;
      while (coder.encodeQueueSize > 4) await new Promise(r => setTimeout(r, 5));
    }
  });
  /* none of them may be missing, or the sound would no longer go with it */
  if (l.length !== ms.length || l.some((f, i) => i && f.at <= l[i - 1].at)) throw new Error('pictures are missing');
  const s = sound && openSound(sound);
  return mp4({
    picture: { w: W, h: H, description, l: l.map((f, i) => ({ ...f, long: ms[i] * 90 })) },
    sound: s && { ...s, skip: s.kind === 'opus' ? 312 : s.step, l: s.l.map(data => ({ data, long: s.step })) },
  });
}
