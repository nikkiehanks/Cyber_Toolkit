import { app, BrowserWindow, ipcMain } from 'electron';
import { exec } from 'child_process';

app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: new URL('./preload.cjs', import.meta.url).pathname,
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadURL('http://localhost:5173');
}

app.whenReady().then(createWindow);

// 🔥 This listens for commands from React
ipcMain.handle('run-command', async (event, command) => {
  return new Promise((resolve) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        resolve(`ERROR:\n${error.message}`);
      } else if (stderr) {
        resolve(`STDERR:\n${stderr}`);
      } else {
        resolve(stdout);
      }
    });
  });
});
