# ESLint — TypeScript в `<script lang="ts">` для `.vue`

## Цель

Включить разбор TS-синтаксиса (аннотации типов) в SFC для ESLint/pre-commit, без выноса каждой переменной в отдельный `.ts`.

## Сделано

- В `eslint.config.mjs` — блок `project/vue-sfc-typescript`: `vue-eslint-parser` + вложенный `@typescript-eslint/parser` для `**/*.vue`.
- В `MainHotelCard.vue` — восстановлена аннотация `let demoLoadTimer: number | undefined`.
- Исключены `**/*.{scss,css,sass,less}` из ESLint (проверка стилей — `pnpm stylelint:check`); удалён блок `scss-css-file-length`, который гонял `max-lines` по SCSS через JS-парсер.
- Лимит **400 строк** для `app/**/*.{scss,css}` перенесён в `stylelint.config.mjs` (`stylelint-file-max-lines`, правило `plugin/file-max-lines`).
- Pre-commit (`lint-staged`): `stylelint --fix` для staged `*.vue` и `*.{scss,css}` после Prettier.

## Проверка

1. `pnpm exec eslint "app/**/*.{vue,ts}" eslint.config.mjs --max-warnings 0`
2. Коммит с husky: prettier + eslint на `.vue` без `Parsing error: Unexpected token :`.
3. `pnpm exec eslint --print-config app/components/Main/MainHotelCard/MainHotelCard.vue` → в `parserOptions` есть вложенный `typescript-eslint/parser`.
4. Staged `.scss`: `pnpm exec lint-staged` (или коммит) — вызывается `stylelint --fix`.

## Осталось

- При желании — добавить `typescript` в `devDependencies` для явного `nuxt typecheck` (сейчас только peer через Vue).
