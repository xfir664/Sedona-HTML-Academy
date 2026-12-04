# Публичные ошибки API (rule)

## Зачем

Пользователь видит короткое русскоязычное сообщение; upstream URL, стек и сырой body — только в серверном логе.

## Когда

**alwaysApply:** true — любой BFF, Route Handler, Nitro API и клиентский `catch` после `fetch` / `$fetch`.

## Канон

Паттерн server/client: [public-api-errors.mdc](./public-api-errors.mdc).

## Связанные модули

- [`references/api-error-contract.md`](./references/api-error-contract.md)
- [`bff-core.mdc`](../bff-core/bff-core.mdc)
- [`forms-validation`](../../../skills/frontend/forms-validation/SKILL.md) — 422 `errors`

## Справочник

Примеры: [examples.md](./examples.md)
