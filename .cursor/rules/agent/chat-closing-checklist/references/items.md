# Checklist items

Canonical labels for `## Чеклист`. **Add a new bullet here first**, then sync the always-present list in [chat-closing-checklist.mdc](../chat-closing-checklist.mdc). Deployed copies (`.cursor/`, etc.) — separate deploy step.

## Always present

- **Описание краткое:**
- **Что сделано:** — concrete actions **this turn** only.
- **Созданные файлы:** — paths created **this turn**; `нет` if none.
- **Изменённые файлы:** — paths modified **this turn**; `нет` if none.
- **Линтер:** — per [`lint-policy`](../../../../skills/agent/lint-policy/SKILL.md): **every** applicable CLI check this turn (e.g. `pnpm lint:check` **и** `pnpm stylelint:check` при правках стилей — не только ESLint); `не применимо` when no runtime/test/style sources were touched. Several commands → one line, через `;`.
- **Тесты:** — per [`test-policy`](../../../../skills/agent/test-policy/SKILL.md); `не применимо` when no behavioral/runtime code was touched (including pure Q&A and docs-only).

## Conditional

- **Блокеры:** — see [§ Блокеры](#блокеры) below; **omit the whole line** when nothing blocks completion.

## Блокеры

When the task **cannot be completed this turn** (per [`task-scope`](../../../../skills/agent/task-scope/SKILL.md) completion bar), add **Блокеры:** with the **next unblock step** (what the user or environment must provide). When the task is complete or only routine in-turn fixing remains, **omit** the line — not `Блокеры: нет`.

### Include **Блокеры** when

| Case                        | Examples                                                                                                                                                                                                         |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **External / env**          | Missing env var or credential the agent must not ask for in chat; DB/service not reachable; flaky or pre-existing suite the agent must not mask                                                                  |
| **User action or decision** | Start dev server (Tier C), set secrets locally, choose between mutually exclusive options, confirm destructive step — see [`when-to-ask`](../../../../skills/agent/when-to-ask/SKILL.md)                         |
| **Tooling / infra stop**    | Shell Tier A command timed out or produced no progress — [`shell-policy`](../../../../skills/agent/shell-policy/SKILL.md); `git push` / `gh` failed — [`pr-policy`](../../../../skills/agent/pr-policy/SKILL.md) |
| **Grinding-loop stop**      | ~10 iterations, growing error count, or fix needs a design call — [`grinding-loop`](../../../../skills/agent/lint-policy/references/grinding-loop.md)                                                            |
| **Mode or access**          | Implementation requested in read-only mode; manual login or permission only the user has                                                                                                                         |

### Omit **Блокеры** when

- Lint or test still fails but the agent **can** keep fixing in the next turn and has **not** hit a case above (no max-iter stop, no external missing deps).
- Pure Q&A, Plan, grill, or review with no unfinished implementation gate — say what is needed in the **body**; use **Блокеры** only if the **same implementation task** cannot continue without an explicit unblock (e.g. switch to Agent mode to apply the plan).

### **Линтер** / **Тесты** vs **Блокеры**

- **Линтер** and **Тесты** always carry the **command and outcome** (`— ок`, `— не завершён: <reason>`, etc.) per lint/test policy.
- **Блокеры** is **not** a second copy of command output; it states **what must happen next** to finish the task.
- When completion is blocked, use **both** where relevant: e.g. **Линтер:** `pnpm lint:check — не завершён: нет локального KEY` and **Блокеры:** задайте `KEY` в `.env` (значение не в чат).
