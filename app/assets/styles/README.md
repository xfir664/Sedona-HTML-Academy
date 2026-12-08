# `app/assets/styles/`

Глобальные SCSS (перенесено из `output/nuxt-template`). Канон: rules `scss-styling.mdc` в `.new-ai-rules`.

## Точка входа

`main.scss` → в [`nuxt.config.ts`](../../../nuxt.config.ts) в массиве `css`.

Порядок `@use` в `main.scss` **не менять** без причины:

токены → dark → var → mixins → fonts → **`tailwindcss` + `@nuxt/ui`** → global → common → typography → animations.

Блок Nuxt UI нужен для `@nuxt/ui`; `global.scss` идёт **после**, чтобы `body` оставался на токенах Sedona (`--ds-c-*`).

## Файлы

| Файл / папка                   | Назначение                                                     |
| ------------------------------ | -------------------------------------------------------------- |
| `_tokens.scss`                 | CSS custom properties (`:root`), палитра Sedona из Figma       |
| `docs/design-tokens-sedona.md` | Таблица соответствия Figma ↔ CSS                               |
| `_dark.scss`                   | `[data-theme="dark"]` + `prefers-color-scheme`                 |
| `var.scss`                     | SCSS-брейкпоинты для `@media`                                  |
| `mixins/`                      | `font`, `interactive`, `responsive`, `typography`              |
| `fonts.scss`                   | `@font-face`; файлы в [`public/fonts`](../../../public/fonts/) |
| `global.scss`                  | reset, `body`                                                  |
| `common.scss`                  | utility-классы (`.flex`, `.visually-hidden`, …)                |
| `_typography.scss`             | `.title--*`, `.text--*`, `.subtitle--*`                        |
| `_animations.scss`             | keyframes + `.animate-*`                                       |

## В компоненте

```scss
@use "@/assets/styles/var.scss" as *;
@use "@/assets/styles/mixins" as *;
```

Стили компонента — `<style scoped lang="scss">` + соседний `_config.scss` (варианты через map), не импорт в `main.scss`.

## Тема

Тёмная схема — переопределение **CSS-переменных** в `_dark.scss` (`[data-theme="dark"]`, запасной `@media (prefers-color-scheme)`). Это **не** SCSS-переменные для цвета; брейкпоинты — только в `var.scss`.

Переключатель темы в проекте **намеренно не зафиксирован**: либо токены + `data-theme` / свой composable, либо `@nuxtjs/color-mode` (+ Nuxt UI). Сравнение вариантов: [**docs/repo/theme-strategy.md**](../../../docs/repo/theme-strategy.md).

`@nuxt/ui` использует свою палитру и color-mode; кастомная вёрстка на `var(--ds-c-*)` может визуально отличаться, пока не выберете одну стратегию.

## Шрифты

Демо: **Anime Ace** в `public/fonts/AnimeAce/`. Модуль `@nuxt/fonts` (bunny) — отдельный путь; при переходе на него упростите или отключите `fonts.scss`.
