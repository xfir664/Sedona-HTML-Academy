# Sub-agents — делегирование Task

## Зачем

Тяжёлую разведку и параллельные куски работы отдавать sub-agent’ам с чётким ТЗ, не забивая основной контекст диалога.

## Когда агент опирается на модуль

- Широкий поиск по репо, когда путь неизвестен.
- Независимые задачи, которые можно выполнить параллельно.
- Длинная изолированная последовательность шагов.
- **Не** делегировать: известный файл, 2–3 чтения, весь запрос «как есть».

Перед крупной multi-SA работой — сначала [`task-orchestration`](../task-orchestration/SKILL.md).

## Канон

[SKILL.md](./SKILL.md) · [references/parallel-explore.md](./references/parallel-explore.md)

## Связанные модули

- [`task-orchestration`](../task-orchestration/SKILL.md) — режим, число Task, подтверждение пользователя.
- [`lint-policy`](../lint-policy/SKILL.md) — в промпте SA: lint при правках.
- [`agent-communication`](../agent-communication/SKILL.md) — ответ **пользователю** с Поехали и `## Чеклист`; sub-agent по умолчанию шлёт **родителю** отчёт без opening.

## Справочник

Примеры: [examples.md](./examples.md)
