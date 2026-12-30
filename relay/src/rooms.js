/* Who is there, who knows whom, and who is in a room together. Nothing in here is ever written down: when the relay stops,
   all of it is gone, and the apps say it again when they come back.

   A friend is somebody both have on their list. Only then does either of them hear that the other one is there. */
import { createHash } from 'node:crypto';
import { DOES, clean, cleanBusy, cleanCodes, cleanScene, isCode, isSecret } from './words.js';

export const V = 1, // what the two sides speak. A new kind of message is fine without a new number
  ROOM = 6, // mascots in a room, the host's own one among them
  SEAT = 120_000, // ms somebody whose line broke keeps their place in it
  RETURNS = 300_000, // ms somebody who was with them before may take to come back after the relay was gone
  SOON = 500, // ms from a scene being told to its beginning, so that the slowest line has heard of it too
  STILL = 5000, // ms after which it is too late to join in
  APART = 4000; // ms between two scenes: two of them had the same idea at the same moment

const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // without I, L, O and U, which are easily mistaken
/* A code comes from a secret only one app has. So nobody can come with somebody else's code, and there is no list of
   accounts to keep */
export function codeOf(secret) {
  const b = createHash('sha256').update(`pixel-mascots:${secret}`).digest();
  let n = b.readBigUInt64BE(0) >> 4n,
    s = '';
  for (let i = 0; i < 12; i++, n >>= 5n) s += LETTERS[Number(n & 31n)];
  return s.replace(/(.{4})(?=.)/g, '$1-');
}

