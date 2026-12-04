# `@nuxt/image`

Оптимизация изображений: resize, WebP/AVIF, lazy load, `srcset`.

Документация: [image.nuxt.com](https://image.nuxt.com/)

## Config

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ["@nuxt/image"],
  image: {
    // domains: ["cdn.example.com"], // для внешних URL
  },
});
```

Внешние домены **обязательно** в `image.domains` (или `remotePatterns` по версии модуля).

## Примеры

```vue
<template>
  <!-- локальный / public -->
  <NuxtImg src="/img.jpg" width="400" height="300" alt="Описание" loading="lazy" />

  <!-- src из import -->
  <NuxtImg :src="cover" width="800" sizes="sm:100vw md:50vw" />
</template>

<script setup lang="ts">
import cover from "~/assets/imgs/img.jpg";
</script>
```

`NuxtPicture` — когда нужны `<picture>` и art direction.

## Правила

- Всегда meaningful `alt` ([a11y](../../../../../rules/frontend/html-semantics/html-semantics.mdc)).
- Крупные файлы — CDN + domains, не только `assets/imgs` в git.
- На Windows build может подтянуть `sharp` (сообщение в логе — норма).