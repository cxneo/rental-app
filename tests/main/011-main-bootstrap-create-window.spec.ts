import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { BrowserWindow } from 'electron';

// Mock electron
vi.mock('electron', () => ({
  BrowserWindow: vi.fn().mockImplementation(() => ({
    loadURL: vi.fn(),
    loadFile: vi.fn(),
    on: vi.fn(),
    once: vi.fn(),
    show: vi.fn(),
    hide: vi.fn(),
    close: vi.fn(),
    isDestroyed: vi.fn().mockReturnValue(false),
    webContents: {
      send: vi.fn(),
      on: vi.fn(),
      once: vi.fn(),
      isLoading: vi.fn().mockReturnValue(false),
      isLoadingMainFrame: vi.fn().mockReturnValue(false),
    },
    setMenu: vi.fn(),
    setMenuBarVisibility: vi.fn(),
    setAutoHideMenuBar: vi.fn(),
  })),
  screen: {
    getPrimaryDisplay: vi.fn().mockReturnValue({
      workAreaSize: { width: 1920, height: 1080 }
    })
  },
  app: {
    getAppPath: vi.fn().mockReturnValue('/mock/app/path'),
    isPackaged: false,
  }
}));

describe('T011: main/bootstrap/create-window', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create BrowserWindow with correct configuration', async () => {
    // 动态导入被测模块（因为需要等待 mock 设置完成）
    const { createWindow } = await import('../../src/main/bootstrap/create-window');
    
    const window = await createWindow();
    
    expect(window).toBeDefined();
    expect(BrowserWindow).toHaveBeenCalled();
    
    // 验证 BrowserWindow 配置
    const callArgs = (BrowserWindow as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    
    // 必须启用 contextIsolation
    expect(callArgs.webPreferences.contextIsolation).toBe(true);
    
    // 必须关闭 nodeIntegration
    expect(callArgs.webPreferences.nodeIntegration).toBe(false);
    
    // 必须关闭 nodeIntegrationInWorker
    expect(callArgs.webPreferences.nodeIntegrationInWorker).toBe(false);
    
    // 必须关闭 enableRemoteModule（如果存在）
    if ('enableRemoteModule' in callArgs.webPreferences) {
      expect(callArgs.webPreferences.enableRemoteModule).toBe(false);
    }
  });

  it('should not allow nodeIntegration in renderer', async () => {
    const { createWindow } = await import('../../src/main/bootstrap/create-window');
    
    await createWindow();
    
    const callArgs = (BrowserWindow as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    
    // 渲染进程绝对不允许直接访问 Node.js API
    expect(callArgs.webPreferences.nodeIntegration).not.toBe(true);
    expect(callArgs.webPreferences.contextIsolation).toBe(true);
  });

  it('should create window with correct dimensions', async () => {
    const { createWindow } = await import('../../src/main/bootstrap/create-window');
    
    await createWindow();
    
    const callArgs = (BrowserWindow as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    
    // 验证窗口尺寸合理
    expect(callArgs.width).toBeGreaterThanOrEqual(800);
    expect(callArgs.height).toBeGreaterThanOrEqual(600);
    expect(callArgs.minWidth).toBeGreaterThanOrEqual(400);
    expect(callArgs.minHeight).toBeGreaterThanOrEqual(300);
  });
});
