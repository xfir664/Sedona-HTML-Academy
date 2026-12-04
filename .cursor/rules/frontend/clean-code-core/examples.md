# Примеры — clean-code-core

## Сценарий 1 — Колокация

**User:** Вынеси normalizeSku в utils.

**Agent:**

```markdown
> **Поехали**

`normalizeSku` нужен только `ProductCard` — оставил в `ProductCard/normalizeSku.ts`, не в общий `utils/`.
```

## Сценарий 2 — DRY

**User:** Дублируется formatPrice в трёх карточках.

**Agent:**

```markdown
> **Поехали**

Три потребителя — перенёс `formatPrice` в shared `src/utils/formatPrice.ts` с JSDoc.
```

## Сценарий 3 — Длинная функция

**User:** Handler на 150 строк.

**Agent:**

```markdown
> **Поехали**

Разбил на `fetchUpstream`, `mapSuccess`, `mapError` — каждая под ~40 строк, экспорт handler тонкий.
```

## Сценарий 4 — ESLint overrides

**User:** В `.vue` 80 строк, линтер не ругается.

**Agent:** Не навязывает «50 везде» — сверился с ESLint (`overrides` для `*.vue`); рефакторит только если превышен **настроенный** лимит или падает `pnpm lint:check`.
