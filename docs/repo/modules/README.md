# Nuxt-модули в `output/client`

Список из [`nuxt.config.ts`](../../../nuxt.config.ts) и [`package.json`](../../../package.json). Версии — в lockfile.

## Обзор

| Модуль | Роль | Мини-гайд |
|--------|------|-----------|
| `@nuxt/ui` | UI-kit, формы, layout primitives | [nuxt-ui.md](./nuxt-ui.md) |
| `@nuxt/image` | `<NuxtImg>`, оптимизация, responsive | [nuxt-image.md](./nuxt-image.md) |
| `@nuxt/icon` | Иконки (Iconify + local) | [nuxt-ui-and-icons.md](./nuxt-ui-and-icons.md) |
| `nuxt-svgo` | SVG → Vue-компоненты | [nuxt-ui-and-icons.md](./nuxt-ui-and-icons.md) |
| `@nuxtjs/svg-sprite` | SVG sprite | [nuxt-ui-and-icons.md](./nuxt-ui-and-icons.md) |
| `@nuxt/fonts` | Веб-шрифты (bunny) | [nuxt-ui-and-icons.md](./nuxt-ui-and-icons.md) |
| `auto-skeleton-vue` | Скелетоны без ручной вёрстки | [auto-skeleton-vue.md](./auto-skeleton-vue.md) |
| `nuxt-swiper` | Карусели (Swiper) | [nuxt-swiper.md](./nuxt-swiper.md) |
| `@pinia/nuxt` + `@pinia-orm/nuxt` | Глобальное состояние / ORM | [pinia.md](./pinia.md) |
| `@nuxtjs/color-mode` | Тема light/dark | [../color-mode.md](../color-mode.md) |
| `magic-regexp/nuxt` | Типобезопасные regexp | [tooling.md](./tooling.md) |
| `@nuxtjs/device` | `useDevice()`, breakpoints UA | [tooling.md](./tooling.md) |
| `@nuxt/scripts` | Сторонние скрипты (analytics) | [tooling.md](./tooling.md) |
| `@nuxt/eslint` | ESLint в Nuxt | [tooling.md](./tooling.md) |
| `@nuxtjs/stylelint-module` | Stylelint в dev | [tooling.md](./tooling.md) |
| `@nuxt/hints` | Подсказки в dev | [tooling.md](./tooling.md) |
| `@nuxt/a11y` | A11y-проверки в dev | [tooling.md](./tooling.md) |
| `@nuxtjs/html-validator` | HTML-валидация в dev | [tooling.md](./tooling.md) |

Справочник по экосистеме: `output/nuxt-modules-catalog/MODULES.md`.

## Порядок в `modules: []`

`@nuxt/ui` обычно рано — подтягивает color-mode. Остальное — по доке модуля; при конфликтах смотреть порядок и `nuxt.config` overrides.