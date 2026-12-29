/* The snail post. When you have worked for long enough (parcels.js) a snail comes in with a bundle on its back, only a few steps,
   heaves it down and goes home, whatever you are at: the bundle lies there until it is opened. A click takes it from its back wherever it is, and you can pick the snail up and put it somewhere else, as
   you can the mascots. One of them pulls the string, the cloth falls open, and what is in it comes out one by one. The rarer the
   find, the more they make of it. The cloth goes home with the snail if it is still there, or else one of them folds it up. */
import { COIN } from './coin.js';
import { findOf } from './finds.js';
import { lend, wayOf } from './hands.js';
import { PARCELS } from './parcels.js';
import { RARITY, clamp, one, rarityOf } from './rules.js';
import { Scene } from './scene.js';
import { BUNDLE, PULL, SNAIL, STRING, STRING_END, bundle, snail } from './snail.js';
import { NEVER, crisp, cutAt, ease, el, hill, lerp, now } from './util.js';
import { paint } from './animator.js';

const STEP = 8, // drawn pixels it gets on with every step
  CRAWL = 500, // ms for one of them
  WAY = 100, // drawn pixels it comes in at most: it is there within seconds, however wide the screen is
  FAR = 150, // further than this from the edge it doesn't crawl home, but goes into its shell and slides
  FALL = 2600, // how fast it gets faster when it is let go of, in screen pixels a second, every second
  STAYS = 1500, // ms it stands beside its bundle before it goes home
  HANGS = 500, // ms something is still to be seen when what it was on is gone, until it falls
  FIRST = 5000, // ms the page is open before it sets out
  THROW = 62, // drawn pixels from the middle of the snail to where the bundle comes down
  ON_BACK = 23, // how high the bundle is on its back
  SEEN = 8000, // how long somebody has on what was in it before he changes back
  ITEM = 'snail post';
const TIERS = Object.keys(RARITY);
/* what the rarer ones have more of, from common to legendary: how large the light is, how many sparks, how long they look at it */
const SHOW = [
  { rays: 0, sparks: 6, ms: 620 },
  { rays: 0, sparks: 10, ms: 700 },
  { rays: 24, sparks: 14, ms: 850 },
  { rays: 32, sparks: 20, ms: 1150 },
  { rays: 38, sparks: 34, ms: 1600 },
];
/* light of that colour: what they have in a shop is too dark for it */
const LIGHT = ['#ffffff', '#8fe8a8', '#86c5ff', '#d3a4ff', '#ffd34d'];
const back = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2; // a little too far, and back

/* light that falls out from behind something, in pixels: beams that turn, thinner towards the end */
const beams = (reach, turn, colour) => {
  const n = 2 * reach + 1,
    px = Array(n * n).fill(null),
    arc = Math.PI / 6;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const dx = x - reach,
        dy = y - reach,
        d = Math.hypot(dx, dy) / reach,
        a = (((Math.atan2(dy, dx) + turn) % arc) + arc) % arc;
      if (d > 1 || a > arc * 0.5) continue;
      if (d > 0.72 ? (x + y) % 2 || (d > 0.88 && x % 2) : d > 0.5 && (x + 2 * y) % 5 === 0) continue;
      px[y * n + x] = d < 0.36 ? '#fff6dc' : colour;
    }
  return { w: n, h: n, px };
};
/* a coin that turns: narrower and narrower, and wide again */
const TURNS = [9, 7, 3, 1, 3, 7].map(w => ({
  w,
  h: COIN.h,
  px: Array.from(
    { length: w * COIN.h },
    (_, i) => COIN.px[Math.floor(i / w) * COIN.w + Math.floor((((i % w) + 0.5) / w) * COIN.w)],
  ),
}));

/* Something that stands there for longer than one scene: the snail, the bundle, its string. pic() is asked whenever `look` has
   changed; x is its middle, `lift` how high above the ground, both in screen pixels */
class Lying {
  constructor(world, { surface, x, look = {}, pic, mid, press, carry, name, z = 1 }) {
    Object.assign(this, { world, surface, x, look, pic, mid, lift: 0, side: 0, sink: 0, flip: false, seen: '', moves: [] });
    this.y = null; // where its feet are while it is in the air
    this.low = null; // where its feet were last, and when
    this.stood = 0;
    this.el = el(press ? 'button' : 'div', press ? 'pxm-parcel pxm-press' : 'pxm-parcel', world.layer);
    this.c = el('canvas', 'pxm-art', this.el);
    this.el.style.zIndex = z;
    this.c.style.transformOrigin = '50% 50%'; // for looking the other way
    if (!press) return;
    this.el.ariaLabel = name;
    this.el.onclick = () => {
      if (!this.dragged) press();
    };
    if (carry) this.carried(carry);
  }
  /* it is dragged about. carry: { can() may it be picked up now, up(), move(x, y), down() } */
  carried(carry) {
    const b = this.el;
    let d = null;
    b.classList.add('pxm-carry');
    b.onpointerdown = e => {
      if (e.button) return;
      this.dragged = false;
      d = { x: e.clientX, y: e.clientY };
      b.setPointerCapture(e.pointerId);
    };
    b.onpointermove = e => {
      if (!d) return;
      const x = e.clientX - d.x,
        y = e.clientY - d.y;
      if (!d.go) {
        if (Math.hypot(x, y) <= 6 || !this.ground || !carry.can()) return;
        Object.assign(d, { go: true, ox: this.x, oy: this.y ?? this.ground.y });
        this.dragged = true;
        carry.up();
      }
      carry.move(d.ox + x, d.oy + y);
    };
    b.onpointerup = b.onpointercancel = () => {
      const q = d;
      d = null;
      if (!q?.go) return;
      carry.down();
      setTimeout(() => (this.dragged = false)); // the click that comes with letting go is none
    };
  }
  get ground() {
    return this.world.surface(this.surface);
  }
  over(ms, fn) {
    return new Promise(ok => {
      this.moves.push({ t0: now(), ms: this.world.still ? 1 : ms, fn, ok });
      this.world.wake();
    });
  }
  step(t) {
    const l = this.moves;
    this.moves = [];
    for (const m of l) {
      const k = Math.min(1, (t - m.t0) / m.ms);
      m.fn(k);
      if (k < 1) this.moves.push(m);
      else m.ok();
    }
    const s = this.ground,
      u = this.world.unit,
      key = JSON.stringify(this.look);
    if (key !== this.seen) {
      this.seen = key;
      this.at = this.pic(this.look);
      paint(this.c, this.at.w, this.at.h, this.at.px);
    }
    const { w, h } = this.at,
      mid = this.flip ? w - 1 - this.mid : this.mid,
      left = this.x - (mid + 0.5) * u,
      low = ease(this.sink) * h * u,
      y = this.y ?? s?.y ?? (t - this.stood < HANGS ? (this.low ?? undefined) : undefined);
    if (s) Object.assign(this, { low: s.y, stood: t });
    this.el.style.visibility = y !== undefined && this.sink < 1 ? '' : 'hidden';
    if (y === undefined) return;
    this.c.style.width = w * u + 'px';
    this.c.style.transform = this.flip ? 'scaleX(-1)' : '';
    this.el.style.transform = `translate(${crisp(left)}px,${crisp(y - (h - 1) * u - this.lift + low)}px)`;
    this.c.style.clipPath = cutAt({
      left,
      flip: this.flip,
      wide: w * u,
      side: this.side,
      edge: this.side > 0 ? s?.x1 : s?.x0,
      low: low && low + u,
    });
  }
  remove() {
    this.el.remove();
    for (const m of this.moves) m.ok();
    this.moves = [];
  }
}

