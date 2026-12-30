/* What they do when something happens on a stream: which celebration plays, who tells, and that every one of them can be drawn */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ANY, MIXES, PLAYS, STEPS, chosen, cleanCheers, copied, queued } from '../desktop/main/cheers.js';
import { createEars, createKeys, pretended } from '../desktop/main/ears.js';
import { WHAT, fromStreamerBot, fromTwitch } from '../desktop/main/heard.js';
import { cleanStream, sizeIn } from '../desktop/main/streams.js';
import { nextStep } from '../desktop/src/cheer-settings.js';
import { ACTS, actOf } from '../desktop/src/cheers/acts.js';
import { another, lineOf } from '../desktop/src/cheers/index.js';
import { glyphOf, cut } from '../desktop/src/cheers/letters.js';
import { sample } from '../desktop/src/cheers/sample.js';
import { boxOf, strolls, viewOf, zoom } from '../desktop/src/on-air.js';
import { SHOW } from '../desktop/src/cheers/show.js';
import { SMALL } from '../desktop/src/cheers/small.js';
import { Stage } from '../desktop/src/cheers/stage.js';
import { packs } from '../dist/pixel-mascots.mjs';

test('off from the start, and nonsense in the file changes nothing', () => {
  const usual = cleanCheers();
  assert.deepEqual([usual.on, usual.bot, usual.twitch, usual.mix], [false, false, false, 'lively']);
  assert.deepEqual(cleanCheers({ on: 1, port: 'x', mix: 'toString', own: { sub: 5 }, off: 'sub', says: [] }), usual);
  assert.deepEqual(cleanStream().cheers, usual);
  const s = cleanCheers({
    mix: 'own',
    own: { sub: [{ from: 12, play: 'act' }, { from: -3, play: 'hello' }, { from: 12, play: 'show' }, { play: 'x' }, null] },
    says: { sub: 'x'.repeat(200), nobody: 'y' },
    off: ['raid', 'x'],
  }); // prettier-ignore
  assert.deepEqual(s.own.sub, [
    { from: 1, tier: 0, play: 'hello' },
    { from: 12, tier: 0, play: 'show' },
  ]);
  assert.equal(s.says.sub.length, 60);
  assert.deepEqual(Object.keys(s.says), ['sub']);
  assert.deepEqual(s.off, ['raid']);
  assert.deepEqual(cleanCheers(JSON.parse(JSON.stringify(s))), s);
  assert.equal(cleanCheers({ own: { sub: Array.from({ length: 50 }, (_, i) => ({ from: i + 1, play: 'hello' })) } }).own.sub.length, STEPS); // prettier-ignore
});

test('the highest step that was reached plays, and one for a tier comes first', () => {
  const c = cleanCheers({
    mix: 'own',
    own: { sub: [{ play: 'hello' }, { from: 6, play: 'move' }, { from: 12, play: 'act' }, { tier: 3, play: 'show' }], bits: [{ from: 100, play: 'treat' }] },
  }); // prettier-ignore
  const sub = (n, tier) => chosen(c, { what: 'sub', n, tier });
  assert.deepEqual([sub(1), sub(5), sub(6), sub(30), sub(1, 2), sub(1, 3), sub(30, 3)], ['hello', 'hello', 'move', 'act', 'hello', 'show', 'show']); // prettier-ignore
  assert.equal(chosen(c, { what: 'bits', n: 99 }), '');
  assert.equal(chosen({ ...c, off: ['sub'] }, { what: 'sub', n: 30 }), '');
  for (const k of Object.keys(MIXES)) {
    assert.deepEqual(Object.keys(MIXES[k]).sort(), [...WHAT].sort());
    const own = copied({ mix: k });
    assert.deepEqual(cleanCheers({ own }).own, own, `${k} is clean as it is`);
  }
});

test('a new step asks for more than the one before it', () => {
  assert.deepEqual(nextStep([]), { from: 1, tier: 0, play: 'hello' });
  assert.deepEqual(nextStep([{ from: 6, tier: 0, play: 'act' }, { from: 1, tier: 3, play: 'show' }]), { from: 12, tier: 0, play: 'show' }); // prettier-ignore
});

test('many at once wait, and follows share one', () => {
  const l = [];
  for (let i = 0; i < 100; i++) queued(l, { what: 'follow', who: `v${i}` });
  assert.equal(l.length, 1);
  assert.equal(l[0].more, 99);
  for (let i = 0; i < 100; i++) queued(l, { what: 'sub', who: `s${i}` });
  assert.ok(l.length <= 40);
  assert.equal(l.at(-1).who, 's99');
});

