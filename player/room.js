/* What they do between two scenes while friends' mascots are here. It has to be the same on every screen, without anybody sending
   where a mascot is: that depends on how wide a screen is, and would lag. So nothing in here is by chance. Everything comes from the
   number of the room and the clock they share, and whoever comes later, or was away, is right in step again.

   They all stand on one stage, the floor. A turn is TURN long: each time they stand together somewhere else, in another order.
   In between each of them does something small now and then. */
import { clamp, luckOf } from './rules.js';

export const TURN = 50_000, // ms until they stand somewhere else
  SMALL = 8000, // ms from one small thing of a mascot to its next
  NEAR = 24; // drawn pixels: closer to its place than that it stays where it is

/* Where they stand, from 0 at the left end of the stage: [{ x, half }] for these halves, in this order. luck(what): 0 to 1 */
export function places(halves, wide, luck) {
  const gap = halves.map((_, i) => 1.15 + luck(`gap${i}`) * 0.9),
    size = i => halves[i] * 2 * gap[i],
    all = halves.reduce((n, _, i) => n + size(i), 0),
    k = Math.min(1, wide / Math.max(1, all));
  let x = (wide - all * k) * luck('where');
  return halves.map((half, i) => {
    const at = x + (size(i) * k) / 2;
    x += size(i) * k;
    return clamp(at, Math.min(half, wide / 2), Math.max(wide - half, wide / 2));
  });
}
/* the same list in another order, the same one for the same luck */
export const mixed = (list, luck) =>
  list
    .map((x, i) => [luck(`order${i}`), i, x])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(x => x[2]);

