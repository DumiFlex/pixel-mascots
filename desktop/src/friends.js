/* Friends' mascots on your desktop. main/friends.js has the list and the line; this one lets visitors in and out, puts a name
   over everybody while they are here, and hands on what they do together. Everybody in a room sees all of it on their own
   screen: each computer plays it by itself, only which scene and how it ends comes from outside. */
import { nameIn } from '../main/codes.js';
import { lasts } from '../main/timer.js';
import { emojisOf } from '../../player/emojis.js';
import { clamp, coloured, luckOf, wearing } from '../../player/rules.js';
import { TURN } from '../../player/room.js';

export const FAR = 900, // s without you: then you are away
  FIRST = 25_000, // ms until they do something together, once everybody is there
  REST = 8000, // ms between the end of one here and the next: on a slower screen it is still going on
  NEXT = [40_000, 90_000], // ms from one thing they do together to the next
  RANK = 7000, // ms the next one in the room waits longer, in case the one whose turn it is doesn't
  SHOWN = 4500, // ms an emoji is up
  HIDDEN = 20_000, // ms it waits for somebody who can't be seen just now, behind a bush for example
  TALL = 25, // px a name takes up
  LOOK = 500, // ms from one look at everything to the next
  ASKS = 45000; // ms somebody waits for your answer
/* the number everything in this room is drawn from */
export const seedOf = host => Math.floor(luckOf(1, host) * 2 ** 31);
const STAND_IN = 'bruno'; // comes for a mascot that isn't in this version, or that somebody made
/* the name of a visitor in the world, which may have the same mascot already */
export const idOf = (code, pack) => `${pack}@${code.toLowerCase()}`;
/* Mia’s Gus, and Jonas’ Bruno */
export const whose = (name, what) => `${name}’${/s$/i.test(name) ? '' : 's'} ${what}`;

/* what of yours goes along: the one you chose, while it is out, or else the first of them */
export const goes = (family, pack) => family.find(p => p.id === pack) || family[0] || null;
/* what the others may know of it. A mascot of your own making stays at home, somebody else comes in its place */
export const cardOf = (p, ours, settings, name = '') => {
  const by = name && { name };
  if (!ours.some(q => q.id === p.pack.id)) return { pack: STAND_IN, ...by };
  /* what is seen on it, which isn't always what was picked: a season dresses it too */
  const wear = wearing(p.pack, p.own, settings),
    colour = coloured(p.pack, p.own, settings),
    { xp } = p.own,
    o = { pack: p.pack.id, ...by };
  if (colour) o.colour = colour;
  if (wear) o.wear = wear;
  if (xp >= 1) o.xp = Math.floor(xp);
  return o;
};

/* locked(): nobody is at the computer   ours: the mascots everybody has
   called(): the name you go by, '' when you gave none   mailed(): the ids of those who came with a card (cards.js), who get a name too */
