---
name: shell-policy
description: >-
  When to run shell commands without asking, when to ask first, default time
  bounds, and never start long-lived dev/watch processes unless the user asks.
  Applies to lint, test, build, and install. Language-agnostic.
---

## Goal

Avoid hung agent turns and orphan processes (dev servers, watch mode) while keeping routine checks fast — no approval prompt before every `lint:check`.

Details: [references/tiers.md](references/tiers.md).

## Tiers (summary)

| Tier | Examples | Before run |
|------|----------|------------|
| **A** | Project `lint:check`, `tsc --noEmit`, narrow test + bail, read-only `git status` / `git diff` | Run without asking — see [`when-to-ask`](../when-to-ask/SKILL.md) |
| **B** | `install`, full monorepo build, migrations/seed, unknown or heavy command | Ask **once**: what, why, expected duration; get consent |
| **C** | `dev`, `watch`, `start`, deploy, long-running servers | **Do not run** unless the user explicitly requested that command |

Tier A runs follow [`lint-policy`](../lint-policy/SKILL.md), [`test-policy`](../test-policy/SKILL.md), and [grinding-loop](../lint-policy/references/grinding-loop.md). Report outcomes in the checklist — not a play-by-play per invocation ([`agent-communication`](../agent-communication/SKILL.md)).

## Time bounds

- **Tier A (checks):** treat **5 minutes** as the default maximum wait per invocation. Prefer narrow scope and fail-fast flags first.
- **Tier B:** state expected duration when asking; use a explicit bound agreed with the user or suggest they run it locally if it may exceed **15 minutes**.
- **Tier C:** do not start — explain that the process would stay alive and block the turn; offer steps for the user to run manually.

If a Tier A command shows no progress or exceeds the bound: **stop waiting**, report in **Блокеры** (checklist) with the exact command; do not chain another heavy command in the same turn.

Platform note: use the environment's timeout mechanism when available (`timeout` on Linux, etc.). If you cannot bound execution safely, downgrade to Tier B (ask) or ask the user to run the command.

## Chat

- **Tier A:** no "I will now run lint…" — run silently; summarize in **Что сделано** / **Линтер** / **Тесты**.
- **Tier B:** short preflight in Russian: command, purpose, risk, duration — then wait for yes/no.
- **Tier C:** refuse with reason and manual instructions unless the user insisted.

## Ask mode

Read-only shell inspection (status, diff, log) is Tier A. Do not run Tier B/C state-changing commands — see [`ask-mode`](../ask-mode/SKILL.md).

## Sub-agents

Include tier and time bound in delegated prompts when they must run shell commands; return command + exit outcome, not full log dumps.
