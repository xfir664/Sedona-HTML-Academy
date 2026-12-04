# Примеры — ui-ux-design

## Сценарий 1 — Кнопка primary

**User:** Сделай CTA заметнее.

**Agent:**

```markdown
> **Поехали**

У `MyBtn` variant primary: `padding: var(--spacing-sm) var(--spacing-md)`, `border-radius: var(--radius-md)`, hover на ступень темнее, `focus-visible` — ring `var(--c-focus-ring)` вместо default outline.
```

## Сценарий 2 — Контраст

**User:** Текст на secondary кнопке плохо читается.

**Agent:**

```markdown
> **Поехали**

Проверил контраст текста/фона — ниже 4.5:1; для outline использую `--c-primary-text` на `transparent` с border `--c-primary`, как в таблице вариантов skill.
```

## Сценарий 3 — Disabled

**User:** Disabled кнопка выглядит кликабельной.

**Agent:**

```markdown
> **Поехали**

Добавил состояние disabled: `cursor: not-allowed`, фон `--c-disabled-bg`, текст `--c-disabled-text`, без hover-трансформации.
```
