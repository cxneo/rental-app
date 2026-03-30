# T021: preload-rental-api.spec.ts

## 任务目标
新建 tests/preload/rental-api.spec.ts，先写失败测试，验证 preload 只暴露最小命名空间 API，不泄露 ipcRenderer 或 Node 高权限对象。

## 范围
- 包含：完成 T021 描述中的最小可交付能力
- 不包含：超出 T021 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T021 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
