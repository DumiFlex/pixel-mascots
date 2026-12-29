/* The little pictures of the pages, straight from the drawings, so they never fall behind them. node tools/icons.mjs writes
     site/<id>.svg          the whole mascot, for the row of windows at the bottom of a page
     site/icons/<id>.ico    its face for the browser's tab, and as <id>-<size>.png for small buttons
     site/logo.svg .png, site/icons/logo.ico, plugin/icon.svg    our logo, from player/logo.js */
import { mkdirSync, writeFileSync } from 'node:fs';
import { packs, still } from '../dist/pixel-mascots.mjs';
import { logo, logoPaths } from '../player/logo.js';
import { ico, png } from './png.mjs';
import { SIZES, portrait } from './portraits.mjs';
import { starter } from './starter.mjs';

const write = (file, data) => writeFileSync(new URL(`../${file}`, import.meta.url), data),
  svg = (n, paths, size = '') =>
    `<svg xmlns="http://www.w3.org/2000/svg"${size} viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges">${paths}</svg>\n`,
  sized = n => ` width="${n}" height="${n}"`;
mkdirSync(new URL('../site/icons/', import.meta.url), { recursive: true });

for (const p of [...packs, (await starter()).pack]) {
  const px = still(p, p.wear[0].id, p.colours[0].id, { shadow: false }),
    on = px.flatMap((c, i) => (c ? [[i % p.W, Math.floor(i / p.W)]] : [])),
    xs = on.map(q => q[0]),
    ys = on.map(q => q[1]),
    [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
    size = Math.max(x1 - x0, y1 - y0) + 3,
    left = x0 - Math.floor((size - (x1 - x0 + 1)) / 2),
    top = y0 - Math.floor((size - (y1 - y0 + 1)) / 2);
  let paths = '';
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1;) {
      const c = px[y * p.W + x];
      let end = x + 1;
      if (c) {
        while (end <= x1 && px[y * p.W + end] === c) end++;
        paths += `<path fill="${c}" d="M${x - left} ${y - top}h${end - x}v1h${x - end}z"/>`;
      }
      x = end;
    }
  write(`site/${p.id}.svg`, svg(size, paths, sized(size)));
  write(`site/icons/${p.id}.ico`, ico(SIZES.map(n => portrait(p, n))));
  for (const n of [32, 40, 48, 64]) write(`site/icons/${p.id}-${n}.png`, png(portrait(p, n)));
}

const face = n =>
  logoPaths(n)
    .map(([ink, d]) => `<path fill="${ink}" d="${d}"/>`)
    .join('');
write('site/icons/logo.ico', ico(SIZES.map(logo)));
write('site/logo.png', png(logo(384)));
write('site/logo.svg', svg(50, face(50), sized(50)));
/* DeepSeek Harness shows it at 48 pixels, which is four for each of these twelve */
write('plugin/icon.svg', svg(12, face(12)));
