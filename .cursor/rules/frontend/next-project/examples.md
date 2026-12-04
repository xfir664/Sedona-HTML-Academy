# Примеры — next-project

## Сценарий 1 — Публичный URL API

**User:** Как пробросить API URL на клиент?

**Agent:**

```markdown
> **Поехали**

Для браузера — `process.env.NEXT_PUBLIC_API_URL` (same-origin `/api` предпочтительнее). Секрет Stripe — только server route, без `NEXT_PUBLIC_`.
```

## Сценарий 2 — .env.example

**User:** Заполни example реальными ключами.

**Agent:**

```markdown
> **Поехали**

В `.env.example` — только имена и комментарии, пустые значения; боевые ключи в `.env` локально, не в Git.
```

## Сценарий 3 — Стек шаблона

**User:** Можно Redux?

**Agent:**

```markdown
> **Поехали**

Шаблон — MobX + SCSS Modules + pnpm; новый global state без запроса не вводлю, следую `next-rules` skill.
```
