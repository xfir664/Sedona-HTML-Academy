# Design tokens — Sedona (Figma)

Источник: файл [HTML_1_Sedona-copy](https://www.figma.com/design/VVl60vYNDcLN4JnUPjHsDm/) (local text/color styles).

Реализация в коде:

- Цвета и шкала типографики: [`app/assets/styles/_tokens.scss`](../app/assets/styles/_tokens.scss)
- Классы `.type-h1` … `.type-btn-text-lg` (миксин `type-base`): [`app/assets/styles/_typography.scss`](../app/assets/styles/_typography.scss)
- Шрифт PT Sans: `nuxt.config.ts` → `@nuxt/fonts`

## Цвета (семантика)

| Figma             | CSS variable            |
| ----------------- | ----------------------- |
| Texts/Texts/basic | `--ds-c-text`           |
| Texts/second      | `--ds-c-text-second`    |
| Texts/active      | `--ds-c-text-active`    |
| Buttons/basic     | `--ds-c-btn-basic`      |
| Buttons/second    | `--ds-c-btn-second`     |
| Buttons/select    | `--ds-c-btn-select`     |
| Icons/basic       | `--ds-c-icon-basic`     |
| Icons/second      | `--ds-c-icon-second`    |
| Icons/text        | `--ds-c-icon-text`      |
| Forms/elements-1  | `--ds-c-form-element-1` |
| Forms/elements-2  | `--ds-c-form-element-2` |
| Forms/inputs      | `--ds-c-input-text`     |

## Типографика

| Figma style          | Класс               | Token size / line-height |
| -------------------- | ------------------- | ------------------------ |
| Headings/Heading 1   | `.type-h1`          | 60 / 78                  |
| Headings/Heading 2   | `.type-h2`          | 30 / 36                  |
| Headings/Heading 3   | `.type-h3`          | 24 / 28                  |
| Headings/Heading 4   | `.type-h4`          | 20 / 24                  |
| Texts/Text basic     | `.type-text-basic`  | 22 / 26                  |
| Texts/Text blocks    | `.type-text-blocks` | 18 / 21                  |
| Texts/Text small     | `.type-text-small`  | 16 / 21                  |
| Buttons/Button small | `.type-btn-text-sm` | 16 / 20, bold, uppercase |
| Buttons/Button big   | `.type-btn-text-lg` | 20 / 36, bold, uppercase |

## Сетка (локально в компонентах)

Размеры макета не вынесены в `:root` — заданы в стилях потребителей (см. feedback про область видимости CSS):

| Значение                       | Где                                        |
| ------------------------------ | ------------------------------------------ |
| контент 1200px, padding-x 70px | `AppHeader.vue`, `pages/catalog/index.vue` |
| шапка 64px, логотип 140×70px   | `AppHeader.vue`                            |
