# work-items/ - Task Management & Implementation Tracking

**Scope**: All implementation tasks, feature breakdowns, and progress tracking for the rental_app MVP.

## Structure Overview

```
work-items/
├── README.md              # Task management conventions
├── spec.md                # Product requirements (high-level)
├── plan.md                # Technical planning & architecture decisions
├── tasks.md               # Flattened task list with dependencies
├── progress.md            # Implementation status tracking
└── 按功能拆分/            # Feature-grouped tasks (11 categories)
    ├── 01-基础工程/       # Foundation & infrastructure (34 tasks)
    ├── 02-资产管理/       # Asset management (8 tasks)
    ├── 03-客户管理/       # Customer management (8 tasks)
    ├── 04-订单主链路/     # Order core flow (14 tasks)
    ├── 05-归还与验收/     # Return & inspection (13 tasks)
    ├── 06-维修管理/       # Maintenance management (8 tasks)
    ├── 07-合同管理/       # Contract management (14 tasks)
    ├── 08-看板与报表/     # Dashboard & reports (6 tasks)
    ├── 09-设置中心/       # Settings center (6 tasks)
    ├── 10-同步审计与发布/  # Sync, audit & release (8 tasks)
    └── 11-应用装配与集成/  # App assembly & integration (6 tasks)
```

## Task Naming Convention

Each task follows the pattern: `T###-<layer>-<module>-<description>`

| Component | Meaning | Examples |
|-----------|---------|----------|
| `T###` | Task number (001-118) | T001, T034, T118 |
| `<layer>` | Runtime layer | `main`, `preload`, `renderer`, `shared` |
| `<module>` | Functional module | `bootstrap`, `db`, `assets`, `orders`, `contracts` |
| `<description>` | Brief action | `create-window`, `asset-service`, `contract-draft` |

**Examples**:
- `T001-package.json` - Root package configuration
- `T034-main-index.ts` - Main process entry point
- `T058-renderer-features-assets-asset-list-page` - Asset list UI component

## Critical Source Files

| File | Purpose | Read When |
|------|---------|-----------|
| `spec.md` | Product requirements, user stories, acceptance criteria | Starting new feature |
| `plan.md` | Technical decisions, stack choices, architecture rationale | Making implementation choices |
| `tasks.md` | Complete task list with dependencies and estimates | Planning sprint/work session |
| `progress.md` | Current implementation status, blockers, decisions made | Daily standup / status check |
| `README.md` | Task management conventions, submission format | New contributor onboarding |

## Task Implementation Workflow

1. **Read prerequisites**: `spec.md` → `plan.md` → `tasks.md`
2. **Locate task directory**: Find `T###` in appropriate `按功能拆分/` subdirectory
3. **Read task specs**: Each task has `spec.md`, `plan.md`, `task.md`
4. **Implement**: Create code following conventions in `docs/`
5. **Update progress**: Mark complete in `progress.md`

## Cross-References

- Architecture & conventions: `../docs/`
- Project root (high-level): `../AGENTS.md`, `../spec.md`, `../plan.md`
