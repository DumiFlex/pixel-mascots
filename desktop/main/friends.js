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
  BEAT = 45_000, // ms between two looks whether the line is still there
  LATE = 20_000; // and so long an answer may take

export function clean(raw) {
  const s = raw && typeof raw === 'object' ? raw : {},
    seen = new Set();
  return {
    on: s.on === true,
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

/* read and write: what is kept.   tell(state) and hear(message): to the page.   dial(url): a WebSocket */
export function createFriends({ read, write, tell, hear, dial = url => new WebSocket(url), now = Date.now, later = setTimeout }) {
  let kept = clean(read()),
    ws = null,
    wanted = false, // somebody is out, so there is a reason to be there
    line = 'off', // 'off' 'trying' 'on', or 'twice' when the same code is used on another computer
    code = '',
    fails = 0,
    turn = 0, // each line has its number, so an old one can't say anything anymore
    card = { me: null, busy: '' },
    shut = false, // nobody can come right now, and whoever is here goes home
    closed = false, // whoever is here may stay, but nobody else comes in
    room = null,
    door = ''; // where you have knocked
  const here = new Map(), // code: { me, busy }
    asks = new Map(), // code: { me }
    asked = new Map(); // code: when

  const state = () => ({
    on: kept.on,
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
  const say = () => tell(state()),
    send = (is, m) => ws?.readyState === 1 && line === 'on' && ws.send(JSON.stringify({ is, ...m })),
    keep = change => {
      kept = clean({ ...kept, ...change });
      write(kept);
    },
    codes = () => kept.list.map(f => f.code);

  function lost() {
    here.clear();
    asks.clear();
    asked.clear();
    door = '';
    if (room) hear({ is: 'home', why: 'lost' });
    room = null;
  }
  function hang() {
    turn++;
    const old = ws;
    ws = null;
    old?.close();
    lost();
  }
  /* everybody who hasn't said yes yet, now and then */
  function ask() {
    for (const f of kept.list)
      if (!f.yes && now() - (asked.get(f.code) ?? -AGAIN) >= AGAIN) {
        asked.set(f.code, now());
        send('ask', { to: f.code });
      }
  }
  function open() {
    hang();
    if (!kept.on || !wanted || !card.me) {
      line = 'off';
      return say();
    }
    if (!kept.secret) keep({ secret: randomBytes(32).toString('base64url') });
    line = 'trying';
    say();
    const mine = ++turn,
      is = () => mine === turn;
    let beat = 0,
      late = 0;
    const gone = () => {
      clearTimeout(beat);
      clearTimeout(late);
      if (!is()) return;
      ws = null;
      turn++;
      lost();
      if (line === 'twice') return say();
      line = 'trying';
      say();
      /* sooner at first, and not all of them at the same moment when the relay comes back */
      const wait = Math.min(120_000, 2000 * 2 ** fails++) * (0.5 + Math.random() / 2),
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
    at.onopen = () => is() && at.send(JSON.stringify({ is: 'hello', secret: kept.secret, ...card, friends: codes() }));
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
      fails = 0;
      for (const p of m.here) {
        here.set(p.code, { me: p.me, busy: p.busy });
        yes(p.code, p.me);
      }
      ask();
    } else if (m.is === 'here') {
      if (codes().includes(m.code)) {
        here.set(m.code, { me: m.me, busy: m.busy });
        yes(m.code, m.me);
      }
      const x = room?.who.find(p => p.code === m.code);
      if (x) Object.assign(x, { me: m.me, busy: m.busy });
      if (m.fresh) hear({ is: 'friend', code: m.code });
    } else if (m.is === 'gone') here.delete(m.code);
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
      room = { host: m.host, who: m.who };
    } else if (m.is === 'home') {
      room = null;
      hear({ is: 'home', why: m.why });
    } else if (m.is === 'no') {
      if (door === m.to) door = '';
      hear({ is: 'no', to: m.to, why: m.why });
    } else if (m.is === 'bye') line = 'twice';
    else if (['do', 'scene', 'focus'].includes(m.is)) return hear(m);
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
      const next = { me: x?.me || null, busy: x?.busy || '' },
        had = !!card.me;
      shut = !!x?.shut;
      closed = !!x?.closed;
      if (shut && (room || door)) does.leave();
      if (JSON.stringify(next) === JSON.stringify(card)) return;
      card = next;
      if (had !== !!card.me) open();
      else send('me', card);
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
      send('leave');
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
    /* the computer was asleep: the line looks fine and isn't */
    woke() {
      if (line === 'off' || line === 'twice') return;
      fails = 0;
      open();
    },
    stop: hang,
  };
}
