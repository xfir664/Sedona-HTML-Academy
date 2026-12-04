# Chat Closing Checklist — итог ответа

## Зачем

В конце каждого ответа — фиксированный статус: что сделано, какие файлы, линтер и тесты. Пользователю не нужно угадывать объём работы.

## Когда агент опирается на модуль

- **Обязательно** в каждом пользовательском ответе (вместе с chat-opening).
- «Линтер» и «Тесты» — **всегда** в чеклисте; значения по [`lint-policy`](../../../skills/agent/lint-policy/SKILL.md) и [`test-policy`](../../../skills/agent/test-policy/SKILL.md) (для Q&A и docs-only — `не применимо`).
- Файлы — только за **текущий ход**, не за всю сессию.
- «Блокеры» — только если задачу **нельзя закрыть в этом ходу**; критерии и связка с «Линтер»/«Тесты» — [references/items.md](./references/items.md) § Блокеры.

## Канон

[chat-closing-checklist.mdc](./chat-closing-checklist.mdc) · перечень: [references/items.md](./references/items.md)

## Связанные модули

- [`lint-policy`](../../../skills/agent/lint-policy/SKILL.md) — пункт «Линтер».
- [`test-policy`](../../../skills/agent/test-policy/SKILL.md) — пункт «Тесты».
- [`agent-communication`](../../../skills/agent/agent-communication/SKILL.md) — чеклист не заменяет суть.

## Справочник

Примеры: [examples.md](./examples.md)
