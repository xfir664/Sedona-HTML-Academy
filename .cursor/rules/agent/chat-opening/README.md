# Chat Opening — старт ответа

## Зачем

Единый визуальный маркер начала каждого ответа агента: пользователь сразу видит, что ответил ассистент, а не системное сообщение или цитату.

## Когда агент опирается на модуль

- **Обязательно** для каждого ответа пользователю **в markdown-чате**, независимо от режима (Ask, Plan, Agent) и типа задачи.
- **Не** для commit message, PR body, JSON-only и отчёта sub-agent родителю — см. [output channels](../../../skills/agent/agent-communication/references/modes.md#output-channels).
- Срабатывает до основного текста: никаких «сейчас открою файл…» перед блоком.
- То же правило для sub-agent’ов, когда они отвечают пользователю.

## Канон

Канон rule: [chat-opening.mdc](./chat-opening.mdc).

## Связанные модули

- [`agent-communication`](../../../skills/agent/agent-communication/SKILL.md) — после «Поехали» идёт суть ответа.
- [`chat-closing-checklist`](../chat-closing-checklist/chat-closing-checklist.mdc) — симметричное завершение `## Чеклист`.
- [`ask-mode`](../../../skills/agent/ask-mode/SKILL.md) — opening не отменяется в read-only режимах.

## Справочник

Примеры: [examples.md](./examples.md)
