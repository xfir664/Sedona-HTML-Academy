# Примеры — bff-routes

## Сценарий 1 — Orders proxy

**User:** GET orders через Nest.

**Agent:**

```markdown
> **Поехали**

`src/app/api/orders/route.ts` — прокси на Nest, публичный `{ message }` при ошибке, upstream body в `console.error`.
```

## Сценарий 2 — 422 validation

**User:** Nest вернул validation errors.

**Agent:**

```markdown
> **Поехали**

Pure `mapUpstreamValidationToFields` + unit; ответ `NextResponse.json({ errors }, { status: 422 })` по api-error-contract.
```

## Сценарий 3 — Env

**User:** API_URL на клиенте.

**Agent:**

```markdown
> **Поехали**

`process.env.API_URL` только в handler; клиент — `fetch('/api/orders')`, без `NEXT_PUBLIC_` для upstream.
```
