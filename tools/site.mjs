/* The website. Its pages are in site/pages/, but their addresses have no folder: /rollo.html, and / is index.html. Everything
   else keeps the address it has in the repository.
     npm start                      shows it on this computer (PORT picks the port)
     node tools/site.mjs FOLDER     puts it together in a new folder, as .github/workflows/website.yml does for its image */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';

const root = fileURLToPath(new URL('..', import.meta.url)),
  PAGES = 'site/pages/',
  TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.woff2': 'font/woff2',
  };

/* The file behind an address, or null */
export function fileOf(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname).replace(/^\/+/, '') || 'index.html';
  } catch {
    return null;
  }
  const file = resolve(root, /^[\w-]+\.html$/.test(path) ? PAGES + path : path),
    inside = relative(root, file);
  return inside.startsWith('..') || /(^|[\\/])\.git([\\/]|$)/.test(inside) || !extname(file) || !existsSync(file) ? null : file;
}

/* What a page is made of, squeezed as small as it gets, beside the file itself. A server does this in a hurry for every
   visitor, and the mascots come out half as big again. site/server/nginx.conf hands these out */
const SQUEEZE = /^(site|dist|player|docs\/icons)\/(?!server\/).*\.(m?js|css|svg)$/;
export const squeezed = file =>
  brotliCompressSync(file, {
    params: {
      [constants.BROTLI_PARAM_QUALITY]: 11,
      [constants.BROTLI_PARAM_LGWIN]: 24,
      [constants.BROTLI_PARAM_SIZE_HINT]: file.length,
    },
  });

export function assemble(folder) {
  if (existsSync(folder)) throw new Error(`${folder} is there already`);
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 });
  for (const f of files.split('\0').filter(Boolean)) {
    const to = f.startsWith(PAGES) ? f.slice(PAGES.length) : f;
    if (to.startsWith('.')) continue;
    cpSync(join(root, f), join(folder, to));
    if (SQUEEZE.test(to)) writeFileSync(join(folder, `${to}.br`), squeezed(readFileSync(join(root, f))));
  }
}

export const serve = port =>
  new Promise((ok, no) => {
    const server = createServer((q, a) => {
      const file = fileOf(new URL(q.url, 'http://x').pathname);
      if (!file) return a.writeHead(404).end('Not found');
      a.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
      a.end(readFileSync(file));
    });
    server.once('error', no);
    server.listen(port, '127.0.0.1', () => ok(server));
  });

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const folder = process.argv[2];
  if (folder) assemble(resolve(folder));
  else console.log(`http://127.0.0.1:${(await serve(+(process.env.PORT || 8000))).address().port}/`);
}
