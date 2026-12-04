# `patches/`

Файлы **pnpm patch** (`patchedDependencies` в [`package.json`](../package.json)).

## Текущее

- `@nuxt/icon@2.6.3` — см. `patches/@nuxt__icon@2.6.3.patch`

## Правила

- Патч только с комментарием **зачем** (в PR / docs).
- После обновления версии пакета — пересобрать патч (`pnpm patch`, `pnpm patch-commit`).
- Не патчить «для удобства» без upstream issue / форка.