test('the words under the name', () => {
  const say = (k, v = {}) => k + (v.n > 1 ? v.n : '');
  assert.equal(lineOf(say, { what: 'sub', n: 1 }), 'heardSub');
  assert.equal(lineOf(say, { what: 'sub', n: 14 }), 'heardSubs14');
  assert.equal(lineOf(say, { what: 'follow', more: 3 }), 'heardFollows3');
  assert.equal(lineOf(say, { what: 'points', title: 'Hydrate!' }), 'Hydrate!');
  assert.equal(lineOf(say, { what: 'bits', n: 500 }, 'danke für {n}!'), 'danke für 500!');
});

test('of the chat only the three words come through', () => {
  const twitch = text => fromTwitch('channel.chat.message', { chatter_user_name: 'Mira', message: { text } });
  assert.deepEqual(twitch('!jump'), { what: 'chat', who: 'Mira', n: 1, tier: 1, title: 'jump' });
  for (const x of ['hello', 'say !jump', '!ban me', '', null]) assert.equal(twitch(x), null);
  const bot = d => fromStreamerBot('Twitch', 'ChatMessage', d);
  assert.equal(bot({ message: { message: '!Dance now', displayName: 'Mira' } }).title, 'dance');
  assert.equal(bot({ user: { name: 'Mira' }, text: '!wave' }).who, 'Mira');
  assert.equal(bot({ message: { message: 'my secret' } }), null);
  assert.equal(fromTwitch('channel.subscription.message', { user_name: 'M', tier: '3000', cumulative_months: 2 }).tier, 3);
  assert.equal(fromStreamerBot('Twitch', 'Sub', { user: { name: 'M' }, sub_tier: 'prime' }).tier, 1);
});

test('a small one is all there, wherever somebody stands', () => {
  const s = new Stage(240, 136, letter),
    p = packs[0],
    treat = p.thing(p.foods[0].id, p.dress('', '')),
    count = (k, x) => {
      let n = 0;
      for (const q of [0.3, 0.5, 0.7]) {
        s.clear();
        SMALL[k].draw(s, SMALL[k].long * q, { name: 'Mira', line: 'x', x, y: 128 + (x % 1), high: 30, treat });
        n += s.px.filter(Boolean).length;
      }
      return n;
    };
  for (const k in SMALL) assert.ok(Math.abs(count(k, 120.4) / count(k, 120) - 1) < 0.05, k);
});

test('a surprise is another one each time, and it can be tried', () => {
  const lately = [],
    l = Array.from({ length: 60 }, (_, i) => another(lately, () => (i * 0.37) % 1));
  l.forEach((k, i) => assert.ok(SMALL[k] && !l.slice(Math.max(0, i - 4), i).includes(k), k));
  assert.equal(new Set(l).size, Object.keys(SMALL).length, 'none is left out');
  assert.equal(cleanCheers({ own: { follow: [{ play: ANY }] } }).own.follow[0].play, ANY);
  assert.equal(pretended({ what: 'follow', play: ANY }).play, ANY);
  assert.equal(pretended({ what: 'follow', play: 'toString' }), null);
});

/* ---- who tells ---- */
const book = () => {
  const l = {};
  return { l, writes: [], read: k => l[k] ?? null, write(k, v) { this.writes.push(v); l[k] = v; } }; // prettier-ignore
};
const flip = x => [...x].reverse().join('');
const safe = { can: () => true, hide: flip, show: flip };

test('keys are never written down in the clear, and gone when you sign out', () => {
  const store = book(),
    k = createKeys({ store, safe });
  k.set('twitch', { access: 'secret-key' });
  assert.ok(!JSON.stringify(store.l).includes('secret-key'));
  assert.deepEqual(createKeys({ store, safe }).get('twitch'), { access: 'secret-key' });
  store.writes.length = 0;
  k.set('twitch', null);
  assert.deepEqual(store.writes, [{}, {}], 'twice, so the copy of the file before it is gone too');
  const none = book(),
    m = createKeys({ store: none, safe: { ...safe, can: () => false } });
  m.set('bot', 'pw');
  assert.equal(m.get('bot'), 'pw');
  assert.deepEqual(none.l, {}, 'without a safe place nothing is kept');
  assert.equal(createKeys({ store: { read: () => ({ kept: '{broken' }) }, safe }).get('bot'), null);
});

