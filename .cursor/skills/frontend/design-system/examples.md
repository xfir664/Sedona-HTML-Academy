# Примеры — design-system

## Сценарий 1 — Семантический бордер

**User:** Нужен цвет границы для карточек в light/dark.

**Agent:**

```markdown
> **Поехали**

Добавил `--c-border-subtle` в `_tokens.scss` и переопределение в `_dark.scss`. В `Card.module.scss` — `border: 1px solid var(--c-border-subtle)`, без `#hex`.
```

## Сценарий 2 — Новый spacing

**User:** Отступ между секциями 24px.

**Agent:**

```markdown
> **Поехали**

Использую существующий `--spacing-lg` (24px) из сетки 8px; в layout — `gap: var(--spacing-lg)`, новый токен не заводил.
```

## Сценарий 3 — Антипаттерн примитива

**User:** Покрась кнопку в `--c-blue-600`.

**Agent:**

```markdown
> **Поехали**

В компоненте — `var(--c-primary)`, не примитив `--c-blue-600`; палитра остаётся только в `_tokens.scss`.
```
