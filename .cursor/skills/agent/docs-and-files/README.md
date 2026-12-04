# Docs and Files — что создавать

## Зачем

Не раздувать репозиторий: править существующие файлы, не писать README/отчёты без запроса и не создавать «структуру ради структуры».

## Когда агент опирается на модуль

- **Любая** задача с созданием или редактированием файлов.
- Исключение: правила репо (например daily-reports после правок в шаблоне) — следовать им явно.
- Документация по модулю agent (README/examples) — когда это часть задачи пользователя.

## Канон

[SKILL.md](./SKILL.md)

## Связанные модули

- [`task-scope`](../task-scope/SKILL.md) — не дублировать логику в новых файлах без нужды.
- [`rule-authoring`](../rule-authoring/SKILL.md) — канон в `rules/` / `skills/`; preview в `output/`.
- [`chat-closing-checklist`](../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc) — итог в чате вместо лишнего REPORT.

## Справочник

Примеры: [examples.md](./examples.md)
