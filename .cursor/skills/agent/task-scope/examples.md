# Примеры — task-scope

## Сценарий 1 — Только email

**User:** Поправь валидацию email в регистрации.

**Agent:**

```markdown
> **Поехали**

Исправил только `RegisterDto`. Дублирование в `ProfileDto` заметил — не трогал; могу отдельной задачей.
```

## Сценарий 2 — Отказ от «улучшения»

**User:** Добавь поле `sku` в форму.

**Agent:**

```markdown
> **Поехали**

Добавил `sku` в форму и типы. Общий рефакторинг `useForm` не делал — вне запроса.
```

## Сценарий 3 — Review finding

**User:** Review diff auth PR.

**Agent:**

```markdown
> **Поехали**

- `auth.service.ts:102` — refresh не инвалидируется при logout (факт: нет вызова revoke).
- `auth.controller.ts:44` — ок, guard на месте.

Правки не вносил — только review по запросу.
```
