/* News from the coding tools: what the app makes of what they tell, the lines it writes for them, and the ear they reach */
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createEar, cleanEar } from '../desktop/main/ear.js';
import { createHooks } from '../desktop/main/hooks.js';
import { createTools, folderOf, read } from '../desktop/main/tools.js';

const EAR = { port: 41234, secret: 'ab'.repeat(16) },
  SEC = 1000,
  MIN = 60000,
  claude = (event, more) => read('claude', { session_id: 's1', cwd: 'D:\\Dev\\tax-tool', hook_event_name: event, ...more });
/* [seconds, event, more] one after the other, and what is to be seen after that */
function told(list, after) {
  const x = createTools();
  let t = 0;
  for (const [s, event, more] of list) {
    const m = claude(event, more);
    if (m) x.hear(m, (t = s * SEC));
  }
  return x.look(after === undefined ? t : after * SEC).map(q => [q.state, Math.round(q.took / SEC)]);
}
const ask = { notification_type: 'permission_prompt' };

test('of a message only what happened, the chat and the name of its folder are kept', () => {
  assert.deepEqual(claude('Stop', { last_assistant_message: 'secret', transcript_path: 'C:\\x' }), {
    tool: 'claude',
    id: 's1',
    folder: 'tax-tool',
    kind: 'done',
    helper: false,
    long: 0,
  });
  for (const x of [null, 3, {}, { session_id: 's', hook_event_name: 'constructor' }, { hook_event_name: 'Stop' }])
    assert.equal(read('claude', x), null);
  assert.equal(read('else', { session_id: 's', hook_event_name: 'Stop' }), null);
  assert.equal(claude('Notification', { notification_type: 'auth_success' }), null);
  assert.deepEqual(['/home/me/site/', 'C:\\', '', null, 'a\u0007b'].map(folderOf), ['site', 'C:', '', '', 'ab']);
});

test('at work, then done, and how long it took', () => {
  assert.deepEqual(told([[0, 'UserPromptSubmit']]), [['work', 0]]);
  const all = [
    [0, 'UserPromptSubmit'],
    [40, 'PostToolUse'],
    [90, 'Stop'],
  ];
  assert.deepEqual(told(all), [['done', 90]]);
  assert.deepEqual(told([...all, [91, 'PostToolUse']]), [['done', 90]], 'word of a tool that comes in late');
  assert.deepEqual(told([...all, [91, 'SessionEnd']]), [['done', 90]], 'closed at once, and still news');
  assert.deepEqual(told([...all, [200, 'UserPromptSubmit']]), [['work', 0]]);
  assert.deepEqual(told(all, 90 + 3 * 3600), [], 'too old');
  assert.deepEqual(
    told([
      [0, 'UserPromptSubmit'],
      [19, 'StopFailure'],
    ]),
    [['failed', 19]],
  );
  assert.deepEqual(
    told([
      [0, 'UserPromptSubmit'],
      [9, 'Interrupt'],
    ]),
    [],
  );
  assert.deepEqual(
    told([
      [0, 'UserPromptSubmit'],
      [9, 'SessionEnd'],
    ]),
    [],
  );
});

test('a question counts once it has stood for three seconds, until it is answered', () => {
  const q = [
    [0, 'UserPromptSubmit'],
    [10, 'Notification', ask],
  ];
  assert.deepEqual(told(q, 12), [['work', 0]]);
  assert.deepEqual(told(q, 13), [['asks', 0]]);
  assert.deepEqual(told(q, 7200), [['asks', 0]], 'for as long as it takes');
  assert.deepEqual(told([...q, [20, 'PostToolUse']]), [['work', 0]]);
  assert.deepEqual(told([...q, [20, 'Interrupt']]), []);
  assert.deepEqual(told([...q, [80, 'Notification', { notification_type: 'idle_prompt' }]]), []);
  assert.deepEqual(
    told(
      [
        [0, 'UserPromptSubmit'],
        [5, 'PreToolUse', { tool_name: 'AskUserQuestion' }],
      ],
      9,
    ),
    [['asks', 0]],
  );
});