test('lines are only open while they are wanted', () => {
  let c = cleanCheers({ on: true, bot: true, twitch: true }),
    open = [];
  const told = [],
    line = kind => o => {
      const x = { kind, ...o, stop: () => (open = open.filter(y => y !== x)) };
      open.push(x);
      return x;
    };
  let news = 0;
  const e = createEars({
    cheers: () => c,
    keys: createKeys({ store: book(), safe }),
    tell: x => told.push(x),
    changed: () => news++,
    app: 'id',
    bot: line('bot'),
    live: line('twitch'),
  });
  const kinds = () => open.map(x => x.kind).join();
  e.turn();
  assert.equal(kinds(), '');
  e.turn(true);
  assert.equal(kinds(), 'bot,twitch');
  e.turn();
  assert.equal(open.length, 2, 'never twice');
  open[1].state('code', { code: 'ABCD', url: 'https://evil.example/x' });
  assert.deepEqual([e.state.code, e.state.url], ['ABCD', ''], 'only a page of Twitch is ever opened');
  open[1].state('code', { code: 'ABCD', url: 'https://www.twitch.tv/activate?x=1' });
  assert.equal(e.state.url, 'https://www.twitch.tv/activate?x=1');
  open[0].tell({ what: 'chat' });
  assert.equal(told.length, 1);
  const was = open[1];
  c = { ...c, chat: false, port: 9 };
  e.turn();
  assert.equal(kinds(), 'bot,twitch');
  assert.notEqual(open[1], was, 'Twitch is asked again, without the chat');
  assert.equal(open[1].chat, false);
  assert.equal(open[0].where().port, 9);
  open[0].tell({ what: 'chat' });
  assert.equal(told.length, 1);
  e.password('pw');
  assert.equal(e.state.locked, true);
  assert.ok(!JSON.stringify(e.state).includes('pw'));
  assert.equal(open.find(x => x.kind === 'bot').where().password, 'pw');
  c = { ...c, twitch: false };
  e.turn();
  assert.equal(kinds(), 'bot');
  e.turn(false);
  assert.equal(kinds(), '');
  assert.ok(news > 3);
  const none = createEars({ cheers: () => ({ ...c, bot: false, twitch: true }), keys: createKeys({ store: book(), safe }), tell() {}, changed() {}, app: '', live: line('twitch') }); // prettier-ignore
  none.turn(true);
  assert.equal(kinds(), '');
  assert.equal(none.state.can, false);
});

test('a try from the settings is checked like everything else', () => {
  assert.equal(pretended({ what: 'x', play: 'act' }), null);
  assert.equal(pretended({ what: 'sub', play: 'x' }), null);
  assert.deepEqual(pretended({ what: 'sub', play: 'act', n: 1e12 }), { what: 'sub', who: 'Mira', n: 1e6, tier: 1, title: '', play: 'act', test: true }); // prettier-ignore
});

/* ---- the drawings ---- */
const letter = text => cut(text).map(() => glyphOf(9, 8, (x, y) => x < 7 && y > 7 && y < 18));
test('every celebration can be drawn with everybody, in a strip and in a whole stream', () => {
  const name = 'WWWWWWWWWWWWWWWWWWWWWWWW…',
    line = 'subscribed for 100 months!',
    who = p => ({ pack: p, dress: p.dress('', '') });
  for (const [w, h] of [
    [320, 90],
    [480, 270],
  ]) {
    const s = new Stage(w, h, letter),
      run = (x, a) => {
        let some = 0;
        for (const q of [0, 0.02, 0.3, 0.55, 0.8, 0.99]) {
          s.clear();
          x.draw(s, x.long * q, a);
          some = Math.max(some, s.px.filter(Boolean).length);
        }
        return some;
      };
    for (const p of [...packs, { ...packs[0], id: 'mine' }]) {
      assert.ok(run(actOf(p.id), { who: who(p), name, line }) > (w * h) / 20, `${p.id} at ${w}`);
      for (const k in SMALL) assert.ok(run(SMALL[k], { name, line, x: 20, y: h, high: 30, treat: p.thing(p.foods[0].id, p.dress('', '')) }) > 100, k); // prettier-ignore
    }
    assert.ok(run(SHOW, { name, line, cast: packs.map(who) }) > (w * h) / 2);
  }
  /* and as the settings show them */
  const s = new Stage(240, 135, letter),
    cast = packs.map(who);
  for (const play of PLAYS)
    for (const raid of [false, true]) {
      const x = sample(play, raid, { one: cast[0], cast, name: 'Mira', line: 'x', tint: 2 });
      for (const t of [0, x.still, x.long]) {
        s.clear();
        x.draw(s, t);
        assert.ok(
          s.px.every(c => c >>> 24 > 250),
          `${play} at ${t}`,
        );
      }
    }
  assert.deepEqual(packs.filter(p => !ACTS[p.id]).map(p => p.id), [], 'everybody has one of their own'); // prettier-ignore
  assert.deepEqual([...Object.keys(SMALL), 'move', 'act', 'show'].sort(), [...PLAYS].sort());
});

/* a flash is light that goes up and comes down again by a tenth (WCAG 2.3.1), so one quick change from dark to light is none.
   Counted for each sixth of the picture, since a part of it can flash too */
