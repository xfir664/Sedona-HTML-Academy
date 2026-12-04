# Примеры — nest-rules

## Сценарий 1 — Рефакторинг контроллера

**User:** Перенеси валидацию email из controller в service.

**Agent:** По nest-rules: валидация входа — DTO + `ValidationPipe`; бизнес-правила — в service; controller остаётся вызовом `return this.service.create(dto)`.

## Сценарий 2 — Доступ к env

**User:** Подставь `API_KEY` в сервис интеграции.

**Agent:** Инжектит `ConfigService`, `get<string>("API_KEY")`; не использует `process.env.API_KEY` в бизнес-коде (см. `references/config.md` в skill).

## Сценарий 3 — Формат ответа клиенту

**User:** Верни из POST `{ success: true, item: ... }`.

**Agent:** Объясняет контракт шаблона: controller возвращает сущность/результат as-is; обёртка `{ data, statusCode, timestamp }` — задача `ResponseInterceptor`; для ошибок — Nest exceptions и `AllExceptionsFilter`.