export class Room {
  constructor(together) {
    this.t = together;
    this.on = ''; // the key of the stage
  }
  get w() {
    return this.t.world;
  }
  /* { ids, rests, seed, clock() }, or nothing where the host has no such clock */
  get now() {
    const r = this.t.room;
    return r?.clock ? r : null;
  }
  luck(...what) {
    return luckOf(this.now.seed, what.join(':'));
  }
  pets(rests = false) {
    const { room } = this.t;
    return room.ids
      .filter(id => !!room.rests?.includes(id) === rests)
      .map(id => this.w.pets.find(p => p.id === id && !p.gone))
      .filter(Boolean);
  }
  grounds(p) {
    const l = this.w.standing(p).filter(s => !s.hang),
      floors = l.filter(s => s.place === 'floor');
    return floors.length ? floors : l.some(s => !s.high) ? l.filter(s => !s.high) : l;
  }
  /* The floor. With several screens the one yours is on, and there they stay as long as it is there */
  stage(p) {
    const l = this.grounds(p),
      size = s => s.x1 - s.x0,
      most = Math.max(...l.map(size)),
      mine = this.w.pets.find(q => !q.friend && this.t.inRoom(q));
    const s =
      l.find(s => s.key === this.on && size(s) > Math.min(most * 0.4, 500 * this.w.unit)) ||
      l.find(s => s.key === mine?.key && size(s) > most * 0.4) ||
      l.find(s => size(s) === most);
    this.on = s?.key || '';
    return s;
  }
  /* you have put yours down on another screen: everybody comes along */
  moved(p) {
    if (this.now && !p.friend && this.t.inRoom(p) && this.grounds(p).some(s => s.key === p.key)) this.on = p.key;
  }
  /* where this one stands in turn k */
  seat(p, k) {
    const s = this.stage(p),
      l = mixed(this.pets(), x => this.luck(k, x)),
      n = l.indexOf(p);
    if (!s || n < 0) return undefined;
    const [a, b] = s.pad || [0, 0];
    return s.x0 + a + places(l.map(q => q.half), s.x1 - s.x0 - a - b, x => this.luck(k, x))[n]; // prettier-ignore
  }
  /* whoever is away naps at the right end, out of the way */
  bed(p) {
    const s = this.stage(p);
    let x = s.x1 - (s.pad?.[1] || 0);
    for (const q of this.pets(true)) {
      if (q === p) return Math.max(s.x0 + p.half, x - p.half);
      x -= q.half * 2.1;
    }
    return p.x;
  }
  /* over there, from wherever it is */
  async to(p, x, how) {
    const s = this.stage(p);
    if (!s) return;
    if (p.roof) await p.down();
    if (p.key !== s.key) await p.jump(s, x);
    if (p.key === s.key && Math.abs(p.x - x) > 4) await p.walk(x, how);
  }
  /* true when it was its turn to think in here: then it does nothing else by itself */
  think(p) {
    const { w } = this;
    if (!this.now || !this.t.inRoom(p)) return false;
    if (this.t.resting(p)) {
      if (!p.friend) return false; // yours keeps you company while you work
      if (p.asleep || p.busy || p.status !== 'idle' || w.still) return true;
      const x = this.bed(p);
      if (p.key === this.on && Math.abs(p.x - x) < NEAR * w.unit) p.sleep();
      else p.go(() => this.to(p, x));
      p.dozed = true;
      return true;
    }
    if (p.asleep) {
      if (p.dozed) p.go(() => p.back());
      p.dozed = false;
      return true;
    }
    if (p.busy || p.status !== 'idle') return true;
    if (p.food) return void p.go(() => p.dine()) || true;
    if (w.still || w.calm() || this.t.hush?.open) return true;
    /* an easter egg comes from whoever has it: yours from here, and the others hear of it */
    if (!p.friend && !this.playing && (w.odds.due('fresh') || w.odds.due('egg')) && p.secret()) return true;
    const t = this.now.clock(),
      i = this.now.ids.indexOf(p.id),
      turn = Math.floor(t / TURN),
      /* not all of them at once */
      k = t - turn * TURN > this.luck(turn, 'sets off', i) * TURN * 0.08 ? turn : turn - 1,
      x = this.seat(p, k);
    if (x === undefined) return true;
    if (p.key !== this.on || Math.abs(p.x - x) > NEAR * w.unit) {
      p.go(async () => {
        await this.to(p, x, this.luck(k, 'runs', i) < 0.3 ? 'run' : undefined);
        const q = this.beside(p);
        if (q) p.dir = q.x < p.x ? -1 : 1;
        p.loop(p.idle());
      });
      return true;
    }
    const n = Math.floor((t + i * 2300) / SMALL);
    if (p.did === n) return true;
    const late = p.did === undefined || (t + i * 2300) % SMALL > 2500; // the others are nearly through with it
    p.did = n;
    if (!late) this.small(p, n, i);
    return true;
  }
  /* Do they stand where they do on every screen? A scene that begins on the way there begins with everybody somewhere else on each of
     them, and looks like another one */
  get settled() {
    const t = this.now?.clock() || 0,
      part = (t % TURN) / TURN,
      l = this.pets();
    return (
      part > 0.25 &&
      part < 0.85 &&
      l.every(
        p => p.key !== this.on || Math.abs(p.x - this.seat(p, Math.floor(t / TURN))) < NEAR * 2 * this.w.unit || p.held || p.air,
      )
    );
  }
  /* is something going on that is for everybody? */
  get playing() {
    return this.w.pets.some(p => this.t.inRoom(p) && (p.scene?.shared || p.scene?.secret));
  }
  /* who stands next to it */
  beside(p) {
    return this.pets()
      .filter(q => q !== p && q.key === p.key)
      .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
  }
  small(p, n, i) {
    const r = this.luck(n, 'small', i),
      from = l => l[Math.floor(this.luck(n, 'which', i) * l.length)],
      { states } = p.pack,
      play = (q, id) => q.go(async () => (await q.play(id), await q.back()));
    if (r < 0.3) return;
    if (r < 0.7) return void play(p, from(states.moment || states.idle));
    /* something for the one beside it, who answers */
    const q = this.beside(p),
      kind = from(['hello', 'meet', 'tickle', 'meet'].filter(x => states[x]));
    if (!q || q.busy || q.asleep || q.held || q.air || !kind) return void play(p, from(states.idle));
    p.dir = q.x < p.x ? -1 : 1;
    play(p, states[kind][0]);
    q.go(async () => {
      q.dir = p.x < q.x ? -1 : 1;
      q.loop(q.idle());
      await q.wait(900);
      await q.play((q.pack.states[kind === 'tickle' ? 'tickle' : 'meet'] || q.pack.states.idle)[0]);
      await q.back();
    });
  }
}
