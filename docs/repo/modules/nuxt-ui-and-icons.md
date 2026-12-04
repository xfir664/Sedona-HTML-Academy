# Иконки и шрифты (`@nuxt/icon`, svgo, sprite, `@nuxt/fonts`)

## `@nuxt/icon`

Иконки Iconify + локальные коллекции.

```vue
<template>
  <UIcon name="i-lucide-shopping-cart" class="size-5" />
  <Icon name="mdi:home" /> <!-- alias, см. доку -->
</template>
```

В проекте есть **pnpm patch** `@nuxt/icon@2.6.3` — см. [`patches/README.md`](../../../patches/README.md).

## `nuxt-svgo`

SVG из `app/assets/svg/` как компоненты:

```vue
<template>
  <IconLogo class="logo" />
</template>
```

`nuxt.config`: `svgo.autoImportPath: "~/assets/svg"`.

## `@nuxtjs/svg-sprite`

Иконки в `app/assets/icons/sprite/` → один спрайт. Config: `svgSprite.input: "~/assets/icons/sprite"`.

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