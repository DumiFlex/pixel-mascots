/* Built by tools/build.mjs from desktop/main/journal.js. Change that, not this file. */

// desktop/main/journal.js
import fs2 from "node:fs";
import path2 from "node:path";

// desktop/main/files.js
import fs from "node:fs";
import path from "node:path";

// desktop/main/tools.js
var SILENT = 30 * 6e4;
var GONE = 12 * 36e5;
var OVER = 2 * 36e5;

// desktop/main/files.js
function files(dir) {
  const at2 = (name) => path.join(dir, `${name}.json`);
  fs.mkdirSync(dir, { recursive: true });
  return {
    read(name) {
      for (const f of [at2(name), `${at2(name)}.old`])
        try {
          return JSON.parse(fs.readFileSync(f, "utf8"));
        } catch {
        }
      return null;
    },
    write(name, value) {
      const f = at2(name), next = `${f}.new`;
      fs.writeFileSync(next, JSON.stringify(value));
      if (fs.existsSync(f)) fs.renameSync(f, `${f}.old`);
      fs.renameSync(next, f);
    }
  };
}

// desktop/main/moment.js
var MOST = 1e3;
var FRAMES = 240;
var WEEK = 7 * 864e5;
var LARGE = 4e5;
var ID = /^[0-9a-f]{12}$/;
var DAY = /^\d{4}-\d\d-\d\d$/;
var PNG = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
var KINDS = ["everyday", "season", "together", "egg"];
var AS = ["card", "photo", "postcard"];
var PLACE = /^(room:)?[a-z]{2,20}$/;
var CHANGES = ["as", "back", "fresh", "diary", "waits", "pic", "name", "clothes", "box", "wears", "was"];
var WEAR = /^[\w:+-]{1,200}$/;
var ICONS = ["egg", "heart", "time", "star"];
var text = (x, most = 80) => typeof x === "string" ? x.slice(0, most) : "";
var whole = (x, from, to) => Number.isFinite(x) ? Math.min(to, Math.max(from, Math.round(x))) : from;
var list = (l, most, one) => Array.isArray(l) ? l.slice(0, most).map(one) : [];
var share = (x) => Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0;
var boxed = (l) => Array.isArray(l) && l.length === 4 && l.map((x) => whole(x, 0, 300));
var cleanClothes = (raw) => Object.fromEntries(
  Object.entries(raw && typeof raw === "object" ? raw : {}).filter(([k, v]) => k.length <= 60 && k !== "__proto__" && typeof v === "string" && WEAR.test(v)).slice(0, 20)
);
function cleanMoment(raw) {
  if (!raw || typeof raw !== "object" || !ID.test(raw.id) || !KINDS.includes(raw.kind) || !Number.isFinite(raw.at)) return null;
  if (!Number.isFinite(new Date(raw.at).getTime()) || !Array.isArray(raw.box) || raw.box.length !== 4) return null;
  const who = list(raw.who, 20, (x) => text(x, 60)).filter(Boolean);
  if (!who.length) return null;
  const clothes = cleanClothes(raw.clothes), was = boxed(raw.was?.box);
  return {
    id: raw.id,
    at: raw.at,
    kind: raw.kind,
    of: text(raw.of),
    by: text(raw.by, 60) || who[0],
    who,
    name: text(raw.name) || "…",
    names: list(raw.names, 20, (x) => text(x, 40)),
    wears: text(raw.wears, 120),
    said: text(raw.said, 160),
    nr: Array.isArray(raw.nr) ? [whole(raw.nr[0], 0, 999), whole(raw.nr[1], 0, 999)] : null,
    box: boxed(raw.box),
    ground: whole(raw.ground, 0, 400),
    as: AS.includes(raw.as) ? raw.as : "card",
    ...typeof raw.back === "string" && PLACE.test(raw.back) && { back: raw.back },
    // the background it has
    fresh: raw.fresh === true,
    // its card hasn't been seen yet
    ...raw.diary === true && { diary: true },
    // nor has it on the page of its day
    ...raw.first === true && { first: true },
    // of an easter egg nobody had seen before: that one waits as long as it takes
    ...raw.waits === true && { waits: true },
    // one of them took it, and you haven't said whether you want it
    ...raw.taker && { taker: text(raw.taker, 60) },
    // who that was
    ...Object.keys(clothes).length && was && { clothes, was: { box: was, wears: text(raw.was.wears, 120) } },
    // and how it was before
    ...Number.isFinite(raw.pic) && { pic: whole(raw.pic, 0, FRAMES - 1) }
    // the picture you chose instead of the usual one
  };
}
function cleanFilm(raw) {
  const cuts = list(raw?.cuts, FRAMES, (x) => x);
  if (!cuts.length || !cuts.every((x) => typeof x === "string" && x.length < LARGE && PNG.test(x))) return null;
  const poses = cleanPoses(raw.poses, cuts.length);
  return {
    cuts,
    ms: cuts.map((_, i) => whole(raw.ms?.[i], 20, 2e3)),
    still: whole(raw.still, 0, cuts.length - 1),
    ...Array.isArray(raw.dark) && { dark: cuts.map((_, i) => share(raw.dark[i])) },
    // how dark it was behind them
    ...poses && { poses }
  };
}
var PARTS = 400;
var THINGS = 3e3;
var HEAVY = 12e6;
var at = (l, n) => Array.isArray(l) && l.length === n && l.every(Number.isFinite);
var size = (x) => Number.isFinite(x) ? Math.min(4e3, Math.max(0, x)) : 1;
var short = (x, deep = 0) => Number.isFinite(x) || typeof x === "boolean" || typeof x === "string" && x.length <= 80 || deep < 4 && !!x && typeof x === "object" && Object.keys(x).length <= 40 && Object.values(x).every((v) => short(v, deep + 1));
var cleanLook = (l) => {
  if (!l || typeof l !== "object" || !short(l)) return null;
  const all = (x, most = 40) => Array.isArray(x) && x.length > 0 && x.length <= most && x.every(Array.isArray);
  if (l.shade && (!all(l.shade.stops) || !["linear", "radial", "conic"].includes(l.shade.kind))) return null;
  if (l.shade?.head !== void 0 && typeof l.shade.head !== "string") return null;
  if (l.cut && !all(l.cut) || l.edge && !Array.isArray(l.edge)) return null;
  if (l.shadows && !(Array.isArray(l.shadows) && l.shadows.every((s) => Array.isArray(s?.at)))) return null;
  return Object.fromEntries(
    ["colour", "shade", "cut", "round", "edge", "shadows", "light"].filter((k) => k in l).map((k) => [k, l[k]])
  );
};
function part(p, things) {
  if (!p || typeof p !== "object" || !at(p.m, 6)) return null;
  const where = {
    m: p.m,
    ...at(p.clip, 4) && { clip: p.clip },
    ...at(p.within, 4) && { within: p.within },
    ...Number.isFinite(p.fade) && { fade: Math.min(1, Math.max(0, p.fade)) }
  };
  if (typeof p.pet === "string") {
    const [id, f, o] = Array.isArray(p.shown) ? p.shown : [];
    if (typeof id !== "string" || !Number.isFinite(f) || !o || typeof o !== "object" || Array.isArray(o)) return null;
    return {
      pet: text(p.pet, 60),
      shown: [id, f, o],
      wears: list(p.wears, 2, (x) => typeof x === "string" ? text(x, 200) : null),
      ...where
    };
  }
  if (Number.isInteger(p.thing)) return p.thing >= 0 && p.thing < things ? { thing: p.thing, ...where } : null;
  if (p.look) {
    const look = cleanLook(p.look);
    return look && { look, wide: size(p.wide), tall: size(p.tall), ...where };
  }
  if (typeof p.colour !== "string") return null;
  const colour = text(p.colour, 60);
  if (typeof p.text === "string")
    return {
      text: text(p.text),
      colour,
      size: Number.isFinite(p.size) ? Math.min(200, Math.max(1, p.size)) : 9,
      ...at(p.mid, 2) && { mid: p.mid },
      ...where
    };
  return { colour, wide: whole(p.wide, 1, 600), tall: whole(p.tall, 1, 600), ...where };
}
function cleanPoses(raw, n) {
  if (!raw || !Array.isArray(raw.things) || !Array.isArray(raw.frames) || raw.frames.length !== n) return null;
  const { things } = raw;
  if (things.length > THINGS || !things.every((x) => typeof x === "string" && x.length < LARGE && PNG.test(x))) return null;
  const frames = raw.frames.map((l) => Array.isArray(l) && l.length <= PARTS ? l.map((p) => part(p, things.length)) : [null]);
  if (frames.some((l) => l.includes(null))) return null;
  const poses = { things, frames };
  return JSON.stringify(poses).length < HEAVY ? poses : null;
}
var cleanDays = (raw) => Object.fromEntries(
  Object.entries(raw && typeof raw === "object" ? raw : {}).filter(([k]) => DAY.test(k)).slice(-4e3).map(([k, v]) => [
    k,
    {
      note: text(v?.note, 400),
      minutes: whole(v?.minutes, 0, 1440),
      lines: list(v?.lines, 12, (l) => [ICONS.includes(l?.[0]) ? l[0] : "star", text(l?.[1], 90)]).filter((l) => l[1])
    }
  ]).filter(([, v]) => v.note || v.minutes || v.lines.length)
);
var cleanList = (raw) => unique(list(raw, Infinity, cleanMoment).filter(Boolean));
var unique = (l) => [...new Map(l.map((m) => [m.id, m])).values()].slice(-MOST);
var changed = (m, x) => cleanMoment({
  ...m,
  ...Object.fromEntries(CHANGES.filter((k) => x[k] !== void 0 && (x[k] !== "" || k === "wears")).map((k) => [k, x[k]]))
});
var withDay = (days, day, value) => cleanDays({ ...days, [day]: { ...days[day], ...value } });
var over = (m, now) => m.waits && !m.first && now - m.at > WEEK;

