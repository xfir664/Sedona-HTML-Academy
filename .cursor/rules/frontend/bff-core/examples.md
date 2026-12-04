# Примеры — bff-core

## Сценарий 1 — Same-origin

**User:** Клиент бьётся напрямую в Nest.

**Agent:**

```markdown
> **Поехали**

Клиент перевёл на `GET /api/orders`; upstream URL только в server env. Handler + `logUpstreamProxyError` + public JSON.
```

## Сценарий 2 — Pure map

**User:** Как тестировать BFF?

**Agent:**

```markdown
> **Поехали**

`toPublicUpstreamMessage` в `src/lib/bff/` + `*.spec.ts`; handler в Vitest не импортирую — integration/e2e при необходимости.
```

## Сценарий 3 — Чеклист нового API

**User:** Добавь POST login proxy.

**Agent:**

```markdown
> **Поехали**

Handler, shared utils map/log, unit на ветки map, клиент через `useApi` на `/api/auth/login`, секреты без `NEXT_PUBLIC_`.
```
