/* Little wishes: now and then one of them would like something, a picture with a friend, a snack, its hat on. It shows in a
   cloud over its head (cloud.js), and the tag of tag.js has the words. One click and it happens, and there is a coin for it.

   One wish a day for all of them together, and never two at once. It goes away by itself, nobody asks twice and nobody minds.
   Only what works right now is wished for: with those who are here, and what is theirs already. Doing it in any other way
   counts just as well. Which wish everybody can have is in here; what only one has is in its pack:
     wish: { act: 'bath', pic: 'baths-10' }            one of its `acts`, called what that is called
           { scene: 'tower', words: 'wishTower', pic }  something it starts with the others
           { colour: true, pic }                        another colour that is its own
   pic: the drawing of an achievement (icon-data.js). */
import { cloud } from './cloud.js';
import { emblem } from './icons.js';
import { WISH } from './odds.js';
import { FRIENDS, bought, coloured, dayOf, hushedNow, isOn, one, putOn, wearing } from './rules.js';
import { now } from './util.js';

const HERE = 60000, // whoever has done nothing for so long isn't there to see it
  LATE = 4000; // a click that led to nothing: after this it is still wished for

const pixels = (w, rows, ink) => ({ w, h: rows.length, px: [...rows.join('')].map(c => ink[c] || null) }),
  INK = { k: '#2a2433', w: '#ffffff', y: '#ffd34d' };
const HAND = pixels(
    12,
    [
      '..kk........',
      '.kwwk.......',
      '.kwwk.......',
      '.kwwkkk.....',
      '.kwwkwwkkk..',
      'kkwwkwwkwwk.',
      'kwkwwwwwwwk.',
      'kwwwwwwwwwk.',
      '.kwwwwwwwk..',
      '..kwwwwwk...',
      '..kkkkkkk...',
    ],
    INK,
  ),
  MOON = pixels(
    10,
    [
      '...kkkk...',
      '.kkyyk....',
      '.kyyk.....',
      'kyyk......',
      'kyyk......',
      'kyyk.....k',
      'kyyykk.kkk',
      '.kyyyyyyk.',
      '.kkyyyykk.',
      '...kkkk...',
    ],
    INK,
  );

/* what they can do with the others. two: it is about one of them. most: with that many it is for everybody */
const SCENES = [
  { id: 'photo', words: 'wishPhoto', all: 'wishPhotoAll', two: true, pic: 'photo' },
  { id: 'party', words: 'wishDance', pic: 'party-5' },
  { id: 'band', words: 'wishBand', pic: 'band' },
  { id: 'hide', words: 'wishHide', pic: 'hidden' },
  { id: 'goal', words: 'wishGoal', pic: 'goals' },
  { id: 'sit', words: 'wishSit', two: true },
  { id: 'race', words: 'wishRace', pic: 'won' },
  { id: 'story', words: 'wishStory', two: true, told: true, pic: 'story' },
];

/* somebody the way it stands there, for the picture */
const portrait = p => {
  const { pack: k } = p,
    id = k.states.idle[0];
  return { w: k.W, h: k.H, px: k.draw(id, 0, { ...p.player.dress, shadow: false }) };
};
/* what a piece looks like on it: all that is different with it */
const worn = (p, id) => {
  const { pack: k } = p,
    [bare, on] = [k.wear[0].id, id].map(w => k.draw(k.states.idle[0], 0, { ...k.dress(w, p.colour), shadow: false }));
  return { w: k.W, h: k.H, px: Array.from(on, (c, i) => (c !== bare[i] ? c : null)) };
};
const inColour = (p, colour) => {
  const { pack: k } = p;
  return { w: k.W, h: k.H, px: k.draw(k.states.idle[0], 0, { ...k.dress(p.wears, colour), shadow: false }) };
};