test('helpers: they end nothing, ask in the name of the chat, and it isn’t done while they go on', () => {
  const helper = { agent_id: 'a1' },
    helps = { background_tasks: [{ type: 'subagent', status: 'running' }] };
  assert.deepEqual(
    told([
      [0, 'UserPromptSubmit'],
      [15, 'Stop', helper],
    ]),
    [['work', 0]],
  );
  assert.deepEqual(told([[15, 'Stop', helper]]), []);
  /* the way Claude Code tells it: it has answered, the helper asks, you allow it, and then the chat goes on by itself */
  const all = [
    [0, 'UserPromptSubmit'],
    [5, 'Stop', helps],
    [20, 'Notification', ask],
    [30, 'PostToolUse', { ...helper, duration_ms: 40 }],
    [30.1, 'UserPromptSubmit'],
    [32, 'Stop', { background_tasks: [{ type: 'shell', status: 'running' }] }],
  ];
  assert.deepEqual(told(all.slice(0, 2), 10), [['work', 0]]);
  assert.deepEqual(told(all.slice(0, 3), 25), [['asks', 0]]);
  assert.deepEqual(told(all.slice(0, 4)), [['work', 0]]);
  assert.deepEqual(told(all), [['done', 32]], 'a server left running is no work');
  assert.deepEqual(told([...all, [40, 'PostToolUse', helper]]), [['done', 32]]);
});

test('what ran beside the question already is no answer to it', () => {
  const q = [
    [0, 'UserPromptSubmit'],
    [10, 'Notification', ask],
  ];
  assert.deepEqual(told([...q, [20, 'PostToolUse', { duration_ms: 15000 }]]), [['asks', 0]]);
  assert.deepEqual(told([...q, [20, 'PostToolUse', { duration_ms: 3000 }]]), [['work', 0]]);
});

test('messages that overtake each other', () => {
  assert.deepEqual(
    told([
      [0, 'Stop'],
      [0.2, 'UserPromptSubmit'],
    ]),
    [],
    'not at work for ever',
  );
  assert.deepEqual(
    told([
      [0, 'UserPromptSubmit'],
      [25, 'Stop'],
      [30, 'Stop'],
      [30.2, 'UserPromptSubmit'],
    ]),
    [['done', 25]],
  );
  assert.deepEqual(
    told([
      [0, 'Stop'],
      [5, 'UserPromptSubmit'],
    ]),
    [['work', 0]],
  );
});

test('nobody looks busy for a chat that says nothing for half an hour, but its end is news', () => {
  assert.deepEqual(told([[0, 'UserPromptSubmit']], 31 * 60), []);
  assert.deepEqual(
    told([
      [0, 'UserPromptSubmit'],
      [40 * 60, 'Stop'],
    ]),
    [['done', 2400]],
  );
});

test('what you know of is no news anymore, and the next question is', () => {
  const x = createTools(),
    hear = (s, event, more) => x.hear(claude(event, more), s * SEC),
    look = s => x.look(s * SEC).map(q => [q.state, q.at / SEC]);
  hear(0, 'UserPromptSubmit');
  hear(10, 'Notification', ask);
  assert.deepEqual(look(20), [['asks', 10]]);
  x.seen('claude s1', 9 * SEC);
  assert.deepEqual(look(20), [['asks', 10]], 'another one');
  x.seen('claude s1', 10 * SEC);
  assert.deepEqual(look(20), [['work', 0]]);
  hear(30, 'PostToolUse');
  hear(40, 'Notification', ask);
  assert.deepEqual(look(50), [['asks', 40]]);
  hear(60, 'PostToolUse');
  hear(70, 'Stop');
  assert.deepEqual(look(71), [['done', 70]]);
  x.seen('claude s1', 70 * SEC);
  assert.deepEqual(look(71), []);
  hear(100, 'UserPromptSubmit');
  hear(109, 'Stop');
  assert.deepEqual(look(110), [], 'nine seconds: you have seen that yourself');
});

