# T020: main-storage-preferences-store.ts

## 任务目标
新建 src/main/storage/preferences-store.ts，基于 JSON 文件实现语言、窗口状态、最后同步时间等轻量配置持久化。

## 范围
- 包含：完成 T020 描述中的最小可交付能力
- 不包含：超出 T020 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T020 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
