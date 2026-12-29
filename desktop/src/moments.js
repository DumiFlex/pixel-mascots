/* The last few seconds, so that a moment can still be kept when it is over. What is remembered is who played which picture where,
   never the screen: a picture is only drawn once you ask for one. */
import { onCanvas, waterOn } from '../../player/index.js';
import { looks } from './boxes.js';
import { Tape } from './tape.js';

export const EVERY = 100, // ms between two of them
  BACK = 10000, // ms: so far back you can go
  LONG = 120000; // and so far when a scene or an easter egg took longer than that

/* what goes in front of what, as in player/style.css */
const DEEP = [
  ['pxm-back', 0],
  ['pxm-behind', 1],
  ['pxm-front', 5],
  ['pxm-top', 3],
  ['pxm-among', 2],
  ['pxm-pet', 2],
];
const deep = e => DEEP.find(([c]) => e.classList.contains(c))?.[1] ?? 4;

/* `translateY(-100%)` in pixels: outside of the page nobody knows what a percentage is of */
export const inPixels = (t, wide, tall) =>
  t.replace(/translate([XY]?)\(([^)]*)\)/g, (_, way, l) => {
    const px = l
      .split(',')
      .map((v, i) => (v.trim().endsWith('%') ? `${(parseFloat(v) / 100) * (way === 'Y' || i ? tall : wide)}px` : v));
    return `translate${way}(${px.join(',')})`;
  });

/* where something is, in pixels of the drawing: its transform, around the point it turns about. Whatever stands upright lies
   on whole pixels, so nothing gets wider or thinner than it was drawn */
function place(style, wide, tall, u, k) {
  const m = new DOMMatrix(style.transform === 'none' ? '' : inPixels(style.transform, wide, tall)),
    [ox, oy] = (style.transformOrigin || '0 0')
      .split(' ')
      .map((v, i) => (v.endsWith('%') ? (parseFloat(v) / 100) * [wide, tall][i] : parseFloat(v) || 0)),
    e = (m.e + ox - m.a * ox - m.c * oy) / u,
    f = (m.f + oy - m.b * ox - m.d * oy) / u,
    even = !m.b && !m.c;
  return [(m.a * k) / u, (m.b * k) / u, (m.c * k) / u, (m.d * k) / u, even ? Math.round(e) : e, even ? Math.round(f) : f];
}
/* the part of it that shows, from `inset(top right bottom left)`, in pixels of the drawing */
function shows(clip, w, h, k) {
  const l = /^inset\(([^)]*)\)/
    .exec(clip || '')?.[1]
    .split(' ')
    .map(v => parseFloat(v) / k || 0);
  if (!l) return null;
  const [t, r = t, b = t, a = r] = l;
  return [Math.max(0, a), Math.max(0, t), Math.min(w, w - r), Math.min(h, h - b)];
}

/* What they are in the middle of: easter eggs first, then what several do together. On two screens it can be more than one */
const keyOf = s => (s.key ? { key: s.key.who.map(p => p.id), ...(s.key.best && { best: true }) } : {});
export function goings(w) {
  const open = w.pets.filter(p => p.scene?.open),
    /* whoever walked into an easter egg belongs to it, but not whoever only watches */
    joins = s => (s.guests || []).filter(g => g.here && !s.crowd?.has(g.pet)).map(g => g.pet.id);
  return [
    ...open
      .filter(p => p.scene.secret)
      .map(p => ({ kind: 'egg', id: p.scene.secret.id, by: p.id, run: p.scene, ...keyOf(p.scene), with: joins(p.scene) })),
    ...open
      .filter(p => !p.scene.secret && p.scene.name)
      .map(p => ({
        kind: 'group',
        id: p.scene.name,
        by: p.id,
        run: p.scene,
        ...keyOf(p.scene),
        with: w.pets.filter(q => q !== p && q.part === p.scene).map(q => q.id),
      })),
  ];
}
/* the first of them, or null */
export const going = w => goings(w)[0] || null;
/* the pictures of one of them, as if nothing else had been going on */
export const shotsOf = (list, run) =>
  list.flatMap(m => {
    if (m.on?.run === run) return [m];
    const on = m.also?.find(o => o.run === run);
    return on ? [{ ...m, on, said: on.said }] : [];
  });
/* where in its animation a mascot is: taking something out or putting it away is no moment to keep */
export function middle(pack, id, f, cycles = 1) {
  const a = pack.intro(id),
    b = pack.total(id, cycles) - pack.outro(id);
  return f >= a && f < b;
}

