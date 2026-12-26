const { app, BrowserWindow, Tray, Menu, ipcMain, screen, globalShortcut, shell, clipboard, dialog, desktopCapturer } = require('electron');
const path = require('path');
const fs = require('fs');
const { exec, spawn } = require('child_process');

let petWindow = null;
let chatWindow = null;
let charWindow = null;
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

// 创建角色选择窗口
function createCharacterWindow() {
  if (charWindow) {
    charWindow.focus();
    return;
  }
  charWindow = new BrowserWindow({
    width: 560,
    height: 440,
    frame: false,
    resizable: true,
    minimizable: false,
    maximizable: false,
    webPreferences: {
      preload: path.join(__dirname, '..', 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  charWindow.loadFile(path.join(__dirname, '..', 'renderer', 'characters.html'));
  charWindow.on('closed', () => { charWindow = null; });
}

function createTray() {
  // 使用内置图标，避免外部资源依赖
  const icon = require('electron').nativeImage.createEmpty();
  tray = new Tray(icon);
  const menu = Menu.buildFromTemplate([
    { label: '显示聊天窗口', click: () => createChatWindow() },
    { label: '选择角色…', click: () => createCharacterWindow() },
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
  // 角色变更时通知宠物窗口与角色选择窗口实时更新
  if (key === 'character') {
    if (petWindow && !petWindow.isDestroyed()) petWindow.webContents.send('character:changed', value);
    if (charWindow && !charWindow.isDestroyed()) charWindow.webContents.send('character:changed', value);
  }
  return cfg;
});
ipcMain.handle('window:openChat', () => createChatWindow());
ipcMain.handle('window:openCharacterPicker', () => createCharacterWindow());
ipcMain.handle('window:closeCharacterPicker', () => { if (charWindow) charWindow.close(); });
ipcMain.handle('window:minimizeChat', () => { if (chatWindow) chatWindow.hide(); });
ipcMain.handle('window:closeChat', () => { if (chatWindow) chatWindow.close(); });
ipcMain.handle('window:drag', (e, dx, dy) => {
  if (petWindow) {
    const [x, y] = petWindow.getPosition();
    petWindow.setPosition(x + dx, y + dy);
  }
});
ipcMain.handle('app:quit', () => app.quit());

// ==================== 控制电脑（帮工作）能力 ====================
// 默认关闭，且每次敏感操作需经用户确认（由渲染层弹确认框）
ipcMain.handle('pc:openUrl', async (e, url) => {
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) {
    return { ok: false, error: '仅支持 http/https 链接' };
  }
  try { await shell.openExternal(url); return { ok: true }; }
  catch (err) { return { ok: false, error: err.message }; }
});

ipcMain.handle('pc:openPath', async (e, target) => {
  if (typeof target !== 'string' || !target) return { ok: false, error: '路径为空' };
  try { await shell.openPath(target); return { ok: true }; }
  catch (err) { return { ok: false, error: err.message }; }
});

ipcMain.handle('pc:openApp', async (e, appName) => {
  // 仅允许打开常见系统应用（白名单），避免任意命令
  const map = {
    '记事本': 'notepad',
    'notepad': 'notepad',
    '计算器': 'calc',
    'calc': 'calc',
    '画图': 'mspaint',
    'mspaint': 'mspaint',
    '资源管理器': 'explorer',
    'explorer': 'explorer',
    'cmd': 'cmd',
    '命令提示符': 'cmd',
    '任务管理器': 'taskmgr',
    'taskmgr': 'taskmgr',
    '记事本2': 'notepad'
  };
  const cmd = map[appName] || map[String(appName).toLowerCase()];
  if (!cmd) return { ok: false, error: '不支持的应用：' + appName };
  try {
    await new Promise((res, rej) => {
      const p = spawn(cmd, [], { detached: true, stdio: 'ignore' });
      p.on('error', rej);
      p.unref();
      res();
    });
    return { ok: true };
  } catch (err) { return { ok: false, error: err.message }; }
});

ipcMain.handle('pc:clipboardRead', () => ({ ok: true, text: clipboard.readText() }));
ipcMain.handle('pc:clipboardWrite', (e, text) => {
  clipboard.writeText(String(text || ''));
  return { ok: true };
});

ipcMain.handle('pc:runCommand', async (e, command) => {
  // 执行 shell 命令：必须用户已确认（渲染层确认后才会调用）
  if (typeof command !== 'string' || !command.trim()) return { ok: false, error: '命令为空' };
  return await new Promise((resolve) => {
    exec(command, { timeout: 30000, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) resolve({ ok: false, error: err.message, stdout, stderr });
      else resolve({ ok: true, stdout, stderr });
    });
  });
});

ipcMain.handle('pc:screenshot', async (e) => {
  try {
    const sources = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: 0, height: 0 } });
    if (!sources.length) return { ok: false, error: '未获取到屏幕' };
    const img = sources[0].thumbnail.toDataURL();
    return { ok: true, dataUrl: img };
  } catch (err) { return { ok: false, error: err.message }; }
});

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
