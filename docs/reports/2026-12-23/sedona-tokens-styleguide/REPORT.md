# Верхний блок токенов по стайлгайду Figma

## Цель

Дозаполнить семантические CSS-переменные в верхней части `_tokens.scss` (до разделителя `// ------------------------------------------------------------------`) по странице стайлгайда Sedona: текст, outline, кнопки, инпут, селект, иконки, фоны.

## Сделано

- Цвета текста: `base`, `secondary`, `primary` (на фоне), `error`, `active`; opacity для placeholder, select disabled, текста на фоне.
- Заголовки h1–h4 и шкала текста `--ds-fs-t-*` / `--ds-lh-t-*` (lg/md/sm/xs); `--ds-lh-input` для инпута.
- Outline: `--ds-size-outline-md` (3px), `--ds-size-outline-sm` (2px), цвета `--ds-c-outline-*` и алиасы hover/focus/disable.
- Кнопки: типографика sm/lg, текст primary/secondary по состояниям; bg без изменений логики.
- Инпут: корректные нейтральные фоны; placeholder и message; убраны ошибочные brown-bg.
- Селект: border/text/icon по макету.
- Icon + Background: новые семантики и алиасы для `btn-basic`, `icon-basic`, `form-element-*`.

Нижний блок (стр. после разделителя) не менялся, кроме пробела в комментарии разделителя (stylelint).

## Файлы

- `app/assets/styles/_tokens.scss`

## Как проверить

1. `pnpm stylelint:check -- app/assets/styles/_tokens.scss`
2. В DevTools на `:root` — новые `--ds-c-text-secondary`, `--ds-fs-h1`, `--ds-size-outline-md` и т.д.
3. Подключение в компонентах — отдельная задача (`box-shadow` для outline).

## Осталось

- Согласовать нижние алиасы `--ds-fs-md` / `--ds-fs-lg` со шкалой `t-*` и при необходимости убрать префикс `t-`.
- Обновить `docs/design-tokens-sedona.md` под новые имена.