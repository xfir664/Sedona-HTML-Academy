# ds-palette.css + trim Nuxt UI @theme colors

**Дата:** 2026-12-26

## Цель

Вынести `--ds-c-*` примитивы из `nuxt-ui.css`; убрать неиспользуемые ступени `--color-basic-*` / `--color-accent-*`.

## Сделано

- `app/assets/styles/ds-palette.css` — палитра `:root`
- `nuxt-ui.css` — `@import "./ds-palette.css"`; в `@theme` только basic/accent/green 4–6, white, neutral-200
- README styles + `nuxt-ui-token-priority.md`

## Как проверить

Dev: кнопки primary/secondary/base, badge `bg-green-500`, focus ring. При missing shade в variant Nuxt UI — добавить ступень в `@theme`.
