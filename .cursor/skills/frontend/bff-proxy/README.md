# BFF-прокси (skill)

## Зачем

Пошаговый сценарий для нового same-origin `/api/*`: прокси на upstream без утечки URL и сырого тела ответа, с логом на сервере и публичным `message` для UI.

## Когда агент опирается на модуль

- Новый `server/api/*` (Nuxt) или `app/api/**/route.ts` (Next)
- Рефакторинг прямого `fetch(backendUrl)` с клиента на BFF
- Маппинг ошибок upstream и 422 с полями формы

## Канон

Полные шаги и антипаттерны: [SKILL.md](./SKILL.md).

## Связанные модули

- [`bff-core.mdc`](../../../rules/frontend/bff-core/bff-core.mdc) — общая схема BFF
- [`public-api-errors.mdc`](../../../rules/frontend/public-api-errors/public-api-errors.mdc) — что показывать пользователю
- [`forms-validation`](../forms-validation/SKILL.md) — POST с Zod и 422
- Stack: [`bff-nitro.mdc`](../../../rules/frontend/bff-nitro/bff-nitro.mdc), [`bff-routes.mdc`](../../../rules/frontend/bff-routes/bff-routes.mdc)

## Справочник

Примеры в чате: [examples.md](./examples.md)