test('nothing flashes faster than three times a second', () => {
  const [w, h] = [240, 136],
    s = new Stage(w, h, letter),
    light = () => {
      const n = Array(6).fill(0);
      for (let y = 0, i = 0; y < h; y++)
        for (let x = 0; x < w; x++, i++) {
          const c = s.px[i];
          if (c >>> 24)
            n[Math.floor((x * 3) / w) + 3 * Math.floor((y * 2) / h)] +=
              ((c & 255) * 0.3 + ((c >> 8) & 255) * 0.6 + ((c >> 16) & 255) * 0.1) / 255;
        }
      return n.map(v => (v * 6) / (w * h));
    },
    flashes = l => {
      const at = [];
      let [low, high, up] = [l[0], l[0], false];
      l.forEach((v, i) => {
        if (up) {
          high = Math.max(high, v);
          if (v < high - 0.1) {
            at.push(i);
            [low, up] = [v, false];
          }
        } else {
          low = Math.min(low, v);
          if (v > low + 0.1) [high, up] = [v, true];
        }
      });
      return at;
    };
  assert.equal(flashes([0, 1, 0, 1, 0, 1, 1, 1]).length, 2, 'it can count');
  const who = p => ({ pack: p, dress: p.dress('', '') });
  for (const [id, a, p] of [
    ...packs.map(p => [p.id, actOf(p.id), p]),
    ['mine', actOf('mine'), packs[0]],
    ['show', SHOW, packs[0]],
    ...Object.entries(SMALL).map(([id, a]) => [id, a, packs[0]]),
    ['ship', sample('move', true, { one: who(packs[0]), cast: packs.slice(0, 3).map(who), name: 'Mira', line: 'x' }), packs[0]],
  ]) {
    const l = [];
    for (let t = 0; t < a.long; t += 1 / 30) {
      s.clear();
      a.draw(s, t, {
        who: who(p),
        name: 'Mira',
        line: 'x',
        tint: 1,
        x: 120,
        y: h - 8,
        high: 30,
        treat: p.thing(p.foods[0].id, p.dress('', '')),
        cast: packs.slice(0, 4).map(who),
      });
      l.push(light());
    }
    for (let part = 0; part < 6; part++) {
      const at = flashes(l.map(v => v[part]));
      for (const i of at)
        assert.ok(at.filter(j => j >= i && j < i + 30).length <= 3, `${id}, part ${part}, at ${(i / 30).toFixed(1)} s`);
    }
  }
});

test('the preview of the window: all of the stream first, then the window from near', () => {
  assert.equal(zoom(0), 0);
  assert.equal(zoom(6), 1);
  for (let t = 0; t < 40; t += 0.1) assert.ok(zoom(t) >= 0 && zoom(t) <= 1);
  for (const shape of ['strip', 'picture', 'whole'])
    for (const size of [undefined, [160, 100], [3840, 3000]]) {
      const s = cleanStream({ shape, sizes: size && { [shape]: size } }),
        b = boxOf(s),
        v = viewOf(b);
      for (const r of [b, v])
        assert.ok(r.x >= -0.01 && r.y >= -0.01 && r.x + r.w <= 1920.01 && r.y + r.h <= 1080.01, `${shape} ${size}`);
      assert.ok(v.x <= b.x + 0.01 && v.x + v.w >= b.x + b.w - 0.01, `${shape} ${size} is seen whole`);
      assert.ok(Math.abs(v.w / v.h - 16 / 9) < 0.001);
    }
});

test('in the preview they stay on their part of the ground and never jump', () => {
  for (let i = 0; i < 4; i++)
    for (let t = 0, was = null; t < 60; t += 0.05) {
      const [x] = strolls(t, 20, 90, i);
      assert.ok(x >= 20 && x <= 90);
      assert.ok(was === null || Math.abs(x - was) < 2);
      was = x;
    }
  assert.deepEqual(strolls(5, 30, 34, 0), [32, 'idle', -1]);
});

test('how large they are in the window is the same in the preview', () => {
  assert.equal(sizeIn({ size: '', shape: 'whole' }, 'small', 720), 'large');
  assert.equal(sizeIn({ size: '', shape: 'strip' }, 'small', 180), 'small');
  assert.equal(sizeIn({ size: 'huge', shape: 'whole' }, 'small', 720), 'huge');
});

test('somebody who moved in jumps in the preview when the chat is listened to', () => {
  const s = new Stage(240, 136, letter),
    cast = packs.map(p => ({ pack: p, dress: p.dress('', '') })),
    top = told => {
      const x = sample('move', false, { one: cast[0], cast, name: 'Mira', line: '', told });
      s.clear();
      x.draw(s, x.still);
      return s.px.slice();
    };
  assert.notDeepEqual(top('jump'), top('nothing'));
});
