# Примеры — clean-code (Next)

## Сценарий 1 — RSC vs client

**User:** Страница каталога тормозит bundle.

**Agent:**

```markdown
> **Поехали**

Каталог — Server Component; фильтры — client child с `"use client"`. Убрал `"use client"` с корневой `page.tsx`.
```

## Сценарий 2 — Hook в src/hooks

**User:** Где положить useDebouncedSearch?

**Agent:**

```markdown
> **Поехали**

Переиспользуемый hook — `src/hooks/useDebouncedSearch.ts`; если только одна страница — колокация рядом с feature.
```

## Сценарий 3 — MobX

**User:** Компонент корзины.

**Agent:**

```markdown
> **Поехали**

`CartPanel.tsx` — client + `observer(cartStore)`; расчёты цены в store/utils, не в JSX.
```
