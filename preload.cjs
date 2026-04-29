const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  runCommand: (cmd) => ipcRenderer.invoke('run-command', cmd)
});
