import { app, BrowserWindow, ipcMain } from 'electron';
import { spawn } from 'child_process';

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
let currentProcess = null;

ipcMain.on('run-command', (event, command) => {
  const [cmd, ...args] = command.split(' ');

  currentProcess = spawn(cmd, args);

  currentProcess.stdout.on('data', (data) => {
    event.sender.send('command-output', data.toString());
  });

  currentProcess.stderr.on('data', (data) => {
    event.sender.send('command-output', data.toString());
  });

  currentProcess.on('close', () => {
    event.sender.send('command-complete');
    currentProcess = null;
  });
});

// 🔴 Cancel button support
ipcMain.on('stop-command', () => {
  if (currentProcess) {
    currentProcess.kill();
    currentProcess = null;
  }
});
