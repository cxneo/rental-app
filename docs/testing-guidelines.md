# Testing Guidelines

## TDD Is Mandatory

- 开发与修复均遵循 Red -> Green -> Refactor。
- 禁止先实现后补测试。

## Test Focus by Layer

- `renderer`：优先验证用户可见行为，不绑定内部实现细节。
- `main`：优先覆盖真实数据库边界与业务流程。
- `preload + IPC`：必须覆盖跨进程集成测试。

## Mock Usage

- 谨慎使用 Mock，避免用脆弱 Mock 掩盖真实边界问题。
- 关键链路（renderer -> preload -> main）需有真实路径测试。

## Bug Fix Workflow

1. 先定位缺陷所在进程边界。
2. 先补失败测试复现问题。
3. 再做最小改动修复。
4. 回归关键路径，确认无行为回退。
