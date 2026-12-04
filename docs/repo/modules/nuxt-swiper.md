# `nuxt-swiper`

Обёртка [Swiper](https://swiperjs.com/) для Nuxt: слайдеры, галереи.

## Config

```ts
modules: ["nuxt-swiper"],
```

Компоненты и composables — auto-import (см. доку пакета `nuxt-swiper`).

## Пример (Swiper web components)

```vue
<script setup lang="ts">
const containerRef = ref(null);
const items = ref([{ id: 1, title: "A", image: "/img.jpg" }]);
const swiper = useSwiper(containerRef);
</script>

<template>
  <ClientOnly>
    <swiper-container ref="containerRef" :slides-per-view="1" pagination>
      <swiper-slide v-for="item in items" :key="item.id">
        <NuxtImg :src="item.image" :alt="item.title" />
      </swiper-slide>
    </swiper-container>
  </ClientOnly>
  <button type="button" @click="swiper.prev()">Назад</button>
  <button type="button" @click="swiper.next()">Вперёд</button>
</template>
```

Документация: [swiperjs.com/element](https://swiperjs.com/element).

## A11y

У слайдера должны быть подписи, фокус и клавиатура; не автоплей без `prefers-reduced-motion`.