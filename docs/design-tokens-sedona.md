# Design tokens — Sedona (Figma)

Источник: файл [HTML_1_Sedona-copy](https://www.figma.com/design/VVl60vYNDcLN4JnUPjHsDm/) (local text/color styles).

Реализация в коде:

- Цвета и шкала типографики: [`app/assets/styles/_tokens.scss`](../app/assets/styles/_tokens.scss)
- Классы `.sedona-h1` … `.sedona-btn-text-lg`: [`app/assets/styles/_typography.scss`](../app/assets/styles/_typography.scss)
- Шрифт PT Sans: `nuxt.config.ts` → `@nuxt/fonts`

## Цвета (семантика)

| Figma | CSS variable |
|-------|----------------|
| Texts/Texts/basic | `--c-text` |
| Texts/second | `--c-text-second` |
| Texts/active | `--c-text-active` |
| Buttons/basic | `--c-btn-basic` |
| Buttons/second | `--c-btn-second` |
| Buttons/select | `--c-btn-select` |
| Icons/basic | `--c-icon-basic` |
| Icons/second | `--c-icon-second` |
| Icons/text | `--c-icon-text` |
| Forms/elements-1 | `--c-form-element-1` |
| Forms/elements-2 | `--c-form-element-2` |
| Forms/inputs | `--c-input-text` |

## Типографика

| Figma style | Класс | Token size / line-height |
|-------------|-------|---------------------------|
| Headings/Heading 1 | `.sedona-h1` | 60 / 78 |
| Headings/Heading 2 | `.sedona-h2` | 30 / 36 |
| Headings/Heading 3 | `.sedona-h3` | 24 / 28 |
| Headings/Heading 4 | `.sedona-h4` | 20 / 24 |
| Texts/Text basic | `.sedona-text-basic` | 22 / 26 |
| Texts/Text blocks | `.sedona-text-blocks` | 18 / 21 |
| Texts/Text small | `.sedona-text-small` | 16 / 21 |
| Buttons/Button small | `.sedona-btn-text-sm` | 16 / 20, bold, uppercase |
| Buttons/Button big | `.sedona-btn-text-lg` | 20 / 36, bold, uppercase |

## Сетка

- `--layout-max-width`: 1200px
- `--layout-padding-x`: 70px
- `--header-height`: 64px