# USelect — токены в `nuxt-ui.css`

**Дата:** 2026-12-26

## Цель

Перенести блок Select из `_tokens.scss` в `@theme` (`--select-*`).

## Сделано

- Typography, `--select-bg`, border states, text/disabled, `--select-icon-color`
- `_tokens.scss`: блок удалён

## Маппинг

| Было                                                   | Стало                                      |
| ------------------------------------------------------ | ------------------------------------------ |
| `--ds-fs-select` / `--ds-lh-select` / `--ds-fw-select` | `--select-text-font-size` и т.д.           |
| `--ds-c-select-outline*`                               | `--select-border*`                         |
| `--ds-c-select-text*`                                  | `--select-text` / `--select-text-disabled` |
| `--ds-opacity-select-disable`                          | `--select-disabled-opacity`                |
| `--ds-c-select-icon`                                   | `--select-icon-color`                      |

## Как проверить

DevTools: переменные `--select-*` из `nuxt-ui.css`. Далее — `ui.select` в `app.config`.
