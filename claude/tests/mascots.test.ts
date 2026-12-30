import { expect, test } from 'claude-code/testing';

/* Runs the mod in Claude Code's own test engine: somebody moves in, walks, and is kept */
/* the room Claude Code really gives: 14 rows over the box */
test('they live beside the prompt', async ($, on) => {
  const surface = 'desktop',
    room = { columns: 116, rows: 14 },
    SITE = { maxColumns: 20, floatRows: room.rows, floatColumns: room.columns, isWorking: false, view: 'main' };
  const kept = new Map(),
    said = [];
  on('session.start', () => ({ cwd: '/work' }));
  on('store.get', (_, e) => ({ value: kept.get(e.key) }));
  on('store.set', (_, e) => {
    kept.set(e.key, e.value);
    return { value: undefined };
  });
  on('command.register', () => ({ value: undefined }));
  on('ui.open', () => ({ value: { isPlaced: true } }));
  on('ui.log', (_, e) => {
    said.push(JSON.stringify(e));
    return { value: undefined };
  });
  await $.session.start({ surface, isInteractive: true, cwd: '/work' });
  const ui = await $.ui.mount({ plugin: 'pixel-mascots', surface, component: 'BesidePrompt', props: SITE });
  for (let i = 0; i < 5; i++) await ui.resize({ in: `stage-${i}`, ...room });
  await ui.advance(1500);
  const pane = await $.ui.mount({
    plugin: 'pixel-mascots',
    surface,
    component: 'Pane',
    requestId: 'pixel-mascots',
    props: { bodyColumns: 90, isFocused: false, placement: 'dock', scroll: { offset: 0, bodyRows: 40 } } as never,
  });
  /* the panel finds out how large a letter is, in the code font and in the app's own */
  await pane.resize({ in: 'ruler', columns: 30, rows: 12 });
  await pane.resize({ in: 'ruler-page', columns: 26, rows: 12 });
  await pane.advance(300);
  expect(kept.get('cell')).toEqual({ w: 240 / 30.5, h: 16 });
  expect(kept.get('page')).toEqual({ w: 240 / 26.5, h: 20 });
  await pane.press({ key: 'in-cobble' });
  /* the mascots go by the real clock, and drop in from above */
  const t0 = performance.now();
  while (performance.now() - t0 < 2500) await ui.advance(40);
  for (const tab of ['looks', 'finds', 'care']) {
    await pane.press({ key: `tab-${tab}` });
    await ui.advance(200);
    expect((await pane.findAll({ type: 'Svg' })).length).toBeGreaterThan(3);
  }
  /* every page of the settings, and back */
  await pane.press({ key: 'gear' });
  for (const page of ['who', 'where', 'does', 'sound', 'progress', 'app']) {
    await pane.press({ key: `row-${page}` });
    await ui.advance(200);
    await pane.press({ key: 'settings-back' });
  }
  await pane.press({ key: 'row-about' });
  await ui.advance(200);
  /* the ways to leave a tip, and where to read more */
  expect((await pane.findAll({ type: 'Link' })).length).toBeGreaterThan(2);
  expect(said.filter(s => s.includes('stopped'))).toEqual([]);
  expect((await ui.findAll({ type: 'Box', in: 'stage-0' })).length).toBeGreaterThan(50);
  expect(kept.has('save')).toBe(true);
});

/* they hear that something was written, and what it was goes on as it is */
test('writing something changes nothing about what is written', async ($, on) => {
  const kept = new Map(),
    before = 'nobody reads ',
    after = { text: 'nobody reads this', cursor: 17 };
  on('session.start', () => ({ cwd: '/work' }));
  on('store.get', (_, e) => ({ value: kept.get(e.key) }));
  on('store.set', () => ({ value: undefined }));
  on('command.register', () => ({ value: undefined }));
  let asked = 0;
  on('clock.now', () => {
    asked++;
    return { value: 1e12 };
  });
  const got = [];
  on('prompt.edit', (_, e) => {
    got.push(e);
    return after;
  });
  await $.session.start({ surface: 'desktop', isInteractive: true, cwd: '/work' });
  const e = { text: before, cursor: 13, start: 13, end: 13, inputText: 'this', origin: { kind: 'composer' } };
  asked = 0;
  expect(await $.prompt.edit(e as never)).toEqual(after);
  expect(got).toEqual([e]);
  expect(asked).toBeGreaterThan(0); // and they noticed
});

