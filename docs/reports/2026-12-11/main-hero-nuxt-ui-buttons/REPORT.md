# MainHero: кнопки Nuxt UI (Figma Amara)

## Цель

Добавить в hero блок с двумя CTA («подробнее», «в избранное») по макету карточки Amara, реализовать через `UButton` и палитру Nuxt UI.

## Сделано

- Палитры `basic` (#756157) и `accent` (#82B3D3) в `app/assets/styles/nuxt-ui.css`.
- Регистрация семантических цветов в `nuxt.config.ts` → `ui.theme.colors`.
- Ряд кнопок в `MainHero.vue` с общим `ui` для отступов/радиуса из Figma.

## Файлы

- `app/assets/styles/nuxt-ui.css`
- `nuxt.config.ts`
- `app/components/Main/MainHero/MainHero.vue`

## Проверка

1. `pnpm dev` — главная: под intro два равных CTA в ряд, gap 20px.
2. Цвета: коричневый «подробнее», голубой «в избранное», белый uppercase текст.

## Осталось

- При необходимости привязать «в избранное» к store/API.
