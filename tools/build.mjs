/* Builds the files other projects load. Every folder in mascots/ with an art.js and a pack.js goes in.
     dist/pixel-mascots.mjs   the player and all mascots, for any page: import { createMascots, packs, css } from '...'
     dist/parts/              the same in parts, for the website: the player, and each mascot when a page needs it (player/parts.js)
     plugin/client.js         the DeepSeek Harness plugin, and plugin/journal.js what its server keeps the book with
     opencode/                the OpenCode plugin: opencode/build.mjs says which files
     pi/index.mjs             the extension for Pi: pi/build.mjs
     claude/hooks/            the Claude Code plugin: claude/build.mjs
     site/pages/              the setup guides, from docs/guides: tools/guides.mjs
   `node tools/build.mjs --check` fails when any is out of date. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { schema, tables } from '../player/format.js';
import { zip } from '../player/open.js';
import { claude } from '../claude/build.mjs';
import { opencode } from '../opencode/build.mjs';
import { pi } from '../pi/build.mjs';
import { guides } from './guides.mjs';
import { ids, plugins } from './mascots.mjs';
import { STARTER } from './starter.mjs';

const root = new URL('..', import.meta.url),
  at = p => new URL(p, root),
  read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const BUILT = '/* Built by tools/build.mjs from player/ and mascots/. Change those, not this file. */',
  HOW = {
    bundle: true,
    write: false,
    target: 'es2022',
    charset: 'utf8',
    legalComments: 'none',
    minifySyntax: true,
    minifyWhitespace: true,
    lineLimit: 180,
    loader: { '.css': 'text', '.woff2': 'dataurl' },
    external: ['react'],
    plugins,
    logLevel: 'warning',
  },
  make = async (entry, format, banner) =>
    (await build({ ...HOW, entryPoints: [fileURLToPath(at(entry))], format, banner: { js: banner } })).outputFiles[0].text;

const out = {
  'dist/pixel-mascots.mjs': await make('player/all.js', 'esm', BUILT),
};
const part = async (name, entry, ...more) => {
  const { outputFiles } = await build({
    ...HOW,
    entryPoints: [entry],
    format: 'esm',
    banner: { js: BUILT },
    plugins: [...more, ...plugins],
  });
  out[`dist/parts/${name}.mjs`] = outputFiles[0].text;
};
/* The pages show a place before the player is there, so the backgrounds are a part of their own, and the player takes that one */
const apart = {
  name: 'backgrounds',
  setup: b => b.onResolve({ filter: /\/backgrounds\/index\.js$/ }, () => ({ path: './backgrounds.mjs', external: true })),
};
await part('backgrounds', fileURLToPath(at('player/backgrounds/index.js')));
await part('player', fileURLToPath(at('player/parts.js')), apart);
for (const id of ids) await part(id, `mascot:${id}`);
out['dist/parts/all.mjs'] = `/* Built by tools/build.mjs. The player with every mascot, for the pages where all of them are */
import { everybody } from './player.mjs';
export * from './player.mjs';
export const packs = await everybody();
`;
if (existsSync(at('plugin/src/entry.js')))
  out['plugin/client.js'] = await make(
    'plugin/src/entry.js',
    'iife',
    '/* Built by tools/build.mjs from plugin/src, player/ and mascots/. Change those, not this file. */',
  );
/* the desktop app's book, for the plugin's server: that has only what is in its own folder */
if (existsSync(at('plugin/book.js')))
  out['plugin/journal.js'] = (
    await build({
      entryPoints: [fileURLToPath(at('desktop/main/journal.js'))],
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'node',
      target: 'node20',
      charset: 'utf8',
      banner: { js: '/* Built by tools/build.mjs from desktop/main/journal.js. Change that, not this file. */' },
      logLevel: 'warning',
    })
  ).outputFiles[0].text;
Object.assign(out, await opencode(ids), await claude(ids), await pi(), guides());
/* What people need to make a mascot of their own: the starter as one file, the format as a page and for editors */
const line = s => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
out['site/mascot.schema.json'] = JSON.stringify(schema(), null, 1) + '\n';
out['starter/FORMAT.md'] = `<!-- Built by tools/build.mjs from player/format.js -->
# The format of a mascot

Every field of \`mascot.json\`. How to begin is in [README.md](README.md). A name in **bold** has to be there.
${tables()
  .map(
    t => `
## ${t.title}
${t.about ? `\n${t.about}\n` : ''}
${t.rows.some(r => r.says) ? '| Field | What it holds | What it is for |\n| --- | --- | --- |' : '| Name | What it is |\n| --- | --- |'}
${t.rows
  .map(r => `| ${r.need ? `**\`${r.name}\`**` : `\`${r.name}\``} |${r.says ? ` ${line(r.says)} |` : ''} ${line(r.about)} |`)
  .join('\n')}
`,
  )
  .join('')}`;
out['site/morel.mascot'] = Buffer.from(
  zip(
    STARTER.map(name => ({
      name,
      bytes: name.endsWith('.json') ? new TextEncoder().encode(read(`starter/${name}`)) : readFileSync(at(`starter/${name}`)),
    })),
  ),
);
const same = (file, x) => existsSync(at(file)) && (typeof x === 'string' ? read(file) === x : readFileSync(at(file)).equals(x));
let old = 0;
for (const [file, text] of Object.entries(out)) {
  if (process.argv.includes('--check')) {
    if (!same(file, text)) {
      old++;
      console.error(`${file} is out of date: run npm run build`);
    }
  } else {
    mkdirSync(new URL('.', at(file)), { recursive: true });
    writeFileSync(at(file), text);
    console.log(`${file}: ${ids.join(', ')}, ${Math.round(text.length / 1024)} KB`);
  }
}
process.exit(old ? 1 : 0);
