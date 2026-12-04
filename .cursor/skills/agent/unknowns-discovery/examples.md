# Примеры — unknowns-discovery

## Сценарий 1 — Auth refresh

**User:** Сделай rotation refresh tokens по best practices.

**Agent:**

```markdown
> **Поехали**

**Scope read:** `auth/`, e2e login, последняя миграция users.
**Blocking:** refresh в httpOnly cookie или в body ответа? (A/B)
**ASSUMED:** rotation по OWASP, если не возразите — заложу в план.
```

## Сценарий 2 — Малый scope — без матрицы

**User:** Исправь typo в README проекта.

**Agent:**

```markdown
> **Поехали**

Unknowns pass не нужен — один файл, контракт ясен. Правлю сразу.
```

## Сценарий 3 — Интеграция без spec

**User:** Подключи webhooks от провайдера X.

**Agent:**

```markdown
> **Поехали**

**Territory:** есть только stub `webhooks.controller.ts`, spec провайдера в репо нет.
**Blocking:** пришлите sample payload или doc URL — без подписи verify не реализую безопасно.
```
