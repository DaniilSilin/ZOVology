import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false, 
      contextIsolation: true,
    },
  });
  win.loadURL('http://localhost:5173');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('set-window-mode', (event, mode) => {
  const win = BrowserWindow.getFocusedWindow();
  if (!win) return;

  if (mode === 'fullscreen') {
    // 1. Настоящий полный экран
    win.setFullScreen(true);
  } 
  else if (mode === 'borderless') {
    win.setFullScreen(false);
    win.maximize(); // Разворачиваем на весь экран
    // В 2026 году это лучший способ имитировать Borderless
  } 
  else if (mode === 'windowed') {
    win.setFullScreen(false);
    win.unmaximize();
    win.setSize(1280, 720); // Устанавливаем стандартный размер
    win.center();
  }
});

ipcMain.on('set-resolution', (event, width, height) => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    win.setSize(parseInt(width), parseInt(height));
    win.center(); // Центрируем окно после смены размера
  }
});


ipcMain.on('quit-app', () => {
  app.quit();
});
