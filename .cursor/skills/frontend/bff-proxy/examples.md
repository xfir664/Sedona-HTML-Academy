# Примеры — bff-proxy

## Сценарий 1 — Новый GET-прокси (Next)

**User:** Добавь список заказов с Nest через BFF.

**Agent:**

```markdown
> **Поехали**

Добавил `src/app/api/orders/route.ts` — upstream через `process.env.API_URL`, маппинг в `src/lib/bff/toPublicUpstreamMessage.ts` + unit spec. Клиент: `useApi('/api/orders')`.
```

## Сценарий 2 — Ошибка upstream

**User:** При 502 пользователь видит HTML от Nest.

**Agent:**

```markdown
> **Поехали**

В handler после `!res.ok` — `logUpstreamProxyError` с полным body; в `NextResponse.json` только короткое RU `message` по `public-api-errors.mdc`.
```

## Сценарий 3 — Тест без импорта handler

**User:** Напиши unit на route.ts.

**Agent:**

```markdown
> **Поехали**

Логику map вынес в pure `mapOrdersResponse` — тест `mapOrdersResponse.spec.ts`. Handler не импортирую в Vitest; при необходимости — Playwright API tier.
```
