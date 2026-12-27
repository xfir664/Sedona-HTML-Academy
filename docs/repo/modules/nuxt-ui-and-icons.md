# Иконки и шрифты (`@nuxt/icon`, svgo, sprite, `@nuxt/fonts`)

## `@nuxt/icon`

Иконки Iconify + локальные коллекции.

```vue
<template>
	<UIcon name="i-lucide-shopping-cart" class="size-5" />
	<Icon name="mdi:home" />
	<!-- alias, см. доку -->
</template>
```

В проекте есть **pnpm patch** `@nuxt/icon@2.6.3` — см. [`patches/README.md`](../../../patches/README.md).

## `nuxt-svgo`

SVG из `app/assets/icons/` как компоненты:

```vue
<template>
	<IconLogo class="logo" />
</template>
```

`nuxt.config`: `svgo.autoImportPath: "~/assets/icons"`.

**`public/` плагин не обрабатывает.** Query `?component` / `?url_encode` работает только при import с диска под `app/assets/` (например `~/assets/imgs/logo.svg?component`). Импорт вида `"/imgs/logo.svg?component"` из `public/` не превращается в Vue-компонент. Подробнее: [assets.md § IPX и svgo](../../app/assets.md#nuxtimage-ipx-и-nuxt-svgo-разные-папки).

## `@nuxtjs/svg-sprite`

Иконки в `app/assets/sprite/svg/` → спрайт в `gen/`. Config: `svgSprite.input: "~/assets/sprite/svg"`.

Выбор: **Icon** для UI и каталога Iconify; **svgo** для кастомных SVG-марок; **sprite** для плотных наборов иконок.

Подробнее пути: [assets.md](../../app/assets.md).

## `@nuxt/fonts`

```ts
fonts: {
  processCSSVariables: true,
  provider: "bunny",
},
```

Подгружает шрифты через Bunny CDN. Параллельно в проекте может быть `fonts.scss` + `public/fonts/` (Anime Ace) — **два источника**; при переходе на `@nuxt/fonts` упростите SCSS `@font-face`.
