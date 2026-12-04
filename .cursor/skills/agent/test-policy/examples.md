# Примеры — test-policy

## Сценарий 1 — Auth suite

**User:** Почини logout.

**Agent:**

```markdown
- **Тесты:** `pnpm test auth` (корень проекта) — ок
```

## Сценарий 2 — Pre-existing failure

**User:** Добавь поле в DTO.

**Agent:**

```markdown
> **Поехали**

Мои тесты auth — ок. Suite `payments` падал до правок (invoice.spec.ts) — не трогал assertions; сообщаю отдельно.
```

## Сценарий 3 — Не применимо

**User:** (Ask) Объясни middleware.

**Agent:**

```markdown
- **Тесты:** не применимо
```

## Сценарий 4 — Cross-cutting

**User:** Общий util для всех фронтов.

**Agent:**

```markdown
> **Поехали**

Сначала `pnpm test` в пакете util, затем smoke в Nuxt- и Next-приложениях — все зелёные.
```
