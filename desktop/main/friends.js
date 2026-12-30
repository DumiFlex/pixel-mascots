/* Friends' mascots: who your friends are, and the line to the relay (../../relay) through which they come and go. It is only
   there while you have switched it on. What leaves this computer is which mascot you bring, what it wears, the name you go by if you
   gave one, that you are away or focusing, and what it does with the others. Never what you call your friends, a window, a program
   or anything else you type.

   The secret your friend code is made from stays in here; the page never sees it. */
import { randomBytes } from 'node:crypto';
import { codeIn, isCode, nameIn } from './codes.js';

export const RELAY = process.env.PIXEL_MASCOTS_RELAY || 'wss://mascots.dumiflex.dev/v1',
  MOST = 60; // on the list
const AGAIN = 300_000, // ms until somebody who hasn't said yes yet is asked once more
  BEAT = 20_000, // ms between two looks whether the line is still there
  LATE = 10_000, // and so long an answer may take
  SLOWEST = 60_000, // ms between two tries, when the relay is gone for longer
  KEPT = 120_000, // ms everybody stays while the line is broken: as long as the relay keeps your place
  BACK = 15_000, // and once it is there again, so long until the others are back too
  FRESH = 600_000, // somebody who was there less long ago than this only had a short break: nobody says that they are back
  BARE = 20_000; // ms without a single mascot until you are taken for gone: one is only being swapped for another

export function clean(raw) {
  const s = raw && typeof raw === 'object' ? raw : {},
    seen = new Set();
  return {
    on: s.on === true,
    news: s.news !== false, // one of yours says when a friend is there
    secret: /^[A-Za-z0-9_-]{43}$/.test(s.secret) ? s.secret : '',
    pack: typeof s.pack === 'string' ? s.pack.slice(0, 40) : '', // who goes along, '' for whoever is first
    list: (Array.isArray(s.list) ? s.list : [])
      .filter(f => isCode(f?.code) && !seen.has(f.code) && seen.add(f.code))
      .slice(0, MOST)
      /* given: what you call them, '' when you didn't say.   called: what they called themselves last */
      .map(f => ({ code: f.code, given: nameIn(f.given ?? f.name), called: nameIn(f.called), yes: f.yes === true })),
    no: (Array.isArray(s.no) ? s.no : []).filter(isCode).slice(-200), // who isn't heard anymore
  };
}

/* read and write: what is kept.   tell(state) and hear(message): to the page.   dial(url): a WebSocket
   note(text): what went wrong, for the log. Never a code or a name */
