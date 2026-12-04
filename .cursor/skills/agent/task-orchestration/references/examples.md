# Orchestration examples

Russian user-facing blocks; English OK in delegated Task prompts.

---

## Example A — User opens awesome / agentic block (before work)

**User:** «Внедри § CR-F Pinia/MobX из FRONTEND-AGENTIC-SKILLS» (или: «browser-qa из § A», «cursorrules CR-A vitest»)

**Agent (Ask or first reply):**

```markdown
> **Поехали**

## Рекомендация по работе

| | |
|--|--|
| **Режим Cursor** | **Plan** — три независимые зоны файлов, нужны todos и владение SA |
| **План** | создать; Build **Parallel** после согласования |
| **Subagent (Task)** | **3** — SA1 architecture, SA2 components, SA3 composables |
| **Ваш шаг** | «составь план» или сразу «plan + implement» |

**Почему:** пересечений по файлам нет; оркестратор только verify и FRONTEND-AGENTIC-SKILLS / SOURCES.
```

---

## Example B — User attached plan, says implement

**User:** «Implement the plan … Do NOT edit the plan file.»

**Agent:** No ask-first block (already confirmed). Launch 3× Task in parallel → verify todo → update audit table. Do not re-implement SA files in parent context.

---

## Example C — Small fix (no block)

**User:** «В nuxt-project.mdc опечатка в строке SEO»

**Agent:** Agent mode, 0 subagents, edit directly, no recommendation table.

---

## Example D — Mid-chat scope creep

**User:** «И ещё то же в Next-приложении»

**Agent:**

```markdown
## Рекомендация по работе

| | |
|--|--|
| **Режим Cursor** | **Agent** (уже в работе) |
| **План** | не нужен |
| **Subagent (Task)** | **1** — mirror в Next-приложении, пока вы правите Nuxt-канон |
| **Ваш шаг** | «да, параллельно» или «сначала дождись nuxt» |

**Почему:** два шаблона → lint в каждом (`lint-all-touched-services`).
```

---

## Example E — Plan mode output snippet

In the generated `.plan.md` (orchestration section only):

```markdown
## Критичное требование оркестрации

1. Родитель запускает **3 Task** (`run_in_background: false`), не правит файлы SA.
2. **Parallel** допустим: SA1/SA2/SA3 — разные пути.
3. Todo `verify-*` — только оркестратор: grep, FRONTEND-AGENTIC-SKILLS, SOURCES.
```

---

## Example F — Delegated Task prompt (SA2)

```text
Full Repository Path: e:\domain\templates
Роль: Subagent SA2 — nuxt-components.
Владение: rules/frontend/vue-component/vue-component.mdc,
  skills/frontend/create-component/SKILL.md,
  skills/frontend/nuxt-rules/references/components.md
Ограничения: не Nuxt UI; не *-template.
Верни: файлы, перенесено/отброшено из agentic.
Respond in Russian. Run lint only if you edit stack templates.
```

---

## Example G — Pure question

**User:** «Build Locally и Parallel чем отличаются?»

**Mode:** Ask. No subagents. Short answer; optional link to `task-orchestration/references/mode-matrix.md`.
