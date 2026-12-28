/* What those do who have no part in what goes on. Nobody drops everything at the same instant: each notices it in its own time,
   looks before it does anything, and moves only when it is in the way. After that some come closer, some watch from where they
   are, and some have better things to do and only look up now and then. */
import { clamp, one } from './rules.js';
import { now } from './util.js';
import { middle, outside, showOf } from './order.js';

/* `onlooker` in a pack. wakes: seconds until it notices, more or less; nosy: 0 doesn't care, 1 has to see everything;
   shy: 0 to 1, how easily it backs off; own: small things it goes on with meanwhile */
export const ONLOOKER = { wakes: 0.7, nosy: 0.55, shy: 0.4, own: [] };
export const temperOf = p => ({ ...ONLOOKER, ...p.pack.onlooker });
const rnd = (a, b) => a + Math.random() * (b - a);
/* one of { name: weight }, the ones with more weight more often */
const drawn = o => {
  let n = Math.random() * Object.values(o).reduce((a, b) => a + b, 0);
  return Object.keys(o).find(k => (n -= o[k]) < 0) ?? 'look';
};
const STEP = 8; // px between two spots that are tried, at normal size

/* The spot nearest to `from` where p stands clear of the others, going outwards (d). taken: [x, half] of those who will be
   somewhere else soon. Nothing when there is none */
export const clearOf = (p, from, d, taken, [x0, x1], unit = 1) => {
  for (let x = from; x >= x0 && x <= x1; x += d * STEP * unit)
    if (taken.every(([at, half]) => Math.abs(at - x) > half + p.half)) return x;
  return undefined;
};

/* Who has to leave the room between a and b, and where to: whoever stands clear of it stays where it is. l: those who may move.
   Null when there isn't room for that; then all of them have to close up */
export const makeRoom = (l, [a, b], range, others = [], unit = 1) => {
  const mid = (a + b) / 2,
    inside = p => p.x + p.half > a && p.x - p.half < b,
    taken = [...others, ...l.filter(p => !inside(p))].map(p => [p.bound ?? p.x, p.half]),
    to = new Map(),
    far = (p, x) => Math.abs(x - p.x) + ((x - mid) * (p.x - mid) < 0 ? 160 * unit : 0);
  /* the one with the shortest way out goes first, so nobody has to pass another */
  for (const p of l.filter(inside).sort((p, q) => Math.abs(q.x - mid) - Math.abs(p.x - mid))) {
    const spots = [-1, 1]
      .map(d => clearOf(p, d < 0 ? a - p.half - 4 : b + p.half + 4, d, taken, range(p), unit))
      .filter(x => x !== undefined)
      /* rather a longer way on its own side than right through the middle */
      .sort((x, y) => far(p, x) - far(p, y));
    if (!spots.length) return null;
    to.set(p, spots[0]);
    taken.push([spots[0], p.half]);
  }
  return to;
};

