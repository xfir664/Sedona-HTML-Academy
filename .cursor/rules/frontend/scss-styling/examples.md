# Примеры — scss-styling

## Сценарий 1 — Хардкод цвета

**User:** Поставь `#2563eb` на primary кнопку.

**Agent:**

```markdown
> **Поехали**

Цвет кнопки — `var(--ds-c-primary)` / токен из map, не `#2563eb`. Варианты — map в `_btn.config.scss`.
```

## Сценарий 2 — Media query

**User:** `@media (max-width: 768px)` в компоненте.

**Agent:** `@include responsive()` или переменные из `var.scss` — CSS vars в `@media` не работают в нашем стеке.

## Сценарий 3 — Новый variant

**User:** Добавь variant `ghost` для MyBtn.

**Agent:** Ключ в `$btn-variants` + `@each` в scoped стилях; семантика цветов через `var(--*)`.
