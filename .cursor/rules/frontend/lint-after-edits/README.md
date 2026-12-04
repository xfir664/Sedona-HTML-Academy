# Lint после правок (rule)

## Зачем

IDE `ReadLints` не ловит `max-lines-per-function` — обязателен `pnpm lint:check` из корня после runtime-правок.

## Когда

**alwaysApply:** true — после изменений в `app/**`, `server/**`, `src/**`, middleware, BFF, tests TS.

Пропуск: только `.md`, чистый `.scss` без TS, `.env.example`.

## Канон

Порядок и отчёт в чате: [lint-after-edits.mdc](./lint-after-edits.mdc).

## Связанные модули

- [`package-managers.mdc`](../package-managers/package-managers.mdc) — `pnpm lint:check`
- Stack `testing.mdc` — тесты после lint

## Справочник

Примеры: [examples.md](./examples.md)
