# Task Orchestration — крупные задачи

## Зачем

Перед большой или многозонной работой предложить режим Cursor (Ask / Plan / Agent), Build Locally/Parallel, число Task subagent’ов и дождаться подтверждения — human-in-the-loop.

## Когда агент опирается на модуль

- **2+ независимых зоны** файлов или шаблонов.
- Agentic audit, ссылки на FRONTEND-AGENTIC-SKILLS, план с несколькими SA todos.
- Задача не «одна строка в одном файле».
- Пользователь просит subagents, split или Build плана.

**Пропуск:** один очевидный файл, Q&A, уже сказано «делай по плану» — без блока «Рекомендация по работе». Opening (`chat-opening`) и `## Чеклист` на каждом ответе по-прежнему обязательны.

## Канон

[SKILL.md](./SKILL.md)

## Примеры

- [examples.md](./examples.md) — сценарии на русском для пользователя.
- [references/examples.md](./references/examples.md) — расширенные блоки A–E.
- [references/mode-matrix.md](./references/mode-matrix.md) — матрица режимов.

## Связанные модули

- [`sub-agents`](../sub-agents/SKILL.md) — содержимое промптов Task.
- [`unknowns-discovery`](../unknowns-discovery/SKILL.md) — до плана при неясном scope.
- [`lint-policy`](../lint-policy/SKILL.md) — lint в каждом затронутом шаблоне.

## Справочник

Примеры: [examples.md](./examples.md)