test('several chats at once, and a tool that was switched off is forgotten', () => {
  const x = createTools();
  for (const [tool, id] of [
    ['claude', 'a'],
    ['claude', 'b'],
    ['codex', 'a'],
  ])
    x.hear(read(tool, { session_id: id, cwd: `/x/${id}`, hook_event_name: 'UserPromptSubmit' }), 0);
  assert.deepEqual(
    x.look(1).map(s => s.folder),
    ['a', 'b', 'a'],
  );
  x.forget('claude');
  assert.deepEqual(
    x.look(1).map(s => s.key),
    ['codex a'],
  );
  for (let i = 0; i < 200; i++) x.hear({ tool: 'claude', id: `n${i}`, folder: '', kind: 'work' }, 2 + i);
  assert.equal(x.look(300).length, 60);
});

/* ---- the lines ---- */
const place = (t, more) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'hooks-'));
  t.after(() => fs.rmSync(home, { recursive: true }));
  return { home, h: createHooks({ home, env: {}, windows: false, ...more }) };
};
const put = (f, s) => (fs.mkdirSync(path.dirname(f), { recursive: true }), fs.writeFileSync(f, s)),
  get = f => fs.readFileSync(f, 'utf8');

test('switched on and off again, the file is the very same', t => {
  const { h } = place(t),
    mine = { model: 'opus', hooks: { Stop: [{ hooks: [{ type: 'command', command: 'say done' }] }], Setup: [] } };
  for (const was of [
    JSON.stringify(mine, null, 2),
    `${JSON.stringify(mine, null, '\t')}\n`,
    `\uFEFF{ "model":"opus" }\r\n`,
    '{}',
    '{"hooks":{}}',
  ]) {
    put(h.file.claude, was);
    assert.equal(h.on('claude', EAR), false);
    h.add('claude', EAR);
    assert.equal(h.on('claude', EAR), true);
    assert.equal(h.on('claude', { ...EAR, port: 5000 }), false, 'they lead somewhere else');
    h.add('claude', EAR); // once more changes nothing
    const now = JSON.parse(get(h.file.claude).replace(/^\uFEFF/, ''));
    assert.equal(now.hooks.Stop.length, was.includes('say done') ? 2 : 1);
    assert.equal(get(`${h.file.claude}.before-pixel-mascots`), was);
    h.remove('claude');
    assert.equal(get(h.file.claude), was);
    assert.deepEqual(fs.readdirSync(path.dirname(h.file.claude)), ['settings.json'], 'and nothing is left behind');
  }
});

test('what you changed meanwhile stays', t => {
  const { h } = place(t);
  put(h.file.claude, '{\n    "model": "opus"\n}\n');
  h.add('claude', EAR);
  const x = JSON.parse(get(h.file.claude));
  x.model = 'haiku';
  x.hooks.Stop.push({ hooks: [{ type: 'command', command: 'mine' }] });
  put(h.file.claude, JSON.stringify(x, null, 4));
  assert.equal(h.on('claude', EAR), true);
  h.remove('claude');
  assert.equal(
    get(h.file.claude),
    JSON.stringify({ model: 'haiku', hooks: { Stop: [{ hooks: [{ type: 'command', command: 'mine' }] }] } }, null, 4),
  );
});

test('a file that wasn’t there goes again, and one we can’t read is left alone', t => {
  const { h } = place(t);
  assert.equal(h.here('codex'), false);
  h.add('codex', EAR);
  assert.equal(h.on('codex', EAR), true);
  h.remove('codex');
  assert.equal(fs.existsSync(h.file.codex), false);
  for (const was of ['{ "a": 1, // mine\n}', '[]', '{"hooks":[]}', '{"hooks":{"Stop":{}}}']) {
    put(h.file.claude, was);
    assert.throws(() => h.add('claude', EAR));
    assert.equal(get(h.file.claude), was);
  }
});

