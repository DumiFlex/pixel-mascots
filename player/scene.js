/* The stage for a secret. Everything a scene puts on it goes away by itself when the scene ends or is interrupted,
   and an interrupted scene never goes on: whatever it waits for simply never happens.
   Distances are in screen pixels; `u` is the size of one drawn pixel. */
import { NEVER, crisp, ease, el, lerp, now, cellOf } from './util.js';
import { one, clamp } from './rules.js';
import { paint } from './animator.js';
import { Little } from './little.js';
import { Visitor } from './visitor.js';
import { GROUP } from './together.js';
import { Water } from './water.js';
import { aside } from './pranks.js';
import { RARE } from './odds.js';
import { luckOf } from './rules.js';

/* how anybody at all takes it: what it does (a state), and a word */
export const WATCHES = {
  notice: ['meet', '!'],
  warn: ['hello', '$!'],
  ouch: ['scared'],
  blame: ['snubbed', 'Again?'],
  gotcha: ['meet', 'Aha!'],
  laugh: ['tickle'],
};

export class Scene {
  constructor(pet) {
    this.pet = pet;
    this.world = pet.world;
    this.run = pet.run;
    this.open = true;
    this.parts = new Set();
    this.extras = new Set();
    this.guests = [];
    this.crowd = new Set(); // those of them who only watch
    this.kept = null; // [from, to]: they stay out of there
    this.thief = null; // who steals the show
    this.eyes = () => pet.x; // where they look
    this.apart = null; // who is part of it, but from further off
    this.key = null; // what makes the picture of it, see shot()
    this.risks = [];
    this.steps = new Set();
    this.timers = new Set();
    this.shared = this.world.together.sharing(pet); // played on friends' screens as well
    this.drawn = {}; // how often luck was asked for what
  }
  /* 0 to 1, for what decides how a scene goes: who wins, falls, or is picked. What only sparkles takes Math.random(). On every
     screen that plays this scene the same comes out, so say what it is for, and for whom where they all ask at once */
  luck(what, p = null) {
    if (!this.shared) return Math.random();
    const k = `${what}:${p ? this.shared.cast.indexOf((p.pet || p).id) : ''}`;
    this.drawn[k] = (this.drawn[k] || 0) + 1;
    return luckOf(this.shared.luck, `${k}:${this.drawn[k]}`);
  }
  between(a, b, what, p) {
    return a + this.luck(what, p) * (b - a);
  }
  /* one of these mascots or guests, whatever order they happen to stand in here */
  pickOne(what, list) {
    const at = x => this.shared.cast.indexOf((x.pet || x).id),
      l = this.shared ? [...list].sort((a, b) => at(a) - at(b)) : list;
    return l[Math.floor(this.luck(what) * l.length)];
  }
  /* the same list in another order */
  mixed(what, list) {
    const at = x => this.shared.cast.indexOf((x.pet || x).id),
      l = this.shared ? [...list].sort((a, b) => at(a) - at(b)) : [...list];
    return l
      .map(x => [this.luck(what), x])
      .sort((a, b) => a[0] - b[0])
      .map(x => x[1]);
  }
  rare(id) {
    return this.shared ? this.luck(id) < RARE[id].chance : this.world.odds.rare(id, this.asked);
  }
  get still() {
    return this.world.still;
  }
  get u() {
    return this.world.unit;
  }
  get w() {
    return this.world.layer.clientWidth;
  }
  get h() {
    return this.world.layer.clientHeight;
  }
  get ground() {
    return this.pet.ground;
  }
  /* This is it, the moment somebody who missed it has to see: whoever keeps a picture of the scene takes it from here until
     endShot(). who, things: what has to be in it, or nobody would know what happened. Whoever else is there gets what room is left */
  shot(who = [], ...things) {
    this.key = { who: [who].flat().filter(Boolean), things: things.flat().filter(Boolean).map(x => x.el || x) }; // prettier-ignore
    this.shown = true;
  }
  endShot() {
    this.key = null;
  }
  /* The high point, when there is one: it doesn't come every time, so shot() is for when it doesn't */
  best(who, ...things) {
    this.shot(who, ...things);
    this.key.best = true;
  }
  /* the same for as long as ok() says so, whenever that is */
  shotWhile(ok, ...what) {
    let on = false;
    this.tick(() => {
      const is = !!ok();
      if (is && !on) this.shot(...what);
      if (!is && on) this.endShot();
      on = is;
      return true;
    });
  }
  /* ---- how far it can go: `w` and `h` are all screens together, and those need not be as high as each other ---- */
  /* the one screen the mascot is on, all of the page when it is a page */
  get screen() {
    return this.world.screen(this.pet.x, this.ground.y - 1);
  }
  /* From where to where something can fly past at this height, as far as you see it: x0 and x1. Ask before the
     mascot leaves. half: how far it reaches up and down, for something so large that it would be cut off on the next screen */
  sky(y, half) {
    const { y0, y1 } = this.screen;
    return this.world.view(this.pet.x, clamp(y, y0 + 1, y1 - 1), half);
  }
  /* so far down from the top of its screen to its feet, 0 to 1 */
  down(k) {
    return lerp(this.screen.y0, this.ground.y, k);
  }
  /* somewhere to drop something from: { x, y }, at the top of any of the screens */
  above() {
    const x = Math.random() * this.w,
      s = this.world.screen(x, this.ground.y - 1);
    return { x: clamp(x, s.x0, s.x1), y: s.y0 };
  }
  /* where a crowd can stand: the floor of every screen, each at its own height, or only the edge it is on when that is up on a window */
  get grounds() {
    const w = this.world,
      s = this.ground;
    if (!w.screens?.()?.length) return [{ x0: 0, x1: this.w, y: s.y }];
    return s.place === 'floor' ? w.surfaces().filter(q => q.place === 'floor') : [s];
  }
  /* which side of what you see it is nearer to: -1 for the left one */
  get wall() {
    const { x0, x1 } = this.pet.view;
    return this.pet.x < (x0 + x1) / 2 ? -1 : 1;
  }
  /* is there anything on the stage besides the mascot? */
  get busy() {
    return !!(this.parts.size || this.extras.size || this.guests.length || this.steps.size || this.risks.length);
  }
  found() {} // for a secret you have to do something for
  /* what it had is eaten, popped or gone: it doesn't get that back when this is interrupted */
  used() {
    this.pet.holding = null;
  }
  _(p) {
    return Promise.resolve(p).then(v => (this.open ? v : NEVER));
  }
  all(list) {
    return this._(Promise.all(list));
  }
  wait(ms) {
    return this._(new Promise(ok => setTimeout(ok, this.still ? Math.min(ms, 300) : ms)));
  }
  every(ms, fn) {
    if (!this.still) this.timers.add(setInterval(fn, ms));
  }
  /* ---- what is heard ---- */
  sound(name, o) {
    this.world.sounds.effect(name, { x: this.pet.x, asked: this.pet.answers, scene: this, ...o });
  }
  /* somebody says something: a word shows up, and you hear whose it is */
  voice(p, { as, ...o } = {}) {
    const has = p.pack.sounds?.make || {},
      name = as || ['hm', 'mutter', 'coo', 'grunt'].find(n => has[n]);
    if (name) this.sound(name, { by: p, x: p.x, loud: 0.6, ...o });
  }
  /* music under it, for as long as the scene lasts or until stop(), see score() in sound.js */
  music(name, o) {
    const m = this.world.sounds.score(name, { asked: this.pet.answers, ...o });
    this.risks.push(() => m.stop());
    return m;
  }
  /* these make no noise of their own for now, gives what ends that */
  mute(pets) {
    const { muted } = this.world.sounds,
      off = () => pets.forEach(p => muted.delete(p));
    for (const p of pets) muted.add(p);
    this.risks.push(off);
    return off;
  }
  /* somebody walks into this: what was playing breaks off, and he brings a tune of his own */
  enter(q) {
    if (this.entered) return;
    this.entered = q;
    this.world.sounds.enter(q, this.pet.answers);
  }
  /* ---- the mascot itself ---- */
  play(id, o) {
    return this._(this.pet.play(id, o));
  }
  set(id, o) {
    this.pet.loop(id, o);
  }
  walk(x, move) {
    return this._(this.pet.walk(x, move));
  }
  jump(surface, x, o) {
    return this._(this.pet.jump(surface, x, o));
  }
  duck() {
    return this._(this.pet.duck());
  }
  rise() {
    return this._(this.pet.rise());
  }
  /* flies there, for whoever has wings */
  fly(x, y) {
    this.pet.air = true;
    this.pet.on = '';
    return this._(this.pet.flap(x, y));
  }
  /* into the side of the window, for whoever has `pane` in the pack */
  pane() {
    return this._(this.pet.pane());
  }
  /* It leaves the ground: up and along, in drawn pixels, to the side with more room and never higher than the drawing fits under
     the top of the window, nor the drawing `big` that comes next. Gives the side */
  async soar(id, { up = 80, along = 90, ms = 2200, big = id, side = this.side(along * this.u + this.pet.half * 2) } = {}) {
    const p = this.pet,
      { x: x0, y: y0 } = p,
      wide = Math.max(p.half, p.front(id, 0)),
      x1 = this.inside(x0 + side * along * this.u, wide),
      y1 = Math.min(y0, Math.max(p.view.y0 + p.crestOf(big) + 2 * this.u, y0 - up * this.u));
    p.dir = side;
    this.show(x0, y0);
    this.set(id);
    await this.carry(ms, t => {
      p.x = lerp(x0, x1, t);
      p.y = lerp(y0, y1, ease(t));
    });
    return side;
  }
  /* To the side of what can be seen until a drawing touches it there, `speed` drawn pixels a second. Gives the side, and
     hold(id, f), where it has to be for that frame of another drawing to touch it too */
  async glass(id, { up = 60, speed = 110, pace = t => t, big = id, clear = this.pet.half * 5 } = {}) {
    const p = this.pet,
      { x: x0, y: y0 } = p,
      { x0: a, x1: b } = p.view,
      sides = b - x0 < x0 - a ? [1, -1] : [-1, 1], // the nearer one, unless it stands right in front of it
      side = sides.find(k => (k > 0 ? b - x0 : x0 - a) > clear) || sides[1],
      hold = (what, f) => (side > 0 ? p.view.x1 : p.view.x0) - side * p.front(what, f),
      y1 = p.air ? y0 : Math.min(y0, Math.max(p.view.y0 + p.crestOf(big) + 2 * this.u, y0 - up * this.u));
    p.dir = side;
    this.show(x0, y0);
    this.set(id);
    const far = Math.abs(hold(id, 0) - x0);
    await this.carry(clamp((far / this.u / speed) * 1000, 700, 6000), t => {
      const id = p.player.id; // the pack may have moved on to another picture
      p.x = lerp(x0, hold(id, Math.floor(p.player.f) % p.pack.total(id)), pace(t));
      p.y = lerp(y0, y1, ease(Math.min(1, t * 1.6)));
    });
    return { side, hold };
  }
  /* Plays `id` against the wall it has come to, touching it in every picture. move(f, n) is told that it is n pictures further and
     gives how far it goes down for that, in drawn pixels; true says that it lets go here. It ends on what is below as well */
  async cling(id, hold, move) {
    const p = this.pet;
    let on = null;
    p.play(id, { stay: [p.pack.total(id) - 8, p.pack.total(id) - 1] }); // it goes on moving until it is down
    await this._(
      p.each(n => {
        if (p.player.id !== id) return true;
        const f = Math.floor(p.player.f),
          y = p.y,
          down = move(Math.min(f, p.pack.total(id) - 1), n);
        p.x = hold(id, Math.min(f, p.pack.total(id) - 1));
        if (down === true) return true;
        p.y += (down || 0) * this.u;
        on = this.world
          .standing(p)
          .filter(q => !q.hang && p.x >= q.x0 - 4 && p.x <= q.x1 + 4 && y <= q.y + 3 && p.y >= q.y)
          .sort((a, b) => a.y - b.y)[0];
        return !!on || p.y > this.world.bottom(p.x);
      }),
    );
    if (on) p.land(on, p.x);
    return on;
  }
  /* Plays `id` on the ground beside the wall and keeps as far off it as the drawing needs; at the end it stands where there is room */
  async beside(id, side, hold) {
    const p = this.pet,
      n = p.pack.total(id),
      x0 = p.x,
      [a, b] = p.range(),
      x1 = clamp(x0, a, b),
      done = p.play(id);
    p.x = side > 0 ? Math.min(x0, hold(id, 0)) : Math.max(x0, hold(id, 0));
    p.each(() => {
      if (!this.open || p.player.id !== id) return true;
      const f = Math.min(n - 1, Math.floor(p.player.f)),
        off = hold(id, f),
        x = lerp(x0, x1, ease(clamp((f - n * 0.55) / (n * 0.35), 0, 1)));
      p.x = side > 0 ? Math.min(x, off) : Math.max(x, off);
      return false;
    });
    await this._(done);
    p.x = x1;
  }
  /* It comes down onto the first thing below it, with the drawing `id`. fast: the most it falls in a second, in drawn pixels, for
     somebody who only sinks. stay: the frames it goes round between once it is that far */
  async descend(id, { fast = 1e9, stay } = {}) {
    const p = this.pet,
      y0 = p.y;
    let v = 0,
      s = null;
    if (stay) p.play(id, { stay });
    else if (id) this.set(id);
    await this._(
      p.every(dt => {
        const y = p.y;
        v = Math.min(v + 2400 * dt, fast * this.u);
        p.y += v * dt;
        s = this.world
          .standing(p)
          .filter(q => !q.hang && p.x >= q.x0 - 4 && p.x <= q.x1 + 4 && y <= q.y + 3 && p.y >= q.y)
          .sort((a, b) => a.y - b.y)[0];
        return !!s || p.y > this.world.bottom(p.x);
      }),
    );
    p.land(s || this.world.surface('floor', p.x), p.x);
    return (p.y - y0) / this.u;
  }
  quake(force = 1) {
    this.world.sounds.effect('boom', { x: this.pet.x });
    this.world.quake(this.pet, force, true);
  }
  stand() {
    return this._(this.pet.down());
  } // off the ceiling first, if that is where it is
  say(text, ms) {
    this.pet.say(this.pet.called(text), null, ms);
  }
  /* What somebody in the scene says, in a bubble. Loose letters (bit) are for noises. who can be anything with x and y, its
     top in the middle, that isn't a mascot itself */
  says(who, text, ms = 1400, o) {
    if (who.say) {
      who.say(text, null, ms);
      this.voice(who, o);
      return;
    }
    const w = this.world;
    if (!w.settings.bubbles) return;
    const e = el('div', 'pxm-extra pxm-say pxm-tail', w.layer);
    e.setAttribute('role', 'status');
    e.textContent = w.line(text);
    e.style.setProperty('--far', '7px');
    this.parts.add(e);
    this.tick(() => {
      const wide = e.offsetWidth,
        v = w.view(who.x, who.y),
        x = clamp(who.x - wide / 2, v.x0 + 6, Math.max(v.x0, v.x1 - wide - 12) + 6);
      e.style.setProperty('--at', `${clamp(who.x - x, 14, wide - 14)}px`);
      e.style.transform = `translate(${Math.round(x)}px,${Math.round(Math.max(v.y0 + 6, who.y - e.offsetHeight - 8))}px)`;
      return e.isConnected;
    });
    this.wait(ms).then(() => this.drop(e, 200));
  }
  hide() {
    this.pet.gone = true;
  }
  show(x, y) {
    const p = this.pet;
    if (p.gone) p.player.forget();
    p.gone = false;
    p.sink = 0;
    p.side = 0;
    if (x !== undefined) p.x = x;
    if (y !== undefined) {
      p.y = y;
      p.air = true;
      p.on = '';
    }
  }
  land(surface, x) {
    this.pet.land(surface, x);
  }
  /* moves it by hand: fn gets 0 to 1 */
  carry(ms, fn) {
    return this._(this.pet.over(ms, fn));
  }
  async sizes(list, ms = 110) {
    for (const k of list) {
      this.pet.size = k;
      await this.wait(this.still ? 0 : ms);
    }
  }
  side(room = 90) {
    const s = this.ground;
    return this.pet.x + room > s.x1 ? -1 : this.pet.x - room < s.x0 ? 1 : this.pet.x > (s.x0 + s.x1) / 2 ? -1 : 1;
  } // the side with more room
  inside(x, room = 20) {
    const s = this.ground;
    return clamp(x, s.x0 + room, Math.max(s.x0 + room, s.x1 - room));
  }
  /* how far something falls that comes down at x from this height: onto the first edge below it, of a window or of the floor. What
     goes further would lie in front of the taskbar, or beside the screen */
  floor(x, y) {
    const l = this.world.standing(this.pet).filter(s => !s.hang && x >= s.x0 && x <= s.x1 && s.y >= y - 6);
    return Math.min(this.world.bottom(x), ...l.map(s => s.y));
  }
  over() {
    return this.world.above(this.pet.x);
  } // something overhead to hang from
  /* ---- others ---- */
  little(o = {}) {
    const l = new Little(this.world, this.pet, { surface: this.pet.key, look: this.world.nextLook(), ...o });
    this.extras.add(l);
    l.onclick = () => l.set('happy', {}, 1);
    return l;
  }
  /* The other mascots who can join in. g.do(async pet => …) tells one what to do; they are let go when the scene ends. */
  invite(asked, only) {
    const l = this.world.together.guests(this.pet, asked, only);
    this.guests.push(...l);
    for (const g of l) g.pet.part = this;
    return l;
  }
  /* Whoever only watches has something to say about it now and then, in a way of its own: `watches` in its pack, or else what
     everybody can do. what: notice, warn, ouch, blame, gotcha or laugh. They take turns, one after another, and whoever is
     still busy with the last thing keeps out of it. who: whose name it calls */
  react(what, { most = 9, gap = 380, who = this.pet } = {}) {
    const free = this.guests
        .filter(g => this.crowd.has(g.pet) && g.here && g.rest && !g.doing && !g.list.length && !g.pet.hushed)
        .sort((a, b) => (a.reacted || 0) - (b.reacted || 0) || Math.random() - 0.5),
      /* not all of them have something to say about everything, but somebody always does */
      say = free.filter(g => !g.onlooker || g.onlooker.minds);
    if (!say.length && free.length) say.push(free[0]);
    for (const g of free) if (!say.includes(g)) g.onlooker.perk();
    say.slice(0, most).forEach((g, i) => {
      g.reacted = now() + i;
      g.do(async p => {
        await p.wait(i * gap * (0.7 + Math.random() * 0.8) + Math.random() * 220);
        if (!this.open) return;
        const P = p.pack,
          [id, text] = P.watches?.[what] || WATCHES[what] || [],
          play = P.anims[id] ? id : p.pick(id),
          d = Math.sign(this.eyes() - p.x);
        if (d) p.dir = d;
        if (text) {
          this.says(p, this.world.line(text).replace('$', who.name), 1500, { loud: 0.35 });
        }
        await p.play(play, { rate: clamp(P.total(play) / P.fps(play) / 2.2, 1, 1.9) });
        p.loop(p.pick('quiet'));
        g.onlooker?.set('look', 1 + Math.random() * 3);
      });
    });
  }
  /* whoever stands between a and b makes room, and all the others watch in a way of their own. Gives them, as guests */
  aside(a, b) {
    return aside(this, a, b);
  }
  /* the same for each of them, but nobody starts at the very same instant. most: how much later the last one does, in ms */
  each(guests, fn, most = 380) {
    for (const g of guests)
      g.do(async p => {
        await p.wait(Math.random() * most);
        await fn(p, g);
      });
  }
  gather(guests, free, edge) {
    return this._(this.world.together.gather(this, guests, free, edge));
  }
  /* Another mascot who isn't here (one of `packs` or `cast`) comes by for this scene, see visitor.js. It stops beside this one, on the side
     with more room, and leaves when the scene ends. free: room between them, in drawn pixels, less when there is little. Null when it can't come. */
  async visit(id, free = 20) {
    const w = this.world,
      pack = [...w.packs, ...w.cast].find(p => p.id === id),
      me = this.pet;
    if (!pack || w.pets.some(p => p.pack.id === id)) return null;
    const bodies = 2 * me.half + pack.body.w * this.u,
      s = w.together.stage(me, bodies + free * 3 * this.u);
    free = clamp((s.x1 - s.x0 - bodies) / 3 / this.u, 4, free); // as much beside them as between them, for their arms
    const room = free * this.u,
      need = bodies + room * 3 - me.half,
      apart = me.half + room + (pack.body.w / 2) * this.u,
      side = me.x > (s.x0 + s.x1) / 2 ? -1 : 1,
      spot = clamp(me.x, s.x0 + (side < 0 ? need - room : me.half + room), s.x1 - (side > 0 ? need - room : me.half + room));
    if (me.key !== s.key) await this.jump(s, spot);
    else await this.walk(spot);
    me.dir = side;
    me.loop(me.idle());
    const v = new Visitor(w, pack, s.key);
    this.extras.add(v);
    await this._(v.arrive(me.x + side * apart, side));
    return v;
  }
  /* Something it does to somebody else, from pranks.js: chase, wake, fish, ice, lullaby, tower, campfire. False when nobody is there */
  async prank(id) {
    const w = this.world.together;
    if (this.still || !w.ready(id, this.pet, true)) return false;
    this.pet.cast = this.pet;
    await this._(w.act(id, this, true));
    return true;
  }
  /* A scene for everybody, in the middle of this one: party, heroes, race, snow */
  async everybody(id) {
    const l = this.still ? [] : await this.world.together.everybody(this);
    if (!l.length) return;
    await this.gather(l);
    await this._(GROUP[id](this, l));
  }
  /* Something big rolls along this ground, with its middle at x(): the others run from it. Over when the scene is, or call
     what it returns. */
  danger(x, half) {
    if (this.still) return () => {};
    const off = this.world.together.danger({ from: this.pet, surface: this.pet.key, x, half });
    this.risks.push(off);
    return off;
  }
  /* Water over the page, see water.js: await rise(), swim(x) from here, await drain(). It runs off by itself when the scene
     ends early. */
  water() {
    this.world.water?.end();
    return (this.sea = this.world.water = new Water(this.world, this.pet));
  }
  /* the mascot itself, while the water carries it, no further than the water goes */
  swim(x, speed = 30) {
    const p = this.pet,
      a = p.x,
      { x0, x1 } = this.sea ? this.sea.basin(p.x, p.y) : { x0: 0, x1: this.w },
      b = clamp(x, x0 + p.half, Math.max(x0 + p.half, x1 - p.half));
    p.dir = b < a ? -1 : 1;
    this.set(p.pack.swim?.id || p.pack.moves.walk.id, { shadow: false });
    return this.carry((Math.abs(b - a) / (speed * this.u)) * 1000, t => {
      p.x = lerp(a, b, t);
    });
  }
  /* A drawing of the pack's own that follows a path: path(t) gives { x, y, turn, flip, size, fade, o, cut: [left, right] }, x and y its middle.
     near: it is what the scene is about, so the picture is taken while it is no further than that from the mascot, see shot() */
  actor(id, ms, path, { onclick, behind, near = 0, ...o } = {}, scale = 1) {
    if (this.still) return this.wait(200);
    const pack = this.pet.pack,
      c = el('canvas', 'pxm-extra', this.world.layer),
      k = cellOf(this.u, scale),
      W = pack.W * k,
      H = pack.H * k,
      t0 = now();
    let last = '';
    c.style.width = W + 'px';
    this.parts.add(c);
    let hit = false,
      at = null,
      by = null;
    if (behind) c.classList.add('pxm-back'); // it passes behind everybody
    if (onclick) {
      c.classList.add('pxm-press');
      c.onclick = () => {
        hit = onclick(at);
      };
    }
    return this._(
      new Promise(ok => {
        this.steps.add(t => {
          const q = Math.min(1, (t - t0) / ms),
            p = (at = path(q)),
            f = Math.floor(((t - t0) / 1000) * pack.fps(id)),
            key = f + JSON.stringify(p.o || 0),
            z = p.size || 1,
            s = c.style;
          if (key !== last) {
            last = key;
            paint(c, pack.W, pack.H, pack.draw(id, f, { shadow: false, cycles: 1e6, ...o, ...p.o }));
          }
          s.transformOrigin = '50% 50%';
          s.transform = `translate(${crisp(p.x - W / 2)}px,${crisp(p.y - H / 2)}px) rotate(${p.turn || 0}rad) scale(${p.flip ? -z : z},${z})`;
          s.opacity = p.fade ?? 1;
          if (p.cut) {
            let a = Math.max(0, p.cut[0] - p.x + W / 2),
              b = Math.max(0, p.x + W / 2 - p.cut[1]);
            if (p.flip) [a, b] = [b, a];
            s.clipPath = `inset(0 ${b}px 0 ${a}px)`;
          }
          const on = q < 1 && !hit,
            is = on && near && p.x > 0 && p.x < this.w && Math.abs(p.x - this.pet.x) < near * this.u;
          if (is && !this.key) {
            this.shot(this.pet, c);
            by = this.key;
          }
          if (!is && by) {
            if (this.key === by) this.endShot();
            by = null;
          }
          if (on) return true;
          this.drop(c, 0);
          ok();
          return false;
        });
      }),
    );
  }
  /* What belongs to a mascot is as far to the front as that mascot is: whoever passes in front of it passes in front of its things
     too. Of several, the one furthest to the front. behind: under it instead of over it */
  among(e, owner, behind) {
    const l = [owner].flat(),
      thief = l.find(p => p === this.thief),
      top = thief ? thief.root : l.map(p => p.root).reduce((a, b) => (a.compareDocumentPosition(b) & 4 ? b : a));
    e.classList.add(thief ? 'pxm-top' : 'pxm-among');
    top[behind ? 'before' : 'after'](e);
  }
  /* a still picture of the pack's: a pipe, a cookie on the ground. Returns { el, at(x, y), show(px), up(), down(), away() } with x, y its bottom middle.
     of: the mascot it belongs to, or several, see among(). cell: how large one of its pixels is, when that isn't the usual */
  prop(pic, x, y, cls = '', { of, behind, cell } = {}) {
    const c = el('canvas', 'pxm-extra ' + cls, this.world.layer),
      k = cell || this.u;
    paint(c, pic.w, pic.h, pic.px);
    if (of) this.among(c, of, behind);
    c.style.width = pic.w * k + 'px';
    this.parts.add(c);
    let last = [x, y];
    const at = (a, b, low = 0, turn = 0, size = 1) => {
      last = [a, b];
      c.style.transform =
        `translate(${crisp(a - (pic.w * k) / 2)}px,${crisp(b - pic.h * k + low)}px)` +
        (turn || size !== 1 ? ` rotate(${turn}rad) scale(${size})` : '');
      c.style.transformOrigin = '50% 50%';
      c.style.clipPath = low ? `inset(0 0 ${low}px)` : '';
    };
    at(x, y);
    const h = pic.h * k,
      away = (ms = 200) => this.drop(c, ms);
    return {
      el: c,
      at,
      h,
      where: () => last[0], // how far to the right it is now
      away,
      show: px => paint(c, pic.w, pic.h, px), // another picture of the same size
      /* a thing that lies on the ground comes up from behind its edge, and goes down there again */
      up: (ms = 320) => this.carry(ms, t => at(...last, h * (1 - ease(t)))),
      down: (ms = 320) => this.carry(ms, t => at(...last, h * ease(t))).then(() => away(0)),
    };
  }
  /* a plain rectangle with a style of its own */
  box(x, y, w, h, css) {
    const e = el('div', 'pxm-extra', this.world.layer);
    e.style.cssText = `width:${w}px;height:${h}px;${css}`;
    this.parts.add(e);
    const at = (a, b) => {
      e.style.transform = `translate(${crisp(a)}px,${crisp(b)}px)`;
    };
    at(x, y);
    return { el: e, at, away: (ms = 200) => this.drop(e, ms) };
  }
  /* the light of a fire on the wall behind it. The answer puts it out */
  glow(x, y, k = 1) {
    const u = this.u * k,
      e = this.box(x - 210 * u, y - 190 * u, 420 * u, 200 * u, '').el;
    e.classList.add('pxm-back');
    e.style.background = 'radial-gradient(ellipse 50% 95% at 50% 96%, #ffb05c70, #ff8a3d38 45%, #ff7a3000 72%)';
    e.style.opacity = 0;
    e.style.transition = 'opacity .9s';
    void e.offsetWidth;
    e.style.opacity = 1;
    return () => {
      e.style.opacity = 0;
    };
  }
  /* a line between two points that move: a rope, a web, a tongue. ends() gives [x0, y0, x1, y1] */
  /* edge: a dark line along both sides, as thick */
  line(color, thick, ends, of, edge = '') {
    const e = el('div', 'pxm-extra', this.world.layer);
    e.style.cssText = `height:${thick}px;background:${color};transform-origin:0 50%${edge && `;box-shadow:0 ${thick}px ${edge},0 -${thick}px ${edge}`}`;
    this.parts.add(e);
    if (of) this.among(e, of);
    const step = () => {
      const p = ends();
      if (!p) {
        this.drop(e, 0);
        return false;
      }
      const [a, b, c, d] = p;
      e.style.width = Math.hypot(c - a, d - b) + 'px';
      e.style.transform = `translate(${a}px,${b - thick / 2}px) rotate(${Math.atan2(d - b, c - a)}rad)`;
      return true;
    };
    if (step()) this.steps.add(step);
    return e;
  }
  /* ---- effects ---- */
  bit(x, y, { color = '#fff', size = 6, to = [[0, 40, 0]], ms = 700, delay = 0, text, easing = 'linear' } = {}) {
    if (this.still) return;
    const e = el('div', text ? 'pxm-extra pxm-shout' : 'pxm-extra', this.world.layer);
    if (text) {
      e.textContent = text;
      e.style.color = color;
      e.style.fontSize = size + 'px';
    } else {
      e.style.width = e.style.height = size + 'px';
      e.style.background = color;
    }
    const low = text ? Infinity : Math.max(0, this.floor(x, y) - size / 2 - y), // it stays on what it falls on
      at = (dx, dy) =>
        `translate(${crisp(x + dx - (text ? 0 : size / 2))}px,${crisp(y + Math.min(dy, low) - (text ? 0 : size / 2))}px)${text ? ' translateX(-50%)' : ''}`;
    this.parts.add(e);
    if (delay) e.style.opacity = 0;
    e.animate([{ transform: at(0, 0), opacity: 1 }, ...to.map(([dx, dy, o = 1]) => ({ transform: at(dx, dy), opacity: o }))], {
      duration: ms,
      delay,
      easing,
      fill: 'both',
    }).onfinish = () => this.drop(e, 0);
  }
  burst(x, y, colors, n = 20, far = 90, size = 6) {
    this.world.sounds.effect('pop', { x, loud: Math.min(1, 0.4 + n / 50) });
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 7,
        v = far * (0.4 + Math.random() * 0.6);
      this.bit(x, y, {
        color: one(colors),
        size,
        to: [
          [Math.cos(a) * v, Math.sin(a) * v - far * 0.4],
          [Math.cos(a) * v * 1.2, Math.sin(a) * v + far * 0.7, 0],
        ],
        ms: 700 + Math.random() * 500,
      });
    }
  }
  shade(k = 0.4) {
    if (!this.dark) {
      this.dark = el('div', 'pxm-extra pxm-shade', this.world.layer);
      this.parts.add(this.dark);
      void this.dark.offsetWidth;
    }
    this.dark.style.opacity = k;
  }
  shake(px = 5) {
    this.world.sounds.effect(px > 6 ? 'boom' : 'thump', { loud: 0.8 });
    if (!this.still)
      this.world.layer.animate(
        [0, px, -px / 2, px / 3, 0].map(y => ({ transform: `translateY(${y}px)` })),
        { duration: 240 },
      );
  }
  tick(fn) {
    this.steps.add(fn);
  }
  /* ---- the end ---- */
  drop(e, ms = 200) {
    this.parts.delete(e);
    if (!ms || this.still) {
      e.remove();
      return;
    }
    e.style.transition = `opacity ${ms}ms`;
    e.style.opacity = 0;
    setTimeout(() => e.remove(), ms);
  }
  step(t) {
    for (const f of [...this.steps]) if (!f(t)) this.steps.delete(f);
  }
  /* cut: before it was over */
  close(cut = false) {
    if (!this.open) return;
    this.open = false;
    if (cut) this.world.sounds.cut(this);
    if (this.sea?.open && !this.sea.ebbs) this.sea.drain(900);
    for (const t of this.timers) clearInterval(t);
    this.steps.clear();
    for (const e of [...this.parts]) this.drop(e, e === this.dark ? 600 : 180);
    for (const g of this.guests) g.free(cut);
    for (const off of this.risks) off();
    for (const l of this.extras) if (l.alive) l.leave();
  }
}
export { ease, lerp, one, clamp };
