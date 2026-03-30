# 租赁管理系统技术实现方案

## 1. 文档信息

- 项目：租赁管理系统 MVP / V1
- 输出目标：基于 `spec.md` 与 `constitution.md`，形成可直接落地的 Electron 桌面端技术方案
- 技术栈约束：
  - 桌面壳：Electron
  - 前端：React + TypeScript + Vite
  - 工程形态：electron-vite
  - 包管理：pnpm
  - 本地数据库：better-sqlite3
  - UI：Tailwind CSS + Radix UI
  - 路由：React Router
  - i18n：react-i18next
  - 日志：electron-log

## 2. 技术上下文总结

### 2.1 选型结论

本项目采用 `Electron + React + TypeScript + Vite + electron-vite` 作为唯一主工程形态，目标是优先交付桌面端主工作台，并为后续移动端验收能力复用同一套业务类型、同步协议和校验规则。

该选型成立的原因：

- Electron 满足“桌面端为主、本地优先、可访问文件系统与本地数据库”的产品前提。
- React + TypeScript 适合承载高频业务工作台，能把订单、资产、归还、维修等复杂交互拆成小而清晰的组件。
- Vite + electron-vite 提供稳定、直接、低样板代码的开发体验，符合简单性原则。
- better-sqlite3 适合单机本地优先场景，API 直接、同步调用稳定，便于在主进程中集中管理事务。
- Tailwind CSS + Radix UI 能快速建立统一 UI 语言，同时保持组件边界清晰。

### 2.2 进程职责边界

`main`：

- Electron 生命周期管理
- BrowserWindow 创建与安全配置
- SQLite 连接、事务、迁移
- 文件存储、图片落盘、导出打印、日志、同步协调
- IPC handler 注册与权限边界控制

`preload`：

- 使用 `contextBridge` 暴露最小 API
- 对渲染进程请求做桥接，不承载业务决策
- 隐藏 `ipcRenderer` 细节，不向 `window` 暴露高权限对象

`renderer`：

- 页面展示、交互流程、表单状态、路由切换
- 用户可见的校验提示、加载状态、错误恢复
- 只通过 preload API 访问系统能力和持久化数据

### 2.3 为什么符合宪法

- 简单性原则：只建立 `main / preload / renderer / shared` 四层，不再额外引入 service bus、状态机框架、ORM、Axios、重型表格框架。
- 进程边界原则：SQLite、文件、导出、同步全部留在 `main`；`renderer` 只消费显式 API。
- 安全优先原则：默认 `contextIsolation: true`、`nodeIntegration: false`，系统能力仅经 preload 暴露。
- 明确性原则：所有跨层数据均以显式 TypeScript 类型和 IPC 协议表示，不依赖隐式全局状态。

## 3. 合宪性审查

### 3.1 第一条：简单性原则

- 避免过度工程：不引入 DDD、CQRS、事件总线、ORM、插件系统。
- 原生优先：网络请求使用原生 `fetch`；进程通信使用官方 `ipcMain` / `ipcRenderer`；轻量配置优先 JSON 文件。
- 依赖克制：仅在用户可见测试和基础 UI 能力上增加必要依赖，不为“看起来高级”引库。

### 3.2 第二条：测试先行铁律

- 方案要求所有功能按 `Red -> Green -> Refactor` 推进。
- 订单冲突、部分归还、异常验收、维修转单、合同生成等核心规则，必须先写失败测试。
- 涉及 `renderer -> preload -> main` 的路径必须有集成测试，不接受只测纯函数的替代方案。

### 3.3 第三条：明确性原则

- 显式错误处理：所有 IPC 返回 `Result` 联合类型，禁止 `undefined` 式失败。
- 显式数据流：页面级状态仅在页面或 feature store 中维护，派生值用 selector 计算，不复制存储。
- 禁止隐式共享状态：不使用隐藏单例传递订单、客户、验收等关键数据。

