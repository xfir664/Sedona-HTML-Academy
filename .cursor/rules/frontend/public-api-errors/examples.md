# Примеры — public-api-errors

## Сценарий 1 — BFF 502

**User:** Nest вернул stack trace в ответе браузеру.

**Agent:**

```markdown
> **Поехали**

`console.error('upstream failed', upstreamBody)` на сервере; клиенту — `{ message: 'Сервис временно недоступен' }`, status 502.
```

## Сценарий 2 — UI catch

**User:** Toast показывает `GET https://… failed`.

**Agent:**

```markdown
> **Поехали**

В catch формы — `getPublicClientErrorMessage(error)`, не сырой `error.message` от transport.
```

## Сценарий 3 — 422 поля

**User:** Покажи ошибки валидации с API.

**Agent:**

```markdown
> **Поехали**

При 422 безопасно читаю `data.errors`; прочие статусы — только публичный `message` из контракта.
```
