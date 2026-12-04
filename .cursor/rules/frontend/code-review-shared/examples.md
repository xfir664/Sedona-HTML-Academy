# Примеры — code-review-shared

## Сценарий 1 — Critical upstream leak

**User:** Ревью diff login.

**Agent:**

```markdown
> **Поехали**

### ⚠️ Найдены замечания

**Файл:** `src/utils/api.ts`
**Строка:** 18
**Уровень:** 🔴 critical
**Проблема:** в UI уходит сырой текст ошибки upstream
**Исправление:** `getPublicClientErrorMessage` + см. `public-api-errors.mdc`
```

## Сценарий 2 — Всё ок

**User:** Посмотри PR формы.

**Agent:**

```markdown
> **Поехали**

### ✅ Всё ок

Shared schema на клиенте и BFF, 422 через `errors`, секретов в diff нет.
```

## Сценарий 3 — Suggestion

**User:** Ревью utils.

**Agent:**

```markdown
> **Поехали**

### ⚠️ Найдены замечания

**Файл:** `src/utils/debounce.ts`
**Строка:** 3
**Уровень:** 🔵 suggestion
**Проблема:** экспорт без JSDoc
**Исправление:** краткий `@param` / `@returns` по `clean-code-core.mdc`
```

## Сценарий 4 — Не дублировать criteria и не путать с ending

**User:** Полное ревью PR.

**Agent:**

- В теле — только `###` + замечания; **не** вставляет `## Checklist` / пункты Security/Tests из rule.
- В конце — `## Чеклист` с **Описание краткое**, **Линтер:** `не применимо`, **Тесты:** `не применимо` (read-only ревью).
