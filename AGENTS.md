# rental_app Agent 协作指南

本文件面向在本仓库内工作的自动化编码代理。
目标是把项目规则与实操流程集中在一个入口里，便于快速执行与一致交付。

## 事实来源（Source of Truth）

- 产品需求：`spec.md`
- 技术边界：`plan.md`
- 任务拆解与顺序：`tasks.md`
- 工具链加载的硬性规则：`docs/architecture.md`、`docs/coding-style.md`、`docs/testing-guidelines.md`、`docs/api-standards.md`、`docs/release-rules.md`
- 工作项结构与提交格式：`work-items/README.md`

编码前阅读顺序：`spec.md` -> `plan.md` -> `tasks.md` -> 相关实现代码。

## 当前仓库状态

- 当前快照以规划文档为主，很多实现文件尚未创建。
- `package.json` 由 `T001`/`T118` 规划引入，当前可能不存在。
- 若脚本缺失，不要发明临时工作流；优先与规划的 `pnpm` 命令体系保持一致。

## 标准命令（统一使用 pnpm）

项目标准命令集（预期）：

- `pnpm install`
- `pnpm dev`
- `pnpm test`
- `pnpm build`
- `pnpm verify:release`

若 `package.json` 已定义脚本，始终优先使用脚本。
若脚本未定义，应在任务范围内补齐脚本，而不是长期依赖一次性命令。

## 构建/检查/测试命令说明

- `build`：仅使用 `pnpm build`，避免临时拼装 bundler 命令。
- `test`：优先使用 `pnpm test`，额外 Vitest 参数通过 `--` 传递。
- `lint`：若存在脚本，使用 `pnpm lint`。
- 若尚未接入 `lint`，不要创造非标准 lint 流程；可在变更中补脚本，或明确报告 lint 暂不可用。
- 发布前验证优先使用 `pnpm verify:release`，不要手动串联多个命令替代。

建议的本地迭代顺序（脚本可用时）：

1. `pnpm test -- <target>`（迭代期定点验证）
2. `pnpm test`（回归）
3. `pnpm lint`（若可用）
4. `pnpm build`
5. `pnpm verify:release`（发布前）

## 单测运行（重点）

在已接入 `test` 脚本且基于 Vitest 时，推荐：

- 单文件：`pnpm test -- tests/main/db/sqlite.spec.ts`
- 按用例名：`pnpm test -- -t "should reject conflict"`
- 目录切片：`pnpm test -- tests/renderer/orders`
- 单文件 watch：`pnpm test -- --watch tests/preload/rental-api.spec.ts`

若 `test` 脚本暂未就绪但已安装 Vitest，可临时使用：

- `pnpm vitest run tests/main/bootstrap/create-window.spec.ts`
- `pnpm vitest --watch tests/renderer/app-shell.spec.tsx`

发布验证仍应回归 `pnpm verify:release`（规划至少覆盖 test + build + 入口检查）。

## 架构边界（硬约束）

- `src/main`：应用生命周期、窗口创建、安全配置、SQLite、文件 IO、IPC handler 注册、业务编排。
- `src/preload`：仅通过 `contextBridge` 提供最小桥接，不承载业务规则。
- `src/renderer`：仅负责 UI、交互、路由、页面状态。
- `src/shared`：仅放跨层协议、类型、常量、纯函数。

严格禁止：

- `renderer` 直接访问 Node/Electron 高权限能力。
- 将原始 `ipcRenderer` 直接暴露到 `window`。

## 安全与 IPC 规则

- 强制启用 `contextIsolation: true`。
- 强制关闭 `nodeIntegration`。
- 所有 IPC 输入都视为不可信，必须显式校验。
- channel 命名统一为 `<domain>:<action>`。
- IPC 返回结构保持稳定 `AppResult<T>`。
- 禁止模糊失败：`undefined`、吞错、无返回分支。

## 测试与 TDD 规则

- 强制执行 TDD：Red -> Green -> Refactor。
- 修复缺陷必须先写失败测试，再做最小修复。
- 优先验证行为，不依赖实现细节。
- 关键链路需覆盖 `renderer -> preload -> main` 的集成测试。
- 尽量使用真实边界（临时 SQLite、真实 handler），避免过度 mock。

## 代码风格指南

坚持简单、直接、可读（YAGNI，不做预设性抽象）。

### Imports

- 统一使用 ESM 风格。
- Node 侧优先 `node:` 前缀内置模块（如 `node:fs`、`node:path`）。
- 保持依赖方向符合架构边界（`shared` 不可依赖运行时层）。
- 避免 renderer 跨 feature 深层导入，优先 feature 内聚 + shared 协议。

### Formatting

- 编辑时遵循现有文件风格（引号、分号、空格等）。
- 保持模块职责聚焦，文件过大按职责拆分。
- 非必要不加注释；仅在“非显而易见”处补充意图说明。

### Types

- 进程边界（IPC/bridge/存储边界）使用明确 TypeScript 类型。
- 跨进程协议统一放在 `src/shared/types/`。
- `shared` 保持无副作用。
- 优先窄类型与意图明确的类型，避免 `any` 和过宽 `unknown`。

### Naming

- 命名要清晰表达业务语义，避免难懂缩写。
- IPC 常量与 channel 名应体现稳定的领域动作。
- 文件与目录命名保持与任务约定一致（kebab-case、领域清晰）。

### Error Handling

- 所有异常与 Promise reject 必须显式处理。
- 错误需映射为共享协议中的明确错误码（如 `VALIDATION_ERROR`、`CONFLICT`、`IO_ERROR`）。
- `main` 记录可诊断细节；返回给 `renderer` 的消息应安全、可展示。

## 依赖与设计约束

- 优先原生能力与现有栈，避免无必要的重依赖。
- 业务真值在 `main + SQLite`，renderer 仅维护 UI 派生状态。
- repository 只做持久化读写，service 负责业务编排。

## 任务与交付纪律

- 按 `tasks.md` 阶段顺序推进，无充分理由不跳阶段。
- 改动范围严格围绕当前任务，避免跨任务污染。
- 任务流程要求时，更新对应 `work-items` 下的文档。
- 提交信息需符合：`<type>(task:Txxx): <short-summary>`，`type` 仅允许 `feat|fix|refactor|test|chore|docs`。

## Cursor / Copilot 规则检查

- `.cursor/rules/`：当前仓库未发现。
- `.cursorrules`：当前仓库未发现。
- `.github/copilot-instructions.md`：当前仓库未发现。

若后续新增上述文件，应视为高优先级代理指令，并同步更新本指南。
