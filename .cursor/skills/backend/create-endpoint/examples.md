# Примеры — create-endpoint

## Сценарий 1 — PATCH для частичного обновления

**User:** В модуле `products` добавь PATCH `/:id/archive` — ставит флаг `archived`.

**Agent:** Читает `create-endpoint` → DTO при необходимости → метод в `products.service.ts` с `NotFoundException` → `@Patch(":id/archive")` в контроллере → проверяет, что URL не пересекается с `@Get(":id")` (порядок роутов).

## Сценарий 2 — GET с query-фильтрами

**User:** Сделай список заказов с `?status=` и пагинацией.

**Agent:** `FilterOrdersDto` в `dto/`, `@Get()` + `@Query()`, логика фильтра в сервисе; ответ не оборачивает вручную — отдаёт данные, `ResponseInterceptor` добавит `{ data, statusCode, timestamp }`.

## Сценарий 3 — Пользователь просит «новый раздел API»

**User:** Нужен API для складов с полным CRUD.

**Agent:** Уточняет: если модуля `warehouses` нет — переключается на [`create-module`](../create-module/SKILL.md); если модуль есть — только недостающие эндпоинты по `create-endpoint`.
