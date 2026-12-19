# MainHotelCard — карточка Amara (Nuxt UI)

## Цель

Собрать карточку отеля из Figma (node `33608:1901`) на `UCard` + `UButton` + `UBadge`, фото через `NuxtImg`, звёзды через `nuxt-svgo`; убрать тестовые палитры из темы.

## Сделано

- `MainMainHotelCard` — полная карточка на главной под hero.
- Ассеты: `public/img/catalog/amara-resort-spa.png`, `app/assets/icons/star.svg`.
- `app.config`: `primary` → `basic`, `secondary` → `accent`.
- `nuxt-ui.css`: только палитры `basic` / `accent`.
- Общий `ui` кнопок — `app/utils/sedonaHotelOfferButtonUi.ts`.

## Проверка

1. `pnpm dev` → главная: карточка 300px, кнопки, 4 звезды, бейдж рейтинга.
2. `pnpm run build`.

## Осталось

- Данные карточки из API/Pinia при появлении каталога.