export class Wishes {
  constructor(world) {
    this.world = world;
    this.on = null; // { id, pet, who, words, pic, needs, ok(), go(), left, el }
    this.hushed = 0; // until then somebody has the quiet it wished for
    this.last = now();
  }
  get may() {
    const { settings: s, still, empty } = this.world;
    return s.wishes && s.bubbles && !s.unlocked && !s.through && !still && !empty;
  }
  /* ---- what could be wished for right now ---- */
  words(key, v) {
    const s = this.world.t(key, v);
    return s && s !== key ? s : '';
  }
  /* what this one could wish for. What the host has no words for is left out */
  of(p) {
    const w = this.world,
      { together: g, settings: s } = w,
      { pack } = p,
      out = [],
      add = (id, words, pic, needs, go, more = {}) => words && pic && out.push({ id, pet: p, words, pic, needs, go, ...more });
    for (const x of SCENES) {
      const lead = x.told ? w.pets.find(q => q !== p && g.ready(x.id, q, true) && g.partners(x.id, q, true).includes(p)) : p;
      if (!lead || !g.ready(x.id, lead, true)) continue;
      const crowd = x.all && g.others(p, true).length > 1,
        who = x.told ? lead : x.two && !crowd ? this.friend(p, g.partners(x.id, p, true)) : null;
      if (x.two && !crowd && !who) continue;
      add(
        x.id,
        this.words(crowd ? x.all : x.words, { name: who?.name }),
        x.pic ? emblem('shared', x.pic) : portrait(who),
        `scene:${x.id}`,
        () => g.play(x.id, lead, true, who),
        { who, face: x.pic ? who : null, ok: () => g.ready(x.id, lead, true) && (!who || w.pets.includes(who)) },
      );
    }
    const f = one(pack.foods.filter(x => p.own.snacks[x.id] > 0));
    if (f)
      add(`feed:${f.id}`, this.words('wishSnack', { what: f.name }), pack.thing(f.id), `feed:${f.id}`, () => p.feed(f.id), {
        ok: () => p.own.snacks[f.id] > 0,
      });
    const wear = wearing(pack, p.own, s),
      piece = one(pack.wear.slice(1).filter(x => bought('wear', x, p.own, s) && !isOn(pack, wear, x.id)));
    if (piece)
      add(
        `wear:${piece.id}`,
        this.words('wishWear', { what: piece.name }),
        worn(p, piece.id),
        `wear:${piece.id}`,
        () => {
          p.own.wear = putOn(pack, wearing(pack, p.own, s), piece.id);
          p.dressUp();
          w.count(p, `wear:${piece.id}`);
        },
        { ok: () => !isOn(pack, wearing(pack, p.own, w.settings), piece.id) },
      );
    add('tap', this.words('wishStroke'), HAND, 'tap', () => {
      p.taps = 3;
      p.tap();
    });
    if (!hushedNow(s)) add('quiet', this.words('wishQuiet'), MOON, 'quiet', () => this.quiet(p));
    this.own(p, add);
    return out;
  }
  /* what only this one wishes for */
  own(p, add) {
    const { together: g, settings: s } = this.world,
      { pack } = p,
      x = pack.wish,
      own = { own: true },
      pic = x && emblem(p.id, x.pic);
    if (!x) return;
    if (x.act) {
      const a = pack.acts?.find(q => q.id === x.act);
      if (a) add(`${p.id}:${x.act}`, a.name, pic, `act:${x.act}`, () => p.special(x.act), own);
    } else if (x.scene) {
      if (g.ready(x.scene, p, true))
        add(`${p.id}:${x.scene}`, this.words(x.words), pic, `scene:${x.scene}`, () => g.play(x.scene, p, true), {
          ...own,
          ok: () => g.ready(x.scene, p, true),
        });
    } else if (x.colour) {
      const is = coloured(pack, p.own, s),
        c = one(pack.colours.filter(q => q.id !== is && bought('colours', q, p.own, s)));
      if (c)
        add(
          `${p.id}:colour`,
          this.words('wishColour', { what: c.name }),
          inColour(p, c.id),
          `colour:${c.id}`,
          () => {
            p.own.colour = c.id;
            p.dressUp();
            this.world.count(p, `colour:${c.id}`);
          },
          own,
        );
    }
  }
  /* friends sooner than the others, and nobody it can't stand */
  friend(p, l) {
    const g = this.world.together,
      near = l.filter(q => g.tie(p.id, q.id) === 'friends'),
      fine = l.filter(q => g.tie(p.id, q.id) !== 'rivals');
    return one(near.length && Math.random() < 0.6 ? near : fine);
  }
  /* ---- one of them has a wish ---- */
  /* pet, id: that one, for trying it out */
  start(pet, id) {
    const w = this.world,
      p = pet || one(w.pets.filter(q => !q.friend && this.clear(q))); /* a visitor's things are at home */
    if (!p || this.on) return false;
    const all = this.of(p),
      last = w.odds.fresh('wish:', all, x => x.id),
      l = id ? all.filter(x => x.id === id || x.id.startsWith(`${id}:`)) : last.length ? last : all,
      wish = one(l.flatMap(x => (x.own ? [x, x, x] : x.who ? [x, x] : [x])));
    if (!wish) return false;
    w.odds.took('wish', `wish:${wish.id}`, true);
    this.on = Object.assign(wish, { left: WISH.stays * 60000, el: null, asked: 0 });
    p.go(() => p.act('thinking')); // it thinks of something, and there it is
    return true;
  }
  /* nothing goes on with it, so there is room over its head */
  clear(p) {
    const w = this.world;
    return w.free(p) && !p.asleep && !p.roof && !p.scene && !p.part && !p.busy && !p.sink && !p.side && !w.together.hush?.open;
  }
  think(t) {
    const w = this.world,
      gone = t - this.last;
    this.last = t;
    if (!this.may) return this.drop();
    if (this.on) return this.keep(t, gone);
    const today = dayOf(new Date()),
      s = w.save;
    if (s.wish?.day !== today) {
      s.wish = { day: today, had: false };
      w.odds.dawn();
      w.store();
    }
    if (s.wish.had || w.odds.t < (w.odds.pace.due.wish ?? 0) || w.odds.t < w.odds.quiet) return;
    if (
      w.calm() ||
      w.games?.on ||
      w.state.waiting ||
      t - w.touched > HERE ||
      w.pets.some(p => ['group', 'secret', 'held'].includes(p.busy))
    )
      return;
    if (!this.start()) return;
    s.wish.had = true;
    w.store();
  }
  keep(t, gone) {
    const w = this.world,
      o = this.on,
      p = o.pet;
    if (!w.pets.includes(p)) return this.drop();
    if (o.needs === 'quiet' && hushedNow(w.settings)) return this.saw(p, 'quiet');
    if (o.asked) {
      /* you did your part. When something came in between it is still there to be wished for */
      if (t - o.asked < LATE || p.busy) return;
      o.asked = 0;
    }
    const show = w.mode() === 'off' && !w.games?.on && !w.state.waiting && this.clear(p);
    /* a friend is busy for a moment, or has gone */
    if (o.who && !w.pets.includes(o.who)) return this.drop();
    o.off = show && o.ok && !o.ok() ? o.off || t : 0;
    if (o.off && t - o.off > LATE / 2) return this.hide();
    if (!show) return this.hide();
    if ((o.off && !o.el) || (p.bubble && p.bubble !== o.el)) return; // first it says what it has to say
    if (p.bubble !== o.el || !o.el) this.show();
    if (t - w.touched < HERE && w.tag.on !== o) o.left -= gone;
    if (o.left <= 0) this.drop();
  }
  show() {
    const w = this.world,
      o = this.on,
      p = o.pet;
    if (w.clouds) {
      const b = cloud(w.layer, w.unit, o.pic, o.face && portrait(o.face));
      b.setAttribute('aria-label', w.line(o.words));
      b.onclick = () => this.grant();
      p.hush();
      p.bubble = b;
      p.placeBubble();
    } else p.say(o.words, () => this.grant(), 0);
    o.el = p.bubble;
    if (!o.heard) w.sounds.effect('pop', { by: p, loud: 0.35, pitch: 1.5 });
    o.heard = true;
  }
  hide() {
    const o = this.on;
    if (!o?.el) return;
    if (this.world.tag.on === o) this.world.tag.hide();
    if (o.pet.bubble === o.el) o.pet.hush();
    o.el = null;
  }
  drop() {
    if (!this.on) return;
    this.hide();
    this.on = null;
  }
  /* you clicked it */
  grant() {
    const o = this.on;
    if (!o || o.asked) return;
    this.hide();
    this.world.tag.press();
    o.asked = now();
    o.go();
    if (this.on === o) o.pet.asked = true;
  }
  /* something has happened that somebody may have wished for */
  saw(p, what) {
    const o = this.on;
    if (!o || o.pet !== p || o.needs !== what) return;
    this.drop();
    this.world.count(p, 'wish');
    this.world.coin(p, this.words('wishThanks'));
  }
  /* it lies down, and for a while nobody starts anything */
  quiet(p) {
    this.hushed = now() + WISH.quiet * 60000;
    this.saw(p, 'quiet');
    p.sleep();
  }
}