### 3.4 第四条：进程边界原则

- `main` 不负责 React 状态与业务表单拼装。
- `preload` 只做桥接，不直接访问数据库。
- `renderer` 不直接调用 Node.js、SQLite、文件系统、打印、原生菜单。

### 3.5 第五条：安全优先原则

- 强制开启 `contextIsolation`
- 强制关闭 `nodeIntegration`
- `preload` 只暴露最小必要 API
- `main` 对所有 IPC 输入做运行时校验
- 用户输入、合同模板变量、导入文件、图片路径、同步响应全部按不可信数据处理

### 3.6 第六至第八条补充检查

- UI 一致性：基于 Tailwind tokens + Radix primitives 建立单一设计语言。
- 可维护性：仅将真正跨层共享的类型、常量、IPC 协议放入 `shared/`。
- 构建与发布：开发、测试、生产配置明确区分；本地可复现命令统一由 `pnpm` 驱动。

## 4. 项目结构细化

### 4.1 推荐目录

```text
/
├── src/
│   ├── main/
│   │   ├── bootstrap/
│   │   ├── windows/
│   │   ├── ipc/
│   │   ├── db/
│   │   │   ├── migrations/
│   │   │   ├── repositories/
│   │   │   └── sqlite.ts
│   │   ├── services/
│   │   ├── storage/
│   │   ├── sync/
│   │   └── logging/
│   ├── preload/
│   │   ├── index.ts
│   │   └── api/
│   ├── renderer/
│   │   └── src/
│   │       ├── app/
│   │       ├── routes/
│   │       ├── features/
│   │       ├── components/
│   │       ├── layouts/
│   │       ├── lib/
│   │       ├── hooks/
│   │       ├── styles/
│   │       └── i18n/
│   └── shared/
│       ├── types/
│       ├── ipc/
│       ├── constants/
│       └── utils/
├── tests/
│   ├── main/
│   ├── preload/
│   ├── renderer/
│   └── integration/
├── spec.md
├── constitution.md
└── plan.md
```

### 4.2 职责与依赖规则

- `renderer` 可依赖：`shared`
- `preload` 可依赖：`shared`
- `main` 可依赖：`shared`
- `shared` 不得依赖 `main`、`preload`、`renderer`
- `renderer` 不得导入 `electron`、`fs`、`path`、`better-sqlite3`
- `preload` 不得直接包含业务规则，只转发请求和返回结果
- `main/services` 负责业务编排；`repositories` 只负责数据库读写

### 4.3 共享模块边界

允许进入 `shared/` 的内容：

- 核心业务类型
- IPC channel 常量
- 通用错误类型
- 纯函数格式化和枚举常量

禁止进入 `shared/` 的内容：

- SQLite 语句和 repository 实现
- Electron 对象
- BrowserWindow、文件路径、日志实例
- React 组件与 hooks

## 5. 核心数据结构

### 5.1 shared 基础类型

```ts
export type EntityId = string
export type ISODate = string
export type ISODateTime = string
export type CurrencyFen = number

export type AppErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'FORBIDDEN'
  | 'IO_ERROR'
  | 'SYNC_ERROR'
  | 'UNKNOWN_ERROR'

export type AppResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: AppErrorCode; message: string; details?: unknown } }
```

以上类型属于 `shared`，因为它们跨越 `main / preload / renderer` 传递。

### 5.2 资产与库存类型

```ts
export type AssetStatus =
  | 'IDLE'
  | 'BOOKED'
  | 'RENTED'
  | 'PENDING_REPAIR'
  | 'IN_REPAIR'
  | 'DISABLED'
  | 'LOST'
  | 'SOLD'

export interface Product {
  id: EntityId
  name: string
  categoryId: EntityId
  brandId: EntityId
  model: string
  defaultDailyRentFen: CurrencyFen | null
  defaultDepositFen: CurrencyFen | null
}

export interface AssetUnit {
  id: EntityId
  productId: EntityId
  assetCode: string
  serialNumber: string | null
  status: AssetStatus
  location: string | null
  note: string | null
  imagePaths: string[]
}

export interface KitDefinition {
  id: EntityId
  name: string
  assetUnitIds: EntityId[]
  bundleRentFen: CurrencyFen
}
```

