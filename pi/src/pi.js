/* The mascots in Pi, the coding agent for the terminal. The whole player runs here, in Pi's own process, and is drawn
   over Pi's text: as real pictures (pictures.js), or in blocks (opencode/src/blocks.js, screen.js) where the terminal has none. They stand on the message box, and the panel is OpenCode's, in a window
   of ours (window.js). */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getAgentDir } from '@earendil-works/pi-coding-agent';
import { createSheet } from '../../opencode/src/blocks.js';
import { createGround, depths } from '../../opencode/src/ground.js';
import { player as load } from '../../opencode/src/load.js';
import { openPage } from '../../opencode/src/open.js';
import { painter } from '../../opencode/src/paint.js';
import { createPanel } from '../../opencode/src/terminal-panel.js';
import { createGrid } from './boxes.js';
import { createKeep } from './keep.js';
import { createPictures } from './pictures.js';
import { createScreen, groundOf } from './screen.js';
import { createSignals } from './signals.js';
import { createWindow } from './window.js';

const NAME = 'pixel-mascots',
  HIDDEN = 0.4, // how much of somebody may be behind the panel, for the rest to be seen beside it
  LITTLE = 28, // rows a window has to have for more than tiny ones
  BEAT = 40, // ms from one look at them to the next
  REST = 120, // and once nothing has moved for a while:
  AWAY = 500, // and while they are switched off, or something stands in the place of the message box
  CALM = 600,
  FIND = 200, // from one look for your messages to the next
  EDGE = 3, // cells at the edges of the window nobody stands on
  LEAST = 60, // drawn pixels nobody can stand on less than
  ROOM = 6, // how many rows of the screen have to be over a message, for somebody on it
  LOWEST = 14, // rows and columns a window has to have for them to come
  NARROW = 40,
  FINE = /kitty|ghostty|foot/i, // these draw all eight parts of a cell themselves, whatever the font
  HOST = {
    cross: true,
    places: [
      ['box', 'Message box'],
      ['chat', 'Your messages'],
      ['ceiling', 'Top of the screen'],
    ],
    placesHelp:
      'Those who fly go to your messages, and those who can hang go to the top of the screen. The others stay where you put them.',
    newest: 'Pi tells you when there is a newer one. Then "pi update --extensions" gets it.',
  };
const version = () => {
  try {
    return JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version || '';
  } catch {
    return '';
  }
};

/* how much of a picture is behind a window */
const covered = (q, { col, row, width, height }) =>
  (Math.max(0, Math.min(q.x + q.w, col + width) - Math.max(q.x, col)) *
    Math.max(0, Math.min(q.y + q.h, row + height) - Math.max(q.y, row))) /
  (q.w * q.h);

