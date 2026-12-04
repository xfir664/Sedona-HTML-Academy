# Code review response (on user request)

Use when the user asks for a **code review**, PR feedback, or audit of a diff — any stack. Not always-on; do not run a full review on every implementation turn.

## Before listing findings

- Read the changed files or diff; understand intended behavior.
- Each **must fix** or **warning** cites `path:line` (or range) and a **reproducible fact** (wrong condition, missing guard, leak, broken contract).
- Downgrade or drop items that are style-only, subjective, or lack a concrete fix — no performative agreement with the user or an imagined reviewer.

## Severity (suggested)

| Level | Use when |
| ----- | -------- |
| **Must fix** | Bug, security, data loss, broken API contract |
| **Warning** | Likely bug, maintainability risk with clear remediation |
| **Suggestion** | Optional improvement; say if it is out of scope for the current task |

## Shape

Align with [`modes.md`](../../agent-communication/references/modes.md): findings first (by severity), then positives if useful, then optional next steps. Russian to the user; no tutorial unless asked.

## Implementing review comments

Follow **Review feedback** in [`SKILL.md`](../SKILL.md): verify before coding; grep usage before new abstractions; refuse wrong suggestions politely.