/* The ground under somebody. In the air it belongs to no place, so what counts is what it would come down on: the window the
   others stand on, and not the taskbar far below it */
export function under(w, pet) {
  const s = pet.on && w.surface(pet.on);
  if (s) return s.y;
  const l = w.surfaces().filter(q => !q.hang && pet.x >= q.x0 && pet.x <= q.x1 && q.y >= pet.y - 2);
  return l.length ? Math.min(...l.map(q => q.y)) : pet.y;
}

/* Something the page draws by itself, and whatever lies in it: lights, ice, a race track. to: where the thing it lies in is */
function boxed(e, g, to, u, more, within) {
  const wide = parseFloat(g.width),
    tall = parseFloat(g.height),
    fade = Number(g.opacity) * more.fade;
  if (!(wide > 0) || !(tall > 0) || fade < 0.02) return [];
  const own = new DOMMatrix(place(g, wide, tall, u, u)),
    at = to ? to.multiply(new DOMMatrix([1, 0, 0, 1, e.offsetLeft / u, e.offsetTop / u])).multiply(own) : own,
    m = [at.a, at.b, at.c, at.d, at.e, at.f],
    look = looks(g, u),
    size = { wide: wide / u, tall: tall / u },
    /* what it hides of the things in it */
    room = g.overflow === 'hidden' ? [m[4], m[5], m[4] + size.wide, m[5] + size.tall] : within,
    text = !e.children.length && e.textContent;
  return [
    ...(look ? [{ ...more, look, ...size, m, fade, ...(within && { within }) }] : []),
    ...(text ? [{ z: more.z, text, mid: true, colour: g.color, size: parseFloat(g.fontSize) / u, ...size, m, fade }] : []),
    ...[...e.children].flatMap(c => boxed(c, getComputedStyle(c), at, u, { ...more, fade }, room)),
  ];
}

