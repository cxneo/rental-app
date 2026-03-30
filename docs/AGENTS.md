# docs/ - Architecture & Rule Documentation

**Scope**: Project-wide architecture patterns, coding standards, API contracts, and release rules.

## Key Documents

| Document | Purpose | When to Read |
|----------|---------|--------------|
| `architecture.md` | Runtime layers, directory responsibilities, hard boundaries | Before implementing any cross-layer feature |
| `coding-style.md` | Naming, imports, formatting, error handling conventions | Before writing new code |
| `api-standards.md` | IPC naming, return contracts (AppResult<T>), shared type policy | Before adding IPC handlers |
| `testing-guidelines.md` | TDD rules, test focus by layer, mock usage | Before writing tests |
| `release-rules.md` | Standard commands (pnpm), pre-release checklist | Before creating releases |

## Critical Rules (Summary)

### Architecture Boundaries
- `renderer` → NO direct Node/SQLite/fs access
- `preload` → ONLY contextBridge exposure, no business logic
- `main` → ALL business orchestration + persistence
- `shared` → ONLY types/constants, NO side effects

### IPC Standards
- Channel naming: `<domain>:<action>` (e.g., `assets:list-products`)
- Return structure: `AppResult<T>` with stable success/failure shapes
- All inputs validated; no implicit failures

### Security Mandates
- `contextIsolation: true` (enforced)
- `nodeIntegration: false` (enforced)
- All IPC inputs treated as untrusted

## Deviation Notes

These documents describe the INTENDED architecture. As of current snapshot:
- Most implementation files under `src/` do not yet exist
- `package.json` and config files (tsconfig, vite, etc.) are planned but not present
- See `work-items/` for task breakdown of implementation phases

## Cross-References

- Implementation tasks: `../work-items/`
- Source of truth for requirements: `../spec.md`, `../plan.md`
