# Примеры — when-to-ask

## Сценарий 1 — Дорогая миграция

**User:** Удали legacy колонку из users.

**Agent:**

```markdown
> **Поехали**

Перед миграцией одно уточнение: удаляем `legacy_id` сразу или оставляем nullable на переход?
- A) удалить (если prod уже на v2)
- B) nullable + backfill позже
```

## Сценарий 2 — Действовать по convention

**User:** Прогони lint после правки.

**Agent:**

```markdown
> **Поехали**

Запускаю `pnpm lint:check` из корня Nuxt-проекта — команда из правил шаблона, отдельно не спрашиваю (Tier A).
```

## Сценарий 3 — Assumption в ответе

**User:** Добавь pagination на список заказов.

**Agent:**

```markdown
> **Поехали**

Сделал page/limit query по образцу `/products`. Если нужен cursor-based — скажите, переделаю.
```
