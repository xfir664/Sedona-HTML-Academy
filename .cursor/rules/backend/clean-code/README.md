# Clean Code — читаемость и DRY

## Зачем

Длина методов: **сначала ESLint проекта** (в т.ч. overrides по glob), иначе **50 строк**; одна ответственность на файл; shared — только при **2+ domain modules**; колокация helpers в `src/{module}/`; JSDoc и порядок импортов (Nest — в rule).

## Когда агент опирается на модуль

- Рефакторинг **длинных** methods/services, дублирование типов или helpers.
- Решение «куда положить helper» — модуль vs глобальный `src/utils/`.
- Rule **alwaysApply: true** — применять при любых существенных правках кода.

## Канон

[clean-code.mdc](./clean-code.mdc)

## Связанные модули

- [`clean-code-core`](../../frontend/clean-code-core/README.md) — общая политика длины функции (ESLint → иначе 50).
- [`lint-after-edits`](../lint-after-edits/README.md) — ESLint `max-lines-per-function`.
- [`nest-project`](../nest-project/README.md) — слои Nest и именование.
- [`create-module`](../../../skills/backend/create-module/SKILL.md) — `helpers/` внутри домена.
- [`code-review`](../code-review/README.md) — проверка качества при ревью.

## Справочник

Примеры диалогов: [examples.md](./examples.md).