/* everything on the layer as it is now */
export function look(w, now) {
  const u = w.unit,
    [on = null, ...also] = goings(w),
    pets = new Map(w.pets.map(p => [p.root, p])),
    parts = [],
    crew = [],
    /* what a scene says has to be in its picture */
    keys = new Map(goings(w).flatMap(o => (o.run.key?.things || []).map(e => [e, o.run]))),
    /* whoever takes a picture brings things that don't belong in it, see player/snap.js */
    out = new Set(w.pets.flatMap(p => (p.scene?.unseen ? [...p.scene.parts] : [])));
  let said = '',
    dark = 0; // how dark it is behind them
  for (const e of w.layer.children) {
    const pet = pets.get(e);
    if (pet) {
      const { player: q, pack } = pet,
        s = pet.canvas.style;
      if (pet.gone || e.style.visibility === 'hidden' || !q.shown) continue;
      const [id, f, o] = q.shown,
        k = pet.cell,
        { from: _, mix: __, ...plain } = o; // the pose itself, not halfway from the last one to it
      if (id === 'selfie') plain.bare = true; // nobody sees the phone in its own picture
      parts.push({
        z: 2 + (pet.row || 0),
        pack,
        shown: [id, f, plain],
        m: place(s, pack.W * k, pack.H * k, u, k),
        clip: shows(s.clipPath, pack.W, pack.H, k),
        pet: pet.id,
        wears: [String(pet.wears), pet.colour ?? null],
      });
      const whole =
        !pet.side && !pet.sink && !pet.leaving && !pet.held && pet.x - pet.half >= 0 && pet.x + pet.half <= w.layer.clientWidth;
      crew.push({
        id: pet.id,
        x: pet.x / u,
        y: pet.y / u,
        floor: under(w, pet) / u,
        half: pet.half / u,
        high: pet.high / u,
        anim: id,
        f,
        wear: String(pet.wears),
        whole,
        good: whole && middle(pack, id, f, o.cycles),
        calm: !pet.busy && !pet.air,
      });
      continue;
    }
    if (e.classList.contains('pxm-say')) continue;
    if (e.classList.contains('pxm-shade')) {
      dark = Math.max(dark, Math.round(Number(getComputedStyle(e).opacity) * 100) / 100);
      continue;
    }
    if (on && e.classList.contains('pxm-parcel')) continue; // the snail only passes by
    if (out.has(e) || e.classList.contains('pxm-snap')) continue;
    const c = e.tagName === 'CANVAS' ? e : e.querySelector('canvas'),
      s = e.style,
      fade = s.opacity === '' ? 1 : Number(s.opacity);
    if (c) {
      const water = waterOn(c);
      if (water) {
        /* Every screen has water of its own, from one end to the other, and it looks the same everywhere: a piece of it around
           whoever it is about */
        const about = w.pets.find(p => p.id === on?.by)?.x ?? 0,
          [x0, y0, wide] = [s.left, s.top, s.width].map(parseFloat);
        if (about < x0 || about > x0 + wide) continue;
        const m = place(c.style, 0, 0, u, u);
        m[4] += x0 / u;
        m[5] += y0 / u;
        m[4] += Math.max(0, Math.round((about / u - m[4] - water.w / 2) / water.long)) * water.long;
        parts.push({ z: deep(e), w: water.w, h: water.h, px: water.px, m, clip: null, fade: 1 });
        continue;
      }
      const d = onCanvas(c),
        k = d && parseFloat(c.style.width || s.width) / d.w;
      if (!d || !(k > 0) || !fade) continue;
      const m = place({ transform: s.transform, transformOrigin: s.transformOrigin }, d.w * k, d.h * k, u, k);
      parts.push({
        z: deep(e),
        w: d.w,
        h: d.h,
        px: d.px,
        m,
        clip: shows(s.clipPath, d.w, d.h, k),
        fade,
        ...(keys.has(e) && { key: keys.get(e) }),
      });
      continue;
    }
    /* sparks, confetti, ropes and words. What moves by itself isn't where its style says */
    const g = getComputedStyle(e),
      wide = parseFloat(g.width),
      tall = parseFloat(g.height),
      text = e.classList.contains('pxm-shout') && e.textContent;
    if (!(wide > 0) || !(tall > 0) || Number(g.opacity) < 0.02) continue;
    if (text)
      parts.push({
        z: 4,
        text,
        colour: g.color,
        size: parseFloat(g.fontSize) / u,
        m: place(g, wide, tall, u, u),
        wide: wide / u,
        tall: tall / u,
        fade: Number(g.opacity),
      });
    else {
      const l = boxed(e, g, null, u, { z: deep(e), fade: 1, ...(keys.has(e) && { key: keys.get(e) }) });
      /* most of them are only a spot of one colour */
      for (const { look, ...p } of l)
        parts.push(
          look && Object.keys(look).join() === 'colour'
            ? { ...p, colour: look.colour, wide: Math.max(1, Math.round(p.wide)), tall: Math.max(1, Math.round(p.tall)) }
            : { ...p, ...(look && { look }) },
        );
    }
  }
  /* what is said in it. Never what somebody only passes on to you: that may be private */
  const says = p => (p?.bubble && !p.bubble.own && !p.asking && p.bubble.tagName === 'DIV' ? p.bubble.textContent : '');
  if (on) for (const p of [on.run.pet, ...(also.length ? [] : w.pets)]) said ||= says(p);
  for (const o of also) o.said = says(o.run.pet);
  parts.sort((a, b) => a.z - b.z);
  return { t: now, on, ...(also.length && { also }), parts, crew, said, ...(dark && { dark }) };
}

/* The last seconds. While something special goes on, all of it stays, from its beginning */
export class Moments {
  constructor(world) {
    this.world = world; // world() gives the one there is now
    this.list = [];
    this.tape = new Tape(); // and what it sounded like
  }
  start() {
    this.timer ||= setInterval(() => this.step(), EVERY);
  }
  step(now = performance.now()) {
    const w = this.world();
    if (!w || w.empty) {
      this.list = [];
      return;
    }
    this.tape.attach(w, () => w.pets.some(p => p.scene?.open));
    const last = this.list.at(-1),
      busy = w.pets.some(p => p.scene || p.busy);
    /* while they only stand about, one now and then is enough */
    if (last && !busy && !last.busy && now - last.t < EVERY * 4) return;
    this.list.push({ ...look(w, now), busy });
    const runs = x => [x.on, ...(x.also || [])].flatMap(o => o?.run || []),
      here = runs(this.list.at(-1)),
      late = here.length ? here : runs(this.list.findLast(x => x.on && now - x.t < BACK) || {}),
      first = this.list.find(x => runs(x).some(r => late.includes(r)))?.t ?? Infinity;
    this.list = this.list.filter(
      x => now - x.t < BACK || (x.t >= first && (now - x.t < LONG || (x.on?.key && late.includes(x.on.run)))),
    );
  }
}
