# Примеры — code-review (Next)

## Сценарий 1 — Secret in client

**User:** Ревью dashboard page.

**Agent:**

```markdown
> **Поехали**

### ⚠️ Найдены замечания

**Файл:** `src/app/dashboard/page.tsx`
**Строка:** 12
**Уровень:** 🔴 critical
**Проблема:** `process.env.DATABASE_URL` в client component
**Исправление:** server action / RSC или только `NEXT_PUBLIC_*` для публичных полей
```

## Сценарий 2 — error boundary

**User:** Новый раздел /shop.

**Agent:**

```markdown
> **Поехали**

### ⚠️ Найдены замечания

**Уровень:** 🟡 warning
**Проблема:** нет `error.tsx` для сегмента shop
**Исправление:** добавить boundary по `next-rules` references/route-errors
```

## Сценарий 3 — SCSS

**User:** Ревью MyCard.

**Agent:**

```markdown
> **Поехали**

### ⚠️ Найдены замечания

**Проблема:** hex в module вместо `var(--c-*)`
**Исправление:** токены из `src/assets/styles/`, BEM через `styles['card__title']`
```
