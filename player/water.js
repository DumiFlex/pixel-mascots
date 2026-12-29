/* Water that rises over the page and goes down again. Whoever stands lower than its surface swims up, whatever they were
   doing, and stands where they stood when it is gone. `swim` in a pack: { id, deep } is the drawing it swims in and how many
   drawn pixels of it stay under the surface, { id, sinks: true } is for one who stays at the bottom, `after` what that one
   does when it is dry again, `say` what it says about it. */
import { crisp, ease, el, lerp, now } from './util.js';
import { clamp } from './rules.js';

const RISE = 150, // how fast they come up, in drawn pixels a second
  LONG = 48, // one wave, in drawn pixels
  /* the surface: foam, then lighter water; two of these slide past each other */
  hump = (x, high) =>
    Math.round(high * (0.5 + 0.5 * Math.sin((x / LONG) * 2 * Math.PI) * 0.7 + 0.15 * Math.sin((x / LONG) * 6 * Math.PI))),
  /* from the top down; each colour frays into the next one */
  DEPTHS = ['#7cc4ee6e', '#5aa6e472', '#3f86d478', '#2f6bbe80', '#25549f88'];

/* the water on one of its two canvases, a few waves of it, for whoever wants to draw it somewhere else: { w, h, px, long } */
const HEX = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0')),
  PIECE = LONG * 10,
  seen = new WeakMap();
export const waterOn = c => {
  const is = seen.get(c);
  if (is === null) {
    const w = Math.min(PIECE, c.width),
      d = c.getContext('2d').getImageData(0, 0, w, c.height).data,
      px = Array.from(
        { length: w * c.height },
        (_, i) => d[i * 4 + 3] && '#' + [0, 1, 2, 3].map(k => HEX[d[i * 4 + k]]).join(''),
      );
    seen.set(c, { w, h: c.height, px, long: LONG });
  }
  return seen.get(c);
};

