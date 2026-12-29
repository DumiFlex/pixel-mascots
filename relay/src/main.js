import { createRelay } from './server.js';

const { PORT = 8787, PROXIES = 1 } = process.env,
  relay = createRelay({ proxies: Number(PROXIES), log: s => console.log(new Date().toISOString(), s) });
console.log(`listening on ${await relay.listen(Number(PORT), '0.0.0.0')}`);
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => relay.stop().then(() => process.exit(0)));
