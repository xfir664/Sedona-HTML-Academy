# Примеры — testing (Next)

## Сценарий 1 — Pure mapper

**User:** Тест для mapApiError.

**Agent:**

```markdown
> **Поехали**

`mapApiError.spec.ts` — unit Vitest рядом с mapper; handler `route.ts` не импортирую.
```

## Сценарий 2 — Route integration

**User:** Проверь POST /api/contact end-to-end server logic.

**Agent:**

```markdown
> **Поехали**

Playwright `request.post('/api/contact')` в integration tier — быстрее UI e2e для BFF.
```

## Сценарий 3 — RTL opt-in

**User:** Тест формы с валидацией.

**Agent:**

```markdown
> **Поехали**

RTL для client form с разбором 422 `errors` — оправдан; голую `MyInput` без логики не mount'ю.
```
