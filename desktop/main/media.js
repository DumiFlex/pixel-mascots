/* Is anything playing? Runs in a process of its own, because the library waits for Windows and would hold up everything else.
   It says whether, and whether out of a program for music or for watching (plays.js), and nothing more: not what is playing. */
import { createRequire } from 'node:module';
import { plays } from './plays.js';

const PLAYING = 4,
  VIDEO = 2,
  { SMTCMonitor } = createRequire(import.meta.url)('@coooookies/windows-smtc-monitor'),
  monitor = new SMTCMonitor(),
  now = plays(is => process.parentPort.postMessage(is)),
  take = (id, p) => now.set(id, p?.playbackStatus === PLAYING, { video: p?.playbackType === VIDEO });
monitor.on('session-playback-changed', take);
monitor.on('session-added', (id, m) => take(id, m?.playback));
monitor.on('session-removed', id => now.gone(id));
for (const s of monitor.sessions) take(s.sourceAppId, s.playback);
now.say();
