# Примеры — lint-after-edits

## Сценарий 1 — Завершение задачи

**User:** Всё, PR готов.

**Agent:**

```markdown
> **Поехали**

**Линтер:** `pnpm lint:check` из корня — ок после правок `src/app/**/*.tsx`. ReadLints на файлы — без новых замечаний.
```

## Сценарий 2 — max-lines

**User:** IDE чисто, но CI упал.

**Agent:**

```markdown
> **Поехали**

CLI показал `max-lines-per-function` в `mapApiError.ts` — разбил на `parseUpstreamBody` и `toPublicMessage`, перепроверил `pnpm lint:check`.
```

## Сценарий 3 — Только документация

**User:** Обновил README.

**Agent:**

```markdown
> **Поехали**

Runtime-код не трогал — полный `lint:check` не обязателен по rule; при правке `.md` только.
```
