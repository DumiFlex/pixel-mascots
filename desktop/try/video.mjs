/* Has all of them sing the carol in a window nobody sees, and makes a video with sound of it. Nothing is heard meanwhile.
     electron desktop/try/video.mjs carol.mp4 [another scene]
   Says how the sound was packed: `aac` plays everywhere, `opus` not on every phone. */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { BrowserWindow, app } from 'electron';

const [out = 'carol.mp4', scene = 'carol'] = process.argv.slice(process.argv.findIndex(x => x.endsWith('video.mjs')) + 1),
  here = x => fileURLToPath(new URL(x, import.meta.url));
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.setPath('userData', here('./.video'));

/* the page without the app around it: it can do nothing on this computer */
const stand = () => {
  const on = {};
  window.on = on;
  window.desktop = new Proxy(
    {
      begin: async () => ({
        settings: { season: false, sound: false },
        save: null,
        own: { can: { windows: true }, off: [], on: [], closed: [], monitors: [], tools: {}, keys: {}, version: '0' },
      }),
      book: async () => ({ moments: [], days: {} }),
      say() {},
      on: (k, f) => (on[k] = f),
    },
    { get: (o, k) => o[k] || (async () => null) },
  );
};
const film = async scene => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  while (!window.pixelMascots || !window.on.desk) await wait(100);
  const [w, h] = [innerWidth, innerHeight],
    { store, moments } = window.pixelMascots,
    pets = ['cobble', 'rollo', 'bruno', 'gus', 'moby', 'brick', 'nimbo', 'nook'];
  const screen = { id: 1, x0: 0, y0: 0, x1: w, y1: h, work: { x0: 0, y0: 0, x1: w, y1: h - 20 } };
  window.on.desk({ w, h, at: [0, 0], full: false, screens: [screen], floors: [{ key: 'f1', x0: 0, x1: w, y: h - 20 }], ceilings: [], edges: [] }); // prettier-ignore
  store.choose(pets[0]);
  store.set({ unlocked: true, sound: false, pets, surprises: 'never', things: 0 });
  await wait(4000);
  moments.list = [];
  store.world.together.play(scene, null, true);
  const open = () => store.world.pets.some(p => p.scene?.open);
  for (let i = 0; i < 20 && !open(); i++) await wait(100);
  for (let i = 0; i < 450 && open(); i++) await wait(200);
  const { list, movie, pictures, tape } = moments,
    { at, on } = moments.pick(list);
  await pictures.ready();
  const o = { list, i: at, only: on.by, store, now: new Date() },
    [first, end] = pictures.spanOf(list, at),
    sound = await tape.play(first, end),
    starts = movie.begins([sound.getChannelData(0)]),
    r = pictures.take({ ...o, from: starts > 6 ? first + (starts - 3) * 1000 : 0 }),
    heard = await movie.packSound(sound, movie.lead(r.ms, starts)),
    begun = performance.now(),
    file = await pictures.talking({ ...r, sound: movie.keepSound(heard) }, 'photo', { t: x => x });
  return {
    file,
    kind: heard.kind,
    scene: on.id,
    from: heard.from,
    seconds: (r.span[1] - r.span[0]) / 1000,
    took: performance.now() - begun,
  };
};

app.whenReady().then(async () => {
  let fine = false;
  try {
    const web = { contextIsolation: false, sandbox: false, backgroundThrottling: false },
      win = new BrowserWindow({ width: 1600, height: 460, show: false, webPreferences: web });
    win.webContents.setAudioMuted(true);
    win.webContents.on('console-message', e => e.level === 'error' && console.log(e.message));
    await win.loadURL('about:blank'); // there has to be a page before anything can be told to it
    win.webContents.debugger.attach();
    await win.webContents.debugger.sendCommand('Page.enable');
    await win.webContents.debugger.sendCommand('Page.addScriptToEvaluateOnNewDocument', { source: `(${stand})()` });
    await win.loadFile(here('../page/index.html'));
    const { file, ...more } = await win.webContents.executeJavaScript(`(${film})(${JSON.stringify(scene)})`);
    writeFileSync(out, file);
    console.log(JSON.stringify({ ...more, bytes: file.length }));
    fine = true;
  } catch (e) {
    console.error(e);
  }
  app.exit(fine ? 0 : 1);
});
