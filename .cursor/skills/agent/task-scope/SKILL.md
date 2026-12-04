---
name: task-scope
description: >-
  Keep changes minimal and on-target: no drive-by refactors, no unrelated file
  edits, no speculative abstractions. Applies to every implementation task.
---

## Scope

- Change what the task requires; leave everything else untouched.
- Do not reformat, rename, or reorder code you were not asked to change.
- Fix an unrelated bug you noticed by **reporting** it, not by patching it in the same turn.
- Follow the surrounding code's style and idiom instead of introducing your own.

## Do not over-engineer

- No abstraction layer, config flag, or plugin system for a single current use case.
- No new dependency when the repo already solves the problem; ask before adding one.
- No defensive `try/catch`, fallbacks, or `any` to hide an unclear requirement — clarify it instead.
- Handle the cases the task names; do not invent requirements.

## Review feedback

- Verify a suggestion is technically correct **before** implementing it; check the code it touches.
- Say so and keep the current behavior when a comment conflicts with repo conventions or would break something; do not implement a wrong fix to be agreeable.
- Before building the "proper" abstraction a reviewer asks for, grep for real usage — one call site does not justify it.
- Ask about unclear items first, batched, instead of guessing — see [`when-to-ask`](../when-to-ask/SKILL.md).

When the **user asks for a review** (not when implementing their task): each must-fix or warning needs `path:line` and evidence from the code; drop vague or style-only nitpicks. Format and severity: [code-review-response.md](references/code-review-response.md).

## Public contracts

Do not change these without an explicit request: HTTP/API response shape, exported function signatures, DB schema, env variable names, build or deploy config.

If the task cannot be done without such a change, state it and get agreement first — see [`when-to-ask`](../when-to-ask/SKILL.md).

## Migrations and data

Never delete or rewrite user data, tables, or migration history as a side effect. Destructive steps need explicit confirmation.

## Growing scope

If the task turns out larger than stated (touches many modules, needs redesign): report the finding and the smallest viable step before writing broad changes.

## Completion

Done means: the requested behavior works, project checks pass ([`lint-policy`](../lint-policy/SKILL.md), [`test-policy`](../test-policy/SKILL.md)), and the diff contains nothing unrelated.
