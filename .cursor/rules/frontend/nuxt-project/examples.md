# Примеры — nuxt-project

## Сценарий 1 — Новый URL

**User:** Страница личного кабинета `/account`.

**Agent:**

```markdown
> **Поехали**

Страница `app/pages/account/index.vue` — роут `/account`. Телефон в футере из `useSitePublic()`, не строкой в шаблоне.
```

## Сценарий 2 — Лишний import из vue

**User:** Добавь `import { ref } from 'vue'`.

**Agent:** Убираю ручной import — Nuxt авто-импортирует `ref` и остальное из списка в rule.

## Сценарий 3 — Статика vs Pinia

**User:** Сохрани название компании в Pinia.

**Agent:** Витринные контакты — `runtimeConfig.public.site` / `useSitePublic()`; Pinia для auth и UI, не для статичного site metadata.
