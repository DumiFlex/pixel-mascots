/* What they dig up where the X is, one for each map (story.js). Each is made with { s: the scene, p: who digs, u, x and y: where it
   comes up, put(picture, dx, dy), strike(then): once more with the spade, spray(colours, high, n), others(fn): the guests } and gives
     knock, says   what the spade hears and what p says to that
     break()       something to do first, with the spade still in hand
     come()        there it is
     open(tell)    and it opens. tell() when you can see what is in it. Gives what has to be in the picture
     high, from    how high it is, and where the hats come out of it
     close()       it goes back to where it was */
import { BOX, HOARD, OPEN } from './story-art.js';
import { BALLOONS, BLOCKS, CLAMS, COFFIN, FACE, FLYING, PUDDLE, SHARDS, SHUT } from './treasure-art.js';
import { ease, hill, lerp } from './util.js';

/* what p says to the last thing the spade hits */
const SAYS = { hard: 'Clonk?', ice: 'Clink?', nothing: 'Nothing here?' };
const COLD = ['#ffffff', '#d3f0fc', '#8cc8e8'],
  WET = ['#dff6ff', '#8fd3f0', '#ffffff'],
  DUST = ['#f8dfa0', '#ecc67e', '#dfae5e'];

/* the chest itself opens the same everywhere */
const chest = ({ s, u, put, x, y }) => {
  let shut,
    open = [];
  return {
    high: BOX.h + 4,
    from: BOX.h,
    shut: () => (shut = put(SHUT)),
    /* it doesn't open at once */
    async open(tell) {
      for (const a of [1.4, -1.4, 1]) await s.carry(120, k => shut.at(x + a * u * hill(k), y));
      tell();
      s.sound('creak');
      open = [put(OPEN, 0, 1 - BOX.h), put(HOARD, 0, 2 - BOX.h), put(BOX)];
      shut.away(0);
      return open;
    },
    close() {
      s.sound('thump', { loud: 0.5 });
      shut = put(SHUT);
      for (const q of open) q.away(0);
      return shut;
    },
  };
};
const rise = async (s, q, ms) => {
  s.sound('crumble', { loud: 0.6 });
  await q.up(ms);
};

function map(o) {
  const { s } = o,
    box = chest(o);
  return {
    ...box,
    knock: 'knock',
    says: SAYS.hard,
    async come() {
      await rise(s, box.shut(), 1100);
      await s.wait(500);
    },
    close: () => box.close().down(800),
  };
}

/* in a block of ice, which has to be broken first */
function ice(o) {
  const { s, x, y, u, put, strike, spray, others } = o,
    box = chest(o);
  let puddle, shards;
  return {
    ...box,
    knock: 'clink',
    says: SAYS.ice,
    async break() {
      const block = put(BLOCKS[0]);
      await rise(s, block, 1200);
      s.says(o.p, 'Brrr!', 1300);
      others(q => q.act('meet'));
      await s.wait(1300);
      for (let n = 1; n < BLOCKS.length; n++) {
        await strike(() => {
          s.sound(n < BLOCKS.length - 1 ? 'crack' : 'snap');
          block.show(BLOCKS[n].px);
          spray(COLD, 24, 7);
        });
      }
      /* and one more */
      await strike(() => {
        s.sound('splash');
        s.sound('snap');
        puddle = put(PUDDLE, 0, -2);
        box.shut();
        shards = put(SHARDS, 0, -2);
        block.away(0);
        s.burst(x, y - 22 * u, COLD, 34, 46 * u, 3 * u);
      });
      s.react('laugh');
    },
    come: () => s.wait(300),
    async open(tell) {
      const l = await box.open(tell);
      l[2].el.after(shards.el);
      return [...l, shards];
    },
    async close() {
      const shut = box.close();
      shut.el.after(shards.el);
      shards.down(700);
      puddle.down(700);
      await shut.down(800);
    },
  };
}

