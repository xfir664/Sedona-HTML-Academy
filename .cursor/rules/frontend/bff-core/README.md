# BFF / edge (rule)

## Зачем

Браузер → same-origin `/api/*` → BFF → upstream; секреты только на сервере; pure map покрывается unit-тестами.

## Когда

**alwaysApply:** true — любой прокси, Route Handler, Nitro `server/api`, клиентский API-слой.

## Канон

Схема и чеклист эндпоинта: [bff-core.mdc](./bff-core.mdc).

## Связанные модули

- [`bff-proxy`](../../../skills/frontend/bff-proxy/SKILL.md) — пошаговая реализация
- [`../public-api-errors/public-api-errors.mdc`](../public-api-errors/public-api-errors.mdc)
- [`testing-seams.md`](../testing-core/references/testing-seams.md)

## Справочник

Примеры: [examples.md](./examples.md)
