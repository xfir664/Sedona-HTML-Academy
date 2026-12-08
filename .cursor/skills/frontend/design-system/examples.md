# Примеры — design-system

## Сценарий 1 — Семантический бордер

**User:** Нужен цвет границы для карточек в light/dark.

**Agent:**

```markdown
> **Поехали**

Добавил `--ds-c-border-subtle` в `_tokens.scss` и переопределение в `_dark.scss`. В `Card.module.scss` — `border: 1px solid var(--ds-c-border-subtle)`, без `#hex`.
```

## Сценарий 2 — Новый spacing

**User:** Отступ между секциями 24px.

**Agent:**

```markdown
> **Поехали**

Использую существующий `--ds-spacing-lg` (24px) из сетки 8px; в layout — `gap: var(--ds-spacing-lg)`, новый токен не заводил.
```

## Сценарий 3 — Антипаттерн примитива

**User:** Покрась кнопку в `--ds-c-blue-600`.

**Agent:**

```markdown
> **Поехали**

В компоненте — `var(--ds-c-primary)`, не примитив `--ds-c-blue-600`; палитра остаётся только в `_tokens.scss`.
```
