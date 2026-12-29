/* All that the stream window and the frame around it can do */
const { contextBridge, ipcRenderer } = require('electron');
const HEARD = ['stream', 'hear', 'draws', 'at'],
  SAID = ['ready', 'near', 'save', 'menu', 'pull', 'let', 'lines', 'draws', 'close'];
contextBridge.exposeInMainWorld('stream', {
  begin: () => ipcRenderer.invoke('stream:begin'),
  say: (what, value) => SAID.includes(what) && ipcRenderer.send('stream:say', what, value),
  on: (what, fn) => HEARD.includes(what) && ipcRenderer.on(what, (_, value) => fn(value)),
});
