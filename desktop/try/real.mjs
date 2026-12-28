/* Tries the news from coding tools with the real Claude Code and OpenCode of this computer:
     node desktop/try/real.mjs [claude] [opencode]      where they are, when they aren't on the path
   Both get a home of their own and a stand-in for the model that runs right here, so your settings, your accounts and your chats
   stay out of it. Nothing opens, and the app itself isn't needed: this listens the way it does. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createEar } from '../main/ear.js';
import { createHooks } from '../main/hooks.js';
import { read } from '../main/tools.js';
import { check, failed, until, wait } from './kit.mjs';

const [claude = 'claude', opencode = 'opencode'] = process.argv.slice(2),
  windows = process.platform === 'win32',
  home = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-real-')),
  work = path.join(home, 'tax-tool');
for (const d of ['tax-tool', '.claude', '.config/opencode']) fs.mkdirSync(path.join(home, d), { recursive: true });

/* the model: it says Hello, and when it is asked for a file it wants to run a command first */
const model = http.createServer((q, r) => {
  let s = '';
  q.on('data', d => (s += d)).on('end', () => {
    let j = {};
    try {
      j = JSON.parse(s);
    } catch {} // a question without a body
    const send = (type, l) => (r.setHeader('content-type', type), r.end(l));
    if (q.url.includes('/v1/messages')) {
      if (q.url.includes('count_tokens')) return send('application/json', '{"input_tokens":5}');
      const usage = { input_tokens: 5, output_tokens: 1 },
        all = { id: 'm1', type: 'message', role: 'assistant', model: j.model, usage };
      if (!j.stream)
        return send(
          'application/json',
          JSON.stringify({ ...all, content: [{ type: 'text', text: 'Hello.' }], stop_reason: 'end_turn' }),
        );
      const parts = [
        { type: 'message_start', message: { ...all, content: [], stop_reason: null } },
        { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } },
        { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Hello.' } },
        { type: 'content_block_stop', index: 0 },
        { type: 'message_delta', delta: { stop_reason: 'end_turn' }, usage },
        { type: 'message_stop' },
      ];
      return send('text/event-stream', parts.map(x => `event: ${x.type}\ndata: ${JSON.stringify(x)}\n\n`).join(''));
    }
    const { messages = [], tools } = j,
      runs = tools?.length && messages.at(-1)?.role !== 'tool' && JSON.stringify(messages).includes('a file'),
      call = {
        index: 0,
        id: 'c1',
        type: 'function',
        function: { name: 'bash', arguments: '{"command":"echo ok","description":"x"}' },
      },
      part = (delta, finish_reason = null) =>
        `data: ${JSON.stringify({ id: '1', object: 'chat.completion.chunk', created: 1, model: 'm', choices: [{ index: 0, delta, finish_reason }] })}\n\n`;
    send(
      'text/event-stream',
      part({ role: 'assistant', ...(runs ? { tool_calls: [call] } : { content: 'Hello.' }) }) +
        part({}, runs ? 'tool_calls' : 'stop') +
        'data: [DONE]\n\n',
    );
  });
});
await new Promise(ok => model.listen(0, '127.0.0.1', ok));
const at = `http://127.0.0.1:${model.address().port}`;

let heard = [];
const ear = createEar((...x) => {
    const e = x.length > 1 ? read(...x) : x[0];
    if (e) heard.push(`${e.kind} ${e.folder}`);
  }),
  hooks = createHooks({ home, env: {} }),
  own = {
    HOME: home,
    USERPROFILE: home,
    CLAUDE_CONFIG_DIR: path.join(home, '.claude'),
    ANTHROPIC_BASE_URL: at,
    ANTHROPIC_API_KEY: 'none',
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1',
    XDG_CONFIG_HOME: path.join(home, '.config'),
    XDG_DATA_HOME: path.join(home, 'data'),
    XDG_STATE_HOME: path.join(home, 'state'),
    XDG_CACHE_HOME: path.join(home, 'cache'),
    OPENCODE_DISABLE_MODELS_FETCH: '1',
    NO_PROXY: '127.0.0.1',
    no_proxy: '127.0.0.1',
  },
  /* on Windows a tool from npm is a .cmd, and only a shell runs that */
  run = (file, args) => {
    const shell = windows && !/\.exe$/i.test(file),
      env = { ...process.env, ...own };
    for (const k of Object.keys(env)) if (/^(CLAUDECODE|CLAUDE_CODE_(?!DISABLE)|ANTHROPIC_AUTH)/.test(k)) delete env[k];
    const p = spawn(shell ? `"${file}"` : file, args, {
      cwd: work,
      env,
      shell,
      windowsHide: true,
      detached: !windows,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    p.said = '';
    for (const s of [p.stdout, p.stderr]) s.on('data', d => (p.said += d));
    p.on('error', e => (p.said += e.message));
    p.over = new Promise(ok => p.on('close', ok));
    return p;
  },
  end = p => {
    if (p.exitCode !== null) return;
    if (windows) return spawn('taskkill', ['/pid', String(p.pid), '/t', '/f'], { windowsHide: true });
    process.kill(-p.pid, 'SIGKILL');
  };
const spot = await ear.settle();
hooks.add('claude', spot);
hooks.add('opencode', spot);

/* ---- Claude Code ---- */
const c = run(claude, ['-p', 'hi']);
const late = setTimeout(() => end(c), 60000);
const code = await c.over;
clearTimeout(late);
await wait(500);
check('Claude Code answers', code === 0 && c.said.includes('Hello'), c.said.trim().slice(0, 300));
check(
  'and we heard it begin and end, and in which folder',
  heard[0] === 'work tax-tool' && heard.includes('done tax-tool'),
  heard,
);

/* ---- OpenCode, version 1 ---- */
fs.writeFileSync(
  path.join(home, '.config/opencode/opencode.json'),
  JSON.stringify({
    model: 'here/m',
    small_model: 'here/m',
    autoupdate: false,
    share: 'disabled',
    permission: { bash: 'ask' },
    provider: {
      here: {
        npm: '@ai-sdk/openai-compatible',
        name: 'here',
        options: { baseURL: `${at}/v1`, apiKey: 'none' },
        models: { m: { name: 'm' } },
      },
    },
  }),
);
heard = [];
const port = 41999,
  o = run(opencode, ['serve', '--port', String(port), '--print-logs']),
  ask = async (where, body) => {
    const r = await fetch(`http://127.0.0.1:${port}${where}`, {
        method: body ? 'POST' : 'GET',
        headers: { 'content-type': 'application/json' },
        body: body && JSON.stringify(body),
        signal: AbortSignal.timeout(20000),
      }),
      s = await r.text();
    return s ? JSON.parse(s) : null;
  };
try {
  /* the first start with a file in its plugins takes long: it fetches a package of its own before */
  check('OpenCode starts', !!(await until(() => ask('/session'), 240000)));
  const { id } = await ask('/session', {});
  await ask(`/session/${id}/prompt_async`, { parts: [{ type: 'text', text: 'make a file' }] });
  const asks = await until(async () => (await ask('/permission'))[0], 40000);
  await wait(500);
  check('it asks, and we heard that', !!asks && heard.join() === 'work tax-tool,asks tax-tool', heard);
  if (asks) await ask(`/permission/${asks.id}/reply`, { reply: 'once' });
  await until(async () => heard.some(x => x.startsWith('done')), 20000);
  check('answered, it goes on and is done', heard.slice(2).join() === 'tool tax-tool,done tax-tool', heard);
} catch (e) {
  console.error(e);
  failed.push(String(e));
}
end(o);
await Promise.race([o.over, wait(5000)]);
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
