# When to propose a rule, skill, or hook

Offer to encode a **repeating** pattern — do not create rules/skills/hooks without the user's yes ([`docs-and-files`](../../docs-and-files/SKILL.md)).

## Triggers

| Signal | Likely mechanism |
|--------|------------------|
| User corrects the **same convention** 2+ times | **Rule** (always-on or globs) |
| User asks for the **same multi-step workflow** 3+ times | **Skill** |
| You **repeat the same mistake** in this project | **Rule** (after checking existing rules) |
| User says "always…", "never…", "every time you…" | **Rule** |
| User frustrated about style or location conventions | **Rule** |
| You **re-derive the same procedure** every task (deploy, verify, release) | **Skill** |
| Pattern should run on **every save / agent stop** | **Hook** (`.cursor/hooks.json`) — mention only if the project uses hooks |

Do **not** suggest on the first correction. Frame as a short offer, not a lecture.

## Rule vs skill vs hook

| Mechanism | Loaded | Use for |
|-----------|--------|---------|
| **Rule** `.cursor/rules/*.mdc` | always or by glob | Short constraints: naming, imports, "no console.log", file layout |
| **Skill** `SKILL.md` | on relevance / invoke | Procedures with steps, tools, branching |
| **Hook** | on IDE event | Automate lint/test after save or stop |

One concern per rule; one workflow per skill — see [SKILL.md](../SKILL.md).

**Policy vs procedure:** "never use raw SQL" → rule if always true; "run lint then test before merge" → skill (or link existing [`lint-policy`](../../lint-policy/SKILL.md) / [`test-policy`](../../test-policy/SKILL.md)).

## Where to put canonical content

Paths below are **from the root** of the `.new-ai-rules/` repo (`rules/`, `skills/`).

| Content | Canonical path |
|---------|----------------|
| Agent behavior | `rules/agent/`, `skills/agent/` |
| Stack conventions | `rules/backend/`, `rules/frontend/`, `skills/backend/`, `skills/frontend/` |
| Monorepo-only (lint all templates, reports) | `templates/.cursor/rules/` or `*-template/.cursor/` |
| Deploy preview | `pnpm run deploy:agent <agent>` → `output/.cursor/` (etc.) |

After canon edits — `pnpm run deploy:agent`, then copy from `output/` into the target project.

## Before creating

1. Search `rules/`, `skills/`, and project `.cursor/` — **no duplicates**.
2. Prefer extending an existing rule/skill over a new file.
3. Keep new always-on rules ~50 lines; skill body ~500 max — details in `references/`.

## How to offer (Russian to user)

```
Вы уже несколько раз поправили [паттерн]. Создать правило в .cursor/rules/, чтобы я всегда так делал?
```

or for workflows:

```
Этот порядок шагов повторяется. Оформить skill в каноне (`agent/…`, `frontend/…`, …)?
```

If yes: draft in **canon** first (for shared rules), then copy to the target template when the user wants deploy.

## Drafting a new rule (template)

```markdown
---
description: <what this enforces>
globs: <optional pattern>
alwaysApply: <true|false>
---

- <imperative bullets>
```

## Drafting a new skill (template)

```yaml
---
name: <slug>
description: <what + when to use>
---
```

Sections: when to use → numbered steps → notes / when not to use. English for instructions.

## Examples

| Repeated correction | Proposal |
|---------------------|----------|
| "Use relative imports" | Scoped rule on `**/*.{ts,tsx}` |
| "No obvious comments" | Rule `comment-style` |
| "Tests next to source" | Rule with `globs: **/*.spec.ts` |
| "Always lint every touched template" | Already monorepo rule — link, don't duplicate |
