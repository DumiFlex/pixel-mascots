/* What the coding tools are at, from the little they tell: a chat is at work, asks you something, or is done. Of every message
   only what happened, which chat it was and the name of its folder are kept; the rest is never looked at. Without Windows and
   without Electron, tested in test/tools.test.mjs. */
export const TOOLS = ['claude', 'codex', 'opencode'];

const ASKED = 3000, // ms a question has to stand before anybody is called: you may be answering it already
  WORTH = 15000, // ms: whatever is over sooner you have seen yourself
  LATE = 3000, // ms after the end in which word of a tool call can still come in: they don't arrive in order
  QUICK = 1000,
  SILENT = 30 * 60000, // ms without a word: then nobody looks busy for it anymore
  GONE = 12 * 3600000, // ms without a word: forgotten
  OVER = 2 * 3600000, // ms: older news than that is none
  MOST = 60; // chats

/* a question that comes as a note, and the note that nothing goes on */
const ASKS = ['permission_prompt', 'elicitation_dialog', 'elicitation_url_dialog', 'agent_needs_input'];
const helps = l => Array.isArray(l) && l.some(x => x?.status === 'running' && /agent|workflow/.test(x.type));
const HOOKS = {
  UserPromptSubmit: () => 'work',
  PreToolUse: () => 'asks', // we only hear of the tools that are a question
  PermissionRequest: () => 'asks',
  Notification: x => (ASKS.includes(x.notification_type) ? 'asks' : x.notification_type === 'idle_prompt' ? 'idle' : ''),
  PostToolUse: () => 'tool',
  PostToolUseFailure: () => 'tool',
  /* it has answered, but helpers of its own go on in the background, and then it comes back to it */
  Stop: x => (helps(x.background_tasks) ? 'tool' : 'done'),
  StopFailure: () => 'failed',
  Interrupt: () => 'stopped',
  SessionEnd: () => 'gone',
};
/* what our own file in OpenCode sends, see hooks.js */
const PLUGIN = ['work', 'asks', 'tool', 'done', 'failed', 'stopped', 'gone'];
const text = x => (typeof x === 'string' ? x.slice(0, 300) : '');
/* the last part of a path, whichever way its lines lean */
export const folderOf = path =>
  text(path)
    .split(/[\\/]+/)
    .filter(Boolean)
    .at(-1)
    ?.replace(/\p{Cc}/gu, '')
    .slice(0, 60) || '';
/* a message as it came, as { tool, id, folder, kind, helper, long }, or null when there is nothing in it for us */
export function read(tool, x) {
  if (!TOOLS.includes(tool) || !x || typeof x !== 'object') return null;
  const kind =
      tool === 'opencode'
        ? PLUGIN.find(k => k === x.kind)
        : Object.hasOwn(HOOKS, x.hook_event_name) && HOOKS[x.hook_event_name](x),
    id = text(x.session_id);
  if (!kind || !id) return null;
  return { tool, id, folder: folderOf(x.cwd), kind, helper: !!x.agent_id, long: Number(x.duration_ms) || 0 };
}

export function createTools() {
  const chats = new Map(); // tool and id: { key, tool, folder, state, since, at, asked, ended }
  const hear = ({ tool, id, folder, kind, helper, long = 0 }, t) => {
    const key = `${tool} ${id}`;
    let s = chats.get(key);
    if (kind === 'gone') {
      /* closed right after its answer: that is still news */
      if (s && !['done', 'failed'].includes(s.state)) chats.delete(key);
      return;
    }
    /* A helper that comes to an end is not the end. What it asks is asked in the name of the chat, and is answered when one of
       its tools goes on */
    if (helper && kind !== 'asks' && !(kind === 'tool' && s?.state === 'asks')) {
      if (s) s.at = t;
      return;
    }
    if (!s) {
      if (kind === 'idle') return;
      /* an end is the first we hear when it began before anybody listened */
      const ends = !['work', 'asks', 'tool'].includes(kind);
      chats.set(key, (s = { key, tool, folder, state: ends ? 'stopped' : 'work', since: t, at: t, ended: t }));
      if (chats.size > MOST) chats.delete([...chats.values()].sort((a, b) => a.at - b.at)[0].key);
    }
    const over = ['done', 'failed', 'stopped'].includes(s.state);
    if (kind === 'tool' && over && t - s.ended < LATE) return;
    /* what was running already when it asked, beside it, is no answer */
    if (kind === 'tool' && s.state === 'asks' && long && t - long < s.asked) return;
    /* a short answer can overtake the question it belongs to */
    if (kind === 'work' && t - s.early < QUICK) return;
    if (over && ['done', 'failed', 'stopped'].includes(kind)) s.early = t;
    s.at = t;
    if (folder) s.folder = folder;
    if (['work', 'tool'].includes(kind)) {
      if (over) s.since = t;
      s.state = 'work';
    } else if (kind === 'asks') {
      if (over) s.since = t;
      if (s.state !== 'asks') Object.assign(s, { state: 'asks', asked: t, known: false });
    } else if (kind === 'idle') {
      if (!over) Object.assign(s, { state: 'stopped', ended: t });
    } else if (!over) Object.assign(s, { state: kind, ended: t });
  };
  return {
    hear,
    /* nothing more of this tool: you switched it off */
    forget(tool) {
      for (const [k, s] of chats) if (s.tool === tool) chats.delete(k);
    },
    /* you know of this one: of a question, then it looks at work again until the next, or of an end */
    seen(key, at) {
      const s = chats.get(key);
      if (s?.state === 'asks' && s.asked === at) s.known = true;
      else if (['done', 'failed'].includes(s?.state) && s.ended === at) s.state = 'stopped';
    },
    /* what is to be seen of it now, the oldest first: [{ key, tool, folder, state: work, asks, done or failed, at, took }].
       at: since when it is like that, so the same news is known again; took: ms it was at it */
    look(t) {
      for (const [k, s] of chats) if (t - s.at > GONE) chats.delete(k);
      return [...chats.values()]
        .filter(s =>
          s.state === 'work'
            ? t - s.at < SILENT
            : s.state === 'asks'
              ? true
              : s.state !== 'stopped' && t - s.ended < OVER && s.ended - s.since >= WORTH,
        )
        .map(({ key, tool, folder, state, since, asked, known, ended }) => {
          const now = state === 'asks' && (known || t - asked < ASKED) ? 'work' : state;
          return {
            key,
            tool,
            folder,
            state: now,
            at: now === 'work' ? since : now === 'asks' ? asked : ended,
            took: ['done', 'failed'].includes(now) ? ended - since : 0,
          };
        })
        .sort((a, b) => a.at - b.at);
    },
  };
}
