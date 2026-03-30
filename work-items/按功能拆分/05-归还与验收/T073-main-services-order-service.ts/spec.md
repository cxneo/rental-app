# T073: main-services-order-service.ts

## 任务目标
依赖 T069、T072，修改 src/main/services/order-service.ts，增加 submitReturn 并与订单状态、资产状态联动，让 T069 通过。

## 范围
- 包含：完成 T073 描述中的最小可交付能力
- 不包含：超出 T073 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T073 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
