/* Builds the Claude Code plugin from claude/src, player/ and mascots/ into claude/hooks. tools/build.mjs calls it, and writes
   or checks what it gives: { file: text }. Each mascot is a file of its own, because a mod may not load one over 1 MB. */
import { existsSync, readFileSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('..', import.meta.url),
  at = p => new URL(p, root),
  read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const small = {
    charset: 'utf8',
    legalComments: 'none',
    minifySyntax: true,
    minifyWhitespace: true,
    target: 'es2022',
    logLevel: 'warning',
    format: 'esm',
    write: false,
    lineLimit: 180,
  },
  banner = '/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */';
const text = async o => (await build({ ...small, banner: { js: banner }, ...o })).outputFiles[0].text;

export async function claude(ids) {
  const out = {},
    waiting = [];
  for (const id of ids) {
    const code = ['art', 'secrets', 'pack', 'acts', 'sounds']
      .filter(f => existsSync(at(`mascots/${id}/${f}.js`)))
      .map(f => read(`mascots/${id}/${f}.js`))
      .join('\n');
    /* a mascot that waits for something does that on the player's clock (page.js), not on that of the window it is in */
    const waits = /\bsetTimeout\b/.test(code);
    if (waits) waiting.push(id);
    out[`claude/hooks/pack-${id}.js`] = await text({
      stdin: {
        contents: `${waits ? 'let later;\nconst setTimeout = (...a) => later(...a);\nexport const clock = fn => { later = fn; };\n' : ''}const PIXEL_MASCOTS = {}, HOME = { PIXEL_MASCOTS };\n(function (globalThis, module) {\n${code}\n})(HOME);\nexport default PIXEL_MASCOTS.${id};`,
      },
    });
  }
  const mascots = {
    name: 'mascots',
    setup(b) {
      b.onResolve({ filter: /^mascots$/ }, () => ({ path: 'mascots', namespace: 'mascots' }));
      b.onResolve({ filter: /^\.\/addons\.js$/ }, () => ({ path: at('claude/src/no-addons.js').pathname }));
      b.onResolve({ filter: /^\.\/cakes\.js$/ }, () => ({ path: './cakes.js', external: true }));
      b.onResolve({ filter: /^\.\/pack-\w+\.js$/ }, a => ({ path: a.path, external: true }));
      b.onLoad({ filter: /.*/, namespace: 'mascots' }, () => ({
        resolveDir: at('player/').pathname,
        contents: `import { achievementsFor } from './book.js';
import { badge } from './icons.js';
import { staged } from './staged.js';
${ids.map(id => `import ${id}${waiting.includes(id) ? `, { clock as ${id}Clock }` : ''} from './pack-${id}.js';`).join('\n')}
${waiting.map(id => `${id}Clock(setTimeout);`).join('\n')}
export const packs = [${ids}];
for (const p of packs) { p.colours ||= []; p.achievements = achievementsFor(p); p.badge = (a, got) => badge(p.id, a, got); staged(p); }`,
      }));
    },
  };
  /* The book of moments is a file of its own. What it shares with the stage are two more: the backgrounds with what they need
     (scenes.js), and the rest (shared.js). A mod's file may have 1 MB at most, so should one of them get near that, name
     another part of the player here */
  const PARTS = { scenes: 'player/backgrounds/index.js' };
  const files = await build({
    ...small,
    banner: { js: banner },
    bundle: true,
    splitting: true,
    outdir: at('claude/hooks').pathname,
    metafile: true,
    chunkNames: 'chunk-[hash]',
    entryPoints: {
      ...Object.fromEntries(['stage', 'album'].map(f => [f, at(`claude/src/${f}.js`).pathname])),
      ...Object.fromEntries(Object.entries(PARTS).map(([k, f]) => [k, at(f).pathname])),
    },
    /* the player's page is ours, never the window this runs in */
    inject: [at('claude/src/page.js').pathname],
    define: {
      'globalThis.devicePixelRatio': 'devicePixelRatio',
      'window.devicePixelRatio': 'devicePixelRatio',
      'globalThis.requestIdleCallback': 'undefined',
    },
    plugins: [
      mascots,
      {
        name: 'book',
        setup: b =>
          b.onResolve({ filter: /^\.\/album\.js$/ }, a =>
            /claude.src.stage\.js$/.test(a.importer) ? { path: './album.js', external: true } : undefined,
          ),
      },
    ],
  });
  /* what holds a part goes by its name, and its entry, which only passes it on, isn't needed */
  const chunks = {},
    last = p => p.split(/[\\/]/).at(-1);
  for (const [f, { imports }] of Object.entries(files.metafile.outputs)) {
    const part = last(f).replace('.js', '');
    if (PARTS[part]) for (const x of imports) if (/chunk-/.test(x.path)) chunks[last(x.path)] = `${part}.js`;
  }
  for (const f of files.outputFiles) {
    const name = last(f.path);
    if (PARTS[name.replace('.js', '')]) continue;
    out[`claude/hooks/${chunks[name] || name.replace(/^chunk-.*/, 'shared.js')}`] = f.text.replace(
      /chunk-\w+\.js/g,
      x => chunks[x] || 'shared.js',
    );
  }
  const many = files.outputFiles.length - Object.keys(PARTS).length;
  if (Object.keys(out).filter(f => !/pack-/.test(f)).length !== many) throw new Error('two chunks have the same name');
  /* the birthday cakes too, or what everybody shares would be over that */
  out['claude/hooks/cakes.js'] = await text({ bundle: true, entryPoints: [at('player/cakes.js').pathname] });
  /* Claude Code reads this one to see what the mod does, so these stay as they were written, except for the version */
  const { version } = JSON.parse(read('claude/package.json'));
  for (const f of ['register', 'panel', 'land', 'letters', 'mail', 'open', 'shelf'])
    out[`claude/hooks/${f}.js`] =
      `${banner}\n${read(`claude/src/${f}.js`).replace("'0.0.0'", `'${version}'`).replace('../../plugin/src/glyphs.js', './glyphs.js')}`;
  /* and the small signs, which are the same as in the plugin */
  out['claude/hooks/glyphs.js'] = `${banner}\n${read('plugin/src/glyphs.js')}`;
  return out;
}
