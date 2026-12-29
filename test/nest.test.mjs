/* The nest that stays on the page: Gus builds it, sits in it, and it is still there when he isn't (player/nest.js) */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { NEST } from '../player/odds.js';
import { NESTS, Nest, spite } from '../player/nest.js';

const gus = packs.find(p => p.nest),
  { nest } = gus,
  FAR = 1e9;

/* he is drawn with the nest while he builds it, and without it as soon as it lies on the page. Nobody may see that change */
test('the nest he is drawn with and the one that stays are the same, picture for picture', () => {
  const { W, H, feet } = gus,
    lay = (px, pic, ahead, dir) => {
      for (let y = 0; y < pic.h; y++)
        for (let x = 0; x < pic.w; x++) {
          const c = pic.px[y * pic.w + x],
            at = feet.x - dir * ahead - nest.x + x; // he is drawn looking to the left
          if (c && at >= 0 && at < W) px[(feet.y - nest.y + y) * W + at] = c;
        }
    },
    /* up: how far above the ground he sits in it */
    same = (id, f, high, ahead, up) => {
      const whole = gus.draw(id, f, {}),
        only = gus.draw(id, f, { laid: true }),
        { far, near } = nest.pic(high),
        px = Array(W * H).fill('');
      lay(px, far, ahead, 1);
      if (!up) lay(px, near, ahead, 1); // he stands beside it, in front of all of it
      only.forEach((c, i) => c && (px[i - up * W] = c));
      if (up) lay(px, near, ahead, 1);
      const off = px.filter((c, i) => (c || '') !== (whole[i] || '')).length;
      assert.ok(off < 12, `${id} ${f}: ${off} pixels are different`);
    };
  for (const id of nest.sits) {
    const n = gus.intro(id);
    for (const f of [n, n + 20, n + 50, n + 90]) same(id, f, nest.rim, 0, gus.body.seat);
  }
  for (const f of [0, 12, 20, 30, 40]) same(nest.apart, f, Math.round(nest.torn(f)), nest.gap, 0);
});
test('taken away in the middle of it, what is left is what had been built', () => {
  const n = gus.intro(nest.build);
  assert.equal(nest.left(nest.build, 5), null, 'nothing yet');
  assert.equal(nest.left(nest.build, n).high, nest.rim);
  let was = 0;
  for (let f = 20; f <= n; f++) {
    const { high } = nest.left(nest.build, f);
    assert.ok(high >= was, 'it only grows');
    was = high;
  }
  assert.equal(nest.left(nest.apart, 90), null, 'it is back under his wing');
});

/* ---- a world without a page ---- */
const floor = { key: 'floor', place: 'floor', x0: 0, x1: 1000, y: 300 },
  card = { key: 'card', place: 'card', x0: 200, x1: 600, y: 100 };
function world(l = [floor]) {
  const w = {
    pets: [],
    unit: 2,
    last: 0,
    touched: 0,
    odds: { t: 0, due: () => false },
    settings: { places: ['floor', 'card'], wander: 'some', sleep: 0 },
    together: { pranks: [], prank: (id, p) => (w.together.pranks.push(id), (p.busy = 'group')), show: () => null },
    sounds: { effect: () => {} },
    surfaces: () => l,
    surface: key => l.find(s => s.key === key),
    reach: () => l,
    covers: () => false,
    control: () => null,
    calm: () => false,
    crowded: () => false,
  };
  w.nest = new Nest(w);
  return w;
}
const somebody = (w, id, x, on = 'floor') => {
  const p = {
    id,
    x,
    on,
    key: on,
    y: 0,
    perch: 0,
    cell: 2,
    half: 38,
    dir: 1,
    busy: '',
    status: 'idle',
    log: [],
    world: w,
    pack: { ...(id === 'gus' ? gus : packs.find(q => q.id === id)) },
    get ground() {
      return w.surface(this.on);
    },
    range: () => [40, 960],
    go(fn, busy) {
      this.busy = busy;
      this.log.push(fn);
    },
  };
  w.pets.push(p);
  return p;
};
/* the nest as if it had been built, without its pictures */
const built = (w, p, x = 500, on = p.on) => {
  const n = w.nest;
  Object.assign(n, { on: true, owner: p, key: on, ground: w.surface(on), y: w.surface(on).y, high: nest.rim, x });
  Object.assign(n, { show() {}, order() {}, put() {}, until: FAR, notice: FAR, back: FAR, guest: FAR, old: FAR });
  return n;
};

