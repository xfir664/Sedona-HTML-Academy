# Приоритет токенов: nuxt-ui.css vs _tokens.scss

**Дата:** 2026-12-26

## Цель

Зафиксировать для агента: сначала Nuxt UI (`nuxt-ui.css`), `_tokens.scss` — доп. система; при дубле смысла (btn base bg) — только `--btn-*`.

## Сделано

- `design-system/references/nuxt-ui-token-priority.md`
- Обновлены `scss-styling.mdc`, `design-system/SKILL.md`, `app/assets/styles/README.md`

## Как проверить

При добавлении стилей к `UButton` агент ссылается на `--btn-base-bg`, не на `--ds-c-btn-base-bg`.
