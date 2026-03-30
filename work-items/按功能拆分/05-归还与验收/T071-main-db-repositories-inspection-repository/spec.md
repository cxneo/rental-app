# T071: main-db-repositories-inspection-repository

## 任务目标
依赖 T067、T069、T070，新建 src/main/db/repositories/inspection-repository.ts，实现归还记录、异常记录、赔偿记录的数据库读写。

## 范围
- 包含：完成 T071 描述中的最小可交付能力
- 不包含：超出 T071 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T071 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
