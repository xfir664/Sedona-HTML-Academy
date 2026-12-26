# UInput — токены в `nuxt-ui.css`

**Дата:** 2026-12-26

## Цель

Перенести блок Input из `_tokens.scss` в Nuxt UI theme (как `--btn-*`, `--icon-color-*`).

## Сделано

- `@theme`: `--input-placeholder-*`, `--input-message-*`, typography, `--input-text*`, `--input-bg*`
- `_tokens.scss`: блок удалён, комментарий-ссылка

## Маппинг (legacy → новые)

| Было                                                | Стало                                   |
| --------------------------------------------------- | --------------------------------------- |
| `--ds-c-input-placeholder`                          | `--input-placeholder-color`             |
| `--ds-opacity-input-placeholder`                    | `--input-placeholder-opacity`           |
| `--ds-fs-input` / `--ds-lh-input` / `--ds-fw-input` | `--input-text-font-size` и т.д.         |
| `--ds-c-input-text-base-*`                          | `--input-text` / `--input-text-hover` … |
| `--ds-c-input-base-*-bg`                            | `--input-bg` / `--input-bg-hover` …     |

## Как проверить

1. DevTools → `:root` / computed theme: переменные `--input-*` есть (через `nuxt-ui.css`).
2. Следующий шаг: `ui.input` в `app.config` + `text-(--input-*)` на `MainHotelSearch`.
