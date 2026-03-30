/**
 * 共享状态常量定义
 * T008: src/shared/constants/statuses.ts
 */

// 资产状态
export enum AssetStatus {
  AVAILABLE = 'AVAILABLE',           // 可用
  RENTED = 'RENTED',                 // 已出租
  UNDER_MAINTENANCE = 'UNDER_MAINTENANCE', // 维修中
  RETIRED = 'RETIRED',               // 已退役
  RESERVED = 'RESERVED'              // 已预留
}

// 订单状态
export enum OrderStatus {
  PENDING = 'PENDING',               // 待确认
  CONFIRMED = 'CONFIRMED',           // 已确认
  RENTING = 'RENTING',               // 租赁中
  PARTIALLY_RETURNED = 'PARTIALLY_RETURNED', // 部分归还
  RETURNED = 'RETURNED',             // 已归还
  CANCELLED = 'CANCELLED'            // 已取消
}

// 维修状态
export enum MaintenanceStatus {
  PENDING = 'PENDING',               // 待处理
  IN_PROGRESS = 'IN_PROGRESS',        // 维修中
  WAITING_PARTS = 'WAITING_PARTS',    // 等待配件
  COMPLETED = 'COMPLETED',             // 已完成
  CANCELLED = 'CANCELLED'              // 已取消
}

// 验收状态
export enum InspectionStatus {
  PENDING = 'PENDING',               // 待验收
  PASSED = 'PASSED',                 // 通过
  HAS_ISSUES = 'HAS_ISSUES',         // 有问题
  REQUIRES_REPAIR = 'REQUIRES_REPAIR' // 需要维修
}

// 支付状态
export enum PaymentStatus {
  PENDING = 'PENDING',               // 待支付
  PARTIAL = 'PARTIAL',               // 部分支付
  PAID = 'PAID',                     // 已支付
  REFUNDED = 'REFUNDED',             // 已退款
  OVERDUE = 'OVERDUE'                // 已逾期
}

// 客户类型
export enum CustomerType {
  INDIVIDUAL = 'INDIVIDUAL',         // 个人
  COMPANY = 'COMPANY'                // 企业
}

// 合同状态
export enum ContractStatus {
  DRAFT = 'DRAFT',                   // 草稿
  PENDING_SIGNATURE = 'PENDING_SIGNATURE', // 待签署
  ACTIVE = 'ACTIVE',                 // 生效中
  EXPIRED = 'EXPIRED',               // 已过期
  TERMINATED = 'TERMINATED'          // 已终止
}

// 帮助函数：获取状态标签
export function getAssetStatusLabel(status: AssetStatus): string {
  const labels: Record<AssetStatus, string> = {
    [AssetStatus.AVAILABLE]: '可用',
    [AssetStatus.RENTED]: '已出租',
    [AssetStatus.UNDER_MAINTENANCE]: '维修中',
    [AssetStatus.RETIRED]: '已退役',
    [AssetStatus.RESERVED]: '已预留'
  };
  return labels[status] || status;
}

export function getOrderStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    [OrderStatus.PENDING]: '待确认',
    [OrderStatus.CONFIRMED]: '已确认',
    [OrderStatus.RENTING]: '租赁中',
    [OrderStatus.PARTIALLY_RETURNED]: '部分归还',
    [OrderStatus.RETURNED]: '已归还',
    [OrderStatus.CANCELLED]: '已取消'
  };
  return labels[status] || status;
}

export function getMaintenanceStatusLabel(status: MaintenanceStatus): string {
  const labels: Record<MaintenanceStatus, string> = {
    [MaintenanceStatus.PENDING]: '待处理',
    [MaintenanceStatus.IN_PROGRESS]: '维修中',
    [MaintenanceStatus.WAITING_PARTS]: '等待配件',
    [MaintenanceStatus.COMPLETED]: '已完成',
    [MaintenanceStatus.CANCELLED]: '已取消'
  };
  return labels[status] || status;
}
