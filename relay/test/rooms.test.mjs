/* Who hears what: only friends, only from a list of words, and nobody who was sent away. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { codeOf, createRooms, ROOM } from '../src/rooms.js';
import { clean, cleanName, isCode } from '../src/words.js';
import { nameIn } from '../../desktop/main/codes.js';

const secret = () => randomBytes(32).toString('base64url');
function world() {
  let n = 7; // another one each time, as real luck is
  const clock = { t: 1e6, due: [] },
    rooms = createRooms({
      random: () => n++,
      now: () => clock.t,
      later: (fn, ms) => (clock.due.push({ fn, at: clock.t + ms }), clock.due.at(-1)),
      never: x => (clock.due = clock.due.filter(y => y !== x)),
    });
  return {
    rooms,
    pass(ms) {
      clock.t += ms;
      const now = clock.due.filter(x => x.at <= clock.t);
      clock.due = clock.due.filter(x => x.at > clock.t);
      for (const x of now) x.fn();
    },
    come(friends = [], pack = 'bruno', s = secret(), at = undefined) {
      const got = [],
        code = codeOf(s),
        line = rooms.join({ is: 'hello', secret: s, me: { pack }, friends, at }, m => got.push(m));
      return {
        s,
        code,
        got,
        say: (is, m) => line.hear({ is, ...m }),
        leave: line.leave,
        take: is => got.splice(0).filter(m => !is || m.is === is),
      };
    },
  };
}
/* n of them who all know each other */
function friends(w, n) {
  const l = Array.from({ length: n }, () => w.come()),
    codes = l.map(p => p.code);
  for (const p of l) p.say('friends', { friends: codes });
  for (const p of l) p.take();
  return l;
}
const visit = (guest, host) => {
  guest.say('knock', { to: host.code });
  host.say('open', { to: guest.code });
};

test('a code is made from the secret, reads well and is always the same', () => {
  const s = secret();
  assert.ok(isCode(codeOf(s)), codeOf(s));
  assert.equal(codeOf(s), codeOf(s));
  assert.notEqual(codeOf(s), codeOf(secret()));
  assert.equal(
    createRooms().join({ is: 'hello', secret: 'short' }, () => {}),
    null,
  );
});

test('only when both have each other on the list does either hear of the other', () => {
  const w = world(),
    a = w.come(),
    b = w.come([a.code], 'gus');
  assert.deepEqual(a.take().slice(1), [], 'a stranger with your code changes nothing');
  assert.deepEqual(b.take('here'), []);
  b.say('knock', { to: a.code });
  assert.deepEqual(b.take(), [{ is: 'no', to: a.code, why: 'away' }], 'the same as for somebody who is not there');
  assert.deepEqual(a.take(), []);
  b.say('ask', { to: a.code });
  assert.deepEqual(a.take(), [{ is: 'asked', from: b.code, me: { pack: 'gus' } }]);
  a.say('friends', { friends: [b.code] });
  assert.equal(a.take('here')[0].code, b.code);
  assert.equal(b.take('here')[0].code, a.code);
  a.say('friends', { friends: [] });
  assert.deepEqual(b.take(), [{ is: 'gone', code: a.code }]);
});

test('a visit: knock, open, and both are in the room until one goes', () => {
  const w = world(),
    [a, b, c] = friends(w, 3);
  a.say('open', { to: b.code });
  assert.deepEqual(b.take(), [], 'nobody is pulled in who has not knocked');
  b.say('knock', { to: a.code });
  assert.deepEqual(a.take(), [{ is: 'knock', from: b.code }]);
  a.say('open', { to: b.code, no: true });
  assert.deepEqual(b.take(), [{ is: 'no', to: a.code, why: 'busy' }]);
  visit(b, a);
  visit(c, a);
  assert.deepEqual(
    b
      .take('room')
      .at(-1)
      .who.map(x => x.code),
    [a.code, b.code, c.code],
  );
  c.take();
  a.take();
  b.say('do', { what: 'emoji:lul' });
  assert.deepEqual(a.take(), [{ is: 'do', from: b.code, what: 'emoji:lul' }]);
  assert.equal(c.take().length, 1);
  assert.deepEqual(b.take(), []);
  b.say('me', { me: { pack: 'gus' }, busy: 'focus' });
  b.say('me', { me: { pack: 'gus' }, busy: 'at the dentist' });
  assert.deepEqual(
    a.take('here').map(m => m.busy),
    ['focus', ''],
  );
  b.say('leave');
  assert.equal(b.take('home')[0].why, 'left');
  assert.equal(a.take('room').at(-1).who.length, 2);
  a.say('leave');
  assert.equal(c.take('home')[0].why, 'over', 'without the host the room is over');
  assert.equal(w.rooms.count.rooms, 0);
});

