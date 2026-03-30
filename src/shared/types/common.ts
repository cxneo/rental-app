/**
 * 应用共享类型定义
 * T007: src/shared/types/common.ts
 */

// 实体 ID 类型
export type EntityId = string;

// ISO 日期格式 (YYYY-MM-DD)
export type ISODate = string;

// ISO 日期时间格式 (YYYY-MM-DDTHH:mm:ss)
export type ISODateTime = string;

// 金额（分）
export type CurrencyFen = number;

// 应用错误码
export type AppErrorCode =
  | 'OK'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'IO_ERROR'
  | 'DB_ERROR'
  | 'PERMISSION_DENIED'
  | 'UNAUTHORIZED'
  | 'UNKNOWN';

// 应用结果泛型类型
export interface AppResult<T = void> {
  success: boolean;
  code: AppErrorCode;
  message?: string;
  data?: T;
  error?: {
    field?: string;
    message: string;
  }[];
}

// 分页查询参数
export interface PaginationQuery {
  page?: number;
  pageSize?: number;
}

// 分页结果
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 时间范围查询
export interface DateRangeQuery {
  startDate?: ISODate;
  endDate?: ISODate;
}

// 帮助函数：创建成功结果
export function createSuccessResult<T>(data?: T, message?: string): AppResult<T> {
  return {
    success: true,
    code: 'OK',
    message,
    data
  };
}

// 帮助函数：创建错误结果
export function createErrorResult(
  code: AppErrorCode,
  message: string,
  errors?: { field?: string; message: string }[]
): AppResult<never> {
  return {
    success: false,
    code,
    message,
    error: errors
  };
}