// desktop/main/journal.js
function journal(dir, now = Date.now()) {
  const own = files(dir), film = files(path2.join(dir, "moments"));
  let moments = cleanList(own.read("moments")), days = cleanDays(own.read("days"));
  const list0 = path2.join(dir, "moments.json"), stamp = () => {
    const s = fs2.statSync(list0, { throwIfNoEntry: false });
    return s ? `${s.mtimeMs} ${s.size} ${s.ino}` : "";
  };
  let seen = stamp();
  const write = () => {
    own.write("moments", moments);
    seen = stamp();
  }, fresh = () => {
    if (seen === stamp()) return;
    seen = stamp();
    moments = cleanList(own.read("moments"));
  };
  const drop = (id) => {
    for (const end of [".json", ".json.old"]) fs2.rmSync(path2.join(dir, "moments", id + end), { force: true });
  };
  const old = moments.filter((m) => over(m, now));
  if (old.length) {
    moments = moments.filter((m) => !old.includes(m));
    write();
    for (const m of old) drop(m.id);
  }
  return {
    all() {
      fresh();
      days = cleanDays(own.read("days"));
      return { moments, days };
    },
    film: (id) => ID.test(id) ? cleanFilm(film.read(id)) : null,
    /* false when it can't be kept: there is no room, or something is wrong with it */
    add(raw) {
      const m = cleanMoment(raw), f = cleanFilm(raw);
      fresh();
      if (!m || !f || moments.length >= MOST || moments.some((x) => x.id === m.id)) return false;
      film.write(m.id, f);
      moments = [...moments, m];
      write();
      return true;
    },
    /* what you chose for it, or that you have seen it */
    change(id, x) {
      fresh();
      moments = moments.map((m) => m.id === id ? changed(m, x) : m);
      write();
    },
    remove(id) {
      fresh();
      if (!moments.some((m) => m.id === id)) return;
      moments = moments.filter((m) => m.id !== id);
      write();
      drop(id);
    },
    day(day, value) {
      if (!DAY.test(day)) return;
      days = withDay(cleanDays(own.read("days")), day, value);
      own.write("days", days);
    },
    /* everything, for the backup, and everything from one */
    pack: () => ({ moments: moments.map((m) => ({ ...m, ...cleanFilm(film.read(m.id)) })).filter((m) => m.cuts), days }),
    unpack(raw) {
      const l = unique(
        (Array.isArray(raw?.moments) ? raw.moments.slice(0, MOST) : []).filter((x) => cleanMoment(x) && cleanFilm(x))
      ), old2 = moments;
      for (const m of l) film.write(m.id, cleanFilm(m));
      moments = l.map(cleanMoment);
      days = cleanDays(raw?.days);
      write();
      own.write("days", days);
      for (const m of old2) if (!moments.some((x) => x.id === m.id)) drop(m.id);
    }
  };
}
export {
  cleanMoment,
  journal
};
