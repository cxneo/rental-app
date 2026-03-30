# Release and Build Rules

## Standard Commands

优先使用 `pnpm` 统一命令体系：

- `pnpm install`
- `pnpm dev`
- `pnpm test`
- `pnpm build`
- `pnpm verify:release`

若命令尚未在 `package.json` 落地，先检查并保持命令体系一致。

## Pre-Release Minimum Checklist

- 可正常启动应用。
- 核心业务路径可用（创建客户、创建订单、租期冲突校验、归还链路）。
- 关键异常路径可触发并获得显式错误结果。
- 构建可重复执行，不依赖本机私有环境漂移。

## Change Traceability

- 每次修改需可回答：改了什么、为什么改、影响范围。
- 提交信息优先使用 Conventional Commits。
- 变更说明应覆盖行为变化与风险点。