/* later and never: timers, so a test can have a clock of its own */
export function createRooms({
  random = () => Math.floor(Math.random() * 2 ** 31),
  now = Date.now,
  later = (fn, ms) => setTimeout(fn, ms).unref(),
  never = clearTimeout,
} = {}) {
  /* code: { code, me, friends, busy, send, room, knocks, at, sent, seat }
     at     where it says it was when the relay itself had been gone, and came is when it said so
     sent   who the host has sent home
     seat   it is not on the line, and this is how long its place is kept */
  const people = new Map(),
    rooms = new Map(), // the host's code: a Set of codes, the host's first
    played = new Map(); // the host's code: the last scene, { t, m }
  const to = (code, m) => people.get(code)?.send(m),
    know = (a, b) => !!a && !!b && a !== b && a.friends.has(b.code) && b.friends.has(a.code),
    card = p => ({ code: p.code, me: p.me, busy: p.seat ? 'away' : p.busy }),
    near = p => [...p.friends].map(c => people.get(c)).filter(q => know(p, q)),
    others = p => [...(rooms.get(p.room) || [])].filter(c => c !== p.code);

  const tell = r => {
    const all = [...rooms.get(r)].map(c => card(people.get(c)));
    /* `now`: what they do by themselves goes by one clock everywhere */
    for (const { code } of all) to(code, { is: 'room', host: r, who: all, now: now() });
  };
  function leave(p, why = 'left') {
    const r = p.room,
      l = rooms.get(r);
    p.room = p.at = '';
    if (!l) return;
    l.delete(p.code);
    to(p.code, { is: 'home', why });
    if (r === p.code || l.size < 2) {
      /* the host is gone, or alone again: that was it */
      rooms.delete(r);
      played.delete(r);
      for (const c of l) {
        const q = people.get(c);
        q.room = q.at = '';
        to(c, { is: 'home', why: r === p.code ? 'over' : 'alone' });
      }
    } else tell(r);
  }
  function enter(p, host) {
    if (p.room === host.code) return;
    const l = rooms.get(host.code) || new Set([host.code]);
    if (l.size >= ROOM) return p.send({ is: 'no', to: host.code, why: 'full' });
    if (p.room) leave(p);
    rooms.set(host.code, l.add(p.code));
    p.room = host.room = host.code;
    p.at = host.at = '';
    host.sent.delete(p.code);
    tell(host.code);
  }
  /* Back from a line that was cut for longer, or because the relay started anew: where they were together before, they are
     again. Only when the host has said so too, and hasn't sent them home */
  function back(p) {
    const open = q => q.room === q.code || (!q.room && q.at === q.code),
      join = (g, h) => !g.room && g.at === h.code && now() - g.came < RETURNS && open(h) && !h.sent.has(g.code) && enter(g, h);
    if (p.at && p.at !== p.code) {
      const h = people.get(p.at);
      if (know(p, h)) join(p, h);
    }
    if (p.at === p.code) for (const q of near(p)) join(q, p);
  }

  /* what it looks like, or that it is away: its friends, and everybody in the room */
  function seen(p) {
    for (const q of new Set([...near(p).map(q => q.code), ...others(p)])) to(q, { is: 'here', ...card(p) });
  }

  const heard = {
    /* is anybody listening? An app asks that now and then, since a line can be dead without looking like it */
    there: p => p.send({ is: 'there' }),
    /* what it looks like now, or that you are away or focusing */
    me(p, m) {
      p.me = clean(m.me);
      p.busy = cleanBusy(m.busy);
      seen(p);
    },
    /* the whole list, whenever it changes. Whoever is off it hears nothing more, and is out of the room */
    friends(p, m) {
      const old = new Set(near(p));
      p.friends = cleanCodes(m.friends, p.code);
      const is = new Set(near(p));
      for (const q of is)
        if (!old.has(q)) {
          q.send({ is: 'here', ...card(p), fresh: true });
          p.send({ is: 'here', ...card(q), fresh: true });
        }
      for (const q of old)
        if (!is.has(q)) {
          q.send({ is: 'gone', code: p.code });
          p.send({ is: 'gone', code: q.code });
          if (p.room === p.code && q.room === p.code) leave(q, 'sent');
          else if (p.room && p.room === q.room) leave(p);
        }
    },
    /* "may we be friends?" It only arrives while the other one is there, so the app asks again another day. The answer to
       somebody who isn't there is the same as to a code that doesn't exist */
    ask(p, m) {
      const q = isCode(m.to) && people.get(m.to);
      if (q && q !== p && !know(p, q) && p.friends.has(q.code)) q.send({ is: 'asked', from: p.code, me: p.me });
    },
    /* at a friend's door, and the friend opens it */
    knock(p, m) {
      const q = people.get(m.to);
      if (!know(p, q)) return p.send({ is: 'no', to: isCode(m.to) ? m.to : '', why: 'away' });
      if (q.room && q.room !== q.code) return p.send({ is: 'no', to: q.code, why: 'out' });
      p.knocks = q.code;
      q.send({ is: 'knock', from: p.code });
    },
    open(p, m) {
      const q = people.get(m.to);
      if (!know(p, q) || q.knocks !== p.code) return;
      q.knocks = '';
      if (m.no) return q.send({ is: 'no', to: p.code, why: 'busy' });
      if (!p.room || p.room === p.code) enter(q, p);
    },
    leave(p) {
      p.knocks = '';
      leave(p);
    },
    /* the app closes, or you have switched it off: nobody waits for you */
    bye: p => p.leave(),
    /* the host sends somebody home */
    send(p, m) {
      const q = people.get(m.who);
      if (!q || q === p || p.room !== p.code || q.room !== p.code) return;
      p.sent.add(q.code);
      leave(q, 'sent');
    },
    /* one of them does something: one of a few words, never a text */
    do(p, m) {
      if (!DOES.test(m.what)) return;
      for (const c of others(p)) to(c, { is: 'do', from: p.code, what: m.what });
    },
    /* Somebody's app has picked a scene, since the apps know which there are. Everybody plays it, and the number makes it end
       the same way everywhere */
    scene(p, m) {
      const l = rooms.get(p.room),
        s = l && cleanScene(m, l);
      if (!s || now() - (played.get(p.room)?.t ?? -APART) < APART) return;
      const t = now(),
        /* one luck and one moment for all of them */
        told = { is: 'scene', ...s, luck: random(), at: t + SOON };
      played.set(p.room, { t, m: told });
      for (const c of l) to(c, told);
    },
    /* one of them turns an hourglass over and asks the others along: so many minutes */
    focus(p, m) {
      const n = Math.round(Number(m.minutes));
      if (n > 0 && n <= 180) for (const c of others(p)) to(c, { is: 'focus', from: p.code, minutes: n });
    },
  };

  return {
    /* somebody has come. Gives what to do with the messages, or nothing when it isn't one of ours */
    join(m, send, close = () => {}) {
      if (!m || m.is !== 'hello' || !isSecret(m.secret)) return null;
      const code = codeOf(m.secret);
      /* the same app once more. Its line was cut, and we may not even have noticed: it takes the place it had */
      const was = people.get(code);
      never(was?.seat);
      const p = {
        code,
        send,
        close,
        me: clean(m.me),
        busy: cleanBusy(m.busy),
        friends: cleanCodes(m.friends, code),
        room: was?.room || '',
        knocks: '',
        at: isCode(m.at) ? m.at : '',
        came: now(),
        sent: was?.sent || new Set(),
        seat: null,
      };
      p.leave = why => {
        if (people.get(code) !== p) return;
        never(p.seat);
        leave(p, why);
        people.delete(code);
        for (const q of people.values()) if (q.friends.has(code) && p.friends.has(q.code)) q.send({ is: 'gone', code });
      };
      /* The line is gone, and nobody has said goodbye: in a room the place is kept for a while */
      p.cut = () => {
        if (people.get(code) !== p || p.seat) return;
        if (!p.room) return p.leave();
        p.send = () => {};
        p.seat = later(() => p.leave(), SEAT);
        seen(p);
      };
      people.set(code, p);
      if (was && !was.seat) {
        was.send({ is: 'bye', why: 'again' });
        was.close();
      }
      const l = near(p);
      send({ is: 'hello', v: V, code, here: l.map(card) });
      for (const q of l) q.send({ is: 'here', ...card(p) });
      if (p.room) tell(p.room);
      else back(p);
      /* and what they have only just begun */
      const last = played.get(p.room);
      if (last && now() - last.t < STILL && last.m.cast.includes(code)) send(last.m);
      return {
        hear: m => people.get(code) === p && Object.hasOwn(heard, m?.is) && heard[m.is](p, m),
        leave: () => p.cut(),
      };
    },
    get count() {
      return { people: people.size, rooms: rooms.size };
    },
  };
}
