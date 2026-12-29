/* News from the coding tools you switched on (main/tools.js): each has a mascot of its own that works while the tool works, calls
   you when it asks you something, and is happy when it is done. Everything follows from what the tools are at and what is on the
   screen right now, looked at twice a second. */
import { one } from '../../player/rules.js';
import { now } from '../../player/util.js';

/* the tools, and who works for them unless you choose somebody else */
export const TOOLS = {
  claude: { name: 'Claude', by: 'brick' },
  codex: { name: 'Codex', by: 'nimbo' },
  opencode: { name: 'OpenCode', by: 'nook' },
};
const LOOK = 500, // ms from one look at everything to the next
  THERE = 60000, // ms since you last did something here: nobody tells an empty room that it is done
  STAYS = 12000, // ms that news stays
  NEAR = 5; // so many times its own width: whoever stands there is happy too
/* what a chat looks like to you once you know of it */
const AFTER = { asks: 'work', done: '', failed: '' };
const between = (a, b) => a + Math.random() * (b - a);

/* list() what main/tools.js says   by(tool) who you chose for it, or nothing   focus: the focus timer, see focus.js */
export function createNews({ store, list, by, focus, say, desktop }) {
  const world = () => store.world,
    works = new Map(), // pet: when it goes on to something else, for those that do something for a tool now
    known = new Set(), // what has been told, until main/tools.js has heard of it too
    stands = new Map(); // tool: who does it while its own mascot isn't out
  const mark = l => `tool ${l.map(id).join()}`,
    asks = p => String(p.asking).startsWith('tool '),
    id = s => `${s.key} ${s.at}`,
    seen = s => {
      known.add(id(s));
      desktop.say('tools', s.key, s.at);
    };
  /* nobody is told anything while you can't see them, or don't want to */
  const shown = w =>
    !w.gone && !globalThis.document?.hidden && w.family.some(p => p.on && w.surface(p.on)) && ['off', 'still'].includes(w.mode());

  function who(tool) {
    const { family: pets } = world(),
      its = pets.find(p => p.id === (by(tool) || TOOLS[tool].by));
    if (its) return (stands.delete(tool), its);
    if (!pets.includes(stands.get(tool))) {
      const taken = [...stands.values(), ...Object.keys(TOOLS).map(x => pets.find(p => p.id === (by(x) || TOOLS[x].by)))],
        free = pets.filter(p => !taken.includes(p));
      stands.set(tool, one(free.length ? free : pets));
    }
    return stands.get(tool);
  }
  /* where: one folder, or the first of them and how many more */
  const where = l => {
    const all = [...new Set(l.map(s => s.folder).filter(Boolean))];
    return all.length > 1 ? say('toolMore', { name: all[0], n: all.length - 1 }) : all[0] || '';
  };
  const took = l => {
    const n = l.length === 1 ? Math.round(l[0].took / 60000) : 0;
    return n ? say(n > 1 ? 'toolTook' : 'toolTook1', { n }) : '';
  };
  /* what it is about in the first line, and where in the second */
  function tell(p, title, more, ...rest) {
    p.say(title, ...rest);
    const b = p.bubble,
      first = b?.firstChild;
    if (!first || !more) return;
    const line = document.createElement('span');
    line.className = 'pxm-where';
    line.textContent = more;
    first.after(line);
    p.placeBubble();
  }
  function done(p, tool, l) {
    const w = world(),
      failed = l.every(s => s.state === 'failed'),
      name = TOOLS[tool].name;
    l.forEach(seen);
    p.go(async () => {
      await p.down();
      tell(p, say(failed ? 'toolFailed' : 'toolDone', { name }), [where(l), took(l)].filter(Boolean).join(', '), null, STAYS);
      await p.act(failed ? 'failed' : 'done');
      await p.back();
    });
    if (failed || w.still) return;
    for (const q of w.family)
      if (q !== p && w.free(q) && !q.busy && q.key === p.key && Math.abs(q.x - p.x) < p.half * 2 * NEAR && q.pack.states.party)
        q.go(() => q.act('party'));
  }

  function look() {
    const w = world(),
      t = now();
    if (!w) return;
    const all = list();
    for (const x of known) if (!all.some(s => id(s) === x)) known.delete(x);
    const chats = shown(w) ? all.map(s => (known.has(id(s)) ? { ...s, state: AFTER[s.state] ?? s.state } : s)) : [],
      jobs = new Map(); // pet: { tool: chats }
    for (const tool of Object.keys(TOOLS)) {
      const l = chats.filter(s => s.tool === tool);
      if (!l.length) {
        stands.delete(tool);
        continue;
      }
      const p = who(tool);
      if (p) jobs.set(p, [...(jobs.get(p) || []), [tool, l]]);
    }
    for (const p of works.keys())
      if (!jobs.has(p)) {
        works.delete(p);
        if (w.family.includes(p)) p.react('idle');
      }
    for (const p of w.family) if (asks(p) && !jobs.has(p)) p.hush();
    for (const [p, its] of jobs) {
      const [tool, open] = its.map(([x, l]) => [x, l.filter(s => s.state === 'asks')]).find(([, l]) => l.length) || [];
      if (tool) {
        if (p.status !== 'waiting') p.react('waiting');
        works.set(p, 0);
        /* a letter it is just telling you about comes first */
        if ((!p.asking || (asks(p) && p.asking !== mark(open))) && !p.silent && !p.air)
          tell(
            p,
            say('toolAsks', { name: TOOLS[tool].name }),
            where(open),
            [[say('toolSeen'), () => open.forEach(seen)]],
            0,
            mark(open),
          );
        continue;
      }
      if (asks(p)) p.hush();
      /* While you focus only a question gets through. Whoever sits at the hourglass has something to do already */
      const busy = !focus.on && p !== focus.who && its.some(([, l]) => l.some(s => s.state === 'work'));
      if (busy) {
        const at = works.get(p);
        if (!['writing', 'thinking'].includes(p.status) || !at || t > at) {
          const next = p.status === 'writing' ? 'thinking' : 'writing';
          p.react(next);
          works.set(p, t + (next === 'writing' ? between(40000, 90000) : between(12000, 20000)));
        }
      } else if (works.has(p)) {
        works.delete(p);
        p.react('idle');
      }
      if (focus.on || t - w.touched > THERE || !w.free(p, true) || p.scene) continue;
      const over = its.map(([x, l]) => [x, l.filter(s => ['done', 'failed'].includes(s.state))]).find(([, l]) => l.length);
      if (over) done(p, ...over);
    }
  }
  const ticks = setInterval(look, LOOK);
  return { look, who, stop: () => clearInterval(ticks) };
}
