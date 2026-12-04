# Unknowns Discovery — карта и территория

## Зачем

До большого плана или имплементации выявить слепые зоны: промпт — «карта», код и prod — «территория»; закрыть blocking unknowns gate’ом.

## Когда агент опирается на модуль

- Многошаговая работа через файлы/модули/слои.
- Незнакомая область кода или домена.
- Высокий риск (auth, платежи, миграции данных).
- Пользователь дал цель без деталей контракта.

Дальше — [`when-to-ask`](../when-to-ask/SKILL.md) для формулировки вопросов.

## Канон

[SKILL.md](./SKILL.md)

## Связанные модули

- [`when-to-ask`](../when-to-ask/SKILL.md) — спросить или идти с assumption.
- [`task-orchestration`](../task-orchestration/SKILL.md) — после gate — рекомендация по SA.
- [`debug-policy`](../debug-policy/SKILL.md) — unknowns в prod-only багах.

## Справочник

Примеры: [examples.md](./examples.md)
