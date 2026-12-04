# Примеры — create-page

## Сценарий 1 — Публичная страница

**User:** Добавь `/about`.

**Agent:** `app/pages/about.vue` — `useSeoMeta`, контакты через `useSitePublic()`, без хардкода телефона в template.

## Сценарий 2 — Detail по id

**User:** Карточка товара `/catalog/[id]`.

**Agent:** `app/pages/catalog/[id].vue`, `definePageMeta`, данные в `useProductDetail(id)`; страница — meta + layout + UI.

## Сценарий 3 — Закрытый кабинет

**User:** `/account` только для авторизованных.

**Agent:**

```markdown
> **Поехали**

`app/pages/account/index.vue` с `definePageMeta({ middleware: 'auth' })`; guard в `app/middleware/auth.ts` + Pinia — skill auth-bff.
```
