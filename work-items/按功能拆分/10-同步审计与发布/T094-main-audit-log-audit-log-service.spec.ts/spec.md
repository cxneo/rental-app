# T094: main-audit-log-audit-log-service.spec.ts

## 任务目标
新建 tests/main/audit-log/audit-log-service.spec.ts，先写失败测试，覆盖订单取消、费用调整、异常判定、设备状态变更、维修费用录入、合同模板修改等审计留痕。

## 范围
- 包含：完成 T094 描述中的最小可交付能力
- 不包含：超出 T094 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T094 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
