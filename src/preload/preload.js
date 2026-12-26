const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (key, value) => ipcRenderer.invoke('config:set', key, value),
  openChat: () => ipcRenderer.invoke('window:openChat'),
  openCharacterPicker: () => ipcRenderer.invoke('window:openCharacterPicker'),
  closeCharacterPicker: () => ipcRenderer.invoke('window:closeCharacterPicker'),
  onCharacterChanged: (callback) => {
    ipcRenderer.on('character:changed', (e, key) => callback(key));
  },
  minimizeChat: () => ipcRenderer.invoke('window:minimizeChat'),
  closeChat: () => ipcRenderer.invoke('window:closeChat'),
  dragWindow: (dx, dy) => ipcRenderer.invoke('window:drag', dx, dy),
  quit: () => ipcRenderer.invoke('app:quit'),
  // 控制电脑能力
  pcOpenUrl: (url) => ipcRenderer.invoke('pc:openUrl', url),
  pcOpenPath: (target) => ipcRenderer.invoke('pc:openPath', target),
  pcOpenApp: (appName) => ipcRenderer.invoke('pc:openApp', appName),
  pcClipboardRead: () => ipcRenderer.invoke('pc:clipboardRead'),
  pcClipboardWrite: (text) => ipcRenderer.invoke('pc:clipboardWrite', text),
  pcRunCommand: (command) => ipcRenderer.invoke('pc:runCommand', command),
  pcScreenshot: () => ipcRenderer.invoke('pc:screenshot')
});
