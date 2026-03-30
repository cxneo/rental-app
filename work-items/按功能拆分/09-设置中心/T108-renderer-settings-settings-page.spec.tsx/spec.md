# T108: renderer-settings-settings-page.spec.tsx

## 任务目标
新建 tests/renderer/settings/settings-page.spec.tsx，先写失败测试，覆盖语言切换、保存成功反馈与重新加载后的偏好恢复。

## 范围
- 包含：完成 T108 描述中的最小可交付能力
- 不包含：超出 T108 目标的跨任务扩展

## 约束
- 遵循架构边界：`main` / `preload` / `renderer` / `shared`
- IPC 使用 `<domain>:<action>`，返回 `AppResult<T>`
- 按 TDD 执行：Red -> Green -> Refactor

## 验收标准（Given / When / Then）
- Given：前置依赖任务已完成
- When：按本任务实现并运行定向测试
- Then：行为与 `work-items/tasks.md` 中 T108 描述一致

## 参考文档
- `work-items/spec.md`
- `work-items/plan.md`
- `work-items/tasks.md`
