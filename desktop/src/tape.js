/* What a moment sounded like, for a video of it. Nothing listens to the computer: this keeps a list of the sounds the mascots
   make, when each began and how loud it was, and works them out once more when you want a video. Nothing else that plays is ever
   in it, and it is there as well when their sounds are switched off.
   The list comes from a second Sounds (player/sound.js) with speakers that only write down what they are told. */
import { Sounds, lean } from '../../player/index.js';

export const RATE = 48000; // what every video player takes
const TUNE = 2.4, // seconds: from here on it is music and not a noise, as in player/sound.js
  LOUD = 0.14, // how strong music is in a video, from 0 to 1
  MOST = 150; // seconds of sound that are remembered
const clock = () => performance.now() / 1000;

/* A volume or a speed that changes: it starts at one value and then goes towards others, [when, where to, how fast] */
export class Dial {
  constructor(value) {
    this.first = value;
    this.goes = [];
  }
  get value() {
    return this.at(clock());
  }
  set value(v) {
    this.first = v;
  }
  setTargetAtTime(to, t, soft) {
    if (this.goes.at(-1)?.[1] !== to) this.goes.push([t, to, soft]);
  }
  /* what it is at t */
  at(t) {
    let v = this.first;
    for (const [i, [from, to, soft]] of this.goes.entries()) {
      if (from > t) break;
      v = to + (v - to) * Math.exp(-(Math.min(t, this.goes[i + 1]?.[0] ?? Infinity) - from) / soft);
    }
    return v;
  }
  /* the same on a real one, whose time begins at t0 */
  onto(real, t0) {
    real.value = this.at(t0);
    for (const [i, [from, to, soft]] of this.goes.entries())
      if (from > t0) real.setTargetAtTime(to, from - t0, soft);
      else if ((this.goes[i + 1]?.[0] ?? Infinity) > t0) real.setTargetAtTime(to, 0, soft);
  }
}
class Knob {
  constructor(kind, dial) {
    this.kind = kind;
    this.dial = dial;
  }
  get gain() {
    return this.dial;
  }
  get pan() {
    return this.dial;
  }
  connect(next) {
    this.next = next;
    return next;
  }
  disconnect() {}
}
/* the speakers that only write down */
const speakers = tape =>
  class {
    state = 'running';
    destination = {};
    get currentTime() {
      return clock();
    }
    resume = async () => {};
    suspend = async () => {};
    close = async () => {};
    createBuffer = (channels, length, rate) => new AudioBuffer({ numberOfChannels: channels, length, sampleRate: rate });
    createGain = () => new Knob('gain', new Dial(1));
    createStereoPanner = () => new Knob('pan', new Dial(0));
    createBufferSource() {
      const v = { playbackRate: new Dial(1), loop: false, from: Infinity, to: Infinity };
      v.connect = next => (v.next = next);
      /* the ones that go round and round never end by themselves */
      const over = () => {
        clearTimeout(v.timer);
        v.timer = v.to < Infinity && setTimeout(() => v.onended?.(), Math.max(0, v.to - clock()) * 1000);
      };
      v.start = (at = 0) => {
        v.from = Math.max(at, clock());
        if (!v.loop) v.to = v.from + v.buffer.duration / v.playbackRate.value;
        tape.add(v);
        over();
      };
      v.stop = (at = 0) => {
        v.to = Math.min(v.to, Math.max(at, clock()));
        over();
      };
      return v;
    }
  };

