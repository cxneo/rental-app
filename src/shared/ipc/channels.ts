/**
 * IPC Channel 常量定义
 * T009: src/shared/ipc/channels.ts
 * 
 * 命名规范: <domain>:<action>
 */

// 资产管理
export const ASSET_CHANNELS = {
  LIST_PRODUCTS: 'assets:list-products',
  LIST_AVAILABLE_UNITS: 'assets:list-available-units',
  GET_ASSET_DETAIL: 'assets:get-detail',
} as const;

// 客户管理
export const CUSTOMER_CHANNELS = {
  CREATE: 'customers:create',
  SEARCH: 'customers:search',
  GET_DETAIL: 'customers:get-detail',
  UPDATE: 'customers:update',
} as const;

// 订单管理
export const ORDER_CHANNELS = {
  CREATE: 'orders:create',
  GET_DETAIL: 'orders:get-detail',
  LIST: 'orders:list',
  SUBMIT_RETURN: 'orders:submit-return',
  CANCEL: 'orders:cancel',
  EXTEND: 'orders:extend',
} as const;

// 维修管理
export const MAINTENANCE_CHANNELS = {
  CREATE: 'maintenance:create',
  UPDATE: 'maintenance:update',
  GET_DETAIL: 'maintenance:get-detail',
  LIST: 'maintenance:list',
} as const;

// 合同管理
export const CONTRACT_CHANNELS = {
  GENERATE: 'contracts:generate',
  SAVE_DRAFT: 'contracts:save-draft',
  GET_DETAIL: 'contracts:get-detail',
  EXPORT_PDF: 'contracts:export-pdf',
} as const;

// 看板与报表
export const DASHBOARD_CHANNELS = {
  GET_STATS: 'dashboard:get-stats',
  GET_RENTAL_TRENDS: 'dashboard:get-rental-trends',
  GET_REVENUE_REPORT: 'dashboard:get-revenue-report',
} as const;

// 设置中心
export const SETTINGS_CHANNELS = {
  GET_PREFERENCES: 'settings:get-preferences',
  SAVE_PREFERENCES: 'settings:save-preferences',
  GET_APP_INFO: 'settings:get-app-info',
} as const;

// 所有通道汇总
export const IPC_CHANNELS = {
  ASSETS: ASSET_CHANNELS,
  CUSTOMERS: CUSTOMER_CHANNELS,
  ORDERS: ORDER_CHANNELS,
  MAINTENANCE: MAINTENANCE_CHANNELS,
  CONTRACTS: CONTRACT_CHANNELS,
  DASHBOARD: DASHBOARD_CHANNELS,
  SETTINGS: SETTINGS_CHANNELS,
} as const;

// 导出类型
export type AssetChannel = typeof ASSET_CHANNELS[keyof typeof ASSET_CHANNELS];
export type CustomerChannel = typeof CUSTOMER_CHANNELS[keyof typeof CUSTOMER_CHANNELS];
export type OrderChannel = typeof ORDER_CHANNELS[keyof typeof ORDER_CHANNELS];
export type MaintenanceChannel = typeof MAINTENANCE_CHANNELS[keyof typeof MAINTENANCE_CHANNELS];
export type ContractChannel = typeof CONTRACT_CHANNELS[keyof typeof CONTRACT_CHANNELS];
export type DashboardChannel = typeof DASHBOARD_CHANNELS[keyof typeof DASHBOARD_CHANNELS];
export type SettingsChannel = typeof SETTINGS_CHANNELS[keyof typeof SETTINGS_CHANNELS];

export type IpcChannel = 
  | AssetChannel 
  | CustomerChannel 
  | OrderChannel 
  | MaintenanceChannel 
  | ContractChannel 
  | DashboardChannel 
  | SettingsChannel;
