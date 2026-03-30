# Coding Style Rules

## Simplicity First

- 优先直接实现，避免过早抽象与多余分层。
- 遵循 YAGNI，只实现需求明确要求的能力。
- 优先使用 Electron/React/Node.js 官方能力与浏览器原生 API。

## Naming and Readability

- 命名要表达意图，优先通过命名传达语义而非依赖注释。
- 组件、函数、类型命名保持一致风格，避免缩写泛滥。
- 单文件过大时按职责拆分，不做机械切片。

## Error Handling

- 所有异常与 Promise reject 必须显式处理。
- 禁止静默吞错，错误需要可追踪、可回传。
- 跨进程调用统一返回明确结构，避免隐式失败。

## State and Dependency Discipline

- 优先使用 React 原生 state/context 与派生值。
- 禁止隐藏式全局状态承载关键业务数据。
- 能用少量代码解决的问题，不引入重量级依赖。
- 仅将真正跨层共享的类型/常量/协议放入 `shared`。
