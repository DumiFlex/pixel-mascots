/* The app's side of friends' mascots, with the relay's own rooms at the other end of the line. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { codeIn } from '../desktop/main/codes.js';
import { clean, createFriends } from '../desktop/main/friends.js';
import { createRooms } from '../relay/src/rooms.js';

const flush = () => new Promise(ok => setTimeout(ok, 5));
function world() {
  let rooms = createRooms({ random: () => 7 }),
    up = true;
  const lines = new Set(),
    dials = [];
  const dial = () => {
    dials.push(1);
    const ws = { readyState: 0, close: () => end() };
    let line = null;
    const end = () => {
      if (ws.readyState === 3) return;
      ws.readyState = 3;
      lines.delete(ws);
      line?.leave();
      queueMicrotask(() => ws.onclose?.());
    };
    ws.end = end;
    ws.send = s => {
      const m = JSON.parse(s);
      ws.sent.push(m);
      if (line) line.hear(m);
      else line = rooms.join(m, x => queueMicrotask(() => ws.onmessage?.({ data: JSON.stringify(x) })), end);
    };
    ws.sent = [];
    queueMicrotask(() => {
      if (!up) return end();
      ws.readyState = 1;
      lines.add(ws);
      ws.onopen?.();
    });
    return ws;
  };
  return {
    dials,
    lines,
    down() {
      up = false;
      for (const ws of [...lines]) ws.end();
      rooms = createRooms();
    },
    back: () => (up = true),
    async app(pack = 'bruno', kept = {}, more = {}) {
      const a = { kept: { on: true, ...kept }, heard: [], waits: [] };
      a.f = createFriends({
        read: () => a.kept,
        write: x => (a.kept = x),
        tell: s => (a.s = s),
        hear: m => a.heard.push(m),
        dial,
        later: (fn, ms) => (a.waits.push({ fn, ms }), a.waits.length),
        ...more,
      });
      a.say = a.f.say;
      a.say('me', { me: { pack } });
      a.f.out(true);
      await flush();
      return a;
    },
  };
}
async function befriend(a, b, [mia, tom] = ['Mia', 'Tom']) {
  a.say('add', { code: b.s.code, name: mia });
  await flush();
  b.say('add', { code: a.s.code, name: tom });
  await flush();
}

test('a code can be typed the way people do', () => {
  assert.equal(codeIn(' abcd-efgh jkmn '), 'ABCD-EFGH-JKMN');
  assert.equal(codeIn('oooo-iiii-llll'), '0000-1111-1111');
  for (const x of ['', 'abcd', 'ABCD-EFGH-JKMU', 'ABCD-EFGH-JKMN-P', null]) assert.equal(codeIn(x), '', x);
});

test('nothing goes out before you switch it on, nor while nobody is out', async () => {
  const w = world(),
    a = await w.app('bruno', { on: false });
  assert.equal(w.dials.length, 0);
  assert.equal(a.s.line, 'off');
  assert.equal(a.kept.secret, undefined, 'not even a secret is made');
  a.say('on', true);
  await flush();
  assert.equal(a.s.line, 'on');
  assert.match(a.s.code, /^\w{4}-\w{4}-\w{4}$/);
  assert.ok(!JSON.stringify(a.s).includes(a.kept.secret), 'the page never sees the secret');
  a.f.out(false);
  await flush();
  assert.equal(a.s.line, 'off');
  assert.equal(w.lines.size, 0);
});

test('one adds the code, the other one says yes once, and from then on they just come in', async () => {
  const w = world(),
    a = await w.app('bruno'),
    b = await w.app('gus');
  a.say('add', { code: b.s.code.toLowerCase(), name: '  Mia  ' });
  await flush();
  assert.deepEqual(a.s.list, [{ code: b.s.code, name: 'Mia', given: 'Mia', called: '', yes: false, here: false }]);
  assert.deepEqual(b.s.asks, [{ code: a.s.code, me: { pack: 'bruno' } }]);
  assert.equal(b.heard.length, 1);
  b.say('add', { code: a.s.code, name: 'Tom' });
  await flush();
  assert.deepEqual(b.s.asks, []);
  assert.ok(a.s.list[0].here && a.s.list[0].yes && b.s.list[0].here);
  a.say('visit', b.s.code);
  await flush();
  assert.equal(b.s.room.host, b.s.code);
  assert.deepEqual(
    a.s.room.who.map(x => x.me.pack),
    ['gus', 'bruno'],
  );
  b.say('scene', { id: 'pile', cast: [a.s.code, b.s.code] });
  a.say('do', 'dance');
  await flush();
  assert.equal(a.heard.at(-1).luck, 7);
  assert.equal(b.heard.at(-1).what, 'dance');
  b.say('send', a.s.code);
  await flush();
  assert.equal(a.s.room, null);
  assert.equal(b.s.room, null);
  assert.deepEqual(a.heard.at(-1), { is: 'home', why: 'sent' });
});

test('what you call your friends, and anything else of yours, never leaves', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await befriend(a, b, ['Secret Mia', 'Secret Tom']);
  const all = JSON.stringify([...w.lines].map(l => l.sent));
  assert.ok(!all.includes('Secret'));
});

test('in quiet hours nobody comes in, and whoever is visiting goes home', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await befriend(a, b);
  b.say('me', { me: { pack: 'gus' }, shut: true });
  a.say('visit', b.s.code);
  await flush();
  assert.deepEqual(a.heard.at(-1), { is: 'no', to: b.s.code, why: 'busy' });
  assert.equal(a.s.door, '');
  b.say('me', { me: { pack: 'gus' } });
  a.say('visit', b.s.code);
  await flush();
  assert.ok(a.s.room);
  a.say('me', { me: { pack: 'bruno' }, shut: true });
  await flush();
  assert.equal(a.s.room, null);
  assert.equal(b.s.room, null);
});

test('you hear once when a friend is there, and not when only a line broke', async () => {
  const w = world();
  let t = 1e9;
  const now = () => t,
    a = await w.app('bruno', {}, { now }),
    b = await w.app('gus', {}, { now }),
    heard = () => a.heard.filter(m => m.is === 'back').length;
  await befriend(a, b);
  assert.equal(heard(), 0, 'who has just become a friend is told of already');
  b.f.stop();
  await flush();
  b.f.woke();
  b.say('on', true);
  await flush();
  assert.equal(heard(), 0, 'gone for a moment');
  b.f.stop();
  await flush();
  t += 700_000;
  b.say('on', true);
  await flush();
  assert.equal(heard(), 1);
  b.say('me', { me: { pack: 'gus' }, busy: 'focus' });
  await flush();
  assert.equal(heard(), 1, 'something else about them is no news');
  a.say('news', false);
  b.f.stop();
  await flush();
  t += 700_000;
  b.say('on', true);
  await flush();
  assert.deepEqual([heard(), a.s.news], [1, false]);
});

test('off the list means off the line: no more asking either', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await befriend(a, b);
  a.say('visit', b.s.code);
  await flush();
  b.say('drop', a.s.code);
  await flush();
  assert.equal(a.s.room, null);
  assert.equal(a.s.list[0].here, false);
  a.say('drop', b.s.code);
  a.say('add', { code: b.s.code, name: 'Mia' });
  await flush();
  assert.deepEqual(b.s.asks, []);
  b.say('add', { code: a.s.code, name: 'Tom' });
  await flush();
  assert.ok(b.s.list[0].here, 'until you add them yourself');
});

/* runs what waits for its time, the ones of so many ms */
const pass = (a, ms) => a.waits.splice(0).forEach(x => (x.ms === ms ? x.fn() : a.waits.push(x)));
async function together(w, a, b) {
  await befriend(a, b);
  a.say('visit', b.s.code);
  await flush();
  assert.equal(a.s.room.who.length, 2);
  a.heard.length = b.heard.length = 0;
}
const homes = (...l) => l.flatMap(a => a.heard.filter(m => m.is === 'home').map(m => m.why));

