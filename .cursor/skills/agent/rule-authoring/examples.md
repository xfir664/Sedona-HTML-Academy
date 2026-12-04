# Примеры — rule-authoring

## Сценарий 1 — Новый skill

**User:** Добавь skill для валидации DTO в nest.

**Agent:**

```markdown
> **Поехали**

Предлагаю skill ~80 строк в `backend/nest/dto-validation/SKILL.md` + `references/examples.md`. Always-on rule не нужен — триггер по glob `**/*.dto.ts`.
```

## Сценарий 2 — Расширить существующий

**User:** Ещё один пункт в lint-policy.

**Agent:**

```markdown
> **Поехали**

Добавлю секцию в `lint-policy/references/grinding-loop.md`, `SKILL.md` только со ссылкой — progressive disclosure.
```

## Сценарий 3 — Деплой не в канон

**User:** Скопируй skill сразу в `.cursor/` проекта.

**Agent:**

```markdown
> **Поехали**

Правлю канон в `rules/…` или `skills/…`. Сборка: `pnpm run deploy:agent cursor` → `output/.cursor/`; копирование в шаблон — отдельным шагом после твоего ок.
```