test('nothing we write can allow or refuse anything, and only what has to waits', t => {
  const { h } = place(t);
  const all = tool => Object.entries(JSON.parse(h.lines(tool, EAR)).hooks).map(([e, [g]]) => [e, g.hooks[0]]);
  assert.equal(
    all('claude').some(([e]) => e === 'PermissionRequest'),
    false,
  );
  assert.deepEqual(
    all('claude')
      .filter(([, x]) => !x.async)
      .map(([e]) => e),
    ['SessionEnd'],
  );
  assert.deepEqual(
    all('codex')
      .filter(([, x]) => !x.async)
      .map(([e]) => e),
    ['Stop', 'Interrupt', 'SessionEnd'],
  );
  assert.ok(all('codex').every(([, x]) => x.command.endsWith('exit 0')));
});

test('OpenCode gets a file of its own', async t => {
  const { h, home } = place(t);
  h.add('opencode', EAR);
  assert.equal(h.on('opencode', EAR), true);
  /* it tells who, where and what, and not a word more */
  const got = [],
    server = http.createServer((q, r) => {
      let s = '';
      q.on('data', d => (s += d)).on('end', () => (got.push([q.headers['x-pixel-mascots'], JSON.parse(s)]), r.end()));
    });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  t.after(() => server.close());
  const f = path.join(home, 'plugin.mjs');
  fs.writeFileSync(f, h.lines('opencode', { ...EAR, port: server.address().port }));
  const plugin = (await import(f)).default;
  await plugin.setup({}); // an older OpenCode
  await plugin.setup({
    session: { get: async ({ sessionID: id }) => ({ location: { directory: '/x/site' }, ...(id === 'b' && { parentID: 'a' }) }) },
    event: {
      async *subscribe() {
        yield { type: 'session.execution.started', data: { sessionID: 'a', text: 'secret' } };
        yield { type: 'session.text.delta', data: { sessionID: 'a' } };
        yield { type: 'session.execution.succeeded', data: { sessionID: 'b' } };
      },
    },
  });
  for (let i = 0; i < 100 && got.length < 2; i++) await new Promise(ok => setTimeout(ok, 10));
  assert.deepEqual(
    got.map(([s, x]) => (assert.equal(s, EAR.secret), x)).sort((a, b) => (a.kind > b.kind ? -1 : 1)),
    [
      { kind: 'work', session_id: 'a', cwd: '/x/site' },
      { kind: 'done', session_id: 'a', cwd: '/x/site', agent_id: 'a' },
    ],
  );
  /* OpenCode 1 takes the same file, and calls another part of it */
  got.length = 0;
  const { event } = await plugin.server({
    directory: '/x',
    client: {
      session: { get: async ({ path: { id } }) => ({ data: { directory: '/x/site', ...(id === 'b' && { parentID: 'a' }) } }) },
    },
  });
  const says = async (type, sessionID, more) => {
      const n = got.length;
      await event({ event: { type, properties: { sessionID, ...more } } });
      for (let i = 0; i < 8 && got.length === n; i++) await new Promise(ok => setTimeout(ok, 10));
      return got.slice(n).map(([, x]) => `${x.kind} ${x.session_id}${x.agent_id ? ' helper' : ''}`)[0];
    },
    status = (id, type) => says('session.status', id, { status: { type } });
  assert.equal(await status('a', 'busy'), 'work a');
  assert.equal(await status('a', 'busy'), undefined, 'once');
  assert.equal(await status('b', 'busy'), 'work a helper');
  assert.equal(await says('permission.asked', 'b', { metadata: { command: 'secret' } }), 'asks a helper');
  assert.equal(await says('permission.replied', 'b'), 'tool a helper');
  assert.equal(await status('b', 'idle'), 'done a helper');
  assert.equal(await status('a', 'idle'), 'done a');
  assert.equal(await status('a', 'idle'), undefined, 'and only once');
  for (const [name, end] of [
    ['APIError', 'failed a'],
    ['MessageAbortedError', 'stopped a'],
  ]) {
    await status('a', 'busy');
    assert.equal(await says('session.error', 'a', { error: { name } }), undefined);
    assert.equal(await status('a', 'idle'), end);
  }
  assert.ok(got.every(([, x]) => !JSON.stringify(x).includes('secret') && x.cwd === '/x/site'));
  h.remove('opencode');
  assert.equal(fs.existsSync(h.file.opencode), false);
});

