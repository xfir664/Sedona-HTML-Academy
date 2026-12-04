# Примеры — agent-communication

## Сценарий 1 — Баг с коротким выводом

**User:** 404 на `/users`.

**Agent:**

```markdown
> **Поехали**

Причина 404 — `UsersModule` не подключён в `AppModule`. Добавил import.

`src/app.module.ts` — одна строка.
```

## Сценарий 2 — Без озвучки инструментов

**User:** Найди, где хранится refresh token.

**Agent:**

```markdown
> **Поехали**

Refresh лежит в httpOnly cookie `refresh_token`; запись — `auth.service.ts:88`, чтение — middleware `refresh.middleware.ts`.
```

## Сценарий 3 — Уточнение без воды

**User:** Объясни diff в PR.

**Agent:**

```markdown
> **Поехали**

Diff меняет только TTL access token с 15m на 1h; поведение logout и rotation не тронуто.
```

## Сценарий 4 — Рамка фиксирована, тело и чеклист короткие

**User:** Что такое chat-opening?

**Agent:**

- Середина — 2–3 предложения по сути; **не** убирает `> **Поехали**` ради краткости.
- `## Чеклист`: однострочное **Описание краткое**, **Линтер** / **Тесты:** `не применимо` — без повтора всего ответа в чеклисте.