export class Tape {
  constructor() {
    this.list = [];
    this.songs = []; // when they made music together
  }
  add(v) {
    const t = clock();
    this.list = this.list.filter(x => x.to > t - MOST);
    this.songs = this.songs.filter(x => x > t - MOST);
    this.list.push(v);
    if (v.buffer.duration > TUNE) this.songs.push(v.from);
  }
  /* From now on whatever this world sounds like is written down too, for as long as `now` says that there is something to keep */
  attach(w, now) {
    if (!w?.sounds || this.world === w || typeof AudioBuffer === 'undefined') return;
    this.world = w;
    const real = w.sounds,
      seen = new Proxy(w, {
        get: (o, k) => (k === 'settings' ? { ...o.settings, on: true, sound: true, volume: 1, ears: 'both' } : o[k]),
      }),
      own = new Sounds(seen, { Context: speakers(this) });
    own.touched = true;
    own.ready = real.ready; // each is worked out only once
    own.quiet = () => false; // you type, and hear nothing of it, but it happened
    own.speaks = () => {}; // mouths move with what you really hear
    const busy = () => {
      const is = now();
      if (!is && this.was) own.hush();
      return (this.was = is);
    };
    /* notes are short, so a song says itself that it is one */
    const song = async (what, l) => {
      const it = await own[what](l);
      this.songs.push(clock());
      return it;
    };
    const both = {
      /* the real one first: it has everything ready then, and both begin at the same time */
      sing: async l => pair(await real.sing(l), busy() && (await song('sing', l))),
      jam: async l => pair(await real.jam(l), busy() && (await song('jam', l))),
      score: (...a) => pair(real.score(...a), busy() && own.score(...a)),
    };
    for (const k of ['frames', 'effect', 'small', 'enter', 'prepare', 'cut'])
      both[k] = (...a) => {
        real[k](...a);
        if (busy()) own[k](...a);
      };
    w.sounds = new Proxy(real, {
      get(o, k) {
        if (Object.hasOwn(both, k)) return both[k];
        const v = o[k];
        return typeof v === 'function' ? v.bind(o) : v;
      },
      set: (o, k, v) => ((o[k] = v), true),
    });
  }
  /* did they make music between these two (in ms, as in moments.js)? Only then a video is worth it */
  music(from, to) {
    return this.songs.some(t => t * 1000 >= from - 500 && t * 1000 < to - 1000);
  }
  /* all of it between these two, as an AudioBuffer, or null when there was no music */
  async play(from, to) {
    if (!this.music(from, to)) return null;
    const [t0, t1] = [from / 1000, to / 1000],
      l = this.list.filter(v => v.to > t0 && v.from < t1),
      c = new OfflineAudioContext(2, Math.ceil((t1 - t0) * RATE), RATE),
      made = new Map();
    const node = n => {
      if (!(n instanceof Knob)) return c.destination;
      if (!made.has(n)) {
        const real = n.kind === 'gain' ? c.createGain() : c.createStereoPanner();
        n.dial.onto(real[n.kind], t0);
        real.connect(node(n.next));
        made.set(n, real);
      }
      return made.get(n);
    };
    for (const v of l) {
      const s = c.createBufferSource(),
        late = Math.max(0, t0 - v.from);
      Object.assign(s, { buffer: v.buffer, loop: v.loop });
      v.playbackRate.onto(s.playbackRate, t0);
      s.connect(node(v.next));
      s.start(Math.max(0, v.from - t0), v.loop ? late % v.buffer.duration : late);
      if (v.to < t1) s.stop(v.to - t0);
    }
    const out = await c.startRendering();
    level([0, 1].map(i => out.getChannelData(i)));
    return out;
  }
}
/* what several give back, as one */
function pair(a, b) {
  if (!b) return a;
  return Object.fromEntries(
    [...new Set([...Object.keys(a), ...Object.keys(b)])]
      .filter(k => typeof a[k] === 'function' || typeof b[k] === 'function')
      .map(k => [
        k,
        (...x) => {
          a[k]?.(...x);
          b[k]?.(...x);
        },
      ]),
  );
}
/* When the music begins, in seconds: before that they may have to walk a long way */
export function begins(l) {
  const span = RATE / 2,
    each = Array.from({ length: Math.floor(l[0].length / span) }, (_, i) =>
      Math.sqrt(l[0].subarray(i * span, (i + 1) * span).reduce((a, v) => a + v * v, 0) / span),
    ),
    /* and it goes on, unlike a thump */
    i = each.findIndex((_, k) => k + 4 <= each.length && each.slice(k, k + 4).every(v => v > LOUD / 5));
  return Math.max(0, i) / 2;
}
/* As loud as a video should be, however far they were turned down, and soft at both ends */
export function level(l) {
  const N = l[0].length,
    top = l.reduce((m, x) => x.reduce((n, v) => Math.max(n, Math.abs(v)), m), 0),
    /* how loud each half second is: most of it counts, and not one thump */
    span = RATE / 2,
    each = Array.from({ length: Math.ceil(N / span) }, (_, i) =>
      Math.sqrt(l.reduce((s, x) => s + x.subarray(i * span, (i + 1) * span).reduce((a, v) => a + v * v, 0), 0) / span / l.length),
    ).sort((a, b) => a - b),
    most = each[Math.floor(each.length * 0.7)] || each.at(-1) || 0,
    k = top ? Math.min(1.6 / top, LOUD / Math.max(most, 1e-4)) : 1,
    soft = Math.min(N / 2, RATE * 0.05);
  for (const x of l) for (let i = 0; i < N; i++) x[i] = 0.9 * lean(x[i] * k) * Math.min(1, (i + 1) / soft, (N - i) / soft);
}