### 5.3 订单与履约类型

```ts
export type OrderStatus =
  | 'RENTING'
  | 'PARTIALLY_RETURNED'
  | 'RETURNED'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'OVERDUE'

export type OrderLineKind = 'ASSET_UNIT' | 'KIT' | 'ACCESSORY'

export interface OrderLine {
  id: EntityId
  kind: OrderLineKind
  refId: EntityId
  title: string
  quantity: number
  rentFen: CurrencyFen
  depositFen: CurrencyFen
  returnedQuantity: number
}

export interface Order {
  id: EntityId
  customerId: EntityId
  startDate: ISODate
  endDate: ISODate
  status: OrderStatus
  lineItems: OrderLine[]
  rentFen: CurrencyFen
  depositFen: CurrencyFen
  accessoryRentFen: CurrencyFen
  shippingFen: CurrencyFen
  overdueFen: CurrencyFen
  damageCompensationFen: CurrencyFen
  repairChargeFen: CurrencyFen
  refundFen: CurrencyFen
  note: string | null
  contractId: EntityId | null
}
```

### 5.4 归还、异常、维修与财务类型

```ts
export interface ReturnInspectionItemInput {
  orderLineId: EntityId
  returnedQuantity: number
  missingQuantity: number
  note: string | null
}

export interface InspectionExceptionInput {
  orderLineId: EntityId
  type: string
  responsibility: string | null
  compensationFen: CurrencyFen
  needsRepair: boolean
  note: string | null
  imagePaths: string[]
}

export interface MaintenanceRecord {
  id: EntityId
  assetUnitId: EntityId
  status: 'PENDING' | 'IN_PROGRESS' | 'FIXED'
  issueDescription: string
  reasonTag: string | null
  startAt: ISODateTime | null
  completedAt: ISODateTime | null
  costFen: CurrencyFen
  chargeToCustomer: boolean
  note: string | null
}

export interface MoneyAdjustment {
  id: EntityId
  orderId: EntityId
  type: 'RENT' | 'DEPOSIT' | 'REFUND' | 'COMPENSATION' | 'OVERDUE' | 'REPAIR'
  beforeFen: CurrencyFen
  afterFen: CurrencyFen
  reason: string
  operatorId: EntityId
  createdAt: ISODateTime
}
```

### 5.5 合同与同步类型

```ts
export interface ContractDocument {
  id: EntityId
  orderId: EntityId
  templateId: EntityId
  generatedContent: string
  editedContent: string
  updatedAt: ISODateTime
}

export interface SyncEnvelope {
  entity: 'ORDER' | 'ASSET' | 'CUSTOMER' | 'MAINTENANCE' | 'CONTRACT'
  entityId: EntityId
  version: number
  updatedAt: ISODateTime
  payload: unknown
}
```

`SyncEnvelope` 只定义最小同步外壳，不提前设计实时协作协议。

## 6. 接口设计

### 6.1 preload 暴露给 renderer 的最小 API

