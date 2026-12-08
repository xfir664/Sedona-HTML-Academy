# Переключатель темы в шапке (Nuxt UI + color-mode)

## Цель

Две кнопки light/dark в `AppHeader` на компонентах Nuxt UI; тёмная палитра для кастомной вёрстки через `--ds-*` и класс `.dark`, **без** подключения `_dark.scss`.

## Сделано

- `app/assets/styles/_tokens-color-mode.scss` — семантические переопределения в `.dark`.
- `main.scss` — импорт `_tokens-color-mode` вместо `_dark`.
- `nuxt.config.ts` — упрощён `colorMode` (класс `.dark` по умолчанию).
- Удалён `app/plugins/sedona-light-theme.client.ts`.
- `AppHeader.vue` — `UButton` (mdi sun/moon) + `useColorMode()`.

## Как проверить

1. `pnpm run dev` → главная.
2. В шапке: «Светлая тема» / «Тёмная тема».
3. В DevTools: `<html class="dark">`, фон `body` ≈ `#222`.

## Осталось

При желании — подстроить логотип/hero SVG под тёмный фон; синхронизировать палитру `app.config` `ui.colors` с Sedona.
