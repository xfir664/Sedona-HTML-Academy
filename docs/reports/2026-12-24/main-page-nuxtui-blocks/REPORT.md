# Main page Nuxt UI blocks (markup only)

## Goal

Семантическая разметка секций главной и футера на @nuxt/ui без кастомных `class` и `<style>`; форма подписки в `global/` для переиспользования.

## Done

- `MainMainAdvantages` — 5 причин в `UCard`
- `MainMainComfortPromo` — intro + 3 карточки
- `MainMainHotelSearch` — форма дат и гостей
- `GlobalSubscribeSection` + `GlobalNewsletterSubscribeForm` (оба в `app/components/global/<Name>/`)
- `LayoutAppFooter` — соцсети Academy, телефон, ссылка на htmlacademy.ru
- Подключение блоков в `app/pages/(index)/index.vue`

## Verify

- `pnpm run dev` → `/` — порядок: Hero → Advantages → Comfort → Hotel search → Subscribe; футер в layout
- Ссылки VK / Telegram / YouTube и логотип Academy открываются в новой вкладке

## Remaining

- Визуальное соответствие Figma (стили, сетка, изображения)
- Сверка текстов по node-id в Figma