export class SnailPost {
  /* box, from the store, or null where the snail doesn't come: { runsOn, due() how far the next one is (wayTo in parcels.js) or null, gather(sec)
     so many active seconds more, open(who) what is in it, theirs from now on, look(find) what they look like in it or null, hush() nobody is to begin anything by himself now,
     wear(find) } */
  constructor(world, box) {
    Object.assign(this, {
      world,
      box,
      snail: null,
      bundle: null,
      state: '',
      busy: false,
      opens: null,
      blinks: 0,
      round: 1,
      had: 0,
      waited: 0,
      wish: 0,
      held: false, // you have it in your hand
      asked: false, // you want the bundle now
      trial: null,
      way: -1, // the side of the snail its bundle was put down on
      stays: 0,
      folds: 0, // until when somebody is at the cloth
      lay: 0, // since when it lies there
      opener: null,
      off: null, // the snail on its way home while its bundle still lies here: a snail post of its own, with nothing to bring
    });
  }
  get on() {
    return !!this.box && this.world.settings.snail;
  }
  /* Are you at it? You did something just now, or something is being done for you and you did a little while ago */
  active(t) {
    const w = this.world,
      since = (t - w.touched) / 1000,
      { state } = w.state;
    return since < this.box.runsOn || (!['idle', 'waiting'].includes(state) && since < PARCELS.working);
  }
  count(t) {
    const past = Math.min(2, (t - (this.last || t)) / 1000);
    this.last = t;
    if (!this.active(t)) return;
    if (this.state === 'here') this.waited += past;
    this.had += past;
    const whole = Math.floor(this.had);
    if (whole < 5) return;
    this.had -= whole;
    this.box.gather(whole);
  }
  /* everything of it that stands there */
  get all() {
    return [...this.here, ...(this.off?.here || [])];
  }
  get here() {
    return [this.snail, this.inside, this.bundle, this.string].filter(Boolean);
  }
  get moving() {
    return this.acts || !!this.off?.acts;
  }
  get acts() {
    return this.busy || this.held || !!this.opens || this.here.some(q => q.moves.length);
  }
  clear() {
    this.off?.clear();
    this.off = null;
    this.empty();
  }
  /* all but the snail that is on its way home */
  empty() {
    for (const q of this.here) q.remove();
    Object.assign(this, {
      snail: null,
      inside: null,
      bundle: null,
      string: null,
      state: '',
      busy: false,
      opens: null,
      held: false,
      asked: false,
    });
    this.trial?.q.tryOn(null);
    this.trial = null;
    this.waited = this.wish = this.folds = this.lay = 0;
    this.opener = null;
    this.way = -1;
    this.round++; // whatever still waits for something is no longer about anything
  }
  slide(key, to) {
    for (const q of this.all) if (q.surface === key) q.x = to(q.x, 0);
    for (const p of [this, this.off]) if (p?.route?.key === key) p.route.to = to(p.route.to, 0);
  }
  step(t) {
    for (const q of this.all) q.step(t);
  }
  /* one thing after the other; what was cleared away meanwhile never goes on */
  async run(fn) {
    const r = this.round;
    this.busy = true;
    this._ = p => Promise.resolve(p).then(v => (this.round === r ? v : NEVER));
    await this._(fn());
    this.busy = false;
  }
  /* what it is doing just now is over, right where it is */
  stop() {
    const q = this.snail;
    this.round++;
    this.busy = false;
    q.moves = [];
    q.sink = 0;
    q.look = { ...q.look, s: 0, sway: 0, sag: 0 };
  }
  wait(ms) {
    return this._(new Promise(ok => setTimeout(ok, this.world.still ? 0 : ms)));
  }
  /* ---- on its way ---- */
  think(t) {
    const w = this.world;
    if (this.trial) this.tried(t);
    if (!this.on || w.empty) {
      if (this.all.length) this.clear();
      return;
    }
    if (this.off && !this.off.snail) this.off = null;
    this.count(t);
    /* somebody took it by the collar in the middle of it: what was in it is theirs all the same */
    if (this.opens && (this.opens.pet.dead || this.opens.pet.run !== this.opens.run)) return this.hurry();
    if (this.acts || !w.family.length || t - w.born < FIRST) return;
    const due = this.box.due();
    if (!this.here.length) {
      if (due?.ready && !this.off) this.enter();
      return;
    }
    if (!(this.snail || this.bundle).ground) {
      if (!this.snail && this.state === 'here') return this.fall();
      this.lost ||= t;
      if (t - this.lost > 3000) this.empty(); // what it was on is gone. It sets out again somewhere else
      return;
    }
    this.lost = 0;
    if (this.state === 'way') this.crawl(due);
    else if (this.state === 'cloth') this.tidy(t);
    else if (this.state === 'here') {
      if (this.asked) {
        this.asked = false;
        return this.open(true);
      }
      if (this.wish && (t > this.wish || w.family.some(p => p.pack.hands && w.free(p, true)))) return this.open(true);
      if (!due?.ready)
        this.run(() => this.home()); // it was opened in another window
      else if (!w.calm() && !this.box.hush() && this.waited > PARCELS.alone) this.open();
      else if (this.snail && t > this.stays) this.leave();
      else if (this.snail) this.rest(t);
    }
  }
  /* where it goes: from the right, because one of them only takes things from the left, and no further than it has to */
  enter() {
    const w = this.world,
      l = w.standing(w.pets[0]).filter(s => !s.hang && !s.high && s.x1 - s.x0 > 190 * w.unit),
      s = l.find(q => q.key === w.pets[0].key) || l[0];
    if (!s) return;
    const u = w.unit,
      out = w.exits(s, 1);
    const from = out ? s.x1 + 26 * u : s.x1 - 30 * u,
      middle = Math.max(s.x0 + this.needs(), lerp(s.x0, s.x1, 0.52));
    this.route = { key: s.key, to: Math.min(s.x1 - 40 * u, Math.max(middle, s.x1 - WAY * u)), out };
    const mine = () => (this.off?.snail === q ? this.off : this), // on its way home it is no longer about the bundle
      q = new Lying(w, {
        surface: s.key,
        x: from,
        look: { load: 'bundle', q: 0, eyes: 'open', cap: 0 },
        pic: snail,
        mid: SNAIL.x,
        press: () => mine().take(),
        carry: {
          can: () => mine().loose,
          up: () => mine().lift(),
          move: (x, y) => mine().move(x, y),
          down: () => mine().drop(),
        },
        name: w.t('snailParcel'),
        z: 3, // in front of everybody, so that you get hold of it
      });
    this.snail = q;
    q.flip = true;
    this.tucked = false;
    this.state = 'way';
    this.edges();
    if (out) return;
    this.snail.sink = 1;
    this.run(() => this._(this.snail.over(900, k => (this.snail.sink = 1 - k))));
  }
  /* how much room it wants in front of it: for the bundle, its string, and somebody who pulls at that */
  needs() {
    const u = this.world.unit;
    return (THROW + STRING_END) * u + Math.max(...this.world.pets.map(p => this.far(p) + p.half)) + 4 * u;
  }
  /* how far from the end of the string it stands, so that it lies where its drawing picks it up */
  far(p) {
    const id = p.pack.hands && p.pack.states.take?.[0];
    if (!id) return p.lays;
    lend(p.pack, ITEM, PULL, true);
    return (
      Math.abs(
        wayOf(p.pack, id, 0, ITEM, this.snail && !this.bundle ? (this.snail.flip ? 1 : -1) : -this.way)?.[0] || p.lays / p.cell,
      ) * p.cell
    );
  }
  /* it comes in and leaves by the side of what it is on */
  edges() {
    const q = this.snail,
      s = q.ground,
      far = SNAIL.w * this.world.unit;
    q.side = !s || !this.route.out ? 0 : q.x + far > s.x1 ? 1 : q.x - far < s.x0 ? -1 : 0;
  }
  crawl(due) {
    const w = this.world,
      q = this.snail;
    if (!due?.ready) return this.run(() => this.home()); // it was opened in another window
    if (this.asked) return this.run(() => this.unload());
    if (q.x - this.route.to > 4 * w.unit)
      return this.run(() => this.steps(Math.min(4, Math.ceil((q.x - this.route.to) / (STEP * w.unit)))));
    this.run(() => this.unload());
  }
  /* it blinks, and has a look round */
  rest(t) {
    const q = this.snail;
    if (t < this.blinks || this.world.still) return;
    this.blinks = t + 2600 + Math.random() * 3400;
    if (this.tucked) return;
    const look = Math.random() < 0.4 ? one([-1, 1]) : 0;
    q.look = { ...q.look, eyes: 'shut' };
    q.over(130, k => k === 1 && this.snail === q && (q.look = { ...q.look, eyes: 'open', look }));
  }
  /* its front goes ahead while its tail stays where it is, and then the tail comes after */
  async steps(n, pace = 1) {
    const q = this.snail,
      way = q.flip ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const from = q.x,
        u = this.world.unit;
      await this._(
        q.over(CRAWL / pace, k => {
          const long = Math.round((1 - Math.cos((k < 0.5 ? k * 2 : 2 - k * 2) * Math.PI)) * 2);
          q.x = from + way * u * (k < 0.5 ? long : STEP - long);
          q.look = {
            ...q.look,
            s: long / 4,
            f: Math.floor(now() / 80) % 60,
            sway: k > 0.2 && k < 0.45 ? -1 : k > 0.7 && k < 0.95 ? 1 : 0,
          };
          this.edges();
        }),
      );
    }
    q.look = { ...q.look, s: 0, sway: 0 };
  }
  /* out of its shell again */
  async wakes() {
    this.tucked = false;
    await this.pose({ cap: 0, peek: 1, eyes: 'open' }, 420);
    await this.pose({ look: 1 }, 260);
    for (const [k, ms] of [[0.65, 130], [0.35, 130], [0.2, 110], [0, 60]]) await this.pose({ q: k, look: 0, peek: 0 }, ms); // prettier-ignore
  }
  /* halfway into its shell, and out again on the other side */
  async turn() {
    const q = this.snail;
    for (const [k, ms] of [[0.2, 90], [0.35, 90]]) await this.pose({ q: k }, ms); // prettier-ignore
    q.flip = !q.flip;
    await this.pose({ q: 0.2 }, 90);
    q.look = { ...q.look, q: 0 };
  }
  /* ---- your hand ---- */
  /* A click on it: the bundle comes down at once, wherever it is, and one of them opens it */
  take() {
    const w = this.world;
    w.touched = now();
    if (this.held) return;
    if (this.state === 'here') return this.open(true);
    if (this.state !== 'way' || this.asked) return;
    this.asked = true;
    if (this.bundle || !this.box.due()?.ready || this.snail.y !== null) return; // it is coming down already, or it is still falling
    this.stop();
    this.run(() => this.unload());
  }
  /* You can pick it up unless somebody is at its bundle, or it is just throwing or folding that */
  get loose() {
    return !this.opens && (this.state === 'here' ? !this.busy : !this.bundle);
  }
  /* It goes into its shell, and takes the bundle with it when that has been put down already */
  lift() {
    const w = this.world,
      q = this.snail,
      b = this.bundle,
      y = q.y ?? q.ground.y;
    this.stop();
    Object.assign(this, { held: true, tucked: true });
    Object.assign(q, { y, side: 0 });
    q.el.classList.add('pxm-held');
    q.el.style.zIndex = 5;
    w.sounds.effect('hop', { x: q.x, loud: 0.4, pitch: 1.2 });
    if (b) {
      this.state = 'way';
      this.wish = 0;
      const from = b.x;
      b.el.style.pointerEvents = 'none';
      b.look = { flat: 0, sway: 0, ears: 0, string: 0 };
      b.over(150, k => {
        b.x = lerp(from, q.x, k);
        b.lift = (b.ground.y - q.y + ON_BACK * w.unit) * k;
        if (k === 1) this.pack();
      });
    }
    this.run(async () => {
      for (const [k, ms] of [[0.35, 50], [0.65, 60]]) await this.pose({ q: k, eyes: 'wide', look: 0 }, ms); // prettier-ignore
      await this.pose({ q: 1, eyes: 'open', cap: 4 }, 500);
      await this.pose({ cap: 0, peek: 1 }, 0);
    });
  }
  /* the bundle is on its back again */
  pack() {
    if (!this.bundle) return;
    this.bundle.remove();
    this.bundle = null;
    this.snail.look = { ...this.snail.look, load: 'bundle' };
  }
  move(x, y) {
    const q = this.snail;
    if (!this.held) return;
    q.look = { ...q.look, sway: Math.abs(x - q.x) > 2 ? Math.sign(q.x - x) * (q.flip ? -1 : 1) : 0 };
    Object.assign(q, { x, y });
    this.world.wake();
  }
  /* what is under it, or whatever is nearest when that is nothing */
  under(x, y) {
    const w = this.world,
      l = w.standing(w.pets[0]).filter(s => !s.hang && s.x1 - s.x0 > 60 * w.unit),
      off = s => Math.max(s.x0 - x, x - s.x1, 0);
    return (
      l.filter(s => !off(s) && s.y >= y - 3).sort((a, b) => a.y - b.y)[0] ||
      l.sort((a, b) => off(a) - off(b) || Math.abs(a.y - y) - Math.abs(b.y - y))[0]
    );
  }
  drop() {
    const w = this.world,
      q = this.snail,
      u = w.unit;
    if (!this.held) return;
    w.touched = now();
    this.stop();
    this.pack();
    this.held = false;
    q.el.classList.remove('pxm-held');
    q.el.style.zIndex = this.state === 'home' ? 0 : 3;
    const s = this.under(q.x, q.y);
    if (!s) return this.clear();
    q.surface = s.key;
    const from = { x: q.x, y: q.y },
      x = clamp(q.x, s.x0 + 24 * u, Math.max(s.x0 + 24 * u, s.x1 - 24 * u)),
      high = Math.max(0, s.y - q.y);
    this.route = { key: s.key, to: x, out: w.exits(s, 1) };
    this.run(async () => {
      await this._(
        q.over(Math.max(80, Math.sqrt((2 * high) / FALL) * 1000), k => {
          q.x = lerp(from.x, x, Math.min(1, k * 1.5));
          q.y = lerp(from.y, q.ground?.y ?? s.y, high ? k * k : k);
        }),
      );
      q.y = null;
      w.sounds.effect(high > 60 ? 'bundle' : 'step', { x: q.x, loud: 0.5 });
      if (high > 60) this.dust(q.x, 7);
      for (const [sag, ms] of [[3, 60], [2, 60], [-1, 70], [0, 60]]) await this.pose({ sag, cap: 0, peek: 0, q: 1 }, ms); // prettier-ignore
      await this.wakes();
      if (this.state === 'home') await this.home();
    });
  }
  pose(o, ms) {
    this.snail.look = { ...this.snail.look, ...o };
    return this.wait(ms);
  }
  /* ---- it is here ---- */
  async unload() {
    const w = this.world,
      q = this.snail,
      u = w.unit,
      look = { flat: 0, sway: 0, ears: 0, string: 0 },
      room = way => (way < 0 ? q.x - q.ground.x0 : q.ground.x1 - q.x);
    w.sounds.effect('snailbell', { x: q.x, loud: 0.6 });
    if (this.tucked) await this.wakes();
    await this.pose({ eyes: 'glad' }, this.asked ? 160 : 520);
    /* you put it where there is no room in front of it */
    if (room(q.flip ? -1 : 1) < this.needs() && room(q.flip ? 1 : -1) > room(q.flip ? -1 : 1)) await this.turn();
    const way = (this.way = q.flip ? -1 : 1),
      x = clamp(q.x + way * THROW * u, q.ground.x0 + 16 * u, q.ground.x1 - 16 * u);
    await this.room(x, way);
    /* down, further down, and up with it */
    await this.pose({ eyes: 'open', sag: 1, sway: -1 }, 110);
    await this.pose({ sag: 2, sway: -2, eyes: 'shut' }, 230);
    this.put(q.x - way * u, look);
    const b = this.bundle;
    b.lift = ON_BACK * u;
    q.look = { ...q.look, load: '', sag: -1, sway: 0, eyes: 'open', look: 1 };
    w.sounds.effect('whoosh', { x: q.x, loud: 0.4, pitch: 1.5 });
    const from = b.x;
    await this._(
      b.over(500, k => {
        b.x = lerp(from, x, k);
        b.lift = u * (lerp(ON_BACK, 0, k * k) + 42 * hill(k) * (1 - k * 0.3));
        b.look = { ...look, sway: (k < 0.6 ? -2 : 1) * -way, flat: k > 0.15 && k < 0.85 ? -2 : 0, ears: k > 0.55 ? -2 : 1 };
        if (k > 0.25 && q.look.sag) q.look = { ...q.look, sag: 0 };
      }),
    );
    /* it is heavy: it goes flat, comes up again, and its ears come after */
    w.sounds.effect('bundle', { x, loud: 0.8 });
    this.dust(x, 9);
    for (const [flat, ears, ms] of [
      [5, 0, 60],
      [4, 3, 60],
      [1, 4, 50],
      [-2, 1, 70],
      [-1, -2, 60],
      [1, -1, 60],
      [0, 0, 60],
    ]) {
      b.look = { ...look, flat, ears, string: flat < 5 ? way : 0 };
      await this.wait(ms);
    }
    b.look = { ...look, string: way };
    this.state = 'here';
    if (!this.asked) await this.pose({ eyes: 'glad' }, 700);
    this.stays = now() + STAYS;
    q.look = { ...q.look, eyes: 'open', look: 1 };
    const p = w.family.filter(r => w.free(r) && r.key === q.surface).sort((a, c) => Math.abs(a.x - x) - Math.abs(c.x - x))[0];
    if (p && !p.busy && !this.asked) p.say(w.t('snailHere'), null, 2600);
  }
  /* Its work is done, and it goes home. The bundle stays */
  leave() {
    const off = new SnailPost(this.world, null),
      { snail, route, tucked } = this;
    Object.assign(off, { snail, route: { ...route }, tucked });
    this.snail = null;
    this.off = off;
    off.run(() => off.home());
  }
  /* what the bundle lay on is gone: down it goes, onto what is under it */
  fall() {
    const w = this.world,
      b = this.bundle,
      u = w.unit,
      y = b.low ?? 0,
      s = this.under(b.x, y);
    if (!s) return; // there is nothing at all, over a film for example
    const from = b.x,
      x = clamp(b.x, s.x0 + 16 * u, Math.max(s.x0 + 16 * u, s.x1 - 16 * u)),
      high = Math.max(0, s.y - y);
    b.surface = s.key;
    b.y = y;
    this.run(async () => {
      await this._(
        b.over(Math.max(80, Math.sqrt((2 * high) / FALL) * 1000), k => {
          b.x = lerp(from, x, Math.min(1, k * 1.5));
          b.y = lerp(y, b.ground?.y ?? s.y, high ? k * k : k);
        }),
      );
      b.y = null;
      w.sounds.effect('bundle', { x, loud: 0.6 });
      this.dust(x, 7);
      const { look } = b;
      for (const [flat, ms] of [[4, 60], [1, 50], [-2, 70], [0, 0]]) { b.look = { ...look, flat }; await this.wait(ms); } // prettier-ignore
    });
  }
  /* whoever stands where it is going to land makes room, and looks at it from there */
  async room(x, way) {
    const w = this.world,
      l = w.family.filter(p => p.key === this.snail.surface && w.free(p, true) && Math.abs(p.x - x) < p.half + 34 * w.unit);
    if (!l.length || w.still) return;
    const gone = l.map(
      (p, i) =>
        new Promise(ok =>
          p.go(async () => {
            const [a, b] = p.range();
            await p.walk(clamp(x + way * (p.half + (42 + 24 * i) * w.unit), a, b));
            p.dir = -way;
            ok();
            p.loop(p.pick('quiet'));
            await p.wait(2600);
          }, 'moment'),
        ),
    );
    await Promise.race([this._(Promise.all(gone)), this.wait(2500)]);
  }
  put(x, look) {
    const w = this.world,
      o = { surface: this.snail.surface, x, look, pic: bundle, mid: BUNDLE.x };
    this.bundle = new Lying(w, {
      ...o,
      press: () => {
        w.touched = now();
        this.open(true);
      },
      name: w.t('snailParcel'),
      z: 3,
    });
  }
  /* a little dust on either side of where something came down */
  dust(x, n = 8) {
    const s = (this.bundle || this.snail).ground,
      w = this.world,
      u = w.unit;
    if (!s || w.still) return;
    for (let i = 0; i < n; i++) {
      const e = el('div', 'pxm-extra', w.layer),
        d = i % 2 ? 1 : -1,
        far = (12 + Math.random() * 12) * u,
        at = (a, y) => `translate(${crisp(x + d * a)}px,${crisp(s.y - y)}px)`;
      e.style.cssText = `width:${2 * u}px;height:${2 * u}px;background:${i % 3 ? '#e9edf5' : '#b9c2d4'}`;
      e.animate(
        [
          { transform: at(8 * u, 2 * u), opacity: 1 },
          { transform: at(far * 0.8, (4 + Math.random() * 4) * u), opacity: 1 },
          { transform: at(far, 3 * u), opacity: 0 },
        ],
        { duration: 380 + Math.random() * 200, easing: 'ease-out' },
      ).onfinish = () => e.remove();
    }
  }
  /* ---- opening it ---- */
  /* A click on it, or it has waited long enough. A second click while they are at it, and it is open at once */
  open(asked = false) {
    const w = this.world,
      b = this.bundle;
    if (this.state !== 'here' || (this.busy && !this.opens)) return;
    if (this.opens) return this.hurry();
    const near = (p, q) => Math.abs(p.x - b.x) - Math.abs(q.x - b.x),
      { x0 = b.x, x1 = b.x } = b.ground || {},
      room = (this.way < 0 ? b.x - x0 : x1 - b.x) - STRING_END * w.unit,
      /* With no hands he can only look on, and with no room to pull he would stand in the middle of it */
      able = w.family.filter(
        p =>
          p.pack.hands &&
          p.pack.states.take &&
          !p.gone &&
          room > this.far(p) + p.half - 4 &&
          w.reach(p).some(s => s.key === b.surface),
      ),
      l = able.filter(p => w.free(p, true)).sort(near);
    /* they all have their hands full: whoever is done first comes and opens it. Nobody waits for that for long */
    if (!l.length && able.length && !w.still && !this.wish) {
      if (!asked) return;
      this.wish = now() + 5000;
      b.over(420, k => (b.look = { ...b.look, sway: k < 1 ? Math.round(2 * Math.sin(k * 4 * Math.PI)) : 0 }));
      return;
    }
    this.wish = 0;
    /* who it is for opens it himself, or else whoever is nearest */
    let p = null;
    const loot = this.box.open(pack => {
      p = l.find(q => q.pack === pack) || l.find(q => q.key === b.surface) || l[0];
      return p || w.family.find(q => q.pack === pack) || w.family[0];
    });
    this.opener = p;
    this.opens = { loot, pet: loot.pet, run: 0, given: false };
    if (!p || w.still) return this.hurry();
    p.go(async () => {
      if (!(await this.meet(p))) return this.hurry();
      const s = (p.scene = new Scene(p));
      await s._(this.unpack(s, loot));
      const rank = loot.find ? TIERS.indexOf(rarityOf(loot.find.thing)) : -1;
      s.close();
      if (p.scene === s) p.scene = null;
      this.opens = null;
      this.run(() => this.home());
      await p.act(rank > 0 ? 'party' : 'happy');
    }, 'secret');
    p.asked = asked;
    this.opens.run = p.run;
  }
  /* it stands so that the end of the string is where its drawing picks it up */
  async meet(p) {
    const b = this.bundle,
      { way } = this,
      x = b.x + way * STRING_END * this.world.unit;
    return p.approach({ surface: b.surface, x, live: true }, this.far(p), way);
  }
  async unpack(s, loot) {
    const w = this.world,
      p = s.pet,
      b = this.bundle,
      q = this.snail,
      { u } = s,
      { find } = loot,
      rank = find ? TIERS.indexOf(rarityOf(find.thing)) : -1,
      glow = rank > 1 ? LIGHT[rank] : '',
      way = Math.sign(p.x - b.x),
      base = s.ground.y + u,
      take = p.pack.states.take[0],
      tie = o => (b.look = { flat: 0, sway: 0, ears: 0, string: 0, ...o }),
      eyes = o => q && (q.look = { ...q.look, load: '', ...o });
    eyes({ eyes: 'open', look: 1 });
    p.hush();
    p.dir = -way;
    /* it picks up the end of the string */
    let held = true;
    const grip = () => {
      const { id, f } = p.player,
        n = p.pack.total(id),
        at = wayOf(p.pack, id, id === take ? clamp(f, 0, n - 1) : f % n, ITEM, p.dir);
      return at && [p.x + (p.mirrored ? -1 : 1) * at[0] * p.cell, p.y - (at[1] + 1) * p.cell];
    };
    s.line('#f2b84a', u, () => {
      if (!held) return null;
      const g = grip(),
        up = g && base - g[1] > 5 * u;
      if (up && b.look.string) tie({ ...b.look, string: 0 });
      return up ? [b.x + (b.look.sway + way * 4) * u, base - (13 - b.look.flat) * u, ...g] : [0, -90, 1, -90];
    }, null, '#8a4a1c'); // prettier-ignore
    await s.play(take, { item: ITEM, skip: true, rate: 1.6 });
    s.set(p.pack.moves.carry.id, { item: ITEM, had: true, steady: true, rate: 0.7 });
    /* it leans back. ms: how long it pulls, far: how many pixels it gets */
    const from = p.x,
      pull = async (ms, far, trembles) => {
        w.sounds.effect('strain', { x: b.x, loud: 0.5, pitch: 1 + far / 30, asked: p.asked });
        await s.carry(ms, k => {
          const e = ease(Math.min(1, k * 1.5));
          p.x = from + way * far * u * e;
          const shiver = trembles && k > 0.45 ? (Math.floor(k * ms / 45) % 2 ? 1 : -1) : 0; // prettier-ignore
          tie({ sway: way * Math.round(3 * e) + shiver, flat: -Math.round(3 * e), light: glow && k > 0.3 ? glow : '' });
        });
      },
      slip = async () => {
        w.sounds.effect('boing', { x: b.x, loud: 0.4, pitch: 1.4 });
        const at = p.x;
        s.carry(200, k => (p.x = lerp(at, from, ease(k))));
        for (const [sway, flat, ms] of [
          [-3, 2, 60],
          [2, -1, 60],
          [-2, 1, 60],
          [1, 0, 60],
          [0, 0, 60],
        ]) {
          tie({ sway: sway * way, flat, light: glow });
          await s.wait(ms);
        }
      };
    const watch = rank > 1 ? this.audience(p, b.x) : [];
    if (rank > 1) {
      /* there is something special in it, and it doesn't want to come out that easily */
      eyes({ eyes: 'wide' });
      const off = this.shine(s, b.x, base - 12 * u, glow, rank);
      await pull(420, 4);
      await slip();
      if (rank > 3) {
        w.sounds.effect('drumroll', { x: b.x, loud: 0.7, asked: p.asked });
        for (const high of [4, 7]) {
          await s.carry(210, k => {
            b.lift = high * u * hill(k);
            tie({ flat: k > 0.1 && k < 0.9 ? -2 : 0, ears: k > 0.5 ? -2 : 2, light: glow });
          });
          w.sounds.effect('bundle', { x: b.x, loud: 0.5 });
          tie({ flat: 4, ears: 2, light: glow });
          await s.wait(80);
        }
        await pull(620, 7, true);
        await s.wait(170); // and for a moment nothing moves at all
      } else await pull(rank > 2 ? 520 : 380, 6, rank > 2);
      off();
    } else await pull(360, 5);
    /* there it goes */
    held = false;
    w.sounds.effect('unknot', { x: b.x, loud: 0.8, asked: p.asked });
    const tip = grip() || [p.x, p.y - 12 * u];
    this.string = new Lying(w, { surface: b.surface, x: tip[0], pic: () => STRING, mid: STRING.w >> 1, z: 1 });
    const { string } = this,
      up = base - tip[1];
    string.over(420, k => {
      string.x = lerp(tip[0], b.x + way * 34 * u, k);
      string.lift = lerp(up, 0, k * k) + 10 * u * hill(k);
    });
    s.set(p.has('happy') ? 'happy' : p.idle());
    const at = p.x;
    s.carry(300, k => (p.x = lerp(at, from, k) + way * 4 * u * hill(k)));
    tie({ flat: 5, ears: 4, light: glow });
    s.burst(
      b.x,
      base - 16 * u,
      ['#8fe9da', '#46bfb4', '#fff6dc'],
      6 + 3 * Math.max(0, rank),
      (22 + 6 * Math.max(0, rank)) * u,
      2 * u,
    );
    await s.wait(70);
    this.inside = new Lying(w, { surface: b.surface, x: b.x, look: { open: 0, inside: true }, pic: bundle, mid: BUNDLE.x, z: 3 });
    b.el.before(this.inside.el);
    const wide = open => {
      this.inside.look = { open, inside: true };
      b.look = { open };
    };
    for (const [open, ms] of [
      [0, 60],
      [0.22, 50],
      [0.5, 50],
      [0.62, 70],
      [0.5, 60],
      [0.55, 90],
    ]) {
      wide(open);
      await s.wait(ms);
    }
    /* first the small things: each gives the cloth a push */
    const lip = open => base - lerp(13, 3, open) * u + u,
      pops = async (pic, pitch) => {
        const h = pic.h * u,
          c = s.prop(pic, b.x, lip(0.55));
        this.inside.el.after(c.el);
        c.el.style.zIndex = 3;
        c.at(b.x, lip(0.55), h);
        wide(0.62);
        w.sounds.effect('hop', { x: b.x, loud: 0.45, pitch, asked: p.asked });
        await s.carry(130, k => c.at(b.x, lip(0.55), h * (1 - ease(k))));
        wide(0.5);
        c.el.style.zIndex = 5;
        return c;
      };
    const flying = [];
    for (let i = 0; i < loot.snacks.length; i++) {
      const c = await pops(p.pack.thing(loot.snacks[i].id), 1.1 + i * 0.16);
      flying.push(this.keep(s, c, p, lip(0.55)));
      await s.wait(110);
    }
    for (let i = 0; i < loot.coins; i++) {
      const c = await pops(COIN, 1.5 + i * 0.12);
      flying.push(this.toss(s, c, i, way, lip(0.55), base));
      await s.wait(120);
    }
    if (find) s.set(p.pick('quiet')); // all eyes for it
    if (find) await this.reveal(s, find, rank, { base, wide, lip, watch, eyes });
    else {
      w.sounds.effect('unfold', { x: b.x, loud: 0.5 });
      for (const [open, ms] of [
        [0.75, 60],
        [1, 70],
        [0.88, 60],
        [1, 60],
      ]) {
        wide(open);
        await s.wait(ms);
      }
      eyes({ eyes: 'glad' });
    }
    await s.all(flying);
    if (loot.coins) await s.wait(250);
  }
  /* a snack jumps over to it, and goes where it keeps them */
  keep(s, c, p, y, x = this.bundle.x, flip = false) {
    const { u } = s;
    return s
      .carry(480, k => {
        const e = ease(k),
          high = p.y - p.pack.body.h * p.cell * 0.3;
        c.at(lerp(x, p.x, e), lerp(y, high, e) - 26 * u * hill(k));
        if (flip) c.el.style.transform += ' scaleX(-1)';
        if (k > 0.62) c.el.style.zIndex = 0; // behind its back
      })
      .then(() => c.away(0));
  }
  /* a coin goes up, turning, and comes down on the free side */
  async toss(s, c, i, way, y, base) {
    const w = this.world,
      { u } = s,
      x = this.bundle.x,
      to = x - way * (26 + i * 9) * u;
    let n = -1;
    await s.carry(560, k => {
      const f = Math.floor(k * 14) % TURNS.length;
      if (f !== n) {
        const pic = TURNS[(n = f)];
        paint(c.el, COIN.w, COIN.h, Array.from({ length: COIN.w * COIN.h }, (_, j) => {
          const a = (j % COIN.w) - ((COIN.w - pic.w) >> 1);
          return a >= 0 && a < pic.w ? pic.px[Math.floor(j / COIN.w) * pic.w + a] : null;
        })); // prettier-ignore
      }
      c.at(lerp(x, to, k), lerp(y, base, k * k) - 40 * u * hill(k));
    });
    c.away(0);
    const t = w.things.coin(s.pet, to, { on: this.bundle.surface, alt: 1 });
    w.things.kick(t, 0, 150);
    setTimeout(() => w.things.pick(t, s.pet.asked), 520 + i * 130);
  }
  /* those who stand about turn round for it. Gives them */
  audience(p, x) {
    const l = this.world.pets.filter(q => q !== p && this.world.free(q) && !q.roof && !q.asleep);
    for (const q of l) q.go(async () => {
      q.dir = Math.sign(x - q.x) || q.dir;
      q.loop(q.pick('quiet'));
      await q.wait(9000);
    }, 'moment'); // prettier-ignore
    return l;
  }
  /* sparks out of the knot, more and more of them; what it gives ends that */
  shine(s, x, y, colour, rank) {
    let on = true,
      n = 0;
    (async () => {
      while (on) {
        this.spark(s, x, y, one([colour, '#fff6dc', '#ffffff']), 14);
        await s.wait(Math.max(45, 150 - 12 * ++n - 10 * rank));
      }
    })();
    return () => (on = false);
  }
  spark(s, x, y, color, far) {
    const { u } = s,
      a = Math.random() * Math.PI,
      v = far * (0.6 + Math.random() * 0.8) * u;
    s.bit(x, y, {
      color,
      size: one([u, 2 * u]),
      to: [
        [Math.cos(a) * v, -Math.sin(a) * v - 4 * u],
        [Math.cos(a) * v * 1.3, -Math.sin(a) * v - 2 * u, 0],
      ],
      ms: 420 + Math.random() * 380,
      easing: 'ease-out',
    });
  }
  /* what there is to keep: it comes up slowly, and lies on the cloth for everybody to see */
  async reveal(s, find, rank, { base, wide, lip, watch, eyes }) {
    const w = this.world,
      p = s.pet,
      { u } = s,
      { x } = this.bundle,
      colour = LIGHT[rank],
      pic = findOf(find.pack, find.kind, find.thing),
      h = pic.h * u,
      show = SHOW[rank],
      up = Math.round(Math.max(12, pic.h * 0.55)), // the middle of its light
      c = s.prop(pic, x, lip(0.55));
    this.inside.el.after(c.el);
    c.el.style.zIndex = 3;
    c.at(x, lip(0.55), h);
    await s.wait(rank > 2 ? 200 : 90);
    if (show.rays) this.rays(s, x, up, show.rays, colour, show.ms + 500);
    w.sounds.effect(`find${rank + 1}`, { x, loud: 0.65 + rank * 0.05, asked: p.asked });
    /* up out of it, a little too high, while the cloth sinks down round it */
    let flat = false;
    await s.carry(rank > 2 ? 520 : 400, k => {
      const e = back(k),
        open = lerp(0.55, 1, clamp(k * 1.4 - 0.2, 0, 1));
      wide(open);
      c.at(x, lip(open) - (5 + rank) * u * hill(k), h * Math.max(0, 1 - Math.min(1, e * 1.05)));
      if (k > 0.55 && !flat) {
        flat = true;
        w.sounds.effect('unfold', { x, loud: 0.45 });
        c.el.style.zIndex = 5;
      }
    });
    wide(1);
    c.at(x, lip(1));
    for (let i = 0; i < show.sparks; i++) s.wait(i * (show.ms / show.sparks) * 0.7).then(() => this.spark(s, x + (Math.random() - 0.5) * pic.w * u, base - Math.random() * h, one([colour, '#fff6dc', '#ffffff']), 12 + 4 * rank)); // prettier-ignore
    /* confetti from under it, which comes down on the ground and stays there for a moment */
    if (rank > 2) {
      w.sounds.effect('pop', { x, asked: p.asked });
      for (let i = 0; i < (rank > 3 ? 46 : 24); i++) {
        const from = base - h * 0.6,
          far = (Math.random() - 0.5) * (rank > 3 ? 190 : 130) * u,
          high = (30 + Math.random() * (rank > 3 ? 70 : 40)) * u,
          low = base - from - 1.25 * u;
        s.bit(x, from, {
          color: one([colour, '#ffd34d', '#ff5f6d', '#5fd38a', '#6ea0ff', '#ffffff']),
          size: 2.5 * u,
          to: [
            [far * 0.45, -high * 0.85],
            [far * 0.65, -high],
            [far * 0.82, -high * 0.7],
            [far, low],
            [far, low, 0],
          ],
          ms: 1100 + Math.random() * 700,
        });
      }
    }
    /* its name, over the light and not in it, where nobody could read it */
    s.bit(x, base - Math.max(h + 15 * u, (up + show.rays * 0.9) * u), {
      text: w.line(find.thing.name),
      color: rank > 3 ? '#ffffff' : colour, // it stands in its own light
      size: Math.max(15, 9 * u),
      to: [
        [0, -9 * u],
        [0, -11 * u],
        [0, -12 * u, 0],
      ],
      ms: show.ms + 900,
      easing: 'ease-out',
    });
    eyes({ eyes: rank > 2 ? 'wide' : 'glad' });
    for (const q of watch) q.go(() => q.act(rank > 2 ? 'party' : 'happy'), 'moment');
    await s.wait(show.ms);
    await this.give(s, c, pic, find, lip(1));
    eyes({ eyes: 'glad' });
  }
  /* beams behind it that turn, from `up` above the ground and never below it. They open, and close again: light, so it needs
     nobody to put it away */
  rays(s, x, up, reach, colour, ms) {
    if (s.still) return;
    const n = 2 * reach + 1,
      h = reach + up,
      blank = () => Array(n * h).fill(null),
      c = s.prop({ w: n, h, px: blank() }, x, s.ground.y + s.u);
    c.el.style.zIndex = 0;
    let last = '';
    s.carry(ms, k => {
      const r = Math.round(reach * Math.min(1, back(Math.min(1, k * 5)), (1 - k) * 6)),
        turn = Math.floor((k * ms) / 90),
        key = `${r} ${turn}`;
      if (key === last || r < 4) return;
      last = key;
      const p = beams(r, turn * 0.05, colour),
        px = blank(),
        off = reach - r;
      p.px.forEach((ink, i) => {
        const y = off + Math.floor(i / p.w);
        if (ink && y < h) px[y * n + off + (i % p.w)] = ink;
      });
      paint(c.el, n, h, px);
    }).then(() => c.away(0));
  }
  /* where it is while he has it on */
  place(q, pic) {
    const [x, y] = pic.at || [0, q.pack.body.h * (pic.how === 'colours' ? 1.15 : 0.8)];
    return [q.x + (q.mirrored ? -1 : 1) * x * q.cell, q.y - (y - 1) * q.cell];
  }
  /* over to whom it is for: he puts it on for everybody to see, or away when it can't be worn */
  async give(s, c, pic, find, y) {
    const w = this.world,
      { u } = s,
      { x } = this.bundle,
      q = w.family.find(p => p.pack === find.pack) || s.pet,
      look = !q.gone && !q.roof && this.box.look(find),
      on = () => {
        this.opens.given = true;
        this.tries(q, find, look);
      };
    if (!look) {
      this.opens.given = true;
      return this.keep(s, c, q, y);
    }
    const to = () => this.place(q, pic),
      flip = q.mirrored;
    w.sounds.effect('hop', { x, loud: 0.45, pitch: 0.9, asked: s.pet.asked });
    await s.carry(pic.how === 'worn' ? 480 : 560, k => {
      const [a, b] = to();
      c.at(lerp(x, a, ease(k)), lerp(y, b, ease(k)) - 30 * u * hill(k));
      if (flip && k > 0.5) c.el.style.transform += ' scaleX(-1)';
    });
    const [a, b] = to();
    if (pic.how === 'colours') {
      /* tipped over his head, and it runs down him */
      const ink = find.thing.swatch;
      await s.carry(220, k => c.at(a, b, 0, Math.PI * 0.8 * ease(k)));
      w.sounds.effect('splash', { x: a, loud: 0.6 });
      for (let i = 0; i < 22; i++) {
        const d = (Math.random() - 0.5) * q.half * 1.6;
        s.bit(a + d * 0.4, b, { color: ink, size: one([2, 3]) * u, delay: i * 14, to: [[d, q.pack.body.h * q.cell * 0.6], [d * 1.1, b === undefined ? 0 : q.y - b, 1], [d * 1.1, q.y - b, 0]], ms: 480, easing: 'ease-in' }); // prettier-ignore
      }
      await s.wait(230);
      on();
      s.carry(260, k => c.at(a, b, 0, Math.PI * 0.8 * (1 - ease(k)))).then(() => {
        c.el.style.zIndex = 0;
        return s.carry(300, k => c.at(a, lerp(b, q.y - q.pack.body.h * q.cell * 0.3, k * k))).then(() => c.away(0));
      });
      return;
    }
    w.sounds.effect('dressed', { x: a, loud: 0.6 });
    if (pic.how === 'costume')
      s.burst(
        a,
        q.y - q.pack.body.h * q.cell * 0.5,
        ['#ffffff', '#e9edf5', LIGHT[TIERS.indexOf(rarityOf(find.thing))]],
        26,
        34 * u,
        3 * u,
      );
    on();
    c.away(0);
    q.wobble(0.1);
  }
  /* it is open at once, whoever was at it */
  hurry() {
    const { loot, pet, run, given } = this.opens,
      w = this.world,
      { find } = loot;
    this.opens = null;
    if (find && !given) {
      const q = w.family.find(p => p.pack === find.pack),
        look = q && !q.gone && this.box.look(find);
      if (look) this.tries(q, find, look);
    }
    if (pet?.run === run && run && !pet.dead) pet.go(() => pet.act(find ? 'party' : 'happy'), 'moment');
    const l = [find && find.thing.name, loot.coins && w.t('coins', { n: loot.coins }), ...loot.snacks.map(f => f.name)].filter(
      Boolean,
    );
    if (pet && !pet.dead) w.news(pet, w.t('snailBrought', { what: l.map(x => w.line(x)).join(', ') }), 'looks');
    if (!this.bundle) return;
    this.bundle.look = { open: 1 };
    w.sounds.effect('unfold', { x: this.bundle.x, loud: 0.5 });
    if (!this.inside) {
      this.inside = new Lying(w, {
        surface: this.bundle.surface,
        x: this.bundle.x,
        look: { open: 1, inside: true },
        pic: bundle,
        mid: BUNDLE.x,
        z: 3,
      });
      this.bundle.el.before(this.inside.el);
    } else this.inside.look = { open: 1, inside: true };
    if (!this.string) {
      const { surface, x } = this.bundle;
      this.string = new Lying(w, {
        surface,
        x: x + this.way * 34 * w.unit,
        pic: () => STRING,
        mid: STRING.w >> 1,
      });
    }
    this.run(() => this.home());
  }
  /* ---- trying it on ---- */
  /* It goes on once, to be seen, and nothing of what you picked changes. After a while he puts it away and has his own things on
     again, and says where it is */
  tries(q, find, look) {
    q.tryOn(look);
    this.trial = { q, find, until: now() + SEEN };
  }
  tried(t) {
    const { q, find, until } = this.trial,
      w = this.world;
    /* gone, or you picked something else meanwhile */
    if (q.dead || !q.tries) return (this.trial = null);
    if (t < until || (!w.free(q, true) && t < until + 4 * SEEN)) return;
    this.trial = null;
    if (!w.free(q, true) || w.still) {
      q.tryOn(null);
      return this.kept(q, find);
    }
    q.go(async () => {
      const s = (q.scene = new Scene(q));
      await s._(this.change(s, q, find));
      s.close();
      if (q.scene === s) q.scene = null;
      this.kept(q, find);
      await q.act('happy');
    }, 'moment');
  }
  kept(q, find) {
    const w = this.world;
    w.news(q, w.t('snailKept', { what: w.line(find.thing.name) }), 'looks', '', () => this.box.wear(find));
  }
  /* out of it again: the paint is shaken off, and everything else goes behind his back, where they keep their things */
  async change(s, q, find) {
    const w = this.world,
      { u } = s,
      pic = findOf(find.pack, find.kind, find.thing),
      [x, y] = this.place(q, pic),
      mid = q.y - q.pack.body.h * q.cell * 0.5;
    if (pic.how === 'colours') {
      q.wobble(0.2);
      w.sounds.effect('splash', { x, loud: 0.5, pitch: 1.2 });
      for (let i = 0; i < 26; i++) {
        const d = i % 2 ? 1 : -1,
          far = q.half + (6 + Math.random() * 22) * u;
        s.bit(q.x + d * q.half * 0.7, mid - Math.random() * q.half * 0.6, { color: find.thing.swatch, size: one([2, 3]) * u, delay: i * 9, to: [[d * far * 0.5, -10 * u], [d * far * 0.8, q.y - mid], [d * far * 0.8, q.y - mid, 0]], ms: 460, easing: 'ease-in' }); // prettier-ignore
      }
      q.tryOn(null);
      return s.wait(540);
    }
    const c = s.prop(pic, x, y);
    c.at(x, y);
    if (pic.how === 'costume') s.burst(q.x, mid, ['#ffffff', '#e9edf5', '#cfd6e6'], 22, 30 * u, 3 * u);
    w.sounds.effect('dressed', { x, loud: 0.45, pitch: 0.85 });
    q.tryOn(null);
    await this.keep(s, c, q, y, x, pic.how === 'worn' && q.mirrored);
  }
  /* ---- and home ---- */
  async home() {
    const w = this.world,
      q = this.snail,
      b = this.bundle,
      u = w.unit;
    this.asked = false;
    if (!q) {
      this.state = 'cloth';
      return;
    }
    this.state = 'home';
    q.el.style.zIndex = 0;
    q.el.ariaLabel = w.t('snail');
    if (this.tucked) await this.wakes();
    if (b) {
      const way = q.flip ? -1 : 1;
      b.lift = 0;
      b.el.style.pointerEvents = 'none';
      await this.wait(350);
      q.look = { ...q.look, eyes: 'open', look: 1 };
      await this.steps(1, 1.8);
      await this.wrap();
      q.look = { ...q.look, sag: 1 };
      const from = b.x;
      w.sounds.effect('hop', { x: b.x, loud: 0.4 });
      await this._(
        b.over(500, k => {
          b.x = lerp(from, q.x - way * u, k);
          b.lift = u * ((ON_BACK + 1) * k + 40 * hill(k));
        }),
      );
      b.remove();
      this.bundle = null;
      q.look = { ...q.look, load: 'cloth', sag: 2, eyes: 'shut' };
      await this.wait(110);
      await this.pose({ sag: 0, eyes: 'glad' }, 650);
    } else q.look = { ...q.look, load: '' };
    q.look = { ...q.look, eyes: 'open', look: 0 };
    /* and out */
    const s = q.ground;
    if (!s) return this.empty();
    const side = w.exits(s, 1) || !w.exits(s, -1) ? 1 : -1; // back to where it came from
    if (side > 0 === q.flip) {
      await this.turn();
    }
    this.route.out = w.exits(s, side);
    const gone = () =>
      side > 0
        ? q.x > (q.ground?.x1 ?? -1) + 34 * u * (this.route.out ? 1 : -1)
        : q.x < (q.ground?.x0 ?? 1e9) - 34 * u * (this.route.out ? 1 : -1);
    if ((side > 0 ? s.x1 - q.x : q.x - s.x0) > FAR * u) await this.slideOff(side);
    while (!gone()) await this.steps(1, 1.3);
    if (!this.route.out) await this._(q.over(700, k => (q.sink = k)));
    this.empty();
  }
  /* the cloth is folded, with the string round it */
  async wrap() {
    const w = this.world,
      b = this.bundle,
      u = w.unit;
    this.inside?.remove();
    this.inside = null;
    /* the cloth, with the string round it */
    for (const folds of [1, 2]) {
      w.sounds.effect('page', { x: b.x, loud: 0.35, pitch: 0.9 + folds * 0.15 });
      b.look = { folds };
      await this.wait(150);
    }
    const { string } = this;
    if (string) {
      const from = string.x;
      await this._(string.over(240, k => ((string.x = lerp(from, b.x, k)), (string.lift = 14 * u * hill(k) + 5 * u * k)))); // prettier-ignore
      string.remove();
      this.string = null;
    }
    b.look = { folds: 3 };
    await this.wait(140);
  }
  /* the snail has left already: whoever opened it, or else whoever is free, folds the cloth up and puts it behind his back, where they keep their things */
  tidy(t) {
    const w = this.world,
      b = this.bundle,
      l = w.family.filter(p => w.free(p) && (!p.busy || p.busy === 'act') && w.reach(p).some(s => s.key === b.surface)),
      near = l.sort((a, c) => (a.key !== b.surface) - (c.key !== b.surface) || Math.abs(a.x - b.x) - Math.abs(c.x - b.x))[0];
    b.el.style.pointerEvents = 'none';
    if (w.still) return this.empty();
    this.lay ||= t;
    /* he is still glad about it: that is not for long */
    if (this.opener && !l.includes(this.opener) && !this.opener.dead && t - this.lay < 6000) return;
    const p = l.includes(this.opener) ? this.opener : near;
    if (!p || this.folds > t) return;
    this.folds = t + 12000; // if he is taken away from it, somebody else does it
    p.go(async () => {
      if (
        !(await p.approach({ surface: b.surface, x: b.x, live: true }, p.half + 28 * w.unit, Math.sign(p.x - b.x))) ||
        this.bundle !== b
      )
        return;
      p.loop(p.pick('quiet'));
      this.run(() => this.fold(p));
      await p.wait(1300);
      this.folds = 0;
    }, 'moment');
  }
  async fold(p) {
    const w = this.world,
      b = this.bundle,
      u = w.unit;
    await this.wrap();
    const { x, y } = { x: b.x, y: b.ground?.y ?? p.y };
    w.sounds.effect('hop', { x, loud: 0.4 });
    await this._(
      b.over(480, k => {
        const e = ease(k);
        b.x = lerp(x, p.x, e);
        b.lift = lerp(0, y - p.y + p.pack.body.h * p.cell * 0.3, e) + 26 * u * hill(k);
        if (k > 0.62) b.el.style.zIndex = 0;
      }),
    );
    this.empty();
  }
  /* a long way home: into its shell, and off it goes like a stone on ice */
  async slideOff(side) {
    const q = this.snail,
      u = this.world.unit,
      { x } = q,
      end = () => (side > 0 ? (q.ground?.x1 ?? x) : (q.ground?.x0 ?? x)) + side * 36 * u * (this.route.out ? 1 : -1);
    for (const [k, ms] of [[0.35, 70], [0.65, 80], [1, 160]]) await this.pose({ q: k }, ms); // prettier-ignore
    this.world.sounds.effect('whoosh', { x, loud: 0.4, pitch: 0.8 });
    await this._(
      q.over(clamp((Math.abs(end() - x) / u) * 5, 900, 2600), k => {
        q.x = lerp(x, end(), k * k);
        this.edges();
      }),
    );
  }
}
