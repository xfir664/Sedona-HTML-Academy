# Page / typography tokens → `nuxt-ui.css`

**Дата:** 2026-12-26

## Цель

Перенести page + text + headings из `_tokens.scss`, подключить в `global.scss`, упростить `common.scss`.

## Сделано

- `@theme`: `--page-*`, `--font-*`, `--text-color-*`, `--heading-*`, `--text-*-*`, `--text-body-*`
- Второй блок `:root`: алиасы `--ds-*` для layout/AppHeader/dark
- `global.scss`: канонические `--page-body-bg`, `--text-body-font-size` и т.д. (исправлены битые `--ds-fs-text-small`)
- `common.scss`: активен только `.visually-hidden`

## Как проверить

1. Dev — фон body `#f2f2f2`, текст 16/21 PT Sans.
2. DevTools → `:root`: `--page-body-bg`, `--text-color-base`.
3. `default.vue` / шапка с `--ds-c-*` — без регрессии за счёт алиасов.
