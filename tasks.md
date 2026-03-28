# Tasks: Rental App MVP / V1

说明：

- `[P]` 表示在当前已满足前置条件后可并行执行。
- 任务顺序本身体现依赖关系；若有关键前置，我会在任务描述中显式写出。
- 所有核心业务能力均按 `Red -> Green -> Refactor` 排序，先测试、后实现。

## Phase 1: Foundation

- [ ] T001 新建 `package.json`，初始化 `pnpm` 工程脚本与依赖，包含 Electron、electron-vite、React、TypeScript、Tailwind CSS、Radix UI、React Router、react-i18next、better-sqlite3、electron-log、Vitest、React Testing Library 等本方案批准依赖。
- [ ] T002 [P] 新建 `tsconfig.json`、`tsconfig.node.json`、`tsconfig.web.json`，建立 `main / preload / renderer / shared / tests` 的 TypeScript 编译边界与路径别名。
- [ ] T003 [P] 新建 `electron.vite.config.ts`，声明主进程、预加载层、渲染进程的独立入口，并保持 `electron-vite` 单工程形态。
- [ ] T004 [P] 新建 `vitest.config.ts`，配置 `renderer` 用 `jsdom`、`main/preload/integration` 用 `node` 的测试环境切分。
- [ ] T005 [P] 新建 `tests/support/create-temp-db.ts`，提供主进程测试复用的临时 SQLite 数据库夹具。
- [ ] T006 [P] 新建 `tests/support/render-with-router.tsx`，提供渲染层测试复用的 Router + i18n 渲染工具。
- [ ] T007 [P] 新建 `src/shared/types/common.ts`，定义 `EntityId`、`ISODate`、`ISODateTime`、`CurrencyFen`、`AppErrorCode`、`AppResult<T>`。
- [ ] T008 [P] 新建 `src/shared/constants/statuses.ts`，声明计划中约定的 `AssetStatus`、`OrderStatus`、`MaintenanceStatus` 等共享枚举常量。
- [ ] T009 [P] 新建 `src/shared/ipc/channels.ts`，声明 `<domain>:<action>` 命名的 channel 常量骨架，至少包含 assets、orders、customers、contracts、maintenance、dashboard、settings。
- [ ] T010 [P] 新建 `src/shared/types/settings.ts`，定义 `AppPreferences`、`LocaleCode`、轻量配置读写返回类型。
- [ ] T011 新建 `tests/main/bootstrap/create-window.spec.ts`，先写失败测试，验证 BrowserWindow 启用 `contextIsolation: true`、关闭 `nodeIntegration`、关闭渲染进程越权入口。
- [ ] T012 依赖 `T011`，新建 `src/main/bootstrap/create-window.ts`，实现满足安全基线的窗口创建逻辑。
- [ ] T013 [P] 新建 `src/main/bootstrap/app-paths.ts`，集中管理数据库、图片、导出、配置文件的应用数据目录路径。
- [ ] T014 [P] 新建 `src/main/logging/logger.ts`，封装 `electron-log`，提供主进程统一日志实例与最小 API。
- [ ] T015 新建 `tests/main/db/sqlite.spec.ts`，先写失败测试，验证数据库文件路径、连接建立、外键开启与基础 pragma 配置。
- [ ] T016 依赖 `T013`、`T015`，新建 `src/main/db/sqlite.ts`，实现 `better-sqlite3` 连接工厂与基础 pragma 初始化。
- [ ] T017 [P] 新建 `src/main/db/migrations/0001_base.sql`，只创建迁移元表与最小基础表骨架，不提前塞入复杂业务逻辑。
- [ ] T018 新建 `tests/main/db/run-migrations.spec.ts`，先写失败测试，验证迁移只执行一次且能记录版本。
- [ ] T019 依赖 `T016`、`T017`、`T018`，新建 `src/main/db/run-migrations.ts`，实现迁移扫描与执行机制。
- [ ] T020 [P] 新建 `src/main/storage/preferences-store.ts`，基于 JSON 文件实现语言、窗口状态、最后同步时间等轻量配置持久化。
- [ ] T021 新建 `tests/preload/rental-api.spec.ts`，先写失败测试，验证 preload 只暴露最小命名空间 API，不泄露 `ipcRenderer` 或 Node 高权限对象。
- [ ] T022 依赖 `T007`、`T009`、`T010`、`T021`，新建 `src/preload/api/rental-desktop-api.ts`，实现最小桥接对象骨架与统一 `AppResult` 返回包装。
- [ ] T023 依赖 `T022`，新建 `src/preload/index.ts` 与 `src/preload/global.d.ts`，通过 `contextBridge` 挂载 `window.rentalDesktopApi` 的最小类型声明。
- [ ] T024 [P] 新建 `tailwind.config.ts`，配置设计 token 扫描范围与基础主题变量。
- [ ] T025 [P] 新建 `postcss.config.cjs`，接入 Tailwind 构建链。
- [ ] T026 [P] 新建 `src/renderer/src/styles/index.css`，写入 Tailwind 指令与全局基础样式，不提前设计复杂视觉系统。
- [ ] T027 [P] 新建 `src/renderer/src/i18n/index.ts`，初始化 `react-i18next` 并接入本地偏好读取入口。
- [ ] T028 [P] 新建 `src/renderer/src/i18n/locales/zh-CN.ts`，提供 MVP 中文文案最小词条集合。
- [ ] T029 新建 `tests/renderer/app-shell.spec.tsx`，先写失败测试，覆盖路由骨架、导航渲染与默认语言文本显示。
- [ ] T030 依赖 `T029`，新建 `src/renderer/src/app/router.tsx`，实现最小 React Router 路由骨架与占位页面挂载。
- [ ] T031 依赖 `T029`、`T030`，新建 `src/renderer/src/app/app-shell.tsx`，实现一级导航外壳与内容出口。
- [ ] T032 新建 `src/renderer/src/routes/dashboard-placeholder.tsx`，提供首页占位组件，满足基础路由装配。
- [ ] T033 新建 `src/renderer/src/main.tsx`，组合样式、i18n、Router 和 `AppShell` 的渲染入口。
- [ ] T034 新建 `src/main/index.ts`，装配 logger、sqlite、migrations、preferences、window 创建的应用启动骨架。

