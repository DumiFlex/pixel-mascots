/* What a Linux desktop says over D-Bus, the line its programs talk on: how long you have been away, that the screen is locked,
   whether music plays, and on KDE where the windows are (kwin.js). Without it all of that stays quiet. */
import { createRequire } from 'node:module';
import { plays } from './plays.js';

const dbus = createRequire(import.meta.url)('dbus-native');
const PROPS = 'org.freedesktop.DBus.Properties',
  PLAYER = 'org.mpris.MediaPlayer2';

export async function join() {
  if (!process.env.DBUS_SESSION_BUS_ADDRESS) return null;
  const bus = dbus.sessionBus(),
    quiet = p => p.catch(() => null);
  bus.connection.on('error', () => {});
  const late = new Promise(ok => setTimeout(ok, 3000)); // one that lets nobody in may not even say so
  if (!(await Promise.race([quiet(bus.listNames()), late]))) return null;
  const call = (destination, path, face, member, signature, body) =>
      bus.invoke({ destination, path, interface: face, member, ...(signature && { signature, body }) }, { timeout: 3000 }),
    ask = (...a) => quiet(call(...a)),
    here = async name => !!(await quiet(bus.nameHasOwner(name)));
  const heard = []; // { face, member, fn }
  bus.connection.on('message', m => {
    if (m.type !== dbus.messageType.signal) return;
    for (const h of heard) if (h.face === m.interface && h.member === m.member) h.fn(m.body || [], m);
  });
  const on = async (face, member, fn) => {
    heard.push({ face, member, fn });
    await quiet(bus.addMatch(`type='signal',interface='${face}',member='${member}'`));
  };
  return { bus, call, ask, here, on };
}

/* seconds since you last did something. Under Wayland only the desktop knows */
export async function idler(line) {
  if (await line.here('org.gnome.Mutter.IdleMonitor'))
    return async () => {
      const ms = await line.ask(
        'org.gnome.Mutter.IdleMonitor',
        '/org/gnome/Mutter/IdleMonitor/Core',
        'org.gnome.Mutter.IdleMonitor',
        'GetIdletime',
      );
      return ms === null ? 0 : Number(ms) / 1000;
    };
  if (await line.here('org.freedesktop.ScreenSaver'))
    return async () =>
      (await line.ask(
        'org.freedesktop.ScreenSaver',
        '/org/freedesktop/ScreenSaver',
        'org.freedesktop.ScreenSaver',
        'GetSessionIdleTime',
      )) || 0;
  return async () => 0;
}

const LOCKS = ['org.freedesktop.ScreenSaver', 'org.gnome.ScreenSaver', 'org.cinnamon.ScreenSaver', 'org.xfce.ScreenSaver'];
export const locks = (line, tell) => Promise.all(LOCKS.map(s => line.on(s, 'ActiveChanged', ([on]) => tell(!!on))));

/* Is anything playing? Every player says so itself; what it plays isn't asked for */
export async function players(line, tell) {
  const now = plays(tell), // by the address of a player
    names = new Map(); // and what is there
  const owner = name =>
    line.ask('org.freedesktop.DBus', '/org/freedesktop/DBus', 'org.freedesktop.DBus', 'GetNameOwner', 's', [name]);
  const status = x => plain(x) === 'Playing';
  const meet = async name => {
    const id = await owner(name),
      s = await line.ask(name, '/org/mpris/MediaPlayer2', PROPS, 'Get', 'ss', [`${PLAYER}.Player`, 'PlaybackStatus']);
    if (!id) return;
    names.set(id, name.slice(PLAYER.length + 1));
    now.set(id, status(s), { id: names.get(id) });
  };
  await line.on(PROPS, 'PropertiesChanged', ([face, changed], m) => {
    if (face !== `${PLAYER}.Player`) return;
    const s = Array.isArray(changed) ? changed.find(([k]) => k === 'PlaybackStatus')?.[1] : changed?.PlaybackStatus;
    if (s === undefined) return;
    if (names.has(m.sender)) now.set(m.sender, status(s), { id: names.get(m.sender) });
  });
  await line.on('org.freedesktop.DBus', 'NameOwnerChanged', ([name, old, is]) => {
    if (!name.startsWith(`${PLAYER}.`)) return;
    if (old) {
      names.delete(old);
      now.gone(old);
    }
    if (is) meet(name);
  });
  for (const n of (await line.bus.listNames().catch(() => [])) || []) if (n.startsWith(`${PLAYER}.`)) await meet(n);
  now.say();
}
/* a value that says of what kind it is: the library gives it with or without that */
export const plain = x => (x && typeof x === 'object' ? dbus.variantValue(x) : x);
