const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (key, value) => ipcRenderer.invoke('config:set', key, value),
  openChat: () => ipcRenderer.invoke('window:openChat'),
  minimizeChat: () => ipcRenderer.invoke('window:minimizeChat'),
  closeChat: () => ipcRenderer.invoke('window:closeChat'),
  dragWindow: (dx, dy) => ipcRenderer.invoke('window:drag', dx, dy),
  quit: () => ipcRenderer.invoke('app:quit')
});
