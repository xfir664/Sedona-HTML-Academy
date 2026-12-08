# Аудит установки `@nuxt/ui`

## Цель

Проверить, что Nuxt UI подключён по канону v4 и перечислить пробелы для Sedona.

## Результат

**Установка корректна:** модуль, Tailwind 4, CSS, `UApp`, `app.config`, production build проходят.

## Что проверено

- `package.json`: `@nuxt/ui`, `tailwindcss`
- `nuxt.config.ts`: `@nuxt/ui` в `modules`
- `main.scss`: `@use "tailwindcss"`, `@use "@nuxt/ui"`
- `app/app.vue`: `<UApp>`
- `pnpm run build` — exit 0

## Не обязательно для «установки», но полезно дальше

- Lucide в `UButton` (`i-lucide-*`): в bundle только `@iconify-json/mdi` — для офлайн/прода добавить `@iconify-json/lucide` при необходимости.
- `app.config`: слот `light: "white"` не используется компонентами; палитра `ui.colors` ≠ токены `--ds-c-*`.
- Hero: `UButton` без `to`, иконка leading — доработка вёрстки, не install.
- Док: обновлены `docs/repo/modules/nuxt-ui.md`, `app/assets/styles/README.md`.

## Как повторить

```bash
pnpm run build
pnpm run dev
# главная — кнопка «Подробнее» в MainHero
```
