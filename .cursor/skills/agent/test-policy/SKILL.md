---
name: test-policy
description: >-
  After code edits, discover and run the project's test command for the touched
  area, fix failures you caused, and report the result in
  chat-closing-checklist. Stack test conventions live in backend/frontend rules.
---

## When this applies

- You created or changed **runtime code**, tests, or behavior covered by an existing test suite.
- **Skip** for: pure Q&A, docs-only edits (`.md`, rules/skills), config with no behavior change.

## Policy

1. **Discover** the project's test command — see [discovery.md](references/discovery.md).
2. **Run** the narrowest useful scope first (touched package, file, or suite), then the full suite if the change is cross-cutting — Tier A in [`shell-policy`](../shell-policy/SKILL.md); full-suite runs may be Tier B if heavy.
3. **Fix** failures your change caused; re-run until green or you hit a real blocker — loop rules: [grinding-loop.md](../lint-policy/references/grinding-loop.md).
4. **Pre-existing failures** unrelated to your change: do not silently "fix" by weakening tests — report them.
5. **Monorepo / multi-package:** run tests in **each** touched package.
6. **No test setup:** do not scaffold a test framework uninvited; report `не настроены` in the checklist.

## Writing tests

- Add or update tests when the project already tests that layer and the change is behavioral.
- Do not add tests "for coverage" on trivial code; stack rules define what is worth testing (for example [`rules/backend/testing/testing.mdc`](../../../rules/backend/testing/testing.mdc)).
- Never make a test pass by loosening assertions, skipping it, or asserting on implementation details.
- Follow the project's runner and helpers; do not mix a second framework into the suite.

## Completion bar

Do **not** mark an implementation task done while tests you broke are still failing.

If blocked (missing services, env, flaky suite): fix what you can, state the outcome in the checklist **Тесты** line and in the reply body; add **Блокеры** when completion is blocked — [items.md § Блокеры](../../../rules/agent/chat-closing-checklist/references/items.md#блокеры).

## Checklist reporting

Include **Тесты:** per `chat-closing-checklist` when applicable:

| Situation | Value |
|-----------|--------|
| No code touched | `не применимо` |
| No test setup found | `не настроены` |
| Suite passed | `` `<command>` (`<scope>`) — ок `` |
| Fixed after failures | `` `<command>` — упало N, исправлено, повтор — ок `` |
| Still failing / blocked | `` `<command>` — не завершён: <reason> `` |

Use the **actual** command you ran (`pnpm test`, `pytest -k user`, `dotnet test`, etc.).

## Relationship to lint

Lint and tests are separate gates; both are reported. See [`lint-policy`](../lint-policy/SKILL.md).
