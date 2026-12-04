# Public API Errors — безопасные сообщения клиенту

## Зачем

Не отдавать в JSON для браузера сырой текст upstream (ERP, БД, URL, стеки); логировать полное на сервере, пользователю — короткое русскоязычное сообщение через общий фильтр и хелперы.

## Когда агент опирается на модуль

- Новые **эндпоинты**, **прокси** с `fetch()` к внешним системам.
- Обработка ошибок в сервисах, которые пробрасываются наружу как HTTP.
- Правки `AllExceptionsFilter`, `common/http/public-error.ts`.
- Rule **alwaysApply: true** — при любой работе с ошибками API.

## Канон

[../public-api-errors.mdc](./public-api-errors.mdc)

## Связанные модули

- [`testing`](../testing/README.md) — unit на маппинг и «техническую утечку».
- [`nest-project`](../nest-project/README.md) — Nest exceptions, не `throw new Error()`.
- [`nest-rules`](../../../skills/backend/nest-rules/SKILL.md) — формат ошибок filter.
- [`create-endpoint`](../../../skills/backend/create-endpoint/SKILL.md) — новые роуты с upstream.
- [`code-review`](../code-review/README.md) — security и error handling в ревью.

## Справочник

Примеры диалогов: [examples.md](./examples.md).
