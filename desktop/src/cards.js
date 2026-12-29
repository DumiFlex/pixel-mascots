/* A card by airmail comes in without a server: a friend's mascot is on it. The card falls from the sky and stands on the desktop,
   whoever is on it climbs out and stays for a while, then climbs back in, and the card goes into the book. What came is only
   read (pictures/airmail.js). The card you see is drawn here from that, so nobody can put another picture on your desktop. */
import { face } from '../../player/plays.js';
import { hill, lerp } from '../../player/util.js';
import * as airmail from './pictures/airmail.js';
import * as pictures from './pictures/index.js';
import { doll, pose } from './pictures/book.js';
import { SHEET } from './pictures/cut.js';
import { make } from './pictures/grid.js';
import { FORMATS } from './pictures/formats.js';
import { dateOf, dayOf } from './pictures/facts.js';
import { backgrounds } from '../../player/index.js';
import { whose } from './friends.js';

export const STAYS = 30 * 60000, // ms
  MOST = 3, // of them at once
  LARGE = 3000; // px of a side that are looked at
const FEET = 150, // the row on its sheet they stand on
  AIM = 700; // ms from one look at who has to go to the next

/* what a picture says, or null */
export async function readCard(bytes, ours) {
  let img = null;
  try {
    img = await createImageBitmap(new Blob([bytes]));
    const k = Math.min(1, LARGE / Math.max(img.width, img.height)),
      [w, h] = [Math.round(img.width * k), Math.round(img.height * k)],
      [, x] = make(w, h);
    x.drawImage(img, 0, 0, w, h);
    return airmail.meant(airmail.found(x.getImageData(0, 0, w, h)), ours, backgrounds.SCENES);
  } catch {
    return null; // no picture at all
  } finally {
    img?.close();
  }
}

/* keep(moment): into the book   back(): you want to send one   busy(): you are at work or want no company
   named(): names are due */
