---
name: sub-agents
description: >-
  When to delegate to a sub-agent and what the delegated prompt must contain,
  including required checks and reporting back. Use when launching or reviewing
  sub-agent work.
---

Multi-SA **plans**, mode choice, and user confirmation before big work: [`task-orchestration`](../task-orchestration/SKILL.md) (recommend Ask/Plan/Agent + Task count first).

## When to delegate

- Broad codebase exploration where the target location is unknown — see [parallel-explore.md](references/parallel-explore.md).
- Independent work that can run in parallel with your own.
- A long, self-contained sequence that would flood the main context.

## When not to delegate

- A known file path or symbol — read or search it yourself.
- Two or three file reads.
- The whole user request; do not use a sub-agent as a pass-through.

## Delegated prompt must include

1. **Context**: the sub-agent does not see the conversation. State repo paths, goal, and constraints explicitly.
2. **Scope limits**: which files or areas it may change, per [`task-scope`](../task-scope/SKILL.md).
3. **Required checks**: run [`lint-policy`](../lint-policy/SKILL.md) and [`test-policy`](../test-policy/SKILL.md) before reporting.
4. **Output contract**: what to return (findings, paths, statuses) so you can act without a follow-up round trip.
5. **Reply style** — pick one:
   - **Report to parent** (default): `Respond in Russian. Lead with conclusion. No tool narration. Do not use > **Поехали** or ## Чеклист — the parent owns user-facing chat format.`
   - **Direct to user** (rare): same as the main agent — [`chat-opening`](../../../rules/agent/chat-opening/chat-opening.mdc) → substantive body → [`chat-closing-checklist`](../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc).

## Parallelism

Launch independent sub-agents in one batch. Do not poll or wait vacuously for a background sub-agent; continue your own work and use the completion notification.

## Reviewing results

- Treat sub-agent output as a report, not ground truth; spot-check load-bearing claims against the repo.
- Re-verify **Линтер** and **Тесты** status if the sub-agent edited code and the statuses look unsupported.
- If it exceeded scope, report that to the user instead of hiding it.

## Reporting to the user

The main reply owns the checklist: merge sub-agent file lists and check statuses into your own **Созданные файлы**, **Изменённые файлы**, **Линтер**, **Тесты**.

When the sub-agent speaks **to the user**, use the **Direct to user** reply style above; otherwise always **Report to parent**.
