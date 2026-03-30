# T001: 项目初始化与依赖配置 - 执行清单

## Red: 编写失败测试

- [x] **Step 1: 创建验证测试**
  - [x] 创建临时测试文件 `tests/setup/001-package-exists.test.ts`
  - [x] 编写测试验证 `package.json` 文件存在
  - [x] 编写测试验证 `package.json` 内容可被 JSON 解析
  - [x] 编写测试验证关键依赖字段存在（name, version, dependencies, devDependencies）

- [x] **Step 2: 运行测试确认失败**
  ```bash
  pnpm test -- tests/setup/001-package-exists.test.ts
  ```
  预期：测试失败（文件不存在或内容不符合预期）

## Green: 实现最小可行代码

- [x] **Step 3: 创建 package.json**
  - [x] 创建 `package.json` 文件
  - [x] 配置基础元信息（name, version, description, type, license）
  - [x] 配置 `engines` 字段（node >= 18, pnpm >= 8）
  - [x] 配置 `scripts` 字段（dev, build, test, preview）

- [x] **Step 4: 配置生产依赖**
  - [x] 添加 `electron`、`electron-vite`、`vite`
  - [x] 添加 `react`、`react-dom`
  - [x] 添加 `typescript`
  - [x] 添加 `tailwindcss`、`postcss`、`autoprefixer`
  - [x] 添加 `@radix-ui/react-*` 相关组件
  - [x] 添加 `react-router-dom`
  - [x] 添加 `react-i18next`、`i18next`
  - [x] 添加 `better-sqlite3`
  - [x] 添加 `electron-log`

- [x] **Step 5: 配置开发依赖**
  - [x] 添加 `vitest`、`@vitest/ui`
  - [x] 添加 `@testing-library/react`、`@testing-library/user-event`、`@testing-library/jest-dom`
  - [x] 添加 `@types/node`、`@types/react`、`@types/react-dom`
  - [x] 添加 `eslint` 相关（如果需要）
  - [x] 添加 `prettier` 相关（如果需要）

- [x] **Step 6: 安装依赖**
  ```bash
  pnpm install
  ```
  预期：所有依赖安装成功，`pnpm-lock.yaml` 生成

- [x] **Step 7: 运期测试验证通过**
  ```bash
  pnpm test -- tests/setup/001-package-exists.test.ts
  ```
  预期：测试通过

## Refactor: 优化与验证

- [x] **Step 8: 验证依赖完整性**
  ```bash
  pnpm list --depth=0
  ```
  预期：所有核心依赖都正确安装

- [x] **Step 9: 验证脚本可用性**
  - [x] 尝试运行 `pnpm dev`（预期：因为没有入口文件会报错，但脚本命令本身可用）
  - [x] 尝试运行 `pnpm build`（预期：同上）
  - [x] 尝试运行 `pnpm test`（预期：测试框架可启动）

- [x] **Step 10: 验证锁定文件**
  ```bash
  ls -la pnpm-lock.yaml
  ```
  预期：`pnpm-lock.yaml` 文件存在且非空

## 提交

- [ ] **Step 11: 提交变更**
  ```bash
  git add package.json pnpm-lock.yaml tests/setup/001-package-exists.test.ts
  git commit -m "feat(task:T001): 初始化项目配置与依赖"
  ```

## 验证检查

- [ ] **Step 12: 验证提交成功**
  ```bash
  git log -1 --oneline
  ```
  预期：提交信息显示 "feat(task:T001): 初始化项目配置与依赖"

- [ ] **Step 13: 验证工作目录干净**
  ```bash
  git status
  ```
  预期：无未提交的变更

## 完成

✅ **任务 T001 完成**

关键成果：
- ✅ 项目配置文件建立
- ✅ 所有依赖正确安装
- ✅ 标准脚本可用
- ✅ 依赖锁定文件生成
- ✅ 测试验证通过
