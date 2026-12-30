/* The desktop app: which edges and screens there are for them, and what it remembers. Without Windows. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { filling, name, survey } from '../desktop/main/places.js';
import { shaker } from '../desktop/main/shaker.js';
import { thief } from '../desktop/main/thief.js';
import { plays } from '../desktop/main/plays.js';
import { createTunes } from '../desktop/src/tunes.js';
import { choose, chooseOver, cleanOwn, staysOff } from '../desktop/main/files.js';

const screen = (id, x0, y0, x1, y1, bar = 48) => ({ id, x0, y0, x1, y1, work: { x0, y0, x1, y1: y1 - bar } }),
  main = screen('main', 0, 0, 1920, 1080),
  side = screen('side', 1920, -200, 3200, 824, 0);
const win = (id, x0, y0, x1, y1, more) => ({ id, app: `${id}.exe`, x0, y0, x1, y1, ...more });
const spans = l => l.map(e => [e.win, e.x0, e.x1]);

test('a window behind another only has the edge you can see', () => {
  const { edges } = survey({ windows: [win('front', 500, 200, 900, 800), win('back', 300, 400, 1200, 900)], screens: [main] });
  assert.deepEqual(spans(edges), [
    ['front', 500, 900],
    ['back', 300, 500],
    ['back', 900, 1200],
  ]);
  assert.deepEqual(edges[1].all, [300, 1200]);
});

test('no edge at the very top, right above the taskbar, or too short to stand on', () => {
  const at = (x0, y0, x1) => survey({ windows: [win('a', x0, y0, x1, y0 + 400)], screens: [main] }).edges.length;
  assert.equal(at(100, 0, 900), 0);
  assert.equal(at(100, 1015, 900), 0);
  assert.equal(at(100, 300, 150), 0);
  assert.equal(at(100, 300, 900), 1);
  assert.equal(at(-300, 300, 40), 0, 'only a corner of it is on the screen');
});

test('a window over two screens has one edge, and a floor is above the taskbar of its screen', () => {
  const s = survey({ windows: [win('a', 1500, 300, 2500, 700)], screens: [main, side] });
  assert.deepEqual(spans(s.edges), [['a', 1500, 2500]]);
  assert.deepEqual(
    s.floors.map(f => f.y),
    [1032, 824],
  );
  assert.deepEqual(
    s.ceilings.map(f => f.y),
    [0, -200],
  );
});

test('a game takes its screen, a maximised window doesn’t', () => {
  const game = win('game', 0, 0, 1920, 1080),
    s = survey({ windows: [game, win('b', 2000, 200, 2600, 600)], screens: [main, side] });
  assert.deepEqual(
    s.free.map(m => m.id),
    ['side'],
  );
  assert.equal(s.full, true);
  assert.equal(survey({ windows: [{ ...game, maximised: true }], screens: [main] }).free.length, 1);
  assert.equal(survey({ windows: [game], screens: [main] }).free.length, 0);
  /* you ask for the panel: then they are there all the same, and otherwise it is known what is in the way */
  assert.equal(survey({ windows: [game], screens: [main], despite: 'main' }).free.length, 1);
  assert.equal(survey({ windows: [game], screens: [main], closed: ['main'], despite: 'main' }).free.length, 1);
  assert.equal(survey({ windows: [{ ...game, app: 'game.exe' }], screens: [main] }).fills, 'game.exe');
  assert.equal(filling([win('note', 100, 100, 500, 500), game], main)?.id, 'game', 'a small window over a film changes nothing');
  assert.equal(filling([win('big', 100, 0, 1900, 1000), game], main), null, 'a large one over it does');
  assert.equal(filling([{ ...game, glass: true }], main), null);
});

test('nobody stands on, or in front of, a program that is to be left alone', () => {
  const stayOff = x => x === 'chat.exe',
    chat = win('chat', 400, 300, 1000, 1032),
    s = survey({ windows: [chat, win('b', 200, 700, 1500, 1000)], screens: [main], stayOff });
  assert.deepEqual(spans(s.edges), [
    ['b', 200, 400],
    ['b', 1000, 1500],
  ]);
  assert.deepEqual(
    s.floors.map(f => [f.x0, f.x1]),
    [
      [0, 400],
      [1000, 1920],
    ],
  );
  /* somebody on the window in front would stand in front of what is behind it */
  const front = survey({ windows: [win('b', 200, 700, 1500, 1000), chat], screens: [main], stayOff });
  assert.deepEqual(spans(front.edges), [
    ['b', 200, 400],
    ['b', 1000, 1500],
  ]);
  assert.equal(front.floors.length, 2, 'below b it shows again');
  /* it fills the screen: there is no place left on it */
  const full = survey({ windows: [win('chat', 0, 0, 1920, 1032, { maximised: true })], screens: [main, side], stayOff });
  assert.deepEqual(
    full.free.map(m => m.id),
    ['side'],
  );
  assert.equal(full.full, false);
});

