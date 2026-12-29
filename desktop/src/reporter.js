/* The reporter: a small blue bird with a camera round its neck, a cousin of Bruno's. It comes when nobody else could take a
   picture, and only once the easter egg has begun, so it gives nothing away. What it is made of has the class `pxm-snap`, and so
   it is in no picture (moments.js). It lives beside the world: whatever happens to them, it can fly on. */
import { paint } from '../../player/animator.js';
import { LIGHTS, shine } from '../../player/plays.js';
import { crisp, ease, el, hill, lerp } from '../../player/util.js';

export const BIRD = 'bird'; // what stands for it as the one who took a picture

const W = 30, // its picture, in drawn pixels, with the middle of its feet at FEET, H
  H = 24,
  FEET = 17,
  INK = '#17131f',
  /* Bruno's is yellow */
  BLUE = {
    '#fff0a0': '#d3f3ff',
    '#ffd04f': '#79c8f5',
    '#e09a2b': '#3c83c4',
    '#f3ba41': '#5aa7e4',
    '#906426': '#2b5a92',
  },
  BOX = ['...rkk...', 'kkkkkkkkk', 'kllkccccK', 'kwlkbbbbk', 'kllkbbbbk', 'kkkkkkkkk'],
  KEY = { k: INK, K: INK, r: '#ff5f6d', l: '#9fdcff', w: '#ffffff', c: '#8d87ab', b: '#6b6588' };

/* up: how far it has lifted the camera, from its chest to its eye. It looks to the left */
export function draw(pack, f, { fly = false, up = 0 } = {}) {
  const from = pack.draw('bird', f, { colour: 'brown', fly, shadow: false }),
    px = Array(W * H).fill(null),
    put = (x, y, c) => {
      if (x >= 0 && x < W && y >= 0 && y < H) px[y * W + x] = c;
    },
    has = [];
  from.forEach((c, i) => c && has.push([i % pack.W, Math.floor(i / pack.W), c]));
  const left = Math.min(...has.map(h => h[0])),
    low = Math.max(...has.map(h => h[1])),
    x0 = FEET - 8,
    y0 = H - 1 - low;
  for (const [x, y, c] of has) put(x0 + x - left, y0 + y, BLUE[c] || c);
  const cx = x0 + Math.round(lerp(0, -6, up)),
    cy = Math.round(lerp(H - 6, H - 12, up)),
    neck = H - (fly ? 9 : 7);
  /* the strap goes round its neck */
  if (up < 1)
    for (const [a, b] of [
      [1, 4],
      [8, 9],
    ])
      for (let y = neck; y < cy; y++) put(Math.round(lerp(x0 + b, cx + a, (y - neck) / Math.max(1, cy - neck))), y, '#d8475c');
  BOX.forEach((row, y) => [...row].forEach((c, x) => KEY[c] && put(cx + x, cy + y, KEY[c])));
  return px;
}

/* Where it takes the picture from: beside whoever it is and a little above, on the side with more room, never over the edge */
export function perch({ x, y, half, high, x0, x1, top, u }) {
  const side = x - x0 > x1 - x ? -1 : 1,
    at = x + side * (half + 58 * u);
  return {
    x: Math.max(x0 + 24 * u, Math.min(x1 - 24 * u, at)),
    y: Math.max(top + (H + 6) * u, y - high - 6 * u),
    side,
  };
}

