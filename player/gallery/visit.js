/* Who walks about in the gallery, and what they do there: they go from picture to picture, look at it, say what they think of it, and
   take pictures of each other. Nothing else: here nobody digs, fishes or puts up a tent. No drawing and no page in here. */
import { anyLook, kingLook, kingOf, lookOf, mascotOf } from './list.js';

const one = l => l[Math.floor(Math.random() * l.length)],
  rnd = (a, b) => a + Math.random() * (b - a),
  mixed = l =>
    l
      .map(x => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map(x => x[1]);

/* What each of them may do in front of a picture. Whatever isn't in here never happens in the gallery, unless you click on somebody */
export const LIKES = {
  cobble: ['hearts', 'ponder', 'nod', 'cheer', 'bow', 'giggle', 'twirl', 'stars', 'read'],
  rollo: ['tap-hearts', 'think-colours', 'think-eyes', 'nod', 'done-cheer', 'bow', 'tickle-giggle', 'idle-front'],
  bruno: ['hearts', 'ponder', 'think', 'nod', 'proud', 'giggle', 'stare'],
  gus: ['hearts', 'think', 'nod', 'proud', 'stare', 'flap'],
  moby: ['hearts', 'ponder', 'nod', 'wave', 'stare'],
  brick: ['hearts', 'ponder', 'nod', 'proud', 'measure', 'click'],
  nimbo: ['hearts', 'ponder', 'nod', 'proud', 'emoji', 'bow'],
  nook: ['hearts', 'think', 'nod', 'wave', 'read'],
};
/* a mascot that came later does what all of them can */
export const likesOf = pack => (LIKES[pack.id] || []).concat(LIKES[pack.id] ? [] : [pack.states.nod, pack.states.tap].flat(2)).filter(id => pack.anims[id]); // prettier-ignore

/* Who is in a room: first those from its own pictures, then those from other rooms, and as long as there are too few, anybody in any
   outfit. here: [donor] in this room, all: everybody, out: the ids of those who are walking about already */
export function company({ here, all, packs, most, out = new Set(), first = all[0] }) {
  const l = [],
    guest = d => {
      const king = d === first,
        pack = king ? kingOf(d, packs) : mascotOf(d, packs);
      return { id: `${pack.id}@${all.indexOf(d)}`, pack: pack.id, of: d.name, ...(king ? kingLook(d, pack) : lookOf(d, pack)) };
    };
  for (const d of [...mixed(here), ...mixed(all.filter(x => !here.includes(x)))]) {
    if (l.length >= most) break;
    const g = guest(d);
    if (!out.has(g.id)) l.push(g);
  }
  /* some of the same kind are welcome, two that look alike aren't */
  for (let n = 0; l.length < most && n < 99; n++) {
    const pack = one(packs),
      look = anyLook(pack),
      id = `${pack.id}@${look.colour}-${look.wear}`.replaceAll('+', '-');
    if (out.has(id) || l.some(g => g.id === id || (g.pack === pack.id && (n < 40 || g.wear === look.wear)))) continue;
    l.push({ id, pack: pack.id, of: '', ...look });
  }
  return l;
}

/* How far somebody reaches to the left and to the right of its feet in what it wears, tail and hat and all, looking that way (dir).
   The width the player counts with is the body alone, and a tail in front of somebody else spoils the picture */
const sizes = new WeakMap();
export function reach(p, dir = p.dir) {
  const { pack } = p,
    { dress } = p.player;
  let r = sizes.get(dress);
  if (!r) {
    const px = pack.draw(pack.states.quiet[0], 0, dress);
    r = [0, 0];
    for (let i = 0; i < px.length; i++)
      if (px[i]) {
        const x = (i % pack.W) - pack.feet.x;
        r = [Math.max(r[0], -x), Math.max(r[1], x)];
      }
    sizes.set(dress, r);
  }
  const [a, b] = r.map(n => n * p.cell);
  return pack.turn === 'flip' && dir * pack.faces < 0 ? [b, a] : [a, b];
}
const widest = p => Math.max(...reach(p));

/* world: with the visitors in it. rooms(): { [place]: [{ x, y, king }] }, the middle of each picture. camera: snap, selfie and beside of
   the player */
export class Visit {
  constructor(world, rooms, camera) {
    Object.assign(this, { world, rooms, camera, due: {}, busy: {}, was: '', aims: new WeakMap() }); // busy: [from, to] on that floor, for a picture that is taken there
    world.together.attend = () => false; // who isn't in it goes on looking at the pictures
    this.timer = setInterval(() => this.tick(), 300);
  }
  stop() {
    clearInterval(this.timer);
  }
  tick() {
    const w = this.world,
      t = performance.now(),
      by = Map.groupBy ? Map.groupBy(w.pets, p => p.ground.place) : new Map();
    if (!Map.groupBy) for (const p of w.pets) by.set(p.ground.place, [...(by.get(p.ground.place) || []), p]);
    for (const p of w.pets) p.nextAt = Infinity; // nothing of what it does at home
    if (w.still || globalThis.document?.hidden) return;
    for (const [place, pets] of by) {
      const pictures = this.rooms()[place];
      if (!pictures?.length) continue;
      if (!pets.some(p => p.scene || p.busy === 'group')) delete this.busy[place];
      this.due[place] ??= t + rnd(9000, 15000);
      if (t > this.due[place] && pets.length > 1) {
        this.due[place] = t + rnd(20000, 38000);
        this.together(pets, pictures);
      }
      for (const p of pets) if (!p.busy && w.free(p)) this.look(p, pictures);
    }
  }
  calm(p) {
    p.loop(p.pack.states.quiet[0]);
  }
  /* how much room there is between it and the next one when it stands there, less than nothing when one covers the other. In a scene
     somebody goes where the scene wants, not where they were about to go */
  gap(p, x) {
    const at = o => (['secret', 'group'].includes(o.busy) ? o.bound : (this.aims.get(o) ?? o.bound)),
      mine = widest(p);
    return this.world.pets.reduce(
      (n, o) => (o === p || o.key !== p.key ? n : Math.min(n, Math.abs(at(o) - x) - mine - widest(o))),
      1e4,
    );
  }
  /* whether it covers nobody there, and isn't in a picture that is being taken */
  clear(p, x) {
    const [from, to] = this.busy[p.ground.place] || [0, 0],
      mine = widest(p);
    return !(from < to && x > from - mine && x < to + mine) && this.gap(p, x) >= 0;
  }
  /* the spots from x outwards, no further off than that */
  *spots(p, x, far) {
    const [a, b] = p.range(),
      step = 8 * this.world.unit;
    for (let d = 0; d <= far; d += step) for (const at of [x + d, x - d]) if (at >= a && at <= b) yield at;
  }
  /* the nearest one where that is so. null: there is none */
  spot(p, x, far) {
    for (const at of this.spots(p, x, far)) if (this.clear(p, at)) return at;
    return null;
  }
  /* on a full floor: where there is the most room */
  roomiest(p) {
    const [a, b] = p.range();
    return [...this.spots(p, p.x, b - a)].reduce((m, at) => (this.gap(p, at) > this.gap(p, m) ? at : m), p.x);
  }
  /* goes to a picture nobody stands in front of, looks at it, and does something about it */
  look(p, pictures) {
    const near = [...pictures]
        .filter(q => q !== p.sees)
        .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))
        .map(q => [q, this.spot(p, q.x + rnd(-0.4, 0.4) * p.half, p.half)])
        .filter(([, at]) => at !== null)
        .slice(0, 5),
      /* nowhere to go: it looks at the same one again, or makes room for somebody */
      [q, to] = one(near) || [p.sees || one(pictures), this.spot(p, p.x, p.range()[1] - p.range()[0]) ?? this.roomiest(p)];
    p.sees = q;
    this.aims.set(p, to); // it doesn't set off at once, and until then nobody else goes there
    p.go(async () => {
      await p.wait(rnd(0, 900));
      await p.walk(to, 'walk');
      this.aims.delete(p);
      if (Math.abs(q.x - p.x) > 6) p.dir = Math.sign(q.x - p.x);
      p.looks = () => q;
      this.calm(p);
      await p.wait(rnd(1800, 4200));
      await this.react(p, q);
      this.calm(p);
      await p.wait(rnd(1200, 3500));
      if (Math.random() < 0.35) await this.react(p, q);
      this.calm(p);
    }, 'gallery');
  }
  /* not twice the same after each other, and a bow in front of the king */
  async react(p, q) {
    if (q?.king && Math.random() < 0.6) return p.act(p.id.endsWith('@0') ? 'thanks' : 'homage');
    const l = likesOf(p.pack),
      id = one(l.filter(x => x !== p.did)) || l[0];
    p.did = id;
    if (id) await p.play(id);
  }
  together(pets, pictures) {
    const w = this.world,
      free = pets.filter(p => w.free(p) && !p.parting),
      kinds = ['photo', 'photo', 'selfie', 'selfie', 'meet', ...(free.length > 2 ? ['group', 'group'] : [])],
      kind = one(kinds.filter(k => k !== this.was)),
      lead = one(free);
    if (free.length < 2 || w.pets.some(p => p.ground.place === lead.ground.place && ['secret', 'group'].includes(p.busy))) return;
    this.was = kind;
    w.scene(s => this[kind](s, pictures), { lead });
  }
  /* the nearest others, as many as that */
  ask(s, most) {
    const me = s.pet,
      l = this.world.together
        .others(me, true)
        .filter(p => p.key === me.key)
        .sort((a, b) => Math.abs(a.x - me.x) - Math.abs(b.x - me.x));
    return l.slice(0, most).flatMap(p => s.invite(true, p));
  }
  /* they stand in a row in front of a picture, and one of them takes it */
  async pose(s, l, pictures) {
    const p = s.pet,
      [a, b] = [Math.min, Math.max].map((f, i) => p.range()[i] + (i ? -1 : 1) * 40 * s.u),
      /* all of them look the way the camera will be, and nobody's tail is in front of the next one */
      dir = Math.sign(p.x - l.reduce((n, g) => n + g.pet.x, 0) / l.length) || 1,
      size = g => reach(g.pet, dir),
      wide = l.reduce((n, g) => n + size(g)[0] + size(g)[1], 0),
      fits = pictures.filter(q => q.x - wide / 2 > a && q.x + wide / 2 < b),
      q = one([...(fits.length ? fits : pictures)].sort((x, y) => Math.abs(x.x - p.x) - Math.abs(y.x - p.x)).slice(0, 3)),
      row = [...l].sort((x, y) => x.pet.x - y.pet.x);
    let x = Math.max(p.ground.x0 + 4, Math.min(p.ground.x1 - 4 - wide, q.x - wide / 2));
    const ends = [x, x + wide],
      { place } = p.ground;
    /* whoever stands there and isn't in it goes on to another picture */
    this.busy[place] = [ends[0] - 60 * s.u, ends[1] + 60 * s.u];
    for (const o of this.world.pets)
      if (o.busy === 'gallery' && o.key === p.key && o.x > this.busy[place][0] && o.x < this.busy[place][1])
        this.look(o, pictures);
    await s.all(
      row.map(g => {
        const [left, right] = size(g),
          at = x + left;
        x += left + right;
        return g.do(async z => {
          await z.walk(at, 'walk');
          z.dir = dir;
          this.calm(z);
        }, 14000);
      }),
    );
    const spot = this.camera.beside(p, ends);
    if (!spot || l.some(g => !g.here)) return;
    if (-spot.d !== dir) s.each(l, z => (z.dir = -spot.d));
    await this.camera.snap(s, spot, () => {});
  }
  async photo(s, pictures) {
    const l = this.ask(s, 1),
      z = l[0];
    if (!z) return;
    setTimeout(() => s.open && z.do(q => (q.loop(q.pick('party')), q.wait(1))), 2600);
    await this.pose(s, l, pictures);
    z.do(q => this.react(q));
    await this.react(s.pet);
  }
  async group(s, pictures) {
    const l = this.ask(s, 4);
    if (l.length < 2) return;
    await this.pose(s, l, pictures);
    s.each(l, q => this.react(q));
    await this.react(s.pet);
  }
  /* side by side around the one it is about, where there is room for all of them */
  async close(s, l) {
    const p = s.pet,
      [a, b] = p.range(),
      row = [p, ...l.map(g => g.pet)].sort((x, y) => x.x - y.x),
      me = row.indexOf(p),
      dirs = row.map((_, i) => (i < me || (i === me && me < row.length - 1) ? 1 : -1)),
      size = row.map((q, i) => reach(q, dirs[i])),
      wide = size.reduce((n, r) => n + r[0] + r[1], 0);
    let x = Math.max(a - p.half, Math.min(b + p.half - wide, p.x - wide / 2));
    this.busy[p.ground.place] = [x, x + wide];
    for (const o of this.world.pets)
      if (o.busy === 'gallery' && o.key === p.key && !this.clear(o, o.x)) this.look(o, this.rooms()[p.ground.place]);
    const go = row.map((q, i) => {
      const at = x + size[i][0];
      x += size[i][0] + size[i][1];
      return async z => {
        await z.walk(at, 'walk');
        z.dir = dirs[i];
        this.calm(z);
      };
    });
    await s.all(row.map((q, i) => (q === p ? go[i](p) : l.find(g => g.pet === q).do(go[i], 14000))));
  }
  async selfie(s) {
    const l = this.ask(s, 1 + Math.floor(Math.random() * 2));
    if (!l.length) return;
    await this.close(s, l);
    await this.camera.selfie(s, l, () => {}, true);
    s.each(l, q => this.react(q));
    await this.react(s.pet);
  }
  /* two who run into each other */
  async meet(s) {
    const [g] = this.ask(s, 1);
    if (!g) return;
    await this.close(s, [g]);
    const hi = q => q.play(q.pack.anims.wave ? 'wave' : q.pick('hello'));
    await s.all([hi(s.pet), g.do(q => ((q.dir = Math.sign(s.pet.x - q.x) || -1), hi(q)))]);
    await s.all([s.pet.act('nod'), g.do(q => this.react(q))]);
  }
}
