---
name: lint-policy
description: >-
  After code edits, discover and run the project's official lint/check command,
  fix errors, re-run until clean. Report result in chat-closing-checklist.
  Stack-specific commands live in backend/frontend/design rules — not here.
---

## When this applies

- You created or changed **runtime code**, tests, or style sources covered by a project linter.
- **Skip** for: pure Q&A, docs-only edits (`.md`, rules/skills), configs with no lint target.

## Policy

1. **Discover** the project's lint/check command — see [discovery.md](references/discovery.md).
2. **Run** from the root of the repo/package where you edited files — Tier A in [`shell-policy`](../shell-policy/SKILL.md) (bounded wait, no approval per run).
3. **Fix** all reported errors you introduced or exposed; re-run until clean or you hit a real blocker — loop rules: [grinding-loop.md](references/grinding-loop.md).
4. **Do not** treat IDE diagnostics (`ReadLints`) as sufficient when the project defines a CLI lint/check script.
5. **Monorepo / multi-package:** lint **each** touched package or service (per workspace rules if present).
6. **No linter configured:** do not invent tooling; report `не настроен в проекте` in the checklist.

## Completion bar

Do **not** mark an implementation task done while the official check still fails on your changes.

Claim "passes" only from a run made **after** your last edit in this turn; an earlier green result does not carry over.

If blocked (missing deps, env, flaky CI): fix what you can, state the outcome in the checklist **Линтер** line and in the reply body; add **Блокеры** when completion is blocked — [items.md § Блокеры](../../../rules/agent/chat-closing-checklist/references/items.md#блокеры).

## Checklist reporting

Every user reply includes **Линтер:** per `chat-closing-checklist`. Examples:

| Situation | Value |
|-----------|--------|
| No code touched | `не применимо` |
| No lint script found | `не настроен в проекте` |
| Check passed | `` `<command>` (`<root>`) — ок `` |
| Fixed after failures | `` `<command>` — было N, исправлено, повтор — ок `` |
| Still failing / blocked | `` `<command>` — не завершён: <reason> `` |

Use the **actual** command you ran (`pnpm lint:check`, `ruff check`, `dotnet format --verify-no-changes`, etc.).

## Stack-specific rules

Commands, globs, and package managers → [`backend/`](../../backend/), [`frontend/`](../../frontend/), [`design/`](../../design/) (`lint-after-edits.mdc` per stack).

This skill defines **policy only**; it stays valid for Python, C#, C++, and future stacks without edits.

## Sub-agents

Delegated implementation tasks: run lint policy before reporting back; include **Линтер** status in the delegated reply.