export function createCards({ store, ours, say, keep, back, busy, named }) {
  const here = new Map(); // the mascot's id: its card
  const idOf = v => `${v.pack}@card-${v.nr.toString(16)}`;
  const world = () => store.world,
    pet = c => world()?.pets.find(p => p.id === c.id && !p.dead),
    nameOf = v => (v.of ? whose(v.of, packOf(v).name) : say('mailWho', { name: packOf(v).name })),
    packOf = v => ours.find(p => p.id === v.pack);

  /* the card itself. empty: while the mascot is out of it */
  function drawn(v, at, empty) {
    const pack = packOf(v),
      d = doll(pack, v.wear || undefined, v.colour || undefined),
      [cut, x] = make(SHEET.w, SHEET.h),
      a = Math.round((SHEET.w - d.width) / 2);
    const r = { by: pack.id, back: v.scene, at, box: [a, FEET - d.height, a + d.width, FEET], ground: FEET };
    if (!empty) x.drawImage(d, a, FEET - d.height);
    const laid = FORMATS.airmail({
      facts: {
        name: say('mailTitle'),
        who: nameOf(v),
        day: dayOf(new Date(at)),
        date: dateOf(new Date(at)),
        where: say(`back_${pictures.lookOf(r).scene.split(':')[0]}`),
      },
      cut: r,
      look: pictures.lookOf(r),
      face: pose(pack, 'idle', 0, undefined, [0, 80, 48]),
      visit: v,
    });
    /* where its feet are in the picture, in parts of the card, and how large one of its pixels is there */
    const { print: q, dx, dy } = laid;
    /* made small here, once and well, or its letters lose half of themselves */
    const u = world().unit,
      [large] = pictures.show(laid, cut, 4),
      w = Math.round(Math.max(pack.body.w * u * 1.3, pack.body.h * u * 1.45, 74 * u)),
      h = Math.round((w * large.height) / large.width),
      [seen, y] = make(w * devicePixelRatio, h * devicePixelRatio);
    y.imageSmoothingEnabled = true;
    y.imageSmoothingQuality = 'high';
    y.drawImage(large, 0, 0, seen.width, seen.height);
    return {
      c: seen,
      w,
      h,
      cut,
      r,
      feet: { x: (q.hole.x + dx + SHEET.w / 2) / q.w - 0.5, y: 1 - (q.hole.y + r.ground + dy) / q.h, k: 1 / q.w },
    };
  }

  const host = w => w.pets.find(q => !q.friend && !q.gone && !q.air && !q.roof) || w.pets[0];
  /* where it stands: beside yours, with room for whoever climbs out */
  function spot(w, wide) {
    const p = host(w),
      s = p.ground.hang ? p.fallback() : p.ground,
      [a, b] = [s.x0 + wide / 2 + 4, s.x1 - wide / 2 - 4],
      side = p.x - s.x0 > s.x1 - p.x ? -1 : 1;
    return { s, x: Math.max(a, Math.min(b, p.x + side * (p.half + wide * 1.1))), side };
  }
  const settle = (e, frames, o) => (world().still ? Promise.resolve() : e.animate(frames, { fill: 'both', ...o }).finished);
  /* out of the picture or into it: small in there, and as large as ever out here */
  const inside = c => ({ x: c.x + c.feet.x * c.w, y: c.y - c.feet.y * c.h, k: (c.feet.k * c.w) / world().unit });
  async function leap(p, from, to, begins = () => {}) {
    const e = p.root.style;
    p.x = from.x;
    face(p, to.x);
    p.air = true;
    p.on = '';
    p.loop(p.pick('leap'));
    let on = false;
    await p.over(820, t => {
      p.x = lerp(from.x, to.x, t);
      p.y = lerp(from.y, to.y, t) - 46 * world().unit * hill(t);
      e.transformOrigin = `${p.x}px ${p.y}px`;
      e.transform = `scale(${lerp(from.k, to.k, Math.min(1, from.k < to.k ? t * 1.35 : Math.max(0, t * 1.35 - 0.35)))})`;
      if (!on) begins();
      on = true;
    });
    e.transform = to.k === 1 ? '' : `scale(${to.k})`;
  }
  /* yours don't stand before the card when somebody wants to climb out of it */
  const before = c =>
    world().pets.filter(
      p => !p.gone && !p.air && !p.held && !p.silent && p.key === c.on && Math.abs(p.x - c.x) < p.half + c.w / 2 && p.id !== c.id,
    );
  async function aside(c) {
    for (let i = 0; i < 8 && before(c).length; i++) {
      await Promise.all(
        before(c)
          .filter(p => !p.busy && !p.scene && !p.cast)
          .map(p => {
            const [a, b] = p.range(p.ground),
              far = c.w / 2 + p.half + 8,
              at = [c.x - c.side * far, c.x + c.side * far * 2.4].find(x => x >= a && x <= b);
            if (at === undefined) return;
            return new Promise(ok => {
              setTimeout(ok, 4000);
              p.go(async () => (await p.walk(at), ok()), 'mail');
            });
          }),
      );
      if (before(c).length) await new Promise(ok => setTimeout(ok, 500)); // it is busy with something
    }
  }
  const place = c => {
    const s = world()?.surface(c.on) || world()?.surface('floor', c.x);
    if (s) c.y = s.y;
    c.el.style.transform = `translate(${Math.round(c.x - c.w / 2)}px,${Math.round(c.y - c.h)}px)`;
  };

  /* bytes: a picture. Says what came of it: 'here', or why nobody comes */
  async function take(bytes) {
    const w = world();
    if (!w || w.empty) return 'nobody';
    if (busy()) return 'busy';
    const v = bytes && (await readCard(bytes, ours));
    if (!v) return 'none';
    if (here.has(idOf(v))) return 'twice';
    if (here.size >= MOST) return 'full';
    come(v).catch(e => console.error('pixel mascots:', e));
    return 'here';
  }
  async function come(v) {
    const w = world(),
      at = Date.now(),
      id = idOf(v),
      { c: full, w: width, h: height, cut, r, feet } = drawn(v, at),
      { c: bare } = drawn(v, at, true),
      pack = packOf(v);
    const e = document.createElement('button');
    e.type = 'button';
    e.className = 'pxm-mailed';
    e.setAttribute('aria-label', say('mailHome', { name: nameOf(v) }));
    e.title = say('mailHome', { name: nameOf(v) });
    e.append(full);
    here.set(id, null); // it is on its way
    for (let i = 0; i < 12 && host(w)?.busy; i++) await new Promise(ok => setTimeout(ok, 300)); // yours is still walking about
    if (!host(w)) return void here.delete(id);
    const { s, x, side } = spot(w, width),
      c = {
        id,
        v,
        el: e,
        w: width,
        h: height,
        x,
        y: s.y,
        on: s.key,
        side,
        cut,
        r,
        feet,
        at,
        until: 0,
      };
    e.style.width = `${width}px`;
    here.set(id, c);
    w.layer.append(e);
    place(c);
    e.onclick = () => (c.until = Math.min(c.until, performance.now()));
    c.until = Infinity;
    /* down from the sky, swaying like paper */
    const high = c.y + 20;
    await settle(
      full,
      [
        { transform: `translate(${-side * 60}px,${-high}px) rotate(-9deg)` },
        { transform: `translate(${side * 46}px,${-high * 0.62}px) rotate(8deg)`, offset: 0.36 },
        { transform: `translate(${-side * 30}px,${-high * 0.28}px) rotate(-6deg)`, offset: 0.68 },
        { transform: 'translate(0,0) rotate(0)' },
      ],
      { duration: 1900, easing: 'ease-in-out' },
    );
    w.sounds.effect('page', { x });
    await aside(c);
    await new Promise(ok => setTimeout(ok, w.still ? 0 : 400));
    if (!here.has(id)) return;
    const p = w.welcome(id, pack.id, { colour: v.colour, wear: v.wear, of: v.of, name: nameOf(v) });
    if (!p) return void gone(c);
    const s2 = w.surface(c.on) || s,
      [a, b] = p.range(s2),
      out = { x: Math.max(a, Math.min(b, c.x + side * (width / 2 + p.half + 6))), y: s2.y, k: 1 },
      empty = () => e.replaceChildren(bare);
    p.air = false;
    p.on = s2.key;
    p.root.before(e);
    p.x = out.x;
    p.y = out.y;
    p.root.style.visibility = 'hidden';
    const seen = () => {
      p.root.style.visibility = '';
      empty();
    };
    p.go(async () => {
      if (w.still) seen();
      else await leap(p, inside(c), out, seen);
      p.air = false;
      p.on = s2.key;
      p.x = out.x;
      p.y = s2.y;
      await p.act('hello');
    }, 'mail');
    named();
    c.until = performance.now() + STAYS;
    const mine = w.pets.find(q => !q.friend);
    setTimeout(() => mine && !mine.dead && !mine.silent && mine.say(say('friendHere', { name: nameOf(v) }), null, 6000), 1800);
  }
  /* back in, and off it goes */
  async function leave(c) {
    if (c.leaving) return;
    c.leaving = true;
    const w = world(),
      p = pet(c);
    if (p && !w.still && w.mode() === 'off' && !p.held) {
      await new Promise(ok => {
        const late = setTimeout(ok, 15000);
        p.go(async () => {
          await p.down();
          const s = w.surface(c.on);
          if (s && p.key !== s.key) await p.jump(s, c.x);
          const near = c.x + (p.x < c.x ? -1 : 1) * (c.w / 2 + p.half * 0.7);
          if (Math.abs(near - p.x) > 6) await p.walk(near);
          await leap(p, { x: p.x, y: p.y, k: 1 }, inside(c));
          c.el.replaceChildren(drawn(c.v, c.at).c);
          p.root.style.visibility = 'hidden';
          clearTimeout(late);
          ok();
        }, 'mail');
      });
    }
    w.farewell(c.id);
    p?.remove();
    c.el.replaceChildren(drawn(c.v, c.at).c);
    if (!w.still) await new Promise(ok => setTimeout(ok, 700));
    await gone(c);
    const { cut, r, v } = c;
    await keep({
      at: c.at,
      kind: 'together',
      of: '',
      by: r.by,
      who: [r.by],
      name: say('mailName', { name: nameOf(v) }),
      names: [nameOf(v)],
      wears: pictures.wornBy(packOf(v), v.wear || ''),
      said: '',
      back: pictures.lookOf(r).scene,
      box: r.box,
      ground: r.ground,
      as: 'postcard',
      ms: [100],
      still: 0,
      cuts: [cut],
    });
    const mine = w.pets.find(q => !q.friend && !q.dead);
    if (mine && !busy() && !mine.silent)
      mine.say(say('mailBack', { name: v.of || nameOf(v) }), [[say('mailSend'), () => back(mine)]], 15000);
  }
  /* up and away */
  async function gone(c) {
    here.delete(c.id);
    c.el.style.pointerEvents = 'none';
    await settle(
      c.el.firstChild,
      [
        { transform: 'none' },
        { transform: `translate(${c.side * 26}px,${-c.y * 0.3}px) rotate(7deg)`, offset: 0.45 },
        { transform: `translate(${-c.side * 30}px,${-c.y - 30}px) rotate(-8deg)` },
      ],
      { duration: 1100, easing: 'ease-in' },
    );
    c.el.remove();
  }
  const ticks = setInterval(() => {
    const w = world();
    if (!w) return;
    for (const c of [...here.values()].filter(Boolean)) {
      if (c.until !== Infinity && !c.leaving && (busy() || performance.now() >= c.until || !pet(c))) leave(c);
      else if (!c.leaving) place(c);
    }
  }, AIM);
  return {
    take,
    get ids() {
      return [...here.keys()];
    },
    /* is it one of these? */
    has: p => here.has(p.id),
    home: p => here.get(p.id) && (here.get(p.id).until = 0),
    get size() {
      return here.size;
    },
    stop: () => clearInterval(ticks),
  };
}
