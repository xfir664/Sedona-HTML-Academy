# Nest Project — конвенции шаблона

## Зачем

Cursor rule с базовой архитектурой NestJS: модули по доменам, тонкие controllers, services, DTO, ConfigService, автоматические response/error через глобальные компоненты.

## Когда агент опирается на модуль

- Любая работа в **NestJS-проекте** над `src/**/*.ts` (alwaysApply).
- Вопросы «как у нас принято именовать / структурировать / отвечать из API».
- Дополняет skill [`nest-rules`](../../../skills/backend/nest-rules/SKILL.md) в контексте Cursor rules деплоя.

## Канон

[../nest-project.mdc](./nest-project.mdc)

## Связанные модули

- [`nest-rules`](../../../skills/backend/nest-rules/SKILL.md) — расширенное ядро и references.
- [`clean-code`](../clean-code/README.md) — лимиты функций и DRY.
- [`testing`](../testing/README.md) — Vitest и integration.
- [`public-api-errors`](../public-api-errors/README.md) — политика ошибок.
- [`create-module`](../../../skills/backend/create-module/SKILL.md) / [`create-endpoint`](../../../skills/backend/create-endpoint/SKILL.md) — практические сценарии.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
