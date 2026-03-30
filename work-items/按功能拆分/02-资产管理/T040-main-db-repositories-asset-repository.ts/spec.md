# T040: main-db-repositories-asset-repository.ts

## 任务目标
依赖 T035、T039，新建 src/main/db/repositories/asset-repository.ts，实现资产查询 SQL，限定职责为读写数据库，不拼装 UI 结构。

## 范围
- 包含：完成 T040 描述中的最小可交付能力
- 不包含：超出 T040 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T040 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
