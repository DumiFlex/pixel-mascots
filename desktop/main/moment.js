/* What may be in the book of moments: one of them, its pictures, and what is written about a day. Whatever comes from a page or out
   of a backup is looked at in here first. No files and no page: every host keeps the book in its own way with it. */
export const MOST = 1000, // moments in the book
  FRAMES = 240,
  WEEK = 7 * 864e5, // ms a picture nobody has said yes to stays
  LARGE = 400000; // letters of one picture
export const ID = /^[0-9a-f]{12}$/,
  DAY = /^\d{4}-\d\d-\d\d$/,
  PNG = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/,
  KINDS = ['everyday', 'season', 'together', 'egg'],
  AS = ['card', 'photo', 'postcard', 'airmail'],
  PLACE = /^(room:)?[a-z]{2,20}$/,
  CHANGES = ['as', 'back', 'fresh', 'diary', 'waits', 'pic', 'name', 'clothes', 'box', 'wears', 'was', 'auto'],
  WEAR = /^[\w:+-]{1,200}$/,
  ICONS = ['egg', 'heart', 'time', 'star'];
const text = (x, most = 80) => (typeof x === 'string' ? x.slice(0, most) : ''),
  whole = (x, from, to) => (Number.isFinite(x) ? Math.min(to, Math.max(from, Math.round(x))) : from),
  list = (l, most, one) => (Array.isArray(l) ? l.slice(0, most).map(one) : []);

const share = x => (Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0);
const boxed = l => Array.isArray(l) && l.length === 4 && l.map(x => whole(x, 0, 300));
/* what you put on somebody in it, by who it is */
const cleanClothes = raw =>
  Object.fromEntries(
    Object.entries(raw && typeof raw === 'object' ? raw : {})
      .filter(([k, v]) => k.length <= 60 && k !== '__proto__' && typeof v === 'string' && WEAR.test(v))
      .slice(0, 20),
  );