## Phase 2: Asset / Customer / Order Core (TDD)

- [ ] T035 [P] 新建 `src/shared/types/assets.ts`，定义 `Product`、`AssetUnit`、`KitDefinition`、`AvailabilityQuery`、`AssetUnitDetail` 等资产域共享类型。
- [ ] T036 [P] 新建 `src/shared/types/customers.ts`，定义 `Customer`、`CustomerSummary`、`CreateCustomerInput`、`CustomerSearchQuery` 等客户域共享类型。
- [ ] T037 [P] 新建 `src/shared/types/orders.ts`，定义 `CreateOrderInput`、`OrderLine`、`Order`、`OrderDetail`、`ExtendOrderInput`、`CancelOrderInput` 等订单域共享类型。
- [ ] T038 [P] 新建 `src/shared/types/contracts.ts`，定义 `GenerateContractInput`、`ContractDocument`、合同模板变量输入与返回结构。
- [ ] T039 新建 `tests/main/assets/asset-service.spec.ts`，先写失败测试，覆盖商品汇总查询、按租期筛选可租单机、套装冲突不可选、单机详情读取。
- [ ] T040 依赖 `T035`、`T039`，新建 `src/main/db/repositories/asset-repository.ts`，实现资产查询 SQL，限定职责为读写数据库，不拼装 UI 结构。
- [ ] T041 依赖 `T039`、`T040`，新建 `src/main/services/asset-service.ts`，实现 `listProducts`、`listAvailableUnits`、`getAssetDetail` 以通过 T039。
- [ ] T042 依赖 `T009`、`T035`、`T041`，新建 `src/main/ipc/assets-handlers.ts`，注册资产相关 IPC handler 并统一返回 `AppResult`。
- [ ] T043 新建 `tests/main/customers/customer-service.spec.ts`，先写失败测试，覆盖客户创建成功、手机号搜索、重复身份证处理与错误返回。
- [ ] T044 依赖 `T036`、`T043`，新建 `src/main/db/repositories/customer-repository.ts`，实现客户创建与搜索最小数据库读写。
- [ ] T045 依赖 `T043`、`T044`，新建 `src/main/services/customer-service.ts`，实现 `create` 与 `search`，保证显式校验与错误映射。
- [ ] T046 依赖 `T009`、`T036`、`T045`，新建 `src/main/ipc/customers-handlers.ts`，注册客户创建与搜索 handler。
- [ ] T047 新建 `tests/main/orders/order-service.spec.ts`，先写失败测试，覆盖创建订单成功、租期冲突失败、订单详情读取成功。
- [ ] T048 依赖 `T037`、`T047`，新建 `src/main/db/repositories/order-repository.ts`，实现订单与订单明细的最小持久化查询。
- [ ] T049 依赖 `T041`、`T045`、`T047`、`T048`，新建 `src/main/services/order-service.ts`，实现创建订单、冲突校验、订单详情读取，让 T047 通过。
- [ ] T050 依赖 `T009`、`T037`、`T049`，新建 `src/main/ipc/orders-handlers.ts`，注册 `orders:create`、`orders:get-detail` 等主链路 handler。
- [ ] T051 新建 `tests/main/contracts/contract-service.generate.spec.ts`，先写失败测试，覆盖根据订单与模板变量生成初始合同草稿。
- [ ] T052 依赖 `T038`、`T051`，新建 `src/main/db/repositories/contract-repository.ts`，实现合同草稿的最小保存与读取。
- [ ] T053 依赖 `T049`、`T051`、`T052`，新建 `src/main/services/contract-service.ts`，实现 `generate` 最小逻辑并持久化初始草稿。
- [ ] T054 依赖 `T009`、`T038`、`T053`，新建 `src/main/ipc/contracts-handlers.ts`，先只接入 `contracts:generate`。
- [ ] T055 新建 `tests/preload/core-api.integration.spec.ts`，先写失败测试，覆盖 preload 到 assets/customers/orders/contracts 的 typed bridge 行为与 `AppResult` 形状。
- [ ] T056 依赖 `T022`、`T023`、`T035`、`T036`、`T037`、`T038`、`T055`，修改 `src/preload/api/rental-desktop-api.ts`，补全 Phase 2 所需命名空间方法并让 T055 通过。
- [ ] T057 [P] 新建 `tests/renderer/assets/asset-list-page.spec.tsx`，先写失败测试，覆盖商品列表渲染、详情请求、错误提示。
- [ ] T058 依赖 `T057`、`T056`，新建 `src/renderer/src/features/assets/asset-list-page.tsx`，实现资产页最小可用界面。
- [ ] T059 [P] 新建 `tests/renderer/customers/customer-search-dialog.spec.tsx`，先写失败测试，覆盖客户搜索与内联创建。
- [ ] T060 依赖 `T059`、`T056`，新建 `src/renderer/src/features/customers/customer-search-dialog.tsx`，实现客户选择弹层。
- [ ] T061 [P] 新建 `tests/renderer/orders/order-create-page.spec.tsx`，先写失败测试，覆盖租期选择后触发可租性查询、提交下单、冲突错误展示。
- [ ] T062 依赖 `T061`、`T056`、`T060`，新建 `src/renderer/src/features/orders/order-create-page.tsx`，实现订单创建页最小主链路。
- [ ] T063 [P] 新建 `tests/renderer/orders/order-detail-page.spec.tsx`，先写失败测试，覆盖订单详情加载与“生成合同/查看合同”入口。
- [ ] T064 依赖 `T063`、`T056`，新建 `src/renderer/src/features/orders/order-detail-page.tsx`，实现订单详情页最小展示。
- [ ] T065 新建 `tests/renderer/contracts/contract-draft-page.spec.tsx`，先写失败测试，覆盖初始合同草稿展示与基础错误提示。
- [ ] T066 依赖 `T065`、`T056`，新建 `src/renderer/src/features/contracts/contract-draft-page.tsx`，实现合同草稿查看页。