export function createFriendly({ store, ours, say, desktop, focus, locked, called = () => '', mailed = () => [] }) {
  const world = () => store.world,
    ask = (what, value) => desktop.say('friends', what, value),
    guests = new Map(), // code: { id, card } of those who are here
    tags = new Map(), // pet: its name on the screen
    held = new Map(); // pet: the emoji over its head
  let state = null,
    away = 0, // s since you last did something
    due = 0, // when they do something together the next time, by the clock everybody shares
    egg = '', // the last easter egg of yours the others were told of
    joint = 0, // since when you work with the others, 0 when you don't
    tick = 0;

  const mine = () => goes(world()?.family || [], state?.pack),
    friend = code => state?.list.find(f => f.code === code),
    /* what you call them, or else what they call themselves: a friend of your friend, too */
    nameOf = code => friend(code)?.name || nameIn(state?.room?.who.find(x => x.code === code)?.me?.name) || say('friendOther'),
    petOf = code => (code === state?.code ? mine() : world()?.pets.find(p => p.id === guests.get(code)?.id)) || null,
    codeOf = p => (p.friend ? [...guests].find(([, g]) => g.id === p.id)?.[0] : p === mine() && state?.code) || '';
  const tell = (text, act, ms = 6000) => {
    const p = mine();
    if (p && !p.asking && !p.silent) p.say(text, act, ms);
  };

  /* what the others hear of you */
  function me() {
    const w = world(),
      p = w && !w.empty ? mine() : null;
    /* the timer hears of it a moment later than this does */
    if (joint && (!state?.room || (!focus.running && performance.now() - joint > 3000))) joint = 0;
    ask('me', {
      me: p && cardOf(p, ours, store.settings, called()),
      busy: focus.on ? 'focus' : locked() || away >= FAR ? 'away' : '',
      /* nobody new comes in, but whoever is here stays: only when you want to work alone they go home */
      closed: !!joint || locked() || !w || w.still || w.mode() !== 'off',
      shut: focus.on && !joint,
    });
  }
  /* everybody who is in the room and not here comes in, and the other way round */
  function sync() {
    const w = world();
    if (!w) return;
    const room = state?.room,
      who = room ? room.who.filter(p => p.code !== state.code) : [];
    for (const [code, g] of guests) {
      const p = who.find(x => x.code === code);
      if (p && idOf(code, packOf(p.me)) === g.id && w.friends.has(g.id)) continue;
      w.farewell(g.id);
      guests.delete(code);
    }
    for (const { code, me } of who) {
      const g = guests.get(code),
        pack = packOf(me),
        card = JSON.stringify([me, nameOf(code)]),
        name = whose(nameOf(code), w.packs.find(p => p.id === pack).name);
      if (g?.card === card) continue;
      const p = w.welcome(idOf(code, pack), pack, { ...me, of: nameOf(code), name });
      if (!p) continue;
      guests.set(code, { id: p.id, card });
      if (!g) setTimeout(() => !p.dead && tell(say('friendHere', { name })), 1500);
    }
    const p = mine(),
      idsOf = l => l.map(x => (x.code === state.code ? p?.id : guests.get(x.code)?.id)).filter(Boolean),
      ids = room ? idsOf(room.who) : [],
      was = w.together.room;
    w.together.room =
      p && ids.length > 1
        ? {
            ids,
            rests: focus.on ? ids : idsOf(room.who.filter(x => x.busy)),
            host: room.host === state.code,
            seed: seedOf(room.host),
            clock,
            start: (id, lead, cast) => ask('scene', { id, cast: cast.map(codeOf) }),
          }
        : null;
    if (w.together.room && was?.ids.length !== ids.length) due = Math.max(due, clock() + FIRST);
    if (w.together.room && !tick) label();
  }
  const clock = () => Date.now() + (state?.room?.off || 0);
  /* It is time that something happens. Whoever is first in the room thinks of it; when nothing comes from there, because that computer is
     asleep or covered by a game, the next one does. The relay lets only one through */
  function direct() {
    const w = world(),
      room = w?.together.room;
    if (!room || w.still || document.hidden || focus.on || w.calm() || w.newyear.soon) return;
    const up = state.room.who.filter(x => !x.busy).map(x => x.code),
      rank = up.indexOf(state.code),
      on = w.pets.some(p => room.ids.includes(p.id) && (p.scene?.shared || p.scene?.secret));
    if (on) due = Math.max(due, clock() + REST);
    if (rank < 0 || up.length < 2 || on || clock() < due + rank * RANK) return;
    if (!w.together.shared.settled && clock() < due + rank * RANK + TURN) return;
    const x = w.together.propose();
    if (x) ask('scene', { id: x[0], cast: [x[1], ...w.together.shared.pets().filter(q => q !== x[1])].map(codeOf) });
    due = Math.max(due, clock() - rank * RANK + 5000); // in case nothing comes of it
  }
  /* An easter egg of yours shows on every screen, as far as it is known there */
  function tells() {
    const p = mine(),
      s = world().together.room && p?.scene?.secret;
    if (!s) egg = '';
    else if (egg !== s.id) {
      egg = s.id;
      if (!s.on && !s.byHand) ask('do', `egg:${s.id}`);
    }
  }
  const packOf = me => (ours.some(p => p.id === me?.pack) ? me.pack : STAND_IN);

  /* ---- names ---- */
  /* over the head, out of the way of what they say and of the three dots */
  function label() {
    const w = world(),
      room = w?.together.room,
      ids = [...(room?.ids || []), ...mailed()],
      now = ids.length && w ? w.pets.filter(p => ids.includes(p.id) && !p.dead) : [];
    for (const [p, e] of tags)
      if (!now.includes(p)) {
        e.remove();
        tags.delete(p);
      }
    if (!now.length) return void (tick = 0);
    const seats = []; // where the names before this one are
    for (const p of now) {
      let e = tags.get(p);
      if (!e) {
        e = document.createElement('div');
        e.className = `pxm-whose${p.friend ? '' : ' pxm-yours'}`;
        w.layer.append(e);
        tags.set(p, e);
      }
      const { busy } = state?.room?.who.find(x => x.code === codeOf(p)) || {},
        text = p.friend && busy ? `${p.name} · ${say(`friend_${busy}`)}` : p.name;
      if (e.textContent !== text) {
        e.textContent = text;
        e.wide = e.offsetWidth;
      }
      e.hidden =
        held.has(p) ||
        !!p.bubble ||
        p.silent ||
        p.sink > 0.3 ||
        !!p.root.style.transform ||
        p.root.style.visibility === 'hidden' ||
        p.root.classList.contains('pxm-near');
      if (e.hidden) continue;
      const v = p.view,
        x = clamp(p.x - e.wide / 2, v.x0 + 4, Math.max(v.x0 + 4, v.x1 - e.wide - 4)),
        up = p.roof ? 1 : -1;
      /* over whoever it would cover, too */
      const tops = w.pets
        .filter(q => q === p || (q.key === p.key && !q.dead && q.x + q.half > x && q.x - q.half < x + e.wide))
        .map(q => q.y + up * q.high + (q.lane || 0));
      let y = p.roof ? Math.max(...tops) + 6 : Math.max(v.y0 + 4, Math.min(...tops) - 32);
      /* close together, one name goes over the other */
      for (const s of seats) if (x < s.x + s.wide + 3 && s.x < x + e.wide + 3 && Math.abs(y - s.y) < TALL) y = s.y + up * TALL;
      seats.push({ x, y, wide: e.wide });
      seats.sort((a, b) => (b.y - a.y) * -up);
      e.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    }
    tick = requestAnimationFrame(label);
  }

  /* ---- what they do ---- */
  const free = p => p && !p.held && !p.air && !p.silent && !p.scene && !p.cast && !p.asking,
    dance = p =>
      p.go(async () => (await p.down(), await (p.pack.anims.dance ? p.play('dance') : p.act('party')), await p.back()));
  /* on a card over the head, for a few seconds */
  function hold(p, id) {
    held.get(p)?.remove();
    const pack = p.pack.id,
      e = document.createElement('div');
    if (!emojisOf(pack).some(x => x.id === id)) return;
    e.className = 'pxm-emoji';
    e.append(Object.assign(document.createElement('img'), { src: `emojis/${pack}_${id}.png`, alt: '' }));
    world().layer.append(e);
    held.set(p, e);
    if (free(p) && !p.busy) p.wobble(0.1);
    const heard = performance.now();
    let over = 0; // it counts from the moment it can be seen
    const step = () => {
      if (held.get(p) !== e) return;
      const t = performance.now(),
        waits = !over && p.silent && !p.dead && t < heard + HIDDEN;
      e.hidden = waits;
      if (waits) return void requestAnimationFrame(step);
      over ||= t + SHOWN;
      if (t > over || p.dead || p.silent) {
        held.delete(p);
        e.classList.add('pxm-going');
        return void setTimeout(() => e.remove(), 200);
      }
      const v = p.view,
        s = e.offsetWidth,
        x = clamp(p.x - s / 2, v.x0 + 4, Math.max(v.x0 + 4, v.x1 - s - 4)),
        y = p.roof ? p.y + p.high + 8 : Math.max(v.y0 + 4, p.y - p.high - s - 10);
      e.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      requestAnimationFrame(step);
    };
    step();
  }
  const DO = {
    wave: p => p.go(async () => (await p.down(), await p.act('hello'), await p.back())),
    /* one begins, and everybody dances */
    dance() {
      const { together, pets } = world();
      for (const q of pets) if (together.inRoom(q) && !together.resting(q) && free(q)) dance(q);
    },
    snack(p) {
      /* it brings its own. Yours eats what you give it, and that is taken from what it has */
      if (!p.friend) return;
      const f = p.pack.foods[0];
      p.own.snacks[f.id] = 1;
      p.feed(f.id);
    },
  };
  /* you, and everybody else hears of it */
  function act(what) {
    const p = mine();
    if (!world()?.together.room || !free(p)) return false;
    ask('do', what);
    DO[what](p);
    return true;
  }

  function heard(m) {
    const w = world();
    if (!w) return;
    if (m.is === 'asked')
      tell(
        nameIn(m.me?.name) ? say('friendAsksBy', { name: nameIn(m.me.name) }) : say('friendAsks'),
        [[say('friendLook'), () => store.show(mine()?.id, 'friends')]],
        20000,
      );
    else if (m.is === 'friend') tell(say('friendNew', { name: nameOf(m.code) }));
    else if (m.is === 'back') {
      if (!focus.on)
        tell(
          say('friendBack', { name: nameOf(m.code) }),
          free(mine()) && [[say('friendVisit'), () => ask('visit', m.code)]],
          10000,
        );
    } else if (m.is === 'no') tell(say(`friendNo_${m.why}`, { name: nameOf(m.to) }));
    else if (m.is === 'home') {
      if (m.why !== 'left') tell(say(`friendHome_${m.why}`));
    } else if (m.is === 'focus') {
      const at = performance.now(),
        { from, minutes: n } = m;
      if (focus.running || !lasts(n)) return;
      const go = () => {
        if (!focus.running && state?.room) along(n, performance.now() - at);
      };
      tell(
        say('friendAlong', { name: nameOf(from), n }),
        [
          [say('friendJoin'), go],
          [say('friendNotNow'), () => {}],
        ],
        ASKS,
      );
    } else if (m.is === 'scene') {
      /* midnight is not cut short by whatever an older version comes up with, nor begun twice */
      if (w.newyear.on) return;
      const [a, b] = NEXT;
      due = clock() + a + luckOf(m.luck, 'next') * (b - a);
      const cast = m.cast.map(petOf);
      if (cast[0]) w.together.remember(m.id, cast[0].id);
      if (focus.on || document.hidden || cast.includes(null)) return;
      /* at the same moment everywhere, however long it took to get here */
      const wait = clamp((m.at || 0) - clock(), 0, 1500),
        go = () =>
          w.together.perform(
            m.id,
            cast.map(p => p.id),
            m.luck,
          );
      if (wait > 20) setTimeout(go, wait);
      else go();
    } else if (m.is === 'do') {
      const p = petOf(m.from),
        [what, which] = m.what.split(':');
      if (what === 'emoji') p && hold(p, which);
      else if (what === 'egg') {
        due = Math.max(due, clock() + 12_000); // whoever has it is busy with it over there
        /* only one you have found yourself: the others you still have before you */
        const s = free(p) && p.pack.secrets.find(x => x.id === which);
        if (s && !p.muted(which) && store.save.pets[p.pack.id]?.secrets.includes(which)) p.secret(which);
      } else if (free(p) && Object.hasOwn(DO, what)) DO[what](p);
    }
  }

  /* the same hourglass for everybody who wants to: each computer counts by itself, from the same moment */
  function along(minutes, late = 0) {
    joint = performance.now();
    desktop.say('time', 'along', { minutes, late });
    me();
  }

  let meals = null;
  function look() {
    if (!state?.on || !world()) return;
    me();
    sync();
    const p = mine(),
      { room } = world().together;
    direct();
    tells();
    /* you gave yours a snack */
    if (room && p && meals?.p === p && p.meals > meals.n) ask('do', 'snack');
    meals = p && { p, n: p.meals };
  }
  const ticks = setInterval(look, LOOK);
  return {
    get state() {
      return state;
    },
    mine,
    named: () => !tick && label(),
    act,
    ask,
    /* Any of yours can hold one up. The others only see it from the one that is with them */
    emoji(p, id) {
      hold(p, id);
      if (world().together.room && p === mine()) ask('do', `emoji:${id}`);
    },
    heard,
    /* you turn it over, and the others are asked whether they come along */
    work(minutes) {
      if (!state?.room || focus.running) return;
      ask('focus', minutes);
      along(minutes);
    },
    get working() {
      return !!joint;
    },
    /* a visitor, for its own small menu. host: they are at your place   theirs: you are at theirs */
    guest(p) {
      const code = codeOf(p),
        at = state?.room?.host;
      return { code, host: at === state?.code, theirs: at === code };
    },
    idle: s => (away = s),
    set(x) {
      state = x;
      if (state.on) me();
      sync();
      store.tell();
    },
    look,
    stop: () => clearInterval(ticks),
  };
}