export class Water {
  constructor(world, star) {
    Object.assign(this, { world, star, swims: new Map(), up: 0, open: true, t: 0, way: null, parts: [] });
    this.bits = new Set();
    this.draw();
  }
  /* What it stands in: all of the page, or the floor of each screen, which need not be as low as the next one's */
  basins() {
    const w = this.world,
      { clientWidth: x1, clientHeight: y } = w.layer;
    return (w.screens?.()?.length && w.surfaces().filter(s => s.place === 'floor')) || [{ x0: 0, x1, y }];
  }
  /* the one below this point, or the nearest */
  basin(x, y) {
    const off = b => Math.max(b.x0 - x, x - b.x1, 0) * 1e4 + (b.y < y - 4 ? 1e3 : 0) + Math.abs(b.y - y);
    return this.pools.reduce((a, b) => (off(b) < off(a) ? b : a));
  }
  /* where its surface is there, from the top of the page */
  line(x, y) {
    return this.basin(x, y).y - this.up;
  }
  /* how high it comes: over the head of the biggest one, and never more than a good quarter of the page */
  get deep() {
    const w = this.world,
      u = w.unit,
      high = Math.min(...(w.screens?.() || []).map(s => s.y1 - s.y0), w.layer.clientHeight);
    return clamp(high * 0.28, 24 * u, 74 * u);
  }
  draw() {
    const u = this.world.unit,
      deep = this.deep;
    this.pools = this.basins();
    this.size = this.key();
    for (const { box } of this.parts) box.remove();
    this.parts = this.pools.flatMap(b => {
      const high = deep + 12 * u, // with the waves on top of it
        wide = b.x1 - b.x0;
      return [0, 1].map(front => {
        const box = el('div', `pxm-extra ${front ? 'pxm-front' : 'pxm-back'}`, this.world.layer);
        box.style.cssText = `left:${b.x0}px;top:${b.y - high}px;width:${wide}px;height:${high}px;overflow:hidden`;
        const c = el('canvas', '', box);
        this.waves(c, front, Math.ceil(wide / u) + LONG * 2, Math.ceil(deep / u) + 10, u);
        return { box, c, front, high };
      });
    });
  }
  key() {
    return [this.world.unit, this.deep, ...this.basins().flatMap(b => [b.x0, b.x1, b.y])].map(Math.round).join();
  }
  waves(c, front, w, h, u) {
    c.width = w;
    c.height = front ? h : 8;
    seen.set(c, null); // nobody has asked for it yet
    c.style.cssText = `position:absolute;left:0;top:0;width:${w * u}px`;
    const g = c.getContext('2d'),
      dot = (x, y, color, a = 1, b = 1) => {
        g.fillStyle = color;
        g.fillRect(x, y, a, b);
      };
    for (let x = 0; x < w; x++) {
      const y = 5 - hump(front ? x : x + LONG / 2, front ? 4 : 5);
      if (!front) {
        dot(x, y, '#c9ecfb99');
        dot(x, y + 1, '#6fb3e688', 1, 7 - y);
        continue;
      }
      dot(x, y, '#e9f9ffee');
      dot(x, y + 1, '#a5dcf6b0');
      for (let q = y + 2; q < h; q++) {
        const at = ((q - y) / (h - 8)) * DEPTHS.length,
          fray = [0, 0.5, 0.75, 0.25][(x % 2) + 2 * (q % 2)];
        dot(x, q, DEPTHS[clamp(Math.floor(at + (fray - 0.4) * 0.45), 0, DEPTHS.length - 1)]);
      }
      /* a glint here and there, always in the same places of a wave */
      if ([9, 10, 11, 30, 31].includes(x % LONG)) dot(x, y + 5 + (x % LONG > 20 ? 4 : 0), '#d6f3ff66');
    }
  }
  /* so far up from the bottom, in pixels */
  to(up, ms) {
    return new Promise(ok => {
      this.way?.ok();
      this.way = { from: this.up, to: up, t0: now(), ms: this.world.still ? 1 : ms, ok };
    });
  }
  rise(ms = 2800) {
    return this.to(this.deep, ms);
  }
  async drain(ms = 2400) {
    this.ebbs = true;
    await this.to(-8 * this.world.unit, ms);
    this.end();
  }
  end() {
    if (!this.open) return;
    this.open = false;
    this.way?.ok();
    for (const e of [...this.parts.map(q => q.box), ...this.bits]) e.remove();
    if (this.world.water === this) this.world.water = null;
    for (const p of [...this.swims.keys()]) this.dry(p);
  }
  has(p) {
    return this.swims.has(p);
  }
  /* is it the water that holds this one up? */
  holds(p) {
    return this.open && !!this.swims.get(p)?.up;
  }
  how(p) {
    return { id: p.pack.swim?.sinks ? '' : p.pack.moves.walk.id, deep: p.pack.body.h * 0.2, ...p.pack.swim };
  }
  floor(p, at) {
    const w = this.world;
    return w.surface(at.key) || w.surface('floor', p.x);
  }
  /* it gets its feet wet */
  join(p) {
    const how = this.how(p),
      at = { key: p.key, how, up: !how.sinks, bob: Math.random() * 6, way: Math.random() < 0.5 ? -1 : 1, next: 0 };
    this.swims.set(p, at);
    if (p !== this.star) this.swim(p, at, true);
    if (at.up) {
      p.air = true;
      p.on = '';
    }
  }
  swim(p, at, first) {
    p.go(async () => {
      if (first && at.how.say) p.say(at.how.say, null, 3200);
      p.loop(at.how.sinks ? at.how.id || p.pick('quiet') : at.how.id, { shadow: !!at.how.sinks });
      await p.every(() => !this.swims.has(p));
      const after = at.how.after || 'tickle';
      await (p.pack.states[after] ? p.act(after) : p.play(after));
      await p.back();
    }, 'swim');
  }
  /* the ground again */
  dry(p) {
    const at = this.swims.get(p);
    this.swims.delete(p);
    if (at?.up && p.air && !p.held) p.land(this.floor(p, at), p.x);
  }
  step(dt) {
    const w = this.world,
      u = w.unit;
    this.t += dt;
    if (this.size !== this.key()) {
      this.draw();
      if (this.way && !this.ebbs) this.way.to = this.deep;
      else if (!this.way) this.up = this.deep;
    }
    if (this.way) {
      const { from, to, t0, ms, ok } = this.way,
        k = Math.min(1, (now() - t0) / ms);
      this.up = lerp(from, to, ease(k));
      if (k === 1) {
        this.way = null;
        ok();
      }
    }
    if (!this.open) return;
    this.parts.forEach(({ c, front, high }) => {
      const run = ((this.t * (front ? 11 : -7)) % LONG) - LONG;
      c.style.transform = `translate(${crisp((front ? run : run + LONG / 2 - LONG / 2) * u)}px,${crisp(high - this.up - (front ? 5 : 7) * u)}px)`;
    });
    for (const p of [...w.pets]) this.carry(p, dt, u);
    for (const p of this.swims.keys()) if (!w.pets.includes(p)) this.swims.delete(p);
    /* what lies about floats too, and so do the little ones */
    for (const t of w.things.set) {
      const s = !t.by && w.surface(t.surface),
        up = s ? s.y - this.line(t.x, s.y) - 5 * u : 0;
      if (up > 0) {
        t.alt = Math.max(t.alt > 0 && t.alt < 1 ? 1 : t.alt, Math.min(up, t.alt + RISE * u * dt));
        t.v = 0;
      }
    }
    for (const l of w.littles) {
      const s = w.surface(l.surface),
        up = s ? s.y - this.line(l.x, s.y) - 6 * u : 0;
      if (l.leaving || (up <= 0 && !l.wet)) continue;
      l.wet = up > 0;
      l.lift = Math.max(0, Math.min(up + Math.sin(this.t * 3 + l.x) * u, l.lift + RISE * u * dt));
      if (!l.wet) l.lift = 0;
    }
  }
  carry(p, dt, u) {
    const at = this.swims.get(p),
      line = this.line(p.x, p.y);
    if (!at) {
      if (p.held || p.air || p.gone || p.silent || p.sink || p.side || p.roof || !p.on) return;
      const { sinks, deep } = this.how(p);
      if (p.y - line > (sinks ? p.pack.body.h * 0.6 : deep) * p.cell) this.join(p);
      return;
    }
    if (p.held || p.gone || p.side) {
      this.swims.delete(p);
      return;
    }
    const s = this.floor(p, at);
    if (at.how.sinks) {
      if (p.y - line < p.pack.body.h * 0.5 * p.cell) return this.dry(p);
      if (this.t > at.next) {
        at.next = this.t + 0.25 + Math.random() * 0.9;
        this.bubble(p.x + (Math.random() - 0.5) * p.half, p.y - p.pack.body.h * p.cell * 0.55, u);
      }
    } else {
      const bob = Math.sin(this.t * 2.6 + at.bob) * 1.4 * u,
        want = line + at.how.deep * p.cell + bob;
      p.y = p.y > want ? Math.max(want, p.y - RISE * u * dt) : Math.min(want, s.y);
      if (line + at.how.deep * p.cell >= s.y) return this.dry(p);
      if (p.busy === 'swim' && p.player.id === at.how.id) {
        const [a, b] = p.range(s);
        if (p.x <= a + 2 || p.x >= b - 2) at.way = p.x <= a + 2 ? 1 : -1;
        /* nobody swims through anybody else */
        for (const q of this.swims.keys())
          if (q !== p && this.swims.get(q).up && Math.abs(q.x - p.x) < (p.half + q.half) * 1.15)
            at.way = Math.sign(p.x - q.x) || at.way;
        p.dir = at.way;
        p.x = clamp(p.x + at.way * 13 * u * dt, a, b);
      }
    }
    if (!p.busy && p !== this.star) this.swim(p, at); // somebody petted it, or it had something else to do
  }
  bubble(x, y, u) {
    const e = el('div', 'pxm-extra', this.world.layer),
      size = (Math.random() < 0.4 ? 3 : 2) * u,
      far = Math.max(0, y - this.line(x, y) - 3 * u);
    e.style.cssText = `width:${size}px;height:${size}px;box-sizing:border-box;border:${u}px solid #e6f8ff;background:#9fd8f566`;
    this.bits.add(e);
    e.animate(
      [0, 0.25, 0.5, 0.75, 1].map((k, i) => ({
        transform: `translate(${crisp(x + (i % 2 ? 2 : -2) * u)}px,${crisp(y - far * k)}px)`,
      })),
      { duration: 500 + far * 7, easing: 'linear' },
    ).onfinish = () => {
      this.bits.delete(e);
      e.remove();
    };
  }
}
