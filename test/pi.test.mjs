/* The mascots in Pi: what is ours there, on a small stand-in for Pi's screen. Whether they look right is to be seen in Pi itself. */
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const at = p => fileURLToPath(new URL(`../${p}`, import.meta.url));
const files = ['boxes', 'pictures', 'screen', 'signals', 'keep', 'window'];
const made = await build({
  stdin: { contents: files.map(f => `export * as ${f} from './pi/src/${f}.js';`).join('\n'), resolveDir: at('.') },
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
  plugins: [
    {
      name: 'pi',
      setup(b) {
        b.onResolve({ filter: /^@earendil-works\// }, a => ({ path: a.path, namespace: 'pi' }));
        b.onLoad({ filter: /.*/, namespace: 'pi' }, () => ({
          contents: `export const rgbColor = (r, g, b) => ({ r, g, b }), colorToRgb = c => c,
            backgroundAnsi = c => \`\\x1b[48;2;\${c.r};\${c.g};\${c.b}m\`, foregroundAnsi = c => \`\\x1b[38;2;\${c.r};\${c.g};\${c.b}m\`,
            isKeyRelease = () => false, parseKey = x => x;`,
        }));
      },
    },
  ],
});
const module = { exports: {} };
new Function('module', 'exports', 'require', made.outputFiles[0].text)(module, module.exports, createRequire(import.meta.url));
const { boxes, pictures, screen, signals, keep, window } = module.exports,
  { BoxRenderable, TextRenderable, ScrollBoxRenderable, RGBA, createGrid } = boxes;

const say = (content, more) => new TextRenderable(null, { content, wrapMode: 'word', fg: RGBA.fromInts(255, 255, 255), ...more });
const box = (more, ...l) => {
  const b = new BoxRenderable(null, more);
  l.forEach(c => b.add(c));
  return b;
};
const row = (more, ...l) => box({ flexDirection: 'row', flexWrap: 'wrap', columnGap: 1, rowGap: 1, ...more }, ...l),
  where = l => l.map(b => [b.x, b.y, b.width, b.height]);
const lay = (b, w, h) => {
  b.arrange(w, h);
  b.settle(0, 0);
};
const strip = s => s.replace(/\x1b\[[\d;]*m/g, '');

test('buttons go on in the next row when there is no more room', () => {
  const l = ['one', 'two', 'three'].map(x => say(x));
  lay(row({}, ...l), 9);
  assert.deepEqual(where(l), [
    [0, 0, 3, 1],
    [4, 0, 3, 1],
    [0, 2, 5, 1],
  ]);
});
test('words take the room that is left, and a line for each that does not fit', () => {
  const [name, about] = [say('Gus', { width: 6 }), say('a goose who knows', { flexGrow: 1, flexShrink: 1, flexBasis: 0 })];
  lay(row({ flexWrap: 'no-wrap' }, name, about), 17);
  assert.deepEqual(where([name, about]), [
    [0, 0, 6, 1],
    [7, 0, 10, 2],
  ]);
  assert.deepEqual(about.lines, ['a goose', 'who knows']);
});
test('what scrolls gets what the rest leaves over, and never scrolls past its end', () => {
  const body = new ScrollBoxRenderable(null, { flexGrow: 1, contentOptions: { flexDirection: 'column' } }),
    l = Array.from({ length: 9 }, (_, i) => say(`line ${i}`)),
    head = say('head', { marginBottom: 1 });
  l.forEach(c => body.add(c));
  const all = box({ flexDirection: 'column', height: 6 }, head, body);
  body.scrollTop = 99;
  lay(all, 10, 6);
  assert.deepEqual([body.y, body.height, body.scrollTop], [2, 4, 5]);
  const grid = createGrid(10, 6);
  all.paint(grid);
  assert.equal(grid.chars.slice(20, 26).join(''), 'line 5');
  assert.equal(grid.chars.slice(10, 16).join(''), '      ', 'nothing over its upper edge');
  assert.equal(all.under(1, 2)[0], l[5]);
});

test('the colour behind each column is read off a line of text', () => {
  const { grounds, text } = screen.groundOf('\x1b[48;2;1;2;3mab\x1b[1mc\x1b[49m d\x1b[44me\x1b[0m\x1b]8;;x\x07f漢\x1b[7mg');
  assert.equal(text, 'abc def漢g');
  assert.deepEqual(grounds.slice(0, 7), [...Array(3).fill('\x1b[48;2;1;2;3m'), '', '', '\x1b[44m', '']);
  assert.equal(grounds.length, 10, 'some letters are two columns wide');
});

/* as much of Pi's screen as we use */
const editor = { getText: () => '', handleInput() {} };
function stand(more = {}) {
  const child = n => ({ render: () => Array(n).fill('') });
  const tui = {
    mode: 'fullscreen',
    terminal: { rows: 20, columns: 60 },
    children: [child(50), child(0), { ...child(3), children: [editor] }, child(2)],
    over: [],
    drawn: 0,
    heard: [],
    requestViewRender: () => tui.drawn++,
    requestRender: () => tui.drawn++,
    handleMouseEvent: raw => tui.heard.push(raw),
    hasOverlay: () => tui.over.some(q => q.options.visible?.() ?? true),
    showOverlay(component, options) {
      const q = { component, options };
      tui.over.push(q);
      return { hide: () => (tui.over = tui.over.filter(x => x !== q)), getBounds: () => q.bounds };
    },
    seen: () => tui.over.filter(q => q.options.visible?.() ?? true),
    ...more,
  };
  return tui;
}
const theme = () => ({ getColorMode: () => 'truecolor' });
const paint = (tui, ...cells) => {
  const grid = createGrid(tui.terminal.columns, tui.terminal.rows);
  for (const [x, y, char] of cells) grid.put(x, y, char, 0xff0000ff, 0);
  return grid;
};

test('only the cells they are painted in lie over the text', () => {
  const tui = stand({ currentLayout: { lines: ['', '', '\x1b[42m      \x1b[0m'] } }),
    s = screen.createScreen({ tui, theme });
  assert.equal(s.show(paint(tui, [2, 2, '▀'], [3, 2, '█'], [5, 2, '▄'], [2, 3, '▄'])), true);
  const seen = tui.seen();
  assert.deepEqual(
    seen.map(({ options: o }) => [o.row, o.col, o.width]),
    [
      [2, 2, 2],
      [2, 5, 1],
      [3, 2, 1],
    ],
  );
  const [line] = seen[0].component.render(2);
  assert.equal(strip(line), '▀ ', 'a full block is only its colour');
  assert.ok(line.includes('\x1b[42m'), "Pi's colour shows where half a cell is empty");
  assert.ok(!seen[2].component.render(1)[0].includes('\x1b[42m'));
  const { drawn } = tui;
  assert.equal(s.show(paint(tui, [2, 2, '▀'], [3, 2, '█'], [5, 2, '▄'], [2, 3, '▄'])), false);
  assert.equal(tui.drawn, drawn, 'nothing moved, so nothing is drawn');
  assert.deepEqual([s.at(3, 2), s.at(4, 2)], [true, false]);
  s.hide();
  assert.equal(tui.over.length, 0, 'or Pi would not change its screen in /settings');
});
test('Pi does not take them for a window', () => {
  const tui = stand(),
    s = screen.createScreen({ tui, theme });
  s.listen();
  s.show(paint(tui, [2, 2, '▀']));
  assert.equal(tui.hasOverlay(), false);
  assert.equal(tui.seen().length, 1);
  tui.showOverlay({}, {});
  assert.equal(tui.hasOverlay(), true, 'but a real one is one');
  s.stop();
  /* loaded anew: nothing is put on top of what is there already */
  const { hasOverlay } = tui;
  screen.createScreen({ tui, theme }).listen();
  assert.equal(tui.hasOverlay, hasOverlay);
});
test('the message box is found, and something else in its place is not one', () => {
  const tui = stand();
  assert.deepEqual(screen.createScreen({ tui, theme }).box(), { x: 0, y: 15, w: 60 });
  tui.mode = 'regular';
  assert.equal(screen.createScreen({ tui, theme }).box().y, 15);
  tui.children[0] = { render: () => Array(4).fill('') };
  assert.equal(screen.createScreen({ tui, theme }).box().y, 4, 'a short talk begins at the top there');
  tui.children[2].children = [{ handleInput() {} }];
  assert.equal(screen.createScreen({ tui, theme }).box(), null);
});
test('every click is heard, and Pi hears those we do not take', () => {
  const tui = stand(),
    s = screen.createScreen({ tui, theme });
  s.mouse(raw => raw.x === 1);
  s.listen();
  tui.handleMouseEvent({ x: 1 });
  tui.handleMouseEvent({ x: 2 });
  assert.deepEqual(tui.heard, [{ x: 2 }]);
  s.stop();
  tui.handleMouseEvent({ x: 1 });
  assert.equal(tui.heard.length, 2);
});

test('a window closes with Escape, the cross and a click beside it', () => {
  const tui = stand(),
    colours = {
      colors: new Proxy({}, { get: () => ({ r: 90, g: 90, b: 90 }) }),
      appearance: 'dark',
      name: 'x',
      getBgAnsi: () => '',
      getFgAnsi: () => '',
      getColorMode: () => 'truecolor',
    },
    s = screen.createScreen({ tui, theme: () => colours }),
    w = window.createWindow({ tui, theme: () => colours, screen: s });
  let closed = 0,
    pressed = 0;
  const open = () => {
    w.ctx.ui.dialog.show(
      () => box({ flexDirection: 'column' }, box({ height: 1, onMouseUp: () => pressed++ })),
      () => closed++,
    );
    w.beat();
    const [q] = tui.over;
    q.bounds = { row: 5, col: 10, width: 40, height: q.component.render(40).length };
    return q.component;
  };
  const mouse = (c, type, x, y) => c.handleMouse({ type, x, y, width: 40, button: 'left' });
  w.ctx.ui.dialog.show(() => box({}));
  w.beat();
  assert.deepEqual([tui.over.length, w.bounds(), w.images()], [0, null, []], 'not before there is something in it');
  w.close();
  let c = open();
  assert.match(strip(c.render(40)[0]), /Pixel mascots.*×/);
  mouse(c, 'press', 3, 1);
  mouse(c, 'release', 3, 1);
  assert.equal(pressed, 1);
  c.handleInput('escape');
  assert.deepEqual([closed, tui.over.length], [1, 0]);
  c = open();
  mouse(c, 'press', 35, 0);
  assert.equal(closed, 2);
  open();
  assert.equal(w.beside({ x: 12, y: 5, button: 0 }), false);
  assert.equal(w.beside({ x: 2, y: 5, button: 35 }), false, 'moving past it is no click');
  assert.equal(w.beside({ x: 2, y: 5, button: 0 }), true);
  assert.equal(closed, 3);
});

test('what Pi tells its extensions is what they do', () => {
  const l = [],
    s = signals.createSignals(kind => l.push(kind)),
    state = () => s.read().state,
    part = type => s.hear('message_update', { assistantMessageEvent: { type } });
  assert.equal(state(), 'idle');
  s.hear('agent_start', {});
  assert.equal(state(), 'thinking');
  part('text_delta');
  assert.equal(state(), 'writing');
  s.hear('tool_execution_start', {});
  assert.equal(state(), 'tool');
  s.hear('ui_prompt_start', {});
  assert.deepEqual([state(), s.read().here], ['waiting', true]);
  s.hear('ui_prompt_end', {});
  s.hear('tool_execution_end', { isError: true });
  s.hear('session_before_compact', {});
  assert.equal(state(), 'compacting');
  s.hear('session_compact_failed', {});
  s.hear('message_end', { message: { role: 'assistant', stopReason: 'error' } });
  s.hear('agent_settled', { aborted: false });
  s.hear('agent_start', {});
  s.hear('agent_settled', { aborted: true });
  s.hear('agent_start', {});
  s.hear('agent_settled', { aborted: false });
  assert.equal(state(), 'idle');
  assert.deepEqual(l, ['slip', 'failed', 'stopped', 'done']);
});

test('two windows of Pi keep what both of them learned, and a broken file is kept too', t => {
  const dir = mkdtempSync(join(tmpdir(), 'pi-mascots-')),
    file = join(dir, 'deep', 'pixel-mascots.json');
  t.after(() => rmSync(dir, { recursive: true }));
  const news = [];
  const a = keep.createKeep(file);
  a.set({ save: 1 });
  assert.equal(a.waits, true);
  a.write();
  const b = keep.createKeep(file, x => news.push(x));
  assert.deepEqual(b.data, { save: 1 });
  a.set({ save: 2 });
  a.write();
  utimesSync(file, 1, 1);
  b.set({ size: 'large' });
  b.write();
  assert.deepEqual(news, [{ save: 2 }], 'it hears of the other before it writes');
  assert.equal(JSON.parse(readFileSync(file, 'utf8')).size, 'large');
  writeFileSync(file, '{ half');
  assert.deepEqual(keep.createKeep(file).data, {});
  assert.equal(readFileSync(`${file}.broken`, 'utf8'), '{ half');
});

/* a terminal that answers, and what it was sent */
const terminal = async (answer, env = {}) => {
  const sent = [],
    was = Object.fromEntries(
      ['KITTY_WINDOW_ID', 'GHOSTTY_RESOURCES_DIR', 'TERM', 'TERM_PROGRAM', 'TMUX', 'STY'].map(k => [k, process.env[k]]),
    );
  for (const k in was) delete process.env[k];
  Object.assign(process.env, env);
  const tui = {
      mode: 'fullscreen',
      previousScreen: Array.from({ length: 10 }, (_, i) => `line ${i}`),
      terminal: { columns: 40, rows: 10, write: s => void sent.push(s) },
    },
    p = pictures.createPictures({ tui });
  p.ask();
  p.hear('\x1b[6;20;10t');
  p.hear(answer);
  for (const [k, v] of Object.entries(was)) v === undefined ? delete process.env[k] : (process.env[k] = v);
  return { p, tui, sent, take: () => sent.splice(0).join('') };
};
const dot = (x, y, key, w = 2, h = 2) => ({
  ...{ x, y, w, h, key, wide: w * 10, high: h * 20 },
  px: new Uint32Array(w * 10 * h * 20).fill(0xff3050f0),
});
const frame = s => `\x1b[?2026h${s}\x1b[?2026l`;

test('a terminal is asked what it can, and pictures are only for one that says so', async () => {
  const { p, sent } = await terminal('\x1b[?62;4;22c');
  assert.ok(sent[0].endsWith('\x1b[16t\x1b[c'));
  assert.deepEqual(p.cell(), [10, 20]);
  assert.ok(p.ready);
  assert.ok(!(await terminal('\x1b[?62;22c')).p.ready);
  assert.equal(p.hear('a'), false);
});

test('a terminal nobody knows gets pictures when it says it could show one', async () => {
  const yes = '\x1b_Gi=7513;OK\x1b\\';
  const { p, sent, take } = await terminal('\x1b[?62;22;52c'); // Rex, for one
  assert.ok(sent[0].startsWith('\x1b_Ga=q,') && sent[0].endsWith('\x1b[c'), 'asked first, answered first');
  assert.ok(!p.ready && !p.told);
  assert.equal(p.hear(yes), true, 'Pi does not hear of it');
  assert.ok(p.ready && p.told, 'also when it answers this one last');
  p.hear('\x1b[?62;22;52c');
  take();
  p.put([dot(3, 4, 'a')]);
  assert.match(take(), /\x1b_Ga=t,/);
  const no = (await terminal('\x1b_Gi=7513;ENOTSUPPORTED\x1b\\')).p;
  no.hear('\x1b[?62;22c');
  assert.ok(!no.ready);
  const both = await terminal(yes);
  both.p.hear('\x1b[?62;4c');
  both.take();
  both.p.put([dot(3, 4, 'a')]);
  assert.match(both.take(), /\x1bP0;1/, 'Sixel stays Sixel');
  assert.ok(!(await terminal('\x1b[?62;22c', { TERM: 'xterm-kitty' })).p.told);
});

test('Sixel: clear stays clear, and as many colours as a terminal has', () => {
  const s = pictures.sixel(Uint32Array.from([0xff0000ff, 0, 0xff0000ff, 0]), 2, 2);
  assert.equal(s, '\x1bP0;1;0q"1;1;2;2#0;2;100;0;0#0B\x1b\\');
  const many = pictures.sixel(
    Uint32Array.from({ length: 900 }, (_, i) => (0xff000000 | ((i * 7919) & 0xffffff)) >>> 0),
    30,
    30,
  );
  assert.ok(new Set(many.match(/#\d+;2;/g)).size <= 256);
});

test('Sixel: where a picture was, the lines come back as Pi had them', async () => {
  const { p, take } = await terminal('\x1b[?62;4c');
  p.put([dot(3, 4, 'a')]);
  take();
  assert.ok(p.put([dot(6, 4, 'a')]));
  const s = take();
  assert.ok(s.includes('\x1b[5;1H\x1b[2Kline 4') && s.includes('\x1b[6;1H\x1b[2Kline 5') && !s.includes('line 6'));
  assert.ok(s.indexOf('line 5') < s.indexOf('\x1bP'), 'the picture comes after the lines');
  assert.equal(p.put([dot(6, 4, 'a')]), false, 'nothing is sent when nothing changed');
});

test('a lower window: rows it no longer has are not written, they would land on its last one', async () => {
  for (const cleared of [true, false]) {
    const { p, tui, take } = await terminal('\x1b[?62;4c');
    p.put([dot(3, 6, 'a')]);
    take();
    tui.terminal.rows = 5;
    p.latest = () => [dot(3, 1, 'a')];
    tui.terminal.write(frame(`${cleared ? '\x1b[2J' : ''}\x1b[1;1H\x1b[2Kother`));
    const s = take();
    assert.ok(!/line [5-9]/.test(s) && s.includes('\x1bP'));
  }
});

test('what Pi writes over a picture is followed by the picture, in the same go', async () => {
  const { p, tui, take } = await terminal('\x1b[?62;4c');
  p.put([dot(3, 4, 'a')]);
  take();
  tui.terminal.write(frame('\x1b[9;1H\x1b[2Kother'));
  assert.ok(!take().includes('\x1bP'), 'another line');
  tui.terminal.write(frame('\x1b[5;1H\x1b[2Kother'));
  const s = take();
  assert.ok(s.indexOf('other') < s.indexOf('\x1bP') && s.endsWith('\x1b[?2026l'));
  assert.equal(s.split('\x1b[?2026h').length, 2);
});

test('the panel changes with the frame it is drawn in, and is never gone in between', async () => {
  const { p, tui, take } = await terminal('\x1b[?62;4c');
  p.put([dot(3, 4, 'a')]);
  take();
  p.latest = () => [dot(3, 4, 'b')];
  tui.terminal.write(frame('\x1b[5;1H\x1b[2Kother'));
  const s = take();
  assert.equal(s.split('\x1bP').length, 2);
  assert.ok(s.includes('\x1b[6;1H\x1b[2Kline 5') && !s.includes('line 4'), 'only the lines Pi has not just written');
  assert.equal(p.put([dot(3, 4, 'b')]), false);
});

/* Windows Terminal draws a Sixel in bands of six rows, and scrolls when one doesn't fit over the bottom (its SixelParser.cpp) */
const scrolls = (s, rows, cell) =>
  [...s.matchAll(/\x1b\[(\d+);\d+H\x1bP[^q]*q([^\x1b]*)/g)].some(
    ([, y, body]) => body.split('-').length * 6 > (rows - y + 1) * cell,
  );

test('it is told when the text has moved, and not for the odd row', async () => {
  const { p, tui } = await terminal('\x1b[?62;4c');
  let n = 0;
  p.scrolled = () => n++;
  const rows = l => tui.terminal.write(frame(l.map(y => `\x1b[${y};1H\x1b[2Kx`).join('')));
  rows([3]);
  assert.equal(n, 0);
  rows([1, 2, 3, 4, 5, 6]);
  assert.equal(n, 1);
});

test('no Sixel touches the last row, where Windows Terminal would scroll: it ends before it', async () => {
  const { p, take } = await terminal('\x1b[?62;4c');
  assert.ok(scrolls(`\x1b[9;1H${pictures.sixel(dot(0, 0, 'a').px, 20, 40)}`, 10, 20), 'the check itself');
  p.put([dot(3, 9, 'a')]);
  assert.ok(!take().includes('\x1bP'));
  for (const y of [8, 7]) {
    assert.ok(p.put([dot(3, y, 'a')]));
    const s = take();
    assert.ok(s.includes(`"1;1;20;${y === 8 ? 20 : 40}#`) && !scrolls(s, 10, 20));
  }
});

test('Kitty: a picture is sent once, and sent again after the screen was cleared or room was made', async () => {
  const { p, tui, take } = await terminal('\x1b[?62;c', { KITTY_WINDOW_ID: '1' });
  const sends = s => (s.match(/a=t/g) || []).length;
  p.put([dot(3, 4, 'a')]);
  assert.equal(sends(take()), 1);
  p.put([dot(4, 4, 'a')]);
  let s = take();
  assert.equal(sends(s), 0);
  assert.ok(/a=d,d=i/.test(s) && /a=p/.test(s));
  tui.terminal.write(frame('\x1b[2J\x1b[1;1H\x1b[2Kall new'));
  assert.equal(sends(take()), 1);
  /* Kitty drops everything that isn't on the screen when it forgets one, so nothing new may have been sent before that */
  for (let i = 0; i < 400; i++) {
    p.put([dot(3, 4, `n${i}`)]);
    s = take();
    if (s.includes('d=I')) assert.ok(s.lastIndexOf('d=I') < s.indexOf('a=t'));
  }
  p.put([dot(3, 4, 'a')]);
  assert.equal(sends(take()), 1);
});

test('a painted sheet is cut into pieces, and a window over it stays free', async () => {
  const { p } = await terminal('\x1b[?62;4c');
  const w = 20,
    h = 20,
    px = new Uint32Array(w * h);
  for (const [x, y] of [[1, 15], [2, 15], [12, 10]]) px[y * w + x] = 0xff00ff00; // prettier-ignore
  const l = p.cut({ w, h, px, rows: [0, h] }, 5);
  assert.deepEqual(where(l.map(q => ({ ...q, width: q.w, height: q.h }))), [
    [0, 3, 2, 1],
    [6, 2, 1, 1],
  ]);
  p.put(l);
  assert.ok(p.at(6, 2) && !p.at(5, 2));
  assert.ok(p.cut({ w, h, px, rows: [0, h] }, 5, () => true).every(q => q.px.every(v => !v)));
});

test('a picture in the panel is cut where what it stands in ends', () => {
  const g = createGrid(10, 5);
  g.within({ x: 0, y: 0, width: 3, height: 5 }, () => g.drawImage(dot(2, 1, 'a')));
  assert.deepEqual(where(g.images.map(q => ({ ...q, width: q.w, height: q.h }))), [[2, 1, 1, 2]]);
  assert.equal(g.images[0].px.length, 400);
});

/* a terminal where writing in a cell takes the picture there away, as it is with Sixel */
test('whatever Pi writes in between, every picture is whole and none is left behind', async () => {
  const { p, tui, take } = await terminal('\x1b[?62;4c'),
    cells = Array.from({ length: 10 }, () => Array.from({ length: 40 }, () => new Set())),
    lines = [...tui.previousScreen],
    names = new Map();
  let seed = 7;
  const next = most => (seed = (seed * 48271) % 2147483647) % most;
  const any = () =>
    Array.from({ length: next(4) }, () => {
      const q = dot(next(37), next(8), '', 1 + next(3), 1 + next(3)),
        c = next(60);
      q.px.fill((0xff000000 | (c * 4)) >>> 0);
      q.key = `${c} ${q.w} ${q.h}`;
      return q;
    });
  const read = s => {
    for (const [, y, x, body, y2, line] of s.matchAll(/\x1b\[(\d+);(\d+)H(\x1bP[^\x1b]*)|\x1b\[(\d+);1H\x1b\[2K([^\x1b]*)/g))
      if (!body) {
        cells[y2 - 1].forEach(c => c.clear());
        lines[y2 - 1] = line;
      } else {
        const [, wide, high] = /"1;1;(\d+);(\d+)/.exec(body);
        for (let j = 0; j < high / 20; j++)
          for (let i = 0; i < wide / 10; i++) cells[y - 1 + j][x - 1 + i].add(`${y} ${x} ${names.get(body)}`);
      }
  };
  let l = [];
  p.latest = () => l;
  p.put(l);
  for (let i = 0; i < 500; i++) {
    if (next(3)) l = any().map(q => pictures.crop(q, 0, 0, 40, 9)).filter(Boolean); // prettier-ignore
    for (const q of l) names.set(pictures.sixel(q.px, q.wide, q.high).slice(0, -2), q.key);
    if (next(2)) p.put(l);
    else {
      const rows = [...new Set([next(10), next(10)])];
      tui.terminal.write(frame(rows.map(y => `\x1b[${y + 1};1H\x1b[2Know ${i} ${y}`).join('')));
      for (const y of rows) tui.previousScreen[y] = `now ${i} ${y}`;
      if (!rows.length) p.put(l);
    }
    read(take());
    const want = cells.map(c => c.map(() => new Set()));
    for (const q of l)
      for (let j = 0; j < q.h; j++) for (let k = 0; k < q.w; k++) want[q.y + j][q.x + k].add(`${q.y + 1} ${q.x + 1} ${q.key}`);
    assert.deepEqual(cells, want, `after step ${i}`);
    assert.deepEqual(lines, tui.previousScreen);
  }
});
