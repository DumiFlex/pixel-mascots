/* The mascots on the pinboard. They are in a repository of their own, so a new one is online as soon as it has been looked at:
   https://github.com/DumiFlex/pixel-mascots-board. Its website is beside this one, at the same host. */
const HOME = 'https://dumiflex.github.io/pixel-mascots-board/';
export const REPO = 'https://github.com/DumiFlex/pixel-mascots-board';
/* what a mascot can be, as the form there asks it */
export const KINDS = { animal: 'Animals', monster: 'Monsters', robot: 'Robots', else: 'Something else' };

/* npm start can show a board of this computer: board.html?board=/folder/ */
const own = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('board'),
  at = own ? new URL(own, location.href).href : HOME;
const whole = (v, most) => Number.isInteger(v) && v >= 0 && v <= most,
  words = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');

/* only what this page can draw, whatever is in the list */
const clean = x => {
  const p = x?.picture;
  if (!/^[a-z][a-z0-9-]{0,30}$/.test(x?.id) || !p || ![p.w, p.h].every(v => whole(v, 160) && v)) return null;
  if (!whole(p.frames, 60) || !p.frames || !Array.isArray(p.feet) || !p.feet.every(v => whole(v, 200))) return null;
  return {
    id: x.id,
    name: words(x.name, 24) || x.id,
    by: words(x.by, 60),
    about: words(x.about, 120),
    kind: Object.hasOwn(KINDS, x.kind) ? x.kind : 'else',
    issue: whole(x.issue, 1e7) ? x.issue : 0,
    picture: { w: p.w, h: p.h, frames: p.frames, feet: p.feet, ms: Array.from({ length: p.frames }, (_, i) => Math.min(5000, Math.max(40, +p.ms?.[i] || 150))) },
    src: `${at}mascots/${x.id}.png?${encodeURIComponent(words(x.stamp, 20))}`,
    file: `${at}mascots/${x.id}.mascot?${encodeURIComponent(words(x.stamp, 20))}`,
  };
};
/* newest first. Throws when the board can't be reached */
export async function list() {
  const r = await fetch(`${at}list.json`, { cache: 'no-cache', signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`the board answered ${r.status}`);
  const l = (await r.json()).mascots;
  return (Array.isArray(l) ? l : []).map(clean).filter(Boolean);
}
export async function bytes(x) {
  const r = await fetch(x.file, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`the board answered ${r.status}`);
  return new Uint8Array(await r.arrayBuffer());
}
