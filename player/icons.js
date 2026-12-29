/* The pictures of the achievements: medals of 40 by 40 pixels. The metal says how hard one is, the shape whether everybody can
   earn it (round) or only this mascot (six corners). Show them at 40, 60 or 80 px.
     icon(packId, achievementId, metal)   an address for an image. metal is 'bronze', 'silver' or 'gold'; false or '' gives the
                                          one that isn't earned yet, true a silver one where nobody knows better
     badge(packId, achievementId, metal)  the same as { w, h, px }, for paint()
     hasIcon(packId, achievementId)       whether it has a picture (without one, icon() gives a star)
   The drawings are in tools/badges.mjs, which writes icon-data.js. */
import { COLOURS, ENAMEL, ICONS } from './icon-data.js';

const N = 40,
  ART = 32, // the drawing in the middle
  AT = (N - ART) / 2,
  EDGE = '#1b1524';
/* light, middle, dark */
const RIM = {
  bronze: ['#ffc79c', '#cd7f4f', '#84482e'],
  silver: ['#ffffff', '#b9c4de', '#6f7a9b'],
  gold: ['#fff3b0', '#ffc93f', '#c07a1c'],
  none: ['#6a7085', '#4b5064', '#353946'],
};
const LATER = '#2b2f3d';
const own = (o, k) => (o && Object.hasOwn(o, k) ? o[k] : undefined);
const find = (pack, id) => own(own(ICONS, pack), id) || own(ICONS.shared, id);
export const hasIcon = (pack, id) => !!find(pack, id);

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const hex = l => '#' + l.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a, b, k) => {
  const [x, y] = [rgb(a), rgb(b)];
  return hex(x.map((v, i) => v + (y[i] - v) * k));
};
const grey = c => {
  const [r, g, b] = rgb(c),
    l = 0.2 + ((r * 0.3 + g * 0.59 + b * 0.11) / 255) * 0.36;
  return hex([235, 240, 255].map(v => l * v));
};
/* the drawing as a list of colours, its outline with a little of what is beside it */
function drawing(runs) {
  const key = [],
    px = [];
  for (const [, n, c] of runs.matchAll(/(\d*)(\D)/g)) for (let i = 0; i < (+n || 1); i++) key.push(c);
  for (let i = 0; i < ART * ART; i++) {
    const c = key[i] || '.';
    if (c !== 'k') {
      px.push(c === '.' ? '' : COLOURS[c]);
      continue;
    }
    const beside = [i + 1, i + ART, i - 1, i - ART].map(j => key[j]).find(x => x && x !== '.' && x !== 'k');
    px.push(beside ? mix(EDGE, COLOURS[beside], 0.16) : EDGE);
  }
  return px;
}
/* only the drawing, without the medal round it, or null */
export function emblem(pack, id) {
  const found = find(pack, id);
  return found ? { w: ART, h: ART, px: drawing(found.slice(found.indexOf(' ') + 1).replace(/^\*/, '')) } : null;
}
export function badge(pack, id, metal = true) {
  const found = find(pack, id) || ICONS.unknown.unknown,
    at = found.indexOf(' '),
    gold = found[at + 1] === '*',
    got = !!metal,
    rim = RIM[!got ? 'none' : (own(RIM, metal) && metal) || (gold ? 'gold' : 'silver')],
    enamel = got ? ENAMEL[found.slice(0, at)] : LATER,
    art = drawing(found.slice(at + (gold ? 2 : 1))),
    mine = !!own(own(ICONS, pack), id),
    mid = (N - 1) / 2,
    [light, dark] = [mix(enamel, '#ffffff', got ? 0.16 : 0.07), mix(enamel, '#000000', 0.4)];
  const px = Array.from({ length: N * N }, (_, i) => {
    const x = i % N,
      y = (i / N) | 0,
      [dx, dy] = [x - mid, y - mid],
      far = mine ? Math.max(Math.abs(dx), Math.abs(dx) * 0.5 + Math.abs(dy) * 0.92) * 1.06 : Math.hypot(dx, dy),
      deep = N / 2 - far, // how far inside the edge
      side = dx + dy, // towards the light, or away from it
      drawn = art[(y - AT) * ART + x - AT],
      inside = x >= AT && y >= AT && x < N - AT && y < N - AT;
    if (inside && drawn) return got ? drawn : grey(drawn);
    if (deep < 0.3) return '';
    if (deep < 1.4) return EDGE;
    if (deep < 2.5) return side < -3 ? rim[0] : side > 6 ? rim[2] : rim[1];
    if (deep < 3.6) return rim[1];
    if (deep < 4.6) return side < -3 ? rim[2] : side > 6 ? rim[0] : rim[1];
    if (deep < 5.6) return dark;
    return side < -5 ? light : enamel;
  });
  return { w: N, h: N, px };
}
function draw(pack, id, metal) {
  const { px } = badge(pack, id, metal),
    paths = new Map();
  for (let y = 0; y < N; y++)
    for (let x = 0, w; x < N; x += w) {
      const c = px[y * N + x];
      for (w = 1; x + w < N && px[y * N + x + w] === c;) w++;
      if (c) paths.set(c, `${paths.get(c) || ''}M${x} ${y}h${w}v1h-${w}z`);
    }
  const body = [...paths].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('');
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges">${body}</svg>`)}`;
}
const made = new Map();
export function icon(pack, id, metal = true) {
  const key = `${pack}:${id}:${metal || ''}`;
  if (!made.has(key)) made.set(key, draw(pack, id, metal));
  return made.get(key);
}
