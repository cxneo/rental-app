# T111: main-ipc-register-handlers.ts

## 任务目标
依赖 T042、T046、T050、T054、T081、T099、T102、T110，新建 src/main/ipc/register-handlers.ts，集中装配各领域 handler 并让 T110 通过。

## 范围
- 包含：完成 T111 描述中的最小可交付能力
- 不包含：超出 T111 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T111 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
