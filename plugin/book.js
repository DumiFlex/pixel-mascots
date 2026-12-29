/* Keeps the book of moments in the DSH home, <home>/pixel-mascots/book, so it is the same in every browser and after a restart.

     GET  /pixel-mascots/book        { moments, days }
     GET  /pixel-mascots/book/<id>   the pictures of one moment
     POST /pixel-mascots/book        [what, ...]: add, change, remove or day, as in journal.js

   Who gets in is decided as in files.js. journal.js looks at everything before it is written. */
import { join } from 'node:path';
import { admitted, answer, body, folder, refused, register } from './files.js';
import { journal } from './journal.js';

const MOST = 48 * 1024 * 1024, // of one moment with all its pictures
  DOES = ['add', 'change', 'remove', 'day'];
export const ROUTE = '/pixel-mascots/book';

export function handler(dir = () => join(folder(), 'book')) {
  let book = null; // opened when somebody asks for it
  return async (req, res, peer) => {
    try {
      const no = refused(req, peer);
      if (no) return answer(res, 403, { error: no });
      book ||= journal(dir());
      const id = new URL(req.url || '/', 'http://x').pathname.slice(ROUTE.length + 1);
      if (req.method === 'GET') {
        if (!id) return answer(res, 200, book.all());
        const film = book.film(id);
        return film ? answer(res, 200, film) : answer(res, 404, { error: 'not here' });
      }
      if (req.method !== 'POST' || id) return answer(res, 405, { error: 'GET, or POST to the book' });
      const bytes = await body(req, MOST);
      if (!bytes) {
        res.setHeader('connection', 'close');
        return answer(res, 413, { error: 'too large' });
      }
      let what, x;
      try {
        [what, ...x] = JSON.parse(bytes.toString('utf8'));
      } catch {
        return answer(res, 400, { error: 'no JSON' });
      }
      const object = v => !!v && typeof v === 'object' && !Array.isArray(v),
        fits = what === 'add' ? object(x[0]) : typeof x[0] === 'string' && (what === 'remove' || object(x[1]));
      if (!DOES.includes(what) || !fits) return answer(res, 400, { error: 'nothing the book knows' });
      return answer(res, 200, { ok: book[what](...x) !== false });
    } catch (e) {
      if (!res.headersSent) answer(res, 500, { error: e.code || 'failed' });
      else res.destroy();
    }
  };
}
export const serve = ctx => register(ctx, ROUTE, admitted(ctx, handler()));
