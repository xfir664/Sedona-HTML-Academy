# Grilling — интервью по дереву решений

## Зачем

Прожечь идею или план вопросами по **раундам**: в каждом раунде — весь «фронтир» (вопросы, чьи предпосылки уже согласованы). Агент рекомендует ответ; пользователь решает. На **каждом** ходе — `Поехали` и `## Чеклист` (как во всех ответах); суть — в блоке Q, чеклист — короткий статус раунда.

## Когда включать

- Явный вызов [`grill-me`](../grill-me/SKILL.md) (`/grill-me`) или фразы вроде «погриль план».
- Не подключать самому — entry skill с `disable-model-invocation`.

## Канон

[SKILL.md](./SKILL.md)

## Связанные модули

- [`grill-me`](../grill-me/SKILL.md) — точка входа для пользователя.
- [`unknowns-discovery`](../unknowns-discovery/SKILL.md) — слепые зоны в коде/репо перед имплементацией.
- [`when-to-ask`](../when-to-ask/SKILL.md) — один дорогой вопрос vs действие по convention.
- [`sub-agents`](../sub-agents/SKILL.md) — факты из репо через Task, не вопросом пользователю.

## Upstream

[references/upstream.md](references/upstream.md) · Matt Pocock `mattpocock/skills`

## Примеры

[examples.md](./examples.md)
