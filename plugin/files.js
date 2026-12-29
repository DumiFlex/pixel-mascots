/* Keeps the mascots people add as files in the DSH home, <home>/pixel-mascots/<id>.mascot, so they are there in every browser
   and after a restart. Files put into that folder by hand show up as well.

     GET    /pixel-mascots/files          { files: [names] }
     GET    /pixel-mascots/files/<name>   one of them
     PUT    /pixel-mascots/files/<name>   keep one
     DELETE /pixel-mascots/files/<name>   take one out

   DSH's own check comes first, so only a signed-in page gets this far. Since 0.2.3 the web server does it for every route that
   says `auth: 'required'`, and hands over who it let in. An older one knows no `auth`: there `serve` asks on each request.

   Nothing in here opens a file: the page checks what is in it before it uses anything. */
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const MOST = 8 * 1024 * 1024,
  MANY = 60;
export const ROUTE = '/pixel-mascots/files';
/* names that are no path to anywhere else, and none of those that Windows keeps for itself */
export const isName = n => /^[a-z0-9_][a-z0-9_-]{0,40}\.mascot$/i.test(n) && !/^(con|prn|aux|nul|com\d|lpt\d)\./i.test(n);
export const folder = () => join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'pixel-mascots');

export const answer = (res, status, body) => {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(text),
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  res.end(text);
};
export async function body(req, most = MOST) {
  if (Number(req.headers['content-length']) > most) return null;
  const parts = [];
  let n = 0;
  for await (const p of req) {
    if ((n += p.length) > most) return null;
    parts.push(p);
  }
  return Buffer.concat(parts);
}
const names = async dir => {
  try {
    return (await readdir(dir)).filter(isName).sort().slice(0, MANY);
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
};
/* why somebody who is signed in doesn't get in, or nothing */
export const refused = (req, peer) => {
  if (peer && peer.principal?.kind !== 'owner') return 'only for the owner';
  /* Another page in the same browser can send requests here too. It can't add a header of its own without being asked
     first, and nothing here says yes to that */
  const site = req.headers['sec-fetch-site'];
  return req.headers['x-pixel-mascots'] !== '1' || (site && site !== 'same-origin') ? 'not from here' : '';
};
export function handler(dir = folder) {
  return async (req, res, peer) => {
    try {
      const no = refused(req, peer);
      if (no) return answer(res, 403, { error: no });
      const path = new URL(req.url || '/', 'http://x').pathname.slice(ROUTE.length + 1),
        root = dir();
      if (!path)
        return req.method === 'GET' ? answer(res, 200, { files: await names(root) }) : answer(res, 405, { error: 'only GET' });
      if (!isName(path)) return answer(res, 400, { error: 'not a name for a mascot' });
      const file = join(root, path);
      if (req.method === 'GET') {
        const s = await stat(file).catch(() => null);
        if (!s?.isFile()) return answer(res, 404, { error: 'not here' });
        if (s.size > MOST) return answer(res, 413, { error: 'too large' });
        const bytes = await readFile(file);
        res.writeHead(200, {
          'content-type': 'application/octet-stream',
          'content-length': bytes.length,
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
          'content-disposition': 'attachment',
        });
        return res.end(bytes);
      }
      if (req.method === 'PUT') {
        const bytes = await body(req);
        if (!bytes) {
          res.setHeader('connection', 'close');
          return answer(res, 413, { error: 'too large' });
        }
        if (bytes.length < 22 || bytes.readUInt32LE(0) !== 0x04034b50) return answer(res, 400, { error: 'not a .mascot' });
        const there = await names(root);
        if (there.length >= MANY && !there.includes(path)) return answer(res, 409, { error: `there are ${MANY} already` });
        await mkdir(root, { recursive: true });
        /* first beside it, so a full disk never leaves half a mascot */
        const part = join(root, `.${path}.${process.pid}.${Date.now()}`);
        try {
          await writeFile(part, bytes);
          await rename(part, file);
        } catch (e) {
          await rm(part, { force: true });
          throw e;
        }
        return answer(res, 200, { ok: true });
      }
      if (req.method === 'DELETE') {
        await rm(file, { force: true });
        return answer(res, 200, { ok: true });
      }
      return answer(res, 405, { error: 'GET, PUT or DELETE' });
    } catch (e) {
      if (!res.headersSent) answer(res, 500, { error: e.code || 'failed' });
      else res.destroy();
    }
  };
}
/* a peer from the web server has been checked already. Without a connection to ask nobody gets in */
export const admitted = (ctx, h) => (req, res, peer) => {
  const a = peer ? { peer } : (ctx.get('connection')?.admit?.(req) ?? { rejection: 503 });
  return a.peer ? h(req, res, a.peer) : answer(res, a.rejection ?? 403, { error: 'not signed in to DSH' });
};
export function register(ctx, path, h) {
  for (const kind of ['exact', 'prefix'])
    ctx.effect(() => ctx.webServer.register({ kind, path, auth: 'required', handler: h }), `pixel-mascots: ${kind} ${path}`);
}
export const serve = ctx => register(ctx, ROUTE, admitted(ctx, handler()));
