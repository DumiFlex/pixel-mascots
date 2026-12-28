/* Where the coding tools you switched on leave word. It listens on this computer only, takes nothing without the secret that
   stands in the lines we wrote for them, and always answers with nothing: an answer could allow or refuse something. */
import { randomBytes, timingSafeEqual } from 'node:crypto';
import http from 'node:http';
import { TOOLS, read } from './tools.js';

const HOME = '127.0.0.1',
  HEADER = 'x-pixel-mascots',
  LARGEST = 8 * 1024 * 1024, // a message with a whole file in it. What is larger is let go
  FROM = 41000, // Windows gives out ports of its own from 49152 on
  PORTS = 7000;

export const cleanEar = raw =>
  Number.isInteger(raw?.port) && raw.port > 1023 && raw.port < 65536 && /^[0-9a-f]{32}$/.test(raw.secret)
    ? { port: raw.port, secret: raw.secret }
    : null;

/* heard(message) gets what tools.js makes of it */
export function createEar(heard) {
  let server = null;
  const serve = secret => (q, r) => {
    const mine = Buffer.from(secret),
      theirs = Buffer.from(String(q.headers[HEADER] || '')),
      tool = TOOLS.find(x => q.url === `/${x}`),
      end = () => r.writeHead(204, { connection: 'close' }).end();
    if (!tool || !['PUT', 'POST'].includes(q.method) || mine.length !== theirs.length || !timingSafeEqual(mine, theirs)) {
      q.resume();
      return end();
    }
    let parts = [],
      size = 0;
    q.on('data', d => {
      size += d.length;
      if (size > LARGEST) parts = [];
      else parts.push(d);
    });
    q.on('error', () => {});
    q.on('end', () => {
      end();
      if (size > LARGEST) return;
      try {
        const x = read(tool, JSON.parse(Buffer.concat(parts).toString('utf8')));
        if (x) heard(x);
      } catch {
        /* no message of theirs */
      }
    });
    return undefined;
  };
  const listen = ({ port, secret }) =>
    new Promise(ok => {
      const s = http.createServer({ requestTimeout: 10000 }, serve(secret));
      s.on('error', () => (server === s && (server = null), ok(false)));
      s.listen(port, HOME, () => {
        server?.close();
        server = s;
        ok(true);
      });
    });
  return {
    get on() {
      return !!server;
    },
    /* on this port again, with this secret. false when another program has it now */
    open: at => (server ? Promise.resolve(true) : listen(at)),
    /* somewhere new: { port, secret }, or null when nothing is free */
    async settle() {
      for (let n = 0; n < 20; n++) {
        const at = { port: FROM + Math.floor(Math.random() * PORTS), secret: randomBytes(16).toString('hex') };
        if (await listen(at)) return at;
      }
      return null;
    },
    close() {
      server?.close();
      server = null;
    },
  };
}
