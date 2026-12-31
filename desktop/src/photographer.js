/* Now and then one of them takes a picture of something special the others do, and asks whether you want it. What is in the picture
   are the last seconds (moments.js): neither whoever takes it nor the camera. */
import { Scene } from '../../player/scene.js';
import { selfie, snap, spotFor } from '../../player/snap.js';
import { going, goings, shotsOf } from './moments.js';
import { seenBest } from './pick.js';
import { theirs } from './pictures/facts.js';
import { BIRD, Reporter } from './reporter.js';

export const REST = 10 * 60e3, // ms between two pictures nobody asked for, twice as long after each one you didn't answer
  TIRED = 3, // times it gets longer
  OFTEN = { egg: 0.35, group: 0.3 }, // how often somebody takes one of what you have seen before
  SELFIE = 0.15, // and how often they take one of themselves after they did something together
  MORE = 60000, // ms after the button was pressed that still belong to it: a film goes on to the end
  LOOKS = [2000, 3600], // ms until somebody has noticed
  STAYS = 60000, // ms the bird waits at most until an easter egg is over
  HEARS = 12000, // and until nobody is told anything anymore
  LATE = 60000, // ms a picture that is owed waits for the bird; then it goes into the book without a question
  LANDS = 6000; // ms until whoever found something in the air is down again and plays what belongs to it

const TAKES = ['photo', 'selfie'], // they take one themselves
  STORY = 'tornmap', // and a part of the story goes into the book by itself, nobody comes or asks
  /* what all of them do together, or what there is only now and then: the first time counts as it does for an easter egg */
  BIG =
    'party birthday newyear heroes race snow campfire fountain bath tower band carol story lullaby ice ride hide goal standoff bathhouse pile tilt vee heist wall shimmer street tempest fountains taller headcount'.split(
      ' ',
    );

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
      !w.together?.inRoom(p) && // they do the same on every screen, and there is no camera on the others
      !(p.dead || p.gone || p.leaving || p.parting || p.held || p.air || p.roof || p.side || p.sink || p.asleep || p.item) &&
      !['held', 'drop', 'thrown', 'secret', 'moment', 'danger', 'play', 'leave', 'sleep'].includes(p.busy)
    );
  });

/* those that say themselves what their picture is, see shot() in player/scene.js: nobody presses the button before that */
export const SHOTS =
  'race snow wake chase fish ice lullaby tower campfire fountain bath ride hat tongue revenge hide goal copy band listen carol story photo yawn share sit huff block unplug soak shock behind shove peck bird spell setfree morning hatjet housecall squatter court dragon'.split(
    ' ',
  );
const waits = on => on?.kind === 'group' && SHOTS.includes(on.id);
const missedIt = on => waits(on) && !on.run.shown;

const /* with friends it is another picture than at home, and the first one counts again */
  along = on => [on.by, ...(on.with || [])].some(theirs),
  keyOf = on => (on.kind === 'egg' ? `${on.by}:${on.id}` : `all:${on.id}`) + (along(on) ? '@' : '');
/* everybody who is in it now */
const castOf = (w, on) => w.pets.filter(p => p === on.run.pet || p.part === on.run);

