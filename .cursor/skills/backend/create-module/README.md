# Create Module — новый доменный модуль

## Зачем

Пошаговое создание NestJS-модуля с предсказуемой структурой (module, controller, service, DTO, entity) и регистрацией в `app.module.ts`, с колокацией приватных helpers внутри домена.

## Когда агент опирается на модуль

- Нужен **новый ресурс или доменная область** с полным каркасом файлов.
- Пользователь просит «создай модуль X», «новый REST для Y», «добавь домен Z в API».
- **Не** для одного дополнительного роута в уже существующем модуле — см. [`create-endpoint`](../create-endpoint/SKILL.md).

## Канон

Структура каталогов, шаблоны классов и чеклист: [SKILL.md](./SKILL.md).

## Связанные модули

- [`nest-rules`](../nest-rules/SKILL.md) — архитектура, DI, ConfigService, формат ответов.
- [`create-endpoint`](../create-endpoint/SKILL.md) — дальнейшее расширение API модуля.
- [`nest-project`](../../../rules/backend/nest-project/README.md) — соглашения по именованию и слоям.
- [`clean-code`](../../../rules/backend/clean-code/README.md) — куда класть helpers (модуль vs `src/utils/`).
- [`testing`](../../../rules/backend/testing/README.md) — integration при новом HTTP-контракте.
- [`lint-after-edits`](../../../rules/backend/lint-after-edits/README.md) — `pnpm lint:check` после генерации кода.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
