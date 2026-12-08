# `@nuxt/image`

Оптимизация изображений: resize, WebP/AVIF, lazy load, `srcset`.

Документация: [image.nuxt.com](https://image.nuxt.com/)

## Config

Единый источник настроек: [`config/image.shared.mjs`](../../../config/image.shared.mjs) → `image: nuxtImageConfig` в `nuxt.config.ts`.

- `quality: 80`, `densities: [1, 2]`, `format: ['webp']` — в духе `_localScripts/optimize-images.js` (скрипт по-прежнему отдельно).
- `screens` — `320 / 768 / 1200`, как `$breakpoint-*` в `app/assets/styles/var.scss`.

Внешние домены **обязательно** в `image.domains` (добавить в `nuxtImageConfig` при CDN).

## Примеры

```vue
<template>
	<!-- локальный / public -->
	<NuxtImg
		src="/img.jpg"
		width="400"
		height="300"
		alt="Описание"
		loading="lazy"
	/>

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
