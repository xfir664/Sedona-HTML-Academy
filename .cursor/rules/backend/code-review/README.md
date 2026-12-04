# Code Review — критерии ревью (Nest)

## Зачем

Единый формат ревью изменений NestJS: архитектура, безопасность, ошибки, TypeScript, тесты — с указанием файла, строки и уровня замечания.

## Когда агент опирается на модуль

- Пользователь просит **code review**, **ревью PR/diff**, **проверь перед коммитом/мержем**.
- Явное включение роли «ревьюer»; rule **alwaysApply: false** — не подмешивать criteria в каждый ответ.
- Закрытие ответа: `## Чеклист` (метаданные хода), не секция Review criteria из rule.
- Sub-agent или режим ревью по запросу.

## Канон

[../code-review.mdc](./code-review.mdc)

## Связанные модули

- [`nest-project`](../nest-project/README.md) / [`nest-rules`](../../../skills/backend/nest-rules/SKILL.md) — архитектура Nest.
- [`clean-code`](../clean-code/README.md) — длина функций, DRY, Logger.
- [`public-api-errors`](../public-api-errors/README.md) — утечки в API.
- [`testing`](../testing/README.md) — что требовать от тестов.
- [`lint-after-edits`](../lint-after-edits/README.md) — ESLint перед merge.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