/* the book of moments, from the button to the file: Claude Code has to take every page as it is drawn */
test('a moment is kept in the book', { timeoutMs: 60000 }, async ($, on) => {
  const surface = 'desktop',
    room = { columns: 116, rows: 14 },
    SITE = { maxColumns: 20, floatRows: room.rows, floatColumns: room.columns, isWorking: false, view: 'main' };
  const kept = new Map(),
    disk = new Map();
  let version = 0;
  /* on Windows the paths arrive as E:\me\... */
  const at = (path: string) => path.replace(/\\/g, '/').replace(/^[A-Za-z]:/, '');
  on('session.start', () => ({ cwd: '/work' }));
  on('store.get', (_, e) => ({ value: kept.get(e.key) }));
  on('store.set', (_, e) => {
    kept.set(e.key, e.value);
    return { value: undefined };
  });
  on('command.register', () => ({ value: undefined }));
  on('ui.open', () => ({ value: { isPlaced: true } }));
  on('ui.log', () => ({ value: undefined }));
  on('clock.after', () => ({ value: undefined }));
  on('clock.every', () => ({ value: undefined }));
  on('env.get', (_, e) => ({ value: e.name === 'HOME' ? '/me' : undefined }));
  on('fs.stat', (_, e) => {
    const f = disk.get(at(e.path));
    if (!f) return { deny: `fs.stat ${e.path} failed: ENOENT` };
    return { value: { kind: 'file', size: f.text.length, version: f.version } as never };
  });
  on('fs.read', (_, e) => ({ value: disk.get(at(e.path)).text }));
  on('fs.list', () => ({ value: [] }));
  on('fs.write', (_, e) => {
    disk.set(at(e.path), { text: e.base64 ?? e.text, version: ++version });
    return { value: { isSet: true, version } as never };
  });
  await $.session.start({ surface, isInteractive: true, cwd: '/work' });
  const ui = await $.ui.mount({ plugin: 'pixel-mascots', surface, component: 'BesidePrompt', props: SITE });
  for (let i = 0; i < 5; i++) await ui.resize({ in: `stage-${i}`, ...room });
  await ui.advance(1500);
  const pane = await $.ui.mount({
    plugin: 'pixel-mascots',
    surface,
    component: 'Pane',
    requestId: 'pixel-mascots',
    props: { bodyColumns: 90, isFocused: false, placement: 'dock', scroll: { offset: 0, bodyRows: 40 } } as never,
  });
  await pane.resize({ in: 'ruler', columns: 30, rows: 12 });
  await pane.resize({ in: 'ruler-page', columns: 26, rows: 12 });
  await pane.advance(300);
  await pane.press({ key: 'in-gus' });
  const until = async (what: () => Promise<unknown>, ms = 9000) => {
    for (const t0 = performance.now(); performance.now() - t0 < ms;) {
      const found = await what();
      if (found) return found as { key: string; props: { label: string } };
      await ui.advance(40);
    }
    throw new Error(`waited in vain; there is ${(await pane.findAll({ type: 'Button' })).map(b => b.key).join(' ')}`);
  };
  const spot = (label: string) => until(async () => (await pane.findAll({ type: 'Button' })).find(b => b.props.label === label));
  const t0 = performance.now();
  while (performance.now() - t0 < 2500) await ui.advance(40);
  await pane.press({ key: 'tab-care' });
  await until(() => pane.find({ key: 'keep' }));
  await pane.press({ key: 'keep' });
  await pane.press({ key: (await spot('Keep in the book')).key });
  await pane.press({ key: (await spot('Open the book')).key });
  await until(() => pane.find({ key: 'book-on' }));
  expect(await pane.find({ type: 'Image' })).toBeDefined();
  await pane.press({ key: 'book-on' });
  const field = await until(() => pane.find({ type: 'Input' }));
  await pane.input({ key: field.key, text: 'A good day' });
  /* the clock stands still in here, so it is closing the book that writes it down */
  await pane.press({ key: 'book-close' });
  await until(async () => JSON.stringify([...disk]).includes('A good day'));
  await until(() => pane.find({ key: 'keep' }));
  expect([...disk.keys()].every(p => p.startsWith('/me/.claude/pixel-mascots/book/'))).toBe(true);
  expect(disk.has('/me/.claude/pixel-mascots/book/moments.json')).toBe(true);
});
