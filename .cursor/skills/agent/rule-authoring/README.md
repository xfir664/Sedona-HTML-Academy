# Rule Authoring — rules и skills

## Зачем

Новые `.mdc`, `SKILL.md` и AGENTS — короткие, одна тема, канон в `rules/` и `skills/`; детали в `references/`; деплой через `output/`, не править deploy-дерево как канон.

## Когда агент опирается на модуль

- Пользователь просит создать или переработать rule/skill.
- Рефакторинг разросшегося AGENTS.md на модули.
- Решение: rule (always-on/glob) vs skill (по триггеру).

## Канон

[SKILL.md](./SKILL.md) · цикл draft: [references/skill-draft-loop.md](./references/skill-draft-loop.md)

## Связанные модули

- [`docs-and-files`](../docs-and-files/SKILL.md) — не дублировать canon в шаблонах без deploy-step.
- [`task-scope`](../task-scope/SKILL.md) — минимальный новый модуль.
- [`agent-communication`](../agent-communication/SKILL.md) — EN в инструкциях, RU пользователю.

## Справочник

Примеры: [examples.md](./examples.md)
