/* Puts together the pages of the app for the phone, and its icon. build.sh makes the app out of them. Nothing of it is kept. */
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { logo } from '../player/logo.js';
import { plugins } from '../tools/mascots.mjs';
import { png } from '../tools/png.mjs';

const at = p => fileURLToPath(new URL(p, import.meta.url));
rmSync(at('assets'), { recursive: true, force: true });
mkdirSync(at('assets'), { recursive: true });
mkdirSync(at('res/mipmap-xxxhdpi'), { recursive: true });
await build({
  entryPoints: ['stage', 'home'].map(n => at(`page/${n}.js`)),
  outdir: at('assets'),
  bundle: true,
  format: 'iife',
  target: 'chrome111',
  charset: 'utf8',
  minify: true,
  loader: { '.css': 'text', '.woff2': 'dataurl' },
  plugins,
  logLevel: 'warning',
});
for (const f of ['stage.html', 'home.html', 'home.css']) copyFileSync(at(`page/${f}`), at(`assets/${f}`));
copyFileSync(at('../plugin/src/jersey-10.woff2'), at('assets/jersey.woff2'));
copyFileSync(at('../desktop/fonts/nunito-bold.woff2'), at('assets/nunito.woff2'));
writeFileSync(at('assets/logo.png'), png(logo(128)));
writeFileSync(at('res/mipmap-xxxhdpi/icon.png'), png(logo(192)));
