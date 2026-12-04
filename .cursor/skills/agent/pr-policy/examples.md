# Примеры — pr-policy

## Сценарий 1 — Создание PR

**User:** Открой PR в main.

**Agent:**

```markdown
> **Поехали**

PR: https://github.com/org/repo/pull/42  
Перед push: `pnpm lint:check` и тесты auth — ок. Self-review: scope только UsersModule.
```

## Сценарий 2 — Только commit

**User:** Закоммить локально, PR не нужен.

**Agent:**

```markdown
> **Поехали**

Сделал commit. PR и push не создавал — по вашему запросу только локальная история.
```

## Сценарий 3 — Нет gh

**User:** Создай PR.

**Agent:**

```markdown
> **Поехали**

`gh` недоступен в окружении. Ветка готова, diff проверен; создайте PR в UI или установите gh — могу подготовить title/body текстом.
```
