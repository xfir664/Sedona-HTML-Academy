# Примеры — task-orchestration

Расширенные варианты: [references/examples.md](./references/examples.md).

## Сценарий 1 — Agentic block до старта

**User:** «Внедри § CR-F Pinia/MobX из FRONTEND-AGENTIC-SKILLS»

**Agent:**

```markdown
> **Поехали**

## Рекомендация по работе

| | |
|--|--|
| **Режим Cursor** | Plan — три зоны файлов, нужны todos |
| **План** | создать; Build **Parallel** |
| **Subagent (Task)** | 3 — architecture / components / composables |
| **Ваш шаг** | «составь план» или «plan + implement» |

**Почему:** владение файлами по SA не пересекается; родитель — verify и аудит.
```

## Сценарий 2 — Мелкий фикс без блока

**User:** «Опечатка в строке SEO в nuxt-project.mdc»

**Agent:**

```markdown
> **Поехали**

Правлю напрямую в Agent, 0 subagents, таблица рекомендации не нужна.
```

## Сценарий 3 — Scope creep на второй шаблон

**User:** «И то же самое в Next-приложении»

**Agent:**

```markdown
> **Поехали**

## Рекомендация по работе

| | |
|--|--|
| **Режим Cursor** | Agent (уже в работе) |
| **План** | не нужен |
| **Subagent (Task)** | 1 — mirror next, пока nuxt в работе |
| **Ваш шаг** | «да, параллельно» или «сначала nuxt» |

**Почему:** два шаблона → lint в каждом.
```

## Сценарий 4 — План уже подтверждён

**User:** «Implement the plan. Do NOT edit the plan file.»

**Agent:**

```markdown
> **Поехали**

Блок «Рекомендация» не повторяю — подтверждение уже есть. Запускаю Task по todos, родитель не правит файлы SA.
```
