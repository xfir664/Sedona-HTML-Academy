# BFF Nitro — server/api handlers

## Зачем

Nitro handlers в `server/api/`, private `runtimeConfig`, `createError`, маппинг upstream → публичный JSON, лог на сервере; не тестировать handler напрямую в Vitest.

## Когда агент опирается на модуль

- Файлы в **`server/**/*.{ts,js}`** — glob rule, **alwaysApply: false**.
- Новый прокси, auth API, catalog BFF; рефакторинг ошибок Nitro.

## Канон

[bff-nitro.mdc](./bff-nitro.mdc) · ошибки: [`nitro-errors.md`](../../../skills/frontend/nuxt-rules/references/nitro-errors.md) · util: [`bff-core.mdc`](../bff-core/bff-core.mdc), skill [`bff-proxy`](../../../skills/frontend/bff-proxy/SKILL.md).

## Связанные модули

- [`auth-bff`](../../../skills/frontend/auth-bff/SKILL.md) — `server/api/auth/*`.
- [`testing`](../nuxt-testing/README.md) — API tier вместо unit на handler.
- [`public-api-errors`](../public-api-errors/public-api-errors.mdc).

## Справочник

Примеры: [examples.md](./examples.md)
