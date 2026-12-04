# Правила для AI-агента: создание документации

**Статус:** open  
**Дата:** 2026-12-04  
**Автор:** команда / feedback  
**Область:** canon-rules | docs | .cursor-local

## Контекст

При работе агента в `output/client` (Sedona) документация размазана по `docs/`, `docs/repo/`, `docs/feedback/`, отчёты по policy в `docs/reports/`. Нужно зафиксировать единые правила, чтобы агент не плодил README и дубли.

## Наблюдение

- Агент по умолчанию склонен создавать новые `.md` «на будущее» и дублировать итог чата в файлах.
- В каноне уже есть skill **docs-and-files**, но он не задеплоен как отдельное **cursor rule** с высоким приоритетом для всех чатов.
- **daily-reports** в rules требуют REPORT после существенной работы — агент иногда путает report, feedback и planning.

## Вопрос / что обсудить

- Вынести ли **обязательное** правило `.cursor/rules/agent/docs-authoring.mdc` (краткий digest skill + ссылки)?
- Где граница: `docs/feedback/entries/` (идеи человека) vs `docs/reports/` (сделанная работа) vs `docs/planning/PLAN.md` (очередь)?
- Нужен ли индекс «куда писать что» в `docs/README.md`?

## Предложение

### Источник правды (уже в каноне — задеплоить / процитировать в rule)

| Что | Путь |
|-----|------|
| Skill «не плодить docs» | `.cursor/skills/agent/docs-and-files/SKILL.md` |
| Отчёты после работы | `.cursor/rules/frontend/daily-reports/daily-reports.mdc` |
| Обратная связь (эта папка) | `docs/feedback/README.md` |
| Индекс доков репо | `docs/README.md` |

### Черновик политики для агента

1. **Не создавать** `README.md`, гайды, changelog, «summary»-файлы **без явной просьбы** пользователя.
2. **Предпочитать правку** существующего документа (`docs/repo/…`, `docs/design-tokens-sedona.md`), а не параллельный файл.
3. **После существенной фичи/фикса** — один `docs/reports/YYYY-MM-DD/<slug>/REPORT.md` по шаблону `docs/reports/README.md` (если rule deploy активен).
4. **Идеи и «надо обсудить»** — только `docs/feedback/entries/`, не смешивать с REPORT.
5. **Секреты** — никогда в docs; `.env.example` — только имена переменных.
6. **Язык** user-facing docs в репо — по принятой политике команды (RU для feedback/planning, EN допустим в техдоках модулей).

### Опциональный skill в проекте

` .cursor/skills/agent/sedona-docs/SKILL.md` — 1 экран: куда писать report / feedback / module guide, ссылки на `docs-and-files`.

## Ссылки

- Шаблон feedback: [TEMPLATE.md](../TEMPLATE.md)
- Skill: [docs-and-files](../../../.cursor/skills/agent/docs-and-files/SKILL.md)
- Rule authoring: [.cursor/skills/agent/rule-authoring/SKILL.md](../../../.cursor/skills/agent/rule-authoring/SKILL.md)

---

## Решение (заполнить при закрытии)

**Статус:** _  
**Итог:** _