const { app, BrowserWindow, Tray, Menu, ipcMain, screen, globalShortcut, shell } = require('electron');
const path = require('path');
const fs = require('fs');

let petWindow = null;
let chatWindow = null;
let tray = null;

// 持久化配置存储
const configPath = path.join(app.getPath('userData'), 'config.json');
function loadConfig() {
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
  } catch (e) {
    return {};
  }
}
function saveConfig(cfg) {
  try {
    fs.writeFileSync(configPath, JSON.stringify(cfg, null, 2), 'utf-8');
  } catch (e) {
    console.error('save config error', e);
  }
}

// 创建桌面宠物悬浮窗
function createPetWindow() {
  const { workArea } = screen.getPrimaryDisplay();
  const w = 220;
  const h = 220;
  petWindow = new BrowserWindow({
    width: w,
    height: h,
    x: workArea.x + workArea.width - w,
    y: workArea.y + workArea.height - h,
    transparent: true,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  petWindow.setAlwaysOnTop(true, 'floating');
  petWindow.loadFile(path.join(__dirname, '..', 'renderer', 'pet.html'));
  petWindow.on('closed', () => { petWindow = null; });
}

// 创建聊天窗口
function createChatWindow() {
  if (chatWindow) {
    chatWindow.focus();
    return;
  }
  chatWindow = new BrowserWindow({
    width: 420,
    height: 600,
    frame: false,
    resizable: true,
    skipTaskbar: false,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  chatWindow.loadFile(path.join(__dirname, '..', 'renderer', 'chat.html'));
  chatWindow.on('closed', () => { chatWindow = null; });
}

function createTray() {
  // 使用内置图标，避免外部资源依赖
  const icon = require('electron').nativeImage.createEmpty();
  tray = new Tray(icon);
  const menu = Menu.buildFromTemplate([
    { label: '显示聊天窗口', click: () => createChatWindow() },
    { label: '显示 / 隐藏宠物', click: () => { if (petWindow) petWindow.isVisible() ? petWindow.hide() : petWindow.show(); } },
    { type: 'separator' },
    { label: '退出', click: () => app.quit() }
  ]);
  tray.setToolTip('DesktopPet 桌面宠物');
  tray.setContextMenu(menu);
  tray.on('double-click', () => createChatWindow());
}

// IPC 处理
ipcMain.handle('config:get', () => loadConfig());
ipcMain.handle('config:set', (e, key, value) => {
  const cfg = loadConfig();
  cfg[key] = value;
  saveConfig(cfg);
  return cfg;
});
ipcMain.handle('window:openChat', () => createChatWindow());
ipcMain.handle('window:minimizeChat', () => { if (chatWindow) chatWindow.hide(); });
ipcMain.handle('window:closeChat', () => { if (chatWindow) chatWindow.close(); });
ipcMain.handle('window:drag', (e, dx, dy) => {
  if (petWindow) {
    const [x, y] = petWindow.getPosition();
    petWindow.setPosition(x + dx, y + dy);
  }
});
ipcMain.handle('app:quit', () => app.quit());

app.whenReady().then(() => {
  createPetWindow();
  createTray();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createPetWindow();
  });
});

app.on('window-all-closed', () => {
  // 桌面宠物常驻，不随窗口关闭退出
});
