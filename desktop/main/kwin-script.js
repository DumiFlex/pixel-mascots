/* Runs inside KWin, the part of KDE that knows about windows, for as long as Pixel Mascots does. It says where windows and
   screens are, which one is in front and where the pointer is. No titles, no contents, and it changes nothing. */
const TO = ['NAME', '/desk', 'io.github.dumiflex.PixelMascots', 'tell'];
const box = r => [Math.round(r.x), Math.round(r.y), Math.round(r.x + r.width), Math.round(r.y + r.height)];
const same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 2);
function desk() {
  const now = workspace.currentDesktop,
    screens = workspace.screens.map(s => ({
      name: s.name,
      box: box(s.geometry),
      work: box(workspace.clientArea(KWin.MaximizeArea, s, now)),
    }));
  const windows = workspace.stackingOrder
    .filter(w => (w.normalWindow || w.dialog || w.utility) && !w.minimized && !w.deleted && w.pid !== OWN)
    .filter(w => w.desktops.length === 0 || w.desktops.includes(now))
    .map(w => {
      const at = box(w.frameGeometry);
      return {
        id: String(w.internalId),
        app: String(w.resourceClass || w.resourceName || ''),
        box: at,
        full: w.fullScreen,
        whole: !w.fullScreen && !w.noBorder && screens.some(s => same(at, s.work)),
        glass: w.keepAbove && w.skipTaskbar,
        front: w.active,
      };
    });
  return { screens, windows, first: workspace.screenOrder && workspace.screenOrder.length ? workspace.screenOrder[0].name : '' };
}
let said = '',
  point = '';
function tell() {
  const s = JSON.stringify(desk());
  if (s !== said) callDBus(...TO, 'desk', (said = s));
}
function follow() {
  const p = workspace.cursorPos,
    s = `${Math.round(p.x)},${Math.round(p.y)}`;
  if (s !== point) callDBus(...TO, 'pointer', (point = s));
}
/* at most once per picture, however much moves */
const later = (fn, ms) => {
  const t = new QTimer();
  t.interval = ms;
  t.singleShot = true;
  t.timeout.connect(fn);
  return () => t.active || t.start();
};
const soon = later(tell, 12),
  pointer = later(follow, 30);
const watch = w => {
  for (const what of ['frameGeometryChanged', 'minimizedChanged', 'fullScreenChanged', 'desktopsChanged', 'activeChanged'])
    if (w[what]) w[what].connect(soon);
};
workspace.windowList().forEach(watch);
workspace.windowAdded.connect(w => (watch(w), soon()));
for (const what of [
  'windowRemoved',
  'windowActivated',
  'currentDesktopChanged',
  'screensChanged',
  'virtualScreenGeometryChanged',
])
  if (workspace[what]) workspace[what].connect(soon);
workspace.cursorPosChanged.connect(pointer);
/* what has no signal of its own: which window lies on top, and panels that come and go */
const again = new QTimer();
again.interval = 1000;
again.timeout.connect(tell);
again.start();
tell();
follow();