```ts
export interface RentalDesktopApi {
  assets: {
    listProducts(query?: ProductListQuery): Promise<AppResult<ProductListItem[]>>
    listAvailableUnits(input: AvailabilityQuery): Promise<AppResult<AssetUnit[]>>
    getAssetDetail(assetUnitId: EntityId): Promise<AppResult<AssetUnitDetail>>
  }
  orders: {
    create(input: CreateOrderInput): Promise<AppResult<Order>>
    extend(input: ExtendOrderInput): Promise<AppResult<Order>>
    cancel(input: CancelOrderInput): Promise<AppResult<Order>>
    submitReturn(input: SubmitReturnInspectionInput): Promise<AppResult<Order>>
    getDetail(orderId: EntityId): Promise<AppResult<OrderDetail>>
  }
  customers: {
    search(keyword: string): Promise<AppResult<CustomerSummary[]>>
    create(input: CreateCustomerInput): Promise<AppResult<Customer>>
  }
  maintenance: {
    create(input: CreateMaintenanceInput): Promise<AppResult<MaintenanceRecord>>
    update(input: UpdateMaintenanceInput): Promise<AppResult<MaintenanceRecord>>
  }
  contracts: {
    generate(input: GenerateContractInput): Promise<AppResult<ContractDocument>>
    saveDraft(input: SaveContractDraftInput): Promise<AppResult<ContractDocument>>
    exportPdf(contractId: EntityId): Promise<AppResult<{ filePath: string }>>
  }
  dashboard: {
    getOverview(range: ReportRange): Promise<AppResult<DashboardOverview>>
  }
  settings: {
    getAppPreferences(): Promise<AppResult<AppPreferences>>
    updateLocale(locale: string): Promise<AppResult<{ locale: string }>>
  }
}
```

设计原则：

- 按领域拆分，不提供 `invoke(channel, payload)` 这种万能接口
- 每个方法只对应一个稳定动作
- 返回值统一为 `AppResult<T>`

### 6.2 IPC channel 命名策略

命名规范：`<domain>:<action>`

示例：

- `assets:list-products`
- `assets:list-available-units`
- `orders:create`
- `orders:submit-return`
- `contracts:export-pdf`
- `dashboard:get-overview`

约束：

- 一个 channel 只做一件事
- `renderer` 不直接拼字符串，统一从 `shared/ipc/channels.ts` 引用常量
- 所有 handler 输入输出都拥有明确 TypeScript 类型与运行时校验

### 6.3 错误返回约定

- 校验失败：`VALIDATION_ERROR`
- 租期冲突、续租冲突、状态冲突：`CONFLICT`
- 数据不存在：`NOT_FOUND`
- 权限不足：`FORBIDDEN`
- 文件 / 导出 / 图片落盘失败：`IO_ERROR`
- 同步失败：`SYNC_ERROR`
- 未分类异常：`UNKNOWN_ERROR`

`main` 内部记录完整日志；返回给 `renderer` 的错误消息保持可展示、不过度泄露内部细节。

### 6.4 main 内部服务边界

推荐服务拆分：

- `AssetService`：资产查询、可租性计算、状态变更
- `OrderService`：下单、续租、取消、归还、费用调整
- `InspectionService`：逐件验收、异常记录、图片归档、赔偿计算录入
- `MaintenanceService`：维修单创建与流转
- `ContractService`：模板渲染、草稿保存、导出打印
- `ReportService`：首页与报表聚合查询
- `SyncService`：异步出站同步、失败重试、同步日志
- `AuditLogService`：审计留痕

边界规则：

- handler 只解析参数和调用 service
- service 负责事务与业务规则
- repository 不跨表拼业务流程

## 7. 关键流程设计

### 7.1 流程一：创建订单并生成合同

1. 用户在 `renderer/routes/orders/create` 选择租期。
2. 页面调用 `window.rentalDesktopApi.assets.listAvailableUnits`，只展示该租期可租资产与可用套装。
3. 用户选择设备、客户、费用项后提交 `orders.create`。
4. `preload` 仅桥接到 `orders:create` IPC。
5. `main/OrderService` 在单事务内完成：
   - 校验输入
   - 校验租期冲突
   - 创建订单与订单明细
   - 更新占用状态
   - 写入审计日志
6. 若创建成功，前端继续调用 `contracts.generate` 生成初始合同草稿。
7. UI 跳转到合同编辑页展示生成内容。

错误与恢复：

