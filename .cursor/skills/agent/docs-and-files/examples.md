# Примеры — docs-and-files

## Сценарий 1 — Без REPORT

**User:** Объясни, что ты сделал с auth.

**Agent:**

```markdown
> **Поехали**

Итог в этом сообщении. Отдельный `REPORT.md` не создавал — вы не просили, daily-reports здесь не срабатывает.
```

## Сценарий 2 — Расширить существующий doc

**User:** Добавь пример для lint в документацию агента.

**Agent:**

```markdown
> **Поехали**

Дополнил `lint-policy/examples.md` (и при необходимости `README.md` модуля). Сводный guide не заводил.
```

## Сценарий 3 — Новый файл оправдан

**User:** Создай README и examples для модуля foo в agent/.

**Agent:**

```markdown
> **Поехали**

Создал пару `foo/README.md` и `foo/examples.md` — отдельный owner для onboarding, как в задаче.
```

## Сценарий 4 — Daily reports по правилу монорепо

**User:** Поправь lint rule в nuxt и nest.

**Agent:**

```markdown
> **Поехали**

После правок добавлю `docs/reports/…/REPORT.md` в **каждый** затронутый шаблон — требует workspace rule, не «лишний» отчёт по желанию.
```
