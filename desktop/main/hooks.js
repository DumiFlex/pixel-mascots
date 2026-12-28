/* The lines in the settings of a coding tool that let it leave word here. They are written when you switch the tool on, after a
   copy of the file, and exactly these are taken out again when you switch it off. They only ever tell: none of them can allow or
   refuse anything. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const MARK = 'X-Pixel-Mascots',
  COPY = '.before-pixel-mascots';
const EVENTS = {
  claude: [
    ['UserPromptSubmit'],
    ['PreToolUse', 'AskUserQuestion|ExitPlanMode'],
    ['Notification', 'permission_prompt|elicitation_dialog|elicitation_url_dialog|agent_needs_input|idle_prompt'],
    ['PostToolUse'],
    ['PostToolUseFailure'],
    ['Stop'],
    ['StopFailure'],
    ['Interrupt'],
    ['SessionEnd'],
  ],
  codex: [['UserPromptSubmit'], ['PermissionRequest'], ['PostToolUse'], ['Stop'], ['Interrupt'], ['SessionEnd']],
};
/* Codex drops what still runs when it closes, so it has to wait for these. It takes them a few hundredths of a second */
const WAITS = { claude: ['SessionEnd'], codex: ['Stop', 'Interrupt', 'SessionEnd'] };

/* what OpenCode reads in when it starts */
const plugin = ({
  port,
  secret,
}) => `/* Written by the Pixel Mascots app, which takes it away again when you switch OpenCode off there.
   It tells the app on this computer when a chat is at work, asks you something or is done, and in which folder. Nothing else. */
import http from 'node:http';
const KINDS = {
  'session.execution.started': 'work',
  'permission.asked': 'asks',
  'form.created': 'asks',
  'permission.replied': 'tool',
  'form.replied': 'tool',
  'form.cancelled': 'tool',
  'session.execution.succeeded': 'done',
  'session.execution.failed': 'failed',
  'session.execution.interrupted': 'stopped',
  'session.deleted': 'gone',
};
/* the same in OpenCode 1, where a chat is busy or idle */
const FIRST = {
  'permission.asked': 'asks',
  'question.asked': 'asks',
  'permission.replied': 'tool',
  'question.replied': 'tool',
  'question.rejected': 'tool',
  'session.deleted': 'gone',
};
const tell = body => {
  const q = http.request({
    host: '127.0.0.1',
    port: ${port},
    path: '/opencode',
    method: 'POST',
    timeout: 2000,
    headers: { '${MARK}': '${secret}' },
  });
  q.on('error', () => {});
  q.on('timeout', () => q.destroy());
  q.on('response', r => r.resume());
  q.end(JSON.stringify(body));
};
export default {
  id: 'pixel-mascots-news',
  async setup(ctx) {
    if (!ctx.event?.subscribe) return;
    const known = new Map();
    const about = async id => {
      if (!known.has(id)) known.set(id, await ctx.session.get({ sessionID: id }).catch(() => null));
      return known.get(id);
    };
    (async () => {
      for await (const e of ctx.event.subscribe()) {
        const kind = KINDS[e.type],
          id = e.data?.sessionID || e.data?.form?.sessionID;
        if (!kind || !id) continue;
        const s = await about(id);
        /* a helper asks in the name of the chat it works for */
        tell({ kind, session_id: s?.parentID || id, cwd: s?.location?.directory, agent_id: s?.parentID });
      }
    })().catch(() => {});
  },
  async server({ client, directory }) {
    const known = new Map(),
      ends = new Map(); // chats at work: how they would end now
    const about = async id => {
      if (!known.has(id)) known.set(id, await client.session.get({ path: { id } }).then(r => r.data, () => null));
      return known.get(id);
    };
    const what = (type, id, x) => {
      if (type === 'session.error' && ends.has(id)) ends.set(id, x.error?.name === 'MessageAbortedError' ? 'stopped' : 'failed');
      if (type !== 'session.status') return FIRST[type];
      const end = ends.get(id);
      if (x.status?.type === 'idle') return (ends.delete(id), end);
      ends.set(id, end || 'done');
      return end ? '' : 'work';
    };
    return {
      event: async ({ event: e }) => {
        const x = e.properties || {},
          id = x.sessionID,
          kind = id && what(e.type, id, x);
        if (!kind) return;
        const s = await about(id);
        tell({ kind, session_id: s?.parentID || id, cwd: s?.directory || directory, agent_id: s?.parentID });
      },
    };
  },
};
`;

