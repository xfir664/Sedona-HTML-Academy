# Правило app-colocation для структуры блоков

**Цель:** зафиксировать `_constants` / `_interface` / `_funcs` в Cursor rules и убрать расхождение со skills (`fields.ts`).

## Сделано

- `.cursor/rules/frontend/app-colocation/app-colocation.mdc` (globs: `app/components/**`, `app/scripts/**`).
- Обновлены `nuxt-clean-code`, `vue-component`, skill `create-component`, `docs/app/README.md`.

## Проверка

- Открыть любой файл в `app/components/Main/` — rule должен подхватываться по globs.
- Новый блок — сверка с `docs/app/components-structure.md` и `AppHeader`.

## Осталось

- При необходимости продублировать канон в монорепо `rules/` (deploy manifest).