## Phase 3: Return / Inspection / Maintenance / Contract (TDD)

- [ ] T067 [P] 新建 `src/shared/types/inspections.ts`，定义 `SubmitReturnInspectionInput`、`ReturnInspectionItemInput`、`InspectionExceptionInput`、图片索引返回类型。
- [ ] T068 [P] 新建 `src/shared/types/maintenance.ts`，定义 `CreateMaintenanceInput`、`UpdateMaintenanceInput`、`MaintenanceRecord` 等维修域共享类型。
- [ ] T069 新建 `tests/main/orders/submit-return.spec.ts`，先写失败测试，覆盖部分归还、全部归还、订单状态从 `RENTING` 到 `PARTIALLY_RETURNED/RETURNED` 的变化。
- [ ] T070 新建 `tests/main/inspection/inspection-service.spec.ts`，先写失败测试，覆盖异常记录、赔偿录入、责任判定、转维修标记。
- [ ] T071 依赖 `T067`、`T069`、`T070`，新建 `src/main/db/repositories/inspection-repository.ts`，实现归还记录、异常记录、赔偿记录的数据库读写。
- [ ] T072 依赖 `T069`、`T070`、`T071`，新建 `src/main/services/inspection-service.ts`，实现逐件验收、异常登记、赔偿与维修转单准备逻辑。
- [ ] T073 依赖 `T069`、`T072`，修改 `src/main/services/order-service.ts`，增加 `submitReturn` 并与订单状态、资产状态联动，让 T069 通过。
- [ ] T074 依赖 `T067`、`T073`，修改 `src/main/ipc/orders-handlers.ts`，接入 `orders:submit-return` handler。
- [ ] T075 新建 `tests/main/storage/image-store.spec.ts`，先写失败测试，覆盖验收图片归档成功、非法路径拒绝、文件写入失败映射为 `IO_ERROR`。
- [ ] T076 依赖 `T013`、`T075`，新建 `src/main/storage/image-store.ts`，实现图片归档能力。
- [ ] T077 依赖 `T075`、`T076`，修改 `src/main/services/inspection-service.ts`，把图片归档接入验收流程并让 T075 通过。
- [ ] T078 新建 `tests/main/maintenance/maintenance-service.spec.ts`，先写失败测试，覆盖人工创建维修单、验收异常转维修、维修状态更新。
- [ ] T079 依赖 `T068`、`T078`，新建 `src/main/db/repositories/maintenance-repository.ts`，实现维修单最小持久化。
- [ ] T080 依赖 `T072`、`T078`、`T079`，新建 `src/main/services/maintenance-service.ts`，实现创建与更新维修单逻辑。
- [ ] T081 依赖 `T009`、`T068`、`T080`，新建 `src/main/ipc/maintenance-handlers.ts`，注册维修相关 handler。
- [ ] T082 新建 `tests/main/contracts/contract-service.save-draft.spec.ts`，先写失败测试，覆盖合同编辑后保存草稿且保留初始生成内容。
- [ ] T083 新建 `tests/main/contracts/contract-service.export-pdf.spec.ts`，先写失败测试，覆盖合同导出成功返回文件路径与导出失败错误映射。
- [ ] T084 依赖 `T082`、`T052`，修改 `src/main/db/repositories/contract-repository.ts`，补充合同草稿更新与版本读取查询。
- [ ] T085 依赖 `T082`、`T084`，修改 `src/main/services/contract-service.ts`，实现 `saveDraft` 让 T082 通过。
- [ ] T086 依赖 `T083`，新建 `src/main/services/contract-export-service.ts`，实现导出 PDF 的最小主进程能力封装。
- [ ] T087 依赖 `T083`、`T085`、`T086`，修改 `src/main/ipc/contracts-handlers.ts`，接入 `contracts:save-draft` 与 `contracts:export-pdf`。
- [ ] T088 [P] 新建 `tests/renderer/orders/return-inspection-panel.spec.tsx`，先写失败测试，覆盖逐件勾选归还、异常录入、提交失败保留表单。
- [ ] T089 依赖 `T088`、`T056`，新建 `src/renderer/src/features/orders/return-inspection-panel.tsx`，实现归还验收面板。
- [ ] T090 [P] 新建 `tests/renderer/maintenance/maintenance-page.spec.tsx`，先写失败测试，覆盖维修单创建、状态更新与错误提示。
- [ ] T091 依赖 `T090`、`T056`，新建 `src/renderer/src/features/maintenance/maintenance-page.tsx`，实现维修页最小界面。
- [ ] T092 [P] 新建 `tests/renderer/contracts/contract-editor.spec.tsx`，先写失败测试，覆盖合同编辑、保存草稿、导出失败反馈。
- [ ] T093 依赖 `T092`、`T056`，修改 `src/renderer/src/features/contracts/contract-draft-page.tsx`，升级为可编辑合同页并让 T092 通过。

