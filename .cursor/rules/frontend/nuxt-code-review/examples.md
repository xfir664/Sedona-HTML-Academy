# Примеры — code-review

## Сценарий 1 — Fat SFC

**User:** Review `app/pages/checkout.vue`.

**Agent:**

```markdown
> **Поехали**

Ревью: бизнес-логика в `<script setup>` — вынести в composable; `watchEffect` используется для вычисления — заменить на `computed`.
```

## Сценарий 2 — Прямой axios

**User:** Review PR с `axios.get(backendUrl)`.

**Agent:** Замечание: клиент только `useApi` / same-origin `/api`; backend URL — Nitro BFF + private config.

## Сценарий 3 — Состояния UI

**User:** Review списка без loading.

**Agent:** Для async data — `AppLoading` / `AppError` / `AppEmpty` из State, не ad-hoc div «Loading...» на каждой странице.
