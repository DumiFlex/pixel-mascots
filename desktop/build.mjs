/* Puts the page of the desktop app together: page/page.js, stream.js and frame.js from src, the player, the plugin's panel and all mascots, the
   style, and the icons. What comes out isn't kept in the repository. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { build } from 'esbuild';
import { ids, plugins } from '../tools/mascots.mjs';

const at = p => fileURLToPath(new URL(p, import.meta.url));
await build({
  entryPoints: ['page', 'stream', 'frame'].map(n => at(`src/${n}.js`)),
  outdir: at('page'),
  bundle: true,
  format: 'iife',
  target: 'chrome140',
  charset: 'utf8',
  minify: true,
  loader: { '.css': 'text', '.woff2': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: [at('node_modules')],
  plugins,
  logLevel: 'warning',
});
/* an .ico is a list of pictures, and Windows takes them as PNG */
const svg = readFileSync(at('../plugin/icon.svg')),
  png = n => Buffer.from(new Resvg(svg, { fitTo: { mode: 'width', value: n } }).render().asPng());
const ico = sizes => {
  const pics = sizes.map(png),
    head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let from = head.length;
  sizes.forEach((n, i) => {
    const o = 6 + 16 * i;
    head[o] = head[o + 1] = n % 256;
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(pics[i].length, o + 8);
    head.writeUInt32LE(from, o + 12);
    from += pics[i].length;
  });
  return Buffer.concat([head, ...pics]);
};
mkdirSync(at('icons/linux'), { recursive: true });
writeFileSync(at('icons/app.ico'), ico([16, 24, 32, 48, 64, 256]));
writeFileSync(at('icons/tray.ico'), ico([16, 20, 24, 32, 48]));
for (const n of [16, 32, 48, 64, 128, 256, 512]) writeFileSync(at(`icons/linux/${n}x${n}.png`), png(n));
writeFileSync(at('icons/app.png'), png(256));
writeFileSync(at('icons/tray.png'), png(32));
console.log(`desktop/page/page.js: ${ids.join(', ')}`);
