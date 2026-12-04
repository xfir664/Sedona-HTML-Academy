# Lint Policy — официальный lint/check

## Зачем

После правок кода — CLI `lint:check` проекта, не только IDE-диагностика; исправить ошибки и отразить статус в чеклисте.

## Когда агент опирается на модуль

- Изменён runtime-код, тесты или стилевые источники под линтером.
- **Пропуск:** Q&A, только `.md`/rules/skills без lint target.
- Монорепо: lint **каждого** затронутого пакета/шаблона.

## Канон

[SKILL.md](./SKILL.md) · discovery: [references/discovery.md](./references/discovery.md) · loop: [references/grinding-loop.md](./references/grinding-loop.md)

## Связанные модули

- [`shell-policy`](../shell-policy/SKILL.md) — Tier A для lint.
- [`chat-closing-checklist`](../../../rules/agent/chat-closing-checklist/chat-closing-checklist.mdc) — пункт «Линтер».
- [`test-policy`](../test-policy/SKILL.md) — параллельная проверка поведения.

## Справочник

Примеры: [examples.md](./examples.md)
