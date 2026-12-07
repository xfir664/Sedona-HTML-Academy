# Figma → hero assets (index-background)

## Цель

Экспорт фона главной из макета HTML_1_Sedona-copy (node `33515:800`, слой `index-background`) в `app/assets/imgs/hero/`.

## Сделано

- Узел `33515:800` (`index-background`): `index-background.jpg` (1200×485).
- Узел `33515:1213` (`Hero`): недостающие слои без `rawImages`:
  - `background.jpg` — `33515:799`, нижняя подложка 1200×282.
  - `welcome.svg` — `33515:805`, декоративная надпись «Добро пожаловать» / Sedona.
  - `divider.svg` — `33515:803` / `33515:804`, волна-разделитель.
- Тексты hero — разметка в макете, не растр (не экспортировались).

## Как проверить

- Файлы на диске: `app/assets/imgs/hero/`.
- `NuxtImg` / `useImage`: `src="/img/hero/index-background.jpg"` (копия в `public/img/hero/` — IPX не находит импорт из `app/assets`).
- Исходник также в `app/assets/imgs/hero/` (можно оставить как архив экспорта или удалить дубль).

## Осталось

- `MainHero.vue` сверстан по Hero `33515:1213` (photo + divider + welcome + intro); mobile/tablet — пропорции, desktop — пиксели Figma.
