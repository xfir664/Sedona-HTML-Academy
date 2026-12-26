# UButton primary / secondary — токены Nuxt UI

## Цель

Фон и цвет текста для `color="primary"` и `color="secondary"` (`variant="solid"`) через палитры `@theme` и `app.config` Nuxt UI, без дублирования в `_tokens.scss`.

## Сделано

- `app/assets/styles/nuxt-ui.css` — палитры `basic` / `accent` / `green`, переменные `--btn-primary-*` и `--btn-secondary-*` (фон и текст по состояниям).
- `app/app.config.ts` — `ui.colors` (primary → accent, secondary → green, base → basic), `compoundVariants` для primary, secondary, base.
- `_tokens.scss` — удалены primary/secondary btn-токены; `base` (header) оставлен.

## Как проверить

1. `pnpm run dev`
2. Страница с `TestComp`: кнопки `color="primary"` и `color="secondary"`.
3. Hover / focus-visible / active (зажать клик) / disabled — фон и текст по макету (active text 30% white).

## Осталось

- При необходимости ослабить `disabled:opacity-75` слота кнопки Nuxt UI через `ui.button.slots.base`.