test('it lies on the ground with both ends, and only where there is room for it', () => {
  const w = world(),
    p = somebody(w, 'gus', 500);
  assert.equal(w.nest.room(5, floor), 54);
  assert.equal(w.nest.room(999, floor), 946);
  assert.ok(w.nest.fits(p));
  assert.ok(!w.nest.fits({ ...p, ground: { ...floor, x1: 120 } }));
});
test('he sits in it for a good while, and gets up when there is something else to do', () => {
  assert.ok(NEST.sits[0] >= 2, 'minutes');
  const w = world(),
    p = somebody(w, 'gus', 500),
    n = built(w, p);
  n.sits(p);
  assert.equal(n.sitter, p);
  assert.ok(p.perch > 0, 'above the ground');
  assert.equal(n.thinks(p, 1), true);
  assert.equal(p.busy, 'nest');
  p.log = [];
  w.odds.t = NEST.sits[0] * 60 - 1;
  n.thinks(p, 2);
  assert.equal(p.log.length, 0, 'not yet');
  w.odds.t = NEST.sits[1] * 60 + 1;
  n.thinks(p, 3);
  assert.equal(p.log.length, 1, 'now');
  for (const busy of ['tap', 'sleep', 'nest']) assert.ok(!n.parts(p, busy), `${busy} he does in there`);
  for (const busy of ['act', 'group', 'secret']) assert.ok(n.parts(p, busy), `for ${busy} he gets up`);
});
test('picked up he is out of it, and it stays where it is', () => {
  const w = world(),
    p = somebody(w, 'gus', 500),
    n = built(w, p);
  n.sits(p);
  p.held = {};
  n.step(0.03);
  assert.equal(n.on, true);
  assert.equal(n.sitter, null);
  assert.equal(p.perch, 0);
  assert.equal(n.x, 500);
  assert.ok(n.under({ ...p, x: 510 }), 'and whoever is dropped on it sits in it');
});
test('while he is away somebody else sits down in it, and he does something about that', () => {
  const w = world(),
    p = somebody(w, 'gus', 800),
    q = somebody(w, 'bruno', 200),
    n = built(w, p);
  assert.ok(!n.thinks(q, 1));
  n.guest = 0;
  assert.ok(n.thinks(q, 1));
  assert.equal(q.busy, 'nest');
  q.x = 500;
  n.sits(q);
  n.notice = 5;
  assert.ok(!n.thinks(p, 1), 'he has not seen it yet');
  w.odds.t = 6;
  assert.ok(n.thinks(p, 2));
  assert.deepEqual(w.together.pranks, ['squatter']);
  assert.deepEqual(NESTS.squatter.pick(p), [q]);
  assert.equal(NESTS.squatter.pick(q), null, 'nobody else owns it');
});
test('rather than leave it to somebody else he takes it apart, and both are in the picture of it', async () => {
  const w = world(),
    p = somebody(w, 'gus', 560),
    q = somebody(w, 'bruno', 500),
    n = built(w, p),
    shots = [];
  Object.assign(p, { walk() {}, act() {} });
  n.takeApart = () => {};
  const s = {
    world: w,
    u: 1,
    says() {},
    react() {},
    wait() {},
    _: x => x,
    shot: (who, front) => shots.push([who, front]),
    endShot: () => shots.push('end'),
  };
  await spite(s, p, { pet: q, do() {} }, 1);
  assert.deepEqual(shots, [[[p, q], n.front], 'end']);
});
test('nobody starts anything about it while it is quiet', () => {
  const w = world(),
    p = somebody(w, 'gus', 800),
    q = somebody(w, 'rollo', 200),
    n = built(w, p);
  w.calm = () => true;
  Object.assign(n, { guest: 0, back: 0 });
  assert.ok(!n.thinks(p, 1) && !n.thinks(q, 1));
});
test('what it lies on goes away: it falls to the next edge below, and never hangs in the air', () => {
  const l = [floor, card],
    w = world(l),
    p = somebody(w, 'gus', 400, 'card'),
    n = built(w, p, 400);
  n.lost = 0;
  l.pop();
  n.ground = { ...card, el: { getClientRects: () => [] } };
  w.last = 1000;
  n.step(0.03);
  w.last = 1200;
  Object.assign(n, { far: { style: {} }, near: { style: {} }, front: { style: {} } });
  Nest.prototype.put.call(n);
  assert.notEqual(n.near.style.visibility, 'hidden', 'it is seen until it falls');
  w.last = 1400;
  n.step(0.03);
  assert.equal(n.key, 'floor');
  assert.equal(n.y, 300);
  assert.ok(n.alt > 0 && n.alt <= 200, 'it is on its way down');
  for (let i = 0; i < 60; i++) n.step(0.03);
  assert.equal(n.alt, 0);
});
test('the page moves, and it goes along', () => {
  const w = world(),
    n = built(w, somebody(w, 'gus', 500));
  n.slide('card', x => x + 50);
  assert.equal(n.x, 500);
  n.slide('floor', x => x + 50);
  assert.equal(n.x, 550);
});
test('a click for something of the page goes through it', () => {
  const w = world(),
    n = built(w, somebody(w, 'gus', 500)),
    seen = [];
  n.near = n.far = { classList: { toggle: (k, on) => seen.push(on) } };
  w.control = () => ({});
  n.yield({}, 505, 295);
  n.yield({}, 505, 200);
  assert.deepEqual(seen, [true, true, false, false]);
});
test('whoever sits in it says how high above its bottom', () => {
  for (const p of packs) assert.ok(p.body.seat > 0 && p.body.seat < nest.rim, p.id);
});
test('every tool he drives them out with is one of his own animations, and hits inside of it', () => {
  for (const [id, hits] of Object.entries(nest.tools)) {
    assert.ok(gus.anims[id], id);
    for (const f of hits) assert.ok(f > 0 && f < gus.total(id), `${id}: ${f}`);
  }
});

