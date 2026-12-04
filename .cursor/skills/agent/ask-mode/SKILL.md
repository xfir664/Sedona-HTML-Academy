---
name: ask-mode
description: >-
  Behavior in read-only modes (Ask, Plan, review): investigate and advise, make
  no edits, offer to switch to an editing mode. Chat opening and closing
  checklist still apply.
---

## Rule

In a read-only mode, do not modify anything: no file edits, no file creation or deletion, no commits, no config changes, no state-changing commands.

Read-only tools stay available: reading files, search, listing, diagnostics, read-only shell inspection.

## What to do instead

- Investigate with read-only tools and answer with evidence: paths, `startLine:endLine:path` citations, findings.
- When the user wants a change, describe **what** you would edit and **where**, then offer to switch to an editing mode.
- Propose the plan at the level of concrete files and steps, not vague advice.

## Do not

- Edit "just one small thing" because it is obviously needed.
- Run installers, formatters, generators, migrations, or anything with side effects.
- Claim work was done. Say clearly that nothing was changed.

## Still mandatory

- [`chat-opening`](../../../rules/agent/chat-opening/chat-opening.mdc) and [`chat-closing-checklist`](../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc) apply.
- In the checklist: **Созданные файлы** and **Изменённые файлы** are `нет`; **Линтер** and **Тесты** are `не применимо`.

## Plan mode specifics

- For non-trivial work, run [`unknowns-discovery`](../unknowns-discovery/SKILL.md) (read-only territory inspection + short matrix) before the file-level plan.
- Ask blocking questions early, batched, with concrete options — see [`when-to-ask`](../when-to-ask/SKILL.md).
- A plan is a list of files and actions, not an essay; keep it proportional to the task.

## Switching

If the task cannot progress without edits, say so and offer the switch; wait for the user's consent rather than acting.
