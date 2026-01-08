const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setWindowMode: (mode) => ipcRenderer.send('set-window-mode', mode),
  setResolution: (w, h) => ipcRenderer.send('set-resolution', w, h),
  quitGame: () => ipcRenderer.send('quit-app')
});
