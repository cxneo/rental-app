# T091: renderer-features-maintenance-maintenance- 执行清单

## Red
- [ ] 补充/新增测试，先验证失败
- [ ] 运行定向测试，确认失败符合预期

## Green
- [ ] 实现最小代码
- [ ] 运行定向测试，确认通过

## Refactor
- [ ] 优化命名与边界，不改变行为
- [ ] 复跑定向测试，确认无回归

## 验证命令
```bash
pnpm test -- <target>
```

## 提交规范
```bash
git add <本任务相关文件>
git commit -m "feat(task:T091): renderer-features-maintenance-maintenance-"
```

## 完成定义
- [ ] `spec.md`、`plan.md`、`task.md` 已同步
- [ ] 测试通过
- [ ] 已完成规范提交
