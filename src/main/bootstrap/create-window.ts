/**
 * 窗口创建模块
 * T012: src/main/bootstrap/create-window.ts
 */

import { BrowserWindow, screen, app } from 'electron';
import * as path from 'node:path';

// 窗口默认配置
const DEFAULT_WINDOW_CONFIG = {
  width: 1200,
  height: 800,
  minWidth: 800,
  minHeight: 600,
  show: false, // 先不显示，等待加载完成
  center: true,
  titleBarStyle: 'default' as const,
  webPreferences: {
    // 安全设置：必须启用 contextIsolation
    contextIsolation: true,
    // 安全设置：必须关闭 nodeIntegration
    nodeIntegration: false,
    // 安全设置：关闭 worker 中的 nodeIntegration
    nodeIntegrationInWorker: false,
    // 安全设置：禁用远程模块
    enableRemoteModule: false,
    // 预加载脚本路径（相对路径，由 electron-vite 处理）
    preload: path.join(__dirname, '../../preload/index.js')
  }
};

/**
 * 创建主窗口
 */
export async function createWindow(): Promise<BrowserWindow> {
  // 获取屏幕尺寸以计算合适的窗口大小
  const primaryDisplay = screen.getPrimaryDisplay();
  const { workAreaSize } = primaryDisplay;
  
  // 计算窗口尺寸（占屏幕的 80%，但不超过默认值）
  const windowWidth = Math.min(
    DEFAULT_WINDOW_CONFIG.width,
    Math.floor(workAreaSize.width * 0.8)
  );
  const windowHeight = Math.min(
    DEFAULT_WINDOW_CONFIG.height,
    Math.floor(workAreaSize.height * 0.8)
  );

  // 创建窗口
  const mainWindow = new BrowserWindow({
    ...DEFAULT_WINDOW_CONFIG,
    width: windowWidth,
    height: windowHeight,
    webPreferences: {
      ...DEFAULT_WINDOW_CONFIG.webPreferences
    }
  });

  // 根据环境加载内容
  if (process.env.VITE_DEV_SERVER_URL) {
    // 开发环境：加载 Vite 开发服务器 URL
    await mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
    // 自动打开开发者工具（可选）
    if (process.env.OPEN_DEVTOOLS === 'true') {
      mainWindow.webContents.openDevTools();
    }
  } else {
    // 生产环境：加载打包后的文件
    await mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  // 窗口准备好后显示
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // 处理窗口关闭
  mainWindow.on('closed', () => {
    // 窗口已关闭，可以进行清理工作
  });

  return mainWindow;
}

/**
 * 获取窗口配置（用于测试）
 */
export function getWindowConfig() {
  return { ...DEFAULT_WINDOW_CONFIG };
}

export default createWindow;