test('a screen you switched off is left alone', () => {
  const s = survey({ windows: [win('a', 100, 300, 900, 700)], screens: [main, side], closed: ['main'] });
  assert.deepEqual([s.floors.length, s.edges.length, s.free.length], [1, 0, 1]);
});

test('in front of a program you chose they stay in full screen, at the very bottom', () => {
  const game = win('game', 0, 0, 1920, 1080),
    chat = win('chat', 200, 300, 900, 700),
    stayOver = app => app === 'game.exe',
    look = more => survey({ windows: [chat, game], screens: [main, side], stayOver, ...more }),
    s = look();
  assert.deepEqual(
    s.free.map(m => m.id),
    ['main', 'side'],
  );
  assert.deepEqual([s.full, s.fills, s.over], [false, '', [{ screen: 'main', win: 'game', app: 'game.exe' }]]);
  const floor = s.floors.find(f => f.screen === 'main');
  assert.deepEqual([floor.x0, floor.x1, floor.y], [0, 1920, 1080], 'the taskbar lies behind it');
  assert.deepEqual(s.free[0].work, { x0: 0, y0: 0, x1: 1920, y1: 1080 });
  assert.deepEqual(
    s.edges.map(e => e.win),
    ['chat'],
    'the window over it is still a place',
  );
  assert.equal(main.work.y1, 1032, 'the screen itself is left as it was');
  /* its edges are another choice */
  assert.equal(look({ stayOff: stayOver }).over.length, 1);
  assert.equal(look({ stayOff: stayOver }).floors.length, 2);
  /* a screen you switched off stays off */
  const shut = look({ closed: ['main'] });
  assert.deepEqual([shut.over.length, shut.full, shut.free.length], [0, true, 1]);
  /* another program over there still has its screen to itself */
  const both = look({ windows: [game, win('film', 1920, -200, 3200, 824)] });
  assert.deepEqual([both.full, both.fills, both.over.length, both.free.length], [true, 'film.exe', 1, 1]);
});
test('on a Mac the floor beside the Dock goes when it lies behind the program', () => {
  const m = { ...main, bar: { x0: 400, x1: 1500, round: 30 } },
    s = survey({ windows: [win('game', 0, 0, 1920, 1080)], screens: [m], stayOver: () => true });
  assert.deepEqual([s.floors.length, s.floors[0].y, s.free[0].bar], [1, 1080, undefined]);
});

test('at 150% everything is larger, distances too', () => {
  const at = scale => survey({ windows: [win('a', 100, 50, 900, 700)], screens: [main], scale }).edges.length;
  assert.equal(at(1), 1);
  assert.equal(at(1.5), 0);
});

test('an edge keeps its name when the window moves or is covered in part', () => {
  let n = 0;
  const next = () => `e${++n}`,
    look = (windows, was) => name(survey({ windows, screens: [main] }).edges, was, next),
    a = look([win('a', 100, 300, 900, 700)], []),
    moved = look([win('a', 700, 400, 1500, 800)], a),
    cover = look([win('b', 1000, 350, 1200, 900), win('a', 700, 400, 1500, 800)], moved);
  assert.equal(moved[0].key, a[0].key);
  const parts = cover.filter(e => e.win === 'a');
  assert.equal(parts.length, 2);
  assert.equal(parts.filter(e => e.key === a[0].key).length, 1);
  assert.equal(new Set(cover.map(e => e.key)).size, cover.length);
});

test('programs they stay in front of, and the ones that had a screen to themselves', () => {
  let own = cleanOwn({ filled: [{ id: 'a.exe', name: 'A', more: 1 }, { id: 'a.exe', name: 'B' }, { id: 5 }, null] });
  assert.deepEqual([own.over, own.filled], [[], [{ id: 'a.exe', name: 'A' }]]);
  own = chooseOver(chooseOver(own, 'a.exe', true), 'a.exe', true);
  assert.deepEqual(own.over, ['a.exe']);
  assert.equal(staysOff(own, 'a.exe'), false);
  assert.deepEqual(chooseOver(own, 'a.exe', false).over, []);
  assert.equal(
    cleanOwn({ filled: Array.from({ length: 30 }, (_, i) => ({ id: `${i}`, name: 'x' })) }).filled.at(-1).id,
    '29',
    'the newest stay',
  );
});

