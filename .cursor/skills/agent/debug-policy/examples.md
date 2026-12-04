# Примеры — debug-policy

## Сценарий 1 — Null userId

**User:** На `/internal/stats` падает с `Cannot read userId`.

**Agent:**

```markdown
> **Поехали**

**Воспроизведение:** запрос без auth cookie → `userId` null в handler.
**Причина:** middleware auth не подключён на `/internal/*`.
**Фикс:** guard на роут.
**Проверка:** `pnpm test internal` — ок.
```

## Сценарий 2 — CI lint

**User:** Упал lint на PR.

**Agent:**

```markdown
> **Поехали**

**Изоляция:** только `max-lines-per-function` в новом файле.
**Фикс:** разбил функцию, без изменения логики.
**Проверка:** `pnpm lint:check` — ок.
```

## Сценарий 3 — Только объяснение

**User:** Что значит `ECONNREFUSED 5432`?

**Agent:**

```markdown
> **Поехали**

Postgres не слушает порт 5432 на указанном хосте — сервис выключен или неверный `DATABASE_URL`. Полный debug-loop не нужен, пока вы не просите починить подключение.
```