/* a coffin. They knock, but nobody is at home */
function sand({ s, p, u, x, y, put, spray, others }) {
  const [at, aside] = [-11, 19],
    UP = 8, // the gold in it lies at the bottom, and the heap is not to hide that
    foot = y + (1 - UP) * u;
  let lid, coffin;
  return {
    knock: 'knock',
    says: SAYS.hard,
    high: 40,
    from: 22,
    async come() {
      lid = put(FACE, at, -UP);
      await rise(s, lid, 1500);
      spray(DUST, 2, 14);
      s.says(p, 'Knock, knock?', 1500);
      for (let i = 0; i < 2; i++) {
        s.sound('knock');
        await s.carry(130, k => lid.at(x + (at + hill(k)) * u, foot));
        await s.wait(120);
      }
      others(q => q.act('meet'));
      await s.wait(1300);
    },
    /* the lid was only leaning on it: it slides aside and stays there */
    async open(tell) {
      s.sound('creak');
      coffin = put(COFFIN, at, -UP);
      lid.el.before(coffin.el);
      await s.carry(1100, k => lid.at(x + lerp(at, aside, ease(k)) * u, foot, 0, 0.05 * hill(k)));
      s.sound('thump', { loud: 0.6 });
      spray(DUST, 2, 10);
      tell();
      return [coffin, lid];
    },
    async close() {
      s.sound('scrape');
      await s.carry(800, k => lid.at(x + lerp(aside, at, ease(k)) * u, foot));
      s.sound('thump', { loud: 0.5 });
      coffin.away(0);
      await lid.down(1000);
    },
  };
}

/* a shell. It would rather not, at first */
function deep({ s, p, u, x, y, put, others }) {
  let clam;
  const bubbles = n => {
    for (let i = 0; i < n; i++)
      s.bit(x + (Math.random() - 0.5) * 44 * u, y - 18 * u, {
        color: WET[i % 3],
        size: (1.5 + Math.random() * 2) * u,
        ms: 1100 + Math.random() * 700,
        delay: i * 70,
        to: [
          [(Math.random() - 0.5) * 16 * u, -26 * u],
          [(Math.random() - 0.5) * 20 * u, -52 * u, 0],
        ],
      });
  };
  return {
    knock: 'knock',
    says: SAYS.hard,
    high: 44,
    from: 22,
    async come() {
      clam = put(CLAMS[0]);
      await rise(s, clam, 1100);
      s.sound('drip');
      bubbles(6);
      await s.wait(900);
      s.sound('creak');
      clam.show(CLAMS[1].px);
      await s.wait(900);
      s.sound('clatter');
      clam.show(CLAMS[0].px);
      s.says(p, 'Whoa!', 1200);
      others(q => q.act('meet'));
      await s._(p.act('meet'));
      await s.wait(500);
      s.says(p, 'Please?', 1300);
      await s.wait(1300);
    },
    async open(tell) {
      s.sound('creak');
      clam.show(CLAMS[1].px);
      await s.wait(260);
      clam.show(CLAMS[2].px);
      bubbles(12);
      tell();
      return [clam];
    },
    async close() {
      clam.show(CLAMS[1].px);
      await s.wait(160);
      s.sound('clatter', { loud: 0.7 });
      clam.show(CLAMS[0].px);
      bubbles(5);
      await s.wait(400);
      await clam.down(800);
    },
  };
}

/* nothing at all, because it is still up there */
function sky(o) {
  const { s, p, x, y, u, put, others } = o,
    box = chest(o);
  let flies;
  const sway = k => 7 * u * Math.sin(k * Math.PI * 3) * (1 - k);
  return {
    ...box,
    says: SAYS.nothing,
    async come() {
      await s.wait(600);
      s.sound('wind', { loud: 0.6 });
      flies = put(FLYING);
      const top = s.screen.y0;
      flies.at(x, top);
      s.says(p, 'Up there!', 1800);
      others(q => q.act('meet'));
      await s.carry(3400, k => flies.at(x + sway(k), lerp(top, y + u, 1 - (1 - k) ** 1.6)));
      s.sound('thump');
      s.react('laugh');
      await s.wait(500);
      const shut = box.shut(),
        hold = put(BALLOONS);
      shut.el.before(hold.el);
      flies.away(0);
      flies = hold;
    },
    async open(tell) {
      return [...(await box.open(tell)), flies];
    },
    /* and up it goes again */
    async close() {
      box.close().away(0);
      flies.away(0);
      flies = put(FLYING);
      await s.wait(500);
      s.sound('whoosh');
      const top = s.screen.y0;
      await s.carry(2600, k => flies.at(x + sway(1 - k), lerp(y + u, top, k ** 1.6)));
      flies.away(0);
    },
  };
}

/* how far it reaches to the left from its middle, for who has to stand beside it */
export const REACH = { map: 17, ice: 24, sand: 28, deep: 30, sky: 17 };
export const FINDS = { map, ice, sand, deep, sky };
