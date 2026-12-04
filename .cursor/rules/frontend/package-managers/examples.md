# Примеры — package-managers

## Сценарий 1 — pnpm-lock

**User:** Поставь zod.

**Agent:**

```markdown
> **Поехали**

В корне `pnpm-lock.yaml` — выполняю `pnpm add zod`, не `npm install`.
```

## Сценарий 2 — Чужой lockfile

**User:** Добавь зависимость в legacy repo.

**Agent:**

```markdown
> **Поехали**

В корне `yarn.lock` — использую `yarn add`, второй lockfile не создаю.
```

## Сценарий 3 — Без lockfile

**User:** Новый мини-проект в подпапке.

**Agent:**

```markdown
> **Поехали**

Lockfile нет — инициирую `pnpm install`, не смешиваю с npm по умолчанию rule.
```
