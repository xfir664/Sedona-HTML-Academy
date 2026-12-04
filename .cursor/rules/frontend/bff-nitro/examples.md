# Примеры — bff-nitro

## Сценарий 1 — Catalog proxy

**User:** Клиент ходит на Nest `/catalog` напрямую.

**Agent:**

```markdown
> **Поехали**

`server/api/catalog.get.ts` проксирует Nest; ошибки через `toPublicUpstreamMessage`, лог — `logUpstreamProxyError`. URL upstream — private `runtimeConfig`, не `public`.
```

## Сценарий 2 — 502 в UI

**User:** Пользователь видит HTML upstream.

**Agent:** В handler после `!res.ok` — полный body в log; в `createError`/JSON только короткое RU `message` по public-api-errors.

## Сценарий 3 — Unit на .get.ts

**User:** Vitest импортирует handler.

**Agent:** Выношу pure map в `server/utils/` + unit; handler — Playwright API integration при необходимости.
