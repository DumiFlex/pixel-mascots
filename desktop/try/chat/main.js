/* A window that takes files, as a chat does, and writes down what was dropped on it: electron desktop/try/chat <file> x y w h */
import { app, BrowserWindow, ipcMain } from 'electron';
import fs from 'node:fs';
const [into, x, y, width, height] = process.argv.slice(-5).map((v, i) => (i ? Number(v) : v));
const page = `<body style="margin:0;background:#313338;color:#ddd;font:20px sans-serif"><p style="padding:20px">A chat</p><script>
  const { ipcRenderer } = require('electron');
  addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; document.body.style.background = '#5865f2'; });
  addEventListener('drop', async e => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    ipcRenderer.send('got', f ? { name: f.name, type: f.type, bytes: new Uint8Array(await f.arrayBuffer()) } : null);
  });
</script>`;
app.setPath('userData', `${into}-chat`);
app.whenReady().then(() => {
  const win = new BrowserWindow({
    x,
    y,
    width,
    height,
    frame: false,
    webPreferences: { nodeIntegration: true, contextIsolation: false },
  });
  win.loadURL(`data:text/html,${encodeURIComponent(page)}`);
  win.webContents.once('did-finish-load', () => fs.writeFileSync(`${into}.on`, ''));
  ipcMain.on('got', (_, f) => {
    if (f) fs.writeFileSync(`${into}.bytes`, f.bytes);
    fs.writeFileSync(into, JSON.stringify(f && { name: f.name, type: f.type }));
  });
});
