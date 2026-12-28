/* Now and then one of them takes a picture of something special the others do, and asks whether you want it. What is in the picture
   are the last seconds (moments.js): neither whoever takes it nor the camera. */
import { Scene } from '../../player/scene.js';
import { selfie, snap, spotFor } from '../../player/snap.js';
import { going } from './moments.js';

export const REST = 10 * 60e3, // ms between two pictures nobody asked for, twice as long after each one you didn't answer
  TIRED = 3, // times it gets longer
  OFTEN = { egg: 0.35, group: 0.3 }, // how often somebody takes one of what you have seen before
  SELFIE = 0.15, // and how often they take one of themselves after they did something together
  MORE = 5000, // ms after the button was pressed that may still be the best of it
  LOOKS = [2000, 3600]; // ms until somebody has noticed

const TAKES = ['photo', 'selfie']; // they take one themselves

/* who could walk up with a camera: nobody who is in it, asleep, busy or somewhere else */
export const free = (w, on) =>
  w.pets.filter(p => {
    const lead = on.run.pet,
      part = p.part?.open && p.part,
      only = !part || part.crowd?.has(p);
    return (
      p !== lead &&
      p.key === lead.key &&
      only &&
      !(p.scene?.open && p.scene !== on.run) &&
      !(p.dead || p.gone || p.leaving || p.parting || p.held || p.air || p.roof || p.side || p.sink || p.asleep || p.item) &&
      !['held', 'drop', 'thrown', 'secret', 'moment', 'danger', 'play', 'leave', 'sleep'].includes(p.busy)
    );
  });

export class Photographer {
  /* world(): the one there is now   list(): the last seconds   on(): may they?   known(id, egg): was that seen before
     taken({ by, shots, on }): there is a picture to ask about */
  constructor({
    world,
    list,
    on,
    known,
    taken,
    asking = () => false,
    missed = () => 0,
    dice = Math.random,
    clock = () => performance.now(),
  }) {
    Object.assign(this, { world, list, on, known, taken, asking, missed, dice, clock });
    this.last = -Infinity;
    this.run = null;
  }
  get rested() {
    return this.clock() - this.last > REST * 2 ** Math.min(TIRED, this.missed());
  }
  start() {
    this.timer ||= setInterval(() => this.step(), 250);
  }
  /* what is known at the beginning, for by the end it has been seen */
  step() {
    const w = this.world();
    if (!w || w.empty || w.still || !this.on()) return;
    const on = going(w),
      now = this.clock();
    if (on?.run === this.run?.run) {
      if (this.run?.at && now > this.run.at) {
        this.run.at = 0;
        this.send(w, on);
      }
      return;
    }
    const was = this.run;
    if (on) {
      const fresh = on.kind === 'egg' && !this.known(on.by, on.id),
        goes = !TAKES.includes(on.id) && (fresh || (this.rested && this.dice() < OFTEN[on.kind]));
      this.run = { ...on, at: goes ? now + LOOKS[0] + this.dice() * (LOOKS[1] - LOOKS[0]) : 0 };
      return;
    }
    this.run = null;
    if (!was) return;
    /* they have just taken one of all of them, with the camera on its legs */
    if (was.id === 'photo') {
      const p = w.pets.find(q => q.id === was.by);
      this.show(was.by, was);
      p?.go(() => this.stay(p), 'moment');
    } else if (was.kind === 'group' && was.id !== 'selfie' && !was.taken && this.rested && this.dice() < SELFIE) this.together(w);
  }
  /* What the picture shows is only settled when they are done, or after a few seconds: the best of it may come right after the
     button was pressed */
  async show(by, on, { not, last } = {}) {
    const at = this.clock();
    this.last = at;
    this.waits = true;
    while (!last && on?.run.open && this.clock() - at < MORE) await new Promise(r => setTimeout(r, 200));
    this.waits = false;
    const shots = this.list().map(m =>
      m.on?.with?.includes(not) ? { ...m, on: { ...m.on, with: m.on.with.filter(q => q !== not) } } : m,
    );
    this.taken({ by, shots: on ? shots.filter(m => m.on?.run === on.run) : shots, on, last });
  }
  /* whoever asks stands there until you have said something */
  async stay(p) {
    p.loop(p.pick('quiet'));
    while (this.waits || this.asking()) await p.wait(250);
  }
  /* somebody nearby comes with a camera */
  send(w, on) {
    if (!on) return false;
    const l = free(w, on)
      .map(p => ({ p, at: spotFor(p, on.run) }))
      .filter(q => q.at);
    if (!l.length) return false;
    /* rather somebody who needn't walk through the middle of it */
    const x = on.run.pet.x,
      near = l.filter(q => q.p.x < x === q.at.x < x),
      some = near.length ? near : l,
      { p, at } = some[Math.floor(this.dice() * some.length)];
    if (this.run) this.run.taken = true;
    p.go(async () => {
      const s = (p.scene = new Scene(p));
      s.unseen = true;
      await s._(snap(s, at, () => this.show(p.id, on, { not: p.id })));
      s.close();
      await this.stay(p);
    }, 'play');
    return p;
  }
  /* whoever has a phone holds it up, and the others come over */
  together(w) {
    const p = w.pets.find(q => q.pack.anims.selfie && !q.busy && !q.asleep && !q.air && !q.roof && !q.gone);
    if (!p) return false;
    p.go(async () => {
      const s = (p.scene = new Scene(p)),
        l = s.invite();
      if (!l.length) return;
      s.name = 'selfie';
      await s._(selfie(s, l, () => this.show(p.id, going(w), { last: true })));
      s.close();
      await this.stay(p);
    }, 'moment');
    return p;
  }
}
