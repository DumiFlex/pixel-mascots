/* Builds the extension for Pi. tools/build.mjs calls it, and writes or checks what it gives: { file: text }.
     pi/index.mjs   all but the player and the mascots, which are OpenCode's (opencode/packs)
   `node pi/build.mjs --pack` puts those beside it, for npm: npm does that by itself before it packs. */
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const at = p => fileURLToPath(new URL(p, import.meta.url));

export async function pi() {
  const made = await build({
    entryPoints: [at('src/pi.js')],
    alias: { '@opentui/core': at('src/boxes.js') },
    bundle: true,
    write: false,
    format: 'esm',
    target: 'es2022',
    charset: 'utf8',
    legalComments: 'none',
    minifySyntax: true,
    minifyWhitespace: true,
    lineLimit: 180,
    logLevel: 'warning',
    external: ['@earendil-works/*', 'node:*'],
    banner: { js: '/* Built by pi/build.mjs from pi/src, opencode/src and player/. Change those, not this file. */' },
  });
  return { 'pi/index.mjs': made.outputFiles[0].text };
}
if (process.argv[1] === at('build.mjs') && process.argv.includes('--pack')) {
  rmSync(at('packs'), { recursive: true, force: true });
  cpSync(at('../opencode/packs'), at('packs'), { recursive: true });
}
