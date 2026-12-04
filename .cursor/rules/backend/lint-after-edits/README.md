# Lint After Edits — ESLint после правок

## Зачем

Не считать задачу готовой без CLI-линта: IDE-диагностика не ловит `max-lines` / `max-lines-per-function`; обязателен `pnpm lint:check` из корня после изменений runtime-кода.

## Когда агент опирается на модуль

- Новые или изменённые **`src/**/*.ts`**, `scripts/**`, `db/**`, `tests/**`.
- Рефакторинг, DTO, services, controllers, migrations, tests.
- Rule **alwaysApply: true** — перед завершением существенной задачи.
- **Пропуск:** только `.md`, `.env.example`, конфиги без runtime-кода.

## Канон

[../lint-after-edits.mdc](./lint-after-edits.mdc)

## Связанные модули

- [`clean-code`](../clean-code/README.md) — правила, которые часто ловит ESLint (длина функций).
- [`testing`](../testing/README.md) — `pnpm test` и `pnpm build` перед push.
- [`package-managers`](../package-managers/README.md) — `pnpm lint:check` / `pnpm lint:fix`.
- [`code-review`](../code-review/README.md) — качество перед коммитом.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