/* what is written about a moment, or null when it can't be one */
export function cleanMoment(raw) {
  if (!raw || typeof raw !== 'object' || !ID.test(raw.id) || !KINDS.includes(raw.kind) || !Number.isFinite(raw.at)) return null;
  if (!Number.isFinite(new Date(raw.at).getTime()) || !Array.isArray(raw.box) || raw.box.length !== 4) return null;
  const who = list(raw.who, 20, x => text(x, 60)).filter(Boolean);
  if (!who.length) return null;
  const clothes = cleanClothes(raw.clothes),
    was = boxed(raw.was?.box);
  return {
    id: raw.id,
    at: raw.at,
    kind: raw.kind,
    of: text(raw.of),
    by: text(raw.by, 60) || who[0],
    who,
    name: text(raw.name) || '…',
    names: list(raw.names, 20, x => text(x, 40)),
    wears: text(raw.wears, 120),
    said: text(raw.said, 160),
    nr: Array.isArray(raw.nr) ? [whole(raw.nr[0], 0, 999), whole(raw.nr[1], 0, 999)] : null,
    box: boxed(raw.box),
    ground: whole(raw.ground, 0, 400),
    /* the scene of an easter egg: which one, where whoever it belongs to stands, and whether it is turned round */
    ...(typeof raw.stage?.scene === 'string' &&
      /^[a-z]{1,30}$/.test(raw.stage.scene) && {
        stage: { scene: raw.stage.scene, x: whole(raw.stage.x, 0, 400), flip: raw.stage.flip === true },
      }),
    as: AS.includes(raw.as) ? raw.as : 'card',
    ...(typeof raw.back === 'string' && PLACE.test(raw.back) && { back: raw.back }), // the background it has
    fresh: raw.fresh === true, // its card hasn't been seen yet
    ...(raw.diary === true && { diary: true }), // nor has it on the page of its day
    ...(raw.first === true && { first: true }), // of an easter egg nobody had seen before: that one waits as long as it takes
    ...(raw.waits === true && { waits: true }), // one of them took it, and you haven't said whether you want it
    ...(raw.auto === true && { auto: true }), // it came in without a question, and you have done nothing with it yet
    ...(raw.story > 0 && { story: whole(raw.story, 1, 20) }), // a part of the story, see player/story.js
    ...(raw.taker && { taker: text(raw.taker, 60) }), // who that was
    ...(Object.keys(clothes).length && was && { clothes, was: { box: was, wears: text(raw.was.wears, 120) } }), // and how it was before
    ...(Number.isFinite(raw.pic) && { pic: whole(raw.pic, 0, FRAMES - 1) }), // the picture you chose instead of the usual one
  };
}
/* and its pictures */
export function cleanFilm(raw) {
  const cuts = list(raw?.cuts, FRAMES, x => x);
  if (!cuts.length || !cuts.every(x => typeof x === 'string' && x.length < LARGE && PNG.test(x))) return null;
  const poses = cleanPoses(raw.poses, cuts.length);
  return {
    cuts,
    ms: cuts.map((_, i) => whole(raw.ms?.[i], 20, 2000)),
    still: whole(raw.still, 0, cuts.length - 1),
    ...(Array.isArray(raw.on) && { on: cuts.map((_, i) => share(raw.on[i] ?? 1)) }), // how far the sun in the scene has got
    ...(Array.isArray(raw.dark) && { dark: cuts.map((_, i) => share(raw.dark[i])) }), // how dark it was behind them
    ...(poses && { poses }),
    ...(isSound(raw.sound) && { sound: raw.sound }),
  };
}
/* and what it sounded like (src/movie.js), when they made music */
function isSound(s) {
  const text = (x, most) => typeof x === 'string' && x.length <= most && /^[A-Za-z0-9+/]*={0,2}$/.test(x);
  return (
    !!s &&
    ['aac', 'opus'].includes(s.kind) &&
    [s.from, s.rate, s.channels, s.step].every(Number.isInteger) &&
    s.from >= 0 &&
    s.channels > 0 &&
    s.channels < 3 &&
    text(s.about, 400) &&
    text(s.data, 6e6) &&
    Array.isArray(s.sizes) &&
    s.sizes.length > 0 &&
    s.sizes.length < 20000 &&
    s.sizes.every(n => Number.isInteger(n) && n > 0) &&
    s.sizes.reduce((a, b) => a + b, 0) <= (s.data.length * 3) / 4 &&
    Object.keys(s).length === 8
  );
}
/* and what they were drawn from (src/pictures/poses.js), or null: a picture does without it, but then nobody in it can change */
const PARTS = 400, // in one picture
  THINGS = 3000,
  HEAVY = 12e6; // letters all of it has at most
const at = (l, n) => Array.isArray(l) && l.length === n && l.every(Number.isFinite);
const size = x => (Number.isFinite(x) ? Math.min(4000, Math.max(0, x)) : 1);
/* A light, ice, a box with a bar in it (src/boxes.js): colours, lengths and words, all of them short */
const short = (x, deep = 0) =>
  Number.isFinite(x) ||
  typeof x === 'boolean' ||
  (typeof x === 'string' && x.length <= 80) ||
  (deep < 4 && !!x && typeof x === 'object' && Object.keys(x).length <= 40 && Object.values(x).every(v => short(v, deep + 1)));
