/* Tries the news from coding tools in the built app, on a computer somebody may be working on:
     node desktop/try/tools.mjs "…/Pixel Mascots.exe" pictures
   It uses settings of its own instead of those of the real tools, and runs the very lines the app wrote into them, the way the
   tools would. No windows, no sound, never the pointer, and the pictures show the app's own page and nothing of your screen. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p)),
  home = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-home-')),
  claude = path.join(home, '.claude/settings.json'),
  codex = path.join(home, '.codex/hooks.json'),
  open = path.join(home, '.config/opencode/plugins/pixel-mascots-news.js'),
  WAS = '{\r\n    "model": "opus"\r\n}\r\n';
fs.mkdirSync(out, { recursive: true });
for (const d of ['.claude', '.codex', '.config/opencode']) fs.mkdirSync(path.join(home, d), { recursive: true });
fs.writeFileSync(claude, WAS);
const { data, ps, tell, launch, connect } = begin({
  exe,
  port: 9337,
  own: { music: false, move: true },
  more: ['-Quiet'],
  env: { PIXEL_MASCOTS_HOME: home },
});
let app = null,
  page = null;
const start = async () => {
    app = launch();
    page = await connect();
    await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  },
  pets = () =>
    page.run(() =>
      Object.fromEntries(
        pixelMascots.store.world.pets.map(p => [p.id, { status: p.status, busy: p.busy, words: p.bubble?.innerText || '' }]),
      ),
    ),
  shot = async (n, what) => {
    await wait(500);
    const clip = await page.run(what => {
      const r = document.querySelector(what)?.getBoundingClientRect();
      if (r) return { x: r.left - 12, y: r.top - 12, width: r.width + 24, height: r.height + 24, scale: 1 };
      const { desk, store } = pixelMascots,
        p = store.world.pets[0],
        s = desk.screenAt(p.x, p.y - 1) || desk.screens()[0],
        b = document.getElementById('mascots').getBoundingClientRect();
      return { x: s.x0 + b.left, y: s.y1 + b.top - 340, width: s.x1 - s.x0, height: 340, scale: 1 };
    }, what || '.none');
    const x = await page.send('Page.captureScreenshot', { format: 'png', clip });
    fs.writeFileSync(path.join(out, `tools-${n}.png`), x.result.data, 'base64');
  },
  /* a switch, and then the button under it when it asks */
  turn = async (name, on) => {
    await page.run(name => {
      const row = [...document.querySelectorAll('.pxm-tool')].find(x => x.textContent.startsWith(name));
      row.scrollIntoView();
      row.querySelector('input').click();
    }, name);
    if (!on) return wait(800);
    await wait(400);
    await shot(`${name.toLowerCase()}-plan`, '.pxm-panel');
    await page.run(() => document.querySelector('.pxm-plan .pxm-go').click());
    return wait(800);
  },
  run = (file, args, body, more = {}) =>
    new Promise(ok => {
      const p = spawn(file, args, { ...more, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
      let said = '';
      for (const s of [p.stdout, p.stderr]) s.on('data', d => (said += d));
      p.on('error', e => ok([-1, e.message]));
      p.on('close', code => ok([code, said.trim()]));
      p.stdin.on('error', () => {});
      p.stdin.end(JSON.stringify(body));
    }),
  hook = (file, event) => JSON.parse(fs.readFileSync(file, 'utf8')).hooks[event][0].hooks[0],
  /* the way Claude Code runs a line: the program and its words, no shell */
  asClaude = (event, more) => {
    const { command, args } = hook(claude, event);
    return run(command, args, { session_id: 'c1', cwd: 'D:\\Dev\\tax-tool', hook_event_name: event, prompt: 'Grüße', ...more });
  },
  quiet = x => x[0] === 0 && !x[1];
try {
  await start();
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('brick');
    store.set({ unlocked: true });
    store.set({ pets: ['brick', 'nimbo', 'rollo', 'gus'], surprises: 'never', wander: 'none', things: 0 });
    store.show(null);
  });
  await wait(9000);
  await page.run(() => pixelMascots.store.show('brick', 'settings'));
  await wait(1000);
  await page.run(() => [...document.querySelectorAll('[role=tab]')].find(x => x.textContent === 'Behaviour').click());
  await until(() => page.run(() => document.querySelectorAll('.pxm-tool').length === 3), 5000);
  check(
    'three tools, and all of them are off',
    await page.run(() => [...document.querySelectorAll('.pxm-tool input')].every(x => !x.checked)),
  );
  check('and the app listens to nothing', !fs.existsSync(path.join(data, 'mascots/ear.json')));
  await turn('Claude', true);
  await turn('Codex', true);
  await turn('OpenCode', true);
  await shot('settings', '.pxm-panel');
  check(
    'its lines stand in all three',
    [claude, codex, open].every(f => fs.readFileSync(f, 'utf8').includes('X-Pixel-Mascots')),
  );
  check('beside a copy of what was there', fs.readFileSync(`${claude}.before-pixel-mascots`, 'utf8') === WAS);
  await page.run(() => pixelMascots.store.show(null));
  await wait(3000);

  const first = await asClaude('UserPromptSubmit');
  check('a line of Claude runs, and says nothing', quiet(first), first);
  check('Brick gets to work', !!(await until(async () => (await pets()).brick.status !== 'idle', 5000)), await pets());
  const line = hook(codex, 'UserPromptSubmit').command,
    body = { session_id: 'x1', cwd: 'D:\\Dev\\website', hook_event_name: 'UserPromptSubmit' };
  for (const [name, file, args, more] of [
    ['cmd', 'cmd.exe', ['/d', '/s', '/c', `"${line}"`], { windowsVerbatimArguments: true }],
    ['PowerShell', 'powershell.exe', ['-NoProfile', '-Command', line]],
  ]) {
    const x = await run(file, args, { ...body, session_id: name }, more);
    check(`a line of Codex runs in ${name}, and says nothing`, quiet(x), x);
  }
  check('Nimbo gets to work', !!(await until(async () => (await pets()).nimbo.status !== 'idle', 5000)), await pets());
  await wait(3500);
  await shot('1-work');
  await asClaude('Notification', { notification_type: 'permission_prompt' });
  const asks = await until(async () => {
    const x = (await pets()).brick;
    return x.status === 'waiting' && x.words.includes('tax-tool') && x;
  }, 9000);
  check('Claude asks, and Brick calls you', !!asks, asks || (await pets()));
  await wait(1200);
  await shot('2-asks');
  await asClaude('PostToolUse', { tool_name: 'Bash', duration_ms: 20 });
  check(
    'answered, and it goes on by itself',
    !!(await until(async () => {
      const x = (await pets()).brick;
      return !x.words && ['writing', 'thinking'].includes(x.status);
    }, 5000)),
    await pets(),
  );
  /* long enough to be worth telling (WORTH in main/tools.js), however quick this computer is */
  await wait(9000);
  await asClaude('Stop', { last_assistant_message: 'plum jam' });
  /* somebody who works at this computer: it waits for that otherwise */
  const done = await until(async () => {
    await page.run(() => (pixelMascots.store.world.touched = performance.now()));
    const x = (await pets()).brick;
    return x.words.includes('Claude is done') && x;
  }, 25000); // today's coin may have the word first
  check('and Brick tells you that it is done', !!done, done || (await pets()));
  await wait(600);
  await shot('3-done');
  check(
    'nothing of what was said is kept',
    !fs
      .readdirSync(path.join(data, 'mascots'), { recursive: true, withFileTypes: true })
      .some(f => f.isFile() && /plum jam|Grüße|tax-tool/.test(fs.readFileSync(path.join(f.parentPath, f.name), 'utf8'))),
  );

  /* after a restart it still listens where the lines lead */
  page.close();
  app.kill();
  await wait(2500);
  const nobody = await asClaude('Stop');
  check('nobody there is nothing to speak of', nobody[1] === '', nobody);
  const alone = await run('cmd.exe', ['/d', '/s', '/c', `"${line}"`], body, { windowsVerbatimArguments: true });
  check('and no failure for Codex', quiet(alone), alone);
  await start();
  await wait(3000);
  await asClaude('UserPromptSubmit');
  check(
    'after a restart it hears them again',
    !!(await until(async () => (await pets()).brick.status !== 'idle', 15000)),
    await pets(),
  );

  await page.run(() => pixelMascots.store.show('brick', 'settings'));
  await wait(1000);
  await page.run(() => [...document.querySelectorAll('[role=tab]')].find(x => x.textContent === 'Behaviour').click());
  await until(() => page.run(() => document.querySelectorAll('.pxm-tool').length === 3), 5000);
  await turn('Claude', false);
  check('switched off, the file is the very same as before', fs.readFileSync(claude, 'utf8') === WAS);
  check('without a trace beside it', fs.readdirSync(path.dirname(claude)).length === 1);
  page.close();
  app.kill();
  await wait(1500);
  const gone = await new Promise(ok => {
    const p = spawn(exe, ['--forget-tools'], { env: { ...process.env, PIXEL_MASCOTS_HOME: home }, stdio: 'ignore' });
    const late = setTimeout(() => (p.kill(), ok('late')), 20000);
    p.on('close', code => (clearTimeout(late), ok(code)));
  });
  check('when the app is removed, the others are cleared too', gone === 0 && !fs.existsSync(codex) && !fs.existsSync(open), gone);
} catch (e) {
  console.error(e);
  failed.push(String(e));
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);