/* home, env, windows: for tests */
export function createHooks({ home = os.homedir(), env = process.env, windows = process.platform === 'win32' } = {}) {
  const at = {
      claude: env.CLAUDE_CONFIG_DIR || path.join(home, '.claude'),
      codex: env.CODEX_HOME || path.join(home, '.codex'),
      opencode: path.join(env.XDG_CONFIG_HOME || path.join(home, '.config'), 'opencode'),
    },
    file = {
      claude: path.join(at.claude, 'settings.json'),
      codex: path.join(at.codex, 'hooks.json'),
      opencode: path.join(at.opencode, 'plugins', 'pixel-mascots-news.js'),
    },
    curl = windows ? path.join(env.SystemRoot || 'C:\\Windows', 'System32', 'curl.exe') : 'curl';
  const words = (tool, { port, secret }) => [
    ...['-s', '-m', '2', '--noproxy', '127.0.0.1', '-H'],
    `${MARK}:${secret}`,
    ...['-T', '-', `http://127.0.0.1:${port}/${tool}`],
  ];
  const hook = (tool, event, ear) => {
    const waits = WAITS[tool].includes(event),
      more = { ...(waits ? {} : { async: true }), timeout: ['Interrupt', 'SessionEnd'].includes(event) ? 3 : 5 };
    if (tool === 'claude') return { type: 'command', command: curl, args: words(tool, ear), ...more };
    /* Codex hands a line to a shell. Nobody listening is no failure, or it would say so. This one reads the same in all of them */
    const line = [curl, ...words(tool, ear)].join(' ');
    return { type: 'command', command: windows ? `cmd.exe /d /c "${line} & exit 0"` : `${line}; exit 0`, ...more };
  };
  /* our part of the file */
  const lines = (tool, ear) =>
    Object.fromEntries(
      EVENTS[tool].map(([event, matcher]) => [event, [{ ...(matcher && { matcher }), hooks: [hook(tool, event, ear)] }]]),
    );

  const thing = x => !!x && typeof x === 'object' && !Array.isArray(x),
    ours = x => thing(x) && JSON.stringify([x.command, x.args]).includes(`${MARK}:`);
  /* the text of a file, '' when there is none */
  const text = f => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
  /* what stands in it. Throws when it is something we can't read: then it is left alone */
  const parse = s => {
    const x = s.trim() ? JSON.parse(s.replace(/^\uFEFF/, '')) : {};
    if (!thing(x) || (x.hooks !== undefined && !thing(x.hooks)) || Object.values(x.hooks || {}).some(l => !Array.isArray(l)))
      throw new Error('not the settings we know');
    return x;
  };
  /* written the way it was: its indent, its line ends, its mark at the start */
  const write = (f, x, like) => {
    const indent = /\n([ \t]+)"/.exec(like)?.[1] || 2,
      crlf = like.includes('\r\n'),
      s = `${JSON.stringify(x, null, indent)}${!like || /\n\s*$/.test(like) ? '\n' : ''}`;
    put(f, `${like.startsWith('\uFEFF') ? '\uFEFF' : ''}${crlf ? s.replaceAll('\n', '\r\n') : s}`);
  };
  /* never half a file. A link stays a link */
  const put = (f, s) => {
    const real = fs.existsSync(f) ? fs.realpathSync(f) : f,
      next = `${real}.pixel-mascots-new`;
    fs.mkdirSync(path.dirname(real), { recursive: true });
    fs.writeFileSync(next, s, fs.existsSync(real) ? { mode: fs.statSync(real).mode } : {});
    fs.renameSync(next, real);
  };
  const without = x => {
    const hooks = {};
    for (const [event, l] of Object.entries(x.hooks || {})) {
      const rest = l
        .map(g => (Array.isArray(g?.hooks) && g.hooks.some(ours) ? { ...g, hooks: g.hooks.filter(q => !ours(q)) } : g))
        .filter((g, i) => g === l[i] || g.hooks.length);
      if (rest.length || !l.length) hooks[event] = rest;
    }
    const { hooks: was, ...more } = x;
    return was && (Object.keys(hooks).length || !Object.keys(was).length) ? { ...x, hooks } : more;
  };
  const withOurs = (tool, x, ear) => {
    const base = without(x),
      hooks = { ...base.hooks };
    for (const [event, l] of Object.entries(lines(tool, ear))) hooks[event] = [...(hooks[event] || []), ...l];
    return { ...base, hooks };
  };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  return {
    file,
    /* is the tool on this computer? */
    here: tool => fs.existsSync(at[tool]),
    /* do our lines stand there, and do they lead here? */
    on(tool, ear) {
      try {
        const s = text(file[tool]);
        if (!s.includes(MARK)) return false;
        if (tool === 'opencode') return !!ear && s === plugin(ear);
        if (!ear) return false;
        const { hooks } = parse(s);
        return Object.entries(lines(tool, ear)).every(([event, [mine]]) => hooks[event]?.some(g => same(g, mine)));
      } catch {
        return false;
      }
    },
    /* what would be written, to look at first */
    lines: (tool, ear = { port: 41000, secret: '…' }) =>
      tool === 'opencode' ? plugin(ear) : JSON.stringify({ hooks: lines(tool, ear) }, null, 2),
    /* both throw when the file can't be read or written, and then it is as it was */
    add(tool, ear) {
      const f = file[tool];
      if (tool === 'opencode') return put(f, plugin(ear));
      const was = text(f),
        x = parse(was);
      if (was && !was.includes(MARK)) put(f + COPY, was);
      return write(f, withOurs(tool, x, ear), was);
    },
    remove(tool) {
      const f = file[tool],
        was = text(f);
      if (!was.includes(MARK)) return;
      if (tool === 'opencode') return void fs.rmSync(f);
      const left = without(parse(was)),
        copy = text(f + COPY);
      /* nothing else has changed since: the very same file as before */
      if (copy && same(without(withOurs(tool, parse(copy), {})), left)) {
        put(f, copy);
        fs.rmSync(f + COPY);
      } else if (!copy && !Object.keys(left).length) fs.rmSync(f);
      else write(f, left, was);
    },
  };
}
