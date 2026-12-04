# `auto-skeleton-vue`

Скелетон **по реальной вёрстке** дочернего компонента: при `loading=false` снимается геометрия DOM, при `loading=true` показывается shimmer без ручных `<Skeleton>` внутри карточки.

Документация: [AutoSkeleton Nuxt guide](https://oleksiizlotnik.github.io/AutoSkeleton/guide/nuxt)

## Config

```ts
// nuxt.config.ts
modules: ["auto-skeleton-vue", /* … */],
```

Компонент `AutoSkeleton` auto-import.

## Пример

```vue
<template>
  <AutoSkeleton :loading="pending">
    <ProductCard v-if="product" :product="product" />
  </AutoSkeleton>
</template>

<script setup lang="ts">
const { data: product, pending } = await useFetch("/api/product/1");
</script>
```

Первый показ без кэша — generic fallback; опция `persist` (localStorage) уменьшает мигание на повторных визитах (см. README пакета).

## Когда использовать

- Списки каталога, карточки с непредсказуемой высотой после данных.
- Не заменяет осмысленный `aria-busy` / текст для скринридеров — см. a11y.

## Альтернатива

Ручные скелетоны UI (`USkeleton` в Nuxt UI) — когда layout фиксированный и проще нарисовать один раз.