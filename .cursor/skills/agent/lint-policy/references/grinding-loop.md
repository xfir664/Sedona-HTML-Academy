# Fix → run → repeat loop

Shared loop for [`lint-policy`](../SKILL.md) and [`test-policy`](../../test-policy/SKILL.md) after code edits. Keep iterating until the official command passes or you hit a real blocker.

## Loop

1. **Define success** — one command (or ordered chain) whose exit code means done. Discover from the repo; do not assume `npm`.
2. **Run** — capture full output; Tier A time bounds — [`shell-policy`](../../shell-policy/SKILL.md).
3. **On failure** — read the **first** actionable error; apply a **minimal** fix per [`task-scope`](../../task-scope/SKILL.md).
4. **Re-run** — same command (or narrower scope if the runner supports it).
5. **On pass** — stop; report command, iterations if notable, and checklist status.

## Rules

| Rule | Detail |
|------|--------|
| **Max ~10 iterations** | Still failing → stop; add checklist **Блокеры** (see [items.md § Блокеры](../../../../rules/agent/chat-closing-checklist/references/items.md#блокеры)); do not spin forever |
| **One fix at a time** | Fix the first error; re-run — downstream errors often clear |
| **No suppress-and-ship** | No `@ts-ignore`, blanket `eslint-disable`, `any`, or empty `catch` to silence failures — fix root cause |
| **Do not weaken tests** | Failing test → fix code. Change the test only if behavior intentionally changed and the test is obsolete |
| **Errors growing** | Error count rises across iterations → stop and reassess (wrong approach or scope too broad) |
| **Minimal diffs** | No refactors in the grind loop — only what the error requires |

## Scope and speed

- **Lint / typecheck:** project `lint:check`, `tsc --noEmit`, etc. — [discovery.md](discovery.md).
- **Tests:** narrowest scope first (`pnpm test path/to/file.spec.ts`), widen if needed — [test discovery](../../test-policy/references/discovery.md).
- Prefer **fail-fast** flags (`--bail`, `--fail-fast`) when the suite is slow.
- Monorepo: grind **per touched package** before claiming done.

## When to grind

- After implementation before marking the task complete.
- After refactor, dependency upgrade, or merge conflict resolution.
- When the user asks to "make it green" / fix CI.

## When to stop early

- Missing deps, services, or credentials you cannot obtain.
- Flaky or pre-existing failures unrelated to your change — report, do not mask.
- Fix needs a **design decision** — see [`when-to-ask`](../../when-to-ask/SKILL.md).

## Reporting

- Checklist **Линтер** / **Тесты** with actual command and outcome.
- If multiple iterations: `` было N ошибок, исправлено, повтор — ок ``.
- On grinding-loop **stop** (max iterations, etc.): add checklist **Блокеры** per [items.md § Блокеры](../../../../rules/agent/chat-closing-checklist/references/items.md#блокеры).
- Hooks / automation (e.g. `.cursor/hooks.json`) are project-specific — optional, not required by agent policy.
