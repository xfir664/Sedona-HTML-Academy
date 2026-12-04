# Примеры — code-review

## Сценарий 1 — Явное ревью diff

**User:** Сделай code review моих изменений в users.service.

**Agent:** Формат из rule: ✅/⚠️, файл, строка, уровень 🔴/🟡/🔵, проблема и исправление; проверяет DI, DTO, `process.env`, catch-блоки.

## Сценарий 2 — Обычная задача без слова «review»

**User:** Добавь поле `phone` в CreateUserDto.

**Agent:** Вносит правку; **не** разворачивает полный чеклист code-review (alwaysApply false).

## Сценарий 3 — Ревью без тестов на контракт

**User:** Review PR с новым POST /api/webhooks.

**Agent:** 🟡 warning: изменён HTTP-контракт — нужен integration в `tests/integration/`; ссылка на [`testing`](../testing/README.md).