export function createFriends({
  read,
  write,
  tell,
  hear,
  note = () => {},
  dial = url => new WebSocket(url),
  now = Date.now,
  later = setTimeout,
}) {
  let kept = clean(read()),
    ws = null,
    wanted = false, // somebody is out, so there is a reason to be there
    line = 'off', // 'off' 'trying' 'on', or 'twice' when the same code is used on another computer
    code = '',
    fails = 0,
    turn = 0, // each line has its number, so an old one can't say anything anymore
    card = { me: null, busy: '' },
    greeted = '', // what they were told about you when the line came up
    bare = 0, // since when there has been no mascot, by number, 0 when there is one
    seen = true, // whether they can be seen on this computer
    cut = 0, // the line broke while you were with somebody: by number, 0 when all is well
    count = 0,
    shut = false, // nobody can come right now, and whoever is here goes home
    closed = false, // whoever is here may stay, but nobody else comes in
    room = null,
    door = ''; // where you have knocked
  const here = new Map(), // code: { me, busy }
    asks = new Map(), // code: { me }
    asked = new Map(), // code: when
    left = new Map(); // code: when they were last there

  const state = () => ({
    on: kept.on,
    news: kept.news,
    line,
    code,
    pack: kept.pack,
    door,
    room,
    /* what you call them comes first, and then what they call themselves */
    list: kept.list.map(f => ({
      ...f,
      ...(here.get(f.code) || {}),
      name: f.given || f.called || f.code.slice(0, 4),
      here: here.has(f.code),
    })),
    asks: [...asks].map(([c, x]) => ({ code: c, me: x.me })),
  });
  const mine = () => ({ ...card, busy: card.busy || (seen ? '' : 'away') }),
    say = () => tell(state()),
    send = (is, m) => ws?.readyState === 1 && line === 'on' && ws.send(JSON.stringify({ is, ...m })),
    keep = change => {
      kept = clean({ ...kept, ...change });
      write(kept);
    },
    codes = () => kept.list.map(f => f.code),
    about = () => ({ ...mine(), friends: codes() });

  /* they are no longer there, or nobody knows */
  const lose = (l = [...here.keys()]) => {
    for (const c of l) if (here.delete(c)) left.set(c, now());
  };
  /* everybody goes home */
  function alone(why) {
    cut = 0;
    if (!room) return;
    room = null;
    note(`friends went home: ${why}`);
    hear({ is: 'home', why });
  }
  /* The line is gone, and nobody wanted that. Who is here stays, and most of the time it is back before anybody notices */
  function broke(ms = KEPT) {
    asks.clear();
    asked.clear();
    door = '';
    if (!room) return void lose();
    const nr = (cut = ++count);
    later(() => {
      if (cut !== nr) return;
      alone('lost');
      say();
    }, ms);
  }
  const drop = () => {
    turn++;
    const old = ws;
    ws = null;
    old?.close();
  };
  /* on purpose: you have switched it off, or the app closes */
  function hang() {
    send('bye');
    drop();
    asks.clear();
    asked.clear();
    lose();
    door = '';
    alone('lost');
  }
  /* everybody who hasn't said yes yet, now and then */
  function ask() {
    if (line !== 'on') return; // it is done when the line is up
    for (const f of kept.list)
      if (!f.yes && now() - (asked.get(f.code) ?? -AGAIN) >= AGAIN) {
        asked.set(f.code, now());
        send('ask', { to: f.code });
      }
  }
  function open() {
    if (!kept.on || !wanted || !card.me) {
      hang();
      line = 'off';
      return say();
    }
    if (ws) {
      drop();
      broke();
    }
    if (!kept.secret) keep({ secret: randomBytes(32).toString('base64url') });
    line = 'trying';
    say();
    const nr = ++turn,
      is = () => nr === turn;
    let beat = 0,
      late = 0;
    const gone = () => {
      clearTimeout(beat);
      clearTimeout(late);
      if (!is()) return;
      ws = null;
      turn++;
      if (line === 'twice') {
        lose();
        alone('lost');
        return say();
      }
      if (line === 'on') {
        note(`line broke${room ? `, ${room.who.length} together` : ''}`);
        broke();
      }
      line = 'trying';
      say();
      /* at once at first, and not all of them at the same moment when the relay comes back */
      const wait = Math.min(SLOWEST, 1000 * 2 ** fails++) * (0.3 + Math.random() * 0.7),
        next = turn;
      later(() => next === turn && open(), wait);
    };
    const look = () => {
      beat = later(() => {
        if (!is()) return;
        send('there');
        ask();
        late = later(() => is() && (ws?.close(), gone()), LATE);
      }, BEAT);
    };
    try {
      ws = dial(RELAY);
    } catch {
      return gone();
    }
    const at = ws;
    at.onopen = () => {
      if (!is()) return;
      greeted = JSON.stringify(about());
      at.send(JSON.stringify({ is: 'hello', secret: kept.secret, ...about(), ...(room && { at: room.host }) }));
    };
    at.onclose = at.onerror = gone;
    at.onmessage = e => {
      if (!is()) return;
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m.is === 'there') {
        clearTimeout(late);
        return look();
      }
      got(m);
      if (m.is === 'hello') look();
    };
  }
  /* a friend is there, and says what they are called. That is remembered for when they are gone */
  const yes = (c, me) => {
    const called = nameIn(me?.name);
    if (kept.list.some(f => f.code === c && (!f.yes || f.called !== called)))
      keep({ list: kept.list.map(f => (f.code === c ? { ...f, called, yes: true } : f)) });
  };
  function got(m) {
    const from = isCode(m.from) ? m.from : '';
    if (m.is === 'hello') {
      line = 'on';
      code = m.code;
      if (fails) note('line is back');
      fails = 0;
      lose();
      /* the relay says at once who you are with, unless it was gone itself: then the others come back one by one */
      if (room) broke(BACK);
      for (const p of m.here) {
        here.set(p.code, { me: p.me, busy: p.busy });
        yes(p.code, p.me);
      }
      /* nothing goes out until they have answered, so what has changed since is said now */
      if (greeted !== JSON.stringify(about())) {
        send('me', mine());
        send('friends', { friends: codes() });
      }
      ask();
    } else if (m.is === 'here') {
      const f = kept.list.find(x => x.code === m.code);
      if (f) {
        /* somebody who has just said yes is told of anyway */
        const back = !here.has(m.code) && f.yes && !m.fresh && now() - (left.get(m.code) ?? -Infinity) > FRESH;
        if (back && kept.news && !room) hear({ is: 'back', code: m.code });
        here.set(m.code, { me: m.me, busy: m.busy });
        yes(m.code, m.me);
      }
      const x = room?.who.find(p => p.code === m.code);
      if (x) Object.assign(x, { me: m.me, busy: m.busy });
      if (m.fresh) hear({ is: 'friend', code: m.code });
    } else if (m.is === 'gone') lose([m.code]);
    else if (m.is === 'asked') {
      if (kept.no.includes(from) || codes().includes(from) || asks.size > 20) return;
      const fresh = !asks.has(from);
      asks.set(from, { me: m.me });
      if (fresh) hear({ is: 'asked', me: m.me });
    } else if (m.is === 'knock') {
      /* a friend may always come in, unless nobody can right now */
      return void send('open', { to: from, ...((shut || closed) && { no: true }) });
    } else if (m.is === 'room') {
      door = '';
      cut = 0;
      if (room?.who.length !== m.who.length) note(`${m.who.length} together`);
      /* how far your clock is from the one everybody goes by */
      room = { host: m.host, who: m.who, off: Number.isFinite(m.now) ? m.now - now() : 0 };
    } else if (m.is === 'home') {
      alone(m.why);
    } else if (m.is === 'no') {
      if (door === m.to) door = '';
      hear({ is: 'no', to: m.to, why: m.why });
    } else if (m.is === 'bye') line = 'twice';
    else if (['do', 'scene', 'focus'].includes(m.is)) {
      /* nobody sees it, and later it would come too late */
      if (seen || m.is === 'focus') hear(m);
      return;
    }
    say();
  }

  /* what you press, and what the page says about your own one */
  const does = {
    on(x) {
      keep({ on: x === true });
      fails = 0;
      open();
    },
    /* { me, busy, shut, closed }: it changes a lot more often than anybody has to hear of it */
    me(x) {
      shut = !!x?.shut;
      closed = !!x?.closed;
      if (shut && (room || door)) does.leave();
      if (!x?.me) {
        if (!card.me || bare) return;
        const nr = (bare = ++count);
        later(() => {
          if (bare !== nr) return;
          bare = 0;
          card = { me: null, busy: '' };
          open();
        }, BARE);
        return;
      }
      bare = 0;
      const next = { me: x.me, busy: x.busy || '' },
        had = !!card.me;
      if (JSON.stringify(next) === JSON.stringify(card)) return;
      card = next;
      if (!had) open();
      else send('me', mine());
    },
    news(x) {
      keep({ news: x === true });
      say();
    },
    pack(x) {
      keep({ pack: x });
      say();
    },
    add(x) {
      const c = codeIn(x?.code);
      if (!c || c === code || codes().includes(c) || kept.list.length >= MOST) return;
      const called = asks.get(c)?.me?.name;
      asks.delete(c);
      keep({ list: [...kept.list, { code: c, given: x.name, called, yes: false }], no: kept.no.filter(n => n !== c) });
      send('friends', { friends: codes() });
      ask();
      say();
    },
    /* what you call them. Empty: whatever they call themselves */
    name(x) {
      keep({ list: kept.list.map(f => (f.code === x?.code ? { ...f, given: x.name } : f)) });
      say();
    },
    /* off the list, and not heard anymore: also for somebody who only asked */
    drop(c) {
      if (!isCode(c)) return;
      asks.delete(c);
      here.delete(c);
      keep({ list: kept.list.filter(f => f.code !== c), no: [...kept.no.filter(n => n !== c), c] });
      send('friends', { friends: codes() });
      say();
    },
    /* another code: nobody who has the old one finds you anymore, and your friends need the new one */
    fresh() {
      hang();
      keep({ secret: randomBytes(32).toString('base64url'), list: kept.list.map(f => ({ ...f, yes: false })) });
      code = '';
      open();
    },
    visit(c) {
      if (!here.has(c) || shut) return;
      door = c;
      send('knock', { to: c });
      say();
    },
    leave() {
      door = '';
      if (line === 'on') send('leave');
      else alone('left');
      say();
    },
    send: c => void send('send', { who: c }),
    do: what => void send('do', { what }),
    scene: x => void send('scene', { id: x?.id, cast: x?.cast }),
    focus: n => void send('focus', { minutes: n }),
  };
  return {
    state,
    say: (what, value) => Object.hasOwn(does, what) && does[what](value),
    /* whether anybody is out at all */
    out(x) {
      if (wanted === x) return;
      wanted = x;
      open();
    },
    /* Can they be seen at all? While a program has every screen to itself they are hidden, and nobody goes home for that */
    seen(x) {
      if (seen === x) return;
      seen = x;
      if (card.me) send('me', mine());
    },
    /* the computer was asleep: the line looks fine and isn't */
    woke() {
      if (line === 'off' || line === 'twice') return;
      fails = 0;
      open();
    },
    stop: hang,
  };
}