- 冲突时返回 `CONFLICT`，前端在设备选择区高亮不可租原因并允许重新选择。
- 合同生成失败不回滚订单，但明确提示“订单已创建，合同生成失败，可稍后重试”。

### 7.2 流程二：部分归还与逐件验收

1. 用户在订单详情页进入“归还验收”抽屉或独立页。
2. `renderer` 勾选本次归还项、录入异常、上传图片、填写责任与赔偿。
3. 页面调用 `orders.submitReturn`。
4. `main/InspectionService` 在事务内完成：
   - 校验订单状态
   - 更新各 `OrderLine.returnedQuantity`
   - 为已归还设备改为 `IDLE` 或 `PENDING_REPAIR`
   - 写入异常记录、图片索引、赔偿与维修数据
   - 计算订单新状态为 `PARTIALLY_RETURNED` 或 `RETURNED`
   - 记录审计日志
5. `renderer` 刷新订单详情与资产状态展示。

错误与恢复：

- 图片保存失败返回 `IO_ERROR`，界面保留表单内容并支持重试上传。
- 某条目状态已变化时返回 `CONFLICT`，前端提示用户刷新订单后重新提交。

### 7.3 流程三：维修流转与老板看板刷新

1. 用户在验收异常中勾选“转维修”或在维修模块手工创建维修单。
2. `renderer` 调用 `maintenance.create`。
3. `main/MaintenanceService` 创建维修单并把对应设备状态更新为 `PENDING_REPAIR` 或 `IN_REPAIR`。
4. 财务录入维修费用后，`ReportService` 聚合进入经营毛利口径。
5. 首页 `dashboard.getOverview` 返回按日/周/月收入、押金余额、维修成本、逾期未收等指标。

错误与恢复：

- 若设备已售出、遗失或已在维修中，返回 `CONFLICT`。
- 看板查询失败只影响局部卡片，不阻塞其他模块页面使用。

## 8. 数据存储与持久化策略

### 8.1 本地数据库

使用 `better-sqlite3`，数据库连接仅存在于 `main`。原因：

- 本地优先能力需要稳定事务
- 订单创建、归还验收、维修转单都需要同步事务保证一致性
- 单机桌面应用不需要额外数据库服务进程

### 8.2 持久化分层

- 业务核心数据：SQLite
- 图片与合同导出文件：应用数据目录下的文件系统
- 轻量配置：JSON 文件
  - 窗口状态
  - 用户语言
  - 最后同步时间

### 8.3 同步策略

- 当前采用“本地事实库 + 异步出站队列”模式
- 本地写入成功优先于云端成功
- 同步失败进入待重试队列并记录日志
- 不设计多人实时协作冲突合并，仅支持低频异步同步

## 9. UI 与状态管理策略

### 9.1 页面组织

- `AppShell` 负责一级导航与全局布局
- 各业务模块按 `features/<domain>` 组织
- 页面状态尽量局部化，避免全局 store 承担所有业务

### 9.2 状态管理原则

- 优先使用 React 原生状态与上下文
- 仅对跨页面且长期存在的 UI 级状态使用小范围 context
- 业务真值来源始终以 `main + SQLite` 为准
- 能重新查询获得的数据，不做隐式全局缓存

### 9.3 i18n

- 使用 `react-i18next`
- 语言偏好保存在本地轻量配置中
- 业务枚举展示文本统一通过 key 映射，不把中文文案写死在业务逻辑里

## 10. 测试方案

### 10.1 测试工具建议

- 单元 / 集成测试：Vitest
- React 组件行为测试：React Testing Library
- 用户操作模拟：`@testing-library/user-event`
- Electron 集成路径测试：Vitest + Electron 启动测试夹具

上述依赖是为落实宪法中的 TDD 与真实边界测试引入，属于必要依赖。

### 10.2 测试分层

`renderer` 组件测试：

- 订单创建页在选择租期后只展示可租设备
- 归还验收页能正确显示异常、赔偿、图片上传失败提示
- 合同编辑页保存失败时保留草稿内容

