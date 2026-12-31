/* Everything on one transparent layer over a page: the mascots, their helpers, the things they bring and the ball.
   It knows nothing about the page it is on, and nothing about any one mascot. */
import { sharpen } from './animator.js';
import { listen, nap } from './nap.js';
import { NEAR } from './gaze.js';
import { density, el, now, unitOf } from './util.js';
import { LUCKY, MAX_SNACKS, TOOLS, XP, bought, carriedAlong, levelCoins, levelOf, one, quietMode, visiting } from './rules.js';
import { coinIcon } from './coin.js';
import { collect, watched } from './book.js';
import { icon } from './icons.js';
import { Pet } from './pet.js';
import { Scene } from './scene.js';
import { Crew } from './little.js';
import { SnailPost } from './snailpost.js';
import { Stories } from './storytelling.js';
import { Ball, Things } from './things.js';
import { Tag } from './tag.js';
import { Together } from './together.js';
import { Manners } from './manners.js';
import { Sounds } from './sound.js';
import { Company } from './company.js';
import { Odds } from './odds.js';
import { order } from './order.js';
import { Spots } from './spot.js';
import { Party } from './party.js';
import { NewYear } from './newyear.js';
import { Post } from './post.js';
import { Games } from './games.js';
import { Wishes } from './wishes.js';

const STEP = 28, // px between two cards they just step over
  LIFT = 6; // px a card may rise or grow under the pointer

/* did the ledge, or one of the cards it is made of, move to the side? */
const shifted = (was, is) =>
  was.parts.length !== is.parts.length ||
  is.parts.some((p, i) => {
    const q = was.parts[i];
    return p.key !== q.key || Math.abs(p.x0 - q.x0) >= 0.1 || Math.abs(p.x1 - q.x1) >= 0.1;
  });

/* what a mascot must never stand in front of for long */
/* where you write */
const TEXT =
  'textarea, [contenteditable]:not([contenteditable=false]), input:not([type=range], [type=checkbox], [type=radio], [type=color], [type=file])';
const CONTROLS =
  'button, input, select, textarea, [role=button], [role=radio], [role=checkbox], [role=option], [role=menuitem], [role=tab], [contenteditable=true]';
