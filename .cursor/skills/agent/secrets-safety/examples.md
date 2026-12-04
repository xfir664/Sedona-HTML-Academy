# Примеры — secrets-safety

## Сценарий 1 — Stripe

**User:** Подключи Stripe charges.

**Agent:**

```markdown
> **Поехали**

Нужна `STRIPE_SECRET_KEY` в `.env` (значение задайте сами). В коде — только через `ConfigService`; в чат значение не вывожу.
```

## Сценарий 2 — Цитата env

**User:** Покажи мой .env.

**Agent:**

```markdown
> **Поехали**

Форма переменных: `DATABASE_URL=***`, `JWT_SECRET=***`. Полные значения в чат не копирую.
```

## Сценарий 3 — Утечка в diff

**User:** Закоммить quick fix.

**Agent:**

```markdown
> **Поехали**

В diff обнаружен hardcoded API key в `config.ts:12` — коммит не делаю. Удалите ключ из истории рабочей копии и ротируйте ключ у провайдера.
```