## Phase 4: Dashboard / Settings / Sync / Assembly

- [ ] T094 新建 `tests/main/audit-log/audit-log-service.spec.ts`，先写失败测试，覆盖订单取消、费用调整、异常判定、设备状态变更、维修费用录入、合同模板修改等审计留痕。
- [ ] T095 依赖 `T094`，新建 `src/main/db/repositories/audit-log-repository.ts`，实现审计日志最小持久化。
- [ ] T096 依赖 `T094`、`T095`，新建 `src/main/services/audit-log-service.ts`，并把调用点接入 `order-service`、`inspection-service`、`maintenance-service`、`contract-service`。
- [ ] T097 新建 `tests/main/reports/report-service.spec.ts`，先写失败测试，覆盖首页看板需要的按日/周/月收入、押金余额、维修成本、逾期未收、赔偿收入聚合。
- [ ] T098 依赖 `T097`，新建 `src/main/services/report-service.ts`，实现首页看板聚合查询。
- [ ] T099 依赖 `T009`、`T098`，新建 `src/main/ipc/dashboard-handlers.ts`，注册 `dashboard:get-overview`。
- [ ] T100 新建 `tests/main/settings/settings-service.spec.ts`，先写失败测试，覆盖读取偏好、切换语言、持久化 `AppPreferences`。
- [ ] T101 依赖 `T020`、`T100`，新建 `src/main/services/settings-service.ts`，实现设置服务并让 T100 通过。
- [ ] T102 依赖 `T009`、`T010`、`T101`，新建 `src/main/ipc/settings-handlers.ts`，注册设置相关 handler。
- [ ] T103 新建 `tests/main/sync/sync-queue.spec.ts`，先写失败测试，覆盖本地出站队列入队、失败重试、状态标记与恢复。
- [ ] T104 依赖 `T103`，新建 `src/main/sync/sync-queue.ts`，实现异步同步队列基础能力。
- [ ] T105 依赖 `T104`、`T096`，新建 `src/main/services/sync-service.ts`，实现本地写入后 enqueue、失败日志与最小重试协调。
- [ ] T106 [P] 新建 `tests/renderer/dashboard/dashboard-page.spec.tsx`，先写失败测试，覆盖看板卡片展示与局部失败降级显示。
- [ ] T107 依赖 `T106`、`T056`，新建 `src/renderer/src/features/dashboard/dashboard-page.tsx`，实现首页工作台。
- [ ] T108 [P] 新建 `tests/renderer/settings/settings-page.spec.tsx`，先写失败测试，覆盖语言切换、保存成功反馈与重新加载后的偏好恢复。
- [ ] T109 依赖 `T108`、`T056`、`T027`，新建 `src/renderer/src/features/settings/settings-page.tsx`，实现设置页最小界面。
- [ ] T110 新建 `tests/integration/ipc/bridge-smoke.spec.ts`，先写失败测试，使用临时数据库覆盖真实 `renderer -> preload -> main` 的往返调用，至少验证 assets、orders、settings 三条链路。
- [ ] T111 依赖 `T042`、`T046`、`T050`、`T054`、`T081`、`T099`、`T102`、`T110`，新建 `src/main/ipc/register-handlers.ts`，集中装配各领域 handler 并让 T110 通过。
- [ ] T112 新建 `tests/renderer/app-shell-routing.spec.tsx`，先写失败测试，覆盖主导航、路由切换、主要页面挂载与无权限占位处理骨架。
- [ ] T113 依赖 `T030`、`T031`、`T058`、`T062`、`T064`、`T089`、`T093`、`T107`、`T109`、`T112`，修改 `src/renderer/src/app/router.tsx`，接入 dashboard、assets、orders、customers、maintenance、contracts、settings 路由。
- [ ] T114 依赖 `T031`、`T107`、`T109`、`T112`，修改 `src/renderer/src/app/app-shell.tsx`，接入主导航、页面标题区、语言入口与路由出口装配。
- [ ] T115 新建 `tests/integration/app-start.spec.ts`，先写失败测试，覆盖应用启动时的 logger、sqlite、migrations、preferences、handler 注册与安全窗口创建。
- [ ] T116 依赖 `T034`、`T111`、`T115`，修改 `src/main/index.ts`，完成主进程最终装配并让 T115 通过。
- [ ] T117 新建 `scripts/verify-release.mjs`，实现发布前最小验证脚本，至少执行 `pnpm test`、`pnpm build` 和入口文件存在性检查。
- [ ] T118 依赖 `T001`、`T117`，修改 `package.json`，补充 `test`、`build`、`verify:release` 等最终脚本，确保本地可复现与发布前可验证。
