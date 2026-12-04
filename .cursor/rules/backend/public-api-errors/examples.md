# Примеры — public-api-errors

## Сценарий 1 — Прокси к ERP

**User:** При ошибке ERP показывай в UI их JSON с `faultstring`.

**Agent:** Логирует полный ответ через `Logger`; в теле ответа — нейтральный текст через `toPublicHttpMessage`; детали только если `EXPOSE_ERROR_DETAILS=true`.

## Сценарий 2 — catch в сервисе

**User:** Оберни fetch в try/catch и верни `error.message` клиенту.

**Agent:** Не отдаёт `message` upstream; пробрасывает или маппит в публичное сообщение; пустой `catch {}` запрещён.

## Сценарий 3 — Отладка на staging

**User:** Хочу видеть полный stack в API на dev.

**Agent:** Объясняет флаг окружения `EXPOSE_ERROR_DETAILS`, не хардкодит утечку в production-код.
