# Testing — политика тестов (Nest)

## Зачем

Зафиксировать пирамиду тестов (Vitest, unit + integration), что обязательно покрывать при изменениях API и инфраструктуры, и чего не добавлять «для галочки».

## Когда агент опирается на модуль

- Правки **pure helpers**, маппинга ошибок, `AllExceptionsFilter`, `ResponseInterceptor`, глобальных pipes.
- Изменение **публичного HTTP-контракта** (форма `{ data, statusCode, timestamp }`, тело ошибки).
- Пользователь просит тесты, или перед push нужен чек (`pnpm test`, `pnpm lint:check`, `pnpm build`).
- Rule **alwaysApply: true** — учитывать при планировании любой существенной задачи в NestJS-проекте.

## Канон

Полная политика в Cursor rule: [../testing.mdc](./testing.mdc). Развёрнутое руководство в проекте: `docs/testing.md`.

## Связанные модули

- [`public-api-errors`](../public-api-errors/README.md) — unit на `public-error` и форму ошибок.
- [`nest-project`](../nest-project/README.md) — ссылка на testing из конвенций проекта.
- [`code-review`](../code-review/README.md) — чеклист тестов при ревью.
- [`lint-after-edits`](../lint-after-edits/README.md) — перед push вместе с тестами.
- [`nest-rules`](../../../skills/backend/nest-rules/SKILL.md) — что тестировать при изменении слоёв.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
