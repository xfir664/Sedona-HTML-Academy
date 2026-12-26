# Header: токены иконок и бейдж избранного

**Дата:** 2026-12-26

## Цель

Перенести цвета иконок в `nuxt-ui.css` (как у кнопок), применить в шапке и сверстать счётчик избранного по Figma (зелёный круг, 10px).

## Сделано

- `@theme`: `--icon-color-base|primary|secondary`
- `AppHeader`: `text-(--icon-color-*)` на `SvgIcon`, бейдж с `rounded-full`, `bg-green-500`, `text-[10px]/leading-[10px]`, `aria-label` с числом
- Удалены `--ds-c-icon-*` из `_tokens.scss`

## Файлы

- `app/assets/styles/nuxt-ui.css`
- `app/assets/styles/_tokens.scss`
- `app/components/Layout/AppHeader/AppHeader.vue`

## Как проверить

1. `pnpm run dev` → шапка: чёрные иконки 20×20.
2. Сердце: зелёный бейдж «12» в правом верхнем углу иконки.
3. Tab + screen reader: «Избранное, 12».