test('a line that breaks: nobody goes home, and it is back at once', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await together(w, a, b);
  const n = w.dials.length;
  [...w.lines][0].end();
  await flush();
  assert.equal(a.s.line, 'trying');
  assert.equal(a.s.room.who.length, 2, 'who is here stays');
  assert.equal(b.s.room.who.find(x => x.code === a.s.code).busy, 'away');
  const next = a.waits.at(-1);
  assert.ok(next.ms <= 1000, 'the first try comes at once');
  next.fn();
  await flush();
  assert.equal(w.dials.length, n + 1);
  assert.equal(a.s.line, 'on');
  assert.equal(b.s.room.who.find(x => x.code === a.s.code).busy, '');
  pass(a, 120_000);
  pass(a, 15_000);
  assert.deepEqual(homes(a, b), []);
});

test('the relay starts anew: they find each other again. When it stays away they go home in the end', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await together(w, a, b);
  w.down();
  await flush();
  for (const x of [a, b]) assert.ok(x.s.room && x.s.line === 'trying');
  const first = a.waits.at(-1);
  first.fn();
  await flush();
  const second = a.waits.at(-1);
  assert.ok(second.ms > first.ms / 2 && second !== first, 'later and later');
  w.back();
  second.fn();
  b.waits.at(-1).fn();
  await flush();
  assert.equal(a.s.line, 'on');
  pass(a, 15_000);
  pass(b, 15_000);
  assert.deepEqual(homes(a, b), []);
  assert.equal(b.s.room.who.length, 2);
  w.down();
  await flush();
  pass(a, 120_000);
  assert.equal(a.s.room, null);
  assert.deepEqual(homes(a), ['lost']);
});