const cleanLook = l => {
  if (!l || typeof l !== 'object' || !short(l)) return null;
  const all = (x, most = 40) => Array.isArray(x) && x.length > 0 && x.length <= most && x.every(Array.isArray);
  if (l.shade && (!all(l.shade.stops) || !['linear', 'radial', 'conic'].includes(l.shade.kind))) return null;
  if (l.shade?.head !== undefined && typeof l.shade.head !== 'string') return null;
  if ((l.cut && !all(l.cut)) || (l.edge && !Array.isArray(l.edge))) return null;
  if (l.shadows && !(Array.isArray(l.shadows) && l.shadows.every(s => Array.isArray(s?.at)))) return null;
  return Object.fromEntries(
    ['colour', 'shade', 'cut', 'round', 'edge', 'shadows', 'light'].filter(k => k in l).map(k => [k, l[k]]),
  );
};
function part(p, things) {
  if (!p || typeof p !== 'object' || !at(p.m, 6)) return null;
  const where = {
    m: p.m,
    ...(at(p.clip, 4) && { clip: p.clip }),
    ...(at(p.within, 4) && { within: p.within }),
    ...(Number.isFinite(p.fade) && { fade: Math.min(1, Math.max(0, p.fade)) }),
  };
  if (typeof p.pet === 'string') {
    const [id, f, o] = Array.isArray(p.shown) ? p.shown : [];
    if (typeof id !== 'string' || !Number.isFinite(f) || !o || typeof o !== 'object' || Array.isArray(o)) return null;
    return {
      pet: text(p.pet, 60),
      shown: [id, f, o],
      wears: list(p.wears, 2, x => (typeof x === 'string' ? text(x, 200) : null)),
      ...where,
    };
  }
  if (Number.isInteger(p.thing)) return p.thing >= 0 && p.thing < things ? { thing: p.thing, ...where } : null;
  if (p.look) {
    const look = cleanLook(p.look);
    return look && { look, wide: size(p.wide), tall: size(p.tall), ...where };
  }
  if (typeof p.colour !== 'string') return null;
  const colour = text(p.colour, 60);
  if (typeof p.text === 'string')
    return {
      text: text(p.text),
      colour,
      size: Number.isFinite(p.size) ? Math.min(200, Math.max(1, p.size)) : 9,
      ...(at(p.mid, 2) && { mid: p.mid }),
      ...where,
    };
  return { colour, wide: whole(p.wide, 1, 600), tall: whole(p.tall, 1, 600), ...where };
}
function cleanPoses(raw, n) {
  if (!raw || !Array.isArray(raw.things) || !Array.isArray(raw.frames) || raw.frames.length !== n) return null;
  const { things } = raw;
  if (things.length > THINGS || !things.every(x => typeof x === 'string' && x.length < LARGE && PNG.test(x))) return null;
  const frames = raw.frames.map(l => (Array.isArray(l) && l.length <= PARTS ? l.map(p => part(p, things.length)) : [null]));
  if (frames.some(l => l.includes(null))) return null;
  const poses = { things, frames };
  return JSON.stringify(poses).length < HEAVY ? poses : null;
}
export const cleanDays = raw =>
  Object.fromEntries(
    Object.entries(raw && typeof raw === 'object' ? raw : {})
      .filter(([k]) => DAY.test(k))
      .slice(-4000)
      .map(([k, v]) => [
        k,
        {
          note: text(v?.note, 400),
          minutes: whole(v?.minutes, 0, 1440),
          lines: list(v?.lines, 12, l => [ICONS.includes(l?.[0]) ? l[0] : 'star', text(l?.[1], 90)]).filter(l => l[1]),
          /* for the newspaper of the month: minutes with them, easter eggs and scenes you saw, and new clothes */
          ...(v?.together > 0 && { together: whole(v.together, 0, 1440) }),
          ...(v?.eggs > 0 && { eggs: whole(v.eggs, 0, 9999) }),
          ...(v?.scenes > 0 && { scenes: whole(v.scenes, 0, 9999) }),
          ...(Array.isArray(v?.wear) &&
            v.wear.length && { wear: list(v.wear, 40, l => [text(l?.[0], 60), text(l?.[1], 60)]).filter(l => l[0] && l[1]) }),
          /* on the first day of a month: the picture you put on its front page, and that you have seen it */
          ...(ID.test(v?.lead) && { lead: v.lead }),
          ...(v?.read === true && { read: true }),
        },
      ])
      .filter(([, v]) => v.minutes || Object.values(v).some(x => x?.length || x === true || x > 0)),
  );

/* the list of a book as it was read, whatever that was */
export const cleanList = raw => unique(list(raw, Infinity, cleanMoment).filter(Boolean));
export const unique = l => [...new Map(l.map(m => [m.id, m])).values()].slice(-MOST);
/* what you chose for it, or that you have seen it */
export const changed = (m, x) =>
  cleanMoment({
    ...m,
    ...Object.fromEntries(CHANGES.filter(k => x[k] !== undefined && (x[k] !== '' || k === 'wears')).map(k => [k, x[k]])),
  });
export const withDay = (days, day, value) => cleanDays({ ...days, [day]: { ...days[day], ...value } });
/* nobody has said yes to it for a week */
export const over = (m, now) => m.waits && !m.first && now - m.at > WEEK;
