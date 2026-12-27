# `@nuxt/image`

Оптимизация изображений: resize, WebP/AVIF, lazy load, `srcset`.

Документация: [image.nuxt.com](https://image.nuxt.com/)

## Config

Единый источник настроек: [`config/image.shared.mjs`](../../../config/image.shared.mjs) → `image: nuxtImageConfig` в `nuxt.config.ts`.

- `quality: 80`, `densities: [1, 2]`, `format: ['webp']` — в духе `_localScripts/optimize-images.js` (скрипт по-прежнему отдельно).
- `screens` — `320 / 768 / 1200`, как `$breakpoint-*` в `app/assets/styles/var.scss`.

Внешние домены **обязательно** в `image.domains` (добавить в `nuxtImageConfig` при CDN).

В Sedona задано `dir: 'assets/imgs'` — IPX читает растр из `app/assets/imgs/`, не только из `public/`.

### IPX и `app/assets` (важно)

**`@nuxt/image` не принимает «как есть» путь import из `app/assets`.**  
`import cover from "~/assets/imgs/cover.jpg"` в билде даёт URL `/_nuxt/assets/imgs/cover.jpg`. Если передать его в `useImage(cover)` или `<NuxtImg :src="cover" />`, IPX запросит `/_ipx/.../_nuxt/assets/...` и вернёт **`IPX_FILE_NOT_FOUND`**.

Рабочие варианты:

1. **Логический путь при `image.dir`** — файл лежит в `app/assets/imgs/`, в API передаём путь от корня этого каталога:

   ```ts
   const img = useImage();
   img("/hero/index-background.jpg", { format: "webp", quality: 80 });
   ```

2. **Файл в `public/`** — `src="/img/hero/photo.jpg"` (без import).

3. **Без IPX** — import + обычный `<img :src="cover">`.

Разделение с `nuxt-svgo` (public не для `?component`): [assets.md](../../app/assets.md#nuxtimage-ipx-и-nuxt-svgo-разные-папки).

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

	<!-- IPX: путь относительно image.dir (app/assets/imgs в Sedona) -->
	<NuxtImg
		src="/hero/index-background.jpg"
		width="800"
		sizes="sm:100vw md:50vw"
		alt="Описание"
	/>
</template>
```

`NuxtPicture` — когда нужны `<picture>` и art direction.

## Правила

- Всегда meaningful `alt` ([a11y](../../../../../rules/frontend/html-semantics/html-semantics.mdc)).
- Крупные файлы — CDN + domains, не только `assets/imgs` в git.
- На Windows build может подтянуть `sharp` (сообщение в логе — норма).
