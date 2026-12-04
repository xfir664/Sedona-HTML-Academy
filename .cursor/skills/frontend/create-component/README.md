# Create Component — новый UI/Layout/State

## Зачем

Пошаговое создание компонента: папка `UI/MyName/`, `_name.config.scss` с map вариантов, typed props, scoped SCSS; для overlay — обёртка над `AppModal`, не новый primitive.

## Когда агент опирается на модуль

- Новый элемент kit: кнопка, badge, поле, карточка.
- Расширение вариантов существующего `My*` (после проверки [`component-registry`](../../../rules/frontend/component-registry/README.md)).
- Layout/State `App*` — single-file, пока нет соседних файлов только для компонента.

## Канон

[SKILL.md](./SKILL.md) · детали SFC: [`nuxt-rules/references/components.md`](../nuxt-rules/references/components.md).

## Связанные модули

- [`vue-component`](../../../rules/frontend/vue-component/README.md), [`scss-styling`](../../../rules/frontend/scss-styling/README.md).
- [`component-registry`](../../../rules/frontend/component-registry/README.md) — не дублировать kit.
- [`nuxt-rules`](../nuxt-rules/SKILL.md) — префиксы My/App, лимиты строк.
- Util: [`design-system`](../../../skills/frontend/design-system/SKILL.md), [`ui-ux-design`](../../../skills/frontend/ui-ux-design/SKILL.md).
- HTML: [`html-semantics`](../../../skills/frontend/html-semantics/README.md) — теги в `<template>`.

## Справочник

Примеры: [examples.md](./examples.md)