function start(ctx, tui) {
  const player = load(),
    sheet = createSheet(player),
    theme = () => ctx.ui.theme,
    screen = createScreen({ tui, theme }),
    pictures = createPictures({ tui }),
    window = createWindow({ tui, theme, screen }),
    copy = v => (v ? JSON.parse(JSON.stringify(v)) : undefined),
    keep = createKeep(join(getAgentDir(), `${NAME}.json`), other => {
      for (const kind of ['save', 'settings']) if (other[kind]) stage.store?.receive(kind, copy(other[kind]));
      for (const k of ['size', 'large', 'blocks', 'told', 'greeted']) if (k in other) keep.data[k] = other[k];
    }),
    own = keep.data;
  let page = null, // the whole screen, in cells
    place = null, // the message box
    cards = [], // your messages
    foundAt = 0,
    movedAt = 0,
    seen = '',
    pieces = [], // the pictures of them
    cutFor = '', // and what they had to make room for
    timer = null,
    gone = false;

  /* 'pictures', or blocks: 'fine' ones for eight pixels in a cell, 'plain' ones for four quarters */
  const look = () => {
    if (own.blocks === 'fine' || own.blocks === 'plain') return own.blocks;
    if (pictures.ready) return 'pictures';
    return FINE.test(`${process.env.TERM} ${process.env.TERM_PROGRAM} ${process.env.KITTY_WINDOW_ID ? 'kitty' : ''}`)
      ? 'fine'
      : 'plain';
  };
  /* as in OpenCode: small ones, unless you want them otherwise, and tiny ones in a low window, or they would fill it */
  const size = () => (own.size === 'tiny' && look() !== 'pictures' ? 'small' : own.size || 'small'),
    /* how large a drawn pixel is on the screen, in a picture, and in how many steps it moves on */
    scale = () =>
      Math.max(
        1,
        Math.round(pictures.cell()[1] / (size() === 'large' ? 2.5 : size() === 'tiny' || tui.terminal.rows < LITTLE ? 7.5 : 5)),
      ),
    steps = () => (look() === 'pictures' ? [5, 4, 3, 2, 1].find(n => scale() % n === 0) : 1),
    /* drawn pixels in a cell */
    grain = () => (look() === 'pictures' ? pictures.cell().map(v => v / scale()) : size() === 'large' ? [1, 2] : [2, 4]),
    letters = () => ({ w: grain()[0], h: grain()[1], most: 30 });
  const ground = createGround({ size: grain, page: () => page, edge: EDGE }),
    /* a line in the middle of a row is all the message box has around it. In a picture they stand on that; blocks would cut it,
       so those stand a pixel over the row */
    top = () => ({ ...place, y: place.y + (look() === 'pictures' ? 0.45 : -1 / grain()[1]) }),
    box = ground.element(() => place && { ...top(), h: 3 }),
    deep = () => (page && place ? depths(page, top(), null, Math.ceil(LEAST / grain()[0])) : []),
    floors = [0, 1, 2].map(i => ground.element(() => deep()[i] && { ...deep()[i], h: 1 }));
  const visit = url => {
    openPage(url);
    ctx.ui.notify(`Opened in your browser: ${url}`, 'info');
  };
  const stage = player.createStage({
    packs: player.packs,
    key: `pi-${NAME}`,
    kept: { save: copy(own.save), settings: copy(own.settings) },
    letters: letters(),
    density: 1,
    still: () => false,
    clouds: false,
    screens: () =>
      deep().map(q => {
        const [w, h] = grain();
        return { x0: q.x * w, y0: 0, x1: (q.x + q.w) * w, y1: q.y * h };
      }),
    places: [
      { id: 'box', elements: () => (place ? [box] : []) },
      { id: 'chat', fresh: true, high: true, elements: () => cards.filter(b => !b.isDestroyed).map(ground.of) },
      { id: 'ceiling', fresh: true, hang: true },
      { id: 'floor', elements: () => floors.slice(0, deep().length) },
    ],
    defaults: { sound: false, size: 'small', places: ['box', 'chat', 'ceiling'] },
    onKeep: (kind, v) => keep.set({ [kind]: JSON.parse(v) }),
    onOpen() {},
    onPanel(id, tab) {
      panel.show(tab || 'care', id);
      return true;
    },
  });
  const panel = createPanel({
    ctx: window.ctx,
    player,
    stage,
    pixels: pictures,
    look,
    own: () => ({ size: size(), blocks: own.blocks || 'auto' }),
    setOwn: change => keep.set(change),
    update() {},
    notes() {},
    open: visit,
    host: HOST,
  });
  const signals = createSignals(kind => stage.moment(kind));

  /* Your messages have a colour of their own behind them. Pi doesn't say where they are, so they are looked for on the screen.
     Each is known again by its words, so whoever sits on one goes along when it moves */
  const findCards = () => {
    const colour = theme().getBgAnsi('userMessageBg'),
      lines = colour && screen.full ? screen.lines() : [],
      found = [];
    let now = null;
    lines.slice(0, place.y).forEach((line, y) => {
      const mine = line.includes(colour) && groundOf(line);
      if (!mine || mine.grounds[1] !== colour) return void (now = null);
      if (now) {
        now.height++;
        now.words += mine.text.trim();
      } else found.push((now = { x: 0, y, width: page.w, height: 1, words: mine.text.trim() }));
    });
    const l = found.filter(q => q.y >= ROOM),
      next = l.map(q => {
        const b = cards.find(c => c.words === q.words && !c.taken) || {};
        return Object.assign(b, q, { taken: true, isDestroyed: false });
      });
    for (const b of cards) if (!next.includes(b)) b.isDestroyed = true;
    for (const b of next) b.taken = false;
    cards = next;
  };
  const behind = () => (theme().appearance === 'light' ? 0xffffffff : 0xff18181a);

  /* and where only the outline of a foot would lie on that line, the line stays whole */
  const spare = () => {
    const { w, px } = sheet.painted,
      [cw, ch] = grain(),
      from = place.y * ch * w;
    for (let x = 0; x < w; x += cw) {
      let low = 0;
      for (let y = 1; y < ch; y++) for (let i = 0; i < cw; i++) low |= px[from + y * w + x + i];
      if (!low) for (let i = 0; i < cw; i++) px[from + x + i] = 0;
    }
  };

  /* ---- the pointer ---- */
  let held = false,
    over = false;
  const point = (type, { x, y, button }) => {
    const [w, h] = grain();
    stage.point(type, (x + 0.5) * w, (y + 0.5) * h, button & 3);
  };
  const there = ({ x, y }) => {
    const q = window.bounds();
    if (q ? x >= q.col && x < q.col + q.width && y >= q.row && y < q.row + q.height : !screen.alone) return false;
    return pictures.at(x, y) || screen.at(x, y);
  };
  /* true: it was for one of them, and Pi doesn't hear of it. The wheel comes by another way, and scrolls as ever */
  screen.mouse(raw => {
    if (window.beside(raw)) return true;
    const moves = raw.button & 32,
      free = (raw.button & 3) === 3;
    if (held) {
      point(raw.release ? 'up' : 'move', raw);
      if (raw.release) held = false;
      return true;
    }
    if (!raw.release && (!moves || free) && there(raw)) {
      over = true;
      held = !moves;
      point(held ? 'down' : 'move', raw);
      return true;
    }
    if (over) stage.point('out');
    return (over = false);
  });

  /* A picture would lie over a window too, so they are cut where one is: over our own panel, and gone while Pi has a menu open.
     That may change between two looks at them, and then it is done anew for the frame Pi is just writing */
  let painted = false,
    opens = 0; // looks at them until the panel is drawn
  const free = () => `${JSON.stringify(window.bounds())} ${window.open || screen.alone}`;
  const cut = () => {
    cutFor = free();
    const lies = window.bounds(),
      under = (x, y) => x >= lies.col && x < lies.col + lies.width && y >= lies.row && y < lies.row + lies.height;
    pieces = painted && (window.open || screen.alone) ? pictures.cut(sheet.painted, scale() / steps(), lies && under) : [];
    /* of somebody who is mostly behind the panel, a foot or a beak beside it would only look like a mistake */
    if (lies) pieces = pieces.filter(q => covered(q, lies) < HIDDEN);
  };
  const all = () => {
    if (free() !== cutFor) cut();
    return [...pieces, ...window.images()];
  };
  pictures.latest = all;
  /* the text has scrolled: whoever sits on one of your messages goes along at once */
  pictures.scrolled = () => {
    if (gone || window.open || !cards.length) return;
    foundAt = 0;
    clearTimeout(timer);
    timer = setTimeout(turn, 0);
  };

  const beat = () => {
    const t0 = performance.now(),
      { w, h } = screen.size();
    let moves = false;
    screen.listen();
    pictures.ask();
    /* until 0.1.0 such a terminal only got blocks. Whoever picked a kind of them had no pictures to pick, so that counts once more */
    if (pictures.told && !own.told) keep.set({ told: true, ...(own.blocks && { blocks: 'auto' }) });
    /* the panel lies over it, but only once it is drawn: until then the box may still move */
    if (!panel.open) place = w >= NARROW && h >= LOWEST ? screen.box() : null;
    else if (!window.bounds()) place = screen.box() || place;
    page = { x: 0, y: 0, w, h };
    if (place) {
      if (t0 - foundAt > FIND) {
        foundAt = t0;
        findCards();
      }
      stage.state(signals.read());
      stage.letters(letters());
      stage.density(steps());
      const cells = grain(),
        list = stage.beat({ width: Math.floor(w * cells[0]), height: Math.floor(h * cells[1]) }),
        real = look() === 'pictures',
        lies = window.bounds(),
        now = `${player.sign(list, steps())} ${w} ${h} ${place.y} ${look()} ${cells} ${theme().name} ${lies && Object.values(lies)} ${screen.alone}`;
      if (now !== seen || t0 - movedAt > REST) {
        seen = now;
        sheet.clear(w, h, cells, steps());
        sheet.scene(list, real);
        const grid = createGrid(w, h),
          [cell, text] = painter(grid, 0, 0);
        painted = real;
        if (real) {
          sheet.words(text);
        } else {
          spare();
          sheet.show(cell, text, behind(), look() === 'fine');
        }
        cut();
        moves = screen.show(grid);
      }
      if (!own.greeted && stage.store && !stage.store.settings.pets.length) {
        /* new here: the panel asks who moves in. Only once, and after that there is /mascots */
        keep.set({ greeted: true });
        panel.show('care');
      }
      if (stage.store && !stage.store.version) stage.store.version = version();
    } else {
      screen.hide();
      painted = false;
      pieces = [];
    }
    /* the first look at the panel takes a while. The line you typed for it is gone by then, and they go down with the box first */
    if (opens) opens--;
    else moves = panel.beat() || moves;
    window.beat();
    moves = pictures.put(all()) || moves;
    keep.beat();
    if (moves) movedAt = t0;
    const took = performance.now() - t0;
    if (!gone)
      timer = setTimeout(
        turn,
        Math.max(5, took, (!place || stage.store?.settings.on === false ? AWAY : t0 - movedAt < CALM ? BEAT : REST) - took),
      );
  };
  const turn = () => {
    try {
      beat();
    } catch (e) {
      /* they must never take Pi down with them */
      stop();
      ctx.ui.notify(`The pixel mascots stopped: ${e?.message || e}`, 'warning');
    }
  };
  /* that a key was pressed. Which one isn't looked at */
  const deaf = ctx.ui.onTerminalInput(data => {
    if (pictures.hear(data)) return { consume: true };
    if (!panel.open) stage.typing();
    return undefined;
  });
  const stop = () => {
    if (gone) return;
    gone = true;
    clearTimeout(timer);
    deaf?.();
    if (keep.waits) keep.write();
    window.close();
    pictures.stop();
    screen.stop();
    stage.stop();
  };
  timer = setTimeout(turn, BEAT);
  return {
    signals,
    stop,
    show(tab) {
      if (gone) return ctx.ui.notify('The pixel mascots have stopped. /reload brings them back.', 'info');
      opens = 2;
      return panel.show(tab);
    },
    feed() {
      const { store } = stage;
      if (!store?.world || player.ask(store, 'feedAll')) return;
      ctx.ui.notify(
        store.settings.on === false
          ? 'All of them are away. /mascots brings them back.'
          : 'No snacks left. Finished answers earn more.',
        'info',
      );
    },
  };
}

export default function (pi) {
  let here = null;
  const stop = () => {
    here?.stop();
    here = null;
  };
  pi.on('session_start', (_, ctx) => {
    if (ctx.mode !== 'tui') return;
    stop();
    /* a line above the message box that takes no room, for that is how one gets at Pi's screen */
    ctx.ui.setWidget(NAME, tui => {
      if (!here)
        try {
          here = start(ctx, tui);
        } catch (e) {
          ctx.ui.notify(`The pixel mascots can't come: ${e?.message || e}`, 'warning');
        }
      return { render: () => [], invalidate() {} };
    });
  });
  pi.on('session_shutdown', stop);
  for (const name of createSignals(() => {}).names) pi.on(name, e => void here?.signals.hear(name, e));
  const command = (name, description, run) =>
    pi.registerCommand(name, {
      description,
      handler: async (_, ctx) => {
        if (here) run();
        else if (ctx.hasUI) ctx.ui.notify('The mascots only live in the terminal window of Pi.', 'info');
      },
    });
  command('mascots', 'Feed your pixel mascots, dress them up, and their settings', () => here.show());
  command('feed', 'Every pixel mascot who is here gets a snack', () => here.feed());
}
