# Create Endpoint — новый роут в модуле

## Зачем

Единый порядок добавления HTTP-метода в уже существующий NestJS-модуль: DTO → сервис → контроллер → проверка конфликтов URL, без ручной сборки ответа и «толстого» контроллера.

## Когда агент опирается на модуль

- Нужен **новый метод или роут** в **существующем** контроллере (GET/POST/PATCH и т.д.).
- Расширение CRUD или фильтрация/query-параметры для текущего домена.
- **Не** подходит для создания целого модуля с нуля — см. [`create-module`](../create-module/SKILL.md).

## Канон

Полный чеклист и паттерны: [SKILL.md](./SKILL.md).

## Связанные модули

- [`nest-rules`](../nest-rules/SKILL.md) — тонкие контроллеры, ResponseInterceptor, исключения Nest.
- [`create-module`](../create-module/SKILL.md) — если модуля ещё нет.
- [`public-api-errors`](../../../rules/backend/public-api-errors/README.md) — прокси и upstream без утечки техдеталей.
- [`nest-project`](../../../rules/backend/nest-project/README.md) — DTO, декораторы, именование.
- [`clean-code`](../../../rules/backend/clean-code/README.md) — лимиты длины методов сервиса.
- [`lint-after-edits`](../../../rules/backend/lint-after-edits/README.md) — после правок в `src/**/*.ts`.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