`preload / IPC` 集成测试：

- `preload` 暴露 API 形状符合最小接口，不泄露 `ipcRenderer`
- `renderer -> preload -> main` 调用能返回规范化 `AppResult`
- 非法输入、缺失字段、错误类型能被 `main` 拒绝并返回明确错误

`main` 关键逻辑测试：

- 租期冲突校验
- 续租冲突校验
- 部分归还后订单状态与资产状态更新
- 验收异常触发维修单创建
- 经营毛利计算
- 审计日志是否在关键操作后落库

### 10.3 哪些适合单元测试

- 纯金额计算
- 状态派生函数
- 报表聚合纯函数
- 模板变量替换纯函数
- IPC 输入校验函数

### 10.4 哪些必须做集成测试

- 创建订单事务
- 部分归还事务
- 验收异常转维修
- 合同生成与导出
- preload 暴露 API 与 main handler 连通性

### 10.5 测试原则

- 优先验证用户可见行为和真实边界
- 尽量使用临时 SQLite 数据库与真实 handler
- 不鼓励把 repository、service、ipc 全部 mock 掉后“测通”

## 11. 风险与取舍

### 11.1 当前方案的主要风险

- 订单、归还、维修、财务之间强耦合，事务边界设计不清会导致状态不一致。
- 合同“半自由编辑”容易膨胀成富文本编辑器需求，必须控制范围。
- 本地优先 + 云端异步同步会带来版本管理与失败恢复复杂度。
- `better-sqlite3` 为同步 API，长查询必须控制范围，避免阻塞主进程。
- 移动端验收能力不宜硬塞进 Electron 主工程，需要复用 shared 协议并在后续以独立前端承接。

### 11.2 为什么这仍然是当前最优选择

- 该方案优先保障桌面端主工作台落地，符合产品主要使用场景。
- 通过最小共享层和显式 IPC，可以在不牺牲安全的前提下支持本地优先。
- 相比更复杂的分布式、本地服务端、实时协作架构，这个方案更符合 MVP 的可理解性与实现速度。

### 11.3 当前明确不做什么

- 不做多人实时协作
- 不做自动赔偿定价
- 不做复杂财务总账
- 不做高级 BI 平台
- 不做所见即所得合同编辑器
- 不做多门店与调拨
- 不引入 ORM、状态机框架、事件总线、远程配置平台

## 12. 分阶段落地建议

### 12.1 第一阶段：工程骨架与测试基线

- 初始化 `electron-vite` 工程与安全配置
- 建立 `main / preload / renderer / shared` 目录
- 接入 Tailwind、Radix、React Router、i18n、electron-log
- 建立 Vitest 与基础测试夹具
- 创建 SQLite 迁移机制与应用数据目录约定

### 12.2 第二阶段：资产、客户、订单主链路

- 资产商品与单机模型
- 客户管理
- 订单创建与租期冲突校验
- 合同初始生成

### 12.3 第三阶段：归还验收、维修、财务

- 部分归还与逐件核销
- 异常记录、图片归档、赔偿录入
- 维修流转
- 毛利与押金统计

### 12.4 第四阶段：报表、设置、同步

- 首页看板
- 基础权限与设置项
- 异步同步出站队列
- 发布前异常路径验证

## 13. 结论

该方案以 Electron 桌面端为中心，以 `main` 持有本地事实、`preload` 做最小桥接、`renderer` 专注 UI 交互为基本结构，满足 `spec.md` 对本地优先、逐件验收、严格租期冲突、维修与财务留痕的核心要求，同时严格符合 `constitution.md` 对简单性、TDD、明确边界与安全基线的约束。

后续实现必须坚持一个判断标准：凡是不能直接服务 MVP 业务闭环、不能提升可理解性、或会模糊 `main / preload / renderer` 边界的设计，一律不进入本版本。