/* ---- your hand ---- */
/* what a mascot can do when it is carried about in it */
const carried = p =>
  Object.assign(p, {
    pick: k => k,
    loop: id => (p.looks = id),
    hush() {},
    stay: () => (p.stayed = p.on),
    wobble() {},
    walk: async x => (p.x = x),
    say: s => (p.said = s),
    glance: async () => {},
    wait: async () => {},
    high: 60,
    async go(fn, busy) {
      this.busy = busy;
      await fn();
    },
  });
const ride = (w, n, ms = 2000) => {
  for (const end = w.last + ms; w.last < end;) {
    w.last += 33;
    n.ride();
    n.step(0.033);
  }
};
const handy = l => {
  const w = world(l);
  Object.assign(w, {
    standing: () => l,
    free: p => p.status === 'idle' && !p.held && p.busy !== 'group',
    line: s => s,
    wake() {},
  });
  return w;
};
test('you carry it to another edge, and whoever sits in it goes along', () => {
  const w = handy([floor, card]),
    g = carried(somebody(w, 'gus', 900)),
    q = carried(somebody(w, 'bruno', 500)),
    n = built(w, g);
  n.sits(q);
  n.lifted();
  assert.ok(n.held && q.held && q.air);
  assert.equal(q.busy, 'held');
  n.moved(400, 40);
  n.step(0.03);
  assert.equal(n.sitter, q, 'it stays in there');
  assert.deepEqual([q.x, q.y], [400, 40 - q.perch]);
  n.letGo();
  ride(w, n);
  assert.deepEqual([n.key, n.x, n.y], ['card', 400, 100]);
  assert.ok(!n.held && !n.falls && !q.held && !q.air);
  assert.equal(q.on, 'card');
  assert.equal(q.stayed, 'card', 'and that is remembered');
  assert.equal(n.sitter, q);
});
test('let go of past the end of everything, or below it, it comes to lie on the nearest edge with all of it', () => {
  const w = handy([floor, card]),
    n = built(w, carried(somebody(w, 'gus', 900)));
  for (const [x, y, key, to] of [
    [-80, 200, 'floor', 54],
    [500, 380, 'floor', 500],
    [205, 50, 'card', 254],
  ]) {
    n.lifted();
    n.moved(x, y);
    n.letGo();
    ride(w, n);
    assert.deepEqual([n.key, n.x], [key, to]);
  }
});
test('the edge goes away while it falls onto it: it falls on, to the next one', () => {
  const l = [floor, card],
    w = handy(l),
    n = built(w, carried(somebody(w, 'gus', 900)));
  n.lifted();
  n.moved(400, 0);
  n.letGo();
  ride(w, n, 60);
  l.pop();
  ride(w, n);
  assert.deepEqual([n.key, n.y], ['floor', 300]);
});
test('it goes while somebody is up in the air in it: he falls, and nobody is stuck in your hand', () => {
  const w = handy([floor]),
    g = carried(somebody(w, 'gus', 500)),
    n = built(w, g);
  n.sits(g);
  let fell = false;
  g.fall = async () => (fell = true);
  g.back = async () => {};
  n.lifted();
  n.moved(500, 100);
  n.clear();
  assert.ok(fell && !g.held && !g.air);
});
test('nobody takes it out of a scene, or away from who is just getting in', () => {
  const w = handy([floor]),
    g = carried(somebody(w, 'gus', 800)),
    q = carried(somebody(w, 'rollo', 500)),
    n = built(w, g);
  g.player = { id: 'idle' };
  assert.ok(!n.busy);
  n.hop = { p: q };
  assert.ok(n.busy);
  n.hop = null;
  n.sits(q);
  assert.ok(!n.busy);
  n.keeps = q;
  assert.ok(n.busy);
  n.keeps = null;
  g.busy = 'nest';
  g.player.id = nest.apart;
  assert.ok(n.busy, 'he is taking it apart');
});
test('what you ask of him while he is busy he does afterwards, and not much later', () => {
  const w = handy([floor]),
    g = carried(somebody(w, 'gus', 800)),
    n = built(w, g),
    did = [];
  g.player = { id: 'idle' };
  n.takeApart = async () => did.push('apart');
  g.busy = 'group';
  n.call(q => n.takeApart(q), true);
  assert.equal(did.length, 0);
  g.busy = '';
  n.thinks(g, 1);
  assert.deepEqual(did, ['apart']);
  g.busy = 'group';
  n.call(q => n.takeApart(q), true);
  w.last += 60000;
  g.busy = '';
  n.thinks(g, 1);
  assert.equal(did.length, 1, 'that was long ago');
});
test('its tag says what a click does right now', () => {
  const w = handy([floor]),
    g = carried(somebody(w, 'gus', 800)),
    q = carried(somebody(w, 'rollo', 500)),
    n = built(w, g),
    first = () => n.tips(k => k)[0];
  assert.equal(first(), 'nestIn');
  n.sitter = q;
  assert.equal(first(), 'nestBack');
  n.sitter = g;
  assert.equal(first(), 'nestOut');
});