export class World {
  /* places: [{ id, elements(), hang, high, at(element) }] in the order they are preferred.
       hang   they hang under it instead of standing on it
       high   only those who fly get there on their own, the others when you put them there
       at     where the edge is, in window pixels, when it isn't the top (or with hang the bottom) of the element
       of     { x0, x1 } of the whole thing the edge belongs to, in window pixels, when something lies over a part of it: what
              is covered is no longer there to stand on, but whoever stands on the rest isn't pushed along
       shut   [left, right] of an element: whether something is in the way at that end, so nobody comes or goes there
       apart  two of them side by side stay two ledges, also when there is hardly a gap: each can move on its own
     What elements() gives needn't be an element: a page that paints everything on one canvas hands in objects with `drawn: true`,
     isConnected, contains() and getBoundingClientRect(), and says itself what can be seen. The same goes for avoid().
     'floor' and 'ceiling' are the edges of the layer, unless their place finds elements of its own.
     screens() for a layer over several screens: [{ x0, y0, x1, y1 }] of each, in pixels of the layer. Without it the layer
               is one page. heard() says whether they may be heard, instead of whether the page is in front. */
  constructor({
    layer,
    packs,
    cast = [],
    places,
    settings,
    save,
    t,
    line = text => text,
    onSave = () => {},
    onLevel = () => {},
    onPanel = () => {},
    onMenu = () => false,
    onOpen = () => {},
    homeSide = () => 'right',
    still,
    quakes = () => layer,
    lands = () => {},
    screens,
    heard,
    avoid = () => [],
    taken = null,
    mail = null,
    parcels = null,
    tale = null,
    birthdays = null,
    naps = null,
    glides = true,
    points = true,
    invites,
    clouds = true,
  }) {
    Object.assign(this, {
      layer,
      packs,
      cast,
      places,
      settings,
      save,
      t,
      line,
      onSave,
      onLevel,
      onPanel,
      onMenu,
      onOpen,
      homeSide,
      quakes,
      lands,
      screens,
      heard,
      avoid,
      taken, // for a host that knows what is where: (x0, y0, x1, y1) => is something of its own in this box of the window?
      naps, // for a host that calls wake() itself for whatever moves: () => how many ms before a frame it has to be asked for one, or false for no naps
      points, // false: nobody says where the pointer is while it is on something else, so no games that follow it
      glides, // false: the host lets them glide from one place to the next by itself
      clouds, // false: what somebody wishes for is said in words, where a picture in a cloud would be too coarse
      stirred: now(),
      pets: [],
      parting: new Set(), // switched off, and on their way out
      friends: new Map(), // mascots that are only visiting, by id: { id, pack, own, of }
      littles: new Set(),
      toy: null,
      gone: false,
      touched: now(),
      typed: -1e9,
      last: now(),
      born: now(),
      thought: 0,
      looks: Math.floor(Math.random() * 60),
      state: { state: 'idle', helpers: [], waiting: null },
      ids: new WeakMap(),
      seen: new WeakMap(),
      count_: 0,
      steps: 0,
      ends: new Map(),
      told: new Set(), // mistakes the page has heard of
      tops: {},
    });
    const less = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.holds = still || (() => !!less?.matches);
    this.watched = Object.fromEntries(packs.map(p => [p.id, watched(p)]));
    this.odds = new Odds(this);
    this.things = new Things(this);
    this.tag = new Tag(this);
    this.spots = new Spots(this);
    this.post = new Post(this, mail);
    this.snailpost = new SnailPost(this, parcels);
    this.stories = new Stories(this, tale);
    this.party = new Party(this, birthdays);
    this.newyear = new NewYear(this, () => !!birthdays?.hush());
    this.crew = new Crew(this);
    this.together = new Together(this);
    this.manners = new Manners(this);
    this.sounds = new Sounds(this);
    this.company = new Company(this);
    this.games = new Games(this, invites); // invites: () => may one of them ask you for a game by itself now
    this.wishes = new Wishes(this);
    this.offs = [];
    const on = (name, fn, o) => {
        addEventListener(name, fn, o);
        this.offs.push(() => removeEventListener(name, fn, o));
      },
      touch = () => {
        this.touched = now();
      };
    layer.onmousedown = e => e.preventDefault(); // a click on a mascot never takes the cursor out of what you are typing
    on(
      'pointermove',
      e => {
        touch();
        const b = layer.getBoundingClientRect();
        this.look = { x: e.clientX - b.left, y: e.clientY - b.top };
        this.pointer = { x: e.clientX, y: e.clientY, down: e.buttons > 0, touch: e.pointerType === 'touch' };
        this.yield();
        this.tag.point(e.target);
        const { x, y } = this.look;
        if (this.tag.on || this.pets.some(p => Math.hypot(p.x - x, p.y - y) < NEAR * Math.max(1, this.unit) + p.high))
          this.wake();
      },
      { passive: true },
    );
    on(
      'pointerdown',
      e => {
        touch();
        this.tag.press();
        this.games.press(e);
        const b = layer.getBoundingClientRect(); // a tap on what one of them says sends it away; what is under it gets the tap as well
        for (const p of this.pets) {
          const s = p.bubble && !p.asking && p.said;
          if (
            s &&
            e.clientX - b.left > s.x &&
            e.clientX - b.left < s.x + s.w &&
            e.clientY - b.top > s.y &&
            e.clientY - b.top < s.y + s.h
          )
            if (!p.bubble.contains(e.target)) p.hush();
        }
      },
      { passive: true },
    );
    /* a finger that is lifted points at nothing any more */
    const up = e => {
      if (this.pointer) this.pointer.down = false;
      this.yield();
      if (e.pointerType === 'touch') this.pointer = null;
    };
    on('pointerup', up, { passive: true });
    on('pointercancel', up, { passive: true });
    on('visibilitychange', () => this.sounds.obey()); // nothing is drawn any more, so nobody would ask
    on('blur', () => {
      this.pointer = null;
      this.yield();
    });
    on(
      'pointerout',
      e => {
        if (!e.relatedTarget && e.pointerType !== 'touch') this.pointer = null;
      },
      { passive: true },
    );
    on('keydown', touch, true);
    for (const e of ['pointerup', 'click', 'keydown']) on(e, q => this.sounds.touch(q), { passive: true, capture: true });
    on(
      'input',
      e => {
        touch();
        this.typed = now();
        /* a slider is no text */
        const x = e.target?.closest?.(TEXT);
        if (!x || this.layer.contains(x)) return;
        const r = x.getBoundingClientRect(),
          b = layer.getBoundingClientRect();
        this.company.note({ x0: r.left - b.left, x1: r.right - b.left, y0: r.top - b.top, y1: r.bottom - b.top });
      },
      true,
    );
    const ears = naps ? null : listen(this);
    if (ears) this.offs.push(ears.stop);
    const tick = t2 => {
      this.raf = requestAnimationFrame(tick);
      /* the first frame after a nap may say it began before the picture was due, and then nobody would change it */
      this.step(this.dozed ? Math.max(t2, now()) : t2);
      this.dozed = false;
      if (this.empty && !this.parting.size) return this.rest();
      const early = this.naps ? this.naps() : ears ? 0 : false,
        ms = early === false ? 0 : nap(this, this.last);
      if (!ms) return;
      ears?.see([layer, ...this.surfaces().flatMap(s => s.el || [])]);
      cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.dozed = true;
      /* a browser is only exact about short waits, so the last bit is one of its own */
      const due = this.last + ms - early;
      this.dozes = setTimeout(() => (this.dozes = setTimeout(this.wake, due - now())), due - now() - 25);
    };
    /* something moves, or is about to */
    this.wake = () => {
      clearTimeout(this.dozes);
      if (!this.gone) this.raf ||= requestAnimationFrame(tick);
    };
    this.apply(settings);
    this.wake();
  }
  /* all of them were switched off: once the last one has walked out, nothing is drawn and no clock runs */
  get empty() {
    return this.settings.on === false;
  }
  rest() {
    clearTimeout(this.dozes);
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.sounds.close();
    this.layer.classList.add('pxm-hidden');
  }
  /* How fast the fastest of them is on the screen, in pixels a second. A stroll doesn't count, however quick somebody's is */
  get pace() {
    const l = [...this.pets, ...this.parting].filter(p => p.air || p.player.id !== p.pack.moves.walk.id);
    return Math.max(0, ...l.map(p => p.going || 0)) * density();
  }
  /* asked every time, so a switch on the page works right away */
  get still() {
    return this.holds();
  }
  /* ---- settings ---- */
  apply(s) {
    this.settings = s;
    const pets = this.empty ? [] : s.pets;
    if (!this.empty) this.wake();
    this.unit = unitOf(s.size);
    this.layer.classList.toggle('pxm-through', s.through);
    this.layer.classList.toggle('pxm-hidden', this.mode() === 'hidden');
    this.measured = 0;
    for (const p of [...this.pets])
      if (p.friend ? this.empty || this.friends.get(p.id) !== p.friend : !pets.includes(p.id)) {
        for (const t of this.things.all) if (t.by === p) this.together.put(t);
        this.parting.add(p);
        p.leave();
        this.pets.splice(this.pets.indexOf(p), 1);
        for (const t of [...this.things.set, ...this.things.meals]) if (t.pet === p) this.things.lift(t, true);
      }
    /* in the order they moved in, not the one they are listed in */
    for (const pack of pets.map(id => this.packs.find(p => p.id === id)))
      if (pack && !this.pets.some(p => p.id === pack.id)) {
        for (const q of [...this.parting]) if (q.id === pack.id) q.remove(); // it changed its mind
        const p = new Pet(this, pack);
        this.pets.push(p);
        p.x = p.free(p.homeX());
        if (this.last - this.born > 5000) setTimeout(() => this.greet(p), 2600);
      }
    if (!this.empty)
      for (const f of this.friends.values())
        if (!this.pets.some(p => p.friend === f)) {
          const p = new Pet(this, f.pack, f);
          this.pets.push(p);
          if (f.called) continue;
          p.x = p.free(p.homeX());
          setTimeout(() => this.greet(p), 2600);
        }
    for (const p of this.pets) {
      p.dressUp();
      if (!s.bubbles && !p.asking) p.hush();
    }
    this.share();
    this.things.trim(this.empty ? 0 : s.things);
    if (!this.sounds.on) this.sounds.close();
    this.sync();
  }
  /* those who live here */
  get family() {
    return this.pets.filter(p => !p.friend);
  }
  /* Somebody comes to visit, and there may be one of the same kind already. id: a name of its own, 'bruno@mila'. pack: which
     mascot. of: whose it is. how: { name, xp, wear, colour, place, at }. Nothing of it is ever saved. Gives the mascot, or
     nothing when nobody is out or that pack isn't here */
  welcome(id, pack, { of = '', ...how } = {}) {
    const p = this.packs.find(q => q.id === pack);
    if (!p || this.empty || this.packs.some(q => q.id === id)) return null;
    const f = this.friends.get(id);
    if (f?.pack === p) {
      /* it is here already, and has changed at home */
      Object.assign(f, { of, own: visiting(p, how) });
      for (const q of this.pets) if (q.friend === f) q.dressUp();
    } else if (!f) {
      this.friends.set(id, { id, pack: p, of, own: visiting(p, how) });
      this.apply(this.settings);
    }
    return this.pets.find(q => q.id === id) || null;
  }
  /* The same for a scene: it isn't seen until somebody has it come in, and there it goes to x on that surface. Everybody else takes
     no notice */
  invite(id, pack, how, surface, x) {
    const p = this.packs.find(q => q.id === pack);
    if (!p || this.empty || this.friends.has(id) || this.pets.some(q => q.id === id)) return null;
    this.friends.set(id, { id, pack: p, of: '', own: visiting(p, how), called: { surface, x, waits: true } });
    this.apply(this.settings);
    return this.pets.find(q => q.id === id) || null;
  }
  /* and goes home, by the side like everybody who leaves. Without an id: all of them */
  farewell(id) {
    for (const k of [...this.friends.keys()]) if (!id || k === id) this.friends.delete(k);
    this.apply(this.settings);
  }
  /* a mascot was added or taken out while the page is open */
  know() {
    this.watched = Object.fromEntries(this.packs.map(p => [p.id, watched(p)]));
    this.together.know();
  }
  /* somebody has arrived, and those who have something to say about that say it */
  greet(p) {
    if (this.gone || p.dead || this.together.welcome(p)) return;
    for (const q of this.pets) {
      if (q === p || q.busy || q.status !== 'idle' || q.roof || q.key !== p.key) continue;
      const x = q.reaction('arrives', p);
      if (x) q.go(() => q.respond(x, p));
    }
  }
  mode() {
    return quietMode(this.settings);
  }
  /* for a host that hears of your typing in another way. place: see Company.note(), or the name of the place you write in */
  types(place) {
    if (typeof place === 'string') {
      const s = this.surfaces().find(s => s.place === place);
      place = s && { x0: s.x0, x1: s.x1, y0: s.y, y1: s.y + 40 };
    }
    this.touched = this.typed = now();
    this.company.note(place);
  }
  /* asked: you clicked something, so you are done typing */
  calm(asked) {
    return (
      this.mode() !== 'off' ||
      (!asked && (now() < this.wishes.hushed || (this.settings.quietTyping && now() - this.typed < 2500)))
    );
  }
  /* ---- places, measured once per screen frame ---- */
  surfaces() {
    if (this.measured === this.last) return this.all;
    this.measured = this.last;
    this.off = (this.avoid?.() || []).filter(e => e.isConnected && this.shown(e)).map(e => ({ e, r: e.getBoundingClientRect() }));
    const b = this.layer.getBoundingClientRect(),
      out = [],
      add = (place, key, x0, x1, y, { hang, high, of, apart, shut } = {}, e = null) => {
        const all = e && of?.(e),
          part = all ? { key, x0: all.x0 - b.left, x1: all.x1 - b.left, y } : { key, x0, x1, y };
        out.push({
          place,
          key,
          x0,
          x1,
          y,
          hang: !!hang,
          high: !!high,
          cut: !!all,
          apart: !!apart,
          shut: (e && shut?.(e)) || [false, false],
          el: e,
          pad: e?.pad,
          parts: [part],
        });
      };
    for (const p of this.places)
      for (const e of p.elements?.() || []) {
        const r = e.isConnected && this.shown(e) ? e.getBoundingClientRect() : null;
        if (
          !r ||
          (!e.drawn && this.off.some(q => q.e !== e && q.e.contains(e))) ||
          r.width < 60 ||
          r.right < b.left + 60 ||
          r.left > b.right - 60
        )
          continue;
        const y = (p.at?.(e) ?? (p.hang ? r.bottom : r.top)) - b.top;
        if (y < 0 || y > b.height + 1 || (!p.hang && y < 40)) continue;
        let n = this.ids.get(e);
        if (!n) this.ids.set(e, (n = ++this.count_));
        add(p.id, `${p.id}#${n}`, Math.max(0, r.left - b.left), Math.min(b.width, r.right - b.left), y, p, e);
      }
    this.join(out);
    if (!out.some(s => s.place === 'floor')) add('floor', 'floor', 0, b.width, b.height);
    if (!out.some(s => s.place === 'ceiling')) add('ceiling', 'ceiling', 0, b.width, 0, { hang: true });
    return (this.all = out);
  }
  /* A row of cards is one ledge, not four with a gap to jump: the leftmost keeps its name for all of them. A card that rises
     or grows a little under the pointer is still part of the row, and the row stays where the others are */
  join(l) {
    const row = [...l].filter(s => !s.hang && !s.high && !s.apart).sort((p, q) => p.x0 - q.x0);
    for (const s of row) {
      const to = row.find(
        q =>
          q !== s &&
          !q.gone &&
          q.place === s.place &&
          Math.abs(q.parts[0].y - s.y) < LIFT &&
          q.x0 <= s.x0 &&
          s.x0 - q.x1 <= STEP &&
          s.x0 - q.x1 > -LIFT,
      );
      if (!to) continue;
      to.x1 = Math.max(to.x1, s.x1);
      to.y = Math.max(to.y, s.y);
      to.parts.push(...s.parts);
      s.gone = true;
      l.splice(l.indexOf(s), 1);
    }
  }
  /* The page moved or resized what they stand on, a sidebar opened for example: everybody and everything on it goes along,
     and whoever is on the way to a spot gets to the same spot */
  slide() {
    for (const s of this.surfaces()) {
      const was = this.ends.get(s.key);
      this.ends.set(s.key, s);
      if (!was || !shifted(was, s)) continue;
      const to = (x, half) => carriedAlong(x, was, s, half);
      for (const p of this.pets) p.slide(s.key, to);
      this.spots.slide(s.key, to);
      this.snailpost.slide(s.key, to);
      for (const l of this.littles)
        if (l.surface === s.key) {
          l.x = to(l.x, 0);
          if (l.way) l.way = l.way.map(x => to(x, 0));
        }
      for (const q of this.things.all)
        if (!this.things.coins.has(q) && q.surface === s.key && !q.by) q.x = to(q.x, (q.w * this.unit) / 2);
      if (this.toy && this.toy.surface === s.key && !this.toy.held) this.toy.x = to(this.toy.x, 0);
    }
  }
  /* Another page may lie over an element that is still there, or it is only hidden: nobody stands on that. A small menu
     over a part of it doesn't count. Looked at a few times a second. */
  shown(e) {
    if (e.drawn) return true;
    const was = this.seen.get(e);
    if (was && this.last - was.at < 250) return was.ok;
    const r = e.getBoundingClientRect(),
      hits = [0.1, 0.35, 0.65, 0.9].map(k => {
        const l = document.elementsFromPoint?.(r.left + r.width * k, r.top + Math.min(4, r.height / 2)) || [],
          q = l.find(x => !this.layer.contains(x));
        return !q || e.contains(q) || q.contains(e) || !this.solid(q, e);
      }),
      ok =
        e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false &&
        (r.height < 2 || hits.some(Boolean));
    this.seen.set(e, { at: this.last, ok });
    return ok;
  }
  /* a page of its own is opaque; a dialog and what darkens the page behind it are not a reason to fall */
  solid(q, e) {
    for (let x = q; x && !x.contains(e); x = x.parentElement) {
      if (x.matches('dialog, [role=dialog], [role=menu], [role=listbox], [aria-modal=true]')) return false;
      const c = getComputedStyle(x).backgroundColor;
      if (!/^(transparent|rgba|.*\/)/.test(c)) return true;
    }
    return false;
  }
  /* 'floor' is any floor there is, the one under x if you say so */
  surface(key, x) {
    const l = this.surfaces(),
      s = l.find(q => q.key === key);
    if (s || key !== 'floor') return s;
    const off = q => (x === undefined ? 0 : Math.max(q.x0 - x, x - q.x1, 0));
    return l.filter(q => q.place === 'floor').reduce((a, q) => (!a || off(q) < off(a) ? q : a), undefined);
  }
  /* how far down somebody can fall there: to the bottom of the lowest screen, or to its taskbar */
  bottom(x) {
    const l = (this.screens?.() || []).filter(s => x >= s.x0 && x <= s.x1);
    /* a Mac's Dock doesn't go from side to side: beside it the screen goes on to its end */
    const low = s => (s.bar && (x < s.bar.x0 || x > s.bar.x1) ? s.y1 : (s.work?.y1 ?? s.y1));
    return l.length ? Math.max(...l.map(low)) : this.layer.clientHeight;
  }
  /* How much of something at x whose feet are at y is behind the taskbar: whoever jumps down there, or comes up from there, is
     never in front of it. A page has nothing like that, there the window itself is the end */
  behind(x, y) {
    return this.screens?.()?.length ? Math.max(0, y - this.bottom(x)) : 0;
  }
  /* The part of the layer you can see around this point: all of it, or the screen it is on with the ones that go on to its
     left and right at this height. `y0` and `y1` are those of the screen itself. Past every screen it is the nearest one.
     half: only the ones that show all of something that reaches so far up and down */
  view(x, y, half = 0) {
    const v = this.screen(x, y),
      row = (this.screens?.() || []).filter(s => s.y0 < y - half && s.y1 >= y + half);
    for (let n = 0; n < row.length; n++)
      for (const s of row) {
        if (Math.abs(s.x0 - v.x1) < 2) v.x1 = s.x1;
        if (Math.abs(s.x1 - v.x0) < 2) v.x0 = s.x0;
      }
    return v;
  }
  /* the one screen this point is on, or the nearest one. A page is one screen */
  screen(x, y) {
    const all = this.screens?.();
    if (!all?.length) return { x0: 0, y0: 0, x1: this.layer.clientWidth, y1: this.layer.clientHeight };
    const off = s => Math.hypot(Math.max(s.x0 - x, x - s.x1, 0), Math.max(s.y0 - y, y - s.y1, 0)),
      { x0, y0, x1, y1 } = all.reduce((a, s) => (off(s) < off(a) ? s : a));
    return { x0, y0, x1, y1 };
  }
  /* Does it go on past this end, so that you would see somebody there? Then the end is an edge to jump off, not a way out */
  ledge(s, side) {
    const all = this.screens?.(),
      x = side > 0 ? s.x1 : s.x0;
    if (all?.length) return all.some(q => x + side * 14 > q.x0 && x + side * 14 < q.x1 && s.y - 20 > q.y0 && s.y - 20 < q.y1);
    return s.place !== 'floor' && (side > 0 ? x < this.layer.clientWidth - 12 : x > 12);
  }
  /* By which end somebody at x leaves, or comes back: the nearer one, unless something is in the way there. From the taskbar they
     walk out where the screens end and don't jump off it onto the next one, as long as there is such an end */
  nearer(s, x) {
    const side = x - s.x0 < s.x1 - x ? -1 : 1,
      [l, r] = s.shut || [];
    if (s.place === 'floor' && !this.exits(s, side) && this.exits(s, -side)) return -side;
    return (side < 0 ? l && !r : r && !l) ? -side : side;
  }
  /* is that end the way out: neither an edge to jump off, nor is something in the way? */
  exits(s, side) {
    return !s.shut?.[side < 0 ? 0 : 1] && !this.ledge(s, side);
  }
  /* where this mascot may be right now, best first */
  /* the ones it gets to without you */
  reach(pet) {
    return this.standing(pet).filter(
      s =>
        s.hang ||
        ((!s.high || pet.flies) &&
          s.y - this.view((s.x0 + s.x1) / 2, s.y).y0 > (pet.flies ? pet.crest : pet.tall * pet.cell * 0.9)),
    );
  }
  /* is there room for one more? */
  roomy(pet, s) {
    const l = this.pets.filter(p => p !== pet && !p.gone && (p.heading || p.on) === s.key);
    const taken = this.spots.taken(s.key);
    return l.reduce((sum, p) => sum + p.half * 1.7, pet.half * 1.7 + taken) <= s.x1 - s.x0;
  }
  standing(pet) {
    const l = this.surfaces().filter(s => this.settings.places.includes(s.place) && (!s.hang || pet.pack.hang));
    return l.some(s => !s.hang) ? l : [...l, this.surface('floor')];
  }
  /* what somebody asked them to keep off, in this box of the layer */
  kept(x0, y0, x1, y1) {
    this.surfaces();
    if (!this.off.length) return null;
    const { left, top } = this.layer.getBoundingClientRect();
    return (
      this.off.find(({ r }) => r.left < x1 + left && r.right > x0 + left && r.top < y1 + top && r.bottom > y0 + top)?.e || null
    );
  }
  /* the control of the page at this point of the layer, whatever of ours is in front of it */
  control(x, y, links = false) {
    const off = this.kept(x, y, x, y);
    if (off) return off;
    const b = this.layer.getBoundingClientRect(),
      e = document.elementsFromPoint?.(x + b.left, y + b.top).find(q => !this.layer.contains(q)),
      a = e?.closest('a[href]');
    if (!e || a) return links && a ? a : null; // text with a link in it scrolls by all the time: no reason to move
    return e.closest(CONTROLS) || (getComputedStyle(e).cursor === 'pointer' ? e : null);
  }
  /* What the pointer is near: a control right under it goes first, so the mascot in front turns see-through and lets the
     click pass. Its own button shows up beside it and stays solid. */
  yield() {
    const at = this.pointer,
      b = at && this.layer.getBoundingClientRect(),
      x = at && at.x - b.left,
      y = at && at.y - b.top,
      t = now();
    this.spots.yield(at, x, y);
    for (const p of this.pets) {
      const up = at && (p.roof ? y - p.y : p.y - y), // how far from its feet, towards its head
        far = at && x - p.x,
        near = at && Math.abs(far) < p.half + 6 && up > -2 && up < p.high + 6,
        on = !!near && !p.held && !at.down && !!this.control(x, y, true);
      if (at && !at.down && !p.silent && !p.air && Math.abs(far) < p.half + 36 && up > -8 && up < p.high + 34)
        p.nearTo = t + (at.touch ? 3000 : 400);
      const close = !p.held && !p.silent && !this.settings.through && t < (p.nearTo || 0); // a button no click gets to is none
      if (on !== !!p.yields) p.root.classList.toggle('pxm-yield', (p.yields = on));
      if (close && !p.close) p.dotted = 0; // the button chooses its side anew
      if (close !== !!p.close) p.root.classList.toggle('pxm-near', (p.close = close));
    }
  }
  /* would it hide a control there? */
  covers(p, x, s, talk = true) {
    const high = p.pack.body.h * p.cell,
      wide = p.half + 4 * this.unit; // a staff or a tail sticks out a little
    if (this.kept(x - wide, s.hang ? s.y + 2 : s.y - high, x + wide, s.hang ? s.y + high : s.y - 2)) return true;
    for (const up of [0.12, 0.5, 0.92, 1 + (p.pack.body.over ?? 8) / p.pack.body.h])
      for (const side of [-1, 0, 1]) if (this.control(x + side * wide, s.hang ? s.y + high * up : s.y - high * up)) return true;
    const b = p.asking && p.bubble;
    if (!b || !talk) return false;
    const at = p.bubbleAt(x, s);
    return [0.1, 0.5, 0.9].some(k => [0.15, 0.85].some(m => this.control(at.x + k * b.offsetWidth, at.y + m * b.offsetHeight)));
  }
  /* the nearest spot on the same place where it hides nothing and nobody stands */
  clear(p, s, near = p.x) {
    const [a, b] = p.range(s),
      l = [];
    for (let x = a; x <= b; x += 24) l.push(x);
    l.sort((m, n) => Math.abs(m - near) - Math.abs(n - near));
    /* Asking the page what is at a point takes long on one with thousands of elements. A host that says itself what is taken
       leaves only a few spots to be looked at */
    const { left, top } = this.layer.getBoundingClientRect(),
      full = x =>
        this.taken?.(
          x - p.half + left,
          (s.hang ? s.y + 2 : s.y - p.high) + top,
          x + p.half + left,
          (s.hang ? s.y + p.high : s.y - 2) + top,
        );
    const free = talk => {
      let tries = this.taken ? 3 : Infinity;
      return l.find(x => !this.crowded(p, x, s) && !full(x) && tries-- > 0 && !this.covers(p, x, s, talk));
    };
    return free(true) ?? free(false);
  }
  crowded(p, x, s) {
    if (this.spots.crowds(p, x, s)) return true;
    return this.pets.some(
      q =>
        q !== p &&
        !q.gone &&
        (!q.air || q.busy === 'hello') &&
        q.key === s.key &&
        Math.abs(q.bound - x) < (q.half + p.half) * 0.8,
    );
  }
  /* the lowest thing overhead, for secrets that need something to hang from */
  above(x) {
    return this.surfaces()
      .filter(s => s.hang && x > s.x0 + 30 && x < s.x1 - 30)
      .sort((a, b) => b.y - a.y)[0];
  }
  /* ---- what the host says ---- */
  onState(s) {
    this.state = s;
    this.share();
    this.sync();
  }
  /* crew: how many of them it takes, when it isn't for everybody */
  share() {
    const { state, crew = Infinity } = this.state;
    this.pets.forEach((p, i) => p.react(i < crew ? state : 'idle'));
  }
  /* chat: { id, name } when it happened in another chat than the open one */
  onMoment(kind, chat) {
    const p = this.pets[0];
    this.steps = kind === 'tool' || kind === 'slip' ? this.steps + 1 : 0;
    if (!p) return;
    if (kind === 'tool' && this.steps <= TOOLS) this.earn(p, 'tool');
    if (kind === 'slip') p.wince();
    if (chat?.name && this.settings.bubbles && (kind === 'done' || kind === 'failed'))
      this.news(p, this.t(kind === 'done' ? 'doneIn' : 'failedIn', { name: chat.name }), '', '', () => this.onOpen(chat.id));
    const all = chat ? [p] : this.pets; // for another chat not everybody stops what they do
    if (kind === 'failed') for (const q of all) q.moment('failed');
    if (kind === 'done') {
      const news = this.settings.snacks ? this.snack(p) : '';
      for (const q of this.pets) {
        if (all.includes(q)) q.moment('done', q === p && !chat?.name ? news : '');
        this.count(q, 'done');
        this.earn(q, 'done');
      }
    }
  }
  sync() {
    this.crew.sync(this.empty || this.mode() === 'hidden' ? [] : this.state.helpers.slice(0, this.settings.helpers));
    this.ask();
  }
  /* The first mascot asks for you, once for every question: after you pressed it, or have the chat open in front of you, that is enough. */
  ask() {
    const p = this.pets[0],
      { waiting: w, here, name } = this.state;
    if (w !== this.answered) this.answered = null;
    const due = !!w && !this.answered;
    /* but what has answers of its own is no chat's question */
    for (const q of this.pets) if (q.asking && !q.bubble?.own && (q !== p || !due || q.asking !== w)) q.hush();
    if (due && p && !p.asking && !p.silent && !p.air && !p.scene)
      p.say(name && !here ? this.t('needsYouIn', { name }) : this.t('needsYou'), () => this.answer(), here ? 5000 : 0, w);
  }
  answer() {
    const w = this.state.waiting;
    this.answered = w;
    this.ask();
    if (w) this.onOpen(w);
  }
  nextLook() {
    return this.looks++;
  }
  /* ---- progress ---- */
  store() {
    this.onSave(this.save);
  }
  /* what it would like to be given */
  treat(p) {
    return one(p.pack.foods.filter(x => bought('foods', x, p.own, this.settings)));
  }
  snack(p, f = this.treat(p)) {
    if (p.friend) return '';
    p.own.snacks[f.id] = Math.min(MAX_SNACKS, p.own.snacks[f.id] + 1);
    this.store();
    return this.t('snack', { name: f.name });
  }
  /* A coin for the purse. It counts at once; who found it brings it as soon as there is a moment for that. */
  coin(p, text) {
    if (p.friend) return;
    this.save.purse.found++;
    this.store();
    this.count(p, 'coin');
    const bring = (tries = 0) => {
      if (this.gone || p.dead) return;
      if (this.still || this.mode() !== 'off' || tries > 40) this.news(p, text, 'looks', coinIcon);
      else if (now() < this.wishes.hushed) setTimeout(() => bring(tries), 1500);
      else if (p.held || p.air || p.silent || p.status !== 'idle' || (p.busy && p.busy !== 'sleep'))
        setTimeout(() => bring(tries + 1), 1500);
      else p.coin(text);
    };
    bring();
  }
  /* very rarely it is a coin that turns up, and never more than so many a day */
  lucky(odds = 1 / 15) {
    const { purse } = this.save;
    if (this.snailpost.on || this.settings.unlocked || purse.lucky >= LUCKY || Math.random() > odds) return false;
    purse.lucky++;
    return true;
  }
  /* what a visitor does and finds here counts at home, not in your save */
  count(p, what) {
    if (p.friend) return;
    p.own.n[what] = (p.own.n[what] || 0) + 1;
    this.check(p);
    this.wishes?.saw(p, what);
  }
  most(p, what, n) {
    if (!p.friend && n > (p.own.n[what] || 0)) {
      p.own.n[what] = n;
      this.check(p);
    }
  }
  found(p, s) {
    if (p.friend || p.own.secrets.includes(s.id)) return;
    p.own.secrets.push(s.id);
    this.earn(p, 'secret');
    this.news(p, this.t('found', { name: p.called(s.name) }));
    this.check(p);
  }
  /* the easter eggs that could play by themselves right now, and how many were found in all: for the clocks in odds.js */
  eggs() {
    let known = 0,
      fresh = 0;
    for (const p of this.pets.filter(q => !q.friend))
      for (const s of p.secrets()) p.own.secrets.includes(s.id) ? known++ : fresh++;
    return { known, fresh, found: Object.values(this.save.pets).reduce((n, p) => n + (p.secrets?.length || 0), 0) };
  }
  /* has it time for something? busy: also while it works, but never while it waits for you */
  free(p, busy = false) {
    return (
      (busy ? p.status !== 'waiting' && !p.asking : p.status === 'idle') &&
      !p.held &&
      !p.air &&
      !p.silent &&
      !p.gone &&
      !['secret', 'group'].includes(p.busy)
    );
  }
  /* A scene of the page's own, played by whoever is free, or by `lead`. play gets the stage, like a secret's does. With a
     `name` it counts as something found: they say so, and it earns what a secret earns. False when nobody can. */
  scene(play, { lead, name, busy } = {}) {
    const p = lead ? this.free(lead, busy) && lead : one(this.pets.filter(q => this.free(q)));
    if (!p || this.mode() !== 'off') return false;
    p.go(async () => {
      await p.down();
      const stage = (p.scene = new Scene(p));
      await stage._(play(stage));
      if (!name) return;
      this.earn(p, 'secret');
      this.news(p, this.t('found', { name }));
    }, 'secret');
    return true;
  }
  check(p) {
    if (p.friend) return;
    const l = collect(p.pack, p.own);
    for (const a of l) {
      if (a.earns) this.earn(p, 'badge');
      this.news(p, this.t('badge', { name: p.called(a.name) }), 'finds', icon(p.id, a.id, a.metal));
    }
    this.store();
  }
  /* news waits for its turn, so nothing talks over anything. act: what a click does, else it opens the panel; false: nothing */
  news(p, text, tab = 'finds', pic = '', act = null) {
    if (p.friend) return;
    (p.queue ??= []).push([text, tab, pic, act]);
    if (p.telling) return;
    p.telling = true;
    const next = () => {
      const s = p.queue.shift();
      if (!s || this.gone || p.dead) {
        p.telling = false;
        return;
      }
      if (p.scene || p.air || p.silent) {
        p.queue.unshift(s);
        setTimeout(next, 400);
        return;
      }
      if (!p.asking) p.say(s[0], s[3] === false ? null : s[3] || (() => this.onPanel(p.id, s[1])), 5000, null, s[2]);
      setTimeout(next, 5300);
    };
    setTimeout(next, 700);
  }
  earn(p, kind) {
    if (p.friend) return;
    const own = p.own,
      a = levelOf(own.xp);
    own.xp += XP[kind] || 0;
    const b = levelOf(own.xp);
    this.store();
    if (b === a) return;
    this.onLevel(p);
    const coins = this.settings.unlocked ? 0 : levelCoins(b) - levelCoins(a),
      up = (tries = 0) => {
        if (this.gone || p.dead || tries > 40) return;
        if (p.held || p.air || p.busy === 'secret' || p.busy === 'moment') setTimeout(() => up(tries + 1), 1500);
        else p.growUp(b, coins);
      };
    setTimeout(up, 1500);
  }
  /* ---- play ---- */
  ball(pet = this.pets[0]) {
    this.touched = now();
    if (this.toy) {
      this.toy.remove();
      this.toy = null;
    } else if (pet) {
      if (pet.roof) pet.go(() => pet.down()); // nobody plays ball from up there
      this.toy = new Ball(this, pet);
    }
  }
  /* Somebody heavy came down: whoever and whatever stands near is thrown in the air, wherever it stands. The page itself
     shakes only when you want it */
  quake(from, force = 1, asked = false, on = from.key) {
    if (this.still) return;
    this.lands({ on, force });
    if (this.settings.shake) {
      const px = 1.5 + 10.5 * force;
      this.quakes({ on, force })?.animate(
        [0, px, -px * 0.6, px * 0.35, -px * 0.2, 0].map(y => ({ transform: `translateY(${y}px)` })),
        { duration: 340 },
      );
    }
    /* How much of it arrives: all of it right beside, less with every step away. The harder it hits, the further it goes */
    const reach = 160 + 640 * force,
      felt = (x, y) => force * Math.max(0, 1 - Math.max(0, Math.hypot(x - from.x, y - from.y) - from.half) / reach);
    const yOf = key => this.surface(key)?.y ?? from.y;
    for (const t of this.things.set) {
      const k = !t.by ? felt(t.x, yOf(t.surface)) : 0;
      if (k < 0.02) continue;
      t.alt = Math.max(1, t.alt);
      t.v = -(Math.min(260, 520 * k) + 260 * k * Math.random());
      if (k > 0.3) t.vx = Math.sign(t.x - from.x || 1) * 160 * k;
    }
    for (const l of this.littles) {
      const k = felt(l.x, yOf(l.surface));
      if (!l.lift && !l.leaving && k > 0.02) l.hop(16 + 26 * k);
    }
    if (this.toy && !this.toy.held) {
      const k = felt(this.toy.x, yOf(this.toy.surface));
      this.toy.vy = -500 * k;
      this.toy.vx += Math.sign(this.toy.x - from.x || 1) * 260 * k;
    }
    /* Everybody else feels it too, whatever they are doing: asleep, in a story, at work. Far away or heavy they only
       wobble, nearer they hop where they stand, and close by they are thrown away from it. Not somebody heavier than what
       landed, and not the ones who are in the same scene with it */
    const weight = p => p.pack.heavy || 0;
    let thrown = 0;
    for (const p of this.pets) {
      if (p === from || p.held || p.air || p.silent || p.roof || p.sink || p.side) continue;
      if (p.flat < 1 || weight(p) > weight(from) || (from.cast && p.cast === from.cast)) continue;
      const k = felt(p.x, p.y) * (1 - 0.6 * weight(p));
      if (k < 0.01) continue;
      /* a wobble or a little hop is no reason to stop what they do */
      if (k < 0.08 || (k < 0.25 && p.busy)) {
        p.wobble(k);
        continue;
      }
      if (!thrown && !asked) this.sounds.effect('thump', { x: from.x, loud: 1, pitch: 0.6, asked: from.answers });
      setTimeout(() => this.gone || this.sounds.effect('squeak', { by: p, loud: 0.8 }), 120 + 130 * thrown++);
      const slept = p.asleep,
        away = k < 0.3 ? 50 * k : 60 + 260 * k;
      p.go(async () => {
        await p.fall(Math.sign(p.x - from.x || 1) * away, -Math.min(380, 160 + 900 * k) - 420 * k, false); // wherever it lands
        if (slept) await p.act('waking', { rate: 1.3 });
        await p.back();
      }, 'thrown');
    }
  }
  /* you want something from this one: the host's own quick menu, or else the panel. keys: asked with the keyboard */
  menu(p, keys = false) {
    if (!this.onMenu(p.id, keys) && !p.friend) this.onPanel(p.id);
  }
  /* two of them walk up to each other and have a moment */
  meet() {
    const l = this.pets
        .filter(p => !p.busy && !p.roof && p.status === 'idle')
        .slice(0, 2)
        .sort((a, b) => a.x - b.x),
      [a, b] = l;
    if (!b || a.key !== b.key) return;
    const mid = (a.x + b.x) / 2,
      gap = (a.half + b.half) * 0.6 + 8;
    let there = 0;
    l.forEach((p, i) =>
      p.go(async () => {
        await p.walk(mid + (i ? gap : -gap));
        there++;
        for (let n = 0; there < 2 && n < 80; n++) await p.wait(100);
        p.dir = i ? -1 : 1;
        for (let n = 0; n < 2; n++) await p.act('meet');
        await p.walk(p.free(p.homeX()));
      }),
    );
  }
  /* ---- the clock ---- */
  /* One mistake must not stop everybody. The page hears of each kind once and not sixty times a second, and whoever it
     happened to leaves off what it was doing. */
  safely(f, pet) {
    try {
      f();
    } catch (e) {
      const what = String(e?.message || e);
      if (!this.told.has(what)) {
        this.told.add(what);
        (globalThis.reportError || console.error)(e);
      }
      if (!pet || pet.parting || pet.held || this.last - (pet.tripped || -5000) < 5000) return;
      pet.tripped = this.last;
      Promise.resolve(pet.go(() => pet.back())).catch(() => {});
    }
  }
  step(t) {
    const past = Math.max(0, (t - this.last) / 1000),
      dt = Math.min(0.05, past);
    this.last = t;
    this.safely(() => this.sounds.obey());
    if (document.hidden) return;
    if (this.pets.length && this.odds.step(Math.min(1, past))) this.store();
    const look = this.settings.eyes && t - this.touched < 4000 ? this.look : null;
    this.safely(() => this.slide());
    this.safely(() => this.spots.ride());
    for (const p of [...this.pets, ...this.parting]) this.safely(() => p.step(t, dt, look), p);
    this.safely(() => order(this.pets));
    this.safely(() => this.spots.step(dt));
    this.safely(() => this.crew.step(t));
    this.safely(() => this.together.step(t));
    for (const l of [...this.littles]) this.safely(() => l.step(t));
    this.safely(() => this.snailpost.step(t));
    this.safely(() => this.toy?.step(dt, t));
    this.safely(() => this.things.step(dt));
    this.safely(() => this.tag.step(t));
    this.safely(() => this.water?.step(dt));
    /* between two sizes; and once more after that, to put everything back */
    const part = (this.unit * density()) % 1,
      between = part > 0.01 && part < 0.99;
    if (between || this.between) sharpen(this.layer);
    this.between = between;
    if (t - this.thought < 300) return;
    this.thought = t;
    this.yield(); // it may have walked there while the pointer stood still
    for (const p of this.pets) this.safely(() => p.think(t), p);
    this.safely(() => this.manners.step());
    this.safely(() => this.company.step(t));
    this.safely(() => this.games.think());
    this.ask();
    this.safely(() => this.post.step(t));
    this.safely(() => this.snailpost.think(t));
    this.safely(() => this.party.think(t));
    this.safely(() => this.newyear.think());
    this.safely(() => this.wishes.think(t));
    if (this.settings.tidy) this.things.old(this.settings.tidy * 60000);
    const hidden = this.mode() === 'hidden';
    if (hidden !== this.layer.classList.contains('pxm-hidden')) {
      this.layer.classList.toggle('pxm-hidden', hidden);
      this.sync();
    }
  }
  dispose() {
    this.water?.end();
    this.sounds.close();
    this.snailpost.clear();
    for (const t of [...this.things.meals]) this.things.lift(t);
    this.gone = true;
    clearTimeout(this.dozes);
    cancelAnimationFrame(this.raf);
    for (const f of this.offs) f();
    for (const p of [...this.pets, ...this.parting]) p.remove();
    this.layer.replaceChildren();
  }
}
export { el };
