# API and IPC Standards

## IPC Naming

- Channel 命名统一为 `<domain>:<action>`。
- 示例：`assets:list-products`、`orders:create`、`orders:submit-return`。

## Return Contract

- IPC 返回值统一使用 `AppResult<T>`。
- 成功/失败结构必须稳定，避免调用方猜测。

## Shared Type Policy

- 跨进程类型必须定义在 `src/shared/types/`。
- 错误码、状态枚举、channel 常量必须共享定义。
- 禁止在 `renderer` 与 `main` 中复制同名协议类型。

## Validation and Trust Boundary

- 所有 IPC 输入均视为不可信并显式校验。
- 文件、网络、用户输入均按不可信数据处理。
