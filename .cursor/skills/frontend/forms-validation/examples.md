# Примеры — forms-validation

## Сценарий 1 — Shared schema (Next)

**User:** Форма обратной связи с валидацией на клиенте и сервере.

**Agent:**

```markdown
> **Поехали**

Схема `contactSchema` в `src/lib/schemas/contact.ts`. Client — `safeParse` перед submit на `/api/contact`. Route handler — тот же payload schema; Zod issues → `zodErrorToFieldErrors` → 422 JSON.
```

## Сценарий 2 — 422 в UI

**User:** Сервер вернул ошибки полей — покажи под инпутами.

**Agent:**

```markdown
> **Поехали**

При `response.status === 422` разбираю `data.errors` (`Record<string, string[]>`); общий текст — `getPublicClientErrorMessage`, не сырой `error.message`.
```

## Сценарий 3 — Unit на map

**User:** Протестируй маппинг Zod → errors.

**Agent:**

```markdown
> **Поехали**

Добавил `zodErrorToFieldErrors.spec.ts` рядом с pure mapper — без импорта `route.ts` (см. `testing-seams.md`).
```
