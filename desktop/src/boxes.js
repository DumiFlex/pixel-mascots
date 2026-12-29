/* What is on the screen without being drawn: the light of a lamp, the glow of a fire, the ice behind somebody who slides, a box with a
   bar in it. The page only says how such a thing looks, so it is read off there once and painted again in a picture, on its grid. */
const NONE = /^(none|normal|auto|0px|)$/;
/* a, b(c, d), e  in three pieces */
const split = (s, by = ',') => {
  const l = [''];
  let deep = 0;
  for (const c of s) {
    if (c === '(') deep++;
    if (c === ')') deep--;
    if (c === by && !deep) l.push('');
    else l[l.length - 1] += c;
  }
  return l.map(x => x.trim()).filter(Boolean);
};
const CLEAR = /^(transparent|rgba\([^)]*,\s*0\)|rgb\([^)]*\/\s*0\))$/;
const HUE = /^(rgba?\([^)]*\)|#[0-9a-f]+|[a-z]+)\s*(.*)$/i;

/* how it looks, from what the page says about it. px: how many of the page's pixels are one of the drawing. null: nothing to see */
export function looks(g, px) {
  const len = v => Math.round((parseFloat(v) / px) * 100) / 100,
    /* percentages stay, everything else is in pixels of the drawing */
    size = v => (v.endsWith('%') ? v : len(v)),
    out = {};
  if (!CLEAR.test(g.backgroundColor)) out.colour = g.backgroundColor;
  const is = /^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/.exec(g.backgroundImage || '');
  if (is) {
    const l = split(is[3]),
      head = HUE.test(l[0]) && !/^(to|circle|ellipse|from|at)\b/.test(l[0]) ? '' : l.shift();
    out.shade = {
      kind: is[2],
      ...(is[1] && { again: true }),
      ...(is[2] === 'conic' && { each: len((g.backgroundSize || '').split(' ')[0]) || 4 }),
      ...(head && { head }),
      stops: l.map(x => {
        const [, colour, at] = HUE.exec(x) || [0, x, ''];
        return [colour, ...split(at, ' ').map(size)];
      }),
    };
  }
  const clip = /^polygon\((.*)\)$/.exec(g.clipPath || '');
  if (clip) out.cut = split(clip[1]).map(p => split(p, ' ').map(size));
  const round = parseFloat(g.borderTopLeftRadius);
  if (round > 0) out.round = g.borderTopLeftRadius.endsWith('%') ? g.borderTopLeftRadius : len(g.borderTopLeftRadius);
  if (parseFloat(g.borderTopWidth) > 0 && g.borderTopStyle !== 'none') out.edge = [len(g.borderTopWidth), g.borderTopColor];
  if (!NONE.test(g.boxShadow || ''))
    out.shadows = split(g.boxShadow).map(s => {
      const inside = / inset$/.test(s),
        [colour, ...l] = split(s.replace(/ inset$/, ''), ' ');
      return { colour, inside, at: l.map(len) };
    });
  if (g.mixBlendMode === 'screen') out.light = true;
  return Object.keys(out).some(k => ['colour', 'shade', 'edge', 'shadows'].includes(k)) ? out : null;
}