/* ---- the ear ---- */
test('it takes nothing without the secret, and never answers with a word', async t => {
  const got = [],
    ear = createEar(x => got.push(x.kind)),
    at = await ear.settle();
  t.after(() => ear.close());
  assert.deepEqual(cleanEar(at), at);
  assert.equal(cleanEar({ port: 80, secret: at.secret }), null);
  const send = async (url, secret, body, method = 'PUT') => {
    const r = await fetch(`http://127.0.0.1:${at.port}${url}`, { method, headers: { 'x-pixel-mascots': secret }, body });
    return [r.status, await r.text()];
  };
  const stop = JSON.stringify({ session_id: 's', hook_event_name: 'Stop' });
  for (const [url, secret, body] of [
    ['/claude', 'wrong', stop],
    ['/claude', 'cd'.repeat(16), stop],
    ['/', at.secret, stop],
    ['/claude', at.secret, 'no json'],
    ['/claude', at.secret, 'null'],
  ])
    assert.deepEqual(await send(url, secret, body), [204, '']);
  assert.deepEqual(got, []);
  assert.deepEqual(await send('/claude', at.secret, stop), [204, '']);
  assert.deepEqual(await send('/codex', at.secret, stop, 'POST'), [204, '']);
  assert.deepEqual(got, ['done', 'done']);
  assert.equal(await createEar(() => {}).open(at), false, 'taken');
});

const curl = spawnSync(process.platform === 'win32' ? 'curl.exe' : 'curl', ['--version']).status === 0;
test('the lines reach it, and nobody there is no failure', { skip: !curl && 'no curl here' }, async t => {
  const got = [],
    ear = createEar(x => got.push(`${x.tool} ${x.folder}`)),
    at = await ear.settle(),
    h = createHooks(),
    body = JSON.stringify({ session_id: 's', hook_event_name: 'Stop', cwd: '/x/täx tool' }),
    { command, args } = JSON.parse(h.lines('claude', at)).hooks.Stop[0].hooks[0],
    line = JSON.parse(h.lines('codex', at)).hooks.Stop[0].hooks[0].command,
    shells =
      process.platform === 'win32'
        ? [
            ['cmd.exe', ['/d', '/s', '/c', `"${line}"`], { windowsVerbatimArguments: true }],
            ['powershell.exe', ['-NoProfile', '-Command', line], {}],
          ]
        : [['sh', ['-c', line], {}]];
  const run = (f, a, more) =>
    new Promise(ok => {
      const p = spawn(f, a, { ...more, stdio: ['pipe', 'pipe', 'pipe'] });
      let said = '';
      p.stdout.on('data', d => (said += d));
      p.stderr.on('data', d => (said += d));
      p.on('close', code => ok([code, said]));
      p.stdin.end(body);
    });
  assert.deepEqual(await run(command, args, {}), [0, '']);
  for (const x of shells) assert.deepEqual(await run(...x), [0, ''], x[0]);
  assert.deepEqual(got, ['claude täx tool', ...shells.map(() => 'codex täx tool')]);
  ear.close();
  await new Promise(ok => setTimeout(ok, 50));
  for (const x of shells) assert.deepEqual(await run(...x), [0, ''], `${x[0]}, and nobody is there`);
});
