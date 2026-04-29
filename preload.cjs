const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  runCommand: (cmd) => ipcRenderer.send('run-command', cmd),
  stopCommand: () => ipcRenderer.send('stop-command'),
  onOutput: (callback) => ipcRenderer.on('command-output', (_, data) => callback(data)),
  onComplete: (callback) => ipcRenderer.on('command-complete', callback)
});