test('guests who do not know each other meet in the room, and hear no more of each other afterwards', () => {
  const w = world(),
    a = w.come(),
    b = w.come([a.code]),
    c = w.come([a.code]);
  a.say('friends', { friends: [b.code, c.code] });
  visit(b, a);
  visit(c, a);
  b.take();
  c.say('do', { what: 'wave' });
  assert.equal(b.take('do').length, 1);
  c.say('leave');
  b.take();
  c.say('do', { what: 'wave' });
  c.leave();
  assert.deepEqual(b.take(), []);
});

test('everybody in the room gets the same scene with the same luck', () => {
  const w = world(),
    [a, b, c] = friends(w, 3);
  visit(b, a);
  for (const p of [a, b, c]) p.take();
  c.say('scene', { id: 'pile', cast: [b.code, a.code] });
  a.say('scene', { id: 'pile', cast: [a.code, c.code] });
  a.say('scene', { id: 'pile', cast: [a.code, a.code] });
  assert.deepEqual([...a.take(), ...b.take()], [], 'not by or with somebody from outside, nobody twice');
  b.say('scene', { id: 'pile', cast: [b.code, a.code], text: 'hello' });
  const m = { is: 'scene', id: 'pile', cast: [b.code, a.code], luck: 7, at: 1e6 + 500 };
  assert.deepEqual([a.take(), b.take(), c.take()], [[m], [m], []]);
  a.say('focus', { minutes: 25 });
  a.say('focus', { minutes: 1e9 });
  assert.deepEqual(b.take(), [{ is: 'focus', from: a.code, minutes: 25 }]);
});

test('sent home, taken off the list, or gone: out of the room at once', () => {
  const w = world(),
    [a, b, c] = friends(w, 3);
  visit(b, a);
  visit(c, a);
  b.say('send', { who: c.code });
  assert.equal(c.take('home').length, 0, 'only the host may');
  a.say('send', { who: c.code });
  assert.equal(c.take('home')[0].why, 'sent');
  visit(c, a);
  a.say('friends', { friends: [b.code] });
  assert.equal(c.take('home')[0].why, 'sent');
  a.take();
  b.say('bye');
  assert.equal(a.take('home')[0].why, 'alone');
  assert.deepEqual(w.rooms.count, { people: 2, rooms: 0 });
});

test('six at most, and one room at a time', () => {
  const w = world(),
    l = friends(w, ROOM + 1),
    [a, ...rest] = l;
  for (const p of rest) visit(p, a);
  assert.equal(rest.at(-1).take('no')[0].why, 'full');
  assert.equal(a.take('room').at(-1).who.length, ROOM);
  const [b, c] = [rest[0], rest.at(-1)];
  c.say('knock', { to: b.code });
  assert.equal(c.take('no')[0].why, 'out', 'nobody opens who is out visiting');
});

test('the same app a second time takes the place of the first', () => {
  const w = world(),
    [a, b] = friends(w, 2);
  visit(b, a);
  a.take();
  const again = w.come([a.code], 'gus', b.s);
  assert.equal(b.take('bye')[0].why, 'again');
  assert.equal(a.take('here').at(-1).me.pack, 'gus');
  b.leave();
  assert.deepEqual(a.take(), [], 'and the old line closing changes nothing');
  assert.equal(again.code, b.code);
});

test('a name is one short line, and nothing else', () => {
  for (const [s, is] of [
    ['  Mia\n\t B  ', 'Mia B'],
    ['\u202Eevil\u200B\u0007', 'evil'],
    ['x'.repeat(99), 'x'.repeat(24)],
    ['😀'.repeat(30), '😀'.repeat(24)],
    ['a' + '\u0301\u0302\u0303\u0304'.repeat(20), 'á\u0302\u0303'],
    ['Мария', 'Мария'],
    [' \u200B ', ''],
    [{ a: 1 }, ''],
  ])
    assert.deepEqual([cleanName(s), nameIn(s)], [is, is], JSON.stringify(s));
  assert.deepEqual(clean({ pack: 'gus', name: ' Mia ' }), { pack: 'gus', name: 'Mia' });
  assert.deepEqual(clean({ pack: 'gus', name: '\n' }), { pack: 'gus' });
});

