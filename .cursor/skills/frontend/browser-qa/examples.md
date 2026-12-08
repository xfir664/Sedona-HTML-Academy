# Примеры — browser-qa

## Сценарий 1 — Smoke после формы

**User:** Проверь contact form в browser.

**Agent:**

```markdown
> **Поехали**

Открыл `/contact` (порт из логов dev-сервера). Invalid submit — ошибки на полях, network без прямого Nest URL. Valid — POST на `/api/contact`, 200/redirect.
```

## Сценарий 2 — Сеть и секреты

**User:** В Network вижу `api.internal.company`.

**Agent:**

```markdown
> **Поехали**

Клиент ходит только на `/api/*`; upstream URL убрал из client fetch — прокси в route handler, секреты без `NEXT_PUBLIC_`.
```

## Сценарий 3 — Тема и viewport

**User:** В dark mode кнопка без контраста.

**Agent:**

```markdown
> **Поехали**

По `theme-qa.md` переключил light/dark и mobile viewport; зафиксировал скрин — `--ds-c-primary-text` на `--ds-c-primary` ниже 4.5:1, поправлю токен в `_dark.scss`.
```
