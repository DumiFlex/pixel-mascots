/* Puts the extension for ComfyUI together, in comfyui/web:
     pixel-mascots.js     what every page of ComfyUI loads, small
     lib/mascots.mjs      the player, all mascots and the panel, when somebody wants them. No .js: ComfyUI would load it itself
   Both stay readable, which the Comfy Registry asks for. They aren't kept in the repository. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { ids, plugins } from '../tools/mascots.mjs';

const at = p => fileURLToPath(new URL(p, import.meta.url));
export const version = /^version = "(.+)"/m.exec(readFileSync(at('pyproject.toml'), 'utf8'))[1];

export async function comfyui() {
  const make = async (entry, more) =>
    (
      await build({
        entryPoints: [at(entry)],
        bundle: true,
        write: false,
        format: 'esm',
        target: 'es2022',
        charset: 'utf8',
        legalComments: 'inline',
        loader: { '.css': 'text', '.woff2': 'dataurl' },
        define: { 'process.env.NODE_ENV': '"production"', VERSION: JSON.stringify(version) },
        banner: { js: '/* Built from https://github.com/DumiFlex/pixel-mascots, folder comfyui */' },
        logLevel: 'warning',
        ...more,
      })
    ).outputFiles[0].text;
  return {
    'pixel-mascots.js': await make('src/entry.js', { external: ['../../scripts/*', './lib/*'] }),
    'lib/mascots.mjs': await make('src/mascots.js', { plugins }),
  };
}
if (process.argv[1] === at('build.mjs')) {
  rmSync(at('web'), { recursive: true, force: true });
  mkdirSync(at('web/lib'), { recursive: true });
  for (const [file, text] of Object.entries(await comfyui())) {
    writeFileSync(at(`web/${file}`), text);
    console.log(
      `comfyui/web/${file}: ${file.startsWith('lib') ? `${ids.join(', ')}, ` : ''}${Math.round(text.length / 1024)} KB`,
    );
  }
}
