# Общий конфиг @nuxt/image

## Цель

Вынести настройки растра в `config/image.shared.mjs` (как `svgo.shared.mjs`), согласовать quality/1x/2x с `_localScripts/optimize-images.js` без правки скрипта.

## Сделано

- `config/image.shared.mjs`: `quality: 80`, `densities: [1, 2]`, `format: ['webp']`, `screens` 320/768/1200.
- `nuxt.config.ts`: `image: nuxtImageConfig`.
- `docs/repo/modules/nuxt-image.md` — ссылка на общий конфиг.

## Как проверить

- `pnpm run dev`, hero: `NuxtImg` без явного `quality`/`format` всё ещё может переопределять локально; глобальные дефолты — для новых `<NuxtImg>`.
- `pnpm exec eslint nuxt.config.ts config/image.shared.mjs`.

## Осталось

- При CDN — добавить домены в `nuxtImageConfig.domains`.
- По желанию убрать дубли `quality`/`format` в `MainHero.vue`, опереться на глобальные дефолты.
