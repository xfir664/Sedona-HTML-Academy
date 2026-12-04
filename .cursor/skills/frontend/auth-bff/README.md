# Auth + BFF — вход через Nitro

## Зачем

Login/logout через same-origin `/api/auth/*`, Pinia `useAuthStore`, named middleware `auth`, 401/422 на форме без Sanctum и без прямого fetch на backend URL с клиента.

## Когда агент опирается на модуль

- Страница входа/выхода, редиректы гостя и пользователя.
- `server/api/auth/*.post.ts` — прокси на Nest/mock.
- Ошибки формы: `getPublicClientErrorMessage`, поля 422 по api-error-contract.

## Канон

[SKILL.md](./SKILL.md) · поток: [references/flow.md](./references/flow.md).

## Связанные модули

- [`bff-nitro`](../../../rules/frontend/bff-nitro/README.md), util [`bff-proxy`](../../../skills/frontend/bff-proxy/SKILL.md), [`public-api-errors`](../../../rules/frontend/public-api-errors/public-api-errors.mdc).
- [`create-page`](../create-page/SKILL.md) — login и protected routes.
- [`nuxt-rules`](../nuxt-rules/SKILL.md) — Pinia Setup Store.

## Справочник

Примеры: [examples.md](./examples.md)