test('the choice for a program, and DeepSeek Harness left alone until you say otherwise', () => {
  let own = cleanOwn({ off: ['a.exe', 3, 'a.exe'], music: 'yes', closed: null });
  assert.deepEqual([own.off, own.music, own.closed, own.move], [['a.exe'], true, [], false]);
  assert.equal(staysOff(own, 'a.exe'), true);
  assert.equal(staysOff(own, 'deepseek harness.exe'), true);
  own = choose(choose(own, 'a.exe', false), 'deepseek harness.exe', false);
  assert.equal(staysOff(own, 'a.exe'), false);
  assert.equal(staysOff(own, 'deepseek harness.exe'), false);
  assert.equal(staysOff(choose(own, 'b.exe', true), 'b.exe'), true);
});

test('a floor keeps its name while something fills the other screen', () => {
  const left = { win: 'left', x0: 0, x1: 768, all: [0, 0] },
    right = { win: 'right', x0: 768, x1: 2688, all: [0, 0] };
  let n = 0;
  const next = () => `f${++n}`,
    both = name([left, right], [], next),
    one = name([right], both, next),
    again = name([left, right], one, next);
  assert.deepEqual([one[0].key, again[1].key], [both[1].key, both[1].key]);
  assert.notEqual(again[0].key, both[1].key, 'nobody is moved along to the screen that comes back');
});

/* somebody who carries a pointer 60 times a second along a line that doesn't move. pull(ms) is what you add at each step */
function carrying() {
  const o = { p: { x: 100, y: 100 }, t: 0, used: false, freed: 0, tugs: [] };
  o.gus = thief({
    at: () => ({ ...o.p }),
    put: (x, y) => (o.p = { x: Math.round(x), y: Math.round(y) }),
    busy: () => o.used,
    freed: () => o.freed++,
    tug: x => o.tugs.push(x),
    now: () => o.t,
  });
  o.go = (ms, pull = () => 0) => {
    const from = o.t;
    while (o.t - from < ms && !o.freed) {
      o.t += 16;
      o.p.x += pull(o.t - from);
      o.gus.carry(500, 300);
    }
    return o.t - from;
  };
  return o;
}
test('Gus never takes your pointer while you use it, and lets go of it when you press a button', () => {
  const o = carrying();
  o.gus.carry(500, 500);
  assert.equal(o.p.x, 100, 'nothing moves before he has it');
  o.used = true;
  assert.equal(o.gus.take(), false);
  o.used = false;
  assert.equal(o.gus.take(), true);
  o.go(100);
  assert.deepEqual([o.p, o.freed], [{ x: 500, y: 300 }, 0]);
  o.used = true;
  assert.equal(o.go(500), 16);
  assert.equal(o.freed, 1);
});
test('a firm pull has the pointer back at once, a soft one a little later, and he never keeps it for long', () => {
  const after = pull => {
    const o = carrying();
    o.gus.take();
    o.go(320);
    o.tugs = [];
    const ms = o.go(9000, () => pull);
    assert.equal(o.freed, 1);
    return [ms, Math.max(...o.tugs)];
  };
  const [firm] = after(30),
    [soft, came] = after(7),
    [none] = after(0);
  assert.ok(firm > 200 && firm < 700, `firm: ${firm} ms`);
  assert.ok(soft > 1500 && soft < 2700, `soft: ${soft} ms`);
  assert.ok(came > 40 && came < 170, `it comes your way: ${came} px`);
  assert.ok(none < 6600);
  const flick = carrying();
  flick.gus.take();
  flick.go(320);
  assert.equal(
    flick.go(900, t => (t < 20 ? 700 : 0)),
    16,
    'one big jerk',
  );
});
test('pull a little and ease off, and he has it again. A table that shakes is no pull', () => {
  const o = carrying();
  o.gus.take();
  o.go(320);
  o.go(3600, t => (t < 200 ? 12 : 0));
  assert.equal(o.freed, 0);
  assert.ok(Math.max(...o.tugs) > 60);
  assert.ok(Math.abs(o.p.x - 500) <= 2, 'back in his beak');
  const shaky = carrying();
  shaky.gus.take();
  shaky.go(320);
  assert.ok(shaky.go(9000, t => (t % 160 ? 0 : 3)) > 5000);
});

