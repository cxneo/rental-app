"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const electron = require("electron");
const path = require("node:path");
const log = require("electron-log");
const Database = require("better-sqlite3");
const node_fs = require("node:fs");
function _interopNamespaceDefault(e) {
  const n = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
  if (e) {
    for (const k in e) {
      if (k !== "default") {
        const d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: () => e[k]
        });
      }
    }
  }
  n.default = e;
  return Object.freeze(n);
}
const path__namespace = /* @__PURE__ */ _interopNamespaceDefault(path);
const DEFAULT_WINDOW_CONFIG = {
  width: 1200,
  height: 800,
  minWidth: 800,
  minHeight: 600,
  show: false,
  // 先不显示，等待加载完成
  center: true,
  titleBarStyle: "default",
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
    preload: path__namespace.join(__dirname, "../../preload/index.js")
  }
};
async function createWindow() {
  const primaryDisplay = electron.screen.getPrimaryDisplay();
  const { workAreaSize } = primaryDisplay;
  const windowWidth = Math.min(
    DEFAULT_WINDOW_CONFIG.width,
    Math.floor(workAreaSize.width * 0.8)
  );
  const windowHeight = Math.min(
    DEFAULT_WINDOW_CONFIG.height,
    Math.floor(workAreaSize.height * 0.8)
  );
  const mainWindow2 = new electron.BrowserWindow({
    ...DEFAULT_WINDOW_CONFIG,
    width: windowWidth,
    height: windowHeight,
    webPreferences: {
      ...DEFAULT_WINDOW_CONFIG.webPreferences
    }
  });
  if (process.env.VITE_DEV_SERVER_URL) {
    await mainWindow2.loadURL(process.env.VITE_DEV_SERVER_URL);
    if (process.env.OPEN_DEVTOOLS === "true") {
      mainWindow2.webContents.openDevTools();
    }
  } else {
    await mainWindow2.loadFile(path__namespace.join(__dirname, "../renderer/index.html"));
  }
  mainWindow2.once("ready-to-show", () => {
    mainWindow2.show();
  });
  mainWindow2.on("closed", () => {
  });
  return mainWindow2;
}
const logger = log;
function createDatabaseConnection(dbPath) {
  let database;
  try {
    database = new Database(dbPath);
    database.pragma("foreign_keys = ON");
    database.pragma("journal_mode = WAL");
    return database;
  } catch (error) {
    if (database) {
      database.close();
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to create SQLite database connection at ${dbPath}: ${message}`);
  }
}
function runMigrations(database) {
  const migrationPath = path.join(process.cwd(), "src", "main", "db", "migrations", "0001_base.sql");
  const migrationSql = node_fs.readFileSync(migrationPath, "utf-8");
  database.exec(migrationSql);
}
class PreferencesStore {
  preferences = /* @__PURE__ */ new Map();
  load() {
    return Object.fromEntries(this.preferences.entries());
  }
  get(key, fallback) {
    return this.preferences.has(key) ? this.preferences.get(key) : fallback;
  }
  set(key, value) {
    this.preferences.set(key, value);
  }
}
let mainWindow = null;
async function main() {
  await electron.app.whenReady();
  const preferencesStore = new PreferencesStore();
  preferencesStore.load();
  const database = createDatabaseConnection(electron.app.getPath("userData") + "/rental-app.sqlite3");
  try {
    runMigrations(database);
    mainWindow = await createWindow();
    logger.info("Application window created");
  } catch (error) {
    logger.error("Failed to start application", error);
    throw error;
  }
  electron.app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      electron.app.quit();
    }
  });
  electron.app.on("activate", async () => {
    if (mainWindow === null) {
      mainWindow = await createWindow();
    }
  });
}
void main();
exports.main = main;
