# Примеры — lint-policy

## Сценарий 1 — Успешный прогон

**User:** Добавь composable useCart.

**Agent:** (фрагмент чеклиста)

```markdown
- **Линтер:** `pnpm lint:check` (корень Nuxt-проекта) — ок
```

## Сценарий 2 — Grinding loop

**User:** Рефактор service (nest).

**Agent:**

```markdown
> **Поехали**

После правок lint показал `max-lines-per-function` — разбил метод, повторный `pnpm lint:check` — ок.
```

## Сценарий 3 — Docs-only

**User:** Обнови agent README.

**Agent:**

```markdown
- **Линтер:** не применимо (только markdown)
```

## Сценарий 4 — Два шаблона

**User:** Одна правка в nuxt и nest rules.

**Agent:**

```markdown
> **Поехали**

`pnpm lint:check` в Nuxt- и Nest-корнях — оба зелёные.
```
