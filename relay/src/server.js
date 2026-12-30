/* The line itself: who may connect, how much they may say, and noticing when somebody is gone. */
import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';
import { createRooms } from './rooms.js';

export const LIMITS = {
  size: 8192, // bytes in a message
  burst: 40, // messages at once, and
  rate: 5, // as many more every second. What is over that is dropped
  much: 400, // and whoever goes on and on is hung up on
  address: 12, // lines from one address: a family, or an office
  all: 2000,
  hello: 10_000, // ms to say who you are
  beat: 15_000, // ms between two looks whether somebody is still there
};

/* proxies: how many of our own stand in front. The address is the one the outermost of them has written down; what stands
   further left in that line anybody could have made up */
export function addressOf(req, proxies = 0) {
  const l = String(req.headers['x-forwarded-for'] || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  return (proxies && l[l.length - proxies]) || req.socket.remoteAddress || '';
}

export function createRelay({ proxies = 0, limits = {}, log = () => {} } = {}) {
  const max = { ...LIMITS, ...limits },
    rooms = createRooms(),
    from = new Map(), // address: lines
    wss = new WebSocketServer({ noServer: true, maxPayload: max.size, perMessageDeflate: false });
  const http = createServer((req, res) => {
    const ok = req.url === '/health';
    res.writeHead(ok ? 200 : 404, { 'content-type': 'text/plain', 'cache-control': 'no-store' });
    res.end(ok ? 'ok' : 'Nothing to see here. This is where pixel mascots visit each other.');
  });
  http.on('upgrade', (req, socket, head) => {
    socket.on('error', () => {});
    const a = addressOf(req, proxies),
      no = why => socket.end(`HTTP/1.1 ${why}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`);
    if (new URL(req.url, 'http://x').pathname !== '/v1') return no('404 Not Found');
    if (wss.clients.size >= max.all || (from.get(a) || 0) >= max.address) return no('429 Too Many Requests');
    wss.handleUpgrade(req, socket, head, ws => {
      from.set(a, (from.get(a) || 0) + 1);
      ws.on('close', () => (from.get(a) > 1 ? from.set(a, from.get(a) - 1) : from.delete(a)));
      talk(ws);
    });
  });
  function talk(ws) {
    let who = null,
      left = max.burst,
      at = Date.now();
    ws.alive = true;
    const late = setTimeout(() => who || ws.close(4001, 'hello'), max.hello);
    ws.on('pong', () => (ws.alive = true));
    ws.on('error', () => {});
    ws.on('close', () => {
      clearTimeout(late);
      who?.leave();
    });
    ws.on('message', (data, binary) => {
      const t = Date.now();
      left = Math.min(max.burst, left + ((t - at) / 1000) * max.rate) - 1;
      at = t;
      if (left < -max.much || binary) return ws.close(4002, 'too much');
      if (left < 0) return;
      let m;
      try {
        m = JSON.parse(data);
      } catch {
        return ws.close(4003, 'what?');
      }
      if (who) return who.hear(m);
      who = rooms.join(
        m,
        x => ws.readyState === ws.OPEN && ws.send(JSON.stringify(x)),
        () => ws.close(4004, 'again'),
      );
      if (!who) ws.close(4001, 'hello');
    });
  }
  const beat = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.alive) {
        ws.terminate();
        continue;
      }
      ws.alive = false;
      ws.ping();
    }
  }, max.beat);
  /* how many, once an hour, and nothing else: no codes and no addresses */
  const count = setInterval(() => log(`${rooms.count.people} here, ${rooms.count.rooms} rooms`), 3_600_000);
  return {
    http,
    rooms,
    listen: (port, host) => new Promise(ok => http.listen(port, host, () => ok(http.address().port))),
    stop() {
      clearInterval(beat);
      clearInterval(count);
      for (const ws of wss.clients) ws.close(1001);
      setTimeout(() => (wss.clients.forEach(ws => ws.terminate()), http.closeAllConnections()), 500);
      return new Promise(ok => http.close(ok));
    },
  };
}
