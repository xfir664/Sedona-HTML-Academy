# Примеры — next-rules

## Сценарий 1 — Защищённая страница

**User:** Добавь /dashboard только для авторизованных.

**Agent:**

```markdown
> **Поехали**

`src/app/dashboard/page.tsx` + проверка cookie в `middleware.ts`; данные — RSC или client с `useApi`, fetch на `/api/*`.
```

## Сценарий 2 — MobX UI

**User:** Счётчик не обновляется.

**Agent:**

```markdown
> **Поехали**

Client component с `"use client"`, store через `observer()`; без observer MobX не перерисует UI.
```

## Сценарий 3 — Server vs client

**User:** Список товаров с API.

**Agent:**

```markdown
> **Поехали**

Список — Server Component с fetch на сервере или BFF; интерактив фильтра — отдельный client child, без лишнего `"use client"` на всей странице.
```
