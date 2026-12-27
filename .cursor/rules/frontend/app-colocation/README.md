# App colocation — структура блоков и scripts

## Зачем

Единая схема `_constants`, `_interface`, `_funcs` для `app/components/**` и чистых функций в `app/scripts/**`, без расхождения со skills (`fields.ts`) и живым кодом (`AppHeader`).

## Когда подключается

Globs: `app/components/**`, `app/scripts/**` — при работе с блоками, константами, типами и pure-функциями в storefront.

## Канон

[app-colocation.mdc](./app-colocation.mdc) · полные таблицы: [`docs/app/components-structure.md`](../../../docs/app/components-structure.md).

## Связанные модули

- [`nuxt-clean-code`](../nuxt-clean-code/README.md) — порог 2+ для `app/utils`, composables.
- [`vue-component`](../vue-component/README.md) — BEM, SFC, один файл vs папка.
- Skill [`create-component`](../../../skills/frontend/create-component/SKILL.md) — UI `My*`; для блоков — docs/app + это правило.