test('no other texts get through', () => {
  const w = world(),
    [a, b] = friends(w, 2);
  visit(b, a);
  a.take();
  for (const what of ['hello there', 'emoji:<b>', 'emoji:', 5, null, 'x'.repeat(99)]) b.say('do', { what });
  for (const is of ['constructor', '__proto__', 'nothing', undefined]) b.say(is, {});
  assert.deepEqual(a.take(), []);
  assert.deepEqual(clean({ pack: 'gus', name: 7, colour: 'a b', wear: 'scarf+demo:hat', xp: 12.7, of: 'Mila' }), {
    pack: 'gus',
    wear: 'scarf+demo:hat',
    xp: 12,
  });
  assert.deepEqual(clean({ pack: { a: 1 }, wear: 'hat+call me', xp: -1 }), { pack: 'bruno' });
  assert.deepEqual(clean(null), { pack: 'bruno' });
});

test('a line that breaks costs nobody the place in the room', () => {
  const w = world(),
    [a, b, c] = friends(w, 3),
    codes = [a, b, c].map(x => x.code);
  visit(b, a);
  visit(c, a);
  for (const x of [a, b, c]) x.take();
  b.leave();
  assert.deepEqual(a.take(), [{ is: 'here', code: b.code, me: { pack: 'bruno' }, busy: 'away' }], 'away, and not gone');
  w.pass(60_000);
  const b2 = w.come(codes, 'bruno', b.s);
  assert.deepEqual(
    b2.take('room')[0].who.map(x => [x.code, x.busy]),
    codes.map(c => [c, '']),
  );
  w.pass(120_000);
  assert.equal(a.take('home').length, 0, 'nothing is left of the time it was away');
  /* the host as well */
  a.leave();
  assert.equal(b2.take('home').length, 0);
  const a2 = w.come(codes, 'bruno', a.s);
  assert.equal(a2.take('room')[0].host, a.code);
  /* and whoever doesn't come back is gone in the end */
  b2.take();
  c.leave();
  w.pass(119_000);
  assert.equal(b2.take('room').length, 0);
  w.pass(2000);
  assert.equal(b2.take('room')[0].who.length, 2);
  /* goodbye is goodbye */
  a2.say('bye');
  assert.equal(b2.take('home')[0].why, 'over');
});

test('the relay was gone for a moment: those who were together are together again', () => {
  const s = [secret(), secret(), secret()],
    codes = s.map(codeOf),
    [host] = codes,
    w = world(),
    b = w.come(codes, 'gus', s[1], host);
  assert.equal(b.take('room').length, 0, 'not without the host');
  const a = w.come(codes, 'bruno', s[0], host);
  assert.equal(b.take('room')[0].host, host);
  const c = w.come(codes, 'moby', s[2], host);
  assert.equal(a.take('room').at(-1).who.length, 3);
  /* whoever was sent home stays there, whatever their app says */
  a.say('send', { who: codes[2] });
  c.say('bye');
  assert.equal(w.come(codes, 'moby', s[2], host).take('room').length, 0);
  /* nor does anybody get in with somebody who wasn't there */
  const w2 = world(),
    x = w2.come(codes, 'gus', s[1], host);
  w2.come(codes, 'bruno', s[0]);
  assert.equal(x.take('room').length, 0);
});

test('two who have the same idea at once: one scene', () => {
  const w = world(),
    [a, b] = friends(w, 2),
    cast = [a.code, b.code];
  visit(b, a);
  a.take();
  a.say('scene', { id: 'race', cast });
  b.say('scene', { id: 'party', cast });
  assert.deepEqual(a.take('scene').map(m => [m.id, m.at]), [['race', 1e6 + 500]]); // prettier-ignore
  /* somebody whose line broke just then still hears of it */
  b.leave();
  assert.deepEqual(w.come([a.code], 'gus', b.s).take('scene').map(m => m.id), ['race']); // prettier-ignore
  w.pass(5000);
  a.say('scene', { id: 'party', cast });
  assert.equal(a.take('scene').length, 1);
});
