/**
 * 设置相关类型定义
 * T010: src/shared/types/settings.ts
 */

import { ISODateTime } from './common';

// 语言代码
export type LocaleCode = 'zh-CN' | 'en-US';

// 应用主题
export type AppTheme = 'light' | 'dark' | 'system';

// 应用偏好设置
export interface AppPreferences {
  // 界面设置
  locale: LocaleCode;
  theme: AppTheme;
  
  // 窗口状态
  windowState?: {
    width: number;
    height: number;
    x?: number;
    y?: number;
    maximized?: boolean;
  };
  
  // 业务设置
  defaultRentalDays?: number;
  defaultPageSize?: number;
  
  // 同步设置
  lastSyncTime?: ISODateTime;
  autoSync?: boolean;
  
  // 其他设置
  [key: string]: unknown;
}

// 默认偏好设置
export const DEFAULT_PREFERENCES: AppPreferences = {
  locale: 'zh-CN',
  theme: 'system',
  defaultRentalDays: 7,
  defaultPageSize: 20,
  autoSync: false
};

// 应用信息
export interface AppInfo {
  name: string;
  version: string;
  buildNumber?: string;
  electronVersion?: string;
  nodeVersion?: string;
  platform?: string;
}

// 设置读写结果
export interface PreferencesReadResult {
  success: boolean;
  preferences?: AppPreferences;
  error?: string;
}

export interface PreferencesWriteResult {
  success: boolean;
  error?: string;
}

// 帮助函数：合并偏好设置
export function mergePreferences(
  existing: Partial<AppPreferences>,
  updates: Partial<AppPreferences>
): AppPreferences {
  return {
    ...DEFAULT_PREFERENCES,
    ...existing,
    ...updates
  };
}

// 帮助函数：验证语言代码
export function isValidLocale(code: string): code is LocaleCode {
  return ['zh-CN', 'en-US'].includes(code);
}

// 帮助函数：验证主题
export function isValidTheme(theme: string): theme is AppTheme {
  return ['light', 'dark', 'system'].includes(theme);
}