export class Photographer {
  /* world(): the one there is now   list(): the last seconds   on(): may they?   hush(): but without anybody coming or asking
     known(id, egg): was that seen before   pictured(on): is there a picture of it in the book
     part(on, shots, n): part n of the story has been told
     taken({ by, shots, on, first, quiet }): there is a picture; gives what it became, or nothing when there was nothing to see */
  constructor({
    world,
    list,
    on,
    hush = () => false,
    known,
    pictured = () => true,
    part = () => {},
    taken,
    asking = () => false,
    missed = () => 0,
    dice = Math.random,
    clock = () => performance.now(),
    top = () => 0,
  }) {
    Object.assign(this, { world, list, on, hush, known, pictured, part, taken, asking, missed, dice, clock, top });
    this.last = -Infinity;
    this.runs = new Map(); // what goes on, and what is to become of it
    this.owed = []; // seen for the first time, and nobody has taken it
    this.had = new Map(); // id → the easter eggs it had when we last looked
    this.news = new Set(); // found since the app is open
    this.shot = new Set(); // and those there is a picture of
    this.hits = []; // found by what you did, with nothing going on yet
  }
  get rested() {
    return this.clock() - this.last > REST * 2 ** Math.min(TIRED, this.missed());
  }
  start() {
    this.timer ||= setInterval(() => this.step(), 250);
  }
  stop() {
    this.timer = clearInterval(this.timer);
    this.runs.clear();
    this.owed = [];
    this.hits = [];
  }
  /* What was found just now. Against a wall or up in the sky that is written down before there is anything to see of it. Several at
     once are no finds: a backup was brought back */
  notice(w, now) {
    for (const p of w.pets) {
      const is = p.own?.secrets;
      if (!is) continue;
      const was = this.had.get(p.id),
        fresh = was ? is.filter(id => !was.includes(id)) : [];
      if (was?.length !== is.length || fresh.length) this.had.set(p.id, [...is]);
      if (fresh.length !== 1) continue;
      const on = { kind: 'egg', id: fresh[0], by: p.id, run: { pet: p, open: false } };
      this.news.add(keyOf(on));
      this.hits.push({ on, t: now });
    }
  }
  /* what is known at the beginning, for by the end it has been seen */
  plan(on, now, hush) {
    const key = keyOf(on),
      without = !this.shot.has(key) && !this.pictured(on),
      first = along(on)
        ? without
        : on.kind === 'egg'
          ? !this.shot.has(key) && (!this.known(on.by, on.id) || this.news.has(key))
          : without && BIG.includes(on.id),
      /* found before there were pictures, or when nobody could take one: the next time it is taken */
      often = without ? 1 : OFTEN[on.kind],
      goes = !TAKES.includes(on.id) && on.id !== STORY && (first || (!hush && this.rested && this.dice() < often));
    return {
      ...on,
      on,
      key,
      first: first && !TAKES.includes(on.id),
      at: goes ? now + LOOKS[0] + this.dice() * (LOOKS[1] - LOOKS[0]) : 0,
    };
  }
  step() {
    const w = this.world();
    if (!w || w.empty || w.still) return;
    const now = this.clock(),
      hush = this.hush();
    this.notice(w, now);
    if (!this.on()) {
      this.runs.clear();
      this.owed = [];
      this.hits = [];
      return;
    }
    const all = goings(w);
    for (const on of all) if (!this.runs.has(on.run)) this.runs.set(on.run, this.plan(on, now, hush));
    for (const [run, r] of this.runs) {
      /* whoever stood there with the camera was called away before the button was pressed: somebody else comes */
      const lost = r.who && !r.pressed && !(r.who.scene?.open && r.who.scene.unseen);
      if (all.some(o => o.run === run)) {
        if (lost) Object.assign(r, { who: null, taken: false, at: now });
        if (!r.at || now <= r.at || hush) continue;
        r.at = 0;
        if (this.send(w, r.on, r)) continue;
        /* some walk out in the middle of it, and come back as somebody else: it waits until there is something to see */
        if (this.out(w, run.pet) || (this.bird && r.first)) r.at = now + 500;
        else this.fly(w, r.on, r);
        continue;
      }
      this.runs.delete(run);
      r.shots = shotsOf(this.list(), run); // whoever is still on the way there may take longer than they are kept
      if (r.id === STORY) {
        if (run.told && r.shots.length) this.part(r.on, r.shots, run.part);
        continue;
      }
      /* no goal, no picture: the next time */
      if ((r.first || lost) && !missedIt(r.on)) this.owed.push({ ...r, r, over: now, shots: r.shots });
      if (hush) continue;
      /* they have just taken one of all of them, with the camera on its legs */
      if (r.id === 'photo') {
        const p = w.pets.find(q => q.id === r.by);
        this.show(r.by, r.on);
        /* with friends it goes on with the others, as it does on their screens */
        if (p && !w.together?.inRoom(p)) p.go(() => this.stay(p), 'moment');
      } else if (r.kind === 'group' && r.id !== 'selfie' && !r.taken && this.rested && this.dice() < SELFIE) this.together(w);
    }
    this.hit(w, now);
    this.pay(w, now, hush);
  }
  /* Found by what you did, and then nothing was played: caught again in the air, or there is nothing to play. The picture is of the
     moment itself */
  hit(w, now) {
    this.hits = this.hits.filter(h => {
      const { on } = h,
        key = keyOf(on),
        p = on.run.pet;
      if (this.shot.has(key) || [...this.runs.values(), ...this.owed].some(r => r.key === key)) return false;
      if (!h.shots && now - h.t >= 1000)
        h.shots = this.list()
          .filter(m => m.t > h.t - 1500)
          .map(m => ({ ...m, on }));
      if (now - h.t < LANDS || ['held', 'drop', 'thrown'].includes(p.busy)) return true;
      this.owed.push({ on, key, r: {}, over: now, shots: h.shots || [] });
      return false;
    });
  }
  /* Every easter egg and everything big they do together gets a picture the first time, whatever came in between: it was over before anybody had noticed, whoever went
     there was called away, the bird was somewhere else, or you had the panel open. What it looked like is still known */
  pay(w, now, hush) {
    this.owed = this.owed.filter(o => {
      const { r } = o,
        p = o.on.run.pet;
      if (r.done || r.shows || this.shot.has(o.key) || !o.shots.length) return !!r.shows && !r.done;
      if (r.flies || (r.who?.scene?.open && r.who.scene.unseen)) return true;
      if (hush || w.gone || now - o.over > LATE || !this.flown(w)) {
        this.show(BIRD, o.on, { shots: o.shots, r, quiet: true });
        return true;
      }
      if (!this.bird && !this.waits && !this.asking() && !this.out(w, p)) this.fly(w, o.on, r, o.shots);
      return true;
    });
  }
  flown(w) {
    return !!w.packs?.some(q => q.id === 'bruno');
  }
  /* What the picture shows is only settled when they are done: the best of it may come right after the button was pressed, and what
     moves is there from its beginning to its end */
  async show(by, on, { not, last, shots: had, who, r = {}, quiet } = {}) {
    const at = this.clock();
    if (!quiet) this.last = at;
    r.shows = this.waits = true;
    while (!last && !had && on?.run.open && this.clock() - at < MORE) await new Promise(r => setTimeout(r, 200));
    this.waits = false;
    const now = on ? shotsOf(this.list(), on.run) : this.list(),
      shots = (had || (r.shots?.length > now.length ? r.shots : now)).map(m =>
        m.on?.with?.includes(not) ? { ...m, on: { ...m.on, with: m.on.with.filter(q => q !== not) } } : m,
      );
    const key = on && !TAKES.includes(on.id) && keyOf(on),
      first = !!key && !this.shot.has(key) && (r.first || this.news.has(key));
    /* asked about at once: before the picture is there, somebody might take another one */
    if (key) this.shot.add(key);
    const m = await this.taken({ by, shots, on, last, who, first, quiet });
    if (key && m === null) this.shot.delete(key); // nothing to see in it: the next time
    r.done = true;
  }
  /* whoever asks stands there until you have said something */
  async stay(p) {
    p.loop(p.pack.states.idle[0]); // also while you type: lying low would look as if that were all
    while (this.waits || this.asking()) await p.wait(250);
  }
  /* is there anything to take yet? The button is pressed when there is, and at the latest when it is over */
  ready(on) {
    if (!on.run.open) return true;
    return on.kind === 'egg' ? seenBest(this.list(), on) : !waits(on) || !!on.run.shown;
  }
  /* somebody nearby comes with a camera */
  send(w, on, r = {}) {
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
    Object.assign(r, { taken: true, who: p });
    p.go(async () => {
      const s = (p.scene = new Scene(p));
      s.unseen = true;
      const press = () => {
        r.pressed = true;
        if (!missedIt(on)) this.show(p.id, on, { not: p.id, r });
      };
      await s._(snap(s, at, press, { scene: on.run, ready: () => this.ready(on) }));
      s.close();
      await this.stay(p);
    }, 'play');
    return p;
  }
  out(w, p) {
    const { x0, x1 } = p.view || { x0: -Infinity, x1: Infinity };
    return !!p.gone || p.root?.style.visibility === 'hidden' || p.x < x0 || p.x > x1;
  }
  /* Nobody could: they are alone, all of them are in it, or there is no room for a camera. Then a bird comes, takes it from above, and asks when the
     it is over. had: the pictures of one that is over already */
  async fly(w, on, r = {}, had) {
    if (!on || this.bird) return;
    const p = on.run.pet;
    if (!this.flown(w)) return;
    r.flies = true;
    const bird = (this.bird = new Reporter(w, this.top)),
      from = this.clock();
    let shots = had || [];
    const watch = () => {
      if (missedIt(on)) return !on.run.open;
      const l = shotsOf(this.list(), on.run);
      if (l.length >= shots.length) shots = l;
      return !on.run.open || this.clock() - from > STAYS;
    };
    try {
      /* it looks at whoever it is about, wherever they run */
      const look = () => {
        const l = (on.run.open ? on.run.key?.who || castOf(w, on) : [p]).filter(q => !this.out(w, q));
        return l.length ? l.reduce((x, q) => x + q.x, 0) / l.length : null;
      };
      await bird.come(p, castOf(w, on), look);
      if (had) await bird.click();
      else if (on.run.open) {
        await bird.click(
          () => this.ready(on),
          () => !missedIt(on),
        );
        await bird.over(0, watch);
      }
      if (shots.length && this.on()) {
        /* on nobody's head: where it would come down on somebody it stays up */
        const under = w.pets.some(q => !q.gone && Math.abs(q.x - bird.x) < q.half + 16 * w.unit);
        if (!under) await bird.land(p.gone || p.air || p.roof || p.side ? p.ground.y : p.y);
        /* what they are just being told isn't covered up */
        const began = this.clock();
        let quiet = began;
        await bird.over(0, () => {
          const t = this.clock();
          if (p.bubble && !p.bubble.cloud) quiet = t; // a wish stays for minutes
          return t - quiet > 600 || t - began > HEARS;
        });
        this.show(BIRD, on, { shots, who: () => bird, r });
        await bird.over(0, () => !this.waits && !this.asking());
      }
      await bird.leave();
    } catch {
      // the world is gone, and it with it
    } finally {
      bird.gone();
      this.bird = null;
      r.flies = false;
    }
  }
  /* whoever has a phone holds it up, and the others come over */
  together(w) {
    if (w.together?.room) return; // on this screen only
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
