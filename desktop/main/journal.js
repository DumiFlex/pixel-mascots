/* The book: every moment that was kept, one file each, and a list of them. Whatever comes from the page or out of a backup is
   looked at first, so a broken file never stops the app. No Electron in here. */
import fs from 'node:fs';
import path from 'node:path';
import { files } from './files.js';

export const MOST = 1000, // moments in the book
  FRAMES = 160,
  WEEK = 7 * 864e5, // ms a picture nobody has said yes to stays
  LARGE = 400000; // letters of one picture
const ID = /^[0-9a-f]{12}$/,
  DAY = /^\d{4}-\d\d-\d\d$/,
  PNG = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/,
  KINDS = ['everyday', 'season', 'together', 'egg'],
  AS = ['card', 'photo', 'postcard'],
  PLACE = /^(room:)?[a-z]{2,20}$/,
  CHANGES = ['as', 'back', 'fresh', 'waits', 'pic', 'name'],
  ICONS = ['egg', 'heart', 'time', 'star'];
const text = (x, most = 80) => (typeof x === 'string' ? x.slice(0, most) : ''),
  whole = (x, from, to) => (Number.isFinite(x) ? Math.min(to, Math.max(from, Math.round(x))) : from),
  list = (l, most, one) => (Array.isArray(l) ? l.slice(0, most).map(one) : []);

/* what is written about a moment, or null when it can't be one */
export function cleanMoment(raw) {
  if (!raw || typeof raw !== 'object' || !ID.test(raw.id) || !KINDS.includes(raw.kind) || !Number.isFinite(raw.at)) return null;
  if (!Number.isFinite(new Date(raw.at).getTime()) || !Array.isArray(raw.box) || raw.box.length !== 4) return null;
  const who = list(raw.who, 20, x => text(x, 60)).filter(Boolean);
  if (!who.length) return null;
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
    box: raw.box.map(x => whole(x, 0, 264)),
    ground: whole(raw.ground, 0, 400),
    as: AS.includes(raw.as) ? raw.as : 'card',
    ...(typeof raw.back === 'string' && PLACE.test(raw.back) && { back: raw.back }), // the background it has
    fresh: raw.fresh === true,
    ...(raw.waits === true && { waits: true }), // one of them took it, and you haven't said whether you want it
    ...(raw.taker && { taker: text(raw.taker, 60) }), // who that was
    ...(Number.isFinite(raw.pic) && { pic: whole(raw.pic, 0, FRAMES - 1) }), // the picture you chose instead of the usual one
  };
}
/* and its pictures */
export function cleanFilm(raw) {
  const cuts = list(raw?.cuts, FRAMES, x => x);
  if (!cuts.length || !cuts.every(x => typeof x === 'string' && x.length < LARGE && PNG.test(x))) return null;
  return { cuts, ms: cuts.map((_, i) => whole(raw.ms?.[i], 20, 2000)), still: whole(raw.still, 0, cuts.length - 1) };
}
const cleanDays = raw =>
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
        },
      ])
      .filter(([, v]) => v.note || v.minutes || v.lines.length),
  );

export function journal(dir, now = Date.now()) {
  const own = files(dir),
    film = files(path.join(dir, 'moments')),
    unique = l => [...new Map(l.map(m => [m.id, m])).values()].slice(-MOST);
  let moments = unique(list(own.read('moments'), Infinity, cleanMoment).filter(Boolean)),
    days = cleanDays(own.read('days'));
  const write = () => own.write('moments', moments);
  const drop = id => {
    for (const end of ['.json', '.json.old']) fs.rmSync(path.join(dir, 'moments', id + end), { force: true });
  };
  const old = moments.filter(m => m.waits && now - m.at > WEEK);
  if (old.length) {
    moments = moments.filter(m => !old.includes(m));
    write();
    for (const m of old) drop(m.id);
  }
  return {
    all: () => ({ moments, days }),
    film: id => (ID.test(id) ? cleanFilm(film.read(id)) : null),
    /* false when it can't be kept: there is no room, or something is wrong with it */
    add(raw) {
      const m = cleanMoment(raw),
        f = cleanFilm(raw);
      if (!m || !f || moments.length >= MOST || moments.some(x => x.id === m.id)) return false;
      film.write(m.id, f); // the pictures first: a moment in the list always has some
      moments = [...moments, m];
      write();
      return true;
    },
    /* what you chose for it, or that you have seen it */
    change(id, x) {
      const mine = Object.fromEntries(CHANGES.filter(k => x[k] !== undefined && x[k] !== '').map(k => [k, x[k]]));
      moments = moments.map(m => (m.id === id ? cleanMoment({ ...m, ...mine }) : m));
      write();
    },
    remove(id) {
      if (!moments.some(m => m.id === id)) return;
      moments = moments.filter(m => m.id !== id);
      write();
      drop(id);
    },
    day(day, value) {
      if (!DAY.test(day)) return;
      days = cleanDays({ ...days, [day]: { ...days[day], ...value } });
      own.write('days', days);
    },
    /* everything, for the backup, and everything from one */
    pack: () => ({ moments: moments.map(m => ({ ...m, ...cleanFilm(film.read(m.id)) })).filter(m => m.cuts), days }),
    unpack(raw) {
      const l = unique(list(raw?.moments, MOST, x => x).filter(x => cleanMoment(x) && cleanFilm(x))),
        old = moments;
      for (const m of l) film.write(m.id, cleanFilm(m));
      moments = l.map(cleanMoment);
      days = cleanDays(raw?.days);
      write();
      own.write('days', days);
      for (const m of old) if (!moments.some(x => x.id === m.id)) drop(m.id);
    },
  };
}
