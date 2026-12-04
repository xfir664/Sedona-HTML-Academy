# Примеры — sub-agents

## Сценарий 1 — Explore по auth

**User:** Где у нас rotation refresh tokens и что не так с OWASP?

**Agent:** (внутренний промпт Task, не пользователю)

```text
Full Repository Path: <absolute path to Nest app root>
Explore src/auth/: find refresh storage, rotation, cookie flags.
Return: paths, pattern, gaps vs JWT best practices.
Respond in Russian. Lead with conclusion. No tool narration. Do not use Поехали or ## Чеклист. Run lint if you edit anything.
```

**Agent (пользователю):**

```markdown
> **Поехали**

Запустил разведку по `auth/` параллельно основному контексту — верну таблицу файлов и рисков.
```

## Сценарий 2 — Не делегировать

**User:** Открой `app.module.ts` и добавь import.

**Agent:**

```markdown
> **Поехали**

Путь известен — правлю сам, sub-agent не нужен.
```

## Сценарий 3 — Параллельные зоны

**User:** Внедри skill в nuxt и next одновременно.

**Agent:**

```markdown
> **Поехали**

Два Task: SA1 — только Nuxt-приложение, SA2 — только Next-приложение; родитель сверит lint в обоих корнях.
```

## Сценарий 4 — Отчёт SA vs ответ пользователю

**User:** (sub-agent завершил explore, пишет только родителю)

**Sub-agent (внутренний отчёт, без opening):**

```text
Вывод: refresh в httpOnly cookie; rotation — auth.service.ts:120.
Пути: …
```

**Parent (пользователю):**

```markdown
> **Поехали**

Rotation реализован; по OWASP не хватает …

## Чеклист

- **Описание краткое:** …
```