test('one mascot for another, and a program that covers everything: nobody goes home for that', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await together(w, a, b);
  const n = w.dials.length;
  a.say('me', { me: null });
  a.say('me', { me: { pack: 'moby' } });
  pass(a, 20_000);
  await flush();
  assert.equal(b.s.room.who.find(x => x.code === a.s.code).me.pack, 'moby');
  assert.equal(w.dials.length, n, 'the same line');
  a.f.seen(false);
  await flush();
  assert.equal(b.s.room.who.find(x => x.code === a.s.code).busy, 'away');
  b.say('do', 'dance');
  await flush();
  assert.equal(a.heard.length, 0, 'nobody would see it');
  a.f.seen(true);
  await flush();
  assert.equal(b.s.room.who.find(x => x.code === a.s.code).busy, '');
  assert.deepEqual(homes(a, b), []);
  /* and without any mascot for longer you are gone */
  a.say('me', { me: null });
  pass(a, 20_000);
  await flush();
  assert.equal(a.s.line, 'off');
  assert.deepEqual(homes(b), ['alone']);
});

test('leaving works without a line too', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus');
  await together(w, a, b);
  w.down();
  await flush();
  a.say('leave');
  assert.equal(a.s.room, null);
});

test('a line that no longer answers is given up', async () => {
  const w = world(),
    a = await w.app(),
    [line] = w.lines,
    { send } = line;
  const beat = a.waits.at(-1);
  beat.fn();
  await flush();
  assert.equal(a.waits.at(-1).ms, beat.ms, 'it answered, so the next look comes');
  line.send = () => {};
  a.waits.at(-1).fn();
  a.waits.at(-1).fn();
  await flush();
  assert.equal(a.s.line, 'trying');
  line.send = send;
});

test('a new code: the old one finds nobody', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('gus'),
    old = b.s.code;
  await befriend(a, b);
  b.say('fresh');
  await flush();
  assert.notEqual(b.s.code, old);
  assert.equal(a.s.list[0].here, false);
  assert.equal(b.s.list[0].yes, false);
});

test('the same friend code on two computers doesn’t fight over the line', async () => {
  const w = world(),
    a = await w.app(),
    n = w.dials.length;
  await w.app('bruno', { ...a.kept });
  assert.equal(a.s.line, 'twice');
  assert.equal(w.dials.length, n + 1);
});

test('what is kept is looked through', () => {
  const x = clean({
    on: 1,
    secret: 'x',
    list: [{ code: 'ABCD-EFGH-JKMN', given: ' a\nb '.repeat(9) }, { code: 'no' }, null],
    no: [5],
  });
  assert.equal(x.on, false);
  assert.equal(x.secret, '');
  assert.equal(x.list.length, 1);
  assert.ok(x.list[0].given.length <= 24 && !x.list[0].given.includes('\n'));
  assert.deepEqual(x.no, []);
  assert.deepEqual(clean(null), { on: false, news: true, secret: '', pack: '', list: [], no: [] });
});

test('what they call themselves shows until you call them something, also when they are gone', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('noodle');
  b.say('me', { me: { pack: 'noodle', name: 'Mia' } });
  a.say('add', { code: b.s.code });
  await flush();
  assert.equal(a.s.list[0].name, b.s.code.slice(0, 4), 'nothing is known of somebody who hasn’t said yes');
  b.say('add', { code: a.s.code, name: 'Alex' });
  await flush();
  assert.equal(a.s.list[0].name, 'Mia');
  assert.equal(b.s.list[0].name, 'Alex');
  b.say('me', { me: { pack: 'noodle', name: 'Mia Lou' } });
  await flush();
  assert.equal(a.s.list[0].name, 'Mia Lou');
  a.say('name', { code: b.s.code, name: 'Sis' });
  assert.equal(a.s.list[0].name, 'Sis');
  b.f.stop();
  await flush();
  a.say('name', { code: a.s.list[0].code, name: ' ' });
  assert.deepEqual([a.s.list[0].here, a.s.list[0].name], [false, 'Mia Lou']);
  assert.equal(clean(a.kept).list[0].called, 'Mia Lou');
});

test('what changes while the line is still being answered is said once it is', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app('noodle', { on: false });
  a.say('add', { code: 'ABCD-EFGH-JKMN' }); // somebody else, so there is a list
  b.say('on', true);
  await null; // it has said hello, and no answer has come yet
  assert.equal(b.s.line, 'trying');
  b.say('me', { me: { pack: 'noodle', name: 'Mia' } });
  b.say('add', { code: a.s.code });
  await flush();
  assert.deepEqual(
    a.s.asks.map(x => x.me),
    [{ pack: 'noodle', name: 'Mia' }],
  );
  a.say('add', { code: b.s.code });
  await flush();
  assert.equal(a.s.list.at(-1).name, 'Mia');
  assert.ok(b.s.list[0].here);
});

test('whoever asks says their name, and it stays when you say yes without typing one', async () => {
  const w = world(),
    a = await w.app(),
    b = await w.app();
  b.say('me', { me: { pack: 'bruno', name: 'Tom' } });
  await flush();
  b.say('add', { code: a.s.code });
  await flush();
  assert.equal(a.s.asks[0].me.name, 'Tom');
  a.say('add', { code: b.s.code, name: '' });
  await flush();
  assert.equal(a.s.list[0].name, 'Tom');
});
