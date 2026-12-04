# SCSS Styling — токены и варианты

## Зачем

CSS Custom Properties из `_tokens.scss`, брейкпоинты в `var.scss`, миксин `responsive`, `_config.scss` + `@each` для вариантов UI; без хардкода цветов и отступов.

## Когда агент опирается на модуль

- Правки **`**/*.scss`** — glob rule, **alwaysApply: false**.
- Новые варианты кнопок/инпутов, адаптив, тёмная тема в компоненте.

## Канон

[scss-styling.mdc](./scss-styling.mdc) · детали: [`references/styles.md`](../../../skills/frontend/nuxt-rules/references/styles.md).

## Связанные модули

- Util [`design-system`](../../../skills/frontend/design-system/SKILL.md).
- [`vue-component`](../vue-component/README.md) — `<style scoped>`.
- [`create-component`](../../../skills/frontend/create-component/SKILL.md) — `_name.config.scss`.

## Справочник

Примеры: [examples.md](./examples.md)
