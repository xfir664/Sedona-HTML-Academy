# Nest Rules — архитектура NestJS

## Зачем

Ядро соглашений для NestJS 10+: модульная структура, DI, DTO/валидация, глобальные interceptor/filter, ConfigService вместо `process.env`, запреты по слоям.

## Когда агент опирается на модуль

- Редактирование **`.ts`** в Nest-проекте: controllers, services, DTO, modules.
- Работа с декораторами Nest, проектирование HTTP API.
- В рабочей директории есть `nest-cli.json` или `@nestjs/core` в зависимостях.
- Любая нетривиальная правка бэкенда, когда нужно свериться с «как принято в шаблоне».

## Канон

Полный текст и ссылки на references: [SKILL.md](./SKILL.md).

## Связанные модули

- [`create-module`](../create-module/SKILL.md) — генерация нового домена.
- [`create-endpoint`](../create-endpoint/SKILL.md) — точечное расширение API.
- [`nest-project`](../../../rules/backend/nest-project/README.md) — дублирующий слой Cursor rules (alwaysApply).
- [`public-api-errors`](../../../rules/backend/public-api-errors/README.md) — публичные сообщения об ошибках.
- [`clean-code`](../../../rules/backend/clean-code/README.md) — длина функций и DRY.
- [`testing`](../../../rules/backend/testing/README.md) — Vitest и integration.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
