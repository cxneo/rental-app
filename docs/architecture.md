# Architecture Rules

## Scope and Product Positioning

- 本项目是 Electron 桌面端租赁管理系统，当前阶段为 MVP/V1。
- 目标是交付核心业务闭环，不提前建设多门店、复杂财务总账、高级 BI 等非当前范围能力。

## Runtime Layers

- `main`：系统能力与业务编排层。
- `preload`：安全桥接层。
- `renderer`：界面与交互层。
- `shared`：跨层协议与公共类型层。

## Responsibilities by Directory

- `src/main/bootstrap/`：应用启动、窗口创建、安全配置。
- `src/main/db/`：SQLite 连接、迁移、仓储层。
- `src/main/services/`：业务服务编排。
- `src/main/ipc/`：IPC handlers 与注册。
- `src/main/storage/`：图片、导出、配置持久化。
- `src/main/sync/`：同步队列与同步协调。
- `src/preload/`：最小 API 暴露。
- `src/renderer/src/features/`：业务模块页面与组件。
- `src/renderer/src/app/`：应用壳、路由、全局装配。
- `src/shared/`：共享协议、常量、类型。

## Hard Boundaries

- `renderer` 禁止直接访问 Node.js、SQLite、文件系统、高权限 Electron API。
- `preload` 不实现业务规则，仅暴露最小能力。
- `main/db/repositories` 仅负责数据读写，不承载业务编排。
- `main/services` 负责业务规则与流程编排。
- `shared` 禁止放入带副作用实现。

## Data Flow

- 业务真值在 `main + SQLite`。
- `renderer` 通过 `preload` 暴露接口发起请求。
- `main` 完成校验、编排、持久化后返回 `AppResult<T>` 结构。
