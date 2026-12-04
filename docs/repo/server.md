# `server/` (Nitro)

Same-origin BFF и серверная логика Nuxt. Краткий README в коде: [`server/README.md`](../../server/README.md).

Nest **не обязателен** — Nitro проксирует любой upstream ([stack-independence](../../../../rules/clean-code/references/stack-independence.md)).

## Структура

```text
server/
├── api/           # HTTP: health.get.ts → GET /api/health
├── middleware/    # nitro middleware (логирование, auth edge — по необходимости)
├── plugins/       # nitro plugins
├── scripts/       # pure functions для маппинга BFF (как app/scripts/)
├── utils/         # общие хелперы Nitro (если вынесете из scripts)
├── logs/          # опционально файловые логи
└── composables/   # server-only composables (редко)
```

Pure functions и colocation — те же правила, что [`app/scripts`](../app/scripts-structure.md): [`server/scripts/README.md`](../../server/scripts/README.md).

## BFF-поток

```text
Браузер  →  /api/*  →  server/api/*.ts  →  fetch(upstream)
         ←  короткий JSON  (полный ответ upstream — только в лог)
```

- Клиент: `useFetch('/api/…')`, `useApi` / `useApiFetch` — **относительный** origin, не URL бэкенда в браузере.
- Секреты и upstream URL: `runtimeConfig` **private** (`useRuntimeConfig()` на сервере), не `runtimeConfig.public` / не `NUXT_PUBLIC_*`.

## Пример handler (скелет)

```ts
// server/api/example.get.ts
export default defineEventHandler(async () => {
  const config = useRuntimeConfig();
  const res = await fetch(`${config.fastApiUrl}/v1/example`);

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    console.error("[example]", res.status, body);
    throw createError({
      statusCode: res.status,
      message: "Не удалось загрузить данные",
    });
  }

  const data = await res.json();
  return mapExampleToPublic(data); // pure function из server/scripts/
});
```

Маппинг upstream → публичный JSON — **pure function** + unit-тест; handler в Vitest не импортировать для текста ошибок ([testing-core](../../../../rules/frontend/testing-core/testing-core.mdc)).

## Ошибки

- В ответе пользователю — короткое сообщение, без URL upstream, стеков, сырых тел ERP/API.
- Полное — `console.error` / logger на сервере.
- **422:** нормализовать `errors` для форм (`Record<string, string[]>`).

Канон: [`bff-nitro.mdc`](../../../../rules/frontend/bff-nitro/bff-nitro.mdc), [`bff-core.mdc`](../../../../rules/frontend/bff-core/bff-core.mdc), [`public-api-errors.mdc`](../../../../rules/frontend/public-api-errors/public-api-errors.mdc).

## `nitro.routeRules`

Заголовки безопасности, кеш только для **идемпотентных GET** без персональных данных:

```ts
nitro: {
  routeRules: {
    "/api/catalog/**": { swr: 300 },
    "/api/auth/**": { cache: false },
  },
},
```

Не кешировать auth, мутации, ответы с Set-Cookie.

## Тесты

- Unit — на pure functions в `server/scripts/`.
- Полный HTTP — Playwright `request` / API integration ([`nuxt-testing`](../../../../rules/frontend/nuxt-testing/nuxt-testing.mdc)).

## См. также

- [canon-rules.md](./canon-rules.md) — правила BFF и Nitro
- [modules/README.md](./modules/README.md) — модули, не относящиеся к Nitro
- Skill: `skills/frontend/bff-proxy/SKILL.md`