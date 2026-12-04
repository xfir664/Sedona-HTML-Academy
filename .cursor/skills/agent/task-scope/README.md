# Task Scope — минимальный diff

## Зачем

Делать только то, что просили: без drive-by рефакторинга, лишних абстракций и правок «заодно» соседних файлов.

## Когда агент опирается на модуль

- **Каждая** имплементация: фичи, багфиксы, конфиг под задачу.
- Code review по запросу — findings с `path:line` и фактом, без scope creep.
- Замеченный чужой баг — сообщить, не патчить в том же turn.

## Канон

[SKILL.md](./SKILL.md) · формат ревью: [references/code-review-response.md](./references/code-review-response.md)

## Связанные модули

- [`docs-and-files`](../docs-and-files/SKILL.md) — не плодить файлы вне задачи.
- [`debug-policy`](../debug-policy/SKILL.md) — фикс у корня, но локально по файлам задачи.
- [`when-to-ask`](../when-to-ask/SKILL.md) — уточнить, если требование размыто и diff раздуется.

## Справочник

Примеры: [examples.md](./examples.md)