const part = (v, all) => (typeof v === 'string' ? (parseFloat(v) / 100) * all : v);
/* where each colour is, from 0 to 1 */
function steps(stops, far) {
  const l = stops.flatMap(([c, ...at]) => (at.length ? at.map(v => [c, part(v, far) / far]) : [[c, null]]));
  if (l[0][1] === null) l[0][1] = 0;
  if (l.at(-1)[1] === null) l.at(-1)[1] = 1;
  for (let i = 1; i < l.length; i++)
    if (l[i][1] === null) {
      const j = l.findIndex((q, k) => k > i && q[1] !== null),
        a = l[i - 1][1];
      l[i][1] = a + (l[j][1] - a) / (j - i + 1);
    }
  return l;
}
/* light that ends in nothing keeps its colour until it is gone: canvas would let it go grey on the way */
const fills = (g, l) => {
  let last = 0;
  for (const [c, at] of l) g.addColorStop((last = Math.min(1, Math.max(last, at))), c);
  return g;
};
function fill(x, w, h, { kind, head = '', stops, again, each }) {
  if (kind === 'conic') {
    /* the only one there is: the squares of a finishing line */
    const [a, b] = [stops[0][0], stops.at(-1)[0]],
      n = Math.max(1, Math.round(each / 2));
    for (let j = 0; j < h; j += n)
      for (let i = 0; i < w; i += n) {
        x.fillStyle = (i / n + j / n) % 2 ? a : b;
        x.fillRect(i, j, n, n);
      }
    return;
  }
  if (kind === 'radial') {
    const [size, where = '50% 50%'] = head.split(/\s*at\s*/),
      [rx, ry = rx] = split(size.replace(/ellipse|circle/, ''), ' '),
      [cx, cy] = where.split(' ').map((v, i) => part(v.endsWith('%') ? v : parseFloat(v), [w, h][i])),
      a = rx ? part(rx.endsWith('%') ? rx : parseFloat(rx), w) : w / 2,
      b = ry ? part(ry.endsWith('%') ? ry : parseFloat(ry), h) : h / 2;
    if (!(a > 0) || !(b > 0)) return;
    x.save();
    x.translate(cx, cy);
    x.scale(1, b / a);
    x.fillStyle = fills(x.createRadialGradient(0, 0, 0, 0, 0, a), steps(stops, a));
    x.fillRect(-cx, (-cy * a) / b, w, (h * a) / b);
    x.restore();
    return;
  }
  const turn = { 'to top': 0, 'to right': 90, 'to bottom': 180, 'to left': 270 }[head] ?? (head ? parseFloat(head) : 180),
    r = (turn * Math.PI) / 180,
    [dx, dy] = [Math.sin(r), -Math.cos(r)],
    far = Math.abs(w * dx) + Math.abs(h * dy);
  let l = steps(stops, far);
  if (again) {
    const from = l[0][1],
      once = l.at(-1)[1] - from;
    if (once > 0)
      l = Array.from({ length: Math.min(200, Math.ceil(1 / once)) }, (_, i) => l.map(([c, at]) => [c, at + i * once])).flat();
    l = l.filter(([, at]) => at <= 1);
  }
  x.fillStyle = fills(
    x.createLinearGradient(w / 2 - (dx * far) / 2, h / 2 - (dy * far) / 2, w / 2 + (dx * far) / 2, h / 2 + (dy * far) / 2),
    l,
  );
  x.fillRect(0, 0, w, h);
}
/* w, h: how large it is. It is painted from 0, 0 */
export function paintBox(x, w, h, look) {
  /* the canvas of the places without a page has no shapes (flat/pen.js), and no such box ever stands there (flat/page.js) */
  if (!x.fill) {
    x.fillStyle = look.colour || 'transparent';
    return x.fillRect(0, 0, w, h);
  }
  const { colour, shade, cut, round, edge, shadows = [], light } = look,
    r = round ? Math.min(w / 2, h / 2, part(round, Math.min(w, h))) : 0,
    shape = (by = 0, dx = 0, dy = 0) => {
      const path = new Path2D(),
        size = [w - 2 * by, h - 2 * by];
      if (size[0] > 0 && size[1] > 0)
        if (r) path.roundRect(by + dx, by + dy, ...size, Math.max(0, r - by));
        else path.rect(by + dx, by + dy, ...size);
      return path;
    };
  x.save();
  if (light) x.globalCompositeOperation = 'screen';
  if (cut) {
    x.beginPath();
    for (const [a, b] of cut) x.lineTo(part(a, w), part(b, h));
    x.clip();
  }
  for (const s of shadows.toReversed())
    if (!s.inside) {
      const [dx = 0, dy = 0, , wide = 0] = s.at,
        ring = new Path2D();
      ring.addPath(shape(-wide, dx, dy));
      ring.addPath(shape());
      x.fillStyle = s.colour;
      x.fill(ring, 'evenodd');
    }
  x.save();
  x.clip(shape());
  if (colour) {
    x.fillStyle = colour;
    x.fillRect(0, 0, w, h);
  }
  if (shade) fill(x, w, h, shade);
  for (const s of shadows.toReversed())
    if (s.inside) {
      const [dx = 0, dy = 0, , wide = 0] = s.at,
        ring = shape();
      ring.addPath(shape(wide, dx, dy));
      x.fillStyle = s.colour;
      x.fill(ring, 'evenodd');
    }
  if (edge) {
    const ring = shape();
    ring.addPath(shape(edge[0]));
    x.fillStyle = edge[1];
    x.fill(ring, 'evenodd');
  }
  x.restore();
  x.restore();
}
