# Component Registry — kit без дубликатов

## Зачем

Таблица существующих `My*`, Layout/State `App*`: props, emits, варианты — перед новым UI проверить реестр и расширить, а не клонировать.

## Когда агент опирается на модуль

- Запрос «сделай select / badge / modal» — glob **`**/*.vue`**, **alwaysApply: false**.
- Code review на дубли kit-компонентов.

## Канон

[component-registry.mdc](./component-registry.mdc) · создание нового: [`create-component`](../../../skills/frontend/create-component/SKILL.md).

## Связанные модули

- [`vue-component`](../vue-component/README.md), [`scss-styling`](../scss-styling/README.md).
- [`create-component`](../../../skills/frontend/create-component/SKILL.md).

## Справочник

Примеры: [examples.md](./examples.md)