export class Onlooker {
  /* scene: what goes on. eyes: gives the x they look at. like: how it is meant, 'scared', 'laugh' or 'dance' */
  constructor(pet, scene, { eyes = () => scene.eyes(), like } = {}) {
    Object.assign(this, { pet, scene, eyes, like, mode: '', next: 0, pressed: 0 });
    this.temper = temperOf(pet);
    this.came = this.backed = false;
  }
  /* its eyes and its head go there, the rest of it stays as it is. Nothing: they come back */
  look(at = this.eyes) {
    const { pet, scene } = this;
    pet.looks = at && (() => (scene.open ? { x: at(), y: scene.pet.y - scene.pet.high * 0.5 } : null));
  }
  /* round to it, when it is behind its back */
  face() {
    const p = this.pet,
      d = this.eyes() - p.x;
    if (Math.abs(d) > p.half * 0.6) p.dir = Math.sign(d);
  }
  stand(state = 'quiet') {
    const p = this.pet;
    p.loop(state === 'idle' ? p.idle() : p.pick(state));
  }
  /* First it has to notice. soon: it stands in the way, so somebody will have told it */
  async notice(soon = false) {
    const p = this.pet,
      { wakes, nosy } = this.temper;
    await p.wait(1000 * (soon ? rnd(0.05, 0.2 + wakes * 0.45) : rnd(0.25, 0.5 + wakes * 1.3)));
    this.look();
    await p.wait(rnd(180, 420));
    if (soon || Math.random() < 0.35 + nosy * 0.6) this.face();
    this.set('look', rnd(1.2, 3) * (0.6 + nosy));
  }
  set(mode, seconds) {
    this.mode = mode;
    this.next = now() + seconds * 1000;
  }
  /* something happened just now: whoever wasn't looking looks up */
  perk() {
    if (this.mode === 'own') return;
    this.set('perk', rnd(0.1, 0.3 + this.temper.wakes * 0.5));
  }
  async walk(x) {
    const p = this.pet;
    this.look(null);
    await p.walk(x, 'calm');
    this.look();
    this.stand();
    await p.wait(rnd(60, 260));
    this.face();
  }
  /* as close as it can get without being in the way. Nothing when that is no closer than it is */
  get closer() {
    const { pet: p, scene: s } = this,
      w = p.world,
      ends = middle(s, w.pets),
      [a, b] = s.kept ? [Math.min(ends[0], s.kept[0]), Math.max(ends[1], s.kept[1])] : ends,
      d = p.x < (a + b) / 2 ? -1 : 1,
      gap = p.half + rnd(4, 16) * w.unit,
      others = w.pets.filter(q => q !== p && !q.gone && q.key === p.key && q.busy !== 'secret').map(q => [q.bound, q.half]),
      x = clearOf(p, d < 0 ? a - gap : b + gap, d, others, p.range(), w.unit);
    return Number.isFinite(x) && Math.abs(p.x - x) > p.half && (p.x - x) * d > 0 ? x : undefined;
  }
  /* where it has to go when it stands in the way. When it is only a little in the way and the next free spot is behind
     somebody else, it stays: nobody climbs over a neighbour for a few pixels */
  get out() {
    const { pet: p, scene: s } = this,
      out = p.world.together.inMiddle(p);
    if (out === undefined || Math.abs(out - p.x) < p.half * 1.5) return out;
    const edge = outside(p, middle(s, p.world.pets), p.range());
    return edge !== undefined && Math.abs(edge - p.x) < p.half * 0.7 ? undefined : out;
  }
  /* a little further off, when there is room behind it */
  get further() {
    const p = this.pet,
      u = p.world.unit,
      d = p.x < this.eyes() ? -1 : 1,
      others = p.world.pets.filter(q => q !== p && !q.gone && q.key === p.key).map(q => [q.bound, q.half]),
      x = p.x + d * rnd(16, 40) * u;
    return clearOf(p, x, d, others, p.range(), u) === x ? x : undefined;
  }
  /* somebody else who only watches, on this ground */
  get mate() {
    const p = this.pet,
      l = p.world.pets.filter(q => q !== p && q.looks && !q.gone && q.key === p.key && Math.abs(q.x - p.x) < 260 * p.world.unit);
    return l.sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
  }
  /* What it does next, asked over and over. Comes back at once when there is nothing new */
  async live() {
    const { pet: p, scene: s, temper } = this,
      { nosy, shy, wakes } = temper,
      w = p.world,
      t = now();
    /* the scene has come its way. Whoever only walks past will be gone in a moment */
    const out = this.out;
    if (out === undefined) this.pressed = 0;
    else if (!this.pressed) this.pressed = t + rnd(250, 500 + wakes * 500);
    else if (t > this.pressed + 2000 || (t > this.pressed && !w.together.passing(p))) {
      this.pressed = 0;
      await this.walk(out);
      this.set('look', rnd(1.5, 4));
      return;
    }
    if (
      s.passes &&
      t > (this.brushed || 0) &&
      w.pets.some(q => q !== p && showOf(q) === s && Math.abs(q.x - p.x) < (q.half + p.half) * 1.3)
    ) {
      /* they run right past it, or over it. That is felt, by some more than by others */
      this.brushed = t + rnd(2500, 6000);
      this.look();
      if (Math.random() < 0.25 + shy) {
        await p.glance('ouch');
        this.stand();
        this.set('look', rnd(1, 3));
      }
      return;
    }
    if (t < this.next) return;
    if (this.like === 'dance' && nosy > 0.4) {
      if (this.mode !== 'dance') {
        this.stand('party');
        this.set('dance', rnd(3, 7));
        return;
      }
    }
    const mate = this.mate,
      own = temper.own.filter(id => p.pack.anims[id]),
      busy = w.pets.some(q => q !== p && q.hushed), // one of them at a time, or nobody looks at the scene any more
      perked = this.mode === 'perk',
      mode = perked
        ? 'look'
        : drawn({
            look: this.mode === 'look' ? 0.1 : 0.4 + nosy,
            away: this.mode === 'away' ? 0 : 0.9 - nosy * 0.6,
            own: own.length && !busy && !w.calm() ? 1.3 * (1 - nosy) : 0,
            mate: mate && this.mode === 'look' ? 0.35 : 0,
            closer: this.came || s.passes || this.like === 'scared' ? 0 : nosy > 0.4 ? nosy * 1.4 : 0,
            back: this.backed || this.like !== 'scared' ? 0 : shy * 1.6,
          });
    if (mode === 'closer' || mode === 'back') {
      const to = this[mode === 'closer' ? 'closer' : 'further'];
      this.came ||= mode === 'closer';
      this.backed ||= mode === 'back';
      if (to !== undefined) await this.walk(to);
      this.set('look', rnd(2, 5) * (0.6 + nosy));
    } else if (mode === 'own') {
      this.look(null);
      this.set('own', 30);
      p.hushed = true;
      await p.play(one(own));
      p.hushed = false;
      this.stand('idle');
      this.set('away', rnd(0.4, 1.5));
    } else if (mode === 'away') {
      this.look(null);
      this.stand('idle');
      this.set('away', rnd(1.6, 4.5) * (1.3 - nosy * 0.6));
    } else if (mode === 'mate') {
      this.look(() => mate.x);
      this.set('mate', rnd(0.8, 1.7));
    } else {
      this.look();
      if (!perked || Math.random() < 0.5) this.face();
      if (this.mode !== 'look' && this.mode !== 'mate' && !perked) this.stand();
      this.set('look', rnd(2, 5) * (0.6 + nosy));
    }
  }
  /* it is over: everybody takes it in for a moment, and no two of them equally long */
  async over() {
    const p = this.pet;
    await p.wait(rnd(100, 500 + this.temper.wakes * 900));
    p.looks = null;
  }
  /* does it have something to say about it? */
  get minds() {
    return this.mode !== 'own' && this.mode !== 'away' && Math.random() < 0.4 + this.temper.nosy * 0.55;
  }
}
/* how far along it is from 0 to 1 when it takes somebody by surprise: some are frightened at once, others wait and see */
export const brave = p => Math.random() > clamp(temperOf(p).shy * 1.3, 0.1, 0.95);
