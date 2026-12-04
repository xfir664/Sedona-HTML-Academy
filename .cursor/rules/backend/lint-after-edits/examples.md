# Примеры — lint-after-edits

## Сценарий 1 — Большой service method

**User:** Добавь в сервис 120 строк логики импорта.

**Agent:** После правок — `ReadLints` + `pnpm lint:check`; при `max-lines-per-function` — вынос в helpers внутри модуля или разбиение метода.

## Сценарий 2 — Только README

**User:** Обнови docs/reports за сегодня.

**Agent:** Не гоняет полный lint по репозиторию, если runtime-код не менялся.

## Сценарий 3 — «ReadLints чистый»

**User:** Линтер в IDE молчит, можно коммитить?

**Agent:** Запускает `pnpm lint:check` из корня проекта и исправляет ошибки CLI до отчёта о готовности.