export class Reporter {
  /* w: the world   top(x, y): the top edge of the screen that is on */
  constructor(w, top) {
    Object.assign(this, { w, top, dir: -1, up: 0, fly: true });
    this.pack = w.packs.find(p => p.id === 'bruno');
    this.u = w.unit;
    this.el = el('canvas', 'pxm-extra pxm-top pxm-snap', w.layer);
    this.el.style.width = W * this.u + 'px';
    this.el.style.transformOrigin = '50% 100%';
  }
  get high() {
    return 14 * this.u;
  }
  show(t) {
    const f = Math.floor((t / 1000) * 30) % 60,
      up = Math.round(this.up * 4) / 4,
      key = [f, this.fly, up].join();
    if (key !== this.last) {
      this.last = key;
      paint(this.el, W, H, draw(this.pack, f, { fly: this.fly, up }));
    }
    const bob = this.fly ? 2 * this.u * Math.sin(t / 260) : 0;
    this.el.style.transform =
      `translate(${crisp(this.x - (FEET + 0.5) * this.u)}px,${crisp(this.y - H * this.u + bob)}px)` +
      (this.dir > 0 ? ' scaleX(-1)' : '');
    this.el.style.transformOrigin = `${((FEET + 0.5) / W) * 100}% 100%`;
  }
  /* whoever takes a picture looks at it, also when they run past below */
  face() {
    const x = this.look?.();
    if (x != null && Math.abs(x - this.x) > 6 * this.u) this.dir = x > this.x ? 1 : -1;
  }
  /* until fn(t from 0 to 1) is through, or until it says so when there is no time given */
  over(ms, fn = () => {}) {
    const from = performance.now();
    return new Promise((ok, no) => {
      const step = () => {
        if (this.w.gone || !this.el.isConnected) return no(new Error('gone'));
        const t = performance.now(),
          k = ms ? Math.min(1, (t - from) / ms) : 0,
          end = fn(k, t);
        if (!this.off && !this.holds) this.face();
        this.show(t);
        if (k === 1 || (!ms && end)) return ok();
        requestAnimationFrame(step);
      };
      step();
    });
  }
  async to(x, y, ms, high = 12) {
    const [a, b] = [this.x, this.y];
    this.fly = this.off = true;
    if (Math.abs(x - a) > 4) this.dir = x > a ? 1 : -1;
    this.w.sounds.effect('flap', { x, loud: 0.3 });
    await this.over(ms, t => {
      const k = ease(t);
      this.x = lerp(a, x, k);
      this.y = lerp(b, y, k) - high * this.u * hill(t);
      if (t > 0.75) this.off = false;
    });
  }
  /* out of the sky, never out of thin air. all: everybody who is to be in it, p among them */
  async come(p, all = [p], look = () => p.x) {
    const { u } = this,
      top = this.top(p.x, p.y),
      x0 = Math.min(...all.map(q => q.x - q.half)),
      x1 = Math.max(...all.map(q => q.x + q.half)),
      high = Math.max(...all.map(q => p.y - q.y + q.high)),
      at = (this.at = perch({ x: (x0 + x1) / 2, y: p.y, half: (x1 - x0) / 2, high, x0: p.view.x0, x1: p.view.x1, top, u }));
    this.x = at.x + at.side * 90 * u;
    this.y = top - 4 * u;
    this.look = look;
    await this.to(at.x, at.y, 1300, -8);
  }
  /* ready(): is there anything to see yet   goes(): and is it worth it */
  async click(ready = () => true, goes = () => true) {
    await this.over(320, t => (this.up = t));
    await this.over(260);
    await this.over(0, ready);
    if (goes()) await this.flash();
    await this.over(320, t => (this.up = 1 - t));
  }
  async flash() {
    this.holds = true;
    const { u, w } = this,
      [{ w: n, h, px }] = LIGHTS,
      light = el('canvas', 'pxm-extra pxm-front pxm-snap', w.layer),
      show = l => paint(light, n, h, l);
    show(px);
    light.style.width = n * u + 'px';
    /* the camera is held to its eye */
    light.style.transform = `translate(${crisp(this.x + this.dir * 14 * u - (n / 2) * u)}px,${crisp(this.y - 9 * u - (h / 2) * u)}px)`;
    shine(light, show, () => light.remove());
    w.sounds.effect('camera', { x: this.x });
    await this.over(420);
    this.holds = false;
  }
  /* down to the ground beside them, where it waits for your answer */
  async land(y) {
    await this.to(this.x, y, 700, 0);
    this.fly = false;
  }
  async leave() {
    this.look = null;
    const side = this.at.side,
      top = this.top(this.x, this.y);
    await this.to(this.x + side * 110 * this.u, top - 4 * this.u, 1200, -10);
  }
  gone() {
    this.el.remove();
  }
}
