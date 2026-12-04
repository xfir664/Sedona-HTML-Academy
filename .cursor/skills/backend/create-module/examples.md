# Примеры — create-module

## Сценарий 1 — Новый REST-ресурс

**User:** Создай модуль `invoices` с CRUD.

**Agent:** По SKILL: `entities/`, `create-*` / `update-*` DTO, service с CRUD и `NotFoundException`, тонкий controller, `{Name}Module`, импорт в `app.module.ts`; JSDoc на публичных методах.

## Сценарий 2 — Модуль с приватным helper

**User:** Модуль `reports` — один сервис, расчёт в отдельном файле только для него.

**Agent:** Helper в `src/reports/helpers/`, не в глобальный `src/utils/`, пока нужен только одному domain module; экспорт сервиса из module при необходимости для других модулей.

## Сценарий 3 — Уточнение scope

**User:** Добавь в users эндпоинт смены пароля.

**Agent:** Не создаёт новый модуль — использует [`create-endpoint`](../create-endpoint/SKILL.md) в существующем `users`.