const shaking = () => {
  const o = { t: 0, p: { x: 80, y: 330 }, ys: [], used: false, next: null };
  o.box = shaker({
    at: () => o.p && { ...o.p },
    move: (_, x, y) => {
      o.p = { x, y };
      o.ys.push(y);
    },
    busy: () => o.used,
    now: () => o.t,
    later: fn => (o.next = fn),
  });
  o.go = ms => {
    for (const end = o.t + ms; o.t < end && o.next;) {
      const fn = o.next;
      o.next = null;
      o.t += 15;
      fn();
    }
  };
  o.seen = { id: 7, x0: 88, y0: 330, x1: 492, y1: 622 };
  return o;
};
test('a window shakes, ends where it was, and nobody on it notices', () => {
  const o = shaking();
  assert.ok(o.box.shake(o.seen, 1));
  o.go(90);
  assert.ok(o.p.y > 334, 'down first');
  assert.equal(o.box.still({ ...o.seen, y0: o.p.y }).y0, 330);
  assert.equal(o.box.still({ id: 8, y0: 5 }).y0, 5);
  assert.equal(o.box.shake(o.seen, 1), false, 'one at a time');
  o.go(1000);
  assert.deepEqual(o.p, { x: 80, y: 330 });
  assert.ok(Math.max(...o.ys) <= 342 && Math.min(...o.ys) < 330);
  assert.equal(o.box.still({ ...o.seen, y0: 400 }).y0, 400, 'over');
});
test('a window you move or hold is left to you', () => {
  const moved = shaking();
  moved.box.shake(moved.seen, 1);
  moved.go(60);
  moved.p = { x: 300, y: 500 };
  moved.go(1000);
  assert.deepEqual(moved.p, { x: 300, y: 500 });
  const held = shaking();
  held.box.shake(held.seen, 0.5);
  held.go(60);
  held.used = true;
  held.go(1000);
  assert.deepEqual(held.p, { x: 80, y: 330 });
  assert.equal(held.box.shake(held.seen, 0.5), false);
  const gone = shaking();
  gone.box.shake(gone.seen, 1);
  gone.go(60);
  gone.p = null;
  gone.go(1000);
  const quit = shaking();
  quit.box.shake(quit.seen, 1);
  quit.go(60);
  quit.box.stop();
  assert.deepEqual(quit.p, { x: 80, y: 330 });
});

test('music and videos are told apart by the program they come out of', () => {
  const kind = id => {
    let is;
    plays(x => (is = x)).set(id, true);
    return is;
  };
  for (const id of [
    'Chrome',
    'MSEdge',
    '308046B0AF4A39CB',
    'firefox.instance_1_23',
    'chromium.instance42',
    'Brave',
    'zen.exe',
    'vlc.exe',
    'Microsoft.ZuneVideo_8wekyb3d8bbwe!Microsoft.ZuneVideo',
  ])
    assert.equal(kind(id), 'video', id);
  for (const id of [
    'SpotifyAB.SpotifyMusic_zpdnekdrzrea0!Spotify',
    'Spotify.exe',
    'spotify',
    'foobar2000.exe',
    'AppleInc.AppleMusicWin_nzyj5cx40ttqa!App',
    'TIDAL',
    'zenith.player',
  ])
    assert.equal(kind(id), 'music', id);
  const heard = [],
    now = plays(x => heard.push(x));
  now.say();
  now.set('Chrome', true);
  now.set('Spotify.exe', true);
  now.set('Chrome', false);
  now.gone('Spotify.exe');
  now.set('game.exe', true, { video: true });
  assert.deepEqual(heard, [false, 'video', 'music', false, 'video']);
});

test('they join in when something starts, and are not stuck on it', () => {
  const MINUTE = 60000;
  /* four of them, somebody is watching or listening from minute 0 on: when they listen, and how many seconds each of them in all */
  const evening = (kind, minutes, pause = () => false) => {
    const tunes = createTunes(),
      times = [];
    let busy = 0;
    for (let t = 1000; t < minutes * MINUTE; t += 1000) {
      tunes.set(!pause(t) && kind, t);
      if (!tunes.due(t)) continue;
      const { count, ms } = tunes.take(t, 4);
      times.push([t, count]);
      busy += (count * ms) / 4;
    }
    return { times, share: busy / (minutes * MINUTE) };
  };
  for (let i = 0; i < 40; i++) {
    const song = evening('music', 180),
      film = evening('video', 180);
    assert.ok(song.times[0][0] < 10000 && song.times[0][1] === 4, 'all of them hear it start');
    assert.ok(
      song.times.some(([, n]) => n < 4),
      'and later only some',
    );
    assert.ok(song.share < 0.03, `music takes ${song.share} of their time`);
    assert.ok(film.times[0][0] < 10000 && film.times.every(([, n]) => n < 3));
    assert.ok(film.times.length < 9 && film.share < 0.005, `a video takes ${film.share} of it`);
    /* an advert every five minutes, and a pause */
    const cut = evening('video', 180, t => t % (5 * MINUTE) < 20000);
    assert.ok(cut.times.length < 9, 'a pause is no new beginning');
  }
  const tunes = createTunes(() => 0.5);
  tunes.set('music', 0);
  tunes.take(5000, 2);
  tunes.set(false, 10000);
  assert.equal(tunes.due(20 * MINUTE), false, 'nothing plays');
  tunes.set('music', 20 * MINUTE);
  assert.equal(tunes.due(20 * MINUTE + 6000), true, 'after a long time without any it is something new');
});
