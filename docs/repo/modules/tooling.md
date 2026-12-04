# Dev, качество, утилиты

## `magic-regexp/nuxt`

Типобезопасные регулярки:

```ts
import { createRegExp, exactly } from "magic-regexp";

const isSku = createRegExp(exactly("SKU-").and(digit.times.between(4, 12)));
```

Документация: [magic-regexp](https://github.com/unjs/magic-regexp).

## `@nuxtjs/device`

```vue
<script setup lang="ts">
const { isMobile, isTablet } = useDevice();
</script>
```

Для логики предпочитать CSS/`$breakpoint-*`; device — когда нужна ветка в JS (редко).

## `@nuxt/scripts`

Управляемая загрузка сторонних скриптов (аналитика, виджеты) без ручного `<script>` в `index.html`. См. [scripts.nuxt.com](https://scripts.nuxt.com/).

## `@nuxt/eslint`

ESLint через Nuxt; конфиг: `eslint.config.mjs` + `pnpm lint:check`.

## `@nuxtjs/stylelint-module`

Stylelint для `app/**/*.{vue,scss,css}`; `lintOnStart: false` в config — запуск через `pnpm stylelint:check`.

## `@nuxt/hints`, `@nuxt/a11y`, `@nuxtjs/html-validator`

Подсказки и проверки в **dev** (производительность, a11y, валидный HTML). Не заменяют ручной review и Playwright smoke.

## Devtools

`devtools: { enabled: true }` — Nuxt DevTools в development.